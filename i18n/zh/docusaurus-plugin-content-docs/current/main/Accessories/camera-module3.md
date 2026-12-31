---
description: "ArmSoM 摄像头 Module 3 采用思特威 SC132GS 全局快门传感器。查看镜头规格、适配板型和 22 针转 31 针排线的接法。"
keywords: [ArmSoM, SC132GS, DC132, 全局快门, 摄像头模组, MIPI CSI-2]
image: /img/accessories/camera-module3-views.webp
sidebar_label: "摄像头module 3"
slug: /armsom-camera-module3
sidebar_position: 15.75
---

import useBaseUrl from '@docusaurus/useBaseUrl';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

# ArmSoM 摄像头 Module 3

<nav className="armsom-doc-shortcuts" aria-label="章节快捷导航"><a href="#product-introduction">产品介绍</a><a href="#specifications">规格参数</a><a href="#compatibility">适配板型</a><a href="#installation">排线连接</a><a href="#resources">资料下载</a><a href="#purchase-samples">样品购买</a></nav>

## 1. 产品介绍 {#product-introduction}

ArmSoM 摄像头 Module 3 采用思特威（SmartSens）SC132GS 全局快门图像传感器，分辨率为 1080 × 1280 像素。全局快门让所有像素同时曝光，能减少拍摄快速运动物体时的倾斜和变形，适合读取传送带上的条码、检测零件位置或跟踪运动目标。

<figure className="armsom-doc-figure" style={{maxWidth: 680}}>
  <img
    src={useBaseUrl('/img/accessories/camera-module3-views-680.webp')}
    srcSet={useBaseUrl('/img/accessories/camera-module3-views-680.webp') + ' 1x, ' + useBaseUrl('/img/accessories/camera-module3-views.webp') + ' 2x'}
    width="680" height="340" style={{height: 'auto'}}
    alt="ArmSoM 摄像头 Module 3 正面的镜头和 Cam Module 3 丝印，以及背面的 22 针排线座"
  />
  <figcaption>左为镜头面，右为排线接口面。</figcaption>
</figure>

## 2. 规格参数 {#specifications}

| 项目 | 参数 |
| --- | --- |
| 图像传感器 | SmartSens SC132GS，约 130 万像素，全局快门 |
| 分辨率 | 1080 × 1280 像素（宽 × 高） |
| 光学格式 / 像元尺寸 | 1/4 英寸 / 2.7 µm × 2.7 µm |
| 镜头焦距 / 光圈 | 4.81 mm / F1.8 |
| 视场角 | 水平 79°，垂直 61°，对角 100° |
| 模组接口 | 四通道 MIPI CSI-2，22 针下接触式翻盖排线座，间距 0.5 mm |
| 电路板尺寸 | 25 mm × 25 mm |
| 安装孔 | 4 个，孔径 2 mm，水平和垂直中心距均为 21 mm |

SC132GS 在 10 位线性模式下最高可达 120 fps。搭配下列板卡使用时，DC132 彩色版的默认帧率为 **60 fps**。

## 3. 适配板型 {#compatibility}

使用配套的 **22 针转 31 针 FPC 排线**。请按下表选择开发板或底板上的摄像头接口，点击板卡名称可查看对应的 SC132GS 采集示例。

| 开发板 / 底板 | SC132GS 接口 |
| --- | --- |
| [Sige5](./armsom-sige5#sige-manual-sc132gs) | CAM0（J12）或 CAM1（J25） |
| [Sige7](./armsom-sige7#sige-manual-sc132gs) | CAM0（J12）或 CAM1（J25） |
| [CM5 + CM5-IO](./armsom-cm5#cm5-io-sc132gs) | MIPI-CSI1（J12） |
| [AIM5 + AIM-IO](./armsom-aim5#aim-io-sc132gs) | CAM2（J12）或 CAM3（J24） |
| [AIM7 + AIM-IO](./armsom-aim7#aim-io-sc132gs) | CAM2（J12）或 CAM3（J24） |
| [LM7 + W3](./armsom-w3#w3-sc132gs) | CAM0（J12） |

使用 W3 的 J12 接口前，请点击上表中的「LM7 + W3」，查看 W3 手册中的接线要求。

## 4. 排线连接 {#installation}

1. **断开开发板电源**，打开模组背面的排线座锁扣。将排线的 **22 针端（间距 0.5 mm）** 插入模组，金属触点朝向摄像头电路板，插到底后扣紧锁扣。
2. 将 **31 针端（间距 0.3 mm）** 插入上表对应的开发板接口。对准排线和插座的金属触点，确认排线平直后扣紧锁扣。

<figure className="armsom-doc-figure" style={{maxWidth: 380}}>
  <img
    src={useBaseUrl('/img/accessories/camera-module3-ribbon.webp')}
    srcSet={useBaseUrl('/img/accessories/camera-module3-ribbon.webp') + ' 500w, ' + useBaseUrl('/img/accessories/camera-module3-ribbon-full.webp') + ' 1086w'}
    sizes="(max-width: 412px) calc(100vw - 2rem), 380px"
    width="1086" height="1448" style={{width: '100%', height: 'auto', maxHeight: 'none'}}
    loading="lazy"
    alt="摄像头接上排线后的正反面，左图下端露出 31 针金属触点，右图可见模组背面的 22 针排线座"
  />
  <figcaption>左图下端的金属触点接开发板，右图展示排线接入模组的方向。</figcaption>
</figure>

## 5. 资料下载 {#resources}

在 [ArmSoM 百度网盘](https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms) 中查找 `SC132GS` 或 `DC132`，可按需查看传感器数据手册、模组尺寸图和排线原理图。提取码为 `arms`。

## 6. 样品购买 {#purchase-samples}

<PurchaseLinks product="camera-module3" />

如需 OEM/ODM 服务，请联系 [sales@armsom.org](mailto:sales@armsom.org)。

咨询样品或批量采购时，请注明 **ArmSoM 摄像头 Module 3（SC132GS）** 和开发板或底板型号，以便确认配套排线。
