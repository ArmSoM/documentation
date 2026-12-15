---
sidebar_label: "Página principal"
title: "Centro de desarrollo de hardware de código abierto ArmSoM"
description: "Documentación oficial para desarrolladores de ArmSoM para computadoras de placa única y sistemas en módulos Rockchip. Encuentre especificaciones de productos, imágenes Linux, recursos de hardware y tutoriales de desarrollo integrados."
keywords: [ArmSoM, Rockchip SBC, system on module, RK3588, RK3576, embedded Linux, RKNN]
image: /img/armsom-docs-social-v2.png
sidebar_position: 1
slug: /
---

import useBaseUrl from "@docusaurus/useBaseUrl";

<div className="armsom-design-preview" data-page="home" />

<section class="armsom-hero">
  <div class="armsom-hero__copy">
    <p class="armsom-eyebrow">HARDWARE ABIERTO · IA INTEGRADA · ROCKCHIP</p>
    <h1>Cree el próximo producto integrado más rápido.</h1>
    <p class="armsom-hero__lead">Explore Rockchip computadoras de placa única, sistemas en módulos, Linux imágenes y documentación práctica de ingeniería, desde su primer arranque hasta el hardware de producción.</p>
    <div class="armsom-hero__actions">
      <a class="armsom-button armsom-button--primary" href="#choose-your-platform">Elige una plataforma <span>→</span></a>
      <a class="armsom-button armsom-button--secondary" href="./getting-start/cloud-disk">Empezar a construir</a>
    </div>
    <div class="armsom-proof"><span><strong>6 TOPS</strong> IA de vanguardia</span><span><strong>8K</strong> multimedia</span><span><strong>Abierto</strong> recursos de hardware</span></div>
  </div>
  <div class="armsom-hero__visual"><img src={useBaseUrl("/img/banana.jpg")} alt="ArmSoM open-source hardware platforms" width="1362" height="451" loading="eager" fetchpriority="high" /></div>
</section>

<nav className="preview-resources" aria-label="Quick resources"><a href="/es/getting-start/cloud-disk"><strong>Imágenes del sistema <span>↗</span></strong><small>Descargar y comenzar</small></a><a href="/es/getting-start/flash-img"><strong>guía intermitente <span>↗</span></strong><small>Prepara tu primera bota</small></a><a href="/es/armsom-faqs"><strong>Soporte técnico <span>↗</span></strong><small>Encuentre respuestas a preguntas comunes</small></a></nav>


## Elige tu plataforma {#choose-your-platform}

<p class="armsom-section-lead">Comience desde el resultado que desea. Cada plataforma incluye especificaciones, referencias de interfaz, recursos de software y orientación de configuración.</p>

<div class="armsom-choice-grid">
  <a class="armsom-choice-card" href="./armsom-sige7"><span class="armsom-choice-card__icon">✦</span><small>ALTO RENDIMIENTO</small><h3>Sige7 · RK3588</h3><p>Edge AI, 8K multimedia, NAS y alto rendimiento Linux.</p><strong>6 TOPS · dual 2.5GbE →</strong></a>
  <a class="armsom-choice-card" href="./armsom-sige5"><span class="armsom-choice-card__icon">◈</span><small>IA EQUILIBRADA</small><h3>Sige5 · RK3576</h3><p>Una plataforma práctica para IA, redes y prototipos rápidos.</p><strong>6 TOPS · Wi-Fi 6 →</strong></a>
  <a class="armsom-choice-card" href="./armsom-cm5"><span class="armsom-choice-card__icon">▣</span><small>HARDWARE A MEDIDA</small><h3>CM5 · RK3576</h3><p>Diseño de módulos de cómputo y placas portadoras para productos de producción.</p><strong>SoM · diseño del portador →</strong></a>
  <a class="armsom-choice-card" href="./armsom-forge1"><span class="armsom-choice-card__icon">⌁</span><small>CONTROL INDUSTRIAL</small><h3>Forge1 · RK3506J</h3><p>HMI industriales, gateways y sistemas de control de larga duración.</p><strong>Grado industrial →</strong></a>
