---
title: "ArmSoM Sige7S | RK3588S Single-Board-Computer-Dokumentation"
description: "Der ArmSoM-Sige7s wird vom Rockchip RK3588s angetrieben, einem Flaggschiff-Octa-Core-64-Bit-Prozessor der neuen Generation. Es verfügt über eine große Auswahl an Hardware-Schnittstellen, die häufig in der Embedded-Industrie verwendete Kommunikationsbusse abdecken, wie z. B. I2C, SPI, UART und CAN. Für Multimedia unterstützt der Micro-HDMI-Anschluss eine Videoausgabe bis zu 8K bei 60fps. Seine mit bis zu 2.4GHz getaktete Octa-Core-CPU bewältigt die täglichen Multitasking-Anforderungen für Anwendungen wie Server und Gateways. Die integrierte NPU liefert 6 TOPS Rechenleistung und steigert so die Leistung verschiedener Modellalgorithmen erheblich."
keywords: [armsom, armsom-sige7s, rk3588s maker kit, rockchip, rk3588s product overview]
sidebar_label: "Sige7s"
sidebar_position: 2
slug: /armsom-sige7s
image: /img/sige/sige7s-bananer.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';


import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-sige7s" className="armsom-section-anchor" />

<ProductIntro model="sige7s" title="Produkteinführung: Sige7s" />

