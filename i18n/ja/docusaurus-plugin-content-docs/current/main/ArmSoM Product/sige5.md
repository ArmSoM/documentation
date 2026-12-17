---
title: "ArmSoM Sige5 | RK3576 シングルボード コンピュータのドキュメント"
description: "ArmSoM Sige5 は、8 コア CPU、最大 6 TOPS NPU パフォーマンス、デュアル ギガビット イーサネット、Wi-Fi 6 および拡張インターフェイスを備えた、エッジ AI および組み込み Linux 開発用の RK3576 シングルボード コンピューターです。"
keywords: [ArmSoM Sige5, RK3576 SBC, edge AI computer, single-board computer, embedded Linux]
sidebar_label: "Sige5"
sidebar_position: 2
slug: /armsom-sige5
image: /img/sige/sige5.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-sige5" className="armsom-section-anchor" />

<ProductIntro model="sige5" title="製品紹介: Sige5" />

Sige5 を 5 分で理解しましょう。

<span id="product-introduction" className="armsom-section-anchor" />

## 概要 {#overview}

ArmSoM-Sige5 は、6 TOPS の演算能力 NPU を備え、最大 16GB の大容量メモリをサポートする、第 2 世代 8nm 高性能 AIOT プラットフォーム Rockchip RK3576 を採用しています。 4K ビデオのエンコードとデコードをサポートし、デュアル ギガビット イーサネット ポート、WiFi 6 & BT5、およびさまざまなビデオ出力を含む豊富なインターフェイスを提供します。複数のオペレーティング システムと互換性があり、ARM ベースの PC、エッジ コンピューティング デバイス、パーソナル モバイル インターネット デバイス、およびその他のデジタル マルチメディア アプリケーションに適しています。

![ArmSoM-sige5](/img/sige/sige5.png)

<div className="armsom-image-caption">ArmSoM-sige5</div>


:::tip
 Rockchip RK3576
