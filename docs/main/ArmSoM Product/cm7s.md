---
title: "ArmSoM CM7S | RK3588S Compute Module Documentation"
description: "ArmSoM CM7S is an RK3588S compute module for embedded AI and multimedia systems, with an 8-core CPU, up to 6 TOPS NPU performance, memory options and high-density carrier-board interfaces."
keywords: [ArmSoM CM7S, RK3588S compute module, system on module, embedded AI, carrier board]
sidebar_label: "CM7s"
sidebar_position: 5
slug: /armsom-cm7s
image: /img/cm/armsom-cm7s.jpg
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 5
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<ProductIntro model="cm7s" title="ArmSoM-CM7s Product Introduction" />

Let's get to know the ArmSoM-CM7s and ArmSoM-CM7s-IO in 5 minutes

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## CM7s Introduction

**ArmSoM-CM7s Core Board: compact in size, powerful in performance, built specifically for deep embedded scenarios.**
The board comes with the Rockchip RK3588S 8-core 64-bit flagship processor (4×Cortex-A76 @ 2.4GHz + 4×Cortex-A55 @ 1.8GHz), built on an advanced 8nm process, offering great computing power and excellent energy efficiency. It features an ARM Mali-G610 high-performance GPU, fully compatible with OpenGL ES 3.2, OpenCL 2.2, and Vulkan 1.2 graphics APIs. It also has a powerful 6 TOPS NPU, supporting INT4/INT8/INT16 mixed-precision computing, easily handling edge AI inference.

The module offers a variety of bus and expansion interfaces, supports eMMC flash memory of different capacities, and can be widely used in industrial IoT, edge computing, and smart devices.

![ArmSoM-CM7s](/img/cm/armsom-cm7s.jpg)

<div className="armsom-image-caption">ArmSoM-CM7s</div>


:::tip Rockchip RK3588s
Relying on a strong ecosystem and a variety of expansion accessories, ArmSoM can help users easily go from ideas to prototypes to mass production, making it an ideal creative platform for makers, dreamers, and hobbyists.
:::

:::tip
armsom-cm7s v1.1 CN2 pins 2 and 4 aren't working, will be fixed in the next v1.2 version
:::

### Key parameters

* **SOC**：Rockchip RK3588S (8nm LP process)
* **CPU**：8-core 64-bit（4×Cortex-A76@2.4GHz + 4×Cortex-A55@1.8GHz）
* **GPU**：ARM Mali-G610 3D GPU，supports OpenGL ES3.2 / OpenCL 2.2 / Vulkan 1.2
* **NPU**：6 TOPS computing power, supports mixed INT4/INT8/INT16 operations
* **RAM**：Supports 4GB/8GB/16GB/32GB LPDDR4/LPDDR4x
* **eMMC**：32/64/128/256GB eMMC
* **interface**：On-board 3×100-pin connector (DF40C-100DP-04V), supports multiplexed buses and control pins like Type-C/DP1.4, HDMI 2.1/eDP1.3, MIPI DPHY/CSI, USB 3.0/2.0, SATA III/PCIe 2.1 ×1, SDIO 3.0/RGMII, SDMMC, and I2C/I2S/UART/SPI/CAN/PWM/GPIO.
- **Module input voltage**: 4.0V recommended; must not exceed 5.5V
* **Size**：55 x 40 x 1.6 mm
* **Operating temperature**：0℃ ~ 80 ℃
- **Peak input current**: 3A
* **Output**: DC 3.3 V max. 600 mA and DC 1.8 V max. 600 mA
* **PCB size**：55 x 40 x 1.6 mm (L x W x H)

### Module power supply guidance {#module-power-supply}

| Item | Guidance |
| --- | --- |
| Recommended supply voltage | 4.0V DC |
| Input voltage ceiling | 5.5V; a ceiling that must not be exceeded, not the recommended operating voltage |
| Peak input current | 3A at the module input, excluding the carrier and peripherals |

**Can the module be powered directly from 5V?**

Use a regulated 4.0V supply as the design target rather than adopting 5V as the default. The PMIC input must not exceed 5.5V. DC-DC output error, startup overshoot or load transients can raise the input above this limit and damage the PMIC. Allow voltage margin instead of relying only on the nominal supply rating.

The supply must support the module’s 3A peak input current, with additional allowance for the carrier, peripherals and load transients. Check voltage, ripple and startup/load-switching overshoot at the module input. These values apply only to the module input; follow the separate specifications for carrier DC jacks, USB and peripheral supplies. Do not connect a carrier input such as 12V directly to module power pins.


### Module interfaces and multiplexed functions {#module-interfaces}

CM7s exposes display, camera, USB and storage expansion signals through its board-to-board connectors for custom carrier designs. The table below describes module signal capabilities; physical connector counts and available functions depend on the carrier hardware and software configuration.

| Interface category | Count and function | Notes |
| --- | --- | --- |
| Type-C / DisplayPort | 1 USB 3.0 / DP 1.4 signal group | The schematic lists 4-lane DP, Type-C USB and combined USB + 2-lane DP modes; availability depends on the carrier and software. |
| HDMI / eDP | 1× HDMI 2.1 or eDP 1.3 | Multiplexed alternatives, not two independent ports. |
| USB | Type-C USB 3.0 channel + 1 optional multiplexed USB 3.0 channel; 3× USB 2.0 | The Type-C channel is separate from high-speed expansion group 2 below. USB 2.0 comprises 1× OTG + 2× Host; do not double-count multiplexed functions or hub downstream ports. |
| SDMMC | 1× SDMMC | For storage expansion on the carrier. |
| SDIO / RGMII | SDIO 3.0 or RGMII | Multiplexed alternatives selected by the carrier design, not two independent interfaces. |
| MIPI D-PHY TX | 1× 4-lane + 1× 2-lane | Two transmit interfaces for display expansion. |
| MIPI D-PHY RX | 2× 2-lane | Two receive interfaces for camera expansion. |
| MIPI CSI RX | 1× 4-lane or 2× 2-lane | Alternative lane configurations selected according to camera wiring and configuration. |
| High-speed expansion group 1 | 1× SATA III or PCIe 2.1 ×1 | Select one function for this signal group. |
| High-speed expansion group 2 | 1× SATA III, PCIe 2.1 ×1 or USB 3.0 | Select one function for this signal group; the three alternatives are not simultaneously available ports. |

:::note Carrier design and interface multiplexing
“Or” indicates alternative functions within a signal group. Do not add these alternatives together as simultaneously available ports. The Type-C / DP channel also supports combined USB + DP lane configurations in the schematic, so it is not always a mutually exclusive choice. Type-C describes a connector form factor; DP and USB functions require the corresponding carrier circuitry. Confirm pin assignments, lane mappings and simultaneous-use combinations against the schematic, pin definitions and device tree configuration for the applicable hardware revision.
:::

<span id="doc-section-2" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## CM7s Hardware Info

### Hardware interface

