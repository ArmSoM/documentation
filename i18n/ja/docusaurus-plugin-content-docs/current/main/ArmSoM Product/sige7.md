---
title: "ArmSoM Sige7 | RK3588 シングルボード コンピュータのドキュメント"
description: "ArmSoM Sige7 は、8 コア CPU、最大6 TOPS NPU パフォーマンス、デュアル2.5GbE およびPCIe を搭載した、エッジ AI、8K マルチメディアおよび高速組み込み開発用のRK3588 シングルボード コンピューターです。拡張。"
keywords: [ArmSoM Sige7, RK3588 SBC, edge AI computer, 8K multimedia, dual 2.5GbE, PCIe]
sidebar_label: "Sige7"
sidebar_position: 2
slug: /armsom-sige7
image: /img/sige/sige7-bananer.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';


import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-sige7" className="armsom-section-anchor" />

<ProductIntro model="sige7" title="製品紹介: Sige7" />

Sige7 を 5 分で理解しましょう。

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## 概要 {#overview}

ArmSoM-Sige7 は、Rockchip の最新フラッグシップ RK3588、オクタコア 64 ビットプロセッサー、最大周波数 2.4GHz、6 TOPS NPU、最大 32GB の RAM を搭載しています。 

![ArmSoM-sige7](/img/sige/sige7-bananer.png)

<div className="armsom-image-caption">ArmSoM-sige7</div>


:::tip
 Rockchip RK3588
