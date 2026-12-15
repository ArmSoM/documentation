---
title: "ArmSoM AIM3 | RK3568B2 Compute Module Documentation"
image: /img/armsom-social-card.png
description: ArmSoM-AIM3
keywords: [armsom, armsom-aim3, RK3568  Development Boards, RK3568 Core borad, rockchip]
sidebar_label: "AIM3"
sidebar_position: 3
slug: /armsom-aim3
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import ProductIntro from '@site/src/components/ProductIntro';

<ProductIntro model="aim3" title="AIM3 Product Overview" />

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Overview
ArmSoM-AIM3 is a mid-to-high-end general-purpose System-on-Chip (SoC) featuring high performance and low power consumption. Built on 22nm process technology, it integrates:
- Quad-core ARM Cortex-A55 CPU @ 2GHz
- ARM Mali G52 GPU
- NPU supporting INT8/INT16/FP16/BFP16 with 1 TOPS@INT8 computing power
- Advanced video processing unit supporting:
  - 4Kp60 H.265/VP9 decoding
  - 1080p60 H.264 encoding

### Key Specifications
- **SOC**: Rockchip RK3568
- **Memory**: 2/4/8GB LPDDR4x
- **Storage**: 8/16/32/64GB eMMC
- **Module input voltage**: 4.0V recommended; must not exceed 5.5V. Peak input current: 3A.
- **Operating Temp**: 0℃ ~ 60℃
- **Dimensions**: 92×62×14.6mm
- **OS Support**:
  - Official: Android 12, Debian 11, Buildroot
  - Community: Armbian

### Module power supply guidance {#module-power-supply}

| Item | Guidance |
| --- | --- |
| Recommended supply voltage | 4.0V DC |
| Input voltage ceiling | 5.5V; a ceiling that must not be exceeded, not the recommended operating voltage |
| Peak input current | 3A at the module input, excluding the carrier and peripherals |

**Can the module be powered directly from 5V?**

Use a regulated 4.0V supply as the design target rather than adopting 5V as the default. The PMIC input must not exceed 5.5V. DC-DC output error, startup overshoot or load transients can raise the input above this limit and damage the PMIC. Allow voltage margin instead of relying only on the nominal supply rating.

The supply must support the module’s 3A peak input current, with additional allowance for the carrier, peripherals and load transients. Check voltage, ripple and startup/load-switching overshoot at the module input. These values apply only to the module input; follow the separate specifications for carrier DC jacks, USB and peripheral supplies. Do not connect a carrier input such as 12V directly to module power pins.


<span id="doc-section-2" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## User Manual {#getting-started}
<a href="./armsom-aim7#aim-io-user-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>AIM-IO User Manual</h2>
            <p>Quick Start Guide for AIM-IO</p>
        </div>
    </div>
</a>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Hardware Specifications

### Interface Layout
![ArmSoM-AIM3-a](/img/aim/aim3-a.png)

<div className="armsom-image-caption">ArmSoM-AIM3-a</div>

![ArmSoM-AIM3-b](/img/aim/aim3-b.png)

<div className="armsom-image-caption">ArmSoM-AIM3-b</div>


:::tip
All GPIO pins maintain compatibility with NVIDIA Jetson TX2 & Nano development boards, with identical form factor.
:::

### Block Diagram

<details>
    <summary>Rockchip RK3568B2 (SoC)</summary>

![Rockchip RK3568B2](/img/sige/rk3568b2.png)

</details>

### Detailed Specifications
<details>
    <summary>Full Hardware Specifications</summary>

<table>
    <thead>
        <tr>
            <th>Category</th>
            <th>Features</th>
      </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th>Display</th>
            <td><li>1× HDMI interface</li><li>1× eDP interface, exposed separately from HDMI</li><li>1× 4-lane MIPI DSI interface; the carrier must route the required lanes</li></td>
        </tr>
        <tr>
            <th>Camera</th>
            <td><li>2x 2-lane MIPI CSI (2.5Gbps per lane)</li></td>
        </tr>
        <tr>
            <th>Networking</th>
            <td>
              <li>1x GMAC with RGMII/RMII interface</li>
              <li>10/100/1000Mbps support</li>
            </td>
        </tr>
        <tr>
            <th>high-speed</th>
            <th><li>1x PCIe 2.0</li>
            <li>1x PCIe 3.0x2</li>
            <li>1x SATA</li>
            </th>
        </tr>
        <tr>
            <th>USB</th>
            <td><li>1x USB 3.0 (Gen1)</li><li>3x USB 2.0</li></td>
        </tr>
        <tr>
            <th>I/O</th>
            <td><li>Debug UART x1, UART+FC x2</li>
                <li>SPI x2, I2C x4 (1.8V/3.3V)</li>
                <li>CAN x1, I2S x2</li>
                <li>SD 4.0/SDIO 3.0</li>
                <li>PWM x4, GPIOs</li></td>
        </tr>
    </tbody>
</table>
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Development Resources

### SDK Sources

<div class="cards">
<a href="https://github.com/armbian/build" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Armbian</h2>
            <p>Armbian Linux build framework</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/rockchip-kernel" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>AIM3 Linux</h2>
            <p>Rockchip Linux kernel</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/u-boot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>AIM3 U-Boot</h2>
            <p>Bootloader source code</p>
        </div>
    </div>
</a>

<a href="./advanced-manual/rknn-llm" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>RKNN-LLM</h2>
            <p>Deploy AI models on Rockchip</p>
        </div>
    </div>
</a>
</div>

### Official Images
ArmSoM provides the following official system images. Select the matching product folder and image version in the shared drive.

| OS | Description | Download |
|:---:|:---|:---:|
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 for AIM3:** <br/>Debian 12 (Bookworm) system images. Open the matching product folder in the shared drive; available versions and desktop variants are listed there. | [Google Drive root folder](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![android](/img/sige/android.png) | **Android 12 for AIM3:**  Enhanced privacy controls & AI-powered features | Coming Soon |

[Flash a system image](./getting-start/flash-img)

### Community Images
| OS | Description | Download |
|:---:|:---|:---:|
| ![armbian](/img/armbian-logo.png) | **Armbian for AIM3:**  Customizable Linux builds for SBCs | [Armbian Image](https://armbian.com/boards?vendor=armsom) |

### Hardware Resources {#hardware-resources}

Open the AIM3 folder in Google Drive.

<div class="cards">
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📦</i>
        </div>
        <div class="content">
            <h2>AIM3 · Schematics</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📐</i>
        </div>
        <div class="content">
            <h2>AIM3 · 2D drawings</h2>
        </div>
    </div>
</a>
</div>

<span id="doc-section-5" className="armsom-section-anchor" />

## Certifications
- CE/FCC/RoHS compliant

<span id="doc-section-6" className="armsom-section-anchor" />

## Availability
ArmSoM-AIM3 will remain in production until at least August 2034.

## Purchasing
- Official Store: 
- OEM inquiries: sales@armsom.org

## Important Notes
:::caution [ESD Protection]
1. Always wear anti-static wrist straps when handling
2. Store in anti-static bags when not in use
3. Avoid direct contact with IC components
:::

:::danger [Thermal Management]
- Chip surface temperature may exceed 60°C without cooling
- Use official [cooling kits](./sige-active-cooling-kit) or third-party solutions
- Ensure proper ventilation during operation
:::
