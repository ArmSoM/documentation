---
description: "Documentación técnica oficial ArmSoM para el uso GPIO. Encuentre especificaciones de productos, pasos de configuración, guías de uso y referencias de desarrollo integradas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "GPIO Usage"]
image: /img/armsom-social-card.png
sidebar_label: "2. GPIO Uso"
slug: /interface-usage/gpio
sidebar_position: 2
---

# 2.GPIO Uso {#2gpio-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">2.1 Introducción a GPIO</a><a href="#doc-section-2">2.2 GPIO Método de cálculo del número de pin</a><a href="#doc-section-3">2.3 Multiplexación</a><a href="#doc-section-4">2.4 GPIO Métodos de depuración</a><a href="#doc-section-5">2.5 GPIO Controlar</a><a href="#doc-section-6">2.6 Usando cableado-armbian</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 2.1 Introducción a GPIO {#21-introduction-to-gpio}

GPIO, abreviatura de Entrada/Salida de uso general, es una interfaz de entrada/salida digital común en computadoras y sistemas integrados. Permite que el software controle las entradas y salidas digitales del hardware, como interruptores, sensores, LED, etc. GPIO generalmente está respaldado por pines en un chip o procesador, que se puede programar para configurar estos pines como entradas o salidas, y su estado de entrada se puede leer o controlar el estado de salida a través de los comandos de software correspondientes.

<span id="doc-section-2" className="armsom-section-anchor" />

## 2.2 GPIO Método de cálculo del número de pin {#22-gpio-pin-number-calculation-method}

RK3588 tiene un total de 5 GPIO bancos: GPIO0~GPIO4, cada uno de los cuales está numerado como A0~A7, B0~B7, C0~C7, D0~D7. Las siguientes fórmulas se utilizan comúnmente para calcular los números de PIN:

```bash
 GPIO pin calculation formula: pin = bank * 32 + number

 GPIO group number calculation formula: number = group * 8 + X
```

Por ejemplo, el cálculo para GPIO3_B5: 32 * 3 + 1 * 8 + 5 = 109 ---&gt; Esto significa que GPIO3_B5 corresponde al GPIO número gpio-109.

<span id="doc-section-3" className="armsom-section-anchor" />

## 2.3 Multiplexación {#23-multiplexing}

Además de la función general de entrada/salida, los pines GPIO pueden tener otras funciones de multiplexación.

![rockchip-gpio](/img/general-tutorial/interface-usage/gpio.png)

<div className="armsom-image-caption">rockchip-gpio</div>


En el esquema, podemos ver que usando GPIO1_C0 como ejemplo, tiene las siguientes funciones:

| func0    | func1       | func2       | func3        |
| -------- | ----------- | ----------- | ------------ |
| GPIO1_C0 | I2C3_SDA_M0 | UART3_RX_M0 | SPI4_MISO_M0 |

En la configuración DTS del sistema, GPIO1_C0 tiene por defecto la función I2C3_SDA_M0. Si queremos multiplexar GPIO1_C0 como la función UART3_RX_M0, ¿cómo debemos hacerlo?

1. Primero, abra el nodo uart3 y establezca la configuración pinctrl en uart3m0_xfer. La configuración pinctrl es la configuración más crítica para la multiplexación GPIO, y aquí multiplexa GPIO1_C0 como la función uart3.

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

2. Si encuentra que GPIO1_C0 está multiplexado como I2c3, desactívelo en el dts.

```bash
&i2c3 {
	status = "disabled";
};
```

De esta forma, hemos multiplexado GPIO1_C0 como la función UART3_RX_M0.


<span id="doc-section-4" className="armsom-section-anchor" />

## 2.4 GPIO Métodos de depuración {#24-gpio-debugging-methods}

### 2.4.1 Leer GPIO Información de estado {#241-read-gpio-status-information}

El sistema de archivos Debugfs está diseñado para proporcionar a los desarrolladores más datos del kernel para fines de depuración. La depuración de GPIO también se puede realizar utilizando el sistema de archivos Debugfs para obtener más información del kernel. La interfaz GPIO en el sistema de archivos Debugfs es /sys/kernel/debug/gpio, y puede leer la información de esta interfaz de la siguiente manera:


<details className="armsom-long-code"><summary>Expandir código/comandos completos y salida (original completo)</summary>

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


A partir de la información leída, podemos ver que el kernel enumera el estado actual del GPIO. Por ejemplo, para el grupo GPIO0, gpio-15 (GPIO0_B7) corresponde al nodo dts led_rgb_b y genera un nivel bajo (out lo).

### 2.4.2 Vvista pinmux-pins {#242-view-pinmux-pins}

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

Podemos tomar el pin 13 (gpio0-13): fiq-debugger (GPIO UNCLAIMED) función uart2 grupo uart2m0-xfer como ejemplo:

El nombre de nodo correspondiente a gpio0-13 es fiq-debugger. Este nodo se multiplexa como función serial de depuración usando la configuración pinctrl, y el valor de pinctrl es uart2m0-xfer.

<span id="doc-section-5" className="armsom-section-anchor" />

## 2.5 GPIO Controlar {#25-gpio-control}

### 2.5.1 GPIO interfaz sysfs {#251-gpio-sysfs-interface}

Controlando GPIO en el espacio de usuario basado en sysfs:
El método de control de GPIO a través de sysfs se basa principalmente en el archivo de interfaz de control GPIO proporcionado por el kernel. En otras palabras, controla la interfaz gpio correspondiente leyendo y escribiendo archivos en el directorio/sys/class/gpio.

```bash
echo 109 > /sys/class/gpio/export                  # Export the corresponding GPIO
echo out > /sys/class/gpio/gpio109/direction       # Set the GPIO as output direction
echo 1 > /sys/class/gpio/gpio109/value             # Set high output level
cat /sys/class/gpio/gpio109/value                  # Get the current GPIO status, whether it is high or low level
echo 109 > /sys/class/gpio/unexport                # Release the requested GPIO
```

Nota: Solo cuando el pin GPIO3_B5 no esté multiplexado por otros periféricos, podremos exportarlo y luego usarlo.

### 2.5.2 GPIOD Uso {#252-gpiod-usage}

libgpiod es una interfaz de dispositivo de caracteres y el control de acceso GPIO se logra manipulando archivos de dispositivo de caracteres (como/dev/gpiodchip0) y proporcionando herramientas de comando, bibliotecas C y encapsulación de Python a través de libgpiod.

Para utilizar libgpiod, es necesario instalar la biblioteca libgpiod en la placa:
```bash
#Install the gpiod command-line tool
sudo apt install gpiod
```

El uso de la herramienta gpiod es diferente al de la interfaz sysfs. gpiod se mide en unidades de controladores y luego se detalla hasta los números de puerto y números de índice, donde gpiod usa dos puntos de datos para determinar los pines.

| Alfiler    | Controlador       | Puerto       | índice        | gpiodo    |
| -------- | ----------- | ----------- | ------------ | ------------ |
| GPIO3_C1 | 3           | C           | 1            | 3 17(2x8+1)  |
| GPIO3_B7 | 3           | B           | 7            | 3 15(1X8+7)  |
| GPIO1_B2 | 1           | B           | 2            | 1 10(1x8+1)  |

Tomando GPO3_C3 como ejemplo, las líneas de comando comúnmente utilizadas son las siguientes:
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

Descarga el `wiring-armbian` código de [cableado-armbian](https://github.com/ArmSoM/wiring-armbian).

- Pruebe la salida del `gpio readall` comando de la siguiente manera:

:::note

La siguiente es una salida histórica Sige7 de WiringOP, no una referencia de cableado para placas actuales. Su antiguo mapeo para pines 13/15 difiere del esquema V1.1: 13=GPIO3_C0 (112), 15=GPIO3_B7 (111). Siga la definición de pines del producto y verifique la asignación de la placa WiringOP instalada. No reutilice estos números de ejemplo en otros modelos de Sige.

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

- Configure el pin GPIO en modo de salida. El tercer parámetro debe ser el `wPi` número del pin objetivo.

```
root@armsom-sige7:~/wiring-armbian# gpio mode 2 out
```

- Establezca el pin GPIO en nivel bajo. Después de la configuración, use un multímetro para medir el voltaje del pin. Si es 0V, la configuración de nivel bajo se realizó correctamente.

```
root@armsom-sige7:~/wiring-armbian# gpio write 2 0
```

- Establezca el pin GPIO en nivel alto. Después de la configuración, use un multímetro para medir el voltaje del pin. Si es 3.3V, la configuración de alto nivel es exitosa.

```
root@armsom-sige7:~/wiring-armbian# gpio write 2 1
```

- Para otros pines, siga los mismos pasos y ajuste el `wPi` número para que coincida con el pin objetivo.

---

## 2.7 Preguntas frecuentes {#27-faqs}

**Q1**: ¿Qué debo hacer si el error `gpioset: error setting the GPIO line values: Device or resource busy` o `-bash: echo: write error: Device or resource busy` ocurre al usar GPIO?  
**A1**: Este error generalmente indica que el pin GPIO ya está ocupado por otro proceso o función. La causa probable es que el pin esté configurado como GPIO o asignado a otra función multiplexada en el árbol de dispositivos, lo que lo hace inaccesible.

**Q2**: ¿Cómo debo solucionar el problema si el voltaje medido de un PIN es incorrecto?  
**A2**: Si el voltaje medido del PIN no es el esperado y se han descartado factores externos, verifique si la fuente de voltaje IO conectada al PIN está funcionando correctamente y verifique que la configuración del dominio IO para el PIN sea correcta.
