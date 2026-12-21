---
title: "ArmSoM Sige6 | Allwinner A733 シングルボード コンピュータのドキュメント"
description: "ArmSoM-Sige6 は、デュアルコア Arm Cortex-A76 とヘキサコア Arm Cortex-A55 を備えた高性能アーキテクチャを特徴とする Allwinner A733 オクタコア プロセッサを搭載しています。ピーク周波数 2.0GHz の 12nm プロセス上に構築され、3 TOPS NPU と Imagination BXM-4-64 MC1 GPU が統合され、強力な AI およびマルチメディア処理機能を提供します。"
keywords: [ArmSoM, armsom-sige6, maker kit, allwinner, A733 Product Introduction]
sidebar_label: "Sige6"
sidebar_position: 2
slug: /armsom-sige6
image: /img/sige/sige6-bananer.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';


import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-sige6" className="armsom-section-anchor" />

<ProductIntro model="sige6" title="製品紹介: Sige6" />

Allwinner A733 8 コアプロセッサ · 3 TOPS NPU · Imagination BXM-4-64 MC1 GPU

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## はじめに {#introduction}

の **ArmSoM-Sige6** によって駆動されます **オールウィナー A733** オクタコアプロセッサ、高性能アーキテクチャを特徴とし、 **デュアルコア Arm Cortex-A76** そして **ヘキサコア Arm Cortex-A55** (big.LITTLE 構成)。上に構築された **12nmプロセス** ピーク周波数は **2.0GHz**を統合します。 **3 TOPS NPU** そして **イマジネーション BXM-4-64 MC1 GPU** 堅牢な AI およびマルチメディア処理機能を提供します。 

ARM PC、エッジ コンピューティング、クラウド サーバー、人工知能、クラウド コンピューティング、VR/AR、ブロックチェーン、インテリジェント NVR アプリケーションに最適です。

![ArmSoM-sige6](/img/sige/sige6-bananer.jpg)

<div className="armsom-image-caption">ArmSoM-sige6</div>


### 主な仕様 {#key-specifications}

- **SoC**：全勝者 A733-HN3
- **CPU**: デュアルコア Cortex-A76 @ 2.0GHz + ヘキサコア Cortex-A55 @ 1.8GHz (12nm プロセス)
- **GPU**: イマジネーションBXM-4-64 MC1; OpenGL ES 3.2、Vulkan 1.3、OpenCL 3.0 をサポート
- **NPU**: 3 TOPS AI加速エンジン
- **VPU / コーデック**:
  - **ハードウェアデコード**: H.265/VP9/AVS2 〜4K@60fps、H.264 〜4K@30fps
  - **ハードウェアエンコーディング**: H.264/H.265～4K@30fps
- **RAM**: 2GB/4GB/6GB/8GB/12GB/16GB LPDDR5 (16GBまで対応)
- **フラッシュ**: 32GB/64GB/128GB eMMC、予備SPI フラッシュ (アセンブリは購入したバリエーションによって異なります)
- **WIFI/BT**: オンボードWi-Fi 6 + BT 5.4
- **動作電圧**: 5V (±5% 電圧許容差)
- **動作温度**: -25℃ ~ 115℃
- **オペレーティング システム**:
  - **公式サポート**: Debian Linux, Android 13
  - **サードパーティのサポート**: Armbian
- **PCB**: 8層スルーホールPCB設計
- **重量**: 47.2g
- **寸法**: 89mm x 56mm x 21.6mm

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## ハードウェア {#hardware}

### ハードウェアインターフェース {#hardware-interface}

![ArmSoM-Sige6 front & back](/img/sige/armsom-sige6-layout.jpg)

<div className="armsom-image-caption">ArmSoM-Sige6 前 &amp; 後</div>


### ハードウェア仕様 {#hardware-spec}
<details>
<summary>
Sige6 ハードウェア仕様
</summary>
<table>
<thead>
<tr>
<th>カテゴリ</th>
<th>機能パラメータ</th>
</tr>
</thead>
<tbody align="left">
<tr>
<th>SoC</th>
<th><li>オールウィナー A733</li></th>
</tr>
<tr>
<th>CPU</th>
<th><li>デュアルコア Cortex-A76 @ 2.0GHz + ヘキサコア Cortex-A55 @ 1.8GHz; 12nmプロセス</li></th>
</tr>
<tr>
<th>GPU</th>
<th><li>イマジネーション BXM-4-64 MC1; OpenGL ES 3.2、Vulkan 1.3、OpenCL 3.0 をサポート</li></th>
</tr>
<tr>
<th>NPU</th>
<th><li> 3 TOPS AI加速エンジン</li></th>
</tr>
<tr>
<th>VPU/コーデック</th>
<th><li>ハードウェアデコード: H.265/VP9/AVS2 4K@60fps、H.264 4K@30fps</li><li>ハードウェアエンコーディング: H.264/H.265 4K@30fps</li></th>
</tr>
<tr >
<th>RAM</th>
<th><li>2GB/4GB/6GB/8GB/12GB/16GB LPDDR5 (16GBまで設定可能)</li></th>
</tr>
<tr >
<th>フラッシュ</th>
<th><li>32GB/64GB/128GB eMMC</li>SPI フラッシュ: 64Mb、128Mb、256Mb (オプション)<li>microSDカードの拡張をサポート</li><li>M.2 M-KEY ソケット: PCIe 3.0 NVMe SSD</li></th>
</tr>
<tr>
<th>PCIe</th> 
<th><li>1x M.2 キー M スロット (PCIe 3.0 2 レーン)、SSD 拡張をサポート: タイプ 2280/2260/2242/2230</li></th>
</tr>
<tr>
<th>ネットワーキング</th>
<th><li>1x ギガビット イーサネット ポート (PoE をサポート、外部 PoE HAT が必要)</li><li>Wi-Fi 6、BT 5、外部アンテナコネクタ</li></th>
</tr>
<tr>
<th>ビデオ出力</th>
<th><li>1x HDMI 2.0 OUT、4K@60fps をサポート</li><li>1x 4 レーン MIPI DSI</li></th>
</tr>
<tr>
<th>ビデオ入力</th>
<th><li>1x 4 レーンおよび 1 × 2 レーン MIPI CSI、レーンごとに最大 2.0Gbps</li></th>
</tr>
<tr>
<th>オーディオ</th>
<th><li>1x HP-OUT オーディオ出力</li><li>1x オーディオ ジャック</li></th>
</tr>
<tr>
<th>USB ポート</th>
<th><li>1x USB 3.1、最大 5Gbps データレート</li><li>1x USB Type-C (OTG / 電源)</li><li>1x USB 2.0、高速 (480Mbps)、フルスピード (12Mbps)、および低速 (1.5Mbps) モードをサポート</li></th>
</tr>
<tr>
<th>40-PIN ヘッダー</th>
<th><li>GPIO / UART / SPI / I2C / PWM / 5V 電源 / 3.3V 電源をサポート</li></th>
</tr>
<tr>
<th>その他</th>
<th><li>1x 3 ピン デバッグ シリアル ポート</li><li>1x 5V ファンヘッダー</li><li>1x バッテリー入力コネクタ (低電力 RTC チップ、LK8563S への電力供給用)</li><li>2x LED: システムが正常に動作している場合、緑色の LED が点滅します。赤色の LED はユーザーが制御可能です</li></th>
</tr>
<tr>
<th>電源</th>
<th><li>USB Type-C 経由で5V 電源入力をサポート</li><li>PoE 電源供給をサポート (外部 PoE HAT が必要)</li><li>GPIO ピン経由で5V 電源入力をサポート (40 ピンヘッダー: ピン 2 および 4)</li></th>
</tr>
<tr>
<th>ボタン</th>
<th><li>1x PWRON ボタン (スリープからの復帰をサポート)</li><li>1x リセット ボタン (システムの再起動をサポート)</li><li>1x ブート ボタン (ブート/書き込みモードへの移行をサポート)</li></th>
</tr>
<tr>
<th>システム</th>
<th><li>公式全勝者サポート: Android 12.0、Debian 11、Buildroot</li><li>サードパーティのサポート: Armbian、Ubuntu 20.04、Ubuntu 22.04、Kylin OS</li></th>
</tr>
<tr>
<th>寸法</th>
<th><li>89mm x 56mm x 21.6mm</li></th>
</tr>
<tr>
<th>動作温度</th>
<th><li>-25°C ~ 115°C</li></th>
</tr>
</tbody>
</table>
</details>

<details>
   <summary>
    A733 SoC をベースとしたメインストリーム シングルボード コンピュータ (SBC) の比較表
    </summary>

| カテゴリ | ArmSoM-Sige6 | オレンジパイ 4 プロ | ラドザ キュービー A7A |
| :--- | :--- | :--- | :--- |
| **SoC** | オールウィナー A733 | オールウィナー A733 | オールウィナー A733 |
| **CPU アーキテクチャ** | デュアルコア Cortex-A76@2.0GHz + ヘキサコア Cortex-A55@1.8GHz | デュアルコア Cortex-A76@2.0GHz + ヘキサコア Cortex-A55@1.8GHz | デュアルコア Cortex-A76@2.0GHz + ヘキサコア Cortex-A55@1.8GHz |
| **GPU / NPU** | BXM-4-64 / 3 TOPS | BXM-4-64 / 3 TOPS | BXM-4-64 / 3 TOPS |
| **RAM (LPDDR5)** | 2GB/4GB/6GB/8GB/12GB/16GB (16GBまで) | 最大 16GB までサポート | 2GB / 4GB / 6GB / 8GB / 12GB / 16GB |
| **ストレージ (eMMC)** | 16GB/32GB/64GB/128GB オプション | 16GB/32GB/64GB/128GB オプション | 16GB/32GB/64GB/128GB オプション |
| **オンボードフラッシュ (SPI)** | 64Mb、128Mb、256Mb オプション | 128Mb (デフォルト) / 256Mb オプション | 8MB SPI NOR フラッシュ |
| **高速M.2** | **1x M.2 キー M (PCIe 3.0 2-レーン)** | **1x M.2 キー M (PCIe 3.0 2-レーン)** | 1x M.2 キー M (PCIe 3.0 1-レーン) |
| **イーサネット** | 1x ギガビット (外部 HAT 経由で PoE をサポート) | 1x ギガビット (外部 HAT 経由で PoE をサポート) | 1x ギガビット (外部 HAT 経由で PoE をサポート) |
| **ワイヤレス** | Wi-Fi 6、BT 5.0 (外部アンテナ) | Wi-Fi 6 + BT 5.4 (外部アンテナ) | Wi-Fi 6、BT 5.4 (外部アンテナ) |
| **ビデオ出力** | HDMI 2.0 (4K@60fps) | HDMI 2.0 (4K@60fps) | HDMI 2.0 (4K@60fps) |
| **MIPI DSI** | 1x 4 レーン MIPI DSI | 1x 4 レーン MIPI DSI | 1x 4 レーン MIPI DSI |
| **カメラ (CSI)** | **1x 2 レーン + 1x 4 レーン MIPI CSI** | **1x 2 レーン + 1x 4 レーン MIPI CSI** | 1x 4 レーンまたは 2x 2 レーン MIPI CSI |
| **USB インターフェース** | 1x USB 3.1、1x USB 2.0、1x Type-C OTG | 1x USB 3.0, 3x USB 2.0 | 1x USB 3.1、3x USB 2.0、1x Type-C OTG |
| **オーディオ** | オーディオジャック + HP-OUT | オーディオジャック | オーディオジャック(ステレオ) |
| **拡張** | 40-ピン標準ヘッダー | 40-ピン標準ヘッダー | 40-ピン標準ヘッダー |
| **電源入力** | USB Type-C 5V / PoE / GPIO 5V | USB Type-C 5V / PoE / GPIO 5V | USB Type-C 5V / PoE / GPIO 5V |
| **寸法** | 89mm * 56mm | 89mm * 56mm | 89mm * 56mm |
| **OSサポート** | Debian, Android 13 | Ubuntu, Debian, Android 13 | Debian, Android 13 |
</details>

