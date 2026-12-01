---
description: "Offizielle ArmSoM technische Dokumentation zur Kameranutzung. Hier finden Sie Produktspezifikationen, Konfigurationsschritte, Nutzungshinweise und Referenzen zur eingebetteten Entwicklung."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Camera Usage"]
image: /img/armsom-social-card.png
sidebar_label: "11. Kameranutzung"
slug: /interface-usage/camera
sidebar_position: 11
---

# 11. Kameranutzung {#11-camera-usage}

MIPI-CSI (Mobile Industry Processor Interface – Camera Serial Interface) ist ein Hochgeschwindigkeits-Schnittstellenstandard mit geringem Stromverbrauch, der zum Anschluss von Bildsensoren und Prozessoren verwendet wird und in mobilen Geräten, eingebetteten Systemen und anderen elektronischen Geräten weit verbreitet ist. MIPI-CSI bietet eine schnelle und effiziente Möglichkeit, hochauflösende Videos und Bilder vom Kameramodul an den Prozessor zu übertragen.

Die MIPI-CSI-Schnittstelle besteht aus folgenden Komponenten:

- Datenleitungen (D0, D1, D2 usw.): Diese Datenleitungen werden zur Übertragung von Bilddaten von der Kamera an den Prozessor verwendet.
- Taktleitung (CLK): Die Taktleitung stellt Synchronisationssignale zwischen der Kamera und dem Prozessor bereit.
- MIPI-CSI-Empfänger (CSI-Receiver): Der Empfänger befindet sich auf dem Prozessor und empfängt MIPI-Daten und Taktsignale.
- MIPI-CSI-Sender (CSI-Sender): Der Sender befindet sich auf der Kamera und sendet Bilddaten an den Prozessor.
- MIPI-CSI-Standards unterstützen je nach spezifischer Implementierung unterschiedliche Datenraten (z. B. MIPI-CSI2 oder MIPI-CSI3).

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">11.1 Beispiel für die Kameranutzung</a><a href="#doc-section-2">11.2 RK3588 Hardwarepfad-Blockdiagramm</a><a href="#doc-section-3">11.3 RK3588 Kamerapfad:</a><a href="#doc-section-4">11.4 Linkanalyse:</a><a href="#doc-section-5">11.5 Überprüfen Sie die Kamerainformationen</a><a href="#doc-section-6">11.6 Vorschau der Kamera</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 11.1 Beispiel für die Kameranutzung {#111-camera-usage-example}

### 11.1.1 Kamera-Pins {#1111-camera-pins}

ArmSoM-Produkte mit MIPI-CSI-Unterstützung sind mit dem kompatibel [ArmSoM Kameramodul1](./armsom-camera-module1).

Bei ArmSoM-Produkten wird der MIPI-CSI-Pin 1 mit Pin 1 des Kameramoduls verbunden.

![cm5-camera](/img/general-tutorial/interface-usage/cm5-camera.png)

<div className="armsom-image-caption">cm5-Kamera</div>


### 11.1.2 Aktivieren der Kamera-Kommunikationsschnittstelle {#1112-enabling-camera-communication-interface}

Im Betriebssystem Ubuntu/debian ist /boot/uEnv/uEnv. Die TXT-Datei wird zum Konfigurieren von Systemstartparametern und Gerätebaum-Plugins verwendet. Sie können diese Datei bearbeiten, um MIPI-CSI-Gerätebaum-Overlays zu aktivieren oder zu deaktivieren.

Um MIPI-CSI-bezogene Gerätebaum-Overlays zu überprüfen oder zu aktivieren, führen Sie die folgenden Schritte aus:

- **Gerätebaum-Overlay-Konfiguration anzeigen**

Datei öffnen: Öffnen Sie /boot/uEnv/uEnv. txt-Datei über das Terminal, zum Beispiel:

```bash
root@armsom:/home/armsom# sudo vi /boot/uEnv/uEnv.txt
```

Hier ist ein Beispiel für die Aktivierung von armom-sige5-camera-ov13850-cs0. Um armsom-sige5-camera-ov13850-cs0 zu öffnen, verwenden Sie Folgendes:

