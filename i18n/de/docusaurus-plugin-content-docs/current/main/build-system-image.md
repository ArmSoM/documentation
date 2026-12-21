---
title: "Erstellen und bereitstellen"
description: "Erstellen Sie Linux- und Android-Images mit den ArmSoM-SDKs, sichern Sie dann Systeme und stellen Sie Anwendungen bereit. Wählen Sie einen Leitfaden für das System und den Bereitstellungsworkflow aus, den Sie benötigen."
image: /img/armsom-social-card.png
slug: /build-system-image
toc_max_heading_level: 2
directory:
  armsom-sdk: {label: "Benutzerhandbuch für armsom-sdk", summary: "Board konfigurieren und das Image mit dem ArmSoM SDK erstellen."}
  android-sdk: {label: "Benutzerhandbuch für android-sdk", summary: "Android-14-Firmware für RK3576 kompilieren."}
  backup: {label: "System sichern", summary: "Das Debian-System als wiederherstellbares Image speichern."}
  Deploy_application: {label: "App bereitstellen", summary: "Autostart einrichten oder ein deb-Paket erstellen."}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';

# Erstellen und bereitstellen {#build-and-deploy}

Erstellen Sie ein Systemabbild, sichern Sie das laufende System oder stellen Sie eine Anwendung bereit.

## SDKs und Systemabbilder {#1-sdks-and-image-builds}

<CategoryDocCards section="build-system-image" group="sdk" />

## Sicherung und Bereitstellung {#2-backup-and-application-deployment}

<CategoryDocCards section="build-system-image" group="deployment" />
