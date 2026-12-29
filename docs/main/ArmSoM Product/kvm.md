---
title: "ArmSoM KVM | Remote KVM Development Platform Documentation"
description: ArmSoM-KVM KVM over IP Industrial control gateway design with Rockchip RK3568. ArmSoM-KVM is an IP KVM device designed for remote monitoring and control of industrial devices. It can connect the video, mouse, and keyboard of the industrial control computer of the production line machine to the remote console over a network to realize remote management of the machine. The device also provides a port for connecting to the local console. Supports local management of machines.
keywords: [ArmSoM, armsom-kvm, PIKVM, Rockchip, RK3568]
sidebar_label: "KVM"
sidebar_position: 11
slug: /armsom-kvm
image: /img/link/armsom-kvm-interface.jpg
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import ProductIntro from '@site/src/components/ProductIntro';
import ProductAccessories from '@site/src/components/ProductAccessories';
import SdkSourceCards from '@site/src/components/SdkSourceCards';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

<ProductIntro model="kvm" title="Product Introduction" />
Let's get to know the ArmSoM-KVM in 5 minutes.

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Overview
ArmSoM-KVM KVM over IP Industrial control gateway design with Rockchip RK3568. ArmSoM-KVM is an IP KVM device designed for remote monitoring and control of industrial devices. It can connect the video, mouse, and keyboard of the industrial control computer of the production line machine to the remote console over a network to realize remote management of the machine. The device also provides a port for connecting to the local console. Supports local management of machines.

To improve connection availability, ArmSoM-KVM uses dual network ports to ensure effective use of the system.ArmSoM-KVM also provides optional wireless access and supports the latest Wi-Fi 6 communication protocol.

ArmSoM-KVM supports a variety of video interface specifications, including VGA, HDMI, DVI, DP, and USB and traditional PS/2 mouse and keyboard interfaces, which can easily connect various types of workstations and industrial computers, reduce the need for various peripheral protocol conversion accessories and connection cables, and reduce the complexity of installation and maintenance. Makes the site cleaner and helps improve the overall stability of the system.

The ArmSoM-KVM provides two RS-232 and two RS-485 serial communication interfaces. With the support of the interface communication protocol, you can flexibly control more external devices through the device connected to the RS485/RS232 serial port. In addition, the iKVM also provides 4 digital input and 1 digital output interface, which can be used to access the three-color lamp circuit of the product machine to obtain the status information of the machine simultaneously; Access Permission Control (Interlock) button interface is also available, supporting near & remote control permissions when enabling or disabling.

:::tip Application direction
- Smart Manufacturing: Smart Equipment,Smart Manufacturing,Smart Yield
- Smart Energy : Data Asset Management(DAM),Equipment Health Management(EHM),Operation Safety Management
:::


<span id="doc-section-2" className="armsom-section-anchor" />

## Key Parameters

- Compact and lightweight design to save space;
- supports a variety of video interface specifications, including VGA, HDMI, DVI, DP, USB and traditional PS/2 mouse and keyboard interface, compatible with various interfaces of the machine;
- Powerful video codec capability, support dynamic bit rate adjustment, strengthen fps(frames per second), provide high-quality video display, video transmission more smooth;
- built-in independent computing module, can carry some lightweight calculation at the edge, such as edge detection, fault identification, etc., expand the application of AI intelligent algorithms;
- universal application processor, can be flexibly equipped with other applications;
- High reliability design, support DDR and CPU Cache full link ECC;
- provides high-speed RS-232 interface and RS-485 interface;
- The local control terminal supports USB keyboard and mouse operation;
- two built-in 10/100/1000 Mbps network adapters provide LAN redundancy or dual IP operation
- supports multiple platform server environments: Windows, Mac, Sun, Linux, and VT100 serial devices

<span id="doc-section-3" className="armsom-section-anchor" />

## Product Image
![armsom-kvm-interface](/img/link/armsom-kvm-interface.jpg)

<div className="armsom-image-caption">armsom-kvm-interface</div>


:::tip
Video support HDMI,VGA,DP and DVI,support 4 expansion boards
![armsom-kvm-video-interface](/img/link/armsom-kvm-video-interface.png)

<div className="armsom-image-caption">armsom-kvm-video-interface</div>

:::

<span id="product-hardware" className="armsom-section-anchor" />

### Hardware Spec

|Model|ArmSoM-KVM|
| :--------: | :----------:|
|SoC	|Rockchip RK3568 Quad-core ARM Cortex-A55 CPU 2GHz |
|CPU	|Mali-G52 1-Core-2EE OpenGL ES3.2 Vu1kn 1.1 OpenCL 2.0 |
|RAM	|2G DDR4|
|FLash|16G eMMC flash|
|KVM Port	|1*VIDEO (HDMI/VGA/DVI/DP) 1*USB3.0 TypeA|
|Local controller Port|1*VIDEO (HDMI/VGA/DVI/DP) 2*USB2.0 Type A 2*PS/2 |
|network|2*giga RJ45 port|
|serial port|2 * RS232, RS485|
|Virtual Media|1*USB3.0 Type A|
|Digital IO port |Digital IO input*4 digital IO output*1|
|control	|1*PS/2|
|DC |1*DC slot|
|Mouse/keyboard|USB,PS/2|
|Operating system |Debian10|
|Size |16.00 x 12.50 x 3.15 cm|
|Weight |600g|
|Operating temperature	| 0℃ ~ 80℃|

### Interface topology
![armsom-kvm_5](/img/link/armsom-kvm_5.png)

<div className="armsom-image-caption">armsom-kvm_5</div>


### ArmSoM-KVM Product

ArmSoM work closely with ikasinfo to provide total solutions to customers. IKASinfo is a Chongqing-based national high-tech enterprise committed to driving the manufacturing industry towards Industry 4.0. With branches in major cities in China and abroad, IKAS has developed cutting-edge technologies, including intelligent decision-making algorithms based on "ROPN + AI" technology, which have been empowering the semiconductor industry and gradually adopted in other sectors.

![armsom-kvm_1](/img/link/armsom-kvm_1.jpg)

<div className="armsom-image-caption">armsom-kvm_1</div>


### ArmSoM-KVM total solutions

![armsom-kvm_5](/img/link/armsom-kvm_2.png)

<div className="armsom-image-caption">armsom-kvm_5</div>


<span id="doc-section-4" className="armsom-section-anchor" />

### Cooperation

1. We work closely with IKASinfo to provide total solutions to our customers
2. If you want to do OEM&ODM ,please contact : sales@armsom.org


<span id="doc-section-5" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Resources

### SDK Source Code {#sdk-source-code}

<SdkSourceCards model="kvm" />

## System Image

ArmSoM team uses Debian bullseye as the official operating system.[How to Flash Image](/getting-start/flash-img)📤

### Official Image

#### Download

The following systems have been tested and verified by ArmSoM official:

Network disk address: [Google Drive root folder](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)

**Debian Bullseye**

Firmware location: 3. Linux image/debian/ArmSoM-P2pro  


<span id="product-manual" className="armsom-section-anchor" />

## User Manual {#user-manual}

Check the [hardware interfaces](#interface-topology) before connecting the board.

[Startup](./getting-start/startup#doc-section-1) · [Login](./getting-start/startup#doc-section-3)

### Accessories {#accessories}

<ProductAccessories model="kvm" />

<span id="doc-section-6" className="armsom-section-anchor" />

## Purchase Samples

<PurchaseLinks product="kvm" />

For OEM/ODM inquiries, contact [sales@armsom.org](mailto:sales@armsom.org).
