---
title: 外设与接口
description: "了解扩展引脚、通信总线、音视频接口及存储设备的连接与使用。不同板型提供的接口和引脚定义不同，操作前请结合对应产品文档确认。"
image: /img/armsom-social-card.png
slug: /interface-usage
toc_max_heading_level: 2
directory:
  1_40pin: {label: "40Pin 引脚", summary: "按板型查找各引脚的功能"}
  gpio: {label: "GPIO", summary: "计算引脚编号并控制电平"}
  I2c: {label: "I²C", summary: "启用总线并排查设备连接"}
  can: {label: "CAN", summary: "完成接线并测试总线通信"}
  uart: {label: "UART", summary: "配置串口和波特率"}
  pwm: {label: "PWM", summary: "调节占空比和屏幕背光"}
  spi: {label: "SPI", summary: "启用接口并进行回环测试"}
  hp: {label: "耳机接口", summary: "连接耳机并测试音频输出"}
  camera: {label: "摄像头", summary: "启用摄像头并检查设备节点"}
  screen: {label: "屏幕与触摸", summary: "调试 MIPI、HDMI 和 DP 显示"}
  hdmi-in: {label: "HDMI IN", summary: "配置并调试 HDMI 视频输入"}
  ethernet: {label: "以太网", summary: "测试网络连通性和网口速率"}
  pcie: {label: "PCIe", summary: "识别 NVMe 硬盘并测试读写"}
  sdcard: {label: "存储设备", summary: "分区并挂载存储设备"}
  fan: {label: "风扇", summary: "按温度调节风扇转速"}
  rtc: {label: "RTC", summary: "配置并测试实时时钟"}
  watchdog: {label: "看门狗", summary: "配置超时并验证自动复位"}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';

# 外设与接口

按接口查找接线、配置和测试方法。连接前请核对对应板型的引脚定义。

## 扩展引脚与总线 {#1-扩展引脚与总线}

<CategoryDocCards section="interface-usage" group="buses" />

## 音视频与显示 {#2-音视频与显示}

<CategoryDocCards section="interface-usage" group="multimedia" />

## 网络与存储 {#3-网络与存储}

<CategoryDocCards section="interface-usage" group="storage" />

## 板级管理 {#4-板级管理}

<CategoryDocCards section="interface-usage" group="management" />
