---
description: "Documentation technique officielle de ArmSoM pour HDMI-IN Usage. Retrouvez les spécifications du produit, les étapes de configuration, les instructions d’utilisation et les références pour le développement embarqué."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "HDMI-IN Usage"]
image: /img/armsom-social-card.png
sidebar_label: "15. Utilisation de HDMI-IN"
slug: /interface-usage/hdmi-in
sidebar_position: 15
---

# Utilisation 15.HDMI-IN {#15hdmi-in-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">15.1 HDMI-IN Introduction</a><a href="#doc-section-2">15.2 HDMI-IN Code de pilote et configuration DTS</a><a href="#doc-section-3">Configuration des DTS 15.3</a><a href="#doc-section-4">Déboguement 15.4 HDMI-IN</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 15.1 HDMI-IN Introduction {#151-hdmi-in-introduction}

- La fonction HDMI IN peut être implémentée par une puce de pont qui convertit les signaux HDMI en signaux MIPI pour la réception.

- Le RK3588 possède un module RX HDMI intégré qui peut recevoir directement les signaux HDMI sans avoir besoin d'une puce de pont.

- Dans les produits de la série ArmSoM, ArmSoM-W3 prend en charge la fonction HDMI-IN
  **Diagramme de fonction HDMI-IN**
  ![hdmi-in-function](/img/general-tutorial/interface-usage/hdmi-in-function.png)

  Selon le scénario d'application, le HDMI RX peut s'adapter au cadre TIF ou au cadre Camera. L'adaptation au cadre TIF a un délai de transmission d'image plus faible, tout en s'adaptant au cadre Camera permet l'utilisation d'APIs caméra standard, ce qui facilite le développement d'applications telles que l'enregistrement vidéo et l'intégration d'algorithmes de backend.

<span id="doc-section-2" className="armsom-section-anchor" />

## 15.2 HDMI-IN Code de pilote et configuration DTS {#152-hdmi-in-driver-code-and-dts-configuration}

### Pilote 15.2.1 {#1521-driver}

```bash
kernel/drivers/media/platform/rockchip/hdmirx/*
```

### Configuration de configuration de configuration de la configuration du noyau 15.2.2 {#1522-kernel-config-configuration}

```bash
CONFIG_VIDEO_ROCKCHIP_HDMIRX=y
```

<span id="doc-section-3" className="armsom-section-anchor" />

## Configuration des DTS 15.3 {#153-dts-configuration}

### Configuration du contrôleur RX 15.3.1 HDMI {#1531-hdmi-rx-controller-configuration}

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

### Mémoire 15.3.2 réservée {#1532-reserved-memory}

Le module RK3588 HDMI RX ne peut utiliser que la mémoire contiguë physique, et au moins 128MB de la mémoire CMA doit être réservé : Note : Calculé sur la base de la résolution 3840x2160, du format d'image RGB888 et des tampons rotatifs 4.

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

## Déboguement 15.4 HDMI-IN {#154-hdmi-in-debugging}

Le périphérique HDMI-IN sera enregistré comme périphérique vidéo dans le noyau, générant des nœuds tels que /dev/video20. Vous pouvez utiliser la commande v4l2-ctl pour obtenir des informations sur le périphérique et capturer des images.

### 15.4.1 View tous les nœuds vidéo {#1541-view-all-video-nodes}

```bash
ls /dev/video* 
```

### 15.4.2 Trouvez la **rk_hdmirx** dispositif {#1542-find-the-rk_hdmirx-device}

Utilisez l'argument v4l2-ctl -d pour spécifier le noeud vidéo, et la commande -D pour afficher les informations du noeud. Par le nom du pilote, vous pouvez confirmer quel noeud est le périphérique rk_hdmirx :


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

### 15.4.3 Obtenez les informations de résolution de l'entrée externe de l'appareil {#1543-get-the-resolution-information-of-the-external-device-input}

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

Vous pouvez voir que le format pixel de la source d'entrée est 'BGR3' pour le moment. La résolution est 1920 * 1080.

### 15.4.4 HDMI-IN Capture audio et vidéo {#1544-hdmi-in-audio-and-video-capture}

Vous pouvez utiliser le script suivant pour capturer l'entrée audio et vidéo de HDMI-IN :


<details className="armsom-long-code"><summary>Développer le code complet/les commandes et la sortie (original complet)</summary>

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

<div className="armsom-image-caption">Image hdmiin</div>

