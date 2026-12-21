---
title: "ArmSoM CM7S | RK3588S Documentación del módulo de cómputo"
description: "ArmSoM CM7S es un módulo informático RK3588S para sistemas multimedia e IA integrados, con una CPU de núcleo 8, rendimiento de NPU de hasta 6 TOPS, opciones de memoria e interfaces de placa portadora de alta densidad."
keywords: [ArmSoM CM7S, RK3588S compute module, system on module, embedded AI, carrier board]
sidebar_label: "CM7s"
sidebar_position: 5
slug: /armsom-cm7s
image: /img/cm/armsom-cm7s.jpg
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 5
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="armsom-cm7s-product-introduction" className="armsom-section-anchor" />

<ProductIntro model="cm7s" title="ArmSoM-CM7s Introducción del producto" />

Conozcamos el ArmSoM-CM7s y el ArmSoM-CM7s-IO en 5 minutos

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## CM7s Introducción {#cm7s-introduction}

**ArmSoM-CM7s Placa central: de tamaño compacto, potente en rendimiento, construida específicamente para escenarios profundamente integrados.**
La placa viene con el procesador insignia de Rockchip RK3588S 8-core 64-bit (4×Cortex-A76 @ 2.4GHz + 4×Cortex-A55 @ 1.8GHz), construido sobre un avanzado 8nm, que ofrece una gran potencia informática y una excelente eficiencia energética. Cuenta con una GPU ARM Mali-G610 de alto rendimiento, totalmente compatible con las API de gráficos OpenGL ES 3.2, OpenCL 2.2 y Vulkan 1.2. También tiene una poderosa NPU 6 TOPS, que admite computación de precisión mixta INT4/INT8/INT16 y maneja fácilmente la inferencia de IA de vanguardia.

El módulo ofrece una variedad de interfaces de expansión y bus, admite memoria flash eMMC de diferentes capacidades y puede usarse ampliamente en IoT industrial, informática de punta y dispositivos inteligentes.

![ArmSoM-CM7s](/img/cm/armsom-cm7s.jpg)

<div className="armsom-image-caption">ArmSoM-CM7s</div>


:::tip
 Rockchip RK3588s
Al basarse en un ecosistema sólido y una variedad de accesorios de expansión, ArmSoM puede ayudar a los usuarios a pasar fácilmente de ideas a prototipos y producción en masa, lo que la convierte en una plataforma creativa ideal para creadores, soñadores y aficionados.

:::

:::tip

armsom-cm7s v1.1 Los pines CN2 2 y 4 no funcionan, se solucionarán en la próxima versión v1.2

:::

### Parámetros clave {#key-parameters}

* **SOC**：Rockchip RK3588S (proceso LP de 8nm)
* **CPU**：8-núcleo 64-bit（4×Cortex-A76@2.4GHz + 4×Cortex-A55@1.8GHz）
* **GPU**：ARM Mali-G610 3D GPU, compatible con OpenGL ES3.2 / OpenCL 2.2 / Vulkan 1.2
* **NPU**：6 TOPS potencia informática, admite operaciones mixtas INT4/INT8/INT16
* **RAM**:Soporta 4GB/8GB/16GB/32GB LPDDR4/LPDDR4x
* **eMMC**：32/64/128/256GB eMMC
* **interfaz**：Conector de pines 3×100 integrado (DF40C-100DP-04V), admite buses multiplexados y pines de control como Type-C/DP1.4, HDMI 2.1/eDP1.3, MIPI DPHY/CSI, USB 3.0/2.0, SATA III/PCIe 2.1 ×1, SDIO 3.0/RGMII, SDMMC y I2C/I2S/UART/SPI/CAN/PWM/GPIO.
- **Tensión de entrada del módulo**: Se recomiendan 4.0V; no superar 5.5V
* **Tamaño**：55 x 40 x 1.6 mm
* **Temperatura de funcionamiento**：0℃ ~ 80 ℃
- **Corriente de entrada de pico**: 3A
* **Salida**: CC 3.3 V máx. 600 mA y DC 1.8 V máx. 600 mA
* **Tamaño de placa de circuito impreso**：55 x 40 x 1.6 mm (L x W x H)

### Alimentación del módulo {#module-power-supply}

| Parámetro | Recomendación |
| --- | --- |
| Tensión de alimentación recomendada | 4.0V DC |
| Límite superior de entrada | 5.5V; límite que no debe superarse, no tensión de funcionamiento recomendada |
| Corriente de entrada de pico | 3A en la entrada del módulo, sin la placa portadora ni los periféricos |

**¿Se puede alimentar el módulo directamente con 5V?**

Diseñe la alimentación para 4.0V regulados en lugar de adoptar 5V por defecto. La entrada del PMIC no debe superar 5.5V. El error del convertidor DC-DC, el sobreimpulso de arranque o los transitorios de carga pueden superar ese límite y dañar el PMIC. Deje margen de tensión; no se base únicamente en el valor nominal de la fuente.

La fuente debe suministrar los 3A de pico del módulo, con margen adicional para la placa portadora, los periféricos y los transitorios. Compruebe tensión, rizado y sobreimpulsos de arranque y de cambios de carga en la entrada del módulo. Estos valores solo se aplican al módulo. Respete las especificaciones independientes de los conectores DC, USB y periféricos. No conecte una entrada de la portadora, como 12V, directamente a los pines de alimentación del módulo.


### Interfaces de módulo y funciones multiplexadas {#module-interfaces}

CM7s expone señales de pantalla, cámara, USB y expansión de almacenamiento a través de sus conectores de placa a placa para diseños de portadores personalizados. La siguiente tabla describe las capacidades de señal del módulo; El número de conectores físicos y las funciones disponibles dependen de la configuración de hardware y software del operador.

| Categoría de interfaz | Contar y funcionar | Notas |
| --- | --- | --- |
| Tipo-C / DisplayPort | 1 USB 3.0 / DP 1.4 grupo de señales | El esquema enumera los modos DP de carril 4, Tipo-C USB y combinados USB + 2 DP de carril; La disponibilidad depende del operador y del software. |
| HDMI / eDP | 1× HDMI 2.1 o eDP 1.3 | Alternativas multiplexadas, no dos puertos independientes. |
| USB | Tipo C USB 3.0 canal + 1 canal USB 3.0 multiplexado opcional; 3× USB 2.0 | El canal tipo C está separado del grupo de expansión de alta velocidad 2 a continuación. USB 2.0 comprende 1× OTG + 2× Anfitrión; no cuente dos veces las funciones multiplexadas ni los puertos descendentes del concentrador. |
| SDMMC | 1× SDMMC | Para ampliar el almacenamiento en el soporte. |
| SDIO / RGMII | SDIO 3.0 o RGMII | Alternativas multiplexadas seleccionadas por el diseño del operador, no dos interfaces independientes. |
| MIPI D-PHY TX | 1× 4-carril + 1× 2-carril | Dos interfaces de transmisión para expansión de pantalla. |
| MIPI D-PHY RX | 2× 2-carril | Dos interfaces de recepción para expansión de cámara. |
| MIPI RX CSI | 1× 4-carril o 2× 2-carril | Configuraciones de carriles alternativos seleccionados según el cableado y la configuración de la cámara. |
| Grupo de expansión de alta velocidad 1 | 1× SATA III o PCIe 2.1 ×1 | Seleccione una función para este grupo de señales. |
| Grupo de expansión de alta velocidad 2 | 1× SATA III, PCIe 2.1 ×1 o USB 3.0 | Seleccione una función para este grupo de señales; Las tres alternativas no son puertos disponibles simultáneamente. |

:::note
 Diseño de portadora y multiplexación de interfaz
