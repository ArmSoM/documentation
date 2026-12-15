---
title: "ArmSoM AIM3 Télécopie : RK3568B2 Documentation du module de calcul"
image: /img/armsom-social-card.png
description: "ArmSoM-AIM3"
keywords: [armsom, armsom-aim3, RK3568  Development Boards, RK3568 Core borad, rockchip]
sidebar_label: "AIM3"
sidebar_position: 3
slug: /armsom-aim3
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import ProductIntro from '@site/src/components/ProductIntro';

<span id="aim3-product-overview" className="armsom-section-anchor" />

<ProductIntro model="aim3" title="Aperçu du produit AIM3" />

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Aperçu général {#overview}
ArmSoM-AIM3 est un système général de haute qualité à haut débit (SoC) offrant une consommation d'énergie élevée et faible. Construit sur la technologie de processus 22nm, il intègre :
- CPU Quad-core ARM Cortex-A55 @ 2GHz
- ARM Mali G52 GPU
- NPU supportant INT8/INT16/FP16/BFP16 avec la puissance de calcul 1 TOPS@INT8
- Unité de traitement vidéo avancée qui soutient :
  - 4 Kp60 H. 265 /VP9 décodage
  - Encodage 1080p60 H.264

### Caractéristiques principales {#key-specifications}
- **SOC**: Rockchip RK3568
- **Mémoire**: 2/4/8GB LPDDR4x
- **Stockage**: 8/16/32/64GB eMMC
- **Tension d’entrée du module**: 4.0V recommandés ; ne pas dépasser 5.5V. Courant d’entrée de crête: 3A.
- **Temps d'exploitation**: 0℃ ~ 60℃
- **Dimensions**: 92×62×14.6mm
- **Soutien OS**:
  - Officiel: Android 12, Debian 11, Buildroot
  - Communauté: Armbian

### Alimentation du module {#module-power-supply}

| Paramètre | Recommandation |
| --- | --- |
| Tension d’alimentation recommandée | 4.0V DC |
| Limite supérieure de la tension d’entrée | 5.5V : limite à ne pas dépasser, et non tension de fonctionnement recommandée |
| Courant d’entrée de crête | 3A à l’entrée du module, hors carte porteuse et périphériques |

**Peut-on alimenter directement le module en 5V ?**

Concevez l’alimentation pour une tension régulée de 4.0V plutôt que de retenir 5V par défaut. L’entrée du PMIC ne doit pas dépasser 5.5V. L’erreur de sortie du convertisseur DC-DC, le dépassement au démarrage ou les transitoires de charge peuvent franchir cette limite et endommager le PMIC. Prévoyez une marge de tension ; la valeur nominale de l’alimentation ne suffit pas.

L’alimentation doit fournir le courant de crête de 3A du module, avec une marge supplémentaire pour la carte porteuse, les périphériques et les transitoires. Vérifiez la tension, l’ondulation et les dépassements au démarrage et lors des changements de charge à l’entrée du module. Ces valeurs concernent uniquement le module. Respectez les spécifications propres aux connecteurs DC, à l’USB et aux périphériques. Ne raccordez pas une entrée de carte porteuse telle que 12V directement aux broches d’alimentation du module.


<span id="doc-section-2" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## Manuel d’utilisation {#getting-started}
<a href="./armsom-aim7#aim-io-user-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>Manuel de l'utilisateur AIM-IO</h2>
            <p>Guide de démarrage rapide pour AIM-IO</p>
        </div>
    </div>
</a>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Spécifications du matériel {#hardware-specifications}

### Mise en page de l'interface {#interface-layout}
![ArmSoM-AIM3-a](/img/aim/aim3-a.png)

<div className="armsom-image-caption">ArmSoM-AIM3-a</div>

![ArmSoM-AIM3-b](/img/aim/aim3-b.png)

<div className="armsom-image-caption">ArmSoM-AIM3-b</div>


:::tip
 Toutes les broches GPIO maintiennent leur compatibilité avec les cartes de développement NVIDIA Jetson TX2 & Nano, avec un facteur de forme identique. 
:::

### Diagramme de bloc {#block-diagram}

<details>
    <summary>Rockchip RK3568B2 (SoC)</summary>

![Rockchip RK3568B2](/img/sige/rk3568b2.png)

</details>

### Spécifications détaillées {#detailed-specifications}
<details>
    <summary>Caractéristiques du matériel complet</summary>

<table>
    <thead>
        <tr>
            <th>Catégorie</th>
            <th>Caractéristiques</th>
      </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th>Affichage</th>
            <td><li>Interface 1× HDMI</li><li>Interface eDP 1×, exposée séparément de HDMI</li><li>1× 4-lane Interface DSI MIPI; le carte porteuse doit parcourir les voies requises</li></td>
        </tr>
        <tr>
            <th>Appareil photo</th>
            <td><li>2x 2-lane MIPI CSI (2.5Gbps par voie)</li></td>
        </tr>
        <tr>
            <th>Réseautage</th>
            <td>
              <li>1x GMAC avec interface RGMII/RMII</li>
              <li>Prise en charge 10/100/1000Mbps</li>
            </td>
        </tr>
        <tr>
            <th>à grande vitesse</th>
            <th><li>1x PCIe 2.0</li>
            <li>1x PCIe 3.0x2</li>
            <li>1x SATA</li>
            </th>
        </tr>
        <tr>
            <th>USB</th>
            <td><li>1x USB 3.0 (Gen1)</li><li>3x USB 2.0</li></td>
        </tr>
        <tr>
            <th>I/O</th>
            <td><li>Déboguez UART x1, UART+FC x2</li>
                <li>SPI x2, I2C x4 (1.8V/3.3V)</li>
                <li>CAN x1, I2S x2</li>
                <li>SD 4.0/SDIO 3.0</li>
                <li>PWM x4, GPIOs</li></td>
        </tr>
    </tbody>
</table>
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Ressources pour le développement {#development-resources}

### Sources SDK {#sdk-sources}

<div class="cards">
<a href="https://github.com/armbian/build" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Armbian</h2>
            <p>Outils de compilation d’Armbian Linux</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/rockchip-kernel" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>AIM3 Linux</h2>
            <p>Noyau Linux pour Rockchip</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/u-boot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>AIM3 U-Boot</h2>
            <p>Code source du chargeur de démarrage</p>
        </div>
    </div>
</a>

<a href="./advanced-manual/rknn-llm" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>RKNN-LLM</h2>
            <p>Déployer des modèles d’IA sur Rockchip</p>
        </div>
    </div>
</a>
</div>

### Images officielles {#official-images}
ArmSoM fournit les images système officielles suivantes. Sélectionnez le dossier de produit et la version d'image correspondant dans le lecteur partagé.

| OS | Descriptif | Télécharger |
|:---:|:---|:---:|
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 pour AIM3:** <br/>Images système Debian 12 (Bookworm). Ouvrez le dossier correspondant du produit dans le lecteur partagé; les versions disponibles et les variantes de bureau sont listées là. | [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![android](/img/sige/android.png) | **Android 12 pour AIM3:**  Amélioration des contrôles de la vie privée et des fonctionnalités alimentées par l'IA | Bientôt |

[Flasher une image système](./getting-start/flash-img)

### Images communautaires {#community-images}
| OS | Descriptif | Télécharger |
|:---:|:---|:---:|
| ![armbian](/img/armbian-logo.png) | **Armbian pour AIM3:**  Construisit Linux personnalisable pour les SBC | [Image Armbian](https://armbian.com/boards?vendor=armsom) |

### Ressources matérielles {#hardware-resources}

Ouvrez le dossier AIM3 dans Google Drive.

<div class="cards">
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📦</i>
        </div>
        <div class="content">
            <h2>AIM3 · Schémas</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📐</i>
        </div>
        <div class="content">
            <h2>AIM3 · Plans 2D</h2>
        </div>
    </div>
</a>
</div>

<span id="doc-section-5" className="armsom-section-anchor" />

## Attestations {#certifications}
- Conformité CE/FCC/RoHS

<span id="doc-section-6" className="armsom-section-anchor" />

## Disponibilité {#availability}
ArmSoM-AIM3 restera en production jusqu'au mois d'août 2034.

## Achats {#purchasing}
- Magasin officiel: 
- Enquêtes des OEM: sales@armsom.org

## Notes importantes {#important-notes}
:::caution [Protection de l ' EDD]
1. Toujours porter des bracelets antistatiques lors de la manipulation
2. A conserver dans des sacs antistatiques lorsqu'ils ne sont pas utilisés
3. Évitez tout contact direct avec les composants d'IC 
:::

:::danger [Gestion thermique]
- La température de surface des puces peut dépasser 60°C sans refroidissement
- Utiliser le fonctionnaire [Kits de refroidissement](./sige-active-cooling-kit) ou des solutions de tiers
- Assurer une ventilation adéquate pendant le fonctionnement 
:::
