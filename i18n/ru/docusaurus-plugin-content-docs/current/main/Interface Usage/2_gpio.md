---
description: "Официальная техническая документация ArmSoM по использованию GPIO. Найдите спецификации продукта, этапы настройки, руководство по использованию и ссылки на встроенные разработки."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "GPIO Usage"]
image: /img/armsom-social-card.png
sidebar_label: "2. GPIO Использование"
slug: /interface-usage/gpio
sidebar_position: 2
---

# 2.GPIO Использование {#2gpio-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">2.1 Знакомство с GPIO</a><a href="#doc-section-2">2.2 GPIO Метод расчета номера контакта</a><a href="#doc-section-3">2.3 Мультиплексирование</a><a href="#doc-section-4">2.4 GPIO Методы отладки</a><a href="#doc-section-5">2.5 GPIO Управление</a><a href="#doc-section-6">2.6 Использование проводки-армбиан</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 2.1 Знакомство с GPIO {#21-introduction-to-gpio}

GPIO, сокращение от «Универсальный ввод/вывод», представляет собой общий интерфейс цифрового ввода/вывода в компьютерах и встроенных системах. Он позволяет программному обеспечению управлять цифровыми входами и выходами оборудования, такого как переключатели, датчики, светодиоды и т. д. GPIO обычно поддерживается контактами на микросхеме или процессоре, который можно запрограммировать для настройки этих контактов в качестве входов или выходов, а их входное состояние можно считывать или состояние выхода контролировать с помощью соответствующих программных команд.

<span id="doc-section-2" className="armsom-section-anchor" />

## 2.2 GPIO Метод расчета номера контакта {#22-gpio-pin-number-calculation-method}

RK3588 имеет в общей сложности 5 GPIO банков: GPIO0~GPIO4, каждый из которых дополнительно пронумерован как A0~A7, B0~B7, C0~C7, D0~D7. Для расчета номеров контактов обычно используются следующие формулы:

```bash
 GPIO pin calculation formula: pin = bank * 32 + number

 GPIO group number calculation formula: number = group * 8 + X
```

Например, расчет для GPIO3_B5: 32 * 3 + 1 * 8 + 5 = 109 ---&gt; Это означает, что GPIO3_B5 соответствует номеру GPIO gpio-109.

<span id="doc-section-3" className="armsom-section-anchor" />

## 2.3 Мультиплексирование {#23-multiplexing}

В дополнение к общей функции ввода/вывода контакты GPIO могут иметь и другие функции мультиплексирования.

![rockchip-gpio](/img/general-tutorial/interface-usage/gpio.png)

<div className="armsom-image-caption">Rockchip-GPIO</div>


Из схемы мы видим, что на примере GPIO1_C0 он имеет следующие функции:

| функция0    | функция1       | функция2       | функция3        |
| -------- | ----------- | ----------- | ------------ |
| GPIO1_C0 | I2C3_SDA_M0 | UART3_RX_M0 | SPI4_MISO_M0 |

В конфигурации DTS системы GPIO1_C0 по умолчанию соответствует функции I2C3_SDA_M0. Если мы хотим мультиплексировать GPIO1_C0 как функцию UART3_RX_M0, как нам это сделать?

1. Сначала откройте узел uart3 и установите конфигурацию pinctrl на uart3m0_xfer. Конфигурация pinctrl является наиболее важной конфигурацией для мультиплексирования GPIO, и здесь она мультиплексирует GPIO1_C0 как функцию uart3.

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

2. Если вы обнаружите, что GPIO1_C0 мультиплексируется как I2c3, отключите его в файле dts.

```bash
&i2c3 {
	status = "disabled";
};
```

Таким образом, мы мультиплексировали GPIO1_C0 как функцию UART3_RX_M0.


<span id="doc-section-4" className="armsom-section-anchor" />

## 2.4 GPIO Методы отладки {#24-gpio-debugging-methods}

### 2.4.1 Прочитать GPIO Информация о статусе {#241-read-gpio-status-information}

Файловая система Debugfs предназначена для предоставления разработчикам большего количества данных ядра для целей отладки. Отладку GPIO также можно выполнить с использованием файловой системы Debugfs для получения дополнительной информации о ядре. Интерфейс GPIO в файловой системе Debugfs — это /sys/kernel/debug/gpio, и вы можете прочитать информацию из этого интерфейса следующим образом:


<details className="armsom-long-code"><summary>Развернуть полный код/команды и вывод (полный оригинал)</summary>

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


Из прочитанной информации мы видим, что ядро отображает текущий статус GPIO. Например, для группы GPIO0 gpio-15 (GPIO0_B7) соответствует узлу dts led_rgb_b и выводит низкий уровень (out lo).

### 2.4.2 Vпросмотреть контакты pinmux {#242-view-pinmux-pins}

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

В качестве примера можно взять вывод 13 (gpio0-13): функция fiq-debugger (GPIO UNCLAIMED) uart2 group uart2m0-xfer:

Имя узла, соответствующее gpio0-13, — fiq-debugger. Этот узел мультиплексируется как последовательная функция отладки с использованием конфигурации pinctrl, а значение pinctrl — uart2m0-xfer.

