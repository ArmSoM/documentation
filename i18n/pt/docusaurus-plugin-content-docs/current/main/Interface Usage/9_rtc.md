---
description: "Documentação técnica oficial ArmSoM para 9_rtc. Encontre especificações de produtos, etapas de configuração, orientações de uso e referências de desenvolvimento incorporadas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "9_rtc"]
image: /img/armsom-social-card.png
sidebar_label: "9. Interface RTC"
slug: /interface-usage/rtc
sidebar_position: 9
---
## 9. Interface RTC {#9-rtc-interface}

### 9.1 Introdução ao RTC {#91-rtc-introduction}

RTC (Real-Time Clock) é um dispositivo de cronometragem que monitora a data e a hora atuais.

O **HYM8563** é um chip de relógio em tempo real (RTC) de baixo consumo que fornece informações precisas de hora e data. Inclui uma saída de clock programável, uma saída de interrupção e um detector de desligamento. Todos os endereços e dados são transferidos serialmente através da interface de barramento I2C. A velocidade máxima do barramento é 400Kbits/s e, após cada operação de leitura ou gravação, o registro de endereço incorporado aumenta automaticamente.

Aqui estão os principais recursos e funções do **HYM8563** chip:

- **Função Relógio e Calendário**: O HYM8563 fornece informações precisas de hora e data, suportando a exibição e cronometragem de ano, mês, dia, dia da semana, hora, minuto e segundo.
- **Alimentado por bateria**: O chip é equipado com um circuito alimentado por bateria, que garante operação contínua mesmo quando a fonte de alimentação principal está desligada.
- **Função de alarme**: O chip integra um recurso de alarme, permitindo definir um horário de alarme que aciona um alerta quando o horário especificado for atingido.
- **Função de temporizador**: Também inclui uma função de timer, permitindo definir horários de início e durações, acionando eventos quando o timer expirar.
- **Compensação de temperatura**: O chip possui compensação de temperatura, que ajusta automaticamente a frequência do relógio com base na temperatura ambiente para manter a precisão do tempo.
- **Interface de comunicação**: O HYM8563 se comunica com o controlador principal ou microprocessador através da interface I2C (Circuito Interintegrado). Esta interface simples e fácil de usar é amplamente utilizada em muitos sistemas embarcados.

### 9.2 Exemplo de uso de RTC {#92-rtc-usage-example}

#### 9.2.1 Diagrama esquemático {#921-schematic-diagram}
![rtc-sch](/img/general-tutorial/interface-usage/rtc-sch.jpg)

<div className="armsom-image-caption">rtc-sch</div>


:::tip
- O produto ArmSoM já inclui o chip de clock, basta conectar a fonte de alimentação RTC.
- A bateria RTC usa um conector passante 0.8mm 1x2P; a especificação detalhada pode ser encontrada na folha de dados do conector de disco de rede.

:::

#### 9.2.2 Pinagem RTC {#922-rtc-pinout}

| Potência RTC | Fixar  | Função |
| --------- | ---- | -------- |
| +         | 1    | Positivo |
| -         | 2    | Negativo |

#### 9.2.3 Configuração do Kernel {#923-kernel-configuration}

- **rockchip_linux_defconfig** configuração:

```bash
CONFIG_RTC_HCTOSYS=y                # Enable RTC time setting to system time
CONFIG_RTC_HCTOSYS_DEVICE="rtc0"    # Default RTC device for time synchronization
CONFIG_RTC_SYSTOHC=y                # Enable system time setting to RTC
CONFIG_RTC_SYSTOHC_DEVICE="rtc0"    # Default RTC device for system time synchronization
```

#### 9.2.4 Configuração da árvore de dispositivos {#924-device-tree-configuration}

