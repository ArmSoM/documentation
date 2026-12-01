---
description: "Documentation technique officielle de ArmSoM pour GPIO Usage. Retrouvez les spécifications du produit, les étapes de configuration, les instructions d’utilisation et les références pour le développement embarqué."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "GPIO Usage"]
image: /img/armsom-social-card.png
sidebar_label: "2. Utilisation de GPIO"
slug: /interface-usage/gpio
sidebar_position: 2
---

# Utilisation de 2.GPIO {#2gpio-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">2.1 Introduction à GPIO</a><a href="#doc-section-2">Méthode de calcul du numéro d'épingle 2.2 GPIO</a><a href="#doc-section-3">Multiplexage 2.3</a><a href="#doc-section-4">Méthodes de débogage 2.4 GPIO</a><a href="#doc-section-5">Contrôle 2.5 GPIO</a><a href="#doc-section-6">2.6 Utilisation de la main-câble</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 2.1 Introduction à GPIO {#21-introduction-to-gpio}

GPIO, court pour l'entrée/sortie générale, est une interface d'entrée/sortie numérique commune dans les ordinateurs et les systèmes embarqués. Il permet aux logiciels de contrôler les entrées et sorties numériques du matériel, tels que les commutateurs, capteurs, LED, etc. GPIO est généralement supporté par des broches sur une puce ou un processeur, qui peuvent être programmées pour configurer ces broches comme entrées ou sorties, et leur état d'entrée peut être lu ou contrôlé par des commandes logicielles correspondantes.

<span id="doc-section-2" className="armsom-section-anchor" />

## Méthode de calcul du numéro d'épingle 2.2 GPIO {#22-gpio-pin-number-calculation-method}

RK3588 a un total de 5 GPIO banques: GPIO0~GPIO4, dont chacune est numérotée plus loin comme A0~A7, B0~B7, C0~C7, D0~D7. Les formules suivantes sont couramment utilisées pour calculer les nombres de broches:

```bash
 GPIO pin calculation formula: pin = bank * 32 + number

 GPIO group number calculation formula: number = group * 8 + X
```

Par exemple, le calcul pour GPIO3_B5: 32 * 3 + 1 * 8 + 5 = 109 ---&gt; Cela signifie que GPIO3_B5 correspond au nombre GPIO gpio-109.

<span id="doc-section-3" className="armsom-section-anchor" />

## Multiplexage 2.3 {#23-multiplexing}

En plus de la fonction entrée/sortie générale, les broches GPIO peuvent avoir d'autres fonctions de multiplexage.

![rockchip-gpio](/img/general-tutorial/interface-usage/gpio.png)

<div className="armsom-image-caption">rocaille-gpio</div>


À partir du schéma, on peut voir que l'utilisation de GPIO1_C0 comme exemple, a les fonctions suivantes :

| Func0    | Func1       | Func2       | Func3        |
| -------- | ----------- | ----------- | ------------ |
| GPIO1_C0 | I2C3_SDA_M0 | UART3_RX_M0 | SPI4_MISO_M0 |

Dans la configuration système DTS, GPIO1_C0 par défaut pour la fonction I2C3_SDA_M0. Si nous voulons multiplexer GPIO1_C0 en tant que fonction UART3_RX_M0, comment le faire ?

1. D'abord, ouvrez le noeud uart3 et définissez la configuration pinctrl à uart3m0_xfer. La configuration pinctrl est la configuration la plus critique pour le multiplexage GPIO, et ici elle multiplexe GPIO1_C0 en tant que fonction uart3.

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

2. Si vous trouvez que GPIO1_C0 est multiplexé sous I2c3, désactivez-le dans les dts.

```bash
&i2c3 {
	status = "disabled";
};
```

De cette façon, nous avons multiplexé GPIO1_C0 en tant que fonction UART3_RX_M0.


<span id="doc-section-4" className="armsom-section-anchor" />

## Méthodes de débogage 2.4 GPIO {#24-gpio-debugging-methods}

### 2.4.1 Lire les informations sur le statut GPIO {#241-read-gpio-status-information}

Le système de fichiers Debugfs est conçu pour fournir aux développeurs plus de données du noyau pour le débogage. Le débogage de GPIO peut également être fait en utilisant le système de fichiers Debugfs pour obtenir plus d'informations sur le noyau. L'interface GPIO du système de fichiers Debugfs est /sys/kernel/debug/gpio, et vous pouvez lire les informations de cette interface comme suit:


<details className="armsom-long-code"><summary>Développer le code complet/les commandes et la sortie (original complet)</summary>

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


À partir de l'information lue, nous pouvons voir que le noyau liste l'état actuel du GPIO. Par exemple, pour le groupe GPIO0, gpio-15 (GPIO0_B7) correspond au nœud dts led_rgb_b et produit un niveau bas (hors lo).

### 2.4.2 View pinmux-pins {#242-view-pinmux-pins}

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

Nous pouvons prendre la fonction pin 13 (gpio0-13): fiq-debugger (GPIO UNCLAIMED) uart2 groupe uart2m0-xfer comme exemple:

Le nom du noeud correspondant à gpio0-13 est fiq-debugger. Ce nœud est multiplexé comme fonction série de débogage en utilisant la configuration pinctrl, et la valeur pinctrl est uart2m0-xfer.

<span id="doc-section-5" className="armsom-section-anchor" />

## Contrôle 2.5 GPIO {#25-gpio-control}