<span id="doc-section-5" className="armsom-section-anchor" />

## 2.5 GPIO Управление {#25-gpio-control}

### 2.5.1 GPIO интерфейс sysfs {#251-gpio-sysfs-interface}

Управление GPIO в пользовательском пространстве на основе sysfs:
Метод управления GPIO через sysfs в основном основан на файле интерфейса управления GPIO, предоставляемом ядром. Другими словами, он управляет соответствующим интерфейсом gpio, читая и записывая файлы в каталоге /sys/class/gpio.

```bash
echo 109 > /sys/class/gpio/export                  # Export the corresponding GPIO
echo out > /sys/class/gpio/gpio109/direction       # Set the GPIO as output direction
echo 1 > /sys/class/gpio/gpio109/value             # Set high output level
cat /sys/class/gpio/gpio109/value                  # Get the current GPIO status, whether it is high or low level
echo 109 > /sys/class/gpio/unexport                # Release the requested GPIO
```

Примечание. Только если вывод GPIO3_B5 не мультиплексирован другими периферийными устройствами, мы можем экспортировать его и затем использовать.

### 2.5.2 GPIOD Использование {#252-gpiod-usage}

libgpiod — это интерфейс символьных устройств, а контроль доступа GPIO достигается путем манипулирования файлами символьных устройств (таких как /dev/gpiodchip0) и предоставления командных инструментов, библиотек C и инкапсуляции Python через libgpiod.

Для использования libgpiod необходимо установить на плату библиотеку libgpiod:
```bash
#Install the gpiod command-line tool
sudo apt install gpiod
```

Использование инструмента gpiod отличается от использования интерфейса sysfs. gpiod измеряется в единицах контроллеров, а затем детализируется до номеров портов и индексных номеров, где gpiod использует две точки данных для определения контактов

| Пин-код    | Контроллер       | Порт       | Индекс        | gpiod    |
| -------- | ----------- | ----------- | ------------ | ------------ |
| GPIO3_C1 | 3           | C           | 1            | 3 17(2x8+1)  |
| GPIO3_B7 | 3           | B           | 7            | 3 15(1X8+7)  |
| GPIO1_B2 | 1           | B           | 2            | 1 10(1x8+1)  |

Если взять в качестве примера GPO3_C3, то наиболее часто используемые командные строки выглядят следующим образом:
```bash
gpiodetect                  # List all GPIO controllers
gpioinfo 3       # List the first set of controller pin groups
gpioset 3 19=0             # Set pin 3 of the first group controller number to low level
gpioget 3 19                  # Obtain the pin status of controller number 3 in the first group
gpiomon 3 19      # Monitor the pin status of controller number 3 in the first group
```

`Not all pins can be controlled using libgpiod, such as some already used pins like LED`

<span id="doc-section-6" className="armsom-section-anchor" />

## 2.6 Использование `wiring-armbian` {#26-using-wiring-armbian}

Загрузите `wiring-armbian` код из [проводка-армбиан](https://github.com/ArmSoM/wiring-armbian).

- Проверьте вывод `gpio readall` командуйте следующим образом:

:::note

Ниже приведены исторические данные Sige7 от WiringOP, а не ссылки на проводку для текущих плат. Его старое сопоставление контактов 13/15 отличается от схемы V1.1: 13=GPIO3_C0 (112), 15=GPIO3_B7 (111). Следуйте определению контактов продукта и проверьте соответствие установленной платы WiringOP. Не используйте повторно эти номера примеров на других моделях Sige.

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

- Установите вывод GPIO в режим вывода. Третий параметр должен быть `wPi` номер целевого контакта.

```
root@armsom-sige7:~/wiring-armbian# gpio mode 2 out
```

- Установите вывод GPIO на низкий уровень. После настройки мультиметром измерьте напряжение на выводе. Если это 0V, настройка низкого уровня выполнена успешно.

```
root@armsom-sige7:~/wiring-armbian# gpio write 2 0
```

- Установите вывод GPIO на высокий уровень. После настройки мультиметром измерьте напряжение на выводе. Если это 3.3V, установка высокого уровня выполнена успешно.

```
root@armsom-sige7:~/wiring-armbian# gpio write 2 1
```

- Для других контактов выполните те же действия и отрегулируйте `wPi` номер, соответствующий целевому контакту.

---

## 2.7 Часто задаваемые вопросы {#27-faqs}

**Q1**: Что делать, если ошибка `gpioset: error setting the GPIO line values: Device or resource busy` или `-bash: echo: write error: Device or resource busy` происходит при использовании GPIO?  
**A1**: эта ошибка обычно указывает на то, что вывод GPIO уже занят другим процессом или функцией. Вероятная причина заключается в том, что контакт настроен как GPIO или назначен другой мультиплексной функции в дереве устройств, что делает его недоступным.

**Q2**: Как устранить неполадку, если измеренное напряжение PIN-кода неверно?  
**A2**: Если измеренное напряжение PIN-кода не соответствует ожидаемому и внешние факторы исключены, проверьте, правильно ли работает источник напряжения ввода-вывода, подключенный к PIN-коду, и убедитесь, что конфигурация IO-домена для PIN-кода правильна.
