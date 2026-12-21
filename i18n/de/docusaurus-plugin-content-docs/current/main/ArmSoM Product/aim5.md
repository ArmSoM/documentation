---
title: "ArmSoM AIM5 | RK3576 Compute-Moduldokumentation"
description: "ArmSoM-AIM5 übernimmt den Rockchip RK3576 8nm-Hochleistungs-AIOT-Plattformprozessor der zweiten Generation"
keywords: [ArmSoM, armsom-aim5, RK3576  Development Boards, RK3576 Core board, Rockchip]
sidebar_label: "AIM5"
sidebar_position: 3
slug: /armsom-aim5
image: /img/aim/aim5.jpg
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-aim5" className="armsom-section-anchor" />

<ProductIntro model="aim5" title="Produkteinführung: AIM5" />

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Übersicht {#overview}
ArmSoM-AIM5 übernimmt den Rockchip RK3576 8nm-Hochleistungs-AIOT-Plattformprozessor der zweiten Generation und integriert 4 Cortex-A72 und 4 Cortex-A53 sowie unabhängige NEON-Co-Prozessoren; Eingebaut in mehreren leistungsstarken eingebetteten Hardware-Engines, die eine hervorragende Leistung für High-End-Anwendungen bieten und 4K@120fps H.265-, VP9-, AVS2- und AV1-Decoder unterstützen sowie 4k@60fps H.264-Decoder unterstützen; Unterstützt auch 4K@60fps H.264- und H.265-Encoder, integrierte 3D-GPU, vollständig kompatibel mit OpenGL ES1.1/2.0/3.2, OpenCL 2.0 und Vulkan 1.1.

Es gilt für ARM-PCs, Edge Computing, persönliche mobile Internetgeräte und andere Multimediaprodukte.
![ArmSoM-AIM5](/img/aim/aim5.jpg)

<div className="armsom-image-caption">ArmSoM-AIM5</div>


### Schlüsselparameter {#key-parameters}

- SoC: Rockchip RK3576
- CPU: Integriert mit Quad-Core-Cortex-A72 @ 2.2GHz und Quad-Core-Cortex-A53 @ 1.8GHz sowie einem separaten NEON-Coprozessor.
- GPU: ARM Mali G52 MC3 GPU.
- NPU: Mit einer Rechenleistung von bis zu 6TOPs (INT8) unterstützt es gemischte Operationen von INT4/INT8/INT16.
- VPU/Codec:
  - Harte Dekodierung: Unterstützt H.264, H.265, VP9, AV1 und AVS2, unter anderem 8K@30fps oder 4K@120fps Der JPEG-Decoder höchster Qualität 4K@60fps
  - Fest codiert: Unterstützt H.264 und H.265, wobei JPEG die höchste 4K@60fps ist.
- RAM: 8/16GB 32-Bit LPDDR5, RK3576 unterstützt bis zu 16GB.
- Blitz: 32/64/128GB eMMC.
- **Moduleingangsspannung**: 4.0V empfohlen; 5.5V dürfen nicht überschritten werden. Spitzeneingangsstrom: 3A.
- Arbeitstemperatur: 0℃ ~ 80℃
- Betriebssystem
  - Rockchip offizielle Unterstützung:Android 14，Debian12，Buildroot
  - Support durch Dritte:Armbian
- Größe: 69.6 mm x 45 mm

### Stromversorgung des Moduls {#module-power-supply}

| Parameter | Empfehlung |
| --- | --- |
| Empfohlene Versorgungsspannung | 4.0V DC |
| Obergrenze der Eingangsspannung | 5.5V; nicht zu überschreitende Obergrenze, keine empfohlene Betriebsspannung |
| Spitzeneingangsstrom | 3A am Moduleingang, ohne Trägerplatine und Peripherie |

**Kann das Modul direkt mit 5V versorgt werden?**

Legen Sie die Versorgung auf geregelte 4.0V aus, statt standardmäßig 5V zu verwenden. Der PMIC-Eingang darf 5.5V nicht überschreiten. DC-DC-Regelabweichungen, Einschaltüberschwingen und Lastwechsel können diese Grenze überschreiten und den PMIC beschädigen. Planen Sie Spannungsreserve ein; die Nennspannung allein reicht zur Beurteilung nicht aus.

Die Versorgung muss den Spitzenstrom von 3A des Moduls liefern können. Trägerplatine, Peripherie und Lastwechsel erfordern zusätzliche Reserve. Prüfen Sie Spannung, Restwelligkeit und Überschwingen am Moduleingang. Diese Angaben gelten nur für das Modul. Für DC-Buchsen, USB und Peripherie gelten die jeweiligen Spezifikationen. Eine Träger-Eingangsspannung wie 12V darf nicht direkt an die Versorgungspins des Moduls angeschlossen werden.


<span id="doc-section-2" className="armsom-section-anchor" />

## Erste Schritte {#getting-started}

<a href="#aim-io-user-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>✈️</i>
        </div>
        <div class="content">
            <h2>AIM5 Benutzerhandbuch</h2>
            <p>So beginnen Sie mit der Verwendung Ihres KI-Moduls</p>
        </div>
    </div>
</a>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Hardware {#hardware}

### Hardware-Schnittstelle {#hardware-interface}

![ArmSoM-AIM5-front & back](/img/aim/armsom-aim5-front&back.png)

<div className="armsom-image-caption">ArmSoM-AIM5-vorne &amp; hinten</div>


:::tip

Alle Pins von AIM5 sind mit NVIDIA Jetson TX2 und NVIDIA Jetson Nano kompatibel und haben die gleichen Abmessungen

:::

### Produktdiagramm {#product-diagram}


**USB Topologie:** USBHUB_HOST1–4 in der Modulanschlusstabelle sind Downstream-Ports des Modul-Hubs, nicht vier unabhängige SoC-Controller. AIM-IO V1.1 verfügt außerdem über einen RTS5411S-Hub; Seine USB-A-Ports teilen sich die Upstream-Bandbreite. Der gleichzeitige Betrieb von USB3, PCIe und SATA hängt vom Modul-PHY-Muxing und dem System-Image ab.

### Hardware-Spezifikationen {#hardware-specifications}
<details>
    <summary>
        AIM5 Hardware-Spezifikationen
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
            <th><li>1x DP-Schnittstelle</li><li>1x HDMI/eDP-Kombischnittstelle</li> <li>2-Lane MIPI DSI-Port </li></th>
        </tr>
        <tr>
            <th>Kamera</th>
            <th><li>1x 4-Lane + 4x 2-Lane MIPI CSI-Schnittstelle, bis zu 2.5Gbps pro Zeile</li></th>
        </tr>
        <tr>
            <th>Netzwerk</th>
            <th>
              <li>1 GMAC, mit RGMII / RMII-Schnittstelle</li>
              <li>unterstützt Datenübertragungsraten von 10/100/1000Mbps</li>
            </th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>2 wählbar PCIe 2.1 ×1 Schnittstellen, jeweils bis zu 5 Gbps; kein einziger ×2-Link. PCIe/SATA/USB3-Funktionen, die sich einen PHY teilen, schließen sich gegenseitig aus.</li></th>
        </tr>
         <tr>
            <th>USB</th>
            <th><li>1x USB 3.0 (Gen1)</li><li>3x USB 2.0</li></th>
        </tr>
         <tr>
            <th rowspan="3">Andere</th>
            <th ><li>UART DEBUG x1, UART+Flusskontrolle x2</li><li>SPI x2</li><li>I2C 1.8V x1，I2C 3.3V x3</li><li>kann x1</li><li>I2S x2</li><li>SD 4.0, SDHOST 4.0 und SDIO 3.0</li><li>PWM x4, Mehrfach GPIO</li></th>
        </tr>
    </tbody>
</table>

</details>

### Vergleich der Spezifikationen der Wettbewerber {#competitor-specifications-comparison}

<details>
    <summary>
        AIM5 Hardware-Spezifikation
    </summary>

| Spezifikation                        | ArmSoM-AIM5               | Jetson Nano (NVIDIA)                |
|--------------------------------------|-----------------------------------|--------------------------------|
| CPU  |<div className='armsom-color'>Quad-Core ARM®Cortex®-A72 + Quad-Core ARM®Cortex®-A53</div> | Quad-Core ARM® Cortex®-A57 MPCore-Prozessor  | 
| GPU        |  ARM Mali G52 MC3 GPU  |128-Core-Maxwell-GPU  |
| NPU | 6TOPs（INT8） | - |
| Erinnerung           |8/16GB 32bit LPDDR4X, 2112MHz   | 4GB 64-Bit LPDDR4, 1600MHz                                   |
| Lagerung          |  microSD-Karte, 32/64/128GB eMMC 5.1 Flash-Speicher | microSD-Karte, 16GB eMMC 5.1 Flash-Speicher                    |
| Videokodierung   | <div className='armsom-color'>Unterstützt H.264 und H.265, wobei JPEG am höchsten ist 4K@60fps</div>| 250 MP/s, 1x 4K@30 (HEVC), 2x 1080p@60 (HEVC), 4x 1080p@30 (HEVC) | 
| Videodekodierung   | <div className='armsom-color'>8K@30fps oder 4K@120fps H.264, H.265, VP9, AV1 und AVS2, maximal 4K JPEG</div> | 500 MP/s, 1x 4K@60 (HEVC), 2x 4K@30 (HEVC), 4x 1080p@60 (HEVC), 8x 1080p@30 (HEVC) |
| USB Ports        | 1 USB 3.0,  3 USB 2.0       | 1 USB 3.0, 3 USB 2.0                                         | 
| Ethernet         | 1 10/100/1000 BASE-T   | 1 10/100/1000 BASE-T                                         | 
| CSI-Schnittstellen   |1x 4-Lane + 4x 2-Lane MIPI CSI-Schnittstelle, maximal 2.5Gbps pro Zeile, maximal 2.5Gbps pro Zeile| 12 Kanäle (3x4 oder 4x2) MIPI CSI-2 D-PHY 1.1 (18 Gbps)      |
| I/O               |3 UARTs, 2 SPIs, 2 I2S, 4 I2Cs, mehrere GPIOs               | 3 UARTs, 2SPIs, 2 I2S, 4 I2Cs, mehrere GPIOs  | 
| PCIE             |<div className='armsom-color'>2 × PCIe 2.1 ×1 (Mux)</div>| 1 1/2/4lane PCIE2.0 |
| HDMI Ausgabe      |<div className='armsom-color'>1 HDMI OUT2.1 / 1 eDP 1.3 </div>| 1 HDMI 2.0                                                   |
| DP-Schnittstelle     | 1 DP1.4a | 1 DP1.2                                                      |
| eDP/DP-Schnittstelle | <div className='armsom-color'>1 eDP 1.3 / 1 HDMI OUT2.1</div>| 1 eDP 1.4 / 1 DP                                             |
| DSI-Schnittstelle    | 1 DSI (1 x2) 2 sync|1 DSI (1 x2) 2 sync                                          | 
| Betriebssystemunterstützung       | <div className='armsom-color'>Unterstützung Debian,Ubuntu,Armbian</div>  | NVIDIA JetPack-Software-Suite                                | 
| Größe             | 69.6 mm x 45 mm  | 69.6 mm x 45 mm                                              | 
| Formfaktor      | 260-poliger Kantenstecker                                       | 260-poliger Kantenstecker     |

</details>

### Definition der Funktionsschnittstelle {#function-interface-definition}

<details>
    <summary>
       40-PIN
    </summary>
AIM5 verwendet denselben AIM-IO-Träger wie AIM7. Diese Tabelle ordnet J41 auf AIM-IO V1.1 dem RK3576 GPIOs auf AIM5 zu; Verwenden Sie keine AIM7/RK3588 GPIO-Nummern. Zahlen verwenden Bank × 32 + Gruppe × 8 + Offset. Mux-Funktionen im Gerätebaum auswählen; Signale, die über Pegelumsetzer geleitet werden, werden ebenfalls durch die Trägerschaltung eingeschränkt.

<div className='gpio_style'>

| GPIO Nummer | Funktion | Pin | Pin | Funktion | GPIO Nummer |
 :-----------: | :-------------: | :--------: | :--------: | :--------: | :------------: | 
|  | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V |  |
| 23 | SAI0_LRCK_M1/I2C3_SDA_M1/SPI0_CLK_M0/GPIO0_C7_d | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V |  |
| 22 | SAI0_SCLK_M1/I2C3_SCL_M1/SPI0_CSN0_M0/GPIO0_C6_d | <div className='green'>5</div> | <div className='black'>6</div> | GND |  |
| 60 | UART10_RTSN_M1/I2C5_SCL_M1/GPIO1_D4_d | <div className='green'>7</div> | <div className='green'>8</div> | UART5_TX_M0/SPI3_MISO_M1/I2C3_SDA_M2/GPIO3_D5_d | 125 |
|  | GND | <div className='black'>9</div> | <div className='green'>10</div> | UART5_RX_M0/SPI3_CLK_M1/I2C3_SCL_M2/GPIO3_D4_d | 124 |
| 127 | UART5_RTSN_M0/SPI3_CSN1_M1/PWM2_CH7_M3/GPIO3_D7_d | <div className='green'>11</div> | <div className='green'>12</div> | SAI2_SCLK_M0/UART10_RX_M1/I3C0_SDA_PU_M1/GPIO1_D1_d | 57 |
| 75 | UART1_RTSN_M1/SPI4_CLK_M3/GPIO2_B3_d | <div className='green'>13</div> | <div className='black'>14</div> | GND |  |
| 49 | SAI3_MCLK_M1/UART3_RX_M2/GPIO1_C1_d | <div className='green'>15</div> | <div className='green'>16</div> | UART8_TX_M1/SPI4_CSN1_M3/I2C4_SCL_M2/GPIO2_A6_d | 70 |
|  | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | UART1_CTSN_M1/SPI4_CSN0_M3/GPIO2_B2_d | 74 |
| 82 | UART11_CTSN_M1/SPI1_MOSI_M1/PWM1_CH2_M2/GPIO2_C2_d | <div className='green'>19</div> | <div className='black'>20</div> | GND |  |
| 83 | UART11_RTSN_M1/SPI1_MISO_M1/PWM0_CH0_M2/GPIO2_C3_d | <div className='green'>21</div> | <div className='green'>22</div> | UART7_RTSN_M0/SPI4_MISO_M3/GPIO2_B5_d | 77 |
| 85 | UART11_RX_M1/SPI1_CLK_M1/PWM1_CH4_M2/GPIO2_C5_d | <div className='green'>23</div> | <div className='green'>24</div> | UART11_TX_M1/SPI1_CSN0_M1/PWM1_CH3_M2/GPIO2_C4_d | 84 |
|  | GND | <div className='black'>25</div> | <div className='green'>26</div> | UART9_TX_M0/SPI1_CSN1_M1/PWM1_CH1_M2/GPIO2_C1_d | 81 |
| 16 | I2C2_SDA_M0/UART1_RX_M0/PWM1_CH3_M0/GPIO0_C0_d | <div className='green'>27</div> | <div className='green'>28</div> | I2C2_SCL_M0/UART1_TX_M0/PWM1_CH4_M0/GPIO0_B7_d | 15 |
| 98 | UART3_CTSN_M0/SPI3_MISO_M0/CAN1_TX_M3/GPIO3_A2_d | <div className='green'>29</div> | <div className='black'>30</div> | GND |  |
| 0 | GPIO0_A0_d | <div className='green'>31</div> | <div className='green'>32</div> | UART6_RX_M1/I3C1_SDA_M0/PWM2_CH3_M2/GPIO2_D3_d | 91 |
| 95 | UART9_CTSN_M0/SPI3_CSN1_M0/PWM2_CH7_M2/GPIO2_D7_d | <div className='green'>33</div> | <div className='black'>34</div> | GND |  |
| 58 | SAI2_LRCK_M0/I3C0_SCL_M1/PWM1_CH3_M1/GPIO1_D2_d | <div className='green'>35</div> | <div className='green'>36</div> | UART5_CTSN_M0/SPI3_MOSI_M1/PWM2_CH6_M3/GPIO3_D6_d | 126 |
| 76 | UART7_CTSN_M0/SPI4_MOSI_M3/GPIO2_B4_d | <div className='green'>37</div> | <div className='green'>38</div> | SAI2_SDI_M0/I3C0_SDA_M1/PWM1_CH4_M1/GPIO1_D3_d | 59 |
|  | GND | <div className='black'>39</div> | <div className='green'>40</div> | SAI2_SDO_M0/UART10_TX_M1/GPIO1_D0_d | 56 |
</div>
</details>

<details>
    <summary>
        Pin-Definition
    </summary>

:::caution

Im Schaltplan AIM5 V1.0 stimmen DP-Netzbezeichnungen und Anschlussfunktionsnamen hinsichtlich der Polarität an den Pins 41/47/53/59 nicht überein. Der Tisch behält zur Rückverfolgbarkeit die Original-Netzetiketten bei. Verwenden Sie diese DP-Etiketten nicht als Referenz für das PCB-Routing, ohne die ursprüngliche CAD-Netzliste zu überprüfen. Dies gilt unabhängig von der bestätigten Nutzung des AIM-IO-Trägers.

:::

|ArmSoM-AIM5 Funktion |	Pin-Nummer	|Pin-Nummer|	ArmSoM-AIM5 Funktion|
|------------------|-------------------------|-------------------------|-------------------------|
|GND_1|	1|	2|	GND_2|
|MIPI_DPHY_CSI3_RX_D0N|	3|	4|	MIPI_DPHY_CSI1_RX_D0N|
|MIPI_DPHY_CSI3_RX_D0P|	5|	6|	MIPI_DPHY_CSI1_RX_D0P|
|GND_3|	7|	8|	GND_4|
|MIPI_DPHY_CSI3_RX_CLKN|	9|	10|	MIPI_DPHY_CSI1_RX_CLKN|
|MIPI_DPHY_CSI3_RX_CLKP|	11|	12|	MIPI_DPHY_CSI1_RX_CLKP|
|GND_5|	13|	14|	GND_6|
|MIPI_DPHY_CSI3_RX_D1N|	15|	16|	MIPI_DPHY_CSI1_RX_D1N|
|MIPI_DPHY_CSI3_RX_D1P|	17|	18|	MIPI_DPHY_CSI1_RX_D1P|
|GND_7|	19|	20|	GND_8|
|MIPI_DPHY_CSI3_RX_D2N|	21|	22|	MIPI_DPHY_CSI1_RX_D2N|
|MIPI_DPHY_CSI3_RX_D2P|	23|	24|	MIPI_DPHY_CSI1_RX_D2P|
|GND_9|	25|	26|	GND_10|
|MIPI_DPHY_CSI4_RX_CLKN|	27|	28|	MIPI_DPHY_CSI2_RX_CLKN|
|MIPI_DPHY_CSI4_RX_CLKP|	29|	30|	MIPI_DPHY_CSI2_RX_CLKP|
|GND_11|	31|	32|	GND_12|
|MIPI_DPHY_CSI3_RX_D3N|	33|	34|	MIPI_DPHY_CSI1_RX_D3N|
|MIPI_DPHY_CSI3_RX_D3P|	35|	36|	MIPI_DPHY_CSI1_RX_D3P|
|GND_13|	37|	38|	GND_14|
|DP_TX_D0N/USB3_OTG0_SSRX1N|	39|	40|	MIPI_DPHY_CSI1_RX_D2N|
|DP_TX_D0N/USB3_OTG0_SSRX1P|	41|	42|	MIPI_DPHY_CSI1_RX_D2P|
|GND_15|	43|	44|	GND_16|
|DP_TX_D1N/USB3_OTG0_SSTX1N|	45|	46|	MIPI_DPHY_CSI1_RX_D0N|
|DP_TX_D1N/USB3_OTG0_SSTX1P|	47|	48|	MIPI_DPHY_CSI1_RX_D0P|
|GND_17|	49|	50|	GND_18|
|DP_TX_D2N/USB3_OTG0_SSRX2N|	51|	52|	MIPI_DPHY_CSI0_RX_CLKN|
|DP_TX_D2N/USB3_OTG0_SSRX2P|	53|	54|	MIPI_DPHY_CSI0_RX_CLKP|
|GND_19|	55|	56|	GND_20|
|DP_TX_D3N/USB3_OTG0_SSTX2N|	57|	58|	MIPI_DPHY_CSI0_RX_D1N|
|DP_TX_D3N/USB3_OTG0_SSTX2P|	59|	60|	MIPI_DPHY_CSI0_RX_D1P|
|GND_21|61|	62|	GND_22|
|HDMI_TX_D2N/EDP_TX_D2N|	63|	64|	MIPI_DPHY_CSI0_RX_D3N|
|HDMI_TX_D2P/EDP_TX_D2P|	65|	66|	MIPI_DPHY_CSI0_RX_D3P|
|GND_23|	67|	68|	GND_24|
|HDMI_TX_D1N/EDP_TX_D1N|	69|	70|	DSI_D0_N|
|HDMI_TX_D1P/EDP_TX_D1P|	71|	72|	DSI_D0_P|
|GND_25|	73|	74|	GND_26|
|HDMI_TX_D0N/EDP_TX_D0N|	75|	76|	DSI_CLK_N|
|HDMI_TX_D0P/EDP_TX_D0P|	77|	78|	DSI_CLK_P|
|GND_27|	79|	80|	GND_28|
|HDMI_TX_D3N/EDP_TX_D3N|	81|	82|	DSI_D1_N|
|HDMI_TX_D3P/EDP_TX_D3P|	83|	84|	DSI_D1_P|
|GND_29|	85|	86|	GND_30|
|GPIO2_B0|	87|	88|	DP_HPDIN_M0|
|SPI1_MOSI_M1|	89|	90|	DP_TX_AUXN|
|SPI1_CLK_M1|	91|	92|	DP_TX_AUXP|
|SPI1_MISO_M1|	93|	94|	HDMI_TX_CEC_M0|
|SPI1_CSN0_M1|	95|	96|	HDMI_TX_HPDIN_M0|
|SPI1_CSN1_M1|	97|	98|	CON98|
|UART3_TX_M1|	99|	100|	CON100|
|UART3_RX_M1|	101|	102|	GND_31|
|UART3_RTSN_M1|	103|	104|	SPI4_MOSI_M3|
|UART3_CTSN_M1|	105|	106|	SPI4_CLK_M3|
|GND_32|	107|	108|	SPI4_MISO_M3|
|USB0_DM|	109|	110|	SPI4_CSN0_M3|
|USB0_DP|	111|	112|	SPI4_CSN1_M3|
|GND_33|	113|	114|	MIPI_DCPHY_CSI_CAM0_PDN_H|
|USBHUB_HOST1_DM|	115|	116|	MIPI_DCPHY_CSI_CAM0_CLKOUT|
|USBHUB_HOST1_DP|	117|	118|	GPIO3_A2/VI_CIF_CLKO|
|GND_34|	119|	120|	MIPI_DPHY_CSI_CAM1_PDN_H|
|USBHUB_HOST2_DM|	121|	122|	MIPI_DPHY_CSI_CAM1_CLKOUT|
|USBHUB_HOST2_DP|	123|	124|	GPIO4_A3/PCIE1_WAKEn_M2|
|GND_35|	125|	126|	GPIO0_A7/SDMMC0_DET_L|
|GPIO2_B1|	127|	128|	GPIO2_B6|
|GND_36|	129|	130|	GPIO2_B7|
|PCIE0_RXN/SATA0_RXN|	131|	132|	GND_37|
|PCIE0_RXP/SATA0_RXP|	133|	134|	PCIE0_TXN/SATA0_TXN|
|GND_38|	135|	136|	PCIE0_TXP/SATA0_TXP|
|USBHUB_HOST3_DM|	137|	138|	GND_39|
|USBHUB_HOST3_DP|	139|	140|	USBHUB_HOST4_DM|
|GND_40|	141|	142|	USBHUB_HOST4_DP|
|CAN1_RX_M1|	143|	144|	GND_41|
|CAN1_TX_M1|	145|	146|	GND_42|
|GND_43|	147|	148|	UART4_CTSN_M0|
|UART4_TX_M0|	149|	150|	UART4_RTSN_M0|
|UART4_RX_M0|	151|	152|	GND_44|
|GND_45|	153|	154|	UART8_CTSN_M0|
|UART8_TX_M0|	155|	156|	UART8_RTSN_M0|
|UART8_RX_M0|	157|	158|	GND_46|
|GND_47|	159|	160|	PCIE0_REFCLKN|
|USB3_HOST1_SSRXN|	161|	162|	PCIE0_REFCLKP|
|USB3_HOST1_SSRXP|	163|	164|	GND_48|
|GND_49|	165|	166|	USB3_HOST1_SSTXN|
|PCIE1_RXN|	167|	168|	USB3_HOST1_SSTXP|
|PCIE1_RXP|	169|	170|	GND_50|
|GND_51|	171|	172|	PCIE1_TXN|
|PCIE1_REFCLKN|	173|	174|	PCIE1_TXP|
|PCIE1_REFCLKP|	175|	176|	GND_52|
|GND_53|	177|	178|	MOD_SLEEP|
|PCIE0_WAKEn_M2|	179|	180|	PCIE0_CLKREQn_M2|
|PCIE0_PERSTn|	181|	182|	PCIE1_CLKREQn_M2|
|PCIE1_PERSTn|	183|	184|	PHY0_MDI0-|
|I2C2_SCL_M0_CC_RTC|	185|	186|	PHY0_MDI0+|
|I2C2_SDA_M0_CC_RTC|	187|	188|	PHY0_LED2/CFG_LDO1|
|I2C3_SCL_M1|	189|	190|	PHY0_MDI1-|
|I2C3_SDA_M1|	191|	192|	PHY0_MDI1+|
|SAI2_SDO_M0|	193|	194|	PHY0_LED0/CFG_EXT|
|SAI2_SDI_M0|	195|	196|	PHY0_MDI2-|
|SAI2_LRCK_M0|	197|	198|	PHY0_MDI2+|
|SAI2_SCLK_M0|	199|	200|	GND_54|
|GND_55|	201|	202|	PHY0_MDI3-|
|UART5_TX_M0|	203|	204|	PHY0_MDI3+|
|UART5_RX_M0|	205|	206|	GPIO2_D3/PWM2_CH3_M2|
|UART5_RTSN_M0|	207|	208|	GPIO2_D4/PWM2_CH4_M2|
|UART5_CTSN_M0|	209|	210|	CLK1_32K_OUT|
|GPIO1_D4/SAI2_MCLK_M0| 211| 212|  GPIO2_C0|
|I2C4_SCL_M1|	213|	214|	RECOVERY_KEY|
|I2C4_SDA_M1|	215|	216|	GPIO0_A0/REF_CLK0_OUT|
|GND_56|	217|	218|	GPIO1_C1/SAI3_MCLK_M1|
|SDMMC_DAT0|	219|	220|	SAI3_SDO_M1|
|SDMMC_DAT1|	221|	222|	SAI3_SDI_M1|
|SDMMC_DAT2|	223|	224|	SAI3_LRCK_M1|
|SDMMC_DAT3|	225|	226|	SAI3_SCLK_M1|
|SDMMC_CMD|	227|	228|	GPIO2_D7/CAM2_CLKOUT|
|SDMMC_CLK|	229|	230|	GPIO2_D5/PWM2_CH5_M2|
|GND_57|	231|	232|	I2C0_SCL_M0|
|SHUTDOWN_REQ|	233|234|	I2C0_SDA_M0|
|PMIC_BBAT|	235|	236|	UART0_TX_M0_DEBUG|
|POWER_EN|	237|	238|	UART0_RX_M0_DEBUG|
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
            <h2>AIM5 Kernel</h2>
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
            <h2>AIM5 uboot</h2>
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

### Offizielle Bilder {#official-images}

ArmSoM stellt die folgenden offiziellen Systemabbilder bereit. Wählen Sie den passenden Produktordner und die passende Image-Version im freigegebenen Laufwerk aus.

Die folgenden Systeme wurden von ArmSoM offiziell getestet und verifiziert: 

Google Drive:
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Google Drive</span>
</a>

| Logo  | Beschreibung  | Herunterladen|
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 für AIM5:** <br/>Debian 12 (Bookworm) System-Images. Öffnen Sie den entsprechenden Produktordner im freigegebenen Laufwerk. Verfügbare Versionen und Desktop-Varianten werden dort aufgelistet. | [Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **Android 14 für AIM5:** <br/>Machen Sie Ihr Gerät mit dem neuesten Betriebssystem-Upgrade persönlicher, geschützter und zugänglicher. Verbesserte Fotoqualität, neue Themen und KI-generierte Hintergrundbilder. Datenschutzaktualisierungen für Ihre Gesundheit, Sicherheit und Daten. Und erweiterte Barrierefreiheitsfunktionen. |[Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Systeme von Drittanbietern {#third-party-systems}

| Logo  | Beschreibung  | Herunterladen|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian für AIM5 :** <br/>  Armbian ist ein Computerkonstruktions-Framework, das es Benutzern ermöglicht, gebrauchsfertige Bilder mit einem funktionierenden Kernel zu erstellen, der auf der variablen Benutzerraumkonfiguration verschiedener Einplatinencomputer basiert. Es stellt verschiedene vorgefertigte Images für einige unterstützte Einplatinencomputer bereit, die normalerweise auf Debian oder Ubuntu basieren. | [Armbian-Bild](https://armbian.com/boards?vendor=armsom)     |

### Hardware-Material {#hardware-material}

Erhalten Sie Hardware-Informationen wie Entwicklungskit-Schaltpläne, Leiterplatten, DXF usw. und investieren Sie schnell in die Entwicklung

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Download-Link</span>
</a>

<br/>

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📦</i>
            </div>
            <div class="content">
                <h2>AIM5 Schaltpläne</h2>
            </div>
        </div>
    </a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>AIM5 2D</h2>
        </div>
    </div>
</a>

</div>

<span id="aim-io-doc-section-2" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## AIM5 Benutzerhandbuch {#aim-io-user-manual}

Das AIM-IO-Benutzerhandbuch hilft Benutzern, die grundlegende Verwendung von AIM-Produkten und die erforderlichen Vorbereitungen zu verstehen, um mit Ihrem ArmSoM-AIM 🚀 zu beginnen.

<span id="aim-io-doc-section-3" className="armsom-section-anchor" />

### Erste Schritte {#aim-io-getting-started}

#### Werkzeugvorbereitung {#aim-io-tools-preparation}

Für das Kit benötigen Sie ein Netzteil. Wählen Sie zum Starten entweder den integrierten eMMC-Speicher oder eine microSD-Karte. Das weitere Zubehör richtet sich nach dem Einsatz.

| Einsatz | Benötigte Ausstattung |
| --- | --- |
| Stromversorgung | AIM5 + AIM-IO V1.1 und ein Netzteil (12 V DC, 2–3 A) mit Hohlstecker mit 5,5 mm Außen- und 2,0 mm Innendurchmesser. |
| Integrierten eMMC-Speicher beschreiben | Verbinden Sie den USB-C-Anschluss von AIM-IO über ein USB-C-Datenkabel mit einem Computer. Lassen Sie die Stromversorgung während des Schreibens angeschlossen. |
| Von microSD starten | Eine microSD-Karte (TF) mit mindestens 8 GB und Class 10 oder höher sowie ein Kartenleser. |
| Lokaler Desktop | Monitor mit HDMI oder DisplayPort, passendes Videokabel, Tastatur und Maus. |
| Fernzugriff per SSH | Richten Sie bei der Erstinstallation Hostnamen, Benutzerkonto, Netzwerk und SSH ein. Für eine Kabelverbindung benötigen Sie ein Ethernet-Kabel. |
| Kamera | [ArmSoM Camera Module 1](./armsom-camera-module1) (OV13850) |
| MIPI-Display | [Display 10 HD](./armsom-display-10-hd) |

ArmSoM hat folgende SanDisk-Karten getestet: 32 GB microSD für die Entwicklung, 32 GB für Dashcams oder Überwachung im Dauerbetrieb, 8 GB Class 10 und 128 GB Class 10 microSDXC (48 MB/s).

#### Stromversorgung {#aim-io-power-supply}

Schließen Sie das Netzteil an die DC-Hohlbuchse der AIM-IO an. Die Anforderungen für das Modul selbst finden Sie unter [Stromversorgung des Moduls](#module-power-supply).

#### Zubehör {#accessories}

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

<a href="./armsom-camera-module2" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/camera-module2.webp')} alt="Camera Module 2" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Camera Module 2</h2>
        <p>8-Megapixel-Kameramodul mit Sony IMX219 und MIPI CSI-2.</p>
    </div>
</div>
</a>
</div>

<span id="aim-io-doc-section-4" className="armsom-section-anchor" />

### Flash-Optionen {#aim-io-image-burning-options}

<FlashOptions model="aim5" />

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


Halten Sie die Maskrom-Taste auf dem AIM5 gedrückt, um in den Maskrom-Modus zu wechseln.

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

Ausgabebeispiele verwenden AIM7 mit offiziellen Debian 12 / Linux 6.1. Bestätigen Sie Gerätenamen, GPIO-Nummern und Overlays für Ihr Modul und Ihr Bild.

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
| CAM0 (J13) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#aim-io-imx219-camera) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (Bildausschnitt)<br/>640×480 @ 30 fps |
| CAM0 (J13) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#aim-io-imx219-camera) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (Bildausschnitt)<br/>640×480 @ 30 fps |
| CAM1 (J49) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#aim-io-imx219-camera) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (Bildausschnitt)<br/>640×480 @ 30 fps |
| CAM1 (J49) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#aim-io-imx219-camera) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (Bildausschnitt)<br/>640×480 @ 30 fps |
| CAM2 (J12) | [ArmSoM Camera Module 1 (OV13850)](#aim-io-ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| CAM2 (J12) | [SC132GS (DC132, Farbe)](#aim-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |
| CAM3 (J24) | [ArmSoM Camera Module 1 (OV13850)](#aim-io-ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| CAM3 (J24) | [SC132GS (DC132, Farbe)](#aim-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |

:::caution Achtung

- **Vor dem Ein- oder Ausstecken des Flachbandkabels die Stromversorgung trennen.** Wählen Sie das Overlay anhand der tatsächlichen I²C-Adresse des IMX219.
- CAM2 teilt sich Pins mit `I²C4-M3` an der 40-poligen Stiftleiste. Bei OV13850 an CAM3 `PWM2_CH7_M2` deaktivieren.

:::

<span id="aim-io-camera-ports-and-overlays" className="armsom-section-anchor" />

**Kamera über die Befehlszeile aktivieren (alle Systeme)**

Entfernen Sie in der Bootkonfiguration das `#` vor dem Eintrag für Ihren Anschluss und Ihr Modul. Kommentieren Sie die übrigen Kameraeinträge für diesen Anschluss aus.

```bash
sudo nano /boot/uEnv/uEnvarmsom-aim5-io.txt
```

```ini
# CAM0 (J13)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-imx219-cs0-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-armsom-camera-module2-imx219-j13-overlay.dtbo

# CAM1 (J49)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-imx219-cs1-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-armsom-camera-module2-imx219-j49-overlay.dtbo

# CAM2 (J12)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-ov13850-cs2-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-sc132gs-cs2-overlay.dtbo

# CAM3 (J24)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-ov13850-cs3-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-sc132gs-cs3-overlay.dtbo
```

**Grafisches Menü · nur ArmSoM OS**

Führen Sie im Terminal `sudo armsom-overlay` aus. Navigieren Sie mit ↑/↓ und verwenden Sie die Leertaste (Space), um das bisherige Modul abzuwählen und das neue am selben Anschluss auszuwählen. Drücken Sie Esc, wählen Sie unter **Review** die Option **OK** und drücken Sie Enter. Siehe [Anleitung zur Overlay-Konfiguration](/advanced-manual/overlay#menu-config).

Führen Sie nach dem Speichern bei beiden Methoden `sudo reboot` aus. Fehlt das Overlay, aktualisieren Sie den Kernel und die Device-Tree-Dateien für Ihre Platine.

<span id="aim-io-check-sensor-ids" className="armsom-section-anchor" />

<span id="camera-list" className="armsom-section-anchor" />

**Kameras und Videogeräte anzeigen**

```bash
armsom-camera list
```

Ermitteln Sie anhand von Modell und Anschluss das passende Gerät `/dev/videoN` und setzen Sie es in den Befehlen unten ein. Bei zwei baugleichen Kameras verwenden Sie die ID oder das Videogerät aus `list` anstelle des Modells.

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

Zwei IMX219 nutzen ein gemeinsames Profil. Ergänzen Sie `set` und `reset` um `--all`, um beide gemeinsam umzuschalten.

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
| 1640×1232 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 1640x1232 --fps 30 --all` |
| 640×480 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 640x480 --fps 30 --all` |

**Standardmodus wiederherstellen**

```bash
sudo armsom-camera reset --camera imx219 --all
```

</details>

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

###### SC132GS (DC132) {#aim-io-sc132gs}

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

Alle fünf Bildraten verwenden dieselbe ISP39-IQ-Datei. Für 120 fps müssen Kernel und Overlay 300 und 600 MHz unterstützen. 15, 25 und 30 fps sind nur mit einer einzelnen SC132GS verfügbar.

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

<span id="aim-io-preview-four-cameras-simultaneously" className="armsom-section-anchor" />

Die [Vorschau mit vier Kameras auf dem AIM7](/armsom-aim7#aim-io-preview-four-cameras-simultaneously) dient nur als Beispiel. Die dort genannten Gerätenummern gelten nicht für das AIM5. Prüfen Sie jeden Anschluss des AIM5 einzeln, bevor Sie die Streams kombinieren.

:::tip

Auf dem Debian 12-Desktop können Sie Kamera und Modus auch in Cheese und guvcview auswählen. Siehe [Kameraanwendungen für ArmSoM](/advanced-manual/armsom-camera).

:::

#### 10. MIPI DSI {#aim-io-10-mipi-dsi}

Verwenden Sie das AIM5-Overlay für Ihr Panel. Das folgende Beispiel verwendet das Panel 800 × 1280.

```bash
armsom@armsom:~$ ls /boot/dtb/overlay/rk3576-armsom-aim5-display-*.dtbo
armsom@armsom:~$ sudo nano /boot/uEnv/uEnvarmsom-aim5-io.txt
```

Aktivieren Sie die entsprechende Zeile:

```ini
dtoverlay=/dtb/overlay/rk3576-armsom-aim5-display-800x1280-8hd-overlay.dtbo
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

Der AIM-IO 40-Pin-Header stellt gemultiplexte GPIO-, I2C-, SPI-, UART- und PWM-Signale zur Verfügung. **Die [Pin-Tabelle](./armsom-aim7#aim-io-pin-definition) und Konflikte unten sind AIM7 Beispiele**; Verwenden Sie die AIM5-Moduldokumentation, um die GPIO-Zuordnung zu bestätigen. Die verfügbaren Funktionen hängen vom Gerätebaum und anderen angeschlossenen Peripheriegeräten ab.

| Aktivierte Funktion | Zu vermeidende physische Stiftleisten |
| --- | --- |
| I2C4 (RTC, CAM1 und einige Display-Touch-Controller) | 3, 5 |
| CAM0 I2C2 | 27, 28 |
| OV13850-Reset, PWDN und Uhren | 11, 15, 31, 33, 36 |
| Die MIPI DSI-Anzeigekonfiguration oben | 7, 32 |

Ändern Sie die von einer Kamera oder RTC verwendeten Pins nicht in GPIO-Ausgänge. Überprüfen Sie vor der Verwendung den aktuellen Besitz:

```bash
armsom@armsom:~$ sudo cat /sys/kernel/debug/gpio
armsom@armsom:~$ sudo cat /sys/kernel/debug/pinctrl/pinctrl-rockchip-pinctrl/pinmux-pins
```

Siehe [GPIO Nutzung](<../Interface Usage/2_gpio.md>), [UART Nutzung](<../Interface Usage/5_uart.md>), [SPI Nutzung](<../Interface Usage/7_spi.md>), und [PWM Nutzung](<../Interface Usage/6_pwm.md>), indem Sie Signale aus der Pin-Definition Ihres Moduls auswählen. Schalten Sie das Gerät aus, bevor Sie Peripheriegeräte anschließen, und überprüfen Sie die Signalspannung anhand der Pindefinition und des Schaltplans des Trägers.


<span id="doc-section-5" className="armsom-section-anchor" />

## Produktzertifizierungen {#product-certifications}

### CE/FCC/RoHS {#ce--fcc--rohs}

<span id="doc-section-6" className="armsom-section-anchor" />

## Liefererklärung {#supply-statement}

ArmSoM-AIM5 wird mindestens bis August 2034 in Produktion bleiben.


## Kaufen Sie Muster  {#purchase-samples}

CrowdSupply: [https://www.crowdsupply.com/armsom/rk3588-ai-module5](https://www.crowdsupply.com/armsom/rk3588-ai-module7)

ArmSoM Onlineshop: [https://www.armsom.org/product-page/aim5](https://www.armsom.org/product-page/aim7)
 
ArmSoM Aliexpress Online-Shop: [https://www.aliexpress.com/item/3256805434864544.html](https://www.aliexpress.com/item/3256805434864544.html) 

ArmSoM Taobao-Shop: [https://item.taobao.com/item.htm?id=714794342755](https://item.taobao.com/item.htm?id=714794342755)

OEM&ODM, bitte kontaktieren Sie: sales@armsom.org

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
