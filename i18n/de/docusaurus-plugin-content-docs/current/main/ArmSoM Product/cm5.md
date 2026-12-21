---
title: "ArmSoM CM5 | RK3576 Compute-Moduldokumentation"
description: "ArmSoM CM5 ist ein RK3576-Rechenmodul für kundenspezifische eingebettete Produkte, das eine 8-Kern-CPU, bis zu 6 TOPS NPU-Leistung, Multimedia-Verarbeitung und Trägerplatinen-Designunterstützung kombiniert."
keywords: [ArmSoM CM5, RK3576 compute module, system on module, embedded AI, custom carrier board]
sidebar_label: "CM5"
sidebar_position: 5
slug: /armsom-cm5
image: /img/cm/cm5.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-armsom-cm5" className="armsom-section-anchor" />

<ProductIntro model="cm5" title="Produkteinführung: ArmSoM-CM5" />

Lernen Sie das ArmSoM-CM5 in 5 Minuten kennen.

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## CM5 Übersicht {#overview}

Das ArmSoM-CM5 ist ein Rechenmodul, das auf der Rockchip RK3576 8nm-Hochleistungs-AIOT-Plattform der zweiten Generation basiert. Es integriert einen Quad-Core-Cortex-A72 @ 2.2GHz und einen Quad-Core-Cortex-A53 @ 1.8GHz sowie einen dedizierten NEON-Coprozessor, eine 6 TOPS NPU und unterstützt bis zu 16GB großen Speicher. Es unterstützt 4K-Videokodierung und -Dekodierung, verfügt über zahlreiche Schnittstellen und unterstützt verschiedene Betriebssysteme.

![ArmSoM-CM5](/img/cm/cm5.png)

<div className="armsom-image-caption">ArmSoM-CM5</div>


:::tip
 Rockchip RK3576
