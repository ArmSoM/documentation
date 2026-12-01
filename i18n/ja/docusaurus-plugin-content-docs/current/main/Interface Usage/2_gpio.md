---
description: "GPIO の使用法に関する公式の ArmSoM 技術文書。製品仕様、構成手順、使用上のガイダンス、および組み込み開発リファレンスを検索します。"
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "GPIO Usage"]
image: /img/armsom-social-card.png
sidebar_label: "2。 GPIO 使用方法"
slug: /interface-usage/gpio
sidebar_position: 2
---

# 2.GPIO 使用法 {#2gpio-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">2.1 GPIO の紹介</a><a href="#doc-section-2">2.2 GPIO ピン番号の計算方法</a><a href="#doc-section-3">2.3 多重化</a><a href="#doc-section-4">2.4 GPIO デバッグ方法</a><a href="#doc-section-5">2.5 GPIO コントロール</a><a href="#doc-section-6">2.6 配線アームビアンの使用</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 2.1 GPIO の紹介 {#21-introduction-to-gpio}

GPIO は、General-Purpose Input/Output の略で、コンピュータおよび組み込みシステムにおける一般的なデジタル入出力インターフェイスです。これにより、ソフトウェアがスイッチ、センサー、LED などのハードウェアのデジタル入出力を制御できるようになります。 GPIO は通常、チップまたはプロセッサー上のピンによってサポートされ、これらのピンを入力または出力として構成するようにプログラムでき、対応するソフトウェア コマンドを通じて入力ステータスを読み取ったり、出力ステータスを制御したりできます。

<span id="doc-section-2" className="armsom-section-anchor" />

## 2.2 GPIO ピン番号の計算方法 {#22-gpio-pin-number-calculation-method}

RK3588 には合計 5 GPIO のバンク: GPIO0~GPIO4 があり、それぞれにはさらに A0~A7、B0~B7、C0~C7、D0~D7 の番号が付けられます。ピン番号を計算するには、次の式が一般的に使用されます。

```bash
 GPIO pin calculation formula: pin = bank * 32 + number

 GPIO group number calculation formula: number = group * 8 + X
```

たとえば、GPIO3_B5 の計算: 32 * 3 + 1 * 8 + 5 = 109 ---&gt; これは、GPIO3_B5 が GPIO 番号 gpio-109 に対応することを意味します。

<span id="doc-section-3" className="armsom-section-anchor" />

## 2.3 多重化 {#23-multiplexing}

一般的な入出力機能に加えて、GPIO ピンには他の多重化機能がある場合があります。

![rockchip-gpio](/img/general-tutorial/interface-usage/gpio.png)

<div className="armsom-image-caption">ロックチップGPIO</div>


回路図から、GPIO1_C0 を例として使用すると、次の機能があることがわかります。

| 機能0    | 機能1       | 機能2       | 機能3        |
| -------- | ----------- | ----------- | ------------ |
| GPIO1_C0 | I2C3_SDA_M0 | UART3_RX_M0 | SPI4_MISO_M0 |

システムの DTS 設定では、GPIO1_C0 はデフォルトで I2C3_SDA_M0 関数になります。 GPIO1_C0をUART3_RX_M0の関数として多重化したい場合、どうすればよいでしょうか?

1. まず、uart3 ノードを開き、pinctrl 構成を uart3m0_xfer に設定します。 pinctrl 設定は、GPIO 多重化にとって最も重要な設定であり、ここでは uart3 機能として GPIO1_C0 を多重化します。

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

2. GPIO1_C0 が I2c3 として多重化されていることがわかった場合は、dts でそれを無効にします。

```bash
&i2c3 {
	status = "disabled";
};
```

このように、GPIO1_C0をUART3_RX_M0の関数として多重化しました。


<span id="doc-section-4" className="armsom-section-anchor" />

## 2.4 GPIO デバッグ方法 {#24-gpio-debugging-methods}

### 2.4.1 GPIO ステータス情報を読み取ります {#241-read-gpio-status-information}

Debugfs ファイル システムは、デバッグ目的でより多くのカーネル データを開発者に提供するように設計されています。 GPIO のデバッグは、Debugfs ファイル システムを使用して実行し、より多くのカーネル情報を取得することもできます。 Debugfs ファイル システムの GPIO インターフェイスは /sys/kernel/debug/gpio であり、次のようにこのインターフェイスから情報を読み取ることができます。


<details className="armsom-long-code"><summary>完全なコード/コマンドと出力を展開します (完全なオリジナル)</summary>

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


読み取られた情報から、カーネルが GPIO の現在のステータスをリストしていることがわかります。例えば、GPIO0グループの場合、gpio-15(GPIO0_B7)はdtsノードled_rgb_bに対応し、Lowレベル(out lo)を出力します。

### 2.4.2 View pinmux ピン {#242-view-pinmux-pins}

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

例として、ピン 13 (gpio0-13): fiq-debugger (GPIO UNCLAIMED) 関数 uart2 グループ uart2m0-xfer を取り上げます。

gpio0-13 に対応するノード名は fiq-debugger です。このノードは pinctrl 設定を使用してデバッグ シリアル関数として多重化されており、pinctrl 値は uart2m0-xfer です。

<span id="doc-section-5" className="armsom-section-anchor" />