“O” indica funciones alternativas dentro de un grupo de señales. No agregue estas alternativas como puertos disponibles simultáneamente. El canal Tipo-C/DP también admite configuraciones de carril combinadas USB + DP en el esquema, por lo que no siempre es una opción mutuamente excluyente. El tipo C describe un factor de forma de conector; Las funciones DP y USB requieren el circuito portador correspondiente. Confirme las asignaciones de pines, asignaciones de carriles y combinaciones de uso simultáneo con el esquema, las definiciones de pines y la configuración del árbol de dispositivos para la revisión de hardware aplicable.

:::

<span id="doc-section-2" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## CM7s Información de hardware {#cm7s-hardware-info}

### Interfaz de hardware {#hardware-interface}

![ArmSoM-CM7s-front & back](/img/cm/cm7s-interface.jpg)

<div className="armsom-image-caption">ArmSoM-CM7s-frente &amp; atrás</div>


:::tip
- Diseñado como conector placa a placa

:::

### ArmSoM CM7s frente a Raspberry Pi CM5 {#armsom-cm7s-vs-raspberry-pi-cm5}
Aquí hay un cuadro comparativo de las especificaciones del ArmSoM CM7s y el Raspberry Pi CM5:

| Especificación                | ArmSoM CM7s                             | Frambuesa Pi CM5               |
|------------------------------|-----------------------------------------|--------------------------------|
| **Procesador**                | **RK3588S SoC**                         | Broadcom BCM2712               |
| **Arquitectura de CPU**         | **ARM Cortex-A76 de cuatro núcleos y Cortex-A55 de cuatro núcleos** | ARM Cortex-A76 de cuatro núcleos   |
| **GPU**                      | **BRAZO Mali-G610 MP4**                   | VideoCore VII                  |
| **NPU**                      | **6 TOPS potencia informática**              | Sin NPU incorporada                |
| **Memoria**                   | **Soporta hasta 32GB LPDDR4X**          | 2GB, 4GB, 8GB, 16GB LPDDR4      |
| **Almacenamiento**                  | eMMC almacenamiento (capacidad opcional)        | eMMC almacenamiento (capacidad opcional) |
| **Salida de pantalla**           | HDMI 2.1 / eDP 1.3; Canal USB 3.0 / DP 1.4 (incluidos los modos combinados USB + DP) | 2x HDMI 2.0                    |
| **Resolución de vídeo**         | **Soportes 8K@60fps**                   | Soportes 4K@60fps              |
| **Interfaz de red**        | Señales GMAC expuestas; RJ45 en CM7s-IO | 1x puerto Gigabit Ethernet       |
| **USB Puertos**                | Tipo C USB 3.0 + multiplexado opcional USB 3.0; 3× USB 2.0 | 2xUSB3.0，1xUSB2.0             |
| **GPIO**                     | GPIO expuesto a través de conectores placa a placa; 40-encabezado de pin en CM7s-IO | 40 alfiler GPIO                    |
| **Ampliabilidad**            | 1× SATA III / PCIe 2.1 ×1; 1× SATA III / PCIe 2.1 ×1 / USB 3.0 (multiplexado dentro de cada grupo) | 1x PCIe 2.0                    |
| **Interfaz de cámara**         | 2× 2-carril D-PHY RX; CSI RX: 1× 4-carril o 2× 2-carril | 2x 4-canal MIPI CSI     |
| **Interfaz de visualización**        | MIPI D-PHY TX:1× 4-carril + 1× 2-carril | 2x 4-canal MIPI DSI     |
| **Entrada de energía**              | Se recomiendan 4.0V; no superar 5.5V | 5V                          |
| **Dimensiones**               | 55mm x 40mm                               | 55mm x 40mm                    |
| **Soporte del sistema operativo** | Debian, Android, Ubuntu, Armbian, etc.    | Sistema operativo Raspberry Pi, Ubuntu, etc.  |
| **Casos de uso primario**        | Tabletas de alta gama, informática de vanguardia, IA, informática en la nube, AR/VR, seguridad inteligente, hogar inteligente y más  | Sistemas integrados, control industrial, IA/aprendizaje automático, señalización digital, IoT, informática de punta       |

### Diagrama de bloques del producto {#product-block-diagram}

![ArmSoM-CM7s-product](/img/cm/cm7s-product.png)

<div className="armsom-image-caption">ArmSoM-CM7s-producto</div>


### Especificaciones de hardware {#hardware-specs}
<table>
    <thead>
        <tr>
            <th>categoría</th>
            <th>Función</th>
      </tr>
    </thead>
    <tbody align="left">
    <tr>
            <th>SOC</th>
            <th><li>RockChip RK3588S</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3588S Cortex-A76 de cuatro núcleos @ 2.4GHz y Cortex-A55 de cuatro núcleos @ 1.8GHz, proceso de 8nm</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>GPU ARM Mali-G610 MP4</li><li>GPU ARM Mali-G610 MP4 de cuatro núcleos, compatible con OpenGL ES 1.1/2.0/3.2, OpenCL 2.2, Vulkan 1.1/1.2, con una potencia informática de 450 GFLOPS</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS@INT8</li><li>Admite operaciones mixtas INT4, INT8, INT16 y FP16</li><li>Admite marcos de aprendizaje profundo: TensorFlow, PyTorch, Caffe y más.</li></th>
        </tr>
         <tr>
            <th>VPU/códec</th>
            <th><li>Decodificación de hardware: admite 8K@60fps (H.265/VP9/AVS2), 8K@30fps (H.264) y 4K@60fps (AV1).</li><li>Codificación de hardware: 8K@30fps (H.265/H.264), con codificación y decodificación simultánea.</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>ISP 48MP integrado, compatible con HDR y 3DNR</li></th>
        </tr>
        <tr >
            <th>RAM</th>
            <th><li>Soportes 4GB/8GB/16GB/32GB LPDDR4/LPDDR4x</li></th>
        </tr>
        <tr >
            <th>destello</th>
            <th><li>32GB/64GB/128GB/256GB eMMC</li><li>Señales SDMMC expuestas; el conector microSD está en el soporte</li><li>PCIe 2.1 ×1 señales expuestas; CM7s-IO proporciona un conector M.2 Key M (PCIe 2.1 ×1)</li></th>
        </tr>
        <tr>
            <th>Pantalla</th>
            <th><li>1× HDMI 2.1 o eDP 1.3; HDMI admite 8K@60Hz o 4K@120Hz</li><li>1 USB 3.0 / DP 1.4 grupo de señales, incluidos los modos combinados USB + DP; DP admite hasta 8K@30Hz</li><li>MIPI D-PHY TX: 1× 4-carril + 1× 2-carril; MIPI DSI admite hasta 4K@60Hz</li></th>
        </tr>
        <tr>
            <th>cámara</th>
            <th><li>MIPI D-PHY RX: 2× 2-carril</li><li>MIPI CSI RX: 1× 4-carril o 2× 2-carril</li><li>Hasta 2.5Gbps por carril; Las combinaciones disponibles dependen del cableado del operador y de la configuración del software.</li></th>
        </tr>
        <tr>
            <th>Red</th>
            <th>
              <li>1x GMAC, que proporciona salida de interfaz RGMII/RMII</li><li>SDIO 3.0 o RGMII: señales multiplexadas seleccionadas según el diseño de la portadora</li>
            </th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>Grupo 1: 1× SATA III o PCIe 2.1 ×1</li><li>Grupo 2: 1× SATA III, PCIe 2.1 ×1 o USB 3.0</li><li>Seleccione una función dentro de cada grupo multiplexado</li></th>
        </tr>
         <tr>
            <th>USB</th>
            <th><li>Canal tipo C USB 3.0; 1 canal USB 3.0 multiplexado opcional adicional; 3× USB 2.0</li><li>El canal USB 3.0 opcional comparte el grupo de expansión de alta velocidad 2 con PCIe / SATA; El canal tipo C está separado.</li><li>La funcionalidad Type-C/DP depende del diseño del portador</li></th>
        </tr>
        <tr>
            <th>Audio</th>
            <th><li>SPDIF_Tx x2</li><li>I2S x4</li><li>PDMx2</li></th>
        </tr>
         <tr>
            <th rowspan="3">Otros</th>
            <th ><li>UART DEPURACIÓN x1</li><li>Señales relacionadas con el control del ventilador y RTC expuestas; conector del ventilador, RTC IC y conector de la batería en CM7s-IO</li></th>
        </tr>
    </tbody>
