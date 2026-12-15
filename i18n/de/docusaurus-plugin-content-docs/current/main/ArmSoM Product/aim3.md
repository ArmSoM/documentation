---
title: "ArmSoM AIM3 | Dokumentation zum Rechenmodul RK3568B2"
image: /img/armsom-social-card.png
description: "ArmSoM-AIM3"
keywords: [armsom, armsom-aim3, RK3568  Development Boards, RK3568 Core borad, rockchip]
sidebar_label: "AIM3"
sidebar_position: 3
slug: /armsom-aim3
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import ProductIntro from '@site/src/components/ProductIntro';

<span id="aim3-product-overview" className="armsom-section-anchor" />

<ProductIntro model="aim3" title="AIM3 Produktübersicht" />

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Übersicht {#overview}
ArmSoM-AIM3 ist ein Allzweck-System-on-Chip (SoC) der mittleren bis oberen Preisklasse mit hoher Leistung und geringem Stromverbrauch. Es basiert auf der 22nm-Prozesstechnologie und integriert:
- Quad-Core-ARM-Cortex-A55-CPU @ 2GHz
- ARM Mali G52 GPU
- NPU unterstützt INT8/INT16/FP16/BFP16 mit 1 TOPS@INT8 Rechenleistung
- Erweiterte Videoverarbeitungseinheit, die Folgendes unterstützt:
  - 4Kp60 H.265/VP9-Dekodierung
  - 1080p60 H.264 Kodierung

### Wichtige Spezifikationen {#key-specifications}
- **SOC**: Rockchip RK3568
- **Erinnerung**: 2/4/8GB LPDDR4x
- **Lagerung**: 8/16/32/64GB eMMC
- **Moduleingangsspannung**: 4.0V empfohlen; 5.5V dürfen nicht überschritten werden. Spitzeneingangsstrom: 3A.
- **Betriebstemp**: 0℃ ~ 60℃
- **Abmessungen**: 92×62×14.6mm
- **Betriebssystemunterstützung**:
  - Offiziell: Android 12, Debian 11, Buildroot
  - Gemeinschaft: Armbian

### Stromversorgung des Moduls {#module-power-supply}

| Parameter | Empfehlung |
| --- | --- |
| Empfohlene Versorgungsspannung | 4.0V DC |
| Obergrenze der Eingangsspannung | 5.5V; nicht zu überschreitende Obergrenze, keine empfohlene Betriebsspannung |
| Spitzeneingangsstrom | 3A am Moduleingang, ohne Trägerplatine und Peripherie |

**Kann das Modul direkt mit 5V versorgt werden?**

Legen Sie die Versorgung auf geregelte 4.0V aus, statt standardmäßig 5V zu verwenden. Der PMIC-Eingang darf 5.5V nicht überschreiten. DC-DC-Regelabweichungen, Einschaltüberschwingen und Lastwechsel können diese Grenze überschreiten und den PMIC beschädigen. Planen Sie Spannungsreserve ein; die Nennspannung allein reicht zur Beurteilung nicht aus.

Die Versorgung muss den Spitzenstrom von 3A des Moduls liefern können. Trägerplatine, Peripherie und Lastwechsel erfordern zusätzliche Reserve. Prüfen Sie Spannung, Restwelligkeit und Überschwingen am Moduleingang. Diese Angaben gelten nur für das Modul. Für DC-Buchsen, USB und Peripherie gelten die jeweiligen Spezifikationen. Eine Träger-Eingangsspannung wie 12V darf nicht direkt an die Versorgungspins des Moduls angeschlossen werden.


<span id="doc-section-2" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## Benutzerhandbuch {#getting-started}
<a href="./armsom-aim7#aim-io-user-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>AIM-IO-Benutzerhandbuch</h2>
            <p>Kurzanleitung für AIM-IO</p>
        </div>
    </div>
</a>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Hardware-Spezifikationen {#hardware-specifications}

### Schnittstellenlayout {#interface-layout}
![ArmSoM-AIM3-a](/img/aim/aim3-a.png)

<div className="armsom-image-caption">ArmSoM-AIM3-a</div>

![ArmSoM-AIM3-b](/img/aim/aim3-b.png)

<div className="armsom-image-caption">ArmSoM-AIM3-b</div>


:::tip

Alle GPIO-Pins bleiben mit den NVIDIA Jetson TX2- und Nano-Entwicklungsboards mit identischem Formfaktor kompatibel.

:::

### Blockdiagramm {#block-diagram}

<details>
    <summary>Rockchip RK3568B2 (SoC)</summary>

![Rockchip RK3568B2](/img/sige/rk3568b2.png)

</details>

### Detaillierte Spezifikationen {#detailed-specifications}
<details>
    <summary>Vollständige Hardware-Spezifikationen</summary>

<table>
    <thead>
        <tr>
            <th>Kategorie</th>
            <th>Funktionen</th>
      </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th>Anzeige</th>
            <td><li>1× HDMI Schnittstelle</li><li>1× eDP-Schnittstelle, getrennt von HDMI verfügbar gemacht</li><li>1× 4-Lane MIPI DSI-Schnittstelle; Der Spediteur muss die erforderlichen Fahrspuren verlegen</li></td>
        </tr>
        <tr>
            <th>Kamera</th>
            <td><li>2x 2-Lane MIPI CSI (2.5Gbps pro Lane)</li></td>
        </tr>
        <tr>
            <th>Vernetzung</th>
            <td>
              <li>1x GMAC mit RGMII/RMII-Schnittstelle</li>
              <li>10/100/1000Mbps Unterstützung</li>
            </td>
        </tr>
        <tr>
            <th>Hochgeschwindigkeit</th>
            <th><li>1x PCIe 2.0</li>
            <li>1x PCIe 3.0x2</li>
            <li>1x SATA</li>
            </th>
        </tr>
        <tr>
            <th>USB</th>
            <td><li>1x USB 3.0 (Gen1)</li><li>3x USB 2.0</li></td>
        </tr>
        <tr>
            <th>I/O</th>
            <td><li>Debuggen Sie UART x1, UART+FC x2</li>
                <li>SPI x2, I2C x4 (1.8V/3.3V)</li>
                <li>CAN x1, I2S x2</li>
                <li>SD 4.0/SDIO 3.0</li>
                <li>PWM x4, GPIOs</li></td>
        </tr>
    </tbody>
</table>
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Entwicklungsressourcen {#development-resources}

### SDK-Quellen {#sdk-sources}

<div class="cards">
<a href="https://github.com/armbian/build" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Armbian</h2>
            <p>Build-System für Armbian Linux</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/rockchip-kernel" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>AIM3 Linux</h2>
            <p>Linux-Kernel für Rockchip</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/u-boot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>AIM3 U-Boot</h2>
            <p>Quellcode des Bootloaders</p>
        </div>
    </div>
</a>

<a href="./advanced-manual/rknn-llm" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>RKNN-LLM</h2>
            <p>KI-Modelle auf Rockchip ausführen</p>
        </div>
    </div>
</a>
</div>

### Offizielle Bilder {#official-images}
ArmSoM stellt die folgenden offiziellen Systemabbilder bereit. Wählen Sie den passenden Produktordner und die passende Image-Version im freigegebenen Laufwerk aus.

| OS | Beschreibung | Herunterladen |
|:---:|:---|:---:|
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 für AIM3:** <br/>Debian 12 (Bookworm) System-Images. Öffnen Sie den entsprechenden Produktordner im freigegebenen Laufwerk. Verfügbare Versionen und Desktop-Varianten werden dort aufgelistet. | [Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![android](/img/sige/android.png) | **Android 12 für AIM3:**  Erweiterte Datenschutzkontrollen und KI-gestützte Funktionen | Demnächst erhältlich |

[Systemabbild flashen](./getting-start/flash-img)

### Community-Bilder {#community-images}
| OS | Beschreibung | Herunterladen |
|:---:|:---|:---:|
| ![armbian](/img/armbian-logo.png) | **Armbian für AIM3:**  Anpassbare Linux Builds für SBCs | [Armbian Bild](https://armbian.com/boards?vendor=armsom) |

### Hardwareunterlagen {#hardware-resources}

Öffnen Sie den Ordner AIM3 in Google Drive.

<div class="cards">
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📦</i>
        </div>
        <div class="content">
            <h2>AIM3 · Schaltpläne</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📐</i>
        </div>
        <div class="content">
            <h2>AIM3 · 2D-Zeichnungen</h2>
        </div>
    </div>
</a>
</div>

<span id="doc-section-5" className="armsom-section-anchor" />

## Zertifizierungen {#certifications}
- CE/FCC/RoHS-konform

<span id="doc-section-6" className="armsom-section-anchor" />

## Verfügbarkeit {#availability}
ArmSoM-AIM3 bleibt mindestens bis August 2034 in Produktion.

## Einkauf {#purchasing}
- Offizieller Shop: 
- OEM-Anfragen: sales@armsom.org

## Wichtige Hinweise {#important-notes}
:::caution [ESD-Schutz]
1. Tragen Sie bei der Handhabung immer antistatische Armbänder
2. Bei Nichtgebrauch in antistatischen Beuteln aufbewahren
3. Vermeiden Sie direkten Kontakt mit IC-Komponenten

:::

:::danger [Wärmemanagement]
- Ohne Kühlung kann die Oberflächentemperatur des Chips 60°C überschreiten
- Verwenden Sie offiziell [Kühlsets](./sige-active-cooling-kit) oder Lösungen von Drittanbietern
- Sorgen Sie während des Betriebs für ausreichende Belüftung

:::
