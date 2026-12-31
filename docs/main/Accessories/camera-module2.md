---
description: "Specifications, supported boards, CSI connector locations and ribbon cable installation for the 8-megapixel ArmSoM Camera Module 2 with Sony IMX219."
keywords: [ArmSoM, IMX219, camera module, MIPI CSI-2]
image: /img/accessories/camera-module2-views.webp
sidebar_label: "Camera module 2"
slug: /armsom-camera-module2
sidebar_position: 15.5
---

import useBaseUrl from '@docusaurus/useBaseUrl';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

# ArmSoM Camera Module 2

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">Product Introduction</a><a href="#specifications">Specifications</a><a href="#compatibility">Compatible Boards</a><a href="#installation">Connection and Use</a><a href="#purchase-samples">Purchase Samples</a></nav>

## 1. Product Introduction {#product-introduction}

ArmSoM Camera Module 2 uses a Sony IMX219 sensor to capture still images at up to 3280 × 2464 pixels. A 15-pin ribbon connector on the back connects the module to the board’s MIPI CSI-2 port for live preview, time-lapse photography and computer vision projects. Look for `Cam Module 2` below the lens.

<figure className="armsom-doc-figure" style={{maxWidth: 680}}>
  <img
    src={useBaseUrl('/img/accessories/camera-module2-views-680.webp')}
    srcSet={useBaseUrl('/img/accessories/camera-module2-views-680.webp') + ' 1x, ' + useBaseUrl('/img/accessories/camera-module2-views.webp') + ' 2x'}
    alt="ArmSoM Camera Module 2 showing the lens and board markings on the front and the ribbon connector on the back"
  />
  <figcaption>Lens side (left) and ribbon connector side (right).</figcaption>
</figure>

## 2. Specifications {#specifications}

| Item | Specification |
| --- | --- |
| Image sensor | Sony IMX219, approximately 8 megapixels |
| Active resolution | 3280 × 2464 pixels |
| Optical format / pixel size | 1/4 inch / 1.12 µm × 1.12 µm |
| Focal length / aperture | 3.04 mm / F2.0 |
| Field of view | 62.2° horizontal, 48.8° vertical |
| Module interface | 15-pin ribbon connector, two-lane MIPI CSI-2 |

Available frame rates depend on the resolution and board driver. For example, the CM7S IMX219 driver offers 15 fps at 3280 × 2464 and 30 fps at 1920 × 1080. [See CM7S capture modes](./advanced-manual/armsom-camera#prepare)

## 3. Compatible Boards {#compatibility}

The module works with ArmSoM boards equipped with an IMX219 camera port. The table lists the connectors identified in the board manuals. For a compute module, select the socket and ribbon cable for its carrier board.

| Board / carrier | IMX219 connector |
| --- | --- |
| [CM5 + CM5-IO](./armsom-cm5#cm5-io-mipi-csi) | MIPI-CSI0 (J25, 15 pins) |
| CM5 + CM4 Nano B IO | CAM0 |
| [CM7S + CM7S-IO](./armsom-cm7s#312-mipi-csi) | CAM0 (J25, 2 lanes) |
| [AIM5 + AIM-IO](./armsom-aim5#aim-io-9-mipi-csi) | CAM0 (J13) or CAM1 (J49) |
| [AIM7 + AIM-IO](./armsom-aim7#aim-io-9-mipi-csi) | CAM0 (J13) or CAM1 (J49) |
| [Sige6](./armsom-sige6#313-mipi-csi) | MIPI-CSI0 (J12, front) |
| [Sige7S](./armsom-sige7s#313-mipi-csi) | MIPI-CSI (J10, 0.5 mm pitch) |

## 4. Connection and Use {#installation}

1. With the board powered off, connect the ribbon between the camera module and the board’s camera port listed above. Align the metal contacts with the contacts in each socket, then close both latches.
2. Power on the board and open the camera settings. Select **IMX219** for the port you connected and enable it.

On a CM5 with the CM4 Nano B IO carrier, run `sudo armsom-overlay` and select the CAM0 entry matching the I²C address of the IMX219. For manual setup, enable only one entry in `/boot/uEnv/uEnvarmsom-cm5-cm4-nano-b-io.txt`. This example selects `0x1a`.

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
  <figcaption>The exposed silver strips on the free end are the ribbon contacts.</figcaption>
</figure>

## 5. Purchase Samples {#purchase-samples}

<PurchaseLinks product="camera-module2" />

For OEM/ODM inquiries, contact [sales@armsom.org](mailto:sales@armsom.org).

For samples or volume orders, specify **ArmSoM Camera Module 2 (IMX219)** and your board model so the sales team can confirm the ribbon cable.
