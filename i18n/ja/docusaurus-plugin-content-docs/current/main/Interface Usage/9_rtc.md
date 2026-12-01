---
description: "9_rtc の公式 ArmSoM 技術文書。製品仕様、構成手順、使用上のガイダンス、および組み込み開発リファレンスを検索します。"
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "9_rtc"]
image: /img/armsom-social-card.png
sidebar_label: "9。 RTCインターフェース"
slug: /interface-usage/rtc
sidebar_position: 9
---
## 9。 RTCインターフェース {#9-rtc-interface}

### 9.1 RTC の紹介 {#91-rtc-introduction}

RTC (リアルタイム クロック) は、現在の日付と時刻を追跡する計時デバイスです。

の **HYM8563** は、正確な時刻と日付の情報を提供する低電力リアルタイム クロック (RTC) チップです。これには、プログラム可能なクロック出力、割り込み出力、およびパワーダウン検出器が含まれています。すべてのアドレスとデータは、I2C バス インターフェイスを介してシリアル転送されます。最大バス速度は 400Kbits/s で、各読み取りまたは書き込み操作の後、埋め込みアドレス レジスタは自動的にインクリメントされます。

主な特徴と機能は次のとおりです。 **HYM8563** チップ:

- **時計とカレンダー機能**: HYM8563 は、年、月、日、平日、時、分、秒の表示とタイミングをサポートし、正確な時刻と日付の情報を提供します。
- **電池式**：チップはバッテリー駆動回路を搭載しており、主電源がオフになっても継続的に動作します。
- **アラーム機能**: チップにはアラーム機能が統合されており、指定した時間に達したときにアラートをトリガーするアラーム時間を設定できます。
- **タイマー機能**: タイマー機能も含まれており、開始時刻と期間を設定して、タイマーの期限が切れたときにイベントをトリガーできます。
- **温度補償**: チップには温度補償があり、周囲温度に基づいてクロック周波数を自動的に調整して時間精度を維持します。
- **通信インターフェース**: HYM8563 は、I2C (集積回路間) インターフェイスを介してメイン コントローラーまたはマイクロプロセッサと通信します。このシンプルで使いやすいインターフェイスは、多くの組み込みシステムで広く使用されています。

### 9.2 RTC 使用例 {#92-rtc-usage-example}

#### 9.2.1 概略図 {#921-schematic-diagram}
![rtc-sch](/img/general-tutorial/interface-usage/rtc-sch.jpg)

<div className="armsom-image-caption">rtc-sch</div>


:::tip
- ArmSoM 製品にはすでにクロック チップが含まれており、RTC 電源を接続するだけです。
- RTC バッテリーは、0.8mm 1x2P スルーホール コネクタを使用します。詳細な仕様は、ネットワーク ディスク コネクタのデータシートに記載されています。

:::

#### 9.2.2 RTC ピン配置 {#922-rtc-pinout}

| RTC電源 | ピン  | 機能 |
| --------- | ---- | -------- |
| +         | 1    | ポジティブ |
| -         | 2    | ネガティブ |

#### 9.2.3 カーネル構成 {#923-kernel-configuration}

- **rockchip_linux_defconfig** 構成:

```bash
CONFIG_RTC_HCTOSYS=y                # Enable RTC time setting to system time
CONFIG_RTC_HCTOSYS_DEVICE="rtc0"    # Default RTC device for time synchronization
CONFIG_RTC_SYSTOHC=y                # Enable system time setting to RTC
CONFIG_RTC_SYSTOHC_DEVICE="rtc0"    # Default RTC device for system time synchronization
```

#### 9.2.4 デバイスツリー構成 {#924-device-tree-configuration}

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

#### 9.2.5 RTC デバッグ {#925-rtc-debugging}

- RTC が I2C バスにマウントされているかどうかを確認します。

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

I2C デバイス (RTC) がマウントされていることがわかります。 `/dev/i2c-6` 住所付きのバス `0x51`.

## 9.3 RTC テスト {#93-rtc-testing}

Linux システムには、システム時間と RTC 時間の 2 種類の時間があります。

- **システム時間**: オペレーティング システムによって維持され、通常はシステムのブート タイムスタンプに基づいて現在の日付と時刻を表します。
- **RTC 時間**: ハードウェア クロック (通常はオンボード リアルタイム クロック チップ) によって維持され、システムの電源がオフのときも時間を追跡します。 RTC は通常、電力が供給されていない場合でも動作し続けます。

### 9.3.1 使用中 `hwclock` そして `date` コマンド {#931-using-hwclock-and-date-commands}

Linux では、 `date` そして `time` コマンドはシステム時刻を操作するために使用されますが、 `hwclock` コマンドは、RTC 時間を読み取り、設定するために使用されます。

#### 9.3.2 VRTC 時間を表示 {#932-view-rtc-time}

現在の RTC 時間を読み取るには、 `hwclock -r` コマンド:

```bash
root@armsom-sige5:/home/armsom# hwclock -r
2025-01-04 15:49:01.391974+08:00
```

これは、RTC 時間が 2025-01-04 15:49:01 であり、タイムゾーン情報 (+08:00 (UTC+8)) であることを示します。

#### 9.3.3 View システム時間 {#933-view-system-time}

現在のシステム時刻を表示するには、 `date` コマンド:

```bash
root@armsom-sige5:/home/armsom# date
Sat Jan 04 2025 15:49:21 CST
```

これは、システム時刻が中国標準時 (CST) で 2025-01-04 15:49:21 であることを示します。

#### 9.3.4 システム時刻を RTC に同期します {#934-sync-system-time-to-rtc}

現在のシステム時刻を RTC と同期したい場合は、次のコマンドを使用します。

```bash
root@armsom-sige5:/home/armsom# sudo hwclock --systohc
```

このコマンドは、現在のシステム時刻を RTC に書き込みます。

#### 9.3.5 RTC をシステム時刻に同期します {#935-sync-rtc-to-system-time}

RTC 時間をシステム時間に同期するには、次のコマンドを使用します。

```bash
root@armsom-sige5:/home/armsom# sudo hwclock --hctosys
```

これにより、システム時間が RTC 時間に設定されます。

#### 9.3.6 電源を切って再起動します {#936-power-off-and-reboot}

デバイスの電源を切り、3 分間待った後、システムを再起動し、システム時間を再度確認します。

```bash
root@armsom-sige5:/home/armsom# date   # Sync RTC to system time
Sat Jan 04 2025 15:52:31 CST
```

これは、システム時間が RTC 時間から正常に更新されたことを示しています。