- [ArmSoM-Sige5](./armsom-sige5) シングルボードコンピュータ。
- [ArmSoM-CM5](./armsom-cm5) RK3576 CM5 コンピューティングモジュール、 [ArmSoM-CM5-IO](./armsom-cm5#cm5-io) CM5 コンパニオン IO ボード;

ArmSoM は、堅牢なエコシステムとさまざまな拡張アクセサリを活用して、ユーザーがコンセプトからプロトタイプ、量産へと簡単に移行できるように支援し、メーカー、夢想家、愛好家にとって理想的なクリエイティブ プラットフォームとなっています。

:::

### キーパラメータ {#key-parameter}

- **SoC**: Rockchip RK3576
- **CPU**: 4 つの Cortex-A72 コア @ 2.2GHz および 4 つの Cortex-A53 コア @ 1.8GHz と、別個の NEON コプロセッサーが統合されています。
- **GPU**: ARM Mali G52 MC3 GPU
- **NPU**: 最大 6 TOP の演算能力 (INT8)、INT4/INT8/INT16 混合演算をサポートします。
- **VPU/コーデック**:
  - **ハードウェアデコード**: H.264、H.265、VP9、AV1、AVS2 8K@30fps または 4K@120fps まで、および4K@60fps. までの高品質 JPEG デコードをサポート
  - **ハードウェアエンコーディング**: H.264およびH.265、4K@60fps.までのJPEGをサポートします
- **RAM**: 8/16GB 32 ビット LPDDR4x。 RK3576 は最大 16GB をサポートします。
- **フラッシュ**: 32/64/128GB eMMC.
- **WIFI/BT**: オンボード IEEE 802.11a/b/g/n/ac/ax WIFI6 および BT5.3 [syn43752](https://www.synaptics.com/products/wireless/syn43752-wi-fi-bluetooth-combo)
- **動作電圧**: 5V ～ 23V (電圧誤差 ±5%) の広い入力電圧範囲。
- **動作温度**: 0°C ～ 80°C
- **オペレーティング システム**:
  - **公式Rockchipサポート**: Android 14, Debian 12, Buildroot
  - **サードパーティのサポート**: Armbian
- **PCB**: 8層PCBボード設計
- **重量**: 43g
- **寸法**: 92mm × 62mm x 14.6mm


<span id="doc-section-1" className="armsom-section-anchor" />

## はじめに {#getting-started}

<a href="#sige-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>✈️</i>
        </div>
        <div class="content">
            <h2>Sige5 ユーザーマニュアル</h2>
            <p>Sige の使用を開始する方法</p>
        </div>
    </div>
</a>





<span id="doc-section-2" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## ハードウェア {#hardware}

### ハードウェアインターフェース {#hardware-interface}

![ArmSoM-Sige5 front & back](/img/sige/sige5-layout-1.jpg)

<div className="armsom-image-caption">ArmSoM-Sige5 前 &amp; 後</div>

![ArmSoM-sige7-Metal-shell](/img/sige/sige7-Metal-shell.jpeg)

<div className="armsom-image-caption">ArmSoM-sige7-メタルシェル</div>


:::tip

Sige5 には同一の Type-C ポートが 2 つありますが、電源入力用は Type-C (PD のみ) ポートのみです。

:::

### ハードウェア仕様 {#hardware-spec}

<details>
    <summary>
        Sige5 ハードウェア仕様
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
            <th><li>ロックチップ RK3576</li></th>
        </tr>
       <tr>
             <th>CPU</th>
             <th><li>RK3576 クアッドコア Cortex-A72@ 2.2GHz およびクアッドコア Cortex-A53@ 1.8GHz、8nm プロセス</li></th>
         </tr>
         <tr>
             <th>GPU</th>
             <th><li>ARM マリ G52 MC3 GPU</li><li>OpenGL ES 1.1、2.0、3.2、OpenCL 2.0、Vulkan 1.1 と完全互換</li><li>MMU を備えた専用の 2D ハードウェア エンジンは、表示パフォーマンスを最大限に向上させ、非常にスムーズな操作を提供します。 </li></th>
         </tr>
         <tr>
             <th>NPU</th>
             <th><li>6 TOPS@INT8</li><li>INT4、INT8、INT16、FP16、BF16、TF32 ハイブリッド操作をサポート</li><li>深層学習フレームワークをサポート: TensorFlow、Caffe、Tflite、Pytorch、Onnx NNAndroid NN など。 </li></th>
         </tr>
         <tr>
            <th>VPU/コーデック</th>
            <th><li>ビデオ デコーダは、H.264、H.265、VP9、AV1、および AVS2 (最大 8K@30fps または 4K@120fps)、および高品質 JPEG デコード (最大 4K@60fps.) をサポートします。</li><li>ビデオエンコーダは、H.264 および H.265、JPEG 4K@60fps. までをサポートします</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>1 チャンネル ISP、16 百万ピクセル</li></th>
        </tr>
       <tr >
            <th>RAM</th>
            <th><li>8GB/16GB（最大 16GB ）32ビット LPDDR4/LPDDR4x</li></th>
        </tr>
        <tr >
            <th>フラッシュ</th>
            <th><li>32GB/64GB/128GB eMMC</li><li>MicroSDカードの拡張をサポート</li><li>M.2 M-KEY ソケット：PCIe2.1 NVMe SSD</li></th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>1x M.2 Key M インターフェイス (PCIe 2.1、1 レーン)、拡張可能な SSD: タイプ 2280/2260/2242/2230</li></th>
        </tr>
        <tr>
            <th>ネットワーク</th>
            <th>
                <li>2x ギガビット イーサネット ポート</li>
                <li>オンボード IEEE 802.11a/b/g/n/ac/ax WIFI6 および BT5.3  <a href="https://www.synaptics.com/products/wireless/syn43752-wi-fi-bluetooth-combo">syn43752</a></li>
            </th>
        </tr>
        <tr>
            <th>ビデオ出力</th>
            <th><li>1x HDMI OUT2.1、4K@120fps をサポート</li><li> 1x MIPI DSI、最大解像度は2K@60fps</li><li>1x DP1.4、最大解像度は4K@120fps </li></th>
        </tr>
        
        <tr>
            <th>ビデオ入力</th>
            <th><li>2x 4-レーン MIPI CSI、レーンごとに最大 2.5Gbps</li></th>
        </tr>
        <tr>
            <th>オーディオ</th>
            <th>
                <li>1x HDMI オーディオ出力</li>
                <li>1x HP-OUT オーディオ出力</li>
            </th>
        </tr>
        <tr>
            <th>USB ポート</th>
            <th>
                <li>2x USB2.0、高速 (480Mbps)、フルスピード (12Mbps)、および低速 (1.5Mbps) モードをサポート</li>
                <li>1x USB Type-C 2.0、OTG をサポート、高速 (480Mbps)、フルスピード (12Mbps) および低速 (1.5Mbps) モードをサポート</li>
            </th>
        </tr>
        <tr>
            <th>40-PIN</th>
            <th>
                <li>Raspberry Pi 40-PIN GPIO と互換性があり、さまざまなアクセサリ周辺機器をサポート</li>
                <li>UART/SPI/I2C/I2S/PWM/5V 電源/3.3V 電源をサポート</li>
            </th>
        </tr>
        <tr>
            <th>その他</th>
            <th><li>1x 5V ファンインターフェイス</li><li>1x 低電力 RTC チップ LK8563S 用バッテリー コネクタ </li><li>2x LED - システム起動時に緑の LED が点滅し、赤の LED はユーザーが制御可能</li></th>
        </tr>
        <tr>
            <th>電源入力</th>
            <th><li>広い入力電圧範囲5V-23V: USB Type-C PD 2.0、9V/2A、12V/2A、をサポート15V/2A、20V/2A</li></th>
        </tr>
        <tr>
            <th>ボタン</th>
            <th><li>1x スリープ/ウェイク用の PWRON ボタン</li><li>1x 再起動用のリセットボタン</li><li>1x マスククロム バーンイン モード用のマスククロム ボタン</li></th>
        </tr>
        <tr>
            <th>OSサポート</th>
            <th><li>公式：Android 14.0，Debian12，Buildroot</li><li>3パーティ：Armbian</li></th>
        </tr>
       <tr>
            <th>寸法</th>
            <th><li>92 mm x 62mm</li></th>
        </tr>
        <tr>
            <th>動作温度</th>
            <th><li>0℃ ~ 80℃</li></th>
        </tr>
    </tbody>
</table>
</details>

<details>
    <summary>
       Sige7/5/3/1の仕様比較
    </summary>

|        | Sige7  | Sige5 | Sige3 |Sige1 |
| --------- | ----- | --- |--- | --- | 
| SoCプロセス | 8nm | 8nm | 22nm | 28nm |  
| CPU | Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz および Cortex-A55 x4 @1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz および Cortex-A53 x4 @1.8GHz  | Rockchip RK3568B2 <br/> Cortex-A55 x4 @2GHz | Rockchip RK3528 <br/> Cortex-A53 x4 @2GHz | 
| GPU | ARM マリ-G610 MP4  | ARM マリ G52 MC3 GPU | アームマリ‑G52‑2EE | ARM マリ-450 GPU |
| NPU | 6TOPS@INT8(3 NPUコア)  | 6TOPS@INT8(2 NPUコア) | 1TOP@INT8 | - |
| RAM | 4GB/8GB/16GB/32GB 64ビット LPDDR4x | 4/8/16GB 32ビット LPDDR4x | 2/4GB 32ビット LPDDR4x |  2/4GB 32ビット LPDDR4x|
| eMMC| 64GB/128GB eMMC | 32/128GB eMMC| 32GB eMMC | 8 eMMC |
| TFカード | Molex スロット、仕様バージョン 2.x/3.x/4.x(SDSC/SDHC/SDXC)| はい| はい |   はい|
| 出力 | 1x HDMI 2.1、8K@60fps をサポート <br/> 1x MIPI DSI 最大 4K@60fps <br/> 1x DP 1.4 〜 8K@30fps | 1x HDMI 2.1、4K@120fps をサポート <br/> 1x MIPI DSI、最大 2K@60fps <br/>  1x DP1.4、最大4K@120fps | 1x MIPI DSI 最大 2K@60fps <br/> 1x HDMI OUT2.0、4K@60fps をサポート |  1x HDMI OUT2.0b、4K@60fps をサポート|
| デコーダ |  8K@60fps H.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8|  H.264、H.265、VP9、AV1、AVS2など8K@30fpsor4K@120fpsまで| 4KP60 H.265/H.264/VP9  |  H.265、H.264、AVS2 4K@60fps|
| エンコーダ | 8K@30fps H.265 / H.264| H.264 および H.265 から 4K@60fps| 1080P60 H.264/H.265 | H.264 および H.265 to1080@60fps|
| Wi-Fi | AP6275P Wi-Fi 6 モジュール <br/> 802.11a/b/g/n/ac/ax、2T2R MIMO (RSDB 付き) | SYN43752 Wi-Fi 6 モジュール <br/> 802.11a/b/g/n/ac/ax、2T2R MIMO (RSDB 付き) |   SYN43752 Wi-Fi 6 モジュール <br/> 802.11a/b/g/n/ac/ax、2T2R MIMO (RSDB 付き) | SYN43752 Wi-Fi 6 モジュール <br/> 802.11a/b/g/n/ac/ax、2T2R MIMO (RSDB 付き)|
| PCIE | PCIe 3.0 4 レーン <br/> M.2 キー M 2280 NVMe SSD 対応 | PCIe 2.1 1 レーン <br/> M.2 キー M 2280 NVMe SSD 対応 | PCIe 3.0 2 レーン <br/> M.2 キー M 2280 NVMe SSD 対応 |  - |
| イーサネット | 2x 2.5G イーサネット |   2x ギガビット イーサネット| ギガビット イーサネット & 2.5G イーサネット| ギガビット イーサネット & 2.5G イーサネット|
| USB ホスト | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 1x USB 3.0 & 1x USB 2.0  | 2x USB 2.0|
| USB-C | 1x USB-C 電源ジャック & 1x USB Type-C 3.0（DP1.4/OTG） | 1x USB-C 電源ジャック & 1x USB Type-C 3.0（DP1.4/OTG）| 1x USB-C 電源ジャック & 1x USB3.0 OTG |  1x USB-C 電源ジャック & 1x USB2.0 OTG|
| MIPI CSI/DSI | 2x 4 レーン MIPI CSI <br/> 1x 4 レーン MIPI DSI | 2x 4 レーン MIPI CSI <br/> 1x 4 レーン MIPI DSI | 1x 4 レーン MIPI CSI <br/> 1x 4 レーン MIPI DSI  |   -|
| 40-PIN ヘッダー| はい | はい | はい | はい |
| LED | 2x LED | 2x LED |2x LED |  2x LED|
|基板寸法| 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm |

</details>

### RK3576 ブロック図 {#rk3576-block-diagram}
<details>
    <summary>
        RK3576 ブロック図
    </summary>
    <img
  src="/img/sige/rk3576.png"
  alt="rk3576 block diagram"
  className="session-details-live-video"/>
</details>

### ハードウェアピンの定義 {#hardware-pin-definitions}

<details id="board-40pin">
    <summary>
        40-PIN ヘッダー
    </summary>


![ArmSoM SIGE5 40Pin](/img/board-pinouts/sige5-40pin.svg)

[フルサイズのピン配置を開く](/img/board-pinouts/sige5-40pin.svg)

V1.3 の回路図と照らし合わせて確認。図中の番号は物理的なピンです。 NC は接続されていないことを意味します。 DNP は人口がいないことを意味します。代替機能には、一致するシステム構成が必要です。従来の GPIO 番号は Linux gpiochip ライン オフセットではありません。

<div className='gpio_style'>

| GPIO 番号 (レガシー) | 機能 | 物理ピン | 物理ピン | 機能 | GPIO 番号 (レガシー) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| — | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V | — |
| 111 | GPIO3_B7 / I2C4_SDA_M3 / UART3_CTSN_M1 / UART2_RX_M2 / SAI1_SDI0_M1 | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V | — |
| 112 | GPIO3_C0 / I2C4_SCL_M3 / UART3_RTSN_M1 / UART2_TX_M2 / SAI1_SDO3_M1 | <div className='green'>5</div> | <div className='black'>6</div> | GND | — |
| 100 | GPIO3_A4 / PWM1_CH0_M3 / SPI2_CLK_M2 / UART1_CTSN_M2 / SAI4_SDI_M1 | <div className='green'>7</div> | <div className='green'>8</div> | GPIO0_D4 / JTAG_TCK_M1 / UART0_TX_M0 | 28 |
| — | GND | <div className='black'>9</div> | <div className='green'>10</div> | GPIO0_D5 / JTAG_TMS_M1 / UART0_RX_M0 | 29 |
| — | NC | <div className='black'>11</div> | <div className='green'>12</div> | GPIO0_C6 / SPI0_CSN0_M0 / I2C3_SCL_M1 / SAI0_SCLK_M1 | 22 |
| — | NC | <div className='black'>13</div> | <div className='black'>14</div> | GND | — |
| — | NC | <div className='black'>15</div> | <div className='green'>16</div> | GPIO2_B7 / I2C8_SDA_M2 / UART8_CTSN_M1 / UART7_RX_M0 / SAI0_LRCK_M0 | 79 |
| — | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | GPIO2_B6 / I2C8_SCL_M2 / UART8_RTSN_M1 / UART7_TX_M0 / SAI0_SCLK_M0 | 78 |
| 149 | GPIO4_C5 / PWM2_CH5_M1 / UART6_RX_M3 / SPI4_MOSI_M0 / I2C3_SDA_M3 / SAI4_SDO_M2 | <div className='green'>19</div> | <div className='black'>20</div> | GND | — |
| 150 | GPIO4_C6 / PWM2_CH2_M1 / CAN1_TX_M1 / SPI4_MISO_M0 / I2C6_SCL_M3 / SAI4_SDI_M2 | <div className='green'>21</div> | <div className='green'>22</div> | SARADC_VIN4 | — |
| 151 | GPIO4_C7 / PWM2_CH3_M1 / CAN1_RX_M1 / SPI4_CLK_M0 / I2C6_SDA_M3 / SAI4_SCLK_M2 | <div className='green'>23</div> | <div className='green'>24</div> | GPIO4_C4 / PWM2_CH6_M1 / UART6_TX_M3 / SPI4_CSN0_M0 / I2C3_SCL_M3 / DP_HPDIN_M0 / SAI4_LRCK_M2 | 148 |
| — | GND | <div className='black'>25</div> | <div className='black'>26</div> | NC | — |
| 104 | GPIO3_B0 / PWM0_CH0_M3 / SPI2_MOSI_M2 / UART10_RX_M0 / SAI4_MCLK_M1 | <div className='green'>27</div> | <div className='green'>28</div> | GPIO2_D6 / PWM2_CH6_M2 / I3C1_SDA_PU_M0 / UART9_RTSN_M0 / SPDIF_RX0_M2 / SAI3_MCLK_M2 | 94 |
| 119 | GPIO3_C7 / SPI1_CLK_M2 / UART8_RTSN_M0 / SAI1_SCLK_M1 | <div className='green'>29</div> | <div className='black'>30</div> | GND | — |
| 124 | GPIO3_D4 / I2C3_SCL_M2 / SPI3_CLK_M1 / UART5_RX_M0 / SAI1_SDI1_M1 | <div className='green'>31</div> | <div className='black'>32</div> | NC | — |
| 95 | GPIO2_D7 / PWM2_CH7_M2 / SPI3_CSN1_M0 / UART9_CTSN_M0 / SPDIF_TX0_M2 / SAI0_SDO3_M0 | <div className='green'>33</div> | <div className='black'>34</div> | GND | — |
| 20 | GPIO0_C4 / PWM0_CH0_M0 / UART10_TX_M2 / PDM0_CLK0_M0 / SAI0_MCLK_M1 | <div className='green'>35</div> | <div className='green'>36</div> | GPIO0_C7 / SPI0_CLK_M0 / I2C3_SDA_M1 / SAI0_LRCK_M1 | 23 |
| 96 | GPIO3_A0 / I2C7_SCL_M1 / SPI3_CLK_M0 / UART3_TX_M0 / SAI3_SCLK_M2 | <div className='green'>37</div> | <div className='green'>38</div> | GPIO0_D0 / SPI0_MOSI_M0 / PDM0_SDI0_M0 / SAI0_SDI0_M1 | 24 |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | GPIO0_C5 / I3C0_SDA_PU_M0 / UART10_RX_M2 / DP_HPDIN_M1 / SAI0_SDO0_M1 | 21 |

</div>
</details>

<details>
    <summary>
        MIPI CSI0
    </summary>
0.5mm FPCコネクタ(J12)

| ピン | MIPI-CSI | 説明 |
 :--------: | :---------------------: | :--------: | 
|1,4,7,10,13,16,24,25,26,27,32,33        |  GND       |   電源グランドと信号グランド |
|2     | MIPI_DPHY_CSI1_RX_D3N   |     MIPI RX レーン 3 の出力 N |
|3     | MIPI_DPHY_CSI1_RX_D3P   |   MIPI RX Lane3 iuput P |
|5     | MIPI_DPHY_CSI1_RX_D2N |   MIPI RX レーン 2 の出力 N |
|6     | MIPI_DPHY_CSI1_RX_D2P|   MIPI RX レーン 2 の出力 P |
|8     | MIPI_DPHY_CSI2_RX_CLKN|   MIPI RX クロック入力 N |
|9     | MIPI_DPHY_CSI2_RX_CLKP |   MIPI RX クロック iuput P |
|11    |  MIPI_DPHY_CSI1_RX_D1N |   MIPI RX レーン 1 の入力 N |
|12    | MIPI_DPHY_CSI1_RX_D1P |   MIPI RX レーン 1 の出力 P |
|14    | MIPI_DPHY_CSI1_RX_D0N|    MIPI RX レーン 0 の iuput N |
|15    | MIPI_DPHY_CSI1_RX_D0P |    MIPI RX レーン 0 の iuput P |
|17    | MIPI_DPHY_CSI1_RX_CLKN|   MIPI RX クロック入力 N |
|18    | MIPI_DPHY_CSI1_RX_CLKP|  MIPI RX クロック iuput P |
|19    | MIPI_CSI1_RX_XVS        |    |
|20    | MIPI_DPHY_CSI2_CAM_CLKOUT_CON |    1.8V、センサーのクロック出力 |
|21    | MIPI_CSI1_RX_XHS        |    |
|22    | MIPI_DPHY_CSI1_CAM_CLKOUT |   1.8V、センサーのクロック出力 |
|23    | MIPI_DPHY_CSI1_PDN_H(GPIO3_D0) |    1.8V, GPIO |
|24    | I2C5_SCL_M3_MIPI_CSI1 |   1.8V、I2C クロック、sige5 の 2.2K で 1.8V にプルアップ |
|25    | I2C5_SDA_M3_MIPI_CSI1 |  1.8V、I2C クロック、sige5 の 2.2K で 1.8V にプルアップ |
|26    | MIPI_DPHY_CSI2_PDN_H(GPIO3_C7)|  1.8V, GPIO |
|27    | MIPI_DPHY_CSI1/2_RST(GPIO3_C6)|   3.3V, GPIO |
|28,29 | VCC_RX|   3.3V 出力 |
|30,31 | VCC_5V0|   5V 出力 |
</details>

<details>
    <summary>
        MIPI CSI1
    </summary>
0.5mm FPCコネクタ(J25)

|ピン |   MIPI-CSI |   説明   |
|:--------: | :---------------------: | :--------: | 
|1,4,7,10,13,16,24,25,26,27,32,33        |  GND       |   電源グランドと信号グランド |
|2     | MIPI_DPHY_CSI1_RX_D3N   |     MIPI RX レーン 3 の出力 N |
|3     | MIPI_DPHY_CSI1_RX_D3P                  |   MIPI RX Lane3 iuput P |
|5          | MIPI_DPHY_CSI1_RX_D2N |   MIPI RX レーン 2 の出力 N |
|6          | MIPI_DPHY_CSI1_RX_D2P|   MIPI RX レーン 2 の出力 P |
|8          | MIPI_DPHY_CSI2_RX_CLKN|   MIPI RX クロック入力 N |
|9         | MIPI_DPHY_CSI2_RX_CLKP |   MIPI RX クロック iuput P |
|11         |  MIPI_DPHY_CSI1_RX_D1N |   MIPI RX レーン 1 の入力 N |
|12         | MIPI_DPHY_CSI1_RX_D1P |   MIPI RX レーン 1 の出力 P |
|14         | MIPI_DPHY_CSI1_RX_D0N|    MIPI RX レーン 0 の iuput N |
|15         | MIPI_DPHY_CSI1_RX_D0P |    MIPI RX レーン 0 の iuput P |
|17         | MIPI_DPHY_CSI1_RX_CLKN|   MIPI RX クロック入力 N |
|18         | MIPI_DPHY_CSI1_RX_CLKP|  MIPI RX クロック iuput P |
|19         | MIPI_CSI1_RX_XVS        |    |
|20         | MIPI_DPHY_CSI2_CAM_CLKOUT_CON |    1.8V、センサーのクロック出力 |
|21         | MIPI_CSI1_RX_XHS        |    |
|22         | MIPI_DPHY_CSI1_CAM_CLKOUT |   1.8V、センサーのクロック出力 |
|23         | MIPI_DPHY_CSI1_PDN_H(GPIO3_D0) |    1.8V, GPIO |
|24         | I2C5_SCL_M3_MIPI_CSI1 |   1.8V、I2C クロック、sige5 の 2.2K で 1.8V にプルアップ |
|25         | I2C5_SDA_M3_MIPI_CSI1 |  1.8V、I2C クロック、sige5 の 2.2K で 1.8V にプルアップ |
|26         | MIPI_DPHY_CSI2_PDN_H(GPIO3_C7)|  1.8V, GPIO |
|27         | MIPI_DPHY_CSI1/2_RST(GPIO3_C6)|   3.3V, GPIO |
|28,29      | VCC_RX|   3.3V 出力 |
|30,31      | VCC_5V0|   5V 出力 |
</details>

<details>
    <summary>
       MIPI DSI
    </summary>
0.5mm FPCコネクタ(J23)

|ピン |   MIPI-DSI  |   説明     |
 :--------: | :---------------------: | :--------: | 
|1,4,7,10,13,16,27,33,34      | GND                |   電源および信号グランド | 
|2                            | MIPI_DPHY_DSI_TX_D0N  |  MIPI1 TX レーン 0 出力 N | 
|3                            | MIPI_DPHY_DSI_TX_D0P      |   MIPI1 TX レーン 0 出力 P |
|5                            | MIPI_DPHY_DSI_TX_D1N        |    MIPI1 TX レーン 1 出力 N |
|6                            | MIPI_DPHY_DSI_TX_D1P         |   MIPI1 TX レーン 1 出力 P | 
|8                            | MIPI_DPHY_DSI_TX_CLKN   |   MIPI1 TX クロック出力 N | 
|9                            | MIPI_DPHY_DSI_TX_CLKP           |    MIPI1 TX クロック出力 P |
|11                           | MIPI_DPHY_DSI_TX_D2N                |   MIPI1 TX レーン 2 出力 N |
|12                           | MIPI_DPHY_DSI_TX_D2P                |   MIPI1 TX レーン 2 出力 P |
|14                           | MIPI_DPHY_DSI_TX_D3N |   MIPI1 TX レーン 3 出力 N | 
|15                           | MIPI_DPHY_DSI_TX_D3P |   MIPI1 TX レーン 3 出力 P | 
|17                           | LCD_BL_PWM1_CH1_M0  |   1.8V, GPIO/PWM |
|18,19                        | VCC3V3_LCD |   3.3V 出力 | 
|20                           | LCD_RESET|   1.8V, GPIO |
|21                           | /NC |   接続がありません | 
|22                           | LCD_BL_EN_H  |   3.3V, GPIO |
|23                           | I2C0_SCL_M1_TP |  1.8V、I2C クロック、sige5 の 2.2K で 1.8V にプルアップ |
|24                           | I2C0_SDA_M1_TP |  1.8V、I2C データ、sige5 の 2.2K で 1.8V にプルアップ |
|25                           | TP_INT_L   |    1.8V, GPIO |
|26                           | TP_RST_L  |   1.8V, GPIO |
|28,29                        | VCC5V0_LCD |  5V 出力 |
|31,32                        | VCC_1V8 |  1.8V 出力 |

</details>

<details>
    <summary>
        FAN
    </summary>
0.8mmコネクタ(CN32)

|ピン |割り当て |   説明 |
 :--------: | :---------: | :--------: | 
|1    | VCC_5V0 | 5V 出力 |
|2    | GND | GND |
|3 | FANスイッチリターン | PWM スイッチ付きローサイドリターン、スタンドアロンロジックではない PWM 出力 |
</details>

<details>
    <summary>
        HPOUT
    </summary>
0.8mmコネクタ(CN2)

|ピン        | 割り当て  | 説明|
 :--------: | :---------: | :--------: | 
|1          | AOR         | 右チャンネル      |
|2          | AOL         | 左チャンネル      |
|3          | GND         | GND          |
</details>

<details>
    <summary>
        VRTC
    </summary>
0.8mmコネクタ(J26)

|ピン        | 割り当て  | 説明|
 :--------: | :---------: | :--------: | 
|1          | +         | 正極      |
|2          | -         | マイナス極    |
</details>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## 開発資料 {#resourcess}

### SDKソースコード {#sdk-source-code}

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
            <h2>カーネル</h2>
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
            <h2> ユーブート</h2>
            <p>ArmSoM/u-boot</p>
        </div>
    </div>
</a>
</div>

 
### 公式画像 {#official-image}

ArmSoM は、次の公式システム イメージを提供します。共有ドライブ内の一致する製品フォルダーとイメージ バージョンを選択します。 [画像をフラッシュする方法](/getting-start/flash-img)📤

#### ダウンロード {#download}

以下のシステムは、ArmSoM 公式によってテストおよび検証されています。

ネットワークディスクアドレス: 
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Googleドライブのリンク</span>
</a>

| ロゴ  | 説明  | ダウンロード|
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 Sige5:** <br/>Debian 12 (本の虫) システム イメージ。共有ドライブ内の一致する製品フォルダーを開きます。利用可能なバージョンとデスクトップのバージョンがそこにリストされています。 | [Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **Sige5 の Android14 :** <br/>最新の OS アップグレードにより、デバイスをより個人的なものにし、保護し、アクセスしやすくします。写真品質の向上、新しいテーマ、AI 生成の壁紙。あなたの健康、安全、データに関するプライバシーの最新情報。そしてアクセシビリティ機能も拡張されました。 | [Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 Sige5 の LTS:** <br/>Ubuntu 22.04 LTS (Jammy Jellyfish) システムのイメージ。共有ドライブの製品フォルダーにある一致するイメージを選択します。 | [Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### サードパーティシステム   {#third-party-system}

| ロゴ  | 説明  | ダウンロード|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian の Sige5 :** <br/>  Armbian は、さまざまなシングルボード コンピューター用の可変ユーザー空間構成で、動作するカーネルを備えたすぐに使用できるイメージを作成できるコンピューティング ビルド フレームワークです。サポートされている一部のボードに対してさまざまな事前ビルド イメージが提供されます。これらは通常、Debian または Ubuntu のフレーバーが付いています。 | [アルビアンイメージ](https://armbian.com/boards/armsom-sige5)     |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **Sige5 用の ubuntu-rockchip :** <br/> このプロジェクトは、Rockchip RK3588 デバイスにデフォルトの Ubuntu エクスペリエンスを提供することを目的としています。使い慣れた環境用の Ubuntu サーバーまたはデスクトップ イメージを今すぐ始めてください。 | [ubuntu-rockchip イメージ](https://github.com/Joshua-Riek/ubuntu-rockchip/releases)      |
|[レデ](https://github.com/coolsnowwolf/lede) | **Sige5 のリード:** <br/>lede は、強力なネットワーク コンポーネントと拡張性を備えた、高度にモジュール化された自動化された組み込み Linux システムです。 |[Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |

### ハードウェアリソース  {#hardware-resources}

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>Sige5 SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Sige5 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>Sige5 SMD</h2>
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
<a href="https://www.printables.com/model/1234582-armsom-sige7-case" class="card-link">
    <div class="card">
        <div class="icon">
            <i>💡</i>
        </div>
        <div class="content">
            <h2>ケース3D</h2>
        </div>
    </div>
</a>
</div>

<!-- SIGE_MANUAL_START -->
<span id="sige-manual" />

:::note

Sige ファミリの完全なマニュアルは以下に含まれています。インターフェイスはモデルによって異なります。このページのハードウェア仕様を使用して、該当するセクションを選択してください。元のモデルのラベルと例は保持されます。

:::

<span id="product-manual" className="armsom-section-anchor" />

## Sige5 ユーザーマニュアル {#sige-manual-sige-family-user-manual}

Sige ユーザー マニュアルは、ユーザーが Sige 製品の基本的な使用法と、ArmSoM-Sige🚀 の使用を開始するために必要な準備を理解するのに役立ちます。

<details>
    <summary>
       Sige7/5/3/1の仕様比較
    </summary>

|        | Sige7  | Sige5 | Sige3 |Sige1 |
| --------- | ----- | --- |--- | --- | 
| SoCプロセス | 8nm | 8nm | 22nm | 28nm |  
| CPU | Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz および Cortex-A55 x4 @1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz および Cortex-A53 x4 @1.8GHz  | Rockchip RK3568B2 <br/> Cortex-A55 x4 @2GHz | Rockchip RK3528 <br/> Cortex-A53 x4 @2GHz | 
| GPU | ARM マリ-G610 MP4  | ARM マリ G52 MC3 GPU | アームマリ‑G52‑2EE | ARM マリ-450 GPU |
| NPU | 6TOPS@INT8(3 NPUコア)  | 6TOPS@INT8(2 NPUコア) | 1TOP@INT8 | - |
| RAM | 4GB/8GB/16GB/32GB 64ビット LPDDR4x | 4/8/16GB 32ビット LPDDR4x | 2/4GB 32ビット LPDDR4x |  2/4GB 32ビット LPDDR4x|
| eMMC| 64GB/128GB eMMC | 32/128GB eMMC| 32GB eMMC | 8 eMMC |
| TFカード | Molex スロット、仕様バージョン 2.x/3.x/4.x(SDSC/SDHC/SDXC)| はい| はい |   はい|
| 出力 | 1x HDMI 2.1、8K@60fps をサポート <br/> 1x MIPI DSI 最大 4K@60fps <br/> 1x DP 1.4 〜 8K@30fps | 1x HDMI 2.1、4K@120fps をサポート <br/> 1x MIPI DSI、最大 2K@60fps <br/>  1x DP1.4、最大4K@120fps | 1x MIPI DSI 最大 2K@60fps <br/> 1x HDMI OUT2.0、4K@60fps をサポート |  1x HDMI OUT2.0b、4K@60fps をサポート|
| デコーダ |  8K@60fps H.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8|  H.264、H.265、VP9、AV1、AVS2など8K@30fpsor4K@120fpsまで| 4KP60 H.265/H.264/VP9  |  H.265、H.264、AVS2 4K@60fps|
| エンコーダ | 8K@30fps H.265 / H.264| H.264 および H.265 から 4K@60fps| 1080P60 H.264/H.265 | H.264 および H.265 to1080@60fps|
| Wi-Fi | AP6275P Wi-Fi 6 モジュール <br/> 802.11a/b/g/n/ac/ax、2T2R MIMO (RSDB 付き) | SYN43752 Wi-Fi 6 モジュール <br/> 802.11a/b/g/n/ac/ax、2T2R MIMO (RSDB 付き) |   SYN43752 Wi-Fi 6 モジュール <br/> 802.11a/b/g/n/ac/ax、2T2R MIMO (RSDB 付き) | SYN43752 Wi-Fi 6 モジュール <br/> 802.11a/b/g/n/ac/ax、2T2R MIMO (RSDB 付き)|
| PCIE | PCIe 3.0 4 レーン <br/> M.2 キー M 2280 NVMe SSD 対応 | PCIe 2.1 1 レーン <br/> M.2 キー M 2280 NVMe SSD 対応 | PCIe 3.0 2 レーン <br/> M.2 キー M 2280 NVMe SSD 対応 |  - |
| イーサネット | 2x 2.5G イーサネット |   2x ギガビット イーサネット| ギガビット イーサネット & 2.5G イーサネット| ギガビット イーサネット & 2.5G イーサネット|
| USB ホスト | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 1x USB 3.0 & 1x USB 2.0  | 2x USB 2.0|
| USB-C | 1x USB-C 電源ジャック & 1x USB Type-C 3.0（DP1.4/OTG） | 1x USB-C 電源ジャック & 1x USB Type-C 3.0（DP1.4/OTG）| 1x USB-C 電源ジャック & 1x USB3.0 OTG |  1x USB-C 電源ジャック & 1x USB2.0 OTG|
| MIPI CSI/DSI | 2x 4 レーン MIPI CSI <br/> 1x 4 レーン MIPI DSI | 2x 4 レーン MIPI CSI <br/> 1x 4 レーン MIPI DSI | 1x 4 レーン MIPI CSI <br/> 1x 4 レーン MIPI DSI  |   -|
| 40-PIN ヘッダー| はい | はい | はい | はい |
| LED | 2x LED | 2x LED |2x LED |  2x LED|
|基板寸法| 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm |

</details>

<!-- ## Comparison of Sige7/5 and RPI5 Specifications
|        | Sige7  | Sige5 | Raspberry Pi5 |
| --------- | ----- | --- |--- | 
| SoC Process | 8nm | 8nm | 16nm |
| CPU | Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz and Cortex-A55 x4 @1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz and Cortex-A53 x4 @1.8GHz  | BCM2712 Cortex-A76x4 @2.4GHz |
| GPU | ARM Mali-G610 MP4  | ARM Mali G52 MC3 GPU |VideoCore VII GPU @ 800 MHz| 
| NPU | 6TOPS@INT8(3 NPU core)  | 6TOPS@INT8(2 NPU core) | - |
| RAM | 4GB/8GB/16GB/32GB 64-bit LPDDR4x | 4/8/16GB 32-bit LPDDR4x | 1/2/4/8 GB LPDDR4X-4267 SDRAM |
| eMMC| 64GB/128GB eMMC | 32/128GB eMMC | - | 
| TF Card | Molex Slot, Spec Version 2.x/3.x/4.x(SDSC/SDHC/SDXC)| Yes| Yes|
| Output | 1x HDMI 2.1, supports 8K@60fps <br/> 1x MIPI DSI up to 4K@60fps <br/> 1x DP 1.4 up to 8K@30fps | 1x HDMI 2.1, supports 4K@120fps <br/> 1x MIPI DSI, up to 2K@60fps <br/>  1x DP1.4, up to 4K@120fps | Dual 4kp60 HDMI display output|
| Decoder |  8K@60fps H.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8|  H.264, H.265, VP9, AV1 and AVS2 etc. up to 8K@30fps or4K@120fps| 4kp60 HEVC decoder|
| Encoder | 8K@30fps H.265 / H.264| H.264 and H.265 up to 4K@60fps| - |
| Wi-Fi | AP6275P Wi-Fi 6 Module <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO with RSDB | SYN43752 Wi-Fi 6 Module <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO with RSDB | Dual-band 802.11ac Wi-Fi 5|
| PCIE | PCIe 3.0 4-lanes <br/> M.2 Key M 2280 NVMe SSD Supported | - | 
| Ethernet | 2x 2.5G Ethernet | 2x Gigabit Ethernet| Gigabit Ethernet|
| USB Host | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 2× USB 3.0 (capable of simultaneous full throughput) <br/> 2× USB 2.0 |
| USB-C | 1x USB-C Power jack & 1x USB Type-C 3.0（DP1.4/OTG） | 1x USB-C Power jack & 1x USB Type-C 3.0（DP1.4/OTG） | 1x USB-C Power jack | 
| MIPI CSI/DSI | 2x 4-lane MIPI CSI <br/> 1x 4-lane MIPI DSI | 2x 4-lane MIPI CSI <br/> 1x 4-lane MIPI DSI | Dual 4-lane MIPI CSI/DSI transceivers |
| 40-PIN Header| yes | yes | yes | 
| LEDs | 2x LEDs | 2x LEDs | - | 2x LEDs|
|Board Dimensions| 92mm × 62mm | 92mm × 62mm | 85.0 x 56.0 mm |  -->

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#sige-manual-doc-section-1">はじめに</a><a href="#sige-manual-doc-section-2">書き込み方法の選択</a><a href="#sige-manual-doc-section-3">インターフェースの使用法</a><a href="#sige-manual-doc-section-4">CPU/GPU/NPU/DDR</a></nav>

<span id="sige-manual-doc-section-1" className="armsom-section-anchor" />

### はじめに {#sige-manual-getting-started}

起動可能なシステムがインストール済みの場合は、電源と、利用方法に応じた機器を用意します。新規インストール時は eMMC または microSD を選び、お使いのモデル用のイメージをダウンロードします。

#### 必要なツール {#sige-manual-tools-required}

| 用途 | 用意するもの |
| --- | --- |
| eMMC への書き込み | パソコンとデータ通信対応の USB-C ケーブル。パソコンをボードの USB-C OTG ポートに接続します。 |
| microSD からの起動 | パソコン、カードリーダー、容量 8 GB 以上で Class 10 以上の microSD（TF）カード。 |
| デスクトップで使用 | HDMI モニターとケーブル、USB キーボード、マウス。 |
| SSH でリモート接続 | 初期設定でホスト名とユーザーアカウントを設定し、ネットワークを構成して SSH を有効にします。有線接続の場合は LAN ケーブルを用意します。 |

**ArmSoM で動作確認した SanDisk 製カード**

Class 10 の 8 GB カード、開発用の 32 GB カード、連続運転用のドライブレコーダー・監視カメラ向け 32 GB カード、Class 10 の 128 GB microSDXC カード（48 MB/s）。

**必要に応じて用意する周辺機器**

- MIPI カメラや画面を接続する場合は、[Camera Module 1](./armsom-camera-module1) や [Display 10 HD](./armsom-display-10-hd) を使用できます。
- オーディオケーブル、RTC バッテリー、ファンは必要に応じて、それぞれに対応する 0.8 mm ピッチの垂直コネクターに接続します。

#### 電源 {#sige-manual-power-supply}

以下の表は、ArmSoM-Sige シリーズに電力を供給するために必要な電力仕様を示しています。正しい電力モードを提供する高品質の電源を使用できます。

| モデル    | 推奨電力（電圧/電流） | パワーモード |
| -------- | ---------------------------------- | ---------- |
| Sige7    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-PD     |
| Sige5    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-PD     |
| Sige3    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-PD     |
| Sige1    | 5V/2.5A, 12V/2A                    | 非PD     |

電源を「PD Only」というラベルの付いたポートに挿入します。必ず正しいポートを使用してください。

<span id="doc-section-6" className="armsom-section-anchor" />

#### 付属品 {#accessories}

ArmSoM-Sige 用に設計された公式アクセサリは、コンピュータから最適なパフォーマンスを実現できるようにすることを目的としています。

<div class="cards cards--two-column">
<a href="./armsom-camera-module1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-camera-module1-real.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>カメラモジュール 1</h2>
        <p>OV13850 センサーと互換性のあるカメラ モジュール 1 は、低電力カメラ モジュールです。</p>
    </div>
</div>
</a>
<a href="./armsom-display-10-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-10hd.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>ディスプレイ-10-HD</h2>
        <p>10.1 インチのタッチスクリーン ディスプレイは、エンターテイメント システムや情報ダッシュボードなどのインタラクティブなプロジェクトに最適です。</p>
    </div>
</div>
</a>
<a href="./sige-diy-case1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/sige-diy-case.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Sige DIY ケース 1</h2>
        <p>高品質の構造とクリーンでミニマルなデザインを組み合わせた金属製の筐体が高級感を与えます。</p>
    </div>
</div>
</a>
<a href="./sige-active-cooling-kit#sige-blower" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/sige-active-cooling-fan-real.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>アクティブ冷却キット</h2>
        <p>アクティブ冷却キットにより、最も要求の厳しいタスクでも Sige がスムーズに動作します。</p>
    </div>
</div>
</a>
</div>

<span id="sige-manual-doc-section-2" className="armsom-section-anchor" />

### 書き込み方法の選択 {#sige-manual-image-flashing}

<FlashOptions />

## インターフェースと性能のテスト {#interface-performance-tests}

<span id="sige-manual-doc-section-3" className="armsom-section-anchor" />

### インターフェースの使用法 {#sige-manual-interface-usage}

ArmSoM-Sige 製品を初めて使用する場合は、以下の内容をよりよく理解するために、各製品のハードウェア インターフェイスに慣れてください。

| ハードウェアインターフェース | [Sige7](./armsom-sige7#hardware-interface) | [Sige5](./armsom-sige5#hardware-interface) | [Sige1](./armsom-sige1#hardware-interface) |
| ------------------ | ------------------------------------------ | ----------------------------------------- | ----------------------------------------- |

#### デバッグシリアルポート {#sige-manual-debug-serial-port}

USB を次のように TTL シリアル ケーブルに接続します。

![armsom-sige7-debug](/img/sige/armsom-sige7-debug.png)

<div className="armsom-image-caption">armsom-sige7-デバッグ</div>


| Sige7/5/3/1       | 接続 | シリアルモジュール |
| ----------------- | ---------- | ------------- |
| **GND** (ピン6)   | --->       | GND           |
| **TX** (ピン8)    | --->       | RX            |
| **RX** (ピン10)   | --->       | TX            |

#### イーサネットポート {#sige-manual-ethernet-port}

1. まず、ネットワーク ケーブルの一端を ArmSoM-SigeX のイーサネット ポートに接続し、もう一端をルーターに接続します。ネットワークが機能していることを確認してください。
2. システムの起動後、追加の設定を行わなくても、DHCP 経由で IP アドレスがイーサネット ポートに自動的に割り当てられます。
3. ArmSoM-SigeX Linux システムの IP アドレスを確認するには、次のコマンドを使用します。

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host
       valid_lft forever preferred_lft forever
2: enP4p65s0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether c6:9c:b0:7e:2b:1f brd ff:ff:ff:ff:ff:ff permaddr aa:a6:84:1b:0d:21
    inet 192.168.10.54/24 brd 192.168.10.255 scope global dynamic noprefixroute enP4p65s0
       valid_lft 86221sec preferred_lft 86221sec
    inet6 fe80::5bb0:d96f:926d:b334/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
3: enP2p33s0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether be:ed:22:01:47:d9 brd ff:ff:ff:ff:ff:ff permaddr a2:fb:fa:79:de:fb
4: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state DORMANT group default qlen 1000
    link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
```

ArmSoM-SigeX 起動後に IP アドレスを確認するには 3 つの方法があります。

- HDMI モニターを接続し、システムにログインし、ターミナル コマンドを使用します。 `ip a` IP アドレスを表示します。
- を使用します。 [デバッグシリアルポート](#sige-manual-debug-serial-port) ターミナルを入力して、 `ip a` IPアドレスを確認するコマンドです。
- デバッグ シリアル ポートも HDMI モニターも利用できない場合は、ルーターの管理インターフェイスを通じて ArmSoM-SigeX イーサネット ポートの IP アドレスを確認できます。ただし、この方法ではArmSoM-SigeX IP アドレスが表示されない場合があります。表示されない場合は、次のトラブルシューティング手順を試してください。
  - Linux システムが正常に起動したかどうかを確認してください。 ArmSoM-SigeX の緑色のライトが点灯している場合は、通常、システムが正しく起動していることを意味します。赤色のライトのみが点灯している場合、システムは正しく起動していません。
  - ネットワーク ケーブルがしっかりと接続されていることを確認するか、別のケーブルを試してください。
  - 別のルーターを使用してみてください。ルーターに関する一般的な問題には、IP アドレスを割り当てることができない、または IP アドレスを正しく割り当ててもルーターのインターフェイスに表示されないなどがあります。
  - 代替ルーターがない場合は、HDMI モニターまたはデバッグ シリアル ポートを使用して IP アドレスを確認します。

:::tip

DHCP が IP アドレスをArmSoM-SigeX に自動的に割り当てるには、追加の設定は必要ないことに注意してください。

:::

4. を使用します。 `ping` ネットワーク接続を確認するツール。

ネットワーク接続をテストするコマンドを以下に示します。停止することができます `ping` Ctrl+C ショートカットを使用してコマンドを実行します。

```bash
armsom@armsom:~$ ping www.baidu.com
PING www.a.shifen.com (183.2.172.185): 56 data bytes
64 bytes from 183.2.172.185: icmp_seq=0 ttl=53 time=8.370 ms
64 bytes from 183.2.172.185: icmp_seq=1 ttl=53 time=8.917 ms
64 bytes from 183.2.172.185: icmp_seq=2 ttl=53 time=8.511 ms
64 bytes from 183.2.172.185: icmp_seq=3 ttl=53 time=8.673 ms
^C
--- www.a.shifen.com ping statistics ---
4 packets transmitted, 4 packets received, 0% packet loss
round-trip min/avg/max/stddev = 8.370/8.618/8.917/0.203 ms
```

#### WIFI {#sige-manual-wifi}

ArmSoM-Sige シリーズ製品にはオンボード WIFI モジュールが付属しているため、外部ネットワーク デバイスは必要ありません。彼らは、 [標準4世代アンテナ](https://www.armsom.org/product-page/sige7-metal-shell).

**サーバーイメージのコマンドライン経由でWIFIに接続する**

1. まず、次のいずれかの方法を使用して、Linux システムにログインします。
   - ArmSoM-SigeX がネットワーク ケーブルに接続されている場合、SSH 経由でリモート ログインできます。
   - ArmSoM-SigeX がデバッグシリアルポート経由で接続されている場合は、シリアル端末を使用して Linux システムにログインします。
   - ArmSoM-SigeX が HDMI モニターに接続されている場合、HDMI ディスプレイ経由で Linux システムにログインできます。

2. を使用します。 `nmcli dev wifi` 利用可能な WIFI ホットスポットをスキャンするコマンド:

   ```bash
   # 1. Enable WIFI
   armsom@armsom:~$ nmcli r wifi on
   # 2. Scan for WIFI
   armsom@armsom:~$ nmcli dev wifi
   # 3. Connect to a WIFI network
   armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_password"
   ```

   ![wifi-nmcli-scan](/img/general-tutorial/wifi-nmcli-scan.png)

3. を使用します。 `nmcli` スキャンされた WIFI に接続するコマンド:

   - 交換する `wifi_name` 接続したいWIFIホットスポットの名前を入力します。
   - 交換する `wifi_password` WIFIホットスポットのパスワードを入力します。

   ```bash
   armsom@armsom:~$ nmcli dev wifi connect "ydtx_5G" password "ydtx123456"
   Device 'wlan0' successfully activated with "wlan0b6d10bba-e1d5-4b6d-a17f-7d5ab44bbb6f".
   ```

4. を使用します。 `ip addr show wlan0` WIFI IP アドレスを表示するコマンド:

   ```bash
   armsom@armsom:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86321sec preferred_lft 86321sec
       inet6 fe80::850d:3119:e0:afa3/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

5. を使用します。 `ping` WIFI ネットワーク接続をテストするコマンド。中断できます `ping` Ctrl+C ショートカットを使用したコマンド:

   ```bash
   armsom@armsom:~$ ping www.baidu.com
   PING www.a.shifen.com (183.2.172.185): 56 data bytes
   64 bytes from 183.2.172.185: icmp_seq=0 ttl=53 time=8.370 ms
   64 bytes from 183.2.172.185: icmp_seq=1 ttl=53 time=8.917 ms
   64 bytes from 183.2.172.185: icmp_seq=2 ttl=53 time=8.511 ms
   64 bytes from 183.2.172.185: icmp_seq=3 ttl=53 time=8.673 ms
   ^C
   --- www.a.shifen.com ping statistics ---
   4 packets transmitted, 4 packets received, 0% packet loss
   round-trip min/avg/max/stddev = 8.370/8.618/8.917/0.203 ms
   ```

**サーバーイメージ上のGUI経由でWIFIに接続する**

1. 次のいずれかの方法を使用して、Linux システムにログインします。
   - 開発ボードがネットワーク ケーブルに接続されている場合は、SSH 経由でリモート ログインできます。
   - 開発ボードがデバッグ シリアル ポート経由で接続されている場合は、シリアル ターミナルを使用して Linux システムにログインします (minicom はグラフィカル インターフェイスを表示できないため、シリアル ソフトウェアには MobaXterm を使用します)。
   - 開発ボードが HDMI モニターに接続されている場合は、HDMI ディスプレイを介して Linux システムにログインします。

2. を入力してください `nmtui` 端末でコマンドを実行して、WIFI 接続インターフェイスを開きます。

   ![wifi-nmcli](/img/general-tutorial/wifi-nmcli.png)

   ```bash
   armsom@armsom:~$ nmtui
   ```

3. 「接続をアクティブにする」を選択し、Enter キーを押します。

   ![wifi-nmcli-connect](/img/general-tutorial/wifi-nmcli-connect.png)

4. 接続するWIFIホットスポットを選択し、パスワードを入力します。接続が成功すると、接続された WIFI 名の横にアスタリスク「*」が表示されます。

   ![wifi-nmcli-success](/img/general-tutorial/wifi-nmcli-success.png)

5. を使用します。 `ip addr show wlan0` WIFI IP アドレスを表示するコマンド:

   ```bash
   armsom@armsom:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86316sec preferred_lft 86316sec
       inet6 fe80::a422:3494:3147:92d/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

6. を使用します。 `ping` WIFI ネットワーク接続をテストするコマンド。中断できます `ping` Ctrl+C ショートカットを使用したコマンド:

   ```bash
   armsom@armsom:~$ ping www.baidu.com
   PING www.a.shifen.com (183.2.172.185): 56 data bytes
   64 bytes from 183.2.172.185: icmp_seq=0 ttl=53 time=8.370 ms
   64 bytes from 183.2.172.185: icmp_seq=1 ttl=53 time=8.917 ms
   64 bytes from 183.2.172.185: icmp_seq=2 ttl=53 time=8.511 ms
   64 bytes from 183.2.172.185: icmp_seq=3 ttl=53 time=8.673 ms
   ^C
   --- www.a.shifen.com ping statistics ---
   4 packets transmitted, 4 packets received, 0% packet loss
   round-trip min/avg/max/stddev = 8.370/8.618/8.917/0.203 ms
   ```

**デスクトップイメージのテスト方法**

1. デスクトップのネットワーク構成アイコンをクリックします (WIFI のテスト中はネットワーク ケーブルを接続しないように注意してください)。
2. WIFI に接続した後、ブラウザを開いてインターネットにアクセスできるかどうかを確認します。

   ![wifi-desktop-set](/img/general-tutorial/wifi-desktop-set.png)

**ネットワーク設定**
<div class="cards">
<a href="./getting-start/startup/#3-login-method" class="card-link">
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

#### BT {#sige-manual-bt}

```
# 1. Activate bluetooth  
armsom@armsom:~$ service bluetooth start
# 2. Enter to bluetoothctl
armsom@armsom:~$ bluetoothctl
# 3. Input the below commands to connect
armsom@armsom:~$ power on
armsom@armsom:~$ agent on
armsom@armsom:~$ default-agent
armsom@armsom:~$ scan on
armsom@armsom:~$ pair yourDeviceMAC
```
#### HDMI {#sige-manual-hdmi}

| モデル | Sige7 | Sige5 | Sige3 | Sige1 |
| ----- | ----- | ----- | ----- | ----- |
| 解像度 | 8Kp60 | 4Kp120 | 4Kp60 | 4Kp60 |

1. HDMI ケーブルを使用して、ArmSoM-Sige をHDMI ディスプレイに接続します。
2. Linux システムを起動した後、HDMI ディスプレイに画像が表示される場合、HDMI インターフェイスは正しく機能しています。

:::tip

多くのラップトップは、HDMI ポートを備えていますが、通常は HDMI 出力のみを備え、HDMI 入力をサポートしていないことに注意してください。これは、ラップトップの画面に別のデバイスからの HDMI 出力を表示できないことを意味します。開発ボードの HDMI をラップトップの HDMI ポートに接続する前に、ラップトップが HDMI の機能をサポートしていることを確認してください。ディスプレイが表示されない場合は、まずシステムがデスクトップ バージョンであるかどうかを確認してください。サーバーのバージョンでは端末のみが表示される場合があります。

:::

##### HDMI ～ VGA ディスプレイテスト {#sige-manual-hdmi-to-vga-display-test}
1. 必要な付属品:
- HDMI→VGAコンバータ
- VGA ケーブルと VGA ポート付きディスプレイ

2. HDMI から VGA ディスプレイへのテストを以下に示します。

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip

HDMI から VGA への変換を使用する場合、ArmSoM-Sige 製品またはLinux システムに追加の構成は必要ありません。問題が発生した場合は、HDMI - VGA コンバーター、VGA ケーブル、ディスプレイに問題がないか確認してください。

:::
#### USB {#sige-manual-usb}

| モデル | Sige7 | Sige5 | Sige3 | Sige1 |
| ----- | ----- | ----- | ----- | ----- |
| USB | 1x Type-C 3.0、1x USB3.0、1x USB2.0 | 1x Type-C 3.0、1x USB3.0、1x USB2.0 | 1x Type-C 3.0、1x USB3.0、1x USB2.0 | 2x USB2.0 |

:::info
情報
USB インターフェイスは、USB ハブを使用して拡張できます。

:::

##### USB マウスまたはキーボードのテスト {#sige-manual-testing-usb-mouse-or-keyboard}
1. USB キーボードを ArmSoM-Sige 製品の USB ポートに挿入します。
2. ArmSoM-Sige 製品をHDMI ディスプレイに接続します。
3. マウスまたはキーボードがシステムを正常に動作させる場合、USB インターフェイスは正しく動作しています (マウスはシステムのデスクトップ バージョンでのみ動作します)。

##### USB ストレージデバイスのテスト {#sige-manual-testing-usb-storage-device}
1. USB フラッシュ ドライブまたは USB 外付けハード ドライブを ArmSoM-Sige 製品の USB ポートに挿入します。
2. 次のコマンドを実行します。見たら `sdX` 出力に、USB ドライブが正常に認識されました。
```
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0  122880000 sda
```
3. を使用します。 `mount` USB ドライブをマウントするコマンド `/mnt` そして、USB ドライブ上のファイルを表示します。
```
armsom@armsom:~$ sudo mount /dev/sda1 /test/
```
4. 取り付け後は、 `df -h` USB ドライブの容量使用状況とマウント ポイントを確認するコマンド:
```
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /test
```

##### USB カメラ {#sige-manual-usb-camera}

1. UVC プロトコルをサポートするUSB カメラを準備し、ArmSoM-Sige 製品のUSB ポートに接続します。

2. `v4l2-ctl --list-devices` で USB カメラのキャプチャ用デバイスノードを確認します。この例では `/dev/video40` を使用します。
```
armsom@armsom:~$ v4l2-ctl --list-devices
Logitech HD Webcam C93 (usb-xhci-hcd.5.auto-1):
        /dev/video40
        /dev/video41
        /dev/media4
```

3. デスクトップ環境では、Cheese/guvcview で USB カメラを直接開けます。使い方は [ArmSoM カメラアプリケーション](../Advanced%20Manual/2.armsom-camera.md) を参照してください。

![sige-usb-cam](/img/general-tutorial/sige-usb-cam.webp)

<div className="armsom-image-caption">sige-usb-cam</div>

写真をキャプチャするには:
```bash
gst-launch-1.0 v4l2src device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw,format=NV12,width=1920,height=1080 ! jpegenc ! multifilesink location=/home/armsom/test.jpg;
```

ビデオを録画するには:
```bash
gst-launch-1.0 v4l2src num-buffers=512 device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw, format=NV12, width=1920, height=1080, framerate=30/1 ! tee name=t ! queue ! mpph264enc ! queue ! h264parse ! mpegtsmux ! filesink location=/home/armsom/test.mp4
```

キャプチャ用デバイスノードが対応する MJPEG の解像度とフレームレートを確認します。

```bash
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


#### M.2 キー M {#sige-manual-m2-key-m}

ArmSoM-Sige7/5/3 は、M.2 Key M コネクタを提供します。

- 製品の背面には M.2 Key M コネクタが付いています。このボードには、M.2 2280 NVMe SSD を導入するための標準 M.2 2280 取り付け穴が含まれています。  
  **<font color='red'>注: この M.2 インターフェイスは、M.2 SATA SSD をサポートしません。</font>**

```
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ mount /dev/nvme0n1 temp
```

#### オーディオ {#sige-manual-audio}

システムが認識している再生用のサウンドカードを確認します。

```bash
armsom@armsom:~$ aplay -l
**** List of PLAYBACK Hardware Devices ****
card 0: rockchipdp0 [rockchip-dp0], device 0: rockchip-dp0 spdif-hifi-0 [rockchip-dp0 spdif-hifi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
card 1: rockchiphdmi [rockchip-hdmi], device 0: rockchip-hdmi i2s-hifi-0 [rockchip-hdmi i2s-hifi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
card 2: rockchipes8388c [rockchip,es8388-codec], device 0: 2a610000.sai-ES8323 HiFi ES8323 HiFi-0 [2a610000.sai-ES8323 HiFi ES8323 HiFi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
```

システム付属のテスト音声を使い、左右のチャンネルを順番に1回ずつ確認します。`CARD=rockchipes8388c` で Sige5 のアナログ出力を指定します。

```bash
speaker-test -D plughw:CARD=rockchipes8388c,DEV=0 -c 2 -t wav -l 1
```

音声ファイルも再生できます。`/path/to/youraudio.wav` を実際のファイルパスに置き換えてください。 `plughw:2,0` は上の例のカード番号 2（`rockchipes8388c`）、デバイス番号 0 を指定します。

```bash
aplay -D plughw:2,0 /path/to/youraudio.wav
```

:::tip マイクの接続

基板にはマイク用のテストパッド `T34` と `T35` があります。内蔵オーディオコーデックで録音するには、外付けマイクをこの 2 つのパッドにはんだ付けする必要があります。ヘッドホン端子は再生専用です。

:::

#### FAN {#sige-manual-fan}

Sige5 には 5 V ファン用の 0.8 mm コネクタがあります。SDK の標準設定では、温度に応じてファンを自動制御します。温度しきい値と PWM の設定値は、カーネルやデバイスツリーの設定によって変わる場合があります。

| 温度範囲 | 状態 | PWM 値 |
| --- | --- | --- |
| 50 °C 未満 | 0 | 0 |
| 50 °C 以上 55 °C 未満 | 1 | 50 |
| 55 °C 以上 60 °C 未満 | 2 | 100 |
| 60 °C 以上 65 °C 未満 | 3 | 150 |
| 65 °C 以上 70 °C 未満 | 4 | 200 |
| 70 °C 以上 | 5 | 255 |

現在の PWM 値（0～255）を確認します。

```bash
cd /sys/devices/platform/pwm-fan/hwmon/hwmon*
cat pwm1
```

PWM 値を 255 に設定し、ファンを全速で試運転します。

```bash
echo 255 | sudo tee pwm1
```

試運転後は、最初に読み取った PWM 値に戻します。たとえば、読み取った値が `0` だった場合は、次のコマンドを実行します。

```bash
echo 0 | sudo tee pwm1
```

#### 40 PIN {#sige-manual-40-pin}

Sige 製品は、市場のほとんどのセンサーと互換性のある 40-PIN GPIO ヘッダーを提供します。   

##### 配線 - armbian の説明書 {#sige-manual-wiring-armbian-instructions}

からwiringOPコードをダウンロードします [配線アームビアン](https://github.com/ArmSoM/wiring-armbian).

- の出力をテストします。 `gpio readall` 以下に示すようなコマンド:

<details>
<summary>履歴出力 (別のボード; このボードのピン配置ではありません)</summary>

歴史的参照のために保持されます。配線には上記の40ピン表を使用してください。 wPiのインデックスはこのボードに対応したツールで確認してください。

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

</details>

- GPIO ピンを出力モードに設定します。 3 番目のパラメーターには、ピンに対応する wPi 番号が必要です。

```
armsom@armsom:~$ sudo gpio mode 2 out
```

- GPIO 端子を Low レベル出力に設定します。設定後、マルチメーターを使用してピンの電圧を測定できます。 0V と表示されていれば、低レベルが正常に設定されています。

```
armsom@armsom:~$ sudo gpio write 2 0
```

- GPIO端子をHighレベル出力に設定します。設定後、マルチメーターを使用してピンの電圧を測定できます。 3.3V と表示されていれば、高レベルが正常に設定されています。

```
armsom@armsom:~$ sudo gpio write 2 1
```

- 他のピンの設定方法も同様です。 wPi 番号を対応するピンの番号に変更するだけです。

#### RGB LED {#sige-manual-rgb-led}

Sige は、緑色 LED と赤色 LED の 2 つのユーザー インジケータ LED を備えています。 

- ユーザーの緑色の LED  
  デフォルトでは、実行中のカーネルを常に示します。   

- ユーザー赤色LED
  デフォルトではオフですが、ユーザーが制御できます。  

ユーザーはコマンドで制御できます。   

```  
armsom@armsom:~$ sudo su
armsom@armsom:~$ echo timer > /sys/class/leds/red/trigger
armsom@armsom:~$ echo activity > /sys/class/leds/red/trigger
```

#### RTC {#sige-manual-rtc}

- サイゲの特徴は、 **hym8563** RTCチップ。  
- まず、2 ピン ヘッダーを使用して RTC バッテリーを挿入し、RTC IC に電力を供給します。
- RTC バッテリーを RTC コネクタに保持し、作成された rtc hym8563 デバイスを確認する必要があることに注意してください。 

```bash 
armsom@armsom:~$ dmesg | grep rtc
[ 6.407133] rtc-hym8563 6-0051: rtc information is valid  
[ 6.412731] rtc-hym8563 6-0051: registered as rtc0  
[ 6.413779] rtc-hym8563 6-0051: setting system clock to 2022-06-22T01:22:26 UTC (1655860946)  
```

- rtc0 を見つけて、次のコマンドを使用してシステム時刻を設定し、rtc0 に同期します。  

```bash
armsom@armsom:~$ hwclock -r
2023-11-03 10:32:40.461910+00:00  
armsom@armsom:~$ date
Fri 3rd Nov 10:33:12 UTC 2023
armsom@armsom:~$ hwclock -w
armsom@armsom:~$ hwclock -r
armsom@armsom:~$ poweroff
```

- RTC バッテリーを 10+ 分間オフにし、バッテリーを再度挿入して Sige7 を起動し、RTC がシステム クロックと同期しているかどうかを確認します。   

```bash
armsom@armsom:~$ hwclock -r
2023-11-03 10:35:40.461910+00:00  
armsom@armsom:~$ date
Fri 3rd Nov 10:36:01 UTC 2023
```

#### MIPI-CSI {#sige-manual-mipi-csi}

| ポート | カメラモジュール | センサーの解像度とフレームレート |
| --- | --- | --- |
| MIPI-CSI0 · CAM0 (J12) | [ArmSoM Camera Module 1 (OV13850)](#sige-manual-using-armsom-camera-module1) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| MIPI-CSI0 · CAM0 (J12) | [SC132GS (DC132, カラー)](#sige-manual-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |
| MIPI-CSI1 · CAM1 (J25) | [ArmSoM Camera Module 1 (OV13850)](#sige-manual-using-armsom-camera-module1) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| MIPI-CSI1 · CAM1 (J25) | [SC132GS (DC132, カラー)](#sige-manual-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |

:::caution 注意

- **ケーブルの抜き差しは必ず電源を切ってから行ってください。** 基板の印字が異なる場合は J12（CAM0）、J25（CAM1）を基準にします。
- J12 で OV13850 を使う場合は `PWM2_CH6_M2`、J25 でカメラを使う場合は `UART2-M2` を無効にしてください。

:::

**コマンドラインでカメラを有効にする（全システム対応）**

起動設定ファイルで、使用するポートとモジュールに該当する行の先頭から `#` を削除し、同じポートのほかのカメラの行をコメントアウトします。

```bash
sudo nano /boot/uEnv/uEnvarmsom-sige5.txt
```

```ini
# MIPI-CSI0 · CAM0 (J12)
#dtoverlay=/dtb/overlay/rk3576-armsom-sige5-camera-ov13850-cs0-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3576-armsom-sige5-camera-sc132gs-cs0-overlay.dtbo

# MIPI-CSI1 · CAM1 (J25)
#dtoverlay=/dtb/overlay/rk3576-armsom-sige5-camera-ov13850-cs1-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3576-armsom-sige5-camera-sc132gs-cs1-overlay.dtbo
```

**グラフィカルメニュー · ArmSoM OS のみ**

端末で `sudo armsom-overlay` を実行します。↑/↓ と Space で対象ポートの現在の選択を解除し、新しいモジュールを選びます。Esc を押し、**Review** で **OK** を選んで Enter を押します。詳しくは[オーバーレイ設定ガイド](/advanced-manual/overlay#menu-config)をご覧ください。

どちらの方法でも、設定を保存したら `sudo reboot` を実行します。オーバーレイが見つからない場合は、ボードに対応するカーネルとデバイスツリーのファイルを更新してください。

<span id="camera-list" className="armsom-section-anchor" />

**カメラと映像ノードの確認**

```bash
armsom-camera list
```

<details>
<summary>出力例</summary>

```text
ov13850-m00  OV13850  J12  /dev/video31  /dev/v4l-subdev2
  2112x1568 @ 30 fps  (default 30 fps)
  4224x3136 @ 7.5 fps
sc132gs-m01  SC132GS  J25  /dev/video22  /dev/v4l-subdev7
  1080x1280 @ 15, 25, 30, 60, 120 fps  (default 60 fps)
  ISP scale (preview/photo/video only): 540x640@30, 540x640@60
```

</details>

機種とコネクタ番号から `/dev/videoN` を確認し、以下のコマンドのノードを置き換えます。同じ機種を 2 台接続した場合は、機種名の代わりに `list` に表示された ID または映像ノードを指定します。

<details>
<summary>カメラ用ツールのインストール（必要な場合）</summary>

`gst-launch-1.0` が見つからない場合は、次のコマンドを実行してください。

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

静止画と動画はデスクトップ版と Server 版で撮影できます。プレビューはデスクトップ専用です。`Ctrl+C` で終了します。 切り替える前にすべての撮影とプレビューを停止します。

##### ArmSoM Camera Module 1 (OV13850) {#sige-manual-using-armsom-camera-module1}

[ArmSoM Camera Module 1](/armsom-camera-module1)

**起動時の既定値 · 2112×1568 @ 30 fps**

自動露出でフレームレートが下がると、同じフレーム数の録画に時間がかかります。

<span id="sige-manual-capture-images-using-v4l2-ctl" className="armsom-section-anchor" />

**静止画を JPEG で保存**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video31 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850.jpg
```

<span id="sige-manual-record-video-using-gst-launch-10" className="armsom-section-anchor" />

**H.264 動画を録画（MP4、300 フレーム）**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video31 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    mpph264enc ! h264parse ! mp4mux ! filesink location=ov13850.mp4
```

**デスクトップでプレビュー（ウィンドウサイズ：1056×784）**

```bash
gst-launch-1.0 v4l2src device=/dev/video31 io-mode=mmap ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videoscale ! video/x-raw,width=1056,height=784 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>モード切り替え 4224×3136 @ 7.5 fps</summary>

OV13850 を 2 台有効にした場合は既定のモードを使用してください。

```bash
sudo armsom-camera set --camera ov13850 --size 4224x3136 --fps 7.5
armsom-camera status --camera ov13850
```

**静止画を JPEG で保存**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -q v4l2src device=/dev/video31 io-mode=mmap num-buffers=15 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850-full.jpg
```

**H.264 動画を約 10 秒間録画（MP4）**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -e v4l2src device=/dev/video31 io-mode=mmap num-buffers=75 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    mpph264enc level=52 ! h264parse ! mp4mux ! filesink location=ov13850-full.mp4
```

**デスクトップでプレビュー（ウィンドウサイズ：1056×784）**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 v4l2src device=/dev/video31 io-mode=mmap ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    videoscale ! video/x-raw,width=1056,height=784 ! \
    videoconvert ! ximagesink sync=false
```

**既定のモードに戻す**

```bash
sudo armsom-camera reset --camera ov13850
```

</details>

<figure className="armsom-doc-figure">

![armsom-camera-module-1](/img/general-tutorial/armsom-camera-module-1.webp)

<figcaption>armsom-camera-module-1</figcaption>
</figure>

##### SC132GS (DC132) {#sige-manual-sc132gs}

**起動時の既定値 · 1080×1280 @ 60 fps**

**静止画を JPEG で保存**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video22 io-mode=mmap num-buffers=120 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs.jpg
```

**H.264 動画を約 10 秒間録画（MP4）**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video22 io-mode=mmap num-buffers=600 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    identity drop-allocation=true ! queue max-size-buffers=24 max-size-bytes=0 max-size-time=0 ! \
    mpph264enc level=51 ! h264parse ! mp4mux ! filesink location=sc132gs.mp4
```

**デスクトップでプレビュー（ウィンドウサイズ：756×896）**

```bash
gst-launch-1.0 v4l2src device=/dev/video22 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videoscale ! video/x-raw,width=756,height=896 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>モード切り替え 1080×1280 @ 120 fps</summary>

5 つのフレームレートで同じ ISP39 IQ ファイルを使用します。120 fps には 300 MHz と 600 MHz の両方に対応したカーネルとオーバーレイが必要です。 15、25、30 fps は SC132GS を 1 台だけ使用する場合に対応します。

```bash
sudo armsom-camera set --camera sc132gs --fps 120
armsom-camera status --camera sc132gs
```

**静止画を JPEG で保存**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video22 io-mode=mmap num-buffers=240 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs-120.jpg
```

**H.264 動画を約 10 秒間録画（MP4）**

```bash
taskset -c 4-7 gst-launch-1.0 -e v4l2src device=/dev/video22 io-mode=dmabuf num-buffers=1200 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    queue max-size-buffers=24 max-size-bytes=0 max-size-time=0 ! \
    mpph264enc level=51 ! h264parse ! mp4mux ! filesink location=sc132gs-120.mp4
```

**デスクトップでプレビュー（ウィンドウサイズ：756×896）**

```bash
gst-launch-1.0 v4l2src device=/dev/video22 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videoscale ! video/x-raw,width=756,height=896 ! \
    videoconvert ! ximagesink sync=false
```

`120` を希望の値に置き換え、GStreamer の `framerate` も合わせます。

**既定のモードに戻す**

120 fps では高性能コアが自動でパフォーマンスモードに切り替わります。撮影後に別のフレームレートを選ぶか、`reset` を実行すると元の周波数制御に戻ります。

```bash
sudo armsom-camera reset --camera sc132gs
```

</details>

:::tip

Debian 12 のデスクトップ版では、Cheese と guvcview からもカメラとモードを選択できます。詳しくは「[ArmSoM カメラアプリ](/advanced-manual/armsom-camera)」をご覧ください。

:::

#### MIPI DSI {#sige-manual-mipi-dsi}

ArmSoM-Sige7/5/3 は、最大4K@60Hz. の最大解像度をサポートします。

1. 下の図に示すようにケーブルを接続します。

<div className="sige5-dsi-wiring">

[![sige7-display-10-hd](/img/general-tutorial/display-10-hd.png)](/img/general-tutorial/display-10-hd.png)

</div>

<div className="armsom-image-caption">sige7-display-10-hd</div>


2. 10.1 インチ MIPI LCD 画面の設定

- デフォルトでは、Linux 画像では MIPI LCD 画面構成が有効になっていません。 MIPI LCD 画面を使用するには、手動で有効にする必要があります。

- 使用する `nano` を開くには `/boot/armbianEnv.txt` ファイル:

```bash
sudo nano /boot/armbianEnv.txt
```

- このファイルで、キーワード「overlays=」を検索または追加します。

```bash
// Choose according to your product
overlays=armsom-sige7-display-10hd // Sige7
overlays=armsom-sige5-display-10hd // Sige5
overlays=armsom-sige3-display-10hd // Sige3
```

ショートカット キー: Ctrl + S を保存するには Ctrl + X を終了します

編集後、デバイスを再起動してオーバーレイ設定を適用し、ディスプレイ 10 HD をサポートします。

<span id="sige-manual-doc-section-4" className="armsom-section-anchor" />

### CPU/GPU/NPU/DDR {#sige-manual-cpugpunpuddr}

次の例では、Sige7 を使用して、CPU、GPU、NPU、および DDR の固定周波数とパフォーマンス モードを設定する方法を示します。

#### 固定周波数設定 {#sige-manual-fixed-frequency-settings}
##### CPU固定周波数 {#sige-manual-cpu-fixed-frequency}
ArmSoM ～ Sige7 CPU は、4 A55 コアと 4 A76 コアで構成され、3 つの別々のグループで管理されます。ノードは次のとおりです。

```
/sys/devices/system/cpu/cpufreq/policy0: (corresponding to 4 A55: CPU0-3)
affected_cpus     cpuinfo_max_freq  cpuinfo_transition_latency  scaling_available_frequencies  scaling_cur_freq  scaling_governor  scaling_min_freq  stats
cpuinfo_cur_freq  cpuinfo_min_freq  related_cpus                scaling_available_governors    scaling_driver    scaling_max_freq  scaling_setspeed

/sys/devices/system/cpu/cpufreq/policy4: (corresponding to 2 A76: CPU4-5)
affected_cpus     cpuinfo_max_freq  cpuinfo_transition_latency  scaling_available_frequencies  scaling_cur_freq  scaling_governor  scaling_min_freq  stats
cpuinfo_cur_freq  cpuinfo_min_freq  related_cpus                scaling_available_governors    scaling_driver    scaling_max_freq  scaling_setspeed

/sys/devices/system/cpu/cpufreq/policy6: (corresponding to 2 A76: CPU6-7)
affected_cpus     cpuinfo_max_freq  cpuinfo_transition_latency  scaling_available_frequencies  scaling_cur_freq  scaling_governor  scaling_min_freq  stats
cpuinfo_cur_freq  cpuinfo_min_freq  related_cpus                scaling_available_governors    scaling_driver    scaling_max_freq  scaling_setspeed

armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_frequencies // Get current supported CPU frequencies
408000 600000 816000 1008000 1200000 1416000 1608000 1800000 2016000 2208000 2400000 
armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_governors // Get CPU operating modes
conservative ondemand userspace powersave performance schedutil 
```

デフォルトは自動周波数スケーリング モードです: schedutil (復元するには、このモードに設定します)。

###### 手動固定周波数設定 {#sige-manual-manual-fixed-frequency-settings}
```
armsom@armsom:~$ echo userspace | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 2016000 | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_setspeed > /dev/null  # Set frequency to 2016000
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq  # Verify if set successfully
2016000
```
他の 2 つの CPU グループも同様に、対応するノードを操作して設定できます。

##### GPUの固定周波数 {#sige-manual-gpu-fixed-frequency}
###### GPU ノードのパス {#sige-manual-gpu-node-path}
```
armsom@armsom:~$ ls /sys/class/devfreq/fb000000.gpu/
available_frequencies  cur_freq  governor  max_freq  name              power      target_freq  trans_stat
available_governors    device    load      min_freq  polling_interval  subsystem  timer        uevent
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/available_frequencies  // Get supported GPU frequencies
1000000000 900000000 800000000 700000000 600000000 500000000 400000000 300000000 200000000
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/available_governors // Get GPU operating modes
dmc_ondemand userspace powersave performance simple_ondemand
```
デフォルトは自動周波数スケーリング モードです: simple_ondemand (復元するには、このモードに設定します)。

###### 手動固定周波数設定 {#sige-manual-manual-fixed-frequency-settings-1}
```
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/fb000000.gpu/governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 1000000000 | sudo tee /sys/class/devfreq/fb000000.gpu/userspace/set_freq > /dev/null  # Set frequency to 1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/cur_freq  // Verify if set successfully
1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/load   // Check GPU load
28@300000000Hz
```

##### DDR固定周波数 {#sige-manual-ddr-fixed-frequency}
###### DDR ノードのパス {#sige-manual-ddr-node-path}
```
armsom@armsom:~$ ls /sys/class/devfreq/dmc/
available_frequencies  cur_freq  downdifferential  load      min_freq  polling_interval  subsystem      target_freq  trans_stat  upthreshold
available_governors    device    governor          max_freq  name      power             system_status  timer        uevent
armsom@armsom:~$ cat /sys/class/devfreq/dmc/available_frequencies // Get supported DDR frequencies
528000000 1068000000 1560000000 2112000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/available_governors // Get DDR operating modes
dmc_ondemand userspace powersave performance simple_ondemand
```
デフォルトは自動周波数スケーリング モードです: dmc_ondemand (復元するには、このモードに設定します)。

###### 手動固定周波数設定 {#sige-manual-manual-fixed-frequency-settings-2}
```
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/dmc/governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 2112000000 | sudo tee /sys/class/devfreq/dmc/userspace/set_freq > /dev/null  # Set frequency to 2112000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/cur_freq   // Verify if set successfully
2112000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/load  // Check DDR load
7@528000000Hz
```

##### NPU 固定周波数 {#sige-manual-npu-fixed-frequency}
###### NPU ノードのパス {#sige-manual-npu-node-path}
```
armsom@armsom:~$ ls /sys/class/devfreq/fdab0000.npu/
available_frequencies  cur_freq  governor  max_freq  name              power      target_freq  trans_stat  userspace
available_governors    device    load      min_freq  polling_interval  subsystem  timer        uevent
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/available_frequencies     // Get supported NPU frequencies
200000000 300000000 400000000 500000000 600000000 700000000 800000000 900000000 1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/available_governors // Get NPU operating modes
dmc_ondemand userspace powersave performance simple_ondemand
```
デフォルトは自動周波数スケーリング モードです: simple_ondemand (復元するには、このモードに設定します)。

###### 手動固定周波数設定 {#sige-manual-manual-fixed-frequency-settings-3}
```
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/fdab0000.npu/governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 1000000000 | sudo tee /sys/class/devfreq/fdab0000.npu/userspace/set_freq > /dev/null  # Set frequency to 1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/cur_freq  // Verify if set successfully
1000000000
armsom@armsom:~$ sudo cat /sys/kernel/debug/rknpu/load  # Check NPU load
NPU load:  Core0:  0%, Core1:  0%, Core2:  0%,
```

#### パフォーマンスモード {#sige-manual-performance-modes}

```
armsom@armsom:~$ echo performance | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/fb000000.gpu/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/dmc/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/fdab0000.npu/governor > /dev/null
```

<!-- SIGE_MANUAL_END -->

<span id="doc-section-4" className="armsom-section-anchor" />

## 製品証明書 {#product-certificates}

### CE / FCC / RoHS {#ce--fcc--rohs}

![sige5-ce-fc-rohs](/img/sige/sige5-ce-fc-rohs.webp)

<div className="armsom-image-caption">sige5-ce-fc-rohs</div>


<span id="doc-section-5" className="armsom-section-anchor" />

## 供給明細書 {#supply-statement}

ArmSoM～Sige5は少なくとも2034の7月まで生産されます。

### バージョンの変更 {#version-change}

- 9 月 25、2024 から、ArmSoM ～ Sige5 の注文には、更新された WiFi モジュール (RTL8852BS を置き換える SYN43752) を搭載したバージョン 1.2 が付属して出荷されます。

## サンプルを購入する {#purchase-samples}

ArmSoM 公式ウェブサイト: [https://www.armsom.org/product-page/sige5](https://www.armsom.org/product-page/sige5)

ArmSoM AliExpress公式ストア: [https://aliexpress.com/item/3256806760032306.html](https://aliexpress.com/item/3256806760032306.html)

ArmSoM タオバオ公式ストア: [https://item.taobao.com/item.htm?id=790341533736](https://item.taobao.com/item.htm?id=790341533736)

OEM および ODM については、以下にお問い合わせください。 sales@armsom.org

## Sige5 について他の人は何と言っていますか? {#what-do-others-say-about-the-sige5-}

- [モロリナックス](https://www.youtube.com/watch?v=VpLqDEx-7H8): 見た目はRaspberry Piに似ていますが、AI用のNPUが搭載されています。
- [SBC比較](https://sbc.compare/4-armsom-sige5-8gb): Sige5 sbc.compare でのベンチマーク比較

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

効果的な冷却手段がなければ、メインチップの表面温度が 60 度を超える可能性があります。デバイスを取り扱う際は、火傷を防ぐため、SoC や周囲のパワー インダクタとの直接接触を避けてください。過熱につながる局所的な熱の蓄積を防ぐために、動作中は環境が十分に換気されていることを確認してください。また、直射日光の当たる場所に置かないでください。公式から選ぶのがおすすめ [冷却ファン](./sige-active-cooling-kit), [ヒートシンク](./sige-diy-case1)、または特定の使用条件に基づいたサードパーティの冷却キットを使用して、最適な冷却パフォーマンスを確保します。

:::
