---
title: "ArmSoM P2 Pro | RK3308 Dokumentation des Audio- und IoT-Entwicklungsboards"
description: "Der ArmSoM-P2pro wird vom Rockchip RK3308B-S angetrieben, der mit einem 64-Bit-Quad-Core-ARM-Cortex-A35-Prozessor, USB, Ethernet, Bluetooth, drahtloser Konnektivität und einer Spracherkennungs-Engine ausgestattet ist. Mit umfangreichen Audioschnittstellen (wie z MIC/PDM/SPDIF/I2S),RK3308 ist das ideale Produkt für IoT- und Sprachanwendungen." 
keywords: [armsom, armsom-p2pro, rockchip, open source router，open source hardware]
sidebar_label: "P2pro"
sidebar_position: 12
slug: /armsom-p2pro
image: /img/link/p2pro.jpg
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
---

# Produkteinführung {#product-introduction}

Lernen wir den P2pro in 5 Minuten kennen.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">Übersicht</a><a href="#doc-section-2">Hardware</a><a href="#doc-section-3">Ressourcen</a><a href="#doc-section-4">Benutzerhandbuch</a><a href="#doc-section-5">Kaufen Sie Muster</a><a href="#doc-section-6">Was sagen andere über den P2 pro?</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## Übersicht {#overview}

Der ArmSoM-P2pro wird vom Rockchip RK3308B-S angetrieben, der mit einem 64-Bit-Quad-Core-ARM-Cortex-A35-Prozessor, USB, Ethernet, Bluetooth, drahtloser Konnektivität und einer Spracherkennungs-Engine ausgestattet ist. Mit umfangreichen Audioschnittstellen (wie z MIC/PDM/SPDIF/I2S),RK3308 ist das ideale Produkt für IoT- und Sprachanwendungen. Der ArmSoM-p2pro nutzt 512MB DDR3-RAM und eMMC (optional) oder eine SD-Karte als Speicher für das Betriebssystem.

![ArmSoM-P2pro](/img/link/p2pro.jpg)

<div className="armsom-image-caption">ArmSoM-P2pro</div>


### Schlüsselparameter {#key-parameters}

- **SoC**: Rockchip RK3308
- **CPU**: Quad-Core ARM Cortex-A35@ 1.2GHz, 28nm
- **RAM**: 512MB DDR3
- **Blitz**: 8GB eMMC, optional
- **WLAN und Bluetooth**: 802.11 a/b/g/n/ac & BT5.0 (AP6256)
- **Betriebsspannung**: Weitbereichs-Eingangsspannung, 5V (Spannungstoleranz ±5%)  
- **Betriebstemperatur**: 0°C ~ 70°C
- **Betriebssystem**: 
  - **Offiziell unterstützt von Rockchip**: Debian11, Buildroot
  - **Unterstützung durch Dritte**: istoreos (openwrt)
- **Gewicht**: 42g
- **Größe**: 52.5mm × 65mm 

<span id="doc-section-2" className="armsom-section-anchor" />

## Hardware {#hardware}

### Hardware-Schnittstelle {#hardware-interface}

![armsom-p2pro-layout](/img/link/armsom-p2pro-layout.png)  

<div className="armsom-image-caption">armsom-p2pro-layout</div>


:::tip

Das PoE-Modul und das eMMC-Modul von P2pro sind optionales Zubehör.

:::

### rk3308b-s Blockdiagramm {#rk3308b-s-block-diagram}

<details>
    <summary>
      rk3308b-s Blockdiagramm
    </summary>
    <img
  src="/img/sige/rk3308b-s.png"
  alt="rk3308b-s block diagram"
  className="session-details-live-video"/>
</details>

### Hardware-Spezifikation   {#hardware-spec}

<details>
    <summary>
      P2pro-Hardware-Spezifikation
    </summary>

