---
description: "Documentación técnica oficial ArmSoM para el uso de la cámara. Encuentre especificaciones de productos, pasos de configuración, guías de uso y referencias de desarrollo integradas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Camera Usage"]
image: /img/armsom-social-card.png
sidebar_label: "11. Uso de la cámara"
slug: /interface-usage/camera
sidebar_position: 11
---

# 11. Uso de la cámara {#11-camera-usage}

MIPI-CSI (Interfaz de procesador de la industria móvil - Interfaz serie de cámara) es un estándar de interfaz de alta velocidad y bajo consumo de energía que se utiliza para conectar sensores y procesadores de imágenes, y se aplica ampliamente en dispositivos móviles, sistemas integrados y otros dispositivos electrónicos. MIPI-CSI proporciona una forma rápida y eficiente de transmitir vídeo e imágenes de alta resolución desde el módulo de la cámara al procesador.

La interfaz MIPI-CSI consta de los siguientes componentes:

- Líneas de datos (D0, D1, D2, etc.): estas líneas de datos se utilizan para transmitir datos de imagen desde la cámara al procesador.
- Línea de reloj (CLK): la línea de reloj proporciona señales de sincronización entre la cámara y el procesador.
- Receptor MIPI-CSI (CSI-Receiver): Ubicado en el procesador, el receptor recibe señales de reloj y datos MIPI.
- MIPI-Transmisor CSI (CSI-Transmitter): Ubicado en la cámara, el transmisor envía datos de imagen al procesador.
- Los estándares MIPI-CSI admiten diferentes velocidades de datos, según la implementación específica (como MIPI-CSI2 o MIPI-CSI3).

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">11.1 Ejemplo de uso de la cámara</a><a href="#doc-section-2">11.2 RK3588 Diagrama de bloques de ruta de hardware</a><a href="#doc-section-3">11.3 RK3588 Ruta de la cámara:</a><a href="#doc-section-4">11.4 Análisis de enlaces:</a><a href="#doc-section-5">11.5 Verificar información de la cámara</a><a href="#doc-section-6">11.6 Cámara de vista previa</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 11.1 Ejemplo de uso de la cámara {#111-camera-usage-example}

### 11.1.1 Pines de cámara {#1111-camera-pins}

Los productos ArmSoM con soporte MIPI-CSI son compatibles con el [ArmSoM módulo-cámara1](./armsom-camera-module1).

En los productos ArmSoM, el pin MIPI-CSI 1 se conecta al pin 1 del módulo de la cámara.

![cm5-camera](/img/general-tutorial/interface-usage/cm5-camera.png)

<div className="armsom-image-caption">cámara cm5</div>


### 11.1.2 Habilitación de la interfaz de comunicación de la cámara {#1112-enabling-camera-communication-interface}

En el sistema operativo Ubuntu/debian, el archivo/boot/uEnv/uEnv. El archivo txt se utiliza para configurar los parámetros de inicio del sistema y los complementos del árbol de dispositivos. Puede editar este archivo para habilitar o deshabilitar las superposiciones del árbol de dispositivos MIPI-CSI.

Para verificar o habilitar las superposiciones del árbol de dispositivos relacionados con MIPI-CSI, siga estos pasos:

- **Ver la configuración de superposición del árbol de dispositivos**

Abrir archivo: abra /boot/uEnv/uEnv. txt a través de la terminal, por ejemplo:

```bash
root@armsom:/home/armsom# sudo vi /boot/uEnv/uEnv.txt
```

A continuación se muestra un ejemplo de activación de armsom-sige5-camera-ov13850-cs0. Para abrir armsom-sige5-camera-ov13850-cs0, utilice lo siguiente:

```
# CAM0
dtoverlay=/dtb/overlay/rk3576-armsom-sige5-camera-ov13850-cs0-overlay.dtbo
# CAM1
dtoverlay=/dtb/overlay/rk3576-armsom-sige5-camera-ov13850-cs1-overlay.dtbo
```

Retire el `#` antes de dtoverlay, después de editar, guarde el archivo y salga del editor para reiniciar el sistema y que la configuración surta efecto:

```bash
// Run sync first
armsom@armsom:/boot# sync
armsom@armsom:/boot# sudo reboot
```

