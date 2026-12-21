---
title: "ArmSoM CM7S | RK3588S コンピューティングモジュールのドキュメント"
description: "ArmSoM CM7S は、8 コア CPU、最大 6 TOPS NPU パフォーマンス、メモリ オプション、高密度キャリアボード インターフェイスを備えた組み込み AI およびマルチメディア システム用の RK3588S コンピューティング モジュールです。"
keywords: [ArmSoM CM7S, RK3588S compute module, system on module, embedded AI, carrier board]
sidebar_label: "CM7s"
sidebar_position: 5
slug: /armsom-cm7s
image: /img/cm/armsom-cm7s.jpg
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 5
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="armsom-cm7s-product-introduction" className="armsom-section-anchor" />

<ProductIntro model="cm7s" title="ArmSoM-CM7s 製品紹介" />

ArmSoM-CM7s と ArmSoM-CM7s-IO を 5 分で理解しましょう

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## CM7s はじめに {#cm7s-introduction}

**ArmSoM-CM7s コアボード: コンパクトなサイズ、強力なパフォーマンス、特に深い組み込みシナリオ向けに構築されています。**
このボードには、Rockchip RK3588S 8 コア 64 ビットのフラッグシップ プロセッサ (4×Cortex-A76 @ 2.4GHz + 4×Cortex-A55 @ 1.8GHz) が搭載されており、高度なプロセッサに基づいて構築されています。 8nm プロセスにより、優れたコンピューティング能力と優れたエネルギー効率を実現します。 ARM Mali-G610 高性能 GPU を搭載しており、OpenGL ES 3.2、OpenCL 2.2、および Vulkan 1.2 グラフィックス API と完全に互換性があります。また、強力な 6 TOPS NPU を備えており、INT4/INT8/INT16 混合精度コンピューティングをサポートし、エッジ AI 推論を簡単に処理します。

このモジュールは、さまざまなバスおよび拡張インターフェイスを提供し、さまざまな容量の eMMC フラッシュ メモリをサポートし、産業用 IoT、エッジ コンピューティング、およびスマート デバイスで広く使用できます。

![ArmSoM-CM7s](/img/cm/armsom-cm7s.jpg)

<div className="armsom-image-caption">ArmSoM-CM7s</div>


:::tip
 Rockchip RK3588s
ArmSoM は、強力なエコシステムとさまざまな拡張アクセサリを利用して、ユーザーがアイデアからプロトタイプ、量産に簡単に移行できるように支援し、メーカー、夢想家、愛好家にとって理想的なクリエイティブ プラットフォームとなっています。

:::

:::tip

armom-cm7s v1.1 CN2 ピン 2 と 4 が機能しません。次の v1.2 バージョンで修正される予定です

:::

### 主要パラメータ {#key-parameters}

* **SOC**：Rockchip RK3588S (8nm LP process)
* **CPU**：8-core 64-bit（4×Cortex-A76@2.4GHz + 4×Cortex-A55@1.8GHz）
* **GPU**：ARM Mali-G610 3D GPU、OpenGL ES3をサポート。2 / OpenCL 2.2 / Vulkan 1.2
* **NPU**：6 TOPS の計算能力、INT4/INT8/INT16 の混合演算をサポート
* **RAM**：4GB/8GB/16GB/32GB LPDDR4/LPDDR4xに対応
* **eMMC**：32/64/128/256GB eMMC
* **インターフェース**：オンボード3×100 ピンコネクタ (DF40C-100DP-04V)、Type-C/DP1 などの多重化バスと制御ピンをサポートします。4、HDMI 2.1/eDP1.3、MIPI DPHY/CSI、USB 3.0/2.0、SATA III/PCIe 2.1 ×1、 SDIO 3.0/RGMII、SDMMC、および I2C/I2S/UART/SPI/CAN/PWM/GPIO。
- **モジュール入力電圧**: 推奨 4.0V、上限 5.5V（超過禁止）
* **サイズ**：55 x 40 x 1.6 mm
* **動作温度**：0℃ ~ 80 ℃
- **ピーク入力電流**: 3A
* **出力**：DC3.3 V以下600 mA and DC 1.8 V max. 600 mA
* **プリント基板サイズ**：55 x 40 x 1.6 mm (L x W x H)

### モジュールの電源設計 {#module-power-supply}

| 項目 | 説明 |
| --- | --- |
| 推奨電源電圧 | 4.0V DC |
| 入力電圧の上限 | 5.5V。超えてはならない上限であり、推奨動作電圧ではありません |
| ピーク入力電流 | モジュール入力側で 3A（キャリアボードと周辺機器を除く） |

**モジュールに 5V を直接供給できますか？**

標準の電源設計には、5V ではなく安定化した 4.0V を推奨します。PMIC の入力は 5.5V を超えてはなりません。DC-DC 出力の誤差、起動時のオーバーシュート、負荷変動による過渡的な過電圧で上限を超えると、PMIC が損傷するおそれがあります。公称電圧だけで判断せず、電圧の余裕を確保してください。

電源はモジュールのピーク入力電流 3A に対応し、キャリアボード、周辺機器、負荷変動に対する余裕も別途確保してください。モジュール入力端で電圧、リップル、起動時および負荷切り替え時のオーバーシュートを確認してください。この値はモジュール入力専用です。キャリアの DC 端子、USB、周辺機器にはそれぞれの仕様を適用し、12V などのキャリア入力をモジュールの電源ピンに直接接続しないでください。


### Module interfaces and multiplexed functions {#module-interfaces}

CM7s は、カスタム キャリア設計用のボードツーボード コネクタを介して、ディスプレイ、カメラ、USB、ストレージ拡張信号を公開します。以下の表は、モジュールの信号機能を示しています。物理コネクタの数と利用可能な機能は、キャリアのハードウェアとソフトウェアの構成によって異なります。

| インターフェースカテゴリ | カウントと機能 | 注意事項 |
| --- | --- | --- |
| Type-C / DisplayPort | 1 USB 3.0 / DP 1.4 信号グループ | 回路図には、4 レーン DP、Type-C USB、およびUSB + 2 レーン DP モードの組み合わせがリストされています。利用できるかどうかはキャリアボードとソフトウェアによって異なります。 |
| HDMI / eDP | 1× HDMI 2.1 または eDP 1.3 | 2 つの独立したポートではなく、多重化された代替手段。 |
| USB | Type-C USB 3.0 チャネル + 1 オプションの多重化 USB 3.0 チャネル; 3× USB 2.0 | Type-C チャネルは、以下の高速拡張グループ 2 とは別です。 USB 2.0 は、1× OTG + 2× ホストで構成されます。多重化された機能またはハブのダウンストリーム ポートを二重にカウントしないでください。 |
| SDMMC | 1× SDMMC | キャリア上のストレージ拡張用。 |
| SDIO / RGMII | SDIO 3.0 または RGMII | 2 つの独立したインターフェイスではなく、キャリアの設計によって選択された多重化された代替手段。 |
| MIPI D-PHY TX | 1× 4-レーン + 1× 2-レーン | ディスプレイ拡張のための 2 つの送信インターフェイス。 |
| MIPI D-PHY RX | 2× 2-レーン | カメラ拡張用の 2 つの受信インターフェイス。 |
| MIPI CSI RX | 1× 4 レーンまたは 2× 2 レーン | カメラの配線と構成に応じて選択される代替レーン構成。 |
| 高速拡張グループ1 | 1× SATA III または PCIe 2.1 ×1 | この信号グループの機能を 1 つ選択します。 |
| 高速拡張グループ2 | 1× SATA III、PCIe 2.1 ×1 または USB 3.0 | この信号グループの関数を 1 つ選択します。 3 つの代替ポートは同時に使用できません。 |

