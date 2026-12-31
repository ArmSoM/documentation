---
description: "Spécifications, cartes prises en charge, emplacements des connecteurs CSI et installation du câble ruban pour le module de caméra 8 mégapixels ArmSoM 2 avec Sony IMX219."
keywords: [ArmSoM, IMX219, camera module, MIPI CSI-2]
image: /img/accessories/camera-module2-views.webp
sidebar_label: "Module caméra 2"
slug: /armsom-camera-module2
sidebar_position: 15.5
---

import useBaseUrl from '@docusaurus/useBaseUrl';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

# ArmSoM Module caméra 2 {#armsom-camera-module-2}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">Présentation du produit</a><a href="#specifications">Spécifications</a><a href="#compatibility">Cartes compatibles</a><a href="#installation">Connexion et utilisation</a><a href="#purchase-samples">Acheter des échantillons</a></nav>

## 1. Présentation du produit {#product-introduction}

Le module de caméra ArmSoM 2 utilise un capteur Sony IMX219 pour capturer des images fixes jusqu'à 3280 × 2464 pixels. Un connecteur ruban à broches 15 à l'arrière connecte le module au port MIPI CSI-2 de la carte pour la prévisualisation en direct, la photographie accélérée et les projets de vision par ordinateur. Rechercher `Cam Module 2` sous la lentille.

<figure className="armsom-doc-figure" style={{maxWidth: 680}}>
  <img
    src={useBaseUrl('/img/accessories/camera-module2-views-680.webp')}
    srcSet={useBaseUrl('/img/accessories/camera-module2-views-680.webp') + ' 1x, ' + useBaseUrl('/img/accessories/camera-module2-views.webp') + ' 2x'}
    alt="ArmSoM Camera Module 2 showing the lens and board markings on the front and the ribbon connector on the back"
  />
  <figcaption>Côté lentille (à gauche) et côté connecteur de ruban (à droite).</figcaption>
</figure>

## 2. Spécifications {#specifications}

| Article | Spécification |
| --- | --- |
| Capteur d'images | Sony IMX219, environ 8 mégapixels |
| Résolution active | 3280 × 2464 pixels |
| Format optique/taille des pixels | 1/4 pouces / 1.12 µm × 1.12 µm |
| Focale / ouverture | 3.04 mm / F2.0 |
| Champ de vision | 62.2° horizontal, 48.8° vertical |
| Interface des modules | 15 connecteur ruban à broches, deux voies MIPI CSI-2 |

Les fréquences d'images disponibles dépendent de la résolution et du pilote de la carte. Par exemple, le pilote CM7S IMX219 offre 15 fps à 3280 × 2464 et 30 fps à 1920 × 1080. [Voir les modes de capture CM7S](./advanced-manual/armsom-camera#prepare)

## 3. Cartes compatibles {#compatibility}

Le module fonctionne avec les cartes ArmSoM équipées d'un port caméra IMX219. Le tableau répertorie les connecteurs identifiés dans les manuels de la carte. Pour un module de calcul, sélectionnez le socket et le câble plat pour sa carte de support.

| Carte / carte porteuse | Connecteur IMX219 |
| --- | --- |
| [CM5 + CM5-IO](./armsom-cm5#cm5-io-mipi-csi) | MIPI-CSI0 (J25, 15 broches) |
| CM5 + CM4 Nano B IO | CAM0 |
| [CM7S + CM7S-IO](./armsom-cm7s#312-mipi-csi) | CAM0 (J25, 2 voies) |
| [AIM5 + AIM-IO](./armsom-aim5#aim-io-9-mipi-csi) | CAM0 (J13) ou CAM1 (J49) |
| [AIM7 + AIM-IO](./armsom-aim7#aim-io-9-mipi-csi) | CAM0 (J13) ou CAM1 (J49) |
| [Sige6](./armsom-sige6#313-mipi-csi) | MIPI-CSI0 (J12, recto) |
| [Sige7S](./armsom-sige7s#313-mipi-csi) | MIPI-CSI (J10, pas de 0,5 mm) |

## 4. Connexion et utilisation {#installation}

1. La carte étant hors tension, connectez le ruban entre le module de caméra et le port de caméra de la carte répertorié ci-dessus. Alignez les contacts métalliques avec les contacts de chaque prise, puis fermez les deux loquets.
2. Allumez la carte et ouvrez les paramètres de la caméra. Sélectionnez **IMX219** pour le port que vous avez connecté et activez-le.

Pour un CM5 sur une carte porteuse CM4 Nano B IO, lancez `sudo armsom-overlay` et choisissez l’entrée CAM0 correspondant à l’adresse I²C de l’IMX219. Si vous modifiez `/boot/uEnv/uEnvarmsom-cm5-cm4-nano-b-io.txt` manuellement, activez une seule des deux entrées. Cet exemple utilise `0x1a`.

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
  <figcaption>Les bandes d'argent exposées à l'extrémité libre sont les contacts du ruban.</figcaption>
</figure>

## 5. Acheter des échantillons {#purchase-samples}

<PurchaseLinks product="camera-module2" />

Pour toute demande OEM ou ODM, écrivez à [sales@armsom.org](mailto:sales@armsom.org).

Pour les échantillons ou les commandes en volume, précisez **ArmSoM Module caméra 2 (IMX219)** et le modèle de votre carte afin que l'équipe commerciale puisse confirmer le câble ruban.
