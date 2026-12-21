---
title: "ArmSoM CM7S｜RK3588S 核心板文档"
description: "ArmSoM CM7S 是一款基于 RK3588S 的核心板，面向嵌入式 AI 与多媒体系统，提供八核 CPU、最高 6 TOPS NPU 算力、内存配置选择及高密度载板接口。"
keywords: [ArmSoM CM7S, RK3588S核心板, 计算机模块, 嵌入式AI, 载板开发]
sidebar_label: "CM7s"
sidebar_position: 5
slug: /armsom-cm7s
image: /img/cm/armsom-cm7s.jpg
hide_title: true
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 5
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<ProductIntro model="cm7s" />

让我们在 5 分钟内了解 ArmSoM-CM7s 和 ArmSoM-CM7s-IO

<span id="doc-section-1" className="armsom-section-anchor" />

## CM7s 简介

**ArmSoM-CM7s 核心板：尺寸小巧，性能强悍，专为深度嵌入式场景打造。**
板载瑞芯微 RK3588S 8核 64位旗舰处理器（4×Cortex-A76 @ 2.4GHz + 4×Cortex-A55 @ 1.8GHz），采用 8nm 先进工艺，兼具出色算力与优秀功耗比。集成 ARM Mali-G610 高性能 GPU，全面兼容 OpenGL ES 3.2、OpenCL 2.2 及 Vulkan 1.2 图形 API；内置 6 TOPS 强劲 NPU，支持 INT4/INT8/INT16 混合精度运算，轻松胜任端侧 AI 推理。

模块提供丰富的总线与扩展接口，支持多种容量 eMMC 闪存，可广泛赋能工业物联网、边缘计算及智能终端领域。

![ArmSoM-CM7s](/img/cm/armsom-cm7s.jpg)

<div className="armsom-image-caption">ArmSoM-CM7s</div>


:::tip Rockchip RK3588s
依托强大的生态系统以及各式各样的扩展配件，ArmSoM 可以帮助用户轻松实现从创意到原型再到批量生产的交付，是创客、梦想家、业余爱好者的理想创意平台。
:::

:::tip
armsom-cm7sv1.1 CN2 第2pin和第4pin不工作，将在下个v1.2 版本修复
:::

### 关键参数

* **SOC**：Rockchip RK3588S（8nm LP制程）
* **CPU**：8核64位（4×Cortex-A76@2.4GHz + 4×Cortex-A55@1.8GHz）
* **GPU**：ARM Mali-G610 3D GPU，支持 OpenGL ES3.2 / OpenCL 2.2 / Vulkan 1.2
* **NPU**：6TOPS 算力，支持 INT4/INT8/INT16 混合运算
* **RAM**：支持 4GB/8GB/16GB/32GB LPDDR4/LPDDR4x
* **eMMC**：32/64/128/256GB eMMC
* **接口**：板载 3×100pin 连接器（DF40C-100DP-04V），支持 Type-C/DP1.4、HDMI 2.1/eDP1.3、MIPI DPHY/CSI、USB3.0/2.0、SATA III/PCIe 2.1 ×1、SDIO3.0/RGMII、SDMMC 及 I2C/I2S/UART/SPI/CAN/PWM/GPIO 等复用总线与控制引脚
- **核心板输入电压**：建议 4.0V；最高不得超过 5.5V
* **尺寸**：55 x 40 x 1.6 毫米
* **工作温度**：0℃ ~ 80 ℃
- **峰值输入电流**：3A
* **输出**：DC 3.3V MAX 600mA 和 DC 1.8V MAX 600mA
* **PCB尺寸**：55 x 40 x 1.6 毫米（长 x 宽 x 厚）
### 核心板供电建议 {#module-power-supply}

| 项目 | 说明 |
| --- | --- |
| 推荐供电电压 | 4.0V DC |
| 输入电压上限 | 5.5V；这是不可超过的上限，不是推荐工作电压 |
| 峰值输入电流 | 3A（核心板输入侧，不包含载板及外设） |

**核心板可以直接使用 5V 供电吗？**

建议以稳压 4.0V 作为设计目标，不建议把 5V 作为默认供电方案。PMIC 输入电压最高为 5.5V；DC-DC 输出误差、上电过冲或负载变化引起的瞬态过压可能使输入超过该上限，损坏 PMIC。因此，电源设计需留出电压裕量，而不能仅按电源标称值判断。

电源应能满足核心板 3A 的峰值输入电流，并为载板、外设及负载瞬态另外预留余量。请在核心板输入端核查电压、纹波与上电/负载切换过冲。这里的参数仅针对核心板输入；载板 DC 插座、USB 及外设电源请遵循各自规格，不要将载板的 12V 等输入直接接到核心板供电引脚。


### 核心板接口与复用功能 {#module-interfaces}

CM7s 通过板对板连接器引出显示、摄像头、USB 和存储扩展信号，便于根据应用需求设计载板。下表描述的是核心板的信号能力；实际插座数量和可用功能取决于载板设计与软件配置。

| 接口类别 | 数量与功能 | 说明 |
| --- | --- | --- |
| Type-C / DisplayPort | 1 组 USB 3.0 / DP 1.4 信号 | 原理图列出 4-lane DP、Type-C USB 及 USB + 2-lane DP 组合模式；实际支持取决于载板与软件。 |
| HDMI / eDP | 1× HDMI 2.1 或 eDP 1.3 | 同组复用接口，不能按两个独立接口累计。 |
| USB | Type-C USB 3.0 通道 + 1 组可选 USB 3.0 高速复用通道；3× USB 2.0 | Type-C 通道与下方高速扩展接口组 2 是不同资源。USB 2.0 为 1× OTG + 2× Host；不要将复用功能或 Hub 下行端口重复累计。 |
| SDMMC | 1× SDMMC | 可用于载板上的存储扩展。 |
| SDIO / RGMII | SDIO 3.0 或 RGMII | 同组复用信号，按载板设计选择功能，不作为两个独立接口累计。 |
| MIPI D-PHY TX | 1× 4-lane + 1× 2-lane | 两组发送接口，用于显示扩展。 |
| MIPI D-PHY RX | 2× 2-lane | 两组接收接口，用于摄像头扩展。 |
| MIPI CSI RX | 1× 4-lane 或 2× 2-lane | 两种通道组织方式，按摄像头接线与配置选择。 |
| 高速扩展接口组 1 | 1× SATA III 或 PCIe 2.1 ×1 | 同组信号选择一种功能。 |
| 高速扩展接口组 2 | 1× SATA III、PCIe 2.1 ×1 或 USB 3.0 | 同组信号选择一种功能，不表示三种接口可以同时使用。 |

