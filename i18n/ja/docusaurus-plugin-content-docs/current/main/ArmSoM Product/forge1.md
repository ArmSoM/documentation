---
title: "ArmSoM Forge1 RK3506J｜Linux イメージとボードマニュアル"
description: "Forge1 の SD カード用と NAND 用の Buildroot イメージの選び方、Linux メインラインのデバイスツリー、カーネルとネットワークの確認方法を紹介します。"
keywords: [ArmSoM, Forge1, RK3506J, Linux, Buildroot, Device Tree]
sidebar_label: "Forge1"
sidebar_position: 10
slug: /armsom-forge1
image: /img/forge/armsom-forge1.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import SdkSourceCards from '@site/src/components/SdkSourceCards';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="forge1-product-introduction" className="armsom-section-anchor" />

<ProductIntro model="forge1" title="ArmSoM Forge1 ハードウェアと Linux の手引き" />

[ボードの仕様と端子の配置](https://www.armsom.org/ja/armsom-forge1) · [Linux メインラインと ArmSoM SDK](#linux-support) · [イメージをダウンロード](#flash-images)

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## 概要   {#overview}
Forge1 は、RK3506J トリプルコア Cortex-A7 アプリケーション プロセッサーを搭載した産業グレードの製品です。 -40℃ ～ 85℃ の温度範囲内で動作し、産業用ゲートウェイ、HMI (ヒューマン マシン インターフェイス)、PLC (プログラマブル ロジック コントローラー)、ハンドヘルド POS (販売時点情報管理) デバイス、家電ディスプレイ/制御アプリケーション向けに特別に設計されています。

組み込みの2D ハードウェア エンジンとディスプレイ出力エンジンは、CPU オーバーヘッドを最小限に抑え、厳しいグラフィック レンダリング要件を満たします。

RS485、USB2、RMII (Reduced Media Independent Interface)、CAN (Controller Area Network)、DSMC (Digital Signal Microcontroller)、Flexbus などを含む包括的な周辺インターフェイスのセットにより、ハードウェアの複雑さと開発コストを削減しながら、多様なアプリケーション開発のニーズに対応します。

![ArmSoM-Forge1](/img/forge/forge1-banner-en.jpg)

<div className="armsom-image-caption">ArmSoM-Forge1</div>

## Forge1 ユーザーマニュアル {#forge1-user-manual}

<a href="#product-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>Forge1 ユーザーマニュアル</h2>
            <p>Forge1 の使用を開始する方法</p>
        </div>
    </div>
</a>

<span id="doc-section-2" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## ハードウェア情報   {#hardware-information}

### ハードウェアインターフェース   {#hardware-interfaces}
![armsom-forge1-front-back](/img/forge/armsom-forge1-layout.jpg)  

<div className="armsom-image-caption">armsom-forge1-フロント-バック</div>


### ハードウェア仕様   {#hardware-specifications}

<table>  
    <thead>  
        <tr>  
            <th>カテゴリ</th>  
            <th>仕様</th>  
        </tr>  
    </thead>  
    <tbody align="left">  
        <tr>  
            <th>SoC</th>
            <th><li>ロックチップ RK3506J</li></th>  
        </tr>  
        <tr>  
            <th>CPU</th>  
            <th><li>RK3506 トリプルコア Cortex-A7 プロセッサー</li></th>  
        </tr>  
        <tr>  
            <th>GPU</th>  
            <th><li>2D グラフィックエンジン</li><li>高性能2D アクセラレーション ハードウェアを内蔵</li></th>  
        </tr>  
        <tr>  
            <th>記憶</th>  
            <th><li>512MB DDR3L</li></th>  
        </tr>  
        <tr>  
            <th>ストレージ</th>  
            <th><li>512MB NAND</li><li>microSDカードの拡張をサポート</li></th>
        </tr>  
        <tr>  
            <th>ネットワーキング</th>  
            <th><li>2 × 100M イーサネット</li></th>  
        </tr>  
        <tr>  
            <th>ビデオ出力</th>  
            <th><li>1 x MIPI DSI (2レーン 1.5Gbps)</li></th>  
        </tr>  
        <tr>  
            <th>オーディオ</th>  
            <th><li>1 × スピーカー</li><li>1 × マイク</li></th>  
        </tr>  
        <tr>  
            <th>USB インターフェース</th>  
            <th><li>1 × タイプ C (電源およびプログラミングのみ)</li>  
            <li>1 × USB2.0 ホスト</li></th>  
        </tr>  
        <tr>  
            <th>40-PIN</th>  
            <th><li>周辺機器接続用に Raspberry Pi 40 ピンと部分的に互換性あり</li><li>UART/SPI/I2C/I2S/PWM/5V 電源/3.3V 電源をサポート</li></th>  
        </tr>  
        <tr>  
            <th>電源</th>  
            <th><li>DC IN 12V/1A</li><li>Typec 5V/2A</li></th>  
        </tr>  
        <tr>  
            <th>ボタン</th>  
            <th><li>1x マスククロムキー (マスククロム書き込みモードに入ります)</li></th>  
        </tr>  
        <tr>  
            <th>OS</th>  
            <th><li>Rockchip が正式にサポート: Buildroot</li><li>その他の画像: Ubuntu、Debian、Armbian</li></th>
        </tr>  
        <tr>  
            <th>寸法</th>  
            <th><li>92 mm x 62mm</li></th>  
        </tr>  
        <tr>  
            <th>動作温度</th>  
            <th><li>-40℃ ~ 85℃</li></th>  
        </tr>  
    </tbody>  
</table>  

### RK3506J ブロック図   {#rk3506j-block-diagram}
<details>  
    <summary>  
      RK3506J ブロック図  
    </summary>  
        <img  
  src="/img/forge/rk3506j.png"  
  alt="rk3506j block diagram"  
  className="session-details-live-video"/>  
</details>  

### ピンの定義   {#pin-definitions}
<details>
    <summary>
     40-PINヘッダー（2.54mm）
    </summary>
       
<div className='gpio_style'>  

| GPIO 番号 |  機能  |   ピン    |  ピン     |  機能  | GPIO 番号 |  
 :-----------: | :-------------: | :--------: | :--------: | :--------: | :------------: |   
|             |   +3.3V   | <div className='red'>1</div>  |  <div className='red'>2</div>   |   +5.0V  |             |  
|     4     |   RM_IO4/SAI0_SDI0/GPIO0_A4_d| <div className='green'>3</div>  |  <div className='red'>4</div>   |   +5.0V    |           |             |
|     5     | RM_IO5/SAI0_SDI1/GPIO0_A5_d  |  <div className='green'>5</div>  | <div className='black'>6</div>  |    GND    |           |             |
|59|DSMC_SLV_RDYN/RM_IO31/UART5_RX_M1<br/>FLEXBUS0_D0/DSMC_CSN3/VO_LCDC_D0<br/>GPIO1_D3_d |  <div className='green'>7</div>  | <div className='green'>8</div>  |<div className='orange-txt'>UART0_TX</div>RM_IO22/JTAG_TCK_M1/GPIO0_C6_u   |     22      |
||GND|  <div className='black'>9</div>  | <div className='green'>10</div> |<div className='orange-txt'>UART0_RX</div>RM_IO23/JTAG_TMS_M1/GPIO0_C7_u  |     23  |
|58|DSMC_SLV_CSN0/RM_IO30/UART5_TX_M1<br/>FLEXBUS0_D1/DSMC_CSN2/VO_LCDC_D1<br/>GPIO1_D2_d| <div className='green'>11</div>  |<div className='green'>12</div>|GPIO1_D1_d/DSMC_SLV_D7<br/>RM_IO29UART5_RTSN_M1/DSM_AUD_LP_M0<br/>FLEXBUS0_D2/DSMC_DQS1/VO_LCDC_D2|57|
| 52 |DSMC_SLV_D2/FLEXBUS0_D7<br/>DSMC_D11/VO_LCDC_D7<br/>GPIO1_C4_d | <div className='green'>13</div>  | <div className='green'>14</div> |GPIO1_C5_d<br/>DSMC_SLV_D3/FLEXBUS0_D6<br/>DSMC_D12/VO_LCDC_D6|53|
|51  |DSMC_SLV_D1/RM_IO28/SAI2_SDO_M1<br/>FLEXBUS1_CSN_M5/FLEXBUS0_D8<br/>DSMC_D10/VO_LCDC_D8<br/>GPIO1_C3_d | <div className='green'>15</div>  | <div className='green'>16</div> |GPIO1_C2_d<br/>DSMC_SLV_D0/RM_IO27SAI2_SDI_M1<br/>FLEXBUS0_CSN_M5/DSM_AUD_RP_M0<br/>FLEXBUS0_D9/DSMC_D9/VO_LCDC_D9| 50 |
|  |  +3.3V | <div className='red'>17</div> | <div className='green'>18</div> |GPIO1_C1_d/DSMC_SLV_DQS0/SAI2_MCLK_M1<br/>FLEXBUS1_CSN_M4/DSM_AUD_RN_M0<br/>FLEXBUS0_CLK/DSMC_D8/VO_LCDC_D10    |  49 |
| 48 |DSMC_SLV_CLK/FLEXBUS0_CSN_M4<br/>DSMC_INT1/FLEXBUS1_CLK<br/>DSMC_RESETN/VO_LCDC_D11<br/>GPIO1_C0_d| <div className='green'>19</div>  | <div className='green'>20</div> |SARADC_IN2/GPIO4_B2_z| 138  |
| 46 |FLEXBUS0_CSN_M3/FLEXBUS0_D11<br/>FLEXBUS1_D14/DSMC_CSN0<br/>VO_LCDC_D13/GPIO1_B6_d| <div className='green'>21</div>  | <div className='green'>22</div> |GPIO1_B7_d<br/>FLEXBUS1_CSN_M3/FLEXBUS0_D10<br/>FLEXBUS1_D15/DSMC_RDYN/VO_LCDC_D1 | 47  |
| 44 |FLEXBUS0_CSN_M2/FLEXBUS0_D13<br/>FLEXBUS1_D12/DSMC_D6<br/>VO_LCDC_D15GPIO1_B4_d| <div className='green'>23</div>  | <div className='green'>24</div> |GPIO1_B5_d<br/>FLEXBUS1_CSN_M2/FLEXBUS0_D12<br/>FLEXBUS1_D13/DSMC_D7/VO_LCDC_D14 | 45 |
| |  GND | <div className='black'>25</div>  | <div className='green'>26</div> |GPIO1_B3_d<br/>RM_IO26/SAI2_LRCK_M1FLEXBUS1_CSN_M1<br/>FLEXBUS0_D14/FLEXBUS1_D11<br/>DSMC_INT3/VO_LCDC_D16|     43      |
|  41 |RM_IO24/UART5_CTSN_M1<br/>FLEXBUS1_CSN_M0/FLEXBUS1_D9<br/>DSMC_CSN1/VO_LCDC_D184<br/>GPIO1_B1_d|  <div className='green'>27</div>  | <div className='green'>28</div> |GPIO1_B2_d<br/>RM_IO25/SAI2_SCLK_M1FLEXBUS0_CSN_M1<br/>FLEXBUS0_D15/FLEXBUS1_D10<br/>DSMC_INT2/VO_LCDC_D17| 42 |
|40  |FLEXBUS0_CSN_M0/FLEXBUS1_D8<br/>DSMC_D5/VO_LCDC_D19<br/>GPIO1_B0_d| <div className='green'>29</div>  | <div className='black'>30</div> |    GND     |           |
|38 |FLEXBUS1_D6/DSMC_D3<br/>VO_LCDC_D21/GPIO1_A6_d| <div className='green'>31</div>  | <div className='green'>32</div> |GPIO1_A7_d/FLEXBUS1_D7<br/>DSMC_D4/VO_LCDC_D20|    39     |
| 37  |FLEXBUS1_D5/DSMC_D2VO_LCDC_D22<br/>GPIO1_A5_d| <div className='green'>33</div>  | <div className='black'>34</div> |    GND     |      |
| 35  |FLEXBUS1_D3/DSMC_D0/VO_LCDC_CLK<br/>GPIO1_A3_d| <div className='green'>35</div>  | <div className='green'>36</div> |GPIO1_A4_d/FLEXBUS1_D4<br/>DSMC_D1/VO_LCDC_D23   |    36      |
|33 |DSMC_SLV_INT/DSMC_INT0<br/>FLEXBUS1_D1/DSMC_CLKN<br/>VO_LCDC_VSYNC/GPIO1_A1_d | <div className='green'>37</div>  | <div className='green'>38</div> |GPIO1_A2_d/FLEXBUS1_D2<br/>DSMC_DQS0/VO_LCDC_HSYNC|     34     |
| |  GND | <div className='black'>39</div>  | <div className='green'>40</div> |GPIO1_A0_d/FLEXBUS1_D0<br/>DSMC_CLKP/VO_LCDC_DEN|     32     |

</div>  
</details>


<details>
    <summary>
    14-PINヘッダー（2.54mm）
    </summary>

| ピン  | 割り当て   | 説明                          | ピン  | 割り当て   | 説明                          |
    :--------: | :---------: | :--------: |  :--------: |  :--------: |  :--------: | 
| 1    | RS485_A      | RS485 差動信号 (正) | 2    | RS485_B      | RS485 差動信号 (マイナス) |
| 3    | CAN_L        | CAN バス差動ロー             | 4    | CAN_H        | CAN バス差動高            |
| 5    | GND          | システムアース                        | 6    | GND          | システムグランド（冗長設計）     |
| 7    | MICIN_P      | マイク入力正 (差動) | 8    | MICIN_N      | マイク入力マイナス（差動） |
| 9    | MICIN_P      | マイク入力正（代替チャンネル） | 10   | MICIN_N      | マイク入力マイナス（代替チャンネル） |
| 11   | GND          | オーディオ信号グランド                  | 12   | VBAT_RTC     | RTC バッテリー電源入力              |
| 13   | SPK_P        | スピーカー出力正（差動駆動） | 14   | SPK_N        | スピーカー出力マイナス（差動駆動） |

</details>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## 開発リソース   {#development-resources}

### SDK ソースコード {#sdk-source-code}

<SdkSourceCards model="forge1" />

### Linux メインラインと ArmSoM SDK {#linux-support}

**初回起動** — 起動メディアに合わせて SD カード用か NAND 用の Forge1 Buildroot イメージを選びます。どちらも Linux 6.1 ベースです。カーネルとデバイスツリーは同じ配布物のものを組み合わせてください。

**メインラインでの開発** — Linux メインラインに含まれるファイルは [`rk3506j-armsom-forge1.dts`](https://github.com/torvalds/linux/blob/master/arch/arm/boot/dts/rockchip/rk3506j-armsom-forge1.dts) です。 このファイルには 2 基の Ethernet コントローラー、SPI NAND、SD カードインターフェース、UART0 が記述されています。USB、CAN、RS485、画面出力は対象のボードリビジョンとカーネルで個別に検証してください。

**動作中のシステムの確認** — ボードの端末で、カーネルのバージョン、読み込んだデバイスツリーのモデル名、ネットワークインターフェースを確認します。モデル名だけではカーネルの出所を特定できません。各ポートのリンク状態も個別に確認してください。

```sh
uname -r
cat /proc/device-tree/model && echo
ls /sys/class/net
```

<span id="flash-images" className="armsom-section-anchor" />

### 公式画像 {#official-image}

ArmSoM では公式画像をボードごとに整理しています。 Googleドライブで開きます `ArmSoM-Forge1/software` Forge1 の画像を見つけます。 [画像書き込みガイド](/getting-start/flash-img)

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" className="btn">
  <span>Googleドライブのリンク</span>
</a>

| ロゴ | システムイメージ | ダウンロード |
| :---: | :---: | :---: |
| ![Buildroot](/img/forge/buildroot-logo.png) | **Forge1のBuildroot**<br/>Linux 6.1 SD カードまたは NAND フラッシュのイメージ。 SDK は、LVGL、RT-Thread 4.1、ベアメタル アプリケーション、ヘテロジニアス マルチプロセッシング (AMP) をサポートし、PREEMPT_RT および Xenomai 用のリアルタイム パッチが含まれています。 | [Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Forge1のUbuntu**<br/>Google ドライブの Forge1 製品フォルダーからリリースの Ubuntu イメージを選択します。 | [Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Debian](/img/sige/debian12-1.png) | **Forge1のDebian**<br/>利用可能な Debian リリースおよびデスクトップ バリアントについては、Forge1 製品フォルダ内のファイル名を確認してください。 | [Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### サードパーティシステム {#third-party-system}

| ロゴ | 説明 | ダウンロード |
| :---: | :---: | :---: |
| ![Armbian](/img/armbian-logo.png) | **Forge1のArmbian**<br/>Armbian は、シングルボード コンピューター用の Linux イメージを構築するためのフレームワークです。ボード固有のカーネルとユーザー空間の選択を組み合わせて、ブート可能なシステムを作成します。 Debian または Ubuntu に基づく事前構築済みイメージは、Forge1 で使用できます。 | [Armbian Forge1 ダウンロード数](https://armbian.com/boards/armsom-forge1) |

### ハードウェアリソース  {#hardware-resources}

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Googleドライブのリンク</span>
</a>
<br/>

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>Forge1 SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Forge1 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>Forge1 SMD</h2>
        </div>
    </div>
</a>
</div>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## ユーザーマニュアル   {#user-manual}

<span id="flash-tools" className="armsom-section-anchor" />

### ツールの準備 {#tools-preparation}

ArmSoM-Forge1 本体を用意し、電源を1種類選びます。起動に使うメディアに合わせて、下表の機材を準備してください。

| 用途 | 用意するもの |
| --- | --- |
| 電源（いずれか1つ） | 12 V の DC アダプター（丸型プラグの外径 5.5 mm、ジャック J1 のセンターピン径 2.0 mm）、または 5 V / 2 A の USB-C 電源。 |
| microSD から起動 | システムイメージを書き込んだ 8 GB 以上、Class 10 以上の microSD（TF）カード。自分で書き込む場合は PC とカードリーダーも用意します。 |
| 基板上のストレージから起動 | 基板に搭載されているストレージを使用します。イメージを書き込むときは、USB-C データケーブルで PC と Forge1 の書き込み用 USB-C 端子を接続します。 |

**用途別の周辺機器**

| 用途 | 用意するもの |
| --- | --- |
| シリアルデバッグ | 起動ログの確認やコンソール接続に使う USB–TTL シリアルケーブル。 |
| 有線ネットワーク | Forge1 をルーターやスイッチに接続する Ethernet ケーブル。 |

#### 付属品 {#accessories}
私たちは、コンピューターから最適なパフォーマンスを達成できるように、公式アクセサリ ArmSoM-Sige を設計しました。

<div class="cards">
  <a href="./armsom-display-7-hd" class="card-link">
    <div class="card">
      <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-7hd.png')} alt="Card Image"/>
      </div>
      <div class="card-content">
        <h2>ディスプレイ-7-HD</h2>
        <p>エンターテイメント システムや情報ダッシュボードなどのインタラクティブ プロジェクト向けに設計された 7 インチのタッチスクリーン ディスプレイ。</p>
      </div>
    </div>
  </a>
</div>

<span id="doc-section-5" className="armsom-section-anchor" />

### 書き込み方法の選択 {#image-flashing}

<FlashOptions model="forge1" />

<span id="doc-section-6" className="armsom-section-anchor" />

## インターフェースと性能のテスト {#interface-usage}

ArmSoM-Forge1 製品を初めて使用する場合は、以降のコンテンツをよりよく理解できるよう、ハードウェア インターフェイスに慣れてください。  

| ハードウェアインターフェース | [Forge1](./armsom-forge1#hardware-interfaces) |  
|--------------------|-----------------------------------------------|  

### デバッグシリアル    {#debug-serial}
以下に示すように、USB-to-TTL シリアル ケーブルを接続します。  

![armsom-sige7-debug](/img/sige/armsom-sige7-debug.png)  

<div className="armsom-image-caption">armsom-sige7-デバッグ</div>


| Forge1 ピン       | 接続 | シリアルモジュール |  
|------------------|------------|---------------|  
| **GND** (ピン6)  | →          | GND           |  
| **TX** (ピン8)   | →          | RX            |  
| **RX** (ピン10)  | →          | TX            |  

### イーサネット   {#ethernet}
1. イーサネット ケーブルの一端を Forge1 のイーサネット ポートに接続し、もう一端をルーターに接続します。ネットワークが利用可能であることを確認してください。  
2. システムは起動時に DHCP 経由でイーサネット インターフェイスに IP アドレスを自動的に割り当てます。  
3. Forge1 の Linux システムの IP アドレスを表示するには:  
```bash  
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000  
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00  
    inet 127.0.0.1/8 scope host lo  
       valid_lft forever preferred_lft forever  
2: can0: <NOARP,ECHO> mtu 16 qdisc noop state DOWN group default qlen 10  
    link/can  
3: eth0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000  
    link/ether 9e:06:ad:d5:e3:91 brd ff:ff:ff:ff:ff:ff  
4: eth1: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000  
    link/ether 7e:09:de:1d:0c:46 brd ff:ff:ff:ff:ff:ff  
    inet 192.168.1.150/24 brd 192.168.1.255 scope global dynamic noprefixroute eth1  
       valid_lft 43173sec preferred_lft 37773sec  
```  

4. を使用します。 `ping` ネットワーク接続を確認するコマンド ( `Ctrl+C` 終了します):  
```bash  
armsom@armsom:~$ ping www.baidu.com
PING www.baidu.com (183.2.172.17): 56 data bytes  
64 bytes from 183.2.172.17: seq=0 ttl=52 time=10.838 ms  
...  
^C  
--- www.baidu.com ping statistics ---  
6 packets transmitted, 6 received, 0% packet loss  
```  

### USB インターフェース   {#usb-interface}
| モデル   | Forge1 |  
|---------|--------|  
| **USB** | 1× Type-C (PD およびプログラミング)、1× USB 2.0 ホスト |  

**USB ストレージデバイスのテスト**  
1. USB フラッシュ ドライブまたは外付け HDD を Forge1 の USB ポートに挿入します。  
2. 次の方法で検出を確認します。  
```bash  
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name  
   8        0  122880000 sda  
```  
3. USB ドライブをマウントします。  
```bash  
armsom@armsom:~$ sudo mount /dev/sda1 /test/
```  
4. 使用状況とマウント ポイントを確認します。  
```bash  
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /test  
```  

### オーディオ   {#audio}
**オーディオデバイスのリストを表示する**  
```bash  
armsom@armsom:~$ aplay -l
**** List of PLAYBACK Hardware Devices ****  
card 0: rockchiprk730 [rockchip-rk730], device 0: dailink-multicodecs HiFi-0  
```  

**録音**  
```bash  
arecord -D hw:0,0 -f S16_LE -t wav -c2 -r 16000 -d 3 t.wav  
```  

**再生**  
```bash  
aplay t.wav  
```  

### RTC   {#rtc}
• Forge1 には、 **LK8563S RTC IC**.  
• RTC に電力を供給するには、2 ピン RTC バッテリーを挿入します。  

**RTC デバイスの検証**  
```bash  
armsom@armsom:~$ sudo dmesg | grep rtc
[    6.407133] rtc-hym8563 6-0051: registered as rtc0  
```  

**システム時刻を RTC に同期する**  
```bash  
armsom@armsom:~$ sudo hwclock -r                # Read RTC time
armsom@armsom:~$ sudo hwclock -w                # Write system time to RTC
armsom@armsom:~$ sudo poweroff
```  

**再接続後のチェック**  
RTC バッテリーを再接続した後:  
```bash  
armsom@armsom:~$ sudo hwclock -r
2023-11-03 10:35:40.461910+00:00  
armsom@armsom:~$ date
Fri Nov 3 10:36:01 UTC 2023  
```  

### MIPI DSI   {#mipi-dsi}
**最大解像度**: 1280x1280@60fps.  

![armsom-forge1-display](/img/forge/armsom-forge1-display.jpg)

<div className="armsom-image-caption">armsom-forge1-display</div>


### CANFD   {#can-fd}
**ネットワークインターフェースのリスト**  
```bash  
armsom@armsom:~$ ifconfig -a
can0: <NOARP,MTU=16> ...  
```  

**CAN 構成**  
```bash  
ip link set can0 down  
ip link set can0 type can bitrate 1000000 dbitrate 3000000 fd on  
ip -details link show can0  
ip link set can0 up  
```  

**CAN FDテスト**  
• **標準フレームの送信**:  
  ```bash  
  cansend can0 123##1DEADBEEF  
  ```  
• **拡張フレームの送信**:  
  ```bash  
  cansend can0 00000123##1DEADBEEF  
  ```  
• **CAN メッセージを監視する**:  
  ```bash  
  candump can0 &  
  ```  

## 製品証明書 {#product-certificate}

### CE / FCC / RoHS {#ce--fcc--rohs}

## 可用性   {#availability}
の **Forge1** 少なくとも次の期間まで運用が継続されます **5月2035**.

## サンプルを購入する {#purchase-samples}
ArmSoM 公式ウェブサイト: [https://www.armsom.org/product-page/forge1](https://www.armsom.org/product-page/forge1)

ArmSoM AliExpress公式ストア: [https://aliexpress.com/item/3256807356692995.html](https://aliexpress.com/item/3256807356692995.html) 

ArmSoM タオバオ公式ストア: [https://item.taobao.com/item.htm?id=895906881225](https://item.taobao.com/item.htm?id=895906881225)

OEM および ODM については、以下にお問い合わせください。 sales@armsom.org

## Forge1 について他の人は何と言っていますか? {#what-do-others-say-about-the-forge1}

- [CNX](https://www.cnx-software.com/2025/03/26/armsom-forge1-industrial-rockchip-rk3506j-sbc/): $23 ArmSoM Forge1 産業用 SBC は Rockchip RK3506J SoC を搭載しています
- [その化石](https://news.itsfoss.com/armsom-forge1/): ArmSoM の Forge1 は、組み込みおよびマルチメディア アプリケーション向けの多用途ソリューションのように見えます
- [電子実験室](https://www.electronics-lab.com/armsom-forge1-sbc-features-rockchip-rk3506j-soc-with-cortex-a7-m0-cores-for-industrial-and-audio-applications/)：ArmSoM Forge1 SBC の機能 Rockchip RK3506J 産業用およびオーディオ アプリケーション向けの Cortex-A7/M0 コアを搭載した SoC
- [ノートチェック](https://www.notebookcheck.com/Forge1-Neue-IoT-Alternative-zum-Raspberry-Pi-startet-guenstig.986743.0.html)：Forge1: Neue IoT-Alternative zum Raspberry Pi を開始する
- [タオフマック](https://taoofmac.com/space/reviews/2025/07/26/2145)：アームソム Forge1
- [プラティマ・ティンカーズ](https://www.youtube.com/watch?v=dwth8_nQvG4): ArmSoM Forge1 および Sige7 - これまでテストした中で最高の ARM SBC!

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
