---
title: "ArmSoM Forge1 RK3506J – Imágenes de Linux y manual"
description: "Elige una imagen de Buildroot para SD o NAND, consulta el árbol de dispositivos del RK3506J en Linux y comprueba el kernel y las interfaces de red."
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

<span id="forge1-product-introduction" className="armsom-section-anchor" />

<ProductIntro model="forge1" title="ArmSoM Forge1 – Guía de hardware y Linux" />

[Especificaciones y ubicación de los conectores](https://www.armsom.org/armsom-forge1) · [Linux mainline y el SDK de ArmSoM](#linux-support) · [Descargar imágenes](#flash-images)

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Descripción general   {#overview}
Forge1​​ es un producto de nivel industrial impulsado por el procesador de aplicaciones Cortex-A7 de triple núcleo RK3506J. Operando dentro de un rango de temperatura de -40℃ a 85℃​​, está diseñado específicamente para puertas de enlace industriales, HMI (interfaces hombre-máquina), PLC (controladores lógicos programables), dispositivos POS (punto de venta) portátiles y aplicaciones de visualización/control de electrodomésticos.

El motor de hardware 2D integrado y el motor de salida de pantalla minimizan la sobrecarga de la CPU para cumplir con los exigentes requisitos de representación de gráficos.

Con un conjunto completo de interfaces periféricas, que incluyen RS485, USB2, RMII (interfaz independiente de medios reducida), CAN (red de área de controlador), DSMC (microcontrolador de señal digital), Flexbus y más, se adapta a diversas necesidades de desarrollo de aplicaciones al tiempo que reduce la complejidad del hardware y los costos de desarrollo.

![ArmSoM-Forge1](/img/forge/forge1-banner-en.jpg)

<div className="armsom-image-caption">ArmSoM-Forge1</div>

## Manual de usuario de Forge1 {#forge1-user-manual}

<a href="#product-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>Manual de usuario de Forge1</h2>
            <p>Cómo empezar con tu Forge1</p>
        </div>
    </div>
</a>

<span id="doc-section-2" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Información de hardware   {#hardware-information}

### Interfaces de hardware   {#hardware-interfaces}
![armsom-forge1-front-back](/img/forge/armsom-forge1-layout.jpg)  

<div className="armsom-image-caption">armom-forge1-delantero-trasero</div>


### Especificaciones de hardware   {#hardware-specifications}

<table>  
    <thead>  
        <tr>  
            <th>categoría</th>  
            <th>Especificaciones</th>  
        </tr>  
    </thead>  
    <tbody align="left">  
        <tr>  
            <th>SoC</th>
            <th><li>Rockchip RK3506J</li></th>
        </tr>  
        <tr>  
            <th>CPU</th>  
            <th><li>RK3506 Procesador Cortex-A7 de triple núcleo</li></th>  
        </tr>  
        <tr>  
            <th>GPU</th>  
            <th><li>2D Motor gráfico</li><li>Hardware de aceleración 2D integrado de alto rendimiento</li></th>  
        </tr>  
        <tr>  
            <th>Memoria</th>  
            <th><li>512MB DDR3L</li></th>  
        </tr>  
        <tr>  
            <th>Almacenamiento</th>  
            <th><li>512MB NAND</li><li>Admite expansión de tarjeta microSD</li></th>
        </tr>  
        <tr>  
            <th>Redes</th>  
            <th><li>2 × 100M Ethernet</li></th>  
        </tr>  
        <tr>  
            <th>Salida de vídeo</th>  
            <th><li>1 x MIPI DSI (2carril 1.5Gbps)</li></th>  
        </tr>  
        <tr>  
            <th>Audio</th>  
            <th><li>1 × Altavoz</li><li>1 × micrófono</li></th>  
        </tr>  
        <tr>  
            <th>USB Interfaces</th>  
            <th><li>1 × Tipo C (solo alimentación y programación)</li>  
            <li>1 × USB2.0 HOST</li></th>  
        </tr>  
        <tr>  
            <th>40-PIN</th>  
            <th><li>Parcialmente compatible con Raspberry Pi 40-pin para conectividad periférica</li><li>Soporta UART/SPI/I2C/I2S/PWM/5V Potencia/3.3V Potencia</li></th>  
        </tr>  
        <tr>  
            <th>Fuente de alimentación</th>  
            <th><li>ENTRADA CC 12V/1A</li><li>Tipoc 5V/2A</li></th>  
        </tr>  
        <tr>  
            <th>Botones</th>  
            <th><li>1x Maskrom Key (ingresa al modo intermitente de Maskrom)</li></th>  
        </tr>  
        <tr>  
            <th>OS</th>  
            <th><li>Apoyado oficialmente por Rockchip: Buildroot</li><li>Otras imágenes: Ubuntu, Debian, Armbian</li></th>
        </tr>  
        <tr>  
            <th>Dimensiones</th>  
            <th><li>92 mm x 62mm</li></th>  
        </tr>  
        <tr>  
            <th>Temperatura de funcionamiento</th>  
            <th><li>-40℃ ~ 85℃</li></th>  
        </tr>  
    </tbody>  
</table>  

### RK3506J Diagrama de bloques   {#rk3506j-block-diagram}
<details>  
    <summary>  
      RK3506J Diagrama de bloques  
    </summary>  
        <img  
  src="/img/forge/rk3506j.png"  
  alt="rk3506j block diagram"  
  className="session-details-live-video"/>  
</details>  

### Definiciones de pines   {#pin-definitions}
<details>
    <summary>
     40-encabezado PIN（2.54mm）
    </summary>
       
<div className='gpio_style'>  

| GPIO Número |  Función  |   Alfiler    |  Alfiler     |  Función  | GPIO Número |  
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
    14-Encabezado PIN（2.54mm）
    </summary>

| Alfiler  | tarea   | Descripción                          | Alfiler  | tarea   | Descripción                          |
    :--------: | :---------: | :--------: |  :--------: |  :--------: |  :--------: | 
| 1    | RS485_A      | Señal diferencial RS485 (positiva) | 2    | RS485_B      | Señal diferencial RS485 (negativa) |
| 3    | CAN_L        | CAN Diferencial de autobús bajo             | 4    | CAN_H        | CAN Diferencial de autobús alto            |
| 5    | GND          | Tierra del sistema                        | 6    | GND          | Tierra del sistema (diseño redundante)     |
| 7    | MICIN_P      | Entrada de micrófono positiva (diferencial) | 8    | MICIN_N      | Entrada de micrófono negativa (diferencial) |
| 9    | MICIN_P      | Entrada de micrófono positiva (canal alternativo) | 10   | MICIN_N      | Entrada de micrófono negativa (canal alternativo) |
| 11   | GND          | Tierra de la señal de audio                  | 12   | VBAT_RTC     | Entrada de energía de la batería RTC              |
| 13   | SPK_P        | Salida de altavoz positiva (accionamiento diferencial) | 14   | SPK_N        | Salida de altavoz negativa (unidad diferencial) |

</details>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Recursos de desarrollo   {#development-resources}

### Código fuente del SDK {#sdk-source-code}

<SdkSourceCards model="forge1" />

### Linux mainline y el SDK de ArmSoM {#linux-support}

**Primer arranque** — Elige la imagen de Buildroot de la Forge1 para tarjeta SD o memoria NAND. Ambas usan Linux 6.1. Utiliza el kernel y el árbol de dispositivos del mismo paquete.

**Desarrollo con Linux mainline** — La rama principal de Linux incluye el archivo [`rk3506j-armsom-forge1.dts`](https://github.com/torvalds/linux/blob/master/arch/arm/boot/dts/rockchip/rk3506j-armsom-forge1.dts). Describe los dos controladores Ethernet, la memoria SPI NAND, la interfaz SD y UART0. Comprueba USB, CAN, RS485 y la pantalla con la revisión de la placa y el kernel elegidos.

**Comprobar el sistema en ejecución** — En la terminal de la placa, consulta la versión del kernel, el modelo indicado por el árbol cargado y las interfaces de red. El modelo por sí solo no identifica el origen del kernel. Comprueba la conexión de cada puerto por separado.

```sh
uname -r
cat /proc/device-tree/model && echo
ls /sys/class/net
```

<span id="flash-images" className="armsom-section-anchor" />

### Imagen oficial {#official-image}

ArmSoM organiza sus imágenes oficiales por tablero. En Google Drive, abra `ArmSoM-Forge1/software` para encontrar las Forge1 imágenes. [Guía de flasheo de imágenes](/getting-start/flash-img)

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" className="btn">
  <span>Enlace de Google Drive</span>
</a>

| Logotipo | Imagen del sistema | Descargar |
| :---: | :---: | :---: |
| ![Buildroot](/img/forge/buildroot-logo.png) | **Buildroot por Forge1**<br/>Linux 6.1 imágenes para tarjetas SD o flash NAND. El SDK admite LVGL, RT-Thread 4.1, aplicaciones básicas y multiprocesamiento heterogéneo (AMP), e incluye parches en tiempo real para PREEMPT_RT y Xenomai. | [Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu por Forge1**<br/>Seleccione la imagen Ubuntu para su lanzamiento de la carpeta del producto Forge1 en Google Drive. | [Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Debian](/img/sige/debian12-1.png) | **Debian por Forge1**<br/>Verifique los nombres de archivos en la carpeta del producto Forge1 para conocer las versiones Debian y las variantes de escritorio disponibles. | [Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Sistema de terceros {#third-party-system}

| Logotipo | Descripción | Descargar |
| :---: | :---: | :---: |
| ![Armbian](/img/armbian-logo.png) | **Armbian por Forge1**<br/>Armbian es un marco para crear imágenes Linux para computadoras de placa única. Combina un kernel específico de la placa con una opción de espacio de usuario para producir un sistema de arranque. Las imágenes prediseñadas basadas en Debian o Ubuntu están disponibles para Forge1. | [Armbian Forge1 descargas](https://armbian.com/boards/armsom-forge1) |

### Recursos de hardware  {#hardware-resources}

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Enlace de Google Drive</span>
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

## Manual de usuario   {#user-manual}

<span id="flash-tools" className="armsom-section-anchor" />

### Preparación de herramientas {#tools-preparation}

Prepara la placa ArmSoM-Forge1, elige una fuente de alimentación y reúne el material para el medio de arranque que vas a utilizar.

| Uso | Material necesario |
| --- | --- |
| Alimentación (elige una opción) | Adaptador de CC de 12 V (clavija de 5,5 mm de diámetro exterior y pin central de 2,0 mm en la toma J1) o fuente USB-C de 5 V / 2 A. |
| Arranque desde microSD | Tarjeta microSD (TF) con una imagen del sistema, de al menos 8 GB y clase 10 o superior. Para grabar la imagen, necesitas un ordenador y un lector de tarjetas. |
| Arranque desde el almacenamiento integrado | Utiliza el almacenamiento instalado en la placa. Para grabar una imagen, conecta el ordenador al puerto de programación USB-C de Forge1 con un cable de datos USB-C. |

**Accesorios opcionales**

| Uso | Material necesario |
| --- | --- |
| Depuración por puerto serie | Cable serie USB a TTL para ver el registro de arranque y acceder a la consola. |
| Red cableada | Cable Ethernet para conectar Forge1 a un rúter o conmutador. |

#### Accesorios {#accessories}
Diseñamos el accesorio oficial ArmSoM-Sige​​ para ayudarte a lograr un rendimiento óptimo desde tu computadora.

<div class="cards">
  <a href="./armsom-display-7-hd" class="card-link">
    <div class="card">
      <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-7hd.png')} alt="Card Image"/>
      </div>
      <div class="card-content">
        <h2>Pantalla-7-HD</h2>
        <p>Una pantalla táctil de 7 pulgadas diseñada para proyectos interactivos como sistemas de entretenimiento y paneles de información.</p>
      </div>
    </div>
  </a>
</div>

<span id="doc-section-5" className="armsom-section-anchor" />

### Opciones de grabación {#image-flashing}

<FlashOptions model="forge1" />

<span id="doc-section-6" className="armsom-section-anchor" />

## Pruebas de interfaces y rendimiento {#interface-usage}

Si es la primera vez que utiliza el producto ArmSoM-Forge1, familiarícese con sus interfaces de hardware para comprender mejor el contenido posterior.  

| Interfaz de hardware | [Forge1](./armsom-forge1#hardware-interfaces) |  
|--------------------|-----------------------------------------------|  

### Serie de depuración    {#debug-serial}
Conecte el cable serie USB a TTL como se muestra a continuación:  

![armsom-sige7-debug](/img/sige/armsom-sige7-debug.png)  

<div className="armsom-image-caption">armsom-sige7-depuración</div>


| Forge1 Chapa       | Conexión | Módulo serie |  
|------------------|------------|---------------|  
| **GND** (Pin 6)  | →          | GND           |  
| **TX** (Pin 8)   | →          | RX            |  
| **RX** (Pin 10)  | →          | TX            |  

### Ethernet   {#ethernet}
1. Conecte un extremo de un cable Ethernet al puerto Ethernet del Forge1 y el otro extremo a un enrutador. Asegúrese de que la red esté disponible.  
2. El sistema asignará automáticamente una dirección IP a la interfaz Ethernet a través de DHCP al iniciarse.  
3. Para ver la dirección IP en el sistema Linux de Forge1:  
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

4. Utilice el `ping` comando para verificar la conectividad de la red (presione `Ctrl+C` para salir):  
```bash  
armsom@armsom:~$ ping www.baidu.com
PING www.baidu.com (183.2.172.17): 56 data bytes  
64 bytes from 183.2.172.17: seq=0 ttl=52 time=10.838 ms  
...  
^C  
--- www.baidu.com ping statistics ---  
6 packets transmitted, 6 received, 0% packet loss  
```  

### USB Interfaz   {#usb-interface}
| modelo   | Forge1 |  
|---------|--------|  
| **USB** | 1× Tipo-C (PD y programación), 1× USB 2.0 HOST |  

**Pruebas USB Dispositivos de almacenamiento**  
1. Inserte una unidad flash USB o un disco duro externo en el puerto USB del Forge1.  
2. Verifique la detección con:  
```bash  
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name  
   8        0  122880000 sda  
```  
3. Monte la unidad USB:  
```bash  
armsom@armsom:~$ sudo mount /dev/sda1 /test/
```  
4. Verifique el uso y el punto de montaje:  
```bash  
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /test  
```  

### Audio   {#audio}
**Listar dispositivos de audio**  
```bash  
armsom@armsom:~$ aplay -l
**** List of PLAYBACK Hardware Devices ****  
card 0: rockchiprk730 [rockchip-rk730], device 0: dailink-multicodecs HiFi-0  
```  

**Grabación**  
```bash  
arecord -D hw:0,0 -f S16_LE -t wav -c2 -r 16000 -d 3 t.wav  
```  

**Reproducción**  
```bash  
aplay t.wav  
```  

### RTC   {#rtc}
• Forge1 incluye un **LK8563S RTC IC**.  
• Inserte una batería RTC de 2-pin para alimentar el RTC.  

**Verificar dispositivo RTC**  
```bash  
armsom@armsom:~$ sudo dmesg | grep rtc
[    6.407133] rtc-hym8563 6-0051: registered as rtc0  
```  

**Sincronizar la hora del sistema con RTC**  
```bash  
armsom@armsom:~$ sudo hwclock -r                # Read RTC time
armsom@armsom:~$ sudo hwclock -w                # Write system time to RTC
armsom@armsom:~$ sudo poweroff
```  

**Comprobación posterior a la reconexión**  
Después de volver a conectar la batería del RTC:  
```bash  
armsom@armsom:~$ sudo hwclock -r
2023-11-03 10:35:40.461910+00:00  
armsom@armsom:~$ date
Fri Nov 3 10:36:01 UTC 2023  
```  

### MIPI DSI   {#mipi-dsi}
**Resolución máxima**: 1280x1280@60fps.  

![armsom-forge1-display](/img/forge/armsom-forge1-display.jpg)

<div className="armsom-image-caption">armom-forge1-pantalla</div>


### CAN FD   {#can-fd}
**Listar interfaces de red**  
```bash  
armsom@armsom:~$ ifconfig -a
can0: <NOARP,MTU=16> ...  
```  

**CAN Configuración**  
```bash  
ip link set can0 down  
ip link set can0 type can bitrate 1000000 dbitrate 3000000 fd on  
ip -details link show can0  
ip link set can0 up  
```  

**CAN Pruebas FD**  
• **Enviar marco estándar**:  
  ```bash  
  cansend can0 123##1DEADBEEF  
  ```  
• **Enviar marco extendido**:  
  ```bash  
  cansend can0 00000123##1DEADBEEF  
  ```  
• **Monitorear CAN Mensajes**:  
  ```bash  
  candump can0 &  
  ```  

## Certificado de producto {#product-certificate}

### CE / FCC / RoHS {#ce--fcc--rohs}

## Disponibilidad   {#availability}
el **Forge1** permanecerá en producción hasta al menos **Mayo 2035**.

## Comprar muestras {#purchase-samples}
ArmSoM Sitio web oficial: [https://www.armsom.org/product-page/forge1](https://www.armsom.org/product-page/forge1)

ArmSoM Tienda oficial de AliExpress: [https://aliexpress.com/item/3256807356692995.html](https://aliexpress.com/item/3256807356692995.html) 

ArmSoM Tienda oficial Taobao: [https://item.taobao.com/item.htm?id=895906881225](https://item.taobao.com/item.htm?id=895906881225)

Para OEM y ODM, póngase en contacto con: sales@armsom.org

## ¿Qué dicen los demás sobre el Forge1? {#what-do-others-say-about-the-forge1}

- [CNX](https://www.cnx-software.com/2025/03/26/armsom-forge1-industrial-rockchip-rk3506j-sbc/): $23 ArmSoM Forge1 El SBC industrial funciona con Rockchip RK3506J SoC
- [susfoss](https://news.itsfoss.com/armsom-forge1/): Forge1 de ArmSoM parece una solución versátil para aplicaciones integradas y multimedia
- [laboratorio-de-electrónica](https://www.electronics-lab.com/armsom-forge1-sbc-features-rockchip-rk3506j-soc-with-cortex-a7-m0-cores-for-industrial-and-audio-applications/)：ArmSoM Forge1 Funciones de SBC Rockchip RK3506J SoC con núcleos Cortex-A7/M0 para aplicaciones industriales y de audio
- [chequeo de cuaderno](https://www.notebookcheck.com/Forge1-Neue-IoT-Alternative-zum-Raspberry-Pi-startet-guenstig.986743.0.html)：Forge1: Nueva alternativa IoT para Raspberry Pi iniciada
- [taoofmac](https://taoofmac.com/space/reviews/2025/07/26/2145):El ArmSoM Forge1
- [Platima Tinkers](https://www.youtube.com/watch?v=dwth8_nQvG4): ArmSoM Forge1 y Sige7 - ¡El mejor SBC ARM que he probado!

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