:::note
 キャリア設計とインターフェース多重化
「または」は信号グループ内の代替機能を示します。これらの代替ポートを同時に使用可能なポートとして追加しないでください。 Type-C / DP チャネルは、回路図内の USB + DP レーン構成の組み合わせもサポートしているため、必ずしも相互排他的な選択肢ではありません。 Type-C はコネクタのフォームファクターを記述します。 DP および USB 機能には、対応するキャリア回路が必要です。該当するハードウェア リビジョンの回路図、ピン定義、デバイス ツリー構成と照らし合わせて、ピンの割り当て、レーン マッピング、および同時使用の組み合わせを確認します。

:::

<span id="doc-section-2" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## CM7s ハードウェア情報 {#cm7s-hardware-info}

### ハードウェアインターフェース {#hardware-interface}

![ArmSoM-CM7s-front & back](/img/cm/cm7s-interface.jpg)

<div className="armsom-image-caption">ArmSoM-CM7s-前 &amp; 後</div>


:::tip
- 基板対基板コネクタとして設計

:::

### ArmSoM CM7s vs Raspberry Pi CM5 {#armsom-cm7s-vs-raspberry-pi-cm5}
以下は、ArmSoM CM7s と Raspberry Pi CM5 の仕様の比較表です。

| 仕様                | ArmSoM CM7s                             | ラズベリーパイ CM5               |
|------------------------------|-----------------------------------------|--------------------------------|
| **プロセッサー**                | **RK3588S SoC**                         | ブロードコム BCM2712               |
| **CPU アーキテクチャ**         | **クアッドコア ARM Cortex-A76 およびクアッドコア Cortex-A55** | Quad-core ARM Cortex-A76   |
| **GPU**                      | **ARM マリ-G610 MP4**                   | VideoCore VII                  |
| **NPU**                      | **6 TOPS の計算能力**              | 内蔵NPUなし                |
| **記憶**                   | **32GB LPDDR4X までサポート**          | 2GB, 4GB, 8GB, 16GB LPDDR4      |
| **ストレージ**                  | eMMC ストレージ (オプションの容量)        | eMMC ストレージ (オプションの容量) |
| **表示出力**           | HDMI 2.1 / eDP 1.3; USB 3.0 / DP 1.4 チャンネル (USB + DP モードの組み合わせを含む) | 2x HDMI 2.0                    |
| **ビデオ解像度**         | **8K@60fpsをサポートします**                   | 4K@60fpsをサポートします              |
| **ネットワークインターフェース**        | GMAC 信号が暴露される。 CM7s-IO の RJ45 | 1x ギガビット イーサネット ポート       |
| **USB ポート**                | Type-C USB 3.0 + オプションの多重化 USB 3.0; 3× USB 2.0 | 2xUSB3.0，1xUSB2.0             |
| **GPIO**                     | GPIO は基板間コネクタを通じて露出されます。 CM7s-IO の 40-ピンヘッダー | 40 ピン GPIO                    |
| **拡張性**            | 1× SATA III / PCIe 2.1 ×1; 1× SATA III / PCIe 2.1 ×1 / USB 3.0 (各グループ内で多重化) | 1x PCIe 2.0                    |
| **カメラインターフェース**         | 2× 2 レーン D-PHY RX; CSI RX: 1× 4 レーンまたは 2× 2 レーン | 2x 4 チャンネル MIPI CSI     |
| **ディスプレイインターフェース**        | MIPI D-PHY TX：1× 4-レーン + 1× 2-レーン | 2x 4 チャンネル MIPI DSI     |
| **電源入力**              | 推奨 4.0V、上限 5.5V（超過禁止） | 5V                          |
| **寸法**               | 55mm x 40mm                               | 55mm x 40mm                    |
| **オペレーティング システムのサポート** | Debian、Android、Ubuntu、Armbian など    | Raspberry Pi OS、Ubuntu など  |
| **主な使用例**        | ハイエンド タブレット、エッジ コンピューティング、AI、クラウド コンピューティング、AR/VR、スマート セキュリティ、スマート ホームなど  | 組込みシステム、産業制御、AI/機械学習、デジタルサイネージ、IoT、エッジコンピューティング       |

### 製品ブロック図 {#product-block-diagram}

![ArmSoM-CM7s-product](/img/cm/cm7s-product.png)

<div className="armsom-image-caption">ArmSoM-CM7s-製品</div>


### ハードウェア仕様 {#hardware-specs}
<table>
    <thead>
        <tr>
            <th>カテゴリ</th>
            <th>機能</th>
      </tr>
    </thead>
    <tbody align="left">
    <tr>
            <th>SOC</th>
            <th><li>ロックチップ RK3588S</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3588S クアッドコア Cortex-A76 @ 2.4GHz およびクアッドコア Cortex-A55 @ 1.8GHz、8nm プロセス</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>ARM Mali-G610 MP4 GPU</li><li>ARM Mali-G610 MP4 クアッドコア GPU、OpenGL ES 1.1/2.0/3.2、OpenCL 2.2、Vulkan 1.1/1.2 をサポートし、450 GFLOPS の計算能力を備えています。</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS@INT8</li><li>INT4、INT8、INT16、FP16 の混合演算をサポート</li><li>TensorFlow、PyTorch、Caffe などの深層学習フレームワークをサポートします。</li></th>
        </tr>
         <tr>
            <th>VPU/コーデック</th>
            <th><li>ハードウェアデコード: 8K@60fps (H.265/VP9/AVS2)、8K@30fps (H.264)、4K@60fps (AV1) をサポートします。</li><li>ハードウェア エンコード: 8K@30fps (H.265/H.264)、エンコードとデコードを同時に実行。</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>統合された48MP ISP、HDR および3DNR をサポート</li></th>
        </tr>
        <tr >
            <th>RAM</th>
            <th><li>4GB/8GB/16GB/32GB LPDDR4/LPDDR4xをサポート</li></th>
        </tr>
        <tr >
            <th>フラッシュ</th>
            <th><li>32GB/64GB/128GB/256GB eMMC</li><li>SDMMC 信号が暴露される。 microSDソケットはキャリア上にあります</li><li>PCIe 2.1 ×1 信号が露出。 CM7s-IO は M.2 Key M ソケット (PCIe 2.1 ×1) を提供します</li></th>
        </tr>
        <tr>
            <th>ディスプレイ</th>
            <th><li>1× HDMI 2.1 または eDP 1.3; HDMI は 8K@60Hz または 4K@120Hz をサポートします</li><li>1 USB 3.0 / DP 1.4 信号グループ (USB + DP モードの組み合わせを含む)。 DP は 8K@30Hz までサポートします</li><li>MIPI D-PHY TX: 1× 4 レーン + 1 × 2 レーン。 MIPI DSI は4K@60Hz までサポートします</li></th>
        </tr>
        <tr>
            <th>カメラ</th>
            <th><li>MIPI D-PHY RX: 2× 2 レーン</li><li>MIPI CSI RX: 1× 4 レーンまたは 2× 2 レーン</li><li>レーンあたり最大 2.5Gbps;利用可能な組み合わせはキャリアの配線とソフトウェア構成によって異なります</li></th>
        </tr>
        <tr>
            <th>ネットワーク</th>
            <th>
              <li>1x GMAC、RGMII/RMII インターフェース出力を提供</li><li>SDIO 3.0 または RGMII: キャリア設計に従って選択された多重化信号</li>
            </th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>グループ 1: 1 × SATA III または PCIe 2.1 ×1</li><li>グループ 2: 1 × SATA III、PCIe 2.1 ×1 または USB 3.0</li><li>各多重化グループ内で 1 つの機能を選択します</li></th>
        </tr>
         <tr>
            <th>USB</th>
            <th><li>Type-C USB 3.0 チャンネル; 1 追加のオプションの多重化 USB 3.0 チャネル。 3× USB 2.0</li><li>オプションのUSB 3.0 チャネルは、高速拡張グループ 2 を PCIe / SATA と共有します。 Type-Cチャンネルは独立しています</li><li>Type-C / DP の機能はキャリアの設計に依存します</li></th>
        </tr>
        <tr>
            <th>オーディオ</th>
            <th><li>SPDIF_Tx x2</li><li>I2S x4</li><li>PDM x2</li></th>
        </tr>
         <tr>
            <th rowspan="3">その他</th>
            <th ><li>UART デバッグ x1</li><li>ファン制御および RTC 関連の信号が露出します。 CM7s-IO のファンコネクタ、RTC IC、バッテリーコネクタ</li></th>
        </tr>
    </tbody>