## 2.5 GPIO コントロール {#25-gpio-control}

### 2.5.1 GPIO sysfs インターフェイス {#251-gpio-sysfs-interface}

sysfs に基づいてユーザー空間の GPIO を制御します。
sysfs を介してGPIO を制御する方法は、主にカーネルによって提供されるGPIO 制御インターフェイス ファイルに基づいています。つまり、/sys/class/gpio ディレクトリ内のファイルを読み書きすることで、対応する gpio インターフェイスを制御します。

```bash
echo 109 > /sys/class/gpio/export                  # Export the corresponding GPIO
echo out > /sys/class/gpio/gpio109/direction       # Set the GPIO as output direction
echo 1 > /sys/class/gpio/gpio109/value             # Set high output level
cat /sys/class/gpio/gpio109/value                  # Get the current GPIO status, whether it is high or low level
echo 109 > /sys/class/gpio/unexport                # Release the requested GPIO
```

注: GPIO3_B5 ピンが他のペリフェラルによって多重化されていない場合のみ、エクスポートして使用できます。

### 2.5.2 GPIOD 使用法 {#252-gpiod-usage}

libgpiod はキャラクタ デバイス インターフェイスであり、GPIO アクセス制御は、キャラクタ デバイス ファイル (/dev/gpiodchip0 など) を操作し、libgpiod を介してコマンド ツール、C ライブラリ、および Python カプセル化を提供することによって実現されます。

libgpiod を使用するには、ボードに libgpiod ライブラリをインストールする必要があります。
```bash
#Install the gpiod command-line tool
sudo apt install gpiod
```

gpiod ツールの使用法は、sysfs インターフェイスの使用法とは異なります。 gpiod はコントローラーの単位で測定され、ポート番号とインデックス番号まで詳細に測定されます。gpiod は 2 つのデータ ポイントを使用してピンを決定します。

| ピン    | コントローラー       | 港       | インデックス        | GPIOD    |
| -------- | ----------- | ----------- | ------------ | ------------ |
| GPIO3_C1 | 3           | C           | 1            | 3 17(2x8+1)  |
| GPIO3_B7 | 3           | B           | 7            | 3 15(1X8+7)  |
| GPIO1_B2 | 1           | B           | 2            | 1 10(1x8+1)  |

GPO3_C3 を例として、一般的に使用されるコマンドラインは次のとおりです。
```bash
gpiodetect                  # List all GPIO controllers
gpioinfo 3       # List the first set of controller pin groups
gpioset 3 19=0             # Set pin 3 of the first group controller number to low level
gpioget 3 19                  # Obtain the pin status of controller number 3 in the first group
gpiomon 3 19      # Monitor the pin status of controller number 3 in the first group
```

`Not all pins can be controlled using libgpiod, such as some already used pins like LED`

<span id="doc-section-6" className="armsom-section-anchor" />

## 2.6 使用中 `wiring-armbian` {#26-using-wiring-armbian}

ダウンロード `wiring-armbian` からのコード [配線アームビアン](https://github.com/ArmSoM/wiring-armbian).

- の出力をテストします。 `gpio readall` 次のようにコマンドを実行します。

:::note

以下は、WiringOP からの過去の Sige7 出力であり、現在のボードの配線リファレンスではありません。ピン 13/15 の古いマッピングは、V1.1 の回路図とは異なります: 13=GPIO3_C0 (112)、15=GPIO3_B7 (111)。製品のピン定義に従い、インストールされている WiringOP ボードのマッピングを確認します。これらの例の番号を他の Sige モデルで再利用しないでください。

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

- GPIO ピンを出力モードに設定します。 3 番目のパラメータは次のようにする必要があります。 `wPi` ターゲットピンの番号。

```
root@armsom-sige7:~/wiring-armbian# gpio mode 2 out
```

- GPIO 端子を Low レベルに設定します。設定後、マルチメータを使用してピンの電圧を測定します。 0Vであれば、低レベル設定は成功です。

```
root@armsom-sige7:~/wiring-armbian# gpio write 2 0
```

- GPIO 端子を High レベルに設定します。設定後、マルチメータを使用してピンの電圧を測定します。 3.3Vであれば、高レベル設定は成功です。

```
root@armsom-sige7:~/wiring-armbian# gpio write 2 1
```

- 他のピンについても、同じ手順に従って調整します。 `wPi` ターゲットピンに一致する番号。

---

## 2.7 よくある質問 {#27-faqs}

**Q1**: エラーが発生した場合はどうすればよいですか `gpioset: error setting the GPIO line values: Device or resource busy` または `-bash: echo: write error: Device or resource busy` GPIOを使用すると発生しますか?  
**A1**: このエラーは通常、GPIO ピンがすでに別のプロセスまたは関数によって占有されていることを示します。考えられる原因は、ピンが GPIO として構成されているか、デバイス ツリー内の別の多重化機能に割り当てられているため、アクセスできなくなっていることです。

**Q2**: PIN の測定電圧が正しくない場合、どのようにトラブルシューティングを行えばよいですか?  
**A2**: 測定された PIN の電圧が予想どおりではなく、外部要因が除外された場合は、PIN に接続されている IO 電圧源が正しく機能しているかどうかを確認し、PIN の IO-Domain 構成が正しいことを確認してください。
