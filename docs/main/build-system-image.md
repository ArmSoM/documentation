---
title: Build and Deploy
description: "Build Linux and Android images with the ArmSoM SDKs, then back up systems and deploy applications. Select a guide for the system and deployment workflow you need."
image: /img/armsom-social-card.png
slug: /build-system-image
toc_max_heading_level: 2
directory:
  armsom-sdk: {label: "armsom-sdk User Manual", summary: "Configure the board and compile an image with the ArmSoM SDK."}
  android-sdk: {label: "android-sdk User Manual", summary: "Compile Android 14 firmware for RK3576."}
  backup: {label: "Back up the system", summary: "Save the board’s Debian system as a restorable image."}
  Deploy_application: {label: "Deploy an app", summary: "Start an app at boot or create a deb package."}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';

# Build and Deploy

Build an image for your target system, back up a running system or deploy an application.

## SDKs and image builds {#1-sdks-and-image-builds}

<CategoryDocCards section="build-system-image" group="sdk" />

## Backup and app deployment {#2-backup-and-application-deployment}

<CategoryDocCards section="build-system-image" group="deployment" />
