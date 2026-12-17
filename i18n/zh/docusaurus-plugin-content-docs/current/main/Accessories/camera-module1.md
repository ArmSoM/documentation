---
description: "ArmSoM 官方技术文档：ArmSoM Camera module 1。提供产品规格、配置步骤、使用说明和嵌入式开发参考。"
keywords: [ArmSoM, Rockchip, 嵌入式Linux, 开发板, "ArmSoM Camera module 1"]
image: /img/accessories/armsom-camera-module1.png
sidebar_label: "摄像头module 1"
slug: /armsom-camera-module1
sidebar_position: 15
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM Camera module 1

<nav className="armsom-doc-shortcuts" aria-label="章节快捷导航"><a href="#product-introduction">产品介绍</a><a href="#兼容性">兼容性</a><a href="#引脚定义">引脚定义</a><a href="#样品购买">样品购买</a></nav>

## 1. 产品介绍 {#product-introduction}

ArmSoM 使用了高性能的超清晰4K相机 OV13850。

OV13850 模块具有以下特点：
* 像素尺寸：1.12 μm × 1.12 μm
* 1300 万像素，30 帧每秒
* 支持图像尺寸为 13.2MP（4224 x 3136）、10MP（4224 x 2376）、2K（2112 x 1568）、EIS1080P（2112 x 1188）、EIS 720P（1408 x 792）等
* 双线串行总线控制（SCCB）
* 高达 4 通道 MIPI 串行输出
* 工作温度范围：0 ℃～60 ℃，存储温度范围：-30 ℃～80 ℃

<figure className="armsom-doc-figure" style={{maxWidth: 310}}>
  <img src={useBaseUrl('/img/accessories/camera-module1-front.webp')} width="848" height="848" style={{height: 'auto'}} alt="ArmSoM 摄像头 Module 1 正面，可见镜头和排线接口" />
  <figcaption>摄像头模组正面</figcaption>
</figure>


## 2. 兼容性 {#兼容性}
- Sige 3/5/6/7
- LM7 & W3
- CM5 / CM7S
- AIM5 / AIM7

## 3. 引脚定义 {#引脚定义}

<figure className="armsom-doc-figure" style={{maxWidth: 1040}}>
  <img src={useBaseUrl('/img/accessories/camera-module1-ribbon.webp')} width="1640" height="365" style={{height: 'auto'}} alt="已连接 FPC 排线的 ArmSoM 摄像头 Module 1" />
  <figcaption>连接 FPC 排线后的摄像头模组</figcaption>
</figure>

|PIN NO| SYMBOL| Description |
| -------- | ----------- | ----------- |
|1| GND| Ground
|2| CSI_RX_D3N| Channel 3 differential negative signal
|3| CSI_RX_D3P| Channel 3 differential positive signal
|4| GND| Ground 
|5| CSI_RX_D2N| Channel 2 differential negative signal
|6| CSI_RX_D2P| Channel 2 differential positive signal
|7| GND |Ground 
|8| NC | NC
|9| NC | NC
|10| GND| Ground 
|11| CSI_RX_D1N | Channel 1 differential negative signal
|12| CSI_RX_D1P |Channel 1 differential positive signal
|13| GND| Ground 
|14| CSI_RX_D0N |Channel 0 differential negative signal 
|15| CSI_RX_D0P| Channel 0 differential positive signal
|16| GND| Ground 
|17| CSI_RX_CLK0N|output clock differential negative signal
|18| CSI_RX_CLK0P|output clock differential positive signal
|19| MIPI_VSYNC| Frame synchronization signal
|20| MIPI_CLKOUT |clock signal
|21| NC | NC
|22| NC | NC
|23| MIPI_CSI_PDN| control signal
|24| I2C_SCL| I2C clock signal
|25| I2C_SDA| I2C data signal 
|26|  NC | NC
|27| RESET| Global reset signal
|28-29| VCC_3V3 |VCCIO 
|30-31| VCC_5V0 |VCCIO 
<br/>
<div class="cards">
    <a href="https://pan.baidu.com/s/1fxOL8wt1ZGHRL4MsrtnOQg?pwd=arms" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📚</i>
            </div>
            <div class="content">
                <h2>ArmSoM Camera Module 1</h2>
            </div>
        </div>
    </a>
</div>


## 4. 样品购买 {#样品购买}
ArmSoM 独立站: [https://www.armsom.org/product-page/camera-module-1](https://www.armsom.org/product-page/camera-module-1)
 
ArmSoM 速卖通官方店: [https://aliexpress.com/item/3256806937514891.html](https://aliexpress.com/item/3256806937514891.html) 

ArmSoM 淘宝官方店: [https://item.taobao.com/item.htm?ft=t&id=802634842391](https://item.taobao.com/item.htm?ft=t&id=802634842391)

OEM&ODM,  请联系: sales@armsom.org
