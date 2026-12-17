---
title: "ArmSoM Sige7S | RK3588S Documentación de computadora de placa única"
description: "El ArmSoM-Sige7s funciona con el Rockchip RK3588s, un procesador insignia de ocho núcleos de nueva generación de 64-bit. Cuenta con una amplia gama de interfaces de hardware, que cubren buses de comunicación comúnmente utilizados en la industria integrada, como I2C, SPI, UART y CAN. Para multimedia, el puerto micro HDMI admite salida de vídeo de hasta 8K a 60fps. Su CPU de ocho núcleos, con una velocidad de hasta 2.4GHz, maneja las necesidades multitarea diarias para aplicaciones como servidores y puertas de enlace. La NPU integrada ofrece 6 TOPS de potencia informática, lo que mejora significativamente el rendimiento de varios algoritmos modelo."
keywords: [armsom, armsom-sige7s, rk3588s maker kit, rockchip, rk3588s product overview]
sidebar_label: "Sige7s"
sidebar_position: 2
slug: /armsom-sige7s
image: /img/sige/sige7s-bananer.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';


import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-sige7s" className="armsom-section-anchor" />

<ProductIntro model="sige7s" title="Introducción del producto: Sige7s" />

Procesador Rockchip RK3588S de ocho núcleos · 6 TOPS NPU · Hasta 32 GB de RAM

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Descripción general {#overview}

El ArmSoM-Sige7s funciona con el último procesador insignia de Rockchip, RK3588s, octa-core 64-bit, con una frecuencia máxima de 2.4GHz, una 6 TOPS NPU y hasta 32GB de RAM. 

![ArmSoM-sige7s](/img/sige/sige7s-bananer.png)

<div className="armsom-image-caption">ArmSoM-sige7s</div>


Sige7s se aplica a diversas aplicaciones, como PC ARM, informática de punta, servidores en la nube, inteligencia artificial, informática en la nube, realidad virtual/aumentada, blockchain, NVR inteligentes y más.
 

El SoC admite decodificación de vídeo de hasta 8K y codificación 8K@30fps H.264/H.265; Los modos reales dependen del software del sistema.

### Parámetro clave {#key-parameter}

- **SoC**: Rockchip RK3588s
- **CPU**: 4x Cortex-A76 @ 2.4GHz + 4x Cortex-A55 @ 1.8GHz, 8nm
- **GPU**: BRAZO Mali-G610 MP4 
- **NPU**: Hasta 6 TOPS (INT8), admite computación mixta INT4/INT8/INT16
- **VPU/códec**:
  - **Decodificación de hardware**: 8K@60fps H.265/VP9/AVS2, 8K@30fps H.264 AVC/MVC, 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8  
  - **Codificación de hardware**: 8K@30fps H.265 / H.264
- **RAM**: 2GB/4GB/8GB/16GB/32GB (máx. 32GB) 64bit LPDDR4/LPDDR4x
- **Almacenamiento**: 16GB/32GB/64GB/128GB eMMC módulo, integrado 16MB SPI flash; ver el [64GB eMMC guía del módulo](./armsom-emmc-module) para información sobre instalación y compra.
- **WIFI/BT**: IEEE 802.11a/b/g/n/ac/ax WIFI6 y BT5 
- **Voltaje de funcionamiento**: Amplio voltaje de entrada, 5V a 23V (±5% de tolerancia)
- **Temperatura de funcionamiento**: 0°C ~ 80°C  
- **OS**: 
  - **Oficial**: Debian 12, Ubuntu 22.04
  - **3tercera fiesta**: Armbian, Arco Linux, openSUSE
- **PCB**: 12-capa
- **Peso**: 46.6g
- **Tamaño**: 92mm × 62mm x 14.6mm

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Información de hardware {#hardware}

### Interfaz de hardware {#hardware-interface}

![ArmSoM-Sige7s front & back](/img/sige/armsom-sige7s-layout.jpg)

<div className="armsom-image-caption">ArmSoM-Sige7s frente &amp; espalda</div>

 
### Especificaciones de hardware {#hardware-spec}
<details>
    <summary>
        Sige7s Especificaciones de hardware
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
            <th><li>Rockchip RK3588s</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3588s Cortex-A76 de cuatro núcleos @ 2.4GHz + Cortex-A55 de cuatro núcleos @ 1.8GHz, proceso 8nm</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>GPU Mali-G610 MP4 (4x256KB caché L2)</li><li>Soporta OpenGL ES3.2 / OpenCL2.2 / Vulkan1.1</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS @ INT8 (3 Núcleos NPU)</li><li>Soporta operaciones mixtas INT4/INT8/INT16</li><li>Admite marcos de aprendizaje profundo: TensorFlow, MXNet, PyTorch, Caffe, Tflite, Onnx NN, Android NN, etc.</li></th>
        </tr>
         <tr>
            <th>VPU/códec</th>
            <th><li>Decodificación de hardware: 8K @ 60fps H.265 / VP9 / AVS2, 8K @ 30fps H.264 AVC/MVC, 4K @ 60fps AV1, 1080P @ 60fps MPEG-2/-1 / VC-1 / VP8</li><li>Codificación de hardware: 8K @ 30fps H.265 / H.264</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>ISP 48MP integrado con HDR y 3DNR</li></th>
        </tr>
        <tr>
            <th>RAM</th>
            <th><li>2GB / 4GB / 8GB / 16GB / 32GB (Configuración máxima hasta 32GB) 64-bit LPDDR4 / LPDDR4x</li></th>
        </tr>
        <tr>
            <th>destello</th>
            <th><li>16GB / 32GB / 64GB / 128GB eMMC</li><li>Admite expansión de tarjeta MicroSD</li></th>
        </tr>
        <tr>
            <th>Redes</th>
            <th><li>Wifi 6 + BT5.0 (AIC8800)</li><li>Puerto Gigabit Ethernet con función PoE (requiere un módulo PoE adicional)</li></th>
        </tr>
        <tr>
            <th>Salida de vídeo</th>
            <th><li>1x DP1.4 (2-Lane), admite hasta 4K @ 60fps</li><li>1x HDMI 2.1, admite hasta 8K @ 60fps</li><li>1x DSI (2-Lane), admite resolución de pantalla máxima 1280×800</li></th>
        </tr>
        <tr>
            <th>Entrada de vídeo</th>
            <th><li>1 × MIPI CSI-2 (2 lanes) · IMX219 · 3280×2464 @ 15 fps</li></th>
        </tr>
        <tr>
            <th>Audio</th>
            <th><li>1x HDMI salida de audio</li><li>1x Salida de audio HP-OUT (auriculares)</li><li>1x USB Tipo-C 3.0 (DP1.4) salida de audio</li></th>
        </tr>
        <tr>
            <th>USB Interfaces</th>
            <th><li>2x USB 3.0 (admite USB 3.1 Gen1) con velocidades de datos de hasta 5Gbps</li><li>2x USB 2.0, compatible con los modos de alta velocidad (480Mbps), velocidad completa (12Mbps) y baja velocidad (1.5Mbps)</li></th>
        </tr>
        <tr>
            <th>40-PIN</th>
            <th><li>Totalmente compatible con el conector Raspberry Pi de 40 pines, lo que permite la conexión a una amplia gama de accesorios y periféricos.</li><li>Soporta UART / SPI / I2C / I2S / PWM / ADC / 5V Potencia / 3.3V Potencia</li></th>
        </tr>
        <tr>
            <th>Otros</th>
            <th><li>1x Conector de entrada de batería para alimentar el chip RTC de bajo consumo (LK8563S)</li><li>2x LED de estado (el LED verde se enciende durante el funcionamiento normal del sistema)</li></th>
        </tr>
        <tr>
            <th>Fuente de alimentación</th>
            <th><li>Voltaje de entrada de amplio rango: 5V – 23V</li></th>
        </tr>
        <tr>
            <th>Botones</th>
            <th><li>1x Botón PWRON (admite la funcionalidad de suspensión/activación)</li><li>1x Botón Maskrom (admite ingresar al modo intermitente Maskrom)</li></th>
        </tr>
        <tr>
            <th>Soporte de sistema operativo</th>
            <th><li>Soporte oficial: Debian 12, Ubuntu 22.04</li><li>Soporte de terceros: Armbian</li></th>
        </tr>
        <tr>
            <th>Dimensiones</th>
            <th><li>85 mm × 56 mm × 17 mm</li></th>
        </tr>
        <tr>
            <th>Temperatura de funcionamiento</th>
            <th><li>0°C ~ 80°C</li></th>
        </tr>
    </tbody>
</table>
</details>

### RK3588s Diagrama de bloques {#rk3588s-block-diagram}

<details>
    <summary>
        RK3588s Diagrama de bloques
    </summary>
    <img
  src="/img/sige/rk3588s.png"
  alt="rk3588s block diagram"
  className="session-details-live-video"/>
</details>

### Definiciones de pines de hardware {#hardware-pin-definitions}

<details id="board-40pin">
    <summary>
        40-encabezado PIN
    </summary>
   


![ArmSoM SIGE7S 40Pin](/img/board-pinouts/sige7s-40pin.svg)

[Abrir pinout de tamaño completo](/img/board-pinouts/sige7s-40pin.svg)

Comprobado con el esquema V1.0. Los números en el diagrama son pines físicos. NC significa no conectado; DNP significa no poblado. Las funciones alternativas requieren una configuración del sistema coincidente; Los números GPIO heredados no son desplazamientos de línea Linux gpiochip. El pin 7 es GPIO1_B7; PWM3_IR_M3 está en el pin 12, GPIO1_A7.

Ejemplos de nodos de dispositivo de la tabla anterior: `/dev/i2c1`, `/dev/i2c6`, `/dev/ttyS2`. Los nombres dependen del sistema operativo y del árbol de dispositivos y no son definiciones de pines.

<div className='gpio_style'>

| GPIO número (heredado) | Función | Pin físico | Pin físico | Función | GPIO número (heredado) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| — | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V | — |
| 29 | GPIO0_D5 / I2C1_SDA_M2 / SPI3_CS1_M2 / I2S1_SDO3_M1 / CAN2_TX_M1 | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V | — |
| 28 | GPIO0_D4 / I2C1_SCL_M2 / SPI3_CS0_M2 / I2S1_SDO2_M1 / CAN2_RX_M1 / PWM3_IR_M0 / PDM0_SDI2_M1 | <div className='green'>5</div> | <div className='black'>6</div> | GND | — |
| 47 | GPIO1_B7 / SPDIF1_TX_M0 / PWM13_M2 / UART1_RX_M1 / I2C5_SDA_M3 | <div className='green'>7</div> | <div className='green'>8</div> | GPIO0_B5 / UART2_TX_M0 / I2S1_MCLK_M1 / I2C1_SCL_M0 / JTAG_TCK_M2 | 13 |
| — | GND | <div className='black'>9</div> | <div className='green'>10</div> | GPIO0_B6 / UART2_RX_M0 / I2S1_SCLK_M1 / I2C1_SDA_M0 / JTAG_TMS_M2 | 14 |
| 128 | GPIO4_A0 / I2S1_MCLK_M0 / SPI0_MISO_M1 / UART9_RTSN_M1 | <div className='green'>11</div> | <div className='green'>12</div> | GPIO1_A7 / PWM3_IR_M3 / SPI2_CS0_M0 / PDM1_SDI0_M1 | 39 |
| 129 | GPIO4_A1 / I2S1_SCLK_M0 / SPI0_MOSI_M1 / UART9_CTSN_M1 | <div className='green'>13</div> | <div className='black'>14</div> | GND | — |
| 130 | GPIO4_A2 / I2S1_LRCK_M0 / SPI0_CLK_M1 | <div className='green'>15</div> | <div className='green'>16</div> | UART6_TX_M1 / GPIO1_A1 / SPI4_MOSI_M2 / I2C2_SCL_M4 | 33 |
| — | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | GPIO1_A0 / UART6_RX_M1 / SPI4_MISO_M2 / I2C2_SDA_M4 | 32 |
| 42 | GPIO1_B2 / SPI0_MOSI_M2 / UART4_RX_M2 / PDM1_SDI3_M1 | <div className='green'>19</div> | <div className='black'>20</div> | GND | — |
| 41 | GPIO1_B1 / SPI0_MISO_M2 / PDM1_SDI2_M1 | <div className='green'>21</div> | <div className='green'>22</div> | GPIO1_B0 / SPI2_CS1_M0 / PDM1_SDI1_M1 | 40 |
| 43 | GPIO1_B3 / SPI0_CLK_M2 / UART4_TX_M2 / PDM1_CLK1_M1 | <div className='green'>23</div> | <div className='green'>24</div> | GPIO1_B4 / SPI0_CS0_M2 / UART7_RX_M2 / PDM1_CLK0_M1 | 44 |
| — | GND | <div className='black'>25</div> | <div className='green'>26</div> | GPIO1_B5 / SPI0_CS1_M2 / UART7_TX_M2 | 45 |
| 136 | GPIO4_B0 / I2C6_SDA_M3 / I2S1_SDI3_M0 / UART8_TX_M0 / SPI2_CS1_M1 | <div className='green'>27</div> | <div className='green'>28</div> | GPIO4_B1 / I2C6_SCL_M3 / I2S1_SDO0_M0 / UART8_RX_M0 / SPI0_CS1_M1 / SPDIF1_TX_M1 | 137 |
| 131 | GPIO4_A3 / UART0_TX_M2 | <div className='green'>29</div> | <div className='black'>30</div> | GND | — |
| 132 | GPIO4_A4 / UART0_RX_M2 / SPI2_MISO_M1 / I2C3_SCL_M2 | <div className='green'>31</div> | <div className='green'>32</div> | GPIO3_B1 / PWM2_M1 / UART2_TX_M2 | 105 |
| 133 | GPIO4_A5 / UART3_TX_M2 / I2S1_SDI0_M0 / SPI2_MOSI_M1 / I2C3_SDA_M2 | <div className='green'>33</div> | <div className='black'>34</div> | GND | — |
| 134 | GPIO4_A6 / UART3_RX_M2 / I2S1_SDI1_M0 / SPI2_CLK_M1 / I2C5_SCL_M2 | <div className='green'>35</div> | <div className='green'>36</div> | GPIO4_B2 / CAN1_RX_M1 / PWM14_M1 / I2S1_SDO1_M0 / UART8_RTSN_M0 / SPI0_CS0_M1 / I2C7_SCL_M3 | 138 |
| 135 | GPIO4_A7 / I2S1_SDI2_M0 / SPI2_CS0_M1 / I2C5_SDA_M2 | <div className='green'>37</div> | <div className='green'>38</div> | GPIO4_B3 / CAN1_TX_M1 / PWM15_IR_M1 / I2S1_SDO2_M0 / UART8_CTSN_M0 / I2C7_SDA_M3 | 139 |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | GPIO3_C3 / PWM15_IR_M0 / UART7_CTSN_M1 / SPI1_CS1_M1 / I2C8_SDA_M4 | 115 |

</div>


#### Funciones alternativas y límites de uso {#alternate-functions-and-usage-limits}

El diagrama y la tabla incluyen opciones comunes UART, SPI, I2C, I2S, PWM, CAN, PDM, SPDIF y JTAG de los símbolos SoC en las hojas esquemáticas 2 y 10, asignadas a pines físicos a través de la hoja. 23. **Estas son capacidades de SoC configurables, no una afirmación de que todos los modos estén habilitados o probados en esta placa.** Las funciones que comparten un pin no pueden funcionar simultáneamente. Los modos de pantalla dedicada, cámara, PCIe, GMAC y administración de energía están fuera del alcance de este diagrama de interfaz común.

| grupo de señales | Pines físicos expuestos en el encabezado. | Limitación |
| --- | --- | --- |
| SPI4_M2 | 16: MOSI; 18: MISO | CLK y CS0 no se exponen aquí; esta no es una interfaz SPI4 completa |
| SPI3_M2 | 5: CS0; 3: CS1 | El chip solo selecciona, no un autobús SPI3 completo |
| SPI1_M1 | 40: CS1 | Solo una señal de selección de chip |
| I2C8_M4 | 40: SDA | SCL no está expuesto aquí |
| UART9_M1 | 11: RTSN; 13: CTSN | Sólo control de flujo; TX/RX no están expuestos aquí |
| UART7_M1 | 40: CTSN | Una señal de control de flujo; distinto de UART7_M2 en los pines 24/26 |
| UART2_M2 | 32: TX | RX no está expuesto aquí; distinto de UART2_M0 en los pines 8/10 |

Los pines 3/5 pasan por U34, los pines 32/40 por U35 y los pines 8/10 por U36 (RS0102YH8), trasladándose entre 1.8V y 3.3V. Antes de seleccionar otros modos en estos pines, verifique los requisitos de dirección, velocidad, carga y pull-up de los traductores. Verifique también la configuración del árbol de dispositivos y las funciones integradas compartidas. Configure I2S/PDM con los grupos completos de señales de datos y reloj requeridos.

</details>

<details>
    <summary>
        MIPI CSI
    </summary>
    
0.5mm Conector FPC(J10)

| PIN | Nombre |
| :---: | :--- |
| 1 | VCC_CAM(3.3v) |
| 2 | I2C8_SDA_M2 |
| 3 | I2C8_SCL_M2 |
| 4 | CIF_CLKOUT |
| 5 | PWDN_GPIO1_A6 |
| 6 | GND |
| 7 | MIPI_CSI_RX_CLK0P |
| 8 | MIPI_CSI_RX_CLK0N |
| 9 | GND |
| 10 | MIPI_CSI_RX_D1P |
| 11 | MIPI_CSI_RX_D1N |
| 12 | GND |
| 13 | MIPI_CSI_RX_D0P |
| 14 | MIPI_CSI_RX_D0N |
| 15 | GND |
</details>

<details>
    <summary>
        MIPI DSI
    </summary>

0.5mm Conector FPC (J11)

| PIN | Nombre |
| :---: | :--- |
| 1 | VCC_MIPI |
| 2 | VCC_MIPI |
| 3 | GND |
| 4 | I2C4_SDA_M3 |
| 5 | I2C4_SCL_M3 |
| 6 | GND |
| 7 | MIPI_DSI_TX1_D0P |
| 8 | MIPI_DSI_TX1_D0N |
| 9 | GND |
| 10 | MIPI_DSI_TX1_CLKP |
| 11 | MIPI_DSI_TX1_CLKN |
| 12 | GND |
| 13 | MIPI_DSI_TX1_D1P |
| 14 | MIPI_DSI_TX1_D1N |
| 15 | GND |
</details>

<details>
    <summary>
        VRTC
    </summary>

0.8mm conector(J18)

|Alfiler        | tarea  | Descripción|
 :--------: | :---------: | :--------: | 
|1          | +         | Polo positivo      |
|2          | -         | polo negativo    |
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Recursos {#resources}

### Código fuente {#source-code}

<div class="cards">
<a href="https://github.com/ArmSoM/manifests" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>BrazoSom-bsp </h2>
            <p>Construyendo un sistema Linux</p>
        </div>
    </div>
</a>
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
            <h2>Sige7s núcleo</h2>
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
            <h2>Sige7s arranque</h2>
            <p>ArmSoM/u-boot</p>
        </div>
    </div>
</a>

<a href="https://github.com/torvalds/linux/blob/master/arch/arm64/boot/dts/rockchip/rk3588-armsom-sige7s.dts" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>Sige7s Linux principal</h2>
            <p>torvalds linux</p>
        </div>
    </div>
</a>

<a href="/es/advanced-manual/rknn-llm" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📕</i>
        </div>
        <div class="content">
            <h2>RKNN-LLM</h2>
            <p>Modelos de IA hasta Rockchip chips</p>
        </div>
    </div>
</a>
</div>

### Enlace de unidad en la nube {#cloud-drive-link}
`Google Drive links in general`, incluidos materiales de software y materiales de hardware
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Enlace de Google Drive</span>
</a>

<span id="flash-images" className="armsom-section-anchor" />

### espejo oficial {#official-mirror}

ArmSoM proporciona las siguientes imágenes oficiales del sistema. Seleccione la carpeta del producto y la versión de la imagen correspondientes en la unidad compartida. [Cómo flashear una imagen](#2-choose-burning-method)📤

#### Descargar {#download}

Los siguientes sistemas han sido probados y verificados por ArmSoM oficial:

| Logotipo | Descripción | Descargar |
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 para Sige7s:** <br/>Debian 12 (Ratón de biblioteca) imágenes del sistema. Abra la carpeta del producto correspondiente en la unidad compartida; Las versiones disponibles y las variantes de escritorio se enumeran allí. | [Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS para Sige7s:** <br/>Ubuntu 22.04 Imágenes del sistema LTS (Jammy Jellyfish). Seleccione la imagen correspondiente en la carpeta del producto en la unidad compartida. | [Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Sistema de terceros {#third-party-system}

| logotipo  | Descripción  | Descargar|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian para Sige7s:** <br/> Armbian es un marco de compilación informática que permite a los usuarios crear imágenes listas para usar con un núcleo funcional basado en las configuraciones variables del espacio de usuario de varias computadoras de placa única. Proporciona una variedad de imágenes prediseñadas para algunas computadoras de placa única compatibles, generalmente basadas en Debian o Ubuntu. | [descargar firmware armbiano](https://armbian.com/boards?vendor=armsom)     |

### Recursos de hardware {#hardware-resources}

Obtenga los esquemas Sige7s, DXF y otros archivos de hardware. `Cloud drive path: ArmSoM-Sige7s → hardware Files`

:::tip
 Historial de cambios de versión
V1.1 
* VOL_IC: U27/U7/U6301cambiar pin de pieza;
* USB：U15 de TypeC1 cambia a TypeC0; CN31 desde USB3. 0 cambiar a USB2. 0;
* 40PIN：añadir UART Proteger; J 2&CN2&CN32 cambian a WF0. 8;
* CAM：DEL R6352, CSI _1 I2C3 cambiar a I2C4；
* Módulo WIFI: AP6275S cambia a AP6275P;

:::

<span id="doc-section-5" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## manual de usuario {#user-manual}

<span id="doc-section-2" className="armsom-section-anchor" />

<span id="getting-started" className="armsom-section-anchor" />

### 1. Empezando {#1-preparation-for-getting-started}

Si ya hay un sistema arrancable instalado, prepare la fuente de alimentación y los accesorios para el tipo de acceso elegido. Para instalar un sistema nuevo, elija eMMC o microSD y descargue la imagen de su modelo.

#### Herramientas listas {#tools-ready}

| Uso | Equipo necesario |
| --- | --- |
| Grabar la eMMC | Un módulo eMMC instalado, un ordenador y un cable de datos USB-A macho a USB-A macho. Conecte el ordenador al puerto azul USB 3.0 superior (el más alejado de la placa) y la alimentación USB-C por separado. Prepare un puente o un cable Dupont para unir los pines de programación. |
| Arrancar desde microSD | Un ordenador, un lector de tarjetas y una microSD (TF) de al menos 8 GB, de clase 10 o superior. |
| Escritorio local | Un monitor HDMI o DisplayPort con el cable o adaptador HDMI o Mini DisplayPort correspondiente, un teclado USB y un ratón. |
| Acceso remoto por SSH | Durante la configuración inicial, defina el nombre del equipo y la cuenta de usuario, configure la red y active SSH. Para una conexión por cable, prepare un cable Ethernet. |

**Tarjetas SanDisk probadas por ArmSoM**

8 GB clase 10, 32 GB para desarrollo, 32 GB para cámaras de vehículos o vigilancia en uso continuo y 128 GB microSDXC clase 10 (48 MB/s).

**Accesorios opcionales**

- Puede utilizar un módulo de cámara IMX219, una pantalla DSI Waveshare de 7 pulgadas (800 × 480) o unos auriculares con micrófono y conector de 3,5 mm.

#### Fuente de alimentación {#power-supply}

La siguiente tabla muestra las especificaciones de energía necesarias para alimentar el ArmSoM-Sige7s. Puede utilizar cualquier fuente de alimentación de alta calidad que proporcione el modo de alimentación correcto.

| modelo | Fuente de alimentación recomendada (voltaje/corriente)  | Modo de fuente de alimentación
| ---- | :---: | --- |
| Sige7s | 5V/3A |  USB Tipo-C |


Conecte la alimentación al puerto etiquetado "POWER IN" y asegúrese de utilizar el puerto correcto.

#### Cuenta necesaria para iniciar sesión {#account-needed-to-log-in}
| Nombre de usuario | Contraseña
| :----: | :----: |
| root | root | 
| armsom | armsom | 

#### Accesorios {#accessories}

<div class="cards cards--two-column">
<a href="./armsom-camera-module2" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/camera-module2.webp')} alt="Camera Module 2" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Camera Module 2</h2>
        <p>Módulo de cámara MIPI CSI-2 de 8 megapíxeles con sensor Sony IMX219.</p>
    </div>
</div>
</a>

<a href="./armsom-emmc-module" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/emmc-module.webp')} alt="64GB eMMC" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>64GB eMMC</h2>
        <p>Módulo eMMC extraíble de 64 GB para Sige7S.</p>
    </div>
</div>
</a>

<a href="#314-mipi-dsi" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/general-tutorial/display-7-hd-sige7s.jpg')} alt="Waveshare 7-inch DSI" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Waveshare 7-inch DSI</h2>
        <p>Conexión y configuración de la pantalla DSI de 800 × 480.</p>
    </div>
</div>
</a>
</div>

### 2. Opciones de grabación {#2-choose-burning-method}

<FlashOptions model="sige7s" />
ArmSoM-sige7s admite el arranque desde eMMC o una tarjeta SD. A continuación, presentaremos dos formas de actualizar el firmware en eMMC o tarjeta SD, y cómo borrar el SPI Flash.

<span id="emmc-flashing" className="armsom-section-anchor" />

<span id="flash-emmc" className="armsom-section-anchor" />

#### 2.1 Grabar la imagen en eMMC por USB {#21-flash-the-firmware-to-the-emmc}
- Para entrar en modo Maskrom, conecte Maskrom a GND con un puente o un cable Dupont hembra-hembra. Para el modo Loader, conecte Recovery a GND de la misma manera.
- Conecte el ordenador al **puerto superior del bloque azul USB 3.0** (el más alejado de la placa) con un cable de datos USB-A a USB-A. Conecte la alimentación al puerto USB-C marcado POWER IN.

<div className="sige7s-flash-figure">

[![Conexiones de la Sige7S para la grabación. El puerto USB 3.0 superior se conecta al ordenador. El puerto USB-C suministra alimentación. De izquierda a derecha, los pines del puente son Loader (Recovery), GND y Maskrom.](/img/sige/sige7s-flashing.webp)](/img/sige/sige7s-flashing.webp)

</div>

                                                                                        
1. Después de conectar todo como se describe arriba, primero instalemos el controlador USB. Abra RK Driver Assistant y siga los pasos ①②③:           

<div className="sige7s-flash-figure">

![armsom-sige7s-usb-driver](/img/general-tutorial/armsom-sige7s-usb-driver_en.png)

<div className="armsom-image-caption">controlador-usb-arsom-sige7s</div>

</div>


2. Después de instalar el controlador, abra la herramienta de actualización RKDevTool y verifique qué modo se reconoce en ④. Si muestra el modo Maskrom o el modo Loader, puede hacer clic en ① para seleccionar el firmware, luego hacer clic en ② para actualizar y continuar hasta que la barra de información a la derecha muestre que la actualización del firmware está completa.                                  

<div className="sige7s-flash-figure">

![armsom-sige7s-rkdevtool](/img/general-tutorial/armsom-sige7s-rkdevtool_en.png)

<div className="armsom-image-caption">armsom-sige7s-rkdevtool</div>

</div>


3. Si el punto marcado ④ arriba muestra "Dispositivo ADB encontrado" y desea cambiar al modo intermitente, haga clic en el interruptor en ③ en la imagen hasta que muestre "Cambiar a Rockusb exitosamente". Espere un momento y verá ④ mostrarse como modo Maskrom o modo Loader. En este punto, puede volver al paso dos para actualizar el firmware.             

<div className="sige7s-flash-figure">

![armsom-sige7s-returnmode](/img/general-tutorial/armsom-sige7s-returnmode_en.png)

<div className="armsom-image-caption">armom-sige7s-modo de retorno</div>

</div>


<span id="flash-sd" className="armsom-section-anchor" />

#### 2.2 Grabar la imagen en una microSD con un lector de tarjetas {#22-flash-the-firmware-to-the-sd-card}
- Inserte la tarjeta SD en el lector de tarjetas SD, conéctela a la computadora, luego haga doble clic para ejecutar SD_Firmware_Tool.exe y siga los pasos ①②③:                                             

<div className="sige7s-flash-figure">

![armsom-sige7s-sdflash](/img/general-tutorial/armsom-sige7s-sdflash_en.png)

<div className="armsom-image-caption">armom-sige7s-sdflash</div>

</div>


<span id="flash-erase" className="armsom-section-anchor" />

#### 2.3 Borrar la memoria flash SPI {#23-erase-spi-flash}
- A veces, puede encontrar fallas o anomalías en la actualización del firmware, o datos de arranque sobrantes en eMMC o SPI Nor Flash que interfieren con el inicio del nuevo sistema. En tales casos, podemos intentar borrar los datos Flash primero para forzar el dispositivo al modo Maskrom y luego volver a cargar el firmware. Puedes hacerlo de la siguiente manera:                                         

1. ① Abra la herramienta de grabación RKDevTool, ② seleccione Funciones avanzadas, ③ elija el firmware MiniLoaderAll.bin, ④ haga clic en Descargar y espere a que finalice.

<div className="sige7s-flash-figure">

![armsom-sige7s-loadbin](/img/general-tutorial/armsom-sige7s-loadbin_en.png)

<div className="armsom-image-caption">armom-sige7s-loadbin</div>

</div>


2. ⑤ Seleccione el dispositivo de almacenamiento como SPINOR, ⑥ haga clic en cambiar almacenamiento, ⑦ haga clic en borrar todo y espere hasta que se complete el borrado         

<div className="sige7s-flash-figure">

![armsom-sige7s-eraseflash](/img/general-tutorial/armsom-sige7s-eraseflash_en.png)

<div className="armsom-image-caption">armom-sige7s-eraseflash</div>

</div>



## Pruebas de interfaces y rendimiento {#interface-performance-tests}

### 3. Uso de la interfaz {#3-interface-usage}

Si es la primera vez que utiliza el producto ArmSoM-Sige7s, familiarícese primero con las interfaces de hardware del producto para poder comprender mejor el contenido que sigue.

| Interfaces de hardware  | [Sige7s](./armsom-sige7s#hardware-interface) |
| --------------- | ----- | 

<span id="debug-uart" className="armsom-section-anchor" />

#### 3.1 Depurando el puerto serie {#31-debugging-the-serial-port}

Conecte el cable serie USB a TTL al conector de clavija 40 de la placa como se muestra:

![armsom-sige7s-debug](/img/sige/armsom-sige7s-debug.jpg)

<div className="armsom-image-caption">armsom-sige7s-depuración</div>


| Sige7s   | Conexión | Módulo de puerto serie |
| -------- | ----- | ------ |
| **GND(Pin6)** | ---> | GND |
| **TX(Pin8)**  | ---> | RX |
| **RX(Pin10)** | ---> | TX |

:::tip

Parámetros de comunicación serie
 - Tarifa portuaria: 1500000
 - Bits de datos: 8
 - Posición de parada: 1
 - Bits de suma de comprobación: Ninguno
 - Control de flujo: Ninguno

:::

#### 3.2 Puerto Ethernet {#32-ethernet-port}

1. Primero, conecte un extremo del cable Ethernet al puerto Ethernet ArmSoM-Sige7s y conecte el otro extremo al enrutador, asegurándose de que la red funcione correctamente.
2. Después de que se inicie el sistema, asignará automáticamente una dirección IP a la tarjeta Ethernet a través de DHCP; no se necesita ninguna otra configuración.
3. El comando para verificar la dirección IP en el sistema Linux de ArmSoM-Sige7s se muestra a continuación, donde enP4p65s0 es el nombre del dispositivo de la tarjeta Ethernet.

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host noprefixroute
       valid_lft forever preferred_lft forever
2: dummy0: <BROADCAST,NOARP> mtu 1500 qdisc noop state DOWN group default qlen 1000
    link/ether e2:98:22:4b:3e:f1 brd ff:ff:ff:ff:ff:ff
3: enP4p65s0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether 00:55:7b:b5:7d:f7 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.132/24 brd 192.168.1.255 scope global dynamic noprefixroute enP4p65s0
       valid_lft 43178sec preferred_lft 43178sec
    inet6 fd45:d3b4:e549::467/128 scope global dynamic noprefixroute
       valid_lft 43176sec preferred_lft 43176sec
    inet6 fd45:d3b4:e549:0:3ea4:eaca:17e4:ad67/64 scope global dynamic noprefixroute
       valid_lft 5377sec preferred_lft 2677sec
    inet6 fe80::465b:fc4c:ca13:37e4/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
4: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether 0c:cd:d0:e0:96:d3 brd ff:ff:ff:ff:ff:ff
```
Hay tres formas de verificar la dirección IP después de iniciar ArmSoM-Sige7s:

- Conecte un monitor HDMI o DP, luego inicie sesión en el sistema y use la terminal para escribir el comando 'ip a' para verificar la dirección IP
- Conéctate al [depurar puerto serie](#31-debugging-the-serial-port) e ingrese el comando 'ip a' en la terminal para verificar la dirección IP
- Si no tiene un puerto serie de depuración o un monitor HDMI, aún puede verificar la dirección IP del puerto de red ArmSoM-Sige7s a través de la interfaz de administración del enrutador. Sin embargo, muchas personas a menudo no pueden ver la dirección IP ArmSoM-Sige7s de esta manera. Si no puede verlo, el método de depuración es el siguiente:
    - Primero, verifique si el sistema Linux se ha iniciado normalmente. Si la luz verde del ArmSoM-Sige7s está fija, normalmente significa que ha arrancado correctamente. Si solo está encendida la luz roja, significa que el sistema no se ha iniciado correctamente. 
    - Compruebe si el cable de red está enchufado correctamente o pruebe con un cable diferente.
    - Pruebe con otro enrutador. Los problemas del enrutador son bastante comunes, como que el enrutador no asigna una dirección IP correctamente, o incluso si ha asignado una dirección IP, es posible que no la vea en el enrutador.
    - Si no tiene otro enrutador, deberá conectar una pantalla HDMI o usar el puerto serie de depuración para verificar la dirección IP.

:::tip

Otra cosa a tener en cuenta es que ArmSoM-Sige7s asigna automáticamente direcciones IP a través de DHCP, por lo que no es necesaria ninguna configuración.

:::


4. Utilice la herramienta de ping para comprobar si la red está conectada.

El comando para probar la conectividad de la red es el siguiente y el comando ping se puede interrumpir usando el atajo Ctrl+C.
```bash
armsom@armsom:~$ sudo ping -I enP4p65s0 www.baidu.com
PING www.wshifen.com (103.235.46.115) from 192.168.1.132 enP4p65s0: 56(84) bytes of data.
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=1 ttl=47 time=156 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=2 ttl=47 time=157 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=7 ttl=47 time=156 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=11 ttl=47 time=156 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=12 ttl=47 time=158 ms
^C
--- www.wshifen.com ping statistics ---
12 packets transmitted, 5 received, 58.3333% packet loss, time 11087ms
rtt min/avg/max/mdev = 155.723/156.571/157.717/0.699 ms
```
:::tip

Sólo los usuarios habituales necesitan utilizar sudo; el usuario root no lo hace.

:::

#### 3.3 WIFI {#33-wifi}

ArmSoM-Sige7s es un módulo WiFi y una antena integrados, no necesita un dispositivo de red externo ni una antena externa.

**La imagen de la versión del servidor se conecta a Wi-Fi mediante un comando**

1. Primero, inicie sesión en el sistema Linux; Hay tres maneras de hacer esto:
 - Si el ArmSoM-Sige7s está conectado a un cable de red, puede usar SSH para iniciar sesión de forma remota en el sistema Linux.
 - Si el ArmSoM-Sige7s está conectado a un puerto serie de depuración, puede usar un terminal serie para iniciar sesión en el sistema Linux.
 - Si el ArmSoM-Sige7s está conectado a un monitor HDMI, puede iniciar sesión en el sistema Linux a través del terminal que se muestra en HDMI.

2. Utilice el comando nmcli dev wifi para escanear puntos de acceso Wi-Fi cercanos

```bash
# 1. Open the WIFI
armsom@armsom:~$ sudo nmcli r wifi on
# 2. Scan WIFI
armsom@armsom:~$ sudo nmcli dev wifi
# 3. Connect to WIFI network
armsom@armsom:~$ sudo nmcli dev wifi connect "wifi_name" password "wifi_password"
```

![wifi-nmcli-scan](/img/general-tutorial/sige6-wifi.png)

<div className="armsom-image-caption">wifi-nmcli-scan</div>


3. Utilice el comando nmcli para conectarse a una red Wi-Fi escaneada

 - Cambie wifi_name por el nombre del punto de acceso Wi-Fi al que desea conectarse
 - Cambie wifi_passwd a la contraseña del punto de acceso Wi-Fi al que desea conectarse

```bash
armsom@armsom:~$ sudo nmcli dev wifi connect "wifi_name" password "wifi_password"
Device 'wlan0' successfully activated with '31dbde81-1528-4d2b-839b-422cf88cb7d4'.
```

4. Puede verificar la dirección IP de Wi-Fi usando el comando 'ip addr show wlan0'

```bash
armsom@armsom:~$ ip addr show wlan0
4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether 0c:cd:d0:e0:96:d3 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.205/24 brd 192.168.1.255 scope global dynamic noprefixroute wlan0
       valid_lft 43029sec preferred_lft 43029sec
    inet6 fd45:d3b4:e549::468/128 scope global dynamic noprefixroute
       valid_lft 43028sec preferred_lft 43028sec
    inet6 fd45:d3b4:e549:0:20df:5d70:a5e:c43c/64 scope global dynamic noprefixroute
       valid_lft 5229sec preferred_lft 2529sec
    inet6 fe80::86c0:175a:be0d:28e1/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```

5. Puede usar el comando ping para probar la conectividad de la red Wi-Fi y puede detenerla presionando Ctrl+C.

```bash
armsom@armsom:~$ sudo ping -I wlan0 www.baidu.com
PING www.wshifen.com (103.235.46.115) from 192.168.1.205 wlan0: 56(84) bytes of data.
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=1 ttl=47 time=193 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=4 ttl=47 time=161 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=5 ttl=47 time=169 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=6 ttl=47 time=162 ms
^C
--- www.wshifen.com ping statistics ---
6 packets transmitted, 4 received, 33.3333% packet loss, time 5047ms
rtt min/avg/max/mdev = 160.909/171.260/193.269/13.133 ms
```

6. Después de usar Wi-Fi, si desea desconectarse, puede ejecutar el siguiente comando, donde wifi_name es el nombre del Wi-Fi al que está conectado.
```bash
armsom@armsom:~$ sudo nmcli con down "wifi_name"
Connection 'wifi_name' successfully deactivated (D-Bus active path: /org/freedesktop/NetworkManager/ActiveConnection/3)
```


**La imagen de edición del servidor se conecta a través de una interfaz gráfica WIFI**

1. Hay tres formas de iniciar sesión en un sistema Linux
- Si la placa de desarrollo está conectada a un cable de red, puede iniciar sesión en el sistema Linux de forma remota a través de SSH. 
- Si la placa de desarrollo tiene un puerto serie de depuración conectado, puede usar un terminal serie para iniciar sesión en el sistema Linux (use MobaXterm para el software serie, minicom no puede mostrar la interfaz gráfica). 
- Si la placa de desarrollo está conectada a un monitor HDMI, puede iniciar sesión en el sistema Linux a través del terminal que se muestra en HDMI.

2. Escriba el comando 'nmtui' en la línea de comando para abrir la interfaz de conexión Wi-Fi.

![wifi-nmcli](/img/general-tutorial/wifi-nmcli.png)

<div className="armsom-image-caption">wifi-nmcli</div>


```bash
armsom@armsom:~$ sudo nmtui
```

3. Seleccione 'Activar una conexión' y presione Enter

![wifi-nmcli-connect](/img/general-tutorial/wifi-nmcli-connect.png)

<div className="armsom-image-caption">conexión-wifi-nmcli</div>


4. Elija el punto de acceso Wi-Fi al que desea conectarse e ingrese la contraseña. Una vez conectado, aparecerá un '*' delante del nombre de Wi-Fi.

![wifi-nmcli-success](/img/general-tutorial/wifi-nmcli-success.png)

<div className="armsom-image-caption">wifi-nmcli-éxito</div>


5. Puede verificar la dirección IP de Wi-Fi usando el comando 'ip addr show wlan0'

```bash
armsom@armsom:~$ ip addr show wlan0
4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether 0c:cd:d0:e0:96:d3 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.205/24 brd 192.168.1.255 scope global dynamic noprefixroute wlan0
       valid_lft 43029sec preferred_lft 43029sec
    inet6 fd45:d3b4:e549::468/128 scope global dynamic noprefixroute
       valid_lft 43028sec preferred_lft 43028sec
    inet6 fd45:d3b4:e549:0:20df:5d70:a5e:c43c/64 scope global dynamic noprefixroute
       valid_lft 5229sec preferred_lft 2529sec
    inet6 fe80::86c0:175a:be0d:28e1/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```

6. Puede usar el comando ping para probar la conectividad de la red Wi-Fi y puede detenerla presionando Ctrl+C.

```bash
armsom@armsom:~$ sudo ping -I wlan0 www.baidu.com
PING www.wshifen.com (103.235.46.115) from 192.168.1.205 wlan0: 56(84) bytes of data.
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=1 ttl=47 time=193 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=4 ttl=47 time=161 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=5 ttl=47 time=169 ms
64 bytes from 103.235.46.115 (103.235.46.115): icmp_seq=6 ttl=47 time=162 ms
^C
--- www.wshifen.com ping statistics ---
6 packets transmitted, 4 received, 33.3333% packet loss, time 5047ms
rtt min/avg/max/mdev = 160.909/171.260/193.269/13.133 ms

```

**Métodos de prueba para la imagen de la versión de escritorio.**

1. Haga clic en el icono de configuración de red en la esquina superior derecha del escritorio. [Red disponible]. Al probar Wi-Fi, no conecte un cable Ethernet.
2. Después de conectarse a Wi-Fi, puede abrir el navegador para verificar si puede acceder a Internet.

![wifi-desktop-sig7s](/img/general-tutorial/wifi-desktop-sig7s.jpg)

<div className="armsom-image-caption">wifi-escritorio-sig7s</div>


**Configuración de red**
<div class="cards">
<a href="./getting-start/startup/#43-login-method" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🎾</i>
        </div>
        <div class="content">
            <h2>Método de inicio de sesión</h2>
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


#### 3.4BT {#34-bt}
1. Antes de usar la función Bluetooth, primero verifiquemos si el nodo del dispositivo Bluetooth existe para asegurarnos de que Bluetooth se inicialice correctamente.
```bash
armsom@armsom:~$ hciconfig -a
hci0:   Type: Primary  Bus: UART
        BD Address: 0C:CD:D0:E0:96:D4  ACL MTU: 1021:9  SCO MTU: 255:4
        UP RUNNING
        RX bytes:918 acl:0 sco:0 events:71 errors:0
        TX bytes:5480 acl:0 sco:0 commands:71 errors:0
        Features: 0xbf 0xee 0xcd 0xfe 0xd8 0x3f 0x7b 0x87
        Packet type: DM1 DM3 DM5 DH1 DH3 DH5 HV1 HV3
        Link policy: RSWITCH SNIFF
        Link mode: PERIPHERAL ACCEPT
        Name: 'armsom'
        Class: 0x7c0000
        Service Classes: Rendering, Capturing, Object Transfer, Audio, Telephony
        Device Class: Miscellaneous,
        HCI Version: 5.2 (0xb)  Revision: 0x14
        LMP Version: 5.2 (0xb)  Subversion: 0x14
        Manufacturer: RivieraWaves S.A.S (96)
```

2. A continuación, puede utilizar bluetoothctl para conectar Bluetooth.

<details className="armsom-long-code"><summary>Expandir código/comandos completos y salida (original completo)</summary>

```bash
armsom@armsom:~$ bluetoothctl
Agent registered
1. Enable Bluetooth controller
[bluetooth]# power on    
Changing power on succeeded
2. Set the controller to be discoverable
[bluetooth]# discoverable on
Changing discoverable on succeeded
[CHG] Controller 0C:CD:D0:E0:96:D4 Discoverable: yes
3. Set the controller to pairable
[bluetooth]# pairable on
Changing pairable on succeeded
4. Turn on Bluetooth device scanning
[bluetooth]# scan on
Discovery started
[NEW] Device 53:18:0C:5D:37:D7 53-18-0C-5D-37-D7
[CHG] Device 5E:16:CF:E1:CF:8A RSSI: -79
[NEW] Device 24:2A:EA:61:0F:28 Donleon  # Jot down the MAC address of the device you want to connect
[NEW] Device 20:45:30:42:40:8A V9
5. Turn off scanning
[bluetooth]# scan off
Discovery stopped
[CHG] Device 24:2A:EA:61:0F:28 RSSI is nil
[CHG] Controller 0C:CD:D0:E0:96:D4 Discovering: no
6. Set this device as a trusted device
[bluetooth]# trust 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Trusted: yes  
Changing 24:2A:EA:61:0F:28 trust succeeded
7. Pair with the device via MAC address
[bluetooth]# pair 24:2A:EA:61:0F:28
Attempting to pair with 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Connected: yes
Request confirmation
[agent] Confirm passkey 514608 (yes/no): yes     # Enter yes here, and you also need to confirm the pairing on your phone
[CHG] Device 24:2A:EA:61:0F:28 ServicesResolved: yes
[CHG] Device 24:2A:EA:61:0F:28 Paired: yes
Pairing successful    # When it shows pairing successful here, we can exit (might need to wait a bit)
8. Connect Bluetooth device
[bluetooth]# connect 24:2A:EA:61:0F:28
Attempting to connect to 24:2A:EA:61:0F:28
[CHG] Device 24:2A:EA:61:0F:28 Connected: yes
Connection successful
[CHG] Device 24:2A:EA:61:0F:28 ServicesResolved: yes  # Just show that the connection is successful here
9. View paired devices
[Donleon]# devices
Device 24:2A:EA:61:0F:28 Donleon
10. Check the details of a device
[Donleon]# info 24:2A:EA:61:0F:28
11. Remove a device
[Donleon]# remove 24:2A:EA:61:0F:28
12. Exit
[Donleon]# exit
```

</details>

Verifique que su teléfono esté emparejado con la placa de desarrollo en la configuración de Bluetooth:            
![sige7s-bt-pair](/img/general-tutorial/sige7s-bt-pair_en.png)

<div className="armsom-image-caption">par-sige7s-bt</div>


Después de una conexión exitosa, se muestra conectado en el teléfono:         
![sige7s-bt-connect](/img/general-tutorial/sige7s-bt-connect_en.png)

<div className="armsom-image-caption">sige7s-bt-conectar</div>


#### 3.5 HDMI&DP {#35-hdmidp}
Hay dos formas de conectar el Sige7s a un monitor HDMI o DP:

| Interfaz a bordo | HDMI fuera | DP fuera |
| :-------: | :-----: | :------: |
| Resolución  | 8Kp60 | 4Kp60 |

##### 1. Utilice un cable Micro HDMI para conectar el puerto de salida HDMI del monitor Sige7s y el HDMI {#1-use-a-micro-hdmi-cable-to-connect-the-hdmi-out-port-of-the-sige7s-and-the-hdmi-monitor}
- Utilice un cable de bus Micro HDMI a HDMI (requiere un cable dual HDMI adicional).               
![sige7s-MicroHDMI-a](/img/general-tutorial/sige7s-MicroHDMI-a.jpg)

<div className="armsom-image-caption">sige7s-MicroHDMI-a</div>


- Utilice un cable público Micro HDMI a HDMI (se puede conectar directamente a las pantallas HDMI)                              
![sige7s-MicroHDMI-b](/img/general-tutorial/sige7s-MicroHDMI-b.jpg)

<div className="armsom-image-caption">sige7s-MicroHDMI-b</div>


##### 2. Utilice un cable Mini DP para conectar el puerto de salida DP del Sige7s y el monitor HDMI o monitor DP: {#2-use-a-mini-dp-cable-to-connect-the-sige7ss-dp-out-port-and-the-hdmi-monitor-or-dp-monitor}
- Usando un cable Mini DP activo a HDMI macho (se puede conectar directamente a la pantalla HDMI)                                                              
![sige7s-MiniDP-a](/img/general-tutorial/sige7s-MiniDP-a.jpg)

<div className="armsom-image-caption">sige7s-MiniDP-a</div>


- Utilice un bus Mini DP a DP (requiere un cable DP dual adicional)                                                                            
![sige7s-MiniDP-b](/img/general-tutorial/sige7s-MiniDP-b.jpg)

<div className="armsom-image-caption">sige7s-MiniDP-b</div>


##### 3. Después de iniciar el sistema Linux, si el monitor genera imágenes, significa que los puertos HDMI y DP están funcionando normalmente {#3-after-starting-the-linux-system-if-the-monitor-outputs-images-it-means-hdmi-and-dp-ports-are-working-normally}

:::tip
- Muchas computadoras portátiles tienen puertos HDMI, pero sus puertos HDMI generalmente solo brindan funciones de salida y no tienen funcionalidad IN HDMI, lo que significa que no pueden mostrar las salidas HDMI de otros dispositivos en la pantalla de la computadora portátil.
- Si no aparece HDMI, primero verifique si el sistema que está utilizando es la versión de escritorio; si es la versión del servidor, solo es visible el terminal
- El cable Mini DP a HDMI debe estar activo y no puede ser pasivo

:::

#### 3.6 USB {#36-usb}

|  modelo  |Sige7s |
| ----- |  ----- | 
| USB   |  2x USB3.0, 2x USB2.0 |

:::info
información
Los puertos USB le permiten conectar un concentrador USB para ampliar la cantidad de puertos USB.

:::

##### Conecte un mouse o teclado USB para realizar pruebas {#connect-a-usb-mouse-or-keyboard-for-testing}
1. Inserte el teclado USB en el puerto USB del Sige7s
2. Conecte el Sige7s a un monitor HDMI o DP
3. Si el mouse o el teclado funcionan correctamente, el sistema operativo significa que el puerto USB funciona correctamente (el mouse solo se puede usar en sistemas de escritorio).

##### Prueba conectando USB dispositivos de almacenamiento {#testing-by-connecting-usb-storage-devices}
1. Primero, inserte una unidad USB o un disco duro externo USB en el puerto USB del ArmSoM-Sige7s
2. Si ve el resultado de sdX al ejecutar el siguiente comando, significa que la unidad USB se ha reconocido correctamente
```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0   30720000 sda
   8        1   30718976 sda1
```
3. Puede usar el comando mount para montar la unidad USB en /mnt y luego podrá ver los archivos en la unidad USB

```bash
armsom@armsom:~$ mkdir -p /test
armsom@armsom:~$ sudo mount /dev/sda1 /test/
mount: /test: /dev/sda1 already mounted on /test.
```

4. Después del montaje, puede usar el comando df -h para verificar el uso de capacidad de la unidad USB y los puntos de montaje.

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda1        30G   64K   30G   1% /test
```

##### USB Cámara {#sige7s-usb-camera}

1. Conecta una cámara USB compatible con UVC a un puerto USB host de Sige7s.

2. Usa `v4l2-ctl --list-devices` para localizar el nodo de captura de la cámara USB. En este ejemplo se usa `/dev/video40`.
```bash
v4l2-ctl --list-devices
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

#### 3.7 Ranura para tarjeta micro SD {#37-micro-sd-card-slot}

El Sige7s viene con una ranura para tarjeta microSD estándar, que se utiliza principalmente como disco de arranque del sistema o para ampliar el espacio de almacenamiento.

1. Cuando utilice una tarjeta SD como disco de inicio del sistema, simplemente inserte la tarjeta de inicio SD preparada en la ranura para tarjetas Micro SD antes de encenderlo y luego enciéndalo. El Sige7s priorizará el arranque desde la tarjeta SD.

2. Cuando utilice una tarjeta SD para ampliar el espacio de almacenamiento, puede seguir estos pasos. Primero, verifique el registro de inserción de la tarjeta SD:
```bash
armsom@armsom:~$ [  293.228591] mmc_host mmc1: Bus speed (slot 0) = 148500000Hz (slot req 150000000Hz, actual 148500000HZ div = 0)
[  293.309039] dwmmc_rockchip fe2c0000.mmc: Successfully tuned phase to 155
[  293.309114] mmc1: new ultra high speed SDR104 SDHC card at address 0001
[  293.310505] mmcblk1: mmc1:0001 ASTC 7.44 GiB
[  293.326321]  mmcblk1: p1 p2
```
De la información de salida, se puede ver que el sistema ha reconocido la tarjeta SD insertada (mmcblk1, capacidad 7.44 GiB, particiones p1 y p2), y luego confirmamos la información del dispositivo de la tarjeta SD.

```bash
armsom@armsom:~$ sudo fdisk -l /dev/mmcblk1
Disk /dev/mmcblk1: 7.44 GiB, 7990149120 bytes, 15605760 sectors
Units: sectors of 1 * 512 = 512 bytes
Sector size (logical/physical): 512 bytes / 512 bytes
I/O size (minimum/optimal): 512 bytes / 512 bytes
Disklabel type: gpt
Disk identifier: BDFDC9CF-2FC3-46BB-AF10-C9DF254BB1E2

Device           Start      End  Sectors  Size Type
/dev/mmcblk1p1   32768  1081343  1048576  512M Linux extended boot
/dev/mmcblk1p2 1081344 15605726 14524383  6.9G Linux filesystem
```
Puede ver que la partición del sistema de archivos es /dev/mmcblk1p2. A continuación, adjuntamos nuestra tarjeta SD de la siguiente manera

```bash
armsom@armsom:~$ sudo mkdir -p /mnt/sdcard
armsom@armsom:~$ sudo mount /dev/mmcblk1p2 /mnt/sdcard
[  491.938107] EXT4-fs (mmcblk1p2): recovery complete
[  491.939897] EXT4-fs (mmcblk1p2): mounted filesystem with ordered data mode. Quota mode: disabled.
mount: (hint) your fstab has been modified, but systemd still uses
       the old version; use 'systemctl daemon-reload' to reload.
armsom@armsom:~$ df -h /mnt/sdcard
Filesystem      Size  Used Avail Use% Mounted on
/dev/mmcblk1p2  6.8G  6.6G     0 100% /mnt/sdcard
armsom@armsom:~$ cd /mnt/sdcard/
armsom@armsom:~$ ls
bin   dev  home  lost+found  mnt  proc  run   snap  swapfile  tmp  var
boot  etc  lib   media       opt  root  sbin  srv   sys       usr
```

#### 3.8Audio {#38-audio}

##### 1. Verifique la tarjeta de sonido en el sistema. {#1-check-the-sound-card-in-the-system}

```bash
armsom@armsom:~$ aplay -l
**** List of PLAYBACK Hardware Devices ****
card 0: rockchipdp0 [rockchip-dp0], device 0: rockchip-dp0 spdif-hifi-0 [rockchip-dp0 spdif-hifi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
card 1: rockchiphdmi0 [rockchip-hdmi0], device 0: rockchip-hdmi0 i2s-hifi-0 [rockchip-hdmi0 i2s-hifi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
card 2: rockchipes8316c [rockchip,es8316-codec], device 0: dailink-multicodecs ES8316 HiFi-0 [dailink-multicodecs ES8316 HiFi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
```
Entre la información de la tarjeta de sonido enumerada, `card 2: rockchipes8316c` es el códec de audio es8316 integrado, que se utiliza para la entrada (micrófono) y salida (reproducción de audio) del conector de auriculares 3.5mm.

##### 2. Habilitar servicios de audio {#2-enable-audio-services}
Antes de probar la grabación y reproducción, primero ejecutamos el siguiente comando para automatizar la configuración de audio
```bash
armsom@armsom:~$ sudo systemctl start es8316-audio-setup
```

##### 3. grabar audio {#3-record-audio}
Esta característica requiere que los auriculares admitan la funcionalidad del micrófono y graben audio usando el comando arecord.
```bash
armsom@armsom:~$ arecord -D hw:2,0 -f S16_LE -r 44100 -c 2 -d 5 /tmp/record.wav
Recording WAVE '/tmp/record.wav' : Signed 16 bit Little Endian, Rate 44100 Hz, Stereo
```
##### 4. Reproducir audio {#4-play-audio}
```bash
armsom@armsom:~$ aplay -D hw:2,0 /tmp/record.wav
Playing WAVE '/tmp/record.wav' : Signed 16 bit Little Endian, Rate 44100 Hz, Stereo
```

#### 3.9 40 PIN {#39-40-pin}

Sige ofrece un socket de 40-pin GPIO compatible con la mayoría de aplicaciones de sensores del mercado.

##### método cableado-armbian {#wiring-armbian-method}

Descargue el código de cableadoOP a la placa de desarrollo. [cableado-armbian](https://github.com/ArmSoM/wiring-armbian)

- Después de descargar el código de cableadoOP, primero compílelo e instálelo, luego ejecute el siguiente comando:
```bash
armsom@armsom:~$ cd wiring-armbian/
armsom@armsom:~$ ./build clean
armsom@armsom:~$ ./build
```

- Después de la compilación, el resultado del comando test gpio readall es el siguiente
```bash
 armsom@armsom:~$ gpio readall
 +------+-----+----------+--------+---+  ArmSoM-Sige7s +---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 |      |     |     3.3V |        |   |  1 || 2  |   |        | 5V       |     |      |
 |   29 |   0 | I2C1_SDA |   ALT9 | 1 |  3 || 4  |   |        | 5V       |     |      |
 |   28 |   1 | I2C1_SCL |   ALT9 | 1 |  5 || 6  |   |        | GND      |     |      |
 |   47 |   2 | GPIO1_B7 |   ALT3 | 0 |  7 || 8  | 1 | ALT10  | UART2_TX | 3   | 13   |
 |      |     |      GND |        |   |  9 || 10 | 1 | ALT10  | UART2_RX | 4   | 14   |
 |  128 |   5 | GPIO4_A0 |     IN | 0 | 11 || 12 | 1 | IN     | GPIO1_A7 | 6   | 39   |
 |  129 |   7 | GPIO4_A1 |     IN | 0 | 13 || 14 |   |        | GND      |     |      |
 |  130 |   8 | GPIO4_A2 |     IN | 0 | 15 || 16 | 1 | ALT10  | UART6_TX | 9   | 33   |
 |      |     |     3.3V |        |   | 17 || 18 | 1 | ALT10  | UART6_RX | 10  | 32   |
 |   43 |  11 |  SPI0_TX |     IN | 0 | 19 || 20 |   |        | GND      |     |      |
 |   42 |  12 |  SPI0_RX |     IN | 0 | 21 || 22 | 1 | IN     | GPIO1_B0 | 13  | 40   |
 |   44 |  14 | SPI0_CLK |     IN | 1 | 23 || 24 | 1 | IN     | SPI0_CS0 | 15  | 45   |
 |      |     |      GND |        |   | 25 || 26 | 1 | IN     | SPI0_CS1 | 16  | 46   |
 |  136 |  17 | I2C6_SDA |   ALT9 | 1 | 27 || 28 | 1 | ALT9   | I2C6_SCL | 18  | 137  |
 |  131 |  19 | GPIO4_A3 |     IN | 0 | 29 || 30 |   |        | GND      |     |      |
 |  132 |  20 | GPIO4_A4 |     IN | 0 | 31 || 32 | 1 | ALT11  | PWM2     | 21  | 105  |
 |  133 |  22 | GPIO4_A5 |     IN | 0 | 33 || 34 |   |        | GND      |     |      |
 |  134 |  23 | GPIO4_A6 |     IN | 0 | 35 || 36 | 1 | IN     | GPIO4_B2 | 24  | 138  |
 |  135 |  25 | GPIO4_A7 |     IN | 0 | 37 || 38 | 1 | IN     | GPIO4_B3 | 26  | 139  |
 |      |     |      GND |        |   | 39 || 40 | 1 | IN     | GPIO3_C3 | 27  | 115  |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+  ArmSoM-Sige7s +---+--------+----------+-----+------+
```

- Configure el puerto GPIO como modo de salida, donde el tercer parámetro requiere el índice WPI correspondiente a la entrada del pin

```bash
armsom@armsom:~$ gpio mode 5 out
```

- Leer el estado de nivel actual del pin correspondiente.
```bash
armsom@armsom:~$ gpio read 5
0
```

- Establezca la salida del puerto GPIO en un nivel alto. Después de la configuración, puede usar un multímetro para medir el voltaje en los pines. Si es 3.3V, significa que la configuración de alto nivel fue exitosa

```bash
armsom@armsom:~$ gpio write 5 1
armsom@armsom:~$ gpio read 5
1
```

- Configure la salida del puerto GPIO en nivel bajo. Después de la configuración, puede usar un multímetro para medir el voltaje en los pines. Si es 0V, significa que el nivel bajo se estableció correctamente
```bash
armsom@armsom:~$ gpio write 5 0
armsom@armsom:~$ gpio read 5
0
```                                 
- Las otras configuraciones de pines son similares; simplemente cambie el número de serie de wPi para que coincida con el número de serie del pin

#### 3.10 LED RGB {#310-rgb-led}

El Sige7s tiene un indicador de usuario (luz verde) y un indicador de encendido (luz roja).

- Luz de usuario Por defecto está apagada y puede ser controlada por el usuario.

- Luz indicadora de encendido De forma predeterminada, su modo siempre encendido significa que el sistema está funcionando normalmente.

Las luces del usuario se pueden controlar mediante comando

```bash
armsom@armsom:~$ echo 1 | sudo tee /sys/class/leds/led2-green-usr/brightness （Light up）
armsom@armsom:~$ echo 0 | sudo tee /sys/class/leds/led2-green-usr/brightness （Close）
armsom@armsom:~$ echo heartbeat | sudo tee /sys/class/leds/led2-green-usr/trigger （Heartbeat light）
```

#### 3.12 RTC {#312-rtc}

- El Sige7s integra un chip de reloj RTC **LK8563** dentro del tablero. 

```bash
armsom@armsom:~$ dmesg | grep -w rtc
[    1.774649] rtc-hym8563 6-0051: rtc information is invalid
[    1.783043] rtc-hym8563 6-0051: registered as rtc0
[    1.784043] rtc-hym8563 6-0051: setting system clock to 2021-01-01T12:00:00 UTC (1609502400)
```

- Busque rtc0, luego use el siguiente comando para configurar la hora del sistema y sincronizarlo con rtc0.

```bash
# Read the current time from the RTC chip
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 04:10:12.869672+08:00

# Check the system's current time
armsom@armsom:~$ date
Tue Apr 28 04:11:21 AM CST 2026

# Set system time
armsom@armsom:~$ sudo date -s "2026-07-13 10:30:00"
Mon Jul 13 10:30:00 AM CST 2026

# Write the system's current time to the RTC
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0

# Then read the current time from the RTC chip
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-07-13 10:30:58.518923+08:00
```

- Apague la batería del RTC (apague la alimentación), espere 10 minutos o más, luego reinicie el Sige7s y verifique la hora del RTC.

```bash
# Because the RTC lost power and the data was lost, when I use the hwclock command to check the RTC clock, it goes back to the previous initial date.
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 03:50:21.479385+08:00
```

#### 3.13 MIPI-CSI {#313-mipi-csi}

| Puerto | Módulo de cámara | Resolución y frecuencia de fotogramas del sensor | Puente CIF |
| --- | --- | --- | --- |
| MIPI-CSI (J10) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#sige7s-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recorte)<br/>640×480 @ 30 fps | `rkcif-mipi-lvds2` |
| MIPI-CSI (J10) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#sige7s-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recorte)<br/>640×480 @ 30 fps | `rkcif-mipi-lvds2` |

:::caution Atención

**Desconecta la alimentación antes de conectar o retirar el cable plano.** Desactiva `I2C8-M4`.

:::

![armsom-sige7s-mipi-csi](/img/lm/armsom-sige7s-mipi-csi.png)

**Activar la cámara desde la línea de comandos (todos los sistemas)**

J10 usa `0x10` de forma predeterminada. Para usar `0x1a`, añade `#` al inicio de la primera línea `dtoverlay` y quítalo de la segunda.

```bash
sudo nano /boot/uEnv/uEnvarmsom-sige7s.txt
```

```ini
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
dtoverlay=/dtb/overlay/rk3588s-armsom-sige7s-camera-imx219-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3588s-armsom-sige7s-armsom-camera-module2-imx219-j10-overlay.dtbo
```

**Menú gráfico · solo ArmSoM OS (Debian 12 personalizado)**

Ejecute `sudo armsom-overlay` en una terminal. Use ↑/↓ y la barra espaciadora para desmarcar el módulo anterior y seleccionar el nuevo en el mismo puerto. Pulse Esc, seleccione **OK** en **Review** y pulse Enter. Consulte la [guía de overlays](/advanced-manual/overlay#menu-config).

Después de guardar los cambios con cualquiera de los dos métodos, ejecute `sudo reboot`. Si falta el overlay, actualice el kernel y los archivos del árbol de dispositivos de la placa.

**Identificar la salida del ISP**

Compruebe que `/dev/media1` corresponde al nombre CIF de la tabla. Sustituya `/dev/video11` por el nodo devuelto para `rkisp_mainpath`.

```bash
v4l2-ctl --list-devices
media-ctl -d /dev/media1 -p
media-ctl -d /dev/media1 -e rkisp_mainpath
sudo systemctl start rkaiq_3A.service
```

<details>
<summary>Instalar las herramientas de captura si es necesario</summary>

Si el sistema no encuentra `gst-launch-1.0`, ejecute los siguientes comandos.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

Puede capturar fotos y vídeos en las ediciones de escritorio y Server. La vista previa requiere un escritorio. Pulse `Ctrl+C` para salir. [Aplicaciones de cámara de ArmSoM](/advanced-manual/armsom-camera)

<span id="armsom-sige7s-is-compatible-with-the-following-two-imx219-cameras" className="armsom-section-anchor" />

##### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#sige7s-csi-imx219}

[Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) · [ArmSoM Camera Module 2](/armsom-camera-module2)

La cámara arranca a 3280×2464 @ 15 fps. Para cambiar de modo, detenga todas las capturas y ejecute uno de los siguientes comandos. El cambio reinicia el servicio 3A.

| IMX219 | Debian 12 / Ubuntu 22.04 | Ventana de vista previa |
| --- | --- | --- |
| 3280×2464 @ 15 fps | `sudo armsom-camera-mode 3280x2464` | 820×616 |
| 1640×1232 @ 30 fps | `sudo armsom-camera-mode 1640x1232` | 820×616 |
| 1920×1080 @ 30 fps | `sudo armsom-camera-mode 1920x1080` | 960×540 |
| 640×480 @ 30 fps | `sudo armsom-camera-mode 640x480` | 640×480 |

Consulte el modo y el nodo de vídeo con `armsom-camera-mode --camera imx219 status`. Los ejemplos usan el modo predeterminado. Al cambiarlo, ajuste `width`, `height` y `framerate`.

**Capturar una imagen JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=30 ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=imx219.jpg
```

**Grabar unos 10 segundos de vídeo H.264 (MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=150 ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219.mp4
```

**Vista previa en el escritorio (tamaño de la ventana: 820×616)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    videoscale ! video/x-raw,width=820,height=616 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>Grabar a 1920×1080 y 30 fps (unos 10 segundos)</summary>

```bash
sudo armsom-camera-mode 1920x1080
armsom-camera-mode --camera imx219 status
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219-1080p.mp4
```

</details>

Detenga la captura y ejecute `sudo armsom-camera-mode --camera imx219 reset` o reinicie la placa para volver a 3280×2464 a 15 fps.

<details>
<summary>Cambiar de modo en imágenes antiguas</summary>

Si falta `armsom-camera-mode`, actualice a una imagen RK3588S que incluya la herramienta. `export GST_V4L2SRC_MAX_RESOLUTION=3840x2464` solo aumenta el límite de altura en la terminal actual.

</details>

![IMX219 · ISP](/img/lm/armsom-sige7s-isp.jpg)

#### 3.14 MIPI DSI {#314-mipi-dsi}

ArmSoM-Sige7s MIPI Interfaz DSI compatible con wareshare (compatible con Raspberry Pi) Pantalla de 7 pulgadas, enlace de compra:           
https://item.taobao.com/item.htm?id=646210381978

##### 1. Conecte el cable flexible como se muestra en el siguiente diagrama. {#1-connect-the-flex-cable-as-shown-in-the-diagram-below}
- #### conector DSI {#dsi-connector}
  Utilice 15 canales de cable plano flexible (FFC) para conectar ① el conector FFC de la pantalla y ② los SIGE7s MIPI DSI
- #### GPIO encabezados de pines {#gpio-pin-headers}
  Utilice un cable de alimentación GPIO para conectar la pantalla ③ en la interfaz 5V y GND y ④ los pines 5V y GND en el 40pin Sige7s, como el pin 4 y el pin 6 (si se utiliza el pin 6 aquí, el pin del puerto serie GND debe conectarse a otros pines GND).

![sige7s-display-7-hd](/img/general-tutorial/display-7-hd-sige7s.jpg)

<div className="armsom-image-caption">sige7s-display-7-hd</div>


##### 2. De forma predeterminada, el sistema apaga la pantalla MIPI-DSI. Para encenderlo, siga estos pasos para habilitar la superposición de la pantalla LCD {#2-by-default-the-system-turns-off-the-mipi-dsi-screen-to-turn-it-on-follow-these-steps-to-enable-the-lcd-display-overlay}
```bash
armsom@armsom:~$ sudo vi /boot/uEnv/uEnvarmsom-sige7s.txt
#Find this part and just uncomment the line below to enable the overlay:
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7s-display-800x480-7hd-overlay.dtbo
armsom@armsom:~$ sudo reboot  #Save and restart after exiting
```
Después de activar la superposición, observe si la pantalla LCD se muestra y ingresa al escritorio.

#### 3.15CPU/GPU/NPU/DDR {#315-cpugpunpuddr}

A continuación se detallan los métodos para configurar las configuraciones de CPU, GPU, NPU DDR, fijación de frecuencia y modo de rendimiento para ArmSoM-Sige7s

##### Frecuencia fija {#fixed-frequency}
###### Frecuencia fija de la CPU {#cpu-fixed-frequency}
Las CPU ArmSoM-Sige7s constan de procesadores 4 A55 + 4 A76, administrados por separado en grupos 3. Los nodos son:


<details className="armsom-long-code"><summary>Expandir código/comandos completos y salida (original completo)</summary>

```bash
armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy0  （Corresponding to 4 A55：CPU0-3）
affected_cpus               related_cpus                   scaling_max_freq
cpuinfo_cur_freq            scaling_available_frequencies  scaling_min_freq
cpuinfo_max_freq            scaling_available_governors    scaling_setspeed
cpuinfo_min_freq            scaling_cur_freq               stats
cpuinfo_transition_latency  scaling_driver
ondemand                    scaling_governor

armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy4  （Corresponding to 2 A76：CPU4-5）
affected_cpus               related_cpus                   scaling_max_freq
cpuinfo_cur_freq            scaling_available_frequencies  scaling_min_freq
cpuinfo_max_freq            scaling_available_governors    scaling_setspeed
cpuinfo_min_freq            scaling_cur_freq               stats
cpuinfo_transition_latency  scaling_driver
ondemand                    scaling_governor

armsom@armsom:~$ ls /sys/devices/system/cpu/cpufreq/policy6   （Corresponding to 2 A76：CPU6-7）
affected_cpus               related_cpus                   scaling_max_freq
cpuinfo_cur_freq            scaling_available_frequencies  scaling_min_freq
cpuinfo_max_freq            scaling_available_governors    scaling_setspeed
cpuinfo_min_freq            scaling_cur_freq               stats
cpuinfo_transition_latency  scaling_driver
ondemand                    scaling_governor

armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_frequencies # Get the current CPU-supported frequency points
408000 600000 816000 1008000 1200000 1416000 1608000 1800000 2016000 2208000 2256000 
armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_governors # Get the CPU's running mode
interactive conservative ondemand userspace powersave performance schedutil 
# The default is the on-demand frequency scaling mode: ondemand (if you want to restore it, just set it to this mode)
```

</details>

**<font color='red'>Nota: Las siguientes operaciones deben realizarse como usuario root</font>**

###### Establecer frecuencia manual {#set-manual-frequency}
```bash
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq
600000   # Check current frequency
armsom@armsom:~$ echo userspace | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null  # Manual fixed-frequency mode:userspace
armsom@armsom:~$ echo 1608000 | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_setspeed > /dev/null  # Set the frequency to 1,608,000
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq    # Check if the setup was successful
1608000
```
Los otros dos grupos de CPU están configurados de manera similar; simplemente opere el nodo correspondiente.

###### Frecuencia fija de GPU {#gpu-fixed-frequency}
###### Ruta del nodo GPU {#gpu-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/fb000000.gpu
available_frequencies  governor  name              target_freq
available_governors    load      polling_interval  timer
cur_freq               max_freq  power             trans_stat
device                 min_freq  subsystem         uevent
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/available_frequencies  # Get GPU-supported frequency bands
1000000000 900000000 800000000 700000000 600000000 500000000 400000000 300000000  
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/available_governors  # Get the mode in which the GPU is running
rknpu_ondemand dmc_ondemand userspace powersave performance simple_ondemand
```
El valor predeterminado es el modo de escala de frecuencia general bajo demanda: simple_ondemand (para restaurar, simplemente configúrelo en este modo).

###### Establecer frecuencia manual {#set-manual-frequency-1}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/cur_freq # Check current frequency
300000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/fb000000.gpu/governor > /dev/null  # Manual fixed-frequency mode: userspace
armsom@armsom:~$ echo 600000000 | sudo tee /sys/class/devfreq/fb000000.gpu/userspace/set_freq > /dev/null  # Set the frequency to 600,000,000
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/cur_freq  # Check if it's set up successfully
600000000
```

###### Frecuencia fija NPU {#npu-fixed-frequency}
###### Ruta del nodo NPU {#npu-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/fdab0000.npu/
available_frequencies  device    max_freq  power        trans_stat
available_governors    governor  min_freq  subsystem    uevent
cur_freq               load      name      target_freq
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/available_frequencies  # Get the frequency bands supported by the NPU
300000000 400000000 500000000 600000000 700000000 800000000 900000000 1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/available_governors # Get the mode in which the NPU is running
rknpu_ondemand dmc_ondemand userspace powersave performance simple_ondemand
```
El valor predeterminado es el modo de frecuencia bajo demanda: rknpu_ondemand (para restaurar, simplemente configúrelo en este modo).

###### Establecer frecuencia manual {#set-manual-frequency-2}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/cur_freq # Check current NPU frequency
1000000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/fdab0000.npu/governor > /dev/null  # Manual Frequency Mode: userspace
armsom@armsom:~$ echo 600000000 | sudo tee /sys/class/devfreq/fdab0000.npu/userspace/set_freq > /dev/null  # Set the frequency to 600,000,000
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/cur_freq  # Check if it's set up successfully
600000000
armsom@armsom:~$ sudo cat /sys/kernel/debug/rknpu/load # Check the NPU load
NPU load:  Core0:  0%, Core1:  0%, Core2:  0%,
```

###### Frecuencia fija DDR {#ddr-fixed-frequency}
###### Ruta del nodo DDR {#ddr-node-path}
```bash
armsom@armsom:~$ ls /sys/class/devfreq/dmc/
available_frequencies  downdifferential  min_freq   system_status  upthreshold
available_governors    governor          name       target_freq
cur_freq               load              power      trans_stat
device                 max_freq          subsystem  uevent
armsom@armsom:~$ cat /sys/class/devfreq/dmc/available_frequencies # Get DDR-supported frequency bands
528000000 1068000000 1560000000 2112000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/available_governors # Get the mode in which DDR is running
rknpu_ondemand dmc_ondemand userspace powersave performance simple_ondemand
```
El valor predeterminado es el modo de frecuencia bajo demanda: dmc_ondemand (para restaurarlo, simplemente configúrelo en este modo).

###### Establecer frecuencia manual {#set-manual-frequency-3}
```bash
armsom@armsom:~$ cat /sys/class/devfreq/dmc/cur_freq # Check current frequency
528000000
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/dmc/governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 1560000000 | sudo tee /sys/class/devfreq/dmc/userspace/set_freq > /dev/null  # Set the frequency to 1560000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/cur_freq   # Check if the setup was successful
1560000000
```

##### Modo de rendimiento {#performance-mode}
```bash
armsom@armsom:~$ echo performance | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/fb000000.gpu/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/dmc/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/fdab0000.npu/governor > /dev/null
```

<span id="doc-section-6" className="armsom-section-anchor" />

## Certificado de producto {#product-certificate}

### CE/FCC/RoHS {#ce--fcc--rohs}

## Declaración de suministro {#supply-statement}

El ArmSoM-Sige7s se producirá al menos hasta el 2034 de enero.

## Comprar muestras {#purchase-samples}
ArmSoM tienda online: [https://www.armsom.org/product-page/sige7s](https://www.armsom.org/product-page/sige7s)
 
ArmSoM Tienda online Aliexpress: [https://www.aliexpress.com/item/1005013466912805.html?gatewayAdapt=4itemAdapt](https://www.aliexpress.com/item/1005013466912805.html?gatewayAdapt=4itemAdapt)

ArmSoM Tienda Taobao: [https://item.taobao.com/item.htm?id=1094853240285](https://item.taobao.com/item.htm?id=1094853240285)

OEM y ODM, póngase en contacto con: sales@armsom.org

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

Sin medidas de enfriamiento efectivas, la temperatura de la superficie del chip principal puede exceder los 60 grados. Al manipular el dispositivo, evite el contacto directo con el SoC y los inductores de potencia circundantes para evitar quemaduras. Asegúrese de que el ambiente esté bien ventilado durante el funcionamiento para evitar la acumulación de calor localizada, que podría provocar un sobrecalentamiento. Además, no coloque el dispositivo bajo la luz solar directa. Seleccione una solución de refrigeración de terceros adecuada para las condiciones de funcionamiento.

:::