:::tip
- **Q:** Si apago el sistema directamente, ¿existe el riesgo de que el archivo no se modifique o de que el sistema de superposición no se inicie?
- **A:** Al apagar o apagar a la fuerza, existe la posibilidad de que los archivos no se hayan sincronizado desde la memoria (RAM) al almacenamiento (por ejemplo, disco duro o SSD). El sistema operativo normalmente almacena datos en la memoria y los escribe en el disco periódicamente. Para evitar este problema, se recomienda ejecutar el `sync` comando antes de apagar para garantizar que todos los datos se escriban en el disco antes de apagar o apagar.

:::

- **Verifique si ArmSoM Camera-Module1 está habilitado**

Después de habilitar el `armsom-camera-module1` superposición del árbol de dispositivos y reiniciando la placa, una vez que el módulo de la cámara esté conectado y encendido, puede verificar el registro de inicio.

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

## 11.2 RK3588 Diagrama de bloques de ruta de hardware {#112-rk3588-hardware-path-block-diagram}

![rockchip-camera-hardware-phy](/img/general-tutorial/interface-usage/camera-hardware-phy.png)

<div className="armsom-image-caption">rockchip-cámara-hardware-phy</div>


- El RK3588 admite módulos de hardware ISP 2 y cada dispositivo ISP puede virtualizar múltiples nodos virtuales. El software lee los datos de imagen de DDR para cada ruta por turno y los procesa a través del ISP. Para soluciones multicámara, se recomienda distribuir uniformemente el flujo de datos a los dos ISP.

- Readback: se refiere a los datos que se recopilan en DDR después de pasar por VICAP, y después de que la aplicación obtiene los datos, la dirección del búfer se envía al ISP y luego el ISP obtiene los datos de la imagen de DDR.

<span id="doc-section-3" className="armsom-section-anchor" />

## 11.3 RK3588 Ruta de la cámara: {#113-rk3588-camera-path}

**Soporte multisensor:**

- Un único ISP de hardware admite hasta 4 rutas multiplexadas, y las resoluciones admitidas para la multiplexación de ISP son las siguientes:
- 2 rutas multiplexadas: resolución máxima 3840x2160, configuración DTS correspondiente 2 rkisp_vir dispositivos.
- 3 o 4 rutas multiplexadas: resolución máxima 2560x1536, configuración DTS correspondiente 3 o 4 rkisp_vir dispositivos.
- El hardware admite la recopilación de hasta 7 rutas de sensores: 6 MIPI + 1 DVP, y la ruta de software para múltiples sensores es la siguiente:

**El siguiente diagrama muestra el enlace de conexión de la cámara RK3588, que puede admitir hasta cámaras 7.**
![rockchip-camera-entity](/img/general-tutorial/interface-usage/camera-entity.png)

<div className="armsom-image-caption">entidad-cámara-rockchip</div>


<span id="doc-section-4" className="armsom-section-anchor" />

## 11.4 Análisis de enlaces: {#114-link-analysis}

![rockchip-camera-entity-single](/img/general-tutorial/interface-usage/camera-entity-single.png)

<div className="armsom-image-caption">cámara-rockchip-entidad-única</div>


- En la figura: cámara mipi2---&gt; <font color="red" size="3">csi2_dphy1</font> ---> mipi2_csi2 ---> rkcif_mipi_lvds2--->rkcif_mipi_lvds2_sditf --->rkisp0_vir2

- Nodo correspondiente: imx415 ---&gt; <font color="red" size="3">csi2_dphy0</font> ---> mipi2_csi2 ---> rkcif_mipi_lvds2--->rkcif_mipi_lvds2_sditf --->rkisp0_vir2

- Relación de enlace: sensor---&gt; csi2 dphy----&gt;mipi csi host---&gt;vicap

- Análisis de enlace sólido: sensor de cámara ---&gt; dphy ---&gt; mipi_csi2 el módulo analiza el protocolo mipi ---&gt; vicap <font color="red" size="3">(El nodo rkcif representa vicap)</font>

- Análisis de enlace discontinuo: vicap ---&gt; rkcif_mipi_lvds2_sditf ---&gt; isp

:::tip

La relación de enlace entre cada nodo vicap y el ISP se indica mediante el nodo XXX_sditf que se crea virtualmente para corresponder a esa relación.

:::


<span id="doc-section-5" className="armsom-section-anchor" />

## 11.5 Verificar información de la cámara {#115-check-camera-information}

