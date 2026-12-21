---
title: "android-sdk ユーザーマニュアル"
description: "GitHub Releases から ArmSoM RK3576 Android 14 SDK を取得し、分割アーカイブを抽出し、ボードを構成し、ファームウェアをビルドします。"
keywords: [ArmSoM, Rockchip, RK3576, Android 14, Android SDK, CM5IO, Sige5]
image: /img/armsom-social-card.png
sidebar_label: "android-sdk ユーザーマニュアル"
slug: /advanced-manual/sdk-build
sidebar_position: 2
---

# android-sdk ユーザーマニュアル {#2-android-sdk-usage}

ArmSoM は、すべての製品に対して Linux および Android の SDK を提供します。これらの SDK は通常、GitHub でホストされています。このガイドでは、ArmSoM-CM5-IO を例として、SDK ファームウェアを入手してコンパイルする方法を示します。を参照してください。 [SDK リポジトリの README](https://github.com/ArmSoM/rk3576-andriod-sdk/blob/main/README.md)。 SDK は GitHub Releases 経由で分割圧縮パッケージとしてリリースされ、次のすべてのコマンドは Linux 開発ホスト上で実行されます。

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">2.1 SDK をダウンロードする</a><a href="#doc-section-2">2.2 SDKを抽出する</a><a href="#doc-section-3">2.3 ターゲットボードの設定</a><a href="#doc-section-4">2.4 SDK をビルドする</a><a href="#doc-section-5">2.5 トラブルシューティング</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 2.1 SDK をダウンロードする {#21-download-the-sdk}

を開きます [rk3576_Android14RKR6 リリース](https://github.com/ArmSoM/rk3576-andriod-sdk/releases/tag/rk3576_Android14RKR6) そして拡大します **資産**。すべての 56 SDK パーツを次からダウンロードします。 `rk3576_Android14RKR6.tar.bz2.aa` を通して `rk3576_Android14RKR6.tar.bz2.cd`を同じディレクトリにコピーします。元のファイル名を保持します。

:::tip

分割されたアーカイブ アセットをダウンロードします。自動的に生成された **ソースコード（zip）** そして **ソースコード (tar.gz)** アーカイブは SDK を置き換えるものではありません。

:::

<span id="doc-section-2" className="armsom-section-anchor" />

## 2.2 SDKを抽出する {#22-extract-the-sdk}

ダウンロードしたすべてのパーツを含むディレクトリで、それらを連結して抽出します。

```bash
cat rk3576_Android14RKR6.tar.bz2.* | tar xj
```

使用する `.*` を含める `.a*`, `.b*`、そして `.c*` 部品。のみを使用する `.a*` 後の部分が省略され、抽出が失敗する原因となります。

抽出した SDK ルートを入力します。 README では次のディレクトリ名が使用されています。実際に抽出されたディレクトリの名前が異なる場合は、それを置き換えます。

```bash
cd rk3576_android14
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 2.3 ターゲットボードの設定 {#23-configure-the-target-board}

SDK には共通の RK3576 コードが含まれています。ビルド構成時に一致するボード ターゲットを選択します。

README には、CM5IO パッチの適用についても説明されています。 SDK バージョンに別の CM5IO パッチ セットが必要な場合は、一致するパッチを取得し、SDK ルートから適用します。

```bash
git am /path/to/your/patches/*.patch
```

交換する `/path/to/your/patches/` 実際のパッチディレクトリを使用します。上にリンクされているリリースには現在、SDK アーカイブ部分のみが含まれており、個別のパッチは添付されていません。これらのパッチが必要な場合は、ArmSoM までお問い合わせください。 [SDKフォーラム](https://forum.armsom.org/tag/sdk).

<span id="doc-section-4" className="armsom-section-anchor" />

## 2.4 SDK をビルドする {#24-build-the-sdk}

SDK ルートからビルド環境を初期化し、ターゲット選択メニューを開きます。

```bash
source build/envsetup.sh
lunch
```

CM5IO の場合は、その **ユーザーデバッグ** ターゲット。別のボードの場合は、対応するターゲットを選択します。次に、README に記載されているビルド コマンドを実行します。

```bash
./build.sh -AUKup
```

<span id="doc-section-5" className="armsom-section-anchor" />

## 2.5 トラブルシューティング {#25-troubleshooting}

- 抽出に失敗した場合は、同じリリースのすべての 56 パーツが完全にダウンロードされていること、およびコマンドにすべてのパーツが含まれていることを確認してください。
- パッチの適用に失敗した場合は、パッチが SDK のバージョンおよびボードと一致していることを確認してください。
- ビルドが失敗した場合は、エラー出力を保持し、選択した状態を維持します。 `lunch` ターゲットを選択してから、既知の問題を検索するか、ヘルプを求めてください。 [SDKフォーラム](https://forum.armsom.org/tag/sdk).

更新された SDK リリースと手順については、以下を参照してください。 [リポジトリの README](https://github.com/ArmSoM/rk3576-andriod-sdk/blob/main/README.md) そして [リリースページ](https://github.com/ArmSoM/rk3576-andriod-sdk/releases).
