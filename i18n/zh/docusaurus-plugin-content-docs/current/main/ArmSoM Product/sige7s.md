---
title: "ArmSoM Sige7S｜RK3588S 单板计算机文档"
description: ArmSoM-Sige7s采用Rockchip RK3588s新一代旗舰级八核64位处理器具有丰富的硬件接口，涵盖嵌入式行业常用通信总线，如I2C、SPI、UART、CAN等。在多媒体音视频方面，micro HDMI最高支持8K60帧视频输出。8核芯CPU最高2.4Ghz能够满足日常多任务需求，如服务器、网关等应用场景。内置NPU具有6T算力，极大增强各类模型算法实现。
keywords: [armsom, armsom-sige7s, rk3588s maker kit, rockchip, rk3588s产品介绍]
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

<ProductIntro model="sige7s" />

Rockchip RK3588S 八核处理器 · 6 TOPS NPU · 最高 32 GB 内存

<span id="doc-section-1" className="armsom-section-anchor" />

## 简介

RK3588S 搭载八核 64 位 CPU，主频最高 2.4 GHz。芯片支持 8K 视频解码和 8K@30fps H.264/H.265 编码，实际模式取决于系统软件。板载千兆以太网、Wi-Fi 6 和蓝牙 5，支持多种视频输出和操作系统。

适用场景包括 ARM PC、边缘计算、云服务器、人工智能和智能 NVR。

![ArmSoM-sige7s](/img/sige/sige7s-bananer.png)

<div className="armsom-image-caption">ArmSoM-sige7s</div>


### 关键参数

- **SOC**：瑞芯微 RK3588s
- **CPU**：RK3588S 四核 Cortex-A76 @ 2.4GHz + 四核 Cortex-A55 @ 1.8GHz，8nm 制程
- **GPU**：ARM Mali-G610 MP4
- **NPU**：算力高达6TOPs（INT8），支持INT4/INT8/INT16混合运算
- **VPU/编解码**：
  - **硬解码**：8K@60fps H.265/VP9/AVS2、 8K@30fps H.264 AVC/MVC、 4K@60fps AV1、1080P@60fps MPEG-2/-1/VC-1/VP8
  - **硬编码**：8K@30fps H.265 / H.264
- **RAM**：2GB/4GB/8GB/16GB/32GB（最高可配 32GB ）64bit LPDDR4/LPDDR4x
- **Flash**：16GB/32GB/64GB/128GB eMMC 模块，板载 16MB SPI flash；安装与购买信息见 [64GB eMMC 模块文档](./armsom-emmc-module)。
- **WIFI/BT**: 板载IEEE 802.11a/b/g/n/ac/ax WIFI6 和 BT5
- **工作电压**：具有宽范围的输入电压，从5V到23V（电压误差±5%）
- **工作温度**：0℃ ~ 80℃
- **操作系统**：
  - **官方支持**：Debian12，Ubuntu 22.04
  - **第三方支持**：Armbian, Arch Linux, openSUSE
- **PCB**：12 层 PCB 板设计
- **重量**：46.6g
- **大小**：85 mm × 56 mm × 17 mm

<span id="doc-section-3" className="armsom-section-anchor" />

## 硬件信息

### 硬件接口

![ArmSoM-Sige7s front & back](/img/sige/armsom-sige7s-layout.jpg)

<div className="armsom-image-caption">ArmSoM-Sige7s front &amp; back</div>


### 硬件规格
<details>
    <summary>
        Sige7s 硬件规格
    </summary>
<table>
    <thead>
        <tr>
            <th>类别</th>
            <th>功能参数</th>
        </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th>SOC</th>
            <th><li>RockChip RK3588s</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3588s 四核Cortex-A76@ 2.4GHz+四核Cortex-A55@ 1.8GHz，8纳米制程</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>GPU Mali-G610 MP4 (4x256KB L2 Cache)</li><li>支持 OpenGL ES3.2/OpenCL2.2/Vulkan1.1</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS@INT8(3 NPU core)</li><li>支持 INT4/INT8/INT16 混合运算</li><li>支持深度学习框架：TensorFlow/MXNet/PyTorch/Caffe/Tflite/Onnx NN/Android NN 等</li></th>
        </tr>
         <tr>
            <th>VPU/编解码</th>
            <th><li>硬解码：8K@60fps H.265/VP9/AVS2、 8K@30fps H.264 AVC/MVC、 4K@60fps AV1、1080P@60fps MPEG-2/-1/VC-1/VP8</li><li>硬编码：8K@30fps H.265 / H.264</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>集成48MP ISP with HDR&3DNR</li></th>
        </tr>
        <tr >
            <th>RAM</th>
            <th><li>2GB/4GB/8GB/16GB/32GB（最高可配 32GB ）64bit LPDDR4/LPDDR4x</li></th>
        </tr>
        <tr >
            <th>Flash</th>
            <th><li>16GB/32GB/64GB/128GB eMMC</li><li>支持MicroSD卡扩展</li></th>
        </tr>
        <tr>
            <th>网络</th>
            <th><li>Wifi6+BT5.0 (AIC8800)</li><li>Gigabit Ethernet port with POE function (POE module needs to be added)</li></th>
        </tr>
        <tr>
            <th>视频输出</th>
            <th><li>1x DP1.4-2LINE support 4KP60</li><li>1x HDMI2.1 support 8KP60</li><li>1x DSI-2LINE support max 1280*800 display</li></th>
        </tr>
        <tr>
            <th>视频输入</th>
            <th><li>1 × MIPI CSI-2 (2 lanes) · IMX219 · 3280×2464 @ 15 fps</li></th>
        </tr>
        <tr>
            <th>音频</th>
            <th><li>1x HDMI音频输出</li><li>1x HP-OUT 音频输出</li><li>1x USB Type-C 3.0 (DP1.4)音频输出</li></th>
        </tr>
        <tr>
            <th>USB接口</th>
            <th><li>2x USB3.0（支持USB3.1 Gen1），高达5Gbps数据速率</li><li>2x USB2.0，支持高速（480Mbps）、全速（12Mbps）和低速（1.5Mbps）模式</li></th>
        </tr>
        <tr>
            <th>40-PIN</th>
            <th><li>和树莓派40pin可完全兼容，可接丰富的配件外设</li><li>支持 UART/SPI/I2C/I2S/PWM/ADC/5V Power/3.3V Power</li></th>
        </tr>
        <tr>
            <th>其他</th>
            <th><li>1x 电池输入连接器用于低功耗RTC芯片 LK8563S 的供电</li><li>2x LED灯，系统正常时绿色灯亮</li></th>
        </tr>
        <tr>
            <th>电源</th>
            <th><li>宽范围的输入电压 5V-23V </li></th>
        </tr>
        <tr>
            <th>按键</th>
            <th><li>1x PWRON键，支持休眠唤醒</li><li>1x Maskrom键，支持进入maskrom烧录模式</li></th>
        </tr>
        <tr>
            <th>系统</th>
            <th><li>官方支持：Debian12，ubuntu22.04</li><li>第三方支持：Armbian</li></th>
        </tr>
        <tr>
            <th>尺寸</th>
            <th><li>85 mm × 56 mm × 17 mm</li></th>
        </tr>
        <tr>
            <th>工作温度</th>
            <th><li>0℃ ~ 80℃</li></th>
        </tr>
    </tbody>
