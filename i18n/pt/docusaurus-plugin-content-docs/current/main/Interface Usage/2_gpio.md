---
description: "Documentação técnica oficial do ArmSoM para uso do GPIO. Encontre especificações de produtos, etapas de configuração, orientações de uso e referências de desenvolvimento incorporadas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "GPIO Usage"]
image: /img/armsom-social-card.png
sidebar_label: "2. GPIO Uso"
slug: /interface-usage/gpio
sidebar_position: 2
---

# 2.GPIO Uso {#2gpio-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">2.1 Introdução a GPIO</a><a href="#doc-section-2">2.2 GPIO Método de cálculo do número do pino</a><a href="#doc-section-3">2.3 Multiplexação</a><a href="#doc-section-4">2.4 GPIO Métodos de depuração</a><a href="#doc-section-5">2.5 GPIO Controle</a><a href="#doc-section-6">2.6 Usando fiação-armbian</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 2.1 Introdução a GPIO {#21-introduction-to-gpio}

GPIO, abreviação de Entrada/Saída de Uso Geral, é uma interface de entrada/saída digital comum em computadores e sistemas embarcados. Ele permite que o software controle as entradas e saídas digitais do hardware, como interruptores, sensores, LEDs, etc. GPIO é normalmente suportado por pinos em um chip ou processador, que podem ser programados para configurar esses pinos como entradas ou saídas, e seu status de entrada pode ser lido ou o status de saída controlado por meio de comandos de software correspondentes.

<span id="doc-section-2" className="armsom-section-anchor" />

## 2.2 GPIO Método de cálculo do número do pino {#22-gpio-pin-number-calculation-method}

RK3588 tem um total de 5 GPIO bancos: GPIO0~GPIO4, cada um dos quais é numerado como A0~A7, B0~B7, C0~C7, D0~D7. As seguintes fórmulas são comumente usadas para calcular os números dos pinos:

```bash
 GPIO pin calculation formula: pin = bank * 32 + number

 GPIO group number calculation formula: number = group * 8 + X
```

Por exemplo, o cálculo para GPIO3_B5: 32 * 3 + 1 * 8 + 5 = 109 ---&gt; Isso significa que GPIO3_B5 corresponde ao número GPIO gpio-109.

<span id="doc-section-3" className="armsom-section-anchor" />

## 2.3 Multiplexação {#23-multiplexing}

Além da função geral de entrada/saída, os pinos GPIO podem ter outras funções de multiplexação.

![rockchip-gpio](/img/general-tutorial/interface-usage/gpio.png)

<div className="armsom-image-caption">rockchip-gpio</div>


Pelo esquema, podemos ver que usando GPIO1_C0 como exemplo, ele possui as seguintes funções:

| função0    | função1       | função2       | função3        |
| -------- | ----------- | ----------- | ------------ |
| GPIO1_C0 | I2C3_SDA_M0 | UART3_RX_M0 | SPI4_MISO_M0 |

Na configuração DTS do sistema, GPIO1_C0 é padronizado para a função I2C3_SDA_M0. Se quisermos multiplexar GPIO1_C0 como a função UART3_RX_M0, como devemos fazer isso?

1. Primeiro, abra o nó uart3 e defina a configuração pinctrl para uart3m0_xfer. A configuração pinctrl é a configuração mais crítica para multiplexação GPIO, e aqui ela multiplexa GPIO1_C0 como a função uart3.

```bash
&uart3 {
	pinctrl-names = "default";
	pinctrl-0 = <&uart3m0_xfer>;
	status = "okay";
};

&pinctrl {
	uart3 {
		/omit-if-no-ref/
		uart3m0_xfer: uart3m0-xfer {
			rockchip,pins =
				/* uart3_rx_m0 */
				<1 RK_PC0 10 &pcfg_pull_up>,   # Multiplex GPIO1_C0 as uart3_rx_m0 
				/* uart3_tx_m0 */
				<1 RK_PC1 10 &pcfg_pull_up>;   # Multiplex GPIO1_C1 as uart3_tx_m0 
		};
	};
};

```

2. Se você achar que GPIO1_C0 é multiplexado como I2c3, desative-o no dts.

```bash
&i2c3 {
	status = "disabled";
};
```

Desta forma, multiplexamos GPIO1_C0 como a função UART3_RX_M0.


<span id="doc-section-4" className="armsom-section-anchor" />

## 2.4 GPIO Métodos de depuração {#24-gpio-debugging-methods}

### 2.4.1 Leia GPIO Informações de status {#241-read-gpio-status-information}

