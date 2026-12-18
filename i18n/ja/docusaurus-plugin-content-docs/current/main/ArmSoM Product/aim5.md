---
title: "ArmSoM AIM5 | RK3576 コンピューティングモジュールのドキュメント"
description: "ArmSoM-AIM5 はRockchip RK3576 第二世代8nm 高性能 AIOT プラットフォームプロセッサーを採用"
keywords: [armsom, armsom-aim5, RK3576  Development Boards, RK3576 Core borad, rockchip]
sidebar_label: "AIM5"
sidebar_position: 3
slug: /armsom-aim5
image: /img/aim/aim5.jpg
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-aim5" className="armsom-section-anchor" />

<ProductIntro model="aim5" title="製品紹介: AIM5" />

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## 概要 {#overview}
ArmSoM-AIM5 は、Rockchip RK3576 第 2 世代8nm 高性能 AIOT プラットフォームプロセッサを採用し、4 Cortex-A72 および4 Cortex-A53 と独立した NEON コプロセッサを統合します。複数の強力な組み込みハードウェア エンジンが組み込まれており、ハイエンド アプリケーションに優れたパフォーマンスを提供し、4K@120fps H.265、VP9、AVS2、および AV1 デコーダをサポートし、4k@60fps H.264 デコーダをサポートします。 4K@60fps H.264 および H.265 エンコーダー、内蔵 3D GPU もサポート、OpenGL ES1.1/2.0/3.2、OpenCL 2.0、および Vulkan と完全互換1.1。

ARM PC、エッジ コンピューティング、パーソナル モバイル インターネット デバイス、その他のマルチメディア製品に適用できます。
![ArmSoM-AIM5](/img/aim/aim5.jpg)

<div className="armsom-image-caption">ArmSoM-AIM5</div>


### 主要なパラメータ {#key-parameters}

- SOC: Rockchip RK3576
- CPU: クアッドコア Cortex-A72 @ 2.2GHz およびクアッドコア Cortex-A53 @ 1.8GHz に加えて、独立した NEON コプロセッサーが統合されています。
- GPU: ARM Mali G52 MC3 GPU。
- NPU: 最大 6TOPs (INT8) の演算能力を備え、INT4/INT8/INT16 の混合演算をサポートします。
- VPU/コーデック:
  - ハード デコード: H.264、H.265、VP9、AV1、AVS2、特に8K@30fps または 4K@120fps をサポート 最高品質の JPEG デコーダー 4K@60fps
  - ハードコード: H.264 および H.265 をサポートし、JPEG が最高の 4K@60fps です。
- RAM: 8/16GB 32 ビット LPDDR5、RK3576 は16GB までサポートします。
- フラッシュ: 32/64/128GB eMMC。
- **モジュール入力電圧**: 推奨 4.0V、上限 5.5V（超過禁止）. ピーク入力電流: 3A.
- 使用温度：0℃ ~ 80℃
- オペレーティングシステム
  - Rockchip 公式サポート：Android 14，Debian12，Buildroot
  - サードパーティサポート：Armbian
- サイズ：69.6 mm x 45 mm

### モジュールの電源設計 {#module-power-supply}

| 項目 | 説明 |
| --- | --- |
| 推奨電源電圧 | 4.0V DC |
| 入力電圧の上限 | 5.5V。超えてはならない上限であり、推奨動作電圧ではありません |
| ピーク入力電流 | モジュール入力側で 3A（キャリアボードと周辺機器を除く） |

**モジュールに 5V を直接供給できますか？**

標準の電源設計には、5V ではなく安定化した 4.0V を推奨します。PMIC の入力は 5.5V を超えてはなりません。DC-DC 出力の誤差、起動時のオーバーシュート、負荷変動による過渡的な過電圧で上限を超えると、PMIC が損傷するおそれがあります。公称電圧だけで判断せず、電圧の余裕を確保してください。

電源はモジュールのピーク入力電流 3A に対応し、キャリアボード、周辺機器、負荷変動に対する余裕も別途確保してください。モジュール入力端で電圧、リップル、起動時および負荷切り替え時のオーバーシュートを確認してください。この値はモジュール入力専用です。キャリアの DC 端子、USB、周辺機器にはそれぞれの仕様を適用し、12V などのキャリア入力をモジュールの電源ピンに直接接続しないでください。


<span id="doc-section-2" className="armsom-section-anchor" />

## はじめに {#getting-started}

<a href="#aim-io-user-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>✈️</i>
        </div>
        <div class="content">
            <h2>AIM5 ユーザーマニュアル</h2>
            <p>AI モジュールの使用を開始する方法</p>
        </div>
    </div>
</a>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## ハードウェア {#hardware}

### ハードウェアインターフェース {#hardware-interface}

![ArmSoM-AIM5-front & back](/img/aim/armsom-aim5-front&back.png)

<div className="armsom-image-caption">ArmSoM-AIM5-前 &amp; 後</div>


:::tip

AIM5 のすべてのピンは、同じ寸法で NVIDIA Jetson TX2 および NVIDIA Jetson Nano と互換性があります。

:::

### 製品図 {#product-diagram}


**USB トポロジ:** モジュール コネクタ テーブルのUSBHUB_HOST1–4 は、4 つの独立した SoC コントローラーではなく、モジュール ハブのダウンストリーム ポートです。 AIM-IO V1.1 には RTS5411S ハブもあります。 USB-A ポートはアップストリーム帯域幅を共有します。 USB3、PCIe、および SATA の同時動作は、モジュール PHY 多重化とシステム イメージに依存します。

### ハードウェア仕様 {#hardware-specifications}
<details>
    <summary>
        AIM5 ハードウェア仕様
    </summary>

<table>
    <thead>
        <tr>
            <th>カテゴリ</th>
            <th>機能</th>
      </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th>ディスプレイ</th>
            <th><li>1x DP インターフェース</li><li>1x HDMI/eDP コンボインターフェース</li> <li>2 レーン MIPI DSI ポート </li></th>
        </tr>
        <tr>
            <th>カメラ</th>
            <th><li>1x 4-レーン + 4x 2-レーン MIPI CSI インターフェイス、1 行あたり最大 2.5Gbps</li></th>
        </tr>
        <tr>
            <th>ネットワーク</th>
            <th>
              <li>1 GMAC、RGMII / RMII インターフェース付き</li>
              <li>10/100/1000Mbps データ転送速度をサポート</li>
            </th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>2 選択可能な PCIe 2.1 ×1 インターフェイス、それぞれ最大 5 Gbps。 ×2 リンクは 1 つもありません。 PCIe/SATA/PHY を共有する USB3 機能は相互に排他的です。</li></th>
        </tr>
         <tr>
            <th>USB</th>
            <th><li>1x USB 3.0 (Gen1)</li><li>3x USB 2.0</li></th>
        </tr>
         <tr>
            <th rowspan="3">その他</th>
            <th ><li>UART デバッグ x1、UART+フロー制御 x2</li><li>SPI x2</li><li>I2C 1.8V x1，I2C 3.3V x3</li><li>缶×1</li><li>I2S x2</li><li>SD 4.0、SDHOST 4.0、および SDIO 3.0</li><li>PWM x4、複数のGPIO</li></th>
        </tr>
    </tbody>
</table>

</details>

### 競合他社の仕様比較 {#competitor-specifications-comparison}

<details>
    <summary>
        AIM5 ハードウェア仕様
    </summary>

