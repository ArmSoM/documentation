---
description: "ArmSoM ディスプレイ 10 HD の公式 ArmSoM 技術文書。製品仕様、構成手順、使用上のガイダンス、および組み込み開発リファレンスを検索します。"
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "ArmSoM Display 10 HD"]
image: /img/armsom-social-card.png
sidebar_label: "ディスプレイ 10 HD"
sidebar_position: 18
slug: /armsom-display-10-hd
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM ディスプレイ 10 HD {#armsom-display-10-hd}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">製品紹介</a><a href="#compatibility">互換性</a><a href="#general-information">一般情報</a><a href="#pinout">ピン配列</a><a href="#resources">リソース</a><a href="#purchase-samples">サンプルを購入する</a></nav>

## 1。製品紹介 {#product-introduction}

ディスプレイ モデル ArmSoM ディスプレイ 10 HD1 は、ALL O‘ クロック TFT LCD (薄膜トランジスタ液晶ディスプレイ) モジュールです。このモデルは、TFT LCD パネル、駆動回路、バックライトで構成されており、ストライプ配置で FHD (水平 1200 x 垂直 1920 ピクセル) 解像度の10.1 インチの対角測定アクティブ表示領域を備えています。 8ビットR.G.B信号入力により16.7M色を表示します。

タブレット、エンターテイメント システム、情報ダッシュボードなどのインタラクティブなプロジェクトに適しています。

<figure className="armsom-doc-figure">
  <a href="/img/accessories/armsom-display-10hd.png" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/armsom-display-10hd.png')} alt="armsom-display-10hd" /></a>
  <figcaption>アームサム-ディスプレイ-10hd</figcaption>
</figure>


<span id="doc-section-1" className="armsom-section-anchor" />

## 2。互換性 {#compatibility}
- シゲ 3/5/7
- CM5
- LM7 & W3

<span id="doc-section-2" className="armsom-section-anchor" />

## 3。一般情報 {#general-information}
- 外形寸法：143×228.70×2.25（TYP.）mm 
- 表示領域：135.36(H)×216.58(V)mm 
- 画素数：1200RGB(H)×1920(V)ピクセル 
- 画素ピッチ：0.1128(H)×0.1128(V)mm 
- 画素配列：RGB縦ストライプ 
- 表示モード：IPS 
- 表面処理：AG 
- バックライト：白色LED 
- システムインターフェース: 4 レーン MIPI 
- NTSC: 72（種類） % 
- 視野方向: 全視野 
- 消費電力: TBD mW


<span id="doc-section-3" className="armsom-section-anchor" />

## 4。ピン配列 {#pinout}
|ピン番号| SYMBOL| 説明 |
| -------- | ----------- | ----------- |
|1| NC| OPEN 
|2-3| VDDIN | 電源 3.3V
|4| GND| 地面 
|5| RESET| グローバルリセット信号=VDDIN 
|6| NC| OPEN 
|7| GND |地面 
|8| MIPI_TDN0| MIPI データ入力。 
|9| MIPI_TDP0| MIPI データ入力。 
|10| GND| 地面 
|11| MIPI_TDN1| MIPI データ入力。 
|12| MIPI_TDP1 |MIPI データ入力。 
|13| GND| 地面 
|14| MIPI_TCN |MIPI クロック入力。 
|15| MIPI_TCP| MIPI クロック入力。 
|16| GND| 地面 
|17| MIPI_TDN2| MIPI データ入力。 
|18| MIPI_TDP2 |MIPI データ入力。 
|19| GND| 地面 
|20| MIPI_TDN3 |MIPI データ入力。 
|21| MIPI_TDP3| MIPI データ入力。 
|22| GND | 地面
|23-24| NC| OPEN 
|25| GND| 地面 
|26| NC| OPEN 
|27| CABC |PWM LEDドライバー用制御信号 
|28-29| NC |OPEN 
|30| GND| 地面 
|31-32| LEDK |LEDカソード 
|33-38| NC |OPEN 
|39-40| LEDA |LEDアノード
<span id="doc-section-4" className="armsom-section-anchor" />

## 5。リソース {#resources}
<div class="cards">
    <a href="https://drive.google.com/file/d/13BqkwRQGyNxGWXQ_LBf9IrNkQIbPgAB4/view?usp=drive_link" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📚</i>
            </div>
            <div class="content">
                <h2>armsom-10HD.dwg</h2>
            </div>
        </div>
    </a>
    <a href="https://drive.google.com/drive/folders/1thrBg90Zbeda20YROLaKWQCQYW65OX6S" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📜</i>
            </div>
            <div class="content">
                <h2>armsom-10HD.pdf</h2>
            </div>
        </div>
    </a>

</div>

<span id="doc-section-5" className="armsom-section-anchor" />

## 6。サンプルを購入する {#purchase-samples}

ArmSoMオンラインショップ: [https://www.armsom.org/product-page/armsom-display-10-hd](https://www.armsom.org/product-page/armsom-display-10-hd)
 
ArmSoM Aliexpressオンラインショップ: [https://aliexpress.com/item/3256806439494827.html](https://aliexpress.com/item/3256806439494827.html) 

ArmSoM淘宝網ショップ: [https://item.taobao.com/item.htm?id=770587380434](https://item.taobao.com/item.htm?id=770587380434)

OEM&ODM、お問い合わせください: sales@armsom.org
