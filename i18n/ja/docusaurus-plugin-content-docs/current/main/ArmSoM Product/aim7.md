---
title: "ArmSoM AIM7 | RK3588 コンピューティングモジュールのドキュメント"
description: "ArmSoM AIM7 は、エッジ AI およびマルチメディア開発用の RK3588 コンピューティング モジュールで、8 コア CPU、最大 6 TOPS NPU パフォーマンス、メモリ オプション、キャリアボード拡張を組み合わせています。"
keywords: [ArmSoM AIM7, RK3588 compute module, edge AI module, embedded multimedia, carrier board]
sidebar_label: "AIM7"
sidebar_position: 3
slug: /armsom-aim7
image: /img/aim/aim7.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-aim7" className="armsom-section-anchor" />

<ProductIntro model="aim7" title="製品紹介: AIM7" />

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## AIM7 概要 {#overview}

ArmSoM-AIM7 は、2.4GHz、6 TOPS の演算能力 NPU を備えた新世代フラッグシップ 8 コア 64 ビットプロセッサであるRockchip RK3588 を使用し、最大32GB の大容量メモリを搭載できます。そのインターフェイスは Jetson Nano と互換性があり、PCIe インターフェイスは PCIe 3.0 4 レーンおよび PCIe 2.1 1 レーンにアップグレードされました。

