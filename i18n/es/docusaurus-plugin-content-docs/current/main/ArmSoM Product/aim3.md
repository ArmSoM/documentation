---
title: "ArmSoM AIM3 | Documentación del módulo de cómputo RK3568B2"
image: /img/armsom-social-card.png
description: "ArmSoM-AIM3"
keywords: [armsom, armsom-aim3, RK3568  Development Boards, RK3568 Core borad, rockchip]
sidebar_label: "AIM3"
sidebar_position: 3
slug: /armsom-aim3
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import ProductIntro from '@site/src/components/ProductIntro';

<span id="aim3-product-overview" className="armsom-section-anchor" />

<ProductIntro model="aim3" title="AIM3 Descripción general del producto" />

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Descripción general {#overview}
ArmSoM-AIM3 es un sistema en chip (SoC) de uso general de gama media a alta que ofrece alto rendimiento y bajo consumo de energía. Construido sobre tecnología de proceso 22nm, integra:
- CPU ARM Cortex-A55 de cuatro núcleos a 2GHz
- GPU ARM Mali G52
- NPU compatible con INT8/INT16/FP16/BFP16 con potencia informática 1 TOPS@INT8
- Unidad de procesamiento de video avanzada que admite:
  - 4Kp60 H.265/VP9 decodificación
  - 1080p60 H.264 codificación

### Especificaciones clave {#key-specifications}
- **SOC**: Rockchip RK3568
- **Memoria**: 2/4/8GB LPDDR4x
- **Almacenamiento**: 8/16/32/64GB eMMC
- **Tensión de entrada del módulo**: Se recomiendan 4.0V; no superar 5.5V. Corriente de entrada de pico: 3A.
- **Temperatura de funcionamiento**: 0℃ ~ 60℃
- **Dimensiones**: 92×62×14.6mm
- **Soporte de sistema operativo**:
  - Oficial: Android 12, Debian 11, Buildroot
  - Comunidad: Armbian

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

<span id="product-manual" className="armsom-section-anchor" />

## Manual de usuario {#getting-started}
<a href="./armsom-aim7#aim-io-user-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>Manual de usuario de AIM-IO</h2>
            <p>Guía de inicio rápido para AIM-IO</p>
        </div>
    </div>
</a>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Especificaciones de hardware {#hardware-specifications}

### Diseño de interfaz {#interface-layout}
![ArmSoM-AIM3-a](/img/aim/aim3-a.png)

<div className="armsom-image-caption">ArmSoM-AIM3-a</div>

![ArmSoM-AIM3-b](/img/aim/aim3-b.png)

<div className="armsom-image-caption">ArmSoM-AIM3-b</div>


:::tip

Todos los pines GPIO mantienen la compatibilidad con las placas de desarrollo NVIDIA Jetson TX2 y Nano, con un factor de forma idéntico.

:::

### Diagrama de bloques {#block-diagram}

<details>
    <summary>Rockchip RK3568B2 (SoC)</summary>

![Rockchip RK3568B2](/img/sige/rk3568b2.png)

</details>

### Especificaciones detalladas {#detailed-specifications}
<details>
    <summary>Especificaciones completas de hardware</summary>

<table>
    <thead>
        <tr>
            <th>categoría</th>
            <th>Características</th>
      </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th>Pantalla</th>
            <td><li>1× HDMI interfaz</li><li>1× interfaz eDP, expuesta por separado de HDMI</li><li>1× 4-carril MIPI interfaz DSI; el transportista debe encaminar los carriles requeridos</li></td>
        </tr>
        <tr>
            <th>cámara</th>
            <td><li>2x 2-carril MIPI CSI (2.5Gbps por carril)</li></td>
        </tr>
        <tr>
            <th>Redes</th>
            <td>
              <li>1x GMAC con interfaz RGMII/RMII</li>
              <li>10/100/1000Mbps soporte</li>
            </td>
        </tr>
        <tr>
            <th>alta velocidad</th>
            <th><li>1x PCIe 2.0</li>
            <li>1x PCIe 3.0x2</li>
            <li>1x SATA</li>
            </th>
        </tr>
        <tr>
            <th>USB</th>
            <td><li>1x USB 3.0 (Gen1)</li><li>3x USB 2.0</li></td>
        </tr>
        <tr>
            <th>I/O</th>
            <td><li>Depurar UART x1, UART+FC x2</li>
                <li>SPI x2, I2C x4 (1.8V/3.3V)</li>
                <li>CAN x1, I2S x2</li>
                <li>SD 4.0/SDIO 3.0</li>
                <li>PWM x4, GPIOs</li></td>
        </tr>
    </tbody>
</table>
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Recursos de desarrollo {#development-resources}

### Fuentes del SDK {#sdk-sources}

<div class="cards">
<a href="https://github.com/armbian/build" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Armbian</h2>
            <p>Entorno de compilación de Armbian Linux</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/rockchip-kernel" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>AIM3 Linux</h2>
            <p>Kernel de Linux para Rockchip</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/u-boot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>AIM3 U-Boot</h2>
            <p>Código fuente del gestor de arranque</p>
        </div>
    </div>
</a>

<a href="./advanced-manual/rknn-llm" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>RKNN-LLM</h2>
            <p>Ejecutar modelos de IA en Rockchip</p>
        </div>
    </div>
</a>
</div>

### Imágenes oficiales {#official-images}
ArmSoM proporciona las siguientes imágenes oficiales del sistema. Seleccione la carpeta del producto y la versión de la imagen correspondientes en la unidad compartida.

| OS | Descripción | Descargar |
|:---:|:---|:---:|
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 para AIM3:** <br/>Debian 12 (Ratón de biblioteca) imágenes del sistema. Abra la carpeta del producto correspondiente en la unidad compartida; Las versiones disponibles y las variantes de escritorio se enumeran allí. | [Carpeta raíz de Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![android](/img/sige/android.png) | **Android 12 para AIM3:**  Controles de privacidad mejorados y funciones impulsadas por IA | Próximamente |

[Grabar una imagen del sistema](./getting-start/flash-img)

### Imágenes de la comunidad {#community-images}
| OS | Descripción | Descargar |
|:---:|:---|:---:|
| ![armbian](/img/armbian-logo.png) | **Armbian para AIM3:**  Construcciones Linux personalizables para SBC | [Armbian Imagen](https://armbian.com/boards?vendor=armsom) |

### Recursos de hardware {#hardware-resources}

Abre la carpeta AIM3 en Google Drive.

<div class="cards">
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📦</i>
        </div>
        <div class="content">
            <h2>AIM3 · Esquemas</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📐</i>
        </div>
        <div class="content">
            <h2>AIM3 · Planos 2D</h2>
        </div>
    </div>
</a>
</div>

<span id="doc-section-5" className="armsom-section-anchor" />

## Certificaciones {#certifications}
- Cumple con CE/FCC/RoHS

<span id="doc-section-6" className="armsom-section-anchor" />

## Disponibilidad {#availability}
ArmSoM-AIM3 permanecerá en producción hasta al menos agosto 2034.

## Compra {#purchasing}
- Tienda oficial: 
- Consultas de fabricantes de equipos originales: sales@armsom.org

## Notas importantes {#important-notes}
:::caution
precaución [Protección ESD]
1. Utilice siempre muñequeras antiestáticas al manipular
2. Guárdelo en bolsas antiestáticas cuando no esté en uso.
3. Evite el contacto directo con los componentes IC

:::

:::danger [Gestión Térmica]
- La temperatura de la superficie del chip puede exceder los 60°C sin enfriarse
- uso oficial [kits de enfriamiento](./sige-active-cooling-kit) o soluciones de terceros
- Asegúrese de que haya una ventilación adecuada durante el funcionamiento.

:::
