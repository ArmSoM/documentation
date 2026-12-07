---
title: "Erste Schritte"
description: "Lernen Sie ArmSoM OS kennen, ein Debian-basiertes Linux-System, das vom ArmSoM-Team angepasst wurde. Beginnen Sie mit dem Image-Flashen, dem ersten Start, der Vernetzung, der Systemkonfiguration und der Anwendungsentwicklung."
image: /img/armsom-social-card.png
slug: /getting-start
toc_max_heading_level: 2
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';
import useBaseUrl from '@docusaurus/useBaseUrl';

# Erste Schritte {#getting-started}

**ArmSoM Betriebssystem** ist ein Debian-basiertes Betriebssystem, das vom ArmSoM-Team für seine Einplatinencomputer und System-on-Modules angepasst und gewartet wird. Es integriert platinenspezifische Treiber, Multimedia-Komponenten und Tools wie [Armsom-Overlay](./Getting%20Started/14.overlay.md) und [ArmSoM Kameraanwendungen](./Advanced%20Manual/2.armsom-camera.md) zur Vereinfachung der Peripheriekonfiguration und Anwendungsentwicklung.

Wählen Sie abhängig von den verfügbaren Images Ihres Produkts einen GNOME- oder XFCE-Desktop oder eine Server-Edition und installieren Sie Software mit APT für Lernen, eingebettete Entwicklung, Multimedia-Anwendungen und Dienstbereitstellung. Entwickler können mit Open Source auch den Kernel, den Gerätebaum und das Root-Dateisystem anpassen [armom-sdk](https://github.com/ArmSoM/manifests).

<figure style={{maxWidth: '860px', margin: '1.5rem auto'}}>
  <img src={useBaseUrl('/img/getting-started/armsom-os-desktop.webp')} alt="ArmSoM OS Debian 12 XFCE desktop running on CM7S" width="1920" height="1080" style={{width: '100%', height: 'auto', borderRadius: '12px'}} />
  <figcaption className="armsom-image-caption">ArmSoM Betriebssystem-Desktop: Debian 12 · XFCE</figcaption>
</figure>

Wählen Sie für Ihr erstes Setup ein passendes Image aus Ihrer Produktdokumentation aus und befolgen Sie dann die nachstehenden Schritte „Vorbereitung und erster Start“, um es zu flashen und sich anzumelden. Lesen Sie bei Bedarf die Verbindungs-, Wartungs- und Entwicklungshandbücher.

## 1. Vorbereitung und erster Start {#1-preparation-and-first-boot}

<CategoryDocCards section="getting-start" group="setup" />

## 2. Verbindung und Dateiübertragung {#2-connection-and-file-transfer}

<CategoryDocCards section="getting-start" group="connection" />

## 3. Systemkonfiguration und Updates {#3-system-configuration-and-updates}

<CategoryDocCards section="getting-start" group="system" />

## 4. Entwicklungs- und Serienhandbücher {#4-development-and-series-guides}

<CategoryDocCards section="getting-start" group="development" />