O sistema de arquivos Debugfs foi projetado para fornecer aos desenvolvedores mais dados do kernel para fins de depuração. A depuração de GPIO também pode ser feita usando o sistema de arquivos Debugfs para obter mais informações do kernel. A interface GPIO no sistema de arquivos Debugfs é /sys/kernel/debug/gpio, e você pode ler as informações desta interface da seguinte forma:


<details className="armsom-long-code"><summary>Expanda o código/comandos completos e a saída (original completo)</summary>

```bash
armsom@armsom:~$ sudo cat /sys/kernel/debug/gpio
gpiochip0: GPIOs 0-31, parent: platform/fd8a0000.gpio, gpio0:
 gpio-15  (                    |led_rgb_b           ) out lo
 gpio-20  (                    |reset               ) out lo ACTIVE LOW
 gpio-21  (                    |bt_default_wake_host) in  hi

gpiochip1: GPIOs 32-63, parent: platform/fec20000.gpio, gpio1:
 gpio-34  (                    |bt_default_rts      ) in  hi
 gpio-36  (                    |vcc3v3-pcie30       ) out lo
 gpio-40  (                    |camera-pwdn-gpio    ) out hi
 gpio-54  (                    |hdmirx-det          ) in  lo ACTIVE LOW
 gpio-58  (                    |vcc3v3-pcie2x1l0    ) out hi
 gpio-61  (                    |headset_gpio        ) in  hi

gpiochip2: GPIOs 64-95, parent: platform/fec30000.gpio, gpio2:
 gpio-78  (                    |vbus5v0-typec       ) out lo

gpiochip3: GPIOs 96-127, parent: platform/fec40000.gpio, gpio3:
 gpio-101 (                    |vcc-5v0-gpio-regulat) out hi
 gpio-102 (                    |bt_default_reset    ) out lo
 gpio-104 (                    |reset               ) out hi
 gpio-125 (                    |bt-wake-gpio-regulat) out hi

gpiochip4: GPIOs 128-159, parent: platform/fec50000.gpio, gpio4:
 gpio-130 (                    |wifi-diable-gpio-reg) out hi
 gpio-134 (                    |sbu1-dc             ) out lo
 gpio-135 (                    |sbu2-dc             ) out lo
 gpio-136 (                    |vcc5v0-host-regulato) out hi
 gpio-149 (                    |led_rgb_r           ) out lo

gpiochip5: GPIOs 509-511, parent: platform/rk806-pinctrl.9.auto, rk806-gpio, can sleep:
```

</details>


Pelas informações lidas, podemos ver que o kernel lista o status atual do GPIO. Por exemplo, para o grupo GPIO0, gpio-15 (GPIO0_B7) corresponde ao nó dts led_rgb_b e gera um nível baixo (out lo).

### 2.4.2 V visualizar pinmux-pins {#242-view-pinmux-pins}

```bash
armsom@armsom:~$ sudo cat /sys/kernel/debug/pinctrl/pinctrl-rockchip-pinctrl/pinmux-pins
Pinmux settings per pin
Format: pin (name): mux_owner gpio_owner hog?
pin 0 (gpio0-0): (MUX UNCLAIMED) (GPIO UNCLAIMED)
pin 1 (gpio0-1): (MUX UNCLAIMED) (GPIO UNCLAIMED)
pin 2 (gpio0-2): (MUX UNCLAIMED) (GPIO UNCLAIMED)
pin 3 (gpio0-3): (MUX UNCLAIMED) (GPIO UNCLAIMED)
pin 4 (gpio0-4): fe2c0000.mmc (GPIO UNCLAIMED) function sdmmc group sdmmc-det
pin 5 (gpio0-5): feb20000.spi (GPIO UNCLAIMED) function spi2 group spi2m2-pins
pin 6 (gpio0-6): feb20000.spi (GPIO UNCLAIMED) function spi2 group spi2m2-pins
pin 7 (gpio0-7): (MUX UNCLAIMED) (GPIO UNCLAIMED)
pin 8 (gpio0-8): 6-0051 (GPIO UNCLAIMED) function hym8563 group rtc-int
pin 9 (gpio0-9): feb20000.spi (GPIO UNCLAIMED) function spi2 group spi2m2-cs0
pin 10 (gpio0-10): wireless-wlan (GPIO UNCLAIMED) function wireless-wlan group wifi-host-wake-irq
pin 11 (gpio0-11): feb20000.spi (GPIO UNCLAIMED) function spi2 group spi2m2-pins
pin 12 (gpio0-12): (MUX UNCLAIMED) (GPIO UNCLAIMED)
pin 13 (gpio0-13): fiq-debugger (GPIO UNCLAIMED) function uart2 group uart2m0-xfer
pin 14 (gpio0-14): fiq-debugger (GPIO UNCLAIMED) function uart2 group uart2m0-xfer
pin 15 (gpio0-15): leds gpio0:15 function leds group led-rgb-b
pin 16 (gpio0-16): (MUX UNCLAIMED) (GPIO UNCLAIMED)
pin 17 (gpio0-17): (MUX UNCLAIMED) (GPIO UNCLAIMED)
pin 18 (gpio0-18): (MUX UNCLAIMED) (GPIO UNCLAIMED)
pin 19 (gpio0-19): (MUX UNCLAIMED) (GPIO UNCLAIMED)
pin 20 (gpio0-20): sdio-pwrseq gpio0:20 function sdio-pwrseq group wifi-enable-h
pin 21 (gpio0-21): (MUX UNCLAIMED) gpio0:21
...
```

