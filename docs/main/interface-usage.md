---
title: Peripherals and Interfaces
description: "Connect and use board peripherals through expansion pins, communication buses, multimedia interfaces and storage. Check the product documentation for the interfaces and pin assignments available on your board."
image: /img/armsom-social-card.png
slug: /interface-usage
toc_max_heading_level: 2
directory:
  1_40pin: {label: "40-pin header", summary: "Look up pin functions by board"}
  gpio: {label: "GPIO", summary: "Calculate pin numbers and set logic levels"}
  I2c: {label: "I²C", summary: "Enable the bus and troubleshoot device connections"}
  can: {label: "CAN", summary: "Wire the bus and test communication"}
  uart: {label: "UART", summary: "Configure the serial port and baud rate"}
  pwm: {label: "PWM", summary: "Adjust the duty cycle and display backlight"}
  spi: {label: "SPI", summary: "Enable SPI and run a loopback test"}
  hp: {label: "Headphones", summary: "Connect headphones and test audio output"}
  camera: {label: "Camera", summary: "Enable the camera and check device nodes"}
  screen: {label: "Display and touch", summary: "Test MIPI, HDMI and DP displays"}
  hdmi-in: {label: "HDMI IN", summary: "Configure and test HDMI video input"}
  ethernet: {label: "Ethernet", summary: "Test connectivity and link speed"}
  pcie: {label: "PCIe", summary: "Detect NVMe drives and test reads and writes"}
  sdcard: {label: "Storage devices", summary: "Partition and mount drives"}
  fan: {label: "Fan", summary: "Adjust fan speed based on temperature"}
  rtc: {label: "RTC", summary: "Configure and test the real-time clock"}
  watchdog: {label: "Watchdog", summary: "Set the timeout and test automatic reset"}
---

import CategoryDocCards from '@site/src/components/CategoryDocCards';

# Peripherals and Interfaces

Find wiring, setup and test instructions by interface. Check your board’s pinout before connecting devices.

## Expansion pins and buses {#1-expansion-pins-and-buses}

<CategoryDocCards section="interface-usage" group="buses" />

## Audio, video and displays {#2-audio-cameras-and-displays}

<CategoryDocCards section="interface-usage" group="multimedia" />

## Networking and storage {#3-networking-and-storage}

<CategoryDocCards section="interface-usage" group="storage" />

## Board management {#4-board-management}

<CategoryDocCards section="interface-usage" group="management" />
