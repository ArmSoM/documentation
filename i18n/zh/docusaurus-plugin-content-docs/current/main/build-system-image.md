---
title: 系统构建与部署
description: "使用 ArmSoM SDK 构建 Linux 与 Android 系统镜像，并了解系统备份和应用部署方法。根据目标系统和开发需求，选择对应指南。"
image: /img/armsom-social-card.png
slug: /build-system-image
toc_max_heading_level: 2
directory:
  armsom-sdk: {label: "armsom-sdk 使用手册", summary: "使用 ArmSoM SDK 配置开发板并编译镜像。"}
  android-sdk: {label: "android-sdk 使用手册", summary: "为 RK3576 编译 Android 14 固件。"}
  backup: {label: "备份系统", summary: "将板端 Debian 系统保存为可恢复的镜像。"}
  Deploy_application: {label: "部署应用", summary: "配置开机自启，或制作 deb 软件包。"}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';

# 系统构建与部署

选择目标系统编译镜像，或直接在已有系统上备份和部署应用。

## SDK 与镜像构建 {#1-sdk-与镜像构建}

<CategoryDocCards section="build-system-image" group="sdk" />

## 备份与应用部署 {#2-备份与应用部署}

<CategoryDocCards section="build-system-image" group="deployment" />