### Allwinner a733 の図 {#allwinner-a733-diagram}
<details>
    <summary>
      Allwinner a733 の図
    </summary>
        <img
  src="/img/sige/a733-block-diagram.png"
  alt="a733 block diagram"
  className="session-details-live-video"/>
</details>

### ハードウェアピンの定義 {#hardware-pin-definitions}

<details id="board-40pin">
    <summary>
        40-PIN ヘッダー
    </summary>
   


![ArmSoM SIGE6 40Pin](/img/board-pinouts/sige6-40pin.svg)

[フルサイズのピン配置を開く](/img/board-pinouts/sige6-40pin.svg)

V1.0 の回路図と照らし合わせて確認。図中の番号は物理的なピンです。 NC は接続されていないことを意味します。 DNP は人口がいないことを意味します。代替機能には、一致するシステム構成が必要です。従来の GPIO 番号は Linux gpiochip ライン オフセットではありません。

<div className='gpio_style'>

| GPIO 番号 (レガシー) | 機能 | 物理ピン | 物理ピン | 機能 | GPIO 番号 (レガシー) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| — | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V | — |
| — | PJ25 / PWM1-7 / UART4-RX / TWI4-SDA / SPI3-MOSI | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V | — |
| — | PJ24 / PWM1-6 / UART4-TX / TWI4-SCK / SPI3-CLK | <div className='green'>5</div> | <div className='black'>6</div> | GND | — |
| — | PL4 / S-TWI2-SCK / S-PWM0-2 | <div className='green'>7</div> | <div className='green'>8</div> | PL2 / S-UART1-TX / S-UART0-TX / S-TWI1-SDA / S-PWM0-0 | — |
| — | GND | <div className='black'>9</div> | <div className='green'>10</div> | PL3 / S-UART1-RX / S-UART0-RX / S-TWI1-SCK / S-IR-RX / S-PWM0-1 | — |
| — | PL5 / S-TWI2-SDA / S-SPI0-CLK / S-PWM0-3 | <div className='green'>11</div> | <div className='green'>12</div> | PK0 / UART6-DCD / I2S4-BCLK | — |
| — | PL6 / S-UART0-TX / S-SPI0-MOSI / S-IR-RX / S-PWM0-4 | <div className='green'>13</div> | <div className='black'>14</div> | GND | — |
| — | PL7 / S-UART0-RX / S-SPI0-MISO / S-PWM0-5 | <div className='green'>15</div> | <div className='green'>16</div> | PB0 / UART2-TX / UART0-TX / SPI2-CS0 | — |
| — | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | PB1 / UART2-RX / UART0-RX / SPI2-CLK | — |
| — | PD12 / SPI1-MOSI | <div className='green'>19</div> | <div className='black'>20</div> | GND | — |
| — | PD13 / SPI1-MISO | <div className='green'>21</div> | <div className='green'>22</div> | PK6 / TWI2-SCK / UART4-TX / UART2-RTS / SPI3-MOSI | — |
| — | PD11 / SPI1-CLK | <div className='green'>23</div> | <div className='green'>24</div> | PD10 / SPI1-CS0 / PWM1-0 | — |
| — | GND | <div className='black'>25</div> | <div className='green'>26</div> | PD15 / SPI1-CS1 / UART3-CTS | — |
| — | PJ27 / PWM1-9 / UART4-CTS / UART2-RX / TWI5-SDA | <div className='green'>27</div> | <div className='green'>28</div> | PJ26 / PWM1-8 / UART4-RTS / UART2-TX / TWI5-SCK / SPI3-MISO | — |
| — | PL10 / S-UART0-TX / S-TWI2-SCK / S-UART1-TX / S-PWM0-8 | <div className='green'>29</div> | <div className='black'>30</div> | GND | — |
| — | PK1 / UART6-DSR / I2S4-MCLK / TWI1-SCK | <div className='green'>31</div> | <div className='green'>32</div> | PL9 / S-TWI1-SDA / S-UART1-RX / S-TWI0-SDA / S-TWI2-SDA / S-PWM0-7 | — |
| — | PL8 / S-TWI1-SCK / S-UART1-TX / S-TWI0-SCK / S-TWI2-SCK / S-PWM0-6 | <div className='green'>33</div> | <div className='black'>34</div> | GND | — |
| — | PK2 / UART6-DTR / I2S4-LRCK / HDMI-SDA / TWI5-SDA | <div className='green'>35</div> | <div className='green'>36</div> | PD14 / LCD0-D20 / SPI1-HOLD / UART3-RTS | — |
| — | PK5 / PWM1-8 / PWM1-9 / SPI3-CLK | <div className='green'>37</div> | <div className='green'>38</div> | PK4 / I2S4-DOUT0 / I2S4-DIN1 | — |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | PK3 / UART6-RI / I2S4-DIN0 / I2S4-DOUT1 / TWI5-SCK | — |

</div>
</details>

方向はボード/SoC に対して相対的です: I = 入力、O = 出力、P = 電力。 CSI データ/クロックがボードに入力されます。 MCLK、PDN、RST はボードによって駆動されます。

<details>
    <summary>
      MIPI CSI0
    </summary>
0.5mm FPCコネクタ(J12)

| ピン | 信号 | タイプ | 説明 |
| :---: | :--- | :---: | :--- |
| **1** | GND | P | 地面 |
| **3** | MCSIC-D0N | I | MIPI データレーン 0 (負) |
| **5** | MCSIC-D0P | I | MIPI データレーン 0 (正) |
| **7** | GND | P | 地面 |
| **9** | MCSIC-D1N | I | MIPI データレーン 1 (負) |
| **11** | MCSIC-D1P | I | MIPI データレーン 1 (正) |
| **13** | GND | P | 地面 |
| **15** | MCSIC-CKN | I | MIPI クロックレーン (マイナス) |
| **17** | MCSIC-CKP | I | MIPI クロックレーン (正) |
| **19** | GND | P | 地面 |
| **21** | MCSI-PDN-R2 | O | カメラのパワーダウン/リセット制御 (Power Down) |
| **23** | MCSI-MCLK-2 | O | カメラマスタークロック（マスタークロック） |
| **25** | TWI4-SCK | I/O | I2C コンフィギュレーション クロック (SCL) |
| **27** | TWI4-SDA | I/O | I2C 構成データ (SDA) |
| **29** | VCC33-LCD | P | 3.3V カメラ供給 |
</details>

<details>
    <summary>
      MIPI CSI1
    </summary>
0.5mm FPCコネクタ(J13)

| ピン | 信号 | タイプ | 説明 |
| :---: | :--- | :---: | :--- |
| **1** | GND | P | 地面 |
| **2** | MCSIB-D3N | I | MIPI データレーン 3 (負) |
| **3** | MCSIB-D3P | I | MIPI データレーン 3 (正) |
| **4** | GND | P | 地面 |
| **5** | MCSIB-D2N | I | MIPI データレーン 2 (負) |
| **6** | MCSIB-D2P | I | MIPI データレーン 2 (正) |
| **7** | GND | P | 地面 |
| **8** | NC | - | 接続されていません (接続なし) |
| **9** | NC | - | 接続されていません (接続なし) |
| **10** | GND | P | 地面 |
| **11** | MCSIB-D1N | I | MIPI データレーン 1 (負) |
| **12** | MCSIB-D1P | I | MIPI データレーン 1 (正) |
| **13** | GND | P | 地面 |
| **14** | MCSIB-D0N | I | MIPI データレーン 0 (負) |
| **15** | MCSIB-D0P | I | MIPI データレーン 0 (正) |
| **16** | GND | P | 地面 |
| **17** | MCSIB-CKN | I | MIPI クロックレーン (マイナス) |
| **18** | MCSIB-CKP | I | MIPI クロックレーン (正) |
| **19** | GND | P | 地面 |
| **20** | MCSI-MCLK | O | カメラマスタークロック（22Ω R147シリーズ） |
| **21** | NC | - | 接続されていません (接続なし) |
| **22** | NC | - | 接続されていません (接続なし) |
| **23** | MCSI-PDN-R | O | カメラのパワーダウン制御（Power Down） |
| **24** | TWI3-SCK | I/O | I2C 構成クロック (シリーズ 22Ω R151) |
| **25** | TWI3-SDA | I/O | I2C 構成データ (シリーズ 22Ω R148) |
| **26** | NC | - | 接続されていません (接続なし) |
| **27** | MCSI-RST-R | O | カメラのハードウェアリセット（リセット） |
| **28** | NC | - | 接続されていません (接続なし) |
| **29** | NC | - | 接続されていません (接続なし) |
| **30** | GND | P | 地面 |
| **31** | PS（パワー） | P | カメラ電源 (フィルタリングコンデンサ付き) |
| **32** | GND | P | 地面 |
| **33** | GND | P | 地面 |

</details>

<details>
    <summary>
      MIPI DSI
    </summary>
0.5mm FPCコネクタ(J15)