</table>

### RK3588S ブロック図 {#rk3588s-block-diagram}
<details>
    <summary>
        RK3588S ブロック図
    </summary>
    <img
  src="/img/sige/rk3588s.png"
  alt="rk3588S block diagram"
  className="session-details-live-video"/>
</details>

### ピンの定義 {#pin-definition}

![ArmSoM-cm7s-pinlist](/img/cm/cm7s-pinlist.png)

<div className="armsom-image-caption">ArmSoM-cm7s-pinlist</div>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>ArmSoM-CM7s_Pinout</span>
</a>
<br/>

### hardware documentation {#hardware-documentation}

CM7s および CM7s-IO 回路図、DXF ファイル、その他のハードウェア資料を入手します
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
                <h2>CM7s / CM7s-IO SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>CM7s / CM7s-IO 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>CM7s / CM7s-IO SMD</h2>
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

<span id="doc-section-3" className="armsom-section-anchor" />

## CM7s-IO の紹介 {#cm7s-io-introduction}
CM7s-IO は、ArmSoM CM7s 用の IO ボードで、寸法は 100x79x41 mm です。これは、ArmSoM CM7s プラットフォームの機能を迅速に評価し、周辺機器ドライバーをデバッグし、システム プロトタイプを開発するのに最適です。また、産業用ゲートウェイ、エッジ AI 推論端末、マルチメディア インタラクティブ デバイスなどの製品のリファレンス ハードウェア設計としても機能し、ユーザーがプロトタイピングから大規模展開にスムーズに移行できるように支援します。

<span id="doc-section-4" className="armsom-section-anchor" />

## CM7s-IO ハードウェア情報 {#cm7s-io-hardware-info}

### ハードウェア仕様 {#hardware-specs-1}

CM7s-IO ボードは、システムおよび組み込みボードの開発を支援することを目的として、CM7s コンピューティング モジュール用に特別に設計された拡張ボードです。

- 1x HDMI 出力、1x Type-C (DP) 出力
- 4× USB 3.0 Type-A (RTS5411S USB ハブによって拡張され、そのアップストリーム リンクを共有)
- ギガビットイーサネットRJ45をサポート
- USB Type-C 経由のファームウェアのフラッシュとデバイス モード
- GPIO: 40-ピンヘッダー
- 電源コネクタ: 12V 電源入力用 DC バレル ジャック
- 拡張: M.2 (M キー、PCIe 2.1 ×1)、microSD
- MIPI DSI: 1x 4 レーン MIPI DSI、最大 4K@60fps (x4) をサポート
- MIPI CSI0: 1x 4-レーン MIPI CSI、レーンごとに最大 2.5Gbps
- MIPI CSI1: 1x 2 レーン MIPI CSI、レーンごとに最大 2.5Gbps
- その他: HPOUT、FAN、VRTC
- 寸法: 100 x 79 x 1.6 mm (3.94 × 3.11 × 0.06 インチ)
- 重量: 60g

### ハードウェアインターフェース {#hardware-interface-1}

![ArmSoM-CM7s-IO](/img/cm/cm7s-io-layout.png)

<div className="armsom-image-caption">ArmSoM-CM7s-IO</div>


:::tip

CM7s-IO ボードは 12V DC 電源を使用します。

:::
### ピンの定義 {#pin-definition-1}

<details id="board-40pin">
    <summary>
       40-PINソケット
    </summary>


![ArmSoM CM7S 40Pin](/img/board-pinouts/cm7s-40pin.svg)

[フルサイズのピン配置を開く](/img/board-pinouts/cm7s-40pin.svg)

CM7S-IO V1.0 回路図と照らし合わせてチェック。図中の番号は物理的なピンです。 NC は接続されていないことを意味します。 DNP は人口がいないことを意味します。代替機能には、一致するシステム構成が必要です。従来の GPIO 番号は Linux gpiochip ライン オフセットではありません。

<div className='gpio_style'>

