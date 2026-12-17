---
title: "ArmSoM LM7 | RK3588 LGA システムオンモジュールのドキュメント"
description: "ArmSoM LM7 は、8 コア CPU、最大 6 TOPS NPU パフォーマンス、メモリ オプション、カスタム キャリアボード設計サポートを備えた、深く統合された組み込み製品用の RK3588 LGA システムオンモジュールです。"
keywords: [ArmSoM LM7, RK3588 LGA module, system on module, embedded AI, custom carrier board]
sidebar_label: "LM7"
sidebar_position: 4
slug: /armsom-lm7
image: /img/lm/lm7.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';

<span id="product-introduction-lm7" className="armsom-section-anchor" />

<ProductIntro model="lm7" title="製品紹介: LM7" />

<div className="armsom-design-preview" data-page="lm7" />

LM7 を 5 分で理解しましょう。

<section className="preview-product"><div className="preview-product__visual"><img src={require('@site/static/img/lm/lm7.png').default} alt="ArmSoM-lm7" width="636" style={{display: 'block', width: '636px', maxWidth: '100%', height: 'auto', margin: '1.25rem auto'}} /><div className="armsom-image-caption">ArmSoM-lm7</div></div><div className="preview-product__facts"><span className="preview-kicker">LGA システムオンモジュール</span><h2>Rockchip RK3588</h2><p>コアコンピューティング。次の製品。</p><dl><div><dt>CPU</dt><dd>8 コア</dd></div><div><dt>NPU</dt><dd>6 TOPS</dd></div><div><dt>LGA</dt><dd>506 PIN</dd></div><div><dt>PCB</dt><dd>45 × 50 mm</dd></div></dl><a className="armsom-button armsom-button--primary" href="#doc-section-4">リソースを探索する ↗</a><a className="preview-text-link" href="#doc-section-2">ユーザーマニュアルを読む→</a></div></section>

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## 概要 {#overview}

ArmSoM ～ LM7 は、Rockchip の最新のフラッグシップRK3588 を採用しています。これは、最大2.4GHz の最大周波数を持つ 8 コア64 ビットプロセッサーと6 TOPS NPU です。最大 32GB の大容量メモリをサポートします。

8K ビデオのエンコードとデコードをサポートし、LGA パッケージでより強力な伝送能力と安定性を実現します。 






ユーザーが独自に詳細にカスタマイズできるように、ベースボードのリファレンス設計資料を提供できます。 

ARM PC、エッジコンピューティング、クラウドサーバー、人工知能、クラウドコンピューティング、仮想/拡張現実、ブロックチェーン、スマートNVRなどの多様な分野に適用できます。

:::tip
 Rockchip RK3588
