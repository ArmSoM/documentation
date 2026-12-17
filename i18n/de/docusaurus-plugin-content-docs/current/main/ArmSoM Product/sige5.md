---
title: "ArmSoM Sige5 | RK3576 Single-Board-Computer-Dokumentation"
description: "ArmSoM Sige5 ist ein RK3576 Einplatinencomputer für Edge-KI und eingebettete Linux-Entwicklung mit einer 8-Kern-CPU, bis zu 6 TOPS NPU-Leistung, Dual-Gigabit-Ethernet, Wi-Fi 6 und Erweiterungsschnittstellen."
keywords: [ArmSoM Sige5, RK3576 SBC, edge AI computer, single-board computer, embedded Linux]
sidebar_label: "Sige5"
sidebar_position: 2
slug: /armsom-sige5
image: /img/sige/sige5.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-sige5" className="armsom-section-anchor" />

<ProductIntro model="sige5" title="Produkteinführung: Sige5" />

Lernen wir Sige5 in 5 Minuten kennen.

<span id="product-introduction" className="armsom-section-anchor" />

## Übersicht {#overview}

ArmSoM-Sige5 übernimmt die 8nm-Hochleistungs-AIOT-Plattform Rockchip RK3576 der zweiten Generation mit einer 6 TOPS Rechenleistung NPU und Unterstützung für bis zu 16GB großen Speicher. Es unterstützt 4K-Videokodierung und -Dekodierung, bietet umfangreiche Schnittstellen, darunter zwei Gigabit-Ethernet-Ports, WLAN 6 und BT5 sowie verschiedene Videoausgänge. Es ist mit mehreren Betriebssystemen kompatibel und eignet sich für ARM-basierte PCs, Edge-Computing-Geräte, persönliche mobile Internetgeräte und andere digitale Multimedia-Anwendungen.

![ArmSoM-sige5](/img/sige/sige5.png)

<div className="armsom-image-caption">ArmSoM-sige5</div>


:::tip
 Rockchip RK3576
