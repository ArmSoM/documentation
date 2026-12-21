---
title: "ArmSoM Sige6 | Allwinner A733 Single-Board Computer Documentation"
description: ArmSoM-Sige6 is powered by the Allwinner A733 octa-core processor, featuring a high-performance architecture with dual-core Arm Cortex-A76 and hexa-core Arm Cortex-A55. Built on a 12nm process with a peak frequency of 2.0GHz, it integrates a 3 TOPS NPU and an Imagination BXM-4-64 MC1 GPU, providing powerful AI and multimedia processing capabilities.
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

<ProductIntro model="sige6" title="Product Introduction: Sige6" />

Allwinner A733 octa-core processor · 3 TOPS NPU · Imagination BXM-4-64 MC1 GPU

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Introduction

The **ArmSoM-Sige6** is powered by the **Allwinner A733** octa-core processor, featuring a high-performance architecture with a **dual-core Arm Cortex-A76** and a **hexa-core Arm Cortex-A55** (big.LITTLE configuration). Built on a **12nm process** with a peak frequency of **2.0GHz**, it integrates a **3 TOPS NPU** and an **Imagination BXM-4-64 MC1 GPU** to deliver robust AI and multimedia processing capabilities. 

It is ideal for ARM PCs, edge computing, cloud servers, artificial intelligence, cloud computing, VR/AR, blockchain, and intelligent NVR applications.

![ArmSoM-sige6](/img/sige/sige6-bananer.jpg)

<div className="armsom-image-caption">ArmSoM-sige6</div>


### Key Specifications

- **SoC**: Allwinner A733-HN3
- **CPU**: Dual-core Cortex-A76 @ 2.0GHz + Hexa-core Cortex-A55 @ 1.8GHz (12nm process)
- **GPU**: Imagination BXM-4-64 MC1; supports OpenGL ES 3.2, Vulkan 1.3, and OpenCL 3.0
- **NPU**: 3 TOPS AI acceleration engine
- **VPU / Codec**:
  - **Hardware Decoding**: H.265/VP9/AVS2 up to 4K@60fps, H.264 up to 4K@30fps
  - **Hardware Encoding**: H.264/H.265 up to 4K@30fps
- **RAM**: 2GB/4GB/6GB/8GB/12GB/16GB LPDDR5 (supports up to 16GB)
- **Flash**: 32GB/64GB/128GB eMMC, reserve SPI flash (assembly depends on the purchased variant)
- **WIFI/BT**: Onboard Wi-Fi 6 + BT 5.4
- **Operating Voltage**: 5V (±5% voltage tolerance)
- **Operating Temperature**: -25℃ ~ 115℃
- **Operating Systems**:
  - **Official Support**: Debian Linux, Android 13
  - **Third-party Support**: Armbian
- **PCB**: 8-layer through-hole PCB design
- **Weight**: 47.2g
- **Dimensions**: 89mm x 56mm x 21.6mm

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Hardware

### Hardware Interface

![ArmSoM-Sige6 front & back](/img/sige/armsom-sige6-layout.jpg)

<div className="armsom-image-caption">ArmSoM-Sige6 front &amp; back</div>


### Hardware Spec
<details>
<summary>
Sige6 Hardware Specifications
</summary>
<table>
<thead>
<tr>
<th>Category</th>
<th>Functional Parameters</th>
</tr>
</thead>
<tbody align="left">
<tr>
<th>SoC</th>
<th><li>Allwinner A733</li></th>
</tr>
<tr>
<th>CPU</th>
<th><li>Dual-core Cortex-A76 @ 2.0GHz + Hexa-core Cortex-A55 @ 1.8GHz; 12nm Process</li></th>
</tr>
<tr>
<th>GPU</th>
<th><li>Imagination BXM-4-64 MC1; Supports OpenGL ES 3.2, Vulkan 1.3, OpenCL 3.0</li></th>
</tr>
<tr>
<th>NPU</th>
<th><li> 3 TOPS AI Acceleration Engine</li></th>
</tr>
<tr>
<th>VPU/Codec</th>
<th><li>Hardware Decoding: H.265/VP9/AVS2 4K@60fps, H.264 4K@30fps</li><li>Hardware Encoding: H.264/H.265 4K@30fps</li></th>
</tr>
<tr >
<th>RAM</th>
<th><li>2GB/4GB/6GB/8GB/12GB/16GB LPDDR5 (Up to 16GB configurable)</li></th>
</tr>
<tr >
<th>Flash</th>
<th><li>32GB/64GB/128GB eMMC</li>SPI Flash: 64Mb, 128Mb, 256Mb (Optional)<li>Supports microSD card expansion</li><li>M.2 M-KEY Socket: PCIe 3.0 NVMe SSD</li></th>
</tr>
<tr>
<th>PCIe</th> 
<th><li>1x M.2 Key M Slot (PCIe 3.0 2-lanes), supports SSD expansion: Types 2280/2260/2242/2230</li></th>
</tr>
<tr>
<th>Networking</th>
<th><li>1x Gigabit Ethernet Port (supports PoE; requires external PoE HAT)</li><li>Wi-Fi 6, BT 5, External Antenna Connector</li></th>
</tr>
<tr>
<th>Video Output</th>
<th><li>1x HDMI 2.0 OUT, supports 4K@60fps</li><li>1x 4-lane MIPI DSI</li></th>
</tr>
<tr>
<th>Video Input</th>
<th><li>1x 4-lane and 1×2-lane MIPI CSI, up to 2.0Gbps per lane</li></th>
</tr>
<tr>
<th>Audio</th>
<th><li>1x HP-OUT Audio Output</li><li>1x Audio Jack</li></th>
</tr>
<tr>
<th>USB Ports</th>
<th><li>1x USB 3.1, up to 5Gbps data rate</li><li>1x USB Type-C (OTG / Power)</li><li>1x USB 2.0, supports High-speed (480Mbps), Full-speed (12Mbps), and Low-speed (1.5Mbps) modes</li></th>
</tr>
<tr>
<th>40-PIN Header</th>
<th><li>Supports GPIO / UART / SPI / I2C / PWM / 5V Power / 3.3V Power</li></th>
</tr>
<tr>
<th>Other</th>
<th><li>1x 3-pin Debug Serial Port</li><li>1x 5V Fan Header</li><li>1x Battery Input Connector (for powering the low-power RTC chip, LK8563S)</li><li>2x LEDs: The green LED flashes when the system is operating normally; the red LED is user-controllable</li></th>
</tr>
<tr>
<th>Power Supply</th>
<th><li>Supports 5V power input via USB Type-C</li><li>Supports PoE power supply (requires an external PoE HAT)</li><li>Supports 5V power input via GPIO pins (40-pin header: Pin 2 and 4)</li></th>
</tr>
<tr>
<th>Buttons</th>
<th><li>1x PWRON button (supports wake-from-sleep)</li><li>1x Reset button (supports system restart)</li><li>1x Boot button (supports entering boot/flashing mode)</li></th>
</tr>
<tr>
<th>System</th>
<th><li>Official Allwinner Support: Android 12.0, Debian 11, Buildroot</li><li>Third-party Support: Armbian, Ubuntu 20.04, Ubuntu 22.04, Kylin OS</li></th>
</tr>
<tr>
<th>Dimensions</th>
<th><li>89mm x 56mm x 21.6mm</li></th>
</tr>
<tr>
<th>Operating Temperature</th>
<th><li>-25°C ~ 115°C</li></th>
</tr>
</tbody>
</table>
</details>

