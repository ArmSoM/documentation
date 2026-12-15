---
title: "ArmSoM CM1 | RK3506J Dokumentation des industriellen Rechenmoduls"
image: /img/armsom-social-card.png
description: "ArmSoM-CM1 ist ein Produkt in Industriequalität mit dem RK3506J Tri-Core-Cortex-A7-Anwendungsprozessor. Es arbeitet in einem Temperaturbereich von -40°C bis 85°C und ist speziell für Industrie-Gateways, HMIs, SPS, tragbare POS-Systeme und Display-Steuerungsanwendungen für Haushaltsgeräte konzipiert."
keywords: [armsom, armsom-CM1, RK3506J Development Boards, RK3506J Core board, rockchip]
sidebar_label: "CM1"
sidebar_position: 5
slug: /armsom-cm1
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="armsom-cm1-and-cm1-io-development-kit" className="armsom-section-anchor" />

<ProductIntro model="cm1" title="ArmSoM-CM1 und CM1-IO Development Kit" />

<span id="product-introduction" className="armsom-section-anchor" />

## Produkteinführung {#11-product-introduction}

ArmSoM-CM1 ist ein Computer-on-Module (COM), das auf dem Rockchip RK3506J (Tri-Core Cortex-A7 + Single-Core Cortex-M0) basiert. Es verfügt über zahlreiche Peripherieschnittstellen wie SAI, USB2 OTG, RMII und CAN. Dieses Modul erfüllt die Mindestsystemanforderungen und verfügt über einen integrierten Typ-C-Strom- und Programmieranschluss, eine MIPI DSI-Anzeigeschnittstelle und einen SD-Kartenerweiterungssteckplatz.

Das ArmSoM-CM1-Kit besteht aus dem CM1-Modul gepaart mit der CM1-IO-Trägerplatine und bietet noch umfangreichere Peripherieressourcen: zwei 10/100-Ethernet-Anschlüsse, zwei USB2.0-Host-Anschlüsse, integriertes WLAN, MIPI DSI-Anzeigeschnittstelle, Kopfhöreranschluss, Mikrofoneingang und 72 GPIOs vom Kernmodul geroutet.

<figure className="armsom-doc-figure"><a href="/img/cm/armsom-cm1.jpg" target="_blank" rel="noopener noreferrer"><img src="/img/cm/armsom-cm1.jpg" alt="CM1 module and development kit" loading="lazy" /></a><figcaption>CM1 Modul und Entwicklungskit · Klicken Sie hier, um das Bild anzuzeigen</figcaption></figure>

Die Kit-Entwicklungssuite ArmSoM-CM1 bietet Folgendes **Full-Stack Linux Systementwicklungsdokumentation** und **Open-Source-Softwareressourcen**. Unternehmenskunden können das Kernmodul für die Endproduktentwicklung direkt erwerben. ArmSoM liefert **Kompletter Systemquellcode** (einschließlich Kernel-Anpassungspatches, Peripherietreiber und Toolchains) als Open-Source-Hardware, was die Produktentwicklungszyklen der Kunden erheblich beschleunigt.

Um die Effizienz der Unternehmensentwicklung zu maximieren und F&E-Zyklen zu verkürzen, integrieren wir Folgendes systematisch **Entwicklungsressourcen für den gesamten Lebenszyklus** Für Nutzer des Kernmoduls:

​1. **Hardware-Design-Assets**
- Referenzschaltpläne für Kernmodul/Trägerplatine (einschließlich Richtlinien für das Hochgeschwindigkeits-Signalintegritätsdesign)
- Mechanische Struktur 3D-Modelle (STEP-Format)
- Schlüsselkomponenten-Footprint-Bibliotheken
- Spezifikationen und Schnittstellendefinitionshandbücher für industrielle Steckverbinder

​2. **Software Delivery Suite**
- Vorab validierte Factory-System-Images (erstellt mit Buildroot)
- Cross-Compilation-Toolchain
- Board Support Package (BSP) und Gerätebaum-Konfigurationsvorlagen
- Modulares Entwicklungs-Framework für Peripherietreiber

## Anwendungsbereiche {#12-application-areas}

Der RK3506J findet breite Anwendung in verschiedenen Bereichen, darunter industrielle Steuerung, Displaysteuerung intelligenter Geräte, HMI (Mensch-Maschine-Schnittstelle) sowie industrielle Informations- und Datenverarbeitung.

<span id="product-hardware" className="armsom-section-anchor" />

## Hardwareinformationen {#hardware-information}

### CM1 Hardwareschnittstellen {#cm1-hardware-interfaces}

<figure className="armsom-doc-figure"><a href="/img/cm/armsom-cm1-front&back1.jpg" target="_blank" rel="noopener noreferrer"><img src="/img/cm/armsom-cm1-front&back1.jpg" alt="CM1 module interfaces" loading="lazy" /></a><figcaption>CM1 Modulschnittstellen · Klicken Sie, um das Bild anzuzeigen</figcaption></figure>

### CM1 Hardware-Spezifikationen {#cm1-hardware-specifications}

