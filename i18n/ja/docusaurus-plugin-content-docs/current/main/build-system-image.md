---
title: "構築と展開"
description: "ArmSoM SDK を使用して Linux および Android イメージを構築し、システムをバックアップしてアプリケーションを展開します。必要なシステムと導入ワークフローのガイドを選択してください。"
image: /img/armsom-social-card.png
slug: /build-system-image
toc_max_heading_level: 2
directory:
  armsom-sdk: {label: "armsom-sdk ユーザーマニュアル", summary: "ArmSoM SDK でボードを設定してビルドします。"}
  android-sdk: {label: "android-sdk ユーザーマニュアル", summary: "RK3576 用の Android 14 をビルドします。"}
  backup: {label: "システムのバックアップ", summary: "ボードの Debian を復元用イメージとして保存します。"}
  Deploy_application: {label: "アプリの導入", summary: "自動起動の設定または deb パッケージの作成を行います。"}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';

# 構築と展開 {#build-and-deploy}

対象 OS のイメージ作成、既存システムのバックアップ、アプリの導入方法を選べます。

## SDK とイメージのビルド {#1-sdks-and-image-builds}

<CategoryDocCards section="build-system-image" group="sdk" />

## バックアップとアプリの導入 {#2-backup-and-application-deployment}

<CategoryDocCards section="build-system-image" group="deployment" />
