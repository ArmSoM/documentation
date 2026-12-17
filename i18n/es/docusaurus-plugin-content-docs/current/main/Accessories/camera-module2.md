---
description: "Especificaciones, placas compatibles, ubicaciones de conectores CSI e instalación de cables planos para el módulo de cámara 8 megapíxeles ArmSoM 2 con Sony IMX219."
keywords: [ArmSoM, IMX219, camera module, MIPI CSI-2]
image: /img/accessories/camera-module2-views.webp
sidebar_label: "Módulo de cámara 2"
slug: /armsom-camera-module2
sidebar_position: 15.5
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM Módulo de cámara 2 {#armsom-camera-module-2}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">Introducción del producto</a><a href="#specifications">Especificaciones</a><a href="#compatibility">Tableros compatibles</a><a href="#installation">Conexión y uso</a><a href="#rk3576-imx219">Modos de captura</a><a href="#purchase-samples">Comprar muestras</a></nav>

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

Elija el conector de la placa y su base. La dirección I²C real del módulo debe coincidir con la del overlay IMX219 del SDK.

| Placa / placa base | Conector IMX219 | I²C |
| --- | --- | --- |
| [CM5 + CM5-IO](./armsom-cm5#cm5-io-mipi-csi) | J25 (CAM0, 15-pin) | `0x10` / `0x1a` |
| [CM5 + CM4 Nano B IO](#cm5-cm4-nano-b-io) | CAM0 | `0x10` / `0x1a` |
| [CM7S + CM7S-IO](./armsom-cm7s#312-mipi-csi) | J25 · CAM0 (dos carriles) | `0x10` / `0x1a` |
| [AIM5 + AIM-IO](./armsom-aim5#aim-io-9-mipi-csi) | CAM0 (J13) o CAM1 (J49) | `0x10` / `0x1a` |
| [AIM7 + AIM-IO](./armsom-aim7#aim-io-9-mipi-csi) | CAM0 (J13) o CAM1 (J49) | `0x10` / `0x1a` |
| [Sige6](./armsom-sige6#313-mipi-csi) | MIPI-CSI0 en el frente del tablero | — |
| [Sige7S](./armsom-sige7s#313-mipi-csi) | J10 (MIPI-CSI, 0.5 mm paso) | `0x10` / `0x1a` |

<details id="cm5-cm4-nano-b-io">
<summary>CM5 + CM4 Nano B IO · CAM0</summary>

Ambos overlays están desactivados de forma predeterminada. Quita el `#` solo de la línea correspondiente a la dirección I²C del módulo, guarda el archivo y reinicia la placa.

```bash
sudo nano /boot/uEnv/uEnvarmsom-cm5-cm4-nano-b-io.txt
```

```ini
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-cm4-nano-b-io-camera-imx219-cs0-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-cm4-nano-b-io-armsom-cam-m2-imx219-cs0-overlay.dtbo
```

</details>

## 4. Conexión y uso {#installation}

1. Con la placa apagada, conecte la cinta entre el módulo de la cámara y el puerto de la cámara de la placa que se indica arriba. Alinee los contactos metálicos con los contactos de cada zócalo y luego cierre ambos pestillos.
2. Encienda la placa y siga la guía MIPI-CSI enlazada en la tabla. En las placas Rockchip, active un solo overlay compatible por conector, guarde los cambios y reinicie.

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

### RK3576 / RK3588 / RK3588S · Modos de captura {#rk3576-imx219}

En CM5, AIM5, CM7S, AIM7 y SiGE7S, las imágenes de Debian 12 y Ubuntu 22.04 con `armsom-camera-mode` permiten cambiar de modo tanto en escritorio como en Server. Puede empezar a capturar en el modo predeterminado. Cierre todas las vistas previas y grabaciones antes de cambiar de modo.

| Resolución y fotogramas por segundo | Campo de visión | Comando para una cámara |
| --- | --- | --- |
| **3280×2464 @ 15 fps** (predeterminado) | Completo | `sudo armsom-camera-mode 3280x2464` |
| 1640×1232 @ 30 fps | Completo | `sudo armsom-camera-mode 1640x1232` |
| 1920×1080 @ 30 fps | Recorte central | `sudo armsom-camera-mode 1920x1080` |
| 640×480 @ 30 fps | Recorte central | `sudo armsom-camera-mode 640x480` |

Si usa dos IMX219 en AIM5 o AIM7, cambie las dos a la vez, por ejemplo con `sudo armsom-camera-mode --all 1640x1232`.

**Consultar el modo y el nodo de salida del ISP**

```bash
armsom-camera-mode --camera imx219 status
```

Consulte los ejemplos de captura, grabación y vista previa en el escritorio para [CM5](/armsom-cm5#cm5-io-csi-imx219) · [AIM5](/armsom-aim5#aim-io-csi-imx219) · [CM7S](/armsom-cm7s#cm7s-io-csi-imx219) · [AIM7](/armsom-aim7#aim-io-csi-imx219) · [SiGE7S](/armsom-sige7s#sige7s-csi-imx219). En el escritorio de Debian 12 también puede elegir el modo en la [aplicación de cámara](/advanced-manual/armsom-camera#prepare).

## 5. Comprar muestras {#purchase-samples}

Para muestras o pedidos por volumen, especifique **ArmSoM Módulo de cámara 2 (IMX219)** y el modelo de su placa para que el equipo de ventas pueda confirmar el cable plano. [Contacto ArmSoM ventas](mailto:sales@armsom.org)