|         Modell         |                        ArmSoM-p2 pro                         |
| :-------------------: | :----------------------------------------------------------: |
|          SoC          |                      RockChip RK3308B-S                      |
|          CPU          |               Quad-Core-ARM Cortex-A35@1.3GHz                |
|          RAM          |                      256MB/512MB, DDR3                       |
|         Blitz         |      8GB, eMMC optional. Unterstützt die Erweiterung der MicroSD-Karte      |
|      Vernetzung       | 1x 100Mbit/s Ethernet (PoE optional),802.11 a/b/g/n/ac & BT5.0 (AP6256) |
|          USB          |                   1x USB 2.0,1x USB Typ-C                   |
|      Audioeingang      |        8x MIC (40PIN-Header),1x PDM/I2S (40PIN-Header)         |
|     Audioausgabe      | 2x Line-Ausgang (40PIN-Header),1x SPDIF-Ausgang (40PIN-Header),1x Audio-Buchse |
|   Andere Schnittstellen    | 1x SPI/UART(12PIN-Header),1x I2S(40PIN Header;8channel,SDI=4CH,SDO=4CH),1x I2C(12PIN Header),1x UART(12PIN Header),2x PWM(12PIN-Header),1x ADC(40PIN-Header) |
|        Knöpfe        |              1x Reset-Taste,1x Wiederherstellungstaste              |
|          LED          |                         1x LED (RGB)                          |
|     Stromversorgung      |                      USB Typ-C (5V/2A)                       |
|          OS           |                 Debian11, Buildroot,istoreos                 |
|      Abmessungen       |                        65mm x 52.5mm                         |
|        Gewicht         |                             30g                              |
| Betriebstemperatur |                          0°C ~ 70°C                          |

</details>


### Hardware-Pin-Definition    {#hardware-pin-definition}

<details>
    <summary>
        40-PIN GPIO
    </summary>
   
<div className='gpio_style'>

| GPIO Nummer |               Funktion               |               Pin               |               Pin               |            Funktion             | GPIO Nummer |
| :---------: | :----------------------------------: | :-----------------------------: | :-----------------------------: | :-----------------------------: | :---------: |
|             |                +3.3V                 |  <div className='red'>1</div>   |  <div className='red'>2</div>   |              +5.0V              |             |
|             |             ADC_KEY_IN1              | <div className='green'>3</div>  |  <div className='red'>4</div>   |              +5.0V              |             |
|     69      |       GPIO2_A5 / I2S0_SCLK_TX        | <div className='green'>5</div>  | <div className='black'>6</div>  |       SPDIF_TX / GPIO0_C1       |     17      |
|     70      |  I2S0_SCLK_RX / GPIO2_A6 / PDM_CLK   | <div className='green'>7</div>  | <div className='green'>8</div>  |     I2S0_LRCK_TX / GPIO2_A7     |     71      |
|     68      | I2S0_8CH_MCLK / GPIO2_A4 / I2S0_MCLK | <div className='black'>9</div>  | <div className='green'>10</div> |     I2S0_LRCK_RX / GPIO2_B0     |     72      |
|     73      |         GPIO2_B1 / I2S0_SDO0         | <div className='green'>11</div> | <div className='green'>12</div> | PDM_SDI0 / GPIO2_B5 / I2S0_SDI0 |     77      |
|     74      |         GPIO2_B2 / I2S0_SDO1         | <div className='green'>13</div> | <div className='black'>14</div> | PDM_SDI1 / GPIO2_B6 /I2S0_SDI1  |     78      |
|     75      |         GPIO2_B3 / I2S0_SDO2         | <div className='green'>15</div> | <div className='green'>16</div> | PDM_SDI2 / GPIO2_B7 / I2S0_SDI2 |     79      |
|     76      |         GPIO2_B4 / I2S0_SDO3         | <div className='green'>17</div> | <div className='green'>18</div> | GPIO2_C0 / PDM_SDI3 / I2S0_SDI3 |     80      |
|             |                 GND                  | <div className='green'>19</div> | <div className='black'>20</div> |               GND               |             |
|             |              LINEOUT_L               | <div className='green'>21</div> | <div className='green'>22</div> |            LINEOUT_R            |             |
|             |               MICBIAS1               | <div className='green'>23</div> | <div className='green'>24</div> |            MICBIAS2             |             |
|             |                MICP1                 | <div className='green'>25</div> | <div className='green'>26</div> |              MICN1              |             |
|             |                MICP2                 | <div className='green'>27</div> | <div className='green'>28</div> |              MICN2              |             |
|             |                MICP3                 | <div className='green'>29</div> | <div className='green'>30</div> |              MICN3              |             |
|             |                MICP4                 | <div className='green'>31</div> | <div className='green'>32</div> |              MICN4              |             |
|             |                MICP5                 | <div className='green'>33</div> | <div className='green'>34</div> |              MICN5              |             |
|             |                MICP6                 | <div className='green'>35</div> | <div className='green'>36</div> |              MICN6              |             |
|             |                MICP7                 | <div className='green'>37</div> | <div className='green'>38</div> |              MICN7              |             |
|             |                MICP8                 | <div className='green'>39</div> | <div className='green'>40</div> |              MICN8              |             |