### Interface de sysfs 2.5.1 GPIO {#251-gpio-sysfs-interface}

Contrôle de GPIO dans l'espace utilisateur basé sur des sysfs : La méthode de contrôle de GPIO à travers des sysfs est principalement basée sur le fichier d'interface de contrôle GPIO fourni par le noyau. En d'autres termes, il contrôle l'interface gpio correspondante en lisant et en écrivant des fichiers dans le répertoire/sys/class/gpio.

```bash
echo 109 > /sys/class/gpio/export                  # Export the corresponding GPIO
echo out > /sys/class/gpio/gpio109/direction       # Set the GPIO as output direction
echo 1 > /sys/class/gpio/gpio109/value             # Set high output level
cat /sys/class/gpio/gpio109/value                  # Get the current GPIO status, whether it is high or low level
echo 109 > /sys/class/gpio/unexport                # Release the requested GPIO
```

Remarque : Seulement lorsque la broche GPIO3_B5 n'est pas multiplexée par d'autres périphériques, nous pouvons l'exporter et ensuite l'utiliser.

### Utilisation de 2.5.2 GPIOD {#252-gpiod-usage}

libgpiod est une interface de périphérique de caractère, et le contrôle d'accès GPIO est réalisé en manipulant des fichiers de périphérique de caractère (comme/dev/gpiodchip0) et en fournissant des outils de commande, des bibliothèques C et une encapsulation de Python via libgpiod.

Pour utiliser libgpiod, il est nécessaire d'installer la bibliothèque libgpiod sur le tableau :
```bash
#Install the gpiod command-line tool
sudo apt install gpiod
```

L'utilisation de l'outil gpiod est différente de celle de l'interface sysfs. gpiod est mesuré en unités de contrôleurs puis détaillé jusqu'aux numéros de port et d'index, où gpiod utilise deux points de données pour déterminer les broches

| Épingle    | Contrôleur       | Port       | Sommaire        | gpiod    |
| -------- | ----------- | ----------- | ------------ | ------------ |
| GPIO3_C1 | 3           | C           | 1            | 3 17(2x8+1)  |
| GPIO3_B7 | 3           | B           | 7            | 3 15(1X8+7)  |
| GPIO1_B2 | 1           | B           | 2            | 1 10(1x8+1)  |

En prenant GPO3_C3 comme exemple, les lignes de commande couramment utilisées sont les suivantes :
```bash
gpiodetect                  # List all GPIO controllers
gpioinfo 3       # List the first set of controller pin groups
gpioset 3 19=0             # Set pin 3 of the first group controller number to low level
gpioget 3 19                  # Obtain the pin status of controller number 3 in the first group
gpiomon 3 19      # Monitor the pin status of controller number 3 in the first group
```

`Not all pins can be controlled using libgpiod, such as some already used pins like LED`

<span id="doc-section-6" className="armsom-section-anchor" />

## Utilisation de 2.6 `wiring-armbian` {#26-using-wiring-armbian}

Téléchargez le `wiring-armbian` code de [Câblage-armbien](https://github.com/ArmSoM/wiring-armbian).

- Essaie la sortie de la `gpio readall` commande comme suit :

:::note
 La sortie Sige7 historique de WiringOP, et non une référence de câblage pour les cartes actuelles, est la suivante. Son ancienne cartographie pour les pins 13/15 diffère du schéma V1.1: 13=GPIO3_C0 (112), 15=GPIO3_B7 (111). Suivez la définition de la broche de produit et vérifiez la cartographie de carte WiringOP installée. Ne pas réutiliser ces numéros d'exemple sur d'autres modèles Sige. 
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

- Réglez la broche GPIO en mode sortie. Le troisième paramètre doit être le `wPi` le numéro de la cible.

```
root@armsom-sige7:~/wiring-armbian# gpio mode 2 out
```

- Réglez la broche GPIO à un niveau bas. Après réglage, utilisez un multimètre pour mesurer la tension de la broche. Si c'est 0V, le réglage de niveau bas est réussi.

```
root@armsom-sige7:~/wiring-armbian# gpio write 2 0
```

- Réglez la broche GPIO à un niveau élevé. Après réglage, utilisez un multimètre pour mesurer la tension de la broche. Si c'est 3.3V, le réglage de niveau élevé est réussi.

```
root@armsom-sige7:~/wiring-armbian# gpio write 2 1
```

- Pour les autres broches, suivez les mêmes étapes et ajustez le `wPi` nombre correspondant à la cible.

---

## FAQs 2.7 {#27-faqs}

**Q1**: Que dois-je faire si l'erreur est `gpioset: error setting the GPIO line values: Device or resource busy` ou `-bash: echo: write error: Device or resource busy` se produit lors de l'utilisation de GPIO?  
**A1**: Cette erreur indique généralement que la pin GPIO est déjà occupée par un autre processus ou fonction. La cause probable est que la broche est configurée comme GPIO ou assignée à une autre fonction multiplexée dans l'arborescence de l'appareil, ce qui la rend inaccessible.

**Q2**: Comment puis-je résoudre si la tension mesurée d'un NIP est incorrecte ?  
**A2**Si la tension mesurée du NIP n'est pas comme prévu et que des facteurs externes ont été écartés, vérifiez si la source de tension IO connectée au NIP fonctionne correctement et vérifiez que la configuration IO-Domain du NIP est correcte.