<table className="armsom-spec-table">
    <thead>
        <tr>
            <th>Kategorie</th>
            <th>Spezifikation</th>
            <th>Kategorie</th>
            <th>Spezifikation</th>
        </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th scope="row">SOC</th>
            <td><li>RockChip RK3506j</li></td>
            <th scope="row">CPU</th>
            <td><li>RK3506 Tri-Core-Cortex-A7-Prozessor und Single-Core-Cortex-M0</li></td>
        </tr>
        <tr>
            <th scope="row">GPU</th>
            <td><li>2D Grafik-Engine</li><li>Integrierte leistungsstarke 2D-Beschleunigungshardware</li></td>
            <th scope="row">Erinnerung</th>
            <td><li>256/512MB DDR3L</li></td>
        </tr>
        <tr >
            <th scope="row">Lagerung</th>
            <td><li>256/512MB NAND-Flash</li><li>Unterstützt die MicroSD-Kartenerweiterung</li></td>
            <th scope="row">Videoausgabe</th>
            <td><li>1 x MIPI DSI (2Spur, 1.5Gbps)</li></td>
        </tr>
        <tr>
            <th scope="row">40-PIN & 44-PIN</th>
            <td><li>Macht alle verbleibenden Funktionen des RK3506J-Chips verfügbar</li></td>
            <th scope="row">Knöpfe</th>
            <td><li>1x Maskrom-Taste (zum Aufrufen des Maskrom-Programmiermodus)</li></td>
        </tr>
        <tr>
            <th scope="row">Stromversorgung</th>
            <td><li>Typ-C 5V</li></td>
            <th scope="row">Betriebssystemunterstützung</th>
            <td><li>Offiziell unterstützt von Rockchip: Buildroot</li></td>
        </tr>
        <tr>
            <th scope="row">Abmessungen</th>
            <td><li>70 mm x 42mm</li></td>
            <th scope="row">Betriebstemperatur</th>
            <td><li>-40°C ~ 85°C</li></td>
        </tr>
    </tbody>
</table>

### CM1-IO-Hardwareschnittstelle {#cm1-io-hardware-interface}
![ArmSoM CM1-IO](/img/cm/armsom-cm1-io.jpg)

<div className="armsom-image-caption">ArmSoM CM1-IO</div>


### CM1-IO-Hardwarespezifikationen {#cm1-io-hardware-specifications}

<table className="armsom-spec-table">
    <thead>
        <tr>
            <th>Kategorie</th>
            <th>Spezifikation</th>
            <th>Kategorie</th>
            <th>Spezifikation</th>
        </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th scope="row">40-PIN & 44-PIN Buchsenleiste</th>
            <td><li>Erweitert die verbleibenden Kernmodulfunktionen</li></td>
            <th scope="row">40-PIN-Header</th>
            <td><li>Teilweise Pin-kompatibel mit dem 40-Pin des Raspberry Pi zum Anschluss umfangreicher Zubehörperipheriegeräte</li><li>Unterstützt UART/SPI/I2C/I2S/PWM/5V Power/3.3V Power</li></td>
        </tr>
        <tr>
            <th scope="row">USB Schnittstellen</th>
            <td><li>1 × Typ C (nur Stromversorgung und Programmierung)</li>
            <li>2 × USB2.0 HOST</li></td>
            <th scope="row">Vernetzung</th>
            <td><li>2 × 10/100 Ethernet-Ports</li><li>1 × WiFi5/BT4.2</li></td>
        </tr>
        <tr>
            <th scope="row">Audio</th>
            <td><li>1 × Audio-Buchse (Kopfhörer/Mikrofon)</li></td>
            <th scope="row">12-PIN-Header</th>
            <td><li>Unterstützt RS485/CAN/MICIN/SPK</li></td>
        </tr>
        <tr>
            <th scope="row">Stromversorgung</th>
            <td><li>Typ-C 5V</li><li>DC 12V Buchse</li></td>
            <th scope="row">Betriebssystemunterstützung</th>
            <td><li>Offiziell unterstützt von Rockchip: Buildroot</li></td>
        </tr>
        <tr>
            <th scope="row">Abmessungen</th>
            <td><li>100 mm x 70mm</li></td>
            <th scope="row">Betriebstemperatur</th>
            <td><li>-40°C ~ 85°C</li></td>
        </tr>
    </tbody>
</table>

### RK3506j Blockdiagramm {#rk3506j-block-diagram}
<details>
    <summary>
      RK3506j Blockdiagramm
    </summary>
        <img
  src="/img/forge/rk3506j.png"
  alt="rk3506j block diagram"
  className="session-details-live-video"/>
</details>

### Pin-Definitionen {#pin-definitions}

<details>
    <summary>
     40-PIN-Header
    </summary>
       
<div className='gpio_style'>  

| GPIO Nummer |  Funktion  |   Pin    |  Pin     |  Funktion  | GPIO Nummer |  
 :-----------: | :-------------: | :--------: | :--------: | :--------: | :------------: |   