![ArmSoM-CM7s-front & back](/img/cm/cm7s-interface.jpg)

<div className="armsom-image-caption">ArmSoM-CM7s-front &amp; back</div>


:::tip
- Designed as a board-to-board connector
:::

### ArmSoM CM7s vs Raspberry Pi CM5
Here's a comparison chart of the specs for the ArmSoM CM7s and the Raspberry Pi CM5:

| Specification                | ArmSoM CM7s                             | Raspberry Pi CM5               |
|------------------------------|-----------------------------------------|--------------------------------|
| **Processor**                | **RK3588S SoC**                         | Broadcom BCM2712               |
| **CPU Architecture**         | **Quad-core ARM Cortex-A76 & Quad-coreCortex-A55** | Quad-core ARM Cortex-A76   |
| **GPU**                      | **ARM Mali-G610 MP4**                   | VideoCore VII                  |
| **NPU**                      | **6 TOPS computing power**              | No built-in NPU                |
| **Memory**                   | **Supports up to 32GB LPDDR4X**          | 2GB, 4GB, 8GB, 16GB LPDDR4      |
| **Storage**                  | eMMC storage (optional capacity)        | eMMC storage (optional capacity) |
| **Display Output**           | HDMI 2.1 / eDP 1.3; USB 3.0 / DP 1.4 channel (including combined USB + DP modes) | 2x HDMI 2.0                    |
| **Video Resolution**         | **Supports 8K@60fps**                   | Supports 4K@60fps              |
| **Network Interface**        | GMAC signals exposed; RJ45 on CM7s-IO | 1x Gigabit Ethernet port       |
| **USB Ports**                | Type-C USB 3.0 + optional multiplexed USB 3.0; 3× USB 2.0 | 2xUSB3.0，1xUSB2.0             |
| **GPIO**                     | GPIO exposed through board-to-board connectors; 40-pin header on CM7s-IO | 40 pin GPIO                    |
| **Expandability**            | 1× SATA III / PCIe 2.1 ×1; 1× SATA III / PCIe 2.1 ×1 / USB 3.0 (multiplexed within each group) | 1x PCIe 2.0                    |
| **Camera Interface**         | 2× 2-lane D-PHY RX; CSI RX: 1× 4-lane or 2× 2-lane | 2x 4-channel MIPI CSI     |
| **Display Interface**        | MIPI D-PHY TX：1× 4-lane + 1× 2-lane | 2x 4-channel MIPI DSI     |
| **Power Input**              | 4.0V recommended; must not exceed 5.5V | 5V                          |
| **Dimensions**               | 55mm x 40mm                               | 55mm x 40mm                    |
| **Operating System Support** | Debian, Android, Ubuntu, Armbian, etc.    | Raspberry Pi OS, Ubuntu, etc.  |
| **Primary Use Cases**        | High-end tablets, edge computing, AI, cloud computing, AR/VR, smart security, smart home, and more  | Embedded systems, industrial control, AI/machine learning, digital signage, IoT, edge computing       |

### Product block diagram

![ArmSoM-CM7s-product](/img/cm/cm7s-product.png)

<div className="armsom-image-caption">ArmSoM-CM7s-product</div>


### Hardware Specs
<table>
    <thead>
        <tr>
            <th>Category</th>
            <th>Function</th>
      </tr>
    </thead>
    <tbody align="left">
    <tr>
            <th>SOC</th>
            <th><li>RockChip RK3588S</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3588S quad-core Cortex-A76 @ 2.4GHz and quad-core Cortex-A55 @ 1.8GHz, 8nm process</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>ARM Mali-G610 MP4 GPU</li><li>ARM Mali-G610 MP4 quad-core GPU, supports OpenGL ES 1.1/2.0/3.2, OpenCL 2.2, Vulkan 1.1/1.2, with a computing power of 450 GFLOPS</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS@INT8</li><li>Supports INT4, INT8, INT16, and FP16 mixed operations</li><li>Supports deep-learning frameworks: TensorFlow, PyTorch, Caffe, and more.</li></th>
        </tr>
         <tr>
            <th>VPU/Codec</th>
            <th><li>Hardware decoding: supports 8K@60fps (H.265/VP9/AVS2), 8K@30fps (H.264), and 4K@60fps (AV1).</li><li>Hardware encoding: 8K@30fps (H.265/H.264), with simultaneous encoding and decoding.</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>Integrated 48MP ISP, supports HDR and 3DNR</li></th>
        </tr>
        <tr >
            <th>RAM</th>
            <th><li>Supports 4GB/8GB/16GB/32GB LPDDR4/LPDDR4x</li></th>
        </tr>
        <tr >
            <th>Flash</th>
            <th><li>32GB/64GB/128GB/256GB eMMC</li><li>SDMMC signals exposed; the microSD socket is on the carrier</li><li>PCIe 2.1 ×1 signals exposed; CM7s-IO provides an M.2 Key M socket (PCIe 2.1 ×1)</li></th>
        </tr>
        <tr>
            <th>Display</th>
            <th><li>1× HDMI 2.1 or eDP 1.3; HDMI supports 8K@60Hz or 4K@120Hz</li><li>1 USB 3.0 / DP 1.4 signal group, including combined USB + DP modes; DP supports up to 8K@30Hz</li><li>MIPI D-PHY TX: 1× 4-lane + 1× 2-lane; MIPI DSI supports up to 4K@60Hz</li></th>
        </tr>
        <tr>
            <th>Camera</th>
            <th><li>MIPI D-PHY RX: 2× 2-lane</li><li>MIPI CSI RX: 1× 4-lane or 2× 2-lane</li><li>Up to 2.5Gbps per lane; available combinations depend on carrier wiring and software configuration</li></th>
        </tr>
        <tr>
            <th>Network</th>
            <th>
              <li>1x GMAC, providing RGMII/RMII interface output</li><li>SDIO 3.0 or RGMII: multiplexed signals selected according to the carrier design</li>
            </th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>Group 1: 1× SATA III or PCIe 2.1 ×1</li><li>Group 2: 1× SATA III, PCIe 2.1 ×1 or USB 3.0</li><li>Select one function within each multiplexed group</li></th>
        </tr>
         <tr>
            <th>USB</th>
            <th><li>Type-C USB 3.0 channel; 1 additional optional multiplexed USB 3.0 channel; 3× USB 2.0</li><li>The optional USB 3.0 channel shares high-speed expansion group 2 with PCIe / SATA; the Type-C channel is separate</li><li>Type-C / DP functionality depends on the carrier design</li></th>
        </tr>
        <tr>
            <th>Audio</th>
            <th><li>SPDIF_Tx x2</li><li>I2S x4</li><li>PDM x2</li></th>
        </tr>
         <tr>
            <th rowspan="3">Others</th>
            <th ><li>UART DEBUG x1</li><li>Fan-control and RTC-related signals exposed; fan connector, RTC IC and battery connector on CM7s-IO</li></th>
        </tr>
    </tbody>