| 仕様                        | ArmSoM-AIM5               | Jetson ナノ (NVIDIA)                |
|--------------------------------------|-----------------------------------|--------------------------------|
| CPU  |<div className='armsom-color'>クアッドコア ARM®Cortex®-A72 + クアッドコア ARM®Cortex®-A53</div> | クアッドコア ARM® Cortex®-A57 MPCore プロセッサ  | 
| GPU        |  ARM マリ G52 MC3 GPU  |128 コア Maxwell GPU  |
| NPU | 6TOPs（INT8） | - |
| 記憶           |8/16GB 32ビット LPDDR4x、2112MHz   | 4GB 64 ビット LPDDR4、1600MHz                                   | 
| ストレージ          |  microSD カード、32/64/128GB eMMC 5.1 フラッシュストレージ | microSD カード、16GB eMMC 5.1 フラッシュ ストレージ                    |
| ビデオエンコーディング   | <div className='armsom-color'>H.264 と H.265 をサポートし、JPEG が最高の4K@60fps</div>| 250 MP/秒、1x 4K@30 (HEVC)、2x 1080p@60 (HEVC)、4x 1080p@30 (HEVC) | 
| ビデオのデコード   | <div className='armsom-color'>8K@30fps または 4K@120fps H.264、H.265、VP9、AV1 および AVS2、最大 4K JPEG</div> | 500 MP/秒、1x 4K@60 (HEVC)、2x 4K@30 (HEVC)、4x 1080p@60 (HEVC)、8x 1080p@30 (HEVC) |
| USB ポート        | 1 USB 3.0,  3 USB 2.0       | 1 USB 3.0, 3 USB 2.0                                         | 
| イーサネット         | 1 10/100/1000 BASE-T   | 1 10/100/1000 BASE-T                                         | 
| CSIインターフェース   |1x 4 レーン + 4x 2 レーン MIPI CSI インターフェイス、回線あたり最大 2.5Gbps、回線あたり最大 2.5Gbps| 12 チャネル (3x4 または 4x2) MIPI CSI-2 D-PHY 1.1 (18 Gbps)      |
| I/O               |3 UARTs、2 SPIs、2 I2S、4 I2Cs、複数のGPIOs               | 3 UARTs、2SPIs、2 I2S、4 I2Cs、複数のGPIOs  | 
| PCIE             |<div className='armsom-color'>2 × PCIe 2.1 ×1 (マルチプレクサ)</div>| 1 1/2/4レーン PCIE2.0 |
| HDMI 出力      |<div className='armsom-color'>1 HDMI OUT2.1 / 1 eDP 1.3 </div>| 1 HDMI 2.0                                                   |
| DPインターフェース     | 1 DP1.4a | 1 DP1.2                                                      |
| eDP/DP インターフェース | <div className='armsom-color'>1 eDP 1.3 / 1 HDMI OUT2.1</div>| 1 eDP 1.4 / 1 DP                                             |
| DSIインターフェース    | 1 DSI (1 x2) 2 同期|1 DSI (1 x2) 2 同期                                          | 
| OSサポート       | <div className='armsom-color'>サポートDebian、Ubuntu、Armbian</div>  | NVIDIA JetPack ソフトウェア スイート                                | 
| サイズ             | 69.6 mm x 45 mm  | 69.6 mm x 45 mm                                              | 
| フォームファクター      | 260ピンエッジコネクタ                                       | 260ピンエッジコネクタ     |

</details>

### 関数インターフェース定義 {#function-interface-definition}

<details>
    <summary>
       40-PIN
    </summary>
AIM5 は、AIM7 と同じ AIM-IO キャリアを使用します。このテーブルは、AIM-IO V1.1 の J41 を AIM5 の RK3576 GPIOs にマッピングします。 AIM7/RK3588 GPIO の番号は使用しないでください。数値はバンク × 32 + グループ × 8 + オフセットを使用します。デバイスツリーでマルチプレクサ機能を選択します。レベルシフタを経由する信号もキャリア回路によって制約されます。

<div className='gpio_style'>

| GPIO番号 | 機能 | ピン | ピン | 機能 | GPIO番号 |
 :-----------: | :-------------: | :--------: | :--------: | :--------: | :------------: | 
|  | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V |  |
| 23 | SAI0_LRCK_M1/I2C3_SDA_M1/SPI0_CLK_M0/GPIO0_C7_d | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V |  |
| 22 | SAI0_SCLK_M1/I2C3_SCL_M1/SPI0_CSN0_M0/GPIO0_C6_d | <div className='green'>5</div> | <div className='black'>6</div> | GND |  |
| 60 | UART10_RTSN_M1/I2C5_SCL_M1/GPIO1_D4_d | <div className='green'>7</div> | <div className='green'>8</div> | UART5_TX_M0/SPI3_MISO_M1/I2C3_SDA_M2/GPIO3_D5_d | 125 |
|  | GND | <div className='black'>9</div> | <div className='green'>10</div> | UART5_RX_M0/SPI3_CLK_M1/I2C3_SCL_M2/GPIO3_D4_d | 124 |
| 127 | UART5_RTSN_M0/SPI3_CSN1_M1/PWM2_CH7_M3/GPIO3_D7_d | <div className='green'>11</div> | <div className='green'>12</div> | SAI2_SCLK_M0/UART10_RX_M1/I3C0_SDA_PU_M1/GPIO1_D1_d | 57 |
| 75 | UART1_RTSN_M1/SPI4_CLK_M3/GPIO2_B3_d | <div className='green'>13</div> | <div className='black'>14</div> | GND |  |
| 49 | SAI3_MCLK_M1/UART3_RX_M2/GPIO1_C1_d | <div className='green'>15</div> | <div className='green'>16</div> | UART8_TX_M1/SPI4_CSN1_M3/I2C4_SCL_M2/GPIO2_A6_d | 70 |
|  | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | UART1_CTSN_M1/SPI4_CSN0_M3/GPIO2_B2_d | 74 |
| 82 | UART11_CTSN_M1/SPI1_MOSI_M1/PWM1_CH2_M2/GPIO2_C2_d | <div className='green'>19</div> | <div className='black'>20</div> | GND |  |
| 83 | UART11_RTSN_M1/SPI1_MISO_M1/PWM0_CH0_M2/GPIO2_C3_d | <div className='green'>21</div> | <div className='green'>22</div> | UART7_RTSN_M0/SPI4_MISO_M3/GPIO2_B5_d | 77 |
| 85 | UART11_RX_M1/SPI1_CLK_M1/PWM1_CH4_M2/GPIO2_C5_d | <div className='green'>23</div> | <div className='green'>24</div> | UART11_TX_M1/SPI1_CSN0_M1/PWM1_CH3_M2/GPIO2_C4_d | 84 |
|  | GND | <div className='black'>25</div> | <div className='green'>26</div> | UART9_TX_M0/SPI1_CSN1_M1/PWM1_CH1_M2/GPIO2_C1_d | 81 |
| 16 | I2C2_SDA_M0/UART1_RX_M0/PWM1_CH3_M0/GPIO0_C0_d | <div className='green'>27</div> | <div className='green'>28</div> | I2C2_SCL_M0/UART1_TX_M0/PWM1_CH4_M0/GPIO0_B7_d | 15 |
| 98 | UART3_CTSN_M0/SPI3_MISO_M0/CAN1_TX_M3/GPIO3_A2_d | <div className='green'>29</div> | <div className='black'>30</div> | GND |  |
| 0 | GPIO0_A0_d | <div className='green'>31</div> | <div className='green'>32</div> | UART6_RX_M1/I3C1_SDA_M0/PWM2_CH3_M2/GPIO2_D3_d | 91 |
| 95 | UART9_CTSN_M0/SPI3_CSN1_M0/PWM2_CH7_M2/GPIO2_D7_d | <div className='green'>33</div> | <div className='black'>34</div> | GND |  |
| 58 | SAI2_LRCK_M0/I3C0_SCL_M1/PWM1_CH3_M1/GPIO1_D2_d | <div className='green'>35</div> | <div className='green'>36</div> | UART5_CTSN_M0/SPI3_MOSI_M1/PWM2_CH6_M3/GPIO3_D6_d | 126 |
| 76 | UART7_CTSN_M0/SPI4_MOSI_M3/GPIO2_B4_d | <div className='green'>37</div> | <div className='green'>38</div> | SAI2_SDI_M0/I3C0_SDA_M1/PWM1_CH4_M1/GPIO1_D3_d | 59 |
|  | GND | <div className='black'>39</div> | <div className='green'>40</div> | SAI2_SDO_M0/UART10_TX_M1/GPIO1_D0_d | 56 |
</div>
</details>

<details>
    <summary>
        ピンの定義
    </summary>

:::caution

AIM5 V1.0 回路図では、DP ネット ラベルとコネクタ機能名がピン 41/47/53/59 の極性で一致しません。テーブルには、トレーサビリティのために元のネット ラベルが保持されます。元の CAD ネットリストを確認せずに、これらの DP ラベルを PCB 配線リファレンスとして使用しないでください。これは、確認されている AIM-IO キャリアの使用とは別のものです。

:::

