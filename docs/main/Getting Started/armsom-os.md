---
description: "Choose an ArmSoM OS image for your board, configure peripherals and cameras, and track releases for Debian 12 and Ubuntu 22.04 LTS."
keywords: [ArmSoM OS, official images, release notes, Debian 12, Ubuntu 22.04 LTS, armsom-overlay, armsom-camera]
image: /img/armsom-social-card.png
sidebar_label: "Official Images and Release Notes"
sidebar_position: 1
slug: /getting-start/armsom-os
toc_max_heading_level: 3
---

import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';

# Official ArmSoM Images and Release Notes

ArmSoM provides prebuilt system images for each board. Flash the image for your model to boot the system, configure peripherals and start developing applications. ArmSoM plans to release the first generation of ArmSoM OS images in **December 2026**. This page will track subsequent releases.

<nav className="armsom-doc-shortcuts" aria-label="Image guide shortcuts"><a href="#choose">Choose an image</a><a href="#tools">Peripherals and cameras</a><a href="#schedule">Release schedule</a><a href="#changelog">Release notes</a></nav>

## About ArmSoM OS {#armsom-os}

**ArmSoM OS** is a Linux operating system for ArmSoM single-board computers and system-on-modules. It includes board drivers, multimedia components and utilities. The ArmSoM team uses the [ArmSoM Linux SDK](../build_and_deploy/armsom-sdk.md) as its primary tool for building and releasing official images.

The main distributions supported by ArmSoM OS are **Debian 12** and **Ubuntu 22.04 LTS**. Both support the graphical `armsom-overlay` menu in the terminal for configuring peripherals. Support for **Debian 13** and **Ubuntu 24.04 LTS** is planned.

<figure className="armsom-doc-figure">
  <img src={useBaseUrl('/img/getting-started/armsom-os-desktop.webp')} alt="GNOME desktop on a SiGE5 running ArmSoM OS Debian 12" width="1920" height="1080" style={{height: 'auto'}} />
  <figcaption>ArmSoM OS Debian 12 · GNOME desktop · SiGE5</figcaption>
</figure>

### Choose and download an image {#choose}

Find your board in the [product documentation](../products.md) and open its official images section. For a system-on-module, check the carrier board model too. Choose the distribution that provides the packages your project needs. Look for its codename in the image filename.

| System | Codename | armsom-overlay |
| --- | :---: | :---: |
| **ArmSoM OS Debian 12** | `bookworm` | Graphical menu |
| **ArmSoM OS Ubuntu 22.04 LTS** | `jammy` | Graphical menu |

- **Desktop (GNOME / XFCE)** works well for graphical applications on a connected display. Choose the ArmSoM OS Debian 12 desktop edition to switch camera modes in Cheese or guvcview.
- **Server / CLI** works well for remote administration over SSH, background services and camera capture.

Check your board’s [download folder](./1.cloud-disk.md#doc-section-1) for available systems and desktop environments. Verify the [image filename](./1.cloud-disk.md#doc-section-4), then [flash the image](./2.flash-img.md) and [sign in](./4.board-startup.md).

### Peripheral configuration and camera tools {#tools}

Run `sudo armsom-overlay` in a desktop terminal, over SSH or through a serial console to open the interactive menu. It also works on the Server edition. Available interfaces and peripherals depend on the board.

<div className="cards">
  <Link className="card card-link" to="/advanced-manual/overlay#menu-config">
    <img src={useBaseUrl('/img/getting-started/armsom-overlay-menu.webp')} alt="CM5 peripheral options in the armsom-overlay menu" width="1575" height="836" loading="lazy" style={{width: '100%', height: 'auto', aspectRatio: '16 / 9', objectFit: 'contain', borderRadius: '6px'}} />
    <strong style={{margin: '0.75rem 0 0.35rem'}}>armsom-overlay · Peripherals</strong>
    <p>Choose a camera, display or 40-pin header function from the terminal menu. Save your changes and reboot.</p>
    <span className="preview-text-link">Configure peripherals →</span>
  </Link>
  <Link className="card card-link" to="/advanced-manual/armsom-camera">
    <img src={useBaseUrl('/img/advanced_manual/armsom-camera/cheese-fullscreen.webp')} alt="Cheese camera preview on a CM7S running the Debian 12 desktop" width="1152" height="632" loading="lazy" style={{width: '100%', height: 'auto', aspectRatio: '16 / 9', objectFit: 'contain', borderRadius: '6px'}} />
    <strong style={{margin: '0.75rem 0 0.35rem'}}>armsom-camera · Camera tools</strong>
    <p>Select a camera, switch modes, take photos and record video from the command line. The screenshot shows Cheese on the Debian 12 desktop.</p>
    <span className="preview-text-link">Use the camera tools →</span>
  </Link>
</div>

For a MIPI camera, select the matching interface and module in the menu, save and reboot. On RK3576, RK3588 and RK3588S boards with the camera tools installed, run [`armsom-camera list`](../Advanced%20Manual/2.armsom-camera.md#server-list) to see detected cameras, resolutions and frame rates.

## Release schedule {#schedule}

Starting in **December 2026**, ArmSoM plans to group official images by generation. Release notes will appear here, newest first, with supported boards, new features, fixes, known issues and upgrade instructions.

- **Major releases** are planned once a year. The first generation starts at **V1.0** and the next at **V2.0**.
- **Minor releases** such as **V1.1** and **V1.2** may add hardware support, improve tools or fix issues as needed throughout the year.

Image versions are independent of distribution versions. For example, the first releases of ArmSoM OS Debian 12 and ArmSoM OS Ubuntu 22.04 LTS both carry the image version **V1.0**.

## Release notes {#changelog}

### V1.0 · First generation of official images {#v1-0}

**Planned for December 2026**

| Area | Planned for the first release |
| --- | --- |
| Base systems | ArmSoM OS Debian 12 and ArmSoM OS Ubuntu 22.04 LTS |
| Peripherals | Configure peripherals with [armsom-overlay](./14.overlay.md#menu-config) from a desktop terminal, SSH session or serial console without editing boot files by hand. |
| Camera | Use [armsom-camera](../Advanced%20Manual/2.armsom-camera.md#server-cli) to capture photos and video without a display. |
| Development | Customize the kernel, device tree and root filesystem with the [ArmSoM Linux SDK](../build_and_deploy/armsom-sdk.md). |

Supported boards, kernel versions and upgrade instructions will be listed here at release. To install a system now, download an existing image for your model from [ArmSoM on Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56?usp=drive_link).
