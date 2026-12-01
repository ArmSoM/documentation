---
description: "Documentação técnica oficial do ArmSoM para uso do HDMI-IN. Encontre especificações de produtos, etapas de configuração, orientações de uso e referências de desenvolvimento incorporadas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "HDMI-IN Usage"]
image: /img/armsom-social-card.png
sidebar_label: "15. HDMI-IN Uso"
slug: /interface-usage/hdmi-in
sidebar_position: 15
---

# 15.HDMI-IN Uso {#15hdmi-in-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">15.1 HDMI-IN Introdução</a><a href="#doc-section-2">15.2 HDMI-IN Código do driver e configuração DTS</a><a href="#doc-section-3">15.3 Configuração DTS</a><a href="#doc-section-4">15.4 HDMI-IN Depuração</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 15.1 HDMI-IN Introdução {#151-hdmi-in-introduction}

- A função HDMI IN pode ser implementada através de um chip ponte que converte sinais HDMI em sinais MIPI para recepção.

- O RK3588 possui um módulo RX HDMI integrado que pode receber sinais HDMI diretamente sem a necessidade de um chip ponte.

- Nos produtos da série ArmSoM, ArmSoM-W3 suporta a função HDMI-IN
  **Diagrama de funções HDMI-IN**
  ![hdmi-in-function](/img/general-tutorial/interface-usage/hdmi-in-function.png)

  Dependendo do cenário de aplicação, o HDMI RX pode se adaptar à estrutura TIF ou à estrutura da câmera. A adaptação ao framework TIF tem menor atraso de transmissão de imagem, enquanto a adaptação ao framework Camera permite o uso de APIs de câmera padrão, facilitando o desenvolvimento de aplicações como gravação de vídeo e integração de algoritmos de backend.

<span id="doc-section-2" className="armsom-section-anchor" />

## 15.2 HDMI-IN Código do driver e configuração DTS {#152-hdmi-in-driver-code-and-dts-configuration}

### 15.2.1 Motorista {#1521-driver}

```bash
kernel/drivers/media/platform/rockchip/hdmirx/*
```

### 15.2.2 Configuração do Kernel {#1522-kernel-config-configuration}

```bash
CONFIG_VIDEO_ROCKCHIP_HDMIRX=y
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 15.3 Configuração DTS {#153-dts-configuration}

### 15.3.1 HDMI Configuração do controlador RX {#1531-hdmi-rx-controller-configuration}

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

### 15.3.2 Memória Reservada {#1532-reserved-memory}

O módulo RK3588 HDMI RX só pode usar memória fisicamente contígua e pelo menos 128MB de memória CMA precisa ser reservada:
Nota: Calculado com base na resolução 3840x2160, formato de imagem RGB888 e buffers rotativos 4.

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

## 15.4 HDMI-IN Depuração {#154-hdmi-in-debugging}

O dispositivo HDMI-IN será registrado como um dispositivo de vídeo no kernel, gerando nós como /dev/video20. Você pode usar o comando v4l2-ctl para obter informações do dispositivo e capturar quadros.

### 15.4.1 V visualizar todos os nós de vídeo {#1541-view-all-video-nodes}

```bash
ls /dev/video* 
```

### 15.4.2 Encontre o **rk_hdmirx** dispositivo {#1542-find-the-rk_hdmirx-device}

Use o argumento v4l2-ctl -d para especificar o nó de vídeo e o comando -D para visualizar as informações do nó. Através do nome do Driver, você pode confirmar qual nó é o dispositivo rk_hdmirx:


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

### 15.4.3 Obtenha as informações de resolução da entrada do dispositivo externo {#1543-get-the-resolution-information-of-the-external-device-input}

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

Você pode ver que o formato de pixel da fonte de entrada é 'BGR3' neste momento. A resolução é 1920 * 1080.

### 15.4.4 HDMI-IN Captura de áudio e vídeo {#1544-hdmi-in-audio-and-video-capture}

Você pode usar o seguinte script para capturar a entrada de áudio e vídeo de HDMI-IN:


<details className="armsom-long-code"><summary>Expanda o código/comandos completos e a saída (original completo)</summary>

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

<div className="armsom-image-caption">imagem HDMI</div>

