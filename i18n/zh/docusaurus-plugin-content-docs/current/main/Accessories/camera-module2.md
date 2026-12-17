---
description: "ArmSoM 摄像头 Module 2 采用 800 万像素 Sony IMX219。查看镜头规格、适配板型、CSI 接口位置与排线连接方法。"
keywords: [ArmSoM, IMX219, 摄像头模组, MIPI CSI-2]
image: /img/accessories/camera-module2-views.webp
sidebar_label: "摄像头module 2"
slug: /armsom-camera-module2
sidebar_position: 15.5
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM 摄像头 Module 2

<nav className="armsom-doc-shortcuts" aria-label="章节快捷导航"><a href="#product-introduction">产品介绍</a><a href="#specifications">规格参数</a><a href="#compatibility">适配板型</a><a href="#installation">连接与使用</a><a href="#rk3576-imx219">切换模式</a><a href="#purchase-samples">样品购买</a></nav>

## 1. 产品介绍 {#product-introduction}

ArmSoM 摄像头 Module 2 采用 Sony IMX219 图像传感器，可拍摄最高 3280 × 2464 像素的照片。模组通过背面的 15 针排线座连接开发板的 MIPI CSI-2 接口，可用于视频预览、定时拍照和视觉项目。正面镜头下方印有 `Cam Module 2`。

<figure className="armsom-doc-figure" style={{maxWidth: 680}}>
  <img
    src={useBaseUrl('/img/accessories/camera-module2-views-680.webp')}
    srcSet={useBaseUrl('/img/accessories/camera-module2-views-680.webp') + ' 1x, ' + useBaseUrl('/img/accessories/camera-module2-views.webp') + ' 2x'}
    alt="ArmSoM 摄像头 Module 2 正面的镜头与丝印，以及背面的排线连接器"
  />
  <figcaption>左为镜头面，右为排线接口面。</figcaption>
</figure>

## 2. 规格参数 {#specifications}

| 项目 | 参数 |
| --- | --- |
| 图像传感器 | Sony IMX219，约 800 万像素 |
| 有效分辨率 | 3280 × 2464 像素 |
| 光学格式 / 像元尺寸 | 1/4 英寸 / 1.12 µm × 1.12 µm |
| 镜头焦距 / 光圈 | 3.04 mm / F2.0 |
| 视场角 | 水平 62.2°，垂直 48.8° |
| 模组接口 | 15 针排线座，双通道 MIPI CSI-2 |

拍照或预览时，可选帧率取决于分辨率和板端驱动。例如，CM7S 的 IMX219 驱动在 3280 × 2464 下提供 15 fps，在 1920 × 1080 下提供 30 fps。[查看 CM7S 的采集模式](./advanced-manual/armsom-camera#prepare)

## 3. 适配板型 {#compatibility}

按开发板和底板选择接口。下表的 I²C 地址对应 SDK 提供的 IMX219 overlay，请按模组实际地址选择。

| 开发板 / 底板 | IMX219 接口 | I²C |
| --- | --- | --- |
| [CM5 + CM5-IO](./armsom-cm5#cm5-io-mipi-csi) | J25（CAM0，15 针） | `0x10` / `0x1a` |
| [CM5 + CM4 Nano B IO](#cm5-cm4-nano-b-io) | CAM0 | `0x10` / `0x1a` |
| [CM7S + CM7S-IO](./armsom-cm7s#312-mipi-csi) | J25 · CAM0（双通道） | `0x10` / `0x1a` |
| [AIM5 + AIM-IO](./armsom-aim5#aim-io-9-mipi-csi) | CAM0（J13）或 CAM1（J49） | `0x10` / `0x1a` |
| [AIM7 + AIM-IO](./armsom-aim7#aim-io-9-mipi-csi) | CAM0（J13）或 CAM1（J49） | `0x10` / `0x1a` |
| [Sige6](./armsom-sige6#313-mipi-csi) | 板子正面的 MIPI-CSI0 | — |
| [Sige7S](./armsom-sige7s#313-mipi-csi) | J10（MIPI-CSI，0.5 mm 间距） | `0x10` / `0x1a` |

<details id="cm5-cm4-nano-b-io">
<summary>CM5 + CM4 Nano B IO · CAM0</summary>

两项默认关闭。按模组的 I²C 地址只去掉对应行前的 `#`，保存后重启。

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

## 4. 连接与使用 {#installation}

1. 将开发板断电，把排线一端接到摄像头模组，另一端接到上表所列的开发板摄像头接口。两端的金属触点分别对准插座触点，插好后扣紧锁扣。
2. 上电后，按上表链接打开对应板型的 MIPI-CSI 说明。使用 Rockchip 开发板时，每个接口只启用一个匹配的 overlay，保存后重启。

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
    alt="排线从摄像头模组下缘接出，在下方折回，右上端露出金属触点。"
  />
  <figcaption>排线右上端露出的银色条纹为金属触点。</figcaption>
</figure>

### RK3576 / RK3588 / RK3588S · 切换模式 {#rk3576-imx219}

CM5、AIM5、CM7S、AIM7 和 SiGE7S 的新版 Debian 12、Ubuntu 22.04 镜像均提供 `armsom-camera-mode`，桌面版和 Server 版都能使用。开机后可直接按默认档采集，切档前请停止所有摄像头的预览和录像。

| 分辨率与帧率 | 视场 | 单路切换命令 |
| --- | --- | --- |
| **3280×2464 @ 15 fps**（默认） | 完整 | `sudo armsom-camera-mode 3280x2464` |
| 1640×1232 @ 30 fps | 完整 | `sudo armsom-camera-mode 1640x1232` |
| 1920×1080 @ 30 fps | 中心裁剪 | `sudo armsom-camera-mode 1920x1080` |
| 640×480 @ 30 fps | 中心裁剪 | `sudo armsom-camera-mode 640x480` |

AIM5 或 AIM7 同时使用两路 IMX219 时需同步切换，例如 `sudo armsom-camera-mode --all 1640x1232`。

**查看当前模式和 ISP 输出节点**

```bash
armsom-camera-mode --camera imx219 status
```

抓图、录像和桌面预览示例见 [CM5](/armsom-cm5#cm5-io-csi-imx219)、[AIM5](/armsom-aim5#aim-io-csi-imx219)、[CM7S](/armsom-cm7s#cm7s-io-csi-imx219)、[AIM7](/armsom-aim7#aim-io-csi-imx219)、[SiGE7S](/armsom-sige7s#sige7s-csi-imx219)。Debian 12 桌面也可直接在[相机应用](/advanced-manual/armsom-camera#prepare)中选择模式。

## 5. 样品购买 {#purchase-samples}

咨询样品或批量采购时，请注明 **ArmSoM 摄像头 Module 2（IMX219）** 和使用的开发板型号，以便确认排线。[联系 ArmSoM 销售](mailto:sales@armsom.org)
