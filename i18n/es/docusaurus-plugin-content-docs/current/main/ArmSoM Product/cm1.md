---
title: "ArmSoM CM1 | RK3506J Documentación del módulo de computación industrial"
image: /img/armsom-social-card.png
description: "ArmSoM-CM1 es un producto de grado industrial que incluye el procesador de aplicaciones Cortex-A7 de tres núcleos RK3506J. Funciona dentro de un rango de temperatura de -40°C a 85°C y está diseñado específicamente para puertas de enlace industriales, HMI, PLC, sistemas POS portátiles y aplicaciones de control de pantalla de electrodomésticos."
keywords: [ArmSoM, armsom-CM1, RK3506J Development Boards, RK3506J Core board, Rockchip]
sidebar_label: "CM1"
sidebar_position: 5
slug: /armsom-cm1
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="armsom-cm1-and-cm1-io-development-kit" className="armsom-section-anchor" />

<ProductIntro model="cm1" title="ArmSoM-CM1 y CM1-Kit de desarrollo IO" />

<span id="product-introduction" className="armsom-section-anchor" />

## Introducción del producto {#11-product-introduction}

ArmSoM-CM1 es una computadora en módulo (COM) basada en Rockchip RK3506J (Tri-core Cortex-A7 + Single Core Cortex-M0). Cuenta con un amplio conjunto de interfaces periféricas como SAI, USB2 OTG, RMII y CAN. Este módulo cumple con los requisitos mínimos del sistema e incluye un puerto de programación y alimentación tipo C integrado, una interfaz de pantalla DSI MIPI y una ranura de expansión para tarjeta SD.

El kit ArmSoM-CM1 consta del módulo CM1 emparejado con la placa portadora CM1-IO, que ofrece recursos periféricos aún más completos: dos puertos Ethernet 10/100, dos puertos USB2.0 host, Wi-Fi integrado, MIPI Interfaz de pantalla DSI, conector para auriculares, entrada de micrófono y 72 GPIOs enrutado desde el módulo principal.

<figure className="armsom-doc-figure"><a href="/img/cm/armsom-cm1.jpg" target="_blank" rel="noopener noreferrer"><img src="/img/cm/armsom-cm1.jpg" alt="CM1 module and development kit" loading="lazy" /></a><figcaption>CM1 módulo y kit de desarrollo · Haga clic para ver la imagen</figcaption></figure>

El paquete de desarrollo del kit ArmSoM-CM1 proporciona **documentación de desarrollo del sistema Linux de pila completa** y **recursos de software de código abierto**. Los clientes empresariales pueden comprar directamente el módulo principal para el desarrollo del producto final. ArmSoM entrega **código fuente completo del sistema** (incluidos parches de personalización del kernel, controladores de periféricos y cadenas de herramientas) como hardware de código abierto, lo que acelera significativamente los ciclos de desarrollo de productos de los clientes.

Para maximizar la eficiencia del desarrollo empresarial y acortar los ciclos de I+D, integramos sistemáticamente lo siguiente **recursos de desarrollo de ciclo de vida completo** para usuarios del módulo principal:

​1. **Activos de diseño de hardware**
- Esquemas de referencia del módulo central/placa portadora (incluidas las pautas de diseño de integridad de la señal de alta velocidad)
- Estructura Mecánica Modelos 3D (formato STEP)
- Bibliotecas de huellas de componentes clave
- Manuales de definición de interfaces y especificaciones de conectores industriales

​2. **Paquete de entrega de software**
- Imágenes del sistema de fábrica prevalidadas (construidas con Buildroot)
- Cadena de herramientas de compilación cruzada
- Paquete de soporte de placa (BSP) y plantillas de configuración del árbol de dispositivos
- Marco de desarrollo de controladores periféricos modulares

## Áreas de aplicación {#12-application-areas}

