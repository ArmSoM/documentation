---
title: "ArmSoM CM7S | RK3588S Compute-Moduldokumentation"
description: "ArmSoM CM7S ist ein RK3588S-Rechenmodul für eingebettete KI- und Multimediasysteme mit einer 8-Kern-CPU, bis zu 6 TOPS NPU-Leistung, Speicheroptionen und hochdichten Carrier-Board-Schnittstellen."
keywords: [ArmSoM CM7S, RK3588S compute module, system on module, embedded AI, carrier board]
sidebar_label: "CM7s"
sidebar_position: 5
slug: /armsom-cm7s
image: /img/cm/armsom-cm7s.jpg
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 5
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="armsom-cm7s-product-introduction" className="armsom-section-anchor" />

<ProductIntro model="cm7s" title="ArmSoM-CM7s Produkteinführung" />

Lernen wir das ArmSoM-CM7s und ArmSoM-CM7s-IO in 5 Minuten kennen

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## CM7s Einführung {#cm7s-introduction}

**ArmSoM-CM7s Kernplatine: kompakte Größe, leistungsstarke Leistung, speziell für Deep-Embedded-Szenarien entwickelt.**
Das Board ist mit dem Rockchip RK3588S 8-Core 64-Bit-Flaggschiff-Prozessor (4×Cortex-A76 @ 2.4GHz + 4×Cortex-A55 @ 1.8GHz) ausgestattet, der auf einem Advanced basiert 8nm-Prozess, der große Rechenleistung und hervorragende Energieeffizienz bietet. Es verfügt über eine ARM-Mali-G610-Hochleistungs-GPU, die vollständig kompatibel mit den Grafik-APIs OpenGL ES 3.2, OpenCL 2.2 und Vulkan 1.2 ist. Es verfügt außerdem über eine leistungsstarke 6 TOPS NPU, die INT4/INT8/INT16-Computing mit gemischter Präzision unterstützt und Edge-KI-Inferenzen problemlos handhabt.

Das Modul bietet eine Vielzahl von Bus- und Erweiterungsschnittstellen, unterstützt eMMC Flash-Speicher unterschiedlicher Kapazität und kann in großem Umfang in industriellem IoT, Edge Computing und intelligenten Geräten eingesetzt werden.

![ArmSoM-CM7s](/img/cm/armsom-cm7s.jpg)

<div className="armsom-image-caption">ArmSoM-CM7s</div>


:::tip
 Rockchip RK3588s
Basierend auf einem starken Ökosystem und einer Vielzahl von Erweiterungszubehörteilen kann ArmSoM Benutzern dabei helfen, problemlos von Ideen über Prototypen bis hin zur Massenproduktion zu gelangen, was es zu einer idealen kreativen Plattform für Macher, Träumer und Bastler macht.

:::

:::tip

armsom-cm7s v1.1 Die CN2-Pins 2 und 4 funktionieren nicht, werden in der nächsten Version v1.2 behoben

:::

### Schlüsselparameter {#key-parameters}

* **SOC**：Rockchip RK3588S (8nm LP-Prozess)
* **CPU**：8-Kern 64-Bit（4×Cortex-A76@2.4GHz + 4×Cortex-A55@1.8GHz）
* **GPU**：ARM Mali-G610 3D GPU，unterstützt OpenGL ES3.2 / OpenCL 2.2 / Vulkan 1.2
* **NPU**：6 TOPS Rechenleistung, unterstützt gemischte INT4/INT8/INT16-Operationen
* **RAM**：Unterstützt 4GB/8GB/16GB/32GB LPDDR4/LPDDR4x
* **eMMC**：32/64/128/256GB eMMC
* **Schnittstelle**：On-Board 3×100-Pin-Anschluss (DF40C-100DP-04V), unterstützt Multiplexbusse und Steuerpins wie Typ-C/DP1.4, HDMI 2.1/eDP1.3, MIPI DPHY/CSI, USB 3.0/2.0, SATA III/PCIe 2.1 ×1, SDIO 3.0/RGMII, SDMMC und I2C/I2S/UART/SPI/CAN/PWM/GPIO.
- **Moduleingangsspannung**: 4.0V empfohlen; 5.5V dürfen nicht überschritten werden
* **Größe**：55 x 40 x 1.6 mm
* **Betriebstemperatur**：0℃ ~ 80 ℃
- **Spitzeneingangsstrom**: 3A
* **Ausgabe**: DC 3.3 V max. 600 mA und DC 1.8 V max. 600 mA
* **PCB-Größe**：55 x 40 x 1.6 mm (L x W x H)

### Stromversorgung des Moduls {#module-power-supply}

| Parameter | Empfehlung |
| --- | --- |
| Empfohlene Versorgungsspannung | 4.0V DC |
| Obergrenze der Eingangsspannung | 5.5V; nicht zu überschreitende Obergrenze, keine empfohlene Betriebsspannung |
| Spitzeneingangsstrom | 3A am Moduleingang, ohne Trägerplatine und Peripherie |

**Kann das Modul direkt mit 5V versorgt werden?**

Legen Sie die Versorgung auf geregelte 4.0V aus, statt standardmäßig 5V zu verwenden. Der PMIC-Eingang darf 5.5V nicht überschreiten. DC-DC-Regelabweichungen, Einschaltüberschwingen und Lastwechsel können diese Grenze überschreiten und den PMIC beschädigen. Planen Sie Spannungsreserve ein; die Nennspannung allein reicht zur Beurteilung nicht aus.

Die Versorgung muss den Spitzenstrom von 3A des Moduls liefern können. Trägerplatine, Peripherie und Lastwechsel erfordern zusätzliche Reserve. Prüfen Sie Spannung, Restwelligkeit und Überschwingen am Moduleingang. Diese Angaben gelten nur für das Modul. Für DC-Buchsen, USB und Peripherie gelten die jeweiligen Spezifikationen. Eine Träger-Eingangsspannung wie 12V darf nicht direkt an die Versorgungspins des Moduls angeschlossen werden.


### Modulschnittstellen und Multiplexfunktionen {#module-interfaces}

CM7s stellt Display-, Kamera-, USB- und Speichererweiterungssignale über seine Board-to-Board-Anschlüsse für kundenspezifische Trägerdesigns bereit. Die folgende Tabelle beschreibt die Signalfähigkeiten des Moduls. Die Anzahl der physischen Anschlüsse und die verfügbaren Funktionen hängen von der Hardware- und Softwarekonfiguration des Trägers ab.

| Schnittstellenkategorie | Zählen und Funktionieren | Notizen |
| --- | --- | --- |
| Typ-C / DisplayPort | 1 USB 3.0 / DP 1.4 Signalgruppe | Der Schaltplan listet die DP-Modi 4-Lane, Typ-C USB und die kombinierten DP-Modi USB + 2-Lane auf; Die Verfügbarkeit hängt vom Mobilfunkanbieter und der Software ab. |
| HDMI / eDP | 1× HDMI 2.1 oder eDP 1.3 | Multiplex-Alternativen, nicht zwei unabhängige Ports. |
| USB | Typ-C USB 3.0 Kanal + 1 optionaler Multiplex-Kanal USB 3.0; 3× USB 2.0 | Der Typ-C-Kanal ist von der Hochgeschwindigkeits-Erweiterungsgruppe 2 unten getrennt. USB 2.0 umfasst 1× OTG + 2× Host; Multiplexfunktionen oder Hub-Downstream-Ports dürfen nicht doppelt gezählt werden. |
| SDMMC | 1× SDMMC | Zur Speichererweiterung auf dem Träger. |
| SDIO / RGMII | SDIO 3.0 oder RGMII | Vom Trägerdesign ausgewählte Multiplex-Alternativen, nicht zwei unabhängige Schnittstellen. |
| MIPI D-PHY TX | 1× 4-Lane + 1× 2-Lane | Zwei Sendeschnittstellen zur Displayerweiterung. |
| MIPI D-PHY RX | 2× 2-Spur | Zwei Empfangsschnittstellen zur Kameraerweiterung. |
| MIPI CSI RX | 1× 4-Lane oder 2× 2-Lane | Alternative Spurkonfigurationen entsprechend der Kameraverkabelung und -konfiguration ausgewählt. |
| Hochgeschwindigkeits-Erweiterungsgruppe 1 | 1× SATA III oder PCIe 2.1 ×1 | Wählen Sie eine Funktion für diese Signalgruppe aus. |
| Hochgeschwindigkeits-Erweiterungsgruppe 2 | 1× SATA III, PCIe 2.1 ×1 oder USB 3.0 | Wählen Sie eine Funktion für diese Signalgruppe; Bei den drei Alternativen handelt es sich nicht um gleichzeitig verfügbare Ports. |

:::note
 Trägerdesign und Schnittstellen-Multiplexing
