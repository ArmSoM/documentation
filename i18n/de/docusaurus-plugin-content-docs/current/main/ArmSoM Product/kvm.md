---
title: "ArmSoM KVM | Dokumentation zur Remote-KVM-Entwicklungsplattform"
description: "ArmSoM-KVM KVM over IP Industrielles Steuerungs-Gateway-Design mit Rockchip RK3568. ArmSoM-KVM ist ein IP-KVM-Gerät, das für die Fernüberwachung und -steuerung von Industriegeräten entwickelt wurde. Es kann Video, Maus und Tastatur des industriellen Steuerungscomputers der Produktionslinienmaschine über ein Netzwerk mit der Remote-Konsole verbinden, um eine Fernverwaltung der Maschine zu realisieren. Das Gerät bietet außerdem einen Port zum Anschluss an die lokale Konsole. Unterstützt die lokale Verwaltung von Maschinen."
keywords: [ArmSoM, armsom-kvm, PIKVM, Rockchip, RK3568]
sidebar_label: "KVM"
sidebar_position: 11
slug: /armsom-kvm
image: /img/link/armsom-kvm-interface.jpg
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import ProductIntro from '@site/src/components/ProductIntro';
import ProductAccessories from '@site/src/components/ProductAccessories';
import SdkSourceCards from '@site/src/components/SdkSourceCards';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