```
# CAM0
dtoverlay=/dtb/overlay/rk3576-armsom-sige5-camera-ov13850-cs0-overlay.dtbo
# CAM1
dtoverlay=/dtb/overlay/rk3576-armsom-sige5-camera-ov13850-cs1-overlay.dtbo
```

Entfernen Sie die `#` Speichern Sie vor dtoverlay und nach der Bearbeitung die Datei und verlassen Sie den Editor, um das System neu zu starten, damit die Konfiguration wirksam wird:

```bash
// Run sync first
armsom@armsom:/boot# sync
armsom@armsom:/boot# sudo reboot
```

:::tip
- **Q:** Besteht die Gefahr, dass die Datei nicht geändert wird oder das Overlay-System nicht startet, wenn ich das System direkt ausschalte?
- **A:** Beim Ausschalten oder erzwungenen Herunterfahren besteht die Möglichkeit, dass Dateien möglicherweise nicht vom Arbeitsspeicher (RAM) mit dem Speicher (z. B. Festplatte oder SSD) synchronisiert wurden. Das Betriebssystem speichert Daten normalerweise im Speicher und schreibt sie regelmäßig auf die Festplatte. Um dieses Problem zu vermeiden, wird empfohlen, Folgendes auszuführen `sync` Befehl vor dem Herunterfahren, um sicherzustellen, dass alle Daten auf die Festplatte geschrieben werden, bevor Sie das Gerät ausschalten oder herunterfahren.

:::

- **Überprüfen Sie, ob ArmSoM Kameramodul1 aktiviert ist**

Nach der Aktivierung des `armsom-camera-module1` Wenn Sie die Gerätebaumüberlagerung durchführen und die Platine neu starten, können Sie das Startprotokoll überprüfen, sobald das Kameramodul angeschlossen und eingeschaltet ist.

```
armsom@armsom:~$ dmesg | grep ov13850
[    3.481341] platform csi2-dphy3: Fixed dependency cycle(s) with /i2c@2ac70000/ov13850_1@10
[    3.482159] platform csi2-dphy0: Fixed dependency cycle(s) with /i2c@2ac80000/ov13850@10
[    3.574146] ov13850 5-0010: driver version: 00.01.05
[    3.574179] ov13850 5-0010: Failed to get power-gpios, maybe no use
[    3.574217] ov13850 5-0010: Looking up avdd-supply from device tree
[    3.574225] ov13850 5-0010: Looking up avdd-supply property in node /i2c@2ac80000/ov13850@10 failed
[    3.574256] ov13850 5-0010: supply avdd not found, using dummy regulator
[    3.574332] ov13850 5-0010: Looking up dovdd-supply from device tree
[    3.574340] ov13850 5-0010: Looking up dovdd-supply property in node /i2c@2ac80000/ov13850@10 failed
[    3.574358] ov13850 5-0010: supply dovdd not found, using dummy regulator
[    3.574383] ov13850 5-0010: Looking up dvdd-supply from device tree
[    3.574390] ov13850 5-0010: Looking up dvdd-supply property in node /i2c@2ac80000/ov13850@10 failed
[    3.574407] ov13850 5-0010: supply dvdd not found, using dummy regulator
[    3.574433] ov13850 5-0010: could not get default pinstate
[    3.574438] ov13850 5-0010: could not get sleep pinstate
[    3.579394] ov13850 5-0010: Detected OV00d850 sensor, REVISION 0xb2
[    3.619842] ov13850 5-0010: Consider updating driver ov13850 to match on endpoints
[    3.619848] rockchip-csi2-dphy csi2-dphy0: dphy0 matches m00_b_ov13850 5-0010:bus type 5
```

<span id="doc-section-2" className="armsom-section-anchor" />

## 11.2 RK3588 Hardwarepfad-Blockdiagramm {#112-rk3588-hardware-path-block-diagram}

![rockchip-camera-hardware-phy](/img/general-tutorial/interface-usage/camera-hardware-phy.png)

<div className="armsom-image-caption">Rockchip-Kamera-Hardware-phy</div>


- Der RK3588 unterstützt 2 ISP-Hardwaremodule und jedes ISP-Gerät kann mehrere virtuelle Knoten virtualisieren. Die Software liest nacheinander die Bilddaten vom DDR für jeden Pfad und verarbeitet sie über den ISP. Bei Lösungen mit mehreren Kameras empfiehlt es sich, den Datenfluss gleichmäßig auf die beiden ISPs zu verteilen.

