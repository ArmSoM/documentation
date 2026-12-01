---
description: "GPIO 사용법에 대한 공식 ArmSoM 기술 문서입니다. 제품 사양, 구성 단계, 사용 지침 및 임베디드 개발 참조를 찾아보세요."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "GPIO Usage"]
image: /img/armsom-social-card.png
sidebar_label: "2. GPIO 사용법"
slug: /interface-usage/gpio
sidebar_position: 2
---

# 2.GPIO 사용법 {#2gpio-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">2.1 GPIO 소개</a><a href="#doc-section-2">2.2 GPIO 핀번호 계산방법</a><a href="#doc-section-3">2.3 다중화</a><a href="#doc-section-4">2.4 GPIO 디버깅 방법</a><a href="#doc-section-5">2.5 GPIO 제어</a><a href="#doc-section-6">2.6 배선-armbian 사용</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 2.1 GPIO 소개 {#21-introduction-to-gpio}

GPIO, General-Purpose Input/Output의 약어는 컴퓨터 및 임베디드 시스템의 일반적인 디지털 입/출력 인터페이스입니다. 이를 통해 소프트웨어는 스위치, 센서, LED 등과 같은 하드웨어의 디지털 입력 및 출력을 제어할 수 있습니다. GPIO는 일반적으로 칩 또는 프로세서의 핀에 의해 지원되며 이러한 핀을 입력 또는 출력으로 구성하도록 프로그래밍할 수 있으며 해당 소프트웨어 명령을 통해 입력 상태를 읽거나 출력 상태를 제어할 수 있습니다.

<span id="doc-section-2" className="armsom-section-anchor" />

## 2.2 GPIO 핀번호 계산방법 {#22-gpio-pin-number-calculation-method}

RK3588에는 총 5 GPIO 뱅크가 있습니다: GPIO0~GPIO4. 각 뱅크는 A0~A7, B0~B7, C0~C7, D0~D7로 번호가 지정됩니다. 핀 번호를 계산하는 데 일반적으로 다음 공식이 사용됩니다.

```bash
 GPIO pin calculation formula: pin = bank * 32 + number

 GPIO group number calculation formula: number = group * 8 + X
```

예를 들어 GPIO3_B5에 대한 계산은 32입니다. * 3 + 1 * 8 + 5 = 109 ---&gt; 이는 GPIO3_B5가 GPIO 숫자 gpio-109에 해당함을 의미합니다.

<span id="doc-section-3" className="armsom-section-anchor" />

## 2.3 다중화 {#23-multiplexing}

GPIO 핀은 일반적인 입출력 기능 외에 다른 멀티플렉싱 기능을 가질 수도 있습니다.

![rockchip-gpio](/img/general-tutorial/interface-usage/gpio.png)

<div className="armsom-image-caption">록칩-gpio</div>


회로도에서 GPIO1_C0를 예로 사용하면 다음과 같은 기능이 있음을 알 수 있습니다.

| 기능0    | 기능1       | 기능2       | 기능3        |
| -------- | ----------- | ----------- | ------------ |
| GPIO1_C0 | I2C3_SDA_M0 | UART3_RX_M0 | SPI4_MISO_M0 |

시스템 DTS 구성에서 GPIO1_C0는 기본적으로 I2C3_SDA_M0 기능으로 설정됩니다. GPIO1_C0를 UART3_RX_M0 함수로 다중화하려면 어떻게 해야 합니까?

1. 먼저 uart3 노드를 열고 pinctrl 구성을 uart3m0_xfer로 설정합니다. pinctrl 구성은 GPIO 다중화에 가장 중요한 구성이며 여기서는 uart3 기능으로 GPIO1_C0를 다중화합니다.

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

2. GPIO1_C0가 I2c3으로 다중화되어 있는 것을 발견하면 dts에서 이를 비활성화하십시오.

```bash
&i2c3 {
	status = "disabled";
};
```

이런 식으로 GPIO1_C0를 UART3_RX_M0 함수로 다중화했습니다.


<span id="doc-section-4" className="armsom-section-anchor" />

## 2.4 GPIO 디버깅 방법 {#24-gpio-debugging-methods}

### 2.4.1 읽기 GPIO 상태 정보 {#241-read-gpio-status-information}

Debugfs 파일 시스템은 개발자에게 디버깅 목적으로 더 많은 커널 데이터를 제공하도록 설계되었습니다. GPIO 디버깅은 Debugfs 파일 시스템을 사용하여 수행하여 더 많은 커널 정보를 얻을 수도 있습니다. Debugfs 파일 시스템의 GPIO 인터페이스는 /sys/kernel/debug/gpio이며 다음과 같이 이 인터페이스에서 정보를 읽을 수 있습니다.


<details className="armsom-long-code"><summary>전체 코드/명령 및 출력 확장(완전 원본)</summary>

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


읽은 정보에서 커널이 GPIO의 현재 상태를 나열하는 것을 볼 수 있습니다. 예를 들어 GPIO0 그룹의 경우 gpio-15(GPIO0_B7)는 dts 노드 led_rgb_b에 해당하고 낮은 레벨(out lo)을 출력합니다.

### 2.4.2 V핀먹스핀 보기 {#242-view-pinmux-pins}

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

핀 13 (gpio0-13): fiq-debugger (GPIO UNCLAIMED) 함수 uart2 그룹 uart2m0-xfer를 예로 들 수 있습니다.

gpio0-13에 해당하는 노드 이름은 fiq-debugger입니다. 이 노드는 pinctrl 구성을 사용하여 디버그 직렬 함수로 다중화되며 pinctrl 값은 uart2m0-xfer입니다.

<span id="doc-section-5" className="armsom-section-anchor" />

## 2.5 GPIO 제어 {#25-gpio-control}

