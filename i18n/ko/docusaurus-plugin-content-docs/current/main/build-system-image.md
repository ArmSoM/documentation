---
title: "빌드 및 배포"
description: "ArmSoM SDK를 사용하여 Linux 및 Android 이미지를 구축한 다음 시스템을 백업하고 애플리케이션을 배포하세요. 필요한 시스템 및 배포 워크플로에 대한 가이드를 선택하세요."
image: /img/armsom-social-card.png
slug: /build-system-image
toc_max_heading_level: 2
directory:
  armsom-sdk: {label: "armsom-sdk 사용 설명서", summary: "ArmSoM SDK로 보드를 설정하고 이미지를 빌드합니다."}
  android-sdk: {label: "android-sdk 사용 설명서", summary: "RK3576용 Android 14 펌웨어를 빌드합니다."}
  backup: {label: "시스템 백업", summary: "보드의 Debian을 복구 이미지로 저장합니다."}
  Deploy_application: {label: "앱 배포", summary: "자동 시작을 설정하거나 deb 패키지를 만듭니다."}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';

# 빌드 및 배포 {#build-and-deploy}

대상 시스템 이미지를 빌드하거나 기존 시스템을 백업하고 앱을 배포하세요.

## SDK 및 이미지 빌드 {#1-sdks-and-image-builds}

<CategoryDocCards section="build-system-image" group="sdk" />

## 백업 및 앱 배포 {#2-backup-and-application-deployment}

<CategoryDocCards section="build-system-image" group="deployment" />
