---
title: "ArmSoM P2 Pro | RK3308 オーディオおよび IoT 開発ボードのドキュメント"
description: "ArmSoM-P2pro は、Rockchip RK3308B-S を搭載しており、64 ビット クアッドコア ARM Cortex-A35 プロセッサー、USB、イーサネット、Bluetooth、ワイヤレス接続、音声検出エンジンが搭載されています。豊富なオーディオ インターフェイス ( MIC/PDM/SPDIF/I2S)、RK3308 は、IoT および音声アプリケーションに最適な製品です。" 
keywords: [armsom, armsom-p2pro, rockchip, open source router，open source hardware]
sidebar_label: "P2プロ"
sidebar_position: 12
slug: /armsom-p2pro
image: /img/link/p2pro.jpg
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
---

# 製品紹介 {#product-introduction}

P2pro について 5 分で理解しましょう。

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">概要</a><a href="#doc-section-2">ハードウェア</a><a href="#doc-section-3">リソース</a><a href="#doc-section-4">ユーザーマニュアル</a><a href="#doc-section-5">サンプルを購入する</a><a href="#doc-section-6">P2 pro について他の人は何と言っていますか?</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 概要 {#overview}

ArmSoM-P2pro は、Rockchip RK3308B-S を搭載しており、64 ビット クアッドコア ARM Cortex-A35 プロセッサー、USB、イーサネット、Bluetooth、ワイヤレス接続、音声検出エンジンが搭載されています。豊富なオーディオ インターフェイス ( MIC/PDM/SPDIF/I2S)、RK3308 は、IoT および音声アプリケーションに最適な製品です。 ArmSoM-p2pro は 512MB DDR3 RAM を使用し、オペレーティング システムのストレージとして eMMC (オプション) または SD カードを使用します。

![ArmSoM-P2pro](/img/link/p2pro.jpg)

<div className="armsom-image-caption">ArmSoM-P2プロ</div>


### 主要なパラメータ {#key-parameters}

- **SoC**: Rockchip RK3308
- **CPU**: クアッドコア ARM Cortex-A35@ 1.2GHz、28nm
- **RAM**: 512MB DDR3
- **フラッシュ**: 8GB eMMC、オプション
- **WiFi&Bluetooth**: 802.11 a/b/g/n/ac & BT5.0 (AP6256)
- **動作電圧**: 広範囲入力電圧、5V (電圧許容差 ±5%)  
- **動作温度**: 0°C ~ 70°C
- **オペレーティングシステム**: 
  - **Rockchip によって正式にサポートされています**: Debian11、Buildroot
  - **サードパーティのサポート**: istoreos (openwrt)
- **重量**: 42g
- **サイズ**: 52.5mm × 65mm 

<span id="doc-section-2" className="armsom-section-anchor" />

## ハードウェア {#hardware}

### ハードウェアインターフェース {#hardware-interface}

![armsom-p2pro-layout](/img/link/armsom-p2pro-layout.png)  

<div className="armsom-image-caption">armsom-p2pro-レイアウト</div>


:::tip

P2pro の PoE モジュールと eMMC モジュールはオプションのアクセサリです。

:::

### rk3308b-s のブロック図 {#rk3308b-s-block-diagram}

<details>
    <summary>
      rk3308b-s のブロック図
    </summary>
    <img
  src="/img/sige/rk3308b-s.png"
  alt="rk3308b-s block diagram"
  className="session-details-live-video"/>
</details>

### ハードウェア仕様   {#hardware-spec}

<details>
    <summary>
      P2pro ハードウェア仕様
    </summary>