- Rücklesen: bezieht sich auf die Daten, die nach dem Durchlaufen von VICAP im DDR gesammelt werden. Nachdem die Anwendung die Daten erhalten hat, wird die Pufferadresse an den ISP übertragen, und dann erhält der ISP die Bilddaten vom DDR.

<span id="doc-section-3" className="armsom-section-anchor" />

## 11.3 RK3588 Kamerapfad: {#113-rk3588-camera-path}

**Multisensor-Unterstützung:**

- Ein einzelner Hardware-ISP unterstützt bis zu 4 Multiplexpfade und die unterstützten Auflösungen für das ISP-Multiplexing sind wie folgt:
- 2 Wege gemultiplext: maximale Auflösung 3840x2160, DTS entsprechende Konfiguration 2 rkisp_vir Geräte.
- 3 oder 4 gemultiplexte Pfade: maximale Auflösung 2560x1536, DTS entsprechende Konfiguration 3 oder 4 rkisp_vir Geräte.
- Die Hardware unterstützt das Sammeln von bis zu 7 Sensorpfaden: 6 MIPI + 1 DVP, und der Softwarepfad für mehrere Sensoren ist wie folgt:

**Das folgende Diagramm zeigt den RK3588-Kameraverbindungslink, der bis zu 7-Kameras unterstützen kann.**
![rockchip-camera-entity](/img/general-tutorial/interface-usage/camera-entity.png)

<div className="armsom-image-caption">Rockchip-Kamera-Entität</div>


<span id="doc-section-4" className="armsom-section-anchor" />

## 11.4 Linkanalyse: {#114-link-analysis}

![rockchip-camera-entity-single](/img/general-tutorial/interface-usage/camera-entity-single.png)

<div className="armsom-image-caption">rockchip-camera-entity-single</div>


- In der Abbildung: mipi camera2---&gt; <font color="red" size="3">csi2_dphy1</font> ---> mipi2_csi2 ---> rkcif_mipi_lvds2--->rkcif_mipi_lvds2_sditf --->rkisp0_vir2

- Entsprechender Knoten: imx415 ---&gt; <font color="red" size="3">csi2_dphy0</font> ---> mipi2_csi2 ---> rkcif_mipi_lvds2--->rkcif_mipi_lvds2_sditf --->rkisp0_vir2

- Linkbeziehung: Sensor ---&gt; CSI2 Dphy ----&gt;Mipi CSI Host ---&gt;Vicap

- Solid-Link-Analyse: Kamerasensor ---&gt; dphy ---&gt; mipi_csi2 Modul analysiert das Mipi-Protokoll ---&gt; vicap <font color="red" size="3">(RKCIF-Knoten repräsentiert Vicap)</font>

- Gestrichelte Linkanalyse: vicap ---&gt; rkcif_mipi_lvds2_sditf ---&gt; isp

:::tip

Die Verbindungsbeziehung zwischen jedem Vicap-Knoten und dem ISP wird durch den XXX_sditf-Knoten angezeigt, der virtuell erstellt wird, um dieser Beziehung zu entsprechen.

:::


<span id="doc-section-5" className="armsom-section-anchor" />

## 11.5 Überprüfen Sie die Kamerainformationen {#115-check-camera-information}

### 11.5.1 Überprüfen Sie, ob die Kamera am I2C-Bus montiert ist {#1151-check-if-camera-is-mounted-on-the-i2c-bus}

```bash
root@armsom:/# i2cdetect -y 5
     0  1  2  3  4  5  6  7  8  9  a  b  c  d  e  f
00:                         -- -- -- -- -- -- -- --
10: UU -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
20: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
30: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
40: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
50: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
60: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
70: -- -- -- -- -- -- -- --
```

### 11.5.2 Topologie prüfen {#1152-check-topology}

```bash
root@armsom:/home/armsom# media-ctl -d /dev/media0 -p
```

### 11.5.3 Überprüfen Sie die Dateien im Sys-Dateisystem {#1153-check-files-in-sys-filesystem}

Der Kernel weist der Kamera Geräteinformationsbeschreibungsdateien zu `/sys/class/video4linux` Verzeichnis.

