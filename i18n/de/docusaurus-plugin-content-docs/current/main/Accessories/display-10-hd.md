---
description: "Offizielle ArmSoM technische Dokumentation für ArmSoM Display 10 HD. Hier finden Sie Produktspezifikationen, Konfigurationsschritte, Nutzungshinweise und Referenzen zur eingebetteten Entwicklung."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "ArmSoM Display 10 HD"]
image: /img/armsom-social-card.png
sidebar_label: "Anzeige 10 HD"
sidebar_position: 18
slug: /armsom-display-10-hd
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM Anzeige 10 HD {#armsom-display-10-hd}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">Produkteinführung</a><a href="#compatibility">Kompatibilität</a><a href="#general-information">Allgemeine Informationen</a><a href="#pinout">Pinbelegung</a><a href="#resources">Ressourcen</a><a href="#purchase-samples">Kaufen Sie Muster</a></nav>

## 1. Produkteinführung {#product-introduction}

Das Anzeigemodell ArmSoM Display 10 HD1 ist ein ALL-O‘-Clock-TFT-LCD-Modul (Thin Film Transistor Liquid Crystal Display). Dieses Modell besteht aus einem TFT-LCD-Panel, einer Treiberschaltung und einer Hintergrundbeleuchtung und verfügt außerdem über einen aktiven Anzeigebereich mit einer diagonal gemessenen Diagonale von 10.1 Zoll und einer FHD-Auflösung (1200 horizontal x 1920 vertikal Pixel) in Streifenanordnung. Anzeige von 16.7M Farben durch 8 Bit RGB-Signaleingang.

Geeignet für interaktive Projekte wie Tablets, Unterhaltungssysteme und Informations-Dashboards.

<figure className="armsom-doc-figure">
  <a href="/img/accessories/armsom-display-10hd.png" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/armsom-display-10hd.png')} alt="armsom-display-10hd" /></a>
  <figcaption>armom-display-10hd</figcaption>
</figure>


<span id="doc-section-1" className="armsom-section-anchor" />

## 2. Kompatibilität {#compatibility}
- Sige 3/5/7
- CM5
- LM7 & W3

<span id="doc-section-2" className="armsom-section-anchor" />

## 3. Allgemeine Informationen {#general-information}
- Umrissmaß: 143×228.70×2.25 (TYP.) mm 
- Anzeigebereich: 135.36(H)×216.58(V) mm 
- Anzahl der Pixel: 1200RGB(H)×1920(V) Pixel 
- Pixelabstand: 0.1128 (H)×0.1128(V) mm 
- Pixelanordnung: RGB-Vertikalstreifen 
- Anzeigemodus: IPS 
- Oberflächenbehandlung: AG 
- Hintergrundbeleuchtung: Weiße LED 
- Systemschnittstelle: 4 Spur MIPI 
- NTSC: 72（Typ） % 
- Blickrichtung: ALLE ANSICHTEN 
- Stromverbrauch: TBD mW


<span id="doc-section-3" className="armsom-section-anchor" />

## 4. Pinbelegung {#pinout}
|Pin-Nr.| SYMBOL| Beschreibung |
| -------- | ----------- | ----------- |
|1| NC| OPEN 
|2-3| VDDIN | Stromversorgung 3.3V
|4| GND| Boden 
|5| RESET| Globales Reset-Signal,=VDDIN 
|6| NC| OPEN 
|7| GND |Boden 
|8| MIPI_TDN0| MIPI Dateneingabe. 
|9| MIPI_TDP0| MIPI Dateneingabe. 
|10| GND| Boden 
|11| MIPI_TDN1| MIPI Dateneingabe. 
|12| MIPI_TDP1 |MIPI Dateneingabe. 
|13| GND| Boden 
|14| MIPI_TCN |MIPI Takteingang. 
|15| MIPI_TCP| MIPI Takteingang. 
|16| GND| Boden 
|17| MIPI_TDN2| MIPI Dateneingabe. 
|18| MIPI_TDP2 |MIPI Dateneingabe. 
|19| GND| Boden 
|20| MIPI_TDN3 |MIPI Dateneingabe. 
|21| MIPI_TDP3| MIPI Dateneingabe. 
|22| GND | Boden
|23-24| NC| OPEN 
|25| GND| Boden 
|26| NC| OPEN 
|27| CABC |PWM Steuersignal für LED-Treiber 
|28-29| NC |OPEN 
|30| GND| Boden 
|31-32| LEDK |LED-Kathode 
|33-38| NC |OPEN 
|39-40| LEDA |LED-Anode
<span id="doc-section-4" className="armsom-section-anchor" />

## 5. Ressourcen {#resources}
<div class="cards">
    <a href="https://drive.google.com/file/d/13BqkwRQGyNxGWXQ_LBf9IrNkQIbPgAB4/view?usp=drive_link" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📚</i>
            </div>
            <div class="content">
                <h2>armom-10HD.dwg</h2>
            </div>
        </div>
    </a>
    <a href="https://drive.google.com/drive/folders/1thrBg90Zbeda20YROLaKWQCQYW65OX6S" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📜</i>
            </div>
            <div class="content">
                <h2>armsom-10HD.pdf</h2>
            </div>
        </div>
    </a>

</div>

<span id="doc-section-5" className="armsom-section-anchor" />

## 6. Kaufen Sie Muster {#purchase-samples}

ArmSoM Onlineshop: [https://www.armsom.org/product-page/armsom-display-10-hd](https://www.armsom.org/product-page/armsom-display-10-hd)
 
ArmSoM Aliexpress Online-Shop: [https://aliexpress.com/item/3256806439494827.html](https://aliexpress.com/item/3256806439494827.html) 

ArmSoM Taobao-Shop: [https://item.taobao.com/item.htm?id=770587380434](https://item.taobao.com/item.htm?id=770587380434)

OEM&ODM, bitte kontaktieren Sie: sales@armsom.org
