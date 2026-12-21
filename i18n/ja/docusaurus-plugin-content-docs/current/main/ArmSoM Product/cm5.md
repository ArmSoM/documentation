---
title: "ArmSoM CM5 | RK3576 コンピューティングモジュールのドキュメント"
description: "ArmSoM CM5 は、8 コア CPU、最大 6 TOPS NPU パフォーマンス、マルチメディア処理、およびキャリアボード設計サポートを組み合わせた、カスタム組み込み製品用の RK3576 コンピューティング モジュールです。"
keywords: [ArmSoM CM5, RK3576 compute module, system on module, embedded AI, custom carrier board]
sidebar_label: "CM5"
sidebar_position: 5
slug: /armsom-cm5
image: /img/cm/cm5.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-armsom-cm5" className="armsom-section-anchor" />

<ProductIntro model="cm5" title="製品紹介: ArmSoM-CM5" />

ArmSoM-CM5 を 5 分で紹介します。

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## CM5 概要 {#overview}

ArmSoM-CM5 は、Rockchip RK3576 第 2 世代 8nm 高性能 AIoT プラットフォームを搭載したコンピューティング モジュールです。クアッドコア Cortex-A72 @ 2.2GHz およびクアッドコア Cortex-A53 @ 1.8GHz と、専用の NEON コプロセッサーである 6 TOPS NPU が統合されており、最大 16GB の大容量メモリをサポートします。 4K ビデオのエンコードとデコードをサポートし、豊富なインターフェイスを備え、さまざまなオペレーティング システムをサポートします。

![ArmSoM-CM5](/img/cm/cm5.png)

<div className="armsom-image-caption">ArmSoM-CM5</div>


:::tip
 Rockchip RK3576
