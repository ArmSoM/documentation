---
description: "スクリーンとタッチの使用法に関する公式 ArmSoM 技術文書。製品仕様、構成手順、使用上のガイダンス、および組み込み開発リファレンスを検索します。"
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Screen&Touch Usage"]
image: /img/armsom-social-card.png
sidebar_label: "12。画面とタッチの使用法"
slug: /interface-usage/screen
sidebar_position: 12
---

# 12。  画面とタッチの使用法 {#12--screentouch-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">12.1 ミピ画面</a><a href="#doc-section-2">12.2 HDMI</a><a href="#doc-section-3">12.3 typec (DP ディスプレイ)</a><a href="#doc-section-4">12.4 画面のデバッグ方法</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 12.1 ミピ画面 {#121-mipi-screen}

MIPI-DSI を備えた ArmSoM 製品は、 [ArmSoM ディスプレイ 10 HD] モジュール

下図に従って配線を接続してください

![sige7-display-10-hd](/img/general-tutorial/display-10-hd.png)

<div className="armsom-image-caption">sige7-display-10-hd</div>


:::caution

MIPI-DSI インターフェイスはホットスワップ操作をサポートしていません。システムの電源が入っている間は、ディスプレイ画面を接続または切断しないでください。電源投入中に接続または切断すると、回路内でショートが発生し、ボードの保護機構が作動して自動的にシャットダウンする可能性があります。ひどい場合には、チップのインターフェースが損傷したり、チップが焼損したりする可能性があります。

:::

### 12.1.2 MIPI-DSI 通信インターフェイスを有効にする {#1212-enable-mipi-dsi-communication-interface}

MIPI-CSI インターフェースはデフォルトでオフになっており、使用するには有効にする必要があります

Ubuntu/debian オペレーティング システムでは、/boot/uEnv/uEnv。 txt ファイルは、システム起動パラメータとデバイス ツリー プラグインを構成するために使用されます。

MIPI-DSI 関連のデバイス ツリー プラグインを確認または有効にしたい場合は、次の手順に従ってください。

-* * デバイス ツリー プラグイン構成の表示**

ファイルを開く:/boot/uEnv/uEnv を開きます。 txt ファイルをターミナル経由でダウンロードします。例:

```bash
root@armsom:/home/armsom# sudo vi /boot/uEnv/uEnv.txt
```

armom sige5-display-10hd のアクティブ化を例として、armsom sige5-display-10hd を次のように開きます。

```bash
# Display
dtoverlay=/dtb/overlay/rk3588-armsom-sige7-display-1200x1900-10.1hd-overlay.dtbo
```

を削除します。 `#` dtoverlay の前、編集後に、ファイルを保存してエディターを終了し、システムを再起動して構成を有効にします。

```bash
// Run sync first
armsom@armsom:/boot# sync
armsom@armsom:/boot# sudo reboot
```

- ArmSoM ディスプレイ 10 HD が有効になっているかどうかを確認します**

armom-sige7-display-10hd デバイス ツリー プラグインを有効にした後、ボードを再起動して、システム画面/ターミナル ログを表示する mipi DSI 画面を表示します。

:::tip

-Q1: 電源を直接抜いて再起動すると、ファイルが変更されなかったり、オーバーレイ システムの起動に失敗したりする可能性がありますか?
-A1: 直接取り外したり、強制的にシャットダウンしたりすると、メモリ (RAM) からストレージ デバイス (ハード ドライブ、SSD など) へのファイルの同期が適時に行われない場合があります。これは、オペレーティング システムが通常、データをメモリに一時的に保存し、このデータを定期的にディスクに書き込むためです。この問題を回避するには、シャットダウンする前に「sync」コマンドを実行して、すべてのデータがディスクに書き込まれたことを確認してから、プラグを抜くかシャットダウンすることをお勧めします。

:::

<span id="doc-section-2" className="armsom-section-anchor" />

## 12.2 HDMI {#122-hdmi}

HDMI はデフォルトでオンになっています

|モデル | Sige7 | Sige5 | Sige3 | Sige1 | LM7 (w3) | CM5|
| ----- |  ----- | ------ |----- | ----- |----- |----- |
|解像度 | 8Kp60 | 4Kp120 | 4Kp60 | 4Kp60 | 8Kp60 | 4Kp120|