</div>

<div class="armsom-paths"><a href="#product-series"><strong>¿Qué familia ArmSoM se adapta a tu proyecto?</strong><span>Comparar series y opciones de integración →</span></a><a href="#product-catalog-table"><strong>¿Necesita una comparación completa?</strong><span>Navegar por el catálogo de productos →</span></a></div>

## Comparación de series de productos {#product-series}

Elija primero su enfoque de desarrollo, luego la computación y la conectividad. Compare las computadoras de placa única, los módulos de cómputo y las plataformas industriales a continuación.

| familia | Factor de forma | Características principales | Necesidades típicas |
| --- | --- | --- | --- |
| **sitio** | Computadora de placa única (SBC) | Computación e interfaces periféricas comunes en una placa | Aprendizaje, prototipos rápidos, networking, multimedia e IA de vanguardia |
| **CM** | Módulo informático de placa a placa | Módulo compacto con soporte para interfaces y dimensiones personalizadas | Terminales integradas, hardware personalizado y dispositivos de producción |
| **AIM** | Módulo informático basado en sockets | El zócalo del módulo se conecta a un soporte; orientado hacia la IA y multimedia, con capacidades que varían según el modelo | Sistemas modulares, terminales inteligentes y visión artificial |
| **LM** | Módulo de cómputo LGA soldado | Soldado a un soporte para un diseño de hardware fijo | Integración profunda y dispositivos de producción integrados |
| **Forge** | Tablero de desarrollo de control industrial | Centrados en comunicación industrial, control y HMI. | Gateways industriales, HMI y adquisición de datos |

Estas son prioridades de selección, no casos de uso exclusivos. Verifique el modelo específico y la revisión de hardware para conocer las clasificaciones de temperatura, los recuentos de interfaces y la compatibilidad con el software.


<details>
<summary>Elegir entre CM, AIM y LM</summary>

Los tres proporcionan las principales funciones informáticas. Las diferencias clave son **cómo se conectan a un operador y cómo se fabrica y mantiene el dispositivo terminado**.

| Consideración | CM | AIM | LM |
| --- | --- | --- | --- |
| Conexión | Conectores placa a placa | Zócalo del módulo; AIM7 utiliza SO-DIMM de 260 pines | soldadura LGA; LM7 usa 506 pines |
| Prioridad de integración | Dimensiones compactas y soportes personalizados | Módulo extraíble con retención mecánica. | Integración soldada en un diseño fijo. |
| Reemplazo | Retirar con energía apagada; cuenta para el hardware de montaje | Retirar con energía apagada; cuenta para socket y retención | Requiere retrabajo de soldadura |
| Ejemplos | [CM1](./armsom-cm1), [CM3](./armsom-cm3), [CM5](./armsom-cm5), [CM7S](./armsom-cm7s) | [AIM3](./armsom-aim3), [AIM5](./armsom-aim5), [AIM7](./armsom-aim7) | [LM7](./armsom-lm7) |

:::note
 Verificar compatibilidad
Una forma de conector coincidente no garantiza la intercambiabilidad. Verifique las asignaciones de pines, los requisitos de energía, las dimensiones, la multiplexación de interfaces y el soporte de software antes de reemplazar un módulo o utilizar un proveedor de terceros. La capacidad de la IA también depende del modelo, no sólo del apellido.

:::

</details>

<details>
<summary>Módulos, portadores y kits de desarrollo.</summary>

- **módulo de cálculo**: integra las funciones de procesador, memoria y almacenamiento, según modelo y configuración.
- **tablero portador**: proporciona suministro de energía, ruptura de interfaz y conexiones periféricas.
- **Plataforma o kit de desarrollo**: combina un módulo y un soporte para evaluación, desarrollo de software y creación de prototipos. Confirme qué piezas están incluidas al realizar el pedido.