- [ArmSoM-Sige5](./armsom-sige5) Einplatinencomputer;
- [ArmSoM-CM5](./armsom-cm5) RK3576 CM5 Rechenmodul, [ArmSoM-CM5-IO](#cm5-io) CM5 Begleit-IO-Board;

Durch die Nutzung eines robusten Ökosystems und einer Vielzahl von Erweiterungszubehör erleichtert ArmSoM Benutzern den einfachen Übergang vom Konzept zum Prototypen zur Massenproduktion und macht es zu einer idealen kreativen Plattform für Macher, Träumer und Bastler.

:::

:::tip

Es gibt ein Problem mit Pin 21 auf ArmSoM-CM5 v1.2, das nicht richtig funktioniert, aber es wurde in v1.3 behoben. Die derzeit im Angebot befindlichen und künftig erhältlichen Boards sind alle v1.3 oder höher, sodass Sie sie bedenkenlos kaufen und verwenden können. Wir werden später auch die Version CM5 v2.0 (Version LPDDR4X) herausbringen, um unterschiedlichen Speicherpreisen gerecht zu werden.

:::

### Wichtige Spezifikationen {#key-specifications}

- **SoC:** Rockchip RK3576
- **CPU:** Integriert Quad-Core Cortex-A72 @ 2.2GHz, Quad-Core Cortex-A53 @ 1.8GHz und einen dedizierten NEON-Coprozessor.
- **GPU:** ARM Mali G52 MC3 GPU.
- **NPU:** Bis zu 6 TOPS (INT8) Rechenleistung, unterstützt INT4/INT8/INT16-Berechnungen mit gemischter Präzision.
- **VPU/Video-Codec:**
  - **Dekodierung:** Unterstützt H.264, H.265, VP9, AV1 und AVS2 bis 8K@30fps oder 4K@120fps sowie hochwertige JPEG-Dekodierung bis 4K@60fps.
  - **Kodierung:** Unterstützt H.264 und H.265, JPEG bis 4K@60fps.
- **RAM:** 2/4/8/16GB 32bit LPDDR5 (V1.3) / LPDDR4X (V2.0), wobei RK3576 bis zu unterstützt 16GB.
- **Blitz:** 32/64/128GB eMMC.
- **WIFI/BT**: Integriertes IEEE 802.11a/b/g/n/ac/ax WIFI6 und BT5.3 [syn43752](https://www.synaptics.com/products/wireless/syn43752-wi-fi-bluetooth-combo)
- **Moduleingangsspannung**: 4.0V empfohlen; 5.5V dürfen nicht überschritten werden. Spitzeneingangsstrom: 3A.
- **Betriebstemperatur:** 0℃ ~ 80℃
- **Gewicht:** 12g
- **Abmessungen:**
    - CM5: 55 x 40 mm x 4.9mm
    - CM5-IO: 100 x 80 x 29 mm (3.94 x 3.15 x 1.14 Zoll)

### Stromversorgung des Moduls {#module-power-supply}

| Parameter | Empfehlung |
| --- | --- |
| Empfohlene Versorgungsspannung | 4.0V DC |
| Obergrenze der Eingangsspannung | 5.5V; nicht zu überschreitende Obergrenze, keine empfohlene Betriebsspannung |
| Spitzeneingangsstrom | 3A am Moduleingang, ohne Trägerplatine und Peripherie |

**Kann das Modul direkt mit 5V versorgt werden?**

Legen Sie die Versorgung auf geregelte 4.0V aus, statt standardmäßig 5V zu verwenden. Der PMIC-Eingang darf 5.5V nicht überschreiten. DC-DC-Regelabweichungen, Einschaltüberschwingen und Lastwechsel können diese Grenze überschreiten und den PMIC beschädigen. Planen Sie Spannungsreserve ein; die Nennspannung allein reicht zur Beurteilung nicht aus.

Die Versorgung muss den Spitzenstrom von 3A des Moduls liefern können. Trägerplatine, Peripherie und Lastwechsel erfordern zusätzliche Reserve. Prüfen Sie Spannung, Restwelligkeit und Überschwingen am Moduleingang. Diese Angaben gelten nur für das Modul. Für DC-Buchsen, USB und Peripherie gelten die jeweiligen Spezifikationen. Eine Träger-Eingangsspannung wie 12V darf nicht direkt an die Versorgungspins des Moduls angeschlossen werden.

Die CPU-Stresstestwerte gelten für die jeweiligen Messbedingungen und sind keine Spitzenwerte für alle Lastfälle. Die Modulversorgung muss weiterhin 3A Spitzenstrom unterstützen.


<span id="doc-section-2" className="armsom-section-anchor" />

## Erste Schritte {#getting-started}

<a href="#cm5-io-getting-started" class="card-link">
    <div class="card">
        <div class="icon">
            <i>✈️</i>
        </div>
        <div class="content">
            <h2>CM5 Benutzerhandbuch</h2>
            <p>So beginnen Sie mit der Nutzung Ihres CM5-Moduls</p>
        </div>
    </div>
</a>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## CM5 Hardware {#hardware}

### Hardware-Schnittstelle {#hardware-interface}

![ArmSoM-CM5-front & back](/img/cm/armsom-cm5-front&back1.jpg)

<div className="armsom-image-caption">ArmSoM-CM5-vorne &amp; hinten</div>

![ArmSoM-CM5-rpi-cm4-io](/img/cm/cm5-rpi-cm4-io.png)

<div className="armsom-image-caption">ArmSoM-CM5-rpi-cm4-io</div>


:::tip
- Konzipiert als Board-to-Board-Steckverbinder.
- Aufgrund der PIN-Beschränkungen des RK3576-Chips unterstützt dieser nur 1 HDMI und 1 DSI, während der Raspberry Pi CM4 bis zu 2 HDMI und 2 DSI unterstützt.
- ArmSoM-CM5 verfügt im Vergleich zum Raspberry Pi über einen zusätzlichen PCIe und USB3 CM4.

Sie können das Raspberry Pi CM4 Baseboard verwenden.

:::

### ArmSoM CM5 vs. Raspberry Pi CM4 {#armsom-cm5-vs-raspberry-pi-cm4}

Nachfolgend finden Sie eine Vergleichstabelle zwischen ArmSoM CM5 und Raspberry Pi CM4:

| Spezifikation           | ArmSoM CM5                        | Raspberry Pi CM4               |
|-------------------------|----------------------------------|--------------------------------|
| **Prozessor**           | **RK3576 SoC**                    | Broadcom BCM2711               |
| **CPU-Architektur**    | **Quad-Core-ARM-Cortex-A72 und Quad-Core-Cortex-A53** | Quad-Core ARM Cortex-A72      |
| **GPU**                 | **ARM Mali G52 MC3 GPU**          | VideoCore VI                   |
| **Erinnerung**              | **Bis 16GB LPDDR5 (V1.3) / LPDDR4X (V2.0)**             | 1GB, 2GB, 4GB, 8GB LPDDR4      |
| **Lagerung**             | eMMC Speicher (optionale Kapazitäten) | Kein integrierter Speicher, unterstützt microSD-Karten |
| **Ausgabe anzeigen**      | 1x HDMI 2.1, 1x DP               | 2x HDMI 2.0                    |
| **Videoauflösung**    | **Unterstützt 4K@120fps**            | Unterstützt 4K@30fps              |
| **Netzwerkschnittstelle**   | Onboard-Gigabit-PHY mit freiliegenden MDI-Signalen | 1x Gigabit-Ethernet-Port       |
| **USB Ports**           | USB/DP + USB/PCIe/SATA Multiplexing; siehe Schnittstellenhinweise   | 1x USB 2.0                  |
| **GPIO**                | GPIO durch Anschlüsse freigelegt; CM5-IO stellt den 40-Pin-Header bereit | 40-PIN GPIO                    |
| **Erweiterbarkeit**       | PCIe0/SATA0 + PCIe1/SATA1/USB3     | 1x PCIe 2.0                    |
| **Kameraschnittstelle**    | 1x 4-Lane MIPI CSI, 1x 2-Lane MIPI CSI | 1x 4-Lane MIPI CSI, 1x 2-Lane MIPI CSI |
| **Anzeigeschnittstelle**   | 1x 4-Lane MIPI DSI                | 2x 4-Lane MIPI DSI             |
| **Leistungsaufnahme**         | 4.0V empfohlen; 5.5V dürfen nicht überschritten werden | 5V                             |
| **Abmessungen**          | 55mm x 40mm                       | 55mm x 40mm                    |
| **Betriebssystemunterstützung** | Debian, Android, Ubuntu usw. | Raspberry Pi OS, Ubuntu, andere|
| **Primäre Anwendungsfälle**   | KI-Entwicklung, eingebettete Systeme, industrielle Steuerung, DIY-Projekte, Bildung, IoT | DIY-Projekte, Bildung, IoT usw. |

### CM5 Blockdiagramm {#cm5-block-diagram}

![ArmSoM-CM5-product](/img/cm/cm5-product.png)

<div className="armsom-image-caption">ArmSoM-CM5-Produkt</div>


### Hardware-Spezifikation {#hardware-spec}

<table>
    <thead>
        <tr>
            <th>Kategorie</th>
            <th>Funktion</th>
      </tr>
    </thead>
    <tbody align="left">
    <tr>
            <th>SoC</th>
            <th><li>Rockchip RK3576</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3576 Quad-Core Cortex-A72@2.2GHz und Quad-Core Cortex-A53@1.8GHz, 8nm-Prozess</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>ARM Mali G52 MC3 GPU</li><li>Vollständig kompatibel mit OpenGL ES 1.1, 2.0 und 3.2, OpenCL bis 2.0 und Vulkan 1.1. Die spezielle 2D-Hardware-Engine mit MMU maximiert die Anzeigeleistung und sorgt für einen sehr reibungslosen Betrieb.</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS@INT8</li><li>Unterstützt die gemischte Genauigkeit INT4, INT8, INT16, FP16, BF16 und TF32</li><li>Unterstützt Deep-Learning-Frameworks: TensorFlow, Caffe, TFLite, PyTorch, ONNX, Android NN usw.</li></th>
        </tr>
         <tr>
            <th>VPU/Codec</th>
            <th><li>Hardware-Dekodierung: Unterstützt H.264, H.265, VP9, AV1 und AVS2 bis 8K@30fps oder 4K@120fps sowie hochwertige JPEG-Dekodierung bis 4K@60fps.</li><li>Hardware-Kodierung: Unterstützt H.264 und H.265, JPEG bis 4K@60fps.</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>ISP, 16MP</li></th>
        </tr>
        <tr >
            <th>RAM</th>
            <th><li>2GB/4GB/8GB/16GB (bis 16GB) 32-bit LPDDR5 (V1.3) / LPDDR4X (V2.0)</li></th>
        </tr>
        <tr >
            <th>Blitz</th>
            <th><li>32/64/128GB eMMC</li><li>MicroSD-Erweiterung über einen Carrier-Board-Kartensteckplatz</li><li>PCIe 2.1 ×1 NVMe SSD über den M.2 M-Key-Sockel auf CM5-IO</li></th>
        </tr>
        <tr>
            <th>Anzeige</th>
            <th><li>1x HDMI OUT 2.1, unterstützt 4K@120fps</li><li>1x MIPI DSI-Auflösung bis 2560×1600@60Hz</li><li>1x DP 1.4 Auflösung bis 4K@120fps</li></th>
        </tr>
        <tr>
            <th>Kamera</th>
            <th><li>1x 4Lanes MIPI CSI, bis zu 2.5Gbps pro Lane</li><li>1x 2Lanes MIPI CSI, bis zu 2.5Gbps pro Lane</li></th>
        </tr>
        <tr>
            <th>Netzwerk</th>
            <th>
              <li>Onboard-Gigabit-Ethernet-PHY (RTL8211F-Familie), mit MDI-Differenzsignalen, die über den Board-to-Board-Anschluss verfügbar sind; Die RJ45-Buchse befindet sich am Träger</li>
               <li>Integriertes IEEE 802.11a/b/g/n/ac/ax WIFI6 und BT5.3 <a href="https://www.synaptics.com/products/wireless/syn43752-wi-fi-bluetooth-combo">syn43752</a></li>
            </th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>2 gemultiplexte PCIe 2.1 ×1 Schnittstellen (bis zu 5GT/s); siehe die Schnittstellenhinweise unten</li></th>
        </tr>
         <tr>
            <th>USB</th>
            <th><li>1 USB 3.2 Gen1 / DP-Schnittstellengruppe (Typ-C-Alt-Modus)</li><li>1 zusätzliche USB 3.2 Gen1-Schnittstelle gemultiplext mit PCIe1 / SATA1; Beide Gruppen verfügen über Begleitsignale USB 2.0, vorbehaltlich Multiplexbeschränkungen</li></th>
        </tr>
        <tr>
            <th>Audio</th>
            <th><li>SPDIF_Tx x1</li><li>Analoges Links-/Rechts-Audio, bereitgestellt vom ES8388-Codec auf CM5-IO</li><li>I2S x1</li></th>
        </tr>
         <tr>
            <th rowspan="3">Andere</th>
            <th ><li>UART DEBUG x1</li><li>Lüfter x1</li><li>RTC x1</li></th>
        </tr>
    </tbody>
</table>

### Modulschnittstellen und Multiplexing {#module-interfaces}

Basierend auf den Schaltplänen CM5 V1.3 und CM5-IO V1.1 und dem RK3576 Datenblatt V1.0 (Seiten 16–20). Chip-Limits bedeuten nicht, dass alle Schnittstellen gleichzeitig verfügbar sind. Der tatsächliche Betrieb hängt von der Trägerverkabelung und der Softwarekonfiguration ab.

| Schnittstellengruppe | Verfügbare Funktionen | Einschränkungen |
| --- | --- | --- |
| USBDP | USB 3.2 Gen1 (5Gbps) / DP 1.4, mit Typ-C-Alt-Modus | DP bis 4K@120Hz; USB und DP teilen sich Hochgeschwindigkeitsspuren und erfordern eine passende Spurkonfiguration |
| Combo PHY0 | PCIe 2.1 ×1 / SATA 3.1 | Wählen Sie eine aus; PCIe bis 5GT/s, SATA bis 6GT/s |
| Kombi-PHY1 | PCIe 2.1 ×1 / SATA 3.1 / USB 3.2 Gen1 | Wählen Sie eine aus; Durch die Auswahl von PCIe1 oder SATA1 werden sowohl USB3 OTG1 als auch das dazugehörige USB2 OTG1 deaktiviert |
| HDMI | HDMI 2.1, bis 4K@120Hz | CM5-IO stellt einen HDMI-Socket zur Verfügung; HDMI/eDP-Multiplexing auf Chipebene allein schafft keine Carrier-Unterstützung für eDP |
| MIPI DSI | 1×4-Lane D-PHY, bis zu 2560×1600@60Hz | Erfordert kompatibles Panel-Timing, Treiber und Verkabelung |
| MIPI CSI | 1×4-Lane + 1×2-Lane | Wie auf CM5-IO geroutet |

CM5-IO verwendet PCIe0 für M.2 und den USB-Modus der anderen Combo-Schnittstelle für seinen USB-Hub. Die microSD-, M.2-, 40-Pin-, Lüfter- und Kopfhöreranschlüsse befinden sich auf dem Träger; Das Modul stellt die entsprechenden Signale bereit. USB 3.2 Gen1 wird häufig auch USB 3.0 (5Gbps) genannt.

### RK3576 Blockdiagramm {#rk3576-block-diagram}
<details>
    <summary>
        RK3576 Blockdiagramm
    </summary>
    <img
  src="/img/sige/rk3576.png"
  alt="rk3576 block diagram"
  className="session-details-live-video"/>
</details>

### Hardware-Pin-Definitionen {#hardware-pin-definitions}

![ArmSoM-cm5-pinlist](/img/cm/cm5-pinlist.png)

<div className="armsom-image-caption">ArmSoM-cm5-Pinlist</div>


### Elektrische Eigenschaften {#electrical-characteristics}
Hier ist eine Tabelle, die den aktuellen Verbrauch von ArmSoM-CM5 und ArmSoM-CM5-IO in verschiedenen Staaten zeigt:

| Nein. | Produkt | SoC | DC-Eingangsspannung | Standby-Strom (OS-Schnittstelle) | Abgeschalteter Strom | Maximaler Strom (CPU-Stresstest) |
| --- | --- | --- | --- | --- | --- | --- |
| 3 | CM5 | RK3576 | 4.0 V | 350 mA | 0.1 mA | 1040 mA |
| 4 | CM5-IO | RK3576 | 12.0 V | 480 mA | 27 mA | 735 mA |

Die empfohlene Eingangsspannung des CM5-Moduls beträgt 4.0V und darf 5.5V nicht überschreiten. Die Tabelle behält die ursprünglichen Stromverbrauchsmessungen bei. Der Eintrag CM5-IO 12.0V bezieht sich auf den Carrier-Board-Eingang, nicht auf die Modulversorgung; Befolgen Sie die nachstehenden separaten CM5-IO-Stromanforderungen.


## CM5-IO Produkteinführung {#cm5-io}

Das CM5-IO ist das IO-Board für das ArmSoM CM5 mit den Abmessungen 100x80x29 mm. Es handelt sich um einen Miniatur-KI-Computer, der speziell für Macher, Lernende und Entwickler entwickelt wurde und die schnelle Anwendung der KI-Technologie auf verschiedene intelligente Geräte ermöglicht.

<span id="cm5-io-doc-section-1" className="armsom-section-anchor" />

## CM5-IO-Hardwareinformationen {#cm5-io-hardware-information}

### Hardware-Spezifikationen {#cm5-io-hardware-specifications}

Das CM5-IO-Board ist ein Erweiterungsboard, das speziell für das CM5-Rechnermodul entwickelt wurde und die Entwicklung von Systemen und eingebetteten Boards unterstützen soll.

- 1x HDMI Ausgang, 1x Typec(DP) Ausgang
- 4x USB 3.0 Typ-A, erweitert um einen RTS5411S-Hub, der sich einen USB 3.0 Upstream-Link teilt
- Gigabit-Ethernet RJ45 mit PoE-Anschlüssen an J5; Für die PoE-Stromversorgung ist ein kompatibles PoE-Stromversorgungsmodul erforderlich
- Firmware-Flashing und Gerätemodus über USB Typ-C
- GPIO: 40-PIN-Header
- Stromanschluss: DC-Hohlbuchse für 12V-Stromeingang, Außendurchmesser 5.5mm, Innendurchmesser 2.0mm, Mitte positiv, außen negativ
- Erweiterung: M.2 (M-Taste, unterstützt PCIe), microSD
- MIPI DSI: 1x 4-Lane MIPI DSI, Chipfähigkeit bis zu 2560×1600@60Hz, vorbehaltlich der Panel- und Softwareunterstützung
- MIPI CSI0: 1x 4-Lane MIPI CSI, jede Lane bis 2.5Gbps
- MIPI CSI1: 1x 2-Lane MIPI CSI, jede Lane bis 2.5Gbps
- Andere: HPOUT, FAN, VRTC
- Spannungsbereich: 5V-23V
- Abmessungen: 100 x 80 x 29 mm (3.94 x 3.15 x 1.14 Zoll)
- Gewicht: 65.2g

### Hardware-Schnittstellen {#cm5-io-hardware-interfaces}

![ArmSoM-cm5-io](/img/cm/cm5-io-layout.png)

<div className="armsom-image-caption">ArmSoM-cm5-io</div>


:::tip

Die cm5-io-Karte verwendet ein 12V Gleichstromnetzteil.

:::

### Pin-Definition {#cm5-io-pin-definition}

<details>
    <summary>
        40-PIN-Header
    </summary>
<div className='gpio_style'>

| GPIO Nummer |  Funktion |   Pin    |  Pin     |  Funktion  | GPIO Nummer |
 :-----------: | :-------------: | :--------: | :--------: | :--------: | :------------: | 
| |   +3.3V   | <div className='red'>1</div>  |  <div className='red'>2</div>   |   +5.0V  |      |  
|140| CAN1_RX_M2 / I2C3_SDA_M0 / UART2_RX_M1 / GPIO4_B4_d   | <div className='green'>3</div>  |  <div className='red'>4</div>   |   +5.0V    |      |
|141| CAN1_TX_M2 / I2C3_SCL_M0 / UART2_TX_M1 / GPIO4_B5_d   |  <div className='green'>5</div>  | <div className='black'>6</div>  |GND | -           |
|20| PWM0_CH0_M0 / GPIO0_C4_d  |  <div className='green'>7</div>  | <div className='green'>8</div>  |  <div className='orange-txt'>UART0_TX_M0</div> / GPIO0_D4_u |28|
|  - |   GND    |  <div className='black'>9</div>  | <div className='green'>10</div> |  <div className='orange-txt'>UART0_RX_M0</div> / GPIO0_D5_u |     29      |
| - |  -   | <div className='green'>11</div>  | <div className='green'>12</div> | -    |     -     |
|-|- | <div className='green'>13</div>  | <div className='black'>14</div> |    GND     |             |
| - | - | <div className='green'>15</div>  | <div className='green'>16</div> | GPIO2_D1_d /  UART4_RX_M0 / I2C6_SDA_M2 / PWM2_CH1_M2  | 89 |
|  |  +3.3V | <div className='red'>17</div> | <div className='green'>18</div> |   GPIO2_D0_d / UART4_TX_M0 / I2C6_SCL_M2 / PWM2_CH0_M2  |88|
| 97 |  I2C7_SDA_M1 / SPI3_MOSI_M0 / UART3_RX_M0 / GPIO3_A1_d | <div className='green'>19</div>  | <div className='black'>20</div> |    GND     |  - |
| 98 |  CAN1_TX_M3 / SPI3_MISO_M0 / SPDIF_RX1_M1 / UART3_CTSN_M0 / GPIO3_A2_d  | <div className='green'>21</div>  | <div className='green'>22</div> | SARADC_VIN4 |  - |
| 96 |  I2C7_SCL_M1 / SPI3_CLK_M0 / UART3_TX_M0 / GPIO3_A0_d  | <div className='green'>23</div>  | <div className='green'>24</div> | GPIO3_A3_d / CAN1_RX_M3 / SPI3_CSN0_M0  / UART3_RTSN_M0 / SPDIF_TX1_M1 | 99|
|- |  GND | <div className='black'>25</div>  | <div className='green'>26</div> | - | - |
|  111 |  I2C4_SDA_M3 / UART2_RX_M2 / GPIO3_B7_d |  <div className='green'>27</div>  | <div className='green'>28</div> | GPIO2_D6_d / PWM2_CH6_M2 / SAI3_MCLK_M2  | 94 |
|112| I2C4_SCL_M3 / UART2_TX_M2 / GPIO3_C0_d  | <div className='green'>29</div>  | <div className='black'>30</div> |    GND     |      -     |
|126|   SPI3_MOSI_M1 / PWM2_CH6_M3 / GPIO3_D6_d| <div className='green'>31</div>  | <div className='green'>32</div> | -  | -  |
| -  | - | <div className='green'>33</div>  | <div className='black'>34</div> |    GND     |  -    |
| -  | -   | <div className='green'>35</div>  | <div className='green'>36</div> |  - |   - |
| - | - | <div className='green'>37</div> | <div className='green'>38</div> |  -    |   -   |
| -|  GND | <div className='black'>39</div>  | <div className='green'>40</div> | -   |     -     |

</div>
</details>

:::note
 Gemeinsamer 40-Pin und Lüftersignal
Pin 28 Shares `PWM2_CH6_M2 / SAI3_MCLK_M2` mit Lüftersteuerung; Diese können nicht gleichzeitig als zwei unabhängige Funktionen konfiguriert werden. A `-` in der Tabelle gibt eine Funktion an, die auf diesem Träger nicht verfügbar ist und nicht als verfügbare GPIO behandelt werden darf. Pin 22 ist ein ADC-Eingang, kein universeller digitaler GPIO.

:::


<details>
    <summary>
        FAN
    </summary>
0.8mm-Anschluss (CN32)

|Pin |Aufgabe |   Beschreibung |
 :--------: | :---------: | :--------: | 
|1    | VCC_5V0 | 5V Leistungsabgabe |
|2    | GND | GND |
|3    | Geschalteter Lüfterrücklauf | Verbunden mit dem Q45-Kollektor und gesteuert durch Q45/Q46; kein direkter Logikpegel-Ausgang PWM |
</details>

<details>
    <summary>
        HPOUT
    </summary>
0.8mm-Anschluss (CN3)

|Pin        | Aufgabe  | Beschreibung|
 :--------: | :---------: | :--------: | 
|1          | AOR         | rechten Kanal      |
|2          | AOL         | linken Kanal      |
|3          | GND         | GND          |
</details>

<details>
    <summary>
        VRTC
    </summary>

0.8mm-Anschluss (J27)

|Pin        | Aufgabe  | Beschreibung|
 :--------: | :---------: | :--------: | 
|1          | +         | Pluspol      |
|2          | -         | Negativer Pol    |
</details>

<details>
    <summary>
        PoE-Eingang (J5)
    </summary>

| Pin  | Aufgabe | Beschreibung |
| :--: | :--------: | :---------: |
|  1   |    VC1     |     TX1     |
|  2   |    VC2     |     RX1     |
|  3   |    VC3     |     TX2     |
|  4   |    VC4     |     RX2     |

</details>


<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Ressourcen {#resources}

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
            <h2>CM5 Kernel</h2>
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
            <h2>CM5 uboot</h2>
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

### Offizielles Bild {#official-image}

ArmSoM stellt die folgenden offiziellen Systemabbilder bereit. Wählen Sie den passenden Produktordner und die passende Image-Version im freigegebenen Laufwerk aus. [So flashen Sie ein Bild](/getting-start/flash-img)📤

#### Herunterladen {#download}

Die folgenden Systeme wurden von ArmSoM-Beamten getestet und verifiziert:

Adresse der Netzwerkfestplatte: 
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Google Drive-Link</span>
</a>

| Logo  | Beschreibung  | Herunterladen|
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 für CM5:** <br/>Debian 12 (Bookworm) System-Images. Öffnen Sie den entsprechenden Produktordner im freigegebenen Laufwerk. Verfügbare Versionen und Desktop-Varianten werden dort aufgelistet. | [Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **Android14 für CM5:** <br/>Machen Sie Ihr Gerät mit dem neuesten Betriebssystem-Upgrade persönlicher, geschützter und zugänglicher. Verbesserte Fotoqualität, neue Themen und KI-generierte Hintergrundbilder. Datenschutzaktualisierungen für Ihre Gesundheit, Sicherheit und Daten. Und erweiterte Barrierefreiheitsfunktionen. |[Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS für CM5:** <br/>Ubuntu 22.04 LTS-System-Images (Jammy Jellyfish). Wählen Sie das passende Bild im Produktordner im freigegebenen Laufwerk aus. | [Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Drittsystem   {#third-party-system}

| Logo  | Beschreibung  | Herunterladen|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian für CM5 :** <br/>  Armbian ist ein Computing-Build-Framework, das es Benutzern ermöglicht, gebrauchsfertige Images mit funktionierenden Kerneln in variablen User-Space-Konfigurationen für verschiedene Einplatinencomputer zu erstellen. Es stellt verschiedene vorgefertigte Images für einige unterstützte Boards bereit. Diese sind normalerweise mit dem Geschmack Debian oder Ubuntu aromatisiert. |**CM5-IO**:[Armbian-Bild](https://armbian.com/boards/armsom-cm5-io)   <br/>  **CM5-RPI-CM4-IO**:[Armbian-Bild](https://armbian.com/boards/armsom-cm5-rpi-cm4-io)   |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **Ubuntu-Rockchip für CM5:** <br/> Ziel dieses Projekts ist es, ein standardmäßiges Ubuntu-Erlebnis für Rockchip RK3588-Geräte bereitzustellen. Beginnen Sie noch heute mit einem Ubuntu Server- oder Desktop-Image für eine vertraute Umgebung. | [Ubuntu-Rockchip-Bild](https://github.com/Joshua-Riek/ubuntu-rockchip/releases)      |
| ![Maskrom Studio](/img/maskrom-studio-logo.png) | **Windows on Arm für CM5-IO (Community-UEFI)** <br/> Windows 11 23H2 startet von der eMMC mit [edk2-rk3576](https://github.com/gahingwoo/edk2-rk3576) ab 0.6.2. Verwenden Sie [woa-rk3576](https://github.com/gahingwoo/woa-rk3576) ab 0.6.3 (WinPE) oder Maskrom Studio ab 0.2.6. 32, 64 und 128 GB werden akzeptiert. Die Installation wurde auf einem CM5-IO mit 32 GB erprobt. Die Konfigurationen mit 64 und 128 GB wurden nur in der CI geprüft. Community-Projekt ohne Support durch ArmSoM. [Installationsanleitung und Hardwareunterstützung](../Getting%20Started/16.windows-on-arm-cm5-io.md) | **CM5-IO** <br/> [UEFI-Firmware](https://github.com/gahingwoo/edk2-rk3576/releases/latest) <br/> [Windows-Treiber](https://github.com/gahingwoo/woa-rk3576/releases/latest) <br/> [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases/latest) |

### Hardware-Ressourcen  {#hardware-resources}

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>CM5 Hardware-Ressourcen</span>
</a>
<br/>

[ArmSoM-CM5 Pin-Tabelle](https://docs.google.com/spreadsheets/d/1TFBTV2u73eYIFKA2MqlkeFjA-SvN_Uhu/edit?usp=drive_link&ouid=116290908759287485424&rtpof=true&sd=true) - Pin-Tabelle

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📦</i>
            </div>
            <div class="content">
                <h2>CM5</h2>
                <p>SCH,2D</p>
            </div>
        </div>
    </a>
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📗</i>
            </div>
            <div class="content">
                <h2>CM5-IO</h2>
                <p>SCH,PCB,2D,SMD</p>
            </div>
        </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Datenblatt</h2>
            <p>IC, Steckerdatenblatt</p>
        </div>
    </div>
</a>
</div>

<span id="cm5-io-doc-section-2" className="armsom-section-anchor" />

### CM5-IO-Ressourcen {#cm5-io-resources}

#### SDK-Quellcode {#cm5-io-sdk-source-code}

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

<a href="https://github.com/ArmSoM/rk3576-andriod-sdk" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Android14 SDK</h2>
            <p>Verbesserte Rockchip Android</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/rockchip-kernel" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📗</i>
        </div>
        <div class="content">
            <h2>CM5 Kernel</h2>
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
            <h2>CM5 uboot</h2>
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

#### Offizielle Bilder {#cm5-io-official-images}

ArmSoM stellt die folgenden offiziellen Systemabbilder bereit. Wählen Sie den passenden Produktordner und die passende Image-Version im freigegebenen Laufwerk aus. [So flashen Sie ein Bild](/getting-start/flash-img)📤

##### Herunterladen {#cm5-io-download}

Die folgenden Systeme wurden von ArmSoM-Beamten getestet und verifiziert:

Adresse der Netzwerkfestplatte: 
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Google Drive-Link</span>
</a>

| Logo | Beschreibung | Herunterladen |
|:----:|:-----------:|:--------:|
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 für CM5-IO:** <br/>Debian 12 (Bookworm) System-Images. Öffnen Sie den entsprechenden Produktordner im freigegebenen Laufwerk. Verfügbare Versionen und Desktop-Varianten werden dort aufgelistet. | [Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS für CM5-IO:** <br/>Ubuntu 22.04 LTS-System-Images (Jammy Jellyfish). Wählen Sie das passende Bild im Produktordner im freigegebenen Laufwerk aus. | [Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Android](/img/sige/android.png) | **Android 14 für CM5:** <br/> Das neueste Betriebssystem-Upgrade macht Ihr Gerät personalisierter, sicherer und zugänglicher. Es bietet eine verbesserte Fotoqualität, neue Themen und KI-generierte Hintergrundbilder. Datenschutzaktualisierungen schützen Ihre Gesundheit, Sicherheit und Daten und erweitern gleichzeitig die Barrierefreiheitsfunktionen. | [Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

#### Bilder von Drittanbietern {#cm5-io-third-party-images}

| Logo | Beschreibung | Herunterladen |
|:----:|:-----------:|:--------:|
| ![armbian-logo](/img/armbian-logo.png) | **Armbian für CM5:** <br/> Armbian ist ein Build-Framework, das es Benutzern ermöglicht, gebrauchsfertige Images mit einem funktionierenden Kernel basierend auf verschiedenen User-Space-Konfigurationen für Einplatinencomputer zu erstellen. Es bietet eine Vielzahl vorgefertigter Images für einige unterstützte SBCs, typischerweise basierend auf Debian oder Ubuntu. | [Armbian Bild](https://armbian.com/boards/armsom-cm5-io) |
| ![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4) | **Ubuntu-Rockchip für CM5:** <br/> Ziel dieses Projekts ist es, das standardmäßige Ubuntu-Erlebnis für Rockchip RK3588-Geräte bereitzustellen. Legen Sie gleich los, indem Sie das passende Ubuntu Server- oder Desktop-Image auswählen und genießen Sie eine vertraute Umgebung. | [Ubuntu-Rockchip Bild](https://github.com/Joshua-Riek/ubuntu-rockchip/releases) |
| ![Maskrom Studio](/img/maskrom-studio-logo.png) | **Windows on Arm für CM5-IO (Community-UEFI)** <br/> Windows 11 23H2 startet von der eMMC mit [edk2-rk3576](https://github.com/gahingwoo/edk2-rk3576) ab 0.6.2. Verwenden Sie [woa-rk3576](https://github.com/gahingwoo/woa-rk3576) ab 0.6.3 (WinPE) oder Maskrom Studio ab 0.2.6. 32, 64 und 128 GB werden akzeptiert. Die Installation wurde auf einem CM5-IO mit 32 GB erprobt. Die Konfigurationen mit 64 und 128 GB wurden nur in der CI geprüft. Community-Projekt ohne Support durch ArmSoM. [Installationsanleitung und Hardwareunterstützung](../Getting%20Started/16.windows-on-arm-cm5-io.md) | [UEFI-Firmware](https://github.com/gahingwoo/edk2-rk3576/releases/latest) <br/> [Windows-Treiber](https://github.com/gahingwoo/woa-rk3576/releases/latest) <br/> [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases/latest) |

#### Hardware-Ressourcen {#cm5-io-hardware-resources}

Holen Sie sich Schaltpläne, PCB, DXF und andere Hardwaredokumentation für das cm5-io-Entwicklungskit, um schnell mit der Entwicklung zu beginnen.


<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>CM5 Hardware-Ressourcen</span>
</a>
<br/>

[ArmSoM-CM5 Pin-Tabelle](https://docs.google.com/spreadsheets/d/1TFBTV2u73eYIFKA2MqlkeFjA-SvN_Uhu/edit?usp=drive_link&ouid=116290908759287485424&rtpof=true&sd=true) - Pin-Tabelle

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📦</i>
            </div>
            <div class="content">
                <h2>CM5</h2>
                <p>SCH,2D</p>
            </div>
        </div>
    </a>
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📗</i>
            </div>
            <div class="content">
                <h2>CM5-IO</h2>
                <p>SCH,PCB,2D,SMD</p>
            </div>
        </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Datenblatt</h2>
            <p>IC, Steckerdatenblatt</p>
        </div>
    </div>
</a>
</div>


<span id="product-manual" className="armsom-section-anchor" />

## CM5 Benutzerhandbuch {#cm5-manual}

<span id="cm5-io-doc-section-3" className="armsom-section-anchor" />

### Erste Schritte {#cm5-io-getting-started}

:::tip

Im folgenden Text bezieht sich „CM5 Kit“ auf CM5 + CM5-IO.

:::

#### Werkzeugvorbereitung {#cm5-io-tools-preparation}

Für das Kit benötigen Sie ein Netzteil. Wählen Sie zum Starten entweder den integrierten eMMC-Speicher oder eine microSD-Karte. Das weitere Zubehör richtet sich nach dem Einsatz.

| Einsatz | Benötigte Ausstattung |
| --- | --- |
| Stromversorgung | CM5 + CM5-IO V1.1 und ein Netzteil (12 V DC) mit Hohlstecker mit 5,5 mm Außendurchmesser, passend zum 2,0-mm-Mittelstift der Buchse. |
| Integrierten eMMC-Speicher beschreiben | Verbinden Sie den USB-C-Anschluss von CM5-IO über ein USB-C-Datenkabel mit einem Computer. Lassen Sie die Stromversorgung während des Schreibens angeschlossen. |
| Von microSD starten | Eine microSD-Karte (TF) mit mindestens 8 GB und Class 10 oder höher sowie ein Kartenleser. |
| Lokaler Desktop | Monitor mit HDMI, passendes Videokabel, Tastatur und Maus. |
| Fernzugriff per SSH | Richten Sie bei der Erstinstallation Hostnamen, Benutzerkonto, Netzwerk und SSH ein. Für eine Kabelverbindung benötigen Sie ein Ethernet-Kabel. |
| Kamera | Für OV13850 mit vier Datenleitungen eignet sich [ArmSoM Camera Module 1](./armsom-camera-module1). Für IMX219 mit zwei Datenleitungen eignen sich [Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) oder [ArmSoM Camera Module 2](./armsom-camera-module2). |
| MIPI-Display | [Display 10 HD](./armsom-display-10-hd) |
| Optionales Zubehör | Audiokabel, RTC-Batterie und Lüfter verwenden jeweils einen senkrechten 0,8-mm-Anschluss. Wählen Sie das Zubehör nach Bedarf. |

ArmSoM hat folgende SanDisk-Karten getestet: 32 GB microSD für die Entwicklung, 32 GB für Dashcams oder Überwachung im Dauerbetrieb, 8 GB Class 10 und 128 GB Class 10 microSDXC (48 MB/s).

#### Stromversorgung {#cm5-io-power-supply}

Schließen Sie das 12-V-Gleichspannungsnetzteil an die Hohlbuchse von CM5-IO an. Der Pluspol liegt innen.

<span id="doc-section-6" className="armsom-section-anchor" />

#### Zubehör {#accessories}

Das offizielle Zubehör für den ArmSoM-CM5-IO soll Ihnen dabei helfen, die optimale Leistung Ihres Computers zu erreichen.

<div class="cards cards--two-column">

<a href="./armsom-display-10-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-10hd.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Anzeige-10-HD</h2>
        <p>Ein 10.1-Zoll-Touchscreen-Display, ideal für interaktive Projekte wie Unterhaltungssysteme und Informations-Dashboards.</p>
    </div>
</div>
</a>

<a href="./armsom-camera-module1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-camera-module1-real.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Kameramodul 1</h2>
        <p>Das Kameramodul 1, kompatibel mit dem OV13850-Sensor, ist ein Kameramodul mit geringem Stromverbrauch.</p>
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

#### Flash-Optionen {#cm5-io-choosing-a-flashing-method}

<FlashOptions model="cm5" />

## Schnittstellen- und Leistungstests {#interface-performance-tests}

<span id="cm5-io-doc-section-4" className="armsom-section-anchor" />

### Schnittstellennutzung {#cm5-io-interface-usage}

Wenn Sie das CM5 Kit zum ersten Mal verwenden, machen Sie sich bitte mit dem vertraut [Hardwareschnittstellen](#cm5-io-hardware-interfaces) Informationen zu jedem Produkt, die Ihnen helfen, den folgenden Inhalt besser zu verstehen.

#### Debuggen der seriellen Schnittstelle {#cm5-io-debugging-serial-port}

Schließen Sie den USB-TTL-Adapter an die 40-polige Stiftleiste des CM5-IO an. Verbinden Sie TX und RX über Kreuz und GND mit GND.

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![Debug-UART des CM5-IO. Pin 6 (GND) an GND, Pin 8 (TX) an RX und Pin 10 (RX) an TX anschließen.](/img/cm/cm-io-debug-uart.svg)

<figcaption>Liegt die RESET-Taste links, sind die Pins der rechten Spalte von oben nach unten gerade nummeriert, beginnend mit Pin 2.</figcaption>
</figure>

#### Ethernet-Port {#cm5-io-ethernet-port}

1. Stecken Sie zunächst ein Ende des Ethernet-Kabels in den Ethernet-Port des CM5-Kits und verbinden Sie das andere Ende mit dem Router, um sicherzustellen, dass das Netzwerk ordnungsgemäß funktioniert.
2. Nach dem Systemstart wird der Ethernet-Karte automatisch über DHCP eine IP-Adresse zugewiesen, ohne dass eine zusätzliche Konfiguration erforderlich ist.
3. Um die IP-Adresse im Linux-System auf dem CM5-Kit anzuzeigen, verwenden Sie den folgenden Befehl:

```
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host noprefixroute
       valid_lft forever preferred_lft forever
2: end0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether c6:9c:b0:7e:2b:1f brd ff:ff:ff:ff:ff:ff permaddr aa:a6:84:1b:0d:21
    inet 192.168.10.78/24 brd 192.168.10.255 scope global dynamic noprefixroute enP4p65s0
       valid_lft 86221sec preferred_lft 86221sec
    inet6 fe80::5bb0:d96f:926d:b334/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
3: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether cc:64:1a:33:b5:40 brd ff:ff:ff:ff:ff:ff
4: wlan1: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether ce:64:1a:33:b5:40 brd ff:ff:ff:ff:ff:ff
```

Nachdem das CM5 Kit gestartet ist, gibt es drei Möglichkeiten, die IP-Adresse zu überprüfen:

- Schließen Sie einen HDMI-Monitor an, melden Sie sich am System an und geben Sie über das Terminal ein `ip a` Befehl zum Überprüfen der IP-Adresse.
- Verbinden Sie a [Debuggen Sie die serielle Schnittstelle](#cm5-io-debugging-serial-port) und geben Sie über das Terminal ein `ip a` Befehl zum Überprüfen der IP-Adresse.
- Wenn Sie nicht über einen seriellen Debug-Anschluss oder einen HDMI-Monitor verfügen, können Sie die IP-Adresse des Ethernet-Anschlusses des CM5-Kits auch über die Verwaltungsschnittstelle des Routers überprüfen. Allerdings kann es manchmal vorkommen, dass die IP-Adresse auf dem Router nicht sichtbar ist. Wenn die IP-Adresse nicht sichtbar ist, beheben Sie den Fehler wie folgt:
    - Überprüfen Sie zunächst, ob das Linux-System normal gestartet ist. Wenn das grüne Licht am CM5 Kit dauerhaft leuchtet, ist es im Allgemeinen ordnungsgemäß gestartet.
    - Überprüfen Sie, ob das Ethernet-Kabel fest angeschlossen ist, oder versuchen Sie es mit einem anderen Kabel.
    - Versuchen Sie es mit einem anderen Router, da Probleme aufgetreten sind, bei denen Router IP-Adressen nicht richtig zuweisen können oder die zugewiesene IP-Adresse nicht auf dem Router angezeigt wird.
    - Wenn kein anderer Router verfügbar ist, müssen Sie einen HDMI-Monitor anschließen oder einen seriellen Debug-Port verwenden, um die IP-Adresse zu überprüfen.

:::tip

Beachten Sie, dass für die automatische DHCP-IP-Zuweisung auf dem CM5 Kit keine Konfiguration erforderlich ist.

:::

4. Benutzen Sie die `ping` Tool zur Überprüfung der Netzwerkkonnektivität.

Der Befehl zum Testen der Netzwerkkonnektivität ist unten dargestellt. Sie können das unterbrechen `ping` Befehl durch Drücken von `Ctrl+C`.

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

#### WLAN {#cm5-io-wifi}

Das CM5 Kit enthält ein integriertes WLAN-Modul, sodass keine externen Netzwerkgeräte erforderlich sind. Es nutzt die [Standardantenne der 4ten Generation](https://www.armsom.org/product-page/sige7-metal-shell).

**Stellen Sie mithilfe des Server-Images über die Befehlszeile eine Verbindung zu WLAN her**

1. Melden Sie sich zunächst beim Linux-System an. Sie können dies auf drei Arten tun:
   - Wenn das CM5 Kit an ein Netzwerkkabel angeschlossen ist, können Sie sich per SSH remote anmelden.
   - Wenn das CM5 Kit an einen seriellen Debug-Port angeschlossen ist, können Sie sich über ein serielles Terminal anmelden.
   - Wenn das CM5-Kit mit einem HDMI-Display verbunden ist, können Sie sich über das auf dem HDMI-Bildschirm angezeigte Terminal anmelden.

2. Benutzen Sie die `nmcli dev wifi` Befehl zum Scannen nach WLAN-Hotspots in der Nähe.

   ```bash
   # 1. Enable WiFi
   armsom@armsom:~$ nmcli r wifi on
   # 2. Scan for WiFi
   armsom@armsom:~$ nmcli dev wifi
   # 3. Connect to a WiFi network
   armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_password"
   ```

   ![Wi-Fi nmcli scan](/img/general-tutorial/wifi-nmcli-scan.png)

3. Benutzen Sie die `nmcli` Befehl zum Herstellen einer Verbindung zum gescannten WLAN-Netzwerk:

   - Ersetzen `wifi_name` mit dem Namen des WLAN-Hotspots, zu dem Sie eine Verbindung herstellen möchten.
   - Ersetzen `wifi_password` mit dem Passwort für diesen WLAN-Hotspot.

   ```bash
   armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_password"
   Device 'wlan0' successfully activated with "wlan0b6d10bba-e1d5-4b6d-a17f-7d5ab44bbb6f".
   ```

4. Benutzen Sie die `ip addr show wlan0` Befehl zum Anzeigen der IP-Adresse der WLAN-Verbindung.

   ```bash
   armsom@armsom:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86321sec preferred_lft 86321sec
       inet6 fe80::850d:3119:e0:afa3/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

5. Benutzen Sie die `ping` Befehl zum Testen der Netzwerkkonnektivität über WLAN. Sie können den Ping-Befehl mit unterbrechen `Ctrl+C`.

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

**Stellen Sie mithilfe des Server-Images über die grafische Benutzeroberfläche eine WLAN-Verbindung her**

1. Melden Sie sich beim Linux-System an. Sie können dies auf drei Arten tun:
   - Wenn das CM5 Kit an ein Netzwerkkabel angeschlossen ist, können Sie sich per SSH remote anmelden.
   - Wenn das CM5 Kit an einen seriellen Debug-Port angeschlossen ist, können Sie sich über ein serielles Terminal anmelden (verwenden Sie MobaXterm, da Minicom die grafische Oberfläche nicht anzeigen kann).
   - Wenn das CM5-Kit mit einem HDMI-Display verbunden ist, können Sie sich über das auf dem HDMI-Bildschirm angezeigte Terminal anmelden.

2. Geben Sie in der Befehlszeile Folgendes ein `nmtui` Befehl zum Öffnen der WiFi-Verbindungsschnittstelle.

   ![Wi-Fi nmtui](/img/general-tutorial/wifi-nmcli.png)

   ```bash
   armsom@armsom:~$ nmtui
   ```

3. Wählen Sie „Verbindung aktivieren“ und drücken Sie die Eingabetaste.

   ![Wi-Fi nmtui connect](/img/general-tutorial/wifi-nmcli-connect.png)

4. Wählen Sie den WLAN-Hotspot aus, mit dem Sie eine Verbindung herstellen möchten, und geben Sie das Passwort ein. Sobald die Verbindung hergestellt ist, wird neben dem verbundenen WLAN-Netzwerk ein Sternchen (*) angezeigt.

   ![Wi-Fi nmtui success](/img/general-tutorial/wifi-nmcli-success.png)

5. Benutzen Sie die `ip addr show wlan0` Befehl, um die IP-Adresse der WLAN-Verbindung anzuzeigen.

   ```bash
   armsom@armsom:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86316sec preferred_lft 86316sec
       inet6 fe80::a422:3494:3147:92d/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

6. Benutzen Sie die `ping` Befehl zum Testen der WLAN-Netzwerkkonnektivität. Sie können den Ping-Befehl mit unterbrechen `Ctrl+C`.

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

**Testmethode für Desktop-Image**

1. Klicken Sie auf dem Desktop auf das Netzwerkkonfigurationssymbol (stellen Sie sicher, dass das Netzwerkkabel beim Testen von WLAN nicht angeschlossen ist).
2. Nachdem Sie erfolgreich eine WLAN-Verbindung hergestellt haben, können Sie einen Browser öffnen, um zu prüfen, ob Sie auf das Internet zugreifen können.

   ![Wi-Fi desktop set](/img/general-tutorial/wifi-desktop-set.png)

**Netzwerkeinstellungen**
**Netzwerkeinstellungen**
<div class="cards">
<a href="./getting-start/startup/#3-login-method" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🎾</i>
        </div>
        <div class="content">
            <h2>Anmeldemethoden</h2>
            <p>Zugriff auf serielle Schnittstelle, SSH-Zugriff</p>
        </div>
    </div>
</a>
<a href="./getting-start/startup-network#56-static-network-configuration" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🌐</i>
        </div>
        <div class="content">
            <h2>Statische IP-Adresse festlegen</h2>
        </div>
    </div>
</a>
<a href="./getting-start/startup-network#57-create-wifi-hotspot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>WLAN-Hotspot</h2>
        </div>
    </div>
</a>
</div>

#### Bluetooth {#cm5-io-bluetooth}

```bash
# 1. Activate Bluetooth
armsom@armsom:~$ sudo service bluetooth start
# 2. Enter bluetoothctl
armsom@armsom:~$ bluetoothctl
# 3. Enter the following commands to connect
[bluetooth]# power on
[bluetooth]# agent on
[bluetooth]# default-agent
[bluetooth]# scan on
[bluetooth]# pair yourDeviceMAC
```

#### HDMI {#cm5-io-hdmi}

Das CM5 Kit unterstützt HDMI bis 4Kp120.

1. Verwenden Sie ein HDMI-Kabel, um das CM5-Kit mit einem HDMI-Display zu verbinden.
2. Wenn nach dem Booten des Linux-Systems auf dem HDMI-Display eine Bildausgabe erfolgt, bedeutet dies, dass die HDMI-Schnittstelle normal funktioniert.

:::tip

Hinweis: Viele Laptops verfügen über einen HDMI-Anschluss, dieser unterstützt jedoch normalerweise nur die Ausgabe, nicht die HDMI-Eingabe. Dies bedeutet, dass die HDMI-Ausgabe von anderen Geräten nicht auf dem Laptop-Bildschirm angezeigt werden kann. Wenn Sie vorhaben, den HDMI des Entwicklungsboards mit dem HDMI-Anschluss eines Laptops zu verbinden, bestätigen Sie bitte zunächst, dass Ihr Laptop den HDMI-Eingang unterstützt. Wenn HDMI nichts anzeigt, prüfen Sie bitte, ob das von Ihnen verwendete System über eine Desktop-Version verfügt, da die Server-Version nur ein Terminal anzeigt.

:::

##### HDMI zum VGA-Anzeigetest {#cm5-io-hdmi-to-vga-display-test}

1. Sie benötigen folgendes Zubehör:
   - HDMI auf VGA-Adapter
   - Ein VGA-Kabel und ein Monitor, der den VGA-Eingang unterstützt

2. Der HDMI-zu-VGA-Anzeigetest ist unten dargestellt:

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip

Bei Verwendung der HDMI-zu-VGA-Anzeige ist keine Konfiguration am CM5-Kit oder Linux-System erforderlich. Solange die HDMI-Schnittstelle auf dem Entwicklungsboard korrekt angezeigt wird, sollte es funktionieren. Wenn Sie auf Probleme stoßen, überprüfen Sie bitte den HDMI-zu-VGA-Adapter, das VGA-Kabel und den Monitor.

:::

#### USB {#cm5-io-usb}

##### USB Maus- oder Tastatur-Verbindungstest {#cm5-io-usb-mouse-or-keyboard-connection-test}

1. Stecken Sie eine USB-Tastatur in den USB-Anschluss des CM5-Kits.
2. Verbinden Sie das CM5-Kit mit einem HDMI-Display.
3. Wenn die Maus oder Tastatur das System normal bedienen kann, bedeutet dies, dass der USB-Anschluss ordnungsgemäß funktioniert (die Maus kann nur in einer Desktop-Version des Systems verwendet werden).

##### USB Speichergeräte-Verbindungstest {#cm5-io-usb-storage-device-connection-test}

1. Stecken Sie ein USB-Flash-Laufwerk oder eine USB externe Festplatte in den USB-Anschluss des CM5-Kits.
2. Führen Sie den folgenden Befehl aus. Wenn Sie eine Ausgabe für sehen `sdX`, es zeigt an, dass das Laufwerk USB erfolgreich erkannt wurde:

```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0  122880000 sda
```

3. Benutzen Sie die `mount` Befehl zum Mounten des Laufwerks USB `/mnt/`, und dann können Sie die Dateien auf dem Laufwerk USB anzeigen:

```bash
armsom@armsom:~$ sudo mount /dev/sda1 /test/
```

4. Verwenden Sie nach der Montage die `df -h` Befehl zum Überprüfen der Kapazität und des Bereitstellungspunkts des Laufwerks USB:

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /test
```

##### USB Kamera {#cm5-io-usb-camera}

1. Bereiten Sie eine USB-Kamera vor, die das UVC-Protokoll unterstützt, und stecken Sie dann die USB-Kamera in den USB-Anschluss des CM5-Kits.

2. Ermitteln Sie mit `v4l2-ctl --list-devices` den Aufnahme-Geräteknoten der USB-Kamera. In diesem Beispiel ist es `/dev/video40`.

```bash
armsom@armsom:~$ v4l2-ctl --list-devices
Logitech HD Webcam C93 (usb-xhci-hcd.5.auto-1):
        /dev/video40
        /dev/video41
        /dev/media4
```

3. In einer Desktop-Sitzung können Sie die USB-Kamera direkt mit Cheese/guvcview öffnen. Eine Anleitung finden Sie unter [ArmSoM Kameraanwendungen](../Advanced%20Manual/2.armsom-camera.md).

![sige-usb-cam](/img/general-tutorial/sige-usb-cam.webp)

<div className="armsom-image-caption">sige-usb-cam</div>

Befehl zum Fotografieren:

```bash
gst-launch-1.0 v4l2src device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw,format=NV12,width=1920,height=1080 ! jpegenc ! multifilesink location=/home/armsom/test.jpg;
```

Befehl zum Aufzeichnen eines Videos:

```bash
gst-launch-1.0 v4l2src num-buffers=512 device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw, format=NV12, width=1920, height=1080, framerate=30/1 ! tee name=t ! queue ! mpph264enc ! queue ! h264parse ! mpegtsmux ! filesink location=/home/armsom/test.mp4
```

Prüfen Sie die MJPEG-Auflösungen und Bildraten des Aufnahme-Geräteknotens.

```bash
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


#### M.2 Schlüssel M {#cm5-io-m2-key-m}

Das CM5 Kit verfügt über einen M.2 Key M-Anschluss:

- Auf der Rückseite des Produkts befindet sich ein M.2 Key M-Anschluss. Die Platine verfügt über ein standardmäßiges M.2 2280-Montageloch für den Einsatz einer M.2 2280 NVMe SSD.  
  **<font color='red'>Hinweis: Diese M.2-Schnittstelle unterstützt keine M.2 SATA SSDs.</font>**

```
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ sudo mount /dev/nvme0n1 temp
```

#### Audio {#cm5-io-audio}

Schließen Sie den Kopfhörer an HPOUT des CM5-IO an.

Das System richtet die analoge Soundkarte beim Start automatisch ein. Die folgenden Befehle wählen sie über ihre ID aus.

**Soundkarten anzeigen**

```bash
aplay -l
arecord -l
```

Suchen Sie `rockchipes8388c` in der Liste der Wiedergabegeräte. Die Kartennummer kann sich nach einem Neustart ändern.

**Linken und rechten Kanal testen**

Der erste Befehl testet jeden Kanal einmal. Der zweite spielt ein Beispiel auf dem rechten Kanal ab. Sie können den Pfad durch den Ihrer eigenen WAV-Datei ersetzen.

```bash
speaker-test -D plughw:CARD=rockchipes8388c,DEV=0 -c 2 -t wav -l 1
aplay -D plughw:CARD=rockchipes8388c,DEV=0 /usr/share/sounds/alsa/Front_Right.wav
```

**Ton aufnehmen**

:::tip Mikrofonanschluss

Auf der Platine sind zwei Mikrofon-Testpads vorgesehen, `T34` und `T35`. Für Aufnahmen mit dem integrierten Audio-Codec müssen Sie ein externes Differenzmikrofon an diese beiden Pads löten. Der Kopfhöreranschluss dient nur zur Wiedergabe.

:::

Sprechen Sie fünf Sekunden lang ins Mikrofon.

```bash
arecord -D plughw:CARD=rockchipes8388c,DEV=0 -f S16_LE -r 48000 -c 2 -d 5 /tmp/mic.wav
```

**Aufnahme wiedergeben**

```bash
aplay -D plughw:CARD=rockchipes8388c,DEV=0 /tmp/mic.wav
```

#### FAN {#cm5-io-fan}

Das CM5-Kit wird mit einem 5V-Lüfter mit einem 0.8mm-Anschluss geliefert.

Der Lüfter hat fünf Standardzustände:

| Temperatur | Staat | PWM Geschwindigkeit |
| ----------- | ----- | --------- |
| Unten 50°C   | 0     | 0         |
| 50°C-55°C    | 1     | 50        |
| 55°C-60°C    | 2     | 100       |
| 60°C-65°C    | 3     | 150       |
| 65°C-70°C    | 4     | 200       |
| Über 70°C   | 5     | 250       |

```bash
// Check the current speed 
armsom@armsom:~$ cat /sys/class/hwmon/hwmon9/pwm1
```

#### 40 PIN {#cm5-io-40-pin}

Das CM5-Kit bietet einen 40-PIN GPIO-Header, der mit den meisten Sensoren auf dem Markt kompatibel ist.

#### RGB LED {#cm5-io-rgb-led}

Das CM5 Kit verfügt über eine grüne LED.

- **Grüne Benutzer-LED:** Standardmäßig bleibt sie eingeschaltet, um anzuzeigen, dass das System normal funktioniert.

#### RTC {#cm5-io-rtc}

- Das CM5 Kit ist mit einem RTC IC ausgestattet **LK8563S**.
- Setzen Sie zunächst die RTC-Batterie in den 2-Pin-Header ein, um den RTC-IC mit Strom zu versorgen.
- Hinweis: Die RTC-Batterie sollte im RTC-Anschluss verbleiben und bestätigen, dass das RTC-Gerät LK8563S erstellt wurde.

```bash
armsom@armsom:~$ sudo dmesg | grep rtc
[    3.476710] rtc-hym8563 2-0051: rtc information is valid
[    3.488534] rtc-hym8563 2-0051: registered as rtc0
[    3.490109] rtc-hym8563 2-0051: setting system clock to 2024-06-16T09:45:52 UTC (1718531152)
```

- Suchen Sie rtc0 und verwenden Sie dann die folgenden Befehle, um die Systemzeit einzustellen und sie mit rtc0 zu synchronisieren.

```bash
armsom@armsom:~$ sudo hwclock -r
2023-11-03 10:32:40.461910+00:00
armsom@armsom:~$ date
Fri Nov 03 2023 10:33:12 UTC
armsom@armsom:~$ sudo hwclock -w
armsom@armsom:~$ sudo hwclock -r
armsom@armsom:~$ sudo poweroff
```

- Entfernen Sie die RTC-Batterie, warten Sie 10 Minuten oder länger, setzen Sie die RTC-Batterie wieder ein und schalten Sie Sige7 ein. Überprüfen Sie, ob die RTC mit der Systemuhr synchronisiert ist.

```bash
armsom@armsom:~$ sudo hwclock -r
2023-11-03 10:35:40.461910+00:00
armsom@armsom:~$ date
Fri Nov 03 2023 10:36:01 UTC
```

#### MIPI-CSI {#cm5-io-mipi-csi}

| Anschluss | Kameramodul | Sensorauflösung und Bildrate |
| --- | --- | --- |
| MIPI-CSI0 (J25) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#cm5-io-using-raspberry-pi-camera-module-2) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (Bildausschnitt)<br/>640×480 @ 30 fps |
| MIPI-CSI0 (J25) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#cm5-io-using-raspberry-pi-camera-module-2) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (Bildausschnitt)<br/>640×480 @ 30 fps |
| MIPI-CSI1 (J12) | [ArmSoM Camera Module 1 (OV13850)](#cm5-io-using-the-armsom-camera-module1) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| MIPI-CSI1 (J12) | [SC132GS (DC132, Farbe)](#cm5-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |

:::caution Achtung

**Vor dem Ein- oder Ausstecken des Flachbandkabels die Stromversorgung trennen.** J25 und J12 können gleichzeitig verwendet werden. Wählen Sie für J25 das Overlay nach der tatsächlichen I²C-Adresse des Moduls. Für `0x10` wählen Sie `raspberrypi-camera-v2`, für `0x1a` wählen Sie `armsom-camera-m2`.

:::

<span id="cm5-io-enable-camera-configuration" className="armsom-section-anchor" />

**Kamera über die Befehlszeile aktivieren (alle Systeme)**

Entfernen Sie in der Bootkonfiguration das `#` vor dem Eintrag für Ihren Anschluss und Ihr Modul. Kommentieren Sie die übrigen Kameraeinträge für diesen Anschluss aus.

```bash
sudo nano /boot/uEnv/uEnvarmsom-cm5-io.txt
```

```ini
# MIPI-CSI0 (J25)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-raspberry-cam-v2-imx219-cs0-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-armsom-cam-m2-imx219-cs0-overlay.dtbo

# MIPI-CSI1 (J12)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-armsom-cam-m1-ov13850-cs1-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-armsom-dc132-sc132gs-cs1-overlay.dtbo
```

**Grafisches Menü · nur ArmSoM OS**

Führen Sie im Terminal `sudo armsom-overlay` aus. Navigieren Sie mit ↑/↓ und verwenden Sie die Leertaste (Space), um das bisherige Modul abzuwählen und das neue am selben Anschluss auszuwählen. Drücken Sie Esc, wählen Sie unter **Review** die Option **OK** und drücken Sie Enter. Siehe [Anleitung zur Overlay-Konfiguration](/advanced-manual/overlay#menu-config).

- J25 · Raspberry Pi Camera Module 2 (`0x10`) → `raspberrypi-camera-v2 (imx219-cs0)`
- J25 · ArmSoM Camera Module 2 (`0x1a`) → `armsom-camera-m2 (imx219-cs0)`
- J12 · ArmSoM Camera Module 1 → `armsom-camera-m1 (ov13850-cs1)`
- J12 · SC132GS → `ArmSoM DC132 (SC132GS, J12 CSI1)`

Führen Sie nach dem Speichern bei beiden Methoden `sudo reboot` aus. Fehlt das Overlay, aktualisieren Sie den Kernel und die Device-Tree-Dateien für Ihre Platine.

<span id="cm5-io-basic-commands" className="armsom-section-anchor" />

<span id="camera-list" className="armsom-section-anchor" />

**Kameras und Videogeräte anzeigen**

```bash
armsom-camera list
```

Ermitteln Sie anhand von Modell und Anschluss das passende Gerät `/dev/videoN` und setzen Sie es in den Befehlen unten ein. Bei zwei baugleichen Kameras verwenden Sie die ID oder das Videogerät aus `list` anstelle des Modells.

<span id="cm5-io-install-gst-launch-10" className="armsom-section-anchor" />

<details>
<summary>Kamerawerkzeuge bei Bedarf installieren</summary>

Falls `gst-launch-1.0` fehlt, führen Sie die folgenden Befehle aus.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

Fotos und Videos lassen sich auf Desktop- und Server-Systemen aufnehmen. Die Vorschau erfordert einen Desktop. Mit `Ctrl+C` beenden. Beenden Sie vor dem Wechsel alle Aufnahmen und Vorschauen.

##### MIPI-CSI0 · J25 {#cm5-io-csi-imx219}

###### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#cm5-io-using-raspberry-pi-camera-module-2}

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
    mpph264enc level=51 ! h264parse ! mp4mux ! filesink location=imx219.mp4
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
    mpph264enc ! h264parse ! mp4mux ! filesink location=imx219-1080p.mp4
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

<figure className="armsom-doc-figure">

![CM5 IMX219 sample photo of a desk and a rubber duck](/img/cm/cm5-imx219-sample.webp)

<figcaption>armsom-camera-module-2</figcaption>
</figure>

##### MIPI-CSI1 · J12 {#cm5-io-csi-ov13850-sc132gs}

###### ArmSoM Camera Module 1 (OV13850) {#cm5-io-using-the-armsom-camera-module1}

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
    mpph264enc level=52 ! h264parse ! mp4mux ! filesink location=ov13850-full.mp4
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

###### SC132GS (DC132) {#cm5-io-sc132gs}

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
    identity drop-allocation=true ! queue max-size-buffers=24 max-size-bytes=0 max-size-time=0 ! \
    mpph264enc level=51 ! h264parse ! mp4mux ! filesink location=sc132gs.mp4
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

Alle fünf Bildraten verwenden dieselbe ISP39-IQ-Datei. Für 120 fps müssen Kernel und Overlay 300 und 600 MHz unterstützen.

```bash
sudo armsom-camera set --camera sc132gs --fps 120
armsom-camera status --camera sc132gs
```

**JPEG-Foto aufnehmen**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=240 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs-120.jpg
```

**Etwa 10 Sekunden H.264-Video aufnehmen (MP4)**

```bash
taskset -c 4-7 gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=dmabuf num-buffers=1200 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    queue max-size-buffers=24 max-size-bytes=0 max-size-time=0 ! \
    mpph264enc level=51 ! h264parse ! mp4mux ! filesink location=sc132gs-120.mp4
```

**Vorschau auf dem Desktop (Fenstergröße: 810×960)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videoscale ! video/x-raw,width=810,height=960 ! \
    videoconvert ! ximagesink sync=false
```

Ersetzen Sie `120` durch die gewünschte Bildrate und passen Sie `framerate` in GStreamer an.

**Standardmodus wiederherstellen**

Bei 120 fps wechseln die schnellen CPU-Kerne automatisch in den Leistungsmodus. Wählen Sie nach der Aufnahme eine andere Bildrate oder führen Sie `reset` aus, um die vorherige Frequenzregelung wiederherzustellen.

```bash
sudo armsom-camera reset --camera sc132gs
```

</details>

<figure className="armsom-doc-figure">

![Vorschau der SC132GS-Kamera auf dem SiGE5-Desktop](/img/general-tutorial/armsom-sc132gs.webp)

<figcaption>armsom-sc132gs</figcaption>
</figure>

:::tip

Auf dem Debian 12-Desktop können Sie Kamera und Modus auch in Cheese und guvcview auswählen. Siehe [Kameraanwendungen für ArmSoM](/advanced-manual/armsom-camera).

:::

#### MIPI DSI {#cm5-io-mipi-dsi}

Das CM5 Kit unterstützt Auflösungen bis zu 2560×1600@60Hz.

1. Schließen Sie das Flachbandkabel wie in der Abbildung unten gezeigt an:

![cm5-io-display-10-hd](/img/cm/cm5-io-display-10-hd.png)

<div className="armsom-image-caption">cm5-io-display-10-hd</div>


2. Konfigurieren eines 10.1 Zoll MIPI LCD-Bildschirms:

- Das Linux-Bild aktiviert standardmäßig nicht die MIPI-LCD-Bildschirmkonfiguration. Um den MIPI LCD-Bildschirm verwenden zu können, müssen Sie ihn manuell aktivieren.

- Benutzen `nano` um das zu öffnen `/boot/armbianEnv.txt` Datei:

```bash
sudo nano /boot/armbianEnv.txt
```

- Suchen Sie das Schlüsselwort „overlays=" in der Datei oder fügen Sie es hinzu.

```bash
// Choose one based on the product you have
overlays=armsom-cm5-io-display-10hd // cm5-kit
overlays=armsom-cm5-rpi-cm4-io-display // cm5-rpi-cm4-io
```

Tastenkombinationen: Strg + S zum Speichern Strg + X zum Beenden

```bash
// Remount the file system
armsom@armsom:~$ sudo mount -o remount
// or
armsom@armsom:~$ sync
```

Wenn Sie auch die Touch-Funktionalität nutzen möchten, müssen Sie den entsprechenden Treiber laden:

```bash
armsom@armsom:~$ sudo insmod /usr/lib/modules/6.1.75-vendor-rk35xx/kernel/drivers/input/touchscreen/gt9xx/goodix_gt9xx.ko
```

Starten Sie das Gerät neu, um die Overlays-Einstellungen zu übernehmen und die Display 10 HD-Unterstützung zu aktivieren.

## Produktzertifikate {#cm5-certificates}

### CE / FCC / RoHS {#ce--fcc--rohs}

![ArmSoM-CM5: CE-Zertifikat, FCC-Konformitätserklärung des Lieferanten und RoHS-Zertifikat](/img/cm/cm5-ce-fcc-rohs.webp)

<div className="armsom-image-caption">cm5-ce-fcc-rohs</div>

<span id="doc-section-5" className="armsom-section-anchor" />

## Liefererklärung  {#supply-declaration}

ArmSoM-CM5 bleibt mindestens bis August 2034 in Produktion.

## Kaufen Sie Muster {#purchase-samples}

ArmSoM Offizielle Website: [https://www.armsom.org/product-page/cm5](https://www.armsom.org/product-page/cm5)

ArmSoM Offizieller AliExpress-Shop: [https://aliexpress.com/item/3256807679122184.html](https://aliexpress.com/item/3256807679122184.html) 

ArmSoM Offizieller Taobao-Shop: [https://item.taobao.com/item.htm?id=842137173767](https://item.taobao.com/item.htm?id=842137173767)

Für OEM und ODM wenden Sie sich bitte an: sales@armsom.org

<span id="cm5-io-doc-section-5" className="armsom-section-anchor" />

### CM5-IO · Muster kaufen {#cm5-io-purchase-samples}

ArmSoM Offizielle Website: [https://www.armsom.org/product-page/cm5](https://www.armsom.org/product-page/cm5)

ArmSoM Offizieller AliExpress-Shop: [https://aliexpress.com/item/3256807679122184.html](https://aliexpress.com/item/3256807679122184.html) 

ArmSoM Offizieller Taobao-Shop: [https://item.taobao.com/item.htm?id=842137173767](https://item.taobao.com/item.htm?id=842137173767)

Für OEM und ODM wenden Sie sich bitte an: sales@armsom.org

## Was sagen andere über den CM5? {#what-do-others-say-about-the-cm5}

- [itsfoss ArmSoM-CM5](https://itsfoss.com/armsom-cm5)：ArmSoM CM5 Leistungsstarker Ersatz für Raspberry Pi CM4
- [Technisch unsicher](https://www.youtube.com/watch?v=pfsBDO3XehA&list=PLtGrcSFVfrfRbFqx8nbtYvVVwbHp_Nza4): ArmSoM CM5 &#124; Kann es den Raspberry Pi CM5 schlagen?
- [Platima Tinkers](https://www.youtube.com/watch?v=p55ehXBBLPE): ArmSoM CM5 Bewertung: RK3576 Rechenmodul mit ECHTER CM4-Kompatibilität
- [sbc vergleichen](https://sbc.compare/83-armsom-cm5-8gb): CM5 Benchmark-Vergleich auf sbc.compare

<span id="cm5-io-doc-section-6" className="armsom-section-anchor" />

### CM5-IO · Was sagen andere über den CM5? {#cm5-io-what-do-others-say-about-the-cm5}

- [itsfoss ArmSoM-CM5](https://itsfoss.com/armsom-cm5)：ArmSoM CM5 Leistungsstarker Ersatz für Raspberry Pi CM4
- [Technisch unsicher](https://www.youtube.com/watch?v=pfsBDO3XehA&list=PLtGrcSFVfrfRbFqx8nbtYvVVwbHp_Nza4): ArmSoM CM5 &#124; Kann es den Raspberry Pi CM5 schlagen?

## Anwendungsfall {#use-case}

- [Edge Machine Learning](https://www.armsom.org/post/accelerating-conservation-science-with-armsom-cm5-som): Edge Machine Learning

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

### CM5-IO · Notizen {#cm5-io-notes}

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