El RK3506J encuentra una amplia aplicación en varios campos, incluido el control industrial, el control de pantallas de electrodomésticos inteligentes, HMI (interfaz hombre-máquina) y el procesamiento de datos e información industrial.

<span id="product-hardware" className="armsom-section-anchor" />

## Información de hardware {#hardware-information}

### CM1 Interfaces de hardware {#cm1-hardware-interfaces}

<figure className="armsom-doc-figure"><a href="/img/cm/armsom-cm1-front&back1.jpg" target="_blank" rel="noopener noreferrer"><img src="/img/cm/armsom-cm1-front&back1.jpg" alt="CM1 module interfaces" loading="lazy" /></a><figcaption>CM1 interfaces del módulo · Haga clic para ver la imagen</figcaption></figure>

### CM1 Especificaciones de hardware {#cm1-hardware-specifications}

<table className="armsom-spec-table">
    <thead>
        <tr>
            <th>categoría</th>
            <th>Especificación</th>
            <th>categoría</th>
            <th>Especificación</th>
        </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th scope="row">SOC</th>
            <td><li>Rockchip RK3506J</li></td>
            <th scope="row">CPU</th>
            <td><li>RK3506 Procesador Cortex-A7 de tres núcleos y Cortex-M0 de un solo núcleo</li></td>
        </tr>
        <tr>
            <th scope="row">GPU</th>
            <td><li>2D Motor gráfico</li><li>Hardware de aceleración integrado 2D de alto rendimiento</li></td>
            <th scope="row">Memoria</th>
            <td><li>256/512MB DDR3L</li></td>
        </tr>
        <tr >
            <th scope="row">Almacenamiento</th>
            <td><li>256/512MB Flash NAND</li><li>Admite expansión de tarjeta microSD</li></td>
            <th scope="row">Salida de vídeo</th>
            <td><li>1 x MIPI DSI (2carril, 1.5Gbps)</li></td>
        </tr>
        <tr>
            <th scope="row">40-PIN y 44-PIN</th>
            <td><li>Expone todas las funciones restantes del chip RK3506J</li></td>
            <th scope="row">Botones</th>
            <td><li>1x Tecla Maskrom (para ingresar al modo de programación Maskrom)</li></td>
        </tr>
        <tr>
            <th scope="row">Fuente de alimentación</th>
            <td><li>Tipo C 5V</li></td>
            <th scope="row">Soporte de sistema operativo</th>
            <td><li>Apoyado oficialmente por Rockchip: Buildroot</li></td>
        </tr>
        <tr>
            <th scope="row">Dimensiones</th>
            <td><li>70 mm x 42mm</li></td>
            <th scope="row">Temperatura de funcionamiento</th>
            <td><li>-40°C ~ 85°C</li></td>
        </tr>
    </tbody>
</table>

### CM1-Interfaz de hardware IO {#cm1-io-hardware-interface}
![ArmSoM CM1-IO](/img/cm/armsom-cm1-io.jpg)

<div className="armsom-image-caption">ArmSoM CM1-IO</div>


### CM1-Especificaciones de hardware de E/S {#cm1-io-hardware-specifications}

