---
title: "ArmSoM Forge1 RK3506J – Linux images and board manual"
description: "Choose a Forge1 Buildroot image for SD or NAND, find the RK3506J device tree in mainline Linux and check the running kernel and network interfaces."
keywords: [ArmSoM, Forge1, RK3506J, Linux, Buildroot, Device Tree]
sidebar_label: "Forge1"
sidebar_position: 10
slug: /armsom-forge1
image: /img/forge/armsom-forge1.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import SdkSourceCards from '@site/src/components/SdkSourceCards';
import FlashOptions from '@site/src/components/FlashOptions';

<ProductIntro model="forge1" title="ArmSoM Forge1 hardware and Linux guide" />

[Board overview and connector layout](https://www.armsom.org/armsom-forge1) · [Mainline Linux and the ArmSoM SDK](#linux-support) · [Download images](#flash-images)

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Overview  
Forge1​​ is an industrial-grade product powered by the ​​RK3506J triple-core Cortex-A7 application processor​​. Operating within a temperature range of ​​-40℃ to 85℃​​, it is specifically designed for industrial gateways, HMIs (Human-Machine Interfaces), PLCs (Programmable Logic Controllers), handheld POS (Point-of-Sale) devices, and home appliance display/control applications.

The embedded ​​2D hardware engine​​ and ​​display output engine​​ minimize CPU overhead to meet demanding graphics rendering requirements.

With a comprehensive set of peripheral interfaces—including ​​RS485​​, ​​USB2​​, ​​RMII​​ (Reduced Media Independent Interface), ​​CAN​​ (Controller Area Network), ​​DSMC​​ (Digital Signal Microcontroller), ​​Flexbus​​, and more—it accommodates diverse application development needs while reducing hardware complexity and development costs.

![ArmSoM-Forge1](/img/forge/forge1-banner-en.jpg)

<div className="armsom-image-caption">ArmSoM-Forge1</div>

## Forge1 User Manual {#forge1-user-manual}

<a href="#product-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>Forge1 User Manual</h2>
            <p>How to get started with your Forge1</p>
        </div>
    </div>
</a>

<span id="doc-section-2" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Hardware Information  

### Hardware Interfaces  
![armsom-forge1-front-back](/img/forge/armsom-forge1-layout.jpg)  

<div className="armsom-image-caption">armsom-forge1-front-back</div>


### Hardware Specifications  

<table>  
    <thead>  
        <tr>  
            <th>Category</th>  
            <th>Specifications</th>  
        </tr>  
    </thead>  
    <tbody align="left">  
        <tr>  
            <th>SoC</th>
            <th><li>Rockchip RK3506J</li></th>
        </tr>  
        <tr>  
            <th>CPU</th>  
            <th><li>RK3506 Triple-core Cortex-A7 Processor</li></th>  
        </tr>  
        <tr>  
            <th>GPU</th>  
            <th><li>2D Graphic Engine</li><li>Embedded high-performance 2D acceleration hardware</li></th>  
        </tr>  
        <tr>  
            <th>Memory</th>  
            <th><li>512MB DDR3L</li></th>  
        </tr>  
        <tr>  
            <th>Storage</th>  
            <th><li>512MB NAND</li><li>Supports microSD card expansion</li></th>
        </tr>  
        <tr>  
            <th>Networking</th>  
            <th><li>2 × 100M Ethernet</li></th>  
        </tr>  
        <tr>  
            <th>Video Output</th>  
            <th><li>1 x MIPI DSI (2Lane 1.5Gbps)</li></th>  
        </tr>  
        <tr>  
            <th>Audio</th>  
            <th><li>1 × Speaker</li><li>1 × MIC</li></th>  
        </tr>  
        <tr>  
            <th>USB Interfaces</th>  
            <th><li>1 × Type C (power & Programming only)</li>  
            <li>1 × USB2.0 HOST</li></th>  
        </tr>  
        <tr>  
            <th>40-PIN</th>  
            <th><li>Partially compatible with Raspberry Pi 40-pin for peripheral connectivity</li><li>Supports UART/SPI/I2C/I2S/PWM/5V Power/3.3V Power</li></th>  
        </tr>  
        <tr>  
            <th>Power Supply</th>  
            <th><li>DC IN 12V/1A</li><li>Typec 5V/2A</li></th>  
        </tr>  
        <tr>  
            <th>Buttons</th>  
            <th><li>1x Maskrom Key (enters maskrom flashing mode)</li></th>  
        </tr>  
        <tr>  
            <th>OS</th>  
            <th><li>Officially supported by Rockchip: Buildroot</li><li>Other images: Ubuntu, Debian, Armbian</li></th>
        </tr>  
        <tr>  
            <th>Dimensions</th>  
            <th><li>92 mm x 62mm</li></th>  
        </tr>  
        <tr>  
            <th>Operating Temperature</th>  
            <th><li>-40℃ ~ 85℃</li></th>  
        </tr>  
    </tbody>  
</table>  

### RK3506J Block Diagram  
<details>  
    <summary>  
      RK3506J Block Diagram  
    </summary>  
        <img  
  src="/img/forge/rk3506j.png"  
  alt="rk3506j block diagram"  
  className="session-details-live-video"/>  
</details>  

### Pin Definitions  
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

| Pin  | Assignment   | Description                          | Pin  | Assignment   | Description                          |
    :--------: | :---------: | :--------: |  :--------: |  :--------: |  :--------: | 
| 1    | RS485_A      | RS485 Differential Signal (Positive) | 2    | RS485_B      | RS485 Differential Signal (Negative) |
| 3    | CAN_L        | CAN Bus Differential Low             | 4    | CAN_H        | CAN Bus Differential High            |
| 5    | GND          | System Ground                        | 6    | GND          | System Ground (Redundant Design)     |
| 7    | MICIN_P      | Microphone Input Positive (Differential) | 8    | MICIN_N      | Microphone Input Negative (Differential) |
| 9    | MICIN_P      | Microphone Input Positive (Alternate Channel) | 10   | MICIN_N      | Microphone Input Negative (Alternate Channel) |
| 11   | GND          | Audio Signal Ground                  | 12   | VBAT_RTC     | RTC Battery Power Input              |
| 13   | SPK_P        | Speaker Output Positive (Differential Drive) | 14   | SPK_N        | Speaker Output Negative (Differential Drive) |

</details>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Development Resources  

### SDK Source Code {#sdk-source-code}

<SdkSourceCards model="forge1" />

### Mainline Linux and the ArmSoM SDK {#linux-support}

**First boot** — Use the Forge1 Buildroot image for your boot medium (SD card or NAND). These images use Linux 6.1. Keep the matching kernel and device tree together.

**Upstream development** — The Linux tree contains [`rk3506j-armsom-forge1.dts`](https://github.com/torvalds/linux/blob/master/arch/arm/boot/dts/rockchip/rk3506j-armsom-forge1.dts). It describes both Ethernet controllers, SPI NAND, the SD card interface and UART0. Test USB, CAN, RS485 and the display on your chosen kernel and board revision.

**Check the running system** — From a shell on the board, read the kernel release, the model reported by the loaded device tree and the available network interfaces. The model alone cannot identify the source tree. Check the link on each port separately.

```sh
uname -r
cat /proc/device-tree/model && echo
ls /sys/class/net
```

<span id="flash-images" className="armsom-section-anchor" />

### Official Image

ArmSoM organizes its official images by board. On Google Drive, open `ArmSoM-Forge1/software` to find the Forge1 images. [Image flashing guide](/getting-start/flash-img)

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" className="btn">
  <span>Google Drive link</span>
</a>

| Logo | System image | Download |
| :---: | :---: | :---: |
| ![Buildroot](/img/forge/buildroot-logo.png) | **Buildroot for Forge1**<br/>Linux 6.1 images for SD cards or NAND flash. The SDK supports LVGL, RT-Thread 4.1, bare-metal applications and heterogeneous multiprocessing (AMP), and includes real-time patches for PREEMPT_RT and Xenomai. | [Google Drive root folder](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu for Forge1**<br/>Select the Ubuntu image for your release from the Forge1 product folder on Google Drive. | [Google Drive root folder](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Debian](/img/sige/debian12-1.png) | **Debian for Forge1**<br/>Check the filenames in the Forge1 product folder for available Debian releases and desktop variants. | [Google Drive root folder](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Third Party System

| Logo | Description | Download |
| :---: | :---: | :---: |
| ![Armbian](/img/armbian-logo.png) | **Armbian for Forge1**<br/>Armbian is a framework for building Linux images for single-board computers. It combines a board-specific kernel with a choice of user space to produce a bootable system. Prebuilt images based on Debian or Ubuntu are available for Forge1. | [Armbian Forge1 downloads](https://armbian.com/boards/armsom-forge1) |

### Hardware Resources 

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Google Drive link</span>
</a>
<br/>

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>Forge1 SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Forge1 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>Forge1 SMD</h2>
        </div>
    </div>
</a>
</div>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## User Manual  

<span id="flash-tools" className="armsom-section-anchor" />

### Tools Preparation

Start with the ArmSoM-Forge1 board. Choose one power source, then prepare the items for your boot medium.

| Use | What to prepare |
| --- | --- |
| Power (choose one) | A 12 V DC adapter (5.5 mm plug outer diameter, 2.0 mm center pin on jack J1) or a 5 V / 2 A USB-C supply. |
| Boot from microSD | A microSD (TF) card with a system image, at least 8 GB and Class 10 or faster. To write the card yourself, use a computer and a card reader. |
| Boot from onboard storage | Use the storage fitted to the board. To flash an image, connect a computer to the Forge1 USB-C programming port with a USB-C data cable. |

**Optional accessories**

| Use | What to prepare |
| --- | --- |
| Serial debugging | A USB-to-TTL serial cable for boot logs and console access. |
| Wired network | An Ethernet cable to connect the Forge1 to a router or switch. |

#### Accessories
We designed the official accessory ​​ArmSoM-Sige​​ to help you achieve optimal performance from your computer.

<div class="cards">
  <a href="./armsom-display-7-hd" class="card-link">
    <div class="card">
      <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-7hd.png')} alt="Card Image"/>
      </div>
      <div class="card-content">
        <h2>Display-7-HD</h2>
        <p>A 7-inch touchscreen display designed for interactive projects such as entertainment systems and information dashboards.</p>
      </div>
    </div>
  </a>
</div>

<span id="doc-section-5" className="armsom-section-anchor" />

### Flashing Options {#image-flashing}

<FlashOptions model="forge1" />

<span id="doc-section-6" className="armsom-section-anchor" />

## Interface and Performance Tests {#interface-usage}

If this is your first time using the ArmSoM-Forge1 product, please familiarize yourself with its hardware interfaces to better understand subsequent content.  

| Hardware Interface | [Forge1](./armsom-forge1#hardware-interfaces) |  
|--------------------|-----------------------------------------------|  

### Debug Serial   
Connect the USB-to-TTL serial cable as shown below:  

![armsom-sige7-debug](/img/sige/armsom-sige7-debug.png)  

<div className="armsom-image-caption">armsom-sige7-debug</div>


| Forge1 Pin       | Connection | Serial Module |  
|------------------|------------|---------------|  
| **GND** (Pin 6)  | →          | GND           |  
| **TX** (Pin 8)   | →          | RX            |  
| **RX** (Pin 10)  | →          | TX            |  

### Ethernet  
1. Connect one end of an Ethernet cable to the Forge1's Ethernet port and the other end to a router. Ensure the network is available.  
2. The system will automatically assign an IP address to the Ethernet interface via DHCP on startup.  
3. To view the IP address in Forge1’s Linux system:  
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

4. Use the `ping` command to verify network connectivity (press `Ctrl+C` to exit):  
```bash  
armsom@armsom:~$ ping www.baidu.com
PING www.baidu.com (183.2.172.17): 56 data bytes  
64 bytes from 183.2.172.17: seq=0 ttl=52 time=10.838 ms  
...  
^C  
--- www.baidu.com ping statistics ---  
6 packets transmitted, 6 received, 0% packet loss  
```  

### USB Interface  
| Model   | Forge1 |  
|---------|--------|  
| **USB** | 1× Type-C (PD & Programming), 1× USB 2.0 HOST |  

**Testing USB Storage Devices**  
1. Insert a USB flash drive or external HDD into the Forge1’s USB port.  
2. Verify detection with:  
```bash  
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name  
   8        0  122880000 sda  
```  
3. Mount the USB drive:  
```bash  
armsom@armsom:~$ sudo mount /dev/sda1 /test/
```  
4. Check usage and mount point:  
```bash  
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /test  
```  

### Audio  
**List Audio Devices**  
```bash  
armsom@armsom:~$ aplay -l
**** List of PLAYBACK Hardware Devices ****  
card 0: rockchiprk730 [rockchip-rk730], device 0: dailink-multicodecs HiFi-0  
```  

**Recording**  
```bash  
arecord -D hw:0,0 -f S16_LE -t wav -c2 -r 16000 -d 3 t.wav  
```  

**Playback**  
```bash  
aplay t.wav  
```  

### RTC  
• Forge1 includes an **LK8563S RTC IC**.  
• Insert a 2-pin RTC battery to power the RTC.  

**Verify RTC Device**  
```bash  
armsom@armsom:~$ sudo dmesg | grep rtc
[    6.407133] rtc-hym8563 6-0051: registered as rtc0  
```  

**Sync System Time to RTC**  
```bash  
armsom@armsom:~$ sudo hwclock -r                # Read RTC time
armsom@armsom:~$ sudo hwclock -w                # Write system time to RTC
armsom@armsom:~$ sudo poweroff
```  

**Post-Reconnection Check**  
After reconnecting the RTC battery:  
```bash  
armsom@armsom:~$ sudo hwclock -r
2023-11-03 10:35:40.461910+00:00  
armsom@armsom:~$ date
Fri Nov 3 10:36:01 UTC 2023  
```  

### MIPI DSI  
**Maximum Resolution**: 1280x1280@60fps.  

![armsom-forge1-display](/img/forge/armsom-forge1-display.jpg)

<div className="armsom-image-caption">armsom-forge1-display</div>


### CAN FD  
**List Network Interfaces**  
```bash  
armsom@armsom:~$ ifconfig -a
can0: <NOARP,MTU=16> ...  
```  

**CAN Configuration**  
```bash  
ip link set can0 down  
ip link set can0 type can bitrate 1000000 dbitrate 3000000 fd on  
ip -details link show can0  
ip link set can0 up  
```  

**CAN FD Testing**  
• **Send Standard Frame**:  
  ```bash  
  cansend can0 123##1DEADBEEF  
  ```  
• **Send Extended Frame**:  
  ```bash  
  cansend can0 00000123##1DEADBEEF  
  ```  
• **Monitor CAN Messages**:  
  ```bash  
  candump can0 &  
  ```  

## Product Certificate

### CE / FCC / RoHS

## Availability
The **Forge1** will remain in production until at least **May 2035**.

## Purchase Samples
ArmSoM Official Website: [https://www.armsom.org/product-page/forge1](https://www.armsom.org/product-page/forge1)

ArmSoM Official AliExpress Store: [https://aliexpress.com/item/3256807356692995.html](https://aliexpress.com/item/3256807356692995.html) 

ArmSoM Official Taobao Store: [https://item.taobao.com/item.htm?id=895906881225](https://item.taobao.com/item.htm?id=895906881225)

For OEM & ODM, please contact: sales@armsom.org

## What do others say about the Forge1?

- [CNX](https://www.cnx-software.com/2025/03/26/armsom-forge1-industrial-rockchip-rk3506j-sbc/): $23 ArmSoM Forge1 industrial SBC is powered by Rockchip RK3506J SoC
- [itsfoss](https://news.itsfoss.com/armsom-forge1/): ArmSoM's Forge1 Looks Like A Versatile Solution for Embedded and Multimedia Applications
- [electronics-lab](https://www.electronics-lab.com/armsom-forge1-sbc-features-rockchip-rk3506j-soc-with-cortex-a7-m0-cores-for-industrial-and-audio-applications/)：ArmSoM Forge1 SBC Features Rockchip RK3506J SoC with Cortex-A7/M0 Cores for Industrial and Audio Applications
- [notebookcheck](https://www.notebookcheck.com/Forge1-Neue-IoT-Alternative-zum-Raspberry-Pi-startet-guenstig.986743.0.html)：Forge1: Neue IoT-Alternative zum Raspberry Pi startet günstig
- [taoofmac](https://taoofmac.com/space/reviews/2025/07/26/2145)：The ArmSoM Forge1
- [Platima Tinkers](https://www.youtube.com/watch?v=dwth8_nQvG4): ArmSoM Forge1 and Sige7 - The best ARM SBC I have ever tested!

## Notes

:::caution [Electrostatic Protection]
1. Before handling the device, please ensure you wear an anti-static wrist strap or take electrostatic discharge measures to prevent damage to the development board.
2. Assembly should be performed in an electrostatic-safe environment, avoiding operations in dry and low-humidity conditions.
3. When not in use, store the device in an anti-static bag and keep it in a suitably temperature-controlled, low-humidity environment to prevent static electricity buildup.
4. When handling the device, avoid friction or collisions to prevent the generation of static electricity that could cause damage.
5. When holding the device, try to avoid direct contact with the chips on the mainboard to prevent static damage.
6. Do not plug or unplug wires or other devices while the device is operating to avoid damage from electrical surges.
7. When connecting or disconnecting the GPIO/MIPI expansion interfaces, make sure to turn off the power and disconnect the power cable to prevent damage from electrical current.

:::
