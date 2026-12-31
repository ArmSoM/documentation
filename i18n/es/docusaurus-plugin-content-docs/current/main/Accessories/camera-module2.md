---
description: "Especificaciones, placas compatibles, ubicaciones de conectores CSI e instalación de cables planos para el módulo de cámara 8 megapíxeles ArmSoM 2 con Sony IMX219."
keywords: [ArmSoM, IMX219, camera module, MIPI CSI-2]
image: /img/accessories/camera-module2-views.webp
sidebar_label: "Módulo de cámara 2"
slug: /armsom-camera-module2
sidebar_position: 15.5
---

import useBaseUrl from '@docusaurus/useBaseUrl';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

# ArmSoM Módulo de cámara 2 {#armsom-camera-module-2}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">Introducción del producto</a><a href="#specifications">Especificaciones</a><a href="#compatibility">Tableros compatibles</a><a href="#installation">Conexión y uso</a><a href="#purchase-samples">Comprar muestras</a></nav>

## 1. Introducción del producto {#product-introduction}

El módulo de cámara ArmSoM 2 utiliza un sensor Sony IMX219 para capturar imágenes fijas de hasta 3280 × 2464 píxeles. Un conector de cinta de 15 pines en la parte posterior conecta el módulo al puerto MIPI CSI-2 de la placa para vista previa en vivo, fotografía a intervalos y proyectos de visión por computadora. buscar `Cam Module 2` debajo de la lente.

<figure className="armsom-doc-figure" style={{maxWidth: 680}}>
  <img
    src={useBaseUrl('/img/accessories/camera-module2-views-680.webp')}
    srcSet={useBaseUrl('/img/accessories/camera-module2-views-680.webp') + ' 1x, ' + useBaseUrl('/img/accessories/camera-module2-views.webp') + ' 2x'}
    alt="ArmSoM Camera Module 2 showing the lens and board markings on the front and the ribbon connector on the back"
  />
  <figcaption>Lado de la lente (izquierda) y lado del conector de cinta (derecha).</figcaption>
</figure>

## 2. Especificaciones {#specifications}

| Artículo | Especificación |
| --- | --- |
| Sensor de imagen | Sony IMX219, aproximadamente 8 megapíxeles |
| Resolución activa | 3280 × 2464 píxeles |
| Formato óptico/tamaño de píxel | 1/4 pulgada / 1.12 µm × 1.12 µm |
| Distancia focal/apertura | 3.04 mm / F2.0 |
| Campo de visión | 62.2° horizontal, 48.8° vertical |
| Interfaz del módulo | 15 conector de cinta de pines, dos carriles MIPI CSI-2 |

Las velocidades de fotogramas disponibles dependen de la resolución y del controlador de la placa. Por ejemplo, el controlador CM7S IMX219 ofrece 15 fps a 3280 × 2464 y 30 fps a 1920 × 1080. [Ver CM7S modos de captura](./advanced-manual/armsom-camera#prepare)

## 3. Tableros compatibles {#compatibility}

El módulo funciona con placas ArmSoM equipadas con un puerto de cámara IMX219. La tabla enumera los conectores identificados en los manuales de la placa. Para un módulo de computación, seleccione el zócalo y el cable plano para su placa portadora.

| Placa / placa base | Conector IMX219 |
| --- | --- |
| [CM5 + CM5-IO](./armsom-cm5#cm5-io-mipi-csi) | MIPI-CSI0 (J25, 15 pines) |
| CM5 + CM4 Nano B IO | CAM0 |
| [CM7S + CM7S-IO](./armsom-cm7s#312-mipi-csi) | CAM0 (J25, 2 carriles) |
| [AIM5 + AIM-IO](./armsom-aim5#aim-io-9-mipi-csi) | CAM0 (J13) o CAM1 (J49) |
| [AIM7 + AIM-IO](./armsom-aim7#aim-io-9-mipi-csi) | CAM0 (J13) o CAM1 (J49) |
| [Sige6](./armsom-sige6#313-mipi-csi) | MIPI-CSI0 (J12, cara frontal) |
| [Sige7S](./armsom-sige7s#313-mipi-csi) | MIPI-CSI (J10, paso de 0,5 mm) |

## 4. Conexión y uso {#installation}

1. Con la placa apagada, conecte la cinta entre el módulo de la cámara y el puerto de la cámara de la placa que se indica arriba. Alinee los contactos metálicos con los contactos de cada zócalo y luego cierre ambos pestillos.
2. Encienda la placa y abra la configuración de la cámara. Seleccionar **IMX219** para el puerto que conectó y habilítelo.

En una CM5 con la placa base CM4 Nano B IO, ejecute `sudo armsom-overlay` y elija la opción de CAM0 que corresponda a la dirección I²C del IMX219. Si edita `/boot/uEnv/uEnvarmsom-cm5-cm4-nano-b-io.txt` manualmente, active solo una de las dos opciones. El ejemplo usa `0x1a`.

- Raspberry Pi Camera Module 2 → `raspberrypi-camera-v2 (IMX219, CAM0, 0x10)`
- ArmSoM Camera Module 2 → `armsom-camera-m2 (IMX219, CAM0, 0x1a)`

```ini
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-cm4-nano-b-io-raspberrypi-camera-v2-imx219-cs0-overlay.dtbo
dtoverlay=/dtb/overlay/rk3576-armsom-cm5-cm4-nano-b-io-armsom-camera-m2-imx219-cs0-overlay.dtbo
```

<figure className="armsom-doc-figure" style={{maxWidth: 500}}>
  <img
    src={useBaseUrl('/img/accessories/camera-module2-ribbon.webp')}
    srcSet={[
      useBaseUrl('/img/accessories/camera-module2-ribbon.webp') + ' 500w',
      useBaseUrl('/img/accessories/camera-module2-ribbon-1000.webp') + ' 1000w',
      useBaseUrl('/img/accessories/camera-module2-ribbon-full.webp') + ' 1086w',
    ].join(', ')}
    sizes="(max-width: 312px) calc(100vw - 2rem), 280px"
    style={{width: 280, maxHeight: 'none'}}
    loading="lazy"
    alt="The ribbon exits the lower edge of Camera Module 2 and folds back up on the right, exposing its metal contacts."
  />
  <figcaption>Las tiras plateadas expuestas en el extremo libre son los contactos de la cinta.</figcaption>
</figure>

## 5. Comprar muestras {#purchase-samples}

<PurchaseLinks product="camera-module2" />

Para consultas sobre OEM y ODM, escriba a [sales@armsom.org](mailto:sales@armsom.org).

Para muestras o pedidos por volumen, especifique **ArmSoM Módulo de cámara 2 (IMX219)** y el modelo de su placa para que el equipo de ventas pueda confirmar el cable plano.
