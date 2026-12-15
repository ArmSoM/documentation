---
sidebar_label: "Hauptseite"
title: "ArmSoM Entwicklerzentrum für Open-Source-Hardware"
description: "Offizielle ArmSoM-Entwicklerdokumentation für Rockchip-Einplatinencomputer und System-on-Modules. Hier finden Sie Produktspezifikationen, Linux-Bilder, Hardware-Ressourcen und Tutorials zur eingebetteten Entwicklung."
keywords: [ArmSoM, Rockchip SBC, system on module, RK3588, RK3576, embedded Linux, RKNN]
image: /img/armsom-docs-social-v2.png
sidebar_position: 1
slug: /
---

import useBaseUrl from "@docusaurus/useBaseUrl";

<div className="armsom-design-preview" data-page="home" />

<section class="armsom-hero">
  <div class="armsom-hero__copy">
    <p class="armsom-eyebrow">OFFENE HARDWARE · EINGEBETTETE KI · ROCKCHIP</p>
    <h1>Entwickeln Sie Ihr nächstes Embedded-Produkt schneller.</h1>
    <p class="armsom-hero__lead">Entdecken Sie Rockchip-Einplatinencomputer, System-on-Modules, Linux-Bilder und praktische technische Dokumentation – vom ersten Booten bis zur Produktionshardware.</p>
    <div class="armsom-hero__actions">
      <a class="armsom-button armsom-button--primary" href="#choose-your-platform">Wählen Sie eine Plattform <span>→</span></a>
      <a class="armsom-button armsom-button--secondary" href="./getting-start/cloud-disk">Mit der Entwicklung beginnen</a>
    </div>
    <div class="armsom-proof"><span><strong>6 TOPS</strong> Edge-AI</span><span><strong>8K</strong> Multimedia</span><span><strong>Offen</strong> Hardware-Ressourcen</span></div>
  </div>
  <div class="armsom-hero__visual"><img src={useBaseUrl("/img/banana.jpg")} alt="ArmSoM open-source hardware platforms" width="1362" height="451" loading="eager" fetchpriority="high" /></div>
</section>

<nav className="preview-resources" aria-label="Quick resources"><a href="/de/getting-start/cloud-disk"><strong>System-Images <span>↗</span></strong><small>Herunterladen und loslegen</small></a><a href="/de/getting-start/flash-img"><strong>Flash-Anleitung <span>↗</span></strong><small>Bereiten Sie Ihren ersten Start vor</small></a><a href="/de/armsom-faqs"><strong>Technischer Support <span>↗</span></strong><small>Finden Sie Antworten auf häufig gestellte Fragen</small></a></nav>


## Wählen Sie Ihre Plattform {#choose-your-platform}

<p class="armsom-section-lead">Beginnen Sie mit dem gewünschten Ergebnis. Zu jeder Plattform gehören Spezifikationen, Schnittstellenreferenzen, Softwareressourcen und Einrichtungsanleitungen.</p>

<div class="armsom-choice-grid">
  <a class="armsom-choice-card" href="./armsom-sige7"><span class="armsom-choice-card__icon">✦</span><small>HOHE LEISTUNG</small><h3>Sige7 · RK3588</h3><p>Edge AI, 8K Multimedia, NAS und leistungsstarkes Linux.</p><strong>6 TOPS · Dual 2.5GbE →</strong></a>
  <a class="armsom-choice-card" href="./armsom-sige5"><span class="armsom-choice-card__icon">◈</span><small>AUSGEWOGENE KI</small><h3>Sige5 · RK3576</h3><p>Eine praktische Plattform für KI, Vernetzung und schnelle Prototypen.</p><strong>6 TOPS · WLAN 6 →</strong></a>
  <a class="armsom-choice-card" href="./armsom-cm5"><span class="armsom-choice-card__icon">▣</span><small>KUNDENSPEZIFISCHE HARDWARE</small><h3>CM5 · RK3576</h3><p>Rechenmodul- und Trägerplatinendesign für Produktionsprodukte.</p><strong>SoM · Trägerdesign →</strong></a>
  <a class="armsom-choice-card" href="./armsom-forge1"><span class="armsom-choice-card__icon">⌁</span><small>INDUSTRIELLE STEUERUNG</small><h3>Forge1 · RK3506J</h3><p>Industrielle HMI, Gateways und langlebige Steuerungssysteme.</p><strong>Industriequalität →</strong></a>
</div>