|             |   +3.3V   | <div className='red'>1</div>  |  <div className='red'>2</div>   |   +5.0V  |             |  
|     4     |   RM_IO4/SAI0_SDI0/GPIO0_A4_d| <div className='green'>3</div>  |  <div className='red'>4</div>   |   +5.0V    |           |             |
|     5     | RM_IO5/SAI0_SDI1/GPIO0_A5_d  |  <div className='green'>5</div>  | <div className='black'>6</div>  |    GND    |           |             |
|59|DSMC_SLV_RDYN/RM_IO31/UART5_RX_M1<br/>FLEXBUS0_D0/DSMC_CSN3/VO_LCDC_D0<br/>GPIO1_D3_d |  <div className='green'>7</div>  | <div className='green'>8</div>  |<div className='orange-txt'>UART0_TX</div>RM_IO22/JTAG_TCK_M1/GPIO0_C6_u   |     22      |
||GND|  <div className='black'>9</div>  | <div className='green'>10</div> |<div className='orange-txt'>UART0_RX</div>RM_IO23/JTAG_TMS_M1/GPIO0_C7_u  |     23  |
|58|DSMC_SLV_CSN0/RM_IO30/UART5_TX_M1<br/>FLEXBUS0_D1/DSMC_CSN2/VO_LCDC_D1<br/>GPIO1_D2_d| <div className='green'>11</div>  |<div className='green'>12</div>|GPIO1_D1_d/DSMC_SLV_D7<br/>RM_IO29UART5_RTSN_M1/DSM_AUD_LP_M0<br/>FLEXBUS0_D2/DSMC_DQS1/VO_LCDC_D2|57|
| 52 |DSMC_SLV_D2/FLEXBUS0_D7<br/>DSMC_D11/VO_LCDC_D7<br/>GPIO1_C4_d | <div className='green'>13</div>  | <div className='green'>14</div> |GPIO1_C5_d<br/>DSMC_SLV_D3/FLEXBUS0_D6<br/>DSMC_D12/VO_LCDC_D6|53|
|51  |DSMC_SLV_D1/RM_IO28/SAI2_SDO_M1<br/>FLEXBUS1_CSN_M5/FLEXBUS0_D8<br/>DSMC_D10/VO_LCDC_D8<br/>GPIO1_C3_d | <div className='green'>15</div>  | <div className='green'>16</div> |GPIO1_C2_d<br/>DSMC_SLV_D0/RM_IO27SAI2_SDI_M1<br/>FLEXBUS0_CSN_M5/DSM_AUD_RP_M0<br/>FLEXBUS0_D9/DSMC_D9/VO_LCDC_D9| 50 |
|  |  +3.3V | <div className='red'>17</div> | <div className='green'>18</div> |GPIO1_C1_d/DSMC_SLV_DQS0/SAI2_MCLK_M1<br/>FLEXBUS1_CSN_M4/DSM_AUD_RN_M0<br/>FLEXBUS0_CLK/DSMC_D8/VO_LCDC_D10    |  49 |
| 48 |DSMC_SLV_CLK/FLEXBUS0_CSN_M4<br/>DSMC_INT1/FLEXBUS1_CLK<br/>DSMC_RESETN/VO_LCDC_D11<br/>GPIO1_C0_d| <div className='green'>19</div>  | <div className='green'>20</div> |SARADC_IN2/GPIO4_B2_z| 138  |
| 46 |FLEXBUS0_CSN_M3/FLEXBUS0_D11<br/>FLEXBUS1_D14/DSMC_CSN0<br/>VO_LCDC_D13/GPIO1_B6_d| <div className='green'>21</div>  | <div className='green'>22</div> |GPIO1_B7_d<br/>FLEXBUS1_CSN_M3/FLEXBUS0_D10<br/>FLEXBUS1_D15/DSMC_RDYN/VO_LCDC_D1 | 47  |
| 44 |FLEXBUS0_CSN_M2/FLEXBUS0_D13<br/>FLEXBUS1_D12/DSMC_D6<br/>VO_LCDC_D15GPIO1_B4_d| <div className='green'>23</div>  | <div className='green'>24</div> |GPIO1_B5_d<br/>FLEXBUS1_CSN_M2/FLEXBUS0_D12<br/>FLEXBUS1_D13/DSMC_D7/VO_LCDC_D14 | 45 |
| |  GND | <div className='black'>25</div>  | <div className='green'>26</div> |GPIO1_B3_d<br/>RM_IO26/SAI2_LRCK_M1FLEXBUS1_CSN_M1<br/>FLEXBUS0_D14/FLEXBUS1_D11<br/>DSMC_INT3/VO_LCDC_D16|     43      |
|  41 |RM_IO24/UART5_CTSN_M1<br/>FLEXBUS1_CSN_M0/FLEXBUS1_D9<br/>DSMC_CSN1/VO_LCDC_D184<br/>GPIO1_B1_d|  <div className='green'>27</div>  | <div className='green'>28</div> |GPIO1_B2_d<br/>RM_IO25/SAI2_SCLK_M1FLEXBUS0_CSN_M1<br/>FLEXBUS0_D15/FLEXBUS1_D10<br/>DSMC_INT2/VO_LCDC_D17| 42 |
|40  |FLEXBUS0_CSN_M0/FLEXBUS1_D8<br/>DSMC_D5/VO_LCDC_D19<br/>GPIO1_B0_d| <div className='green'>29</div>  | <div className='black'>30</div> |    GND     |           |
|38 |FLEXBUS1_D6/DSMC_D3<br/>VO_LCDC_D21/GPIO1_A6_d| <div className='green'>31</div>  | <div className='green'>32</div> |GPIO1_A7_d/FLEXBUS1_D7<br/>DSMC_D4/VO_LCDC_D20|    39     |
| 37  |FLEXBUS1_D5/DSMC_D2VO_LCDC_D22<br/>GPIO1_A5_d| <div className='green'>33</div>  | <div className='black'>34</div> |    GND     |      |
| 35  |FLEXBUS1_D3/DSMC_D0/VO_LCDC_CLK<br/>GPIO1_A3_d| <div className='green'>35</div>  | <div className='green'>36</div> |GPIO1_A4_d/FLEXBUS1_D4<br/>DSMC_D1/VO_LCDC_D23   |    36      |
|33 |DSMC_SLV_INT/DSMC_INT0<br/>FLEXBUS1_D1/DSMC_CLKN<br/>VO_LCDC_VSYNC/GPIO1_A1_d | <div className='green'>37</div>  | <div className='green'>38</div> |GPIO1_A2_d/FLEXBUS1_D2<br/>DSMC_DQS0/VO_LCDC_HSYNC|     34     |
| |  GND | <div className='black'>39</div>  | <div className='green'>40</div> |GPIO1_A0_d/FLEXBUS1_D0<br/>DSMC_CLKP/VO_LCDC_DEN|     32     |