- [ArmSoM-Sige7](./armsom-sige7) AI SBC;
- [ArmSoM-AIM7](./armsom-aim7) AIM7コアボード、 [ArmSoM-AIM-IO](./armsom-aim7#aim-io)  AIM コンパニオン IO ボード;
- [ArmSoM-LM7](./armsom-lm7) LGAコアボード、 [ArmSoM-W3](./armsom-w3) LGA コアボードメーカーキット;

強力なエコシステムとさまざまな拡張モジュールを備えたArmSoM は、ユーザーがアイデアからプロトタイプ、そして量産に簡単に移行できるように支援し、メーカー、夢想家、愛好家にとって理想的なクリエイティブ プラットフォームとなります。

:::

Sige 7 は、ARM PC、エッジ コンピューティング、クラウド サーバー、AI、クラウド コンピューティング、仮想/拡張現実、ブロックチェーン、スマート NVR など、さまざまなアプリケーションに適用されます。
 

### キーパラメータ {#key-parameter}

- **SoC**: Rockchip RK3588
- **CPU**: 4x Cortex-A76 @ 2.4GHz + 4x Cortex-A55 @ 1.8GHz、8nm
- **GPU**：ARMマリ-G610 MP4 
- **NPU**: 最大 6 TOPS (INT8)、INT4/INT8/INT16 混合コンピューティングをサポート
- **VPU/コーデック**:
  - **ハードウェアデコード**: 8K@60fps H.265/VP9/AVS2、8K@30fps H.264 AVC/MVC、4K@60fps AV1、1080P@60fps MPEG-2/-1/VC-1/VP8  
  - **ハードウェアエンコード**: 8K@30fps H.265 / H.264
- **RAM**: 8GB/16GB/32GB (最大32GB) 64ビット LPDDR4/LPDDR4x
- **ストレージ**: 64GB/128GB eMMC
- **WIFI/BT**: IEEE 802.11a/b/g/n/ac/ax WIFI6 および BT5 [AP6275P](https://www.ampak.com.tw/tw/product/WiFi-Bluetooth/Stamp-Type-2T2R/AP6275P)
- **動作電圧**: 広い入力電圧、5V ～ 23V (±5% 公差)
- **動作温度**: 0°C ~ 80°C  
- **OS**: 
  - **公式**: Android 12.0, Debian 11, Buildroot
  - **3サードパーティ**: Armbian、Ubuntu 22.04、Ubuntu 24.04、Arch Linux、openSUSE
- **PCB**: 12層
- **重量**: 46.6g
- **サイズ**: 92mm × 62mm x 14.6mm

<span id="doc-section-2" className="armsom-section-anchor" />

## はじめに {#getting-started}

<a href="#sige-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>✈️</i>
        </div>
        <div class="content">
            <h2>Sige7 ユーザーマニュアル</h2>
            <p>Sige の使用を開始する方法</p>
        </div>
    </div>
</a>





<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## ハードウェア {#hardware}

### ハードウェアインターフェース {#hardware-interface}

![ArmSoM-Sige7 front & back](/img/sige/armsom-sige7-layout.jpg)

<div className="armsom-image-caption">ArmSoM-Sige7 前 &amp; 後</div>

![ArmSoM-sige7-Metal-shell](/img/sige/sige7-Metal-shell.jpeg)

<div className="armsom-image-caption">ArmSoM-sige7-メタルシェル</div>


:::tip

Sige7 には同一の Type-C ポートが 2 つありますが、電源入力用は Type-C (PD のみ) ポートのみです。

:::
 
### ハードウェア仕様 {#hardware-spec}
<details>
    <summary>
        Sige7 ハードウェア仕様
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
            <th><li>ロックチップ RK3588</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3588 クアッドコア Cortex-A76@ 2.4GHz+クアッドコア Cortex-A55@ 1.8GHz、8nm プロセス</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>GPU Mali-G610 MP4 (4x256KB L2 キャッシュ)</li><li>OpenGL ES3.2/OpenCL2.2/Vulkan1.1をサポート</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS@INT8(3 NPUコア)</li><li>INT4/INT8/INT16混合コンピューティングをサポート</li><li>TensorFlow、MXNet、PyTorch、Caffe、Tflite、Onnx NN、Android NN などのフレームワークをサポート</li></th>
        </tr>
         <tr>
            <th>VPU/コーデック</th>
            <th><li>ハードウェアデコード: 8K@60fps H.265/VP9/AVS2、8K@30fps H.264 AVC/MVC、4K@60fps AV1、1080P@60fps MPEG-2/-1/VC-1/VP8</li><li>ハードウェアエンコーディング: 8K@30fps H.265 / H.264</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>HDR&3DNRを備えた統合48MP ISP</li></th>
        </tr>
        <tr >
            <th>RAM</th>
            <th><li>8GB/16GB/32GB（最大 32GB ）64ビット LPDDR4/LPDDR4x</li></th>
        </tr>
        <tr >
            <th>フラッシュ</th>
            <th><li>32GB/64GB/128GB eMMC</li><li>MicroSDカードの拡張をサポート</li><li>M.2 M-KEY ソケット：PCIe3.0 NVMe SSD</li></th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>1x M.2 キー M (PCIe 3.0 4-レーン)。 2280/2260/2242/2230 M.2 SSD カードの拡張可能な SSD サポート </li></th>
        </tr>
        <tr>
            <th>ネットワーキング</th>
            <th><li>2x 2.5G イーサネット</li><li>オンボード IEEE 802.11a/b/g/n/ac/ax WIFI6 および BT5 (AP6275P)</li></th>
        </tr>
        <tr>
            <th>ビデオ出力</th>
            <th><li>1x HDMI 2.1、8K@60fps をサポート</li><li>1x MIPI DSI 最大 4K@60fps</li><li>1x DP 1.4 〜 8K@30fps</li></th>
        </tr>
        <tr>
            <th>ビデオ入力</th>
            <th><li>2x 4-レーン MIPI CSI、レーンごとに最大 2.5Gbps</li></th>
        </tr>
        <tr>
            <th>オーディオ</th>
            <th><li>1x HDMI オーディオ出力</li><li>1x HP オーディオ出力</li><li>1x USB Type-C 3.0 (DP1.4) オーディオ出力</li></th>
        </tr>
        <tr>
            <th>USB</th>
            <th><li>1x USB 3.0 (USB 3.1 世代 1)、最大 5Gbps</li><li>1x USB Type-C 3.0（DP1.4/OTG）</li><li>1x USB 2.0 High（480Mbps）/Full（12Mbps）/Low-Speed（1.5Mbps）モード </li></th>
        </tr>
        <tr>
            <th>40-PIN</th>
            <th><li>Raspberry Pi 40-PIN ヘッダーと完全互換、豊富なアドオンモジュールを接続可能 </li><li>UART/SPI/I2C/I2S/PWM/ADC/5V電源/3.3V電源をサポート</li></th>
        </tr>
        <tr>
            <th>その他</th>
            <th><li>1x 5V ファンインターフェイス</li><li>1x 低電力 RTC チップ用バッテリー コネクタ HYM8563TS </li><li>2x LED - システム起動時に緑の LED が点滅し、赤の LED はユーザーが制御可能</li></th>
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
            <th><li>公式: ：Android 12.0，Debian11，Buildroot</li><li>3 サードパーティ：Armbian、Ubuntu 20.04、Ubuntu22.04、Kylin OS</li></th>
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

### RK3588 ブロック図 {#rk3588-block-diagram}

<details>
    <summary>
        RK3588 ブロック図
    </summary>
    <img
  src="/img/sige/rk3588.png"
  alt="rk3588 block diagram"
  className="session-details-live-video"/>
</details>

### ハードウェアピンの定義 {#hardware-pin-definitions}

<details>
    <summary>
        40-PIN ヘッダー
    </summary>
   
<div className='gpio_style'>

| GPIO番号 |  機能 |   ピン    |  ピン     |  機能  | GPIO番号 |
 :-----------: | :-------------: | :--------: | :--------: | :--------: | :------------: | 
|             |   +3.3V   | <div className='red'>1</div>  |  <div className='red'>2</div>   |   +5.0V  |             |
|     139     | I2S1_SDO2_M0 / I2C7_SDA_M3 / UART8_CTSN_M0 / PWM15_IR_M1 / CAN1_TX_M1 / GPIO4_B3 /| <div className='green'>3</div>  |  <div className='red'>4</div>   |   +5.0V    |           |             |
|     138     | I2S1_SDO1_M0 / I2C7_SCL_M3 / UART8_RTSN_M0 /  PWM14_M1   / CAN1_RX_M1 / GPIO4_B2  |  <div className='green'>5</div>  | <div className='black'>6</div>  |    GND    |           |             |
|     115     | SPI1_CS1_M1 / I2C8_SDA_M4 / UART7_CTSN_M1 / PWM15_IR_M0 / GPIO3_C3  |  <div className='green'>7</div>  | <div className='green'>8</div>  |  GPIO0_B5 / <div className='orange-txt'>UART2_TX_M0</div> / I2C1_SCL_M0 / I2S1_MCLK_M1  / JTAG_TCK_M2|     13      |
|             |   GND    |  <div className='black'>9</div>  | <div className='green'>10</div> |  GPIO0_B6  / <div className='orange-txt'>UART2_RX_M0</div> / I2C1_SDA_M0 / I2S1_SCLK_M1 /  JTAG_TMS_M2  |     14      |
|     113     |  SPI1_CLK_M1 / UART7_RX_M1 / GPIO3_C1  | <div className='green'>11</div>  | <div className='green'>12</div> |  GPIO3_B5  / CAN1_RX_M0 / PWM12_M0  /UART3_TX_M1 / I2S2_SCLK_M1 |     109     |
| 112 |  SPI1_MISO_M1 / I2C3_SDA_M1 / UART7_TX_M1 / GPIO3_C0  | <div className='green'>13</div>  | <div className='black'>14</div> |    GND     |             |
| 111 |   SPI1_MOSI_M1 / I2C3_SCL_M1 / GPIO3_B7   | <div className='green'>15</div>  | <div className='green'>16</div> |  GPIO3_A4 / SPI4_CS1_M1 / I2S3_SDI / UART8_RTSN_M1  |     100     |
|             |   +3.3V   | <div className='red'>17</div> | <div className='green'>18</div> |  GPIO4_C4 / PWM5_M2 / SPI3_MISO_M0 |    148     |
|     42      | SPI0_MOSI_M2 / UART4_RX_M2 / GPIO1_B2  | <div className='green'>19</div>  | <div className='black'>20</div> |    GND     |             |
|     41      | SPI0_MISO_M2 / GPIO1_B1  | <div className='green'>21</div>  | <div className='green'>22</div> | SARADC_IN4          |             |
|     43      | SPI0_CLK_M2 / UART4_TX_M2 / GPIO1_B3  | <div className='green'>23</div>  | <div className='green'>24</div> |  GPIO1_B4 / UART7_RX_M2  /SPI0_CS0_M2 |     44      |
|             |   GND    | <div className='black'>25</div>  | <div className='green'>26</div> |  GPIO1_B5  / UART7_TX_M2 / SPI0_CS1_M2 |     45      |
|     150     | SPI3_CLK_M0 / I2C0_SDA_M1 / PWM7_IR_M3 / GPIO4_C6  |  <div className='green'>27</div>  | <div className='green'>28</div>  |  GPIO4_C5 / PWM6_M2 / I2C0_SCL_M1 |     149     | 
|     63      | UART1_CTSN_M1 / PWM15_IR_M3 / GPIO1_D7  | <div className='green'>29</div>  | <div className='black'>30</div> |    GND     |  |             |
|     47      | SPDIF_TX_M0 / UART1_RX_M1 / PWM13_M2 / GPIO1_B7  | <div className='green'>31</div>  | <div className='green'>32</div> |  GPIO3_C2 / PWM14_M0 / UART7_RTSN_M1 / I2C8_SCL_M4 / SPI1_CS0_M1  |    114     |
|     103     | PWM8_M0 / GPIO3_A7  | <div className='green'>33</div>  | <div className='black'>34</div> |    GND     |             |
|     110     | I2S2_LRCK_M1 / UART3_RX_M1 / PWM13_M0 / CAN1_TX_M0 / GPIO3_B6  | <div className='green'>35</div>  | <div className='green'>36</div> |  GPIO3_B1 / PWM2_M1 / UART2_TX_M2 |     105     |
|      0      | REFCLK_OUT / GPIO0_A0	    | <div className='green'>37</div>  | <div className='green'>38</div> |  GPIO3_B2 /PWM3_IR_M1 / UART2_RX_M2 / I2S2_SDI_M1   |     106     |
|             |   GND    | <div className='black'>39</div>  | <div className='green'>40</div> |  GPIO3_B3 /  UART2_RTSN / I2S2_SDO_M1   |     107     |

</div>
</details>

<details>
    <summary>
        MIPI CSI0
    </summary>
    
0.5mm FPCコネクタ(J12)

| ピン       | 信号名                | 説明                                                                 |
|-----------|---------------------------|-----------------------------------------------------------------------------|
| 1,4,7,10,13,16 | PGND/SGND          | **グランドプレーン**<br/>- PGND: 電源グランド (高電流リターンパス)<br/>- SGND: 信号グランド (低ノイズ基準) |
| 2         | MIPI_CSI0_RX_D3N           | **MIPI CSI-2 受信チャンネル 3**<br/>- 差動負入力 (100Ω ±10% 終端) |
| 3         | MIPI_CSI0_RX_D3P           | **MIPI CSI-2 受信チャンネル 3**<br/>- 差動正入力          |
| 5         | MIPI_CSI0_RX_D2N           | **MIPI CSI-2 受信チャンネル 2**<br/>- 差動負入力          |
| 6         | MIPI_CSI0_RX_D2P           | **MIPI CSI-2 受信チャンネル 2**<br/>- 差動正入力          |
| 8         | MIPI_CSI0_RX_CLK1N         | **セカンダリ クロック チャネル**<br/>- 差動マイナス (最大1.5GHz)      |
| 9         | MIPI_CSI0_RX_CLK1P         | **セカンダリ クロック チャネル**<br/>- 差動プラス                     |
| 11        | MIPI_CSI0_RX_D1N           | **MIPI CSI-2 受信チャンネル 1**<br/>- 差動負入力          |
| 12        | MIPI_CSI0_RX_D1P           | **MIPI CSI-2 受信チャンネル 1**<br/>- 差動正入力         |
| 14        | MIPI_CSI0_RX_D0N           | **MIPI CSI-2 受信チャンネル 0**<br/>- 差動負入力          |
| 15        | MIPI_CSI0_RX_D0P           | **MIPI CSI-2 受信チャンネル 0**<br/>- 差動正入力          |
| 17        | MIPI_CSI0_RX_CLK0N         | **プライマリクロックチャネル**<br/>- 差動マイナス                       |
| 18        | MIPI_CSI0_RX_CLK0P         | **プライマリクロックチャネル**<br/>- 差動プラス                       |
| 19        | MIPI_VSYNC                 | **垂直同期信号**<br/>- 1.8V LVCMOSレベル                            |
| 20        | MIPI_CAM3_CLKOUT           | **センサークロック入力**<br/>- 1.8V ±5%                                      |
| 21        | MIPI_HSYNC                 | **水平同期信号**<br/>- 1.8V LVCMOSレベル                          |
| 22        | MIPI_CAM1_CLKOUT           | **センサークロック入力**<br/>- 1.8V ±5%                                      |
| 23        | MIPI_CSI0_PDN0_H(GPIO1_B0) | **パワーダウン制御**<br/>- 1.8V GPIO、アクティブハイ                          |
| 24        | I2C3_SCL_M0_MIPI           | **I²Cクロックライン**<br/>- 1.8V オープンドレイン出力                             |
| 25        | I2C3_SDA_M0_MIPI           | **I²C データライン**<br/>- 1.8V オープンドレイン出力                              |
| 26        | MIPI_CSI0_PDN1_H(GPIO1_A7) | **二次パワーダウン制御**<br/>- 1.8V GPIO、アクティブハイ               |
| 27        | CM_RST_L(GPIO4_A0)         | **カメラモジュールのリセット**<br/>- 3.3V LVCMOSレベル<br/>- アクティブロー            |
| 28,29     | VCC_RX                     | **3.3V パワーレール**<br/>- 出力、±5% 許容差                            |
| 30,31     | VCC_5V0                    | **5.0V パワーレール**<br/>- 出力、±5% 許容差      
</details>

<details>
    <summary>
        MIPI CSI1
    </summary>
0.5mm FPCコネクタ(J25)

|ピン |   MIPI-CSI |   説明   |
|:--------: | :---------------------: | :--------: | 
|1,4,7,10,13,16 |  GND  |   電源グランドと信号グランド |
|2     | MIPI_CSI1_RX_D3N   |     MIPI RX レーン 3 の出力 N |
|3     | MIPI_CSI1_RX_D3P   |   MIPI RX Lane3 iuput P |
|5     | MIPI_CSI1_RX_D2N |   MIPI RX レーン 2 の出力 N |
|6     | MIPI_CSI1_RX_D2P|   MIPI RX レーン 2 の出力 P |
|8     | MIPI_CSI1_RX_CLK1N|   MIPI RX クロック入力 N |
|9     | MIPI_CSI1_RX_CLK1P |   MIPI RX クロック iuput P |
|11    | MIPI_CSI1_RX_D1N |   MIPI RX レーン 1 の入力 N |
|12    | MIPI_CSI1_RX_D1P |   MIPI RX レーン 1 の出力 P |
|14    | MIPI_CSI1_RX_D0N|    MIPI RX レーン 0 の iuput N |
|15    | MIPI_CSI1_RX_D0P |    MIPI RX レーン 0 の iuput P |
|17    | MIPI_CSI1_RX_CLK0N|   MIPI RX クロック入力 N |
|18    | MIPI_CSI1_RX_CLK0P|  MIPI RX クロック iuput P |
|19    | MIPI_VSYNC        |    |
|20    | MIPI_CAM3_CLKOUT / GPIO1_B7 |    1.8V、センサーのクロック出力 / GPIO |
|21    | MIPI_HSYNC        |    |
|22    | MIPI_CAM0_CLKOUT |   1.8V、センサーのクロック出力 |
|23    | MIPI_CSI1_PDN0_H(GPIO1_B0) |    1.8V, GPIO |
|24    | I2C3_SCL_M0_MIPI |   1.8V、I2C クロック、Sige7 の 2.2K で 1.8V にプルアップ |
|25    | I2C3_SDA_M0_MIPI |  1.8V、I2C クロック、Sige7 の 2.2K で 1.8V にプルアップ |
|26    | MIPI_CSI0_PDN1_H(GPIO1_A7)|  1.8V, GPIO |
|27    | CM2_RST_L(GPIO4_A0)|   3.3V, GPIO |
|28,29 | VCC_RX|   3.3V 出力 |
|30,31 | VCC_5V0|   5V 出力 |
</details>

<details>
    <summary>
        MIPI DSI
    </summary>

0.5mm FPCコネクタ(J23)

|ピン |   MIPI-DSI  |   説明     |
 :--------: | :---------------------: | :--------: | 
|1,4,7,10,13,16,27,33,34      | GND                |   電源および信号グランド | 
|2                            | MIPI_DPHY1_TX_D0N  |  MIPI1 TX レーン 0 出力 N | 
|3                            | MIPI_DPHY1_TX_D0P      |   MIPI1 TX レーン 0 出力 P |
|5                            | MIPI_DPHY1_TX_D1N        |    MIPI1 TX レーン 1 出力 N |
|6                            | MIPI_DPHY1_TX_D1P         |   MIPI1 TX レーン 1 出力 P | 
|8                            | MIPI_DPHY1_TX_CLKN   |   MIPI1 TX クロック出力 N | 
|9                            | MIPI_DPHY1_TX_CLKP           |    MIPI1 TX クロック出力 P |
|11                           | MIPI_DPHY1_TX_D2N                |   MIPI1 TX レーン 2 出力 N |
|12                           | MIPI_DPHY1_TX_D2P                |   MIPI1 TX レーン 2 出力 P |
|14                           | MIPI_DPHY1_TX_D3N |   MIPI1 TX レーン 3 出力 N | 
|15                           | MIPI_DPHY1_TX_D3P |   MIPI1 TX レーン 3 出力 P | 
|17                           | LCD_PWM (PWM2_M2/GPIO4_C2) |   1.8V, GPIO/PWM |
|18,19                        | VCC3V3_LCD |   3.3V 出力 | 
|20                           | LCD_RESET (GPIO2_C1) |   1.8V, GPIO |
|21                           | /NC |   接続がありません | 
|22                           | LCD_BL_EN (GPIO3_A1) |   3.3V, GPIO |
|23                           | I2C6_SCL_M0 |  1.8V、I2C クロック、Sige7 の 2.2K で 1.8V にプルアップ |
|24                           | I2C6_SDA_M0 |  1.8V、I2C データ、Sige7 の 2.2K で 1.8V にプルアップ |
|25                           | TP_INT (GPIO0_D3) |    1.8V, GPIO |
|26                           | TP_RST (GPIO0_C6)|   1.8V, GPIO |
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

0.8mmコネクタ(J2)

|ピン        | 割り当て  | 説明|
 :--------: | :---------: | :--------: | 
|1          | +         | 正極      |
|2          | -         | マイナス極    |
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## リソース {#resources}

### アームシステム対応 {#arm-systemready}

ギットハブ: [システムレディ](https://github.com/ArmSoM/SystemReady) 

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
            <h2>Sige7 カーネル</h2>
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
            <h2>Sige7 uboot</h2>
            <p>ArmSoM/u-boot</p>
        </div>
    </div>
</a>

<a href="https://github.com/torvalds/linux/blob/master/arch/arm64/boot/dts/rockchip/rk3588-armsom-sige7.dts" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>Sige7 メインライン Linux</h2>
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
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 Sige7:** <br/>Debian 12 (本の虫) システム イメージ。共有ドライブ内の一致する製品フォルダーを開きます。利用可能なバージョンとデスクトップのバージョンがそこにリストされています。 | [Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **Sige7 の Android12 :** <br/>Android は、Linux カーネルに基づくオープンソース オペレーティング システムで、主にモバイル デバイス、タブレット、スマートウォッチなどのスマート デバイスに使用されます。 |[Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 Sige7 の LTS:** <br/>Ubuntu 22.04 LTS (Jammy Jellyfish) システムのイメージ。共有ドライブの製品フォルダーにある一致するイメージを選択します。 | [Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### サードパーティシステム   {#third-party-system}

| ロゴ  | 説明  | ダウンロード|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian Sige7(bpi-m7) :** <br/>  Armbian は、さまざまなシングルボード コンピューター用の可変ユーザー空間構成で、動作するカーネルを備えたすぐに使用できるイメージを作成できるコンピューティング ビルド フレームワークです。サポートされている一部のボードに対してさまざまな事前ビルド イメージが提供されます。これらは通常、Debian または Ubuntu のフレーバーが付いています。 | [アルビアン](https://armbian.com/boards/armsom-sige7)     |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **Sige7 用の ubuntu-rockchip :** <br/> このプロジェクトは、Rockchip RK3588 デバイスにデフォルトの Ubuntu エクスペリエンスを提供することを目的としています。使い慣れた環境用の Ubuntu サーバーまたはデスクトップ イメージを今すぐ始めてください。 | [ubuntu-ロックチップ](https://github.com/Joshua-Riek/ubuntu-rockchip/releases)      |
|アーチ Linux | **Arch Linux インストーラー 作成者: kwankiu :** <br/>Arch Linux は、GNU/Linux ディストリビューションの汎用性を利用して独自に開発されたもので、ローリング リリース モデルに従って、ほとんどのソフトウェアの最新の安定したバージョンを提供するよう努めています。デフォルトのインストールは最小限の基本システムであり、意図的に必要なもののみを追加するようにユーザーが構成します。 |イメージをフラッシュし、インストーラーの指示に従うだけです。<br/>注: このインストーラーにはインターネット接続が必要です。 (イーサネットドライバーのロードに時間がかかる場合があり、インストーラーは数回再試行しますが、これは正常です。) [ダウンロード](https://github.com/kwankiu/archlinux-installer/releases) |
| ![openSUSE](https://static.opensuse.org/favicon.svg) | **openSUSE:** <br/>デスクトップ ユーザー、開発者、システム管理者にとって洗練された選択肢です。 | [ダウンロード](https://download.opensuse.org/ports/aarch64/tumbleweed/appliances/) |
|[レデ](https://github.com/coolsnowwolf/lede) | **Sige7 のリード:** <br/>lede は、強力なネットワーク コンポーネントと拡張性を備えた、高度にモジュール化された自動化された組み込み Linux システムです。 |[Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |
| [リブレエレック](https://github.com/coolsnowwolf/lede) | **LibreELEC.tv Sige7 :** <br/>LibreELEC は、Kodi を実行するための最小限の「ちょうど十分な OS」Linux ディストリビューションです。 | [LibreELEC.tv](https://github.com/ShigeakiAsai/LibreELEC.tv/releases)  |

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
                <h2>Sige7 SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Sige7 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>Sige7 SMD</h2>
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
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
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
<br/>


:::tip
 バージョン変更履歴
V1.1 
* VOL_IC: U27/U7/U6301 部品ピンを変更します。
* USB：U15 を TypeC1 から TypeC0 に変更。 USB3からのCN31。 0 USB2 に変更します。 0;
* 40PIN：UART保護を追加します。 J 2&CN2&CN32 を WF0 に変更します。 8;
* CAM：DEL R6352、CSI _1 I2C3 を I2C4 に変更します。
* WIFI モジュール: AP6275S から AP6275P に変更。

:::

<!-- SIGE_MANUAL_START -->
<span id="sige-manual" />

:::note

Sige ファミリの完全なマニュアルは以下に含まれています。インターフェイスはモデルによって異なります。このページのハードウェア仕様を使用して、該当するセクションを選択してください。元のモデルのラベルと例は保持されます。

:::

<span id="product-manual" className="armsom-section-anchor" />

## Sige7 ユーザーマニュアル {#sige-manual-sige-family-user-manual}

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

- MIPI カメラや画面を接続する場合は、[Camera Module 1](./armsom-camera-module1) / [SC132GS](#sige-manual-sc132gs) や [Display 10 HD](./armsom-display-10-hd) を使用できます。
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

ヘッドホンを CN2 に接続します。

起動時に内蔵アナログサウンドカードが自動設定されます。以下のコマンドではカード ID で指定します。

**サウンドカードの確認**

```bash
aplay -l
arecord -l
```

再生デバイスの一覧で `rockchipes8316` を確認します。カード番号は再起動時に変わる場合があります。

**左右のチャンネルのテスト**

最初のコマンドで左右のチャンネルを 1 回ずつテストします。次のコマンドは右チャンネルのサンプルを再生します。手元の WAV ファイルのパスに変更することもできます。

```bash
speaker-test -D plughw:CARD=rockchipes8316,DEV=0 -c 2 -t wav -l 1
aplay -D plughw:CARD=rockchipes8316,DEV=0 /usr/share/sounds/alsa/Front_Right.wav
```

**録音**

:::tip マイクの接続

基板にはマイク用のテストパッド `T34` と `T35` があります。内蔵オーディオコーデックで録音するには、外付けマイクをこの 2 つのパッドにはんだ付けする必要があります。ヘッドホン端子は再生専用です。

:::

マイクに向かって 5 秒間話します。

```bash
arecord -D plughw:CARD=rockchipes8316,DEV=0 -f S16_LE -r 48000 -c 2 -d 5 /tmp/mic.wav
```

**録音した音声の再生**

```bash
aplay -D plughw:CARD=rockchipes8316,DEV=0 /tmp/mic.wav
```

#### FAN {#sige-manual-fan}

Sige 製品には、0.8mm コネクタを使用した 5V ファンが装備されています。

ファンは現在、次の 5 つのデフォルト状態で動作します。

| 温度範囲 | 州 | PWM 速度 |
| ----------------- | ----- | --------- |
| 50°C未満    | 0     | 0         |
| 50°C - 55°C       | 1     | 50        |
| 55°C - 60°C       | 2     | 100       |
| 60°C - 65°C       | 3     | 150       |
| 65°C - 70°C       | 4     | 200       |
| 70°C以上        | 5     | 250       |

```
// Check current fan speed
armsom@armsom:~$ cat /sys/class/hwmon/hwmon9/pwm1
```

#### 40 PIN {#sige-manual-40-pin}

Sige 製品は、市場のほとんどのセンサーと互換性のある 40-PIN GPIO ヘッダーを提供します。   

##### 配線 - armbian の説明書 {#sige-manual-wiring-armbian-instructions}

からwiringOPコードをダウンロードします [配線アームビアン](https://github.com/ArmSoM/wiring-armbian).

- の出力をテストします。 `gpio readall` 以下に示すようなコマンド:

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

**ケーブルの抜き差しは必ず電源を切ってから行ってください。** J25 で OV13850 を使う場合は `PWM13-M2`（J4 の 31 番ピン）を無効にしてください。

:::

**コマンドラインでカメラを有効にする（全システム対応）**

起動設定ファイルで、使用するポートとモジュールに該当する行の先頭から `#` を削除し、同じポートのほかのカメラの行をコメントアウトします。

```bash
sudo nano /boot/uEnv/uEnvarmsom-sige7.txt
```

```ini
# MIPI-CSI0 · CAM0 (J12)
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-camera-ov13850-csi0-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-camera-sc132gs-csi0-overlay.dtbo

# MIPI-CSI1 · CAM1 (J25)
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-camera-ov13850-csi1-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-camera-sc132gs-csi1-overlay.dtbo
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
ov13850-m00  OV13850  J12  /dev/video22  /dev/v4l-subdev2
  2112x1568 @ 30 fps  (default 30 fps)
  4224x3136 @ 7.5 fps
sc132gs-m01  SC132GS  J25  /dev/video31  /dev/v4l-subdev7
  1080x1280 @ 15, 25, 30, 60, 120 fps  (default 60 fps)
  ISP scale (preview/photo/video only): 540x640@30, 540x640@60
```

</details>

機種とコネクタ番号から `/dev/videoN` を確認し、以下のコマンドのノードを置き換えます。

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
gst-launch-1.0 -q v4l2src device=/dev/video22 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850.jpg
```

<span id="sige-manual-record-video-using-gst-launch-10" className="armsom-section-anchor" />

**H.264 動画を録画（MP4、300 フレーム）**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video22 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    mpph264enc ! h264parse ! mp4mux ! filesink location=ov13850.mp4
```

**デスクトップでプレビュー（ウィンドウサイズ：1056×784）**

```bash
gst-launch-1.0 v4l2src device=/dev/video22 io-mode=mmap ! \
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
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -q v4l2src device=/dev/video22 io-mode=mmap num-buffers=15 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850-full.jpg
```

**H.264 動画を約 10 秒間録画（MP4）**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -e v4l2src device=/dev/video22 io-mode=mmap num-buffers=75 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    mpph264enc level=60 ! h264parse ! mp4mux ! filesink location=ov13850-full.mp4
```

**デスクトップでプレビュー（ウィンドウサイズ：1056×784）**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 v4l2src device=/dev/video22 io-mode=mmap ! \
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
gst-launch-1.0 -q v4l2src device=/dev/video31 io-mode=mmap num-buffers=120 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs.jpg
```

**H.264 動画を約 10 秒間録画（MP4）**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video31 io-mode=mmap num-buffers=600 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=sc132gs.mp4
```

**デスクトップでプレビュー（ウィンドウサイズ：756×896）**

```bash
gst-launch-1.0 v4l2src device=/dev/video31 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videoscale ! video/x-raw,width=756,height=896 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>モード切り替え 1080×1280 @ 120 fps</summary>

切り替え前にすべての撮影を停止します。ツールが 3A サービスを再起動し、IQ ファイルを自動で選択します。120 fps には 300 MHz と 600 MHz の両方に対応するカーネルとオーバーレイが必要です。

2 台の SC132GS は IQ ファイルを共有します。`--all` はすべての SC132GS を同じモードに切り替えます。

`120` を希望のフレームレートに変更してください。

```bash
sudo armsom-camera set --camera sc132gs --fps 120 --all
armsom-camera status
```

撮影コマンドの `framerate=60/1` を選択した値に変更します。約 10 秒録画するには、`num-buffers` をフレームレートの 10 倍に設定します。

**静止画を JPEG で保存**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video31 io-mode=mmap num-buffers=240 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs-120.jpg
```

**H.264 動画を約 10 秒間録画（MP4）**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video31 io-mode=mmap num-buffers=1200 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=sc132gs-120.mp4
```

**デスクトップでプレビュー（ウィンドウサイズ：756×896）**

```bash
gst-launch-1.0 v4l2src device=/dev/video31 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videoscale ! video/x-raw,width=756,height=896 ! \
    videoconvert ! ximagesink sync=false
```

**既定のモードに戻す**

120 fps では高性能コアが自動でパフォーマンスモードに切り替わります。撮影後に別のフレームレートを選ぶか、`reset` を実行すると元の周波数制御に戻ります。

```bash
sudo armsom-camera reset --camera sc132gs --all
```

</details>

:::tip

Debian 12 のデスクトップ版では、Cheese と guvcview からもカメラとモードを選択できます。詳しくは「[ArmSoM カメラアプリ](/advanced-manual/armsom-camera)」をご覧ください。

:::

#### MIPI DSI {#sige-manual-mipi-dsi}

ArmSoM-Sige7/5/3 は、最大4K@60Hz. の最大解像度をサポートします。

1. 下の図に示すようにケーブルを接続します。

![sige7-display-10-hd](/img/general-tutorial/display-10-hd.png)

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

<span id="doc-section-5" className="armsom-section-anchor" />

## 製品証明書 {#product-certificate}

### CE / FCC / RoHS {#ce--fcc--rohs}

![sige7-sige7-ce-fc-rohs](/img/sige/sige7-ce-fc-rohs.jpeg)

<div className="armsom-image-caption">sige7-sige7-ce-fc-rohs</div>


<span id="doc-section-6" className="armsom-section-anchor" />

## 供給明細書 {#supply-statement}

ArmSoM～Sige7は少なくとも2034の1月まで生産されます。

## サンプルを購入する  {#purchase-samples}
ArmSoMオンラインショップ: [https://www.armsom.org/product-page/sige7](https://www.armsom.org/product-page/sige7)

ArmSoM Aliexpressオンラインショップ: [https://aliexpress.com/item/3256806184323776.html](https://aliexpress.com/item/3256806184323776.html)

ArmSoM淘宝網ショップ: [https://item.taobao.com/item.htm?id=757023687970](https://item.taobao.com/item.htm?id=757023687970)

OEM&ODM、お問い合わせください: sales@armsom.org

## Sige7 について他の人は何と言っていますか? {#what-do-others-say-about-the-sige7}

- [腕](https://www.arm.com/zh-TW/architecture/system-architectures/systemready-certification-program/ir): SystemReady IR は、組み込み Arm SoC に基づくシステム上の組み込み Linux/BSD エコシステムのニーズを満たすように調整されています。
- [cnxソフトウェア](https://www.cnx-software.com/2024/01/30/banana-pi-bpi-m7-thin-rockchip-rk3588-sbc-dual-2-5gbe-m-2-nvme-storage-hdmi-2-1): ArmSoM-Sige7 – デュアル 2.5GbE、M.2 NVMe ストレージ、HDMI 2.1 などを備えた薄型 Rockchip RK3588 SBC
- [ノートチェック](https://www.notebookcheck.net/Banana-Pi-BPI-M7-debuts-as-new-Pico-ITX-sized-single-board-computer-with-8K-video-outputs.768533.0.html): ArmSoM-Sige7 は、8K ビデオ出力を備えた新しい Pico-ITX サイズのシングルボード コンピューターとしてデビューします
- [リリプティング](https://liliputing.com/banana-pi-bpi-m7-router-board-now-available-for-165-rk3588-processor-dual-2-5-gb-ethernet-wifi-6-and-bt-5-2): ArmSoM-Sige7 ルーターボードが $165 で入手可能になりました (RK3588 プロセッサー、デュアル 2.5 Gb イーサネット、WiFi 6 および BT 5.2)
- [その化石](https://itsfoss.com/arosom-sige7-review/): この SBC は Raspberry Pi 5 に恥をかかせる
- [電子実験室](https://www.electronics-lab.com/armsom-sige7-review-a-rockchip-rk3588-sbc-with-dual-2-5gbe-ethernet-nvme-storage-and-triple-display-output): ArmSom Sige7 レビュー - A Rockchip RK3588 SBC、デュアル 2.5GbE イーサネット、NVMe ストレージ、およびトリプル ディスプレイ出力
- [雑誌メハトロニカ](https://magazinmehatronika.com/banana-pi-bpi-m7-a-k-a-armsom-sige7-recenzija): アームサム Sige7 レンツィヤ
- [スク](https://www.sk.rs/arhiva/clanak/33374/armsom-sige7-lici-na-bananu-ali-nije): アームサム Sige7
- [技術的に不明](https://www.youtube.com/watch?v=Cw91DFgMFQQ): ArmSoM Sige7 vs Raspberry Pi 5: 究極のシングルボードバトル – 覇者は誰だ?
- [ハブル](https://habr.com/ru/companies/selectel/articles/774782/): 32 GB の RAM をサポートする単一ボード。これはどのような装置ですか?
- [プラティマ・ティンカーズ](https://www.youtube.com/watch?v=dwth8_nQvG4): ArmSoM Forge1 および Sige7 - これまでテストした中で最高の ARM SBC!
- [SBC比較](https://sbc.compare/18-armsom-sige7-8gb): Sige7 sbc.compare でのベンチマーク比較

## ユースケース {#use-case}

- [Frigate NVR 用の Rockchip RK3588 SBC の最適化: CPU、GPU、NPU、および VPU オフロード。](https://medium.com/@beegeenz/optimising-the-rockchip-rk3588-sbc-for-frigate-nvr-cpu-gpu-npu-and-vpu-offloading-ee226ee85cf1): Frigate NVR 用の Rockchip RK3588 SBC の最適化: CPU、GPU、NPU、および VPU オフロード。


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
