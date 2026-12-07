---
title: "はじめに"
description: "ArmSoM チームによってカスタマイズされた Debian ベースの Linux システムである ArmSoM OS をご紹介します。イメージのフラッシュ、初回起動、ネットワーク、システム構成、アプリケーション開発を始めましょう。"
image: /img/armsom-social-card.png
slug: /getting-start
toc_max_heading_level: 2
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';
import useBaseUrl from '@docusaurus/useBaseUrl';

# はじめに {#getting-started}

**ArmSoM OS** は、Debian ベースのオペレーティング システムであり、ArmSoM チームによってシングルボード コンピューターおよびシステム オン モジュール用にカスタマイズおよび保守されています。ボード固有のドライバー、マルチメディア コンポーネント、およびツールなどを統合します。 [アームサムオーバーレイ](./Getting%20Started/14.overlay.md) そして [ArmSoM カメラアプリケーション](./Advanced%20Manual/2.armsom-camera.md) 周辺機器の構成とアプリケーション開発を簡素化します。

製品で利用可能なイメージに応じて、GNOME または XFCE デスクトップ、またはサーバー エディションを選択し、学習、組み込み開発、マルチメディア アプリケーション、およびサービス展開用に APT を備えたソフトウェアをインストールします。開発者は、オープンソースを使用してカーネル、デバイス ツリー、ルート ファイルシステムをカスタマイズすることもできます。 [アームサムSDK](https://github.com/ArmSoM/manifests).

<figure style={{maxWidth: '860px', margin: '1.5rem auto'}}>
  <img src={useBaseUrl('/img/getting-started/armsom-os-desktop.webp')} alt="ArmSoM OS Debian 12 XFCE desktop running on CM7S" width="1920" height="1080" style={{width: '100%', height: 'auto', borderRadius: '12px'}} />
  <figcaption className="armsom-image-caption">ArmSoM OS デスクトップ: Debian 12 · XFCE</figcaption>
</figure>

最初のセットアップでは、製品ドキュメントから一致するイメージを選択し、以下の「準備と初回起動」に従ってイメージをフラッシュし、ログインします。必要に応じて、接続、メンテナンス、および開発ガイドを参照してください。

## 1。準備と最初の起動 {#1-preparation-and-first-boot}

<CategoryDocCards section="getting-start" group="setup" />

## 2。接続とファイル転送 {#2-connection-and-file-transfer}

<CategoryDocCards section="getting-start" group="connection" />

## 3。システム構成とアップデート {#3-system-configuration-and-updates}

<CategoryDocCards section="getting-start" group="system" />

## 4。開発およびシリーズガイド {#4-development-and-series-guides}

<CategoryDocCards section="getting-start" group="development" />