1. ArmSoM 製品とHDMI モニターをHDMI ケーブルを使用して接続します
2. Linux システムを起動した後、HDMI モニターに画像が出力される場合、HDMI インターフェースが正常に動作していることを示します。

:::tip

多くのラップトップには HDMI インターフェイスが付属していますが、ラップトップの HDMI インターフェイスには通常、出力機能のみがあり、HDMI の機能はありません。つまり、他のデバイスの HDMI 出力をラップトップの画面に表示することはできません。
開発ボードの HDMI をラップトップの HDMI インターフェイスに接続する場合は、まずラップトップが HDMI の機能をサポートしていることを確認してください。
HDMI が表示されない場合は、まずお使いのシステムにデスクトップ版があるかどうかを確認してください。サーバー版だと端末のみが見える

:::

#### 12.2.1 HDMI から VGA ディスプレイのテスト {#1221-hdmi-to-vga-display-test}
1. 以下の付属品を準備する必要があります
-HDMI→VGAコンバータ
- VGA ケーブル 1 本、VGA インターフェイス ディスプレイをサポート

2. HDMIからVGA表示テストは以下の通り

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip

HDMI を VGA ディスプレイに使用する場合、開発ボードの HDMI インターフェイスが正常に表示できる限り、ArmSoM Sige 製品および Linux システムでは設定は必要ありません。したがって、テスト中に問題が発生した場合は、HDMI - VGA コンバーター、VGA ケーブル、モニターに問題があるかどうかを確認してください。

:::

<span id="doc-section-3" className="armsom-section-anchor" />

## 12.3 typec (DP ディスプレイ) {#123-typec-dp-display}

DP ディスプレイのサポートは、ボード、キャリア ルーティング、およびシステム イメージによって異なります。

|モデル | Sige7 | Sige5 | Sige3 | Sige1 | LM7 (w3) | CM5|
| ----- |  ----- | ------ |----- | ----- |----- |----- |
| 解像度の制限 | 7680×4320@30Hz | 4K@120Hz | Type-C DPなし | Type-C DPなし | W3: 7680×4320@30Hz | CM5: 4K@120Hz、キャリアルーティングが必要です |

これらはインターフェイス仕様の制限であり、すべてのパネル/画像に対してモードが保証されているわけではありません。 LM7 と CM5 はモジュールであり、DP 信号をルーティングするキャリアが必要です。 Type-C コネクタだけでは DP サポートを意味しません。

1. typec ケーブルを使用して ArmSoM 製品と typec ディスプレイを接続します
2. Linux システムの起動後に TypeC モニターから画像出力がある場合、TypeC インターフェースが正常に動作していることを示します。

:::tip

なお、ArmSoM製品のTypeC出力機能は5V/2Aとなります。この範囲を超える TypeC ディスプレイでは、外部電源を使用することをお勧めします。ディスプレイ デバイスの DP インターフェイスに外部電源が必要な場合は、適切な電源アダプタを見つける必要があります。
通常、表示装置の取扱説明書には、電圧、電流、その他のパラメータなど、必要な電源の仕様が記載されています。デバイスの損傷を避けるために、要件を満たす電源アダプターを使用してください。

:::

<span id="doc-section-4" className="armsom-section-anchor" />

## 12.4 画面のデバッグ方法 {#124-screen-debugging-methods}

### 12.4.1 ミピ画面 {#1241-mipi-screen}

MIPI 画面をデバッグするときは、通常、画面の電源投入時の初期化シーケンス (` panel in sequence `) および電源オフの初期化シーケンス (` panel exit sequence `).

**準備作業**

新しい MIPI スクリーンを入手する場合、スクリーンのメーカーは通常、次の 2 つの重要な文書を提供します。 * 画面仕様書 * * そして * * 画面初期化シーケンス * *。これらのドキュメントは、デバッグや画面の設定を行うための重要な資料です。以下では、ArmSoM ディスプレイ 10 HD 画面を例として、これらのマテリアルの使用方法を説明します。

- 画面仕様書: 画面仕様書には、解像度、色深度、インターフェイスの種類など、画面に関する詳細なパラメータが記載されています。
・初期化シーケンス：画面メーカーより、制御コマンドや画面起動タイミングを含む初期化シーケンスが提供されます。初期化シーケンスには * が含まれます * パネルを順番に並べる * * (電源投入時の初期化) および * * パネル終了シーケンス * * (電源オフ初期化) コード。これらのシーケンスを適切に構成すると、起動時とシャットダウン時に画面が適切に動作するようになります。

