---
title: "ArmSoM CM5 | RK3576 Documentación del módulo de cómputo"
description: "ArmSoM CM5 es un módulo informático RK3576 para productos integrados personalizados, que combina una CPU de núcleo 8, rendimiento de NPU de hasta 6 TOPS, procesamiento multimedia y soporte de diseño de placa portadora."
keywords: [ArmSoM CM5, RK3576 compute module, system on module, embedded AI, custom carrier board]
sidebar_label: "CM5"
sidebar_position: 5
slug: /armsom-cm5
image: /img/cm/cm5.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-armsom-cm5" className="armsom-section-anchor" />

<ProductIntro model="cm5" title="Introducción del producto: ArmSoM-CM5" />

Conoce el ArmSoM-CM5 en 5 minutos.

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## CM5 Descripción general {#overview}

El ArmSoM-CM5 es un módulo informático impulsado por la plataforma AIoT de alto rendimiento Rockchip RK3576 de segunda generación 8nm. Integra un Cortex-A72 @ 2.2GHz de cuatro núcleos y un Cortex-A53 @ 1.8GHz de cuatro núcleos, junto con un coprocesador NEON dedicado, una NPU 6 TOPS y admite hasta 16GB de gran memoria. Admite codificación y decodificación de video 4K, presenta un amplio conjunto de interfaces y admite varios sistemas operativos.

![ArmSoM-CM5](/img/cm/cm5.png)

<div className="armsom-image-caption">ArmSoM-CM5</div>


:::tip
 Rockchip RK3576