| GPIO 番号 (レガシー) | 機能 | 物理ピン | 物理ピン | 機能 | GPIO 番号 (レガシー) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| — | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V | — |
| 63 | GPIO1_D7 / PWM15_IR_M3 / UART1_CTSN_M1 / I2C8_SDA_M2 | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V | — |
| 62 | GPIO1_D6 / PWM14_M2 / UART1_RTSN_M1 / I2C8_SCL_M2 | <div className='green'>5</div> | <div className='black'>6</div> | GND | — |
| 39 | GPIO1_A7 / PWM3_IR_M3 / SPI2_CS0_M0 / PDM1_SDI0_M1 | <div className='green'>7</div> | <div className='green'>8</div> | UART2_TX_M0 / GPIO0_B5 / I2S1_MCLK_M1 / I2C1_SCL_M0 | 13 |
| — | GND | <div className='black'>9</div> | <div className='green'>10</div> | UART2_RX_M0 / GPIO0_B6 / I2S1_SCLK_M1 / I2C1_SDA_M0 | 14 |
| 130 | GPIO4_A2 / I2S1_LRCK_M0 / SPI0_CLK_M1 | <div className='green'>11</div> | <div className='green'>12</div> | GPIO3_B2 / UART2_RX_M2 / I2S2_SDI_M1 / PWM3_IR_M1 | 106 |
| 131 | GPIO4_A3 / UART0_TX_M2 | <div className='green'>13</div> | <div className='black'>14</div> | GND | — |
| 18 | GPIO0_C2 | <div className='green'>15</div> | <div className='green'>16</div> | GPIO1_A0 / UART6_RX_M1 / SPI4_MISO_M2 / I2C2_SDA_M4 | 32 |
| — | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | GPIO1_A1 / UART6_TX_M1 / SPI4_MOSI_M2 / I2C2_SCL_M4 | 33 |
| 42 | GPIO1_B2 / UART4_RX_M2 / SPI0_MOSI_M2 / PDM1_SDI3_M1 | <div className='green'>19</div> | <div className='black'>20</div> | GND | — |
| 41 | GPIO1_B1 / SPI0_MISO_M2 / PDM1_SDI2_M1 | <div className='green'>21</div> | <div className='green'>22</div> | GPIO1_B0 / SPI2_CS1_M0 / PDM1_SDI1_M1 | 40 |
| 43 | GPIO1_B3 / UART4_TX_M2 / SPI0_CLK_M2 / PDM1_CLK1_M1 | <div className='green'>23</div> | <div className='green'>24</div> | GPIO1_B4 / UART7_RX_M2 / SPI0_CS0_M2 / PDM1_CLK0_M1 | 44 |
| — | GND | <div className='black'>25</div> | <div className='green'>26</div> | GPIO1_B5 / UART7_TX_M2 / SPI0_CS1_M2 | 45 |
| 57 | GPIO1_D1 / SPI1_MOSI_M2 / UART6_RX_M2 / I2C7_SDA_M0 / PDM0_SDI1_M0 / I2S0_SDO2 / I2S0_SDI3 | <div className='green'>27</div> | <div className='green'>28</div> | GPIO1_D0 / SPI1_MISO_M2 / UART6_TX_M2 / I2C7_SCL_M0 / I2S0_SDO1 | 56 |
| 58 | GPIO1_D2 / SPI1_CLK_M2 / UART4_TX_M0 / PWM0_M1 / I2C1_SCL_M4 / PDM0_SDI2_M0 / I2S0_SDO3 / I2S0_SDI2 | <div className='green'>29</div> | <div className='black'>30</div> | GND | — |
| 59 | GPIO1_D3 / SPI1_CS0_M2 / UART4_RX_M0 / PWM1_M1 / I2C1_SDA_M4 / PDM0_SDI3_M0 / I2S0_SDI1 | <div className='green'>31</div> | <div className='green'>32</div> | GPIO4_B2 / CAN1_RX_M1 / PWM14_M1 / I2S1_SDO1_M0 / UART8_RTSN_M0 / SPI0_CS0_M1 / I2C7_SCL_M3 | 138 |
| 139 | GPIO4_B3 / CAN1_TX_M1 / PWM15_IR_M1 / I2S1_SDO2_M0 / UART8_CTSN_M0 / I2C7_SDA_M3 | <div className='green'>33</div> | <div className='black'>34</div> | GND | — |
| 52 | GPIO1_C4 / SPI4_CS1_M0 / PWM11_IR_M2 / I2C2_SDA_M3 / PDM0_CLK1_M0 | <div className='green'>35</div> | <div className='green'>36</div> | GPIO1_D5 / SPI1_CS1_M2 / PDM0_SDI0_M0 | 61 |
| 54 | GPIO1_C6 / PWM15_IR_M2 / I2C4_SDA_M4 / PDM0_CLK0_M0 | <div className='green'>37</div> | <div className='green'>38</div> | GPIO0_C4 / I2C4_SDA_M2 / PDM0_CLK1_M1 / UART0_RX_M0 / PWM2_M0 | 20 |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | GPIO0_C5 / I2S1_SDI0_M1 / I2C4_SCL_M2 / PWM4_M0 / UART0_TX_M0 | 21 |

</div>
</details>

<details>
    <summary>
        FAN
    </summary>
0.8mmコネクタ(CN5)

|ピン |割り当て |   説明 |
 :--------: | :---------: | :--------: | 
|1    | VCC5V0_DEVICE_S0 | 5V 出力 |
|2    | GND | GND | 
|3    | スイッチドリターン | Q45 コレクタに接続され、Q45/Q46 を介して FAN_PWM6_M0 によって制御されます。直接のロジックレベル PWM ピンではありません |
</details>

<details>
    <summary>
        HPOUT
    </summary>
0.8mmコネクタ(CN4)

|ピン        | 割り当て  | 説明|
|:--------: | :---------: | :--------:  | 
|1          | AOR         | 右チャンネル      |
|2          | AOL         | 左チャンネル      |
|3          | GND         | GND      |
</details>

<details>
    <summary>
        VRTC
    </summary>

0.8mmコネクタ(J27)

|ピン        | 割り当て  | 説明|
 :--------: | :---------: | :--------: | 
|1          | +         | 正極  |
|2          | -         | 負極  |
</details>

<span id="doc-section-5" className="armsom-section-anchor" />

## はじめに {#getting-started}

<a href="#product-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>CM7s-IO ユーザーマニュアル</h2>
            <p>CM7s キットの使用を開始する方法</p>
        </div>
    </div>
</a>

<span id="doc-section-6" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## 開発資料 {#development-materials}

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
            <h2>CM7s カーネル</h2>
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
            <h2>CM7s uboot</h2>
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

### クラウドドライブリンク {#cloud-drive-link}
ソフトウェア情報とハードウェア情報を含む Google ドライブのリンク:
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Googleドライブのリンク</span>
</a>

### 公式ミラー {#official-mirror}

ArmSoM は、次の公式システム イメージを提供します。共有ドライブ内の一致する製品フォルダーとイメージ バージョンを選択します。 [システム イメージをフラッシュするにはどうすればよいですか?](/getting-start/flash-img)📤📤

以下のシステムは、ArmSoM によって正式にテストおよび検証されています。

