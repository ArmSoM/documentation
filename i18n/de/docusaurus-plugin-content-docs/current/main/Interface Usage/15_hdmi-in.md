---
description: "Offizielle ArmSoM technische Dokumentation für die HDMI-IN-Nutzung. Hier finden Sie Produktspezifikationen, Konfigurationsschritte, Nutzungshinweise und Referenzen zur eingebetteten Entwicklung."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "HDMI-IN Usage"]
image: /img/armsom-social-card.png
sidebar_label: "15. HDMI-IN Verwendung"
slug: /interface-usage/hdmi-in
sidebar_position: 15
---

# 15.HDMI-IN Verwendung {#15hdmi-in-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">15.1 HDMI-IN Einführung</a><a href="#doc-section-2">15.2 HDMI-IN Treibercode und DTS-Konfiguration</a><a href="#doc-section-3">15.3 DTS-Konfiguration</a><a href="#doc-section-4">15.4 HDMI-IN Debugging</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 15.1 HDMI-IN Einführung {#151-hdmi-in-introduction}

- Die HDMI IN-Funktion kann über einen Brückenchip implementiert werden, der HDMI-Signale für den Empfang in MIPI-Signale umwandelt.

- Der RK3588 verfügt über ein eingebautes HDMI RX-Modul, das HDMI-Signale direkt empfangen kann, ohne dass ein Bridge-Chip erforderlich ist.

- In den Produkten der ArmSoM-Serie unterstützt ArmSoM-W3 die HDMI-IN-Funktion
  **HDMI-IN Funktionsdiagramm**
  ![hdmi-in-function](/img/general-tutorial/interface-usage/hdmi-in-function.png)

  Je nach Anwendungsszenario kann sich der HDMI RX an das TIF-Framework oder das Kamera-Framework anpassen. Die Anpassung an das TIF-Framework führt zu einer geringeren Bildübertragungsverzögerung, während die Anpassung an das Kamera-Framework die Verwendung von Standard-Kamera-APIs ermöglicht, was die Entwicklung von Anwendungen wie Videoaufzeichnung und Backend-Algorithmus-Integration erleichtert.

<span id="doc-section-2" className="armsom-section-anchor" />

## 15.2 HDMI-IN Treibercode und DTS-Konfiguration {#152-hdmi-in-driver-code-and-dts-configuration}

### 15.2.1 Treiber {#1521-driver}

```bash
kernel/drivers/media/platform/rockchip/hdmirx/*
```

### 15.2.2 Kernel-Konfigurationskonfiguration {#1522-kernel-config-configuration}

```bash
CONFIG_VIDEO_ROCKCHIP_HDMIRX=y
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 15.3 DTS-Konfiguration {#153-dts-configuration}

### 15.3.1 HDMI RX-Controller-Konfiguration {#1531-hdmi-rx-controller-configuration}

```c
/* Should work with at least 128MB cma reserved above. */ 
&hdmirx_ctrler { 
    status = "okay"; 
    
    /* Effective level used to trigger HPD: 0-low, 1-high */ 
    hpd-trigger-level = <1>; 
    hdmirx-det-gpios = <&gpio1 RK_PC6 GPIO_ACTIVE_LOW>; 
    pinctrl-names = "default"; 
    pinctrl-0 = <&hdmim1_rx &hdmirx_det>; 
}; 

&pinctrl {
    hdmirx {
        hdmirx_det: hdmirx-det {
            rockchip,pins = <1 RK_PC6 RK_FUNC_GPIO &pcfg_pull_none>;
        };
    };
}
```

### 15.3.2 Reservierter Speicher {#1532-reserved-memory}

Das RK3588 HDMI RX-Modul kann nur physisch zusammenhängenden Speicher verwenden und mindestens 128MB des CMA-Speichers müssen reserviert werden:
Hinweis: Berechnet basierend auf einer Auflösung von 3840x2160, einem RGB888-Bildformat und rotierenden Puffern von 4.

```c
/* If hdmirx node is disabled, delete the reserved-memory node here. */ 
reserved-memory { 
    #address-cells = <2>; 
    #size-cells = <2>; 
    ranges; 
    
    /* Reserve 128MB memory for hdmirx-controller@fdee0000 */ 
    cma { 
        compatible = "shared-dma-pool"; 
        reusable; 
        reg = <0x0 (256 * 0x100000) 0x0 (128 * 0x100000)>; 
        linux,cma-default; 
    }; 
};
```

<span id="doc-section-4" className="armsom-section-anchor" />

## 15.4 HDMI-IN Debugging {#154-hdmi-in-debugging}

Das HDMI-IN-Gerät wird als Videogerät im Kernel registriert und generiert Knoten wie /dev/video20. Mit dem Befehl v4l2-ctl können Sie Geräteinformationen abrufen und Frames erfassen.

### 15.4.1 VAlle Videoknoten anzeigen {#1541-view-all-video-nodes}

```bash
ls /dev/video* 
```

### 15.4.2 Finden Sie die **rk_hdmirx** Gerät {#1542-find-the-rk_hdmirx-device}

Verwenden Sie das Argument v4l2-ctl -d, um den Videoknoten anzugeben, und den Befehl -D, um die Knoteninformationen anzuzeigen. Anhand des Treibernamens können Sie bestätigen, welcher Knoten das rk_hdmirx-Gerät ist:


```c
v4l2-ctl -d /dev/video* -D      e.g. v4l2-ctl -d /dev/video20 -D 
```

```bash
armsom@armsom:~$ v4l2-ctl -d /dev/video20 -D
Driver Info:
        Driver name      : rk_hdmirx
        Card type        : rk_hdmirx
        Bus info         : fdee0000.hdmirx-controller
        Driver version   : 5.10.160
        Capabilities     : 0x84201000
                Video Capture Multiplanar
                Streaming
                Extended Pix Format
                Device Capabilities
        Device Caps      : 0x04201000
                Video Capture Multiplanar
                Streaming
                Extended Pix Format
