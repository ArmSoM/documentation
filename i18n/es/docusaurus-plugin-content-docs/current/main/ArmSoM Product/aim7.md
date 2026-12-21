---
title: "ArmSoM AIM7 | RK3588 Documentación del módulo de cómputo"
description: "ArmSoM AIM7 es un módulo informático RK3588 para IA de vanguardia y desarrollo multimedia, que combina una CPU de núcleo 8, rendimiento de NPU de hasta 6 TOPS, opciones de memoria y expansión de placa portadora."
keywords: [ArmSoM AIM7, RK3588 compute module, edge AI module, embedded multimedia, carrier board]
sidebar_label: "AIM7"
sidebar_position: 3
slug: /armsom-aim7
image: /img/aim/aim7.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-aim7" className="armsom-section-anchor" />

<ProductIntro model="aim7" title="Introducción del producto: AIM7" />

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## AIM7 Descripción general {#overview}

ArmSoM-AIM7 utiliza Rockchip RK3588, un procesador insignia de ocho núcleos 64 de nueva generación con una frecuencia principal de hasta 2.4GHz, 6 TOPS NPU de potencia informática, y puede equiparse con hasta 32GB de gran memoria. Su interfaz es compatible con Jetson Nano, mientras que la interfaz PCIe se ha actualizado a PCIe 3.0 4-lane y PCIe 2.1 1-lane.

