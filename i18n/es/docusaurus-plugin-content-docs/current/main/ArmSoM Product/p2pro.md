---
title: "ArmSoM P2 Pro | RK3308 Documentación de la placa de desarrollo de audio e IoT"
description: "El ArmSoM-P2pro funciona con el Rockchip RK3308B-S, que viene con un procesador ARM Cortex-A35 de cuatro núcleos 64-bit, USB, Ethernet, Bluetooth, conectividad inalámbrica y un motor de detección de voz. Con interfaces de audio enriquecidas (como MIC/PDM/SPDIF/I2S),RK3308 es un producto ideal para aplicaciones de voz y IoT." 
keywords: [armsom, armsom-p2pro, rockchip, open source router，open source hardware]
sidebar_label: "P2pro"
sidebar_position: 12
slug: /armsom-p2pro
image: /img/link/p2pro.jpg
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
---

# Introducción del producto {#product-introduction}

Conozcamos el P2pro en 5 minutos.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">Descripción general</a><a href="#doc-section-2">Ferretería</a><a href="#doc-section-3">Recursos</a><a href="#doc-section-4">Manual de usuario</a><a href="#doc-section-5">Comprar muestras</a><a href="#doc-section-6">¿Qué dicen otros sobre el P2 pro?</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## Descripción general {#overview}

El ArmSoM-P2pro funciona con el Rockchip RK3308B-S, que viene con un procesador ARM Cortex-A35 de cuatro núcleos 64-bit, USB, Ethernet, Bluetooth, conectividad inalámbrica y un motor de detección de voz. Con interfaces de audio enriquecidas (como MIC/PDM/SPDIF/I2S),RK3308 es un producto ideal para aplicaciones de voz y IoT. El ArmSoM-p2pro usa 512MB RAM DDR3 y usa eMMC (opcional) o una tarjeta SD como almacenamiento del sistema operativo.

![ArmSoM-P2pro](/img/link/p2pro.jpg)

<div className="armsom-image-caption">ArmSoM-P2pro</div>


### Parámetros clave {#key-parameters}

- **SoC**: Rockchip RK3308
- **CPU**: ARM Cortex-A35 de cuatro núcleos @ 1.2GHz, 28nm
- **RAM**: 512MB DDR3
- **destello**: 8GB eMMC, opcional
- **Wi-Fi y Bluetooth**: 802.11 a/b/g/n/ac y BT5.0 (AP6256)
- **Tensión de funcionamiento**: Voltaje de entrada de amplio rango, 5V (tolerancia de voltaje ±5%)  
- **Temperatura de funcionamiento**: 0°C ~ 70°C
- **Sistema operativo**: 
  - **Apoyado oficialmente por Rockchip**: Debian11, Buildroot
  - **Soporte de terceros**: isstoreos (openwrt)
- **Peso**: 42g
- **Tamaño**: 52.5mm × 65mm 

<span id="doc-section-2" className="armsom-section-anchor" />

## Ferretería {#hardware}

### Interfaz de hardware {#hardware-interface}

![armsom-p2pro-layout](/img/link/armsom-p2pro-layout.png)  

<div className="armsom-image-caption">armom-p2pro-diseño</div>


:::tip

El módulo PoE y el módulo eMMC de P2pro son accesorios opcionales.

:::

### Diagrama de bloques de rk3308b-s {#rk3308b-s-block-diagram}

<details>
    <summary>
      Diagrama de bloques de rk3308b-s
    </summary>
    <img
  src="/img/sige/rk3308b-s.png"
  alt="rk3308b-s block diagram"
  className="session-details-live-video"/>
</details>

### Especificaciones de hardware   {#hardware-spec}

<details>
    <summary>
      Especificaciones de hardware P2pro
    </summary>