:::note 载板设计与接口复用
“或（or）”表示同组信号的备选功能，不应将各选项叠加计算为可同时使用的端口。 Type-C / DP 通道另有 USB + DP 组合模式，不能简单视为始终二选一。Type-C 是连接器形式，DP、USB 等功能还需相应的载板电路支持。具体引脚、通道映射和可同时启用的组合，请结合对应硬件版本的原理图、引脚定义和设备树配置确认。
:::

<span id="doc-section-2" className="armsom-section-anchor" />

## CM7s 硬件信息

### 硬件接口

![ArmSoM-CM7s-front & back](/img/cm/cm7s-interface.jpg)

<div className="armsom-image-caption">ArmSoM-CM7s-front &amp; back</div>


:::tip
- 设计为板对板连接器
:::

### ArmSoM CM7s vs 树莓派 CM5
以下是 ArmSoM CM7s 和 树莓派 CM5 的规格对比表格：

| 规格                   | ArmSoM CM7s                             | 树莓派 CM5                     |
|------------------------|-----------------------------------------|--------------------------------|
| **处理器**             | **RK3588S SoC**                         | Broadcom BCM2712               |
| **CPU架构**            | **四核 ARM Cortex-A76 & 四核Cortex-A55** | 四核 ARM Cortex-A76            |
| **GPU**                | **ARM Mali-G610 MP4**                   | VideoCore VII                |
| **NPU**                | **6TOPS 算力，支持 INT4/INT8/INT16 混合运算** | 无内置NPU                |
| **内存**               | **最高支持 32GB LPDDR4X**                 | 2GB、4GB、8GB、16GB LPDDR4       |
| **存储**               | eMMC 存储（可选容量）                     | eMMC 存储（可选容量）        |
| **显示输出**           | HDMI 2.1 / eDP 1.3；USB 3.0 / DP 1.4 通道（含 USB + DP 组合模式） | 2x HDMI 2.0                    |
| **视频分辨率**         | **支持8K@60fps**                         | 支持4K@60fps                   |
| **网络接口**           | GMAC 信号引出；RJ45 位于 CM7s-IO | 1x 千兆以太网接口               |
| **USB接口**            | Type-C USB 3.0 + 可选高速复用 USB 3.0；3× USB 2.0 | 2xUSB3.0，1xUSB2.0       |
| **GPIO**               | 通过板对板连接器引出 GPIO；40 针排针位于 CM7s-IO | 40针 GPIO                      |
| **扩展性**             | 1× SATA III / PCIe 2.1 ×1；1× SATA III / PCIe 2.1 ×1 / USB 3.0（组内复用） | 1x PCIe 2.0         |
| **相机接口**           | 2× 2-lane D-PHY RX；CSI RX：1× 4-lane 或 2× 2-lane | 2x 4通道 MIPI CSI     |
| **显示接口**           | MIPI D-PHY TX：1× 4-lane + 1× 2-lane | 2x 4通道 MIPI DSI                    |
| **电源输入**           | 建议 4.0V；最高不得超过 5.5V | 5V                          |
| **尺寸**               | 55mm x 40mm                               | 55mm x 40mm                    |
| **操作系统支持**       | Debian, Android, Ubuntu, Armbian等         | Raspberry Pi OS, Ubuntu, 其他  |
| **主要用途**          | 高端平板、边缘计算、人工智能、云计算、AR/VR、智能安防、智能家居等  | 嵌入式系统、工业控制、AI/机器学习、数字标牌、物联网、边缘计算       |

### 产品框图

![ArmSoM-CM7s-product](/img/cm/cm7s-product.png)

<div className="armsom-image-caption">ArmSoM-CM7s-product</div>


