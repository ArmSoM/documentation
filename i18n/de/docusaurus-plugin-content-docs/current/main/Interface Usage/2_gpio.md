---
description: "Offizielle ArmSoM technische Dokumentation für die GPIO-Nutzung. Hier finden Sie Produktspezifikationen, Konfigurationsschritte, Nutzungshinweise und Referenzen zur eingebetteten Entwicklung."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "GPIO Usage"]
image: /img/armsom-social-card.png
sidebar_label: "2. GPIO Verwendung"
slug: /interface-usage/gpio
sidebar_position: 2
---

# 2.GPIO Verwendung {#2gpio-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">2.1 Einführung in GPIO</a><a href="#doc-section-2">2.2 GPIO Methode zur Berechnung der Pin-Nummer</a><a href="#doc-section-3">2.3 Multiplexing</a><a href="#doc-section-4">2.4 GPIO Debugging-Methoden</a><a href="#doc-section-5">2.5 GPIO Steuerung</a><a href="#doc-section-6">2.6 Mit Wiring-Armbian</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 2.1 Einführung in GPIO {#21-introduction-to-gpio}

GPIO, kurz für General-Purpose Input/Output, ist eine gängige digitale Eingabe-/Ausgabeschnittstelle in Computern und eingebetteten Systemen. Es ermöglicht Software, die digitalen Ein- und Ausgänge von Hardware wie Schaltern, Sensoren, LEDs usw. zu steuern. GPIO wird normalerweise von Pins auf einem Chip oder Prozessor unterstützt, die so programmiert werden können, dass sie diese Pins als Ein- oder Ausgänge konfigurieren, und ihr Eingangsstatus kann über entsprechende Softwarebefehle gelesen oder der Ausgangsstatus gesteuert werden.

<span id="doc-section-2" className="armsom-section-anchor" />

## 2.2 GPIO Methode zur Berechnung der Pin-Nummer {#22-gpio-pin-number-calculation-method}

RK3588 hat insgesamt 5 GPIO Banken: GPIO0~GPIO4, von denen jede weiter als A0~A7, B0~B7, C0~C7, D0~D7 nummeriert ist. Die folgenden Formeln werden üblicherweise zur Berechnung der Pin-Nummern verwendet:

```bash
 GPIO pin calculation formula: pin = bank * 32 + number

 GPIO group number calculation formula: number = group * 8 + X
```

Beispielsweise lautet die Berechnung für GPIO3_B5: 32 * 3 + 1 * 8 + 5 = 109 ---&gt; Das bedeutet, dass GPIO3_B5 der GPIO Nummer gpio-109 entspricht.

<span id="doc-section-3" className="armsom-section-anchor" />

## 2.3 Multiplexing {#23-multiplexing}

Zusätzlich zur allgemeinen Ein-/Ausgabefunktion können GPIO-Pins andere Multiplexfunktionen haben.

![rockchip-gpio](/img/general-tutorial/interface-usage/gpio.png)

<div className="armsom-image-caption">rockchip-gpio</div>


Aus dem Schaltplan können wir ersehen, dass es am Beispiel von GPIO1_C0 die folgenden Funktionen hat:

| func0    | Funktion1       | Funktion2       | func3        |
| -------- | ----------- | ----------- | ------------ |
| GPIO1_C0 | I2C3_SDA_M0 | UART3_RX_M0 | SPI4_MISO_M0 |

In der System-DTS-Konfiguration ist GPIO1_C0 standardmäßig die Funktion I2C3_SDA_M0. Wenn wir GPIO1_C0 als Funktion UART3_RX_M0 multiplexen möchten, wie sollten wir das tun?

1. Öffnen Sie zunächst den uart3-Knoten und setzen Sie die Pinctrl-Konfiguration auf uart3m0_xfer. Die Pinctrl-Konfiguration ist die kritischste Konfiguration für das Multiplexen von GPIO und multiplext hier GPIO1_C0 als uart3-Funktion.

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

2. Wenn Sie feststellen, dass GPIO1_C0 als I2c3 gemultiplext ist, deaktivieren Sie es im DTS.