<table className="armsom-spec-table">
    <thead>
        <tr>
            <th>categoría</th>
            <th>Especificación</th>
            <th>categoría</th>
            <th>Especificación</th>
        </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th scope="row">40-PIN y 44-PIN Encabezado femenino</th>
            <td><li>Amplía las funciones restantes del módulo principal</li></td>
            <th scope="row">40-Encabezado PIN</th>
            <td><li>Parcialmente compatible con pines con Raspberry Pi 40pin para conectar periféricos accesorios ricos</li><li>Soporta UART/SPI/I2C/I2S/PWM/5V Potencia/3.3V Potencia</li></td>
        </tr>
        <tr>
            <th scope="row">USB Interfaces</th>
            <td><li>1 × Tipo C (solo alimentación y programación)</li>
            <li>2 × USB2.0 HOST</li></td>
            <th scope="row">Redes</th>
            <td><li>2 × 10/100 Puertos Ethernet</li><li>1 × WiFi5/BT4.2</li></td>
        </tr>
        <tr>
            <th scope="row">Audio</th>
            <td><li>1 × Conector de audio (auriculares/micrófono)</li></td>
            <th scope="row">12-Encabezado PIN</th>
            <td><li>Soporta RS485/CAN/MICIN/SPK</li></td>
        </tr>
        <tr>
            <th scope="row">Fuente de alimentación</th>
            <td><li>Tipo C 5V</li><li>CC 12V Jack</li></td>
            <th scope="row">Soporte de sistema operativo</th>
            <td><li>Apoyado oficialmente por Rockchip: Buildroot</li></td>
        </tr>
        <tr>
            <th scope="row">Dimensiones</th>
            <td><li>100 mm x 70mm</li></td>
            <th scope="row">Temperatura de funcionamiento</th>
            <td><li>-40°C ~ 85°C</li></td>
        </tr>
    </tbody>
</table>

### RK3506J Diagrama de bloques {#rk3506j-block-diagram}
<details>
    <summary>
      RK3506J Diagrama de bloques
    </summary>
        <img
  src="/img/forge/rk3506j.png"
  alt="rk3506j block diagram"
  className="session-details-live-video"/>
</details>

### Definiciones de pines {#pin-definitions}

<details>
    <summary>
     40-Encabezado PIN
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
    12-Encabezado PIN
    </summary>

| Alfiler  | tarea   | Descripción                  | Alfiler  | tarea   | Descripción                  |
    :--------: | :---------: | :--------: |  :--------: |  :--------: |  :--------: | 
| 1    | RS485_A      | Señal diferencial RS485 (+) | 2    | RS485_B      | Señal diferencial RS485 (-) |
| 3    | CAN_L        | CAN Señal diferencial de bus (baja) | 4    | CAN_H        | CAN Señal diferencial de bus (alta) |
| 5    | GND          | Tierra del sistema              | 6    | VBAT_RTC    | Entrada de batería del reloj en tiempo real RTC |
| 7    | MICIN_P      | Entrada de micrófono (+) (Diferencial) | 8    | MICIN_N      | Entrada de micrófono (-) (Diferencial) |
| 9    | MICIN_P      | Entrada de micrófono (+) (canal alternativo) | 10   | MICIN_N      | Entrada de micrófono (-) (canal alternativo) |
| 11   | SPK_P        | Salida de altavoz (+) (Diferencial) | 12  | SPK_N        | Salida de altavoz (-) (Diferencial) |
</details>

### FLEXBUS {#flexbus}
<details>
    <summary>
    Correspondencia FLEXBUS
    </summary>

| pasador J8002 | tarea  |    GPIO número     | FlexBUS0 |
 :--------: | :---------: | :--------: |  :--------: | 
| 1~8  | DSMC_* / FLEXBUS1_D0~D7  | GPIO1_A0~A7 | Sólo entrada       |
| 9    | DSMC_D5 / FLEXBUS1_D8    | GPIO1_B0    | FLEXBUS0_CSN_M0  |
|11    | CAN1_TX / FLEXBUS1_D10   | GPIO1_B2    | FLEXBUS0_D15
|12~16 | CAN1_RX … DSMC_RDYN      | GPIO1_B3~B7 | FLEXBUS0_D14~D10 |
|18    | DSM_AUD_RN               | GPIO1_C1    | FLEXBUS0_CLK     |
|19    | DSM_AUD_RP               | GPIO1_C2    | FLEXBUS0_D9      |
|20~24 | MIPI_DSI_TE ~ RMII1_RSTn | GPIO1_C3~C7 | FLEXBUS0_D8~D4   |
|25    | USB20_OTG1_DRV_H         | GPIO1_D0    | FLEXBUS0_D3      |
|26    | UART4_RTSN               | GPIO1_D1    | FLEXBUS0_D2      |
|27    | UART4_RX                 | GPIO1_D2    | FLEXBUS0_D1      |
|28    | UART4_TX                 | GPIO1_D3    | FLEXBUS0_D0      |
</details>