Podemos pegar o pino 13 (gpio0-13): fiq-debugger (GPIO UNCLAIMED) função uart2 grupo uart2m0-xfer como exemplo:

O nome do nó correspondente a gpio0-13 é fiq-debugger. Este nó é multiplexado como a função serial de depuração usando a configuração pinctrl e o valor pinctrl é uart2m0-xfer.

<span id="doc-section-5" className="armsom-section-anchor" />

## 2.5 GPIO Controle {#25-gpio-control}

### 2.5.1 GPIO interface sysfs {#251-gpio-sysfs-interface}

Controlando GPIO no espaço do usuário baseado em sysfs:
O método de controle de GPIO através de sysfs é baseado principalmente no arquivo de interface de controle GPIO fornecido pelo kernel. Em outras palavras, ele controla a interface gpio correspondente lendo e gravando arquivos no diretório/sys/class/gpio.

```bash
echo 109 > /sys/class/gpio/export                  # Export the corresponding GPIO
echo out > /sys/class/gpio/gpio109/direction       # Set the GPIO as output direction
echo 1 > /sys/class/gpio/gpio109/value             # Set high output level
cat /sys/class/gpio/gpio109/value                  # Get the current GPIO status, whether it is high or low level
echo 109 > /sys/class/gpio/unexport                # Release the requested GPIO
```

Nota: Somente quando o pino GPIO3_B5 não for multiplexado por outros periféricos, podemos exportá-lo e depois usá-lo.

### 2.5.2 GPIOD Uso {#252-gpiod-usage}

libgpiod é uma interface de dispositivo de caracteres e o controle de acesso GPIO é obtido manipulando arquivos de dispositivos de caracteres (como/dev/gpiodchip0) e fornecendo ferramentas de comando, bibliotecas C e encapsulamento Python por meio de libgpiod.

Para usar o libgpiod, é necessário instalar a biblioteca libgpiod na placa:
```bash
#Install the gpiod command-line tool
sudo apt install gpiod
```

O uso da ferramenta gpiod é diferente daquele da interface sysfs. O gpiod é medido em unidades de controladores e depois detalhado em números de porta e números de índice, onde o gpiod usa dois pontos de dados para determinar os pinos

| Fixar    | Controlador       | Porto       | Índice        | gpiod    |
| -------- | ----------- | ----------- | ------------ | ------------ |
| GPIO3_C1 | 3           | C           | 1            | 3 17(2x8+1)  |
| GPIO3_B7 | 3           | B           | 7            | 3 15(1X8+7)  |
| GPIO1_B2 | 1           | B           | 2            | 1 10(1x8+1)  |

Tomando GPO3_C3 como exemplo, as linhas de comando comumente usadas são as seguintes:
```bash
gpiodetect                  # List all GPIO controllers
gpioinfo 3       # List the first set of controller pin groups
gpioset 3 19=0             # Set pin 3 of the first group controller number to low level
gpioget 3 19                  # Obtain the pin status of controller number 3 in the first group
gpiomon 3 19      # Monitor the pin status of controller number 3 in the first group
```

`Not all pins can be controlled using libgpiod, such as some already used pins like LED`

<span id="doc-section-6" className="armsom-section-anchor" />

## 2.6 Usando `wiring-armbian` {#26-using-wiring-armbian}