```bash
&i2c3 {
	status = "disabled";
};
```

Auf diese Weise haben wir GPIO1_C0 als Funktion UART3_RX_M0 gemultiplext.


<span id="doc-section-4" className="armsom-section-anchor" />

## 2.4 GPIO Debugging-Methoden {#24-gpio-debugging-methods}

### 2.4.1 Lesen Sie GPIO Statusinformationen {#241-read-gpio-status-information}

Das Debugfs-Dateisystem soll Entwicklern mehr Kernel-Daten für Debugging-Zwecke zur Verfügung stellen. Das Debuggen von GPIO kann auch mithilfe des Debugfs-Dateisystems erfolgen, um weitere Kernel-Informationen zu erhalten. Die GPIO-Schnittstelle im Debugfs-Dateisystem ist /sys/kernel/debug/gpio, und Sie können die Informationen von dieser Schnittstelle wie folgt lesen:


<details className="armsom-long-code"><summary>Vollständigen Code/Befehle und Ausgabe erweitern (vollständiges Original)</summary>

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


Anhand der gelesenen Informationen können wir erkennen, dass der Kernel den aktuellen Status des GPIO auflistet. Beispielsweise entspricht für die Gruppe GPIO0 gpio-15 (GPIO0_B7) dem DTS-Knoten led_rgb_b und gibt einen niedrigen Pegel (out lo) aus.

### 2.4.2 Vpinmux-pins anzeigen {#242-view-pinmux-pins}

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

Wir können Pin 13 (gpio0-13): fiq-debugger (GPIO UNCLAIMED) function uart2 group uart2m0-xfer als Beispiel nehmen:

Der Knotenname, der gpio0-13 entspricht, ist fiq-debugger. Dieser Knoten wird mithilfe der Pinctrl-Konfiguration als serielle Debug-Funktion gemultiplext, und der Pinctrl-Wert ist uart2m0-xfer.

<span id="doc-section-5" className="armsom-section-anchor" />

## 2.5 GPIO Steuerung {#25-gpio-control}

### 2.5.1 GPIO sysfs-Schnittstelle {#251-gpio-sysfs-interface}

Steuerung von GPIO im Benutzerbereich basierend auf sysfs:
Die Methode zur Steuerung von GPIO über sysfs basiert hauptsächlich auf der vom Kernel bereitgestellten Steuerschnittstellendatei GPIO. Mit anderen Worten: Es steuert die entsprechende GPIO-Schnittstelle, indem es Dateien im Verzeichnis/sys/class/gpio liest und schreibt.

```bash
echo 109 > /sys/class/gpio/export                  # Export the corresponding GPIO
echo out > /sys/class/gpio/gpio109/direction       # Set the GPIO as output direction
echo 1 > /sys/class/gpio/gpio109/value             # Set high output level
cat /sys/class/gpio/gpio109/value                  # Get the current GPIO status, whether it is high or low level
echo 109 > /sys/class/gpio/unexport                # Release the requested GPIO
```

Hinweis: Nur wenn der GPIO3_B5-Pin nicht von anderen Peripheriegeräten gemultiplext wird, können wir ihn exportieren und dann verwenden.

### 2.5.2 GPIOD Verwendung {#252-gpiod-usage}

libgpiod ist eine Zeichengeräteschnittstelle, und die GPIO-Zugriffskontrolle wird durch die Bearbeitung von Zeichengerätedateien (z. B./dev/gpiodchip0) und die Bereitstellung von Befehlstools, C-Bibliotheken und Python-Kapselung über libgpiod erreicht.

Um libgpiod verwenden zu können, muss die libgpiod-Bibliothek auf dem Board installiert werden:
```bash
#Install the gpiod command-line tool
sudo apt install gpiod
```

Die Verwendung des gpiod-Tools unterscheidet sich von der der sysfs-Schnittstelle. gpiod wird in Controller-Einheiten gemessen und dann bis hin zu Portnummern und Indexnummern detailliert, wobei gpiod zwei Datenpunkte verwendet, um die Pins zu bestimmen