|         modelo         |                        ArmSoM-p2 pro                         |
| :-------------------: | :----------------------------------------------------------: |
|          SoC          |                      RockChip RK3308B-S                      |
|          CPU          |               ARM de cuatro núcleos Cortex-A35@1.3GHz                |
|          RAM          |                      256MB/512MB, DDR3                       |
|         destello         |      8GB, eMMC opcional. Admite expansión de tarjeta MicroSD      |
|      Redes       | 1x 100Mbit/s Ethernet (PoE opcional),802.11 a/b/g/n/ac y BT5.0 (AP6256) |
|          USB          |                   1x USB 2.0,1x USB Tipo-C                   |
|      Entrada de audio      |        8x MIC(40Encabezado PIN),1x PDM/I2S(40Encabezado PIN)         |
|     Salida de audio      | 2x Salida de línea (40Encabezado PIN),1x Salida SPDIF (40Encabezado PIN),1x Conector de audio |
|   Otras interfaces    | 1x SPI/UART(12Encabezado PIN),1x I2S(40PIN Encabezado;8canal,SDI=4CH,SDO=4CH),1x I2C(12PIN Encabezado),1x UART(12PIN Encabezado),2x PWM(12Encabezado PIN),1x ADC(40Encabezado PIN) |
|        Botones        |              1x Botón de reinicio, 1x Botón de recuperación              |
|          LED          |                         1xLED(RGB)                          |
|     Fuente de alimentación      |                      USB Tipo C(5V/2A)                       |
|          OS           |                 Debian11, Buildroot,istreos                 |
|      Dimensiones       |                        65mm x 52.5mm                         |
|        Peso         |                             30g                              |
| Temperatura de funcionamiento |                          0°C ~ 70°C                          |

</details>


### Definición de pines de hardware    {#hardware-pin-definition}

<details>
    <summary>
        40-PIN GPIO
    </summary>
   
<div className='gpio_style'>

| GPIO número |               Función               |               Alfiler               |               Alfiler               |            Función             | GPIO número |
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

| GPIO número |                           Función                           |               Alfiler               |               Alfiler               |          Función          | GPIO número |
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

## Recursos {#resources}

### Código fuente {#source-code}

<div class="cards">
<a href="https://github.com/ArmSoM/armsom-p2pro-bsp" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Código fuente</h2>
            <p>Armbian Linux construir marco</p>
        </div>
    </div>
</a>
</div>

### Imagen oficial {#official-image}