|         モデル         |                        ArmSoM-p2プロ                         |
| :-------------------: | :----------------------------------------------------------: |
|          SoC          |                      ロックチップ RK3308B-S                      |
|          CPU          |               クアッドコアARM Cortex-A35@1.3GHz                |
|          RAM          |                      256MB/512MB、DDR3                       |
|         フラッシュ         |      8GB、eMMC はオプションです。 MicroSDカードの拡張をサポート      |
|      ネットワーキング       | 1x 100Mbit/s イーサネット (PoE オプション)、802.11 a/b/g/n/ac および BT5.0 (AP6256) |
|          USB          |                   1x USB 2.0、1x USB Type-C                   |
|      オーディオ入力      |        8x MIC(40PIN ヘッダー)、1x PDM/I2S(40PIN ヘッダー)         |
|     オーディオ出力      | 2x ライン出力 (40PIN ヘッダー)、1x SPDIF 出力 (40PIN ヘッダー)、1x オーディオジャック |
|   その他のインターフェース    | 1x SPI/UART(12PIN ヘッダー)、1x I2S(40PIN)ヘッダー;8チャンネル、SDI=4CH、SDO=4CH)、1x I2C(12PIN ヘッダー)、1x UART(12PIN)ヘッダー)、2x PWM(12PIN ヘッダー)、1x ADC(40PIN ヘッダー) |
|        ボタン        |              1x リセットボタン、1x リカバリボタン              |
|          LED          |                         1x LED(RGB)                          |
|     電源      |                      USB Type-C(5V/2A)                       |
|          OS           |                 Debian11、Buildroot、istoreos                 |
|      寸法       |                        65mm x 52.5mm                         |
|        重量         |                             30g                              |
| 動作温度 |                          0°C ~ 70°C                          |

</details>


### ハードウェアピンの定義    {#hardware-pin-definition}

<details>
    <summary>
        40-PIN GPIO
    </summary>
   
<div className='gpio_style'>

| GPIO番号 |               機能               |               ピン               |               ピン               |            機能             | GPIO番号 |
| :---------: | :----------------------------------: | :-----------------------------: | :-----------------------------: | :-----------------------------: | :---------: |
|             |                +3.3V                 |  <div className='red'>1</div>   |  <div className='red'>2</div>   |              +5.0V              |             |
|             |             ADC_KEY_IN1              | <div className='green'>3</div>  |  <div className='red'>4</div>   |              +5.0V              |             |
|     69      |       GPIO2_A5 / I2S0_SCLK_TX        | <div className='green'>5</div>  | <div className='black'>6</div>  |       SPDIF_TX / GPIO0_C1       |     17      |
|     70      |  I2S0_SCLK_RX / GPIO2_A6 / PDM_CLK   | <div className='green'>7</div>  | <div className='green'>8</div>  |     I2S0_LRCK_TX / GPIO2_A7     |     71      |
|     68      | I2S0_8CH_MCLK / GPIO2_A4 / I2S0_MCLK | <div className='black'>9</div>  | <div className='green'>10</div> |     I2S0_LRCK_RX / GPIO2_B0     |     72      |
|     73      |         GPIO2_B1 / I2S0_SDO0         | <div className='green'>11</div> | <div className='green'>12</div> | PDM_SDI0 / GPIO2_B5 / I2S0_SDI0 |     77      |
|     74      |         GPIO2_B2 / I2S0_SDO1         | <div className='green'>13</div> | <div className='black'>14</div> | PDM_SDI1 / GPIO2_B6 /I2S0_SDI1  |     78      |
|     75      |         GPIO2_B3 / I2S0_SDO2         | <div className='green'>15</div> | <div className='green'>16</div> | PDM_SDI2 / GPIO2_B7 / I2S0_SDI2 |     79      |
|     76      |         GPIO2_B4 / I2S0_SDO3         | <div className='green'>17</div> | <div className='green'>18</div> | GPIO2_C0 / PDM_SDI3 / I2S0_SDI3 |     80      |
|             |                 GND                  | <div className='green'>19</div> | <div className='black'>20</div> |               GND               |             |
|             |              LINEOUT_L               | <div className='green'>21</div> | <div className='green'>22</div> |            LINEOUT_R            |             |
|             |               MICBIAS1               | <div className='green'>23</div> | <div className='green'>24</div> |            MICBIAS2             |             |
|             |                MICP1                 | <div className='green'>25</div> | <div className='green'>26</div> |              MICN1              |             |
|             |                MICP2                 | <div className='green'>27</div> | <div className='green'>28</div> |              MICN2              |             |
|             |                MICP3                 | <div className='green'>29</div> | <div className='green'>30</div> |              MICN3              |             |
|             |                MICP4                 | <div className='green'>31</div> | <div className='green'>32</div> |              MICN4              |             |
|             |                MICP5                 | <div className='green'>33</div> | <div className='green'>34</div> |              MICN5              |             |
|             |                MICP6                 | <div className='green'>35</div> | <div className='green'>36</div> |              MICN6              |             |
|             |                MICP7                 | <div className='green'>37</div> | <div className='green'>38</div> |              MICN7              |             |
|             |                MICP8                 | <div className='green'>39</div> | <div className='green'>40</div> |              MICN8              |             |