| Pin    | Controller       | Hafen       | Index        | gpiod    |
| -------- | ----------- | ----------- | ------------ | ------------ |
| GPIO3_C1 | 3           | C           | 1            | 3 17(2x8+1)  |
| GPIO3_B7 | 3           | B           | 7            | 3 15(1X8+7)  |
| GPIO1_B2 | 1           | B           | 2            | 1 10(1x8+1)  |

Am Beispiel von GPO3_C3 lauten die häufig verwendeten Befehlszeilen wie folgt:
```bash
gpiodetect                  # List all GPIO controllers
gpioinfo 3       # List the first set of controller pin groups
gpioset 3 19=0             # Set pin 3 of the first group controller number to low level
gpioget 3 19                  # Obtain the pin status of controller number 3 in the first group
gpiomon 3 19      # Monitor the pin status of controller number 3 in the first group
```

`Not all pins can be controlled using libgpiod, such as some already used pins like LED`

<span id="doc-section-6" className="armsom-section-anchor" />

## 2.6 Verwendung `wiring-armbian` {#26-using-wiring-armbian}

Laden Sie die herunter `wiring-armbian` Code von [Verkabelung-Armbian](https://github.com/ArmSoM/wiring-armbian).

- Testen Sie die Ausgabe des `gpio readall` Befehl wie folgt:

:::note

Das Folgende ist eine historische Sige7-Ausgabe von WiringOP, keine Verkabelungsreferenz für aktuelle Platinen. Die alte Zuordnung für die Pins 13/15 unterscheidet sich vom V1.1-Schema: 13=GPIO3_C0 (112), 15=GPIO3_B7 (111). Befolgen Sie die Pin-Definition des Produkts und überprüfen Sie die installierte WiringOP-Platinenzuordnung. Verwenden Sie diese Beispielnummern nicht für andere Sige-Modelle.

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

- Stellen Sie den GPIO-Pin auf den Ausgabemodus ein. Der dritte Parameter sollte sein `wPi` Nummer des Ziel-Pins.

```
root@armsom-sige7:~/wiring-armbian# gpio mode 2 out
```

- Stellen Sie den GPIO-Pin auf einen niedrigen Pegel ein. Verwenden Sie nach der Einstellung ein Multimeter, um die Pin-Spannung zu messen. Wenn es 0V ist, ist die Einstellung des niedrigen Pegels erfolgreich.

```
root@armsom-sige7:~/wiring-armbian# gpio write 2 0
```

- Stellen Sie den GPIO-Pin auf einen hohen Pegel ein. Verwenden Sie nach der Einstellung ein Multimeter, um die Pin-Spannung zu messen. Wenn es 3.3V ist, ist die Einstellung auf hohes Niveau erfolgreich.

```
root@armsom-sige7:~/wiring-armbian# gpio write 2 1
```

- Befolgen Sie für andere Stifte die gleichen Schritte und passen Sie die an `wPi` Nummer, die mit dem Ziel-Pin übereinstimmt.

---

## 2.7 FAQs {#27-faqs}

**Q1**: Was soll ich tun, wenn der Fehler auftritt? `gpioset: error setting the GPIO line values: Device or resource busy` oder `-bash: echo: write error: Device or resource busy` Tritt auf, wenn GPIO verwendet wird?  
**A1**: Dieser Fehler weist normalerweise darauf hin, dass der Pin GPIO bereits von einem anderen Prozess oder einer anderen Funktion belegt ist. Die wahrscheinliche Ursache ist, dass der Pin als GPIO konfiguriert oder einer anderen Multiplex-Funktion im Gerätebaum zugewiesen ist, wodurch er nicht zugänglich ist.

**Q2**: Wie kann ich Fehler beheben, wenn die gemessene Spannung einer PIN falsch ist?  
**A2**: Wenn die gemessene Spannung des PINs nicht den Erwartungen entspricht und externe Faktoren ausgeschlossen wurden, prüfen Sie, ob die an den PIN angeschlossene IO-Spannungsquelle ordnungsgemäß funktioniert und stellen Sie sicher, dass die IO-Domänenkonfiguration für den PIN korrekt ist.