- [ArmSoM-Sige5](./armsom-sige5) Einplatinencomputer;
- [ArmSoM-CM5](./armsom-cm5) RK3576 CM5 Rechenmodul, [ArmSoM-CM5-IO](./armsom-cm5#cm5-io) CM5 Begleit-IO-Board;

Durch die Nutzung eines robusten Ökosystems und einer Vielzahl von Erweiterungszubehör erleichtert ArmSoM Benutzern den einfachen Übergang vom Konzept zum Prototypen zur Massenproduktion und macht es zu einer idealen kreativen Plattform für Macher, Träumer und Bastler.

:::

### Schlüsselparameter {#key-parameter}

- **SoC**: Rockchip RK3576
- **CPU**: Integriert mit vier Cortex-A72-Kernen @ 2.2GHz und vier Cortex-A53-Kernen @ 1.8GHz, zusammen mit einem separaten NEON-Coprozessor.
- **GPU**: ARM Mali G52 MC3 GPU
- **NPU**: Bis zu 6 TOPs Rechenleistung (INT8), unterstützt INT4/INT8/INT16 gemischte Operationen.
- **VPU/Codec**:
  - **Hardware-Dekodierung**: Unterstützt H.264, H.265, VP9, AV1 und AVS2 bis 8K@30fps oder 4K@120fps sowie hochwertige JPEG-Dekodierung bis 4K@60fps.
  - **Hardware-Kodierung**: Unterstützt H.264 und H.265, JPEG bis 4K@60fps.
- **RAM**: 8/16GB 32-Bit LPDDR4x. RK3576 unterstützt maximal 16GB.
- **Blitz**: 32/64/128GB eMMC.
- **WIFI/BT**: Integriertes IEEE 802.11a/b/g/n/ac/ax WIFI6 und BT5.3 [syn43752](https://www.synaptics.com/products/wireless/syn43752-wi-fi-bluetooth-combo)
- **Betriebsspannung**: Großer Eingangsspannungsbereich von 5V bis 23V (Spannungsfehler ±5 %).
- **Betriebstemperatur**: 0°C bis 80°C
- **Betriebssysteme**:
  - **Offizieller Rockchip Support**: Android 14, Debian 12, Buildroot
  - **Support von Drittanbietern**: Armbian
- **PCB**: 8-Lagen-Leiterplattendesign
- **Gewicht**: 43g
- **Abmessungen**: 92mm × 62mm x 14.6mm


<span id="doc-section-1" className="armsom-section-anchor" />

## Erste Schritte {#getting-started}

<a href="#sige-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>✈️</i>
        </div>
        <div class="content">
            <h2>Sige5 Benutzerhandbuch</h2>
            <p>So beginnen Sie mit der Verwendung Ihres Sige</p>
        </div>
    </div>
</a>





<span id="doc-section-2" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Hardware {#hardware}

### Hardware-Schnittstelle {#hardware-interface}

![ArmSoM-Sige5 front & back](/img/sige/sige5-layout-1.jpg)

<div className="armsom-image-caption">ArmSoM-Sige5 vorne &amp; hinten</div>

![ArmSoM-sige7-Metal-shell](/img/sige/sige7-Metal-shell.jpeg)

<div className="armsom-image-caption">ArmSoM-sige7-Metal-shell</div>


:::tip

Es gibt zwei identische Typ-C-Anschlüsse am Sige5, aber nur der Typ-C-Anschluss (nur PD) dient der Stromzufuhr.

:::

### Hardware-Spezifikation {#hardware-spec}

<details>
    <summary>
        Sige5 Hardware-Spezifikation
    </summary>
   
<table>
    <thead>
        <tr>
            <th>Kategorie</th>
            <th>Funktionsparameter</th>
        </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th>SOC</th>
            <th><li>RockChip RK3576</li></th>
        </tr>
       <tr>
             <th>CPU</th>
             <th><li>RK3576 Quad-Core Cortex-A72@ 2.2GHz und Quad-Core Cortex-A53@ 1.8GHz, 8nm-Prozess</li></th>
         </tr>
         <tr>
             <th>GPU</th>
             <th><li>ARM Mali G52 MC3 GPU</li><li>Vollständig kompatibel mit OpenGL ES 1.1, 2.0 und 3.2, OpenCL bis 2.0 und Vulkan 1.1</li><li>Die dedizierte 2D-Hardware-Engine mit MMU maximiert die Anzeigeleistung und sorgt für einen sehr reibungslosen Betrieb. </li></th>
         </tr>
         <tr>
             <th>NPU</th>
             <th><li>6 TOPS@INT8</li><li>Unterstützt INT4-, INT8-, INT16-, FP16-, BF16- und TF32-Hybridoperationen</li><li>Unterstützt Deep-Learning-Frameworks: TensorFlow, Caffe, Tflite, Pytorch, Onnx NNAndroid NN usw. </li></th>
         </tr>
         <tr>
            <th>VPU/Codec</th>
            <th><li>Der Videodecoder unterstützt H.264, H.265, VP9, AV1 und AVS2 bis 8K@30fps oder 4K@120fps sowie hochwertige JPEG-Dekodierung bis 4K@60fps.</li><li>Video-Encoder unterstützt H.264 und H.265, JPEG bis 4K@60fps.</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>1 Kanal-ISP, 16 Millionen Pixel</li></th>
        </tr>
       <tr >
            <th>RAM</th>
            <th><li>8GB/16GB（max 16GB ）32bit LPDDR4/LPDDR4x</li></th>
        </tr>
        <tr >
            <th>Blitz</th>
            <th><li>32GB/64GB/128GB eMMC</li><li>Unterstützt die MicroSD-Kartenerweiterung</li><li>M.2 M-KEY-Sockel: PCIe2.1 NVMe SSD</li></th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>1x M.2 Key M-Schnittstelle (PCIe 2.1, 1-Lane), erweiterbare SSD: Typ 2280/2260/2242/2230</li></th>
        </tr>
        <tr>
            <th>Netzwerk</th>
            <th>
                <li>2x Gigabit-Ethernet-Port</li>
                <li>Integriertes IEEE 802.11a/b/g/n/ac/ax WIFI6 und BT5.3  <a href="https://www.synaptics.com/products/wireless/syn43752-wi-fi-bluetooth-combo">syn43752</a></li>
            </th>
        </tr>
        <tr>
            <th>Videoausgabe</th>
            <th><li>1x HDMI OUT2.1, unterstützt 4K@120fps</li><li> 1x MIPI DSI, maximale Auflösung bis 2K@60fps</li><li>1x DP1.4, maximale Auflösung bis 4K@120fps </li></th>
        </tr>
        
        <tr>
            <th>Videoeingang</th>
            <th><li>2x 4-Spur MIPI CSI, bis zu 2.5Gbps pro Spur</li></th>
        </tr>
        <tr>
            <th>Audio</th>
            <th>
                <li>1x HDMI Audioausgabe</li>
                <li>1x HP-OUT-Audioausgang</li>
            </th>
        </tr>
        <tr>
            <th>USB Ports</th>
            <th>
                <li>2x USB2.0, unterstützt die Modi High-Speed (480Mbps), Full-Speed (12Mbps) und Low-Speed (1.5Mbps).</li>
                <li>1x USB Typ-C 2.0, unterstützt OTG, unterstützt die Modi Hochgeschwindigkeit (480Mbps), Vollgeschwindigkeit (12Mbps) und Niedriggeschwindigkeit (1.5Mbps).</li>
            </th>
        </tr>
        <tr>
            <th>40-PIN</th>
            <th>
                <li>Kompatibel mit Raspberry Pi 40-PIN GPIO, unterstützt verschiedene Zubehörperipheriegeräte</li>
                <li>Unterstützt UART/SPI/I2C/I2S/PWM/5V Power/3.3V Power</li>
            </th>
        </tr>
        <tr>
            <th>Andere</th>
            <th><li>1x 5V Lüfterschnittstelle</li><li>1x Batterieanschluss für Low-Power-RTC-Chip LK8563S </li><li>2x LEDs – grüne LED blinkt beim Systemstart, rote LED vom Benutzer steuerbar</li></th>
        </tr>
        <tr>
            <th>Leistungsaufnahme</th>
            <th><li>Großer Eingangsspannungsbereich 5V-23V: Unterstützt USB Typ-C PD 2.0, 9V/2A, 12V/2A, 15V/2A, 20V/2A</li></th>
        </tr>
        <tr>
            <th>Knöpfe</th>
            <th><li>1x PWRON-Taste für Schlaf/Wach</li><li>1x Reset-Taste für Neustart</li><li>1x Maskrom-Taste für den Maskrom-Einbrennmodus</li></th>
        </tr>
        <tr>
            <th>Betriebssystemunterstützung</th>
            <th><li>Offiziell:Android 14.0，Debian12，Buildroot</li><li>3rd Party:Armbian</li></th>
        </tr>
       <tr>
            <th>Abmessungen</th>
            <th><li>92 mm x 62mm</li></th>
        </tr>
        <tr>
            <th>Betriebstemperatur</th>
            <th><li>0℃ ~ 80℃</li></th>
        </tr>
    </tbody>
</table>
</details>

<details>
    <summary>
       Vergleich der Spezifikationen für Sige7/5/3/1
    </summary>

|        | Sige7  | Sige5 | Sige3 |Sige1 |
| --------- | ----- | --- |--- | --- | 
| SoC-Prozess | 8nm | 8nm | 22nm | 28nm |  
| CPU | Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz und Cortex-A55 x4 @1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz und Cortex-A53 x4 @1.8GHz  | Rockchip RK3568B2 <br/> Cortex-A55 x4 @2GHz | Rockchip RK3528 <br/> Cortex-A53 x4 @2GHz | 
| GPU | ARM Mali-G610 MP4  | ARM Mali G52 MC3 GPU | Arm Mali‑G52‑2EE | ARM Mali-450 GPU |
| NPU | 6TOPS@INT8(3 NPU-Kern)  | 6TOPS@INT8(2 NPU-Kern) | 1TOP@INT8 | - |
| RAM | 4GB/8GB/16GB/32GB 64-Bit LPDDR4x | 4/8/16GB 32-bit LPDDR4x | 2/4GB 32-Bit LPDDR4x |  2/4GB 32-Bit LPDDR4x|
| eMMC| 64GB/128GB eMMC | 32/128GB eMMC| 32GB eMMC | 8 eMMC |
| TF-Karte | Molex-Steckplatz, Spezifikationsversion 2.x/3.x/4.x (SDSC/SDHC/SDXC)| Ja| Ja |   Ja|
| Ausgabe | 1x HDMI 2.1, unterstützt 8K@60fps <br/> 1x MIPI DSI bis 4K@60fps <br/> 1x DP 1.4 bis 8K@30fps | 1x HDMI 2.1, unterstützt 4K@120fps <br/> 1x MIPI DSI, bis 2K@60fps <br/>  1x DP1.4, bis 4K@120fps | 1x MIPI DSI bis 2K@60fps <br/> 1x HDMI OUT2.0, unterstützt 4K@60fps |  1x HDMI OUT2.0b, unterstützt 4K@60fps|
| Decoder |  8K@60fps H.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8|  H.264, H.265, VP9, AV1 und AVS2 usw. bis 8K@30fps or4K@120fps| 4KP60 H.265/H.264/VP9  |  H.265, H.264, AVS2 4K@60fps|
| Encoder | 8K@30fps H.265 / H.264| H.264 und H.265 bis 4K@60fps| 1080P60 H.264/H.265 | H.264 und H.265 bis to1080@60fps|
| WLAN | AP6275P Wi-Fi 6 Modul <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO mit RSDB | SYN43752 Wi-Fi 6 Modul <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO mit RSDB |   SYN43752 Wi-Fi 6 Modul <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO mit RSDBs | SYN43752 Wi-Fi 6 Modul <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO mit RSDBs|
| PCIE | PCIe 3.0 4-Spuren <br/> M.2 Taste M 2280 NVMe SSD unterstützt | PCIe 2.1 1-Spuren <br/> M.2 Taste M 2280 NVMe SSD unterstützt | PCIe 3.0 2-Spuren <br/> M.2 Taste M 2280 NVMe SSD unterstützt |  - |
| Ethernet | 2x 2.5G Ethernet |   2x Gigabit-Ethernet| Gigabit-Ethernet und 2.5G-Ethernet| Gigabit-Ethernet und 2.5G-Ethernet|
| USB Gastgeber | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 1x USB 3.0 & 1x USB 2.0  | 2x USB 2.0|
| USB-C | 1x USB-C Stromanschluss & 1x USB Typ-C 3.0（DP1.4/OTG） | 1x USB-C Stromanschluss & 1x USB Typ-C 3.0（DP1.4/OTG）| 1x USB-C Stromanschluss & 1x USB3.0 OTG |  1x USB-C Stromanschluss & 1x USB2.0 OTG|
| MIPI CSI/DSI | 2x 4-Spur MIPI CSI <br/> 1x 4-Lane MIPI DSI | 2x 4-Spur MIPI CSI <br/> 1x 4-Lane MIPI DSI | 1x 4-Spur MIPI CSI <br/> 1x 4-Lane MIPI DSI  |   -|
| 40-PIN-Header| ja | ja | ja | ja |
| LEDs | 2x LEDs | 2x LEDs |2x LEDs |  2x LEDs|
|Brettabmessungen| 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm |

</details>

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

<details id="board-40pin">
    <summary>
        40-PIN-Header
    </summary>


![ArmSoM SIGE5 40Pin](/img/board-pinouts/sige5-40pin.svg)

[Öffnen Sie die Pinbelegung in voller Größe](/img/board-pinouts/sige5-40pin.svg)

Geprüft anhand des V1.3-Schaltplans. Die Zahlen im Diagramm sind physische Pins. NC bedeutet nicht verbunden; DNP bedeutet nicht besiedelt. Alternative Funktionen erfordern eine passende Systemkonfiguration; Legacy-GPIO-Nummern sind keine Linux GPIOchip-Zeilenoffsets.

<div className='gpio_style'>

| GPIO Nummer (alt) | Funktion | Physischer Pin | Physischer Pin | Funktion | GPIO Nummer (alt) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| — | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V | — |
| 111 | GPIO3_B7 / I2C4_SDA_M3 / UART3_CTSN_M1 / UART2_RX_M2 / SAI1_SDI0_M1 | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V | — |
| 112 | GPIO3_C0 / I2C4_SCL_M3 / UART3_RTSN_M1 / UART2_TX_M2 / SAI1_SDO3_M1 | <div className='green'>5</div> | <div className='black'>6</div> | GND | — |
| 100 | GPIO3_A4 / PWM1_CH0_M3 / SPI2_CLK_M2 / UART1_CTSN_M2 / SAI4_SDI_M1 | <div className='green'>7</div> | <div className='green'>8</div> | GPIO0_D4 / JTAG_TCK_M1 / UART0_TX_M0 | 28 |
| — | GND | <div className='black'>9</div> | <div className='green'>10</div> | GPIO0_D5 / JTAG_TMS_M1 / UART0_RX_M0 | 29 |
| — | NC | <div className='black'>11</div> | <div className='green'>12</div> | GPIO0_C6 / SPI0_CSN0_M0 / I2C3_SCL_M1 / SAI0_SCLK_M1 | 22 |
| — | NC | <div className='black'>13</div> | <div className='black'>14</div> | GND | — |
| — | NC | <div className='black'>15</div> | <div className='green'>16</div> | GPIO2_B7 / I2C8_SDA_M2 / UART8_CTSN_M1 / UART7_RX_M0 / SAI0_LRCK_M0 | 79 |
| — | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | GPIO2_B6 / I2C8_SCL_M2 / UART8_RTSN_M1 / UART7_TX_M0 / SAI0_SCLK_M0 | 78 |
| 149 | GPIO4_C5 / PWM2_CH5_M1 / UART6_RX_M3 / SPI4_MOSI_M0 / I2C3_SDA_M3 / SAI4_SDO_M2 | <div className='green'>19</div> | <div className='black'>20</div> | GND | — |
| 150 | GPIO4_C6 / PWM2_CH2_M1 / CAN1_TX_M1 / SPI4_MISO_M0 / I2C6_SCL_M3 / SAI4_SDI_M2 | <div className='green'>21</div> | <div className='green'>22</div> | SARADC_VIN4 | — |
| 151 | GPIO4_C7 / PWM2_CH3_M1 / CAN1_RX_M1 / SPI4_CLK_M0 / I2C6_SDA_M3 / SAI4_SCLK_M2 | <div className='green'>23</div> | <div className='green'>24</div> | GPIO4_C4 / PWM2_CH6_M1 / UART6_TX_M3 / SPI4_CSN0_M0 / I2C3_SCL_M3 / DP_HPDIN_M0 / SAI4_LRCK_M2 | 148 |
| — | GND | <div className='black'>25</div> | <div className='black'>26</div> | NC | — |
| 104 | GPIO3_B0 / PWM0_CH0_M3 / SPI2_MOSI_M2 / UART10_RX_M0 / SAI4_MCLK_M1 | <div className='green'>27</div> | <div className='green'>28</div> | GPIO2_D6 / PWM2_CH6_M2 / I3C1_SDA_PU_M0 / UART9_RTSN_M0 / SPDIF_RX0_M2 / SAI3_MCLK_M2 | 94 |
| 119 | GPIO3_C7 / SPI1_CLK_M2 / UART8_RTSN_M0 / SAI1_SCLK_M1 | <div className='green'>29</div> | <div className='black'>30</div> | GND | — |
| 124 | GPIO3_D4 / I2C3_SCL_M2 / SPI3_CLK_M1 / UART5_RX_M0 / SAI1_SDI1_M1 | <div className='green'>31</div> | <div className='black'>32</div> | NC | — |
| 95 | GPIO2_D7 / PWM2_CH7_M2 / SPI3_CSN1_M0 / UART9_CTSN_M0 / SPDIF_TX0_M2 / SAI0_SDO3_M0 | <div className='green'>33</div> | <div className='black'>34</div> | GND | — |
| 20 | GPIO0_C4 / PWM0_CH0_M0 / UART10_TX_M2 / PDM0_CLK0_M0 / SAI0_MCLK_M1 | <div className='green'>35</div> | <div className='green'>36</div> | GPIO0_C7 / SPI0_CLK_M0 / I2C3_SDA_M1 / SAI0_LRCK_M1 | 23 |
| 96 | GPIO3_A0 / I2C7_SCL_M1 / SPI3_CLK_M0 / UART3_TX_M0 / SAI3_SCLK_M2 | <div className='green'>37</div> | <div className='green'>38</div> | GPIO0_D0 / SPI0_MOSI_M0 / PDM0_SDI0_M0 / SAI0_SDI0_M1 | 24 |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | GPIO0_C5 / I3C0_SDA_PU_M0 / UART10_RX_M2 / DP_HPDIN_M1 / SAI0_SDO0_M1 | 21 |

</div>
</details>

<details>
    <summary>
        MIPI CSI0
    </summary>
0.5mm FPC-Stecker (J12)

| Pin | MIPI-CSI | Beschreibung |
 :--------: | :---------------------: | :--------: | 
|1,4,7,10,13,16,24,25,26,27,32,33        |  GND       |   Stromerde und Signalerde |
|2     | MIPI_DPHY_CSI1_RX_D3N   |     MIPI RX Lane3 iuput N |
|3     | MIPI_DPHY_CSI1_RX_D3P   |   MIPI RX Lane3 iuput P |
|5     | MIPI_DPHY_CSI1_RX_D2N |   MIPI RX Lane2 iuput N |
|6     | MIPI_DPHY_CSI1_RX_D2P|   MIPI RX Lane2 iuput P |
|8     | MIPI_DPHY_CSI2_RX_CLKN|   MIPI RX Clock iuput N |
|9     | MIPI_DPHY_CSI2_RX_CLKP |   MIPI RX Clock iuput P |
|11    |  MIPI_DPHY_CSI1_RX_D1N |   MIPI RX Lane1 iuput N |
|12    | MIPI_DPHY_CSI1_RX_D1P |   MIPI RX Lane1 iuput P |
|14    | MIPI_DPHY_CSI1_RX_D0N|    MIPI RX Lane0 iuput N |
|15    | MIPI_DPHY_CSI1_RX_D0P |    MIPI RX Lane0 iuput P |
|17    | MIPI_DPHY_CSI1_RX_CLKN|   MIPI RX Clock iuput N |
|18    | MIPI_DPHY_CSI1_RX_CLKP|  MIPI RX Clock iuput P |
|19    | MIPI_CSI1_RX_XVS        |    |
|20    | MIPI_DPHY_CSI2_CAM_CLKOUT_CON |    1.8V, CLock-Ausgang für Sensor |
|21    | MIPI_CSI1_RX_XHS        |    |
|22    | MIPI_DPHY_CSI1_CAM_CLKOUT |   1.8V, CLock-Ausgang für Sensor |
|23    | MIPI_DPHY_CSI1_PDN_H(GPIO3_D0) |    1.8V, GPIO |
|24    | I2C5_SCL_M3_MIPI_CSI1 |   1.8V, I2C Uhr, hochgezogen auf 1.8V mit 2.2K auf Sige5 |
|25    | I2C5_SDA_M3_MIPI_CSI1 |  1.8V, I2C Uhr, hochgezogen auf 1.8V mit 2.2K auf Sige5 |
|26    | MIPI_DPHY_CSI2_PDN_H(GPIO3_C7)|  1.8V, GPIO |
|27    | MIPI_DPHY_CSI1/2_RST(GPIO3_C6)|   3.3V, GPIO |
|28,29 | VCC_RX|   3.3V Leistungsabgabe |
|30,31 | VCC_5V0|   5V Leistungsabgabe |
</details>

<details>
    <summary>
        MIPI CSI1
    </summary>
0.5mm FPC-Stecker (J25)

|Pin |   MIPI-CSI |   Beschreibung   |
|:--------: | :---------------------: | :--------: | 
|1,4,7,10,13,16,24,25,26,27,32,33        |  GND       |   Stromerde und Signalerde |
|2     | MIPI_DPHY_CSI1_RX_D3N   |     MIPI RX Lane3 iuput N |
|3     | MIPI_DPHY_CSI1_RX_D3P                  |   MIPI RX Lane3 iuput P |
|5          | MIPI_DPHY_CSI1_RX_D2N |   MIPI RX Lane2 iuput N |
|6          | MIPI_DPHY_CSI1_RX_D2P|   MIPI RX Lane2 iuput P |
|8          | MIPI_DPHY_CSI2_RX_CLKN|   MIPI RX Clock iuput N |
|9         | MIPI_DPHY_CSI2_RX_CLKP |   MIPI RX Clock iuput P |
|11         |  MIPI_DPHY_CSI1_RX_D1N |   MIPI RX Lane1 iuput N |
|12         | MIPI_DPHY_CSI1_RX_D1P |   MIPI RX Lane1 iuput P |
|14         | MIPI_DPHY_CSI1_RX_D0N|    MIPI RX Lane0 iuput N |
|15         | MIPI_DPHY_CSI1_RX_D0P |    MIPI RX Lane0 iuput P |
|17         | MIPI_DPHY_CSI1_RX_CLKN|   MIPI RX Clock iuput N |
|18         | MIPI_DPHY_CSI1_RX_CLKP|  MIPI RX Clock iuput P |
|19         | MIPI_CSI1_RX_XVS        |    |
|20         | MIPI_DPHY_CSI2_CAM_CLKOUT_CON |    1.8V, CLock-Ausgang für Sensor |
|21         | MIPI_CSI1_RX_XHS        |    |
|22         | MIPI_DPHY_CSI1_CAM_CLKOUT |   1.8V, CLock-Ausgang für Sensor |
|23         | MIPI_DPHY_CSI1_PDN_H(GPIO3_D0) |    1.8V, GPIO |
|24         | I2C5_SCL_M3_MIPI_CSI1 |   1.8V, I2C Uhr, hochgezogen auf 1.8V mit 2.2K auf Sige5 |
|25         | I2C5_SDA_M3_MIPI_CSI1 |  1.8V, I2C Uhr, hochgezogen auf 1.8V mit 2.2K auf Sige5 |
|26         | MIPI_DPHY_CSI2_PDN_H(GPIO3_C7)|  1.8V, GPIO |
|27         | MIPI_DPHY_CSI1/2_RST(GPIO3_C6)|   3.3V, GPIO |
|28,29      | VCC_RX|   3.3V Leistungsabgabe |
|30,31      | VCC_5V0|   5V Leistungsabgabe |
</details>

<details>
    <summary>
       MIPI DSI
    </summary>
0.5mm FPC-Stecker (J23)

|Pin |   MIPI-DSI  |   Beschreibung     |
 :--------: | :---------------------: | :--------: | 
|1,4,7,10,13,16,27,33,34      | GND                |   Strom- und Signalmasse | 
|2                            | MIPI_DPHY_DSI_TX_D0N  |  MIPI1 TX Lane0 Ausgang N | 
|3                            | MIPI_DPHY_DSI_TX_D0P      |   MIPI1 TX Lane0 Ausgang P |
|5                            | MIPI_DPHY_DSI_TX_D1N        |    MIPI1 TX Lane1 Ausgang N |
|6                            | MIPI_DPHY_DSI_TX_D1P         |   MIPI1 TX Lane1 Ausgang P | 
|8                            | MIPI_DPHY_DSI_TX_CLKN   |   MIPI1 TX Taktausgang N | 
|9                            | MIPI_DPHY_DSI_TX_CLKP           |    MIPI1 TX Taktausgang P |
|11                           | MIPI_DPHY_DSI_TX_D2N                |   MIPI1 TX Lane2 Ausgang N |
|12                           | MIPI_DPHY_DSI_TX_D2P                |   MIPI1 TX Lane2 Ausgang P |
|14                           | MIPI_DPHY_DSI_TX_D3N |   MIPI1 TX Lane3 Ausgang N | 
|15                           | MIPI_DPHY_DSI_TX_D3P |   MIPI1 TX Lane3 Ausgang P | 
|17                           | LCD_BL_PWM1_CH1_M0  |   1.8V, GPIO/PWM |
|18,19                        | VCC3V3_LCD |   3.3V Leistungsabgabe | 
|20                           | LCD_RESET|   1.8V, GPIO |
|21                           | /NC |   Keine Verbindung | 
|22                           | LCD_BL_EN_H  |   3.3V, GPIO |
|23                           | I2C0_SCL_M1_TP |  1.8V, I2C Uhr, hochgezogen auf 1.8V mit 2.2K auf Sige5 |
|24                           | I2C0_SDA_M1_TP |  1.8V, I2C Daten, hochgezogen bis 1.8V mit 2.2K auf sige5 |
|25                           | TP_INT_L   |    1.8V, GPIO |
|26                           | TP_RST_L  |   1.8V, GPIO |
|28,29                        | VCC5V0_LCD |  5V Leistungsabgabe |
|31,32                        | VCC_1V8 |  1.8V Leistungsabgabe |

</details>

<details>
    <summary>
        FAN
    </summary>
0.8mm-Anschluss (CN32)

|Pin |Aufgabe |   Beschreibung |
 :--------: | :---------: | :--------: | 
|1    | VCC_5V0 | 5V Leistungsabgabe |
|2    | GND | GND |
|3 | FAN geschaltete Rückkehr | PWM-geschalteter Low-Side-Return, kein eigenständiger Logik-PWM-Ausgang |
</details>

<details>
    <summary>
        HPOUT
    </summary>
0.8mm-Anschluss (CN2)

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
0.8mm-Stecker (J26)

|Pin        | Aufgabe  | Beschreibung|
 :--------: | :---------: | :--------: | 
|1          | +         | Pluspol      |
|2          | -         | Negativer Pol    |
</details>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Ressourcen {#resourcess}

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
            <h2>Kernel</h2>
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
            <h2> uboot</h2>
            <p>ArmSoM/u-boot</p>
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
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 für Sige5:** <br/>Debian 12 (Bookworm) System-Images. Öffnen Sie den entsprechenden Produktordner im freigegebenen Laufwerk. Verfügbare Versionen und Desktop-Varianten werden dort aufgelistet. | [Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **Android14 für Sige5:** <br/>Machen Sie Ihr Gerät mit dem neuesten Betriebssystem-Upgrade persönlicher, geschützter und zugänglicher. Verbesserte Fotoqualität, neue Themen und KI-generierte Hintergrundbilder. Datenschutzaktualisierungen für Ihre Gesundheit, Sicherheit und Daten. Und erweiterte Barrierefreiheitsfunktionen. | [Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS für Sige5:** <br/>Ubuntu 22.04 LTS-System-Images (Jammy Jellyfish). Wählen Sie das passende Bild im Produktordner im freigegebenen Laufwerk aus. | [Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Drittsystem   {#third-party-system}

| Logo  | Beschreibung  | Herunterladen|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian für Sige5 :** <br/>  Armbian ist ein Computing-Build-Framework, das es Benutzern ermöglicht, gebrauchsfertige Images mit funktionierenden Kerneln in variablen User-Space-Konfigurationen für verschiedene Einplatinencomputer zu erstellen. Es stellt verschiedene vorgefertigte Images für einige unterstützte Boards bereit. Diese sind normalerweise mit dem Geschmack Debian oder Ubuntu aromatisiert. | [Armbian-Bild](https://armbian.com/boards/armsom-sige5)     |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **Ubuntu-Rockchip für Sige5:** <br/> Ziel dieses Projekts ist es, ein standardmäßiges Ubuntu-Erlebnis für Rockchip RK3588-Geräte bereitzustellen. Beginnen Sie noch heute mit einem Ubuntu Server- oder Desktop-Image für eine vertraute Umgebung. | [Ubuntu-Rockchip-Bild](https://github.com/Joshua-Riek/ubuntu-rockchip/releases)      |
|[lede](https://github.com/coolsnowwolf/lede) | **lede für Sige5 :** <br/>lede ist ein hochmodulares und automatisiertes eingebettetes Linux-System mit leistungsstarken Netzwerkkomponenten und Skalierbarkeit. |[Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |

### Hardware-Ressourcen  {#hardware-resources}

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>Sige5 SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Sige5 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>Sige5 SMD</h2>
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
<a href="https://www.printables.com/model/1234582-armsom-sige7-case" class="card-link">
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

<!-- SIGE_MANUAL_START -->
<span id="sige-manual" />

:::note

Das vollständige Handbuch der Sige-Familie finden Sie unten. Die Schnittstellen variieren je nach Modell. Verwenden Sie die Hardware-Spezifikationen auf dieser Seite, um die entsprechenden Abschnitte auszuwählen. Originale Modelletiketten und Beispiele bleiben erhalten.

:::

<span id="product-manual" className="armsom-section-anchor" />

## Sige5 Benutzerhandbuch {#sige-manual-sige-family-user-manual}

Das Sige-Benutzerhandbuch hilft Benutzern, die grundlegende Verwendung von Sige-Produkten und die notwendigen Vorbereitungen zu verstehen, um mit der Verwendung Ihres ArmSoM-Sige🚀 zu beginnen

<details>
    <summary>
       Vergleich der Spezifikationen für Sige7/5/3/1
    </summary>

|        | Sige7  | Sige5 | Sige3 |Sige1 |
| --------- | ----- | --- |--- | --- | 
| SoC-Prozess | 8nm | 8nm | 22nm | 28nm |  
| CPU | Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz und Cortex-A55 x4 @1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz und Cortex-A53 x4 @1.8GHz  | Rockchip RK3568B2 <br/> Cortex-A55 x4 @2GHz | Rockchip RK3528 <br/> Cortex-A53 x4 @2GHz | 
| GPU | ARM Mali-G610 MP4  | ARM Mali G52 MC3 GPU | Arm Mali‑G52‑2EE | ARM Mali-450 GPU |
| NPU | 6TOPS@INT8(3 NPU-Kern)  | 6TOPS@INT8(2 NPU-Kern) | 1TOP@INT8 | - |
| RAM | 4GB/8GB/16GB/32GB 64-Bit LPDDR4x | 4/8/16GB 32-bit LPDDR4x | 2/4GB 32-Bit LPDDR4x |  2/4GB 32-Bit LPDDR4x|
| eMMC| 64GB/128GB eMMC | 32/128GB eMMC| 32GB eMMC | 8 eMMC |
| TF-Karte | Molex-Steckplatz, Spezifikationsversion 2.x/3.x/4.x (SDSC/SDHC/SDXC)| Ja| Ja |   Ja|
| Ausgabe | 1x HDMI 2.1, unterstützt 8K@60fps <br/> 1x MIPI DSI bis 4K@60fps <br/> 1x DP 1.4 bis 8K@30fps | 1x HDMI 2.1, unterstützt 4K@120fps <br/> 1x MIPI DSI, bis 2K@60fps <br/>  1x DP1.4, bis 4K@120fps | 1x MIPI DSI bis 2K@60fps <br/> 1x HDMI OUT2.0, unterstützt 4K@60fps |  1x HDMI OUT2.0b, unterstützt 4K@60fps|
| Decoder |  8K@60fps H.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8|  H.264, H.265, VP9, AV1 und AVS2 usw. bis 8K@30fps or4K@120fps| 4KP60 H.265/H.264/VP9  |  H.265, H.264, AVS2 4K@60fps|
| Encoder | 8K@30fps H.265 / H.264| H.264 und H.265 bis 4K@60fps| 1080P60 H.264/H.265 | H.264 und H.265 bis to1080@60fps|
| WLAN | AP6275P Wi-Fi 6 Modul <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO mit RSDB | SYN43752 Wi-Fi 6 Modul <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO mit RSDB |   SYN43752 Wi-Fi 6 Modul <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO mit RSDBs | SYN43752 Wi-Fi 6 Modul <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO mit RSDBs|
| PCIE | PCIe 3.0 4-Spuren <br/> M.2 Taste M 2280 NVMe SSD unterstützt | PCIe 2.1 1-Spuren <br/> M.2 Taste M 2280 NVMe SSD unterstützt | PCIe 3.0 2-Spuren <br/> M.2 Taste M 2280 NVMe SSD unterstützt |  - |
| Ethernet | 2x 2.5G Ethernet |   2x Gigabit-Ethernet| Gigabit-Ethernet und 2.5G-Ethernet| Gigabit-Ethernet und 2.5G-Ethernet|
| USB Gastgeber | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 1x USB 3.0 & 1x USB 2.0  | 2x USB 2.0|
| USB-C | 1x USB-C Stromanschluss & 1x USB Typ-C 3.0（DP1.4/OTG） | 1x USB-C Stromanschluss & 1x USB Typ-C 3.0（DP1.4/OTG）| 1x USB-C Stromanschluss & 1x USB3.0 OTG |  1x USB-C Stromanschluss & 1x USB2.0 OTG|
| MIPI CSI/DSI | 2x 4-Spur MIPI CSI <br/> 1x 4-Lane MIPI DSI | 2x 4-Spur MIPI CSI <br/> 1x 4-Lane MIPI DSI | 1x 4-Spur MIPI CSI <br/> 1x 4-Lane MIPI DSI  |   -|
| 40-PIN-Header| ja | ja | ja | ja |
| LEDs | 2x LEDs | 2x LEDs |2x LEDs |  2x LEDs|
|Brettabmessungen| 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm |

</details>

<!-- ## Comparison of Sige7/5 and RPI5 Specifications
|        | Sige7  | Sige5 | Raspberry Pi5 |
| --------- | ----- | --- |--- | 
| SoC Process | 8nm | 8nm | 16nm |
| CPU | Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz and Cortex-A55 x4 @1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz and Cortex-A53 x4 @1.8GHz  | BCM2712 Cortex-A76x4 @2.4GHz |
| GPU | ARM Mali-G610 MP4  | ARM Mali G52 MC3 GPU |VideoCore VII GPU @ 800 MHz| 
| NPU | 6TOPS@INT8(3 NPU core)  | 6TOPS@INT8(2 NPU core) | - |
| RAM | 4GB/8GB/16GB/32GB 64-bit LPDDR4x | 4/8/16GB 32-bit LPDDR4x | 1/2/4/8 GB LPDDR4X-4267 SDRAM |
| eMMC| 64GB/128GB eMMC | 32/128GB eMMC | - | 
| TF Card | Molex Slot, Spec Version 2.x/3.x/4.x(SDSC/SDHC/SDXC)| Yes| Yes|
| Output | 1x HDMI 2.1, supports 8K@60fps <br/> 1x MIPI DSI up to 4K@60fps <br/> 1x DP 1.4 up to 8K@30fps | 1x HDMI 2.1, supports 4K@120fps <br/> 1x MIPI DSI, up to 2K@60fps <br/>  1x DP1.4, up to 4K@120fps | Dual 4kp60 HDMI display output|
| Decoder |  8K@60fps H.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8|  H.264, H.265, VP9, AV1 and AVS2 etc. up to 8K@30fps or4K@120fps| 4kp60 HEVC decoder|
| Encoder | 8K@30fps H.265 / H.264| H.264 and H.265 up to 4K@60fps| - |
| Wi-Fi | AP6275P Wi-Fi 6 Module <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO with RSDB | SYN43752 Wi-Fi 6 Module <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO with RSDB | Dual-band 802.11ac Wi-Fi 5|
| PCIE | PCIe 3.0 4-lanes <br/> M.2 Key M 2280 NVMe SSD Supported | - | 
| Ethernet | 2x 2.5G Ethernet | 2x Gigabit Ethernet| Gigabit Ethernet|
| USB Host | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 2× USB 3.0 (capable of simultaneous full throughput) <br/> 2× USB 2.0 |
| USB-C | 1x USB-C Power jack & 1x USB Type-C 3.0（DP1.4/OTG） | 1x USB-C Power jack & 1x USB Type-C 3.0（DP1.4/OTG） | 1x USB-C Power jack | 
| MIPI CSI/DSI | 2x 4-lane MIPI CSI <br/> 1x 4-lane MIPI DSI | 2x 4-lane MIPI CSI <br/> 1x 4-lane MIPI DSI | Dual 4-lane MIPI CSI/DSI transceivers |
| 40-PIN Header| yes | yes | yes | 
| LEDs | 2x LEDs | 2x LEDs | - | 2x LEDs|
|Board Dimensions| 92mm × 62mm | 92mm × 62mm | 85.0 x 56.0 mm |  -->

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#sige-manual-doc-section-1">Erste Schritte</a><a href="#sige-manual-doc-section-2">Flash-Optionen</a><a href="#sige-manual-doc-section-3">Schnittstellennutzung</a><a href="#sige-manual-doc-section-4">CPU/GPU/NPU/DDR</a></nav>

<span id="sige-manual-doc-section-1" className="armsom-section-anchor" />

### Erste Schritte {#sige-manual-getting-started}

Ist bereits ein startfähiges System installiert, benötigen Sie ein Netzteil und das Zubehör für den gewünschten Zugriff. Für eine Neuinstallation wählen Sie eMMC oder microSD und laden das Image für Ihr Board herunter.

#### Erforderliche Werkzeuge {#sige-manual-tools-required}

| Einsatz | Benötigte Ausstattung |
| --- | --- |
| eMMC beschreiben | Computer und USB-C-Datenkabel. Verbinden Sie den Computer mit dem USB-C-OTG-Anschluss des Boards. |
| Von microSD starten | Computer, Kartenleser und microSD-Karte (TF) ab 8 GB, mindestens Class 10. |
| Lokaler Desktop | HDMI-Monitor und -Kabel, USB-Tastatur und Maus. |
| Fernzugriff per SSH | Richten Sie bei der Ersteinrichtung Hostnamen, Benutzerkonto und Netzwerk ein und aktivieren Sie SSH. Für eine kabelgebundene Verbindung benötigen Sie ein Ethernetkabel. |

**Von ArmSoM getestete SanDisk-Karten**

8 GB Class 10, 32 GB für die Entwicklung, 32 GB für Dashcams und Überwachungskameras im Dauerbetrieb sowie 128 GB Class 10 microSDXC (48 MB/s).

**Optionales Zubehör**

- Als MIPI-Kamera oder -Display eignen sich [Camera Module 1](./armsom-camera-module1) und [Display 10 HD](./armsom-display-10-hd).
- Audiokabel, RTC-Batterie und Lüfter bei Bedarf an die passenden senkrechten 0,8-mm-Anschlüsse anschließen.

#### Stromversorgung {#sige-manual-power-supply}

Die folgende Tabelle zeigt die erforderlichen Leistungsspezifikationen für die Stromversorgung der ArmSoM-Sige-Serie. Sie können jedes hochwertige Netzteil verwenden, das den richtigen Strommodus bietet.

| Modell    | Empfohlene Leistung (Spannung/Strom) | Power-Modus |
| -------- | ---------------------------------- | ---------- |
| Sige7    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-PD     |
| Sige5    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-PD     |
| Sige3    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-PD     |
| Sige1    | 5V/2.5A, 12V/2A                    | Nicht-PD     |

Stecken Sie das Netzteil in den mit „PD Only“ gekennzeichneten Anschluss. Bitte achten Sie darauf, den richtigen Port zu verwenden!

<span id="doc-section-6" className="armsom-section-anchor" />

#### Zubehör {#accessories}

Das offizielle Zubehör für den ArmSoM-Sige soll Ihnen dabei helfen, die optimale Leistung Ihres Computers zu erreichen.

<div class="cards cards--two-column">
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
<a href="./sige-diy-case1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/sige-diy-case.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Sige DIY-Koffer 1</h2>
        <p>Das Metallgehäuse kombiniert eine hochwertige Konstruktion mit einem klaren, minimalistischen Design und verleiht ihm einen erstklassigen Touch.</p>
    </div>
</div>
</a>
<a href="./sige-active-cooling-kit#sige-blower" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/sige-active-cooling-fan-real.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Aktives Kühlset</h2>
        <p>Das aktive Kühlkit sorgt dafür, dass Sige auch bei anspruchsvollsten Aufgaben reibungslos läuft.</p>
    </div>
</div>
</a>
</div>

<span id="sige-manual-doc-section-2" className="armsom-section-anchor" />

### Flash-Optionen {#sige-manual-image-flashing}

<FlashOptions />

## Schnittstellen- und Leistungstests {#interface-performance-tests}

<span id="sige-manual-doc-section-3" className="armsom-section-anchor" />

### Schnittstellennutzung {#sige-manual-interface-usage}

Wenn Sie ArmSoM-Sige-Produkte zum ersten Mal verwenden, machen Sie sich bitte mit den Hardwareschnittstellen der einzelnen Produkte vertraut, um den folgenden Inhalt besser zu verstehen.

| Hardware-Schnittstelle | [Sige7](./armsom-sige7#hardware-interface) | [Sige5](./armsom-sige5#hardware-interface) | [Sige1](./armsom-sige1#hardware-interface) |
| ------------------ | ------------------------------------------ | ----------------------------------------- | ----------------------------------------- |

#### Debuggen Sie die serielle Schnittstelle {#sige-manual-debug-serial-port}

Schließen Sie das serielle USB-Kabel wie folgt an:

![armsom-sige7-debug](/img/sige/armsom-sige7-debug.png)

<div className="armsom-image-caption">armsom-sige7-debug</div>


| Sige7/5/3/1       | Verbindung | Serielles Modul |
| ----------------- | ---------- | ------------- |
| **GND** (Pin 6)   | --->       | GND           |
| **TX** (Pin 8)    | --->       | RX            |
| **RX** (Pin 10)   | --->       | TX            |

#### Ethernet-Port {#sige-manual-ethernet-port}

1. Stecken Sie zunächst ein Ende des Netzwerkkabels in den Ethernet-Port des ArmSoM-SigeX und verbinden Sie das andere Ende mit einem Router. Stellen Sie sicher, dass das Netzwerk funktionsfähig ist.
2. Nach dem Systemstart weist es dem Ethernet-Port automatisch über DHCP eine IP-Adresse zu, ohne dass eine zusätzliche Konfiguration erforderlich ist.
3. Um die IP-Adresse im ArmSoM-SigeX Linux-System zu überprüfen, verwenden Sie den folgenden Befehl:

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host
       valid_lft forever preferred_lft forever
2: enP4p65s0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether c6:9c:b0:7e:2b:1f brd ff:ff:ff:ff:ff:ff permaddr aa:a6:84:1b:0d:21
    inet 192.168.10.54/24 brd 192.168.10.255 scope global dynamic noprefixroute enP4p65s0
       valid_lft 86221sec preferred_lft 86221sec
    inet6 fe80::5bb0:d96f:926d:b334/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
3: enP2p33s0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether be:ed:22:01:47:d9 brd ff:ff:ff:ff:ff:ff permaddr a2:fb:fa:79:de:fb
4: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state DORMANT group default qlen 1000
    link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
```

Es gibt drei Möglichkeiten, die IP-Adresse von ArmSoM-SigeX nach dem Start zu überprüfen:

- Schließen Sie einen HDMI-Monitor an, melden Sie sich beim System an und verwenden Sie den Terminalbefehl `ip a` um die IP-Adresse anzuzeigen.
- Benutzen Sie die [Debuggen Sie die serielle Schnittstelle](#sige-manual-debug-serial-port) Terminal und geben Sie die ein `ip a` Befehl zum Überprüfen der IP-Adresse.
- Wenn weder der serielle Debug-Port noch der HDMI-Monitor verfügbar sind, können Sie die IP-Adresse des ArmSoM-SigeX-Ethernet-Ports über die Verwaltungsschnittstelle des Routers überprüfen. Bei dieser Methode kann es jedoch vorkommen, dass die IP-Adresse ArmSoM-SigeX nicht angezeigt wird. Wenn Sie es nicht sehen können, versuchen Sie die folgenden Schritte zur Fehlerbehebung:
  - Überprüfen Sie, ob das Linux-System ordnungsgemäß gestartet ist. Wenn das grüne Licht am ArmSoM-SigeX dauerhaft leuchtet, bedeutet dies im Allgemeinen, dass das System korrekt gestartet wurde; Wenn nur das rote Licht leuchtet, wurde das System nicht ordnungsgemäß gebootet.
  - Stellen Sie sicher, dass das Netzwerkkabel fest angeschlossen ist, oder versuchen Sie es mit einem anderen Kabel.
  - Versuchen Sie es mit einem anderen Router. Zu den häufigen Problemen mit Routern gehört, dass IP-Adressen nicht oder nicht richtig zugewiesen werden können, sie aber nicht auf der Schnittstelle des Routers angezeigt werden.
  - Wenn kein alternativer Router verfügbar ist, verwenden Sie einen HDMI-Monitor oder den seriellen Debug-Port, um die IP-Adresse zu überprüfen.

:::tip

Beachten Sie, dass für die automatische Zuweisung einer IP-Adresse durch DHCP an den ArmSoM-SigeX keine zusätzliche Konfiguration erforderlich ist.

:::

4. Benutzen Sie die `ping` Tool zur Überprüfung der Netzwerkkonnektivität.

Der Befehl zum Testen der Netzwerkkonnektivität ist unten dargestellt. Sie können das stoppen `ping` Befehl mit der Tastenkombination Strg+C.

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

#### WIFI {#sige-manual-wifi}

Die Produkte der ArmSoM-Sige-Serie verfügen über ein integriertes WLAN-Modul, sodass keine externen Netzwerkgeräte erforderlich sind. Sie verwenden a [Standardantenne der 4ten Generation](https://www.armsom.org/product-page/sige7-metal-shell).

**Herstellen einer Verbindung zu WLAN über die Befehlszeile im Server-Image**

1. Melden Sie sich zunächst mit einer der folgenden Methoden beim Linux-System an:
   - Wenn der ArmSoM-SigeX an ein Netzwerkkabel angeschlossen ist, können Sie sich remote über SSH anmelden.
   - Wenn das ArmSoM-SigeX über einen seriellen Debug-Port angeschlossen ist, verwenden Sie ein serielles Terminal, um sich beim Linux-System anzumelden.
   - Wenn der ArmSoM-SigeX an einen HDMI-Monitor angeschlossen ist, können Sie sich über das HDMI-Display am Linux-System anmelden.

2. Benutzen Sie die `nmcli dev wifi` Befehl zum Scannen nach verfügbaren WLAN-Hotspots:

   ```bash
   # 1. Enable WIFI
   armsom@armsom:~$ nmcli r wifi on
   # 2. Scan for WIFI
   armsom@armsom:~$ nmcli dev wifi
   # 3. Connect to a WIFI network
   armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_password"
   ```

   ![wifi-nmcli-scan](/img/general-tutorial/wifi-nmcli-scan.png)

3. Benutzen Sie die `nmcli` Befehl zum Herstellen einer Verbindung zum gescannten WLAN:

   - Ersetzen `wifi_name` mit dem Namen des WLAN-Hotspots, zu dem Sie eine Verbindung herstellen möchten.
   - Ersetzen `wifi_password` mit dem Passwort für den WLAN-Hotspot.

   ```bash
   armsom@armsom:~$ nmcli dev wifi connect "ydtx_5G" password "ydtx123456"
   Device 'wlan0' successfully activated with "wlan0b6d10bba-e1d5-4b6d-a17f-7d5ab44bbb6f".
   ```

4. Benutzen Sie die `ip addr show wlan0` Befehl zum Anzeigen der WLAN-IP-Adresse:

   ```bash
   armsom@armsom:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86321sec preferred_lft 86321sec
       inet6 fe80::850d:3119:e0:afa3/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

5. Benutzen Sie die `ping` Befehl zum Testen der WIFI-Netzwerkkonnektivität. Sie können das unterbrechen `ping` Befehl mit der Tastenkombination Strg+C:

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

**Herstellen einer Verbindung zu WIFI über die GUI auf dem Server-Image**

1. Melden Sie sich mit einer der folgenden Methoden beim Linux-System an:
   - Wenn das Entwicklungsboard an ein Netzwerkkabel angeschlossen ist, können Sie sich remote über SSH anmelden.
   - Wenn das Entwicklungsboard über einen seriellen Debug-Port angeschlossen ist, verwenden Sie ein serielles Terminal, um sich beim Linux-System anzumelden (verwenden Sie MobaXterm für serielle Software, da Minicom die grafische Oberfläche nicht anzeigen kann).
   - Wenn das Entwicklungsboard mit einem HDMI-Monitor verbunden ist, melden Sie sich über das HDMI-Display am Linux-System an.

2. Geben Sie die ein `nmtui` Befehl im Terminal, um die WIFI-Verbindungsschnittstelle zu öffnen:

   ![wifi-nmcli](/img/general-tutorial/wifi-nmcli.png)

   ```bash
   armsom@armsom:~$ nmtui
   ```

3. Wählen Sie „Verbindung aktivieren“ und drücken Sie die Eingabetaste:

   ![wifi-nmcli-connect](/img/general-tutorial/wifi-nmcli-connect.png)

4. Wählen Sie den WLAN-Hotspot aus, mit dem Sie eine Verbindung herstellen möchten, und geben Sie das Passwort ein. Nach einer erfolgreichen Verbindung erscheint ein Sternchen „*“ neben dem Namen des verbundenen WLANs:

   ![wifi-nmcli-success](/img/general-tutorial/wifi-nmcli-success.png)

5. Benutzen Sie die `ip addr show wlan0` Befehl zum Anzeigen der WLAN-IP-Adresse:

   ```bash
   armsom@armsom:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86316sec preferred_lft 86316sec
       inet6 fe80::a422:3494:3147:92d/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

6. Benutzen Sie die `ping` Befehl zum Testen der WIFI-Netzwerkkonnektivität. Sie können das unterbrechen `ping` Befehl mit der Tastenkombination Strg+C:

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

1. Klicken Sie auf dem Desktop auf das Netzwerkkonfigurationssymbol (stellen Sie sicher, dass Sie während des WLAN-Tests kein Netzwerkkabel anschließen).
2. Nachdem Sie eine WLAN-Verbindung hergestellt haben, öffnen Sie einen Browser, um zu prüfen, ob Sie auf das Internet zugreifen können:

   ![wifi-desktop-set](/img/general-tutorial/wifi-desktop-set.png)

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

#### BT {#sige-manual-bt}

```
# 1. Activate bluetooth  
armsom@armsom:~$ service bluetooth start
# 2. Enter to bluetoothctl
armsom@armsom:~$ bluetoothctl
# 3. Input the below commands to connect
armsom@armsom:~$ power on
armsom@armsom:~$ agent on
armsom@armsom:~$ default-agent
armsom@armsom:~$ scan on
armsom@armsom:~$ pair yourDeviceMAC
```
#### HDMI {#sige-manual-hdmi}

| Modell | Sige7 | Sige5 | Sige3 | Sige1 |
| ----- | ----- | ----- | ----- | ----- |
| Auflösung | 8Kp60 | 4Kp120 | 4Kp60 | 4Kp60 |

1. Verbinden Sie den ArmSoM-Sige über ein HDMI-Kabel mit einem HDMI-Display.
2. Wenn nach dem Booten des Linux-Systems auf dem HDMI-Display ein Bild angezeigt wird, funktioniert die HDMI-Schnittstelle ordnungsgemäß.

:::tip

Beachten Sie, dass viele Laptops zwar über HDMI-Anschlüsse verfügen, aber normalerweise nur über einen HDMI-Ausgang verfügen und HDMI nicht unterstützen. Dies bedeutet, dass Sie den HDMI-Ausgang von einem anderen Gerät nicht auf dem Bildschirm des Laptops anzeigen können. Bevor Sie den HDMI des Entwicklungsboards an den HDMI-Anschluss eines Laptops anschließen, stellen Sie sicher, dass Ihr Laptop HDMI in der Funktionalität unterstützt. Wenn keine Anzeige erfolgt, prüfen Sie zunächst, ob es sich bei Ihrem System um eine Desktop-Version handelt; Serverversionen zeigen möglicherweise nur ein Terminal an.

:::

##### HDMI zum VGA-Anzeigetest {#sige-manual-hdmi-to-vga-display-test}
1. Benötigtes Zubehör:
- HDMI zu VGA-Konverter
- Ein VGA-Kabel und ein Display mit VGA-Anschluss

2. Der HDMI-zu-VGA-Anzeigetest ist unten dargestellt:

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip

Bei Verwendung der HDMI-zu-VGA-Konvertierung ist keine zusätzliche Konfiguration für die ArmSoM-Sige-Produkte oder das Linux-System erforderlich. Wenn Probleme auftreten, überprüfen Sie den HDMI-zu-VGA-Konverter, das VGA-Kabel und das Display auf Probleme.

:::
#### USB {#sige-manual-usb}

| Modell | Sige7 | Sige5 | Sige3 | Sige1 |
| ----- | ----- | ----- | ----- | ----- |
| USB | 1x Typ-C 3.0, 1x USB3.0, 1x USB2.0 | 1x Typ-C 3.0, 1x USB3.0, 1x USB2.0 | 1x Typ-C 3.0, 1x USB3.0, 1x USB2.0 | 2x USB2.0 |

:::info

USB-Schnittstellen können durch den Einsatz eines USB-Hubs erweitert werden.

:::

##### Testen von USB Maus oder Tastatur {#sige-manual-testing-usb-mouse-or-keyboard}
1. Stecken Sie eine USB-Tastatur in den USB-Anschluss des ArmSoM-Sige-Produkts.
2. Verbinden Sie das ArmSoM-Sige-Produkt mit einem HDMI-Display.
3. Wenn die Maus oder Tastatur das System normal bedient, funktioniert die USB-Schnittstelle ordnungsgemäß (die Maus funktioniert nur in Desktop-Versionen des Systems).

##### Testen des USB Speichergeräts {#sige-manual-testing-usb-storage-device}
1. Stecken Sie ein USB-Flash-Laufwerk oder eine USB externe Festplatte in den USB-Anschluss des ArmSoM-Sige-Produkts.
2. Führen Sie den folgenden Befehl aus; wenn du siehst `sdX` Ausgabe, das Laufwerk USB wurde erfolgreich erkannt:
```
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0  122880000 sda
```
3. Benutzen Sie die `mount` Befehl zum Mounten des Laufwerks USB `/mnt` und sehen Sie sich die Dateien auf dem Laufwerk USB an:
```
armsom@armsom:~$ sudo mount /dev/sda1 /test/
```
4. Verwenden Sie nach der Montage die `df -h` Befehl zum Überprüfen der Kapazitätsauslastung und des Bereitstellungspunkts des Laufwerks USB:
```
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /test
```

##### USB Kamera {#sige-manual-usb-camera}

1. Bereiten Sie eine USB-Kamera vor, die das UVC-Protokoll unterstützt, und schließen Sie sie an den USB-Anschluss des ArmSoM-Sige-Produkts an.

2. Ermitteln Sie mit `v4l2-ctl --list-devices` den Aufnahme-Geräteknoten der USB-Kamera. In diesem Beispiel ist es `/dev/video40`.
```
armsom@armsom:~$ v4l2-ctl --list-devices
Logitech HD Webcam C93 (usb-xhci-hcd.5.auto-1):
        /dev/video40
        /dev/video41
        /dev/media4
```

3. In einer Desktop-Sitzung können Sie die USB-Kamera direkt mit Cheese/guvcview öffnen. Eine Anleitung finden Sie unter [ArmSoM Kameraanwendungen](../Advanced%20Manual/2.armsom-camera.md).

![sige-usb-cam](/img/general-tutorial/sige-usb-cam.webp)

<div className="armsom-image-caption">sige-usb-cam</div>

So nehmen Sie ein Foto auf:
```bash
gst-launch-1.0 v4l2src device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw,format=NV12,width=1920,height=1080 ! jpegenc ! multifilesink location=/home/armsom/test.jpg;
```

So nehmen Sie ein Video auf:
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


#### M.2 Schlüssel M {#sige-manual-m2-key-m}

Der ArmSoM-Sige7/5/3 bietet einen M.2 Key M-Anschluss:

- Das Produkt verfügt auf der Rückseite über einen M.2 Key M-Anschluss. Die Platine verfügt über ein standardmäßiges M.2 2280-Montageloch für den Einsatz einer M.2 2280 NVMe SSD.  
  **<font color='red'>Hinweis: Diese M.2-Schnittstelle unterstützt keine M.2 SATA SSDs.</font>**

```
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ mount /dev/nvme0n1 temp
```

#### Audio {#sige-manual-audio}

Zeigen Sie die verfügbaren Soundkarten an.

```bash
armsom@armsom:~$ aplay -l
**** List of PLAYBACK Hardware Devices ****
card 0: rockchipdp0 [rockchip-dp0], device 0: rockchip-dp0 spdif-hifi-0 [rockchip-dp0 spdif-hifi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
card 1: rockchiphdmi [rockchip-hdmi], device 0: rockchip-hdmi i2s-hifi-0 [rockchip-hdmi i2s-hifi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
card 2: rockchipes8388c [rockchip,es8388-codec], device 0: 2a610000.sai-ES8323 HiFi ES8323 HiFi-0 [2a610000.sai-ES8323 HiFi ES8323 HiFi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
```

Testen Sie mit den mitgelieferten Audiodateien einmal den linken und einmal den rechten Kanal. `CARD=rockchipes8388c` wählt die integrierte Soundkarte aus.

```bash
speaker-test -D plughw:CARD=rockchipes8388c,DEV=0 -c 2 -t wav -l 1
```

Sie können auch eine eigene WAV-Datei abspielen. Ersetzen Sie `/path/to/youraudio.wav` durch den Pfad zur Datei.

```bash
# plughw:2,0 wählt die Soundkarte rockchipes8388c mit dem Index 2.
aplay -D plughw:2,0 /path/to/youraudio.wav
```

:::tip Mikrofonanschluss

Auf der Platine sind zwei Mikrofon-Testpads vorgesehen, `T34` und `T35`. Für Aufnahmen mit dem integrierten Audio-Codec müssen Sie ein externes Mikrofon an diese beiden Pads löten. Der Kopfhöreranschluss dient nur zur Wiedergabe.

:::

#### FAN {#sige-manual-fan}

Das Sige5 hat einen 5-V-Lüfteranschluss mit einem 0,8-mm-Steckverbinder. Das System regelt den Lüfter standardmäßig anhand der Temperatur.

Die Tabelle zeigt die Temperaturschwellen und PWM-Werte im SDK. Je nach Kernel und Gerätebaum können die Werte abweichen.

| Temperatur | Kühlstufe | PWM |
| --- | --- | --- |
| Unter 50 °C | 0 | 0 |
| 50–55 °C | 1 | 50 |
| 55–60 °C | 2 | 100 |
| 60–65 °C | 3 | 150 |
| 65–70 °C | 4 | 200 |
| Ab 70 °C | 5 | 255 |

Lesen Sie den aktuellen PWM-Wert (0–255) aus.

```bash
cd /sys/devices/platform/pwm-fan/hwmon/hwmon*
cat pwm1
```

Setzen Sie den PWM-Wert auf 255, um den Lüfter mit voller Drehzahl zu testen.

```bash
echo 255 | sudo tee pwm1
```

Stellen Sie nach dem Test den zuvor gelesenen PWM-Wert wieder her. War er zum Beispiel `0`, führen Sie den folgenden Befehl aus.

```bash
echo 0 | sudo tee pwm1
```

#### 40 PIN {#sige-manual-40-pin}

Sige-Produkte bieten einen 40-PIN GPIO-Header, der mit den meisten Sensoren auf dem Markt kompatibel ist.   

##### Anleitung zur Verkabelung des Armbian {#sige-manual-wiring-armbian-instructions}

Laden Sie den wiringOP-Code herunter von [Verkabelung-Armbian](https://github.com/ArmSoM/wiring-armbian).

- Testen Sie die Ausgabe des `gpio readall` Befehl wie unten gezeigt:

<details>
<summary>Historische Ausgabe (eine andere Platine; nicht die Pinbelegung dieser Platine)</summary>

Zur historischen Referenz aufbewahrt. Verwenden Sie für die Verkabelung die 40Pin-Tabelle oben. Bestätigen Sie wPi-Indizes mit einem Tool, das dieses Board unterstützt.

:::note

Das Folgende ist eine historische Sige7-Ausgabe von WiringOP, keine Verkabelungsreferenz für aktuelle Platinen. Die alte Zuordnung für die Pins 13/15 unterscheidet sich vom V1.1-Schema: 13=GPIO3_C0 (112), 15=GPIO3_B7 (111). Befolgen Sie die Pin-Definition des Produkts und überprüfen Sie die installierte WiringOP-Platinenzuordnung. Verwenden Sie diese Beispielnummern nicht für andere Sige-Modelle.

:::

```
 +------+-----+----------+--------+---+  ArmSoM-Sige7(BPI-M7) +---+--------+----------+-----+------+  
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |  
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+  
 |      |     |     3.3V |        |   |  1 || 2  |   |        | 5V       |     |      |  
 |  139 |   0 |    SDA.7 |     IN | 1 |  3 || 4  |   |        | 5V       |     |      |  
 |  138 |   1 |    SCL.7 |     IN | 1 |  5 || 6  |   |        | GND      |     |      |  
 |  115 |   2 |    PWM15 |    OUT | 0 |  7 || 8  | 1 | ALT10  | GPIO0_B5 | 3   | 13   |  
 |      |     |      GND |        |   |  9 || 10 | 1 | ALT10  | GPIO0_B6 | 4   | 14   |  
 |  113 |   5 | GPIO3_C1 |     IN | 0 | 11 || 12 | 1 | IN     | GPIO3_B5 | 6   | 109  |  
 |  111 |   7 | GPIO3_B7 |     IN | 0 | 13 || 14 |   |        | GND      |     |      |  
 |  112 |   8 | GPIO3_C0 |     IN | 0 | 15 || 16 | 0 | IN     | GPIO3_A4 | 9   | 100  |  
 |      |     |     3.3V |        |   | 17 || 18 | 1 | IN     | GPIO4_C4 | 10  | 148  |  
 |   42 |  11 | SPI0_TXD |     IN | 1 | 19 || 20 |   |        | GND      |     |      |  
 |   41 |  12 | SPI0_RXD |     IN | 1 | 21 || 22 |   |        | SARADC_IN4 |     |      |  
 |   43 |  14 | SPI0_CLK |     IN | 1 | 23 || 24 | 1 | IN     | SPI0_CS0 | 15  | 44   |  
 |      |     |      GND |        |   | 25 || 26 | 1 | IN     | SPI0_CS1 | 16  | 45   |  
 |  150 |  17 | GPIO4_C6 |     IN | 1 | 27 || 28 | 0 | OUT    | GPIO4_C5 | 18  | 149  |  
 |   63 |  19 | GPIO1_D7 |     IN | 1 | 29 || 30 |   |        | GND      |     |      |  
 |   47 |  20 | GPIO1_B7 |     IN | 1 | 31 || 32 | 0 | IN     | GPIO3_C2 | 21  | 114  |  
 |  103 |  22 | GPIO3_A7 |     IN | 1 | 33 || 34 |   |        | GND      |     |      |  
 |  110 |  23 | GPIO3_B6 |     IN | 0 | 35 || 36 | 0 | IN     | GPIO3_B1 | 24  | 105  |  
 |    0 |  25 | GPIO0_A0 |     IN | 1 | 37 || 38 | 0 | IN     | GPIO3_B2 | 26  | 106  |  
 |      |     |      GND |        |   | 39 || 40 | 1 | IN     | GPIO3_B3 | 27  | 107  |  
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+  
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |  
 +------+-----+----------+--------+---+  ArmSoM-Sige7(BPI-M7) +---+--------+----------+-----+------+  
```

</details>

- Stellen Sie den GPIO-Pin auf den Ausgabemodus ein. Der dritte Parameter erfordert die wPi-Nummer, die dem Pin entspricht.

```
armsom@armsom:~$ sudo gpio mode 2 out
```

- Stellen Sie den GPIO-Pin so ein, dass er einen niedrigen Pegel ausgibt. Nach der Einstellung können Sie die Spannung am Pin mit einem Multimeter messen; Wenn 0V angezeigt wird, wurde der niedrige Pegel erfolgreich eingestellt.

```
armsom@armsom:~$ sudo gpio write 2 0
```

- Stellen Sie den GPIO-Pin so ein, dass ein hoher Pegel ausgegeben wird. Nach der Einstellung können Sie die Spannung am Pin mit einem Multimeter messen; Wenn 3.3V angezeigt wird, wurde der hohe Pegel erfolgreich eingestellt.

```
armsom@armsom:~$ sudo gpio write 2 1
```

- Die Einrichtungsmethode für andere Pins ist ähnlich; Ändern Sie einfach die wPi-Nummer in die entsprechende Pin-Nummer.

#### RGB LED {#sige-manual-rgb-led}

Sige verfügt über zwei Benutzeranzeige-LEDs: eine grüne LED und eine rote LED. 

- Grüne Benutzer-LED  
  Zeigt ständig an, dass der Kernel standardmäßig ausgeführt wird.   

- Rote Benutzer-LED
  Standardmäßig deaktiviert, kann vom Benutzer gesteuert werden.  

Benutzer können mit Befehlen steuern:   

```  
armsom@armsom:~$ sudo su
armsom@armsom:~$ echo timer > /sys/class/leds/red/trigger
armsom@armsom:~$ echo activity > /sys/class/leds/red/trigger
```

#### RTC {#sige-manual-rtc}

- Die Seite verfügt über eine **hym8563** RTC-Chip.  
- Legen Sie zunächst die RTC-Batterie über den 2-Pin-Header ein, um den RTC-IC mit Strom zu versorgen.
- Beachten Sie, dass wir die RTC-Batterie im RTC-Anschluss belassen und das erstellte RTC-Hym8563-Gerät bestätigen sollten. 

```bash 
armsom@armsom:~$ dmesg | grep rtc
[ 6.407133] rtc-hym8563 6-0051: rtc information is valid  
[ 6.412731] rtc-hym8563 6-0051: registered as rtc0  
[ 6.413779] rtc-hym8563 6-0051: setting system clock to 2022-06-22T01:22:26 UTC (1655860946)  
```

- Suchen Sie nach rtc0 und verwenden Sie dann die folgenden Befehle, um die Systemzeit einzustellen und mit rtc0 zu synchronisieren:  

```bash
armsom@armsom:~$ hwclock -r
2023-11-03 10:32:40.461910+00:00  
armsom@armsom:~$ date
Fri 3rd Nov 10:33:12 UTC 2023
armsom@armsom:~$ hwclock -w
armsom@armsom:~$ hwclock -r
armsom@armsom:~$ poweroff
```

- Schalten Sie die RTC-Batterie für 10+ Minuten aus, legen Sie die Batterie erneut ein und starten Sie Sige7 und prüfen Sie, ob RTC mit der Systemuhr synchronisiert ist:   

```bash
armsom@armsom:~$ hwclock -r
2023-11-03 10:35:40.461910+00:00  
armsom@armsom:~$ date
Fri 3rd Nov 10:36:01 UTC 2023
```

#### MIPI-CSI {#sige-manual-mipi-csi}

| Anschluss | Kameramodul | Sensorauflösung und Bildrate |
| --- | --- | --- |
| MIPI-CSI0 · CAM0 (J12) | [ArmSoM Camera Module 1 (OV13850)](#sige-manual-using-armsom-camera-module1) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| MIPI-CSI0 · CAM0 (J12) | [SC132GS (DC132, Farbe)](#sige-manual-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |
| MIPI-CSI1 · CAM1 (J25) | [ArmSoM Camera Module 1 (OV13850)](#sige-manual-using-armsom-camera-module1) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| MIPI-CSI1 · CAM1 (J25) | [SC132GS (DC132, Farbe)](#sige-manual-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |

:::caution Achtung

- **Vor dem Ein- oder Ausstecken des Flachbandkabels die Stromversorgung trennen.** Bei abweichender Beschriftung gilt J12 (CAM0) und J25 (CAM1).
- Bei OV13850 an J12 `PWM2_CH6_M2` deaktivieren. Bei jeder Kamera an J25 `UART2-M2` deaktivieren.

:::

**Kamera über die Befehlszeile aktivieren (alle Systeme)**

Entfernen Sie in der Bootkonfiguration das `#` vor dem Eintrag für Ihren Anschluss und Ihr Modul. Kommentieren Sie die übrigen Kameraeinträge für diesen Anschluss aus.

```bash
sudo nano /boot/uEnv/uEnvarmsom-sige5.txt
```

```ini
# MIPI-CSI0 · CAM0 (J12)
#dtoverlay=/dtb/overlay/rk3576-armsom-sige5-camera-ov13850-cs0-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3576-armsom-sige5-camera-sc132gs-cs0-overlay.dtbo

# MIPI-CSI1 · CAM1 (J25)
#dtoverlay=/dtb/overlay/rk3576-armsom-sige5-camera-ov13850-cs1-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3576-armsom-sige5-camera-sc132gs-cs1-overlay.dtbo
```

**Grafisches Menü · nur ArmSoM OS**

Führen Sie im Terminal `sudo armsom-overlay` aus. Navigieren Sie mit ↑/↓ und verwenden Sie die Leertaste (Space), um das bisherige Modul abzuwählen und das neue am selben Anschluss auszuwählen. Drücken Sie Esc, wählen Sie unter **Review** die Option **OK** und drücken Sie Enter. Siehe [Anleitung zur Overlay-Konfiguration](/advanced-manual/overlay#menu-config).

Führen Sie nach dem Speichern bei beiden Methoden `sudo reboot` aus. Fehlt das Overlay, aktualisieren Sie den Kernel und die Device-Tree-Dateien für Ihre Platine.

<span id="camera-list" className="armsom-section-anchor" />

**Kameras und Videogeräte anzeigen**

```bash
armsom-camera list
```

<details>
<summary>Beispielausgabe</summary>

```text
ov13850-m00  OV13850  J12  /dev/video31  /dev/v4l-subdev2
  2112x1568 @ 30 fps  (default 30 fps)
  4224x3136 @ 7.5 fps
sc132gs-m01  SC132GS  J25  /dev/video22  /dev/v4l-subdev7
  1080x1280 @ 15, 25, 30, 60, 120 fps  (default 60 fps)
  ISP scale (preview/photo/video only): 540x640@30, 540x640@60
```

</details>

Ermitteln Sie anhand von Modell und Anschluss das passende Gerät `/dev/videoN` und setzen Sie es in den Befehlen unten ein. Bei zwei baugleichen Kameras verwenden Sie die ID oder das Videogerät aus `list` anstelle des Modells.

<details>
<summary>Kamerawerkzeuge bei Bedarf installieren</summary>

Falls `gst-launch-1.0` fehlt, führen Sie die folgenden Befehle aus.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

Fotos und Videos lassen sich auf Desktop- und Server-Systemen aufnehmen. Die Vorschau erfordert einen Desktop. Mit `Ctrl+C` beenden. Beenden Sie vor dem Wechsel alle Aufnahmen und Vorschauen.

##### ArmSoM Camera Module 1 (OV13850) {#sige-manual-using-armsom-camera-module1}

[ArmSoM Camera Module 1](/armsom-camera-module1)

**Standard beim Start · 2112×1568 @ 30 fps**

Die Belichtungsautomatik kann die Bildrate senken. Dann dauert die Aufnahme derselben Bildanzahl länger.

<span id="sige-manual-capture-images-using-v4l2-ctl" className="armsom-section-anchor" />

**JPEG-Foto aufnehmen**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video31 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850.jpg
```

<span id="sige-manual-record-video-using-gst-launch-10" className="armsom-section-anchor" />

**H.264-Video aufnehmen (MP4, 300 Bilder)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video31 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    mpph264enc ! h264parse ! mp4mux ! filesink location=ov13850.mp4
```

**Vorschau auf dem Desktop (Fenstergröße: 1056×784)**

```bash
gst-launch-1.0 v4l2src device=/dev/video31 io-mode=mmap ! \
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
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -q v4l2src device=/dev/video31 io-mode=mmap num-buffers=15 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850-full.jpg
```

**Etwa 10 Sekunden H.264-Video aufnehmen (MP4)**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -e v4l2src device=/dev/video31 io-mode=mmap num-buffers=75 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    mpph264enc level=52 ! h264parse ! mp4mux ! filesink location=ov13850-full.mp4
```

**Vorschau auf dem Desktop (Fenstergröße: 1056×784)**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 v4l2src device=/dev/video31 io-mode=mmap ! \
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

##### SC132GS (DC132) {#sige-manual-sc132gs}

**Standard beim Start · 1080×1280 @ 60 fps**

**JPEG-Foto aufnehmen**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video22 io-mode=mmap num-buffers=120 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs.jpg
```

**Etwa 10 Sekunden H.264-Video aufnehmen (MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video22 io-mode=mmap num-buffers=600 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    identity drop-allocation=true ! queue max-size-buffers=24 max-size-bytes=0 max-size-time=0 ! \
    mpph264enc level=51 ! h264parse ! mp4mux ! filesink location=sc132gs.mp4
```

**Vorschau auf dem Desktop (Fenstergröße: 756×896)**

```bash
gst-launch-1.0 v4l2src device=/dev/video22 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videoscale ! video/x-raw,width=756,height=896 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>Wechsel zu 1080×1280 @ 120 fps</summary>

Alle fünf Bildraten verwenden dieselbe ISP39-IQ-Datei. Für 120 fps müssen Kernel und Overlay 300 und 600 MHz unterstützen. 15, 25 und 30 fps sind nur mit einer einzelnen SC132GS verfügbar.

```bash
sudo armsom-camera set --camera sc132gs --fps 120
armsom-camera status --camera sc132gs
```

**JPEG-Foto aufnehmen**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video22 io-mode=mmap num-buffers=240 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs-120.jpg
```

**Etwa 10 Sekunden H.264-Video aufnehmen (MP4)**

```bash
taskset -c 4-7 gst-launch-1.0 -e v4l2src device=/dev/video22 io-mode=dmabuf num-buffers=1200 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    queue max-size-buffers=24 max-size-bytes=0 max-size-time=0 ! \
    mpph264enc level=51 ! h264parse ! mp4mux ! filesink location=sc132gs-120.mp4
```

**Vorschau auf dem Desktop (Fenstergröße: 756×896)**

```bash
gst-launch-1.0 v4l2src device=/dev/video22 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videoscale ! video/x-raw,width=756,height=896 ! \
    videoconvert ! ximagesink sync=false
```

Ersetzen Sie `120` durch die gewünschte Bildrate und passen Sie `framerate` in GStreamer an.

**Standardmodus wiederherstellen**

Bei 120 fps wechseln die schnellen CPU-Kerne automatisch in den Leistungsmodus. Wählen Sie nach der Aufnahme eine andere Bildrate oder führen Sie `reset` aus, um die vorherige Frequenzregelung wiederherzustellen.

```bash
sudo armsom-camera reset --camera sc132gs
```

</details>

:::tip

Auf dem Debian 12-Desktop können Sie Kamera und Modus auch in Cheese und guvcview auswählen. Siehe [Kameraanwendungen für ArmSoM](/advanced-manual/armsom-camera).

:::

#### MIPI DSI {#sige-manual-mipi-dsi}

Der ArmSoM-Sige7/5/3 unterstützt eine maximale Auflösung von bis zu 4K@60Hz.

1. Schließen Sie die Kabel wie in der Abbildung unten gezeigt an.

<div className="sige5-dsi-wiring">

[![sige7-display-10-hd](/img/general-tutorial/display-10-hd.png)](/img/general-tutorial/display-10-hd.png)

</div>

<div className="armsom-image-caption">sige7-display-10-hd</div>


2. Konfigurieren des 10.1-Zoll MIPI LCD-Bildschirms

- Standardmäßig ist für das Linux-Bild die MIPI-LCD-Bildschirmkonfiguration nicht aktiviert. Um den MIPI LCD-Bildschirm verwenden zu können, müssen Sie ihn manuell aktivieren.

- Benutzen `nano` um das zu öffnen `/boot/armbianEnv.txt` Datei:

```bash
sudo nano /boot/armbianEnv.txt
```

- Suchen Sie in dieser Datei das Schlüsselwort „overlays=" oder fügen Sie es hinzu.

```bash
// Choose according to your product
overlays=armsom-sige7-display-10hd // Sige7
overlays=armsom-sige5-display-10hd // Sige5
overlays=armsom-sige3-display-10hd // Sige3
```

Tastenkombinationen: Strg + S zum Speichern Strg + X zum Beenden

Starten Sie das Gerät nach der Bearbeitung neu, um die Overlays-Einstellungen zu übernehmen und Display 10 HD zu unterstützen.

<span id="sige-manual-doc-section-4" className="armsom-section-anchor" />

### CPU/GPU/NPU/DDR {#sige-manual-cpugpunpuddr}

Im folgenden Beispiel wird Sige7 verwendet, um zu veranschaulichen, wie die festen Frequenz- und Leistungsmodi für CPU, GPU, NPU und DDR festgelegt werden.

#### Feste Frequenzeinstellungen {#sige-manual-fixed-frequency-settings}
##### CPU-Festfrequenz {#sige-manual-cpu-fixed-frequency}
Die ArmSoM-Sige7 CPU besteht aus 4 A55-Kernen und 4 A76-Kernen, die in drei separaten Gruppen verwaltet werden. Die Knoten lauten wie folgt:

```
/sys/devices/system/cpu/cpufreq/policy0: (corresponding to 4 A55: CPU0-3)
affected_cpus     cpuinfo_max_freq  cpuinfo_transition_latency  scaling_available_frequencies  scaling_cur_freq  scaling_governor  scaling_min_freq  stats
cpuinfo_cur_freq  cpuinfo_min_freq  related_cpus                scaling_available_governors    scaling_driver    scaling_max_freq  scaling_setspeed

/sys/devices/system/cpu/cpufreq/policy4: (corresponding to 2 A76: CPU4-5)
affected_cpus     cpuinfo_max_freq  cpuinfo_transition_latency  scaling_available_frequencies  scaling_cur_freq  scaling_governor  scaling_min_freq  stats
cpuinfo_cur_freq  cpuinfo_min_freq  related_cpus                scaling_available_governors    scaling_driver    scaling_max_freq  scaling_setspeed

/sys/devices/system/cpu/cpufreq/policy6: (corresponding to 2 A76: CPU6-7)
affected_cpus     cpuinfo_max_freq  cpuinfo_transition_latency  scaling_available_frequencies  scaling_cur_freq  scaling_governor  scaling_min_freq  stats
cpuinfo_cur_freq  cpuinfo_min_freq  related_cpus                scaling_available_governors    scaling_driver    scaling_max_freq  scaling_setspeed

armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_frequencies // Get current supported CPU frequencies
408000 600000 816000 1008000 1200000 1416000 1608000 1800000 2016000 2208000 2400000 
armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_governors // Get CPU operating modes
conservative ondemand userspace powersave performance schedutil 
```

Der Standardwert ist der automatische Frequenzskalierungsmodus: schedutil (zum Wiederherstellen auf diesen Modus einstellen).

###### Manuelle Festfrequenzeinstellungen {#sige-manual-manual-fixed-frequency-settings}
```
armsom@armsom:~$ echo userspace | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 2016000 | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_setspeed > /dev/null  # Set frequency to 2016000
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq  # Verify if set successfully
2016000
```
Die anderen beiden CPU-Gruppen können durch Bedienung der entsprechenden Knoten auf ähnliche Weise eingestellt werden.

##### Feste GPU-Frequenz {#sige-manual-gpu-fixed-frequency}
###### GPU-Knotenpfad {#sige-manual-gpu-node-path}
```
armsom@armsom:~$ ls /sys/class/devfreq/fb000000.gpu/
available_frequencies  cur_freq  governor  max_freq  name              power      target_freq  trans_stat
available_governors    device    load      min_freq  polling_interval  subsystem  timer        uevent
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/available_frequencies  // Get supported GPU frequencies
1000000000 900000000 800000000 700000000 600000000 500000000 400000000 300000000 200000000
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/available_governors // Get GPU operating modes
dmc_ondemand userspace powersave performance simple_ondemand
```
Die Standardeinstellung ist der automatische Frequenzskalierungsmodus: simple_ondemand (zum Wiederherstellen auf diesen Modus einstellen).

###### Manuelle Festfrequenzeinstellungen {#sige-manual-manual-fixed-frequency-settings-1}
```
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/fb000000.gpu/governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 1000000000 | sudo tee /sys/class/devfreq/fb000000.gpu/userspace/set_freq > /dev/null  # Set frequency to 1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/cur_freq  // Verify if set successfully
1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/load   // Check GPU load
28@300000000Hz
```

##### DDR-Festfrequenz {#sige-manual-ddr-fixed-frequency}
###### DDR-Knotenpfad {#sige-manual-ddr-node-path}
```
armsom@armsom:~$ ls /sys/class/devfreq/dmc/
available_frequencies  cur_freq  downdifferential  load      min_freq  polling_interval  subsystem      target_freq  trans_stat  upthreshold
available_governors    device    governor          max_freq  name      power             system_status  timer        uevent
armsom@armsom:~$ cat /sys/class/devfreq/dmc/available_frequencies // Get supported DDR frequencies
528000000 1068000000 1560000000 2112000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/available_governors // Get DDR operating modes
dmc_ondemand userspace powersave performance simple_ondemand
```
Die Standardeinstellung ist der automatische Frequenzskalierungsmodus: dmc_ondemand (zum Wiederherstellen auf diesen Modus einstellen).

###### Manuelle Festfrequenzeinstellungen {#sige-manual-manual-fixed-frequency-settings-2}
```
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/dmc/governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 2112000000 | sudo tee /sys/class/devfreq/dmc/userspace/set_freq > /dev/null  # Set frequency to 2112000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/cur_freq   // Verify if set successfully
2112000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/load  // Check DDR load
7@528000000Hz
```

##### NPU-Festfrequenz {#sige-manual-npu-fixed-frequency}
###### NPU-Knotenpfad {#sige-manual-npu-node-path}
```
armsom@armsom:~$ ls /sys/class/devfreq/fdab0000.npu/
available_frequencies  cur_freq  governor  max_freq  name              power      target_freq  trans_stat  userspace
available_governors    device    load      min_freq  polling_interval  subsystem  timer        uevent
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/available_frequencies     // Get supported NPU frequencies
200000000 300000000 400000000 500000000 600000000 700000000 800000000 900000000 1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/available_governors // Get NPU operating modes
dmc_ondemand userspace powersave performance simple_ondemand
```
Die Standardeinstellung ist der automatische Frequenzskalierungsmodus: simple_ondemand (zum Wiederherstellen auf diesen Modus einstellen).

###### Manuelle Festfrequenzeinstellungen {#sige-manual-manual-fixed-frequency-settings-3}
```
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/fdab0000.npu/governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 1000000000 | sudo tee /sys/class/devfreq/fdab0000.npu/userspace/set_freq > /dev/null  # Set frequency to 1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/cur_freq  // Verify if set successfully
1000000000
armsom@armsom:~$ sudo cat /sys/kernel/debug/rknpu/load  # Check NPU load
NPU load:  Core0:  0%, Core1:  0%, Core2:  0%,
```

#### Leistungsmodi {#sige-manual-performance-modes}

```
armsom@armsom:~$ echo performance | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/fb000000.gpu/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/dmc/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/fdab0000.npu/governor > /dev/null
```

<!-- SIGE_MANUAL_END -->

<span id="doc-section-4" className="armsom-section-anchor" />

## Produktzertifikate {#product-certificates}

### CE/FCC/RoHS {#ce--fcc--rohs}

![sige5-ce-fc-rohs](/img/sige/sige5-ce-fc-rohs.webp)

<div className="armsom-image-caption">sige5-ce-fc-rohs</div>


<span id="doc-section-5" className="armsom-section-anchor" />

## Liefererklärung {#supply-statement}

Die ArmSoM-Sige5 werden mindestens bis Juli 2034 produziert.

### Versionswechsel {#version-change}

- Ab September 25, 2024 werden Bestellungen für ArmSoM-Sige5 mit der Version 1.2 ausgeliefert, die über ein aktualisiertes WLAN-Modul verfügt (SYN43752 ersetzt RTL8852BS).

## Kaufen Sie Muster {#purchase-samples}

ArmSoM Offizielle Website: [https://www.armsom.org/product-page/sige5](https://www.armsom.org/product-page/sige5)

ArmSoM Offizieller AliExpress-Shop: [https://aliexpress.com/item/3256806760032306.html](https://aliexpress.com/item/3256806760032306.html)

ArmSoM Offizieller Taobao-Shop: [https://item.taobao.com/item.htm?id=790341533736](https://item.taobao.com/item.htm?id=790341533736)

Für OEM und ODM wenden Sie sich bitte an: sales@armsom.org

## Was sagen andere über den Sige5? {#what-do-others-say-about-the-sige5-}

- [Morrolinux](https://www.youtube.com/watch?v=VpLqDEx-7H8): Es sieht aus wie ein Raspberry Pi, aber mit einer NPU für KI.
- [sbc vergleichen](https://sbc.compare/4-armsom-sige5-8gb): Sige5 Benchmark-Vergleich auf sbc.compare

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