### 硬件规格
<table>
    <thead>
        <tr>
            <th>类别</th>
            <th>功能</th>
      </tr>
    </thead>
    <tbody align="left">
    <tr>
            <th>SOC</th>
            <th><li>RockChip RK3588S</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3588S 四核 Cortex-A76@ 2.4GHz 和四核 Cortex-A55@ 1.8GHz，8纳米制程</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>ARM Mali-G610 MP4 GPU</li><li>ARM Mali-G610 MP4四核GPU，支持OpenGL ES 1.1/2.0/3.2、OpenCL 2.2、Vulkan 1.1/1.2，算力450 GFLOPS</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS@INT8</li><li>支持 INT4，INT8，INT16，FP16 混合运算</li><li>支持深度学习框架：TensorFlow、PyTorch、Caffe等。</li></th>
        </tr>
         <tr>
            <th>VPU/编解码</th>
            <th><li>硬解码：支持8K@60fps (H.265/VP9/AVS2)、8K@30fps (H.264)、4K@60fps (AV1)。</li><li>硬编码：8K@30fps (H.265/H.264)，支持同编同解</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>集成4800万像素ISP，支持HDR和3DNR</li></th>
        </tr>
        <tr >
            <th>RAM</th>
            <th><li>支持 4GB/8GB/16GB/32GB LPDDR4/LPDDR4x</li></th>
        </tr>
        <tr >
            <th>Flash</th>
            <th><li>32GB/64GB/128GB/256GB eMMC</li><li>引出 SDMMC 信号，microSD 插座位于载板</li><li>引出 PCIe 2.1 ×1 信号；CM7s-IO 提供 M.2 Key M 插座（PCIe 2.1 ×1）</li></th>
        </tr>
        <tr>
            <th>显示</th>
            <th><li>1× HDMI 2.1 或 eDP 1.3；HDMI 支持 8K@60Hz 或 4K@120Hz</li><li>1 组 USB 3.0 / DP 1.4 信号，含 USB + DP 组合模式；DP 分辨率最高可达 8K@30Hz</li><li>MIPI D-PHY TX：1× 4-lane + 1× 2-lane；MIPI DSI 分辨率最高可达 4K@60Hz</li></th>
        </tr>
        <tr>
            <th>摄像头</th>
            <th><li>MIPI D-PHY RX：2× 2-lane</li><li>MIPI CSI RX：1× 4-lane 或 2× 2-lane</li><li>每 lane 最高 2.5Gbps；实际可用组合取决于载板接线与软件配置</li></th>
        </tr>
        <tr>
            <th>网络</th>
            <th>
              <li>1x GMAC，提供 RGMII / RMII 接口引出</li><li>SDIO 3.0 或 RGMII：同组信号复用，按载板设计选择</li>
            </th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>接口组 1：1× SATA III 或 PCIe 2.1 ×1</li><li>接口组 2：1× SATA III、PCIe 2.1 ×1 或 USB 3.0</li><li>各组复用功能择一使用</li></th>
        </tr>
         <tr>
            <th>USB</th>
            <th><li>Type-C USB 3.0 通道；另有 1 组可选 USB 3.0 高速复用通道；3× USB 2.0</li><li>可选 USB 3.0 通道与高速扩展接口组 2 的 PCIe / SATA 复用；Type-C 通道独立于该组</li><li>Type-C / DP 功能取决于载板设计</li></th>
        </tr>
        <tr>
            <th>音频</th>
            <th><li>SPDIF_Tx x2</li><li>I2S x4</li><li>PDM x2</li></th>
        </tr>
         <tr>
            <th rowspan="3">Others</th>
            <th ><li>UART DEBUG x1</li><li>风扇控制与 RTC 相关信号引出；风扇插座、RTC 芯片和电池插座位于 CM7s-IO</li></th>
        </tr>
    </tbody>
</table>

### RK3588S框图
<details>
    <summary>
        RK3588S 框图
    </summary>
    <img
  src="/img/sige/rk3588s.png"
  alt="rk3588S block diagram"
  className="session-details-live-video"/>
</details>

### 引脚定义

![ArmSoM-cm7s-pinlist](/img/cm/cm7s-pinlist.png)

<div className="armsom-image-caption">ArmSoM-cm7s-pinlist</div>


<a href="https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms#list/path=%2F" class="btn">
  <span>ArmSoM-CM7s_Pinout</span>
</a>
<br/>

### 硬件资料

获取 CM7s 与 CM7s-IO 的原理图、DXF 等硬件资料

<a href="https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms#list/path=%2F" class="btn">
  <span>百度网盘链接</span>
</a>
<br/>

<div class="cards">
    <a href="https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms#list/path=%2F" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>CM7s / CM7s-IO SCH</h2>
            </div>
        </div>
</a>

<a href="https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms#list/path=%2F" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>CM7s / CM7s-IO 2D</h2>
        </div>
    </div>
</a>

<a href="https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms#list/path=%2F" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>CM7s / CM7s-IO SMD</h2>
        </div>
    </div>
</a>

<a href="https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms#list/path=%2F" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📑</i>
        </div>
        <div class="content">
            <h2>Datasheet</h2>
        </div>
    </div>
</a>
<a href="https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms#list/path=%2F" class="card-link">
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

## CM7s-IO 简介
CM7s-IO是 ArmSoM CM7s的 IO 板，尺寸为 100x79x41 毫米，适用于需要快速进行 ArmSoM CM7s 平台功能评估、外设驱动调试和系统原型的开发阶段，也可作为工业网关、边缘 AI 推理终端、多媒体交互设备等产品的硬件底板参考设计，帮助用户从原型验证平滑过渡到批量部署。

<span id="doc-section-4" className="armsom-section-anchor" />

## CM7s-IO 硬件信息

### 硬件规格

CM7s-IO板是专为CM7s计算模块设计的扩展板，旨在帮助完成系统和嵌入式板开发。

- 1x HDMI输出, 1x Typec(DP)输出
- 4× USB 3.0 Type-A（由 RTS5411S USB Hub 扩展，共享上行链路）
- 支持千兆以太网 RJ45
- 通过USB Type-C进行固件闪存和设备模式
- GPIO：40针扩展头
- 电源连接器：DC Barrel插孔，用于12V电源输入
- 扩展：M.2（M键，PCIe 2.1 ×1）、microSD
- MIPI DSI：1x 4通道MIPI DSI，支持最高4K@60fps（x4）
- MIPI CSI0：1x 4通道MIPI CSI，每条通道最高2.5Gbps
- MIPI CSI1：1x 2通道MIPI CSI，每条通道最高2.5Gbps
- 其他：HPOUT,FAN,VRTC
- 尺寸：100 x 79 x 1.6 毫米 (3.94 × 3.11 × 0.06 英寸)
- 重量:  60g

### 硬件接口

![ArmSoM-CM7s-IO](/img/cm/cm7s-io-layout.png)

<div className="armsom-image-caption">ArmSoM-CM7s-IO</div>


:::tip
CM7s-IO Board 使用12V DC供电。
:::
### 引脚定义

<details id="board-40pin">
    <summary>
       40-PIN 座子
    </summary>


![ArmSoM CM7S 40Pin](/img/board-pinouts/cm7s-40pin.svg)

[打开高清引脚图](/img/board-pinouts/cm7s-40pin.svg)

依据 CM7S-IO V1.0 原理图核查。图中数字为物理引脚号，NC 为未连接，DNP 为元件默认不装。复用功能需匹配系统配置；GPIO传统编号不是 Linux gpiochip 行号。