<details>
   <summary>
    Comparison Table of Mainstream Single Board Computers (SBCs) Based on the A733 SoC
    </summary>

| Category | ArmSoM-Sige6 | Orange Pi 4 Pro | Radxa Cubie A7A |
| :--- | :--- | :--- | :--- |
| **SoC** | Allwinner A733 | Allwinner A733 | Allwinner A733 |
| **CPU Architecture** | Dual-core Cortex-A76@2.0GHz + Hexa-core Cortex-A55@1.8GHz | Dual-core Cortex-A76@2.0GHz + Hexa-core Cortex-A55@1.8GHz | Dual-core Cortex-A76@2.0GHz + Hexa-core Cortex-A55@1.8GHz |
| **GPU / NPU** | BXM-4-64 / 3 TOPS | BXM-4-64 / 3 TOPS | BXM-4-64 / 3 TOPS |
| **RAM (LPDDR5)** | 2GB/4GB/6GB/8GB/12GB/16GB (Up to 16GB) | Up to 16GB supported | 2GB / 4GB / 6GB / 8GB / 12GB / 16GB |
| **Storage (eMMC)** | 16GB/32GB/64GB/128GB optional | 16GB/32GB/64GB/128GB optional | 16GB/32GB/64GB/128GB optional |
| **Onboard Flash (SPI)** | 64Mb, 128Mb, 256Mb optional | 128Mb (Default) / 256Mb optional | 8MB SPI NOR Flash |
| **High-speed M.2** | **1x M.2 Key M (PCIe 3.0 2-lanes)** | **1x M.2 Key M (PCIe 3.0 2-lanes)** | 1x M.2 Key M (PCIe 3.0 1-lane) |
| **Ethernet** | 1x Gigabit (PoE supported via external HAT) | 1x Gigabit (PoE supported via external HAT) | 1x Gigabit (PoE supported via external HAT) |
| **Wireless** | Wi-Fi 6, BT 5.0 (External antenna) | Wi-Fi 6 + BT 5.4 (External antenna) | Wi-Fi 6, BT 5.4 (External antenna) |
| **Video Output** | HDMI 2.0 (4K@60fps) | HDMI 2.0 (4K@60fps) | HDMI 2.0 (4K@60fps) |
| **MIPI DSI** | 1x 4-lane MIPI DSI | 1x 4-lane MIPI DSI | 1x 4-lane MIPI DSI |
| **Camera (CSI)** | **1x 2-lane + 1x 4-lane MIPI CSI** | **1x 2-lane + 1x 4-lane MIPI CSI** | 1x 4-lane or 2x 2-lane MIPI CSI |
| **USB Interfaces** | 1x USB 3.1, 1x USB 2.0, 1x Type-C OTG | 1x USB 3.0, 3x USB 2.0 | 1x USB 3.1, 3x USB 2.0, 1x Type-C OTG |
| **Audio** | Audio Jack + HP-OUT | Audio Jack | Audio Jack (Stereo) |
| **Expansion** | 40-Pin Standard Header | 40-Pin Standard Header | 40-Pin Standard Header |
| **Power Input** | USB Type-C 5V / PoE / GPIO 5V | USB Type-C 5V / PoE / GPIO 5V | USB Type-C 5V / PoE / GPIO 5V |
| **Dimensions** | 89mm * 56mm | 89mm * 56mm | 89mm * 56mm |
| **OS Support** | Debian, Android 13 | Ubuntu, Debian, Android 13 | Debian, Android 13 |
</details>

### Allwinner a733 Diagram
<details>
    <summary>
      Allwinner a733 Diagram
    </summary>
        <img
  src="/img/sige/a733-block-diagram.png"
  alt="a733 block diagram"
  className="session-details-live-video"/>
</details>

### Hardware Pin Definitions

<details id="board-40pin">
    <summary>
        40-PIN header
    </summary>
   


![ArmSoM SIGE6 40Pin](/img/board-pinouts/sige6-40pin.svg)

[Open full-size pinout](/img/board-pinouts/sige6-40pin.svg)

Checked against the V1.0 schematic. Numbers in the diagram are physical pins. NC means not connected; DNP means not populated. Alternate functions require matching system configuration; legacy GPIO numbers are not Linux gpiochip line offsets.

<div className='gpio_style'>

| GPIO number (legacy) | Function | Physical pin | Physical pin | Function | GPIO number (legacy) |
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

Directions are relative to the board/SoC: I = input, O = output, P = power. CSI data/clock enter the board; MCLK, PDN and RST are driven by the board.

<details>
    <summary>
      MIPI CSI0
    </summary>
0.5mm FPC connector (J12)

| Pin | Signal | Type | Description |
| :---: | :--- | :---: | :--- |
| **1** | GND | P | Ground |
| **3** | MCSIC-D0N | I | MIPI data lane 0 (negative) |
| **5** | MCSIC-D0P | I | MIPI data lane 0 (positive) |
| **7** | GND | P | Ground |
| **9** | MCSIC-D1N | I | MIPI data lane 1 (negative) |
| **11** | MCSIC-D1P | I | MIPI data lane 1 (positive) |
| **13** | GND | P | Ground |
| **15** | MCSIC-CKN | I | MIPI clock lane (negative) |
| **17** | MCSIC-CKP | I | MIPI clock lane (positive) |
| **19** | GND | P | Ground |
| **21** | MCSI-PDN-R2 | O | Camera power-down/reset control (Power Down) |
| **23** | MCSI-MCLK-2 | O | Camera master clock (Master Clock) |
| **25** | TWI4-SCK | I/O | I2C configuration clock (SCL) |
| **27** | TWI4-SDA | I/O | I2C configuration data (SDA) |
| **29** | VCC33-LCD | P | 3.3V camera supply |
</details>

