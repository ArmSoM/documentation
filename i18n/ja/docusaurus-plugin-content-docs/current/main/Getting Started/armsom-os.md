---
description: "ArmSoM OS の公式イメージの選び方、Debian 12 と Ubuntu 22.04 LTS での周辺機器とカメラの設定、リリース予定と各バージョンの更新履歴を紹介します。"
keywords: [ArmSoM OS, 公式イメージ, 更新履歴, Debian 12, Ubuntu 22.04 LTS, armsom-overlay, armsom-camera]
image: /img/armsom-social-card.png
sidebar_label: "公式イメージと更新履歴"
sidebar_position: 1
slug: /getting-start/armsom-os
toc_max_heading_level: 3
---

import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM 公式イメージと更新履歴

ArmSoM の公式イメージは、ボードの機種ごとにビルドしたシステムイメージです。お使いの機種に合ったイメージをダウンロードして書き込むと、OS を起動して周辺機器の設定やアプリケーション開発を始められます。ArmSoM は **2026 年 12 月**に第 1 世代の ArmSoM OS イメージを公開する予定です。以降の更新内容もこのページに掲載します。

<nav className="armsom-doc-shortcuts" aria-label="公式イメージのページ内リンク"><a href="#choose">選択とダウンロード</a><a href="#tools">周辺機器とカメラ</a><a href="#schedule">リリース予定</a><a href="#changelog">更新履歴</a></nav>

## ArmSoM OS とは {#armsom-os}

**ArmSoM OS** は、ArmSoM が自社の開発ボードとシステムオンモジュール向けにカスタマイズした Linux OS です。ボード固有のドライバー、マルチメディア機能、よく使うツールを搭載しています。ArmSoM チームは主に [ArmSoM Linux SDK](../build_and_deploy/armsom-sdk.md) を使って公式イメージをビルドし、公開しています。

現在は **Debian 12** と **Ubuntu 22.04 LTS** を中心にサポートしています。どちらも `armsom-overlay` のグラフィカルな設定メニューで周辺機器を設定できます。今後は **Debian 13** と **Ubuntu 24.04 LTS** にも対応する予定です。

<figure className="armsom-doc-figure">
  <img src={useBaseUrl('/img/getting-started/armsom-os-desktop.webp')} alt="SiGE5 で動作する ArmSoM OS Debian 12 の GNOME デスクトップ" width="1920" height="1080" style={{height: 'auto'}} />
  <figcaption>ArmSoM OS Debian 12 · GNOME デスクトップ · SiGE5</figcaption>
</figure>

### イメージの選択とダウンロード {#choose}

[製品ドキュメント](../products.md)でボードの型番を選び、「リソース」の公式イメージの項目を開きます。システムオンモジュールを使う場合は、キャリアボードの型番も確認してください。プロジェクトで必要なパッケージに合わせて OS を選びます。ファイル名に含まれるコードネームでディストリビューションのバージョンを識別できます。

| OS | コードネーム | armsom-overlay |
| --- | :---: | :---: |
| **ArmSoM OS Debian 12** | `bookworm` | メニューから設定可能 |
| **ArmSoM OS Ubuntu 22.04 LTS** | `jammy` | メニューから設定可能 |

- **デスクトップ版（GNOME / XFCE）** は、ディスプレイを接続して GUI アプリを使う場合に適しています。Cheese や guvcview でカメラの撮影モードを切り替える場合は、ArmSoM OS Debian 12 のデスクトップ版を選んでください。
- **コマンドライン版（Server / CLI）** は、SSH での端末管理、バックグラウンドサービスの運用、カメラ映像の取り込みに適しています。

