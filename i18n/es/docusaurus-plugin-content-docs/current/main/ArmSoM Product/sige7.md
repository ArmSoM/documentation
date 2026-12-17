---
title: "ArmSoM Sige7 | RK3588 Documentación de computadora de placa única"
description: "ArmSoM Sige7 es una computadora de placa única RK3588 para IA perimetral, desarrollo integrado de alta velocidad y multimedia 8K, con una CPU de núcleo 8, rendimiento de NPU de hasta 6 TOPS, doble 2.5GbE y PCIe expansión."
keywords: [ArmSoM Sige7, RK3588 SBC, edge AI computer, 8K multimedia, dual 2.5GbE, PCIe]
sidebar_label: "Sige7"
sidebar_position: 2
slug: /armsom-sige7
image: /img/sige/sige7-bananer.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';


import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-sige7" className="armsom-section-anchor" />

<ProductIntro model="sige7" title="Introducción del producto: Sige7" />

Conozcamos Sige7 en 5 minutos.

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Descripción general {#overview}

El ArmSoM-Sige7 funciona con el último procesador insignia de Rockchip, RK3588, octa-core 64-bit, con una frecuencia máxima de 2.4GHz, una 6 TOPS NPU y hasta 32GB de RAM. 

![ArmSoM-sige7](/img/sige/sige7-bananer.png)

<div className="armsom-image-caption">ArmSoM-sige7</div>


:::tip
 Rockchip RK3588
- [ArmSoM-Sige7](./armsom-sige7) SBC con IA;
- [ArmSoM-AIM7](./armsom-aim7) AIM7 tablero central, [ArmSoM-AIM-IO](./armsom-aim7#aim-io)  Junta IO de AIM Companion;
- [ArmSoM-LM7](./armsom-lm7) placa base LGA, [ArmSoM-W3](./armsom-w3) kit para fabricar placas base LGA;

Con el poderoso ecosistema y la variedad de módulos de extensión, ArmSoM puede ayudar a los usuarios a pasar fácilmente de ideas a prototipos y producción en masa, lo que la convierte en una plataforma creativa ideal para creadores, soñadores y aficionados.

:::

Sige 7 se aplica a diversas aplicaciones, como PC ARM, informática de punta, servidores en la nube, inteligencia artificial, informática en la nube, realidad virtual/aumentada, blockchain, NVR inteligentes y más.
 

### Parámetro clave {#key-parameter}

- **SoC**: Rockchip RK3588
- **CPU**: 4x Cortex-A76 @ 2.4GHz + 4x Cortex-A55 @ 1.8GHz, 8nm
- **GPU**: BRAZO Mali-G610 MP4 
- **NPU**: Hasta 6 TOPS (INT8), admite computación mixta INT4/INT8/INT16
- **VPU/códec**:
  - **Decodificación de hardware**: 8K@60fps H.265/VP9/AVS2, 8K@30fps H.264 AVC/MVC, 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8  
  - **Codificación de hardware**: 8K@30fps H.265 / H.264
- **RAM**: 8GB/16GB/32GB (máximo 32GB) 64bit LPDDR4/LPDDR4x
- **Almacenamiento**: 64GB/128GB eMMC
- **WIFI/BT**: IEEE 802.11a/b/g/n/ac/ax WIFI6 y BT5 [AP6275P](https://www.ampak.com.tw/tw/product/WiFi-Bluetooth/Stamp-Type-2T2R/AP6275P)
- **Voltaje de funcionamiento**: Amplio voltaje de entrada, 5V a 23V (±5% de tolerancia)
- **Temperatura de funcionamiento**: 0°C ~ 80°C  
- **OS**: 
  - **Oficial**: Android 12.0, Debian 11, Buildroot
  - **3tercera fiesta**: Armbian, Ubuntu 22.04, Ubuntu 24.04, Arco Linux, openSUSE
- **PCB**: 12-capa
- **Peso**: 46.6g
- **Tamaño**: 92mm × 62mm x 14.6mm

<span id="doc-section-2" className="armsom-section-anchor" />

## Empezando {#getting-started}

<a href="#sige-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>✈️</i>
        </div>
        <div class="content">
            <h2>Sige7 Manual de usuario</h2>
            <p>Cómo empezar a utilizar tu Sige</p>
        </div>
    </div>
</a>





<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Información de hardware {#hardware}

### Interfaz de hardware {#hardware-interface}

![ArmSoM-Sige7 front & back](/img/sige/armsom-sige7-layout.jpg)

<div className="armsom-image-caption">ArmSoM-Sige7 frente &amp; espalda</div>

![ArmSoM-sige7-Metal-shell](/img/sige/sige7-Metal-shell.jpeg)

<div className="armsom-image-caption">ArmSoM-sige7-carcasa-metalica</div>


:::tip

Hay dos puertos Tipo-C idénticos en Sige7, pero solo el puerto Tipo-C (solo PD) es para entrada de energía.

:::
 
### Especificaciones de hardware {#hardware-spec}
<details>
    <summary>
        Sige7 Especificaciones de hardware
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
            <th><li>RockChip RK3588</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3588 Quad-Core Cortex-A76@ 2.4GHz+Quad-CoreCortex-A55@ 1.8GHz，8nm proceso</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>GPU Mali-G610 MP4 (4x256KB caché L2)</li><li>Soporta OpenGL ES3.2/OpenCL2.2/Vulkan1.1</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS@INT8(3 Núcleo NPU)</li><li>Admite computación mixta INT4/INT8/INT16</li><li>Admite marcos como TensorFlow, MXNet, PyTorch, Caffe, Tflite, Onnx NN, Android NN, etc.</li></th>
        </tr>
         <tr>
            <th>VPU/códec</th>
            <th><li>Decodificación de hardware: 8K@60fps H.265/VP9/AVS2, 8K@30fps H.264 AVC/MVC, 4K@60fps AV1 y 1080P@60fps MPEG-2/-1/VC-1/VP8</li><li>Codificación de hardware: 8K@30fps H.265 / H.264</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>ISP 48MP integrado con HDR y 3DNR</li></th>
        </tr>
        <tr >
            <th>RAM</th>
            <th><li>8GB/16GB/32GB（max 32GB ）64bit LPDDR4/LPDDR4x</li></th>
        </tr>
        <tr >
            <th>destello</th>
            <th><li>32GB/64GB/128GB eMMC</li><li>Admite expansión de tarjeta MicroSD</li><li>M.2 Zócalo M-KEY: PCIe3.0 NVMe SSD</li></th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>1x M.2 Tecla M (PCIe 3.0 4-carriles). Compatibilidad con SSD ampliable para tarjetas SSD 2280/2260/2242/2230 M.2 </li></th>
        </tr>
        <tr>
            <th>Redes</th>
            <th><li>2x 2.5G Ethernet</li><li>IEEE integrado 802.11a/b/g/n/ac/ax WIFI6 y BT5 (AP6275P)</li></th>
        </tr>
        <tr>
            <th>Salida de vídeo</th>
            <th><li>1x HDMI 2.1, soporta 8K@60fps</li><li>1x MIPI DSI hasta 4K@60fps</li><li>1x DP 1.4 hasta 8K@30fps</li></th>
        </tr>
        <tr>
            <th>Entrada de vídeo</th>
            <th><li>2x 4-carril MIPI CSI, hasta 2.5Gbps por carril</li></th>
        </tr>
        <tr>
            <th>Audio</th>
            <th><li>1x HDMI salida de audio</li><li>1x salida de audio HP</li><li>1x USB Tipo-C 3.0 (DP1.4) salida de audio</li></th>
        </tr>
        <tr>
            <th>USB</th>
            <th><li>1x USB 3.0 (USB 3.1 Gen 1), hasta 5Gbps</li><li>1x USB Tipo-C 3.0(DP1.4/OTG)</li><li>1x USB 2.0 High（480Mbps）/Full（12Mbps）/Low-Speed（1.5Mbps） modos </li></th>
        </tr>
        <tr>
            <th>40-PIN</th>
            <th><li>Totalmente compatible con el encabezado Raspberry Pi 40-PIN para conectar abundantes módulos adicionales </li><li>Soporta UART/SPI/I2C/I2S/PWM/ADC/5V Potencia/3.3V Potencia</li></th>
        </tr>
        <tr>
            <th>Otro</th>
            <th><li>1x 5V interfaz del ventilador</li><li>1x conector de batería para chip RTC de bajo consumo HYM8563TS </li><li>2x LED: el LED verde parpadea al iniciar el sistema, el LED rojo es controlable por el usuario</li></th>
        </tr>
        <tr>
            <th>Entrada de energía</th>
            <th><li>Amplio rango de voltaje de entrada 5V-23V: Admite USB PD tipo C 2.0, 9V/2A, 12V/2A, 15V/2A, 20V/2A</li></th>
        </tr>
        <tr>
            <th>Botones</th>
            <th><li>1x Botón PWRON para dormir/despertar</li><li>1x Botón de reinicio para reiniciar</li><li>1x Botón Maskrom para el modo de grabación de Maskrom</li></th>
        </tr>
        <tr>
            <th>Soporte de sistema operativo</th>
            <th><li>Oficial: ：Android 12.0，Debian11，Buildroot</li><li>3tercera parte：Armbian，Ubuntu 20.04，Ubuntu22.04，Kylin OS</li></th>
        </tr>
        <tr>
            <th>Dimensiones</th>
            <th><li>92 mm x 62mm</li></th>
        </tr>
        <tr>
            <th>Temperatura de funcionamiento</th>
            <th><li>0℃ ~ 80℃</li></th>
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

### RK3588 Diagrama de bloques {#rk3588-block-diagram}

<details>
    <summary>
        RK3588 Diagrama de bloques
    </summary>
    <img
  src="/img/sige/rk3588.png"
  alt="rk3588 block diagram"
  className="session-details-live-video"/>
</details>

### Definiciones de pines de hardware {#hardware-pin-definitions}

<details>
    <summary>
        40-encabezado PIN
    </summary>
   
<div className='gpio_style'>

| GPIO número |  Función |   Alfiler    |  Alfiler     |  Función  | GPIO número |
 :-----------: | :-------------: | :--------: | :--------: | :--------: | :------------: | 
|             |   +3.3V   | <div className='red'>1</div>  |  <div className='red'>2</div>   |   +5.0V  |             |
|     139     | I2S1_SDO2_M0 / I2C7_SDA_M3 / UART8_CTSN_M0 / PWM15_IR_M1 / CAN1_TX_M1 / GPIO4_B3 /| <div className='green'>3</div>  |  <div className='red'>4</div>   |   +5.0V    |           |             |
|     138     | I2S1_SDO1_M0 / I2C7_SCL_M3 / UART8_RTSN_M0 /  PWM14_M1   / CAN1_RX_M1 / GPIO4_B2  |  <div className='green'>5</div>  | <div className='black'>6</div>  |    GND    |           |             |
|     115     | SPI1_CS1_M1 / I2C8_SDA_M4 / UART7_CTSN_M1 / PWM15_IR_M0 / GPIO3_C3  |  <div className='green'>7</div>  | <div className='green'>8</div>  |  GPIO0_B5 / <div className='orange-txt'>UART2_TX_M0</div> / I2C1_SCL_M0 / I2S1_MCLK_M1  / JTAG_TCK_M2|     13      |
|             |   GND    |  <div className='black'>9</div>  | <div className='green'>10</div> |  GPIO0_B6  / <div className='orange-txt'>UART2_RX_M0</div> / I2C1_SDA_M0 / I2S1_SCLK_M1 /  JTAG_TMS_M2  |     14      |
|     113     |  SPI1_CLK_M1 / UART7_RX_M1 / GPIO3_C1  | <div className='green'>11</div>  | <div className='green'>12</div> |  GPIO3_B5  / CAN1_RX_M0 / PWM12_M0  /UART3_TX_M1 / I2S2_SCLK_M1 |     109     |
| 112 |  SPI1_MISO_M1 / I2C3_SDA_M1 / UART7_TX_M1 / GPIO3_C0  | <div className='green'>13</div>  | <div className='black'>14</div> |    GND     |             |
| 111 |   SPI1_MOSI_M1 / I2C3_SCL_M1 / GPIO3_B7   | <div className='green'>15</div>  | <div className='green'>16</div> |  GPIO3_A4 / SPI4_CS1_M1 / I2S3_SDI / UART8_RTSN_M1  |     100     |
|             |   +3.3V   | <div className='red'>17</div> | <div className='green'>18</div> |  GPIO4_C4 / PWM5_M2 / SPI3_MISO_M0 |    148     |
|     42      | SPI0_MOSI_M2 / UART4_RX_M2 / GPIO1_B2  | <div className='green'>19</div>  | <div className='black'>20</div> |    GND     |             |
|     41      | SPI0_MISO_M2 / GPIO1_B1  | <div className='green'>21</div>  | <div className='green'>22</div> | SARADC_IN4          |             |
|     43      | SPI0_CLK_M2 / UART4_TX_M2 / GPIO1_B3  | <div className='green'>23</div>  | <div className='green'>24</div> |  GPIO1_B4 / UART7_RX_M2  /SPI0_CS0_M2 |     44      |
|             |   GND    | <div className='black'>25</div>  | <div className='green'>26</div> |  GPIO1_B5  / UART7_TX_M2 / SPI0_CS1_M2 |     45      |
|     150     | SPI3_CLK_M0 / I2C0_SDA_M1 / PWM7_IR_M3 / GPIO4_C6  |  <div className='green'>27</div>  | <div className='green'>28</div>  |  GPIO4_C5 / PWM6_M2 / I2C0_SCL_M1 |     149     | 
|     63      | UART1_CTSN_M1 / PWM15_IR_M3 / GPIO1_D7  | <div className='green'>29</div>  | <div className='black'>30</div> |    GND     |  |             |
|     47      | SPDIF_TX_M0 / UART1_RX_M1 / PWM13_M2 / GPIO1_B7  | <div className='green'>31</div>  | <div className='green'>32</div> |  GPIO3_C2 / PWM14_M0 / UART7_RTSN_M1 / I2C8_SCL_M4 / SPI1_CS0_M1  |    114     |
|     103     | PWM8_M0 / GPIO3_A7  | <div className='green'>33</div>  | <div className='black'>34</div> |    GND     |             |
|     110     | I2S2_LRCK_M1 / UART3_RX_M1 / PWM13_M0 / CAN1_TX_M0 / GPIO3_B6  | <div className='green'>35</div>  | <div className='green'>36</div> |  GPIO3_B1 / PWM2_M1 / UART2_TX_M2 |     105     |
|      0      | REFCLK_OUT / GPIO0_A0	    | <div className='green'>37</div>  | <div className='green'>38</div> |  GPIO3_B2 /PWM3_IR_M1 / UART2_RX_M2 / I2S2_SDI_M1   |     106     |
|             |   GND    | <div className='black'>39</div>  | <div className='green'>40</div> |  GPIO3_B3 /  UART2_RTSN / I2S2_SDO_M1   |     107     |

</div>
</details>

<details>
    <summary>
        MIPI CSI0
    </summary>
    
0.5mm Conector FPC(J12)

| Alfiler       | Nombre de la señal                | Descripción                                                                 |
|-----------|---------------------------|-----------------------------------------------------------------------------|
| 1,4,7,10,13,16 | PGND/SGND          | **Planos de tierra**<br/>- PGND: Tierra de alimentación (ruta de retorno de alta corriente)<br/>- SGND: Señal de tierra (referencia de bajo ruido) |
| 2         | MIPI_CSI0_RX_D3N           | **MIPI CSI-2 Canal de recepción 3**<br/>- Entrada negativa diferencial (100Ω ±10% terminación) |
| 3         | MIPI_CSI0_RX_D3P           | **MIPI CSI-2 Canal de recepción 3**<br/>- Entrada positiva diferencial          |
| 5         | MIPI_CSI0_RX_D2N           | **MIPI CSI-2 Canal de recepción 2**<br/>- Entrada negativa diferencial          |
| 6         | MIPI_CSI0_RX_D2P           | **MIPI CSI-2 Canal de recepción 2**<br/>- Entrada positiva diferencial          |
| 8         | MIPI_CSI0_RX_CLK1N         | **Canal de reloj secundario**<br/>- Diferencial negativo (hasta 1.5GHz)      |
| 9         | MIPI_CSI0_RX_CLK1P         | **Canal de reloj secundario**<br/>- Diferencial positivo                     |
| 11        | MIPI_CSI0_RX_D1N           | **MIPI CSI-2 Canal de recepción 1**<br/>- Entrada negativa diferencial          |
| 12        | MIPI_CSI0_RX_D1P           | **MIPI CSI-2 Canal de recepción 1**<br/>- Entrada positiva diferencial         |
| 14        | MIPI_CSI0_RX_D0N           | **MIPI CSI-2 Canal de recepción 0**<br/>- Entrada negativa diferencial          |
| 15        | MIPI_CSI0_RX_D0P           | **MIPI CSI-2 Canal de recepción 0**<br/>- Entrada positiva diferencial          |
| 17        | MIPI_CSI0_RX_CLK0N         | **Canal de reloj primario**<br/>- Diferencial negativo                       |
| 18        | MIPI_CSI0_RX_CLK0P         | **Canal de reloj primario**<br/>- Diferencial positivo                       |
| 19        | MIPI_VSYNC                 | **Señal de sincronización vertical**<br/>- 1.8V Nivel LVCMOS                            |
| 20        | MIPI_CAM3_CLKOUT           | **Entrada de reloj del sensor**<br/>- 1.8V ±5%                                      |
| 21        | MIPI_HSYNC                 | **Señal de sincronización horizontal**<br/>- 1.8V Nivel LVCMOS                          |
| 22        | MIPI_CAM1_CLKOUT           | **Entrada de reloj del sensor**<br/>- 1.8V ±5%                                      |
| 23        | MIPI_CSI0_PDN0_H(GPIO1_B0) | **Control de apagado**<br/>- 1.8V GPIO, activo alto                          |
| 24        | I2C3_SCL_M0_MIPI           | **Línea de reloj I²C**<br/>- 1.8V salida de drenaje abierto                             |
| 25        | I2C3_SDA_M0_MIPI           | **Línea de datos I²C**<br/>- 1.8V salida de drenaje abierto                              |
| 26        | MIPI_CSI0_PDN1_H(GPIO1_A7) | **Control de apagado secundario**<br/>- 1.8V GPIO, activo alto               |
| 27        | CM_RST_L(GPIO4_A0)         | **Restablecer el módulo de la cámara**<br/>- 3.3V Nivel LVCMOS<br/>- Activo bajo            |
| 28,29     | VCC_RX                     | **3.3V Riel eléctrico**<br/>- Salida, ±5% de tolerancia                            |
| 30,31     | VCC_5V0                    | **5.0V Riel eléctrico**<br/>- Salida, ±5% de tolerancia      
</details>

<details>
    <summary>
        MIPI CSI1
    </summary>
0.5mm Conector FPC(J25)

|Alfiler |   MIPI-CSI |   Descripción   |
|:--------: | :---------------------: | :--------: | 
|1,4,7,10,13,16 |  GND  |   Tierra de alimentación y tierra de señal |
|2     | MIPI_CSI1_RX_D3N   |     MIPI RX Lane3 entrada N |
|3     | MIPI_CSI1_RX_D3P   |   MIPI Entrada RX Lane3 P |
|5     | MIPI_CSI1_RX_D2N |   MIPI Entrada RX Carril 2 N |
|6     | MIPI_CSI1_RX_D2P|   MIPI Entrada RX Lane2 P |
|8     | MIPI_CSI1_RX_CLK1N|   MIPI Salida de reloj RX N |
|9     | MIPI_CSI1_RX_CLK1P |   MIPI Salida de reloj RX P |
|11    | MIPI_CSI1_RX_D1N |   MIPI Entrada RX Carril1 N |
|12    | MIPI_CSI1_RX_D1P |   MIPI Entrada RX Carril1 P |
|14    | MIPI_CSI1_RX_D0N|    MIPI RX Lane0 entrada N |
|15    | MIPI_CSI1_RX_D0P |    MIPI RX Lane0 entrada P |
|17    | MIPI_CSI1_RX_CLK0N|   MIPI Salida de reloj RX N |
|18    | MIPI_CSI1_RX_CLK0P|  MIPI Salida de reloj RX P |
|19    | MIPI_VSYNC        |    |
|20    | MIPI_CAM3_CLKOUT / GPIO1_B7 |    1.8V, salida de reloj para sensor / GPIO |
|21    | MIPI_HSYNC        |    |
|22    | MIPI_CAM0_CLKOUT |   1.8V, salida de reloj para sensor |
|23    | MIPI_CSI1_PDN0_H(GPIO1_B0) |    1.8V, GPIO |
|24    | I2C3_SCL_M0_MIPI |   1.8V, I2C Reloj, detenido en 1.8V con 2.2K en Sige7 |
|25    | I2C3_SDA_M0_MIPI |  1.8V, I2C Reloj, detenido en 1.8V con 2.2K en Sige7 |
|26    | MIPI_CSI0_PDN1_H(GPIO1_A7)|  1.8V, GPIO |
|27    | CM2_RST_L(GPIO4_A0)|   3.3V, GPIO |
|28,29 | VCC_RX|   3.3V Potencia de salida |
|30,31 | VCC_5V0|   5V Potencia de salida |
</details>

<details>
    <summary>
        MIPI DSI
    </summary>

0.5mm Conector FPC (J23)

|Alfiler |   MIPI-DSI  |   Descripción     |
 :--------: | :---------------------: | :--------: | 
|1,4,7,10,13,16,27,33,34      | GND                |   Tierra de potencia y señal | 
|2                            | MIPI_DPHY1_TX_D0N  |  MIPI1 TX Lane0 salida N | 
|3                            | MIPI_DPHY1_TX_D0P      |   MIPI1 TX Lane0 salida P |
|5                            | MIPI_DPHY1_TX_D1N        |    MIPI1 TX Salida Carril 1 N |
|6                            | MIPI_DPHY1_TX_D1P         |   MIPI1 TX Salida P del carril 1 | 
|8                            | MIPI_DPHY1_TX_CLKN   |   MIPI1 TX Salida de reloj N | 
|9                            | MIPI_DPHY1_TX_CLKP           |    MIPI1 TX Salida de reloj P |
|11                           | MIPI_DPHY1_TX_D2N                |   MIPI1 TX Salida Carril 2 N |
|12                           | MIPI_DPHY1_TX_D2P                |   MIPI1 TX Carril 2 salida P |
|14                           | MIPI_DPHY1_TX_D3N |   MIPI1 TX Salida Carril 3 N | 
|15                           | MIPI_DPHY1_TX_D3P |   MIPI1 TX Carril 3 salida P | 
|17                           | LCD_PWM (PWM2_M2/GPIO4_C2) |   1.8V, GPIO/PWM |
|18,19                        | VCC3V3_LCD |   3.3V Potencia de salida | 
|20                           | LCD_RESET (GPIO2_C1) |   1.8V, GPIO |
|21                           | /NC |   Sin conexión | 
|22                           | LCD_BL_EN (GPIO3_A1) |   3.3V, GPIO |
|23                           | I2C6_SCL_M0 |  1.8V, I2C Reloj, detenido en 1.8V con 2.2K en Sige7 |
|24                           | I2C6_SDA_M0 |  1.8V, I2C Datos, elevados a 1.8V con 2.2K en Sige7 |
|25                           | TP_INT (GPIO0_D3) |    1.8V, GPIO |
|26                           | TP_RST (GPIO0_C6)|   1.8V, GPIO |
|28,29                        | VCC5V0_LCD |  5V Potencia de salida |
|31,32                        | VCC_1V8 |  1.8V Potencia de salida |
</details>
<details>
    <summary>
        FAN
    </summary>

Conector 0.8mm(CN32)

|Alfiler |tarea |   Descripción |
 :--------: | :---------: | :--------: | 
|1    | VCC_5V0 | 5V Potencia de salida |
|2    | GND | GND |
|3 | Retorno conmutado por ventilador | PWM: retorno del lado bajo conmutado, no es una salida PWM lógica independiente |
</details>
<details>
    <summary>
        HPOUT
    </summary>

0.8mm conector(CN2)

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

0.8mm conector(J2)

|Alfiler        | tarea  | Descripción|
 :--------: | :---------: | :--------: | 
|1          | +         | Polo positivo      |
|2          | -         | polo negativo    |
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Recursos {#resources}

### sistema de brazo listo {#arm-systemready}

github: [Sistema listo](https://github.com/ArmSoM/SystemReady) 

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
            <h2>Sige7 núcleo</h2>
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
            <h2>Sige7 arranque</h2>
            <p>ArmSoM/u-boot</p>
        </div>
    </div>
</a>

<a href="https://github.com/torvalds/linux/blob/master/arch/arm64/boot/dts/rockchip/rk3588-armsom-sige7.dts" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>Sige7 Linux principal</h2>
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

### Imagen oficial {#official-image}

ArmSoM proporciona las siguientes imágenes oficiales del sistema. Seleccione la carpeta del producto y la versión de la imagen correspondientes en la unidad compartida. [Cómo flashear una imagen](/getting-start/flash-img)📤

#### Descargar {#download}

Los siguientes sistemas han sido probados y verificados por ArmSoM oficial:

Dirección del disco de red: 
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Enlace de Google Drive</span>
</a>

| logotipo  | Descripción  | Descargar|
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 para Sige7:** <br/>Debian 12 (Ratón de biblioteca) imágenes del sistema. Abra la carpeta del producto correspondiente en la unidad compartida; Las versiones disponibles y las variantes de escritorio se enumeran allí. | [Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **Android12 para Sige7:** <br/>Android es un sistema operativo de código abierto basado en el kernel Linux, utilizado principalmente para dispositivos móviles, tabletas y relojes inteligentes, entre otros dispositivos inteligentes. |[Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS para Sige7:** <br/>Ubuntu 22.04 Imágenes del sistema LTS (Jammy Jellyfish). Seleccione la imagen correspondiente en la carpeta del producto en la unidad compartida. | [Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Sistema de terceros   {#third-party-system}

| logotipo  | Descripción  | Descargar|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian para Sige7(bpi-m7):** <br/>  Armbian es un marco de compilación informática que permite a los usuarios crear imágenes listas para usar con núcleos funcionales en configuraciones de espacio de usuario variables para varias computadoras de placa única. Proporciona varias imágenes prediseñadas para algunas placas compatibles. Suelen tener sabores Debian o Ubuntu. | [armbiano](https://armbian.com/boards/armsom-sige7)     |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **ubuntu-rockchip para Sige7:** <br/> Este proyecto tiene como objetivo proporcionar una experiencia Ubuntu predeterminada para dispositivos Rockchip RK3588. Comience hoy con una imagen de servidor o escritorio Ubuntu para un entorno familiar. | [ubuntu-rockchip](https://github.com/Joshua-Riek/ubuntu-rockchip/releases)      |
|Arco Linux | **Instalador de Arch Linux Por kwankiu:** <br/>Arch Linux es una distribución desarrollada de forma independiente con el propósito general de GNU/Linux que se esfuerza por proporcionar las últimas versiones estables de la mayoría del software siguiendo un modelo de lanzamiento continuo. La instalación predeterminada es un sistema básico mínimo, configurado por el usuario para agregar solo lo que se requiere específicamente. |Simplemente muestre la imagen y siga las instrucciones del instalador.<br/>NOTA: Este instalador requiere una conexión a Internet. (Los controladores de Ethernet pueden tardar algún tiempo en cargarse y el instalador lo volverá a intentar varias veces; esto es normal). [descargar](https://github.com/kwankiu/archlinux-installer/releases) |
| ![openSUSE](https://static.opensuse.org/favicon.svg) | **abiertoSUSE:** <br/>Una opción elegante para usuarios de escritorio, desarrolladores y administradores de sistemas. | [descargar](https://download.opensuse.org/ports/aarch64/tumbleweed/appliances/) |
|[liderar](https://github.com/coolsnowwolf/lede) | **liderado por Sige7:** <br/>lede es un sistema integrado Linux altamente modular y automatizado con potentes componentes de red y escalabilidad. |[Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |
| [LibreELEC](https://github.com/coolsnowwolf/lede) | **LibreELEC.tv por Sige7:** <br/>LibreELEC es una distribución minimalista de 'sistema operativo suficiente' Linux para ejecutar Kodi. | [LibreELEC.tv](https://github.com/ShigeakiAsai/LibreELEC.tv/releases)  |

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
                <h2>Sige7 SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Sige7 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>Sige7 SMD</h2>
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
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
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
<br/>


:::tip
 Historial de cambios de versión
V1.1 
* VOL_IC: U27/U7/U6301cambiar pin de pieza;
* USB：U15 de TypeC1 cambia a TypeC0; CN31 desde USB3. 0 cambiar a USB2. 0;
* 40PIN：añadir UART Proteger; J 2&CN2&CN32 cambian a WF0. 8;
* CAM：DEL R6352, CSI _1 I2C3 cambiar a I2C4；
* Módulo WIFI: AP6275S cambia a AP6275P;

:::

<!-- SIGE_MANUAL_START -->
<span id="sige-manual" />

:::note

A continuación se incluye el manual completo de la familia Sige. Las interfaces varían según el modelo; utilice las especificaciones de hardware en esta página para seleccionar las secciones correspondientes. Se conservan las etiquetas y ejemplos originales del modelo.

:::

<span id="product-manual" className="armsom-section-anchor" />

## Sige7 Manual de usuario {#sige-manual-sige-family-user-manual}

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

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#sige-manual-doc-section-1">Empezando</a><a href="#sige-manual-doc-section-2">Opciones de grabación</a><a href="#sige-manual-doc-section-3">Uso de la interfaz</a><a href="#sige-manual-doc-section-4">CPU/GPU/NPU/DDR</a></nav>

<span id="sige-manual-doc-section-1" className="armsom-section-anchor" />

### Empezando {#sige-manual-getting-started}

Si ya hay un sistema arrancable instalado, prepare la fuente de alimentación y los accesorios para el tipo de acceso elegido. Para instalar un sistema nuevo, elija eMMC o microSD y descargue la imagen de su modelo.

#### Herramientas necesarias {#sige-manual-tools-required}

| Uso | Equipo necesario |
| --- | --- |
| Grabar la eMMC | Un ordenador y un cable de datos USB-C para conectarlo al puerto USB-C OTG de la placa. |
| Arrancar desde microSD | Un ordenador, un lector de tarjetas y una microSD (TF) de al menos 8 GB, de clase 10 o superior. |
| Escritorio local | Un monitor HDMI y su cable, un teclado USB y un ratón. |
| Acceso remoto por SSH | Durante la configuración inicial, defina el nombre del equipo y la cuenta de usuario, configure la red y active SSH. Para una conexión por cable, prepare un cable Ethernet. |

**Tarjetas SanDisk probadas por ArmSoM**

8 GB clase 10, 32 GB para desarrollo, 32 GB para cámaras de vehículos o vigilancia en uso continuo y 128 GB microSDXC clase 10 (48 MB/s).

**Accesorios opcionales**

- Para utilizar una cámara o pantalla MIPI, puede elegir el [Camera Module 1](./armsom-camera-module1) / [SC132GS](#sige-manual-sc132gs) o la [Display 10 HD](./armsom-display-10-hd).
- Si utiliza un cable de audio, una pila RTC o un ventilador, use los conectores verticales de 0,8 mm correspondientes.

#### Fuente de alimentación {#sige-manual-power-supply}

La siguiente tabla muestra las especificaciones de energía necesarias para alimentar la serie ArmSoM-Sige. Puede utilizar cualquier fuente de alimentación de alta calidad que proporcione el modo de alimentación correcto.

| modelo    | Potencia recomendada (voltaje/corriente) | Modo de energía |
| -------- | ---------------------------------- | ---------- |
| Sige7    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-PD     |
| Sige5    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-PD     |
| Sige3    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-PD     |
| Sige1    | 5V/2.5A, 12V/2A                    | No-PD     |

Inserte la fuente de alimentación en el puerto denominado "PD Only". ¡Asegúrese de utilizar el puerto correcto!

#### Accesorios {#accessories}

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

<span id="sige-manual-doc-section-2" className="armsom-section-anchor" />

### Opciones de grabación {#sige-manual-image-flashing}

<FlashOptions />

## Pruebas de interfaces y rendimiento {#interface-performance-tests}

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
armsom@armsom:~$ ip a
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
armsom@armsom:~$ ping www.baidu.com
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
   armsom@armsom:~$ nmcli r wifi on
   # 2. Scan for WIFI
   armsom@armsom:~$ nmcli dev wifi
   # 3. Connect to a WIFI network
   armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_password"
   ```

   ![wifi-nmcli-scan](/img/general-tutorial/wifi-nmcli-scan.png)

3. Utilice el `nmcli` comando para conectarse al WIFI escaneado:

   - Reemplazar `wifi_name` con el nombre del punto de acceso WIFI al que desea conectarse.
   - Reemplazar `wifi_password` con la contraseña del punto de acceso WIFI.

   ```bash
   armsom@armsom:~$ nmcli dev wifi connect "ydtx_5G" password "ydtx123456"
   Device 'wlan0' successfully activated with "wlan0b6d10bba-e1d5-4b6d-a17f-7d5ab44bbb6f".
   ```

4. Utilice el `ip addr show wlan0` comando para ver la dirección IP WIFI:

   ```bash
   armsom@armsom:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86321sec preferred_lft 86321sec
       inet6 fe80::850d:3119:e0:afa3/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

5. Utilice el `ping` comando para probar la conectividad de la red WIFI. Puedes interrumpir el `ping` Comando con el atajo Ctrl+C:

   ```bash
   armsom@armsom:~$ ping www.baidu.com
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
   armsom@armsom:~$ nmtui
   ```

3. Seleccione "Activar una conexión" y presione Enter:

   ![wifi-nmcli-connect](/img/general-tutorial/wifi-nmcli-connect.png)

4. Elija el punto de acceso WIFI al que desea conectarse e ingrese la contraseña. Después de una conexión exitosa, aparecerá un asterisco “*” junto al nombre del WIFI conectado:

   ![wifi-nmcli-success](/img/general-tutorial/wifi-nmcli-success.png)

5. Utilice el `ip addr show wlan0` comando para ver la dirección IP WIFI:

   ```bash
   armsom@armsom:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86316sec preferred_lft 86316sec
       inet6 fe80::a422:3494:3147:92d/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

6. Utilice el `ping` comando para probar la conectividad de la red WIFI. Puedes interrumpir el `ping` Comando con el atajo Ctrl+C:

   ```bash
   armsom@armsom:~$ ping www.baidu.com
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
armsom@armsom:~$ service bluetooth start
# 2. Enter to bluetoothctl
armsom@armsom:~$ bluetoothctl
# 3. Input the below commands to connect
armsom@armsom:~$ power on
armsom@armsom:~$ agent on
armsom@armsom:~$ default-agent
armsom@armsom:~$ scan on
armsom@armsom:~$ pair yourDeviceMAC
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
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0  122880000 sda
```
3. Utilice el `mount` comando para montar la unidad USB en `/mnt` y ver los archivos en la unidad USB:
```
armsom@armsom:~$ sudo mount /dev/sda1 /test/
```
4. Después del montaje, utilice el `df -h` comando para verificar el uso de capacidad de la unidad USB y el punto de montaje:
```
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /test
```

##### USB Cámara {#sige-manual-usb-camera}

1. Prepare una cámara USB que admita el protocolo UVC y conéctela al puerto USB del producto ArmSoM-Sige.

2. Usa `v4l2-ctl --list-devices` para localizar el nodo de captura de la cámara USB. En este ejemplo se usa `/dev/video40`.
```
armsom@armsom:~$ v4l2-ctl --list-devices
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
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ mount /dev/nvme0n1 temp
```

#### Audio {#sige-manual-audio}

Conecta los auriculares a CN2.

El sistema configura la tarjeta de sonido analógica al arrancar. Los siguientes comandos la seleccionan por su ID.

**Consultar las tarjetas de sonido**

```bash
aplay -l
arecord -l
```

Busca `rockchipes8316` en la lista de dispositivos de reproducción. El número de tarjeta puede cambiar al reiniciar.

**Probar los canales izquierdo y derecho**

El primer comando prueba cada canal una vez. El segundo reproduce una muestra en el canal derecho. Puedes sustituir la ruta por la de tu archivo WAV.

```bash
speaker-test -D plughw:CARD=rockchipes8316,DEV=0 -c 2 -t wav -l 1
aplay -D plughw:CARD=rockchipes8316,DEV=0 /usr/share/sounds/alsa/Front_Right.wav
```

**Grabar audio**

:::tip Conexión del micrófono

La placa incluye dos puntos de prueba para el micrófono, `T34` y `T35`. Para grabar con el códec de audio integrado, debes soldar un micrófono externo a esos dos puntos. El conector de auriculares solo admite reproducción.

:::

Habla al micrófono durante cinco segundos.

```bash
arecord -D plughw:CARD=rockchipes8316,DEV=0 -f S16_LE -r 48000 -c 2 -d 5 /tmp/mic.wav
```

**Reproducir la grabación**

```bash
aplay -D plughw:CARD=rockchipes8316,DEV=0 /tmp/mic.wav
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
armsom@armsom:~$ cat /sys/class/hwmon/hwmon9/pwm1
```

#### 40 PIN {#sige-manual-40-pin}

Los productos Sige proporcionan un encabezado 40-PIN GPIO, compatible con la mayoría de sensores del mercado.   

##### Instrucciones de cableado-armbian {#sige-manual-wiring-armbian-instructions}

Descargue el código de cableado OP desde [cableado-armbian](https://github.com/ArmSoM/wiring-armbian).

- Pruebe la salida del `gpio readall` comando como se muestra a continuación:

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

- Configure el pin GPIO en modo de salida. El tercer parámetro requiere el número wPi correspondiente al pin.

```
armsom@armsom:~$ sudo gpio mode 2 out
```

- Configure el pin GPIO para generar un nivel bajo. Después de la configuración, puede medir el voltaje en el pin con un multímetro; si dice 0V, el nivel bajo se estableció correctamente.

```
armsom@armsom:~$ sudo gpio write 2 0
```

- Configure el pin GPIO para generar un nivel alto. Después de la configuración, puede medir el voltaje en el pin con un multímetro; si dice 3.3V, el nivel alto se estableció correctamente.

```
armsom@armsom:~$ sudo gpio write 2 1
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
armsom@armsom:~$ sudo su
armsom@armsom:~$ echo timer > /sys/class/leds/red/trigger
armsom@armsom:~$ echo activity > /sys/class/leds/red/trigger
```

#### RTC {#sige-manual-rtc}

- El sitio presenta un **him8563** Chip RTC.  
- Primero, inserte la batería del RTC usando el conector de pines 2 para suministrar energía al IC del RTC.
- Tenga en cuenta que debemos mantener la batería RTC en el conector RTC y confirmar el dispositivo rtc hym8563 que se ha creado. 

```bash 
armsom@armsom:~$ dmesg | grep rtc
[ 6.407133] rtc-hym8563 6-0051: rtc information is valid  
[ 6.412731] rtc-hym8563 6-0051: registered as rtc0  
[ 6.413779] rtc-hym8563 6-0051: setting system clock to 2022-06-22T01:22:26 UTC (1655860946)  
```

- Busque rtc0, luego use los siguientes comandos para configurar la hora del sistema y sincronizar con rtc0:  

```bash
armsom@armsom:~$ hwclock -r
2023-11-03 10:32:40.461910+00:00  
armsom@armsom:~$ date
Fri 3rd Nov 10:33:12 UTC 2023
armsom@armsom:~$ hwclock -w
armsom@armsom:~$ hwclock -r
armsom@armsom:~$ poweroff
```

- Apague la batería del RTC durante 10+ minutos, inserte la batería nuevamente e inicie Sige7, y verifique si el RTC está sincronizado con el reloj del sistema:   

```bash
armsom@armsom:~$ hwclock -r
2023-11-03 10:35:40.461910+00:00  
armsom@armsom:~$ date
Fri 3rd Nov 10:36:01 UTC 2023
```

#### MIPI-CSI {#sige-manual-mipi-csi}

| Puerto | Módulo de cámara | Resolución y frecuencia de fotogramas del sensor |
| --- | --- | --- |
| MIPI-CSI0 · CAM0 (J12) | [ArmSoM Camera Module 1 (OV13850)](#sige-manual-using-armsom-camera-module1) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| MIPI-CSI0 · CAM0 (J12) | [SC132GS (DC132, color)](#sige-manual-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |
| MIPI-CSI1 · CAM1 (J25) | [ArmSoM Camera Module 1 (OV13850)](#sige-manual-using-armsom-camera-module1) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| MIPI-CSI1 · CAM1 (J25) | [SC132GS (DC132, color)](#sige-manual-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |

:::caution Atención

**Desconecta la alimentación antes de conectar o retirar el cable plano.** Desactive `PWM13-M2` (pin 31 de J4) para usar el OV13850 en J25.

:::

**Activar la cámara desde la línea de comandos (todos los sistemas)**

En el archivo de arranque, quita el `#` inicial de la línea del puerto y el módulo conectados. Comenta las demás líneas de cámara de ese puerto.

```bash
sudo nano /boot/uEnv/uEnvarmsom-sige7.txt
```

```ini
# MIPI-CSI0 · CAM0 (J12)
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-camera-ov13850-csi0-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-camera-sc132gs-csi0-overlay.dtbo

# MIPI-CSI1 · CAM1 (J25)
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-camera-ov13850-csi1-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-camera-sc132gs-csi1-overlay.dtbo
```

**Menú gráfico · solo ArmSoM OS**

Ejecute `sudo armsom-overlay` en una terminal. Use ↑/↓ y la barra espaciadora para desmarcar el módulo anterior y seleccionar el nuevo en el mismo puerto. Pulse Esc, seleccione **OK** en **Review** y pulse Enter. Consulte la [guía de overlays](/advanced-manual/overlay#menu-config).

Después de guardar los cambios con cualquiera de los dos métodos, ejecute `sudo reboot`. Si falta el overlay, actualice el kernel y los archivos del árbol de dispositivos de la placa.

<span id="camera-list" className="armsom-section-anchor" />

**Identificar las cámaras y los nodos de vídeo**

```bash
armsom-camera list
```

<details>
<summary>Ejemplo de salida</summary>

```text
ov13850-m00  OV13850  J12  /dev/video22  /dev/v4l-subdev2
  2112x1568 @ 30 fps  (default 30 fps)
  4224x3136 @ 7.5 fps
sc132gs-m01  SC132GS  J25  /dev/video31  /dev/v4l-subdev7
  1080x1280 @ 15, 25, 30, 60, 120 fps  (default 60 fps)
  ISP scale (preview/photo/video only): 540x640@30, 540x640@60
```

</details>

Localice el nodo `/dev/videoN` por modelo y conector y úselo en los comandos siguientes.

<details>
<summary>Instalar las herramientas de captura si es necesario</summary>

Si el sistema no encuentra `gst-launch-1.0`, ejecute los siguientes comandos.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

Puede capturar fotos y vídeos en las ediciones de escritorio y Server. La vista previa requiere un escritorio. Pulse `Ctrl+C` para salir. Detenga todas las capturas antes de cambiar de modo.

##### ArmSoM Camera Module 1 (OV13850) {#sige-manual-using-armsom-camera-module1}

[ArmSoM Camera Module 1](/armsom-camera-module1)

**Modo predeterminado al arrancar · 2112×1568 @ 30 fps**

La exposición automática puede reducir la frecuencia real y alargar la grabación del mismo número de fotogramas.

<span id="sige-manual-capture-images-using-v4l2-ctl" className="armsom-section-anchor" />

**Capturar una imagen JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video22 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850.jpg
```

<span id="sige-manual-record-video-using-gst-launch-10" className="armsom-section-anchor" />

**Grabar vídeo H.264 (MP4, 300 fotogramas)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video22 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    mpph264enc ! h264parse ! mp4mux ! filesink location=ov13850.mp4
```

**Vista previa en el escritorio (tamaño de la ventana: 1056×784)**

```bash
gst-launch-1.0 v4l2src device=/dev/video22 io-mode=mmap ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videoscale ! video/x-raw,width=1056,height=784 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>Cambiar a 4224×3136 @ 7.5 fps</summary>

Con dos OV13850 activas, use el modo predeterminado.

```bash
sudo armsom-camera set --camera ov13850 --size 4224x3136 --fps 7.5
armsom-camera status --camera ov13850
```

**Capturar una imagen JPEG**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -q v4l2src device=/dev/video22 io-mode=mmap num-buffers=15 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850-full.jpg
```

**Grabar unos 10 segundos de vídeo H.264 (MP4)**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -e v4l2src device=/dev/video22 io-mode=mmap num-buffers=75 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    mpph264enc level=60 ! h264parse ! mp4mux ! filesink location=ov13850-full.mp4
```

**Vista previa en el escritorio (tamaño de la ventana: 1056×784)**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 v4l2src device=/dev/video22 io-mode=mmap ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    videoscale ! video/x-raw,width=1056,height=784 ! \
    videoconvert ! ximagesink sync=false
```

**Restaurar el modo predeterminado**

```bash
sudo armsom-camera reset --camera ov13850
```

</details>

<figure className="armsom-doc-figure">

![armsom-camera-module-1](/img/general-tutorial/armsom-camera-module-1.webp)

<figcaption>armsom-camera-module-1</figcaption>
</figure>

##### SC132GS (DC132) {#sige-manual-sc132gs}

**Modo predeterminado al arrancar · 1080×1280 @ 60 fps**

**Capturar una imagen JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video31 io-mode=mmap num-buffers=120 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs.jpg
```

**Grabar unos 10 segundos de vídeo H.264 (MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video31 io-mode=mmap num-buffers=600 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=sc132gs.mp4
```

**Vista previa en el escritorio (tamaño de la ventana: 756×896)**

```bash
gst-launch-1.0 v4l2src device=/dev/video31 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videoscale ! video/x-raw,width=756,height=896 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>Cambiar a 1080×1280 @ 120 fps</summary>

Detenga todas las capturas antes del cambio. La herramienta reinicia el servicio 3A y elige el perfil IQ automáticamente. Para 120 fps, el kernel y el overlay deben admitir 300 y 600 MHz.

Los dos sensores SC132GS comparten un archivo IQ. `--all` aplica el mismo modo a todos los SC132GS.

Sustituya `120` por la tasa de fotogramas deseada.

```bash
sudo armsom-camera set --camera sc132gs --fps 120 --all
armsom-camera status
```

Ajuste `framerate=60/1` a la frecuencia seleccionada. Para grabar unos 10 segundos, asigne a `num-buffers` diez veces el valor de la frecuencia.

**Capturar una imagen JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video31 io-mode=mmap num-buffers=240 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs-120.jpg
```

**Grabar unos 10 segundos de vídeo H.264 (MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video31 io-mode=mmap num-buffers=1200 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=sc132gs-120.mp4
```

**Vista previa en el escritorio (tamaño de la ventana: 756×896)**

```bash
gst-launch-1.0 v4l2src device=/dev/video31 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videoscale ! video/x-raw,width=756,height=896 ! \
    videoconvert ! ximagesink sync=false
```

**Restaurar el modo predeterminado**

A 120 fps, los núcleos de alto rendimiento activan automáticamente el modo de máximo rendimiento. Tras la captura, cambie la frecuencia de fotogramas o ejecute `reset` para restaurar la política anterior.

```bash
sudo armsom-camera reset --camera sc132gs --all
```

</details>

:::tip

En el escritorio de Debian 12 también puede seleccionar la cámara y el modo en Cheese y guvcview. Consulte [Aplicaciones de cámara de ArmSoM](/advanced-manual/armsom-camera).

:::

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

armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_frequencies // Get current supported CPU frequencies
408000 600000 816000 1008000 1200000 1416000 1608000 1800000 2016000 2208000 2400000 
armsom@armsom:~$ cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_governors // Get CPU operating modes
conservative ondemand userspace powersave performance schedutil 
```

El valor predeterminado es el modo de escalado de frecuencia automático: schedutil (para restaurar, configúrelo en este modo).

###### Configuración manual de frecuencia fija {#sige-manual-manual-fixed-frequency-settings}
```
armsom@armsom:~$ echo userspace | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 2016000 | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_setspeed > /dev/null  # Set frequency to 2016000
armsom@armsom:~$ sudo cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq  # Verify if set successfully
2016000
```
Los otros dos grupos de CPU se pueden configurar de manera similar operando los nodos correspondientes.

##### Frecuencia fija de GPU {#sige-manual-gpu-fixed-frequency}
###### Ruta del nodo GPU {#sige-manual-gpu-node-path}
```
armsom@armsom:~$ ls /sys/class/devfreq/fb000000.gpu/
available_frequencies  cur_freq  governor  max_freq  name              power      target_freq  trans_stat
available_governors    device    load      min_freq  polling_interval  subsystem  timer        uevent
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/available_frequencies  // Get supported GPU frequencies
1000000000 900000000 800000000 700000000 600000000 500000000 400000000 300000000 200000000
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/available_governors // Get GPU operating modes
dmc_ondemand userspace powersave performance simple_ondemand
```
El valor predeterminado es el modo de escalado de frecuencia automático: simple_ondemand (para restaurar, configúrelo en este modo).

###### Configuración manual de frecuencia fija {#sige-manual-manual-fixed-frequency-settings-1}
```
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/fb000000.gpu/governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 1000000000 | sudo tee /sys/class/devfreq/fb000000.gpu/userspace/set_freq > /dev/null  # Set frequency to 1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/cur_freq  // Verify if set successfully
1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fb000000.gpu/load   // Check GPU load
28@300000000Hz
```

##### Frecuencia fija DDR {#sige-manual-ddr-fixed-frequency}
###### Ruta del nodo DDR {#sige-manual-ddr-node-path}
```
armsom@armsom:~$ ls /sys/class/devfreq/dmc/
available_frequencies  cur_freq  downdifferential  load      min_freq  polling_interval  subsystem      target_freq  trans_stat  upthreshold
available_governors    device    governor          max_freq  name      power             system_status  timer        uevent
armsom@armsom:~$ cat /sys/class/devfreq/dmc/available_frequencies // Get supported DDR frequencies
528000000 1068000000 1560000000 2112000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/available_governors // Get DDR operating modes
dmc_ondemand userspace powersave performance simple_ondemand
```
El valor predeterminado es el modo de escalado de frecuencia automático: dmc_ondemand (para restaurar, configúrelo en este modo).

###### Configuración manual de frecuencia fija {#sige-manual-manual-fixed-frequency-settings-2}
```
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/dmc/governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 2112000000 | sudo tee /sys/class/devfreq/dmc/userspace/set_freq > /dev/null  # Set frequency to 2112000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/cur_freq   // Verify if set successfully
2112000000
armsom@armsom:~$ cat /sys/class/devfreq/dmc/load  // Check DDR load
7@528000000Hz
```

##### Frecuencia fija NPU {#sige-manual-npu-fixed-frequency}
###### Ruta del nodo NPU {#sige-manual-npu-node-path}
```
armsom@armsom:~$ ls /sys/class/devfreq/fdab0000.npu/
available_frequencies  cur_freq  governor  max_freq  name              power      target_freq  trans_stat  userspace
available_governors    device    load      min_freq  polling_interval  subsystem  timer        uevent
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/available_frequencies     // Get supported NPU frequencies
200000000 300000000 400000000 500000000 600000000 700000000 800000000 900000000 1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/available_governors // Get NPU operating modes
dmc_ondemand userspace powersave performance simple_ondemand
```
El valor predeterminado es el modo de escalado de frecuencia automático: simple_ondemand (para restaurar, configúrelo en este modo).

###### Configuración manual de frecuencia fija {#sige-manual-manual-fixed-frequency-settings-3}
```
armsom@armsom:~$ echo userspace | sudo tee /sys/class/devfreq/fdab0000.npu/governor > /dev/null  # Manual fixed frequency mode: userspace
armsom@armsom:~$ echo 1000000000 | sudo tee /sys/class/devfreq/fdab0000.npu/userspace/set_freq > /dev/null  # Set frequency to 1000000000
armsom@armsom:~$ cat /sys/class/devfreq/fdab0000.npu/cur_freq  // Verify if set successfully
1000000000
armsom@armsom:~$ sudo cat /sys/kernel/debug/rknpu/load  # Check NPU load
NPU load:  Core0:  0%, Core1:  0%, Core2:  0%,
```

#### Modos de rendimiento {#sige-manual-performance-modes}

```
armsom@armsom:~$ echo performance | sudo tee /sys/devices/system/cpu/cpufreq/policy6/scaling_governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/fb000000.gpu/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/dmc/governor > /dev/null
armsom@armsom:~$ echo performance | sudo tee /sys/class/devfreq/fdab0000.npu/governor > /dev/null
```

<!-- SIGE_MANUAL_END -->

<span id="doc-section-5" className="armsom-section-anchor" />

## Certificado de producto {#product-certificate}

### CE/FCC/RoHS {#ce--fcc--rohs}

![sige7-sige7-ce-fc-rohs](/img/sige/sige7-ce-fc-rohs.jpeg)

<div className="armsom-image-caption">sige7-sige7-ce-fc-rohs</div>


<span id="doc-section-6" className="armsom-section-anchor" />

## Declaración de suministro {#supply-statement}

El ArmSoM-Sige7 se producirá al menos hasta el 2034 de enero.

## Comprar muestras  {#purchase-samples}
ArmSoM tienda online: [https://www.armsom.org/product-page/sige7](https://www.armsom.org/product-page/sige7)

ArmSoM Tienda online Aliexpress: [https://aliexpress.com/item/3256806184323776.html](https://aliexpress.com/item/3256806184323776.html)

ArmSoM Tienda Taobao: [https://item.taobao.com/item.htm?id=757023687970](https://item.taobao.com/item.htm?id=757023687970)

OEM y ODM, póngase en contacto con: sales@armsom.org

## ¿Qué dicen los demás sobre el Sige7? {#what-do-others-say-about-the-sige7}

- [brazo](https://www.arm.com/zh-TW/architecture/system-architectures/systemready-certification-program/ir): SystemReady IR está diseñado para satisfacer las necesidades del ecosistema Linux/BSD integrado en sistemas basados en Arm SoC integrados.
- [software-cnx](https://www.cnx-software.com/2024/01/30/banana-pi-bpi-m7-thin-rockchip-rk3588-sbc-dual-2-5gbe-m-2-nvme-storage-hdmi-2-1): ArmSoM-Sige7 – Un Rockchip RK3588 SBC delgado con almacenamiento dual 2.5GbE, M.2 NVMe, HDMI 2.1 y más
- [chequeo de cuaderno](https://www.notebookcheck.net/Banana-Pi-BPI-M7-debuts-as-new-Pico-ITX-sized-single-board-computer-with-8K-video-outputs.768533.0.html): ArmSoM-Sige7 debuta como una nueva computadora de placa única de tamaño Pico-ITX con salidas de video 8K
- [liliputando](https://liliputing.com/banana-pi-bpi-m7-router-board-now-available-for-165-rk3588-processor-dual-2-5-gb-ethernet-wifi-6-and-bt-5-2): ArmSoM-Sige7 placa de enrutador ahora disponible por $165 (procesador RK3588, Ethernet dual de 2.5 Gb, WiFi 6 y BT 5.2)
- [susfoss](https://itsfoss.com/arosom-sige7-review/): Este SBC avergüenza a Raspberry Pi 5
- [laboratorio-de-electrónica](https://www.electronics-lab.com/armsom-sige7-review-a-rockchip-rk3588-sbc-with-dual-2-5gbe-ethernet-nvme-storage-and-triple-display-output): Revisión de ArmSom Sige7: A Rockchip RK3588 SBC con Ethernet dual 2.5GbE, almacenamiento NVMe y salida de pantalla triple
- [revistamehatronika](https://magazinmehatronika.com/banana-pi-bpi-m7-a-k-a-armsom-sige7-recenzija): Armsom Sige7 recenzija
- [sk](https://www.sk.rs/arhiva/clanak/33374/armsom-sige7-lici-na-bananu-ali-nije): Armsom Sige7
- [Técnicamente inseguro](https://www.youtube.com/watch?v=Cw91DFgMFQQ): ArmSoM Sige7 vs Raspberry Pi 5: La batalla definitiva en una sola placa: ¿quién reina de forma suprema?
- [habr](https://habr.com/ru/companies/selectel/articles/774782/): Una única placa que admite 32 GB de RAM. ¿Qué tipo de dispositivo es este?
- [Platima Tinkers](https://www.youtube.com/watch?v=dwth8_nQvG4): ArmSoM Forge1 y Sige7 - ¡El mejor SBC ARM que he probado!
- [comparar sbc](https://sbc.compare/18-armsom-sige7-8gb): Sige7 Comparación de puntos de referencia en sbc.compare

## Caso de uso {#use-case}

- [Optimización del Rockchip RK3588 SBC para Frigate NVR: descarga de CPU, GPU, NPU y VPU.](https://medium.com/@beegeenz/optimising-the-rockchip-rk3588-sbc-for-frigate-nvr-cpu-gpu-npu-and-vpu-offloading-ee226ee85cf1): Optimización del Rockchip RK3588 SBC para Frigate NVR: descarga de CPU, GPU, NPU y VPU.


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
