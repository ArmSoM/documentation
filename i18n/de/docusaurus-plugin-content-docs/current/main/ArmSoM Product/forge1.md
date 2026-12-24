---
title: "ArmSoM Forge1 RK3506J – Linux-Images und Handbuch"
description: "Buildroot-Images für SD oder NAND auswählen, den RK3506J-Gerätebaum im Linux-Hauptzweig finden und Kernelversion und Netzwerkanschlüsse prüfen."
keywords: [ArmSoM, Forge1, RK3506J, Linux, Buildroot, Device Tree]
sidebar_label: "Forge1"
sidebar_position: 10
slug: /armsom-forge1
image: /img/forge/armsom-forge1.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import SdkSourceCards from '@site/src/components/SdkSourceCards';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="forge1-product-introduction" className="armsom-section-anchor" />

<ProductIntro model="forge1" title="ArmSoM Forge1 – Hardware und Linux" />

[Technische Daten und Anschlussplan](https://www.armsom.org/de/armsom-forge1) · [Mainline-Linux und das ArmSoM SDK](#linux-support) · [Images herunterladen](#flash-images)

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Übersicht   {#overview}
Forge1​​ ist ein Produkt in Industriequalität, das auf dem RK3506J Triple-Core-Cortex-A7-Anwendungsprozessor​​ basiert. Es arbeitet in einem Temperaturbereich von -40⟧℃ bis 85℃​​ und ist speziell für Industrie-Gateways, HMIs (Mensch-Maschine-Schnittstellen), SPS (speicherprogrammierbare Steuerungen), tragbare POS-Geräte (Point-of-Sale) und Anzeige-/Steuerungsanwendungen für Haushaltsgeräte konzipiert.

Die eingebettete 2D-Hardware-Engine und die Display-Ausgabe-Engine minimieren den CPU-Overhead, um anspruchsvolle Anforderungen an die Grafikwiedergabe zu erfüllen.

Mit einem umfassenden Satz an Peripherieschnittstellen – darunter RS485, USB2, RMII (Reduced Media Independent Interface), CAN (Controller Area Network), DSMC (Digital Signal Microcontroller), Flexbus und mehr – erfüllt es vielfältige Anwendungsentwicklungsanforderungen und reduziert gleichzeitig die Hardwarekomplexität und Entwicklungskosten.

![ArmSoM-Forge1](/img/forge/forge1-banner-en.jpg)

<div className="armsom-image-caption">ArmSoM-Forge1</div>

## Forge1 Benutzerhandbuch {#forge1-user-manual}

<a href="#product-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>Forge1 Benutzerhandbuch</h2>
            <p>So starten Sie mit Ihrem Forge1</p>
        </div>
    </div>
</a>

<span id="doc-section-2" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Hardwareinformationen   {#hardware-information}

### Hardware-Schnittstellen   {#hardware-interfaces}
![armsom-forge1-front-back](/img/forge/armsom-forge1-layout.jpg)  

<div className="armsom-image-caption">armsom-forge1-vorne-hinten</div>


### Hardware-Spezifikationen   {#hardware-specifications}

<table>  
    <thead>  
        <tr>  
            <th>Kategorie</th>  
            <th>Spezifikationen</th>  
        </tr>  
    </thead>  
    <tbody align="left">  
        <tr>  
            <th>SoC</th>
            <th><li>Rockchip RK3506J</li></th>
        </tr>  
        <tr>  
            <th>CPU</th>  
            <th><li>RK3506 Triple-Core-Cortex-A7-Prozessor</li></th>  
        </tr>  
        <tr>  
            <th>GPU</th>  
            <th><li>2D Grafik-Engine</li><li>Eingebettete leistungsstarke 2D-Beschleunigungshardware</li></th>  
        </tr>  
        <tr>  
            <th>Erinnerung</th>  
            <th><li>512MB DDR3L</li></th>  
        </tr>  
        <tr>  
            <th>Lagerung</th>  
            <th><li>512MB NAND</li><li>Unterstützt die MicroSD-Kartenerweiterung</li></th>  
        </tr>  
        <tr>  
            <th>Vernetzung</th>  
            <th><li>2 × 100M Ethernet</li></th>  
        </tr>  
        <tr>  
            <th>Videoausgabe</th>  
            <th><li>1 x MIPI DSI (2Spur 1.5Gbps)</li></th>  
        </tr>  
        <tr>  
            <th>Audio</th>  
            <th><li>1 × Lautsprecher</li><li>1 × MIC</li></th>  
        </tr>  
        <tr>  
            <th>USB Schnittstellen</th>  
            <th><li>1 × Typ C (nur Stromversorgung und Programmierung)</li>  
            <li>1 × USB2.0 HOST</li></th>  
        </tr>  
        <tr>  
            <th>40-PIN</th>  
            <th><li>Teilweise kompatibel mit Raspberry Pi 40-Pin für Peripherieanbindung</li><li>Unterstützt UART/SPI/I2C/I2S/PWM/5V Power/3.3V Power</li></th>  
        </tr>  
        <tr>  
            <th>Stromversorgung</th>  
            <th><li>DC IN 12V/1A</li><li>Typc 5V/2A</li></th>  
        </tr>  
        <tr>  
            <th>Knöpfe</th>  
            <th><li>1x Maskrom-Taste (wechselt in den Maskrom-Blinkmodus)</li></th>  
        </tr>  
        <tr>  
            <th>OS</th>  
            <th><li>Offiziell unterstützt von Rockchip: Buildroot</li><li>Andere Bilder: Ubuntu, Debian, Armbian</li></th>
        </tr>  
        <tr>  
            <th>Abmessungen</th>  
            <th><li>92 mm x 62mm</li></th>  
        </tr>  
        <tr>  
            <th>Betriebstemperatur</th>  
            <th><li>-40℃ ~ 85℃</li></th>  
        </tr>  
    </tbody>  
</table>  

### RK3506J Blockdiagramm   {#rk3506j-block-diagram}
<details>  
    <summary>  
      RK3506J Blockdiagramm  
    </summary>  
        <img  
  src="/img/forge/rk3506j.png"  
  alt="rk3506j block diagram"  
  className="session-details-live-video"/>  
</details>  

### Pin-Definitionen   {#pin-definitions}
<details>
    <summary>
     40-PIN-Header（2.54mm）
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
    14-PIN-Header（2.54mm）
    </summary>

| Pin  | Aufgabe   | Beschreibung                          | Pin  | Aufgabe   | Beschreibung                          |
    :--------: | :---------: | :--------: |  :--------: |  :--------: |  :--------: | 
| 1    | RS485_A      | RS485-Differenzsignal (positiv) | 2    | RS485_B      | RS485-Differenzsignal (negativ) |
| 3    | CAN_L        | CAN Busdifferential niedrig             | 4    | CAN_H        | CAN Busdifferential hoch            |
| 5    | GND          | Systemerde                        | 6    | GND          | Systemerde (redundantes Design)     |
| 7    | MICIN_P      | Mikrofoneingang positiv (Differenz) | 8    | MICIN_N      | Mikrofoneingang negativ (Differenz) |
| 9    | MICIN_P      | Mikrofoneingang positiv (Alternativkanal) | 10   | MICIN_N      | Mikrofoneingang negativ (Alternativkanal) |
| 11   | GND          | Audiosignalmasse                  | 12   | VBAT_RTC     | RTC-Batteriestromeingang              |
| 13   | SPK_P        | Lautsprecherausgang positiv (Differentialantrieb) | 14   | SPK_N        | Lautsprecherausgang negativ (Differentialantrieb) |

</details>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Entwicklungsressourcen   {#development-resources}

### SDK-Quellcode {#sdk-source-code}

<SdkSourceCards model="forge1" />

### Mainline-Linux und das ArmSoM SDK {#linux-support}

**Erster Start** — Wählen Sie das Forge1-Buildroot-Image für Ihre SD-Karte oder Ihren NAND-Flash. Beide Images verwenden Linux 6.1. Nutzen Sie Kernel und Gerätebaum aus demselben Paket.

**Entwicklung mit Mainline-Linux** — Der Linux-Hauptzweig enthält die Datei [`rk3506j-armsom-forge1.dts`](https://github.com/torvalds/linux/blob/master/arch/arm/boot/dts/rockchip/rk3506j-armsom-forge1.dts). Sie beschreibt beide Ethernet-Controller, SPI NAND, die SD-Schnittstelle und UART0. Prüfen Sie USB, CAN, RS485 und das Display mit der vorgesehenen Boardrevision und dem gewählten Kernel.

**Laufendes System prüfen** — Lesen Sie auf dem Board die Kernelversion, das Modell aus dem geladenen Gerätebaum und die Netzwerkschnittstellen aus. Der Modellname allein verrät die Herkunft des Kernels nicht. Prüfen Sie die Verbindung an jedem Port einzeln.

```sh
uname -r
cat /proc/device-tree/model && echo
ls /sys/class/net
```

<span id="flash-images" className="armsom-section-anchor" />

### Offizielles Bild {#official-image}

ArmSoM organisiert seine offiziellen Bilder nach Tafel. Öffnen Sie auf Google Drive `ArmSoM-Forge1/software` um die Forge1 Bilder zu finden. [Anleitung zum Blinken von Bildern](/getting-start/flash-img)

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" className="btn">
  <span>Google Drive-Link</span>
</a>

| Logo | Systembild | Herunterladen |
| :---: | :---: | :---: |
| ![Buildroot](/img/forge/buildroot-logo.png) | **Buildroot für Forge1**<br/>Linux 6.1 Bilder für SD-Karten oder NAND-Flash. Das SDK unterstützt LVGL, RT-Thread 4.1, Bare-Metal-Anwendungen und heterogenes Multiprocessing (AMP) und enthält Echtzeit-Patches für PREEMPT_RT und Xenomai. | [Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu für Forge1**<br/>Wählen Sie das Ubuntu-Bild für Ihre Veröffentlichung aus dem Forge1-Produktordner auf Google Drive aus. | [Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Debian](/img/sige/debian12-1.png) | **Debian für Forge1**<br/>Überprüfen Sie die Dateinamen im Produktordner Forge1 auf verfügbare Debian-Releases und Desktop-Varianten. | [Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Drittsystem {#third-party-system}

| Logo | Beschreibung | Herunterladen |
| :---: | :---: | :---: |
| ![Armbian](/img/armbian-logo.png) | **Armbian für Forge1**<br/>Armbian ist ein Framework zum Erstellen von Linux-Images für Einplatinencomputer. Es kombiniert einen Board-spezifischen Kernel mit einer Auswahl an Benutzerspeicherplatz, um ein bootfähiges System zu erstellen. Für Forge1 sind vorgefertigte Bilder basierend auf Debian oder Ubuntu verfügbar. | [Armbian Forge1 Downloads](https://armbian.com/boards/armsom-forge1) |

### Hardware-Ressourcen  {#hardware-resources}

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
                <h2>Forge1 SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Forge1 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>Forge1 SMD</h2>
        </div>
    </div>
</a>
</div>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## Benutzerhandbuch   {#user-manual}

<span id="flash-tools" className="armsom-section-anchor" />

### Werkzeugvorbereitung {#tools-preparation}

Legen Sie die Platine ArmSoM-Forge1 bereit. Wählen Sie eine Stromversorgung und bereiten Sie das gewünschte Startmedium vor.

| Einsatzzweck | Benötigt |
| --- | --- |
| Stromversorgung (eine wählen) | DC-Netzteil mit 12 V (Hohlstecker mit 5,5 mm Außendurchmesser, Mittelstift der Buchse J1 mit 2,0 mm Durchmesser) oder USB-C-Netzteil mit 5 V / 2 A. |
| Start von microSD | Eine microSD-Karte (TF) mit Systemabbild, mindestens 8 GB und Class 10 oder schneller. Zum Beschreiben der Karte benötigen Sie einen Computer und einen Kartenleser. |
| Start vom internen Speicher | Verwenden Sie den auf der Platine verbauten Speicher. Zum Schreiben eines Systemabbilds verbinden Sie den Computer über ein USB-C-Datenkabel mit dem USB-C-Programmieranschluss des Forge1. |

**Optionales Zubehör**

| Einsatzzweck | Benötigt |
| --- | --- |
| Serielle Konsole | USB-TTL-Kabel für Startmeldungen und Konsolenzugriff. |
| Kabelgebundenes Netzwerk | Ethernet-Kabel zum Anschluss des Forge1 an einen Router oder Switch. |

#### Zubehör {#accessories}
Wir haben das offizielle Zubehör ArmSoM-Sige​​ entwickelt, um Ihnen zu helfen, die optimale Leistung Ihres Computers zu erreichen.

<div class="cards">
  <a href="./armsom-display-7-hd" class="card-link">
    <div class="card">
      <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-7hd.png')} alt="Card Image"/>
      </div>
      <div class="card-content">
        <h2>Anzeige-7-HD</h2>
        <p>Ein 7-Zoll-Touchscreen-Display, das für interaktive Projekte wie Unterhaltungssysteme und Informations-Dashboards entwickelt wurde.</p>
      </div>
    </div>
  </a>
</div>

<span id="doc-section-5" className="armsom-section-anchor" />

### Flash-Optionen {#image-flashing}

<FlashOptions model="forge1" />

<span id="doc-section-6" className="armsom-section-anchor" />

## Schnittstellen- und Leistungstests {#interface-usage}

Wenn Sie das Produkt ArmSoM-Forge1 zum ersten Mal verwenden, machen Sie sich bitte mit seinen Hardwareschnittstellen vertraut, um die folgenden Inhalte besser zu verstehen.  

| Hardware-Schnittstelle | [Forge1](./armsom-forge1#hardware-interfaces) |  
|--------------------|-----------------------------------------------|  

### Debug-Seriennummer    {#debug-serial}
Schließen Sie das serielle USB-zu-TTL-Kabel wie unten gezeigt an:  

![armsom-sige7-debug](/img/sige/armsom-sige7-debug.png)  

<div className="armsom-image-caption">armsom-sige7-debug</div>


| Forge1 Pin       | Verbindung | Serielles Modul |  
|------------------|------------|---------------|  
| **GND** (Pin 6)  | →          | GND           |  
| **TX** (Pin 8)   | →          | RX            |  
| **RX** (Pin 10)  | →          | TX            |  

### Ethernet   {#ethernet}
1. Verbinden Sie ein Ende eines Ethernet-Kabels mit dem Ethernet-Port des Forge1 und das andere Ende mit einem Router. Stellen Sie sicher, dass das Netzwerk verfügbar ist.  
2. Das System weist der Ethernet-Schnittstelle beim Start automatisch über DHCP eine IP-Adresse zu.  
3. So zeigen Sie die IP-Adresse im Linux-System von Forge1 an:  
```bash  
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000  
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00  
    inet 127.0.0.1/8 scope host lo  
       valid_lft forever preferred_lft forever  
2: can0: <NOARP,ECHO> mtu 16 qdisc noop state DOWN group default qlen 10  
    link/can  
3: eth0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000  
    link/ether 9e:06:ad:d5:e3:91 brd ff:ff:ff:ff:ff:ff  
4: eth1: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000  
    link/ether 7e:09:de:1d:0c:46 brd ff:ff:ff:ff:ff:ff  
    inet 192.168.1.150/24 brd 192.168.1.255 scope global dynamic noprefixroute eth1  
       valid_lft 43173sec preferred_lft 37773sec  
```  

4. Benutzen Sie die `ping` Befehl zum Überprüfen der Netzwerkkonnektivität (drücken Sie `Ctrl+C` beenden):  
```bash  
armsom@armsom:~$ ping www.baidu.com
PING www.baidu.com (183.2.172.17): 56 data bytes  
64 bytes from 183.2.172.17: seq=0 ttl=52 time=10.838 ms  
...  
^C  
--- www.baidu.com ping statistics ---  
6 packets transmitted, 6 received, 0% packet loss  
```  

### USB Schnittstelle   {#usb-interface}
| Modell   | Forge1 |  
|---------|--------|  
| **USB** | 1× Typ-C (PD & Programmierung), 1× USB 2.0 HOST |  

**Testen von USB Speichergeräten**  
1. Stecken Sie ein USB-Flash-Laufwerk oder eine externe Festplatte in den USB-Anschluss des Forge1.  
2. Überprüfen Sie die Erkennung mit:  
```bash  
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name  
   8        0  122880000 sda  
```  
3. Mounten Sie das Laufwerk USB:  
```bash  
armsom@armsom:~$ sudo mount /dev/sda1 /test/
```  
4. Überprüfen Sie die Nutzung und den Mount-Punkt:  
```bash  
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /test  
```  

### Audio   {#audio}
**Audiogeräte auflisten**  
```bash  
armsom@armsom:~$ aplay -l
**** List of PLAYBACK Hardware Devices ****  
card 0: rockchiprk730 [rockchip-rk730], device 0: dailink-multicodecs HiFi-0  
```  

**Aufnahme**  
```bash  
arecord -D hw:0,0 -f S16_LE -t wav -c2 -r 16000 -d 3 t.wav  
```  

**Wiedergabe**  
```bash  
aplay t.wav  
```  

### RTC   {#rtc}
• Forge1 enthält eine **LK8563S RTC IC**.  
• Legen Sie eine 2-polige RTC-Batterie ein, um die RTC mit Strom zu versorgen.  

**Überprüfen Sie das RTC-Gerät**  
```bash  
armsom@armsom:~$ sudo dmesg | grep rtc
[    6.407133] rtc-hym8563 6-0051: registered as rtc0  
```  

**Systemzeit mit RTC synchronisieren**  
```bash  
armsom@armsom:~$ sudo hwclock -r                # Read RTC time
armsom@armsom:~$ sudo hwclock -w                # Write system time to RTC
armsom@armsom:~$ sudo poweroff
```  

**Überprüfung nach der erneuten Verbindung**  
Nach dem erneuten Anschließen der RTC-Batterie:  
```bash  
armsom@armsom:~$ sudo hwclock -r
2023-11-03 10:35:40.461910+00:00  
armsom@armsom:~$ date
Fri Nov 3 10:36:01 UTC 2023  
```  

### MIPI DSI   {#mipi-dsi}
**Maximale Auflösung**: 1280x1280@60fps.  

![armsom-forge1-display](/img/forge/armsom-forge1-display.jpg)

<div className="armsom-image-caption">armom-forge1-display</div>


### CAN FD   {#can-fd}
**Netzwerkschnittstellen auflisten**  
```bash  
armsom@armsom:~$ ifconfig -a
can0: <NOARP,MTU=16> ...  
```  

**CAN Konfiguration**  
```bash  
ip link set can0 down  
ip link set can0 type can bitrate 1000000 dbitrate 3000000 fd on  
ip -details link show can0  
ip link set can0 up  
```  

**CAN FD-Test**  
• **Standardrahmen senden**:  
  ```bash  
  cansend can0 123##1DEADBEEF  
  ```  
• **Erweiterten Frame senden**:  
  ```bash  
  cansend can0 00000123##1DEADBEEF  
  ```  
• **Überwachen Sie CAN Nachrichten**:  
  ```bash  
  candump can0 &  
  ```  

## Produktzertifikat {#product-certificate}

### CE / FCC / RoHS {#ce--fcc--rohs}

## Verfügbarkeit   {#availability}
Die **Forge1** bleibt in Produktion bis mindestens **Mai 2035**.

## Kaufen Sie Muster {#purchase-samples}
ArmSoM Offizielle Website: [https://www.armsom.org/product-page/forge1](https://www.armsom.org/product-page/forge1)

ArmSoM Offizieller AliExpress-Shop: [https://aliexpress.com/item/3256807356692995.html](https://aliexpress.com/item/3256807356692995.html) 

ArmSoM Offizieller Taobao-Shop: [https://item.taobao.com/item.htm?id=895906881225](https://item.taobao.com/item.htm?id=895906881225)

Für OEM und ODM wenden Sie sich bitte an: sales@armsom.org

## Was sagen andere über den Forge1? {#what-do-others-say-about-the-forge1}

- [CNX](https://www.cnx-software.com/2025/03/26/armsom-forge1-industrial-rockchip-rk3506j-sbc/): $23 ArmSoM Forge1 Industrial SBC wird von Rockchip RK3506J SoC angetrieben
- [itsfoss](https://news.itsfoss.com/armsom-forge1/): ArmSoM's Forge1 sieht nach einer vielseitigen Lösung für eingebettete und Multimedia-Anwendungen aus
- [Elektronik-Labor](https://www.electronics-lab.com/armsom-forge1-sbc-features-rockchip-rk3506j-soc-with-cortex-a7-m0-cores-for-industrial-and-audio-applications/)：ArmSoM Forge1 SBC-Funktionen Rockchip RK3506J SoC mit Cortex-A7/M0-Kernen für Industrie- und Audioanwendungen
- [Notebookcheck](https://www.notebookcheck.com/Forge1-Neue-IoT-Alternative-zum-Raspberry-Pi-startet-guenstig.986743.0.html)：Forge1: Neue IoT-Alternative zum Raspberry Pi startet günstig
- [taoofmac](https://taoofmac.com/space/reviews/2025/07/26/2145)：The ArmSoM Forge1
- [Platima Tinkers](https://www.youtube.com/watch?v=dwth8_nQvG4): ArmSoM Forge1 und Sige7 – Der beste ARM SBC, den ich je getestet habe!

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