<div className='gpio_style'>

| GPIO 编号（传统） | 功能 | 物理脚 | 物理脚 | 功能 | GPIO 编号（传统） |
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
0.8mm 连接器(CN5)

|Pin |Assignment |   Description |
 :--------: | :---------: | :--------: | 
|1    | VCC5V0_DEVICE_S0 | 5V 电源输出 |
|2    | GND | 地 | 
|3    | 受控回路端 | 接 Q45 集电极，经 Q45/Q46 电路受 FAN_PWM6_M0 控制；不是直接引出的逻辑 PWM 脚 |
</details>

<details>
    <summary>
        HPOUT
    </summary>
0.8mm 连接器(CN4)

|Pin        | Assignment  | Description|
|:--------: | :---------: | :--------:  | 
|1          | AOR         | 右声道      |
|2          | AOL         | 左声道      |
|3          | GND         | 地          |
</details>

<details>
    <summary>
        VRTC
    </summary>

0.8mm 连接器(J27)

|Pin        | Assignment  | Description|
 :--------: | :---------: | :--------: | 
|1          | +         | 正极  |
|2          | -         | 负极  |
</details>

<span id="doc-section-5" className="armsom-section-anchor" />

## 使用手册

<a href="#使用手册-1" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>CM7s-IO 使用手册</h2>
            <p>如何开始使用你的CM7s-IO套件</p>
        </div>
    </div>
</a>

<span id="doc-section-6" className="armsom-section-anchor" />

## 开发资料

### SDK源码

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

### 网盘链接
百度网盘总链接，包括软件资料、硬件资料：
<a href="https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms#list/path=%2F" class="btn">
  <span>百度网盘链接</span>
</a>

### 官方镜像

ArmSoM 提供以下官方系统镜像，请在网盘中按产品型号选择所需版本。[如何烧录系统镜像？](/getting-start/flash-img)📤📤

以下系统已由ArmSoM官方测试验证：

