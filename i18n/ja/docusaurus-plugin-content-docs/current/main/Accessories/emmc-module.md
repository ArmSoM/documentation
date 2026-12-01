---
description: "ArmSoM 64GB eMMC Sige7S 用モジュール: 製品概要、インストール、イメージフラッシュ、ストレージチェックおよび購入情報。"
keywords: [ArmSoM, Sige7S, RK3588S, eMMC, 64GB, storage module]
image: /img/accessories/armsom-emmc-module.png
sidebar_label: "eMMC モジュール"
sidebar_position: 20
slug: /armsom-emmc-module
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM eMMC モジュール {#armsom-emmc-module}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">製品紹介</a><a href="#specifications">仕様</a><a href="#compatibility">互換性</a><a href="#installation-and-use">インストールと使用</a><a href="#purchase-samples">サンプルを購入する</a></nav>

## 1。製品紹介 {#product-introduction}

ArmSoM eMMC モジュールは、取り外し可能なシステム ストレージを提供します。 [Sige7S](./armsom-sige7s)。互換性のあるイメージをインストールしてフラッシュすると、オペレーティング システム、アプリケーション、ユーザー データが保存されます。ストレージの変更や別のシステム環境を準備する場合、モジュールはボードとは別に交換できます。

eMMCは、フラッシュメモリとストレージコントローラを1つのパッケージに統合しています。オペレーティング システムはブロック デバイスとしてアクセスします。アプリケーションはフラッシュを直接管理せずに、マウントされたファイルシステムを使用します。

<figure className="armsom-doc-figure">
  <a href="/img/accessories/armsom-emmc-module.png" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/armsom-emmc-module-optimized.webp')} alt="ArmSoM eMMC module: chip side on the left and connector side on the right" /></a>
  <figcaption>チップ側（左）と基板対基板コネクタ側（右）。</figcaption>
</figure>

<span id="doc-section-1" className="armsom-section-anchor" />

## 2。仕様 {#specifications}

| アイテム | 説明 |
| --- | --- |
| ブランド | ArmSoM |
| 製品オプション | 64GB eMMC モジュール |
| 接続 | Sige7S eMMC コネクタに差し込みます。モジュール上の 2 つの基板対基板コネクタ |
| 使用法 | システムの起動、アプリケーションのインストール、データの保存 |

:::tip
チップ容量
64GB は、リンクされた製品オプションの公称容量です。 Linux ツールでは容量が GiB で表示される場合があります。パーティショニングとファイルシステムのオーバーヘッドによっても、ファイルに使用できるスペースが減少します。

:::

<span id="doc-section-2" className="armsom-section-anchor" />

## 3。互換性 {#compatibility}

- ArmSoM Sige7S (Rockchip RK3588S)
- にリストされている Debian 12 および Ubuntu 22.04 イメージを含む Sige7S システム イメージを使用します。 [ボードのドキュメント](./armsom-sige7s).

<span id="doc-section-3" className="armsom-section-anchor" />

## 4。インストールと使用 {#installation-and-use}

### 4.1 モジュールをインストールします {#install-the-module}

1. モジュールを取り付ける前に、Sige7S をシャットダウンし、電源を切断し、接続されているケーブルを取り外します。
2. を使用して、eMMC コネクタを見つけます。 [Sige7S ハードウェア レイアウト](./armsom-sige7s#hardware-interface)。モジュールの下側にある両方のコネクタを、ボード上の対応するコネクタに合わせます。
3. モジュールが固定されるまで、コネクタ領域を均等に押します。電源を再接続する前に、両側が水平で完全に接続されていることを確認してください。

:::warning
 設置上の注意事項
通電中にモジュールを挿入または取り外しないでください。コネクタの位置が合っていない場合は、モジュールを無理に所定の位置に差し込むのではなく、方向を確認してください。指定された互換ボードでモジュールを使用してください。

:::

### 4.2 Wシステムイメージを書き込みます {#write-a-system-image}

Windows PC 上で、Sige7S システム イメージ、USB-A オス-オス データ ケーブル、ボードの電源、および Rockchip フラッシュ ツールを準備します。図に従ってください [Sige7S eMMC 書き込み指示](./armsom-sige7s#emmc-flashing) Maskrom または Loader モードに入り、RKDevTool でイメージを書き込みます。

USB-A ケーブルは、ボードの指定された USB 3.0 書き込みポートを PC に接続します。 USB Type-C ポートは電力を供給します。ポートとモード選択ピンの位置については、ボード ガイドを参照してください。

:::warning
 書き込みする前にバックアップしてください
システム イメージを書き込むと、ターゲット ストレージ上のデータが上書きされます。既存のファイルをバックアップし、Sige7S 用のイメージを使用してください。ツールが完了を報告するまで待ってから、電源またはデータ ケーブルを取り外します。

:::

書き込み後、シャットダウンして電源を切り、起動可能な microSD カードを取り外し、電源を入れて eMMC の起動を確認します。

### 4.3 Linux のストレージを確認してください {#check-storage-in-linux}

ボードのターミナルで次のコマンドを実行します。

```bash
lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS
findmnt -no SOURCE /
df -h /
```

`lsblk` ストレージデバイスとパーティションをリストします。 `findmnt` ルート ファイルシステムのソースを示します。 `df` 利用可能なスペースを報告します。ルート パーティションをその親デバイスと一致させます。 `lsblk` 実行中のシステムが保存されている場所を確認します。デバイスの番号付けは、イメージと接続されたストレージによって異なります。 eMMC が常にそうだとは思わないでください `mmcblk0`.

モジュールが検出されない場合は、電源を切り、最初に両方のコネクタを確認し、画像が Sige7S と一致することを確認します。起動に失敗した場合は、 [ボードのデバッグシリアルポート](./armsom-sige7s#debug-uart) ブート ログを検査します。

<span id="doc-section-4" className="armsom-section-anchor" />

## 5。サンプルを購入する {#purchase-samples}

ArmSoMタオバオ公式ストア: [https://item.taobao.com/item.htm?id=1102453604774&skuId=6323671086868](https://item.taobao.com/item.htm?id=1102453604774&skuId=6323671086868)

選択 **EMMC模块（64GB）** 製品ページにあります。ボードキットの場合は、モジュールを個別に注文する前に、その内容を確認してください。

OEM/ODM および一括問い合わせ: [sales@armsom.org](mailto:sales@armsom.org)
