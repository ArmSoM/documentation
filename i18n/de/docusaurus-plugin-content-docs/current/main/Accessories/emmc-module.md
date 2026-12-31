---
description: "ArmSoM 64GB eMMC Modul für Sige7S: Produktübersicht, Installation, Image-Flashing, Lagerkontrollen und Kaufinformationen."
keywords: [ArmSoM, Sige7S, RK3588S, eMMC, 64GB, storage module]
image: /img/accessories/armsom-emmc-module.png
sidebar_label: "eMMC Modul"
sidebar_position: 20
slug: /armsom-emmc-module
---

import useBaseUrl from '@docusaurus/useBaseUrl';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

# ArmSoM eMMC Modul {#armsom-emmc-module}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">Produkteinführung</a><a href="#specifications">Spezifikationen</a><a href="#compatibility">Kompatibilität</a><a href="#installation-and-use">Installation und Verwendung</a><a href="#purchase-samples">Kaufen Sie Muster</a></nav>

## 1. Produkteinführung {#product-introduction}

Das Modul ArmSoM eMMC bietet entfernbaren Systemspeicher für [Sige7S](./armsom-sige7s). Sobald es installiert und mit einem kompatiblen Image geflasht ist, speichert es das Betriebssystem, Anwendungen und Benutzerdaten. Das Modul kann separat von der Platine ausgetauscht werden, wenn der Speicher geändert oder eine andere Systemumgebung vorbereitet wird.

eMMC integriert Flash-Speicher und einen Speichercontroller in einem Paket. Das Betriebssystem greift als Blockgerät darauf zu; Anwendungen nutzen das gemountete Dateisystem, ohne den Flash direkt zu verwalten.

<figure className="armsom-doc-figure">
  <a href="/img/accessories/armsom-emmc-module.png" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/armsom-emmc-module-optimized.webp')} alt="ArmSoM eMMC module: chip side on the left and connector side on the right" /></a>
  <figcaption>Chipseite (links) und Board-to-Board-Steckerseite (rechts).</figcaption>
</figure>

<span id="doc-section-1" className="armsom-section-anchor" />

## 2. Spezifikationen {#specifications}

| Artikel | Beschreibung |
| --- | --- |
| Marke | ArmSoM |
| Produktoption | 64GB eMMC Modul |
| Verbindung | Wird an den Sige7S eMMC-Anschluss angeschlossen; zwei Board-to-Board-Anschlüsse am Modul |
| Nutzung | Systemstart, Anwendungsinstallation und Datenspeicherung |

:::tip
 Kapazität
64GB ist die Nennkapazität der verknüpften Produktoption. Linux-Tools können die Kapazität in GiB anzeigen; Partitionierung und Dateisystem-Overhead reduzieren auch den für Dateien verfügbaren Speicherplatz.

:::

<span id="doc-section-2" className="armsom-section-anchor" />

## 3. Kompatibilität {#compatibility}

- ArmSoM Sige7S (Rockchip RK3588S)
- Verwenden Sie ein Sige7S-Systemabbild, einschließlich der im aufgeführten Debian 12 und Ubuntu 22.04-Bilder [Board-Dokumentation](./armsom-sige7s).

<span id="doc-section-3" className="armsom-section-anchor" />

## 4. Installation und Verwendung {#installation-and-use}

### 4.1 Installieren Sie das Modul {#install-the-module}

1. Schalten Sie Sige7S aus, trennen Sie die Stromversorgung und ziehen Sie die angeschlossenen Kabel ab, bevor Sie das Modul installieren.
2. Suchen Sie den eMMC-Anschluss mit [Sige7S Hardware-Layout](./armsom-sige7s#hardware-interface). Richten Sie beide Anschlüsse an der Unterseite des Moduls an den passenden Anschlüssen auf der Platine aus.
3. Drücken Sie gleichmäßig über die Anschlussbereiche, bis das Modul sitzt. Überprüfen Sie, dass beide Seiten eben und vollständig eingerastet sind, bevor Sie die Stromversorgung wieder herstellen.

:::warning
Warnung Vorsichtsmaßnahmen bei der Installation
Setzen Sie das Modul nicht ein oder entfernen Sie es, während es mit Strom versorgt wird. Wenn die Anschlüsse nicht ausgerichtet sind, überprüfen Sie die Ausrichtung, anstatt das Modul mit Gewalt einzurasten. Verwenden Sie das Modul mit der angegebenen kompatiblen Platine.

:::

### 4.2 WRichten Sie ein Systemabbild ein {#write-a-system-image}

Bereiten Sie ein Sige7S-Systemabbild, ein USB-A-Stecker-zu-Stecker-Datenkabel, das Netzteil der Platine und die Rockchip-Flash-Tools auf einem Windows-PC vor. Befolgen Sie die Abbildungen [Sige7S eMMC Blinkanweisungen](./armsom-sige7s#emmc-flashing) um in den Maskrom- oder Loader-Modus zu wechseln und das Bild mit RKDevTool zu schreiben.

Das USB-A-Kabel verbindet den dafür vorgesehenen USB 3.0-Flash-Port des Boards mit dem PC. Der USB Typ-C-Anschluss liefert Strom; Informationen zu den Anschluss- und Modusauswahl-Pin-Positionen finden Sie im Platinenhandbuch.

:::warning
Warnung Sichern Sie vor dem Flashen
Durch das Schreiben eines Systemabbilds werden Daten auf dem Zielspeicher überschrieben. Sichern Sie vorhandene Dateien und verwenden Sie ein für Sige7S bestimmtes Image. Warten Sie, bis das Tool den Abschluss meldet, bevor Sie die Stromversorgung oder das Datenkabel trennen.

:::

Fahren Sie nach dem Flashen das Gerät herunter, trennen Sie es von der Stromversorgung, entfernen Sie alle bootfähigen microSD-Karten und schalten Sie es dann ein, um den eMMC-Bootvorgang zu überprüfen.

### 4.3 Speicher in Linux prüfen {#check-storage-in-linux}

Führen Sie im Terminal des Boards Folgendes aus:

```bash
lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS
findmnt -no SOURCE /
df -h /
```

`lsblk` listet Speichergeräte und Partitionen auf, `findmnt` zeigt die Quelle des Root-Dateisystems und `df` meldet den verfügbaren Platz. Ordnen Sie die Root-Partition ihrem übergeordneten Gerät zu `lsblk` um zu überprüfen, wo das laufende System gespeichert ist. Die Gerätenummerierung hängt vom Image und dem angeschlossenen Speicher ab. Gehen Sie nicht davon aus, dass eMMC immer ist `mmcblk0`.

Wenn das Modul nicht erkannt wird, schalten Sie es aus, überprüfen Sie zunächst beide Anschlüsse und vergewissern Sie sich dann, dass das Bild mit Sige7S übereinstimmt. Verwenden Sie bei einem Startfehler die [serielle Debug-Schnittstelle des Boards](./armsom-sige7s#debug-uart) um das Boot-Protokoll zu überprüfen.

<span id="doc-section-4" className="armsom-section-anchor" />

## 5. Kaufen Sie Muster {#purchase-samples}

<PurchaseLinks product="emmc-module" />

Bei OEM-/ODM-Anfragen wenden Sie sich an [sales@armsom.org](mailto:sales@armsom.org).

Wählen Sie auf der Produktseite **eMMC模块（64GB）** aus. Prüfen Sie bei einem Board-Kit vor einer separaten Bestellung, ob das Modul bereits enthalten ist. Für Großbestellungen können Sie ebenfalls die oben genannte E-Mail-Adresse nutzen.
