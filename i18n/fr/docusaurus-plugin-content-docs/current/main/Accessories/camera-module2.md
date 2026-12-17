---
description: "Spécifications, cartes prises en charge, emplacements des connecteurs CSI et installation du câble ruban pour le module de caméra 8 mégapixels ArmSoM 2 avec Sony IMX219."
keywords: [ArmSoM, IMX219, camera module, MIPI CSI-2]
image: /img/accessories/camera-module2-views.webp
sidebar_label: "Module caméra 2"
slug: /armsom-camera-module2
sidebar_position: 15.5
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM Module caméra 2 {#armsom-camera-module-2}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">Présentation du produit</a><a href="#specifications">Spécifications</a><a href="#compatibility">Cartes compatibles</a><a href="#installation">Connexion et utilisation</a><a href="#rk3576-imx219">Modes de capture</a><a href="#purchase-samples">Acheter des échantillons</a></nav>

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

Choisissez le connecteur de la carte et de son support. Vérifiez que l’adresse I²C du module correspond à celle de l’overlay IMX219 du SDK.

| Carte / carte porteuse | Connecteur IMX219 | I²C |
| --- | --- | --- |
| [CM5 + CM5-IO](./armsom-cm5#cm5-io-mipi-csi) | J25 (CAM0, broche 15) | `0x10` / `0x1a` |
| [CM5 + CM4 Nano B IO](#cm5-cm4-nano-b-io) | CAM0 | `0x10` / `0x1a` |
| [CM7S + CM7S-IO](./armsom-cm7s#312-mipi-csi) | J25 · CAM0 (deux voies) | `0x10` / `0x1a` |
| [AIM5 + AIM-IO](./armsom-aim5#aim-io-9-mipi-csi) | CAM0 (J13) ou CAM1 (J49) | `0x10` / `0x1a` |
| [AIM7 + AIM-IO](./armsom-aim7#aim-io-9-mipi-csi) | CAM0 (J13) ou CAM1 (J49) | `0x10` / `0x1a` |
| [Sige6](./armsom-sige6#313-mipi-csi) | MIPI-CSI0 au recto du tableau | — |
| [Sige7S](./armsom-sige7s#313-mipi-csi) | J10 (MIPI-CSI, 0.5 mm pas) | `0x10` / `0x1a` |

<details id="cm5-cm4-nano-b-io">
<summary>CM5 + CM4 Nano B IO · CAM0</summary>

Les deux overlays sont désactivés par défaut. Retirez le `#` uniquement devant la ligne correspondant à l’adresse I²C du module, enregistrez le fichier et redémarrez la carte.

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

## 4. Connexion et utilisation {#installation}

1. La carte étant hors tension, connectez le ruban entre le module de caméra et le port de caméra de la carte répertorié ci-dessus. Alignez les contacts métalliques avec les contacts de chaque prise, puis fermez les deux loquets.
2. Mettez la carte sous tension et suivez le lien MIPI-CSI du tableau. Sur les cartes Rockchip, activez un seul overlay compatible par connecteur, enregistrez et redémarrez.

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

### RK3576 / RK3588 / RK3588S · Modes de capture {#rk3576-imx219}

Sur CM5, AIM5, CM7S, AIM7 et SiGE7S, les images de Debian 12 et Ubuntu 22.04 avec `armsom-camera-mode` permettent de changer de mode sur les éditions Desktop et Server. Vous pouvez utiliser le mode par défaut dès le démarrage. Arrêtez les aperçus et les enregistrements de toutes les caméras avant de changer de mode.

| Résolution et cadence | Champ de vision | Commande pour une caméra |
| --- | --- | --- |
| **3280×2464 @ 15 fps** (par défaut) | Complet | `sudo armsom-camera-mode 3280x2464` |
| 1640×1232 @ 30 fps | Complet | `sudo armsom-camera-mode 1640x1232` |
| 1920×1080 @ 30 fps | Recadrage central | `sudo armsom-camera-mode 1920x1080` |
| 640×480 @ 30 fps | Recadrage central | `sudo armsom-camera-mode 640x480` |

Si vous utilisez deux IMX219 sur AIM5 ou AIM7, changez leur mode ensemble, par exemple avec `sudo armsom-camera-mode --all 1640x1232`.

**Vérifier le mode et le nœud de sortie de l’ISP**

```bash
armsom-camera-mode --camera imx219 status
```

Exemples de prise de vue, d’enregistrement et d’aperçu sur le bureau pour [CM5](/armsom-cm5#cm5-io-csi-imx219) · [AIM5](/armsom-aim5#aim-io-csi-imx219) · [CM7S](/armsom-cm7s#cm7s-io-csi-imx219) · [AIM7](/armsom-aim7#aim-io-csi-imx219) · [SiGE7S](/armsom-sige7s#sige7s-csi-imx219). Sous Debian 12, vous pouvez également choisir le mode dans l’[application caméra](/advanced-manual/armsom-camera#prepare).

## 5. Acheter des échantillons {#purchase-samples}

Pour les échantillons ou les commandes en volume, précisez **ArmSoM Module caméra 2 (IMX219)** et le modèle de votre carte afin que l'équipe commerciale puisse confirmer le câble ruban. [Contacter ArmSoM ventes](mailto:sales@armsom.org)