| Módulo | Plataforma de desarrollo adecuada | Propósito |
| --- | --- | --- |
| [CM1](./armsom-cm1) | [CM1-IO](./armsom-cm1#cm1-io-hardware-interface) | Control industrial y evaluación de interfaces. |
| [CM5](./armsom-cm5) | [CM5-IO](./armsom-cm5#cm5-io) | Referencia de desarrollo integrado y diseño de portadores |
| [AIM7](./armsom-aim7) | [AIM-IO](./armsom-aim7#aim-io) | IA, multimedia y evaluación de periféricos |
| [LM7](./armsom-lm7) | [W3](./armsom-w3) | Plataforma de desarrollo basada en LM7 |

**W3 es una plataforma de desarrollo basada en LM7. Un operador de IO no es otro nivel de rendimiento informático.** Después de la evaluación, puede diseñar un transportista exclusivo para su producto.

</details>

<details>
<summary>Elegir dentro de la familia Sige</summary>

| modelo | Procesador | Prioridad de selección |
| --- | --- | --- |
| [Sige1](./armsom-sige1) | Rockchip RK3528 | Nivel básico Linux, redes básicas y aplicaciones ligeras |
| [Sige3](./armsom-sige3) | Rockchip RK3568B2 | Desarrollo integrado general, redes y expansión periférica. |
| [Sige5](./armsom-sige5) | Rockchip RK3576 | Computación general e IA de vanguardia con una NPU 6 TOPS |
| [Sige6](./armsom-sige6) | Allwinner A733 | Una plataforma Allwinner, seleccionada teniendo en cuenta su ecosistema de software |
| [Sige7S](./armsom-sige7s) | Rockchip RK3588S | Computación de alto rendimiento e IA en un formato compacto |
| [Sige7](./armsom-sige7) | Rockchip RK3588 | Rendimiento y expansión de alta velocidad, incluido almacenamiento dual 2.5GbE y PCIe 3.0 |

**Los números de modelo no son una clasificación de rendimiento multiplataforma.** Sige6 utiliza silicio Allwinner y no es simplemente un nivel de rendimiento entre Sige5 y Sige7. Compare dimensiones, redes y expansión al elegir entre Sige7S y Sige7. TOPS describe el cálculo teórico con una precisión especificada; El rendimiento real de la IA depende del modelo, los operadores admitidos, la memoria y la implementación.

</details>

<details>
<summary>Aplicaciones industriales y especializadas</summary>

- **[Forge1](./armsom-forge1)**: Plataforma basada en RK3506J para HMI, gateways industriales y terminales de control. Incluye interfaces RS485 y CAN; su documentación especifica un rango operativo de −40°C a 85°C.
- **[P2pro](./armsom-p2pro)**: Plataforma basada en RK3308 enfocada en interfaces de audio, voz y aplicaciones de IoT.
- **[KVM](./armsom-kvm)**: diseñado para acceso a teclado, mouse y video basado en red y administración remota de equipos.

</details>

<details>
<summary>Comience con sus requisitos</summary>

1. **Haga que una aplicación se ejecute rápidamente**: empezar con Sige; Considere Forge o KVM para control industrial o gestión remota.
2. **Personalice las dimensiones, las interfaces y el gabinete**: elija CM, AIM o LM y evalúe un transportista coincidente.
3. **Definir las necesidades informáticas**: verifique la CPU, la memoria, la compatibilidad con el modelo AI y el procesamiento de video.
4. **Verificar la conectividad física**: verificar velocidades de Ethernet, USB recuentos, cámaras, pantallas, PCIe e interfaces industriales.
5. **Revisar los requisitos de producción.**: confirme imágenes del sistema, controladores, potencia, refrigeración, temperatura, diseño mecánico y configuraciones disponibles.

</details>

## ArmSoM Hoja de ruta de la plataforma {#armsom-platform-roadmap}

<figure className="armsom-roadmap">
  <a href="/img/armsom-platform-roadmap.png" target="_blank" rel="noopener noreferrer">
    <img src={useBaseUrl("/img/armsom-platform-roadmap.png")} alt="ArmSoM Platform Roadmap" width="1373" height="676" loading="lazy" />
  </a>
  <figcaption><a href="/img/armsom-platform-roadmap.png" target="_blank" rel="noopener noreferrer">Ver hoja de ruta en resolución completa ↗</a></figcaption>
</figure>

## ArmSoM Descripción general del producto   {#armsom-product-overview}

### Computadoras de placa única serie Sige {#sige-series-single-board-computers}

**Inicie el desarrollo de software y la evaluación de aplicaciones en una sola placa.** Sige integra el procesador, la memoria y las interfaces periféricas comunes para los desarrolladores que desean iniciar un sistema, conectar hardware y ejecutar aplicaciones rápidamente.

- **Aprendizaje y creación de prototipos**: Linux desarrollo, educación en programación, sensores y evaluación de aplicaciones.
- **Redes y multimedia**: elija interfaces Ethernet, de almacenamiento y de visualización para puertas de enlace, servidores domésticos o señalización digital.
- **IA de vanguardia**: seleccione un modelo equipado con NPU para su carga de trabajo, luego verifique el soporte del operador y las herramientas de implementación.

Sige1 y Sige3 cubren el desarrollo integrado general y de nivel básico. Sige5 combina informática general con IA, mientras que Sige6 ofrece la plataforma Allwinner A733. Sige7S enfatiza las dimensiones compactas; Sige7 ofrece más expansión de almacenamiento y redes de alta velocidad.

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-Sige1](/armsom-sige1)<br/>Rockchip RK3528 | [ArmSoM-Sige3](/armsom-sige3)<br/>Rockchip RK3568B2 | [ArmSoM-Sige5](/armsom-sige5)<br/>Rockchip RK3576 |
| --- | --- | --- |
| ![ArmSoM Sige1](/img/sige/armsom-sige1.png) | ![ArmSoM Sige3](/img/sige/armsom-sige3.png) | ![ArmSoM Sige5](/img/sige/armsom-sige5.png) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-Sige6](/armsom-sige6)<br/>Allwinner A733 | [ArmSoM-Sige7](/armsom-sige7)<br/>Rockchip RK3588 | [ArmSoM-Sige7S](/armsom-sige7s)<br/>Rockchip RK3588S |
| --- | --- | --- |
| ![ArmSoM Sige6](/img/sige/armsom-sige6.png) | ![ArmSoM Sige7](/img/sige/armsom-sige7.png) | ![ArmSoM Sige7S](/img/sige/armsom-sige7s.png) |

</div>

<details>
    <summary>
       Comparación de especificaciones para Sige7s/7/6/5/3/1
    </summary>

|        | Sige7s |Sige7  | Sige6 |  Sige5 | Sige3 |Sige1 |
| --------- | --- | --- |--- | --- |  --- | --- |
| Proceso de SoC | 8nm | 8nm | 12nm | 8nm | 22nm | 28nm |  
| CPU | Rockchip RK3588s <br/> Cortex-A76 x4 @ 2.4GHz y Cortex-A55 x4 @ 1.8GHz |  Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz y Cortex-A55 x4 @1.8GHz | Allwinner A733 <br/> Cortex-A76 x2 @ 2.0GHz y Cortex-A55 x6 @ 1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz y Cortex-A53 x4 @1.8GHz  | Rockchip RK3568B2 <br/> Cortex-A55 x4 hasta 2.0GHz | Rockchip RK3528 <br/> Cortex-A53 x4 hasta 2.0GHz | 
| GPU | BRAZO Mali-G610 MP4 |  BRAZO Mali-G610 MP4  | Imaginación BXM-4-64 MC1 |GPU ARM Mali G52 MC3 | Armar Mali‑G52‑2EE | ARM Mali-450 GPU |
| NPU | 6 TOPS@INT8(3 Núcleo NPU) | 6TOPS@INT8(3 Núcleo NPU)  | 3 TOPS |6TOPS@INT8(2 Núcleo NPU) | 1TOP@INT8 | - |
| RAM |  2GB/4GB/8GB/16GB/32GB 64-bit LPDDR4x | 4GB/8GB/16GB/32GB 64-bit LPDDR4x | 2GB/4GB/6GB/8GB/12GB/16GB LPDDR5 | 4/8/16GB 32-bit LPDDR4x | 2/4GB 32-bit LPDDR4x |  2/4GB 32-bit LPDDR4x|
| eMMC| 32GB/64GB/128GB eMMC | 64GB/128GB eMMC | 32GB/64GB/128GB eMMC | 32/128GB eMMC| 32GB eMMC | 8 eMMC |
| Tarjeta TF | Ranura Molex, versión de especificaciones 2.x/3.x/4.x(SDSC/SDHC/SDXC) |  si| si| si| si |   si|
| Salida | 1x HDMI 2.1, soporta 8K@60fps <br/> 1x MIPI DSI hasta 1280×800 <br/> 1x DP 1.4 hasta 4K@60fps |  1x HDMI 2.1, soporta 8K@60fps <br/> 1x MIPI DSI hasta 4K@60fps <br/> 1x DP 1.4 hasta 8K@30fps | 1x HDMI 2.0, admite 4K@60fps <br/> 1x MIPI DSI, hasta 4K@60fps <br/> | 1x HDMI 2.1, soporta 4K@120fps <br/> 1x MIPI DSI, hasta 2K@60fps <br/>  1x DP1.4, hasta 4K@120fps | 1x MIPI DSI hasta 2K@60fps <br/> 1x HDMI OUT2.0, admite 4K@60fps |  1x HDMI OUT2.0b, soporta 4K@60fps|
| Decodificador | 8K@60fps H.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8| 8K@60fps H.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8| H.265/VP9/AVS2 4K@60fps <br/> H.264 4K@30fps | H.264, H.265, VP9, AV1 y AVS2 hasta 8K@30fps o 4K@120fps | 4Kp60 H.265/H.264/VP9 | H.265, H.264, AVS2 4K@60fps |
| Codificador | 8K@30fps H.265 / H.264 |  8K@30fps H.265 / H.264| 4K@30fps H264/H265  |H.264 y H.265 hasta 4K@60fps| 1080P60 H.264/H.265 | H.264 y H.265 arriba to1080@60fps|
| wifi | Módulo Wi-Fi AIC8800 6 <br/> 802.11a/b/g/n/ac/ax | Módulo AP6275P Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO con RSDB |  Módulo Wi-Fi AIC8800 6 <br/> 802.11a/b/g/n/ac/ax |Módulo SYN43752 Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO con RSDB |   Módulo SYN43752 Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO con RSDB | Módulo SYN43752 Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO con RSDB|
| PCIE | - | PCIe 3.0 4-carriles <br/> M.2 Clave M 2280 NVMe SSD compatible | PCIe 3.0 2-carriles <br/> M.2 Clave M 2280 NVMe SSD compatible | PCIe 2.1 1-carriles <br/> M.2 Clave M 2280 NVMe SSD compatible | PCIe 3.0 2-carriles <br/> M.2 Clave M 2280 NVMe SSD compatible |  -  |
| Ethernet |  1x Gigabit Ethernet | 2x 2.5G Ethernet |  1x Gigabit Ethernet |  2x Gigabit Ethernet| Gigabit Ethernet y 2.5G Ethernet| Gigabit Ethernet y 2.5G Ethernet|
| USB Anfitrión |  2x USB 3.0 & 2x USB 2.0 | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 3x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 1x USB 3.0 & 1x USB 2.0  | 2x USB 2.0|
| USB-C |  1x USB-C Conector de alimentación | 1x USB-C Conector de alimentación y 1x USB Tipo-C 3.0（DP1.4/OTG） | 1x USB-C (Alimentación/OTG) | 1x USB-C Conector de alimentación y 1x USB Tipo-C 3.0（DP1.4/OTG）| 1x USB-C Conector de alimentación y 1x USB3.0 OTG |  1x USB-C Conector de alimentación y 1x USB2.0 OTG|
| MIPI CSI/DSI | 1x 2-carril MIPI CSI <br/> 1x 2-carril MIPI DSI | 2x 4-carril MIPI CSI <br/> 1x 4-carril MIPI DSI | 1x 4-carril y 1x 2-carril MIPI CSI <br/> 1x 4-carril MIPI DSI | 2x 4-carril MIPI CSI <br/> 1x 4-carril MIPI DSI | 1x 4-carril MIPI CSI <br/> 1x 4-carril MIPI DSI  |  -  |
| 40-Encabezado PIN|  si | si |  si |si | si | si |
| LED | 2x LED | 2x LED | 2x LED | 2x LED |2x LED |  2x LED|
|Dimensiones del tablero|  85 mm × 56 mm × 17 mm | 92mm × 62mm x 14.6mm | 89mm x 56mm x 21.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm |

</details>

### Sistema en módulos y placas portadoras {#system-on-module-and-carrier-boards}

**Cree interfaces personalizadas en torno a un módulo informático establecido.** El módulo proporciona las funciones de procesador principal, memoria y almacenamiento; el operador proporciona alimentación y conexiones periféricas. Evalúe las aplicaciones en una plataforma de desarrollo adecuada y luego diseñe un soporte dedicado para sus dimensiones, conectores y requisitos de montaje.

- **CM / Conexión compacta placa a placa**: para terminales personalizados y dispositivos integrados, con opciones CM1, CM3, CM5 y CM7S para diferentes necesidades informáticas.
- **Módulos basados en AIM/Socket**: para dispositivos inteligentes modulares, IA y aplicaciones multimedia, con plataformas que incluyen AIM3, AIM5 y AIM7.
- **Integración LM/LGA soldada**: representado por LM7, para diseños de módulo fijo con procesos adecuados de montaje, prueba y retrabajo.

CM5-IO, AIM-IO y W3 basado en LM7 proporcionan las correspondientes plataformas de desarrollo y evaluación de interfaces. Verifique las asignaciones específicas de pines del módulo y del portador, los requisitos de energía y el soporte de software antes de emparejarlos.

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-CM5](/armsom-cm5)<br/>Rockchip RK3576 | [ArmSoM-CM7S](/armsom-cm7s)<br/>Rockchip RK3588S | [ArmSoM-AIM5](/armsom-aim5)<br/>Rockchip RK3576 |
| --- | --- | --- |
| ![ArmSoM-CM5](/img/cm/armsom-cm5.png) | ![ArmSoM-CM7S](/img/cm/armsom-cm7s.png) | ![ArmSoM-AIM5](/img/aim/armsom-aim5.png) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-AIM7](/armsom-aim7)<br/>Rockchip RK3588 | [ArmSoM-LM7](/armsom-lm7)<br/>Rockchip RK3588 | [CM7S + CM7S-IO](/armsom-cm7s)<br/>Rockchip RK3588S |
| --- | --- | --- |
| ![ArmSoM-AIM7](/img/aim/armsom-aim7.png) | ![ArmSoM-LM7](/img/lm/armsom-lm7.png) | ![CM7S + CM7S-IO](/img/cm/cm7s-with-carrier.png) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-CM5-IO](/armsom-cm5#cm5-io)<br/>CM5 Kit de fabricación | [ArmSoM-AIM-IO](/armsom-aim7#aim-io)<br/>Kit de creación de objetivos | [ArmSoM-W3](/armsom-w3)<br/>LM7 Kit de fabricación |
| --- | --- | --- |
| ![ArmSoM-CM5-IO](/img/cm/armsom-cm5-io.png) | ![ArmSoM-AIM-IO](/img/aim/armsom-aim-io.png) | ![ArmSoM-W3](/img/lm/armsom-w3.png) |

</div>

#### Módulos de control industriales {#industrial-control-modules}

[CM1](/armsom-cm1) utiliza RK3506J para HMI, control de equipos y comunicación industrial. uso [CM1-IO](/armsom-cm1#cm1-io-hardware-interface) para la evaluación de la interfaz, luego desarrolle un soporte dedicado al integrar el módulo en su propio equipo.

<div class="armsom-product-gallery armsom-product-gallery--2">

| [ArmSoM-CM1](/armsom-cm1)<br/>RK3506J módulo de cómputo | [ArmSoM-CM1-IO](/armsom-cm1#cm1-io-hardware-interface)<br/>Transportista mostrado con CM1 |
| --- | --- |
| ![ArmSoM CM1 front and back](/img/cm/armsom-cm1-front&back1.jpg) | ![ArmSoM CM1-IO with CM1](/img/cm/armsom-cm1-io.png) |

</div>

### Placas de desarrollo industrial de la serie Forge {#forge-series-industrial-development-boards}

**Desarrollar en torno a la conectividad, control y HMI de los equipos.** Forge apunta a puertas de enlace industriales, interfaces de operador y adquisición de datos. Elija según las interfaces de comunicación, la temperatura de funcionamiento y el soporte de software para su sistema de destino.

[Forge1](/armsom-forge1) utiliza RK3506J y proporciona interfaces de comunicación industrial que incluyen RS485 y CAN. Su documentación especifica un rango operativo de −40°C a 85°C. Úselo para evaluar protocolos de dispositivos, mostrar interacción y controlar aplicaciones; considere el módulo CM1 en la misma plataforma de procesador cuando se necesite un formato de hardware personalizado.

<div class="armsom-product-gallery armsom-product-gallery--1">

| [ArmSoM-Forge1](/armsom-forge1) |
|---------|  
|![armsom-forge1](/img/forge/armsom-forge1.png)|

</div>


### Accesorios {#accessories}

**Complete su plataforma con pantallas, cámaras, almacenamiento, refrigeración y gabinetes.** Selecciona accesorios para la placa y aplicación para construir un prototipo práctico.

Verifique las placas compatibles, las asignaciones de pines, los cables, la alimentación y los controladores antes de conectar los accesorios. Un encabezado de 40-pin coincidente no garantiza la compatibilidad con todos los periféricos.

<div class="armsom-accessory-pairs">

<div class="armsom-product-gallery">

| [ArmSoM Pantalla 10 HD](/armsom-display-10-hd) | [ArmSoM Pantalla 7 HD](/armsom-display-7-hd) |
| --- | --- |
| ![ArmSoM Display 10 HD](/img/accessories/armsom-display-10hd.png) | ![ArmSoM Display 7 HD](/img/accessories/armsom-display-7hd.png) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--cameras">

| [ArmSoM Módulo de cámara 1](/armsom-camera-module1) | [ArmSoM Módulo de cámara 2](/armsom-camera-module2) |
| --- | --- |
| ![ArmSoM Módulo de cámara 1](/img/accessories/camera-module1-front.webp) | ![ArmSoM Módulo de cámara 2](/img/accessories/camera-module2-views.webp) |

</div>

</div>

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM Kit de refrigeración activa](/sige-active-cooling-kit) | [Estuche DIY Sige 1](/sige-diy-case1) | [64GB eMMC Módulo](/armsom-emmc-module)<br/>Por Sige7S |
| --- | --- | --- |
| ![ArmSoM Active Cooling Kit](/img/accessories/sige-active-cooling-fan-real.png) | ![Sige DIY Case 1](/img/accessories/sige-diy-case.png) | ![ArmSoM eMMC Module](/img/accessories/armsom-emmc-module-optimized.webp) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--3 armsom-product-gallery--heatsinks">

| [AIM7 Disipador de calor](/sige-active-cooling-kit#aim7) | [CM5/CM7S Disipador de calor](/sige-active-cooling-kit#cm5-cm7s) | [Sige6 Disipador de calor](/sige-active-cooling-kit#sige6) |
| --- | --- | --- |
| ![AIM7 Heatsink](/img/accessories/heatsinks/aim7-front-optimized.webp) | ![CM5/CM7S Heatsink](/img/accessories/heatsinks/cm5-cm7s-front-optimized.webp) | ![Sige6 Heatsink](/img/accessories/heatsinks/sige6-front-optimized.webp) |

</div>

### Tabla de catálogo de productos   {#product-catalog-table}
| **Computadoras de placa única serie Sige** | **Sistema en módulos y placas portadoras** | **IoT/Control industrial** | **Accesorios** |  
|---------|--------------|--------------|---------|  
|[ArmSoM-Sige1](/armsom-sige1)  [Rockchip RK3528]|[ArmSoM-CM5](/armsom-cm5)  [Rockchip RK3576] <br/> [ArmSoM-CM5-IO](/armsom-cm5#cm5-io)  [CM5 Kit de fabricación]|[ArmSoM-Forge1](/armsom-forge1)  [Rockchip RK3506J] | [pantalla-10-hd](/armsom-display-10-hd)|
|[ArmSoM-Sige3](/armsom-sige3)  [Rockchip RK3568B2]|[ArmSoM-AIM5](/armsom-aim5)  [Rockchip RK3576] <br/> [ArmSoM-AIM-IO](/armsom-aim7#aim-io)  [Kit de creación de objetivos]|[ArmSoM-P2pro](/armsom-p2pro)  [Rockchip RK3308] | [ArmSoM Módulo de cámara 1](/armsom-camera-module1) |
|[ArmSoM-Sige5](/armsom-sige5)  [Rockchip RK3576]|[ArmSoM-AIM7](/armsom-aim7)  [Rockchip RK3588] <br/> [ArmSoM-AIM-IO](/armsom-aim7#aim-io)  [Kit de creación de objetivos]| [ArmSoM-KVM](/armsom-kvm)  [Rockchip RK3568B2] | [ArmSoM Kit de refrigeración activa](/sige-active-cooling-kit) |
|[ArmSoM-Sige6](/armsom-sige6)  [Allwinner A733]|[ArmSoM-LM7](/armsom-lm7)  [Rockchip RK3588]<br/> [ArmSoM-W3](/armsom-w3)  [LM7 Kit de fabricación]| ---- | [ArmSoM Módulo de cámara 2](/armsom-camera-module2) |
|[ArmSoM-Sige7](/armsom-sige7)  [Rockchip RK3588]|[ArmSoM-CM7s](/armsom-cm7s)  [Rockchip RK3588s]| ---- |  [Estuche Sige Diy 1](/sige-diy-case1)  |
|[ArmSoM-Sige7s](/armsom-sige7s)  [Rockchip RK3588s]| ---- | ---- | [64GB eMMC Módulo](/armsom-emmc-module) |
## Centro de Documentación   {#documentation-center}

Si tiene algún problema al utilizar esta documentación, comuníquese con nosotros a través de [foro](http://forum.armsom.org/) o [Discord](https://discord.gg/THfTEatpfK), y le responderemos a la brevedad.  

### Únete a la comunidad   {#join-the-community}

- **Foro oficial**: [ArmSoM Foro](http://forum.armsom.org/) - El principal canal de soporte técnico, que admite inglés y chino.  
- **Comunidad de Discord**: [ArmSoM Discord](https://discord.gg/THfTEatpfK) - Un lugar donde los usuarios experimentados y el equipo de ArmSoM están listos para ayudarte.  
- **GitHub oficial**: [ArmSoM GitHub](https://github.com/armsom)  

### Contáctenos   {#contact-us}

**Correo electrónico oficial**: sales@armsom.org  

### Contribuir   {#contribute}

Le invitamos cordialmente a contribuir a la documentación ArmSoM brindando comentarios, enviando correcciones, enriqueciendo el contenido y mostrando su trabajo.  

### Sobre nosotros   {#about-us}

ArmSoM fue fundada en 2021 por un equipo de jóvenes desarrolladores apasionados impulsados por un entusiasmo compartido por la innovación y la libertad de código abierto.  

Inicialmente establecida en Shenzhen, la compañía planea trasladar su sede a Singapur en los próximos tres años para atraer talentos globales con ideas afines.  

### Compra de muestra   {#sample-purchase}

- [ArmSoM Sitio web oficial](https://www.armsom.org/category/all-products)  
- [ArmSoM Tienda Oficial AliExpress](https://www.aliexpress.com/store/1102800175)  
- [ArmSoM Tienda oficial de Taobao](https://armsom.taobao.com/)