<ProductIntro model="kvm" title="Produkteinführung" />
Lernen wir den ArmSoM-KVM in 5 Minuten kennen.

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Übersicht {#overview}
ArmSoM-KVM KVM over IP Industrielles Steuerungs-Gateway-Design mit Rockchip RK3568. ArmSoM-KVM ist ein IP-KVM-Gerät, das für die Fernüberwachung und -steuerung von Industriegeräten entwickelt wurde. Es kann Video, Maus und Tastatur des industriellen Steuerungscomputers der Produktionslinienmaschine über ein Netzwerk mit der Remote-Konsole verbinden, um eine Fernverwaltung der Maschine zu realisieren. Das Gerät bietet außerdem einen Port zum Anschluss an die lokale Konsole. Unterstützt die lokale Verwaltung von Maschinen.

Um die Verbindungsverfügbarkeit zu verbessern, verwendet ArmSoM-KVM zwei Netzwerkports, um eine effektive Nutzung des Systems zu gewährleisten. ArmSoM-KVM bietet außerdem optionalen drahtlosen Zugriff und unterstützt das neueste Wi-Fi 6-Kommunikationsprotokoll.

ArmSoM-KVM unterstützt eine Vielzahl von Videoschnittstellenspezifikationen, darunter VGA, HDMI, DVI, DP und USB sowie herkömmliche PS/2-Maus- und Tastaturschnittstellen, die problemlos verschiedene Arten von Workstations und Industriecomputern verbinden können, den Bedarf an verschiedenen Zubehörteilen für die Konvertierung von Peripherieprotokollen und Verbindungskabeln reduzieren und die Komplexität der Installation und Wartung verringern. Macht die Website sauberer und trägt zur Verbesserung der Gesamtstabilität des Systems bei.

Das ArmSoM-KVM bietet zwei serielle RS-232- und zwei RS-485-Kommunikationsschnittstellen. Mit der Unterstützung des Schnittstellenkommunikationsprotokolls können Sie mehr externe Geräte flexibel über das an den seriellen RS485/RS232-Anschluss angeschlossene Gerät steuern. Darüber hinaus bietet das iKVM auch eine 4-Digitaleingangs- und 1-Digitalausgangsschnittstelle, über die auf den dreifarbigen Lampenschaltkreis der Produktmaschine zugegriffen werden kann, um gleichzeitig die Statusinformationen der Maschine zu erhalten; Es ist auch eine Tastenschnittstelle zur Zugriffsberechtigungskontrolle (Interlock) verfügbar, die Nah- und Fernsteuerungsberechtigungen beim Aktivieren oder Deaktivieren unterstützt.

:::tip
 Anwendungsrichtung
- Intelligente Fertigung: Intelligente Ausrüstung, intelligente Fertigung, intelligente Ausbeute
- Intelligente Energie: Data Asset Management (DAM), Equipment Health Management (EHM), Betriebssicherheitsmanagement

:::


<span id="doc-section-2" className="armsom-section-anchor" />

## Schlüsselparameter {#key-parameters}

- Kompaktes und leichtes Design, um Platz zu sparen;
- unterstützt eine Vielzahl von Videoschnittstellenspezifikationen, einschließlich VGA, HDMI, DVI, DP, USB und die traditionelle PS/2 Maus- und Tastaturschnittstelle, kompatibel mit verschiedenen Schnittstellen der Maschine;
- Leistungsstarke Video-Codec-Fähigkeit, Unterstützung der dynamischen Bitratenanpassung, Verstärkung der FPS (Bilder pro Sekunde), Bereitstellung hochwertiger Videoanzeige, reibungslosere Videoübertragung;
- Das integrierte unabhängige Rechenmodul kann einige leichte Berechnungen am Rand durchführen, z. B. Kantenerkennung, Fehleridentifizierung usw., und die Anwendung intelligenter KI-Algorithmen erweitern.
- universeller Anwendungsprozessor, flexibel bestückbar mit weiteren Anwendungen;
- Hochzuverlässiges Design, Unterstützung von DDR und CPU-Cache Full Link ECC;
- bietet Hochgeschwindigkeits-RS-232-Schnittstelle und RS-485-Schnittstelle;
- Das lokale Bedienterminal unterstützt USB Tastatur- und Mausbedienung;
- Zwei integrierte Netzwerkadapter 10/100/1000 Mbps sorgen für LAN-Redundanz oder Dual-IP-Betrieb
- unterstützt Serverumgebungen mit mehreren Plattformen: Windows, Mac, Sun, Linux und serielle VT100-Geräte

<span id="doc-section-3" className="armsom-section-anchor" />

## Produktbild {#product-image}
![armsom-kvm-interface](/img/link/armsom-kvm-interface.jpg)

<div className="armsom-image-caption">armsom-kvm-schnittstelle</div>


:::tip

Videounterstützung HDMI, VGA, DP und DVI, Unterstützung 4 Erweiterungskarten
![armsom-kvm-video-interface](/img/link/armsom-kvm-video-interface.png)

<div className="armsom-image-caption">armsom-kvm-video-interface</div>

:::

<span id="product-hardware" className="armsom-section-anchor" />

### Hardware-Spezifikation {#hardware-spec}

|Modell|ArmSoM-KVM|
| :--------: | :----------:|
|SoC	|Rockchip RK3568 Quad-Core ARM Cortex-A55 CPU 2GHz |
|CPU	|Mali-G52 1-Core-2EE OpenGL ES3.2 Vu1kn 1.1 OpenCL 2.0 |
|RAM	|2G DDR4|
|Blitz|16G eMMC blinken|
|KVM-Port	|1*VIDEO (HDMI/VGA/DVI/DP) 1*USB3.0 TypA|
|Lokaler Controller-Port|1*VIDEO (HDMI/VGA/DVI/DP) 2*USB2.0 Typ A 2*PS/2 |
|Netzwerk|2*Giga-RJ45-Anschluss|
|serielle Schnittstelle|2 * RS232, RS485|
|Virtuelle Medien|1*USB3.0 Typ A|
|Digitaler IO-Port |Digitaler IO-Eingang*4 digitaler IO-Ausgang*1|
|Kontrolle	|1*PS/2|
|DC |1*DC-Steckplatz|
|Maus/Tastatur|USB,PS/2|
|Betriebssystem |Debian10|
|Größe |16.00 x 12.50 x 3.15 cm|
|Gewicht |600g|
|Betriebstemperatur	| 0℃ ~ 80℃|

### Schnittstellentopologie {#interface-topology}
![armsom-kvm_5](/img/link/armsom-kvm_5.png)

<div className="armsom-image-caption">armom-kvm_5</div>


### ArmSoM-KVM-Produkt {#armsom-kvm-product}

ArmSoM arbeiten eng mit ikasinfo zusammen, um Kunden Gesamtlösungen anzubieten. IKASinfo ist ein in Chongqing ansässiges nationales High-Tech-Unternehmen, das sich zum Ziel gesetzt hat, die Fertigungsindustrie in Richtung Industry 4.0 voranzutreiben. Mit Niederlassungen in Großstädten in China und im Ausland hat IKAS Spitzentechnologien entwickelt, darunter intelligente Entscheidungsalgorithmen auf Basis der „ROPN + AI“-Technologie, die die Halbleiterindustrie stärken und nach und nach in anderen Sektoren übernommen werden.

![armsom-kvm_1](/img/link/armsom-kvm_1.jpg)

<div className="armsom-image-caption">armom-kvm_1</div>


### ArmSoM-KVM-Gesamtlösungen {#armsom-kvm-total-solutions}

![armsom-kvm_5](/img/link/armsom-kvm_2.png)

<div className="armsom-image-caption">armom-kvm_5</div>


<span id="doc-section-4" className="armsom-section-anchor" />

### Zusammenarbeit {#cooperation}

1. Wir arbeiten eng mit IKASinfo zusammen, um unseren Kunden Gesamtlösungen anzubieten
2. Wenn Sie OEM und ODM durchführen möchten, wenden Sie sich bitte an: sales@armsom.org


<span id="doc-section-5" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Ressourcen {#resources}

### SDK-Quellcode {#sdk-source-code}

<SdkSourceCards model="kvm" />

## Systembild {#system-image}

Das ArmSoM-Team verwendet Debian Bullseye als offizielles Betriebssystem.[So flashen Sie ein Bild](/getting-start/flash-img)📤

### Offizielles Bild {#official-image}

#### Herunterladen {#download}

Die folgenden Systeme wurden von ArmSoM-Beamten getestet und verifiziert:

Adresse der Netzwerkfestplatte: [Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)

**Debian Bullseye**

Firmware-Speicherort: 3. Linux image/debian/ArmSoM-P2pro  


<span id="product-manual" className="armsom-section-anchor" />

## Benutzerhandbuch {#user-manual}

Prüfen Sie die [Hardware-Schnittstellen](#interface-topology) vor dem Anschließen der Platine.

[Systemstart](./getting-start/startup#doc-section-1) · [Anmeldung](./getting-start/startup#doc-section-3)

### Zubehör {#accessories}

<ProductAccessories model="kvm" />

<span id="doc-section-6" className="armsom-section-anchor" />

## Kaufen Sie Muster {#purchase-samples}

<PurchaseLinks product="kvm" />

Bei OEM-/ODM-Anfragen wenden Sie sich an [sales@armsom.org](mailto:sales@armsom.org).
