---
description: "El módulo de cámara 3 de ArmSoM usa el sensor de obturador global SmartSens SC132GS. Consulte las especificaciones del objetivo, las placas compatibles y cómo conectar el cable plano de 22 a 31 pines."
keywords: [ArmSoM, SC132GS, DC132, obturador global, módulo de cámara, MIPI CSI-2]
image: /img/accessories/camera-module3-views.webp
sidebar_label: "Módulo de cámara 3"
slug: /armsom-camera-module3
sidebar_position: 15.75
---

import useBaseUrl from '@docusaurus/useBaseUrl';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

# ArmSoM Módulo de cámara 3 {#armsom-camera-module-3}

<nav className="armsom-doc-shortcuts" aria-label="Accesos directos a las secciones"><a href="#product-introduction">Introducción al producto</a><a href="#specifications">Especificaciones</a><a href="#compatibility">Placas compatibles</a><a href="#installation">Conexión del cable plano</a><a href="#resources">Descargas</a><a href="#purchase-samples">Comprar muestras</a></nav>

## 1. Introducción al producto {#product-introduction}

El módulo de cámara 3 de ArmSoM utiliza un sensor de imagen SmartSens SC132GS de obturador global con una resolución de 1080 × 1280 píxeles. El obturador global expone todos los píxeles a la vez, lo que reduce la inclinación y la distorsión de los objetos que se mueven a gran velocidad. El módulo permite leer códigos de barras en una cinta transportadora, comprobar la posición de las piezas o seguir objetos en movimiento.

<figure className="armsom-doc-figure" style={{maxWidth: 680}}>
  <img
    src={useBaseUrl('/img/accessories/camera-module3-views-680.webp')}
    srcSet={useBaseUrl('/img/accessories/camera-module3-views-680.webp') + ' 1x, ' + useBaseUrl('/img/accessories/camera-module3-views.webp') + ' 2x'}
    width="680" height="340" style={{height: 'auto'}}
    alt="Módulo de cámara 3 de ArmSoM con el objetivo y la inscripción Cam Module 3 en la cara frontal y el conector de 22 pines en la cara posterior"
  />
  <figcaption>A la izquierda, la cara del objetivo. A la derecha, la del conector del cable plano.</figcaption>
</figure>

## 2. Especificaciones {#specifications}

| Característica | Especificación |
| --- | --- |
| Sensor de imagen | SmartSens SC132GS, aproximadamente 1,3 megapíxeles, obturador global |
| Resolución | 1080 × 1280 píxeles (ancho × alto) |
| Formato óptico / tamaño de píxel | 1/4 de pulgada / 2,7 µm × 2,7 µm |
| Distancia focal / apertura | 4,81 mm / F1.8 |
| Campo de visión | 79° horizontal, 61° vertical, 100° diagonal |
| Interfaz del módulo | MIPI CSI-2 de cuatro carriles, conector de cable plano de 22 pines con contactos inferiores, cierre abatible y paso de 0,5 mm |
| Dimensiones de la placa | 25 mm × 25 mm |
| Orificios de montaje | 4 orificios de 2 mm de diámetro, con 21 mm entre centros tanto en horizontal como en vertical |

El SC132GS alcanza hasta 120 fps en modo lineal de 10 bits. En las placas de la tabla, la versión en color del DC132 se configura de forma predeterminada a **60 fps**.

## 3. Placas compatibles {#compatibility}

Utilice el **cable plano FPC de 22 a 31 pines** correspondiente. Busque en la tabla el conector de cámara de su placa de desarrollo o placa portadora. Haga clic en el nombre de la placa para ver un ejemplo de captura con el SC132GS.

| Placa de desarrollo / placa portadora | Conector para el SC132GS |
| --- | --- |
| [Sige5](./armsom-sige5#sige-manual-sc132gs) | CAM0 (J12) o CAM1 (J25) |
| [Sige7](./armsom-sige7#sige-manual-sc132gs) | CAM0 (J12) o CAM1 (J25) |
| [CM5 + CM5-IO](./armsom-cm5#cm5-io-sc132gs) | MIPI-CSI1 (J12) |
| [AIM5 + AIM-IO](./armsom-aim5#aim-io-sc132gs) | CAM2 (J12) o CAM3 (J24) |
| [AIM7 + AIM-IO](./armsom-aim7#aim-io-sc132gs) | CAM2 (J12) o CAM3 (J24) |
| [LM7 + W3](./armsom-w3#w3-sc132gs) | CAM0 (J12) |

Antes de usar J12 en la W3, siga el enlace «LM7 + W3» de la tabla y consulte los requisitos de conexión en el manual de la W3.

## 4. Conexión del cable plano {#installation}

1. **Desconecte la alimentación de la placa** y abra el seguro del conector situado en la parte posterior del módulo. Inserte el **extremo de 22 pines (paso de 0,5 mm)** con los contactos metálicos orientados hacia la placa de la cámara. Introduzca el cable hasta el fondo y cierre el seguro.
2. Inserte el **extremo de 31 pines (paso de 0,3 mm)** en el conector de la placa que se indica en la tabla. Alinee los contactos metálicos del cable con los del conector. Compruebe que el cable esté recto y plano y cierre el seguro.

<figure className="armsom-doc-figure" style={{maxWidth: 380}}>
  <img
    src={useBaseUrl('/img/accessories/camera-module3-ribbon.webp')}
    srcSet={useBaseUrl('/img/accessories/camera-module3-ribbon.webp') + ' 500w, ' + useBaseUrl('/img/accessories/camera-module3-ribbon-full.webp') + ' 1086w'}
    sizes="(max-width: 412px) calc(100vw - 2rem), 380px"
    width="1086" height="1448" style={{width: '100%', height: 'auto', maxHeight: 'none'}}
    loading="lazy"
    alt="Vista frontal y posterior de la cámara con el cable plano conectado. A la izquierda se ven los 31 contactos metálicos en el extremo inferior y a la derecha, el conector de 22 pines de la parte posterior del módulo."
  />
  <figcaption>Los contactos de la parte inferior de la imagen izquierda se conectan a la placa. La imagen derecha muestra la orientación del cable al insertarlo en el módulo.</figcaption>
</figure>

## 5. Descargas {#resources}

Busque `SC132GS` o `DC132` en [Google Drive de ArmSoM](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56?usp=drive_link) para consultar la hoja de datos del sensor, el plano de dimensiones del módulo y el esquema eléctrico del cable plano.

## 6. Comprar muestras {#purchase-samples}

<PurchaseLinks product="camera-module3" />

Para consultas sobre OEM y ODM, escriba a [sales@armsom.org](mailto:sales@armsom.org).

Para solicitar muestras o hacer un pedido al por mayor, indique **ArmSoM Camera Module 3 (SC132GS)** y el modelo de su placa de desarrollo o placa portadora. Así, el equipo de ventas podrá confirmar qué cable plano necesita.
