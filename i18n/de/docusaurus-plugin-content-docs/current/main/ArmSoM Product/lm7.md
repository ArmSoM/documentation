---
title: "ArmSoM LM7 | RK3588 LGA System-on-Module-Dokumentation"
description: "ArmSoM LM7 ist ein RK3588 LGA System-on-Module für tief integrierte Embedded-Produkte mit einer 8-Core-CPU, bis zu 6 TOPS NPU-Leistung, Speicheroptionen und Unterstützung für benutzerdefiniertes Carrier-Board-Design."
keywords: [ArmSoM LM7, RK3588 LGA module, system on module, embedded AI, custom carrier board]
sidebar_label: "LM7"
sidebar_position: 4
slug: /armsom-lm7
image: /img/lm/lm7.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';

<span id="product-introduction-lm7" className="armsom-section-anchor" />

<ProductIntro model="lm7" title="Produkteinführung: LM7" />

<div className="armsom-design-preview" data-page="lm7" />

Lernen wir LM7 in 5 Minuten kennen.

<section className="preview-product"><div className="preview-product__visual"><img src={require('@site/static/img/lm/lm7.png').default} alt="ArmSoM-lm7" width="636" style={{display: 'block', width: '636px', maxWidth: '100%', height: 'auto', margin: '1.25rem auto'}} /><div className="armsom-image-caption">ArmSoM-lm7</div></div><div className="preview-product__facts"><span className="preview-kicker">LGA-System-on-Module</span><h2>Rockchip RK3588</h2><p>Core-Computing. Ihr nächstes Produkt.</p><dl><div><dt>CPU</dt><dd>8 Kerne</dd></div><div><dt>NPU</dt><dd>6 TOPS</dd></div><div><dt>LGA</dt><dd>506 PIN</dd></div><div><dt>PCB</dt><dd>45 × 50 mm</dd></div></dl><a className="armsom-button armsom-button--primary" href="#doc-section-4">Entdecken Sie Ressourcen ↗</a><a className="preview-text-link" href="#doc-section-2">Lesen Sie die Bedienungsanleitung →</a></div></section>

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Übersicht {#overview}

Der ArmSoM-LM7 übernimmt das neueste Flaggschiff von Rockchip, RK3588, einen Achtkern-64-Bit-Prozessor mit einer maximalen Frequenz von bis zu 2.4GHz und einer 6 TOPS NPU. Es unterstützt bis zu 32GB großen Speicher.

Unterstützt 8K-Videokodierung und -Dekodierung mit LGA-Paketierung für stärkere Übertragungsfähigkeit und Stabilität. 






Wir können Referenzdesignmaterialien für Baseboards bereitstellen, damit Benutzer diese selbständig individuell anpassen können. 

Es kann auf vielfältige Bereiche wie ARM-PCs, Edge-Computing, Cloud-Server, künstliche Intelligenz, Cloud-Computing, virtuelle/erweiterte Realität, Blockchain, intelligente NVRs usw. angewendet werden.

:::tip
 Rockchip RK3588
- [ArmSoM-Sige7](./armsom-sige7) KI-SBC;
- [ArmSoM-AIM7](./armsom-aim7) AIM7 Kernplatine, [ArmSoM-AIM-IO](./armsom-aim7#aim-io)  AIM Companion IO Board;
- [ArmSoM-LM7](./armsom-lm7) LGA-Kernplatine, [ArmSoM-W3](./armsom-w3) Bausatz zur Herstellung von LGA-Kernplatinen;

Mit dem leistungsstarken Ökosystem und der Vielfalt an Erweiterungsmodulen kann ArmSoM Benutzern dabei helfen, problemlos von Ideen über Prototypen bis hin zur Massenproduktion zu gelangen, was es zu einer idealen kreativen Plattform für Macher, Träumer und Bastler macht.

:::

### Schlüsselparameter  {#key-parameters}

- **SOC**: Rockchip RK3588
- **CPU**: RK3588 Quad-Core Cortex-A76 @ 2.4GHz + Quad-Core Cortex-A55 @ 1.8GHz, 8nm-Prozess  
- **GPU**: ARM Mali-G610 MP4
- **NPU**: Rechenleistung bis zu 6 TOPS (INT8), unterstützt INT4/INT8/INT16 Mixed Computing
- **VPU/Codec**:  
  - **Hardware-Dekodierung**: 8K@60fps H.265/VP9/AVS2, 8K@30fps H.264 AVC/MVC, 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8  
  - **Hardware-Kodierung**: 8K@30fps H.265 / H.264
- **RAM**: 4GB/8GB/16GB (maximal 32GB) 64bit LPDDR4/LPDDR4x
- **Blitz**: 16GB/32GB/64GB/128GB eMMC
- **Moduleingangsspannung**: 4.0V empfohlen; 5.5V dürfen nicht überschritten werden. Spitzeneingangsstrom: 3A.
- **Betriebstemperatur**: 0°C ~ 70°C
- **Schnittstellentyp**: LGA-Gehäuse, insgesamt 506 Pins
- **Betriebssysteme**: 
  - **ArmSoM offizielle Bilder**: Debian 12, Ubuntu 22.04, Android 12
  - **Unterstützt durch den Dritten**: Armbian, Ubuntu 20.04, Ubuntu 22.04, Kylin OS
- **PCB**: 12-Lagen-PCB-Design
- **Gewicht**: Ungefähr 13.4g  
- **Größe**: 45mm × 50mm × 4.5mm (oben: 2.2mm + Leiterplatte: 1.2mm + unten: 1.1mm)

### Stromversorgung des Moduls {#module-power-supply}

| Parameter | Empfehlung |
| --- | --- |
| Empfohlene Versorgungsspannung | 4.0V DC |
| Obergrenze der Eingangsspannung | 5.5V; nicht zu überschreitende Obergrenze, keine empfohlene Betriebsspannung |
| Spitzeneingangsstrom | 3A am Moduleingang, ohne Trägerplatine und Peripherie |

**Kann das Modul direkt mit 5V versorgt werden?**

Legen Sie die Versorgung auf geregelte 4.0V aus, statt standardmäßig 5V zu verwenden. Der PMIC-Eingang darf 5.5V nicht überschreiten. DC-DC-Regelabweichungen, Einschaltüberschwingen und Lastwechsel können diese Grenze überschreiten und den PMIC beschädigen. Planen Sie Spannungsreserve ein; die Nennspannung allein reicht zur Beurteilung nicht aus.

Die Versorgung muss den Spitzenstrom von 3A des Moduls liefern können. Trägerplatine, Peripherie und Lastwechsel erfordern zusätzliche Reserve. Prüfen Sie Spannung, Restwelligkeit und Überschwingen am Moduleingang. Diese Angaben gelten nur für das Modul. Für DC-Buchsen, USB und Peripherie gelten die jeweiligen Spezifikationen. Eine Träger-Eingangsspannung wie 12V darf nicht direkt an die Versorgungspins des Moduls angeschlossen werden.

Die ursprünglichen 4.0V ±5% (3.8–4.2V) bleiben das empfohlene Regelziel für LM7. Die Obergrenze von 5.5V bestätigt nicht den gesamten Bereich von 3.8–5.5V als geprüften Betriebsbereich.


<span id="doc-section-2" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## Benutzerhandbuch {#getting-started}

<a href="./armsom-w3#user-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>LM7 Entwicklungskit-Benutzerhandbuch</h2>
            <p>So beginnen Sie mit Ihrem Entwicklungskit</p>
        </div>
    </div>
</a>

[J12 auf dem W3](/armsom-w3#mipi-csi) unterstützt OV13850 oder SC132GS. Prüfen Sie beim SC132GS den RESET-Pull-up auf dem Modul.

<figure className="armsom-doc-figure">

![armsom-camera-module-1](/img/general-tutorial/armsom-camera-module-1.webp)

<figcaption>armsom-camera-module-1</figcaption>
</figure>

<span id="doc-section-6" className="armsom-section-anchor" />

### Zubehör {#accessories}

Dieses Zubehör wird über das W3-Trägerboard mit dem LM7 verbunden.

<div class="cards cards--two-column">
<a href="./armsom-display-10-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/display-10-hd.webp')} alt="Display 10 HD" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Display 10 HD</h2>
        <p>10,1-Zoll-Touchdisplay mit MIPI DSI.</p>
    </div>
</div>
</a>

<a href="./armsom-camera-module1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/camera-module1.webp')} alt="Camera Module 1" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Camera Module 1</h2>
        <p>OV13850-Kameramodul mit MIPI-CSI-2-Schnittstelle.</p>
    </div>
</div>
</a>
</div>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Hardware {#hardware}

### Hardware-Schnittstelle {#hardware-interface}

:::info  

Die ArmSoM-LM7 ist extrem klein, etwa halb so groß wie eine Kreditkarte.  

:::

![ArmSoM-LM7 front & back](/img/lm/armsom-rk3588_lga_core_board_front_back.png)

<div className="armsom-image-caption">ArmSoM-LM7 vorne &amp; hinten</div>

![ArmSoM-LM7 & Credit-Card-Size.webp](/img/lm/Credit-Card-Size.webp)

<div className="armsom-image-caption">ArmSoM-LM7 &amp; Credit-Card-Size.webp</div>


### Hardware-Spezifikation {#hardware-spec}

Die Schnittstelleninformationen auf dieser Seite wurden mit dem internen ArmSoM-LM7 V1.1 Kernmodulschaltbild vom 2023-12-26 verglichen. Dieser Schaltplan wurde nicht öffentlich veröffentlicht. Die folgenden Schnittstellenfunktionen beziehen sich auf Modulsignale und erfordern eine geeignete Trägerplatine; Multiplexfunktionen, die dieselben Pins oder PHY nutzen, sind keine zusätzlichen unabhängigen Ports. Diese Fähigkeiten dürfen nicht mit den Anschlüssen des W3-Trägers gleichgesetzt werden.

<details>
    <summary>
        LM7 Hardware-Spezifikation
    </summary>
    <table>
    <thead>
        <tr>
            <th>Typ</th>
            <th>Funktion</th>
            <th>Menge</th>
            <th colspan="2">Parameter</th>
      </tr>
    </thead>
    <tbody align="left">
        <tr >
            <th rowspan="4">Videoeingangsschnittstelle</th>
            <th>MIPI DC(DPHY/CPHY)-Kombinations-PHY</th>
            <th>2</th>
            <th><li>Unterstützt DPHY oder CPHY</li><li>Unterstützt 4-Kanal MIPI DPHY V2.0, mit bis zu 4.5Gbps pro Spur </li><li>Unterstützt 3-Kanal MIPI CPHY V1.1, mit bis zu 2.5Gbps pro Spur </li></th>
            <th  rowspan="2">Unterstützte MIPI Kamerakombinationen:<li>2 MIPI DCPHY + 4 MIPI CSI DPHY (2 Spuren)</li><li>2 MIPI DCPHY + 1 MIPI CSI DPHY(4 Spuren) + 2 MIPI CSI DPHY(2 Spuren)</li><li>2 MIPI DCPHY + 2 MIPI CSI DPHY (4 Spuren)</li></th>
        </tr>
        <tr>
            <th>MIPI CSI DPHY</th>
            <th>4</th>
            <th><li>2-Kanal MIPI DPHY V1.2, mit bis zu 2.5Gbps pro Spur </li><li>Zwei 2-Lanes-DPHY können zu einem einzelnen 4-Lanes-DPHY kombiniert werden</li></th>
        </tr>
        <tr>
            <th>DVP</th>
            <th>≤1</th>
            <th colspan="2"><li>Standardmäßige 8/10/12/16-Bit-DVP-Schnittstelle, bis zu 150MHz Dateneingabe</li><li>Unterstützt die Schnittstellen BT.601/BT.656 und BT.1120 VI</li></th>
        </tr>
        <tr>
            <th>HDMI Empfang</th>
            <th>1</th>
            <th colspan="2"><li>Unterstützung 3.4Gbps-6Gbps HDMI 2.0</li><li>Unterstützt 250Mbps-3.4Gbps HDMI 1.4b</li><li>Unterstützt HDCP2.3 und HDCP1.4</li></th>
        </tr>
        <tr>
            <th rowspan="4">Ausgabeschnittstelle anzeigen</th>
            <th>HDMI/eDP TX-Schnittstelle</th>
            <th>≤2</th>
            <th colspan="2"><li>Unterstützt die duale HDMI/eDP TX-Multiplexschnittstelle (HDMI) und eDP innerhalb derselben Multiplexschnittstelle kann nicht gleichzeitig betrieben werden
）</li><li>HDMI unterstützt 7680×4320@60Hz Auflösung und 3,6,8,10,12Gbps Bandbreite, HDCP2.3 </li><li>eDP unterstützt 4K@60Hz-Auflösung, jede Schnittstelle unterstützt x1-, x2-, x4-Konfigurationen, unterstützt 1.62Gbps,2.7Gbps und 5.4Gbps Bandbreite und HDCP1.3</li></th>
        </tr>
        <tr>
            <th>DP TX</th>
            <th>2</th>
            <th colspan="2"><li>Unterstützt zwei DP TX 1.4a-Schnittstellen, gemultiplext mit USB3.1 Gen1; Jede DP-Schnittstelle unterstützt 1/2/4-Lanes</li><li>Auflösung bis 7680×4320@30Hz (RK3588 Datenblatt V1.5)</li><li>Unterstützt HDCP2.3, HDCP 1.3</li></th>
        </tr>
        <tr>
            <th>MIPI DSI</th>
            <th>2</th>
            <th colspan="2"><li>Unterstützt Dual MIPI DPHY 2.0 oder CPHY 1.1, Auflösung bis zu 4K@60Hz</li><li>Unterstützt Dual-MIPI-Anzeige im Links-Rechts-Modus, unterstützt RGB/YUV-Formate (bis zu 10bit)</li></th>
        </tr>
        <tr>
            <th>BT.1120 Videoausgabe</th>
            <th>≤1</th>
            <th colspan="2"><li>Unterstützt RGB-Format (bis zu 8bit), Datenrate bis zu 150MHz,
                 </li><li>Maximale Auflösung bis zu 1920x1080@60Hz</li></th>
        </tr>
        <tr>
            <th rowspan="3">Audio-Schnittstelle</th>
            <th>I2S</th>
            <th>≤4</th>
            <th colspan="2"><li>8 Spuren I2S0/I2S1: Unterstützt TX und RX, Audioauflösung 16-32 Bit, Abtastrate bis zu 192KHz</li><li>2 Lanes I2S2/I2S3: Unterstützt TX und RX, Audioauflösung 16-32 Bit, Abtastrate bis zu 192KHz </li></th>
        </tr>
        <tr>
            <th>SPDIF</th>
            <th>≤2</th>
            <th colspan="2"><li>Unterstützt 2x 16bit Audiodatenspeicherung</li><li>Unterstützt Biphase-Stereo-Ausgang</li></th>
        </tr>
        <tr>
            <th>PDM</th>
            <th>≤2</th>
            <th colspan="2"><li>Bis zu 8 Kanäle, Audioauflösung 16-24 Bit, Abtastrate bis zu 192KHz</li><li>Unterstützt den PDM-Master-Empfangsmodus</li></th>
        </tr>
        <tr>
            <th>Netzwerkport</th>
            <th>GMAC</th>
            <th>≤2</th>
            <th colspan="2"><li>2 GMACs bieten eine RGMII/RMII-Schnittstelle</li><li>Unterstützt die Datenübertragungsrate 10/100/1000Mbps</li></th>
        </tr>
        <tr>
            <th rowspan="10">Kommunikationsschnittstellen</th>
            <th>SDIO</th>
            <th>≤1</th>
            <th colspan="2"><li>Unterstützung SDIO3.0</li></th>
        </tr>
        <tr>
            <th>USB 2.0 Gastgeber</th>
            <th>2</th>
            <th colspan="2"><li>Unterstützt Dual-Lanes USB2.0 Host</li></th>
        </tr>
        <tr>
            <th>SATA</th>
            <th>≤3</th>
            <th><li> 3 SATA3.0 Controller, gemultiplext mit PCIe2.0 und USB_HOST2 Controllern über PIPE PHY0/1/2</li><li> Unterstützt eSATA, bis zu 6Gbps Datenrate</li></th>
            <th rowspan="3"><li>Combo PIPE PHY0-Unterstützung:SATA/PCIe2.1</li><li>Combo PIPE PHY1-Unterstützung:SATA/PCIe2.1</li><li>Combo PIPE PHY2-Unterstützung: SATA/PCIe2.1/USB3.1 Gen1</li></th>
        </tr>
        <tr>
            <th>USB3.1 Gen1</th>
            <th>≤3</th>
            <th><li>USB3.1 Gen1-Datenraten bis zu 5Gbps</li><li>Dual Lanes USB3.1 OTG, gemultiplext mit DP TX (USB3OTG_0 und USB3OTG_1), USB3OTG_0 und USB3OTG_1 unterstützen USB Typ-C und DP Alt</li><li>Single Lane USB3.1 Host gemultiplext mit PIPE PHY2 (USB3OTG_2)</li></th>
        </tr>
        <tr>
            <th>PCIe2.1</th>
            <th>≤3</th>
            <th><li>Jede PCIe2.1-Schnittstelle unterstützt 1 Lane mit einer Datenrate von bis zu 5Gbps</li></th>
        </tr>
        <tr>
            <th>PCIe3.0</th>
            <th>≤4</th>
            <th colspan="2" ><li>Unterstützt RC und EP</li><li> Unterstützt eine Datenrate von bis zu 8Gbps pro Spur</li><li>Unterstützt 4-Kombinationsmodi: 1 x4-Lane, 2 x2-Lane, 4 x1-Lane, 1 x2-Lane + 2 x1-Lane</li></th>
        </tr>
        <tr>
            <th>SPI</th>
            <th>≤5</th>
            <th colspan="2"><li>Der SoC verfügt über bis zu 5 SPI Controller; SPI2 ist für die integrierte Energieverwaltung reserviert. Andere Controller erfordern geeignete Pin-Multiplexing- und Carrier-Board-Verbindungen.</li><li>Jeder Controller unterstützt zwei Chip-Select-Ausgänge</li><li>Unterstützt serielle Master- und serielle Slave-Modi, per Software konfigurierbar</li></th>
        </tr>
        <tr>
            <th>I2C</th>
            <th>≤9</th>
            <th colspan="2"><li>Der SoC verfügt über bis zu 9 I2C Controller; I2C0 und I2C1 sind für die integrierte Energieverwaltung reserviert. Andere Controller erfordern geeignete Pin-Multiplexing- und Carrier-Board-Verbindungen.</li><li>Unterstützt 7-Bit- und 10-Bit-Adressmodi</li><li>Datenrate im Standardmodus bis zu 100k Bits/s, bis zu 400k Bits/s im Schnellmodus</li></th>
        </tr>
        <tr>
            <th>UART</th>
            <th>≤10</th>
            <th colspan="2"><li>Integrierte 2 64Bit-FIFOs, können separat für TX und RX verwendet werden</li><li>Unterstützt 5-Bit, 6-Bit, 7-Bit, 8-Bit serielles Senden und Empfangen von Daten, Baudrate bis zu 4Mbps</li><li>10 UARTs unterstützt den automatischen Flusskontrollmodus</li></th>
        </tr>
        <tr>
            <th>CAN</th>
            <th>≤3</th>
            <th colspan="2"><li>Unterstützt 3 CAN 2.0B-Kanäle</li><li>Unterstützt das Senden und Empfangen von CAN Standard- und erweiterten Frames</li></th>
        </tr>
        <tr>
            <th rowspan="3">Andere Schnittstelle</th>
            <th>GPIO</th>
            <th>GPIOs</th>
            <th colspan="2"><li>GPIO Spannung hängt von der E/A-Leistungsdomäne ab. VCCIO1 und VCCIO3 verwenden 1.8V in diesem Design; Gehen Sie nicht davon aus, dass alle GPIOs 3.3V sind. Passen Sie die Logikspannung der Trägerplatine an jede Pin-Domäne an und nutzen Sie bei Bedarf Pegelverschiebung.</li><li>Alle GPIOs können zum Generieren von Interrupts verwendet werden</li><li>Durch Unterstützungsniveau ausgelöste und durch Flanke ausgelöste Interrupts</li><li>Unterstützt die konfigurierbare Pull-up-Richtung (schwacher Pull-up und schwacher Pull-down)</li></th>
        </tr>
        <tr>
            <th>ADC</th>
            <th>≤7</th>
            <th colspan="2"><li>Unterstützt 7 12bit Single-Ended-Eingangs-SAR-ADCs, Abtastrate bis zu 1MS/s</li><li>SARADC_IN0 wird für die Auswahl des Startmodus verwendet; SARADC_IN1 trägt die Bezeichnung KEY/RECOVERY. Behalten Sie ihre Boot-/Recovery-Funktionen beim Entwurf externer Schaltkreise bei.</li></th>
        </tr>
        <tr>
            <th>PWM</th>
            <th>≤16</th>
            <th colspan="2"><li>Bis zu 16 On-Chip-PWMs unterstützen den Erfassungsmodus</li><li>PWM3, PWM7, PWM11, PWM15 sind für IR-Anwendungen optimiert</li></th>
        </tr>
    </tbody>
</table>
</details>

:::info   

Bei den Schnittstellenmengen in der Tabelle handelt es sich um maximale theoretische Werte für die Hardwareauslegung bzw. CPU. 

Die meisten Funktionspins haben Multiplex-Beziehungen. Informationen zur einfachen Konfiguration finden Sie im **[Pin-Funktionstabelle](#lm7-hardware-resources)** für die LM7.

:::

### Busreservierungen an Bord {#onboard-bus-reservations}

Reservieren Sie beim Entwurf einer Trägerplatine die folgenden RK3588-Busse für die integrierte Energieverwaltungsschaltung des LM7-Moduls:

| Bus | Nutzung an Bord |
| --- | --- |
| I2C0 (M2) | Steuert die CPU-Big-Core-Leistungsregler (RK860-2 / RK860-3). |
| I2C1 (M2) | Steuert den NPU-Leistungsregler (RK860-2). |
| SPI2 (M2) | Verbindet sich über die PMIC_SPI-Signale mit dem PMIC RK806-1. |

Diese Busse sind für den Modulbetrieb reserviert; Weisen Sie ihre Controller nicht neu zu und verwenden Sie kein Pin-Multiplexing für Peripheriegeräte auf der Trägerplatine. Durch die Auswahl einer anderen Mux-Gruppe (M0/M1/M2 usw.) wird kein unabhängiger Controller erstellt.

Andere UART-, SPI- und I2C-Schnittstellen müssen gemäß den LM7 LGA-Pin-Definitionen, Trägerplatinenverbindungen und Softwarekonfiguration ausgewählt werden. Ein Controller, der nicht onboard reserviert ist, ist nicht automatisch in jeder Mux-Gruppe verfügbar, und gemultiplexte Schnittstellen können nicht unbedingt gleichzeitig betrieben werden. UARTs kann auch als Bootloader oder Linux Debug-Konsole zugewiesen werden.

**Dokumentationshinweis:** Die obigen Informationen wurden mit dem Kernmodulschaltplan ArmSoM-LM7 V1.1 vom 2023-12-26 verglichen (`ArmSoM-LM7_1V1_20231226 sch.pdf`). Dies ist ein interner Kernmodul-Schaltplan, kein W3-Trägerplatinen-Schaltplan. Es wurde nicht öffentlich veröffentlicht und ist nicht auf der öffentlichen Website oder in Google Drive-Downloads enthalten. Für spezielle Pinbelegungen oder Fragen zum Trägerplatinen-Design wenden Sie sich bitte an [ArmSoM technischer Support](mailto:fae@armsom.org).

### Entwicklungskit (W3)  {#development-kit-w3}

[ArmSoM-LM7 Entwicklungskit (ArmSoM-W3)](./armsom-w3)

### Hardware-Schnittstelle (W3) {#hardware-interface-w3}
<details>
    <summary>
        Hardware-Schnittstelle (W3)
    </summary>
    <img
  src="/img/lm/armsom-lm7-development-kit.jpg"
  alt="W3 Hardware Interface"
  className="session-details-live-video"/>
</details>


<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Ressourcen {#resources}

### Quellcode {#source-code}
<div class="cards">
<a href="https://github.com/ArmSoM/manifests" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>ArmSom-bsp </h2>
            <p>Aufbau eines Linux-Systems</p>
        </div>
    </div>
</a>
<a href="https://github.com/armbian/build" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Armbian </h2>
            <p>Armbian Linux Build-Framework</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/rockchip-kernel" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📗</i>
        </div>
        <div class="content">
            <h2>W3-Kernel</h2>
            <p>Verbesserte Rockchip Linux</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/u-boot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>W3 uboot</h2>
            <p>ArmSoM/u-boot</p>
        </div>
    </div>
</a>

<a href="https://github.com/torvalds/linux/blob/master/arch/arm64/boot/dts/rockchip/rk3588-armsom-lm7.dtsi" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>LM7 Mainline-Linux</h2>
            <p>Torvalds Linux</p>
        </div>
    </div>
</a>

<a href="/de/advanced-manual/rknn-llm" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📕</i>
        </div>
        <div class="content">
            <h2>RKNN-LLM</h2>
            <p>KI-Modelle für Rockchip Chips</p>
        </div>
    </div>
</a>
</div>

### Offizielle Bilder   {#official-images}

ArmSoM stellt die folgenden offiziellen Systemabbilder bereit. Wählen Sie den passenden Produktordner und die passende Image-Version im freigegebenen Laufwerk aus.

Die folgenden Systeme wurden von ArmSoM offiziell getestet und verifiziert:  

Download-Link:
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Google Drive-Link</span>
</a>

| Logo  | Beschreibung  | Herunterladen|
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 für LM7 (W3):** <br/>Debian 12 (Bookworm) System-Images. Öffnen Sie den entsprechenden Produktordner im freigegebenen Laufwerk. Verfügbare Versionen und Desktop-Varianten werden dort aufgelistet. | [Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS für LM7 (W3):** <br/>Ubuntu 22.04 LTS-System-Images (Jammy Jellyfish). Wählen Sie das passende Bild im Produktordner im freigegebenen Laufwerk aus. | [Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **Android12 für LM7:** <br/>Android ist ein Open-Source-Betriebssystem, das auf dem Linux-Kernel basiert und hauptsächlich für mobile Geräte, Tablets und Smartwatches sowie andere intelligente Geräte verwendet wird. |[Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |

#### Release-Informationen {#release-information}

Sehen Sie sich hier die erste offizielle Veröffentlichungsankündigung für ArmSoM-W3 an:  [Systemfreigabemitteilung für ArmSoM-W3](http://forum.armsom.org/t/231115-system-release-notice-for-armsom-w3/139)

### Systeme von Drittanbietern   {#third-party-systems}

| Logo  | Beschreibung  | Herunterladen|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian für W3:** <br/>  Armbian ist ein Computing-Build-Framework, das es Benutzern ermöglicht, gebrauchsfertige Images mit funktionierenden Kerneln in variablen User-Space-Konfigurationen für verschiedene Einplatinencomputer zu erstellen. Es stellt verschiedene vorgefertigte Images für einige unterstützte Boards bereit. Diese sind normalerweise mit dem Geschmack Debian oder Ubuntu aromatisiert. | [Armbian-Bild](https://armbian.com/boards/armsom-w3) |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **Ubuntu-Rockchip für W3:** <br/> Ziel dieses Projekts ist es, ein standardmäßiges Ubuntu-Erlebnis für Rockchip RK3588-Geräte bereitzustellen. Beginnen Sie noch heute mit einem Ubuntu Server- oder Desktop-Image für eine vertraute Umgebung. | [Ubuntu-Rockchip](https://github.com/Joshua-Riek/ubuntu-rockchip/releases) |


### LM7 Hardware-Ressourcen  {#lm7-hardware-resources}

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>LM7 Hardware-Ressourcen</span>
</a>

<br/>

<div class="cards">
    <a href="https://docs.google.com/spreadsheets/d/1hcwwZbGElfGMAEaGHhuznplZgvGaaYRy/edit?usp=drive_link&ouid=116290908759287485424&rtpof=true&sd=true" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>LM7 Pin-Funktionstabelle</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>LM7 Paket</h2>
        </div>
    </div>
</a>
</div>
<br/>

#### Ressourcen für das Entwicklungskit (W3). {#development-kit-w3-resources}

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📦</i>
            </div>
            <div class="content">
                <h2>Schaltpläne</h2>
                <p>Quelldateien (Orcad)</p>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>PCB-Lötpads</h2>
            <p>PCB-Quelldateien (PADS) </p>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>2D</h2>
            <p>2D CAD-Dateien </p>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>SMD</h2>
            <p>Komponenten Positionsreferenz von W3</p>
        </div>
    </div>
</a>
</div>

### Hinweis   {#note}

:::tip

Es wird nicht empfohlen, LM7 für die 8K-Anzeige zu verwenden, da die HDMI-Ausgabe 8K sehr hohe Layout-Routing-Anforderungen stellt, die mit einem Designansatz aus Kernplatine und Basisplatine grundsätzlich nicht erreichbar sind.  

Hier sind einige Tipps für Ihre Design-Referenz:

1. Es muss auf ein einteiliges Platinendesign geachtet werden. Bitte achten Sie darauf, dass im gesamten HDMI-Signalpfad kein Lagenwechsel erfolgt.  

2. Befolgen Sie strikt die Hardware-Referenzdesignrichtlinien für Impedanzkontrolle, Leiterbahnlängenanpassung usw.  

3. Der HDMI-Anschluss ist erforderlich, um das HDMI 2.1-Protokoll zu unterstützen, 8K-kompatibel.

:::

<span id="doc-section-5" className="armsom-section-anchor" />

## Produktzertifikat {#product-certificate}

### CE/FCC/RoHS {#ce--fcc--rohs}

![armsom-lm7-ce-fc-rohs](/img/lm/armsom-lm7-ce-fc-rohs.webp)

<div className="armsom-image-caption">armsom-lm7-ce-fc-rohs</div>



## Liefererklärung {#supply-statement}

ArmSoM-LM7 bleibt mindestens bis Januar 2035 in Produktion.

## Kaufen Sie Muster  {#purchase-samples}
ArmSoM Onlineshop: [https://www.armsom.org/product-page/lm7-development-kit](https://www.armsom.org/product-page/lm7-development-kit)
 
ArmSoM Aliexpress Online-Shop: [https://www.aliexpress.com/item/3256805435700769.html](https://www.aliexpress.com/item/3256805435700769.html) 

ArmSoM Taobao-Shop: [https://item.taobao.com/item.htm?id=714003739668](https://item.taobao.com/item.htm?id=714003739668)

OEM&ODM, bitte kontaktieren Sie: sales@armsom.org

## Was sagen andere über den W3? {#what-do-others-say-about-the-w3-}

- [sbc vergleichen](https://sbc.compare/69-armsom-w3-8gb): W3-Benchmark-Vergleich auf sbc.compare

## Notizen {#notes}

:::caution [Elektrostatischer Schutz]
1. Stellen Sie vor der Handhabung des Geräts sicher, dass Sie ein antistatisches Armband tragen oder Maßnahmen zur elektrostatischen Entladung ergreifen, um Schäden an der Entwicklungsplatine zu vermeiden.
2. Die Montage sollte in einer elektrostatisch sicheren Umgebung durchgeführt werden, wobei Arbeiten unter trockenen Bedingungen und mit geringer Luftfeuchtigkeit vermieden werden sollten.
3. Bewahren Sie das Gerät bei Nichtgebrauch in einer antistatischen Tasche auf und bewahren Sie es in einer angemessen temperierten Umgebung mit geringer Luftfeuchtigkeit auf, um den Aufbau statischer Elektrizität zu verhindern.
4. Vermeiden Sie beim Umgang mit dem Gerät Reibung oder Kollisionen, um die Entstehung statischer Elektrizität zu verhindern, die zu Schäden führen könnte.
5. Vermeiden Sie beim Halten des Geräts den direkten Kontakt mit den Chips auf dem Mainboard, um statische Schäden zu vermeiden.
6. Stecken Sie keine Kabel oder andere Geräte ein oder aus, während das Gerät in Betrieb ist, um Schäden durch elektrische Überspannungen zu vermeiden.
7. Achten Sie beim Anschließen oder Trennen der GPIO/MIPI-Erweiterungsschnittstellen darauf, den Strom auszuschalten und das Netzkabel abzuziehen, um Schäden durch elektrischen Strom zu vermeiden.

:::

:::danger [Wärmemanagement]

Ohne wirksame Kühlmaßnahmen kann die Oberflächentemperatur des Hauptchips 60 Grad überschreiten. Bitte vermeiden Sie beim Umgang mit dem Gerät den direkten Kontakt mit dem SoC und den umliegenden Leistungsinduktivitäten, um Verbrennungen zu vermeiden. Stellen Sie sicher, dass die Umgebung während des Betriebs gut belüftet ist, um einen lokalen Wärmestau zu verhindern, der zu einer Überhitzung führen könnte. Stellen Sie das Gerät außerdem nicht in direktes Sonnenlicht. Es wird empfohlen, zwischen dem Beamten zu wählen [Kühlgebläse](./sige-active-cooling-kit), [Kühlkörper](./sige-diy-case1)oder Kühlkits von Drittanbietern basierend auf spezifischen Nutzungsbedingungen, um eine optimale Kühlleistung zu gewährleisten.

:::