</table>

### RK3588S Diagrama de bloques {#rk3588s-block-diagram}
<details>
    <summary>
        RK3588S Diagrama de bloques
    </summary>
    <img
  src="/img/sige/rk3588s.png"
  alt="rk3588S block diagram"
  className="session-details-live-video"/>
</details>

### Definición de PIN {#pin-definition}

![ArmSoM-cm7s-pinlist](/img/cm/cm7s-pinlist.png)

<div className="armsom-image-caption">ArmSoM-cm7s-pinlist</div>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>ArmSoM-CM7s_Pinout</span>
</a>
<br/>

### documentación de hardware {#hardware-documentation}

Obtenga esquemas CM7s y CM7s-IO, archivos DXF y otros materiales de hardware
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
                <h2>CM7s / CM7s-IO SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>CM7s / CM7s-IO 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>CM7s / CM7s-IO SMD</h2>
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

<span id="doc-section-3" className="armsom-section-anchor" />

## CM7s-IO Introducción {#cm7s-io-introduction}
El CM7s-IO es la placa IO para el ArmSoM CM7s, que mide 100x79x41 mm. Es excelente para evaluar rápidamente las características de la plataforma ArmSoM CM7s, depurar controladores periféricos y desarrollar prototipos de sistemas. También puede servir como diseño de hardware de referencia para productos como puertas de enlace industriales, terminales de inferencia de IA de vanguardia y dispositivos interactivos multimedia, lo que ayuda a los usuarios a realizar una transición sin problemas de la creación de prototipos a la implementación masiva.

<span id="doc-section-4" className="armsom-section-anchor" />

## CM7s-Información de hardware de E/S {#cm7s-io-hardware-info}

### Especificaciones de hardware {#hardware-specs-1}

La placa CM7s-IO es una placa de expansión diseñada específicamente para el módulo informático CM7s, cuyo objetivo es ayudar con el desarrollo del sistema y de la placa integrada.

- 1x HDMI salida, 1x salida tipo C (DP)
- 4× USB 3.0 Tipo-A (ampliado por un concentrador RTS5411S USB y compartiendo su enlace ascendente)
- Admite Gigabit Ethernet RJ45
- Actualización de firmware y modo de dispositivo mediante USB Type-C
- GPIO: 40-encabezado de pin
- Conector de alimentación: conector cilíndrico de CC para entrada de alimentación 12V
- Expansión: M.2 (tecla M, PCIe 2.1 ×1), microSD
- MIPI DSI: 1x 4-carril MIPI DSI, admite hasta 4K@60fps (x4)
- MIPI CSI0: 1x 4-carril MIPI CSI, hasta 2.5Gbps por carril
- MIPI CSI1: 1x 2-carril MIPI CSI, hasta 2.5Gbps por carril
- Otros: HPOUT, VENTILADOR, VRTC
- Dimensiones: 100 x 79 x 1.6 mm (3.94 × 3.11 × 0.06 pulgadas)
- Peso: 60g

### Interfaz de hardware {#hardware-interface-1}

![ArmSoM-CM7s-IO](/img/cm/cm7s-io-layout.png)

<div className="armsom-image-caption">ArmSoM-CM7s-IO</div>


:::tip

La placa CM7s-IO utiliza energía CC 12V.

:::
### Definición de PIN {#pin-definition-1}

<details id="board-40pin">
    <summary>
       40-Conector PIN
    </summary>


![ArmSoM CM7S 40Pin](/img/board-pinouts/cm7s-40pin.svg)

[Abrir pinout de tamaño completo](/img/board-pinouts/cm7s-40pin.svg)

Comprobado con el esquema CM7S-IO V1.0. Los números en el diagrama son pines físicos. NC significa no conectado; DNP significa no poblado. Las funciones alternativas requieren una configuración del sistema coincidente; Los números GPIO heredados no son desplazamientos de línea Linux gpiochip.

<div className='gpio_style'>

| GPIO número (heredado) | Función | Pin físico | Pin físico | Función | GPIO número (heredado) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| — | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V | — |
| 63 | GPIO1_D7 / PWM15_IR_M3 / UART1_CTSN_M1 / I2C8_SDA_M2 | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V | — |
| 62 | GPIO1_D6 / PWM14_M2 / UART1_RTSN_M1 / I2C8_SCL_M2 | <div className='green'>5</div> | <div className='black'>6</div> | GND | — |
| 39 | GPIO1_A7 / PWM3_IR_M3 / SPI2_CS0_M0 / PDM1_SDI0_M1 | <div className='green'>7</div> | <div className='green'>8</div> | UART2_TX_M0 / GPIO0_B5 / I2S1_MCLK_M1 / I2C1_SCL_M0 | 13 |
| — | GND | <div className='black'>9</div> | <div className='green'>10</div> | UART2_RX_M0 / GPIO0_B6 / I2S1_SCLK_M1 / I2C1_SDA_M0 | 14 |
| 130 | GPIO4_A2 / I2S1_LRCK_M0 / SPI0_CLK_M1 | <div className='green'>11</div> | <div className='green'>12</div> | GPIO3_B2 / UART2_RX_M2 / I2S2_SDI_M1 / PWM3_IR_M1 | 106 |
| 131 | GPIO4_A3 / UART0_TX_M2 | <div className='green'>13</div> | <div className='black'>14</div> | GND | — |
| 18 | GPIO0_C2 | <div className='green'>15</div> | <div className='green'>16</div> | GPIO1_A0 / UART6_RX_M1 / SPI4_MISO_M2 / I2C2_SDA_M4 | 32 |
| — | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | GPIO1_A1 / UART6_TX_M1 / SPI4_MOSI_M2 / I2C2_SCL_M4 | 33 |
| 42 | GPIO1_B2 / UART4_RX_M2 / SPI0_MOSI_M2 / PDM1_SDI3_M1 | <div className='green'>19</div> | <div className='black'>20</div> | GND | — |
| 41 | GPIO1_B1 / SPI0_MISO_M2 / PDM1_SDI2_M1 | <div className='green'>21</div> | <div className='green'>22</div> | GPIO1_B0 / SPI2_CS1_M0 / PDM1_SDI1_M1 | 40 |
| 43 | GPIO1_B3 / UART4_TX_M2 / SPI0_CLK_M2 / PDM1_CLK1_M1 | <div className='green'>23</div> | <div className='green'>24</div> | GPIO1_B4 / UART7_RX_M2 / SPI0_CS0_M2 / PDM1_CLK0_M1 | 44 |
| — | GND | <div className='black'>25</div> | <div className='green'>26</div> | GPIO1_B5 / UART7_TX_M2 / SPI0_CS1_M2 | 45 |
| 57 | GPIO1_D1 / SPI1_MOSI_M2 / UART6_RX_M2 / I2C7_SDA_M0 / PDM0_SDI1_M0 / I2S0_SDO2 / I2S0_SDI3 | <div className='green'>27</div> | <div className='green'>28</div> | GPIO1_D0 / SPI1_MISO_M2 / UART6_TX_M2 / I2C7_SCL_M0 / I2S0_SDO1 | 56 |
| 58 | GPIO1_D2 / SPI1_CLK_M2 / UART4_TX_M0 / PWM0_M1 / I2C1_SCL_M4 / PDM0_SDI2_M0 / I2S0_SDO3 / I2S0_SDI2 | <div className='green'>29</div> | <div className='black'>30</div> | GND | — |
| 59 | GPIO1_D3 / SPI1_CS0_M2 / UART4_RX_M0 / PWM1_M1 / I2C1_SDA_M4 / PDM0_SDI3_M0 / I2S0_SDI1 | <div className='green'>31</div> | <div className='green'>32</div> | GPIO4_B2 / CAN1_RX_M1 / PWM14_M1 / I2S1_SDO1_M0 / UART8_RTSN_M0 / SPI0_CS0_M1 / I2C7_SCL_M3 | 138 |
| 139 | GPIO4_B3 / CAN1_TX_M1 / PWM15_IR_M1 / I2S1_SDO2_M0 / UART8_CTSN_M0 / I2C7_SDA_M3 | <div className='green'>33</div> | <div className='black'>34</div> | GND | — |
| 52 | GPIO1_C4 / SPI4_CS1_M0 / PWM11_IR_M2 / I2C2_SDA_M3 / PDM0_CLK1_M0 | <div className='green'>35</div> | <div className='green'>36</div> | GPIO1_D5 / SPI1_CS1_M2 / PDM0_SDI0_M0 | 61 |
| 54 | GPIO1_C6 / PWM15_IR_M2 / I2C4_SDA_M4 / PDM0_CLK0_M0 | <div className='green'>37</div> | <div className='green'>38</div> | GPIO0_C4 / I2C4_SDA_M2 / PDM0_CLK1_M1 / UART0_RX_M0 / PWM2_M0 | 20 |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | GPIO0_C5 / I2S1_SDI0_M1 / I2C4_SCL_M2 / PWM4_M0 / UART0_TX_M0 | 21 |

