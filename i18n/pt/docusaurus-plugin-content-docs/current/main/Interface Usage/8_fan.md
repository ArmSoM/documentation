---
description: "Documentação técnica oficial ArmSoM para interface FAN. Encontre especificações de produtos, etapas de configuração, orientações de uso e referências de desenvolvimento incorporadas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "FAN Interface"]
image: /img/armsom-social-card.png
sidebar_label: "8. Interface do ventilador"
slug: /interface-usage/fan
sidebar_position: 8
---

# 8. Interface do ventilador {#8-fan-interface}

## 8.1 Modelo de interface e conexão {#81-interface-model-and-connection}

Os conectores do ventilador e os circuitos de controle variam de acordo com a placa. Os modelos abaixo usam ventiladores 5V com controle de velocidade do lado inferior comutado para PWM. O retorno comutado não é uma saída lógica independente PWM.

| Revisão do produto/hardware | Conector | Definição de alfinete |
| --- | --- | --- |
| Sige5 V1.3, Sige7 V1.1 | CN32, 0.8mm 1×3P | 1: 5V; 2: GND; 3: PWM retorno do lado inferior comutado |
| Sige6 V1.0 | J19, 0.8mm 1×2P | 1: 5V; 2: PWM retorno do lado inferior comutado |
| Outros modelos | Consulte o esquema do produto/tabela de pinos | Não deduza a fiação a partir da contagem de pinos ou da cor do fio |

![sige5-fan](/img/general-tutorial/interface-usage/fan.png)

<div className="armsom-image-caption">sige5-fã</div>

**Notas de conexão:**
- O pino 5V alimenta o ventilador; GND é um terreno fixo.
- Um transistor de placa alterna o retorno do lado inferior. Uma ventoinha de dois fios usa o retorno comutado para controle de velocidade PWM; conectar seu fio negativo ao aterramento fixo desvia deste circuito.
- Num ventilador de três /four-wire, a entrada PWM, a saída do tacómetro e o retorno de alimentação são sinais distintos. Verifique a referência do ventilador, a atribuição dos fios e os pinos da placa; consulte as dimensões na especificação do conector.

## 8.2 Usando o ventilador {#82-using-the-fan}

O exemplo a seguir tem seis estados (0–5). Os limites de temperatura e os valores PWM dependem da imagem e da árvore de dispositivos:

| Temperatura   | Estado | PWM Velocidade |
| ------------- | ----- | --------- |
| Abaixo de 50°C    | 0     | 0         |
| 50°C - 55°C   | 1     | 50        |
| 55°C - 60°C   | 2     | 100       |
| 60°C - 65°C   | 3     | 150       |
| 65°C - 70°C   | 4     | 200       |
| Acima de 70°C    | 5     | 250       |

### 8.2.1 Verify PWM O dispositivo do ventilador é reconhecido {#821-verify-pwm-fan-device-is-recognized}

Após a reinicialização, você pode verificar se o dispositivo do ventilador foi reconhecido e configurado corretamente executando o seguinte comando:

```
root@armsom-sige5:/home/armsom# ls /sys/class/thermal/
```

Se a configuração do pwm-fan for bem-sucedida na árvore de dispositivos, você deverá ver um diretório como `thermal_zoneX`, que contém informações relacionadas ao controle do ventilador.

### 8.2.2 Ajuste de temperatura e velocidade do ventilador {#822-adjusting-temperature-and-fan-speed}

A velocidade do ventilador é controlada pela temperatura. Quando a temperatura do sistema atinge um determinado limite, o sistema ajustará automaticamente a velocidade do ventilador. Você pode simular manualmente as mudanças de temperatura para testar se o ventilador está funcionando corretamente.

Você pode controlar a política de temperatura através do subsistema térmico. Por exemplo, para verificar o status atual da temperatura, você pode usar o seguinte comando:

```
root@armsom-sige5:/home/armsom# cat /sys/class/thermal/thermal_zone0/temp
```

Se a temperatura exceder um determinado limite, o sistema ajustará automaticamente a velocidade do ventilador. Por exemplo, você pode usar testes de estresse para aumentar rapidamente a temperatura do chip e verificar o funcionamento do ventilador:

```
root@armsom-sige5:/home/armsom# stress --cpu 4
```