El equipo ArmSoM utiliza Debian bullseye como sistema operativo oficial.[Cómo flashear una imagen](https://docs.armsom.org/getting-start/flash-img)📤

#### Descargar {#download}

Los siguientes sistemas han sido probados y verificados por ArmSoM oficial:

Dirección del disco de red: 
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Enlace de Google Drive</span>
</a>

| logotipo  | Descripción  | Descargar|
|:--------: | :---------: | :--------:  | 
| ![Debian 11](/img/sige/debian11-1.png) | **Debian 11 para P2pro:** <br/>Debian 11 (Bullseye) imágenes del sistema. Abra la carpeta del producto correspondiente en la unidad compartida; Las versiones disponibles y las variantes de escritorio se enumeran allí. | [Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Sistema de terceros   {#third-party-system}

| logotipo  | Descripción  | Descargar|
|:--------: | :---------: | :--------:  | 
|Escritura abierta | **Abierto para P2pro:** <br/>Openwrt es un sistema integrado Linux altamente modular y automatizado con potentes componentes de red y escalabilidad. |[Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |

### Recursos de hardware {#hardware-resources}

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
            <h2>p2pro smd</h2>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📑</i>
        </div>
        <div class="content">
            <h2>Hoja de datos</h2>
        </div>
    </div>
</a>
</div>
<br/>

:::tip
 Historial de cambios de versión
v1.0 es una versión interna (no revelarla ahora)  
:::

<span id="doc-section-4" className="armsom-section-anchor" />

## Manual de usuario {#user-manual}

El manual del usuario de P2pro ayuda a los usuarios a comprender el uso básico y el trabajo de preparación necesario para P2pro. 

Su modelo y versión de hardware se pueden encontrar impresos en la placa cuando adquirió el P2pro.

Este artículo le ofrece una descripción general de la información del producto con el mayor detalle posible.

### Empezando {#getting-started}

Antes de comenzar a utilizar ArmSoM-P2pro, prepare los siguientes elementos

#### Preparación de herramientas {#tool-preparation}

* placa principal p2pro
* Fuente de alimentación: USB Tipo-C
  * Soporte 5V/2A
* Instalación del sistema (elija uno) 
  * Arranque de tarjeta MicroSD/tarjeta TF
    * Tarjeta MicroSD/tarjeta TF, clase 10 o superior, al menos 8GB SDHC y lector de tarjetas
    * Las siguientes son tarjetas TF de alta velocidad probadas y verificadas por el equipo ArmSoM
      * SanDisk 32GB TF (MicroSD) (recomendado por el desarrollador)
      * SanDisk 32GB TF (MicroSD) Grabadora de conducción y tarjeta de almacenamiento dedicada para vigilancia de seguridad (se recomienda funcionamiento a largo plazo)
      * Sandisk TF 8G Clase 10 microSD
      * Sandisk TF 128G Class10 microSD XC TF 128G 48MB/S:
  * Arranque eMMC integrado  
    * USB Cable de datos tipo C, puerto tipo P2pro conectado a la computadora, escribir imagen.

#### Opciones opcionales {#optional-options}

* cable ethernet
  * P2pro admite acceso Ethernet, hasta 100M.
  * El cable de red se utiliza para conectar P2pro a la red local e Internet.
* Wi-Fi inalámbrico
  * P2pro admite acceso inalámbrico a Internet y admite 802.11 a/b/g/n/ac y BT5.0 (AP6256)
* cables de audio
  * Puedes reproducir audio a través de parlantes o auriculares usando un conector 3.5 mm estándar.
* Cable de datos USB-A a USB-C

### Imagen parpadeante  {#image-flashing}

<div class="cards">
    <a href="./getting-start/flash-img" class="card-link">
        <div class="card">
            <div class="icon">
                <i>🎇</i>
            </div>
            <div class="content">
                <h2>Imagen del sistema flash</h2>
            </div>
        </div>
    </a>
</div>


### Configuración de la interfaz  {#interface-setup}

Si es la primera vez que utiliza el ArmSoM-P2pro, familiarícese con las [Interfaces periféricas](#Interfaz de hardware) primero para comprender mejor lo siguiente.

#### 100M Ethernet   {#100m-ethernet}

Si está utilizando acceso Ethernet por cable, inserte el cable de red en el puerto RJ45 del ArmSoM-P2pro y la luz del puerto de red parpadeará, lo que indica que el hardware está conectado correctamente.  

Configurar Ethernet manualmente

- Cambiar a usuario root  

```bash 
sudo su
```

- Verifique si Ethernet funciona correctamente con el comando ifconfig y mostrará la tarjeta de red eth0 y la dirección IP de Ethernet. Además, utilice la herramienta ping para determinar si la red está conectada.

```bash
ifconfig
ping www.baidu.com  
```

- Si no puede hacer ping, intente

```bash 
$ sudo dhclient eth0
```

#### Puerto serie de depuración    {#debug-serial-port}

La ubicación del puerto serie de depuración es el pin 9 y 11 del encabezado de pin 12

| P2pro           | Conexión | Módulo serie |
| --------------- | ---------- | ------------- |
| **GND** (alfiler 8) | --->      | GND           |
| **TX** (alfiler 9)  | --->      | RX            |
| **RX** (alfiler 11) | --->      | TX            |

![armsom-p2pro-debug](/img/link/armsom-p2pro-debug.png)  

<div className="armsom-image-caption">armsom-p2pro-depuración</div>


#### WIFI {#wifi}
```
# 1. Open the WIFI
root@linaro-alip:/# nmcli r wifi on
# 2. Scan WIFI
root@linaro-alip:/# nmcli dev wifi
# 3. Connect to WIFI network
root@linaro-alip:/# nmcli dev wifi connect "wifi_name" password "wifi_password"
```

| wifi p2pro       | 2.4G  | 5G |
| --------------- | ----- | ------ |
| debian | Tx 25 Mbps Rx 46 Mbps | Tx 130 Mbps Rx 132 Mbps  |
| isstoreos  | Tx 131 Mbps Rx 130 Mbps | Tx 194 Mbps Rx 193 Mbps|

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

**Ver tarjetas de sonido en el sistema: ** 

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

**reproducir musica**

```
root@linaro-alip:/# aplay -D plughw:0,0  ./usr/share/sounds/alsa/Rear_Right.wav
```

#### USB Interfaz   {#usb-interface}

ArmSoM-P2pro proporciona un puerto USB 2.0.

#### Interfaz de micrófono {#mic-interface}

![armsom-p2pro-8mic](/img/link/armsom-p2pro-8mic.jpg)

<div className="armsom-image-caption">armsom-p2pro-8mic</div>


**Ver todas las ganancias de códecs integrados**

```
amixer contents
```

El sonido de salida de los auriculares es demasiado bajo.

Verifique la ganancia de salida actual de los canales izquierdo y derecho del códec:
```
amixer cget name='DAC HPOUT Left Volume'
amixer cget name='DAC HPOUT Right Volume'
```

Ajuste la ganancia base según sea necesario:
```
amixer cset name='DAC HPOUT Left Volume' 18
amixer cset name='DAC HPOUT Right Volume' 18
```

Ajustar volumen (porcentaje):

```
amixer cset name='Master Playback Volume' 40
```

**grabación**

Ajuste de ganancia de micrófono para códec incorporado

- Grupo 0: mic1/mic2; Grupo 1: mic3/mic4; Grupo 2: mic5/mic6; Grupo 3: mic7/mic8

- El prefijo "ADC MIC" indica el ajuste de la ganancia lineal del MIC PGA frontal

- El prefijo "ADC ALC" indica el ajuste de la ganancia lineal del ALC detrás del escenario.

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

## Comprar muestras  {#purchase-samples}
ArmSoM tienda online: [https://www.armsom.org/product-page/p2pro](https://www.armsom.org/product-page/p2pro)
 
ArmSoM Tienda online Aliexpress: [https://www.aliexpress.com/item/3256805779421715.html](https://www.aliexpress.com/item/3256805779421715.html) 

ArmSoM Tienda Taobao: [https://item.taobao.com/item.htm?id=735000017740](https://item.taobao.com/item.htm?id=735000017740)

OEM y ODM, póngase en contacto con: sales@armsom.org

<span id="doc-section-6" className="armsom-section-anchor" />

## ¿Qué dicen otros sobre el P2 pro? {#what-do-others-say-about-the-p2-pro}

- [morrolinux](https://www.youtube.com/watch?v=VpLqDEx-7H8): Parece una Raspberry Pi, pero con una NPU para IA.

## Notas {#notes}

:::caution
precaución [Protección electrostática]
1. Antes de manipular el dispositivo, asegúrese de usar una muñequera antiestática o tome medidas de descarga electrostática para evitar daños a la placa de desarrollo.
2. El montaje debe realizarse en un entorno electrostático seguro, evitando operaciones en condiciones secas y de baja humedad.
3. Cuando no esté en uso, guarde el dispositivo en una bolsa antiestática y manténgalo en un ambiente con temperatura controlada y baja humedad para evitar la acumulación de electricidad estática.
4. Al manipular el dispositivo, evite fricciones o colisiones para evitar la generación de electricidad estática que podría causar daños.
5. Al sostener el dispositivo, trate de evitar el contacto directo con los chips de la placa base para evitar daños por estática.
6. No enchufe ni desenchufe cables u otros dispositivos mientras el dispositivo esté en funcionamiento para evitar daños por sobretensiones eléctricas.
7. Al conectar o desconectar las interfaces de expansión GPIO/MIPI, asegúrese de apagar la alimentación y desconectar el cable de alimentación para evitar daños causados por la corriente eléctrica.

:::
