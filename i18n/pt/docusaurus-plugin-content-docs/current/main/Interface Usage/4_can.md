---
description: "Documentação técnica oficial do ArmSoM para uso do CAN. Encontre especificações de produtos, etapas de configuração, orientações de uso e referências de desenvolvimento incorporadas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "CAN Usage"]
image: /img/armsom-social-card.png
sidebar_label: "4. CAN Uso"
sidebar_position: 4
---

# 4. CAN Uso {#4-can-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">4.1 Introdução a CAN</a><a href="#doc-section-2">4.2 Exemplo de uso de CAN</a><a href="#doc-section-3">4.3 CAN Teste de comunicação</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 4.1 Introdução a CAN {#41-introduction-to-can}

O protocolo CAN foi desenvolvido pela Bosch na década de 1980 para atender às necessidades da indústria automotiva. Com o tempo, também foi amplamente adotado em outras áreas. CAN é um protocolo de comunicação baseado em mensagens que permite que vários dispositivos se comuniquem através de um barramento. Cada dispositivo (nó) pode enviar mensagens ao barramento, e todos os dispositivos podem receber essas mensagens.

**Principais recursos:**
- **Multimestre**: CAN é um sistema de barramento multimestre onde todos os nós podem iniciar a comunicação.
- **Capacidade em tempo real**: O protocolo CAN é em tempo real, tornando-o adequado para aplicações com alta sensibilidade ao tempo.
- **Tolerância a falhas**: CAN possui forte detecção de erros e tolerância a falhas, permitindo que funcione de maneira confiável em ambientes hostis.
- **Prioridade**: a prioridade da mensagem é determinada pelo ID da mensagem. Quanto menor o ID, maior a prioridade.

<span id="doc-section-2" className="armsom-section-anchor" />

## 4.2 Exemplo de uso de CAN {#42-example-of-using-can}

### 4.2.1 CAN Alfinetes {#421-can-pins}

Para o exemplo ArmSoM-Sige7, a posição de CAN no cabeçalho do pino 40 é a seguinte:

[Sige7 40Pinagem PIN](/pt/interface-usage/40pin#16-armsom-sige7)

| Interface | Fixar        | Função           |
|-----------|------------|--------------------|
| CAN1_TX_M1 | 3          | CAN1_M1 Pino de transmissão de dados |
| CAN1_RX_M1 | 5          | CAN1_M1 Pin de recepção de dados |
| CAN1_RX_M0 | 12         | CAN1_M0 Pino de transmissão de dados |
| CAN1_TX_M0 | 35         | CAN1_M0 Pin de recepção de dados |

### 4.2.2 Conexões de hardware {#422-hardware-connections}
Conexões entre módulos CAN: **CAN_TX** se conecta a **CAN_TX**e **CAN_RX** se conecta a **CAN_RX**.

![can-real](/img/general-tutorial/interface-usage/can-real.png)

<div className="armsom-image-caption">pode-real</div>


### 4.2.3 Configuração do Kernel {#423-kernel-configuration}

- **rockchip_linux_defconfig** configuração:
```bash
CONFIG_CAN=y
CONFIG_CAN_DEV=y
CONFIG_CAN_ROCKCHIP=y
CONFIG_CANFD_ROCKCHIP=y
```

- Configuração do kernel:
```bash
cd kernel
make ARCH=arm64 menuconfig
make savedefconfig
```

- Escolha: 
  - **Suporte de rede** → **CAN suporte ao subsistema de barramento** (`*`)
  - **CAN Drivers de dispositivos** (`*`) → **Drivers de plataforma CAN com suporte Netlink** (`*`)

![can-config](/img/general-tutorial/interface-usage/can-config.png)

<div className="armsom-image-caption">pode-config</div>


### 4.2.4 Configuração do nó DTS {#424-dts-node-configuration}

**Parâmetros principais**:
- **interrompe**: Sinal de interrupção gerado quando uma conversão é concluída.
- **relógio**: Propriedades do relógio usadas para acionar a chave do relógio e a propriedade reset é usada para redefinir o barramento.
- **pinctrl**: Configura as configurações de pinos relacionadas a CAN e a multiplexação de funções.

```bash
/* can1 */
&can1 {
    compatible = "rockchip,can-2.0";
    reg = <0x0 0xfea60000 0x0 0x1000>;
    interrupts = <GIC_SPI 342 IRQ_TYPE_LEVEL_HIGH>;
    clocks = <&cru CLK_CAN1>, <&cru PCLK_CAN1>;
    clock-names = "baudclk", "apb_pclk";
    resets = <&cru SRST_CAN1>, <&cru SRST_P_CAN1>;
    reset-names = "can", "can-apb";
    tx-fifo-depth = <1>;
    rx-fifo-depth = <6>;
    status = "okay";
    assigned-clocks = <&cru CLK_CAN1>;
    assigned-clock-rates = <200000000>;
    pinctrl-names = "default";
    pinctrl-0 = <&can1m0_pins>;  // Configured according to the schematic
};
```

- `compatible = "rockchip,can-1.0"` é usado para corresponder ao driver do controlador CAN.
- `compatible = "rockchip,can-2.0"` é usado para corresponder ao driver do controlador CANFD.
- `assigned-clock-rates` é usado para configurar a taxa de clock CAN. Se a taxa de bits CAN for menor ou igual a 3 Mbps, é recomendado definir o relógio CAN para 100 MHz para sinais mais estáveis. Para taxas de bits superiores a 3 Mbps, um clock 200 MHz é suficiente.
- **pinctrl** configuração: De acordo com o layout real da placa, configure o `can_h` e `can_l` pinos para a funcionalidade CAN.

### 4.2.5 Habilitando CAN Interface de comunicação {#425-enabling-can-communication-interface}

Por padrão, a interface CAN está desabilitada e precisa ser habilitada para uso.

No sistema operacional Ubuntu/debian, o arquivo /boot/uEnv/uEnv. txt é usado para configurar parâmetros de inicialização do sistema e plug-ins da árvore de dispositivos. Você pode ativar ou desativar a sobreposição da árvore de dispositivos CAN editando este arquivo para garantir que o barramento CAN seja carregado corretamente no momento da inicialização.

**Para verificar ou ativar as sobreposições de árvore de dispositivos relacionadas a CAN**, siga estas etapas:

**Exibir configuração de sobreposição de árvore de dispositivos**:
Abrir arquivo: Abra o arquivo/boot/uEnv/uEnv. txt através do terminal.

Para habilitar o `rk3588-can1-m1`, adicione a seguinte linha (como exemplo):

```
dtoverlay=/dtb/overlay/rk3588-armsom-can1-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c0-m1.dtbo
```

Remova o `#` antes do dtoverlay, após a edição, salve o arquivo e saia do editor para reiniciar o sistema para que a configuração tenha efeito:

```bash
armsom@armsom:/boot$ sudo vi /boot/uEnv/uEnvarmsom-sige7.txt
cmdline="earlyprintk console=ttyFIQ0 console=tty1 consoleblank=0 loglevel=7 roott
wait rw rootfstype=ext4"

enable_uboot_overlays=1
#overlay_start

#40pin
#dtoverlay=/dtb/overlay/rk3588-armsom-can1-m0.dtbo
dtoverlay=/dtb/overlay/rk3588-armsom-can1-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c0-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c1-m0.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c3-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c7-m3.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c8-m4.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm2-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm3-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm5-m2.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm6-m2.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm7-m3.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm8-m0.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm12-m0.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm13-m0.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm13-m2.dtbo
```

Após executar as modificações acima, reinicie o sistema
```
armsom@armsom:/boot$ sync
armsom@armsom:/boot$ sudo reboot
```

:::tip
- P: Se o sistema for reinicializado puxando diretamente a energia, é possível que os arquivos não sejam atualizados ou o sistema de sobreposição não consiga iniciar?
- R: Quando você desconecta a energia abruptamente ou força um desligamento, existe o risco de os arquivos não serem sincronizados corretamente da memória (RAM) para o dispositivo de armazenamento (por exemplo, disco rígido ou SSD). Isso acontece porque o sistema operacional normalmente armazena dados em cache na memória e os grava no disco periodicamente. Para evitar esse problema, é recomendável executar o comando "sync" antes de desligar, garantindo que todos os dados sejam gravados no disco antes de desligar ou desligar.

:::

<span id="doc-section-3" className="armsom-section-anchor" />

## 4.3 CAN Teste de comunicação {#43-can-communication-testing}

- **Verifique os dispositivos de rede atuais**:
```bash
ifconfig -a
```

- **Iniciar CAN**:
```bash
ip link set can0 down    # Disable CAN interface
ip link set can0 type can bitrate 500000   # Set bitrate to 500 Kbps
ip -details -statistics link show can0    # Show can0 details
ip link set can0 up      # Enable CAN interface
```

- **Enviar CAN mensagens**:
```bash
cansend can0 123#DEADBEEF            # Send (Standard Frame, Data Frame, ID: 123, Data: DEADBEEF)
cansend can0 123#R                   # Send (Standard Frame, Remote Frame, ID: 123)
cansend can0 00000123#12345678       # Send (Extended Frame, Data Frame, ID: 00000123, Data: DEADBEEF)
cansend can0 00000123#R              # Send (Extended Frame, Remote Frame, ID: 00000123)
```

- **Receba CAN mensagens**:
```bash
candump can0       # Dump CAN messages from can0
```