| 标识 | 系统镜像 | 下载入口 |
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **适用于 CM7s-IO 的 Debian 12：** <br/>Debian 12（Bookworm）系统镜像。请在网盘中选择对应产品文件夹，镜像版本及桌面类型以实际文件为准。 | [百度网盘总目录](https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms#list/path=%2F) |
| ![Ubuntu](/img/sige/ubuntu.png) | **适用于 CM7s-IO 的 Ubuntu 22.04 LTS：** <br/>Ubuntu 22.04 LTS（Jammy Jellyfish）系统镜像。请在网盘中按产品型号选择对应镜像。 | [百度网盘总目录](https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms#list/path=%2F) |

### 第三方镜像

| 标识 | 介绍 | 固件下载 |
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **适用于 CM7s-IO 的 Armbian：** <br/>  Armbian 是一个计算构建框架，允许用户根据各种单板计算机的可变用户空间配置创建带有工作内核的即用镜像。它为一些支持的单板计算机提供各种预构建镜像，通常基于 Debian 或 Ubuntu。 | [Armbian 固件下载](https://armbian.com/boards/armsom-cm7s-io) |

## 使用手册
### 1. 入门准备

#### 工具准备

先给套件准备电源，再从板载 eMMC 和 microSD 中选择一种启动方式。其余设备按用途准备。

| 使用场景 | 需要准备什么 |
| --- | --- |
| 套件供电 | CM7s + CM7s-IO V1.0，以及 12 V 直流电源适配器。圆头插头外径 5.5 mm，须与插座直径 2.0 mm 的中心针匹配。 |
| 写入板载 eMMC | 用支持数据传输的 USB-C 线将 CM7s-IO 的 USB-C 接口连接到电脑，烧录时保持供电。 |
| 从 microSD 启动 | 一张至少 8 GB、Class 10 或以上的 microSD（TF）卡和一个读卡器。 |
| 本地桌面 | HDMI 显示器、配套视频线、键盘和鼠标。 |
| 通过 SSH 远程登录 | 首次安装时配置主机名、用户账号、网络和 SSH。有线连接另备网线。 |
| 摄像头 | 四通道 OV13850 可用 [ArmSoM Camera Module 1](./armsom-camera-module1)。双通道 IMX219 可用 [Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) 或 [ArmSoM Camera Module 2](./armsom-camera-module2)。 |
| MIPI 显示屏 | [Display 10 HD](./armsom-display-10-hd) |
| 按需连接 | 3.5 mm 有线耳机。录音可直接使用板载麦克风。 |

ArmSoM 已验证的 SanDisk 卡包括 32 GB microSD（开发）、32 GB 行车记录仪或监控专用卡（长期运行）、8 GB Class 10 和 128 GB Class 10 microSDXC（48 MB/s）。

#### 电源

整套使用时，将 12 V DC 电源接到 CM7s-IO 的圆口，极性为内正外负。

#### 登录系统所需账号
| 用户名 | 密码
| :----: | :----: |
| root | root | 
| armsom | armsom | 

#### 配件

我们为 ArmSoM-CM7s-IO 设计的官方配件旨在帮助您从计算机获得最佳性能。

<div class="cards cards--two-column">
<a href="./armsom-display-10-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-10hd.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Display-10-hd</h2>
        <p>10.1 英寸触摸屏显示器，可用于娱乐系统和信息仪表板等交互式项目。</p>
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
        <p>camera-module1适用OV13850，是低功耗相机模块</p>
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
        <p>采用 Sony IMX219 传感器的 800 万像素 MIPI CSI-2 摄像头模组。</p>
    </div>
</div>
</a>

<a href="./sige-active-cooling-kit#cm5-cm7s" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/heatsinks/cm5-cm7s-front-optimized.webp')} alt="ArmSoM 主动散热套件 · CM5 / CM7S" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>ArmSoM 主动散热套件</h2>
        <p>适用于 CM5 / CM7S 的散热器和风扇套件。</p>
    </div>
</div>
</a>
</div>

### 2. 烧录方式选择

<FlashOptions model="cm7s" />

## 接口与性能测试

### 3. 接口使用

如果您是首次使用 CM7s Kit，请先熟悉下各产品 [CM7s硬件接口](./armsom-cm7s#硬件接口) 和 [CM7s-IO硬件接口](./armsom-cm7s#硬件接口-1)，以便于您更好的理解后续的内容。

#### 3.1 调试串口

将 USB 转 TTL 串口模块（CH340）接到 CM7s-IO 的 40 针排针上。TX 与 RX 交叉连接，GND 接 GND。

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![CM7s-IO 调试串口接线。第 6 脚 GND 接 GND，第 8 脚 TX 接 RX，第 10 脚 RX 接 TX。](/img/cm/cm-io-debug-uart.svg)

<figcaption>按图示方向，RESET 按键在左侧，右列从第 2 脚开始向下按偶数编号。</figcaption>
</figure>

:::tip
串口通讯参数
 - 波特率：1500000
 - 数据位：8
 - 停止位：1
 - 校验位：无
 - 流控：无
:::

#### 3.2 以太网口

1. 首先将网线的一端插入 ArmSoM-CM7s-IO 的以太网接口，网线的另一端接入路由器，并确保
网络是畅通的
2. 系统启动后会通过 DHCP 自动给以太网卡分配 IP 地址，不需要其他任何配置
3. 在 ArmSoM-CM7s 的 Linux 系统中查看 IP 地址的命令如下所示，其中end1就是以太网卡设备名称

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
ArmSoM-CM7s 启动后查看 IP 地址有三种方法：

- 接 HDMI 显示器，然后登录系统使用终端输入 ip a 命令查看 IP 地址
- 接[调试串口](#31-调试串口)进入终端输入 ip a 命令来查看 IP 地址
- 如果没有调试串口，也没有 HDMI 显示器，还可以通过路由器的管理界面来查看ArmSoM-CM7s 网口的 IP 地址。不过这种方法经常有人会无法正常看到 ArmSoM-CM7s 的 IP 地址。如果看不到，调试方法如下所示：
    - 首先检查 Linux 系统是否已经正常启动，如果ArmSoM-CM7s的绿灯常亮，一般是正常启动了，如果只亮红灯，说明系统都没正常启动。
    - 检查网线有没有插紧，或者换根网线试下。
    - 换个路由器试下，路由器的问题有遇到过很多，比如路由器无法正常分配IP 地址，或者已正常分配 IP 地址但在路由器中看不到。
    - 如果没有路由器可换就只能连接 HDMI 显示器或者使用调试串口来查看 IP地址。

:::tip
另外需要注意的是ArmSoM-CM7s DHCP 自动分配 IP 地址是不需要任何设置的。
:::


4. 使用工具 ping 判断是否连通网络。

测试网络连通性的命令如下，ping 命令可以通过 Ctrl+C 快捷键来中断运行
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
只有普通用户需要使用sudo，root用户不需要
:::

#### 3.3 HDMI

CM7s-IO 最高支持hdmi 8Kp60

1. 使用 HDMI 线连接 CM7s-IO 和 HDMI 显示器
2. 启动 linux 系统后如果 HDMI 显示器有图像输出说明 HDMI 接口使用正常

:::tip
注意，很多笔记本电脑虽然带有 HDMI 接口，但是笔记本的 HDMI 接口一般只有输出功能，并没有 HDMI in 的功能，也就是说并不能将其他设备的 HDMI 输出显示到笔记本的屏幕上。
当想把开发板的 HDMI 接到笔记本电脑 HDMI 接口时，请先确认清楚您的笔记本是支持 HDMI in 的功能。
当 HDMI 没有显示的时候，请先检查使用的系统是否是带桌面的版本，如果是服务器版本只能看到终端
:::

##### HDMI 转 VGA 显示测试
1. 需要准备下面的配件
- HDMI 转 VGA 转换器
- 一根 VGA 线，支持 VGA 接口的显示器

2. HDMI 转 VGA 显示测试如下所示

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip
使用 HDMI 转 VGA 显示时，CM7s Kit 和Linux系统是不需要做任何设置的，只需要开发板 HDMI 接口能正常显示就可以了。所以如果测试有问题，请检查 HDMI 转 VGA 转换器、VGA 线以及显示器是否有问题。
:::

#### 3.4 DP 显示（Type-C）

CM7s-IO 的 Type-C 接口支持 DisplayPort（DP）视频输出。连接支持 Type-C 视频输入的显示器时，请使用支持 **DP Alt Mode 视频传输的全功能 USB-C 转 USB-C 线**，普通仅充电的 Type-C 线无法传输视频。

如果显示器使用标准 DP 接口，请使用 **USB-C 转 DisplayPort 视频线**，并确认支持从 Type-C（DP Alt Mode）端向 DP 显示器输出视频。

#### 3.5 USB

##### 连接 USB 鼠标或键盘测试
1. 将 USB 接口的键盘插入CM7s的 USB 接口中
2. 连接CM7s到 HDMI显示器
3. 如果鼠标或键盘能正常操作系统说明 USB 接口使用正常（鼠标只有在桌面版的系统中才能使用）

##### 连接 USB 存储设备测试
1. 首先将 U 盘或者 USB 移动硬盘插入 ArmSoM-CM7s 的 USB 接口中
2. 执行下面的命令如果能看到 sdX 的输出说明 U 盘识别成功
```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0   30720000 sda
   8        1   30718976 sda1
```
3. 使用 mount 命令可以将 U 盘挂载到/mnt 中，然后就能查看 U 盘中的文件了

```bash
armsom@armsom:~$ mkdir -p /test
armsom@armsom:~$ sudo mount /dev/sda1 /test/
mount: /test: /dev/sda1 already mounted on /test.
```

4. 挂载完后通过 df -h 命令就能查看 U 盘的容量使用情况和挂载点

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda1        30G   64K   30G   1% /test
```

##### USB 摄像头 {#cm7s-usb-camera}

1. 将支持 UVC 的 USB 摄像头接到 CM7s-IO 的 USB Host 接口。

2. 使用 `v4l2-ctl --list-devices` 查找 USB 摄像头的采集节点。本例使用 `/dev/video40`。
```bash
v4l2-ctl --list-devices
v4l2-ctl -d /dev/video40 --list-formats-ext
```

桌面系统会话中，可使用如下命令硬解预览，以`/dev/video40`采集节点为例：

```bash
gst-launch-1.0 v4l2src device=/dev/video40 \
  ! 'image/jpeg,width=1920,height=1080,framerate=30/1' \
  ! jpegparse ! mppjpegdec format=NV12 dma-feature=true \
  ! glimagesink sync=false
```

![usb-camera](/img/general-tutorial/usb-camera.webp)

<div className="armsom-image-caption">usb-camera</div>

#### 3.6 M.2 Key M

CM7s-IO 提供 M.2 Key M 连接器：

- 产品的背面有一个带有M.2 Key M 连接器。 板上有一个标准的 M.2 2280 安装孔，可以部署 M.2 2280 NVMe SSD。  
  **<font color='red'>注意：该 M.2 接口不支持 M.2 SATA SSD。</font>**

接好 NVMe 设备后，尝试挂载到新建目录，挂载成功即可
```
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ sudo mount /dev/nvme0n1 temp
```

#### 3.7 Micro SD card slot

CM7s-IO 板载标准的 microSD 卡槽,主要用作系统启动盘或扩展存储空间。

1. 当我们使用SD卡用作系统启动盘时，只需在上电前将制作好的SD启动卡插入到 Micro SD card slot，然后再上电，
CM7s 将优先从SD卡启动。

2. 当我们使用SD卡用于拓展存储空间时，可以按如下方式操作，首先查看SD卡插入时日志：
```bash
armsom@armsom:~$ [  293.228591] mmc_host mmc1: Bus speed (slot 0) = 148500000Hz (slot req 150000000Hz, actual 148500000HZ div = 0)
[  293.309039] dwmmc_rockchip fe2c0000.mmc: Successfully tuned phase to 155
[  293.309114] mmc1: new ultra high speed SDR104 SDHC card at address 0001
[  293.310505] mmcblk1: mmc1:0001 ASTC 7.44 GiB
[  293.326321]  mmcblk1: p1 p2
```
根据输出信息可以看出，系统已经识别到插入的 SD 卡（mmcblk1，容量7.44 GiB，分区p1和p2），然后我们确认 SD 卡设备信息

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
可以看到，文件系统分区为/dev/mmcblk1p2，接着我们按如下方式，挂载我们的 SD 卡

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

#### 3.8 音频

将 3.5 mm 有线耳机插入 CM7S-IO 的 CN4。录音使用 J9 上的板载麦克风。

系统启动时会自动配置板载模拟声卡。以下命令通过声卡 ID 指定模拟接口。

##### 1. 查看声卡 {#1-查看系统中的声卡}

```bash
aplay -l
arecord -l
```

在播放设备列表中找到 `rockchipes8388`。声卡编号可能随启动顺序变化。

##### 2. 测试左右声道 {#2-配置音频相关控件}

左右声道会各播放一次测试音。第二条命令播放右声道示例，可将文件路径换成自己的 WAV 文件。

```bash
speaker-test -D plughw:CARD=rockchipes8388,DEV=0 -c 2 -t wav -l 1
aplay -D plughw:CARD=rockchipes8388,DEV=0 /usr/share/sounds/alsa/Front_Right.wav
```

##### 3. 录音 {#3-录制音频}

对着麦克风说话，录制 5 秒。

```bash
arecord -D plughw:CARD=rockchipes8388,DEV=0 -f S16_LE -r 48000 -c 2 -d 5 /tmp/mic.wav
```

##### 4. 回放录音 {#4-播放音频}

```bash
aplay -D plughw:CARD=rockchipes8388,DEV=0 /tmp/mic.wav
```

#### 3.9 40 PIN

CM7s 提供了一个40pin针脚的GPIO座子，兼容于市面上大部分传感器的应用。

##### wiring-armbian 的方法

下载 wiringOP 的代码到开发板 [wiring-armbian](https://github.com/ArmSoM/wiring-armbian)

- 下载好 wiringOP 代码后，先编译安装，执行如下命令：
```bash
armsom@armsom:~$ cd wiring-armbian/
armsom@armsom:~$ chmod +x build
armsom@armsom:~$ sudo ./build
```

- 编译完成后，更改 /etc/armbian-release 文件内容里版型名称，改为 'armsom-cm7s'后保存退出即可
```bash
armsom@armsom:~$ sudo vi /etc/armbian-release
BOARD=armsom-cm7s
```

- 测试 gpio readall 命令的输出如下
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

- 设置 GPIO 口为输出模式，其中第三个参数需要输入引脚对应的 wPi 的序号

```bash
armsom@armsom:~$ sudo gpio mode 5 out
```

- 读取对应引脚当前的电平状态
```bash
armsom@armsom:~$ sudo gpio read 5
0
```

- 设置 GPIO 口输出高电平，设置完后可以使用万用表测量引脚的电压的数值，如果为 3.3v，说明设置高电平成功

```bash
armsom@armsom:~$ sudo gpio write 5 1
armsom@armsom:~$ sudo gpio read 5
1
```

- 设置 GPIO 口输出低电平，设置完后可以使用万用表测量引脚的电压的数值，如果为 0v，说明设置低电平成功
```bash
armsom@armsom:~$ sudo gpio write 5 0
armsom@armsom:~$ sudo gpio read 5
0
```

- 其他引脚的设置方法类似，只需修改 wPi 的序号为引脚对应的序号即可

#### 3.10 RGB LED

CM7s 有一个用户（绿灯）和一个电源指示灯（红灯）。

- 用户灯
  默认情况下为心跳灯，可由用户自行操控。

- 电源指示灯
  默认情况下，其常亮表示系统运行正常。

用户灯可通过命令控制用户灯

```bash
armsom@armsom:~$ echo 0 > /sys/class/leds/led-green-usr/brightness （关闭）
armsom@armsom:~$ echo 1 > /sys/class/leds/led-green-usr/brightness （常亮）
armsom@armsom:~$ echo heartbeat > /sys/class/leds/led-green-usr/trigger （恢复为心跳灯）
```

#### 3.11 RTC

- CM7s 板内集成一颗RTC时钟芯片 **LK8563S**，同时 CM7s-IO 上板载了一个VRTC座子，用于接RTC电池。

```bash
armsom@armsom:~$ sudo dmesg | grep -w rtc
[    2.024480] rtc-hym8563 6-0051: rtc information is invalid
[    2.032951] rtc-hym8563 6-0051: registered as rtc0
[    2.033959] rtc-hym8563 6-0051: setting system clock to 2021-01-01T12:00:00 UTC (1609502400)
```

- 找到rtc0，然后使用以下命令设置系统时间并同步到rtc0。

```bash
//读取RTC芯片当前时间
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 07:26:02.198445+08:00

//查看系统当前时间
armsom@armsom:~$ date
Tue Apr 28 07:26:38 AM CST 2026

//设置系统时间
armsom@armsom:~$ sudo date -s "2026-10-12 10:30:00"
Mon Oct 12 10:30:00 AM CST 2026

//将系统当前时间写入 RTC
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0

//然后读取 RTC 芯片当前时间
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-10-12 10:30:45.494092+08:00
```

- 如果我们接了RTC电池，那么关闭电源后，重新启动CM7s，查看rtc时间,执行下述命令可以发现RTC时间会延续上面设置的时间（相当于RTC没有掉电）。
- 如果我们没有接RTC电池，那么执行下述命令会发现时间又重置了（RTC掉电丢失数据）。

```bash
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 07:26:02.198445+08:00
```

#### 3.12 MIPI-CSI {#312-mipi-csi}

| 接口与位号 | 摄像头模组 | 传感器分辨率与帧率 |
| --- | --- | --- |
| MIPI-CSI0 · CAM0 (J25) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#cm7s-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (裁剪)<br/>640×480 @ 30 fps |
| MIPI-CSI0 · CAM0 (J25) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#cm7s-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (裁剪)<br/>640×480 @ 30 fps |
| MIPI-CSI1 · CAM1 (J12) | [ArmSoM Camera Module 1 (OV13850)](#ov13850-摄像头) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |

:::caution 注意

**插拔排线前请断电**。按 IMX219 的实际 I²C 地址选 overlay。部分 ArmSoM 模组也使用 `0x10`。

:::

<span id="开启摄像头配置" className="armsom-section-anchor" />

**命令行配置打开摄像头（所有系统都支持）**

编辑启动配置文件，去掉所接模组对应行前的 `#`，注释同一接口的其他摄像头配置。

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

**图形化配置（仅 ArmSoM OS）**

在终端运行 `sudo armsom-overlay`。用 ↑ / ↓ 移动，按空格取消同一接口的旧选项，再勾选已接入的模组。按 Esc 进入 **Review**，选择 **OK** 并回车保存。详见 [overlay 图形化配置](/advanced-manual/overlay#menu-config)。

任选一种方式保存后，执行 `sudo reboot` 重启。若找不到对应的 overlay，请更新本板的内核和设备树文件。

<span id="确认摄像头与节点" className="armsom-section-anchor" />

<span id="camera-list" className="armsom-section-anchor" />

**查看摄像头和视频节点**

```bash
armsom-camera list
```

按型号和接口位号找到对应的 `/dev/videoN`，替换下方命令里的视频节点。

<span id="基础工具与-3a-服务" className="armsom-section-anchor" />

<details>
<summary>安装相机工具（按需）</summary>

如果提示找不到 `gst-launch-1.0`，请执行以下命令。

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

抓图和录像可在桌面版或 Server 版执行。预览仅限图形桌面，按 `Ctrl+C` 退出。切档前请先停止所有采集。

##### MIPI-CSI0 · J25 {#cm7s-io-csi-imx219}

###### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#imx219-摄像头}

[Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) · [ArmSoM Camera Module 2](/armsom-camera-module2)

**开机默认 · 3280×2464 @ 15 fps**

**抓图（JPEG）**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=30 ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=imx219.jpg
```

**录像（H.264 / MP4，约 10 秒）**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=150 ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219.mp4
```

**桌面预览（窗口尺寸：820×616）**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    videoscale ! video/x-raw,width=820,height=616 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>切换到 1920×1080 @ 30 fps</summary>

```bash
sudo armsom-camera set --camera imx219 --size 1920x1080 --fps 30
armsom-camera status --camera imx219
```

**抓图（JPEG）**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=imx219-1080p.jpg
```

**录像（H.264 / MP4，约 10 秒）**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219-1080p.mp4
```

**桌面预览（窗口尺寸：960×540）**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    videoscale ! video/x-raw,width=960,height=540 ! \
    videoconvert ! ximagesink sync=false
```

| IMX219 | 切换命令 |
| --- | --- |
| 1640×1232 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 1640x1232 --fps 30` |
| 640×480 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 640x480 --fps 30` |

**恢复默认档**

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

###### ArmSoM Camera Module 1 (OV13850) {#ov13850-摄像头}

[ArmSoM Camera Module 1](/armsom-camera-module1)

**开机默认 · 2112×1568 @ 30 fps**

自动曝光可能降低实际帧率，录制相同帧数会用时更长。

**抓图（JPEG）**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850.jpg
```

**录制 H.264 视频（MP4，300 帧）**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    mpph264enc ! h264parse ! mp4mux ! filesink location=ov13850.mp4
```

**桌面预览（窗口尺寸：1056×784）**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videoscale ! video/x-raw,width=1056,height=784 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>切换到 4224×3136 @ 7.5 fps</summary>

```bash
sudo armsom-camera set --camera ov13850 --size 4224x3136 --fps 7.5
armsom-camera status --camera ov13850
```

**抓图（JPEG）**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=15 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850-full.jpg
```

**录像（H.264 / MP4，约 10 秒）**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=75 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    mpph264enc level=60 ! h264parse ! mp4mux ! filesink location=ov13850-full.mp4
```

**桌面预览（窗口尺寸：1056×784）**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    videoscale ! video/x-raw,width=1056,height=784 ! \
    videoconvert ! ximagesink sync=false
```

**恢复默认档**

```bash
sudo armsom-camera reset --camera ov13850
```

</details>

<figure className="armsom-doc-figure">

![armsom-camera-module-1](/img/general-tutorial/armsom-camera-module-1.webp)

<figcaption>armsom-camera-module-1</figcaption>
</figure>

##### 两路摄像头同时预览

下载 [CM7s 双窗口预览脚本](/files/cm7s-dual-camera-preview.py) 到板端，在桌面终端进入脚本所在目录执行：

```bash
sudo apt-get install -y python3-gi gir1.2-gtk-3.0 gir1.2-gstreamer-1.0 gir1.2-gst-plugins-base-1.0
sudo systemctl restart rkaiq_3A.service
python3 cm7s-dual-camera-preview.py
```

脚本针对 1920×1080 屏幕，左侧为 IMX219，右侧为 OV13850。每路 ISP 输出为 640×480，等比例放大至 960×720，保留完整画面。节点不同时修改脚本中的摄像头列表，按 `Ctrl+C` 退出。

双路预览示例：

![CM7s IMX219 与 OV13850 双路预览](/img/cm/cm7s-dual-camera-preview.webp)

:::tip

Debian 12 桌面版还可以在 Cheese 和 guvcview 中选择摄像头和采集模式，详见《[ArmSoM 相机应用](/advanced-manual/armsom-camera)》。

:::

#### 3.13 MIPI DSI

CM7s MIPI-DSI 分辨率最高分辨率可达 2K@60Hz

1. 按照下图将连接好排线

![cm5-io-display-10-hd](/img/cm/cm5-io-display-10-hd.png)

<div className="armsom-image-caption">cm5-io-display-10-hd</div>


2. linux 镜像默认是没有打开 mipi lcd 屏幕的配置的，如果需要使用 mipi lcd 屏幕，需要手动打开

```bash
armsom@armsom:~$ sudo nano /boot/uEnv/uEnvarmsom-cm7s-io.txt
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-display-1200x1900-10.1hd-overlay.dtbo
```
将此行注释解除后保存退出，随后重启，能看到lcd屏幕点亮即可

<span id="cm7s-certificates" className="armsom-section-anchor" />

## 产品证书

### CE / FCC / RoHS

![ArmSoM-CM7S 的 CE 证书、FCC 供应商符合性声明和 RoHS 证书](/img/cm/cm7s-ce-fcc-rohs.webp)

<div className="armsom-image-caption">cm7s-ce-fcc-rohs</div>

## 供货声明

ArmSoM-CM7s 将至少生产到 2034 年 8 月。

## 样品购买

ArmSoM 独立站: [https://www.armsom.org/product-page/cm7s](https://www.armsom.org/product-page/cm7s)

ArmSoM 速卖通官方店: [https://aliexpress.ru/item/1005013244630755.html?gatewayAdapt=glo2rus&sku_id=12000060657514869](https://aliexpress.ru/item/1005013244630755.html?gatewayAdapt=glo2rus&sku_id=12000060657514869) 

ArmSoM 淘宝官方店: [https://item.taobao.com/item.htm?id=1074292029401](https://item.taobao.com/item.htm?id=1074292029401)

OEM&ODM,  请联系: sales@armsom.org

## 专家视角

<!-- - [itsfoss ArmSoM-CM5](https://itsfoss.com/armsom-cm5)：ArmSoM CM7s Powerful Replacement for Raspberry Pi CM4
- [Technically Unsure](https://www.youtube.com/watch?v=pfsBDO3XehA&list=PLtGrcSFVfrfRbFqx8nbtYvVVwbHp_Nza4)：ArmSoM CM5 | 能否超越树莓派 CM5？
- [Platima Tinkers](https://www.youtube.com/watch?v=p55ehXBBLPE)：ArmSoM CM5 评测：RK3576 计算模块，真正兼容 CM4
- [sbc compare](https://sbc.compare/83-armsom-cm5-8gb): CM5  Benchmark Comparison on sbc.compare -->

## 用户案例

<!-- - [edge machine learning](https://www.armsom.org/post/accelerating-conservation-science-with-armsom-cm5-som): edge machine learning -->


## 注意事项

:::caution [静电保护]
1. 在接触设备之前，请务必佩戴静电手环或采取静电释放措施，以避免静电对开发板造成损害。
2. 进行组装时，应在静电消除环境中进行，避免在干燥和低湿度的条件下操作。
3. 不使用时，请将设备放置在静电袋内，并存储于温度适宜、低湿度的环境中，以防止静电产生。
4. 在处理设备时，请避免摩擦或碰撞，以防产生静电并造成损坏。
5. 握持设备时，尽量避免直接接触主板上的芯片，以免静电损坏芯片。
6. 使用设备时，请勿在运行过程中插拔电线或其他设备，以避免电流冲击导致的损害。
7. 在插拔扩展GPIO/MIPI接口时，请先关闭电源并断开电源线，以避免电流对设备造成损害。
:::

:::danger [注意散热]

在未采取有效散热措施的情况下，主芯片的表面温度可能超过 60 度。在处理设备时，请避免直接接触 SoC 及其周围的电源电感，以免造成烫伤。使用设备时，请确保环境通风良好，以防止局部热量聚集导致过热。同时，请勿将单板机放置在阳光直射的区域。建议根据具体使用情况，选择官方 [ArmSoM 主动散热套件](./sige-active-cooling-kit#cm5-cm7s)，或者第三方散热套件，以确保设备的良好散热性能。

:::
