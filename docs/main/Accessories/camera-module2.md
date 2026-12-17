---
description: "Specifications, supported boards, CSI connector locations and ribbon cable installation for the 8-megapixel ArmSoM Camera Module 2 with Sony IMX219."
keywords: [ArmSoM, IMX219, camera module, MIPI CSI-2]
image: /img/accessories/camera-module2-views.webp
sidebar_label: "Camera module 2"
slug: /armsom-camera-module2
sidebar_position: 15.5
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM Camera Module 2

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">Product Introduction</a><a href="#specifications">Specifications</a><a href="#compatibility">Compatible Boards</a><a href="#installation">Connection and Use</a><a href="#rk3576-imx219">Capture modes</a><a href="#purchase-samples">Purchase Samples</a></nav>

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

Choose the connector for your board and carrier. Match the actual module address to an IMX219 overlay supported by the SDK.

| Board / carrier | IMX219 connector | I²C |
| --- | --- | --- |
| [CM5 + CM5-IO](./armsom-cm5#cm5-io-mipi-csi) | J25 (CAM0, 15-pin) | `0x10` / `0x1a` |
| [CM5 + CM4 Nano B IO](#cm5-cm4-nano-b-io) | CAM0 | `0x10` / `0x1a` |
| [CM7S + CM7S-IO](./armsom-cm7s#312-mipi-csi) | J25 · CAM0 (two lanes) | `0x10` / `0x1a` |
| [AIM5 + AIM-IO](./armsom-aim5#aim-io-9-mipi-csi) | CAM0 (J13) or CAM1 (J49) | `0x10` / `0x1a` |
| [AIM7 + AIM-IO](./armsom-aim7#aim-io-9-mipi-csi) | CAM0 (J13) or CAM1 (J49) | `0x10` / `0x1a` |
| [Sige6](./armsom-sige6#313-mipi-csi) | MIPI-CSI0 on the front of the board | — |
| [Sige7S](./armsom-sige7s#313-mipi-csi) | J10 (MIPI-CSI, 0.5 mm pitch) | `0x10` / `0x1a` |

<details id="cm5-cm4-nano-b-io">
<summary>CM5 + CM4 Nano B IO · CAM0</summary>

Both overlays are disabled by default. Remove the leading `#` only from the line matching the module’s I²C address, save the file and reboot.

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

## 4. Connection and Use {#installation}

1. With the board powered off, connect the ribbon between the camera module and the board’s camera port listed above. Align the metal contacts with the contacts in each socket, then close both latches.
2. Power on and follow the MIPI-CSI guide linked above for your board. On Rockchip boards, enable one matching overlay per port, save and reboot.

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

### RK3576 / RK3588 / RK3588S · Capture modes {#rk3576-imx219}

On CM5, AIM5, CM7S, AIM7 and SiGE7S, Debian 12 and Ubuntu 22.04 images with `armsom-camera-mode` support mode changes on both desktop and Server. You can capture immediately at the default setting. Close all camera previews and recordings before switching.

| Resolution and frame rate | Field of view | Single-camera command |
| --- | --- | --- |
| **3280×2464 @ 15 fps** (default) | Full | `sudo armsom-camera-mode 3280x2464` |
| 1640×1232 @ 30 fps | Full | `sudo armsom-camera-mode 1640x1232` |
| 1920×1080 @ 30 fps | Center crop | `sudo armsom-camera-mode 1920x1080` |
| 640×480 @ 30 fps | Center crop | `sudo armsom-camera-mode 640x480` |

When using two IMX219 cameras on AIM5 or AIM7, switch them together with a command such as `sudo armsom-camera-mode --all 1640x1232`.

**Check the current mode and ISP output node**

```bash
armsom-camera-mode --camera imx219 status
```

See the capture, recording and desktop preview examples for [CM5](/armsom-cm5#cm5-io-csi-imx219) · [AIM5](/armsom-aim5#aim-io-csi-imx219) · [CM7S](/armsom-cm7s#cm7s-io-csi-imx219) · [AIM7](/armsom-aim7#aim-io-csi-imx219) · [SiGE7S](/armsom-sige7s#sige7s-csi-imx219). On Debian 12 desktops you can also select a mode in the [camera application](/advanced-manual/armsom-camera#prepare).

## 5. Purchase Samples {#purchase-samples}

For samples or volume orders, specify **ArmSoM Camera Module 2 (IMX219)** and your board model so the sales team can confirm the ribbon cable. [Contact ArmSoM sales](mailto:sales@armsom.org)
