---
description: "ArmSoM カメラモジュール 1 の公式 ArmSoM 技術文書。製品仕様、構成手順、使用上のガイダンス、および組み込み開発リファレンスを検索します。"
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "ArmSoM  Camera Module 1"]
image: /img/accessories/armsom-camera-module1.png
sidebar_label: "カメラモジュール 1"
slug: /armsom-camera-module1
sidebar_position: 15
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM カメラモジュール 1 {#armsom-camera-module-1}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">製品紹介</a><a href="#compatibility">互換性</a><a href="#pinout">ピン配列</a><a href="#purchase-samples">サンプルを購入する</a></nav>

## 1。製品紹介 {#product-introduction}

ArmSoM は、高性能ウルトラクリア 4K カメラ ov13850 を使用しています。

OV13850 モジュールには次の特徴があります。
* ピクセルサイズ: 1.12 μm × 1.12 μm
* 13百万ピクセル、30fps
* 13.2MP (4224 x 3136)、10MP (4224 x 2376)、2K (2112 x 1568)、EIS1080P の画像サイズをサポートします。 (2112 x 1188)、EIS 720P (1408 x 792) など
デュアル ワイヤ シリアル バス コントロール (SCCB)
* 最大4チャンネルMIPIのシリアル出力
* 使用温度範囲:0℃~60℃、保管温度範囲:-30℃~80℃

<figure className="armsom-doc-figure" style={{maxWidth: 310}}>
  <img src={useBaseUrl('/img/accessories/camera-module1-front.webp')} width="848" height="848" style={{height: 'auto'}} alt="ArmSoM Camera Module 1 の正面。レンズとケーブルコネクターが見える" />
  <figcaption>カメラモジュールの正面</figcaption>
</figure>


<span id="doc-section-1" className="armsom-section-anchor" />

## 2。互換性 {#compatibility}
- Sige 3/5/6/7
- LM7 & W3
- CM5 / CM7S
- AIM5 / AIM7

<span id="doc-section-2" className="armsom-section-anchor" />

## 3。ピン配列 {#pinout}

<figure className="armsom-doc-figure" style={{maxWidth: 1040}}>
  <img src={useBaseUrl('/img/accessories/camera-module1-ribbon.webp')} width="1640" height="365" style={{height: 'auto'}} alt="FPC ケーブルを接続した ArmSoM Camera Module 1" />
  <figcaption>FPC ケーブルを接続したカメラモジュール</figcaption>
</figure>

|ピン番号| SYMBOL| 説明 |
| -------- | ----------- | ----------- |
|1| GND| 地面
|2| CSI_RX_D3N| チャンネル 3 差動負信号
|3| CSI_RX_D3P| チャンネル 3 差動正信号
|4| GND| 地面 
|5| CSI_RX_D2N| チャンネル 2 差動負信号
|6| CSI_RX_D2P| チャンネル 2 差動正信号
|7| GND |地面 
|8| NC | NC
|9| NC | NC
|10| GND| 地面 
|11| CSI_RX_D1N | チャンネル 1 差動負信号
|12| CSI_RX_D1P |チャンネル 1 差動正信号
|13| GND| 地面 
|14| CSI_RX_D0N |チャンネル 0 差動負信号 
|15| CSI_RX_D0P| チャンネル 0 差動正信号
|16| GND| 地面 
|17| CSI_RX_CLK0N|出力クロック差動負信号
|18| CSI_RX_CLK0P|出力クロック差動正信号
|19| MIPI_VSYNC| フレーム同期信号
|20| MIPI_CLKOUT |クロック信号
|21| NC | NC
|22| NC | NC
|23| MIPI_CSI_PDN| 制御信号
|24| I2C_SCL| I2C クロック信号
|25| I2C_SDA| I2C データ信号 
|26|  NC | NC
|27| RESET| グローバルリセット信号
|28-29| VCC_3V3 |VCCIO 
|30-31| VCC_5V0 |VCCIO 
<br/>
<div class="cards">
    <a href="https://drive.google.com/file/d/1A4pPL4b7qqqc8NED2NxWfeoRC7hlyvSu/view?usp=drive_link" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📚</i>
            </div>
            <div class="content">
                <h2>ArmSoM カメラモジュール 1</h2>
            </div>
        </div>
    </a>
</div>

<span id="doc-section-3" className="armsom-section-anchor" />

## 4。サンプルを購入する {#purchase-samples}
ArmSoMオンラインショップ: [https://www.armsom.org/product-page/camera-module-1](https://www.armsom.org/product-page/camera-module-1)
 
ArmSoM Aliexpressオンラインショップ: [https://aliexpress.com/item/3256806937514891.html](https://aliexpress.com/item/3256806937514891.html) 

ArmSoM淘宝網ショップ: [https://item.taobao.com/item.htm?ft=t&id=802634842391](https://item.taobao.com/item.htm?ft=t&id=802634842391)

OEM&ODM、お問い合わせください: sales@armsom.org