</div>
</details>

<details>
    <summary>
        FAN
    </summary>
Conector 0.8mm (CN5)

|Alfiler |tarea |   Descripción |
 :--------: | :---------: | :--------: | 
|1    | VCC5V0_DEVICE_S0 | 5V potencia de salida |
|2    | GND | GND | 
|3    | retorno conmutado | Conectado al colector Q45 y controlado por FAN_PWM6_M0 hasta Q45/Q46; no es un pin PWM de nivel lógico directo |
</details>

<details>
    <summary>
        HPOUT
    </summary>
Conector 0.8mm (CN4)

|Alfiler        | tarea  | Descripción|
|:--------: | :---------: | :--------:  | 
|1          | AOR         | canal derecho      |
|2          | AOL         | canal izquierdo      |
|3          | GND         | GND      |
</details>

<details>
    <summary>
        VRTC
    </summary>

0.8mm conector(J27)

|Alfiler        | tarea  | Descripción|
 :--------: | :---------: | :--------: | 
|1          | +         | Electrodo positivo  |
|2          | -         | electrodo negativo  |
</details>

<span id="doc-section-5" className="armsom-section-anchor" />

## Empezando {#getting-started}

<a href="#product-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>CM7s-IO Manual de usuario</h2>
            <p>Cómo empezar a utilizar tu Kit CM7s</p>
        </div>
    </div>
</a>