```bash
armsom@armsom:~$ grep ov13850 /sys/class/video4linux/v*/name
/sys/class/video4linux/v4l-subdev2/name:m00_b_ov13850 5-0010
```

Suchen Sie den entsprechenden Videoknoten der Kamera:

```bash
armsom@armsom:~$ grep "" /sys/class/video4linux/v*/name | grep mainpath
/sys/class/video4linux/video22/name:rkisp_mainpath
/sys/class/video4linux/video31/name:rkisp_mainpath
```

In ArmSoM-Sige5 sind die Dual-Kamera-Knoten: Video22 und Video31.

### 11.5.4 Alle Kamerageräte finden {#1154-find-all-camera-devices}


<details className="armsom-long-code"><summary>Vollständigen Code/Befehle und Ausgabe erweitern (vollständiges Original)</summary>

```bash
armsom@armsom:~$ v4l2-ctl --list-devices
rkisp-statistics (platform: rkisp):
        /dev/video29
        /dev/video30
        /dev/video38
        /dev/video39

rkcif-mipi-lvds2 (platform:rkcif):
        /dev/media0
        /dev/media1

rkcif (platform:rkcif-mipi-lvds2):
        /dev/video0
        /dev/video1
        /dev/video2
        /dev/video3
        /dev/video4
        /dev/video5
        /dev/video6
        /dev/video7
        /dev/video8
        /dev/video9
        /dev/video10

rkcif (platform:rkcif-mipi-lvds4):
        /dev/video11
        /dev/video12
        /dev/video13
        /dev/video14
        /dev/video15
        /dev/video16


        /dev/video17
        /dev/video18
        /dev/video19
        /dev/video20
        /dev/video21

rkisp_mainpath (platform:rkisp0-vir0):
        /dev/video22
        /dev/video23
        /dev/video24
        /dev/video25
        /dev/video26
        /dev/video27
        /dev/video28
        /dev/media2

rkisp_mainpath (platform:rkisp1-vir1):
        /dev/video31
        /dev/video32
        /dev/video33
        /dev/video34
        /dev/video35
        /dev/video36
        /dev/video37
        /dev/media3
```

</details>


Hier, `/dev/video22` und `/dev/video31` sind die Kamerageräte.

### 11.5.5 Überprüfen Sie die unterstützten Formate für die Vorschau {#1155-check-supported-formats-for-preview}

Das Folgende ist das Abfrageergebnis der ov13850-Kamera auf dem Video22-Knoten:

```bash
root@armsom:/# v4l2-ctl -d /dev/video22 --list-formats-ext
ioctl: VIDIOC_ENUM_FMT
        Type: Video Capture Multiplanar

        [0]: 'UYVY' (UYVY 4:2:2)
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
        [1]: 'NV16' (Y/UV 4:2:2)
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
        [2]: 'NV61' (Y/VU 4:2:2)
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
        [3]: 'NV21' (Y/VU 4:2:0)
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
        [4]: 'NV12' (Y/UV 4:2:0)
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
        [5]: 'NM21' (Y/VU 4:2:0 (N-C))
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
        [6]: 'NM12' (Y/UV 4:2:0 (N-C))
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
```

### 11.5.6 VAlle Geräteinformationen anzeigen {#1156-view-all-device-information}


<details className="armsom-long-code"><summary>Vollständigen Code/Befehle und Ausgabe erweitern (vollständiges Original)</summary>

