---
title: "ArmSoM AIM5 | RK3576 Documentación del módulo de cómputo"
description: "ArmSoM-AIM5 adopta el procesador de plataforma AIoT de alto rendimiento Rockchip RK3576 de segunda generación 8nm"
keywords: [ArmSoM, armsom-aim5, RK3576  Development Boards, RK3576 Core board, Rockchip]
sidebar_label: "AIM5"
sidebar_position: 3
slug: /armsom-aim5
image: /img/aim/aim5.jpg
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-aim5" className="armsom-section-anchor" />

<ProductIntro model="aim5" title="Introducción del producto: AIM5" />

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Descripción general {#overview}
ArmSoM-AIM5 adopta el procesador de plataforma AIOT de alto rendimiento Rockchip RK3576 de segunda generación 8nm, que integra 4 Cortex-A72 y 4 Cortex-A53 y coprocesadores NEON independientes; Incorpora múltiples motores de hardware integrados potentes, que brindan un rendimiento excelente para aplicaciones de alta gama y admiten decodificadores 4K@120fps H.265, VP9, ​​AVS2 y AV1, y admiten decodificadores 4k@60fps H.264; También admite codificadores 4K@60fps H.264 y H.265, GPU 3D integrada, totalmente compatible con OpenGL ES1.1/2.0/3.2, OpenCL 2.0 y Vulkan 1.1.

Es aplicable a ARM PC, informática de vanguardia, dispositivos móviles personales de Internet y otros productos multimedia.
![ArmSoM-AIM5](/img/aim/aim5.jpg)

<div className="armsom-image-caption">ArmSoM-AIM5</div>


### Parámetros clave {#key-parameters}

- SoC: Rockchip RK3576
- CPU: Integrado con quad core Cortex-A72 @ 2.2GHz y quad core Cortex-A53 @ 1.8GHz, así como un coprocesador NEON independiente.
- GPU: GPU ARM Mali G52 MC3.
- NPU: Con una potencia de cálculo de hasta 6TOPs (INT8), admite operaciones mixtas de INT4/INT8/INT16.
- VPU/códec:
  - Decodificación dura: Soporta H.264, H.265, VP9, AV1 y AVS2, entre otros 8K@30fps o 4K@120fps El decodificador JPEG de mayor calidad 4K@60fps
  - Codificado de forma rígida: admite H.264 y H.265, siendo JPEG el más alto 4K@60fps.
- RAM: 8/16GB 32-bit LPDDR5, RK3576 admite hasta 16GB.
- Destello: 32/64/128GB eMMC.
- **Tensión de entrada del módulo**: Se recomiendan 4.0V; no superar 5.5V. Corriente de entrada de pico: 3A.
- Temperatura de trabajo: 0℃ ~ 80℃
- Sistema operativo
  - Rockchip soporte oficial:Android 14，Debian12，Buildroot
  - Soporte de terceros: Armbian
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
            <h2>AIM5 Manual de usuario</h2>
            <p>Cómo empezar a utilizar su módulo AI</p>
        </div>
    </div>
</a>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Información de hardware {#hardware}

### Interfaz de hardware {#hardware-interface}

![ArmSoM-AIM5-front & back](/img/aim/armsom-aim5-front&back.png)

<div className="armsom-image-caption">ArmSoM-AIM5-frente &amp; atrás</div>


:::tip

Todos los pines de AIM5 son compatibles con NVIDIA Jetson TX2 y NVIDIA Jetson Nano, con las mismas dimensiones

:::

### Diagrama del producto {#product-diagram}


**USB topología:** USBHUB_HOST1–4 en la tabla de conectores del módulo son puertos descendentes del concentrador del módulo, no cuatro controladores SoC independientes. AIM-IO V1.1 también tiene un concentrador RTS5411S; sus puertos USB-A comparten ancho de banda ascendente. El funcionamiento simultáneo de USB3, PCIe y SATA depende de la muxing PHY del módulo y de la imagen del sistema.

### Especificaciones de hardware {#hardware-specifications}
<details>
    <summary>
        AIM5 Especificaciones de hardware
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
            <th><li>1x interfaz DP</li><li>1x HDMI/interfaz combinada eDP</li> <li>2-carril MIPI puerto DSI </li></th>
        </tr>
        <tr>
            <th>cámara</th>
            <th><li>1x 4-lane + 4x 2-lane MIPI Interfaz CSI, hasta 2.5Gbps por línea</li></th>
        </tr>
        <tr>
            <th>Red</th>
            <th>
              <li>1 GMAC, con interfaz RGMII / RMII</li>
              <li>Soporta 10/100/1000Mbps tasa de transferencia de datos</li>
            </th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>2 interfaces PCIe 2.1 ×1 seleccionables, hasta 5 Gbps cada una; ni un solo enlace ×2. Las funciones PCIe/SATA/USB3 que comparten un PHY son mutuamente excluyentes.</li></th>
        </tr>
         <tr>
            <th>USB</th>
            <th><li>1x USB 3.0 (Gen1)</li><li>3x USB 2.0</li></th>
        </tr>
         <tr>
            <th rowspan="3">Otros</th>
            <th ><li>UART DEPURACIÓN x1, UART+control de flujo x2</li><li>SPI x2</li><li>I2C 1.8V x1，I2C 3.3V x3</li><li>puede x1</li><li>I2S x2</li><li>SD 4.0, SDHOST 4.0 y SDIO 3.0</li><li>PWM x4, Múltiple GPIO</li></th>
        </tr>
    </tbody>
</table>

</details>

### Comparación de especificaciones de la competencia {#competitor-specifications-comparison}

<details>
    <summary>
        AIM5 Especificaciones de hardware
    </summary>

| Especificación                        | ArmSoM-AIM5               | Jetson Nano (NVIDIA)                |
|--------------------------------------|-----------------------------------|--------------------------------|
| CPU  |<div className='armsom-color'>ARM®Cortex®-A72 de cuatro núcleos + ARM®Cortex®-A53 de cuatro núcleos</div> | Procesador MPCore ARM® Cortex®-A57 de cuatro núcleos  | 
| GPU        |  GPU ARM Mali G52 MC3  |GPU Maxwell de 128 núcleos  |
| NPU | 6TOPs（INT8） | - |
| Memoria           |8/16GB 32bit LPDDR4X, 2112MHz   | 4GB 64-bit LPDDR4, 1600MHz                                   |
| Almacenamiento          |  Tarjeta microSD, 32/64/128GB eMMC 5.1 almacenamiento flash | Tarjeta microSD, 16GB eMMC 5.1 almacenamiento flash                    |
| Codificación de vídeo   | <div className='armsom-color'>Admite H.264 y H.265, siendo JPEG el más alto 4K@60fps</div>| 250 MP/seg, 1x 4K@30 (HEVC), 2x 1080p@60 (HEVC), 4x 1080p@30 (HEVC) | 
| Decodificación de vídeo   | <div className='armsom-color'>8K@30fps o 4K@120fps H.264, H.265, VP9, AV1 y AVS2, máximo 4K JPEG</div> | 500 MP/s, 1x 4K@60 (HEVC), 2x 4K@30 (HEVC), 4x 1080p@60 (HEVC), 8x 1080p@30 (HEVC) |
| USB Puertos        | 1 USB 3.0,  3 USB 2.0       | 1 USB 3.0, 3 USB 2.0                                         | 
| Ethernet         | 1 10/100/1000 BASE-T   | 1 10/100/1000 BASE-T                                         | 
| Interfaces CSI   |1x 4-lane + 4x 2-lane MIPI Interfaz CSI, máximo 2.5Gbps por línea, máximo 2.5Gbps por línea| 12 canales (3x4 o 4x2) MIPI CSI-2 D-PHY 1.1 (18 Gbps)      |
| I/O               |3 UARTs, 2 SPIs, 2 I2S, 4 I2Cs, múltiple GPIOs               | 3 UARTs, 2SPIs, 2 I2S, 4 I2Cs, múltiple GPIOs  | 
| PCIE             |<div className='armsom-color'>2 × PCIe 2.1 ×1 (mux)</div>| 1 1/2/4carril PCIE2.0 |
| HDMI Salida      |<div className='armsom-color'>1 HDMI SALIDA2.1 / 1 eDP 1.3 </div>| 1 HDMI 2.0                                                   |
| Interfaz DP     | 1 DP1.4a | 1 DP1.2                                                      |
| Interfaz eDP/DP | <div className='armsom-color'>1 eDP 1.3 / 1 HDMI OUT2.1</div>| 1 eDP 1.4 / 1 DP                                             |
| Interfaz DSI    | 1 DSI (1 x2) 2 sincronización|1 DSI (1 x2) 2 sincronización                                          | 
| Soporte de sistema operativo       | <div className='armsom-color'>Soporte Debian,Ubuntu,Armbian</div>  | Paquete de software NVIDIA JetPack                                | 
| Tamaño             | 69.6 mm x 45 mm  | 69.6 mm x 45 mm                                              | 
| Factor de forma      | Conector de borde de 260 pines                                       | Conector de borde de 260 pines     |

</details>

### Definición de interfaz de función {#function-interface-definition}

<details>
    <summary>
       40-PIN
    </summary>
AIM5 utiliza el mismo portador AIM-IO que AIM7. Esta tabla asigna J41 en AIM-IO V1.1 al RK3576 GPIOs en AIM5; no utilice números AIM7/RK3588 GPIO. Los números usan banco × 32 + grupo × 8 + compensación. Seleccione funciones mux en el árbol de dispositivos; Las señales enviadas a través de cambiadores de nivel también están limitadas por el circuito portador.

<div className='gpio_style'>

| GPIO número | Función | Alfiler | Alfiler | Función | GPIO número |
 :-----------: | :-------------: | :--------: | :--------: | :--------: | :------------: | 
|  | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V |  |
| 23 | SAI0_LRCK_M1/I2C3_SDA_M1/SPI0_CLK_M0/GPIO0_C7_d | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V |  |
| 22 | SAI0_SCLK_M1/I2C3_SCL_M1/SPI0_CSN0_M0/GPIO0_C6_d | <div className='green'>5</div> | <div className='black'>6</div> | GND |  |
| 60 | UART10_RTSN_M1/I2C5_SCL_M1/GPIO1_D4_d | <div className='green'>7</div> | <div className='green'>8</div> | UART5_TX_M0/SPI3_MISO_M1/I2C3_SDA_M2/GPIO3_D5_d | 125 |
|  | GND | <div className='black'>9</div> | <div className='green'>10</div> | UART5_RX_M0/SPI3_CLK_M1/I2C3_SCL_M2/GPIO3_D4_d | 124 |
| 127 | UART5_RTSN_M0/SPI3_CSN1_M1/PWM2_CH7_M3/GPIO3_D7_d | <div className='green'>11</div> | <div className='green'>12</div> | SAI2_SCLK_M0/UART10_RX_M1/I3C0_SDA_PU_M1/GPIO1_D1_d | 57 |
| 75 | UART1_RTSN_M1/SPI4_CLK_M3/GPIO2_B3_d | <div className='green'>13</div> | <div className='black'>14</div> | GND |  |
| 49 | SAI3_MCLK_M1/UART3_RX_M2/GPIO1_C1_d | <div className='green'>15</div> | <div className='green'>16</div> | UART8_TX_M1/SPI4_CSN1_M3/I2C4_SCL_M2/GPIO2_A6_d | 70 |
|  | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | UART1_CTSN_M1/SPI4_CSN0_M3/GPIO2_B2_d | 74 |
| 82 | UART11_CTSN_M1/SPI1_MOSI_M1/PWM1_CH2_M2/GPIO2_C2_d | <div className='green'>19</div> | <div className='black'>20</div> | GND |  |
| 83 | UART11_RTSN_M1/SPI1_MISO_M1/PWM0_CH0_M2/GPIO2_C3_d | <div className='green'>21</div> | <div className='green'>22</div> | UART7_RTSN_M0/SPI4_MISO_M3/GPIO2_B5_d | 77 |
| 85 | UART11_RX_M1/SPI1_CLK_M1/PWM1_CH4_M2/GPIO2_C5_d | <div className='green'>23</div> | <div className='green'>24</div> | UART11_TX_M1/SPI1_CSN0_M1/PWM1_CH3_M2/GPIO2_C4_d | 84 |
|  | GND | <div className='black'>25</div> | <div className='green'>26</div> | UART9_TX_M0/SPI1_CSN1_M1/PWM1_CH1_M2/GPIO2_C1_d | 81 |
| 16 | I2C2_SDA_M0/UART1_RX_M0/PWM1_CH3_M0/GPIO0_C0_d | <div className='green'>27</div> | <div className='green'>28</div> | I2C2_SCL_M0/UART1_TX_M0/PWM1_CH4_M0/GPIO0_B7_d | 15 |
| 98 | UART3_CTSN_M0/SPI3_MISO_M0/CAN1_TX_M3/GPIO3_A2_d | <div className='green'>29</div> | <div className='black'>30</div> | GND |  |
| 0 | GPIO0_A0_d | <div className='green'>31</div> | <div className='green'>32</div> | UART6_RX_M1/I3C1_SDA_M0/PWM2_CH3_M2/GPIO2_D3_d | 91 |
| 95 | UART9_CTSN_M0/SPI3_CSN1_M0/PWM2_CH7_M2/GPIO2_D7_d | <div className='green'>33</div> | <div className='black'>34</div> | GND |  |
| 58 | SAI2_LRCK_M0/I3C0_SCL_M1/PWM1_CH3_M1/GPIO1_D2_d | <div className='green'>35</div> | <div className='green'>36</div> | UART5_CTSN_M0/SPI3_MOSI_M1/PWM2_CH6_M3/GPIO3_D6_d | 126 |
| 76 | UART7_CTSN_M0/SPI4_MOSI_M3/GPIO2_B4_d | <div className='green'>37</div> | <div className='green'>38</div> | SAI2_SDI_M0/I3C0_SDA_M1/PWM1_CH4_M1/GPIO1_D3_d | 59 |
|  | GND | <div className='black'>39</div> | <div className='green'>40</div> | SAI2_SDO_M0/UART10_TX_M1/GPIO1_D0_d | 56 |
</div>
</details>

<details>
    <summary>
        Definición de PIN
    </summary>

:::caution
precaución
En el esquema AIM5 V1.0, las etiquetas de red DP y los nombres de funciones de los conectores no coinciden en cuanto a la polaridad en los pines 41/47/53/59. La tabla conserva las etiquetas netas originales para su trazabilidad. No utilice estas etiquetas DP como referencia de enrutamiento de PCB sin verificar la lista de red CAD original. Esto es independiente del uso confirmado del transportista AIM-IO.

:::

|Función ArmSoM-AIM5 |	Número de PIN	|Número de PIN|	Función ArmSoM-AIM5|
|------------------|-------------------------|-------------------------|-------------------------|
|GND_1|	1|	2|	GND_2|
|MIPI_DPHY_CSI3_RX_D0N|	3|	4|	MIPI_DPHY_CSI1_RX_D0N|
|MIPI_DPHY_CSI3_RX_D0P|	5|	6|	MIPI_DPHY_CSI1_RX_D0P|
|GND_3|	7|	8|	GND_4|
|MIPI_DPHY_CSI3_RX_CLKN|	9|	10|	MIPI_DPHY_CSI1_RX_CLKN|
|MIPI_DPHY_CSI3_RX_CLKP|	11|	12|	MIPI_DPHY_CSI1_RX_CLKP|
|GND_5|	13|	14|	GND_6|
|MIPI_DPHY_CSI3_RX_D1N|	15|	16|	MIPI_DPHY_CSI1_RX_D1N|
|MIPI_DPHY_CSI3_RX_D1P|	17|	18|	MIPI_DPHY_CSI1_RX_D1P|
|GND_7|	19|	20|	GND_8|
|MIPI_DPHY_CSI3_RX_D2N|	21|	22|	MIPI_DPHY_CSI1_RX_D2N|
|MIPI_DPHY_CSI3_RX_D2P|	23|	24|	MIPI_DPHY_CSI1_RX_D2P|
|GND_9|	25|	26|	GND_10|
|MIPI_DPHY_CSI4_RX_CLKN|	27|	28|	MIPI_DPHY_CSI2_RX_CLKN|
|MIPI_DPHY_CSI4_RX_CLKP|	29|	30|	MIPI_DPHY_CSI2_RX_CLKP|
|GND_11|	31|	32|	GND_12|
|MIPI_DPHY_CSI3_RX_D3N|	33|	34|	MIPI_DPHY_CSI1_RX_D3N|
|MIPI_DPHY_CSI3_RX_D3P|	35|	36|	MIPI_DPHY_CSI1_RX_D3P|
|GND_13|	37|	38|	GND_14|
|DP_TX_D0N/USB3_OTG0_SSRX1N|	39|	40|	MIPI_DPHY_CSI1_RX_D2N|
|DP_TX_D0N/USB3_OTG0_SSRX1P|	41|	42|	MIPI_DPHY_CSI1_RX_D2P|
|GND_15|	43|	44|	GND_16|
|DP_TX_D1N/USB3_OTG0_SSTX1N|	45|	46|	MIPI_DPHY_CSI1_RX_D0N|
|DP_TX_D1N/USB3_OTG0_SSTX1P|	47|	48|	MIPI_DPHY_CSI1_RX_D0P|
|GND_17|	49|	50|	GND_18|
|DP_TX_D2N/USB3_OTG0_SSRX2N|	51|	52|	MIPI_DPHY_CSI0_RX_CLKN|
|DP_TX_D2N/USB3_OTG0_SSRX2P|	53|	54|	MIPI_DPHY_CSI0_RX_CLKP|
|GND_19|	55|	56|	GND_20|
|DP_TX_D3N/USB3_OTG0_SSTX2N|	57|	58|	MIPI_DPHY_CSI0_RX_D1N|
|DP_TX_D3N/USB3_OTG0_SSTX2P|	59|	60|	MIPI_DPHY_CSI0_RX_D1P|
|GND_21|61|	62|	GND_22|
|HDMI_TX_D2N/EDP_TX_D2N|	63|	64|	MIPI_DPHY_CSI0_RX_D3N|
|HDMI_TX_D2P/EDP_TX_D2P|	65|	66|	MIPI_DPHY_CSI0_RX_D3P|
|GND_23|	67|	68|	GND_24|
|HDMI_TX_D1N/EDP_TX_D1N|	69|	70|	DSI_D0_N|
|HDMI_TX_D1P/EDP_TX_D1P|	71|	72|	DSI_D0_P|
|GND_25|	73|	74|	GND_26|
|HDMI_TX_D0N/EDP_TX_D0N|	75|	76|	DSI_CLK_N|
|HDMI_TX_D0P/EDP_TX_D0P|	77|	78|	DSI_CLK_P|
|GND_27|	79|	80|	GND_28|
|HDMI_TX_D3N/EDP_TX_D3N|	81|	82|	DSI_D1_N|
|HDMI_TX_D3P/EDP_TX_D3P|	83|	84|	DSI_D1_P|
|GND_29|	85|	86|	GND_30|
|GPIO2_B0|	87|	88|	DP_HPDIN_M0|
|SPI1_MOSI_M1|	89|	90|	DP_TX_AUXN|
|SPI1_CLK_M1|	91|	92|	DP_TX_AUXP|
|SPI1_MISO_M1|	93|	94|	HDMI_TX_CEC_M0|
|SPI1_CSN0_M1|	95|	96|	HDMI_TX_HPDIN_M0|
|SPI1_CSN1_M1|	97|	98|	CON98|
|UART3_TX_M1|	99|	100|	CON100|
|UART3_RX_M1|	101|	102|	GND_31|
|UART3_RTSN_M1|	103|	104|	SPI4_MOSI_M3|
|UART3_CTSN_M1|	105|	106|	SPI4_CLK_M3|
|GND_32|	107|	108|	SPI4_MISO_M3|
|USB0_DM|	109|	110|	SPI4_CSN0_M3|
|USB0_DP|	111|	112|	SPI4_CSN1_M3|
|GND_33|	113|	114|	MIPI_DCPHY_CSI_CAM0_PDN_H|
|USBHUB_HOST1_DM|	115|	116|	MIPI_DCPHY_CSI_CAM0_CLKOUT|
|USBHUB_HOST1_DP|	117|	118|	GPIO3_A2/VI_CIF_CLKO|
|GND_34|	119|	120|	MIPI_DPHY_CSI_CAM1_PDN_H|
|USBHUB_HOST2_DM|	121|	122|	MIPI_DPHY_CSI_CAM1_CLKOUT|
|USBHUB_HOST2_DP|	123|	124|	GPIO4_A3/PCIE1_WAKEn_M2|
|GND_35|	125|	126|	GPIO0_A7/SDMMC0_DET_L|
|GPIO2_B1|	127|	128|	GPIO2_B6|
|GND_36|	129|	130|	GPIO2_B7|
|PCIE0_RXN/SATA0_RXN|	131|	132|	GND_37|
|PCIE0_RXP/SATA0_RXP|	133|	134|	PCIE0_TXN/SATA0_TXN|
|GND_38|	135|	136|	PCIE0_TXP/SATA0_TXP|
|USBHUB_HOST3_DM|	137|	138|	GND_39|
|USBHUB_HOST3_DP|	139|	140|	USBHUB_HOST4_DM|
|GND_40|	141|	142|	USBHUB_HOST4_DP|
|CAN1_RX_M1|	143|	144|	GND_41|
|CAN1_TX_M1|	145|	146|	GND_42|
|GND_43|	147|	148|	UART4_CTSN_M0|
|UART4_TX_M0|	149|	150|	UART4_RTSN_M0|
|UART4_RX_M0|	151|	152|	GND_44|
|GND_45|	153|	154|	UART8_CTSN_M0|
|UART8_TX_M0|	155|	156|	UART8_RTSN_M0|
|UART8_RX_M0|	157|	158|	GND_46|
|GND_47|	159|	160|	PCIE0_REFCLKN|
|USB3_HOST1_SSRXN|	161|	162|	PCIE0_REFCLKP|
|USB3_HOST1_SSRXP|	163|	164|	GND_48|
|GND_49|	165|	166|	USB3_HOST1_SSTXN|
|PCIE1_RXN|	167|	168|	USB3_HOST1_SSTXP|
|PCIE1_RXP|	169|	170|	GND_50|
|GND_51|	171|	172|	PCIE1_TXN|
|PCIE1_REFCLKN|	173|	174|	PCIE1_TXP|
|PCIE1_REFCLKP|	175|	176|	GND_52|
|GND_53|	177|	178|	MOD_SLEEP|
|PCIE0_WAKEn_M2|	179|	180|	PCIE0_CLKREQn_M2|
|PCIE0_PERSTn|	181|	182|	PCIE1_CLKREQn_M2|
|PCIE1_PERSTn|	183|	184|	PHY0_MDI0-|
|I2C2_SCL_M0_CC_RTC|	185|	186|	PHY0_MDI0+|
|I2C2_SDA_M0_CC_RTC|	187|	188|	PHY0_LED2/CFG_LDO1|
|I2C3_SCL_M1|	189|	190|	PHY0_MDI1-|
|I2C3_SDA_M1|	191|	192|	PHY0_MDI1+|
|SAI2_SDO_M0|	193|	194|	PHY0_LED0/CFG_EXT|
|SAI2_SDI_M0|	195|	196|	PHY0_MDI2-|
|SAI2_LRCK_M0|	197|	198|	PHY0_MDI2+|
|SAI2_SCLK_M0|	199|	200|	GND_54|
|GND_55|	201|	202|	PHY0_MDI3-|
|UART5_TX_M0|	203|	204|	PHY0_MDI3+|
|UART5_RX_M0|	205|	206|	GPIO2_D3/PWM2_CH3_M2|
|UART5_RTSN_M0|	207|	208|	GPIO2_D4/PWM2_CH4_M2|
|UART5_CTSN_M0|	209|	210|	CLK1_32K_OUT|
|GPIO1_D4/SAI2_MCLK_M0| 211| 212|  GPIO2_C0|
|I2C4_SCL_M1|	213|	214|	RECOVERY_KEY|
|I2C4_SDA_M1|	215|	216|	GPIO0_A0/REF_CLK0_OUT|
|GND_56|	217|	218|	GPIO1_C1/SAI3_MCLK_M1|
|SDMMC_DAT0|	219|	220|	SAI3_SDO_M1|
|SDMMC_DAT1|	221|	222|	SAI3_SDI_M1|
|SDMMC_DAT2|	223|	224|	SAI3_LRCK_M1|
|SDMMC_DAT3|	225|	226|	SAI3_SCLK_M1|
|SDMMC_CMD|	227|	228|	GPIO2_D7/CAM2_CLKOUT|
|SDMMC_CLK|	229|	230|	GPIO2_D5/PWM2_CH5_M2|
|GND_57|	231|	232|	I2C0_SCL_M0|
|SHUTDOWN_REQ|	233|234|	I2C0_SDA_M0|
|PMIC_BBAT|	235|	236|	UART0_TX_M0_DEBUG|
|POWER_EN|	237|	238|	UART0_RX_M0_DEBUG|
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
            <h2>AIM5 núcleo</h2>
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
            <h2>AIM5 arranque</h2>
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

### Imágenes oficiales {#official-images}

ArmSoM proporciona las siguientes imágenes oficiales del sistema. Seleccione la carpeta del producto y la versión de la imagen correspondientes en la unidad compartida.

Los siguientes sistemas han sido probados y verificados oficialmente por ArmSoM: 

Google Drive:
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Google Drive</span>
</a>

| logotipo  | Descripción  | Descargar|
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 para AIM5:** <br/>Debian 12 (Ratón de biblioteca) imágenes del sistema. Abra la carpeta del producto correspondiente en la unidad compartida; Las versiones disponibles y las variantes de escritorio se enumeran allí. | [Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **Android 14 para AIM5:** <br/>Haga que su dispositivo sea más personal, protegido y accesible con la actualización más reciente del sistema operativo. Calidad fotográfica mejorada, nuevos temas y fondos de pantalla generados por IA. Actualizaciones de privacidad para su salud, seguridad y datos. Y funciones de accesibilidad ampliadas. |[Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Sistemas de terceros {#third-party-systems}

| logotipo  | Descripción  | Descargar|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian para AIM5:** <br/>  Armbian es un marco de construcción informática que permite a los usuarios crear imágenes listas para usar con un núcleo funcional basado en la configuración de espacio de usuario variable de varias computadoras de placa única. Proporciona varias imágenes prediseñadas para algunas computadoras de placa única compatibles, generalmente basadas en Debian o Ubuntu. | [imagen armbiana](https://armbian.com/boards?vendor=armsom)     |

### Material de hardware {#hardware-material}

Obtenga información de hardware, como esquemas del kit de desarrollo, PCB, DXF, etc., e invierta rápidamente en desarrollo.

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Enlace de descarga</span>
</a>

<br/>

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📦</i>
            </div>
            <div class="content">
                <h2>AIM5 Esquemas</h2>
            </div>
        </div>
    </a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>AIM5 2D</h2>
        </div>
    </div>
</a>

</div>

<span id="aim-io-doc-section-2" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## AIM5 Manual de usuario {#aim-io-user-manual}

El manual del usuario de AIM-IO ayuda a los usuarios a comprender el uso básico de los productos AIM y los preparativos necesarios para comenzar con su ArmSoM-AIM 🚀.

<span id="aim-io-doc-section-3" className="armsom-section-anchor" />

### Empezando {#aim-io-getting-started}

#### Preparación de herramientas {#aim-io-tools-preparation}

Prepare la fuente de alimentación y elija la memoria eMMC integrada o una microSD para el arranque. El resto del equipo depende del uso previsto.

| Uso | Qué preparar |
| --- | --- |
| Alimentar el kit | AIM5 + AIM-IO V1.1 y una fuente de alimentación (12 V DC, 2–3 A) con clavija cilíndrica de 5,5 mm de diámetro exterior y 2,0 mm de diámetro interior. |
| Grabar la memoria eMMC integrada | Conecte el puerto USB-C de AIM-IO al ordenador con un cable USB-C de datos. Mantenga la placa alimentada durante la grabación. |
| Arrancar desde microSD | Una tarjeta microSD (TF) de al menos 8 GB, de clase 10 o superior, y un lector de tarjetas. |
| Escritorio local | Monitor con HDMI o DisplayPort, cable de vídeo compatible, teclado y ratón. |
| Acceso remoto por SSH | Configure el nombre del equipo, la cuenta de usuario, la red y SSH durante la instalación inicial. Para la conexión por cable, prepare un cable Ethernet. |
| Cámara | [ArmSoM Camera Module 1](./armsom-camera-module1) (OV13850) |
| Pantalla MIPI | [Display 10 HD](./armsom-display-10-hd) |

ArmSoM ha probado estas tarjetas SanDisk: microSD de 32 GB para desarrollo, tarjetas de 32 GB para cámaras de salpicadero o vigilancia para uso continuo, 8 GB de clase 10 y microSDXC de 128 GB de clase 10 (48 MB/s).

#### Fuente de alimentación {#aim-io-power-supply}

Conecte la fuente al conector cilíndrico de AIM-IO. Para alimentar el módulo por separado, consulte la [alimentación del módulo](#module-power-supply).

#### Accesorios {#accessories}

<div class="cards cards--two-column">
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
</div>

<span id="aim-io-doc-section-4" className="armsom-section-anchor" />

### Opciones de grabación {#aim-io-image-burning-options}

<FlashOptions model="aim5" />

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


Mantenga presionado el botón Maskrom en AIM5 para ingresar al modo Maskrom.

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

Los ejemplos de salida utilizan AIM7 con oficial Debian 12 / Linux 6.1. Confirme los nombres de los dispositivos, los números GPIO y las superposiciones para su módulo e imagen.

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
| CAM0 (J13) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#aim-io-imx219-camera) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recorte)<br/>640×480 @ 30 fps |
| CAM0 (J13) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#aim-io-imx219-camera) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recorte)<br/>640×480 @ 30 fps |
| CAM1 (J49) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#aim-io-imx219-camera) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recorte)<br/>640×480 @ 30 fps |
| CAM1 (J49) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#aim-io-imx219-camera) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recorte)<br/>640×480 @ 30 fps |
| CAM2 (J12) | [ArmSoM Camera Module 1 (OV13850)](#aim-io-ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| CAM2 (J12) | [SC132GS (DC132, color)](#aim-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |
| CAM3 (J24) | [ArmSoM Camera Module 1 (OV13850)](#aim-io-ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| CAM3 (J24) | [SC132GS (DC132, color)](#aim-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |

:::caution Atención

- **Desconecta la alimentación antes de conectar o retirar el cable plano.** Elige el overlay según la dirección I²C real del IMX219.
- CAM2 comparte pines con `I²C4-M3` en el conector de 40 pines. Desactiva `PWM2_CH7_M2` si usas la OV13850 en CAM3.

:::

<span id="aim-io-camera-ports-and-overlays" className="armsom-section-anchor" />

**Activar la cámara desde la línea de comandos (todos los sistemas)**

En el archivo de arranque, quita el `#` inicial de la línea del puerto y el módulo conectados. Comenta las demás líneas de cámara de ese puerto.

```bash
sudo nano /boot/uEnv/uEnvarmsom-aim5-io.txt
```

```ini
# CAM0 (J13)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-imx219-cs0-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-armsom-camera-module2-imx219-j13-overlay.dtbo

# CAM1 (J49)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-imx219-cs1-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-armsom-camera-module2-imx219-j49-overlay.dtbo

# CAM2 (J12)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-ov13850-cs2-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-sc132gs-cs2-overlay.dtbo

# CAM3 (J24)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-ov13850-cs3-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-sc132gs-cs3-overlay.dtbo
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

Localice el nodo `/dev/videoN` por modelo y conector y úselo en los comandos siguientes. Si hay dos cámaras del mismo modelo, sustituya el modelo por el ID o el nodo de vídeo de `list`.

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

Las cinco velocidades usan el mismo archivo IQ de ISP39. Para 120 fps, el kernel y el overlay deben admitir 300 y 600 MHz. Las opciones de 15, 25 y 30 fps requieren una sola SC132GS.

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

<span id="aim-io-preview-four-cameras-simultaneously" className="armsom-section-anchor" />

La [vista previa de cuatro cámaras en AIM7](/armsom-aim7#aim-io-preview-four-cameras-simultaneously) sirve solo como referencia. Los números de dispositivo de AIM7 no se aplican a AIM5. Compruebe cada puerto de AIM5 antes de combinar los flujos de vídeo.

:::tip

En el escritorio de Debian 12 también puede seleccionar la cámara y el modo en Cheese y guvcview. Consulte [Aplicaciones de cámara de ArmSoM](/advanced-manual/armsom-camera).

:::

#### 10. MIPI DSI {#aim-io-10-mipi-dsi}

Utilice la superposición AIM5 para su panel. El siguiente ejemplo utiliza el panel 800 × 1280.

```bash
armsom@armsom:~$ ls /boot/dtb/overlay/rk3576-armsom-aim5-display-*.dtbo
armsom@armsom:~$ sudo nano /boot/uEnv/uEnvarmsom-aim5-io.txt
```

Habilite la línea correspondiente:

```ini
dtoverlay=/dtb/overlay/rk3576-armsom-aim5-display-800x1280-8hd-overlay.dtbo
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

El encabezado de pin 40 de AIM-IO expone señales multiplexadas GPIO, I2C, SPI, UART y PWM. **el [mesa de alfileres](./armsom-aim7#aim-io-pin-definition) y los conflictos a continuación son AIM7 ejemplos**; utilice la documentación del módulo AIM5 para confirmar su asignación GPIO. Las funciones disponibles dependen del árbol de dispositivos y de otros periféricos conectados.

| Función habilitada | Pines de cabecera físicos que se deben evitar |
| --- | --- |
| I2C4 (RTC, CAM1 y algunos controladores táctiles de pantalla) | 3, 5 |
| CAM0 I2C2 | 27, 28 |
| Restablecimiento de OV13850, PWDN y relojes | 11, 15, 31, 33, 36 |
| La configuración de pantalla MIPI DSI anterior | 7, 32 |

No cambie los pines utilizados por una cámara o RTC a salidas GPIO. Verifique la propiedad actual antes de usar:

```bash
armsom@armsom:~$ sudo cat /sys/kernel/debug/gpio
armsom@armsom:~$ sudo cat /sys/kernel/debug/pinctrl/pinctrl-rockchip-pinctrl/pinmux-pins
```

Ver [GPIO Uso](<../Interface Usage/2_gpio.md>), [UART Uso](<../Interface Usage/5_uart.md>), [SPI Uso](<../Interface Usage/7_spi.md>), y [PWM Uso](<../Interface Usage/6_pwm.md>), seleccionando señales de la definición de pin de su módulo. Apague antes de conectar periféricos y confirme el voltaje de la señal con la definición y el esquema del pin del portador.


<span id="doc-section-5" className="armsom-section-anchor" />

## Certificaciones de productos {#product-certifications}

### CE/FCC/RoHS {#ce--fcc--rohs}

<span id="doc-section-6" className="armsom-section-anchor" />

## Declaración de suministro {#supply-statement}

ArmSoM-AIM5 permanecerá en producción al menos hasta agosto de 2034.


## Comprar muestras  {#purchase-samples}

Multitud de suministro: [https://www.crowdsupply.com/armsom/rk3588-ai-module5](https://www.crowdsupply.com/armsom/rk3588-ai-module7)

ArmSoM tienda online: [https://www.armsom.org/product-page/aim5](https://www.armsom.org/product-page/aim7)
 
ArmSoM Tienda online Aliexpress: [https://www.aliexpress.com/item/3256805434864544.html](https://www.aliexpress.com/item/3256805434864544.html) 

ArmSoM Tienda Taobao: [https://item.taobao.com/item.htm?id=714794342755](https://item.taobao.com/item.htm?id=714794342755)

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

Sin medidas de enfriamiento efectivas, la temperatura de la superficie del chip principal puede exceder los 60 grados. Al manipular el dispositivo, evite el contacto directo con el SoC y los inductores de potencia circundantes para evitar quemaduras. Asegúrese de que el ambiente esté bien ventilado durante el funcionamiento para evitar la acumulación de calor localizada, que podría provocar un sobrecalentamiento. Además, no coloque el dispositivo bajo la luz solar directa. Se recomienda elegir entre el oficial [ventilador de refrigeración](./sige-active-cooling-kit), [disipador de calor](./sige-diy-case1)o kits de refrigeración de terceros basados en condiciones de uso específicas para garantizar un rendimiento de refrigeración óptimo.

:::