<div class="armsom-paths"><a href="#product-series"><strong>Welche ArmSoM-Familie passt zu Ihrem Projekt?</strong><span>Vergleichen Sie Baureihen und Integrationsmöglichkeiten →</span></a><a href="#product-catalog-table"><strong>Benötigen Sie einen vollständigen Vergleich?</strong><span>Durchsuchen Sie den Produktkatalog →</span></a></div>

## Vergleich der Produktserien {#product-series}

Wählen Sie zuerst Ihren Entwicklungsansatz, dann Rechenleistung und Konnektivität. Vergleichen Sie unten Einplatinencomputer, Rechenmodule und Industrieplattformen.

| Familie | Formfaktor | Hauptmerkmale | Typische Bedürfnisse |
| --- | --- | --- | --- |
| **Sige** | Einplatinencomputer (SBC) | Computer- und gängige Peripherieschnittstellen auf einer Platine | Lernen, schnelle Prototypen, Vernetzung, Multimedia und Edge-KI |
| **CM** | Board-to-Board-Rechenmodul | Kompaktes Modul mit Träger für individuelle Schnittstellen und Abmessungen | Eingebettete Terminals, kundenspezifische Hardware und Produktionsgeräte |
| **AIM** | Socket-basiertes Rechenmodul | Modulsockel verbindet sich mit einem Träger; auf KI und Multimedia ausgerichtet, wobei die Funktionen je nach Modell variieren | Modulare Systeme, Smart Terminals und Machine Vision |
| **LM** | Gelötetes LGA-Rechenmodul | Für ein festes Hardware-Design auf einen Träger gelötet | Tiefe Integration und eingebettete Produktionsgeräte |
| **Forge** | Entwicklungsboard für industrielle Steuerungen | Fokus auf industrielle Kommunikation, Steuerung und HMI | Industrielle Gateways, HMI und Datenerfassung |

Hierbei handelt es sich um Auswahlprioritäten, nicht um exklusive Anwendungsfälle. Überprüfen Sie das jeweilige Modell und die Hardwareversion auf Temperaturwerte, Schnittstellenanzahl und Softwareunterstützung.


<details>
<summary>Auswahl zwischen CM, AIM und LM</summary>

Alle drei stellen die wichtigsten Rechenfunktionen bereit. Die wichtigsten Unterschiede sind **wie sie an einen Träger angeschlossen werden und wie das fertige Gerät hergestellt und gewartet wird**.

| Rücksichtnahme | CM | AIM | LM |
| --- | --- | --- | --- |
| Verbindung | Board-to-Board-Steckverbinder | Modulsockel; AIM7 verwendet 260-poliges SO-DIMM | LGA-Löten; LM7 verwendet 506 Pins |
| Integrationspriorität | Kompakte Abmessungen und individuelle Träger | Abnehmbares Modul mit mechanischer Halterung | Gelötete Integration in ein festes Design |
| Ersatz | Bei ausgeschaltetem Gerät entfernen; Konto für die Montage von Hardware | Bei ausgeschaltetem Gerät entfernen; Konto für Socket und Retention | Erfordert eine Nacharbeit des Lötmittels |
| Beispiele | [CM1](./armsom-cm1), [CM3](./armsom-cm3), [CM5](./armsom-cm5), [CM7S](./armsom-cm7s) | [AIM3](./armsom-aim3), [AIM5](./armsom-aim5), [AIM7](./armsom-aim7) | [LM7](./armsom-lm7) |

:::note
 Überprüfen Sie die Kompatibilität
Eine passende Steckerform garantiert keine Austauschbarkeit. Überprüfen Sie die Pinbelegung, den Strombedarf, die Abmessungen, das Schnittstellen-Multiplexing und die Softwareunterstützung, bevor Sie ein Modul austauschen oder einen Träger eines Drittanbieters verwenden. Die KI-Fähigkeit hängt auch vom Modell ab, nicht nur vom Familiennamen.

:::

</details>

<details>
<summary>Module, Träger und Entwicklungskits</summary>

- **Rechenmodul**: Integriert die Prozessor-, Speicher- und Speicherfunktionen, je nach Modell und Konfiguration.
- **Trägerplatine**: Bietet Stromversorgung, Schnittstellen-Breakout und Peripherieanschlüsse.
- **Entwicklungsplattform oder Kit**: kombiniert ein Modul und einen Träger für Evaluierung, Softwareentwicklung und Prototyping. Bestätigen Sie bei der Bestellung, welche Teile enthalten sind.