```

### 15.4.3 Rufen Sie die Auflösungsinformationen des externen Geräteeingangs ab {#1543-get-the-resolution-information-of-the-external-device-input}

```bash
armsom@armsom:~$ v4l2-ctl -d /dev/video20  -V
Format Video Capture Multiplanar:
        Width/Height      : 1920/1080
        Pixel Format      : 'NV24' (Y/CbCr 4:4:4)
        Field             : None
        Number of planes  : 1
        Flags             : 0x00000080
        Colorspace        : Rec. 709
        Transfer Function : Default
        YCbCr/HSV Encoding: xvYCC 709
        Quantization      : Default
        Plane 0           :
           Bytes per Line : 1920
           Size Image     : 6220800
```

Sie können sehen, dass das Pixelformat der Eingabequelle zu diesem Zeitpunkt „BGR3“ ist. Die Auflösung beträgt 1920 * 1080.

### 15.4.4 HDMI-IN Audio- und Videoaufnahme {#1544-hdmi-in-audio-and-video-capture}

Sie können das folgende Skript verwenden, um die Audio- und Videoeingabe von HDMI-IN zu erfassen:


<details className="armsom-long-code"><summary>Vollständigen Code/Befehle und Ausgabe erweitern (vollständiges Original)</summary>

```bash
#!/bin/bash

trap 'onCtrlC' INT
function onCtrlC () {
    echo 'Ctrl+C is captured'
    killall gst-launch-1.0
    exit 0
}

device_id=$(v4l2-ctl --list-devices | grep -A1 hdmirx | grep -v hdmirx | awk -F ' ' '{print $NF}')
v4l2-ctl -d $device_id --set-dv-bt-timings query 2>&1 > /dev/null
width=$(v4l2-ctl -d $device_id --get-dv-timings | grep "Active width" |awk -F ' ' '{print $NF}')
heigh=$(v4l2-ctl -d $device_id --get-dv-timings | grep "Active heigh" |awk -F ' ' '{print $NF}')

es8388_card=$(aplay -l | grep "es8388" | cut -d ':' -f 1 | cut -d ' ' -f 2)
hdmi0_card=$(aplay -l | grep "hdmi0" | cut -d ':' -f 1 | cut -d ' ' -f 2)
hdmi1_card=$(aplay -l | grep "hdmi1" | cut -d ':' -f 1 | cut -d ' ' -f 2)
hdmiin_card=$(arecord -l | grep "hdmiin" | cut -d ":" -f 1 | cut -d ' ' -f 2)

DISPLAY=:0.0 gst-launch-1.0 v4l2src device=${device_id} io-mode=4 ! videoconvert \
    ! video/x-raw,format=NV12,width=${width},height=${heigh} \
    ! videoscale ! video/x-raw,width=1280,height=720 \
    ! autovideosink sync=false 2>&1 > /dev/null &

gst-launch-1.0 alsasrc device=hw:${hdmiin_card},0 ! audioconvert ! audioresample ! queue \
    ! tee name=t ! queue ! alsasink device="hw:${hdmi0_card},0" \
    t. ! queue ! alsasink device="hw:${hdmi1_card},0" &

while true
do
    sleep 10
done
```

</details>


![hdmiin-image](/img/general-tutorial/interface-usage/hdmiin-image.png)

<div className="armsom-image-caption">hdmiin-bild</div>