ボードごとに選べる OS とデスクトップ環境は、[製品別のダウンロードフォルダー](./1.cloud-disk.md#doc-section-1)で確認してください。ダウンロード後は[イメージのファイル名](./1.cloud-disk.md#doc-section-4)を確認し、[イメージの書き込み](./2.flash-img.md)と[初回ログイン](./4.board-startup.md)の手順に進みます。

### 周辺機器の設定とカメラアプリ {#tools}

デスクトップの端末、SSH セッション、シリアル端末のいずれかで `sudo armsom-overlay` を実行すると、対話式の設定メニューが開きます。サーバー版でも利用できます。選択できるインターフェースと周辺機器はボードによって異なります。

<div className="cards">
  <Link className="card card-link" to="/advanced-manual/overlay#menu-config">
    <img src={useBaseUrl('/img/getting-started/armsom-overlay-menu.webp')} alt="CM5 の armsom-overlay 周辺機器設定メニュー" width="1575" height="836" loading="lazy" style={{width: '100%', height: 'auto', aspectRatio: '16 / 9', objectFit: 'contain', borderRadius: '6px'}} />
    <strong style={{margin: '0.75rem 0 0.35rem'}}>armsom-overlay · 周辺機器の設定</strong>
    <p>端末のメニューからカメラ、ディスプレイ、40 ピンヘッダーの機能を選びます。保存して再起動すると設定が反映されます。</p>
    <span className="preview-text-link">周辺機器の設定手順を見る →</span>
  </Link>
  <Link className="card card-link" to="/advanced-manual/armsom-camera">
    <img src={useBaseUrl('/img/advanced_manual/armsom-camera/cheese-fullscreen.webp')} alt="CM7S の Debian 12 デスクトップで Cheese に表示したカメラ映像" width="1152" height="632" loading="lazy" style={{width: '100%', height: 'auto', aspectRatio: '16 / 9', objectFit: 'contain', borderRadius: '6px'}} />
    <strong style={{margin: '0.75rem 0 0.35rem'}}>armsom-camera · カメラアプリ</strong>
    <p>コマンドラインでカメラの選択、モードの切り替え、静止画や動画の撮影ができます。画像は Debian 12 のデスクトップでの Cheese のプレビューです。</p>
    <span className="preview-text-link">カメラの使い方を見る →</span>
  </Link>
</div>

たとえば MIPI カメラを使うには、接続先のインターフェースとカメラモジュールをメニューで選び、設定を保存して再起動します。カメラ用ソフトウェアを搭載した RK3576、RK3588、RK3588S ボードでは、[`armsom-camera list`](../Advanced%20Manual/2.armsom-camera.md#server-list) を実行すると、認識されたカメラと対応する解像度、フレームレートを確認できます。

## イメージのリリース予定 {#schedule}

ArmSoM は **2026 年 12 月**から、公式イメージを世代ごとにリリースする予定です。更新のたびに、対応ボード、新機能、不具合の修正、既知の問題、アップグレード方法をこのページに新しい順に掲載します。

- **メジャーリリース**は年 1 回を予定しています。第 1 世代は **V1.0**、第 2 世代は **V2.0** から始まります。
- **マイナーリリース**（**V1.1**、**V1.2** など）は、対応ハードウェアの追加、ツールの改善、不具合の修正などが必要になった時点で随時公開します。

イメージと Linux ディストリビューションのバージョン番号は別々に管理します。たとえば、ArmSoM OS Debian 12 と ArmSoM OS Ubuntu 22.04 LTS は、どちらも第 1 世代の初版を **V1.0** とします。

## イメージの更新履歴 {#changelog}

### V1.0 · 第 1 世代の公式イメージ {#v1-0}

**2026 年 12 月公開予定**

| 項目 | 初版の予定内容 |
| --- | --- |
| ベース OS | ArmSoM OS Debian 12、ArmSoM OS Ubuntu 22.04 LTS |
| 周辺機器の設定 | [armsom-overlay](./14.overlay.md#menu-config) を搭載。起動設定ファイルを直接編集せずに、デスクトップの端末、SSH、シリアル端末から周辺機器を設定できます。 |
| カメラアプリ | [armsom-camera](../Advanced%20Manual/2.armsom-camera.md#server-cli) を搭載。ディスプレイを接続せずに静止画や動画を撮影できます。 |
| 開発とカスタマイズ | [ArmSoM Linux SDK](../build_and_deploy/armsom-sdk.md) でカーネル、デバイスツリー、ルートファイルシステムをカスタマイズできます。 |

対応ボード、各ボードのカーネルバージョン、アップグレード方法は正式リリース時に掲載します。今すぐインストールする場合は、[ArmSoM の Google ドライブ](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56?usp=drive_link)からお使いの機種向けの公開済みイメージをダウンロードしてください。
