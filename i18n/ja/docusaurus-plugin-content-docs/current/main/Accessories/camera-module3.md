---
description: "ArmSoM カメラモジュール 3 は SmartSens SC132GS グローバルシャッターセンサーを搭載しています。レンズの仕様、対応ボード、22 ピンから 31 ピンへの変換ケーブルの接続方法を紹介します。"
keywords: [ArmSoM, SC132GS, DC132, グローバルシャッター, カメラモジュール, MIPI CSI-2]
image: /img/accessories/camera-module3-views.webp
sidebar_label: "カメラモジュール 3"
slug: /armsom-camera-module3
sidebar_position: 15.75
---

import useBaseUrl from '@docusaurus/useBaseUrl';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

# ArmSoM カメラモジュール 3

<nav className="armsom-doc-shortcuts" aria-label="セクションへのショートカット"><a href="#product-introduction">製品紹介</a><a href="#specifications">仕様</a><a href="#compatibility">対応ボード</a><a href="#installation">ケーブルの接続</a><a href="#resources">資料のダウンロード</a><a href="#purchase-samples">サンプルの購入</a></nav>

## 1. 製品紹介 {#product-introduction}

ArmSoM カメラモジュール 3 は、解像度 1080 × 1280 ピクセルの SmartSens 製グローバルシャッターイメージセンサー SC132GS を搭載しています。全画素を同時に露光するため、高速で動く被写体を撮影しても、画像の傾きやゆがみを抑えられます。ベルトコンベア上のバーコードの読み取りや、部品の位置検出、移動物体の追跡に適しています。

<figure className="armsom-doc-figure" style={{maxWidth: 680}}>
  <img
    src={useBaseUrl('/img/accessories/camera-module3-views-680.webp')}
    srcSet={useBaseUrl('/img/accessories/camera-module3-views-680.webp') + ' 1x, ' + useBaseUrl('/img/accessories/camera-module3-views.webp') + ' 2x'}
    width="680" height="340" style={{height: 'auto'}}
    alt="ArmSoM カメラモジュール 3 の表面にあるレンズと「Cam Module 3」のシルク印刷、背面にある 22 ピンのリボンケーブル用コネクタ"
  />
  <figcaption>左がレンズ側、右がリボンケーブルのコネクタ側です。</figcaption>
</figure>

## 2. 仕様 {#specifications}

| 項目 | 仕様 |
| --- | --- |
| イメージセンサー | SmartSens SC132GS、約 130 万画素、グローバルシャッター |
| 解像度 | 1080 × 1280 ピクセル（幅 × 高さ） |
| 光学フォーマット / 画素サイズ | 1/4 インチ / 2.7 µm × 2.7 µm |
| レンズの焦点距離 / 絞り | 4.81 mm / F1.8 |
| 画角 | 水平 79°、垂直 61°、対角 100° |
| モジュールのインターフェース | 4 レーン MIPI CSI-2、22 ピンのフリップロック式 FPC コネクタ（下接点、0.5 mm ピッチ） |
| 基板寸法 | 25 mm × 25 mm |
| 取り付け穴 | 4 か所、穴径 2 mm、中心間距離は水平・垂直ともに 21 mm |

SC132GS は 10 ビットリニアモードで最大 120 fps に対応します。以下のボードでは、DC132 カラー版の初期設定は **60 fps** です。

## 3. 対応ボード {#compatibility}

専用の **22 ピンから 31 ピンへの変換用 FPC ケーブル**を使用してください。下表で開発ボードまたはキャリアボードのカメラコネクタを確認してください。ボード名をクリックすると、各ボードでの SC132GS の撮影例を確認できます。

| 開発ボード / キャリアボード | SC132GS 用コネクタ |
| --- | --- |
| [Sige5](./armsom-sige5#sige-manual-sc132gs) | CAM0（J12）または CAM1（J25） |
| [Sige7](./armsom-sige7#sige-manual-sc132gs) | CAM0（J12）または CAM1（J25） |
| [CM5 + CM5-IO](./armsom-cm5#cm5-io-sc132gs) | MIPI-CSI1（J12） |
| [AIM5 + AIM-IO](./armsom-aim5#aim-io-sc132gs) | CAM2（J12）または CAM3（J24） |
| [AIM7 + AIM-IO](./armsom-aim7#aim-io-sc132gs) | CAM2（J12）または CAM3（J24） |
| [LM7 + W3](./armsom-w3#w3-sc132gs) | CAM0（J12） |

W3 の J12 を使用する前に、上表の「LM7 + W3」から W3 のマニュアルを開き、接続条件を確認してください。

## 4. ケーブルの接続 {#installation}

1. **開発ボードの電源を切ってから**、モジュール背面のコネクタのロックを開きます。ケーブルの金属接点をカメラの基板に向け、**22 ピン側（0.5 mm ピッチ）** をコネクタの奥まで差し込み、ロックを閉じます。
2. ケーブルの **31 ピン側（0.3 mm ピッチ）** を、上表に示した開発ボードのコネクタに差し込みます。ケーブルとコネクタの金属接点を合わせ、ケーブルがまっすぐに入っていることを確認してからロックを閉じます。

<figure className="armsom-doc-figure" style={{maxWidth: 380}}>
  <img
    src={useBaseUrl('/img/accessories/camera-module3-ribbon.webp')}
    srcSet={useBaseUrl('/img/accessories/camera-module3-ribbon.webp') + ' 500w, ' + useBaseUrl('/img/accessories/camera-module3-ribbon-full.webp') + ' 1086w'}
    sizes="(max-width: 412px) calc(100vw - 2rem), 380px"
    width="1086" height="1448" style={{width: '100%', height: 'auto', maxHeight: 'none'}}
    loading="lazy"
    alt="リボンケーブルを接続したカメラの表面と背面。左の写真の下端に 31 ピンの金属接点、右の写真にモジュール背面の 22 ピンコネクタが見えます。"
  />
  <figcaption>左の写真の下端にある金属接点を開発ボードに接続します。右の写真はモジュールにケーブルを差し込む向きを示しています。</figcaption>
</figure>

## 5. 資料のダウンロード {#resources}

[ArmSoM の Google ドライブ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56?usp=drive_link)で `SC132GS` または `DC132` を検索すると、センサーのデータシート、モジュールの寸法図、リボンケーブルの配線図を確認できます。

## 6. サンプルの購入 {#purchase-samples}

<PurchaseLinks product="camera-module3" />

OEM・ODM に関するお問い合わせは [sales@armsom.org](mailto:sales@armsom.org) までお寄せください。

サンプルや一括購入についてお問い合わせの際は、適合するケーブルを確認できるよう、製品名 **ArmSoM カメラモジュール 3（SC132GS）** と、開発ボードまたはキャリアボードの型番をお知らせください。