```bash
&i2c6 {
	status = "okay";
	hym8563: hym8563@51 {
		compatible = "haoyu,hym8563";
		reg = <0x51>;
		#clock-cells = <0>;
		clock-frequency = <32768>;
		clock-output-names = "hym8563";
		pinctrl-names = "default";
		pinctrl-0 = <&rtc_int>;
		interrupt-parent = <&gpio0>;
		interrupts = <RK_PB0 IRQ_TYPE_LEVEL_LOW>;
	};
};

&pinctrl {
	hym8563 {
			rtc_int: rtc-int {
				rockchip,pins = <0 RK_PB0 RK_FUNC_GPIO &pcfg_pull_none>;
			};
	};
};
```

#### 9.2.5 Depuração RTC {#925-rtc-debugging}

- Verifique se o RTC está montado no barramento I2C:

```bash
root@armsom-sige5:/home/armsom# sudo i2cdetect -y 2
     0  1  2  3  4  5  6  7  8  9  a  b  c  d  e  f
00:                         -- -- -- -- -- -- -- --
10: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
20: -- -- UU -- -- -- -- -- -- -- -- -- -- -- -- --
30: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
40: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
50: -- UU -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
60: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
70: -- -- -- -- -- -- -- --
```

Você pode ver que um dispositivo I2C (RTC) está montado no `/dev/i2c-6` ônibus com endereço `0x51`.

## 9.3 Teste RTC {#93-rtc-testing}

Em um sistema Linux, existem dois tipos de hora: hora do sistema e hora RTC.

- **Hora do sistema**: mantido pelo sistema operacional, representa a data e hora atuais, geralmente com base no carimbo de data/hora de inicialização do sistema.
- **Horário RTC**: Mantido pelo relógio do hardware (normalmente um chip de relógio em tempo real integrado), ele mantém o controle do tempo quando o sistema é desligado. O RTC geralmente continua a funcionar mesmo sem energia.

### 9.3.1 Usando `hwclock` e `date` Comandos {#931-using-hwclock-and-date-commands}

Em Linux, o `date` e `time` comandos são usados para manipular a hora do sistema, enquanto o `hwclock` O comando é usado para ler e definir o tempo RTC.

#### 9.3.2 V visualizar horário RTC {#932-view-rtc-time}

Para ler a hora RTC atual, use o `hwclock -r` comando:

```bash
root@armsom-sige5:/home/armsom# hwclock -r
2025-01-04 15:49:01.391974+08:00
```

Isso indica que o horário RTC é 2025-01-04 15:49:01, com as informações de fuso horário (+08:00 para UTC+8).

#### 9.3.3 V visualizar a hora do sistema {#933-view-system-time}

Para visualizar a hora atual do sistema, use o `date` comando:

```bash
root@armsom-sige5:/home/armsom# date
Sat Jan 04 2025 15:49:21 CST
```

Isso indica que a hora do sistema é 2025-01-04 15:49:21, no horário padrão da China (CST).

#### 9.3.4 Sincronizar hora do sistema com RTC {#934-sync-system-time-to-rtc}

Se você deseja sincronizar a hora atual do sistema com o RTC, use o seguinte comando:

```bash
root@armsom-sige5:/home/armsom# sudo hwclock --systohc
```

Este comando gravará a hora atual do sistema no RTC.

#### 9.3.5 Sincronizar RTC com a hora do sistema {#935-sync-rtc-to-system-time}

Para sincronizar a hora RTC com a hora do sistema, use o seguinte comando:

```bash
root@armsom-sige5:/home/armsom# sudo hwclock --hctosys
```

Isso definirá a hora do sistema para a hora RTC.

#### 9.3.6 Desligue e reinicie {#936-power-off-and-reboot}

Depois de desligar o dispositivo e esperar 3 minutos, reinicie o sistema e verifique a hora do sistema novamente:

```bash
root@armsom-sige5:/home/armsom# date   # Sync RTC to system time
Sat Jan 04 2025 15:52:31 CST
```

Isso mostra que a hora do sistema foi atualizada com êxito a partir da hora RTC.