- [ArmSoM-Sige5](./armsom-sige5) computadora de placa única;
- [ArmSoM-CM5](./armsom-cm5) RK3576 CM5 Módulo de Computación, [ArmSoM-CM5-IO](#cm5-io) CM5 placa IO complementaria;

Aprovechando un ecosistema sólido y una variedad de accesorios de expansión, ArmSoM ayuda a los usuarios a pasar fácilmente del concepto al prototipo y a la producción en masa, lo que la convierte en una plataforma creativa ideal para creadores, soñadores y aficionados.

:::

:::tip

Hay un problema con el Pin 21 en ArmSoM-CM5 v1.2 que no funciona correctamente, pero se solucionó en v1.3. Las placas actualmente a la venta y las que se lanzarán son todas v1.3 o superiores, por lo que puedes comprarlas y usarlas con confianza. También lanzaremos la versión CM5 v2.0 (versión LPDDR4X) más adelante para adaptarnos a diferentes precios de memoria.

:::

### Especificaciones clave {#key-specifications}

- **SoC:** Rockchip RK3576
- **CPU:** Integra Cortex-A72 @ 2.2GHz de cuatro núcleos, Cortex-A53 @ 1.8GHz de cuatro núcleos y un coprocesador NEON dedicado.
- **GPU:** GPU ARM Mali G52 MC3.
- **NPU:** Potencia informática de hasta 6 TOPS (INT8), compatible con cálculo de precisión mixta INT4/INT8/INT16.
- **VPU/Códec de vídeo:**
  - **Decodificación:** Admite H.264, H.265, VP9, AV1 y AVS2 hasta 8K@30fps o 4K@120fps, y decodificación JPEG de alta calidad hasta 4K@60fps.
  - **Codificación:** Admite H.264 y H.265, JPEG hasta 4K@60fps.
- **RAM:** 2/4/8/16GB 32bit LPDDR5 (V1.3) / LPDDR4X (V2.0), y RK3576 admite hasta 16GB.
- **Destello:** 32/64/128GB eMMC.
- **WIFI/BT**: IEEE integrado 802.11a/b/g/n/ac/ax WIFI6 y BT5.3 [sin43752](https://www.synaptics.com/products/wireless/syn43752-wi-fi-bluetooth-combo)
- **Tensión de entrada del módulo**: Se recomiendan 4.0V; no superar 5.5V. Corriente de entrada de pico: 3A.
- **Temperatura de funcionamiento:** 0℃ ~ 80℃
- **Peso:** 12g
- **Dimensiones:**
    - CM5: 55 x 40 mm x 4.9mm
    - CM5-IO: 100 x 80 x 29 mm (3.94 x 3.15 x 1.14 pulgadas)

### Alimentación del módulo {#module-power-supply}

| Parámetro | Recomendación |
| --- | --- |
| Tensión de alimentación recomendada | 4.0V DC |
| Límite superior de entrada | 5.5V; límite que no debe superarse, no tensión de funcionamiento recomendada |
| Corriente de entrada de pico | 3A en la entrada del módulo, sin la placa portadora ni los periféricos |

**¿Se puede alimentar el módulo directamente con 5V?**

Diseñe la alimentación para 4.0V regulados en lugar de adoptar 5V por defecto. La entrada del PMIC no debe superar 5.5V. El error del convertidor DC-DC, el sobreimpulso de arranque o los transitorios de carga pueden superar ese límite y dañar el PMIC. Deje margen de tensión; no se base únicamente en el valor nominal de la fuente.

La fuente debe suministrar los 3A de pico del módulo, con margen adicional para la placa portadora, los periféricos y los transitorios. Compruebe tensión, rizado y sobreimpulsos de arranque y de cambios de carga en la entrada del módulo. Estos valores solo se aplican al módulo. Respete las especificaciones independientes de los conectores DC, USB y periféricos. No conecte una entrada de la portadora, como 12V, directamente a los pines de alimentación del módulo.

Las corrientes de la prueba de esfuerzo de CPU corresponden a esas condiciones de medición; no son los picos de todas las cargas. La fuente del módulo debe seguir admitiendo una corriente de pico de 3A.


<span id="doc-section-2" className="armsom-section-anchor" />

## Empezando {#getting-started}

<a href="#cm5-io-getting-started" class="card-link">
    <div class="card">
        <div class="icon">
            <i>✈️</i>
        </div>
        <div class="content">
            <h2>CM5 Manual de usuario</h2>
            <p>Cómo empezar a utilizar tu Módulo CM5</p>
        </div>
    </div>
</a>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## CM5 Hardware {#hardware}

### Interfaz de hardware {#hardware-interface}

![ArmSoM-CM5-front & back](/img/cm/armsom-cm5-front&back1.jpg)

<div className="armsom-image-caption">ArmSoM-CM5-frente &amp; atrás</div>

![ArmSoM-CM5-rpi-cm4-io](/img/cm/cm5-rpi-cm4-io.png)

<div className="armsom-image-caption">ArmSoM-CM5-rpi-cm4-io</div>


:::tip
- Diseñado como conector placa a placa.
- Debido a las limitaciones de PIN del chip RK3576, solo admite 1 HDMI y 1 DSI, mientras que Raspberry Pi CM4 admite hasta 2 HDMI y 2 DSI.
- ArmSoM-CM5 tiene un PCIe y un USB3 adicionales en comparación con el Raspberry Pi CM4.

Puedes utilizar la placa base Raspberry Pi CM4.

:::

### ArmSoM CM5 frente a Raspberry Pi CM4 {#armsom-cm5-vs-raspberry-pi-cm4}

A continuación se muestra una tabla comparativa entre ArmSoM CM5 y Raspberry Pi CM4:

| Especificación           | ArmSoM CM5                        | Frambuesa Pi CM4               |
|-------------------------|----------------------------------|--------------------------------|
| **Procesador**           | **RK3576 SoC**                    | Broadcom BCM2711               |
| **Arquitectura de CPU**    | **ARM Cortex-A72 de cuatro núcleos y Cortex-A53 de cuatro núcleos** | ARM Cortex-A72 de cuatro núcleos      |
| **GPU**                 | **GPU ARM Mali G52 MC3**          | Vídeo Núcleo VI                   |
| **Memoria**              | **Hasta 16GB LPDDR5 (V1.3) / LPDDR4X (V2.0)**             | 1GB, 2GB, 4GB, 8GB LPDDR4      |
| **Almacenamiento**             | eMMC almacenamiento (capacidades opcionales) | Sin almacenamiento incorporado, admite tarjetas microSD |
| **Salida de pantalla**      | 1x HDMI 2.1, 1x DP               | 2x HDMI 2.0                    |
| **Resolución de vídeo**    | **Soportes 4K@120fps**            | Soportes 4K@30fps              |
| **Interfaz de red**   | Gigabit PHY integrado con señales MDI expuestas | 1x puerto Gigabit Ethernet       |
| **USB Puertos**           | USB/DP + USB/PCIe/SATA multiplexación; ver notas de la interfaz   | 1x USB 2.0                  |
| **GPIO**                | GPIO expuesto a través de conectores; CM5-IO proporciona el encabezado de pin 40 | 40-PIN GPIO                    |
| **Ampliabilidad**       | PCIe0/SATA0 + PCIe1/SATA1/USB3     | 1x PCIe 2.0                    |
| **Interfaz de cámara**    | 1x 4-carril MIPI CSI, 1x 2-carril MIPI CSI | 1x 4-carril MIPI CSI, 1x 2-carril MIPI CSI |
| **Interfaz de visualización**   | 1x 4-carril MIPI DSI                | 2x 4-carril MIPI DSI             |
| **Entrada de energía**         | Se recomiendan 4.0V; no superar 5.5V | 5V                             |
| **Dimensiones**          | 55mm x 40mm                       | 55mm x 40mm                    |
| **Soporte del sistema operativo** | Debian, Android, Ubuntu, etc. | Sistema operativo Raspberry Pi, Ubuntu, otros|
| **Casos de uso primario**   | Desarrollo de IA, sistemas integrados, control industrial, proyectos de bricolaje, educación, IoT | Proyectos de bricolaje, educación, IoT, etc. |

### CM5 Diagrama de bloques {#cm5-block-diagram}

![ArmSoM-CM5-product](/img/cm/cm5-product.png)

<div className="armsom-image-caption">ArmSoM-CM5-producto</div>


### Especificaciones de hardware {#hardware-spec}

<table>
    <thead>
        <tr>
            <th>categoría</th>
            <th>Función</th>
      </tr>
    </thead>
    <tbody align="left">
    <tr>
            <th>SoC</th>
            <th><li>Rockchip RK3576</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3576 Proceso de cuatro núcleos Cortex-A72@2.2GHz y cuatro núcleos Cortex-A53@1.8GHz, 8nm</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>GPU ARM Mali G52 MC3</li><li>Totalmente compatible con OpenGL ES 1.1, 2.0 y 3.2, OpenCL hasta 2.0 y Vulkan 1.1. El motor de hardware 2D dedicado con MMU maximiza el rendimiento de la pantalla y proporciona un funcionamiento muy fluido.</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS@INT8</li><li>Admite precisión mixta INT4, INT8, INT16, FP16, BF16 y TF32</li><li>Admite marcos de aprendizaje profundo: TensorFlow, Caffe, TFLite, PyTorch, ONNX, Android NN, etc.</li></th>
        </tr>
         <tr>
            <th>VPU/códec</th>
            <th><li>Decodificación de hardware: admite H.264, H.265, VP9, AV1 y AVS2 hasta 8K@30fps o 4K@120fps, y decodificación JPEG de alta calidad hasta 4K@60fps.</li><li>Codificación de hardware: admite H.264 y H.265, JPEG hasta 4K@60fps.</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>Proveedor de servicios de Internet, 16MP</li></th>
        </tr>
        <tr >
            <th>RAM</th>
            <th><li>2GB/4GB/8GB/16GB (hasta 16GB) 32 bits LPDDR5 (V1.3) / LPDDR4X (V2.0)</li></th>
        </tr>
        <tr >
            <th>destello</th>
            <th><li>32/64/128GB eMMC</li><li>Expansión microSD a través de una ranura para tarjeta en la placa portadora</li><li>PCIe 2.1 ×1 NVMe SSD a través del conector M.2 M-Key en CM5-IO</li></th>
        </tr>
        <tr>
            <th>Pantalla</th>
            <th><li>1x HDMI FUERA 2.1, admite 4K@120fps</li><li>1x MIPI Resolución DSI hasta 2560×1600@60Hz</li><li>1x DP 1.4 resolución hasta 4K@120fps</li></th>
        </tr>
        <tr>
            <th>cámara</th>
            <th><li>1x 4Carriles MIPI CSI, hasta 2.5Gbps por carril</li><li>1x 2Carriles MIPI CSI, hasta 2.5Gbps por carril</li></th>
        </tr>
        <tr>
            <th>Red</th>
            <th>
              <li>PHY Gigabit Ethernet integrado (familia RTL8211F), con señales diferenciales MDI expuestas a través del conector placa a placa; el conector RJ45 está en el soporte</li>
               <li>IEEE integrado 802.11a/b/g/n/ac/ax WIFI6 y BT5.3 <a href="https://www.synaptics.com/products/wireless/syn43752-wi-fi-bluetooth-combo">sin43752</a></li>
            </th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>2 interfaces PCIe 2.1 ×1 multiplexadas (hasta 5GT/s); consulte las notas de la interfaz a continuación</li></th>
        </tr>
         <tr>
            <th>USB</th>
            <th><li>1 USB 3.2 Grupo de interfaz Gen1/DP (modo alternativo tipo C)</li><li>1 adicional USB 3.2 Interfaz Gen1 multiplexada con PCIe1/SATA1; ambos grupos tienen señales complementarias USB 2.0, sujetas a restricciones de multiplexación</li></th>
        </tr>
        <tr>
            <th>Audio</th>
            <th><li>SPDIF_Tx x1</li><li>Audio analógico izquierdo/derecho proporcionado por el códec ES8388 en CM5-IO</li><li>I2S x1</li></th>
        </tr>
         <tr>
            <th rowspan="3">Otros</th>
            <th ><li>UART DEPURACIÓN x1</li><li>VENTILADOR x1</li><li>RTCx1</li></th>
        </tr>
    </tbody>
</table>

### Interfaces de módulos y multiplexación {#module-interfaces}

Basado en los esquemas CM5 V1.3 y CM5-IO V1.1 y la hoja de datos RK3576 V1.0 (páginas 16–20). Los límites de chips no implican la disponibilidad simultánea de todas las interfaces; El funcionamiento real depende del cableado del operador y de la configuración del software.

| Grupo de interfaz | Funciones disponibles | Restricciones |
| --- | --- | --- |
| USBDP | USB 3.2 Gen1 (5Gbps) / DP 1.4, con modo alternativo tipo C | DP hasta 4K@120Hz; USB y DP comparten carriles de alta velocidad y requieren una configuración de carril coincidente |
| Combinado PHY0 | PCIe 2.1 ×1 / SATA 3.1 | Seleccione uno; PCIe hasta 5GT/s, SATA hasta 6GT/s |
| Combinado PHY1 | PCIe 2.1 ×1 / SATA 3.1 / USB 3.2 Gen1 | Seleccione uno; Al seleccionar PCIe1 o SATA1 se desactivan tanto USB3 OTG1 como su compañero USB2 OTG1. |
| HDMI | HDMI 2.1, hasta 4K@120Hz | CM5-IO proporciona un socket HDMI; La multiplexación a nivel de chip HDMI/eDP por sí sola no establece soporte de operador para eDP |
| MIPI DSI | 1×4-carril D-PHY, hasta 2560×1600@60Hz | Requiere sincronización de panel, controladores y cableado compatibles |
| MIPI CSI | 1×4-carril + 1×2-carril | Como enrutado en CM5-IO |

CM5-IO usa PCIe0 para M.2 y el modo USB de la otra interfaz combinada para su concentrador USB. Los conectores microSD, M.2, 40-pin, ventilador y auriculares están en el soporte; el módulo expone las señales correspondientes. USB 3.2 Gen1 también se llama comúnmente USB 3.0 (5Gbps).

### RK3576 Diagrama de bloques {#rk3576-block-diagram}
<details>
    <summary>
        RK3576 Diagrama de bloques
    </summary>
    <img
  src="/img/sige/rk3576.png"
  alt="rk3576 block diagram"
  className="session-details-live-video"/>
</details>

### Definiciones de pines de hardware {#hardware-pin-definitions}

![ArmSoM-cm5-pinlist](/img/cm/cm5-pinlist.png)

<div className="armsom-image-caption">ArmSoM-cm5-lista de pines</div>


### Características eléctricas {#electrical-characteristics}
Aquí hay una tabla que muestra el consumo actual de ArmSoM-CM5 y ArmSoM-CM5-IO en diferentes estados:

| No. | Producto | SoC | voltaje de entrada CC | Corriente en espera (interfaz OS) | Corriente apagada | Corriente máxima (prueba de estrés de la CPU) |
| --- | --- | --- | --- | --- | --- | --- |
| 3 | CM5 | RK3576 | 4.0 V | 350 mA | 0.1 mA | 1040 mA |
| 4 | CM5-IO | RK3576 | 12.0 V | 480 mA | 27 mA | 735 mA |

El voltaje de entrada del módulo CM5 recomendado es 4.0V y no debe exceder 5.5V. La tabla conserva las medidas originales de consumo de energía. La entrada CM5-IO 12.0V se refiere a la entrada de la placa portadora, no al suministro del módulo; Siga los requisitos de alimentación de CM5-IO que se indican a continuación.


## CM5-IO Introducción del producto {#cm5-io}

El CM5-IO es la placa IO para el ArmSoM CM5, con unas dimensiones de 100x80x29 mm. Es una computadora de IA en miniatura diseñada específicamente para creadores, estudiantes y desarrolladores, que permite la aplicación rápida de la tecnología de IA a varios dispositivos inteligentes.

<span id="cm5-io-doc-section-1" className="armsom-section-anchor" />

## CM5-Información de hardware de E/S {#cm5-io-hardware-information}

### Especificaciones de hardware {#cm5-io-hardware-specifications}

La placa CM5-IO es una placa de expansión diseñada específicamente para el módulo informático CM5, cuyo objetivo es ayudar en el desarrollo de sistemas y placas integradas.

- 1x HDMI salida, 1x salida Typec(DP)
- 4x USB 3.0 Tipo A, ampliado por un concentrador RTS5411S que comparte un USB 3.0 enlace ascendente
- Gigabit Ethernet RJ45 con tomas PoE expuestas en J5; La alimentación PoE requiere un módulo de alimentación PoE compatible
- Actualización de firmware y modo de dispositivo mediante USB Type-C
- GPIO: 40-encabezado PIN
- Conector de alimentación: Conector DC Barrel para entrada de energía 12V, diámetro exterior 5.5mm, diámetro interior 2.0mm, centro positivo, exterior negativo
- Expansión: M.2 (tecla M, admite PCIe), microSD
- MIPI DSI: 1x 4-lane MIPI DSI, capacidad de chip hasta 2560×1600@60Hz, sujeto al soporte del panel y del software
- MIPI CSI0: 1x 4-carril MIPI CSI, cada carril hasta 2.5Gbps
- MIPI CSI1: 1x 2-carril MIPI CSI, cada carril hasta 2.5Gbps
- Otros: HPOUT, VENTILADOR, VRTC
- Rango de voltaje: 5V-23V
- Dimensiones: 100 x 80 x 29 mm (3.94 x 3.15 x 1.14 pulgadas)
- Peso: 65.2g

### Interfaces de hardware {#cm5-io-hardware-interfaces}

![ArmSoM-cm5-io](/img/cm/cm5-io-layout.png)

<div className="armsom-image-caption">ArmSoM-cm5-io</div>


:::tip

La placa cm5-io utiliza una fuente de alimentación de 12V CC.

:::

### Definición de PIN {#cm5-io-pin-definition}

<details>
    <summary>
        40-encabezado PIN
    </summary>
<div className='gpio_style'>

| GPIO número |  Función |   Alfiler    |  Alfiler     |  Función  | GPIO número |
 :-----------: | :-------------: | :--------: | :--------: | :--------: | :------------: | 
| |   +3.3V   | <div className='red'>1</div>  |  <div className='red'>2</div>   |   +5.0V  |      |  
|140| CAN1_RX_M2 / I2C3_SDA_M0 / UART2_RX_M1 / GPIO4_B4_d   | <div className='green'>3</div>  |  <div className='red'>4</div>   |   +5.0V    |      |
|141| CAN1_TX_M2 / I2C3_SCL_M0 / UART2_TX_M1 / GPIO4_B5_d   |  <div className='green'>5</div>  | <div className='black'>6</div>  |GND | -           |
|20| PWM0_CH0_M0 / GPIO0_C4_d  |  <div className='green'>7</div>  | <div className='green'>8</div>  |  <div className='orange-txt'>UART0_TX_M0</div> / GPIO0_D4_u |28|
|  - |   GND    |  <div className='black'>9</div>  | <div className='green'>10</div> |  <div className='orange-txt'>UART0_RX_M0</div> / GPIO0_D5_u |     29      |
| - |  -   | <div className='green'>11</div>  | <div className='green'>12</div> | -    |     -     |
|-|- | <div className='green'>13</div>  | <div className='black'>14</div> |    GND     |             |
| - | - | <div className='green'>15</div>  | <div className='green'>16</div> | GPIO2_D1_d /  UART4_RX_M0 / I2C6_SDA_M2 / PWM2_CH1_M2  | 89 |
|  |  +3.3V | <div className='red'>17</div> | <div className='green'>18</div> |   GPIO2_D0_d / UART4_TX_M0 / I2C6_SCL_M2 / PWM2_CH0_M2  |88|
| 97 |  I2C7_SDA_M1 / SPI3_MOSI_M0 / UART3_RX_M0 / GPIO3_A1_d | <div className='green'>19</div>  | <div className='black'>20</div> |    GND     |  - |
| 98 |  CAN1_TX_M3 / SPI3_MISO_M0 / SPDIF_RX1_M1 / UART3_CTSN_M0 / GPIO3_A2_d  | <div className='green'>21</div>  | <div className='green'>22</div> | SARADC_VIN4 |  - |
| 96 |  I2C7_SCL_M1 / SPI3_CLK_M0 / UART3_TX_M0 / GPIO3_A0_d  | <div className='green'>23</div>  | <div className='green'>24</div> | GPIO3_A3_d / CAN1_RX_M3 / SPI3_CSN0_M0  / UART3_RTSN_M0 / SPDIF_TX1_M1 | 99|
|- |  GND | <div className='black'>25</div>  | <div className='green'>26</div> | - | - |
|  111 |  I2C4_SDA_M3 / UART2_RX_M2 / GPIO3_B7_d |  <div className='green'>27</div>  | <div className='green'>28</div> | GPIO2_D6_d / PWM2_CH6_M2 / SAI3_MCLK_M2  | 94 |
|112| I2C4_SCL_M3 / UART2_TX_M2 / GPIO3_C0_d  | <div className='green'>29</div>  | <div className='black'>30</div> |    GND     |      -     |
|126|   SPI3_MOSI_M1 / PWM2_CH6_M3 / GPIO3_D6_d| <div className='green'>31</div>  | <div className='green'>32</div> | -  | -  |
| -  | - | <div className='green'>33</div>  | <div className='black'>34</div> |    GND     |  -    |
| -  | -   | <div className='green'>35</div>  | <div className='green'>36</div> |  - |   - |
| - | - | <div className='green'>37</div> | <div className='green'>38</div> |  -    |   -   |
| -|  GND | <div className='black'>39</div>  | <div className='green'>40</div> | -   |     -     |

</div>
</details>

:::note
 Compartido 40-pin y señal de ventilador
Pin 28 acciones `PWM2_CH6_M2 / SAI3_MCLK_M2` con control de ventilador; éstas no se pueden configurar como dos funciones independientes simultáneamente. un `-` en la tabla indica una función no expuesta en este operador y no debe tratarse como GPIO disponible. El pin 22 es una entrada ADC, no un GPIO digital de uso general.

:::


<details>
    <summary>
        FAN
    </summary>
Conector 0.8mm(CN32)

|Alfiler |tarea |   Descripción |
 :--------: | :---------: | :--------: | 
|1    | VCC_5V0 | 5V Potencia de salida |
|2    | GND | GND |
|3    | Retorno del ventilador conmutado | Conectado al colector Q45 y controlado por Q45/Q46; no es una salida de nivel lógico directo PWM |
</details>

<details>
    <summary>
        HPOUT
    </summary>
0.8mm conector(CN3)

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

0.8mm conector(J27)

|Alfiler        | tarea  | Descripción|
 :--------: | :---------: | :--------: | 
|1          | +         | Polo positivo      |
|2          | -         | polo negativo    |
</details>

<details>
    <summary>
        Entrada PoE (J5)
    </summary>

| Alfiler  | tarea | Descripción |
| :--: | :--------: | :---------: |
|  1   |    VC1     |     TX1     |
|  2   |    VC2     |     RX1     |
|  3   |    VC3     |     TX2     |
|  4   |    VC4     |     RX2     |

</details>


<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Recursos {#resources}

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
            <h2>CM5 núcleo</h2>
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
            <h2>CM5 arranque</h2>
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
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 para CM5:** <br/>Debian 12 (Ratón de biblioteca) imágenes del sistema. Abra la carpeta del producto correspondiente en la unidad compartida; Las versiones disponibles y las variantes de escritorio se enumeran allí. | [Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **Android14 para CM5:** <br/>Haga que su dispositivo sea más personal, protegido y accesible con la actualización más reciente del sistema operativo. Calidad fotográfica mejorada, nuevos temas y fondos de pantalla generados por IA. Actualizaciones de privacidad para su salud, seguridad y datos. Y funciones de accesibilidad ampliadas. |[Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS para CM5:** <br/>Ubuntu 22.04 Imágenes del sistema LTS (Jammy Jellyfish). Seleccione la imagen correspondiente en la carpeta del producto en la unidad compartida. | [Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Sistema de terceros   {#third-party-system}

| logotipo  | Descripción  | Descargar|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian para CM5:** <br/>  Armbian es un marco de compilación informática que permite a los usuarios crear imágenes listas para usar con núcleos funcionales en configuraciones de espacio de usuario variables para varias computadoras de placa única. Proporciona varias imágenes prediseñadas para algunas placas compatibles. Suelen tener sabores Debian o Ubuntu. |**CM5-IO**:[imagen armbiana](https://armbian.com/boards/armsom-cm5-io)   <br/>  **CM5-RPI-CM4-IO**:[imagen armbiana](https://armbian.com/boards/armsom-cm5-rpi-cm4-io)   |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **ubuntu-rockchip para CM5:** <br/> Este proyecto tiene como objetivo proporcionar una experiencia Ubuntu predeterminada para dispositivos Rockchip RK3588. Comience hoy con una imagen de servidor o escritorio Ubuntu para un entorno familiar. | [imagen de ubuntu-rockchip](https://github.com/Joshua-Riek/ubuntu-rockchip/releases)      |
| ![Maskrom Studio](/img/maskrom-studio-logo.png) | **Windows on Arm para CM5-IO (UEFI de la comunidad)** <br/> Windows 11 23H2 arranca desde la eMMC con [edk2-rk3576](https://github.com/gahingwoo/edk2-rk3576) 0.6.2 o posterior. [woa-rk3576](https://github.com/gahingwoo/woa-rk3576) a partir de 0.6.3 (WinPE) y Maskrom Studio a partir de 0.2.6 admiten 32, 64 y 128 GB. La instalación se ha probado en un CM5-IO con el módulo de 32 GB. Las configuraciones de 64 y 128 GB solo se han comprobado en CI. Proyecto de terceros sin soporte de ArmSoM. [Instalación y funciones compatibles](../Getting%20Started/16.windows-on-arm-cm5-io.md) | **CM5-IO** <br/> [Firmware UEFI](https://github.com/gahingwoo/edk2-rk3576/releases/latest) <br/> [Controladores de Windows](https://github.com/gahingwoo/woa-rk3576/releases/latest) <br/> [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases/latest) |

### Recursos de hardware  {#hardware-resources}

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>CM5 Recursos de hardware</span>
</a>
<br/>

[ArmSoM-CM5 tabla de pines](https://docs.google.com/spreadsheets/d/1TFBTV2u73eYIFKA2MqlkeFjA-SvN_Uhu/edit?usp=drive_link&ouid=116290908759287485424&rtpof=true&sd=true) - mesa de alfileres

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📦</i>
            </div>
            <div class="content">
                <h2>CM5</h2>
                <p>SCH,2D</p>
            </div>
        </div>
    </a>
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📗</i>
            </div>
            <div class="content">
                <h2>CM5-IO</h2>
                <p>SCH,PCB,2D,SMD</p>
            </div>
        </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Hoja de datos</h2>
            <p>ic, hoja de datos del conector</p>
        </div>
    </div>
</a>
</div>

<span id="cm5-io-doc-section-2" className="armsom-section-anchor" />

### CM5-Recursos IO {#cm5-io-resources}

#### Código fuente del SDK {#cm5-io-sdk-source-code}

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

<a href="https://github.com/ArmSoM/rk3576-andriod-sdk" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>SDK de Android14</h2>
            <p>Mejorado Rockchip Android</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/rockchip-kernel" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📗</i>
        </div>
        <div class="content">
            <h2>CM5 núcleo</h2>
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
            <h2>CM5 arranque</h2>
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

#### Imágenes oficiales {#cm5-io-official-images}

ArmSoM proporciona las siguientes imágenes oficiales del sistema. Seleccione la carpeta del producto y la versión de la imagen correspondientes en la unidad compartida. [Cómo flashear una imagen](/getting-start/flash-img)📤

##### Descargar {#cm5-io-download}

Los siguientes sistemas han sido probados y verificados por ArmSoM oficial:

Dirección del disco de red: 
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Enlace de Google Drive</span>
</a>

| Logotipo | Descripción | Descargar |
|:----:|:-----------:|:--------:|
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 para CM5-IO:** <br/>Debian 12 (Ratón de biblioteca) imágenes del sistema. Abra la carpeta del producto correspondiente en la unidad compartida; Las versiones disponibles y las variantes de escritorio se enumeran allí. | [Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS para CM5-IO:** <br/>Ubuntu 22.04 Imágenes del sistema LTS (Jammy Jellyfish). Seleccione la imagen correspondiente en la carpeta del producto en la unidad compartida. | [Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Android](/img/sige/android.png) | **Android 14 para CM5:** <br/> La última actualización del sistema operativo hace que su dispositivo sea más personalizado, seguro y accesible. Ofrece calidad fotográfica mejorada, nuevos temas y fondos de pantalla generados por IA. Las actualizaciones de privacidad protegen su salud, seguridad y datos al tiempo que amplían las funciones de accesibilidad. | [Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

#### Imágenes de terceros {#cm5-io-third-party-images}

| Logotipo | Descripción | Descargar |
|:----:|:-----------:|:--------:|
| ![armbian-logo](/img/armbian-logo.png) | **Armbian para CM5:** <br/> Armbian es un marco de compilación que permite a los usuarios crear imágenes listas para usar con un kernel funcional basado en varias configuraciones de espacio de usuario para computadoras de placa única. Proporciona una variedad de imágenes prediseñadas para algunos SBC compatibles, generalmente basadas en Debian o Ubuntu. | [Armbian Imagen](https://armbian.com/boards/armsom-cm5-io) |
| ![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4) | **Ubuntu-Rockchip para CM5:** <br/> Este proyecto tiene como objetivo proporcionar la experiencia Ubuntu predeterminada para dispositivos Rockchip RK3588. Comience de inmediato eligiendo el servidor Ubuntu o la imagen de escritorio adecuada y disfrute de un entorno familiar. | [Ubuntu-Rockchip Imagen](https://github.com/Joshua-Riek/ubuntu-rockchip/releases) |
| ![Maskrom Studio](/img/maskrom-studio-logo.png) | **Windows on Arm para CM5-IO (UEFI de la comunidad)** <br/> Windows 11 23H2 arranca desde la eMMC con [edk2-rk3576](https://github.com/gahingwoo/edk2-rk3576) 0.6.2 o posterior. [woa-rk3576](https://github.com/gahingwoo/woa-rk3576) a partir de 0.6.3 (WinPE) y Maskrom Studio a partir de 0.2.6 admiten 32, 64 y 128 GB. La instalación se ha probado en un CM5-IO con el módulo de 32 GB. Las configuraciones de 64 y 128 GB solo se han comprobado en CI. Proyecto de terceros sin soporte de ArmSoM. [Instalación y funciones compatibles](../Getting%20Started/16.windows-on-arm-cm5-io.md) | [Firmware UEFI](https://github.com/gahingwoo/edk2-rk3576/releases/latest) <br/> [Controladores de Windows](https://github.com/gahingwoo/woa-rk3576/releases/latest) <br/> [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases/latest) |

#### Recursos de hardware {#cm5-io-hardware-resources}

Obtenga esquemas, PCB, DXF y otra documentación de hardware para el kit de desarrollo cm5-io para comenzar rápidamente su desarrollo.


<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>CM5 Recursos de hardware</span>
</a>
<br/>

[ArmSoM-CM5 tabla de pines](https://docs.google.com/spreadsheets/d/1TFBTV2u73eYIFKA2MqlkeFjA-SvN_Uhu/edit?usp=drive_link&ouid=116290908759287485424&rtpof=true&sd=true) - mesa de alfileres

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📦</i>
            </div>
            <div class="content">
                <h2>CM5</h2>
                <p>SCH,2D</p>
            </div>
        </div>
    </a>
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📗</i>
            </div>
            <div class="content">
                <h2>CM5-IO</h2>
                <p>SCH,PCB,2D,SMD</p>
            </div>
        </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Hoja de datos</h2>
            <p>ic, hoja de datos del conector</p>
        </div>
    </div>
</a>
</div>


<span id="product-manual" className="armsom-section-anchor" />

## CM5 Manual de usuario {#cm5-manual}

<span id="cm5-io-doc-section-3" className="armsom-section-anchor" />

### Empezando {#cm5-io-getting-started}

:::tip

En el siguiente texto, "CM5 Kit" se refiere a CM5 + CM5-IO.

:::

#### Preparación de herramientas {#cm5-io-tools-preparation}

Prepare la fuente de alimentación y elija la memoria eMMC integrada o una microSD para el arranque. El resto del equipo depende del uso previsto.

| Uso | Qué preparar |
| --- | --- |
| Alimentar el kit | CM5 + CM5-IO V1.1 y una fuente de alimentación (12 V DC) con clavija cilíndrica de 5,5 mm de diámetro exterior, compatible con el pin central de 2,0 mm de la toma. |
| Grabar la memoria eMMC integrada | Conecte el puerto USB-C de CM5-IO al ordenador con un cable USB-C de datos. Mantenga la placa alimentada durante la grabación. |
| Arrancar desde microSD | Una tarjeta microSD (TF) de al menos 8 GB, de clase 10 o superior, y un lector de tarjetas. |
| Escritorio local | Monitor con HDMI, cable de vídeo compatible, teclado y ratón. |
| Acceso remoto por SSH | Configure el nombre del equipo, la cuenta de usuario, la red y SSH durante la instalación inicial. Para la conexión por cable, prepare un cable Ethernet. |
| Cámara | Para OV13850 de cuatro carriles, use [ArmSoM Camera Module 1](./armsom-camera-module1). Para IMX219 de dos carriles, use [Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) o [ArmSoM Camera Module 2](./armsom-camera-module2). |
| Pantalla MIPI | [Display 10 HD](./armsom-display-10-hd) |
| Accesorios opcionales | El cable de audio, la batería RTC y el ventilador utilizan conectores verticales independientes de 0,8 mm. Elija los accesorios que vaya a utilizar. |

ArmSoM ha probado estas tarjetas SanDisk: microSD de 32 GB para desarrollo, tarjetas de 32 GB para cámaras de salpicadero o vigilancia para uso continuo, 8 GB de clase 10 y microSDXC de 128 GB de clase 10 (48 MB/s).

#### Fuente de alimentación {#cm5-io-power-supply}

Conecte la fuente de 12 V CC al conector cilíndrico de CM5-IO, con el polo positivo en el centro.

<span id="doc-section-6" className="armsom-section-anchor" />

#### Accesorios {#accessories}

Los accesorios oficiales diseñados para ArmSoM-CM5-IO están destinados a ayudarle a lograr un rendimiento óptimo de su computadora.

<div class="cards cards--two-column">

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

#### Opciones de grabación {#cm5-io-choosing-a-flashing-method}

<FlashOptions model="cm5" />

## Pruebas de interfaces y rendimiento {#interface-performance-tests}

<span id="cm5-io-doc-section-4" className="armsom-section-anchor" />

### Uso de la interfaz {#cm5-io-interface-usage}

Si está utilizando el kit CM5 por primera vez, familiarícese con el [interfaces de hardware](#cm5-io-hardware-interfaces) de cada producto, lo que te ayudará a comprender mejor el siguiente contenido.

#### Puerto serie de depuración {#cm5-io-debugging-serial-port}

Conecte el adaptador USB a TTL al conector de 40 pines de la placa CM5-IO. Cruce TX y RX y conecte GND a GND.

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![Puerto UART de depuración de CM5-IO. Conecte el pin 6 (GND) a GND, el pin 8 (TX) a RX y el pin 10 (RX) a TX.](/img/cm/cm-io-debug-uart.svg)

<figcaption>Con el botón RESET a la izquierda, los pines de la columna derecha se numeran de dos en dos desde arriba, empezando por el pin 2.</figcaption>
</figure>

#### Puerto Ethernet {#cm5-io-ethernet-port}

1. Primero, inserte un extremo del cable Ethernet en el puerto Ethernet del CM5 Kit y conecte el otro extremo al enrutador, asegurándose de que la red esté funcionando correctamente.
2. Después de que se inicie el sistema, se asignará automáticamente una dirección IP a la tarjeta Ethernet a través de DHCP, sin necesidad de configuración adicional.
3. Para ver la dirección IP en el sistema Linux en el kit CM5, use el siguiente comando:

```
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host noprefixroute
       valid_lft forever preferred_lft forever
2: end0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether c6:9c:b0:7e:2b:1f brd ff:ff:ff:ff:ff:ff permaddr aa:a6:84:1b:0d:21
    inet 192.168.10.78/24 brd 192.168.10.255 scope global dynamic noprefixroute enP4p65s0
       valid_lft 86221sec preferred_lft 86221sec
    inet6 fe80::5bb0:d96f:926d:b334/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
3: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether cc:64:1a:33:b5:40 brd ff:ff:ff:ff:ff:ff
4: wlan1: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether ce:64:1a:33:b5:40 brd ff:ff:ff:ff:ff:ff
```

Después de que se inicia el kit CM5, hay tres formas de verificar la dirección IP:

- Conecte un monitor HDMI, inicie sesión en el sistema y use el terminal para ingresar al `ip a` comando para verificar la dirección IP.
- Conecte un [depurar puerto serie](#cm5-io-debugging-serial-port) y use la terminal para ingresar al `ip a` comando para verificar la dirección IP.
- Si no tiene un puerto serie de depuración o un monitor HDMI, también puede verificar la dirección IP del puerto Ethernet del kit CM5 a través de la interfaz de administración del enrutador. Sin embargo, a veces es posible que la dirección IP no sea visible en el enrutador. Si la dirección IP no es visible, solucione el problema de la siguiente manera:
    - Primero, verifique si el sistema Linux se ha iniciado normalmente. Si la luz verde del kit CM5 está fija, generalmente ha arrancado correctamente.
    - Compruebe si el cable Ethernet está bien conectado o pruebe con un cable diferente.
    - Intente utilizar un enrutador diferente, ya que se han encontrado problemas en los que los enrutadores no pueden asignar direcciones IP correctamente o la dirección IP asignada no aparece en el enrutador.
    - Si no hay otro enrutador disponible, deberá conectar un monitor HDMI o usar un puerto serie de depuración para verificar la dirección IP.

:::tip

Tenga en cuenta que la asignación automática de IP de DHCP en el kit CM5 no requiere ninguna configuración.

:::

4. Utilice el `ping` herramienta para comprobar la conectividad de la red.

El comando para probar la conectividad de la red se muestra a continuación. Puedes interrumpir el `ping` comando presionando `Ctrl+C`.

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

#### Wi-Fi {#cm5-io-wifi}

El kit CM5 incluye un módulo Wi-Fi integrado, por lo que no se requieren dispositivos de red externos. Utiliza el [antena estándar 4 de generación](https://www.armsom.org/product-page/sige7-metal-shell).

**Conéctese a Wi-Fi usando la imagen del servidor a través de la línea de comando**

1. Primero, inicie sesión en el sistema Linux. Puedes hacer esto de una de tres maneras:
   - Si el kit CM5 está conectado a un cable de red, puede iniciar sesión de forma remota a través de SSH.
   - Si el kit CM5 está conectado a un puerto serie de depuración, puede utilizar un terminal serie para iniciar sesión.
   - Si el kit CM5 está conectado a una pantalla HDMI, puede iniciar sesión utilizando el terminal que se muestra en la pantalla HDMI.

2. Utilice el `nmcli dev wifi` comando para buscar puntos de acceso WiFi cercanos.

   ```bash
   # 1. Enable WiFi
   armsom@armsom:~$ nmcli r wifi on
   # 2. Scan for WiFi
   armsom@armsom:~$ nmcli dev wifi
   # 3. Connect to a WiFi network
   armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_password"
   ```

   ![Wi-Fi nmcli scan](/img/general-tutorial/wifi-nmcli-scan.png)

3. Utilice el `nmcli` Comando para conectarse a la red WiFi escaneada:

   - Reemplazar `wifi_name` con el nombre del punto de acceso WiFi al que desea conectarse.
   - Reemplazar `wifi_password` con la contraseña de ese punto de acceso WiFi.

   ```bash
   armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_password"
   Device 'wlan0' successfully activated with "wlan0b6d10bba-e1d5-4b6d-a17f-7d5ab44bbb6f".
   ```

4. Utilice el `ip addr show wlan0` Comando para ver la dirección IP de la conexión WiFi.

   ```bash
   armsom@armsom:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86321sec preferred_lft 86321sec
       inet6 fe80::850d:3119:e0:afa3/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

5. Utilice el `ping` comando para probar la conectividad de la red a través de WiFi. Puede interrumpir el comando ping usando `Ctrl+C`.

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

**Conéctese a Wi-Fi usando la imagen del servidor a través de la interfaz gráfica**

1. Inicie sesión en el sistema Linux. Puedes hacer esto de una de tres maneras:
   - Si el kit CM5 está conectado a un cable de red, puede iniciar sesión de forma remota a través de SSH.
   - Si el kit CM5 está conectado a un puerto serie de depuración, puede usar un terminal serie para iniciar sesión (use MobaXterm, ya que Minicom no puede mostrar la interfaz gráfica).
   - Si el kit CM5 está conectado a una pantalla HDMI, puede iniciar sesión utilizando el terminal que se muestra en la pantalla HDMI.

2. En la línea de comando, ingrese el `nmtui` Comando para abrir la interfaz de conexión WiFi.

   ![Wi-Fi nmtui](/img/general-tutorial/wifi-nmcli.png)

   ```bash
   armsom@armsom:~$ nmtui
   ```

3. Seleccione "Activar una conexión" y presione Entrar.

   ![Wi-Fi nmtui connect](/img/general-tutorial/wifi-nmcli-connect.png)

4. Seleccione el punto de acceso Wi-Fi al que desea conectarse e ingrese la contraseña. Una vez conectado, aparecerá un asterisco (*) junto a la red Wi-Fi conectada.

   ![Wi-Fi nmtui success](/img/general-tutorial/wifi-nmcli-success.png)

5. Utilice el `ip addr show wlan0` comando para ver la dirección IP de la conexión WiFi.

   ```bash
   armsom@armsom:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86316sec preferred_lft 86316sec
       inet6 fe80::a422:3494:3147:92d/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

6. Utilice el `ping` Comando para probar la conectividad de la red WiFi. Puede interrumpir el comando ping usando `Ctrl+C`.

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

**Método de prueba para la imagen del escritorio.**

1. Haga clic en el icono de configuración de red en el escritorio (asegúrese de que el cable de red esté desconectado cuando pruebe Wi-Fi).
2. Después de conectarse exitosamente a Wi-Fi, puede abrir un navegador para verificar si puede acceder a Internet.

   ![Wi-Fi desktop set](/img/general-tutorial/wifi-desktop-set.png)

**Configuración de red**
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
            <h2>Punto de acceso Wi-Fi</h2>
        </div>
    </div>
</a>
</div>

#### Bluetooth {#cm5-io-bluetooth}

```bash
# 1. Activate Bluetooth
armsom@armsom:~$ sudo service bluetooth start
# 2. Enter bluetoothctl
armsom@armsom:~$ bluetoothctl
# 3. Enter the following commands to connect
[bluetooth]# power on
[bluetooth]# agent on
[bluetooth]# default-agent
[bluetooth]# scan on
[bluetooth]# pair yourDeviceMAC
```

#### HDMI {#cm5-io-hdmi}

El kit CM5 admite HDMI hasta 4Kp120.

1. Utilice un cable HDMI para conectar el kit CM5 a una pantalla HDMI.
2. Después de iniciar el sistema Linux, si la pantalla HDMI tiene una salida de imagen, indica que la interfaz HDMI está funcionando normalmente.

:::tip

Nota: Muchas computadoras portátiles tienen un puerto HDMI, pero generalmente solo admite salida, no entrada HDMI. Esto significa que no puede mostrar la salida HDMI de otros dispositivos en la pantalla del portátil. Si planea conectar el HDMI de la placa de desarrollo al puerto HDMI de una computadora portátil, primero confirme que su computadora portátil admite la entrada HDMI. Si HDMI no muestra nada, verifique si el sistema que está utilizando tiene una versión de escritorio, ya que la versión del servidor solo mostrará una terminal.

:::

##### HDMI a prueba de pantalla VGA {#cm5-io-hdmi-to-vga-display-test}

1. Necesitará los siguientes accesorios:
   - Adaptador HDMI a VGA
   - Un cable VGA y un monitor que admita entrada VGA

2. La prueba de visualización de HDMI a VGA se muestra a continuación:

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip

Cuando se utiliza HDMI para una pantalla VGA, no es necesario configurar nada en el kit CM5 o en el sistema Linux. Siempre que la interfaz HDMI en la placa de desarrollo se muestre correctamente, debería funcionar. Si tiene problemas, verifique el adaptador HDMI a VGA, el cable VGA y el monitor.

:::

#### USB {#cm5-io-usb}

##### USB Prueba de conexión de mouse o teclado {#cm5-io-usb-mouse-or-keyboard-connection-test}

1. Inserte un teclado USB en el puerto USB del kit CM5.
2. Conecte el kit CM5 a una pantalla HDMI.
3. Si el mouse o el teclado pueden operar el sistema normalmente, indica que el puerto USB está funcionando correctamente (el mouse solo se puede usar en una versión de escritorio del sistema).

##### USB Prueba de conexión del dispositivo de almacenamiento {#cm5-io-usb-storage-device-connection-test}

1. Inserte una unidad flash USB o un disco duro externo USB en el puerto USB del kit CM5.
2. Ejecute el siguiente comando. Si ve una salida para `sdX`, indica que la unidad USB se reconoce correctamente:

```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0  122880000 sda
```

3. Utilice el `mount` comando para montar la unidad USB en `/mnt/`, y luego podrá ver los archivos en la unidad USB:

```bash
armsom@armsom:~$ sudo mount /dev/sda1 /test/
```

4. Después del montaje, utilice el `df -h` comando para verificar la capacidad de la unidad USB y el punto de montaje:

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /test
```

##### USB Cámara {#cm5-io-usb-camera}

1. Prepare una cámara USB que admita el protocolo UVC, luego inserte la cámara USB en el puerto USB del kit CM5.

2. Usa `v4l2-ctl --list-devices` para localizar el nodo de captura de la cámara USB. En este ejemplo se usa `/dev/video40`.

```bash
armsom@armsom:~$ v4l2-ctl --list-devices
Logitech HD Webcam C93 (usb-xhci-hcd.5.auto-1):
        /dev/video40
        /dev/video41
        /dev/media4
```

3. En una sesión de escritorio, puedes abrir la cámara USB directamente con Cheese/guvcview. Consulta [ArmSoM Aplicaciones de cámara](../Advanced%20Manual/2.armsom-camera.md) para ver las instrucciones.

![sige-usb-cam](/img/general-tutorial/sige-usb-cam.webp)

<div className="armsom-image-caption">sige-usb-cam</div>

Comando para tomar una foto:

```bash
gst-launch-1.0 v4l2src device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw,format=NV12,width=1920,height=1080 ! jpegenc ! multifilesink location=/home/armsom/test.jpg;
```

Comando para grabar un vídeo:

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


#### M.2 Tecla M {#cm5-io-m2-key-m}

El Kit CM5 cuenta con un conector M.2 Key M:

- En la parte posterior del producto, hay un conector M.2 Key M. La placa incluye un orificio de montaje estándar M.2 2280 para implementar un SSD M.2 2280 NVMe.  
  **<font color='red'>Nota: Esta interfaz M.2 no admite SSD M.2 SATA.</font>**

```
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ sudo mount /dev/nvme0n1 temp
```

#### Audio {#cm5-io-audio}

Conecta los auriculares a HPOUT en la CM5-IO.

El sistema configura la tarjeta de sonido analógica al arrancar. Los siguientes comandos la seleccionan por su ID.

**Consultar las tarjetas de sonido**

```bash
aplay -l
arecord -l
```

Busca `rockchipes8388c` en la lista de dispositivos de reproducción. El número de tarjeta puede cambiar al reiniciar.

**Probar los canales izquierdo y derecho**

El primer comando prueba cada canal una vez. El segundo reproduce una muestra en el canal derecho. Puedes sustituir la ruta por la de tu archivo WAV.

```bash
speaker-test -D plughw:CARD=rockchipes8388c,DEV=0 -c 2 -t wav -l 1
aplay -D plughw:CARD=rockchipes8388c,DEV=0 /usr/share/sounds/alsa/Front_Right.wav
```

**Grabar audio**

:::tip Conexión del micrófono

La placa incluye dos puntos de prueba para el micrófono, `T34` y `T35`. Para grabar con el códec de audio integrado, debes soldar un micrófono diferencial externo a esos dos puntos. El conector de auriculares solo admite reproducción.

:::

Habla al micrófono durante cinco segundos.

```bash
arecord -D plughw:CARD=rockchipes8388c,DEV=0 -f S16_LE -r 48000 -c 2 -d 5 /tmp/mic.wav
```

**Reproducir la grabación**

```bash
aplay -D plughw:CARD=rockchipes8388c,DEV=0 /tmp/mic.wav
```

#### FAN {#cm5-io-fan}

El Kit CM5 viene con un ventilador 5V que utiliza un conector 0.8mm.

El ventilador tiene cinco estados predeterminados:

| Temperatura | Estado | PWM Velocidad |
| ----------- | ----- | --------- |
| Por debajo de 50°C   | 0     | 0         |
| 50°C-55°C    | 1     | 50        |
| 55°C-60°C    | 2     | 100       |
| 60°C-65°C    | 3     | 150       |
| 65°C-70°C    | 4     | 200       |
| Por encima de 70°C   | 5     | 250       |

```bash
// Check the current speed 
armsom@armsom:~$ cat /sys/class/hwmon/hwmon9/pwm1
```

#### 40 PIN {#cm5-io-40-pin}

El kit CM5 proporciona un cabezal 40-PIN GPIO, compatible con la mayoría de sensores del mercado.

#### RGB LED {#cm5-io-rgb-led}

El Kit CM5 tiene un LED verde.

- **LED verde de usuario:** De forma predeterminada, permanece encendido para indicar que el sistema está funcionando normalmente.

#### RTC {#cm5-io-rtc}

- El kit CM5 está equipado con un RTC IC **LK8563S**.
- Primero, inserte la batería del RTC en el conector de pines 2 para alimentar el IC del RTC.
- Nota: La batería RTC debe permanecer en el conector RTC y confirmar que se ha creado el dispositivo rtc LK8563S.

```bash
armsom@armsom:~$ sudo dmesg | grep rtc
[    3.476710] rtc-hym8563 2-0051: rtc information is valid
[    3.488534] rtc-hym8563 2-0051: registered as rtc0
[    3.490109] rtc-hym8563 2-0051: setting system clock to 2024-06-16T09:45:52 UTC (1718531152)
```

- Localice rtc0, luego use los siguientes comandos para configurar la hora del sistema y sincronizarlo con rtc0.

```bash
armsom@armsom:~$ sudo hwclock -r
2023-11-03 10:32:40.461910+00:00
armsom@armsom:~$ date
Fri Nov 03 2023 10:33:12 UTC
armsom@armsom:~$ sudo hwclock -w
armsom@armsom:~$ sudo hwclock -r
armsom@armsom:~$ sudo poweroff
```

- Retire la batería del RTC, espere 10 minutos o más, vuelva a insertar la batería del RTC y encienda Sige7. Compruebe si el RTC está sincronizado con el reloj del sistema.

```bash
armsom@armsom:~$ sudo hwclock -r
2023-11-03 10:35:40.461910+00:00
armsom@armsom:~$ date
Fri Nov 03 2023 10:36:01 UTC
```

#### MIPI-CSI {#cm5-io-mipi-csi}

| Puerto | Módulo de cámara | Resolución y frecuencia de fotogramas del sensor |
| --- | --- | --- |
| MIPI-CSI0 (J25) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#cm5-io-using-raspberry-pi-camera-module-2) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recorte)<br/>640×480 @ 30 fps |
| MIPI-CSI0 (J25) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#cm5-io-using-raspberry-pi-camera-module-2) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recorte)<br/>640×480 @ 30 fps |
| MIPI-CSI1 (J12) | [ArmSoM Camera Module 1 (OV13850)](#cm5-io-using-the-armsom-camera-module1) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| MIPI-CSI1 (J12) | [SC132GS (DC132, color)](#cm5-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |

:::caution Atención

**Desconecta la alimentación antes de conectar o retirar el cable plano.** J25 y J12 se pueden usar a la vez. Para J25, elija el overlay según la dirección I²C real del módulo. Use `raspberrypi-camera-v2` para `0x10` y `armsom-camera-m2` para `0x1a`.

:::

<span id="cm5-io-enable-camera-configuration" className="armsom-section-anchor" />

**Activar la cámara desde la línea de comandos (todos los sistemas)**

En el archivo de arranque, quita el `#` inicial de la línea del puerto y el módulo conectados. Comenta las demás líneas de cámara de ese puerto.

```bash
sudo nano /boot/uEnv/uEnvarmsom-cm5-io.txt
```

```ini
# MIPI-CSI0 (J25)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-raspberry-cam-v2-imx219-cs0-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-armsom-cam-m2-imx219-cs0-overlay.dtbo

# MIPI-CSI1 (J12)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-armsom-cam-m1-ov13850-cs1-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-armsom-dc132-sc132gs-cs1-overlay.dtbo
```

**Menú gráfico · solo ArmSoM OS**

Ejecute `sudo armsom-overlay` en una terminal. Use ↑/↓ y la barra espaciadora para desmarcar el módulo anterior y seleccionar el nuevo en el mismo puerto. Pulse Esc, seleccione **OK** en **Review** y pulse Enter. Consulte la [guía de overlays](/advanced-manual/overlay#menu-config).

- J25 · Raspberry Pi Camera Module 2 (`0x10`) → `raspberrypi-camera-v2 (imx219-cs0)`
- J25 · ArmSoM Camera Module 2 (`0x1a`) → `armsom-camera-m2 (imx219-cs0)`
- J12 · ArmSoM Camera Module 1 → `armsom-camera-m1 (ov13850-cs1)`
- J12 · SC132GS → `ArmSoM DC132 (SC132GS, J12 CSI1)`

Después de guardar los cambios con cualquiera de los dos métodos, ejecute `sudo reboot`. Si falta el overlay, actualice el kernel y los archivos del árbol de dispositivos de la placa.

<span id="cm5-io-basic-commands" className="armsom-section-anchor" />

<span id="camera-list" className="armsom-section-anchor" />

**Identificar las cámaras y los nodos de vídeo**

```bash
armsom-camera list
```

Localice el nodo `/dev/videoN` por modelo y conector y úselo en los comandos siguientes. Si hay dos cámaras del mismo modelo, sustituya el modelo por el ID o el nodo de vídeo de `list`.

<span id="cm5-io-install-gst-launch-10" className="armsom-section-anchor" />

<details>
<summary>Instalar las herramientas de captura si es necesario</summary>

Si el sistema no encuentra `gst-launch-1.0`, ejecute los siguientes comandos.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

Puede capturar fotos y vídeos en las ediciones de escritorio y Server. La vista previa requiere un escritorio. Pulse `Ctrl+C` para salir. Detenga todas las capturas antes de cambiar de modo.

##### MIPI-CSI0 · J25 {#cm5-io-csi-imx219}

###### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#cm5-io-using-raspberry-pi-camera-module-2}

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
    mpph264enc level=51 ! h264parse ! mp4mux ! filesink location=imx219.mp4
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
    mpph264enc ! h264parse ! mp4mux ! filesink location=imx219-1080p.mp4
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

<figure className="armsom-doc-figure">

![CM5 IMX219 sample photo of a desk and a rubber duck](/img/cm/cm5-imx219-sample.webp)

<figcaption>armsom-camera-module-2</figcaption>
</figure>

##### MIPI-CSI1 · J12 {#cm5-io-csi-ov13850-sc132gs}

###### ArmSoM Camera Module 1 (OV13850) {#cm5-io-using-the-armsom-camera-module1}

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
    mpph264enc level=52 ! h264parse ! mp4mux ! filesink location=ov13850-full.mp4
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

###### SC132GS (DC132) {#cm5-io-sc132gs}

**Modo predeterminado al arrancar · 1080×1280 @ 60 fps**

**Capturar una imagen JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=120 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs.jpg
```

**Grabar unos 10 segundos de vídeo H.264 (MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=600 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    identity drop-allocation=true ! queue max-size-buffers=24 max-size-bytes=0 max-size-time=0 ! \
    mpph264enc level=51 ! h264parse ! mp4mux ! filesink location=sc132gs.mp4
```

**Vista previa en el escritorio (tamaño de la ventana: 810×960)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videoscale ! video/x-raw,width=810,height=960 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>Cambiar a 1080×1280 @ 120 fps</summary>

Las cinco velocidades usan el mismo archivo IQ de ISP39. Para 120 fps, el kernel y el overlay deben admitir 300 y 600 MHz.

```bash
sudo armsom-camera set --camera sc132gs --fps 120
armsom-camera status --camera sc132gs
```

**Capturar una imagen JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=240 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs-120.jpg
```

**Grabar unos 10 segundos de vídeo H.264 (MP4)**

```bash
taskset -c 4-7 gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=dmabuf num-buffers=1200 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    queue max-size-buffers=24 max-size-bytes=0 max-size-time=0 ! \
    mpph264enc level=51 ! h264parse ! mp4mux ! filesink location=sc132gs-120.mp4
```

**Vista previa en el escritorio (tamaño de la ventana: 810×960)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videoscale ! video/x-raw,width=810,height=960 ! \
    videoconvert ! ximagesink sync=false
```

Sustituya `120` por la frecuencia deseada y ajuste `framerate` en GStreamer.

**Restaurar el modo predeterminado**

A 120 fps, los núcleos de alto rendimiento activan automáticamente el modo de máximo rendimiento. Tras la captura, cambie la frecuencia de fotogramas o ejecute `reset` para restaurar la política anterior.

```bash
sudo armsom-camera reset --camera sc132gs
```

</details>

<figure className="armsom-doc-figure">

![Vista previa de la cámara SC132GS en el escritorio de SiGE5](/img/general-tutorial/armsom-sc132gs.webp)

<figcaption>armsom-sc132gs</figcaption>
</figure>

:::tip

En el escritorio de Debian 12 también puede seleccionar la cámara y el modo en Cheese y guvcview. Consulte [Aplicaciones de cámara de ArmSoM](/advanced-manual/armsom-camera).

:::

#### MIPI DSI {#cm5-io-mipi-dsi}

El kit CM5 admite resoluciones de hasta 2560×1600@60Hz.

1. Conecte el cable plano como se muestra en la siguiente imagen:

![cm5-io-display-10-hd](/img/cm/cm5-io-display-10-hd.png)

<div className="armsom-image-caption">cm5-io-display-10-hd</div>


2. Configuración de una pantalla LCD de 10.1 pulgadas MIPI:

- La imagen Linux no habilita la configuración de la pantalla LCD MIPI de forma predeterminada. Para utilizar la pantalla LCD MIPI, debe habilitarla manualmente.

- uso `nano` para abrir el `/boot/armbianEnv.txt` archivo:

```bash
sudo nano /boot/armbianEnv.txt
```

- Busque o agregue la palabra clave "overlays=" en el archivo.

```bash
// Choose one based on the product you have
overlays=armsom-cm5-io-display-10hd // cm5-kit
overlays=armsom-cm5-rpi-cm4-io-display // cm5-rpi-cm4-io
```

Teclas de acceso directo: Ctrl + S para guardar Ctrl + X para salir

```bash
// Remount the file system
armsom@armsom:~$ sudo mount -o remount
// or
armsom@armsom:~$ sync
```

Si también necesita utilizar la funcionalidad táctil, deberá cargar el controlador correspondiente:

```bash
armsom@armsom:~$ sudo insmod /usr/lib/modules/6.1.75-vendor-rk35xx/kernel/drivers/input/touchscreen/gt9xx/goodix_gt9xx.ko
```

Reinicie el dispositivo para aplicar la configuración de Superposiciones y habilitar la compatibilidad con Pantalla 10 HD.

## Certificados de producto {#cm5-certificates}

### CE / FCC / RoHS {#ce--fcc--rohs}

![Certificado CE, declaración de conformidad del proveedor para la FCC y certificado RoHS del ArmSoM-CM5](/img/cm/cm5-ce-fcc-rohs.webp)

<div className="armsom-image-caption">cm5-ce-fcc-rohs</div>

<span id="doc-section-5" className="armsom-section-anchor" />

## Declaración de suministro  {#supply-declaration}

ArmSoM-CM5 permanecerá en producción hasta al menos agosto 2034.

## Comprar muestras {#purchase-samples}

ArmSoM Sitio web oficial: [https://www.armsom.org/product-page/cm5](https://www.armsom.org/product-page/cm5)

ArmSoM Tienda oficial de AliExpress: [https://aliexpress.com/item/3256807679122184.html](https://aliexpress.com/item/3256807679122184.html) 

ArmSoM Tienda oficial Taobao: [https://item.taobao.com/item.htm?id=842137173767](https://item.taobao.com/item.htm?id=842137173767)

Para OEM y ODM, póngase en contacto con: sales@armsom.org

<span id="cm5-io-doc-section-5" className="armsom-section-anchor" />

### CM5-IO · Compra de muestras {#cm5-io-purchase-samples}

ArmSoM Sitio web oficial: [https://www.armsom.org/product-page/cm5](https://www.armsom.org/product-page/cm5)

ArmSoM Tienda oficial de AliExpress: [https://aliexpress.com/item/3256807679122184.html](https://aliexpress.com/item/3256807679122184.html) 

ArmSoM Tienda oficial Taobao: [https://item.taobao.com/item.htm?id=842137173767](https://item.taobao.com/item.htm?id=842137173767)

Para OEM y ODM, póngase en contacto con: sales@armsom.org

## ¿Qué dicen los demás sobre el CM5? {#what-do-others-say-about-the-cm5}

- [itsfoss ArmSoM-CM5](https://itsfoss.com/armsom-cm5)：ArmSoM CM5 Potente reemplazo para Raspberry Pi CM4
- [Técnicamente inseguro](https://www.youtube.com/watch?v=pfsBDO3XehA&list=PLtGrcSFVfrfRbFqx8nbtYvVVwbHp_Nza4): ArmSoM CM5 &#124; ¿Puede vencer a la Raspberry Pi CM5?
- [Platima Tinkers](https://www.youtube.com/watch?v=p55ehXBBLPE): ArmSoM CM5 Revisión: RK3576 Módulo de cómputo con compatibilidad REAL CM4
- [comparar sbc](https://sbc.compare/83-armsom-cm5-8gb): CM5 Comparación de puntos de referencia en sbc.compare

<span id="cm5-io-doc-section-6" className="armsom-section-anchor" />

### CM5-IO · ¿Qué dicen los demás sobre el CM5? {#cm5-io-what-do-others-say-about-the-cm5}

- [itsfoss ArmSoM-CM5](https://itsfoss.com/armsom-cm5)：ArmSoM CM5 Potente reemplazo para Raspberry Pi CM4
- [Técnicamente inseguro](https://www.youtube.com/watch?v=pfsBDO3XehA&list=PLtGrcSFVfrfRbFqx8nbtYvVVwbHp_Nza4): ArmSoM CM5 &#124; ¿Puede vencer a la Raspberry Pi CM5?

## Caso de uso {#use-case}

- [aprendizaje automático de vanguardia](https://www.armsom.org/post/accelerating-conservation-science-with-armsom-cm5-som): aprendizaje automático de vanguardia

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

### CM5-IO · Notas {#cm5-io-notes}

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
