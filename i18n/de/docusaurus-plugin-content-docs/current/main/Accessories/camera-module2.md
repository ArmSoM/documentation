---
description: "Spezifikationen, unterstützte Platinen, CSI-Anschlusspositionen und Flachbandkabelinstallation für das 8-Megapixel-ArmSoM-Kameramodul 2 mit Sony IMX219."
keywords: [ArmSoM, IMX219, camera module, MIPI CSI-2]
image: /img/accessories/camera-module2-views.webp
sidebar_label: "Kameramodul 2"
slug: /armsom-camera-module2
sidebar_position: 15.5
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM Kameramodul 2 {#armsom-camera-module-2}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">Produkteinführung</a><a href="#specifications">Spezifikationen</a><a href="#compatibility">Kompatible Boards</a><a href="#installation">Verbindung und Nutzung</a><a href="#rk3576-imx219">Aufnahmemodi</a><a href="#purchase-samples">Kaufen Sie Muster</a></nav>

## 1. Produkteinführung {#product-introduction}

Das ArmSoM-Kameramodul 2 verwendet einen Sony IMX219-Sensor, um Standbilder mit bis zu 3280 × 2464 Pixeln aufzunehmen. Ein 15-poliger Flachbandstecker auf der Rückseite verbindet das Modul mit dem MIPI CSI-2-Anschluss des Boards für Live-Vorschau, Zeitrafferfotografie und Computer-Vision-Projekte. Suchen Sie nach `Cam Module 2` unterhalb der Linse.

<figure className="armsom-doc-figure" style={{maxWidth: 680}}>
  <img
    src={useBaseUrl('/img/accessories/camera-module2-views-680.webp')}
    srcSet={useBaseUrl('/img/accessories/camera-module2-views-680.webp') + ' 1x, ' + useBaseUrl('/img/accessories/camera-module2-views.webp') + ' 2x'}
    alt="ArmSoM Camera Module 2 showing the lens and board markings on the front and the ribbon connector on the back"
  />
  <figcaption>Objektivseite (links) und Bandanschlussseite (rechts).</figcaption>
</figure>

## 2. Spezifikationen {#specifications}

| Artikel | Spezifikation |
| --- | --- |
| Bildsensor | Sony IMX219, ca. 8 Megapixel |
| Aktive Auflösung | 3280 × 2464 Pixel |
| Optisches Format / Pixelgröße | 1/4 Zoll / 1.12 µm × 1.12 µm |
| Brennweite/Blende | 3.04 mm / F2.0 |
| Sichtfeld | 62.2° horizontal, 48.8° vertikal |
| Modulschnittstelle | 15-poliger Flachbandstecker, zweispurig MIPI CSI-2 |

Die verfügbaren Bildraten hängen von der Auflösung und dem Kartentreiber ab. Beispielsweise bietet der CM7S IMX219-Treiber 15 fps bei 3280 × 2464 und 30 fps bei 1920 × 1080. [Siehe CM7S Aufnahmemodi](./advanced-manual/armsom-camera#prepare)

## 3. Kompatible Boards {#compatibility}

Wählen Sie den Anschluss für Ihr Board und die Trägerplatine. Die I²C-Adresse des Moduls muss zum IMX219-Overlay im SDK passen.

| Board / Trägerplatine | IMX219-Anschluss | I²C |
| --- | --- | --- |
| [CM5 + CM5-IO](./armsom-cm5#cm5-io-mipi-csi) | J25 (CAM0, 15-Pin) | `0x10` / `0x1a` |
| [CM5 + CM4 Nano B IO](#cm5-cm4-nano-b-io) | CAM0 | `0x10` / `0x1a` |
| [CM7S + CM7S-IO](./armsom-cm7s#312-mipi-csi) | J25 · CAM0 (zwei Spuren) | `0x10` / `0x1a` |
| [AIM5 + AIM-IO](./armsom-aim5#aim-io-9-mipi-csi) | CAM0 (J13) oder CAM1 (J49) | `0x10` / `0x1a` |
| [AIM7 + AIM-IO](./armsom-aim7#aim-io-9-mipi-csi) | CAM0 (J13) oder CAM1 (J49) | `0x10` / `0x1a` |
| [Sige6](./armsom-sige6#313-mipi-csi) | MIPI-CSI0 auf der Vorderseite der Platine | — |
| [Sige7S](./armsom-sige7s#313-mipi-csi) | J10 (MIPI-CSI, 0.5 mm Teilung) | `0x10` / `0x1a` |

<details id="cm5-cm4-nano-b-io">
<summary>CM5 + CM4 Nano B IO · CAM0</summary>

Beide Overlays sind standardmäßig deaktiviert. Entfernen Sie das `#` nur vor der Zeile für die I²C-Adresse des Moduls, speichern Sie die Datei und starten Sie das Board neu.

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

## 4. Verbindung und Nutzung {#installation}

1. Schließen Sie bei ausgeschalteter Platine das Band zwischen dem Kameramodul und dem oben aufgeführten Kameraanschluss der Platine an. Richten Sie die Metallkontakte an den Kontakten in jeder Buchse aus und schließen Sie dann beide Riegel.
2. Schalten Sie das Board ein und folgen Sie der oben verlinkten MIPI-CSI-Anleitung. Aktivieren Sie bei Rockchip-Boards pro Anschluss ein passendes Overlay, speichern Sie die Änderung und starten Sie das Board neu.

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
  <figcaption>Die freiliegenden Silberstreifen am freien Ende sind die Bandkontakte.</figcaption>
</figure>

### RK3576 / RK3588 / RK3588S · Aufnahmemodi {#rk3576-imx219}

Auf CM5, AIM5, CM7S, AIM7 und SiGE7S können Sie mit `armsom-camera-mode` den Modus unter Debian 12 und Ubuntu 22.04 sowohl auf dem Desktop als auch auf dem Server wechseln. Im Standardmodus können Sie sofort aufnehmen. Beenden Sie vor dem Wechsel alle Kameravorschauen und Aufnahmen.

| Auflösung und Bildrate | Bildfeld | Befehl für eine Kamera |
| --- | --- | --- |
| **3280×2464 @ 15 fps** (Standard) | Vollständig | `sudo armsom-camera-mode 3280x2464` |
| 1640×1232 @ 30 fps | Vollständig | `sudo armsom-camera-mode 1640x1232` |
| 1920×1080 @ 30 fps | Mittiger Ausschnitt | `sudo armsom-camera-mode 1920x1080` |
| 640×480 @ 30 fps | Mittiger Ausschnitt | `sudo armsom-camera-mode 640x480` |

Zwei IMX219 am AIM5 oder AIM7 müssen Sie gemeinsam umschalten, z. B. mit `sudo armsom-camera-mode --all 1640x1232`.

**Aktuellen Modus und ISP-Ausgabegerät prüfen**

```bash
armsom-camera-mode --camera imx219 status
```

Beispiele für Fotos, Videoaufnahmen und Desktop-Vorschau finden Sie unter [CM5](/armsom-cm5#cm5-io-csi-imx219) · [AIM5](/armsom-aim5#aim-io-csi-imx219) · [CM7S](/armsom-cm7s#cm7s-io-csi-imx219) · [AIM7](/armsom-aim7#aim-io-csi-imx219) · [SiGE7S](/armsom-sige7s#sige7s-csi-imx219). Unter Debian 12 können Sie den Modus auch direkt in der [Kamera-App](/advanced-manual/armsom-camera#prepare) auswählen.

## 5. Kaufen Sie Muster {#purchase-samples}

Bei Muster- oder Großbestellungen bitte angeben **ArmSoM Kameramodul 2 (IMX219)** und Ihr Platinenmodell, damit das Vertriebsteam das Flachbandkabel bestätigen kann. [Kontaktieren Sie den ArmSoM-Vertrieb](mailto:sales@armsom.org)