Siempre hemos creído que los mejores productos surgen de conversaciones profundas con los usuarios. Gracias a un profesional de nuestra comunidad de código abierto que detectó áreas de mejora en nuestra documentación ArmSoM-CM1 y creó de manera proactiva la 
[ArmSoM CM1 — Complemento Claude Code](https://github.com/savaughn/armsom) para nosotros, facilitando a los usuarios comprender claramente el mapeo FLEXBUS en ArmSoM-CM1.

<span id="product-resources" className="armsom-section-anchor" />

## Recursos de desarrollo {#development-resources}

### Código fuente del SDK {#sdk-source-code}
<div class="cards">
    <a href="https://github.com/ArmSoM/rk3506-rkr4.2-sdk" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📚</i>
            </div>
            <div class="content">
                <h2>Código fuente</h2>
                <p>Linux para placas de desarrollo ARM</p>
            </div>
        </div>
    </a>
</div>

<span id="flash-images" className="armsom-section-anchor" />

### Imágenes oficiales {#official-images}

El equipo ArmSoM utiliza Buildroot como base para el sistema operativo oficial CM1. [¿Cómo flashear la imagen del sistema?](/getting-start/flash-img)📤

Los siguientes sistemas han sido probados y validados por ArmSoM:

Dirección de la unidad en la nube:

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Enlace de Google Drive</span>
</a>

| logotipo | Descripción | Descargar|
|:--------: | :---------: | :--------: |
|raíz de construcción | **raíz de compilación para CM1:** <br/> Linux Kernel 6.1, soporte RT-Thread 4.1, <br/> Admite programas bare metal, admite AMP heterogéneo de múltiples núcleos, <br/> Parches en tiempo real Preempt-RT/Xenomai, <br/> Marco de interfaz de usuario ligero LVGL. |[Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Recursos de hardware {#hardware-resources}

Obtenga CM1 esquemas, archivos DXF y otros recursos de hardware.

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
                <h2>CM1 SCH</h2>
            </div>
        </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>CM1 2D Dibujo</h2>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>CM1 Mapa de designación de referencia</h2>
        </div>
    </div>
</a>
</div>

<span id="product-manual" className="armsom-section-anchor" />

## Manual de usuario {#user-manual}

:::tip

El siguiente texto utiliza CM1 Kit para representar CM1+CM1-IO

:::

<span id="flash-tools" className="armsom-section-anchor" />

### Preparación de herramientas {#tool-preparation}

Prepare la fuente de alimentación y elija la memoria NAND integrada o una microSD para el arranque. El resto del equipo depende del uso previsto.

| Uso | Qué preparar |
| --- | --- |
| Alimentar el kit | CM1 + CM1-IO V1.1 y una fuente de alimentación (12 V DC, 2 A) con clavija cilíndrica de 5,5 mm de diámetro exterior, compatible con el pin central de 2,0 mm de la toma. |
| Grabar la memoria NAND integrada | Conecte el puerto USB-C de CM1 al ordenador con un cable USB-C de datos. Mantenga la placa alimentada durante la grabación. |
| Arrancar desde microSD | Una tarjeta microSD (TF) de al menos 8 GB, de clase 10 o superior, y un lector de tarjetas. |
| Accesorios opcionales | Para la consola serie se necesita un adaptador USB-TTL. Según el uso, añada un cable Ethernet, una pantalla LCD, un cable de audio para el conector de 0,8 mm o auriculares de 3,5 mm. |

ArmSoM ha probado estas tarjetas SanDisk: microSD de 32 GB para desarrollo, tarjetas de 32 GB para cámaras de salpicadero o vigilancia para uso continuo, 8 GB de clase 10 y microSDXC de 128 GB de clase 10 (48 MB/s).

#### Accesorios {#accessories}

Nuestros accesorios oficiales diseñados para el kit ArmSoM-CM1 tienen como objetivo ayudarle a lograr el mejor rendimiento de su computadora.

<div class="cards">
<a href="./armsom-display-7-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-7hd.png')} alt="ArmSoM Display 7 HD"/>
    </div>
    <div class="card-content">
        <h2>Pantalla-7-hd</h2>
        <p>Una pantalla táctil de 7 pulgadas adecuada para proyectos interactivos como sistemas de entretenimiento y paneles de información.</p>
    </div>
</div>
</a>
</div>

### Alimentación {#power-supply}

Para usar el kit, conecte la fuente de 12 V CC al conector cilíndrico de la placa base CM1-IO. Cuando se usa el módulo CM1 por separado, puede alimentarse a 5 V a través de su puerto USB-C.

### Opciones de grabación {#selection-of-burning-method}

<FlashOptions model="cm1" />

## Pruebas de interfaces y rendimiento {#interface-usage}

Si está utilizando el kit CM1 por primera vez, familiarícese con las características de cada producto. [interfaz de hardware](#cm1-io-hardware-interface).

Si has iniciado sesión como `root` en Buildroot, omite `sudo` en los comandos siguientes.

### Puerto de depuración {#debug-port}


<img src="/img/cm/armsom-cm1-debug.png" alt="CM1-IO USB to TTL serial connection" width="400" style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

Conecte el USB al cable serie TTL como se muestra a continuación:

| CM1-IO       | conectar  | puerto |
| --------------- | ----- | ------ |
| **GND** (alfiler 6) | ---> | GND |
| **TX** (alfiler 8)  | ---> | RX |
| **RX** (alfiler 10) | ---> | TX |

La PC también se puede conectar a la interfaz Tipo-C para la depuración de adb

### gmac {#gmac}

1. En primer lugar, inserte un extremo del cable Ethernet en la interfaz Ethernet del kit CM1, conecte el otro extremo del cable al enrutador y asegúrese de que la red no esté obstruida.
2. Una vez iniciado el sistema, asignará automáticamente una dirección IP a la tarjeta Ethernet a través de DHCP, sin necesidad de ninguna otra configuración.
3. El comando para ver las direcciones IP en el sistema Linux del CM1 Kit es el siguiente
```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
2: can0: <NOARP,ECHO> mtu 16 qdisc noop state DOWN group default qlen 10
    link/can
3: eth0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether 16:b1:42:f4:f6:69 brd ff:ff:ff:ff:ff:ff
4: eth1: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether 32:81:2f:73:98:c8 brd ff:ff:ff:ff:ff:ff
5: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether cc:64:1a:61:e9:b5 brd ff:ff:ff:ff:ff:ff
```

4. Utilice la herramienta de ping para determinar si la red está conectada.

El comando para probar la conectividad de la red es el siguiente. El comando ping se puede interrumpir presionando la tecla de acceso directo Ctrl+C.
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

### WIFI {#wifi}

#### Estación WIFI {#wifi-station}

El modo Estación Wi-Fi es un modo operativo que permite que un dispositivo Wi-Fi se conecte a una red Wi-Fi y se comunique con otros dispositivos.

<details className="armsom-terminal-details">
<summary>Ver comandos completos y salida del terminal</summary>

```bash
armsom@armsom:~$ sudo ifconfig wlan0 up #Open wlan0
armsom@armsom:~$ ifconfig -a
armsom@armsom:~$ ifconfig -a
can0 Link encap:UNSPEC HWaddr 00-00-00-00-00-00-00-00-00-00-00-00-00-00-00-00
NOARP MTU:16 Metric:1
RX packets:0 errors:0 dropped:0 overruns:0 frame:0
TX packets:0 errors:0 dropped:0 overruns:0 carrier:0
collisions:0 txqueuelen:10
RX bytes:0 (0.0 B) TX bytes:0 (0.0 B)
Interrupt:45

eth0 Link encap:Ethernet HWaddr 9E:3C:0C:CC:4D:1D
UP BROADCAST MULTICAST MTU:1500 Metric:1
RX packets:0 errors:0 dropped:0 overruns:0 frame:0
TX packets:0 errors:0 dropped:0 overruns:0 carrier:0
collisions:0 txqueuelen:1000
RX bytes:0 (0.0 B) TX bytes:0 (0.0 B)
Interrupt:54 Base address:0x2000

eth1 Link encap:Ethernet HWaddr A2:3C:0C:CC:4D:1D
UP BROADCAST MULTICAST MTU:1500 Metric:1
RX packets:0 errors:0 dropped:0 overruns:0 frame:0
TX packets:0 errors:0 dropped:0 overruns:0 carrier:0
collisions:0 txqueuelen:1000 RX bytes:0 (0.0 B) TX bytes:0 (0.0 B)
Interrupt:56 Base address:0x2000

lo Link encap:Local Loopback
inet addr:127.0.0.1 Mask:255.0.0.0
UP LOOPBACK RUNNING MTU:65536 Metric:1
RX packets:578 errors:0 dropped:0 overruns:0 frame:0
TX packets:578 errors:0 dropped:0 overruns:0 carrier:0
collisions:0 txqueuelen:1000
RX bytes:28940 (28.2 KiB) TX bytes:28940 (28.2 KiB)

wlan0 Link encap:Ethernet HWaddr CC:64:1A:61:E8:19
BROADCAST MULTICAST MTU:1500 Metric: 1
RX packets: 0 errors: 0 dropped: 0 overruns: 0 frame: 0
TX packets: 0 errors: 0 dropped: 0 overruns: 0 carrier: 0
collisions: 0 txqueuelen: 1000
RX bytes: 0 (0.0 B) TX bytes: 0 (0.0 B)
armsom@armsom:~$ connmanctl #Enter the Wi-Fi console
connmanctl> enable wifi #Enable Wi-Fi, enabled by default
connmanctl> agent on #Turn on the agent
connmanctl> scan wifi #Turn on Wi-Fi scanning, supports multiple scans
connmanctl> services #List scanned Wi-Fi networks
connmanctl> services
 TP-Link_210A         wifi_cc641a61e819_54502d4c696e6b5f32313041_managed_psk
    lulu                 wifi_cc641a61e819_6c756c75_managed_psk
    Triductor_5GAp       wifi_cc641a61e819_547269647563746f725f35474170_managed_none
    OrayBox-2.4G-FD5C    wifi_cc641a61e819_4f726179426f782d322e34472d46443543_managed_none
    R4R-2G               wifi_cc641a61e819_5234522d3247_managed_psk
                         wifi_cc641a61e819_hidden_managed_psk
    R3mini_Router2G      wifi_cc641a61e819_52336d696e695f526f757465723247_managed_psk
    R4R-5G               wifi_cc641a61e819_5234522d3547_managed_psk
    lulu_5G              wifi_cc641a61e819_6c756c755f3547_managed_psk
    OrayBox-5G-FD5C      wifi_cc641a61e819_4f726179426f782d35472d46443543_managed_none
    ydtx                 wifi_cc641a61e819_79647478_managed_psk
    Tri_Mesh_FH_         wifi_cc641a61e819_5472695f4d6573685f46485f_managed_psk
    Triductor_2GAp       wifi_cc641a61e819_547269647563746f725f32474170_managed_none
    R3mini_Router5G      wifi_cc641a61e819_52336d696e695f526f757465723547_managed_psk
    DIRECT-a4-HP M227f LaserJet wifi_cc641a61e819_4449524543542d61342d4850204d32323766204c617365724a6574_managed_psk
    CFG_2G               wifi_cc641a61e819_4346475f3247_managed_psk
                         wifi_cc641a61e819_hidden_managed_none
    Kingstar-Lo          wifi_cc641a61e819_4b696e67737461722d4c6f_managed_psk
    jachunfree_5         wifi_cc641a61e819_6a616368756e667265655f35_managed_psk
    ChinaNet-mbCu-5G     wifi_cc641a61e819_4368696e614e65742d6d6243752d3547_managed_psk
    HH-V-1               wifi_cc641a61e819_48482d562d31_managed_psk
    ChinaNet-2MNZ        wifi_cc641a61e819_4368696e614e65742d324d4e5a_managed_psk
    ChinaNet-AtTi        wifi_cc641a61e819_4368696e614e65742d41745469_managed_psk
    ChinaNet-mbCu        wifi_cc641a61e819_4368696e614e65742d6d624375_managed_psk
    recynova             wifi_cc641a61e819_726563796e6f7661_managed_psk
    DIRECT-sk-HUAWEI PixLab X1 wifi_cc641a61e819_4449524543542d736b2d485541574549205069784c6162205831_managed_psk
    ChinaNet-AtTi-5G     wifi_cc641a61e819_4368696e614e65742d417454692d3547_managed_psk
    recynova-5G          wifi_cc641a61e819_726563796e6f76612d3547_managed_psk
    Eureka-office        wifi_cc641a61e819_457572656b612d6f6666696365_managed_psk
    BTWIFI6-042426       wifi_cc641a61e819_425457494649362d303432343236_managed_psk
    Eureka-guest         wifi_cc641a61e819_457572656b612d6775657374_managed_psk
    ACCO-TEST            wifi_cc641a61e819_4143434f2d54455354_managed_psk
    Kingstar-Lo-5G       wifi_cc641a61e819_4b696e67737461722d4c6f2d3547_managed_psk
    jachun_link5g        wifi_cc641a61e819_6a616368756e5f6c696e6b3567_managed_psk
    ChinaNet-Ns24        wifi_cc641a61e819_4368696e614e65742d4e733234_managed_psk
    CMCC-YM6M            wifi_cc641a61e819_434d43432d594d364d_managed_none
```

</details>
Desde la lista de Wi-Fi escaneada, use connect XXXX para conectarse.

```bash
connmanctl> connect wifi_cc641a61e819_79647478_managed_psk
connmanctl> exit #Exit the terminal.
```
Después de conectarse exitosamente, use el comando ifconfig para ver la dirección IP obtenida por wlan0.

```bash
armsom@armsom:~$ ping www.baidu.com
```

### BT {#bt}

**1. Ver Bluetooth**

```bash
armsom@armsom:~$ hciconfig -a
hci0:   Type: Primary  Bus: USB
        BD Address: CC:64:1A:61:E9:B6  ACL MTU: 1021:6  SCO MTU: 255:12
        UP RUNNING
        RX bytes:824 acl:0 sco:0 events:63 errors:0
        TX bytes:2289 acl:0 sco:0 commands:63 errors:0
        Features: 0xff 0xff 0xff 0xfa 0xdb 0xbf 0x7b 0x87
        Packet type: DM1 DM3 DM5 DH1 DH3 DH5 HV1 HV2 HV3
        Link policy: RSWITCH HOLD SNIFF PARK
        Link mode: PERIPHERAL ACCEPT
        Name: 'BlueZ 5.77'
        Class: 0x000414
        Service Classes: Unspecified
        Device Class: Audio/Video, Loudspeaker
        HCI Version: 5.2 (0xb)  Revision: 0xddc8
        LMP Version: 5.2 (0xb)  Subversion: 0x1141
        Manufacturer: Realtek Semiconductor Corporation (93)
```
**bluetoothctl**
```bash
armsom@armsom:~$ bluetoothctl
```
**Ingrese el siguiente comando para conectarse**
```bash
[bluetooth]# power on
[bluetooth]# agent on
[bluetooth]# default-agent
[bluetooth]# scan on
[bluetooth]# pair yourDeviceMAC
```

### USB {#usb}

**USB almacenamiento**
1. Primero, inserte la unidad flash USB o el disco duro portátil USB en la interfaz USB del kit CM1
2. Si puede ver el resultado de sdX ejecutando el siguiente comando, indica que el reconocimiento de la unidad USB se realizó correctamente
```
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0  122880000 sda
```
3. El comando mount se puede utilizar para montar una unidad USB en/mnt, y luego se pueden ver los archivos en la unidad USB

```
armsom@armsom:~$ sudo mount /dev/sda1 /mnt
```

4. Después del montaje, puede utilizar el `df - h` comando para ver el uso de capacidad y los puntos de montaje de la unidad flash USB

```
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /mnt
```

### sonido {#audio}

<figure className="armsom-doc-figure"><a href="/img/cm/armsom-cm1-sound.png" target="_blank" rel="noopener noreferrer"><img src="/img/cm/armsom-cm1-sound.png" alt="CM1-IO audio wiring" loading="lazy" /></a><figcaption>CM1-Cableado de audio IO · Haga clic para ver la imagen</figcaption></figure>
Verifique la tarjeta de sonido en el sistema.

```bash
armsom@armsom:~$ aplay -l
**** List of PLAYBACK Hardware Devices ****
card 0: rockchiprk730 [rockchip-rk730], device 0: dailink-multicodecs HiFi-0 [dailink-multicodecs HiFi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
```

registro de sonido
```bash
arecord -D hw:0,0 -f S16_LE -t wav -c2 -r 16000 -d 5 /userdata/t.wav
```

reproducción
```bash
aplay /userdata/t.wav
```

## Declaración de longevidad del producto {#product-longevity-statement}

ArmSoM-CM1 se producirán al menos hasta julio 2035.

## Comprar muestras {#purchase-samples}

ArmSoM Sitio independiente: [https://item.taobao.com/item.htm?ft=t&id=965592864051](https://item.taobao.com/item.htm?ft=t&id=965592864051)

ArmSoM Tienda oficial de AliExpress:

ArmSoM Tienda oficial de Taobao: [https://item.taobao.com/item.htm?ft=t&id=965592864051](https://item.taobao.com/item.htm?ft=t&id=965592864051)

Para OEM y ODM, póngase en contacto con: sales@armsom.org

## Notas importantes {#important-notes}

:::caution
precaución [Protección contra descargas electrostáticas (ESD)]
1. Utilice siempre una muñequera antiestática o tome precauciones ESD antes de manipular el dispositivo para evitar daños.
2. El montaje debe realizarse en un entorno controlado por ESD. Evite el funcionamiento en condiciones secas y de baja humedad.
3. Cuando no esté en uso, guarde el dispositivo en una bolsa antiestática en un ambiente con temperatura controlada y baja humedad.
4. Evite la fricción o colisión al manipular el dispositivo para evitar generar electricidad estática.
5. Manipule el dispositivo por sus bordes, evitando el contacto directo con los chips de la placa base.
6. No conecte ni desconecte cables u otros dispositivos mientras el sistema esté encendido para evitar daños por sobretensiones.
7. Antes de enchufar/desconectar las interfaces de expansión GPIO/MIPI, apague el dispositivo y desconecte el cable de alimentación.

:::

:::danger [Gestión Térmica]

Sin medidas de refrigeración eficaces, la temperatura de la superficie del SoC principal puede superar los 60°C. Evite el contacto directo con el SoC y los inductores de potencia circundantes para evitar quemaduras. Asegúrese de que haya una ventilación adecuada alrededor del dispositivo durante el funcionamiento. No coloque el SBC bajo la luz solar directa. Se recomienda utilizar el oficial. [Kit de ventilador de refrigeración y disipador de calor](./sige-active-cooling-kit) o [Caso de bricolaje](./sige-diy-case1)o soluciones de refrigeración de terceros adecuadas para garantizar un rendimiento térmico óptimo.

:::
