---
description: "ArmSoM 官方技术文档：ArmSoM  Display 10 HD。提供产品规格、配置步骤、使用说明和嵌入式开发参考。"
keywords: [ArmSoM, Rockchip, 嵌入式Linux, 开发板, "ArmSoM  Display 10 HD"]
image: /img/armsom-social-card.png
sidebar_label: "10.1寸屏幕"
sidebar_position: 18
slug: /armsom-display-10-hd
---

import useBaseUrl from '@docusaurus/useBaseUrl';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

# ArmSoM Display 10 HD

<nav className="armsom-doc-shortcuts" aria-label="章节快捷导航"><a href="#product-introduction">产品介绍</a><a href="#兼容性">兼容性</a><a href="#参数">参数</a><a href="#屏幕引脚">屏幕引脚</a><a href="#resources">Resources</a><a href="#样品购买">样品购买</a></nav>

## 1. 产品介绍 {#product-introduction}

ArmSoM Display 10 HD1 是一款 10.1 英寸全时 TFT LCD（薄膜晶体管液晶显示器）模块，配有 TFT LCD 面板、**电容式触摸面板**、驱动电路和背光。屏幕分辨率为 FHD（1200 × 1920 像素），采用 RGB 垂直条纹排列，通过 8 位 RGB 信号输入可显示约 1670 万种颜色。

屏幕支持用手指点按和滑动，适用于平板电脑、娱乐系统和信息仪表板等交互式项目。

<figure className="armsom-doc-figure">
  <a href="/img/accessories/armsom-display-10hd.png" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/armsom-display-10hd.png')} alt="armsom-display-10hd" /></a>
  <figcaption>armsom-display-10hd</figcaption>
</figure>


## 2. 兼容性 {#兼容性}
- Sige 3/5/7
- CM5
- CM7s
- LM7 & W3

<span id="doc-section-1" className="armsom-section-anchor" />

## 3. 参数 {#参数}

- 外形尺寸：143×228.70×2.25（典型值）mm
- 显示面积：135.36(H)×216.58(V) mm
- 像素数：1200RGB(H)×1920(V)像素
- 像素间距：0.1128(H)×0.1128(V) mm
- 像素排列：RGB竖条纹
- 显示模式：IPS
- 触摸方式：电容式
- 表面处理：AG
- 背光：白色LED
- 系统接口：4通道MIPI
- NTSC: 72（类型） %
- 观看方向：全部
- 功耗：待定 mW

<span id="doc-section-2" className="armsom-section-anchor" />

## 4. 屏幕引脚 {#屏幕引脚}
|PIN NO| SYMBOL| Description |
| -------- | ----------- | ----------- |
|1| NC| OPEN 
|2-3| VDDIN | Power SUPPLY 3.3V
|4| GND| Ground 
|5| RESET| Global reset signal,=VDDIN 
|6| NC| OPEN 
|7| GND |Ground 
|8| MIPI_TDN0| MIPI data input. 
|9| MIPI_TDP0| MIPI data input. 
|10| GND| Ground 
|11| MIPI_TDN1| MIPI data input. 
|12| MIPI_TDP1 |MIPI data input. 
|13| GND| Ground 
|14| MIPI_TCN |MIPI clock input. 
|15| MIPI_TCP| MIPI clock input. 
|16| GND| Ground 
|17| MIPI_TDN2| MIPI data input. 
|18| MIPI_TDP2 |MIPI data input. 
|19| GND| Ground 
|20| MIPI_TDN3 |MIPI data input. 
|21| MIPI_TDP3| MIPI data input. 
|22| GND | Ground
|23-24| NC| OPEN 
|25| GND| Ground 
|26| NC| OPEN 
|27| CABC |PWM control signal for LED driver 
|28-29| NC |OPEN 
|30| GND| Ground 
|31-32| LEDK |LED Cathode 
|33-38| NC |OPEN 
|39-40| LEDA |LED Anode
<span id="doc-section-3" className="armsom-section-anchor" />

## 5. Resources {#resources}
<div class="cards">
    <a href="https://pan.baidu.com/s/1gwBWVhTw9nfQnBvsymUV1g?pwd=arms" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📚</i>
            </div>
            <div class="content">
                <h2>armsom-10HD.dwg</h2>
            </div>
        </div>
    </a>
      <a href="https://pan.baidu.com/s/1FwKmGfFqMuH5QpmNfw4vZQ?pwd=kxtv" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📜</i>
            </div>
            <div class="content">
                <h2>armsom-10HD.pdf</h2>
            </div>
        </div>
    </a>
</div>

<span id="doc-section-4" className="armsom-section-anchor" />

## 6. 样品购买 {#样品购买}

<PurchaseLinks product="display-10-hd" />

如需 OEM/ODM 服务，请联系 [sales@armsom.org](mailto:sales@armsom.org)。
