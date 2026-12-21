---
title: "ArmSoM Sige6 | Dokumentation zum Allwinner A733 Single-Board-Computer"
description: "ArmSoM-Sige6 wird vom Allwinner A733 Octa-Core-Prozessor angetrieben, der über eine Hochleistungsarchitektur mit Dual-Core-Arm-Cortex-A76 und Hexa-Core-Arm-Cortex-A55 verfügt. Es basiert auf einem 12nm-Prozess mit einer Spitzenfrequenz von 2.0GHz und integriert eine 3 TOPS NPU und eine Imagination BXM-4-64 MC1 GPU, die leistungsstarke KI- und Multimedia-Verarbeitungsfunktionen bietet."
keywords: [ArmSoM, armsom-sige6, maker kit, allwinner, A733 Product Introduction]
sidebar_label: "Sige6"
sidebar_position: 2
slug: /armsom-sige6
image: /img/sige/sige6-bananer.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';


import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-sige6" className="armsom-section-anchor" />

<ProductIntro model="sige6" title="Produkteinführung: Sige6" />

Allwinner A733 mit acht Kernen · 3 TOPS NPU · Imagination BXM-4-64 MC1 GPU

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Einführung {#introduction}

Die **ArmSoM-Sige6** wird von der angetrieben **Allwinner A733** Octa-Core-Prozessor mit einer Hochleistungsarchitektur mit einem **Dual-Core Arm Cortex-A76** und a **Hexa-Core Arm Cortex-A55** (big.LITTLE-Konfiguration). Gebaut auf einem **12nm-Prozess** mit einer Spitzenfrequenz von **2.0GHz**, es integriert a **3 TOPS NPU** und ein **Imagination BXM-4-64 MC1 GPU** um robuste KI- und Multimedia-Verarbeitungsfunktionen bereitzustellen. 

Es ist ideal für ARM-PCs, Edge Computing, Cloud-Server, künstliche Intelligenz, Cloud Computing, VR/AR, Blockchain und intelligente NVR-Anwendungen.

![ArmSoM-sige6](/img/sige/sige6-bananer.jpg)

<div className="armsom-image-caption">ArmSoM-sige6</div>


### Wichtige Spezifikationen {#key-specifications}

- **SoC**: Allwinner A733-HN3
- **CPU**: Dual-Core Cortex-A76 @ 2.0GHz + Hexa-Core Cortex-A55 @ 1.8GHz (12nm-Prozess)
- **GPU**: Vorstellung BXM-4-64 MC1; unterstützt OpenGL ES 3.2, Vulkan 1.3 und OpenCL 3.0
- **NPU**: 3 TOPS KI-Beschleunigungsmotor
- **VPU / Codec**:
  - **Hardware-Dekodierung**: H.265/VP9/AVS2 bis 4K@60fps, H.264 bis 4K@30fps
  - **Hardware-Kodierung**: H.264/H.265 bis 4K@30fps
- **RAM**: 2GB/4GB/6GB/8GB/12GB/16GB LPDDR5 (unterstützt bis zu 16GB)
- **Blitz**: 32GB/64GB/128GB eMMC, Reserve SPI Blitz (Montage abhängig von der gekauften Variante)
- **WIFI/BT**: Onboard-WLAN 6 + BT 5.4
- **Betriebsspannung**: 5V (±5% Spannungstoleranz)
- **Betriebstemperatur**: -25℃ ~ 115℃
- **Betriebssysteme**:
  - **Offizieller Support**: Debian Linux, Android 13
  - **Support von Drittanbietern**: Armbian
- **PCB**: 8-Lagen-Durchgangsloch-PCB-Design
- **Gewicht**: 47.2g
- **Abmessungen**: 89mm x 56mm x 21.6mm

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Hardware {#hardware}

### Hardware-Schnittstelle {#hardware-interface}

![ArmSoM-Sige6 front & back](/img/sige/armsom-sige6-layout.jpg)

<div className="armsom-image-caption">ArmSoM-Sige6 vorne &amp; hinten</div>


### Hardware-Spezifikation {#hardware-spec}
<details>
<summary>
Sige6 Hardware-Spezifikationen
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
<th>SoC</th>
<th><li>Allwinner A733</li></th>
</tr>
<tr>
<th>CPU</th>
<th><li>Dual-Core Cortex-A76 @ 2.0GHz + Hexa-Core Cortex-A55 @ 1.8GHz; 12nm-Prozess</li></th>
</tr>
<tr>
<th>GPU</th>
<th><li>Vorstellung BXM-4-64 MC1; Unterstützt OpenGL ES 3.2, Vulkan 1.3, OpenCL 3.0</li></th>
</tr>
<tr>
<th>NPU</th>
<th><li> 3 TOPS KI-Beschleunigungs-Engine</li></th>
</tr>
<tr>
<th>VPU/Codec</th>
<th><li>Hardware-Dekodierung: H.265/VP9/AVS2 4K@60fps, H.264 4K@30fps</li><li>Hardware-Kodierung: H.264/H.265 4K@30fps</li></th>
</tr>
<tr >
<th>RAM</th>
<th><li>2GB/4GB/6GB/8GB/12GB/16GB LPDDR5 (Bis zu 16GB konfigurierbar)</li></th>
</tr>
<tr >
<th>Blitz</th>
<th><li>32GB/64GB/128GB eMMC</li>SPI Flash: 64Mb, 128Mb, 256Mb (Optional)<li>Unterstützt die MicroSD-Kartenerweiterung</li><li>M.2 M-KEY-Sockel: PCIe 3.0 NVMe SSD</li></th>
</tr>
<tr>
<th>PCIe</th> 
<th><li>1x M.2 Key M Slot (PCIe 3.0 2-Lanes), unterstützt SSD-Erweiterung: Typen 2280/2260/2242/2230</li></th>
</tr>
<tr>
<th>Vernetzung</th>
<th><li>1x Gigabit-Ethernet-Port (unterstützt PoE; erfordert externen PoE-HAT)</li><li>Wi-Fi 6, BT 5, externer Antennenanschluss</li></th>
</tr>
<tr>
<th>Videoausgabe</th>
<th><li>1x HDMI 2.0 OUT, unterstützt 4K@60fps</li><li>1x 4-Lane MIPI DSI</li></th>
</tr>
<tr>
<th>Videoeingang</th>
<th><li>1x 4-Lane und 1×2-Lane MIPI CSI, bis zu 2.0Gbps pro Lane</li></th>
</tr>
<tr>
<th>Audio</th>
<th><li>1x HP-OUT Audioausgang</li><li>1x Audio-Buchse</li></th>
</tr>
<tr>
<th>USB Ports</th>
<th><li>1x USB 3.1, bis zu 5Gbps Datenrate</li><li>1x USB Typ-C (OTG / Power)</li><li>1x USB 2.0, unterstützt die Modi High-Speed (480Mbps), Full-Speed (12Mbps) und Low-Speed (1.5Mbps).</li></th>
</tr>
<tr>
<th>40-PIN-Header</th>
<th><li>Unterstützt GPIO / UART / SPI / I2C / PWM / 5V Power / 3.3V Power</li></th>
</tr>
<tr>
<th>Andere</th>
<th><li>1x 3-poliger serieller Debug-Port</li><li>1x 5V Lüfterkopf</li><li>1x Batterieeingangsanschluss (zur Stromversorgung des RTC-Chips mit geringem Stromverbrauch, LK8563S)</li><li>2x LEDs: Die grüne LED blinkt, wenn das System normal funktioniert; Die rote LED ist vom Benutzer steuerbar</li></th>
</tr>
<tr>
<th>Stromversorgung</th>
<th><li>Unterstützt 5V Stromeingang über USB Typ-C</li><li>Unterstützt PoE-Stromversorgung (erfordert einen externen PoE-HAT)</li><li>Unterstützt 5V-Stromeingang über GPIO-Pins (40-Pin-Header: Pin 2 und 4)</li></th>
</tr>
<tr>
<th>Knöpfe</th>
<th><li>1x PWRON-Taste (unterstützt das Aufwachen aus dem Ruhezustand)</li><li>1x Reset-Taste (unterstützt Systemneustart)</li><li>1x Boot-Taste (unterstützt den Aufruf des Boot-/Flash-Modus)</li></th>
</tr>
<tr>
<th>System</th>
<th><li>Offizieller Allwinner-Support: Android 12.0, Debian 11, Buildroot</li><li>Unterstützung von Drittanbietern: Armbian, Ubuntu 20.04, Ubuntu 22.04, Kylin OS</li></th>
</tr>
<tr>
<th>Abmessungen</th>
<th><li>89mm x 56mm x 21.6mm</li></th>
</tr>
<tr>
<th>Betriebstemperatur</th>
<th><li>-25°C ~ 115°C</li></th>
</tr>
</tbody>
</table>
</details>

<details>
   <summary>
    Vergleichstabelle gängiger Single Board Computer (SBCs) basierend auf dem A733 SoC
    </summary>

| Kategorie | ArmSoM-Sige6 | Orange Pi 4 Pro | Radxa Cubie A7A |
| :--- | :--- | :--- | :--- |
| **SoC** | Allwinner A733 | Allwinner A733 | Allwinner A733 |
| **CPU-Architektur** | Dual-Core Cortex-A76@2.0GHz + Hexa-Kern Cortex-A55@1.8GHz | Dual-Core Cortex-A76@2.0GHz + Hexa-Kern Cortex-A55@1.8GHz | Dual-Core Cortex-A76@2.0GHz + Hexa-Kern Cortex-A55@1.8GHz |
| **GPU / NPU** | BXM-4-64 / 3 TOPS | BXM-4-64 / 3 TOPS | BXM-4-64 / 3 TOPS |
| **RAM (LPDDR5)** | 2GB/4GB/6GB/8GB/12GB/16GB (Bis zu 16GB) | Bis zu 16GB unterstützt | 2GB / 4GB / 6GB / 8GB / 12GB / 16GB |
| **Lagerung (eMMC)** | 16GB/32GB/64GB/128GB optional | 16GB/32GB/64GB/128GB optional | 16GB/32GB/64GB/128GB optional |
| **Onboard-Flash (SPI)** | 64Mb, 128Mb, 256Mb optional | 128Mb (Standard) / 256Mb optional | 8MB SPI NOR Blitz |
| **Hochgeschwindigkeits-M.2** | **1x M.2 Taste M (PCIe 3.0 2-Spuren)** | **1x M.2 Taste M (PCIe 3.0 2-Spuren)** | 1x M.2 Taste M (PCIe 3.0 1-Lane) |
| **Ethernet** | 1x Gigabit (PoE unterstützt über externes HAT) | 1x Gigabit (PoE unterstützt über externes HAT) | 1x Gigabit (PoE unterstützt über externes HAT) |
| **Kabellos** | Wi-Fi 6, BT 5.0 (Externe Antenne) | Wi-Fi 6 + BT 5.4 (Externe Antenne) | Wi-Fi 6, BT 5.4 (Externe Antenne) |
| **Videoausgabe** | HDMI 2.0 (4K@60fps) | HDMI 2.0 (4K@60fps) | HDMI 2.0 (4K@60fps) |
| **MIPI DSI** | 1x 4-Lane MIPI DSI | 1x 4-Lane MIPI DSI | 1x 4-Lane MIPI DSI |
| **Kamera (CSI)** | **1x 2-Lane + 1x 4-Lane MIPI CSI** | **1x 2-Lane + 1x 4-Lane MIPI CSI** | 1x 4-Lane oder 2x 2-Lane MIPI CSI |
| **USB Schnittstellen** | 1x USB 3.1, 1x USB 2.0, 1x Typ-C OTG | 1x USB 3.0, 3x USB 2.0 | 1x USB 3.1, 3x USB 2.0, 1x Typ-C OTG |
| **Audio** | Audio-Buchse + HP-OUT | Audio-Buchse | Audio-Buchse (Stereo) |
| **Erweiterung** | 40-Pin-Standard-Header | 40-Pin-Standard-Header | 40-Pin-Standard-Header |
| **Leistungsaufnahme** | USB Typ-C 5V / PoE / GPIO 5V | USB Typ-C 5V / PoE / GPIO 5V | USB Typ-C 5V / PoE / GPIO 5V |
| **Abmessungen** | 89mm * 56mm | 89mm * 56mm | 89mm * 56mm |
| **Betriebssystemunterstützung** | Debian, Android 13 | Ubuntu, Debian, Android 13 | Debian, Android 13 |
</details>

### Allwinner a733 Diagramm {#allwinner-a733-diagram}
<details>
    <summary>
      Allwinner a733 Diagramm
    </summary>
        <img
  src="/img/sige/a733-block-diagram.png"
  alt="a733 block diagram"
  className="session-details-live-video"/>
</details>

### Hardware-Pin-Definitionen {#hardware-pin-definitions}

<details id="board-40pin">
    <summary>
        40-PIN-Header
    </summary>
   


![ArmSoM SIGE6 40Pin](/img/board-pinouts/sige6-40pin.svg)

[Öffnen Sie die Pinbelegung in voller Größe](/img/board-pinouts/sige6-40pin.svg)

Geprüft anhand des V1.0-Schaltplans. Die Zahlen im Diagramm sind physische Pins. NC bedeutet nicht verbunden; DNP bedeutet nicht besiedelt. Alternative Funktionen erfordern eine passende Systemkonfiguration; Legacy-GPIO-Nummern sind keine Linux GPIOchip-Zeilenoffsets.

<div className='gpio_style'>

| GPIO Nummer (alt) | Funktion | Physischer Pin | Physischer Pin | Funktion | GPIO Nummer (alt) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| — | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V | — |
| — | PJ25 / PWM1-7 / UART4-RX / TWI4-SDA / SPI3-MOSI | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V | — |
| — | PJ24 / PWM1-6 / UART4-TX / TWI4-SCK / SPI3-CLK | <div className='green'>5</div> | <div className='black'>6</div> | GND | — |
| — | PL4 / S-TWI2-SCK / S-PWM0-2 | <div className='green'>7</div> | <div className='green'>8</div> | PL2 / S-UART1-TX / S-UART0-TX / S-TWI1-SDA / S-PWM0-0 | — |
| — | GND | <div className='black'>9</div> | <div className='green'>10</div> | PL3 / S-UART1-RX / S-UART0-RX / S-TWI1-SCK / S-IR-RX / S-PWM0-1 | — |
| — | PL5 / S-TWI2-SDA / S-SPI0-CLK / S-PWM0-3 | <div className='green'>11</div> | <div className='green'>12</div> | PK0 / UART6-DCD / I2S4-BCLK | — |
| — | PL6 / S-UART0-TX / S-SPI0-MOSI / S-IR-RX / S-PWM0-4 | <div className='green'>13</div> | <div className='black'>14</div> | GND | — |
| — | PL7 / S-UART0-RX / S-SPI0-MISO / S-PWM0-5 | <div className='green'>15</div> | <div className='green'>16</div> | PB0 / UART2-TX / UART0-TX / SPI2-CS0 | — |
| — | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | PB1 / UART2-RX / UART0-RX / SPI2-CLK | — |
| — | PD12 / SPI1-MOSI | <div className='green'>19</div> | <div className='black'>20</div> | GND | — |
| — | PD13 / SPI1-MISO | <div className='green'>21</div> | <div className='green'>22</div> | PK6 / TWI2-SCK / UART4-TX / UART2-RTS / SPI3-MOSI | — |
| — | PD11 / SPI1-CLK | <div className='green'>23</div> | <div className='green'>24</div> | PD10 / SPI1-CS0 / PWM1-0 | — |
| — | GND | <div className='black'>25</div> | <div className='green'>26</div> | PD15 / SPI1-CS1 / UART3-CTS | — |
| — | PJ27 / PWM1-9 / UART4-CTS / UART2-RX / TWI5-SDA | <div className='green'>27</div> | <div className='green'>28</div> | PJ26 / PWM1-8 / UART4-RTS / UART2-TX / TWI5-SCK / SPI3-MISO | — |
| — | PL10 / S-UART0-TX / S-TWI2-SCK / S-UART1-TX / S-PWM0-8 | <div className='green'>29</div> | <div className='black'>30</div> | GND | — |
| — | PK1 / UART6-DSR / I2S4-MCLK / TWI1-SCK | <div className='green'>31</div> | <div className='green'>32</div> | PL9 / S-TWI1-SDA / S-UART1-RX / S-TWI0-SDA / S-TWI2-SDA / S-PWM0-7 | — |
| — | PL8 / S-TWI1-SCK / S-UART1-TX / S-TWI0-SCK / S-TWI2-SCK / S-PWM0-6 | <div className='green'>33</div> | <div className='black'>34</div> | GND | — |
| — | PK2 / UART6-DTR / I2S4-LRCK / HDMI-SDA / TWI5-SDA | <div className='green'>35</div> | <div className='green'>36</div> | PD14 / LCD0-D20 / SPI1-HOLD / UART3-RTS | — |
| — | PK5 / PWM1-8 / PWM1-9 / SPI3-CLK | <div className='green'>37</div> | <div className='green'>38</div> | PK4 / I2S4-DOUT0 / I2S4-DIN1 | — |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | PK3 / UART6-RI / I2S4-DIN0 / I2S4-DOUT1 / TWI5-SCK | — |

</div>
</details>

Die Richtungen beziehen sich auf die Platine/SoC: I = Eingang, O = Ausgang, P = Leistung. CSI-Daten/Takt kommen in die Karte; MCLK, PDN und RST werden von der Platine gesteuert.

<details>
    <summary>
      MIPI CSI0
    </summary>
0.5mm FPC-Stecker (J12)

| Pin | Signal | Typ | Beschreibung |
| :---: | :--- | :---: | :--- |
| **1** | GND | P | Boden |
| **3** | MCSIC-D0N | I | MIPI Datenspur 0 (negativ) |
| **5** | MCSIC-D0P | I | MIPI Datenspur 0 (positiv) |
| **7** | GND | P | Boden |
| **9** | MCSIC-D1N | I | MIPI Datenspur 1 (negativ) |
| **11** | MCSIC-D1P | I | MIPI Datenspur 1 (positiv) |
| **13** | GND | P | Boden |
| **15** | MCSIC-CKN | I | MIPI Taktspur (negativ) |
| **17** | MCSIC-CKP | I | MIPI Taktspur (positiv) |
| **19** | GND | P | Boden |
| **21** | MCSI-PDN-R2 | O | Kamera-Abschalt-/Reset-Steuerung (Power Down) |
| **23** | MCSI-MCLK-2 | O | Hauptuhr der Kamera (Master Clock) |
| **25** | TWI4-SCK | I/O | I2C Konfigurationsuhr (SCL) |
| **27** | TWI4-SDA | I/O | I2C Konfigurationsdaten (SDA) |
| **29** | VCC33-LCD | P | 3.3V Kameraversorgung |
</details>

<details>
    <summary>
      MIPI CSI1
    </summary>
0.5mm FPC-Stecker (J13)

| Pin | Signal | Typ | Beschreibung |
| :---: | :--- | :---: | :--- |
| **1** | GND | P | Boden |
| **2** | MCSIB-D3N | I | MIPI Datenspur 3 (negativ) |
| **3** | MCSIB-D3P | I | MIPI Datenspur 3 (positiv) |
| **4** | GND | P | Boden |
| **5** | MCSIB-D2N | I | MIPI Datenspur 2 (negativ) |
| **6** | MCSIB-D2P | I | MIPI Datenspur 2 (positiv) |
| **7** | GND | P | Boden |
| **8** | NC | - | Nicht verbunden (Keine Verbindung) |
| **9** | NC | - | Nicht verbunden (Keine Verbindung) |
| **10** | GND | P | Boden |
| **11** | MCSIB-D1N | I | MIPI Datenspur 1 (negativ) |
| **12** | MCSIB-D1P | I | MIPI Datenspur 1 (positiv) |
| **13** | GND | P | Boden |
| **14** | MCSIB-D0N | I | MIPI Datenspur 0 (negativ) |
| **15** | MCSIB-D0P | I | MIPI Datenspur 0 (positiv) |
| **16** | GND | P | Boden |
| **17** | MCSIB-CKN | I | MIPI Taktspur (negativ) |
| **18** | MCSIB-CKP | I | MIPI Taktspur (positiv) |
| **19** | GND | P | Boden |
| **20** | MCSI-MCLK | O | Kamera-Hauptuhr (Serie 22Ω R147) |
| **21** | NC | - | Nicht verbunden (Keine Verbindung) |
| **22** | NC | - | Nicht verbunden (Keine Verbindung) |
| **23** | MCSI-PDN-R | O | Steuerung zum Herunterfahren der Kamera (Power Down) |
| **24** | TWI3-SCK | I/O | I2C Konfigurationsuhr (Serie 22Ω R151) |
| **25** | TWI3-SDA | I/O | I2C Konfigurationsdaten (Serie 22Ω R148) |
| **26** | NC | - | Nicht verbunden (Keine Verbindung) |
| **27** | MCSI-RST-R | O | Zurücksetzen der Kamera-Hardware (Reset) |
| **28** | NC | - | Nicht verbunden (Keine Verbindung) |
| **29** | NC | - | Nicht verbunden (Keine Verbindung) |
| **30** | GND | P | Boden |
| **31** | PS (Leistung) | P | Kameraversorgung (mit Filterkondensatoren) |
| **32** | GND | P | Boden |
| **33** | GND | P | Boden |

</details>

<details>
    <summary>
      MIPI DSI
    </summary>
0.5mm FPC-Stecker (J15)

| Pin | Signal | Typ | Beschreibung |
| :---: | :--- | :---: | :--- |
| **1** | GND | P | Boden |
| **2** | MIPI-DSI0-DN0 | O | DSI-Datenspur 0 (negativ) |
| **3** | MIPI-DSI0-DP0 | O | DSI-Datenspur 0 (positiv) |
| **4** | GND | P | Boden |
| **5** | MIPI-DSI0-DN1 | O | DSI-Datenspur 1 (negativ) |
| **6** | MIPI-DSI0-DP1 | O | DSI-Datenspur 1 (positiv) |
| **7** | GND | P | Boden |
| **8** | MIPI-DSI0-CKN | O | DSI-Taktspur (negativ) |
| **9** | MIPI-DSI0-CKP | O | DSI-Taktspur (positiv) |
| **10** | GND | P | Boden |
| **11** | MIPI-DSI0-DN2 | O | DSI-Datenspur 2 (negativ) |
| **12** | MIPI-DSI0-DP2 | O | DSI-Datenspur 2 (positiv) |
| **13** | GND | P | Boden |
| **14** | MIPI-DSI0-DN3 | O | DSI-Datenspur 3 (negativ) |
| **15** | MIPI-DSI0-DP3 | O | DSI-Datenspur 3 (positiv) |
| **16** | GND | P | Boden |
| **17** | LCD-PWM | O | Helligkeitssteuerung der Display-Hintergrundbeleuchtung (PWM) |
| **18** | BL-PWR-EN | O | Stromversorgung der Hintergrundbeleuchtung aktivieren |
| **19** | LCD-3V3 | P | 3.3V Logikversorgung (maximal 300mA) |
| **20** | LCD-RST | O | Hardware-Reset anzeigen |
| **21** | GPADC5 | I | Analoger Signaleingang (Serie 22Ω R270) |
| **22** | LCD-PWR-EN | O | Anzeige der Stromversorgung aktivieren |
| **23** | TWI2-SCK | I/O | I2C Uhr (Touch- oder Panel-Konfiguration) |
| **24** | TWI2-SDA | I/O | I2C Daten (Touch- oder Panel-Konfiguration) |
| **25** | TP-INT | I | Berühren Sie „Unterbrechen“. |
| **26** | TP-RST | O | Berühren Sie Hardware-Reset |
| **27** | GND | P | Boden |
| **28** | LCD-5V | P | 5V Versorgung (Hintergrundbeleuchtung oder Displaytreiber) |
| **29** | LCD-5V | P | 5V Versorgung (Hintergrundbeleuchtung oder Displaytreiber) |
| **30** | GND | P | Boden |

</details>

<details>
    <summary>
        Debuggen
    </summary>
2.54-Anschluss (J17)

|Pin |Aufgabe |   Beschreibung |
 :--------: | :---------: | :--------: |
|1    | GND  | GND          |
|2    | CPUX-RX | UART erhalten |
|3    | CPUX-TX | UART senden |
</details>

<details>
    <summary>
        FAN
    </summary>
0.8mm-Anschluss (J19)

|Pin |Aufgabe |   Beschreibung |
 :--------: | :---------: | :--------: |
|1    | VCC_5V0 | 5V Leistungsabgabe |
|2 | FAN geschaltete Rückkehr | PWM-geschalteter Low-Side-Return; Schließen Sie hier das Minuskabel des Lüfters an, keinen Logikausgang PWM |
</details>

<details>
    <summary>
        HPOUT
    </summary>

0.8mm-Anschluss (J10)

|Pin        | Aufgabe  | Beschreibung|
 :--------: | :---------: | :--------: |
|1          | SPKR1+         | Lautsprecherausgang (positiv)     |
|2          | SPKR1-         | Lautsprecherausgang (negativ)      |
</details>

<details>
    <summary>
        VRTC
    </summary>
[0.8mm Anschluss](https://item.taobao.com/item.htm?id=742624228081)(J16)

|Pin        | Aufgabe  | Beschreibung|
 :--------: | :---------: | :--------: |
|1          | +         | Positiv  |
|2          | -         | Negativ  |
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Ressourcen {#resources}

### Quellcode {#source-code}
<div class="cards">
<a href="https://cnb.cool/armsom-2025/T527_AIOT_V1.4.8" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Allwinner-sdk </h2>
            <p>Aufbau eines Linux-Systems</p>
        </div>
    </div>
</a>
</div>

#### So erhalten Sie das SDK: {#how-to-obtain-the-sdk}
```bash
armsom@armsom:~$ git clone https://cnb.cool/armsom-2025/T527_AIOT_V1.4.8
armsom@armsom:~$ cd ~/T527_AIOT_V1.4.8
```
#### SDK-Konstruktionsmethode: {#sdk-construction-method}
1. Bevor Sie das SDK kompilieren, müssen Sie die relevanten Informationen wie folgt konfigurieren

<details className="armsom-long-code"><summary>Vollständigen Code/Befehle und Ausgabe erweitern (vollständiges Original)</summary>

```bash
armsom@armsom:~$ ./build.sh config
========ACTION List: mk_config ;========
options :
All available platform: //Choose a Linux system
   0. android
   1. linux
Choice [linux]: 1
All available linux_dev: //Choose the OS you need
   0. bsp
   1. dragonboard
   2. buildroot
   3. debian
   4. yocto
Choice [debian]: 3
All available kern_name: //Select the kernel version, currently only 5.15 is supported
   0. linux-5.10
   1. linux-5.15
   2. linux-6.6
Choice [linux-5.15]: 1
All available ic: //Choose the chip platform you need
   0. a523
   1. a527
   2. a733
   3. t527
   4. t736
Choice [a733]: 2
All available board: //Choose the board card plan you need
   0. QA
   1. armsom_sige6
   2. cubie_a7a
   3. cubie_a7z
   4. evb1
   5. fpga
   6. perf1
   7. pro2
   8. pro3
Choice [armsom_sige6]: 1
All available flash: //Choose the storage media you need
   0. default
   1. nor
Choice [default]: 0
All available rootfs files: //Choose the system version you need
   0. linaro-bullseye-gnome-arm64.tar.gz
   1. linaro-bullseye-xfce-arm64.tar.gz
   2. linaro-bullseye-xfce-ros2-humble-arm64.tar.gz
Choice [linaro-bullseye-gnome-arm64.tar.gz]: 0
Setup BSP files
```

</details>

2. Nachdem Sie die relevanten Informationen konfiguriert haben, beginnen Sie mit der Kompilierung des SDK
```bash
armsom@armsom:~$ ./build.sh
```
3. Packen Sie das Image nach dem Kompilieren des SDK
```bash
armsom@armsom:~$ ./build.sh pack
```
Pfad zur Firmware-Generierung: ~/T527_AIOT_V1.4.8/out/a733_linux_armsom_sige6_uart0.img
#### So kompilieren Sie eine bestimmte Partition selbst {#how-to-compile-a-specific-partition-on-its-own}
1.U-Boot kompilieren
```bash
armsom@armsom:~$ ./build.sh bootloader
```
2.Kernel kompilieren
```bash
armsom@armsom:~$ ./build.sh kernel
```
3.Kompilieren Debian
```bash
armsom@armsom:~$ ./build.sh debian_rootfs
```
4.Kompilieren Buildroot
```bash
armsom@armsom:~$ ./build.sh buildroot_rootfs
```
### Link zum Cloud-Laufwerk {#cloud-drive-link}

`Google Drive links in general`, einschließlich Softwarematerialien und Hardwarematerialien
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Google Drive-Link</span>
</a>

<span id="flash-images" className="armsom-section-anchor" />

### Offizielle Systemabbilder {#official-mirror}

Das ArmSoM-Team verwendet Debian Bullseye als offizielles Betriebssystem.[So flashen Sie ein Bild](./armsom-sige6#2-programming-method-selection)📤

Die folgenden Systeme wurden von ArmSoM-Beamten getestet und verifiziert:

| Logo | Beschreibung | Herunterladen |
|:--------: | :---------: | :--------:  | 
| ![Debian 11](/img/sige/debian11-1.png) | **Debian 11 für Sige6:** <br/>Debian 11 (Bullseye) System-Images. Öffnen Sie den entsprechenden Produktordner im freigegebenen Laufwerk. Verfügbare Versionen und Desktop-Varianten werden dort aufgelistet. | [Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Drittsystem   {#third-party-system}

| Logo  | Beschreibung  | Herunterladen|
|:--------: | :---------: | :--------:  | 
| ![Armbian](/img/armbian-logo.png) | **Armbian für Sige6:** <br/>Armbian ist ein Computing-Build-Framework, das es Benutzern ermöglicht, gebrauchsfertige Images mit funktionierenden Kerneln in variablen User-Space-Konfigurationen für verschiedene Einplatinencomputer zu erstellen. Es stellt verschiedene vorgefertigte Bilder für unterstützte Boards bereit, die normalerweise auf Debian oder Ubuntu basieren. | [Armbian Bilder](https://armbian.com/boards/armsom-sige6) |


### Hardware-Ressourcen  {#hardware-resources}
Holen Sie sich die Sige6 Schaltpläne, DXF und andere Hardwaredateien. `Cloud drive path: ArmSoM-Sige6 → hardware Files`

### Entwicklungstools {#development-tools}
Holen Sie sich Tools für ADB-Debugging, Flashen, serielle Anschlüsse und SD-Kartenerstellung. `Cloud drive path: ArmSoM-Sige6 → software → Development tools`

![armsom-sige6-Developtools](/img/general-tutorial/armsom-sige6-Devtools.png)

<div className="armsom-image-caption">armsom-sige6-Developtools</div>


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
| eMMC beschreiben | Computer und USB-C-Datenkabel für den kombinierten USB-C-OTG- und Stromanschluss. |
| Von microSD starten | Computer, Kartenleser und microSD-Karte (TF) ab 8 GB, mindestens Class 10. |
| Lokaler Desktop | HDMI-Monitor und -Kabel, USB-Tastatur und Maus. |
| Fernzugriff per SSH | Richten Sie bei der Ersteinrichtung Hostnamen, Benutzerkonto und Netzwerk ein und aktivieren Sie SSH. Für eine kabelgebundene Verbindung benötigen Sie ein Ethernetkabel. |

**Von ArmSoM getestete SanDisk-Karten**

8 GB Class 10, 32 GB für die Entwicklung, 32 GB für Dashcams und Überwachungskameras im Dauerbetrieb sowie 128 GB Class 10 microSDXC (48 MB/s).

**Optionales Zubehör**

- Als MIPI-Kamera oder -Display eignen sich [Camera Module 1](./armsom-camera-module1) und [Display 10 HD](./armsom-display-10-hd).
- Audiokabel, RTC-Batterie und Lüfter bei Bedarf an die passenden senkrechten 0,8-mm-Anschlüsse anschließen.

#### Stromversorgung {#power-supply}

Die folgende Tabelle zeigt die Leistungsspezifikationen, die zur Stromversorgung des ArmSoM-Sige6 erforderlich sind. Sie können jedes hochwertige Netzteil verwenden, das den richtigen Strommodus bietet.

| Modell | Empfohlene Stromversorgung (Spannung/Strom)  | Stromversorgungsmodus
| ---- | :---: | --- |
| Sige6 | 5V/3A |  USB Typ-C |

Stecken Sie den Strom in den mit „PWR IN“ gekennzeichneten Anschluss und achten Sie darauf, den richtigen Anschluss zu verwenden!

#### Zum Anmelden ist ein Konto erforderlich {#account-needed-to-log-in}
| Benutzername | Passwort
| :----: | :----: |
| root | root | 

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

<a href="./sige-active-cooling-kit#sige6" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/heatsinks/sige6-front-optimized.webp')} alt="ArmSoM Aktiver Kühlsatz · Sige6" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>ArmSoM Aktiver Kühlsatz</h2>
        <p>Kühlkörper und Lüfter für Sige6.</p>
    </div>
</div>
</a>
</div>

### 2. Flash-Optionen {#2-programming-method-selection}

<FlashOptions model="sige6" />

<span id="flash-tools" className="armsom-section-anchor" />

#### 2.1 Flash-Tools {#21-flashing-tools}
| Werkzeuge | Betriebssystem  | Beschreibung
| :----: | :---: | --- |
| PhoenixSuit | Fenster |  Partitions-Upgrade und vollständiges Firmware-Upgrade-Tool |
| PhoenixCard | Fenster |  SD-Karten-Firmware-Tool |
| PhoenixUSBpro | Fenster |  Upgrade-Tool für die Massenproduktion, unterstützt USB Eins-zu-Acht-Programmierung |

#### 2.2 Brennmethode {#22-burning-method}
Es gibt zwei Möglichkeiten zum Flashen: Verwenden eines USB-Kabels zum Flashen auf eMMC oder Verwenden eines Kartenlesers zum Flashen auf microSD. Sie können eines davon auswählen.
<span id="flash-emmc" className="armsom-section-anchor" />

#### 2.2.1 eMMC über USB flashen {#221-burning-to-emmc-via-usb-cable}
Das Flashen eines Images auf eMMC erfordert die Verwendung des PhoenixSuit-Flash-Tools und des USB-Treibers (InstallUSBDrv.bat).
1. Installieren Sie zunächst den USB-Treiber, indem Sie darauf doppelklicken und InstallUSBDrv.bat ausführen.
![armsom-sige6-USBDRV](/img/general-tutorial/armsom-sige6-USBDRV.png)

<div className="armsom-image-caption">armsom-sige6-USBDRV</div>


2. Nach der Installation des USB-Treibers können Sie den Geräte-Manager in Windows öffnen und das USB-Gerät (VID_1f3a_PID_efe8) aufgelistet sehen.
![armsom-sige6-DevManager](/img/general-tutorial/armsom-sige6-DevManager.png)

<div className="armsom-image-caption">armsom-sige6-DevManager</div>


3. Öffnen Sie als Nächstes das Flash-Tool (führen Sie PhoenixSuit.exe aus).
![armsom-sige6-Flashingtool](/img/general-tutorial/armsom-sige6-Flashingtool.png)

<div className="armsom-image-caption">armsom-sige6-Flashingtool</div>


4. Klicken Sie auf „One-Click Flash“, dann auf „Durchsuchen“ und wählen Sie den Firmware-Pfad aus, den Sie flashen möchten
![armsom-sige6-ChooseImage](/img/general-tutorial/armsom-sige6-ChooseImage.png)

<div className="armsom-image-caption">armsom-sige6-ChooseImage</div>


5. Halten Sie die Wiederherstellungstaste auf der Entwicklungsplatine gedrückt und schalten Sie dann die Platine ein, bis PhoenixSuit mit der Meldung „Dadurch werden alle Daten auf dem Flash gelöscht“ angezeigt wird. Möchten Sie eine vollständige Löschung und Aktualisierung starten? Klicken Sie dann einfach auf „Ja“ und warten Sie, bis das Brennen der Firmware abgeschlossen ist.
![armsom-sige6-Flashing](/img/general-tutorial/armsom-sige6-Flashing.png)

<div className="armsom-image-caption">armsom-sige6-Flashing</div>


<span id="flash-sd" className="armsom-section-anchor" />

#### 2.2.2 Systemabbild mit einem Kartenleser auf microSD schreiben {#222-program-the-card-reader-to-mirosd}
1. Öffnen Sie das bootfähige SD-Karten-Erstellungstool und doppelklicken Sie auf PhoenixCard.exe, um es auszuführen.
![armsom-sige6-SDFlashing](/img/general-tutorial/armsom-sige6-SDFlashing.png)

<div className="armsom-image-caption">armsom-sige6-SDFlashing</div>

2. Klicken Sie auf die Firmware und wählen Sie den Firmware-Pfad aus, den Sie flashen möchten. Aktivieren Sie „Massenproduktionskarte“ und klicken Sie dann einfach auf „Karte brennen“.
![armsom-sige6-FlashSD](/img/general-tutorial/armsom-sige6-FlashSD.png)

<div className="armsom-image-caption">armsom-sige6-FlashSD</div>

3. Stecken Sie die vorbereitete SD-Karte in den TF-Kartensteckplatz des Entwicklungsboards und schalten Sie das Board ein, um von der SD-Karte zu booten.

## Schnittstellen- und Leistungstests {#interface-performance-tests}

### 3. Schnittstellennutzung {#3-interface-usage}

Wenn Sie das Produkt ArmSoM-Sige6 zum ersten Mal verwenden, machen Sie sich bitte zunächst mit den Hardwareschnittstellen des Produkts vertraut, damit Sie den folgenden Inhalt besser verstehen können.

| Hardware-Schnittstellen  | [Sige6](./armsom-sige6#hardware-interface) |
| --------------- | ----- | 

#### 3.1 Debuggen der seriellen Schnittstelle {#31-debugging-the-serial-port}

Schließen Sie den USB-TTL-Adapter an die dreipolige Stiftleiste mit der Aufschrift Debug (J17) auf dem Sige6 an. Verbinden Sie TX und RX über Kreuz und GND mit GND.

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![Debug-UART J17 des Sige6. Pin 1 (GND) an GND, Pin 2 (RX) an TX und Pin 3 (TX) an RX anschließen.](/img/sige/sige6-debug-uart.svg)

<figcaption>Wenn die USB-Anschlüsse unten liegen, ist J17 von links nach rechts mit GND, RX und TX belegt.</figcaption>
</figure>

:::tip

Parameter der seriellen Kommunikation
 - Portrate: 115200
 - Datenbits: 8
 - Stoppposition: 1
 - Prüfsummenbits: Keine
 - Flusskontrolle: Keine

:::

#### 3.2 Ethernet-Port {#32-ethernet-port}

1. Stecken Sie zunächst ein Ende des Netzwerkkabels in den Ethernet-Port ArmSoM-Sige6, verbinden Sie das andere Ende mit dem Router und stellen Sie sicher, dass das Internet frei ist
2. Nach dem Systemstart weist es der Ethernet-Karte automatisch über DHCP eine IP-Adresse zu, ohne dass eine zusätzliche Konfiguration erforderlich ist
3. Der Befehl zum Anzeigen von IP-Adressen im System ArmSoM-Sige6 Linux lautet wie folgt, wobei eth0 der Name des Ethernet-Kartengeräts ist

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host
       valid_lft forever preferred_lft forever
2: sit0@NONE: <NOARP> mtu 1480 qdisc noop state DOWN group default qlen 1000
    link/sit 0.0.0.0 brd 0.0.0.0
3: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether 60:f1:6b:3a:2b:fc brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.181/24 brd 192.168.1.255 scope global dynamic noprefixroute eth0
       valid_lft 43198sec preferred_lft 43198sec
    inet6 fd85:d322:c276:0:a827:46f6:9747:d4b1/64 scope global noprefixroute
       valid_lft forever preferred_lft forever
    inet6 fe80::7a4f:2a6b:3dcd:6d6a/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
4: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether 66:03:a5:e0:d5:da brd ff:ff:ff:ff:ff:ff permaddr f0:bf:bc:f6:3a:8e
```
Es gibt drei Möglichkeiten, die IP-Adresse nach dem Start von ArmSoM-Sige6 zu überprüfen:

- Stellen Sie eine Verbindung zum HDMI-Monitor her, melden Sie sich dann beim System an und geben Sie über das Terminal den Befehl ip a ein, um die IP-Adresse zu überprüfen
- Verbinden mit [die serielle Debug-Schnittstelle](#31-debugging-the-serial-port) Terminal und geben Sie den Befehl ip a ein, um die IP-Adresse zu überprüfen
- Wenn es keinen seriellen Debug-Port und keine HDMI-Anzeige gibt, können Sie die IP-Adresse des ArmSoM-Sige6-Ports auch über die Verwaltungsschnittstelle des Routers überprüfen. Diese Methode führt jedoch häufig dazu, dass Benutzer die IP-Adresse ArmSoM-Sige6 nicht richtig sehen. Wenn Sie es nicht sehen können, lautet die Debugging-Methode wie folgt:
    - Überprüfen Sie zunächst, ob das Linux-System normal gestartet ist. Wenn das grüne Licht ArmSoM-SigeX weiterhin leuchtet, startet es normalerweise normal. Wenn nur das rote Licht leuchtet, bedeutet dies, dass das System nicht ordnungsgemäß gestartet ist.
    - Überprüfen Sie, ob das Netzwerkkabel fest eingesteckt ist, oder versuchen Sie, das Kabel auszutauschen.
    - Versuchen Sie, den Router zu wechseln. Ich bin auf viele Probleme gestoßen, z. B. darauf, dass der Router die IP-Adressen nicht richtig zuweist oder dass die IP-Adressen richtig zugewiesen wurden, aber im Router nicht sichtbar sind.
    - Wenn Sie keinen Router ersetzen müssen, können Sie nur einen HDMI-Monitor anschließen oder einen seriellen Debug-Port verwenden, um die IP-Adresse zu überprüfen.

:::tip

Beachten Sie außerdem, dass ArmSoM-Sige6 DHCP automatisch IP-Adressen zuweist, ohne dass eine Einrichtung erforderlich ist.

:::


4. Überprüfen Sie mit dem Ping-Tool, ob eine Netzwerkverbindung besteht.

Der Befehl zum Testen der Netzwerkkonnektivität lautet wie folgt. Der Ping-Befehl kann durch Drücken der Tastenkombination Strg+C unterbrochen werden
```bash
armsom@armsom:~$ ping -I eth0 www.baidu.com
PING www.a.shifen.com (103.235.46.115) from 192.168.1.181 eth0: 56(84) bytes of data.
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=3 ttl=47 time=160 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=4 ttl=47 time=171 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=5 ttl=47 time=159 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=6 ttl=47 time=154 ms
^C
--- www.a.shifen.com ping statistics ---
6 packets transmitted, 4 received, 33.3333% packet loss, time 5055ms
rtt min/avg/max/mdev = 153.526/160.843/170.917/6.311 ms
```

#### 3.3 WIFI {#33-wifi}

Alle Produkte der ArmSoM-Sige-Serie sind Onboard-WIFI-Module, erfordern keine externen Netzwerkanschlüsse und können verwendet werden[Standardantennen der 4ten Generation](https://www.armsom.org/product-page/sige7-metal-shell)

**Der Serverversionsspiegel stellt per Befehl eine Verbindung zu WLAN her**

1. Melden Sie sich zunächst beim Linux-System an. Dafür gibt es drei Möglichkeiten
 - Wenn ArmSoM-SigeX mit einem Netzwerkkabel verbunden ist, können Sie sich per SSH remote beim Linux-System anmelden
 - Wenn ArmSoM-SigeX mit dem seriellen Debug-Port verbunden ist, können Sie sich über den seriellen Terminal-Port beim Linux-System anmelden
 - Wenn Sie ArmSoM-SigeX an einen HDMI-Monitor anschließen, können Sie sich über das HDMI-Anzeigeterminalsystem bei Linux anmelden

2. Verwenden Sie den Befehl nmcli dev Wi-Fi, um nahegelegene WLAN-Hotspots zu scannen

```bash
# 1. Open the WIFI
armsom@armsom:~$ nmcli r wifi on
# 2. Scan WIFI
armsom@armsom:~$ nmcli dev wifi
# 3. Connect to WIFI network
armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_password"
```

![wifi-nmcli-scan](/img/general-tutorial/sige6-wifi.png)

<div className="armsom-image-caption">wifi-nmcli-scan</div>


3. Verwenden Sie den Befehl nmcli, um eine Verbindung zum gescannten WLAN herzustellen

- wifi_name Ändern Sie den Namen des WLAN-Hotspots, mit dem Sie eine Verbindung herstellen möchten
- wifi_passwd Ändern Sie das Passwort des WLAN-Hotspots, mit dem Sie eine Verbindung herstellen möchten

```bash
armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_passwd"
Device 'wlan0' successfully activated with '6f6c5ce0-7fd3-4ff7-a72f-94a2424600f3'.
```

4. Sie können die WLAN-IP-Adresse mit dem Befehl ip addr show wlan0 anzeigen

```bash
armsom@armsom:~$ ip addr show wlan0
4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether f0:bf:bc:f6:3a:8e brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.239/24 brd 192.168.1.255 scope global dynamic noprefixroute wlan0
       valid_lft 43081sec preferred_lft 43081sec
    inet6 fd85:d322:c276:0:50f8:7f68:84ea:2d9d/64 scope global noprefixroute
       valid_lft forever preferred_lft forever
    inet6 fe80::ad1f:8848:5dda:9c06/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```

5. Der Ping-Befehl kann die Konnektivität des WLAN-Netzwerks testen, und Sie können den Ping-Befehl durch Drücken der Tastenkombination Strg+C unterbrechen
```bash
armsom@armsom:~$ ping -I wlan0 www.baidu.com
PING www.wshifen.com (103.235.46.102) from 192.168.1.239 wlan0: 56(84) bytes of data.
64 bytes from 103.235.46.102 (103.235.46.102): icmp_seq=3 ttl=47 time=167 ms
64 bytes from 103.235.46.102 (103.235.46.102): icmp_seq=4 ttl=47 time=167 ms
64 bytes from 103.235.46.102 (103.235.46.102): icmp_seq=5 ttl=47 time=189 ms
64 bytes from 103.235.46.102 (103.235.46.102): icmp_seq=6 ttl=47 time=177 ms
^C
--- www.wshifen.com ping statistics ---
6 packets transmitted, 4 received, 33.3333% packet loss, time 9398ms
rtt min/avg/max/mdev = 166.592/175.017/189.455/9.216 ms
```

6. Wenn Sie nach der Verwendung von WLAN die Verbindung trennen möchten, können Sie den folgenden Befehl ausführen, wobei wifi_name der Name des WLANs ist, mit dem Sie eine Verbindung hergestellt haben
```bash
armsom@armsom:~$ nmcli con down "wifi_name"
Connection 'wifi_name' successfully deactivated (D-Bus active path: /org/freedesktop/NetworkManager/ActiveConnection/1)
```


**Der Spiegel der Serverversion stellt grafisch eine Verbindung zu WLAN her**

1. Es gibt drei Möglichkeiten, sich beim Linux-System anzumelden
- Wenn das Entwicklungsboard mit einem Netzwerkkabel verbunden ist, können Sie sich per SSH remote beim Linux-System anmelden
- Wenn das Entwicklungsboard zum Debuggen des seriellen Ports angeschlossen ist, können Sie sich über das serielle Terminal beim Linux-System anmelden (bitte verwenden Sie MobaXterm für Software für den seriellen Port; minicom kann die grafische Oberfläche nicht anzeigen).
- Wenn das Entwicklungsboard an einen HDMI-Monitor angeschlossen ist, können Sie sich über das HDMI-Anzeigeterminal beim Linux-System anmelden

2. Geben Sie den Befehl nmtui in die Befehlszeile ein, um die Wi-Fi-Verbindungsschnittstelle zu öffnen

![wifi-nmcli](/img/general-tutorial/wifi-nmcli.png)

<div className="armsom-image-caption">wifi-nmcli</div>


```bash
armsom@armsom:~$ nmtui
```

3. Wählen Sie „Verbindung aktivieren“ und drücken Sie die Eingabetaste

![wifi-nmcli-connect](/img/general-tutorial/wifi-nmcli-connect.png)

<div className="armsom-image-caption">wifi-nmcli-connect</div>


4. Wählen Sie den WLAN-Hotspot aus, mit dem Sie eine Verbindung herstellen möchten, und geben Sie das Passwort ein. Nach einer erfolgreichen WLAN-Verbindung erscheint ein „*“ vor dem Namen des verbundenen WLANs.

![wifi-nmcli-success](/img/general-tutorial/wifi-nmcli-success.png)

<div className="armsom-image-caption">wifi-nmcli-success</div>


5. Sie können die WLAN-IP-Adresse mit dem Befehl ip addr show wlan0 anzeigen

```bash
armsom@armsom:~$ ip addr show wlan0
4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether f0:bf:bc:f6:3a:8e brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.239/24 brd 192.168.1.255 scope global dynamic noprefixroute wlan0
       valid_lft 43173sec preferred_lft 43173sec
    inet6 fd85:d322:c276:0:50f8:7f68:84ea:2d9d/64 scope global noprefixroute
       valid_lft forever preferred_lft forever
    inet6 fe80::ad1f:8848:5dda:9c06/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```

6. Der Ping-Befehl kann die Konnektivität des WLAN-Netzwerks testen, und Sie können den Ping-Befehl durch Drücken der Tastenkombination Strg+C unterbrechen

```bash
armsom@armsom:~$ ping -I wlan0 www.baidu.com
PING www.wshifen.com (103.235.46.115) from 192.168.1.239 wlan0: 56(84) bytes of data.
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=1 ttl=47 time=195 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=2 ttl=47 time=164 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=3 ttl=47 time=188 ms
^C
--- www.wshifen.com ping statistics ---
4 packets transmitted, 3 received, 25% packet loss, time 3004ms
rtt min/avg/max/mdev = 164.471/182.364/194.691/12.950 ms

```

**Testmethoden für Desktop-Image-Bilder**

1. Klicken Sie auf das Netzwerkkonfigurationssymbol [Wählen Sie Netzwerk] oben rechts auf dem Desktop. Bitte schließen Sie beim Testen von WLAN kein Netzwerkkabel an.
2. Nachdem Sie eine WLAN-Verbindung hergestellt haben, können Sie einen Browser öffnen, um zu prüfen, ob Sie auf das Internet zugreifen können

![wifi-desktop-sig6](/img/general-tutorial/wifi-desktop-sig6.jpg)

<div className="armsom-image-caption">wifi-desktop-sig6</div>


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
1. Bevor Sie die Bluetooth-Funktion verwenden, prüfen Sie zunächst, ob der Bluetooth-Geräteknoten vorhanden ist 
Stellen Sie sicher, dass Bluetooth ordnungsgemäß initialisiert wird.
```bash
armsom@armsom:~$ hciconfig -a
hci0:   Type: Primary  Bus: UART
        BD Address: 67:B8:13:D7:E7:A4  ACL MTU: 1021:9  SCO MTU: 255:4
        UP RUNNING
        RX bytes:895 acl:0 sco:0 events:68 errors:0
        TX bytes:4499 acl:0 sco:0 commands:68 errors:0
        Features: 0xbf 0x2e 0x4d 0xfe 0xd8 0x3f 0x7b 0x87
        Packet type: DM1 DM3 DM5 DH1 DH3 DH5 HV1 HV3
        Link policy: RSWITCH SNIFF
        Link mode: SLAVE ACCEPT
        Name: 'localhost'
        Class: 0x3c0000
        Service Classes: Rendering, Capturing, Object Transfer, Audio
        Device Class: Miscellaneous,
        HCI Version:  (0xd)  Revision: 0xb
        LMP Version:  (0xd)  Subversion: 0xb
        Manufacturer: not assigned (2875)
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
[CHG] Controller 67:B8:13:D7:E7:A4 Discoverable: yes
3. Set the controller to pairable
[bluetooth]# pairable on
Changing pairable on succeeded
4. Turn on Bluetooth device scanning
[bluetooth]# scan on
Discovery started
[CHG] Controller 67:B8:13:D7:E7:A4 Discovering: yes
[NEW] Device 46:A8:19:66:89:E0 xxxx
[NEW] Device 7D:E3:17:23:A6:6E xxxx
[NEW] Device 24:2A:EA:61:0F:28 Donleon  #Jot down the MAC address of the device you want to connect
5. Turn off scanning
[bluetooth]# scan off
Discovery stopped
[CHG] Device 24:2A:EA:61:0F:28 RSSI is nil
[CHG] Controller 67:B8:13:D7:E7:A4 Discovering: no
6. Set this device as a trusted device
[bluetooth]# trust 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Trusted: yes  
Changing 24:2A:EA:61:0F:28 trust succeeded
7. Pair with the device via MAC address
[bluetooth]# pair 24:2A:EA:61:0F:28
Attempting to pair with 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Connected: yes
Request confirmation
[agent] Confirm passkey 227858 (yes/no): yes     #Enter 'yes' here, and you also need to confirm the pairing on your phone
[CHG] Device 24:2A:EA:61:0F:28 ServicesResolved: yes
[CHG] Device 24:2A:EA:61:0F:28 Paired: yes
Pairing successful    #When it shows that the pairing is successful here, we can exit (might need to wait a bit)
8. Exit
[Donleon]# exit
```

</details>

![sige-bt-pair](/img/general-tutorial/sige-bt-pairen.png)

<div className="armsom-image-caption">sige-bt-pair</div>


3. Wenn es sich bei dem Bluetooth-Gerät, das wir verbinden müssen, um ein Telefon handelt, müssen Sie den Audiodienst herunterladen und aktivieren. (Wenn es sich bei dem Bluetooth-Gerät, das Sie verbinden möchten, um ein Headset/Bluetooth-Lautsprecher handelt, müssen Sie die folgenden Schritte nicht ausführen.)

Überprüfen Sie vor dem Aktualisieren des Index die Systemuhr und die Repositorys [Aktualisieren Sie die APT-Paketquellenliste](/de/getting-start/apt-update#fresh-image-apt).

```bash
armsom@armsom:~$ sudo apt update
armsom@armsom:~$ sudo apt -y install pulseaudio-module-bluetooth
armsom@armsom:~$ pulseaudio --start --system=false --realtime=false --log-target=journal
```

4. Als nächstes können wir die Bluetooth-Verbindung starten.
```bash
armsom@armsom:~$ bluetoothctl #Re-enter bluetoothctl
Agent registered
1. View connected devices
[bluetooth]# paired-devices
Device 24:2A:EA:61:0F:28 Donleon
2. Connect Bluetooth device
[bluetooth]# connect 24:2A:EA:61:0F:28
Attempting to connect to 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Connected: yes
Connection successful
[CHG] Device 24:2A:EA:61:0F:28 ServicesResolved: yes  #Just show that the connection is successful here
3. Remove Bluetooth device
[bluetooth]# remove 24:2A:EA:61:0F:28
[DEL] Device 24:2A:EA:61:0F:28 Donleon
Device has been removed

```
Wenn beim Herstellen der Verbindung die folgende Fehlermeldung auftritt, versuchen Sie, eine aktive Verbindung zu einem Gerät namens „localhost“ auf Ihrem Telefon herzustellen:

![sige-bt-error](/img/general-tutorial/sige-bt-error.png)

<div className="armsom-image-caption">sige-bt-error</div>


Nach erfolgreicher Verbindung wird auf dem Telefon „Verbunden“ angezeigt:          
![sige-bt-connect](/img/general-tutorial/sige-bt-connecten.png)

<div className="armsom-image-caption">sige-bt-connect</div>


#### 3.5 HDMI {#35-hdmi}

| Modell |Sige7 | Sige6 | Sige5  | Sige3 | Sige1 |
| ----- |  ----- | ------ | ------ |----- | ----- |
| Auflösung  | 8Kp60 |4Kp60| 4Kp120 |4Kp60|4Kp60|

1. Verbinden Sie den ArmSoM-Sige- und HDMI-Monitor mit einem HDMI-Kabel
2. Wenn nach dem Starten des Linux-Systems der HDMI-Monitor Bilder ausgibt, bedeutet dies, dass der HDMI-Port ordnungsgemäß funktioniert

:::tip

Beachten Sie, dass viele Laptops zwar über HDMI-Anschlüsse verfügen, ihre HDMI-Anschlüsse jedoch im Allgemeinen nur Ausgabefunktionen bieten und keine HDMI-Funktionalität haben, was bedeutet, dass sie die HDMI-Ausgänge anderer Geräte nicht auf dem Bildschirm des Laptops anzeigen können. Wenn Sie den HDMI-Port des Entwicklungsboards mit dem HDMI-Port des Laptops verbinden möchten, bestätigen Sie bitte zunächst, dass Ihr Laptop die HDMI IN-Funktionalität unterstützt. Wenn HDMI nicht angezeigt wird, prüfen Sie bitte zunächst, ob es sich bei dem von Ihnen verwendeten System um die Desktop-Version handelt; Wenn es sich um die Serverversion handelt, ist nur das Terminal sichtbar

:::

##### HDMI zum VGA-Anzeigetest {#hdmi-to-vga-display-test}
1. Sie müssen das folgende Zubehör vorbereiten
- HDMI zu VGA-Konverter
- Ein VGA-Kabel, das einen Monitor mit VGA-Schnittstelle unterstützt

2. Der HDMI-zu-VGA-Anzeigetest läuft wie folgt ab

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip

Bei Verwendung der HDMI-zu-VGA-Anzeige erfordern ArmSoM-Sige-Produkte und Linux-Systeme keine Konfiguration; Der HDMI-Port des Entwicklungsboards kann normal angezeigt werden. Wenn der Test also Probleme zeigt, überprüfen Sie den HDMI-zu-VGA-Konverter, das VGA-Kabel und den Monitor auf etwaige Probleme.

:::

#### 3.6 USB {#36-usb}

|  Modell  |Sige6 |
| ----- |  ----- | 
| USB   | 1* Typ-C 3.0, 1x USB3.0, 3x USB2.0 |

:::info

Mit USB-Ports können Sie einen USB-Hub anschließen, um die Anzahl der USB-Ports zu erweitern.

:::

##### Schließen Sie zum Testen eine USB-Maus oder -Tastatur an {#connect-a-usb-mouse-or-keyboard-for-testing}
1. Stecken Sie die Tastatur mit einer USB-Schnittstelle in den USB-Anschluss des ArmSoM-Sige-Produkts
2. Verbinden Sie ArmSoM-Sige-Produkte mit HDMI-Monitoren
3. Wenn die Maus oder Tastatur ordnungsgemäß funktioniert, bedeutet das Betriebssystem, dass der USB-Port ordnungsgemäß funktioniert (die Maus kann nur auf Desktop-Systemen verwendet werden).

:::tip

Hinweis: Beim Anschluss einer Maus oder Tastatur sind nur USB 2.0-Ports zulässig; USB 3.0 Ports sind nicht erlaubt

:::

##### Testen durch Anschließen von USB Speichergeräten {#testing-by-connecting-usb-storage-devices}
1. Stecken Sie zunächst ein USB-Laufwerk oder eine USB externe Festplatte in den USB-Anschluss des ArmSoM-Sige-Produkts
2. Wenn Sie die Ausgabe von sdX sehen, indem Sie den folgenden Befehl ausführen, bedeutet dies, dass das Laufwerk USB erfolgreich erkannt wurde
```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0   30720000 sda
   8        1   30718976 sda1
```
3. Mit dem Befehl mount können Sie das Laufwerk USB in /mnt mounten und dann die Dateien auf dem Laufwerk USB anzeigen

```bash
armsom@armsom:~$ sudo mount /dev/sda1 /test/
mount: /test: /dev/sda1 already mounted on /test.
```

4. Nach der Bereitstellung können Sie den Befehl df -h verwenden, um die Kapazitätsauslastung und die Bereitstellungspunkte des Laufwerks USB zu überprüfen

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda1        30G   64K   30G   1% /mnt
```

#### 3.7 M.2 Schlüssel M {#37-m2-key-m}

ArmSoM-Sige6 bietet einen M.2 Key M-Anschluss:

- Auf der Rückseite des Produkts befindet sich ein M.2 Key M-Anschluss. Die Platine verfügt über ein standardmäßiges M.2 2280-Montageloch, das den Einsatz von M.2 2280 NVMe SSDs ermöglicht.  
  **<font color='red'>Hinweis: Diese M.2-Schnittstelle unterstützt keine M.2 SATA SSDs.</font>**

Mit lsblk können Sie unsere Festplattengeräte überprüfen. In den unten aufgeführten Informationen ist nvme0n1 unser NVMe-Datenträger.
```bash
armsom@armsom:~$ lsblk
NAME        MAJ:MIN RM  SIZE RO TYPE MOUNTPOINT
mtdblock0    31:0    0   16M  0 disk
mmcblk1     179:0    0 29.1G  0 disk
├─mmcblk1p1 179:1    0   32M  0 part
├─mmcblk1p2 179:2    0   16M  0 part
├─mmcblk1p3 179:3    0   96M  0 part
├─mmcblk1p4 179:4    0  7.3G  0 part /
├─mmcblk1p5 179:5    0   16M  0 part
└─mmcblk1p6 179:6    0 21.7G  0 part
nvme0n1     259:0    0 13.4G  0 disk
```
Wir können versuchen, die Festplatte NVMe in einem leeren Verzeichnis bereitzustellen.
```bash
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ sudo mount /dev/nvme0n1 temp
```
Wenn das Mounten nicht funktioniert, kann es daran liegen, dass Ihr NVMe-Laufwerk völlig leer ist (keine Partitionstabelle) und über kein Dateisystem verfügt. Sie können den folgenden Befehl ausführen, um das Laufwerk mit einem ext4-Dateisystem zu formatieren, und dann erneut versuchen, es zu mounten.

```bash
armsom@armsom:~$ sudo mkfs.ext4 /dev/nvme0n1
```

#### 3.8 Audio {#38-audio}

Überprüfen Sie die Soundkarte im System.

```bash
armsom@armsom:~$ aplay -l
**** List of PLAYBACK Hardware Devices ****
card 0: allwinnerac101b [allwinner-ac101b], device 0: sunxi-snd-plat-i2s-ac101b-codec sunxi-ac101b.7-003e-0 []
  Subdevices: 1/1
  Subdevice #0: subdevice #0
card 1: allwinnerhdmi [allwinner-hdmi], device 0: sunxi-snd-plat-i2s-sunxi-snd-codec-hdmi soc@3000000:hdmi_codec- []
  Subdevices: 1/1
  Subdevice #0: subdevice #0
```
:::tip

Standardmäßig ist die Aufnahme über das integrierte Mikrofon aktiviert, die Kopfhörermikrofone sind ausgeschaltet und sowohl die integrierten Lautsprecher als auch die Hörmuschel sind eingeschaltet.

:::

Nehmen Sie mit dem integrierten Mikrofon auf und führen Sie den folgenden Befehl aus

```bash
armsom@armsom:~$ arecord -D hw:0,0 -f S16_LE -r 44100 -c 2 -d 10 /tmp/test_mic1.wav
```

Wenn Sie mit einem Kopfhörermikrofon aufnehmen, schalten Sie zuerst das integrierte Mikrofon aus, schalten Sie dann das Kopfhörermikrofon ein und befolgen Sie den Befehl
```bash
armsom@armsom:~$ amixer -c 0 cset name='MIC1 Switch' off  //The onboard microphone is mic1
armsom@armsom:~$ amixer -c 0 cset name='MIC4 Switch' on  //The headset microphone is mic4
```
Nachdem Sie das Headset-Mikrofon eingeschaltet haben, können Sie zum Testen den folgenden Befehl ausführen (identisch mit dem Aufnahmebefehl oben).
```bash
armsom@armsom:~$ arecord -D hw:0,0 -f S16_LE -r 44100 -c 2 -d 10 /tmp/test_mic2.wav
```
Audiodateien abspielen

```bash
armsom@armsom:~$ aplay -D hw:0,0 /tmp/test_mic1.wav (Playing the audio recorded with the headphones is replaced with test_mic2.wav)
```

#### 3.9 FAN {#39-fan}

Sige-Produkte sind mit einem 5V-Lüfter ausgestattet und verwenden einen 0.8mm-Anschluss

Verwenden Sie den Echo-Befehl, um die Lüftergeschwindigkeit einzustellen: PWM Regelbereich ist im Allgemeinen 0~255 (0 = Stopp, 255 = volle Geschwindigkeit).
- Da das System über eine Temperaturregelung verfügt, stoppt der Lüfter beim Einschalten automatisch, wenn er eine bestimmte Temperatur erreicht. Daher können wir beim folgenden Test zunächst die Temperaturregelung ausschalten und den folgenden Befehl ausführen

```bash
armsom@armsom:~$ cat /sys/class/thermal/thermal_zone0/mode
enabled
armsom@armsom:~$ cat /sys/class/thermal/thermal_zone1/mode
enabled
armsom@armsom:~$ echo disabled | sudo tee /sys/class/thermal/thermal_zone0/mode > /dev/null
armsom@armsom:~$ echo disabled | sudo tee /sys/class/thermal/thermal_zone1/mode > /dev/null
```

- Nach dem Ausschalten können Sie die folgenden Schritte ausführen, um die Lüftergeschwindigkeit anzupassen
```bash
// Check current speed 
armsom@armsom:~$ cat /sys/class/hwmon/hwmon0/pwm1

//Set the fan to full speed
armsom@armsom:~$ echo 255 | sudo tee /sys/class/hwmon/hwmon0/pwm1 > /dev/null

//Turn off the fan
armsom@armsom:~$ echo 0 | sudo tee /sys/class/hwmon/hwmon0/pwm1 > /dev/null

```

#### 3.10 40 PIN {#310-40-pin}

Sige6 bietet eine 40-polige GPIO-Buchse, die mit den meisten Sensoranwendungen auf dem Markt kompatibel ist.

##### Wiring-Armbian-Methode {#wiring-armbian-method}

Laden Sie den wiringOP-Code auf das Entwicklungsboard herunter [Verkabelung-Armbian](https://github.com/ArmSoM/wiring-armbian)

- Nachdem Sie den wiringOP-Code heruntergeladen haben, kompilieren und installieren Sie ihn zunächst und führen Sie dann den folgenden Befehl aus:
```bash
armsom@armsom:~$ cd wiring-armbian/
armsom@armsom:~$ sudo ./build clean
armsom@armsom:~$ sudo ./build
```

- Nach der Kompilierung lautet die Ausgabe des Befehls test gpio readall wie folgt
```bash
 armsom@armsom:~$ sudo gpio readall
 +------+-----+--------+--------+---+   ARMSOM-SIGE6   +---+--------+--------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 |      |     |     3.3V |        |   |  1 || 2  |   |        | 5V       |     |      |
 |  313 |   0 |    SDA.4 |    OFF | 0 |  3 || 4  |   |        | 5V       |     |      |
 |  312 |   1 |    SCL.4 |    OFF | 0 |  5 || 6  |   |        | GND      |     |      |
 |  356 |   2 |   PWM0-2 |    OFF | 0 |  7 || 8  | 0 | OFF    | TXD.1    | 3   | 354  |
 |      |     |      GND |        |   |  9 || 10 | 0 | OFF    | RXD.1    | 4   | 355  |
 |  357 |   5 |   PWM0-3 |    OFF | 0 | 11 || 12 | 0 | OFF    | PK0      | 6   | 320  |
 |  358 |   7 |   PWM0-4 |    OFF | 0 | 13 || 14 |   |        | GND      |     |      |
 |  359 |   8 |   PWM0-5 |    OFF | 0 | 15 || 16 | 0 | ALT7   | TXD.2    | 9   | 32   |
 |      |     |     3.3V |        |   | 17 || 18 | 0 | ALT7   | TXD.2    | 10  | 33   |
 |  108 |  11 |   MOSI.1 |    OFF | 0 | 19 || 20 |   |        | GND      |     |      |
 |  109 |  12 |   MISO.1 |    OFF | 0 | 21 || 22 | 0 | OFF    | PK6      | 13  | 326  |
 |  107 |  14 |   SCLK.1 |    OFF | 0 | 23 || 24 | 0 | OFF    | PD10     | 15  | 106  |
 |      |     |      GND |        |   | 25 || 26 | 0 | OFF    | PD15     | 16  | 111  |
 |  315 |  17 |    SDA.5 |    OFF | 0 | 27 || 28 | 0 | OFF    | SCL.5    | 18  | 314  |
 |  362 |  19 |   PWM0-8 |    OFF | 0 | 29 || 30 |   |        | GND      |     |      |
 |  321 |  20 |      PK1 |    OFF | 0 | 31 || 32 | 0 | OFF    | PWM0-7   | 21  | 361  |
 |  360 |  22 |   PWM0-6 |    OFF | 0 | 33 || 34 |   |        | GND      |     |      |
 |  322 |  23 |      PK2 |    OFF | 0 | 35 || 36 | 0 | OFF    | PD14     | 24  | 110  |
 |  325 |  25 |      PK5 |    OFF | 0 | 37 || 38 | 0 | OFF    | PK4      | 26  | 324  |
 |      |     |      GND |        |   | 39 || 40 | 0 | OFF    | Pk3      | 27  | 323  |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+--------+--------+---+  ARMSOM-SIGE6  +---+-------+---------+-----+------+
```

- Stellen Sie den GPIO-Port als Ausgabemodus ein, wobei der dritte Parameter den WPI-Index erfordert, der dem Pin-Eingang entspricht

```bash
armsom@armsom:~$ sudo gpio mode 1 out
```

- Stellen Sie den Port-Ausgang GPIO auf einen hohen Pegel ein. Nach der Einstellung können Sie mit einem Multimeter die Spannung an den Pins messen. Wenn es 3.3V ist, bedeutet dies, dass die Einstellung auf hohes Niveau erfolgreich war

```bash
armsom@armsom:~$ sudo gpio write 1 1
```

- Stellen Sie den Port-Ausgang GPIO auf Low ein. Nach der Einstellung können Sie mit einem Multimeter die Spannung an den Pins messen. Wenn es 0V ist, bedeutet dies, dass der niedrige Pegel erfolgreich eingestellt wurde
```bash
armsom@armsom:~$ sudo gpio write 1 0
```

- Sie können auch den aktuellen Pegelstatus des entsprechenden Pins ablesen
```bash
armsom@armsom:~$ sudo gpio read 1
0
```

- Die anderen Pin-Einstellungen sind ähnlich; Ändern Sie einfach die wPi-Seriennummer, damit sie mit der Seriennummer des Pins übereinstimmt

#### 3.11 RGB-LED {#311-rgb-led}

Der Sige6 verfügt über eine Benutzerleuchte (rotes Licht) und eine Betriebsanzeige (grünes Licht).

- Rotes Benutzerlicht 
  Standardmäßig handelt es sich um eine Heartbeat-Lampe, die vom Benutzer gesteuert werden kann.

- Die Betriebsanzeige ist grün
  Der Always-On-Modus bedeutet standardmäßig, dass das System normal läuft.

Benutzer können es per Befehl steuern

```bash
armsom@armsom:~$ echo 0 | sudo tee /sys/class/leds/armsom:red:user/brightness > /dev/null  # (Close)
armsom@armsom:~$ echo 1 | sudo tee /sys/class/leds/armsom:red:user/brightness > /dev/null  # (Light up)
armsom@armsom:~$ echo heartbeat | sudo tee /sys/class/leds/armsom:red:user/trigger > /dev/null  # (heartbeat light)
```

#### 3.12 RTC {#312-rtc}

- Sige ist mit einem RTC IC LK8563S ausgestattet.
- Verwenden Sie zunächst einen 2-Pin-Header, um eine RTC-Batterie zur Stromversorgung des RTC-IC einzusetzen.
- Beachten Sie, dass wir die RTC-Batterie im RTC-Anschluss belassen und bestätigen sollten, dass das RTC LK8563S-Gerät erstellt wurde

```bash
armsom@armsom:~$ sudo dmesg | grep rtc
[    3.247864] axp8191-rtcldo: supplied by regulator-dummy
[    9.306125] [drm] sunxi_de_bind crtc init for de 0 ok
[    9.306154] [drm] sunxi_de_bind crtc init for de 1 ok
[    9.972865] [drm] [SUNXI-CRTC]sunxi_crtc_atomic_enable
[   15.562369] rtc-hym8563 14-0051: no valid clock/calendar values available
[   15.592873] rtc-hym8563 14-0051: registered as rtc0
[   15.623103] rtc-hym8563 14-0051: no valid clock/calendar values available
[   15.642351] rtc-hym8563 14-0051: hctosys: unable to read the hardware clock
[   27.269249] [drm] [SUNXI-CRTC]sunxi_crtc_atomic_disable
[   27.298550] [drm] [SUNXI-CRTC]sunxi_crtc_atomic_enable
[   27.778616] [drm] [SUNXI-CRTC]sunxi_crtc_atomic_enable
[   28.317457] [drm] [SUNXI-CRTC]sunxi_crtc_atomic_disable
[  266.074667] rtc-hym8563 14-0051: no valid clock/calendar values available
[  347.201648] [drm] [SUNXI-CRTC]sunxi_crtc_atomic_disable
```

- Suchen Sie nach rtc0 und verwenden Sie dann den folgenden Befehl, um die Systemzeit einzustellen und mit rtc0 zu synchronisieren.

```bash
//Read the current time from the RTC chip; the first time you read it, there’s no clock
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
[  164.582991][ T2179] rtc-hym8563 14-0051: no valid clock/calendar values available
hwclock: ioctl(RTC_RD_TIME) to /dev/rtc0 to read the time failed: Invalid argument

//Check the system's current time
armsom@armsom:~$ date
Thu Jun 26 01:00:52 UTC 2025

//Set system time
armsom@armsom:~$ sudo date -s "2026-06-16 10:30:00"
Tue Jun 16 10:30:00 UTC 2026

//Write the system's current time to the RTC
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0

//Then read the current time from the RTC chip
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-06-16 10:31:02.465724+00:00
```

- Schalten Sie die RTC-Batterie aus, warten Sie 10 Minuten oder länger, legen Sie dann die RTC-Batterie ein und starten Sie Sige6, um die RTC-Zeit zu überprüfen.

```bash
//Because the RTC lost power and its data, using the hwclock command can't read the clock.
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
[  164.582991][ T2179] rtc-hym8563 14-0051: no valid clock/calendar values available
hwclock: ioctl(RTC_RD_TIME) to /dev/rtc0 to read the time failed: Invalid argument

//After resyncing the RTC with the system time, check the RTC clock again.
armsom@armsom:~$ date  //Check the current system clock
Thu Jun 26 00:52:28 UTC 2025
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0  # Write
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0  # Read the RTC clock
2025-06-26 00:52:45.272526+00:00
```

#### 3.13 MIPI-CSI {#313-mipi-csi}
Die MIPI-CSI-Schnittstelle unterstützt 0v13850 [Kameramodul1](./armsom-camera-module1) und imx219-Kameras
- Verbinden Sie das Kameramodul1 mit der MIPI-CSI1-Schnittstelle auf der Rückseite des Entwicklungsboards, wie im Bild gezeigt:

![armsom-sige6-mipi1](/img/lm/armsom-sige6-mipi1.jpg)

<div className="armsom-image-caption">armsom-sige6-mipi1</div>


- Schließen Sie die IMX219-Kamera an die MIPI-CSI0-Schnittstelle auf der Vorderseite des Entwicklungsboards an, wie im Bild gezeigt:

![armsom-sige6-mipi0](/img/lm/armsom-sige6-mipi0.jpg)

<div className="armsom-image-caption">armsom-sige6-mipi0</div>


##### 3.13.1 Verwendung des ArmSoM Kameramoduls1 {#3131-using-the-armsom-camera-module1}

Sie können Testdateien csi_test_mplane herunterladen `Cloud drive path:ArmSoM-Sige6 → software → Camera testing program` und schieben Sie es zur Ausführung an die Entwicklungsplatine.

```bash
armsom@armsom:~$ chmod +x csi_test_mplane
armsom@armsom:~$ ./csi_test_mplane 8 0 2112 1568 ./ 5 5
open /dev/video8 fd = 3
resolution got from sensor = 2112*1568 num_planes = 1
VIDIOC_STREAMON ok
file length = 6623232 0 0
file start = 0x7fb7f1f000 (nil) (nil)
file length = 6623232 0 0
file start = 0x7fb78ce000 (nil) (nil)
file length = 6623232 0 0
file start = 0x7fb727d000 (nil) (nil)
file length = 6623232 0 0
file start = 0x7fb6c2c000 (nil) (nil)
VIDIOC_STREAMOFF ok
mode 5 test done at the 0 time!!
time cost 0.339447(s)
```
Nachdem Sie den obigen Befehl ausgeführt haben, können Sie sehen, dass einige fb8_y5_2112_1568_*.bin-Dateien wurden im aktuellen Verzeichnis generiert. Wir können die 7yuv-Software verwenden, um die RAW-Bilder anzuzeigen und die entsprechenden Parameter auszuwählen, wie in der Abbildung unten gezeigt:

![armsom-w3-imx415-camera](/img/lm/armsom-sige6-ov13850-camera.png)

<div className="armsom-image-caption">armsom-w3-imx415-kamera</div>

<figure className="armsom-doc-figure">

![armsom-camera-module-1](/img/general-tutorial/armsom-camera-module-1.webp)

<figcaption>armsom-camera-module-1</figcaption>
</figure>

##### 3.13.2 Verwendung der IMX219-Kamera {#3132--using-the-imx219-camera}

Sie können [Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) oder [ArmSoM Camera Module 2](./armsom-camera-module2) verwenden. Beide Module nutzen den Sony-IMX219-Sensor.

Die Testmethode ist die gleiche wie oben, mit dem folgenden Befehl
```bash
armsom@armsom:~$ ./csi_test_mplane 0 0 1920 1080 ./ 5 5
```
Nachdem Sie die oben genannten Tests abgeschlossen haben, können Sie die Kameraknoten überprüfen

<details className="armsom-long-code"><summary>Vollständigen Code/Befehle und Ausgabe erweitern (vollständiges Original)</summary>

```bash
armsom@armsom:~$ sudo cat /sys/kernel/debug/mpp/vi
*****************************************************
VIN hardware feature list:
mcsi 3, ncsi 2, parser 3, isp 1, vipp 4, dma 6
CSI_VERSION: CSI300_500, ISP_VERSION: ISP602_100
CSI_CLK: 324000000, ISP_CLK: 324000000
*****************************************************
vi0:
imx219 => mipi2 => csi2 => isp0 => vipp0
input => hoff: 0, voff: 0, w: 1920, h: 1080, fmt: RGGB10
output => width: 1920, height: 1080, fmt: RAW10
interface: MIPI, isp_mode: NORMAL, hflip: 0, vflip: 0
prs_in => x: 1920, y: 1080, hb: 2738, hs: 3407
bkuf => cnt: 5 size: 4177920 rest: 5, work_mode: online
frame => cnt: 21, lost_cnt: 0, error_cnt: 0
internal => avg: 33(ms), max: 33(ms), min: 33(ms)
CSI Bandwidth: 0
*****************************************************
vi8:
ov13850_mipi => mipi1 => csi1 => isp0 => vipp8
input => hoff: 0, voff: 0, w: 2112, h: 1568, fmt: BGGR10
output => width: 2112, height: 1568, fmt: RAW10
interface: MIPI, isp_mode: NORMAL, hflip: 0, vflip: 0
prs_in => x: 2112, y: 1568, hb: 3811, hs: 2667
bkuf => cnt: 5 size: 6623232 rest: 4, work_mode: online
frame => cnt: 6, lost_cnt: 0, error_cnt: 0
internal => avg: 33(ms), max: 33(ms), min: 33(ms)
CSI Bandwidth: 0
*****************************************************
```

</details>


#### 3.14 MIPI DSI {#314-mipi-dsi}

J15 auf Sige6 macht einen 4-Lane-DSI0-Link verfügbar. A733 Datenblatt V1.01 spezifiziert bis zu 1920×1200@60fps ohne DSC oder 2000×1200@120fps mit DSC (DSC 1.1 wird nur auf DSI0 unterstützt). Die verfügbaren Modi hängen von der Panel-, Treiber- und Timing-Konfiguration ab; Die Spezifikation HDMI 4K@60Hz gilt nicht für diesen Anschluss.

1. Schließen Sie das Flachbandkabel wie im Bild unten gezeigt an

![Sige6 connected to a 10-inch display](/img/general-tutorial/display-10-hd-sige6.png)

<div className="armsom-image-caption">Sige6 verbunden mit einem 10-Zoll-Display</div>


2. Standardmäßig schaltet das System den MIPI-DSI-Bildschirm aus. Um es zu aktivieren, müssen Sie zum SDK gehen, um den entsprechenden Knoten im Gerätebaum zu öffnen

#### 3.15 CPU/GPU/NPU/DDR {#315-cpugpunpuddr}

Nachfolgend finden Sie die Methoden zum Festlegen von CPU-, GPU-, NPU-, DDR-, Frequenzfixierungs- und Leistungsmoduseinstellungen für ArmSoM-Sige6

##### Feste Frequenz {#fixed-frequency}
###### CPU-Frequenz ändern {#change-cpu-frequency}
Die ArmSoM-Sige6 CPUs bestehen aus 6 A55 + 2 A76 CPUs, unterteilt in 3 Gruppen, die separat verwaltet werden. Die Knoten sind:

```bash
armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy0:(Corresponding to 6 A55: CPU0-5)
affected_cpus                  scaling_cur_freq
cpuinfo_cur_freq               scaling_driver
cpuinfo_max_freq               scaling_governor
cpuinfo_min_freq               scaling_max_freq
cpuinfo_transition_latency     scaling_min_freq
related_cpus                   scaling_setspeed
scaling_available_frequencies  stats
scaling_available_governors

armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy6:(Corresponding to 2 A76: CPU6-7)
affected_cpus                  scaling_cur_freq
cpuinfo_cur_freq               scaling_driver
cpuinfo_max_freq               scaling_governor
cpuinfo_min_freq               scaling_max_freq
cpuinfo_transition_latency     scaling_min_freq
related_cpus                   scaling_setspeed
scaling_available_frequencies  stats
scaling_available_governors


armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_frequencies //Get the current CPU-supported frequency points
416000 780000 1014000 1196000 1404000 1508000 1612000 1716000 1794000 1898000 1950000 2002000 
armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_governors // Get the CPU running mode
conservative ondemand userspace powersave performance schedutil 
```

Der Standardwert ist der automatische Frequenzmodus: schedutil (wenn Sie ihn wiederherstellen möchten, stellen Sie ihn einfach auf diesen Modus ein)

###### Manuelle Frequenz einstellen {#set-manual-frequency}
```bash
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq
416000   //Check current frequency
armsom@armsom:~$ echo userspace | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 1612000 | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_setspeed > /dev/null  # Set the frequency to 1612000
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq  # Check if it's set up successfully
1612000
#
```
Die anderen beiden CPU-Sätze sind auf ähnliche Weise eingerichtet, sie bedienen lediglich die entsprechenden Knoten.

###### GPU-Frequenz ändern {#change-gpu-frequency}
###### GPU-Knotenpfad {#gpu-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/1800000.gpu
available_frequencies  max_freq               subsystem
available_governors    min_freq               target_freq
cur_freq               name                   timer
device                 polling_interval       trans_stat
governor               power                  uevent
armsom@armsom:~$ cat /sys/class/devfreq/1800000.gpu/available_frequencies // Get GPU-supported frequency bands
400000000 600000000 800000000 1008000000  
armsom@armsom:~$ cat /sys/class/devfreq/1800000.gpu/available_governors // Get the GPU running mode
sunxi_actmon userspace performance simple_ondemand
```
Die Standardeinstellung ist der automatische Frequenzumwandlungsmodus: simple_ondemand (um ihn wiederherzustellen, stellen Sie ihn einfach auf diesen Modus ein).

###### Manuelle Frequenz einstellen {#set-manual-frequency-1}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/1800000.gpu/cur_freq //Check current frequency
400000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/1800000.gpu/governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 600000000 | sudo tee /sys/class/devfreq/1800000.gpu/userspace/set_freq > /dev/null  # Set the frequency to 600,000,000
armsom@armsom:~$ cat /sys/class/devfreq/1800000.gpu/cur_freq  // Check if it's set up successfully
600000000
```
  **<font color='red'>Hinweis: Beim Einstellen der GPU-Frequenz müssen Sie weiterhin auf den Touchscreen klicken oder ihn verschieben (um die GPU zu aktualisieren).</font>**

###### DDR-Frequenz ändern {#change-ddr-frequency}
###### DDR-Knotenpfad {#ddr-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/a020000.dmcfreq/
available_frequencies  max_freq               target_freq
available_governors    min_freq               trans_stat
cur_freq               name                   uevent
device                 power
governor               subsystem
armsom@armsom:~$ cat /sys/class/devfreq/a020000.dmcfreq/available_frequencies // Get DDR-supported frequency points
400000000 800000000 1200000000 2400000000
armsom@armsom:~$ cat /sys/class/devfreq/a020000.dmcfreq/available_governors // Get the DDR operating mode
sunxi_actmon userspace performance simple_ondemand
```
Der Standardwert ist der automatische Frequenzmodus: Leistung (wenn Sie ihn wiederherstellen möchten, stellen Sie ihn einfach auf diesen Modus ein)

###### Manuelle Frequenz einstellen  {#set-manual-frequency-2}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/a020000.dmcfreq/cur_freq // Check current frequency
2400000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/a020000.dmcfreq/governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 1200000000 | sudo tee /sys/class/devfreq/a020000.dmcfreq/userspace/set_freq > /dev/null  # Set the frequency to 1200000000
armsom@armsom:~$ cat /sys/class/devfreq/a020000.dmcfreq/cur_freq   // Check if the setup was successful
1200000000
```

###### NPU-Frequenz ändern {#change-npu-frequency}
###### Knotenpfad der NPU {#npus-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/3600000.npu/
available_frequencies  max_freq               target_freq
available_governors    min_freq               trans_stat
cur_freq               name                   uevent
device                 power
governor               subsystem
armsom@armsom:~$ cat /sys/class/devfreq/3600000.npu/available_frequencies     // Get the frequency bands supported by the NPU
492000000 852000000 1008000000
armsom@armsom:~$ cat /sys/class/devfreq/3600000.npu/available_governors // Get the mode in which the NPU is running
sunxi_actmon userspace performance simple_ondemand
```
Der Standardwert ist der automatische Frequenzmodus: Leistung (wenn Sie ihn wiederherstellen möchten, stellen Sie ihn einfach auf diesen Modus ein).

###### Manuelle Frequenz einstellen  {#set-manual-frequency-3}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/3600000.npu/cur_freq //Check current NPU frequency
1008000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/3600000.npu/governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ sudo mount -t debugfs none /sys/kernel/debug
armsom@armsom:~$ echo 852000000 | sudo tee /sys/kernel/debug/viplite/clk_freq > /dev/null  # Set the frequency to 852000000
armsom@armsom:~$ cat /sys/class/devfreq/3600000.npu/cur_freq  // Check if the setup was successful
852000000
armsom@armsom:~$ sudo cat /sys/kernel/debug/rknpu/load  # Check the NPU load
NPU load:  Core0:  0%, Core1:  0%, Core2:  0%,
```

##### Leistungsmodus {#performance-mode}

```bash
armsom@armsom:~$ echo performance | sudo tee /sys/devices/system/cpu/cpufreq/policy0/scaling_governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/1800000.gpu/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/a020000.dmcfreq/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/3600000.npu/governor > /dev/null
```

<span id="doc-section-6" className="armsom-section-anchor" />

## Produktzertifikat {#product-certificate}

### CE/FCC/RoHS {#ce--fcc--rohs}

## Liefererklärung {#supply-statement}

Die ArmSoM-Sige6 werden mindestens bis Januar 2036 produziert.

## Kaufen Sie Muster  {#purchase-samples}
ArmSoM Onlineshop: 
ArmSoM Aliexpress Online-Shop: 

ArmSoM Taobao-Shop: https://item.taobao.com/item.htm?id=1091107450553

OEM&ODM, bitte kontaktieren Sie: sales@armsom.org

## Was sagen andere über den Sige6? {#what-do-others-say-about-the-sige6}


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

Ohne wirksame Kühlmaßnahmen kann die Oberflächentemperatur des Hauptchips 60 Grad überschreiten. Bitte vermeiden Sie beim Umgang mit dem Gerät den direkten Kontakt mit dem SoC und den umliegenden Leistungsinduktivitäten, um Verbrennungen zu vermeiden. Stellen Sie sicher, dass die Umgebung während des Betriebs gut belüftet ist, um einen lokalen Wärmestau zu verhindern, der zu einer Überhitzung führen könnte. Stellen Sie das Gerät außerdem nicht in direktes Sonnenlicht. Siehe die [Sige6-Variante des ArmSoM Active Cooling Kit](./sige-active-cooling-kit#sige6) für passende Montagepunkte, Fotos und Installationsanleitungen.

:::