<details>
    <summary>
      MIPI CSI1
    </summary>
0.5mm FPC connector(J13)

| Pin | Signal | Type | Description |
| :---: | :--- | :---: | :--- |
| **1** | GND | P | Ground |
| **2** | MCSIB-D3N | I | MIPI data lane 3 (negative) |
| **3** | MCSIB-D3P | I | MIPI data lane 3 (positive) |
| **4** | GND | P | Ground |
| **5** | MCSIB-D2N | I | MIPI data lane 2 (negative) |
| **6** | MCSIB-D2P | I | MIPI data lane 2 (positive) |
| **7** | GND | P | Ground |
| **8** | NC | - | Not connected (No Connection) |
| **9** | NC | - | Not connected (No Connection) |
| **10** | GND | P | Ground |
| **11** | MCSIB-D1N | I | MIPI data lane 1 (negative) |
| **12** | MCSIB-D1P | I | MIPI data lane 1 (positive) |
| **13** | GND | P | Ground |
| **14** | MCSIB-D0N | I | MIPI data lane 0 (negative) |
| **15** | MCSIB-D0P | I | MIPI data lane 0 (positive) |
| **16** | GND | P | Ground |
| **17** | MCSIB-CKN | I | MIPI clock lane (negative) |
| **18** | MCSIB-CKP | I | MIPI clock lane (positive) |
| **19** | GND | P | Ground |
| **20** | MCSI-MCLK | O | Camera master clock (series 22Ω R147) |
| **21** | NC | - | Not connected (No Connection) |
| **22** | NC | - | Not connected (No Connection) |
| **23** | MCSI-PDN-R | O | Camera power-down control (Power Down) |
| **24** | TWI3-SCK | I/O | I2C configuration clock (series 22Ω R151) |
| **25** | TWI3-SDA | I/O | I2C configuration data (series 22Ω R148) |
| **26** | NC | - | Not connected (No Connection) |
| **27** | MCSI-RST-R | O | Camera hardware reset (Reset) |
| **28** | NC | - | Not connected (No Connection) |
| **29** | NC | - | Not connected (No Connection) |
| **30** | GND | P | Ground |
| **31** | PS (Power) | P | Camera supply (with filtering capacitors) |
| **32** | GND | P | Ground |
| **33** | GND | P | Ground |

</details>

<details>
    <summary>
      MIPI DSI
    </summary>
0.5mm FPC connector (J15)

| Pin | Signal | Type | Description |
| :---: | :--- | :---: | :--- |
| **1** | GND | P | Ground |
| **2** | MIPI-DSI0-DN0 | O | DSI data lane 0 (negative) |
| **3** | MIPI-DSI0-DP0 | O | DSI data lane 0 (positive) |
| **4** | GND | P | Ground |
| **5** | MIPI-DSI0-DN1 | O | DSI data lane 1 (negative) |
| **6** | MIPI-DSI0-DP1 | O | DSI data lane 1 (positive) |
| **7** | GND | P | Ground |
| **8** | MIPI-DSI0-CKN | O | DSI clock lane (negative) |
| **9** | MIPI-DSI0-CKP | O | DSI clock lane (positive) |
| **10** | GND | P | Ground |
| **11** | MIPI-DSI0-DN2 | O | DSI data lane 2 (negative) |
| **12** | MIPI-DSI0-DP2 | O | DSI data lane 2 (positive) |
| **13** | GND | P | Ground |
| **14** | MIPI-DSI0-DN3 | O | DSI data lane 3 (negative) |
| **15** | MIPI-DSI0-DP3 | O | DSI data lane 3 (positive) |
| **16** | GND | P | Ground |
| **17** | LCD-PWM | O | Display backlight brightness control (PWM) |
| **18** | BL-PWR-EN | O | Backlight power enable |
| **19** | LCD-3V3 | P | 3.3V logic supply (maximum 300mA) |
| **20** | LCD-RST | O | Display hardware reset |
| **21** | GPADC5 | I | Analog signal input (series 22Ω R270) |
| **22** | LCD-PWR-EN | O | Display power enable |
| **23** | TWI2-SCK | I/O | I2C clock (touch or panel configuration) |
| **24** | TWI2-SDA | I/O | I2C data (touch or panel configuration) |
| **25** | TP-INT | I | Touch interrupt |
| **26** | TP-RST | O | Touch hardware reset |
| **27** | GND | P | Ground |
| **28** | LCD-5V | P | 5V supply (backlight or display driver) |
| **29** | LCD-5V | P | 5V supply (backlight or display driver) |
| **30** | GND | P | Ground |

</details>

<details>
    <summary>
        Debug
    </summary>
2.54 connector(J17)

|Pin |Assignment |   Description |
 :--------: | :---------: | :--------: |
|1    | GND  | GND          |
|2    | CPUX-RX | UART receive |
|3    | CPUX-TX | UART transmit |
</details>

<details>
    <summary>
        FAN
    </summary>
0.8mm connector(J19)

|Pin |Assignment |   Description |
 :--------: | :---------: | :--------: |
|1    | VCC_5V0 | 5V Power output |
|2 | FAN switched return | PWM-switched low-side return; connect the fan negative lead here, not a logic PWM output |
</details>

<details>
    <summary>
        HPOUT
    </summary>

0.8mm connector(J10)

|Pin        | Assignment  | Description|
 :--------: | :---------: | :--------: |
|1          | SPKR1+         | Speaker output (positive)     |
|2          | SPKR1-         | Speaker output (negative)      |
</details>

<details>
    <summary>
        VRTC
    </summary>