```bash
root@armsom:/# v4l2-ctl --all --device /dev/video22
Driver Info:
        Driver name      : rkisp_v10
        Card type        : rkisp_mainpath
        Bus info         : platform:rkisp-vir1
        Driver version   : 2.9.0
        Capabilities     : 0x84201000
                Video Capture Multiplanar
                Streaming
                Extended Pix Format
                Device Capabilities
        Device Caps      : 0x04201000
                Video Capture Multiplanar
                Streaming
                Extended Pix Format
Media Driver Info:
        Driver name      : rkisp-vir1
        Model            : rkisp0
        Serial           :
        Bus info         : platform:rkisp-vir1
        Media version    : 6.1.99
        Hardware revision: 0x00000000 (0)
        Driver version   : 6.1.99
Interface Info:
        ID               : 0x03000007
        Type             : V4L Video
Entity Info:
        ID               : 0x00000006 (6)
        Name             : rkisp_mainpath
        Function         : V4L2 I/O
        Pad 0x01000009   : 0: Sink
          Link 0x0200000a: from remote pad 0x1000004 of entity 'rkisp-isp-subdev' (Unknown V4L2 Sub-Device): Data, Enabled
Priority: 2
Format Video Capture Multiplanar:
        Width/Height      : 2112/1568
        Pixel Format      : 'NV12' (Y/UV 4:2:0)
        Field             : None
        Number of planes  : 1
        Flags             :
        Colorspace        : Default
        Transfer Function : Default
        YCbCr/HSV Encoding: Default
        Quantization      : Full Range
        Plane 0           :
           Bytes per Line : 2112
           Size Image     : 4967424
Selection Video Capture: crop, Left 0, Top 0, Width 2112, Height 1568, Flags:
Selection Video Capture: crop_bounds, Left 0, Top 0, Width 2112, Height 1568, Flags:
Selection Video Output: crop, Left 0, Top 0, Width 2112, Height 1568, Flags:
Selection Video Output: crop_bounds, Left 0, Top 0, Width 2112, Height 1568, Flags:

Image Processing Controls

                     pixel_rate 0x009f0902 (int64)  : min=0 max=1000000000 step=1 default=1000000000 value=120000000 flags=read-only, volatile
```

</details>


### 11.5.7 Wechseln Sie zu anderen Auflösungen {#1157-switch-to-other-resolutions}

OV13850 unterstützt mehrere Ausgabeauflösungen, der Standardwert ist 2112/1568. Ändern Sie nun die Ausgabeauflösung auf 4224x3136.
```
media-ctl -d /dev/media0 --set-v4l2 '"m00_b_ov13850 5-0010":0[fmt:SBGGR10_1X10/4224x3136]'
media-ctl -d /dev/media2 --set-v4l2 '"rkcif-mipi-lvds1":0[fmt:SBGGR10_1X10/4224x3136]'
```
Auch andere Auflösungen können auf die gleiche Weise wie oben eingestellt werden

### 11.5.8 Kameraaufnahme {#1158-camera-capture}
In ArmSoM Sige7 lautet der Vorschaubefehl für die Kamera:

- Starten Sie den RKAIQ 3A-Dienst:

```bash
systemctl restart rkaiq_3A.service
```
- Screenshot:
```bash
v4l2-ctl -d /dev/video22 --set-fmt-video=width=2112,height=1568,pixelformat=NV12 --stream-mmap=3 --stream-skip=30 --stream-to=/mnt/output.yuv --stream-count=1 --stream-poll
```
Auf diese Weise können Sie ISP verwenden, um die yuv-Datei mit guten Ergebnissen zu verarbeiten

![rockchip-camera-gts](/img/general-tutorial/interface-usage/camera-gts.png)

<div className="armsom-image-caption">rockchip-camera-gts</div>


<span id="doc-section-6" className="armsom-section-anchor" />

## 11.6 Vorschau der Kamera {#116-preview-camera}
Die folgenden Befehlsformate, Auflösungen und Bildraten können entsprechend den tatsächlichen Anforderungen geändert werden:
```bash
gst-launch-1.0 v4l2src device=/dev/video22 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videoconvert ! \
    autovideosink

gst-launch-1.0 v4l2src device=/dev/video31 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videoconvert ! \
    autovideosink
```

## 11.7 Entwicklung von Kameraanwendungen {#117-camera-application-development}

Kunden können kamerabezogene Anwendungen entsprechend ihren Anforderungen entwickeln. Nachfolgend finden Sie ein Beispiel einer mit QT entwickelten Dual-Kamera-Anwendung:

![rockchip-camera-two](/img/general-tutorial/interface-usage/camera-two.png)

<div className="armsom-image-caption">Rockchip-Kamera-zwei</div>


:::tip

Derzeit unterstützt das Armbian-System keine 3A-Dienste, daher kann die ISP-Korrektur für die Kamerabildkalibrierung nicht aktiviert werden. Kunden, die Kamerafunktionen benötigen, können das Debian-System verwenden, das offiziell von Rockchip unterstützt wird. Wenn eine Kamera von Debian nicht unterstützt wird, können sich Kunden für Unterstützung an den offiziellen Support von ArmSoM wenden.

:::