| Modul | Passende Entwicklungsplattform | Zweck |
| --- | --- | --- |
| [CM1](./armsom-cm1) | [CM1-IO](./armsom-cm1#cm1-io-hardware-interface) | Industrielle Steuerung und Schnittstellenauswertung |
| [CM5](./armsom-cm5) | [CM5-IO](./armsom-cm5#cm5-io) | Referenz für eingebettete Entwicklung und Trägerdesign |
| [AIM7](./armsom-aim7) | [AIM-IO](./armsom-aim7#aim-io) | KI, Multimedia und Peripherieauswertung |
| [LM7](./armsom-lm7) | [W3](./armsom-w3) | Entwicklungsplattform basierend auf LM7 |

**W3 ist eine LM7-basierte Entwicklungsplattform. Ein IO-Carrier ist keine weitere Rechenleistungsstufe.** Nach der Evaluierung können Sie einen speziellen Träger für Ihr Produkt entwerfen.

</details>

<details>
<summary>Auswahl innerhalb der Sige-Familie</summary>

| Modell | Prozessor | Auswahlpriorität |
| --- | --- | --- |
| [Sige1](./armsom-sige1) | Rockchip RK3528 | Einstiegsmodell Linux, grundlegende Netzwerkfunktionen und einfache Anwendungen |
| [Sige3](./armsom-sige3) | Rockchip RK3568B2 | Allgemeine Embedded-Entwicklung, Vernetzung und Peripherieerweiterung |
| [Sige5](./armsom-sige5) | Rockchip RK3576 | Allgemeines Computing und Edge-KI mit einer 6 TOPS NPU |
| [Sige6](./armsom-sige6) | Allwinner A733 | Eine Allwinner-Plattform, die unter Berücksichtigung ihres Software-Ökosystems ausgewählt wurde |
| [Sige7S](./armsom-sige7s) | Rockchip RK3588S | Hochleistungsrechnen und KI im kompakten Format |
| [Sige7](./armsom-sige7) | Rockchip RK3588 | Leistung und Hochgeschwindigkeitserweiterung, einschließlich dualem 2.5GbE- und PCIe 3.0-Speicher |

**Modellnummern sind kein plattformübergreifendes Leistungsranking.** Sige6 verwendet Allwinner-Silizium und ist nicht einfach eine Leistungsstufe zwischen Sige5 und Sige7. Vergleichen Sie Abmessungen, Vernetzung und Erweiterung bei der Wahl zwischen Sige7S und Sige7. TOPS beschreibt theoretische Berechnungen mit einer bestimmten Genauigkeit; Die tatsächliche KI-Leistung hängt vom Modell, den unterstützten Operatoren, dem Speicher und der Bereitstellung ab.

</details>

<details>
<summary>Industrielle und spezialisierte Anwendungen</summary>

- **[Forge1](./armsom-forge1)**: RK3506J-basierte Plattform für HMI, Industrie-Gateways und Steuerterminals. Enthält RS485- und CAN-Schnittstellen; In der Dokumentation ist ein Betriebsbereich von −40°C bis 85°C angegeben.
- **[P2pro](./armsom-p2pro)**: RK3308-basierte Plattform mit Schwerpunkt auf Audioschnittstellen, Sprach- und IoT-Anwendungen.
- **[KVM](./armsom-kvm)**: Entwickelt für den netzwerkbasierten Tastatur-, Maus- und Videozugriff sowie die Fernverwaltung von Geräten.

</details>

<details>
<summary>Beginnen Sie mit Ihren Anforderungen</summary>

1. **Bringen Sie eine Anwendung schnell zum Laufen**: Beginnen Sie mit Sige; Erwägen Sie Forge oder KVM für die industrielle Steuerung oder Fernverwaltung.
2. **Passen Sie Abmessungen, Schnittstellen und Gehäuse individuell an**: Wählen Sie CM, AIM oder LM und bewerten Sie einen passenden Träger.
3. **Definieren Sie den Rechenbedarf**: Überprüfen Sie CPU, Speicher, KI-Modellunterstützung und Videoverarbeitung.
4. **Überprüfen Sie die physische Konnektivität**: Überprüfen Sie Ethernet-Geschwindigkeiten, USB-Zählungen, Kameras, Displays, PCIe und industrielle Schnittstellen.
5. **Überprüfen Sie die Produktionsanforderungen**: Bestätigen Sie System-Images, Treiber, Stromversorgung, Kühlung, Temperatur, mechanisches Design und verfügbare Konfigurationen.

</details>

## ArmSoM Plattform-Roadmap {#armsom-platform-roadmap}

<figure className="armsom-roadmap">
  <a href="/img/armsom-platform-roadmap.png" target="_blank" rel="noopener noreferrer">
    <img src={useBaseUrl("/img/armsom-platform-roadmap.png")} alt="ArmSoM Platform Roadmap" width="1373" height="676" loading="lazy" />
  </a>
  <figcaption><a href="/img/armsom-platform-roadmap.png" target="_blank" rel="noopener noreferrer">Roadmap in voller Auflösung anzeigen ↗</a></figcaption>
</figure>

## ArmSoM Produktübersicht   {#armsom-product-overview}

### Einplatinencomputer der Sige-Serie {#sige-series-single-board-computers}

**Starten Sie die Softwareentwicklung und Anwendungsevaluierung auf einem Board.** Sige integriert Prozessor, Speicher und gängige Peripherieschnittstellen für Entwickler, die ein System schnell starten, Hardware anschließen und Anwendungen ausführen möchten.

- **Lernen und Prototyping**: Linux Entwicklung, Programmierausbildung, Sensoren und Anwendungsbewertung.
- **Networking und Multimedia**: Wählen Sie Ethernet-, Speicher- und Anzeigeschnittstellen für Gateways, Heimserver oder Digital Signage.
- **Edge-KI**: Wählen Sie ein mit NPU ausgestattetes Modell für Ihre Arbeitslast aus und prüfen Sie dann die Betreiberunterstützung und Bereitstellungstools.

Sige1 und Sige3 decken Einstiegs- und allgemeine Embedded-Entwicklung ab. Sige5 kombiniert allgemeines Computing mit KI, während Sige6 die Allwinner A733-Plattform bietet. Sige7S betont kompakte Abmessungen; Sige7 bietet mehr Hochgeschwindigkeitsnetzwerke und Speichererweiterung.

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-Sige1](/armsom-sige1)<br/>Rockchip RK3528 | [ArmSoM-Sige3](/armsom-sige3)<br/>Rockchip RK3568B2 | [ArmSoM-Sige5](/armsom-sige5)<br/>Rockchip RK3576 |
| --- | --- | --- |
| ![ArmSoM Sige1](/img/sige/armsom-sige1.png) | ![ArmSoM Sige3](/img/sige/armsom-sige3.png) | ![ArmSoM Sige5](/img/sige/armsom-sige5.png) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-Sige6](/armsom-sige6)<br/>Allwinner A733 | [ArmSoM-Sige7](/armsom-sige7)<br/>Rockchip RK3588 | [ArmSoM-Sige7S](/armsom-sige7s)<br/>Rockchip RK3588S |
| --- | --- | --- |
| ![ArmSoM Sige6](/img/sige/armsom-sige6.png) | ![ArmSoM Sige7](/img/sige/armsom-sige7.png) | ![ArmSoM Sige7S](/img/sige/armsom-sige7s.png) |

</div>

<details>
    <summary>
       Vergleich der Spezifikationen für Sige7s/7/6/5/3/1
    </summary>

|        | Sige7s |Sige7  | Sige6 |  Sige5 | Sige3 |Sige1 |
| --------- | --- | --- |--- | --- |  --- | --- |
| SoC-Prozess | 8nm | 8nm | 12nm | 8nm | 22nm | 28nm |  
| CPU | Rockchip RK3588s <br/> Cortex-A76 x4 @ 2.4GHz und Cortex-A55 x4 @ 1.8GHz |  Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz und Cortex-A55 x4 @1.8GHz | Allwinner A733 <br/> Cortex-A76 x2 @ 2.0GHz und Cortex-A55 x6 @ 1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz und Cortex-A53 x4 @1.8GHz  | Rockchip RK3568B2 <br/> Cortex-A55 x4 bis 2.0GHz | Rockchip RK3528 <br/> Cortex-A53 x4 bis 2.0GHz | 
| GPU | ARM Mali-G610 MP4 |  ARM Mali-G610 MP4  | Vorstellung BXM-4-64 MC1 |ARM Mali G52 MC3 GPU | Arm Mali‑G52‑2EE | ARM Mali-450 GPU |
| NPU | 6 TOPS@INT8(3 NPU-Kern) | 6TOPS@INT8(3 NPU-Kern)  | 3 TOPS |6TOPS@INT8(2 NPU-Kern) | 1TOP@INT8 | - |
| RAM |  2GB/4GB/8GB/16GB/32GB 64-Bit LPDDR4x | 4GB/8GB/16GB/32GB 64-Bit LPDDR4x | 2GB/4GB/6GB/8GB/12GB/16GB LPDDR5 | 4/8/16GB 32-bit LPDDR4x | 2/4GB 32-Bit LPDDR4x |  2/4GB 32-Bit LPDDR4x|
| eMMC| 32GB/64GB/128GB eMMC | 64GB/128GB eMMC | 32GB/64GB/128GB eMMC | 32/128GB eMMC| 32GB eMMC | 8 eMMC |
| TF-Karte | Molex-Steckplatz, Spezifikationsversion 2.x/3.x/4.x (SDSC/SDHC/SDXC) |  ja| ja| Ja| Ja |   Ja|
| Ausgabe | 1x HDMI 2.1, unterstützt 8K@60fps <br/> 1x MIPI DSI bis 1280×800 <br/> 1x DP 1.4 bis 4K@60fps |  1x HDMI 2.1, unterstützt 8K@60fps <br/> 1x MIPI DSI bis 4K@60fps <br/> 1x DP 1.4 bis 8K@30fps | 1x HDMI 2.0, unterstützt 4K@60fps <br/> 1x MIPI DSI, bis 4K@60fps <br/> | 1x HDMI 2.1, unterstützt 4K@120fps <br/> 1x MIPI DSI, bis 2K@60fps <br/>  1x DP1.4, bis 4K@120fps | 1x MIPI DSI bis 2K@60fps <br/> 1x HDMI OUT2.0, unterstützt 4K@60fps |  1x HDMI OUT2.0b, unterstützt 4K@60fps|
| Decoder | 8K@60fps H.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8| 8K@60fps H.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8| H.265/VP9/AVS2 4K@60fps <br/> H.264 4K@30fps | H.264, H.265, VP9, AV1 und AVS2 bis 8K@30fps oder 4K@120fps | 4Kp60 H.265/H.264/VP9 | H.265, H.264, AVS2 4K@60fps |
| Encoder | 8K@30fps H.265 / H.264 |  8K@30fps H.265 / H.264| 4K@30fps H264/H265  |H.264 und H.265 bis 4K@60fps| 1080P60 H.264/H.265 | H.264 und H.265 bis to1080@60fps|
| WLAN | AIC8800 Wi-Fi 6 Modul <br/> 802.11a/b/g/n/ac/ax | AP6275P Wi-Fi 6 Modul <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO mit RSDB |  AIC8800 Wi-Fi 6 Modul <br/> 802.11a/b/g/n/ac/ax |SYN43752 Wi-Fi 6 Modul <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO mit RSDB |   SYN43752 Wi-Fi 6 Modul <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO mit RSDBs | SYN43752 Wi-Fi 6 Modul <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO mit RSDBs|
| PCIE | - | PCIe 3.0 4-Spuren <br/> M.2 Taste M 2280 NVMe SSD unterstützt | PCIe 3.0 2-Spuren <br/> M.2 Taste M 2280 NVMe SSD unterstützt | PCIe 2.1 1-Spuren <br/> M.2 Taste M 2280 NVMe SSD unterstützt | PCIe 3.0 2-Spuren <br/> M.2 Taste M 2280 NVMe SSD unterstützt |  -  |
| Ethernet |  1x Gigabit-Ethernet | 2x 2.5G Ethernet |  1x Gigabit-Ethernet |  2x Gigabit-Ethernet| Gigabit-Ethernet und 2.5G-Ethernet| Gigabit-Ethernet und 2.5G-Ethernet|
| USB Gastgeber |  2x USB 3.0 & 2x USB 2.0 | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 3x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 1x USB 3.0 & 1x USB 2.0  | 2x USB 2.0|
| USB-C |  1x USB-C Stromanschluss | 1x USB-C Stromanschluss & 1x USB Typ-C 3.0（DP1.4/OTG） | 1x USB-C (Strom/OTG) | 1x USB-C Stromanschluss & 1x USB Typ-C 3.0（DP1.4/OTG）| 1x USB-C Stromanschluss & 1x USB3.0 OTG |  1x USB-C Stromanschluss & 1x USB2.0 OTG|
| MIPI CSI/DSI | 1x 2-Spur MIPI CSI <br/> 1x 2-Lane MIPI DSI | 2x 4-Spur MIPI CSI <br/> 1x 4-Lane MIPI DSI | 1x 4-Lane und 1x 2-Lane MIPI CSI <br/> 1x 4-Lane MIPI DSI | 2x 4-Spur MIPI CSI <br/> 1x 4-Lane MIPI DSI | 1x 4-Spur MIPI CSI <br/> 1x 4-Lane MIPI DSI  |  -  |
| 40-PIN-Header|  ja | ja |  ja |ja | ja | ja |
| LEDs | 2x LEDs | 2x LEDs | 2x LEDs | 2x LEDs |2x LEDs |  2x LEDs|
|Brettabmessungen|  85 mm × 56 mm × 17 mm | 92mm × 62mm x 14.6mm | 89mm x 56mm x 21.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm |

</details>

### System auf Modul- und Trägerplatinen {#system-on-module-and-carrier-boards}

**Erstellen Sie benutzerdefinierte Schnittstellen rund um ein etabliertes Rechenmodul.** Das Modul stellt die Hauptprozessor-, Speicher- und Speicherfunktionen bereit; Der Träger stellt Strom und Peripherieanschlüsse bereit. Bewerten Sie Anwendungen auf einer passenden Entwicklungsplattform und entwerfen Sie dann einen speziellen Träger für Ihre Abmessungen, Anschlüsse und Montageanforderungen.

- **CM / Kompakte Board-to-Board-Verbindung**: für benutzerdefinierte Terminals und eingebettete Geräte, mit den Optionen CM1, CM3, CM5 und CM7S für unterschiedliche Computeranforderungen.
- **AIM / Socket-basierte Module**: für modulare Smart-Geräte, KI- und Multimedia-Anwendungen, mit Plattformen wie AIM3, AIM5 und AIM7.
- **LM / gelötete LGA-Integration**: dargestellt durch LM7, für Designs mit festen Modulen und entsprechenden Montage-, Test- und Nacharbeitsprozessen.

CM5-IO, AIM-IO und das LM7-basierte W3 stellen entsprechende Entwicklungs- und Schnittstellenevaluierungsplattformen bereit. Überprüfen Sie die spezifischen Modul- und Träger-Pinbelegungen, Stromanforderungen und Softwareunterstützung, bevor Sie sie koppeln.

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-CM5](/armsom-cm5)<br/>Rockchip RK3576 | [ArmSoM-CM7S](/armsom-cm7s)<br/>Rockchip RK3588S | [ArmSoM-AIM5](/armsom-aim5)<br/>Rockchip RK3576 |
| --- | --- | --- |
| ![ArmSoM-CM5](/img/cm/armsom-cm5.png) | ![ArmSoM-CM7S](/img/cm/armsom-cm7s.png) | ![ArmSoM-AIM5](/img/aim/armsom-aim5.png) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-AIM7](/armsom-aim7)<br/>Rockchip RK3588 | [ArmSoM-LM7](/armsom-lm7)<br/>Rockchip RK3588 | [CM7S + CM7S-IO](/armsom-cm7s)<br/>Rockchip RK3588S |
| --- | --- | --- |
| ![ArmSoM-AIM7](/img/aim/armsom-aim7.png) | ![ArmSoM-LM7](/img/lm/armsom-lm7.png) | ![CM7S + CM7S-IO](/img/cm/cm7s-with-carrier.png) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-CM5-IO](/armsom-cm5#cm5-io)<br/>CM5 Maker-Kit | [ArmSoM-AIM-IO](/armsom-aim7#aim-io)<br/>AIM Maker-Kit | [ArmSoM-W3](/armsom-w3)<br/>LM7 Maker-Kit |
| --- | --- | --- |
| ![ArmSoM-CM5-IO](/img/cm/armsom-cm5-io.png) | ![ArmSoM-AIM-IO](/img/aim/armsom-aim-io.png) | ![ArmSoM-W3](/img/lm/armsom-w3.png) |

</div>

#### Industrielle Steuerungsmodule {#industrial-control-modules}

[CM1](/armsom-cm1) verwendet RK3506J für HMI, Gerätesteuerung und industrielle Kommunikation. Benutzen [CM1-IO](/armsom-cm1#cm1-io-hardware-interface) Für die Schnittstellenbewertung entwickeln Sie dann einen dedizierten Träger, wenn Sie das Modul in Ihre eigene Ausrüstung integrieren.

<div class="armsom-product-gallery armsom-product-gallery--2">

| [ArmSoM-CM1](/armsom-cm1)<br/>RK3506J Rechenmodul | [ArmSoM-CM1-IO](/armsom-cm1#cm1-io-hardware-interface)<br/>Träger mit CM1 angezeigt |
| --- | --- |
| ![ArmSoM CM1 front and back](/img/cm/armsom-cm1-front&back1.jpg) | ![ArmSoM CM1-IO with CM1](/img/cm/armsom-cm1-io.png) |

</div>

### Industrielle Entwicklungsboards der Forge-Serie {#forge-series-industrial-development-boards}

**Entwickeln Sie rund um Gerätekonnektivität, Steuerung und HMI.** Forge konzentriert sich auf industrielle Gateways, Bedienerschnittstellen und Datenerfassung. Wählen Sie basierend auf Kommunikationsschnittstellen, Betriebstemperatur und Softwareunterstützung für Ihr Zielsystem.

[Forge1](/armsom-forge1) verwendet RK3506J und bietet industrielle Kommunikationsschnittstellen einschließlich RS485 und CAN. In der Dokumentation ist ein Betriebsbereich von −40°C bis 85°C angegeben. Nutzen Sie es zur Auswertung von Geräteprotokollen, zur Anzeige von Interaktionen und zur Steuerung von Anwendungen; Ziehen Sie das CM1-Modul auf derselben Prozessorplattform in Betracht, wenn ein benutzerdefiniertes Hardwareformat benötigt wird.

<div class="armsom-product-gallery armsom-product-gallery--1">

| [ArmSoM-Forge1](/armsom-forge1) |
|---------|  
|![armsom-forge1](/img/forge/armsom-forge1.png)|

</div>


### Zubehör {#accessories}

**Ergänzen Sie Ihre Plattform mit Displays, Kameras, Speicher, Kühlung und Gehäusen.** Wählen Sie Zubehör für die Platine und die Anwendung aus, um einen praktischen Prototyp zu erstellen.

Überprüfen Sie die unterstützten Platinen, Pinbelegungen, Kabel, Stromversorgung und Treiber, bevor Sie Zubehör anschließen. Ein passender 40-Pin-Header garantiert nicht die Kompatibilität mit jedem Peripheriegerät.

<div class="armsom-accessory-pairs">

<div class="armsom-product-gallery">

| [ArmSoM Anzeige 10 HD](/armsom-display-10-hd) | [ArmSoM Anzeige 7 HD](/armsom-display-7-hd) |
| --- | --- |
| ![ArmSoM Display 10 HD](/img/accessories/armsom-display-10hd.png) | ![ArmSoM Display 7 HD](/img/accessories/armsom-display-7hd.png) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--cameras">

| [ArmSoM Kameramodul 1](/armsom-camera-module1) | [ArmSoM Kameramodul 2](/armsom-camera-module2) |
| --- | --- |
| ![ArmSoM Kameramodul 1](/img/accessories/camera-module1-front.webp) | ![ArmSoM Kameramodul 2](/img/accessories/camera-module2-views.webp) |

</div>

</div>

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM Aktives Kühlset](/sige-active-cooling-kit) | [Sige DIY-Koffer 1](/sige-diy-case1) | [64GB eMMC Modul](/armsom-emmc-module)<br/>Für Sige7S |
| --- | --- | --- |
| ![ArmSoM Active Cooling Kit](/img/accessories/sige-active-cooling-fan-real.png) | ![Sige DIY Case 1](/img/accessories/sige-diy-case.png) | ![ArmSoM eMMC Module](/img/accessories/armsom-emmc-module-optimized.webp) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--3 armsom-product-gallery--heatsinks">

| [AIM7 Kühlkörper](/sige-active-cooling-kit#aim7) | [CM5/CM7S Kühlkörper](/sige-active-cooling-kit#cm5-cm7s) | [Sige6 Kühlkörper](/sige-active-cooling-kit#sige6) |
| --- | --- | --- |
| ![AIM7 Heatsink](/img/accessories/heatsinks/aim7-front-optimized.webp) | ![CM5/CM7S Heatsink](/img/accessories/heatsinks/cm5-cm7s-front-optimized.webp) | ![Sige6 Heatsink](/img/accessories/heatsinks/sige6-front-optimized.webp) |

</div>

### Produktkatalogtabelle   {#product-catalog-table}
| **Einplatinencomputer der Sige-Serie** | **System auf Modul- und Trägerplatinen** | **IoT/Industrielle Steuerung** | **Zubehör** |  
|---------|--------------|--------------|---------|  
|[ArmSoM-Sige1](/armsom-sige1)  [Rockchip RK3528]|[ArmSoM-CM5](/armsom-cm5)  [Rockchip RK3576] <br/> [ArmSoM-CM5-IO](/armsom-cm5#cm5-io)  [CM5 Maker-Kit]|[ArmSoM-Forge1](/armsom-forge1)  [Rockchip RK3506J] | [display-10-hd](/armsom-display-10-hd)|
|[ArmSoM-Sige3](/armsom-sige3)  [Rockchip RK3568B2]|[ArmSoM-AIM5](/armsom-aim5)  [Rockchip RK3576] <br/> [ArmSoM-AIM-IO](/armsom-aim7#aim-io)  [AIM Maker-Kit]|[ArmSoM-P2pro](/armsom-p2pro)  [Rockchip RK3308] | [ArmSoM Kameramodul 1](/armsom-camera-module1) |
|[ArmSoM-Sige5](/armsom-sige5)  [Rockchip RK3576]|[ArmSoM-AIM7](/armsom-aim7)  [Rockchip RK3588] <br/> [ArmSoM-AIM-IO](/armsom-aim7#aim-io)  [AIM Maker-Kit]| [ArmSoM-KVM](/armsom-kvm)  [Rockchip RK3568B2] | [ArmSoM Aktives Kühlset](/sige-active-cooling-kit) |
|[ArmSoM-Sige6](/armsom-sige6)  [Allwinner A733]|[ArmSoM-LM7](/armsom-lm7)  [Rockchip RK3588]<br/> [ArmSoM-W3](/armsom-w3)  [LM7 Maker-Kit]| ---- | [ArmSoM Kameramodul 2](/armsom-camera-module2) |
|[ArmSoM-Sige7](/armsom-sige7)  [Rockchip RK3588]|[ArmSoM-CM7s](/armsom-cm7s)  [Rockchip RK3588s]| ---- |  [Sige Diy Case 1](/sige-diy-case1)  |
|[ArmSoM-Sige7s](/armsom-sige7s)  [Rockchip RK3588s]| ---- | ---- | [64GB eMMC Modul](/armsom-emmc-module) |
## Dokumentationszentrum   {#documentation-center}

Sollten bei der Verwendung dieser Dokumentation Probleme auftreten, wenden Sie sich bitte über das an uns [Forum](http://forum.armsom.org/) oder [Discord](https://discord.gg/THfTEatpfK), und wir werden umgehend antworten.  

### Treten Sie der Community bei   {#join-the-community}

- **Offizielles Forum**: [ArmSoM Forum](http://forum.armsom.org/) – Der wichtigste technische Supportkanal, der sowohl Englisch als auch Chinesisch unterstützt.  
- **Discord-Community**: [ArmSoM Discord](https://discord.gg/THfTEatpfK) - Ein Ort, an dem erfahrene Benutzer und das ArmSoM-Team bereit sind, Ihnen zu helfen.  
- **Offizieller GitHub**: [ArmSoM GitHub](https://github.com/armsom)  

### Kontaktieren Sie uns   {#contact-us}

**Offizielle E-Mail**: sales@armsom.org  

### Mitmachen   {#contribute}

Wir laden Sie herzlich ein, zur ArmSoM-Dokumentation beizutragen, indem Sie Feedback geben, Korrekturen einreichen, den Inhalt bereichern und Ihre Arbeit präsentieren.  

### Über uns   {#about-us}

ArmSoM wurde 2021 von einem Team leidenschaftlicher junger Entwickler gegründet, die von der gemeinsamen Begeisterung für Open-Source-Innovation und -Freiheit angetrieben werden.  

Das ursprünglich in Shenzhen gegründete Unternehmen plant, seinen Hauptsitz innerhalb der nächsten drei Jahre nach Singapur zu verlegen, um weltweit gleichgesinnte Talente anzuziehen.  

### Musterkauf   {#sample-purchase}

- [ArmSoM Offizielle Website](https://www.armsom.org/category/all-products)  
- [ArmSoM Offizieller AliExpress-Shop](https://www.aliexpress.com/store/1102800175)  
- [ArmSoM Offizieller Taobao-Shop](https://armsom.taobao.com/)