- [ArmSoM-Sige7](./armsom-sige7) AI SBC;
- [ArmSoM-AIM7](./armsom-aim7) AIM7コアボード、 [ArmSoM-AIM-IO](./armsom-aim7#aim-io)  AIM コンパニオン IO ボード;
- [ArmSoM-LM7](./armsom-lm7) LGAコアボード、 [ArmSoM-W3](./armsom-w3) LGA コアボードメーカーキット;

強力なエコシステムとさまざまな拡張モジュールを備えたArmSoM は、ユーザーがアイデアからプロトタイプ、そして量産に簡単に移行できるように支援し、メーカー、夢想家、愛好家にとって理想的なクリエイティブ プラットフォームとなります。

:::

### 主要なパラメータ  {#key-parameters}

- **SOC**: Rockchip RK3588
- **CPU**: RK3588 クアッドコア Cortex-A76 @ 2.4GHz + クアッドコア Cortex-A55 @ 1.8GHz、8nm プロセス  
- **GPU**：ARMマリ-G610 MP4
- **NPU**: 最大 6 TOPS (INT8) の演算能力、INT4/INT8/INT16 混合コンピューティングをサポート
- **VPU/コーデック**:  
  - **ハードウェアデコード**: 8K@60fps H.265/VP9/AVS2、8K@30fps H.264 AVC/MVC、4K@60fps AV1、1080P@60fps MPEG-2/-1/VC-1/VP8  
  - **ハードウェアエンコーディング**: 8K@30fps H.265 / H.264
- **RAM**: 4GB/8GB/16GB (最大32GB) 64ビット LPDDR4/LPDDR4x
- **フラッシュ**: 16GB/32GB/64GB/128GB eMMC
- **モジュール入力電圧**: 推奨 4.0V、上限 5.5V（超過禁止）. ピーク入力電流: 3A.
- **動作温度**: 0°C ~ 70°C
- **インターフェースの種類**: LGAパッケージ、合計506ピン
- **オペレーティングシステム**: 
  - **ArmSoM 公式画像**: Debian 12, Ubuntu 22.04, Android 12
  - **サードパーティによるサポート**: Armbian、Ubuntu 20.04、Ubuntu 22.04、キリンOS
- **PCB**: 12層PCB設計
- **重量**: 約13.4g  
- **サイズ**: 45mm × 50mm × 4.5mm (上: 2.2mm + 基板: 1.2mm + 下: 1.1mm)

### モジュールの電源設計 {#module-power-supply}

| 項目 | 説明 |
| --- | --- |
| 推奨電源電圧 | 4.0V DC |
| 入力電圧の上限 | 5.5V。超えてはならない上限であり、推奨動作電圧ではありません |
| ピーク入力電流 | モジュール入力側で 3A（キャリアボードと周辺機器を除く） |

**モジュールに 5V を直接供給できますか？**

標準の電源設計には、5V ではなく安定化した 4.0V を推奨します。PMIC の入力は 5.5V を超えてはなりません。DC-DC 出力の誤差、起動時のオーバーシュート、負荷変動による過渡的な過電圧で上限を超えると、PMIC が損傷するおそれがあります。公称電圧だけで判断せず、電圧の余裕を確保してください。

電源はモジュールのピーク入力電流 3A に対応し、キャリアボード、周辺機器、負荷変動に対する余裕も別途確保してください。モジュール入力端で電圧、リップル、起動時および負荷切り替え時のオーバーシュートを確認してください。この値はモジュール入力専用です。キャリアの DC 端子、USB、周辺機器にはそれぞれの仕様を適用し、12V などのキャリア入力をモジュールの電源ピンに直接接続しないでください。

LM7 の従来仕様である 4.0V ±5%（3.8–4.2V）は推奨安定化目標として維持します。上限 5.5V は、3.8–5.5V の全範囲で動作検証済みであることを意味しません。


<span id="doc-section-2" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## ユーザーマニュアル {#getting-started}

<a href="./armsom-w3#user-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>LM7 開発キット ユーザーマニュアル</h2>
            <p>開発キットの使用を開始する方法</p>
        </div>
    </div>
</a>

[W3 の J12](/armsom-w3#mipi-csi) には OV13850 または SC132GS を接続できます。SC132GS はモジュール側の RESET プルアップを確認してください。

<figure className="armsom-doc-figure">

![armsom-camera-module-1](/img/general-tutorial/armsom-camera-module-1.webp)

<figcaption>armsom-camera-module-1</figcaption>
</figure>

<span id="doc-section-6" className="armsom-section-anchor" />

### 付属品 {#accessories}

これらの付属品は W3 キャリアボードを介して LM7 に接続します。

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
</div>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## ハードウェア {#hardware}

### ハードウェアインターフェース {#hardware-interface}

:::info
情報  

ArmSoM～LM7は非常に小さく、クレジットカードの約半分のサイズです。  

:::

![ArmSoM-LM7 front & back](/img/lm/armsom-rk3588_lga_core_board_front_back.png)

<div className="armsom-image-caption">ArmSoM-LM7 前 &amp; 後</div>

![ArmSoM-LM7 & Credit-Card-Size.webp](/img/lm/Credit-Card-Size.webp)

<div className="armsom-image-caption">ArmSoM-LM7 &amp; クレジットカードサイズ.webp</div>


### ハードウェア仕様 {#hardware-spec}

このページのインターフェイス情報は、2023-12-26 の内部ArmSoM-LM7 V1.1 コアモジュール回路図と照合してチェックされました。この回路図は公開されていません。以下のインターフェイス機能はモジュール信号を指しており、適切なキャリア ボードが必要です。同じピンまたは PHY を共有する多重化された機能は、追加の独立したポートではありません。これらの機能を W3 キャリアに取り付けられたコネクタと同一視しないでください。

<details>
    <summary>
        LM7 ハードウェア仕様
    </summary>
    <table>
    <thead>
        <tr>
            <th>タイプ</th>
            <th>機能</th>
            <th>数量</th>
            <th colspan="2">パラメータ</th>
      </tr>
    </thead>
    <tbody align="left">
        <tr >
            <th rowspan="4">ビデオ入力インターフェース</th>
            <th>MIPI DC(DPHY/CPHY) コンボ PHY</th>
            <th>2</th>
            <th><li>DPHY または CPHY をサポート</li><li>4 チャネル MIPI DPHY V2.0、レーンあたり最大 4.5Gbps をサポート </li><li>3 チャネル MIPI CPHY V1.1、レーンあたり最大 2.5Gbps をサポート </li></th>
            <th  rowspan="2">サポートされているMIPI カメラの組み合わせ：<li>2 MIPI DCPHY + 4 MIPI CSI DPHY(2 レーン)</li><li>2 MIPI DCPHY + 1 MIPI CSI DPHY(4 レーン) + 2 MIPI CSI DPHY(2 レーン)</li><li>2 MIPI DCPHY + 2 MIPI CSI DPHY(4 レーン)</li></th>
        </tr>
        <tr>
            <th>MIPI CSI DPHY</th>
            <th>4</th>
            <th><li>2 チャネル MIPI DPHY V1.2、レーンごとに最大 2.5Gbps </li><li>デュアル 2 レーン DPHY を単一の 4 レーン DPHY に組み合わせることができます</li></th>
        </tr>
        <tr>
            <th>DVP</th>
            <th>≤1</th>
            <th colspan="2"><li>標準 8/10/12/16 ビット DVP インターフェイス、最大 150MHz データ入力</li><li>BT.601/BT.656およびBT.1120 VIインターフェースをサポート</li></th>
        </tr>
        <tr>
            <th>HDMI RX</th>
            <th>1</th>
            <th colspan="2"><li>サポート 3.4Gbps-6Gbps HDMI 2.0</li><li>サポート250Mbps-3.4Gbps HDMI 1.4b</li><li>HDCP2.3 および HDCP1.4 をサポート</li></th>
        </tr>
        <tr>
            <th rowspan="4">ディスプレイ出力インターフェース</th>
            <th>HDMI/eDP TX インターフェース</th>
            <th>≤2</th>
            <th colspan="2"><li>デュアルHDMI/eDP TX 多重インターフェースをサポート（HDMI と同じ多重インターフェース内の eDP は同時に動作できません）
）</li><li>HDMI は、7680×4320@60Hz の解像度と3、6、8、10、12Gbps の帯域幅、HDCP2 をサポートします。3 </li><li>eDP は 4K@60Hz 解像度をサポートし、各インターフェイスは x1、x2、x4 構成をサポートし、1.62Gbps、2.7Gbps、5.4Gbps 帯域幅と HDCP1.3 をサポートします。</li></th>
        </tr>
        <tr>
            <th>DP TX</th>
            <th>2</th>
            <th colspan="2"><li>2 つの DP TX 1.4a インターフェイスをサポートし、USB3.1 Gen1 と多重化。各 DP インターフェイスは 1/2/4 レーンをサポートします</li><li>最大7680×4320@30Hz (RK3588 データシート V1.5) の解像度</li><li>HDCP2.3、HDCP1.3をサポート</li></th>
        </tr>
        <tr>
            <th>MIPI DSI</th>
            <th>2</th>
            <th colspan="2"><li>デュアル MIPI DPHY 2.0 または CPHY 1.1 をサポート、最大 4K@60Hz の解像度</li><li>左右モードでデュアルMIPIディスプレイをサポート、RGB/YUVフォーマットをサポート（最大10ビット）</li></th>
        </tr>
        <tr>
            <th>BT.1120 ビデオ出力</th>
            <th>≤1</th>
            <th colspan="2"><li>RGB フォーマット (最大8bit)、最大150MHz のデータレートをサポート、
                 </li><li>最大解像度 1920x1080@60Hz</li></th>
        </tr>
        <tr>
            <th rowspan="3">オーディオインターフェース</th>
            <th>I2S</th>
            <th>≤4</th>
            <th colspan="2"><li>8 レーン I2S0/I2S1：TX および RX をサポート、オーディオ解像度 16-32 ビット、サンプリングレートは最大 192KHz</li><li>2 レーン I2S2/I2S3：TX および RX をサポート、オーディオ解像度 16-32 ビット、サンプリングレートは最大 192KHz </li></th>
        </tr>
        <tr>
            <th>SPDIF</th>
            <th>≤2</th>
            <th colspan="2"><li>2x 16ビットのオーディオデータストレージをサポート</li><li>バイフェーズステレオ出力をサポート</li></th>
        </tr>
        <tr>
            <th>PDM</th>
            <th>≤2</th>
            <th colspan="2"><li>最大 8 チャンネル、オーディオ解像度 16-24 ビット、サンプリングレート最大 192KHz</li><li>PDMマスター受信モードをサポート</li></th>
        </tr>
        <tr>
            <th>ネットワークポート</th>
            <th>GMAC</th>
            <th>≤2</th>
            <th colspan="2"><li>2 GMAC、RGMII / RMII インターフェイスを提供</li><li>10/100/1000Mbps データ転送速度をサポート</li></th>
        </tr>
        <tr>
            <th rowspan="10">通信インターフェース</th>
            <th>SDIO</th>
            <th>≤1</th>
            <th colspan="2"><li>SDIO3.0をサポートします</li></th>
        </tr>
        <tr>
            <th>USB 2.0 ホスト</th>
            <th>2</th>
            <th colspan="2"><li>デュアルレーン USB2 をサポートします。0 ホスト</li></th>
        </tr>
        <tr>
            <th>SATA</th>
            <th>≤3</th>
            <th><li> 3 SATA3.0 コントローラー、PIPE PHY0/1/2 を介して PCIe2.0 および USB_HOST2 コントローラーと多重化</li><li> eSATA、最大6Gbps データレートをサポート</li></th>
            <th rowspan="3"><li>コンボPIPE PHY0サポート：SATA/PCIe2.1</li><li>コンボパイプ PHY1 サポート：SATA/PCIe2.1</li><li>コンボパイプ PHY2 サポート：SATA/PCIe2.1/USB3.1 Gen1</li></th>
        </tr>
        <tr>
            <th>USB3.1 Gen1</th>
            <th>≤3</th>
            <th><li>USB3.1 Gen1 データレートは最大5Gbps</li><li>デュアルレーン USB3.1 OTG、DP TX (USB3OTG_0 および USB3OTG_1) と多重化、USB3OTG_0 および USB3OTG_1 はUSB Type-C および DP Alt をサポート</li><li>シングルレーン USB3.1 PIPE PHY2 と多重化されたホスト (USB3OTG_2)</li></th>
        </tr>
        <tr>
            <th>PCIe2.1</th>
            <th>≤3</th>
            <th><li>各 PCIe2.1 インターフェイスは、1 レーン、最大5Gbps データ レートをサポートします</li></th>
        </tr>
        <tr>
            <th>PCIe3.0</th>
            <th>≤4</th>
            <th colspan="2" ><li>RCとEPをサポート</li><li> レーンごとに最大8Gbpsのデータレートをサポート</li><li>4 組み合わせモードをサポート: 1 x4 レーン、2 x2 レーン、4 x1 レーン、1 x2 レーン + 2 x1 レーン</li></th>
        </tr>
        <tr>
            <th>SPI</th>
            <th>≤5</th>
            <th colspan="2"><li>SoC には最大 5 SPI のコントローラーが搭載されています。 SPI2 はオンボード電源管理用に予約されています。他のコントローラーには、適切なピンの多重化とキャリアボード接続が必要です。</li><li>各コントローラーは 2 つのチップセレクト出力をサポートします</li><li>シリアルマスター、シリアルスレーブモードをサポート、ソフトウェアで設定可能</li></th>
        </tr>
        <tr>
            <th>I2C</th>
            <th>≤9</th>
            <th colspan="2"><li>SoC には最大 9 I2C のコントローラーが搭載されています。 I2C0 と I2C1 はオンボード電源管理用に予約されています。他のコントローラーには、適切なピンの多重化とキャリアボード接続が必要です。</li><li>7ビットおよび10ビットのアドレスモードをサポート</li><li>標準モードのデータ速度は最大 100k ビット/秒、高速モードでは最大 400k ビット/秒</li></th>
        </tr>
        <tr>
            <th>UART</th>
            <th>≤10</th>
            <th colspan="2"><li>2 64 ビット FIFO を内蔵し、TX と RX に個別に使用可能</li><li>5 ビット、6 ビット、7 ビット、8 ビットのシリアルデータ送受信、最大4Mbps のボーレートをサポート</li><li>10 UARTs 自動フロー制御モードをサポート</li></th>
        </tr>
        <tr>
            <th>CAN</th>
            <th>≤3</th>
            <th colspan="2"><li>3 CAN 2.0B チャンネルをサポート</li><li>CAN 標準および拡張フレームの送受信をサポート</li></th>
        </tr>
        <tr>
            <th rowspan="3">その他のインターフェース</th>
            <th>GPIO</th>
            <th>GPIOs</th>
            <th colspan="2"><li>GPIO 電圧は I/O パワードメインによって異なります。 VCCIO1 と VCCIO3 は、このデザインでは 1.8V を使用します。すべての GPIOs が 3.3V であると想定しないでください。キャリアボードのロジック電圧を各ピンドメインに合わせ、必要に応じてレベルシフトを使用します。</li><li>すべての GPIOs は割り込みの生成に使用できます</li><li>レベルトリガー割り込みとエッジトリガー割り込みをサポート</li><li>設定可能なプルアップ方向をサポート (弱いプルアップと弱いプルダウン)</li></th>
        </tr>
        <tr>
            <th>ADC</th>
            <th>≤7</th>
            <th colspan="2"><li>7 12 ビット シングルエンド入力 SAR-ADC をサポート、サンプリング レートは最大 1MS/s</li><li>SARADC_IN0 はブートモードの選択に使用されます。 SARADC_IN1 には KEY/RECOVERY というラベルが付いています。外部回路を設計する際には、ブート/リカバリ機能を保持してください。</li></th>
        </tr>
        <tr>
            <th>PWM</th>
            <th>≤16</th>
            <th colspan="2"><li>最大 16 のオンチップ PWM、キャプチャ モードをサポート</li><li>PWM3、PWM7、PWM11、PWM15 は IR アプリケーション用に最適化されています</li></th>
        </tr>
    </tbody>
</table>
</details>

:::info
情報   

表内のインターフェイス数量は、ハードウェア設計または CPU の理論上の最大値です。 

ほとんどの機能ピンには多重化された関係があります。簡単な設定については、を参照してください。 **[ピン機能表](#lm7-hardware-resources)** LM7の場合。

:::

### バス車内予約 {#onboard-bus-reservations}

キャリアボードを設計する場合、次の RK3588 バスを LM7 モジュールのオンボード電源管理回路用に予約します。

| バス | 機内での使用 |
| --- | --- |
| I2C0 (M2) | CPU ビッグコア電力レギュレーター (RK860-2 / RK860-3) を制御します。 |
| I2C1 (M2) | NPU 電力レギュレータ (RK860-2) を制御します。 |
| SPI2 (M2) | PMIC_SPI 信号を介して RK806-1 PMIC に接続します。 |

これらのバスはモジュール操作用に予約されています。コントローラやキャリアボード周辺機器のピン多重化を再割り当てしないでください。別のマルチプレクサ グループ (M0/M1/M2 など) を選択しても、独立したコントローラは作成されません。

他のUART、SPI、I2C インターフェイスは、LM7 LGA ピン定義、キャリアボード接続、およびソフトウェア構成に従って選択する必要があります。オンボードで予約されていないコントローラは、すべてのマルチプレクサ グループで自動的に使用できるわけではなく、多重化インターフェイスは必ずしも同時に動作するとは限りません。 UARTs は、ブートローダーまたは Linux デバッグ コンソールとして割り当てることもできます。

**ドキュメントのメモ:** 上記の情報は、ArmSoM-LM7 V1.1 コアモジュールの回路図 (2023-12-26) と照合されています。`ArmSoM-LM7_1V1_20231226 sch.pdf`）。これは内部コア モジュールの回路図であり、W3 キャリアボードの回路図ではありません。これは一般公開されておらず、公開 Web サイトや Google ドライブのダウンロードにも含まれていません。特定のピン割り当てまたはキャリアボード設計に関する質問については、お問い合わせください。 [ArmSoM テクニカルサポート](mailto:fae@armsom.org).

### 開発キット (W3)  {#development-kit-w3}

[ArmSoM-LM7 開発キット (ArmSoM-W3)](./armsom-w3)

### ハードウェアインターフェース(W3) {#hardware-interface-w3}
<details>
    <summary>
        ハードウェアインターフェース(W3)
    </summary>
    <img
  src="/img/lm/armsom-lm7-development-kit.jpg"
  alt="W3 Hardware Interface"
  className="session-details-live-video"/>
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
            <h2>W3カーネル</h2>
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
            <h2>W3ブート</h2>
            <p>ArmSoM/u-boot</p>
        </div>
    </div>
</a>

<a href="https://github.com/torvalds/linux/blob/master/arch/arm64/boot/dts/rockchip/rk3588-armsom-lm7.dtsi" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>LM7 メインライン Linux</h2>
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

### 公式画像   {#official-images}

ArmSoM は、次の公式システム イメージを提供します。共有ドライブ内の一致する製品フォルダーとイメージ バージョンを選択します。

以下のシステムは、ArmSoM によって正式にテストおよび検証されています。  

ダウンロードリンク:
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Googleドライブのリンク</span>
</a>

| ロゴ  | 説明  | ダウンロード|
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 LM7 (W3):** <br/>Debian 12 (本の虫) システム イメージ。共有ドライブ内の一致する製品フォルダーを開きます。利用可能なバージョンとデスクトップのバージョンがそこにリストされています。 | [Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LM7 の LTS (W3):** <br/>Ubuntu 22.04 LTS (Jammy Jellyfish) システムのイメージ。共有ドライブの製品フォルダーにある一致するイメージを選択します。 | [Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **LM7 の Android12 :** <br/>Android は、Linux カーネルに基づくオープンソース オペレーティング システムで、主にモバイル デバイス、タブレット、スマートウォッチなどのスマート デバイスに使用されます。 |[Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |

#### リリース情報 {#release-information}

ArmSoM-W3 の最初の公式リリース発表はここでご覧ください:  [ArmSoM-W3 システムリリースのお知らせ](http://forum.armsom.org/t/231115-system-release-notice-for-armsom-w3/139)

### サードパーティシステム   {#third-party-systems}

| ロゴ  | 説明  | ダウンロード|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian W3 :** <br/>  Armbian は、さまざまなシングルボード コンピューター用の可変ユーザー空間構成で、動作するカーネルを備えたすぐに使用できるイメージを作成できるコンピューティング ビルド フレームワークです。サポートされている一部のボードに対してさまざまな事前ビルド イメージが提供されます。これらは通常、Debian または Ubuntu のフレーバーが付いています。 | [アルビアンイメージ](https://armbian.com/boards/armsom-w3) |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **W3 用の ubuntu-rockchip :** <br/> このプロジェクトは、Rockchip RK3588 デバイスにデフォルトの Ubuntu エクスペリエンスを提供することを目的としています。使い慣れた環境用の Ubuntu サーバーまたはデスクトップ イメージを今すぐ始めてください。 | [ubuntu-ロックチップ](https://github.com/Joshua-Riek/ubuntu-rockchip/releases) |


### LM7 ハードウェア リソース  {#lm7-hardware-resources}

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>LM7 ハードウェア リソース</span>
</a>

<br/>

<div class="cards">
    <a href="https://docs.google.com/spreadsheets/d/1hcwwZbGElfGMAEaGHhuznplZgvGaaYRy/edit?usp=drive_link&ouid=116290908759287485424&rtpof=true&sd=true" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>LM7 ピン機能表</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>LM7 パッケージ</h2>
        </div>
    </div>
</a>
</div>
<br/>

#### 開発キット (W3) リソース {#development-kit-w3-resources}

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📦</i>
            </div>
            <div class="content">
                <h2>回路図</h2>
                <p>ソースファイル(orcad)</p>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>基板パッド</h2>
            <p>PCB ソース ファイル (PADS) </p>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>2D</h2>
            <p>2D CAD ファイル </p>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>SMD</h2>
            <p>コンポーネント W3の位置基準</p>
        </div>
    </div>
</a>
</div>

### 注記   {#note}

:::tip

8K ディスプレイに LM7 を使用することはお勧めできません。HDMI 出力 8K には、コアボード + ベースボード設計アプローチでは基本的に達成できない非常に高いレイアウト配線要件が課されるためです。  

設計の参考となるヒントをいくつか紹介します。

1. 一体型基板設計を採用する必要があります。HDMI 信号経路全体にわたって層の変更がないことに注意してください。  

2. インピーダンス制御、配線長のマッチングなどについては、ハードウェア リファレンス デザイン ガイドラインに厳密に従ってください。  

3. HDMI コネクタは、HDMI 2.1 プロトコル、8K 互換をサポートする必要があります。

:::

<span id="doc-section-5" className="armsom-section-anchor" />

## 製品証明書 {#product-certificate}

### CE / FCC / RoHS {#ce--fcc--rohs}

![armsom-lm7-ce-fc-rohs](/img/lm/armsom-lm7-ce-fc-rohs.webp)

<div className="armsom-image-caption">armsom-lm7-ce-fc-rohs</div>



## 供給明細書 {#supply-statement}

ArmSoM～LM7 は少なくとも2035 1 月まで生産されます。

## サンプルを購入する  {#purchase-samples}
ArmSoMオンラインショップ: [https://www.armsom.org/product-page/lm7-development-kit](https://www.armsom.org/product-page/lm7-development-kit)
 
ArmSoM Aliexpressオンラインショップ: [https://www.aliexpress.com/item/3256805435700769.html](https://www.aliexpress.com/item/3256805435700769.html) 

ArmSoM淘宝網ショップ: [https://item.taobao.com/item.htm?id=714003739668](https://item.taobao.com/item.htm?id=714003739668)

OEM&ODM、お問い合わせください: sales@armsom.org

## 他の人は W3 について何と言っていますか? {#what-do-others-say-about-the-w3-}

- [SBC比較](https://sbc.compare/69-armsom-w3-8gb): sbc.compare での W3 ベンチマーク比較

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
