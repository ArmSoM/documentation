---
description: "Documentación técnica oficial ArmSoM para el ArmSoM Módulo de cámara 1. Encuentre especificaciones de productos, pasos de configuración, guías de uso y referencias de desarrollo integradas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "ArmSoM  Camera Module 1"]
image: /img/accessories/armsom-camera-module1.png
sidebar_label: "Módulo de cámara 1"
slug: /armsom-camera-module1
sidebar_position: 15
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM Módulo de cámara 1 {#armsom-camera-module-1}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">Introducción del producto</a><a href="#compatibility">Compatibilidad</a><a href="#pinout">Configuración de pines</a><a href="#purchase-samples">Comprar muestras</a></nav>

## 1. Introducción del producto {#product-introduction}

ArmSoM utiliza una cámara 4K ultra clara de alto rendimiento ov13850.

El módulo OV13850 tiene las siguientes características:
* Tamaño de píxel: 1.12 μm × 1.12 μm
* 13 millones de píxeles, 30fps
* Admite tamaños de imagen de 13.2MP (4224 x 3136), 10MP (4224 x 2376), 2K (2112 x 1568), EIS1080P (2112 x 1188), EIS 720P (1408 x 792), etc.
Control de bus serie de doble cable (SCCB)
* Hasta 4 canales MIPI salida en serie
* Rango de temperatura de trabajo: 0 ℃~60 ℃, rango de temperatura de almacenamiento: -30 ℃~80 ℃

<figure className="armsom-doc-figure" style={{maxWidth: 310}}>
  <img src={useBaseUrl('/img/accessories/camera-module1-front.webp')} width="848" height="848" style={{height: 'auto'}} alt="Vista frontal del ArmSoM Camera Module 1 con el objetivo y el conector del cable" />
  <figcaption>Vista frontal del módulo de cámara</figcaption>
</figure>


<span id="doc-section-1" className="armsom-section-anchor" />

## 2. Compatibilidad {#compatibility}
- Sige 3/5/6/7
- LM7 & W3
- CM5 / CM7S
- AIM5 / AIM7

<span id="doc-section-2" className="armsom-section-anchor" />

## 3. Configuración de pines {#pinout}

<figure className="armsom-doc-figure" style={{maxWidth: 1040}}>
  <img src={useBaseUrl('/img/accessories/camera-module1-ribbon.webp')} width="1640" height="365" style={{height: 'auto'}} alt="ArmSoM Camera Module 1 con el cable plano FPC conectado" />
  <figcaption>Módulo de cámara con el cable plano FPC conectado</figcaption>
</figure>

|N.º de pin| SYMBOL| Descripción |
| -------- | ----------- | ----------- |
|1| GND| suelo
|2| CSI_RX_D3N| Canal 3 señal negativa diferencial
|3| CSI_RX_D3P| Canal 3 señal positiva diferencial
|4| GND| suelo 
|5| CSI_RX_D2N| Canal 2 señal negativa diferencial
|6| CSI_RX_D2P| Canal 2 señal positiva diferencial
|7| GND |suelo 
|8| NC | NC
|9| NC | NC
|10| GND| suelo 
|11| CSI_RX_D1N | Canal 1 señal negativa diferencial
|12| CSI_RX_D1P |Canal 1 señal positiva diferencial
|13| GND| suelo 
|14| CSI_RX_D0N |Canal 0 señal negativa diferencial 
|15| CSI_RX_D0P| Canal 0 señal positiva diferencial
|16| GND| suelo 
|17| CSI_RX_CLK0N|señal negativa diferencial del reloj de salida
|18| CSI_RX_CLK0P|señal positiva diferencial del reloj de salida
|19| MIPI_VSYNC| Señal de sincronización de trama
|20| MIPI_CLKOUT |señal de reloj
|21| NC | NC
|22| NC | NC
|23| MIPI_CSI_PDN| señal de control
|24| I2C_SCL| I2C señal de reloj
|25| I2C_SDA| I2C señal de datos 
|26|  NC | NC
|27| RESET| Señal de reinicio global
|28-29| VCC_3V3 |VCCIO 
|30-31| VCC_5V0 |VCCIO 
<br/>
<div class="cards">
    <a href="https://drive.google.com/file/d/1A4pPL4b7qqqc8NED2NxWfeoRC7hlyvSu/view?usp=drive_link" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📚</i>
            </div>
            <div class="content">
                <h2>ArmSoM Módulo de cámara 1</h2>
            </div>
        </div>
    </a>
</div>

<span id="doc-section-3" className="armsom-section-anchor" />

## 4. Comprar muestras {#purchase-samples}
ArmSoM tienda online: [https://www.armsom.org/product-page/camera-module-1](https://www.armsom.org/product-page/camera-module-1)
 
ArmSoM Tienda online Aliexpress: [https://aliexpress.com/item/3256806937514891.html](https://aliexpress.com/item/3256806937514891.html) 

ArmSoM Tienda Taobao: [https://item.taobao.com/item.htm?ft=t&id=802634842391](https://item.taobao.com/item.htm?ft=t&id=802634842391)

OEM y ODM, póngase en contacto con: sales@armsom.org
