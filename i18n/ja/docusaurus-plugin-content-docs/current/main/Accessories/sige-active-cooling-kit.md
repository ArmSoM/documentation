---
title: "ArmSoM アクティブ冷却キット"
description: "AIM7、CM5/CM7S、Sige6、Sige1/3/5/7 用のArmSoM アクティブ冷却キット (写真、ファン仕様、取り付け手順、機械図面付き)。"
keywords: [ArmSoM, cooling, heatsink, fan, AIM7, CM5, CM7S, Sige6, Sige1, Sige3, Sige5, Sige7]
image: /img/accessories/sige-active-cooling-fan-real.png
sidebar_label: "ArmSoM アクティブ冷却キット"
sidebar_position: 16
slug: /sige-active-cooling-kit
toc_max_heading_level: 4
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM アクティブ冷却キット {#armsom-active-cooling-kit}

<nav className="armsom-doc-shortcuts" aria-label="Section navigation"><a href="#product-introduction">はじめに</a><a href="#photos">製品ビュー</a><a href="#selection">選択</a><a href="#fd3007">FD3007 軸流ファン</a><a href="#3505s-cooling-fan">3505S ブロワー仕様</a><a href="#installation">インストール</a><a href="#drawings">図面</a><a href="#product-certificates">証明書</a><a href="#purchase">購入する</a></nav>

<span id="introduction" />

## 1。はじめに {#product-introduction}

ArmSoM アクティブ冷却キットは、 **ファン付きフィン付きヒートシンク**。ベースはチップからフィンに熱を伝達し、コンパイル、AI 推論、マルチメディア処理などの持続的なワークロード中に空気の流れによって熱が運び去られます。

4 つのバリエーションが一致します **AIM7、CM5/CM7S、Sige6、Sige1/3/5/7**。キットを選択する際は、ボードのモデル、取り付け穴、熱接触面積、ファンの電源コネクタを確認してください。

## 2。製品ビュー {#photos}

写真をクリックすると大きな画像が開きます。正面にはファン、フィン、ケーブルが示されています。背面には取り付けポイントと熱接触ベースが示されています。

### 2.1 AIM7 バリアント {#aim7}

のために [ArmSoM AIM7](/ja/armsom-aim7).

<div className="armsom-heatsink-views">
  <figure className="armsom-doc-figure">
    <a href="/img/accessories/heatsinks/aim7-front.webp" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/heatsinks/aim7-front-optimized.webp')} alt="AIM7 variant · Front" loading="lazy" /></a>
    <figcaption>AIM7 バリアント · フロント</figcaption>
  </figure>
  <figure className="armsom-doc-figure">
    <a href="/img/accessories/heatsinks/aim7-back.webp" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/heatsinks/aim7-back-optimized.webp')} alt="AIM7 variant · Rear" loading="lazy" /></a>
    <figcaption>AIM7 バリアント・リア</figcaption>
  </figure>
</div>

### 2.2 CM5/CM7S バリアント {#cm5-cm7s}

のために [ArmSoM CM5](/ja/armsom-cm5) そして [ArmSoM CM7S](/ja/armsom-cm7s)。どちらのモジュールもこのヒートシンクのバリアントを使用します。

<div className="armsom-heatsink-views">
  <figure className="armsom-doc-figure">
    <a href="/img/accessories/heatsinks/cm5-cm7s-front.webp" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/heatsinks/cm5-cm7s-front-optimized.webp')} alt="CM5/CM7S variant · Front" loading="lazy" /></a>
    <figcaption>CM5/CM7S バリエーション・フロント</figcaption>
  </figure>
  <figure className="armsom-doc-figure">
    <a href="/img/accessories/heatsinks/cm5-cm7s-back.webp" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/heatsinks/cm5-cm7s-back-optimized.webp')} alt="CM5/CM7S variant · Rear" loading="lazy" /></a>
    <figcaption>CM5/CM7S バリアント・リア</figcaption>
  </figure>
</div>

### 2.3 Sige6 バリアント {#sige6}

のために [ArmSoM Sige6](/ja/armsom-sige6).

<div className="armsom-heatsink-views">
  <figure className="armsom-doc-figure">
    <a href="/img/accessories/heatsinks/sige6-front.webp" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/heatsinks/sige6-front-optimized.webp')} alt="Sige6 variant · Front" loading="lazy" /></a>
    <figcaption>Sige6 バリアント · フロント</figcaption>
  </figure>
  <figure className="armsom-doc-figure">
    <a href="/img/accessories/heatsinks/sige6-back.webp" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/heatsinks/sige6-back-optimized.webp')} alt="Sige6 variant · Rear" loading="lazy" /></a>
    <figcaption>Sige6 バリアント・リア</figcaption>
  </figure>
</div>

<span id="doc-section-1" />

### 2.4 Sige1/3/5/7 Vリアン {#sige-blower}

<span id="heatsink" />

<figure className="armsom-doc-figure">
  <a href="/img/accessories/sige-active-cooling-fan-real.png" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/sige-active-cooling-fan-real.png')} alt="Sige1/3/5/7 active cooling kit" /></a>
  <figcaption>Sige1/3/5/7 バリエーション · ヒートシンクとブロワー</figcaption>
</figure>

<span id="doc-section-2" />

## 3。選定と仕様 {#selection}

| バリアント | 対応製品 | 視覚的な識別 | メカニカルファイル |
| --- | --- | --- | --- |
| [AIM7](#aim7) | [AIM7](/ja/armsom-aim7) | フィンの片側にファンが付いた形状の取り付けタブ | [Googleドライブ](https://drive.google.com/drive/u/0/folders/1sO1_SrbboHyNxpYsITvem3Aa-vut6lm5) |
| [CM5/CM7S](#cm5-cm7s) | [CM5](/ja/armsom-cm5), [CM7S](/ja/armsom-cm7s) | 長方形ボディの四隅に取り付け穴があります | [Googleドライブ](https://drive.google.com/drive/u/0/folders/1sO1_SrbboHyNxpYsITvem3Aa-vut6lm5) |
| [Sige6](#sige6) | [Sige6](/ja/armsom-sige6) | 拡張された取り付けタブを備えた非対称のアウトライン | [Googleドライブ](https://drive.google.com/drive/u/0/folders/1sO1_SrbboHyNxpYsITvem3Aa-vut6lm5) |
| [Sige1/3/5/7](#sige-blower) | [Sige1](/ja/armsom-sige1), [Sige3](/ja/armsom-sige3), [Sige5](/ja/armsom-sige5), [Sige7](/ja/armsom-sige7) | 3505S ブロワーを備えた細長いヒートシンク | 機械製図と組立ビデオ |

<figure className="armsom-doc-figure">
  <a href="/img/accessories/heatsinks/compatibility.png" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/heatsinks/compatibility.png')} alt="Heatsink outlines, from left to right: AIM7, CM5/CM7S and Sige6" /></a>
  <figcaption>左: AIM7。センター: CM5/CM7S。右: Sige6。これらのアウトラインを使用してバリアントを識別します。寸法については機械ファイルを参照してください。</figcaption>
</figure>

:::tip
 バリエーションの選択
AIM7、CM5、CM7S はコンピューティング モジュールです。キャリアボードとエンクロージャ内部のクリアランスも確認してください。取り付け穴の一致は、ファン コネクタのピン配置の一致を意味するものではありません。配線する前に、関連する製品マニュアルを参照してください。

:::

Sige1/3/5/7 ヒートシンクの重量は 30 g です。 AL6063-T5 アルミニウム製で、サンドブラスト仕上げの光沢のある黒の陽極酸化仕上げが施されています。

<figure className="armsom-doc-figure">
  <a href="/img/accessories/sige-heatsink.png" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/sige-heatsink.png')} alt="Sige1/3/5/7 heatsink mechanical drawing" /></a>
  <figcaption>Sige1/3/5/7 バリエーション・外形と寸法</figcaption>
</figure>

<span id="compatibility" />

Sige1/3/5/7 バリアントには、次のサーマル パッドの厚さを使用します。その他のバリエーションについては、実際の接点ギャップに合わせてパッドを選択してください。

| 理事会 | サーマルパッドの厚さ |
| --- | --- |
| Sige1, Sige3, Sige5 | 2 mm |
| Sige7 | 1 mm |

:::tip
 エンクロージャの互換性
Sige1/3/5/7 冷却キットと Sige DIY ケース 1 を同時に取り付けることはできません。

:::

### 3.1 FD3007 軸流ファン仕様 {#fd3007}

AIM7、CM5/CM7S、Sige6 キットは、黒色のフィン付きヒートシンクと軸流ファンを使用します。サンプルファンには次のラベルが付いています **FD03007S05H、5 V DC、0.2 A**。メーカーの FD3007 の図面には、同じファン寸法と取り付けパターンを持つ 2 つのコネクタのバリエーションが示されています。

| アイテム | 両方のバリエーションの仕様 |
| --- | --- |
| ファンの寸法 | 長さと幅はそれぞれ 30.0 ± 0.3 mm、厚さ 7.7 ± 0.3 mm |
| 取付穴間隔 | 24.0 ± 0.2 mm 中心から中心まで両方向 |
| 取付穴 | 4 つの位置、それぞれ図面上で Ø3.3 ± 0.15 mm および Ø4.7 ± 0.15 mm とマークされています |
| リード | UL10064、32 AWG、50 ± 5 mm 長 |
| コネクタピッチ | 0.8 mm |

ファン プラグのピンの数に一致する行を選択してください。ピン番号は、ファン プラグのメーカーの図面に従います。

| ファンプラグ | ピン1 | ピン2 | ピン3 |
| --- | --- | --- | --- |
| 2ピン (2P) | 赤、電源プラス | 黒、電源マイナス | — |
| 3ピン (3P) | 赤、電源プラス | 黒、電源マイナス | 青、PWM 速度制御入力 |

ファンを接続する前に、ボードまたはキャリアの FAN ヘッダーのピン配列を確認してください。たとえば、Sige6 V1.0 の2 ピン J19 ヘッダーは、ファンの負の電源リードを切り替えることで速度を制御します。 [ファンヘッダーガイド](/ja/interface-usage/fan)

<figure className="armsom-doc-figure" style={{maxWidth: 600}}>
  <img src={useBaseUrl('/img/accessories/heatsinks/fd3007-fan-dimensions.webp')} alt="Front and side views of the FD3007 fan showing mounting-hole spacing and the 2-pin plug wiring" loading="lazy" />
  <figcaption>メーカーの FD3007 寸法図 (mm)、2 ピン バージョンを示しています。</figcaption>
</figure>

<span id="doc-section-3" />

### 3.2 3505S ブロワー仕様 {#3505s-cooling-fan}

Sige1/3/5/7 キットは3505S ブロワーを使用します。

<figure className="armsom-doc-figure">
  <a href="/img/accessories/sige-active-cooling-fan.png" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/sige-active-cooling-fan.png')} alt="sige-active-cooling-fan" /></a>
  <figcaption>3505S ブロワー図面</figcaption>
</figure>

#### 3.2.1 詳細仕様 {#detailed-specifications}

| **ITEM**                            | **仕様／条件**                             |
|-------------------------------------|---------------------------------------------------------|
| **ベアリングの種類**                    | 油圧                                               |
| **定格電圧**                  | DC 5V                                                   |
| **定格電圧**                   | 2.5~5.5 VDC                                             |
| **起動電圧**                | 2.5 VDC (温度25°C)                                     |
| **定格電流**                   | 310 mA (最大340 mA)                                    |
| **定格速度**                     | 10000 RPM ±10%                                         |
| **空気の流れ**                        | 2.0 CFM (最小 1.80 CFM)                                |
|                                     | 0.056 m3/分 (分 0.051 m3/分)                         |
| **静圧**                 | 26.75 mm-H2O (最小21.67 mm-H2O)                         |
|                                     | 1.05 インチ-H2O (最小 0.85 インチ-H2O)                       |
| **騒音レベル**                     | 54 dB(A) (最大 56.5 dB(A))                               |
| **保護タイプ**                 |                                                         |
| **抵抗保護**            | YES                                                     |
| **逆接続保護**      | YES                                                     |
| **自動開始**                      | NO                                                      |
| **タコメータ出力**               | NO                                                      |
| **ロックローター警報出力**         | NO                                                      |
| **パルス幅変調**          | YES                                                     |
| **信号フィードバック**                 | YES                                                     |
| **熱速度制御**        | NO                                                      |
| **接続リード線の種類**            | UL10064 AWG#32、105±5mm枠外、赤(プラス)、黒(マイナス)、青(PWM速度制御) |
| **ハウジング**                         | JST 04SUR-32S または同等品 (青、黒、赤)         |
| **ラベル**                           | DC5V-0.45A                                              |
| **ピン端子**                    | NO                                                      |

出典: 3505S ブロワー承認仕様書 V1.0 (2024-08-02)。定格電流310mA (最大340mA) と DC5V-0.45A のラベルが別途記載されています。定格電流は、定格電圧で 3 分間連続動作した後に測定されます。これらは別個のエントリです。サプライヤーは青色のワイヤーをPWM 制御リードと呼んでいますが、ボードのローサイド スイッチとの互換性はファン部分とキャリアについて検証する必要があります。色だけで配線しないでください。

#### 3.2.2 平均寿命 {#average-lifespan}

指定された一定温度で連続動作した後、テスト後にユニットの 90% がまだ動作している場合、平均寿命を推定できます。

| **スリーブベアリング** | **試験温度** | **試験時間 (時間)** |
|--------------------|-----------------------|------------------------|
| 油圧式        | 25°C                  | 33,000                 |
| 油圧式        | 40°C                  | 25,000                 |
| 油圧式        | 60°C                  | 20,000                 |

#### 3.2.3 ファンの静圧と風量曲線 {#fan-static-pressure-and-airflow-curves}

| NO | デューティサイクル | 速度 (RPM) | 電流(mA) | 圧力 (mm-H2O) | エアフロー (CFM) | 音圧レベル (dB(A)) @ 0.1m |
|----|------------|-------------|--------------|------------------|----------------|---------------------|
| 1  | 100%       | 10,000      | 310          | 26.75            | 2.0            | 54                  |

<figure className="armsom-doc-figure">
  <a href="/img/accessories/cooling-kit-air-flow.png" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/cooling-kit-air-flow.png')} alt="cooling-kit-air-flow" /></a>
  <figcaption>3505S 静圧と風量曲線</figcaption>
</figure>

#### 3.2.4 その他のパラメータ {#other-parameters}

- 動作温度: -10°C ～ 50°C の間の通常動作
- 保管温度: -20°C ～ 40°C で 500 時間保管し、室温で24 時間の回復期間を置いた後、すべての機能が正常に動作します
- 湿度: 95% RH。 MiL-STD-202F 規格103B に基づく40±2°C での96 時間の湿度試験後、絶縁抵抗と強度の測定は8.0 の要件を満たしています。
- ワイヤモデル リード線: UL10064 AWG#32、外部ワイヤ長さ105±5mm
    - PIN 1: 青色のワイヤー (BLUE WIRED) --- (PWM)
    - PIN 2: 黒線 (BLACK WIRED) --- (-)
    - PIN 3: 赤いワイヤー (RED WIRED) --- (+)

<span id="doc-section-5" />

## 4。インストールと使用 {#installation}

1. シャットダウンして電源を切ります。ヒートシンクを取り付け穴に合わせて、コネクタや近くのコンポーネントをクリアしていることを確認します。
2. チップとヒートシンクベースの間の接触ギャップに適したサーマルパッドを配置します。組み立てる前に保護フィルムを剥がしてください。
3. 穴や組立高さに応じたファスナーを使用し、均等に締め付けてください。熱接触を確認し、ボードが曲がっていないことを確認し、ケーブルがファンブレードにかからないようにしてください。
4. ボードまたはキャリアの FAN インターフェイスの電圧とピン配列を確認し、ファンを接続してから、電源を復旧します。
5. アプリケーションを実行し、ファンの動作、エアフロー、チップ温度を確認します。温度管理された画像では、低温時にファンが停止する場合があります。

:::warning
 配線と組立
ファンを取り付けたりプラグを取り外したりする前に、電源を切ってください。配線の色だけで電源、GND または PWM を識別したり、互換性のないコネクタを無理に接続したりしないでください。長すぎるネジや不適切なサーマルパッドの厚さは、干渉、基板の曲がり、または接触不良を引き起こす可能性があります。

:::

コネクタの位置と制御方法については、 [AIM7](/ja/armsom-aim7), [CM5](/ja/armsom-cm5), [CM7S](/ja/armsom-cm7s) そして [Sige6](/ja/armsom-sige6) 製品ガイド、および [ファンインターフェースガイド](/ja/interface-usage/fan).

<span id="assembly-instructions" />

Sige1/3/5/7 のバリアントについては、 [ArmSoM 組み立てビデオ](https://www.youtube.com/watch?v=azB0MyI7scE).

<span id="documents" />

<span id="doc-section-4" />

## 5。機械図面 {#drawings}

| バリアント | 文書 | 可用性 |
| --- | --- | --- |
| AIM7 | ArmSoM-AIM7 ヒートシンク | [Googleドライブ](https://drive.google.com/drive/u/0/folders/1sO1_SrbboHyNxpYsITvem3Aa-vut6lm5) |
| CM5/CM7S | ArmSoM-CM5 / ArmSoM-CM7S ヒートシンク | [Googleドライブ](https://drive.google.com/drive/u/0/folders/1sO1_SrbboHyNxpYsITvem3Aa-vut6lm5) |
| Sige6 | ArmSoM-Sige6 ヒートシンク | [Googleドライブ](https://drive.google.com/drive/u/0/folders/1sO1_SrbboHyNxpYsITvem3Aa-vut6lm5) |
| Sige1/3/5/7 | [機械図面をダウンロードする](https://drive.google.com/file/d/1DQ92d9owV1JzpOhPE3L9g2yUZR8_7SDt/view?usp=drive_link) | Googleドライブ |

AIM7、CM5/CM7S、Sige6 の機械文書は、1 つの Google ドライブ フォルダーを共有します。ボード モデルの図面を選択します。

<span id="doc-section-6" />

## 6。製品証明書 {#product-certificates}

以下の証明書ドキュメントは、Sige1/3/5/7 バリアントに適用されます。

### 6.1 CE / FCC / RoHS {#ce--fcc--rohs}

<figure className="armsom-doc-figure">
  <a href="/img/accessories/sige-cooling-ce-fc-rohs.webp" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/sige-cooling-ce-fc-rohs.webp')} alt="sige-cooling-ce-fc-rohs" /></a>
  <figcaption>Sige1/3/5/7 · CE / FCC / RoHS</figcaption>
</figure>

## 7。ご購入・お問い合わせ {#purchase}

<span id="purchase-samples" />

の **Sige1/3/5/7 バリアント** 以下の店舗からお求めいただけます。ご注文の際は、ボードのモデルと対応するサーマルパッドをご確認ください。

| ストア | 製品リンク |
| --- | --- |
| ArmSoMオンラインショップ | [Sige アクティブ冷却キット](https://www.armsom.org/product-page/sige-active-cooling-kit) |
| ArmSoM AliExpress ストア | [冷却キットを購入する](https://aliexpress.com/item/3256807357737339.html) |
| ArmSoM 淘宝網店 | [冷却キットを購入する](https://item.taobao.com/item.htm?id=824930133991) |

のために **AIM7、CM5/CM7S、Sige6 のバリエーション**、サンプル、適合するサーマルパッドとファスナー、大量注文、OEM/ODM または機械文書、お問い合わせ [sales@armsom.org](mailto:sales@armsom.org)。ボードのモデル、キャリアボード、エンクロージャ、数量を指定すると、適合する構成を確認できます。