„Oder“ kennzeichnet alternative Funktionen innerhalb einer Signalgruppe. Addieren Sie diese Alternativen nicht als gleichzeitig verfügbare Ports. Der Typ-C-/DP-Kanal unterstützt auch kombinierte USB + DP-Lane-Konfigurationen im Schaltplan, sodass es sich nicht immer um eine sich gegenseitig ausschließende Wahl handelt. Typ-C beschreibt einen Steckerformfaktor; DP- und USB-Funktionen erfordern die entsprechende Trägerschaltung. Bestätigen Sie Pin-Zuweisungen, Lane-Zuordnungen und Kombinationen zur gleichzeitigen Verwendung anhand des Schaltplans, der Pin-Definitionen und der Gerätebaumkonfiguration für die entsprechende Hardware-Revision.

:::

<span id="doc-section-2" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## CM7s Hardware-Info {#cm7s-hardware-info}

### Hardware-Schnittstelle {#hardware-interface}

![ArmSoM-CM7s-front & back](/img/cm/cm7s-interface.jpg)

<div className="armsom-image-caption">ArmSoM-CM7s-vorne &amp; hinten</div>


:::tip
- Konzipiert als Board-to-Board-Steckverbinder

:::

### ArmSoM CM7s vs. Raspberry Pi CM5 {#armsom-cm7s-vs-raspberry-pi-cm5}
Hier ist eine Vergleichstabelle der Spezifikationen für den ArmSoM CM7s und den Raspberry Pi CM5:

| Spezifikation                | ArmSoM CM7s                             | Raspberry Pi CM5               |
|------------------------------|-----------------------------------------|--------------------------------|
| **Prozessor**                | **RK3588S SoC**                         | Broadcom BCM2712               |
| **CPU-Architektur**         | **Quad-Core-ARM-Cortex-A76 und Quad-Core-Cortex-A55** | Quad-Core ARM Cortex-A76   |
| **GPU**                      | **ARM Mali-G610 MP4**                   | VideoCore VII                  |
| **NPU**                      | **6 TOPS Rechenleistung**              | Keine eingebaute NPU                |
| **Erinnerung**                   | **Unterstützt bis zu 32GB LPDDR4X**          | 2GB, 4GB, 8GB, 16GB LPDDR4      |
| **Lagerung**                  | eMMC Speicher (optionale Kapazität)        | eMMC Speicher (optionale Kapazität) |
| **Ausgabe anzeigen**           | HDMI 2.1 / eDP 1.3; USB 3.0 / DP 1.4 Kanal (einschließlich kombinierter USB + DP-Modi) | 2x HDMI 2.0                    |
| **Videoauflösung**         | **Unterstützt 8K@60fps**                   | Unterstützt 4K@60fps              |
| **Netzwerkschnittstelle**        | GMAC-Signale freigelegt; RJ45 auf CM7s-IO | 1x Gigabit-Ethernet-Port       |
| **USB Ports**                | Typ-C USB 3.0 + optional gemultiplext USB 3.0; 3× USB 2.0 | 2xUSB3.0，1xUSB2.0             |
| **GPIO**                     | GPIO freigelegt durch Platinen-zu-Platine-Anschlüsse; 40-Pin-Header auf CM7s-IO | 40 Pin GPIO                    |
| **Erweiterbarkeit**            | 1× SATA III / PCIe 2.1 ×1; 1× SATA III / PCIe 2.1 ×1 / USB 3.0 (multiplext innerhalb jeder Gruppe) | 1x PCIe 2.0                    |
| **Kameraschnittstelle**         | 2× 2-Lane D-PHY RX; CSI RX: 1× 4-Lane oder 2× 2-Lane | 2x 4-Kanal MIPI CSI     |
| **Anzeigeschnittstelle**        | MIPI D-PHY TX:1× 4-Lane + 1× 2-Lane | 2x 4-Kanal MIPI DSI     |
| **Leistungsaufnahme**              | 4.0V empfohlen; 5.5V dürfen nicht überschritten werden | 5V                          |
| **Abmessungen**               | 55mm x 40mm                               | 55mm x 40mm                    |
| **Betriebssystemunterstützung** | Debian, Android, Ubuntu, Armbian usw.    | Raspberry Pi OS, Ubuntu usw.  |
| **Primäre Anwendungsfälle**        | High-End-Tablets, Edge Computing, KI, Cloud Computing, AR/VR, Smart Security, Smart Home und mehr  | Eingebettete Systeme, industrielle Steuerung, KI/maschinelles Lernen, Digital Signage, IoT, Edge Computing       |

### Produktblockdiagramm {#product-block-diagram}

![ArmSoM-CM7s-product](/img/cm/cm7s-product.png)

<div className="armsom-image-caption">ArmSoM-CM7s-Produkt</div>


### Hardware-Spezifikationen {#hardware-specs}
<table>
    <thead>
        <tr>
            <th>Kategorie</th>
            <th>Funktion</th>
      </tr>
    </thead>
    <tbody align="left">
    <tr>
            <th>SOC</th>
            <th><li>RockChip RK3588S</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3588S Quad-Core-Cortex-A76 @ 2.4GHz und Quad-Core-Cortex-A55 @ 1.8GHz, 8nm-Prozess</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>ARM Mali-G610 MP4 GPU</li><li>ARM Mali-G610 MP4 Quad-Core-GPU, unterstützt OpenGL ES 1.1/2.0/3.2, OpenCL 2.2, Vulkan 1.1/1.2, mit einer Rechenleistung von 450 GFLOPS</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS@INT8</li><li>Unterstützt gemischte Operationen INT4, INT8, INT16 und FP16</li><li>Unterstützt Deep-Learning-Frameworks: TensorFlow, PyTorch, Caffe und mehr.</li></th>
        </tr>
         <tr>
            <th>VPU/Codec</th>
            <th><li>Hardware-Dekodierung: unterstützt 8K@60fps (H.265/VP9/AVS2), 8K@30fps (H.264) und 4K@60fps (AV1).</li><li>Hardware-Kodierung: 8K@30fps (H.265/H.264), mit gleichzeitiger Kodierung und Dekodierung.</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>Integrierter 48MP ISP, unterstützt HDR und 3DNR</li></th>
        </tr>
        <tr >
            <th>RAM</th>
            <th><li>Unterstützt 4GB/8GB/16GB/32GB LPDDR4/LPDDR4x</li></th>
        </tr>
        <tr >
            <th>Blitz</th>
            <th><li>32GB/64GB/128GB/256GB eMMC</li><li>SDMMC-Signale freigelegt; Der microSD-Sockel befindet sich am Träger</li><li>PCIe 2.1 ×1 Signale ausgesetzt; CM7s-IO bietet einen M.2 Key M-Sockel (PCIe 2.1 ×1)</li></th>
        </tr>
        <tr>
            <th>Anzeige</th>
            <th><li>1× HDMI 2.1 oder eDP 1.3; HDMI unterstützt 8K@60Hz oder 4K@120Hz</li><li>1 USB 3.0 / DP 1.4 Signalgruppe, einschließlich kombinierter USB + DP-Modi; DP unterstützt bis zu 8K@30Hz</li><li>MIPI D-PHY TX: 1× 4-Lane + 1× 2-Lane; MIPI DSI unterstützt bis zu 4K@60Hz</li></th>
        </tr>
        <tr>
            <th>Kamera</th>
            <th><li>MIPI D-PHY RX: 2× 2-Lane</li><li>MIPI CSI RX: 1× 4-Lane oder 2× 2-Lane</li><li>Bis zu 2.5Gbps pro Spur; Die verfügbaren Kombinationen hängen von der Trägerverkabelung und der Softwarekonfiguration ab</li></th>
        </tr>
        <tr>
            <th>Netzwerk</th>
            <th>
              <li>1x GMAC, bietet RGMII/RMII-Schnittstellenausgabe</li><li>SDIO 3.0 oder RGMII: Multiplexsignale, ausgewählt entsprechend dem Trägerdesign</li>
            </th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>Gruppe 1: 1× SATA III oder PCIe 2.1 ×1</li><li>Gruppe 2: 1× SATA III, PCIe 2.1 ×1 oder USB 3.0</li><li>Wählen Sie eine Funktion innerhalb jeder Multiplexgruppe aus</li></th>
        </tr>
         <tr>
            <th>USB</th>
            <th><li>Typ-C USB 3.0 Kanal; 1 zusätzlicher optionaler Multiplex-Kanal USB 3.0; 3× USB 2.0</li><li>Der optionale Kanal USB 3.0 teilt sich die Hochgeschwindigkeitserweiterungsgruppe 2 mit PCIe / SATA; Der Typ-C-Kanal ist separat</li><li>Die Typ-C-/DP-Funktionalität hängt vom Trägerdesign ab</li></th>
        </tr>
        <tr>
            <th>Audio</th>
            <th><li>SPDIF_Tx x2</li><li>I2S x4</li><li>PDM x2</li></th>
        </tr>
         <tr>
            <th rowspan="3">Andere</th>
            <th ><li>UART DEBUG x1</li><li>Lüftersteuerungs- und RTC-bezogene Signale offengelegt; Lüfteranschluss, RTC-IC und Batterieanschluss am CM7s-IO</li></th>
        </tr>
    </tbody>
</table>