Rockchip RK3588S mit acht Kernen · 6 TOPS NPU · Bis zu 32 GB RAM

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Übersicht {#overview}

Der ArmSoM-Sige7s wird von Rockchips neuestem Flaggschiff RK3588s angetrieben, einem 64-Bit-Octa-Core-Prozessor mit einer maximalen Frequenz von 2.4GHz, einer 6 TOPS NPU und bis zu 32GB RAM. 

![ArmSoM-sige7s](/img/sige/sige7s-bananer.png)

<div className="armsom-image-caption">ArmSoM-sige7s</div>


Sige7s wird für verschiedene Anwendungen eingesetzt, z. B. ARM-PCs, Edge-Computing, Cloud-Server, KI, Cloud-Computing, virtuelle/erweiterte Realität, Blockchain, intelligente NVRs und mehr.
 

Der SoC unterstützt bis zu 8K Videodekodierung und 8K@30fps H.264/H.265 Kodierung; Die tatsächlichen Modi hängen von der Systemsoftware ab.

### Schlüsselparameter {#key-parameter}

- **SoC**: Rockchip RK3588s
- **CPU**: 4x Cortex-A76 @ 2.4GHz + 4x Cortex-A55 @ 1.8GHz, 8nm
- **GPU**: ARM Mali-G610 MP4 
- **NPU**: Bis zu 6 TOPS (INT8), unterstützt INT4/INT8/INT16 Mixed Computing
- **VPU/Codec**:
  - **Hardware-Dekodierung**: 8K@60fps H.265/VP9/AVS2, 8K@30fps H.264 AVC/MVC, 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8  
  - **Hardware-Kodierung**: 8K@30fps H.265 / H.264
- **RAM**: 2GB/4GB/8GB/16GB/32GB (max 32GB) 64bit LPDDR4/LPDDR4x
- **Lagerung**: 16GB/32GB/64GB/128GB eMMC Modul, onboard 16MB SPI Flash; siehe die [64GB eMMC Modulhandbuch](./armsom-emmc-module) für Installations- und Kaufinformationen.
- **WIFI/BT**: IEEE 802.11a/b/g/n/ac/ax WIFI6 und BT5 
- **Betriebsspannung**: Breite Eingangsspannung, 5V bis 23V (±5 % Toleranz)
- **Betriebstemperatur**: 0°C ~ 80°C  
- **OS**: 
  - **Offiziell**: Debian 12, Ubuntu 22.04
  - **3rd Party**: Armbian, Arch Linux, openSUSE
- **PCB**: 12-Schicht
- **Gewicht**: 46.6g
- **Größe**: 92mm × 62mm x 14.6mm

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Hardware {#hardware}

### Hardware-Schnittstelle {#hardware-interface}

![ArmSoM-Sige7s front & back](/img/sige/armsom-sige7s-layout.jpg)

<div className="armsom-image-caption">ArmSoM-Sige7s vorne &amp; hinten</div>

 
### Hardware-Spezifikation {#hardware-spec}
<details>
    <summary>
        Sige7s Hardware-Spezifikationen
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
            <th><li>Rockchip RK3588s</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3588s Quad-Core Cortex-A76 @ 2.4GHz + Quad-Core Cortex-A55 @ 1.8GHz, 8nm-Prozess</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>Mali-G610 MP4-GPU (4x256 KB L2-Cache)</li><li>Unterstützt OpenGL ES3.2 / OpenCL2.2 / Vulkan1.1</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS @ INT8 (3 NPU-Kerne)</li><li>Unterstützt INT4 / INT8 / INT16 gemischte Operationen</li><li>Unterstützt Deep-Learning-Frameworks: TensorFlow, MXNet, PyTorch, Caffe, Tflite, Onnx NN, Android NN usw.</li></th>
        </tr>
         <tr>
            <th>VPU / Codec</th>
            <th><li>Hardware-Dekodierung: 8K @ 60fps H.265 / VP9 / AVS2, 8K @ 30fps H.264 AVC/MVC, 4K @ 60fps AV1, 1080P @ 60fps MPEG-2/-1 / VC-1 / VP8</li><li>Hardware-Kodierung: 8K @ 30fps H.265 / H.264</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>Integrierter 48MP ISP mit HDR und 3DNR</li></th>
        </tr>
        <tr>
            <th>RAM</th>
            <th><li>2GB / 4GB / 8GB / 16GB / 32GB (Maximalkonfiguration bis 32GB) 64-Bit LPDDR4 / LPDDR4x</li></th>
        </tr>
        <tr>
            <th>Blitz</th>
            <th><li>16GB / 32GB / 64GB / 128GB eMMC</li><li>Unterstützt die MicroSD-Kartenerweiterung</li></th>
        </tr>
        <tr>
            <th>Vernetzung</th>
            <th><li>WLAN 6 + BT5.0 (AIC8800)</li><li>Gigabit-Ethernet-Port mit PoE-Funktion (erfordert ein zusätzliches PoE-Modul)</li></th>
        </tr>
        <tr>
            <th>Videoausgabe</th>
            <th><li>1x DP1.4 (2-Lane), unterstützt bis zu 4K @ 60fps</li><li>1x HDMI 2.1, unterstützt bis zu 8K @ 60fps</li><li>1x DSI (2-Lane), unterstützt eine maximale Bildschirmauflösung von 1280×800</li></th>
        </tr>
        <tr>
            <th>Videoeingang</th>
            <th><li>1 × MIPI CSI-2 (2 lanes) · IMX219 · 3280×2464 @ 15 fps</li></th>
        </tr>
        <tr>
            <th>Audio</th>
            <th><li>1x HDMI Audioausgabe</li><li>1x HP-OUT (Kopfhörer) Audioausgang</li><li>1x USB Typ-C 3.0 (DP1.4) Audioausgang</li></th>
        </tr>
        <tr>
            <th>USB Schnittstellen</th>
            <th><li>2x USB 3.0 (unterstützt USB 3.1 Gen1) mit Datenraten bis zu 5Gbps</li><li>2x USB 2.0, unterstützt die Modi High-Speed (480Mbps), Full-Speed (12Mbps) und Low-Speed (1.5Mbps).</li></th>
        </tr>
        <tr>
            <th>40-PIN</th>
            <th><li>Vollständig kompatibel mit dem 40-Pin-Header des Raspberry Pi und ermöglicht den Anschluss an eine Vielzahl von Zubehör und Peripheriegeräten</li><li>Unterstützt UART / SPI / I2C / I2S / PWM / ADC / 5V Power / 3.3V Power</li></th>
        </tr>
        <tr>
            <th>Andere</th>
            <th><li>1x Batterieeingangsanschluss zur Stromversorgung des Low-Power-RTC-Chips (LK8563S)</li><li>2x Status-LEDs (Grüne LED leuchtet während des normalen Systembetriebs)</li></th>
        </tr>
        <tr>
            <th>Stromversorgung</th>
            <th><li>Weitbereichs-Eingangsspannung: 5V – 23V</li></th>
        </tr>
        <tr>
            <th>Knöpfe</th>
            <th><li>1x PWRON-Taste (unterstützt Sleep/Wake-Funktion)</li><li>1x Maskrom-Taste (unterstützt den Aufruf des Maskrom-Blinkmodus)</li></th>
        </tr>
        <tr>
            <th>Betriebssystemunterstützung</th>
            <th><li>Offizieller Support: Debian 12, Ubuntu 22.04</li><li>Support von Drittanbietern: Armbian</li></th>
        </tr>
        <tr>
            <th>Abmessungen</th>
            <th><li>85 mm × 56 mm × 17 mm</li></th>
        </tr>
        <tr>
            <th>Betriebstemp</th>
            <th><li>0°C ~ 80°C</li></th>
        </tr>
    </tbody>
</table>
</details>

### RK3588s Blockdiagramm {#rk3588s-block-diagram}

<details>
    <summary>
        RK3588s Blockdiagramm
    </summary>
    <img
  src="/img/sige/rk3588s.png"
  alt="rk3588s block diagram"
  className="session-details-live-video"/>
</details>

### Hardware-Pin-Definitionen {#hardware-pin-definitions}

<details id="board-40pin">
    <summary>
        40-PIN-Header
    </summary>
   


![ArmSoM SIGE7S 40Pin](/img/board-pinouts/sige7s-40pin.svg)

[Öffnen Sie die Pinbelegung in voller Größe](/img/board-pinouts/sige7s-40pin.svg)

Geprüft anhand des V1.0-Schaltplans. Die Zahlen im Diagramm sind physische Pins. NC bedeutet nicht verbunden; DNP bedeutet nicht besiedelt. Alternative Funktionen erfordern eine passende Systemkonfiguration; Legacy-GPIO-Nummern sind keine Linux GPIOchip-Zeilenoffsets. Pin 7 ist GPIO1_B7; PWM3_IR_M3 ist auf Pin 12, GPIO1_A7.

Beispiele für Geräteknoten aus der vorherigen Tabelle: `/dev/i2c1`, `/dev/i2c6`, `/dev/ttyS2`. Namen hängen vom Betriebssystem und der Gerätestruktur ab und sind keine Pin-Definitionen.

<div className='gpio_style'>

| GPIO Nummer (alt) | Funktion | Physischer Pin | Physischer Pin | Funktion | GPIO Nummer (alt) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| — | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V | — |
| 29 | GPIO0_D5 / I2C1_SDA_M2 / SPI3_CS1_M2 / I2S1_SDO3_M1 / CAN2_TX_M1 | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V | — |
| 28 | GPIO0_D4 / I2C1_SCL_M2 / SPI3_CS0_M2 / I2S1_SDO2_M1 / CAN2_RX_M1 / PWM3_IR_M0 / PDM0_SDI2_M1 | <div className='green'>5</div> | <div className='black'>6</div> | GND | — |
| 47 | GPIO1_B7 / SPDIF1_TX_M0 / PWM13_M2 / UART1_RX_M1 / I2C5_SDA_M3 | <div className='green'>7</div> | <div className='green'>8</div> | GPIO0_B5 / UART2_TX_M0 / I2S1_MCLK_M1 / I2C1_SCL_M0 / JTAG_TCK_M2 | 13 |
| — | GND | <div className='black'>9</div> | <div className='green'>10</div> | GPIO0_B6 / UART2_RX_M0 / I2S1_SCLK_M1 / I2C1_SDA_M0 / JTAG_TMS_M2 | 14 |
| 128 | GPIO4_A0 / I2S1_MCLK_M0 / SPI0_MISO_M1 / UART9_RTSN_M1 | <div className='green'>11</div> | <div className='green'>12</div> | GPIO1_A7 / PWM3_IR_M3 / SPI2_CS0_M0 / PDM1_SDI0_M1 | 39 |
| 129 | GPIO4_A1 / I2S1_SCLK_M0 / SPI0_MOSI_M1 / UART9_CTSN_M1 | <div className='green'>13</div> | <div className='black'>14</div> | GND | — |
| 130 | GPIO4_A2 / I2S1_LRCK_M0 / SPI0_CLK_M1 | <div className='green'>15</div> | <div className='green'>16</div> | UART6_TX_M1 / GPIO1_A1 / SPI4_MOSI_M2 / I2C2_SCL_M4 | 33 |
| — | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | GPIO1_A0 / UART6_RX_M1 / SPI4_MISO_M2 / I2C2_SDA_M4 | 32 |
| 42 | GPIO1_B2 / SPI0_MOSI_M2 / UART4_RX_M2 / PDM1_SDI3_M1 | <div className='green'>19</div> | <div className='black'>20</div> | GND | — |
| 41 | GPIO1_B1 / SPI0_MISO_M2 / PDM1_SDI2_M1 | <div className='green'>21</div> | <div className='green'>22</div> | GPIO1_B0 / SPI2_CS1_M0 / PDM1_SDI1_M1 | 40 |
| 43 | GPIO1_B3 / SPI0_CLK_M2 / UART4_TX_M2 / PDM1_CLK1_M1 | <div className='green'>23</div> | <div className='green'>24</div> | GPIO1_B4 / SPI0_CS0_M2 / UART7_RX_M2 / PDM1_CLK0_M1 | 44 |
| — | GND | <div className='black'>25</div> | <div className='green'>26</div> | GPIO1_B5 / SPI0_CS1_M2 / UART7_TX_M2 | 45 |
| 136 | GPIO4_B0 / I2C6_SDA_M3 / I2S1_SDI3_M0 / UART8_TX_M0 / SPI2_CS1_M1 | <div className='green'>27</div> | <div className='green'>28</div> | GPIO4_B1 / I2C6_SCL_M3 / I2S1_SDO0_M0 / UART8_RX_M0 / SPI0_CS1_M1 / SPDIF1_TX_M1 | 137 |
| 131 | GPIO4_A3 / UART0_TX_M2 | <div className='green'>29</div> | <div className='black'>30</div> | GND | — |
| 132 | GPIO4_A4 / UART0_RX_M2 / SPI2_MISO_M1 / I2C3_SCL_M2 | <div className='green'>31</div> | <div className='green'>32</div> | GPIO3_B1 / PWM2_M1 / UART2_TX_M2 | 105 |
| 133 | GPIO4_A5 / UART3_TX_M2 / I2S1_SDI0_M0 / SPI2_MOSI_M1 / I2C3_SDA_M2 | <div className='green'>33</div> | <div className='black'>34</div> | GND | — |
| 134 | GPIO4_A6 / UART3_RX_M2 / I2S1_SDI1_M0 / SPI2_CLK_M1 / I2C5_SCL_M2 | <div className='green'>35</div> | <div className='green'>36</div> | GPIO4_B2 / CAN1_RX_M1 / PWM14_M1 / I2S1_SDO1_M0 / UART8_RTSN_M0 / SPI0_CS0_M1 / I2C7_SCL_M3 | 138 |
| 135 | GPIO4_A7 / I2S1_SDI2_M0 / SPI2_CS0_M1 / I2C5_SDA_M2 | <div className='green'>37</div> | <div className='green'>38</div> | GPIO4_B3 / CAN1_TX_M1 / PWM15_IR_M1 / I2S1_SDO2_M0 / UART8_CTSN_M0 / I2C7_SDA_M3 | 139 |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | GPIO3_C3 / PWM15_IR_M0 / UART7_CTSN_M1 / SPI1_CS1_M1 / I2C8_SDA_M4 | 115 |

</div>


#### Alternative Funktionen und Nutzungsbeschränkungen {#alternate-functions-and-usage-limits}

Das Diagramm und die Tabelle enthalten gängige Optionen UART, SPI, I2C, I2S, PWM, CAN, PDM, SPDIF und JTAG aus den SoC-Symbolen auf den Schaltplanblättern 2 und 10, die über das Blatt physischen Pins zugeordnet sind 23. **Hierbei handelt es sich um konfigurierbare SoC-Funktionen, nicht um den Anspruch, dass jeder Modus auf diesem Board aktiviert oder getestet ist.** Funktionen, die einen Pin teilen, können nicht gleichzeitig ausgeführt werden. Dedizierte Anzeige-, Kamera-, PCIe-, GMAC- und Energieverwaltungsmodi liegen außerhalb des Anwendungsbereichs dieses Common-Interface-Diagramms.

| Signalgruppe | Physische Pins liegen am Header frei | Einschränkung |
| --- | --- | --- |
| SPI4_M2 | 16: MOSI; 18: MISO | CLK und CS0 werden hier nicht angezeigt; Dies ist keine vollständige SPI4-Schnittstelle |
| SPI3_M2 | 5: CS0; 3: CS1 | Chip wählt nur, keinen kompletten SPI3-Bus aus |
| SPI1_M1 | 40: CS1 | Nur ein Chipauswahlsignal |
| I2C8_M4 | 40: SDA | SCL wird hier nicht offengelegt |
| UART9_M1 | 11: RTSN; 13: CTSN | Nur Flusskontrolle; TX/RX sind hier nicht sichtbar |
| UART7_M1 | 40: CTSN | Ein Flusskontrollsignal; verschieden von UART7_M2 auf den Pins 24/26 |
| UART2_M2 | 32: TX | RX wird hier nicht angezeigt; verschieden von UART2_M0 auf den Pins 8/10 |

Die Pins 3/5 verlaufen durch U34, die Pins 32/40 durch U35 und die Pins 8/10 durch U36 (RS0102YH8), übersetzt zwischen 1.8V und 3.3V. Bevor Sie andere Modi an diesen Pins auswählen, überprüfen Sie die Richtung, Geschwindigkeit, Belastung und Pull-Up-Anforderungen der Übersetzer. Überprüfen Sie auch die Gerätebaumeinstellungen und gemeinsamen Onboard-Funktionen. Konfigurieren Sie I2S/PDM mit den erforderlichen vollständigen Takt- und Datensignalgruppen.

</details>

<details>
    <summary>
        MIPI CSI
    </summary>
    
0.5mm FPC-Stecker (J10)

| PIN | Name |
| :---: | :--- |
| 1 | VCC_CAM(3.3v) |
| 2 | I2C8_SDA_M2 |
| 3 | I2C8_SCL_M2 |
| 4 | CIF_CLKOUT |
| 5 | PWDN_GPIO1_A6 |
| 6 | GND |
| 7 | MIPI_CSI_RX_CLK0P |
| 8 | MIPI_CSI_RX_CLK0N |
| 9 | GND |
| 10 | MIPI_CSI_RX_D1P |
| 11 | MIPI_CSI_RX_D1N |
| 12 | GND |
| 13 | MIPI_CSI_RX_D0P |
| 14 | MIPI_CSI_RX_D0N |
| 15 | GND |
</details>

<details>
    <summary>
        MIPI DSI
    </summary>

0.5mm FPC-Stecker (J11)

| PIN | Name |
| :---: | :--- |
| 1 | VCC_MIPI |
| 2 | VCC_MIPI |
| 3 | GND |
| 4 | I2C4_SDA_M3 |
| 5 | I2C4_SCL_M3 |
| 6 | GND |
| 7 | MIPI_DSI_TX1_D0P |
| 8 | MIPI_DSI_TX1_D0N |
| 9 | GND |
| 10 | MIPI_DSI_TX1_CLKP |
| 11 | MIPI_DSI_TX1_CLKN |
| 12 | GND |
| 13 | MIPI_DSI_TX1_D1P |
| 14 | MIPI_DSI_TX1_D1N |
| 15 | GND |
</details>

<details>
    <summary>
        VRTC
    </summary>

0.8mm-Anschluss (J18)

|Pin        | Aufgabe  | Beschreibung|
 :--------: | :---------: | :--------: | 
|1          | +         | Pluspol      |
|2          | -         | Negativer Pol    |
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
            <h2>Sige7s Kernel</h2>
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
            <h2>Sige7s uboot</h2>
            <p>ArmSoM/u-boot</p>
        </div>
    </div>
</a>

<a href="https://github.com/torvalds/linux/blob/master/arch/arm64/boot/dts/rockchip/rk3588-armsom-sige7s.dts" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>Sige7s Mainline-Linux</h2>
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

### Link zum Cloud-Laufwerk {#cloud-drive-link}
`Google Drive links in general`, einschließlich Softwarematerialien und Hardwarematerialien
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Google Drive-Link</span>
</a>

<span id="flash-images" className="armsom-section-anchor" />

### Offizieller Spiegel {#official-mirror}

ArmSoM stellt die folgenden offiziellen Systemabbilder bereit. Wählen Sie den passenden Produktordner und die passende Image-Version im freigegebenen Laufwerk aus. [So flashen Sie ein Bild](#2-choose-burning-method)📤

#### Herunterladen {#download}

Die folgenden Systeme wurden von ArmSoM-Beamten getestet und verifiziert:

| Logo | Beschreibung | Herunterladen |
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 für Sige7s:** <br/>Debian 12 (Bookworm) System-Images. Öffnen Sie den entsprechenden Produktordner im freigegebenen Laufwerk. Verfügbare Versionen und Desktop-Varianten werden dort aufgelistet. | [Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS für Sige7s:** <br/>Ubuntu 22.04 LTS-System-Images (Jammy Jellyfish). Wählen Sie das passende Bild im Produktordner im freigegebenen Laufwerk aus. | [Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Drittsystem {#third-party-system}

| Logo  | Beschreibung  | Herunterladen|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian für Sige7s:** <br/> Armbian ist ein Computing-Build-Framework, mit dem Benutzer gebrauchsfertige Images mit einem funktionierenden Kernel erstellen können, der auf den variablen Benutzerraumkonfigurationen verschiedener Einplatinencomputer basiert. Es bietet eine Vielzahl vorgefertigter Images für einige unterstützte Einplatinencomputer, die normalerweise auf Debian oder Ubuntu basieren. | [Armbian-Firmware herunterladen](https://armbian.com/boards?vendor=armsom)     |

### Hardware-Ressourcen {#hardware-resources}

Holen Sie sich die Sige7s Schaltpläne, DXF und andere Hardwaredateien. `Cloud drive path: ArmSoM-Sige7s → hardware Files`

:::tip
 Versionsänderungsverlauf
V1.1 
* VOL_IC: U27/U7/U6301Teilestift ändern;
* USB：U15 von TypC1 zu TypC0 wechseln; CN31 von USB3. 0 Wechseln Sie zu USB2. 0;
* 40PIN: UART Schutz hinzufügen; J 2&CN2&CN32 wechseln zu WF0. 8;
* CAM:DEL R6352, CSI _1 I2C3 ändern zu o I2C4；
* WIFI-Modul: AP6275S wird zu AP6275P geändert;

:::

<span id="doc-section-5" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## Benutzerhandbuch {#user-manual}

<span id="doc-section-2" className="armsom-section-anchor" />

<span id="getting-started" className="armsom-section-anchor" />

### 1. Erste Schritte {#1-preparation-for-getting-started}

Ist bereits ein startfähiges System installiert, benötigen Sie ein Netzteil und das Zubehör für den gewünschten Zugriff. Für eine Neuinstallation wählen Sie eMMC oder microSD und laden das Image für Ihr Board herunter.

#### Werkzeuge bereit {#tools-ready}

| Einsatz | Benötigte Ausstattung |
| --- | --- |
| eMMC beschreiben | Ein eingebautes eMMC-Modul, ein Computer und ein USB-A-Datenkabel mit zwei Steckern. Nutzen Sie die obere blaue USB-3.0-Buchse (weiter von der Platine entfernt) und schließen Sie das Netzteil separat über USB-C an. Zum Überbrücken der Pins eine Steckbrücke oder ein einzelnes Jumperkabel bereitlegen. |
| Von microSD starten | Computer, Kartenleser und microSD-Karte (TF) ab 8 GB, mindestens Class 10. |
| Lokaler Desktop | HDMI- oder DisplayPort-Monitor mit passendem HDMI- oder Mini-DisplayPort-Kabel bzw. Adapter, USB-Tastatur und Maus. |
| Fernzugriff per SSH | Richten Sie bei der Ersteinrichtung Hostnamen, Benutzerkonto und Netzwerk ein und aktivieren Sie SSH. Für eine kabelgebundene Verbindung benötigen Sie ein Ethernetkabel. |

**Von ArmSoM getestete SanDisk-Karten**

8 GB Class 10, 32 GB für die Entwicklung, 32 GB für Dashcams und Überwachungskameras im Dauerbetrieb sowie 128 GB Class 10 microSDXC (48 MB/s).

**Optionales Zubehör**

- Optional sind ein IMX219-Kameramodul, ein 7-Zoll-DSI-Display von Waveshare mit 800 × 480 Pixeln und ein kabelgebundenes 3,5-mm-Headset mit Mikrofon.

#### Stromversorgung {#power-supply}

Die folgende Tabelle zeigt die Leistungsspezifikationen, die zur Stromversorgung des ArmSoM-Sige7s erforderlich sind. Sie können jedes hochwertige Netzteil verwenden, das den richtigen Strommodus bietet.

| Modell | Empfohlene Stromversorgung (Spannung/Strom)  | Stromversorgungsmodus
| ---- | :---: | --- |
| Sige7s | 5V/3A |  USB Typ-C |


Stecken Sie den Strom in den mit „POWER IN“ gekennzeichneten Anschluss und achten Sie darauf, den richtigen Anschluss zu verwenden!

#### Zum Anmelden ist ein Konto erforderlich {#account-needed-to-log-in}
| Benutzername | Passwort
| :----: | :----: |
| root | root | 
| armsom | armsom | 

#### Zubehör {#accessories}

<div class="cards cards--two-column">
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

<a href="./armsom-emmc-module" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/emmc-module.webp')} alt="64GB eMMC" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>64GB eMMC</h2>
        <p>Abnehmbares 64-GB-eMMC-Modul für Sige7S.</p>
    </div>
</div>
</a>

<a href="#314-mipi-dsi" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/general-tutorial/display-7-hd-sige7s.jpg')} alt="Waveshare 7-inch DSI" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Waveshare 7-inch DSI</h2>
        <p>Anschluss und Konfiguration des DSI-Displays mit 800 × 480 Pixeln.</p>
    </div>
</div>
</a>
</div>

### 2. Flash-Optionen {#2-choose-burning-method}

<FlashOptions model="sige7s" />
ArmSoM-sige7s unterstützt das Booten von eMMC oder einer SD-Karte. Im Folgenden stellen wir zwei Möglichkeiten vor, die Firmware auf eMMC oder eine SD-Karte zu flashen und wie man den SPI-Flash löscht.

<span id="emmc-flashing" className="armsom-section-anchor" />

<span id="flash-emmc" className="armsom-section-anchor" />

#### 2.1 eMMC über USB flashen {#21-flash-the-firmware-to-the-emmc}
- Für den Maskrom-Modus die Pins Maskrom und GND mit einer Steckbrücke oder einem Dupont-Kabel mit zwei Buchsen verbinden. Für den Loader-Modus auf dieselbe Weise Recovery mit GND verbinden.
- Den Computer mit einem USB-A-auf-USB-A-Datenkabel an die **obere der beiden blauen USB-3.0-Buchsen** anschließen. Sie liegt weiter von der Platine entfernt. Das Netzteil an die mit POWER IN beschriftete USB-C-Buchse anschließen.

<div className="sige7s-flash-figure">

[![Anschlüsse zum Flashen des Sige7S. Die obere USB-3.0-Buchse wird mit dem Computer verbunden, USB-C dient der Stromversorgung. Jumper-Pins von links nach rechts: Loader (Recovery), GND und Maskrom.](/img/sige/sige7s-flashing.webp)](/img/sige/sige7s-flashing.webp)

</div>

                                                                                        
1. Nachdem wir alles wie oben beschrieben angeschlossen haben, installieren wir zunächst den USB-Treiber. Öffnen Sie RK Driver Assistant und befolgen Sie die Schritte ①②③:           

<div className="sige7s-flash-figure">

![armsom-sige7s-usb-driver](/img/general-tutorial/armsom-sige7s-usb-driver_en.png)

<div className="armsom-image-caption">armsom-sige7s-usb-driver</div>

</div>


2. Öffnen Sie nach der Installation des Treibers das Flash-Tool RKDevTool und prüfen Sie, welcher Modus unter ④ erkannt wird. Wenn der Maskrom-Modus oder Loader-Modus angezeigt wird, können Sie auf ① klicken, um die Firmware auszuwählen, dann auf ② klicken, um ein Upgrade durchzuführen, und fortfahren, bis die Infoleiste auf der rechten Seite anzeigt, dass das Firmware-Upgrade abgeschlossen ist.                                  

<div className="sige7s-flash-figure">

![armsom-sige7s-rkdevtool](/img/general-tutorial/armsom-sige7s-rkdevtool_en.png)

<div className="armsom-image-caption">armom-sige7s-rkdevtool</div>

</div>


3. Wenn an der oben mit ④ markierten Stelle „ADB-Gerät gefunden“ angezeigt wird und Sie in den Blinkmodus wechseln möchten, klicken Sie auf den Schalter bei ③ im Bild, bis „Umstellung auf Rockusb erfolgreich“ angezeigt wird. Warten Sie einen Moment und Sie werden sehen, dass ④ als Maskrom-Modus oder Loader-Modus angezeigt wird. An diesem Punkt können Sie zu Schritt zwei zurückkehren, um die Firmware zu aktualisieren.             

<div className="sige7s-flash-figure">

![armsom-sige7s-returnmode](/img/general-tutorial/armsom-sige7s-returnmode_en.png)

<div className="armsom-image-caption">armsom-sige7s-returnmode</div>

</div>


<span id="flash-sd" className="armsom-section-anchor" />

#### 2.2 Systemabbild mit einem Kartenleser auf microSD schreiben {#22-flash-the-firmware-to-the-sd-card}
- Legen Sie die SD-Karte in den SD-Kartenleser ein, schließen Sie sie an den Computer an, doppelklicken Sie dann, um SD_Firmware_Tool.exe auszuführen, und befolgen Sie die Schritte ①②③:                                             

<div className="sige7s-flash-figure">

![armsom-sige7s-sdflash](/img/general-tutorial/armsom-sige7s-sdflash_en.png)

<div className="armsom-image-caption">armsom-sige7s-sdflash</div>

</div>


<span id="flash-erase" className="armsom-section-anchor" />

#### 2.3 SPI-Flash löschen {#23-erase-spi-flash}
- Manchmal kann es zu Fehlern oder Anomalien beim Firmware-Upgrade oder zu verbleibenden Startdaten im eMMC oder SPI Nor Flash kommen, die den Start des neuen Systems beeinträchtigen. In solchen Fällen können wir versuchen, zunächst die Flash-Daten zu löschen, um das Gerät in den Maskrom-Modus zu versetzen, und dann die Firmware neu zu laden. Sie können es wie folgt tun:                                         

1. ① Öffnen Sie das Brenntool RKDevTool, ② wählen Sie „Erweiterte Funktionen“, ③ wählen Sie die MiniLoaderAll.bin-Firmware, ④ klicken Sie auf „Herunterladen“ und warten Sie, bis der Vorgang abgeschlossen ist.

<div className="sige7s-flash-figure">

![armsom-sige7s-loadbin](/img/general-tutorial/armsom-sige7s-loadbin_en.png)

<div className="armsom-image-caption">armsom-sige7s-loadbin</div>

</div>


2. ⑤ Wählen Sie das Speichergerät als SPINOR aus, ⑥ klicken Sie auf „Speicher wechseln“, ⑦ klicken Sie auf „Alle löschen“ und warten Sie, bis der Löschvorgang abgeschlossen ist         

<div className="sige7s-flash-figure">

![armsom-sige7s-eraseflash](/img/general-tutorial/armsom-sige7s-eraseflash_en.png)

<div className="armsom-image-caption">armsom-sige7s-eraseflash</div>

</div>



## Schnittstellen- und Leistungstests {#interface-performance-tests}

### 3. Schnittstellennutzung {#3-interface-usage}

Wenn Sie das Produkt ArmSoM-Sige7s zum ersten Mal verwenden, machen Sie sich bitte zunächst mit den Hardwareschnittstellen des Produkts vertraut, damit Sie den folgenden Inhalt besser verstehen können.

| Hardware-Schnittstellen  | [Sige7s](./armsom-sige7s#hardware-interface) |
| --------------- | ----- | 

<span id="debug-uart" className="armsom-section-anchor" />

#### 3.1 Debuggen der seriellen Schnittstelle {#31-debugging-the-serial-port}

Schließen Sie das serielle USB-zu-TTL-Kabel wie gezeigt an die 40-Pin-Buchse auf der Platine an:

![armsom-sige7s-debug](/img/sige/armsom-sige7s-debug.jpg)

<div className="armsom-image-caption">armom-sige7s-debug</div>


| Sige7s   | Verbindung | Serielles Portmodul |
| -------- | ----- | ------ |
| **GND(Pin6)** | ---> | GND |
| **TX(Pin8)**  | ---> | RX |
| **RX (Pin10)** | ---> | TX |

:::tip

Parameter der seriellen Kommunikation
 - Portrate: 1500000
 - Datenbits: 8
 - Stoppposition: 1
 - Prüfsummenbits: Keine
 - Flusskontrolle: Keine

:::

#### 3.2 Ethernet-Port {#32-ethernet-port}

1. Stecken Sie zunächst ein Ende des Ethernet-Kabels in den Ethernet-Port ArmSoM-Sige7s und verbinden Sie das andere Ende mit dem Router. Stellen Sie dabei sicher, dass das Netzwerk ordnungsgemäß funktioniert.
2. Nach dem Systemstart weist es der Ethernet-Karte automatisch über DHCP eine IP-Adresse zu, es ist keine weitere Konfiguration erforderlich.
3. Der Befehl zum Überprüfen der IP-Adresse auf dem Linux-System von ArmSoM-Sige7s wird unten angezeigt, wobei enP4p65s0 der Name des Ethernet-Kartengeräts ist.

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host noprefixroute
       valid_lft forever preferred_lft forever
2: dummy0: <BROADCAST,NOARP> mtu 1500 qdisc noop state DOWN group default qlen 1000
    link/ether e2:98:22:4b:3e:f1 brd ff:ff:ff:ff:ff:ff
3: enP4p65s0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether 00:55:7b:b5:7d:f7 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.132/24 brd 192.168.1.255 scope global dynamic noprefixroute enP4p65s0
       valid_lft 43178sec preferred_lft 43178sec
    inet6 fd45:d3b4:e549::467/128 scope global dynamic noprefixroute
       valid_lft 43176sec preferred_lft 43176sec
    inet6 fd45:d3b4:e549:0:3ea4:eaca:17e4:ad67/64 scope global dynamic noprefixroute
       valid_lft 5377sec preferred_lft 2677sec
    inet6 fe80::465b:fc4c:ca13:37e4/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
4: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether 0c:cd:d0:e0:96:d3 brd ff:ff:ff:ff:ff:ff
```
Es gibt drei Möglichkeiten, die IP-Adresse nach dem Start von ArmSoM-Sige7s zu überprüfen:

- Schließen Sie einen HDMI- oder DP-Monitor an, melden Sie sich am System an und geben Sie im Terminal den Befehl 'ip a' ein, um die IP-Adresse zu prüfen.
- Verbinden Sie sich mit dem [Debuggen Sie die serielle Schnittstelle](#31-debugging-the-serial-port) und geben Sie im Terminal den Befehl 'ip a' ein, um die IP-Adresse zu prüfen
- Wenn Sie nicht über einen seriellen Debug-Anschluss oder einen HDMI-Monitor verfügen, können Sie dennoch die IP-Adresse des Netzwerkanschlusses ArmSoM-Sige7s über die Verwaltungsschnittstelle des Routers überprüfen. Allerdings können viele Menschen die IP-Adresse ArmSoM-Sige7s auf diese Weise oft nicht sehen. Wenn Sie es nicht sehen können, lautet die Debugging-Methode wie folgt:
    - Überprüfen Sie zunächst, ob das Linux-System normal gestartet ist. Wenn das grüne Licht am ArmSoM-Sige7s dauerhaft leuchtet, bedeutet dies normalerweise, dass es ordnungsgemäß gestartet ist. Wenn nur das rote Licht leuchtet, bedeutet dies, dass das System nicht ordnungsgemäß gestartet wurde. 
    - Überprüfen Sie, ob das Netzwerkkabel richtig eingesteckt ist, oder versuchen Sie es mit einem anderen Kabel.
    - Versuchen Sie es mit einem anderen Router. Probleme mit dem Router kommen ziemlich häufig vor, z. B. wenn der Router eine IP-Adresse nicht richtig zuweist oder selbst wenn er eine IP-Adresse zugewiesen hat, diese im Router möglicherweise nicht angezeigt wird.
    - Wenn Sie keinen anderen Router haben, müssen Sie ein HDMI-Display anschließen oder den seriellen Debug-Port verwenden, um die IP-Adresse zu überprüfen.

:::tip

Beachten Sie außerdem, dass ArmSoM-Sige7s IP-Adressen automatisch über DHCP zuweist, sodass keine Einrichtung erforderlich ist.

:::


4. Überprüfen Sie mit dem Ping-Tool, ob eine Netzwerkverbindung besteht.

Der Befehl zum Testen der Netzwerkkonnektivität lautet wie folgt. Der Ping-Befehl kann mit der Tastenkombination Strg+C unterbrochen werden.
```bash
armsom@armsom:~$ sudo ping -I enP4p65s0 www.baidu.com
PING www.wshifen.com (103.235.46.115) from 192.168.1.132 enP4p65s0: 56(84) bytes of data.
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=1 ttl=47 time=156 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=2 ttl=47 time=157 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=7 ttl=47 time=156 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=11 ttl=47 time=156 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=12 ttl=47 time=158 ms
^C
--- www.wshifen.com ping statistics ---
12 packets transmitted, 5 received, 58.3333% packet loss, time 11087ms
rtt min/avg/max/mdev = 155.723/156.571/157.717/0.699 ms
```
:::tip

Nur normale Benutzer müssen sudo verwenden; Der Root-Benutzer nicht.

:::

#### 3.3 WIFI {#33-wifi}

ArmSoM-Sige7s ist ein integriertes WLAN-Modul und eine Antenne, sodass kein externes Netzwerkgerät oder eine externe Antenne erforderlich ist.

**Das Image der Serverversion stellt per Befehl eine Verbindung zum WLAN her**

1. Melden Sie sich zunächst beim Linux-System an. Dafür gibt es drei Möglichkeiten:
 - Wenn das ArmSoM-Sige7s an ein Netzwerkkabel angeschlossen ist, können Sie sich über SSH aus der Ferne beim Linux-System anmelden.
 - Wenn das ArmSoM-Sige7s an einen seriellen Debug-Port angeschlossen ist, können Sie sich über ein serielles Terminal beim Linux-System anmelden.
 - Wenn der ArmSoM-Sige7s an einen HDMI-Monitor angeschlossen ist, können Sie sich über das auf HDMI angezeigte Terminal beim Linux-System anmelden.

2. Verwenden Sie den Befehl nmcli dev wifi, um nahegelegene WLAN-Hotspots zu scannen

```bash
# 1. Open the WIFI
armsom@armsom:~$ sudo nmcli r wifi on
# 2. Scan WIFI
armsom@armsom:~$ sudo nmcli dev wifi
# 3. Connect to WIFI network
armsom@armsom:~$ sudo nmcli dev wifi connect "wifi_name" password "wifi_password"
```

![wifi-nmcli-scan](/img/general-tutorial/sige6-wifi.png)

<div className="armsom-image-caption">wifi-nmcli-scan</div>


3. Verwenden Sie den Befehl nmcli, um eine Verbindung zu einem gescannten WLAN herzustellen

 - Ändern Sie wifi_name in den Namen des WLAN-Hotspots, mit dem Sie eine Verbindung herstellen möchten
 - Ändern Sie wifi_passwd in das Passwort des WLAN-Hotspots, mit dem Sie eine Verbindung herstellen möchten

```bash
armsom@armsom:~$ sudo nmcli dev wifi connect "wifi_name" password "wifi_password"
Device 'wlan0' successfully activated with '31dbde81-1528-4d2b-839b-422cf88cb7d4'.
```

4. Mit dem Befehl 'ip addr show wlan0' können Sie die WLAN-IP-Adresse prüfen.

```bash
armsom@armsom:~$ ip addr show wlan0
4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether 0c:cd:d0:e0:96:d3 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.205/24 brd 192.168.1.255 scope global dynamic noprefixroute wlan0
       valid_lft 43029sec preferred_lft 43029sec
    inet6 fd45:d3b4:e549::468/128 scope global dynamic noprefixroute
       valid_lft 43028sec preferred_lft 43028sec
    inet6 fd45:d3b4:e549:0:20df:5d70:a5e:c43c/64 scope global dynamic noprefixroute
       valid_lft 5229sec preferred_lft 2529sec
    inet6 fe80::86c0:175a:be0d:28e1/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```

5. Sie können den Ping-Befehl verwenden, um die Wi-Fi-Netzwerkkonnektivität zu testen, und Sie können ihn stoppen, indem Sie Strg+C drücken.

```bash
armsom@armsom:~$ sudo ping -I wlan0 www.baidu.com
PING www.wshifen.com (103.235.46.115) from 192.168.1.205 wlan0: 56(84) bytes of data.
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=1 ttl=47 time=193 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=4 ttl=47 time=161 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=5 ttl=47 time=169 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=6 ttl=47 time=162 ms
^C
--- www.wshifen.com ping statistics ---
6 packets transmitted, 4 received, 33.3333% packet loss, time 5047ms
rtt min/avg/max/mdev = 160.909/171.260/193.269/13.133 ms
```

6. Wenn Sie nach der Verwendung von WLAN die Verbindung trennen möchten, können Sie den folgenden Befehl ausführen, wobei wifi_name der Name des WLANs ist, mit dem Sie verbunden sind.
```bash
armsom@armsom:~$ sudo nmcli con down "wifi_name"
Connection 'wifi_name' successfully deactivated (D-Bus active path: /org/freedesktop/NetworkManager/ActiveConnection/3)
```


**Das Server-Edition-Image stellt eine Verbindung über eine grafische Schnittstelle WIFI her**

1. Es gibt drei Möglichkeiten, sich bei einem Linux-System anzumelden
- Wenn das Entwicklungsboard mit einem Netzwerkkabel verbunden ist, können Sie sich per SSH remote am Linux-System anmelden. 
- Wenn das Entwicklungsboard über einen seriellen Debug-Port verfügt, können Sie sich über ein serielles Terminal beim Linux-System anmelden (bitte verwenden Sie MobaXterm für die serielle Software, Minicom kann die grafische Oberfläche nicht anzeigen). 
- Wenn das Entwicklungsboard mit einem HDMI-Monitor verbunden ist, können Sie sich über das auf HDMI angezeigte Terminal beim Linux-System anmelden.

2. Geben Sie den Befehl „nmtui“ in die Befehlszeile ein, um die Wi-Fi-Verbindungsschnittstelle zu öffnen.

![wifi-nmcli](/img/general-tutorial/wifi-nmcli.png)

<div className="armsom-image-caption">wifi-nmcli</div>


```bash
armsom@armsom:~$ sudo nmtui
```

3. Wählen Sie „Verbindung aktivieren“ und drücken Sie die Eingabetaste

![wifi-nmcli-connect](/img/general-tutorial/wifi-nmcli-connect.png)

<div className="armsom-image-caption">wifi-nmcli-connect</div>


4. Wählen Sie den WLAN-Hotspot aus, mit dem Sie eine Verbindung herstellen möchten, und geben Sie das Passwort ein. Sobald die Verbindung hergestellt ist, erscheint ein „*“ vor dem WLAN-Namen.

![wifi-nmcli-success](/img/general-tutorial/wifi-nmcli-success.png)

<div className="armsom-image-caption">wifi-nmcli-success</div>


5. Mit dem Befehl 'ip addr show wlan0' können Sie die WLAN-IP-Adresse prüfen.

```bash
armsom@armsom:~$ ip addr show wlan0
4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether 0c:cd:d0:e0:96:d3 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.205/24 brd 192.168.1.255 scope global dynamic noprefixroute wlan0
       valid_lft 43029sec preferred_lft 43029sec
    inet6 fd45:d3b4:e549::468/128 scope global dynamic noprefixroute
       valid_lft 43028sec preferred_lft 43028sec
    inet6 fd45:d3b4:e549:0:20df:5d70:a5e:c43c/64 scope global dynamic noprefixroute
       valid_lft 5229sec preferred_lft 2529sec
    inet6 fe80::86c0:175a:be0d:28e1/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```

6. Sie können den Ping-Befehl verwenden, um die Wi-Fi-Netzwerkkonnektivität zu testen, und Sie können ihn stoppen, indem Sie Strg+C drücken.

```bash
armsom@armsom:~$ sudo ping -I wlan0 www.baidu.com
PING www.wshifen.com (103.235.46.115) from 192.168.1.205 wlan0: 56(84) bytes of data.
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=1 ttl=47 time=193 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=4 ttl=47 time=161 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=5 ttl=47 time=169 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=6 ttl=47 time=162 ms
^C
--- www.wshifen.com ping statistics ---
6 packets transmitted, 4 received, 33.3333% packet loss, time 5047ms
rtt min/avg/max/mdev = 160.909/171.260/193.269/13.133 ms

```

**Testmethoden für das Desktop-Versionsbild**

1. Klicken Sie auf das Netzwerk-Setup-Symbol in der oberen rechten Ecke des Desktops [Verfügbares Netzwerk]. Schließen Sie beim Testen von WLAN bitte kein Ethernet-Kabel an.
2. Nachdem Sie eine WLAN-Verbindung hergestellt haben, können Sie den Browser öffnen, um zu prüfen, ob Sie auf das Internet zugreifen können.

![wifi-desktop-sig7s](/img/general-tutorial/wifi-desktop-sig7s.jpg)

<div className="armsom-image-caption">wifi-desktop-sig7s</div>


**Netzwerkeinstellungen**
<div class="cards">
<a href="./getting-start/startup/#43-login-method" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🎾</i>
        </div>
        <div class="content">
            <h2>Anmeldemethode</h2>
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
            <h2>Legen Sie eine statische IP-Adresse fest</h2>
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


#### 3.4 BT {#34-bt}
1. Bevor Sie die Bluetooth-Funktion verwenden, überprüfen wir zunächst, ob der Bluetooth-Geräteknoten vorhanden ist, um sicherzustellen, dass Bluetooth ordnungsgemäß initialisiert wird.
```bash
armsom@armsom:~$ hciconfig -a
hci0:   Type: Primary  Bus: UART
        BD Address: 0C:CD:D0:E0:96:D4  ACL MTU: 1021:9  SCO MTU: 255:4
        UP RUNNING
        RX bytes:918 acl:0 sco:0 events:71 errors:0
        TX bytes:5480 acl:0 sco:0 commands:71 errors:0
        Features: 0xbf 0xee 0xcd 0xfe 0xd8 0x3f 0x7b 0x87
        Packet type: DM1 DM3 DM5 DH1 DH3 DH5 HV1 HV3
        Link policy: RSWITCH SNIFF
        Link mode: PERIPHERAL ACCEPT
        Name: 'armsom'
        Class: 0x7c0000
        Service Classes: Rendering, Capturing, Object Transfer, Audio, Telephony
        Device Class: Miscellaneous,
        HCI Version: 5.2 (0xb)  Revision: 0x14
        LMP Version: 5.2 (0xb)  Subversion: 0x14
        Manufacturer: RivieraWaves S.A.S (96)
```

2. Als nächstes können Sie Bluetoothctl verwenden, um eine Bluetooth-Verbindung herzustellen.

<details className="armsom-long-code"><summary>Vollständigen Code/Befehle und Ausgabe erweitern (vollständiges Original)</summary>

```bash
armsom@armsom:~$ bluetoothctl
Agent registered
1. Enable Bluetooth controller
[bluetooth]# power on    
Changing power on succeeded
2. Set the controller to be discoverable
[bluetooth]# discoverable on
Changing discoverable on succeeded
[CHG] Controller 0C:CD:D0:E0:96:D4 Discoverable: yes
3. Set the controller to pairable
[bluetooth]# pairable on
Changing pairable on succeeded
4. Turn on Bluetooth device scanning
[bluetooth]# scan on
Discovery started
[NEW] Device 53:18:0C:5D:37:D7 53-18-0C-5D-37-D7
[CHG] Device 5E:16:CF:E1:CF:8A RSSI: -79
[NEW] Device 24:2A:EA:61:0F:28 Donleon  # Jot down the MAC address of the device you want to connect
[NEW] Device 20:45:30:42:40:8A V9
5. Turn off scanning
[bluetooth]# scan off
Discovery stopped
[CHG] Device 24:2A:EA:61:0F:28 RSSI is nil
[CHG] Controller 0C:CD:D0:E0:96:D4 Discovering: no
6. Set this device as a trusted device
[bluetooth]# trust 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Trusted: yes  
Changing 24:2A:EA:61:0F:28 trust succeeded
7. Pair with the device via MAC address
[bluetooth]# pair 24:2A:EA:61:0F:28
Attempting to pair with 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Connected: yes
Request confirmation
[agent] Confirm passkey 514608 (yes/no): yes     # Enter yes here, and you also need to confirm the pairing on your phone
[CHG] Device 24:2A:EA:61:0F:28 ServicesResolved: yes
[CHG] Device 24:2A:EA:61:0F:28 Paired: yes
Pairing successful    # When it shows pairing successful here, we can exit (might need to wait a bit)
8. Connect Bluetooth device
[bluetooth]# connect 24:2A:EA:61:0F:28
Attempting to connect to 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Connected: yes
Connection successful
[CHG] Device 24:2A:EA:61:0F:28 ServicesResolved: yes  # Just show that the connection is successful here
9. View paired devices
[Donleon]# devices
Device 24:2A:EA:61:0F:28 Donleon
10. Check the details of a device
[Donleon]# info 24:2A:EA:61:0F:28
11. Remove a device
[Donleon]# remove 24:2A:EA:61:0F:28
12. Exit
[Donleon]# exit
```

</details>

Überprüfen Sie in den Bluetooth-Einstellungen, ob Ihr Telefon mit dem Entwicklungsboard gekoppelt ist:            
![sige7s-bt-pair](/img/general-tutorial/sige7s-bt-pair_en.png)

<div className="armsom-image-caption">sige7s-bt-pair</div>


Nach erfolgreicher Verbindung wird auf dem Telefon „Verbunden“ angezeigt:         
![sige7s-bt-connect](/img/general-tutorial/sige7s-bt-connect_en.png)

<div className="armsom-image-caption">sige7s-bt-connect</div>


#### 3.5 HDMI&DP {#35-hdmidp}
Es gibt zwei Möglichkeiten, den Sige7s an einen HDMI- oder DP-Monitor anzuschließen:

| Onboard-Schnittstelle | HDMI raus | DP raus |
| :-------: | :-----: | :------: |
| Auflösung  | 8Kp60 | 4Kp60 |

##### 1. Verwenden Sie ein Micro-HDMI-Kabel, um den HDMI-Ausgang des Sige7s- und des HDMI-Monitors zu verbinden {#1-use-a-micro-hdmi-cable-to-connect-the-hdmi-out-port-of-the-sige7s-and-the-hdmi-monitor}
- Verwenden Sie ein Micro-HDMI-zu-HDMI-Buskabel (erfordert ein zusätzliches Dual-HDMI-Kabel).               
![sige7s-MicroHDMI-a](/img/general-tutorial/sige7s-MicroHDMI-a.jpg)

<div className="armsom-image-caption">sige7s-MicroHDMI-a</div>


- Verwenden Sie ein öffentliches Micro-HDMI-zu-HDMI-Kabel (kann direkt an HDMI-Bildschirme angeschlossen werden).                              
![sige7s-MicroHDMI-b](/img/general-tutorial/sige7s-MicroHDMI-b.jpg)

<div className="armsom-image-caption">sige7s-MicroHDMI-b</div>


##### 2. Verwenden Sie ein Mini-DP-Kabel, um den DP-Ausgang des Sige7s und den HDMI-Monitor oder DP-Monitor zu verbinden: {#2-use-a-mini-dp-cable-to-connect-the-sige7ss-dp-out-port-and-the-hdmi-monitor-or-dp-monitor}
- Verwendung eines aktiven Mini-DP-zu-HDMI-Steckerkabels (kann direkt an den HDMI-Bildschirm angeschlossen werden)                                                              
![sige7s-MiniDP-a](/img/general-tutorial/sige7s-MiniDP-a.jpg)

<div className="armsom-image-caption">sige7s-MiniDP-a</div>


- Verwenden Sie einen Mini-DP-zu-DP-Bus (erfordert ein zusätzliches Dual-DP-Kabel)                                                                            
![sige7s-MiniDP-b](/img/general-tutorial/sige7s-MiniDP-b.jpg)

<div className="armsom-image-caption">sige7s-MiniDP-b</div>


##### 3. Wenn der Monitor nach dem Starten des Linux-Systems Bilder ausgibt, bedeutet dies, dass HDMI und die DP-Anschlüsse normal funktionieren {#3-after-starting-the-linux-system-if-the-monitor-outputs-images-it-means-hdmi-and-dp-ports-are-working-normally}

:::tip
- Viele Laptops verfügen über HDMI-Anschlüsse, aber ihre HDMI-Anschlüsse bieten normalerweise nur Ausgabefunktionen und keine HDMI IN-Funktionalität, was bedeutet, dass sie die HDMI-Ausgänge anderer Geräte nicht auf dem Bildschirm des Laptops anzeigen können.
- Wenn HDMI nicht angezeigt wird, prüfen Sie bitte zunächst, ob es sich bei dem von Ihnen verwendeten System um die Desktop-Version handelt; Wenn es sich um die Serverversion handelt, ist nur das Terminal sichtbar
- Das Mini-DP-zu-HDMI-Kabel muss aktiv sein und darf nicht passiv sein

:::

#### 3.6 USB {#36-usb}

|  Modell  |Sige7s |
| ----- |  ----- | 
| USB   |  2x USB3.0, 2x USB2.0 |

:::info

Mit USB-Ports können Sie einen USB-Hub anschließen, um die Anzahl der USB-Ports zu erweitern.

:::

##### Schließen Sie zum Testen eine USB-Maus oder -Tastatur an {#connect-a-usb-mouse-or-keyboard-for-testing}
1. Stecken Sie die USB-Tastatur in den USB-Anschluss des Sige7s
2. Verbinden Sie den Sige7s mit einem HDMI- oder DP-Monitor
3. Wenn die Maus oder Tastatur ordnungsgemäß funktioniert, bedeutet das Betriebssystem, dass der USB-Port ordnungsgemäß funktioniert (die Maus kann nur auf Desktop-Systemen verwendet werden).

##### Testen durch Anschließen von USB Speichergeräten {#testing-by-connecting-usb-storage-devices}
1. Stecken Sie zunächst ein USB-Laufwerk oder eine USB externe Festplatte in den USB-Anschluss des ArmSoM-Sige7s
2. Wenn Sie die Ausgabe von sdX sehen, indem Sie den folgenden Befehl ausführen, bedeutet dies, dass das Laufwerk USB erfolgreich erkannt wurde
```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0   30720000 sda
   8        1   30718976 sda1
```
3. Mit dem Befehl mount können Sie das Laufwerk USB in /mnt mounten und dann die Dateien auf dem Laufwerk USB anzeigen

```bash
armsom@armsom:~$ mkdir -p /test
armsom@armsom:~$ sudo mount /dev/sda1 /test/
mount: /test: /dev/sda1 already mounted on /test.
```

4. Nach der Bereitstellung können Sie den Befehl df -h verwenden, um die Kapazitätsauslastung und die Bereitstellungspunkte des Laufwerks USB zu überprüfen

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda1        30G   64K   30G   1% /test
```

##### USB Kamera {#sige7s-usb-camera}

1. Schließen Sie eine UVC-kompatible USB-Kamera an einen USB-Host-Anschluss von Sige7s an.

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

#### 3.7 Micro-SD-Kartensteckplatz {#37-micro-sd-card-slot}

Der Sige7s verfügt über einen standardmäßigen microSD-Kartensteckplatz, der hauptsächlich als Systemstartdiskette oder zur Erweiterung des Speicherplatzes verwendet wird.

1. Wenn Sie eine SD-Karte als Systemstartdiskette verwenden, stecken Sie vor dem Einschalten einfach die vorbereitete SD-Bootkarte in den Micro-SD-Kartensteckplatz und schalten Sie dann das Gerät ein. Der Sige7s priorisiert das Booten von der SD-Karte.

2. Wenn Sie eine SD-Karte zum Erweitern des Speicherplatzes verwenden, können Sie die folgenden Schritte ausführen. Überprüfen Sie zunächst das Einsteckprotokoll der SD-Karte:
```bash
armsom@armsom:~$ [  293.228591] mmc_host mmc1: Bus speed (slot 0) = 148500000Hz (slot req 150000000Hz, actual 148500000HZ div = 0)
[  293.309039] dwmmc_rockchip fe2c0000.mmc: Successfully tuned phase to 155
[  293.309114] mmc1: new ultra high speed SDR104 SDHC card at address 0001
[  293.310505] mmcblk1: mmc1:0001 ASTC 7.44 GiB
[  293.326321]  mmcblk1: p1 p2
```
Anhand der Ausgabeinformationen ist ersichtlich, dass das System die eingelegte SD-Karte (mmcblk1, Kapazität 7.44 GiB, Partitionen p1 und p2) erkannt hat. Anschließend bestätigen wir die Geräteinformationen der SD-Karte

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
Die Dateisystempartition ist /dev/mmcblk1p2.. Als Nächstes binden wir die SD-Karte wie folgt ein.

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

##### 1. Überprüfen Sie die Soundkarte im System. {#1-check-the-sound-card-in-the-system}

```bash
armsom@armsom:~$ aplay -l
**** List of PLAYBACK Hardware Devices ****
card 0: rockchipdp0 [rockchip-dp0], device 0: rockchip-dp0 spdif-hifi-0 [rockchip-dp0 spdif-hifi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
card 1: rockchiphdmi0 [rockchip-hdmi0], device 0: rockchip-hdmi0 i2s-hifi-0 [rockchip-hdmi0 i2s-hifi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
card 2: rockchipes8316c [rockchip,es8316-codec], device 0: dailink-multicodecs ES8316 HiFi-0 [dailink-multicodecs ES8316 HiFi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
```
Zu den aufgeführten Informationen zur Soundkarte gehören: `card 2: rockchipes8316c` ist der integrierte Audio-Codec ES8316, der für den Eingang (Mikrofon) und den Ausgang (Audiowiedergabe) der 3.5mm-Kopfhörerbuchse verwendet wird.

##### 2. Audiodienste aktivieren {#2-enable-audio-services}
Bevor wir die Aufnahme und Wiedergabe testen, führen wir zunächst den folgenden Befehl aus, um die Audiokonfiguration zu automatisieren
```bash
armsom@armsom:~$ sudo systemctl start es8316-audio-setup
```

##### 3. Audio aufnehmen {#3-record-audio}
Für diese Funktion müssen die Kopfhörer die Mikrofonfunktion unterstützen und Audio mit dem Befehl „arecord“ aufzeichnen.
```bash
armsom@armsom:~$ arecord -D hw:2,0 -f S16_LE -r 44100 -c 2 -d 5 /tmp/record.wav
Recording WAVE '/tmp/record.wav' : Signed 16 bit Little Endian, Rate 44100 Hz, Stereo
```
##### 4. Audio abspielen {#4-play-audio}
```bash
armsom@armsom:~$ aplay -D hw:2,0 /tmp/record.wav
Playing WAVE '/tmp/record.wav' : Signed 16 bit Little Endian, Rate 44100 Hz, Stereo
```

#### 3.9 40 PIN {#39-40-pin}

Sige bietet eine 40-polige GPIO-Buchse an, die mit den meisten Sensoranwendungen auf dem Markt kompatibel ist.

##### Wiring-Armbian-Methode {#wiring-armbian-method}

Laden Sie den wiringOP-Code auf das Entwicklungsboard herunter. [Verkabelung-Armbian](https://github.com/ArmSoM/wiring-armbian)

- Nachdem Sie den wiringOP-Code heruntergeladen haben, kompilieren und installieren Sie ihn zunächst und führen Sie dann den folgenden Befehl aus:
```bash
armsom@armsom:~$ cd wiring-armbian/
armsom@armsom:~$ ./build clean
armsom@armsom:~$ ./build
```

- Nach der Kompilierung lautet die Ausgabe des Befehls test gpio readall wie folgt
```bash
 armsom@armsom:~$ gpio readall
 +------+-----+----------+--------+---+  ArmSoM-Sige7s +---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 |      |     |     3.3V |        |   |  1 || 2  |   |        | 5V       |     |      |
 |   29 |   0 | I2C1_SDA |   ALT9 | 1 |  3 || 4  |   |        | 5V       |     |      |
 |   28 |   1 | I2C1_SCL |   ALT9 | 1 |  5 || 6  |   |        | GND      |     |      |
 |   47 |   2 | GPIO1_B7 |   ALT3 | 0 |  7 || 8  | 1 | ALT10  | UART2_TX | 3   | 13   |
 |      |     |      GND |        |   |  9 || 10 | 1 | ALT10  | UART2_RX | 4   | 14   |
 |  128 |   5 | GPIO4_A0 |     IN | 0 | 11 || 12 | 1 | IN     | GPIO1_A7 | 6   | 39   |
 |  129 |   7 | GPIO4_A1 |     IN | 0 | 13 || 14 |   |        | GND      |     |      |
 |  130 |   8 | GPIO4_A2 |     IN | 0 | 15 || 16 | 1 | ALT10  | UART6_TX | 9   | 33   |
 |      |     |     3.3V |        |   | 17 || 18 | 1 | ALT10  | UART6_RX | 10  | 32   |
 |   43 |  11 |  SPI0_TX |     IN | 0 | 19 || 20 |   |        | GND      |     |      |
 |   42 |  12 |  SPI0_RX |     IN | 0 | 21 || 22 | 1 | IN     | GPIO1_B0 | 13  | 40   |
 |   44 |  14 | SPI0_CLK |     IN | 1 | 23 || 24 | 1 | IN     | SPI0_CS0 | 15  | 45   |
 |      |     |      GND |        |   | 25 || 26 | 1 | IN     | SPI0_CS1 | 16  | 46   |
 |  136 |  17 | I2C6_SDA |   ALT9 | 1 | 27 || 28 | 1 | ALT9   | I2C6_SCL | 18  | 137  |
 |  131 |  19 | GPIO4_A3 |     IN | 0 | 29 || 30 |   |        | GND      |     |      |
 |  132 |  20 | GPIO4_A4 |     IN | 0 | 31 || 32 | 1 | ALT11  | PWM2     | 21  | 105  |
 |  133 |  22 | GPIO4_A5 |     IN | 0 | 33 || 34 |   |        | GND      |     |      |
 |  134 |  23 | GPIO4_A6 |     IN | 0 | 35 || 36 | 1 | IN     | GPIO4_B2 | 24  | 138  |
 |  135 |  25 | GPIO4_A7 |     IN | 0 | 37 || 38 | 1 | IN     | GPIO4_B3 | 26  | 139  |
 |      |     |      GND |        |   | 39 || 40 | 1 | IN     | GPIO3_C3 | 27  | 115  |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+  ArmSoM-Sige7s +---+--------+----------+-----+------+
```

- Stellen Sie den GPIO-Port als Ausgabemodus ein, wobei der dritte Parameter den WPI-Index erfordert, der dem Pin-Eingang entspricht

```bash
armsom@armsom:~$ gpio mode 5 out
```

- Lesen Sie den aktuellen Pegelstatus des entsprechenden Pins
```bash
armsom@armsom:~$ gpio read 5
0
```

- Stellen Sie den Port-Ausgang GPIO auf einen hohen Pegel ein. Nach der Einstellung können Sie mit einem Multimeter die Spannung an den Pins messen. Wenn es 3.3V ist, bedeutet dies, dass die Einstellung auf hohes Niveau erfolgreich war

```bash
armsom@armsom:~$ gpio write 5 1
armsom@armsom:~$ gpio read 5
1
```

- Stellen Sie den Port-Ausgang GPIO auf Low ein. Nach der Einstellung können Sie mit einem Multimeter die Spannung an den Pins messen. Wenn es 0V ist, bedeutet dies, dass der niedrige Pegel erfolgreich eingestellt wurde
```bash
armsom@armsom:~$ gpio write 5 0
armsom@armsom:~$ gpio read 5
0
```                                 
- Die anderen Pin-Einstellungen sind ähnlich; Ändern Sie einfach die wPi-Seriennummer, damit sie mit der Seriennummer des Pins übereinstimmt

#### 3.10 RGB-LED {#310-rgb-led}

Der Sige7s verfügt über eine Benutzeranzeige (grünes Licht) und eine Betriebsanzeige (rotes Licht).

- Benutzerlicht Standardmäßig ist es ausgeschaltet und kann vom Benutzer gesteuert werden.

- Betriebsanzeigeleuchte Der Dauerbetriebsmodus bedeutet standardmäßig, dass das System normal läuft.

Benutzerleuchten können per Befehl gesteuert werden

```bash
armsom@armsom:~$ echo 1 | sudo tee /sys/class/leds/led2-green-usr/brightness （Light up）
armsom@armsom:~$ echo 0 | sudo tee /sys/class/leds/led2-green-usr/brightness （Close）
armsom@armsom:~$ echo heartbeat | sudo tee /sys/class/leds/led2-green-usr/trigger （Heartbeat light）
```

#### 3.12 RTC {#312-rtc}

- Der Sige7s integriert einen RTC-Uhrenchip **LK8563** innerhalb des Vorstandes. 

```bash
armsom@armsom:~$ dmesg | grep -w rtc
[    1.774649] rtc-hym8563 6-0051: rtc information is invalid
[    1.783043] rtc-hym8563 6-0051: registered as rtc0
[    1.784043] rtc-hym8563 6-0051: setting system clock to 2021-01-01T12:00:00 UTC (1609502400)
```

- Suchen Sie nach rtc0 und verwenden Sie dann den folgenden Befehl, um die Systemzeit einzustellen und mit rtc0 zu synchronisieren.

```bash
# Read the current time from the RTC chip
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 04:10:12.869672+08:00

# Check the system's current time
armsom@armsom:~$ date
Tue Apr 28 04:11:21 AM CST 2026

# Set system time
armsom@armsom:~$ sudo date -s "2026-07-13 10:30:00"
Mon Jul 13 10:30:00 AM CST 2026

# Write the system's current time to the RTC
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0

# Then read the current time from the RTC chip
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-07-13 10:30:58.518923+08:00
```

- Schalten Sie die RTC-Batterie aus (schalten Sie die Stromversorgung aus), warten Sie 10 Minuten oder länger, starten Sie dann Sige7s neu und überprüfen Sie die RTC-Zeit.

```bash
# Because the RTC lost power and the data was lost, when I use the hwclock command to check the RTC clock, it goes back to the previous initial date.
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 03:50:21.479385+08:00
```

#### 3.13 MIPI-CSI {#313-mipi-csi}

| Anschluss | Kameramodul | Sensorauflösung und Bildrate | CIF-Brücke |
| --- | --- | --- | --- |
| MIPI-CSI (J10) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#sige7s-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (Bildausschnitt)<br/>640×480 @ 30 fps | `rkcif-mipi-lvds2` |
| MIPI-CSI (J10) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#sige7s-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (Bildausschnitt)<br/>640×480 @ 30 fps | `rkcif-mipi-lvds2` |

:::caution Achtung

**Vor dem Ein- oder Ausstecken des Flachbandkabels die Stromversorgung trennen.** Deaktivieren Sie `I2C8-M4`.

:::

![armsom-sige7s-mipi-csi](/img/lm/armsom-sige7s-mipi-csi.png)

**Kamera über die Befehlszeile aktivieren (alle Systeme)**

J10 verwendet standardmäßig `0x10`. Für `0x1a` setzen Sie ein `#` vor die erste `dtoverlay`-Zeile und entfernen es vor der zweiten.

```bash
sudo nano /boot/uEnv/uEnvarmsom-sige7s.txt
```

```ini
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
dtoverlay=/dtb/overlay/rk3588s-armsom-sige7s-camera-imx219-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3588s-armsom-sige7s-armsom-camera-module2-imx219-j10-overlay.dtbo
```

**Grafisches Menü · nur ArmSoM OS (angepasstes Debian 12)**

Führen Sie im Terminal `sudo armsom-overlay` aus. Navigieren Sie mit ↑/↓ und verwenden Sie die Leertaste (Space), um das bisherige Modul abzuwählen und das neue am selben Anschluss auszuwählen. Drücken Sie Esc, wählen Sie unter **Review** die Option **OK** und drücken Sie Enter. Siehe [Anleitung zur Overlay-Konfiguration](/advanced-manual/overlay#menu-config).

Führen Sie nach dem Speichern bei beiden Methoden `sudo reboot` aus. Fehlt das Overlay, aktualisieren Sie den Kernel und die Device-Tree-Dateien für Ihre Platine.

**ISP-Ausgang ermitteln**

Prüfen Sie `/dev/media1` anhand des CIF-Namens in der Tabelle. Ersetzen Sie `/dev/video11` durch den für `rkisp_mainpath` ermittelten Geräteknoten.

```bash
v4l2-ctl --list-devices
media-ctl -d /dev/media1 -p
media-ctl -d /dev/media1 -e rkisp_mainpath
sudo systemctl start rkaiq_3A.service
```

<details>
<summary>Kamerawerkzeuge bei Bedarf installieren</summary>

Falls `gst-launch-1.0` fehlt, führen Sie die folgenden Befehle aus.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

Fotos und Videos sind auf Desktop- und Server-Systemen möglich. Die Vorschau erfordert einen Desktop. Beenden mit `Ctrl+C`. [Kameraanwendungen für ArmSoM](/advanced-manual/armsom-camera)

<span id="armsom-sige7s-is-compatible-with-the-following-two-imx219-cameras" className="armsom-section-anchor" />

##### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#sige7s-csi-imx219}

[Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) · [ArmSoM Camera Module 2](/armsom-camera-module2)

Die Kamera startet mit 3280×2464 @ 15 fps. Zum Wechseln beenden Sie alle Aufnahmen und führen einen der folgenden Befehle aus. Der 3A-Dienst startet dabei neu.

| IMX219 | Debian 12 / Ubuntu 22.04 | Vorschaufenster |
| --- | --- | --- |
| 3280×2464 @ 15 fps | `sudo armsom-camera-mode 3280x2464` | 820×616 |
| 1640×1232 @ 30 fps | `sudo armsom-camera-mode 1640x1232` | 820×616 |
| 1920×1080 @ 30 fps | `sudo armsom-camera-mode 1920x1080` | 960×540 |
| 640×480 @ 30 fps | `sudo armsom-camera-mode 640x480` | 640×480 |

Prüfen Sie Modus und Videogerät mit `armsom-camera-mode --camera imx219 status`. Die Beispiele verwenden den Standardmodus. Passen Sie nach dem Wechsel `width`, `height` und `framerate` an.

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
<summary>1920×1080 mit 30 fps aufnehmen (ca. 10 Sekunden)</summary>

```bash
sudo armsom-camera-mode 1920x1080
armsom-camera-mode --camera imx219 status
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219-1080p.mp4
```

</details>

Beenden Sie die Aufnahme und führen Sie `sudo armsom-camera-mode --camera imx219 reset` aus oder starten Sie das Board neu, um wieder 3280×2464 mit 15 fps zu verwenden.

<details>
<summary>Moduswechsel bei älteren Images</summary>

Falls `armsom-camera-mode` fehlt, wechseln Sie zu einem RK3588S-Image mit diesem Werkzeug. `export GST_V4L2SRC_MAX_RESOLUTION=3840x2464` erhöht lediglich die maximal zulässige Bildhöhe im aktuellen Terminal.

</details>

![IMX219 · ISP](/img/lm/armsom-sige7s-isp.jpg)

#### 3.14 MIPI DSI {#314-mipi-dsi}

ArmSoM-Sige7s MIPI DSI-Schnittstelle kompatibel mit Wareshare (kompatibel mit Raspberry Pi) 7-Zoll-Bildschirm, Kauflink:           
https://item.taobao.com/item.htm?id=646210381978

##### 1. Schließen Sie das Flexkabel wie in der Abbildung unten gezeigt an {#1-connect-the-flex-cable-as-shown-in-the-diagram-below}
- #### DSI-Anschluss {#dsi-connector}
  Verwenden Sie 15 Kanäle eines flexiblen Flachkabels (FFC), um ① den Bildschirm-FFC-Stecker und ② die SIGE7s MIPI DSI zu verbinden
- #### GPIO Stiftleisten {#gpio-pin-headers}
  Verwenden Sie ein GPIO-Stromkabel, um den Bildschirm ③ an der 5V- und GND-Schnittstelle und ④ den 5V- und GND-Pins im 40-Pin Sige7s zu verbinden, z. B. Pin 4 und Pin 6 (wenn Pin 6 hier verwendet wird, muss der Pin GND der seriellen Schnittstelle mit anderen Pins GND verbunden werden).

![sige7s-display-7-hd](/img/general-tutorial/display-7-hd-sige7s.jpg)

<div className="armsom-image-caption">sige7s-display-7-hd</div>


##### 2. Standardmäßig schaltet das System den MIPI-DSI-Bildschirm aus. Um es einzuschalten, befolgen Sie diese Schritte, um das LCD-Display-Overlay zu aktivieren {#2-by-default-the-system-turns-off-the-mipi-dsi-screen-to-turn-it-on-follow-these-steps-to-enable-the-lcd-display-overlay}
```bash
armsom@armsom:~$ sudo vi /boot/uEnv/uEnvarmsom-sige7s.txt
#Find this part and just uncomment the line below to enable the overlay:
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7s-display-800x480-7hd-overlay.dtbo
armsom@armsom:~$ sudo reboot  #Save and restart after exiting
```
Beobachten Sie nach der Aktivierung des Overlays, ob der LCD-Bildschirm angezeigt wird und auf den Desktop gelangt

#### 3.15 CPU/GPU/NPU/DDR {#315-cpugpunpuddr}

Nachfolgend finden Sie die Methoden zum Festlegen der CPU-, GPU-, NPU-DDR-, Frequenzfixierungs- und Leistungsmoduseinstellungen für ArmSoM-Sige7s

##### Feste Frequenz {#fixed-frequency}
###### CPU-Festfrequenz {#cpu-fixed-frequency}
Die ArmSoM-Sige7s CPUs bestehen aus 4 A55 + 4 A76 Prozessoren, die separat in 3 Gruppen verwaltet werden. Die Knoten sind:


<details className="armsom-long-code"><summary>Vollständigen Code/Befehle und Ausgabe erweitern (vollständiges Original)</summary>

```bash
armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy0  （Corresponding to 4 A55：CPU0-3）
affected_cpus               related_cpus                   scaling_max_freq
cpuinfo_cur_freq            scaling_available_frequencies  scaling_min_freq
cpuinfo_max_freq            scaling_available_governors    scaling_setspeed
cpuinfo_min_freq            scaling_cur_freq               stats
cpuinfo_transition_latency  scaling_driver
ondemand                    scaling_governor

armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy4  （Corresponding to 2 A76：CPU4-5）
affected_cpus               related_cpus                   scaling_max_freq
cpuinfo_cur_freq            scaling_available_frequencies  scaling_min_freq
cpuinfo_max_freq            scaling_available_governors    scaling_setspeed
cpuinfo_min_freq            scaling_cur_freq               stats
cpuinfo_transition_latency  scaling_driver
ondemand                    scaling_governor

armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy6   （Corresponding to 2 A76：CPU6-7）
affected_cpus               related_cpus                   scaling_max_freq
cpuinfo_cur_freq            scaling_available_frequencies  scaling_min_freq
cpuinfo_max_freq            scaling_available_governors    scaling_setspeed
cpuinfo_min_freq            scaling_cur_freq               stats
cpuinfo_transition_latency  scaling_driver
ondemand                    scaling_governor

armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_frequencies # Get the current CPU-supported frequency points
408000 600000 816000 1008000 1200000 1416000 1608000 1800000 2016000 2208000 2256000 
armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_governors # Get the CPU's running mode
interactive conservative ondemand userspace powersave performance schedutil 
# The default is the on-demand frequency scaling mode: ondemand (if you want to restore it, just set it to this mode)
```

</details>

**<font color='red'>Hinweis: Die folgenden Vorgänge sollten als Root-Benutzer ausgeführt werden</font>**

###### Manuelle Frequenz einstellen {#set-manual-frequency}
```bash
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq
600000   # Check current frequency
armsom@armsom:~$ echo userspace | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null  # Manual fixed-frequency mode:userspace
armsom@armsom:~$ echo 1608000 | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_setspeed > /dev/null  # Set the frequency to 1,608,000
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq    # Check if the setup was successful
1608000
```
Die anderen beiden CPU-Gruppen sind ähnlich konfiguriert; Betreiben Sie einfach den entsprechenden Knoten.

###### Feste GPU-Frequenz {#gpu-fixed-frequency}
###### GPU-Knotenpfad {#gpu-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/fb000000.gpu
available_frequencies  governor  name              target_freq
available_governors    load      polling_interval  timer
cur_freq               max_freq  power             trans_stat
device                 min_freq  subsystem         uevent
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/available_frequencies  # Get GPU-supported frequency bands
1000000000 900000000 800000000 700000000 600000000 500000000 400000000 300000000  
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/available_governors  # Get the mode in which the GPU is running
rknpu_ondemand dmc_ondemand userspace powersave performance simple_ondemand
```
Die Standardeinstellung ist der allgemeine On-Demand-Frequenzskalierungsmodus: simple_ondemand (zum Wiederherstellen stellen Sie ihn einfach auf diesen Modus ein).

###### Manuelle Frequenz einstellen {#set-manual-frequency-1}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/cur_freq # Check current frequency
300000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/fb000000.gpu/governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 600000000 | sudo tee /sys/class/devfreq/fb000000.gpu/userspace/set_freq > /dev/null  # Set the frequency to 600,000,000
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/cur_freq  # Check if it's set up successfully
600000000
```

###### NPU-Festfrequenz {#npu-fixed-frequency}
###### NPU-Knotenpfad {#npu-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/fdab0000.npu/
available_frequencies  device    max_freq  power        trans_stat
available_governors    governor  min_freq  subsystem    uevent
cur_freq               load      name      target_freq
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/available_frequencies  # Get the frequency bands supported by the NPU
300000000 400000000 500000000 600000000 700000000 800000000 900000000 1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/available_governors # Get the mode in which the NPU is running
rknpu_ondemand dmc_ondemand userspace powersave performance simple_ondemand
```
Der Standardwert ist der On-Demand-Frequenzmodus: rknpu_ondemand (zum Wiederherstellen stellen Sie ihn einfach auf diesen Modus ein).

###### Manuelle Frequenz einstellen {#set-manual-frequency-2}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/cur_freq # Check current NPU frequency
1000000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/fdab0000.npu/governor > /dev/null  # Manual Frequency Mode: userspace
armsom@armsom:~$ echo 600000000 | sudo tee /sys/class/devfreq/fdab0000.npu/userspace/set_freq > /dev/null  # Set the frequency to 600,000,000
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/cur_freq  # Check if it's set up successfully
600000000
armsom@armsom:~$ sudo cat /sys/kernel/debug/rknpu/load # Check the NPU load
NPU load:  Core0:  0%, Core1:  0%, Core2:  0%,
```

###### DDR-Festfrequenz {#ddr-fixed-frequency}
###### DDR-Knotenpfad {#ddr-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/dmc/
available_frequencies  downdifferential  min_freq   system_status  upthreshold
available_governors    governor          name       target_freq
cur_freq               load              power      trans_stat
device                 max_freq          subsystem  uevent
armsom@armsom:~$ cat /sys/class/devfreq/dmc/available_frequencies # Get DDR-supported frequency bands
528000000 1068000000 1560000000 2112000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/available_governors # Get the mode in which DDR is running
rknpu_ondemand dmc_ondemand userspace powersave performance simple_ondemand
```
Der Standardwert ist der On-Demand-Frequenzmodus: dmc_ondemand (um ihn wiederherzustellen, stellen Sie ihn einfach auf diesen Modus ein).

###### Manuelle Frequenz einstellen {#set-manual-frequency-3}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/dmc/cur_freq # Check current frequency
528000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/dmc/governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 1560000000 | sudo tee /sys/class/devfreq/dmc/userspace/set_freq > /dev/null  # Set the frequency to 1560000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/cur_freq   # Check if the setup was successful
1560000000
```

##### Leistungsmodus {#performance-mode}
```bash
armsom@armsom:~$ echo performance | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/fb000000.gpu/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/dmc/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/fdab0000.npu/governor > /dev/null
```

<span id="doc-section-6" className="armsom-section-anchor" />

## Produktzertifikat {#product-certificate}

### CE/FCC/RoHS {#ce--fcc--rohs}

## Liefererklärung {#supply-statement}

Die ArmSoM-Sige7s werden mindestens bis Januar 2034 produziert.

## Kaufen Sie Muster {#purchase-samples}
ArmSoM Onlineshop: [https://www.armsom.org/product-page/sige7s](https://www.armsom.org/product-page/sige7s)
 
ArmSoM Aliexpress Online-Shop: [https://www.aliexpress.com/item/1005013466912805.html?gatewayAdapt=4itemAdapt](https://www.aliexpress.com/item/1005013466912805.html?gatewayAdapt=4itemAdapt)

ArmSoM Taobao-Shop: [https://item.taobao.com/item.htm?id=1094853240285](https://item.taobao.com/item.htm?id=1094853240285)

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

Ohne wirksame Kühlmaßnahmen kann die Oberflächentemperatur des Hauptchips 60 Grad überschreiten. Bitte vermeiden Sie beim Umgang mit dem Gerät den direkten Kontakt mit dem SoC und den umliegenden Leistungsinduktivitäten, um Verbrennungen zu vermeiden. Stellen Sie sicher, dass die Umgebung während des Betriebs gut belüftet ist, um einen lokalen Wärmestau zu verhindern, der zu einer Überhitzung führen könnte. Stellen Sie das Gerät außerdem nicht in direktes Sonnenlicht. Wählen Sie eine für die Betriebsbedingungen geeignete Kühllösung eines Drittanbieters.

:::
