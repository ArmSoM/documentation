---
title: "ArmSoM Sige1 | RK3528 Documentación de computadora de placa única"
description: "ArmSoM-Sige1 adopta el Rockchip RK3528, un decodificador inteligente de nueva generación y un chip de aplicación multimedia. Se puede utilizar en cajas IPTV/OTT, terminales en la nube y productos convergentes. Es un reproductor 4K de alto rendimiento y bajo consumo con capacidad de decodificación de hasta 4K@60fps y también es compatible con los estándares AVS2 y HDR Vivid."
keywords: [armsom, armsom-sige1, maker kit, rockchip, rk3528 product introduction]
sidebar_label: "Sige1"
sidebar_position: 2
slug: /armsom-sige1
image: /img/sige/sige1-bananer.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Introducción del producto: Sige1 {#product-introduction-sige1}

Conozcamos Sige1 en 5 minutos.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">Descripción general</a><a href="#doc-section-2">Empezando</a><a href="#doc-section-3">Ferretería</a><a href="#doc-section-4">Recursos</a><a href="#doc-section-5">Certificados de producto</a><a href="#doc-section-6">Declaración de suministro</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## Descripción general {#overview}

ArmSoM-Sige1 adopta el Rockchip RK3528, un decodificador inteligente de nueva generación y un chip de aplicación multimedia. Se puede utilizar en cajas IPTV/OTT, terminales en la nube y productos convergentes. Es un reproductor 4K de alto rendimiento y bajo consumo con capacidad de decodificación de hasta 4K@60fps y también es compatible con los estándares AVS2 y HDR Vivid.

![ArmSoM-sige1](/img/sige/sige1-bananer.png)

<div className="armsom-image-caption">ArmSoM-sige1</div>


### Parámetro clave {#key-parameter}

- **SoC**: Rockchip RK3528
- **CPU**: RK3528 Cortex-A53 de cuatro núcleos hasta 2.0GHz
- **GPU**: ARM Mali-450 GPU
- **VPU/Decodificación**:
  - **Decodificación de hardware**: Admite reproducción a 60fps de vídeo de ultra alta definición de 4K con hasta 10 píxeles de bits. Admite estándares de vídeo, incluidos H.265, H.264, AVS2, etc.
  - **Codificación de hardware**: Admite captura de 60fps de vídeo de alta definición de 1080p. Admite codificación H.265 y H.264.
- **RAM**: 1GB / 2GB / 4GB 32 bits LPDDR4x
- **destello**: 0GB / 8GB / 16GB / 32GB / 64GB eMMC
- **WIFI/BT**: IEEE integrado 802.11a/b/g/n/ac/ax WIFI6 y BT5.3 [sin43752](https://www.synaptics.com/products/wireless/syn43752-wi-fi-bluetooth-combo)
- **Voltaje de funcionamiento**: Voltaje de entrada de amplio rango, de 4.5V a 18V (error de voltaje ±5%)
- **Temperatura de funcionamiento**: 0°C a 80°C
- **Sistema operativo**:
  - **Oficialmente apoyado por Rockchip**: Android 9.0_box, Debian11, Buildroot
  - **Soporte de terceros**: Armbian
- **PCB**: Diseño de placa PCB de 6 capas
- **Peso**: 38.9g
- **Dimensiones**: 92mm × 62mm x 14.6mm

<span id="doc-section-2" className="armsom-section-anchor" />

## Empezando {#getting-started}

<a href="#sige-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>✈️</i>
        </div>
        <div class="content">
            <h2>Sige1 Manual de usuario</h2>
            <p>Cómo empezar a utilizar tu Sige</p>
        </div>
    </div>
</a>





<span id="doc-section-3" className="armsom-section-anchor" />

## Ferretería {#hardware}

### Interfaz de hardware {#hardware-interface}

![ArmSoM-Sige1 front & back](/img/sige/sige1-layout.jpg)

<div className="armsom-image-caption">ArmSoM-Sige1 frente &amp; espalda</div>

![ArmSoM-sige7-Metal-shell](/img/sige/sige7-Metal-shell.jpeg)

<div className="armsom-image-caption">ArmSoM-sige7-carcasa-metalica</div>


:::tip

En el Sige1, hay dos interfaces tipo C que parecen idénticas, pero solo una de ellas (ENTRADA DE CC tipo C) sirve como interfaz de entrada de energía.

:::

### Especificaciones de hardware {#hardware-spec}

<details>
    <summary>
        Sige1 Especificaciones de hardware
    </summary>
 
<table>
    <thead>
        <tr>
            <th>categoría</th>
            <th>Parámetros funcionales</th>
        </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th>SOC</th>
            <th><li>RockChip RK3528</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3528 Cortex-A53 de cuatro núcleos</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>ARM Mali-450 GPU</li><li>Admite OpenGL ES 1.1/2.0 y OpenVG.</li></th>
        </tr>
         <tr>
            <th>VPU/códec</th>
            <th><li>Decodificador de vídeo: admite reproducción a 60fps de vídeo de ultra alta definición de 4K con hasta 10 píxeles de bits. Admite los estándares de vídeo H.265, H.264, AVS2, etc.</li><li>codificador de video: admite captura de 60fps de video de alta definición 1080p. Admite codificación H.265 y H.264.</li></th>
        </tr>
        <tr >
            <th>RAM</th>
            <th><li>1GB / 2GB / 4GB 32-bit LPDDR4x, máximo admitido 4GB</li></th>
        </tr>
        <tr >
            <th>destello</th>
            <th><li>0GB / 8GB / 16GB / 32GB / 64GB eMMC</li><li> admite expansión de tarjeta MicroSD</li></th>
        </tr>
         <tr>
            <th>Red</th>
            <th>
                <li>1x 2.5G Puerto Ethernet</li>
                <li>1x puerto Gigabit Ethernet</li>
                <li>IEEE integrado 802.11a/b/g/n/ac/ax WIFI6 y BT5.3 <a href="https://www.synaptics.com/products/wireless/syn43752-wi-fi-bluetooth-combo">sin43752</a></li>
            </th>
        </tr>
        <tr>
            <th>Salida de vídeo</th>
            <th>
                <li>1x HDMI OUT2.0b, soporta 4K@60fps</li>
            </th>
        </tr>
        <tr>
            <th>Audio</th>
            <th>
                <li>1x HDMI salida de audio</li>
                <li>1x Salida de audio HP-OUT</li>
            </th>
        </tr>
        <tr>
            <th>USB Puertos</th>
            <th>
                <li>2x USB2.0, admite modos de alta velocidad (480Mbps), velocidad completa (12Mbps) y baja velocidad (1.5Mbps)</li>
                <li>1x USB Tipo-C 2.0, admite OTG, admite modos de alta velocidad (480Mbps), velocidad completa (12Mbps) y baja velocidad (1.5Mbps)</li>
            </th>
        </tr>
        <tr>
            <th>40-PIN</th>
            <th>
                <li>Compatible con Raspberry Pi 40-PIN GPIO, admite varios accesorios periféricos</li>
                <li>Soporta UART/SPI/I2C/I2S/PWM/5V Potencia/3.3V Potencia</li>
            </th>
        </tr>
        <tr>
            <th>Otros</th>
            <th>
                <li>1x 5V interfaz del ventilador</li>
                <li>1x conector de entrada de batería para chip RTC de bajo consumo HYM8563TS</li>
                <li>2x luces LED, la luz verde comienza a parpadear cuando el sistema es normal, la luz roja es controlada por el usuario</li>
            </th>
        </tr>
        <tr>
            <th>poder</th>
            <th>
                <li>Admite USB Tipo-C, 5V/2.5A,12V/2A</li>
            </th>
        </tr>
        <tr>
            <th>Botones</th>
            <th>
                <li>1x Botón de reinicio, admite reinicio</li>
                <li>1x Botón Maskrom, admite el ingreso al modo de grabación de Maskrom</li>
            </th>
        </tr>
        <tr>
            <th>Sistema</th>
            <th>
                <li>Compatible oficialmente con Rockchip: Android 9.0_box, Debian11, Buildroot</li>
                <li>Soporte de terceros: Armbian, Istoreos</li>
            </th>
        </tr>
        <tr>
            <th>Dimensiones</th>
            <th>
                <li>92 mm x 62mm</li>
            </th>
        </tr>
        <tr>
            <th>Temperatura de funcionamiento</th>
            <th>
                <li>0℃ ~ 80℃</li>
            </th>
        </tr>
    </tbody>
</table>
</details>

<details>
    <summary>
       Comparación de especificaciones para Sige7/5/3/1
    </summary>

|        | Sige7  | Sige5 | Sige3 |Sige1 |
| --------- | ----- | --- |--- | --- | 
| Proceso de SoC | 8nm | 8nm | 22nm | 28nm |  
| CPU | Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz y Cortex-A55 x4 @1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz y Cortex-A53 x4 @1.8GHz  | Rockchip RK3568B2 <br/> Corteza-A55 x4 @2GHz | Rockchip RK3528 <br/> Corteza-A53 x4 @2GHz | 
| GPU | BRAZO Mali-G610 MP4  | GPU ARM Mali G52 MC3 | Armar Mali‑G52‑2EE | ARM Mali-450 GPU |
| NPU | 6TOPS@INT8(3 Núcleo NPU)  | 6TOPS@INT8(2 Núcleo NPU) | 1TOP@INT8 | - |
| RAM | 4GB/8GB/16GB/32GB 64-bit LPDDR4x | 4/8/16GB 32-bit LPDDR4x | 2/4GB 32-bit LPDDR4x |  2/4GB 32-bit LPDDR4x|
| eMMC| 64GB/128GB eMMC | 32/128GB eMMC| 32GB eMMC | 8 eMMC |
| Tarjeta TF | Ranura Molex, versión de especificaciones 2.x/3.x/4.x(SDSC/SDHC/SDXC)| si| si |   si|
| Salida | 1x HDMI 2.1, soporta 8K@60fps <br/> 1x MIPI DSI hasta 4K@60fps <br/> 1x DP 1.4 hasta 8K@30fps | 1x HDMI 2.1, soporta 4K@120fps <br/> 1x MIPI DSI, hasta 2K@60fps <br/>  1x DP1.4, hasta 4K@120fps | 1x MIPI DSI hasta 2K@60fps <br/> 1x HDMI OUT2.0, admite 4K@60fps |  1x HDMI OUT2.0b, soporta 4K@60fps|
| Decodificador |  8K@60fps H.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8|  H.264, H.265, VP9, AV1 y AVS2, etc. hasta 8K@30fps or4K@120fps| 4KP60 H.265/H.264/VP9  |  H.265, H.264, AVS2 4K@60fps|
| Codificador | 8K@30fps H.265 / H.264| H.264 y H.265 hasta 4K@60fps| 1080P60 H.264/H.265 | H.264 y H.265 arriba to1080@60fps|
| wifi | Módulo AP6275P Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO con RSDB | Módulo SYN43752 Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO con RSDB |   Módulo SYN43752 Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO con RSDB | Módulo SYN43752 Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO con RSDB|
| PCIE | PCIe 3.0 4-carriles <br/> M.2 Clave M 2280 NVMe SSD compatible | PCIe 2.1 1-carriles <br/> M.2 Clave M 2280 NVMe SSD compatible | PCIe 3.0 2-carriles <br/> M.2 Clave M 2280 NVMe SSD compatible |  - |
| Ethernet | 2x 2.5G Ethernet |   2x Gigabit Ethernet| Gigabit Ethernet y 2.5G Ethernet| Gigabit Ethernet y 2.5G Ethernet|
| USB Anfitrión | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 1x USB 3.0 & 1x USB 2.0  | 2x USB 2.0|
| USB-C | 1x USB-C Conector de alimentación y 1x USB Tipo-C 3.0（DP1.4/OTG） | 1x USB-C Conector de alimentación y 1x USB Tipo-C 3.0（DP1.4/OTG）| 1x USB-C Conector de alimentación y 1x USB3.0 OTG |  1x USB-C Conector de alimentación y 1x USB2.0 OTG|
| MIPI CSI/DSI | 2x 4-carril MIPI CSI <br/> 1x 4-carril MIPI DSI | 2x 4-carril MIPI CSI <br/> 1x 4-carril MIPI DSI | 1x 4-carril MIPI CSI <br/> 1x 4-carril MIPI DSI  |   -|
| 40-Encabezado PIN| si | si | si | si |
| LED | 2x LED | 2x LED |2x LED |  2x LED|
|Dimensiones del tablero| 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm |

</details>

### RK3528 Diagrama de bloques {#rk3528-block-diagram}

<details>
    <summary>
        RK3528 Diagrama de bloques
    </summary>
    <img
  src="/img/sige/rk3528.png"
  alt="rk3528 block diagram"
  className="session-details-live-video"/>
</details>

### Definiciones de pines de hardware {#hardware-pin-definitions}

<details id="board-40pin">
    <summary>
        40-encabezado PIN
    </summary>


![ArmSoM SIGE1 40Pin](/img/board-pinouts/sige1-40pin.svg)

[Abrir pinout de tamaño completo](/img/board-pinouts/sige1-40pin.svg)

Comprobado con el esquema V1.0. Los números en el diagrama son pines físicos. NC significa no conectado; DNP significa no poblado. Las funciones alternativas requieren una configuración del sistema coincidente; Los números GPIO heredados no son desplazamientos de línea Linux gpiochip. El pin 38 llega a GPIO4_B4 a través de R3116, que no está poblado de forma predeterminada, y comparte su red con el pin 23. No es un GPIO disponible de forma predeterminada.

<div className='gpio_style'>

| GPIO número (heredado) | Función | Pin físico | Pin físico | Función | GPIO número (heredado) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| — | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V | — |
| 130 | I2C1_SDA_M0 / UART3_RTSN / I2S1_SDI3 / GPIO4_A2 | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V | — |
| 131 | I2C1_SCL_M0 / UART3_CTSN / I2S1_SDI2 / GPIO4_A3 | <div className='green'>5</div> | <div className='black'>6</div> | GND | — |
| 1 | REF_CLK_OUT_M0 / GPIO0_A1 | <div className='green'>7</div> | <div className='green'>8</div> | UART0_TX_M0 / JTAG_MCU_TCK_M1 / JTAG_CPU_TCK_M1 / GPIO4_D0 | 152 |
| — | GND | <div className='black'>9</div> | <div className='green'>10</div> | UART0_RX_M0 / JTAG_MCU_TMS_M1 / JTAG_CPU_TMS_M1 / GPIO4_C7 | 151 |
| 0 | GPIO0_A0 | <div className='green'>11</div> | <div className='green'>12</div> | I2S1_SCLK / UART1_RTSN / GPIO4_A5 | 133 |
| — | NC | <div className='black'>13</div> | <div className='black'>14</div> | GND | — |
| — | NC | <div className='black'>15</div> | <div className='black'>16</div> | NC | — |
| — | +3.3V | <div className='red'>17</div> | <div className='black'>18</div> | NC | — |
| 138 | SPI0_MOSI / PDM_SDI0 / I2S1_SDO3 / GPIO4_B2 | <div className='green'>19</div> | <div className='black'>20</div> | GND | — |
| 139 | SPI0_MISO / PDM_SDI2 / I2S1_SDI1 / GPIO4_B3 | <div className='green'>21</div> | <div className='black'>22</div> | NC | — |
| 140 | SPI0_CLK / I2S1_SDI0 / GPIO4_B4 | <div className='green'>23</div> | <div className='green'>24</div> | SPI0_CSN0 / PWR_CTRL1 / GPIO4_B6 | 142 |
| — | GND | <div className='black'>25</div> | <div className='green'>26</div> | PWM6_M0 / SPI0_CSN1 / PDM_SDI3 / GPIO4_C1 | 145 |
| 147 | I2C0_SDA_M0 / PWM0_M0 / GPU_AVS / GPIO4_C3 | <div className='green'>27</div> | <div className='green'>28</div> | ARM_AVS / PWM1_M0 / I2C0_SCL_M0 / GPIO4_C4 | 148 |
| — | NC | <div className='black'>29</div> | <div className='black'>30</div> | GND | — |
| — | NC | <div className='black'>31</div> | <div className='green'>32</div> | GPIO4_C0 / PWM5_M0 / FEPHY_LED_LINK_M0 / UART3_TX_M1 | 144 |
| 143 | GPIO4_B7 / PWM4_M0 / FEPHY_LED_SPD_M0 / UART3_RX_M1 | <div className='green'>33</div> | <div className='black'>34</div> | GND | — |
| 134 | UART1_TX_M0 / I2S1_LRCK / GPIO4_A6 | <div className='green'>35</div> | <div className='black'>36</div> | NC | — |
| — | NC | <div className='black'>37</div> | <div className='green'>38</div> | DNP R3116 / GPIO4_B4 / SPI0_CLK / I2S1_SDI0 | 140 |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | GPIO4_A7 / UART1_RX_M0 / I2S1_SDO0 | 135 |

</div>
</details>

<details>
    <summary>
        FAN
    </summary>

0.8mm conector(CON3102)

|Alfiler |tarea |   Descripción |
 :--------: | :---------: | :--------: | 
|1    | VCC_5V0 | 5V Potencia de salida |
|2    | GND | GND |
|3    | PWM | PWM controlar |
</details>

<details>
    <summary>
        HPOUT
    </summary>

0.8mm conector(CON3101)

|Alfiler        | tarea  | Descripción|
 :--------: | :---------: | :--------: | 
|1          | AOR         | canal derecho      |
|2          | AOL         | canal izquierdo      |
|3          | GND         | GND          |
</details>

<details>
    <summary>
        VRTC
    </summary>

0.8mm conector(CON2200)

|Alfiler        | tarea  | Descripción|
 :--------: | :---------: | :--------: | 
|1          | +         | Polo positivo      |
|2          | -         | polo negativo    |
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

## Recursos {#resources}

### Código fuente {#source-code}

<div class="cards">
    <a href="https://github.com/armbian/build" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📚</i>
            </div>
            <div class="content">
                <h2>Armbian </h2>
                <p>Armbian Linux construir marco</p>
            </div>
        </div>
    </a>

<a href="https://github.com/ArmSoM/rockchip-kernel" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📗</i>
        </div>
        <div class="content">
            <h2>Sige1 núcleo</h2>
            <p>Mejorado Rockchip Linux</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/u-boot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>Sige1 arranque</h2>
            <p>ArmSoM/u-boot</p>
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
| ![Debian 11](/img/sige/debian11-1.png) | **Debian 11 para Sige1:** <br/>Debian 11 (Bullseye) imágenes del sistema. Abra la carpeta del producto correspondiente en la unidad compartida; Las versiones disponibles y las variantes de escritorio se enumeran allí. | [Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android9-box](/img/sige/Android9-box-1.png) | **Caja Android9 para Sige1:** <br/>La versión Android 9 Box es un sistema operativo Android diseñado específicamente para TV Box. Se basa en Android 9 Pie y se centra en optimizar la experiencia del usuario y el rendimiento para dispositivos de pantalla grande. | [Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)      |

### Sistema de terceros   {#third-party-system}

| logotipo  | Descripción  | Descargar|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian para Sige1:** <br/>  Armbian es un marco de compilación informática que permite a los usuarios crear imágenes listas para usar con núcleos funcionales en configuraciones de espacio de usuario variables para varias computadoras de placa única. Proporciona varias imágenes prediseñadas para algunas placas compatibles. Suelen tener sabores Debian o Ubuntu. | [imagen armbiana](https://armbian.com/boards/armsom-sige1)     |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **ubuntu-rockchip para Sige1:** <br/> Este proyecto tiene como objetivo proporcionar una experiencia Ubuntu predeterminada para dispositivos Rockchip RK3588. Comience hoy con una imagen de servidor o escritorio Ubuntu para un entorno familiar. | [imagen de ubuntu-rockchip](https://github.com/Joshua-Riek/ubuntu-rockchip/releases)      |
|[liderar](https://github.com/coolsnowwolf/lede) | **liderado por Sige1:** <br/>lede es un sistema integrado Linux altamente modular y automatizado con potentes componentes de red y escalabilidad. |[Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |

### Recursos de hardware  {#hardware-resources}

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>Sige1 SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Sige1 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>Sige1 SMD</h2>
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
<a href="https://www.printables.com/model/1234582-armsom-sige7-case" class="card-link">
    <div class="card">
        <div class="icon">
            <i>💡</i>
        </div>
        <div class="content">
            <h2>Caso 3D</h2>
        </div>
    </div>
</a>
</div>

<span id="doc-section-5" className="armsom-section-anchor" />

## Certificados de producto {#product-certificates}

<span id="doc-section-6" className="armsom-section-anchor" />

## Declaración de suministro {#supply-statement}

El ArmSoM-Sige1 se producirá al menos hasta el 2034 de agosto.

## Accesorios {#accessories}

Los accesorios oficiales diseñados para el ArmSoM-Sige están destinados a ayudarte a lograr un rendimiento óptimo de tu computadora.

<div class="cards cards--two-column">
<a href="./armsom-camera-module1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-camera-module1-real.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Módulo de cámara 1</h2>
        <p>El módulo de cámara 1, compatible con el sensor OV13850, es un módulo de cámara de bajo consumo.</p>
    </div>
</div>
</a>
<a href="./armsom-display-10-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-10hd.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Pantalla-10-HD</h2>
        <p>Una pantalla táctil de 10.1 pulgadas, ideal para proyectos interactivos como sistemas de entretenimiento y paneles de información.</p>
    </div>
</div>
</a>
<a href="./sige-diy-case1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/sige-diy-case.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Estuche DIY Sige 1</h2>
        <p>Al combinar una construcción de alta calidad con un diseño limpio y minimalista, la carcasa de metal agrega un toque premium.</p>
    </div>
</div>
</a>
<a href="./sige-active-cooling-kit#sige-blower" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/sige-active-cooling-fan-real.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Kit de refrigeración activa</h2>
        <p>El kit de refrigeración activa garantiza que Sige funcione sin problemas incluso durante las tareas más exigentes.</p>
    </div>
</div>
</a>
</div>

[0.8mm Conectores](https://item.taobao.com/item.htm?id=742624228081)

## Comprar muestras {#purchase-samples}
ArmSoM Sitio web oficial: [https://www.armsom.org/product-page/Sige1](https://www.armsom.org/product-page/Sige1)

ArmSoM Tienda oficial de AliExpress: [https://aliexpress.com/item/3256807356692995.html](https://aliexpress.com/item/3256807356692995.html) 

ArmSoM Tienda oficial Taobao: [https://item.taobao.com/item.htm?id=824590173298](https://item.taobao.com/item.htm?id=824590173298)

Para OEM y ODM, póngase en contacto con: sales@armsom.org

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

:::danger [Gestión del calor]

Sin medidas de enfriamiento efectivas, la temperatura de la superficie del chip principal puede exceder los 60 grados. Al manipular el dispositivo, evite el contacto directo con el SoC y los inductores de potencia circundantes para evitar quemaduras. Asegúrese de que el ambiente esté bien ventilado durante el funcionamiento para evitar la acumulación de calor localizada, que podría provocar un sobrecalentamiento. Además, no coloque el dispositivo bajo la luz solar directa. Se recomienda elegir entre el oficial [ventilador de refrigeración](./sige-active-cooling-kit), [disipador de calor](./sige-diy-case1)o kits de refrigeración de terceros basados en condiciones de uso específicas para garantizar un rendimiento de refrigeración óptimo.

:::

<!-- SIGE_MANUAL_START -->
<span id="sige-manual" />

:::note

A continuación se incluye el manual completo de la familia Sige. Las interfaces varían según el modelo; utilice las especificaciones de hardware en esta página para seleccionar las secciones correspondientes. Se conservan las etiquetas y ejemplos originales del modelo.

:::

## Sige1 Manual de usuario {#sige-manual-sige-family-user-manual}

El manual de usuario de Sige ayuda a los usuarios a comprender el uso básico de los productos Sige y los preparativos necesarios para comenzar a usar su ArmSoM-Sige🚀

<details>
    <summary>
       Comparación de especificaciones para Sige7/5/3/1
    </summary>

|        | Sige7  | Sige5 | Sige3 |Sige1 |
| --------- | ----- | --- |--- | --- | 
| Proceso de SoC | 8nm | 8nm | 22nm | 28nm |  
| CPU | Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz y Cortex-A55 x4 @1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz y Cortex-A53 x4 @1.8GHz  | Rockchip RK3568B2 <br/> Corteza-A55 x4 @2GHz | Rockchip RK3528 <br/> Corteza-A53 x4 @2GHz | 
| GPU | BRAZO Mali-G610 MP4  | GPU ARM Mali G52 MC3 | Armar Mali‑G52‑2EE | ARM Mali-450 GPU |
| NPU | 6TOPS@INT8(3 Núcleo NPU)  | 6TOPS@INT8(2 Núcleo NPU) | 1TOP@INT8 | - |
| RAM | 4GB/8GB/16GB/32GB 64-bit LPDDR4x | 4/8/16GB 32-bit LPDDR4x | 2/4GB 32-bit LPDDR4x |  2/4GB 32-bit LPDDR4x|
| eMMC| 64GB/128GB eMMC | 32/128GB eMMC| 32GB eMMC | 8 eMMC |
| Tarjeta TF | Ranura Molex, versión de especificaciones 2.x/3.x/4.x(SDSC/SDHC/SDXC)| si| si |   si|
| Salida | 1x HDMI 2.1, soporta 8K@60fps <br/> 1x MIPI DSI hasta 4K@60fps <br/> 1x DP 1.4 hasta 8K@30fps | 1x HDMI 2.1, soporta 4K@120fps <br/> 1x MIPI DSI, hasta 2K@60fps <br/>  1x DP1.4, hasta 4K@120fps | 1x MIPI DSI hasta 2K@60fps <br/> 1x HDMI OUT2.0, admite 4K@60fps |  1x HDMI OUT2.0b, soporta 4K@60fps|
| Decodificador |  8K@60fps H.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8|  H.264, H.265, VP9, AV1 y AVS2, etc. hasta 8K@30fps or4K@120fps| 4KP60 H.265/H.264/VP9  |  H.265, H.264, AVS2 4K@60fps|
| Codificador | 8K@30fps H.265 / H.264| H.264 y H.265 hasta 4K@60fps| 1080P60 H.264/H.265 | H.264 y H.265 arriba to1080@60fps|
| wifi | Módulo AP6275P Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO con RSDB | Módulo SYN43752 Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO con RSDB |   Módulo SYN43752 Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO con RSDB | Módulo SYN43752 Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO con RSDB|
| PCIE | PCIe 3.0 4-carriles <br/> M.2 Clave M 2280 NVMe SSD compatible | PCIe 2.1 1-carriles <br/> M.2 Clave M 2280 NVMe SSD compatible | PCIe 3.0 2-carriles <br/> M.2 Clave M 2280 NVMe SSD compatible |  - |
| Ethernet | 2x 2.5G Ethernet |   2x Gigabit Ethernet| Gigabit Ethernet y 2.5G Ethernet| Gigabit Ethernet y 2.5G Ethernet|
| USB Anfitrión | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 1x USB 3.0 & 1x USB 2.0  | 2x USB 2.0|
| USB-C | 1x USB-C Conector de alimentación y 1x USB Tipo-C 3.0（DP1.4/OTG） | 1x USB-C Conector de alimentación y 1x USB Tipo-C 3.0（DP1.4/OTG）| 1x USB-C Conector de alimentación y 1x USB3.0 OTG |  1x USB-C Conector de alimentación y 1x USB2.0 OTG|
| MIPI CSI/DSI | 2x 4-carril MIPI CSI <br/> 1x 4-carril MIPI DSI | 2x 4-carril MIPI CSI <br/> 1x 4-carril MIPI DSI | 1x 4-carril MIPI CSI <br/> 1x 4-carril MIPI DSI  |   -|
| 40-Encabezado PIN| si | si | si | si |
| LED | 2x LED | 2x LED |2x LED |  2x LED|
|Dimensiones del tablero| 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm |

</details>

<!-- ## Comparison of Sige7/5 and RPI5 Specifications
|        | Sige7  | Sige5 | Raspberry Pi5 |
| --------- | ----- | --- |--- | 
| SoC Process | 8nm | 8nm | 16nm |
| CPU | Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz and Cortex-A55 x4 @1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz and Cortex-A53 x4 @1.8GHz  | BCM2712 Cortex-A76x4 @2.4GHz |
| GPU | ARM Mali-G610 MP4  | ARM Mali G52 MC3 GPU |VideoCore VII GPU @ 800 MHz| 
| NPU | 6TOPS@INT8(3 NPU core)  | 6TOPS@INT8(2 NPU core) | - |
| RAM | 4GB/8GB/16GB/32GB 64-bit LPDDR4x | 4/8/16GB 32-bit LPDDR4x | 1/2/4/8 GB LPDDR4X-4267 SDRAM |
| eMMC| 64GB/128GB eMMC | 32/128GB eMMC | - | 
| TF Card | Molex Slot, Spec Version 2.x/3.x/4.x(SDSC/SDHC/SDXC)| Yes| Yes|
| Output | 1x HDMI 2.1, supports 8K@60fps <br/> 1x MIPI DSI up to 4K@60fps <br/> 1x DP 1.4 up to 8K@30fps | 1x HDMI 2.1, supports 4K@120fps <br/> 1x MIPI DSI, up to 2K@60fps <br/>  1x DP1.4, up to 4K@120fps | Dual 4kp60 HDMI display output|
| Decoder |  8K@60fps H.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8|  H.264, H.265, VP9, AV1 and AVS2 etc. up to 8K@30fps or4K@120fps| 4kp60 HEVC decoder|
| Encoder | 8K@30fps H.265 / H.264| H.264 and H.265 up to 4K@60fps| - |
| Wi-Fi | AP6275P Wi-Fi 6 Module <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO with RSDB | SYN43752 Wi-Fi 6 Module <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO with RSDB | Dual-band 802.11ac Wi-Fi 5|
| PCIE | PCIe 3.0 4-lanes <br/> M.2 Key M 2280 NVMe SSD Supported | - | 
| Ethernet | 2x 2.5G Ethernet | 2x Gigabit Ethernet| Gigabit Ethernet|
| USB Host | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 2× USB 3.0 (capable of simultaneous full throughput) <br/> 2× USB 2.0 |
| USB-C | 1x USB-C Power jack & 1x USB Type-C 3.0（DP1.4/OTG） | 1x USB-C Power jack & 1x USB Type-C 3.0（DP1.4/OTG） | 1x USB-C Power jack | 
| MIPI CSI/DSI | 2x 4-lane MIPI CSI <br/> 1x 4-lane MIPI DSI | 2x 4-lane MIPI CSI <br/> 1x 4-lane MIPI DSI | Dual 4-lane MIPI CSI/DSI transceivers |
| 40-PIN Header| yes | yes | yes | 
| LEDs | 2x LEDs | 2x LEDs | - | 2x LEDs|
|Board Dimensions| 92mm × 62mm | 92mm × 62mm | 85.0 x 56.0 mm |  -->

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#sige-manual-doc-section-1">Empezando</a><a href="#sige-manual-doc-section-2">Imagen parpadeante</a><a href="#sige-manual-doc-section-3">Uso de la interfaz</a><a href="#sige-manual-doc-section-4">CPU/GPU/NPU/DDR</a></nav>

<span id="sige-manual-doc-section-1" className="armsom-section-anchor" />

### Empezando {#sige-manual-getting-started}

Antes de comenzar a utilizar el producto ArmSoM-Sige, prepare los siguientes elementos:

#### Herramientas necesarias {#sige-manual-tools-required}
* Fuente de alimentación
* Instalación del sistema (elija uno):
  * Arranque eMMC integrado
    * USB Cable tipo C para escribir imágenes en la serie Sige desde el puerto Typec, necesita un cable de datos tipo C para conectar la serie Sige y la PC.
  * Arranque de tarjeta MicroSD/tarjeta TF
    * Tarjeta MicroSD/tarjeta TF, Clase 10 o superior, con al menos 8GB SDHC y un lector de tarjetas
    * El equipo ArmSoM ha probado y verificado las siguientes tarjetas TF de alta velocidad:
      * SanDisk 32GB TF (MicroSD) (recomendado para desarrolladores)
      * SanDisk 32GB TF (MicroSD) para cámaras de tablero y tarjeta de almacenamiento dedicada para monitoreo de seguridad (recomendada para operación a largo plazo)
      * SanDisk TF 8Clase G 10 microSD
      * SanDisk TF 128G Clase 10 microSD XC TF 128G 48MB/S

Puede configurar Sige como una computadora interactiva con un escritorio o como una computadora sin cabeza accesible solo a través de la red. Para configurar Sige como una computadora sin cabeza, configure el nombre de host, la cuenta de usuario, la conexión de red y SSH durante la instalación inicial del sistema operativo. Si deseas utilizar Sige directamente, necesitarás los siguientes accesorios adicionales:

**Accesorios opcionales**
* Teclado y ratón
* HDMI Monitor y HDMI Cable
* cable ethernet
* Módulo de cámara
  * Recomendado: [módulo de cámara 1](./armsom-camera-module1) módulo.
* Pantalla LCD
  * Recomendado: [Pantalla 10 HD](./armsom-display-10-hd).
* Cable de audio, toma vertical 0.8mm.
* Batería RTC, 0.8mm toma vertical.
* Ventilador, 0.8mm toma vertical.

#### Fuente de alimentación {#sige-manual-power-supply}

La siguiente tabla muestra las especificaciones de energía necesarias para alimentar la serie ArmSoM-Sige. Puede utilizar cualquier fuente de alimentación de alta calidad que proporcione el modo de alimentación correcto.

| modelo    | Potencia recomendada (voltaje/corriente) | Modo de energía |
| -------- | ---------------------------------- | ---------- |
| Sige7    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-PD     |
| Sige5    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-PD     |
| Sige3    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-PD     |
| Sige1    | 5V/2.5A, 12V/2A                    | No-PD     |

Inserte la fuente de alimentación en el puerto denominado "DCIN". ¡Asegúrese de utilizar el puerto correcto!

<span id="sige-manual-doc-section-2" className="armsom-section-anchor" />

### Imagen parpadeante {#sige-manual-image-flashing}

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

<span id="sige-manual-doc-section-3" className="armsom-section-anchor" />

### Uso de la interfaz {#sige-manual-interface-usage}

Si está utilizando los productos ArmSoM-Sige por primera vez, familiarícese con las interfaces de hardware de cada producto para comprender mejor el siguiente contenido.

| Interfaz de hardware | [Sige7](./armsom-sige7#hardware-interface) | [Sige5](./armsom-sige5#hardware-interface) | [Sige1](./armsom-sige1#hardware-interface) |
| ------------------ | ------------------------------------------ | ----------------------------------------- | ----------------------------------------- |

#### Puerto serie de depuración {#sige-manual-debug-serial-port}

Conecte el USB al cable serie TTL de la siguiente manera:

![armsom-sige7-debug](/img/sige/armsom-sige7-debug.png)

<div className="armsom-image-caption">armsom-sige7-depuración</div>


| Sige7/5/3/1       | Conexión | Módulo serie |
| ----------------- | ---------- | ------------- |
| **GND** (alfiler 6)   | --->       | GND           |
| **TX** (alfiler 8)    | --->       | RX            |
| **RX** (alfiler 10)   | --->       | TX            |

#### Puerto Ethernet {#sige-manual-ethernet-port}

1. Primero, conecta un extremo del cable de red al puerto Ethernet del ArmSoM-SigeX y conecta el otro extremo a un enrutador. Asegúrese de que la red sea funcional.
2. Después de que se inicie el sistema, asignará automáticamente una dirección IP al puerto Ethernet a través de DHCP sin ninguna configuración adicional.
3. Para verificar la dirección IP en el sistema ArmSoM-SigeX Linux, use el siguiente comando:

```bash
armsom@armsom-sige7:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host
       valid_lft forever preferred_lft forever
2: enP4p65s0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether c6:9c:b0:7e:2b:1f brd ff:ff:ff:ff:ff:ff permaddr aa:a6:84:1b:0d:21
    inet 192.168.10.54/24 brd 192.168.10.255 scope global dynamic noprefixroute enP4p65s0
       valid_lft 86221sec preferred_lft 86221sec
    inet6 fe80::5bb0:d96f:926d:b334/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
3: enP2p33s0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether be:ed:22:01:47:d9 brd ff:ff:ff:ff:ff:ff permaddr a2:fb:fa:79:de:fb
4: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state DORMANT group default qlen 1000
    link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
```

Hay tres formas de comprobar la dirección IP de ArmSoM-SigeX después de su inicio:

- Conecte un monitor HDMI, inicie sesión en el sistema y use el comando de terminal `ip a` para ver la dirección IP.
- Utilice el [depurar puerto serie](#sige-manual-debug-serial-port) terminal e ingrese el `ip a` comando para verificar la dirección IP.
- Si ni el puerto serie de depuración ni el monitor HDMI están disponibles, puede verificar la dirección IP del puerto Ethernet ArmSoM-SigeX a través de la interfaz de administración del enrutador. Sin embargo, es posible que este método a veces no muestre la dirección IP ArmSoM-SigeX. Si no puede verlo, intente los siguientes pasos de solución de problemas:
  - Compruebe si el sistema Linux se ha iniciado correctamente. Si la luz verde del ArmSoM-SigeX está fija, generalmente significa que el sistema se ha iniciado correctamente; Si solo está encendida la luz roja, el sistema no se ha iniciado correctamente.
  - Asegúrese de que el cable de red esté bien conectado o pruebe con un cable diferente.
  - Intente utilizar un enrutador diferente. Los problemas comunes con los enrutadores incluyen la imposibilidad de asignar direcciones IP o asignarlas correctamente pero no mostrarlas en la interfaz del enrutador.
  - Si no hay un enrutador alternativo disponible, use un monitor HDMI o el puerto serie de depuración para verificar la dirección IP.

:::tip

Tenga en cuenta que DHCP asigna automáticamente una dirección IP al ArmSoM-SigeX no requiere configuración adicional.

:::

4. Utilice el `ping` herramienta para comprobar la conectividad de la red.

El comando para probar la conectividad de la red se muestra a continuación. Puedes detener el `ping` comando con el atajo Ctrl+C.

```bash
armsom@armsom-sige7:~$ ping www.baidu.com
PING www.a.shifen.com (183.2.172.185): 56 data bytes
64 bytes from 183.2.172.185: icmp_seq=0 ttl=53 time=8.370 ms
64 bytes from 183.2.172.185: icmp_seq=1 ttl=53 time=8.917 ms
64 bytes from 183.2.172.185: icmp_seq=2 ttl=53 time=8.511 ms
64 bytes from 183.2.172.185: icmp_seq=3 ttl=53 time=8.673 ms
^C
--- www.a.shifen.com ping statistics ---
4 packets transmitted, 4 packets received, 0% packet loss
round-trip min/avg/max/stddev = 8.370/8.618/8.917/0.203 ms
```

#### WIFI {#sige-manual-wifi}

Los productos de la serie ArmSoM-Sige vienen con un módulo WIFI integrado, por lo que no hay necesidad de dispositivos de red externos. Ellos usan un [antena estándar de 4generación](https://www.armsom.org/product-page/sige7-metal-shell).

**Conexión a WIFI a través de la línea de comando en la imagen del servidor**

1. Primero, inicie sesión en el sistema Linux utilizando uno de los siguientes métodos:
   - Si el ArmSoM-SigeX está conectado a un cable de red, podrá iniciar sesión de forma remota mediante SSH.
   - Si el ArmSoM-SigeX está conectado a través de un puerto serie de depuración, utilice un terminal serie para iniciar sesión en el sistema Linux.
   - Si el ArmSoM-SigeX está conectado a un monitor HDMI, puede iniciar sesión en el sistema Linux a través de la pantalla HDMI.

2. Utilice el `nmcli dev wifi` comando para buscar puntos de acceso WIFI disponibles:

   ```bash
   # 1. Enable WIFI
   armsom@armsom-sige:/# nmcli r wifi on
   # 2. Scan for WIFI
   armsom@armsom-sige:/# nmcli dev wifi
   # 3. Connect to a WIFI network
   armsom@armsom-sige:/# nmcli dev wifi connect "wifi_name" password "wifi_password"
   ```

   ![wifi-nmcli-scan](/img/general-tutorial/wifi-nmcli-scan.png)

3. Utilice el `nmcli` comando para conectarse al WIFI escaneado:

   - Reemplazar `wifi_name` con el nombre del punto de acceso WIFI al que desea conectarse.
   - Reemplazar `wifi_password` con la contraseña del punto de acceso WIFI.

   ```bash
   armsom@armsom-sige7:~$ nmcli dev wifi connect "ydtx_5G" password "ydtx123456"
   Device 'wlan0' successfully activated with "wlan0b6d10bba-e1d5-4b6d-a17f-7d5ab44bbb6f".
   ```

4. Utilice el `ip addr show wlan0` comando para ver la dirección IP WIFI:

   ```bash
   armsom@armsom-sige7:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86321sec preferred_lft 86321sec
       inet6 fe80::850d:3119:e0:afa3/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

5. Utilice el `ping` comando para probar la conectividad de la red WIFI. Puedes interrumpir el `ping` Comando con el atajo Ctrl+C:

   ```bash
   armsom@armsom-sige7:~$ ping www.baidu.com
   PING www.a.shifen.com (183.2.172.185): 56 data bytes
   64 bytes from 183.2.172.185: icmp_seq=0 ttl=53 time=8.370 ms
   64 bytes from 183.2.172.185: icmp_seq=1 ttl=53 time=8.917 ms
   64 bytes from 183.2.172.185: icmp_seq=2 ttl=53 time=8.511 ms
   64 bytes from 183.2.172.185: icmp_seq=3 ttl=53 time=8.673 ms
   ^C
   --- www.a.shifen.com ping statistics ---
   4 packets transmitted, 4 packets received, 0% packet loss
   round-trip min/avg/max/stddev = 8.370/8.618/8.917/0.203 ms
   ```

**Conexión a WIFI a través de GUI en la imagen del servidor**

1. Inicie sesión en el sistema Linux utilizando uno de los siguientes métodos:
   - Si la placa de desarrollo está conectada a un cable de red, puede iniciar sesión de forma remota a través de SSH.
   - Si la placa de desarrollo está conectada a través de un puerto serie de depuración, use un terminal serie para iniciar sesión en el sistema Linux (use MobaXterm para el software serie, ya que minicom no puede mostrar la interfaz gráfica).
   - Si la placa de desarrollo está conectada a un monitor HDMI, inicie sesión en el sistema Linux a través de la pantalla HDMI.

2. Introduzca el `nmtui` comando en la terminal para abrir la interfaz de conexión WIFI:

   ![wifi-nmcli](/img/general-tutorial/wifi-nmcli.png)

   ```bash
   armsom@armsom-sige7:~$ nmtui
   ```

3. Seleccione "Activar una conexión" y presione Enter:

   ![wifi-nmcli-connect](/img/general-tutorial/wifi-nmcli-connect.png)

4. Elija el punto de acceso WIFI al que desea conectarse e ingrese la contraseña. Después de una conexión exitosa, aparecerá un asterisco “*” junto al nombre del WIFI conectado:

   ![wifi-nmcli-success](/img/general-tutorial/wifi-nmcli-success.png)

5. Utilice el `ip addr show wlan0` comando para ver la dirección IP WIFI:

   ```bash
   armsom@armsom-sige7:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86316sec preferred_lft 86316sec
       inet6 fe80::a422:3494:3147:92d/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

6. Utilice el `ping` comando para probar la conectividad de la red WIFI. Puedes interrumpir el `ping` Comando con el atajo Ctrl+C:

   ```bash
   armsom@armsom-sige7:~$ ping www.baidu.com
   PING www.a.shifen.com (183.2.172.185): 56 data bytes
   64 bytes from 183.2.172.185: icmp_seq=0 ttl=53 time=8.370 ms
   64 bytes from 183.2.172.185: icmp_seq=1 ttl=53 time=8.917 ms
   64 bytes from 183.2.172.185: icmp_seq=2 ttl=53 time=8.511 ms
   64 bytes from 183.2.172.185: icmp_seq=3 ttl=53 time=8.673 ms
   ^C
   --- www.a.shifen.com ping statistics ---
   4 packets transmitted, 4 packets received, 0% packet loss
   round-trip min/avg/max/stddev = 8.370/8.618/8.917/0.203 ms
   ```

**Método de prueba para imagen de escritorio**

1. Haga clic en el icono de configuración de red en el escritorio (asegúrese de no conectar un cable de red mientras prueba WIFI).
2. Después de conectarse a WIFI, abra un navegador para verificar si puede acceder a Internet:

   ![wifi-desktop-set](/img/general-tutorial/wifi-desktop-set.png)

**Configuración de red**
<div class="cards">
<a href="./getting-start/startup/#3-login-method" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🎾</i>
        </div>
        <div class="content">
            <h2>Métodos de inicio de sesión</h2>
            <p>Acceso al puerto serie, acceso SSH</p>
        </div>
    </div>
</a>
<a href="./getting-start/startup-network#56-static-network-configuration" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🌐</i>
        </div>
        <div class="content">
            <h2>Establecer dirección IP estática</h2>
        </div>
    </div>
</a>
<a href="./getting-start/startup-network#57-create-wifi-hotspot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>Punto de acceso WIFI</h2>
        </div>
    </div>
</a>
</div>

#### BT {#sige-manual-bt}

```
# 1. Activate bluetooth  
armsom@armsom-sige7:/# service bluetooth start
# 2. Enter to bluetoothctl
armsom@armsom-sige7:/# bluetoothctl
# 3. Input the below commands to connect
armsom@armsom-sige7:/# power on
armsom@armsom-sige7:/# agent on
armsom@armsom-sige7:/# default-agent
armsom@armsom-sige7:/# scan on
armsom@armsom-sige7:/# pair yourDeviceMAC
```
#### HDMI {#sige-manual-hdmi}

| modelo | Sige7 | Sige5 | Sige3 | Sige1 |
| ----- | ----- | ----- | ----- | ----- |
| Resolución | 8Kp60 | 4Kp120 | 4Kp60 | 4Kp60 |

1. Conecte el ArmSoM-Sige a una pantalla HDMI usando un cable HDMI.
2. Después de iniciar el sistema Linux, si la pantalla HDMI muestra una imagen, la interfaz HDMI está funcionando correctamente.

:::tip

Tenga en cuenta que muchas computadoras portátiles, aunque tienen puertos HDMI, generalmente solo tienen salida HDMI y no admiten la entrada HDMI. Esto significa que no puede mostrar la salida HDMI de otro dispositivo en la pantalla de la computadora portátil. Antes de conectar el HDMI de la placa de desarrollo al puerto HDMI de una computadora portátil, asegúrese de que su computadora portátil admita la funcionalidad HDMI. Si no hay pantalla, primero verifique si su sistema es una versión de escritorio; Es posible que las versiones del servidor solo muestren una terminal.

:::

##### HDMI a prueba de pantalla VGA {#sige-manual-hdmi-to-vga-display-test}
1. Accesorios necesarios:
- Convertidor de HDMI a VGA
- Un cable VGA y una pantalla con puerto VGA

2. La prueba de visualización de HDMI a VGA se muestra a continuación:

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip

Cuando se utiliza la conversión de HDMI a VGA, no se necesita configuración adicional para los productos ArmSoM-Sige o el sistema Linux. Si tiene problemas, verifique el convertidor HDMI a VGA, el cable VGA y la pantalla para ver si hay problemas.

:::
#### USB {#sige-manual-usb}

| modelo | Sige7 | Sige5 | Sige3 | Sige1 |
| ----- | ----- | ----- | ----- | ----- |
| USB | 1x Tipo-C 3.0, 1x USB3.0, 1x USB2.0 | 1x Tipo-C 3.0, 1x USB3.0, 1x USB2.0 | 1x Tipo-C 3.0, 1x USB3.0, 1x USB2.0 | 2xUSB2.0 |

:::info
información
Las interfaces USB se pueden ampliar utilizando un concentrador USB.

:::

##### Prueba USB Ratón o teclado {#sige-manual-testing-usb-mouse-or-keyboard}
1. Inserte un teclado USB en el puerto USB del producto ArmSoM-Sige.
2. Conecte el producto ArmSoM-Sige a una pantalla HDMI.
3. Si el mouse o el teclado hacen funcionar el sistema normalmente, la interfaz USB funciona correctamente (el mouse solo funcionará en las versiones de escritorio del sistema).

##### Prueba USB Dispositivo de almacenamiento {#sige-manual-testing-usb-storage-device}
1. Inserte una unidad flash USB o un disco duro externo USB en el puerto USB del producto ArmSoM-Sige.
2. Ejecute el siguiente comando; si ves `sdX` salida, la unidad USB se reconoce correctamente:
```
armsom@armsom-sige7:/# cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0  122880000 sda
```
3. Utilice el `mount` comando para montar la unidad USB en `/mnt` y ver los archivos en la unidad USB:
```
armsom@armsom-sige7:/# sudo mount /dev/sda1 /test/
```
4. Después del montaje, utilice el `df -h` comando para verificar el uso de capacidad de la unidad USB y el punto de montaje:
```
armsom@armsom-sige7:/test# df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /test
```

##### USB Cámara {#sige-manual-usb-camera}

1. Prepare una cámara USB que admita el protocolo UVC y conéctela al puerto USB del producto ArmSoM-Sige.

2. Usa `v4l2-ctl --list-devices` para localizar el nodo de captura de la cámara USB. En este ejemplo se usa `/dev/video40`.
```
armsom@armsom-sige7:/# v4l2-ctl --list-devices
Logitech HD Webcam C93 (usb-xhci-hcd.5.auto-1):
        /dev/video40
        /dev/video41
        /dev/media4
```

3. En una sesión de escritorio, puedes abrir la cámara USB directamente con Cheese/guvcview. Consulta [ArmSoM Aplicaciones de cámara](../Advanced%20Manual/2.armsom-camera.md) para ver las instrucciones.

![sige-usb-cam](/img/general-tutorial/sige-usb-cam.webp)

<div className="armsom-image-caption">sige-usb-cam</div>

Para capturar una foto:
```bash
gst-launch-1.0 v4l2src device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw,format=NV12,width=1920,height=1080 ! jpegenc ! multifilesink location=/home/armsom/test.jpg;
```

Para grabar un vídeo:
```bash
gst-launch-1.0 v4l2src num-buffers=512 device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw, format=NV12, width=1920, height=1080, framerate=30/1 ! tee name=t ! queue ! mpph264enc ! queue ! h264parse ! mpegtsmux ! filesink location=/home/armsom/test.mp4
```

Consulta las resoluciones y frecuencias de imagen MJPEG disponibles en el nodo de captura.

```bash
v4l2-ctl -d /dev/video40 --list-formats-ext
```

En una sesión de escritorio, usa el siguiente comando para obtener una vista previa con decodificación por hardware. El ejemplo usa el nodo de captura `/dev/video40`.

```bash
gst-launch-1.0 v4l2src device=/dev/video40 \
  ! 'image/jpeg,width=1920,height=1080,framerate=30/1' \
  ! jpegparse ! mppjpegdec format=NV12 dma-feature=true \
  ! glimagesink sync=false
```

![usb-camera](/img/general-tutorial/usb-camera.webp)

<div className="armsom-image-caption">usb-camera</div>


#### M.2 Tecla M {#sige-manual-m2-key-m}

El ArmSoM-Sige7/5/3 proporciona un conector M.2 Key M:

- El producto cuenta con un conector M.2 Key M en la parte posterior. La placa incluye un orificio de montaje estándar M.2 2280 para implementar un SSD M.2 2280 NVMe.  
  **<font color='red'>Nota: Esta interfaz M.2 no admite SSD M.2 SATA.</font>**

```
armsom@armsom-sige:/# mkdir temp
armsom@armsom-sige:/# mount /dev/nvme0n1 temp
```

#### Audio {#sige-manual-audio}

Ver tarjetas de sonido en el sistema:  

```bash 
armsom@armsom-sige:/# aplay -l  
**** List of PLAYBACK Hardware Devices ****  
card 0: rockchipdp0 [rockchip,dp0], device 0: rockchip,dp0 spdif-hifi-0 [rockchip,dp0 spdif-hifi-0]  
 Subdevices: 1/1  
 Subdevice #0: subdevice #0  
card 1: rockchipes8316 [rockchip-es8316], device 0: fe470000.i2s-ES8316 HiFi es8316.7-0011-0 [fe470000.i2s-ES8316 HiFi es8316.7-0011-0]  
  Subdevices: 1/1  
  Subdevice #0: subdevice #0  
card 2: rockchiphdmi0 [rockchip-hdmi0], device 0: rockchip-hdmi0 i2s-hifi-0 [rockchip-hdmi0 i2s-hifi-0]  
  Subdevices: 1/1  
  Subdevice #0: subdevice #0
```

#### FAN {#sige-manual-fan}

Los productos Sige están equipados con un ventilador 5V mediante un conector 0.8mm.

Actualmente, el ventilador funciona en cinco estados predeterminados:

| Rango de temperatura | Estado | PWM Velocidad |
| ----------------- | ----- | --------- |
| Menos de 50°C    | 0     | 0         |
| 50°C - 55°C       | 1     | 50        |
| 55°C - 60°C       | 2     | 100       |
| 60°C - 65°C       | 3     | 150       |
| 65°C - 70°C       | 4     | 200       |
| Por encima de 70°C        | 5     | 250       |

```
// Check current fan speed
armsom@armsom-sige:/# cat /sys/class/hwmon/hwmon9/pwm1
```

#### 40 PIN {#sige-manual-40-pin}

Los productos Sige proporcionan un encabezado 40-PIN GPIO, compatible con la mayoría de sensores del mercado.   

##### Instrucciones de cableado-armbian {#sige-manual-wiring-armbian-instructions}

Descargue el código de cableado OP desde [cableado-armbian](https://github.com/ArmSoM/wiring-armbian).

- Pruebe la salida del `gpio readall` comando como se muestra a continuación:

<details>
<summary>Salida histórica (otra placa; no la configuración de pines de esta placa)</summary>

Conservado como referencia histórica. Utilice la tabla de 40Pin anterior para el cableado. Confirme los índices de wPi con una herramienta que admita esta placa.

:::note

La siguiente es una salida histórica Sige7 de WiringOP, no una referencia de cableado para placas actuales. Su antiguo mapeo para pines 13/15 difiere del esquema V1.1: 13=GPIO3_C0 (112), 15=GPIO3_B7 (111). Siga la definición de pines del producto y verifique la asignación de la placa WiringOP instalada. No reutilice estos números de ejemplo en otros modelos de Sige.

:::

```
 +------+-----+----------+--------+---+  ArmSoM-Sige7(BPI-M7) +---+--------+----------+-----+------+  
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |  
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+  
 |      |     |     3.3V |        |   |  1 || 2  |   |        | 5V       |     |      |  
 |  139 |   0 |    SDA.7 |     IN | 1 |  3 || 4  |   |        | 5V       |     |      |  
 |  138 |   1 |    SCL.7 |     IN | 1 |  5 || 6  |   |        | GND      |     |      |  
 |  115 |   2 |    PWM15 |    OUT | 0 |  7 || 8  | 1 | ALT10  | GPIO0_B5 | 3   | 13   |  
 |      |     |      GND |        |   |  9 || 10 | 1 | ALT10  | GPIO0_B6 | 4   | 14   |  
 |  113 |   5 | GPIO3_C1 |     IN | 0 | 11 || 12 | 1 | IN     | GPIO3_B5 | 6   | 109  |  
 |  111 |   7 | GPIO3_B7 |     IN | 0 | 13 || 14 |   |        | GND      |     |      |  
 |  112 |   8 | GPIO3_C0 |     IN | 0 | 15 || 16 | 0 | IN     | GPIO3_A4 | 9   | 100  |  
 |      |     |     3.3V |        |   | 17 || 18 | 1 | IN     | GPIO4_C4 | 10  | 148  |  
 |   42 |  11 | SPI0_TXD |     IN | 1 | 19 || 20 |   |        | GND      |     |      |  
 |   41 |  12 | SPI0_RXD |     IN | 1 | 21 || 22 |   |        | SARADC_IN4 |     |      |  
 |   43 |  14 | SPI0_CLK |     IN | 1 | 23 || 24 | 1 | IN     | SPI0_CS0 | 15  | 44   |  
 |      |     |      GND |        |   | 25 || 26 | 1 | IN     | SPI0_CS1 | 16  | 45   |  
 |  150 |  17 | GPIO4_C6 |     IN | 1 | 27 || 28 | 0 | OUT    | GPIO4_C5 | 18  | 149  |  
 |   63 |  19 | GPIO1_D7 |     IN | 1 | 29 || 30 |   |        | GND      |     |      |  
 |   47 |  20 | GPIO1_B7 |     IN | 1 | 31 || 32 | 0 | IN     | GPIO3_C2 | 21  | 114  |  
 |  103 |  22 | GPIO3_A7 |     IN | 1 | 33 || 34 |   |        | GND      |     |      |  
 |  110 |  23 | GPIO3_B6 |     IN | 0 | 35 || 36 | 0 | IN     | GPIO3_B1 | 24  | 105  |  
 |    0 |  25 | GPIO0_A0 |     IN | 1 | 37 || 38 | 0 | IN     | GPIO3_B2 | 26  | 106  |  
 |      |     |      GND |        |   | 39 || 40 | 1 | IN     | GPIO3_B3 | 27  | 107  |  
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+  
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |  
 +------+-----+----------+--------+---+  ArmSoM-Sige7(BPI-M7) +---+--------+----------+-----+------+  
```

</details>

- Configure el pin GPIO en modo de salida. El tercer parámetro requiere el número wPi correspondiente al pin.

```
root@armsom-sige7:~/wiring-armbian# gpio mode 2 out
```

- Configure el pin GPIO para generar un nivel bajo. Después de la configuración, puede medir el voltaje en el pin con un multímetro; si dice 0V, el nivel bajo se estableció correctamente.

```
root@armsom-sige7:~/wiring-armbian# gpio write 2 0
```

- Configure el pin GPIO para generar un nivel alto. Después de la configuración, puede medir el voltaje en el pin con un multímetro; si dice 3.3V, el nivel alto se estableció correctamente.

```
root@armsom-sige7:~/wiring-armbian# gpio write 2 1
```

- El método de configuración para otros pines es similar; simplemente cambie el número de wPi al número del pin correspondiente.

#### RGB LED {#sige-manual-rgb-led}

Sige cuenta con dos LED indicadores de usuario: un LED verde y un LED rojo. 

- LED verde de usuario  
  Indica constantemente que el kernel se está ejecutando de forma predeterminada.   

- LED rojo de usuario
  Desactivado de forma predeterminada, puede ser controlado por el usuario.  

Los usuarios pueden controlar con comandos:   

```  
armsom@armsom-sige:/# sudo su  
armsom@armsom-sige:/# echo timer > /sys/class/leds/red/trigger  
armsom@armsom-sige:/# echo activity > /sys/class/leds/red/trigger
```

#### RTC {#sige-manual-rtc}

- El sitio presenta un **him8563** Chip RTC.  
- Primero, inserte la batería del RTC usando el conector de pines 2 para suministrar energía al IC del RTC.
- Tenga en cuenta que debemos mantener la batería RTC en el conector RTC y confirmar el dispositivo rtc hym8563 que se ha creado. 

```bash 
armsom@armsom-sige:/# dmesg | grep rtc  
[ 6.407133] rtc-hym8563 6-0051: rtc information is valid  
[ 6.412731] rtc-hym8563 6-0051: registered as rtc0  
[ 6.413779] rtc-hym8563 6-0051: setting system clock to 2022-06-22T01:22:26 UTC (1655860946)  
```

- Busque rtc0, luego use los siguientes comandos para configurar la hora del sistema y sincronizar con rtc0:  

```bash
armsom@armsom-sige7:/# hwclock -r  
2023-11-03 10:32:40.461910+00:00  
armsom@armsom-sige7:/# date  
Fri 3rd Nov 10:33:12 UTC 2023
armsom@armsom-sige7:/# hwclock -w  
armsom@armsom-sige7:/# hwclock -r  
armsom@armsom-sige7:/# poweroff  
```

- Apague la batería del RTC durante 10+ minutos, inserte la batería nuevamente e inicie Sige7, y verifique si el RTC está sincronizado con el reloj del sistema:   

```bash
armsom@armsom-sige7:/# hwclock -r  
2023-11-03 10:35:40.461910+00:00  
armsom@armsom-sige7:/# date
Fri 3rd Nov 10:36:01 UTC 2023
```

#### MIPI CSI {#sige-manual-mipi-csi}
##### Usando ArmSoM Camera-Module1 {#sige-manual-using-armsom-camera-module1}

La cámara utiliza el [módulo de cámara 1](./armsom-camera-module1). Después de conectar y encender el módulo de la cámara, puede ver el registro de inicio.

```bash
root@armsom-sige7:/# dmesg | grep ov13850
[    2.302905] ov13850 5-0010: driver version: 00.01.05
[    2.302944] ov13850 5-0010: Failed to get power-gpios, maybe no use
[    2.303067] ov13850 5-0010: supply avdd not found, using dummy regulator
[    2.303153] ov13850 5-0010: supply dovdd not found, using dummy regulator
[    2.303186] ov13850 5-0010: supply dvdd not found, using dummy regulator
[    2.303213] ov13850 5-0010: could not get default pinstate
[    2.303220] ov13850 5-0010: could not get sleep pinstate
[    2.308532] ov13850 5-0010: Detected OV00d850 sensor, REVISION 0xb2
[    2.332058] ov13850 5-0010: Consider updating driver ov13850 to match on endpoints
[    2.332084] rockchip-csi2-dphy csi2-dphy0: dphy0 matches m00_b_ov13850 5-0010:bus type 5
```

##### Capture imágenes usando `v4l2-ctl` {#sige-manual-capture-images-using-v4l2-ctl}

```bash
# MIPI-CSI1
v4l2-ctl -d /dev/video31 --set-selection=target=crop,top=0,left=0,width=2112,height=1568 --set-fmt-video=width=2112,height=1568,pixelformat=NV12 --stream-mmap=3 --stream-to=/nv12.bin --stream-count=1 --stream-poll
# MIPI-CSI0
v4l2-ctl -d /dev/video22 --set-selection=target=crop,top=0,left=0,width=2112,height=1568 --set-fmt-video=width=2112,height=1568,pixelformat=NV12 --stream-mmap=3 --stream-to=/nv12.bin --stream-count=1 --stream-poll
```

##### Grabar vídeo usando `gst-launch-1.0` {#sige-manual-record-video-using-gst-launch-10}

```bash
# MIPI-CSI1
gst-launch-1.0 v4l2src device=/dev/video31 ! video/x-raw,format=NV12,width=2112,height=1568, framerate=30/1 ! xvimagesink
# MIPI-CSI0
gst-launch-1.0 v4l2src device=/dev/video22 ! video/x-raw,format=NV12,width=2112,height=1568, framerate=30/1 ! xvimagesink
gst-launch-1.0 v4l2src device=/dev/video0 ! video/x-raw,format=NV12,width=2112,height=1568, framerate=30/1 ! xvimagesink
```

<figure className="armsom-doc-figure">

![armsom-camera-module-1](/img/general-tutorial/armsom-camera-module-1.webp)

<figcaption>armsom-camera-module-1</figcaption>
</figure>


[ArmSoM Módulo de cámara 1](./armsom-camera-module1)
 
#### MIPI DSI {#sige-manual-mipi-dsi}

El ArmSoM-Sige7/5/3 admite una resolución máxima de hasta 4K@60Hz.

1. Conecte los cables como se muestra en la imagen a continuación.

![sige7-display-10-hd](/img/general-tutorial/display-10-hd.png)

<div className="armsom-image-caption">sige7-display-10-hd</div>


2. Configuración de la pantalla LCD de 10.1 pulgadas MIPI

- Por defecto, la imagen Linux no tiene habilitada la configuración de pantalla LCD MIPI. Para utilizar la pantalla LCD MIPI, debe habilitarla manualmente.

- uso `nano` para abrir el `/boot/armbianEnv.txt` archivo:

```bash
sudo nano /boot/armbianEnv.txt
```

- En este archivo, busque o agregue la palabra clave "overlays=".

```bash
// Choose according to your product
overlays=armsom-sige7-display-10hd // Sige7
overlays=armsom-sige5-display-10hd // Sige5
overlays=armsom-sige3-display-10hd // Sige3
```

Teclas de acceso directo: Ctrl + S para guardar Ctrl + X para salir

Después de editar, reinicie el dispositivo para aplicar la configuración de Superposiciones y admitir Pantalla 10 HD.

<span id="sige-manual-doc-section-4" className="armsom-section-anchor" />

### CPU/GPU/NPU/DDR {#sige-manual-cpugpunpuddr}

El siguiente ejemplo utiliza Sige7 para ilustrar cómo configurar la frecuencia fija y los modos de rendimiento para CPU, GPU, NPU y DDR.

#### Configuraciones de frecuencia fija {#sige-manual-fixed-frequency-settings}
##### Frecuencia fija de la CPU {#sige-manual-cpu-fixed-frequency}
La CPU ArmSoM-Sige7 consta de 4 núcleos A55 y 4 núcleos A76, administrados en tres grupos separados. Los nodos son los siguientes:

```
/sys/devices/system/cpu/cpufreq/policy0: (corresponding to 4 A55: CPU0-3)
affected_cpus     cpuinfo_max_freq  cpuinfo_transition_latency  scaling_available_frequencies  scaling_cur_freq  scaling_governor  scaling_min_freq  stats
cpuinfo_cur_freq  cpuinfo_min_freq  related_cpus                scaling_available_governors    scaling_driver    scaling_max_freq  scaling_setspeed

/sys/devices/system/cpu/cpufreq/policy4: (corresponding to 2 A76: CPU4-5)
affected_cpus     cpuinfo_max_freq  cpuinfo_transition_latency  scaling_available_frequencies  scaling_cur_freq  scaling_governor  scaling_min_freq  stats
cpuinfo_cur_freq  cpuinfo_min_freq  related_cpus                scaling_available_governors    scaling_driver    scaling_max_freq  scaling_setspeed

/sys/devices/system/cpu/cpufreq/policy6: (corresponding to 2 A76: CPU6-7)
affected_cpus     cpuinfo_max_freq  cpuinfo_transition_latency  scaling_available_frequencies  scaling_cur_freq  scaling_governor  scaling_min_freq  stats
cpuinfo_cur_freq  cpuinfo_min_freq  related_cpus                scaling_available_governors    scaling_driver    scaling_max_freq  scaling_setspeed

root@armsom-sige7:/ # cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_frequencies // Get current supported CPU frequencies
408000 600000 816000 1008000 1200000 1416000 1608000 1800000 2016000 2208000 2400000 
root@armsom-sige7:/ # cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_governors // Get CPU operating modes
conservative ondemand userspace powersave performance schedutil 
```

El valor predeterminado es el modo de escalado de frecuencia automático: schedutil (para restaurar, configúrelo en este modo).

###### Configuración manual de frecuencia fija {#sige-manual-manual-fixed-frequency-settings}
```
root@armsom-sige7:/ $ su
root@armsom-sige7:/ # echo userspace > /sys/devices/system/cpu/cpufreq/policy6/scaling_governor // Manual fixed frequency mode: userspace
root@armsom-sige7:/ # echo 2016000 > /sys/devices/system/cpu/cpufreq/policy6/scaling_setspeed // Set frequency to 2016000
root@armsom-sige7:/ # cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq // Verify if set successfully
2016000
```
Los otros dos grupos de CPU se pueden configurar de manera similar operando los nodos correspondientes.

##### Frecuencia fija de GPU {#sige-manual-gpu-fixed-frequency}
###### Ruta del nodo GPU {#sige-manual-gpu-node-path}
```
root@armsom-sige7:/ # ls /sys/class/devfreq/fb000000.gpu/    
available_frequencies  cur_freq  governor  max_freq  name              power      target_freq  trans_stat
available_governors    device    load      min_freq  polling_interval  subsystem  timer        uevent
root@armsom-sige7:/ # cat /sys/class/devfreq/fb000000.gpu/available_frequencies  // Get supported GPU frequencies
1000000000 900000000 800000000 700000000 600000000 500000000 400000000 300000000 200000000
root@armsom-sige7:/ # cat /sys/class/devfreq/fb000000.gpu/available_governors // Get GPU operating modes
dmc_ondemand userspace powersave performance simple_ondemand
```
El valor predeterminado es el modo de escalado de frecuencia automático: simple_ondemand (para restaurar, configúrelo en este modo).

###### Configuración manual de frecuencia fija {#sige-manual-manual-fixed-frequency-settings-1}
```
root@armsom-sige7:/ $ su
root@armsom-sige7:/ # echo userspace > /sys/class/devfreq/fb000000.gpu/governor // Manual fixed frequency mode: userspace
root@armsom-sige7:/ # echo 1000000000 > /sys/class/devfreq/fb000000.gpu/userspace/set_freq // Set frequency to 1000000000
root@armsom-sige7:/ # cat /sys/class/devfreq/fb000000.gpu/cur_freq  // Verify if set successfully
1000000000
root@armsom-sige7:/ # cat /sys/class/devfreq/fb000000.gpu/load   // Check GPU load
28@300000000Hz
```

##### Frecuencia fija DDR {#sige-manual-ddr-fixed-frequency}
###### Ruta del nodo DDR {#sige-manual-ddr-node-path}
```
root@armsom-sige7:/ # ls /sys/class/devfreq/dmc/  
available_frequencies  cur_freq  downdifferential  load      min_freq  polling_interval  subsystem      target_freq  trans_stat  upthreshold
available_governors    device    governor          max_freq  name      power             system_status  timer        uevent
root@armsom-sige7:/ # cat /sys/class/devfreq/dmc/available_frequencies // Get supported DDR frequencies
528000000 1068000000 1560000000 2112000000
root@armsom-sige7:/ # cat /sys/class/devfreq/dmc/available_governors // Get DDR operating modes
dmc_ondemand userspace powersave performance simple_ondemand
```
El valor predeterminado es el modo de escalado de frecuencia automático: dmc_ondemand (para restaurar, configúrelo en este modo).

###### Configuración manual de frecuencia fija {#sige-manual-manual-fixed-frequency-settings-2}
```
root@armsom-sige7:/ $ su
root@armsom-sige7:/ # echo userspace > /sys/class/devfreq/dmc/governor // Manual fixed frequency mode: userspace
root@armsom-sige7:/ # echo 2112000000 > /sys/class/devfreq/dmc/userspace/set_freq  // Set frequency to 2112000000
root@armsom-sige7:/ # cat /sys/class/devfreq/dmc/cur_freq   // Verify if set successfully
2112000000
root@armsom-sige7:/ # cat /sys/class/devfreq/dmc/load  // Check DDR load
7@528000000Hz
```

##### Frecuencia fija NPU {#sige-manual-npu-fixed-frequency}
###### Ruta del nodo NPU {#sige-manual-npu-node-path}
```
root@armsom-sige7:/ # ls /sys/class/devfreq/fdab0000.npu/
available_frequencies  cur_freq  governor  max_freq  name              power      target_freq  trans_stat  userspace
available_governors    device    load      min_freq  polling_interval  subsystem  timer        uevent
root@armsom-sige7:/ # cat /sys/class/devfreq/fdab0000.npu/available_frequencies     // Get supported NPU frequencies       
200000000 300000000 400000000 500000000 600000000 700000000 800000000 900000000 1000000000
root@armsom-sige7:/ # cat /sys/class/devfreq/fdab0000.npu/available_governors // Get NPU operating modes 
dmc_ondemand userspace powersave performance simple_ondemand
```
El valor predeterminado es el modo de escalado de frecuencia automático: simple_ondemand (para restaurar, configúrelo en este modo).

###### Configuración manual de frecuencia fija {#sige-manual-manual-fixed-frequency-settings-3}
```
root@armsom-sige7:/ $ su
root@armsom-sige7:/ # echo userspace > /sys/class/devfreq/fdab0000.npu/governor // Manual fixed frequency mode: userspace
root@armsom-sige7:/ # echo 1000000000 > /sys/class/devfreq/fdab0000.npu/userspace/set_freq // Set frequency to 1000000000
root@armsom-sige7:/ # cat /sys/class/devfreq/fdab0000.npu/cur_freq  // Verify if set successfully
1000000000
root@armsom-sige7:/ # cat /sys/kernel/debug/rknpu/load // Check NPU load
NPU load:  Core0:  0%, Core1:  0%, Core2:  0%,
```

#### Modos de rendimiento {#sige-manual-performance-modes}

```
root@armsom-sige7:/ $ su
root@armsom-sige7:/ # echo performance > /sys/devices/system/cpu/cpufreq/policy6/scaling_governor
root@armsom-sige7:/ # echo performance > /sys/class/devfreq/fb000000.gpu/governor
root@armsom-sige7:/ # echo performance > /sys/class/devfreq/dmc/governor
root@armsom-sige7:/ # echo performance > /sys/class/devfreq/fdab0000.npu/governor
```

<!-- SIGE_MANUAL_END -->