### RK3588S Blockdiagramm {#rk3588s-block-diagram}
<details>
    <summary>
        RK3588S Blockdiagramm
    </summary>
    <img
  src="/img/sige/rk3588s.png"
  alt="rk3588S block diagram"
  className="session-details-live-video"/>
</details>

### Pin-Definition {#pin-definition}

![ArmSoM-cm7s-pinlist](/img/cm/cm7s-pinlist.png)

<div className="armsom-image-caption">ArmSoM-cm7s-pinlist</div>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>ArmSoM-CM7s_Pinout</span>
</a>
<br/>

### Hardware-Dokumentation {#hardware-documentation}

Erhalten Sie CM7s- und CM7s-IO-Schaltpläne, DXF-Dateien und andere Hardwarematerialien
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Google Drive-Link</span>
</a>

<br/>
<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>CM7s / CM7s-IO SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>CM7s / CM7s-IO 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>CM7s / CM7s-IO SMD</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📑</i>
        </div>
        <div class="content">
            <h2>Datenblatt</h2>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>💡</i>
        </div>
        <div class="content">
            <h2>Fall 3D</h2>
        </div>
    </div>
</a>
</div>
<br/>

<span id="doc-section-3" className="armsom-section-anchor" />

## CM7s-IO Einführung {#cm7s-io-introduction}
Das CM7s-IO ist das IO-Board für das ArmSoM CM7s mit den Maßen 100x79x41 mm. Es eignet sich hervorragend zum schnellen Evaluieren der Funktionen der ArmSoM CM7s-Plattform, zum Debuggen von Peripherietreibern und zum Entwickeln von Systemprototypen. Es kann auch als Referenz-Hardwaredesign für Produkte wie Industrie-Gateways, Edge-KI-Inferenzterminals und interaktive Multimedia-Geräte dienen und Benutzern einen reibungslosen Übergang vom Prototyping zur Massenbereitstellung erleichtern.

<span id="doc-section-4" className="armsom-section-anchor" />

## CM7s-IO-Hardware-Info {#cm7s-io-hardware-info}

### Hardware-Spezifikationen {#hardware-specs-1}

Das CM7s-IO-Board ist ein Erweiterungsboard, das speziell für das CM7s-Rechnermodul entwickelt wurde und bei der System- und Embedded-Board-Entwicklung helfen soll.

- 1x HDMI Ausgang, 1x Typ-C (DP) Ausgang
- 4× USB 3.0 Typ-A (erweitert um einen RTS5411S USB Hub und gemeinsame Nutzung seines Upstream-Links)
- Unterstützt Gigabit Ethernet RJ45
- Firmware-Flashing und Gerätemodus über USB Typ-C
- GPIO: 40-Pin-Header
- Stromanschluss: DC-Hohlbuchse für 12V-Stromeingang
- Erweiterung: M.2 (M-Taste, PCIe 2.1 ×1), microSD
- MIPI DSI: 1x 4-Lane MIPI DSI, unterstützt bis zu 4K@60fps (x4)
- MIPI CSI0: 1x 4-Spur MIPI CSI, bis zu 2.5Gbps pro Spur
- MIPI CSI1: 1x 2-Spur MIPI CSI, bis zu 2.5Gbps pro Spur
- Andere: HPOUT, FAN, VRTC
- Abmessungen: 100 x 79 x 1.6 mm (3.94 × 3.11 × 0.06 Zoll)
- Gewicht: 60g

### Hardware-Schnittstelle {#hardware-interface-1}

![ArmSoM-CM7s-IO](/img/cm/cm7s-io-layout.png)

<div className="armsom-image-caption">ArmSoM-CM7s-IO</div>


:::tip

Das CM7s-IO Board nutzt 12V Gleichstrom.

:::
### Pin-Definition {#pin-definition-1}

<details id="board-40pin">
    <summary>
       40-PIN-Buchse
    </summary>


![ArmSoM CM7S 40Pin](/img/board-pinouts/cm7s-40pin.svg)

[Öffnen Sie die Pinbelegung in voller Größe](/img/board-pinouts/cm7s-40pin.svg)

Geprüft anhand des Schaltplans CM7S-IO V1.0. Die Zahlen im Diagramm sind physische Pins. NC bedeutet nicht verbunden; DNP bedeutet nicht besiedelt. Alternative Funktionen erfordern eine passende Systemkonfiguration; Legacy-GPIO-Nummern sind keine Linux GPIOchip-Zeilenoffsets.

<div className='gpio_style'>

| GPIO Nummer (alt) | Funktion | Physischer Pin | Physischer Pin | Funktion | GPIO Nummer (alt) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| — | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V | — |
| 63 | GPIO1_D7 / PWM15_IR_M3 / UART1_CTSN_M1 / I2C8_SDA_M2 | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V | — |
| 62 | GPIO1_D6 / PWM14_M2 / UART1_RTSN_M1 / I2C8_SCL_M2 | <div className='green'>5</div> | <div className='black'>6</div> | GND | — |
| 39 | GPIO1_A7 / PWM3_IR_M3 / SPI2_CS0_M0 / PDM1_SDI0_M1 | <div className='green'>7</div> | <div className='green'>8</div> | UART2_TX_M0 / GPIO0_B5 / I2S1_MCLK_M1 / I2C1_SCL_M0 | 13 |
| — | GND | <div className='black'>9</div> | <div className='green'>10</div> | UART2_RX_M0 / GPIO0_B6 / I2S1_SCLK_M1 / I2C1_SDA_M0 | 14 |
| 130 | GPIO4_A2 / I2S1_LRCK_M0 / SPI0_CLK_M1 | <div className='green'>11</div> | <div className='green'>12</div> | GPIO3_B2 / UART2_RX_M2 / I2S2_SDI_M1 / PWM3_IR_M1 | 106 |
| 131 | GPIO4_A3 / UART0_TX_M2 | <div className='green'>13</div> | <div className='black'>14</div> | GND | — |
| 18 | GPIO0_C2 | <div className='green'>15</div> | <div className='green'>16</div> | GPIO1_A0 / UART6_RX_M1 / SPI4_MISO_M2 / I2C2_SDA_M4 | 32 |
| — | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | GPIO1_A1 / UART6_TX_M1 / SPI4_MOSI_M2 / I2C2_SCL_M4 | 33 |
| 42 | GPIO1_B2 / UART4_RX_M2 / SPI0_MOSI_M2 / PDM1_SDI3_M1 | <div className='green'>19</div> | <div className='black'>20</div> | GND | — |
| 41 | GPIO1_B1 / SPI0_MISO_M2 / PDM1_SDI2_M1 | <div className='green'>21</div> | <div className='green'>22</div> | GPIO1_B0 / SPI2_CS1_M0 / PDM1_SDI1_M1 | 40 |
| 43 | GPIO1_B3 / UART4_TX_M2 / SPI0_CLK_M2 / PDM1_CLK1_M1 | <div className='green'>23</div> | <div className='green'>24</div> | GPIO1_B4 / UART7_RX_M2 / SPI0_CS0_M2 / PDM1_CLK0_M1 | 44 |
| — | GND | <div className='black'>25</div> | <div className='green'>26</div> | GPIO1_B5 / UART7_TX_M2 / SPI0_CS1_M2 | 45 |
| 57 | GPIO1_D1 / SPI1_MOSI_M2 / UART6_RX_M2 / I2C7_SDA_M0 / PDM0_SDI1_M0 / I2S0_SDO2 / I2S0_SDI3 | <div className='green'>27</div> | <div className='green'>28</div> | GPIO1_D0 / SPI1_MISO_M2 / UART6_TX_M2 / I2C7_SCL_M0 / I2S0_SDO1 | 56 |
| 58 | GPIO1_D2 / SPI1_CLK_M2 / UART4_TX_M0 / PWM0_M1 / I2C1_SCL_M4 / PDM0_SDI2_M0 / I2S0_SDO3 / I2S0_SDI2 | <div className='green'>29</div> | <div className='black'>30</div> | GND | — |
| 59 | GPIO1_D3 / SPI1_CS0_M2 / UART4_RX_M0 / PWM1_M1 / I2C1_SDA_M4 / PDM0_SDI3_M0 / I2S0_SDI1 | <div className='green'>31</div> | <div className='green'>32</div> | GPIO4_B2 / CAN1_RX_M1 / PWM14_M1 / I2S1_SDO1_M0 / UART8_RTSN_M0 / SPI0_CS0_M1 / I2C7_SCL_M3 | 138 |
| 139 | GPIO4_B3 / CAN1_TX_M1 / PWM15_IR_M1 / I2S1_SDO2_M0 / UART8_CTSN_M0 / I2C7_SDA_M3 | <div className='green'>33</div> | <div className='black'>34</div> | GND | — |
| 52 | GPIO1_C4 / SPI4_CS1_M0 / PWM11_IR_M2 / I2C2_SDA_M3 / PDM0_CLK1_M0 | <div className='green'>35</div> | <div className='green'>36</div> | GPIO1_D5 / SPI1_CS1_M2 / PDM0_SDI0_M0 | 61 |
| 54 | GPIO1_C6 / PWM15_IR_M2 / I2C4_SDA_M4 / PDM0_CLK0_M0 | <div className='green'>37</div> | <div className='green'>38</div> | GPIO0_C4 / I2C4_SDA_M2 / PDM0_CLK1_M1 / UART0_RX_M0 / PWM2_M0 | 20 |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | GPIO0_C5 / I2S1_SDI0_M1 / I2C4_SCL_M2 / PWM4_M0 / UART0_TX_M0 | 21 |

