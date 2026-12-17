---
title: "ArmSoM Sige7S | RK3588S シングルボード コンピュータのドキュメント"
description: "ArmSoM ～ Sige7s は、新世代フラッグシップ オクタコア 64 ビット プロセッサーである Rockchip RK3588s を搭載しています。 I2C、SPI、UART、CAN など、組み込み業界で一般的に使用される通信バスをカバーする、豊富なハードウェア インターフェイスを備えています。マルチメディアの場合、マイクロ HDMI ポートは、60fps で最大 8K のビデオ出力をサポートします。最大 2.4GHz で動作するオクタコア CPU は、サーバーやゲートウェイなどのアプリケーションの日常的なマルチタスクのニーズを処理します。統合された NPU は 6 TOPS のコンピューティング能力を提供し、さまざまなモデル アルゴリズムのパフォーマンスを大幅に向上させます。"
keywords: [armsom, armsom-sige7s, rk3588s maker kit, rockchip, rk3588s product overview]
sidebar_label: "Sige7s"
sidebar_position: 2
slug: /armsom-sige7s
image: /img/sige/sige7s-bananer.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';


import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-sige7s" className="armsom-section-anchor" />

<ProductIntro model="sige7s" title="製品紹介: Sige7s" />

Rockchip RK3588S 8 コアプロセッサ · 6 TOPS NPU · メモリ最大 32 GB

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## 概要 {#overview}

ArmSoM-Sige7s は、Rockchip の最新フラッグシップ RK3588s、オクタコア 64 ビットプロセッサー、最大周波数 2.4GHz、6 TOPS NPU、最大 32GB の RAM を搭載しています。 

![ArmSoM-sige7s](/img/sige/sige7s-bananer.png)

<div className="armsom-image-caption">ArmSoM-sige7s</div>


Sige7s は、ARM PC、エッジ コンピューティング、クラウド サーバー、AI、クラウド コンピューティング、仮想/拡張現実、ブロックチェーン、スマート NVR などのさまざまなアプリケーションに適用されます。
 

SoC は、最大 8K ビデオ デコードと 8K@30fps H.264/H.265 エンコードをサポートします。実際のモードはシステム ソフトウェアによって異なります。

### キーパラメータ {#key-parameter}

- **SoC**: Rockchip RK3588s
- **CPU**: 4x Cortex-A76 @ 2.4GHz + 4x Cortex-A55 @ 1.8GHz、8nm
- **GPU**：ARMマリ-G610 MP4 
- **NPU**: 最大 6 TOPS (INT8)、INT4/INT8/INT16 混合コンピューティングをサポート
- **VPU/コーデック**:
  - **ハードウェアデコード**: 8K@60fps H.265/VP9/AVS2、8K@30fps H.264 AVC/MVC、4K@60fps AV1、1080P@60fps MPEG-2/-1/VC-1/VP8  
  - **ハードウェアエンコード**: 8K@30fps H.265 / H.264
- **RAM**: 2GB/4GB/8GB/16GB/32GB (最大32GB) 64ビット LPDDR4/LPDDR4x
- **ストレージ**: 16GB/32GB/64GB/128GB eMMC モジュール、オンボード 16MB SPI フラッシュ;を見てください [64GB eMMC モジュールガイド](./armsom-emmc-module) インストールおよび購入に関する情報については、
- **WIFI/BT**: IEEE 802.11a/b/g/n/ac/ax WIFI6 および BT5 
- **動作電圧**: 広い入力電圧、5V ～ 23V (±5% 公差)
- **動作温度**: 0°C ~ 80°C  
- **OS**: 
  - **公式**: Debian 12, Ubuntu 22.04
  - **3サードパーティ**: Armbian、Arch Linux、openSUSE
- **PCB**: 12層
- **重量**: 46.6g
- **サイズ**: 92mm × 62mm x 14.6mm

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## ハードウェア {#hardware}

### ハードウェアインターフェース {#hardware-interface}

![ArmSoM-Sige7s front & back](/img/sige/armsom-sige7s-layout.jpg)

<div className="armsom-image-caption">ArmSoM-Sige7s 前 &amp; 後</div>

 
### ハードウェア仕様 {#hardware-spec}
<details>
    <summary>
        Sige7s ハードウェア仕様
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
            <th>SOC</th>
            <th><li>Rockchip RK3588s</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3588s クアッドコア Cortex-A76 @ 2.4GHz + クアッドコア Cortex-A55 @ 1.8GHz、8nm プロセス</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>Mali-G610 MP4 GPU (4x256KB L2 キャッシュ)</li><li>OpenGL ES3.2 / OpenCL2.2 / Vulkan1.1 をサポート</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS @ INT8 (3 NPU コア)</li><li>INT4 / INT8 / INT16 混合演算をサポート</li><li>深層学習フレームワークをサポート: TensorFlow、MXNet、PyTorch、Caffe、Tflite、Onnx NN、Android NN など。</li></th>
        </tr>
         <tr>
            <th>VPU / コーデック</th>
            <th><li>ハードウェアデコード: 8K @ 60fps H.265 / VP9 / AVS2、8K @ 30fps H.264 AVC/MVC、4K @ 60fps AV1、 1080P @ 60fps MPEG-2/-1 / VC-1 / VP8</li><li>ハードウェアエンコーディング: 8K @ 30fps H.265 / H.264</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>HDR および 3DNR を備えた統合 48MP ISP</li></th>
        </tr>
        <tr>
            <th>RAM</th>
            <th><li>2GB / 4GB / 8GB / 16GB / 32GB (32GB までの最大構成) 64 ビット LPDDR4 / LPDDR4x</li></th>
        </tr>
        <tr>
            <th>フラッシュ</th>
            <th><li>16GB / 32GB / 64GB / 128GB eMMC</li><li>MicroSDカードの拡張をサポート</li></th>
        </tr>
        <tr>
            <th>ネットワーキング</th>
            <th><li>Wi-Fi 6 + BT5.0 (AIC8800)</li><li>PoE 機能付きギガビット イーサネット ポート (追加の PoE モジュールが必要)</li></th>
        </tr>
        <tr>
            <th>ビデオ出力</th>
            <th><li>1x DP1.4 (2-レーン)、60fps で最大4K をサポート</li><li>1x HDMI 2.1、60fps で最大 8K をサポート</li><li>1x DSI (2-レーン)、最大1280×800 のディスプレイ解像度をサポート</li></th>
        </tr>
        <tr>
            <th>ビデオ入力</th>
            <th><li>1 × MIPI CSI-2 (2 lanes) · IMX219 · 3280×2464 @ 15 fps</li></th>
        </tr>
        <tr>
            <th>オーディオ</th>
            <th><li>1x HDMI オーディオ出力</li><li>1x HP-OUT (ヘッドフォン) オーディオ出力</li><li>1x USB Type-C 3.0 (DP1.4) オーディオ出力</li></th>
        </tr>
        <tr>
            <th>USB インターフェース</th>
            <th><li>2x USB 3.0 (USB 3.1 Gen1 をサポート) 5Gbps までのデータレート</li><li>2x USB 2.0、高速 (480Mbps)、フルスピード (12Mbps)、および低速 (1.5Mbps) モードをサポート</li></th>
        </tr>
        <tr>
            <th>40-PIN</th>
            <th><li>Raspberry Pi 40 ピンヘッダーと完全な互換性があり、幅広いアクセサリや周辺機器に接続できます。</li><li>UART / SPI / I2C / I2S / PWM / ADC / 5V 電源 / 3.3V 電源をサポート</li></th>
        </tr>
        <tr>
            <th>その他</th>
            <th><li>1x 低電力 RTC チップ (LK8563S) に電力を供給するためのバッテリー入力コネクタ</li><li>2x ステータス LED (通常のシステム動作中に緑色の LED が点灯します)</li></th>
        </tr>
        <tr>
            <th>電源</th>
            <th><li>広範囲の入力電圧: 5V – 23V</li></th>
        </tr>
        <tr>
            <th>ボタン</th>
            <th><li>1x PWRON ボタン (スリープ/ウェイク機能をサポート)</li><li>1x Maskrom ボタン (Maskrom 書き込みモードへの移行をサポート)</li></th>
        </tr>
        <tr>
            <th>OSサポート</th>
            <th><li>公式サポート: Debian 12、Ubuntu 22.04</li><li>サードパーティサポート: Armbian</li></th>
        </tr>
        <tr>
            <th>寸法</th>
            <th><li>85 mm × 56 mm × 17 mm</li></th>
        </tr>
        <tr>
            <th>動作温度</th>
            <th><li>0°C ~ 80°C</li></th>
        </tr>
    </tbody>
</table>
</details>

### RK3588s ブロック図 {#rk3588s-block-diagram}

<details>
    <summary>
        RK3588s ブロック図
    </summary>
    <img
  src="/img/sige/rk3588s.png"
  alt="rk3588s block diagram"
  className="session-details-live-video"/>
</details>

### ハードウェアピンの定義 {#hardware-pin-definitions}

<details id="board-40pin">
    <summary>
        40-PIN ヘッダー
    </summary>
   


![ArmSoM SIGE7S 40Pin](/img/board-pinouts/sige7s-40pin.svg)

[フルサイズのピン配置を開く](/img/board-pinouts/sige7s-40pin.svg)

V1.0 の回路図と照らし合わせて確認。図中の番号は物理的なピンです。 NC は接続されていないことを意味します。 DNP は人口がいないことを意味します。代替機能には、一致するシステム構成が必要です。従来の GPIO 番号は Linux gpiochip ライン オフセットではありません。ピン 7 は GPIO1_B7 です。 PWM3_IR_M3 はピン 12、GPIO1_A7 にあります。

前の表のデバイスノードの例: `/dev/i2c1`, `/dev/i2c6`, `/dev/ttyS2`。名前は OS とデバイス ツリーに依存し、ピンの定義ではありません。

