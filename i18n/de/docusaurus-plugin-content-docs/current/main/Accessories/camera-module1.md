---
description: "Offizielle ArmSoM technische Dokumentation für ArmSoM Kameramodul 1. Hier finden Sie Produktspezifikationen, Konfigurationsschritte, Nutzungshinweise und Referenzen zur eingebetteten Entwicklung."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "ArmSoM  Camera Module 1"]
image: /img/accessories/armsom-camera-module1.png
sidebar_label: "Kameramodul 1"
slug: /armsom-camera-module1
sidebar_position: 15
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM Kameramodul 1 {#armsom-camera-module-1}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">Produkteinführung</a><a href="#compatibility">Kompatibilität</a><a href="#pinout">Pinbelegung</a><a href="#purchase-samples">Kaufen Sie Muster</a></nav>

## 1. Produkteinführung {#product-introduction}

ArmSoM verwendet eine leistungsstarke, ultraklare 4K-Kamera ov13850.

Das OV13850-Modul weist folgende Eigenschaften auf:
* Pixelgröße: 1.12 μm × 1.12 μm
* 13 Millionen Pixel, 30fps
* Unterstützt Bildgrößen von 13.2MP (4224 x 3136), 10MP (4224 x 2376), 2K (2112 x 1568), EIS1080P (2112 x 1188), EIS 720P (1408 x 792) usw
Dual Wire Serial Bus Control (SCCB)
* Bis zu 4-Kanal MIPI serielle Ausgabe
* Arbeitstemperaturbereich: 0 ℃~60 ℃, Lagertemperaturbereich: -30 ℃~80 ℃

<figure className="armsom-doc-figure" style={{maxWidth: 310}}>
  <img src={useBaseUrl('/img/accessories/camera-module1-front.webp')} width="848" height="848" style={{height: 'auto'}} alt="ArmSoM Camera Module 1 von vorne mit Objektiv und Flachbandanschluss" />
  <figcaption>Vorderansicht des Kameramoduls</figcaption>
</figure>


<span id="doc-section-1" className="armsom-section-anchor" />

## 2. Kompatibilität {#compatibility}
- Sige 3/5/6/7
- LM7 & W3
- CM5 / CM7S
- AIM5 / AIM7

<span id="doc-section-2" className="armsom-section-anchor" />

## 3. Pinbelegung {#pinout}

<figure className="armsom-doc-figure" style={{maxWidth: 1040}}>
  <img src={useBaseUrl('/img/accessories/camera-module1-ribbon.webp')} width="1640" height="365" style={{height: 'auto'}} alt="ArmSoM Camera Module 1 mit angeschlossenem FPC-Flachbandkabel" />
  <figcaption>Kameramodul mit angeschlossenem FPC-Flachbandkabel</figcaption>
</figure>

|Pin-Nr.| SYMBOL| Beschreibung |
| -------- | ----------- | ----------- |
|1| GND| Boden
|2| CSI_RX_D3N| Kanal 3 differentielles negatives Signal
|3| CSI_RX_D3P| Kanal 3 differentielles positives Signal
|4| GND| Boden 
|5| CSI_RX_D2N| Kanal 2 differentielles negatives Signal
|6| CSI_RX_D2P| Kanal 2 differentielles positives Signal
|7| GND |Boden 
|8| NC | NC
|9| NC | NC
|10| GND| Boden 
|11| CSI_RX_D1N | Kanal 1 differentielles negatives Signal
|12| CSI_RX_D1P |Kanal 1 differentielles positives Signal
|13| GND| Boden 
|14| CSI_RX_D0N |Kanal 0 differentielles negatives Signal 
|15| CSI_RX_D0P| Kanal 0 differentielles positives Signal
|16| GND| Boden 
|17| CSI_RX_CLK0N|Ausgangstaktdifferential-negatives Signal
|18| CSI_RX_CLK0P|Ausgangstaktdifferential positives Signal
|19| MIPI_VSYNC| Rahmensynchronisationssignal
|20| MIPI_CLKOUT |Taktsignal
|21| NC | NC
|22| NC | NC
|23| MIPI_CSI_PDN| Steuersignal
|24| I2C_SCL| I2C Taktsignal
|25| I2C_SDA| I2C Datensignal 
|26|  NC | NC
|27| RESET| Globales Reset-Signal
|28-29| VCC_3V3 |VCCIO 
|30-31| VCC_5V0 |VCCIO 
<br/>
<div class="cards">
    <a href="https://drive.google.com/file/d/1A4pPL4b7qqqc8NED2NxWfeoRC7hlyvSu/view?usp=drive_link" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📚</i>
            </div>
            <div class="content">
                <h2>ArmSoM Kameramodul 1</h2>
            </div>
        </div>
    </a>
</div>

<span id="doc-section-3" className="armsom-section-anchor" />

## 4. Kaufen Sie Muster {#purchase-samples}
ArmSoM Onlineshop: [https://www.armsom.org/product-page/camera-module-1](https://www.armsom.org/product-page/camera-module-1)
 
ArmSoM Aliexpress Online-Shop: [https://aliexpress.com/item/3256806937514891.html](https://aliexpress.com/item/3256806937514891.html) 

ArmSoM Taobao-Shop: [https://item.taobao.com/item.htm?ft=t&id=802634842391](https://item.taobao.com/item.htm?ft=t&id=802634842391)

OEM&ODM, bitte kontaktieren Sie: sales@armsom.org