| ロゴ | 説明 | ダウンロード |
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 CM7s-IO:** <br/>Debian 12 (本の虫) システム イメージ。共有ドライブ内の一致する製品フォルダーを開きます。利用可能なバージョンとデスクトップのバージョンがそこにリストされています。 | [Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 CM7s-IO の LTS:** <br/>Ubuntu 22.04 LTS (Jammy Jellyfish) システムのイメージ。共有ドライブの製品フォルダーにある一致するイメージを選択します。 | [Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### サードパーティのミラー {#third-party-mirror}

| ロゴ  | 説明  | ダウンロード|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian CM7s-IO:** <br/>  Armbian は、ユーザーがさまざまなシングルボード コンピューター構成に基づいて動作するカーネルを備えたすぐに使用できるイメージを作成できるようにするコンピューティング ビルド フレームワークです。通常、Debian または Ubuntu に基づいて、サポートされている一部のシングルボード コンピューター用のさまざまな事前構築済みイメージを提供します。 | [Armbian 画像](https://armbian.com/boards/armsom-cm7s-io) |

<span id="product-manual" className="armsom-section-anchor" />

## ユーザーマニュアル {#user-manual}
### 1。始めるための準備 {#1-preparation-for-getting-started}

#### ツールの準備 {#tool-preparation}

キット用の電源を用意し、起動先として内蔵 eMMC または microSD のいずれかを選びます。周辺機器は用途に合わせて用意してください。

| 用途 | 用意するもの |
| --- | --- |
| キットの電源 | CM7s + CM7s-IO V1.0 と、DC 12 V の電源アダプター。丸型プラグは外径 5.5 mm で、ジャックの中心ピン（直径 2.0 mm）に適合するもの。 |
| 内蔵 eMMC への書き込み | CM7s-IO の USB-C ポートと PC をデータ転送対応の USB-C ケーブルで接続します。書き込み中は電源を接続したままにします。 |
| microSD からの起動 | 8 GB 以上、Class 10 以上の microSD（TF）カードとカードリーダー。 |
| ローカルデスクトップ | HDMI 対応モニター、対応する映像ケーブル、キーボード、マウス。 |
| SSH によるリモート接続 | 初期設定時にホスト名、ユーザーアカウント、ネットワーク、SSH を設定します。有線接続には Ethernet ケーブルを用意します。 |
| カメラ | 4 レーンの OV13850 には [ArmSoM Camera Module 1](./armsom-camera-module1)、2 レーンの IMX219 には [Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) または [ArmSoM Camera Module 2](./armsom-camera-module2) を使用できます。 |
| MIPI ディスプレイ | [Display 10 HD](./armsom-display-10-hd) |
| 必要に応じて用意する周辺機器 | 3.5 mm の有線ヘッドホン。録音にはオンボードマイクを使用します。 |

ArmSoM で動作確認した SanDisk 製カードは、開発用の 32 GB microSD、連続運転用の 32 GB ドライブレコーダー・監視カメラ用カード、8 GB Class 10、128 GB Class 10 microSDXC（48 MB/s）です。

#### 電源 {#power-supply}

CM7s-IO の DC ジャックにセンタープラスの DC 12 V アダプターを接続します。

#### ログインするにはアカウントが必要です {#account-needed-to-log-in}
| ユーザー名 | パスワード
| :----: | :----: |
| root | root | 
| armsom | armsom | 

#### アクセサリ {#accessory}

ArmSoM-CM7s-IO 用に設計された公式アクセサリは、コンピュータから最高のパフォーマンスを引き出すことを目的としています。

<div class="cards cards--two-column">
<a href="./armsom-display-10-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-10hd.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>ディスプレイ-10-hd</h2>
        <p>10.1 インチのタッチスクリーン ディスプレイは、エンターテイメント システムや情報ダッシュボードなどのインタラクティブ プロジェクトに使用できます。</p>
    </div>
</div>
</a>

<a href="./armsom-camera-module1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-camera-module1-real.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>カメラモジュール1</h2>
        <p>カメラモジュール 1 は OV13850 と互換性があり、低電力カメラ モジュールです。</p>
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

### 2. 書き込み方法の選択 {#2-choose-burning-method}

<FlashOptions model="cm7s" />

## インターフェースと性能のテスト {#interface-performance-tests}

### 3。インターフェースの使用法 {#3-interface-usage}

CM7s キットを初めて使用する場合は、まず製品に慣れてください。 [CM7s ハードウェアインターフェース](./armsom-cm7s#hardware-interface) そして [CM7s-IO ハードウェアインターフェース](./armsom-cm7s#hardware-interface-1)，次の内容をよりよく理解できるようにします。

#### 3.1 シリアルポートのデバッグ {#31-debugging-serial-port}

USB-TTL 変換アダプター（CH340）を CM7s-IO の 40 ピンヘッダーに接続します。TX と RX は交差させ、GND 同士を接続します。

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![CM7s-IO のデバッグ UART 配線。6 番ピン（GND）を GND に、8 番ピン（TX）を RX に、10 番ピン（RX）を TX に接続します。](/img/cm/cm-io-debug-uart.svg)

<figcaption>RESET ボタンを左にすると、右列のピン番号は上から 2、4、6、8、10 と偶数順に並びます。</figcaption>
</figure>

:::tip

シリアル通信パラメータ
- ボーレート: 1500000
- データビット: 8
- ストップビット: 1
- パリティ: なし
- フロー制御: なし

:::

#### 3.2 イーサネットポート {#32-ethernet-port}

1. まず、イーサネット ケーブルの一端をArmSoM-CM7s-IO のイーサネット ポートに差し込み、もう一方の端をルーターに差し込み、ネットワークが適切に動作していることを確認します。
2. システムが起動すると、DHCP 経由で自動的に IP アドレスがイーサネット カードに割り当てられ、他の設定は必要ありません。
3. ArmSoM-CM7s Linux システムで IP アドレスを確認するコマンドを以下に示します。ここで、end1 はイーサネット デバイスの名前です。

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host noprefixroute
       valid_lft forever preferred_lft forever
2: dummy0: <BROADCAST,NOARP> mtu 1500 qdisc noop state DOWN group default qlen 1000
    link/ether 46:fc:71:98:e2:45 brd ff:ff:ff:ff:ff:ff
3: end1: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether d6:3c:08:0f:a4:05 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.156/24 brd 192.168.1.255 scope global dynamic noprefixroute end1
       valid_lft 43188sec preferred_lft 43188sec
    inet6 fd45:d3b4:e549::8a2/128 scope global dynamic noprefixroute
       valid_lft 43186sec preferred_lft 43186sec
    inet6 fd45:d3b4:e549:0:54c0:d3b4:6f75:62be/64 scope global dynamic noprefixroute
       valid_lft 5386sec preferred_lft 2686sec
    inet6 fe80::aeef:d7f3:1189:902b/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```
CM7s の起動後、IP アドレスを確認するには 3 つの方法があります。

- HDMI モニターを接続し、システムにログインし、端末を使用して `ip a` IPアドレスを確認するコマンドです。
- 接続する [デバッグシリアルポート](./armsom-cm7s#31-debugging-serial-port) ターミナルを使用して、 `ip a` IPアドレスを確認するコマンドです。
- デバッグ シリアル ポートまたは HDMI モニターがない場合は、ルーターの管理インターフェイスを通じて CM7s キットのイーサネット ポートの IP アドレスを確認することもできます。ただし、IP アドレスがルーターに表示されない場合があります。 IP アドレスが表示されない場合は、次のようにトラブルシューティングを行ってください。
    - まず、Linux システムが正常に起動しているか確認してください。 CM7s キットの緑色のライトが点灯している場合、通常は正しく起動しています。
    - イーサネット ケーブルがしっかり接続されているかどうかを確認するか、別のケーブルを試してください。
    - ルーターが IP アドレスを適切に割り当てることができない、または割り当てられた IP アドレスがルーターに表示されないという問題が発生しているため、別のルーターを使用してみてください。
    - 他のルーターが使用できない場合は、HDMI モニターに接続するか、デバッグ シリアル ポートを使用して IP アドレスを確認する必要があります。

:::tip

CM7s での DHCP 自動 IP 割り当てには設定が必要ないことに注意してください。

:::

4. ping ユーティリティを使用してネットワーク接続を確認します。

次のコマンドは、ネットワーク接続をテストします。 Ctrl+C を押すと ping を停止できます。
```bash
armsom@armsom:~$ sudo ping -I end1 www.baidu.com
PING www.wshifen.com (103.235.46.96) from 192.168.1.156 end1: 56(84) bytes of data.
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=1 ttl=44 time=311 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=2 ttl=44 time=311 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=3 ttl=44 time=312 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=5 ttl=44 time=312 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=6 ttl=44 time=311 ms
^C
--- www.wshifen.com ping statistics ---
6 packets transmitted, 5 received, 16.6667% packet loss, time 5021ms
rtt min/avg/max/mdev = 311.040/311.447/311.866/0.296 ms
```
:::tip

sudo を使用する必要があるのは通常のユーザーのみです。ルートはそうではありません。

:::

#### 3.3 HDMI {#33-hdmi}

CM7s-IO は、8Kp60 までのHDMI をサポートします。

1. HDMI ケーブルを使用して、CM7s-IO をHDMI モニターに接続します。
2. Linux の起動後、HDMI モニターの画像出力は、HDMI ポートが正常に動作していることを示します。

:::tip

注: 多くのラップトップには HDMI ポートがありますが、通常は出力専用であり、HDMI 入力はサポートされていません。これは、別のデバイスの HDMI 出力をラップトップ画面に表示できないことを意味します。
開発ボードの HDMI 出力をラップトップに接続する前に、ラップトップが HDMI 入力をサポートしていることを確認してください。
HDMI 表示がない場合は、まずインストールされているシステムにデスクトップ環境が含まれているかどうかを確認してください。サーバー版では端末のみが表示されます。

:::

##### HDMI-to-VGA ディスプレイテスト {#hdmi-to-vga-display-test}
1. 次の付属品を準備します。
- HDMI-VGA アダプター
- VGA ケーブルと VGA ポート付きモニター

2. HDMI から VGA への表示テストを以下に示します。

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip

HDMI-to-VGA ディスプレイ出力を使用する場合、CM7s キットまたはLinux での設定は必要ありません。開発ボードの HDMI 出力が正しく動作することのみが必要です。テストが失敗した場合は、HDMI-to-VGA アダプター、VGA ケーブル、モニターを確認してください。

:::

#### 3.4 DP ディスプレイ (Type-C) {#34-dp-display-type-c}

CM7s-IO の Type-C ポートは、DisplayPort (DP) ビデオ出力をサポートしています。 Type-C ビデオ入力を備えたモニターを接続するには、DP Alt Mode ビデオ伝送をサポートするフル機能の USB-C から USB-C ケーブルを使用します。充電専用のUSB-C ケーブルではビデオを伝送できません。

標準 DisplayPort 入力を備えたモニターの場合は、USB-C DP Alt Mode ソースから DP モニターへの出力をサポートするUSB-C - DisplayPort ビデオ ケーブルを使用します。

#### 3.5 USB {#35-usb}

##### USB マウスまたはキーボードを使用したテスト {#testing-with-a-usb-mouse-or-keyboard}
1. USB キーボードを CM7s の USB ポートに接続します。
2. CM7s を HDMI モニターに接続します。
3. マウスまたはキーボードがシステムを正常に操作できる場合、USB ポートは正常に動作しています (マウスはデスクトップ システムでのみ使用できます)。

##### USB ストレージデバイスを使用したテスト {#testing-with-a-usb-storage-device}
1. まず、USB フラッシュ ドライブまたは USB 外付けハード ドライブを ArmSoM ～ CM7s の USB ポートに接続します。
2. 次のコマンドを実行します。もし `sdX` device が出力に表示されたら、USB ドライブは正常に検出されました。
```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0   30720000 sda
   8        1   30718976 sda1
```
3. を使用します。 `mount` USB ドライブをマウントするコマンド `/mnt`をクリックすると、そのファイルを表示できます。

```bash
armsom@armsom:~$ mkdir -p /test
armsom@armsom:~$ sudo mount /dev/sda1 /test/
mount: /test: /dev/sda1 already mounted on /test.
```

4. 取り付け後、ご使用ください `df -h` USB ドライブの容量使用状況とマウント ポイントを表示します。

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda1        30G   64K   30G   1% /test
```

##### USB カメラ {#cm7s-usb-camera}

1. UVC 対応の USB カメラを CM7s-IO の USB ホストポートに接続します。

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

#### 3.6 M.2 キー M {#36-m2-key-m}

CM7s-IO は、M.2 Key M コネクタを提供します。

- 製品の背面に M.2 Key M コネクタがあります。ボードには、M.2 2280 NVMe SSD 用の標準 M.2 2280 取り付け穴があります。  
  **<font color='red'>注: この M.2 インターフェイスは、M.2 SATA SSD をサポートしません。</font>**

NVMe デバイスを接続した後、新しく作成したディレクトリにマウントしてみてください。マウントが成功した場合は、マウントが機能していることを示します。
```
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ sudo mount /dev/nvme0n1 temp
```

#### 3.7 マイクロSDカードスロット {#37-micro-sd-card-slot}

CM7s-IO には標準のオンボード microSD カード スロットがあり、主にシステム起動ドライブまたは追加ストレージとして使用されます。

1. SD カードをシステム起動ドライブとして使用するには、ボードの電源を入れる前に、準備した起動可能な SD カードを Micro SD カード スロットに挿入します。
CM7s は最初に SD カードから起動します。

2. 追加のストレージとして SD カードを使用するには、以下の手順に従います。まず、SD カードが挿入されたときに生成されるログ メッセージを確認します。
```bash
armsom@armsom:~$ [  293.228591] mmc_host mmc1: Bus speed (slot 0) = 148500000Hz (slot req 150000000Hz, actual 148500000HZ div = 0)
[  293.309039] dwmmc_rockchip fe2c0000.mmc: Successfully tuned phase to 155
[  293.309114] mmc1: new ultra high speed SDR104 SDHC card at address 0001
[  293.310505] mmcblk1: mmc1:0001 ASTC 7.44 GiB
[  293.326321]  mmcblk1: p1 p2
```
出力は、システムが挿入された SD カードを検出したことを示します (`mmcblk1`、容量 7.44 GiB、パーティションあり `p1` そして `p2`）。次にSDカードのデバイス情報を確認します。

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
ファイルシステムのパーティションは `/dev/mmcblk1p2`。 SD カードを次のようにマウントします。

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

3.5 mm の有線ヘッドホンを CM7S-IO の CN4 に接続します。録音には J9 のオンボードマイクを使用します。

起動時に内蔵アナログサウンドカードが自動設定されます。以下のコマンドではカード ID で指定します。

##### 1. サウンドカードの確認 {#1-view-the-systems-sound-cards}

```bash
aplay -l
arecord -l
```

再生デバイスの一覧で `rockchipes8388` を確認します。カード番号は再起動時に変わる場合があります。

##### 2. 左右のチャンネルのテスト {#2-configure-audio-controls}

最初のコマンドで左右のチャンネルを 1 回ずつテストします。次のコマンドは右チャンネルのサンプルを再生します。手元の WAV ファイルのパスに変更することもできます。

```bash
speaker-test -D plughw:CARD=rockchipes8388,DEV=0 -c 2 -t wav -l 1
aplay -D plughw:CARD=rockchipes8388,DEV=0 /usr/share/sounds/alsa/Front_Right.wav
```

##### 3. 録音 {#3-record-audio}

マイクに向かって 5 秒間話します。

```bash
arecord -D plughw:CARD=rockchipes8388,DEV=0 -f S16_LE -r 48000 -c 2 -d 5 /tmp/mic.wav
```

##### 4. 録音した音声の再生 {#4-play-audio}

```bash
aplay -D plughw:CARD=rockchipes8388,DEV=0 /tmp/mic.wav
```

#### 3.9 40 PIN {#39-40-pin}

CM7s は、最も一般的に入手可能なセンサー アプリケーションと互換性のある 40 ピン GPIO ヘッダーを提供します。

##### 配線アームビアンの使用 {#using-wiring-armbian}

WiringOP ソース コードを開発ボードにダウンロードします。 [配線アームビアン](https://github.com/ArmSoM/wiring-armbian)

- WiringOP ソース コードをダウンロードした後、次のコマンドを実行してビルドしてインストールします。
```bash
armsom@armsom:~$ cd wiring-armbian/
armsom@armsom:~$ chmod +x build
armsom@armsom:~$ sudo ./build
```

- ビルドが完了したら編集します `/etc/armbian-release`、ボード名を次のように変更します。 `'armsom-cm7s'`、保存して終了します。
```bash
armsom@armsom:~$ sudo vi /etc/armbian-release
BOARD=armsom-cm7s
```

- の出力 `gpio readall` テストコマンドを以下に示します。
```bash
 armsom@armsom:~$ sudo gpio readall
 +------+-----+----------+--------+---+  ArmSoM-CM7s +---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 |      |     |     3.3V |        |   |  1 || 2  |   |        | 5V       |     |      |
 |   63 |   0 | I2C8_SDA | (null) | 0 |  3 || 4  |   |        | 5V       |     |      |
 |   62 |   1 | I2C8_SCL | (null) | 0 |  5 || 6  |   |        | GND      |     |      |
 |   39 |   2 | GPIO1_A7 |     IN | 1 |  7 || 8  | 1 | ALT10  | UART2_TX | 3   | 13   |
 |      |     |      GND |        |   |  9 || 10 | 1 | ALT10  | UART2_RX | 4   | 14   |
 |  130 |   5 | GPIO4_A2 |     IN | 0 | 11 || 12 | 1 | IN     | GPIO3_B2 | 6   | 106  |
 |   13 |   7 | GPIO4_A3 |  ALT10 | 1 | 13 || 14 |   |        | GND      |     |      |
 |   18 |   8 | GPIO0_C2 |     IN | 1 | 15 || 16 | 0 | IN     | UART6_RX | 9   | 32   |
 |      |     |     3.3V |        |   | 17 || 18 | 0 | IN     | UART6_TX | 10  | 33   |
 |   42 |  11 | SPI_MOSI |     IN | 0 | 19 || 20 |   |        | GND      |     |      |
 |   41 |  12 | SPI_MISO |     IN | 0 | 21 || 22 | 1 | IN     | GPIO1_B0 | 13  | 40   |
 |   43 |  14 | SPI_SCLK |     IN | 0 | 23 || 24 | 1 | IN     | SPI0_CS0 | 15  | 44   |
 |      |     |      GND |        |   | 25 || 26 | 1 | IN     | SPI0_CS1 | 16  | 45   |
 |   57 |  17 | I2C7_SDA | (null) | 0 | 27 || 28 | 0 | (null) | I2C7_SCL | 18  | 56   |
 |   58 |  19 | UART4_TX | (null) | 0 | 29 || 30 |   |        | GND      |     |      |
 |   59 |  20 | UART4_RX | (null) | 0 | 31 || 32 | 1 | IN     | PWM14_M1 | 21  | 138  |
 |  139 |  22 |  CAN1_TX |     IN | 1 | 33 || 34 |   |        | GND      |     |      |
 |   52 |  23 | GPIO1_C4 |  ALT11 | 1 | 35 || 36 | 0 | (null) | GPIO1_D5 | 24  | 61   |
 |   54 |  25 | GPIO1_C6 |     IN | 1 | 37 || 38 | 1 | IN     | UART0_RX | 26  | 20   |
 |      |     |      GND |        |   | 39 || 40 | 1 | IN     | UART0_TX | 27  | 21   |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+  ArmSoM-CM7s +---+--------+----------+-----+------+
```

- GPIO ピンを出力モードに設定します。引数はピンに対応する wPi 番号です。

```bash
armsom@armsom:~$ sudo gpio mode 5 out
```

- 対応するピンの現在の論理レベルを読み取ります。
```bash
armsom@armsom:~$ sudo gpio read 5
0
```

- GPIO端子をHighレベル出力に設定します。次に、マルチメータでピンの電圧を測定します。 3.3 V という読み取り値は成功を示します。

```bash
armsom@armsom:~$ sudo gpio write 5 1
armsom@armsom:~$ sudo gpio read 5
1
```

- GPIO 端子を Low レベル出力に設定します。次に、マルチメータでピンの電圧を測定します。 0 V という読み取り値は成功を示します。
```bash
armsom@armsom:~$ sudo gpio write 5 0
armsom@armsom:~$ sudo gpio read 5
0
```

- 他のピンも同じ方法で設定できます。 wPi 番号を目的のピンに対応する番号に変更するだけです。

#### 3.10 RGB LED {#310-rgb-led}

CM7s には、ユーザー LED (緑) と電源インジケータ LED (赤) があります。

- ユーザーLED
  デフォルトでは、ハートビート LED として機能し、ユーザーが制御できます。

- 電源インジケータLED
  デフォルトでは、LED が点灯している場合は、システムが正常に動作していることを示します。

ユーザーLEDは以下のコマンドで制御できます。

```bash
armsom@armsom:~$ echo 0 > /sys/class/leds/led-green-usr/brightness (off)
armsom@armsom:~$ echo 1 > /sys/class/leds/led-green-usr/brightness (on continuously)
armsom@armsom:~$ echo heartbeat > /sys/class/leds/led-green-usr/trigger (restore heartbeat mode)
```

#### 3.11 RTC {#311-rtc}

- CM7s には、 **LK8563S** RTCチップ。 CM7s-IO には、RTC バッテリー用のオンボード VRTC コネクタもあります。

```bash
armsom@armsom:~$ sudo dmesg | grep -w rtc
[    2.024480] rtc-hym8563 6-0051: rtc information is invalid
[    2.032951] rtc-hym8563 6-0051: registered as rtc0
[    2.033959] rtc-hym8563 6-0051: setting system clock to 2021-01-01T12:00:00 UTC (1609502400)
```

- 位置を特定する `rtc0`次に、次のコマンドを使用してシステム時刻を設定し、システム時刻と同期します。 `rtc0`.

```bash
// Read the current time from the RTC chip
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 07:26:02.198445+08:00

// View the current system time
armsom@armsom:~$ date
Tue Apr 28 07:26:38 AM CST 2026

// Set the system time
armsom@armsom:~$ sudo date -s "2026-10-12 10:30:00"
Mon Oct 12 10:30:00 AM CST 2026

// Write the current system time to the RTC
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0

// Read the RTC chip's time again
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-10-12 10:30:45.494092+08:00
```

- RTC バッテリーが接続されている場合は、CM7s の電源をオフにして再起動し、RTC 時間を確認します。次のコマンドは、RTC が上記で設定した時間を保持していることを示します (電源が失われていないかのように)。
- RTC バッテリーが接続されていない場合、次のコマンドは、RTC の電力とそのデータが失われたために時間がリセットされたことを示します。

```bash
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 07:26:02.198445+08:00
```

#### 3.12 MIPI-CSI {#312-mipi-csi}

| ポート | カメラモジュール | センサーの解像度とフレームレート |
| --- | --- | --- |
| MIPI-CSI0 · CAM0 (J25) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#cm7s-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (クロップ)<br/>640×480 @ 30 fps |
| MIPI-CSI0 · CAM0 (J25) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#cm7s-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (クロップ)<br/>640×480 @ 30 fps |
| MIPI-CSI1 · CAM1 (J12) | [ArmSoM Camera Module 1 (OV13850)](#ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |

:::caution 注意

**ケーブルの抜き差しは必ず電源を切ってから行ってください。** IMX219 の実際の I²C アドレスに合わせてオーバーレイを選択します。ArmSoM 製でも `0x10` の場合があります。

:::

<span id="enable-camera-configuration" className="armsom-section-anchor" />

**コマンドラインでカメラを有効にする（全システム対応）**

起動設定ファイルで、使用するポートとモジュールに該当する行の先頭から `#` を削除し、同じポートのほかのカメラの行をコメントアウトします。

```bash
sudo nano /boot/uEnv/uEnvarmsom-cm7s-io.txt
```

```ini
# MIPI-CSI0 · CAM0 (J25)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-raspberry-cam-v2-imx219-cs0-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-armsom-cam-m2-imx219-cs0-overlay.dtbo

# MIPI-CSI1 · CAM1 (J12)
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-armsom-cam-m1-ov13850-cs1-overlay.dtbo
```

**グラフィカルメニュー · ArmSoM OS のみ**

端末で `sudo armsom-overlay` を実行します。↑/↓ と Space で対象ポートの現在の選択を解除し、新しいモジュールを選びます。Esc を押し、**Review** で **OK** を選んで Enter を押します。詳しくは[オーバーレイ設定ガイド](/advanced-manual/overlay#menu-config)をご覧ください。

どちらの方法でも、設定を保存したら `sudo reboot` を実行します。オーバーレイが見つからない場合は、ボードに対応するカーネルとデバイスツリーのファイルを更新してください。

<span id="check-cameras-and-device-nodes" className="armsom-section-anchor" />

<span id="camera-list" className="armsom-section-anchor" />

**カメラと映像ノードの確認**

```bash
armsom-camera list
```

機種とコネクタ番号から `/dev/videoN` を確認し、以下のコマンドのノードを置き換えます。

<span id="tools-and-the-3a-service" className="armsom-section-anchor" />

<details>
<summary>カメラ用ツールのインストール（必要な場合）</summary>

`gst-launch-1.0` が見つからない場合は、次のコマンドを実行してください。

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

静止画と動画はデスクトップ版と Server 版で撮影できます。プレビューはデスクトップ専用です。`Ctrl+C` で終了します。 切り替える前にすべての撮影とプレビューを停止します。

##### MIPI-CSI0 · J25 {#cm7s-io-csi-imx219}

###### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#imx219-camera}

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
| 1640×1232 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 1640x1232 --fps 30` |
| 640×480 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 640x480 --fps 30` |

**既定のモードに戻す**

```bash
sudo armsom-camera reset --camera imx219
```

</details>

<details>
<summary>MJPEG / AVI · 1920×1080 @ 30 fps</summary>

```bash
sudo armsom-camera set --camera imx219 --size 1920x1080 --fps 30
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    videoconvert ! jpegenc ! avimux ! filesink location=imx219.avi
sudo armsom-camera reset --camera imx219
```

</details>

##### MIPI-CSI1 · J12 {#cm7s-io-csi-ov13850}

###### ArmSoM Camera Module 1 (OV13850) {#ov13850-camera}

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

<figure className="armsom-doc-figure">

![armsom-camera-module-1](/img/general-tutorial/armsom-camera-module-1.webp)

<figcaption>armsom-camera-module-1</figcaption>
</figure>

##### 両方のカメラを同時にプレビュー {#preview-both-cameras-simultaneously}

ダウンロード [CM7s デュアルウィンドウ プレビュー スクリプト](/files/cm7s-dual-camera-preview.py) ボードに。ローカルのデスクトップ端末で、そのディレクトリに入り、次を実行します。

```bash
sudo apt-get install -y python3-gi gir1.2-gtk-3.0 gir1.2-gstreamer-1.0 gir1.2-gst-plugins-base-1.0
sudo systemctl restart rkaiq_3A.service
python3 cm7s-dual-camera-preview.py
```

このスクリプトは、左側に IMX219、右側に OV13850 を備えた 1920×1080 画面をターゲットとしています。各 ISP 出力は640×480 で、クロップなしで960×720 に比例してスケーリングされます。ノード番号が異なる場合はカメラリストを更新します。プレス `Ctrl+C` 終了します。

デュアルカメラのプレビューの例:

![CM7s IMX219 and OV13850 simultaneous preview](/img/cm/cm7s-dual-camera-preview.webp)

:::tip

Debian 12 のデスクトップ版では、Cheese と guvcview からもカメラとモードを選択できます。詳しくは「[ArmSoM カメラアプリ](/advanced-manual/armsom-camera)」をご覧ください。

:::

#### 3.13 MIPI DSI {#313-mipi-dsi}

CM7s MIPI-DSI インターフェイスは、最大 2K@60Hz. の解像度をサポートします

1. リボンケーブルを以下のように接続します。

![cm5-io-display-10-hd](/img/cm/cm5-io-display-10-hd.png)

<div className="armsom-image-caption">cm5-io-display-10-hd</div>


2. Linux イメージでは、デフォルトでは MIPI LCD 構成が有効になりません。 MIPI LCD を使用するには、手動で有効にします。

```bash
armsom@armsom:~$ sudo nano /boot/uEnv/uEnvarmsom-cm7s-io.txt
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-display-1200x1900-10.1hd-overlay.dtbo
```
この行のコメントを解除し、保存して終了し、再起動します。 LCD が点灯するはずです。

<span id="cm7s-certificates" className="armsom-section-anchor" />

## 製品証明書 {#product-certificate}

### CE / FCC / RoHS {#ce--fcc--rohs}

![ArmSoM-CM7S の CE 証明書、FCC の供給者適合宣言書、RoHS 証明書](/img/cm/cm7s-ce-fcc-rohs.webp)

<div className="armsom-image-caption">cm7s-ce-fcc-rohs</div>

## 供給明細書 {#supply-statement}

ArmSoM～CM7sは少なくとも8月2034まで生産されます。

## サンプルを購入する {#purchase-samples}

ArmSoM 公式ウェブサイト: [https://www.armsom.org/product-page/cm7s](https://www.armsom.org/product-page/cm7s)

ArmSoM AliExpress公式ストア: [https://aliexpress.ru/item/1005013244630755.html?gatewayAdapt=glo2rus&sku_id=12000060657514869](https://aliexpress.ru/item/1005013244630755.html?gatewayAdapt=glo2rus&sku_id=12000060657514869) 

ArmSoM タオバオ公式ストア: [https://item.taobao.com/item.htm?id=1074292029401](https://item.taobao.com/item.htm?id=1074292029401)

OEM および ODM については、以下にお問い合わせください。 sales@armsom.org

## 専門家の視点 {#expert-perspective}

<!-- - [itsfoss ArmSoM-CM5](https://itsfoss.com/armsom-cm5)：ArmSoM CM7s Powerful Replacement for Raspberry Pi CM4
- [Technically Unsure](https://www.youtube.com/watch?v=pfsBDO3XehA&list=PLtGrcSFVfrfRbFqx8nbtYvVVwbHp_Nza4): ArmSoM CM5 | Can it outperform Raspberry Pi CM5?
- [Platima Tinkers](https://www.youtube.com/watch?v=p55ehXBBLPE): ArmSoM CM5 review: an RK3576 compute module with true CM4 compatibility
- [sbc compare](https://sbc.compare/83-armsom-cm5-8gb): CM5  Benchmark Comparison on sbc.compare -->

## ユーザーケース {#user-case}

<!-- - [edge machine learning](https://www.armsom.org/post/accelerating-conservation-science-with-armsom-cm5-som): edge machine learning -->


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