</div>  
</details>
 
<details>
    <summary>
        12-PIN GPIO
    </summary>
   
<div className='gpio_style'>

| GPIO Nummer |                           Funktion                           |               Pin               |               Pin               |          Funktion          | GPIO Nummer |
| :---------: | :----------------------------------------------------------: | :-----------------------------: | :-----------------------------: | :------------------------: | :---------: |
|     65      |                UART0_TX / GPIO2_A1 / SPI0_TX                 | <div className='green'>1</div>  | <div className='green'>2</div>  |    I2C1_SDA / GPIO0_B3     |     11      |
|     64      |                UART0_RX / GPIO2_A0 / SPI0_RX                 | <div className='green'>3</div>  | <div className='green'>4</div>  |    I2C1_SCL / GPIO0_B4     |     12      |
| 57 |           SPI2_CS / I2C0_SCL / GPIO1_D1 / UART1_TX           | <div className='green'>5</div>  |  <div className='red'>6</div>   |        VCC_IO +3.3V        | |
| 56 |          SPI2_CLK / I2C0_SDA / GPIO1_D0 / UART1_RX           | <div className='green'>7</div>  | <div className='black'>8</div>  |            GND             |             |
|     55      | JTAG_TMS / <div className='orange-txt'>UART2_TX_M0</div> / GPIO1_C7 / SPI2_TX | <div className='green'>9</div>  | <div className='green'>10</div> | PWM2 / GPIO0_B7 / I2C3_SDA |     15      |
|     54      | JTAG_TCK / <div className='orange-txt'>UART2_RX_M0</div> / GPIO1_C6 / SPI2_RX | <div className='green'>11</div> | <div className='green'>12</div> |  PWM3 / GPIO0_C0 / IR_RX   |     16      |
</div>   
  
</details>

<span id="doc-section-3" className="armsom-section-anchor" />

## Ressourcen {#resources}

### Quellcode {#source-code}

<div class="cards">
<a href="https://github.com/ArmSoM/armsom-p2pro-bsp" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Quellcode</h2>
            <p>Armbian Linux Build-Framework</p>
        </div>
    </div>
</a>
</div>

### Offizielles Bild {#official-image}

