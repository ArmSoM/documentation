---
title: "ArmSoM AIM7 | RK3588 Compute-Moduldokumentation"
description: "ArmSoM AIM7 ist ein RK3588-Rechenmodul für Edge-KI und Multimedia-Entwicklung, das eine 8-Core-CPU, bis zu 6 TOPS NPU-Leistung, Speicheroptionen und Carrier-Board-Erweiterung kombiniert."
keywords: [ArmSoM AIM7, RK3588 compute module, edge AI module, embedded multimedia, carrier board]
sidebar_label: "AIM7"
sidebar_position: 3
slug: /armsom-aim7
image: /img/aim/aim7.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import ProductIntro from '@site/src/components/ProductIntro';
import ProductAccessories from '@site/src/components/ProductAccessories';
import SdkSourceCards from '@site/src/components/SdkSourceCards';
import FlashOptions from '@site/src/components/FlashOptions';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

<span id="product-introduction-aim7" className="armsom-section-anchor" />

<ProductIntro model="aim7" title="Produkteinführung: AIM7" />

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## AIM7 Übersicht {#overview}

ArmSoM-AIM7 verwendet Rockchip RK3588, einen Flaggschiff-Achtkern-64-Bit-Prozessor der neuen Generation mit einer Hauptfrequenz von bis zu 2.4GHz, 6 TOPS Rechenleistung NPU und kann mit bis zu 32GB großem Speicher ausgestattet werden. Seine Schnittstelle ist mit Jetson Nano kompatibel, während die PCIe-Schnittstelle auf PCIe 3.0 4-Lane und PCIe 2.1 1-Lane aktualisiert wurde.

