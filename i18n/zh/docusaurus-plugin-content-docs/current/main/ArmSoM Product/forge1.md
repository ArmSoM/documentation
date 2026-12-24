---
title: "ArmSoM Forge1 RK3506J｜Linux 镜像与开发板手册"
image: /img/forge/armsom-forge1.png
description: "选择适用于 SD 卡或 NAND 的 Forge1 Buildroot 镜像，查阅 Linux 主线中的 RK3506J 设备树，核对实际运行的内核、板型和网口。"
keywords: [ArmSoM, Forge1, RK3506J, Linux, Buildroot, Device Tree]
sidebar_label: "Forge1"
sidebar_position: 10
slug: /armsom-forge1
hide_title: true
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
---

import useBaseUrl from '@docusaurus/useBaseUrl';
import ProductIntro from '@site/src/components/ProductIntro';
import SdkSourceCards from '@site/src/components/SdkSourceCards';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="forge1-产品简介" className="armsom-section-anchor" />

<ProductIntro model="forge1" title="ArmSoM Forge1 硬件与 Linux 使用指南" />

[查看开发板规格与接口布局](https://www.armsom.org/zh/armsom-forge1) · [Linux 主线与 ArmSoM SDK](#linux-support) · [下载镜像](#flash-images)

<span id="doc-section-1" className="armsom-section-anchor" />

##  概述
Forge1 是一款工业级产品，采用RK3506J 三核Cortex-A7应用处理器，工作温度可达 -40℃~85℃，专为工业网关、HMI、PLC、手持POS和家电显控应用而设计。

嵌入式2D硬件引擎和显示输出引擎，用于最小化CPU开销以满足图像显示要求。

丰富的周边接口，如RS485、USB2、RMII、CAN、DSMC、Flexbus等，可以满足不同的应用开发需求，减少硬件开发复杂性和开发成本。

![ArmSoM-Forge1](/img/forge/forge1-banner-zh.jpg)

<div className="armsom-image-caption">ArmSoM-Forge1</div>


<span id="doc-section-2" className="armsom-section-anchor" />

## Forge1 使用手册

<a href="./armsom-forge1#使用手册" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>Forge1使用手册</h2>
            <p>如何开始使用你的Forge1</p>
        </div>
    </div>
</a>


<span id="doc-section-3" className="armsom-section-anchor" />

## 硬件信息

### 硬件接口
![armsom-forge1-front-back](/img/forge/armsom-forge1-layout.jpg)

<div className="armsom-image-caption">armsom-forge1-front-back</div>


### 硬件规格

<table>
    <thead>
        <tr>
            <th>类别</th>
            <th>功能参数</th>
            <th>类别</th>
            <th>功能参数</th>
        </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th>SoC</th>
            <th><li>Rockchip RK3506J</li></th>
            <th>CPU</th>
            <th><li>RK3506 三核Cortex-A7 处理器</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>2D Graphic Engine</li><li>内嵌高性能2D 加速硬件</li></th>
            <th>内存</th>
            <th><li>512MB DDR3L</li></th>
        </tr>
        <tr >
            <th>存储</th>
            <th><li>512MB NAND</li><li>支持microSD卡扩展</li></th>
            <th>网络</th>
            <th><li>2 × 百兆以太网</li></th>
        </tr>
        <tr>
            <th>视频输出</th>
            <th><li>1 x MIPI DSI (2Lane 1.5Gbps)</li></th>
            <th>音频</th>
            <th><li>1 × Audio Jack</li><li> 1 × MIC </li></th>
        </tr>
        <tr>
            <th>USB接口</th>
            <th><li>1 × Type C（only power & Programming）</li>
            <li>1 × USB2.0 HOST</li></th>
            <th>按键</th>
            <th><li>1x Maskrom键，支持进入Maskrom烧录模式</li></th>
        </tr>
        <tr>
            <th>40-PIN</th>
            <th><li>和树莓派40pin兼容部分引脚功能，可接丰富的配件外设</li><li>支持 UART/SPI/I2C/I2S/PWM/5V Power/3.3V Power</li></th>
            <th>14-PIN</th>
            <th><li>支持 RS485/CAN/MICIN/SPK</li></th>
        </tr>
        <tr>
            <th>电源</th>
            <th><li>DC IN 12V/2A</li><li>Typec 5V/2A</li></th>
            <th>系统</th>
            <th><li>Rockchip 官方支持：Buildroot</li><li>其他镜像：Ubuntu、Debian、Armbian</li></th>
        </tr>
        <tr>
            <th>尺寸</th>
            <th><li>92 mm x 62mm</li></th>
            <th>工作温度</th>
            <th><li>-40℃ ~ 85℃</li></th>
        </tr>
    </tbody>
</table>

### RK3506J 框图
<details>
    <summary>
      RK3506J 框图
    </summary>
        <img
  src="/img/forge/rk3506j.png"
  alt="rk3506j block diagram"
  className="session-details-live-video"/>
</details>

### 引脚定义

<details>
    <summary>
     40-PIN header（2.54mm）
    </summary>
       
<div className='gpio_style'>  

| GPIO Number |  Function  |   Pin    |  Pin     |  Function  | GPIO Number |  
 :-----------: | :-------------: | :--------: | :--------: | :--------: | :------------: |   
|             |   +3.3V   | <div className='red'>1</div>  |  <div className='red'>2</div>   |   +5.0V  |             |  
|     4     |   RM_IO4/SAI0_SDI0/GPIO0_A4_d| <div className='green'>3</div>  |  <div className='red'>4</div>   |   +5.0V    |           |             |
|     5     | RM_IO5/SAI0_SDI1/GPIO0_A5_d  |  <div className='green'>5</div>  | <div className='black'>6</div>  |    GND    |           |             |
|59|DSMC_SLV_RDYN/RM_IO31/UART5_RX_M1<br/>FLEXBUS0_D0/DSMC_CSN3/VO_LCDC_D0<br/>GPIO1_D3_d |  <div className='green'>7</div>  | <div className='green'>8</div>  |<div className='orange-txt'>UART0_TX</div>RM_IO22/JTAG_TCK_M1/GPIO0_C6_u   |     22      |
||GND|  <div className='black'>9</div>  | <div className='green'>10</div> |<div className='orange-txt'>UART0_RX</div>RM_IO23/JTAG_TMS_M1/GPIO0_C7_u  |     23  |
|58|DSMC_SLV_CSN0/RM_IO30/UART5_TX_M1<br/>FLEXBUS0_D1/DSMC_CSN2/VO_LCDC_D1<br/>GPIO1_D2_d| <div className='green'>11</div>  |<div className='green'>12</div>|GPIO1_D1_d/DSMC_SLV_D7<br/>RM_IO29UART5_RTSN_M1/DSM_AUD_LP_M0<br/>FLEXBUS0_D2/DSMC_DQS1/VO_LCDC_D2|57|
| 52 |DSMC_SLV_D2/FLEXBUS0_D7<br/>DSMC_D11/VO_LCDC_D7<br/>GPIO1_C4_d | <div className='green'>13</div>  | <div className='green'>14</div> |GPIO1_C5_d<br/>DSMC_SLV_D3/FLEXBUS0_D6<br/>DSMC_D12/VO_LCDC_D6|53|
|51  |DSMC_SLV_D1/RM_IO28/SAI2_SDO_M1<br/>FLEXBUS1_CSN_M5/FLEXBUS0_D8<br/>DSMC_D10/VO_LCDC_D8<br/>GPIO1_C3_d | <div className='green'>15</div>  | <div className='green'>16</div> |GPIO1_C2_d<br/>DSMC_SLV_D0/RM_IO27SAI2_SDI_M1<br/>FLEXBUS0_CSN_M5/DSM_AUD_RP_M0<br/>FLEXBUS0_D9/DSMC_D9/VO_LCDC_D9| 50 |
|  |  +3.3V | <div className='red'>17</div> | <div className='green'>18</div> |GPIO1_C1_d/DSMC_SLV_DQS0/SAI2_MCLK_M1<br/>FLEXBUS1_CSN_M4/DSM_AUD_RN_M0<br/>FLEXBUS0_CLK/DSMC_D8/VO_LCDC_D10    |  49 |
| 48 |DSMC_SLV_CLK/FLEXBUS0_CSN_M4<br/>DSMC_INT1/FLEXBUS1_CLK<br/>DSMC_RESETN/VO_LCDC_D11<br/>GPIO1_C0_d| <div className='green'>19</div>  | <div className='green'>20</div> |SARADC_IN2/GPIO4_B2_z| 138  |
| 46 |FLEXBUS0_CSN_M3/FLEXBUS0_D11<br/>FLEXBUS1_D14/DSMC_CSN0<br/>VO_LCDC_D13/GPIO1_B6_d| <div className='green'>21</div>  | <div className='green'>22</div> |GPIO1_B7_d<br/>FLEXBUS1_CSN_M3/FLEXBUS0_D10<br/>FLEXBUS1_D15/DSMC_RDYN/VO_LCDC_D1 | 47  |
| 44 |FLEXBUS0_CSN_M2/FLEXBUS0_D13<br/>FLEXBUS1_D12/DSMC_D6<br/>VO_LCDC_D15GPIO1_B4_d| <div className='green'>23</div>  | <div className='green'>24</div> |GPIO1_B5_d<br/>FLEXBUS1_CSN_M2/FLEXBUS0_D12<br/>FLEXBUS1_D13/DSMC_D7/VO_LCDC_D14 | 45 |
| |  GND | <div className='black'>25</div>  | <div className='green'>26</div> |GPIO1_B3_d<br/>RM_IO26/SAI2_LRCK_M1FLEXBUS1_CSN_M1<br/>FLEXBUS0_D14/FLEXBUS1_D11<br/>DSMC_INT3/VO_LCDC_D16|     43      |
|  41 |RM_IO24/UART5_CTSN_M1<br/>FLEXBUS1_CSN_M0/FLEXBUS1_D9<br/>DSMC_CSN1/VO_LCDC_D184<br/>GPIO1_B1_d|  <div className='green'>27</div>  | <div className='green'>28</div> |GPIO1_B2_d<br/>RM_IO25/SAI2_SCLK_M1FLEXBUS0_CSN_M1<br/>FLEXBUS0_D15/FLEXBUS1_D10<br/>DSMC_INT2/VO_LCDC_D17| 42 |
|40  |FLEXBUS0_CSN_M0/FLEXBUS1_D8<br/>DSMC_D5/VO_LCDC_D19<br/>GPIO1_B0_d| <div className='green'>29</div>  | <div className='black'>30</div> |    GND     |           |
|38 |FLEXBUS1_D6/DSMC_D3<br/>VO_LCDC_D21/GPIO1_A6_d| <div className='green'>31</div>  | <div className='green'>32</div> |GPIO1_A7_d/FLEXBUS1_D7<br/>DSMC_D4/VO_LCDC_D20|    39     |
| 37  |FLEXBUS1_D5/DSMC_D2VO_LCDC_D22<br/>GPIO1_A5_d| <div className='green'>33</div>  | <div className='black'>34</div> |    GND     |      |
| 35  |FLEXBUS1_D3/DSMC_D0/VO_LCDC_CLK<br/>GPIO1_A3_d| <div className='green'>35</div>  | <div className='green'>36</div> |GPIO1_A4_d/FLEXBUS1_D4<br/>DSMC_D1/VO_LCDC_D23   |    36      |
|33 |DSMC_SLV_INT/DSMC_INT0<br/>FLEXBUS1_D1/DSMC_CLKN<br/>VO_LCDC_VSYNC/GPIO1_A1_d | <div className='green'>37</div>  | <div className='green'>38</div> |GPIO1_A2_d/FLEXBUS1_D2<br/>DSMC_DQS0/VO_LCDC_HSYNC|     34     |
| |  GND | <div className='black'>39</div>  | <div className='green'>40</div> |GPIO1_A0_d/FLEXBUS1_D0<br/>DSMC_CLKP/VO_LCDC_DEN|     32     |

</div>  
</details>

<details>
    <summary>
    14-PIN Header（2.54mm）
    </summary>

| Pin  | Assignment   | Description                  | Pin  | Assignment   | Description                  |
    :--------: | :---------: | :--------: |  :--------: |  :--------: |  :--------: | 
| 1    | RS485_A      | RS485 差分信号正极           | 2    | RS485_B      | RS485 差分信号负极           |
| 3    | CAN_L        | CAN 总线差分信号低电平        | 4    | CAN_H        | CAN 总线差分信号高电平        |
| 5    | GND          | 系统接地                     | 6    | GND          | 系统接地（冗余设计）         |
| 7    | MICIN_P      | 麦克风输入正极（差分信号）    | 8    | MICIN_N      | 麦克风输入负极（差分信号）    |
| 9    | MICIN_P      | 麦克风输入正极（备用通道）    | 10   | MICIN_N      | 麦克风输入负极（备用通道）    |
| 11   | GND          | 音频信号接地                 | 12   | VBAT_RTC     | RTC 实时时钟电池供电输入     |
| 13   | SPK_P        | 扬声器输出正极（差分驱动）    | 14   | SPK_N        | 扬声器输出负极（差分驱动）    |
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

## 开发资料

### SDK 源码 {#sdk源码}

<SdkSourceCards model="forge1" />

### Linux 主线与 ArmSoM SDK {#linux-support}

**首次启动** — 按启动介质选择 SD 卡或 NAND 版 Forge1 Buildroot 镜像。这两种镜像均基于 Linux 6.1，请配套使用镜像中的内核与设备树。

**主线开发** — Linux 主线已包含 [`rk3506j-armsom-forge1.dts`](https://github.com/torvalds/linux/blob/master/arch/arm/boot/dts/rockchip/rk3506j-armsom-forge1.dts)。 该文件描述两个以太网控制器、SPI NAND、SD 卡接口和 UART0。请在目标板卡版本和内核上分别验证 USB、CAN、RS485 和显示功能。

**检查运行环境** — 在板端终端依次查看内核版本、已加载设备树声明的板型和网络接口。仅凭板型无法判断内核来自哪套源码。请逐口接入网线，确认各自的连接状态。

```sh
uname -r
cat /proc/device-tree/model && echo
ls /sys/class/net
```

<span id="flash-images" className="armsom-section-anchor" />

### 官方镜像

ArmSoM 官方系统镜像按产品型号存放。请在百度网盘的 Forge1 产品目录中选择所需镜像。[系统镜像烧录指南](/getting-start/flash-img)

<a href="https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms#list/path=%2F" className="btn">
  <span>百度网盘链接</span>
</a>

| 标识 | 系统镜像 | 下载入口 |
| :---: | :---: | :---: |
| ![Buildroot](/img/forge/buildroot-logo.png) | **适用于 Forge1 的 Buildroot**<br/>基于 Linux 6.1，分为 SD 卡和 NAND 镜像。SDK 支持 LVGL、RT-Thread 4.1、裸机程序和多核异构 AMP，并提供 PREEMPT_RT 和 Xenomai 实时补丁。 | [百度网盘总目录](https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms#list/path=%2F) |
| ![Ubuntu](/img/sige/ubuntu.png) | **适用于 Forge1 的 Ubuntu**<br/>请在百度网盘的 Forge1 产品目录中按发行版本选择对应的 Ubuntu 镜像。 | [百度网盘总目录](https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms#list/path=%2F) |
| ![Debian](/img/sige/debian12-1.png) | **适用于 Forge1 的 Debian**<br/>Debian 镜像的发行版本及桌面类型以 Forge1 产品目录中的文件名为准。 | [百度网盘总目录](https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms#list/path=%2F) |

### 第三方镜像

| 标识 | 介绍 | 固件下载 |
| :---: | :---: | :---: |
| ![Armbian](/img/armbian-logo.png) | **适用于 Forge1 的 Armbian**<br/>Armbian 是面向单板计算机的 Linux 镜像构建框架，可将适配板型的内核与不同的用户空间组合成可直接启动的系统。Forge1 用户可下载基于 Debian 或 Ubuntu 的预构建镜像。 | [Armbian Forge1 下载页](https://armbian.com/boards/armsom-forge1) |

### 硬件资料

获取 Forge1 原理图、DXF等硬件资料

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
                <h2>Forge1 SCH</h2>
            </div>
        </div>
</a>
<a href="https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms#list/path=%2F" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Forge1 2D</h2>
        </div>
    </div>
</a>
<a href="https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms#list/path=%2F" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>Forge1 位号图</h2>
        </div>
    </div>
</a>
</div>


<span id="doc-section-5" className="armsom-section-anchor" />

## 使用手册

Forge1 使用手册，帮助用户了解Forge1产品的基本使用和需要的准备工作，开始使用你的Forge1🚀

### 工具准备

准备好 ArmSoM-Forge1 主板，选择一种供电方式，再按启动介质准备相应物品。

| 使用场景 | 需要准备 |
| --- | --- |
| 供电（任选一种） | 12 V 直流电源适配器（圆头插头外径 5.5 mm，J1 插座中心针直径 2.0 mm）或 USB-C 5 V / 2 A 电源。 |
| 从 microSD 启动 | 准备一张已写入系统镜像的 microSD（TF）卡，容量至少 8 GB，速度等级 Class 10 或以上。自行写卡时还需电脑和读卡器。 |
| 从板载存储启动 | 使用开发板上安装的存储器。需要写入镜像时，用 USB-C 数据线连接电脑和 Forge1 的 USB-C 烧录口。 |

**按需准备的配件**

| 使用场景 | 需要准备 |
| --- | --- |
| 串口调试 | USB 转 TTL 串口线，用于查看启动日志或进入串口控制台。 |
| 有线网络 | 以太网线，用于将 Forge1 连接到路由器或交换机。 |

#### 配件

我们为 ArmSoM-Sige 设计的官方配件旨在帮助您从计算机获得最佳性能。

<div class="cards">
<a href="./armsom-display-7-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-7hd.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Display-7-hd</h2>
        <p>7 英寸触摸屏显示器，可用于娱乐系统和信息仪表板等交互式项目。</p>
    </div>
</div>
</a>
</div>

### 烧录方式选择

<FlashOptions model="forge1" />

<span id="doc-section-6" className="armsom-section-anchor" />

## 接口与性能测试 {#接口使用}

如果您是首次使用 ArmSoM-Forge1 产品，请先熟悉下各产品硬件接口，以便于您更好的理解后续的内容。

| 硬件接口  | [Forge1](./armsom-forge1#硬件接口) |
| --------------- | ----- | 

### 调试串口

如下所示连接 USB 转 TTL 串口线：

![armsom-sige7-debug](/img/sige/armsom-sige7-debug.png)

<div className="armsom-image-caption">armsom-sige7-debug</div>


| Forge1       | 连接  | 串口模块 |
| --------------- | ----- | ------ |
| **GND** (pin 6) | ---> | GND |
| **TX** (pin 8)  | ---> | RX |
| **RX** (pin 10) | ---> | TX |


### 以太网口

1. 首先将网线的一端插入 ArmSoM-Forge1 的以太网接口，网线的另一端接入路由器，并确保
网络是畅通的
2. 系统启动后会通过 DHCP 自动给以太网卡分配 IP 地址，不需要其他任何配置
3. 在ArmSoM-Forge1 的 Linux 系统中查看 IP 地址的命令如下所示

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
2: can0: <NOARP,ECHO> mtu 16 qdisc noop state DOWN group default qlen 10
    link/can
3: eth0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether 9e:06:ad:d5:e3:91 brd ff:ff:ff:ff:ff:ff
4: eth1: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether 7e:09:de:1d:0c:46 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.150/24 brd 192.168.1.255 scope global dynamic noprefixroute eth1
       valid_lft 43173sec preferred_lft 37773sec

```
4. 使用工具 ping 判断是否连通网络。

测试网络连通性的命令如下，ping 命令可以通过 Ctrl+C 快捷键来中断运行
```bash
armsom@armsom:~$ ping www.baidu.com
PING www.baidu.com (183.2.172.17): 56 data bytes
64 bytes from 183.2.172.17: seq=0 ttl=52 time=10.838 ms
64 bytes from 183.2.172.17: seq=1 ttl=52 time=10.320 ms
64 bytes from 183.2.172.17: seq=2 ttl=52 time=11.193 ms
64 bytes from 183.2.172.17: seq=3 ttl=52 time=10.555 ms
64 bytes from 183.2.172.17: seq=4 ttl=52 time=19.587 ms
64 bytes from 183.2.172.17: seq=5 ttl=52 time=24.736 ms
^C
--- www.baidu.com ping statistics ---
6 packets transmitted, 6 packets received, 0% packet loss
round-trip min/avg/max = 10.320/14.538/24.736 ms
```

### USB

|  型号  | Forge1 |
| ----- |  ----- |
| USB   | 1* Type-C (PD & Programming), 1* USB 2.0 |

**连接 USB 存储设备测试**
1. 首先将 U 盘或者 USB 移动硬盘插入 Forge1 产品的 USB 接口中
2. 执行下面的命令如果能看到 sdX 的输出说明 U 盘识别成功
```
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0  122880000 sda
```
3. 使用 mount 命令可以将 U 盘挂载到/mnt 中，然后就能查看 U 盘中的文件了

```
armsom@armsom:~$ sudo mount /dev/sda1 /test/
```

4. 挂载完后通过 df -h 命令就能查看 U 盘的容量使用情况和挂载点

```
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /test
```

### 音频

查看系统中的声卡。

```bash
armsom@armsom:~$ aplay -l
**** List of PLAYBACK Hardware Devices ****
card 0: rockchiprk730 [rockchip-rk730], device 0: dailink-multicodecs HiFi-0 [dailink-multicodecs HiFi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
```

录音
```bash
arecord -D hw:0,0 -f S16_LE -t wav -c2 -r 16000 -d 3 t.wav
```

播放音乐

```bash
aplay t.wav
```

### RTC

- Forge1配备了一颗RTC IC **LK8563S**。
- 首先，使用2pin的排针接口，插入RTC电池给RTC IC供电。
- 请注意，我们应该将 RTC 电池保留在 RTC 连接器中，并确认 rtc LK8563S 设备已创建

```bash
armsom@armsom:~$ sudo dmesg | grep rtc
[    6.407133] rtc-hym8563 6-0051: rtc information is valid
[    6.412731] rtc-hym8563 6-0051: registered as rtc0
[    6.413779] rtc-hym8563 6-0051: setting system clock to 2022-06-22T01:22:26 UTC (1655860946)
```

- 找到rtc0，然后使用以下命令设置系统时间并同步到rtc0。

```bash
armsom@armsom:~$ sudo hwclock -r
2023-11-03 10:32:40.461910+00:00
armsom@armsom:~$ date
2023年 11月 03日 星期五 10:33:12 UTC
armsom@armsom:~$ sudo hwclock -w
armsom@armsom:~$ sudo hwclock -r
armsom@armsom:~$ sudo poweroff
```

- 关闭RTC电池，10分钟或更长时间后，插入RTC电池并启动Forge1，检查RTC是否与系统时钟同步

```bash
armsom@armsom:~$ sudo hwclock -r
2023-11-03 10:35:40.461910+00:00
armsom@armsom:~$ date
2023年 11月 03日 星期五 10:36:01 UTC
```

### MIPI DSI

ArmSoM-Forge1最大输出分辨率为1280x1280@60fps

![armsom-forge1-display](/img/forge/armsom-forge1-display.jpg)

<div className="armsom-image-caption">armsom-forge1-display</div>


### CAN FD
查询当前⽹络设备:
```bash
armsom@armsom:~$ ifconfig -a
can0      Link encap:UNSPEC  HWaddr 00-00-00-00-00-00-00-00-00-00-00-00-00-00-00-00
          NOARP  MTU:16  Metric:1
          RX packets:0 errors:0 dropped:0 overruns:0 frame:0
          TX packets:0 errors:0 dropped:0 overruns:0 carrier:0
          collisions:0 txqueuelen:10
          RX bytes:0 (0.0 B)  TX bytes:0 (0.0 B)
          Interrupt:45
```
CAN启动：

```bash
关闭CAN:
ip link set can0 down
设置仲裁段1M波特率，数据段3M波特率:
ip link set can0 type can bitrate 1000000 dbitrate 3000000 fd on
打印can0信息:
ip -details link show can0
启动CAN:
ip link set can0 up
```
CAN FD发送:
```bash
发送（标准帧,数据帧,ID:123,date:DEADBEEF）:
cansend can0 123##1DEADBEEF
发送（扩展帧,数据帧,ID:00000123,date:DEADBEEF）:
cansend can0 00000123##1DEADBEEF
```
CAN FD接收:
```bash
开启打印，等待接收:
candump can0 &
```

## 产品证书

### CE / FCC / RoHS

## 供货声明

ArmSoM-Forge1 将至少生产到 2035 年 5 月。

## 样品购买
ArmSoM 独立站: [https://www.armsom.org/product-page/forge1](https://www.armsom.org/product-page/forge1)
 
ArmSoM 速卖通官方店: [https://aliexpress.com/item/3256807356692995.html](https://aliexpress.com/item/3256807356692995.html) 

ArmSoM 淘宝官方店: [https://item.taobao.com/item.htm?id=895906881225](https://item.taobao.com/item.htm?id=895906881225)

OEM&ODM,  请联系: sales@armsom.org

## 专家视角

- [CNX](https://www.cnx-software.com/2025/03/26/armsom-forge1-industrial-rockchip-rk3506j-sbc/): $23 ArmSoM Forge1 industrial SBC is powered by Rockchip RK3506J SoC
- [itsfoss](https://news.itsfoss.com/armsom-forge1/): ArmSoM's Forge1 Looks Like A Versatile Solution for Embedded and Multimedia Applications
- [electronics-lab](https://www.electronics-lab.com/armsom-forge1-sbc-features-rockchip-rk3506j-soc-with-cortex-a7-m0-cores-for-industrial-and-audio-applications/)：ArmSoM Forge1 SBC Features Rockchip RK3506J SoC with Cortex-A7/M0 Cores for Industrial and Audio Applications
- [notebookcheck](https://www.notebookcheck.com/Forge1-Neue-IoT-Alternative-zum-Raspberry-Pi-startet-guenstig.986743.0.html)：Forge1: Neue IoT-Alternative zum Raspberry Pi startet günstig
- [taoofmac](https://taoofmac.com/space/reviews/2025/07/26/2145)：The ArmSoM Forge1
- [Platima Tinkers](https://www.youtube.com/watch?v=dwth8_nQvG4): ArmSoM Forge1 and Sige7 - The best ARM SBC I have ever tested!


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