| ピン | 信号 | タイプ | 説明 |
| :---: | :--- | :---: | :--- |
| **1** | GND | P | 地面 |
| **2** | MIPI-DSI0-DN0 | O | DSI データレーン 0 (負) |
| **3** | MIPI-DSI0-DP0 | O | DSI データレーン 0 (正) |
| **4** | GND | P | 地面 |
| **5** | MIPI-DSI0-DN1 | O | DSI データレーン 1 (負) |
| **6** | MIPI-DSI0-DP1 | O | DSI データレーン 1 (正) |
| **7** | GND | P | 地面 |
| **8** | MIPI-DSI0-CKN | O | DSI クロック レーン (マイナス) |
| **9** | MIPI-DSI0-CKP | O | DSI クロック レーン (正) |
| **10** | GND | P | 地面 |
| **11** | MIPI-DSI0-DN2 | O | DSI データレーン 2 (負) |
| **12** | MIPI-DSI0-DP2 | O | DSI データレーン 2 (正) |
| **13** | GND | P | 地面 |
| **14** | MIPI-DSI0-DN3 | O | DSI データレーン 3 (負) |
| **15** | MIPI-DSI0-DP3 | O | DSI データレーン 3 (正) |
| **16** | GND | P | 地面 |
| **17** | 液晶-PWM | O | ディスプレイのバックライト輝度制御 (PWM) |
| **18** | BL-PWR-EN | O | バックライト電源有効化 |
| **19** | LCD-3V3 | P | 3.3V ロジック電源 (最大 300mA) |
| **20** | LCD-RST | O | ディスプレイハードウェアリセット |
| **21** | GPADC5 | I | アナログ信号入力（22Ω R270シリーズ） |
| **22** | LCD-PWR-EN | O | ディスプレイ電源イネーブル |
| **23** | TWI2-SCK | I/O | I2C 時計 (タッチまたはパネル構成) |
| **24** | TWI2-SDA | I/O | I2C データ (タッチまたはパネル設定) |
| **25** | TP-INT | I | タッチ割り込み |
| **26** | TP-RST | O | タッチハードウェアリセット |
| **27** | GND | P | 地面 |
| **28** | 液晶-5V | P | 5V 電源 (バックライトまたはディスプレイドライバー) |
| **29** | 液晶-5V | P | 5V 電源 (バックライトまたはディスプレイドライバー) |
| **30** | GND | P | 地面 |

</details>

<details>
    <summary>
        デバッグ
    </summary>
2.54コネクタ(J17)

|ピン |割り当て |   説明 |
 :--------: | :---------: | :--------: |
|1    | GND  | GND          |
|2    | CPUX-RX | UART 受け取る |
|3    | CPUX-TX | UART送信 |
</details>

<details>
    <summary>
        FAN
    </summary>
0.8mmコネクタ(J19)

|ピン |割り当て |   説明 |
 :--------: | :---------: | :--------: |
|1    | VCC_5V0 | 5V 出力 |
|2 | FANスイッチリターン | PWM スイッチのローサイドリターン。ロジックPWM出力ではなく、ファンのマイナスリード線をここに接続します |
</details>

<details>
    <summary>
        HPOUT
    </summary>

0.8mmコネクタ(J10)

|ピン        | 割り当て  | 説明|
 :--------: | :---------: | :--------: |
|1          | SPKR1+         | スピーカー出力（プラス）     |
|2          | SPKR1-         | スピーカー出力（マイナス）      |
</details>

<details>
    <summary>
        VRTC
    </summary>