<div className='gpio_style'>

| GPIO 番号 (レガシー) | 機能 | 物理ピン | 物理ピン | 機能 | GPIO 番号 (レガシー) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| — | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V | — |
| 29 | GPIO0_D5 / I2C1_SDA_M2 / SPI3_CS1_M2 / I2S1_SDO3_M1 / CAN2_TX_M1 | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V | — |
| 28 | GPIO0_D4 / I2C1_SCL_M2 / SPI3_CS0_M2 / I2S1_SDO2_M1 / CAN2_RX_M1 / PWM3_IR_M0 / PDM0_SDI2_M1 | <div className='green'>5</div> | <div className='black'>6</div> | GND | — |
| 47 | GPIO1_B7 / SPDIF1_TX_M0 / PWM13_M2 / UART1_RX_M1 / I2C5_SDA_M3 | <div className='green'>7</div> | <div className='green'>8</div> | GPIO0_B5 / UART2_TX_M0 / I2S1_MCLK_M1 / I2C1_SCL_M0 / JTAG_TCK_M2 | 13 |
| — | GND | <div className='black'>9</div> | <div className='green'>10</div> | GPIO0_B6 / UART2_RX_M0 / I2S1_SCLK_M1 / I2C1_SDA_M0 / JTAG_TMS_M2 | 14 |
| 128 | GPIO4_A0 / I2S1_MCLK_M0 / SPI0_MISO_M1 / UART9_RTSN_M1 | <div className='green'>11</div> | <div className='green'>12</div> | GPIO1_A7 / PWM3_IR_M3 / SPI2_CS0_M0 / PDM1_SDI0_M1 | 39 |
| 129 | GPIO4_A1 / I2S1_SCLK_M0 / SPI0_MOSI_M1 / UART9_CTSN_M1 | <div className='green'>13</div> | <div className='black'>14</div> | GND | — |
| 130 | GPIO4_A2 / I2S1_LRCK_M0 / SPI0_CLK_M1 | <div className='green'>15</div> | <div className='green'>16</div> | UART6_TX_M1 / GPIO1_A1 / SPI4_MOSI_M2 / I2C2_SCL_M4 | 33 |
| — | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | GPIO1_A0 / UART6_RX_M1 / SPI4_MISO_M2 / I2C2_SDA_M4 | 32 |
| 42 | GPIO1_B2 / SPI0_MOSI_M2 / UART4_RX_M2 / PDM1_SDI3_M1 | <div className='green'>19</div> | <div className='black'>20</div> | GND | — |
| 41 | GPIO1_B1 / SPI0_MISO_M2 / PDM1_SDI2_M1 | <div className='green'>21</div> | <div className='green'>22</div> | GPIO1_B0 / SPI2_CS1_M0 / PDM1_SDI1_M1 | 40 |
| 43 | GPIO1_B3 / SPI0_CLK_M2 / UART4_TX_M2 / PDM1_CLK1_M1 | <div className='green'>23</div> | <div className='green'>24</div> | GPIO1_B4 / SPI0_CS0_M2 / UART7_RX_M2 / PDM1_CLK0_M1 | 44 |
| — | GND | <div className='black'>25</div> | <div className='green'>26</div> | GPIO1_B5 / SPI0_CS1_M2 / UART7_TX_M2 | 45 |
| 136 | GPIO4_B0 / I2C6_SDA_M3 / I2S1_SDI3_M0 / UART8_TX_M0 / SPI2_CS1_M1 | <div className='green'>27</div> | <div className='green'>28</div> | GPIO4_B1 / I2C6_SCL_M3 / I2S1_SDO0_M0 / UART8_RX_M0 / SPI0_CS1_M1 / SPDIF1_TX_M1 | 137 |
| 131 | GPIO4_A3 / UART0_TX_M2 | <div className='green'>29</div> | <div className='black'>30</div> | GND | — |
| 132 | GPIO4_A4 / UART0_RX_M2 / SPI2_MISO_M1 / I2C3_SCL_M2 | <div className='green'>31</div> | <div className='green'>32</div> | GPIO3_B1 / PWM2_M1 / UART2_TX_M2 | 105 |
| 133 | GPIO4_A5 / UART3_TX_M2 / I2S1_SDI0_M0 / SPI2_MOSI_M1 / I2C3_SDA_M2 | <div className='green'>33</div> | <div className='black'>34</div> | GND | — |
| 134 | GPIO4_A6 / UART3_RX_M2 / I2S1_SDI1_M0 / SPI2_CLK_M1 / I2C5_SCL_M2 | <div className='green'>35</div> | <div className='green'>36</div> | GPIO4_B2 / CAN1_RX_M1 / PWM14_M1 / I2S1_SDO1_M0 / UART8_RTSN_M0 / SPI0_CS0_M1 / I2C7_SCL_M3 | 138 |
| 135 | GPIO4_A7 / I2S1_SDI2_M0 / SPI2_CS0_M1 / I2C5_SDA_M2 | <div className='green'>37</div> | <div className='green'>38</div> | GPIO4_B3 / CAN1_TX_M1 / PWM15_IR_M1 / I2S1_SDO2_M0 / UART8_CTSN_M0 / I2C7_SDA_M3 | 139 |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | GPIO3_C3 / PWM15_IR_M0 / UART7_CTSN_M1 / SPI1_CS1_M1 / I2C8_SDA_M4 | 115 |

</div>


#### 代替機能と使用制限 {#alternate-functions-and-usage-limits}

この図と表には、回路図シート 2 および 10 の SoC シンボルからの一般的な UART、SPI、I2C、I2S、PWM、CAN、PDM、SPDIF、および JTAG オプションが含まれており、シートを通じて物理ピンにマッピングされています。 23。 **これらは構成可能な SoC 機能であり、このボードですべてのモードが有効化またはテストされているという主張ではありません。** 端子を共有する機能は同時に動作できません。専用ディスプレイ、カメラ、PCIe、GMAC、および電源管理モードは、この共通インターフェイス図の範囲外です。

| 信号グループ | ヘッダーに露出した物理ピン | 制限事項 |
| --- | --- | --- |
| SPI4_M2 | 16: MOSI; 18: 味噌 | CLK と CS0 はここでは公開されていません。これは完全な SPI4 インターフェイスではありません |
| SPI3_M2 | 5: CS0; 3: CS1 | 完全な SPI3 バスではなく、チップ選択のみ |
| SPI1_M1 | 40: CS1 | 1 つのチップセレクト信号のみ |
| I2C8_M4 | 40: SDA | SCL はここでは公開されません |
| UART9_M1 | 11: RTSN; 13: CTSN | フロー制御のみ。 TX/RX はここでは公開されません |
| UART7_M1 | 40: CTSN | 1 つのフロー制御信号。ピン 24/26 の UART7_M2 とは異なります |
| UART2_M2 | 32: テキサス州 | RX はここでは公開されません。ピン 8/10 の UART2_M0 とは異なります |

ピン 3/5 は U34、ピン 32/40 は U35、ピン 8/10 は U36（RS0102YH8）を経由し、1.8V と 3.3V の間でレベル変換されます。他のモードを選択する前に、レベル変換器の方向、速度、負荷、プルアップ要件を確認してください。デバイスツリー設定と基板上の共有機能も確認してください。I2S/PDM は必要なクロック信号とデータ信号を一式揃えて設定してください。

</details>

<details>
    <summary>
        MIPI CSI
    </summary>
    
0.5mm FPCコネクタ(J10)

| PIN | 名前 |
| :---: | :--- |
| 1 | VCC_CAM(3.3v) |
| 2 | I2C8_SDA_M2 |
| 3 | I2C8_SCL_M2 |
| 4 | CIF_CLKOUT |
| 5 | PWDN_GPIO1_A6 |
| 6 | GND |
| 7 | MIPI_CSI_RX_CLK0P |
| 8 | MIPI_CSI_RX_CLK0N |
| 9 | GND |
| 10 | MIPI_CSI_RX_D1P |
| 11 | MIPI_CSI_RX_D1N |
| 12 | GND |
| 13 | MIPI_CSI_RX_D0P |
| 14 | MIPI_CSI_RX_D0N |
| 15 | GND |
</details>

<details>
    <summary>
        MIPI DSI
    </summary>

0.5mm FPCコネクタ(J11)

| PIN | 名前 |
| :---: | :--- |
| 1 | VCC_MIPI |
| 2 | VCC_MIPI |
| 3 | GND |
| 4 | I2C4_SDA_M3 |
| 5 | I2C4_SCL_M3 |
| 6 | GND |
| 7 | MIPI_DSI_TX1_D0P |
| 8 | MIPI_DSI_TX1_D0N |
| 9 | GND |
| 10 | MIPI_DSI_TX1_CLKP |
| 11 | MIPI_DSI_TX1_CLKN |
| 12 | GND |
| 13 | MIPI_DSI_TX1_D1P |
| 14 | MIPI_DSI_TX1_D1N |
| 15 | GND |
</details>

<details>
    <summary>
        VRTC
    </summary>

0.8mmコネクタ(J18)

|ピン        | 割り当て  | 説明|
 :--------: | :---------: | :--------: | 
|1          | +         | 正極      |
|2          | -         | マイナス極    |
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## リソース {#resources}

### ソースコード {#source-code}

<div class="cards">
<a href="https://github.com/ArmSoM/manifests" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>アームソム-bsp </h2>
            <p>Linux システムの構築</p>
        </div>
    </div>
</a>
<a href="https://github.com/armbian/build" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Armbian </h2>
            <p>Armbian Linux フレームワークを構築する</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/rockchip-kernel" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📗</i>
        </div>
        <div class="content">
            <h2>Sige7s カーネル</h2>
            <p>改善されました Rockchip Linux</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/u-boot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>Sige7s uboot</h2>
            <p>ArmSoM/u-boot</p>
        </div>
    </div>
