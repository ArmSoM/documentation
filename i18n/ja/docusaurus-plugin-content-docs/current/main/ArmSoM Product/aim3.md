---
title: "ArmSoM AIM3 | RK3568B2 コンピューティング モジュールのドキュメント"
image: /img/armsom-social-card.png
description: "ArmSoM-AIM3"
keywords: [armsom, armsom-aim3, RK3568  Development Boards, RK3568 Core borad, rockchip]
sidebar_label: "AIM3"
sidebar_position: 3
slug: /armsom-aim3
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import ProductIntro from '@site/src/components/ProductIntro';

<span id="aim3-product-overview" className="armsom-section-anchor" />

<ProductIntro model="aim3" title="AIM3 製品概要" />

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## 概要 {#overview}
ArmSoM-AIM3 は、高性能と低消費電力を特徴とするミッドエンドからハイエンドの汎用システムオンチップ (SoC) です。 22nm プロセス テクノロジーに基づいて構築されており、以下が統合されています。
- クアッドコア ARM Cortex-A55 CPU @ 2GHz
- ARM マリ G52 GPU
- 1 TOPS@INT8 の計算能力を備えた INT8/INT16/FP16/BFP16 をサポートする NPU
- 以下をサポートする高度なビデオ処理ユニット:
  - 4Kp60 H.265/VP9 デコード
  - 1080p60 H.264 エンコード

### 主な仕様 {#key-specifications}
- **SOC**: Rockchip RK3568
- **記憶**: 2/4/8GB LPDDR4x
- **ストレージ**: 8/16/32/64GB eMMC
- **モジュール入力電圧**: 推奨 4.0V、上限 5.5V（超過禁止）. ピーク入力電流: 3A.
- **動作温度**: 0℃ ~ 60℃
- **寸法**: 92×62×14.6mm
- **OSサポート**:
  - 公式: Android 12、Debian 11、Buildroot
  - コミュニティ: Armbian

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

<span id="product-manual" className="armsom-section-anchor" />

## ユーザーマニュアル {#getting-started}
<a href="./armsom-aim7#aim-io-user-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>AIM-IO ユーザーマニュアル</h2>
            <p>AIM-IO クイック スタート ガイド</p>
        </div>
    </div>
</a>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## ハードウェア仕様 {#hardware-specifications}

### インターフェースのレイアウト {#interface-layout}
![ArmSoM-AIM3-a](/img/aim/aim3-a.png)

<div className="armsom-image-caption">ArmSoM-AIM3-a</div>

![ArmSoM-AIM3-b](/img/aim/aim3-b.png)

<div className="armsom-image-caption">ArmSoM-AIM3-b</div>


:::tip

すべての GPIO ピンは、同一のフォーム ファクターを持つ NVIDIA Jetson TX2 および Nano 開発ボードとの互換性を維持します。

:::

### ブロック図 {#block-diagram}

<details>
    <summary>Rockchip RK3568B2 (SoC)</summary>

![Rockchip RK3568B2](/img/sige/rk3568b2.png)

</details>

### 詳細仕様 {#detailed-specifications}
<details>
    <summary>完全なハードウェア仕様</summary>

<table>
    <thead>
        <tr>
            <th>カテゴリ</th>
            <th>特長</th>
      </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th>ディスプレイ</th>
            <td><li>1× HDMI インターフェース</li><li>1× eDP インターフェイス、HDMI とは別に公開</li><li>1× 4 レーン MIPI DSI インターフェイス。キャリアボードは必要なレーンをルーティングする必要があります</li></td>
        </tr>
        <tr>
            <th>カメラ</th>
            <td><li>2x 2 レーン MIPI CSI (レーンごとに 2.5Gbps)</li></td>
        </tr>
        <tr>
            <th>ネットワーキング</th>
            <td>
              <li>1x GMAC、RGMII/RMII インターフェース</li>
              <li>10/100/1000Mbps サポート</li>
            </td>
        </tr>
        <tr>
            <th>高速</th>
            <th><li>1x PCIe 2.0</li>
            <li>1x PCIe 3.0x2</li>
            <li>1x SATA</li>
            </th>
        </tr>
        <tr>
            <th>USB</th>
            <td><li>1x USB 3.0 (Gen1)</li><li>3x USB 2.0</li></td>
        </tr>
        <tr>
            <th>I/O</th>
            <td><li>デバッグ UART x1、UART+FC x2</li>
                <li>SPI x2, I2C x4 (1.8V/3.3V)</li>
                <li>CAN x1, I2S x2</li>
                <li>SD 4.0/SDIO 3.0</li>
                <li>PWM x4, GPIOs</li></td>
        </tr>
    </tbody>
</table>
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## 開発リソース {#development-resources}

### SDKソース {#sdk-sources}

<div class="cards">
<a href="https://github.com/armbian/build" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Armbian</h2>
            <p>Armbian Linux ビルド環境</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/rockchip-kernel" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>AIM3 Linux</h2>
            <p>Rockchip 向け Linux カーネル</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/u-boot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>AIM3 U-Boot</h2>
            <p>ブートローダーのソースコード</p>
        </div>
    </div>
</a>

<a href="./advanced-manual/rknn-llm" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>RKNN-LLM</h2>
            <p>Rockchip 上で AI モデルを実行</p>
        </div>
    </div>
</a>
</div>

### 公式画像 {#official-images}
ArmSoM は、次の公式システム イメージを提供します。共有ドライブ内の一致する製品フォルダーとイメージ バージョンを選択します。

| OS | 説明 | ダウンロード |
|:---:|:---|:---:|
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 AIM3:** <br/>Debian 12 (本の虫) システム イメージ。共有ドライブ内の一致する製品フォルダーを開きます。利用可能なバージョンとデスクトップのバージョンがそこにリストされています。 | [Googleドライブのルートフォルダ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![android](/img/sige/android.png) | **Android 12 AIM3:**  強化されたプライバシー制御と AI を活用した機能 | 近日公開予定 |

[システムイメージの書き込み](./getting-start/flash-img)

### コミュニティ画像 {#community-images}
| OS | 説明 | ダウンロード |
|:---:|:---|:---:|
| ![armbian](/img/armbian-logo.png) | **Armbian AIM3:**  SBC 用にカスタマイズ可能な Linux ビルド | [Armbian 画像](https://armbian.com/boards?vendor=armsom) |

### ハードウェア資料 {#hardware-resources}

Google ドライブの AIM3 フォルダを開いてください。

<div class="cards">
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📦</i>
        </div>
        <div class="content">
            <h2>AIM3 · 回路図</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📐</i>
        </div>
        <div class="content">
            <h2>AIM3 · 2D 図面</h2>
        </div>
    </div>
</a>
</div>

<span id="doc-section-5" className="armsom-section-anchor" />

## 認証 {#certifications}
- CE/FCC/RoHS準拠

<span id="doc-section-6" className="armsom-section-anchor" />

## 可用性 {#availability}
ArmSoM～AIM3 は少なくとも2034 8 月まで生産されます。

## 購入する {#purchasing}
- 公式ストア: 
- OEMに関するお問い合わせ: sales@armsom.org

## 重要な注意事項 {#important-notes}
:::caution [ESD保護]
1. 取り扱うときは常に静電気防止用リストストラップを着用してください
2. 使用しないときは静電気防止袋に保管してください
3. IC コンポーネントとの直接接触を避ける

:::

:::danger [熱管理]
- 冷却しないとチップ表面温度が60°Cを超える可能性があります
- 公式を使用する [冷却キット](./sige-active-cooling-kit) またはサードパーティのソリューション
- 運転中は適切な換気を確保してください

:::