### 2.5.1 GPIO sysfs 인터페이스 {#251-gpio-sysfs-interface}

sysfs를 기반으로 사용자 공간에서 GPIO 제어:
sysfs를 통해 GPIO을 제어하는 방법은 주로 커널에서 제공하는 GPIO 제어 인터페이스 파일을 기반으로 한다. 즉, /sys/class/gpio 디렉터리에 있는 파일을 읽고 쓰면서 해당 gpio 인터페이스를 제어합니다.

```bash
echo 109 > /sys/class/gpio/export                  # Export the corresponding GPIO
echo out > /sys/class/gpio/gpio109/direction       # Set the GPIO as output direction
echo 1 > /sys/class/gpio/gpio109/value             # Set high output level
cat /sys/class/gpio/gpio109/value                  # Get the current GPIO status, whether it is high or low level
echo 109 > /sys/class/gpio/unexport                # Release the requested GPIO
```

참고: GPIO3_B5 핀이 다른 주변 장치에 의해 다중화되지 않는 경우에만 이를 내보낸 다음 사용할 수 있습니다.

### 2.5.2 GPIOD 사용법 {#252-gpiod-usage}

libgpiod는 문자 장치 인터페이스이며 GPIO 액세스 제어는 문자 장치 파일(예:/dev/gpiodchip0)을 조작하고 libgpiod를 통해 명령 도구, C 라이브러리 및 Python 캡슐화를 제공하여 달성됩니다.

libgpiod를 사용하려면 보드에 libgpiod 라이브러리를 설치해야 합니다.
```bash
#Install the gpiod command-line tool
sudo apt install gpiod
```

gpiod 도구의 사용법은 sysfs 인터페이스의 사용법과 다릅니다. gpiod는 컨트롤러 단위로 측정된 다음 포트 번호와 인덱스 번호까지 자세히 설명됩니다. 여기서 gpiod는 두 개의 데이터 포인트를 사용하여 핀을 결정합니다.

| 핀    | 컨트롤러       | 항구       | 색인        | gpiod    |
| -------- | ----------- | ----------- | ------------ | ------------ |
| GPIO3_C1 | 3           | C           | 1            | 3 17(2x8+1)  |
| GPIO3_B7 | 3           | B           | 7            | 3 15(1X8+7)  |
| GPIO1_B2 | 1           | B           | 2            | 1 10(1x8+1)  |

GPO3_C3를 예로 들면 일반적으로 사용되는 명령줄은 다음과 같습니다.
```bash
gpiodetect                  # List all GPIO controllers
gpioinfo 3       # List the first set of controller pin groups
gpioset 3 19=0             # Set pin 3 of the first group controller number to low level
gpioget 3 19                  # Obtain the pin status of controller number 3 in the first group
gpiomon 3 19      # Monitor the pin status of controller number 3 in the first group
```

`Not all pins can be controlled using libgpiod, such as some already used pins like LED`

<span id="doc-section-6" className="armsom-section-anchor" />

## 2.6 사용 중 `wiring-armbian` {#26-using-wiring-armbian}

다운로드 `wiring-armbian` 코드 [배선-암비안](https://github.com/ArmSoM/wiring-armbian).

- 출력을 테스트합니다. `gpio readall` 다음과 같이 명령합니다:

:::note

다음은 현재 보드에 대한 배선 참조가 아닌 WiringOP의 역사적 Sige7 출력입니다. 핀 13/15에 대한 이전 매핑은 V1.1 회로도와 다릅니다: 13=GPIO3_C0 (112), 15=GPIO3_B7 (111). 제품 핀 정의를 따르고 설치된 WiringOP 보드 매핑을 확인합니다. 다른 Sige 모델에서 이러한 예시 번호를 재사용하지 마십시오.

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

- GPIO 핀을 출력 모드로 설정합니다. 세 번째 매개변수는 다음과 같아야 합니다. `wPi` 대상 핀의 번호.

```
root@armsom-sige7:~/wiring-armbian# gpio mode 2 out
```

- GPIO 핀을 낮은 레벨로 설정하세요. 설정 후 멀티미터를 사용하여 핀 전압을 측정합니다. 0V이면 로우레벨 설정에 성공한 것입니다.

```
root@armsom-sige7:~/wiring-armbian# gpio write 2 0
```

- GPIO 핀을 높은 레벨로 설정하세요. 설정 후 멀티미터를 사용하여 핀 전압을 측정합니다. 3.3V이면 상위레벨 설정에 성공한 것입니다.

```
root@armsom-sige7:~/wiring-armbian# gpio write 2 1
```

- 다른 핀의 경우 동일한 단계를 수행하고 조정하십시오. `wPi` 대상 핀과 일치하는 번호입니다.

---

## 2.7 FAQ {#27-faqs}

**Q1**: 오류가 발생하면 어떻게 해야 하나요? `gpioset: error setting the GPIO line values: Device or resource busy` 또는 `-bash: echo: write error: Device or resource busy` GPIO를 사용할 때 발생합니까?  
**A1**: 이 오류는 일반적으로 GPIO 핀이 다른 프로세스나 기능에 의해 이미 사용되고 있음을 나타냅니다. 가능한 원인은 핀이 GPIO로 구성되었거나 장치 트리의 다른 다중화 기능에 할당되어 액세스할 수 없기 때문입니다.

**Q2**: PIN의 측정된 전압이 잘못된 경우 어떻게 문제를 해결해야 합니까?  
**A2**: 측정된 PIN 전압이 예상과 다르고 외부 요인이 배제된 경우 PIN에 연결된 IO 전압 소스가 올바르게 작동하는지 확인하고 PIN에 대한 IO-Domain 구성이 올바른지 확인하세요.
