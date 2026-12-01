---
description: "Официальная техническая документация ArmSoM для использования HDMI-IN. Найдите спецификации продукта, этапы настройки, руководство по использованию и ссылки на встроенные разработки."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "HDMI-IN Usage"]
image: /img/armsom-social-card.png
sidebar_label: "15. HDMI-IN Использование"
slug: /interface-usage/hdmi-in
sidebar_position: 15
---

# 15.HDMI-IN Использование {#15hdmi-in-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">15.1 HDMI-IN Введение</a><a href="#doc-section-2">15.2 HDMI-IN Код драйвера и конфигурация DTS</a><a href="#doc-section-3">15.3 Конфигурация DTS</a><a href="#doc-section-4">15.4 HDMI-IN Отладка</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 15.1 HDMI-IN Введение {#151-hdmi-in-introduction}

- Функция HDMI IN может быть реализована через мостовую микросхему, которая преобразует сигналы HDMI в сигналы MIPI для приема.

- RK3588 имеет встроенный RX-модуль HDMI, который может напрямую принимать сигналы HDMI без необходимости использования мостового чипа.

- В продуктах серии ArmSoM ArmSoM-W3 поддерживает функцию HDMI-IN.
  **Функциональная схема HDMI-IN**
  ![hdmi-in-function](/img/general-tutorial/interface-usage/hdmi-in-function.png)

  В зависимости от сценария применения HDMI RX может адаптироваться к инфраструктуре TIF или инфраструктуре камеры. Адаптация к платформе TIF обеспечивает меньшую задержку передачи изображений, а адаптация к платформе Camera позволяет использовать стандартные API-интерфейсы камеры, что упрощает разработку таких приложений, как запись видео и интеграция внутренних алгоритмов.

<span id="doc-section-2" className="armsom-section-anchor" />

## 15.2 HDMI-IN Код драйвера и конфигурация DTS {#152-hdmi-in-driver-code-and-dts-configuration}

### 15.2.1 Водитель {#1521-driver}

```bash
kernel/drivers/media/platform/rockchip/hdmirx/*
```

### 15.2.2 Конфигурация конфигурации ядра {#1522-kernel-config-configuration}

```bash
CONFIG_VIDEO_ROCKCHIP_HDMIRX=y
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 15.3 Конфигурация DTS {#153-dts-configuration}

### 15.3.1 HDMI Конфигурация контроллера приема {#1531-hdmi-rx-controller-configuration}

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

### 15.3.2 Зарезервированная память {#1532-reserved-memory}

Модуль RK3588 HDMI RX может использовать только физически непрерывную память, и необходимо зарезервировать как минимум 128MB памяти CMA:
Примечание. Рассчитано на основе разрешения 3840x2160, формата изображения RGB888 и вращающихся буферов 4.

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

## 15.4 HDMI-IN Отладка {#154-hdmi-in-debugging}

Устройство HDMI-IN будет зарегистрировано как видеоустройство в ядре, генерируя такие узлы, как /dev/video20. Вы можете использовать команду v4l2-ctl для получения информации об устройстве и захвата кадров.

### 15.4.1 Vпросмотреть все видеоузлы {#1541-view-all-video-nodes}

```bash
ls /dev/video* 
```

### 15.4.2 Найдите **rk_hdmirx** устройство {#1542-find-the-rk_hdmirx-device}

Используйте аргумент v4l2-ctl -d, чтобы указать видеоузел, и команду -D, чтобы просмотреть информацию об узле. По имени драйвера вы можете подтвердить, какой узел является устройством rk_hdmirx:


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

### 15.4.3 Получите информацию о разрешении входа внешнего устройства. {#1543-get-the-resolution-information-of-the-external-device-input}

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

Вы можете видеть, что формат пикселей источника входного сигнала в настоящее время — «BGR3». Разрешение 1920 * 1080.

### 15.4.4 HDMI-IN Захват аудио и видео {#1544-hdmi-in-audio-and-video-capture}

Вы можете использовать следующий скрипт для захвата аудио- и видеовхода от HDMI-IN:


<details className="armsom-long-code"><summary>Развернуть полный код/команды и вывод (полный оригинал)</summary>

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

<div className="armsom-image-caption">hdmiin-изображение</div>