たとえば、ArmSoM ディスプレイ 10 HD 画面については、関連ドキュメントを参照してください。 [ArmSoM ディスプレイ 10 HD] (/armsom-display-10-hd).

![mipi-dsi](/img/general-tutorial/interface-usage/mipi-dsi.png)

<div className="armsom-image-caption">ミピディ</div>


#### 12.4.1.1。  デバッグステップ分析 {#12411--debugging-step-analysis}

mipi 画面の照明プロセスは、例として ArmSoM-Sige5 を使用します。github: [armsom-sige5-display-10hd.dts]( https://github.com/ArmSoM/rockchip-kernel/blob/rk-6.1-rkr4.1/arch/arm64/boot/dts/rockchip/overlay/armsom-sige5-display-10hd.dts )

**ステップ 1: まず、画面のバックライトをオンにします**

ArmSoMのデバイスツリー構成にバックライト制御に関する構成を追加する必要があります。バックライトの設定に関連する手順は次のとおりです。

**バックライト構成ノード**

MIPI 画面のインターフェース回路図によると、画面のバックライトが PWM1 によって制御されていることがわかります。 RK 画面のバックライト構成方法に従って、次の「バックライト」構成ノードを取得できます。


<details className="armsom-long-code"><summary>完全なコード/コマンドと出力を展開します (完全なオリジナル)</summary>

```dts
backlight: backlight {
    status = "okay";
    compatible = "pwm-backlight";
    pwms = <&pwm1_6ch_1 0 25000 0>;
    brightness-levels = <
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    88  89  90  91  92  93  94  95
    96  97  98  99 100 101 102 103
    104 105 106 107 108 109 110 111
    112 113 114 115 116 117 118 119
    120 121 122 123 124 125 126 127
    128 129 130 131 132 133 134 135
    136 137 138 139 140 141 142 143
    144 145 146 147 148 149 150 151
    152 153 154 155 156 157 158 159
    160 161 162 163 164 165 166 167
    168 169 170 171 172 173 174 175
    176 177 178 179 180 181 182 183
    184 185 186 187 188 189 190 191
    192 193 194 195 196 197 198 199
    200 201 202 203 204 205 206 207
    208 209 210 211 212 213 214 215
    216 217 218 219 220 221 222 223
    224 225 226 227 228 229 230 231
    232 233 234 235 236 237 238 239
    240 241 242 243 244 245 246 247
    248 249 250 251 252 253 254 255
    >;
    default-brightness-level = <200>;
};
```

</details>


構成分析
```
-Compatible="PWM backlight": Specify that the backlight control is PWM backlight.
-` pwms=<&pwm1_6ch_1 0 25000 0>`: Associate the PWM signal with backlight control, specifying PWM1, frequency 25KHz, and duty cycle as 0.
-Brightness levels: Define the brightness levels of the backlight, where 95 and 200 represent brightness values, 255 represents maximum brightness, and 88 to 255 are effective brightness levels.
-` default brightness level=<200>`: Define the default backlight brightness as 200.
```

**ステップ 2: 画面の仕様と初期化シーケンスに従って、MIPI DSI ノードを構成します**

Linux システムでは、LCD 画面は通常、初期化および初期化解除プロセスを受けます。したがって、メーカーが提供する初期化コードを、MIPI DSI ドライバーの対応する DCS (Display Command Set) シーケンスに変換する必要があります。メーカーはレジスタのマニュアルを提供していないため、どのレジスタが具体的に設定されているかを知る必要はありません。構成のために必要なのは、初期化シーケンス コードをデバイス ツリー形式に変換することだけです。

2 バイトコマンドを例にとると、初期化コードは次のようになります。

```
Generic_Short_Write_1P(0xB0,0x01);
```

このコードは、2 バイトのデータ '0xB0 0x01' を含む 0x15 コマンドの送信を表し、その後 5 ミリ秒の遅延が続きます。

```
SET_GENERIC(4);
W_D(0x21); W_D(0xBF); W_D(0x80); W_D(0x99);
```
これを次の構成に変換します。
```
39 00 04 21 BF 80 99
```

この方法により、ユーザーはメーカーから提供された初期化コードをデバイス ツリー内の DCS 構成に 1 つずつ変換し、画面が正常に起動することを確認できます。

RK 画面の DCS シーケンスを取得するための初期化シーケンス コードを次のように整理します。



<details className="armsom-long-code"><summary>完全なコード/コマンドと出力を展開します (完全なオリジナル)</summary>

```
panel-init-sequence = [
        15 00 02 B0 01
        15 00 02 C0 26
        15 00 02 C1 10
        15 00 02 C2 0E
        15 00 02 C3 00
        15 00 02 C4 00
        15 00 02 C5 23
        15 00 02 C6 11
        15 00 02 C7 22
        15 00 02 C8 20
        15 00 02 C9 1E
        15 00 02 CA 1C
        15 00 02 CB 0C
        15 00 02 CC 0A
        15 00 02 CD 08
        15 00 02 CE 06
        15 00 02 CF 18
        15 00 02 D0 02
        15 00 02 D1 00
        15 00 02 D2 00
        15 00 02 D3 00
        15 00 02 D4 26
        15 00 02 D5 0F
        15 00 02 D6 0D
        15 00 02 D7 00
        15 00 02 D8 00
        15 00 02 D9 23
        15 00 02 DA 11
        15 00 02 DB 21
        15 00 02 DC 1F
        15 00 02 DD 1D
        15 00 02 DE 1B
        15 00 02 DF 0B
        15 00 02 E0 09
        15 00 02 E1 07
        15 00 02 E2 05
        15 00 02 E3 17
        15 00 02 E4 01
        15 00 02 E5 00
        15 00 02 E6 00
        15 00 02 E7 00
        15 00 02 B0 03
        15 00 02 BE 04
        15 00 02 B9 40
        15 00 02 CC 88
        15 00 02 C8 0C
        15 00 02 C9 07
        15 00 02 CD 01
        15 00 02 CA 40
        15 00 02 CE 1A
        15 00 02 CF 60
        15 00 02 D2 08
        15 00 02 D3 08
        15 00 02 DB 01
        15 00 02 D9 06
        15 00 02 D4 00
        15 00 02 D5 01
        15 00 02 D6 04
        15 00 02 D7 03
        15 00 02 C2 00
        15 00 02 C3 0E
        15 00 02 C4 00
        15 00 02 C5 0E
        15 00 02 DD 00
        15 00 02 DE 0E
        15 00 02 E6 00
        15 00 02 E7 0E
        15 00 02 C2 00
        15 00 02 C3 0E
        15 00 02 C4 00
        15 00 02 C5 0E
        15 00 02 DD 00
        15 00 02 DE 0E
        15 00 02 E6 00
        15 00 02 E7 0E
        15 00 02 B0 06
        15 00 02 C0 A5
        15 00 02 D5 1C
        15 00 02 C0 00
        15 00 02 B0 00
        15 00 02 BD 30

        15 00 02 F9 5C
        15 00 02 C2 14
        15 00 02 C4 14
        15 00 02 BF 15
        15 00 02 C0 0C


        15 00 02 B0 00
        15 00 02 B1 79
        15 00 02 BA 8F

        05 78 01 11
        05 78 01 29
	];
```

</details>



画面仕様書の画面パラメータと組み合わせると、次のような構成になります。
![screen-datasheet](/img/general-tutorial/interface-usage/screen-datasheet.png)

<div className="armsom-image-caption">画面データシート</div>


```
disp_timings0: display-timings {
    native-mode = <&dsi1_timing0>;
    dsi1_timing0: timing0 {
    clock-frequency = <160000000>;
    hactive = <1200>;
    vactive = <1920>;
    hfront-porch = <80>;
    hsync-len = <1>;
    hback-porch = <60>;
    vfront-porch = <35>;
    vsync-len = <1>;
    vback-porch = <25>;
    hsync-active = <0>;
    vsync-active = <0>;
    de-active = <0>;
    pixelclk-active = <1>;
    };
};
```

**ステップ 3: 対応する DSI ノードを開き、起動ロゴを使用します**

```bash
//Open the PWM node for backlight
&pwm1_6ch_1 {
    status = "okay";
    pinctrl-names = "active";
    pinctrl-0 = <&pwm1m0_ch1>;
};
	
&mipidcphy0 {
    status = "okay";
};
	
&dsi_in_vp1 {
    status = "okay";
};

&vp1 {
    assigned-clocks = <&cru DCLK_VP1_SRC>;
    assigned-clock-parents = <&cru PLL_VPLL>;
}
	
//Configure DSI to display the startup logo
&route_dsi {
    status = "okay";
};
```

MIPI-DSI プレビュー
![display-armsom-10-hd](/img/general-tutorial/interface-usage/display-armsom-10-hd.jpeg)

<div className="armsom-image-caption">ディスプレイ-armsom-10-hd</div>


#### 12.4.1.2 デバッグ {#12412-debugging}

次のコマンドを使用して、VOP のステータスをクエリできます。

```bash
cat /sys/kernel/debug/dri/0/summary
```
取得した VOP ステータスを次の図に示します。
![display-vop](/img/general-tutorial/interface-usage/display-vop.png)

<div className="armsom-image-caption">ディスプレイボップ</div>

-ビデオ ポートx: ビデオ ポートの現在のステータスを示す表
- コネクタ: 現在ビデオ ポートに接続されている出力インターフェイス
- 表示モード：ビデオポートの現在の出力タイミング
- Clusterx-winx(Esmartx-winx): レイヤー情報 

### 12.4.2 DP 画面 {#1242-dp-screen}
ArmSoM-W3 ハードウェアには、最大7680×4320@30Hz (RK3588 データシート V1.5) の解像度を持つ Type-C インターフェイス出力 DP があり、PHY リンク速度は8.1Gbps/レーンに達します。

#### 12.4.2.1 DTS 構成 {#12421-dts-configuration}

DP コントローラの構成は次のとおりです。

```bash
&dp0 {
    status = "okay";
};
&dp0_in_vp2 {
    status = "okay";
};
```

PHY 構成は次のとおりです。
```bash
&usbdp_phy0 {
&usbdp_phy0 {
	status = "okay";
	orientation-switch;
	svid = <0xff01>;
	sbu1-dc-gpios = <&gpio4 RK_PA6 GPIO_ACTIVE_HIGH>;
	sbu2-dc-gpios = <&gpio4 RK_PA7 GPIO_ACTIVE_HIGH>;

	port {
		#address-cells = <1>;
		#size-cells = <0>;
		usbdp_phy0_orientation_switch: endpoint@0 {
			reg = <0>;
			remote-endpoint = <&usbc0_orien_sw>;
		};

		usbdp_phy0_dp_altmode_mux: endpoint@1 {
			reg = <1>;
			remote-endpoint = <&dp_altmode_mux>;
		};
	};
};
```

**Type-Cインターフェース構成 PDチップ**

Type-C インターフェイスは、Type-C の CC 検出と PD ネゴシエーションを通じてレーンと HPD のステータスを設定する必要があるため、PD チップの設定も必要です
(現在 fusb302 や husb311 などの PD チップを保持しています):

<details className="armsom-long-code"><summary>完全なコード/コマンドと出力を展開します (完全なオリジナル)</summary>

```bash
&i2c4 {
	status = "okay";
	pinctrl-names = "default";
	pinctrl-0 = <&i2c4m1_xfer>;

	usbc0: fusb302@22 {
		compatible = "fcs,fusb302";
		reg = <0x22>;
		interrupt-parent = <&gpio3>;
		interrupts = <RK_PB4 IRQ_TYPE_LEVEL_LOW>;
		int-n-gpios = <&gpio3 RK_PB4 GPIO_ACTIVE_LOW>;
		pinctrl-names = "default";
		pinctrl-0 = <&usbc0_int>;
		//vbus-supply = <&vcc12v_dcin>;
		vbus-supply = <&vbus5v0_typec>;
		status = "okay";

		ports {
			#address-cells = <1>;
			#size-cells = <0>;

			port@0 {
				reg = <0>;
				usbc0_role_sw: endpoint@0 {
					remote-endpoint = <&dwc3_0_role_switch>;
				};
			};
		};

		usb_con: connector {
			compatible = "usb-c-connector";
			label = "USB-C";
			data-role = "dual";
			power-role = "dual";
			try-power-role = "sink";
			op-sink-microwatt = <1000000>;
			sink-pdos =
				<PDO_FIXED(5000, 3000, PDO_FIXED_USB_COMM)
				 PDO_FIXED(9000, 3000, PDO_FIXED_USB_COMM)
				 PDO_FIXED(12000, 3000, PDO_FIXED_USB_COMM)>;
			source-pdos =
				<PDO_FIXED(5000, 3000, PDO_FIXED_USB_COMM)>;

			altmodes {
				#address-cells = <1>;
				#size-cells = <0>;

				altmode@0 {
					reg = <0>;
					svid = <0xff01>;
					vdo = <0xffffffff>;
				};
			};

			ports {
				#address-cells = <1>;
				#size-cells = <0>;

				port@0 {
					reg = <0>;
					usbc0_orien_sw: endpoint {
						remote-endpoint = <&usbdp_phy0_orientation_switch>;
					};
				};

				port@1 {
					reg = <1>;
					dp_altmode_mux: endpoint {
						remote-endpoint = <&usbdp_phy0_dp_altmode_mux>;
					};
				};
			};
		};
	};
};
```

</details>


**DP 起動ロゴの構成**

```bash
&route_dp0 {
    status = "okay";
    connect = <&vp2_out_dp0>;
};
```

この設定の connect 属性により、U-Boot フェーズ中に DP が VOP Port2 をバインドできるようになっているため、dtsi の設定では DP が VOP Port2 をバインドできるようにする必要があることに注意してください。

```bash
&dp0_in_vp2 {
    status = "okay";
};
```

:::tip

現在、Type-C インターフェイスでは DP 起動ロゴを使用しないでください。

:::

#### 12.4.2.2 デバッグ {#12422-debugging}
**コネクタのステータスを確認します。**
/sys/class/drm ディレクトリでは、ドライバーによって登録されたさまざまなカードを確認できます。card0-DP-1 は DP ディスプレイ デバイスです。

```bash
armsom@armsom :~$  ls /sys/class/drm/
card0  card0-DP-1  card0-HDMI-A-1  card0-Writeback-1  card1  renderD128  renderD129  version
```

Card0-DP-1 を例にすると、次の内容が記録されます。

```bash
armsom@armsom :~$  ls /sys/class/drm/card0-DP-1/
device  dpms  edid  enabled  modes  power  status  subsystem  uevent
```

**有効にすると、有効なステータスが表示されます。**

```bash
armsom@armsom :~$  cat /sys/class/drm/card0-DP-1/enabled
disabled
```

**ステータスビュー接続ステータス:**

```bash
armsom@armsom :~$  cat /sys/class/drm/card0-DP-1/status
disconnected
```

**必須の DP の有効化/無効化**

```bash
#Mandatory ban on DP
rk3588_s:/ # echo off > /sys/class/drm/card0-DP-1/status
#Mandatory Enable DP
rk3588_s:/ # echo on > /sys/class/drm/card0-DP-1/status
#Restore hot plug detection
rk3588_s:/ # echo detect > /sys/class/drm/card0-DP-1/status
```

###12.4.3 HDMI 画面

**HDMI に関連する DTS 構成**

- カーネル\アーチ\アーム64\ブート\dts\rockchip\rk3588-armsom-w3.dts


<details className="armsom-long-code"><summary>完全なコード/コマンドと出力を展開します (完全なオリジナル)</summary>

```bash
//Enable HDMI0 function
&hdmi0 {
    status = "okay";
};

//Open hardware phy for HDMI0
&hdptxphy_hdmi0 {
    status = "okay";
};

//Configure HDMI0 to VP0
&hdmi0_in_vp0 {
    status = "okay";
};

//Open HDMI0 audio output
&hdmi0_sound {
    status = "okay";
};

//Configure HDMI0 to display the startup logo
&route_hdmi0 {
    status = "okay";
};

//Open the hdmi1 function
&hdmi1 {
    status = "okay";
};

//Open the hardware phy of hdmi1
&hdptxphy_hdmi1 {
    status = "okay";
};

//Configure HDMI1 to VP1
&hdmi1_in_vp1 {
    status = "okay";
};

//Open HDMI1 audio output
&hdmi1_sound {
    status = "okay";
};

//Configure HDMI1 to display the boot logo on top
&route_hdmi1 {
    status = "okay";
};
```

</details>

