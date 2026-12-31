---
description: "Le module caméra 3 d’ArmSoM intègre un capteur SmartSens SC132GS à obturateur global. Consultez les caractéristiques de l’objectif, les cartes compatibles et le branchement de la nappe de 22 à 31 broches."
keywords: [ArmSoM, SC132GS, DC132, obturateur global, module caméra, MIPI CSI-2]
image: /img/accessories/camera-module3-views.webp
sidebar_label: "Module caméra 3"
slug: /armsom-camera-module3
sidebar_position: 15.75
---

import useBaseUrl from '@docusaurus/useBaseUrl';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

# ArmSoM Module caméra 3 {#armsom-camera-module-3}

<nav className="armsom-doc-shortcuts" aria-label="Accès rapide aux sections"><a href="#product-introduction">Présentation du produit</a><a href="#specifications">Spécifications</a><a href="#compatibility">Cartes compatibles</a><a href="#installation">Branchement de la nappe</a><a href="#resources">Téléchargements</a><a href="#purchase-samples">Commander des échantillons</a></nav>

## 1. Présentation du produit {#product-introduction}

Le module caméra 3 d’ArmSoM est équipé du capteur d’image SC132GS de SmartSens, d’une résolution de 1080 × 1280 pixels. L’obturateur global expose tous les pixels simultanément, ce qui réduit les effets d’inclinaison et de déformation des objets en mouvement rapide. Le module convient à la lecture de codes-barres sur un convoyeur, au repérage de pièces et au suivi d’objets en mouvement.

<figure className="armsom-doc-figure" style={{maxWidth: 680}}>
  <img
    src={useBaseUrl('/img/accessories/camera-module3-views-680.webp')}
    srcSet={useBaseUrl('/img/accessories/camera-module3-views-680.webp') + ' 1x, ' + useBaseUrl('/img/accessories/camera-module3-views.webp') + ' 2x'}
    width="680" height="340" style={{height: 'auto'}}
    alt="Module caméra 3 d’ArmSoM avec l’objectif et le marquage « Cam Module 3 » sur la face avant et le connecteur de nappe à 22 broches au dos"
  />
  <figcaption>À gauche, la face avec l’objectif. À droite, la face avec le connecteur de nappe.</figcaption>
</figure>

## 2. Spécifications {#specifications}

| Caractéristique | Valeur |
| --- | --- |
| Capteur d’image | SmartSens SC132GS, environ 1,3 Mpx, obturateur global |
| Résolution | 1080 × 1280 pixels (largeur × hauteur) |
| Format optique / taille des pixels | 1/4 de pouce / 2,7 µm × 2,7 µm |
| Distance focale / ouverture | 4,81 mm / F1.8 |
| Champ de vision | 79° à l’horizontale, 61° à la verticale, 100° en diagonale |
| Interface du module | MIPI CSI-2 à 4 voies, connecteur de nappe à 22 broches avec verrou à clapet et contacts inférieurs, pas de 0,5 mm |
| Dimensions du circuit imprimé | 25 mm × 25 mm |
| Trous de fixation | 4 trous de 2 mm de diamètre, entraxe horizontal et vertical de 21 mm |

En mode linéaire 10 bits, le SC132GS peut atteindre 120 images/s. Sur les cartes ci-dessous, la fréquence par défaut de la version couleur du DC132 est de **60 images/s**.

## 3. Cartes compatibles {#compatibility}

Utilisez la **nappe FPC à 22 broches d’un côté et 31 broches de l’autre** prévue pour ce module. Le tableau indique le connecteur caméra à utiliser sur votre carte de développement ou votre carte porteuse. Cliquez sur le nom de la carte pour consulter l’exemple de capture avec le SC132GS.

| Carte de développement / carte porteuse | Connecteur SC132GS |
| --- | --- |
| [Sige5](./armsom-sige5#sige-manual-sc132gs) | CAM0 (J12) ou CAM1 (J25) |
| [Sige7](./armsom-sige7#sige-manual-sc132gs) | CAM0 (J12) ou CAM1 (J25) |
| [CM5 + CM5-IO](./armsom-cm5#cm5-io-sc132gs) | MIPI-CSI1 (J12) |
| [AIM5 + AIM-IO](./armsom-aim5#aim-io-sc132gs) | CAM2 (J12) ou CAM3 (J24) |
| [AIM7 + AIM-IO](./armsom-aim7#aim-io-sc132gs) | CAM2 (J12) ou CAM3 (J24) |
| [LM7 + W3](./armsom-w3#w3-sc132gs) | CAM0 (J12) |

Avant d’utiliser le connecteur J12 de la W3, ouvrez le lien « LM7 + W3 » du tableau pour vérifier les consignes de branchement dans le manuel de la W3.

## 4. Branchement de la nappe {#installation}

1. **Débranchez l’alimentation de la carte de développement** et soulevez le clapet du connecteur au dos du module. Insérez **l’extrémité à 22 broches (pas de 0,5 mm)** de la nappe dans le connecteur du module, les contacts métalliques tournés vers le circuit imprimé de la caméra. Enfoncez la nappe jusqu’en butée, puis rabattez le clapet.
2. Insérez **l’extrémité à 31 broches (pas de 0,3 mm)** dans le connecteur de la carte indiqué dans le tableau. Alignez les contacts métalliques de la nappe sur ceux du connecteur. Vérifiez que la nappe est bien droite, puis refermez le verrou.

<figure className="armsom-doc-figure" style={{maxWidth: 380}}>
  <img
    src={useBaseUrl('/img/accessories/camera-module3-ribbon.webp')}
    srcSet={useBaseUrl('/img/accessories/camera-module3-ribbon.webp') + ' 500w, ' + useBaseUrl('/img/accessories/camera-module3-ribbon-full.webp') + ' 1086w'}
    sizes="(max-width: 412px) calc(100vw - 2rem), 380px"
    width="1086" height="1448" style={{width: '100%', height: 'auto', maxHeight: 'none'}}
    loading="lazy"
    alt="Vues avant et arrière de la caméra avec la nappe raccordée. Les 31 contacts métalliques sont visibles en bas à gauche et le connecteur à 22 broches au dos du module apparaît à droite."
  />
  <figcaption>Les contacts métalliques au bas de la photo de gauche se raccordent à la carte de développement. La photo de droite montre le sens d’insertion de la nappe dans le module.</figcaption>
</figure>

## 5. Téléchargements {#resources}

Recherchez `SC132GS` ou `DC132` dans le [dossier Google Drive d’ArmSoM](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56?usp=drive_link) pour accéder à la fiche technique du capteur, au plan coté du module et au schéma électrique de la nappe.

## 6. Commander des échantillons {#purchase-samples}

<PurchaseLinks product="camera-module3" />

Pour toute demande OEM ou ODM, écrivez à [sales@armsom.org](mailto:sales@armsom.org).

Pour toute demande d’échantillons ou de commande en volume, indiquez la référence **ArmSoM Module caméra 3 (SC132GS)** et le modèle de votre carte de développement ou carte porteuse. L’équipe commerciale pourra ainsi vérifier quelle nappe convient à votre carte.