</table>
</details>

### RK3588s框图
<details>
    <summary>
      RK3588s框图
    </summary>
        <img
  src="/img/sige/rk3588s.png"
  alt="rk3588s block diagram"
  className="session-details-live-video"/>
</details>

### 引脚定义
<details id="board-40pin">
    <summary>
        40-PIN header
    </summary>
   


![ArmSoM SIGE7S 40Pin](/img/board-pinouts/sige7s-40pin.svg)

[打开高清引脚图](/img/board-pinouts/sige7s-40pin.svg)

依据 V1.0 原理图核查。图中数字为物理引脚号，NC 为未连接，DNP 为元件默认不装。复用功能需匹配系统配置；GPIO传统编号不是 Linux gpiochip 行号。 第7脚为 GPIO1_B7；PWM3_IR_M3 位于第12脚 GPIO1_A7。

原文中的设备节点示例：`/dev/i2c1`、`/dev/i2c6`、`/dev/ttyS2`。节点名称取决于系统及设备树，不能直接作为引脚定义。

<div className='gpio_style'>

| GPIO 编号（传统） | 功能 | 物理脚 | 物理脚 | 功能 | GPIO 编号（传统） |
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


#### 复用功能与使用限制

以上图表补充了原理图第 2、10 页 SoC 符号列出的常用 UART、SPI、I2C、I2S、PWM、CAN、PDM、SPDIF 和 JTAG 复用功能，并按第 23 页连接器网络对应到物理脚号。**这是可配置的芯片复用能力，不表示全部已在当前系统启用或经过板级实测。** 同一引脚上的功能不能同时使用；专用显示、摄像头、PCIe、GMAC 和电源管理复用不在此常用功能图的范围内。

| 信号组 | 40Pin 上引出的物理脚 | 限制 |
| --- | --- | --- |
| SPI4_M2 | 16：MOSI；18：MISO | CLK、CS0 未引到此排针，不能作为完整 SPI4 接口使用 |
| SPI3_M2 | 5：CS0；3：CS1 | 仅片选信号，不是完整 SPI3 总线 |
| SPI1_M1 | 40：CS1 | 仅一个片选信号 |
| I2C8_M4 | 40：SDA | SCL 未引到此排针 |
| UART9_M1 | 11：RTSN；13：CTSN | 仅流控信号，TX/RX 未引到此排针 |
| UART7_M1 | 40：CTSN | 仅一个流控信号；与 24/26 脚 UART7_M2 区分 |
| UART2_M2 | 32：TX | RX 未引到此排针；与 8/10 脚 UART2_M0 区分 |

第 3/5 脚经 U34、第 32/40 脚经 U35、第 8/10 脚经 U36（RS0102YH8）进行 1.8V 与 3.3V 电平转换。使用这些引脚的其他复用模式前，需要确认转换器对信号方向、速率、负载及上拉的要求；其他接口还需核对设备树和板载共享功能。I2S/PDM 等音频功能也应按完整时钟和数据信号组配置。

</details>

<details>
    <summary>
        MIPI CSI
    </summary>
    
0.5mm FPC connector(J10)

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

0.5mm FPC connector (J11)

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

0.8mm connector(J18)

|Pin        | Assignment  | Description|
 :--------: | :---------: | :--------: | 
|1          | +         | Positive pole      |
|2          | -         | Negative pole    |
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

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
            <h2>Sige7s kernel</h2>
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
            <h2>Sige7s mainline linux</h2>
            <p>torvalds linux</p>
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