</div>  
</details>

<details>
    <summary>
    12-PIN-Header
    </summary>

| Pin  | Aufgabe   | Beschreibung                  | Pin  | Aufgabe   | Beschreibung                  |
    :--------: | :---------: | :--------: |  :--------: |  :--------: |  :--------: | 
| 1    | RS485_A      | RS485-Differenzsignal (+) | 2    | RS485_B      | RS485-Differenzsignal (-) |
| 3    | CAN_L        | CAN Bus-Differenzsignal (niedrig) | 4    | CAN_H        | CAN Bus-Differenzsignal (hoch) |
| 5    | GND          | Systemerde              | 6    | VBAT_RTC    | RTC-Echtzeituhr-Batterieeingang |
| 7    | MICIN_P      | Mikrofoneingang (+) (Differenz) | 8    | MICIN_N      | Mikrofoneingang (-) (Differenz) |
| 9    | MICIN_P      | Mikrofoneingang (+) (Alternativkanal) | 10   | MICIN_N      | Mikrofoneingang (-) (Alternativkanal) |
| 11   | SPK_P        | Lautsprecherausgang (+) (Differenz) | 12  | SPK_N        | Lautsprecherausgang (-) (Differenz) |
</details>

### FLEXBUS {#flexbus}
<details>
    <summary>
    FLEXBUS-Korrespondenz
    </summary>

| J8002-Pin | Aufgabe  |    GPIO Nummer     | FlexBUS0 |
 :--------: | :---------: | :--------: |  :--------: | 
| 1~8  | DSMC_* / FLEXBUS1_D0~D7  | GPIO1_A0~A7 | Nur Eingabe       |
| 9    | DSMC_D5 / FLEXBUS1_D8    | GPIO1_B0    | FLEXBUS0_CSN_M0  |
|11    | CAN1_TX / FLEXBUS1_D10   | GPIO1_B2    | FLEXBUS0_D15
|12~16 | CAN1_RX … DSMC_RDYN      | GPIO1_B3~B7 | FLEXBUS0_D14~D10 |
|18    | DSM_AUD_RN               | GPIO1_C1    | FLEXBUS0_CLK     |
|19    | DSM_AUD_RP               | GPIO1_C2    | FLEXBUS0_D9      |
|20~24 | MIPI_DSI_TE ~ RMII1_RSTn | GPIO1_C3~C7 | FLEXBUS0_D8~D4   |
|25    | USB20_OTG1_DRV_H         | GPIO1_D0    | FLEXBUS0_D3      |
|26    | UART4_RTSN               | GPIO1_D1    | FLEXBUS0_D2      |
|27    | UART4_RX                 | GPIO1_D2    | FLEXBUS0_D1      |
|28    | UART4_TX                 | GPIO1_D3    | FLEXBUS0_D0      |
</details>