[0.8mmコネクタ](https://item.taobao.com/item.htm?id=742624228081)(J16))

|ピン        | 割り当て  | 説明|
 :--------: | :---------: | :--------: |
|1          | +         | ポジティブ  |
|2          | -         | ネガティブ  |
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## リソース {#resources}

### ソースコード {#source-code}
<div class="cards">
<a href="https://cnb.cool/armsom-2025/T527_AIOT_V1.4.8" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Allwinner-SDK </h2>
            <p>Linux システムの構築</p>
        </div>
    </div>
</a>
</div>

#### SDK の入手方法: {#how-to-obtain-the-sdk}
```bash
armsom@armsom:~$ git clone https://cnb.cool/armsom-2025/T527_AIOT_V1.4.8
armsom@armsom:~$ cd ~/T527_AIOT_V1.4.8
```
#### SDK構築方法： {#sdk-construction-method}
1. SDKをコンパイルする前に、次のように関連情報を設定する必要があります。

<details className="armsom-long-code"><summary>完全なコード/コマンドと出力を展開します (完全なオリジナル)</summary>

```bash
armsom@armsom:~$ ./build.sh config
========ACTION List: mk_config ;========
options :
All available platform: //Choose a Linux system
   0. android
   1. linux
Choice [linux]: 1
All available linux_dev: //Choose the OS you need
   0. bsp
   1. dragonboard
   2. buildroot
   3. debian
   4. yocto
Choice [debian]: 3
All available kern_name: //Select the kernel version, currently only 5.15 is supported
   0. linux-5.10
   1. linux-5.15
   2. linux-6.6
Choice [linux-5.15]: 1
All available ic: //Choose the chip platform you need
   0. a523
   1. a527
   2. a733
   3. t527
   4. t736
Choice [a733]: 2
All available board: //Choose the board card plan you need
   0. QA
   1. armsom_sige6
   2. cubie_a7a
   3. cubie_a7z
   4. evb1
   5. fpga
   6. perf1
   7. pro2
   8. pro3
Choice [armsom_sige6]: 1
All available flash: //Choose the storage media you need
   0. default
   1. nor
Choice [default]: 0
All available rootfs files: //Choose the system version you need
   0. linaro-bullseye-gnome-arm64.tar.gz
   1. linaro-bullseye-xfce-arm64.tar.gz
   2. linaro-bullseye-xfce-ros2-humble-arm64.tar.gz
Choice [linaro-bullseye-gnome-arm64.tar.gz]: 0
Setup BSP files
```

</details>

2. 関連情報を設定したら、SDK のコンパイルを開始します。
```bash
armsom@armsom:~$ ./build.sh
```
3. SDKをコンパイルした後、イメージをパッケージ化します
```bash
armsom@armsom:~$ ./build.sh pack
```
ファームウェア生成パス: ~/T527_AIOT_V1.4.8/out/a733_linux_armsom_sige6_uart0.img
#### 特定のパーティションを独自にコンパイルする方法 {#how-to-compile-a-specific-partition-on-its-own}
1.U‑boot をコンパイルする
```bash
armsom@armsom:~$ ./build.sh bootloader
```
2.コンパイルカーネル
```bash
armsom@armsom:~$ ./build.sh kernel
```
3.Debian をコンパイルします
```bash
armsom@armsom:~$ ./build.sh debian_rootfs
```
4.Buildroot をコンパイルします
```bash
armsom@armsom:~$ ./build.sh buildroot_rootfs
```
### クラウドドライブリンク {#cloud-drive-link}

`Google Drive links in general`、ソフトウェア資料とハードウェア資料を含む
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Googleドライブのリンク</span>
</a>

<span id="flash-images" className="armsom-section-anchor" />

### 公式システムイメージ {#official-mirror}

ArmSoM チームは、公式オペレーティング システムとして Debian bullseye を使用しています。[画像をフラッシュする方法](./armsom-sige6#2-programming-method-selection)📤

以下のシステムは、ArmSoM 公式によってテストおよび検証されています。

| ロゴ | 説明 | ダウンロード |
|:--------: | :---------: | :--------:  | 
| ![Debian 11](/img/sige/debian11-1.png) | **Debian 11 Sige6:** <br/>Debian 11 (ブルズアイ) システム画像。共有ドライブ内の一致する製品フォルダーを開きます。利用可能なバージョンとデスクトップのバージョンがそこにリストされています。 | [Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### サードパーティシステム   {#third-party-system}

| ロゴ  | 説明  | ダウンロード|
|:--------: | :---------: | :--------:  | 
| ![Armbian](/img/armbian-logo.png) | **Armbian Sige6:** <br/>Armbian は、さまざまなシングルボード コンピューター用の可変ユーザー空間構成で、動作するカーネルを備えたすぐに使用できるイメージを作成できるコンピューティング ビルド フレームワークです。通常は Debian または Ubuntu に基づいて、サポートされているボード用のさまざまな事前構築済みイメージを提供します。 | [Armbian 画像](https://armbian.com/boards/armsom-sige6) |


### ハードウェアリソース  {#hardware-resources}
Sige6 回路図、DXF、およびその他のハードウェア ファイルを入手します。 `Cloud drive path: ArmSoM-Sige6 → hardware Files`

### 開発ツール {#development-tools}
ADB デバッグ、フラッシュ、シリアル ポート、SD カード作成用のツールを入手します。 `Cloud drive path: ArmSoM-Sige6 → software → Development tools`

![armsom-sige6-Developtools](/img/general-tutorial/armsom-sige6-Devtools.png)

<div className="armsom-image-caption">armsom-sige6-Developtools</div>


<span id="doc-section-5" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## ユーザーマニュアル {#user-manual}

<span id="doc-section-2" className="armsom-section-anchor" />

<span id="getting-started" className="armsom-section-anchor" />

### 1。はじめに {#1-preparation-for-getting-started}

起動可能なシステムがインストール済みの場合は、電源と、利用方法に応じた機器を用意します。新規インストール時は eMMC または microSD を選び、お使いのモデル用のイメージをダウンロードします。

#### ツールの準備完了 {#tools-ready}

| 用途 | 用意するもの |
| --- | --- |
| eMMC への書き込み | パソコンとデータ通信対応の USB-C ケーブル。ボードの OTG・給電兼用 USB-C ポートに接続します。 |
| microSD からの起動 | パソコン、カードリーダー、容量 8 GB 以上で Class 10 以上の microSD（TF）カード。 |
| デスクトップで使用 | HDMI モニターとケーブル、USB キーボード、マウス。 |
| SSH でリモート接続 | 初期設定でホスト名とユーザーアカウントを設定し、ネットワークを構成して SSH を有効にします。有線接続の場合は LAN ケーブルを用意します。 |

**ArmSoM で動作確認した SanDisk 製カード**

Class 10 の 8 GB カード、開発用の 32 GB カード、連続運転用のドライブレコーダー・監視カメラ向け 32 GB カード、Class 10 の 128 GB microSDXC カード（48 MB/s）。

**必要に応じて用意する周辺機器**

- MIPI カメラや画面を接続する場合は、[Camera Module 1](./armsom-camera-module1) や [Display 10 HD](./armsom-display-10-hd) を使用できます。
- オーディオケーブル、RTC バッテリー、ファンは必要に応じて、それぞれに対応する 0.8 mm ピッチの垂直コネクターに接続します。

#### 電源 {#power-supply}

以下の表は、ArmSoM～Sige6 に電力を供給するために必要な電力仕様を示しています。正しい電力モードを提供する高品質の電源を使用できます。

| モデル | 推奨電源（電圧・電流）  | 電源モード
| ---- | :---: | --- |
| Sige6 | 5V/3A |  USB Type-C |

「PWR IN」というラベルの付いたポートに電源を接続し、正しいポートを使用していることを確認してください。

#### ログインするにはアカウントが必要です {#account-needed-to-log-in}
| ユーザー名 | パスワード
| :----: | :----: |
| root | root | 

#### 付属品 {#accessories}

<div class="cards cards--two-column">
<a href="./armsom-display-10-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/display-10-hd.webp')} alt="Display 10 HD" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Display 10 HD</h2>
        <p>10.1 インチの MIPI DSI タッチディスプレイ。</p>
    </div>
</div>
</a>

<a href="./armsom-camera-module1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/camera-module1.webp')} alt="Camera Module 1" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Camera Module 1</h2>
        <p>OV13850 センサーを搭載した MIPI CSI-2 カメラモジュール。</p>
    </div>
</div>
</a>

<a href="./armsom-camera-module2" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/camera-module2.webp')} alt="Camera Module 2" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Camera Module 2</h2>
        <p>Sony IMX219 センサーを搭載した 800 万画素の MIPI CSI-2 カメラモジュール。</p>
    </div>
</div>
</a>

<a href="./sige-active-cooling-kit#sige6" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/heatsinks/sige6-front-optimized.webp')} alt="ArmSoM アクティブ冷却キット · Sige6" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>ArmSoM アクティブ冷却キット</h2>
        <p>Sige6 用のヒートシンクとファンのセットです。</p>
    </div>
</div>
</a>
</div>

### 2. 書き込み方法の選択 {#2-programming-method-selection}

<FlashOptions model="sige6" />

<span id="flash-tools" className="armsom-section-anchor" />

#### 2.1 フラッシュツール {#21-flashing-tools}
| ツール | オペレーティングシステム  | 説明
| :----: | :---: | --- |
| フェニックススーツ | 窓 |  パーティションアップグレードおよびフルファームウェアアップグレードツール |
| フェニックスカード | 窓 |  SDカードファームウェアツール |
| フェニックスUSBプロ | 窓 |  量産アップグレード ツール、USB 1 ～ 8 プログラミングをサポート |

#### 2.2 燃焼方法 {#22-burning-method}
フラッシュには 2 つの方法があります。USB ケーブルを使用して eMMC にフラッシュする方法と、カード リーダーを使用して microSD にフラッシュする方法です。どちらかを選択できます。
<span id="flash-emmc" className="armsom-section-anchor" />

#### 2.2.1 USB 経由で eMMC に書き込む {#221-burning-to-emmc-via-usb-cable}
イメージを eMMC にフラッシュするには、PhoenixSuit フラッシュ ツールと USB ドライバー (InstallUSBDrv.bat) を使用する必要があります。
1. まず、InstallUSBDrv.bat をダブルクリックして実行して、USB ドライバーをインストールします。
![armsom-sige6-USBDRV](/img/general-tutorial/armsom-sige6-USBDRV.png)

<div className="armsom-image-caption">armsom-sige6-USBDRV</div>


2. USB ドライバーをインストールした後、Windows でデバイス マネージャーを開くと、USB デバイス (VID_1f3a_PID_efe8) がリストされているのを確認できます。
![armsom-sige6-DevManager](/img/general-tutorial/armsom-sige6-DevManager.png)

<div className="armsom-image-caption">armsom-sige6-DevManager</div>


3. 次に、フラッシュツールを開きます（PhoenixSuit.exeを実行します）。
![armsom-sige6-Flashingtool](/img/general-tutorial/armsom-sige6-Flashingtool.png)

<div className="armsom-image-caption">armsom-sige6-Flashingtool</div>


4. 「ワンクリックフラッシュ」をクリックし、「参照」をクリックして、フラッシュするファームウェアのパスを選択します。
![armsom-sige6-ChooseImage](/img/general-tutorial/armsom-sige6-ChooseImage.png)

<div className="armsom-image-caption">armsom-sige6-ChooseImage</div>


5. 開発ボードのリカバリ ボタンを押したままにして、PhoenixSuit がポップアップして「フラッシュ上のすべてのデータが消去されます」というメッセージが表示されるまでボードの電源をオンにします。完全な消去とアップグレードを開始しますか?次に、「はい」をクリックして、ファームウェアの書き込みが完了するまで待ちます。
![armsom-sige6-Flashing](/img/general-tutorial/armsom-sige6-Flashing.png)

<div className="armsom-image-caption">armsom-sige6-書き込み</div>


<span id="flash-sd" className="armsom-section-anchor" />

#### 2.2.2 カードリーダーを使って microSD に書き込む {#222-program-the-card-reader-to-mirosd}
1. ブータブル SD カード作成ツールを開き、PhoenixCard.exe をダブルクリックして実行します。
![armsom-sige6-SDFlashing](/img/general-tutorial/armsom-sige6-SDFlashing.png)

<div className="armsom-image-caption">armsom-sige6-SDF書き込み</div>

2. ファームウェアをクリックし、フラッシュするファームウェアのパスを選択します。 「量産カード」にチェックを入れて、「カードを書き込む」をクリックするだけです。
![armsom-sige6-FlashSD](/img/general-tutorial/armsom-sige6-FlashSD.png)

<div className="armsom-image-caption">armsom-sige6-FlashSD</div>

3. 準備した SD カードを開発ボードの TF カード スロットに挿入し、ボードの電源を入れて SD カードから起動します。

## インターフェースと性能のテスト {#interface-performance-tests}

### 3。インターフェースの使用法 {#3-interface-usage}

ArmSoM-Sige6 製品を初めて使用する場合は、以下の内容をよりよく理解できるように、まず製品のハードウェア インターフェイスに慣れてください。

| ハードウェアインターフェース  | [Sige6](./armsom-sige6#hardware-interface) |
| --------------- | ----- | 

#### 3.1 シリアルポートのデバッグ {#31-debugging-the-serial-port}

USB-TTL 変換アダプターを Sige6 の「Debug」と印字された 3 ピンヘッダー（J17）に接続します。TX と RX は交差させ、GND 同士を接続します。

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![Sige6 のデバッグ UART（J17）の配線。1 番ピン（GND）を GND に、2 番ピン（RX）を TX に、3 番ピン（TX）を RX に接続します。](/img/sige/sige6-debug-uart.svg)

<figcaption>USB ポートを下にすると、J17 のピンは左から GND、RX、TX の順に並びます。</figcaption>
</figure>

:::tip

シリアル通信パラメータ
 - ポートレート: 115200
 - データビット: 8
 - 停止位置: 1
 - チェックサムビット: なし
 - フロー制御: なし

:::

#### 3.2 イーサネットポート {#32-ethernet-port}

1. まず、ネットワーク ケーブルの一方の端を ArmSoM-Sige6 イーサネット ポートに差し込み、もう一方の端をルーターに接続し、必ず接続してください。 インターネットが妨げられていないこと
2. システムの起動後、DHCP 経由で IP アドレスがイーサネット カードに自動的に割り当てられるため、追加の構成は必要ありません。
3. ArmSoM-Sige6 Linux システムの IP アドレスを表示するコマンドは次のとおりです。ここで、eth0 はイーサネット カード デバイスの名前です。

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host
       valid_lft forever preferred_lft forever
2: sit0@NONE: <NOARP> mtu 1480 qdisc noop state DOWN group default qlen 1000
    link/sit 0.0.0.0 brd 0.0.0.0
3: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether 60:f1:6b:3a:2b:fc brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.181/24 brd 192.168.1.255 scope global dynamic noprefixroute eth0
       valid_lft 43198sec preferred_lft 43198sec
    inet6 fd85:d322:c276:0:a827:46f6:9747:d4b1/64 scope global noprefixroute
       valid_lft forever preferred_lft forever
    inet6 fe80::7a4f:2a6b:3dcd:6d6a/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
4: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether 66:03:a5:e0:d5:da brd ff:ff:ff:ff:ff:ff permaddr f0:bf:bc:f6:3a:8e
```
ArmSoM-Sige6 の起動後に IP アドレスを確認するには、次の 3 つの方法があります。

- HDMI モニターに接続し、システムにログインし、端末を使用して ip a コマンドを入力して IP アドレスを確認します。
- に接続します [デバッグシリアルポート](#31-debugging-the-serial-port) ターミナルにアクセスし、ip a コマンドを入力して IP アドレスを確認します。
- デバッグ シリアル ポートがなく、HDMI が表示されない場合は、ルーターの管理インターフェイスを通じて、ArmSoM ～ Sige6 ポートの IP アドレスを確認することもできます。ただし、この方法では、ArmSoM-Sige6 IP アドレスを正しく認識できないことがよくあります。表示されない場合のデバッグ方法は次のとおりです。
    - まず、Linux システムが正常に起動しているか確認してください。 ArmSoM-SigeX の緑色のライトが点灯したままであれば、通常は正常に起動します。赤色のライトのみが点灯している場合は、システムが正しく起動していないことを意味します。
    - ネットワーク ケーブルがしっかり接続されているかどうかを確認するか、ケーブルを交換してみてください。
    - ルーターを切り替えてみてください。ルーターが IP アドレスを適切に割り当てていない、または正しく割り当てられているのにルーターに IP アドレスが表示されないなど、多くの問題に遭遇しました。
    - 交換するルーターがない場合は、HDMI モニターに接続するか、デバッグ シリアル ポートを使用して IP アドレスを確認することしかできません。

:::tip

さらに、ArmSoM-Sige6 DHCP は設定を行わなくても IP アドレスを自動的に割り当てることに注意してください。

:::


4. ping ツールを使用して、ネットワークが接続されているかどうかを確認します。

ネットワーク接続をテストするコマンドは次のとおりです。 ping コマンドは、Ctrl+C ショートカットを押すと中断できます。
```bash
armsom@armsom:~$ ping -I eth0 www.baidu.com
PING www.a.shifen.com (103.235.46.115) from 192.168.1.181 eth0: 56(84) bytes of data.
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=3 ttl=47 time=160 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=4 ttl=47 time=171 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=5 ttl=47 time=159 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=6 ttl=47 time=154 ms
^C
--- www.a.shifen.com ping statistics ---
6 packets transmitted, 4 received, 33.3333% packet loss, time 5055ms
rtt min/avg/max/mdev = 153.526/160.843/170.917/6.311 ms
```

#### 3.3 WIFI {#33-wifi}

すべてのArmSoM-Sige シリーズ製品はオンボード Wi-Fi モジュールであり、外部ネットワーク ポートを必要とせず、[標準 4 世代アンテナ](https://www.armsom.org/product-page/sige7-metal-shell)

**サーバー バージョンのミラーはコマンド経由で Wi-Fi に接続します**

1. まず、Linux システムにログインします。これを行うには 3 つの方法があります
 - ArmSoM-SigeX がネットワーク ケーブルに接続されている場合、SSH 経由でLinux システムにリモートでログインできます。
 - ArmSoM-SigeX がデバッグシリアルポートに接続されている場合、シリアルターミナルポートを使用してLinux システムにログインできます
 - ArmSoM-SigeX をHDMI モニターに接続すると、HDMI ディスプレイ端末システム経由でLinux にログインできます。

2. nmcli dev Wi-Fi コマンドを使用して近くの Wi-Fi ホットスポットをスキャンします

```bash
# 1. Open the WIFI
armsom@armsom:~$ nmcli r wifi on
# 2. Scan WIFI
armsom@armsom:~$ nmcli dev wifi
# 3. Connect to WIFI network
armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_password"
```

![wifi-nmcli-scan](/img/general-tutorial/sige6-wifi.png)

<div className="armsom-image-caption">wifi-nmcli-scan</div>


3. nmcli コマンドを使用して、スキャンされた Wi-Fi に接続します。

- wifi_name 接続したいWi-Fiホットスポットの名前を変更します。
- wifi_passwd 接続したいWi-Fiホットスポットのパスワードを変更します

```bash
armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_passwd"
Device 'wlan0' successfully activated with '6f6c5ce0-7fd3-4ff7-a72f-94a2424600f3'.
```

4. Wi-Fi IP アドレスは、ip addr show wlan0 コマンドを使用して表示できます。

```bash
armsom@armsom:~$ ip addr show wlan0
4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether f0:bf:bc:f6:3a:8e brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.239/24 brd 192.168.1.255 scope global dynamic noprefixroute wlan0
       valid_lft 43081sec preferred_lft 43081sec
    inet6 fd85:d322:c276:0:50f8:7f68:84ea:2d9d/64 scope global noprefixroute
       valid_lft forever preferred_lft forever
    inet6 fe80::ad1f:8848:5dda:9c06/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```

5. ping コマンドは Wi-Fi ネットワークの接続をテストでき、Ctrl+C ショートカットを押すと ping コマンドを中断できます。
```bash
armsom@armsom:~$ ping -I wlan0 www.baidu.com
PING www.wshifen.com (103.235.46.102) from 192.168.1.239 wlan0: 56(84) bytes of data.
64 bytes from 103.235.46.102 (103.235.46.102): icmp_seq=3 ttl=47 time=167 ms
64 bytes from 103.235.46.102 (103.235.46.102): icmp_seq=4 ttl=47 time=167 ms
64 bytes from 103.235.46.102 (103.235.46.102): icmp_seq=5 ttl=47 time=189 ms
64 bytes from 103.235.46.102 (103.235.46.102): icmp_seq=6 ttl=47 time=177 ms
^C
--- www.wshifen.com ping statistics ---
6 packets transmitted, 4 received, 33.3333% packet loss, time 9398ms
rtt min/avg/max/mdev = 166.592/175.017/189.455/9.216 ms
```

6.WiFi を使用した後、切断したい場合は、次のコマンドを実行できます。wifi_name は接続した Wi-Fi の名前です。
```bash
armsom@armsom:~$ nmcli con down "wifi_name"
Connection 'wifi_name' successfully deactivated (D-Bus active path: /org/freedesktop/NetworkManager/ActiveConnection/1)
```


**サーバー バージョンのミラーは Wi-Fi にグラフィカルに接続します**

1. Linux システムにログインするには 3 つの方法があります
- 開発ボードがネットワーク ケーブルに接続されている場合は、SSH 経由で Linux システムにリモートでログインできます。
- 開発ボードがシリアル ポートをデバッグするために接続されている場合、シリアル ターミナルを使用して Linux システムにログインできます (シリアル ポート ソフトウェアには MobaXterm を使用してください。minicom はグラフィカル インターフェイスを表示できません)。
- 開発ボードが HDMI モニターに接続されている場合、HDMI ディスプレイ端末を介して Linux システムにログインできます。

2. コマンドラインに nmtui コマンドを入力して、Wi-Fi 接続インターフェイスを開きます

![wifi-nmcli](/img/general-tutorial/wifi-nmcli.png)

<div className="armsom-image-caption">Wi-Fi-nmcli</div>


```bash
armsom@armsom:~$ nmtui
```

3. 「接続をアクティブにする」を選択し、Enter キーを押します。

![wifi-nmcli-connect](/img/general-tutorial/wifi-nmcli-connect.png)

<div className="armsom-image-caption">wifi-nmcli-connect</div>


4. 接続する Wi-Fi ホットスポットを選択し、パスワードを入力します。 Wi-Fi 接続が成功すると、接続された Wi-Fi の名前の前に「*」が表示されます。

![wifi-nmcli-success](/img/general-tutorial/wifi-nmcli-success.png)

<div className="armsom-image-caption">wifi-nmcli-成功</div>


5. Wi-Fi IP アドレスは、ip addr show wlan0 コマンドを使用して表示できます。

```bash
armsom@armsom:~$ ip addr show wlan0
4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether f0:bf:bc:f6:3a:8e brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.239/24 brd 192.168.1.255 scope global dynamic noprefixroute wlan0
       valid_lft 43173sec preferred_lft 43173sec
    inet6 fd85:d322:c276:0:50f8:7f68:84ea:2d9d/64 scope global noprefixroute
       valid_lft forever preferred_lft forever
    inet6 fe80::ad1f:8848:5dda:9c06/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```

6. ping コマンドは Wi-Fi ネットワークの接続をテストでき、Ctrl+C ショートカットを押すと ping コマンドを中断できます。

```bash
armsom@armsom:~$ ping -I wlan0 www.baidu.com
PING www.wshifen.com (103.235.46.115) from 192.168.1.239 wlan0: 56(84) bytes of data.
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=1 ttl=47 time=195 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=2 ttl=47 time=164 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=3 ttl=47 time=188 ms
^C
--- www.wshifen.com ping statistics ---
4 packets transmitted, 3 received, 25% packet loss, time 3004ms
rtt min/avg/max/mdev = 164.471/182.364/194.691/12.950 ms

```

**デスクトップイメージのテスト方法**

1. ネットワーク設定アイコンをクリックします [ネットワークの選択] デスクトップの右上にあります。 Wi-Fiをテストするときは、ネットワークケーブルに接続しないでください。
2. Wi-Fi に接続した後、ブラウザを開いてインターネットにアクセスできるかどうかを確認できます。

![wifi-desktop-sig6](/img/general-tutorial/wifi-desktop-sig6.jpg)

<div className="armsom-image-caption">wifi-デスクトップ-sig6</div>


**ネットワーク設定**
<div class="cards">
<a href="./getting-start/startup/#43-login-method" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🎾</i>
        </div>
        <div class="content">
            <h2>ログイン方法</h2>
            <p>シリアルポートアクセス、SSHアクセス</p>
        </div>
    </div>
</a>
<a href="./getting-start/startup-network#56-static-network-configuration" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🌐</i>
        </div>
        <div class="content">
            <h2>静的IPアドレスを設定する</h2>
        </div>
    </div>
</a>
<a href="./getting-start/startup-network#57-create-wifi-hotspot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>Wi-Fiホットスポット</h2>
        </div>
    </div>
</a>
</div>


#### 3.4BT {#34-bt}
1. Bluetooth 機能を使用する前に、まず Bluetooth デバイス ノードが存在するかどうかを確認してください。 
Bluetooth が適切に初期化されていることを確認してください。
```bash
armsom@armsom:~$ hciconfig -a
hci0:   Type: Primary  Bus: UART
        BD Address: 67:B8:13:D7:E7:A4  ACL MTU: 1021:9  SCO MTU: 255:4
        UP RUNNING
        RX bytes:895 acl:0 sco:0 events:68 errors:0
        TX bytes:4499 acl:0 sco:0 commands:68 errors:0
        Features: 0xbf 0x2e 0x4d 0xfe 0xd8 0x3f 0x7b 0x87
        Packet type: DM1 DM3 DM5 DH1 DH3 DH5 HV1 HV3
        Link policy: RSWITCH SNIFF
        Link mode: SLAVE ACCEPT
        Name: 'localhost'
        Class: 0x3c0000
        Service Classes: Rendering, Capturing, Object Transfer, Audio
        Device Class: Miscellaneous,
        HCI Version:  (0xd)  Revision: 0xb
        LMP Version:  (0xd)  Subversion: 0xb
        Manufacturer: not assigned (2875)
```

2. 次に、bluetoothctl を使用して Bluetooth に接続します。

<details className="armsom-long-code"><summary>完全なコード/コマンドと出力を展開します (完全なオリジナル)</summary>

```bash
armsom@armsom:~$ bluetoothctl
Agent registered
1. Enable Bluetooth controller
[bluetooth]# power on    
Changing power on succeeded
2. Set the controller to be discoverable
[bluetooth]# discoverable on
Changing discoverable on succeeded
[CHG] Controller 67:B8:13:D7:E7:A4 Discoverable: yes
3. Set the controller to pairable
[bluetooth]# pairable on
Changing pairable on succeeded
4. Turn on Bluetooth device scanning
[bluetooth]# scan on
Discovery started
[CHG] Controller 67:B8:13:D7:E7:A4 Discovering: yes
[NEW] Device 46:A8:19:66:89:E0 xxxx
[NEW] Device 7D:E3:17:23:A6:6E xxxx
[NEW] Device 24:2A:EA:61:0F:28 Donleon  #Jot down the MAC address of the device you want to connect
5. Turn off scanning
[bluetooth]# scan off
Discovery stopped
[CHG] Device 24:2A:EA:61:0F:28 RSSI is nil
[CHG] Controller 67:B8:13:D7:E7:A4 Discovering: no
6. Set this device as a trusted device
[bluetooth]# trust 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Trusted: yes  
Changing 24:2A:EA:61:0F:28 trust succeeded
7. Pair with the device via MAC address
[bluetooth]# pair 24:2A:EA:61:0F:28
Attempting to pair with 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Connected: yes
Request confirmation
[agent] Confirm passkey 227858 (yes/no): yes     #Enter 'yes' here, and you also need to confirm the pairing on your phone
[CHG] Device 24:2A:EA:61:0F:28 ServicesResolved: yes
[CHG] Device 24:2A:EA:61:0F:28 Paired: yes
Pairing successful    #When it shows that the pairing is successful here, we can exit (might need to wait a bit)
8. Exit
[Donleon]# exit
```

</details>

![sige-bt-pair](/img/general-tutorial/sige-bt-pairen.png)

<div className="armsom-image-caption">sige-bt-ペア</div>


3. 接続する必要がある Bluetooth デバイスが電話の場合は、オーディオ サービスをダウンロードして有効にする必要があります。 （接続するBluetooth機器がヘッドセット/Bluetoothスピーカーの場合は、以下の手順は必要ありません。）

インデックスを更新する前に、システム クロックとリポジトリを確認してください。 [APTパッケージのソースリストを更新する](/ja/getting-start/apt-update#fresh-image-apt).

```bash
armsom@armsom:~$ sudo apt update
armsom@armsom:~$ sudo apt -y install pulseaudio-module-bluetooth
armsom@armsom:~$ pulseaudio --start --system=false --realtime=false --log-target=journal
```

4. 次に、Bluetooth 接続を開始できます。
```bash
armsom@armsom:~$ bluetoothctl #Re-enter bluetoothctl
Agent registered
1. View connected devices
[bluetooth]# paired-devices
Device 24:2A:EA:61:0F:28 Donleon
2. Connect Bluetooth device
[bluetooth]# connect 24:2A:EA:61:0F:28
Attempting to connect to 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Connected: yes
Connection successful
[CHG] Device 24:2A:EA:61:0F:28 ServicesResolved: yes  #Just show that the connection is successful here
3. Remove Bluetooth device
[bluetooth]# remove 24:2A:EA:61:0F:28
[DEL] Device 24:2A:EA:61:0F:28 Donleon
Device has been removed

```
接続時に次のエラーが発生した場合は、電話機で「localhost」という名前のデバイスにアクティブに接続してみてください。

![sige-bt-error](/img/general-tutorial/sige-bt-error.png)

<div className="armsom-image-caption">sige-bt-エラー</div>


接続が成功すると、電話機に接続済みと表示されます。          
![sige-bt-connect](/img/general-tutorial/sige-bt-connecten.png)

<div className="armsom-image-caption">sige-bt-connect</div>


#### 3.5 HDMI {#35-hdmi}

| モデル |Sige7 | Sige6 | Sige5  | Sige3 | Sige1 |
| ----- |  ----- | ------ | ------ |----- | ----- |
| 解像度  | 8Kp60 |4Kp60| 4Kp120 |4Kp60|4Kp60|

1. HDMIケーブルを使用してArmSoM-SigeとHDMIモニターを接続します
2. Linux システムを起動した後、HDMI モニターが画像を出力する場合、HDMI ポートが正常に動作していることを意味します。

:::tip

多くのラップトップには HDMI ポートがありますが、その HDMI ポートは通常出力機能のみを提供し、HDMI の機能は備えていないため、ラップトップの画面に他のデバイスの HDMI 出力を表示できないことに注意してください。開発ボードの HDMI ポートをラップトップの HDMI ポートに接続する場合は、まずラップトップが HDMI IN 機能をサポートしていることを確認してください。 HDMI が表示されない場合は、まず使用しているシステムがデスクトップ バージョンであるかどうかを確認してください。サーバー版の場合は端末のみが表示されます

:::

##### HDMIからVGAディスプレイテスト {#hdmi-to-vga-display-test}
1. 以下の付属品を準備する必要があります
- HDMI→VGAコンバータ
- VGAインターフェースモニターをサポートするVGAケーブル

2. HDMIからVGAディスプレイのテストは次のとおりです

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip

HDMI を VGA ディスプレイに使用する場合、ArmSoM-Sige 製品および Linux システムは設定を必要としません。開発ボードのHDMI ポートは正常に表示できます。したがって、テストで問題が見つかった場合は、HDMI - VGA コンバーター、VGA ケーブル、モニターに問題がないか確認してください。

:::

#### 3.6 USB {#36-usb}

|  モデル  |Sige6 |
| ----- |  ----- | 
| USB   | 1* Type-C 3.0、1x USB3.0、3x USB2.0 |

:::info
情報
USB ポートを使用すると、USB ハブを接続して、USB ポートの数を拡張できます。

:::

##### テスト用に USB マウスまたはキーボードを接続します {#connect-a-usb-mouse-or-keyboard-for-testing}
1. USB インターフェースを備えたキーボードを ArmSoM-Sige 製品の USB ポートに挿入します。
2. ArmSoM-Sige 製品をHDMI モニターに接続します
3. マウスまたはキーボードが正常に動作する場合、オペレーティング システムは、USB ポートが正常に動作していることを意味します (マウスはデスクトップ システムでのみ使用できます)。

:::tip

注: マウスまたはキーボードを接続する場合、USB 2.0 ポートのみが許可されます。 USB 3.0 ポートは許可されません

:::

##### USB ストレージデバイスを接続してテストする {#testing-by-connecting-usb-storage-devices}
1. まず、USB ドライブまたは USB 外付けハードドライブを ArmSoM-Sige 製品の USB ポートに挿入します。
2. 次のコマンドを実行して sdX の出力が表示されたら、USB ドライブが正常に認識されたことを意味します。
```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0   30720000 sda
   8        1   30718976 sda1
```
3. mount コマンドを使用して、USB ドライブを /mnt にマウントすると、USB ドライブ上のファイルを表示できます。

```bash
armsom@armsom:~$ sudo mount /dev/sda1 /test/
mount: /test: /dev/sda1 already mounted on /test.
```

4. マウント後、df -h コマンドを使用して、USB ドライブの容量使用状況とマウント ポイントを確認できます。

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda1        30G   64K   30G   1% /mnt
```

#### 3.7 M.2 キー M {#37-m2-key-m}

ArmSoM-Sige6 は M.2 キー M コネクタを提供します。

- 製品の背面には、M.2 Key M コネクタが付いています。ボードには標準の M.2 2280 取り付け穴があり、M.2 2280 NVMe SSD の展開が可能です。  
  **<font color='red'>注: この M.2 インターフェイスは、M.2 SATA SSD をサポートしません。</font>**

lsblk を使用してハード ドライブ デバイスを確認できます。以下の情報では、nvme0n1 が NVMe ディスクです。
```bash
armsom@armsom:~$ lsblk
NAME        MAJ:MIN RM  SIZE RO TYPE MOUNTPOINT
mtdblock0    31:0    0   16M  0 disk
mmcblk1     179:0    0 29.1G  0 disk
├─mmcblk1p1 179:1    0   32M  0 part
├─mmcblk1p2 179:2    0   16M  0 part
├─mmcblk1p3 179:3    0   96M  0 part
├─mmcblk1p4 179:4    0  7.3G  0 part /
├─mmcblk1p5 179:5    0   16M  0 part
└─mmcblk1p6 179:6    0 21.7G  0 part
nvme0n1     259:0    0 13.4G  0 disk
```
NVMe ディスクを空のディレクトリにマウントしてみます。
```bash
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ sudo mount /dev/nvme0n1 temp
```
マウントが機能しない場合は、NVMe ドライブが完全に空 (パーティション テーブルなし) で、ファイル システムがないことが原因である可能性があります。次のコマンドを実行してドライブを ext4 ファイル システムにフォーマットし、再度マウントしてみることができます。

```bash
armsom@armsom:~$ sudo mkfs.ext4 /dev/nvme0n1
```

#### 3.8 オーディオ {#38-audio}

システムのサウンドカードを確認してください。

```bash
armsom@armsom:~$ aplay -l
**** List of PLAYBACK Hardware Devices ****
card 0: allwinnerac101b [allwinner-ac101b], device 0: sunxi-snd-plat-i2s-ac101b-codec sunxi-ac101b.7-003e-0 []
  Subdevices: 1/1
  Subdevice #0: subdevice #0
card 1: allwinnerhdmi [allwinner-hdmi], device 0: sunxi-snd-plat-i2s-sunxi-snd-codec-hdmi soc@3000000:hdmi_codec- []
  Subdevices: 1/1
  Subdevice #0: subdevice #0
```
:::tip

デフォルトでは、オンボードマイク録音が有効になり、ヘッドフォンマイクはオフになり、オンボードスピーカーとイヤホンの両方がオンになります。

:::

オンボードマイクを使用して録音し、次のコマンドを実行します

```bash
armsom@armsom:~$ arecord -D hw:0,0 -f S16_LE -r 44100 -c 2 -d 10 /tmp/test_mic1.wav
```

ヘッドフォン マイクを使用して録音する場合は、まずオンボード マイクをオフにしてから、ヘッドフォン マイクをオンにしてコマンドに従います。
```bash
armsom@armsom:~$ amixer -c 0 cset name='MIC1 Switch' off  //The onboard microphone is mic1
armsom@armsom:~$ amixer -c 0 cset name='MIC4 Switch' on  //The headset microphone is mic4
```
ヘッドセットのマイクをオンにした後、テストのために次のコマンドを実行できます (上記の録音コマンドと同じ)。
```bash
armsom@armsom:~$ arecord -D hw:0,0 -f S16_LE -r 44100 -c 2 -d 10 /tmp/test_mic2.wav
```
オーディオファイルを再生する

```bash
armsom@armsom:~$ aplay -D hw:0,0 /tmp/test_mic1.wav (Playing the audio recorded with the headphones is replaced with test_mic2.wav)
```

#### 3.9 ファン {#39-fan}

Sige 製品には 5V ファンが装備され、0.8mm コネクタが使用されます

echo コマンドを使用してファン速度を設定します。PWM 制御範囲は通常、0 ～255 (0 = 停止、255 = フルスピード) です。
- 温度制御機能が付いているので、ファンをオンにすると、一定の温度に達すると自動的に運転を停止します。したがって、次のテスト中は、最初に温度制御をオフにして、次のコマンドを実行できます。

```bash
armsom@armsom:~$ cat /sys/class/thermal/thermal_zone0/mode
enabled
armsom@armsom:~$ cat /sys/class/thermal/thermal_zone1/mode
enabled
armsom@armsom:~$ echo disabled | sudo tee /sys/class/thermal/thermal_zone0/mode > /dev/null
armsom@armsom:~$ echo disabled | sudo tee /sys/class/thermal/thermal_zone1/mode > /dev/null
```

- オフにした後、次の手順に従ってファン速度を調整できます。
```bash
// Check current speed 
armsom@armsom:~$ cat /sys/class/hwmon/hwmon0/pwm1

//Set the fan to full speed
armsom@armsom:~$ echo 255 | sudo tee /sys/class/hwmon/hwmon0/pwm1 > /dev/null

//Turn off the fan
armsom@armsom:~$ echo 0 | sudo tee /sys/class/hwmon/hwmon0/pwm1 > /dev/null

```

#### 3.10 40 PIN {#310-40-pin}

Sige6 は、市場のほとんどのセンサー アプリケーションと互換性のある 40 ピン GPIO ソケットを提供します。

##### 配線アームビアン方式 {#wiring-armbian-method}

WiringOP コードを開発ボードにダウンロードする [配線アームビアン](https://github.com/ArmSoM/wiring-armbian)

- WiringOP コードをダウンロードしたら、まずコンパイルしてインストールし、次に次のコマンドを実行します。
```bash
armsom@armsom:~$ cd wiring-armbian/
armsom@armsom:~$ sudo ./build clean
armsom@armsom:~$ sudo ./build
```

- コンパイル後の test GPIO readall コマンドの出力は次のようになります。
```bash
 armsom@armsom:~$ sudo gpio readall
 +------+-----+--------+--------+---+   ARMSOM-SIGE6   +---+--------+--------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 |      |     |     3.3V |        |   |  1 || 2  |   |        | 5V       |     |      |
 |  313 |   0 |    SDA.4 |    OFF | 0 |  3 || 4  |   |        | 5V       |     |      |
 |  312 |   1 |    SCL.4 |    OFF | 0 |  5 || 6  |   |        | GND      |     |      |
 |  356 |   2 |   PWM0-2 |    OFF | 0 |  7 || 8  | 0 | OFF    | TXD.1    | 3   | 354  |
 |      |     |      GND |        |   |  9 || 10 | 0 | OFF    | RXD.1    | 4   | 355  |
 |  357 |   5 |   PWM0-3 |    OFF | 0 | 11 || 12 | 0 | OFF    | PK0      | 6   | 320  |
 |  358 |   7 |   PWM0-4 |    OFF | 0 | 13 || 14 |   |        | GND      |     |      |
 |  359 |   8 |   PWM0-5 |    OFF | 0 | 15 || 16 | 0 | ALT7   | TXD.2    | 9   | 32   |
 |      |     |     3.3V |        |   | 17 || 18 | 0 | ALT7   | TXD.2    | 10  | 33   |
 |  108 |  11 |   MOSI.1 |    OFF | 0 | 19 || 20 |   |        | GND      |     |      |
 |  109 |  12 |   MISO.1 |    OFF | 0 | 21 || 22 | 0 | OFF    | PK6      | 13  | 326  |
 |  107 |  14 |   SCLK.1 |    OFF | 0 | 23 || 24 | 0 | OFF    | PD10     | 15  | 106  |
 |      |     |      GND |        |   | 25 || 26 | 0 | OFF    | PD15     | 16  | 111  |
 |  315 |  17 |    SDA.5 |    OFF | 0 | 27 || 28 | 0 | OFF    | SCL.5    | 18  | 314  |
 |  362 |  19 |   PWM0-8 |    OFF | 0 | 29 || 30 |   |        | GND      |     |      |
 |  321 |  20 |      PK1 |    OFF | 0 | 31 || 32 | 0 | OFF    | PWM0-7   | 21  | 361  |
 |  360 |  22 |   PWM0-6 |    OFF | 0 | 33 || 34 |   |        | GND      |     |      |
 |  322 |  23 |      PK2 |    OFF | 0 | 35 || 36 | 0 | OFF    | PD14     | 24  | 110  |
 |  325 |  25 |      PK5 |    OFF | 0 | 37 || 38 | 0 | OFF    | PK4      | 26  | 324  |
 |      |     |      GND |        |   | 39 || 40 | 0 | OFF    | Pk3      | 27  | 323  |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+--------+--------+---+  ARMSOM-SIGE6  +---+-------+---------+-----+------+
```

- GPIO ポートを出力モードとして設定します。ここで 3 番目のパラメーターには、ピン入力に対応する WPI インデックスが必要です

```bash
armsom@armsom:~$ sudo gpio mode 1 out
```

- GPIOポート出力をハイレベルに設定します。設定後、マルチメータを使用してピンの電圧を測定できます。 3.3Vであれば、高レベル設定が成功したことを意味します

```bash
armsom@armsom:~$ sudo gpio write 1 1
```

- GPIO ポートの出力を Low に設定します。設定後、マルチメータを使用してピンの電圧を測定できます。 0V であれば、低レベルが正常に設定されたことを意味します
```bash
armsom@armsom:~$ sudo gpio write 1 0
```

- 対応するピンの現在のレベルステータスを読み取ることもできます
```bash
armsom@armsom:~$ sudo gpio read 1
0
```

- 他のピン設定も同様です。 wPi のシリアル番号をピンのシリアル番号と一致するように変更するだけです

#### 3.11 RGB LED {#311-rgb-led}

Sige6 には、ユーザー ライト (赤色のライト) と電源インジケーター (緑色のライト) が備えられています。

- ユーザーの赤いライト 
  デフォルトでは、これはハートビート ランプであり、ユーザーが制御できます。

- 電源インジケーターは緑色です
  デフォルトでは、常時オン モードはシステムが正常に動作していることを意味します。

ユーザーはコマンド経由で制御できます

```bash
armsom@armsom:~$ echo 0 | sudo tee /sys/class/leds/armsom:red:user/brightness > /dev/null  # (Close)
armsom@armsom:~$ echo 1 | sudo tee /sys/class/leds/armsom:red:user/brightness > /dev/null  # (Light up)
armsom@armsom:~$ echo heartbeat | sudo tee /sys/class/leds/armsom:red:user/trigger > /dev/null  # (heartbeat light)
```

#### 3.12 RTC {#312-rtc}

- Sige には RTC IC LK8563S が搭載されています。
- まず、2 ピン ヘッダーを使用して RTC バッテリーを挿入し、RTC IC に電力を供給します。
- RTC バッテリーを RTC コネクタに保持し、RTC LK8563S デバイスが作成されたことを確認する必要があることに注意してください。

```bash
armsom@armsom:~$ sudo dmesg | grep rtc
[    3.247864] axp8191-rtcldo: supplied by regulator-dummy
[    9.306125] [drm] sunxi_de_bind crtc init for de 0 ok
[    9.306154] [drm] sunxi_de_bind crtc init for de 1 ok
[    9.972865] [drm] [SUNXI-CRTC]sunxi_crtc_atomic_enable
[   15.562369] rtc-hym8563 14-0051: no valid clock/calendar values available
[   15.592873] rtc-hym8563 14-0051: registered as rtc0
[   15.623103] rtc-hym8563 14-0051: no valid clock/calendar values available
[   15.642351] rtc-hym8563 14-0051: hctosys: unable to read the hardware clock
[   27.269249] [drm] [SUNXI-CRTC]sunxi_crtc_atomic_disable
[   27.298550] [drm] [SUNXI-CRTC]sunxi_crtc_atomic_enable
[   27.778616] [drm] [SUNXI-CRTC]sunxi_crtc_atomic_enable
[   28.317457] [drm] [SUNXI-CRTC]sunxi_crtc_atomic_disable
[  266.074667] rtc-hym8563 14-0051: no valid clock/calendar values available
[  347.201648] [drm] [SUNXI-CRTC]sunxi_crtc_atomic_disable
```

- rtc0 を見つけて、次のコマンドを使用してシステム時刻を設定し、rtc0 に同期します。

```bash
//Read the current time from the RTC chip; the first time you read it, there’s no clock
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
[  164.582991][ T2179] rtc-hym8563 14-0051: no valid clock/calendar values available
hwclock: ioctl(RTC_RD_TIME) to /dev/rtc0 to read the time failed: Invalid argument

//Check the system's current time
armsom@armsom:~$ date
Thu Jun 26 01:00:52 UTC 2025

//Set system time
armsom@armsom:~$ sudo date -s "2026-06-16 10:30:00"
Tue Jun 16 10:30:00 UTC 2026

//Write the system's current time to the RTC
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0

//Then read the current time from the RTC chip
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-06-16 10:31:02.465724+00:00
```

- RTC バッテリーをオフにし、10 分以上待ってから、RTC バッテリーを挿入し、Sige6 を起動して RTC 時間を確認します。

```bash
//Because the RTC lost power and its data, using the hwclock command can't read the clock.
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
[  164.582991][ T2179] rtc-hym8563 14-0051: no valid clock/calendar values available
hwclock: ioctl(RTC_RD_TIME) to /dev/rtc0 to read the time failed: Invalid argument

//After resyncing the RTC with the system time, check the RTC clock again.
armsom@armsom:~$ date  //Check the current system clock
Thu Jun 26 00:52:28 UTC 2025
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0  # Write
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0  # Read the RTC clock
2025-06-26 00:52:45.272526+00:00
```

#### 3.13 MIPI-CSI {#313-mipi-csi}
MIPI-CSI インターフェイスは 0v13850 をサポートします [カメラモジュール1](./armsom-camera-module1) および imx219 カメラ
- 図に示すように、カメラモジュール 1 を開発ボードの背面にある MIPI-CSI1 インターフェイスに接続します。

![armsom-sige6-mipi1](/img/lm/armsom-sige6-mipi1.jpg)

<div className="armsom-image-caption">armsom-sige6-mipi1</div>


- 図に示すように、IMX219 カメラを開発ボードの前面にある MIPI-CSI0 インターフェイスに接続します。

![armsom-sige6-mipi0](/img/lm/armsom-sige6-mipi0.jpg)

<div className="armsom-image-caption">armsom-sige6-mipi0</div>


##### 3.13.1 ArmSoM カメラモジュール 1 の使用 {#3131-using-the-armsom-camera-module1}

テストファイル csi_test_mplane をダウンロードできます `Cloud drive path:ArmSoM-Sige6 → software → Camera testing program` そしてそれを開発ボードにプッシュして実行します。

```bash
armsom@armsom:~$ chmod +x csi_test_mplane
armsom@armsom:~$ ./csi_test_mplane 8 0 2112 1568 ./ 5 5
open /dev/video8 fd = 3
resolution got from sensor = 2112*1568 num_planes = 1
VIDIOC_STREAMON ok
file length = 6623232 0 0
file start = 0x7fb7f1f000 (nil) (nil)
file length = 6623232 0 0
file start = 0x7fb78ce000 (nil) (nil)
file length = 6623232 0 0
file start = 0x7fb727d000 (nil) (nil)
file length = 6623232 0 0
file start = 0x7fb6c2c000 (nil) (nil)
VIDIOC_STREAMOFF ok
mode 5 test done at the 0 time!!
time cost 0.339447(s)
```
上記のコマンドを実行すると、いくつかの fb8_y5_2112_1568_*.bin ファイルが現在のディレクトリに生成されています。以下の図に示すように、7yuv ソフトウェアを使用して RAW 画像を表示し、対応するパラメータを選択できます。

![armsom-w3-imx415-camera](/img/lm/armsom-sige6-ov13850-camera.png)

<div className="armsom-image-caption">armsom-w3-imx415-カメラ</div>

<figure className="armsom-doc-figure">

![armsom-camera-module-1](/img/general-tutorial/armsom-camera-module-1.webp)

<figcaption>armsom-camera-module-1</figcaption>
</figure>

##### 3.13.2 IMX219 カメラの使用 {#3132--using-the-imx219-camera}

[Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) または [ArmSoM Camera Module 2](./armsom-camera-module2) を使用できます。どちらのモジュールも Sony IMX219 センサーを搭載しています。

テスト方法は上記と同じで、次のコマンドを使用します。
```bash
armsom@armsom:~$ ./csi_test_mplane 0 0 1920 1080 ./ 5 5
```
上記のテストが完了したら、カメラ ノードを確認できます。

<details className="armsom-long-code"><summary>完全なコード/コマンドと出力を展開します (完全なオリジナル)</summary>

```bash
armsom@armsom:~$ sudo cat /sys/kernel/debug/mpp/vi
*****************************************************
VIN hardware feature list:
mcsi 3, ncsi 2, parser 3, isp 1, vipp 4, dma 6
CSI_VERSION: CSI300_500, ISP_VERSION: ISP602_100
CSI_CLK: 324000000, ISP_CLK: 324000000
*****************************************************
vi0:
imx219 => mipi2 => csi2 => isp0 => vipp0
input => hoff: 0, voff: 0, w: 1920, h: 1080, fmt: RGGB10
output => width: 1920, height: 1080, fmt: RAW10
interface: MIPI, isp_mode: NORMAL, hflip: 0, vflip: 0
prs_in => x: 1920, y: 1080, hb: 2738, hs: 3407
bkuf => cnt: 5 size: 4177920 rest: 5, work_mode: online
frame => cnt: 21, lost_cnt: 0, error_cnt: 0
internal => avg: 33(ms), max: 33(ms), min: 33(ms)
CSI Bandwidth: 0
*****************************************************
vi8:
ov13850_mipi => mipi1 => csi1 => isp0 => vipp8
input => hoff: 0, voff: 0, w: 2112, h: 1568, fmt: BGGR10
output => width: 2112, height: 1568, fmt: RAW10
interface: MIPI, isp_mode: NORMAL, hflip: 0, vflip: 0
prs_in => x: 2112, y: 1568, hb: 3811, hs: 2667
bkuf => cnt: 5 size: 6623232 rest: 4, work_mode: online
frame => cnt: 6, lost_cnt: 0, error_cnt: 0
internal => avg: 33(ms), max: 33(ms), min: 33(ms)
CSI Bandwidth: 0
*****************************************************
```

</details>


#### 3.14 MIPI DSI {#314-mipi-dsi}

Sige6 の J15 は 1 つの 4 レーン DSI0 リンクを公開します。 A733 データシート V1.01 では、DSC なしで最大 1920×1200@60fps、DSC ありで2000×1200@120fps まで指定されています (DSC 1.1 は DSI0 でのみサポートされます)。利用可能なモードは、パネル、ドライバー、タイミング構成によって異なります。 HDMI 4K@60Hz 仕様はこのコネクタには適用されません。

1. 下の図に示すようにリボン ケーブルを接続します。

![Sige6 connected to a 10-inch display](/img/general-tutorial/display-10-hd-sige6.png)

<div className="armsom-image-caption">Sige6 は 10 インチディスプレイに接続されています</div>


2. デフォルトでは、システムはMIPI-DSI 画面をオフにします。これをオンにするには、SDK に移動して、デバイス ツリー内の対応するノードを開く必要があります。

#### 3.15 CPU/GPU/NPU/DDR {#315-cpugpunpuddr}

ArmSoM～Sige6のCPU、GPU、NPU、DDR、周波数固定、パフォーマンスモードの設定方法は以下の通りです。

##### 固定周波数 {#fixed-frequency}
###### CPU周波数を変更する {#change-cpu-frequency}
ArmSoM ～ Sige6 CPU は、6 A55 + 2 A76 CPU で構成され、個別に管理される3 グループに分割されます。ノードは次のとおりです。

```bash
armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy0:(Corresponding to 6 A55: CPU0-5)
affected_cpus                  scaling_cur_freq
cpuinfo_cur_freq               scaling_driver
cpuinfo_max_freq               scaling_governor
cpuinfo_min_freq               scaling_max_freq
cpuinfo_transition_latency     scaling_min_freq
related_cpus                   scaling_setspeed
scaling_available_frequencies  stats
scaling_available_governors

armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy6:(Corresponding to 2 A76: CPU6-7)
affected_cpus                  scaling_cur_freq
cpuinfo_cur_freq               scaling_driver
cpuinfo_max_freq               scaling_governor
cpuinfo_min_freq               scaling_max_freq
cpuinfo_transition_latency     scaling_min_freq
related_cpus                   scaling_setspeed
scaling_available_frequencies  stats
scaling_available_governors


armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_frequencies //Get the current CPU-supported frequency points
416000 780000 1014000 1196000 1404000 1508000 1612000 1716000 1794000 1898000 1950000 2002000 
armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_governors // Get the CPU running mode
conservative ondemand userspace powersave performance schedutil 
```

デフォルトは自動周波数モードです: schedutil (復元したい場合は、このモードに設定するだけです)

###### 手動周波数を設定する {#set-manual-frequency}
```bash
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq
416000   //Check current frequency
armsom@armsom:~$ echo userspace | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 1612000 | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_setspeed > /dev/null  # Set the frequency to 1612000
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq  # Check if it's set up successfully
1612000
#
```
他の 2 つの CPU セットも同様の方法でセットアップされ、対応するノードを動作させるだけです。

###### GPU周波数を変更する {#change-gpu-frequency}
###### GPUノードパス {#gpu-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/1800000.gpu
available_frequencies  max_freq               subsystem
available_governors    min_freq               target_freq
cur_freq               name                   timer
device                 polling_interval       trans_stat
governor               power                  uevent
armsom@armsom:~$ cat /sys/class/devfreq/1800000.gpu/available_frequencies // Get GPU-supported frequency bands
400000000 600000000 800000000 1008000000  
armsom@armsom:~$ cat /sys/class/devfreq/1800000.gpu/available_governors // Get the GPU running mode
sunxi_actmon userspace performance simple_ondemand
```
デフォルトは自動周波数変換モードです: simple_ondemand (復元するには、このモードに設定するだけです)。

###### 手動周波数を設定する {#set-manual-frequency-1}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/1800000.gpu/cur_freq //Check current frequency
400000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/1800000.gpu/governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 600000000 | sudo tee /sys/class/devfreq/1800000.gpu/userspace/set_freq > /dev/null  # Set the frequency to 600,000,000
armsom@armsom:~$ cat /sys/class/devfreq/1800000.gpu/cur_freq  // Check if it's set up successfully
600000000
```
  **<font color='red'>注: GPU 周波数を設定するときは、タッチスクリーンをクリックまたはスライドし続ける必要があります (GPU を更新するため)。</font>**

###### DDR周波数の変更 {#change-ddr-frequency}
###### DDRノードパス {#ddr-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/a020000.dmcfreq/
available_frequencies  max_freq               target_freq
available_governors    min_freq               trans_stat
cur_freq               name                   uevent
device                 power
governor               subsystem
armsom@armsom:~$ cat /sys/class/devfreq/a020000.dmcfreq/available_frequencies // Get DDR-supported frequency points
400000000 800000000 1200000000 2400000000
armsom@armsom:~$ cat /sys/class/devfreq/a020000.dmcfreq/available_governors // Get the DDR operating mode
sunxi_actmon userspace performance simple_ondemand
```
デフォルトは自動周波数モードです: パフォーマンス (復元したい場合は、このモードに設定するだけです)

###### 手動周波数を設定する  {#set-manual-frequency-2}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/a020000.dmcfreq/cur_freq // Check current frequency
2400000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/a020000.dmcfreq/governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 1200000000 | sudo tee /sys/class/devfreq/a020000.dmcfreq/userspace/set_freq > /dev/null  # Set the frequency to 1200000000
armsom@armsom:~$ cat /sys/class/devfreq/a020000.dmcfreq/cur_freq   // Check if the setup was successful
1200000000
```

###### NPU 周波数の変更 {#change-npu-frequency}
###### NPUのノードパス {#npus-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/3600000.npu/
available_frequencies  max_freq               target_freq
available_governors    min_freq               trans_stat
cur_freq               name                   uevent
device                 power
governor               subsystem
armsom@armsom:~$ cat /sys/class/devfreq/3600000.npu/available_frequencies     // Get the frequency bands supported by the NPU
492000000 852000000 1008000000
armsom@armsom:~$ cat /sys/class/devfreq/3600000.npu/available_governors // Get the mode in which the NPU is running
sunxi_actmon userspace performance simple_ondemand
```
デフォルトは自動周波数モード: パフォーマンスです (復元したい場合は、このモードに設定するだけです)。

###### 手動周波数を設定する  {#set-manual-frequency-3}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/3600000.npu/cur_freq //Check current NPU frequency
1008000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/3600000.npu/governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ sudo mount -t debugfs none /sys/kernel/debug
armsom@armsom:~$ echo 852000000 | sudo tee /sys/kernel/debug/viplite/clk_freq > /dev/null  # Set the frequency to 852000000
armsom@armsom:~$ cat /sys/class/devfreq/3600000.npu/cur_freq  // Check if the setup was successful
852000000
armsom@armsom:~$ sudo cat /sys/kernel/debug/rknpu/load  # Check the NPU load
NPU load:  Core0:  0%, Core1:  0%, Core2:  0%,
```

##### パフォーマンスモード {#performance-mode}

```bash
armsom@armsom:~$ echo performance | sudo tee /sys/devices/system/cpu/cpufreq/policy0/scaling_governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/1800000.gpu/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/a020000.dmcfreq/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/3600000.npu/governor > /dev/null
```

<span id="doc-section-6" className="armsom-section-anchor" />

## 製品証明書 {#product-certificate}

### CE / FCC / RoHS {#ce--fcc--rohs}

## 供給明細書 {#supply-statement}

ArmSoM～Sige6は少なくとも2036の1月まで生産されます。

## サンプルを購入する  {#purchase-samples}
ArmSoMオンラインショップ: 
ArmSoM Aliexpressオンラインショップ: 

ArmSoM淘宝網ショップ: https://item.taobao.com/item.htm?id=1091107450553

OEM&ODM、お問い合わせください: sales@armsom.org

## Sige6 について他の人は何と言っていますか? {#what-do-others-say-about-the-sige6}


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

:::danger [熱管理]

効果的な冷却手段がなければ、メインチップの表面温度が 60 度を超える可能性があります。デバイスを取り扱う際は、火傷を防ぐため、SoC や周囲のパワー インダクタとの直接接触を避けてください。過熱につながる局所的な熱の蓄積を防ぐために、動作中は環境が十分に換気されていることを確認してください。また、直射日光の当たる場所に置かないでください。を参照してください。 [ArmSoM アクティブ冷却キットのSige6 バリアント](./sige-active-cooling-kit#sige6) 取り付けポイントの一致、写真、取り付けガイドについては、こちらをご覧ください。

:::