</a>

<a href="https://github.com/torvalds/linux/blob/master/arch/arm64/boot/dts/rockchip/rk3588-armsom-sige7s.dts" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>Sige7s メインライン Linux</h2>
            <p>トーバルズ・リナックス</p>
        </div>
    </div>
</a>

<a href="/ja/advanced-manual/rknn-llm" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📕</i>
        </div>
        <div class="content">
            <h2>RKNN-LLM</h2>
            <p>AI モデルをRockchip チップに</p>
        </div>
    </div>
</a>
</div>

### クラウドドライブリンク {#cloud-drive-link}
`Google Drive links in general`、ソフトウェア資料とハードウェア資料を含む
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Googleドライブのリンク</span>
</a>

<span id="flash-images" className="armsom-section-anchor" />

### 公式ミラー {#official-mirror}

ArmSoM は、次の公式システム イメージを提供します。共有ドライブ内の一致する製品フォルダーとイメージ バージョンを選択します。 [画像をフラッシュする方法](#2-choose-burning-method)📤

#### ダウンロード {#download}

以下のシステムは、ArmSoM 公式によってテストおよび検証されています。

| ロゴ | 説明 | ダウンロード |
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 Sige7s:** <br/>Debian 12 (本の虫) システム イメージ。共有ドライブ内の一致する製品フォルダーを開きます。利用可能なバージョンとデスクトップのバージョンがそこにリストされています。 | [Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 Sige7s の LTS:** <br/>Ubuntu 22.04 LTS (Jammy Jellyfish) システムのイメージ。共有ドライブの製品フォルダーにある一致するイメージを選択します。 | [Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### サードパーティシステム {#third-party-system}

| ロゴ  | 説明  | ダウンロード|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian Sige7s:** <br/> Armbian は、さまざまなシングルボード コンピューターの可変ユーザー空間構成に基づいて、ユーザーが動作するカーネルですぐに使用できるイメージを作成できるようにするコンピューティング ビルド フレームワークです。通常、Debian または Ubuntu に基づいて、サポートされている一部のシングルボード コンピューター用のさまざまな事前構築済みイメージを提供します。 | [armbian ファームウェアのダウンロード](https://armbian.com/boards?vendor=armsom)     |

### ハードウェアリソース {#hardware-resources}

Sige7s 回路図、DXF、およびその他のハードウェア ファイルを入手します。 `Cloud drive path: ArmSoM-Sige7s → hardware Files`

:::tip
 バージョン変更履歴
V1.1 
* VOL_IC: U27/U7/U6301 部品ピンを変更します。
* USB：U15 を TypeC1 から TypeC0 に変更。 USB3からのCN31。 0 USB2 に変更します。 0;
* 40PIN：UART保護を追加します。 J 2&CN2&CN32 を WF0 に変更します。 8;
* CAM：DEL R6352、CSI _1 I2C3 を I2C4 に変更します。
* WIFI モジュール: AP6275S から AP6275P に変更。

:::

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
| eMMC への書き込み | 装着済みの eMMC モジュール、パソコン、両端が USB-A プラグのデータケーブル。青い USB 3.0 ポートの上段（基板から遠い方）をパソコンに接続し、USB-C から別途給電します。書き込み用のピンを短絡するため、ジャンパーキャップまたはジャンパーワイヤーを1本用意します。 |
| microSD からの起動 | パソコン、カードリーダー、容量 8 GB 以上で Class 10 以上の microSD（TF）カード。 |
| デスクトップで使用 | HDMI または DisplayPort モニターと、対応する HDMI または Mini DisplayPort ケーブル・アダプター、USB キーボード、マウス。 |
| SSH でリモート接続 | 初期設定でホスト名とユーザーアカウントを設定し、ネットワークを構成して SSH を有効にします。有線接続の場合は LAN ケーブルを用意します。 |

**ArmSoM で動作確認した SanDisk 製カード**

Class 10 の 8 GB カード、開発用の 32 GB カード、連続運転用のドライブレコーダー・監視カメラ向け 32 GB カード、Class 10 の 128 GB microSDXC カード（48 MB/s）。

**必要に応じて用意する周辺機器**

- IMX219 カメラモジュール、Waveshare 製 7 インチ DSI 画面（800 × 480）、3.5 mm プラグのマイク付き有線ヘッドセットが使用できます。

#### 電源 {#power-supply}

以下の表は、ArmSoM～Sige7s に電力を供給するために必要な電力仕様を示しています。正しい電力モードを提供する高品質の電源を使用できます。

| モデル | 推奨電源（電圧・電流）  | 電源モード
| ---- | :---: | --- |
| Sige7s | 5V/3A |  USB Type-C |


「POWER IN」というラベルの付いたポートに電源を接続し、正しいポートを使用していることを確認してください。

#### ログインするにはアカウントが必要です {#account-needed-to-log-in}
| ユーザー名 | パスワード
| :----: | :----: |
| root | root | 
| armsom | armsom | 

#### 付属品 {#accessories}

<div class="cards cards--two-column">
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

<a href="./armsom-emmc-module" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/emmc-module.webp')} alt="64GB eMMC" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>64GB eMMC</h2>
        <p>Sige7S 用の着脱式 64 GB eMMC モジュール。</p>
    </div>
</div>
</a>

<a href="#314-mipi-dsi" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/general-tutorial/display-7-hd-sige7s.jpg')} alt="Waveshare 7-inch DSI" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Waveshare 7-inch DSI</h2>
        <p>800 × 480 の DSI ディスプレイの接続と設定。</p>
    </div>
</div>
</a>
</div>

### 2. 書き込み方法の選択 {#2-choose-burning-method}

<FlashOptions model="sige7s" />
ArmSoM-sige7s は、eMMC または SD カードからの起動をサポートしています。以下では、ファームウェアをeMMC または SD カードにフラッシュする 2 つの方法と、SPI フラッシュを消去する方法を紹介します。

<span id="emmc-flashing" className="armsom-section-anchor" />

<span id="flash-emmc" className="armsom-section-anchor" />

#### 2.1 USB 経由で eMMC に書き込む {#21-flash-the-firmware-to-the-emmc}
- Maskrom モードに入るには、ジャンパーキャップまたは両端がメスのデュポンケーブルで Maskrom と GND を短絡します。Loader モードに入るには、同じ方法で Recovery と GND を短絡します。
- USB-A オス–オスのデータケーブルで、**青い USB 3.0 コネクタの上段**（基板から遠い方）とパソコンを接続します。電源は POWER IN と印字された USB-C ポートに接続します。

<div className="sige7s-flash-figure">

[![Sige7S の書き込み時の配線。USB 3.0 の上段ポートをパソコンに接続し、USB-C から給電します。ジャンパーピンは左から Loader（Recovery）、GND、Maskrom です。](/img/sige/sige7s-flashing.webp)](/img/sige/sige7s-flashing.webp)

</div>

                                                                                        
1. 上記のようにすべてを接続したら、まずUSBドライバーをインストールしましょう。 RK Driver Assistant を開き、手順①②③に従います。           

<div className="sige7s-flash-figure">

![armsom-sige7s-usb-driver](/img/general-tutorial/armsom-sige7s-usb-driver_en.png)

<div className="armsom-image-caption">armsom-sige7s-usb-ドライバー</div>

</div>


2. ドライバーをインストールしたら、フラッシュツールRKDevToolを開き、④でどのモードが認識されるかを確認します。 Maskrom モードまたはローダー モードが表示されている場合は、①をクリックしてファームウェアを選択し、次に②をクリックしてアップグレードし、右側の情報バーにファームウェアのアップグレードが完了したことが表示されるまで続行します。                                  

<div className="sige7s-flash-figure">

![armsom-sige7s-rkdevtool](/img/general-tutorial/armsom-sige7s-rkdevtool_en.png)

<div className="armsom-image-caption">armsom-sige7s-rkdevtool</div>

</div>


3. 上の④のマークが「ADBデバイスが見つかりました」と表示され、書き込みモードに切り替えたい場合は、「Rockusbへの切り替えに成功しました」と表示されるまで、写真の③のスイッチをクリックします。しばらく待つと、④MaskromモードまたはLoaderモードとして表示されます。この時点で、手順 2 に戻ってファームウェアをアップグレードできます。             

<div className="sige7s-flash-figure">

![armsom-sige7s-returnmode](/img/general-tutorial/armsom-sige7s-returnmode_en.png)

<div className="armsom-image-caption">armsom-sige7s-returnmode</div>

</div>


<span id="flash-sd" className="armsom-section-anchor" />

#### 2.2 カードリーダーを使って microSD に書き込む {#22-flash-the-firmware-to-the-sd-card}
- SD カードを SD カード リーダーに挿入し、コンピューターに接続して、ダブルクリックして SD_Firmware_Tool.exe を実行し、手順①②③ に従います。                                             

<div className="sige7s-flash-figure">

![armsom-sige7s-sdflash](/img/general-tutorial/armsom-sige7s-sdflash_en.png)

<div className="armsom-image-caption">armsom-sige7s-sdflash</div>

</div>


<span id="flash-erase" className="armsom-section-anchor" />

#### 2.3 SPI フラッシュを消去する {#23-erase-spi-flash}
- 場合によっては、ファームウェアのアップグレードの失敗や異常が発生したり、eMMC または SPI フラッシュに残ったブート データが新しいシステムの起動を妨げたりすることがあります。このような場合、まずフラッシュ データを消去してデバイスを強制的に Maskrom モードにしてから、ファームウェアをリロードしてみてください。次のようにして実行できます。                                         

1. ①書き込みツールRKDevToolを開き、②高度な機能を選択し、③MiniLoaderAll.binファームウェアを選択し、④ダウンロードをクリックして完了するまで待ちます。

<div className="sige7s-flash-figure">

![armsom-sige7s-loadbin](/img/general-tutorial/armsom-sige7s-loadbin_en.png)

<div className="armsom-image-caption">armsom-sige7s-loadbin</div>

</div>


2. ⑤ ストレージデバイスをSPINORとして選択し、⑥ ストレージの切り替えをクリックし、⑦ すべて消去をクリックして、消去が完了するまで待ちます。         

<div className="sige7s-flash-figure">

![armsom-sige7s-eraseflash](/img/general-tutorial/armsom-sige7s-eraseflash_en.png)

<div className="armsom-image-caption">armsom-sige7s-eraseflash</div>

</div>



## インターフェースと性能のテスト {#interface-performance-tests}

### 3。インターフェースの使用法 {#3-interface-usage}

ArmSoM-Sige7s 製品を初めて使用する場合は、以下の内容をよりよく理解できるように、まず製品のハードウェア インターフェイスに慣れてください。

| ハードウェアインターフェース  | [Sige7s](./armsom-sige7s#hardware-interface) |
| --------------- | ----- | 

<span id="debug-uart" className="armsom-section-anchor" />

#### 3.1 シリアルポートのデバッグ {#31-debugging-the-serial-port}

図に示すように、USB-to-TTL シリアル ケーブルをボードの40 ピン ソケットに接続します。

![armsom-sige7s-debug](/img/sige/armsom-sige7s-debug.jpg)

<div className="armsom-image-caption">armsom-sige7s-debug</div>


| Sige7s   | 接続 | シリアルポートモジュール |
| -------- | ----- | ------ |
| **GND(ピン6)** | ---> | GND |
| **TX(ピン8)**  | ---> | RX |
| **RX(10ピン)** | ---> | TX |

:::tip

シリアル通信パラメータ
 - ポートレート: 1500000
 - データビット: 8
 - 停止位置: 1
 - チェックサムビット: なし
 - フロー制御: なし

:::

#### 3.2 イーサネットポート {#32-ethernet-port}

1. まず、イーサネット ケーブルの一端をArmSoM-Sige7s イーサネット ポートに差し込み、もう一方の端をルーターに接続し、ネットワークが適切に動作していることを確認します。
2. システムが起動すると、DHCP 経由で IP アドレスがイーサネット カードに自動的に割り当てられるため、他の設定は必要ありません。
3. Linux システムArmSoM-Sige7s の IP アドレスを確認するコマンドを以下に示します。enP4p65s0 はイーサネット カード デバイスの名前です。

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host noprefixroute
       valid_lft forever preferred_lft forever
2: dummy0: <BROADCAST,NOARP> mtu 1500 qdisc noop state DOWN group default qlen 1000
    link/ether e2:98:22:4b:3e:f1 brd ff:ff:ff:ff:ff:ff
3: enP4p65s0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether 00:55:7b:b5:7d:f7 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.132/24 brd 192.168.1.255 scope global dynamic noprefixroute enP4p65s0
       valid_lft 43178sec preferred_lft 43178sec
    inet6 fd45:d3b4:e549::467/128 scope global dynamic noprefixroute
       valid_lft 43176sec preferred_lft 43176sec
    inet6 fd45:d3b4:e549:0:3ea4:eaca:17e4:ad67/64 scope global dynamic noprefixroute
       valid_lft 5377sec preferred_lft 2677sec
    inet6 fe80::465b:fc4c:ca13:37e4/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
4: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether 0c:cd:d0:e0:96:d3 brd ff:ff:ff:ff:ff:ff
```
ArmSoM～Sige7s 起動後に IP アドレスを確認するには 3 つの方法があります。

- HDMI または DP モニターを接続してシステムにログインし、端末で 'ip a' コマンドを入力して IP アドレスを確認します。
- に接続します [デバッグシリアルポート](#31-debugging-the-serial-port) 端末で 'ip a' コマンドを入力して IP アドレスを確認します
- デバッグ シリアル ポートまたは HDMI モニターがない場合でも、ルーターの管理インターフェイスを通じて ArmSoM ～ Sige7s ネットワーク ポートの IP アドレスを確認できます。ただし、この方法では、ArmSoM-Sige7s の IP アドレスが表示されないことがよくあります。表示されない場合のデバッグ方法は次のとおりです。
    - まず、Linux システムが正常に起動しているか確認してください。 ArmSoM-Sige7s の緑色のライトが点灯している場合は、通常、正常に起動していることを意味します。赤色のライトのみが点灯している場合は、システムが正しく起動していないことを意味します。 
    - ネットワーク ケーブルが正しく接続されているかどうかを確認するか、別のケーブルを試してください。
    - 別のルーターを試してください。ルーターの問題は、ルーターが IP アドレスを適切に割り当てていない、または IP アドレスが割り当てられていてもルーターに表示されないなど、非常に一般的な問題です。
    - 別のルーターがない場合は、HDMI ディスプレイに接続するか、デバッグ シリアル ポートを使用して IP アドレスを確認する必要があります。

:::tip

もう 1 つの注意点は、ArmSoM-Sige7s は DHCP 経由で IP アドレスを自動的に割り当てるため、設定が必要ないことです。

:::


4. ping ツールを使用して、ネットワークが接続されているかどうかを確認します。

ネットワーク接続をテストするコマンドは次のとおりです。ping コマンドは、Ctrl+C ショートカットを使用して中断できます。
```bash
armsom@armsom:~$ sudo ping -I enP4p65s0 www.baidu.com
PING www.wshifen.com (103.235.46.115) from 192.168.1.132 enP4p65s0: 56(84) bytes of data.
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=1 ttl=47 time=156 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=2 ttl=47 time=157 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=7 ttl=47 time=156 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=11 ttl=47 time=156 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=12 ttl=47 time=158 ms
^C
--- www.wshifen.com ping statistics ---
12 packets transmitted, 5 received, 58.3333% packet loss, time 11087ms
rtt min/avg/max/mdev = 155.723/156.571/157.717/0.699 ms
```
:::tip

sudo を使用する必要があるのは通常のユーザーのみです。 root ユーザーはそうではありません。

:::

#### 3.3 WIFI {#33-wifi}

ArmSoM-Sige7s はオンボード WiFi モジュールとアンテナであり、外部ネットワーク デバイスや外部アンテナは必要ありません。

**サーバー版イメージはコマンド経由でWi-Fiに接続します**

1. まず、Linux システムにログインします。これを行うには 3 つの方法があります。
 - ArmSoM-Sige7s がネットワーク ケーブルに接続されている場合、SSH を使用して Linux システムにリモートでログインできます。
 - ArmSoM ～ Sige7s がデバッグシリアルポートに接続されている場合、シリアル端末を使用して Linux システムにログインできます。
 - ArmSoM～Sige7s がHDMI モニターに接続されている場合、HDMI に表示される端末を介してLinux システムにログインできます。

2. nmcli dev wifi コマンドを使用して近くの Wi-Fi ホットスポットをスキャンします

```bash
# 1. Open the WIFI
armsom@armsom:~$ sudo nmcli r wifi on
# 2. Scan WIFI
armsom@armsom:~$ sudo nmcli dev wifi
# 3. Connect to WIFI network
armsom@armsom:~$ sudo nmcli dev wifi connect "wifi_name" password "wifi_password"
```

![wifi-nmcli-scan](/img/general-tutorial/sige6-wifi.png)

<div className="armsom-image-caption">wifi-nmcli-scan</div>


3. nmcli コマンドを使用して、スキャンされた Wi-Fi に接続します

 - wifi_name を接続したい Wi-Fi ホットスポットの名前に変更します
 - wifi_passwdを接続したいWi-Fiホットスポットのパスワードに変更します

```bash
armsom@armsom:~$ sudo nmcli dev wifi connect "wifi_name" password "wifi_password"
Device 'wlan0' successfully activated with '31dbde81-1528-4d2b-839b-422cf88cb7d4'.
```

4. 'ip addr show wlan0' コマンドで Wi-Fi の IP アドレスを確認できます。

```bash
armsom@armsom:~$ ip addr show wlan0
4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether 0c:cd:d0:e0:96:d3 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.205/24 brd 192.168.1.255 scope global dynamic noprefixroute wlan0
       valid_lft 43029sec preferred_lft 43029sec
    inet6 fd45:d3b4:e549::468/128 scope global dynamic noprefixroute
       valid_lft 43028sec preferred_lft 43028sec
    inet6 fd45:d3b4:e549:0:20df:5d70:a5e:c43c/64 scope global dynamic noprefixroute
       valid_lft 5229sec preferred_lft 2529sec
    inet6 fe80::86c0:175a:be0d:28e1/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```

5. ping コマンドを使用して Wi-Fi ネットワーク接続をテストでき、Ctrl+C を押して停止できます。

```bash
armsom@armsom:~$ sudo ping -I wlan0 www.baidu.com
PING www.wshifen.com (103.235.46.115) from 192.168.1.205 wlan0: 56(84) bytes of data.
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=1 ttl=47 time=193 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=4 ttl=47 time=161 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=5 ttl=47 time=169 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=6 ttl=47 time=162 ms
^C
--- www.wshifen.com ping statistics ---
6 packets transmitted, 4 received, 33.3333% packet loss, time 5047ms
rtt min/avg/max/mdev = 160.909/171.260/193.269/13.133 ms
```

6.Wi-Fi の使用後、切断したい場合は、次のコマンドを実行できます。wifi_name は接続している Wi-Fi の名前です。
```bash
armsom@armsom:~$ sudo nmcli con down "wifi_name"
Connection 'wifi_name' successfully deactivated (D-Bus active path: /org/freedesktop/NetworkManager/ActiveConnection/3)
```


**サーバー エディション イメージは、グラフィカル インターフェイス WIFI を介して接続します。**

1. Linux システムにログインするには 3 つの方法があります
- 開発ボードがネットワーク ケーブルに接続されている場合、SSH 経由でリモートから Linux システムにログインできます。 
- 開発ボードにデバッグ シリアル ポートが接続されている場合は、シリアル ターミナルを使用して Linux システムにログインできます (シリアル ソフトウェアには MobaXterm を使用してください。minicom はグラフィカル インターフェイスを表示できません)。 
- 開発ボードが HDMI モニターに接続されている場合、HDMI に表示される端末を介して Linux システムにログインできます。

2. コマンドラインにコマンド「nmtui」を入力して、Wi-Fi 接続インターフェイスを開きます。

![wifi-nmcli](/img/general-tutorial/wifi-nmcli.png)

<div className="armsom-image-caption">Wi-Fi-nmcli</div>


```bash
armsom@armsom:~$ sudo nmtui
```

3. 「接続をアクティブにする」を選択し、Enter キーを押します。

![wifi-nmcli-connect](/img/general-tutorial/wifi-nmcli-connect.png)

<div className="armsom-image-caption">wifi-nmcli-connect</div>


4. 接続する Wi-Fi ホットスポットを選択し、パスワードを入力します。接続すると、Wi-Fi 名の前に「*」が表示されます。

![wifi-nmcli-success](/img/general-tutorial/wifi-nmcli-success.png)

<div className="armsom-image-caption">wifi-nmcli-成功</div>


5. 'ip addr show wlan0' コマンドで Wi-Fi の IP アドレスを確認できます。

```bash
armsom@armsom:~$ ip addr show wlan0
4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether 0c:cd:d0:e0:96:d3 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.205/24 brd 192.168.1.255 scope global dynamic noprefixroute wlan0
       valid_lft 43029sec preferred_lft 43029sec
    inet6 fd45:d3b4:e549::468/128 scope global dynamic noprefixroute
       valid_lft 43028sec preferred_lft 43028sec
    inet6 fd45:d3b4:e549:0:20df:5d70:a5e:c43c/64 scope global dynamic noprefixroute
       valid_lft 5229sec preferred_lft 2529sec
    inet6 fe80::86c0:175a:be0d:28e1/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```

6. ping コマンドを使用して Wi-Fi ネットワーク接続をテストでき、Ctrl+C を押して停止できます。

```bash
armsom@armsom:~$ sudo ping -I wlan0 www.baidu.com
PING www.wshifen.com (103.235.46.115) from 192.168.1.205 wlan0: 56(84) bytes of data.
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=1 ttl=47 time=193 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=4 ttl=47 time=161 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=5 ttl=47 time=169 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=6 ttl=47 time=162 ms
^C
--- www.wshifen.com ping statistics ---
6 packets transmitted, 4 received, 33.3333% packet loss, time 5047ms
rtt min/avg/max/mdev = 160.909/171.260/193.269/13.133 ms

```

**デスクトップ版イメージのテスト方法**

1. デスクトップの右上隅にあるネットワーク設定アイコンをクリックします [利用可能なネットワーク]。 Wi-Fi をテストするときは、イーサネット ケーブルを接続しないでください。
2. Wi-Fi に接続したら、ブラウザを開いてインターネットにアクセスできるかどうかを確認します。

![wifi-desktop-sig7s](/img/general-tutorial/wifi-desktop-sig7s.jpg)

<div className="armsom-image-caption">Wi-Fi-デスクトップ-sig7s</div>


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
            <h2>WIFIホットスポット</h2>
        </div>
    </div>
</a>
</div>


#### 3.4BT {#34-bt}
1. Bluetooth 機能を使用する前に、まず Bluetooth デバイス ノードが存在するかどうかを確認して、Bluetooth が適切に初期化されていることを確認しましょう。
```bash
armsom@armsom:~$ hciconfig -a
hci0:   Type: Primary  Bus: UART
        BD Address: 0C:CD:D0:E0:96:D4  ACL MTU: 1021:9  SCO MTU: 255:4
        UP RUNNING
        RX bytes:918 acl:0 sco:0 events:71 errors:0
        TX bytes:5480 acl:0 sco:0 commands:71 errors:0
        Features: 0xbf 0xee 0xcd 0xfe 0xd8 0x3f 0x7b 0x87
        Packet type: DM1 DM3 DM5 DH1 DH3 DH5 HV1 HV3
        Link policy: RSWITCH SNIFF
        Link mode: PERIPHERAL ACCEPT
        Name: 'armsom'
        Class: 0x7c0000
        Service Classes: Rendering, Capturing, Object Transfer, Audio, Telephony
        Device Class: Miscellaneous,
        HCI Version: 5.2 (0xb)  Revision: 0x14
        LMP Version: 5.2 (0xb)  Subversion: 0x14
        Manufacturer: RivieraWaves S.A.S (96)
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
[CHG] Controller 0C:CD:D0:E0:96:D4 Discoverable: yes
3. Set the controller to pairable
[bluetooth]# pairable on
Changing pairable on succeeded
4. Turn on Bluetooth device scanning
[bluetooth]# scan on
Discovery started
[NEW] Device 53:18:0C:5D:37:D7 53-18-0C-5D-37-D7
[CHG] Device 5E:16:CF:E1:CF:8A RSSI: -79
[NEW] Device 24:2A:EA:61:0F:28 Donleon  # Jot down the MAC address of the device you want to connect
[NEW] Device 20:45:30:42:40:8A V9
5. Turn off scanning
[bluetooth]# scan off
Discovery stopped
[CHG] Device 24:2A:EA:61:0F:28 RSSI is nil
[CHG] Controller 0C:CD:D0:E0:96:D4 Discovering: no
6. Set this device as a trusted device
[bluetooth]# trust 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Trusted: yes  
Changing 24:2A:EA:61:0F:28 trust succeeded
7. Pair with the device via MAC address
[bluetooth]# pair 24:2A:EA:61:0F:28
Attempting to pair with 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Connected: yes
Request confirmation
[agent] Confirm passkey 514608 (yes/no): yes     # Enter yes here, and you also need to confirm the pairing on your phone
[CHG] Device 24:2A:EA:61:0F:28 ServicesResolved: yes
[CHG] Device 24:2A:EA:61:0F:28 Paired: yes
Pairing successful    # When it shows pairing successful here, we can exit (might need to wait a bit)
8. Connect Bluetooth device
[bluetooth]# connect 24:2A:EA:61:0F:28
Attempting to connect to 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Connected: yes
Connection successful
[CHG] Device 24:2A:EA:61:0F:28 ServicesResolved: yes  # Just show that the connection is successful here
9. View paired devices
[Donleon]# devices
Device 24:2A:EA:61:0F:28 Donleon
10. Check the details of a device
[Donleon]# info 24:2A:EA:61:0F:28
11. Remove a device
[Donleon]# remove 24:2A:EA:61:0F:28
12. Exit
[Donleon]# exit
```

</details>

Bluetooth 設定で携帯電話が開発ボードとペアリングされていることを確認します。            
![sige7s-bt-pair](/img/general-tutorial/sige7s-bt-pair_en.png)

<div className="armsom-image-caption">sige7s-bt-ペア</div>


接続が成功すると、電話機に接続済みと表示されます。         
![sige7s-bt-connect](/img/general-tutorial/sige7s-bt-connect_en.png)

<div className="armsom-image-caption">sige7s-bt-connect</div>


#### 3.5 HDMI&DP {#35-hdmidp}
Sige7s を HDMI または DP モニターに接続するには 2 つの方法があります。

| オンボードインターフェース | HDMI アウト | DPアウト |
| :-------: | :-----: | :------: |
| 解像度  | 8Kp60 | 4Kp60 |

##### 1。マイクロ HDMI ケーブルを使用して、Sige7s のHDMI 出力ポートとHDMI モニターを接続します。 {#1-use-a-micro-hdmi-cable-to-connect-the-hdmi-out-port-of-the-sige7s-and-the-hdmi-monitor}
- 1 本の Micro HDMI から HDMI バス ケーブルを使用します (追加のデュアル HDMI ケーブルが必要です)。               
![sige7s-MicroHDMI-a](/img/general-tutorial/sige7s-MicroHDMI-a.jpg)

<div className="armsom-image-caption">sige7s-MicroHDMI-a</div>


- Micro HDMI から HDMI への公共ケーブルを使用します (HDMI 画面に直接接続できます)                              
![sige7s-MicroHDMI-b](/img/general-tutorial/sige7s-MicroHDMI-b.jpg)

<div className="armsom-image-caption">sige7s-MicroHDMI-b</div>


##### 2。 Mini DP ケーブルを使用して、Sige7s の DP 出力ポートと HDMI モニターまたは DP モニターを接続します。 {#2-use-a-mini-dp-cable-to-connect-the-sige7ss-dp-out-port-and-the-hdmi-monitor-or-dp-monitor}
- アクティブな Mini DP を 1 本使用して HDMI オスケーブル (HDMI 画面に直接接続可能)                                                              
![sige7s-MiniDP-a](/img/general-tutorial/sige7s-MiniDP-a.jpg)

<div className="armsom-image-caption">sige7s-MiniDP-a</div>


- 1 つの Mini DP to DP バスを使用します (追加のデュアル DP ケーブルが必要です)                                                                            
![sige7s-MiniDP-b](/img/general-tutorial/sige7s-MiniDP-b.jpg)

<div className="armsom-image-caption">sige7s-MiniDP-b</div>


##### 3。 Linux システムを起動した後、モニターが画像を出力する場合、それは HDMI を意味し、DP ポートは正常に動作しています {#3-after-starting-the-linux-system-if-the-monitor-outputs-images-it-means-hdmi-and-dp-ports-are-working-normally}

:::tip
- 多くのラップトップには HDMI ポートがありますが、その HDMI ポートは通常、出力機能のみを提供し、HDMI IN 機能はありません。つまり、他のデバイスの HDMI 出力をラップトップの画面に表示できません。
- HDMI が表示されない場合は、まず使用しているシステムがデスクトップ バージョンであるかどうかを確認してください。サーバー版の場合は端末のみが表示されます
- Mini DP から HDMI へのケーブルはアクティブである必要があり、パッシブにすることはできません

:::

#### 3.6 USB {#36-usb}

|  モデル  |Sige7s |
| ----- |  ----- | 
| USB   |  2x USB3.0、2x USB2.0 |

:::info
情報
USB ポートを使用すると、USB ハブを接続して、USB ポートの数を拡張できます。

:::

##### テスト用に USB マウスまたはキーボードを接続します {#connect-a-usb-mouse-or-keyboard-for-testing}
1. USB キーボードを Sige7s の USB ポートに挿入します。
2. Sige7s を HDMI または DP モニターに接続します
3. マウスまたはキーボードが正常に動作する場合、オペレーティング システムは、USB ポートが正常に動作していることを意味します (マウスはデスクトップ システムでのみ使用できます)。

##### USB ストレージデバイスを接続してテストする {#testing-by-connecting-usb-storage-devices}
1. まず、USB ドライブまたは USB 外付けハード ドライブを ArmSoM ～ Sige7s の USB ポートに挿入します。
2. 次のコマンドを実行して sdX の出力が表示されたら、USB ドライブが正常に認識されたことを意味します。
```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0   30720000 sda
   8        1   30718976 sda1
```
3. mount コマンドを使用して、USB ドライブを /mnt にマウントすると、USB ドライブ上のファイルを表示できます。

```bash
armsom@armsom:~$ mkdir -p /test
armsom@armsom:~$ sudo mount /dev/sda1 /test/
mount: /test: /dev/sda1 already mounted on /test.
```

4. マウント後、df -h コマンドを使用して、USB ドライブの容量使用状況とマウント ポイントを確認できます。

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda1        30G   64K   30G   1% /test
```

##### USB カメラ {#sige7s-usb-camera}

1. UVC 対応の USB カメラを Sige7s の USB ホストポートに接続します。

2. `v4l2-ctl --list-devices` で USB カメラのキャプチャ用デバイスノードを確認します。この例では `/dev/video40` を使用します。
```bash
v4l2-ctl --list-devices
v4l2-ctl -d /dev/video40 --list-formats-ext
```

デスクトップセッションでは、次のコマンドでハードウェアデコードによるプレビューができます。ここではキャプチャノード `/dev/video40` を例にします。

```bash
gst-launch-1.0 v4l2src device=/dev/video40 \
  ! 'image/jpeg,width=1920,height=1080,framerate=30/1' \
  ! jpegparse ! mppjpegdec format=NV12 dma-feature=true \
  ! glimagesink sync=false
```

![usb-camera](/img/general-tutorial/usb-camera.webp)

<div className="armsom-image-caption">usb-camera</div>

#### 3.7 マイクロSDカードスロット {#37-micro-sd-card-slot}

Sige7s には標準の microSD カード スロットが付属しており、主にシステム起動ディスクとして、またはストレージ領域の拡張に使用されます。

1. SDカードをシステム起動ディスクとして使用する場合は、電源を入れる前に準備したSDブートカードをMicro SDカードスロットに挿入し、電源を入れるだけです。 Sige7s は SD カードからの起動を優先します。

2. SD カードを使用してストレージ容量を拡張する場合は、次の手順に従ってください。まず、SD カードの挿入ログを確認します。
```bash
armsom@armsom:~$ [  293.228591] mmc_host mmc1: Bus speed (slot 0) = 148500000Hz (slot req 150000000Hz, actual 148500000HZ div = 0)
[  293.309039] dwmmc_rockchip fe2c0000.mmc: Successfully tuned phase to 155
[  293.309114] mmc1: new ultra high speed SDR104 SDHC card at address 0001
[  293.310505] mmcblk1: mmc1:0001 ASTC 7.44 GiB
[  293.326321]  mmcblk1: p1 p2
```
出力情報から、システムが挿入された SD カード (mmcblk1、容量 7.44 GiB、パーティション p1 と p2) を認識したことがわかり、SD カードのデバイス情報を確認します。

```bash
armsom@armsom:~$ sudo fdisk -l /dev/mmcblk1
Disk /dev/mmcblk1: 7.44 GiB, 7990149120 bytes, 15605760 sectors
Units: sectors of 1 * 512 = 512 bytes
Sector size (logical/physical): 512 bytes / 512 bytes
I/O size (minimum/optimal): 512 bytes / 512 bytes
Disklabel type: gpt
Disk identifier: BDFDC9CF-2FC3-46BB-AF10-C9DF254BB1E2

Device           Start      End  Sectors  Size Type
/dev/mmcblk1p1   32768  1081343  1048576  512M Linux extended boot
/dev/mmcblk1p2 1081344 15605726 14524383  6.9G Linux filesystem
```
ファイルシステムのパーティションは /dev/mmcblk1p2. です。次に、以下の手順で SD カードをマウントします。

```bash
armsom@armsom:~$ sudo mkdir -p /mnt/sdcard
armsom@armsom:~$ sudo mount /dev/mmcblk1p2 /mnt/sdcard
[  491.938107] EXT4-fs (mmcblk1p2): recovery complete
[  491.939897] EXT4-fs (mmcblk1p2): mounted filesystem with ordered data mode. Quota mode: disabled.
mount: (hint) your fstab has been modified, but systemd still uses
       the old version; use 'systemctl daemon-reload' to reload.
armsom@armsom:~$ df -h /mnt/sdcard
Filesystem      Size  Used Avail Use% Mounted on
/dev/mmcblk1p2  6.8G  6.6G     0 100% /mnt/sdcard
armsom@armsom:~$ cd /mnt/sdcard/
armsom@armsom:~$ ls
bin   dev  home  lost+found  mnt  proc  run   snap  swapfile  tmp  var
boot  etc  lib   media       opt  root  sbin  srv   sys       usr
```

#### 3.8 オーディオ {#38-audio}

##### 1。システムのサウンドカードを確認してください。 {#1-check-the-sound-card-in-the-system}

```bash
armsom@armsom:~$ aplay -l
**** List of PLAYBACK Hardware Devices ****
card 0: rockchipdp0 [rockchip-dp0], device 0: rockchip-dp0 spdif-hifi-0 [rockchip-dp0 spdif-hifi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
card 1: rockchiphdmi0 [rockchip-hdmi0], device 0: rockchip-hdmi0 i2s-hifi-0 [rockchip-hdmi0 i2s-hifi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
card 2: rockchipes8316c [rockchip,es8316-codec], device 0: dailink-multicodecs ES8316 HiFi-0 [dailink-multicodecs ES8316 HiFi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
```
記載されているサウンドカード情報のうち、 `card 2: rockchipes8316c` オンボードの es8316 オーディオ コーデックで、3.5mm ヘッドフォン ジャックの入力 (マイク) と出力 (オーディオ再生) に使用されます。

##### 2。オーディオサービスを有効にする {#2-enable-audio-services}
録音と再生をテストする前に、まず次のコマンドを実行してオーディオ構成を自動化します。
```bash
armsom@armsom:~$ sudo systemctl start es8316-audio-setup
```

##### 3。音声を録音する {#3-record-audio}
この機能を使用するには、ヘッドフォンがマイク機能をサポートし、arecord コマンドを使用して音声を録音する必要があります。
```bash
armsom@armsom:~$ arecord -D hw:2,0 -f S16_LE -r 44100 -c 2 -d 5 /tmp/record.wav
Recording WAVE '/tmp/record.wav' : Signed 16 bit Little Endian, Rate 44100 Hz, Stereo
```
##### 4。オーディオを再生する {#4-play-audio}
```bash
armsom@armsom:~$ aplay -D hw:2,0 /tmp/record.wav
Playing WAVE '/tmp/record.wav' : Signed 16 bit Little Endian, Rate 44100 Hz, Stereo
```

#### 3.9 40 PIN {#39-40-pin}

Sige は、市場のほとんどのセンサー アプリケーションと互換性のある 40 ピン GPIO ソケットを提供しています。

##### 配線アームビアン方式 {#wiring-armbian-method}

WiringOP コードを開発ボードにダウンロードします。 [配線アームビアン](https://github.com/ArmSoM/wiring-armbian)

- WiringOP コードをダウンロードしたら、まずコンパイルしてインストールし、次に次のコマンドを実行します。
```bash
armsom@armsom:~$ cd wiring-armbian/
armsom@armsom:~$ ./build clean
armsom@armsom:~$ ./build
```

- コンパイル後の test gpio readall コマンドの出力は次のようになります。
```bash
 armsom@armsom:~$ gpio readall
 +------+-----+----------+--------+---+  ArmSoM-Sige7s +---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 |      |     |     3.3V |        |   |  1 || 2  |   |        | 5V       |     |      |
 |   29 |   0 | I2C1_SDA |   ALT9 | 1 |  3 || 4  |   |        | 5V       |     |      |
 |   28 |   1 | I2C1_SCL |   ALT9 | 1 |  5 || 6  |   |        | GND      |     |      |
 |   47 |   2 | GPIO1_B7 |   ALT3 | 0 |  7 || 8  | 1 | ALT10  | UART2_TX | 3   | 13   |
 |      |     |      GND |        |   |  9 || 10 | 1 | ALT10  | UART2_RX | 4   | 14   |
 |  128 |   5 | GPIO4_A0 |     IN | 0 | 11 || 12 | 1 | IN     | GPIO1_A7 | 6   | 39   |
 |  129 |   7 | GPIO4_A1 |     IN | 0 | 13 || 14 |   |        | GND      |     |      |
 |  130 |   8 | GPIO4_A2 |     IN | 0 | 15 || 16 | 1 | ALT10  | UART6_TX | 9   | 33   |
 |      |     |     3.3V |        |   | 17 || 18 | 1 | ALT10  | UART6_RX | 10  | 32   |
 |   43 |  11 |  SPI0_TX |     IN | 0 | 19 || 20 |   |        | GND      |     |      |
 |   42 |  12 |  SPI0_RX |     IN | 0 | 21 || 22 | 1 | IN     | GPIO1_B0 | 13  | 40   |
 |   44 |  14 | SPI0_CLK |     IN | 1 | 23 || 24 | 1 | IN     | SPI0_CS0 | 15  | 45   |
 |      |     |      GND |        |   | 25 || 26 | 1 | IN     | SPI0_CS1 | 16  | 46   |
 |  136 |  17 | I2C6_SDA |   ALT9 | 1 | 27 || 28 | 1 | ALT9   | I2C6_SCL | 18  | 137  |
 |  131 |  19 | GPIO4_A3 |     IN | 0 | 29 || 30 |   |        | GND      |     |      |
 |  132 |  20 | GPIO4_A4 |     IN | 0 | 31 || 32 | 1 | ALT11  | PWM2     | 21  | 105  |
 |  133 |  22 | GPIO4_A5 |     IN | 0 | 33 || 34 |   |        | GND      |     |      |
 |  134 |  23 | GPIO4_A6 |     IN | 0 | 35 || 36 | 1 | IN     | GPIO4_B2 | 24  | 138  |
 |  135 |  25 | GPIO4_A7 |     IN | 0 | 37 || 38 | 1 | IN     | GPIO4_B3 | 26  | 139  |
 |      |     |      GND |        |   | 39 || 40 | 1 | IN     | GPIO3_C3 | 27  | 115  |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+  ArmSoM-Sige7s +---+--------+----------+-----+------+
```

- GPIO ポートを出力モードとして設定します。ここで 3 番目のパラメーターには、ピン入力に対応する WPI インデックスが必要です

```bash
armsom@armsom:~$ gpio mode 5 out
```

- 対応するピンの現在のレベルステータスを読み取ります
```bash
armsom@armsom:~$ gpio read 5
0
```

- GPIOポート出力をハイレベルに設定します。設定後、マルチメータを使用してピンの電圧を測定できます。 3.3Vであれば、高レベル設定が成功したことを意味します

```bash
armsom@armsom:~$ gpio write 5 1
armsom@armsom:~$ gpio read 5
1
```

- GPIO ポートの出力を Low に設定します。設定後、マルチメータを使用してピンの電圧を測定できます。 0V であれば、低レベルが正常に設定されたことを意味します
```bash
armsom@armsom:~$ gpio write 5 0
armsom@armsom:~$ gpio read 5
0
```                                 
- 他のピン設定も同様です。 wPi のシリアル番号をピンのシリアル番号と一致するように変更するだけです

#### 3.10 RGB LED {#310-rgb-led}

Sige7s にはユーザー (緑色のライト) と電源インジケーター (赤色のライト) があります。

- ユーザー ライト デフォルトではオフになっており、ユーザーが制御できます。

- 電源インジケーター ライト デフォルトでは、常時オン モードはシステムが正常に動作していることを意味します。

ユーザーライトはコマンド経由で制御可能

```bash
armsom@armsom:~$ echo 1 | sudo tee /sys/class/leds/led2-green-usr/brightness （Light up）
armsom@armsom:~$ echo 0 | sudo tee /sys/class/leds/led2-green-usr/brightness （Close）
armsom@armsom:~$ echo heartbeat | sudo tee /sys/class/leds/led2-green-usr/trigger （Heartbeat light）
```

#### 3.12 RTC {#312-rtc}

- Sige7s には RTC クロック チップが統合されています **LK8563** ボード内で。 

```bash
armsom@armsom:~$ dmesg | grep -w rtc
[    1.774649] rtc-hym8563 6-0051: rtc information is invalid
[    1.783043] rtc-hym8563 6-0051: registered as rtc0
[    1.784043] rtc-hym8563 6-0051: setting system clock to 2021-01-01T12:00:00 UTC (1609502400)
```

- rtc0 を見つけて、次のコマンドを使用してシステム時刻を設定し、rtc0 に同期します。

```bash
# Read the current time from the RTC chip
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 04:10:12.869672+08:00

# Check the system's current time
armsom@armsom:~$ date
Tue Apr 28 04:11:21 AM CST 2026

# Set system time
armsom@armsom:~$ sudo date -s "2026-07-13 10:30:00"
Mon Jul 13 10:30:00 AM CST 2026

# Write the system's current time to the RTC
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0

# Then read the current time from the RTC chip
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-07-13 10:30:58.518923+08:00
```

- RTC バッテリーをオフにして (電源をシャットダウンし)、10 分以上待ってから、Sige7s を再起動し、RTC 時間を確認します。

```bash
# Because the RTC lost power and the data was lost, when I use the hwclock command to check the RTC clock, it goes back to the previous initial date.
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 03:50:21.479385+08:00
```

#### 3.13 MIPI-CSI {#313-mipi-csi}

| ポート | カメラモジュール | センサーの解像度とフレームレート | CIF ブリッジ |
| --- | --- | --- | --- |
| MIPI-CSI (J10) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#sige7s-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (クロップ)<br/>640×480 @ 30 fps | `rkcif-mipi-lvds2` |
| MIPI-CSI (J10) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#sige7s-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (クロップ)<br/>640×480 @ 30 fps | `rkcif-mipi-lvds2` |

:::caution 注意

**ケーブルの抜き差しは必ず電源を切ってから行ってください。** `I2C8-M4` を無効にしてください。

:::

![armsom-sige7s-mipi-csi](/img/lm/armsom-sige7s-mipi-csi.png)

**コマンドラインでカメラを有効にする（全システム対応）**

J10 の初期設定は `0x10` です。`0x1a` を使う場合は、1 つ目の `dtoverlay` 行の先頭に `#` を付け、2 つ目の行の先頭から `#` を削除してください。

```bash
sudo nano /boot/uEnv/uEnvarmsom-sige7s.txt
```

```ini
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
dtoverlay=/dtb/overlay/rk3588s-armsom-sige7s-camera-imx219-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3588s-armsom-sige7s-armsom-camera-module2-imx219-j10-overlay.dtbo
```

**グラフィカルメニュー · ArmSoM OS のみ（カスタム Debian 12）**

端末で `sudo armsom-overlay` を実行します。↑/↓ と Space で対象ポートの現在の選択を解除し、新しいモジュールを選びます。Esc を押し、**Review** で **OK** を選んで Enter を押します。詳しくは[オーバーレイ設定ガイド](/advanced-manual/overlay#menu-config)をご覧ください。

どちらの方法でも、設定を保存したら `sudo reboot` を実行します。オーバーレイが見つからない場合は、ボードに対応するカーネルとデバイスツリーのファイルを更新してください。

**ISP 出力の確認**

表の CIF 名で `/dev/media1` を確認し、以下の `/dev/video11` を `rkisp_mainpath` の出力先に置き換えてください。

```bash
v4l2-ctl --list-devices
media-ctl -d /dev/media1 -p
media-ctl -d /dev/media1 -e rkisp_mainpath
sudo systemctl start rkaiq_3A.service
```

<details>
<summary>カメラ用ツールのインストール（必要な場合）</summary>

`gst-launch-1.0` が見つからない場合は、次のコマンドを実行してください。

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

静止画と動画はデスクトップ版、Server 版の両方で撮影できます。プレビューはデスクトップ専用です。`Ctrl+C` で終了します。 [ArmSoM カメラアプリ](/advanced-manual/armsom-camera)

<span id="armsom-sige7s-is-compatible-with-the-following-two-imx219-cameras" className="armsom-section-anchor" />

##### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#sige7s-csi-imx219}

[Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) · [ArmSoM Camera Module 2](/armsom-camera-module2)

起動時は 3280×2464 @ 15 fps です。モードを切り替えると 3A サービスが再起動します。すべての撮影を停止し、次のいずれかのコマンドを実行してください。

| IMX219 | Debian 12 / Ubuntu 22.04 | プレビューサイズ |
| --- | --- | --- |
| 3280×2464 @ 15 fps | `sudo armsom-camera-mode 3280x2464` | 820×616 |
| 1640×1232 @ 30 fps | `sudo armsom-camera-mode 1640x1232` | 820×616 |
| 1920×1080 @ 30 fps | `sudo armsom-camera-mode 1920x1080` | 960×540 |
| 640×480 @ 30 fps | `sudo armsom-camera-mode 640x480` | 640×480 |

`armsom-camera-mode --camera imx219 status` でモードとビデオノードを確認します。以下の例は初期設定用です。切り替えたら `width`、`height`、`framerate` を合わせてください。

**静止画を JPEG で保存**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=30 ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=imx219.jpg
```

**H.264 動画を約 10 秒間録画（MP4）**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=150 ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219.mp4
```

**デスクトップでプレビュー（ウィンドウサイズ：820×616）**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    videoscale ! video/x-raw,width=820,height=616 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>1920×1080、30 fps で録画（約 10 秒）</summary>

```bash
sudo armsom-camera-mode 1920x1080
armsom-camera-mode --camera imx219 status
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219-1080p.mp4
```

</details>

撮影を停止し、`sudo armsom-camera-mode --camera imx219 reset` を実行するか、ボードを再起動すると 3280×2464、15 fps に戻ります。

<details>
<summary>古いイメージでのモード切り替え</summary>

`armsom-camera-mode` がない場合は、ツールを含む RK3588S イメージに更新します。`export GST_V4L2SRC_MAX_RESOLUTION=3840x2464` は現在の端末で撮影可能な高さの上限だけを変更します。

</details>

![IMX219 · ISP](/img/lm/armsom-sige7s-isp.jpg)

#### 3.14 MIPI DSI {#314-mipi-dsi}

ArmSoM-Sige7s MIPI wareshare と互換性のある DSI インターフェイス (Raspberry Pi と互換性あり) 7 インチ画面、購入リンク:           
https://item.taobao.com/item.htm?id=646210381978

##### 1。以下の図に示すようにフレックス ケーブルを接続します。 {#1-connect-the-flex-cable-as-shown-in-the-diagram-below}
- #### DSIコネクタ {#dsi-connector}
  フラット フレキシブル ケーブル (FFC) の 15 チャネルを使用して、① 画面 FFC コネクタと② SIGE7s MIPI DSI を接続します。
- #### GPIO ピンヘッダー {#gpio-pin-headers}
  GPIO 電源ケーブルを使用して、画面の③を5V & GND インターフェイスに接続し、④ 40 ピン Sige7s の 5V & GND ピン (ピン 4 やピンなど) に接続します。 6 (ピン 6 がここで使用される場合、シリアルポート GND ピンを他の GND ピンに接続する必要があります)。

![sige7s-display-7-hd](/img/general-tutorial/display-7-hd-sige7s.jpg)

<div className="armsom-image-caption">sige7s-display-7-hd</div>


##### 2。デフォルトでは、システムはMIPI-DSI 画面をオフにします。オンにするには、次の手順に従って LCD ディスプレイ オーバーレイを有効にします。 {#2-by-default-the-system-turns-off-the-mipi-dsi-screen-to-turn-it-on-follow-these-steps-to-enable-the-lcd-display-overlay}
```bash
armsom@armsom:~$ sudo vi /boot/uEnv/uEnvarmsom-sige7s.txt
#Find this part and just uncomment the line below to enable the overlay:
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7s-display-800x480-7hd-overlay.dtbo
armsom@armsom:~$ sudo reboot  #Save and restart after exiting
```
オーバーレイがアクティブ化された後、LCD 画面が表示され、デスクトップが表示されるかどうかを確認します。

#### 3.15 CPU/GPU/NPU/DDR {#315-cpugpunpuddr}

ArmSoM～Sige7sのCPU、GPU、NPU DDR、周波数固定、パフォーマンスモードの設定方法は以下のとおりです。

##### 固定周波数 {#fixed-frequency}
###### CPU固定周波数 {#cpu-fixed-frequency}
ArmSoM ～ Sige7s CPU は、4 A55 + 4 A76 プロセッサーで構成され、3 グループで個別に管理されます。ノードは次のとおりです。


<details className="armsom-long-code"><summary>完全なコード/コマンドと出力を展開します (完全なオリジナル)</summary>

```bash
armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy0  （Corresponding to 4 A55：CPU0-3）
affected_cpus               related_cpus                   scaling_max_freq
cpuinfo_cur_freq            scaling_available_frequencies  scaling_min_freq
cpuinfo_max_freq            scaling_available_governors    scaling_setspeed
cpuinfo_min_freq            scaling_cur_freq               stats
cpuinfo_transition_latency  scaling_driver
ondemand                    scaling_governor

armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy4  （Corresponding to 2 A76：CPU4-5）
affected_cpus               related_cpus                   scaling_max_freq
cpuinfo_cur_freq            scaling_available_frequencies  scaling_min_freq
cpuinfo_max_freq            scaling_available_governors    scaling_setspeed
cpuinfo_min_freq            scaling_cur_freq               stats
cpuinfo_transition_latency  scaling_driver
ondemand                    scaling_governor

armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy6   （Corresponding to 2 A76：CPU6-7）
affected_cpus               related_cpus                   scaling_max_freq
cpuinfo_cur_freq            scaling_available_frequencies  scaling_min_freq
cpuinfo_max_freq            scaling_available_governors    scaling_setspeed
cpuinfo_min_freq            scaling_cur_freq               stats
cpuinfo_transition_latency  scaling_driver
ondemand                    scaling_governor

armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_frequencies # Get the current CPU-supported frequency points
408000 600000 816000 1008000 1200000 1416000 1608000 1800000 2016000 2208000 2256000 
armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_governors # Get the CPU's running mode
interactive conservative ondemand userspace powersave performance schedutil 
# The default is the on-demand frequency scaling mode: ondemand (if you want to restore it, just set it to this mode)
```

</details>

**<font color='red'>注: 以下の操作は root ユーザーとして実行する必要があります。</font>**

###### 手動周波数を設定する {#set-manual-frequency}
```bash
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq
600000   # Check current frequency
armsom@armsom:~$ echo userspace | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null  # Manual fixed-frequency mode:userspace
armsom@armsom:~$ echo 1608000 | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_setspeed > /dev/null  # Set the frequency to 1,608,000
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq    # Check if the setup was successful
1608000
```
他の 2 つの CPU グループも同様に構成されています。対応するノードを操作するだけです。

###### GPU固定周波数 {#gpu-fixed-frequency}
###### GPUノードパス {#gpu-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/fb000000.gpu
available_frequencies  governor  name              target_freq
available_governors    load      polling_interval  timer
cur_freq               max_freq  power             trans_stat
device                 min_freq  subsystem         uevent
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/available_frequencies  # Get GPU-supported frequency bands
1000000000 900000000 800000000 700000000 600000000 500000000 400000000 300000000  
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/available_governors  # Get the mode in which the GPU is running
rknpu_ondemand dmc_ondemand userspace powersave performance simple_ondemand
```
デフォルトは、一般的なオンデマンド周波数スケーリング モードです: simple_ondemand (復元するには、このモードに設定するだけです)。

###### 手動周波数を設定する {#set-manual-frequency-1}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/cur_freq # Check current frequency
300000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/fb000000.gpu/governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 600000000 | sudo tee /sys/class/devfreq/fb000000.gpu/userspace/set_freq > /dev/null  # Set the frequency to 600,000,000
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/cur_freq  # Check if it's set up successfully
600000000
```

###### NPU固定周波数 {#npu-fixed-frequency}
###### NPUノードパス {#npu-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/fdab0000.npu/
available_frequencies  device    max_freq  power        trans_stat
available_governors    governor  min_freq  subsystem    uevent
cur_freq               load      name      target_freq
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/available_frequencies  # Get the frequency bands supported by the NPU
300000000 400000000 500000000 600000000 700000000 800000000 900000000 1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/available_governors # Get the mode in which the NPU is running
rknpu_ondemand dmc_ondemand userspace powersave performance simple_ondemand
```
デフォルトはオンデマンド周波数モードです: rknpu_ondemand (復元するには、このモードに設定するだけです)。

###### 手動周波数を設定する {#set-manual-frequency-2}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/cur_freq # Check current NPU frequency
1000000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/fdab0000.npu/governor > /dev/null  # Manual Frequency Mode: userspace
armsom@armsom:~$ echo 600000000 | sudo tee /sys/class/devfreq/fdab0000.npu/userspace/set_freq > /dev/null  # Set the frequency to 600,000,000
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/cur_freq  # Check if it's set up successfully
600000000
armsom@armsom:~$ sudo cat /sys/kernel/debug/rknpu/load # Check the NPU load
NPU load:  Core0:  0%, Core1:  0%, Core2:  0%,
```

###### DDR固定周波数 {#ddr-fixed-frequency}
###### DDRノードパス {#ddr-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/dmc/
available_frequencies  downdifferential  min_freq   system_status  upthreshold
available_governors    governor          name       target_freq
cur_freq               load              power      trans_stat
device                 max_freq          subsystem  uevent
armsom@armsom:~$ cat /sys/class/devfreq/dmc/available_frequencies # Get DDR-supported frequency bands
528000000 1068000000 1560000000 2112000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/available_governors # Get the mode in which DDR is running
rknpu_ondemand dmc_ondemand userspace powersave performance simple_ondemand
```
デフォルトはオンデマンド周波数モード: dmc_ondemand (復元するには、このモードに設定するだけです)。

###### 手動周波数を設定する {#set-manual-frequency-3}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/dmc/cur_freq # Check current frequency
528000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/dmc/governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 1560000000 | sudo tee /sys/class/devfreq/dmc/userspace/set_freq > /dev/null  # Set the frequency to 1560000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/cur_freq   # Check if the setup was successful
1560000000
```

##### パフォーマンスモード {#performance-mode}
```bash
armsom@armsom:~$ echo performance | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/fb000000.gpu/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/dmc/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/fdab0000.npu/governor > /dev/null
```

<span id="doc-section-6" className="armsom-section-anchor" />

## 製品証明書 {#product-certificate}

### CE / FCC / RoHS {#ce--fcc--rohs}

## 供給明細書 {#supply-statement}

ArmSoM～Sige7sは少なくとも2034の1月まで生産されます。

## サンプルを購入する {#purchase-samples}
ArmSoMオンラインショップ: [https://www.armsom.org/product-page/sige7s](https://www.armsom.org/product-page/sige7s)
 
ArmSoM Aliexpressオンラインショップ: [https://www.aliexpress.com/item/1005013466912805.html?gatewayAdapt=4itemAdapt](https://www.aliexpress.com/item/1005013466912805.html?gatewayAdapt=4itemAdapt)

ArmSoM淘宝網ショップ: [https://item.taobao.com/item.htm?id=1094853240285](https://item.taobao.com/item.htm?id=1094853240285)

OEM&ODM、お問い合わせください: sales@armsom.org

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

効果的な冷却手段がなければ、メインチップの表面温度が 60 度を超える可能性があります。デバイスを取り扱う際は、火傷を防ぐため、SoC や周囲のパワー インダクタとの直接接触を避けてください。過熱につながる局所的な熱の蓄積を防ぐために、動作中は環境が十分に換気されていることを確認してください。また、直射日光の当たる場所に置かないでください。動作条件に適したサードパーティ製の冷却ソリューションを選択してください。

:::