:::tip
[Willkommen zur RK3588AI Module7-Dokumentation! Das RK3588AI Module7 befindet sich derzeit in der Crowdfunding-Vorbereitungsphase. Bleiben Sie auf dem Laufenden, um die neuesten Updates zu erhalten, indem Sie unsere Kampagne abonnieren！](https://www.crowdsupply.com/armsom/rk3588-ai-module7)
:::

![ArmSoM-AIM7](/img/aim/aim7.png)

<div className="armsom-image-caption">ArmSoM-AIM7</div>


AIM7 kann auf ARM-PC, Edge-Computing, Cloud-Server, künstliche Intelligenz, Cloud-Computing, virtuelle/erweiterte Realität, Blockchain, Smart NVR und andere Bereiche angewendet werden.


:::tip
 Rockchip RK3588
- [ArmSoM-Sige7](./armsom-sige7) KI-SBC;
- [ArmSoM-AIM7](./armsom-aim7) AIM7 Kernplatine, [ArmSoM-AIM-IO](#aim-io)  AIM Companion IO Board;
- [ArmSoM-LM7](./armsom-lm7) LGA-Kernplatine, [ArmSoM-W3](./armsom-w3) Bausatz zur Herstellung von LGA-Kernplatinen;

Mit dem leistungsstarken Ökosystem und der Vielfalt an Erweiterungsmodulen kann ArmSoM Benutzern dabei helfen, problemlos von Ideen über Prototypen bis hin zur Massenproduktion zu gelangen, was es zu einer idealen kreativen Plattform für Macher, Träumer und Bastler macht.

:::

### Schlüsselparameter  {#key-parameters}

- SoC: Rockchip RK3588
- CPU: RK3588 Quad-Core Cortex-A76 @ 2.4GHz + Quad-Core Cortex-A55 @ 1.8GHz, 8nm-Prozess  
- GPU: ARM Mali-G610 MP4
- NPU: Rechenleistung bis zu 6 TOPS (INT8), unterstützt INT4/INT8/INT16 Mixed Computing
- VPU/Codec:  
  - Hardware-Dekodierung: 8K@60fps H.265/VP9/AVS2, 8K@30fps H.264 AVC/MVC, 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8  
  - Hardware-Kodierung: 8K@30fps H.265 / H.264
- RAM: 8GB/16GB/32GB (maximal 32GB) 64Bit LPDDR4X
- Blitz: 32GB/64GB/128GB eMMC
- Schnittstellentyp: 260poliger SO-DIMM-Anschluss, kompatibel mit Jetson TX2 NX
- **Moduleingangsspannung**: 4.0V empfohlen; 5.5V dürfen nicht überschritten werden. Spitzeneingangsstrom: 3A.
- Temperatur: Betriebstemperatur: 0°C bis 80°C, Lagertemperatur: -20°C bis 85°C
- Luftfeuchtigkeit: Relative Luftfeuchtigkeit: Betrieb: 10 % bis 90 %, Lagerung: 5 % bis 95 %
- Betriebssystem:
   - ArmSoM offizielle Bilder: Debian 12, Ubuntu 22.04
   - Unterstützung von Drittanbietern: Armbian 23.07, Ubuntu 20.04, Ubuntu22.04, Kylin OS
- Leiterplatte: 12-Lagen-Leiterplattendesign
- Gewicht: 17.3g
- Größe: 69.6 mm x 45 mm

### Stromversorgung des Moduls {#module-power-supply}

| Parameter | Empfehlung |
| --- | --- |
| Empfohlene Versorgungsspannung | 4.0V DC |
| Obergrenze der Eingangsspannung | 5.5V; nicht zu überschreitende Obergrenze, keine empfohlene Betriebsspannung |
| Spitzeneingangsstrom | 3A am Moduleingang, ohne Trägerplatine und Peripherie |

:::tip Kann das Modul direkt mit 5V versorgt werden?

Legen Sie die Versorgung auf geregelte 4.0V aus, statt standardmäßig 5V zu verwenden. Der PMIC-Eingang darf 5.5V nicht überschreiten. DC-DC-Regelabweichungen, Einschaltüberschwingen und Lastwechsel können diese Grenze überschreiten und den PMIC beschädigen. Planen Sie Spannungsreserve ein; die Nennspannung allein reicht zur Beurteilung nicht aus.

Die Versorgung muss den Spitzenstrom von 3A des Moduls liefern können. Trägerplatine, Peripherie und Lastwechsel erfordern zusätzliche Reserve. Prüfen Sie Spannung, Restwelligkeit und Überschwingen am Moduleingang. Diese Angaben gelten nur für das Modul. Für DC-Buchsen, USB und Peripherie gelten die jeweiligen Spezifikationen. Eine Träger-Eingangsspannung wie 12V darf nicht direkt an die Versorgungspins des Moduls angeschlossen werden.
:::


<span id="doc-section-2" className="armsom-section-anchor" />

## Erste Schritte {#getting-started}

<a href="#aim-io-user-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>✈️</i>
        </div>
        <div class="content">
            <h2>AIM-Benutzerhandbuch</h2>
            <p>So beginnen Sie mit der Verwendung Ihres KI-Moduls</p>
        </div>
    </div>
</a>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## AIM7 Hardware {#hardware}

### Hardware-Schnittstelle {#hardware-interface}

![ArmSoM-AIM7-front & back](/img/aim/armsom-aim7-front&back.png)

<div className="armsom-image-caption">ArmSoM-AIM7-vorne &amp; hinten</div>


:::tip

AIM7 verfügt über einen 260-poligen SO-DIMM-Formfaktor, der für Kompatibilität mit ausgewählten NVIDIA Jetson-Trägerplatinen ausgelegt ist. Pin-Funktionen, Leistungsanforderungen und Peripheriekompatibilität sollten anhand der AIM7-Pinbelegung und validierten Trägerplatinenkonfigurationen überprüft werden.

:::

### AIM7 Blockdiagramm {#aim7-block-diagram}
![aim7-product](/img/aim/aim7-product.jpg)

<div className="armsom-image-caption">Aim7-Produkt</div>


### Pin-Definition {#pin-definition}

![ArmSoM-aim7-pinlist](/img/aim/aim7-pinlist.png)

<div className="armsom-image-caption">ArmSoM-aim7-pinlist</div>


<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>ArmSoM-AIM7 & Jetson AIM-Vergleichstabelle</span>
</a>
<br/>

### Hardware-Spezifikation {#hardware-spec}
<details>
    <summary>
        AIM7 Hardware-Spezifikationen
    </summary>

<table>
    <thead>
        <tr>
            <th>Kategorie</th>
            <th>Funktion</th>
      </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th>Anzeige</th>
            <th><li>1x DP-Schnittstelle</li><li>1x HDMI/eDP-Kombischnittstelle</li> <li>HDMI bis 7680 × 4320@60 Hz; DP bis 7680 × 4320@30 Hz; eDP bis 3840 × 2160@60 Hz. Die tatsächlichen Modi hängen vom Netzbetreiber und der Systemkonfiguration ab.</li></th>
        </tr>
        <tr>
            <th>Kamera</th>
            <th><li>3x 4-Lane oder 5x 2-Lane MIPI CSI-Schnittstellen, jede Lane bis 2.5Gbps</li></th>
        </tr>
        <tr>
            <th>Netzwerk</th>
            <th>
              <li>1 GMAC, mit RGMII / RMII-Schnittstelle</li>
              <li>Unterstützt die Datenübertragungsrate 10/100/1000Mbps</li>
            </th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>PCIe 3.0 x4: Jeder Kanal unterstützt bis zu 8Gbps Datenrate, unterstützt 4 Konfigurationsmodi: 1x4, 2x2, 4x1, 1x2+2x1, jeder Kanal unterstützt eine Datenrate von bis zu 8Gbps</li><li>PCIe 2.1 x1: Jede PCIe 2.1 Schnittstelle unterstützt 1 Spur, bis zu 5Gbps Datenrate</li></th>
        </tr>
         <tr>
            <th>USB</th>
            <th><li>1x USB 3.0 (Gen1)</li><li>3x USB 2.0</li></th>
        </tr>
         <tr>
            <th rowspan="3">Andere</th>
            <th ><li>UART DEBUG x1, UART+Flusskontrolle x2</li><li>SPI x2</li><li>I2C x4</li><li>CAN x1</li><li>I2S x2</li><li>SD 4.0, SDHOST 4.0 und SDIO 3.0</li><li>PWM x3, mehrere GPIOs</li></th>
        </tr>
    </tbody>
</table>

</details>

### Vergleich der Spezifikationen der Wettbewerber {#competitor-specifications-comparison}
<details>
    <summary>
        AIM7 Hardware-Spezifikation
    </summary>

<div className='gpio_style'>

| Spezifikationen   |ArmSoM-AIM7(Rockchip)                                       | Jetson Nano (NVIDIA)                                         | 
| ---------------- | ------------------------------------------------------------ | ------------------------------------------------------------ |
| CPU  |<div className='armsom-color'>Quad-Core ARM®Cortex®-A76 + Quad-Core ARM®Cortex®-A55</div> | Quad-Core ARM® Cortex®-A57 MPCore-Prozessor  | 
| GPU        |  ARM Mali-G610 MP4  |128-Core-Maxwell-GPU  |
| NPU | 6TOPs（INT8） | - |
| Erinnerung           |8GB/32GB 64-Bit LPDDR4X, 2112MHz   | 4GB 64-Bit LPDDR4, 1600MHz                                   |
| Lagerung          |  microSD-Karte, 32GB eMMC 5.1 Flash-Speicher | microSD-Karte, 16GB eMMC 5.1 Flash-Speicher                    |
| Videokodierung   | <div className='armsom-color'>8K@30fps H.265 / H.264</div>| 250 MP/s, 1x 4K@30 (HEVC), 2x 1080p@60 (HEVC), 4x 1080p@30 (HEVC) | 
| Videodekodierung   | <div className='armsom-color'>8K@60fps H.265/VP9/AVS2, 8K@30fps H.264 AVC/MVC, 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8</div> | 500 MP/s, 1x 4K@60 (HEVC), 2x 4K@30 (HEVC), 4x 1080p@60 (HEVC), 8x 1080p@30 (HEVC) |
| USB Ports        | 1 USB 3.0,  3 USB 2.0       | 1 USB 3.0, 3 USB 2.0                                         | 
| Ethernet         | 1 10/100/1000 BASE-T   | 1 10/100/1000 BASE-T                                         | 
| CSI-Schnittstellen   |  12 Kanäle (4x2) MIPI CSI-2 D-PHY1.1 (18 Gbps)  | 12 Kanäle (3x4 oder 4x2) MIPI CSI-2 D-PHY 1.1 (18 Gbps)      |
| I/O               |3 UARTs, 2 SPIs, 2 I2S, 4 I2Cs, mehrere GPIOs               | 3 UARTs, 2SPIs, 2 I2S, 4 I2Cs, mehrere GPIOs  | 
| PCIE             |<div className='armsom-color'>1 1/2/4lane PCIE3.0 & 1 1lane PCIE2.0</div>| 1 1/2/4lane PCIE2.0 | 
| HDMI Ausgabe      |<div className='armsom-color'>1 HDMI OUT2.1 / 1 eDP 1.3 </div>| 1 HDMI 2.0                                                   |
| DP-Schnittstelle     | 1 DP1.4a | 1 DP1.2                                                      |
| eDP/DP-Schnittstelle | <div className='armsom-color'>1 eDP 1.3 / 1 HDMI OUT2.1</div>| 1 eDP 1.4 / 1 DP                                             |
| DSI-Schnittstelle    | 1 DSI (1 x2) 2 sync|1 DSI (1 x2) 2 sync                                          | 
| Betriebssystemunterstützung       | <div className='armsom-color'>Unterstützung Debian,Ubuntu,Armbian</div>  | NVIDIA JetPack-Software-Suite                                | 
| Größe             | 69.6 mm x 45 mm  | 69.6 mm x 45 mm                                              | 
| Formfaktor      | 260-poliger Kantenstecker                                       | 260-poliger Kantenstecker     |
</div>

</details>

### Hardware-Pin-Definitionen {#hardware-pin-definitions}

<details>
    <summary>
        Videoeingangsschnittstelle
    </summary>

**Zwei MIPI DC (DPHY/CPHY)-Kombinations-PHY**
* Unterstützen Sie USE DPHY oder CPHY
* Jeweils MIPI DPHY V2.0, 4 Spuren, 4.5 Gbps pro Spur
* Jeweils MIPI CPHY V1.1, 3 Lanes, 2.5 Gbps pro Lane
  
**Vier MIPI CSI DPHY**
* Jeweils MIPI DPHY V1.2, 2 Spuren, 2.5 Gbps pro Spur
* Unterstützt die Kombination von 2 DPHY zu einem 4-LAN

Tabelle 1. CSI0-Pin-Beschreibungen

|Pin|	Pin-Name	|Signalbeschreibung|	Richtung|	Pin-Typ|
|---------|--------------|-------------------|--------------|--------------|
|2|	GND|	Boden  |	|	|
|4|	CSI0_D0_N|	Kamera, CSI 0 Daten 0–|	Eingabe|	MIPI D-PHY
|6|	CSI0_D0_P|	Kamera, CSI 0 Daten 0|+ Eingabe|	MIPI D-PHY
|8|	GND|	Boden  |	|	|
|10|	CSI0_CLK_N|	Kamera, CSI 0 Uhr–|	Eingabe|	MIPI D-PHY|
|12|	CSI0_CLK_P|	Kamera, CSI 0 Clock+|	Eingabe|	MIPI D-PHY|
|14|GND|	Boden  |	|	|
|16| CSI0_D1_N|	Kamera, CSI 0 Daten 1–|	Eingabe|	MIPI D-PHY|
|18| CSI0_D1_P|	Kamera, CSI 0 Daten 1+|	Eingabe	|MIPI D-PHY|
|114| CAM0_PWDN|	Kamera, CSI 0 Daten 1–|	Eingabe|	MIPI D-PHY|
|116| CAM0_MCLK|	Kamera, CSI 0 Daten 1+|	Eingabe	|MIPI D-PHY|

Tabelle 2. CSI1-Pin-Beschreibungen

|Pin|	Pin-Name	|Signalbeschreibung|	Richtung|	Pin-Typ|
|---------|--------------|-------------------|--------------|--------------|
|1|GND|	Boden  |	|	|
|3|	MIPI_CSI0_RX_D2N|	Kamera, CSI 1 Daten 0–|	Eingabe	|MIPI D-PHY
|5|	MIPI_CSI0_RX_D2P|	Kamera, CSI 1 Daten 0+|	Eingabe|	MIPI D-PHY
|7|GND|	Boden  |	|	|
|9|	CSI1_CLK_N|	Kamera, CSI 1 Uhr–	|Eingabe|	MIPI D-PHY
|11| CSI1_CLK_P|	Kamera, CSI 1 Clock+|	Eingabe	|MIPI D-PHY|
|15| CSI1_D1_N|	Kamera, CSI 1 Daten 1–|	Eingabe|	MIPI D-PHY|
|17| CSI1_D1_P|	Kamera, CSI 1 Daten 1+|	Eingabe	|MIPI D-PHY|
|118| CAM1_PWDN|	Kamera, CSI 0 Daten 1–|	Eingabe|	MIPI D-PHY|
|126| CAM1_MCLK|	Kamera, CSI 0 Daten 1+|	Eingabe	|MIPI D-PHY|

Tabelle 3. CSI2-Pin-Beschreibungen

|Pin|	Pin-Name	|Signalbeschreibung|	Richtung|	Pin-Typ|
|---------|--------------|-------------------|--------------|--------------|
|20|GND|	Boden  |	|	|
|22| CSI2_D0_N|	Kamera, CSI 2 Daten 0–|	Eingabe|	MIPI D-PHY|
|24| CSI2_D0_P|	Kamera, CSI 2 Daten 0+	|Eingabe	|MIPI D-PHY|
|26|GND|	Boden  |	|	|
|28| CSI2_CLK_N|	Kamera, CSI 2 Uhr–|	Eingabe|	MIPI D-PHY|
|30| CSI2_CLK_P|	Kamera, CSI 2 Clock+|	Eingabe|	MIPI D-PHY|
|32|GND|	Boden  |	|	|
|34| CSI2_D1_N|	Kamera, CSI 2 Daten 1–|	Eingabe|	MIPI D-PHY|
|36| CSI2_D1_P|	Kamera, CSI 2 Daten 1+|	Eingabe	|MIPI D-PHY|
|120| CAM2_MCLK|	Kamera, CSI 2 Daten 1–|	Eingabe|	MIPI D-PHY|
|122| CAM2_PWDN|	Kamera, CSI 2 Daten 1+|	Eingabe	|MIPI D-PHY|

Tabelle 3. CSI3-Pin-Beschreibungen

|Pin|	Pin-Name	|Signalbeschreibung|	Richtung|	Pin-Typ|
|---------|--------------|-------------------|--------------|--------------|
|19|GND|	Boden  |	|	|
|21| CSI3_D0_N|	Kamera, CSI 3 Daten 0–|	Eingabe|	MIPI D-PHY|
|23| CSI3_D0_P|	Kamera, CSI 3 Daten 0+	|Eingabe	|MIPI D-PHY|
|25|GND|	Boden  |	|	|
|27| CSI3_CLK_N|	Kamera, CSI 3 Uhr–|	Eingabe|	MIPI D-PHY|
|29| CSI3_CLK_P|	Kamera, CSI 3 Clock+|	Eingabe	|MIPI D-PHY|
|31|GND|	Boden  |	|	|
|33|	CSI3_D1_N|	Kamera, CSI 3 Daten 1–|	Eingabe|	MIPI D-PHY|
|35|	CSI3_D1_P|	Kamera, CSI 3 Daten 1+|	Eingabe|	MIPI D-PHY|
|216| CAM3_MCLK|	Kamera, CSI 3 Daten 1–|	Eingabe|	MIPI D-PHY|
|218| CAM3_PWDN|	Kamera, CSI 3 Daten 1+|	Eingabe	|MIPI D-PHY|

Tabelle 4. CSI4-Pin-Beschreibungen

|Pin|	Pin-Name	|Signalbeschreibung|	Richtung|	Pin-Typ|
|---------|--------------|-------------------|--------------|--------------|
|38|GND|	Boden  |	|	|
|40|	CSI4_D2_N|	Kamera, CSI 4 Daten 2–|	Eingabe|	MIPI D/C-PHY|
|42|	CSI4_D2_P|	Kamera, CSI 4 Daten 2+|	Eingabe|	MIPI D/C-PHY|
|44|GND|	Boden  |	|	|
|52|	CSI4_CLK_N|	Kamera, CSI 4 Uhr–|	Eingabe|	MIPI D/C-PHY|
|54|	CSI4_CLK_P|	Kamera, CSI 4 Clock+|	Eingabe	|MIPI D/C-PHY|
|46|	CSI4_D0_N|	Kamera, CSI 4 Daten 0–|	Eingabe   |MIPI D/C-PHY|
|48|	CSI4_D0_P|	Kamera, CSI 4 Daten 0+|  Eingabe   |MIPI D/C-PHY|
|58|	CSI4_D1_N|	Kamera, CSI 4 Daten 1–|	Eingabe|  MIPI D/C-PHY|
|60|	CSI4_D1_P|	Kamera, CSI 4 Daten 1+|	Eingabe|	MIPI D/C-PHY|
|64|	CSI4_D3_N|	Kamera, CSI 4 Daten 3–|	Eingabe|	MIPI D/C-PHY|
|66|	CSI4_D3_P|	Kamera, CSI 4 Daten 3+|  Eingabe|	MIPI D/C-PHY|
|228| CAM4_MCLK|	Kamera, CSI 4 Daten 1–|	Eingabe|	MIPI D-PHY|
|230| CAM4_PWDN|	Kamera, CSI 4 Daten 1+|	Eingabe	|MIPI D-PHY|

</details>

<details>
    <summary>
        Videoausgabeprozessor
    </summary>

**HDMI/eDP TX-Schnittstelle**

* Unterstützt x1-, x2- und x4-Konfiguration für jede Schnittstelle
* Unterstützt alle Datenraten für HDMI FRL: 3, 6, 8, 10 und 12Gbps
* Unterstützt 1.62Gbps, 2.7Gbps und 5.4Gbps für eDP
* Unterstützt bis zu 7680x4320@60Hz für HDMI TX und 4K@60Hz für eDP
* Unterstützt das RGB/YUV-Format (bis zu 10bit) für HDMI TX
* Unterstützt RGB, YCbCr 4:4:4, YCbCr 4:2:2 und 8/10 Bit pro Komponentenvideoformat für eDP
* Unterstützt DSC 1.2a für HDMI TX
* Unterstützt HDCP2.3 für HDMI TX und HDCP1.3 für eDP
  
**DP-TX-Schnittstelle**
* Unterstützt 2 DP TX 1.4eine Schnittstelle, die mit USB3.1 Gen1 kombiniert ist
* Unterstützt 1/2/4Lanes für jede Schnittstelle
* Unterstützt 1.62Gbps, 2.7Gbps, 5.4Gbps und 8.1Gbps Serializer
* Unterstützung bis zu 7680x4320@30Hz
* Unterstützt das RGB/YUV-Format (bis zu 10bit).
* Unterstützt Single Stream Transport (SST)
* Unterstützt den DP-Alt-Modus auf USB Typ-C
* Unterstützt HDCP2.3, HDCP 1.3

**MIPI DSI-Schnittstelle**
* Unterstützt 2 MIPI DPHY 2.0 Schnittstellen
* Unterstützt 4 Datenspuren und 4.5 Gbps maximale Datenrate pro Spur
* Unterstützt eine maximale Auflösung von 4K@60 Hz
* Unterstützt Dual-MIPI-Anzeige: Links-Rechts-Modus
* Unterstützt das RGB-Format (bis zu 10 Bits).
* Unterstützt DSC 1.1/1.2a

Tabelle 5. DSI-Pin-Beschreibungen

|Pin|	Pin-Name | Signalbeschreibung|	Richtung|	Pin-Typ|
|---------|--------------|-------------------|--------------|--------------|
|68|GND|	Boden  |	|	|
|70|	DSI_D0_N|	DSI-Daten 0–	|Ausgabe|	MIPI D-PHY|
|72|	DSI_D0_P|	DSI-Daten 0+|	Ausgabe|	MIPI D-PHY|
|74|GND|	Boden  |	|	|
|76|	DSI_CLK_N|	DSI-Uhr–|	Ausgabe|	MIPI D-PHY|
|78|	DSI_CLK_P|	DSI Clock+ |Ausgabe	|MIPI D-PHY|
|80|GND|	Boden  |	|	|
|82|	DSI_D1_N|	DSI-Daten 1–	|Ausgabe|	MIPI D-PHY|
|84|	DSI_D1_P|	DSI-Daten 1+	|Ausgabe|	MIPI D-PHY|


Tabelle 6. DP / USB3.0 Pin-Beschreibungen

|Pin|	Pin-Name	| Signalbeschreibung	|Richtung	|Pin-Typ|
|---------|--------------|-------------------|--------------|--------------|
|37|GND|	Boden  |	|	|
|39|	DP0_TXD0_N|	Display Port 0 Spur 0-	|Ausgabe	|DP|
|41|	DP0_TXD0_P|	DisplayPort 0 Spur 0+	|Ausgabe	|DP|
|43|GND|	Boden  |	|	|
|45|	DP0_TXD1_N|	DisplayPort 0 Spur 1–	|Ausgabe	|DP|
|47|	DP0_TXD1_P|	DisplayPort 0 Spur 1+	|Ausgabe	|DP|
|49|GND|	Boden  |	|	|
|51|	DP0_TXD2_N|	DisplayPort 0 Spur 2–	|Ausgabe	|DP|
|53|	DP0_TXD2_P|	DisplayPort 0 Spur 2+	|Ausgabe	|DP|
|55|GND|	Boden  |	|	|
|57|	DP0_TXD3_N|	DisplayPort 0 Spur 3–	|Ausgabe	|DP|
|59|	DP0_TXD3_P|	DisplayPort 0 Spur 3+	|Ausgabe	|DP|
|86|GND|	Boden  |	|	|
|88|	DP0_HPD|	Display Port 0 Hot-Plug-Erkennung	|Eingabe	|Offener Abfluss – 1.8V|
|90|	DP0_AUX_N|	DisplayPort 0 Aux–	|Bidir	|DP|
|92|	DP0_AUX_P|	DisplayPort 0 Aux+	|Bidir	|DP|

Tabelle 7. eDP/HDMI Pin-Beschreibungen

|Pin|	Pin-Name	| Signalbeschreibung	|Richtung	|Pin-Typ|
|---------|--------------|-------------------|--------------|--------------|
|61|GND|	Boden  |	|	|
|63|	HDMI_TXD2_N/EDP_TX0_D2N|	HDMI/EDP-Spur 2–    |Ausgabe|    HDMI/EDP|
|65|	HDMI_TXD2_P/EDP_TX0_D2P|	HDMI/EDP-Spur 2+	|Ausgabe|	HDMI/EDP|
|67|GND|	Boden  |	|	|
|69|	HDMI_TXD1_N/EDP_TX0_D1N|	HDMI/EDP-Spur 1–	|Ausgabe|	HDMI/EDP|
|71|	HDMI_TXD1_P/EDP_TX0_D1P|	HDMI/EDP-Spur 1+	|Ausgabe|	HDMI/EDP|
|73|GND|	Boden  |	|	|
|75|	HDMI_TXD0_N/EDP_TX0_D0N|	HDMI/EDP-Spur 0–	|Ausgabe|	HDMI/EDP|
|77|	HDMI_TXD0_P/EDP_TX0_D0P|	HDMI/EDP-Spur 0+	|Ausgabe|	HDMI/EDP|
|79|GND|	Boden  |	|	|
|81|	HDMI_CLK_N/EDP_TX0_D3N|	HDMI/EDP Clk Lane–	|Ausgabe|	HDMI/EDP|
|83|	HDMI_CLK_P/EDP_TX0_D3P|	HDMI/EDP Clk Lane+	|Ausgabe|	HDMI/EDP|
|98|	HDMI_SDA / EDP_TX0_AUXN |	HDMI/EDP DDC SDA|Bidir	|Open-Drain,3.3V|
|100|	HDMI_SCL / EDP_TX0_AUXP|	HDMI/EDP DDC SCL|	Ausgabe|	Open-Drain,3.3V|
|96|	HDMI_HPD|	HDMI/EDP Hot-Plug-Erkennung|	Eingabe	|Offener Abfluss – 3.3V|
|94|	HDMI_CEC|	HDMI/EDP CEC|	Bidir|	Offener Abfluss – 1.8V|
</details>


<details>
    <summary>
        SDIO
    </summary>

* Kompatibel mit dem Protokoll SDIO3.0
* 4-Bit-Datenbusbreite

Tabelle 8. SDIO Pin-Beschreibungen

|Pin|	Pin-Name	|Signalbeschreibung|	Richtung|	Pin-Typ|
|---------|--------------|-------------------|--------------|--------------|
|217|GND|	Boden  |	|	|
|219|	SDMMC_DAT0|	SD-Karte oder SDIO Daten 0	|Bidir|	CMOS – 1.8V/3.3V
|221|	SDMMC_DAT1|	SD-Karte oder SDIO Daten 1	|Bidir|	CMOS – 1.8V/3.3V
|223|	SDMMC_DAT2|	SD-Karte oder SDIO Daten 2	|Bidir|	CMOS – 1.8V/3.3V
|225|	SDMMC_DAT3|	SD-Karte oder SDIO Daten 3	|Bidir|	CMOS – 1.8V/3.3V
|227|	SDMMC_CMD|	SD-Karte oder SDIO-Befehl	|Bidir|	CMOS – 1.8V/3.3V
|229|	SDMMC_CLK|	SD-Karte oder SDIO Uhr	|Ausgabe|	CMOS – 1.8V/3.3V
|126|	SDMMC_DET|	SD-Karte oder SDIO DET	|Ausgabe|	CMOS – 1.8V/3.3V
</details>

<details>
    <summary>
        GMAC
    </summary>

Tabelle 9. Beschreibungen der Gigabit-Ethernet-Pins

|Pin| 	Pin-Name	|Signalbeschreibung	|Richtung	|Pin-Typ|
|---------|--------------|-------------------|--------------|--------------|
|184|	GBE_MDI0_N	|GbE-Transformator-Daten 0–	|Bidir	|MDI|
|186|	GBE_MDI0_P	|GbE-Transformator-Daten 0+	|Bidir	|MDI|
|188|	GBE_LED_LINK|Ethernet-Link-LED (grün)  |Ausgabe |	-|
|190|	GBE_MDI1_N	|GbE-Transformator-Daten 1–	|Bidir	|MDI|
|192|	GBE_MDI1_P	|GbE-Transformator-Daten 1+	|Bidir	|MDI|
|194|	GBE_LED_ACT	|Ethernet-Aktivitäts-LED (Gelb)|	Ausgabe|	-|
|196|	GBE_MDI2_N	|GbE-Transformator-Daten 2–	|Bidir	|MDI|
|198|	GBE_MDI2_P	|GbE-Transformator-Daten 2+	|Bidir	|MDI|
|200|GND|	Boden  |	|	|
|202|	GBE_MDI3_N	|GbE-Transformator-Daten 3–	|Bidir	|MDI|
|204|	GBE_MDI3_P	|GbE-Transformator-Daten 3+	|Bidir	|MDI|
</details>

<details>
    <summary>
        USB3.0
    </summary>

* Eingebettete zwei USB 3.0 OTG-Schnittstellen, die mit DP TX kombiniert werden (USB3OTG_0 und USB3OTG_1)
* Eingebettete USB 3.0 Host-Schnittstelle, die mit Combo PIPE PHY2 (USB3OTG_2) kombiniert wird.

Tabelle 10. USB 3.0 GEN1-Pin-Beschreibungen

|Pin|	Pin-Name	|Signalbeschreibung|	Richtung|	Pin-Typ|
|---------|--------------|-------------------|--------------|--------------|
|113|GND|	Boden  |	|	|
|161|	PCIE20_2_RXN/SATA30_2_RXN/USBSS_RX_N	|USB SS-Empfang- (USB 3.0 Strg #0)	|Eingabe	|USB SS PHY|
|163|	PCIE20_2_RXP/SATA30_2_RXP/USBSS_RX_P	|USB SS Empfangen+ (USB 3.0 Strg #0)	|Eingabe	|USB SS PHY|
|166|	PCIE20_2_TXN/SATA30_2_TXN/USBSS_TX_N	|USB SS Transmit- (USB 3.0 Strg #0)	|Ausgabe	|USB SS PHY|
|168|	PCIE20_2_TXP/SATA30_2_TXP/USBSS_TX_P	|USB SS Transmit+ (USB 3.0 Strg #0)	|Ausgabe	|USB SS PHY|
</details>

<details>
    <summary>
        USB 2.0 Gastgeber
    </summary>

* Kompatibel mit der Spezifikation USB 2.0
* Unterstützt zwei USB 2.0 Hosts
* Unterstützt den Hochgeschwindigkeitsmodus (480 Mbps), den Vollgeschwindigkeitsmodus (12 Mbps) und den Niedriggeschwindigkeitsmodus (1.5 Mbps).
* Unterstützt Enhanced Host Controller Interface Specification (EHCI), Revision 1.0
* Unterstützt Open Host Controller Interface Specification (OHCI), Revision 1.0a

Tabelle 11. USB 2.0 Pin-Beschreibungen

|Pin| 	Pin-Name |Signalbeschreibung	|Richtung	|Pin-Typ|
|---|------------|-------------------|--------------|--------------|
|109|	USB0_D_N|	USB2.0 Port 0 Daten–	|Bidir	|USB PHY|
|111|	USB0_D_P|	USB2.0 Port 0 Daten+	|Bidir	|USB PHY|
|115|	USB1_D_N|	USB 2.0 Port 1 Daten–	|Bidir	|USB PHY|
|117|	USB1_D_P|	USB 2.0 Port 1 Daten+	|Bidir	|USB PHY|
|121|	USB2_D_N|	USB 2.0 Port 2 Daten–	|Bidir	|USB PHY|
|123|	USB2_D_P|	USB 2.0 Port 2 Daten+	|Bidir	|USB PHY|
</details>

<details>
    <summary>
        PCIe
    </summary>

**PCIe 2.1 Schnittstelle**
* Kompatibel mit der Revision der PCI-Express-Basisspezifikation 2.1
* Unterstützen Sie eine Spur für jede PCIe-2.1-Schnittstelle
* Unterstützt nur Root Complex (RC).
* Unterstützt eine Datenrate von 5 Gbps

Tabelle 12. PCIe 2.1 Pin-Beschreibungen

|Pin| 	Pinname|	Signalbeschreibung |	Richtung	|Pin-Typ|
|---|------------|-------------------|--------------|--------------|
|171|GND|	Boden  |	|	|
|173|	PCIE1_CLK_N|	PCIe #1 Referenzuhr – (PCIe Strg #2)	|Ausgabe|	PCIe PHY|
|175|	PCIE1_CLK_P|	PCIe #1 Referenzuhr+ (PCIe Strg #2)	|Ausgabe|    PCIe PHY|
|165|GND|	Boden  |	|	|
|167|	PCIE1_RX_N/SATA30_0_RXN|	PCIe #1 Empfangen 0– (PCIe Strg #2 Spur 0)	|Eingabe|	PCIe PHY|
|169|	PCIE1_RX_P/SATA30_0_RXP|	PCIe #1 Empfangen 0+ (PCIe Strg #2 Lane 0)	|Eingabe|	PCIe PHY|
|172|	PCIE1_TX_N|	PCIe #1 Senden 0– (PCIe Strg #2 Spur 0)	|Ausgabe|	PCIe PHY|
|174|	PCIE1_TX_P|	PCIe #1 Senden 0+ (PCIe Strg #2 Spur 0)	|Ausgabe|	PCIe PHY|
|124|	PCIE_20X1_2_WAKE|	PCIe Aufwachen. 47kΩ-Pull-up auf 3.3V am Modul.	|Eingabe|	Offener Abfluss – 3.3V|
|182|	PCIE_20X1_2_CLKREQ|	PCIe #1 Uhranforderung (PCIe Strg #2). 47kΩ Pull-up auf 3.3V am Modul.	|Bidir|	Offener Abfluss – 3.3V|
|183|	PCIE_20X1_2_RST|PCIe #1 Zurücksetzen (PCIe Strg #2). 4.7kΩ Pull-up auf 3.3V am Modul.	|Ausgabe|	Offener Abfluss – 3.3V|


**PCIe 3.0 Schnittstelle**
* Kompatibel mit der Revision der PCI-Express-Basisspezifikation 3.0
* Unterstützt zwei Betriebsmodi: Root Complex (RC) und End Point (EP)
* Unterstützte Datenraten: 2.5 Gbps (PCIe 1.1), 5 Gbps (PCIe 2.1), 8 Gbps (PCIe 3.0)
* Unterstützt Aggregation und Bifurkation mit 1x 4 Lanes, 2x 2 Lanes, 4x 1 Lanes und 1x 2 Lanes + 2x 1 Spuren

Tabelle 13. PCIe 3.0 Pin-Beschreibungen

|Pin 	|Pin-Name	    |Signalbeschreibung |Richtung|	Pin-Typ|
|---|------------|-------------------|--------------|--------------|
|158|GND|	Boden  |	|	|
|160	|PCIE0_CLK_N	|PCIe #0 Referenzuhr–                 |Ausgabe|	PCIe PHY|
|162	|PCIE0_CLK_P	|PCIe #0 Referenzuhr+                 |Ausgabe|	PCIe PHY|
|129|GND|	Boden  |	|	|
|131	|PCIE0_RX0_N	|PCIe #0 Empfangen 0– (PCIe Strg #0 Spur 0)|Eingabe|	PCIe PHY|
|133	|PCIE0_RX0_P	|PCIe #0 Empfangen 0+ (PCIe Strg #0 Lane 0) |Eingabe|	PCIe PHY|
|132|GND|	Boden  |	|	|
|134	|PCIE0_TX0_N	|PCIe #0 Senden 0– (PCIe Strg #0 Spur 0) |Ausgabe|	PCIe PHY|
|136	|PCIE0_TX0_P	|PCIe #0 Senden 0+ (PCIe Strg #0 Spur 0) |Ausgabe|	PCIe PHY|
|177|GND|	Boden  |	|	|
|179|PCIE_30X4_WAKE    |PCIe Aufwachen. 47kΩ-Pull-up auf 3.3V am Modul.|Eingabe|	Offener Abfluss – 3.3V|
|180	|PCIE_30X4_CLKREQ|PCIe #0 Uhranforderung (PCIe Strg #0). 47kΩpull-up auf 3.3V am Modul.|Bidir|Offener Abfluss – 3.3V|
|181	|PCIE_30X4_RST    |PCIe #0 Zurücksetzen (PCIe Strg #0). 4.7kΩ Pull-up auf 3.3V am Modul.|Bidir|	Offener Abfluss – 3.3V|
|135 |GND|	Boden  |	|	|
|137	|PCIE0_RX1_N	|PCIe #0 Empfangen 1– (PCIe Strg #0 Spur 1)|Eingabe|	PCIe PHY|
|139	|PCIE0_RX1_P	|PCIe #0 Empfangen 1+ (PCIe Strg #0 Lane 1)|Eingabe|	PCIe PHY|
|138 |GND|	Boden  |	|	|
|140	|PCIE0_TX1_N	|PCIe #0 Senden 1– PCIe Strg #0 Spur 1) |Ausgabe|	PCIe PHY|
|142	|PCIE0_TX1_P	|PCIe #0 Senden 1+ (PCIe Strg #0 Spur 1) |Ausgabe|	PCIe PHY|
|125 |GND|	Boden  |	|	|
|127|PCIE_30X1_0_WAKE    |PCIe Aufwachen. 47kΩ-Pull-up auf 3.3V am Modul.|Eingabe|	Offener Abfluss – 3.3V|
|212	|PCIE_30X1_0_CLKREQ|PCIe #0 Uhranforderung (PCIe Strg #0). 47kΩpull-up auf 3.3V am Modul.|Bidir|Offener Abfluss – 3.3V|
|195|PCIE_30X1_0_RST |PCIe #0 Zurücksetzen (PCIe Strg #0). 4.7kΩ Pull-up auf 3.3V am Modul.|Bidir|	Offener Abfluss – 3.3V|
|147 |GND|	Boden  |	|	|
|149	|PCIE0_RX2_N	|PCIe #0 Empfangen 2– (PCIe Strg #0 Spur 1)|Eingabe|	PCIe PHY|
|151	|PCIE0_RX2_P	|PCIe #0 Empfangen 2+ (PCIe Strg #0 Lane 1)|Eingabe|	PCIe PHY|
|144 |GND|	Boden  |	|	|
|146 |GND|	Boden  |	|	|
|148	|PCIE0_TX2_N	|PCIe #0 Senden 2– PCIe Strg #0 Spur 1) |Ausgabe|	PCIe PHY|
|150	|PCIE0_TX2_P	|PCIe #0 Senden 2+ (PCIe Strg #0 Spur 1) |Ausgabe|	PCIe PHY|
|130|PCIE_30X2_WAKE    |PCIe Aufwachen. 47kΩ-Pull-up auf 3.3V am Modul.|Eingabe|	Offener Abfluss – 3.3V|
|120	|PCIE_30X2_CLKREQ|PCIe #0 Uhranforderung (PCIe Strg #0). 47kΩpull-up auf 3.3V am Modul.|Bidir|Offener Abfluss – 3.3V|
|195128|PCIE_30X2_RST |PCIe #0 Zurücksetzen (PCIe Strg #0). 4.7kΩ Pull-up auf 3.3V am Modul.|Bidir|	Offener Abfluss – 3.3V|
|153 |GND|	Boden  |	|	|
|155	|PCIE0_RX3_N	|PCIe #0 Empfangen 3– (PCIe Strg #0 Spur 1)|Eingabe|	PCIe PHY|
|157	|PCIE0_RX3_P	|PCIe #0 Empfangen 3+ (PCIe Strg #0 Lane 1)|Eingabe|	PCIe PHY|
|152 |GND|	Boden  |	|	|
|154	|PCIE0_TX3_N	|PCIe #0 Senden 3– PCIe Strg #0 Spur 1) |Ausgabe|	PCIe PHY|
|156	|PCIE0_TX3_P	|PCIe #0 Senden 3+ (PCIe Strg #0 Spur 1) |Ausgabe|	PCIe PHY|
|199|PCIE_30X1_1_WAKE    |PCIe Aufwachen. 47kΩ-Pull-up auf 3.3V am Modul.|Eingabe|	Offener Abfluss – 3.3V|
|211	|PCIE_30X1_1_CLKREQ|PCIe #0 Uhranforderung (PCIe Strg #0). 47kΩpull-up auf 3.3V am Modul.|Bidir|Offener Abfluss – 3.3V|
|197|PCIE_30X1_1_RST |PCIe #0 Zurücksetzen (PCIe Strg #0). 4.7kΩ Pull-up auf 3.3V am Modul.|Bidir|	Offener Abfluss – 3.3V|
</details>

<details>
    <summary>
        SPI-Schnittstelle
    </summary>

* Unterstützt 5 SPI Controller (SPI0-SPI4)
* Unterstützt zwei Chip-Select-Ausgänge
* Unterstützt den seriellen Master- und den seriellen Slave-Modus, per Software konfigurierbar
  
Tabelle 14. SPI Pin-Beschreibungen

|Pin|	Pin-Name	|Signalbeschreibung	            |Richtung|Pin-Typ|
|---|------------|-------------------|--------------|--------------|
|89|	SPI0_MOSI	|SPI 0 Master Out / Slave In    |Bidir	|CMOS – 1.8|
|91|	SPI0_SCK	|SPI 0 Uhr	                |Bidir	|CMOS – 1.8|
|93|	SPI0_MISO_M2	|SPI 0 Master-Eingang / Slave-Ausgang    |Bidir	|CMOS – 1.8|
|95|	SPI0_CS0	|SPI 0 Chipauswahl 0	        |Bidir	|CMOS – 1.8|
|97|	SPI0_CS1	|SPI 0 Chipauswahl 1	        |Bidir	|CMOS – 1.8|
|102 |GND|	Boden  |	|	|
|104|	SPI1_MOSI	|SPI 1 Master Out / Slave In	|Bidir	|CMOS – 1.8|
|106|	SPI1_SCK	|SPI 1 Uhr	                |Bidir	|CMOS – 1.8|
|108|	SPI1_MISO	|SPI 1 Master-Eingang / Slave-Ausgang	|Bidir	|CMOS – 1.8|
|110|	SPI1_CS0	|SPI 1 Chipauswahl 0	        |Bidir	|CMOS – 1.8|
|112|	SPI1_CS1	|SPI 1 Chipauswahl 1	        |Bidir	|CMOS – 1.8|
</details>

<details>
    <summary>
        I2C-Schnittstelle
    </summary>
Tabelle 15. I2C Pin-Beschreibungen

|Pin| 	Pin-Name	|Signalbeschreibung|	Richtung|Pin-Typ|
|---|------------|-------------------|--------------|--------------|
|185|	I2C0_SCL	|Allgemein I2C 0 Uhr. 2.2kΩ Pull-up auf 3.3V am Modul.|	Bidir|	Offener Abfluss – 3.3V
|187|	I2C0_SDA	|Allgemeine I2C 0 Daten. 2.2kΩ Pull-up auf 3.3V am Modul.|	Bidir|	Offener Abfluss – 3.3V
|189|	I2C1_SCL |Allgemein I2C 1 Uhr. 2.2kΩ Pull-up auf 3.3V am Modul.|	Bidir|	Offener Abfluss – 3.3V
|191|	I2C1_SDA	|Allgemeine I2C 1 Daten. 2.2kΩ Pull-up auf 3.3V am Modul.|	Bidir|	Offener Abfluss – 3.3V
|232|	I2C2_SCL	|Allgemein I2C 2 Uhr. 2.2kΩ Pull-up auf 1.8V am Modul.|	Bidir|	Offener Abfluss – 1.8V
|234|	I2C2_SDA	|Allgemeine I2C 2 Daten. 2.2kΩ Pull-up auf 1.8V am Modul.|	Bidir|	Offener Abfluss – 1.8V
|213|	CAM_I2C_SCL	|Kamera I2C Uhr. 2.2kΩ-Pull-up auf 3.3V am Modul.|	Bidir|	Offener Abfluss – 3.3V
|215|	CAM_I2C_SDA	|Kamera I2C Daten. 2.2kΩ-Pull-up auf 3.3V am Modul.|	Bidir|	Offener Abfluss – 3.3V
</details>

<details>
    <summary>
        UART-Schnittstelle
    </summary>

* Unterstützt 10 UART Schnittstellen (UART0-UART9)
* Eingebetteter zwei 64-Byte-FIFO für den TX- bzw. RX-Betrieb
* Unterstützt das Senden oder Empfangen serieller 5-Bit-, 6-Bit-, 7-Bit- und 8-Bit-Daten
* Standardmäßige asynchrone Kommunikationsbits wie Start, Stopp und Parität
* Unterstützt verschiedene Eingangstakte für den UART-Betrieb, um eine Baudrate von 4 Mbps zu erreichen
* Unterstützt den automatischen Flusskontrollmodus für alle UART-Schnittstellen

Tabelle 16. UART Pin-Beschreibungen

|Pin| 	Pin-Name	|Signalbeschreibung	        |Richtung|	Pin-Typ
|---|------------|-------------------|--------------|--------------|
|99|	UART0_TXD	|UART #0 Senden	        |Ausgabe|	CMOS – 1.8V
|101|	UART0_RXD	|UART #0 Empfangen	        |Eingabe|	CMOS – 1.8V
|103|	UART0_RTS	|UART #0 Anfrage zum Senden	|Ausgabe|	CMOS – 1.8V
|105|	UART0_CTS	|UART #0 Zum Senden freigeben	    |Eingabe|	CMOS – 1.8V
|201 |GND|	Boden  |	|	|
|203|	UART1_TXD	|UART #1 Senden	        |Ausgabe|	CMOS – 1.8V
|205|	UART1_RXD	|UART #1 Empfangen	        |Eingabe|	CMOS – 1.8V
|207|	UART1_RTS	|UART #1 Anfrage zum Senden	|Ausgabe|	CMOS – 1.8V
|209|	UART1_CTS	|UART #1 Zum Senden freigeben	    |Eingabe|	CMOS – 1.8V
|236|	UART2_TXD	|UART #2 Senden	        |Ausgabe|	CMOS – 1.8V
|238|	UART2_RXD	|UART #2 Empfangen	        |Eingabe|	CMOS – 1.8V
</details>

<details>
    <summary>
        CAN Bus
    </summary>

* Unterstützt das Senden oder Empfangen von CAN-Standardrahmen
* Unterstützt das Senden oder Empfangen von CAN erweiterten Frames
* Unterstützt das Senden oder Empfangen von Datenrahmen, Remote-Rahmen, Überlastrahmen, Fehlerrahmen und Rahmenintervall

Tabelle 14. CAN Pin-Beschreibungen

|Pin| 	Pin-Name	        |Signalbeschreibung|	Richtungsstifttyp
|---|------------|-------------------|--------------|--------------|
|141 |GND|	Boden  |	|	|
|145|	CAN_TX	 |CAN PHY	    | Ausgabe            |	CMOS – 3.3V
|143|	CAN_RX	 |CAN PHY 	|Eingabe              |	CMOS – 3.3V 
</details>

<details>
    <summary>
        GPIO
    </summary>

* Alle GPIOs können zum Generieren eines Interrupts verwendet werden
* Support-Level-Trigger und Flanken-Trigger-Interrupt
* Unterstützt die konfigurierbare Polarität des Level-Trigger-Interrupts
* Unterstützt konfigurierbare steigende Flanke, fallende Flanke und Trigger-Interrupt beider Flanken
* Unterstützt eine konfigurierbare Zugrichtung (ein schwacher Pull-Up und ein schwacher Pull-Down)
* Unterstützt konfigurierbare Laufwerksstärke

Tabelle 15. GPIO Pin-Beschreibungen

|Pin| 	Pin-Name|	Signalbeschreibung|	Richtung	|Pin-Typ
|---|------------|-------------------|--------------|--------------|
|87|GPIO0/GPIO1_C5/VBUS_DET|	GPIO #0 oder USB 0 VBUS-Aktivierung #0	|Bidir	|CMOS – 1.8V
|118|GPIO01/GPIO3_A7/CAM1_PWDN|	GPIO #1 oder generische Uhren|	Bidir|	CMOS – 1.8V
|124|GPIO02/GPIO3_A3/MIPI_CAM2_PDN |	GPIO #2|	Bidir|	CMOS – 1.8V
|126|GPIO03/GPIO3_D0/PCIE20X1_2_WAKEN_M0 |	GPIO #3	|Bidir|	CMOS – 1.8V
|127|GPIO04/GPIO4_A4/PCIE_30X1_0_WAKE |	GPIO #4	|Bidir|	CMOS – 1.8V
|128|GPIO05/GPIO4_B0/PCIE30X2_PERSTN_M1	 |	GPIO #5	|Bidir|	CMOS – 1.8V
|130|GPIO06/GPIO4_A7/PCIE_30X2_WAKE|	GPIO #6|	Bidir|	CMOS – 1.8V
|206|GPIO07/GPIO3_A0/PWM10|	GPIO #7 oder Pulsweitenmodulator	|Bidir|	CMOS – 1.8V
|208|GPIO08/GPIO1_C6/PWM15_IR|	GPIO #8 oder Fan Tach	|Bidir|	CMOS – 1.8V
|211|I2S1_MCLK_M0/PCIE30X1_1_CLKREQN_M1|	GPIO #9 oder Audio Codec Master Clock|	Bidir|	CMOS – 1.8V
|212|GPIO10/GPIO4_A3/PCIE_30X1_0_CLKREQ |	GPIO #10	|Bidir|	CMOS – 1.8V
|216|GPIO11/GPIO3_B0/MIPI_CAM3_CLKOUT|	GPIO #11 oder generische Uhren	|Bidir|	CMOS – 1.8V
|218|GPIO12/I2S2_MCLK_M1/MIPI_CAM3_PDN|	GPIO #12 oder Pulsweitenmodulator	|Bidir|	CMOS – 1.8V
|228|GPIO13/GPIO3_B1/PWM2/MIPI_CAM4_CLKOUT|	GPIO #13 oder Pulsweitenmodulator	|Bidir|	CMOS – 1.8V
|230|GPIO14/GPIO3_A1/PWM11_IR/MIPI_CAM4_PDN | GPIO #14 oder Pulsweitenmodulator	|Bidir|	CMOS – 1.8V
</details>

<details>
    <summary>
        I2C-Schnittstelle
    </summary>
Tabelle 16. i2s-Pin-Beschreibungen

|Pin| 	Pin-Name|	Signalbeschreibung|	Richtung|	Pin-Typ
|---|------------|-------------------|--------------|--------------|
|199|	I2S0_SCLK/PCIE_30X1_1_WAKE	|I2S-Audio-Port 0 Uhr	|Bidir|	CMOS – 1.8V
|197|	I2S0_FS/PCIE_30X1_1_RST	|I2S-Audio-Port 0 Links/Rechts-Takt	|Bidir|	CMOS – 1.8V
|193|	I2S0_DOUT	|I2S-Audio-Port 0 Datenausgang	|Ausgabe|	CMOS – 1.8V
|195|	I2S0_DIN/PCIE_30X1_0_RST|	I2S-Audio-Port 0 Dateneingang	|Eingabe|	CMOS – 1.8V
|226|	I2S1_SCLK	|I2S-Audio-Port 1 Uhr|	Bidir	|CMOS – 1.8V
|224|	I2S1_FS	|I2S-Audio-Port 1 Links/Rechts-Takt	|Bidir|	CMOS – 1.8V
|220|	I2S1_DOUT|	I2S-Audio-Port 1 Datenausgang	|Ausgabe|	CMOS – 1.8V
|222|	I2S1_DIN |	I2S-Audio-Port 1 Dateneingang	|Eingabe	|CMOS – 1.8V
</details>

<details>
    <summary>
      Pin-Definitionen
    </summary>

|ArmSoM-AIM7 Funktion |	Pin-Nummer	|Pin-Nummer|	ArmSoM-AIM7 Funktion|
|------------------|-------------------------|-------------------------|-------------------------|
|GND_1|	1|	2|	GND_2|
|CSI1_D0_N|	3|	4|	CSI0_D0_N|
|CSI1_D0_P|	5|	6|	CSI0_D0_P|
|GND_3|	7|	8|	GND_4|
|CSI1_CLK_N|	9|	10|	CSI0_CLK_N|
|CSI1_CLK_P|	11|	12|	CSI0_CLK_P|
|GND_5|	13|	14|	GND_6|
|CSI1_D1_N|	15|	16|	CSI0_D1_N|
|CSI1_D1_P|	17|	18|	CSI0_D1_P|
|GND_7|	19|	20|	GND_8|
|CSI3_D0_N|	21|	22|	CSI2_D0_N|
|CSI3_D0_P|	23|	24|	CSI2_D0_P|
|GND_9|	25|	26|	GND_10|
|CSI3_CLK_N|	27|	28|	CSI2_CLK_N|
|CSI3_CLK_P|	29|	30|	CSI2_CLK_P|
|GND_11|	31|	32|	GND_12|
|CSI3_D1_N|	33|	34|	CSI2_D1_N|
|CSI3_D1_P|	35|	36|	CSI2_D1_P|
|GND_13|	37|	38|	GND_14|
|TYPEC0_SSRX1N/DP0_TXD0_N|	39|	40|	CSI4_D2_N|
|TYPEC0_SSRX1P/DP0_TXD0_P|	41|	42|	CSI4_D2_P|
|GND_15|	43|	44|	GND_16|
|TYPEC0_SSTX1N/DP0_TXD1_N|	45|	46|	CSI4_D0_N|
|TYPEC0_SSTX1P/DP0_TXD1_P|	47|	48|	CSI4_D0_P|
|GND_17|	49|	50|	GND_18|
|TYPEC0_SSRX2N/DP0_TXD2_N|	51|	52|	CSI4_CLK_N|
|TYPEC0_SSRX2P/DP0_TXD2_P|	53|	54|	CSI4_CLK_P|
|GND_19|	55|	56|	GND_20|
|TYPEC0_SSTX2N/DP0_TXD3_N|	57|	58|	CSI4_D1_N|
|TYPEC0_SSTX2P/DP0_TXD3_P|	59|	60|	CSI4_D1_P|
|GND_21|61|	62|	GND_22|
|HDMI_TXD2_N/EDP_TX0_D2N|	63|	64|	CSI4_D3_N|
|HDMI_TXD2_P/EDP_TX0_D2P|	65|	66|	CSI4_D3_P|
|GND_23|	67|	68|	GND_24|
|HDMI_TXD1_N/EDP_TX0_D1N|	69|	70|	DSI_D0_N|
|HDMI_TXD1_P/EDP_TX0_D1P|	71|	72|	DSI_D0_P|
|GND_25|	73|	74|	GND_26|
|HDMI_TXD0_N/EDP_TX0_D0N|	75|	76|	DSI_CLK_N|
|HDMI_TXD0_P/EDP_TX0_D0P|	77|	78|	DSI_CLK_P|
|GND_27|	79|	80|	GND_28|
|HDMI_CLK_N/EDP_TX0_D3N|	81|	82|	DSI_D1_N|
|HDMI_CLK_P/EDP_TX0_D3P|	83|	84|	DSI_D1_P|
|GND_29|	85|	86|	GND_30|
|GPIO0/GPIO1_C5/VBUS_DET|	87|	88|	DP0_HPD|
|SPI0_MOSI|	89|	90|	DP0_AUX_N|
|SPI0_SCK|	91|	92|	DP0_AUX_P|
|SPI0_MISO_M2|	93|	94|	HDMI_CEC|
|SPI0_CS0|	95|	96|	HDMI_HPD|
|SPI0_CS1|	97|	98|	HDMI_SDA / EDP_TX0_AUXN|
|UART0_TXD|	99|	100|	HDMI_SCL / EDP_TX0_AUXP|
|UART0_RXD|	101|	102|	GND_31|
|UART0_RTS|	103|	104|	SPI1_MOSI|
|UART0_CTS|	105|	106|	SPI1_SCK|
|GND_32|	107|	108|	SPI1_MISO|
|USB0_D_N|	109|	110|	SPI1_CS0|
|USB0_D_P|	111|	112|	SPI1_CS1|
|GND_33|	113|	114|	CAM0_PWDN|
|USB1_D_N|	115|	116|	CAM0_MCLK|
|USB1_D_P|	117|	118|	GPIO01/GPIO3_A7/CAM1_PWDN|
|GND_34|	119|	120|	CAM2_MCLK/PCIE30X2_CLKREQN_M1|
|USB2_D_N|	121|	122|	CAM2_PWDN|
|USB2_D_P|	123|	124|	GPIO02/GPIO3_A3/MIPI_CAM2_PDN|
|GND_35|	125|	126|	GPIO03/GPIO3_D0/PCIE20X1_2_WAKEN_M0|
|GPIO04/GPIO4_A4/PCIE_30X1_0_WAKE|	127|	128|	GPIO05/GPIO4_B0/PCIE30X2_PERSTN_M1|
|GND_36|	129|	130|	GPIO06/GPIO4_A7/PCIE_30X2_WAKE|
|PCIE0_RX0_N|	131|	132|	GND_37|
|PCIE0_RX0_P|	133|	134|	PCIE0_TX0_N|
|GND_38|	135|	136|	PCIE0_TX0_P|
|PCIE0_RX1_N|	137|	138|	GND_39|
|PCIE0_RX1_P|	139|	140|	PCIE0_TX1_N|
|GND_40|	141|	142|	PCIE0_TX1_P|
|CAN_RX|	143|	144|	GND_41|
|CAN_TX|	145|	146|	GND_42|
|GND_43|	147|	148|	PCIE0_TX2_N|
|PCIE0_RX2_N|	149|	150|	PCIE0_TX2_P|
|PCIE0_RX2_P|	151|	152|	GND_44|
|GND_45|	153|	154|	PCIE0_TX3_N|
|PCIE0_RX3_N|	155|	156|	PCIE0_TX3_P|
|PCIE0_RX3_P|	157|	158|	GND_46|
|GND_47|	159|	160|	PCIE0_CLK_N|
|PCIE20_2_RXN/SATA30_2_RXN/USBSS_RX_N|	161|	162|	PCIE30_CLK_P|
|PCIE20_2_RXP/SATA30_2_RXP/USBSS_RX_P|	163|	164|	GND_48|
|GND_49|	165|	166|	PCIE20_2_TXN/SATA30_2_TXN/USBSS_TX_N|
|PCIE1_RX_N/SATA30_0_RXN|	167|	168|	PCIE20_2_TXP/SATA30_2_TXP/USBSS_TX_P|
|PCIE1_RX_P/SATA30_0_RXP|	169|	170|	GND_50|
|GND_51|	171|	172|	PCIE1_TX_N/SATA30_0_TXN|
|PCIE1_CLK_N|	173|	174|	PCIE1_TX_P/SATA30_0_TXP|
|PCIE1_CLK_P|	175|	176|	GND_52|
|GND_53|	177|	178|	MOD_SLEEP|
|PCIE_30X4_WAKE|	179|	180|	PCIE_30X4_CLKREQ|
|PCIE_30X4_RST|	181|	182|	PCIE_20X1_2_CLKREQ|
|PCIE_20X1_2_RST|	183|	184|	GBE_MDI0_N|
|I2C0_SCL|	185|	186|	GBE_MDI0_P|
|I2C0_SDA|	187|	188|	GBE_LED_LINK|
|I2C1_SCL|	189|	190|	GBE_MDI1_N|
|I2C1_SDA|	191|	192|	GBE_MDI1_P|
|I2S0_DOUT|	193|	194|	GBE_LED_ACT|
|I2S1_SDI0_M0/PCIE_30X1_0_RST|	195|	196|	GBE_MDI2_N|
|I2S1_LRCK_M0/PCIE_30X1_1_RST|	197|	198|	GBE_MDI2_P|
|I2S0_SCLK/PCIE_30X1_1_WAKE|	199|	200|	GND_54|
|GND_55|	201|	202|	GBE_MDI3_N|
|UART1_TXD|	203|	204|	GBE_MDI3_P|
|UART1_RXD|	205|	206|	GPIO07/GPIO3_A0/PWM10|
|UART1_RTS|	207|	208|	GPIO08/GPIO1_C6/PWM15_IR|
|UART1_CTS|	209|	210|	32KOUT|
|I2S1_MCLK_M0/PCIE30X1_1_CLKREQN_M1|211|212|GPIO10/GPIO4_A3/PCIE_30X1_0_CLKREQ|
|CAM_I2C_SCL|	213|	214|	RECOVERY_KEY|
|CAM_I2C_SDA|	215|	216|	GPIO11/GPIO3_B0/MIPI_CAM3_CLKOUT|
|GND_56|	217|	218|	GPIO12/I2S2_MCLK_M1/MIPI_CAM3_PDN|
|SDMMC_DAT0|	219|	220|	I2S1_DOUT|
|SDMMC_DAT1|	221|	222|	I2S1_DIN|
|SDMMC_DAT2|	223|	224|	I2S1_FS|
|SDMMC_DAT3|	225|	226|	I2S1_SCLK|
|SDMMC_CMD|	227|	228|	GPIO08|
|SDMMC_CLK|	229|	230|	GPIO14|
|GND_57|	231|	232|	I2C2_SCL|
|SHUTDOWN_REQ|	233|234|	I2C2_SDA|
|PMIC_BBAT|	235|	236|	UART2_TXD|
|POWER_EN|	237|	238|	UART2_RXD|
|SYS_RESET|	239|	240|	SLEEP/WAKE
|GND|	241|	242|	GND|
|GND|	243|	244|	GND|
|GND|	245|	246|	GND|
|GND|	247|	248|	GND|
|GND|	249|	250|	GNDs|
|VDD_IN|	251|	252|	VDD_IN|
|VDD_IN|	253|	254|	VDD_IN|
|VDD_IN|	255|	256|	VDD_IN|
|VDD_IN|	257|	258|	VDD_IN|
|VDD_IN|	259|	260|	VDD_IN  |

</details>


## Produkteinführung: AIM-IO {#aim-io}

**AIM-IO** ist ein IO-Board der ArmSoM AIM-Serie mit den Abmessungen 100x80x29 mm und ist auch mit aktuellen Jetson Nano-Core-Modulen kompatibel. Es handelt sich um einen Mini-KI-Computer, der für Macher, Lernende und Entwickler entwickelt wurde und in der Lage ist, KI-Technologie schnell in verschiedene intelligente Geräte zu implementieren.

<span id="aim-io-doc-section-1" className="armsom-section-anchor" />

## AIM-IO-Hardware {#aim-io-hardware}

### Hardware-Schnittstelle {#aim-io-hardware-interface}

![AIM-IO](/img/aim/aim-io.png)

<div className="armsom-image-caption">AIM-IO</div>


:::tip

Das AIM-IO-Board wird mit 12V Gleichstrom betrieben.

:::

### Hardware-Spezifikation {#aim-io-hardware-spec}

Das AIM-IO-Board ist ein Begleitboard für AIM-Module, das Entwickler, die AIM-Module verwenden, bei der Vervollständigung der System- und Embedded-Board-Entwicklung unterstützen soll. Im Vergleich zum Jetson Nano Developer Kit (B01) hat das AIM-IO Board die gleiche Größe, verfügt aber zusätzlich über 2 MIPI CSI-Schnittstellen, 1 M.2 Key-E-Schnittstelle und 1 MIPI DSI-Schnittstelle.

* 1x DisplayPort
* 1x HDMI-out
* 4x USB 3.0 Typ-A
* Gigabit-Ethernet
* GPIO: 40-PIN-Erweiterungs-Header
* POE: 5 V Power Over Ethernet
* Stromanschluss: DC-Hohlbuchse für 12V-Stromeingang
* Erweiterung: M.2 (E-Taste, PCIe/USB/SDIO/UART), microSD
* MIPI DSI: 1x 4 Spuren MIPI DSI bis 4K@60fps (x4)
* MIPI CSI0/1: 2x 2 Spuren MIPI CSI, Maximum 2.5Gbps pro Spur.
* MIPI CSI2/3: 1x 4 Spuren MIPI CSI, Maximum 2.5Gbps pro Spur.
* Firmware-Flashing und Gerätemodus über USB Typ-C
* Abmessungen: 100 x 80 x 29 mm (3.94 x 3.15 x 1.14 Zoll)
* Gewicht: 78.4g

### Pin-Definition {#aim-io-pin-definition}

<details id="board-40pin">
    <summary>
       AIM7 40-PIN-Anschluss
    </summary>


![ArmSoM AIM7 40Pin](/img/board-pinouts/aim7-40pin.svg)

[Öffnen Sie die Pinbelegung in voller Größe](/img/board-pinouts/aim7-40pin.svg)

Geprüft anhand des AIM-IO V1.1-Schaltplans. Die Zahlen im Diagramm sind physische Pins. NC bedeutet nicht verbunden; DNP bedeutet nicht besiedelt. Alternative Funktionen erfordern eine passende Systemkonfiguration; Legacy-GPIO-Nummern sind keine Linux GPIOchip-Zeilenoffsets. Pin 15 ist GPIO3_B0; Pin 31 ist GPIO3_B4.

<div className='gpio_style'>

| GPIO Nummer (alt) | Funktion | Physischer Pin | Physischer Pin | Funktion | GPIO Nummer (alt) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| — | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V | — |
| 20 | UART0_RX_M0 / I2C4_SDA_M2 / PWM2_M0 / GPIO0_C4 | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V | — |
| 21 | UART0_TX_M0 / I2C4_SCL_M2 / PWM4_M0 / I2S1_SDI0_M1 / GPIO0_C5 | <div className='green'>5</div> | <div className='black'>6</div> | GND | — |
| 128 | SPI0_MISO_M1 / UART9_RTSN_M1 / I2S1_MCLK_M0 / GPIO4_A0 | <div className='green'>7</div> | <div className='green'>8</div> | SPDIF0_TX_M0 / I2C5_SCL_M3 / UART1_TX_M1 / GPIO1_B6 | 46 |
| — | GND | <div className='black'>9</div> | <div className='green'>10</div> | PWM13_M2 / I2C5_SDA_M3 / UART1_RX_M1 / GPIO1_B7 | 47 |
| 62 | PWM14_M2 / I2C8_SCL_M2 / UART1_RTSN_M1 / GPIO1_D6 | <div className='green'>11</div> | <div className='green'>12</div> | SPI0_MOSI_M1 / UART9_CTSN_M1 / I2S1_SCLK_M0 / GPIO4_A1 | 129 |
| 58 | SPI1_CLK_M2 / UART4_TX_M0 / PWM0_M1 / I2C1_SCL_M4 / I2S0_SDO3 / I2S0_SDI2 / GPIO1_D2 | <div className='green'>13</div> | <div className='black'>14</div> | GND | — |
| 104 | GPIO3_B0 / PWM9_M0 / MIPI_CAM3_CLKOUT | <div className='green'>15</div> | <div className='green'>16</div> | GPIO1_D5 / SPI1_CS1_M2 / PDM0_SDI0_M0 | 61 |
| — | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | SPI1_CS0_M2 / UART4_RX_M0 / PWM1_M1 / I2C1_SDA_M4 / PDM0_SDI3_M0 / I2S0_SDI1 / GPIO1_D3 | 59 |
| 42 | SPI0_MOSI_M2 / PCIE30X4_PERSTN_M3 / UART4_RX_M2 / PDM1_SDI3_M1 / GPIO1_B2 | <div className='green'>19</div> | <div className='black'>20</div> | GND | — |
| 41 | SPI0_MISO_M2 / PCIE30X4_WAKEN_M3 / PDM1_SDI2_M1 / GPIO1_B1 | <div className='green'>21</div> | <div className='green'>22</div> | SPI1_MISO_M2 / UART6_TX_M2 / I2C7_SCL_M0 / I2S0_SDO1 / GPIO1_D0 | 56 |
| 43 | SPI0_CLK_M2 / SATA0_ACT_LED_M1 / PCIE30X1_0_WAKEN_M2 / PDM1_CLK1_M1 / UART4_TX_M2 / GPIO1_B3 | <div className='green'>23</div> | <div className='green'>24</div> | SPI0_CS0_M2 / PCIE30X1_0_PERSTN_M2 / PDM1_CLK0_M1 / UART7_RX_M2 / GPIO1_B4 | 44 |
| — | GND | <div className='black'>25</div> | <div className='green'>26</div> | GPIO1_B5 / UART7_TX_M2 / SPI0_CS1_M2 | 45 |
| 16 | I2C2_SDA_M0 / CAN0_RX_M0 / SPI0_MOSI_M0 / PWM1_M0 / GPIO0_C0 | <div className='green'>27</div> | <div className='green'>28</div> | GPIO0_B7 / CAN0_TX_M0 / SPI0_CS1_M0 / I2C2_SCL_M0 / PWM0_M0 | 15 |
| 103 | PWM8_M0 / GPIO3_A7 | <div className='green'>29</div> | <div className='black'>30</div> | GND | — |
| 108 | GPIO3_B4 / I2S2_MCLK_M1 / MIPI_CAM3_PDN | <div className='green'>31</div> | <div className='green'>32</div> | GPIO3_A0 / PWM10_M0 / SPI4_MISO_M1 / I2C6_SDA_M4 / I2S3_MCLK | 96 |
| 105 | UART2_TX_M2 / PWM2_M1 / GPIO3_B1 | <div className='green'>33</div> | <div className='black'>34</div> | GND | — |
| 130 | I2S1_LRCK_M0 / SPI0_CLK_M1 / GPIO4_A2 | <div className='green'>35</div> | <div className='green'>36</div> | GPIO1_D7 / I2C8_SDA_M2 / UART1_CTSN_M1 | 63 |
| 57 | UART6_RX_M2 / I2C7_SDA_M0 / GPIO1_D1 / SPI1_MOSI_M2 | <div className='green'>37</div> | <div className='green'>38</div> | GPIO4_A5 / UART3_TX_M2 / I2C3_SDA_M2 / I2S1_SDI0_M0 | 133 |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | GPIO4_B1 / SPI0_CS1_M1 / UART8_RX_M0 / I2C6_SCL_M3 / I2S1_SDO0_M0 | 137 |

</div>
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Ressourcen {#resources}

### SDK-Quellcode {#source-code}

<SdkSourceCards model="aim7" />

### Offizielle Bilder   {#official-images}

Wählen Sie auf Google Drive im Ordner Ihres Boards das passende Image aus. [Versionshinweise zu ArmSoM OS](../Getting%20Started/armsom-os.md#changelog) · [Systemimage flashen](#aim-io-image-burning-options)

Die folgenden Systeme wurden von ArmSoM offiziell getestet und verifiziert:  

Download-Link:
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Google Drive-Link</span>
</a>

| Logo  | Beschreibung  | Herunterladen|
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 für AIM7:** <br/>Debian 12 (Bookworm) System-Images. Öffnen Sie den entsprechenden Produktordner im freigegebenen Laufwerk. Verfügbare Versionen und Desktop-Varianten werden dort aufgelistet. | [Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS für AIM7:** <br/>Ubuntu 22.04 LTS-System-Images (Jammy Jellyfish). Wählen Sie das passende Bild im Produktordner im freigegebenen Laufwerk aus. | [Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Systeme von Drittanbietern   {#third-party-systems}

| Logo  | Beschreibung  | Herunterladen|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian für AIM7 :** <br/>  Armbian ist ein Computing-Build-Framework, das es Benutzern ermöglicht, gebrauchsfertige Images mit funktionierenden Kerneln in variablen User-Space-Konfigurationen für verschiedene Einplatinencomputer zu erstellen. Es stellt verschiedene vorgefertigte Images für einige unterstützte Boards bereit. Diese sind normalerweise mit dem Geschmack Debian oder Ubuntu aromatisiert. | [Armbian-Bild](https://armbian.com/boards/armsom-aim7-io) |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **Ubuntu-Rockchip für AIM7:** <br/> Ziel dieses Projekts ist es, ein standardmäßiges Ubuntu-Erlebnis für Rockchip RK3588-Geräte bereitzustellen. Beginnen Sie noch heute mit einem Ubuntu Server- oder Desktop-Image für eine vertraute Umgebung. | [Ubuntu-Rockchip](https://github.com/Joshua-Riek/ubuntu-rockchip/releases) |

### AIM7 Hardware-Ressourcen  {#aim7-hardware-resources}

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>AIM7 Hardware-Ressourcen</span>
</a>

<br/>

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>AIM7 SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>AIM7 2D / 3D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>AIM7 SMD</h2>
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
            <h2>3D-Gehäusemodell</h2>
        </div>
    </div>
</a>
</div>
<br/>

<span id="aim-io-doc-section-2" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## AIM7 Benutzerhandbuch {#aim-io-user-manual}

Das AIM-IO-Benutzerhandbuch hilft Benutzern, die grundlegende Verwendung von AIM-Produkten und die erforderlichen Vorbereitungen zu verstehen, um mit Ihrem ArmSoM-AIM 🚀 zu beginnen.

<span id="aim-io-doc-section-3" className="armsom-section-anchor" />

### Erste Schritte {#aim-io-getting-started}

#### Werkzeugvorbereitung {#aim-io-tools-preparation}

Für das Kit benötigen Sie ein Netzteil. Wählen Sie zum Starten entweder den integrierten eMMC-Speicher oder eine microSD-Karte. Das weitere Zubehör richtet sich nach dem Einsatz.

| Einsatz | Benötigte Ausstattung |
| --- | --- |
| Stromversorgung | AIM7 + AIM-IO V1.1 und ein Netzteil (12 V DC, 2–3 A) mit Hohlstecker mit 5,5 mm Außen- und 2,0 mm Innendurchmesser. |
| Integrierten eMMC-Speicher beschreiben | Verbinden Sie den USB-C-Anschluss von AIM-IO über ein USB-C-Datenkabel mit einem Computer. Lassen Sie die Stromversorgung während des Schreibens angeschlossen. |
| Von microSD starten | Eine microSD-Karte (TF) mit mindestens 8 GB und Class 10 oder höher sowie ein Kartenleser. |
| Lokaler Desktop | Monitor mit HDMI oder DisplayPort, passendes Videokabel, Tastatur und Maus. |
| Fernzugriff per SSH | Richten Sie bei der Erstinstallation Hostnamen, Benutzerkonto, Netzwerk und SSH ein. Für eine Kabelverbindung benötigen Sie ein Ethernet-Kabel. |
| Kamera | [IMX219](#aim-io-csi-imx219) / [ArmSoM Camera Module 1](./armsom-camera-module1) (OV13850) / [SC132GS](#aim-io-sc132gs) |
| MIPI-Display | [Display 10 HD](./armsom-display-10-hd) |

ArmSoM hat folgende SanDisk-Karten getestet: 32 GB microSD für die Entwicklung, 32 GB für Dashcams oder Überwachung im Dauerbetrieb, 8 GB Class 10 und 128 GB Class 10 microSDXC (48 MB/s).

#### Stromversorgung {#aim-io-power-supply}

Schließen Sie das Netzteil an die DC-Hohlbuchse der AIM-IO an. Die Anforderungen für das Modul selbst finden Sie unter [Stromversorgung des Moduls](#module-power-supply).

#### Zubehör {#accessories}

<ProductAccessories model="aim7" />

<span id="aim-io-doc-section-4" className="armsom-section-anchor" />

### Flash-Optionen {#aim-io-image-burning-options}

<FlashOptions model="aim7" />

Die System-Images für die ArmSoM-Serie umfassen verschiedene Root-Dateisysteme, und Sie können das passende Image für Ihre Bedürfnisse auswählen.

:::info

Das Systemabbild umfasst den Linux-Kernel, grundlegende Programme usw., die für die Ausführung von Produkten der ArmSoM-Serie unerlässlich sind. Daher müssen wir das Image installieren, bevor wir das Produkt in Betrieb nehmen.

:::

#### Erhalten des Systemabbilds {#aim-io-obtaining-the-system-image}

Besuchen Sie die Einführungsseite der Google Drive-Ressource, um das Systemabbild zu erhalten: [Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)

:::tip
1. Der Standardbenutzername/das Standardkennwort für die offiziellen Bilder ist armsom/armsom oder root/root.
2. Ubuntu, Armbian und OpenWrt bieten mehr Auswahlmöglichkeiten für Open-Source-Enthusiasten, bereitgestellt von ArmSoM.

:::

#### Brennen von Ubuntu-, Armbian- oder OpenWrt-Systemen {#aim-io-burning-ubuntu-armbian-or-openwrt-systems}

<span id="flash-community-sd" className="armsom-section-anchor" />

##### Systemabbild mit einem Kartenleser auf microSD schreiben {#aim-io-using-a-card-reader-to-burn-to-microsd}

**Verwenden von Etcher zum Schreiben des Betriebssystem-Images auf microSD**

Diese Methode eignet sich zum Schreiben des Systems auf eine SD-Karte und ist auf den Betriebssystemen Windows, macOS und Linux x64 verfügbar.

:::tip
 Vorbereitung
1. Eine microSD-Karte
2. Ein SD-Kartenleser
3. Laden Sie das entsprechende Systemabbild Ubuntu / Armbian / OpenWrt herunter
4. Legen Sie die SD-Karte in den SD-Leser ein und verbinden Sie sie mit dem USB-Anschluss Ihres Computers

:::

**Verwenden von Etcher zum Schreiben des Betriebssystem-Images auf microSD**

1. Laden Sie balenaEtcher herunter [Balena-Website](https://etcher.balena.io/), und wählen Sie die Version für Ihr Host-Betriebssystem aus. Die Linux-Version liegt im AppImage-Format vor.
2. Legen Sie die MicroSD-Karte in den MicroSD-Leser ein.
3. Öffnen Sie das Etcher-Fenster, wählen Sie „Flash aus Datei“ und suchen Sie Ihr heruntergeladenes Bild. Doppelklicken Sie, um es auszuwählen.

![balenaEtcher-flash-from-file](/img/tools/balenaEtcher-flash-from-file.png)

<div className="armsom-image-caption">balenaEtcher-flash-from-file</div>


4. Klicken Sie auf „Ziel auswählen“, um die MicroSD-Karte auszuwählen, auf die Sie brennen möchten.
5. Klicken Sie auf „Flash“ und warten Sie, bis der Vorgang abgeschlossen ist. Dies kann einige Zeit dauern.
6. Nach erfolgreichem Brennen wird eine Bestätigungsmeldung angezeigt.

![balenaEtcher-flash-success](/img/tools/balenaEtcher-flash-success.png)

<div className="armsom-image-caption">balenaEtcher-Flash-Erfolg</div>


:::tip
Tipp, wenn das Flashen fehlschlägt
1. Unter Windows muss der Image-Brennvorgang „Als Administrator ausführen“ erfolgen. Einige Linux-Benutzer müssen möglicherweise das verwenden `chmod` Befehl, um es ausführbar zu machen.
2. Wenn das Schreiben des Bildes fehlschlägt, versuchen Sie es bitte erneut.

:::

**Verwenden von Win32DiskImager zum Schreiben des Betriebssystem-Images auf microSD**

1. [Herunterladen](https://win32diskimager.org/) das Win32DiskImager-Tool.
2. Öffnen Sie Win32DiskImager.
3. Klicken Sie auf das Ordnersymbol und wählen Sie das Bild aus, das Sie schreiben möchten.
4. Klicken Sie nach Abschluss der vorherigen Schritte auf die Schaltfläche „Schreiben“, um mit dem Schreiben des Bildes zu beginnen, und warten Sie, bis der Vorgang abgeschlossen ist.

<span id="flash-community-emmc" className="armsom-section-anchor" />

##### eMMC über USB flashen {#aim-io-using-usb-cable-to-burn-to-emmc}

###### Werkzeugbeschaffung und -installation {#aim-io-tool-acquisition-and-installation}

Zum Brennen des Images auf eMMC sind das Brenntool RKDevTool und der RK Driver Assistant (Treiberassistent) erforderlich.

Klicken Sie auf den Link: [Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)

![baidu-flash-tool](/img/general-tutorial/baidu-flash-tool.jpeg)

<div className="armsom-image-caption">Baidu-Flash-Tool</div>


###### Treiberassistent installieren {#aim-io-installing-driver-assistant}

Entpacken Sie das Driver Assistant-Softwarepaket und doppelklicken Sie auf DriverInstall.exe, um die Treiberinstallationsoberfläche aufzurufen.

Klicken Sie auf „Treiber installieren“, um die Installation zu starten. Wenn Sie nicht sicher sind, ob bereits eine alte Version des Treibers installiert ist, klicken Sie zunächst auf „Treiber deinstallieren“, um ihn zu entfernen, und klicken Sie dann auf „Treiber installieren“.

![Driver Assistant installieren](/img/general-tutorial/install-driver-assitant.png)

<div className="armsom-image-caption">Install-Driver-Assistant</div>


###### RKDevTool installieren {#aim-io-installing-rkdevtool}

RKDevTool ist ein spezielles USB-Brenntool für Rockchip-Produkte auf der Windows-Plattform, mit dem Sie das Systemabbild über USB auf das Produkt herunterladen können.

Nach dem Entpacken des Pakets kann es ohne Installation verwendet werden; Doppelklicken Sie auf RKDevTool.exe, um auf die Softwareschnittstelle zuzugreifen.

Die Software besteht aus drei Hauptabschnitten: Herunterladen des Images (um das Image entsprechend der Adresse zu brennen), Aktualisieren der Firmware und erweiterte Funktionen.

###### Maskrom/Loader-Modus zum Brennen von Bildern {#aim-io-maskromloader-mode-for-image-burning}

Dieser Modus eignet sich für Produkte, deren System nicht gebrannt wurde oder bei denen das gebrannte System beschädigt ist und nicht ausgeführt werden kann **(Gilt für alle Situationen)**.

Wir öffnen das Brenntool RKDevTool und versetzen das Produkt in den Brennmodus.

```
Please refer to the product-related instructions for operations; the methods to enter Maskrom mode are generally similar across different products.

1. Prepare a Type-C cable for image burning.
2. Disconnect all possible power connections to the product, such as power cables, USB cables, etc.
3. Connect one end of the Type-C cable to the product's OTG interface and the other end to your computer's USB port, then open the RKDevTool software.
4. Short the 10 and 11 pins on the 12-pin interface (as shown) to enter loader mode, then power the product using DC.
5. Wait for the software to prompt that a MASKROM/LOADER device has been found (as shown below), then you can release the button.
6. If it does not succeed, repeat steps 2-5.
```

Schließen Sie die Pins 10 und 11 kurz, um in den Loader-Modus zu gelangen.
![aimio-recovery](/img/aim/aimio-recovery.png)

<div className="armsom-image-caption">Aimio-Wiederherstellung</div>


Halten Sie die Maskrom-Taste auf dem Aim7 gedrückt, um in den Maskrom-Modus zu wechseln.

![aimio-maskrom](/img/aim/aimio-maskrom.png)

<div className="armsom-image-caption">Aimio-Maskrom</div>


Beginnen Sie mit dem Brennen des Systems.

![rkdevtool-install-emmc](/img/general-tutorial/rkdevtool-install-emmc.png)

<div className="armsom-image-caption">rkdevtool-install-emmc</div>


1. Wählen Sie die Option „Bild herunterladen“.
2. Bestätigen Sie, dass die Karte in den Maskrom-Modus gewechselt ist.
3. Klicken Sie auf die leere Zelle, um die zu verwendenden MiniLoaderAll- und Image-Dateien auszuwählen. Der entsprechende MiniLoaderAll und das Image werden auf Google Drive gespeichert.
4. Wählen Sie in der Option „Speicher“ das Zielmedium eMMC aus, wählen Sie „Schreiben nach Adresse erzwingen“ und klicken Sie dann auf „Ausführen“.
5. Warten Sie, bis der Schreibvorgang abgeschlossen ist. Anschließend wird das Gerät automatisch neu gestartet, wie auf der rechten Seite des Bildes mit „Bild herunterladen OK“ gezeigt.

#### Brennendes Debian-System {#aim-io-burning-debian-system}

##### Verwenden eines Kartenlesers zum Brennen auf microSD {#aim-io-using-a-card-reader-to-burn-to-microsd-1}

###### SDDiskTool installieren {#aim-io-installing-sddisktool}

Zum Brennen des Bildes auf microSD ist die Verwendung des Brenntools SDDiskTool_version.exe erforderlich.

Klicken Sie auf den Link: [Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)

![baidu-SDDiskTool](/img/general-tutorial/baidu-sd-disk-tool.png)

<div className="armsom-image-caption">baidu-SDDiskTool</div>


Nach dem Entpacken des Pakets können Sie es ohne Installation verwenden; Doppelklicken Sie auf SD_Firmware_Tool.exe, um auf die Softwareschnittstelle zuzugreifen.

###### Das Bild brennen {#aim-io-burning-the-image}

Öffnen Sie die ausführbare Datei SDDiskTool (SD_Firmware_Tool.exe) und legen Sie die SD-Karte ein.

Wählen Sie zunächst die richtige SD-Karte zum Brennen aus, stellen Sie dann den Funktionsmodus auf „SD-Boot“ ein, wählen Sie das zu brennende Image aus und klicken Sie abschließend auf „Start“, um das Brennimage auf der SD-Karte zu erstellen.

![SDDiskTool](/img/general-tutorial/sd-disk-tool.png)

<div className="armsom-image-caption">SDDiskTool</div>


Seien Sie geduldig, während die SD-Karte gebrannt wird. Bei großen Bildern verlängert sich die Brenndauer entsprechend.

:::tip
Tipp-Erinnerung
1. Wenn Sie auf „Erstellen“ klicken, kann es gelegentlich zu einer Fehlermeldung kommen, die besagt, dass das Brennen nicht möglich ist. Sie können das Fehlerfenster schließen und erneut versuchen, mit der Erstellung zu beginnen. Wenn es immer noch nicht funktioniert, versuchen Sie, die SD-Karte zu formatieren.
2. Die von Google Drive heruntergeladene Firmware muss vor dem Laden extrahiert werden. Auf Windows-PCs muss das Tool zur Ausführung mit Administratorrechten ausgeführt werden.

:::

##### Verwenden des USB-Kabels zum Brennen auf eMMC {#aim-io-using-usb-cable-to-burn-to-emmc-1}

Wir öffnen das Brenntool RKDevTool und versetzen das Produkt in den Brennmodus.

```
1. Prepare a Type-C cable for image burning.
2. Disconnect all possible power connections to the product, such as power cables, USB cables, etc.
3. Connect one end of the Type-C cable to the product's OTG interface and the other end to your computer's USB port, then open the RKDevTool software.
4. Press and hold the Recovery button, then power the product using DC.
5. Wait for the software to prompt that a LOADER device has been found (as shown below), then you can release the button.
6. If it does not succeed, repeat steps 2-5.
```

![recovery-flash-tool](/img/general-tutorial/recovery-flash-update.png)

<div className="armsom-image-caption">Wiederherstellungs-Flash-Tool</div>


![Maskrom-Flash-Tool](/img/general-tutorial/maskroot-flash-update.jpg)

<div className="armsom-image-caption">Maskrom-Flash-Tool</div>


Der blinkende Fortschritt wird rechts angezeigt und nach Abschluss werden Sie aufgefordert:
![rkdevtool-success](/img/tools/rkdevtool-success.png)

<div className="armsom-image-caption">rkdevtool-success</div>


:::tip
 Analyse von Flashing-Fehlern
Wenn während des Flash-Vorgangs ein „Download Boot Fail“-Fehler auftritt oder wenn während des Vorgangs Fehler auftreten, wie im Bild gezeigt, liegt dies normalerweise an einer schlechten Verbindung mit dem USB-Kabel, minderwertigen Kabeln oder unzureichender Stromversorgung über den USB-Anschluss des Computers. Bitte wechseln Sie zur Fehlerbehebung das USB-Kabel oder den USB-Anschluss am Computer.

:::

Klar! Hier ist die Übersetzung:

---

## Schnittstellen- und Leistungstests {#interface-performance-tests}

<span id="aim-io-doc-section-5" className="armsom-section-anchor" />

### Schnittstellennutzung {#aim-io-interface-usage}

**AIM5 (RK3576) und AIM7 (RK3588) teilen sich die AIM-IO-Trägerplatine; Verwenden Sie diese Seite für Schnittstellenverbindungen und die grundlegende Bedienung beider Module.** Ausgabebeispiele verwenden AIM7 mit offiziellen Debian 12 / Linux 6.1. Bestätigen Sie Gerätenamen, GPIO-Nummern und Overlays für Ihr Modul und Ihr Bild.

#### 1. Debuggen Sie die serielle Schnittstelle {#aim-io-1-debug-serial-port}

Schließen Sie einen seriellen USB-zu-TTL-Adapter an den Debug-Header der Trägerplatine an, wie unten gezeigt. Kreuzen Sie RX/TX und verbinden Sie GND.

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![AIM-IO-Debug-UART mit RX an Pin 3, TX an Pin 4 und GND an den Pins 7, 9 und 11.](/img/aim/aim-io-debug-uart.svg)

<figcaption>Wie abgebildet von links nach rechts zählen. GND mit einem der Pins 7, 9 oder 11 verbinden.</figcaption>
</figure>

Diese Zahlen beziehen sich auf den Debug-Header im Bild, nicht auf den 40-Pin-Header.

:::tip
 Einstellungen für die serielle Schnittstelle

- Baudrate: **1500000**
- Datenbits: 8
- Stoppbits: 1
- Parität: Keine
- Flusskontrolle: Keine

:::

Konfigurieren Sie das serielle Terminal und schalten Sie dann das Board ein, um Startprotokolle anzuzeigen und sich anzumelden.

| Benutzername | Standardpasswort |
| --- | --- |
| `root` | `root` |
| `armsom` | `armsom` |

#### 2. Ethernet-Port {#aim-io-2-ethernet-port}

1. Stecken Sie zunächst ein Ende des Ethernet-Kabels in den Ethernet-Port des ArmSoM-AIM und verbinden Sie das andere Ende mit einem Router, um sicherzustellen, dass das Netzwerk funktioniert.
2. Nach dem Booten weist das System der Ethernet-Karte automatisch über DHCP eine IP-Adresse zu, ohne dass eine zusätzliche Konfiguration erforderlich ist.
3. Um die IP-Adresse im ArmSoM-AIM Linux-System zu überprüfen, verwenden Sie den folgenden Befehl:

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host
       valid_lft forever preferred_lft forever
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether c2:ed:bc:48:3b:7a brd ff:ff:ff:ff:ff:ff
    inet 192.168.10.106/24 brd 192.168.10.255 scope global dynamic noprefixroute eth0
       valid_lft 86396sec preferred_lft 86396sec
    inet6 fe80::7351:88a9:9b4c:11be/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```

Nach dem Booten von ArmSoM-AIM gibt es drei Möglichkeiten, die IP-Adresse zu überprüfen:

- Stellen Sie eine Verbindung zu einem HDMI-Display her, melden Sie sich beim System an und verwenden Sie das Terminal, um das einzugeben `ip a` Befehl.
- Verwenden Sie das Debug-Terminal für die serielle Schnittstelle, um das einzugeben `ip a` Befehl zum Überprüfen der IP-Adresse.
- Wenn kein serieller Debug-Anschluss oder keine HDMI-Anzeige vorhanden ist, können Sie die IP-Adresse des ArmSoM-AIM über die Verwaltungsschnittstelle des Routers überprüfen. Diese Methode zeigt jedoch häufig nicht die IP-Adresse des ArmSoM-AIM an. Wenn es nicht sichtbar ist, befolgen Sie diese Schritte zur Fehlerbehebung:
    - Überprüfen Sie zunächst, ob das Linux-System ordnungsgemäß gebootet hat. Wenn die grüne LED des ArmSoM-AIM dauerhaft leuchtet, weist dies im Allgemeinen auf einen normalen Start hin. Wenn nur die rote LED leuchtet, wurde das System nicht korrekt gebootet.
    - Stellen Sie sicher, dass das Ethernet-Kabel fest angeschlossen ist, oder versuchen Sie es mit einem anderen Kabel.
    - Testen Sie mit einem anderen Router, da viele Probleme dadurch entstehen, dass Router IP-Adressen nicht korrekt zuweisen oder zuweisen, sie aber nicht in der Verwaltungsoberfläche anzeigen.
    - Wenn kein alternativer Router verfügbar ist, schließen Sie ein HDMI-Display an oder verwenden Sie den seriellen Debug-Port, um die IP-Adresse zu überprüfen.

:::tip

Es ist wichtig zu beachten, dass das ArmSoM-AIM automatisch eine IP-Adresse über DHCP zuweist, ohne dass Einstellungen erforderlich sind.

:::

4. Benutzen Sie die `ping` Befehl zum Überprüfen der Netzwerkkonnektivität.

Der Befehl zum Testen der Netzwerkkonnektivität lautet wie folgt. Sie können das unterbrechen `ping` Befehl mit der Tastenkombination Strg+C:
```bash
armsom@armsom:~$ ping www.baidu.com
PING www.a.shifen.com (183.2.172.185): 56 data bytes
64 bytes from 183.2.172.185: icmp_seq=0 ttl=53 time=8.370 ms
64 bytes from 183.2.172.185: icmp_seq=1 ttl=53 time=8.917 ms
64 bytes from 183.2.172.185: icmp_seq=2 ttl=53 time=8.511 ms
64 bytes from 183.2.172.185: icmp_seq=3 ttl=53 time=8.673 ms
^C
--- www.a.shifen.com ping statistics ---
4 packets transmitted, 4 packets received, 0% packet loss
round-trip min/avg/max/stddev = 8.370/8.618/8.917/0.203 ms
```

#### 3. M.2 Taste E (WLAN / Bluetooth) {#aim-io-3-m2-key-e-wi-fi--bluetooth}

AIM-IO bietet einen M.2 Key E-Steckplatz. Das folgende Beispiel verwendet das getestete **Intel AX200**: Wi-Fi verwendet PCIe, während Bluetooth USB verwendet. Installieren Sie die Karte und schließen Sie ihre Antennen an, bevor Sie die Platine einschalten.

##### Identifizieren Sie den AX200 {#aim-io-identify-the-ax200}

```bash
armsom@armsom:~$ lspci -nnk -s 01:00.0
```

Von der Tafel gesammelte Ausgabe:

```text
01:00.0 Network controller [0280]: Intel Corporation Wi-Fi 6 AX200 [8086:2723] (rev 1a)
        Subsystem: Intel Corporation Wi-Fi 6 AX200NGW [8086:0084]
        Kernel driver in use: iwlwifi
        Kernel modules: iwlwifi
```

Benutzen `lspci -nn` um zunächst die tatsächliche PCIe-Adresse zu finden. `Kernel driver in use: iwlwifi` bestätigt, dass der Fahrer gebunden ist. Wenn das Protokoll meldet `no suitable firmware found`, überprüfen Sie, ob das Bild enthält `/lib/firmware/iwlwifi-cc-a0-72.ucode`.

##### Nutzen Sie WLAN {#aim-io-use-wi-fi}

1. Starten Sie NetworkManager, aktivieren Sie Wi-Fi und überprüfen Sie den Namen der drahtlosen Schnittstelle (`wlp1s0` in diesem Beispiel):

```bash
armsom@armsom:~$ sudo systemctl start NetworkManager
armsom@armsom:~$ sudo nmcli radio wifi on
armsom@armsom:~$ nmcli device status
```

2. WLAN-Netzwerke in der Nähe scannen und auflisten:

```bash
armsom@armsom:~$ sudo nmcli device wifi list ifname wlp1s0 --rescan yes
```

3. Stellen Sie eine Verbindung zu einem Netzwerk her und geben Sie das Passwort ein, wenn Sie dazu aufgefordert werden:

```bash
armsom@armsom:~$ sudo nmcli --ask device wifi connect 'YourWiFiName' ifname wlp1s0
```

NetworkManager speichert eine erfolgreiche Verbindung und stellt bei nachfolgenden Starts die Verbindung wieder her. Überprüfen Sie den Verbindungsstatus:

```bash
armsom@armsom:~$ nmcli -f DEVICE,TYPE,STATE device
```

Auszug aus der Tafel:

```text
DEVICE          TYPE      STATE
wlp1s0          wifi      connected
```

4. Trennen Sie die aktuelle WLAN-Verbindung:

```bash
armsom@armsom:~$ sudo nmcli device disconnect wlp1s0
```

##### Verwenden Sie Bluetooth {#aim-io-use-bluetooth}

```bash
armsom@armsom:~$ lsusb -d 8087:0029
armsom@armsom:~$ bluetoothctl show
```

Auszug aus der Tafel:

```text
Bus 004 Device 002: ID 8087:0029 Intel Corp. AX200 Bluetooth
Controller 38:7A:0E:75:1A:15 (public)
        Name: armsom
        Alias: armsom
        Class: 0x007c0000
        Powered: yes
```

Versetzen Sie das Zielgerät in den Erkennungs-/Kopplungsmodus und verwenden Sie es dann `bluetoothctl`. Ersetzen Sie die Beispieladresse durch die beim Scannen gefundene Adresse:

```text
armsom@armsom:~$ bluetoothctl
[bluetooth]# power on
[bluetooth]# agent on
[bluetooth]# default-agent
[bluetooth]# scan on
[bluetooth]# pair AA:BB:CC:DD:EE:FF
[bluetooth]# trust AA:BB:CC:DD:EE:FF
[bluetooth]# connect AA:BB:CC:DD:EE:FF
[bluetooth]# scan off
[bluetooth]# quit
```

#### 4. HDMI {#aim-io-4-hdmi}

| Modell | AIM7 | AIM5  |
| ----- | ----- | ------ |
| Auflösung | 8Kp60 | 4Kp120 |

1. Verwenden Sie ein HDMI-Kabel, um das ArmSoM-AIM mit einem HDMI-Display zu verbinden.
2. Wenn das HDMI-Display nach dem Systemstart Linux ein Bild ausgibt, funktioniert die HDMI-Schnittstelle ordnungsgemäß.

:::tip

Beachten Sie, dass viele Laptops über HDMI-Anschlüsse verfügen, die nur die Ausgabefunktionalität unterstützen. Dies bedeutet, dass sie keine HDMI-Ausgaben von anderen Geräten auf ihren Bildschirmen anzeigen können. Wenn Sie versuchen, den HDMI des Entwicklungsboards mit dem HDMI-Anschluss eines Laptops zu verbinden, überprüfen Sie bitte, ob Ihr Laptop die HDMI-Eingabefunktionalität unterstützt. Wenn keine Anzeige angezeigt wird, prüfen Sie zunächst, ob die Systemversion eine Desktop-Umgebung enthält, da Serverversionen nur das Terminal anzeigen.

:::

#### 5. DP (DisplayPort) {#aim-io-5-dp-displayport}

| Modell | AIM7 | AIM5  |
| ----- | ----- | ------ |
| Auflösung | 4Kp60 | 4Kp60 |

1. Verwenden Sie ein DP-Kabel, um das ArmSoM-AIM an ein DP-Display anzuschließen.
2. Wenn das DP-Display nach dem Systemstart Linux ein Bild ausgibt, funktioniert die DP-Schnittstelle ordnungsgemäß.

#### 6. USB {#aim-io-6-usb}

AIM-IO bietet vier USB 3.0 Typ-A-Anschlüsse für Tastaturen, Mäuse, USB Laufwerke und UVC-Kameras.

##### Tastatur, Maus und USB Geschwindigkeit {#aim-io-keyboard-mouse-and-usb-speed}

Schließen Sie eine Tastatur oder Maus an, um sie auf dem Desktop zu verwenden. Überprüfen Sie die USB-Topologie mit:

```bash
armsom@armsom:~$ lsusb -t
```

Auszug aus der Tafel:

```text
/:  Bus 03.Port 1: Dev 1, Class=root_hub, Driver=xhci-hcd/1p, 5000M
    |__ Port 1: Dev 2, If 0, Class=Hub, Driver=hub/4p, 5000M
        |__ Port 4: Dev 3, If 0, Class=Mass Storage, Driver=usb-storage, 5000M
```

Überprüfen Sie die Geschwindigkeit auf der tatsächlichen Geräteleitung: `5000M` gibt USB 3.0 für dieses Laufwerk an; `480M` zeigt USB 2.0 an. Niedrigere Geschwindigkeiten sind bei Tastaturen und Mäusen normal. Die Geschwindigkeit des Root-Hubs allein bestimmt nicht die Geschwindigkeit des Peripheriegeräts.

##### USB Lagerung {#aim-io-usb-storage}

```bash
armsom@armsom:~$ lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS /dev/sda
```

Von der Tafel gesammelte Ausgabe:

```text
NAME    SIZE TYPE FSTYPE MOUNTPOINTS
sda    29.3G disk
└─sda1 29.3G part vfat
```

Bestätigen Sie vor dem Mounten das tatsächliche Gerät und die Partition. Dieses Beispiel verwendet `/dev/sda1`:

```bash
armsom@armsom:~$ sudo mkdir -p /mnt/usb
armsom@armsom:~$ sudo mount /dev/sda1 /mnt/usb
armsom@armsom:~$ ls /mnt/usb
# Unmount before unplugging the drive.
armsom@armsom:~$ sudo umount /mnt/usb
```

##### USB Kamera {#aim-io-usb-camera}

Schließen Sie eine UVC-kompatible USB-Kamera an und suchen Sie deren Knoten und unterstützte Formate. Verwenden Sie für diesen Test keinen MIPI-Kameraknoten.

```bash
armsom@armsom:~$ v4l2-ctl --list-devices
armsom@armsom:~$ v4l2-ctl -d /dev/videoX --list-formats-ext
```

Ersetzen Sie `/dev/videoX` durch den tatsächlichen UVC-Aufnahme-Geräteknoten. Auf einem Desktop-Image können Sie die Kamera auch in Cheese anzeigen.

In einer Desktop-Sitzung können Sie mit dem folgenden Befehl eine Vorschau mit Hardwaredekodierung anzeigen. Das Beispiel verwendet den Aufnahmeknoten `/dev/video40`.

```bash
gst-launch-1.0 v4l2src device=/dev/video40 \
  ! 'image/jpeg,width=1920,height=1080,framerate=30/1' \
  ! jpegparse ! mppjpegdec format=NV12 dma-feature=true \
  ! glimagesink sync=false
```

![usb-camera](/img/general-tutorial/usb-camera.webp)

<div className="armsom-image-caption">usb-camera</div>

##### USB Typ-C-Blinken {#aim-io-usb-type-c-flashing}

Der Typ-C-Anschluss des Trägerboards wird zum Flashen im Loader/Maskrom-Modus mit einem Computer verbunden. Siehe [Optionen zum Brennen von Bildern](#aim-io-image-burning-options) auf dieser Seite. Versorgen Sie die Platine über den oben beschriebenen 12V DC-Eingang mit Strom.

#### 7. TF-Karte {#aim-io-7-tf-card}

Booten Sie von eMMC, legen Sie eine TF-/microSD-Karte ein und überprüfen Sie das Gerät und die Partitionen. Auf der getesteten Platine `/dev/mmcblk1` ist die TF-Karte und `/dev/mmcblk0` ist eMMC; Verwechseln Sie sie nicht.

```bash
armsom@armsom:~$ lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS /dev/mmcblk1
armsom@armsom:~$ cat /sys/class/block/mmcblk1/device/type
```

Von der Tafel gesammelte Ausgabe:

```text
NAME         SIZE TYPE FSTYPE MOUNTPOINTS
mmcblk1     29.1G disk
├─mmcblk1p1    8M part
├─mmcblk1p2  128M part ext2
└─mmcblk1p3   29G part ext4
SD
```

Diese Beispielkarte enthält ein Systemabbild; Eine Datenkarte kann verschiedene Partitionen haben. Wählen Sie eine Partition mit einem Dateisystem aus `lsblk`. Das folgende Beispiel stellt die dritte Partition schreibgeschützt bereit:

```bash
armsom@armsom:~$ sudo mkdir -p /mnt/tfcard
armsom@armsom:~$ sudo mount -o ro /dev/mmcblk1p3 /mnt/tfcard
armsom@armsom:~$ ls /mnt/tfcard
armsom@armsom:~$ sudo umount /mnt/tfcard
```

#### 8. RTC {#aim-io-8-rtc}

Der getestete AIM7 verwendet eine HYM8563-kompatible RTC `i2c4`. Schließen Sie die RTC-Backupbatterie an und bestätigen Sie die Geräteregistrierung:

```bash
armsom@armsom:~$ cat /sys/class/rtc/rtc0/name
armsom@armsom:~$ dmesg | grep rtc-hym8563
```

Auszug aus der Tafel:

```text
rtc-hym8563 4-0051
[    2.149494] rtc-hym8563 4-0051: rtc information is valid
[    2.156470] rtc-hym8563 4-0051: registered as rtc0
```

Stellen Sie sicher, dass die Systemzeit korrekt ist, bevor Sie sie in die RTC schreiben:

```bash
armsom@armsom:~$ date
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
armsom@armsom:~$ sudo poweroff
```

Lassen Sie die RTC-Batterie angeschlossen und trennen Sie nur die Hauptstromversorgung. Nach ein paar Minuten wieder einschalten und verwenden `hwclock -r -f /dev/rtc0` um zu überprüfen, ob die Zeit fortgeschritten ist. Durch das Abklemmen der Pufferbatterie wird die batteriegepufferte Zeitmessung nicht getestet.

#### 9. MIPI-CSI {#aim-io-9-mipi-csi}

| Anschluss | Kameramodul | Sensorauflösung und Bildrate |
| --- | --- | --- |
| CAM0 (J13) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#aim-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (Bildausschnitt)<br/>640×480 @ 30 fps |
| CAM0 (J13) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#aim-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (Bildausschnitt)<br/>640×480 @ 30 fps |
| CAM1 (J49) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#aim-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (Bildausschnitt)<br/>640×480 @ 30 fps |
| CAM1 (J49) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#aim-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (Bildausschnitt)<br/>640×480 @ 30 fps |
| CAM2 (J12)<br/>Raster 0,3 mm | [ArmSoM Camera Module 1 (OV13850)](#aim-io-ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| CAM2 (J12) | [ArmSoM Camera Module 3 (SC132GS, Farbe)](#aim-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |
| CAM3 (J24)<br/>Raster 0,3 mm | [ArmSoM Camera Module 1 (OV13850)](#aim-io-ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| CAM3 (J24) | [ArmSoM Camera Module 3 (SC132GS, Farbe)](#aim-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |

:::caution Achtung

- **Vor dem Ein- oder Ausstecken des Flachbandkabels die Stromversorgung trennen.** Wählen Sie das Overlay anhand der tatsächlichen I²C-Adresse des IMX219. Auch einige ArmSoM-Module verwenden `0x10`.
- Nutzen Sie diese Kamerasignale nicht als GPIOs.
  - J12 · RESET → J41.11, STROBE / PWDN → M.2 Key E ALERT#
  - J24 · RESET → J41.36, STROBE / PWDN → J41.15

:::

<span id="aim-io-camera-ports-and-overlays" className="armsom-section-anchor" />

Wenn Sie ein mit dem aktuellen ArmSoM SDK erstelltes Image für Debian 12 oder Ubuntu 22.04 verwenden, wählen Sie eine der beiden Methoden, um die Kamera zu aktivieren.

**Methode 1: Grafisches Menü verwenden**

Führen Sie im Terminal `sudo armsom-overlay` aus. Navigieren Sie mit ↑/↓ und verwenden Sie die Leertaste (Space), um das bisherige Modul abzuwählen und das neue am selben Anschluss auszuwählen. Drücken Sie Esc, wählen Sie unter **Review** die Option **OK** und drücken Sie Enter. Siehe [Anleitung zur Overlay-Konfiguration](/advanced-manual/overlay#menu-config).

- J13 · Raspberry Pi Camera Module 2 (`0x10`) → `raspberrypi-camera-v2 (IMX219, J13, 0x10)`
- J13 · ArmSoM Camera Module 2 (`0x1a`) → `armsom-camera-m2 (IMX219, J13, 0x1a)`
- J49 · Raspberry Pi Camera Module 2 (`0x10`) → `raspberrypi-camera-v2 (IMX219, J49, 0x10)`
- J49 · ArmSoM Camera Module 2 (`0x1a`) → `armsom-camera-m2 (IMX219, J49, 0x1a)`
- J12 · ArmSoM Camera Module 1 → `armsom-camera-m1 (OV13850, J12 CAM2)`
- J12 · ArmSoM Camera Module 3 → `armsom-camera-m3 (SC132GS, J12 CAM2)`
- J24 · ArmSoM Camera Module 1 → `armsom-camera-m1 (OV13850, J24 CAM3)`
- J24 · ArmSoM Camera Module 3 → `armsom-camera-m3 (SC132GS, J24 CAM3)`

**Methode 2: uEnv manuell bearbeiten**

Entfernen Sie in der Bootkonfiguration das `#` vor dem Eintrag für Ihren Anschluss und Ihr Modul. Kommentieren Sie die übrigen Kameraeinträge für diesen Anschluss aus.

```bash
sudo nano /boot/uEnv/uEnvarmsom-aim7-io.txt
```

```ini
# CAM0 (J13)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-raspberrypi-camera-v2-imx219-j13-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-armsom-camera-m2-imx219-j13-overlay.dtbo

# CAM1 (J49)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-raspberrypi-camera-v2-imx219-j49-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-armsom-camera-m2-imx219-j49-overlay.dtbo

# CAM2 (J12)
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-armsom-camera-m1-ov13850-cs2-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-armsom-camera-m3-sc132gs-cs2-overlay.dtbo

# CAM3 (J24)
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-armsom-camera-m1-ov13850-cs3-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-armsom-camera-m3-sc132gs-cs3-overlay.dtbo
```

:::info Hinweis

Führen Sie nach dem Speichern bei beiden Methoden `sudo reboot` aus. Fehlt das Overlay, aktualisieren Sie den Kernel und die Device-Tree-Dateien für Ihre Platine.

:::

<span id="aim-io-check-sensor-ids" className="armsom-section-anchor" />

<span id="camera-list" className="armsom-section-anchor" />

**Kameras und Videogeräte anzeigen**

```bash
armsom-camera list
```

Ermitteln Sie anhand von Modell und Anschluss das passende Gerät `/dev/videoN` und setzen Sie es in den Befehlen unten ein.

<span id="aim-io-basic-commands-and-tools" className="armsom-section-anchor" />

<details>
<summary>Kamerawerkzeuge bei Bedarf installieren</summary>

Falls `gst-launch-1.0` fehlt, führen Sie die folgenden Befehle aus.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

Fotos und Videos lassen sich auf Desktop- und Server-Systemen aufnehmen. Die Vorschau erfordert einen Desktop. Mit `Ctrl+C` beenden. Beenden Sie vor dem Wechsel alle Aufnahmen und Vorschauen.

##### CAM0 (J13) / CAM1 (J49) {#aim-io-csi-imx219}

###### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#aim-io-imx219-camera}

[Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) · [ArmSoM Camera Module 2](/armsom-camera-module2)

Beim Verkleinern der Vorschau reduziert `bilinear2` den Treppeneffekt an feinen Linien und Schriftkanten. Verwenden Sie bei gleichzeitigen Foto- oder Videoaufnahmen für jede Kamera einen eigenen Dateinamen.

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
    videoscale method=bilinear2 n-threads=2 ! \
    video/x-raw,width=820,height=616 ! \
    videoconvert ! ximagesink sync=false
```

Zwei IMX219 nutzen ein gemeinsames Profil. Ergänzen Sie `set` und `reset` um `--all`, um beide gemeinsam umzuschalten.

<details>
<summary>Wechsel zu 1920×1080 @ 30 fps</summary>

```bash
sudo armsom-camera set --camera imx219 --size 1920x1080 --fps 30 --all
armsom-camera status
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
    videoscale method=bilinear2 n-threads=2 ! \
    video/x-raw,width=960,height=540 ! \
    videoconvert ! ximagesink sync=false
```

</details>

<details>
<summary>Wechsel zu 1640×1232 @ 30 fps</summary>

```bash
sudo armsom-camera set --camera imx219 --size 1640x1232 --fps 30 --all
armsom-camera status
```

In diesem Modus deaktiviert nur der Befehl für die Videoaufnahme die RGA-Konvertierung. Die H.264-Hardwarekodierung über MPP bleibt aktiv. Die Vorschau puffert bis zu drei Bilder.

**JPEG-Foto aufnehmen**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=1640,height=1232,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=imx219-1640x1232.jpg
```

**Etwa 10 Sekunden H.264-Video aufnehmen (MP4)**

```bash
GST_MPP_NO_RGA=1 gst-launch-1.0 -e \
    v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=1640,height=1232,framerate=30/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219-1640x1232.mp4
```

**Vorschau auf dem Desktop (Fenstergröße: 820×616)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1640,height=1232,framerate=30/1 ! \
    queue max-size-buffers=3 max-size-bytes=0 max-size-time=0 ! \
    videoscale method=bilinear2 n-threads=2 ! \
    video/x-raw,width=820,height=616 ! \
    videoconvert ! ximagesink sync=false
```

</details>

<details>
<summary>Wechsel zu 640×480 @ 30 fps</summary>

```bash
sudo armsom-camera set --camera imx219 --size 640x480 --fps 30 --all
armsom-camera status
```

**JPEG-Foto aufnehmen**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=640,height=480,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=imx219-640x480.jpg
```

**Etwa 10 Sekunden H.264-Video aufnehmen (MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=640,height=480,framerate=30/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219-640x480.mp4
```

**Vorschau auf dem Desktop (Fenstergröße: 640×480)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=640,height=480,framerate=30/1 ! \
    videoconvert ! ximagesink sync=false
```

</details>

**Standardmodus wiederherstellen**

```bash
sudo armsom-camera reset --camera imx219 --all
armsom-camera status
```

##### CAM2 (J12) / CAM3 (J24) {#aim-io-csi-ov13850-sc132gs}

###### ArmSoM Camera Module 1 (OV13850) {#aim-io-ov13850-camera}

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

Verwenden Sie bei zwei aktiven OV13850 den Standardmodus.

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

###### ArmSoM Camera Module 3 (SC132GS) {#aim-io-sc132gs}

[ArmSoM Camera Module 3](/armsom-camera-module3)

**Standard beim Start · 1080×1280 @ 60 fps**

**JPEG-Foto aufnehmen**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=120 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs.jpg
```

**Etwa 10 Sekunden H.264-Video aufnehmen (MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=600 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=sc132gs.mp4
```

**Vorschau auf dem Desktop (Fenstergröße: 810×960)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videoscale ! video/x-raw,width=810,height=960 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>Wechsel zu 1080×1280 @ 120 fps</summary>

Beenden Sie zuerst alle Aufnahmen. Das Tool startet den 3A-Dienst neu und wählt das IQ-Profil automatisch. Für 120 fps müssen Kernel und Overlay 300 und 600 MHz unterstützen.

Beide SC132GS nutzen dieselbe IQ-Datei. `--all` stellt alle SC132GS auf denselben Modus ein.

Ersetzen Sie `120` durch die gewünschte Bildrate.

```bash
sudo armsom-camera set --camera sc132gs --fps 120 --all
armsom-camera status
```

Passen Sie `framerate=60/1` im Aufnahmebefehl an die gewählte Bildrate an. Für zehn Sekunden Video setzen Sie `num-buffers` auf das Zehnfache der Bildrate.

**JPEG-Foto aufnehmen**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=240 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs-120.jpg
```

**Etwa 10 Sekunden H.264-Video aufnehmen (MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=1200 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=sc132gs-120.mp4
```

**Vorschau auf dem Desktop (Fenstergröße: 810×960)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videoscale ! video/x-raw,width=810,height=960 ! \
    videoconvert ! ximagesink sync=false
```

**Standardmodus wiederherstellen**

Bei 120 fps wechseln die schnellen CPU-Kerne automatisch in den Leistungsmodus. Wählen Sie nach der Aufnahme eine andere Bildrate oder führen Sie `reset` aus, um die vorherige Frequenzregelung wiederherzustellen.

```bash
sudo armsom-camera reset --camera sc132gs --all
```

</details>

<figure className="armsom-doc-figure">

![Vorschau der SC132GS-Kamera auf dem SiGE5-Desktop](/img/general-tutorial/armsom-sc132gs.webp)

<figcaption>armsom-sc132gs</figcaption>
</figure>

##### Vorschau von vier Kameras gleichzeitig {#aim-io-preview-four-cameras-simultaneously}

Dieses Beispiel verwendet IMX219 an J13 und J49 sowie OV13850 an J12 und J24. Aktivieren Sie diese vier Overlays und starten Sie neu.

Laden Sie die herunter [Vorschauskript mit vier Fenstern](/files/aim7-four-camera-preview.py) an die Tafel. Geben Sie in einem lokalen Desktop-Terminal dessen Verzeichnis ein und führen Sie Folgendes aus:

```bash
sudo apt-get install -y python3-gi gir1.2-gtk-3.0 gir1.2-gstreamer-1.0 gir1.2-gst-plugins-base-1.0
sudo systemctl restart rkaiq_3A.service
python3 aim7-four-camera-preview.py
```

Das Skript ordnet vier gleiche Fenster auf einem 1920×1080-Bildschirm an, mit IMX219-Kameras oben und OV13850-Kameras unten, wobei die Seitenverhältnisse erhalten bleiben. Die ISP-Ausgabe wird auf 640×480 skaliert. Die gemessenen Raten betrugen ungefähr 15 FPS für IMX219 und 25 FPS für OV13850. Drücken Sie `Ctrl+C` verlassen.

Das Skript verwendet `/dev/video53`, `/dev/video62`, `/dev/video44`, und `/dev/video71` aus dieser AIM7 Konfiguration mit vier Kameras. Identifizieren Sie auf anderen Bildern die entsprechenden ISP-Ausgabeknoten mit `armsom-camera list`, und aktualisieren Sie dann die Kameraliste am Anfang des Skripts. Dieses Beispiel wurde am AIM5 nicht verifiziert.

Screenshot vom Test (jedes Kamerabild um 180° gedreht, um seine Ausrichtung zu korrigieren, mit unveränderten Titeln; 1920×1080, verlustfrei komprimiert):

![AIM7 simultaneous four-camera preview](/img/aim/aim7-four-camera-preview.webp)

<div className="armsom-image-caption">AIM7 gleichzeitige Vorschau mit vier Kameras</div>

:::tip

Auf dem Debian 12-Desktop können Sie Kamera und Modus auch in Cheese und guvcview auswählen. Siehe [Kameraanwendungen für ArmSoM](/advanced-manual/armsom-camera).

:::

#### 10. MIPI DSI {#aim-io-10-mipi-dsi}

Beide Module verbinden Displays über den DSI-Port MIPI der Trägerplatine und verwenden dabei ihre eigenen Panel-Overlays. AIM5 verwendet `rk3576-armsom-aim5-display-800x1280-8hd-overlay.dtbo`, aktiviert in `/boot/uEnv/uEnvarmsom-aim5-io.txt`. Das folgende Beispiel verwendet AIM7 und `rk3588-armsom-aim7-display-800x1280-8hd-overlay.dtbo`; es muss mit dem tatsächlichen Panel übereinstimmen.

```bash
armsom@armsom:~$ ls /boot/dtb/overlay/rk3588-armsom-aim7-display-*.dtbo
armsom@armsom:~$ sudo nano /boot/uEnv/uEnvarmsom-aim7-io.txt
```

Aktivieren Sie die entsprechende Zeile:

```ini
dtoverlay=/dtb/overlay/rk3588-armsom-aim7-display-800x1280-8hd-overlay.dtbo
```

Speichern und neu starten, dann die Display-Verbindung und die Touch-Eingabegeräte überprüfen:

```bash
armsom@armsom:~$ ls /sys/class/drm/
armsom@armsom:~$ cat /sys/class/drm/card*-DSI-*/status
armsom@armsom:~$ cat /proc/bus/input/devices
```

Für die Touch-Eingabe sind ein passendes Bedienfeld, ein passender Controller und ein Overlay erforderlich.

#### 11. VENTILATOR {#aim-io-11-fan}

Schließen Sie einen Lüfter an den Lüfteranschluss der Trägerplatine an. Der offizielle Gerätebaum `pwm-fan` Der Fahrer passt es je nach Temperatur an. Die hwmon-Nummerierung kann sich ändern, also suchen Sie sie `pwmfan` zuerst:

```bash
armsom@armsom:~$ grep -H '^pwmfan$' /sys/class/hwmon/hwmon*/name
```

Das getestete Board verwendet `hwmon7`:

```bash
armsom@armsom:~$ cat /sys/class/hwmon/hwmon7/name
armsom@armsom:~$ cat /sys/class/hwmon/hwmon7/pwm1
```

```text
pwmfan
0
```

`pwm1` ist ein PWM-Kontrollwert von 0 bis 255, kein Drehzahlwert. Ein Wert von 0 bei niedriger Temperatur ist normal.

#### 12. 40 PIN {#aim-io-12-40-pin}

Der AIM-IO 40-Pin-Header stellt gemultiplexte GPIO-, I2C-, SPI-, UART- und PWM-Signale zur Verfügung. **Die [Pin-Tabelle](#aim-io-pin-definition) und Konflikte unten sind AIM7 Beispiele**; Verwenden Sie die AIM5-Moduldokumentation, um die GPIO-Zuordnung zu bestätigen. Die verfügbaren Funktionen hängen vom Gerätebaum und anderen angeschlossenen Peripheriegeräten ab.

| Aktivierte Funktion | Zu vermeidende physische Stiftleisten |
| --- | --- |
| I2C4 (RTC, CAM1 und einige Display-Touch-Controller) | 3, 5 |
| CAM0 I2C2 | 27, 28 |
| OV13850-Reset, PWDN und Uhren | 11, 15, 31, 33, 36 |
| SC132GS · RESET / STROBE | 11, 15, 36 |
| Die MIPI DSI-Anzeigekonfiguration oben | 7, 32 |

Ändern Sie die von einer Kamera oder RTC verwendeten Pins nicht in GPIO-Ausgänge. Überprüfen Sie vor der Verwendung den aktuellen Besitz:

```bash
armsom@armsom:~$ sudo cat /sys/kernel/debug/gpio
armsom@armsom:~$ sudo cat /sys/kernel/debug/pinctrl/pinctrl-rockchip-pinctrl/pinmux-pins
```

Siehe [GPIO Nutzung](<../Interface Usage/2_gpio.md>), [UART Nutzung](<../Interface Usage/5_uart.md>), [SPI Nutzung](<../Interface Usage/7_spi.md>), und [PWM Nutzung](<../Interface Usage/6_pwm.md>), indem Sie Signale aus der Pin-Definition Ihres Moduls auswählen. Schalten Sie das Gerät aus, bevor Sie Peripheriegeräte anschließen, und überprüfen Sie die Signalspannung anhand der Pindefinition und des Schaltplans des Trägers.


<span id="doc-section-5" className="armsom-section-anchor" />

## Produktzertifikat {#product-certificate}

### CE/FCC/RoHS {#ce--fcc--rohs}

<span id="doc-section-6" className="armsom-section-anchor" />

## Liefererklärung {#supply-statement}

Die ArmSoM-AIM7 werden mindestens bis August 2034 produziert.

## Kaufen Sie Muster {#purchase-samples}

<PurchaseLinks product="aim7" />

Bei OEM-/ODM-Anfragen wenden Sie sich an [sales@armsom.org](mailto:sales@armsom.org).

## Was sagen andere über den AIM7? {#what-do-others-say-about-the-aim7}

- [itsfoss](https://itsfoss.com/armsom-aim7-review/): ArmSoM AIM7: Ein vielversprechendes kommendes Rockchip Gerät für die KI-Entwicklung
- [taoofmac](https://taoofmac.com/space/blog/2025/03/12/2000): Das ArmSoM AI-Modul 7
- [Technisch unsicher](https://www.youtube.com/watch?v=J9VmcyJ_t4g&list=PLtGrcSFVfrfRr9KafWQoh2wvKzP9F2bYs): ArmSoM AIM7 & AIMIO (RK3588): Benchmarks & DeepSeek in Aktion
- [sbc vergleichen](https://sbc.compare/5-armsom-aim7-8gb): AIM7 Benchmark-Vergleich auf sbc.compare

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

Ohne wirksame Kühlmaßnahmen kann die Oberflächentemperatur des Hauptchips 60 Grad überschreiten. Bitte vermeiden Sie beim Umgang mit dem Gerät den direkten Kontakt mit dem SoC und den umliegenden Leistungsinduktivitäten, um Verbrennungen zu vermeiden. Stellen Sie sicher, dass die Umgebung während des Betriebs gut belüftet ist, um einen lokalen Wärmestau zu verhindern, der zu einer Überhitzung führen könnte. Stellen Sie das Gerät außerdem nicht in direktes Sonnenlicht. Es wird empfohlen, zwischen dem Beamten zu wählen [dedizierter Kühlkörper](./sige-active-cooling-kit#aim7)oder Kühlkits von Drittanbietern basierend auf spezifischen Nutzungsbedingungen, um eine optimale Kühlleistung zu gewährleisten.

:::
