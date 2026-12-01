---
description: "Documentación técnica oficial ArmSoM para ArmSoM Display 10 HD. Encuentre especificaciones de productos, pasos de configuración, guías de uso y referencias de desarrollo integradas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "ArmSoM Display 10 HD"]
image: /img/armsom-social-card.png
sidebar_label: "Pantalla 10 HD"
sidebar_position: 18
slug: /armsom-display-10-hd
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM Pantalla 10 HD {#armsom-display-10-hd}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">Introducción del producto</a><a href="#compatibility">Compatibilidad</a><a href="#general-information">Información general</a><a href="#pinout">Configuración de pines</a><a href="#resources">Recursos</a><a href="#purchase-samples">Comprar muestras</a></nav>

## 1. Introducción del producto {#product-introduction}

El modelo de pantalla ArmSoM Pantalla 10 HD1 es un módulo TFT LCD (pantalla de cristal líquido con transistor de película delgada) TODAS las horas. Este modelo está compuesto por un panel LCD TFT, un circuito de conducción y una luz de fondo, y también tiene un área de visualización activa medida en diagonal de 10.1 pulgadas con resolución FHD (1200 horizontal por 1920 vertical de píxeles) en una disposición de rayas. Muestra 16.7M colores mediante entrada de señal R.G.B de 8 bits.

Adecuado para proyectos interactivos como tabletas, sistemas de entretenimiento y paneles de información.

<figure className="armsom-doc-figure">
  <a href="/img/accessories/armsom-display-10hd.png" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/armsom-display-10hd.png')} alt="armsom-display-10hd" /></a>
  <figcaption>pantalla-arsom-10hd</figcaption>
</figure>


<span id="doc-section-1" className="armsom-section-anchor" />

## 2. Compatibilidad {#compatibility}
- Sige 3/5/7
- CM5
- LM7 & W3

<span id="doc-section-2" className="armsom-section-anchor" />

## 3. Información general {#general-information}
- Dimensión del contorno: 143×228.70×2.25 (TÍPICO) mm 
- Área de visualización: 135.36(H)×216.58(V) mm 
- Número de píxeles: 1200RGB(H)×1920(V) píxeles 
- Paso de píxeles: 0.1128 (H)×0.1128(V) mm 
- Disposición de píxeles: franja vertical RGB 
- Modo de visualización: IPS 
- Tratamiento superficial: AG 
- Luz de fondo: LED blanco 
- Interfaz del sistema: 4 carril MIPI 
- NTSC: 72(tipo) % 
- Dirección de visualización: TODO VER 
- Consumo de energía: por determinar mW


<span id="doc-section-3" className="armsom-section-anchor" />

## 4. Configuración de pines {#pinout}
|N.º de pin| SYMBOL| Descripción |
| -------- | ----------- | ----------- |
|1| NC| OPEN 
|2-3| VDDIN | FUENTE DE ENERGÍA 3.3V
|4| GND| suelo 
|5| RESET| Señal de reinicio global, = VDDIN 
|6| NC| OPEN 
|7| GND |suelo 
|8| MIPI_TDN0| MIPI entrada de datos. 
|9| MIPI_TDP0| MIPI entrada de datos. 
|10| GND| suelo 
|11| MIPI_TDN1| MIPI entrada de datos. 
|12| MIPI_TDP1 |MIPI entrada de datos. 
|13| GND| suelo 
|14| MIPI_TCN |MIPI entrada de reloj. 
|15| MIPI_TCP| MIPI entrada de reloj. 
|16| GND| suelo 
|17| MIPI_TDN2| MIPI entrada de datos. 
|18| MIPI_TDP2 |MIPI entrada de datos. 
|19| GND| suelo 
|20| MIPI_TDN3 |MIPI entrada de datos. 
|21| MIPI_TDP3| MIPI entrada de datos. 
|22| GND | suelo
|23-24| NC| OPEN 
|25| GND| suelo 
|26| NC| OPEN 
|27| CABC |PWM señal de control para controlador LED 
|28-29| NC |OPEN 
|30| GND| suelo 
|31-32| LEDK |Cátodo LED 
|33-38| NC |OPEN 
|39-40| LEDA |Ánodo LED
<span id="doc-section-4" className="armsom-section-anchor" />

## 5. Recursos {#resources}
<div class="cards">
    <a href="https://drive.google.com/file/d/13BqkwRQGyNxGWXQ_LBf9IrNkQIbPgAB4/view?usp=drive_link" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📚</i>
            </div>
            <div class="content">
                <h2>armsom-10HD.dwg</h2>
            </div>
        </div>
    </a>
    <a href="https://drive.google.com/drive/folders/1thrBg90Zbeda20YROLaKWQCQYW65OX6S" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📜</i>
            </div>
            <div class="content">
                <h2>armsom-10HD.pdf</h2>
            </div>
        </div>
    </a>

</div>

<span id="doc-section-5" className="armsom-section-anchor" />

## 6. Comprar muestras {#purchase-samples}

ArmSoM tienda online: [https://www.armsom.org/product-page/armsom-display-10-hd](https://www.armsom.org/product-page/armsom-display-10-hd)
 
ArmSoM Tienda online Aliexpress: [https://aliexpress.com/item/3256806439494827.html](https://aliexpress.com/item/3256806439494827.html) 

ArmSoM Tienda Taobao: [https://item.taobao.com/item.htm?id=770587380434](https://item.taobao.com/item.htm?id=770587380434)

OEM y ODM, póngase en contacto con: sales@armsom.org