</table>

### RK3588S Block Diagram
<details>
    <summary>
        RK3588S Block Diagram
    </summary>
    <img
  src="/img/sige/rk3588s.png"
  alt="rk3588S block diagram"
  className="session-details-live-video"/>
</details>

### Pin Definition

![ArmSoM-cm7s-pinlist](/img/cm/cm7s-pinlist.png)

<div className="armsom-image-caption">ArmSoM-cm7s-pinlist</div>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>ArmSoM-CM7s_Pinout</span>
</a>
<br/>

### hardware documentation

Get CM7s and CM7s-IO schematics, DXF files, and other hardware materials
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Google Drive link</span>
</a>

<br/>
<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>CM7s / CM7s-IO SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>CM7s / CM7s-IO 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>CM7s / CM7s-IO SMD</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📑</i>
        </div>
        <div class="content">
            <h2>Datasheet</h2>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>💡</i>
        </div>
        <div class="content">
            <h2>Case 3D</h2>
        </div>
    </div>
</a>
</div>
<br/>

<span id="doc-section-3" className="armsom-section-anchor" />

## CM7s-IO Introduction
The CM7s-IO is the IO board for the ArmSoM CM7s, measuring 100x79x41 mm. It's great for quickly evaluating the features of the ArmSoM CM7s platform, debugging peripheral drivers, and developing system prototypes. It can also serve as a reference hardware design for products like industrial gateways, edge AI inference terminals, and multimedia interactive devices, helping users smoothly transition from prototyping to mass deployment.

<span id="doc-section-4" className="armsom-section-anchor" />

## CM7s-IO Hardware Info

### Hardware Specs

The CM7s-IO board is an expansion board designed specifically for the CM7s computing module, aimed at helping with system and embedded board development.

- 1x HDMI output, 1x Type-C (DP) output
- 4× USB 3.0 Type-A (expanded by an RTS5411S USB hub and sharing its upstream link)
- Supports Gigabit Ethernet RJ45
- Firmware flashing and device mode via USB Type-C
- GPIO: 40-pin header
- Power connector: DC barrel jack for 12V power input
- Expansion: M.2 (M key, PCIe 2.1 ×1), microSD
- MIPI DSI: 1x 4-lane MIPI DSI, supports up to 4K@60fps (x4)
- MIPI CSI0: 1x 4-lane MIPI CSI, up to 2.5Gbps per lane
- MIPI CSI1: 1x 2-lane MIPI CSI, up to 2.5Gbps per lane
- Others: HPOUT, FAN, VRTC
- Dimensions: 100 x 79 x 1.6 mm (3.94 × 3.11 × 0.06 inches)
- Weight: 60g

### Hardware interface

![ArmSoM-CM7s-IO](/img/cm/cm7s-io-layout.png)

<div className="armsom-image-caption">ArmSoM-CM7s-IO</div>


:::tip
The CM7s-IO Board uses 12V DC power.
:::
### Pin Definition

<details id="board-40pin">
    <summary>
       40-PIN Socket
    </summary>


![ArmSoM CM7S 40Pin](/img/board-pinouts/cm7s-40pin.svg)

[Open full-size pinout](/img/board-pinouts/cm7s-40pin.svg)

Checked against the CM7S-IO V1.0 schematic. Numbers in the diagram are physical pins. NC means not connected; DNP means not populated. Alternate functions require matching system configuration; legacy GPIO numbers are not Linux gpiochip line offsets.

<div className='gpio_style'>

| GPIO number (legacy) | Function | Physical pin | Physical pin | Function | GPIO number (legacy) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| — | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V | — |
| 63 | GPIO1_D7 / PWM15_IR_M3 / UART1_CTSN_M1 / I2C8_SDA_M2 | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V | — |
| 62 | GPIO1_D6 / PWM14_M2 / UART1_RTSN_M1 / I2C8_SCL_M2 | <div className='green'>5</div> | <div className='black'>6</div> | GND | — |
| 39 | GPIO1_A7 / PWM3_IR_M3 / SPI2_CS0_M0 / PDM1_SDI0_M1 | <div className='green'>7</div> | <div className='green'>8</div> | UART2_TX_M0 / GPIO0_B5 / I2S1_MCLK_M1 / I2C1_SCL_M0 | 13 |
| — | GND | <div className='black'>9</div> | <div className='green'>10</div> | UART2_RX_M0 / GPIO0_B6 / I2S1_SCLK_M1 / I2C1_SDA_M0 | 14 |
| 130 | GPIO4_A2 / I2S1_LRCK_M0 / SPI0_CLK_M1 | <div className='green'>11</div> | <div className='green'>12</div> | GPIO3_B2 / UART2_RX_M2 / I2S2_SDI_M1 / PWM3_IR_M1 | 106 |
| 131 | GPIO4_A3 / UART0_TX_M2 | <div className='green'>13</div> | <div className='black'>14</div> | GND | — |
| 18 | GPIO0_C2 | <div className='green'>15</div> | <div className='green'>16</div> | GPIO1_A0 / UART6_RX_M1 / SPI4_MISO_M2 / I2C2_SDA_M4 | 32 |
| — | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | GPIO1_A1 / UART6_TX_M1 / SPI4_MOSI_M2 / I2C2_SCL_M4 | 33 |
| 42 | GPIO1_B2 / UART4_RX_M2 / SPI0_MOSI_M2 / PDM1_SDI3_M1 | <div className='green'>19</div> | <div className='black'>20</div> | GND | — |
| 41 | GPIO1_B1 / SPI0_MISO_M2 / PDM1_SDI2_M1 | <div className='green'>21</div> | <div className='green'>22</div> | GPIO1_B0 / SPI2_CS1_M0 / PDM1_SDI1_M1 | 40 |
| 43 | GPIO1_B3 / UART4_TX_M2 / SPI0_CLK_M2 / PDM1_CLK1_M1 | <div className='green'>23</div> | <div className='green'>24</div> | GPIO1_B4 / UART7_RX_M2 / SPI0_CS0_M2 / PDM1_CLK0_M1 | 44 |
| — | GND | <div className='black'>25</div> | <div className='green'>26</div> | GPIO1_B5 / UART7_TX_M2 / SPI0_CS1_M2 | 45 |
| 57 | GPIO1_D1 / SPI1_MOSI_M2 / UART6_RX_M2 / I2C7_SDA_M0 / PDM0_SDI1_M0 / I2S0_SDO2 / I2S0_SDI3 | <div className='green'>27</div> | <div className='green'>28</div> | GPIO1_D0 / SPI1_MISO_M2 / UART6_TX_M2 / I2C7_SCL_M0 / I2S0_SDO1 | 56 |
| 58 | GPIO1_D2 / SPI1_CLK_M2 / UART4_TX_M0 / PWM0_M1 / I2C1_SCL_M4 / PDM0_SDI2_M0 / I2S0_SDO3 / I2S0_SDI2 | <div className='green'>29</div> | <div className='black'>30</div> | GND | — |
| 59 | GPIO1_D3 / SPI1_CS0_M2 / UART4_RX_M0 / PWM1_M1 / I2C1_SDA_M4 / PDM0_SDI3_M0 / I2S0_SDI1 | <div className='green'>31</div> | <div className='green'>32</div> | GPIO4_B2 / CAN1_RX_M1 / PWM14_M1 / I2S1_SDO1_M0 / UART8_RTSN_M0 / SPI0_CS0_M1 / I2C7_SCL_M3 | 138 |
| 139 | GPIO4_B3 / CAN1_TX_M1 / PWM15_IR_M1 / I2S1_SDO2_M0 / UART8_CTSN_M0 / I2C7_SDA_M3 | <div className='green'>33</div> | <div className='black'>34</div> | GND | — |
| 52 | GPIO1_C4 / SPI4_CS1_M0 / PWM11_IR_M2 / I2C2_SDA_M3 / PDM0_CLK1_M0 | <div className='green'>35</div> | <div className='green'>36</div> | GPIO1_D5 / SPI1_CS1_M2 / PDM0_SDI0_M0 | 61 |
| 54 | GPIO1_C6 / PWM15_IR_M2 / I2C4_SDA_M4 / PDM0_CLK0_M0 | <div className='green'>37</div> | <div className='green'>38</div> | GPIO0_C4 / I2C4_SDA_M2 / PDM0_CLK1_M1 / UART0_RX_M0 / PWM2_M0 | 20 |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | GPIO0_C5 / I2S1_SDI0_M1 / I2C4_SCL_M2 / PWM4_M0 / UART0_TX_M0 | 21 |