Das ArmSoM-Team verwendet Debian Bullseye als offizielles Betriebssystem.[So flashen Sie ein Bild](https://docs.armsom.org/getting-start/flash-img)📤

#### Herunterladen {#download}

Die folgenden Systeme wurden von ArmSoM-Beamten getestet und verifiziert:

Adresse der Netzwerkfestplatte: 
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Google Drive-Link</span>
</a>

| Logo  | Beschreibung  | Herunterladen|
|:--------: | :---------: | :--------:  | 
| ![Debian 11](/img/sige/debian11-1.png) | **Debian 11 für P2pro:** <br/>Debian 11 (Bullseye) System-Images. Öffnen Sie den entsprechenden Produktordner im freigegebenen Laufwerk. Verfügbare Versionen und Desktop-Varianten werden dort aufgelistet. | [Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Drittsystem   {#third-party-system}

| Logo  | Beschreibung  | Herunterladen|
|:--------: | :---------: | :--------:  | 
|Openwrt | **Openwrt für P2pro:** <br/>Openwrt ist ein hochmodulares und automatisiertes eingebettetes Linux-System mit leistungsstarken Netzwerkkomponenten und Skalierbarkeit. |[Stammordner von Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |

### Hardware-Ressourcen {#hardware-resources}

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>p2pro SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>p2pro 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>p2pro SMD</h2>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📑</i>
        </div>
        <div class="content">
            <h2>Datenblatt</h2>
        </div>
    </div>
</a>
</div>
<br/>

:::tip
 Versionsänderungsverlauf
v1.0 ist eine interne Version (wird derzeit nicht offengelegt)  
:::

<span id="doc-section-4" className="armsom-section-anchor" />

## Benutzerhandbuch {#user-manual}

Das P2pro-Benutzerhandbuch hilft Benutzern, die grundlegende Verwendung und die erforderlichen Vorbereitungsarbeiten für P2pro zu verstehen. 

Das Modell und die Hardwareversion finden Sie auf der Platine aufgedruckt, wenn Sie P2pro erworben haben.

Dieser Artikel gibt Ihnen einen möglichst detaillierten Überblick über die Produktinformationen.

### Erste Schritte {#getting-started}

Bevor Sie ArmSoM-P2pro verwenden, bereiten Sie bitte die folgenden Dinge vor

#### Werkzeugvorbereitung {#tool-preparation}

* P2pro-Hauptplatine
* Stromversorgung: USB Typ-C
  * Unterstützt 5V/2A
* Systeminstallation (wählen Sie eine aus) 
  * MicroSD-Karte/TF-Karte booten
    * MicroSD-Karte/TF-Karte, Klasse 10 oder höher, mindestens 8GB SDHC und Kartenleser
    * Im Folgenden finden Sie Hochgeschwindigkeits-TF-Karten, die vom ArmSoM-Team getestet und verifiziert wurden
      * SanDisk 32GB TF (MicroSD) (Entwickler empfohlen)
      * SanDisk 32GB TF (MicroSD) Fahrrekorder und dedizierte Speicherkarte für Sicherheitsüberwachung (Langzeitbetrieb empfohlen)
      * Sandisk TF 8G Class10 microSD
      * Sandisk TF 128G Class10 microSD XC TF 128G 48MB/S:
  * Onboard-eMMC-Boot  
    * USB Typ-C-Datenkabel, P2pro-Typc-Anschluss mit Computer verbunden, Bild schreiben.

#### Optionale Optionen {#optional-options}

* Ethernet-Kabel
  * P2pro unterstützt Ethernet-Zugriff bis zu 100M.
  * Das Netzwerkkabel dient zur Verbindung von P2pro mit dem lokalen Netzwerk und dem Internet.
* Drahtloses WLAN
  * P2pro unterstützt drahtlosen Internetzugang und unterstützt 802.11 a/b/g/n/ac und BT5.0 (AP6256)
* Audiokabel
  * Sie können Audio über Lautsprecher oder Kopfhörer über eine Standard-3.5 mm-Buchse wiedergeben.
* USB-A bis USB-C Datenkabel

### Bild blinkt  {#image-flashing}

<div class="cards">
    <a href="./getting-start/flash-img" class="card-link">
        <div class="card">
            <div class="icon">
                <i>🎇</i>
            </div>
            <div class="content">
                <h2>Flash-System-Image</h2>
            </div>
        </div>
    </a>
</div>


### Schnittstellen-Setup  {#interface-setup}

Wenn Sie den ArmSoM-P2pro zum ersten Mal verwenden, machen Sie sich bitte mit dem vertraut [Peripherieschnittstellen](#Hardware-Schnittstelle), um das Folgende besser zu verstehen.

#### 100M Ethernet   {#100m-ethernet}

Wenn Sie einen kabelgebundenen Ethernet-Zugang verwenden, stecken Sie bitte das Netzwerkkabel in den RJ45-Port des ArmSoM-P2pro. Die Netzwerkport-Leuchte blinkt und zeigt damit an, dass die Hardware ordnungsgemäß angeschlossen ist.  

Konfigurieren Sie Ethernet manuell

- Wechseln Sie zum Root-Benutzer  

```bash 
sudo su
```

- Überprüfen Sie mit dem Befehl ifconfig, ob Ethernet ordnungsgemäß funktioniert. Daraufhin werden die Netzwerkkarte eth0 und die Ethernet-IP-Adresse angezeigt. Verwenden Sie außerdem das Ping-Tool, um festzustellen, ob eine Netzwerkverbindung besteht.

```bash
ifconfig
ping www.baidu.com  
```

- Wenn kein Ping möglich ist, versuchen Sie es bitte

```bash 
$ sudo dhclient eth0
```

#### Debuggen Sie die serielle Schnittstelle    {#debug-serial-port}

Die Position des seriellen Debug-Ports ist Pin 9 und 11 des 12-Pin-Headers

| P2pro           | Verbindung | Serielles Modul |
| --------------- | ---------- | ------------- |
| **GND** (Pin 8) | --->      | GND           |
| **TX** (Pin 9)  | --->      | RX            |
| **RX** (Pin 11) | --->      | TX            |

![armsom-p2pro-debug](/img/link/armsom-p2pro-debug.png)  

<div className="armsom-image-caption">armsom-p2pro-debug</div>


#### WIFI {#wifi}
```
# 1. Open the WIFI
root@linaro-alip:/# nmcli r wifi on
# 2. Scan WIFI
root@linaro-alip:/# nmcli dev wifi
# 3. Connect to WIFI network
root@linaro-alip:/# nmcli dev wifi connect "wifi_name" password "wifi_password"
```

| p2pro WLAN       | 2.4G  | 5G |
| --------------- | ----- | ------ |
| debian | Tx 25 Mbps Rx 46 Mbps | Tx 130 Mbps Rx 132 Mbps  |
| istoreos  | Tx 131 Mbps Rx 130 Mbps | Tx 194 Mbps Rx 193 Mbps|

#### BT {#bt}

```
# 1. Activate Bluetooth
root@linaro-alip:/# service bluetooth start
# 2. Enter bluetoothctl
root@linaro-alip:/# bluetoothctl
# 3. Enter the following command to connect
root@linaro-alip:/# power on
root@linaro-alip:/# agent on
root@linaro-alip:/# default-agent
root@linaro-alip:/# scan on
root@linaro-alip:/# pair yourDeviceMAC
```

#### Audio {#audio}

**Soundkarten im System anzeigen: ** 

```bash
root@linaro-alip:~# aplay -l
**** List of PLAYBACK Hardware Devices ****
card 0: rockchiprk3308a [rockchip,rk3308-acodec], device 0: dailink-multicodecs ff560000.acodec-0 [dailink-multicodecs ff560000.acodec-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
card 7: Loopback [Loopback], device 0: Loopback PCM [Loopback PCM]
  Subdevices: 8/8
  Subdevice #0: subdevice #0
  Subdevice #1: subdevice #1
  Subdevice #2: subdevice #2
  Subdevice #3: subdevice #3
  Subdevice #4: subdevice #4
  Subdevice #5: subdevice #5
  Subdevice #6: subdevice #6
  Subdevice #7: subdevice #7
card 7: Loopback [Loopback], device 1: Loopback PCM [Loopback PCM]
  Subdevices: 8/8
  Subdevice #0: subdevice #0
  Subdevice #1: subdevice #1
  Subdevice #2: subdevice #2
  Subdevice #3: subdevice #3
  Subdevice #4: subdevice #4
  Subdevice #5: subdevice #5
  Subdevice #6: subdevice #6
  Subdevice #7: subdevice #7

```

**Musik spielen**

```
root@linaro-alip:/# aplay -D plughw:0,0  ./usr/share/sounds/alsa/Rear_Right.wav
```

#### USB Schnittstelle   {#usb-interface}

ArmSoM-P2pro bietet einen USB 2.0 Port.

#### Mikrofonschnittstelle {#mic-interface}

![armsom-p2pro-8mic](/img/link/armsom-p2pro-8mic.jpg)

<div className="armsom-image-caption">armsom-p2pro-8mic</div>


**Alle integrierten Codec-Vorteile anzeigen**

```
amixer contents
```

Der Ton am Kopfhörerausgang ist zu leise

Überprüfen Sie die aktuelle Ausgangsverstärkung des linken und rechten Kanals des Codecs:
```
amixer cget name='DAC HPOUT Left Volume'
amixer cget name='DAC HPOUT Right Volume'
```

Passen Sie die Grundverstärkung nach Bedarf an:
```
amixer cset name='DAC HPOUT Left Volume' 18
amixer cset name='DAC HPOUT Right Volume' 18
```

Lautstärke anpassen (Prozentsatz):

```
amixer cset name='Master Playback Volume' 40
```

**Aufnahme**

Anpassung der Mikrofonverstärkung für den integrierten Codec

- Gruppe 0: mic1/mic2; Gruppe 1: mic3/mic4; Gruppe 2: mic5/mic6; Gruppe 3: mic7/mic8

- Das Präfix „ADC MIC“ gibt die Anpassung der linearen Verstärkung des Front-Stage-MIC-PGA an

- Das Präfix „ADC ALC“ gibt die Anpassung der linearen Verstärkung des Backstage-ALC an

```
amixer cset name='ADC MIC Group 0 Right Gain'  3
amixer cset name='ADC MIC Group 0 Left Gain'  3
amixer cset name='ADC ALC Group 0 Left Volume'  31
amixer cset name='ADC ALC Group 0 Right Volume'  31

amixer cset name='ADC MIC Group 1 Right Gain'  3
amixer cset name='ADC MIC Group 1 Left Gain'  3
amixer cset name='ADC ALC Group 1 Left Volume'  31
amixer cset name='ADC ALC Group 1 Right Volume'  31

amixer cset name='ADC MIC Group 2 Right Gain'  3
amixer cset name='ADC MIC Group 2 Left Gain'  3
amixer cset name='ADC ALC Group 2 Left Volume'  31
amixer cset name='ADC ALC Group 2 Right Volume'  31

amixer cset name='ADC MIC Group 3 Right Gain'  3
amixer cset name='ADC MIC Group 3 Left Gain'  3
amixer cset name='ADC ALC Group 3 Left Volume'  31
amixer cset name='ADC ALC Group 3 Right Volume'  31

export ALSA_LIB_ADD_GAIN=3

// When the sampling rate is greater than 16000hz, the recording command should add the parameters --period-size=1024 --buffer-size=4096
arecord -D hw:0,0 -c 8 -r 44100 -f S16_LE --period-size=1024 --buffer-size=4096 test.wav

```

<span id="doc-section-5" className="armsom-section-anchor" />

## Kaufen Sie Muster  {#purchase-samples}
ArmSoM Onlineshop: [https://www.armsom.org/product-page/p2pro](https://www.armsom.org/product-page/p2pro)
 
ArmSoM Aliexpress Online-Shop: [https://www.aliexpress.com/item/3256805779421715.html](https://www.aliexpress.com/item/3256805779421715.html) 

ArmSoM Taobao-Shop: [https://item.taobao.com/item.htm?id=735000017740](https://item.taobao.com/item.htm?id=735000017740)

OEM&ODM, bitte kontaktieren Sie: sales@armsom.org

<span id="doc-section-6" className="armsom-section-anchor" />

## Was sagen andere über den P2 pro? {#what-do-others-say-about-the-p2-pro}

- [Morrolinux](https://www.youtube.com/watch?v=VpLqDEx-7H8): Es sieht aus wie ein Raspberry Pi, aber mit einer NPU für KI.

## Notizen {#notes}

:::caution [Elektrostatischer Schutz]
1. Stellen Sie vor der Handhabung des Geräts sicher, dass Sie ein antistatisches Armband tragen oder Maßnahmen zur elektrostatischen Entladung ergreifen, um Schäden an der Entwicklungsplatine zu vermeiden.
2. Die Montage sollte in einer elektrostatisch sicheren Umgebung durchgeführt werden, wobei Arbeiten unter trockenen Bedingungen und mit geringer Luftfeuchtigkeit vermieden werden sollten.
3. Bewahren Sie das Gerät bei Nichtgebrauch in einer antistatischen Tasche auf und bewahren Sie es in einer angemessen temperierten Umgebung mit geringer Luftfeuchtigkeit auf, um den Aufbau statischer Elektrizität zu verhindern.
4. Vermeiden Sie beim Umgang mit dem Gerät Reibung oder Kollisionen, um die Entstehung statischer Elektrizität zu verhindern, die zu Schäden führen könnte.
5. Vermeiden Sie beim Halten des Geräts den direkten Kontakt mit den Chips auf dem Mainboard, um statische Schäden zu vermeiden.
6. Stecken Sie keine Kabel oder andere Geräte ein oder aus, während das Gerät in Betrieb ist, um Schäden durch elektrische Überspannungen zu vermeiden.
7. Achten Sie beim Anschließen oder Trennen der GPIO/MIPI-Erweiterungsschnittstellen darauf, den Strom auszuschalten und das Netzkabel abzuziehen, um Schäden durch elektrischen Strom zu vermeiden.

:::