</div>
</details>

<details>
    <summary>
        FAN
    </summary>
0.8mm-Anschluss (CN5)

|Pin |Aufgabe |   Beschreibung |
 :--------: | :---------: | :--------: | 
|1    | VCC5V0_DEVICE_S0 | 5V Leistungsabgabe |
|2    | GND | GND | 
|3    | Geschaltete Rückkehr | Verbunden mit dem Q45-Kollektor und gesteuert durch FAN_PWM6_M0 über Q45/Q46; kein direkter PWM-Pin mit Logikpegel |
</details>

<details>
    <summary>
        HPOUT
    </summary>
0.8mm-Anschluss (CN4)

|Pin        | Aufgabe  | Beschreibung|
|:--------: | :---------: | :--------:  | 
|1          | AOR         | Rechter Kanal      |
|2          | AOL         | Linker Kanal      |
|3          | GND         | GND      |
</details>

<details>
    <summary>
        VRTC
    </summary>

0.8mm-Anschluss (J27)

|Pin        | Aufgabe  | Beschreibung|
 :--------: | :---------: | :--------: | 
|1          | +         | Positive Elektrode  |
|2          | -         | negative Elektrode  |
</details>

<span id="doc-section-5" className="armsom-section-anchor" />

## Erste Schritte {#getting-started}

<a href="#product-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>CM7s-IO Benutzerhandbuch</h2>
            <p>So beginnen Sie mit der Verwendung Ihres CM7s-Kits</p>
        </div>
    </div>
</a>