:::tip
[RK3588AI Module7 ドキュメントへようこそ! RK3588AI Module7 は現在、クラウドファンディングの予熱段階にあります。キャンペーンに登録して最新情報をチェックしてください！](https://www.crowdsupply.com/armsom/rk3588-ai-module7)
:::

![ArmSoM-AIM7](/img/aim/aim7.png)

<div className="armsom-image-caption">ArmSoM-AIM7</div>


AIM7は、ARM PC、エッジコンピューティング、クラウドサーバー、人工知能、クラウドコンピューティング、仮想/拡張現実、ブロックチェーン、スマートNVRなどの分野に適用できます。


:::tip
 Rockchip RK3588
- [ArmSoM-Sige7](./armsom-sige7) AI SBC;
- [ArmSoM-AIM7](./armsom-aim7) AIM7コアボード、 [ArmSoM-AIM-IO](#aim-io)  AIM コンパニオン IO ボード;
- [ArmSoM-LM7](./armsom-lm7) LGAコアボード、 [ArmSoM-W3](./armsom-w3) LGA コアボードメーカーキット;

強力なエコシステムとさまざまな拡張モジュールを備えたArmSoM は、ユーザーがアイデアからプロトタイプ、そして量産に簡単に移行できるように支援し、メーカー、夢想家、愛好家にとって理想的なクリエイティブ プラットフォームとなります。

:::

### 主要なパラメータ  {#key-parameters}

- SOC: Rockchip RK3588
- CPU: RK3588 クアッドコア Cortex-A76 @ 2.4GHz + クアッドコア Cortex-A55 @ 1.8GHz、8nm プロセス  
- GPU: ARM Mali-G610 MP4
- NPU: 最大 6 TOPS (INT8) の計算能力、INT4/INT8/INT16 混合コンピューティングをサポート
- VPU/コーデック:  
  - ハードウェアデコード: 8K@60fps H.265/VP9/AVS2、8K@30fps H.264 AVC/MVC、4K@60fps AV1、1080P@60fps MPEG-2/-1/VC-1/VP8  
  - ハードウェアエンコーディング: 8K@30fps H.265 / H.264
- RAM: 8GB/16GB/32GB (最大32GB) 64ビット LPDDR4x
- フラッシュ: 32GB/64GB/128GB eMMC
- インターフェイスタイプ: 260ピン SO-DIMM コネクタ、Jetson TX2 NX と互換性あり
- **モジュール入力電圧**: 推奨 4.0V、上限 5.5V（超過禁止）. ピーク入力電流: 3A.
- 温度: 動作温度: 0°C ～ 80°C、保存温度: -20°C ～ 85°C
- 湿度: 相対湿度: 動作時: 10% ～ 90%、保管時: 5% ～ 95%
- オペレーティングシステム:
   - ArmSoM 公式画像: Debian 12、Ubuntu 22.04
   - サードパーティのサポート: Armbian 23.07、Ubuntu 20.04、Ubuntu22.04、Kylin OS
- PCB: 12 層 PCB ボード設計
- 重量: 17.3g
- サイズ: 69.6 mm × 45 mm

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
            <h2>AIM ユーザーマニュアル</h2>
            <p>AI モジュールの使用を開始する方法</p>
        </div>
    </div>
</a>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## AIM7 ハードウェア {#hardware}

### ハードウェアインターフェース {#hardware-interface}

![ArmSoM-AIM7-front & back](/img/aim/armsom-aim7-front&back.png)

<div className="armsom-image-caption">ArmSoM-AIM7-前 &amp; 後</div>


:::tip

AIM7 は、選択された NVIDIA Jetson キャリア ボードとの互換性を考慮して設計された 260 ピン SO-DIMM フォーム ファクターを備えています。ピンの機能、電力要件、周辺機器の互換性は、AIM7 のピン配置と検証済みのキャリア ボード構成に対して検証する必要があります。

:::

### AIM7 ブロック図 {#aim7-block-diagram}
![aim7-product](/img/aim/aim7-product.jpg)

<div className="armsom-image-caption">目的7-製品</div>


### ピンの定義 {#pin-definition}

![ArmSoM-aim7-pinlist](/img/aim/aim7-pinlist.png)

<div className="armsom-image-caption">ArmSoM-aim7-ピンリスト</div>


<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>ArmSoM-AIM7 & Jetson AIM比較表</span>
</a>
<br/>

### ハードウェア仕様 {#hardware-spec}
<details>
    <summary>
        AIM7 ハードウェア仕様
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
            <th><li>1x DP インターフェース</li><li>1x HDMI/eDP コンボインターフェース</li> <li>HDMI 〜 7680 × 4320@60 Hz; DP 最大 7680 × 4320@30 Hz; eDP 最大 3840 × 2160@60 Hz。実際のモードはキャリアボードとシステム構成によって異なります。</li></th>
        </tr>
        <tr>
            <th>カメラ</th>
            <th><li>3x 4-レーンまたは 5x 2-レーン MIPI CSI インターフェイス、各レーンは最大 2.5Gbps</li></th>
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
            <th><li>PCIe 3.0 x4: 各チャネルは最大8Gbps データレートをサポートし、4 構成モードをサポートします: 1x4、2x2、4x1、 1x2+2x1、各チャネルは最大8Gbpsのデータレートをサポートします</li><li>PCIe 2.1 x1: 各 PCIe 2.1 インターフェイスは、1 レーン、最大5Gbps データレートをサポートします</li></th>
        </tr>
         <tr>
            <th>USB</th>
            <th><li>1x USB 3.0 (Gen1)</li><li>3x USB 2.0</li></th>
        </tr>
         <tr>
            <th rowspan="3">その他</th>
            <th ><li>UART デバッグ x1、UART+フロー制御 x2</li><li>SPI x2</li><li>I2C x4</li><li>CAN x1</li><li>I2S x2</li><li>SD 4.0、SDHOST 4.0、および SDIO 3.0</li><li>PWM x3、複数のGPIOs</li></th>
        </tr>
    </tbody>
</table>

</details>

### 競合他社の仕様比較 {#competitor-specifications-comparison}
<details>
    <summary>
        AIM7 ハードウェア仕様
    </summary>

<div className='gpio_style'>

| 仕様   |ArmSoM-AIM7(Rockchip)                                       | Jetson ナノ (NVIDIA)                                         | 
| ---------------- | ------------------------------------------------------------ | ------------------------------------------------------------ |
| CPU  |<div className='armsom-color'>クアッドコア ARM®Cortex®-A76 + クアッドコア ARM®Cortex®-A55</div> | クアッドコア ARM® Cortex®-A57 MPCore プロセッサ  | 
| GPU        |  ARM マリ-G610 MP4  |128 コア Maxwell GPU  |
| NPU | 6TOPs（INT8） | - |
| 記憶           |8GB/32GB 64ビット LPDDR4x、2112MHz   | 4GB 64 ビット LPDDR4、1600MHz                                   | 
| ストレージ          |  microSD カード、32GB eMMC 5.1 フラッシュ ストレージ | microSD カード、16GB eMMC 5.1 フラッシュ ストレージ                    |
| ビデオエンコーディング   | <div className='armsom-color'>8K@30fps H.265 / H.264</div>| 250 MP/秒、1x 4K@30 (HEVC)、2x 1080p@60 (HEVC)、4x 1080p@30 (HEVC) | 
| ビデオのデコード   | <div className='armsom-color'>8K@60fps H.265/VP9/AVS2、8K@30fps H.264 AVC/MVC、4K@60fps AV1、1080P@60fps MPEG-2/-1/VC-1/VP8</div> | 500 MP/秒、1x 4K@60 (HEVC)、2x 4K@30 (HEVC)、4x 1080p@60 (HEVC)、8x 1080p@30 (HEVC) |
| USB ポート        | 1 USB 3.0,  3 USB 2.0       | 1 USB 3.0, 3 USB 2.0                                         | 
| イーサネット         | 1 10/100/1000 BASE-T   | 1 10/100/1000 BASE-T                                         | 
| CSIインターフェース   |  12 チャンネル (4x2) MIPI CSI-2 D-PHY1.1 (18 Gbps)  | 12 チャネル (3x4 または 4x2) MIPI CSI-2 D-PHY 1.1 (18 Gbps)      |
| I/O               |3 UARTs、2 SPIs、2 I2S、4 I2Cs、複数のGPIOs               | 3 UARTs、2SPIs、2 I2S、4 I2Cs、複数のGPIOs  | 
| PCIE             |<div className='armsom-color'>1 1/2/4レーン PCIE3.0 & 1 1レーン PCIE2.0</div>| 1 1/2/4レーン PCIE2.0 | 
| HDMI 出力      |<div className='armsom-color'>1 HDMI OUT2.1 / 1 eDP 1.3 </div>| 1 HDMI 2.0                                                   |
| DPインターフェース     | 1 DP1.4a | 1 DP1.2                                                      |
| eDP/DP インターフェース | <div className='armsom-color'>1 eDP 1.3 / 1 HDMI OUT2.1</div>| 1 eDP 1.4 / 1 DP                                             |
| DSIインターフェース    | 1 DSI (1 x2) 2 同期|1 DSI (1 x2) 2 同期                                          | 
| OSサポート       | <div className='armsom-color'>サポートDebian、Ubuntu、Armbian</div>  | NVIDIA JetPack ソフトウェア スイート                                | 
| サイズ             | 69.6 mm x 45 mm  | 69.6 mm x 45 mm                                              | 
| フォームファクター      | 260ピンエッジコネクタ                                       | 260ピンエッジコネクタ     |
</div>

</details>

### ハードウェアピンの定義 {#hardware-pin-definitions}

<details>
    <summary>
        ビデオ入力インターフェース
    </summary>

**2 つの MIPI DC (DPHY/CPHY) コンボ PHY**
* USE DPHY または CPHY をサポート
* 各 MIPI DPHY V2.0、4 レーン、4.5 Gbps レーンごと
* 各 MIPI CPHY V1.1、3 レーン、2.5 Gbps レーンごと
  
**4 MIPI CSI DPHY**
* 各 MIPI DPHY V1.2、2 レーン、2.5 Gbps レーンごと
* 2 DPHY を 1 つの 4-lan に結合するサポート

テーブル1。 CSI0 ピンの説明

|ピン|	ピン名	|信号の説明|	方向|	ピンの種類|
|---------|--------------|-------------------|--------------|--------------|
|2|	GND|	地面  |	|	|
|4|	CSI0_D0_N|	カメラ、CSI 0 データ 0–|	入力|	MIPI D-PHY
|6|	CSI0_D0_P|	カメラ、CSI 0 データ 0|+ 入力|	MIPI D-PHY
|8|	GND|	地面  |	|	|
|10|	CSI0_CLK_N|	カメラ、CSI 0 時計 –|	入力|	MIPI D-PHY|
|12|	CSI0_CLK_P|	カメラ、CSI 0 時計+|	入力|	MIPI D-PHY|
|14|GND|	地面  |	|	|
|16| CSI0_D1_N|	カメラ、CSI 0 データ 1–|	入力|	MIPI D-PHY|
|18| CSI0_D1_P|	カメラ、CSI 0 データ 1+|	入力	|MIPI D-PHY|
|114| CAM0_PWDN|	カメラ、CSI 0 データ 1–|	入力|	MIPI D-PHY|
|116| CAM0_MCLK|	カメラ、CSI 0 データ 1+|	入力	|MIPI D-PHY|

テーブル2。 CSI1 ピンの説明

|ピン|	ピン名	|信号の説明|	方向|	ピンの種類|
|---------|--------------|-------------------|--------------|--------------|
|1|GND|	地面  |	|	|
|3|	MIPI_CSI0_RX_D2N|	カメラ、CSI 1 データ 0–|	入力	|MIPI D-PHY
|5|	MIPI_CSI0_RX_D2P|	カメラ、CSI 1 データ 0+|	入力|	MIPI D-PHY
|7|GND|	地面  |	|	|
|9|	CSI1_CLK_N|	カメラ、CSI 1 時計 –	|入力|	MIPI D-PHY
|11| CSI1_CLK_P|	カメラ、CSI 1 時計+|	入力	|MIPI D-PHY|
|15| CSI1_D1_N|	カメラ、CSI 1 データ 1–|	入力|	MIPI D-PHY|
|17| CSI1_D1_P|	カメラ、CSI 1 データ 1+|	入力	|MIPI D-PHY|
|118| CAM1_PWDN|	カメラ、CSI 0 データ 1–|	入力|	MIPI D-PHY|
|126| CAM1_MCLK|	カメラ、CSI 0 データ 1+|	入力	|MIPI D-PHY|

テーブル3。 CSI2 ピンの説明

|ピン|	ピン名	|信号の説明|	方向|	ピンの種類|
|---------|--------------|-------------------|--------------|--------------|
|20|GND|	地面  |	|	|
|22| CSI2_D0_N|	カメラ、CSI 2 データ 0–|	入力|	MIPI D-PHY|
|24| CSI2_D0_P|	カメラ、CSI 2 データ 0+	|入力	|MIPI D-PHY|
|26|GND|	地面  |	|	|
|28| CSI2_CLK_N|	カメラ、CSI 2 時計 –|	入力|	MIPI D-PHY|
|30| CSI2_CLK_P|	カメラ、CSI 2 時計+|	入力|	MIPI D-PHY|
|32|GND|	地面  |	|	|
|34| CSI2_D1_N|	カメラ、CSI 2 データ 1–|	入力|	MIPI D-PHY|
|36| CSI2_D1_P|	カメラ、CSI 2 データ 1+|	入力	|MIPI D-PHY|
|120| CAM2_MCLK|	カメラ、CSI 2 データ 1–|	入力|	MIPI D-PHY|
|122| CAM2_PWDN|	カメラ、CSI 2 データ 1+|	入力	|MIPI D-PHY|

テーブル3。 CSI3 ピンの説明

|ピン|	ピン名	|信号の説明|	方向|	ピンの種類|
|---------|--------------|-------------------|--------------|--------------|
|19|GND|	地面  |	|	|
|21| CSI3_D0_N|	カメラ、CSI 3 データ 0–|	入力|	MIPI D-PHY|
|23| CSI3_D0_P|	カメラ、CSI 3 データ 0+	|入力	|MIPI D-PHY|
|25|GND|	地面  |	|	|
|27| CSI3_CLK_N|	カメラ、CSI 3 時計 –|	入力|	MIPI D-PHY|
|29| CSI3_CLK_P|	カメラ、CSI 3 時計+|	入力	|MIPI D-PHY|
|31|GND|	地面  |	|	|
|33|	CSI3_D1_N|	カメラ、CSI 3 データ 1–|	入力|	MIPI D-PHY|
|35|	CSI3_D1_P|	カメラ、CSI 3 データ 1+|	入力|	MIPI D-PHY|
|216| CAM3_MCLK|	カメラ、CSI 3 データ 1–|	入力|	MIPI D-PHY|
|218| CAM3_PWDN|	カメラ、CSI 3 データ 1+|	入力	|MIPI D-PHY|

テーブル4。 CSI4 ピンの説明

|ピン|	ピン名	|信号の説明|	方向|	ピンの種類|
|---------|--------------|-------------------|--------------|--------------|
|38|GND|	地面  |	|	|
|40|	CSI4_D2_N|	カメラ、CSI 4 データ 2–|	入力|	MIPI D/C-PHY|
|42|	CSI4_D2_P|	カメラ、CSI 4 データ 2+|	入力|	MIPI D/C-PHY|
|44|GND|	地面  |	|	|
|52|	CSI4_CLK_N|	カメラ、CSI 4 時計 –|	入力|	MIPI D/C-PHY|
|54|	CSI4_CLK_P|	カメラ、CSI 4 時計+|	入力	|MIPI D/C-PHY|
|46|	CSI4_D0_N|	カメラ、CSI 4 データ 0–|	入力   |MIPI D/C-PHY|
|48|	CSI4_D0_P|	カメラ、CSI 4 データ 0+|  入力   |MIPI D/C-PHY|
|58|	CSI4_D1_N|	カメラ、CSI 4 データ 1–|	入力|  MIPI D/C-PHY|
|60|	CSI4_D1_P|	カメラ、CSI 4 データ 1+|	入力|	MIPI D/C-PHY|
|64|	CSI4_D3_N|	カメラ、CSI 4 データ 3–|	入力|	MIPI D/C-PHY|
|66|	CSI4_D3_P|	カメラ、CSI 4 データ 3+|  入力|	MIPI D/C-PHY|
|228| CAM4_MCLK|	カメラ、CSI 4 データ 1–|	入力|	MIPI D-PHY|
|230| CAM4_PWDN|	カメラ、CSI 4 データ 1+|	入力	|MIPI D-PHY|

</details>

<details>
    <summary>
        ビデオ出力プロセッサ
    </summary>

**HDMI/eDP TX インターフェース**

* 各インターフェイスの x1、x2、および x4 構成をサポート
* HDMI FRL のすべてのデータ レートをサポート: 3、6、8、10、12Gbps
* eDP の 1.62Gbps、2.7Gbps、5.4Gbps をサポート
* HDMI TX の場合は最大 7680x4320@60Hz、eDP の場合は 4K@60Hz までサポート
* HDMI TX の RGB/YUV (最大 10bit) フォーマットをサポート
* eDP のコンポーネント ビデオ フォーマットごとに RGB、YCbCr 4:4:4、YCbCr 4:2:2 および 8/10 ビットをサポート
* HDMI TX の DSC 1.2a をサポート
* HDMI TX の HDCP2.3 および eDP の HDCP1.3 をサポート
  
**DP TXインターフェース**
* 2 DP TX 1.4 USB3 と組み合わせたインターフェース。1 Gen1
* 各インターフェイスの1/2/4レーンをサポート
* 1.62Gbps、2.7Gbps、5.4Gbps、8.1Gbps シリアライザーをサポート
* 最大7680x4320@30Hzまでサポート
* RGB/YUV(最大10bit)フォーマットをサポート
* シングルストリームトランスポート(SST)をサポート
* USB Type-C で DP Alt モードをサポート
* HDCP2.3、HDCP1.3をサポート

**MIPI DSIインターフェース**
* 2 MIPI DPHY 2.0 インターフェイスをサポート
* 4 データ レーンと 4.5 Gbps レーンあたりの最大データ レートをサポート
* 最大解像度 4K@60 Hz をサポート
* デュアル MIPI ディスプレイをサポート: 左右モード
* RGB (最大 10 ビット) フォーマットをサポート
* DSC 1.1/1.2a をサポート

テーブル5。 DSI ピンの説明

|ピン|	ピン名 | 信号の説明|	方向|	ピンの種類|
|---------|--------------|-------------------|--------------|--------------|
|68|GND|	地面  |	|	|
|70|	DSI_D0_N|	DSI データ 0–	|出力|	MIPI D-PHY|
|72|	DSI_D0_P|	DSI データ 0+|	出力|	MIPI D-PHY|
|74|GND|	地面  |	|	|
|76|	DSI_CLK_N|	DSI クロック –|	出力|	MIPI D-PHY|
|78|	DSI_CLK_P|	DSIクロック+ |出力	|MIPI D-PHY|
|80|GND|	地面  |	|	|
|82|	DSI_D1_N|	DSI データ 1–	|出力|	MIPI D-PHY|
|84|	DSI_D1_P|	DSI データ 1+	|出力|	MIPI D-PHY|


テーブル6。 DP / USB3.0 ピンの説明

|ピン|	ピン名	| 信号の説明	|方向	|ピンの種類|
|---------|--------------|-------------------|--------------|--------------|
|37|GND|	地面  |	|	|
|39|	DP0_TXD0_N|	ディスプレイポート 0 レーン 0-	|出力	|DP|
|41|	DP0_TXD0_P|	ディスプレイポート 0 レーン 0+	|出力	|DP|
|43|GND|	地面  |	|	|
|45|	DP0_TXD1_N|	ディスプレイポート 0 レーン 1–	|出力	|DP|
|47|	DP0_TXD1_P|	ディスプレイポート 0 レーン 1+	|出力	|DP|
|49|GND|	地面  |	|	|
|51|	DP0_TXD2_N|	ディスプレイポート 0 レーン 2–	|出力	|DP|
|53|	DP0_TXD2_P|	ディスプレイポート 0 レーン 2+	|出力	|DP|
|55|GND|	地面  |	|	|
|57|	DP0_TXD3_N|	ディスプレイポート 0 レーン 3–	|出力	|DP|
|59|	DP0_TXD3_P|	ディスプレイポート 0 レーン 3+	|出力	|DP|
|86|GND|	地面  |	|	|
|88|	DP0_HPD|	ディスプレイポート 0 ホットプラグ検出	|入力	|オープンドレイン – 1.8V|
|90|	DP0_AUX_N|	ディスプレイポート 0 Aux–	|ビディル	|DP|
|92|	DP0_AUX_P|	ディスプレイポート 0 Aux+	|ビディル	|DP|

テーブル7。 eDP/HDMI ピンの説明

|ピン|	ピン名	| 信号の説明	|方向	|ピンの種類|
|---------|--------------|-------------------|--------------|--------------|
|61|GND|	地面  |	|	|
|63|	HDMI_TXD2_N/EDP_TX0_D2N|	HDMI/EDP レーン 2–    |出力|    HDMI/EDP|
|65|	HDMI_TXD2_P/EDP_TX0_D2P|	HDMI/EDP レーン 2+	|出力|	HDMI/EDP|
|67|GND|	地面  |	|	|
|69|	HDMI_TXD1_N/EDP_TX0_D1N|	HDMI/EDP レーン 1–	|出力|	HDMI/EDP|
|71|	HDMI_TXD1_P/EDP_TX0_D1P|	HDMI/EDP レーン 1+	|出力|	HDMI/EDP|
|73|GND|	地面  |	|	|
|75|	HDMI_TXD0_N/EDP_TX0_D0N|	HDMI/EDP レーン 0–	|出力|	HDMI/EDP|
|77|	HDMI_TXD0_P/EDP_TX0_D0P|	HDMI/EDP レーン 0+	|出力|	HDMI/EDP|
|79|GND|	地面  |	|	|
|81|	HDMI_CLK_N/EDP_TX0_D3N|	HDMI/EDP クロックレーン–	|出力|	HDMI/EDP|
|83|	HDMI_CLK_P/EDP_TX0_D3P|	HDMI/EDP クロックレーン+	|出力|	HDMI/EDP|
|98|	HDMI_SDA / EDP_TX0_AUXN |	HDMI/EDP DDC SDA|ビディル	|オープンドレイン、3.3V|
|100|	HDMI_SCL / EDP_TX0_AUXP|	HDMI/EDP DDC SCL|	出力|	オープンドレイン、3.3V|
|96|	HDMI_HPD|	HDMI/EDP ホットプラグ検出|	入力	|オープンドレイン – 3.3V|
|94|	HDMI_CEC|	HDMI/EDP CEC|	ビディル|	オープンドレイン – 1.8V|
</details>


<details>
    <summary>
        SDIO
    </summary>

* SDIO3.0 プロトコルと互換性があります
* 4ビットのデータバス幅

テーブル8。 SDIO ピンの説明

|ピン|	ピン名	|信号の説明|	方向|	ピンの種類|
|---------|--------------|-------------------|--------------|--------------|
|217|GND|	地面  |	|	|
|219|	SDMMC_DAT0|	SDカードまたはSDIO データ0	|ビディル|	CMOS – 1.8V/3.3V
|221|	SDMMC_DAT1|	SDカードまたはSDIO データ1	|ビディル|	CMOS – 1.8V/3.3V
|223|	SDMMC_DAT2|	SDカードまたはSDIO データ2	|ビディル|	CMOS – 1.8V/3.3V
|225|	SDMMC_DAT3|	SDカードまたはSDIO データ3	|ビディル|	CMOS – 1.8V/3.3V
|227|	SDMMC_CMD|	SDカードまたはSDIOコマンド	|ビディル|	CMOS – 1.8V/3.3V
|229|	SDMMC_CLK|	SDカードまたはSDIO時計	|出力|	CMOS – 1.8V/3.3V
|126|	SDMMC_DET|	SD カードまたは SDIO DET	|出力|	CMOS – 1.8V/3.3V
</details>

<details>
    <summary>
        GMAC
    </summary>

テーブル9。ギガビット イーサネットのピンの説明

|ピン| 	ピン名	|信号の説明	|方向	|ピンの種類|
|---------|--------------|-------------------|--------------|--------------|
|184|	GBE_MDI0_N	|GbE トランス データ 0–	|ビディル	|MDI|
|186|	GBE_MDI0_P	|GbE トランス データ 0+	|ビディル	|MDI|
|188|	GBE_LED_LINK|イーサネットリンクLED（緑）  |出力 |	-|
|190|	GBE_MDI1_N	|GbE トランス データ 1–	|ビディル	|MDI|
|192|	GBE_MDI1_P	|GbE トランス データ 1+	|ビディル	|MDI|
|194|	GBE_LED_ACT	|イーサネットアクティビティ LED (黄色)|	出力|	-|
|196|	GBE_MDI2_N	|GbE トランス データ 2–	|ビディル	|MDI|
|198|	GBE_MDI2_P	|GbE トランス データ 2+	|ビディル	|MDI|
|200|GND|	地面  |	|	|
|202|	GBE_MDI3_N	|GbE トランス データ 3–	|ビディル	|MDI|
|204|	GBE_MDI3_P	|GbE トランス データ 3+	|ビディル	|MDI|
</details>

<details>
    <summary>
        USB3.0
    </summary>

* DP TX と組み合わせた 2 つの USB 3.0 OTG インターフェイス (USB3OTG_0 および USB3OTG_1) を内蔵
* 組み込み 1 つ USB 3.0 Combo PIPE PHY2 (USB3OTG_2) と組み合わせたホストインターフェイス

テーブル10。 USB 3.0 GEN1 ピンの説明

|ピン|	ピン名	|信号の説明|	方向|	ピンの種類|
|---------|--------------|-------------------|--------------|--------------|
|113|GND|	地面  |	|	|
|161|	PCIE20_2_RXN/SATA30_2_RXN/USBSS_RX_N	|USB SS 受信 - (USB 3.0 Ctrl #0)	|入力	|USB SS PHY|
|163|	PCIE20_2_RXP/SATA30_2_RXP/USBSS_RX_P	|USB SS受信+ (USB 3.0 Ctrl #0)	|入力	|USB SS PHY|
|166|	PCIE20_2_TXN/SATA30_2_TXN/USBSS_TX_N	|USB SS 送信 - (USB 3.0 Ctrl #0)	|出力	|USB SS PHY|
|168|	PCIE20_2_TXP/SATA30_2_TXP/USBSS_TX_P	|USB SS送信+ (USB 3.0 Ctrl #0)	|出力	|USB SS PHY|
</details>

<details>
    <summary>
        USB 2.0 ホスト
    </summary>

* USB 2.0 仕様と互換性があります
* 2 つの USB 2.0 ホストをサポート
* 高速 (480 Mbps)、フルスピード (12 Mbps)、低速 (1.5 Mbps) モードをサポート
* 拡張ホスト コントローラー インターフェイス仕様 (EHCI)、リビジョン 1.0 をサポート
* オープン ホスト コントローラー インターフェイス仕様 (OHCI)、リビジョン 1.0a をサポート

テーブル11。 USB 2.0 ピンの説明

|ピン| 	ピン名 |信号の説明	|方向	|ピンの種類|
|---|------------|-------------------|--------------|--------------|
|109|	USB0_D_N|	USB2.0 ポート 0 データ –	|ビディル	|USB PHY|
|111|	USB0_D_P|	USB2.0 ポート 0 データ+	|ビディル	|USB PHY|
|115|	USB1_D_N|	USB 2.0 ポート 1 データ –	|ビディル	|USB PHY|
|117|	USB1_D_P|	USB 2.0 ポート 1 データ+	|ビディル	|USB PHY|
|121|	USB2_D_N|	USB 2.0 ポート 2 データ –	|ビディル	|USB PHY|
|123|	USB2_D_P|	USB 2.0 ポート 2 データ+	|ビディル	|USB PHY|
</details>

<details>
    <summary>
        PCIe
    </summary>

**PCIe 2.1 インターフェース**
* PCI Express 基本仕様リビジョン 2.1 に対応
* PCIe 2.1 インターフェイスごとに 1 つのレーンをサポート
* ルート コンプレックス (RC) のみをサポート
* 5 Gbps データレートをサポート

テーブル12。 PCIe 2.1 ピンの説明

|ピン| 	ピンネーム|	信号の説明 |	方向	|ピンの種類|
|---|------------|-------------------|--------------|--------------|
|171|GND|	地面  |	|	|
|173|	PCIE1_CLK_N|	PCIe #1 基準クロック – (PCIe Ctrl #2)	|出力|	PCIe PHY|
|175|	PCIE1_CLK_P|	PCIe #1 基準クロック+ (PCIe Ctrl #2)	|出力|    PCIe PHY|
|165|GND|	地面  |	|	|
|167|	PCIE1_RX_N/SATA30_0_RXN|	PCIe #1 受信 0– (PCIe Ctrl #2 レーン 0)	|入力|	PCIe PHY|
|169|	PCIE1_RX_P/SATA30_0_RXP|	PCIe #1 受信 0+ (PCIe Ctrl #2 レーン 0)	|入力|	PCIe PHY|
|172|	PCIE1_TX_N|	PCIe #1 送信 0– (PCIe Ctrl #2 レーン 0)	|出力|	PCIe PHY|
|174|	PCIE1_TX_P|	PCIe #1 0+ (PCIe Ctrl #2 レーン 0) を送信	|出力|	PCIe PHY|
|124|	PCIE_20X1_2_WAKE|	PCIe 起きて。モジュール上の47kΩは3.3Vにプルアップされています。	|入力|	オープンドレイン – 3.3V|
|182|	PCIE_20X1_2_CLKREQ|	PCIe #1 クロックリクエスト (PCIe Ctrl #2)。モジュール上の47kΩは3.3Vにプルアップされています。	|ビディル|	オープンドレイン – 3.3V|
|183|	PCIE_20X1_2_RST|PCIe #1 リセット (PCIe Ctrl #2)。モジュール上の4.7kΩは3.3Vにプルアップされています。	|出力|	オープンドレイン – 3.3V|


**PCIe 3.0 インターフェース**
* PCI Express 基本仕様リビジョン 3.0 に対応
* デュアル動作モードをサポート: ルート コンプレックス (RC) とエンド ポイント (EP)
* サポートデータレート: 2.5 Gbps (PCIe 1.1)、5 Gbps (PCIe 2.1)、8 Gbps (PCIe 3.0)
* 1x 4 レーン、2x 2 レーン、4x 1 レーン、1x 2 レーンによる集約と分岐をサポート + 2x 1 レーン

テーブル13。 PCIe 3.0 ピンの説明

|ピン 	|ピン名	    |信号の説明 |方向|	ピンの種類|
|---|------------|-------------------|--------------|--------------|
|158|GND|	地面  |	|	|
|160	|PCIE0_CLK_N	|PCIe #0 基準クロック –                 |出力|	PCIe PHY|
|162	|PCIE0_CLK_P	|PCIe #0 基準クロック+                 |出力|	PCIe PHY|
|129|GND|	地面  |	|	|
|131	|PCIE0_RX0_N	|PCIe #0 受信 0– (PCIe Ctrl #0 レーン 0)|入力|	PCIe PHY|
|133	|PCIE0_RX0_P	|PCIe #0 受信 0+ (PCIe Ctrl #0 レーン 0) |入力|	PCIe PHY|
|132|GND|	地面  |	|	|
|134	|PCIE0_TX0_N	|PCIe #0 送信 0– (PCIe Ctrl #0 レーン 0) |出力|	PCIe PHY|
|136	|PCIE0_TX0_P	|PCIe #0 0+ (PCIe Ctrl #0 レーン 0) を送信 |出力|	PCIe PHY|
|177|GND|	地面  |	|	|
|179|PCIE_30X4_WAKE    |PCIe 起きて。モジュール上の47kΩは3.3Vにプルアップされています。|入力|	オープンドレイン – 3.3V|
|180	|PCIE_30X4_CLKREQ|PCIe #0 クロックリクエスト (PCIe Ctrl #0)。モジュール上の47kΩは3.3Vにプルアップされています。|ビディル|オープンドレイン – 3.3V|
|181	|PCIE_30X4_RST    |PCIe #0 リセット (PCIe Ctrl #0)。モジュール上の 4.7kΩ は 3.3V にプルアップされます。|ビディル|	オープンドレイン – 3.3V|
|135 |GND|	地面  |	|	|
|137	|PCIE0_RX1_N	|PCIe #0 受信 1– (PCIe Ctrl #0 レーン 1)|入力|	PCIe PHY|
|139	|PCIE0_RX1_P	|PCIe #0 受信 1+ (PCIe Ctrl #0 レーン 1)|入力|	PCIe PHY|
|138 |GND|	地面  |	|	|
|140	|PCIE0_TX1_N	|PCIe #0 送信 1– PCIe Ctrl #0 レーン 1) |出力|	PCIe PHY|
|142	|PCIE0_TX1_P	|PCIe #0 1+ (PCIe Ctrl #0 レーン 1) を送信 |出力|	PCIe PHY|
|125 |GND|	地面  |	|	|
|127|PCIE_30X1_0_WAKE    |PCIe 起きて。モジュール上の47kΩは3.3Vにプルアップされています。|入力|	オープンドレイン – 3.3V|
|212	|PCIE_30X1_0_CLKREQ|PCIe #0 クロックリクエスト (PCIe Ctrl #0)。モジュール上の47kΩは3.3Vにプルアップされています。|ビディル|オープンドレイン – 3.3V|
|195|PCIE_30X1_0_RST |PCIe #0 リセット (PCIe Ctrl #0)。モジュール上の 4.7kΩ は 3.3V にプルアップされます。|ビディル|	オープンドレイン – 3.3V|
|147 |GND|	地面  |	|	|
|149	|PCIE0_RX2_N	|PCIe #0 受信 2– (PCIe Ctrl #0 レーン 1)|入力|	PCIe PHY|
|151	|PCIE0_RX2_P	|PCIe #0 受信 2+ (PCIe Ctrl #0 レーン 1)|入力|	PCIe PHY|
|144 |GND|	地面  |	|	|
|146 |GND|	地面  |	|	|
|148	|PCIE0_TX2_N	|PCIe #0 送信 2– PCIe Ctrl #0 レーン 1) |出力|	PCIe PHY|
|150	|PCIE0_TX2_P	|PCIe #0 2+ (PCIe Ctrl #0 レーン 1) を送信 |出力|	PCIe PHY|
|130|PCIE_30X2_WAKE    |PCIe 起きて。モジュール上の47kΩは3.3Vにプルアップされています。|入力|	オープンドレイン – 3.3V|
|120	|PCIE_30X2_CLKREQ|PCIe #0 クロックリクエスト (PCIe Ctrl #0)。モジュール上の47kΩは3.3Vにプルアップされています。|ビディル|オープンドレイン – 3.3V|
|195128|PCIE_30X2_RST |PCIe #0 リセット (PCIe Ctrl #0)。モジュール上の 4.7kΩ は 3.3V にプルアップされます。|ビディル|	オープンドレイン – 3.3V|
|153 |GND|	地面  |	|	|
|155	|PCIE0_RX3_N	|PCIe #0 受信 3– (PCIe Ctrl #0 レーン 1)|入力|	PCIe PHY|
|157	|PCIE0_RX3_P	|PCIe #0 受信 3+ (PCIe Ctrl #0 レーン 1)|入力|	PCIe PHY|
|152 |GND|	地面  |	|	|
|154	|PCIE0_TX3_N	|PCIe #0 送信 3– PCIe Ctrl #0 レーン 1) |出力|	PCIe PHY|
|156	|PCIE0_TX3_P	|PCIe #0 3+ (PCIe Ctrl #0 レーン 1) を送信 |出力|	PCIe PHY|
|199|PCIE_30X1_1_WAKE    |PCIe 起きて。モジュール上の47kΩは3.3Vにプルアップされています。|入力|	オープンドレイン – 3.3V|
|211	|PCIE_30X1_1_CLKREQ|PCIe #0 クロックリクエスト (PCIe Ctrl #0)。モジュール上の47kΩは3.3Vにプルアップされています。|ビディル|オープンドレイン – 3.3V|
|197|PCIE_30X1_1_RST |PCIe #0 リセット (PCIe Ctrl #0)。モジュール上の 4.7kΩ は 3.3V にプルアップされます。|ビディル|	オープンドレイン – 3.3V|
</details>

<details>
    <summary>
        SPIインターフェース
    </summary>

* 5 SPI コントローラー (SPI0-SPI4) をサポート
* 2 つのチップセレクト出力をサポート
* シリアルマスターおよびシリアルスレーブモードをサポート、ソフトウェアで構成可能
  
テーブル14。 SPI ピンの説明

|ピン|	ピン名	|信号の説明	            |方向|ピンの種類|
|---|------------|-------------------|--------------|--------------|
|89|	SPI0_MOSI	|SPI 0 マスターアウト / スレーブイン    |ビディル	|CMOS – 1.8|
|91|	SPI0_SCK	|SPI 0 時計	                |ビディル	|CMOS – 1.8|
|93|	SPI0_MISO_M2	|SPI 0 マスターイン / スレーブアウト    |ビディル	|CMOS – 1.8|
|95|	SPI0_CS0	|SPI 0 チップセレクト 0	        |ビディル	|CMOS – 1.8|
|97|	SPI0_CS1	|SPI 0 チップセレクト 1	        |ビディル	|CMOS – 1.8|
|102 |GND|	地面  |	|	|
|104|	SPI1_MOSI	|SPI 1 マスターアウト / スレーブイン	|ビディル	|CMOS – 1.8|
|106|	SPI1_SCK	|SPI 1 時計	                |ビディル	|CMOS – 1.8|
|108|	SPI1_MISO	|SPI 1 マスターイン / スレーブアウト	|ビディル	|CMOS – 1.8|
|110|	SPI1_CS0	|SPI 1 チップセレクト 0	        |ビディル	|CMOS – 1.8|
|112|	SPI1_CS1	|SPI 1 チップセレクト 1	        |ビディル	|CMOS – 1.8|
</details>

<details>
    <summary>
        I2Cインターフェース
    </summary>
テーブル15。 I2C ピンの説明

|ピン| 	ピン名	|信号の説明|	方向|ピンの種類|
|---|------------|-------------------|--------------|--------------|
|185|	I2C0_SCL	|一般 I2C 0 時計。モジュール上の 2.2kΩ は 3.3V にプルアップされます。|	ビディル|	オープンドレイン – 3.3V
|187|	I2C0_SDA	|一般 I2C 0 データ。モジュール上の2.2kΩは3.3Vにプルアップされています。|	ビディル|	オープンドレイン – 3.3V
|189|	I2C1_SCL |一般 I2C 1 時計。モジュール上の2.2kΩは3.3Vにプルアップされています。|	ビディル|	オープンドレイン – 3.3V
|191|	I2C1_SDA	|一般 I2C 1 データ。モジュール上の2.2kΩは3.3Vにプルアップされています。|	ビディル|	オープンドレイン – 3.3V
|232|	I2C2_SCL	|一般 I2C 2 時計。モジュール上の 2.2kΩ は 1.8V にプルアップされます。|	ビディル|	オープンドレイン – 1.8V
|234|	I2C2_SDA	|一般 I2C 2 データ。モジュール上の2.2kΩは1.8Vにプルアップされています。|	ビディル|	オープンドレイン – 1.8V
|213|	CAM_I2C_SCL	|カメラI2C 時計。モジュール上の2.2kΩは3.3Vにプルアップされています。|	ビディル|	オープンドレイン – 3.3V
|215|	CAM_I2C_SDA	|カメラI2C データ。モジュール上の2.2kΩは3.3Vにプルアップされています。|	ビディル|	オープンドレイン – 3.3V
</details>

<details>
    <summary>
        UARTインターフェース
    </summary>

* 10 UART インターフェイス (UART0-UART9) をサポート
* TX および RX 動作用に 2 つの 64 バイト FIFO を内蔵
* 5 ビット、6 ビット、7 ビット、8 ビットのシリアル データの送信または受信をサポート
* スタート、ストップ、パリティなどの標準的な非同期通信ビット
* UART 動作で異なる入力クロックをサポートし、最大4 Mbps のボーレートを実現
* すべての UART インターフェイスの自動フロー制御モードをサポート

テーブル16。 UART ピンの説明

|ピン| 	ピン名	|信号の説明	        |方向|	ピンの種類
|---|------------|-------------------|--------------|--------------|
|99|	UART0_TXD	|UART #0 送信	        |出力|	CMOS – 1.8V
|101|	UART0_RXD	|UART #0 受信	        |入力|	CMOS – 1.8V
|103|	UART0_RTS	|UART #0 送信リクエスト	|出力|	CMOS – 1.8V
|105|	UART0_CTS	|UART #0 送信許可	    |入力|	CMOS – 1.8V
|201 |GND|	地面  |	|	|
|203|	UART1_TXD	|UART #1 送信	        |出力|	CMOS – 1.8V
|205|	UART1_RXD	|UART #1 受信	        |入力|	CMOS – 1.8V
|207|	UART1_RTS	|UART #1 送信リクエスト	|出力|	CMOS – 1.8V
|209|	UART1_CTS	|UART #1 送信許可	    |入力|	CMOS – 1.8V
|236|	UART2_TXD	|UART #2 送信	        |出力|	CMOS – 1.8V
|238|	UART2_RXD	|UART #2 受信	        |入力|	CMOS – 1.8V
</details>

<details>
    <summary>
        CAN バス
    </summary>

* CAN 標準フレームの送信または受信をサポート
* CAN 拡張フレームの送信または受信をサポート
* データフレーム、リモートフレーム、オーバーロードフレーム、エラーフレーム、フレーム間隔の送受信をサポート

テーブル14。 CAN ピンの説明

|ピン| 	ピン名	        |信号の説明|	方向ピンの種類
|---|------------|-------------------|--------------|--------------|
|141 |GND|	地面  |	|	|
|145|	CAN_TX	 |CAN PHY	    | 出力            |	CMOS – 3.3V
|143|	CAN_RX	 |CAN PHY 	|入力              |	CMOS – 3.3V 
</details>

<details>
    <summary>
        GPIO
    </summary>

* すべての GPIOs は割り込みの生成に使用できます
* レベルトリガーとエッジトリガー割り込みをサポート
* レベルトリガー割り込みの設定可能な極性をサポート
* 設定可能な立ち上がりエッジ、立ち下がりエッジ、および両エッジトリガー割り込みをサポート
* 構成可能なプル方向をサポート (弱いプルアップと弱いプルダウン)
* 構成可能なドライブ強度をサポート

テーブル15。 GPIO ピンの説明

|ピン| 	ピン名|	信号の説明|	方向	|ピンの種類
|---|------------|-------------------|--------------|--------------|
|87|GPIO0/GPIO1_C5/VBUS_DET|	GPIO #0 または USB 0 Vバスイネーブル #0	|ビディル	|CMOS – 1.8V
|118|GPIO01/GPIO3_A7/CAM1_PWDN|	GPIO #1 または汎用クロック|	ビディル|	CMOS – 1.8V
|124|GPIO02/GPIO3_A3/MIPI_CAM2_PDN |	GPIO #2|	ビディル|	CMOS – 1.8V
|126|GPIO03/GPIO3_D0/PCIE20X1_2_WAKEN_M0 |	GPIO #3	|ビディル|	CMOS – 1.8V
|127|GPIO04/GPIO4_A4/PCIE_30X1_0_WAKE |	GPIO #4	|ビディル|	CMOS – 1.8V
|128|GPIO05/GPIO4_B0/PCIE30X2_PERSTN_M1	 |	GPIO #5	|ビディル|	CMOS – 1.8V
|130|GPIO06/GPIO4_A7/PCIE_30X2_WAKE|	GPIO #6|	ビディル|	CMOS – 1.8V
|206|GPIO07/GPIO3_A0/PWM10|	GPIO #7 またはパルス幅変調器	|ビディル|	CMOS – 1.8V
|208|GPIO08/GPIO1_C6/PWM15_IR|	GPIO #8 またはファンタッチ	|ビディル|	CMOS – 1.8V
|211|I2S1_MCLK_M0/PCIE30X1_1_CLKREQN_M1|	GPIO #9 またはオーディオ コーデック マスター クロック|	ビディル|	CMOS – 1.8V
|212|GPIO10/GPIO4_A3/PCIE_30X1_0_CLKREQ |	GPIO #10	|ビディル|	CMOS – 1.8V
|216|GPIO11/GPIO3_B0/MIPI_CAM3_CLKOUT|	GPIO #11 または汎用クロック	|ビディル|	CMOS – 1.8V
|218|GPIO12/I2S2_MCLK_M1/MIPI_CAM3_PDN|	GPIO #12 またはパルス幅変調器	|ビディル|	CMOS – 1.8V
|228|GPIO13/GPIO3_B1/PWM2/MIPI_CAM4_CLKOUT|	GPIO #13 またはパルス幅変調器	|ビディル|	CMOS – 1.8V
|230|GPIO14/GPIO3_A1/PWM11_IR/MIPI_CAM4_PDN | GPIO #14 またはパルス幅変調器	|ビディル|	CMOS – 1.8V
</details>

<details>
    <summary>
        I2Cインターフェース
    </summary>
テーブル16。 i2s ピンの説明

|ピン| 	ピン名|	信号の説明|	方向|	ピンの種類
|---|------------|-------------------|--------------|--------------|
|199|	I2S0_SCLK/PCIE_30X1_1_WAKE	|I2S オーディオ ポート 0 クロック	|ビディル|	CMOS – 1.8V
|197|	I2S0_FS/PCIE_30X1_1_RST	|I2S オーディオ ポート 0 左/右クロック	|ビディル|	CMOS – 1.8V
|193|	I2S0_DOUT	|I2S オーディオ ポート 0 データ出力	|出力|	CMOS – 1.8V
|195|	I2S0_DIN/PCIE_30X1_0_RST|	I2S オーディオ ポート 0 データ入力	|入力|	CMOS – 1.8V
|226|	I2S1_SCLK	|I2S オーディオ ポート 1 クロック|	ビディル	|CMOS – 1.8V
|224|	I2S1_FS	|I2S オーディオ ポート 1 左/右クロック	|ビディル|	CMOS – 1.8V
|220|	I2S1_DOUT|	I2S オーディオ ポート 1 データ出力	|出力|	CMOS – 1.8V
|222|	I2S1_DIN |	I2S オーディオ ポート 1 データ入力	|入力	|CMOS – 1.8V
</details>

<details>
    <summary>
      ピンの定義
    </summary>

|ArmSoM-AIM7 関数 |	ピン番号	|ピン番号|	ArmSoM-AIM7 関数|
|------------------|-------------------------|-------------------------|-------------------------|
|GND_1|	1|	2|	GND_2|
|CSI1_D0_N|	3|	4|	CSI0_D0_N|
|CSI1_D0_P|	5|	6|	CSI0_D0_P|
|GND_3|	7|	8|	GND_4|
|CSI1_CLK_N|	9|	10|	CSI0_CLK_N|
|CSI1_CLK_P|	11|	12|	CSI0_CLK_P|
|GND_5|	13|	14|	GND_6|
|CSI1_D1_N|	15|	16|	CSI0_D1_N|
|CSI1_D1_P|	17|	18|	CSI0_D1_P|
|GND_7|	19|	20|	GND_8|
|CSI3_D0_N|	21|	22|	CSI2_D0_N|
|CSI3_D0_P|	23|	24|	CSI2_D0_P|
|GND_9|	25|	26|	GND_10|
|CSI3_CLK_N|	27|	28|	CSI2_CLK_N|
|CSI3_CLK_P|	29|	30|	CSI2_CLK_P|
|GND_11|	31|	32|	GND_12|
|CSI3_D1_N|	33|	34|	CSI2_D1_N|
|CSI3_D1_P|	35|	36|	CSI2_D1_P|
|GND_13|	37|	38|	GND_14|
|TYPEC0_SSRX1N/DP0_TXD0_N|	39|	40|	CSI4_D2_N|
|TYPEC0_SSRX1P/DP0_TXD0_P|	41|	42|	CSI4_D2_P|
|GND_15|	43|	44|	GND_16|
|TYPEC0_SSTX1N/DP0_TXD1_N|	45|	46|	CSI4_D0_N|
|TYPEC0_SSTX1P/DP0_TXD1_P|	47|	48|	CSI4_D0_P|
|GND_17|	49|	50|	GND_18|
|TYPEC0_SSRX2N/DP0_TXD2_N|	51|	52|	CSI4_CLK_N|
|TYPEC0_SSRX2P/DP0_TXD2_P|	53|	54|	CSI4_CLK_P|
|GND_19|	55|	56|	GND_20|
|TYPEC0_SSTX2N/DP0_TXD3_N|	57|	58|	CSI4_D1_N|
|TYPEC0_SSTX2P/DP0_TXD3_P|	59|	60|	CSI4_D1_P|
|GND_21|61|	62|	GND_22|
|HDMI_TXD2_N/EDP_TX0_D2N|	63|	64|	CSI4_D3_N|
|HDMI_TXD2_P/EDP_TX0_D2P|	65|	66|	CSI4_D3_P|
|GND_23|	67|	68|	GND_24|
|HDMI_TXD1_N/EDP_TX0_D1N|	69|	70|	DSI_D0_N|
|HDMI_TXD1_P/EDP_TX0_D1P|	71|	72|	DSI_D0_P|
|GND_25|	73|	74|	GND_26|
|HDMI_TXD0_N/EDP_TX0_D0N|	75|	76|	DSI_CLK_N|
|HDMI_TXD0_P/EDP_TX0_D0P|	77|	78|	DSI_CLK_P|
|GND_27|	79|	80|	GND_28|
|HDMI_CLK_N/EDP_TX0_D3N|	81|	82|	DSI_D1_N|
|HDMI_CLK_P/EDP_TX0_D3P|	83|	84|	DSI_D1_P|
|GND_29|	85|	86|	GND_30|
|GPIO0/GPIO1_C5/VBUS_DET|	87|	88|	DP0_HPD|
|SPI0_MOSI|	89|	90|	DP0_AUX_N|
|SPI0_SCK|	91|	92|	DP0_AUX_P|
|SPI0_MISO_M2|	93|	94|	HDMI_CEC|
|SPI0_CS0|	95|	96|	HDMI_HPD|
|SPI0_CS1|	97|	98|	HDMI_SDA / EDP_TX0_AUXN|
|UART0_TXD|	99|	100|	HDMI_SCL / EDP_TX0_AUXP|
|UART0_RXD|	101|	102|	GND_31|
|UART0_RTS|	103|	104|	SPI1_MOSI|
|UART0_CTS|	105|	106|	SPI1_SCK|
|GND_32|	107|	108|	SPI1_MISO|
|USB0_D_N|	109|	110|	SPI1_CS0|
|USB0_D_P|	111|	112|	SPI1_CS1|
|GND_33|	113|	114|	CAM0_PWDN|
|USB1_D_N|	115|	116|	CAM0_MCLK|
|USB1_D_P|	117|	118|	GPIO01/GPIO3_A7/CAM1_PWDN|
|GND_34|	119|	120|	CAM2_MCLK/PCIE30X2_CLKREQN_M1|
|USB2_D_N|	121|	122|	CAM2_PWDN|
|USB2_D_P|	123|	124|	GPIO02/GPIO3_A3/MIPI_CAM2_PDN|
|GND_35|	125|	126|	GPIO03/GPIO3_D0/PCIE20X1_2_WAKEN_M0|
|GPIO04/GPIO4_A4/PCIE_30X1_0_WAKE|	127|	128|	GPIO05/GPIO4_B0/PCIE30X2_PERSTN_M1|
|GND_36|	129|	130|	GPIO06/GPIO4_A7/PCIE_30X2_WAKE|
|PCIE0_RX0_N|	131|	132|	GND_37|
|PCIE0_RX0_P|	133|	134|	PCIE0_TX0_N|
|GND_38|	135|	136|	PCIE0_TX0_P|
|PCIE0_RX1_N|	137|	138|	GND_39|
|PCIE0_RX1_P|	139|	140|	PCIE0_TX1_N|
|GND_40|	141|	142|	PCIE0_TX1_P|
|CAN_RX|	143|	144|	GND_41|
|CAN_TX|	145|	146|	GND_42|
|GND_43|	147|	148|	PCIE0_TX2_N|
|PCIE0_RX2_N|	149|	150|	PCIE0_TX2_P|
|PCIE0_RX2_P|	151|	152|	GND_44|
|GND_45|	153|	154|	PCIE0_TX3_N|
|PCIE0_RX3_N|	155|	156|	PCIE0_TX3_P|
|PCIE0_RX3_P|	157|	158|	GND_46|
|GND_47|	159|	160|	PCIE0_CLK_N|
|PCIE20_2_RXN/SATA30_2_RXN/USBSS_RX_N|	161|	162|	PCIE30_CLK_P|
|PCIE20_2_RXP/SATA30_2_RXP/USBSS_RX_P|	163|	164|	GND_48|
|GND_49|	165|	166|	PCIE20_2_TXN/SATA30_2_TXN/USBSS_TX_N|
|PCIE1_RX_N/SATA30_0_RXN|	167|	168|	PCIE20_2_TXP/SATA30_2_TXP/USBSS_TX_P|
|PCIE1_RX_P/SATA30_0_RXP|	169|	170|	GND_50|
|GND_51|	171|	172|	PCIE1_TX_N/SATA30_0_TXN|
|PCIE1_CLK_N|	173|	174|	PCIE1_TX_P/SATA30_0_TXP|
|PCIE1_CLK_P|	175|	176|	GND_52|
|GND_53|	177|	178|	MOD_SLEEP|
|PCIE_30X4_WAKE|	179|	180|	PCIE_30X4_CLKREQ|
|PCIE_30X4_RST|	181|	182|	PCIE_20X1_2_CLKREQ|
|PCIE_20X1_2_RST|	183|	184|	GBE_MDI0_N|
|I2C0_SCL|	185|	186|	GBE_MDI0_P|
|I2C0_SDA|	187|	188|	GBE_LED_LINK|
|I2C1_SCL|	189|	190|	GBE_MDI1_N|
|I2C1_SDA|	191|	192|	GBE_MDI1_P|
|I2S0_DOUT|	193|	194|	GBE_LED_ACT|
|I2S1_SDI0_M0/PCIE_30X1_0_RST|	195|	196|	GBE_MDI2_N|
|I2S1_LRCK_M0/PCIE_30X1_1_RST|	197|	198|	GBE_MDI2_P|
|I2S0_SCLK/PCIE_30X1_1_WAKE|	199|	200|	GND_54|
|GND_55|	201|	202|	GBE_MDI3_N|
|UART1_TXD|	203|	204|	GBE_MDI3_P|
|UART1_RXD|	205|	206|	GPIO07/GPIO3_A0/PWM10|
|UART1_RTS|	207|	208|	GPIO08/GPIO1_C6/PWM15_IR|
|UART1_CTS|	209|	210|	32KOUT|
|I2S1_MCLK_M0/PCIE30X1_1_CLKREQN_M1|211|212|GPIO10/GPIO4_A3/PCIE_30X1_0_CLKREQ|
|CAM_I2C_SCL|	213|	214|	RECOVERY_KEY|
|CAM_I2C_SDA|	215|	216|	GPIO11/GPIO3_B0/MIPI_CAM3_CLKOUT|
|GND_56|	217|	218|	GPIO12/I2S2_MCLK_M1/MIPI_CAM3_PDN|
|SDMMC_DAT0|	219|	220|	I2S1_DOUT|
|SDMMC_DAT1|	221|	222|	I2S1_DIN|
|SDMMC_DAT2|	223|	224|	I2S1_FS|
|SDMMC_DAT3|	225|	226|	I2S1_SCLK|
|SDMMC_CMD|	227|	228|	GPIO08|
|SDMMC_CLK|	229|	230|	GPIO14|
|GND_57|	231|	232|	I2C2_SCL|
|SHUTDOWN_REQ|	233|234|	I2C2_SDA|
|PMIC_BBAT|	235|	236|	UART2_TXD|
|POWER_EN|	237|	238|	UART2_RXD|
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


## 製品紹介：AIM-IO {#aim-io}

**AIM-IO** ArmSoM AIM シリーズの IO ボードで、寸法は100x80x29 mm で、現在のJetson Nano コア モジュールとも互換性があります。これは、さまざまなスマート デバイスに AI テクノロジーを迅速に実装できる、作成者、学習者、開発者向けに設計されたミニ AI コンピューターです。

<span id="aim-io-doc-section-1" className="armsom-section-anchor" />

## AIM-IO ハードウェア {#aim-io-hardware}

### ハードウェアインターフェース {#aim-io-hardware-interface}

![AIM-IO](/img/aim/aim-io.png)

<div className="armsom-image-caption">AIM-IO</div>


:::tip

AIM-IO ボードは 12V DC から電力を供給されます。

:::

### ハードウェア仕様 {#aim-io-hardware-spec}

AIM-IO ボードは、AIM モジュールを使用する開発者がシステムおよび組み込みボードの開発を完了できるように設計された、AIM モジュール用のコンパニオン ボードです。 Jetson Nano 開発者キット (B01) と比較すると、AIM-IO ボードは同じサイズですが、2 MIPI CSI インターフェース、1 M.2 Key-E インターフェース、1 MIPI DSI インターフェースが追加されています。

* 1x DisplayPort
* 1x HDMI-アウト
* 4x USB 3.0 Type-A
* ギガビットイーサネット
* GPIO: 40-PIN 拡張ヘッダー
* POE: 5 V パワーオーバーイーサネット
* 電源コネクタ: 12V 電源入力用の DC バレル ジャック
* 拡張: M.2 (Eキー、PCIe/USB/SDIO/UART)、microSD
* MIPI DSI: 1x 4 レーン MIPI DSI 最大 4K@60fps (x4)
* MIPI CSI0/1: 2x 2 レーン MIPI CSI、レーンあたり最大 2.5Gbps。
* MIPI CSI2/3: 1x 4 レーン MIPI CSI、レーンあたり最大 2.5Gbps。
* USB Type-C 経由のファームウェアのフラッシュとデバイス モード
* 寸法: 100 x 80 x 29 mm (3.94 x 3.15 x 1.14 インチ)
* 重量: 78.4g

### ピンの定義 {#aim-io-pin-definition}

<details id="board-40pin">
    <summary>
       AIM7 40-PINコネクタ
    </summary>


![ArmSoM AIM7 40Pin](/img/board-pinouts/aim7-40pin.svg)

[フルサイズのピン配置を開く](/img/board-pinouts/aim7-40pin.svg)

AIM-IO V1.1 の回路図と照合して確認。図中の番号は物理的なピンです。 NC は接続されていないことを意味します。 DNP は人口がいないことを意味します。代替機能には、一致するシステム構成が必要です。従来の GPIO 番号は Linux gpiochip ライン オフセットではありません。ピン 15 は GPIO3_B0 です。ピン31はGPIO3_B4です。

<div className='gpio_style'>

| GPIO 番号 (レガシー) | 機能 | 物理ピン | 物理ピン | 機能 | GPIO 番号 (レガシー) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| — | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V | — |
| 20 | UART0_RX_M0 / I2C4_SDA_M2 / PWM2_M0 / GPIO0_C4 | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V | — |
| 21 | UART0_TX_M0 / I2C4_SCL_M2 / PWM4_M0 / I2S1_SDI0_M1 / GPIO0_C5 | <div className='green'>5</div> | <div className='black'>6</div> | GND | — |
| 128 | SPI0_MISO_M1 / UART9_RTSN_M1 / I2S1_MCLK_M0 / GPIO4_A0 | <div className='green'>7</div> | <div className='green'>8</div> | SPDIF0_TX_M0 / I2C5_SCL_M3 / UART1_TX_M1 / GPIO1_B6 | 46 |
| — | GND | <div className='black'>9</div> | <div className='green'>10</div> | PWM13_M2 / I2C5_SDA_M3 / UART1_RX_M1 / GPIO1_B7 | 47 |
| 62 | PWM14_M2 / I2C8_SCL_M2 / UART1_RTSN_M1 / GPIO1_D6 | <div className='green'>11</div> | <div className='green'>12</div> | SPI0_MOSI_M1 / UART9_CTSN_M1 / I2S1_SCLK_M0 / GPIO4_A1 | 129 |
| 58 | SPI1_CLK_M2 / UART4_TX_M0 / PWM0_M1 / I2C1_SCL_M4 / I2S0_SDO3 / I2S0_SDI2 / GPIO1_D2 | <div className='green'>13</div> | <div className='black'>14</div> | GND | — |
| 104 | GPIO3_B0 / PWM9_M0 / MIPI_CAM3_CLKOUT | <div className='green'>15</div> | <div className='green'>16</div> | GPIO1_D5 / SPI1_CS1_M2 / PDM0_SDI0_M0 | 61 |
| — | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | SPI1_CS0_M2 / UART4_RX_M0 / PWM1_M1 / I2C1_SDA_M4 / PDM0_SDI3_M0 / I2S0_SDI1 / GPIO1_D3 | 59 |
| 42 | SPI0_MOSI_M2 / PCIE30X4_PERSTN_M3 / UART4_RX_M2 / PDM1_SDI3_M1 / GPIO1_B2 | <div className='green'>19</div> | <div className='black'>20</div> | GND | — |
| 41 | SPI0_MISO_M2 / PCIE30X4_WAKEN_M3 / PDM1_SDI2_M1 / GPIO1_B1 | <div className='green'>21</div> | <div className='green'>22</div> | SPI1_MISO_M2 / UART6_TX_M2 / I2C7_SCL_M0 / I2S0_SDO1 / GPIO1_D0 | 56 |
| 43 | SPI0_CLK_M2 / SATA0_ACT_LED_M1 / PCIE30X1_0_WAKEN_M2 / PDM1_CLK1_M1 / UART4_TX_M2 / GPIO1_B3 | <div className='green'>23</div> | <div className='green'>24</div> | SPI0_CS0_M2 / PCIE30X1_0_PERSTN_M2 / PDM1_CLK0_M1 / UART7_RX_M2 / GPIO1_B4 | 44 |
| — | GND | <div className='black'>25</div> | <div className='green'>26</div> | GPIO1_B5 / UART7_TX_M2 / SPI0_CS1_M2 | 45 |
| 16 | I2C2_SDA_M0 / CAN0_RX_M0 / SPI0_MOSI_M0 / PWM1_M0 / GPIO0_C0 | <div className='green'>27</div> | <div className='green'>28</div> | GPIO0_B7 / CAN0_TX_M0 / SPI0_CS1_M0 / I2C2_SCL_M0 / PWM0_M0 | 15 |
| 103 | PWM8_M0 / GPIO3_A7 | <div className='green'>29</div> | <div className='black'>30</div> | GND | — |
| 108 | GPIO3_B4 / I2S2_MCLK_M1 / MIPI_CAM3_PDN | <div className='green'>31</div> | <div className='green'>32</div> | GPIO3_A0 / PWM10_M0 / SPI4_MISO_M1 / I2C6_SDA_M4 / I2S3_MCLK | 96 |
| 105 | UART2_TX_M2 / PWM2_M1 / GPIO3_B1 | <div className='green'>33</div> | <div className='black'>34</div> | GND | — |
| 130 | I2S1_LRCK_M0 / SPI0_CLK_M1 / GPIO4_A2 | <div className='green'>35</div> | <div className='green'>36</div> | GPIO1_D7 / I2C8_SDA_M2 / UART1_CTSN_M1 | 63 |
| 57 | UART6_RX_M2 / I2C7_SDA_M0 / GPIO1_D1 / SPI1_MOSI_M2 | <div className='green'>37</div> | <div className='green'>38</div> | GPIO4_A5 / UART3_TX_M2 / I2C3_SDA_M2 / I2S1_SDI0_M0 | 133 |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | GPIO4_B1 / SPI0_CS1_M1 / UART8_RX_M0 / I2C6_SCL_M3 / I2S1_SDO0_M0 | 137 |

</div>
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
            <h2>AIM7 カーネル</h2>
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
            <h2>AIM7 uboot</h2>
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

### 公式画像   {#official-images}

ArmSoM は、次の公式システム イメージを提供します。共有ドライブ内の一致する製品フォルダーとイメージ バージョンを選択します。

以下のシステムは、ArmSoM によって正式にテストおよび検証されています。  

ダウンロードリンク:
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Googleドライブのリンク</span>
</a>

| ロゴ  | 説明  | ダウンロード|
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 AIM7:** <br/>Debian 12 (本の虫) システム イメージ。共有ドライブ内の一致する製品フォルダーを開きます。利用可能なバージョンとデスクトップのバージョンがそこにリストされています。 | [Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 AIM7 の LTS:** <br/>Ubuntu 22.04 LTS (Jammy Jellyfish) システムのイメージ。共有ドライブの製品フォルダーにある一致するイメージを選択します。 | [Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### サードパーティシステム   {#third-party-systems}

| ロゴ  | 説明  | ダウンロード|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian の AIM7 :** <br/>  Armbian は、さまざまなシングルボード コンピューター用の可変ユーザー空間構成で、動作するカーネルを備えたすぐに使用できるイメージを作成できるコンピューティング ビルド フレームワークです。サポートされている一部のボードに対してさまざまな事前ビルド イメージが提供されます。これらは通常、Debian または Ubuntu のフレーバーが付いています。 | [アルビアンイメージ](https://armbian.com/boards/armsom-aim7-io) |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **AIM7 用の ubuntu-rockchip :** <br/> このプロジェクトは、Rockchip RK3588 デバイスにデフォルトの Ubuntu エクスペリエンスを提供することを目的としています。使い慣れた環境用の Ubuntu サーバーまたはデスクトップ イメージを今すぐ始めてください。 | [ubuntu-ロックチップ](https://github.com/Joshua-Riek/ubuntu-rockchip/releases) |

### AIM7 ハードウェア リソース  {#aim7-hardware-resources}

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>AIM7 ハードウェア リソース</span>
</a>

<br/>

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>AIM7 SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>AIM7 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>AIM7 SMD</h2>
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

<span id="aim-io-doc-section-2" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## AIM7 ユーザーマニュアル {#aim-io-user-manual}

AIM-IO ユーザーマニュアルは、AIM 製品の基本的な使用法と、ArmSoM-AIM 🚀 を使い始めるために必要な準備をユーザーが理解するのに役立ちます。

<span id="aim-io-doc-section-3" className="armsom-section-anchor" />

### はじめに {#aim-io-getting-started}

#### ツールの準備 {#aim-io-tools-preparation}

キット用の電源を用意し、起動先として内蔵 eMMC または microSD のいずれかを選びます。周辺機器は用途に合わせて用意してください。

| 用途 | 用意するもの |
| --- | --- |
| キットの電源 | AIM7 + AIM-IO V1.1 と、DC 12 V / 2–3 A の電源アダプター。丸型プラグは外径 5.5 mm、内径 2.0 mm。 |
| 内蔵 eMMC への書き込み | AIM-IO の USB-C ポートと PC をデータ転送対応の USB-C ケーブルで接続します。書き込み中は電源を接続したままにします。 |
| microSD からの起動 | 8 GB 以上、Class 10 以上の microSD（TF）カードとカードリーダー。 |
| ローカルデスクトップ | HDMI または DisplayPort 対応モニター、対応する映像ケーブル、キーボード、マウス。 |
| SSH によるリモート接続 | 初期設定時にホスト名、ユーザーアカウント、ネットワーク、SSH を設定します。有線接続には Ethernet ケーブルを用意します。 |
| カメラ | [IMX219](#aim-io-csi-imx219) / [ArmSoM Camera Module 1](./armsom-camera-module1) (OV13850) / [SC132GS](#aim-io-sc132gs) |
| MIPI ディスプレイ | [Display 10 HD](./armsom-display-10-hd) |

ArmSoM で動作確認した SanDisk 製カードは、開発用の 32 GB microSD、連続運転用の 32 GB ドライブレコーダー・監視カメラ用カード、8 GB Class 10、128 GB Class 10 microSDXC（48 MB/s）です。

#### 電源 {#aim-io-power-supply}

電源アダプターは AIM-IO の DC ジャックに接続します。モジュール自体の給電仕様は[モジュールの電源](#module-power-supply)を参照してください。

#### 付属品 {#accessories}

<div class="cards cards--two-column">
<a href="./armsom-display-7-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/display-7-hd.webp')} alt="Display 7 HD" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Display 7 HD</h2>
        <p>7 インチの MIPI DSI タッチディスプレイ。</p>
    </div>
</div>
</a>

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

<a href="./sige-active-cooling-kit#aim7" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/heatsinks/aim7-front-optimized.webp')} alt="ArmSoM アクティブ冷却キット · AIM7" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>ArmSoM アクティブ冷却キット</h2>
        <p>AIM7 用のヒートシンクとファンのセットです。</p>
    </div>
</div>
</a>
</div>

<span id="aim-io-doc-section-4" className="armsom-section-anchor" />

### 書き込み方法の選択 {#aim-io-image-burning-options}

<FlashOptions model="aim7" />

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


エイム7のマスククロムボタンを押し続けると、マスククロムモードに入ります。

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

**AIM5 (RK3576) と AIM7 (RK3588) は AIM-IO キャリアボードを共有します。このページは、インターフェイス接続といずれかのモジュールの基本操作に使用します。** 出力例では、AIM7 と公式の Debian 12 / Linux 6.1 を使用します。デバイス名、GPIO 番号、モジュールとイメージのオーバーレイを確認します。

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
| CAM0 (J13) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#aim-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (クロップ)<br/>640×480 @ 30 fps |
| CAM0 (J13) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#aim-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (クロップ)<br/>640×480 @ 30 fps |
| CAM1 (J49) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#aim-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (クロップ)<br/>640×480 @ 30 fps |
| CAM1 (J49) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#aim-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (クロップ)<br/>640×480 @ 30 fps |
| CAM2 (J12) | [ArmSoM Camera Module 1 (OV13850)](#aim-io-ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| CAM2 (J12) | [SC132GS (DC132, カラー)](#aim-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |
| CAM3 (J24) | [ArmSoM Camera Module 1 (OV13850)](#aim-io-ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| CAM3 (J24) | [SC132GS (DC132, カラー)](#aim-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |

:::caution 注意

- **ケーブルの抜き差しは必ず電源を切ってから行ってください。** IMX219 の実際の I²C アドレスに合わせてオーバーレイを選択します。ArmSoM 製でも `0x10` の場合があります。
- 以下のカメラ信号を GPIO として併用しないでください。
  - J12 · RESET → J41.11, STROBE / PWDN → M.2 Key E ALERT#
  - J24 · RESET → J41.36, STROBE / PWDN → J41.15

:::

<span id="aim-io-camera-ports-and-overlays" className="armsom-section-anchor" />

**コマンドラインでカメラを有効にする（全システム対応）**

起動設定ファイルで、使用するポートとモジュールに該当する行の先頭から `#` を削除し、同じポートのほかのカメラの行をコメントアウトします。

```bash
sudo nano /boot/uEnv/uEnvarmsom-aim7-io.txt
```

```ini
# CAM0 (J13)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-raspberry-pi-camera-module-v2-imx219-j13-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-armsom-camera-module2-imx219-j13-overlay.dtbo

# CAM1 (J49)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-raspberry-pi-camera-module-v2-imx219-j49-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-armsom-camera-module2-imx219-j49-overlay.dtbo

# CAM2 (J12)
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-camera-ov13850-cs2-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-camera-sc132gs-cs2-overlay.dtbo

# CAM3 (J24)
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-camera-ov13850-cs3-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-camera-sc132gs-cs3-overlay.dtbo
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

機種とコネクタ番号から `/dev/videoN` を確認し、以下のコマンドのノードを置き換えます。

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
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219-1080p.mp4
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
    mpph264enc level=60 ! h264parse ! mp4mux ! filesink location=ov13850-full.mp4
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
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=sc132gs.mp4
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
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=240 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs-120.jpg
```

**H.264 動画を約 10 秒間録画（MP4）**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=1200 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=sc132gs-120.mp4
```

**デスクトップでプレビュー（ウィンドウサイズ：810×960）**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videoscale ! video/x-raw,width=810,height=960 ! \
    videoconvert ! ximagesink sync=false
```

**既定のモードに戻す**

120 fps では高性能コアが自動でパフォーマンスモードに切り替わります。撮影後に別のフレームレートを選ぶか、`reset` を実行すると元の周波数制御に戻ります。

```bash
sudo armsom-camera reset --camera sc132gs --all
```

</details>

<figure className="armsom-doc-figure">

![SiGE5 のデスクトップに表示した SC132GS カメラのプレビュー](/img/general-tutorial/armsom-sc132gs.webp)

<figcaption>armsom-sc132gs</figcaption>
</figure>

##### 4台のカメラを同時にプレビュー {#aim-io-preview-four-cameras-simultaneously}

この例では J13 と J49 に IMX219、J12 と J24 に OV13850 を接続します。対応する 4 項目を有効にして再起動してください。

ダウンロード [4 ウィンドウのプレビュー スクリプト](/files/aim7-four-camera-preview.py) ボードに。ローカルのデスクトップ端末で、そのディレクトリに入り、次を実行します。

```bash
sudo apt-get install -y python3-gi gir1.2-gtk-3.0 gir1.2-gstreamer-1.0 gir1.2-gst-plugins-base-1.0
sudo systemctl restart rkaiq_3A.service
python3 aim7-four-camera-preview.py
```

スクリプトは、アスペクト比を維持しながら、1920×1080 画面上に 4 つの等しいウィンドウを配置し、上部に IMX219 カメラ、下部に OV13850 カメラを配置します。 ISP 出力は 640×480 にスケールされます。測定されたレートは、IMX219 で約 15 FPS、OV13850 で約 25 FPS でした。プレス `Ctrl+C` 終了します。

スクリプトが使用するのは、 `/dev/video53`, `/dev/video62`, `/dev/video44`、そして `/dev/video71` この AIM7 4 台のカメラ構成から。他のイメージでは、次を使用して対応する ISP 出力ノードを特定します。 `armsom-camera list`、スクリプトの先頭近くでカメラ リストを更新します。この例は AIM5 では検証されていません。

テストのスクリーンショット (各カメラ画像は方向を修正するために 180° 回転され、タイトルは変更されません。1920 × 1080、可逆圧縮):

![AIM7 simultaneous four-camera preview](/img/aim/aim7-four-camera-preview.webp)

<div className="armsom-image-caption">AIM7 4 台のカメラによる同時プレビュー</div>

:::tip

Debian 12 のデスクトップ版では、Cheese と guvcview からもカメラとモードを選択できます。詳しくは「[ArmSoM カメラアプリ](/advanced-manual/armsom-camera)」をご覧ください。

:::

#### 10。 MIPI DSI {#aim-io-10-mipi-dsi}

どちらのモジュールも、独自のパネル オーバーレイを使用して、キャリア ボード MIPI DSI ポートを介してディスプレイを接続します。 AIM5 が使用します `rk3576-armsom-aim5-display-800x1280-8hd-overlay.dtbo`、で有効になります `/boot/uEnv/uEnvarmsom-aim5-io.txt`。以下の例では、AIM7 と `rk3588-armsom-aim7-display-800x1280-8hd-overlay.dtbo`;実際のパネルと一致する必要があります。

```bash
armsom@armsom:~$ ls /boot/dtb/overlay/rk3588-armsom-aim7-display-*.dtbo
armsom@armsom:~$ sudo nano /boot/uEnv/uEnvarmsom-aim7-io.txt
```

対応する行を有効にします。

```ini
dtoverlay=/dtb/overlay/rk3588-armsom-aim7-display-800x1280-8hd-overlay.dtbo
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

AIM-IO 40 ピン ヘッダーは、多重化された GPIO、I2C、SPI、UART、および PWM 信号を公開します。 **の [ピンテーブル](#aim-io-pin-definition) 以下の競合は AIM7 の例です**; AIM5 モジュールのドキュメントを使用して、その GPIO マッピングを確認してください。利用可能な機能は、デバイスツリーおよび接続されている他の周辺機器によって異なります。

| 有効な機能 | 避けるべき物理ヘッダーピン |
| --- | --- |
| I2C4 (RTC、CAM1、および一部のディスプレイ タッチ コントローラー) | 3, 5 |
| CAM0 I2C2 | 27, 28 |
| OV13850 のリセット、PWDN、およびクロック | 11, 15, 31, 33, 36 |
| SC132GS · RESET / STROBE | 11, 15, 36 |
| 上記の MIPI DSI ディスプレイ構成 | 7, 32 |

カメラまたは RTC によって使用されるピンを GPIO 出力に変更しないでください。使用する前に現在の所有権を確認してください。

```bash
armsom@armsom:~$ sudo cat /sys/kernel/debug/gpio
armsom@armsom:~$ sudo cat /sys/kernel/debug/pinctrl/pinctrl-rockchip-pinctrl/pinmux-pins
```

参照 [GPIO 使用法](<../Interface Usage/2_gpio.md>), [UART 使用法](<../Interface Usage/5_uart.md>), [SPI 使用法](<../Interface Usage/7_spi.md>)、そして [PWM 使用法](<../Interface Usage/6_pwm.md>)、モジュールのピン定義から信号を選択します。周辺機器を接続する前に電源を切り、キャリアのピン定義と回路図に照らして信号電圧を確認してください。


<span id="doc-section-5" className="armsom-section-anchor" />

## 製品証明書 {#product-certificate}

### CE / FCC / RoHS {#ce--fcc--rohs}

<span id="doc-section-6" className="armsom-section-anchor" />

## 供給明細書 {#supply-statement}

ArmSoM～AIM7は少なくとも8月2034まで生産されます。

## サンプルを購入する  {#purchase-samples}

群衆の供給: [https://www.crowdsupply.com/armsom/rk3588-ai-module7](https://www.crowdsupply.com/armsom/rk3588-ai-module7)

ArmSoMオンラインショップ: [https://www.armsom.org/product-page/aim7](https://www.armsom.org/product-page/aim7)
 
ArmSoM Aliexpressオンラインショップ: [https://www.aliexpress.com/item/1005012690621621.html](https://www.aliexpress.com/item/1005012690621621.html) 

ArmSoM淘宝網ショップ: [https://item.taobao.com/item.htm?id=1066393300562](https://item.taobao.com/item.htm?id=1066393300562)

OEM&ODM、お問い合わせください: sales@armsom.org

## AIM7 について他の人は何と言っていますか? {#what-do-others-say-about-the-aim7}

- [その化石](https://itsfoss.com/armsom-aim7-review/): ArmSoM AIM7: 将来有望な AI 開発用デバイス Rockchip
- [タオフマック](https://taoofmac.com/space/blog/2025/03/12/2000): ArmSom AI モジュール 7
- [技術的に不明](https://www.youtube.com/watch?v=J9VmcyJ_t4g&list=PLtGrcSFVfrfRr9KafWQoh2wvKzP9F2bYs): ArmSoM AIM7 & AIMIO (RK3588): ベンチマークと DeepSeek の動作
- [SBC比較](https://sbc.compare/5-armsom-aim7-8gb): AIM7 sbc.compare でのベンチマーク比較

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

効果的な冷却手段がなければ、メインチップの表面温度が 60 度を超える可能性があります。デバイスを取り扱う際は、火傷を防ぐため、SoC や周囲のパワー インダクタとの直接接触を避けてください。過熱につながる局所的な熱の蓄積を防ぐために、動作中は環境が十分に換気されていることを確認してください。また、直射日光の当たる場所に置かないでください。公式から選ぶのがおすすめ [専用ヒートシンク](./sige-active-cooling-kit#aim7)、または特定の使用条件に基づいたサードパーティの冷却キットを使用して、最適な冷却パフォーマンスを確保します。

:::
