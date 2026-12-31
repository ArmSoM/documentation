---
description: "Spezifikationen, unterstützte Platinen, CSI-Anschlusspositionen und Flachbandkabelinstallation für das 8-Megapixel-ArmSoM-Kameramodul 2 mit Sony IMX219."
keywords: [ArmSoM, IMX219, camera module, MIPI CSI-2]
image: /img/accessories/camera-module2-views.webp
sidebar_label: "Kameramodul 2"
slug: /armsom-camera-module2
sidebar_position: 15.5
---

import useBaseUrl from '@docusaurus/useBaseUrl';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

# ArmSoM Kameramodul 2 {#armsom-camera-module-2}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">Produkteinführung</a><a href="#specifications">Spezifikationen</a><a href="#compatibility">Kompatible Boards</a><a href="#installation">Verbindung und Nutzung</a><a href="#purchase-samples">Kaufen Sie Muster</a></nav>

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

Das Modul funktioniert mit ArmSoM-Boards, die mit einem IMX219-Kameraanschluss ausgestattet sind. Die Tabelle listet die in den Platinenhandbüchern identifizierten Anschlüsse auf. Wählen Sie für ein Rechenmodul den Sockel und das Flachbandkabel für die Trägerplatine aus.

| Board / Trägerplatine | IMX219-Anschluss |
| --- | --- |
| [CM5 + CM5-IO](./armsom-cm5#cm5-io-mipi-csi) | MIPI-CSI0 (J25, 15 Pins) |
| CM5 + CM4 Nano B IO | CAM0 |
| [CM7S + CM7S-IO](./armsom-cm7s#312-mipi-csi) | CAM0 (J25, 2 Lanes) |
| [AIM5 + AIM-IO](./armsom-aim5#aim-io-9-mipi-csi) | CAM0 (J13) oder CAM1 (J49) |
| [AIM7 + AIM-IO](./armsom-aim7#aim-io-9-mipi-csi) | CAM0 (J13) oder CAM1 (J49) |
| [Sige6](./armsom-sige6#313-mipi-csi) | MIPI-CSI0 (J12, Vorderseite) |
| [Sige7S](./armsom-sige7s#313-mipi-csi) | MIPI-CSI (J10, 0,5 mm Raster) |

## 4. Verbindung und Nutzung {#installation}

1. Schließen Sie bei ausgeschalteter Platine das Band zwischen dem Kameramodul und dem oben aufgeführten Kameraanschluss der Platine an. Richten Sie die Metallkontakte an den Kontakten in jeder Buchse aus und schließen Sie dann beide Riegel.
2. Schalten Sie das Board ein und öffnen Sie die Kameraeinstellungen. Auswählen **IMX219** für den Port, den Sie angeschlossen haben, und aktivieren Sie ihn.

Beim CM5 mit CM4 Nano B IO wählen Sie in `sudo armsom-overlay` den CAM0-Eintrag für die I²C-Adresse des IMX219. Aktivieren Sie bei manueller Konfiguration in `/boot/uEnv/uEnvarmsom-cm5-cm4-nano-b-io.txt` nur einen Eintrag. Im Beispiel ist `0x1a` aktiv.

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
  <figcaption>Die freiliegenden Silberstreifen am freien Ende sind die Bandkontakte.</figcaption>
</figure>

## 5. Kaufen Sie Muster {#purchase-samples}

<PurchaseLinks product="camera-module2" />

Bei OEM-/ODM-Anfragen wenden Sie sich an [sales@armsom.org](mailto:sales@armsom.org).

Bei Muster- oder Großbestellungen bitte angeben **ArmSoM Kameramodul 2 (IMX219)** und Ihr Platinenmodell, damit das Vertriebsteam das Flachbandkabel bestätigen kann.