:::tip
[¡Bienvenido a la documentación del RK3588AI Module7! El RK3588AI Module7 se encuentra actualmente en la etapa de precalentamiento de crowdfunding. ¡Estén atentos a las últimas actualizaciones suscribiéndose a nuestra campaña!](https://www.crowdsupply.com/armsom/rk3588-ai-module7)
:::

![ArmSoM-AIM7](/img/aim/aim7.png)

<div className="armsom-image-caption">ArmSoM-AIM7</div>


AIM7 se puede aplicar a ARM PC, computación de borde, servidor en la nube, inteligencia artificial, computación en la nube, realidad virtual/aumentada, blockchain, NVR inteligente y otros campos.


:::tip
 Rockchip RK3588
- [ArmSoM-Sige7](./armsom-sige7) SBC con IA;
- [ArmSoM-AIM7](./armsom-aim7) AIM7 tablero central, [ArmSoM-AIM-IO](#aim-io)  Junta IO de AIM Companion;
- [ArmSoM-LM7](./armsom-lm7) placa base LGA, [ArmSoM-W3](./armsom-w3) kit para fabricar placas base LGA;

Con el poderoso ecosistema y la variedad de módulos de extensión, ArmSoM puede ayudar a los usuarios a pasar fácilmente de ideas a prototipos y producción en masa, lo que la convierte en una plataforma creativa ideal para creadores, soñadores y aficionados.

:::

### Parámetros clave  {#key-parameters}

- SoC: Rockchip RK3588
- CPU: RK3588 Cortex-A76 de cuatro núcleos @ 2.4GHz + Cortex-A55 de cuatro núcleos @ 1.8GHz, proceso 8nm  
- GPU: BRAZO Mali-G610 MP4
- NPU: potencia de cálculo de hasta 6 TOPS (INT8), admite computación mixta INT4/INT8/INT16
- VPU/códec:  
  - Decodificación de hardware: 8K@60fps H.265/VP9/AVS2, 8K@30fps H.264 AVC/MVC, 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8  
  - Codificación de hardware: 8K@30fps H.265 / H.264
- RAM: 8GB/16GB/32GB (máx. 32GB) 64bit LPDDR4X
- Destello: 32GB/64GB/128GB eMMC
- Tipo de interfaz: conector SO-DIMM de 260pin, compatible con Jetson TX2 NX
- **Tensión de entrada del módulo**: Se recomiendan 4.0V; no superar 5.5V. Corriente de entrada de pico: 3A.
- Temperatura: Temperatura de funcionamiento: 0°C a 80°C, Temperatura de almacenamiento: -20°C a 85°C
- Humedad: Humedad relativa: Operación: 10% a 90%, Almacenamiento: 5% a 95%
- sistema operativo:
   - ArmSoM imágenes oficiales: Debian 12, Ubuntu 22.04
   - Soporte de terceros: Armbian 23.07, Ubuntu 20.04, Ubuntu22.04, Kylin OS
- PCB: diseño de placa PCB de 12 capas
- peso: 17.3g
- Tamaño: 69.6 mm x 45 mm

### Alimentación del módulo {#module-power-supply}

| Parámetro | Recomendación |
| --- | --- |
| Tensión de alimentación recomendada | 4.0V DC |
| Límite superior de entrada | 5.5V; límite que no debe superarse, no tensión de funcionamiento recomendada |
| Corriente de entrada de pico | 3A en la entrada del módulo, sin la placa portadora ni los periféricos |

**¿Se puede alimentar el módulo directamente con 5V?**

Diseñe la alimentación para 4.0V regulados en lugar de adoptar 5V por defecto. La entrada del PMIC no debe superar 5.5V. El error del convertidor DC-DC, el sobreimpulso de arranque o los transitorios de carga pueden superar ese límite y dañar el PMIC. Deje margen de tensión; no se base únicamente en el valor nominal de la fuente.

La fuente debe suministrar los 3A de pico del módulo, con margen adicional para la placa portadora, los periféricos y los transitorios. Compruebe tensión, rizado y sobreimpulsos de arranque y de cambios de carga en la entrada del módulo. Estos valores solo se aplican al módulo. Respete las especificaciones independientes de los conectores DC, USB y periféricos. No conecte una entrada de la portadora, como 12V, directamente a los pines de alimentación del módulo.


<span id="doc-section-2" className="armsom-section-anchor" />

## Empezando {#getting-started}

<a href="#aim-io-user-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>✈️</i>
        </div>
        <div class="content">
            <h2>Manual de usuario de AIM</h2>
            <p>Cómo empezar a utilizar su módulo AI</p>
        </div>
    </div>
</a>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## AIM7 Hardware {#hardware}

### Interfaz de hardware {#hardware-interface}

![ArmSoM-AIM7-front & back](/img/aim/armsom-aim7-front&back.png)

<div className="armsom-image-caption">ArmSoM-AIM7-frente &amp; atrás</div>


:::tip

AIM7 presenta un factor de forma SO-DIMM de 260 pines diseñado para ser compatible con placas portadoras NVIDIA Jetson seleccionadas. Las funciones de los pines, los requisitos de energía y la compatibilidad de los periféricos deben verificarse con la configuración de pines AIM7 y la placa portadora validada.

:::

### AIM7 Diagrama de bloques {#aim7-block-diagram}
![aim7-product](/img/aim/aim7-product.jpg)

<div className="armsom-image-caption">producto aim7</div>


### Definición de PIN {#pin-definition}

![ArmSoM-aim7-pinlist](/img/aim/aim7-pinlist.png)

<div className="armsom-image-caption">ArmSoM-aim7-pinlista</div>


<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>ArmSoM-AIM7 y Jetson Tabla comparativa de AIM</span>
</a>
<br/>

### Especificaciones de hardware {#hardware-spec}
<details>
    <summary>
        AIM7 Especificaciones de hardware
    </summary>

<table>
    <thead>
        <tr>
            <th>categoría</th>
            <th>Función</th>
      </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th>Pantalla</th>
            <th><li>1x interfaz DP</li><li>1x HDMI/interfaz combinada eDP</li> <li>HDMI hasta 7680 × 4320@60 Hz; DP hasta 7680 × 4320@30 Hz; eDP hasta 3840 × 2160@60 Hz. Los modos reales dependen del operador y de la configuración del sistema.</li></th>
        </tr>
        <tr>
            <th>cámara</th>
            <th><li>3x 4-carril o 5x 2-carril MIPI Interfaces CSI, cada carril hasta 2.5Gbps</li></th>
        </tr>
        <tr>
            <th>Red</th>
            <th>
              <li>1 GMAC, con interfaz RGMII / RMII</li>
              <li>Admite velocidad de transferencia de datos 10/100/1000Mbps</li>
            </th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>PCIe 3.0 x4: cada canal admite hasta 8Gbps velocidad de datos, admite 4 modos de configuración: 1x4, 2x2, 4x1, 1x2+2x1, cada canal admite hasta 8Gbps velocidad de datos</li><li>PCIe 2.1 x1: cada interfaz PCIe 2.1 admite carril 1, velocidad de datos de hasta 5Gbps</li></th>
        </tr>
         <tr>
            <th>USB</th>
            <th><li>1x USB 3.0 (Gen1)</li><li>3x USB 2.0</li></th>
        </tr>
         <tr>
            <th rowspan="3">Otros</th>
            <th ><li>UART DEPURACIÓN x1, UART+control de flujo x2</li><li>SPI x2</li><li>I2C x4</li><li>CAN x1</li><li>I2S x2</li><li>SD 4.0, SDHOST 4.0 y SDIO 3.0</li><li>PWM x3, múltiple GPIOs</li></th>
        </tr>
    </tbody>
</table>

</details>

### Comparación de especificaciones de la competencia {#competitor-specifications-comparison}
<details>
    <summary>
        AIM7 Especificaciones de hardware
    </summary>

<div className='gpio_style'>

| Especificaciones   |ArmSoM-AIM7(Rockchip)                                       | Jetson Nano (NVIDIA)                                         | 
| ---------------- | ------------------------------------------------------------ | ------------------------------------------------------------ |
| CPU  |<div className='armsom-color'>ARM®Cortex®-A76 de cuatro núcleos + ARM®Cortex®-A55 de cuatro núcleos</div> | Procesador MPCore ARM® Cortex®-A57 de cuatro núcleos  | 
| GPU        |  BRAZO Mali-G610 MP4  |GPU Maxwell de 128 núcleos  |
| NPU | 6TOPs（INT8） | - |
| Memoria           |8GB/32GB 64-bit LPDDR4X, 2112MHz   | 4GB 64-bit LPDDR4, 1600MHz                                   |
| Almacenamiento          |  Tarjeta microSD, 32GB eMMC 5.1 almacenamiento flash | Tarjeta microSD, 16GB eMMC 5.1 almacenamiento flash                    |
| Codificación de vídeo   | <div className='armsom-color'>8K@30fps H.265 / H.264</div>| 250 MP/seg, 1x 4K@30 (HEVC), 2x 1080p@60 (HEVC), 4x 1080p@30 (HEVC) | 
| Decodificación de vídeo   | <div className='armsom-color'>8K@60fps H.265/VP9/AVS2, 8K@30fps H.264 AVC/MVC, 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8</div> | 500 MP/s, 1x 4K@60 (HEVC), 2x 4K@30 (HEVC), 4x 1080p@60 (HEVC), 8x 1080p@30 (HEVC) |
| USB Puertos        | 1 USB 3.0,  3 USB 2.0       | 1 USB 3.0, 3 USB 2.0                                         | 
| Ethernet         | 1 10/100/1000 BASE-T   | 1 10/100/1000 BASE-T                                         | 
| Interfaces CSI   |  12 canales (4x2) MIPI CSI-2 D-PHY1.1 (18 Gbps)  | 12 canales (3x4 o 4x2) MIPI CSI-2 D-PHY 1.1 (18 Gbps)      |
| I/O               |3 UARTs, 2 SPIs, 2 I2S, 4 I2Cs, múltiple GPIOs               | 3 UARTs, 2SPIs, 2 I2S, 4 I2Cs, múltiple GPIOs  | 
| PCIE             |<div className='armsom-color'>1 1/2/4carril PCIE3.0 y 1 1carril PCIE2.0</div>| 1 1/2/4carril PCIE2.0 | 
| HDMI Salida      |<div className='armsom-color'>1 HDMI SALIDA2.1 / 1 eDP 1.3 </div>| 1 HDMI 2.0                                                   |
| Interfaz DP     | 1 DP1.4a | 1 DP1.2                                                      |
| Interfaz eDP/DP | <div className='armsom-color'>1 eDP 1.3 / 1 HDMI OUT2.1</div>| 1 eDP 1.4 / 1 DP                                             |
| Interfaz DSI    | 1 DSI (1 x2) 2 sincronización|1 DSI (1 x2) 2 sincronización                                          | 
| Soporte de sistema operativo       | <div className='armsom-color'>Soporte Debian,Ubuntu,Armbian</div>  | Paquete de software NVIDIA JetPack                                | 
| Tamaño             | 69.6 mm x 45 mm  | 69.6 mm x 45 mm                                              | 
| Factor de forma      | Conector de borde de 260 pines                                       | Conector de borde de 260 pines     |
</div>

</details>

### Definiciones de pines de hardware {#hardware-pin-definitions}

<details>
    <summary>
        Interfaz de entrada de vídeo
    </summary>

**Dos MIPI DC (DPHY/CPHY) PHY combinado**
* Soporte USE DPHY o CPHY
* Cada MIPI DPHY V2.0, 4 carriles, 4.5 Gbps por carril
* Cada MIPI CPHY V1.1, 3 carriles, 2.5 Gbps por carril
  
**Cuatro MIPI CSI DPHY**
* Cada MIPI DPHY V1.2, 2 carriles, 2.5 Gbps por carril
* Admite combinar 2 DPHY juntos en uno 4-lan

Tabla 1. Descripciones de pines CSI0

|Alfiler|	Nombre del pin	|Descripción de la señal|	Dirección|	Tipo de pasador|
|---------|--------------|-------------------|--------------|--------------|
|2|	GND|	suelo  |	|	|
|4|	CSI0_D0_N|	Cámara, CSI 0 Datos 0–|	Entrada|	MIPI D-PHY
|6|	CSI0_D0_P|	Cámara, CSI 0 Datos 0|+ Entrada|	MIPI D-PHY
|8|	GND|	suelo  |	|	|
|10|	CSI0_CLK_N|	Cámara, CSI 0 Reloj–|	Entrada|	MIPI D-PHY|
|12|	CSI0_CLK_P|	Cámara, CSI 0 Reloj+|	Entrada|	MIPI D-PHY|
|14|GND|	suelo  |	|	|
|16| CSI0_D1_N|	Cámara, CSI 0 Datos 1–|	Entrada|	MIPI D-PHY|
|18| CSI0_D1_P|	Cámara, CSI 0 Datos 1+|	Entrada	|MIPI D-PHY|
|114| CAM0_PWDN|	Cámara, CSI 0 Datos 1–|	Entrada|	MIPI D-PHY|
|116| CAM0_MCLK|	Cámara, CSI 0 Datos 1+|	Entrada	|MIPI D-PHY|

Tabla 2. Descripciones de pines CSI1

|Alfiler|	Nombre del pin	|Descripción de la señal|	Dirección|	Tipo de pasador|
|---------|--------------|-------------------|--------------|--------------|
|1|GND|	suelo  |	|	|
|3|	MIPI_CSI0_RX_D2N|	Cámara, CSI 1 Datos 0–|	Entrada	|MIPI D-PHY
|5|	MIPI_CSI0_RX_D2P|	Cámara, CSI 1 Datos 0+|	Entrada|	MIPI D-PHY
|7|GND|	suelo  |	|	|
|9|	CSI1_CLK_N|	Cámara, CSI 1 Reloj–	|Entrada|	MIPI D-PHY
|11| CSI1_CLK_P|	Cámara, CSI 1 Reloj+|	Entrada	|MIPI D-PHY|
|15| CSI1_D1_N|	Cámara, CSI 1 Datos 1–|	Entrada|	MIPI D-PHY|
|17| CSI1_D1_P|	Cámara, CSI 1 Datos 1+|	Entrada	|MIPI D-PHY|
|118| CAM1_PWDN|	Cámara, CSI 0 Datos 1–|	Entrada|	MIPI D-PHY|
|126| CAM1_MCLK|	Cámara, CSI 0 Datos 1+|	Entrada	|MIPI D-PHY|

Tabla 3. Descripciones de pines CSI2

|Alfiler|	Nombre del pin	|Descripción de la señal|	Dirección|	Tipo de pasador|
|---------|--------------|-------------------|--------------|--------------|
|20|GND|	suelo  |	|	|
|22| CSI2_D0_N|	Cámara, CSI 2 Datos 0–|	Entrada|	MIPI D-PHY|
|24| CSI2_D0_P|	Cámara, CSI 2 Datos 0+	|Entrada	|MIPI D-PHY|
|26|GND|	suelo  |	|	|
|28| CSI2_CLK_N|	Cámara, CSI 2 Reloj–|	Entrada|	MIPI D-PHY|
|30| CSI2_CLK_P|	Cámara, CSI 2 Reloj+|	Entrada|	MIPI D-PHY|
|32|GND|	suelo  |	|	|
|34| CSI2_D1_N|	Cámara, CSI 2 Datos 1–|	Entrada|	MIPI D-PHY|
|36| CSI2_D1_P|	Cámara, CSI 2 Datos 1+|	Entrada	|MIPI D-PHY|
|120| CAM2_MCLK|	Cámara, CSI 2 Datos 1–|	Entrada|	MIPI D-PHY|
|122| CAM2_PWDN|	Cámara, CSI 2 Datos 1+|	Entrada	|MIPI D-PHY|

Tabla 3. Descripciones de pines CSI3

|Alfiler|	Nombre del pin	|Descripción de la señal|	Dirección|	Tipo de pasador|
|---------|--------------|-------------------|--------------|--------------|
|19|GND|	suelo  |	|	|
|21| CSI3_D0_N|	Cámara, CSI 3 Datos 0–|	Entrada|	MIPI D-PHY|
|23| CSI3_D0_P|	Cámara, CSI 3 Datos 0+	|Entrada	|MIPI D-PHY|
|25|GND|	suelo  |	|	|
|27| CSI3_CLK_N|	Cámara, CSI 3 Reloj–|	Entrada|	MIPI D-PHY|
|29| CSI3_CLK_P|	Cámara, CSI 3 Reloj+|	Entrada	|MIPI D-PHY|
|31|GND|	suelo  |	|	|
|33|	CSI3_D1_N|	Cámara, CSI 3 Datos 1–|	Entrada|	MIPI D-PHY|
|35|	CSI3_D1_P|	Cámara, CSI 3 Datos 1+|	Entrada|	MIPI D-PHY|
|216| CAM3_MCLK|	Cámara, CSI 3 Datos 1–|	Entrada|	MIPI D-PHY|
|218| CAM3_PWDN|	Cámara, CSI 3 Datos 1+|	Entrada	|MIPI D-PHY|

Tabla 4. Descripciones de pines CSI4

|Alfiler|	Nombre del pin	|Descripción de la señal|	Dirección|	Tipo de pasador|
|---------|--------------|-------------------|--------------|--------------|
|38|GND|	suelo  |	|	|
|40|	CSI4_D2_N|	Cámara, CSI 4 Datos 2–|	Entrada|	MIPI D/C-PHY|
|42|	CSI4_D2_P|	Cámara, CSI 4 Datos 2+|	Entrada|	MIPI D/C-PHY|
|44|GND|	suelo  |	|	|
|52|	CSI4_CLK_N|	Cámara, CSI 4 Reloj–|	Entrada|	MIPI D/C-PHY|
|54|	CSI4_CLK_P|	Cámara, CSI 4 Reloj+|	Entrada	|MIPI D/C-PHY|
|46|	CSI4_D0_N|	Cámara, CSI 4 Datos 0–|	Entrada   |MIPI D/C-PHY|
|48|	CSI4_D0_P|	Cámara, CSI 4 Datos 0+|  Entrada   |MIPI D/C-PHY|
|58|	CSI4_D1_N|	Cámara, CSI 4 Datos 1–|	Entrada|  MIPI D/C-PHY|
|60|	CSI4_D1_P|	Cámara, CSI 4 Datos 1+|	Entrada|	MIPI D/C-PHY|
|64|	CSI4_D3_N|	Cámara, CSI 4 Datos 3–|	Entrada|	MIPI D/C-PHY|
|66|	CSI4_D3_P|	Cámara, CSI 4 Datos 3+|  Entrada|	MIPI D/C-PHY|
|228| CAM4_MCLK|	Cámara, CSI 4 Datos 1–|	Entrada|	MIPI D-PHY|
|230| CAM4_PWDN|	Cámara, CSI 4 Datos 1+|	Entrada	|MIPI D-PHY|

</details>

<details>
    <summary>
        Procesador de salida de vídeo
    </summary>

**HDMI/interfaz eDP TX**

* Admite configuración x1, x2 y x4 para cada interfaz
* Soporta todas las velocidades de datos para HDMI FRL: 3, 6, 8, 10 y 12Gbps
* Soporte 1.62Gbps, 2.7Gbps y 5.4Gbps para eDP
* Admite hasta 7680x4320@60Hz para HDMI TX y 4K@60Hz para eDP
* Admite formato RGB/YUV (hasta 10bit) para HDMI TX
* Admite RGB, YCbCr 4:4:4, YCbCr 4:2:2 y 8/10 bit por formato de vídeo componente para eDP
* Admite DSC 1.2a para HDMI TX
* Admite HDCP2.3 para HDMI TX y HDCP1.3 para eDP
  
**Interfaz DP-TX**
* Admite 2 DP TX 1.4una interfaz que se combina con USB3.1 Gen1
* Soporte 1/2/4carriles para cada interfaz
* Soporte 1.62Gbps, 2.7Gbps, 5.4Gbps y 8.1Gbps Serializador
* Soporte hasta 7680x4320@30Hz
* Admite formato RGB/YUV (hasta 10bit)
* Admite transporte de flujo único (SST)
* Admite el modo DP Alt en USB Tipo-C
* Soporte HDCP2.3, HDCP 1.3

**MIPI Interfaz DSI**
* Soporte 2 MIPI DPHY 2.0 interfaces
* Admite 4 líneas de datos y 4.5 Gbps velocidad máxima de datos por línea
* Soporta resolución máxima 4K@60 Hz
* Admite pantalla dual MIPI: modo izquierda-derecha
* Admite formato RGB (hasta 10 bits)
* Soporte DSC 1.1/1.2a

Tabla 5. Descripciones de pines DSI

|Alfiler|	Nombre del pin | Descripción de la señal|	Dirección|	Tipo de pasador|
|---------|--------------|-------------------|--------------|--------------|
|68|GND|	suelo  |	|	|
|70|	DSI_D0_N|	Datos DSI 0–	|Salida|	MIPI D-PHY|
|72|	DSI_D0_P|	Datos DSI 0+|	Salida|	MIPI D-PHY|
|74|GND|	suelo  |	|	|
|76|	DSI_CLK_N|	Reloj DSI–|	Salida|	MIPI D-PHY|
|78|	DSI_CLK_P|	Reloj DSI+ |Salida	|MIPI D-PHY|
|80|GND|	suelo  |	|	|
|82|	DSI_D1_N|	Datos DSI 1–	|Salida|	MIPI D-PHY|
|84|	DSI_D1_P|	Datos DSI 1+	|Salida|	MIPI D-PHY|


Tabla 6. DP / USB3.0 descripciones de pines

|Alfiler|	Nombre del pin	| Descripción de la señal	|Dirección	|Tipo de pasador|
|---------|--------------|-------------------|--------------|--------------|
|37|GND|	suelo  |	|	|
|39|	DP0_TXD0_N|	Puerto de visualización 0 Carril 0-	|Salida	|DP|
|41|	DP0_TXD0_P|	Puerto de visualización 0 Carril 0+	|Salida	|DP|
|43|GND|	suelo  |	|	|
|45|	DP0_TXD1_N|	Puerto de visualización 0 Carril 1–	|Salida	|DP|
|47|	DP0_TXD1_P|	Puerto de visualización 0 Carril 1+	|Salida	|DP|
|49|GND|	suelo  |	|	|
|51|	DP0_TXD2_N|	Puerto de visualización 0 Carril 2–	|Salida	|DP|
|53|	DP0_TXD2_P|	Puerto de visualización 0 Carril 2+	|Salida	|DP|
|55|GND|	suelo  |	|	|
|57|	DP0_TXD3_N|	Puerto de visualización 0 Carril 3–	|Salida	|DP|
|59|	DP0_TXD3_P|	Puerto de visualización 0 Carril 3+	|Salida	|DP|
|86|GND|	suelo  |	|	|
|88|	DP0_HPD|	Puerto de visualización 0 Detección de conexión en caliente	|Entrada	|Drenaje abierto–1.8V|
|90|	DP0_AUX_N|	Puerto de visualización 0 Aux–	|Bidir	|DP|
|92|	DP0_AUX_P|	Puerto de visualización 0 Aux+	|Bidir	|DP|

Tabla 7. eDP/HDMI descripciones de pines

|Alfiler|	Nombre del pin	| Descripción de la señal	|Dirección	|Tipo de pasador|
|---------|--------------|-------------------|--------------|--------------|
|61|GND|	suelo  |	|	|
|63|	HDMI_TXD2_N/EDP_TX0_D2N|	HDMI/EDP Carril 2–    |Salida|    HDMI/EDP|
|65|	HDMI_TXD2_P/EDP_TX0_D2P|	HDMI/EDP Carril 2+	|Salida|	HDMI/EDP|
|67|GND|	suelo  |	|	|
|69|	HDMI_TXD1_N/EDP_TX0_D1N|	HDMI/EDP Carril 1–	|Salida|	HDMI/EDP|
|71|	HDMI_TXD1_P/EDP_TX0_D1P|	HDMI/EDP Carril 1+	|Salida|	HDMI/EDP|
|73|GND|	suelo  |	|	|
|75|	HDMI_TXD0_N/EDP_TX0_D0N|	HDMI/EDP Carril 0–	|Salida|	HDMI/EDP|
|77|	HDMI_TXD0_P/EDP_TX0_D0P|	HDMI/EDP Carril 0+	|Salida|	HDMI/EDP|
|79|GND|	suelo  |	|	|
|81|	HDMI_CLK_N/EDP_TX0_D3N|	HDMI/EDP Clk Carril–	|Salida|	HDMI/EDP|
|83|	HDMI_CLK_P/EDP_TX0_D3P|	HDMI/EDP Carril de cambio+	|Salida|	HDMI/EDP|
|98|	HDMI_SDA / EDP_TX0_AUXN |	HDMI/EDP DDC SDA|Bidir	|Drenaje abierto,3.3V|
|100|	HDMI_SCL / EDP_TX0_AUXP|	HDMI/EDP DDC SCL|	Salida|	Drenaje abierto,3.3V|
|96|	HDMI_HPD|	HDMI/EDP Detección de conexión en caliente|	Entrada	|Drenaje abierto–3.3V|
|94|	HDMI_CEC|	HDMI/EDP CCA|	Bidir|	Drenaje abierto–1.8V|
</details>


<details>
    <summary>
        SDIO
    </summary>

* Compatible con el protocolo SDIO3.0
* Ancho del bus de datos de 4 bits

Tabla 8. SDIO descripciones de pines

|Alfiler|	Nombre del pin	|Descripción de la señal|	Dirección|	Tipo de pasador|
|---------|--------------|-------------------|--------------|--------------|
|217|GND|	suelo  |	|	|
|219|	SDMMC_DAT0|	Tarjeta SD o SDIO Datos 0	|Bidir|	CMOS – 1.8V/3.3V
|221|	SDMMC_DAT1|	Tarjeta SD o SDIO Datos 1	|Bidir|	CMOS – 1.8V/3.3V
|223|	SDMMC_DAT2|	Tarjeta SD o SDIO Datos 2	|Bidir|	CMOS – 1.8V/3.3V
|225|	SDMMC_DAT3|	Tarjeta SD o SDIO Datos 3	|Bidir|	CMOS – 1.8V/3.3V
|227|	SDMMC_CMD|	Tarjeta SD o comando SDIO	|Bidir|	CMOS – 1.8V/3.3V
|229|	SDMMC_CLK|	Tarjeta SD o SDIO Reloj	|Salida|	CMOS – 1.8V/3.3V
|126|	SDMMC_DET|	Tarjeta SD o SDIO DET	|Salida|	CMOS – 1.8V/3.3V
</details>

<details>
    <summary>
        GMAC
    </summary>

Tabla 9. Descripciones de pines Gigabit Ethernet

|Alfiler| 	Nombre del pin	|Descripción de la señal	|Dirección	|Tipo de pasador|
|---------|--------------|-------------------|--------------|--------------|
|184|	GBE_MDI0_N	|Datos del transformador GbE 0–	|Bidir	|MDI|
|186|	GBE_MDI0_P	|Datos del transformador GbE 0+	|Bidir	|MDI|
|188|	GBE_LED_LINK|LED de enlace Ethernet (verde)  |Salida |	-|
|190|	GBE_MDI1_N	|Datos del transformador GbE 1–	|Bidir	|MDI|
|192|	GBE_MDI1_P	|Datos del transformador GbE 1+	|Bidir	|MDI|
|194|	GBE_LED_ACT	|LED de actividad de Ethernet (amarillo)|	Salida|	-|
|196|	GBE_MDI2_N	|Datos del transformador GbE 2–	|Bidir	|MDI|
|198|	GBE_MDI2_P	|Datos del transformador GbE 2+	|Bidir	|MDI|
|200|GND|	suelo  |	|	|
|202|	GBE_MDI3_N	|Datos del transformador GbE 3–	|Bidir	|MDI|
|204|	GBE_MDI3_P	|Datos del transformador GbE 3+	|Bidir	|MDI|
</details>

<details>
    <summary>
        USB3.0
    </summary>

* Dos interfaces USB 3.0 OTG integradas que se combinan con DP TX (USB3OTG_0 y USB3OTG_1)
* Una interfaz de host integrada USB 3.0 que se combina con Combo PIPE PHY2 (USB3OTG_2)

Tabla 10. USB 3.0 Descripciones de pines GEN1

|Alfiler|	Nombre del pin	|Descripción de la señal|	Dirección|	Tipo de pasador|
|---------|--------------|-------------------|--------------|--------------|
|113|GND|	suelo  |	|	|
|161|	PCIE20_2_RXN/SATA30_2_RXN/USBSS_RX_N	|USB Recepción SS- (USB 3.0 Ctrl #0)	|Entrada	|USB SS PHY|
|163|	PCIE20_2_RXP/SATA30_2_RXP/USBSS_RX_P	|USB Recepción SS+ (USB 3.0 Ctrl #0)	|Entrada	|USB SS PHY|
|166|	PCIE20_2_TXN/SATA30_2_TXN/USBSS_TX_N	|USB Transmisión SS- (USB 3.0 Ctrl #0)	|Salida	|USB SS PHY|
|168|	PCIE20_2_TXP/SATA30_2_TXP/USBSS_TX_P	|USB Transmisión SS+ (USB 3.0 Ctrl #0)	|Salida	|USB SS PHY|
</details>

<details>
    <summary>
        USB 2.0 Anfitrión
    </summary>

* Compatible con la especificación USB 2.0
* Admite dos hosts USB 2.0
* Admite modo de alta velocidad (480 Mbps), velocidad completa (12 Mbps) y baja velocidad (1.5 Mbps)
* Admite la especificación de interfaz de controlador de host mejorada (EHCI), revisión 1.0
* Admite la especificación de interfaz de controlador de host abierto (OHCI), revisión 1.0a

Tabla 11. USB 2.0 descripciones de pines

|Alfiler| 	Nombre del pin |Descripción de la señal	|Dirección	|Tipo de pasador|
|---|------------|-------------------|--------------|--------------|
|109|	USB0_D_N|	USB2.0 Puerto 0 Datos–	|Bidir	|USB PHY|
|111|	USB0_D_P|	USB2.0 Puerto 0 Datos+	|Bidir	|USB PHY|
|115|	USB1_D_N|	USB 2.0 Puerto 1 Datos–	|Bidir	|USB PHY|
|117|	USB1_D_P|	USB 2.0 Puerto 1 Datos+	|Bidir	|USB PHY|
|121|	USB2_D_N|	USB 2.0 Puerto 2 Datos–	|Bidir	|USB PHY|
|123|	USB2_D_P|	USB 2.0 Puerto 2 Datos+	|Bidir	|USB PHY|
</details>

<details>
    <summary>
        PCIe
    </summary>

**PCIe 2.1 interfaz**
* Compatible con la revisión de especificación básica PCI Express 2.1
* Admite un carril para cada interfaz PCIe 2.1
* Compatibilidad únicamente con complejo raíz (RC)
* Soporta velocidad de datos 5 Gbps

Tabla 12. PCIe 2.1 descripciones de pines

|Alfiler| 	Nombre de usuario|	Descripción de la señal |	Dirección	|Tipo de pasador|
|---|------------|-------------------|--------------|--------------|
|171|GND|	suelo  |	|	|
|173|	PCIE1_CLK_N|	PCIe #1 Reloj de referencia– (PCIe Ctrl #2)	|Salida|	PCIe PHY|
|175|	PCIE1_CLK_P|	PCIe #1 Reloj de referencia+ (PCIe Ctrl #2)	|Salida|    PCIe PHY|
|165|GND|	suelo  |	|	|
|167|	PCIE1_RX_N/SATA30_0_RXN|	PCIe #1 Recibir 0– (PCIe Ctrl #2 Carril 0)	|Entrada|	PCIe PHY|
|169|	PCIE1_RX_P/SATA30_0_RXP|	PCIe #1 Recibir 0+ (PCIe Ctrl #2 Carril 0)	|Entrada|	PCIe PHY|
|172|	PCIE1_TX_N|	PCIe #1 Transmitir 0– (PCIe Ctrl #2 Carril 0)	|Salida|	PCIe PHY|
|174|	PCIE1_TX_P|	PCIe #1 Transmitir 0+ (PCIe Ctrl #2 Carril 0)	|Salida|	PCIe PHY|
|124|	PCIE_20X1_2_WAKE|	PCIe Despierta. 47kΩ se eleva a 3.3V en el módulo.	|Entrada|	Drenaje abierto – 3.3V|
|182|	PCIE_20X1_2_CLKREQ|	PCIe #1 Solicitud de reloj (PCIe Ctrl #2). 47kΩ se eleva a 3.3V en el módulo.	|Bidir|	Drenaje abierto – 3.3V|
|183|	PCIE_20X1_2_RST|PCIe #1 Restablecer (PCIe Ctrl #2). 4.7kΩ se eleva a 3.3V en el módulo.	|Salida|	Drenaje abierto – 3.3V|


**PCIe 3.0 interfaz**
* Compatible con la revisión de especificación básica PCI Express 3.0
* Admite modos de operación dual: complejo raíz (RC) y punto final (EP)
* Tasas de datos de soporte: 2.5 Gbps (PCIe 1.1), 5 Gbps (PCIe 2.1), 8 Gbps (PCIe 3.0)
* Admite agregación y bifurcación con 1x 4 carriles, 2x 2 carriles, 4x 1 carriles y 1x 2 carriles + 2x 1 carriles

Tabla 13. PCIe 3.0 descripciones de pines

|Alfiler 	|Nombre del pin	    |Descripción de la señal |Dirección|	Tipo de pasador|
|---|------------|-------------------|--------------|--------------|
|158|GND|	suelo  |	|	|
|160	|PCIE0_CLK_N	|PCIe #0 Reloj de referencia–                 |Salida|	PCIe PHY|
|162	|PCIE0_CLK_P	|PCIe #0 Reloj de referencia+                 |Salida|	PCIe PHY|
|129|GND|	suelo  |	|	|
|131	|PCIE0_RX0_N	|PCIe #0 Recibir 0– (PCIe Ctrl #0 Carril 0)|Entrada|	PCIe PHY|
|133	|PCIE0_RX0_P	|PCIe #0 Recibir 0+ (PCIe Ctrl #0 Carril 0) |Entrada|	PCIe PHY|
|132|GND|	suelo  |	|	|
|134	|PCIE0_TX0_N	|PCIe #0 Transmitir 0– (PCIe Ctrl #0 Carril 0) |Salida|	PCIe PHY|
|136	|PCIE0_TX0_P	|PCIe #0 Transmitir 0+ (PCIe Ctrl #0 Carril 0) |Salida|	PCIe PHY|
|177|GND|	suelo  |	|	|
|179|PCIE_30X4_WAKE    |PCIe Despierta. 47kΩ se eleva a 3.3V en el módulo.|Entrada|	Drenaje abierto – 3.3V|
|180	|PCIE_30X4_CLKREQ|PCIe #0 Solicitud de reloj (PCIe Ctrl #0). 47kΩpull-up a 3.3V en el módulo.|Bidir|Drenaje abierto – 3.3V|
|181	|PCIE_30X4_RST    |PCIe #0 Restablecer (PCIe Ctrl #0). 4.7kΩ se eleva a 3.3V en el módulo.|Bidir|	Drenaje abierto – 3.3V|
|135 |GND|	suelo  |	|	|
|137	|PCIE0_RX1_N	|PCIe #0 Recibir 1– (PCIe Ctrl #0 Carril 1)|Entrada|	PCIe PHY|
|139	|PCIE0_RX1_P	|PCIe #0 Recibir 1+ (PCIe Ctrl #0 Carril 1)|Entrada|	PCIe PHY|
|138 |GND|	suelo  |	|	|
|140	|PCIE0_TX1_N	|PCIe #0 Transmitir 1– PCIe Ctrl #0 Carril 1) |Salida|	PCIe PHY|
|142	|PCIE0_TX1_P	|PCIe #0 Transmitir 1+ (PCIe Ctrl #0 Carril 1) |Salida|	PCIe PHY|
|125 |GND|	suelo  |	|	|
|127|PCIE_30X1_0_WAKE    |PCIe Despierta. 47kΩ se eleva a 3.3V en el módulo.|Entrada|	Drenaje abierto – 3.3V|
|212	|PCIE_30X1_0_CLKREQ|PCIe #0 Solicitud de reloj (PCIe Ctrl #0). 47kΩpull-up a 3.3V en el módulo.|Bidir|Drenaje abierto – 3.3V|
|195|PCIE_30X1_0_RST |PCIe #0 Restablecer (PCIe Ctrl #0). 4.7kΩ se eleva a 3.3V en el módulo.|Bidir|	Drenaje abierto – 3.3V|
|147 |GND|	suelo  |	|	|
|149	|PCIE0_RX2_N	|PCIe #0 Recibir 2– (PCIe Ctrl #0 Carril 1)|Entrada|	PCIe PHY|
|151	|PCIE0_RX2_P	|PCIe #0 Recibir 2+ (PCIe Ctrl #0 Carril 1)|Entrada|	PCIe PHY|
|144 |GND|	suelo  |	|	|
|146 |GND|	suelo  |	|	|
|148	|PCIE0_TX2_N	|PCIe #0 Transmitir 2– PCIe Ctrl #0 Carril 1) |Salida|	PCIe PHY|
|150	|PCIE0_TX2_P	|PCIe #0 Transmitir 2+ (PCIe Ctrl #0 Carril 1) |Salida|	PCIe PHY|
|130|PCIE_30X2_WAKE    |PCIe Despierta. 47kΩ se eleva a 3.3V en el módulo.|Entrada|	Drenaje abierto – 3.3V|
|120	|PCIE_30X2_CLKREQ|PCIe #0 Solicitud de reloj (PCIe Ctrl #0). 47kΩpull-up a 3.3V en el módulo.|Bidir|Drenaje abierto – 3.3V|
|195128|PCIE_30X2_RST |PCIe #0 Restablecer (PCIe Ctrl #0). 4.7kΩ se eleva a 3.3V en el módulo.|Bidir|	Drenaje abierto – 3.3V|
|153 |GND|	suelo  |	|	|
|155	|PCIE0_RX3_N	|PCIe #0 Recibir 3– (PCIe Ctrl #0 Carril 1)|Entrada|	PCIe PHY|
|157	|PCIE0_RX3_P	|PCIe #0 Recibir 3+ (PCIe Ctrl #0 Carril 1)|Entrada|	PCIe PHY|
|152 |GND|	suelo  |	|	|
|154	|PCIE0_TX3_N	|PCIe #0 Transmitir 3– PCIe Ctrl #0 Carril 1) |Salida|	PCIe PHY|
|156	|PCIE0_TX3_P	|PCIe #0 Transmitir 3+ (PCIe Ctrl #0 Carril 1) |Salida|	PCIe PHY|
|199|PCIE_30X1_1_WAKE    |PCIe Despierta. 47kΩ se eleva a 3.3V en el módulo.|Entrada|	Drenaje abierto – 3.3V|
|211	|PCIE_30X1_1_CLKREQ|PCIe #0 Solicitud de reloj (PCIe Ctrl #0). 47kΩpull-up a 3.3V en el módulo.|Bidir|Drenaje abierto – 3.3V|
|197|PCIE_30X1_1_RST |PCIe #0 Restablecer (PCIe Ctrl #0). 4.7kΩ se eleva a 3.3V en el módulo.|Bidir|	Drenaje abierto – 3.3V|
</details>

<details>
    <summary>
        SPI interfaz
    </summary>

* Soporte 5 SPI Controladores (SPI0-SPI4)
* Admite dos salidas de selección de chip
* Admite modo serial-master y serial-slave, configurable por software
  
Tabla 14. SPI descripciones de pines

|Alfiler|	Nombre del pin	|Descripción de la señal	            |Dirección|Tipo de pasador|
|---|------------|-------------------|--------------|--------------|
|89|	SPI0_MOSI	|SPI 0 Salida maestra / Entrada esclava    |Bidir	|CMOS – 1.8|
|91|	SPI0_SCK	|SPI 0 Reloj	                |Bidir	|CMOS – 1.8|
|93|	SPI0_MISO_M2	|SPI 0 Entrada maestra / Salida esclava    |Bidir	|CMOS – 1.8|
|95|	SPI0_CS0	|SPI 0 Selección de chip 0	        |Bidir	|CMOS – 1.8|
|97|	SPI0_CS1	|SPI 0 Selección de chip 1	        |Bidir	|CMOS – 1.8|
|102 |GND|	suelo  |	|	|
|104|	SPI1_MOSI	|SPI 1 Salida maestra / Entrada esclava	|Bidir	|CMOS – 1.8|
|106|	SPI1_SCK	|SPI 1 Reloj	                |Bidir	|CMOS – 1.8|
|108|	SPI1_MISO	|SPI 1 Entrada maestra / Salida esclava	|Bidir	|CMOS – 1.8|
|110|	SPI1_CS0	|SPI 1 Selección de chip 0	        |Bidir	|CMOS – 1.8|
|112|	SPI1_CS1	|SPI 1 Selección de chip 1	        |Bidir	|CMOS – 1.8|
</details>

<details>
    <summary>
        I2C interfaz
    </summary>
Tabla 15. I2C descripciones de pines

|Alfiler| 	Nombre del pin	|Descripción de la señal|	Dirección|Tipo de pasador|
|---|------------|-------------------|--------------|--------------|
|185|	I2C0_SCL	|General I2C 0 Reloj. 2.2kΩ se eleva a 3.3V en el módulo.|	Bidir|	Drenaje abierto – 3.3V
|187|	I2C0_SDA	|Generales I2C 0 Datos. 2.2kΩ se eleva a 3.3V en el módulo.|	Bidir|	Drenaje abierto – 3.3V
|189|	I2C1_SCL |General I2C 1 Reloj. 2.2kΩ se eleva a 3.3V en el módulo.|	Bidir|	Drenaje abierto – 3.3V
|191|	I2C1_SDA	|Generales I2C 1 Datos. 2.2kΩ se eleva a 3.3V en el módulo.|	Bidir|	Drenaje abierto – 3.3V
|232|	I2C2_SCL	|General I2C 2 Reloj. 2.2kΩ se eleva a 1.8V en el módulo.|	Bidir|	Drenaje abierto – 1.8V
|234|	I2C2_SDA	|Generales I2C 2 Datos. 2.2kΩ se eleva a 1.8V en el módulo.|	Bidir|	Drenaje abierto – 1.8V
|213|	CAM_I2C_SCL	|Cámara I2C Reloj. 2.2kΩ se eleva a 3.3V en el módulo.|	Bidir|	Drenaje abierto – 3.3V
|215|	CAM_I2C_SDA	|Cámara I2C Datos. 2.2kΩ se eleva a 3.3V en el módulo.|	Bidir|	Drenaje abierto – 3.3V
</details>

<details>
    <summary>
        UART interfaz
    </summary>

* Soporte 10 UART interfaces (UART0-UART9)
* Dos FIFO de 64 bytes integrados para operación TX y RX respectivamente
* Admite la transmisión o recepción de datos en serie de 5 bits, 6 bits, 7 bits y 8 bits
* Bits de comunicación asíncrona estándar como inicio, parada y paridad.
* Admite diferentes relojes de entrada para la operación UART para obtener una velocidad de baudios de hasta 4 Mbps
* Admite el modo de control de flujo automático para todas las interfaces UART

Tabla 16. UART descripciones de pines

|Alfiler| 	Nombre del pin	|Descripción de la señal	        |Dirección|	Tipo de pasador
|---|------------|-------------------|--------------|--------------|
|99|	UART0_TXD	|UART #0 Transmitir	        |Salida|	CMOS – 1.8V
|101|	UART0_RXD	|UART #0 Recibir	        |Entrada|	CMOS – 1.8V
|103|	UART0_RTS	|UART #0 Solicitud de envío	|Salida|	CMOS – 1.8V
|105|	UART0_CTS	|UART #0 Borrar para enviar	    |Entrada|	CMOS – 1.8V
|201 |GND|	suelo  |	|	|
|203|	UART1_TXD	|UART #1 Transmitir	        |Salida|	CMOS – 1.8V
|205|	UART1_RXD	|UART #1 Recibir	        |Entrada|	CMOS – 1.8V
|207|	UART1_RTS	|UART #1 Solicitud de envío	|Salida|	CMOS – 1.8V
|209|	UART1_CTS	|UART #1 Borrar para enviar	    |Entrada|	CMOS – 1.8V
|236|	UART2_TXD	|UART #2 Transmitir	        |Salida|	CMOS – 1.8V
|238|	UART2_RXD	|UART #2 Recibir	        |Entrada|	CMOS – 1.8V
</details>

<details>
    <summary>
        CAN autobús
    </summary>

* Admite transmitir o recibir CAN trama estándar
* Soporte para transmitir o recibir CAN marco extendido
* Admite transmisión o recepción de tramas de datos, tramas remotas, tramas de sobrecarga, tramas de error e intervalos de tramas

Tabla 14. CAN descripciones de pines

|Alfiler| 	Nombre del pin	        |Descripción de la señal|	Tipo de pasador de dirección
|---|------------|-------------------|--------------|--------------|
|141 |GND|	suelo  |	|	|
|145|	CAN_TX	 |CAN PHY	    | Salida            |	CMOS – 3.3V
|143|	CAN_RX	 |CAN PHY 	|Entrada              |	CMOS – 3.3V 
</details>

<details>
    <summary>
        GPIO
    </summary>

* Todos los GPIOs se pueden usar para generar interrupciones
* Disparador de nivel de soporte e interrupción del disparador de borde
* Admite polaridad configurable de interrupción del disparador de nivel
* Admite flanco ascendente configurable, flanco descendente e interrupción de disparo de ambos bordes
* Admite dirección de extracción configurable (un pull-up débil y un pull-down débil)
* Admite fuerza de conducción configurable

Tabla 15. GPIO descripciones de pines

|Alfiler| 	Nombre del pin|	Descripción de la señal|	Dirección	|Tipo de pasador
|---|------------|-------------------|--------------|--------------|
|87|GPIO0/GPIO1_C5/VBUS_DET|	GPIO #0 o USB 0 VBUS Habilitar #0	|Bidir	|CMOS – 1.8V
|118|GPIO01/GPIO3_A7/CAM1_PWDN|	GPIO #1 o Relojes Genéricos|	Bidir|	CMOS – 1.8V
|124|GPIO02/GPIO3_A3/MIPI_CAM2_PDN |	GPIO #2|	Bidir|	CMOS – 1.8V
|126|GPIO03/GPIO3_D0/PCIE20X1_2_WAKEN_M0 |	GPIO #3	|Bidir|	CMOS – 1.8V
|127|GPIO04/GPIO4_A4/PCIE_30X1_0_WAKE |	GPIO #4	|Bidir|	CMOS – 1.8V
|128|GPIO05/GPIO4_B0/PCIE30X2_PERSTN_M1	 |	GPIO #5	|Bidir|	CMOS – 1.8V
|130|GPIO06/GPIO4_A7/PCIE_30X2_WAKE|	GPIO #6|	Bidir|	CMOS – 1.8V
|206|GPIO07/GPIO3_A0/PWM10|	GPIO #7 o Modulador de ancho de pulso	|Bidir|	CMOS – 1.8V
|208|GPIO08/GPIO1_C6/PWM15_IR|	GPIO #8 o Fan Tach	|Bidir|	CMOS – 1.8V
|211|I2S1_MCLK_M0/PCIE30X1_1_CLKREQN_M1|	GPIO #9 o Reloj maestro de códec de audio|	Bidir|	CMOS – 1.8V
|212|GPIO10/GPIO4_A3/PCIE_30X1_0_CLKREQ |	GPIO #10	|Bidir|	CMOS – 1.8V
|216|GPIO11/GPIO3_B0/MIPI_CAM3_CLKOUT|	GPIO #11 o Relojes Genéricos	|Bidir|	CMOS – 1.8V
|218|GPIO12/I2S2_MCLK_M1/MIPI_CAM3_PDN|	GPIO #12 o Modulador de ancho de pulso	|Bidir|	CMOS – 1.8V
|228|GPIO13/GPIO3_B1/PWM2/MIPI_CAM4_CLKOUT|	GPIO #13 o Modulador de ancho de pulso	|Bidir|	CMOS – 1.8V
|230|GPIO14/GPIO3_A1/PWM11_IR/MIPI_CAM4_PDN | GPIO #14 o Modulador de ancho de pulso	|Bidir|	CMOS – 1.8V
</details>

<details>
    <summary>
        I2C interfaz
    </summary>
Tabla 16. Descripciones de pines del I2S

|Alfiler| 	Nombre del pin|	Descripción de la señal|	Dirección|	Tipo de pasador
|---|------------|-------------------|--------------|--------------|
|199|	I2S0_SCLK/PCIE_30X1_1_WAKE	|Puerto de audio I2S 0 Reloj	|Bidir|	CMOS – 1.8V
|197|	I2S0_FS/PCIE_30X1_1_RST	|Puerto de audio I2S 0 Reloj izquierdo/derecho	|Bidir|	CMOS – 1.8V
|193|	I2S0_DOUT	|Puerto de audio I2S 0 Salida de datos	|Salida|	CMOS – 1.8V
|195|	I2S0_DIN/PCIE_30X1_0_RST|	Puerto de audio I2S 0 Entrada de datos	|Entrada|	CMOS – 1.8V
|226|	I2S1_SCLK	|Puerto de audio I2S 1 Reloj|	Bidir	|CMOS – 1.8V
|224|	I2S1_FS	|Puerto de audio I2S 1 Reloj izquierdo/derecho	|Bidir|	CMOS – 1.8V
|220|	I2S1_DOUT|	Puerto de audio I2S 1 Salida de datos	|Salida|	CMOS – 1.8V
|222|	I2S1_DIN |	Puerto de audio I2S 1 Entrada de datos	|Entrada	|CMOS – 1.8V
</details>

<details>
    <summary>
      Definiciones de pines
    </summary>

|Función ArmSoM-AIM7 |	Número de PIN	|Número de PIN|	Función ArmSoM-AIM7|
|------------------|-------------------------|-------------------------|-------------------------|
|GND_1|	1|	2|	GND_2|
|CSI1_D0_N|	3|	4|	CSI0_D0_N|
|CSI1_D0_P|	5|	6|	CSI0_D0_P|
|GND_3|	7|	8|	GND_4|
|CSI1_CLK_N|	9|	10|	CSI0_CLK_N|
|CSI1_CLK_P|	11|	12|	CSI0_CLK_P|
|GND_5|	13|	14|	GND_6|
|CSI1_D1_N|	15|	16|	CSI0_D1_N|
|CSI1_D1_P|	17|	18|	CSI0_D1_P|
|GND_7|	19|	20|	GND_8|
|CSI3_D0_N|	21|	22|	CSI2_D0_N|
|CSI3_D0_P|	23|	24|	CSI2_D0_P|
|GND_9|	25|	26|	GND_10|
|CSI3_CLK_N|	27|	28|	CSI2_CLK_N|
|CSI3_CLK_P|	29|	30|	CSI2_CLK_P|
|GND_11|	31|	32|	GND_12|
|CSI3_D1_N|	33|	34|	CSI2_D1_N|
|CSI3_D1_P|	35|	36|	CSI2_D1_P|
|GND_13|	37|	38|	GND_14|
|TYPEC0_SSRX1N/DP0_TXD0_N|	39|	40|	CSI4_D2_N|
|TYPEC0_SSRX1P/DP0_TXD0_P|	41|	42|	CSI4_D2_P|
|GND_15|	43|	44|	GND_16|
|TYPEC0_SSTX1N/DP0_TXD1_N|	45|	46|	CSI4_D0_N|
|TYPEC0_SSTX1P/DP0_TXD1_P|	47|	48|	CSI4_D0_P|
|GND_17|	49|	50|	GND_18|
|TYPEC0_SSRX2N/DP0_TXD2_N|	51|	52|	CSI4_CLK_N|
|TYPEC0_SSRX2P/DP0_TXD2_P|	53|	54|	CSI4_CLK_P|
|GND_19|	55|	56|	GND_20|
|TYPEC0_SSTX2N/DP0_TXD3_N|	57|	58|	CSI4_D1_N|
|TYPEC0_SSTX2P/DP0_TXD3_P|	59|	60|	CSI4_D1_P|
|GND_21|61|	62|	GND_22|
|HDMI_TXD2_N/EDP_TX0_D2N|	63|	64|	CSI4_D3_N|
|HDMI_TXD2_P/EDP_TX0_D2P|	65|	66|	CSI4_D3_P|
|GND_23|	67|	68|	GND_24|
|HDMI_TXD1_N/EDP_TX0_D1N|	69|	70|	DSI_D0_N|
|HDMI_TXD1_P/EDP_TX0_D1P|	71|	72|	DSI_D0_P|
|GND_25|	73|	74|	GND_26|
|HDMI_TXD0_N/EDP_TX0_D0N|	75|	76|	DSI_CLK_N|
|HDMI_TXD0_P/EDP_TX0_D0P|	77|	78|	DSI_CLK_P|
|GND_27|	79|	80|	GND_28|
|HDMI_CLK_N/EDP_TX0_D3N|	81|	82|	DSI_D1_N|
|HDMI_CLK_P/EDP_TX0_D3P|	83|	84|	DSI_D1_P|
|GND_29|	85|	86|	GND_30|
|GPIO0/GPIO1_C5/VBUS_DET|	87|	88|	DP0_HPD|
|SPI0_MOSI|	89|	90|	DP0_AUX_N|
|SPI0_SCK|	91|	92|	DP0_AUX_P|
|SPI0_MISO_M2|	93|	94|	HDMI_CEC|
|SPI0_CS0|	95|	96|	HDMI_HPD|
|SPI0_CS1|	97|	98|	HDMI_SDA / EDP_TX0_AUXN|
|UART0_TXD|	99|	100|	HDMI_SCL / EDP_TX0_AUXP|
|UART0_RXD|	101|	102|	GND_31|
|UART0_RTS|	103|	104|	SPI1_MOSI|
|UART0_CTS|	105|	106|	SPI1_SCK|
|GND_32|	107|	108|	SPI1_MISO|
|USB0_D_N|	109|	110|	SPI1_CS0|
|USB0_D_P|	111|	112|	SPI1_CS1|
|GND_33|	113|	114|	CAM0_PWDN|
|USB1_D_N|	115|	116|	CAM0_MCLK|
|USB1_D_P|	117|	118|	GPIO01/GPIO3_A7/CAM1_PWDN|
|GND_34|	119|	120|	CAM2_MCLK/PCIE30X2_CLKREQN_M1|
|USB2_D_N|	121|	122|	CAM2_PWDN|
|USB2_D_P|	123|	124|	GPIO02/GPIO3_A3/MIPI_CAM2_PDN|
|GND_35|	125|	126|	GPIO03/GPIO3_D0/PCIE20X1_2_WAKEN_M0|
|GPIO04/GPIO4_A4/PCIE_30X1_0_WAKE|	127|	128|	GPIO05/GPIO4_B0/PCIE30X2_PERSTN_M1|
|GND_36|	129|	130|	GPIO06/GPIO4_A7/PCIE_30X2_WAKE|
|PCIE0_RX0_N|	131|	132|	GND_37|
|PCIE0_RX0_P|	133|	134|	PCIE0_TX0_N|
|GND_38|	135|	136|	PCIE0_TX0_P|
|PCIE0_RX1_N|	137|	138|	GND_39|
|PCIE0_RX1_P|	139|	140|	PCIE0_TX1_N|
|GND_40|	141|	142|	PCIE0_TX1_P|
|CAN_RX|	143|	144|	GND_41|
|CAN_TX|	145|	146|	GND_42|
|GND_43|	147|	148|	PCIE0_TX2_N|
|PCIE0_RX2_N|	149|	150|	PCIE0_TX2_P|
|PCIE0_RX2_P|	151|	152|	GND_44|
|GND_45|	153|	154|	PCIE0_TX3_N|
|PCIE0_RX3_N|	155|	156|	PCIE0_TX3_P|
|PCIE0_RX3_P|	157|	158|	GND_46|
|GND_47|	159|	160|	PCIE0_CLK_N|
|PCIE20_2_RXN/SATA30_2_RXN/USBSS_RX_N|	161|	162|	PCIE30_CLK_P|
|PCIE20_2_RXP/SATA30_2_RXP/USBSS_RX_P|	163|	164|	GND_48|
|GND_49|	165|	166|	PCIE20_2_TXN/SATA30_2_TXN/USBSS_TX_N|
|PCIE1_RX_N/SATA30_0_RXN|	167|	168|	PCIE20_2_TXP/SATA30_2_TXP/USBSS_TX_P|
|PCIE1_RX_P/SATA30_0_RXP|	169|	170|	GND_50|
|GND_51|	171|	172|	PCIE1_TX_N/SATA30_0_TXN|
|PCIE1_CLK_N|	173|	174|	PCIE1_TX_P/SATA30_0_TXP|
|PCIE1_CLK_P|	175|	176|	GND_52|
|GND_53|	177|	178|	MOD_SLEEP|
|PCIE_30X4_WAKE|	179|	180|	PCIE_30X4_CLKREQ|
|PCIE_30X4_RST|	181|	182|	PCIE_20X1_2_CLKREQ|
|PCIE_20X1_2_RST|	183|	184|	GBE_MDI0_N|
|I2C0_SCL|	185|	186|	GBE_MDI0_P|
|I2C0_SDA|	187|	188|	GBE_LED_LINK|
|I2C1_SCL|	189|	190|	GBE_MDI1_N|
|I2C1_SDA|	191|	192|	GBE_MDI1_P|
|I2S0_DOUT|	193|	194|	GBE_LED_ACT|
|I2S1_SDI0_M0/PCIE_30X1_0_RST|	195|	196|	GBE_MDI2_N|
|I2S1_LRCK_M0/PCIE_30X1_1_RST|	197|	198|	GBE_MDI2_P|
|I2S0_SCLK/PCIE_30X1_1_WAKE|	199|	200|	GND_54|
|GND_55|	201|	202|	GBE_MDI3_N|
|UART1_TXD|	203|	204|	GBE_MDI3_P|
|UART1_RXD|	205|	206|	GPIO07/GPIO3_A0/PWM10|
|UART1_RTS|	207|	208|	GPIO08/GPIO1_C6/PWM15_IR|
|UART1_CTS|	209|	210|	32KOUT|
|I2S1_MCLK_M0/PCIE30X1_1_CLKREQN_M1|211|212|GPIO10/GPIO4_A3/PCIE_30X1_0_CLKREQ|
|CAM_I2C_SCL|	213|	214|	RECOVERY_KEY|
|CAM_I2C_SDA|	215|	216|	GPIO11/GPIO3_B0/MIPI_CAM3_CLKOUT|
|GND_56|	217|	218|	GPIO12/I2S2_MCLK_M1/MIPI_CAM3_PDN|
|SDMMC_DAT0|	219|	220|	I2S1_DOUT|
|SDMMC_DAT1|	221|	222|	I2S1_DIN|
|SDMMC_DAT2|	223|	224|	I2S1_FS|
|SDMMC_DAT3|	225|	226|	I2S1_SCLK|
|SDMMC_CMD|	227|	228|	GPIO08|
|SDMMC_CLK|	229|	230|	GPIO14|
|GND_57|	231|	232|	I2C2_SCL|
|SHUTDOWN_REQ|	233|234|	I2C2_SDA|
|PMIC_BBAT|	235|	236|	UART2_TXD|
|POWER_EN|	237|	238|	UART2_RXD|
|SYS_RESET|	239|	240|	SLEEP/WAKE
|GND|	241|	242|	GND|
|GND|	243|	244|	GND|
|GND|	245|	246|	GND|
|GND|	247|	248|	GND|
|GND|	249|	250|	GND|
|VDD_IN|	251|	252|	VDD_IN|
|VDD_IN|	253|	254|	VDD_IN|
|VDD_IN|	255|	256|	VDD_IN|
|VDD_IN|	257|	258|	VDD_IN|
|VDD_IN|	259|	260|	VDD_IN  |

</details>


## Introducción del producto: AIM-IO {#aim-io}

**AIM-IO** es una placa IO de la serie ArmSoM AIM, con unas dimensiones de 100x80x29 mm, y también es compatible con los módulos Jetson Nano core actuales. Es una mini computadora con IA diseñada para creadores, estudiantes y desarrolladores, capaz de implementar rápidamente la tecnología de IA en varios dispositivos inteligentes.

<span id="aim-io-doc-section-1" className="armsom-section-anchor" />

## Hardware AIM-IO {#aim-io-hardware}

### Interfaz de hardware {#aim-io-hardware-interface}

![AIM-IO](/img/aim/aim-io.png)

<div className="armsom-image-caption">AIM-IO</div>


:::tip

La placa AIM-IO funciona con 12V CC.

:::

### Especificaciones de hardware {#aim-io-hardware-spec}

La placa AIM-IO es una placa complementaria para los módulos AIM diseñada para ayudar a los desarrolladores que utilizan módulos AIM a completar el desarrollo de sistemas y placas integradas. En comparación con el Jetson Nano Developer Kit (B01), la placa AIM-IO es del mismo tamaño pero agrega 2 MIPI interfaces CSI, 1 M.2 interfaz Key-E y 1 MIPI interfaz DSI.

* 1x DisplayPort
* 1x HDMI-fuera
* 4x USB 3.0 Tipo A
* Ethernet Gigabit
* GPIO: 40-Encabezado de expansión de PIN
* POE: 5 V Alimentación a través de Ethernet
* Conector de alimentación: conector DC Barrel para entrada de alimentación 12V
* Expansión: M.2 (tecla E, PCIe/USB/SDIO/UART), microSD
* MIPI DSI: 1x 4 carriles MIPI DSI hasta 4K@60fps (x4)
* MIPI CSI0/1: 2x 2 carriles MIPI CSI, máximo 2.5Gbps por carril.
* MIPI CSI2/3: 1x 4 carriles MIPI CSI, máximo 2.5Gbps por carril.
* Actualización de firmware y modo de dispositivo mediante USB Type-C
* Dimensiones: 100 x 80 x 29 mm (3.94 x 3.15 x 1.14 pulgadas)
* Peso: 78.4g

### Definición de PIN {#aim-io-pin-definition}

<details id="board-40pin">
    <summary>
       AIM7 40-Conector PIN
    </summary>


![ArmSoM AIM7 40Pin](/img/board-pinouts/aim7-40pin.svg)

[Abrir pinout de tamaño completo](/img/board-pinouts/aim7-40pin.svg)

Comprobado con el esquema AIM-IO V1.1. Los números en el diagrama son pines físicos. NC significa no conectado; DNP significa no poblado. Las funciones alternativas requieren una configuración del sistema coincidente; Los números GPIO heredados no son desplazamientos de línea Linux gpiochip. El pin 15 es GPIO3_B0; pin 31 es GPIO3_B4.

<div className='gpio_style'>

| GPIO número (heredado) | Función | Pin físico | Pin físico | Función | GPIO número (heredado) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| — | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V | — |
| 20 | UART0_RX_M0 / I2C4_SDA_M2 / PWM2_M0 / GPIO0_C4 | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V | — |
| 21 | UART0_TX_M0 / I2C4_SCL_M2 / PWM4_M0 / I2S1_SDI0_M1 / GPIO0_C5 | <div className='green'>5</div> | <div className='black'>6</div> | GND | — |
| 128 | SPI0_MISO_M1 / UART9_RTSN_M1 / I2S1_MCLK_M0 / GPIO4_A0 | <div className='green'>7</div> | <div className='green'>8</div> | SPDIF0_TX_M0 / I2C5_SCL_M3 / UART1_TX_M1 / GPIO1_B6 | 46 |
| — | GND | <div className='black'>9</div> | <div className='green'>10</div> | PWM13_M2 / I2C5_SDA_M3 / UART1_RX_M1 / GPIO1_B7 | 47 |
| 62 | PWM14_M2 / I2C8_SCL_M2 / UART1_RTSN_M1 / GPIO1_D6 | <div className='green'>11</div> | <div className='green'>12</div> | SPI0_MOSI_M1 / UART9_CTSN_M1 / I2S1_SCLK_M0 / GPIO4_A1 | 129 |
| 58 | SPI1_CLK_M2 / UART4_TX_M0 / PWM0_M1 / I2C1_SCL_M4 / I2S0_SDO3 / I2S0_SDI2 / GPIO1_D2 | <div className='green'>13</div> | <div className='black'>14</div> | GND | — |
| 104 | GPIO3_B0 / PWM9_M0 / MIPI_CAM3_CLKOUT | <div className='green'>15</div> | <div className='green'>16</div> | GPIO1_D5 / SPI1_CS1_M2 / PDM0_SDI0_M0 | 61 |
| — | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | SPI1_CS0_M2 / UART4_RX_M0 / PWM1_M1 / I2C1_SDA_M4 / PDM0_SDI3_M0 / I2S0_SDI1 / GPIO1_D3 | 59 |
| 42 | SPI0_MOSI_M2 / PCIE30X4_PERSTN_M3 / UART4_RX_M2 / PDM1_SDI3_M1 / GPIO1_B2 | <div className='green'>19</div> | <div className='black'>20</div> | GND | — |
| 41 | SPI0_MISO_M2 / PCIE30X4_WAKEN_M3 / PDM1_SDI2_M1 / GPIO1_B1 | <div className='green'>21</div> | <div className='green'>22</div> | SPI1_MISO_M2 / UART6_TX_M2 / I2C7_SCL_M0 / I2S0_SDO1 / GPIO1_D0 | 56 |
| 43 | SPI0_CLK_M2 / SATA0_ACT_LED_M1 / PCIE30X1_0_WAKEN_M2 / PDM1_CLK1_M1 / UART4_TX_M2 / GPIO1_B3 | <div className='green'>23</div> | <div className='green'>24</div> | SPI0_CS0_M2 / PCIE30X1_0_PERSTN_M2 / PDM1_CLK0_M1 / UART7_RX_M2 / GPIO1_B4 | 44 |
| — | GND | <div className='black'>25</div> | <div className='green'>26</div> | GPIO1_B5 / UART7_TX_M2 / SPI0_CS1_M2 | 45 |
| 16 | I2C2_SDA_M0 / CAN0_RX_M0 / SPI0_MOSI_M0 / PWM1_M0 / GPIO0_C0 | <div className='green'>27</div> | <div className='green'>28</div> | GPIO0_B7 / CAN0_TX_M0 / SPI0_CS1_M0 / I2C2_SCL_M0 / PWM0_M0 | 15 |
| 103 | PWM8_M0 / GPIO3_A7 | <div className='green'>29</div> | <div className='black'>30</div> | GND | — |
| 108 | GPIO3_B4 / I2S2_MCLK_M1 / MIPI_CAM3_PDN | <div className='green'>31</div> | <div className='green'>32</div> | GPIO3_A0 / PWM10_M0 / SPI4_MISO_M1 / I2C6_SDA_M4 / I2S3_MCLK | 96 |
| 105 | UART2_TX_M2 / PWM2_M1 / GPIO3_B1 | <div className='green'>33</div> | <div className='black'>34</div> | GND | — |
| 130 | I2S1_LRCK_M0 / SPI0_CLK_M1 / GPIO4_A2 | <div className='green'>35</div> | <div className='green'>36</div> | GPIO1_D7 / I2C8_SDA_M2 / UART1_CTSN_M1 | 63 |
| 57 | UART6_RX_M2 / I2C7_SDA_M0 / GPIO1_D1 / SPI1_MOSI_M2 | <div className='green'>37</div> | <div className='green'>38</div> | GPIO4_A5 / UART3_TX_M2 / I2C3_SDA_M2 / I2S1_SDI0_M0 | 133 |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | GPIO4_B1 / SPI0_CS1_M1 / UART8_RX_M0 / I2C6_SCL_M3 / I2S1_SDO0_M0 | 137 |

</div>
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
            <h2>AIM7 núcleo</h2>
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
            <h2>AIM7 arranque</h2>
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

### Imágenes oficiales   {#official-images}

ArmSoM proporciona las siguientes imágenes oficiales del sistema. Seleccione la carpeta del producto y la versión de la imagen correspondientes en la unidad compartida.

Los siguientes sistemas han sido probados y verificados oficialmente por ArmSoM:  

Enlace de descarga:
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Enlace de Google Drive</span>
</a>

| logotipo  | Descripción  | Descargar|
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 para AIM7:** <br/>Debian 12 (Ratón de biblioteca) imágenes del sistema. Abra la carpeta del producto correspondiente en la unidad compartida; Las versiones disponibles y las variantes de escritorio se enumeran allí. | [Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS para AIM7:** <br/>Ubuntu 22.04 Imágenes del sistema LTS (Jammy Jellyfish). Seleccione la imagen correspondiente en la carpeta del producto en la unidad compartida. | [Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Sistemas de terceros   {#third-party-systems}

| logotipo  | Descripción  | Descargar|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian para AIM7:** <br/>  Armbian es un marco de compilación informática que permite a los usuarios crear imágenes listas para usar con núcleos funcionales en configuraciones de espacio de usuario variables para varias computadoras de placa única. Proporciona varias imágenes prediseñadas para algunas placas compatibles. Suelen tener sabores Debian o Ubuntu. | [imagen armbiana](https://armbian.com/boards/armsom-aim7-io) |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **ubuntu-rockchip para AIM7:** <br/> Este proyecto tiene como objetivo proporcionar una experiencia Ubuntu predeterminada para dispositivos Rockchip RK3588. Comience hoy con una imagen de servidor o escritorio Ubuntu para un entorno familiar. | [ubuntu-rockchip](https://github.com/Joshua-Riek/ubuntu-rockchip/releases) |

### AIM7 Recursos de hardware  {#aim7-hardware-resources}

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>AIM7 Recursos de hardware</span>
</a>

<br/>

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>AIM7 SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>AIM7 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>AIM7 SMD</h2>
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

<span id="aim-io-doc-section-2" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## AIM7 Manual de usuario {#aim-io-user-manual}

El manual del usuario de AIM-IO ayuda a los usuarios a comprender el uso básico de los productos AIM y los preparativos necesarios para comenzar con su ArmSoM-AIM 🚀.

<span id="aim-io-doc-section-3" className="armsom-section-anchor" />

### Empezando {#aim-io-getting-started}

#### Preparación de herramientas {#aim-io-tools-preparation}

Prepare la fuente de alimentación y elija la memoria eMMC integrada o una microSD para el arranque. El resto del equipo depende del uso previsto.

| Uso | Qué preparar |
| --- | --- |
| Alimentar el kit | AIM7 + AIM-IO V1.1 y una fuente de alimentación (12 V DC, 2–3 A) con clavija cilíndrica de 5,5 mm de diámetro exterior y 2,0 mm de diámetro interior. |
| Grabar la memoria eMMC integrada | Conecte el puerto USB-C de AIM-IO al ordenador con un cable USB-C de datos. Mantenga la placa alimentada durante la grabación. |
| Arrancar desde microSD | Una tarjeta microSD (TF) de al menos 8 GB, de clase 10 o superior, y un lector de tarjetas. |
| Escritorio local | Monitor con HDMI o DisplayPort, cable de vídeo compatible, teclado y ratón. |
| Acceso remoto por SSH | Configure el nombre del equipo, la cuenta de usuario, la red y SSH durante la instalación inicial. Para la conexión por cable, prepare un cable Ethernet. |
| Cámara | [IMX219](#aim-io-csi-imx219) / [ArmSoM Camera Module 1](./armsom-camera-module1) (OV13850) / [SC132GS](#aim-io-sc132gs) |
| Pantalla MIPI | [Display 10 HD](./armsom-display-10-hd) |

ArmSoM ha probado estas tarjetas SanDisk: microSD de 32 GB para desarrollo, tarjetas de 32 GB para cámaras de salpicadero o vigilancia para uso continuo, 8 GB de clase 10 y microSDXC de 128 GB de clase 10 (48 MB/s).

#### Fuente de alimentación {#aim-io-power-supply}

Conecte la fuente al conector cilíndrico de AIM-IO. Para alimentar el módulo por separado, consulte la [alimentación del módulo](#module-power-supply).

#### Accesorios {#accessories}

<div class="cards cards--two-column">
<a href="./armsom-display-7-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/display-7-hd.webp')} alt="Display 7 HD" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Display 7 HD</h2>
        <p>Pantalla táctil MIPI DSI de 7 pulgadas.</p>
    </div>
</div>
</a>

<a href="./armsom-display-10-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/display-10-hd.webp')} alt="Display 10 HD" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Display 10 HD</h2>
        <p>Pantalla táctil MIPI DSI de 10,1 pulgadas.</p>
    </div>
</div>
</a>

<a href="./armsom-camera-module1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/camera-module1.webp')} alt="Camera Module 1" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Camera Module 1</h2>
        <p>Módulo de cámara OV13850 con interfaz MIPI CSI-2.</p>
    </div>
</div>
</a>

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

<a href="./sige-active-cooling-kit#aim7" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/heatsinks/aim7-front-optimized.webp')} alt="Kit de refrigeración activa ArmSoM · AIM7" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Kit de refrigeración activa ArmSoM</h2>
        <p>Kit de disipador y ventilador para AIM7.</p>
    </div>
</div>
</a>
</div>

<span id="aim-io-doc-section-4" className="armsom-section-anchor" />

### Opciones de grabación {#aim-io-image-burning-options}

<FlashOptions model="aim7" />

Las imágenes del sistema de la serie ArmSoM incluyen varios sistemas de archivos raíz y usted puede elegir la imagen adecuada a sus necesidades.

:::info
información
La imagen del sistema incluye el kernel Linux, programas básicos, etc., que son esenciales para ejecutar los productos de la serie ArmSoM. Por lo tanto, necesitamos instalar la imagen antes de operar el producto.

:::

#### Obtención de la imagen del sistema {#aim-io-obtaining-the-system-image}

Visite la página de introducción de recursos de Google Drive para obtener la imagen del sistema: [Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)

:::tip
1. El nombre de usuario/contraseña predeterminado para las imágenes oficiales es armsom/armsom o root/root.
2. Ubuntu, Armbian y OpenWrt ofrecen más opciones para los entusiastas del código abierto proporcionadas por ArmSoM.

:::

#### Quemando sistemas Ubuntu, Armbian o OpenWrt {#aim-io-burning-ubuntu-armbian-or-openwrt-systems}

<span id="flash-community-sd" className="armsom-section-anchor" />

##### Grabar la imagen en una microSD con un lector de tarjetas {#aim-io-using-a-card-reader-to-burn-to-microsd}

**Uso de Etcher para escribir la imagen del sistema operativo en microSD**

Este método es adecuado para escribir el sistema en una tarjeta SD y está disponible en los sistemas operativos Windows, macOS y Linux x64.

:::tip
Preparación de consejos
1. Una tarjeta microSD
2. Un lector de tarjetas SD
3. Descargue la imagen del sistema Ubuntu / Armbian / OpenWrt correspondiente
4. Inserta la tarjeta SD en el lector SD y conéctala al puerto USB de tu computadora

:::

**Uso de Etcher para escribir la imagen del sistema operativo en microSD**

1. Descargue balenaEtcher desde [sitio web de balena](https://etcher.balena.io/), seleccionando la versión para su sistema operativo host. La versión Linux está en formato AppImage.
2. Inserte la tarjeta microSD en el lector microSD.
3. Abra la ventana de Etcher, seleccione "Flash desde archivo" y busque la imagen descargada. Haga doble clic para seleccionarlo.

![balenaEtcher-flash-from-file](/img/tools/balenaEtcher-flash-from-file.png)

<div className="armsom-image-caption">balenaEtcher-flash-desde-archivo</div>


4. Haga clic en "Seleccionar destino" para elegir la tarjeta microSD en la que desea grabar.
5. Haga clic en "Flash" y espere a que se complete el proceso; esto puede llevar algún tiempo.
6. Tras la grabación exitosa, verá un mensaje de confirmación.

![balenaEtcher-flash-success](/img/tools/balenaEtcher-flash-success.png)

<div className="armsom-image-caption">balenaEtcher-flash-éxito</div>


:::tip
 si falla el flasheo
1. En Windows, el proceso de grabación de imágenes debe ser "Ejecutar como administrador". Es posible que algunos usuarios de Linux necesiten utilizar el `chmod` comando para hacerlo ejecutable.
2. Si falla la escritura de la imagen, inténtelo de nuevo.

:::

**Uso de Win32DiskImager para escribir la imagen del sistema operativo en microSD**

1. [Descargar](https://win32diskimager.org/) la herramienta Win32DiskImager.
2. Abra Win32DiskImager.
3. Haga clic en el icono de la carpeta y seleccione la imagen que desea escribir.
4. Después de completar los pasos anteriores, haz clic en el botón "Escribir" para comenzar a escribir la imagen y espera a que finalice el proceso.

<span id="flash-community-emmc" className="armsom-section-anchor" />

##### Grabar la imagen en eMMC por USB {#aim-io-using-usb-cable-to-burn-to-emmc}

###### Adquisición e Instalación de Herramientas {#aim-io-tool-acquisition-and-installation}

Grabar la imagen a eMMC requiere la herramienta de grabación RKDevTool y RK Driver Assistant (Asistente del controlador).

Haga clic en el enlace: [Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)

![baidu-flash-tool](/img/general-tutorial/baidu-flash-tool.jpeg)

<div className="armsom-image-caption">herramienta-baidu-flash</div>


###### Instalación del asistente del conductor {#aim-io-installing-driver-assistant}

Descomprima el paquete de software Driver Assistant y haga doble clic en DriverInstall.exe para ingresar a la interfaz de instalación del controlador.

Haga clic en "Instalación del controlador" para iniciar la instalación. Si no está seguro de si ya está instalada una versión anterior del controlador, primero haga clic en "Desinstalar controlador" para eliminarla y luego haga clic en "Instalar controlador".

![Instalación de Driver Assistant](/img/general-tutorial/install-driver-assitant.png)

<div className="armsom-image-caption">asistente de instalación del controlador</div>


###### Instalación de RKDevTool {#aim-io-installing-rkdevtool}

RKDevTool es una herramienta de grabación USB dedicada para productos Rockchip en la plataforma Windows, que le permite descargar la imagen del sistema al producto a través de USB.

Después de descomprimir el paquete, se puede utilizar sin instalación; haga doble clic en RKDevTool.exe para acceder a la interfaz del software.

El software tiene tres secciones principales: descargar la imagen (para grabar la imagen según la dirección), actualizar el firmware y funciones avanzadas.

###### Modo Maskrom/Loader para grabar imágenes {#aim-io-maskromloader-mode-for-image-burning}

Este modo es adecuado para productos a los que no se les ha quemado el sistema o donde el sistema quemado está dañado y no puede ejecutarse. **(Aplicable a todas las situaciones)**.

Abrimos la herramienta de grabación RKDevTool y configuramos el producto para que entre en modo de grabación.

```
Please refer to the product-related instructions for operations; the methods to enter Maskrom mode are generally similar across different products.

1. Prepare a Type-C cable for image burning.
2. Disconnect all possible power connections to the product, such as power cables, USB cables, etc.
3. Connect one end of the Type-C cable to the product's OTG interface and the other end to your computer's USB port, then open the RKDevTool software.
4. Short the 10 and 11 pins on the 12-pin interface (as shown) to enter loader mode, then power the product using DC.
5. Wait for the software to prompt that a MASKROM/LOADER device has been found (as shown below), then you can release the button.
6. If it does not succeed, repeat steps 2-5.
```

Poner en cortocircuito los pines 10 y 11 para ingresar al modo cargador.
![aimio-recovery](/img/aim/aimio-recovery.png)

<div className="armsom-image-caption">recuperación-aimio</div>


Mantenga presionado el botón Maskrom en el aim7 para ingresar al modo Maskrom.

![aimio-maskrom](/img/aim/aimio-maskrom.png)

<div className="armsom-image-caption">aimio-maskrom</div>


Comience a quemar el sistema.

![rkdevtool-install-emmc](/img/general-tutorial/rkdevtool-install-emmc.png)

<div className="armsom-image-caption">rkdevtool-instalar-emmc</div>


1. Seleccione la opción "Descargar imagen".
2. Confirme que la placa ha entrado en modo Maskrom.
3. Haga clic en la celda en blanco para seleccionar los archivos MiniLoaderAll e Imagen que desea utilizar; el MiniLoaderAll y la imagen correspondientes se almacenan en Google Drive.
4. En la opción "Almacenamiento", seleccione el medio de destino eMMC, seleccione "Forzar escritura por dirección" y luego haga clic en "Ejecutar".
5. Espere a que se complete la escritura, después de lo cual el dispositivo se reiniciará automáticamente, como se muestra en el lado derecho de la imagen con "Descargar imagen OK".

#### Sistema Debian ardiente {#aim-io-burning-debian-system}

##### Usar un lector de tarjetas para grabar en microSD {#aim-io-using-a-card-reader-to-burn-to-microsd-1}

###### Instalación de SDDiskTool {#aim-io-installing-sddisktool}

Grabar la imagen a microSD requiere usar la herramienta de grabación SDDiskTool_version.exe.

Haga clic en el enlace: [Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)

![baidu-SDDiskTool](/img/general-tutorial/baidu-sd-disk-tool.png)

<div className="armsom-image-caption">baidu-SDDiskTool</div>


Después de descomprimir el paquete, puedes usarlo sin instalación; haga doble clic en SD_Firmware_Tool.exe para acceder a la interfaz del software.

###### Quemar la imagen {#aim-io-burning-the-image}

Abra el archivo ejecutable SDDiskTool (SD_Firmware_Tool.exe) e inserte la tarjeta SD.

Primero, seleccione la tarjeta SD correcta para grabar, luego configure el modo de función en "Arranque SD", seleccione la imagen para grabar y finalmente haga clic en "Iniciar" para crear la imagen grabada en la tarjeta SD.

![SDDiskTool](/img/general-tutorial/sd-disk-tool.png)

<div className="armsom-image-caption">SDDiskTool</div>


Tenga paciencia mientras se quema la tarjeta SD. Si la imagen es grande, el tiempo de grabación aumentará en consecuencia.

:::tip
recordatorio de propina
1. Al hacer clic en "Crear" ocasionalmente puede aparecer un error que indica que no se puede grabar; puede cerrar la ventana de error e intentar comenzar a crear nuevamente. Si aún no funciona, intenta formatear la tarjeta SD.
2. Es necesario extraer el firmware descargado de Google Drive antes de cargarlo. En PC con Windows, la herramienta debe ejecutarse con privilegios de administrador para ejecutarse.

:::

##### Usando el cable USB para grabar en eMMC {#aim-io-using-usb-cable-to-burn-to-emmc-1}

Abrimos la herramienta de grabación RKDevTool y configuramos el producto para que entre en modo de grabación.

```
1. Prepare a Type-C cable for image burning.
2. Disconnect all possible power connections to the product, such as power cables, USB cables, etc.
3. Connect one end of the Type-C cable to the product's OTG interface and the other end to your computer's USB port, then open the RKDevTool software.
4. Press and hold the Recovery button, then power the product using DC.
5. Wait for the software to prompt that a LOADER device has been found (as shown below), then you can release the button.
6. If it does not succeed, repeat steps 2-5.
```

![recovery-flash-tool](/img/general-tutorial/recovery-flash-update.png)

<div className="armsom-image-caption">herramienta-flash-de-recuperación</div>


![Herramienta de flasheo Maskrom](/img/general-tutorial/maskroot-flash-update.jpg)

<div className="armsom-image-caption">herramienta-flash-mascarilla</div>


El progreso parpadeante se mostrará a la derecha y, al finalizar, le indicará:
![rkdevtool-success](/img/tools/rkdevtool-success.png)

<div className="armsom-image-caption">rkdevtool-éxito</div>


:::tip
 Análisis de fallas en el flasheo
Si se produce un error "Download Boot Fail" durante el proceso de actualización, o si hay errores durante el proceso, como se muestra en la imagen, generalmente se debe a una mala conexión con el cable USB, cables de baja calidad o energía insuficiente del puerto USB de la computadora. Cambie el cable USB o el puerto USB de la computadora para solucionar el problema.

:::

¡Claro! Aquí está la traducción:

---

## Pruebas de interfaces y rendimiento {#interface-performance-tests}

<span id="aim-io-doc-section-5" className="armsom-section-anchor" />

### Uso de la interfaz {#aim-io-interface-usage}

**AIM5 (RK3576) y AIM7 (RK3588) comparten la placa portadora AIM-IO; utilice esta página para conexiones de interfaz y operación básica en cualquiera de los módulos.** Los ejemplos de salida utilizan AIM7 con oficial Debian 12 / Linux 6.1. Confirme los nombres de los dispositivos, los números GPIO y las superposiciones para su módulo e imagen.

#### 1. Puerto serie de depuración {#aim-io-1-debug-serial-port}

Conecte un adaptador serie USB a TTL al encabezado de depuración de la placa portadora como se muestra a continuación. Cruce RX/TX y conecte GND.

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![UART de depuración de AIM-IO con RX en el pin 3, TX en el pin 4 y GND en los pines 7, 9 y 11.](/img/aim/aim-io-debug-uart.svg)

<figcaption>Cuente de izquierda a derecha como en la foto. Conecte GND a uno de los pines 7, 9 u 11.</figcaption>
</figure>

Estos números se refieren al encabezado de depuración en la imagen, no al encabezado de pin 40.

:::tip
 Configuración del puerto serie

- Velocidad de transmisión: **1500000**
- Bits de datos: 8
- Bits de parada: 1
- Paridad: Ninguna
- Control de flujo: Ninguno

:::

Configure el terminal serie, luego encienda la placa para ver los registros de inicio e iniciar sesión.

| Nombre de usuario | Contraseña predeterminada |
| --- | --- |
| `root` | `root` |
| `armsom` | `armsom` |

#### 2. Puerto Ethernet {#aim-io-2-ethernet-port}

1. Primero, conecte un extremo del cable Ethernet al puerto Ethernet del ArmSoM-AIM y conecte el otro extremo a un enrutador, asegurándose de que la red funcione.
2. Después del inicio, el sistema asignará automáticamente una dirección IP a la tarjeta Ethernet a través de DHCP sin ninguna configuración adicional.
3. Para verificar la dirección IP en el sistema ArmSoM-AIM Linux, use el siguiente comando:

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host
       valid_lft forever preferred_lft forever
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether c2:ed:bc:48:3b:7a brd ff:ff:ff:ff:ff:ff
    inet 192.168.10.106/24 brd 192.168.10.255 scope global dynamic noprefixroute eth0
       valid_lft 86396sec preferred_lft 86396sec
    inet6 fe80::7351:88a9:9b4c:11be/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```

Después de que se inicia ArmSoM-AIM, hay tres formas de verificar la dirección IP:

- Conéctese a una pantalla HDMI, inicie sesión en el sistema y use el terminal para ingresar al `ip a` comando.
- Utilice el terminal del puerto serie de depuración para ingresar al `ip a` comando para verificar la dirección IP.
- Si no hay un puerto serie de depuración o una pantalla HDMI, puede verificar la dirección IP de ArmSoM-AIM a través de la interfaz de administración del enrutador. Sin embargo, este método a menudo no muestra la dirección IP del ArmSoM-AIM. Si no está visible, siga estos pasos de solución de problemas:
    - Primero, verifique si el sistema Linux se ha iniciado correctamente. Si el LED verde del ArmSoM-AIM está fijo, generalmente indica un arranque normal. Si solo está encendido el LED rojo, el sistema no se ha iniciado correctamente.
    - Asegúrese de que el cable Ethernet esté bien conectado o pruebe con un cable diferente.
    - Pruebe con otro enrutador, ya que muchos problemas surgen porque los enrutadores no asignan direcciones IP correctamente o las asignan pero no las muestran en la interfaz de administración.
    - Si no hay un enrutador alternativo disponible, conecte una pantalla HDMI o use el puerto serie de depuración para verificar la dirección IP.

:::tip

Es importante tener en cuenta que el ArmSoM-AIM asigna automáticamente una dirección IP a través de DHCP sin necesidad de configuración.

:::

4. Utilice el `ping` comando para verificar la conectividad de la red.

El comando para probar la conectividad de la red es el siguiente. Puedes interrumpir el `ping` comando usando el atajo Ctrl+C:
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

#### 3. M.2 Tecla E (Wi-Fi / Bluetooth) {#aim-io-3-m2-key-e-wi-fi--bluetooth}

AIM-IO proporciona una ranura M.2 Key E. El siguiente ejemplo utiliza la prueba **Intel AX200**: Wi-Fi usa PCIe, mientras que Bluetooth usa USB. Instale la tarjeta y conecte sus antenas antes de encender la placa.

##### Identificar el AX200 {#aim-io-identify-the-ax200}

```bash
armsom@armsom:~$ lspci -nnk -s 01:00.0
```

Salida recogida del tablero:

```text
01:00.0 Network controller [0280]: Intel Corporation Wi-Fi 6 AX200 [8086:2723] (rev 1a)
        Subsystem: Intel Corporation Wi-Fi 6 AX200NGW [8086:0084]
        Kernel driver in use: iwlwifi
        Kernel modules: iwlwifi
```

uso `lspci -nn` para encontrar primero la dirección PCIe real. `Kernel driver in use: iwlwifi` confirma que el conductor está obligado. Si el registro informa `no suitable firmware found`, comprueba que la imagen contiene `/lib/firmware/iwlwifi-cc-a0-72.ucode`.

##### Usar wifi {#aim-io-use-wi-fi}

1. Inicie NetworkManager, habilite Wi-Fi y verifique el nombre de la interfaz inalámbrica (`wlp1s0` en este ejemplo):

```bash
armsom@armsom:~$ sudo systemctl start NetworkManager
armsom@armsom:~$ sudo nmcli radio wifi on
armsom@armsom:~$ nmcli device status
```

2. Escanee y enumere redes Wi-Fi cercanas:

```bash
armsom@armsom:~$ sudo nmcli device wifi list ifname wlp1s0 --rescan yes
```

3. Conéctese a una red e ingrese la contraseña cuando se le solicite:

```bash
armsom@armsom:~$ sudo nmcli --ask device wifi connect 'YourWiFiName' ifname wlp1s0
```

NetworkManager guarda una conexión exitosa y se vuelve a conectar en inicios posteriores. Verifique el estado de la conexión:

```bash
armsom@armsom:~$ nmcli -f DEVICE,TYPE,STATE device
```

Extracto del tablero:

```text
DEVICE          TYPE      STATE
wlp1s0          wifi      connected
```

4. Desconecta la conexión Wi-Fi actual:

```bash
armsom@armsom:~$ sudo nmcli device disconnect wlp1s0
```

##### Usar Bluetooth {#aim-io-use-bluetooth}

```bash
armsom@armsom:~$ lsusb -d 8087:0029
armsom@armsom:~$ bluetoothctl show
```

Extracto del tablero:

```text
Bus 004 Device 002: ID 8087:0029 Intel Corp. AX200 Bluetooth
Controller 38:7A:0E:75:1A:15 (public)
        Name: armsom
        Alias: armsom
        Class: 0x007c0000
        Powered: yes
```

Coloque el dispositivo de destino en modo de descubrimiento/emparejamiento y luego use `bluetoothctl`. Reemplace la dirección de ejemplo con la dirección encontrada durante el escaneo:

```text
armsom@armsom:~$ bluetoothctl
[bluetooth]# power on
[bluetooth]# agent on
[bluetooth]# default-agent
[bluetooth]# scan on
[bluetooth]# pair AA:BB:CC:DD:EE:FF
[bluetooth]# trust AA:BB:CC:DD:EE:FF
[bluetooth]# connect AA:BB:CC:DD:EE:FF
[bluetooth]# scan off
[bluetooth]# quit
```

#### 4. HDMI {#aim-io-4-hdmi}

| modelo | AIM7 | AIM5  |
| ----- | ----- | ------ |
| Resolución | 8Kp60 | 4Kp120 |

1. Utilice un cable HDMI para conectar el ArmSoM-AIM a una pantalla HDMI.
2. Si la pantalla HDMI muestra una imagen después de que se inicia el sistema Linux, la interfaz HDMI está funcionando correctamente.

:::tip

Tenga en cuenta que muchas computadoras portátiles tienen puertos HDMI que solo admiten la funcionalidad de salida. Esto significa que no pueden mostrar la salida HDMI de otros dispositivos en sus pantallas. Al intentar conectar el puerto HDMI de la placa de desarrollo al puerto HDMI de una computadora portátil, confirme si su computadora portátil admite la funcionalidad de entrada HDMI. Si no se muestra ninguna pantalla, primero verifique si la versión del sistema incluye un entorno de escritorio, ya que las versiones del servidor solo muestran el terminal.

:::

#### 5. DP (DisplayPort) {#aim-io-5-dp-displayport}

| modelo | AIM7 | AIM5  |
| ----- | ----- | ------ |
| Resolución | 4Kp60 | 4Kp60 |

1. Utilice un cable DP para conectar el ArmSoM-AIM a una pantalla DP.
2. Si la pantalla DP genera una imagen después de que se inicia el sistema Linux, la interfaz DP está funcionando correctamente.

#### 6. USB {#aim-io-6-usb}

AIM-IO proporciona cuatro puertos USB 3.0 tipo A para teclados, ratones, unidades USB y cámaras UVC.

##### Teclado, mouse y velocidad USB {#aim-io-keyboard-mouse-and-usb-speed}

Conecte un teclado o mouse para usarlo en el escritorio. Inspeccione la topología USB con:

```bash
armsom@armsom:~$ lsusb -t
```

Extracto del tablero:

```text
/:  Bus 03.Port 1: Dev 1, Class=root_hub, Driver=xhci-hcd/1p, 5000M
    |__ Port 1: Dev 2, If 0, Class=Hub, Driver=hub/4p, 5000M
        |__ Port 4: Dev 3, If 0, Class=Mass Storage, Driver=usb-storage, 5000M
```

Verifique la velocidad en la línea del dispositivo real: `5000M` indica USB 3.0 para esta unidad; `480M` indica USB 2.0. Las velocidades más bajas son normales para teclados y ratones. La velocidad del concentrador raíz por sí sola no establece la velocidad del periférico.

##### USB Almacenamiento {#aim-io-usb-storage}

```bash
armsom@armsom:~$ lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS /dev/sda
```

Salida recogida del tablero:

```text
NAME    SIZE TYPE FSTYPE MOUNTPOINTS
sda    29.3G disk
└─sda1 29.3G part vfat
```

Confirme el dispositivo y la partición reales antes del montaje. Este ejemplo utiliza `/dev/sda1`:

```bash
armsom@armsom:~$ sudo mkdir -p /mnt/usb
armsom@armsom:~$ sudo mount /dev/sda1 /mnt/usb
armsom@armsom:~$ ls /mnt/usb
# Unmount before unplugging the drive.
armsom@armsom:~$ sudo umount /mnt/usb
```

##### USB Cámara {#aim-io-usb-camera}

Conecte una cámara USB compatible con UVC y localice su nodo y los formatos compatibles. No utilice un nodo de cámara MIPI para esta prueba.

```bash
armsom@armsom:~$ v4l2-ctl --list-devices
armsom@armsom:~$ v4l2-ctl -d /dev/videoX --list-formats-ext
```

Sustituye `/dev/videoX` por el nodo de captura UVC. En una imagen de escritorio también puedes previsualizar la cámara en Cheese.

En una sesión de escritorio, usa el siguiente comando para obtener una vista previa con decodificación por hardware. El ejemplo usa el nodo de captura `/dev/video40`.

```bash
gst-launch-1.0 v4l2src device=/dev/video40 \
  ! 'image/jpeg,width=1920,height=1080,framerate=30/1' \
  ! jpegparse ! mppjpegdec format=NV12 dma-feature=true \
  ! glimagesink sync=false
```

![usb-camera](/img/general-tutorial/usb-camera.webp)

<div className="armsom-image-caption">usb-camera</div>

##### USB Intermitente tipo C {#aim-io-usb-type-c-flashing}

El puerto tipo C de la placa portadora se conecta a una computadora para flashear en modo Loader/Maskrom. Ver [Opciones de grabación de imágenes](#aim-io-image-burning-options) en esta página. Alimente la placa a través de la entrada 12V DC descrita anteriormente.

#### 7. Tarjeta TF {#aim-io-7-tf-card}

Arranque desde eMMC, inserte una tarjeta TF/microSD e inspeccione su dispositivo y particiones. En el tablero probado, `/dev/mmcblk1` es la tarjeta TF y `/dev/mmcblk0` es eMMC; no los confundas.

```bash
armsom@armsom:~$ lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS /dev/mmcblk1
armsom@armsom:~$ cat /sys/class/block/mmcblk1/device/type
```

Salida recogida del tablero:

```text
NAME         SIZE TYPE FSTYPE MOUNTPOINTS
mmcblk1     29.1G disk
├─mmcblk1p1    8M part
├─mmcblk1p2  128M part ext2
└─mmcblk1p3   29G part ext4
SD
```

Esta tarjeta de ejemplo contiene una imagen del sistema; una tarjeta de datos puede tener diferentes particiones. Seleccione una partición con un sistema de archivos de `lsblk`. El siguiente ejemplo monta la tercera partición de solo lectura:

```bash
armsom@armsom:~$ sudo mkdir -p /mnt/tfcard
armsom@armsom:~$ sudo mount -o ro /dev/mmcblk1p3 /mnt/tfcard
armsom@armsom:~$ ls /mnt/tfcard
armsom@armsom:~$ sudo umount /mnt/tfcard
```

#### 8. RTC {#aim-io-8-rtc}

El AIM7 probado utiliza un RTC compatible con HYM8563 en `i2c4`. Conecte la batería de respaldo RTC y confirme el registro del dispositivo:

```bash
armsom@armsom:~$ cat /sys/class/rtc/rtc0/name
armsom@armsom:~$ dmesg | grep rtc-hym8563
```

Extracto del tablero:

```text
rtc-hym8563 4-0051
[    2.149494] rtc-hym8563 4-0051: rtc information is valid
[    2.156470] rtc-hym8563 4-0051: registered as rtc0
```

Verifique que la hora del sistema sea correcta antes de escribirla en el RTC:

```bash
armsom@armsom:~$ date
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
armsom@armsom:~$ sudo poweroff
```

Deje la batería del RTC conectada y desconecte solo la alimentación principal. Encienda nuevamente después de unos minutos y use `hwclock -r -f /dev/rtc0` para comprobar que el tiempo ha avanzado. Desconectar la batería de respaldo no prueba el cronometraje respaldado por batería.

#### 9. MIPI-CSI {#aim-io-9-mipi-csi}

| Puerto | Módulo de cámara | Resolución y frecuencia de fotogramas del sensor |
| --- | --- | --- |
| CAM0 (J13) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#aim-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recorte)<br/>640×480 @ 30 fps |
| CAM0 (J13) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#aim-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recorte)<br/>640×480 @ 30 fps |
| CAM1 (J49) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#aim-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recorte)<br/>640×480 @ 30 fps |
| CAM1 (J49) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#aim-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recorte)<br/>640×480 @ 30 fps |
| CAM2 (J12) | [ArmSoM Camera Module 1 (OV13850)](#aim-io-ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| CAM2 (J12) | [SC132GS (DC132, color)](#aim-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |
| CAM3 (J24) | [ArmSoM Camera Module 1 (OV13850)](#aim-io-ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| CAM3 (J24) | [SC132GS (DC132, color)](#aim-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |

:::caution Atención

- **Desconecta la alimentación antes de conectar o retirar el cable plano.** Elija el overlay según la dirección I²C real del IMX219. Algunos módulos ArmSoM también usan `0x10`.
- No reutilice estas señales de cámara como GPIO.
  - J12 · RESET → J41.11, STROBE / PWDN → M.2 Key E ALERT#
  - J24 · RESET → J41.36, STROBE / PWDN → J41.15

:::

<span id="aim-io-camera-ports-and-overlays" className="armsom-section-anchor" />

**Activar la cámara desde la línea de comandos (todos los sistemas)**

En el archivo de arranque, quita el `#` inicial de la línea del puerto y el módulo conectados. Comenta las demás líneas de cámara de ese puerto.

```bash
sudo nano /boot/uEnv/uEnvarmsom-aim7-io.txt
```

```ini
# CAM0 (J13)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-raspberry-pi-camera-module-v2-imx219-j13-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-armsom-camera-module2-imx219-j13-overlay.dtbo

# CAM1 (J49)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-raspberry-pi-camera-module-v2-imx219-j49-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-armsom-camera-module2-imx219-j49-overlay.dtbo

# CAM2 (J12)
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-camera-ov13850-cs2-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-camera-sc132gs-cs2-overlay.dtbo

# CAM3 (J24)
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-camera-ov13850-cs3-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-camera-sc132gs-cs3-overlay.dtbo
```

**Menú gráfico · solo ArmSoM OS**

Ejecute `sudo armsom-overlay` en una terminal. Use ↑/↓ y la barra espaciadora para desmarcar el módulo anterior y seleccionar el nuevo en el mismo puerto. Pulse Esc, seleccione **OK** en **Review** y pulse Enter. Consulte la [guía de overlays](/advanced-manual/overlay#menu-config).

Después de guardar los cambios con cualquiera de los dos métodos, ejecute `sudo reboot`. Si falta el overlay, actualice el kernel y los archivos del árbol de dispositivos de la placa.

<span id="aim-io-check-sensor-ids" className="armsom-section-anchor" />

<span id="camera-list" className="armsom-section-anchor" />

**Identificar las cámaras y los nodos de vídeo**

```bash
armsom-camera list
```

Localice el nodo `/dev/videoN` por modelo y conector y úselo en los comandos siguientes.

<span id="aim-io-basic-commands-and-tools" className="armsom-section-anchor" />

<details>
<summary>Instalar las herramientas de captura si es necesario</summary>

Si el sistema no encuentra `gst-launch-1.0`, ejecute los siguientes comandos.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

Puede capturar fotos y vídeos en las ediciones de escritorio y Server. La vista previa requiere un escritorio. Pulse `Ctrl+C` para salir. Detenga todas las capturas antes de cambiar de modo.

##### CAM0 (J13) / CAM1 (J49) {#aim-io-csi-imx219}

###### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#aim-io-imx219-camera}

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

Dos IMX219 comparten un perfil. Añada `--all` a `set` y `reset` para cambiar ambas a la vez.

```bash
sudo armsom-camera set --camera imx219 --size 1920x1080 --fps 30 --all
armsom-camera status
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
| 1640×1232 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 1640x1232 --fps 30 --all` |
| 640×480 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 640x480 --fps 30 --all` |

**Restaurar el modo predeterminado**

```bash
sudo armsom-camera reset --camera imx219 --all
```

</details>

##### CAM2 (J12) / CAM3 (J24) {#aim-io-csi-ov13850-sc132gs}

###### ArmSoM Camera Module 1 (OV13850) {#aim-io-ov13850-camera}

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

Con dos OV13850 activas, use el modo predeterminado.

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

###### SC132GS (DC132) {#aim-io-sc132gs}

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
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=sc132gs.mp4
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
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=240 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs-120.jpg
```

**Grabar unos 10 segundos de vídeo H.264 (MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=1200 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=sc132gs-120.mp4
```

**Vista previa en el escritorio (tamaño de la ventana: 810×960)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videoscale ! video/x-raw,width=810,height=960 ! \
    videoconvert ! ximagesink sync=false
```

**Restaurar el modo predeterminado**

A 120 fps, los núcleos de alto rendimiento activan automáticamente el modo de máximo rendimiento. Tras la captura, cambie la frecuencia de fotogramas o ejecute `reset` para restaurar la política anterior.

```bash
sudo armsom-camera reset --camera sc132gs --all
```

</details>

<figure className="armsom-doc-figure">

![Vista previa de la cámara SC132GS en el escritorio de SiGE5](/img/general-tutorial/armsom-sc132gs.webp)

<figcaption>armsom-sc132gs</figcaption>
</figure>

##### Vista previa de cuatro cámaras simultáneamente {#aim-io-preview-four-cameras-simultaneously}

Este ejemplo usa IMX219 en J13 y J49 y OV13850 en J12 y J24. Active esos cuatro overlays y reinicie.

Descarga el [secuencia de comandos de vista previa de cuatro ventanas](/files/aim7-four-camera-preview.py) al tablero. En una terminal de escritorio local, ingrese su directorio y ejecute:

```bash
sudo apt-get install -y python3-gi gir1.2-gtk-3.0 gir1.2-gstreamer-1.0 gir1.2-gst-plugins-base-1.0
sudo systemctl restart rkaiq_3A.service
python3 aim7-four-camera-preview.py
```

El guión organiza cuatro ventanas iguales en una pantalla 1920×1080, con cámaras IMX219 en la parte superior y cámaras OV13850 debajo, preservando las relaciones de aspecto. La salida del ISP se escala a 640×480. Las tasas medidas fueron aproximadamente 15 FPS para IMX219 y 25 FPS para OV13850. prensa `Ctrl+C` para salir.

El guión utiliza `/dev/video53`, `/dev/video62`, `/dev/video44`, y `/dev/video71` a partir de esta AIM7 configuración de cuatro cámaras. En otras imágenes, identifique los nodos de salida del ISP correspondientes utilizando `armsom-camera list`, luego actualice la lista de cámaras cerca del comienzo del guión. Este ejemplo no ha sido verificado el AIM5.

Captura de pantalla de la prueba (cada imagen de la cámara giró 180° para corregir su orientación, con los títulos sin cambios; 1920×1080, comprimidos sin pérdidas):

![AIM7 simultaneous four-camera preview](/img/aim/aim7-four-camera-preview.webp)

<div className="armsom-image-caption">AIM7 vista previa simultánea de cuatro cámaras</div>

:::tip

En el escritorio de Debian 12 también puede seleccionar la cámara y el modo en Cheese y guvcview. Consulte [Aplicaciones de cámara de ArmSoM](/advanced-manual/armsom-camera).

:::

#### 10. MIPI DSI {#aim-io-10-mipi-dsi}

Ambos módulos conectan pantallas a través del puerto DSI MIPI de la placa portadora, utilizando sus propias superposiciones de panel. AIM5 usos `rk3576-armsom-aim5-display-800x1280-8hd-overlay.dtbo`, habilitado en `/boot/uEnv/uEnvarmsom-aim5-io.txt`. El siguiente ejemplo utiliza AIM7 y `rk3588-armsom-aim7-display-800x1280-8hd-overlay.dtbo`; debe coincidir con el panel real.

```bash
armsom@armsom:~$ ls /boot/dtb/overlay/rk3588-armsom-aim7-display-*.dtbo
armsom@armsom:~$ sudo nano /boot/uEnv/uEnvarmsom-aim7-io.txt
```

Habilite la línea correspondiente:

```ini
dtoverlay=/dtb/overlay/rk3588-armsom-aim7-display-800x1280-8hd-overlay.dtbo
```

Guarde y reinicie, luego inspeccione la conexión de la pantalla y los dispositivos de entrada táctil:

```bash
armsom@armsom:~$ ls /sys/class/drm/
armsom@armsom:~$ cat /sys/class/drm/card*-DSI-*/status
armsom@armsom:~$ cat /proc/bus/input/devices
```

La entrada táctil requiere un panel, un controlador y una superposición coincidentes.

#### 11. VENTILADOR {#aim-io-11-fan}

Conecte un ventilador al conector del ventilador de la placa portadora. El árbol de dispositivos oficial. `pwm-fan` El conductor lo ajusta según la temperatura. La numeración hwmon puede cambiar, así que ubique `pwmfan` primero:

```bash
armsom@armsom:~$ grep -H '^pwmfan$' /sys/class/hwmon/hwmon*/name
```

La placa probada utiliza `hwmon7`:

```bash
armsom@armsom:~$ cat /sys/class/hwmon/hwmon7/name
armsom@armsom:~$ cat /sys/class/hwmon/hwmon7/pwm1
```

```text
pwmfan
0
```

`pwm1` es un valor de control PWM de 0 a 255, no una lectura de RPM. Un valor de 0 a baja temperatura es normal.

#### 12. 40 PIN {#aim-io-12-40-pin}

El encabezado de pin 40 de AIM-IO expone señales multiplexadas GPIO, I2C, SPI, UART y PWM. **el [mesa de alfileres](#aim-io-pin-definition) y los conflictos a continuación son AIM7 ejemplos**; utilice la documentación del módulo AIM5 para confirmar su asignación GPIO. Las funciones disponibles dependen del árbol de dispositivos y de otros periféricos conectados.

| Función habilitada | Pines de cabecera físicos que se deben evitar |
| --- | --- |
| I2C4 (RTC, CAM1 y algunos controladores táctiles de pantalla) | 3, 5 |
| CAM0 I2C2 | 27, 28 |
| Restablecimiento de OV13850, PWDN y relojes | 11, 15, 31, 33, 36 |
| SC132GS · RESET / STROBE | 11, 15, 36 |
| La configuración de pantalla MIPI DSI anterior | 7, 32 |

No cambie los pines utilizados por una cámara o RTC a salidas GPIO. Verifique la propiedad actual antes de usar:

```bash
armsom@armsom:~$ sudo cat /sys/kernel/debug/gpio
armsom@armsom:~$ sudo cat /sys/kernel/debug/pinctrl/pinctrl-rockchip-pinctrl/pinmux-pins
```

Ver [GPIO Uso](<../Interface Usage/2_gpio.md>), [UART Uso](<../Interface Usage/5_uart.md>), [SPI Uso](<../Interface Usage/7_spi.md>), y [PWM Uso](<../Interface Usage/6_pwm.md>), seleccionando señales de la definición de pin de su módulo. Apague antes de conectar periféricos y confirme el voltaje de la señal con la definición y el esquema del pin del portador.


<span id="doc-section-5" className="armsom-section-anchor" />

## Certificado de producto {#product-certificate}

### CE/FCC/RoHS {#ce--fcc--rohs}

<span id="doc-section-6" className="armsom-section-anchor" />

## Declaración de suministro {#supply-statement}

El ArmSoM-AIM7 se producirá al menos hasta el 2034 de agosto.

## Comprar muestras  {#purchase-samples}

Multitud de suministro: [https://www.crowdsupply.com/armsom/rk3588-ai-module7](https://www.crowdsupply.com/armsom/rk3588-ai-module7)

ArmSoM tienda online: [https://www.armsom.org/product-page/aim7](https://www.armsom.org/product-page/aim7)
 
ArmSoM Tienda online Aliexpress: [https://www.aliexpress.com/item/1005012690621621.html](https://www.aliexpress.com/item/1005012690621621.html) 

ArmSoM Tienda Taobao: [https://item.taobao.com/item.htm?id=1066393300562](https://item.taobao.com/item.htm?id=1066393300562)

OEM y ODM, póngase en contacto con: sales@armsom.org

## ¿Qué dicen los demás sobre el AIM7? {#what-do-others-say-about-the-aim7}

- [susfoss](https://itsfoss.com/armsom-aim7-review/): ArmSoM AIM7: Un próximo y prometedor dispositivo Rockchip para el desarrollo de IA
- [taoofmac](https://taoofmac.com/space/blog/2025/03/12/2000): El módulo de IA ArmSoM 7
- [Técnicamente inseguro](https://www.youtube.com/watch?v=J9VmcyJ_t4g&list=PLtGrcSFVfrfRr9KafWQoh2wvKzP9F2bYs): ArmSoM AIM7 y AIMIO (RK3588): puntos de referencia y DeepSeek en acción
- [comparar sbc](https://sbc.compare/5-armsom-aim7-8gb): AIM7 Comparación de puntos de referencia en sbc.compare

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

Sin medidas de enfriamiento efectivas, la temperatura de la superficie del chip principal puede exceder los 60 grados. Al manipular el dispositivo, evite el contacto directo con el SoC y los inductores de potencia circundantes para evitar quemaduras. Asegúrese de que el ambiente esté bien ventilado durante el funcionamiento para evitar la acumulación de calor localizada, que podría provocar un sobrecalentamiento. Además, no coloque el dispositivo bajo la luz solar directa. Se recomienda elegir entre el oficial [disipador de calor dedicado](./sige-active-cooling-kit#aim7)o kits de refrigeración de terceros basados en condiciones de uso específicas para garantizar un rendimiento de refrigeración óptimo.

:::
