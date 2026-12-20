---
title: "ArmSoM CM5 | RK3576 Compute Module Documentation"
description: "ArmSoM CM5 is an RK3576 compute module for custom embedded products, combining an 8-core CPU, up to 6 TOPS NPU performance, multimedia processing and carrier-board design support."
keywords: [ArmSoM CM5, RK3576 compute module, system on module, embedded AI, custom carrier board]
sidebar_label: "CM5"
sidebar_position: 5
slug: /armsom-cm5
image: /img/cm/cm5.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<ProductIntro model="cm5" title="Product Introduction: ArmSoM-CM5" />

Get to know the ArmSoM-CM5 in 5 minutes.

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## CM5 Overview {#overview}

The ArmSoM-CM5 is a compute module powered by the Rockchip RK3576 second-generation 8nm high-performance AIOT platform. It integrates a quad-core Cortex-A72 @ 2.2GHz and a quad-core Cortex-A53 @ 1.8GHz, along with a dedicated NEON co-processor, a 6 TOPS NPU, and supports up to 16GB of large memory. It supports 4K video encoding and decoding, features a rich set of interfaces, and supports various operating systems.

![ArmSoM-CM5](/img/cm/cm5.png)

<div className="armsom-image-caption">ArmSoM-CM5</div>


:::tip Rockchip RK3576
- [ArmSoM-Sige5](./armsom-sige5) Single Board Computer;
- [ArmSoM-CM5](./armsom-cm5) RK3576 CM5 Compute Module, [ArmSoM-CM5-IO](#cm5-io) CM5 companion IO board;

Leveraging a robust ecosystem and a variety of expansion accessories, ArmSoM helps users easily transition from concept to prototype to mass production, making it an ideal creative platform for makers, dreamers, and hobbyists.
:::

:::tip
There's a problem with Pin 21 on the ArmSoM-CM5 v1.2 not working properly, but it has been fixed in v1.3. The boards currently on sale and those to be released are all v1.3 or higher, so you can buy and use them with confidence. We will also launch the CM5 v2.0 (LPDDR4X version) later to accommodate different memory price points.
:::

### Key Specifications

- **SOC:** Rockchip RK3576
- **CPU:** Integrates quad-core Cortex-A72 @ 2.2GHz, quad-core Cortex-A53 @ 1.8GHz, and a dedicated NEON co-processor.
- **GPU:** ARM Mali G52 MC3 GPU.
- **NPU:** Up to 6 TOPS (INT8) computing power, supporting INT4/INT8/INT16 mixed precision computation.
- **VPU/Video Codec:**
  - **Decoding:** Supports H.264, H.265, VP9, AV1, and AVS2 up to 8K@30fps or 4K@120fps, and high-quality JPEG decoding up to 4K@60fps.
  - **Encoding:** Supports H.264 and H.265，JPEG up to 4K@60fps.
- **RAM:** 2/4/8/16GB 32bit LPDDR5 (V1.3) / LPDDR4X (V2.0), with RK3576 supporting up to 16GB.
- **Flash:** 32/64/128GB eMMC.
- **WIFI/BT**:  Onboard IEEE 802.11a/b/g/n/ac/ax WIFI6 and BT5.3 [syn43752](https://www.synaptics.com/products/wireless/syn43752-wi-fi-bluetooth-combo)
- **Module input voltage**: 4.0V recommended; must not exceed 5.5V. Peak input current: 3A.
- **Operating Temperature:** 0℃ ~ 80℃
- **Weight:** 12g
- **Dimensions:**
    - CM5: 55 x 40 mm x 4.9mm
    - CM5-IO: 100 x 80 x 29 mm (3.94 x 3.15 x 1.14 inches)

### Module power supply guidance {#module-power-supply}

| Item | Guidance |
| --- | --- |
| Recommended supply voltage | 4.0V DC |
| Input voltage ceiling | 5.5V; a ceiling that must not be exceeded, not the recommended operating voltage |
| Peak input current | 3A at the module input, excluding the carrier and peripherals |

**Can the module be powered directly from 5V?**

Use a regulated 4.0V supply as the design target rather than adopting 5V as the default. The PMIC input must not exceed 5.5V. DC-DC output error, startup overshoot or load transients can raise the input above this limit and damage the PMIC. Allow voltage margin instead of relying only on the nominal supply rating.

The supply must support the module’s 3A peak input current, with additional allowance for the carrier, peripherals and load transients. Check voltage, ripple and startup/load-switching overshoot at the module input. These values apply only to the module input; follow the separate specifications for carrier DC jacks, USB and peripheral supplies. Do not connect a carrier input such as 12V directly to module power pins.

The CPU stress-test currents in the table are measurements under those test conditions, not peaks for every workload. The module supply must still support a 3A peak input current.


<span id="doc-section-2" className="armsom-section-anchor" />

## Getting started

<a href="#cm5-io-getting-started" class="card-link">
    <div class="card">
        <div class="icon">
            <i>✈️</i>
        </div>
        <div class="content">
            <h2>CM5 User Manual</h2>
            <p>How to start using your CM5 Module</p>
        </div>
    </div>
</a>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## CM5 Hardware {#hardware}

### Hardware Interface

![ArmSoM-CM5-front & back](/img/cm/armsom-cm5-front&back1.jpg)

<div className="armsom-image-caption">ArmSoM-CM5-front &amp; back</div>

![ArmSoM-CM5-rpi-cm4-io](/img/cm/cm5-rpi-cm4-io.png)

<div className="armsom-image-caption">ArmSoM-CM5-rpi-cm4-io</div>


:::tip
- Designed as a board-to-board connector.
- Due to the RK3576 chip's PIN limitations, it supports only 1 HDMI and 1 DSI, whereas the Raspberry Pi CM4 supports up to 2 HDMI and 2 DSI.
- AmrSoM-CM5 has an additional PCIe and USB3 compared to the Raspberry Pi CM4.

You can use the Raspberry Pi CM4 baseboard.
:::

### ArmSoM CM5 vs Raspberry Pi CM4

Below is a comparison table between ArmSoM CM5 and Raspberry Pi CM4:

| Specification           | ArmSoM CM5                        | Raspberry Pi CM4               |
|-------------------------|----------------------------------|--------------------------------|
| **Processor**           | **RK3576 SoC**                    | Broadcom BCM2711               |
| **CPU Architecture**    | **Quad-core ARM Cortex-A72 & Quad-core Cortex-A53** | Quad-core ARM Cortex-A72      |
| **GPU**                 | **ARM Mali G52 MC3 GPU**          | VideoCore VI                   |
| **Memory**              | **Up to 16GB LPDDR5 (V1.3) / LPDDR4X (V2.0)**             | 1GB, 2GB, 4GB, 8GB LPDDR4      |
| **Storage**             | eMMC storage (optional capacities) | No built-in storage, supports microSD cards |
| **Display Output**      | 1x HDMI 2.1, 1x DP               | 2x HDMI 2.0                    |
| **Video Resolution**    | **Supports 4K@120fps**            | Supports 4K@30fps              |
| **Network Interface**   | Onboard Gigabit PHY with exposed MDI signals | 1x Gigabit Ethernet port       |
| **USB Ports**           | USB/DP + USB/PCIe/SATA multiplexing; see interface notes   | 1x USB 2.0                  |
| **GPIO**                | GPIO exposed through connectors; CM5-IO provides the 40-pin header | 40-PIN GPIO                    |
| **Expandability**       | PCIe0/SATA0 + PCIe1/SATA1/USB3     | 1x PCIe 2.0                    |
| **Camera Interface**    | 1x 4-lane MIPI CSI, 1x 2-lane MIPI CSI | 1x 4-lane MIPI CSI, 1x 2-lane MIPI CSI |
| **Display Interface**   | 1x 4-lane MIPI DSI                | 2x 4-lane MIPI DSI             |
| **Power Input**         | 4.0V recommended; must not exceed 5.5V | 5V                             |
| **Dimensions**          | 55mm x 40mm                       | 55mm x 40mm                    |
| **Operating System Support** | Debian, Android, Ubuntu, etc. | Raspberry Pi OS, Ubuntu, others|
| **Primary Use Cases**   | AI development, embedded systems, industrial control, DIY projects, education, IoT | DIY projects, education, IoT, etc. |

### CM5 Block Diagram

![ArmSoM-CM5-product](/img/cm/cm5-product.png)

<div className="armsom-image-caption">ArmSoM-CM5-product</div>


### Hardware Spec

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
            <th><li>RockChip RK3576</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3576 Quad-core Cortex-A72@2.2GHz and Quad-core Cortex-A53@1.8GHz, 8nm process</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>ARM Mali G52 MC3 GPU</li><li>Fully compatible with OpenGL ES 1.1, 2.0, and 3.2, OpenCL up to 2.0, and Vulkan 1.1. Dedicated 2D hardware engine with MMU maximizes display performance and provides very smooth operation.</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS@INT8</li><li>Supports INT4, INT8, INT16, FP16, BF16, and TF32 mixed precision</li><li>Supports deep learning frameworks: TensorFlow, Caffe, Tflite, Pytorch, Onnx, NNAndroid NN, etc.</li></th>
        </tr>
         <tr>
            <th>VPU/Codec</th>
            <th><li>Hardware decoding: Supports H.264, H.265, VP9, AV1, and AVS2 up to 8K@30fps or 4K@120fps, and high-quality JPEG decoding up to 4K@60fps.</li><li>Hardware encoding: Supports H.264 and H.265，JPEG up to 4K@60fps.</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>ISP, 16MP</li></th>
        </tr>
        <tr >
            <th>RAM</th>
            <th><li>2GB/4GB/8GB/16GB (up to 16GB) 32-bit LPDDR5 (V1.3) / LPDDR4X (V2.0)</li></th>
        </tr>
        <tr >
            <th>Flash</th>
            <th><li>32/64/128GB eMMC</li><li>MicroSD expansion through a carrier-board card slot</li><li>PCIe 2.1 ×1 NVMe SSD through the M.2 M-Key socket on CM5-IO</li></th>
        </tr>
        <tr>
            <th>Display</th>
            <th><li>1x HDMI OUT 2.1, supports 4K@120fps</li><li>1x MIPI DSI resolution up to 2560×1600@60Hz</li><li>1x DP 1.4 resolution up to 4K@120fps</li></th>
        </tr>
        <tr>
            <th>Camera</th>
            <th><li>1x 4Lanes MIPI CSI, up to 2.5Gbps per lane</li><li>1x 2Lanes MIPI CSI, up to 2.5Gbps per lane</li></th>
        </tr>
        <tr>
            <th>Network</th>
            <th>
              <li>Onboard Gigabit Ethernet PHY (RTL8211F family), with MDI differential signals exposed through the board-to-board connector; the RJ45 socket is on the carrier</li>
               <li>Onboard IEEE 802.11a/b/g/n/ac/ax WIFI6 and BT5.3 <a href="https://www.synaptics.com/products/wireless/syn43752-wi-fi-bluetooth-combo">syn43752</a></li>
            </th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>2 multiplexed PCIe 2.1 ×1 interfaces (up to 5GT/s); see the interface notes below</li></th>
        </tr>
         <tr>
            <th>USB</th>
            <th><li>1 USB 3.2 Gen1 / DP interface group (Type-C Alt Mode)</li><li>1 additional USB 3.2 Gen1 interface multiplexed with PCIe1 / SATA1; both groups have companion USB 2.0 signals, subject to multiplexing restrictions</li></th>
        </tr>
        <tr>
            <th>Audio</th>
            <th><li>SPDIF_Tx x1</li><li>Analog left/right audio provided by the ES8388 codec on CM5-IO</li><li>i2s x1</li></th>
        </tr>
         <tr>
            <th rowspan="3">Others</th>
            <th ><li>UART DEBUG x1</li><li>FAN x1</li><li>RTC x1</li></th>
        </tr>
    </tbody>
</table>

### Module Interfaces and Multiplexing {#module-interfaces}

Based on the CM5 V1.3 and CM5-IO V1.1 schematics and RK3576 Datasheet V1.0 (pages 16–20). Chip limits do not imply simultaneous availability of every interface; actual operation depends on carrier wiring and software configuration.

| Interface group | Available functions | Restrictions |
| --- | --- | --- |
| USBDP | USB 3.2 Gen1 (5Gbps) / DP 1.4, with Type-C Alt Mode | DP up to 4K@120Hz; USB and DP share high-speed lanes and require a matching lane configuration |
| Combo PHY0 | PCIe 2.1 ×1 / SATA 3.1 | Select one; PCIe up to 5GT/s, SATA up to 6GT/s |
| Combo PHY1 | PCIe 2.1 ×1 / SATA 3.1 / USB 3.2 Gen1 | Select one; selecting PCIe1 or SATA1 disables both USB3 OTG1 and its companion USB2 OTG1 |
| HDMI | HDMI 2.1, up to 4K@120Hz | CM5-IO provides an HDMI socket; chip-level HDMI/eDP multiplexing alone does not establish carrier support for eDP |
| MIPI DSI | 1×4-lane D-PHY, up to 2560×1600@60Hz | Requires compatible panel timing, drivers and cabling |
| MIPI CSI | 1×4-lane + 1×2-lane | As routed on CM5-IO |

CM5-IO uses PCIe0 for M.2 and the USB mode of the other combo interface for its USB hub. The microSD, M.2, 40-pin, fan and headphone connectors are on the carrier; the module exposes the corresponding signals. USB 3.2 Gen1 is also commonly called USB 3.0 (5Gbps).

### RK3576 Block Diagram
<details>
    <summary>
        RK3576 Block Diagram
    </summary>
    <img
  src="/img/sige/rk3576.png"
  alt="rk3576 block diagram"
  className="session-details-live-video"/>
</details>

### Hardware Pin Definitions

![ArmSoM-cm5-pinlist](/img/cm/cm5-pinlist.png)

<div className="armsom-image-caption">ArmSoM-cm5-pinlist</div>


### Electrical characteristics
Here’s a table showing the current consumption of ArmSoM-CM5 and ArmSoM-CM5-IO in different states:

| No. | Product | SoC | DC input voltage | Standby current (OS interface) | Powered-off current | Maximum current (CPU stress test) |
| --- | --- | --- | --- | --- | --- | --- |
| 3 | CM5 | RK3576 | 4.0 V | 350 mA | 0.1 mA | 1040 mA |
| 4 | CM5-IO | RK3576 | 12.0 V | 480 mA | 27 mA | 735 mA |

The recommended CM5 module input voltage is 4.0V and must not exceed 5.5V. The table retains the original power-consumption measurements. The CM5-IO 12.0V entry refers to the carrier-board input, not the module supply; follow the separate CM5-IO power requirements below.


## CM5-IO Product Introduction {#cm5-io}

The CM5-IO is the IO board for the ArmSoM CM5, with dimensions of 100x80x29 mm. It is a miniature AI computer designed specifically for makers, learners, and developers, enabling the rapid application of AI technology to various smart devices.

<span id="cm5-io-doc-section-1" className="armsom-section-anchor" />

## CM5-IO Hardware Information {#cm5-io-hardware-information}

### Hardware Specifications {#cm5-io-hardware-specifications}

The CM5-IO board is an expansion board specifically designed for the CM5 computing module, aimed at assisting in system and embedded board development.

- 1x HDMI output, 1x Typec(DP) output
- 4x USB 3.0 Type-A, expanded by an RTS5411S hub sharing one USB 3.0 upstream link
- Gigabit Ethernet RJ45 with PoE taps exposed at J5; PoE powering requires a compatible PoE power module
- Firmware flashing and device mode via USB Type-C
- GPIO: 40-PIN header
- Power connector: DC Barrel jack for 12V power input, outer diameter 5.5mm, inner diameter 2.0mm, center positive, outer negative
- Expansion: M.2 (M-key, supports PCIe), microSD
- MIPI DSI: 1x 4-lane MIPI DSI, chip capability up to 2560×1600@60Hz, subject to panel and software support
- MIPI CSI0: 1x 4-lane MIPI CSI, each lane up to 2.5Gbps
- MIPI CSI1: 1x 2-lane MIPI CSI, each lane up to 2.5Gbps
- Others: HPOUT, FAN, VRTC
- Voltage range: 5V-23V
- Dimensions: 100 x 80 x 29 mm (3.94 x 3.15 x 1.14 inches)
- Weight: 65.2g

### Hardware Interfaces {#cm5-io-hardware-interfaces}

![ArmSoM-cm5-io](/img/cm/cm5-io-layout.png)

<div className="armsom-image-caption">ArmSoM-cm5-io</div>


:::tip
The cm5-io board uses a 12V DC power supply.
:::

### Pin Definition {#cm5-io-pin-definition}

<details>
    <summary>
        40-PIN header
    </summary>
<div className='gpio_style'>

| GPIO number |  Function |   Pin    |  Pin     |  Function  | GPIO number |
 :-----------: | :-------------: | :--------: | :--------: | :--------: | :------------: | 
| |   +3.3V   | <div className='red'>1</div>  |  <div className='red'>2</div>   |   +5.0V  |      |  
|140| CAN1_RX_M2 / I2C3_SDA_M0 / UART2_RX_M1 / GPIO4_B4_d   | <div className='green'>3</div>  |  <div className='red'>4</div>   |   +5.0V    |      |
|141| CAN1_TX_M2 / I2C3_SCL_M0 / UART2_TX_M1 / GPIO4_B5_d   |  <div className='green'>5</div>  | <div className='black'>6</div>  |GND | -           |
|20| PWM0_CH0_M0 / GPIO0_C4_d  |  <div className='green'>7</div>  | <div className='green'>8</div>  |  <div className='orange-txt'>UART0_TX_M0</div> / GPIO0_D4_u |28|
|  - |   GND    |  <div className='black'>9</div>  | <div className='green'>10</div> |  <div className='orange-txt'>UART0_RX_M0</div> / GPIO0_D5_u |     29      |
| - |  -   | <div className='green'>11</div>  | <div className='green'>12</div> | -    |     -     |
|-|- | <div className='green'>13</div>  | <div className='black'>14</div> |    GND     |             |
| - | - | <div className='green'>15</div>  | <div className='green'>16</div> | GPIO2_D1_d /  UART4_RX_M0 / I2C6_SDA_M2 / PWM2_CH1_M2  | 89 |
|  |  +3.3V | <div className='red'>17</div> | <div className='green'>18</div> |   GPIO2_D0_d / UART4_TX_M0 / I2C6_SCL_M2 / PWM2_CH0_M2  |88|
| 97 |  I2C7_SDA_M1 / SPI3_MOSI_M0 / UART3_RX_M0 / GPIO3_A1_d | <div className='green'>19</div>  | <div className='black'>20</div> |    GND     |  - |
| 98 |  CAN1_TX_M3 / SPI3_MISO_M0 / SPDIF_RX1_M1 / UART3_CTSN_M0 / GPIO3_A2_d  | <div className='green'>21</div>  | <div className='green'>22</div> | SARADC_VIN4 |  - |
| 96 |  I2C7_SCL_M1 / SPI3_CLK_M0 / UART3_TX_M0 / GPIO3_A0_d  | <div className='green'>23</div>  | <div className='green'>24</div> | GPIO3_A3_d / CAN1_RX_M3 / SPI3_CSN0_M0  / UART3_RTSN_M0 / SPDIF_TX1_M1 | 99|
|- |  GND | <div className='black'>25</div>  | <div className='green'>26</div> | - | - |
|  111 |  I2C4_SDA_M3 / UART2_RX_M2 / GPIO3_B7_d |  <div className='green'>27</div>  | <div className='green'>28</div> | GPIO2_D6_d / PWM2_CH6_M2 / SAI3_MCLK_M2  | 94 |
|112| I2C4_SCL_M3 / UART2_TX_M2 / GPIO3_C0_d  | <div className='green'>29</div>  | <div className='black'>30</div> |    GND     |      -     |
|126|   SPI3_MOSI_M1 / PWM2_CH6_M3 / GPIO3_D6_d| <div className='green'>31</div>  | <div className='green'>32</div> | -  | -  |
| -  | - | <div className='green'>33</div>  | <div className='black'>34</div> |    GND     |  -    |
| -  | -   | <div className='green'>35</div>  | <div className='green'>36</div> |  - |   - |
| - | - | <div className='green'>37</div> | <div className='green'>38</div> |  -    |   -   |
| -|  GND | <div className='black'>39</div>  | <div className='green'>40</div> | -   |     -     |

</div>
</details>

:::note Shared 40-pin and fan signal
Pin 28 shares `PWM2_CH6_M2 / SAI3_MCLK_M2` with fan control; these cannot be configured as two independent functions simultaneously. A `-` in the table indicates a function not exposed on this carrier and must not be treated as an available GPIO. Pin 22 is an ADC input, not a general-purpose digital GPIO.
:::


<details>
    <summary>
        FAN
    </summary>
0.8mm connector(CN32)

|Pin |Assignment |   Description |
 :--------: | :---------: | :--------: | 
|1    | VCC_5V0 | 5V Power ouput |
|2    | GND | GND |
|3    | Switched fan return | Connected to the Q45 collector and controlled by Q45/Q46; not a direct logic-level PWM output |
</details>

<details>
    <summary>
        HPOUT
    </summary>
0.8mm connector(CN3)

|Pin        | Assignment  | Description|
 :--------: | :---------: | :--------: | 
|1          | AOR         | right channel      |
|2          | AOL         | left channel      |
|3          | GND         | GND          |
</details>

<details>
    <summary>
        VRTC
    </summary>

0.8mm connector(J27)

|Pin        | Assignment  | Description|
 :--------: | :---------: | :--------: | 
|1          | +         | Positive pole      |
|2          | -         | Negative pole    |
</details>

<details>
    <summary>
        PoE In(J5)
    </summary>

| Pin  | Assignment | Description |
| :--: | :--------: | :---------: |
|  1   |    VC1     |     TX1     |
|  2   |    VC2     |     RX1     |
|  3   |    VC3     |     TX2     |
|  4   |    VC4     |     RX2     |

</details>


<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Resources

### SDK Source Code {#sdk-source-code}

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
            <h2>CM5 kernel</h2>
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
            <h2>CM5 uboot</h2>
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

<a href="/advanced-manual/charsiu" class="card-link">
    <div class="card">
        <div class="icon">
            <i>💬</i>
        </div>
        <div class="content">
            <h2>charsiu</h2>
            <p>LLMs on Armbian</p>
        </div>
    </div>
</a>
</div>

### Official Image

ArmSoM provides the following official system images. Select the matching product folder and image version in the shared drive. [How to Flash Image](/getting-start/flash-img)📤

#### Download

The following systems have been tested and verified by ArmSoM official:

Network disk address: 
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Google Drive link</span>
</a>

| logo  | Description  | Download|
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 for CM5:** <br/>Debian 12 (Bookworm) system images. Open the matching product folder in the shared drive; available versions and desktop variants are listed there. | [Google Drive root folder](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **Android14 for CM5 :** <br/>Make your device more personal, protected and accessible with the newest OS upgrade. Improved photo quality, new themes and AI generated wallpapers. Privacy updates for your health, safety and data. And expanded accessibility features. |[Google Drive root folder](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS for CM5:** <br/>Ubuntu 22.04 LTS (Jammy Jellyfish) system images. Select the matching image in the product folder in the shared drive. | [Google Drive root folder](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Third Party System  

| logo  | Description  | Download|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian for CM5 :** <br/>  Armbian is a computing build framework that allows users to create ready-to-use images with working kernels in variable user space configurations for various single board computers. It provides various pre-build images for some supported boards. These are usually Debian or Ubuntu flavored. |**CM5-IO**:[armbian image](https://armbian.com/boards/armsom-cm5-io)   <br/>  **CM5-RPI-CM4-IO**:[armbian image](https://armbian.com/boards/armsom-cm5-rpi-cm4-io)   |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **ubuntu-rockchip for CM5 :** <br/> This project aims to provide a default Ubuntu experience for Rockchip RK3588 devices. Get started today with an Ubuntu Server or Desktop image for a familiar environment. | [ubuntu-rockchip image](https://github.com/Joshua-Riek/ubuntu-rockchip/releases)      |
| ![Maskrom Studio](/img/maskrom-studio-logo.png) | **Windows on Arm for CM5-IO (community UEFI):** <br/> Windows 11 23H2 on the eMMC with the community [edk2-rk3576](https://github.com/gahingwoo/edk2-rk3576) UEFI firmware and [woa-rk3576](https://github.com/gahingwoo/woa-rk3576) drivers, installed with [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio) or a WinPE USB stick. Use edk2-rk3576 0.6.2 or later with woa-rk3576 0.6.3 or later (WinPE) or Maskrom Studio 0.2.6 or later. The 32 GB CM5 has completed a Windows installation on the CM5-IO. The 64 GB and 128 GB configurations have been tested only in continuous integration (CI). Third-party project, not ArmSoM-supported. What works: [Windows on Arm (CM5-IO)](../Getting%20Started/16.windows-on-arm-cm5-io.md). | **CM5-IO**: <br/> [UEFI firmware](https://github.com/gahingwoo/edk2-rk3576/releases/latest) <br/> [Windows drivers](https://github.com/gahingwoo/woa-rk3576/releases/latest) <br/> [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases/latest) |

### Hardware Resources 

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>CM5 Hardware Resources</span>
</a>
<br/>

[ArmSoM-CM5 pin table](https://docs.google.com/spreadsheets/d/1TFBTV2u73eYIFKA2MqlkeFjA-SvN_Uhu/edit?usp=drive_link&ouid=116290908759287485424&rtpof=true&sd=true) - pin table

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📦</i>
            </div>
            <div class="content">
                <h2>CM5</h2>
                <p>SCH,2D</p>
            </div>
        </div>
    </a>
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📗</i>
            </div>
            <div class="content">
                <h2>CM5-IO</h2>
                <p>SCH,PCB,2D,SMD</p>
            </div>
        </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Datasheet</h2>
            <p>ic,connector datasheet</p>
        </div>
    </div>
</a>
</div>

<span id="cm5-io-doc-section-2" className="armsom-section-anchor" />

### CM5-IO Resources {#cm5-io-resources}

#### SDK Source Code {#cm5-io-sdk-source-code}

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

<a href="https://github.com/ArmSoM/rk3576-andriod-sdk" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Android14 SDK</h2>
            <p>Improved Rockchip Android</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/rockchip-kernel" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📗</i>
        </div>
        <div class="content">
            <h2>CM5 kernel</h2>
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
            <h2>CM5 uboot</h2>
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

<a href="/advanced-manual/charsiu" class="card-link">
    <div class="card">
        <div class="icon">
            <i>💬</i>
        </div>
        <div class="content">
            <h2>charsiu</h2>
            <p>LLMs on Armbian</p>
        </div>
    </div>
</a>
</div>

#### Official Images {#cm5-io-official-images}

ArmSoM provides the following official system images. Select the matching product folder and image version in the shared drive. [How to Flash Image](/getting-start/flash-img)📤

##### Download {#cm5-io-download}

The following systems have been tested and verified by ArmSoM official:

Network disk address: 
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Google Drive link</span>
</a>

| Logo | Description | Download |
|:----:|:-----------:|:--------:|
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 for CM5-IO:** <br/>Debian 12 (Bookworm) system images. Open the matching product folder in the shared drive; available versions and desktop variants are listed there. | [Google Drive root folder](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS for CM5-IO:** <br/>Ubuntu 22.04 LTS (Jammy Jellyfish) system images. Select the matching image in the product folder in the shared drive. | [Google Drive root folder](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Android](/img/sige/android.png) | **Android 14 for CM5:** <br/> The latest OS upgrade makes your device more personalized, secure, and accessible. It offers improved photo quality, new themes, and AI-generated wallpapers. Privacy updates protect your health, safety, and data while expanding accessibility features. | [Google Drive root folder](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

#### Third-Party Images {#cm5-io-third-party-images}

| Logo | Description | Download |
|:----:|:-----------:|:--------:|
| ![armbian-logo](/img/armbian-logo.png) | **Armbian for CM5:** <br/> Armbian is a build framework that allows users to create ready-to-use images with a working kernel based on various user-space configurations for single-board computers. It provides a variety of pre-built images for some supported SBCs, typically based on Debian or Ubuntu. | [Armbian Image](https://armbian.com/boards/armsom-cm5-io) |
| ![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4) | **Ubuntu-Rockchip for CM5:** <br/> This project aims to provide the default Ubuntu experience for Rockchip RK3588 devices. Get started right away by choosing the appropriate Ubuntu server or desktop image, and enjoy a familiar environment. | [Ubuntu-Rockchip Image](https://github.com/Joshua-Riek/ubuntu-rockchip/releases) |
| ![Maskrom Studio](/img/maskrom-studio-logo.png) | **Windows on Arm for CM5-IO (community UEFI):** <br/> Windows 11 23H2 on the eMMC with the community [edk2-rk3576](https://github.com/gahingwoo/edk2-rk3576) UEFI firmware and [woa-rk3576](https://github.com/gahingwoo/woa-rk3576) drivers, installed with [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio) or a WinPE USB stick. Use edk2-rk3576 0.6.2 or later with woa-rk3576 0.6.3 or later (WinPE) or Maskrom Studio 0.2.6 or later. The 32 GB CM5 has completed a Windows installation on the CM5-IO. The 64 GB and 128 GB configurations have been tested only in continuous integration (CI). Third-party project, not ArmSoM-supported. What works: [Windows on Arm (CM5-IO)](../Getting%20Started/16.windows-on-arm-cm5-io.md). | [UEFI firmware](https://github.com/gahingwoo/edk2-rk3576/releases/latest) <br/> [Windows drivers](https://github.com/gahingwoo/woa-rk3576/releases/latest) <br/> [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases/latest) |

#### Hardware Resources {#cm5-io-hardware-resources}

Get schematics, PCB, DXF, and other hardware documentation for the cm5-io development kit to quickly start your development.


<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>CM5 Hardware Resources</span>
</a>
<br/>

[ArmSoM-CM5 pin table](https://docs.google.com/spreadsheets/d/1TFBTV2u73eYIFKA2MqlkeFjA-SvN_Uhu/edit?usp=drive_link&ouid=116290908759287485424&rtpof=true&sd=true) - pin table

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📦</i>
            </div>
            <div class="content">
                <h2>CM5</h2>
                <p>SCH,2D</p>
            </div>
        </div>
    </a>
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📗</i>
            </div>
            <div class="content">
                <h2>CM5-IO</h2>
                <p>SCH,PCB,2D,SMD</p>
            </div>
        </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Datasheet</h2>
            <p>ic,connector datasheet</p>
        </div>
    </div>
</a>
</div>


<span id="product-manual" className="armsom-section-anchor" />

## CM5 User Manual {#cm5-manual}

<span id="cm5-io-doc-section-3" className="armsom-section-anchor" />

### Getting Started {#cm5-io-getting-started}

:::tip
In the following text, "CM5 Kit" refers to CM5 + CM5-IO.
:::

#### Tools Preparation {#cm5-io-tools-preparation}

Prepare the kit’s power supply, then choose either onboard eMMC or microSD for boot. Select the other items for the way you plan to use the kit.

| Use case | What to prepare |
| --- | --- |
| Power the kit | CM5 + CM5-IO V1.1 and a 12 V DC power adapter. Use a barrel plug with a 5.5 mm outer diameter that fits the jack’s 2.0 mm center pin. |
| Flash onboard eMMC | Connect the USB-C port on CM5-IO to a computer with a USB-C data cable. Keep the board powered while flashing. |
| Boot from microSD | A microSD (TF) card of at least 8 GB, rated Class 10 or faster, and a card reader. |
| Local desktop | An HDMI monitor, matching video cable, keyboard and mouse. |
| Remote access over SSH | Configure the hostname, user account, network and SSH during initial setup. For a wired connection, add an Ethernet cable. |
| Camera | For four-lane OV13850, use [ArmSoM Camera Module 1](./armsom-camera-module1). For two-lane IMX219, use [Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) or [ArmSoM Camera Module 2](./armsom-camera-module2). |
| MIPI display | [Display 10 HD](./armsom-display-10-hd) |
| Optional peripherals | Audio, RTC battery and fan cables each use a 0.8 mm vertical connector. Select the cables you need. |

ArmSoM has tested these SanDisk cards: 32 GB microSD for development, 32 GB dashcam/surveillance cards for continuous use, 8 GB Class 10, and 128 GB Class 10 microSDXC (48 MB/s).

#### Power Supply {#cm5-io-power-supply}

Connect the 12 V DC adapter to the centre-positive barrel jack on CM5-IO.

<span id="doc-section-6" className="armsom-section-anchor" />

#### Accessories

The official accessories designed for the ArmSoM-CM5-IO are intended to help you achieve optimal performance from your computer.

<div class="cards cards--two-column">

<a href="./armsom-display-10-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-10hd.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Display-10-HD</h2>
        <p>A 10.1-inch touchscreen display, ideal for interactive projects like entertainment systems and information dashboards.</p>
    </div>
</div>
</a>

<a href="./armsom-camera-module1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-camera-module1-real.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Camera Module 1</h2>
        <p>The camera module 1, compatible with the OV13850 sensor, is a low-power camera module.</p>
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

#### Flashing Options {#cm5-io-choosing-a-flashing-method}

<FlashOptions model="cm5" />

## Interface and Performance Tests {#interface-performance-tests}

<span id="cm5-io-doc-section-4" className="armsom-section-anchor" />

### Interface Usage {#cm5-io-interface-usage}

If you are using the CM5 Kit for the first time, please familiarize yourself with the [hardware interfaces](#cm5-io-hardware-interfaces) of each product, which will help you better understand the following content.

#### Debugging Serial Port {#cm5-io-debugging-serial-port}

Connect the USB-to-TTL adapter to the 40-pin header on the CM5-IO. Cross TX and RX and connect GND to GND.

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![CM5-IO debug UART wiring. Connect pin 6 (GND) to GND, pin 8 (TX) to RX and pin 10 (RX) to TX.](/img/cm/cm-io-debug-uart.svg)

<figcaption>With the RESET button on the left, the right column is numbered 2, 4, 6, 8, 10 and so on from the top.</figcaption>
</figure>

#### Ethernet Port {#cm5-io-ethernet-port}

1. First, insert one end of the Ethernet cable into the CM5 Kit's Ethernet port, and connect the other end to the router, ensuring that the network is functioning properly.
2. After the system starts, an IP address will be automatically assigned to the Ethernet card via DHCP, with no additional configuration needed.
3. To view the IP address in the Linux system on the CM5 Kit, use the following command:

```
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host noprefixroute
       valid_lft forever preferred_lft forever
2: end0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether c6:9c:b0:7e:2b:1f brd ff:ff:ff:ff:ff:ff permaddr aa:a6:84:1b:0d:21
    inet 192.168.10.78/24 brd 192.168.10.255 scope global dynamic noprefixroute enP4p65s0
       valid_lft 86221sec preferred_lft 86221sec
    inet6 fe80::5bb0:d96f:926d:b334/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
3: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether cc:64:1a:33:b5:40 brd ff:ff:ff:ff:ff:ff
4: wlan1: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether ce:64:1a:33:b5:40 brd ff:ff:ff:ff:ff:ff
```

After the CM5 Kit starts up, there are three ways to check the IP address:

- Connect an HDMI monitor, log into the system, and use the terminal to enter the `ip a` command to check the IP address.
- Connect a [debug serial port](#cm5-io-debugging-serial-port) and use the terminal to enter the `ip a` command to check the IP address.
- If you do not have a debug serial port or an HDMI monitor, you can also check the IP address of the CM5 Kit's Ethernet port through the router's management interface. However, sometimes the IP address may not be visible on the router. If the IP address is not visible, troubleshoot as follows:
    - First, check if the Linux system has started normally. If the green light on the CM5 Kit is steady, it has generally started correctly.
    - Check if the Ethernet cable is securely connected, or try a different cable.
    - Try using a different router, as issues have been encountered where routers cannot properly assign IP addresses or the assigned IP address does not show up on the router.
    - If no other router is available, you will need to connect an HDMI monitor or use a debug serial port to check the IP address.

:::tip
Note that DHCP automatic IP assignment on the CM5 Kit does not require any configuration.
:::

4. Use the `ping` tool to check network connectivity.

The command to test network connectivity is shown below. You can interrupt the `ping` command by pressing `Ctrl+C`.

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

#### WiFi {#cm5-io-wifi}

The CM5 Kit includes an onboard WiFi module, so no external network devices are required. It uses the [standard 4th generation antenna](https://www.armsom.org/product-page/sige7-metal-shell).

**Connect to WiFi using the server image via command line**

1. First, log in to the Linux system. You can do this in one of three ways:
   - If the CM5 Kit is connected to a network cable, you can remotely log in via SSH.
   - If the CM5 Kit is connected to a debug serial port, you can use a serial terminal to log in.
   - If the CM5 Kit is connected to an HDMI display, you can log in using the terminal displayed on the HDMI screen.

2. Use the `nmcli dev wifi` command to scan for nearby WiFi hotspots.

   ```bash
   # 1. Enable WiFi
   armsom@armsom:~$ nmcli r wifi on
   # 2. Scan for WiFi
   armsom@armsom:~$ nmcli dev wifi
   # 3. Connect to a WiFi network
   armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_password"
   ```

   ![WiFi nmcli scan](/img/general-tutorial/wifi-nmcli-scan.png)

3. Use the `nmcli` command to connect to the scanned WiFi network:

   - Replace `wifi_name` with the name of the WiFi hotspot you want to connect to.
   - Replace `wifi_password` with the password for that WiFi hotspot.

   ```bash
   armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_password"
   Device 'wlan0' successfully activated with "wlan0b6d10bba-e1d5-4b6d-a17f-7d5ab44bbb6f".
   ```

4. Use the `ip addr show wlan0` command to view the IP address of the WiFi connection.

   ```bash
   armsom@armsom:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86321sec preferred_lft 86321sec
       inet6 fe80::850d:3119:e0:afa3/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

5. Use the `ping` command to test network connectivity over WiFi. You can interrupt the ping command using `Ctrl+C`.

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

**Connect to WiFi using the server image via graphical interface**

1. Log in to the Linux system. You can do this in one of three ways:
   - If the CM5 Kit is connected to a network cable, you can remotely log in via SSH.
   - If the CM5 Kit is connected to a debug serial port, you can use a serial terminal to log in (use MobaXterm, as Minicom cannot display the graphical interface).
   - If the CM5 Kit is connected to an HDMI display, you can log in using the terminal displayed on the HDMI screen.

2. In the command line, enter the `nmtui` command to open the WiFi connection interface.

   ![WiFi nmtui](/img/general-tutorial/wifi-nmcli.png)

   ```bash
   armsom@armsom:~$ nmtui
   ```

3. Select "Activate a connection" and press Enter.

   ![WiFi nmtui connect](/img/general-tutorial/wifi-nmcli-connect.png)

4. Select the WiFi hotspot you want to connect to and enter the password. Once connected, an asterisk (*) will appear next to the connected WiFi network.

   ![WiFi nmtui success](/img/general-tutorial/wifi-nmcli-success.png)

5. Use the `ip addr show wlan0` command to view the WiFi connection's IP address.

   ```bash
   armsom@armsom:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86316sec preferred_lft 86316sec
       inet6 fe80::a422:3494:3147:92d/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

6. Use the `ping` command to test WiFi network connectivity. You can interrupt the ping command using `Ctrl+C`.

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

**Test method for desktop image**

1. Click the network configuration icon on the desktop (make sure the network cable is disconnected when testing WiFi).
2. After successfully connecting to WiFi, you can open a browser to check if you can access the internet.

   ![WiFi desktop set](/img/general-tutorial/wifi-desktop-set.png)

**Network Settings**
**Network Settings**
<div class="cards">
<a href="./getting-start/startup/#3-login-method" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🎾</i>
        </div>
        <div class="content">
            <h2>Login Methods</h2>
            <p>Serial port access, SSH access</p>
        </div>
    </div>
</a>
<a href="./getting-start/startup-network#56-static-network-configuration" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🌐</i>
        </div>
        <div class="content">
            <h2>Set Static IP Address</h2>
        </div>
    </div>
</a>
<a href="./getting-start/startup-network#57-create-wifi-hotspot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>WIFI Hotspot</h2>
        </div>
    </div>
</a>
</div>

#### Bluetooth {#cm5-io-bluetooth}

```bash
# 1. Activate Bluetooth
armsom@armsom:~$ sudo service bluetooth start
# 2. Enter bluetoothctl
armsom@armsom:~$ bluetoothctl
# 3. Enter the following commands to connect
[bluetooth]# power on
[bluetooth]# agent on
[bluetooth]# default-agent
[bluetooth]# scan on
[bluetooth]# pair yourDeviceMAC
```

#### HDMI {#cm5-io-hdmi}

The CM5 Kit supports HDMI up to 4Kp120.

1. Use an HDMI cable to connect the CM5 Kit to an HDMI display.
2. After booting the Linux system, if the HDMI display has an image output, it indicates that the HDMI interface is working normally.

:::tip
Note: Many laptops have an HDMI port, but it usually only supports output, not HDMI input. This means it cannot display the HDMI output from other devices on the laptop screen. If you plan to connect the development board's HDMI to a laptop's HDMI port, please first confirm that your laptop supports HDMI input. If HDMI does not display anything, please check if the system you are using has a desktop version, as the server version will only display a terminal.
:::

##### HDMI to VGA Display Test {#cm5-io-hdmi-to-vga-display-test}

1. You will need the following accessories:
   - HDMI to VGA adapter
   - A VGA cable and a monitor that supports VGA input

2. The HDMI to VGA display test is shown below:

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip
When using HDMI to VGA display, there is no need to configure anything on the CM5 Kit or Linux system. As long as the HDMI interface on the development board displays correctly, it should work. If you encounter issues, please check the HDMI to VGA adapter, VGA cable, and monitor.
:::

#### USB {#cm5-io-usb}

##### USB Mouse or Keyboard Connection Test {#cm5-io-usb-mouse-or-keyboard-connection-test}

1. Insert a USB keyboard into the CM5 Kit's USB port.
2. Connect the CM5 Kit to an HDMI display.
3. If the mouse or keyboard can operate the system normally, it indicates that the USB port is working correctly (the mouse can only be used in a desktop version of the system).

##### USB Storage Device Connection Test {#cm5-io-usb-storage-device-connection-test}

1. Insert a USB flash drive or USB external hard drive into the CM5 Kit's USB port.
2. Run the following command. If you see an output for `sdX`, it indicates that the USB drive is recognized successfully:

```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0  122880000 sda
```

3. Use the `mount` command to mount the USB drive to `/mnt/`, and then you can view the files on the USB drive:

```bash
armsom@armsom:~$ sudo mount /dev/sda1 /test/
```

4. After mounting, use the `df -h` command to check the USB drive’s capacity and mount point:

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /test
```

##### USB Camera {#cm5-io-usb-camera}

1. Prepare a USB camera that supports the UVC protocol, then insert the USB camera into the CM5 Kit's USB port.

2. Use `v4l2-ctl --list-devices` to find your USB camera's capture node. This example uses `/dev/video40`.

```bash
armsom@armsom:~$ v4l2-ctl --list-devices
Logitech HD Webcam C93 (usb-xhci-hcd.5.auto-1):
        /dev/video40
        /dev/video41
        /dev/media4
```

3. On a desktop system, you can open the USB camera directly with Cheese/guvcview. See [ArmSoM Camera Applications](../Advanced%20Manual/2.armsom-camera.md) for instructions.

![sige-usb-cam](/img/general-tutorial/sige-usb-cam.webp)

<div className="armsom-image-caption">sige-usb-cam</div>

Command to take a photo:

```bash
gst-launch-1.0 v4l2src device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw,format=NV12,width=1920,height=1080 ! jpegenc ! multifilesink location=/home/armsom/test.jpg;
```

Command to record a video:

```bash
gst-launch-1.0 v4l2src num-buffers=512 device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw, format=NV12, width=1920, height=1080, framerate=30/1 ! tee name=t ! queue ! mpph264enc ! queue ! h264parse ! mpegtsmux ! filesink location=/home/armsom/test.mp4
```

Check the MJPEG resolutions and frame rates available on the capture node.

```bash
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


#### M.2 Key M {#cm5-io-m2-key-m}

The CM5 Kit features an M.2 Key M connector:

- On the back of the product, there is an M.2 Key M connector. The board includes a standard M.2 2280 mounting hole for deploying an M.2 2280 NVMe SSD.  
  **<font color='red'>Note: This M.2 interface does not support M.2 SATA SSDs.</font>**

```
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ sudo mount /dev/nvme0n1 temp
```

#### Audio {#cm5-io-audio}

Connect headphones to HPOUT on the CM5-IO.

The system configures the onboard analog sound card at boot. The commands below select it by card ID.

**List sound cards**

```bash
aplay -l
arecord -l
```

Find `rockchipes8388c` in the playback device list. Card numbers can change between boots.

**Test the left and right channels**

The first command tests each channel once. The second plays a right-channel sample. You can replace the path with your own WAV file.

```bash
speaker-test -D plughw:CARD=rockchipes8388c,DEV=0 -c 2 -t wav -l 1
aplay -D plughw:CARD=rockchipes8388c,DEV=0 /usr/share/sounds/alsa/Front_Right.wav
```

**Record audio**

:::tip Microphone connection

The board has two microphone test pads, `T34` and `T35`. To record with the onboard audio codec, you must solder an external differential microphone to these pads. The headphone connector supports playback only.

:::

Speak into the microphone for five seconds.

```bash
arecord -D plughw:CARD=rockchipes8388c,DEV=0 -f S16_LE -r 48000 -c 2 -d 5 /tmp/mic.wav
```

**Play back the recording**

```bash
aplay -D plughw:CARD=rockchipes8388c,DEV=0 /tmp/mic.wav
```

#### FAN {#cm5-io-fan}

The CM5 Kit comes with a 5V fan using a 0.8mm connector.

The fan has five default states:

| Temperature | State | PWM Speed |
| ----------- | ----- | --------- |
| Below 50°C   | 0     | 0         |
| 50°C-55°C    | 1     | 50        |
| 55°C-60°C    | 2     | 100       |
| 60°C-65°C    | 3     | 150       |
| 65°C-70°C    | 4     | 200       |
| Above 70°C   | 5     | 250       |

```bash
// Check the current speed 
armsom@armsom:~$ cat /sys/class/hwmon/hwmon9/pwm1
```

#### 40 PIN {#cm5-io-40-pin}

The CM5 Kit provides a 40-PIN GPIO header, compatible with most sensors on the market.

#### RGB LED {#cm5-io-rgb-led}

The CM5 Kit has a green LED.

- **User Green LED:** By default, it remains on to indicate that the system is operating normally.

#### RTC {#cm5-io-rtc}

- The CM5 Kit is equipped with an RTC IC **LK8563S**.
- First, insert the RTC battery into the 2-pin header to power the RTC IC.
- Note: The RTC battery should remain in the RTC connector, and confirm that the rtc LK8563S device has been created.

```bash
armsom@armsom:~$ sudo dmesg | grep rtc
[    3.476710] rtc-hym8563 2-0051: rtc information is valid
[    3.488534] rtc-hym8563 2-0051: registered as rtc0
[    3.490109] rtc-hym8563 2-0051: setting system clock to 2024-06-16T09:45:52 UTC (1718531152)
```

- Locate rtc0, then use the following commands to set the system time and synchronize it with rtc0.

```bash
armsom@armsom:~$ sudo hwclock -r
2023-11-03 10:32:40.461910+00:00
armsom@armsom:~$ date
Fri Nov 03 2023 10:33:12 UTC
armsom@armsom:~$ sudo hwclock -w
armsom@armsom:~$ sudo hwclock -r
armsom@armsom:~$ sudo poweroff
```

- Remove the RTC battery, wait for 10 minutes or longer, reinsert the RTC battery, and power on Sige7. Check if the RTC is synchronized with the system clock.

```bash
armsom@armsom:~$ sudo hwclock -r
2023-11-03 10:35:40.461910+00:00
armsom@armsom:~$ date
Fri Nov 03 2023 10:36:01 UTC
```

#### MIPI-CSI {#cm5-io-mipi-csi}

| Port | Camera module | Sensor resolution and frame rate |
| --- | --- | --- |
| MIPI-CSI0 (J25) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#cm5-io-using-raspberry-pi-camera-module-2) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (crop)<br/>640×480 @ 30 fps |
| MIPI-CSI0 (J25) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#cm5-io-using-raspberry-pi-camera-module-2) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (crop)<br/>640×480 @ 30 fps |
| MIPI-CSI1 (J12) | [ArmSoM Camera Module 1 (OV13850)](#cm5-io-using-the-armsom-camera-module1) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| MIPI-CSI1 (J12) | [SC132GS (DC132, color)](#cm5-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |

:::caution Caution

**Power off before connecting or disconnecting the ribbon cable.** You can use J25 and J12 at the same time. For J25, select the overlay by the module’s actual I²C address. Use `raspberrypi-camera-v2` for `0x10` and `armsom-camera-m2` for `0x1a`.

:::

<span id="cm5-io-enable-camera-configuration" className="armsom-section-anchor" />

**Enable the camera from the command line (all systems)**

In the boot configuration file, remove the leading `#` from the line for your port and module. Comment out the other camera entries for that port.

```bash
sudo nano /boot/uEnv/uEnvarmsom-cm5-io.txt
```

```ini
# MIPI-CSI0 (J25)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-raspberry-cam-v2-imx219-cs0-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-armsom-cam-m2-imx219-cs0-overlay.dtbo

# MIPI-CSI1 (J12)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-armsom-cam-m1-ov13850-cs1-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-armsom-dc132-sc132gs-cs1-overlay.dtbo
```

**Graphical menu · ArmSoM OS only**

Run `sudo armsom-overlay` in a terminal. Use ↑/↓ and Space to clear the old selection and select the new module on the same port. Press Esc, select **OK** in **Review**, and press Enter. See the [overlay guide](/advanced-manual/overlay#menu-config).

- J25 · Raspberry Pi Camera Module 2 (`0x10`) → `raspberrypi-camera-v2 (imx219-cs0)`
- J25 · ArmSoM Camera Module 2 (`0x1a`) → `armsom-camera-m2 (imx219-cs0)`
- J12 · ArmSoM Camera Module 1 → `armsom-camera-m1 (ov13850-cs1)`
- J12 · SC132GS → `ArmSoM DC132 (SC132GS, J12 CSI1)`

After saving with either method, run `sudo reboot`. If the overlay is missing, update the kernel and device tree files for your board.

<span id="cm5-io-basic-commands" className="armsom-section-anchor" />

<span id="camera-list" className="armsom-section-anchor" />

**Find cameras and video nodes**

```bash
armsom-camera list
```

Match the camera and connector to `/dev/videoN` and substitute that node in the commands below. For two cameras of the same model, use the ID or video node from `list` in place of the model.

<span id="cm5-io-install-gst-launch-10" className="armsom-section-anchor" />

<details>
<summary>Install camera tools if needed</summary>

Run these commands if `gst-launch-1.0` is missing.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

Capture photos and video on desktop or Server images. Preview requires a desktop. Press `Ctrl+C` to exit. Stop all capture before changing modes.

##### MIPI-CSI0 · J25 {#cm5-io-csi-imx219}

###### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#cm5-io-using-raspberry-pi-camera-module-2}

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
    mpph264enc level=51 ! h264parse ! mp4mux ! filesink location=imx219.mp4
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
    mpph264enc ! h264parse ! mp4mux ! filesink location=imx219-1080p.mp4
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

<figure className="armsom-doc-figure">

![CM5 IMX219 sample photo of a desk and a rubber duck](/img/cm/cm5-imx219-sample.webp)

<figcaption>armsom-camera-module-2</figcaption>
</figure>

##### MIPI-CSI1 · J12 {#cm5-io-csi-ov13850-sc132gs}

###### ArmSoM Camera Module 1 (OV13850) {#cm5-io-using-the-armsom-camera-module1}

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
    mpph264enc level=52 ! h264parse ! mp4mux ! filesink location=ov13850-full.mp4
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

###### SC132GS (DC132) {#cm5-io-sc132gs}

**Default at startup · 1080×1280 @ 60 fps**

**Capture a JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=120 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs.jpg
```

**Record about 10 seconds of H.264 video (MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=600 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    identity drop-allocation=true ! queue max-size-buffers=24 max-size-bytes=0 max-size-time=0 ! \
    mpph264enc level=51 ! h264parse ! mp4mux ! filesink location=sc132gs.mp4
```

**Desktop preview (window size: 810×960)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videoscale ! video/x-raw,width=810,height=960 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>Switch to 1080×1280 @ 120 fps</summary>

All five rates use one ISP39 IQ file. For 120 fps, the kernel and overlay must support both 300 and 600 MHz.

```bash
sudo armsom-camera set --camera sc132gs --fps 120
armsom-camera status --camera sc132gs
```

**Capture a JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=240 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs-120.jpg
```

**Record about 10 seconds of H.264 video (MP4)**

```bash
taskset -c 4-7 gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=dmabuf num-buffers=1200 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    queue max-size-buffers=24 max-size-bytes=0 max-size-time=0 ! \
    mpph264enc level=51 ! h264parse ! mp4mux ! filesink location=sc132gs-120.mp4
```

**Desktop preview (window size: 810×960)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videoscale ! video/x-raw,width=810,height=960 ! \
    videoconvert ! ximagesink sync=false
```

Replace `120` with the desired frame rate and match the GStreamer `framerate` value.

**Restore the default mode**

At 120 fps, the performance cores automatically enter performance mode. After capture, switch to another frame rate or run `reset` to restore the previous CPU policy.

```bash
sudo armsom-camera reset --camera sc132gs
```

</details>

<figure className="armsom-doc-figure">

![SC132GS camera preview on the SiGE5 desktop](/img/general-tutorial/armsom-sc132gs.webp)

<figcaption>armsom-sc132gs</figcaption>
</figure>

:::tip

On the Debian 12 desktop, you can also select cameras and modes in Cheese and guvcview. See [ArmSoM Camera Applications](/advanced-manual/armsom-camera).

:::

#### MIPI DSI {#cm5-io-mipi-dsi}

The CM5 Kit supports resolutions up to 2560×1600@60Hz.

1. Connect the ribbon cable as shown in the image below:

![cm5-io-display-10-hd](/img/cm/cm5-io-display-10-hd.png)

<div className="armsom-image-caption">cm5-io-display-10-hd</div>


2. Configuring a 10.1-inch MIPI LCD screen:

- The Linux image does not enable the MIPI LCD screen configuration by default. To use the MIPI LCD screen, you need to enable it manually.

- Use `nano` to open the `/boot/armbianEnv.txt` file:

```bash
sudo nano /boot/armbianEnv.txt
```

- Find or add the "overlays=" keyword in the file.

```bash
// Choose one based on the product you have
overlays=armsom-cm5-io-display-10hd // cm5-kit
overlays=armsom-cm5-rpi-cm4-io-display // cm5-rpi-cm4-io
```

Shortcut keys: Ctrl + S to save    Ctrl + X to exit

```bash
// Remount the file system
armsom@armsom:~$ sudo mount -o remount
// or
armsom@armsom:~$ sync
```

If you also need to use touch functionality, you will need to load the corresponding driver:

```bash
armsom@armsom:~$ sudo insmod /usr/lib/modules/6.1.75-vendor-rk35xx/kernel/drivers/input/touchscreen/gt9xx/goodix_gt9xx.ko
```

Reboot the device to apply the Overlays settings and enable Display 10 HD support.

## Product Certificates {#cm5-certificates}

### CE / FCC / RoHS {#ce--fcc--rohs}

![ArmSoM-CM5 CE certificate, FCC Supplier’s Declaration of Conformity and RoHS certificate](/img/cm/cm5-ce-fcc-rohs.webp)

<div className="armsom-image-caption">cm5-ce-fcc-rohs</div>

<span id="doc-section-5" className="armsom-section-anchor" />

## Supply Declaration 

ArmSoM-CM5 will remain in production until at least August 2034.

## Purchase Samples

ArmSoM Official Website: [https://www.armsom.org/product-page/cm5](https://www.armsom.org/product-page/cm5)

ArmSoM Official AliExpress Store: [https://aliexpress.com/item/3256807679122184.html](https://aliexpress.com/item/3256807679122184.html) 

ArmSoM Official Taobao Store: [https://item.taobao.com/item.htm?id=842137173767](https://item.taobao.com/item.htm?id=842137173767)

For OEM & ODM, please contact: sales@armsom.org

<span id="cm5-io-doc-section-5" className="armsom-section-anchor" />

### CM5-IO · Purchase Samples {#cm5-io-purchase-samples}

ArmSoM Official Website: [https://www.armsom.org/product-page/cm5](https://www.armsom.org/product-page/cm5)

ArmSoM Official AliExpress Store: [https://aliexpress.com/item/3256807679122184.html](https://aliexpress.com/item/3256807679122184.html) 

ArmSoM Official Taobao Store: [https://item.taobao.com/item.htm?id=842137173767](https://item.taobao.com/item.htm?id=842137173767)

For OEM & ODM, please contact: sales@armsom.org

## What do others say about the CM5?

- [itsfoss ArmSoM-CM5](https://itsfoss.com/armsom-cm5)：ArmSoM CM5 Powerful Replacement for Raspberry Pi CM4
- [Technically Unsure](https://www.youtube.com/watch?v=pfsBDO3XehA&list=PLtGrcSFVfrfRbFqx8nbtYvVVwbHp_Nza4): ArmSoM CM5 | Can it Beat the Raspberry Pi CM5?
- [Platima Tinkers](https://www.youtube.com/watch?v=p55ehXBBLPE): ArmSoM CM5 Review: RK3576 Compute Module with REAL CM4 Compatibility
- [sbc compare](https://sbc.compare/83-armsom-cm5-8gb): CM5  Benchmark Comparison on sbc.compare

<span id="cm5-io-doc-section-6" className="armsom-section-anchor" />

### CM5-IO · What do others say about the CM5? {#cm5-io-what-do-others-say-about-the-cm5}

- [itsfoss ArmSoM-CM5](https://itsfoss.com/armsom-cm5)：ArmSoM CM5 Powerful Replacement for Raspberry Pi CM4
- [Technically Unsure](https://www.youtube.com/watch?v=pfsBDO3XehA&list=PLtGrcSFVfrfRbFqx8nbtYvVVwbHp_Nza4): ArmSoM CM5 | Can it Beat the Raspberry Pi CM5?

## Use case

- [edge machine learning](https://www.armsom.org/post/accelerating-conservation-science-with-armsom-cm5-som): edge machine learning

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

### CM5-IO · Notes {#cm5-io-notes}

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