</div>  
</details>
 
<details>
    <summary>
        12-PIN GPIO
    </summary>
   
<div className='gpio_style'>

| GPIO番号 |                           機能                           |               ピン               |               ピン               |          機能          | GPIO番号 |
| :---------: | :----------------------------------------------------------: | :-----------------------------: | :-----------------------------: | :------------------------: | :---------: |
|     65      |                UART0_TX / GPIO2_A1 / SPI0_TX                 | <div className='green'>1</div>  | <div className='green'>2</div>  |    I2C1_SDA / GPIO0_B3     |     11      |
|     64      |                UART0_RX / GPIO2_A0 / SPI0_RX                 | <div className='green'>3</div>  | <div className='green'>4</div>  |    I2C1_SCL / GPIO0_B4     |     12      |
| 57 |           SPI2_CS / I2C0_SCL / GPIO1_D1 / UART1_TX           | <div className='green'>5</div>  |  <div className='red'>6</div>   |        VCC_IO +3.3V        | |
| 56 |          SPI2_CLK / I2C0_SDA / GPIO1_D0 / UART1_RX           | <div className='green'>7</div>  | <div className='black'>8</div>  |            GND             |             |
|     55      | JTAG_TMS / <div className='orange-txt'>UART2_TX_M0</div> / GPIO1_C7 / SPI2_TX | <div className='green'>9</div>  | <div className='green'>10</div> | PWM2 / GPIO0_B7 / I2C3_SDA |     15      |
|     54      | JTAG_TCK / <div className='orange-txt'>UART2_RX_M0</div> / GPIO1_C6 / SPI2_RX | <div className='green'>11</div> | <div className='green'>12</div> |  PWM3 / GPIO0_C0 / IR_RX   |     16      |
</div>   
  
</details>

<span id="doc-section-3" className="armsom-section-anchor" />

## リソース {#resources}

### ソースコード {#source-code}

<div class="cards">
<a href="https://github.com/ArmSoM/armsom-p2pro-bsp" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>ソースコード</h2>
            <p>Armbian Linux フレームワークを構築する</p>
        </div>
    </div>
</a>
</div>

### 公式画像 {#official-image}