<span id="doc-section-6" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Entwicklungsmaterialien {#development-materials}

### SDK-Quellcode {#sdk-source-code}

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
            <h2>CM7s Kernel</h2>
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
            <h2>CM7s uboot</h2>
            <p>ArmSoM/u-boot</p>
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

### Link zum Cloud-Laufwerk {#cloud-drive-link}
Google Drive-Links, einschließlich Software- und Hardwareinformationen:
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Google Drive-Link</span>
</a>

### Offizieller Spiegel {#official-mirror}

ArmSoM stellt die folgenden offiziellen Systemabbilder bereit. Wählen Sie den passenden Produktordner und die passende Image-Version im freigegebenen Laufwerk aus. [Wie flashe ich ein Systemabbild?](/getting-start/flash-img)📤📤

Die folgenden Systeme wurden von ArmSoM offiziell getestet und verifiziert:

| Logo | Beschreibung | Herunterladen |
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 für CM7s-IO:** <br/>Debian 12 (Bookworm) System-Images. Öffnen Sie den entsprechenden Produktordner im freigegebenen Laufwerk. Verfügbare Versionen und Desktop-Varianten werden dort aufgelistet. | [Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS für CM7s-IO:** <br/>Ubuntu 22.04 LTS-System-Images (Jammy Jellyfish). Wählen Sie das passende Bild im Produktordner im freigegebenen Laufwerk aus. | [Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Spiegel eines Drittanbieters {#third-party-mirror}

| Logo  | Beschreibung  | Herunterladen|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian für CM7s-IO:** <br/>  Armbian ist ein Computing-Build-Framework, mit dem Benutzer gebrauchsfertige Images mit funktionierenden Kerneln basierend auf verschiedenen Einplatinencomputerkonfigurationen erstellen können. Es bietet eine Vielzahl vorgefertigter Images für einige unterstützte Einplatinencomputer, die normalerweise auf Debian oder Ubuntu basieren. | [Armbian Bild](https://armbian.com/boards/armsom-cm7s-io) |

<span id="product-manual" className="armsom-section-anchor" />

## Benutzerhandbuch {#user-manual}
### 1. Vorbereitung für den Einstieg {#1-preparation-for-getting-started}

#### Werkzeugvorbereitung {#tool-preparation}

Für das Kit benötigen Sie ein Netzteil. Wählen Sie zum Starten entweder den integrierten eMMC-Speicher oder eine microSD-Karte. Das weitere Zubehör richtet sich nach dem Einsatz.

| Einsatz | Benötigte Ausstattung |
| --- | --- |
| Stromversorgung | CM7s + CM7s-IO V1.0 und ein Netzteil (12 V DC) mit Hohlstecker mit 5,5 mm Außendurchmesser, passend zum 2,0-mm-Mittelstift der Buchse. |
| Integrierten eMMC-Speicher beschreiben | Verbinden Sie den USB-C-Anschluss von CM7s-IO über ein USB-C-Datenkabel mit einem Computer. Lassen Sie die Stromversorgung während des Schreibens angeschlossen. |
| Von microSD starten | Eine microSD-Karte (TF) mit mindestens 8 GB und Class 10 oder höher sowie ein Kartenleser. |
| Lokaler Desktop | Monitor mit HDMI, passendes Videokabel, Tastatur und Maus. |
| Fernzugriff per SSH | Richten Sie bei der Erstinstallation Hostnamen, Benutzerkonto, Netzwerk und SSH ein. Für eine Kabelverbindung benötigen Sie ein Ethernet-Kabel. |
| Kamera | Für OV13850 mit vier Datenleitungen eignet sich [ArmSoM Camera Module 1](./armsom-camera-module1). Für IMX219 mit zwei Datenleitungen eignen sich [Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) oder [ArmSoM Camera Module 2](./armsom-camera-module2). |
| MIPI-Display | [Display 10 HD](./armsom-display-10-hd) |
| Optionales Zubehör | Kabelgebundener 3,5-mm-Kopfhörer. Zur Aufnahme dient das integrierte Mikrofon. |

ArmSoM hat folgende SanDisk-Karten getestet: 32 GB microSD für die Entwicklung, 32 GB für Dashcams oder Überwachung im Dauerbetrieb, 8 GB Class 10 und 128 GB Class 10 microSDXC (48 MB/s).

#### Stromversorgung {#power-supply}

Schließen Sie das 12-V-Gleichspannungsnetzteil an die Hohlbuchse von CM7s-IO an. Der Pluspol liegt innen.

#### Zum Anmelden ist ein Konto erforderlich {#account-needed-to-log-in}
| Benutzername | Passwort
| :----: | :----: |
| root | root | 
| armsom | armsom | 

#### Zubehör {#accessory}

Das offizielle Zubehör, das wir für den ArmSoM-CM7s-IO entwickelt haben, soll Ihnen dabei helfen, die beste Leistung aus Ihrem Computer herauszuholen.

<div class="cards cards--two-column">
<a href="./armsom-display-10-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-10hd.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Anzeige-10-hd</h2>
        <p>10.1-Zoll-Touchscreen-Display, kann für interaktive Projekte wie Unterhaltungssysteme und Informations-Dashboards verwendet werden.</p>
    </div>
</div>
</a>

<a href="./armsom-camera-module1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-camera-module1-real.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Kameramodul1</h2>
        <p>Das Kameramodul1 ist mit dem OV13850 kompatibel und ein Kameramodul mit geringem Stromverbrauch.</p>
    </div>
</div>
</a>

<a href="./armsom-camera-module2" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/camera-module2.webp')} alt="ArmSoM Camera Module 2 (IMX219)"/>
    </div>
    <div class="card-content">
        <h2>Kameramodul 2</h2>
        <p>MIPI-CSI-2-Kameramodul mit einem Sony-IMX219-Sensor und 8 Megapixeln.</p>
    </div>
</div>
</a>

<a href="./sige-active-cooling-kit#cm5-cm7s" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/heatsinks/cm5-cm7s-front-optimized.webp')} alt="ArmSoM Aktiver Kühlsatz · CM5 / CM7S" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>ArmSoM Aktiver Kühlsatz</h2>
        <p>Kühlkörper und Lüfter für CM5 / CM7S.</p>
    </div>
</div>
</a>
</div>

### 2. Flash-Optionen {#2-choose-burning-method}

<FlashOptions model="cm7s" />

## Schnittstellen- und Leistungstests {#interface-performance-tests}

### 3. Schnittstellennutzung {#3-interface-usage}

Wenn Sie das CM7s-Kit zum ersten Mal verwenden, machen Sie sich bitte zunächst mit den Produkten vertraut. [CM7s Hardware-Schnittstelle](./armsom-cm7s#hardware-interface) und [CM7s-IO Hardware-Schnittstelle](./armsom-cm7s#hardware-interface-1)，damit Sie den folgenden Inhalt besser verstehen können.

#### 3.1 Debuggen der seriellen Schnittstelle {#31-debugging-serial-port}

Schließen Sie den USB-TTL-Adapter (CH340) an die 40-polige Stiftleiste des CM7s-IO an. Verbinden Sie TX und RX über Kreuz und GND mit GND.

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![Debug-UART des CM7s-IO. Pin 6 (GND) an GND, Pin 8 (TX) an RX und Pin 10 (RX) an TX anschließen.](/img/cm/cm-io-debug-uart.svg)

<figcaption>Liegt die RESET-Taste links, sind die Pins der rechten Spalte von oben nach unten gerade nummeriert, beginnend mit Pin 2.</figcaption>
</figure>

:::tip

Parameter der seriellen Kommunikation
- Baudrate: 1500000
- Datenbits: 8
- Stoppbits: 1
- Parität: Keine
- Flusskontrolle: Keine

:::

#### 3.2 Ethernet-Port {#32-ethernet-port}

1. Stecken Sie zunächst ein Ende des Ethernet-Kabels in den Ethernet-Port des ArmSoM-CM7s-IO und das andere Ende in den Router, um sicherzustellen, dass das Netzwerk ordnungsgemäß funktioniert.
2. Sobald das System startet, weist es der Ethernet-Karte automatisch über DHCP eine IP-Adresse zu, ohne dass eine weitere Konfiguration erforderlich ist.
3. Auf dem System ArmSoM-CM7s Linux wird der Befehl zum Überprüfen der IP-Adresse unten angezeigt, wobei end1 der Name des Ethernet-Geräts ist.

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host noprefixroute
       valid_lft forever preferred_lft forever
2: dummy0: <BROADCAST,NOARP> mtu 1500 qdisc noop state DOWN group default qlen 1000
    link/ether 46:fc:71:98:e2:45 brd ff:ff:ff:ff:ff:ff
3: end1: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether d6:3c:08:0f:a4:05 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.156/24 brd 192.168.1.255 scope global dynamic noprefixroute end1
       valid_lft 43188sec preferred_lft 43188sec
    inet6 fd45:d3b4:e549::8a2/128 scope global dynamic noprefixroute
       valid_lft 43186sec preferred_lft 43186sec
    inet6 fd45:d3b4:e549:0:54c0:d3b4:6f75:62be/64 scope global dynamic noprefixroute
       valid_lft 5386sec preferred_lft 2686sec
    inet6 fe80::aeef:d7f3:1189:902b/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```
Nach dem Start des CM7s gibt es drei Möglichkeiten, die IP-Adresse zu überprüfen:

- Schließen Sie einen HDMI-Monitor an, melden Sie sich am System an und geben Sie über das Terminal ein `ip a` Befehl zum Überprüfen der IP-Adresse.
- Verbinden Sie a [Debuggen Sie die serielle Schnittstelle](./armsom-cm7s#31-debugging-serial-port) und geben Sie über das Terminal das ein `ip a` Befehl zum Überprüfen der IP-Adresse.
- Wenn Sie nicht über einen seriellen Debug-Anschluss oder einen HDMI-Monitor verfügen, können Sie die IP-Adresse des Ethernet-Anschlusses des CM7s-Kits auch über die Verwaltungsschnittstelle des Routers überprüfen. Allerdings kann es manchmal vorkommen, dass die IP-Adresse auf dem Router nicht sichtbar ist. Wenn die IP-Adresse nicht sichtbar ist, beheben Sie den Fehler wie folgt:
    - Überprüfen Sie zunächst, ob das Linux-System normal gestartet ist. Wenn das grüne Licht am CM7s Kit dauerhaft leuchtet, ist es im Allgemeinen ordnungsgemäß gestartet.
    - Überprüfen Sie, ob das Ethernet-Kabel fest angeschlossen ist, oder versuchen Sie es mit einem anderen Kabel.
    - Versuchen Sie es mit einem anderen Router, da Probleme aufgetreten sind, bei denen Router IP-Adressen nicht richtig zuweisen können oder die zugewiesene IP-Adresse nicht auf dem Router angezeigt wird.
    - Wenn kein anderer Router verfügbar ist, müssen Sie einen HDMI-Monitor anschließen oder einen seriellen Debug-Port verwenden, um die IP-Adresse zu überprüfen.

:::tip

Beachten Sie, dass für die automatische DHCP-IP-Zuweisung auf dem CM7s keine Konfiguration erforderlich ist.

:::

4. Verwenden Sie das Ping-Dienstprogramm, um die Netzwerkkonnektivität zu überprüfen.

Der folgende Befehl testet die Netzwerkkonnektivität. Sie können den Ping-Vorgang stoppen, indem Sie Strg+C drücken.
```bash
armsom@armsom:~$ sudo ping -I end1 www.baidu.com
PING www.wshifen.com (103.235.46.96) from 192.168.1.156 end1: 56(84) bytes of data.
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=1 ttl=44 time=311 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=2 ttl=44 time=311 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=3 ttl=44 time=312 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=5 ttl=44 time=312 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=6 ttl=44 time=311 ms
^C
--- www.wshifen.com ping statistics ---
6 packets transmitted, 5 received, 16.6667% packet loss, time 5021ms
rtt min/avg/max/mdev = 311.040/311.447/311.866/0.296 ms
```
:::tip

Nur normale Benutzer müssen sudo verwenden; root nicht.

:::

#### 3.3 HDMI {#33-hdmi}

CM7s-IO unterstützt HDMI bis 8Kp60.

1. Verbinden Sie das CM7s-IO über ein HDMI-Kabel mit einem HDMI-Monitor.
2. Nach dem Booten von Linux zeigt die Bildausgabe auf dem HDMI-Monitor an, dass der HDMI-Port ordnungsgemäß funktioniert.

:::tip

Hinweis: Obwohl viele Laptops über einen HDMI-Anschluss verfügen, dient dieser normalerweise nur der Ausgabe und unterstützt keine HDMI-Eingabe. Dies bedeutet, dass die HDMI-Ausgabe eines anderen Geräts nicht auf dem Laptop-Bildschirm angezeigt werden kann.
Bevor Sie den HDMI-Ausgang des Entwicklungsboards an einen Laptop anschließen, stellen Sie sicher, dass der Laptop den HDMI-Eingang unterstützt.
Sollte keine HDMI-Anzeige vorhanden sein, prüfen Sie zunächst, ob das installierte System über eine Desktop-Umgebung verfügt. Eine Serverversion zeigt nur das Terminal an.

:::

##### HDMI-zu-VGA-Anzeigetest {#hdmi-to-vga-display-test}
1. Bereiten Sie folgendes Zubehör vor:
- HDMI-zu-VGA-Adapter
- Ein VGA-Kabel und ein Monitor mit VGA-Anschluss

2. Der HDMI-zu-VGA-Anzeigetest ist unten dargestellt.

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip

Bei Verwendung der HDMI-zu-VGA-Anzeigeausgabe sind keine Einstellungen am CM7s Kit oder in Linux erforderlich; Der HDMI-Ausgang des Entwicklungsboards muss nur ordnungsgemäß funktionieren. Wenn der Test fehlschlägt, überprüfen Sie den HDMI-zu-VGA-Adapter, das VGA-Kabel und den Monitor.

:::

#### 3.4 DP-Display (Typ-C) {#34-dp-display-type-c}

Der Typ-C-Port am CM7s-IO unterstützt DisplayPort (DP)-Videoausgabe. Um einen Monitor mit einem Typ-C-Videoeingang anzuschließen, verwenden Sie ein voll ausgestattetes USB-C-zu-USB-C-Kabel, das die Videoübertragung im DP-Alt-Modus unterstützt. Ein reines Ladekabel USB-C kann keine Videos übertragen.

Verwenden Sie für einen Monitor mit einem Standard-DisplayPort-Eingang ein USB-C-zu-DisplayPort-Videokabel, das die Ausgabe von einer USB-C DP Alt Mode-Quelle an einen DP-Monitor unterstützt.

#### 3.5 USB {#35-usb}

##### Testen mit einer USB Maus oder Tastatur {#testing-with-a-usb-mouse-or-keyboard}
1. Schließen Sie eine USB-Tastatur an einen USB-Anschluss am CM7s an.
2. Verbinden Sie den CM7s mit einem HDMI-Monitor.
3. Wenn die Maus oder Tastatur das System normal bedienen kann, funktioniert der USB-Anschluss ordnungsgemäß (eine Maus kann nur mit einem Desktop-System verwendet werden).

##### Testen mit einem USB Speichergerät {#testing-with-a-usb-storage-device}
1. Schließen Sie zunächst ein USB-Flash-Laufwerk oder eine USB externe Festplatte an einen USB-Anschluss am ArmSoM-CM7s an.
2. Führen Sie den folgenden Befehl aus. Wenn ein `sdX` Wenn das Gerät in der Ausgabe erscheint, wurde das Laufwerk USB erfolgreich erkannt.
```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0   30720000 sda
   8        1   30718976 sda1
```
3. Benutzen Sie die `mount` Befehl zum Mounten des Laufwerks USB unter `/mnt`, dann können Sie die Dateien anzeigen.

```bash
armsom@armsom:~$ mkdir -p /test
armsom@armsom:~$ sudo mount /dev/sda1 /test/
mount: /test: /dev/sda1 already mounted on /test.
```

4. Nach der Montage verwenden `df -h` um die Kapazitätsauslastung und den Bereitstellungspunkt des Laufwerks USB anzuzeigen.

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda1        30G   64K   30G   1% /test
```

##### USB Kamera {#cm7s-usb-camera}

1. Schließen Sie eine UVC-kompatible USB-Kamera an einen USB-Host-Anschluss von CM7s-IO an.

2. Ermitteln Sie mit `v4l2-ctl --list-devices` den Aufnahme-Geräteknoten der USB-Kamera. In diesem Beispiel ist es `/dev/video40`.
```bash
v4l2-ctl --list-devices
v4l2-ctl -d /dev/video40 --list-formats-ext
```

In einer Desktop-Sitzung können Sie mit dem folgenden Befehl eine Vorschau mit Hardwaredekodierung anzeigen. Das Beispiel verwendet den Aufnahmeknoten `/dev/video40`.

```bash
gst-launch-1.0 v4l2src device=/dev/video40 \
  ! 'image/jpeg,width=1920,height=1080,framerate=30/1' \
  ! jpegparse ! mppjpegdec format=NV12 dma-feature=true \
  ! glimagesink sync=false
```

![usb-camera](/img/general-tutorial/usb-camera.webp)

<div className="armsom-image-caption">usb-camera</div>

#### 3.6 M.2 Schlüssel M {#36-m2-key-m}

Das CM7s-IO bietet einen M.2 Key M-Anschluss:

- Auf der Rückseite des Produkts befindet sich ein M.2 Key M-Anschluss. Das Board verfügt über ein standardmäßiges M.2 2280-Montageloch für eine M.2 2280 NVMe SSD.  
  **<font color='red'>Hinweis: Diese M.2-Schnittstelle unterstützt keine M.2 SATA SSDs.</font>**

Versuchen Sie nach dem Anschließen des NVMe-Geräts, es in einem neu erstellten Verzeichnis bereitzustellen. Ein erfolgreicher Mount zeigt an, dass es funktioniert.
```
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ sudo mount /dev/nvme0n1 temp
```

#### 3.7 Micro-SD-Kartensteckplatz {#37-micro-sd-card-slot}

Das CM7s-IO verfügt standardmäßig über einen integrierten microSD-Kartensteckplatz, der hauptsächlich als Systemstartlaufwerk oder für zusätzlichen Speicher verwendet wird.

1. Um eine SD-Karte als Systemstartlaufwerk zu verwenden, stecken Sie die vorbereitete bootfähige SD-Karte in den Micro-SD-Kartensteckplatz, bevor Sie das Board einschalten.
Der CM7s bootet zunächst von der SD-Karte.

2. Um die SD-Karte als zusätzlichen Speicher zu verwenden, führen Sie die folgenden Schritte aus. Überprüfen Sie zunächst die Protokollmeldungen, die beim Einlegen der SD-Karte generiert werden:
```bash
armsom@armsom:~$ [  293.228591] mmc_host mmc1: Bus speed (slot 0) = 148500000Hz (slot req 150000000Hz, actual 148500000HZ div = 0)
[  293.309039] dwmmc_rockchip fe2c0000.mmc: Successfully tuned phase to 155
[  293.309114] mmc1: new ultra high speed SDR104 SDHC card at address 0001
[  293.310505] mmcblk1: mmc1:0001 ASTC 7.44 GiB
[  293.326321]  mmcblk1: p1 p2
```
Die Ausgabe zeigt, dass das System die eingelegte SD-Karte erkannt hat (`mmcblk1`, Kapazität 7.44 GiB, mit Partitionen `p1` und `p2`). Überprüfen Sie als Nächstes die Geräteinformationen der SD-Karte.

```bash
armsom@armsom:~$ sudo fdisk -l /dev/mmcblk1
Disk /dev/mmcblk1: 7.44 GiB, 7990149120 bytes, 15605760 sectors
Units: sectors of 1 * 512 = 512 bytes
Sector size (logical/physical): 512 bytes / 512 bytes
I/O size (minimum/optimal): 512 bytes / 512 bytes
Disklabel type: gpt
Disk identifier: BDFDC9CF-2FC3-46BB-AF10-C9DF254BB1E2

Device           Start      End  Sectors  Size Type
/dev/mmcblk1p1   32768  1081343  1048576  512M Linux extended boot
/dev/mmcblk1p2 1081344 15605726 14524383  6.9G Linux filesystem
```
Die Dateisystempartition ist `/dev/mmcblk1p2`. Montieren Sie die SD-Karte wie folgt:

```bash
armsom@armsom:~$ sudo mkdir -p /mnt/sdcard
armsom@armsom:~$ sudo mount /dev/mmcblk1p2 /mnt/sdcard
[  491.938107] EXT4-fs (mmcblk1p2): recovery complete
[  491.939897] EXT4-fs (mmcblk1p2): mounted filesystem with ordered data mode. Quota mode: disabled.
mount: (hint) your fstab has been modified, but systemd still uses
       the old version; use 'systemctl daemon-reload' to reload.
armsom@armsom:~$ df -h /mnt/sdcard
Filesystem      Size  Used Avail Use% Mounted on
/dev/mmcblk1p2  6.8G  6.6G     0 100% /mnt/sdcard
armsom@armsom:~$ cd /mnt/sdcard/
armsom@armsom:~$ ls
bin   dev  home  lost+found  mnt  proc  run   snap  swapfile  tmp  var
boot  etc  lib   media       opt  root  sbin  srv   sys       usr
```

#### 3.8 Audio {#38-audio}

Schließen Sie einen kabelgebundenen 3,5-mm-Kopfhörer an CN4 des CM7S-IO an. Die Aufnahme erfolgt über das integrierte Mikrofon an J9.

Das System richtet die analoge Soundkarte beim Start automatisch ein. Die folgenden Befehle wählen sie über ihre ID aus.

##### 1. Soundkarten anzeigen {#1-view-the-systems-sound-cards}

```bash
aplay -l
arecord -l
```

Suchen Sie `rockchipes8388` in der Liste der Wiedergabegeräte. Die Kartennummer kann sich nach einem Neustart ändern.

##### 2. Linken und rechten Kanal testen {#2-configure-audio-controls}

Der erste Befehl testet jeden Kanal einmal. Der zweite spielt ein Beispiel auf dem rechten Kanal ab. Sie können den Pfad durch den Ihrer eigenen WAV-Datei ersetzen.

```bash
speaker-test -D plughw:CARD=rockchipes8388,DEV=0 -c 2 -t wav -l 1
aplay -D plughw:CARD=rockchipes8388,DEV=0 /usr/share/sounds/alsa/Front_Right.wav
```

##### 3. Ton aufnehmen {#3-record-audio}

Sprechen Sie fünf Sekunden lang ins Mikrofon.

```bash
arecord -D plughw:CARD=rockchipes8388,DEV=0 -f S16_LE -r 48000 -c 2 -d 5 /tmp/mic.wav
```

##### 4. Aufnahme wiedergeben {#4-play-audio}

```bash
aplay -D plughw:CARD=rockchipes8388,DEV=0 /tmp/mic.wav
```

#### 3.9 40 PIN {#39-40-pin}

Der CM7s bietet einen 40-poligen GPIO-Header, der mit den meisten gängigen Sensoranwendungen kompatibel ist.

##### Verwendung von Wiring-Armbian {#using-wiring-armbian}

Laden Sie den wiringOP-Quellcode auf das Entwicklungsboard herunter: [Verkabelung-Armbian](https://github.com/ArmSoM/wiring-armbian)

- Nachdem Sie den wiringOP-Quellcode heruntergeladen haben, erstellen und installieren Sie ihn, indem Sie die folgenden Befehle ausführen:
```bash
armsom@armsom:~$ cd wiring-armbian/
armsom@armsom:~$ chmod +x build
armsom@armsom:~$ sudo ./build
```

- Nachdem der Build abgeschlossen ist, bearbeiten Sie ihn `/etc/armbian-release`, ändern Sie den Boardnamen in `'armsom-cm7s'`, dann speichern und beenden.
```bash
armsom@armsom:~$ sudo vi /etc/armbian-release
BOARD=armsom-cm7s
```

- Die Ausgabe der `gpio readall` Der Testbefehl ist unten dargestellt.
```bash
 armsom@armsom:~$ sudo gpio readall
 +------+-----+----------+--------+---+  ArmSoM-CM7s +---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 |      |     |     3.3V |        |   |  1 || 2  |   |        | 5V       |     |      |
 |   63 |   0 | I2C8_SDA | (null) | 0 |  3 || 4  |   |        | 5V       |     |      |
 |   62 |   1 | I2C8_SCL | (null) | 0 |  5 || 6  |   |        | GND      |     |      |
 |   39 |   2 | GPIO1_A7 |     IN | 1 |  7 || 8  | 1 | ALT10  | UART2_TX | 3   | 13   |
 |      |     |      GND |        |   |  9 || 10 | 1 | ALT10  | UART2_RX | 4   | 14   |
 |  130 |   5 | GPIO4_A2 |     IN | 0 | 11 || 12 | 1 | IN     | GPIO3_B2 | 6   | 106  |
 |   13 |   7 | GPIO4_A3 |  ALT10 | 1 | 13 || 14 |   |        | GND      |     |      |
 |   18 |   8 | GPIO0_C2 |     IN | 1 | 15 || 16 | 0 | IN     | UART6_RX | 9   | 32   |
 |      |     |     3.3V |        |   | 17 || 18 | 0 | IN     | UART6_TX | 10  | 33   |
 |   42 |  11 | SPI_MOSI |     IN | 0 | 19 || 20 |   |        | GND      |     |      |
 |   41 |  12 | SPI_MISO |     IN | 0 | 21 || 22 | 1 | IN     | GPIO1_B0 | 13  | 40   |
 |   43 |  14 | SPI_SCLK |     IN | 0 | 23 || 24 | 1 | IN     | SPI0_CS0 | 15  | 44   |
 |      |     |      GND |        |   | 25 || 26 | 1 | IN     | SPI0_CS1 | 16  | 45   |
 |   57 |  17 | I2C7_SDA | (null) | 0 | 27 || 28 | 0 | (null) | I2C7_SCL | 18  | 56   |
 |   58 |  19 | UART4_TX | (null) | 0 | 29 || 30 |   |        | GND      |     |      |
 |   59 |  20 | UART4_RX | (null) | 0 | 31 || 32 | 1 | IN     | PWM14_M1 | 21  | 138  |
 |  139 |  22 |  CAN1_TX |     IN | 1 | 33 || 34 |   |        | GND      |     |      |
 |   52 |  23 | GPIO1_C4 |  ALT11 | 1 | 35 || 36 | 0 | (null) | GPIO1_D5 | 24  | 61   |
 |   54 |  25 | GPIO1_C6 |     IN | 1 | 37 || 38 | 1 | IN     | UART0_RX | 26  | 20   |
 |      |     |      GND |        |   | 39 || 40 | 1 | IN     | UART0_TX | 27  | 21   |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+  ArmSoM-CM7s +---+--------+----------+-----+------+
```

- Stellen Sie den GPIO-Pin auf den Ausgabemodus ein. Das Argument ist die wPi-Nummer, die dem Pin entspricht.

```bash
armsom@armsom:~$ sudo gpio mode 5 out
```

- Lesen Sie den aktuellen Logikpegel des entsprechenden Pins.
```bash
armsom@armsom:~$ sudo gpio read 5
0
```

- Stellen Sie den GPIO-Pin so ein, dass ein hoher Pegel ausgegeben wird. Messen Sie dann die Pin-Spannung mit einem Multimeter; ein Wert von 3.3 V zeigt Erfolg an.

```bash
armsom@armsom:~$ sudo gpio write 5 1
armsom@armsom:~$ sudo gpio read 5
1
```

- Stellen Sie den GPIO-Pin so ein, dass er einen niedrigen Pegel ausgibt. Messen Sie dann die Pin-Spannung mit einem Multimeter; ein Wert von 0 V zeigt Erfolg an.
```bash
armsom@armsom:~$ sudo gpio write 5 0
armsom@armsom:~$ sudo gpio read 5
0
```

- Andere Pins können auf die gleiche Weise konfiguriert werden; Ändern Sie einfach die wPi-Nummer in die Nummer, die dem gewünschten Pin entspricht.

#### 3.10 RGB-LED {#310-rgb-led}

Der CM7s verfügt über eine Benutzer-LED (grün) und eine Betriebsanzeige-LED (rot).

- Benutzer-LED
  Standardmäßig fungiert sie als Heartbeat-LED und kann vom Benutzer gesteuert werden.

- Betriebsanzeige-LED
  Standardmäßig zeigt eine dauerhaft leuchtende LED an, dass das System normal funktioniert.

Die Benutzer-LED kann mit den folgenden Befehlen gesteuert werden.

```bash
armsom@armsom:~$ echo 0 > /sys/class/leds/led-green-usr/brightness (off)
armsom@armsom:~$ echo 1 > /sys/class/leds/led-green-usr/brightness (on continuously)
armsom@armsom:~$ echo heartbeat > /sys/class/leds/led-green-usr/trigger (restore heartbeat mode)
```

#### 3.11 RTC {#311-rtc}

- Der CM7s integriert ein **LK8563S** RTC-Chip. Der CM7s-IO verfügt außerdem über einen integrierten VRTC-Anschluss für eine RTC-Batterie.

```bash
armsom@armsom:~$ sudo dmesg | grep -w rtc
[    2.024480] rtc-hym8563 6-0051: rtc information is invalid
[    2.032951] rtc-hym8563 6-0051: registered as rtc0
[    2.033959] rtc-hym8563 6-0051: setting system clock to 2021-01-01T12:00:00 UTC (1609502400)
```

- Lokalisieren `rtc0`, verwenden Sie dann die folgenden Befehle, um die Systemzeit einzustellen und mit zu synchronisieren `rtc0`.

```bash
// Read the current time from the RTC chip
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 07:26:02.198445+08:00

// View the current system time
armsom@armsom:~$ date
Tue Apr 28 07:26:38 AM CST 2026

// Set the system time
armsom@armsom:~$ sudo date -s "2026-10-12 10:30:00"
Mon Oct 12 10:30:00 AM CST 2026

// Write the current system time to the RTC
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0

// Read the RTC chip's time again
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-10-12 10:30:45.494092+08:00
```

- Wenn eine RTC-Batterie angeschlossen ist, schalten Sie den CM7s aus und starten Sie ihn neu. Überprüfen Sie dann die RTC-Zeit. Der folgende Befehl sollte zeigen, dass die RTC die oben eingestellte Zeit beibehält (als ob sie keinen Stromausfall gehabt hätte).
- Wenn keine RTC-Batterie angeschlossen ist, zeigt der folgende Befehl an, dass die Zeit zurückgesetzt wurde, weil die RTC Strom und ihre Daten verloren hat.

```bash
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 07:26:02.198445+08:00
```

#### 3.12 MIPI-CSI {#312-mipi-csi}

| Anschluss | Kameramodul | Sensorauflösung und Bildrate |
| --- | --- | --- |
| MIPI-CSI0 · CAM0 (J25) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#cm7s-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (Bildausschnitt)<br/>640×480 @ 30 fps |
| MIPI-CSI0 · CAM0 (J25) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#cm7s-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (Bildausschnitt)<br/>640×480 @ 30 fps |
| MIPI-CSI1 · CAM1 (J12) | [ArmSoM Camera Module 1 (OV13850)](#ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |

:::caution Achtung

**Vor dem Ein- oder Ausstecken des Flachbandkabels die Stromversorgung trennen.** Wählen Sie das Overlay anhand der tatsächlichen I²C-Adresse des IMX219. Auch einige ArmSoM-Module verwenden `0x10`.

:::

<span id="enable-camera-configuration" className="armsom-section-anchor" />

**Kamera über die Befehlszeile aktivieren (alle Systeme)**

Entfernen Sie in der Bootkonfiguration das `#` vor dem Eintrag für Ihren Anschluss und Ihr Modul. Kommentieren Sie die übrigen Kameraeinträge für diesen Anschluss aus.

```bash
sudo nano /boot/uEnv/uEnvarmsom-cm7s-io.txt
```

```ini
# MIPI-CSI0 · CAM0 (J25)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-raspberry-cam-v2-imx219-cs0-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-armsom-cam-m2-imx219-cs0-overlay.dtbo

# MIPI-CSI1 · CAM1 (J12)
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-armsom-cam-m1-ov13850-cs1-overlay.dtbo
```

**Grafisches Menü · nur ArmSoM OS**

Führen Sie im Terminal `sudo armsom-overlay` aus. Navigieren Sie mit ↑/↓ und verwenden Sie die Leertaste (Space), um das bisherige Modul abzuwählen und das neue am selben Anschluss auszuwählen. Drücken Sie Esc, wählen Sie unter **Review** die Option **OK** und drücken Sie Enter. Siehe [Anleitung zur Overlay-Konfiguration](/advanced-manual/overlay#menu-config).

Führen Sie nach dem Speichern bei beiden Methoden `sudo reboot` aus. Fehlt das Overlay, aktualisieren Sie den Kernel und die Device-Tree-Dateien für Ihre Platine.

<span id="check-cameras-and-device-nodes" className="armsom-section-anchor" />

<span id="camera-list" className="armsom-section-anchor" />

**Kameras und Videogeräte anzeigen**

```bash
armsom-camera list
```

Ermitteln Sie anhand von Modell und Anschluss das passende Gerät `/dev/videoN` und setzen Sie es in den Befehlen unten ein.

<span id="tools-and-the-3a-service" className="armsom-section-anchor" />

<details>
<summary>Kamerawerkzeuge bei Bedarf installieren</summary>

Falls `gst-launch-1.0` fehlt, führen Sie die folgenden Befehle aus.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

Fotos und Videos lassen sich auf Desktop- und Server-Systemen aufnehmen. Die Vorschau erfordert einen Desktop. Mit `Ctrl+C` beenden. Beenden Sie vor dem Wechsel alle Aufnahmen und Vorschauen.

##### MIPI-CSI0 · J25 {#cm7s-io-csi-imx219}

###### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#imx219-camera}

[Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) · [ArmSoM Camera Module 2](/armsom-camera-module2)

**Standard beim Start · 3280×2464 @ 15 fps**

**JPEG-Foto aufnehmen**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=30 ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=imx219.jpg
```

**Etwa 10 Sekunden H.264-Video aufnehmen (MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=150 ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219.mp4
```

**Vorschau auf dem Desktop (Fenstergröße: 820×616)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    videoscale ! video/x-raw,width=820,height=616 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>Wechsel zu 1920×1080 @ 30 fps</summary>

```bash
sudo armsom-camera set --camera imx219 --size 1920x1080 --fps 30
armsom-camera status --camera imx219
```

**JPEG-Foto aufnehmen**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=imx219-1080p.jpg
```

**Etwa 10 Sekunden H.264-Video aufnehmen (MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219-1080p.mp4
```

**Vorschau auf dem Desktop (Fenstergröße: 960×540)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    videoscale ! video/x-raw,width=960,height=540 ! \
    videoconvert ! ximagesink sync=false
```

| IMX219 | Befehl |
| --- | --- |
| 1640×1232 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 1640x1232 --fps 30` |
| 640×480 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 640x480 --fps 30` |

**Standardmodus wiederherstellen**

```bash
sudo armsom-camera reset --camera imx219
```

</details>

<details>
<summary>MJPEG / AVI · 1920×1080 @ 30 fps</summary>

```bash
sudo armsom-camera set --camera imx219 --size 1920x1080 --fps 30
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    videoconvert ! jpegenc ! avimux ! filesink location=imx219.avi
sudo armsom-camera reset --camera imx219
```

</details>

##### MIPI-CSI1 · J12 {#cm7s-io-csi-ov13850}

###### ArmSoM Camera Module 1 (OV13850) {#ov13850-camera}

[ArmSoM Camera Module 1](/armsom-camera-module1)

**Standard beim Start · 2112×1568 @ 30 fps**

Die Belichtungsautomatik kann die Bildrate senken. Dann dauert die Aufnahme derselben Bildanzahl länger.

**JPEG-Foto aufnehmen**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850.jpg
```

**H.264-Video aufnehmen (MP4, 300 Bilder)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    mpph264enc ! h264parse ! mp4mux ! filesink location=ov13850.mp4
```

**Vorschau auf dem Desktop (Fenstergröße: 1056×784)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videoscale ! video/x-raw,width=1056,height=784 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>Wechsel zu 4224×3136 @ 7.5 fps</summary>

```bash
sudo armsom-camera set --camera ov13850 --size 4224x3136 --fps 7.5
armsom-camera status --camera ov13850
```

**JPEG-Foto aufnehmen**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=15 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850-full.jpg
```

**Etwa 10 Sekunden H.264-Video aufnehmen (MP4)**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=75 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    mpph264enc level=60 ! h264parse ! mp4mux ! filesink location=ov13850-full.mp4
```

**Vorschau auf dem Desktop (Fenstergröße: 1056×784)**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    videoscale ! video/x-raw,width=1056,height=784 ! \
    videoconvert ! ximagesink sync=false
```

**Standardmodus wiederherstellen**

```bash
sudo armsom-camera reset --camera ov13850
```

</details>

<figure className="armsom-doc-figure">

![armsom-camera-module-1](/img/general-tutorial/armsom-camera-module-1.webp)

<figcaption>armsom-camera-module-1</figcaption>
</figure>

##### Vorschau beider Kameras gleichzeitig anzeigen {#preview-both-cameras-simultaneously}

Laden Sie die herunter [CM7s Dual-Window-Vorschauskript](/files/cm7s-dual-camera-preview.py) an die Tafel. Geben Sie in einem lokalen Desktop-Terminal dessen Verzeichnis ein und führen Sie Folgendes aus:

```bash
sudo apt-get install -y python3-gi gir1.2-gtk-3.0 gir1.2-gstreamer-1.0 gir1.2-gst-plugins-base-1.0
sudo systemctl restart rkaiq_3A.service
python3 cm7s-dual-camera-preview.py
```

Das Skript zielt auf einen 1920×1080-Bildschirm ab, mit IMX219 auf der linken Seite und OV13850 auf der rechten Seite. Jede ISP-Ausgabe ist 640×480, proportional skaliert auf 960×720 ohne Zuschneiden. Aktualisieren Sie die Kameraliste, wenn sich die Knotennummern unterscheiden. Drücken Sie `Ctrl+C` verlassen.

Beispiel für eine Vorschau mit zwei Kameras:

![CM7s IMX219 and OV13850 simultaneous preview](/img/cm/cm7s-dual-camera-preview.webp)

:::tip

Auf dem Debian 12-Desktop können Sie Kamera und Modus auch in Cheese und guvcview auswählen. Siehe [Kameraanwendungen für ArmSoM](/advanced-manual/armsom-camera).

:::

#### 3.13 MIPI DSI {#313-mipi-dsi}

Die CM7s MIPI-DSI-Schnittstelle unterstützt Auflösungen bis 2K@60Hz.

1. Schließen Sie das Flachbandkabel wie unten gezeigt an.

![cm5-io-display-10-hd](/img/cm/cm5-io-display-10-hd.png)

<div className="armsom-image-caption">cm5-io-display-10-hd</div>


2. Das Linux-Bild aktiviert die MIPI-LCD-Konfiguration standardmäßig nicht. Um ein MIPI LCD zu verwenden, aktivieren Sie es manuell.

```bash
armsom@armsom:~$ sudo nano /boot/uEnv/uEnvarmsom-cm7s-io.txt
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-display-1200x1900-10.1hd-overlay.dtbo
```
Kommentieren Sie diese Zeile aus, speichern Sie sie, beenden Sie den Vorgang und starten Sie dann neu. Das LCD sollte aufleuchten.

<span id="cm7s-certificates" className="armsom-section-anchor" />

## Produktzertifikat {#product-certificate}

### CE / FCC / RoHS {#ce--fcc--rohs}

![ArmSoM-CM7S: CE-Zertifikat, FCC-Konformitätserklärung des Lieferanten und RoHS-Zertifikat](/img/cm/cm7s-ce-fcc-rohs.webp)

<div className="armsom-image-caption">cm7s-ce-fcc-rohs</div>

## Liefererklärung {#supply-statement}

ArmSoM-CM7s wird mindestens bis August 2034 produziert.

## Kaufen Sie Muster {#purchase-samples}

ArmSoM Offizielle Website: [https://www.armsom.org/product-page/cm7s](https://www.armsom.org/product-page/cm7s)

ArmSoM Offizieller AliExpress-Shop: [https://aliexpress.ru/item/1005013244630755.html?gatewayAdapt=glo2rus&sku_id=12000060657514869](https://aliexpress.ru/item/1005013244630755.html?gatewayAdapt=glo2rus&sku_id=12000060657514869) 

ArmSoM Offizieller Taobao-Shop: [https://item.taobao.com/item.htm?id=1074292029401](https://item.taobao.com/item.htm?id=1074292029401)

Für OEM und ODM wenden Sie sich bitte an: sales@armsom.org

## Expertenperspektive {#expert-perspective}

<!-- - [itsfoss ArmSoM-CM5](https://itsfoss.com/armsom-cm5)：ArmSoM CM7s Powerful Replacement for Raspberry Pi CM4
- [Technically Unsure](https://www.youtube.com/watch?v=pfsBDO3XehA&list=PLtGrcSFVfrfRbFqx8nbtYvVVwbHp_Nza4): ArmSoM CM5 | Can it outperform Raspberry Pi CM5?
- [Platima Tinkers](https://www.youtube.com/watch?v=p55ehXBBLPE): ArmSoM CM5 review: an RK3576 compute module with true CM4 compatibility
- [sbc compare](https://sbc.compare/83-armsom-cm5-8gb): CM5  Benchmark Comparison on sbc.compare -->

## Benutzerfall {#user-case}

<!-- - [edge machine learning](https://www.armsom.org/post/accelerating-conservation-science-with-armsom-cm5-som): edge machine learning -->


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

Ohne wirksame Kühlmaßnahmen kann die Oberflächentemperatur des Hauptchips 60 Grad überschreiten. Bitte vermeiden Sie beim Umgang mit dem Gerät den direkten Kontakt mit dem SoC und den umliegenden Leistungsinduktivitäten, um Verbrennungen zu vermeiden. Stellen Sie sicher, dass die Umgebung während des Betriebs gut belüftet ist, um einen lokalen Wärmestau zu verhindern, der zu einer Überhitzung führen könnte. Stellen Sie das Gerät außerdem nicht in direktes Sonnenlicht. Es wird empfohlen, zwischen dem Beamten zu wählen [dedizierter Kühlkörper](./sige-active-cooling-kit#cm5-cm7s)oder Kühlkits von Drittanbietern basierend auf spezifischen Nutzungsbedingungen, um eine optimale Kühlleistung zu gewährleisten.

:::