<span id="doc-section-6" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Materiales de desarrollo {#development-materials}

### Código fuente del SDK {#sdk-source-code}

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
            <h2>CM7s núcleo</h2>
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
            <h2>CM7s arranque</h2>
            <p>ArmSoM/u-boot</p>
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
Enlaces de Google Drive, incluida información de software e información de hardware:
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Enlace de Google Drive</span>
</a>

### espejo oficial {#official-mirror}

ArmSoM proporciona las siguientes imágenes oficiales del sistema. Seleccione la carpeta del producto y la versión de la imagen correspondientes en la unidad compartida. [¿Cómo puedo mostrar una imagen del sistema?](/getting-start/flash-img)📤📤

Los siguientes sistemas han sido probados y verificados oficialmente por ArmSoM:

| Logotipo | Descripción | Descargar |
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 para CM7s-IO:** <br/>Debian 12 (Ratón de biblioteca) imágenes del sistema. Abra la carpeta del producto correspondiente en la unidad compartida; Las versiones disponibles y las variantes de escritorio se enumeran allí. | [Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS para CM7s-IO:** <br/>Ubuntu 22.04 Imágenes del sistema LTS (Jammy Jellyfish). Seleccione la imagen correspondiente en la carpeta del producto en la unidad compartida. | [Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Espejo de terceros {#third-party-mirror}

| logotipo  | Descripción  | Descargar|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian para CM7s-IO:** <br/>  Armbian es un marco de compilación informática que permite a los usuarios crear imágenes listas para usar con núcleos funcionales basados en varias configuraciones de computadora de placa única. Proporciona una variedad de imágenes prediseñadas para algunas computadoras de placa única compatibles, generalmente basadas en Debian o Ubuntu. | [Armbian Imagen](https://armbian.com/boards/armsom-cm7s-io) |

<span id="product-manual" className="armsom-section-anchor" />

## Manual de usuario {#user-manual}
### 1. Preparación para empezar {#1-preparation-for-getting-started}

#### Preparación de herramientas {#tool-preparation}

Prepare la fuente de alimentación y elija la memoria eMMC integrada o una microSD para el arranque. El resto del equipo depende del uso previsto.

| Uso | Qué preparar |
| --- | --- |
| Alimentar el kit | CM7s + CM7s-IO V1.0 y una fuente de alimentación (12 V DC) con clavija cilíndrica de 5,5 mm de diámetro exterior, compatible con el pin central de 2,0 mm de la toma. |
| Grabar la memoria eMMC integrada | Conecte el puerto USB-C de CM7s-IO al ordenador con un cable USB-C de datos. Mantenga la placa alimentada durante la grabación. |
| Arrancar desde microSD | Una tarjeta microSD (TF) de al menos 8 GB, de clase 10 o superior, y un lector de tarjetas. |
| Escritorio local | Monitor con HDMI, cable de vídeo compatible, teclado y ratón. |
| Acceso remoto por SSH | Configure el nombre del equipo, la cuenta de usuario, la red y SSH durante la instalación inicial. Para la conexión por cable, prepare un cable Ethernet. |
| Cámara | Para OV13850 de cuatro carriles, use [ArmSoM Camera Module 1](./armsom-camera-module1). Para IMX219 de dos carriles, use [Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) o [ArmSoM Camera Module 2](./armsom-camera-module2). |
| Pantalla MIPI | [Display 10 HD](./armsom-display-10-hd) |
| Accesorios opcionales | Auriculares con cable de 3,5 mm. Usa el micrófono integrado para grabar. |

ArmSoM ha probado estas tarjetas SanDisk: microSD de 32 GB para desarrollo, tarjetas de 32 GB para cámaras de salpicadero o vigilancia para uso continuo, 8 GB de clase 10 y microSDXC de 128 GB de clase 10 (48 MB/s).

#### Fuente de alimentación {#power-supply}

Conecte la fuente de 12 V CC al conector cilíndrico de CM7s-IO, con el polo positivo en el centro.

#### Cuenta necesaria para iniciar sesión {#account-needed-to-log-in}
| Nombre de usuario | Contraseña
| :----: | :----: |
| root | root | 
| armsom | armsom | 

#### Accesorio {#accessory}

Los accesorios oficiales que diseñamos para ArmSoM-CM7s-IO están pensados para ayudarle a obtener el mejor rendimiento de su computadora.

<div class="cards cards--two-column">
<a href="./armsom-display-10-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-10hd.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Pantalla-10-hd</h2>
        <p>Pantalla táctil de 10.1 pulgadas que se puede utilizar para proyectos interactivos como sistemas de entretenimiento y paneles de información.</p>
    </div>
</div>
</a>

<a href="./armsom-camera-module1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-camera-module1-real.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Módulo de cámara 1</h2>
        <p>El módulo de cámara1 es compatible con el OV13850 y es un módulo de cámara de bajo consumo.</p>
    </div>
</div>
</a>

<a href="./armsom-camera-module2" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/camera-module2.webp')} alt="ArmSoM Camera Module 2 (IMX219)"/>
    </div>
    <div class="card-content">
        <h2>Módulo de cámara 2</h2>
        <p>Módulo de cámara MIPI CSI-2 de 8 megapíxeles con sensor Sony IMX219.</p>
    </div>
</div>
</a>

<a href="./sige-active-cooling-kit#cm5-cm7s" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/heatsinks/cm5-cm7s-front-optimized.webp')} alt="Kit de refrigeración activa ArmSoM · CM5 / CM7S" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Kit de refrigeración activa ArmSoM</h2>
        <p>Kit de disipador y ventilador para CM5 / CM7S.</p>
    </div>
</div>
</a>
</div>

### 2. Opciones de grabación {#2-choose-burning-method}

<FlashOptions model="cm7s" />

## Pruebas de interfaces y rendimiento {#interface-performance-tests}

### 3. Uso de la interfaz {#3-interface-usage}

Si es la primera vez que utiliza el kit CM7s, primero familiarícese con los productos. [CM7s Interfaz de hardware](./armsom-cm7s#hardware-interface) y [CM7s-IO Interfaz de hardware](./armsom-cm7s#hardware-interface-1)，para que pueda comprender mejor el siguiente contenido.

#### 3.1 Depuración de puerto serie {#31-debugging-serial-port}

Conecte el adaptador USB a TTL (CH340) al conector de 40 pines de la placa CM7s-IO. Cruce TX y RX y conecte GND a GND.

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![Puerto UART de depuración de CM7s-IO. Conecte el pin 6 (GND) a GND, el pin 8 (TX) a RX y el pin 10 (RX) a TX.](/img/cm/cm-io-debug-uart.svg)

<figcaption>Con el botón RESET a la izquierda, los pines de la columna derecha se numeran de dos en dos desde arriba, empezando por el pin 2.</figcaption>
</figure>

:::tip

Parámetros de comunicación serie
- Velocidad de transmisión: 1500000
- Bits de datos: 8
- Bits de parada: 1
- Paridad: Ninguna
- Control de flujo: Ninguno

:::

#### 3.2 Puerto Ethernet {#32-ethernet-port}

1. Primero, conecte un extremo del cable Ethernet al puerto Ethernet del ArmSoM-CM7s-IO y conecte el otro extremo al enrutador, asegurándose de que la red esté funcionando correctamente.
2. Una vez que se inicia el sistema, asignará automáticamente una dirección IP a la tarjeta Ethernet a través de DHCP, sin necesidad de otra configuración.
3. En el sistema ArmSoM-CM7s Linux, el comando para verificar la dirección IP se muestra a continuación, donde end1 es el nombre del dispositivo Ethernet.

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host noprefixroute
       valid_lft forever preferred_lft forever
2: dummy0: <BROADCAST,NOARP> mtu 1500 qdisc noop state DOWN group default qlen 1000
    link/ether 46:fc:71:98:e2:45 brd ff:ff:ff:ff:ff:ff
3: end1: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether d6:3c:08:0f:a4:05 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.156/24 brd 192.168.1.255 scope global dynamic noprefixroute end1
       valid_lft 43188sec preferred_lft 43188sec
    inet6 fd45:d3b4:e549::8a2/128 scope global dynamic noprefixroute
       valid_lft 43186sec preferred_lft 43186sec
    inet6 fd45:d3b4:e549:0:54c0:d3b4:6f75:62be/64 scope global dynamic noprefixroute
       valid_lft 5386sec preferred_lft 2686sec
    inet6 fe80::aeef:d7f3:1189:902b/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```
Después de que se inicia CM7s, hay tres formas de verificar la dirección IP:

- Conecte un monitor HDMI, inicie sesión en el sistema y use el terminal para ingresar al `ip a` comando para verificar la dirección IP.
- Conecte un [depurar puerto serie](./armsom-cm7s#31-debugging-serial-port) y use la terminal para ingresar al `ip a` comando para verificar la dirección IP.
- Si no tiene un puerto serie de depuración o un monitor HDMI, también puede verificar la dirección IP del puerto Ethernet del kit CM7s a través de la interfaz de administración del enrutador. Sin embargo, a veces es posible que la dirección IP no sea visible en el enrutador. Si la dirección IP no es visible, solucione el problema de la siguiente manera:
    - Primero, verifique si el sistema Linux se ha iniciado normalmente. Si la luz verde del kit CM7s está fija, generalmente ha arrancado correctamente.
    - Compruebe si el cable Ethernet está bien conectado o pruebe con un cable diferente.
    - Intente utilizar un enrutador diferente, ya que se han encontrado problemas en los que los enrutadores no pueden asignar direcciones IP correctamente o la dirección IP asignada no aparece en el enrutador.
    - Si no hay otro enrutador disponible, deberá conectar un monitor HDMI o usar un puerto serie de depuración para verificar la dirección IP.

:::tip

Tenga en cuenta que la asignación automática de IP de DHCP en el CM7s no requiere ninguna configuración.

:::

4. Utilice la utilidad ping para comprobar la conectividad de la red.

El siguiente comando prueba la conectividad de la red. Puede detener el ping presionando Ctrl+C.
```bash
armsom@armsom:~$ sudo ping -I end1 www.baidu.com
PING www.wshifen.com (103.235.46.96) from 192.168.1.156 end1: 56(84) bytes of data.
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=1 ttl=44 time=311 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=2 ttl=44 time=311 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=3 ttl=44 time=312 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=5 ttl=44 time=312 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=6 ttl=44 time=311 ms
^C
--- www.wshifen.com ping statistics ---
6 packets transmitted, 5 received, 16.6667% packet loss, time 5021ms
rtt min/avg/max/mdev = 311.040/311.447/311.866/0.296 ms
```
:::tip

Sólo los usuarios habituales necesitan utilizar sudo; la raíz no.

:::

#### 3.3 HDMI {#33-hdmi}

CM7s-IO admite HDMI hasta 8Kp60.

1. Conecte el CM7s-IO a un monitor HDMI usando un cable HDMI.
2. Después de iniciar Linux, la salida de imagen en el monitor HDMI indica que el puerto HDMI está funcionando correctamente.

:::tip

Nota: Aunque muchas computadoras portátiles tienen un puerto HDMI, generalmente es solo de salida y no admite entrada HDMI. Esto significa que la salida HDMI de otro dispositivo no se puede mostrar en la pantalla del portátil.
Antes de conectar la salida HDMI de la placa de desarrollo a una computadora portátil, asegúrese de que la computadora portátil admita la entrada HDMI.
Si no aparece HDMI, primero verifique si el sistema instalado incluye un entorno de escritorio. Una versión de servidor muestra solo el terminal.

:::

##### HDMI Prueba de pantalla VGA {#hdmi-to-vga-display-test}
1. Prepare los siguientes accesorios:
- Adaptador HDMI a VGA
- Un cable VGA y un monitor con puerto VGA

2. La prueba de visualización de HDMI a VGA se muestra a continuación.

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip

Cuando se utiliza la salida de pantalla HDMI a VGA, no se requieren configuraciones en el kit CM7s o en Linux; La salida HDMI de la placa de desarrollo solo necesita funcionar correctamente. Si la prueba falla, verifique el adaptador HDMI a VGA, el cable VGA y el monitor.

:::

#### 3.4 Pantalla DP (Tipo C) {#34-dp-display-type-c}

El puerto tipo C en CM7s-IO admite salida de video DisplayPort (DP). Para conectar un monitor con una entrada de video tipo C, use un cable USB-C a USB-C con todas las funciones que admita la transmisión de video en modo DP Alt. Un cable USB-C que solo se carga no puede transportar vídeo.

Para un monitor con una entrada DisplayPort estándar, use un cable de video USB-C a DisplayPort que admita salida desde una fuente de modo alternativo DP USB-C a un monitor DP.

#### 3.5 USB {#35-usb}

##### Prueba con un mouse o teclado USB {#testing-with-a-usb-mouse-or-keyboard}
1. Conecte un teclado USB a un puerto USB en el CM7s.
2. Conecte el CM7s a un monitor HDMI.
3. Si el mouse o el teclado pueden operar el sistema normalmente, el puerto USB está funcionando correctamente (un mouse solo se puede usar con un sistema de escritorio).

##### Prueba con un dispositivo de almacenamiento USB {#testing-with-a-usb-storage-device}
1. Primero, conecte una unidad flash USB o un disco duro externo USB a un puerto USB en ArmSoM-CM7s.
2. Ejecute el siguiente comando. si un `sdX` dispositivo aparece en la salida, la unidad USB se ha detectado correctamente.
```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0   30720000 sda
   8        1   30718976 sda1
```
3. Utilice el `mount` comando para montar la unidad USB debajo `/mnt`, entonces podrás ver sus archivos.

```bash
armsom@armsom:~$ mkdir -p /test
armsom@armsom:~$ sudo mount /dev/sda1 /test/
mount: /test: /dev/sda1 already mounted on /test.
```

4. Después del montaje, utilice `df -h` para ver el uso de capacidad y el punto de montaje de la unidad USB.

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda1        30G   64K   30G   1% /test
```

##### USB Cámara {#cm7s-usb-camera}

1. Conecta una cámara USB compatible con UVC a un puerto USB host de CM7s-IO.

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

#### 3.6 M.2 Tecla M {#36-m2-key-m}

El CM7s-IO proporciona un conector M.2 Key M:

- Hay un conector M.2 Key M en la parte posterior del producto. La placa tiene un orificio de montaje estándar M.2 2280 para un M.2 2280 NVMe SSD.  
  **<font color='red'>Nota: Esta interfaz M.2 no admite SSD M.2 SATA.</font>**

Después de conectar el dispositivo NVMe, intente montarlo en un directorio recién creado. Un montaje exitoso indica que está funcionando.
```
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ sudo mount /dev/nvme0n1 temp
```

#### 3.7 Ranura para tarjeta micro SD {#37-micro-sd-card-slot}

El CM7s-IO tiene una ranura para tarjeta microSD integrada estándar, que se utiliza principalmente como unidad de arranque del sistema o para almacenamiento adicional.

1. Para usar una tarjeta SD como unidad de inicio del sistema, inserte la tarjeta SD de inicio preparada en la ranura para tarjetas Micro SD antes de encender la placa.
El CM7s se iniciará primero desde la tarjeta SD.

2. Para usar la tarjeta SD para almacenamiento adicional, siga los pasos a continuación. Primero, verifique los mensajes de registro generados cuando se inserta la tarjeta SD:
```bash
armsom@armsom:~$ [  293.228591] mmc_host mmc1: Bus speed (slot 0) = 148500000Hz (slot req 150000000Hz, actual 148500000HZ div = 0)
[  293.309039] dwmmc_rockchip fe2c0000.mmc: Successfully tuned phase to 155
[  293.309114] mmc1: new ultra high speed SDR104 SDHC card at address 0001
[  293.310505] mmcblk1: mmc1:0001 ASTC 7.44 GiB
[  293.326321]  mmcblk1: p1 p2
```
El resultado muestra que el sistema ha detectado la tarjeta SD insertada (`mmcblk1`, capacidad 7.44 GiB, con particiones `p1` y `p2`). A continuación, verifique la información del dispositivo de la tarjeta SD.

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
La partición del sistema de archivos es `/dev/mmcblk1p2`. Monte la tarjeta SD de la siguiente manera:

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

Conecta unos auriculares con cable de 3,5 mm a CN4 en la CM7S-IO. La grabación usa el micrófono integrado en J9.

El sistema configura la tarjeta de sonido analógica al arrancar. Los siguientes comandos la seleccionan por su ID.

##### 1. Consultar las tarjetas de sonido {#1-view-the-systems-sound-cards}

```bash
aplay -l
arecord -l
```

Busca `rockchipes8388` en la lista de dispositivos de reproducción. El número de tarjeta puede cambiar al reiniciar.

##### 2. Probar los canales izquierdo y derecho {#2-configure-audio-controls}

El primer comando prueba cada canal una vez. El segundo reproduce una muestra en el canal derecho. Puedes sustituir la ruta por la de tu archivo WAV.

```bash
speaker-test -D plughw:CARD=rockchipes8388,DEV=0 -c 2 -t wav -l 1
aplay -D plughw:CARD=rockchipes8388,DEV=0 /usr/share/sounds/alsa/Front_Right.wav
```

##### 3. Grabar audio {#3-record-audio}

Habla al micrófono durante cinco segundos.

```bash
arecord -D plughw:CARD=rockchipes8388,DEV=0 -f S16_LE -r 48000 -c 2 -d 5 /tmp/mic.wav
```

##### 4. Reproducir la grabación {#4-play-audio}

```bash
aplay -D plughw:CARD=rockchipes8388,DEV=0 /tmp/mic.wav
```

#### 3.9 40 PIN {#39-40-pin}

El CM7s proporciona un encabezado de 40-pin GPIO que es compatible con las aplicaciones de sensores más comúnmente disponibles.

##### Usando cableado-armbian {#using-wiring-armbian}

Descargue el código fuente de cableadoOP a la placa de desarrollo: [cableado-armbian](https://github.com/ArmSoM/wiring-armbian)

- Después de descargar el código fuente de cableadoOP, compílelo e instálelo ejecutando los siguientes comandos:
```bash
armsom@armsom:~$ cd wiring-armbian/
armsom@armsom:~$ chmod +x build
armsom@armsom:~$ sudo ./build
```

- Una vez completada la compilación, edite `/etc/armbian-release`, cambia el nombre del tablero a `'armsom-cm7s'`, luego guarde y salga.
```bash
armsom@armsom:~$ sudo vi /etc/armbian-release
BOARD=armsom-cm7s
```

- La salida del `gpio readall` El comando de prueba se muestra a continuación.
```bash
 armsom@armsom:~$ sudo gpio readall
 +------+-----+----------+--------+---+  ArmSoM-CM7s +---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 |      |     |     3.3V |        |   |  1 || 2  |   |        | 5V       |     |      |
 |   63 |   0 | I2C8_SDA | (null) | 0 |  3 || 4  |   |        | 5V       |     |      |
 |   62 |   1 | I2C8_SCL | (null) | 0 |  5 || 6  |   |        | GND      |     |      |
 |   39 |   2 | GPIO1_A7 |     IN | 1 |  7 || 8  | 1 | ALT10  | UART2_TX | 3   | 13   |
 |      |     |      GND |        |   |  9 || 10 | 1 | ALT10  | UART2_RX | 4   | 14   |
 |  130 |   5 | GPIO4_A2 |     IN | 0 | 11 || 12 | 1 | IN     | GPIO3_B2 | 6   | 106  |
 |   13 |   7 | GPIO4_A3 |  ALT10 | 1 | 13 || 14 |   |        | GND      |     |      |
 |   18 |   8 | GPIO0_C2 |     IN | 1 | 15 || 16 | 0 | IN     | UART6_RX | 9   | 32   |
 |      |     |     3.3V |        |   | 17 || 18 | 0 | IN     | UART6_TX | 10  | 33   |
 |   42 |  11 | SPI_MOSI |     IN | 0 | 19 || 20 |   |        | GND      |     |      |
 |   41 |  12 | SPI_MISO |     IN | 0 | 21 || 22 | 1 | IN     | GPIO1_B0 | 13  | 40   |
 |   43 |  14 | SPI_SCLK |     IN | 0 | 23 || 24 | 1 | IN     | SPI0_CS0 | 15  | 44   |
 |      |     |      GND |        |   | 25 || 26 | 1 | IN     | SPI0_CS1 | 16  | 45   |
 |   57 |  17 | I2C7_SDA | (null) | 0 | 27 || 28 | 0 | (null) | I2C7_SCL | 18  | 56   |
 |   58 |  19 | UART4_TX | (null) | 0 | 29 || 30 |   |        | GND      |     |      |
 |   59 |  20 | UART4_RX | (null) | 0 | 31 || 32 | 1 | IN     | PWM14_M1 | 21  | 138  |
 |  139 |  22 |  CAN1_TX |     IN | 1 | 33 || 34 |   |        | GND      |     |      |
 |   52 |  23 | GPIO1_C4 |  ALT11 | 1 | 35 || 36 | 0 | (null) | GPIO1_D5 | 24  | 61   |
 |   54 |  25 | GPIO1_C6 |     IN | 1 | 37 || 38 | 1 | IN     | UART0_RX | 26  | 20   |
 |      |     |      GND |        |   | 39 || 40 | 1 | IN     | UART0_TX | 27  | 21   |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+  ArmSoM-CM7s +---+--------+----------+-----+------+
```

- Configure el pin GPIO en modo de salida. El argumento es el número wPi correspondiente al pin.

```bash
armsom@armsom:~$ sudo gpio mode 5 out
```

- Lea el nivel lógico actual del pin correspondiente.
```bash
armsom@armsom:~$ sudo gpio read 5
0
```

- Configure el pin GPIO para generar un nivel alto. Luego mida el voltaje del pin con un multímetro; una lectura de 3.3 V indica éxito.

```bash
armsom@armsom:~$ sudo gpio write 5 1
armsom@armsom:~$ sudo gpio read 5
1
```

- Configure el pin GPIO para generar un nivel bajo. Luego mida el voltaje del pin con un multímetro; una lectura de 0 V indica éxito.
```bash
armsom@armsom:~$ sudo gpio write 5 0
armsom@armsom:~$ sudo gpio read 5
0
```

- Se pueden configurar otros pines de la misma manera; simplemente cambie el número de wPi al número correspondiente al pin deseado.

#### 3.10 LED RGB {#310-rgb-led}

El CM7s tiene un LED de usuario (verde) y un LED indicador de encendido (rojo).

- LED de usuario
  De forma predeterminada, actúa como un LED de latido y puede ser controlado por el usuario.

- LED indicador de encendido
  De forma predeterminada, un LED encendido fijo indica que el sistema está funcionando normalmente.

El LED de usuario se puede controlar con los siguientes comandos.

```bash
armsom@armsom:~$ echo 0 > /sys/class/leds/led-green-usr/brightness (off)
armsom@armsom:~$ echo 1 > /sys/class/leds/led-green-usr/brightness (on continuously)
armsom@armsom:~$ echo heartbeat > /sys/class/leds/led-green-usr/trigger (restore heartbeat mode)
```

#### 3.11 RTC {#311-rtc}

- El CM7s integra un **LK8563S** Chip RTC. El CM7s-IO también tiene un conector VRTC integrado para una batería RTC.

```bash
armsom@armsom:~$ sudo dmesg | grep -w rtc
[    2.024480] rtc-hym8563 6-0051: rtc information is invalid
[    2.032951] rtc-hym8563 6-0051: registered as rtc0
[    2.033959] rtc-hym8563 6-0051: setting system clock to 2021-01-01T12:00:00 UTC (1609502400)
```

- localizar `rtc0`, luego use los siguientes comandos para configurar la hora del sistema y sincronizarlo con `rtc0`.

```bash
// Read the current time from the RTC chip
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 07:26:02.198445+08:00

// View the current system time
armsom@armsom:~$ date
Tue Apr 28 07:26:38 AM CST 2026

// Set the system time
armsom@armsom:~$ sudo date -s "2026-10-12 10:30:00"
Mon Oct 12 10:30:00 AM CST 2026

// Write the current system time to the RTC
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0

// Read the RTC chip's time again
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-10-12 10:30:45.494092+08:00
```

- Si hay una batería RTC conectada, apague y reinicie el CM7s, luego verifique la hora del RTC. El siguiente comando debería mostrar que el RTC conserva el tiempo establecido anteriormente (como si no hubiera perdido energía).
- Si no hay ninguna batería del RTC conectada, el siguiente comando mostrará que la hora se ha reiniciado porque el RTC perdió energía y sus datos.

```bash
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 07:26:02.198445+08:00
```

#### 3.12 MIPI-CSI {#312-mipi-csi}

| Puerto | Módulo de cámara | Resolución y frecuencia de fotogramas del sensor |
| --- | --- | --- |
| MIPI-CSI0 · CAM0 (J25) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#cm7s-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recorte)<br/>640×480 @ 30 fps |
| MIPI-CSI0 · CAM0 (J25) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#cm7s-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recorte)<br/>640×480 @ 30 fps |
| MIPI-CSI1 · CAM1 (J12) | [ArmSoM Camera Module 1 (OV13850)](#ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |

:::caution Atención

**Desconecta la alimentación antes de conectar o retirar el cable plano.** Elija el overlay según la dirección I²C real del IMX219. Algunos módulos ArmSoM también usan `0x10`.

:::

<span id="enable-camera-configuration" className="armsom-section-anchor" />

**Activar la cámara desde la línea de comandos (todos los sistemas)**

En el archivo de arranque, quita el `#` inicial de la línea del puerto y el módulo conectados. Comenta las demás líneas de cámara de ese puerto.

```bash
sudo nano /boot/uEnv/uEnvarmsom-cm7s-io.txt
```

```ini
# MIPI-CSI0 · CAM0 (J25)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-raspberry-cam-v2-imx219-cs0-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-armsom-cam-m2-imx219-cs0-overlay.dtbo

# MIPI-CSI1 · CAM1 (J12)
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-armsom-cam-m1-ov13850-cs1-overlay.dtbo
```

**Menú gráfico · solo ArmSoM OS**

Ejecute `sudo armsom-overlay` en una terminal. Use ↑/↓ y la barra espaciadora para desmarcar el módulo anterior y seleccionar el nuevo en el mismo puerto. Pulse Esc, seleccione **OK** en **Review** y pulse Enter. Consulte la [guía de overlays](/advanced-manual/overlay#menu-config).

Después de guardar los cambios con cualquiera de los dos métodos, ejecute `sudo reboot`. Si falta el overlay, actualice el kernel y los archivos del árbol de dispositivos de la placa.

<span id="check-cameras-and-device-nodes" className="armsom-section-anchor" />

<span id="camera-list" className="armsom-section-anchor" />

**Identificar las cámaras y los nodos de vídeo**

```bash
armsom-camera list
```

Localice el nodo `/dev/videoN` por modelo y conector y úselo en los comandos siguientes.

<span id="tools-and-the-3a-service" className="armsom-section-anchor" />

<details>
<summary>Instalar las herramientas de captura si es necesario</summary>

Si el sistema no encuentra `gst-launch-1.0`, ejecute los siguientes comandos.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

Puede capturar fotos y vídeos en las ediciones de escritorio y Server. La vista previa requiere un escritorio. Pulse `Ctrl+C` para salir. Detenga todas las capturas antes de cambiar de modo.

##### MIPI-CSI0 · J25 {#cm7s-io-csi-imx219}

###### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#imx219-camera}

[Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) · [ArmSoM Camera Module 2](/armsom-camera-module2)

**Modo predeterminado al arrancar · 3280×2464 @ 15 fps**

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
<summary>Cambiar a 1920×1080 @ 30 fps</summary>

```bash
sudo armsom-camera set --camera imx219 --size 1920x1080 --fps 30
armsom-camera status --camera imx219
```

**Capturar una imagen JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=imx219-1080p.jpg
```

**Grabar unos 10 segundos de vídeo H.264 (MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219-1080p.mp4
```

**Vista previa en el escritorio (tamaño de la ventana: 960×540)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    videoscale ! video/x-raw,width=960,height=540 ! \
    videoconvert ! ximagesink sync=false
```

| IMX219 | Comando |
| --- | --- |
| 1640×1232 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 1640x1232 --fps 30` |
| 640×480 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 640x480 --fps 30` |

**Restaurar el modo predeterminado**

```bash
sudo armsom-camera reset --camera imx219
```

</details>

<details>
<summary>MJPEG / AVI · 1920×1080 @ 30 fps</summary>

```bash
sudo armsom-camera set --camera imx219 --size 1920x1080 --fps 30
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    videoconvert ! jpegenc ! avimux ! filesink location=imx219.avi
sudo armsom-camera reset --camera imx219
```

</details>

##### MIPI-CSI1 · J12 {#cm7s-io-csi-ov13850}

###### ArmSoM Camera Module 1 (OV13850) {#ov13850-camera}

[ArmSoM Camera Module 1](/armsom-camera-module1)

**Modo predeterminado al arrancar · 2112×1568 @ 30 fps**

La exposición automática puede reducir la frecuencia real y alargar la grabación del mismo número de fotogramas.

**Capturar una imagen JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850.jpg
```

**Grabar vídeo H.264 (MP4, 300 fotogramas)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    mpph264enc ! h264parse ! mp4mux ! filesink location=ov13850.mp4
```

**Vista previa en el escritorio (tamaño de la ventana: 1056×784)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videoscale ! video/x-raw,width=1056,height=784 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>Cambiar a 4224×3136 @ 7.5 fps</summary>

```bash
sudo armsom-camera set --camera ov13850 --size 4224x3136 --fps 7.5
armsom-camera status --camera ov13850
```

**Capturar una imagen JPEG**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=15 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850-full.jpg
```

**Grabar unos 10 segundos de vídeo H.264 (MP4)**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=75 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    mpph264enc level=60 ! h264parse ! mp4mux ! filesink location=ov13850-full.mp4
```

**Vista previa en el escritorio (tamaño de la ventana: 1056×784)**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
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

##### Vista previa de ambas cámaras simultáneamente {#preview-both-cameras-simultaneously}

Descarga el [CM7s secuencia de comandos de vista previa de doble ventana](/files/cm7s-dual-camera-preview.py) al tablero. En una terminal de escritorio local, ingrese su directorio y ejecute:

```bash
sudo apt-get install -y python3-gi gir1.2-gtk-3.0 gir1.2-gstreamer-1.0 gir1.2-gst-plugins-base-1.0
sudo systemctl restart rkaiq_3A.service
python3 cm7s-dual-camera-preview.py
```

El script apunta a una pantalla 1920×1080, con IMX219 a la izquierda y OV13850 a la derecha. La salida de cada ISP es 640×480, escalada proporcionalmente a 960×720 sin recortar. Actualice la lista de cámaras si los números de nodos difieren. prensa `Ctrl+C` para salir.

Ejemplo de vista previa de cámara dual:

![CM7s IMX219 and OV13850 simultaneous preview](/img/cm/cm7s-dual-camera-preview.webp)

:::tip

En el escritorio de Debian 12 también puede seleccionar la cámara y el modo en Cheese y guvcview. Consulte [Aplicaciones de cámara de ArmSoM](/advanced-manual/armsom-camera).

:::

#### 3.13 MIPI DSI {#313-mipi-dsi}

La interfaz CM7s MIPI-DSI admite resoluciones de hasta 2K@60Hz.

1. Conecte el cable plano como se muestra a continuación.

![cm5-io-display-10-hd](/img/cm/cm5-io-display-10-hd.png)

<div className="armsom-image-caption">cm5-io-display-10-hd</div>


2. La imagen Linux no habilita la configuración LCD MIPI de forma predeterminada. Para utilizar una pantalla LCD MIPI, habilítela manualmente.

```bash
armsom@armsom:~$ sudo nano /boot/uEnv/uEnvarmsom-cm7s-io.txt
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-display-1200x1900-10.1hd-overlay.dtbo
```
Descomente esta línea, guarde y salga, luego reinicie. La pantalla LCD debería iluminarse.

<span id="cm7s-certificates" className="armsom-section-anchor" />

## Certificado de producto {#product-certificate}

### CE / FCC / RoHS {#ce--fcc--rohs}

![Certificado CE, declaración de conformidad del proveedor para la FCC y certificado RoHS del ArmSoM-CM7S](/img/cm/cm7s-ce-fcc-rohs.webp)

<div className="armsom-image-caption">cm7s-ce-fcc-rohs</div>

## Declaración de suministro {#supply-statement}

ArmSoM-CM7s se producirá al menos hasta agosto 2034.

## Comprar muestras {#purchase-samples}

ArmSoM Sitio web oficial: [https://www.armsom.org/product-page/cm7s](https://www.armsom.org/product-page/cm7s)

ArmSoM Tienda oficial de AliExpress: [https://aliexpress.ru/item/1005013244630755.html?gatewayAdapt=glo2rus&sku_id=12000060657514869](https://aliexpress.ru/item/1005013244630755.html?gatewayAdapt=glo2rus&sku_id=12000060657514869) 

ArmSoM Tienda oficial Taobao: [https://item.taobao.com/item.htm?id=1074292029401](https://item.taobao.com/item.htm?id=1074292029401)

Para OEM y ODM, póngase en contacto con: sales@armsom.org

## Perspectiva experta {#expert-perspective}

<!-- - [itsfoss ArmSoM-CM5](https://itsfoss.com/armsom-cm5)：ArmSoM CM7s Powerful Replacement for Raspberry Pi CM4
- [Technically Unsure](https://www.youtube.com/watch?v=pfsBDO3XehA&list=PLtGrcSFVfrfRbFqx8nbtYvVVwbHp_Nza4): ArmSoM CM5 | Can it outperform Raspberry Pi CM5?
- [Platima Tinkers](https://www.youtube.com/watch?v=p55ehXBBLPE): ArmSoM CM5 review: an RK3576 compute module with true CM4 compatibility
- [sbc compare](https://sbc.compare/83-armsom-cm5-8gb): CM5  Benchmark Comparison on sbc.compare -->

## Caso de usuario {#user-case}

<!-- - [edge machine learning](https://www.armsom.org/post/accelerating-conservation-science-with-armsom-cm5-som): edge machine learning -->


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

Sin medidas de enfriamiento efectivas, la temperatura de la superficie del chip principal puede exceder los 60 grados. Al manipular el dispositivo, evite el contacto directo con el SoC y los inductores de potencia circundantes para evitar quemaduras. Asegúrese de que el ambiente esté bien ventilado durante el funcionamiento para evitar la acumulación de calor localizada, que podría provocar un sobrecalentamiento. Además, no coloque el dispositivo bajo la luz solar directa. Se recomienda elegir entre el oficial [disipador de calor dedicado](./sige-active-cooling-kit#cm5-cm7s)o kits de refrigeración de terceros basados en condiciones de uso específicas para garantizar un rendimiento de refrigeración óptimo.

:::