### 11.5.1 Compruebe si la cámara está montada en el autobús I2C {#1151-check-if-camera-is-mounted-on-the-i2c-bus}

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

### 11.5.2 Comprobar topología {#1152-check-topology}

```bash
root@armsom:/home/armsom# media-ctl -d /dev/media0 -p
```

### 11.5.3 Verificar archivos en el sistema de archivos Sys {#1153-check-files-in-sys-filesystem}

El kernel asigna archivos de descripción de información del dispositivo para la cámara en el `/sys/class/video4linux` directorio.

```bash
armsom@armsom:~$ grep ov13850 /sys/class/video4linux/v*/name
/sys/class/video4linux/v4l-subdev2/name:m00_b_ov13850 5-0010
```

Busque el nodo de vídeo correspondiente a la cámara:

```bash
armsom@armsom:~$ grep "" /sys/class/video4linux/v*/name | grep mainpath
/sys/class/video4linux/video22/name:rkisp_mainpath
/sys/class/video4linux/video31/name:rkisp_mainpath
```

En ArmSoM-Sige5, los nodos de cámara dual son: video22 y video31.

### 11.5.4 Buscar todos los dispositivos de cámara {#1154-find-all-camera-devices}


<details className="armsom-long-code"><summary>Expandir código/comandos completos y salida (original completo)</summary>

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


Aquí, `/dev/video22` y `/dev/video31` son los dispositivos de cámara.

### 11.5.5 Verifique los formatos admitidos para la vista previa {#1155-check-supported-formats-for-preview}

El siguiente es el resultado de la consulta de la cámara ov13850 en el nodo video22:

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

### 11.5.6 Vver toda la información del dispositivo {#1156-view-all-device-information}


<details className="armsom-long-code"><summary>Expandir código/comandos completos y salida (original completo)</summary>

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


### 11.5.7 Cambiar a otras resoluciones {#1157-switch-to-other-resolutions}

OV13850 admite múltiples resoluciones de salida, el valor predeterminado es 2112/1568. Ahora cambie la resolución de salida a 4224x3136.
```
media-ctl -d /dev/media0 --set-v4l2 '"m00_b_ov13850 5-0010":0[fmt:SBGGR10_1X10/4224x3136]'
media-ctl -d /dev/media2 --set-v4l2 '"rkcif-mipi-lvds1":0[fmt:SBGGR10_1X10/4224x3136]'
```
También se pueden configurar otras resoluciones de la misma manera que arriba.

### 11.5.8 Captura de cámara {#1158-camera-capture}
En ArmSoM Sige7, el comando de vista previa para la cámara es:

- Inicie el servicio RKAIQ 3A:

```bash
systemctl restart rkaiq_3A.service
```
- captura de pantalla:
```bash
v4l2-ctl -d /dev/video22 --set-fmt-video=width=2112,height=1568,pixelformat=NV12 --stream-mmap=3 --stream-skip=30 --stream-to=/mnt/output.yuv --stream-count=1 --stream-poll
```
De esta manera, puede utilizar el ISP para procesar el archivo yuv con buenos resultados.

![rockchip-camera-gts](/img/general-tutorial/interface-usage/camera-gts.png)

<div className="armsom-image-caption">cámara-rockchip-gts</div>


<span id="doc-section-6" className="armsom-section-anchor" />

## 11.6 Cámara de vista previa {#116-preview-camera}
Los siguientes formatos de comando, resoluciones y velocidades de fotogramas se pueden modificar según las necesidades reales:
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

## 11.7 Desarrollo de aplicaciones de cámara {#117-camera-application-development}

Los clientes pueden desarrollar aplicaciones relacionadas con cámaras según sus necesidades. A continuación se muestra un ejemplo de una aplicación de doble cámara desarrollada con QT:

![rockchip-camera-two](/img/general-tutorial/interface-usage/camera-two.png)

<div className="armsom-image-caption">cámara-rockchip-dos</div>


:::tip

Actualmente, el sistema Armbian no admite los servicios 3A, por lo que no se puede activar la corrección del ISP para la calibración de la imagen de la cámara. Los clientes que requieran la funcionalidad de la cámara pueden utilizar el sistema Debian, que cuenta con el respaldo oficial de Rockchip. Si una cámara no es compatible con Debian, los clientes pueden comunicarse con el soporte oficial de ArmSoM para obtener ayuda.

:::