ArmSoM チームは、公式オペレーティング システムとして Debian bullseye を使用しています。[画像をフラッシュする方法](https://docs.armsom.org/getting-start/flash-img)📤

#### ダウンロード {#download}

以下のシステムは、ArmSoM 公式によってテストおよび検証されています。

ネットワークディスクアドレス: 
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Googleドライブのリンク</span>
</a>

| ロゴ  | 説明  | ダウンロード|
|:--------: | :---------: | :--------:  | 
| ![Debian 11](/img/sige/debian11-1.png) | **Debian 11 P2pro の場合:** <br/>Debian 11 (ブルズアイ) システム画像。共有ドライブ内の一致する製品フォルダーを開きます。利用可能なバージョンとデスクトップのバージョンがそこにリストされています。 | [Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### サードパーティシステム   {#third-party-system}

| ロゴ  | 説明  | ダウンロード|
|:--------: | :---------: | :--------:  | 
|開く | **P2pro 用 Openwrt :** <br/>Openwrt は、強力なネットワーク コンポーネントと拡張性を備えた、高度にモジュール化された自動化された組み込み Linux システムです。 |[Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |

### ハードウェアリソース {#hardware-resources}

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>p2pro SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>p2プロ2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>p2pro SMD</h2>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📑</i>
        </div>
        <div class="content">
            <h2>データシート</h2>
        </div>
    </div>
</a>
</div>
<br/>

:::tip
 バージョン変更履歴
v1.0 は内部バージョンです (現在は公開されていません)  
:::

<span id="doc-section-4" className="armsom-section-anchor" />

## ユーザーマニュアル {#user-manual}

P2pro ユーザーマニュアルは、P2pro の基本的な使用方法と必要な準備作業を理解するのに役立ちます。 

そのモデルとハードウェア バージョンは、P2pro を入手したときにボードに印刷されています。

この記事では、製品情報の概要をできるだけ詳しく説明します。

### はじめに {#getting-started}

ArmSoM-P2pro を使用する前に、以下のものを準備してください。

#### ツールの準備 {#tool-preparation}

* P2proメインボード
* 電源: USB Type-C
  * サポート5V/2A
* システムのインストール (1 つ選択) 
  * microSDカード/TFカードブート
    * MicroSD カード/TF カード、クラス 10 以上、少なくとも 8GB SDHC およびカードリーダー
    * 以下は、ArmSoM チームによってテストおよび検証された高速 TF カードです。
      * SanDisk 32GB TF (MicroSD) (開発者推奨)
      * SanDisk 32GB TF (MicroSD) ドライブレコーダー&防犯監視専用ストレージカード(長期稼働推奨)
      * サンディスク TF8G Class10 microSD
      * サンディスク TF 128G クラス 10 microSD XC TF 128G 48MB/S:
  * オンボード eMMC ブート  
    * USB Type-C データケーブル、P2pro typec ポートをコンピューターに接続し、画像を書き込みます。

#### オプションオプション {#optional-options}

* イーサネットケーブル
  * P2pro は、最大 100M までのイーサネット アクセスをサポートします。
  * ネットワークケーブルは、P2pro をローカルネットワークおよびインターネットに接続するために使用します。
* ワイヤレスWIFI
  * P2pro はワイヤレス インターネット アクセスをサポートし、802.11 a/b/g/n/ac および BT5.0 (AP6256) をサポートします。
* オーディオケーブル
  * 標準の 3.5 mm ジャックを使用して、スピーカーまたはヘッドフォンからオーディオを再生できます。
* USB-A ～ USB-C データケーブル

### 画像の書き込み  {#image-flashing}

<div class="cards">
    <a href="./getting-start/flash-img" class="card-link">
        <div class="card">
            <div class="icon">
                <i>🎇</i>
            </div>
            <div class="content">
                <h2>フラッシュ システム イメージ</h2>
            </div>
        </div>
    </a>
</div>


### インターフェースのセットアップ  {#interface-setup}

ArmSoM-P2pro を初めて使用する場合は、よく理解してください。 [周辺機器インターフェース](#ハードウェア インターフェイス) まず、以下の理解を深めてください。

#### 100M イーサネット   {#100m-ethernet}

有線イーサネット アクセスを使用している場合は、ネットワーク ケーブルをArmSoM-P2pro の RJ45 ポートに挿入してください。ネットワーク ポートのライトが点滅し、ハードウェアが正しく接続されていることを示します。  

イーサネットを手動で構成する

- rootユーザーに切り替える  

```bash 
sudo su
```

- ifconfig コマンドでイーサネットが正しく動作しているかどうかを確認すると、ネットワーク カードの eth0 とイーサネット IP アドレスが表示されます。さらに、ping ツールを使用して、ネットワークが接続されているかどうかを確認します。

```bash
ifconfig
ping www.baidu.com  
```

- pingが通らない場合は試してみてください

```bash 
$ sudo dhclient eth0
```

#### デバッグシリアルポート    {#debug-serial-port}

デバッグ シリアル ポートの位置は、12 ピン ヘッダーのピン 9 と 11 です。

| P2プロ           | 接続 | シリアルモジュール |
| --------------- | ---------- | ------------- |
| **GND** (ピン8) | --->      | GND           |
| **TX** (ピン9)  | --->      | RX            |
| **RX** (ピン11) | --->      | TX            |

![armsom-p2pro-debug](/img/link/armsom-p2pro-debug.png)  

<div className="armsom-image-caption">armsom-p2pro-デバッグ</div>


#### WIFI {#wifi}
```
# 1. Open the WIFI
root@linaro-alip:/# nmcli r wifi on
# 2. Scan WIFI
root@linaro-alip:/# nmcli dev wifi
# 3. Connect to WIFI network
root@linaro-alip:/# nmcli dev wifi connect "wifi_name" password "wifi_password"
```

| P2プロ無線LAN       | 2.4G  | 5G |
| --------------- | ----- | ------ |
| デビアン | 送信 25 Mbps 受信 46 Mbps | 送信 130 Mbps 受信 132 Mbps  |
| イステロス  | 送信 131 Mbps 受信 130 Mbps | 送信 194 Mbps 受信 193 Mbps|

#### BT {#bt}

```
# 1. Activate Bluetooth
root@linaro-alip:/# service bluetooth start
# 2. Enter bluetoothctl
root@linaro-alip:/# bluetoothctl
# 3. Enter the following command to connect
root@linaro-alip:/# power on
root@linaro-alip:/# agent on
root@linaro-alip:/# default-agent
root@linaro-alip:/# scan on
root@linaro-alip:/# pair yourDeviceMAC
```

#### オーディオ {#audio}

**システム内のサウンド カードを表示します。 ** 

```bash
root@linaro-alip:~# aplay -l
**** List of PLAYBACK Hardware Devices ****
card 0: rockchiprk3308a [rockchip,rk3308-acodec], device 0: dailink-multicodecs ff560000.acodec-0 [dailink-multicodecs ff560000.acodec-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
card 7: Loopback [Loopback], device 0: Loopback PCM [Loopback PCM]
  Subdevices: 8/8
  Subdevice #0: subdevice #0
  Subdevice #1: subdevice #1
  Subdevice #2: subdevice #2
  Subdevice #3: subdevice #3
  Subdevice #4: subdevice #4
  Subdevice #5: subdevice #5
  Subdevice #6: subdevice #6
  Subdevice #7: subdevice #7
card 7: Loopback [Loopback], device 1: Loopback PCM [Loopback PCM]
  Subdevices: 8/8
  Subdevice #0: subdevice #0
  Subdevice #1: subdevice #1
  Subdevice #2: subdevice #2
  Subdevice #3: subdevice #3
  Subdevice #4: subdevice #4
  Subdevice #5: subdevice #5
  Subdevice #6: subdevice #6
  Subdevice #7: subdevice #7

```

**音楽を再生する**

```
root@linaro-alip:/# aplay -D plughw:0,0  ./usr/share/sounds/alsa/Rear_Right.wav
```

#### USB インターフェース   {#usb-interface}

ArmSoM-P2pro は、USB 2.0 ポートを提供します。

#### マイクインターフェース {#mic-interface}

![armsom-p2pro-8mic](/img/link/armsom-p2pro-8mic.jpg)

<div className="armsom-image-caption">armsom-p2pro-8mic</div>


**内蔵コーデックのゲインをすべて表示**

```
amixer contents
```

ヘッドフォン出力音が小さすぎる

コーデックの現在の左チャンネルと右チャンネルの出力ゲインを確認します。
```
amixer cget name='DAC HPOUT Left Volume'
amixer cget name='DAC HPOUT Right Volume'
```

必要に応じてベースゲインを調整します。
```
amixer cset name='DAC HPOUT Left Volume' 18
amixer cset name='DAC HPOUT Right Volume' 18
```

音量を調整します (パーセンテージ):

```
amixer cset name='Master Playback Volume' 40
```

**録音**

内蔵コーデックのマイクゲイン調整

- グループ0: mic1/mic2;グループ1: mic3/mic4;グループ2: mic5/mic6;グループ3: mic7/mic8

- 接頭語「ADC MIC」は、前段の MIC PGA のリニア ゲインの調整を示します。

- 接頭語「ADC ALC」は、後段 ALC のリニア ゲインの調整を示します。

```
amixer cset name='ADC MIC Group 0 Right Gain'  3
amixer cset name='ADC MIC Group 0 Left Gain'  3
amixer cset name='ADC ALC Group 0 Left Volume'  31
amixer cset name='ADC ALC Group 0 Right Volume'  31

amixer cset name='ADC MIC Group 1 Right Gain'  3
amixer cset name='ADC MIC Group 1 Left Gain'  3
amixer cset name='ADC ALC Group 1 Left Volume'  31
amixer cset name='ADC ALC Group 1 Right Volume'  31

amixer cset name='ADC MIC Group 2 Right Gain'  3
amixer cset name='ADC MIC Group 2 Left Gain'  3
amixer cset name='ADC ALC Group 2 Left Volume'  31
amixer cset name='ADC ALC Group 2 Right Volume'  31

amixer cset name='ADC MIC Group 3 Right Gain'  3
amixer cset name='ADC MIC Group 3 Left Gain'  3
amixer cset name='ADC ALC Group 3 Left Volume'  31
amixer cset name='ADC ALC Group 3 Right Volume'  31

export ALSA_LIB_ADD_GAIN=3

// When the sampling rate is greater than 16000hz, the recording command should add the parameters --period-size=1024 --buffer-size=4096
arecord -D hw:0,0 -c 8 -r 44100 -f S16_LE --period-size=1024 --buffer-size=4096 test.wav

```

<span id="doc-section-5" className="armsom-section-anchor" />

## サンプルを購入する  {#purchase-samples}
ArmSoMオンラインショップ: [https://www.armsom.org/product-page/p2pro](https://www.armsom.org/product-page/p2pro)
 
ArmSoM Aliexpressオンラインショップ: [https://www.aliexpress.com/item/3256805779421715.html](https://www.aliexpress.com/item/3256805779421715.html) 

ArmSoM淘宝網ショップ: [https://item.taobao.com/item.htm?id=735000017740](https://item.taobao.com/item.htm?id=735000017740)

OEM&ODM、お問い合わせください: sales@armsom.org

<span id="doc-section-6" className="armsom-section-anchor" />

## P2 pro について他の人は何と言っていますか? {#what-do-others-say-about-the-p2-pro}

- [モロリナックス](https://www.youtube.com/watch?v=VpLqDEx-7H8): 見た目はRaspberry Piに似ていますが、AI用のNPUが搭載されています。

## 注意事項 {#notes}

:::caution [静電気保護]
1. デバイスを取り扱う前に、開発ボードへの損傷を防ぐために、静電気防止リスト ストラップを着用するか、静電気対策を講じてください。
2. 組み立ては静電気に安全な環境で行う必要があり、乾燥した低湿度の環境での作業は避けてください。
3. 使用しないときは、静電気の発生を防ぐため、デバイスを静電気防止袋に入れ、適切に温度管理された低湿度の環境に保管してください。
4. デバイスを取り扱うときは、損傷の原因となる静電気の発生を防ぐため、摩擦や衝突を避けてください。
5. デバイスを持つときは、静電気による損傷を防ぐために、メインボード上のチップに直接触れないようにしてください。
6. 電気サージによる損傷を避けるため、デバイスの動作中にワイヤやその他のデバイスを抜き差ししないでください。
7. GPIO/MIPI 拡張インターフェイスを接続または取り外すときは、電流による損傷を防ぐために、必ず電源を切り、電源ケーブルを抜いてください。

:::
