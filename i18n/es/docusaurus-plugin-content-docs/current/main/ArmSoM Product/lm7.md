---
title: "ArmSoM LM7 | RK3588 Documentación del sistema en módulo LGA"
description: "ArmSoM LM7 es un sistema en módulo RK3588 LGA para productos embebidos profundamente integrados, con una CPU de 8 núcleos, rendimiento de NPU de hasta 6 TOPS, opciones de memoria y soporte de diseño de placa portadora personalizada."
keywords: [ArmSoM LM7, RK3588 LGA module, system on module, embedded AI, custom carrier board]
sidebar_label: "LM7"
sidebar_position: 4
slug: /armsom-lm7
image: /img/lm/lm7.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';

<span id="product-introduction-lm7" className="armsom-section-anchor" />

<ProductIntro model="lm7" title="Introducción del producto: LM7" />

<div className="armsom-design-preview" data-page="lm7" />

Conozcamos LM7 en 5 minutos.

<section className="preview-product"><div className="preview-product__visual"><img src={require('@site/static/img/lm/lm7.png').default} alt="ArmSoM-lm7" width="636" style={{display: 'block', width: '636px', maxWidth: '100%', height: 'auto', margin: '1.25rem auto'}} /><div className="armsom-image-caption">ArmSoM-lm7</div></div><div className="preview-product__facts"><span className="preview-kicker">Módulo de cómputo LGA</span><h2>Rockchip RK3588</h2><p>Computación central. Tu próximo producto.</p><dl><div><dt>CPU</dt><dd>8 núcleos</dd></div><div><dt>NPU</dt><dd>6 TOPS</dd></div><div><dt>LGA</dt><dd>506 PIN</dd></div><div><dt>PCB</dt><dd>45 × 50 mm</dd></div></dl><a className="armsom-button armsom-button--primary" href="#doc-section-4">Explorar recursos ↗</a><a className="preview-text-link" href="#doc-section-2">Leer el manual de usuario →</a></div></section>

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Descripción general {#overview}

El ArmSoM-LM7 adopta el último modelo insignia de Rockchip, RK3588, que es un procesador de ocho núcleos 64 bits con una frecuencia máxima de hasta 2.4GHz y una 6 TOPS NPU. Admite hasta 32GB de memoria grande.

Admite codificación y decodificación de video 8K, con empaque LGA para una mayor capacidad de transmisión y estabilidad. 






Podemos proporcionar materiales de diseño de referencia de zócalos para que los usuarios los personalicen en profundidad de forma independiente. 

Se puede aplicar a campos diversificados como PC ARM, informática de punta, servidores en la nube, inteligencia artificial, informática en la nube, realidad virtual/aumentada, blockchain, NVR inteligentes, etc.

:::tip
 Rockchip RK3588
- [ArmSoM-Sige7](./armsom-sige7) SBC con IA;
- [ArmSoM-AIM7](./armsom-aim7) AIM7 tablero central, [ArmSoM-AIM-IO](./armsom-aim7#aim-io)  Junta IO de AIM Companion;
- [ArmSoM-LM7](./armsom-lm7) placa base LGA, [ArmSoM-W3](./armsom-w3) kit para fabricar placas base LGA;

Con el poderoso ecosistema y la variedad de módulos de extensión, ArmSoM puede ayudar a los usuarios a pasar fácilmente de ideas a prototipos y producción en masa, lo que la convierte en una plataforma creativa ideal para creadores, soñadores y aficionados.

:::

### Parámetros clave  {#key-parameters}

- **SOC**: Rockchip RK3588
- **CPU**: RK3588 Cortex-A76 de cuatro núcleos @ 2.4GHz + Cortex-A55 de cuatro núcleos @ 1.8GHz, proceso 8nm  
- **GPU**: BRAZO Mali-G610 MP4
- **NPU**: Potencia de cálculo de hasta 6 TOPS (INT8), admite computación mixta INT4/INT8/INT16
- **VPU/códec**:  
  - **Decodificación de hardware**: 8K@60fps H.265/VP9/AVS2, 8K@30fps H.264 AVC/MVC, 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8  
  - **Codificación de hardware**: 8K@30fps H.265 / H.264
- **RAM**: 4GB/8GB/16GB (máximo 32GB) 64bit LPDDR4/LPDDR4x
- **destello**: 16GB/32GB/64GB/128GB eMMC
- **Tensión de entrada del módulo**: Se recomiendan 4.0V; no superar 5.5V. Corriente de entrada de pico: 3A.
- **Temperatura de funcionamiento**: 0°C ~ 70°C
- **Tipo de interfaz**: Paquete LGA, 506 pines en total
- **Sistemas operativos**: 
  - **ArmSoM imágenes oficiales**: Debian 12, Ubuntu 22.04, Android 12
  - **Respaldado por el tercero**: Armbian, Ubuntu 20.04, Ubuntu 22.04, sistema operativo Kylin
- **PCB**: Diseño de PCB de 12 capas
- **Peso**: Aproximadamente 13.4g  
- **Tamaño**: 45mm × 50mm × 4.5mm (arriba: 2.2mm + PCB: 1.2mm + abajo: 1.1mm)

### Alimentación del módulo {#module-power-supply}

| Parámetro | Recomendación |
| --- | --- |
| Tensión de alimentación recomendada | 4.0V DC |
| Límite superior de entrada | 5.5V; límite que no debe superarse, no tensión de funcionamiento recomendada |
| Corriente de entrada de pico | 3A en la entrada del módulo, sin la placa portadora ni los periféricos |

**¿Se puede alimentar el módulo directamente con 5V?**

Diseñe la alimentación para 4.0V regulados en lugar de adoptar 5V por defecto. La entrada del PMIC no debe superar 5.5V. El error del convertidor DC-DC, el sobreimpulso de arranque o los transitorios de carga pueden superar ese límite y dañar el PMIC. Deje margen de tensión; no se base únicamente en el valor nominal de la fuente.

La fuente debe suministrar los 3A de pico del módulo, con margen adicional para la placa portadora, los periféricos y los transitorios. Compruebe tensión, rizado y sobreimpulsos de arranque y de cambios de carga en la entrada del módulo. Estos valores solo se aplican al módulo. Respete las especificaciones independientes de los conectores DC, USB y periféricos. No conecte una entrada de la portadora, como 12V, directamente a los pines de alimentación del módulo.

Se mantiene 4.0V ±5% (3.8–4.2V) como objetivo de regulación recomendado para LM7. El límite de 5.5V no valida todo el intervalo 3.8–5.5V como rango de funcionamiento.


<span id="doc-section-2" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## Manual de usuario {#getting-started}

<a href="./armsom-w3#user-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>LM7 Manual de usuario del kit de desarrollo</h2>
            <p>Cómo empezar con su kit de desarrollo</p>
        </div>
    </div>
</a>

[El conector J12 de W3](/armsom-w3#mipi-csi) admite OV13850 o SC132GS. Compruebe la resistencia de pull-up de RESET en el módulo SC132GS.

<figure className="armsom-doc-figure">

![armsom-camera-module-1](/img/general-tutorial/armsom-camera-module-1.webp)

<figcaption>armsom-camera-module-1</figcaption>
</figure>

<span id="doc-section-6" className="armsom-section-anchor" />

### Accesorios {#accessories}

Estos accesorios se conectan a LM7 a través de la placa portadora W3.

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
</div>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Información de hardware {#hardware}

### Interfaz de hardware {#hardware-interface}

:::info
información  

El ArmSoM-LM7 tiene un tamaño extremadamente pequeño, aproximadamente la mitad del tamaño de una tarjeta de crédito.  

:::

![ArmSoM-LM7 front & back](/img/lm/armsom-rk3588_lga_core_board_front_back.png)

<div className="armsom-image-caption">ArmSoM-LM7 frente &amp; espalda</div>

![ArmSoM-LM7 & Credit-Card-Size.webp](/img/lm/Credit-Card-Size.webp)

<div className="armsom-image-caption">ArmSoM-LM7 &amp; Tamaño-de-tarjeta-de-crédito.webp</div>


### Especificaciones de hardware {#hardware-spec}

La información de la interfaz en esta página se comparó con el esquema interno del módulo central ArmSoM-LM7 V1.1 con fecha 2023-12-26. Este esquema no se ha hecho público. Las capacidades de interfaz siguientes se refieren a señales de módulo y requieren una placa portadora adecuada; Las funciones multiplexadas que comparten los mismos pines o PHY no son puertos independientes adicionales. No equipare estas capacidades con los conectores instalados en el soporte W3.

<details>
    <summary>
        LM7 Especificaciones de hardware
    </summary>
    <table>
    <thead>
        <tr>
            <th>Tipo</th>
            <th>Función</th>
            <th>Cantidad</th>
            <th colspan="2">Parámetros</th>
      </tr>
    </thead>
    <tbody align="left">
        <tr >
            <th rowspan="4">Interfaz de entrada de vídeo</th>
            <th>MIPI PHY combinada de CC(DPHY/CPHY)</th>
            <th>2</th>
            <th><li>Soporta DPHY o CPHY</li><li>Admite 4 canales MIPI DPHY V2.0, con hasta 4.5Gbps por carril </li><li>Admite 3 canal MIPI CPHY V1.1, con hasta 2.5Gbps por carril </li></th>
            <th  rowspan="2">Compatible con MIPI combinaciones de cámaras:<li>2 MIPI DCPHY + 4 MIPI CSI DPHY(2 carriles)</li><li>2 MIPI DCPHY + 1 MIPI CSI DPHY(4 carriles) + 2 MIPI CSI DPHY(2 carriles)</li><li>2 MIPI DCPHY + 2 MIPI CSI DPHY(4 carriles)</li></th>
        </tr>
        <tr>
            <th>MIPI CSI DPHY</th>
            <th>4</th>
            <th><li>2-canal MIPI DPHY V1.2, con hasta 2.5Gbps por carril </li><li>Los carriles DPHY duales 2 se pueden combinar en DPHY de carriles 4 únicos</li></th>
        </tr>
        <tr>
            <th>DVP</th>
            <th>≤1</th>
            <th colspan="2"><li>Interfaz DVP estándar de 8/10/12/16 bits, hasta 150MHz entrada de datos</li><li>Admite interfaz BT.601/BT.656 y BT.1120 VI</li></th>
        </tr>
        <tr>
            <th>HDMI RX</th>
            <th>1</th>
            <th colspan="2"><li>Soporte 3.4Gbps-6Gbps HDMI 2.0</li><li>Soporte 250Mbps-3.4Gbps HDMI 1.4b</li><li>Compatible con HDCP2.3 y HDCP1.4</li></th>
        </tr>
        <tr>
            <th rowspan="4">Interfaz de salida de pantalla</th>
            <th>HDMI/interfaz eDP TX</th>
            <th>≤2</th>
            <th colspan="2"><li>Admite interfaz multiplex dual HDMI/eDP TX (HDMI y eDP dentro de la misma interfaz multiplexada no puede funcionar simultáneamente
）</li><li>HDMI admite resolución 7680×4320@60Hz y ancho de banda 3,6,8,10,12Gbps, HDCP2.3 </li><li>eDP admite resolución 4K@60Hz, cada interfaz admite configuraciones x1, x2, x4, admite ancho de banda 1.62Gbps, 2.7Gbps y 5.4Gbps y HDCP1.3</li></th>
        </tr>
        <tr>
            <th>DP TX</th>
            <th>2</th>
            <th colspan="2"><li>Admite dos interfaces DP TX 1.4a, multiplexadas con USB3.1 Gen1; cada interfaz DP admite carriles 1/2/4</li><li>Resolución hasta 7680×4320@30Hz (RK3588 Hoja de datos V1.5)</li><li>Soporte HDCP2.3, HDCP 1.3</li></th>
        </tr>
        <tr>
            <th>MIPI DSI</th>
            <th>2</th>
            <th colspan="2"><li>Admite doble MIPI DPHY 2.0 o CPHY 1.1, resolución de hasta 4K@60Hz</li><li>Admite pantalla dual MIPI en modo izquierda-derecha, admite formatos RGB/YUV (hasta 10bit)</li></th>
        </tr>
        <tr>
            <th>BT.1120 salida de vídeo</th>
            <th>≤1</th>
            <th colspan="2"><li>Admite formato RGB (hasta 8bit), velocidad de datos de hasta 150MHz,
                 </li><li>Resolución máxima hasta 1920x1080@60Hz</li></th>
        </tr>
        <tr>
            <th rowspan="3">Interfaz de audio</th>
            <th>I2S</th>
            <th>≤4</th>
            <th colspan="2"><li>8 carriles I2S0/I2S1: admite TX y RX, resolución de audio 16-32 bits, frecuencia de muestreo de hasta 192KHz</li><li>2 carriles I2S2/I2S3: admite TX y RX, resolución de audio 16-32 bits, frecuencia de muestreo de hasta 192KHz </li></th>
        </tr>
        <tr>
            <th>SPDIF</th>
            <th>≤2</th>
            <th colspan="2"><li>Admite almacenamiento de datos de audio 2x 16bit</li><li>Admite salida estéreo bifásica</li></th>
        </tr>
        <tr>
            <th>PDM</th>
            <th>≤2</th>
            <th colspan="2"><li>Hasta 8 canales, resolución de audio 16-24 bits, frecuencia de muestreo de hasta 192KHz</li><li>Admite modo de recepción maestra PDM</li></th>
        </tr>
        <tr>
            <th>Puerto de red</th>
            <th>GMAC</th>
            <th>≤2</th>
            <th colspan="2"><li>2 GMAC, proporciona interfaz RGMII / RMII</li><li>Soporte 10/100/1000Mbps tasa de transferencia de datos</li></th>
        </tr>
        <tr>
            <th rowspan="10">Interfaces de comunicación</th>
            <th>SDIO</th>
            <th>≤1</th>
            <th colspan="2"><li>Soporte SDIO3.0</li></th>
        </tr>
        <tr>
            <th>USB 2.0 Anfitrión</th>
            <th>2</th>
            <th colspan="2"><li>Admite dos carriles USB2.0 Host</li></th>
        </tr>
        <tr>
            <th>SATA</th>
            <th>≤3</th>
            <th><li> Controladores 3 SATA3.0, multiplexados con controladores PCIe2.0 y USB_HOST2 mediante PIPE PHY0/1/2</li><li> Soporta eSATA, hasta 6Gbps velocidad de datos</li></th>
            <th rowspan="3"><li>Soporte combinado PIPE PHY0: SATA/PCIe2.1</li><li>Soporte combinado PIPE PHY1: SATA/PCIe2.1</li><li>Compatibilidad combinada con PIPE PHY2: SATA/PCIe2.1/USB3.1 Gen1</li></th>
        </tr>
        <tr>
            <th>USB3.1 Gen1</th>
            <th>≤3</th>
            <th><li>USB3.1 Velocidades de datos Gen1 de hasta 5Gbps</li><li>USB3.1 OTG de doble carril, multiplexado con DP TX (USB3OTG_0 y USB3OTG_1), USB3OTG_0 y USB3OTG_1 compatible con USB Type-C y DP Alt</li><li>USB3 de un solo carril.1 Host multiplexado con PIPE PHY2 (USB3OTG_2)</li></th>
        </tr>
        <tr>
            <th>PCIe2.1</th>
            <th>≤3</th>
            <th><li>Cada interfaz PCIe2.1 admite carril 1 y velocidad de datos de hasta 5Gbps</li></th>
        </tr>
        <tr>
            <th>PCIe3.0</th>
            <th>≤4</th>
            <th colspan="2" ><li>Soporte RC y EP</li><li> Admite una velocidad de datos de hasta 8Gbps por carril</li><li>Admite modos de combinación 4: 1 carril x4, 2 carriles x2, 4 carriles x1, 1 carril x2 + 2 carriles x1</li></th>
        </tr>
        <tr>
            <th>SPI</th>
            <th>≤5</th>
            <th colspan="2"><li>El SoC tiene hasta 5 SPI controladores; SPI2 está reservado para la gestión de energía a bordo. Otros controladores requieren multiplexación de pines y conexiones de placa portadora adecuadas.</li><li>Cada controlador admite dos salidas de selección de chip</li><li>Admite modos maestro en serie, esclavo en serie, configurable por software</li></th>
        </tr>
        <tr>
            <th>I2C</th>
            <th>≤9</th>
            <th colspan="2"><li>El SoC tiene hasta 9 I2C controladores; I2C0 y I2C1 están reservados para la gestión de energía a bordo. Otros controladores requieren multiplexación de pines y conexiones de placa portadora adecuadas.</li><li>Admite modos de dirección de 7 bits y 10 bits</li><li>Velocidad de datos en modo estándar de hasta 100k bits/s, hasta 400k bits/s en modo rápido</li></th>
        </tr>
        <tr>
            <th>UART</th>
            <th>≤10</th>
            <th colspan="2"><li>FIFO de 2 64bit integrados, se pueden usar para TX y RX por separado</li><li>Admite transmisión y recepción de datos en serie de 5 bits, 6 bits, 7 bits, 8 bits, velocidad en baudios de hasta 4Mbps</li><li>10 UARTs admite el modo de control de flujo automático</li></th>
        </tr>
        <tr>
            <th>CAN</th>
            <th>≤3</th>
            <th colspan="2"><li>Soporte 3 CAN 2.0B canales</li><li>Admite transmisión y recepción de tramas estándar y extendidas CAN</li></th>
        </tr>
        <tr>
            <th rowspan="3">Otros interfaz</th>
            <th>GPIO</th>
            <th>GPIOs</th>
            <th colspan="2"><li>El voltaje GPIO depende del dominio de alimentación de E/S. VCCIO1 y VCCIO3 usan 1.8V en este diseño; no asuma que todos los GPIOs son 3.3V. Haga coincidir el voltaje lógico de la placa portadora con cada dominio de pin y use el cambio de nivel cuando sea necesario.</li><li>Todos los GPIOs se pueden usar para generar interrupciones</li><li>Interrupciones activadas por nivel de soporte y activadas por borde</li><li>Admite dirección de pull-up configurable (pull-up débil y pull-down débil)</li></th>
        </tr>
        <tr>
            <th>ADC</th>
            <th>≤7</th>
            <th colspan="2"><li>Admite SAR-ADC de entrada de un solo extremo de 7 12bit, velocidad de muestreo de hasta 1MS/s</li><li>SARADC_IN0 se utiliza para seleccionar el modo de inicio; SARADC_IN1 está etiquetado como CLAVE/RECUPERACIÓN. Conserve sus funciones de arranque/recuperación al diseñar circuitos externos.</li></th>
        </tr>
        <tr>
            <th>PWM</th>
            <th>≤16</th>
            <th colspan="2"><li>Hasta 16 PWM en chip, admite modo de captura</li><li>PWM3, PWM7, PWM11, PWM15 están optimizados para aplicaciones de infrarrojos</li></th>
        </tr>
    </tbody>
</table>
</details>

:::info
información   

Las cantidades de interfaz en la tabla son los valores teóricos máximos para el diseño de hardware o CPU. 

La mayoría de los pines de función tienen relaciones multiplexadas. Para una configuración sencilla, consulte la **[Tabla de funciones de pines](#lm7-hardware-resources)** por los LM7.

:::

### Reservas de autobús a bordo {#onboard-bus-reservations}

Al diseñar una placa portadora, reserve los siguientes buses RK3588 para el circuito de administración de energía integrado del módulo LM7:

| autobús | Uso a bordo |
| --- | --- |
| I2C0 (M2) | Controla los reguladores de potencia de gran núcleo de la CPU (RK860-2 / RK860-3). |
| I2C1 (M2) | Controla el regulador de potencia de la NPU (RK860-2). |
| SPI2 (M2) | Se conecta al RK806-1 PMIC a través de las señales PMIC_SPI. |

Estos buses están reservados para la operación del módulo; no reasigne sus controladores ni multiplexe pines para periféricos de placa portadora. Seleccionar otro grupo mux (M0/M1/M2, etc.) no crea un controlador independiente.

Se deben seleccionar otras interfaces UART, SPI y I2C de acuerdo con las definiciones de pines LGA LM7, las conexiones de la placa portadora y la configuración del software. Un controlador que no está reservado a bordo no está disponible automáticamente en cada grupo mux y las interfaces multiplexadas no necesariamente pueden funcionar simultáneamente. UARTs también se puede asignar como gestor de arranque o Linux consola de depuración.

**Nota de documentación:** La información anterior se comparó con el esquema del módulo central ArmSoM-LM7 V1.1 con fecha 2023-12-26 (`ArmSoM-LM7_1V1_20231226 sch.pdf`). Este es un esquema interno del módulo central, no un esquema de la placa portadora W3. No se ha publicado públicamente y no está incluido en el sitio web público ni en las descargas de Google Drive. Para asignaciones de pines específicas o preguntas sobre el diseño de la placa portadora, comuníquese con [ArmSoM soporte técnico](mailto:fae@armsom.org).

### Kit de desarrollo (W3)  {#development-kit-w3}

[ArmSoM-LM7 Kit de desarrollo (ArmSoM-W3)](./armsom-w3)

### Interfaz de hardware (W3) {#hardware-interface-w3}
<details>
    <summary>
        Interfaz de hardware (W3)
    </summary>
    <img
  src="/img/lm/armsom-lm7-development-kit.jpg"
  alt="W3 Hardware Interface"
  className="session-details-live-video"/>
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
            <h2>núcleo W3</h2>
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
            <h2>arranque w3</h2>
            <p>ArmSoM/u-boot</p>
        </div>
    </div>
</a>

<a href="https://github.com/torvalds/linux/blob/master/arch/arm64/boot/dts/rockchip/rk3588-armsom-lm7.dtsi" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>LM7 Linux principal</h2>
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

### Imágenes oficiales   {#official-images}

ArmSoM proporciona las siguientes imágenes oficiales del sistema. Seleccione la carpeta del producto y la versión de la imagen correspondientes en la unidad compartida.

Los siguientes sistemas han sido probados y verificados oficialmente por ArmSoM:  

Enlace de descarga:
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Enlace de Google Drive</span>
</a>

| logotipo  | Descripción  | Descargar|
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 para LM7 (W3):** <br/>Debian 12 (Ratón de biblioteca) imágenes del sistema. Abra la carpeta del producto correspondiente en la unidad compartida; Las versiones disponibles y las variantes de escritorio se enumeran allí. | [Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS para LM7 (W3):** <br/>Ubuntu 22.04 Imágenes del sistema LTS (Jammy Jellyfish). Seleccione la imagen correspondiente en la carpeta del producto en la unidad compartida. | [Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **Android12 para LM7:** <br/>Android es un sistema operativo de código abierto basado en el kernel Linux, utilizado principalmente para dispositivos móviles, tabletas y relojes inteligentes, entre otros dispositivos inteligentes. |[Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |

#### Información de lanzamiento {#release-information}

Vea el anuncio de lanzamiento oficial inicial de ArmSoM-W3 aquí:  [Aviso de publicación del sistema para ArmSoM-W3](http://forum.armsom.org/t/231115-system-release-notice-for-armsom-w3/139)

### Sistemas de terceros   {#third-party-systems}

| logotipo  | Descripción  | Descargar|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian para W3:** <br/>  Armbian es un marco de compilación informática que permite a los usuarios crear imágenes listas para usar con núcleos funcionales en configuraciones de espacio de usuario variables para varias computadoras de placa única. Proporciona varias imágenes prediseñadas para algunas placas compatibles. Suelen tener sabores Debian o Ubuntu. | [imagen armbiana](https://armbian.com/boards/armsom-w3) |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **ubuntu-rockchip para W3:** <br/> Este proyecto tiene como objetivo proporcionar una experiencia Ubuntu predeterminada para dispositivos Rockchip RK3588. Comience hoy con una imagen de servidor o escritorio Ubuntu para un entorno familiar. | [ubuntu-rockchip](https://github.com/Joshua-Riek/ubuntu-rockchip/releases) |


### LM7 Recursos de hardware  {#lm7-hardware-resources}

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>LM7 Recursos de hardware</span>
</a>

<br/>

<div class="cards">
    <a href="https://docs.google.com/spreadsheets/d/1hcwwZbGElfGMAEaGHhuznplZgvGaaYRy/edit?usp=drive_link&ouid=116290908759287485424&rtpof=true&sd=true" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>LM7 Tabla de funciones de pines</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>LM7 Paquete</h2>
        </div>
    </div>
</a>
</div>
<br/>

#### Recursos del kit de desarrollo (W3) {#development-kit-w3-resources}

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📦</i>
            </div>
            <div class="content">
                <h2>esquemas</h2>
                <p>archivos fuente (orcad)</p>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Pads de la PCB</h2>
            <p>Archivos fuente de PCB (PADS) </p>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>2D</h2>
            <p>2D archivos CAD </p>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>SMD</h2>
            <p>Componentes Posición Referencia de W3</p>
        </div>
    </div>
</a>
</div>

### Nota   {#note}

:::tip

No se recomienda utilizar LM7 para la visualización 8K, porque la salida HDMI 8K impone requisitos de enrutamiento de diseño muy altos que son básicamente inalcanzables con un enfoque de diseño de placa central + placa base.  

A continuación se ofrecen algunos consejos para su referencia de diseño:

1. Se debe adoptar un diseño de placa de una sola pieza. Preste atención a que no haya cambios de capa en toda la ruta de la señal HDMI.  

2. Siga estrictamente las pautas de diseño de referencia del hardware para control de impedancia, coincidencia de longitud de traza, etc.  

3. Se requiere el conector HDMI para admitir el protocolo HDMI 2.1, compatible con 8K.

:::

<span id="doc-section-5" className="armsom-section-anchor" />

## Certificado de producto {#product-certificate}

### CE/FCC/RoHS {#ce--fcc--rohs}

![armsom-lm7-ce-fc-rohs](/img/lm/armsom-lm7-ce-fc-rohs.webp)

<div className="armsom-image-caption">armsom-lm7-ce-fc-rohs</div>



## Declaración de suministro {#supply-statement}

ArmSoM-LM7 permanecerá en producción al menos hasta enero de 2035.

## Comprar muestras  {#purchase-samples}
ArmSoM tienda online: [https://www.armsom.org/product-page/lm7-development-kit](https://www.armsom.org/product-page/lm7-development-kit)
 
ArmSoM Tienda online Aliexpress: [https://www.aliexpress.com/item/3256805435700769.html](https://www.aliexpress.com/item/3256805435700769.html) 

ArmSoM Tienda Taobao: [https://item.taobao.com/item.htm?id=714003739668](https://item.taobao.com/item.htm?id=714003739668)

OEM y ODM, póngase en contacto con: sales@armsom.org

## ¿Qué dicen otros sobre el W3? {#what-do-others-say-about-the-w3-}

- [comparar sbc](https://sbc.compare/69-armsom-w3-8gb): Comparación de referencia W3 en sbc.compare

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
