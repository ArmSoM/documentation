---
title: "はじめに"
description: "ArmSoM チームによってカスタマイズされた Debian ベースの Linux システムである ArmSoM OS をご紹介します。イメージのフラッシュ、初回起動、ネットワーク、システム構成、アプリケーション開発を始めましょう。"
image: /img/armsom-social-card.png
slug: /getting-start
toc_max_heading_level: 2
directory:
  cloud-disk: {label: "イメージ取得", summary: "ボード別に選択"}
  flash-img: {label: "書き込み", summary: "SD または eMMC へ"}
  name: {label: "アカウント確認", summary: "ユーザー名とパスワード"}
  board-startup: {label: "起動とログイン", summary: "電源を入れてログイン"}
  startup-network: {label: "ネットワーク", summary: "Wi-Fi 接続と固定 IP の設定"}
  vnc-connect: {label: "VNC デスクトップ", summary: "ボードの画面を遠隔操作"}
  file-cross-trans: {label: "ファイル転送", summary: "SSH または NFS で転送"}
  apt-update-sourcelist: {label: "APT ソース", summary: "パッケージリストの更新とエラー対処"}
  apt-update-kernel-packet: {label: "カーネル更新", summary: "オンラインまたはオフラインで導入"}
  armbian-config-tool: {label: "システム設定", summary: "armbian-config で設定を変更"}
  config-file_and_device-tree: {label: "デバイスツリー", summary: "起動引数との関係を確認"}
  check-board-information: {label: "システム情報", summary: "CPU・温度・ストレージを確認"}
  overlay: {label: "オーバーレイ", summary: "必要な周辺機器を有効化"}
  ubuntu-rockchip: {label: "Ubuntu Rockchip", summary: "Ubuntu ファームウェアのビルドと書き込み"}
  gcc-compile: {label: "GCC", summary: "C のコンパイルとリモート開発の設定"}
  windows-on-arm-cm5-io: {label: "Windows on Arm", summary: "CM5-IO に Windows 11 をインストール"}
  sige-family-started: {label: "Sige マニュアル", summary: "電源・書き込み・端子を確認"}
  aim-family-started: {label: "AIM マニュアル", summary: "電源・書き込み・端子を確認"}
  allegro-to-altium: {label: "PCB インポート", summary: "Allegro から Altium Designer に取り込み"}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';
import useBaseUrl from '@docusaurus/useBaseUrl';

# はじめに {#getting-started}

ボードの型番を確認してから、次の 4 ステップでシステムをインストールし、ログインします。

## 初回起動 {#1-preparation-and-first-boot}

<CategoryDocCards section="getting-start" group="setup" />

<details className="directory-os">
<summary>ArmSoM OS とデスクトップ環境について</summary>

**ArmSoM OS** は、ArmSoM が自社のシングルボードコンピューターとシステムオンモジュール向けに開発・保守している Debian ベースの OS です。ボード固有のドライバー、マルチメディア機能、[ArmSoM カメラ](./Advanced%20Manual/2.armsom-camera.md)を搭載しています。新しい ArmSoM SDK でビルドした **Debian 12** と **Ubuntu 22.04** のイメージには、端末から周辺機器を設定できる [armsom-overlay](./Getting%20Started/14.overlay.md) がプリインストールされています。

製品で利用可能なイメージに応じて、GNOME または XFCE デスクトップ、またはサーバー エディションを選択し、学習、組み込み開発、マルチメディア アプリケーション、およびサービス展開用に APT を備えたソフトウェアをインストールします。開発者は、オープンソースを使用してカーネル、デバイス ツリー、ルート ファイルシステムをカスタマイズすることもできます。 [ArmSoM SDK](./build_and_deploy/armsom-sdk.md).

<figure>
  <img src={useBaseUrl('/img/getting-started/armsom-os-desktop.webp')} alt="SiGE5 上の ArmSoM OS の GNOME デスクトップ" width="1920" height="1080" loading="lazy" />
  <figcaption className="armsom-image-caption">ArmSoM OS · Debian 12 · GNOME</figcaption>
</figure>

</details>

## 接続とファイル転送 {#2-connection-and-file-transfer}

<CategoryDocCards section="getting-start" group="connection" />

## システム設定と更新 {#3-system-configuration-and-updates}

<CategoryDocCards section="getting-start" group="system" />

## 開発とシリーズ別ガイド {#4-development-and-series-guides}

<CategoryDocCards section="getting-start" group="development" />