[0.8mm connector](https://item.taobao.com/item.htm?id=742624228081)(J16)

|Pin        | Assignment  | Description|
 :--------: | :---------: | :--------: |
|1          | +         | Positive  |
|2          | -         | Negative  |
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Resources

### Source Code
<div class="cards">
<a href="https://cnb.cool/armsom-2025/T527_AIOT_V1.4.8" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Allwinner-sdk </h2>
            <p>Building a Linux System</p>
        </div>
    </div>
</a>
</div>

#### How to obtain the SDK:
```bash
armsom@armsom:~$ git clone https://cnb.cool/armsom-2025/T527_AIOT_V1.4.8
armsom@armsom:~$ cd ~/T527_AIOT_V1.4.8
```
#### SDK construction method:
1. Before compiling SDK, you need to configure the relevant information as follows

<details className="armsom-long-code"><summary>Expand full code / commands and output (complete original)</summary>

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

2. After configuring the relevant information, start compiling the SDK
```bash
armsom@armsom:~$ ./build.sh
```
3. After compiling the SDK, package the image
```bash
armsom@armsom:~$ ./build.sh pack
```
Firmware generation path: ~/T527_AIOT_V1.4.8/out/a733_linux_armsom_sige6_uart0.img
#### How to compile a specific partition on its own
1.Compile U‑boot
```bash
armsom@armsom:~$ ./build.sh bootloader
```
2.Compile Kernel
```bash
armsom@armsom:~$ ./build.sh kernel
```
3.Compile Debian
```bash
armsom@armsom:~$ ./build.sh debian_rootfs
```
4.Compile Buildroot
```bash
armsom@armsom:~$ ./build.sh buildroot_rootfs
```
### Cloud drive link

`Google Drive links in general`, including software materials and hardware materials
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Google Drive link</span>
</a>

<span id="flash-images" className="armsom-section-anchor" />

### Official System Images {#official-mirror}

ArmSoM team uses Debian bullseye as the official operating system.[How to Flash Image](./armsom-sige6#2-programming-method-selection)📤

The following systems have been tested and verified by ArmSoM official:

| Logo | Description | Download |
|:--------: | :---------: | :--------:  | 
| ![Debian 11](/img/sige/debian11-1.png) | **Debian 11 for Sige6:** <br/>Debian 11 (Bullseye) system images. Open the matching product folder in the shared drive; available versions and desktop variants are listed there. | [Google Drive root folder](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Third Party System  

| logo  | Description  | Download|
|:--------: | :---------: | :--------:  | 
| ![Armbian](/img/armbian-logo.png) | **Armbian for Sige6:** <br/>Armbian is a computing build framework that allows users to create ready-to-use images with working kernels in variable user space configurations for various single board computers. It provides various pre-built images for supported boards, usually based on Debian or Ubuntu. | [Armbian images](https://armbian.com/boards/armsom-sige6) |


### Hardware Resources 
Get the Sige6 schematics, DXF, and other hardware files. `Cloud drive path: ArmSoM-Sige6 → hardware Files`

### Development tools
Get tools for ADB debugging, flashing, serial ports, and SD card creation. `Cloud drive path: ArmSoM-Sige6 → software → Development tools`

![armsom-sige6-Developtools](/img/general-tutorial/armsom-sige6-Devtools.png)

<div className="armsom-image-caption">armsom-sige6-Developtools</div>


<span id="doc-section-5" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## User Manual

<span id="doc-section-2" className="armsom-section-anchor" />

<span id="getting-started" className="armsom-section-anchor" />

### 1. Getting started {#1-preparation-for-getting-started}

If a bootable system is already installed, prepare the power supply and choose how to access the board. To install a new system, choose eMMC or microSD and download the image for your board.

#### Tools ready

| Task | What to prepare |
| --- | --- |
| Flash eMMC | A computer and a USB-C data cable connected to the board’s USB-C OTG/power port. |
| Boot from microSD | A computer, a card reader and a Class 10 or faster microSD (TF) card with at least 8 GB. |
| Local desktop | An HDMI monitor and cable, a USB keyboard and a mouse. |
| Remote access over SSH | Set the hostname and user account, configure networking and enable SSH during initial setup. For wired access, use an Ethernet cable. |

**SanDisk cards tested by ArmSoM**

8 GB Class 10, 32 GB for development, 32 GB dashcam/security card for continuous use, and 128 GB Class 10 microSDXC (48 MB/s).

**Optional peripherals**

- For a MIPI camera or screen, use [Camera Module 1](./armsom-camera-module1) or [Display 10 HD](./armsom-display-10-hd).
- An audio cable, RTC battery and fan are optional. Use the matching 0.8 mm vertical connectors.

#### Power supply

The table below shows the power specifications required to power the ArmSoM-Sige6. You can use any high-quality power supply that provides the correct power mode.

| Model | Recommended Power Supply (Voltage/Current)  | Power supply mode
| ---- | :---: | --- |
| Sige6 | 5V/3A |  USB Type-C |

Plug the power into the port labeled "PWR IN", and make sure to use the correct port!

#### Account needed to log in
| Username | Password
| :----: | :----: |
| root | root | 

#### Accessories

<div class="cards cards--two-column">
<a href="./armsom-display-10-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/display-10-hd.webp')} alt="Display 10 HD" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Display 10 HD</h2>
        <p>10.1-inch MIPI DSI touch display.</p>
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
        <p>OV13850 camera module with a MIPI CSI-2 interface.</p>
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
        <p>8-megapixel MIPI CSI-2 camera module with a Sony IMX219 sensor.</p>
    </div>
</div>
</a>

<a href="./sige-active-cooling-kit#sige6" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/heatsinks/sige6-front-optimized.webp')} alt="ArmSoM Active Cooling Kit · Sige6" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>ArmSoM Active Cooling Kit</h2>
        <p>Heatsink and fan kit for Sige6.</p>
    </div>
</div>
</a>
</div>

### 2. Flashing Options {#2-programming-method-selection}

<FlashOptions model="sige6" />

<span id="flash-tools" className="armsom-section-anchor" />

#### 2.1 Flashing tools
| tools | Operating system  | Description
| :----: | :---: | --- |
| PhoenixSuit | windows |  Partition upgrade and full firmware upgrade tool |
| PhoenixCard | windows |  SD Card Firmware Tool |
| PhoenixUSBpro | windows |  Mass production upgrade tool, supports USB one-to-eight programming |

#### 2.2 Burning method
There are two ways to flash: using a USB cable to flash to eMMC or using a card reader to flash to microSD. You can choose either one.
<span id="flash-emmc" className="armsom-section-anchor" />

#### 2.2.1 Flash eMMC via USB {#221-burning-to-emmc-via-usb-cable}
Flashing an image to the eMMC requires using the PhoenixSuit flashing tool and the USB driver (InstallUSBDrv.bat)
1. First, install the USB driver by double-clicking and running InstallUSBDrv.bat.
![armsom-sige6-USBDRV](/img/general-tutorial/armsom-sige6-USBDRV.png)

<div className="armsom-image-caption">armsom-sige6-USBDRV</div>


2. After installing the USB driver, you can open Device Manager in Windows and see the USB Device (VID_1f3a_PID_efe8) listed.
![armsom-sige6-DevManager](/img/general-tutorial/armsom-sige6-DevManager.png)

<div className="armsom-image-caption">armsom-sige6-DevManager</div>


3. Next, open the flashing tool (run PhoenixSuit.exe)
![armsom-sige6-Flashingtool](/img/general-tutorial/armsom-sige6-Flashingtool.png)

<div className="armsom-image-caption">armsom-sige6-Flashingtool</div>


4. Click 'One-Click Flash', then click 'Browse' and choose the firmware path you want to flash
![armsom-sige6-ChooseImage](/img/general-tutorial/armsom-sige6-ChooseImage.png)

<div className="armsom-image-caption">armsom-sige6-ChooseImage</div>


5. Hold down the Recovery button on the development board, then power on the board until PhoenixSuit pops up with 'This will erase all data on the flash. Do you want to start a full erase and upgrade?' Then just click Yes and wait for the firmware to finish burning.
![armsom-sige6-Flashing](/img/general-tutorial/armsom-sige6-Flashing.png)

<div className="armsom-image-caption">armsom-sige6-Flashing</div>


<span id="flash-sd" className="armsom-section-anchor" />

#### 2.2.2 Write the image to microSD using a card reader {#222-program-the-card-reader-to-mirosd}
1. Open the bootable SD card creation tool and double-click PhoenixCard.exe to run it.
![armsom-sige6-SDFlashing](/img/general-tutorial/armsom-sige6-SDFlashing.png)

<div className="armsom-image-caption">armsom-sige6-SDFlashing</div>

2. Click on the firmware, choose the firmware path you want to flash; check 'Mass Production Card', and then just click 'Burn Card'.
![armsom-sige6-FlashSD](/img/general-tutorial/armsom-sige6-FlashSD.png)

<div className="armsom-image-caption">armsom-sige6-FlashSD</div>

3. Insert the prepared SD card into the development board's TF card slot, and power on the board to boot from the SD card.

## Interface and Performance Tests {#interface-performance-tests}

### 3. Interface usage

If this is your first time using the ArmSoM-Sige6 product, please get familiar with the product's hardware interfaces first so you can better understand the content that follows.

| Hardware interfaces  | [Sige6](./armsom-sige6#hardware-interface) |
| --------------- | ----- | 

#### 3.1 Debugging the serial port

Connect the USB-to-TTL adapter to the three-pin header marked Debug (J17) on the Sige6. Cross TX and RX and connect GND to GND.

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![Sige6 debug UART J17. Connect pin 1 (GND) to GND, pin 2 (RX) to TX and pin 3 (TX) to RX.](/img/sige/sige6-debug-uart.svg)

<figcaption>With the USB ports at the bottom, the J17 pins read GND, RX and TX from left to right.</figcaption>
</figure>

:::tip
Serial communication parameters
 - Port rate: 115200
 - Data bits: 8
 - Stop position: 1
 - Checksum bits: None
 - Flow control: None
:::

#### 3.2 Ethernet Port

1. First, plug one end of the network cable into the ArmSoM-Sige6 Ethernet port, connect the other end to the router, and make sure to do so The internet is unobstructed
2. After system startup, it automatically assigns an IP address to the Ethernet card via DHCP, requiring no additional configuration
3. The command to view IP addresses in the ArmSoM-Sige6 Linux system is as follows, where eth0 is the name of the Ethernet card device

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
There are three ways to check the IP address after ArmSoM-Sige6 starts:

- Connect to the HDMI monitor, then log into the system and use the terminal to enter the ip a command to check the IP address
- Connect to [the debug serial port](#31-debugging-the-serial-port) terminal and enter the ip a command to check the IP address
- If there is no debug serial port and no HDMI display, you can also check the IP address of the ArmSoM-Sige6 port through the router's management interface. However, this method often causes people to fail to properly see the ArmSoM-Sige6 IP address. If you can't see it, the debugging method is as follows:
    - First, check if the Linux system has started up normally. If the ArmSoM-SigeX green light stays on, it usually starts normally. If only the red light is on, it means the system hasn't started properly.
    - Check if the network cable is securely plugged in, or try replacing the cable.
    - Try switching routers. I've encountered many issues, such as the router not assigning IP addresses properly, or the IP addresses that have been assigned correctly but are not visible in the router.
    - If you don't have a router to replace, you can only connect an HDMI monitor or use a debug serial port to check the IP address.

:::tip
Additionally, note that ArmSoM-Sige6 DHCP automatically allocates IP addresses without any setup.
:::


4. Use the ping tool to check if the network is connected.

The command to test network connectivity is as follows. The ping command can be interrupted by pressing the Ctrl+C shortcut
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

#### 3.3 WIFI

All ArmSoM-Sige series products are onboard Wi-Fi modules, do not require external network ports, and use[standard 4th generation antennas](https://www.armsom.org/product-page/sige7-metal-shell)

**The server version mirror connects to Wi-Fi via command**

1. First, log in to the Linux system. There are three ways to do this
 - If ArmSoM-SigeX is connected to a network cable, you can remotely log in to the Linux system via SSH
 - If ArmSoM-SigeX is connected to the debugging serial port, you can log in to the Linux system using the serial terminal port
 - If you connect ArmSoM-SigeX to an HDMI monitor, you can log in to Linux via the HDMI display terminal System

2. Use the nmcli dev Wi-Fi command to scan nearby Wi-Fi hotspots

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


3. Use the nmcli command to connect to the scanned Wi-Fi

- wifi_name Change the name of the Wi-Fi hotspot you want to connect to
- wifi_passwd Change the password to the Wi-Fi hotspot you want to connect to

```bash
armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_passwd"
Device 'wlan0' successfully activated with '6f6c5ce0-7fd3-4ff7-a72f-94a2424600f3'.
```

4. You can view the Wi-Fi IP address using the ip addr show wlan0 command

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

5. The ping command can test the connectivity of the Wi-Fi network, and you can interrupt the ping command by pressing the Ctrl+C shortcut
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

6.After using Wi-Fi, if you want to disconnect, you can run the following command, where wifi_name is the name of the Wi-Fi you connected to
```bash
armsom@armsom:~$ nmcli con down "wifi_name"
Connection 'wifi_name' successfully deactivated (D-Bus active path: /org/freedesktop/NetworkManager/ActiveConnection/1)
```


**The server version mirror connects to Wi-Fi graphically**

1. There are three ways to log in to the Linux system
- If the development board is connected to a network cable, you can remotely log in to the Linux system via SSH
- If the development board is connected to debug the serial port, you can log in to the Linux system using the serial terminal (please use MobaXterm for serial port software; minicom cannot display the graphical interface).
- If the development board is connected to an HDMI monitor, you can log in to the Linux system through the HDMI display terminal

2. Enter the nmtui command in the command line to open the Wi-Fi connection interface

![wifi-nmcli](/img/general-tutorial/wifi-nmcli.png)

<div className="armsom-image-caption">wifi-nmcli</div>


```bash
armsom@armsom:~$ nmtui
```

3. Select 'Activate a connect' and press Enter

![wifi-nmcli-connect](/img/general-tutorial/wifi-nmcli-connect.png)

<div className="armsom-image-caption">wifi-nmcli-connect</div>


4. Select the Wi-Fi hotspot you want to connect to and enter the password. After a successful Wi-Fi connection, a "*" will appear before the name of the connected WIFI.

![wifi-nmcli-success](/img/general-tutorial/wifi-nmcli-success.png)

<div className="armsom-image-caption">wifi-nmcli-success</div>


5. You can view the Wi-Fi IP address using the ip addr show wlan0 command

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

6. The ping command can test the connectivity of the Wi-Fi network, and you can interrupt the ping command by pressing the Ctrl+C shortcut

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

**Testing methods for desktop image images**

1. Click the network configuration icon [Select Network] at the top right of the desktop. When testing Wi-Fi, please do not connect to a network cable.
2. After connecting to Wi-Fi, you can open a browser to check if you can access the internet

![wifi-desktop-sig6](/img/general-tutorial/wifi-desktop-sig6.jpg)

<div className="armsom-image-caption">wifi-desktop-sig6</div>


**Network settings**
<div class="cards">
<a href="./getting-start/startup/#43-login-method" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🎾</i>
        </div>
        <div class="content">
            <h2>Login method</h2>
            <p>Serial port access,SSH access</p>
        </div>
    </div>
</a>
<a href="./getting-start/startup-network#56-static-network-configuration" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🌐</i>
        </div>
        <div class="content">
            <h2>Set static IP address</h2>
        </div>
    </div>
</a>
<a href="./getting-start/startup-network#57-create-wifi-hotspot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>Wi-Fi Hotspot</h2>
        </div>
    </div>
</a>
</div>


#### 3.4 BT
1. Before using the Bluetooth feature, let's first check if the Bluetooth device node exists to 
make sure Bluetooth initializes properly.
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

2. Next, you can use bluetoothctl to connect Bluetooth.

<details className="armsom-long-code"><summary>Expand full code / commands and output (complete original)</summary>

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


3. If the Bluetooth device we need to connect is a phone, you'll need to download and enable the audio service. (If the Bluetooth device you want to connect is a headset/Bluetooth speaker, you don’t need to do the following steps.)

Before refreshing the index, check the system clock and repositories in [Update the APT package source list](/getting-start/apt-update#fresh-image-apt).

```bash
armsom@armsom:~$ sudo apt update
armsom@armsom:~$ sudo apt -y install pulseaudio-module-bluetooth
armsom@armsom:~$ pulseaudio --start --system=false --realtime=false --log-target=journal
```

4. Next, we can start the Bluetooth connection.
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
If you encounter the following error when connecting, try actively connecting to a device named 'localhost' on your phone:

![sige-bt-error](/img/general-tutorial/sige-bt-error.png)

<div className="armsom-image-caption">sige-bt-error</div>


After a successful connection, it shows connected on the phone:          
![sige-bt-connect](/img/general-tutorial/sige-bt-connecten.png)

<div className="armsom-image-caption">sige-bt-connect</div>


#### 3.5 HDMI

| Model |Sige7 | Sige6 | Sige5  | Sige3 | Sige1 |
| ----- |  ----- | ------ | ------ |----- | ----- |
| Resolution  | 8Kp60 |4Kp60| 4Kp120 |4Kp60|4Kp60|

1. Connect the ArmSoM-Sige and HDMI monitor using an HDMI cable
2. After starting the Linux system, if the HDMI monitor outputs images, it means the HDMI port is working properly

:::tip
Note that although many laptops have HDMI ports, their HDMI ports generally only provide output functions and do not have HDMI in functionality, meaning they cannot display other devices' HDMI outputs on the laptop's screen. When you want to connect the HDMI port from the development board to the laptop's HDMI port, please first confirm that your laptop supports HDMI IN functionality. If HDMI does not display, please first check whether the system you are using is the desktop version; if it is the server version, only the terminal is visible
:::

##### HDMI to VGA display test
1. You need to prepare the following accessories
- HDMI to VGA converter
- A VGA cable supporting a VGA interface monitor

2. The HDMI to VGA display test is as follows

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip
When using HDMI to VGA display, ArmSoM-Sige products and Linux systems require no configuration; the development board's HDMI port can display normally. So if the test shows problems, check the HDMI to VGA converter, VGA cable, and monitor for any issues.
:::

#### 3.6 USB

|  Model  |Sige6 |
| ----- |  ----- | 
| USB   | 1* Type-C 3.0, 1x USB3.0, 3x USB2.0 |

:::info
USB ports allow you to connect a USB hub to expand the number of USB ports.
:::

##### Connect a USB mouse or keyboard for testing
1. Insert the keyboard with a USB interface into the USB port of the ArmSoM-Sige product
2. Connect ArmSoM-Sige products to HDMI monitors
3. If the mouse or keyboard works properly, the operating system means the USB port is working properly (the mouse can only be used on desktop systems).

:::tip
Note: When connecting a mouse or keyboard, only USB 2.0 ports are allowed; USB 3.0 ports are not allowed
:::

##### Testing by connecting USB storage devices
1. First, insert a USB drive or USB external hard drive into the USB port of the ArmSoM-Sige product
2. If you see the output of sdX by executing the following command, it means the USB drive has been successfully recognized
```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0   30720000 sda
   8        1   30718976 sda1
```
3. You can use the mount command to mount the USB drive into /mnt, and then you can view the files on the USB drive

```bash
armsom@armsom:~$ sudo mount /dev/sda1 /test/
mount: /test: /dev/sda1 already mounted on /test.
```

4. After mounting, you can use the df -h command to check the USB drive's capacity usage and mounting points

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda1        30G   64K   30G   1% /mnt
```

#### 3.7 M.2 Key M

ArmSoM-Sige6 provides an M.2 Key M connector:

- The back of the product features an M.2 Key M connector. The board has a standard M.2 2280 mounting hole, allowing deployment of M.2 2280 NVMe SSDs.  
  **<font color='red'>Note: This M.2 interface does not support M.2 SATA SSDs.</font>**

You can use lsblk to check our hard drive devices. In the information listed below, nvme0n1 is our NVMe disk.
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
We can try to mount the NVMe disk to some empty directory.
```bash
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ sudo mount /dev/nvme0n1 temp
```
If the mount doesn't work, it might be because your NVMe drive is completely blank (no partition table) and doesn't have any file system. You can run the following command to format the drive to an ext4 file system and then try mounting it again.

```bash
armsom@armsom:~$ sudo mkfs.ext4 /dev/nvme0n1
```

#### 3.8 Audio

Check the sound card in the system.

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
By default, onboard microphone recording is enabled, headphone microphones are turned off, and both onboard speakers and earpiece are turned on.
:::

Record using the onboard microphone and execute the following command

```bash
armsom@armsom:~$ arecord -D hw:0,0 -f S16_LE -r 44100 -c 2 -d 10 /tmp/test_mic1.wav
```

If recording with a headphone microphone, first turn off the onboard microphone, then turn on the headphone microphone and follow the command
```bash
armsom@armsom:~$ amixer -c 0 cset name='MIC1 Switch' off  //The onboard microphone is mic1
armsom@armsom:~$ amixer -c 0 cset name='MIC4 Switch' on  //The headset microphone is mic4
```
After turning on the headset microphone, you can perform the following command for testing (same as the recording command above).
```bash
armsom@armsom:~$ arecord -D hw:0,0 -f S16_LE -r 44100 -c 2 -d 10 /tmp/test_mic2.wav
```
Play audio files

```bash
armsom@armsom:~$ aplay -D hw:0,0 /tmp/test_mic1.wav (Playing the audio recorded with the headphones is replaced with test_mic2.wav)
```

#### 3.9 FAN

Sige products are equipped with a 5V fan and use a 0.8mm connector

Use the echo command to set the fan speed: PWM control range is generally 0~255 (0 = stop, 255 = full speed).
- Since the system has temperature control, when we turn on the fan, if it reaches a certain temperature, it will automatically stop running. Therefore, during the following test, we can turn off the temperature control first and execute the following command

```bash
armsom@armsom:~$ cat /sys/class/thermal/thermal_zone0/mode
enabled
armsom@armsom:~$ cat /sys/class/thermal/thermal_zone1/mode
enabled
armsom@armsom:~$ echo disabled | sudo tee /sys/class/thermal/thermal_zone0/mode > /dev/null
armsom@armsom:~$ echo disabled | sudo tee /sys/class/thermal/thermal_zone1/mode > /dev/null
```

- After turning it off, you can follow these steps to adjust the fan speed
```bash
// Check current speed 
armsom@armsom:~$ cat /sys/class/hwmon/hwmon0/pwm1

//Set the fan to full speed
armsom@armsom:~$ echo 255 | sudo tee /sys/class/hwmon/hwmon0/pwm1 > /dev/null

//Turn off the fan
armsom@armsom:~$ echo 0 | sudo tee /sys/class/hwmon/hwmon0/pwm1 > /dev/null

```

#### 3.10 40 PIN

Sige6 offers a 40-pin GPIO socket compatible with most sensor applications on the market.

##### wiring-armbian method

Download the wiringOP code to the development board [wiring-armbian](https://github.com/ArmSoM/wiring-armbian)

- After downloading the wiringOP code, first compile and install it, then execute the following command:
```bash
armsom@armsom:~$ cd wiring-armbian/
armsom@armsom:~$ sudo ./build clean
armsom@armsom:~$ sudo ./build
```

- After compilation, the output of the test GPIO readall command is as follows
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

- Set the GPIO port as output mode, where the third parameter requires the WPI index corresponding to the pin input

```bash
armsom@armsom:~$ sudo gpio mode 1 out
```

- Set the GPIO port output to a high level. After setting, you can use a multimeter to measure the voltage at the pins. If it is 3.3V, it means the high level setting was successful

```bash
armsom@armsom:~$ sudo gpio write 1 1
```

- Set the GPIO port output to low. After setting, you can use a multimeter to measure the voltage on the pins. If it is 0V, it means the low level was set successfully
```bash
armsom@armsom:~$ sudo gpio write 1 0
```

- You can also read the current level status of the corresponding pin
```bash
armsom@armsom:~$ sudo gpio read 1
0
```

- The other pin settings are similar; just change the wPi serial number to match the pin's serial number

#### 3.11 RGB LED

The Sige6 features a user light (red light) and a power indicator (green light).

- User red light 
  By default, it is a heartbeat lamp, which can be controlled by the user.

- The power indicator is green
  By default, its always-on mode means the system is running normally.

Users can control it via command

```bash
armsom@armsom:~$ echo 0 | sudo tee /sys/class/leds/armsom:red:user/brightness > /dev/null  # (Close)
armsom@armsom:~$ echo 1 | sudo tee /sys/class/leds/armsom:red:user/brightness > /dev/null  # (Light up)
armsom@armsom:~$ echo heartbeat | sudo tee /sys/class/leds/armsom:red:user/trigger > /dev/null  # (heartbeat light)
```

#### 3.12 RTC

- Sige is equipped with an RTC IC LK8563S.
- First, use a 2-pin header to insert an RTC battery to power the RTC IC.
- Note that we should keep the RTC battery in the RTC connector and confirm that the RTC LK8563S device has been created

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

- Find rtc0, then use the following command to set the system time and sync to rtc0.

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

- Turn off the RTC battery, wait for 10 minutes or longer, then insert the RTC battery and start Sige6 to check the RTC time.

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

#### 3.13 MIPI-CSI
The MIPI-CSI interface supports 0v13850 [camera-module1](./armsom-camera-module1) and imx219 cameras
- Connect the camera-module1 to the MIPI-CSI1 interface on the back of the development board, as shown in the picture:

![armsom-sige6-mipi1](/img/lm/armsom-sige6-mipi1.jpg)

<div className="armsom-image-caption">armsom-sige6-mipi1</div>


- Connect the IMX219 camera to the MIPI-CSI0 interface on the front of the development board, as shown in the picture:

![armsom-sige6-mipi0](/img/lm/armsom-sige6-mipi0.jpg)

<div className="armsom-image-caption">armsom-sige6-mipi0</div>


##### 3.13.1 Using the ArmSoM camera-module1

You can download test files csi_test_mplane `Cloud drive path:ArmSoM-Sige6 → software → Camera testing program` and push it to the development board for execution.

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
After executing the above command, you can see that some fb8_y5_2112_1568_*.bin files have been generated in the current directory. We can use the 7yuv software to view the RAW images and select the corresponding parameters as shown in the figure below:

![armsom-w3-imx415-camera](/img/lm/armsom-sige6-ov13850-camera.png)

<div className="armsom-image-caption">armsom-w3-imx415-camera</div>

<figure className="armsom-doc-figure">

![armsom-camera-module-1](/img/general-tutorial/armsom-camera-module-1.webp)

<figcaption>armsom-camera-module-1</figcaption>
</figure>

##### 3.13.2  Using the IMX219 camera

You can use [Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) or [ArmSoM Camera Module 2](./armsom-camera-module2). Both modules use the Sony IMX219 sensor.

The testing method is the same as above, using the following command
```bash
armsom@armsom:~$ ./csi_test_mplane 0 0 1920 1080 ./ 5 5
```
After completing the above tests, you can check the camera nodes

<details className="armsom-long-code"><summary>Expand full code / commands and output (complete original)</summary>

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


#### 3.14 MIPI DSI

J15 on Sige6 exposes one 4-lane DSI0 link. A733 Datasheet V1.01 specifies up to 1920×1200@60fps without DSC, or 2000×1200@120fps with DSC (DSC 1.1 is supported on DSI0 only). Available modes depend on the panel, driver and timing configuration; the HDMI 4K@60Hz specification does not apply to this connector.

1. Connect the ribbon cable as shown in the picture below

![Sige6 connected to a 10-inch display](/img/general-tutorial/display-10-hd-sige6.png)

<div className="armsom-image-caption">Sige6 connected to a 10-inch display</div>


2. By default, the system turns off the MIPI-DSI screen. To turn it on, you need to go to the SDK to open the corresponding node in the device tree

#### 3.15 CPU/GPU/NPU/DDR

Below are the methods for setting CPU, GPU, NPU, DDR, frequency fixing, and performance mode settings for the ArmSoM-Sige6

##### Fixed frequency
###### Change CPU frequency
The ArmSoM-Sige6 CPUs consist of 6 A55 + 2 A76 CPUs, divided into 3 groups managed separately. The nodes are:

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

The default is automatic frequency mode: schedutil (if you want to restore it, just set it to this mode)

###### Set manual frequency
```bash
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq
416000   //Check current frequency
armsom@armsom:~$ echo userspace | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 1612000 | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_setspeed > /dev/null  # Set the frequency to 1612000
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq  # Check if it's set up successfully
1612000
#
```
The other two sets of CPUs are set up in a similar way, just operate the corresponding nodes.

###### Change GPU frequency
###### GPU node path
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
The default is the automatic frequency conversion mode: simple_ondemand (to restore it, just set it to this mode).

###### Set manual frequency
```bash
armsom@armsom:~$ cat /sys/class/devfreq/1800000.gpu/cur_freq //Check current frequency
400000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/1800000.gpu/governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 600000000 | sudo tee /sys/class/devfreq/1800000.gpu/userspace/set_freq > /dev/null  # Set the frequency to 600,000,000
armsom@armsom:~$ cat /sys/class/devfreq/1800000.gpu/cur_freq  // Check if it's set up successfully
600000000
```
  **<font color='red'>Note: When setting the GPU frequency, you need to keep clicking or sliding the touchscreen (to refresh the GPU)</font>**

###### Change DDR frequency
###### DDR node path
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
The default is the automatic frequency mode: performance (if you want to restore it, just set it to this mode)

###### Set manual frequency 
```bash
armsom@armsom:~$ cat /sys/class/devfreq/a020000.dmcfreq/cur_freq // Check current frequency
2400000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/a020000.dmcfreq/governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 1200000000 | sudo tee /sys/class/devfreq/a020000.dmcfreq/userspace/set_freq > /dev/null  # Set the frequency to 1200000000
armsom@armsom:~$ cat /sys/class/devfreq/a020000.dmcfreq/cur_freq   // Check if the setup was successful
1200000000
```

###### Change NPU frequency
###### NPU's node path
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
The default is the automatic frequency mode: performance (if you want to restore it, just set it to this mode).

###### Set manual frequency 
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

##### Performance Mode

```bash
armsom@armsom:~$ echo performance | sudo tee /sys/devices/system/cpu/cpufreq/policy0/scaling_governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/1800000.gpu/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/a020000.dmcfreq/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/3600000.npu/governor > /dev/null
```

<span id="doc-section-6" className="armsom-section-anchor" />

## Product Certificate

### CE / FCC / RoHS

## Supply Statement

The ArmSoM-Sige6 will be produced at least until January 2036.

## Purchase Samples 
ArmSoM online shop: 
ArmSoM Aliexpress online shop: 

ArmSoM Taobao shop: https://item.taobao.com/item.htm?id=1091107450553

OEM&ODM, please contact: sales@armsom.org

## What do others say about the Sige6?


## Notes

:::caution [Electrostatic Protection]
1. Before handling the device, please ensure you wear an anti-static wrist strap or take electrostatic discharge measures to prevent damage to the development board.
2. Assembly should be performed in an electrostatic-safe environment, avoiding operations in dry and low-humidity conditions.
3. When not in use, store the device in an anti-static bag and keep it in a suitably temperature-controlled, low-humidity environment to prevent static electricity buildup.
4. When handling the device, avoid friction or collisions to prevent the generation of static electricity that could cause damage.
5. When holding the device, try to avoid direct contact with the chips on the mainboard to prevent static damage.
6. Do not plug or unplug wires or other devices while the device is operating to avoid damage from electrical surges.
7. When connecting or disconnecting the GPIO/MIPI expansion interfaces, make sure to turn off the power and disconnect the power cable to prevent damage from electrical current.

:::

:::danger [Heat Management]

Without effective cooling measures, the surface temperature of the main chip may exceed 60 degrees. When handling the device, please avoid direct contact with the SoC and surrounding power inductors to prevent burns. Ensure that the environment is well-ventilated during operation to prevent localized heat buildup, which could lead to overheating. Additionally, do not place the device in direct sunlight. See the [Sige6 variant of the ArmSoM Active Cooling Kit](./sige-active-cooling-kit#sige6) for matching mounting points, photos and installation guidance.

:::
