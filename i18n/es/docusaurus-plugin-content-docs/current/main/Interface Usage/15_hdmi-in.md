---
description: "Documentación técnica oficial ArmSoM para el uso de HDMI-IN. Encuentre especificaciones de productos, pasos de configuración, guías de uso y referencias de desarrollo integradas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "HDMI-IN Usage"]
image: /img/armsom-social-card.png
sidebar_label: "15. HDMI-IN Uso"
slug: /interface-usage/hdmi-in
sidebar_position: 15
---

# 15.HDMI-IN Uso {#15hdmi-in-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">15.1 HDMI-IN Introducción</a><a href="#doc-section-2">15.2 HDMI-IN Código de controlador y configuración DTS</a><a href="#doc-section-3">15.3 Configuración DTS</a><a href="#doc-section-4">15.4 HDMI-IN Depuración</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 15.1 HDMI-IN Introducción {#151-hdmi-in-introduction}

- La función HDMI IN se puede implementar a través de un chip puente que convierte señales HDMI en señales MIPI para su recepción.

- El RK3588 tiene un módulo RX HDMI incorporado que puede recibir señales HDMI directamente sin necesidad de un chip puente.

- En los productos de la serie ArmSoM, ArmSoM-W3 admite la función HDMI-IN
  **HDMI-IN Diagrama de funciones**
  ![hdmi-in-function](/img/general-tutorial/interface-usage/hdmi-in-function.png)

  Dependiendo del escenario de la aplicación, el HDMI RX puede adaptarse al marco TIF o al marco de la cámara. La adaptación al marco TIF tiene un menor retraso en la transmisión de imágenes, mientras que la adaptación al marco de la cámara permite el uso de API de cámara estándar, lo que facilita el desarrollo de aplicaciones como la grabación de video y la integración de algoritmos de backend.

<span id="doc-section-2" className="armsom-section-anchor" />

## 15.2 HDMI-IN Código de controlador y configuración DTS {#152-hdmi-in-driver-code-and-dts-configuration}

### 15.2.1 Conductor {#1521-driver}

```bash
kernel/drivers/media/platform/rockchip/hdmirx/*
```

### 15.2.2 Configuración del kernel {#1522-kernel-config-configuration}

```bash
CONFIG_VIDEO_ROCKCHIP_HDMIRX=y
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 15.3 Configuración DTS {#153-dts-configuration}

### 15.3.1 HDMI Configuración del controlador RX {#1531-hdmi-rx-controller-configuration}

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

### 15.3.2 Memoria reservada {#1532-reserved-memory}

El módulo RX RK3588 HDMI solo puede usar memoria físicamente contigua y se debe reservar al menos 128MB de memoria CMA:
Nota: Calculado en base a una resolución de 3840x2160, formato de imagen RGB888 y búferes giratorios de 4.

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

## 15.4 HDMI-IN Depuración {#154-hdmi-in-debugging}

El dispositivo HDMI-IN se registrará como un dispositivo de video en el kernel, generando nodos como /dev/video20. Puede utilizar el comando v4l2-ctl para obtener información del dispositivo y capturar fotogramas.

### 15.4.1 Vver todos los nodos de video {#1541-view-all-video-nodes}

```bash
ls /dev/video* 
```

### 15.4.2 Encuentra el **rk_hdmirx** dispositivo {#1542-find-the-rk_hdmirx-device}

Utilice el argumento v4l2-ctl -d para especificar el nodo de vídeo y el comando -D para ver la información del nodo. A través del nombre del controlador, puede confirmar qué nodo es el dispositivo rk_hdmirx:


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

### 15.4.3 Obtenga la información de resolución de la entrada del dispositivo externo {#1543-get-the-resolution-information-of-the-external-device-input}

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

Puede ver que el formato de píxeles de la fuente de entrada es 'BGR3' en este momento. La resolución es 1920 * 1080.

### 15.4.4 HDMI-IN Captura de audio y vídeo {#1544-hdmi-in-audio-and-video-capture}

Puede utilizar el siguiente script para capturar la entrada de audio y vídeo desde HDMI-IN:


<details className="armsom-long-code"><summary>Expandir código/comandos completos y salida (original completo)</summary>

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

<div className="armsom-image-caption">imagen-hdmiin</div>

