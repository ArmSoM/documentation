---
description: "Sony IMX219 を搭載した 8 メガピクセル ArmSoM カメラ モジュール 2 の仕様、サポートされているボード、CSI コネクタの位置、およびリボン ケーブルの取り付け。"
keywords: [ArmSoM, IMX219, camera module, MIPI CSI-2]
image: /img/accessories/camera-module2-views.webp
sidebar_label: "カメラモジュール 2"
slug: /armsom-camera-module2
sidebar_position: 15.5
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM カメラモジュール 2 {#armsom-camera-module-2}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">製品紹介</a><a href="#specifications">仕様</a><a href="#compatibility">互換性のあるボード</a><a href="#installation">接続と使用</a><a href="#rk3576-imx219">撮影モード</a><a href="#purchase-samples">サンプルを購入する</a></nav>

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

ボードとキャリアボードに合う端子を選びます。モジュールの実際の I²C アドレスに対応する IMX219 用オーバーレイを SDK から選んでください。

| ボード / キャリアボード | IMX219コネクタ | I²C |
| --- | --- | --- |
| [CM5 + CM5-IO](./armsom-cm5#cm5-io-mipi-csi) | J25 (CAM0、15ピン) | `0x10` / `0x1a` |
| [CM5 + CM4 Nano B IO](#cm5-cm4-nano-b-io) | CAM0 | `0x10` / `0x1a` |
| [CM7S + CM7S-IO](./armsom-cm7s#312-mipi-csi) | J25 · CAM0（2レーン） | `0x10` / `0x1a` |
| [AIM5 + AIM-IO](./armsom-aim5#aim-io-9-mipi-csi) | CAM0 (J13) または CAM1 (J49) | `0x10` / `0x1a` |
| [AIM7 + AIM-IO](./armsom-aim7#aim-io-9-mipi-csi) | CAM0 (J13) または CAM1 (J49) | `0x10` / `0x1a` |
| [Sige6](./armsom-sige6#313-mipi-csi) | ボード前面のMIPI-CSI0 | — |
| [Sige7S](./armsom-sige7s#313-mipi-csi) | J10 (MIPI-CSI、0.5 mm ピッチ) | `0x10` / `0x1a` |

<details id="cm5-cm4-nano-b-io">
<summary>CM5 + CM4 Nano B IO · CAM0</summary>

初期状態では両方とも無効です。モジュールの I²C アドレスに対応する行だけ先頭の `#` を削除し、保存して再起動してください。

```bash
sudo nano /boot/uEnv/uEnvarmsom-cm5-cm4-nano-b-io.txt
```

```ini
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-cm4-nano-b-io-camera-imx219-cs0-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-cm4-nano-b-io-armsom-cam-m2-imx219-cs0-overlay.dtbo
```

</details>

## 4。接続と使用 {#installation}

1. ボードの電源をオフにして、カメラ モジュールと上記のボードのカメラ ポートの間にリボンを接続します。金属接点を各ソケットの接点に合わせて、両方のラッチを閉じます。
2. 電源を入れ、上の表から各ボードの MIPI-CSI 手順を開きます。Rockchip ボードでは、端子ごとに該当するオーバーレイを 1 つだけ有効にし、保存して再起動します。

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

### RK3576 / RK3588 / RK3588S · 撮影モード {#rk3576-imx219}

CM5、AIM5、CM7S、AIM7、SiGE7S では、`armsom-camera-mode` を含む Debian 12 または Ubuntu 22.04 のデスクトップ版と Server 版でモードを切り替えられます。初期設定のまますぐに撮影できます。切り替える前に、すべてのカメラのプレビューと録画を停止してください。

| 解像度とフレームレート | 画角 | カメラ 1 台の切り替えコマンド |
| --- | --- | --- |
| **3280×2464 @ 15 fps** (初期設定) | 全画角 | `sudo armsom-camera-mode 3280x2464` |
| 1640×1232 @ 30 fps | 全画角 | `sudo armsom-camera-mode 1640x1232` |
| 1920×1080 @ 30 fps | 中央切り出し | `sudo armsom-camera-mode 1920x1080` |
| 640×480 @ 30 fps | 中央切り出し | `sudo armsom-camera-mode 640x480` |

AIM5 または AIM7 で IMX219 を 2 台使う場合は、`sudo armsom-camera-mode --all 1640x1232` のように 2 台を同時に切り替えます。

**現在のモードと ISP 出力ノードを確認**

```bash
armsom-camera-mode --camera imx219 status
```

静止画撮影、録画、デスクトップでのプレビューの例は [CM5](/armsom-cm5#cm5-io-csi-imx219) · [AIM5](/armsom-aim5#aim-io-csi-imx219) · [CM7S](/armsom-cm7s#cm7s-io-csi-imx219) · [AIM7](/armsom-aim7#aim-io-csi-imx219) · [SiGE7S](/armsom-sige7s#sige7s-csi-imx219) の各ページをご覧ください。Debian 12 のデスクトップでは、[カメラアプリ](/advanced-manual/armsom-camera#prepare)でもモードを選べます。

## 5。サンプルを購入する {#purchase-samples}

サンプルまたは大量注文の場合は、次のように指定します **ArmSoM カメラモジュール 2 (IMX219)** 営業チームがリボン ケーブルを確認できるように、ボードのモデルを確認します。 [ArmSoM 販売担当者にお問い合わせください](mailto:sales@armsom.org)