Wir waren schon immer davon überzeugt, dass die besten Produkte aus intensiven Gesprächen mit Benutzern entstehen. Vielen Dank an einen Praktiker in unserer Open-Source-Community, der in unserer ArmSoM-CM1-Dokumentation verbesserungswürdige Bereiche erkannt und diese proaktiv erstellt hat 
[ArmSoM CM1 – Claude Code-Plugin](https://github.com/savaughn/armsom) Für uns ist es für Benutzer einfacher, die FLEXBUS-Zuordnung in ArmSoM-CM1 klar zu verstehen.

<span id="product-resources" className="armsom-section-anchor" />

## Entwicklungsressourcen {#development-resources}

### SDK-Quellcode {#sdk-source-code}
<div class="cards">
    <a href="https://github.com/ArmSoM/rk3506-rkr4.2-sdk" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📚</i>
            </div>
            <div class="content">
                <h2>Quellcode</h2>
                <p>Linux für ARM-Entwicklungsboards</p>
            </div>
        </div>
    </a>
</div>

<span id="flash-images" className="armsom-section-anchor" />

### Offizielle Bilder {#official-images}

Das ArmSoM-Team verwendet Buildroot als Grundlage für das offizielle Betriebssystem CM1. [Wie flashe ich das Systemabbild?](/getting-start/flash-img)📤

Die folgenden Systeme wurden von ArmSoM getestet und validiert:

Cloud-Drive-Adresse:

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Google Drive-Link</span>
</a>

| Logo | Beschreibung | Herunterladen|
|:--------: | :---------: | :--------: |
|Buildroot | **buildroot für CM1:** <br/> Linux Kernel 6.1, unterstützt RT-Thread 4.1, <br/> Unterstützung von Bare-Metal-Programmen, Unterstützung von heterogenem Multi-Core-AMP, <br/> Preempt-RT/Xenomai-Echtzeit-Patches, <br/> leichtes UI-Framework LVGL. |[Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Hardware-Ressourcen {#hardware-resources}

Holen Sie sich CM1 Schaltpläne, DXF-Dateien und andere Hardwareressourcen.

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
                <h2>CM1 SCH</h2>
            </div>
        </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>CM1 2D Zeichnung</h2>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>CM1 Referenz-Designator-Karte</h2>
        </div>
    </div>
</a>
</div>

<span id="product-manual" className="armsom-section-anchor" />

## Benutzerhandbuch {#user-manual}

:::tip

Im folgenden Text wird CM1 Kit verwendet, um CM1+CM1-IO darzustellen

:::

<span id="flash-tools" className="armsom-section-anchor" />

### Werkzeugvorbereitung {#tool-preparation}

Für das Kit benötigen Sie ein Netzteil. Wählen Sie zum Starten entweder den integrierten NAND-Speicher oder eine microSD-Karte. Das weitere Zubehör richtet sich nach dem Einsatz.

| Einsatz | Benötigte Ausstattung |
| --- | --- |
| Stromversorgung | CM1 + CM1-IO V1.1 und ein Netzteil (12 V DC, 2 A) mit Hohlstecker mit 5,5 mm Außendurchmesser, passend zum 2,0-mm-Mittelstift der Buchse. |
| Integrierten NAND-Speicher beschreiben | Verbinden Sie den USB-C-Anschluss von CM1 über ein USB-C-Datenkabel mit einem Computer. Lassen Sie die Stromversorgung während des Schreibens angeschlossen. |
| Von microSD starten | Eine microSD-Karte (TF) mit mindestens 8 GB und Class 10 oder höher sowie ein Kartenleser. |
| Optionales Zubehör | Für die serielle Konsole eignet sich ein USB-TTL-Adapter. Weiteres Zubehör nach Bedarf: Ethernet-Kabel, LCD, Audiokabel für den 0,8-mm-Anschluss oder 3,5-mm-Kopfhörer. |

ArmSoM hat folgende SanDisk-Karten getestet: 32 GB microSD für die Entwicklung, 32 GB für Dashcams oder Überwachung im Dauerbetrieb, 8 GB Class 10 und 128 GB Class 10 microSDXC (48 MB/s).

#### Zubehör {#accessories}

Unser offizielles Zubehör für das ArmSoM-CM1 Kit soll Ihnen dabei helfen, die beste Leistung Ihres Computers zu erzielen.

<div class="cards">
<a href="./armsom-display-7-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-7hd.png')} alt="ArmSoM Display 7 HD"/>
    </div>
    <div class="card-content">
        <h2>Anzeige-7-hd</h2>
        <p>Ein 7-Zoll-Touchscreen-Display, das für interaktive Projekte wie Unterhaltungssysteme und Informations-Dashboards geeignet ist.</p>
    </div>
</div>
</a>
</div>

### Stromversorgung {#power-supply}

Schließen Sie beim Einsatz des Kits das 12-V-Gleichstromnetzteil an die DC-Hohlbuchse der CM1-IO-Trägerplatine an. Beim einzelnen CM1-Modul ist die Versorgung mit 5 V über dessen USB-C-Anschluss möglich.

### Flash-Optionen {#selection-of-burning-method}

<FlashOptions model="cm1" />

## Schnittstellen- und Leistungstests {#interface-usage}

Wenn Sie das CM1 Kit zum ersten Mal verwenden, machen Sie sich bitte mit den einzelnen Produkten vertraut [Hardware-Schnittstelle](#cm1-io-hardware-interface).

Wenn Sie in Buildroot als `root` angemeldet sind, lassen Sie bei den folgenden Befehlen `sudo` weg.

### Debug-Port {#debug-port}


<img src="/img/cm/armsom-cm1-debug.png" alt="CM1-IO USB to TTL serial connection" width="400" style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

Schließen Sie das serielle USB-Kabel wie unten gezeigt an:

| CM1-IO       | verbinden  | Hafen |
| --------------- | ----- | ------ |
| **GND** (Pin 6) | ---> | GND |
| **TX** (Pin 8)  | ---> | RX |
| **RX** (Pin 10) | ---> | TX |

Der PC kann zum ADB-Debugging auch an die Typ-C-Schnittstelle angeschlossen werden

### gmac {#gmac}

1. Stecken Sie zunächst ein Ende des Ethernet-Kabels in die Ethernet-Schnittstelle des CM1-Kits, verbinden Sie das andere Ende des Kabels mit dem Router und stellen Sie sicher, dass das Netzwerk frei ist
2. Nachdem das System gestartet ist, weist es der Ethernet-Karte automatisch über DHCP eine IP-Adresse zu, ohne dass eine weitere Konfiguration erforderlich ist
3. Der Befehl zum Anzeigen von IP-Adressen im Linux-System von CM1 Kit lautet wie folgt
```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
2: can0: <NOARP,ECHO> mtu 16 qdisc noop state DOWN group default qlen 10
    link/can
3: eth0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether 16:b1:42:f4:f6:69 brd ff:ff:ff:ff:ff:ff
4: eth1: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether 32:81:2f:73:98:c8 brd ff:ff:ff:ff:ff:ff
5: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether cc:64:1a:61:e9:b5 brd ff:ff:ff:ff:ff:ff
```

4. Verwenden Sie das Ping-Tool, um festzustellen, ob eine Netzwerkverbindung besteht.

Der Befehl zum Testen der Netzwerkkonnektivität lautet wie folgt. Der Ping-Befehl kann durch Drücken der Tastenkombination Strg+C unterbrochen werden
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

### WIFI {#wifi}

#### WIFI-Station {#wifi-station}

Der Wi-Fi-Station-Modus ist ein Betriebsmodus, der es einem Wi-Fi-Gerät ermöglicht, eine Verbindung zu einem Wi-Fi-Netzwerk herzustellen und mit anderen Geräten zu kommunizieren.

<details className="armsom-terminal-details">
<summary>Vollständige Befehle und Terminalausgabe anzeigen</summary>

```bash
armsom@armsom:~$ sudo ifconfig wlan0 up #Open wlan0
armsom@armsom:~$ ifconfig -a
armsom@armsom:~$ ifconfig -a
can0 Link encap:UNSPEC HWaddr 00-00-00-00-00-00-00-00-00-00-00-00-00-00-00-00
NOARP MTU:16 Metric:1
RX packets:0 errors:0 dropped:0 overruns:0 frame:0
TX packets:0 errors:0 dropped:0 overruns:0 carrier:0
collisions:0 txqueuelen:10
RX bytes:0 (0.0 B) TX bytes:0 (0.0 B)
Interrupt:45

eth0 Link encap:Ethernet HWaddr 9E:3C:0C:CC:4D:1D
UP BROADCAST MULTICAST MTU:1500 Metric:1
RX packets:0 errors:0 dropped:0 overruns:0 frame:0
TX packets:0 errors:0 dropped:0 overruns:0 carrier:0
collisions:0 txqueuelen:1000
RX bytes:0 (0.0 B) TX bytes:0 (0.0 B)
Interrupt:54 Base address:0x2000

eth1 Link encap:Ethernet HWaddr A2:3C:0C:CC:4D:1D
UP BROADCAST MULTICAST MTU:1500 Metric:1
RX packets:0 errors:0 dropped:0 overruns:0 frame:0
TX packets:0 errors:0 dropped:0 overruns:0 carrier:0
collisions:0 txqueuelen:1000 RX bytes:0 (0.0 B) TX bytes:0 (0.0 B)
Interrupt:56 Base address:0x2000

lo Link encap:Local Loopback
inet addr:127.0.0.1 Mask:255.0.0.0
UP LOOPBACK RUNNING MTU:65536 Metric:1
RX packets:578 errors:0 dropped:0 overruns:0 frame:0
TX packets:578 errors:0 dropped:0 overruns:0 carrier:0
collisions:0 txqueuelen:1000
RX bytes:28940 (28.2 KiB) TX bytes:28940 (28.2 KiB)

wlan0 Link encap:Ethernet HWaddr CC:64:1A:61:E8:19
BROADCAST MULTICAST MTU:1500 Metric: 1
RX packets: 0 errors: 0 dropped: 0 overruns: 0 frame: 0
TX packets: 0 errors: 0 dropped: 0 overruns: 0 carrier: 0
collisions: 0 txqueuelen: 1000
RX bytes: 0 (0.0 B) TX bytes: 0 (0.0 B)
armsom@armsom:~$ connmanctl #Enter the Wi-Fi console
connmanctl> enable wifi #Enable Wi-Fi, enabled by default
connmanctl> agent on #Turn on the agent
connmanctl> scan wifi #Turn on Wi-Fi scanning, supports multiple scans
connmanctl> services #List scanned Wi-Fi networks
connmanctl> services
 TP-Link_210A         wifi_cc641a61e819_54502d4c696e6b5f32313041_managed_psk
    lulu                 wifi_cc641a61e819_6c756c75_managed_psk
    Triductor_5GAp       wifi_cc641a61e819_547269647563746f725f35474170_managed_none
    OrayBox-2.4G-FD5C    wifi_cc641a61e819_4f726179426f782d322e34472d46443543_managed_none
    R4R-2G               wifi_cc641a61e819_5234522d3247_managed_psk
                         wifi_cc641a61e819_hidden_managed_psk
    R3mini_Router2G      wifi_cc641a61e819_52336d696e695f526f757465723247_managed_psk
    R4R-5G               wifi_cc641a61e819_5234522d3547_managed_psk
    lulu_5G              wifi_cc641a61e819_6c756c755f3547_managed_psk
    OrayBox-5G-FD5C      wifi_cc641a61e819_4f726179426f782d35472d46443543_managed_none
    ydtx                 wifi_cc641a61e819_79647478_managed_psk
    Tri_Mesh_FH_         wifi_cc641a61e819_5472695f4d6573685f46485f_managed_psk
    Triductor_2GAp       wifi_cc641a61e819_547269647563746f725f32474170_managed_none
    R3mini_Router5G      wifi_cc641a61e819_52336d696e695f526f757465723547_managed_psk
    DIRECT-a4-HP M227f LaserJet wifi_cc641a61e819_4449524543542d61342d4850204d32323766204c617365724a6574_managed_psk
    CFG_2G               wifi_cc641a61e819_4346475f3247_managed_psk
                         wifi_cc641a61e819_hidden_managed_none
    Kingstar-Lo          wifi_cc641a61e819_4b696e67737461722d4c6f_managed_psk
    jachunfree_5         wifi_cc641a61e819_6a616368756e667265655f35_managed_psk
    ChinaNet-mbCu-5G     wifi_cc641a61e819_4368696e614e65742d6d6243752d3547_managed_psk
    HH-V-1               wifi_cc641a61e819_48482d562d31_managed_psk
    ChinaNet-2MNZ        wifi_cc641a61e819_4368696e614e65742d324d4e5a_managed_psk
    ChinaNet-AtTi        wifi_cc641a61e819_4368696e614e65742d41745469_managed_psk
    ChinaNet-mbCu        wifi_cc641a61e819_4368696e614e65742d6d624375_managed_psk
    recynova             wifi_cc641a61e819_726563796e6f7661_managed_psk
    DIRECT-sk-HUAWEI PixLab X1 wifi_cc641a61e819_4449524543542d736b2d485541574549205069784c6162205831_managed_psk
    ChinaNet-AtTi-5G     wifi_cc641a61e819_4368696e614e65742d417454692d3547_managed_psk
    recynova-5G          wifi_cc641a61e819_726563796e6f76612d3547_managed_psk
    Eureka-office        wifi_cc641a61e819_457572656b612d6f6666696365_managed_psk
    BTWIFI6-042426       wifi_cc641a61e819_425457494649362d303432343236_managed_psk
    Eureka-guest         wifi_cc641a61e819_457572656b612d6775657374_managed_psk
    ACCO-TEST            wifi_cc641a61e819_4143434f2d54455354_managed_psk
    Kingstar-Lo-5G       wifi_cc641a61e819_4b696e67737461722d4c6f2d3547_managed_psk
    jachun_link5g        wifi_cc641a61e819_6a616368756e5f6c696e6b3567_managed_psk
    ChinaNet-Ns24        wifi_cc641a61e819_4368696e614e65742d4e733234_managed_psk
    CMCC-YM6M            wifi_cc641a61e819_434d43432d594d364d_managed_none
```

</details>
Verwenden Sie in der gescannten WLAN-Liste connect XXXX, um eine Verbindung herzustellen.

```bash
connmanctl> connect wifi_cc641a61e819_79647478_managed_psk
connmanctl> exit #Exit the terminal.
```
Verwenden Sie nach erfolgreicher Verbindung den Befehl ifconfig, um die von wlan0 erhaltene IP-Adresse anzuzeigen.

```bash
armsom@armsom:~$ ping www.baidu.com
```

### BT {#bt}

**1. Bluetooth anzeigen**

```bash
armsom@armsom:~$ hciconfig -a
hci0:   Type: Primary  Bus: USB
        BD Address: CC:64:1A:61:E9:B6  ACL MTU: 1021:6  SCO MTU: 255:12
        UP RUNNING
        RX bytes:824 acl:0 sco:0 events:63 errors:0
        TX bytes:2289 acl:0 sco:0 commands:63 errors:0
        Features: 0xff 0xff 0xff 0xfa 0xdb 0xbf 0x7b 0x87
        Packet type: DM1 DM3 DM5 DH1 DH3 DH5 HV1 HV2 HV3
        Link policy: RSWITCH HOLD SNIFF PARK
        Link mode: PERIPHERAL ACCEPT
        Name: 'BlueZ 5.77'
        Class: 0x000414
        Service Classes: Unspecified
        Device Class: Audio/Video, Loudspeaker
        HCI Version: 5.2 (0xb)  Revision: 0xddc8
        LMP Version: 5.2 (0xb)  Subversion: 0x1141
        Manufacturer: Realtek Semiconductor Corporation (93)
```
**Bluetoothctl**
```bash
armsom@armsom:~$ bluetoothctl
```
**Geben Sie den folgenden Befehl ein, um eine Verbindung herzustellen**
```bash
[bluetooth]# power on
[bluetooth]# agent on
[bluetooth]# default-agent
[bluetooth]# scan on
[bluetooth]# pair yourDeviceMAC
```

### USB {#usb}

**USB Speicher**
1. Stecken Sie zunächst das USB-Flash-Laufwerk oder die USB tragbare Festplatte in die USB-Schnittstelle des CM1-Kits
2. Wenn Sie die Ausgabe von sdX durch Ausführen des folgenden Befehls sehen können, bedeutet dies, dass die Erkennung des Laufwerks USB erfolgreich war
```
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0  122880000 sda
```
3. Mit dem Befehl „mount“ kann ein Laufwerk USB in/mnt gemountet werden. Anschließend können die Dateien auf dem Laufwerk USB angezeigt werden

```
armsom@armsom:~$ sudo mount /dev/sda1 /mnt
```

4. Nach der Montage können Sie die verwenden `df - h` Befehl zum Anzeigen der Kapazitätsnutzung und der Montagepunkte des USB-Flash-Laufwerks

```
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /mnt
```

### Audio {#audio}

<figure className="armsom-doc-figure"><a href="/img/cm/armsom-cm1-sound.png" target="_blank" rel="noopener noreferrer"><img src="/img/cm/armsom-cm1-sound.png" alt="CM1-IO audio wiring" loading="lazy" /></a><figcaption>CM1-IO-Audioverkabelung · Klicken Sie, um das Bild anzuzeigen</figcaption></figure>
Überprüfen Sie die Soundkarte im System.

```bash
armsom@armsom:~$ aplay -l
**** List of PLAYBACK Hardware Devices ****
card 0: rockchiprk730 [rockchip-rk730], device 0: dailink-multicodecs HiFi-0 [dailink-multicodecs HiFi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
```

Tonaufnahme
```bash
arecord -D hw:0,0 -f S16_LE -t wav -c2 -r 16000 -d 5 /userdata/t.wav
```

Wiedergabe
```bash
aplay /userdata/t.wav
```

## Erklärung zur Produktlebensdauer {#product-longevity-statement}

ArmSoM-CM1 wird mindestens bis Juli 2035 produziert.

## Kaufen Sie Muster {#purchase-samples}

ArmSoM Unabhängige Site: [https://item.taobao.com/item.htm?ft=t&id=965592864051](https://item.taobao.com/item.htm?ft=t&id=965592864051)

ArmSoM Offizieller AliExpress-Shop:

ArmSoM Offizieller Taobao-Shop: [https://item.taobao.com/item.htm?ft=t&id=965592864051](https://item.taobao.com/item.htm?ft=t&id=965592864051)

Für OEM und ODM wenden Sie sich bitte an: sales@armsom.org

## Wichtige Hinweise {#important-notes}

:::caution [Schutz vor elektrostatischer Entladung (ESD).]
1. Tragen Sie vor der Handhabung des Geräts immer ein antistatisches Armband oder treffen Sie ESD-Vorkehrungen, um Schäden zu vermeiden.
2. Die Montage sollte in einer ESD-kontrollierten Umgebung erfolgen. Vermeiden Sie den Betrieb unter trockenen und feuchten Bedingungen.
3. Bewahren Sie das Gerät bei Nichtgebrauch in einer antistatischen Tasche in einer temperaturkontrollierten Umgebung mit geringer Luftfeuchtigkeit auf.
4. Vermeiden Sie beim Umgang mit dem Gerät Reibung oder Kollisionen, um die Entstehung statischer Elektrizität zu verhindern.
5. Fassen Sie das Gerät an den Kanten an und vermeiden Sie direkten Kontakt mit Chips auf der Hauptplatine.
6. Stecken Sie keine Kabel oder andere Geräte ein oder aus, während das System eingeschaltet ist, um Schäden durch Stromstöße zu vermeiden.
7. Bevor Sie die Erweiterungsschnittstellen GPIO/MIPI ein-/ausstecken, schalten Sie das Gerät aus und ziehen Sie das Netzkabel ab.

:::

:::danger [Wärmemanagement]

Ohne wirksame Kühlmaßnahmen kann die Oberflächentemperatur des Haupt-SoC 60°C überschreiten. Vermeiden Sie direkten Kontakt mit dem SoC und den umgebenden Leistungsinduktivitäten, um Verbrennungen zu vermeiden. Sorgen Sie während des Betriebs für ausreichende Belüftung rund um das Gerät. Stellen Sie den SBC nicht in direktes Sonnenlicht. Es wird empfohlen, den Beamten zu verwenden [Lüfter- und Kühlkörper-Kit](./sige-active-cooling-kit) oder [DIY-Koffer](./sige-diy-case1)oder geeignete Kühllösungen von Drittanbietern, um eine optimale thermische Leistung zu gewährleisten.

:::