|ArmSoM-AIM5 関数 |	ピン番号	|ピン番号|	ArmSoM-AIM5 関数|
|------------------|-------------------------|-------------------------|-------------------------|
|GND_1|	1|	2|	GND_2|
|MIPI_DPHY_CSI3_RX_D0N|	3|	4|	MIPI_DPHY_CSI1_RX_D0N|
|MIPI_DPHY_CSI3_RX_D0P|	5|	6|	MIPI_DPHY_CSI1_RX_D0P|
|GND_3|	7|	8|	GND_4|
|MIPI_DPHY_CSI3_RX_CLKN|	9|	10|	MIPI_DPHY_CSI1_RX_CLKN|
|MIPI_DPHY_CSI3_RX_CLKP|	11|	12|	MIPI_DPHY_CSI1_RX_CLKP|
|GND_5|	13|	14|	GND_6|
|MIPI_DPHY_CSI3_RX_D1N|	15|	16|	MIPI_DPHY_CSI1_RX_D1N|
|MIPI_DPHY_CSI3_RX_D1P|	17|	18|	MIPI_DPHY_CSI1_RX_D1P|
|GND_7|	19|	20|	GND_8|
|MIPI_DPHY_CSI3_RX_D2N|	21|	22|	MIPI_DPHY_CSI1_RX_D2N|
|MIPI_DPHY_CSI3_RX_D2P|	23|	24|	MIPI_DPHY_CSI1_RX_D2P|
|GND_9|	25|	26|	GND_10|
|MIPI_DPHY_CSI4_RX_CLKN|	27|	28|	MIPI_DPHY_CSI2_RX_CLKN|
|MIPI_DPHY_CSI4_RX_CLKP|	29|	30|	MIPI_DPHY_CSI2_RX_CLKP|
|GND_11|	31|	32|	GND_12|
|MIPI_DPHY_CSI3_RX_D3N|	33|	34|	MIPI_DPHY_CSI1_RX_D3N|
|MIPI_DPHY_CSI3_RX_D3P|	35|	36|	MIPI_DPHY_CSI1_RX_D3P|
|GND_13|	37|	38|	GND_14|
|DP_TX_D0N/USB3_OTG0_SSRX1N|	39|	40|	MIPI_DPHY_CSI1_RX_D2N|
|DP_TX_D0N/USB3_OTG0_SSRX1P|	41|	42|	MIPI_DPHY_CSI1_RX_D2P|
|GND_15|	43|	44|	GND_16|
|DP_TX_D1N/USB3_OTG0_SSTX1N|	45|	46|	MIPI_DPHY_CSI1_RX_D0N|
|DP_TX_D1N/USB3_OTG0_SSTX1P|	47|	48|	MIPI_DPHY_CSI1_RX_D0P|
|GND_17|	49|	50|	GND_18|
|DP_TX_D2N/USB3_OTG0_SSRX2N|	51|	52|	MIPI_DPHY_CSI0_RX_CLKN|
|DP_TX_D2N/USB3_OTG0_SSRX2P|	53|	54|	MIPI_DPHY_CSI0_RX_CLKP|
|GND_19|	55|	56|	GND_20|
|DP_TX_D3N/USB3_OTG0_SSTX2N|	57|	58|	MIPI_DPHY_CSI0_RX_D1N|
|DP_TX_D3N/USB3_OTG0_SSTX2P|	59|	60|	MIPI_DPHY_CSI0_RX_D1P|
|GND_21|61|	62|	GND_22|
|HDMI_TX_D2N/EDP_TX_D2N|	63|	64|	MIPI_DPHY_CSI0_RX_D3N|
|HDMI_TX_D2P/EDP_TX_D2P|	65|	66|	MIPI_DPHY_CSI0_RX_D3P|
|GND_23|	67|	68|	GND_24|
|HDMI_TX_D1N/EDP_TX_D1N|	69|	70|	DSI_D0_N|
|HDMI_TX_D1P/EDP_TX_D1P|	71|	72|	DSI_D0_P|
|GND_25|	73|	74|	GND_26|
|HDMI_TX_D0N/EDP_TX_D0N|	75|	76|	DSI_CLK_N|
|HDMI_TX_D0P/EDP_TX_D0P|	77|	78|	DSI_CLK_P|
|GND_27|	79|	80|	GND_28|
|HDMI_TX_D3N/EDP_TX_D3N|	81|	82|	DSI_D1_N|
|HDMI_TX_D3P/EDP_TX_D3P|	83|	84|	DSI_D1_P|
|GND_29|	85|	86|	GND_30|
|GPIO2_B0|	87|	88|	DP_HPDIN_M0|
|SPI1_MOSI_M1|	89|	90|	DP_TX_AUXN|
|SPI1_CLK_M1|	91|	92|	DP_TX_AUXP|
|SPI1_MISO_M1|	93|	94|	HDMI_TX_CEC_M0|
|SPI1_CSN0_M1|	95|	96|	HDMI_TX_HPDIN_M0|
|SPI1_CSN1_M1|	97|	98|	CON98|
|UART3_TX_M1|	99|	100|	CON100|
|UART3_RX_M1|	101|	102|	GND_31|
|UART3_RTSN_M1|	103|	104|	SPI4_MOSI_M3|
|UART3_CTSN_M1|	105|	106|	SPI4_CLK_M3|
|GND_32|	107|	108|	SPI4_MISO_M3|
|USB0_DM|	109|	110|	SPI4_CSN0_M3|
|USB0_DP|	111|	112|	SPI4_CSN1_M3|
|GND_33|	113|	114|	MIPI_DCPHY_CSI_CAM0_PDN_H|
|USBHUB_HOST1_DM|	115|	116|	MIPI_DCPHY_CSI_CAM0_CLKOUT|
|USBHUB_HOST1_DP|	117|	118|	GPIO3_A2/VI_CIF_CLKO|
|GND_34|	119|	120|	MIPI_DPHY_CSI_CAM1_PDN_H|
|USBHUB_HOST2_DM|	121|	122|	MIPI_DPHY_CSI_CAM1_CLKOUT|
|USBHUB_HOST2_DP|	123|	124|	GPIO4_A3/PCIE1_WAKEn_M2|
|GND_35|	125|	126|	GPIO0_A7/SDMMC0_DET_L|
|GPIO2_B1|	127|	128|	GPIO2_B6|
|GND_36|	129|	130|	GPIO2_B7|
|PCIE0_RXN/SATA0_RXN|	131|	132|	GND_37|
|PCIE0_RXP/SATA0_RXP|	133|	134|	PCIE0_TXN/SATA0_TXN|
|GND_38|	135|	136|	PCIE0_TXP/SATA0_TXP|
|USBHUB_HOST3_DM|	137|	138|	GND_39|
|USBHUB_HOST3_DP|	139|	140|	USBHUB_HOST4_DM|
|GND_40|	141|	142|	USBHUB_HOST4_DP|
|CAN1_RX_M1|	143|	144|	GND_41|
|CAN1_TX_M1|	145|	146|	GND_42|
|GND_43|	147|	148|	UART4_CTSN_M0|
|UART4_TX_M0|	149|	150|	UART4_RTSN_M0|
|UART4_RX_M0|	151|	152|	GND_44|
|GND_45|	153|	154|	UART8_CTSN_M0|
|UART8_TX_M0|	155|	156|	UART8_RTSN_M0|
|UART8_RX_M0|	157|	158|	GND_46|
|GND_47|	159|	160|	PCIE0_REFCLKN|
|USB3_HOST1_SSRXN|	161|	162|	PCIE0_REFCLKP|
|USB3_HOST1_SSRXP|	163|	164|	GND_48|
|GND_49|	165|	166|	USB3_HOST1_SSTXN|
|PCIE1_RXN|	167|	168|	USB3_HOST1_SSTXP|
|PCIE1_RXP|	169|	170|	GND_50|
|GND_51|	171|	172|	PCIE1_TXN|
|PCIE1_REFCLKN|	173|	174|	PCIE1_TXP|
|PCIE1_REFCLKP|	175|	176|	GND_52|
|GND_53|	177|	178|	MOD_SLEEP|
|PCIE0_WAKEn_M2|	179|	180|	PCIE0_CLKREQn_M2|
|PCIE0_PERSTn|	181|	182|	PCIE1_CLKREQn_M2|
|PCIE1_PERSTn|	183|	184|	PHY0_MDI0-|
|I2C2_SCL_M0_CC_RTC|	185|	186|	PHY0_MDI0+|
|I2C2_SDA_M0_CC_RTC|	187|	188|	PHY0_LED2/CFG_LDO1|
|I2C3_SCL_M1|	189|	190|	PHY0_MDI1-|
|I2C3_SDA_M1|	191|	192|	PHY0_MDI1+|
|SAI2_SDO_M0|	193|	194|	PHY0_LED0/CFG_EXT|
|SAI2_SDI_M0|	195|	196|	PHY0_MDI2-|
|SAI2_LRCK_M0|	197|	198|	PHY0_MDI2+|
|SAI2_SCLK_M0|	199|	200|	GND_54|
|GND_55|	201|	202|	PHY0_MDI3-|
|UART5_TX_M0|	203|	204|	PHY0_MDI3+|
|UART5_RX_M0|	205|	206|	GPIO2_D3/PWM2_CH3_M2|
|UART5_RTSN_M0|	207|	208|	GPIO2_D4/PWM2_CH4_M2|
|UART5_CTSN_M0|	209|	210|	CLK1_32K_OUT|
|GPIO1_D4/SAI2_MCLK_M0| 211| 212|  GPIO2_C0|
|I2C4_SCL_M1|	213|	214|	RECOVERY_KEY|
|I2C4_SDA_M1|	215|	216|	GPIO0_A0/REF_CLK0_OUT|
|GND_56|	217|	218|	GPIO1_C1/SAI3_MCLK_M1|
|SDMMC_DAT0|	219|	220|	SAI3_SDO_M1|
|SDMMC_DAT1|	221|	222|	SAI3_SDI_M1|
|SDMMC_DAT2|	223|	224|	SAI3_LRCK_M1|
|SDMMC_DAT3|	225|	226|	SAI3_SCLK_M1|
|SDMMC_CMD|	227|	228|	GPIO2_D7/CAM2_CLKOUT|
|SDMMC_CLK|	229|	230|	GPIO2_D5/PWM2_CH5_M2|
|GND_57|	231|	232|	I2C0_SCL_M0|
|SHUTDOWN_REQ|	233|234|	I2C0_SDA_M0|
|PMIC_BBAT|	235|	236|	UART0_TX_M0_DEBUG|
|POWER_EN|	237|	238|	UART0_RX_M0_DEBUG|
|SYS_RESET|	239|	240|	SLEEP/WAKE
|GND|	241|	242|	GND|
|GND|	243|	244|	GND|
|GND|	245|	246|	GND|
|GND|	247|	248|	GND|
|GND|	249|	250|	GND|
|VDD_IN|	251|	252|	VDD_IN|
|VDD_IN|	253|	254|	VDD_IN|
|VDD_IN|	255|	256|	VDD_IN|
|VDD_IN|	257|	258|	VDD_IN|
|VDD_IN|	259|	260|	VDD_IN  |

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
            <h2>AIM5 カーネル</h2>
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
            <h2>AIM5 uboot</h2>
            <p>ArmSoM/u-boot</p>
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

