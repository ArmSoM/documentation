---
title: "Erste Schritte"
description: "Lernen Sie ArmSoM OS kennen, ein Debian-basiertes Linux-System, das vom ArmSoM-Team angepasst wurde. Beginnen Sie mit dem Image-Flashen, dem ersten Start, der Vernetzung, der Systemkonfiguration und der Anwendungsentwicklung."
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

Prüfen Sie zunächst das Board-Modell. In vier Schritten installieren Sie das System und melden sich an.

## Erster Start {#1-preparation-and-first-boot}

<CategoryDocCards section="getting-start" group="setup" />

<details className="directory-os">
<summary>ArmSoM OS und die Desktop-Umgebung</summary>

**ArmSoM OS** basiert auf Debian und wird von ArmSoM für seine Einplatinencomputer und System-on-Modules gepflegt. Es enthält boardspezifische Treiber, Multimedia-Komponenten und [ArmSoM Kamera](./Advanced%20Manual/2.armsom-camera.md). In aktuellen Images für **Debian 12** und **Ubuntu 22.04** aus dem ArmSoM SDK ist [armsom-overlay](./Getting%20Started/14.overlay.md) zur Konfiguration von Peripheriegeräten im Terminal vorinstalliert.

Wählen Sie abhängig von den verfügbaren Images Ihres Produkts einen GNOME- oder XFCE-Desktop oder eine Server-Edition und installieren Sie Software mit APT für Lernen, eingebettete Entwicklung, Multimedia-Anwendungen und Dienstbereitstellung. Entwickler können mit Open Source auch den Kernel, den Gerätebaum und das Root-Dateisystem anpassen [ArmSoM SDK](./build_and_deploy/armsom-sdk.md).

<figure>
  <img src={useBaseUrl('/img/getting-started/armsom-os-desktop.webp')} alt="GNOME-Desktop von ArmSoM OS auf dem SiGE5" width="1920" height="1080" loading="lazy" />
  <figcaption className="armsom-image-caption">ArmSoM OS · Debian 12 · GNOME</figcaption>
</figure>

</details>

## Verbindungen und Dateiübertragung {#2-connection-and-file-transfer}

<CategoryDocCards section="getting-start" group="connection" />

## Systemkonfiguration und Updates {#3-system-configuration-and-updates}

<CategoryDocCards section="getting-start" group="system" />

## Entwicklung und Serienhandbücher {#4-development-and-series-guides}

<CategoryDocCards section="getting-start" group="development" />
