---
description: "ArmSoM-Kameramodul 3 mit Global-Shutter-Sensor SC132GS von SmartSens. Objektivdaten, kompatible Boards und Anschluss des 22- auf 31-poligen Flachbandkabels."
keywords: [ArmSoM, SC132GS, DC132, Global Shutter, Kameramodul, MIPI CSI-2]
image: /img/accessories/camera-module3-views.webp
sidebar_label: "Kameramodul 3"
slug: /armsom-camera-module3
sidebar_position: 15.75
---

import useBaseUrl from '@docusaurus/useBaseUrl';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

# ArmSoM Kameramodul 3 {#armsom-camera-module-3}

<nav className="armsom-doc-shortcuts" aria-label="Schnellzugriff auf die Abschnitte"><a href="#product-introduction">Produkteinführung</a><a href="#specifications">Spezifikationen</a><a href="#compatibility">Kompatible Boards</a><a href="#installation">Anschluss des Flachbandkabels</a><a href="#resources">Downloads</a><a href="#purchase-samples">Muster bestellen</a></nav>

## 1. Produkteinführung {#product-introduction}

Das ArmSoM-Kameramodul 3 verwendet den Bildsensor SC132GS von SmartSens mit einer Auflösung von 1080 × 1280 Pixeln. Der Global Shutter belichtet alle Pixel gleichzeitig. Dadurch erscheinen schnell bewegte Objekte weniger schräg oder verzerrt. Das Modul eignet sich zum Lesen von Barcodes auf Förderbändern, zur Positionsbestimmung von Bauteilen und zur Verfolgung bewegter Objekte.

<figure className="armsom-doc-figure" style={{maxWidth: 680}}>
  <img
    src={useBaseUrl('/img/accessories/camera-module3-views-680.webp')}
    srcSet={useBaseUrl('/img/accessories/camera-module3-views-680.webp') + ' 1x, ' + useBaseUrl('/img/accessories/camera-module3-views.webp') + ' 2x'}
    width="680" height="340" style={{height: 'auto'}}
    alt="ArmSoM-Kameramodul 3 mit Objektiv und Aufdruck „Cam Module 3“ auf der Vorderseite und 22-poligem Flachbandkabelanschluss auf der Rückseite"
  />
  <figcaption>Links ist die Seite mit dem Objektiv zu sehen, rechts die Seite mit dem Flachbandkabelanschluss.</figcaption>
</figure>

## 2. Spezifikationen {#specifications}

| Merkmal | Spezifikation |
| --- | --- |
| Bildsensor | SmartSens SC132GS, ca. 1,3 Megapixel, Global Shutter |
| Auflösung | 1080 × 1280 Pixel (Breite × Höhe) |
| Optisches Format / Pixelgröße | 1/4 Zoll / 2,7 µm × 2,7 µm |
| Brennweite / Blende | 4,81 mm / F1.8 |
| Sichtfeld | 79° horizontal, 61° vertikal, 100° diagonal |
| Modulschnittstelle | MIPI CSI-2 mit 4 Lanes, 22-polige FPC-Buchse mit Klappverschluss und unten liegenden Kontakten, Rastermaß 0,5 mm |
| Platinenmaße | 25 mm × 25 mm |
| Befestigungsbohrungen | 4 Bohrungen mit 2 mm Durchmesser, Mittenabstand horizontal und vertikal jeweils 21 mm |

Im linearen 10-Bit-Modus erreicht der SC132GS bis zu 120 fps. Auf den unten aufgeführten Boards ist für die Farbversion des DC132 standardmäßig eine Bildrate von **60 fps** eingestellt.

## 3. Kompatible Boards {#compatibility}

Verwenden Sie das passende **FPC-Flachbandkabel mit 22 Polen an einem Ende und 31 Polen am anderen**. Wählen Sie anhand der Tabelle den Kameraanschluss auf Ihrem Board oder Ihrer Trägerplatine. Ein Klick auf den Boardnamen öffnet das zugehörige Aufnahmebeispiel für den SC132GS.

| Board / Trägerplatine | SC132GS-Anschluss |
| --- | --- |
| [Sige5](./armsom-sige5#sige-manual-sc132gs) | CAM0 (J12) oder CAM1 (J25) |
| [Sige7](./armsom-sige7#sige-manual-sc132gs) | CAM0 (J12) oder CAM1 (J25) |
| [CM5 + CM5-IO](./armsom-cm5#cm5-io-sc132gs) | MIPI-CSI1 (J12) |
| [AIM5 + AIM-IO](./armsom-aim5#aim-io-sc132gs) | CAM2 (J12) oder CAM3 (J24) |
| [AIM7 + AIM-IO](./armsom-aim7#aim-io-sc132gs) | CAM2 (J12) oder CAM3 (J24) |
| [LM7 + W3](./armsom-w3#w3-sc132gs) | CAM0 (J12) |

Prüfen Sie vor der Verwendung von J12 die Anschlussanforderungen im W3-Handbuch. Den Link finden Sie in der Tabelle unter „LM7 + W3“.

## 4. Anschluss des Flachbandkabels {#installation}

1. **Trennen Sie das Board von der Stromversorgung** und öffnen Sie den Klappverschluss der Buchse auf der Rückseite des Moduls. Schieben Sie das **22-polige Kabelende (Rastermaß 0,5 mm)** bis zum Anschlag in die Buchse. Die Metallkontakte müssen zur Kameraplatine zeigen. Schließen Sie den Klappverschluss.
2. Stecken Sie das **31-polige Kabelende (Rastermaß 0,3 mm)** in den passenden Anschluss Ihres Boards gemäß der Tabelle. Richten Sie die Metallkontakte des Kabels an denen der Buchse aus. Prüfen Sie, ob das Kabel gerade sitzt, und schließen Sie den Klappverschluss.

<figure className="armsom-doc-figure" style={{maxWidth: 380}}>
  <img
    src={useBaseUrl('/img/accessories/camera-module3-ribbon.webp')}
    srcSet={useBaseUrl('/img/accessories/camera-module3-ribbon.webp') + ' 500w, ' + useBaseUrl('/img/accessories/camera-module3-ribbon-full.webp') + ' 1086w'}
    sizes="(max-width: 412px) calc(100vw - 2rem), 380px"
    width="1086" height="1448" style={{width: '100%', height: 'auto', maxHeight: 'none'}}
    loading="lazy"
    alt="Vorder- und Rückseite der Kamera mit angeschlossenem Flachbandkabel. Links unten sind die 31 Metallkontakte zu sehen, rechts die 22-polige Buchse auf der Modulrückseite."
  />
  <figcaption>Die Metallkontakte unten im linken Bild gehören in den Anschluss des Boards. Das rechte Bild zeigt, wie das Kabel am Modul ausgerichtet sein muss.</figcaption>
</figure>

## 5. Downloads {#resources}

Suchen Sie im [Google-Drive-Ordner von ArmSoM](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56?usp=drive_link) nach `SC132GS` oder `DC132`. Dort finden Sie das Datenblatt des Sensors, die Maßzeichnung des Moduls und den Schaltplan des Flachbandkabels.

## 6. Muster bestellen {#purchase-samples}

<PurchaseLinks product="camera-module3" />

Bei OEM-/ODM-Anfragen wenden Sie sich an [sales@armsom.org](mailto:sales@armsom.org).

Geben Sie bei Anfragen zu Mustern oder größeren Stückzahlen die Bezeichnung **ArmSoM Kameramodul 3 (SC132GS)** und das Modell Ihres Boards oder Ihrer Trägerplatine an. So kann das Vertriebsteam prüfen, welches Flachbandkabel Sie benötigen.