- [ArmSoM-Sige5](./armsom-sige5) シングルボードコンピュータ。
- [ArmSoM-CM5](./armsom-cm5) RK3576 CM5 コンピューティングモジュール、 [ArmSoM-CM5-IO](#cm5-io) CM5 コンパニオン IO ボード;

ArmSoM は、堅牢なエコシステムとさまざまな拡張アクセサリを活用して、ユーザーがコンセプトからプロトタイプ、量産へと簡単に移行できるように支援し、メーカー、夢想家、愛好家にとって理想的なクリエイティブ プラットフォームとなっています。

:::

:::tip

ArmSoM-CM5 v1.2 のピン 21 が正しく動作しないという問題がありましたが、v1.3 では修正されました。現在販売されているボード、およびこれから発売されるボードはすべて v1.3 以降ですので、安心してご購入、ご使用いただけます。さまざまなメモリの価格帯に対応するために、後に CM5 v2.0 (LPDDR4X バージョン) もリリースする予定です。

:::

### 主な仕様 {#key-specifications}

- **SoC:** Rockchip RK3576
- **CPU:** クアッドコア Cortex-A72 @ 2.2GHz、クアッドコア Cortex-A53 @ 1.8GHz、および専用 NEON コプロセッサーを統合します。
- **GPU:** ARM マリ G52 MC3 GPU。
- **NPU:** 最大 6 TOPS (INT8) の演算能力、INT4/INT8/INT16 混合精度演算をサポートします。
- **VPU/ビデオコーデック:**
  - **デコード:** 8K@30fps または 4K@120fps までの H.264、H.265、VP9、AV1、および AVS2、および4K@60fps. までの高品質 JPEG デコードをサポート
  - **エンコーディング:** H.264 および H.265、4K@60fps. までの JPEG をサポート
- **RAM:** 2/4/8/16GB 32ビット LPDDR5 (V1.3) / LPDDR4X (V2.0)、RK3576 は最大でサポート16GB。
- **フラッシュ:** 32/64/128GB eMMC.
- **WIFI/BT**: オンボード IEEE 802.11a/b/g/n/ac/ax WIFI6 および BT5.3 [syn43752](https://www.synaptics.com/products/wireless/syn43752-wi-fi-bluetooth-combo)
- **モジュール入力電圧**: 推奨 4.0V、上限 5.5V（超過禁止）. ピーク入力電流: 3A.
- **動作温度:** 0℃ ~ 80℃
- **重量:** 12g
- **寸法:**
    - CM5: 55 x 40 mm x 4.9mm
    - CM5-IO: 100 x 80 x 29 mm (3.94 x 3.15 x 1.14 インチ)

### モジュールの電源設計 {#module-power-supply}

| 項目 | 説明 |
| --- | --- |
| 推奨電源電圧 | 4.0V DC |
| 入力電圧の上限 | 5.5V。超えてはならない上限であり、推奨動作電圧ではありません |
| ピーク入力電流 | モジュール入力側で 3A（キャリアボードと周辺機器を除く） |

**モジュールに 5V を直接供給できますか？**

標準の電源設計には、5V ではなく安定化した 4.0V を推奨します。PMIC の入力は 5.5V を超えてはなりません。DC-DC 出力の誤差、起動時のオーバーシュート、負荷変動による過渡的な過電圧で上限を超えると、PMIC が損傷するおそれがあります。公称電圧だけで判断せず、電圧の余裕を確保してください。

電源はモジュールのピーク入力電流 3A に対応し、キャリアボード、周辺機器、負荷変動に対する余裕も別途確保してください。モジュール入力端で電圧、リップル、起動時および負荷切り替え時のオーバーシュートを確認してください。この値はモジュール入力専用です。キャリアの DC 端子、USB、周辺機器にはそれぞれの仕様を適用し、12V などのキャリア入力をモジュールの電源ピンに直接接続しないでください。

表の CPU ストレステスト電流は、その試験条件での測定値であり、すべての負荷でのピークではありません。モジュール電源には引き続き 3A のピーク入力電流への対応が必要です。


<span id="doc-section-2" className="armsom-section-anchor" />

## はじめに {#getting-started}

<a href="#cm5-io-getting-started" class="card-link">
    <div class="card">
        <div class="icon">
            <i>✈️</i>
        </div>
        <div class="content">
            <h2>CM5 ユーザーマニュアル</h2>
            <p>CM5 モジュールの使用を開始する方法</p>
        </div>
    </div>
</a>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## CM5 ハードウェア {#hardware}

### ハードウェアインターフェース {#hardware-interface}

![ArmSoM-CM5-front & back](/img/cm/armsom-cm5-front&back1.jpg)

<div className="armsom-image-caption">ArmSoM-CM5-前 &amp; 後</div>

![ArmSoM-CM5-rpi-cm4-io](/img/cm/cm5-rpi-cm4-io.png)

<div className="armsom-image-caption">ArmSoM-CM5-rpi-cm4-io</div>


:::tip
- 基板対基板コネクタとして設計されています。
- RK3576 チップの PIN 制限により、1 HDMI および 1 DSI のみをサポートしますが、Raspberry Pi CM4 は最大 2 HDMI および 2 DSI をサポートします。
- ArmSoM-CM5 には、Raspberry Pi CM4 と比較して、追加の PCIe と USB3 があります。

Raspberry Pi CM4 ベースボードを使用できます。

:::

### ArmSoM CM5 vs Raspberry Pi CM4 {#armsom-cm5-vs-raspberry-pi-cm4}

以下は、ArmSoM CM5 と Raspberry Pi CM4 の比較表です。

| 仕様           | ArmSoM CM5                        | ラズベリーパイ CM4               |
|-------------------------|----------------------------------|--------------------------------|
| **プロセッサー**           | **RK3576 SoC**                    | ブロードコム BCM2711               |
| **CPU アーキテクチャ**    | **クアッドコア ARM Cortex-A72 およびクアッドコア Cortex-A53** | クアッドコア ARM Cortex-A72      |
| **GPU**                 | **ARM マリ G52 MC3 GPU**          | ビデオコア VI                   |
| **記憶**              | **16GB LPDDR5 (V1.3) / LPDDR4X (V2.0) まで**             | 1GB, 2GB, 4GB, 8GB LPDDR4      |
| **ストレージ**             | eMMC ストレージ (オプションの容量) | 内蔵ストレージなし、microSDカードをサポート |
| **表示出力**      | 1x HDMI 2.1、1x DP               | 2x HDMI 2.0                    |
| **ビデオ解像度**    | **4K@120fpsをサポートします**            | 4K@30fpsをサポートします              |
| **ネットワークインターフェース**   | エクスポーズされた MDI 信号を備えたオンボード ギガビット PHY | 1x ギガビット イーサネット ポート       |
| **USB ポート**           | USB/DP + USB/PCIe/SATA 多重化;インターフェイスのメモを参照   | 1x USB 2.0                  |
| **GPIO**                | GPIO はコネクタを通じて露出します。 CM5-IO は、40 ピンヘッダーを提供します | 40-PIN GPIO                    |
| **拡張性**       | PCIe0/SATA0 + PCIe1/SATA1/USB3     | 1x PCIe 2.0                    |
| **カメラインターフェース**    | 1x 4-レーン MIPI CSI、1x 2-レーン MIPI CSI | 1x 4-レーン MIPI CSI、1x 2-レーン MIPI CSI |
| **ディスプレイインターフェース**   | 1x 4 レーン MIPI DSI                | 2x 4 レーン MIPI DSI             |
| **電源入力**         | 推奨 4.0V、上限 5.5V（超過禁止） | 5V                             |
| **寸法**          | 55mm x 40mm                       | 55mm x 40mm                    |
| **オペレーティング システムのサポート** | Debian、Android、Ubuntu など | Raspberry Pi OS、Ubuntu、その他|
| **主な使用例**   | AI開発、組み込みシステム、産業制御、DIYプロジェクト、教育、IoT | DIY プロジェクト、教育、IoT など |

### CM5 ブロック図 {#cm5-block-diagram}

![ArmSoM-CM5-product](/img/cm/cm5-product.png)

<div className="armsom-image-caption">ArmSoM-CM5-製品</div>


### ハードウェア仕様 {#hardware-spec}

<table>
    <thead>
        <tr>
            <th>カテゴリ</th>
            <th>機能</th>
      </tr>
    </thead>
    <tbody align="left">
    <tr>
            <th>SoC</th>
            <th><li>ロックチップ RK3576</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3576 クアッドコア Cortex-A72@2.2GHz およびクアッドコア Cortex-A53@1.8GHz、8nm プロセス</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>ARM マリ G52 MC3 GPU</li><li>OpenGL ES 1.1、2.0、および 3.2、OpenCL 2.0、および Vulkan 1.1 と完全な互換性があります。 MMU を備えた専用の 2D ハードウェア エンジンは、ディスプレイのパフォーマンスを最大化し、非常にスムーズな操作を実現します。</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS@INT8</li><li>INT4、INT8、INT16、FP16、BF16、TF32 混合精度をサポート</li><li>深層学習フレームワークをサポート: TensorFlow、Caffe、TFLite、PyTorch、ONNX、Android NN など。</li></th>
        </tr>
         <tr>
            <th>VPU/コーデック</th>
            <th><li>ハードウェアデコード: H.264、H.265、VP9、AV1、AVS2 を最大 8K@30fps または 4K@120fps までサポートし、高品質 JPEG デコードを最大 4K@60fps. までサポート</li><li>ハードウェアエンコーディング: H.264 および H.265、4K@60fps. までの JPEG をサポート</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>ISP、16MP</li></th>
        </tr>
        <tr >
            <th>RAM</th>
            <th><li>2GB/4GB/8GB/16GB (16GBまで) 32ビット LPDDR5 (V1.3) / LPDDR4X (V2.0)</li></th>
        </tr>
        <tr >
            <th>フラッシュ</th>
            <th><li>32/64/128GB eMMC</li><li>キャリアボードカードスロットによるmicroSD拡張</li><li>PCIe 2.1 ×1 NVMe CM5-IO の M.2 M-Key ソケットを介した SSD</li></th>
        </tr>
        <tr>
            <th>ディスプレイ</th>
            <th><li>1x HDMI OUT 2.1、4K@120fps をサポート</li><li>1x MIPI DSI 解像度最大 2560×1600@60Hz</li><li>1x DP 1.4 解像度最大 4K@120fps</li></th>
        </tr>
        <tr>
            <th>カメラ</th>
            <th><li>1x 4 レーン MIPI CSI、レーンごとに最大 2.5Gbps</li><li>1x 2 レーン MIPI CSI、レーンごとに最大 2.5Gbps</li></th>
        </tr>
        <tr>
            <th>ネットワーク</th>
            <th>
              <li>オンボード ギガビット イーサネット PHY (RTL8211F ファミリ)、MDI 差動信号はボードツーボード コネクタを通じて公開されます。 RJ45ソケットはキャリア上にあります</li>
               <li>オンボード IEEE 802.11a/b/g/n/ac/ax WIFI6 および BT5.3 <a href="https://www.synaptics.com/products/wireless/syn43752-wi-fi-bluetooth-combo">syn43752</a></li>
            </th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>2 多重化 PCIe 2.1 ×1 インターフェイス (最大 5GT/s)。以下のインターフェイスのメモを参照してください</li></th>
        </tr>
         <tr>
            <th>USB</th>
            <th><li>1 USB 3.2 Gen1 / DP インターフェースグループ (Type-C Alt モード)</li><li>1 追加 USB 3.2 PCIe1 / SATA1 で多重化された Gen1 インターフェイス。どちらのグループにもコンパニオン USB 2.0 信号があり、多重化制限の対象となります</li></th>
        </tr>
        <tr>
            <th>オーディオ</th>
            <th><li>SPDIF_Tx x1</li><li>CM5-IO の ES8388 コーデックによって提供されるアナログ左/右オーディオ</li><li>I2S x1</li></th>
        </tr>
         <tr>
            <th rowspan="3">その他</th>
            <th ><li>UART デバッグ x1</li><li>ファン×1</li><li>RTC×1</li></th>
        </tr>
    </tbody>
</table>

### モジュールインターフェースと多重化 {#module-interfaces}

CM5 V1.3 および CM5-IO V1.1 の回路図と RK3576 データシート V1.0 (ページ 16–20) に基づいています。チップの制限は、すべてのインターフェイスが同時に利用できることを意味するものではありません。実際の動作はキャリアの配線とソフトウェアの設定によって異なります。

| インターフェースグループ | 利用できる機能 | 制限事項 |
| --- | --- | --- |
| USBDP | USB 3.2 Gen1 (5Gbps) / DP 1.4、Type-C Alt モード付き | DP 最大 4K@120Hz; USB と DP は高速レーンを共有しており、一致するレーン構成が必要です |
| コンボPHY0 | PCIe 2.1 ×1 / SATA 3.1 | 1 つ選択してください。 PCIe 〜 5GT/s、 SATA 〜 6GT/s |
| コンボ PHY1 | PCIe 2.1 ×1 / SATA 3.1 / USB 3.2 Gen1 | 1 つ選択してください。 PCIe1 または SATA1 を選択すると、USB3 OTG1 とそれに対応する USB2 OTG1 の両方が無効になります |
| HDMI | HDMI 2.1、最大4K@120Hz | CM5-IO は HDMI ソケットを提供します。チップレベルのHDMI/eDP多重化だけではeDPのキャリアサポートを確立できません |
| MIPI DSI | 1×4-レーン D-PHY、最大2560×1600@60Hz | 互換性のあるパネルのタイミング、ドライバー、ケーブル配線が必要 |
| MIPI CSI | 1×4レーン + 1×2レーン | CM5-IO でルーティングされたとおり |

CM5-IO は、M.2 に PCIe0 を使用し、USB ハブには他のコンボ インターフェイスの USB モードを使用します。 microSD、M.2、40 ピン、ファン、ヘッドフォン コネクタはキャリア上にあります。モジュールは対応する信号を公開します。 USB 3.2 Gen1 は、一般的に USB 3.0 (5Gbps) とも呼ばれます。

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

![ArmSoM-cm5-pinlist](/img/cm/cm5-pinlist.png)

<div className="armsom-image-caption">ArmSoM-cm5-ピンリスト</div>


### 電気的特性 {#electrical-characteristics}
以下は、さまざまな状態におけるArmSoM-CM5 および ArmSoM-CM5-IO の電流消費を示す表です。

| いいえ。 | 製品 | SoC | DC入力電圧 | スタンバイ電流（OSインターフェース） | 電源オフ時の電流 | 最大電流（CPUストレステスト） |
| --- | --- | --- | --- | --- | --- | --- |
| 3 | CM5 | RK3576 | 4.0 V | 350 mA | 0.1 mA | 1040 mA |
| 4 | CM5-IO | RK3576 | 12.0 V | 480 mA | 27 mA | 735 mA |

推奨されるCM5 モジュール入力電圧は 4.0V であり、5.5V を超えてはなりません。テーブルには、元の消費電力測定値が保持されます。 CM5-IO 12.0V エントリは、モジュール電源ではなく、キャリアボード入力を指します。以下の個別のCM5-IO の電力要件に従ってください。


## CM5-IO 製品紹介 {#cm5-io}

CM5-IO は、ArmSoM CM5 の IO ボードで、寸法は 100x80x29 mm です。これは、作成者、学習者、開発者向けに特別に設計された小型 AI コンピューターであり、AI テクノロジーをさまざまなスマート デバイスに迅速に適用できるようになります。

<span id="cm5-io-doc-section-1" className="armsom-section-anchor" />

## CM5-IO ハードウェア情報 {#cm5-io-hardware-information}

### ハードウェア仕様 {#cm5-io-hardware-specifications}

CM5-IO ボードは、システムおよび組み込みボードの開発を支援することを目的として、CM5 コンピューティング モジュール用に特別に設計された拡張ボードです。

- 1x HDMI 出力、1x Typec(DP) 出力
- 4x USB 3.0 Type-A、USB 3.0 アップストリーム リンクを共有する RTS5411S ハブによって拡張
- J5 で露出した PoE タップを備えたギガビット イーサネット RJ45。 PoE 給電には互換性のある PoE 電源モジュールが必要です
- USB Type-C 経由のファームウェアのフラッシュとデバイス モード
- GPIO: 40-PIN ヘッダー
- 電源コネクタ: 12V 電源入力用 DC バレルジャック、外径 5.5mm、内径 2.0mm、センタープラス、アウターマイナス
- 拡張: M.2 (M キー、PCIe をサポート)、microSD
- MIPI DSI: 1x 4 レーン MIPI DSI、最大2560×1600@60Hz のチップ機能、パネルおよびソフトウェアのサポートに応じて
- MIPI CSI0: 1x 4-レーン MIPI CSI、2.5Gbps までの各レーン
- MIPI CSI1: 1x 2-レーン MIPI CSI、2.5Gbps までの各レーン
- その他: HPOUT、FAN、VRTC
- 電圧範囲: 5V-23V
- 寸法: 100 x 80 x 29 mm (3.94 x 3.15 x 1.14 インチ)
- 重量: 65.2g

### ハードウェアインターフェース {#cm5-io-hardware-interfaces}

![ArmSoM-cm5-io](/img/cm/cm5-io-layout.png)

<div className="armsom-image-caption">ArmSoM-cm5-io</div>


:::tip

cm5-io ボードは 12V DC 電源を使用します。

:::

### ピンの定義 {#cm5-io-pin-definition}

<details>
    <summary>
        40-PIN ヘッダー
    </summary>
<div className='gpio_style'>

| GPIO番号 |  機能 |   ピン    |  ピン     |  機能  | GPIO番号 |
 :-----------: | :-------------: | :--------: | :--------: | :--------: | :------------: | 
| |   +3.3V   | <div className='red'>1</div>  |  <div className='red'>2</div>   |   +5.0V  |      |  
|140| CAN1_RX_M2 / I2C3_SDA_M0 / UART2_RX_M1 / GPIO4_B4_d   | <div className='green'>3</div>  |  <div className='red'>4</div>   |   +5.0V    |      |
|141| CAN1_TX_M2 / I2C3_SCL_M0 / UART2_TX_M1 / GPIO4_B5_d   |  <div className='green'>5</div>  | <div className='black'>6</div>  |GND | -           |
|20| PWM0_CH0_M0 / GPIO0_C4_d  |  <div className='green'>7</div>  | <div className='green'>8</div>  |  <div className='orange-txt'>UART0_TX_M0</div> / GPIO0_D4_u |28|
|  - |   GND    |  <div className='black'>9</div>  | <div className='green'>10</div> |  <div className='orange-txt'>UART0_RX_M0</div> / GPIO0_D5_u |     29      |
| - |  -   | <div className='green'>11</div>  | <div className='green'>12</div> | -    |     -     |
|-|- | <div className='green'>13</div>  | <div className='black'>14</div> |    GND     |             |
| - | - | <div className='green'>15</div>  | <div className='green'>16</div> | GPIO2_D1_d /  UART4_RX_M0 / I2C6_SDA_M2 / PWM2_CH1_M2  | 89 |
|  |  +3.3V | <div className='red'>17</div> | <div className='green'>18</div> |   GPIO2_D0_d / UART4_TX_M0 / I2C6_SCL_M2 / PWM2_CH0_M2  |88|
| 97 |  I2C7_SDA_M1 / SPI3_MOSI_M0 / UART3_RX_M0 / GPIO3_A1_d | <div className='green'>19</div>  | <div className='black'>20</div> |    GND     |  - |
| 98 |  CAN1_TX_M3 / SPI3_MISO_M0 / SPDIF_RX1_M1 / UART3_CTSN_M0 / GPIO3_A2_d  | <div className='green'>21</div>  | <div className='green'>22</div> | SARADC_VIN4 |  - |
| 96 |  I2C7_SCL_M1 / SPI3_CLK_M0 / UART3_TX_M0 / GPIO3_A0_d  | <div className='green'>23</div>  | <div className='green'>24</div> | GPIO3_A3_d / CAN1_RX_M3 / SPI3_CSN0_M0  / UART3_RTSN_M0 / SPDIF_TX1_M1 | 99|
|- |  GND | <div className='black'>25</div>  | <div className='green'>26</div> | - | - |
|  111 |  I2C4_SDA_M3 / UART2_RX_M2 / GPIO3_B7_d |  <div className='green'>27</div>  | <div className='green'>28</div> | GPIO2_D6_d / PWM2_CH6_M2 / SAI3_MCLK_M2  | 94 |
|112| I2C4_SCL_M3 / UART2_TX_M2 / GPIO3_C0_d  | <div className='green'>29</div>  | <div className='black'>30</div> |    GND     |      -     |
|126|   SPI3_MOSI_M1 / PWM2_CH6_M3 / GPIO3_D6_d| <div className='green'>31</div>  | <div className='green'>32</div> | -  | -  |
| -  | - | <div className='green'>33</div>  | <div className='black'>34</div> |    GND     |  -    |
| -  | -   | <div className='green'>35</div>  | <div className='green'>36</div> |  - |   - |
| - | - | <div className='green'>37</div> | <div className='green'>38</div> |  -    |   -   |
| -|  GND | <div className='black'>39</div>  | <div className='green'>40</div> | -   |     -     |

</div>
</details>

:::note
 40 ピンとファン信号を共有
28 株をピン留めする `PWM2_CH6_M2 / SAI3_MCLK_M2` ファン制御付き。これらを 2 つの独立した機能として同時に構成することはできません。あ `-` 表内の は、このキャリアでは公開されていない機能を示しており、利用可能な GPIO として扱ってはなりません。ピン22 は ADC 入力であり、汎用デジタル GPIO ではありません。

:::


<details>
    <summary>
        FAN
    </summary>
0.8mmコネクタ(CN32)

|ピン |割り当て |   説明 |
 :--------: | :---------: | :--------: | 
|1    | VCC_5V0 | 5V 出力 |
|2    | GND | GND |
|3    | スイッチ付きファンリターン | Q45 コレクタに接続され、Q45/Q46 によって制御されます。直接のロジックレベル PWM 出力ではありません |
</details>

<details>
    <summary>
        HPOUT
    </summary>
0.8mmコネクタ(CN3)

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

0.8mmコネクタ(J27)

|ピン        | 割り当て  | 説明|
 :--------: | :---------: | :--------: | 
|1          | +         | 正極      |
|2          | -         | マイナス極    |
</details>

<details>
    <summary>
        PoE入力(J5)
    </summary>

| ピン  | 割り当て | 説明 |
| :--: | :--------: | :---------: |
|  1   |    VC1     |     TX1     |
|  2   |    VC2     |     RX1     |
|  3   |    VC3     |     TX2     |
|  4   |    VC4     |     RX2     |

</details>


<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## リソース {#resources}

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
            <h2>CM5 カーネル</h2>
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
            <h2>CM5 uboot</h2>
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
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 CM5:** <br/>Debian 12 (本の虫) システム イメージ。共有ドライブ内の一致する製品フォルダーを開きます。利用可能なバージョンとデスクトップのバージョンがそこにリストされています。 | [Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **CM5 の Android14 :** <br/>最新の OS アップグレードにより、デバイスをより個人的なものにし、保護し、アクセスしやすくします。写真品質の向上、新しいテーマ、AI 生成の壁紙。あなたの健康、安全、データに関するプライバシーの最新情報。そしてアクセシビリティ機能も拡張されました。 |[Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 CM5 の LTS:** <br/>Ubuntu 22.04 LTS (Jammy Jellyfish) システムのイメージ。共有ドライブの製品フォルダーにある一致するイメージを選択します。 | [Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### サードパーティシステム   {#third-party-system}

| ロゴ  | 説明  | ダウンロード|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian の CM5 :** <br/>  Armbian は、さまざまなシングルボード コンピューター用の可変ユーザー空間構成で、動作するカーネルを備えたすぐに使用できるイメージを作成できるコンピューティング ビルド フレームワークです。サポートされている一部のボードに対してさまざまな事前ビルド イメージが提供されます。これらは通常、Debian または Ubuntu のフレーバーが付いています。 |**CM5-IO**:[アルビアンイメージ](https://armbian.com/boards/armsom-cm5-io)   <br/>  **CM5-RPI-CM4-IO**:[アルビアンイメージ](https://armbian.com/boards/armsom-cm5-rpi-cm4-io)   |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **CM5 用の ubuntu-rockchip :** <br/> このプロジェクトは、Rockchip RK3588 デバイスにデフォルトの Ubuntu エクスペリエンスを提供することを目的としています。使い慣れた環境用の Ubuntu サーバーまたはデスクトップ イメージを今すぐ始めてください。 | [ubuntu-rockchip イメージ](https://github.com/Joshua-Riek/ubuntu-rockchip/releases)      |
| ![Maskrom Studio](/img/maskrom-studio-logo.png) | **CM5-IO 用 Windows on Arm（コミュニティ版 UEFI）** <br/> [edk2-rk3576](https://github.com/gahingwoo/edk2-rk3576) 0.6.2 以降を使い、eMMC から Windows 11 23H2 を起動します。[woa-rk3576](https://github.com/gahingwoo/woa-rk3576) 0.6.3 以降の WinPE または Maskrom Studio 0.2.6 以降で 32、64、128 GB に対応します。32 GB モジュールでは CM5-IO 実機へのインストールを確認済みです。64 GB と 128 GB は CI のみで検証されています。ArmSoM の公式サポート対象外です。 [インストール手順と対応機能](../Getting%20Started/16.windows-on-arm-cm5-io.md) | **CM5-IO** <br/> [UEFI ファームウェア](https://github.com/gahingwoo/edk2-rk3576/releases/latest) <br/> [Windows ドライバー](https://github.com/gahingwoo/woa-rk3576/releases/latest) <br/> [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases/latest) |

### ハードウェアリソース  {#hardware-resources}

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>CM5 ハードウェア リソース</span>
</a>
<br/>

[ArmSoM-CM5 ピンテーブル](https://docs.google.com/spreadsheets/d/1TFBTV2u73eYIFKA2MqlkeFjA-SvN_Uhu/edit?usp=drive_link&ouid=116290908759287485424&rtpof=true&sd=true) - ピンテーブル

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📦</i>
            </div>
            <div class="content">
                <h2>CM5</h2>
                <p>SCH、2D</p>
            </div>
        </div>
    </a>
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📗</i>
            </div>
            <div class="content">
                <h2>CM5-IO</h2>
                <p>SCH、PCB、2D、SMD</p>
            </div>
        </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>データシート</h2>
            <p>IC、コネクタ データシート</p>
        </div>
    </div>
</a>
</div>

<span id="cm5-io-doc-section-2" className="armsom-section-anchor" />

### CM5-IO リソース {#cm5-io-resources}

#### SDKソースコード {#cm5-io-sdk-source-code}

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

<a href="https://github.com/ArmSoM/rk3576-andriod-sdk" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Android14 SDK</h2>
            <p>改善されました Rockchip Android</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/rockchip-kernel" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📗</i>
        </div>
        <div class="content">
            <h2>CM5 カーネル</h2>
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
            <h2>CM5 uboot</h2>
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

#### 公式画像 {#cm5-io-official-images}

ArmSoM は、次の公式システム イメージを提供します。共有ドライブ内の一致する製品フォルダーとイメージ バージョンを選択します。 [画像をフラッシュする方法](/getting-start/flash-img)📤

##### ダウンロード {#cm5-io-download}

以下のシステムは、ArmSoM 公式によってテストおよび検証されています。

ネットワークディスクアドレス: 
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Googleドライブのリンク</span>
</a>

| ロゴ | 説明 | ダウンロード |
|:----:|:-----------:|:--------:|
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 CM5-IO:** <br/>Debian 12 (本の虫) システム イメージ。共有ドライブ内の一致する製品フォルダーを開きます。利用可能なバージョンとデスクトップのバージョンがそこにリストされています。 | [Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 CM5-IO の LTS:** <br/>Ubuntu 22.04 LTS (Jammy Jellyfish) システムのイメージ。共有ドライブの製品フォルダーにある一致するイメージを選択します。 | [Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Android](/img/sige/android.png) | **Android 14 CM5:** <br/> 最新の OS アップグレードにより、デバイスはよりパーソナライズされ、安全でアクセスしやすくなります。向上した写真品質、新しいテーマ、AI 生成の壁紙が提供されます。プライバシーの更新により、ユーザーの健康、安全、データが保護されると同時に、アクセシビリティ機能が拡張されます。 | [Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

#### サードパーティの画像 {#cm5-io-third-party-images}

| ロゴ | 説明 | ダウンロード |
|:----:|:-----------:|:--------:|
| ![armbian-logo](/img/armbian-logo.png) | **Armbian CM5:** <br/> Armbian は、シングルボード コンピューターのさまざまなユーザー空間構成に基づいて、動作するカーネルを備えたすぐに使用できるイメージをユーザーが作成できるようにするビルド フレームワークです。通常、Debian または Ubuntu に基づいた、サポートされている一部の SBC 用のさまざまな事前構築済みイメージが提供されます。 | [Armbian 画像](https://armbian.com/boards/armsom-cm5-io) |
| ![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4) | **Ubuntu-Rockchip (CM5):** <br/> このプロジェクトは、Rockchip RK3588 デバイスにデフォルトの Ubuntu エクスペリエンスを提供することを目的としています。適切な Ubuntu サーバーまたはデスクトップ イメージを選択してすぐに開始し、使い慣れた環境をお楽しみください。 | [Ubuntu-Rockchip 画像](https://github.com/Joshua-Riek/ubuntu-rockchip/releases) |
| ![Maskrom Studio](/img/maskrom-studio-logo.png) | **CM5-IO 用 Windows on Arm（コミュニティ版 UEFI）** <br/> [edk2-rk3576](https://github.com/gahingwoo/edk2-rk3576) 0.6.2 以降を使い、eMMC から Windows 11 23H2 を起動します。[woa-rk3576](https://github.com/gahingwoo/woa-rk3576) 0.6.3 以降の WinPE または Maskrom Studio 0.2.6 以降で 32、64、128 GB に対応します。32 GB モジュールでは CM5-IO 実機へのインストールを確認済みです。64 GB と 128 GB は CI のみで検証されています。ArmSoM の公式サポート対象外です。 [インストール手順と対応機能](../Getting%20Started/16.windows-on-arm-cm5-io.md) | [UEFI ファームウェア](https://github.com/gahingwoo/edk2-rk3576/releases/latest) <br/> [Windows ドライバー](https://github.com/gahingwoo/woa-rk3576/releases/latest) <br/> [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases/latest) |

#### ハードウェアリソース {#cm5-io-hardware-resources}

cm5-io 開発キットの回路図、PCB、DXF、その他のハードウェア ドキュメントを入手して、開発をすぐに開始できます。


<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>CM5 ハードウェア リソース</span>
</a>
<br/>

[ArmSoM-CM5 ピンテーブル](https://docs.google.com/spreadsheets/d/1TFBTV2u73eYIFKA2MqlkeFjA-SvN_Uhu/edit?usp=drive_link&ouid=116290908759287485424&rtpof=true&sd=true) - ピンテーブル

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📦</i>
            </div>
            <div class="content">
                <h2>CM5</h2>
                <p>SCH、2D</p>
            </div>
        </div>
    </a>
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📗</i>
            </div>
            <div class="content">
                <h2>CM5-IO</h2>
                <p>SCH、PCB、2D、SMD</p>
            </div>
        </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>データシート</h2>
            <p>IC、コネクタ データシート</p>
        </div>
    </div>
</a>
</div>


<span id="product-manual" className="armsom-section-anchor" />

## CM5 ユーザーマニュアル {#cm5-manual}

<span id="cm5-io-doc-section-3" className="armsom-section-anchor" />

### はじめに {#cm5-io-getting-started}

:::tip

以下の本文では、「CM5 キット」は、CM5 + CM5-IO を指します。

:::

#### ツールの準備 {#cm5-io-tools-preparation}

キット用の電源を用意し、起動先として内蔵 eMMC または microSD のいずれかを選びます。周辺機器は用途に合わせて用意してください。

| 用途 | 用意するもの |
| --- | --- |
| キットの電源 | CM5 + CM5-IO V1.1 と、DC 12 V の電源アダプター。丸型プラグは外径 5.5 mm で、ジャックの中心ピン（直径 2.0 mm）に適合するもの。 |
| 内蔵 eMMC への書き込み | CM5-IO の USB-C ポートと PC をデータ転送対応の USB-C ケーブルで接続します。書き込み中は電源を接続したままにします。 |
| microSD からの起動 | 8 GB 以上、Class 10 以上の microSD（TF）カードとカードリーダー。 |
| ローカルデスクトップ | HDMI 対応モニター、対応する映像ケーブル、キーボード、マウス。 |
| SSH によるリモート接続 | 初期設定時にホスト名、ユーザーアカウント、ネットワーク、SSH を設定します。有線接続には Ethernet ケーブルを用意します。 |
| カメラ | 4 レーンの OV13850 には [ArmSoM Camera Module 1](./armsom-camera-module1)、2 レーンの IMX219 には [Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) または [ArmSoM Camera Module 2](./armsom-camera-module2) を使用できます。 |
| MIPI ディスプレイ | [Display 10 HD](./armsom-display-10-hd) |
| 必要に応じて用意する周辺機器 | オーディオケーブル、RTC 電池、ファンはそれぞれ 0.8 mm の垂直コネクターに接続します。使用するものを用意してください。 |

ArmSoM で動作確認した SanDisk 製カードは、開発用の 32 GB microSD、連続運転用の 32 GB ドライブレコーダー・監視カメラ用カード、8 GB Class 10、128 GB Class 10 microSDXC（48 MB/s）です。

#### 電源 {#cm5-io-power-supply}

CM5-IO の DC ジャックにセンタープラスの DC 12 V アダプターを接続します。

<span id="doc-section-6" className="armsom-section-anchor" />

#### 付属品 {#accessories}

ArmSoM-CM5-IO 用に設計された公式アクセサリは、コンピュータから最適なパフォーマンスを実現できるようにすることを目的としています。

<div class="cards cards--two-column">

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

<a href="./armsom-camera-module2" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/camera-module2.webp')} alt="ArmSoM Camera Module 2 (IMX219)"/>
    </div>
    <div class="card-content">
        <h2>カメラモジュール 2</h2>
        <p>Sony IMX219 センサーを搭載した 800 万画素の MIPI CSI-2 カメラモジュールです。</p>
    </div>
</div>
</a>

<a href="./sige-active-cooling-kit#cm5-cm7s" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/heatsinks/cm5-cm7s-front-optimized.webp')} alt="ArmSoM アクティブ冷却キット · CM5 / CM7S" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>ArmSoM アクティブ冷却キット</h2>
        <p>CM5 / CM7S 用のヒートシンクとファンのセットです。</p>
    </div>
</div>
</a>
</div>

#### 書き込み方法の選択 {#cm5-io-choosing-a-flashing-method}

<FlashOptions model="cm5" />

## インターフェースと性能のテスト {#interface-performance-tests}

<span id="cm5-io-doc-section-4" className="armsom-section-anchor" />

### インターフェースの使用法 {#cm5-io-interface-usage}

CM5 キットを初めて使用する場合は、 [ハードウェアインターフェース](#cm5-io-hardware-interfaces) 各製品の説明は、以下の内容をより深く理解するのに役立ちます。

#### シリアルポートのデバッグ {#cm5-io-debugging-serial-port}

USB-TTL 変換アダプターを CM5-IO の 40 ピンヘッダーに接続します。TX と RX は交差させ、GND 同士を接続します。

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![CM5-IO のデバッグ UART 配線。6 番ピン（GND）を GND に、8 番ピン（TX）を RX に、10 番ピン（RX）を TX に接続します。](/img/cm/cm-io-debug-uart.svg)

<figcaption>RESET ボタンを左にすると、右列のピン番号は上から 2、4、6、8、10 と偶数順に並びます。</figcaption>
</figure>

#### イーサネットポート {#cm5-io-ethernet-port}

1. まず、イーサネット ケーブルの一端を CM5 キットのイーサネット ポートに挿入し、もう一端をルーターに接続して、ネットワークが適切に機能していることを確認します。
2. システムの起動後、追加の構成を必要とせずに、DHCP 経由で IP アドレスがイーサネット カードに自動的に割り当てられます。
3. CM5 キットの Linux システムの IP アドレスを表示するには、次のコマンドを使用します。

```
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host noprefixroute
       valid_lft forever preferred_lft forever
2: end0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether c6:9c:b0:7e:2b:1f brd ff:ff:ff:ff:ff:ff permaddr aa:a6:84:1b:0d:21
    inet 192.168.10.78/24 brd 192.168.10.255 scope global dynamic noprefixroute enP4p65s0
       valid_lft 86221sec preferred_lft 86221sec
    inet6 fe80::5bb0:d96f:926d:b334/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
3: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether cc:64:1a:33:b5:40 brd ff:ff:ff:ff:ff:ff
4: wlan1: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether ce:64:1a:33:b5:40 brd ff:ff:ff:ff:ff:ff
```

CM5 キットの起動後、IP アドレスを確認するには 3 つの方法があります。

- HDMI モニターを接続し、システムにログインし、端末を使用して `ip a` IPアドレスを確認するコマンドです。
- 接続する [デバッグシリアルポート](#cm5-io-debugging-serial-port) を入力し、ターミナルを使用して `ip a` IPアドレスを確認するコマンドです。
- デバッグ シリアル ポートまたは HDMI モニターがない場合は、ルーターの管理インターフェイスを通じて CM5 キットのイーサネット ポートの IP アドレスを確認することもできます。ただし、IP アドレスがルーターに表示されない場合があります。 IP アドレスが表示されない場合は、次のようにトラブルシューティングを行ってください。
    - まず、Linux システムが正常に起動しているか確認してください。 CM5 キットの緑色のライトが点灯している場合、通常は正しく起動しています。
    - イーサネット ケーブルがしっかり接続されているかどうかを確認するか、別のケーブルを試してください。
    - ルーターが IP アドレスを適切に割り当てることができない、または割り当てられた IP アドレスがルーターに表示されないという問題が発生しているため、別のルーターを使用してみてください。
    - 他のルーターが使用できない場合は、HDMI モニターに接続するか、デバッグ シリアル ポートを使用して IP アドレスを確認する必要があります。

:::tip

CM5 キットでの DHCP 自動 IP 割り当てには設定が必要ないことに注意してください。

:::

4. を使用します。 `ping` ネットワーク接続を確認するツール。

ネットワーク接続をテストするコマンドを以下に示します。中断できます `ping` を押してコマンドを実行する `Ctrl+C`.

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

#### WiFi {#cm5-io-wifi}

CM5 キットにはオンボード Wi-Fi モジュールが含まれているため、外部ネットワーク デバイスは必要ありません。それは、 [標準4世代アンテナ](https://www.armsom.org/product-page/sige7-metal-shell).

**コマンドライン経由でサーバーイメージを使用して Wi-Fi に接続します**

1. まず、Linux システムにログインします。これは、次の 3 つの方法のいずれかで実行できます。
   - CM5 キットがネットワーク ケーブルに接続されている場合は、SSH 経由でリモート ログインできます。
   - CM5 キットがデバッグ シリアル ポートに接続されている場合、シリアル ターミナルを使用してログインできます。
   - CM5 キットが HDMI ディスプレイに接続されている場合、HDMI 画面に表示される端末を使用してログインできます。

2. を使用します。 `nmcli dev wifi` 近くの WiFi ホットスポットをスキャンするコマンド。

   ```bash
   # 1. Enable WiFi
   armsom@armsom:~$ nmcli r wifi on
   # 2. Scan for WiFi
   armsom@armsom:~$ nmcli dev wifi
   # 3. Connect to a WiFi network
   armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_password"
   ```

   ![Wi-Fi nmcli scan](/img/general-tutorial/wifi-nmcli-scan.png)

3. を使用します。 `nmcli` スキャンされた WiFi ネットワークに接続するコマンド:

   - 交換する `wifi_name` 接続したい WiFi ホットスポットの名前を入力します。
   - 交換する `wifi_password` そのWiFiホットスポットのパスワードを入力します。

   ```bash
   armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_password"
   Device 'wlan0' successfully activated with "wlan0b6d10bba-e1d5-4b6d-a17f-7d5ab44bbb6f".
   ```

4. を使用します。 `ip addr show wlan0` WiFi 接続の IP アドレスを表示するコマンド。

   ```bash
   armsom@armsom:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86321sec preferred_lft 86321sec
       inet6 fe80::850d:3119:e0:afa3/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

5. を使用します。 `ping` WiFi 経由のネットワーク接続をテストするコマンド。次を使用して ping コマンドを中断できます。 `Ctrl+C`.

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

**グラフィカルインターフェイス経由でサーバーイメージを使用して Wi-Fi に接続します**

1. Linux システムにログインします。これは、次の 3 つの方法のいずれかで実行できます。
   - CM5 キットがネットワーク ケーブルに接続されている場合は、SSH 経由でリモート ログインできます。
   - CM5 キットがデバッグ シリアル ポートに接続されている場合、シリアル ターミナルを使用してログインできます (Minicom はグラフィカル インターフェイスを表示できないため、MobaXterm を使用します)。
   - CM5 キットが HDMI ディスプレイに接続されている場合、HDMI 画面に表示される端末を使用してログインできます。

2. コマンドラインに次のように入力します。 `nmtui` WiFi 接続インターフェイスを開くコマンド。

   ![Wi-Fi nmtui](/img/general-tutorial/wifi-nmcli.png)

   ```bash
   armsom@armsom:~$ nmtui
   ```

3. 「接続をアクティブにする」を選択し、Enter キーを押します。

   ![Wi-Fi nmtui connect](/img/general-tutorial/wifi-nmcli-connect.png)

4. 接続する Wi-Fi ホットスポットを選択し、パスワードを入力します。接続すると、接続された Wi-Fi ネットワークの横にアスタリスク (*) が表示されます。

   ![Wi-Fi nmtui success](/img/general-tutorial/wifi-nmcli-success.png)

5. を使用します。 `ip addr show wlan0` WiFi 接続の IP アドレスを表示するコマンド。

   ```bash
   armsom@armsom:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86316sec preferred_lft 86316sec
       inet6 fe80::a422:3494:3147:92d/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

6. を使用します。 `ping` WiFi ネットワーク接続をテストするコマンド。次を使用して ping コマンドを中断できます。 `Ctrl+C`.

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

1. デスクトップのネットワーク構成アイコンをクリックします (Wi-Fi をテストするときは、ネットワーク ケーブルが切断されていることを確認してください)。
2. Wi-Fi に正常に接続したら、ブラウザを開いてインターネットにアクセスできるかどうかを確認できます。

   ![Wi-Fi desktop set](/img/general-tutorial/wifi-desktop-set.png)

**ネットワーク設定**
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
            <h2>Wi-Fiホットスポット</h2>
        </div>
    </div>
</a>
</div>

#### ブルートゥース {#cm5-io-bluetooth}

```bash
# 1. Activate Bluetooth
armsom@armsom:~$ sudo service bluetooth start
# 2. Enter bluetoothctl
armsom@armsom:~$ bluetoothctl
# 3. Enter the following commands to connect
[bluetooth]# power on
[bluetooth]# agent on
[bluetooth]# default-agent
[bluetooth]# scan on
[bluetooth]# pair yourDeviceMAC
```

#### HDMI {#cm5-io-hdmi}

CM5 キットは、4Kp120 までの HDMI をサポートします。

1. HDMI ケーブルを使用して、CM5 キットをHDMI ディスプレイに接続します。
2. Linux システムの起動後、HDMI ディスプレイに画像出力がある場合、HDMI インターフェースが正常に動作していることを示します。

:::tip

注: 多くのラップトップには HDMI ポートがありますが、通常は出力のみをサポートし、HDMI 入力はサポートしません。これは、他のデバイスからの HDMI 出力をラップトップ画面に表示できないことを意味します。開発ボードの HDMI をラップトップの HDMI ポートに接続する予定がある場合は、まずラップトップが HDMI 入力をサポートしていることを確認してください。 HDMI に何も表示されない場合は、サーバー バージョンではターミナルのみが表示されるため、使用しているシステムにデスクトップ バージョンがあるかどうかを確認してください。

:::

##### HDMI ～ VGA ディスプレイテスト {#cm5-io-hdmi-to-vga-display-test}

1. 次のアクセサリが必要になります。
   - HDMI - VGA アダプター
   - VGA ケーブルと VGA 入力をサポートするモニター

2. HDMI から VGA ディスプレイへのテストを以下に示します。

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip

HDMI を VGA ディスプレイに使用する場合、CM5 キットまたはLinux システムで何も設定する必要はありません。開発ボード上の HDMI インターフェイスが正しく表示されている限り、機能するはずです。問題が発生した場合は、HDMI - VGA アダプター、VGA ケーブル、モニターを確認してください。

:::

#### USB {#cm5-io-usb}

##### USB マウスまたはキーボードの接続テスト {#cm5-io-usb-mouse-or-keyboard-connection-test}

1. USB キーボードを CM5 キットの USB ポートに挿入します。
2. CM5 キットを HDMI ディスプレイに接続します。
3. マウスまたはキーボードがシステムを正常に操作できる場合、USB ポートが正しく動作していることを示します (マウスはシステムのデスクトップ バージョンでのみ使用できます)。

##### USB ストレージデバイスの接続テスト {#cm5-io-usb-storage-device-connection-test}

1. USB フラッシュ ドライブまたは USB 外付けハード ドライブを CM5 キットの USB ポートに挿入します。
2. 次のコマンドを実行します。の出力が表示された場合は、 `sdX`、これは、USB ドライブが正常に認識されたことを示しています。

```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0  122880000 sda
```

3. を使用します。 `mount` USB ドライブをマウントするコマンド `/mnt/`をクリックすると、USB ドライブ上のファイルを表示できます。

```bash
armsom@armsom:~$ sudo mount /dev/sda1 /test/
```

4. 取り付け後は、 `df -h` USB ドライブの容量とマウント ポイントを確認するコマンド:

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /test
```

##### USB カメラ {#cm5-io-usb-camera}

1. UVC プロトコルをサポートする USB カメラを準備し、USB カメラを CM5 キットの USB ポートに挿入します。

2. `v4l2-ctl --list-devices` で USB カメラのキャプチャ用デバイスノードを確認します。この例では `/dev/video40` を使用します。

```bash
armsom@armsom:~$ v4l2-ctl --list-devices
Logitech HD Webcam C93 (usb-xhci-hcd.5.auto-1):
        /dev/video40
        /dev/video41
        /dev/media4
```

3. デスクトップ環境では、Cheese/guvcview で USB カメラを直接開けます。使い方は [ArmSoM カメラアプリケーション](../Advanced%20Manual/2.armsom-camera.md) を参照してください。

![sige-usb-cam](/img/general-tutorial/sige-usb-cam.webp)

<div className="armsom-image-caption">sige-usb-cam</div>

写真を撮るコマンド:

```bash
gst-launch-1.0 v4l2src device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw,format=NV12,width=1920,height=1080 ! jpegenc ! multifilesink location=/home/armsom/test.jpg;
```

ビデオを録画するコマンド:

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


#### M.2 キー M {#cm5-io-m2-key-m}

CM5 キットには、M.2 Key M コネクタが搭載されています。

- 製品の背面には、M.2 Key M コネクタがあります。このボードには、M.2 2280 NVMe SSD を導入するための標準 M.2 2280 取り付け穴が含まれています。  
  **<font color='red'>注: この M.2 インターフェイスは、M.2 SATA SSD をサポートしません。</font>**

```
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ sudo mount /dev/nvme0n1 temp
```

#### オーディオ {#cm5-io-audio}

ヘッドホンを CM5-IO の HPOUT に接続します。

起動時に内蔵アナログサウンドカードが自動設定されます。以下のコマンドではカード ID で指定します。

**サウンドカードの確認**

```bash
aplay -l
arecord -l
```

再生デバイスの一覧で `rockchipes8388c` を確認します。カード番号は再起動時に変わる場合があります。

**左右のチャンネルのテスト**

最初のコマンドで左右のチャンネルを 1 回ずつテストします。次のコマンドは右チャンネルのサンプルを再生します。手元の WAV ファイルのパスに変更することもできます。

```bash
speaker-test -D plughw:CARD=rockchipes8388c,DEV=0 -c 2 -t wav -l 1
aplay -D plughw:CARD=rockchipes8388c,DEV=0 /usr/share/sounds/alsa/Front_Right.wav
```

**録音**

:::tip マイクの接続

基板にはマイク用のテストパッド `T34` と `T35` があります。内蔵オーディオコーデックで録音するには、外付け差動マイクをこの 2 つのパッドにはんだ付けする必要があります。ヘッドホン端子は再生専用です。

:::

マイクに向かって 5 秒間話します。

```bash
arecord -D plughw:CARD=rockchipes8388c,DEV=0 -f S16_LE -r 48000 -c 2 -d 5 /tmp/mic.wav
```

**録音した音声の再生**

```bash
aplay -D plughw:CARD=rockchipes8388c,DEV=0 /tmp/mic.wav
```

#### FAN {#cm5-io-fan}

CM5 キットには、0.8mm コネクタを使用する 5V ファンが付属しています。

ファンには 5 つのデフォルト状態があります。

| 温度 | 州 | PWM 速度 |
| ----------- | ----- | --------- |
| 50°C以下   | 0     | 0         |
| 50°C-55°C    | 1     | 50        |
| 55°C-60°C    | 2     | 100       |
| 60°C-65°C    | 3     | 150       |
| 65°C-70°C    | 4     | 200       |
| 70°C以上   | 5     | 250       |

```bash
// Check the current speed 
armsom@armsom:~$ cat /sys/class/hwmon/hwmon9/pwm1
```

#### 40 PIN {#cm5-io-40-pin}

CM5 キットは、市場のほとんどのセンサーと互換性のある 40-PIN GPIO ヘッダーを提供します。

#### RGB LED {#cm5-io-rgb-led}

CM5 キットには緑色の LED が付いています。

- **ユーザーの緑色の LED:** デフォルトでは、システムが正常に動作していることを示すためにオンのままです。

#### RTC {#cm5-io-rtc}

- CM5 キットには RTC IC が装備されています **LK8563S**.
- まず、RTC バッテリーを2 ピン ヘッダーに挿入して、RTC IC に電力を供給します。
- 注: RTC バッテリーは RTC コネクターに残しておいて、rtc LK8563S デバイスが作成されていることを確認してください。

```bash
armsom@armsom:~$ sudo dmesg | grep rtc
[    3.476710] rtc-hym8563 2-0051: rtc information is valid
[    3.488534] rtc-hym8563 2-0051: registered as rtc0
[    3.490109] rtc-hym8563 2-0051: setting system clock to 2024-06-16T09:45:52 UTC (1718531152)
```

- rtc0 を見つけて、次のコマンドを使用してシステム時刻を設定し、rtc0 と同期します。

```bash
armsom@armsom:~$ sudo hwclock -r
2023-11-03 10:32:40.461910+00:00
armsom@armsom:~$ date
Fri Nov 03 2023 10:33:12 UTC
armsom@armsom:~$ sudo hwclock -w
armsom@armsom:~$ sudo hwclock -r
armsom@armsom:~$ sudo poweroff
```

- RTC バッテリーを取り外し、10 分以上待ってから、RTC バッテリーを再度挿入し、Sige7 の電源をオンにします。 RTC がシステム クロックと同期しているかどうかを確認します。

```bash
armsom@armsom:~$ sudo hwclock -r
2023-11-03 10:35:40.461910+00:00
armsom@armsom:~$ date
Fri Nov 03 2023 10:36:01 UTC
```

#### MIPI-CSI {#cm5-io-mipi-csi}

| ポート | カメラモジュール | センサーの解像度とフレームレート |
| --- | --- | --- |
| MIPI-CSI0 (J25) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#cm5-io-using-raspberry-pi-camera-module-2) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (クロップ)<br/>640×480 @ 30 fps |
| MIPI-CSI0 (J25) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#cm5-io-using-raspberry-pi-camera-module-2) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (クロップ)<br/>640×480 @ 30 fps |
| MIPI-CSI1 (J12) | [ArmSoM Camera Module 1 (OV13850)](#cm5-io-using-the-armsom-camera-module1) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| MIPI-CSI1 (J12) | [SC132GS (DC132, カラー)](#cm5-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |

:::caution 注意

**ケーブルの抜き差しは必ず電源を切ってから行ってください。** J25 と J12 は同時に使用できます。 J25 ではモジュールの実際の I²C アドレスに合わせ、`0x10` なら `raspberrypi-camera-v2`、`0x1a` なら `armsom-camera-m2` を選びます。

:::

<span id="cm5-io-enable-camera-configuration" className="armsom-section-anchor" />

**コマンドラインでカメラを有効にする（全システム対応）**

起動設定ファイルで、使用するポートとモジュールに該当する行の先頭から `#` を削除し、同じポートのほかのカメラの行をコメントアウトします。

```bash
sudo nano /boot/uEnv/uEnvarmsom-cm5-io.txt
```

```ini
# MIPI-CSI0 (J25)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-raspberry-cam-v2-imx219-cs0-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-armsom-cam-m2-imx219-cs0-overlay.dtbo

# MIPI-CSI1 (J12)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-armsom-cam-m1-ov13850-cs1-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-armsom-dc132-sc132gs-cs1-overlay.dtbo
```

**グラフィカルメニュー · ArmSoM OS のみ**

端末で `sudo armsom-overlay` を実行します。↑/↓ と Space で対象ポートの現在の選択を解除し、新しいモジュールを選びます。Esc を押し、**Review** で **OK** を選んで Enter を押します。詳しくは[オーバーレイ設定ガイド](/advanced-manual/overlay#menu-config)をご覧ください。

- J25 · Raspberry Pi Camera Module 2 (`0x10`) → `raspberrypi-camera-v2 (imx219-cs0)`
- J25 · ArmSoM Camera Module 2 (`0x1a`) → `armsom-camera-m2 (imx219-cs0)`
- J12 · ArmSoM Camera Module 1 → `armsom-camera-m1 (ov13850-cs1)`
- J12 · SC132GS → `ArmSoM DC132 (SC132GS, J12 CSI1)`

どちらの方法でも、設定を保存したら `sudo reboot` を実行します。オーバーレイが見つからない場合は、ボードに対応するカーネルとデバイスツリーのファイルを更新してください。

<span id="cm5-io-basic-commands" className="armsom-section-anchor" />

<span id="camera-list" className="armsom-section-anchor" />

**カメラと映像ノードの確認**

```bash
armsom-camera list
```

機種とコネクタ番号から `/dev/videoN` を確認し、以下のコマンドのノードを置き換えます。同じ機種を 2 台接続した場合は、機種名の代わりに `list` に表示された ID または映像ノードを指定します。

<span id="cm5-io-install-gst-launch-10" className="armsom-section-anchor" />

<details>
<summary>カメラ用ツールのインストール（必要な場合）</summary>

`gst-launch-1.0` が見つからない場合は、次のコマンドを実行してください。

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

静止画と動画はデスクトップ版と Server 版で撮影できます。プレビューはデスクトップ専用です。`Ctrl+C` で終了します。 切り替える前にすべての撮影とプレビューを停止します。

##### MIPI-CSI0 · J25 {#cm5-io-csi-imx219}

###### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#cm5-io-using-raspberry-pi-camera-module-2}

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

```bash
sudo armsom-camera set --camera imx219 --size 1920x1080 --fps 30
armsom-camera status --camera imx219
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
| 1640×1232 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 1640x1232 --fps 30` |
| 640×480 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 640x480 --fps 30` |

**既定のモードに戻す**

```bash
sudo armsom-camera reset --camera imx219
```

</details>

<figure className="armsom-doc-figure">

![CM5 IMX219 sample photo of a desk and a rubber duck](/img/cm/cm5-imx219-sample.webp)

<figcaption>armsom-camera-module-2</figcaption>
</figure>

##### MIPI-CSI1 · J12 {#cm5-io-csi-ov13850-sc132gs}

###### ArmSoM Camera Module 1 (OV13850) {#cm5-io-using-the-armsom-camera-module1}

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

###### SC132GS (DC132) {#cm5-io-sc132gs}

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

5 つのフレームレートで同じ ISP39 IQ ファイルを使用します。120 fps には 300 MHz と 600 MHz の両方に対応したカーネルとオーバーレイが必要です。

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

:::tip

Debian 12 のデスクトップ版では、Cheese と guvcview からもカメラとモードを選択できます。詳しくは「[ArmSoM カメラアプリ](/advanced-manual/armsom-camera)」をご覧ください。

:::

#### MIPI DSI {#cm5-io-mipi-dsi}

CM5 キットは、最大 2560×1600@60Hz. の解像度をサポートします

1. 以下の図に示すようにリボン ケーブルを接続します。

![cm5-io-display-10-hd](/img/cm/cm5-io-display-10-hd.png)

<div className="armsom-image-caption">cm5-io-display-10-hd</div>


2. 10.1 インチ MIPI LCD 画面の構成:

- Linux 画像では、デフォルトでは MIPI LCD 画面構成が有効になりません。 MIPI LCD 画面を使用するには、手動で有効にする必要があります。

- 使用する `nano` を開くには `/boot/armbianEnv.txt` ファイル:

```bash
sudo nano /boot/armbianEnv.txt
```

- ファイル内で「overlays=」キーワードを検索または追加します。

```bash
// Choose one based on the product you have
overlays=armsom-cm5-io-display-10hd // cm5-kit
overlays=armsom-cm5-rpi-cm4-io-display // cm5-rpi-cm4-io
```

ショートカット キー: Ctrl + S を保存するには Ctrl + X を終了します

```bash
// Remount the file system
armsom@armsom:~$ sudo mount -o remount
// or
armsom@armsom:~$ sync
```

タッチ機能も使用する必要がある場合は、対応するドライバーをロードする必要があります。

```bash
armsom@armsom:~$ sudo insmod /usr/lib/modules/6.1.75-vendor-rk35xx/kernel/drivers/input/touchscreen/gt9xx/goodix_gt9xx.ko
```

デバイスを再起動してオーバーレイ設定を適用し、ディスプレイ 10 HD サポートを有効にします。

## 製品認証 {#cm5-certificates}

### CE / FCC / RoHS {#ce--fcc--rohs}

![ArmSoM-CM5 の CE 証明書、FCC の供給者適合宣言書、RoHS 証明書](/img/cm/cm5-ce-fcc-rohs.webp)

<div className="armsom-image-caption">cm5-ce-fcc-rohs</div>

<span id="doc-section-5" className="armsom-section-anchor" />

## 供給申告  {#supply-declaration}

ArmSoM～CM5 は少なくとも2034 8 月まで生産されます。

## サンプルを購入する {#purchase-samples}

ArmSoM 公式ウェブサイト: [https://www.armsom.org/product-page/cm5](https://www.armsom.org/product-page/cm5)

ArmSoM AliExpress公式ストア: [https://aliexpress.com/item/3256807679122184.html](https://aliexpress.com/item/3256807679122184.html) 

ArmSoM タオバオ公式ストア: [https://item.taobao.com/item.htm?id=842137173767](https://item.taobao.com/item.htm?id=842137173767)

OEM および ODM については、以下にお問い合わせください。 sales@armsom.org

<span id="cm5-io-doc-section-5" className="armsom-section-anchor" />

### CM5-IO · サンプルを購入する {#cm5-io-purchase-samples}

ArmSoM 公式ウェブサイト: [https://www.armsom.org/product-page/cm5](https://www.armsom.org/product-page/cm5)

ArmSoM AliExpress公式ストア: [https://aliexpress.com/item/3256807679122184.html](https://aliexpress.com/item/3256807679122184.html) 

ArmSoM タオバオ公式ストア: [https://item.taobao.com/item.htm?id=842137173767](https://item.taobao.com/item.htm?id=842137173767)

OEM および ODM については、以下にお問い合わせください。 sales@armsom.org

## CM5 について他の人は何と言っていますか? {#what-do-others-say-about-the-cm5}

- [そのフォス ArmSoM-CM5](https://itsfoss.com/armsom-cm5)：ArmSoM CM5 Raspberry Pi CM4 の強力な代替品
- [技術的に不明](https://www.youtube.com/watch?v=pfsBDO3XehA&list=PLtGrcSFVfrfRbFqx8nbtYvVVwbHp_Nza4): ArmSoM CM5 &#124; Raspberry Pi CM5 に勝てるでしょうか?
- [プラティマ・ティンカーズ](https://www.youtube.com/watch?v=p55ehXBBLPE): ArmSoM CM5 レビュー: RK3576 REAL CM4 互換性のあるコンピューティングモジュール
- [SBC比較](https://sbc.compare/83-armsom-cm5-8gb): CM5 sbc.compare でのベンチマーク比較

<span id="cm5-io-doc-section-6" className="armsom-section-anchor" />

### CM5-IO · CM5 について他の人は何と言っていますか? {#cm5-io-what-do-others-say-about-the-cm5}

- [そのフォス ArmSoM-CM5](https://itsfoss.com/armsom-cm5)：ArmSoM CM5 Raspberry Pi CM4 の強力な代替品
- [技術的に不明](https://www.youtube.com/watch?v=pfsBDO3XehA&list=PLtGrcSFVfrfRbFqx8nbtYvVVwbHp_Nza4): ArmSoM CM5 &#124; Raspberry Pi CM5 に勝てるでしょうか?

## ユースケース {#use-case}

- [エッジ機械学習](https://www.armsom.org/post/accelerating-conservation-science-with-armsom-cm5-som): エッジ機械学習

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

効果的な冷却手段がなければ、メインチップの表面温度が 60 度を超える可能性があります。デバイスを取り扱う際は、火傷を防ぐため、SoC や周囲のパワー インダクタとの直接接触を避けてください。過熱につながる局所的な熱の蓄積を防ぐために、動作中は環境が十分に換気されていることを確認してください。また、直射日光の当たる場所に置かないでください。公式から選ぶのがおすすめ [専用ヒートシンク](./sige-active-cooling-kit#cm5-cm7s)、または特定の使用条件に基づいたサードパーティの冷却キットを使用して、最適な冷却パフォーマンスを確保します。

:::

### CM5-IO・注意事項 {#cm5-io-notes}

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

効果的な冷却手段がなければ、メインチップの表面温度が 60 度を超える可能性があります。デバイスを取り扱う際は、火傷を防ぐため、SoC や周囲のパワー インダクタとの直接接触を避けてください。過熱につながる局所的な熱の蓄積を防ぐために、動作中は環境が十分に換気されていることを確認してください。また、直射日光の当たる場所に置かないでください。公式から選ぶのがおすすめ [専用ヒートシンク](./sige-active-cooling-kit#cm5-cm7s)、または特定の使用条件に基づいたサードパーティの冷却キットを使用して、最適な冷却パフォーマンスを確保します。

:::