### 公式画像 {#official-images}

ArmSoM は、次の公式システム イメージを提供します。共有ドライブ内の一致する製品フォルダーとイメージ バージョンを選択します。

以下のシステムは、ArmSoM によって正式にテストおよび検証されています。 

Googleドライブ:
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Googleドライブ</span>
</a>

| ロゴ  | 説明  | ダウンロード|
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 AIM5:** <br/>Debian 12 (本の虫) システム イメージ。共有ドライブ内の一致する製品フォルダーを開きます。利用可能なバージョンとデスクトップのバージョンがそこにリストされています。 | [Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **AIM5 の Android 14 :** <br/>最新の OS アップグレードにより、デバイスをより個人的なものにし、保護し、アクセスしやすくします。写真品質の向上、新しいテーマ、AI 生成の壁紙。あなたの健康、安全、データに関するプライバシーの最新情報。そしてアクセシビリティ機能も拡張されました。 |[Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### サードパーティシステム {#third-party-systems}

| ロゴ  | 説明  | ダウンロード|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian の AIM5 :** <br/>  Armbian は、さまざまなシングルボード コンピューターの可変ユーザー空間構成に基づいて、ユーザーが動作するカーネルですぐに使用できるイメージを作成できるようにするコンピューティング構築フレームワークです。通常は Debian または Ubuntu に基づいて、サポートされている一部のシングルボード コンピューター用にさまざまな事前構築済みイメージを提供します。 | [アルビアンイメージ](https://armbian.com/boards?vendor=armsom)     |

### ハードウェアの材質 {#hardware-material}

開発キットの回路図、PCB、DXFなどのハードウェア情報を取得し、迅速に開発に投資します。

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>ダウンロードリンク</span>
</a>

<br/>

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📦</i>
            </div>
            <div class="content">
                <h2>AIM5 回路図</h2>
            </div>
        </div>
    </a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>AIM5 2D</h2>
        </div>
    </div>
</a>

</div>

<span id="aim-io-doc-section-2" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## AIM5 ユーザーマニュアル {#aim-io-user-manual}

AIM-IO ユーザーマニュアルは、AIM 製品の基本的な使用法と、ArmSoM-AIM 🚀 を使い始めるために必要な準備をユーザーが理解するのに役立ちます。

<span id="aim-io-doc-section-3" className="armsom-section-anchor" />

### はじめに {#aim-io-getting-started}

#### ツールの準備 {#aim-io-tools-preparation}

キット用の電源を用意し、起動先として内蔵 eMMC または microSD のいずれかを選びます。周辺機器は用途に合わせて用意してください。

| 用途 | 用意するもの |
| --- | --- |
| キットの電源 | AIM5 + AIM-IO V1.1 と、DC 12 V / 2–3 A の電源アダプター。丸型プラグは外径 5.5 mm、内径 2.0 mm。 |
| 内蔵 eMMC への書き込み | AIM-IO の USB-C ポートと PC をデータ転送対応の USB-C ケーブルで接続します。書き込み中は電源を接続したままにします。 |
| microSD からの起動 | 8 GB 以上、Class 10 以上の microSD（TF）カードとカードリーダー。 |
| ローカルデスクトップ | HDMI または DisplayPort 対応モニター、対応する映像ケーブル、キーボード、マウス。 |
| SSH によるリモート接続 | 初期設定時にホスト名、ユーザーアカウント、ネットワーク、SSH を設定します。有線接続には Ethernet ケーブルを用意します。 |
| カメラ | [ArmSoM Camera Module 1](./armsom-camera-module1) (OV13850) |
| MIPI ディスプレイ | [Display 10 HD](./armsom-display-10-hd) |

ArmSoM で動作確認した SanDisk 製カードは、開発用の 32 GB microSD、連続運転用の 32 GB ドライブレコーダー・監視カメラ用カード、8 GB Class 10、128 GB Class 10 microSDXC（48 MB/s）です。

#### 電源 {#aim-io-power-supply}

電源アダプターは AIM-IO の DC ジャックに接続します。モジュール自体の給電仕様は[モジュールの電源](#module-power-supply)を参照してください。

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
</div>

<span id="aim-io-doc-section-4" className="armsom-section-anchor" />

### 書き込み方法の選択 {#aim-io-image-burning-options}

<FlashOptions model="aim5" />

ArmSoM シリーズのシステム イメージにはさまざまなルート ファイル システムが含まれており、ニーズに応じて適切なイメージを選択できます。

:::info
情報
システムイメージには、ArmSoM シリーズ製品の動作に必要なLinux カーネル、基本プログラムなどが含まれています。したがって、製品を操作する前にイメージをインストールする必要があります。

:::

#### システムイメージの取得 {#aim-io-obtaining-the-system-image}

Google ドライブのリソース紹介ページにアクセスして、システム イメージを入手します。 [Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)

:::tip
1. 公式イメージのデフォルトのユーザー名/パスワードは、armsom/armsom または root/root です。
2. Ubuntu、Armbian、および OpenWrt は、ArmSoM によって提供されるオープンソース愛好家に、より多くの選択肢を提供します。

:::

#### Ubuntu、Armbian、または OpenWrt システムの書き込み {#aim-io-burning-ubuntu-armbian-or-openwrt-systems}

<span id="flash-community-sd" className="armsom-section-anchor" />

##### カードリーダーを使って microSD に書き込む {#aim-io-using-a-card-reader-to-burn-to-microsd}

**Etcher を使用してオペレーティング システム イメージを MicroSD に書き込む**

この方法は、システムを SD カードに書き込むのに適しており、Windows、macOS、および Linux x64 オペレーティング システムで利用できます。

:::tip
ヒントの準備
1. microSDカード
2. SDカードリーダー
3. 対応する Ubuntu / Armbian / OpenWrt システム イメージをダウンロードします
4. SD カードを SD リーダーに挿入し、コンピューターの USB ポートに接続します。

:::

**Etcher を使用してオペレーティング システム イメージを MicroSD に書き込む**

1. balenaEtcher を次からダウンロードします。 [バレナのウェブサイト](https://etcher.balena.io/)、ホスト オペレーティング システムのバージョンを選択します。 Linux バージョンは AppImage 形式です。
2. MicroSD カードを MicroSD リーダーに挿入します。
3. Etcher ウィンドウを開き、「ファイルからフラッシュ」を選択し、ダウンロードしたイメージを見つけます。ダブルクリックして選択します。

![balenaEtcher-flash-from-file](/img/tools/balenaEtcher-flash-from-file.png)

<div className="armsom-image-caption">balenaEtcher ファイルからのフラッシュ</div>


4. 「ターゲットの選択」をクリックして、書き込み先のMicroSDカードを選択します。
5. 「フラッシュ」をクリックし、プロセスが完了するまで待ちます。これには時間がかかる場合があります。
6. 書き込みが成功すると、確認メッセージが表示されます。

![balenaEtcher-flash-success](/img/tools/balenaEtcher-flash-success.png)

<div className="armsom-image-caption">balenaEtcher-フラッシュ-成功</div>


:::tip
 フラッシュに失敗した場合
1. Windows では、イメージ書き込みプロセスを「管理者として実行」する必要があります。一部の Linux ユーザーは、 `chmod` コマンドを実行して実行可能にします。
2. 画像の書き込みに失敗した場合は、再度お試しください。

:::

**Win32DiskImager を使用してオペレーティング システム イメージを MicroSD に書き込む**

1. [ダウンロード](https://win32diskimager.org/) Win32DiskImager ツール。
2. Win32DiskImager を開きます。
3. フォルダーアイコンをクリックし、書き込みたい画像を選択します。
4. 前の手順を完了したら、「書き込み」ボタンをクリックしてイメージの書き込みを開始し、プロセスが完了するまで待ちます。

<span id="flash-community-emmc" className="armsom-section-anchor" />

##### USB 経由で eMMC に書き込む {#aim-io-using-usb-cable-to-burn-to-emmc}

###### ツールの入手とインストール {#aim-io-tool-acquisition-and-installation}

イメージを eMMC に書き込むには、RKDevTool 書き込みツールと RK Driver Assistant (ドライバー アシスタント) が必要です。

リンクをクリックします: [Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)

![baidu-flash-tool](/img/general-tutorial/baidu-flash-tool.jpeg)

<div className="armsom-image-caption">百度フラッシュツール</div>


###### ドライバーアシスタントのインストール {#aim-io-installing-driver-assistant}

Driver Assistant ソフトウェア パッケージを解凍し、DriverInstall.exe をダブルクリックして、ドライバー インストール インターフェイスに入ります。

「ドライバーのインストール」をクリックしてインストールを開始します。古いバージョンのドライバが既にインストールされているかどうかが不明な場合は、まず「ドライバのアンインストール」をクリックして削除し、次に「ドライバのインストール」をクリックします。

![install-driver-assitant](/img/general-tutorial/install-driver-assitant.png)

<div className="armsom-image-caption">インストールドライバーアシスタント</div>


###### RKDevTool のインストール {#aim-io-installing-rkdevtool}

RKDevTool は、Windows プラットフォーム上の Rockchip 製品専用の USB 書き込みツールで、USB 経由でシステム イメージを製品にダウンロードできます。

パッケージを解凍した後は、インストールせずに使用できます。 RKDevTool.exe をダブルクリックしてソフトウェア インターフェイスにアクセスします。

ソフトウェアには、イメージのダウンロード (アドレスに従ってイメージを書き込むため)、ファームウェアのアップグレード、および高度な機能の 3 つの主要なセクションがあります。

###### イメージ書き込み用の MASKROM/ローダー モード {#aim-io-maskromloader-mode-for-image-burning}

このモードは、システムを焼き付けていない製品、または焼き付けたシステムが破損して実行できない製品に適しています。 **(あらゆる状況に適用可能)**.

RKDevTool 書き込みツールを開き、製品が書き込みモードになるように設定します。

```
Please refer to the product-related instructions for operations; the methods to enter Maskrom mode are generally similar across different products.

1. Prepare a Type-C cable for image burning.
2. Disconnect all possible power connections to the product, such as power cables, USB cables, etc.
3. Connect one end of the Type-C cable to the product's OTG interface and the other end to your computer's USB port, then open the RKDevTool software.
4. Short the 10 and 11 pins on the 12-pin interface (as shown) to enter loader mode, then power the product using DC.
5. Wait for the software to prompt that a MASKROM/LOADER device has been found (as shown below), then you can release the button.
6. If it does not succeed, repeat steps 2-5.
```

ピン 10 と 11 を短絡すると、ローダー モードに入ります。
![aimio-recovery](/img/aim/aimio-recovery.png)

<div className="armsom-image-caption">アイミオ回復</div>


AIM5のmaskromボタンを押し続けて、maskromモードに入ります。

![aimio-maskrom](/img/aim/aimio-maskrom.png)

<div className="armsom-image-caption">アイミオ・マスククロム</div>


システムの書き込みを開始します。

![rkdevtool-install-emmc](/img/general-tutorial/rkdevtool-install-emmc.png)

<div className="armsom-image-caption">rkdevtool-インストール-emmc</div>


1. 「画像をダウンロード」オプションを選択します。
2. ボードがマスククロムモードに入ったことを確認します。
3. 空白のセルをクリックして、使用する MiniLoaderAll および画像ファイルを選択します。対応する MiniLoaderAll と画像は Google ドライブに保存されます。
4. 「ストレージ」オプションでターゲットメディアEMMCを選択し、「アドレスによる強制書き込み」を選択して「実行」をクリックします。
5. 書き込みが完了するまで待ちます。その後、画像の右側に「Download image OK」と表示されているように、デバイスが自動的に再起動します。

#### バーニングDebian システム {#aim-io-burning-debian-system}

##### カードリーダーを使用してMicroSDに書き込む {#aim-io-using-a-card-reader-to-burn-to-microsd-1}

###### SDDiskTool のインストール {#aim-io-installing-sddisktool}

イメージを microSD に書き込むには、書き込みツール SDDiskTool_version.exe を使用する必要があります。

リンクをクリックします: [Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)

![baidu-SDDiskTool](/img/general-tutorial/baidu-sd-disk-tool.png)

<div className="armsom-image-caption">baidu-SDDiskTool</div>


パッケージを解凍した後は、インストールせずに使用できます。 SD_Firmware_Tool.exe をダブルクリックして、ソフトウェア インターフェイスにアクセスします。

###### 画像を書き込む {#aim-io-burning-the-image}

実行可能ファイル SDDiskTool (SD_Firmware_Tool.exe) を開き、SD カードを挿入します。

まず、書き込む正しい SD カードを選択し、次に機能モードを「SD ブート」に設定し、書き込むイメージを選択して、最後に「開始」をクリックして SD カードに書き込みイメージを作成します。

![SDDiskTool](/img/general-tutorial/sd-disk-tool.png)

<div className="armsom-image-caption">SDディスクツール</div>


SD カードが書き込まれている間、しばらくお待ちください。画像が大きい場合、それに応じて書き込み時間も長くなります。

:::tip
ヒントリマインダー
1. 「作成」をクリックすると、書き込みできないことを示すエラーが発生する場合があります。エラー ウィンドウを閉じて、再度作成を開始してください。それでも動作しない場合は、SD カードをフォーマットしてみてください。
2. Google ドライブからダウンロードしたファームウェアは、ロードする前に抽出する必要があります。 Windows PC でこのツールを実行するには、管理者権限で実行する必要があります。

:::

##### USB ケーブルを使用して eMMC に書き込む {#aim-io-using-usb-cable-to-burn-to-emmc-1}

RKDevTool 書き込みツールを開き、製品が書き込みモードになるように設定します。

```
1. Prepare a Type-C cable for image burning.
2. Disconnect all possible power connections to the product, such as power cables, USB cables, etc.
3. Connect one end of the Type-C cable to the product's OTG interface and the other end to your computer's USB port, then open the RKDevTool software.
4. Press and hold the Recovery button, then power the product using DC.
5. Wait for the software to prompt that a LOADER device has been found (as shown below), then you can release the button.
6. If it does not succeed, repeat steps 2-5.
```

![recovery-flash-tool](/img/general-tutorial/recovery-flash-update.png)

<div className="armsom-image-caption">リカバリフラッシュツール</div>


![maskroom-flash-tool](/img/general-tutorial/maskroot-flash-update.jpg)

<div className="armsom-image-caption">マスクルーム-フラッシュツール</div>


進行状況が右側に書き込みして表示され、完了すると次のメッセージが表示されます。
![rkdevtool-success](/img/tools/rkdevtool-success.png)

<div className="armsom-image-caption">rkdevtool-成功</div>


:::tip
 書き込み障害の分析
画像に示すように、フラッシュ処理中に「ダウンロード起動失敗」エラーが発生した場合、または処理中にエラーが発生した場合、通常、USB ケーブルの接続不良、低品質のケーブル、またはコンピューターのUSB ポートからの電力不足が原因です。トラブルシューティングを行うには、コンピューターの USB ケーブルまたは USB ポートを変更してください。

:::

確かに！翻訳は次のとおりです。

---

## インターフェースと性能のテスト {#interface-performance-tests}

<span id="aim-io-doc-section-5" className="armsom-section-anchor" />

### インターフェースの使用法 {#aim-io-interface-usage}

出力例では、AIM7 と公式の Debian 12 / Linux 6.1 を使用します。デバイス名、GPIO 番号、モジュールとイメージのオーバーレイを確認します。

#### 1。デバッグシリアルポート {#aim-io-1-debug-serial-port}

以下に示すように、USB-to-TTL シリアル アダプターをキャリア ボードのデバッグ ヘッダーに接続します。 RX/TX を交差させて、GND を接続します。

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![AIM-IO のデバッグ UART。3 番ピンは RX、4 番ピンは TX、7・9・11 番ピンは GND です。](/img/aim/aim-io-debug-uart.svg)

<figcaption>写真の向きで左から数えます。GND は 7・9・11 番ピンのいずれかに接続します。</figcaption>
</figure>

これらの番号は、40 ピン ヘッダーではなく、イメージ内のデバッグ ヘッダーを参照しています。

:::tip
 シリアルポートの設定

- ボーレート: **1500000**
- データビット: 8
- ストップビット: 1
- パリティ: なし
- フロー制御: なし

:::

シリアル端末を設定し、ボードの電源を入れてブート ログを表示し、ログインします。

| ユーザー名 | デフォルトのパスワード |
| --- | --- |
| `root` | `root` |
| `armsom` | `armsom` |

#### 2。イーサネットポート {#aim-io-2-ethernet-port}

1. まず、イーサネット ケーブルの一端を ArmSoM-AIM のイーサネット ポートに差し込み、もう一端をルーターに接続して、ネットワークが機能していることを確認します。
2. 起動後、システムは追加の設定を行わなくても、DHCP 経由でイーサネット カードに IP アドレスを自動的に割り当てます。
3. ArmSoM-AIM Linux システムの IP アドレスを確認するには、次のコマンドを使用します。

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host
       valid_lft forever preferred_lft forever
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether c2:ed:bc:48:3b:7a brd ff:ff:ff:ff:ff:ff
    inet 192.168.10.106/24 brd 192.168.10.255 scope global dynamic noprefixroute eth0
       valid_lft 86396sec preferred_lft 86396sec
    inet6 fe80::7351:88a9:9b4c:11be/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```

ArmSoM-AIM の起動後、IP アドレスを確認するには 3 つの方法があります。

- HDMI ディスプレイに接続し、システムにログインし、端末を使用して `ip a` コマンド。
- デバッグ シリアル ポート ターミナルを使用して、 `ip a` IPアドレスを確認するコマンドです。
- デバッグ シリアル ポートがない場合、または HDMI 表示がない場合は、ルーターの管理インターフェイスを通じて ArmSoM-AIM の IP アドレスを確認できます。ただし、この方法ではArmSoM-AIM の IP アドレスを表示できないことがよくあります。表示されない場合は、次のトラブルシューティング手順に従ってください。
    - まず、Linux システムが正しく起動しているかどうかを確認します。 ArmSoM-AIM の緑色の LED が点灯している場合は、通常、正常に起動していることを示します。赤色の LED のみが点灯している場合、システムは正しく起動していません。
    - イーサネット ケーブルがしっかりと接続されていることを確認するか、別のケーブルを試してください。
    - 多くの問題は、ルータが IP アドレスを正しく割り当てていない、または IP アドレスを割り当てているのに管理インターフェイスに表示されないことが原因で発生するため、別のルータでテストします。
    - 代替ルータが利用できない場合は、HDMI ディスプレイを接続するか、デバッグ シリアル ポートを使用して IP アドレスを確認します。

:::tip

ArmSoM-AIM は設定を必要とせずに、DHCP 経由で IP アドレスを自動的に割り当てることに注意することが重要です。

:::

4. を使用します。 `ping` ネットワーク接続を確認するコマンド。

ネットワーク接続をテストするコマンドは次のとおりです。中断できます `ping` Ctrl+C ショートカットを使用してコマンドを実行します。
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

#### 3。 M.2 キー E (Wi-Fi / Bluetooth) {#aim-io-3-m2-key-e-wi-fi--bluetooth}

AIM-IO は M.2 Key E スロットを提供します。次の例では、テスト済みの **インテルAX200**: Wi-Fi は PCIe を使用し、Bluetooth は USB を使用します。ボードの電源を入れる前に、カードを取り付け、アンテナを接続します。

##### AX200の識別 {#aim-io-identify-the-ax200}

```bash
armsom@armsom:~$ lspci -nnk -s 01:00.0
```

ボードから収集された出力:

```text
01:00.0 Network controller [0280]: Intel Corporation Wi-Fi 6 AX200 [8086:2723] (rev 1a)
        Subsystem: Intel Corporation Wi-Fi 6 AX200NGW [8086:0084]
        Kernel driver in use: iwlwifi
        Kernel modules: iwlwifi
```

使用する `lspci -nn` まず実際の PCIe アドレスを見つけます。 `Kernel driver in use: iwlwifi` ドライバーがバインドされていることを確認します。ログが報告している場合 `no suitable firmware found`、画像に次のものが含まれていることを確認します。 `/lib/firmware/iwlwifi-cc-a0-72.ucode`.

##### Wi-Fiを使用する {#aim-io-use-wi-fi}

1. NetworkManager を起動し、Wi-Fi を有効にして、ワイヤレス インターフェイス名 (`wlp1s0` この例では):

```bash
armsom@armsom:~$ sudo systemctl start NetworkManager
armsom@armsom:~$ sudo nmcli radio wifi on
armsom@armsom:~$ nmcli device status
```

2. 近くの Wi-Fi ネットワークをスキャンしてリストします。

```bash
armsom@armsom:~$ sudo nmcli device wifi list ifname wlp1s0 --rescan yes
```

3. ネットワークに接続し、プロンプトが表示されたらパスワードを入力します。

```bash
armsom@armsom:~$ sudo nmcli --ask device wifi connect 'YourWiFiName' ifname wlp1s0
```

NetworkManager は成功した接続を保存し、その後の起動時に再接続します。接続ステータスを確認します。

```bash
armsom@armsom:~$ nmcli -f DEVICE,TYPE,STATE device
```

ボードからの抜粋:

```text
DEVICE          TYPE      STATE
wlp1s0          wifi      connected
```

4. 現在の Wi-Fi 接続を切断します。

```bash
armsom@armsom:~$ sudo nmcli device disconnect wlp1s0
```

##### Bluetoothを使用する {#aim-io-use-bluetooth}

```bash
armsom@armsom:~$ lsusb -d 8087:0029
armsom@armsom:~$ bluetoothctl show
```

ボードからの抜粋:

```text
Bus 004 Device 002: ID 8087:0029 Intel Corp. AX200 Bluetooth
Controller 38:7A:0E:75:1A:15 (public)
        Name: armsom
        Alias: armsom
        Class: 0x007c0000
        Powered: yes
```

ターゲットデバイスを検出/ペアリングモードにしてから、 `bluetoothctl`。例のアドレスを、スキャン中に見つかったアドレスに置き換えます。

```text
armsom@armsom:~$ bluetoothctl
[bluetooth]# power on
[bluetooth]# agent on
[bluetooth]# default-agent
[bluetooth]# scan on
[bluetooth]# pair AA:BB:CC:DD:EE:FF
[bluetooth]# trust AA:BB:CC:DD:EE:FF
[bluetooth]# connect AA:BB:CC:DD:EE:FF
[bluetooth]# scan off
[bluetooth]# quit
```

#### 4. HDMI {#aim-io-4-hdmi}

| モデル | AIM7 | AIM5  |
| ----- | ----- | ------ |
| 解像度 | 8Kp60 | 4Kp120 |

1. HDMI ケーブルを使用して、ArmSoM-AIM をHDMI ディスプレイに接続します。
2. Linux システムの起動後に HDMI ディスプレイが画像を出力する場合、HDMI インターフェースは正常に機能しています。

:::tip

多くのラップトップには、出力機能のみをサポートする HDMI ポートがあることに注意してください。これは、他のデバイスからの HDMI 出力を画面に表示できないことを意味します。開発ボードの HDMI をラップトップ HDMI ポートに接続しようとするときは、ラップトップが HDMI 入力機能をサポートしているかどうかを確認してください。画面が表示されない場合は、サーバー バージョンでは端末のみが表示されるため、まずシステム バージョンにデスクトップ環境が含まれているかどうかを確認してください。

:::

#### 5。 DP (ディスプレイポート) {#aim-io-5-dp-displayport}

| モデル | AIM7 | AIM5  |
| ----- | ----- | ------ |
| 解像度 | 4Kp60 | 4Kp60 |

1. DP ケーブルを使用して ArmSoM-AIM を DP ディスプレイに接続します。
2. Linux システムの起動後に DP ディスプレイが画像を出力する場合、DP インターフェイスは正常に機能しています。

#### 6. USB {#aim-io-6-usb}

AIM-IO は、キーボード、マウス、USB ドライブ、および UVC カメラ用に 4 つの USB 3.0 Type-A ポートを提供します。

##### キーボード、マウス、およびUSB 速度 {#aim-io-keyboard-mouse-and-usb-speed}

キーボードまたはマウスを接続してデスクトップで使用します。次のコマンドを使用して USB トポロジを検査します。

```bash
armsom@armsom:~$ lsusb -t
```

ボードからの抜粋:

```text
/:  Bus 03.Port 1: Dev 1, Class=root_hub, Driver=xhci-hcd/1p, 5000M
    |__ Port 1: Dev 2, If 0, Class=Hub, Driver=hub/4p, 5000M
        |__ Port 4: Dev 3, If 0, Class=Mass Storage, Driver=usb-storage, 5000M
```

実際のデバイス回線の速度を確認します。 `5000M` このドライブの USB 3.0 を示します。 `480M` はUSB 2.0を示します。キーボードやマウスでは速度が遅くなるのが通常です。ルート ハブの速度だけではペリフェラルの速度を確立しません。

##### USB ストレージ {#aim-io-usb-storage}

```bash
armsom@armsom:~$ lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS /dev/sda
```

ボードから収集された出力:

```text
NAME    SIZE TYPE FSTYPE MOUNTPOINTS
sda    29.3G disk
└─sda1 29.3G part vfat
```

マウントする前に実デバイスとパーティションを確認してください。この例では、 `/dev/sda1`:

```bash
armsom@armsom:~$ sudo mkdir -p /mnt/usb
armsom@armsom:~$ sudo mount /dev/sda1 /mnt/usb
armsom@armsom:~$ ls /mnt/usb
# Unmount before unplugging the drive.
armsom@armsom:~$ sudo umount /mnt/usb
```

##### USB カメラ {#aim-io-usb-camera}

UVC 互換の USB カメラを接続し、そのノードとサポートされている形式を見つけます。このテストには MIPI カメラ ノードを使用しないでください。

```bash
armsom@armsom:~$ v4l2-ctl --list-devices
armsom@armsom:~$ v4l2-ctl -d /dev/videoX --list-formats-ext
```

`/dev/videoX` を実際の UVC キャプチャ用デバイスノードに置き換えてください。デスクトップイメージでは Cheese でもプレビューできます。

デスクトップセッションでは、次のコマンドでハードウェアデコードによるプレビューができます。ここではキャプチャノード `/dev/video40` を例にします。

```bash
gst-launch-1.0 v4l2src device=/dev/video40 \
  ! 'image/jpeg,width=1920,height=1080,framerate=30/1' \
  ! jpegparse ! mppjpegdec format=NV12 dma-feature=true \
  ! glimagesink sync=false
```

![usb-camera](/img/general-tutorial/usb-camera.webp)

<div className="armsom-image-caption">usb-camera</div>

##### USB Type-C 書き込み {#aim-io-usb-type-c-flashing}

キャリア ボードの Type-C ポートは、ローダー/マスククロム モードでフラッシュするためにコンピューターに接続します。参照 [画像書き込みオプション](#aim-io-image-burning-options) このページで。前述の 12V DC 入力を介してボードに電力を供給します。

#### 7。 TFカード {#aim-io-7-tf-card}

eMMC から起動し、TF/microSD カードを挿入し、そのデバイスとパーティションを検査します。テストした基板では、 `/dev/mmcblk1` はTFカードであり、 `/dev/mmcblk0` eMMCです。混同しないでください。

```bash
armsom@armsom:~$ lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS /dev/mmcblk1
armsom@armsom:~$ cat /sys/class/block/mmcblk1/device/type
```

ボードから収集された出力:

```text
NAME         SIZE TYPE FSTYPE MOUNTPOINTS
mmcblk1     29.1G disk
├─mmcblk1p1    8M part
├─mmcblk1p2  128M part ext2
└─mmcblk1p3   29G part ext4
SD
```

このサンプル カードにはシステム イメージが含まれています。データ カードには異なるパーティションが含まれる場合があります。ファイルシステムのあるパーティションを次から選択します `lsblk`。次の例では、3 番目のパーティションを読み取り専用でマウントします。

```bash
armsom@armsom:~$ sudo mkdir -p /mnt/tfcard
armsom@armsom:~$ sudo mount -o ro /dev/mmcblk1p3 /mnt/tfcard
armsom@armsom:~$ ls /mnt/tfcard
armsom@armsom:~$ sudo umount /mnt/tfcard
```

#### 8。 RTC {#aim-io-8-rtc}

テスト済みの AIM7 は、HYM8563 互換の RTC を使用しています。 `i2c4`。 RTC バックアップ バッテリーを接続し、デバイスの登録を確認します。

```bash
armsom@armsom:~$ cat /sys/class/rtc/rtc0/name
armsom@armsom:~$ dmesg | grep rtc-hym8563
```

ボードからの抜粋:

```text
rtc-hym8563 4-0051
[    2.149494] rtc-hym8563 4-0051: rtc information is valid
[    2.156470] rtc-hym8563 4-0051: registered as rtc0
```

RTC に書き込む前に、システム時刻が正しいことを確認してください。

```bash
armsom@armsom:~$ date
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
armsom@armsom:~$ sudo poweroff
```

RTC バッテリーは接続したままにし、主電源のみを切断します。数分後に再度電源を入れて使用してください `hwclock -r -f /dev/rtc0` 時間が進んでいることを確認します。バックアップ バッテリーを取り外しても、バッテリー バックアップによる計時はテストされません。

#### 9。 MIPI-CSI {#aim-io-9-mipi-csi}

| ポート | カメラモジュール | センサーの解像度とフレームレート |
| --- | --- | --- |
| CAM0 (J13) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#aim-io-imx219-camera) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (クロップ)<br/>640×480 @ 30 fps |
| CAM0 (J13) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#aim-io-imx219-camera) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (クロップ)<br/>640×480 @ 30 fps |
| CAM1 (J49) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#aim-io-imx219-camera) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (クロップ)<br/>640×480 @ 30 fps |
| CAM1 (J49) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#aim-io-imx219-camera) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (クロップ)<br/>640×480 @ 30 fps |
| CAM2 (J12) | [ArmSoM Camera Module 1 (OV13850)](#aim-io-ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| CAM2 (J12) | [SC132GS (DC132, カラー)](#aim-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |
| CAM3 (J24) | [ArmSoM Camera Module 1 (OV13850)](#aim-io-ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| CAM3 (J24) | [SC132GS (DC132, カラー)](#aim-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |

:::caution 注意

- **ケーブルの抜き差しは必ず電源を切ってから行ってください。** IMX219 の実際の I²C アドレスに合わせてオーバーレイを選択します。
- CAM2 は 40 ピンヘッダーの `I²C4-M3` とピンを共有します。CAM3 に OV13850 を接続する場合は `PWM2_CH7_M2` を無効にしてください。

:::

<span id="aim-io-camera-ports-and-overlays" className="armsom-section-anchor" />

**コマンドラインでカメラを有効にする（全システム対応）**

起動設定ファイルで、使用するポートとモジュールに該当する行の先頭から `#` を削除し、同じポートのほかのカメラの行をコメントアウトします。

```bash
sudo nano /boot/uEnv/uEnvarmsom-aim5-io.txt
```

```ini
# CAM0 (J13)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-imx219-cs0-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-armsom-camera-module2-imx219-j13-overlay.dtbo

# CAM1 (J49)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-imx219-cs1-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-armsom-camera-module2-imx219-j49-overlay.dtbo

# CAM2 (J12)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-ov13850-cs2-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-sc132gs-cs2-overlay.dtbo

# CAM3 (J24)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-ov13850-cs3-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-sc132gs-cs3-overlay.dtbo
```

**グラフィカルメニュー · ArmSoM OS のみ**

端末で `sudo armsom-overlay` を実行します。↑/↓ と Space で対象ポートの現在の選択を解除し、新しいモジュールを選びます。Esc を押し、**Review** で **OK** を選んで Enter を押します。詳しくは[オーバーレイ設定ガイド](/advanced-manual/overlay#menu-config)をご覧ください。

どちらの方法でも、設定を保存したら `sudo reboot` を実行します。オーバーレイが見つからない場合は、ボードに対応するカーネルとデバイスツリーのファイルを更新してください。

<span id="aim-io-check-sensor-ids" className="armsom-section-anchor" />

<span id="camera-list" className="armsom-section-anchor" />

**カメラと映像ノードの確認**

```bash
armsom-camera list
```

機種とコネクタ番号から `/dev/videoN` を確認し、以下のコマンドのノードを置き換えます。同じ機種を 2 台接続した場合は、機種名の代わりに `list` に表示された ID または映像ノードを指定します。

<span id="aim-io-basic-commands-and-tools" className="armsom-section-anchor" />

<details>
<summary>カメラ用ツールのインストール（必要な場合）</summary>

`gst-launch-1.0` が見つからない場合は、次のコマンドを実行してください。

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

静止画と動画はデスクトップ版と Server 版で撮影できます。プレビューはデスクトップ専用です。`Ctrl+C` で終了します。 切り替える前にすべての撮影とプレビューを停止します。

##### CAM0 (J13) / CAM1 (J49) {#aim-io-csi-imx219}

###### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#aim-io-imx219-camera}

[Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) · [ArmSoM Camera Module 2](/armsom-camera-module2)

**起動時の既定値 · 3280×2464 @ 15 fps**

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
    mpph264enc level=51 ! h264parse ! mp4mux ! filesink location=imx219.mp4
```

**デスクトップでプレビュー（ウィンドウサイズ：820×616）**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    videoscale ! video/x-raw,width=820,height=616 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>モード切り替え 1920×1080 @ 30 fps</summary>

IMX219 を 2 台使う場合は設定を共有します。`set` と `reset` の末尾に `--all` を追加し、同時に切り替えてください。

```bash
sudo armsom-camera set --camera imx219 --size 1920x1080 --fps 30 --all
armsom-camera status
```

**静止画を JPEG で保存**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=imx219-1080p.jpg
```

**H.264 動画を約 10 秒間録画（MP4）**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    mpph264enc ! h264parse ! mp4mux ! filesink location=imx219-1080p.mp4
```

**デスクトップでプレビュー（ウィンドウサイズ：960×540）**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    videoscale ! video/x-raw,width=960,height=540 ! \
    videoconvert ! ximagesink sync=false
```

| IMX219 | コマンド |
| --- | --- |
| 1640×1232 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 1640x1232 --fps 30 --all` |
| 640×480 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 640x480 --fps 30 --all` |

**既定のモードに戻す**

```bash
sudo armsom-camera reset --camera imx219 --all
```

</details>

##### CAM2 (J12) / CAM3 (J24) {#aim-io-csi-ov13850-sc132gs}

###### ArmSoM Camera Module 1 (OV13850) {#aim-io-ov13850-camera}

[ArmSoM Camera Module 1](/armsom-camera-module1)

**起動時の既定値 · 2112×1568 @ 30 fps**

自動露出でフレームレートが下がると、同じフレーム数の録画に時間がかかります。

**静止画を JPEG で保存**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850.jpg
```

**H.264 動画を録画（MP4、300 フレーム）**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    mpph264enc ! h264parse ! mp4mux ! filesink location=ov13850.mp4
```

**デスクトップでプレビュー（ウィンドウサイズ：1056×784）**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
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
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=15 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850-full.jpg
```

**H.264 動画を約 10 秒間録画（MP4）**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=75 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    mpph264enc level=52 ! h264parse ! mp4mux ! filesink location=ov13850-full.mp4
```

**デスクトップでプレビュー（ウィンドウサイズ：1056×784）**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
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

###### SC132GS (DC132) {#aim-io-sc132gs}

**起動時の既定値 · 1080×1280 @ 60 fps**

**静止画を JPEG で保存**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=120 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs.jpg
```

**H.264 動画を約 10 秒間録画（MP4）**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=600 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    identity drop-allocation=true ! queue max-size-buffers=24 max-size-bytes=0 max-size-time=0 ! \
    mpph264enc level=51 ! h264parse ! mp4mux ! filesink location=sc132gs.mp4
```

**デスクトップでプレビュー（ウィンドウサイズ：810×960）**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videoscale ! video/x-raw,width=810,height=960 ! \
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
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=240 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs-120.jpg
```

**H.264 動画を約 10 秒間録画（MP4）**

```bash
taskset -c 4-7 gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=dmabuf num-buffers=1200 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    queue max-size-buffers=24 max-size-bytes=0 max-size-time=0 ! \
    mpph264enc level=51 ! h264parse ! mp4mux ! filesink location=sc132gs-120.mp4
```

**デスクトップでプレビュー（ウィンドウサイズ：810×960）**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videoscale ! video/x-raw,width=810,height=960 ! \
    videoconvert ! ximagesink sync=false
```

`120` を希望の値に置き換え、GStreamer の `framerate` も合わせます。

**既定のモードに戻す**

120 fps では高性能コアが自動でパフォーマンスモードに切り替わります。撮影後に別のフレームレートを選ぶか、`reset` を実行すると元の周波数制御に戻ります。

```bash
sudo armsom-camera reset --camera sc132gs
```

</details>

<figure className="armsom-doc-figure">

![SiGE5 のデスクトップに表示した SC132GS カメラのプレビュー](/img/general-tutorial/armsom-sc132gs.webp)

<figcaption>armsom-sc132gs</figcaption>
</figure>

<span id="aim-io-preview-four-cameras-simultaneously" className="armsom-section-anchor" />

[AIM7 のカメラ 4 台の同時プレビュー](/armsom-aim7#aim-io-preview-four-cameras-simultaneously)は参考例です。記載のデバイス番号は AIM5 には適用できません。複数のストリームを組み合わせる前に、AIM5 の各ポートを確認してください。

:::tip

Debian 12 のデスクトップ版では、Cheese と guvcview からもカメラとモードを選択できます。詳しくは「[ArmSoM カメラアプリ](/advanced-manual/armsom-camera)」をご覧ください。

:::

#### 10。 MIPI DSI {#aim-io-10-mipi-dsi}

パネルには AIM5 オーバーレイを使用します。以下の例では、800 × 1280 パネルを使用しています。

```bash
armsom@armsom:~$ ls /boot/dtb/overlay/rk3576-armsom-aim5-display-*.dtbo
armsom@armsom:~$ sudo nano /boot/uEnv/uEnvarmsom-aim5-io.txt
```

対応する行を有効にします。

```ini
dtoverlay=/dtb/overlay/rk3576-armsom-aim5-display-800x1280-8hd-overlay.dtbo
```

保存して再起動し、ディスプレイ接続とタッチ入力デバイスを検査します。

```bash
armsom@armsom:~$ ls /sys/class/drm/
armsom@armsom:~$ cat /sys/class/drm/card*-DSI-*/status
armsom@armsom:~$ cat /proc/bus/input/devices
```

タッチ入力には、対応するパネル、コントローラー、オーバーレイが必要です。

#### 11。ファン {#aim-io-11-fan}

ファンをキャリアボードのファンコネクタに接続します。公式デバイスツリーの `pwm-fan` ドライバーは温度に応じて調整します。 hwmon の番号付けは変更される可能性があるため、 `pwmfan` 最初に:

```bash
armsom@armsom:~$ grep -H '^pwmfan$' /sys/class/hwmon/hwmon*/name
```

テストされたボードは次を使用します `hwmon7`:

```bash
armsom@armsom:~$ cat /sys/class/hwmon/hwmon7/name
armsom@armsom:~$ cat /sys/class/hwmon/hwmon7/pwm1
```

```text
pwmfan
0
```

`pwm1` は、RPM 読み取り値ではなく、0 から 255 までのPWM 制御値です。低温時の値 0 は正常です。

#### 12。 40 PIN {#aim-io-12-40-pin}

AIM-IO 40 ピン ヘッダーは、多重化された GPIO、I2C、SPI、UART、および PWM 信号を公開します。 **の [ピンテーブル](./armsom-aim7#aim-io-pin-definition) 以下の競合は AIM7 の例です**; AIM5 モジュールのドキュメントを使用して、その GPIO マッピングを確認してください。利用可能な機能は、デバイスツリーおよび接続されている他の周辺機器によって異なります。

| 有効な機能 | 避けるべき物理ヘッダーピン |
| --- | --- |
| I2C4 (RTC、CAM1、および一部のディスプレイ タッチ コントローラー) | 3, 5 |
| CAM0 I2C2 | 27, 28 |
| OV13850 のリセット、PWDN、およびクロック | 11, 15, 31, 33, 36 |
| 上記の MIPI DSI ディスプレイ構成 | 7, 32 |

カメラまたは RTC によって使用されるピンを GPIO 出力に変更しないでください。使用する前に現在の所有権を確認してください。

```bash
armsom@armsom:~$ sudo cat /sys/kernel/debug/gpio
armsom@armsom:~$ sudo cat /sys/kernel/debug/pinctrl/pinctrl-rockchip-pinctrl/pinmux-pins
```

参照 [GPIO 使用法](<../Interface Usage/2_gpio.md>), [UART 使用法](<../Interface Usage/5_uart.md>), [SPI 使用法](<../Interface Usage/7_spi.md>)、そして [PWM 使用法](<../Interface Usage/6_pwm.md>)、モジュールのピン定義から信号を選択します。周辺機器を接続する前に電源を切り、キャリアのピン定義と回路図に照らして信号電圧を確認してください。


<span id="doc-section-5" className="armsom-section-anchor" />

## 製品認証 {#product-certifications}

### CE / FCC / RoHS {#ce--fcc--rohs}

<span id="doc-section-6" className="armsom-section-anchor" />

## 供給明細書 {#supply-statement}

ArmSoM～AIM5 は、少なくとも 8 月 2034 まで生産され続けます。


## サンプルを購入する  {#purchase-samples}

群衆の供給: [https://www.crowdsupply.com/armsom/rk3588-ai-module5](https://www.crowdsupply.com/armsom/rk3588-ai-module7)

ArmSoMオンラインショップ: [https://www.armsom.org/product-page/aim5](https://www.armsom.org/product-page/aim7)
 
ArmSoM Aliexpressオンラインショップ: [https://www.aliexpress.com/item/3256805434864544.html](https://www.aliexpress.com/item/3256805434864544.html) 

ArmSoM淘宝網ショップ: [https://item.taobao.com/item.htm?id=714794342755](https://item.taobao.com/item.htm?id=714794342755)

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

効果的な冷却手段がなければ、メインチップの表面温度が 60 度を超える可能性があります。デバイスを取り扱う際は、火傷を防ぐため、SoC や周囲のパワー インダクタとの直接接触を避けてください。過熱につながる局所的な熱の蓄積を防ぐために、動作中は環境が十分に換気されていることを確認してください。また、直射日光の当たる場所に置かないでください。公式から選ぶのがおすすめ [冷却ファン](./sige-active-cooling-kit), [ヒートシンク](./sige-diy-case1)、または特定の使用条件に基づいたサードパーティの冷却キットを使用して、最適な冷却パフォーマンスを確保します。

:::
