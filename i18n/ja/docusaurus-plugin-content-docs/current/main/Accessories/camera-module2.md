---
description: "Sony IMX219 を搭載した 8 メガピクセル ArmSoM カメラ モジュール 2 の仕様、サポートされているボード、CSI コネクタの位置、およびリボン ケーブルの取り付け。"
keywords: [ArmSoM, IMX219, camera module, MIPI CSI-2]
image: /img/accessories/camera-module2-views.webp
sidebar_label: "カメラモジュール 2"
slug: /armsom-camera-module2
sidebar_position: 15.5
---

import useBaseUrl from '@docusaurus/useBaseUrl';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

# ArmSoM カメラモジュール 2 {#armsom-camera-module-2}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">製品紹介</a><a href="#specifications">仕様</a><a href="#compatibility">互換性のあるボード</a><a href="#installation">接続と使用</a><a href="#purchase-samples">サンプルを購入する</a></nav>

## 1。製品紹介 {#product-introduction}

ArmSoM カメラモジュール 2 は、Sony IMX219 センサーを使用して、最大 3280 × 2464 ピクセルで静止画をキャプチャします。背面の15ピンリボンコネクタは、モジュールをボードのMIPICSI-2ポートに接続し、ライブプレビュー、タイムラプス写真、およびコンピュータービジョンプロジェクトを実行します。探してください `Cam Module 2` レンズの下。

<figure className="armsom-doc-figure" style={{maxWidth: 680}}>
  <img
    src={useBaseUrl('/img/accessories/camera-module2-views-680.webp')}
    srcSet={useBaseUrl('/img/accessories/camera-module2-views-680.webp') + ' 1x, ' + useBaseUrl('/img/accessories/camera-module2-views.webp') + ' 2x'}
    alt="ArmSoM Camera Module 2 showing the lens and board markings on the front and the ribbon connector on the back"
  />
  <figcaption>レンズ側（左）とリボンコネクタ側（右）。</figcaption>
</figure>

## 2。仕様 {#specifications}

| アイテム | 仕様 |
| --- | --- |
| イメージセンサー | Sony IMX219、約 8 メガピクセル |
| アクティブな解像度 | 3280 × 2464 ピクセル |
| 光学フォーマット / ピクセルサイズ | 1/4 インチ / 1.12 μm × 1.12 μm |
| 焦点距離/絞り | 3.04 mm / F2.0 |
| 視野 | 62.2° 水平、48.8° 垂直 |
| モジュールインターフェース | 15 ピン リボン コネクタ、2 レーン MIPI CSI-2 |

利用可能なフレーム レートは、解像度とボード ドライバーによって異なります。たとえば、CM7S IMX219 ドライバーは、3280 × 2464 で 15 fps、1920 × 1080 で 30 fps を提供します。 [CM7S キャプチャ モードを参照](./advanced-manual/armsom-camera#prepare)

## 3。互換性のあるボード {#compatibility}

このモジュールは、IMX219 カメラ ポートを備えた ArmSoM ボードで動作します。この表には、ボードのマニュアルで特定されているコネクタがリストされています。コンピューティング モジュールの場合は、キャリア ボード用のソケットとリボン ケーブルを選択します。

| ボード / キャリアボード | IMX219コネクタ |
| --- | --- |
| [CM5 + CM5-IO](./armsom-cm5#cm5-io-mipi-csi) | MIPI-CSI0（J25、15ピン） |
| CM5 + CM4 Nano B IO | CAM0 |
| [CM7S + CM7S-IO](./armsom-cm7s#312-mipi-csi) | CAM0（J25、2レーン） |
| [AIM5 + AIM-IO](./armsom-aim5#aim-io-9-mipi-csi) | CAM0 (J13) または CAM1 (J49) |
| [AIM7 + AIM-IO](./armsom-aim7#aim-io-9-mipi-csi) | CAM0 (J13) または CAM1 (J49) |
| [Sige6](./armsom-sige6#313-mipi-csi) | MIPI-CSI0（J12、表面） |
| [Sige7S](./armsom-sige7s#313-mipi-csi) | MIPI-CSI（J10、0.5 mmピッチ） |

## 4。接続と使用 {#installation}

1. ボードの電源をオフにして、カメラ モジュールと上記のボードのカメラ ポートの間にリボンを接続します。金属接点を各ソケットの接点に合わせて、両方のラッチを閉じます。
2. ボードの電源をオンにして、カメラ設定を開きます。選択 **IMX219** 接続したポートを選択して有効にします。

CM5 と CM4 Nano B IO を組み合わせる場合は、`sudo armsom-overlay` を実行し、IMX219 の I²C アドレスに合う CAM0 の項目を選びます。`/boot/uEnv/uEnvarmsom-cm5-cm4-nano-b-io.txt` を手動で編集する場合は、どちらか一方だけを有効にします。次の例では `0x1a` を使用します。

- Raspberry Pi Camera Module 2 → `raspberrypi-camera-v2 (IMX219, CAM0, 0x10)`
- ArmSoM Camera Module 2 → `armsom-camera-m2 (IMX219, CAM0, 0x1a)`

```ini
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-cm4-nano-b-io-raspberrypi-camera-v2-imx219-cs0-overlay.dtbo
dtoverlay=/dtb/overlay/rk3576-armsom-cm5-cm4-nano-b-io-armsom-camera-m2-imx219-cs0-overlay.dtbo
```

<figure className="armsom-doc-figure" style={{maxWidth: 500}}>
  <img
    src={useBaseUrl('/img/accessories/camera-module2-ribbon.webp')}
    srcSet={[
      useBaseUrl('/img/accessories/camera-module2-ribbon.webp') + ' 500w',
      useBaseUrl('/img/accessories/camera-module2-ribbon-1000.webp') + ' 1000w',
      useBaseUrl('/img/accessories/camera-module2-ribbon-full.webp') + ' 1086w',
    ].join(', ')}
    sizes="(max-width: 312px) calc(100vw - 2rem), 280px"
    style={{width: 280, maxHeight: 'none'}}
    loading="lazy"
    alt="The ribbon exits the lower edge of Camera Module 2 and folds back up on the right, exposing its metal contacts."
  />
  <figcaption>自由端の露出した銀のストリップはリボン接点です。</figcaption>
</figure>

## 5。サンプルを購入する {#purchase-samples}

<PurchaseLinks product="camera-module2" />

OEM・ODM に関するお問い合わせは [sales@armsom.org](mailto:sales@armsom.org) までお寄せください。

サンプルまたは大量注文の場合は、次のように指定します **ArmSoM カメラモジュール 2 (IMX219)** 営業チームがリボン ケーブルを確認できるように、ボードのモデルを確認します。
