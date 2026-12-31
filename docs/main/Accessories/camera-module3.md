---
description: "ArmSoM Camera Module 3 uses the SmartSens SC132GS global shutter sensor. Check lens specifications and compatible boards, and learn how to connect the 22-pin to 31-pin ribbon cable."
keywords: [ArmSoM, SC132GS, DC132, global shutter, camera module, MIPI CSI-2]
image: /img/accessories/camera-module3-views.webp
sidebar_label: "Camera module 3"
slug: /armsom-camera-module3
sidebar_position: 15.75
---

import useBaseUrl from '@docusaurus/useBaseUrl';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

# ArmSoM Camera Module 3

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">Product Introduction</a><a href="#specifications">Specifications</a><a href="#compatibility">Compatible Boards</a><a href="#installation">Ribbon Cable Connection</a><a href="#resources">Downloads</a><a href="#purchase-samples">Purchase Samples</a></nav>

## 1. Product Introduction {#product-introduction}

ArmSoM Camera Module 3 uses a SmartSens SC132GS global shutter image sensor with a resolution of 1080 × 1280 pixels. The global shutter exposes all pixels at the same time, reducing skew and distortion when capturing fast-moving objects. You can use the module to read barcodes on a conveyor belt, check the position of parts or track moving objects.

<figure className="armsom-doc-figure" style={{maxWidth: 680}}>
  <img
    src={useBaseUrl('/img/accessories/camera-module3-views-680.webp')}
    srcSet={useBaseUrl('/img/accessories/camera-module3-views-680.webp') + ' 1x, ' + useBaseUrl('/img/accessories/camera-module3-views.webp') + ' 2x'}
    width="680" height="340" style={{height: 'auto'}}
    alt="ArmSoM Camera Module 3 with the lens and Cam Module 3 marking on the front and the 22-pin ribbon connector on the back"
  />
  <figcaption>Lens side (left) and ribbon connector side (right).</figcaption>
</figure>

## 2. Specifications {#specifications}

| Item | Specification |
| --- | --- |
| Image sensor | SmartSens SC132GS, approximately 1.3 megapixels, global shutter |
| Resolution | 1080 × 1280 pixels (width × height) |
| Optical format / pixel size | 1/4 inch / 2.7 µm × 2.7 µm |
| Focal length / aperture | 4.81 mm / F1.8 |
| Field of view | 79° horizontal, 61° vertical, 100° diagonal |
| Module interface | Four-lane MIPI CSI-2, 22-pin ribbon connector with bottom contacts and a flip lock, 0.5 mm pitch |
| Board dimensions | 25 mm × 25 mm |
| Mounting holes | 4 holes, 2 mm in diameter, spaced 21 mm center to center both horizontally and vertically |

The SC132GS supports up to 120 fps in 10-bit linear mode. On the boards listed below, the color version of the DC132 defaults to **60 fps**.

## 3. Compatible Boards {#compatibility}

Use the matching **22-pin to 31-pin FPC ribbon cable**. Find the camera connector for your board or carrier board in the table. Select the board name to see an example of how to capture images with the SC132GS.

| Board / carrier | SC132GS connector |
| --- | --- |
| [Sige5](./armsom-sige5#sige-manual-sc132gs) | CAM0 (J12) or CAM1 (J25) |
| [Sige7](./armsom-sige7#sige-manual-sc132gs) | CAM0 (J12) or CAM1 (J25) |
| [CM5 + CM5-IO](./armsom-cm5#cm5-io-sc132gs) | MIPI-CSI1 (J12) |
| [AIM5 + AIM-IO](./armsom-aim5#aim-io-sc132gs) | CAM2 (J12) or CAM3 (J24) |
| [AIM7 + AIM-IO](./armsom-aim7#aim-io-sc132gs) | CAM2 (J12) or CAM3 (J24) |
| [LM7 + W3](./armsom-w3#w3-sc132gs) | CAM0 (J12) |

Before using J12 on the W3, follow the LM7 + W3 link in the table to check the wiring requirements in the W3 manual.

## 4. Ribbon Cable Connection {#installation}

1. **Disconnect power from the board** and open the latch on the ribbon connector on the back of the module. Insert the **22-pin end (0.5 mm pitch)** with the metal contacts facing the camera circuit board. Push the cable all the way in, then close the latch.
2. Insert the **31-pin end (0.3 mm pitch)** into the board connector listed above. Align the metal contacts on the cable with those inside the connector. Make sure the cable is straight and flat, then close the latch.

<figure className="armsom-doc-figure" style={{maxWidth: 380}}>
  <img
    src={useBaseUrl('/img/accessories/camera-module3-ribbon.webp')}
    srcSet={useBaseUrl('/img/accessories/camera-module3-ribbon.webp') + ' 500w, ' + useBaseUrl('/img/accessories/camera-module3-ribbon-full.webp') + ' 1086w'}
    sizes="(max-width: 412px) calc(100vw - 2rem), 380px"
    width="1086" height="1448" style={{width: '100%', height: 'auto', maxHeight: 'none'}}
    loading="lazy"
    alt="Front and back of the camera with the ribbon cable attached. The left image shows the 31 exposed contacts at the bottom. The right image shows the 22-pin connector on the back of the module."
  />
  <figcaption>The metal contacts at the bottom of the left image connect to the board. The right image shows which way to insert the cable into the module.</figcaption>
</figure>

## 5. Downloads {#resources}

Search for `SC132GS` or `DC132` in [ArmSoM Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56?usp=drive_link) to find the sensor datasheet, the module’s dimensioned drawing and the ribbon cable schematic.

## 6. Purchase Samples {#purchase-samples}

<PurchaseLinks product="camera-module3" />

For OEM/ODM inquiries, contact [sales@armsom.org](mailto:sales@armsom.org).

For samples or volume orders, specify **ArmSoM Camera Module 3 (SC132GS)** and your board or carrier board model so the sales team can confirm which ribbon cable you need.