Baixe o `wiring-armbian` código de [fiação-armbian](https://github.com/ArmSoM/wiring-armbian).

- Teste a saída do `gpio readall` comando da seguinte forma:

:::note

A seguir está a saída histórica Sige7 do WiringOP, não uma referência de fiação para placas atuais. Seu antigo mapeamento para pinos 13/15 difere do esquema V1.1: 13=GPIO3_C0 (112), 15=GPIO3_B7 (111). Siga a definição do pino do produto e verifique o mapeamento da placa WiringOP instalada. Não reutilize esses números de exemplo em outros modelos Sige.

:::

```
 +------+-----+----------+--------+---+  ArmSoM-Sige7(BPI-M7) +---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 |      |     |     3.3V |        |   |  1 || 2  |   |        | 5V       |     |      |
 |  139 |   0 |    SDA.7 |     IN | 1 |  3 || 4  |   |        | 5V       |     |      |
 |  138 |   1 |    SCL.7 |     IN | 1 |  5 || 6  |   |        | GND      |     |      |
 |  115 |   2 |    PWM15 |    OUT | 0 |  7 || 8  | 1 | ALT10  | GPIO0_B5 | 3   | 13   |
 |      |     |      GND |        |   |  9 || 10 | 1 | ALT10  | GPIO0_B6 | 4   | 14   |
 |  113 |   5 | GPIO3_C1 |     IN | 0 | 11 || 12 | 1 | IN     | GPIO3_B5 | 6   | 109  |
 |  111 |   7 | GPIO3_B7 |     IN | 0 | 13 || 14 |   |        | GND      |     |      |
 |  112 |   8 | GPIO3_C0 |     IN | 0 | 15 || 16 | 0 | IN     | GPIO3_A4 | 9   | 100  |
 |      |     |     3.3V |        |   | 17 || 18 | 1 | IN     | GPIO4_C4 | 10  | 148  |
 |   42 |  11 | SPI0_TXD |     IN | 1 | 19 || 20 |   |        | GND      |     |      |
 |   41 |  12 | SPI0_RXD |     IN | 1 | 21 || 22 |   |        | SARADC_IN4 |     |      |
 |   43 |  14 | SPI0_CLK |     IN | 1 | 23 || 24 | 1 | IN     | SPI0_CS0 | 15  | 44   |
 |      |     |      GND |        |   | 25 || 26 | 1 | IN     | SPI0_CS1 | 16  | 45   |
 |  150 |  17 | GPIO4_C6 |     IN | 1 | 27 || 28 | 0 | OUT    | GPIO4_C5 | 18  | 149  |
 |   63 |  19 | GPIO1_D7 |     IN | 1 | 29 || 30 |   |        | GND      |     |      |
 |   47 |  20 | GPIO1_B7 |     IN | 1 | 31 || 32 | 0 | IN     | GPIO3_C2 | 21  | 114  |
 |  103 |  22 | GPIO3_A7 |     IN | 1 | 33 || 34 |   |        | GND      |     |      |
 |  110 |  23 | GPIO3_B6 |     IN | 0 | 35 || 36 | 0 | IN     | GPIO3_B1 | 24  | 105  |
 |    0 |  25 | GPIO0_A0 |     IN | 1 | 37 || 38 | 0 | IN     | GPIO3_B2 | 26  | 106  |
 |      |     |      GND |        |   | 39 || 40 | 1 | IN     | GPIO3_B3 | 27  | 107  |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+  ArmSoM-Sige7(BPI-M7) +---+--------+----------+-----+------+
```

- Defina o pino GPIO para o modo de saída. O terceiro parâmetro deve ser o `wPi` número do pino alvo.

```
root@armsom-sige7:~/wiring-armbian# gpio mode 2 out
```

- Defina o pino GPIO para nível baixo. Após a configuração, use um multímetro para medir a tensão do pino. Se for 0V, a configuração de baixo nível foi bem-sucedida.

```
root@armsom-sige7:~/wiring-armbian# gpio write 2 0
```

- Defina o pino GPIO para nível alto. Após a configuração, use um multímetro para medir a tensão do pino. Se for 3.3V, a configuração de alto nível foi bem-sucedida.

```
root@armsom-sige7:~/wiring-armbian# gpio write 2 1
```

- Para outros pinos, siga os mesmos passos e ajuste o `wPi` número para corresponder ao pino de destino.

---

## 2.7 Perguntas frequentes {#27-faqs}

**Q1**: O que devo fazer se o erro `gpioset: error setting the GPIO line values: Device or resource busy` ou `-bash: echo: write error: Device or resource busy` ocorre ao usar GPIO?  
**A1**: Este erro normalmente indica que o pino GPIO já está ocupado por outro processo ou função. A causa provável é que o pino esteja configurado como GPIO ou atribuído a outra função multiplexada na árvore de dispositivos, tornando-o inacessível.

**Q2**: Como devo solucionar o problema se a tensão medida de um PIN estiver incorreta?  
**A2**: Se a tensão medida do PIN não for a esperada e fatores externos tiverem sido descartados, verifique se a fonte de tensão IO conectada ao PIN está funcionando corretamente e verifique se a configuração do domínio IO para o PIN está correta.