ArmSoM 提供以下官方系统镜像，请在网盘中按产品型号选择所需版本。[如何烧录系统镜像？](#2-烧录方式选择)📤

以下系统已由ArmSoM官方测试验证：

| 标识 | 系统镜像 | 下载入口 |
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **适用于 Sige7s 的 Debian 12：** <br/>Debian 12（Bookworm）系统镜像。请在网盘中选择对应产品文件夹，镜像版本及桌面类型以实际文件为准。 | [百度网盘总目录](https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms#list/path=%2F) |
| ![Ubuntu](/img/sige/ubuntu.png) | **适用于 Sige7s 的 Ubuntu 22.04 LTS：** <br/>Ubuntu 22.04 LTS（Jammy Jellyfish）系统镜像。请在网盘中按产品型号选择对应镜像。 | [百度网盘总目录](https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms#list/path=%2F) |

### 第三方镜像

| 标识 | 介绍 | 固件下载 |
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **适用于 Sige7s 的 Armbian：** <br/> Armbian 是一个计算构建框架，允许用户根据各种单板计算机的可变用户空间配置创建带有工作内核的即用镜像。它为一些支持的单板计算机提供各种预构建镜像，通常基于 Debian 或 Ubuntu。 | [Armbian 固件下载](https://armbian.com/boards?vendor=armsom)     |

### 硬件资料

获取 Sige7s 原理图、DXF等硬件资料 `网盘路径：ArmSoM->ArmSoM-Sige7s->硬件资料`

<span id="doc-section-2" className="armsom-section-anchor" />
<span id="getting-started" className="armsom-section-anchor" />
<span id="doc-section-5" className="armsom-section-anchor" />

## 使用手册
### 1. 入门准备

如果板上已有可启动的系统，直接准备电源和访问设备即可。需要安装系统时，再选择 eMMC 或 microSD，并下载与板型匹配的镜像。

#### 工具准备

| 使用场景 | 需要准备 |
| --- | --- |
| 烧录 eMMC | 已安装的 eMMC 模块、电脑和 USB-A 双公头数据线。电脑接蓝色 USB 3.0 双层接口的上层（离电路板较远的一层），USB-C 单独接电源。准备一个跳线帽或一根杜邦线，用于短接烧录引脚。 |
| 从 microSD 启动 | 电脑、读卡器及容量至少 8 GB、Class 10 或更高等级的 microSD（TF）卡。 |
| 本地桌面 | HDMI 或 DisplayPort 显示器、配套的 HDMI 或 Mini DP 转接线，以及 USB 键盘和鼠标。 |
| 通过 SSH 远程访问 | 首次设置主机名、用户账号和网络连接，并启用 SSH。使用有线网络时准备网线。 |

**ArmSoM 已测试的 SanDisk 卡**

8 GB Class 10、32 GB（开发用）、32 GB 行车记录仪/安防监控卡（长期运行用）、128 GB Class 10 microSDXC（48 MB/s）。

**按需选配**

- 摄像可选 IMX219 模组，DSI 显示可选微雪 7 英寸 800 × 480 屏幕，音频可选带麦克风的 3.5 mm 有线耳机。

#### 电源

下表显示了为ArmSoM-Sige7s供电所需的电源规格。您可以使用任何提供正确电源模式的高质量电源。

| 型号 | 推荐电源（电压/电流）  | 供电模式
| ---- | :---: | --- |
| Sige7s | 5V/3A |  USB Type-C |


将电源插入标有“POWER IN”的端口, 请确保使用正确端口！

#### 登录系统所需账号
| 用户名 | 密码
| :----: | :----: |
| root | root | 
| armsom | armsom | 

#### 配件 {#accessories}

<div class="cards cards--two-column">
<a href="./armsom-camera-module2" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/camera-module2.webp')} alt="Camera Module 2" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Camera Module 2</h2>
        <p>采用 Sony IMX219 传感器的 800 万像素 MIPI CSI-2 摄像头模组。</p>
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
        <p>适用于 Sige7S 的 64 GB 可拆卸 eMMC 模组。</p>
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
        <p>800 × 480 DSI 屏的接线与配置说明。</p>
    </div>
</div>
</a>
</div>

### 2. 烧录方式选择
ArmSoM-sige7s 支持从emmc启动或SD卡启动,下面介绍将固件烧录到emmc或SD卡两种方式，以及如何擦除SPIFlash

<FlashOptions model="sige7s" />

<span id="emmc-flashing" className="armsom-section-anchor" />

#### 2.1 将固件烧录到emmc
- 要进入 Maskrom 模式，用跳线帽或一根杜邦线短接 Maskrom 和 GND。要进入 Loader 模式，则短接 Recovery 和 GND。
- 烧录时，用 USB-A 双公头数据线将电脑连接到蓝色 **USB 3.0 上层接口**（双层插座中离电路板较远的一层）。将电源接到标有 POWER IN 的 USB-C 供电口。

<div className="sige7s-flash-figure">

[![Sige7S 烧录接线图。USB 3.0 上层接口连接电脑，USB-C 供电。跳线排针从左到右为 Loader（Recovery）、GND、Maskrom。](/img/sige/sige7s-flashing.webp)](/img/sige/sige7s-flashing.webp)

</div>


1. 按上述操作连接好以后，我们先安装USB驱动，打开RK驱动助手(DriverAssitant)，执行①②③操作：                      

<div className="sige7s-flash-figure">

![armsom-sige7s-usb-driver](/img/general-tutorial/armsom-sige7s-usb-driver.png)

<div className="armsom-image-caption">armsom-sige7s-usb-driver</div>

</div>

2. 安装完驱动后，打开烧录工具RKDevTool，观察④处识别为哪种模式，若显示为Maskrom模式或Loader模式，则可以点击①处选择固件，然后点击②处升级，直到右边信息栏显示固件升级完成即可                                                   

<div className="sige7s-flash-figure">

![armsom-sige7s-rkdevtool](/img/general-tutorial/armsom-sige7s-rkdevtool.png)

<div className="armsom-image-caption">armsom-sige7s-rkdevtool</div>

</div>

3. 若上面④处显示“发现一个ADB设备”，想要切换为烧录模式，点击图中的③切换，直到显示“切换Rockusb成功”后，
等待一会，即可看到④处显示为Maskrom模式或Loader模式，此时即可回到第二步升级固件操作                  

<div className="sige7s-flash-figure">

![armsom-sige7s-returnmode](/img/general-tutorial/armsom-sige7s-returnmode.png)

<div className="armsom-image-caption">armsom-sige7s-returnmode</div>

</div>


#### 2.2 将固件烧录到SD卡
- 将SD卡插入SD读卡器，接入电脑后，双击运行SD_Firmware_Tool.exe，执行①②③操作：               

<div className="sige7s-flash-figure">

![armsom-sige7s-sdflash](/img/general-tutorial/armsom-sige7s-sdflash.png)

<div className="armsom-image-caption">armsom-sige7s-sdflash</div>

</div>


#### 2.3 擦除SPIFlash
- 有时可能会遇到固件升级失败或异常、eMMC或SPI Nor Flash中残留的引导数据干扰了新系统的启动时，我们可以尝试先擦除Flash数据来强制设备进入Maskrom模式，然后重新烧录固件，可以按照如下方式操作：                                         

1. ①打开烧录工具RKDevTool，②选择高级功能，③选择MiniLoaderAll.bin固件，④点击下载，等待下载完成即可

<div className="sige7s-flash-figure">

![armsom-sige7s-loadbin](/img/general-tutorial/armsom-sige7s-loadbin.png)

<div className="armsom-image-caption">armsom-sige7s-loadbin</div>

</div>


2. ⑤选择存储设备为 SPINOR，⑥点击切换存储，⑦点击擦除所有，等待擦除完毕即可

<div className="sige7s-flash-figure">

![armsom-sige7s-eraseflash](/img/general-tutorial/armsom-sige7s-eraseflash.png)

<div className="armsom-image-caption">armsom-sige7s-eraseflash</div>

</div>



## 接口与性能测试

### 3. 接口使用

如果您是首次使用 ArmSoM-Sige7s 产品，请先熟悉下产品硬件接口，以便于您更好的理解后续的内容。

| 硬件接口  | [Sige7s](./armsom-sige7s#硬件接口) |
| --------------- | ----- | 

<span id="debug-uart" className="armsom-section-anchor" />

#### 3.1 调试串口

如下所示连接 USB 转 TTL 串口线到底板上40pin座子处：

![armsom-sige7s-debug](/img/sige/armsom-sige7s-debug.jpg)

<div className="armsom-image-caption">armsom-sige7s-debug</div>


| Sige7s   | 连接  | 串口模块 |
| -------- | ----- | ------ |
| **GND(Pin6)** | ---> | GND |
| **TX(Pin8)**  | ---> | RX |
| **RX(Pin10)** | ---> | TX |

:::tip
串口通讯参数
 - 波特率：1500000
 - 数据位：8
 - 停止位：1
 - 校验位：无
 - 流控：无
:::

#### 3.2 以太网口

1. 首先将网线的一端插入 ArmSoM-Sige7s 的以太网接口，网线的另一端接入路由器，并确保
网络是畅通的
2. 系统启动后会通过 DHCP 自动给以太网卡分配 IP 地址，不需要其他任何配置
3. 在ArmSoM-Sige7s 的 Linux 系统中查看 IP 地址的命令如下所示，其中enP4p65s0就是以太网卡设备名称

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
ArmSoM-Sige7s 启动后查看 IP 地址有三种方法：

- 接 HDMI 或 DP 显示器，然后登录系统使用终端输入 ip a 命令查看 IP 地址
- 接[调试串口](#31-调试串口)进入终端输入 ip a 命令来查看 IP 地址
- 如果没有调试串口，也没有 HDMI 显示器，还可以通过路由器的管理界面来查看ArmSoM-Sige7s 网口的 IP 地址。不过这种方法经常有人会无法正常看到ArmSoM-Sige7s 的 IP 地址。如果看不到，调试方法如下所示：
    - 首先检查 Linux 系统是否已经正常启动，如果ArmSoM-Sige7s的绿灯常亮，一般是正常启动了，如果只亮红灯，说明系统都没正常启动。
    - 检查网线有没有插紧，或者换根网线试下。
    - 换个路由器试下，路由器的问题有遇到过很多，比如路由器无法正常分配IP 地址，或者已正常分配 IP 地址但在路由器中看不到。
    - 如果没有路由器可换就只能连接 HDMI 显示器或者使用调试串口来查看 IP地址。

:::tip
另外需要注意的是ArmSoM-Sige7s  DHCP 自动分配 IP 地址是不需要任何设置的。
:::


4. 使用工具 ping 判断是否连通网络。

测试网络连通性的命令如下，ping 命令可以通过 Ctrl+C 快捷键来中断运行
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
只有普通用户需要使用sudo，root用户不需要
:::

#### 3.3 WIFI

ArmSoM-Sige7s是onboard WIFI模块和天线，不需要外接网口设备，不需要外接天线

**服务器版镜像通过命令连接 WIFI**

1. 先登录 linux 系统，有下面三种方式
 - 如果ArmSoM-Sige7s 连接了网线，可以通过 ssh 远程登录 linux 系统
 - 如果ArmSoM-Sige7s 连接好了调试串口，可以使用串口终端登录 linux 系统
 - 如果连接了ArmSoM-Sige7s 到HDMI显示器，可以通过HDMI显示的终端登录到linux
系统

2. 使用 nmcli dev wifi 命令扫描周围的 WIFI 热点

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


3. 使用 nmcli 命令连接扫描到的 WIFI

 - wifi_name 换成需要连接的 WIFI 热点的名字
 - wifi_passwd 换成需要连接的 WIFI 热点的密码

```bash
armsom@armsom:~$ sudo nmcli dev wifi connect "wifi_name" password "wifi_password"
Device 'wlan0' successfully activated with '31dbde81-1528-4d2b-839b-422cf88cb7d4'.
```

4. 通过 ip addr show wlan0 命令可以查看 wifi 的 IP 地址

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

5. 使用 ping 命令可以测试 wifi 网络的连通性，ping 命令可以通过 Ctrl+C 快捷键来中断运行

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

6.使用完wifi，若想要断开连接，可以执行下面命令，其中wifi_name是你连接的wifi名称
```bash
armsom@armsom:~$ sudo nmcli con down "wifi_name"
Connection 'wifi_name' successfully deactivated (D-Bus active path: /org/freedesktop/NetworkManager/ActiveConnection/3)
```


**服务器版镜像通过图形化方式连接 WIFI**

1. 登录 linux 系统，有下面三种方式
- 如果开发板连接了网线，可以通过 ssh 远程登录 linux 系统
- 如果开发板连接好了调试串口，可以使用串口终端登录 linux 系统（串口软件请使用 MobaXterm，使用 minicom 无法显示图形界面）
- 如果连接了开发板到HDMI显示器，可以通过HDMI显示的终端登录到linux系统

2. 在命令行中输入 nmtui 命令打开 wifi 连接的界面

![wifi-nmcli](/img/general-tutorial/wifi-nmcli.png)

<div className="armsom-image-caption">wifi-nmcli</div>


```bash
armsom@armsom:~$ sudo nmtui
```

3. 选择 Activate a connect 后回车

![wifi-nmcli-connect](/img/general-tutorial/wifi-nmcli-connect.png)

<div className="armsom-image-caption">wifi-nmcli-connect</div>


4. 选择想要连接的 WIFI 热点，输入密码。WIFI 连接成功后会在已连接的 WIFI 名称前显示一个“*”

![wifi-nmcli-success](/img/general-tutorial/wifi-nmcli-success.png)

<div className="armsom-image-caption">wifi-nmcli-success</div>


5. 通过 ip addr show wlan0 命令可以查看 wifi 的 IP 地址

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

6. 使用 ping 命令可以测试 wifi 网络的连通性，ping 命令可以通过 Ctrl+C 快捷键来中断运行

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

**桌面版镜像的测试方法**

1. 点击桌面上右上角的网络配置图标【Select Network】，测试 WIFI 时请不要连接网线。
2. 连接好 WIFI 后，可以打开浏览器查看是否能上网

![wifi-desktop-sig7s](/img/general-tutorial/wifi-desktop-sig7s.jpg)

<div className="armsom-image-caption">wifi-desktop-sig7s</div>


**网络设置**
<div class="cards">
<a href="./getting-start/startup/#3-登录方式" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🎾</i>
        </div>
        <div class="content">
            <h2>登录方式</h2>
            <p>串口访问，ssh访问</p>
        </div>
    </div>
</a>
<a href="./getting-start/startup-network#56-静态网络配置" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🌐</i>
        </div>
        <div class="content">
            <h2>设置静态IP地址</h2>
        </div>
    </div>
</a>
<a href="./getting-start/startup-network#57-创建wifi热点" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>WIFI 热点</h2>
        </div>
    </div>
</a>
</div>


#### 3.4 BT
1. 在使用蓝牙功能之前，我们先查看蓝牙的设备节点是否存在，以保证蓝牙初始化正常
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

2. 接下来可以使用bluetoothctl进行蓝牙连接

<details className="armsom-long-code"><summary>展开完整代码 / 命令与输出（原文保留）</summary>

```bash
armsom@armsom:~$ bluetoothctl
Agent registered
1. 使能蓝牙控制器
[bluetooth]# power on    
Changing power on succeeded
2. 设置控制器为可被发现的
[bluetooth]# discoverable on
Changing discoverable on succeeded
[CHG] Controller 0C:CD:D0:E0:96:D4 Discoverable: yes
3. 设置控制器为可配对的
[bluetooth]# pairable on
Changing pairable on succeeded
4. 开启扫描蓝牙设备
[bluetooth]# scan on
Discovery started
[NEW] Device 53:18:0C:5D:37:D7 53-18-0C-5D-37-D7
[CHG] Device 5E:16:CF:E1:CF:8A RSSI: -79
[NEW] Device 24:2A:EA:61:0F:28 Donleon  #记录下你要连接的设备的MAC地址
[NEW] Device 20:45:30:42:40:8A V9
5. 关闭扫描
[bluetooth]# scan off
Discovery stopped
[CHG] Device 24:2A:EA:61:0F:28 RSSI is nil
[CHG] Controller 0C:CD:D0:E0:96:D4 Discovering: no
6. 将该设备设置为信任设备
[bluetooth]# trust 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Trusted: yes  
Changing 24:2A:EA:61:0F:28 trust succeeded
7. 通过MAC地址与该设备配对
[bluetooth]# pair 24:2A:EA:61:0F:28
Attempting to pair with 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Connected: yes
Request confirmation
[agent] Confirm passkey 514608 (yes/no): yes     #这里输入yes，同时在手机上也需要确认配对
[CHG] Device 24:2A:EA:61:0F:28 ServicesResolved: yes
[CHG] Device 24:2A:EA:61:0F:28 Paired: yes
Pairing successful    #当此处显示配对成功时，我们再退出（可能需要等待一会）
8. 连接蓝牙设备
[bluetooth]# connect 24:2A:EA:61:0F:28
Attempting to connect to 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Connected: yes
Connection successful
[CHG] Device 24:2A:EA:61:0F:28 ServicesResolved: yes  #此处显示连接成功即可
9. 查看配对过的设备
[Donleon]# devices
Device 24:2A:EA:61:0F:28 Donleon
10. 查看某个设备的详细信息
[Donleon]# info 24:2A:EA:61:0F:28
11. 移除某个设备
[Donleon]# remove 24:2A:EA:61:0F:28
12. 退出
[Donleon]# exit
```

</details>

手机上在蓝牙设置里确认与开发板配对：            
![sige7s-bt-pair](/img/general-tutorial/sige7s-bt-pair.png)

<div className="armsom-image-caption">sige7s-bt-pair</div>


连接成功后在手机上显示已连接：          
![sige7s-bt-connect](/img/general-tutorial/sige7s-bt-connect.png)

<div className="armsom-image-caption">sige7s-bt-connect</div>


#### 3.5 HDMI&DP
sige7s接 HDMI 或 DP 屏，有两种方式可选：

| 板载接口 | HDMI out | DP out |
| :-------: | :-----: | :------: |
| 分辨率  | 8Kp60 | 4Kp60 |

##### 1. 使用 Micro HDMI 线连接sige7s的 HDMI out接口 和 HDMI 显示器:
- 使用一根Micro HDMI 转 HDMI 母线（需要再接一根双HDMI线）               
![sige7s-MicroHDMI-a](/img/general-tutorial/sige7s-MicroHDMI-a.jpg)

<div className="armsom-image-caption">sige7s-MicroHDMI-a</div>


- 使用一根Micro HDMI 转 HDMI 公线（可直接接HDMI屏）                              
![sige7s-MicroHDMI-b](/img/general-tutorial/sige7s-MicroHDMI-b.jpg)

<div className="armsom-image-caption">sige7s-MicroHDMI-b</div>


##### 2. 使用 Mini DP 线连接sige7s的 DP out接口 和 HDMI 显示器或 DP 显示器 :
- 使用一根主动式 Mini DP 转 HDMI公线（可直接接HDMI屏）                                                              
![sige7s-MiniDP-a](/img/general-tutorial/sige7s-MiniDP-a.jpg)

<div className="armsom-image-caption">sige7s-MiniDP-a</div>


- 使用一根 Mini DP 转 DP 母线（需要再接一根双DP线）                                                                            
![sige7s-MiniDP-b](/img/general-tutorial/sige7s-MiniDP-b.jpg)

<div className="armsom-image-caption">sige7s-MiniDP-b</div>


##### 3. 启动 linux 系统后如果显示器有图像输出说明 HDMI 和 DP 接口使用正常

:::tip
- 很多笔记本电脑虽然带有 HDMI 接口，但是笔记本的 HDMI 接口一般只有输出功能，并没有 HDMI in 的功能，也就是说并不能将其他设备的 HDMI 输出显示到笔记本的屏幕上。
- 当 HDMI 没有显示的时候，请先检查使用的系统是否是带桌面的版本，如果是服务器版本只能看到终端
- Mini DP 转 HDMI 线必需选择主动式，无法使用被动式
:::

#### 3.6 USB

|  型号  |Sige7s |
| ----- |  ----- | 
| USB   |  2x USB3.0, 2x USB2.0 |

:::info
USB 接口是可以接 USB hub 来扩展 USB 接口的数量的。
:::

##### 连接 USB 鼠标或键盘测试
1. 将 USB 接口的键盘插入sige7s的 USB 接口中
2. 连接sige7s到 HDMI 或 DP 显示器
3. 如果鼠标或键盘能正常操作系统说明 USB 接口使用正常（鼠标只有在桌面版的系统中才能使用）

##### 连接 USB 存储设备测试
1. 首先将 U 盘或者 USB 移动硬盘插入 ArmSoM-Sige7s 的 USB 接口中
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

##### USB 摄像头 {#sige7s-usb-camera}

1. 将支持 UVC 的 USB 摄像头接到 Sige7s 的 USB Host 接口。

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

#### 3.7 Micro SD card slot

Sige7s 板载标准的 microSD 卡槽,主要用作系统启动盘或扩展存储空间。

1. 当我们使用SD卡用作系统启动盘时，只需在上电前将制作好的SD启动卡插入到 Micro SD card slot，然后再上电，
sige7s将优先从SD卡启动。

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

##### 1. 查看系统中的声卡。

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
列出的声卡信息中， `card 2: rockchipes8316c` 为板载的 es8316 音频编解码器，用于 3.5mm 耳机接口的输入（麦克风）和输出（音频播放）。

##### 2. 开启音频服务
在测试录音和播放之前，我们先执行下面命令，自动化配置音频
```bash
armsom@armsom:~$ sudo systemctl start es8316-audio-setup
```

##### 3. 录制音频
该功能需要耳机支持麦克风功能，使用 arecord 命令录制音频。
```bash
armsom@armsom:~$ arecord -D hw:2,0 -f S16_LE -r 44100 -c 2 -d 5 /tmp/record.wav
Recording WAVE '/tmp/record.wav' : Signed 16 bit Little Endian, Rate 44100 Hz, Stereo
```
##### 4. 播放音频
```bash
armsom@armsom:~$ aplay -D hw:2,0 /tmp/record.wav
Playing WAVE '/tmp/record.wav' : Signed 16 bit Little Endian, Rate 44100 Hz, Stereo
```

#### 3.9 40 PIN

Sige 提供了一个40pin针脚的GPIO座子，兼容于市面上大部分传感器的应用。

##### wiring-armbian 的方法

下载 wiringOP 的代码到开发板 [wiring-armbian](https://github.com/ArmSoM/wiring-armbian)

- 下载好 wiringOP 代码后，先编译安装，执行如下命令：
```bash
armsom@armsom:~$ cd wiring-armbian/
armsom@armsom:~$ ./build clean
armsom@armsom:~$ ./build
```

- 编译完成后，测试 gpio readall 命令的输出如下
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

- 设置 GPIO 口为输出模式，其中第三个参数需要输入引脚对应的 wPi 的序号

```bash
armsom@armsom:~$ gpio mode 5 out
```

- 读取对应引脚当前的电平状态
```bash
armsom@armsom:~$ gpio read 5
0
```

- 设置 GPIO 口输出高电平，设置完后可以使用万用表测量引脚的电压的数值，如果为 3.3v，说明设置高电平成功

```bash
armsom@armsom:~$ gpio write 5 1
armsom@armsom:~$ gpio read 5
1
```

- 设置 GPIO 口输出低电平，设置完后可以使用万用表测量引脚的电压的数值，如果为 0v，说明设置低电平成功
```bash
armsom@armsom:~$ gpio write 5 0
armsom@armsom:~$ gpio read 5
0
```



- 其他引脚的设置方法类似，只需修改 wPi 的序号为引脚对应的序号即可

#### 3.10 RGB LED

Sige7s 有一个用户（绿灯）和一个电源指示灯（红灯）。

- 用户灯
  默认情况下为关闭，可由用户自行操控。

- 电源指示灯
  默认情况下，其常亮表示系统运行正常。

用户灯可通过命令控制

```bash
armsom@armsom:~$ echo 1 | sudo tee /sys/class/leds/led2-green-usr/brightness （点亮）
armsom@armsom:~$ echo 0 | sudo tee /sys/class/leds/led2-green-usr/brightness （关闭）
armsom@armsom:~$ echo heartbeat | sudo tee /sys/class/leds/led2-green-usr/trigger （心跳灯）
```

#### 3.12 RTC

- Sige7s 板内集成一颗RTC时钟芯片 **LK8563**。

```bash
armsom@armsom:~$ dmesg | grep -w rtc
[    1.774649] rtc-hym8563 6-0051: rtc information is invalid
[    1.783043] rtc-hym8563 6-0051: registered as rtc0
[    1.784043] rtc-hym8563 6-0051: setting system clock to 2021-01-01T12:00:00 UTC (1609502400)
```

- 找到rtc0，然后使用以下命令设置系统时间并同步到rtc0。

```bash
//读取RTC芯片当前时间
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 04:10:12.869672+08:00

//查看系统当前时间
armsom@armsom:~$ date
Tue Apr 28 04:11:21 AM CST 2026

//设置系统时间
armsom@armsom:~$ sudo date -s "2026-07-13 10:30:00"
Mon Jul 13 10:30:00 AM CST 2026

//将系统当前时间写入 RTC
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0

//然后读取 RTC 芯片当前时间
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-07-13 10:30:58.518923+08:00
```

- 关闭RTC电池（关闭电源），10分钟或更长时间后，重新启动Sige7s，查看rtc时间

```bash
//由于rtc掉电丢失数据，使用hwclock命令查看rtc时钟又回到了之前的初始日期
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 03:50:21.479385+08:00
```

#### 3.13 MIPI-CSI {#313-mipi-csi}

| 接口与位号 | 摄像头模组 | 传感器分辨率与帧率 | CIF 桥接设备 |
| --- | --- | --- | --- |
| MIPI-CSI (J10) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#sige7s-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (裁剪)<br/>640×480 @ 30 fps | `rkcif-mipi-lvds2` |
| MIPI-CSI (J10) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#sige7s-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (裁剪)<br/>640×480 @ 30 fps | `rkcif-mipi-lvds2` |

:::caution 注意

**插拔排线前请断电**。请关闭 `I2C8-M4`。

:::

![armsom-sige7s-mipi-csi](/img/lm/armsom-sige7s-mipi-csi.png)

**命令行配置打开摄像头（所有系统都支持）**

J10 默认启用 `0x10`。改用 `0x1a` 时，在第一条 `dtoverlay` 前加 `#`，去掉第二条前的 `#`。

```bash
sudo nano /boot/uEnv/uEnvarmsom-sige7s.txt
```

```ini
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
dtoverlay=/dtb/overlay/rk3588s-armsom-sige7s-camera-imx219-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3588s-armsom-sige7s-armsom-camera-module2-imx219-j10-overlay.dtbo
```

**图形化配置（仅 ArmSoM OS，即定制的 Debian 12）**

在终端运行 `sudo armsom-overlay`。用 ↑ / ↓ 移动，按空格取消同一接口的旧选项，再勾选已接入的模组。按 Esc 进入 **Review**，选择 **OK** 并回车保存。详见 [overlay 图形化配置](/advanced-manual/overlay#menu-config)。

任选一种方式保存后，执行 `sudo reboot` 重启。若找不到对应的 overlay，请更新本板的内核和设备树文件。

**确认 ISP 输出节点**

以 `/dev/media1` 为例。多摄时按表中 CIF 名称选择设备，将下文的 `/dev/video11` 换成 `rkisp_mainpath` 返回的节点。

```bash
v4l2-ctl --list-devices
media-ctl -d /dev/media1 -p
media-ctl -d /dev/media1 -e rkisp_mainpath
sudo systemctl start rkaiq_3A.service
```

<details>
<summary>安装相机工具（按需）</summary>

如果提示找不到 `gst-launch-1.0`，请执行以下命令。

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

桌面版和 Server 版均可抓图、录像。预览仅限图形桌面，按 `Ctrl+C` 退出。 [ArmSoM 相机应用](/advanced-manual/armsom-camera)

<span id="armsom-sige7s-适配以下两款imx219摄像头" className="armsom-section-anchor" />

##### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#sige7s-csi-imx219}

[Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) · [ArmSoM Camera Module 2](/armsom-camera-module2)

开机默认 **3280×2464 @ 15 fps**，可直接采集。切档会重启 3A 服务，请先停止所有采集。

| IMX219 | Debian 12 / Ubuntu 22.04 | 预览窗口 |
| --- | --- | --- |
| 3280×2464 @ 15 fps | `sudo armsom-camera-mode 3280x2464` | 820×616 |
| 1640×1232 @ 30 fps | `sudo armsom-camera-mode 1640x1232` | 820×616 |
| 1920×1080 @ 30 fps | `sudo armsom-camera-mode 1920x1080` | 960×540 |
| 640×480 @ 30 fps | `sudo armsom-camera-mode 640x480` | 640×480 |

用 `armsom-camera-mode --camera imx219 status` 确认档位和视频节点。以下示例使用默认档。切换到 30 fps 时，请将采集尺寸改为所选分辨率，帧率改为 `framerate=30/1`。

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
<summary>录制 1920×1080 @ 30 fps 视频（约 10 秒）</summary>

```bash
sudo armsom-camera-mode 1920x1080
armsom-camera-mode --camera imx219 status
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219-1080p.mp4
```

</details>

停止采集后，用 `sudo armsom-camera-mode --camera imx219 reset` 恢复 3280×2464 @ 15 fps，或重启开发板。

<details>
<summary>旧镜像如何切档？</summary>

若找不到 `armsom-camera-mode`，请更新到配套的 RK3588S 系统镜像。`export GST_V4L2SRC_MAX_RESOLUTION=3840x2464` 只能解除当前终端的采集高度限制。

</details>

![IMX219 · ISP](/img/lm/armsom-sige7s-isp.jpg)

#### 3.14 MIPI DSI

ArmSoM-Sige7s MIPI DSI接口适配微雪（兼容树莓派）7寸屏，参考购买链接：           
https://item.taobao.com/item.htm?id=646210381978

##### 1. 按照下图连接好排线
- #### DSI连接器
  使用15路扁平柔性线缆（FFC）连接①屏幕FFC连接器和②sige7s MIPI DSI
- #### GPIO排针
  使用GPIO电源线连接屏幕③5V&GND接口处和④sige7s 40pin中5V&GND引脚，如pin4和pin6（如果这里pin6被使用，那么串口GND引脚需要接其他GND引脚）

![sige7s-display-7-hd](/img/general-tutorial/display-7-hd-sige7s.jpg)

<div className="armsom-image-caption">sige7s-display-7-hd</div>


##### 2. 系统默认关闭MIPI-DSI屏幕,若要打开，需要按如下操作打开LCD显示屏overlay
```bash
armsom@armsom:~$ sudo vi /boot/uEnv/uEnvarmsom-sige7s.txt
#找到这部分，将下面这行解除注释即可启用overlay:
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7s-display-800x480-7hd-overlay.dtbo
armsom@armsom:~$ sudo reboot  #保存退出后重启
```
overlay生效后，观察LCD屏幕是否显示并进入桌面

#### 3.15 CPU/GPU/NPU/DDR

以下为ArmSoM-Sige7s 的CPU GPU NPU DDR定频和性能模式设置方法

##### 定频
###### CPU 定频
ArmSoM-Sige7s 的cpu是4个A55+4个A76，分为3组单独管理，节点分别是：


<details className="armsom-long-code"><summary>展开完整代码 / 命令与输出（原文保留）</summary>

```bash
armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy0  （对应4个A55：CPU0-3）
affected_cpus               related_cpus                   scaling_max_freq
cpuinfo_cur_freq            scaling_available_frequencies  scaling_min_freq
cpuinfo_max_freq            scaling_available_governors    scaling_setspeed
cpuinfo_min_freq            scaling_cur_freq               stats
cpuinfo_transition_latency  scaling_driver
ondemand                    scaling_governor

armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy4  （对应2个A76：CPU4-5）
affected_cpus               related_cpus                   scaling_max_freq
cpuinfo_cur_freq            scaling_available_frequencies  scaling_min_freq
cpuinfo_max_freq            scaling_available_governors    scaling_setspeed
cpuinfo_min_freq            scaling_cur_freq               stats
cpuinfo_transition_latency  scaling_driver
ondemand                    scaling_governor

armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy6   （对应2个A76：CPU6-7）
affected_cpus               related_cpus                   scaling_max_freq
cpuinfo_cur_freq            scaling_available_frequencies  scaling_min_freq
cpuinfo_max_freq            scaling_available_governors    scaling_setspeed
cpuinfo_min_freq            scaling_cur_freq               stats
cpuinfo_transition_latency  scaling_driver
ondemand                    scaling_governor

armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_frequencies // 获取当前CPU支持的频点
408000 600000 816000 1008000 1200000 1416000 1608000 1800000 2016000 2208000 2256000 
armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_governors // 获取cpu运行的模式
interactive conservative ondemand userspace powersave performance schedutil 
//默认是按需调频模式：ondemand（恢复的话设置为该模式即可）
```

</details>

**<font color='red'>注意：以下操作切换为root用户执行</font>**

###### 设置手动定频
```bash
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq
600000   //查看当前频率
armsom@armsom:~$ echo userspace | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null  # 手动定频模式：userspace
armsom@armsom:~$ echo 1608000 | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_setspeed > /dev/null  # 设置频率为1608000
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq  # 确认是否设置成功
1608000
```
其他两组CPU也是类似的方式进行设置，操作对应的节点即可。

###### GPU定频
###### GPU的节点路径
```bash
armsom@armsom:~$ ls /sys/class/devfreq/fb000000.gpu
available_frequencies  governor  name              target_freq
available_governors    load      polling_interval  timer
cur_freq               max_freq  power             trans_stat
device                 min_freq  subsystem         uevent
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/available_frequencies // 获取GPU支持的频点
1000000000 900000000 800000000 700000000 600000000 500000000 400000000 300000000  
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/available_governors // 获取GPU运行的模式
rknpu_ondemand dmc_ondemand userspace powersave performance simple_ondemand
```
默认是通用按需调频模式：simple_ondemand（恢复的话设置为该模式即可）

###### 设置手动定频
```bash
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/cur_freq //查看当前频率
300000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/fb000000.gpu/governor > /dev/null  # 手动定频模式：userspace
armsom@armsom:~$ echo 600000000 | sudo tee /sys/class/devfreq/fb000000.gpu/userspace/set_freq > /dev/null  # 设置频率为600000000
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/cur_freq  // 确认是否设置成功
600000000
```

###### NPU定频
###### NPU的节点路径
```bash
armsom@armsom:~$ ls /sys/class/devfreq/fdab0000.npu/
available_frequencies  device    max_freq  power        trans_stat
available_governors    governor  min_freq  subsystem    uevent
cur_freq               load      name      target_freq
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/available_frequencies  // 获取NPU支持的频点
300000000 400000000 500000000 600000000 700000000 800000000 900000000 1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/available_governors // 获取NPU运行的模式
rknpu_ondemand dmc_ondemand userspace powersave performance simple_ondemand
```
默认是按需调频模式：rknpu_ondemand（恢复的话设置为该模式即可）

###### 设置手动定频
```bash
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/cur_freq //查看当前npu频率
1000000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/fdab0000.npu/governor > /dev/null  # 手动定频模式：userspace
armsom@armsom:~$ echo 600000000 | sudo tee /sys/class/devfreq/fdab0000.npu/userspace/set_freq > /dev/null  # 设置频率为600000000
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/cur_freq  // 确认是否设置成功
600000000
armsom@armsom:~$ sudo cat /sys/kernel/debug/rknpu/load  # 查看NPU的负载
NPU load:  Core0:  0%, Core1:  0%, Core2:  0%,
```

###### DDR定频
###### DDR的节点路径
```bash
armsom@armsom:~$ ls /sys/class/devfreq/dmc/
available_frequencies  downdifferential  min_freq   system_status  upthreshold
available_governors    governor          name       target_freq
cur_freq               load              power      trans_stat
device                 max_freq          subsystem  uevent
armsom@armsom:~$ cat /sys/class/devfreq/dmc/available_frequencies // 获取DDR支持的频点
528000000 1068000000 1560000000 2112000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/available_governors // 获取DDR运行的模式
rknpu_ondemand dmc_ondemand userspace powersave performance simple_ondemand
```
默认是按需频模式：dmc_ondemand（恢复的话设置为该模式即可）

###### 设置手动定频
```bash
armsom@armsom:~$ cat /sys/class/devfreq/dmc/cur_freq // 查看当前频率
528000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/dmc/governor > /dev/null  # 手动定频模式：userspace
armsom@armsom:~$ echo 1560000000 | sudo tee /sys/class/devfreq/dmc/userspace/set_freq > /dev/null  # 设置频率为1560000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/cur_freq   // 确认是否设置成功
1560000000
```

##### 性能模式
```bash
armsom@armsom:~$ echo performance | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/fb000000.gpu/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/dmc/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/fdab0000.npu/governor > /dev/null
```

<span id="doc-section-6" className="armsom-section-anchor" />

## 产品证书

### CE / FCC / RoHS

![sige7-sige7-ce-fc-rohs](/img/sige/sige7-ce-fc-rohs.jpeg)

<div className="armsom-image-caption">sige7-sige7-ce-fc-rohs</div>


## 供货声明

ArmSoM-Sige7s 将至少生产到 2034 年 1 月。

## 样品购买
ArmSoM 独立站: [https://www.armsom.org/product-page/sige7s](https://www.armsom.org/product-page/sige7s)
 
ArmSoM 速卖通官方店: [https://www.aliexpress.com/item/1005013466912805.html?gatewayAdapt=4itemAdapt](https://www.aliexpress.com/item/1005013466912805.html?gatewayAdapt=4itemAdapt)

ArmSoM 淘宝官方店: [https://item.taobao.com/item.htm?id=1094853240285](https://item.taobao.com/item.htm?id=1094853240285)

OEM&ODM,  请联系: sales@armsom.org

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

在未采取有效散热措施的情况下，主芯片的表面温度可能超过 60 度。在处理设备时，请避免直接接触 SoC 及其周围的电源电感，以免造成烫伤。使用设备时，请确保环境通风良好，以防止局部热量聚集导致过热。同时，请勿将单板机放置在阳光直射的区域。可根据使用环境选用合适的第三方散热方案。

:::
