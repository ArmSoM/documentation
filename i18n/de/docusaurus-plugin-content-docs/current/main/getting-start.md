---
title: "Erste Schritte"
description: "Lernen Sie ArmSoM OS Debian 12 und ArmSoM OS Ubuntu 22.04 LTS kennen. Wählen Sie ein Image, starten Sie Ihr Board und richten Sie Netzwerk und Peripherie ein."
image: /img/armsom-social-card.png
slug: /getting-start
toc_max_heading_level: 2
directory:
  cloud-disk: {label: "Image laden", summary: "Passendes Modell wählen"}
  flash-img: {label: "Image schreiben", summary: "Auf SD oder eMMC"}
  name: {label: "Zugangsdaten", summary: "Benutzer und Passwort prüfen"}
  board-startup: {label: "Start und Login", summary: "Einschalten und anmelden"}
  startup-network: {label: "Netzwerk", summary: "WLAN und statische IP einrichten"}
  vnc-connect: {label: "VNC-Desktop", summary: "Aus der Ferne auf den Desktop zugreifen"}
  file-cross-trans: {label: "Dateitransfer", summary: "Dateien per SSH oder NFS übertragen"}
  apt-update-sourcelist: {label: "APT-Quellen", summary: "Paketlisten aktualisieren und Fehler beheben"}
  apt-update-kernel-packet: {label: "Kernel-Updates", summary: "Kernelpakete online oder offline installieren"}
  armbian-config-tool: {label: "Systemeinstellungen", summary: "Board mit armbian-config einrichten"}
  config-file_and_device-tree: {label: "Gerätebaum", summary: "Bootparameter und Gerätebaum verstehen"}
  check-board-information: {label: "Systeminformationen", summary: "CPU, Temperatur und Speicher prüfen"}
  overlay: {label: "Overlays", summary: "Peripherie nach Bedarf aktivieren"}
  ubuntu-rockchip: {label: "Ubuntu Rockchip", summary: "Ubuntu-Firmware bauen und flashen"}
  gcc-compile: {label: "GCC", summary: "C kompilieren und Fernentwicklung einrichten"}
  windows-on-arm-cm5-io: {label: "Windows on Arm", summary: "Windows 11 auf CM5-IO installieren"}
  sige-family-started: {label: "Sige-Handbuch", summary: "Stromversorgung, Flashen und Schnittstellen"}
  aim-family-started: {label: "AIM-Handbuch", summary: "Stromversorgung, Flashen und Schnittstellen"}
  allegro-to-altium: {label: "PCB-Import", summary: "Allegro-Dateien in Altium Designer importieren"}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';
import useBaseUrl from '@docusaurus/useBaseUrl';

# Erste Schritte {#getting-started}

Prüfen Sie zunächst das Board-Modell und [wählen Sie das passende ArmSoM OS-Image](./Getting%20Started/armsom-os.md). In den folgenden vier Schritten installieren Sie das System und melden sich an.

## Erster Start {#1-preparation-and-first-boot}

<CategoryDocCards section="getting-start" group="setup" />

<details className="directory-os">
<summary>ArmSoM OS und die Desktop-Umgebung</summary>

**ArmSoM OS** ist ein Linux-Betriebssystem für die Einplatinencomputer und System-on-Modules von ArmSoM. Es enthält boardspezifische Treiber, Multimedia-Komponenten und die [ArmSoM-Kameraanwendung](./Advanced%20Manual/2.armsom-camera.md). Sowohl unter **ArmSoM OS Debian 12** als auch unter **ArmSoM OS Ubuntu 22.04 LTS** können Sie Peripheriegeräte über das interaktive Menü von [armsom-overlay](./Getting%20Started/14.overlay.md#menu-config) konfigurieren.

Je nach Board stehen Images mit GNOME oder XFCE sowie Server-Images zur Verfügung. Installieren Sie die benötigte Software mit APT. Mit dem quelloffenen [ArmSoM Linux SDK](./build_and_deploy/armsom-sdk.md) können Sie den Kernel, den Gerätebaum und das Root-Dateisystem anpassen.

<figure>
  <img src={useBaseUrl('/img/getting-started/armsom-os-desktop.webp')} alt="GNOME-Desktop von ArmSoM OS auf dem SiGE5" width="1920" height="1080" loading="lazy" />
  <figcaption className="armsom-image-caption">ArmSoM OS Debian 12 · GNOME</figcaption>
</figure>

</details>

## Verbindungen und Dateiübertragung {#2-connection-and-file-transfer}

<CategoryDocCards section="getting-start" group="connection" />

## Systemkonfiguration und Updates {#3-system-configuration-and-updates}

<CategoryDocCards section="getting-start" group="system" />

## Entwicklung und Serienhandbücher {#4-development-and-series-guides}

<CategoryDocCards section="getting-start" group="development" />