</div>
</details>

<details>
    <summary>
        FAN
    </summary>
0.8mm connector (CN5)

|Pin |Assignment |   Description |
 :--------: | :---------: | :--------: | 
|1    | VCC5V0_DEVICE_S0 | 5V power output |
|2    | GND | GND | 
|3    | Switched return | Connected to the Q45 collector and controlled by FAN_PWM6_M0 through Q45/Q46; not a direct logic-level PWM pin |
</details>

<details>
    <summary>
        HPOUT
    </summary>
0.8mm connector (CN4)

|Pin        | Assignment  | Description|
|:--------: | :---------: | :--------:  | 
|1          | AOR         | Right channel      |
|2          | AOL         | Left channel      |
|3          | GND         | GND      |
</details>

<details>
    <summary>
        VRTC
    </summary>

0.8mm connector(J27)

|Pin        | Assignment  | Description|
 :--------: | :---------: | :--------: | 
|1          | +         | Positive electrode  |
|2          | -         | negative electrode  |
</details>

<span id="doc-section-5" className="armsom-section-anchor" />

## Getting started

<a href="#product-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>CM7s-IO User Manual</h2>
            <p>How to start using your CM7s Kit</p>
        </div>
    </div>
</a>

<span id="doc-section-6" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Development Materials

### SDK source code

<div class="cards">
<a href="https://github.com/ArmSoM/manifests" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>ArmSom-bsp </h2>
            <p>Building a Linux System</p>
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
            <p>Armbian Linux build framework</p>
        </div>
    </div>
</a>
<a href="https://github.com/ArmSoM/rockchip-kernel" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📗</i>
        </div>
        <div class="content">
            <h2>CM7s kernel</h2>
            <p>Improved Rockchip Linux</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/u-boot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>CM7s uboot</h2>
            <p>ArmSoM/u-boot</p>
        </div>
    </div>
</a>

<a href="/advanced-manual/rknn-llm" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📕</i>
        </div>
        <div class="content">
            <h2>RKNN-LLM</h2>
            <p>AI models to Rockchip chips</p>
        </div>
    </div>
</a>
</div>

### Cloud drive link
Google Drive links, including software information and hardware information:
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Google Drive link</span>
</a>

### Official mirror

ArmSoM provides the following official system images. Select the matching product folder and image version in the shared drive. [How do I flash a system image?](/getting-start/flash-img)📤📤

The following systems have been officially tested and verified by ArmSoM:

| Logo | Description | Download |
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 for CM7s-IO:** <br/>Debian 12 (Bookworm) system images. Open the matching product folder in the shared drive; available versions and desktop variants are listed there. | [Google Drive root folder](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS for CM7s-IO:** <br/>Ubuntu 22.04 LTS (Jammy Jellyfish) system images. Select the matching image in the product folder in the shared drive. | [Google Drive root folder](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Third-party mirror

| logo  | Description  | Download|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian for CM7s-IO:** <br/>  Armbian is a computing build framework that lets users create ready-to-use images with working kernels based on various single-board computer configurations. It provides a variety of pre-built images for some supported single-board computers, usually based on Debian or Ubuntu. | [Armbian Image](https://armbian.com/boards/armsom-cm7s-io) |

<span id="product-manual" className="armsom-section-anchor" />

## User Manual
### 1. Preparation for getting started

#### Tool Preparation

Prepare the kit’s power supply, then choose either onboard eMMC or microSD for boot. Select the other items for the way you plan to use the kit.

| Use case | What to prepare |
| --- | --- |
| Power the kit | CM7s + CM7s-IO V1.0 and a 12 V DC power adapter. Use a barrel plug with a 5.5 mm outer diameter that fits the jack’s 2.0 mm center pin. |
| Flash onboard eMMC | Connect the USB-C port on CM7s-IO to a computer with a USB-C data cable. Keep the board powered while flashing. |
| Boot from microSD | A microSD (TF) card of at least 8 GB, rated Class 10 or faster, and a card reader. |
| Local desktop | An HDMI monitor, matching video cable, keyboard and mouse. |
| Remote access over SSH | Configure the hostname, user account, network and SSH during initial setup. For a wired connection, add an Ethernet cable. |
| Camera | For four-lane OV13850, use [ArmSoM Camera Module 1](./armsom-camera-module1). For two-lane IMX219, use [Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) or [ArmSoM Camera Module 2](./armsom-camera-module2). |
| MIPI display | [Display 10 HD](./armsom-display-10-hd) |
| Optional peripherals | Wired 3.5 mm headphones. Use the onboard microphone for recording. |

ArmSoM has tested these SanDisk cards: 32 GB microSD for development, 32 GB dashcam/surveillance cards for continuous use, 8 GB Class 10, and 128 GB Class 10 microSDXC (48 MB/s).

#### Power supply

Connect the 12 V DC adapter to the centre-positive barrel jack on CM7s-IO.

#### Account needed to log in
| Username | Password
| :----: | :----: |
| root | root | 
| armsom | armsom | 

#### Accessory

The official accessories we designed for the ArmSoM-CM7s-IO are meant to help you get the best performance from your computer.

<div class="cards cards--two-column">
<a href="./armsom-display-10-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-10hd.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Display-10-hd</h2>
        <p>10.1-inch touchscreen display, can be used for interactive projects like entertainment systems and information dashboards.</p>
    </div>
</div>
</a>

<a href="./armsom-camera-module1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-camera-module1-real.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Camera-module1</h2>
        <p>The camera-module1 is compatible with the OV13850 and is a low-power camera module.</p>
    </div>
</div>
</a>

<a href="./armsom-camera-module2" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/camera-module2.webp')} alt="ArmSoM Camera Module 2 (IMX219)"/>
    </div>
    <div class="card-content">
        <h2>Camera Module 2</h2>
        <p>An 8-megapixel MIPI CSI-2 camera module with a Sony IMX219 sensor.</p>
    </div>
</div>
</a>

<a href="./sige-active-cooling-kit#cm5-cm7s" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/heatsinks/cm5-cm7s-front-optimized.webp')} alt="ArmSoM Active Cooling Kit · CM5 / CM7S" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>ArmSoM Active Cooling Kit</h2>
        <p>Heatsink and fan kit for CM5 / CM7S.</p>
    </div>
</div>
</a>
</div>

### 2. Flashing Options {#2-choose-burning-method}

<FlashOptions model="cm7s" />

## Interface and Performance Tests {#interface-performance-tests}

### 3. Interface Usage

If this is your first time using the CM7s Kit, please get familiar with the products first. [CM7s Hardware interface](./armsom-cm7s#hardware-interface) and [CM7s-IO Hardware interface](./armsom-cm7s#hardware-interface-1)，so that you can better understand the following content.

#### 3.1 Debugging Serial Port

Connect the USB-to-TTL adapter (CH340) to the 40-pin header on the CM7s-IO. Cross TX and RX and connect GND to GND.

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![CM7s-IO debug UART wiring. Connect pin 6 (GND) to GND, pin 8 (TX) to RX and pin 10 (RX) to TX.](/img/cm/cm-io-debug-uart.svg)

<figcaption>With the RESET button on the left, the right column is numbered 2, 4, 6, 8, 10 and so on from the top.</figcaption>
</figure>

:::tip
Serial Communication Parameters
- Baud rate: 1500000
- Data bits: 8
- Stop bits: 1
- Parity: None
- Flow control: None
:::

#### 3.2 Ethernet Port

1. First, plug one end of the Ethernet cable into the ArmSoM-CM7s-IO's Ethernet port, and plug the other end into the router, making sure the network is working properly.
2. Once the system starts, it will automatically assign an IP address to the Ethernet card via DHCP, with no other configuration needed.
3. On the ArmSoM-CM7s Linux system, the command to check the IP address is shown below, where end1 is the name of the Ethernet device.

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host noprefixroute
       valid_lft forever preferred_lft forever
2: dummy0: <BROADCAST,NOARP> mtu 1500 qdisc noop state DOWN group default qlen 1000
    link/ether 46:fc:71:98:e2:45 brd ff:ff:ff:ff:ff:ff
3: end1: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether d6:3c:08:0f:a4:05 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.156/24 brd 192.168.1.255 scope global dynamic noprefixroute end1
       valid_lft 43188sec preferred_lft 43188sec
    inet6 fd45:d3b4:e549::8a2/128 scope global dynamic noprefixroute
       valid_lft 43186sec preferred_lft 43186sec
    inet6 fd45:d3b4:e549:0:54c0:d3b4:6f75:62be/64 scope global dynamic noprefixroute
       valid_lft 5386sec preferred_lft 2686sec
    inet6 fe80::aeef:d7f3:1189:902b/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```
After the CM7s starts up, there are three ways to check the IP address:

- Connect an HDMI monitor, log into the system, and use the terminal to enter the `ip a` command to check the IP address.
- Connect a [debug serial port](./armsom-cm7s#31-debugging-serial-port) and use the terminal to enter the `ip a` command to check the IP address.
- If you do not have a debug serial port or an HDMI monitor, you can also check the IP address of the CM7s Kit's Ethernet port through the router's management interface. However, sometimes the IP address may not be visible on the router. If the IP address is not visible, troubleshoot as follows:
    - First, check if the Linux system has started normally. If the green light on the CM7s Kit is steady, it has generally started correctly.
    - Check if the Ethernet cable is securely connected, or try a different cable.
    - Try using a different router, as issues have been encountered where routers cannot properly assign IP addresses or the assigned IP address does not show up on the router.
    - If no other router is available, you will need to connect an HDMI monitor or use a debug serial port to check the IP address.

:::tip
Note that DHCP automatic IP assignment on the CM7s does not require any configuration.
:::

4. Use the ping utility to check network connectivity.

The following command tests network connectivity. You can stop ping by pressing Ctrl+C.
```bash
armsom@armsom:~$ sudo ping -I end1 www.baidu.com
PING www.wshifen.com (103.235.46.96) from 192.168.1.156 end1: 56(84) bytes of data.
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=1 ttl=44 time=311 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=2 ttl=44 time=311 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=3 ttl=44 time=312 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=5 ttl=44 time=312 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=6 ttl=44 time=311 ms
^C
--- www.wshifen.com ping statistics ---
6 packets transmitted, 5 received, 16.6667% packet loss, time 5021ms
rtt min/avg/max/mdev = 311.040/311.447/311.866/0.296 ms
```
:::tip
Only regular users need to use sudo; root does not.
:::

#### 3.3 HDMI

CM7s-IO supports HDMI up to 8Kp60.

1. Connect the CM7s-IO to an HDMI monitor using an HDMI cable.
2. After booting Linux, image output on the HDMI monitor indicates that the HDMI port is working properly.

:::tip
Note: Although many laptops have an HDMI port, it is usually output-only and does not support HDMI input. This means the HDMI output of another device cannot be displayed on the laptop screen.
Before connecting the development board's HDMI output to a laptop, make sure the laptop supports HDMI input.
If there is no HDMI display, first check whether the installed system includes a desktop environment. A server version displays only the terminal.
:::

##### HDMI-to-VGA Display Test
1. Prepare the following accessories:
- HDMI-to-VGA adapter
- A VGA cable and a monitor with a VGA port

2. The HDMI-to-VGA display test is shown below.

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip
When using HDMI-to-VGA display output, no settings are required on the CM7s Kit or in Linux; the development board's HDMI output only needs to work properly. If the test fails, check the HDMI-to-VGA adapter, VGA cable, and monitor.
:::

#### 3.4 DP Display (Type-C)

The Type-C port on CM7s-IO supports DisplayPort (DP) video output. To connect a monitor with a Type-C video input, use a full-featured USB-C to USB-C cable that supports DP Alt Mode video transmission. A charging-only USB-C cable cannot carry video.

For a monitor with a standard DisplayPort input, use a USB-C to DisplayPort video cable that supports output from a USB-C DP Alt Mode source to a DP monitor.

#### 3.5 USB

##### Testing with a USB Mouse or Keyboard
1. Connect a USB keyboard to a USB port on the CM7s.
2. Connect the CM7s to an HDMI monitor.
3. If the mouse or keyboard can operate the system normally, the USB port is working properly (a mouse can only be used with a desktop system).

##### Testing with a USB Storage Device
1. First, connect a USB flash drive or USB external hard drive to a USB port on the ArmSoM-CM7s.
2. Run the following command. If an `sdX` device appears in the output, the USB drive has been detected successfully.
```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0   30720000 sda
   8        1   30718976 sda1
```
3. Use the `mount` command to mount the USB drive under `/mnt`, then you can view its files.

```bash
armsom@armsom:~$ mkdir -p /test
armsom@armsom:~$ sudo mount /dev/sda1 /test/
mount: /test: /dev/sda1 already mounted on /test.
```

4. After mounting, use `df -h` to view the USB drive's capacity usage and mount point.

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda1        30G   64K   30G   1% /test
```

##### USB Camera {#cm7s-usb-camera}

1. Connect a UVC-compatible USB camera to a USB host port on CM7s-IO.

2. Use `v4l2-ctl --list-devices` to find your USB camera's capture node. This example uses `/dev/video40`.
```bash
v4l2-ctl --list-devices
v4l2-ctl -d /dev/video40 --list-formats-ext
```

In a desktop session, use the following command to preview with hardware decoding. This example uses the `/dev/video40` capture node.

```bash
gst-launch-1.0 v4l2src device=/dev/video40 \
  ! 'image/jpeg,width=1920,height=1080,framerate=30/1' \
  ! jpegparse ! mppjpegdec format=NV12 dma-feature=true \
  ! glimagesink sync=false
```

![usb-camera](/img/general-tutorial/usb-camera.webp)

<div className="armsom-image-caption">usb-camera</div>

#### 3.6 M.2 Key M

The CM7s-IO provides an M.2 Key M connector:

- There is an M.2 Key M connector on the back of the product. The board has a standard M.2 2280 mounting hole for an M.2 2280 NVMe SSD.  
  **<font color='red'>Note: This M.2 interface does not support M.2 SATA SSDs.</font>**

After connecting the NVMe device, try mounting it to a newly created directory. A successful mount indicates that it is working.
```
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ sudo mount /dev/nvme0n1 temp
```

#### 3.7 Micro SD card slot

The CM7s-IO has a standard onboard microSD card slot, primarily used as a system boot drive or for additional storage.

1. To use an SD card as the system boot drive, insert the prepared bootable SD card into the Micro SD card slot before powering on the board.
The CM7s will boot from the SD card first.

2. To use the SD card for additional storage, follow the steps below. First, check the log messages generated when the SD card is inserted:
```bash
armsom@armsom:~$ [  293.228591] mmc_host mmc1: Bus speed (slot 0) = 148500000Hz (slot req 150000000Hz, actual 148500000HZ div = 0)
[  293.309039] dwmmc_rockchip fe2c0000.mmc: Successfully tuned phase to 155
[  293.309114] mmc1: new ultra high speed SDR104 SDHC card at address 0001
[  293.310505] mmcblk1: mmc1:0001 ASTC 7.44 GiB
[  293.326321]  mmcblk1: p1 p2
```
The output shows that the system has detected the inserted SD card (`mmcblk1`, capacity 7.44 GiB, with partitions `p1` and `p2`). Next, check the SD card device information.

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
The filesystem partition is `/dev/mmcblk1p2`. Mount the SD card as follows:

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

#### 3.8 Audio

Plug wired 3.5 mm headphones into CN4 on the CM7S-IO. Recording uses the onboard microphone at J9.

The system configures the onboard analog sound card at boot. The commands below select it by card ID.

##### 1. List sound cards {#1-view-the-systems-sound-cards}

```bash
aplay -l
arecord -l
```

Find `rockchipes8388` in the playback device list. Card numbers can change between boots.

##### 2. Test the left and right channels {#2-configure-audio-controls}

The first command tests each channel once. The second plays a right-channel sample. You can replace the path with your own WAV file.

```bash
speaker-test -D plughw:CARD=rockchipes8388,DEV=0 -c 2 -t wav -l 1
aplay -D plughw:CARD=rockchipes8388,DEV=0 /usr/share/sounds/alsa/Front_Right.wav
```

##### 3. Record audio {#3-record-audio}

Speak into the microphone for five seconds.

```bash
arecord -D plughw:CARD=rockchipes8388,DEV=0 -f S16_LE -r 48000 -c 2 -d 5 /tmp/mic.wav
```

##### 4. Play back the recording {#4-play-audio}

```bash
aplay -D plughw:CARD=rockchipes8388,DEV=0 /tmp/mic.wav
```

#### 3.9 40 PIN

The CM7s provides a 40-pin GPIO header that is compatible with most commonly available sensor applications.

##### Using wiring-armbian

Download the wiringOP source code to the development board: [wiring-armbian](https://github.com/ArmSoM/wiring-armbian)

- After downloading the wiringOP source code, build and install it by running the following commands:
```bash
armsom@armsom:~$ cd wiring-armbian/
armsom@armsom:~$ chmod +x build
armsom@armsom:~$ sudo ./build
```

- After the build completes, edit `/etc/armbian-release`, change the board name to `'armsom-cm7s'`, then save and exit.
```bash
armsom@armsom:~$ sudo vi /etc/armbian-release
BOARD=armsom-cm7s
```

- The output of the `gpio readall` test command is shown below.
```bash
 armsom@armsom:~$ sudo gpio readall
 +------+-----+----------+--------+---+  ArmSoM-CM7s +---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 |      |     |     3.3V |        |   |  1 || 2  |   |        | 5V       |     |      |
 |   63 |   0 | I2C8_SDA | (null) | 0 |  3 || 4  |   |        | 5V       |     |      |
 |   62 |   1 | I2C8_SCL | (null) | 0 |  5 || 6  |   |        | GND      |     |      |
 |   39 |   2 | GPIO1_A7 |     IN | 1 |  7 || 8  | 1 | ALT10  | UART2_TX | 3   | 13   |
 |      |     |      GND |        |   |  9 || 10 | 1 | ALT10  | UART2_RX | 4   | 14   |
 |  130 |   5 | GPIO4_A2 |     IN | 0 | 11 || 12 | 1 | IN     | GPIO3_B2 | 6   | 106  |
 |   13 |   7 | GPIO4_A3 |  ALT10 | 1 | 13 || 14 |   |        | GND      |     |      |
 |   18 |   8 | GPIO0_C2 |     IN | 1 | 15 || 16 | 0 | IN     | UART6_RX | 9   | 32   |
 |      |     |     3.3V |        |   | 17 || 18 | 0 | IN     | UART6_TX | 10  | 33   |
 |   42 |  11 | SPI_MOSI |     IN | 0 | 19 || 20 |   |        | GND      |     |      |
 |   41 |  12 | SPI_MISO |     IN | 0 | 21 || 22 | 1 | IN     | GPIO1_B0 | 13  | 40   |
 |   43 |  14 | SPI_SCLK |     IN | 0 | 23 || 24 | 1 | IN     | SPI0_CS0 | 15  | 44   |
 |      |     |      GND |        |   | 25 || 26 | 1 | IN     | SPI0_CS1 | 16  | 45   |
 |   57 |  17 | I2C7_SDA | (null) | 0 | 27 || 28 | 0 | (null) | I2C7_SCL | 18  | 56   |
 |   58 |  19 | UART4_TX | (null) | 0 | 29 || 30 |   |        | GND      |     |      |
 |   59 |  20 | UART4_RX | (null) | 0 | 31 || 32 | 1 | IN     | PWM14_M1 | 21  | 138  |
 |  139 |  22 |  CAN1_TX |     IN | 1 | 33 || 34 |   |        | GND      |     |      |
 |   52 |  23 | GPIO1_C4 |  ALT11 | 1 | 35 || 36 | 0 | (null) | GPIO1_D5 | 24  | 61   |
 |   54 |  25 | GPIO1_C6 |     IN | 1 | 37 || 38 | 1 | IN     | UART0_RX | 26  | 20   |
 |      |     |      GND |        |   | 39 || 40 | 1 | IN     | UART0_TX | 27  | 21   |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+  ArmSoM-CM7s +---+--------+----------+-----+------+
```

- Set the GPIO pin to output mode. The argument is the wPi number corresponding to the pin.

```bash
armsom@armsom:~$ sudo gpio mode 5 out
```

- Read the current logic level of the corresponding pin.
```bash
armsom@armsom:~$ sudo gpio read 5
0
```

- Set the GPIO pin to output a high level. Then measure the pin voltage with a multimeter; a reading of 3.3 V indicates success.

```bash
armsom@armsom:~$ sudo gpio write 5 1
armsom@armsom:~$ sudo gpio read 5
1
```

- Set the GPIO pin to output a low level. Then measure the pin voltage with a multimeter; a reading of 0 V indicates success.
```bash
armsom@armsom:~$ sudo gpio write 5 0
armsom@armsom:~$ sudo gpio read 5
0
```

- Other pins can be configured in the same way; simply change the wPi number to the number corresponding to the desired pin.

#### 3.10 RGB LED

The CM7s has a user LED (green) and a power indicator LED (red).

- User LED
  By default, it acts as a heartbeat LED and can be controlled by the user.

- Power Indicator LED
  By default, a steadily lit LED indicates that the system is operating normally.

The user LED can be controlled with the following commands.

```bash
armsom@armsom:~$ echo 0 > /sys/class/leds/led-green-usr/brightness (off)
armsom@armsom:~$ echo 1 > /sys/class/leds/led-green-usr/brightness (on continuously)
armsom@armsom:~$ echo heartbeat > /sys/class/leds/led-green-usr/trigger (restore heartbeat mode)
```

#### 3.11 RTC

- The CM7s integrates an **LK8563S** RTC chip. The CM7s-IO also has an onboard VRTC connector for an RTC battery.

```bash
armsom@armsom:~$ sudo dmesg | grep -w rtc
[    2.024480] rtc-hym8563 6-0051: rtc information is invalid
[    2.032951] rtc-hym8563 6-0051: registered as rtc0
[    2.033959] rtc-hym8563 6-0051: setting system clock to 2021-01-01T12:00:00 UTC (1609502400)
```

- Locate `rtc0`, then use the following commands to set the system time and synchronize it with `rtc0`.

```bash
// Read the current time from the RTC chip
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 07:26:02.198445+08:00

// View the current system time
armsom@armsom:~$ date
Tue Apr 28 07:26:38 AM CST 2026

// Set the system time
armsom@armsom:~$ sudo date -s "2026-10-12 10:30:00"
Mon Oct 12 10:30:00 AM CST 2026

// Write the current system time to the RTC
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0

// Read the RTC chip's time again
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-10-12 10:30:45.494092+08:00
```

- If an RTC battery is connected, power off and restart the CM7s, then check the RTC time. The following command should show that the RTC retains the time set above (as if it had not lost power).
- If no RTC battery is connected, the following command will show that the time has reset because the RTC lost power and its data.

```bash
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 07:26:02.198445+08:00
```

#### 3.12 MIPI-CSI {#312-mipi-csi}

| Port | Camera module | Sensor resolution and frame rate |
| --- | --- | --- |
| MIPI-CSI0 · CAM0 (J25) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#cm7s-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (crop)<br/>640×480 @ 30 fps |
| MIPI-CSI0 · CAM0 (J25) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#cm7s-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (crop)<br/>640×480 @ 30 fps |
| MIPI-CSI1 · CAM1 (J12) | [ArmSoM Camera Module 1 (OV13850)](#ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |

:::caution Caution

**Power off before connecting or disconnecting the ribbon cable.** Select the overlay by the IMX219’s actual I²C address. Some ArmSoM modules also use `0x10`.

:::

<span id="enable-camera-configuration" className="armsom-section-anchor" />

**Enable the camera from the command line (all systems)**

In the boot configuration file, remove the leading `#` from the line for your port and module. Comment out the other camera entries for that port.

```bash
sudo nano /boot/uEnv/uEnvarmsom-cm7s-io.txt
```

```ini
# MIPI-CSI0 · CAM0 (J25)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-raspberry-cam-v2-imx219-cs0-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-armsom-cam-m2-imx219-cs0-overlay.dtbo

# MIPI-CSI1 · CAM1 (J12)
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-armsom-cam-m1-ov13850-cs1-overlay.dtbo
```

**Graphical menu · ArmSoM OS only**

Run `sudo armsom-overlay` in a terminal. Use ↑/↓ and Space to clear the old selection and select the new module on the same port. Press Esc, select **OK** in **Review**, and press Enter. See the [overlay guide](/advanced-manual/overlay#menu-config).

After saving with either method, run `sudo reboot`. If the overlay is missing, update the kernel and device tree files for your board.

<span id="check-cameras-and-device-nodes" className="armsom-section-anchor" />

<span id="camera-list" className="armsom-section-anchor" />

**Find cameras and video nodes**

```bash
armsom-camera list
```

Match the camera and connector to `/dev/videoN` and substitute that node in the commands below.

<span id="tools-and-the-3a-service" className="armsom-section-anchor" />

<details>
<summary>Install camera tools if needed</summary>

Run these commands if `gst-launch-1.0` is missing.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

Capture photos and video on desktop or Server images. Preview requires a desktop. Press `Ctrl+C` to exit. Stop all capture before changing modes.

##### MIPI-CSI0 · J25 {#cm7s-io-csi-imx219}

###### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#imx219-camera}

[Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) · [ArmSoM Camera Module 2](/armsom-camera-module2)

**Default at startup · 3280×2464 @ 15 fps**

**Capture a JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=30 ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=imx219.jpg
```

**Record about 10 seconds of H.264 video (MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=150 ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219.mp4
```

**Desktop preview (window size: 820×616)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    videoscale ! video/x-raw,width=820,height=616 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>Switch to 1920×1080 @ 30 fps</summary>

```bash
sudo armsom-camera set --camera imx219 --size 1920x1080 --fps 30
armsom-camera status --camera imx219
```

**Capture a JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=imx219-1080p.jpg
```

**Record about 10 seconds of H.264 video (MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219-1080p.mp4
```

**Desktop preview (window size: 960×540)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    videoscale ! video/x-raw,width=960,height=540 ! \
    videoconvert ! ximagesink sync=false
```

| IMX219 | Command |
| --- | --- |
| 1640×1232 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 1640x1232 --fps 30` |
| 640×480 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 640x480 --fps 30` |

**Restore the default mode**

```bash
sudo armsom-camera reset --camera imx219
```

</details>

<details>
<summary>MJPEG / AVI · 1920×1080 @ 30 fps</summary>

```bash
sudo armsom-camera set --camera imx219 --size 1920x1080 --fps 30
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    videoconvert ! jpegenc ! avimux ! filesink location=imx219.avi
sudo armsom-camera reset --camera imx219
```

</details>

##### MIPI-CSI1 · J12 {#cm7s-io-csi-ov13850}

###### ArmSoM Camera Module 1 (OV13850) {#ov13850-camera}

[ArmSoM Camera Module 1](/armsom-camera-module1)

**Default at startup · 2112×1568 @ 30 fps**

Auto exposure can reduce the actual frame rate, so recording the same number of frames may take longer.

**Capture a JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850.jpg
```

**Record H.264 video (MP4, 300 frames)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    mpph264enc ! h264parse ! mp4mux ! filesink location=ov13850.mp4
```

**Desktop preview (window size: 1056×784)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videoscale ! video/x-raw,width=1056,height=784 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>Switch to 4224×3136 @ 7.5 fps</summary>

```bash
sudo armsom-camera set --camera ov13850 --size 4224x3136 --fps 7.5
armsom-camera status --camera ov13850
```

**Capture a JPEG**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=15 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850-full.jpg
```

**Record about 10 seconds of H.264 video (MP4)**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=75 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    mpph264enc level=60 ! h264parse ! mp4mux ! filesink location=ov13850-full.mp4
```

**Desktop preview (window size: 1056×784)**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    videoscale ! video/x-raw,width=1056,height=784 ! \
    videoconvert ! ximagesink sync=false
```

**Restore the default mode**

```bash
sudo armsom-camera reset --camera ov13850
```

</details>

<figure className="armsom-doc-figure">

![armsom-camera-module-1](/img/general-tutorial/armsom-camera-module-1.webp)

<figcaption>armsom-camera-module-1</figcaption>
</figure>

##### Preview Both Cameras Simultaneously

Download the [CM7s dual-window preview script](/files/cm7s-dual-camera-preview.py) to the board. In a local desktop terminal, enter its directory and run:

```bash
sudo apt-get install -y python3-gi gir1.2-gtk-3.0 gir1.2-gstreamer-1.0 gir1.2-gst-plugins-base-1.0
sudo systemctl restart rkaiq_3A.service
python3 cm7s-dual-camera-preview.py
```

The script targets a 1920×1080 screen, with IMX219 on the left and OV13850 on the right. Each ISP output is 640×480, scaled proportionally to 960×720 without cropping. Update the camera list if node numbers differ. Press `Ctrl+C` to exit.

Dual-camera preview example:

![CM7s IMX219 and OV13850 simultaneous preview](/img/cm/cm7s-dual-camera-preview.webp)

:::tip

On the Debian 12 desktop, you can also select cameras and modes in Cheese and guvcview. See [ArmSoM Camera Applications](/advanced-manual/armsom-camera).

:::

#### 3.13 MIPI DSI

The CM7s MIPI-DSI interface supports resolutions up to 2K@60Hz.

1. Connect the ribbon cable as shown below.

![cm5-io-display-10-hd](/img/cm/cm5-io-display-10-hd.png)

<div className="armsom-image-caption">cm5-io-display-10-hd</div>


2. The Linux image does not enable the MIPI LCD configuration by default. To use a MIPI LCD, enable it manually.

```bash
armsom@armsom:~$ sudo nano /boot/uEnv/uEnvarmsom-cm7s-io.txt
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-display-1200x1900-10.1hd-overlay.dtbo
```
Uncomment this line, save and exit, then reboot. The LCD should light up.

<span id="cm7s-certificates" className="armsom-section-anchor" />

## Product Certificate

### CE / FCC / RoHS

![ArmSoM-CM7S CE certificate, FCC Supplier’s Declaration of Conformity and RoHS certificate](/img/cm/cm7s-ce-fcc-rohs.webp)

<div className="armsom-image-caption">cm7s-ce-fcc-rohs</div>

## Supply Statement

ArmSoM-CM7s will be produced at least until August 2034.

## Purchase Samples

ArmSoM Official Website: [https://www.armsom.org/product-page/cm7s](https://www.armsom.org/product-page/cm7s)

ArmSoM Official AliExpress Store: [https://aliexpress.ru/item/1005013244630755.html?gatewayAdapt=glo2rus&sku_id=12000060657514869](https://aliexpress.ru/item/1005013244630755.html?gatewayAdapt=glo2rus&sku_id=12000060657514869) 

ArmSoM Official Taobao Store: [https://item.taobao.com/item.htm?id=1074292029401](https://item.taobao.com/item.htm?id=1074292029401)

For OEM & ODM, please contact: sales@armsom.org

## Expert Perspective

<!-- - [itsfoss ArmSoM-CM5](https://itsfoss.com/armsom-cm5)：ArmSoM CM7s Powerful Replacement for Raspberry Pi CM4
- [Technically Unsure](https://www.youtube.com/watch?v=pfsBDO3XehA&list=PLtGrcSFVfrfRbFqx8nbtYvVVwbHp_Nza4): ArmSoM CM5 | Can it outperform Raspberry Pi CM5?
- [Platima Tinkers](https://www.youtube.com/watch?v=p55ehXBBLPE): ArmSoM CM5 review: an RK3576 compute module with true CM4 compatibility
- [sbc compare](https://sbc.compare/83-armsom-cm5-8gb): CM5  Benchmark Comparison on sbc.compare -->

## User Case

<!-- - [edge machine learning](https://www.armsom.org/post/accelerating-conservation-science-with-armsom-cm5-som): edge machine learning -->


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

Without effective cooling measures, the surface temperature of the main chip may exceed 60 degrees. When handling the device, please avoid direct contact with the SoC and surrounding power inductors to prevent burns. Ensure that the environment is well-ventilated during operation to prevent localized heat buildup, which could lead to overheating. Additionally, do not place the device in direct sunlight. It is recommended to choose between the official [dedicated heatsink](./sige-active-cooling-kit#cm5-cm7s), or third-party cooling kits based on specific usage conditions to ensure optimal cooling performance.

:::
