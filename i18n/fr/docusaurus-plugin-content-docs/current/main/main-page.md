---
sidebar_label: "Page principale"
title: "Centre de documentation du matériel open source ArmSoM"
description: "Documentation officielle ArmSoM pour les ordinateurs monocartes et modules de calcul Rockchip. Retrouvez les spécifications, les images Linux, les ressources matérielles et les tutoriels de développement embarqué."
keywords: [ArmSoM, Rockchip SBC, system on module, RK3588, RK3576, embedded Linux, RKNN]
image: /img/armsom-docs-social-v2.png
sidebar_position: 1
slug: /
---

import useBaseUrl from "@docusaurus/useBaseUrl";

<div className="armsom-design-preview" data-page="home" />

<section class="armsom-hero">
  <div class="armsom-hero__copy">
    <p class="armsom-eyebrow">MATÉRIEL OUVERT · IA EMBARQUÉE · ROCKCHIP</p>
    <h1>Développez votre prochain produit embarqué, plus rapidement.</h1>
    <p class="armsom-hero__lead">Découvrez les ordinateurs monocartes Rockchip, les modules de calcul, les images Linux et la documentation technique pratique, du premier démarrage à la production.</p>
    <div class="armsom-hero__actions">
      <a class="armsom-button armsom-button--primary" href="#choose-your-platform">Choisir une plateforme <span>→</span></a>
      <a class="armsom-button armsom-button--secondary" href="./getting-start/cloud-disk">Commencer le développement</a>
    </div>
    <div class="armsom-proof"><span><strong>6 TOPS</strong> IA en périphérie</span><span><strong>8K</strong> multimédia</span><span><strong>Ouvertes</strong> Ressources matérielles</span></div>
  </div>
  <div class="armsom-hero__visual"><img src={useBaseUrl("/img/banana.jpg")} alt="ArmSoM open-source hardware platforms" width="1362" height="451" loading="eager" fetchpriority="high" /></div>
</section>

<nav className="preview-resources" aria-label="Quick resources"><a href="/fr/getting-start/cloud-disk"><strong>Images système <span>↗</span></strong><small>Télécharger & commencer</small></a><a href="/fr/getting-start/flash-img"><strong>Guide de flashage <span>↗</span></strong><small>Préparez votre premier démarrage</small></a><a href="/fr/armsom-faqs"><strong>Assistance technique <span>↗</span></strong><small>Trouver des réponses aux questions courantes</small></a></nav>


## Choisissez votre plateforme {#choose-your-platform}

<p class="armsom-section-lead">Commencez par le résultat que vous voulez. Chaque plateforme comprend des spécifications, des références d'interface, des ressources logicielles et des conseils de configuration.</p>

<div class="armsom-choice-grid">
  <a class="armsom-choice-card" href="./armsom-sige7"><span class="armsom-choice-card__icon">✦</span><small>HAUTES PERFORMANCES</small><h3>Sige7 · RK3588</h3><p>Edge AI, 8K multimédia, NAS et haute performance Linux.</p><strong>6 TOPS · double 2.5GbE →</strong></a>
  <a class="armsom-choice-card" href="./armsom-sige5"><span class="armsom-choice-card__icon">◈</span><small>IA ÉQUILIBRÉE</small><h3>Sige5 · RK3576</h3><p>Une plateforme pratique pour l'IA, la mise en réseau et les prototypes rapides.</p><strong>6 TOPS · Wi-Fi 6 →</strong></a>
  <a class="armsom-choice-card" href="./armsom-cm5"><span class="armsom-choice-card__icon">▣</span><small>MATÉRIEL SUR MESURE</small><h3>CM5 · RK3576</h3><p>Calculer le module et la conception de la carte de transport pour les produits de production.</p><strong>SoM · conception du support →</strong></a>
  <a class="armsom-choice-card" href="./armsom-forge1"><span class="armsom-choice-card__icon">⌁</span><small>CONTRÔLE INDUSTRIEL</small><h3>Forge1 · RK3506J</h3><p>HMI industriel, passerelles et systèmes de contrôle à long terme.</p><strong>Niveau industriel →</strong></a>
</div>

<div class="armsom-paths"><a href="#product-series"><strong>Quelle famille ArmSoM correspond à votre projet ?</strong><span>Comparer les options de séries et d'intégration →</span></a><a href="#product-catalog-table"><strong>Besoin d'une comparaison complète?</strong><span>Parcourir le catalogue des produits →</span></a></div>

## Comparaison des séries de produits {#product-series}

Choisissez d'abord votre approche de développement, puis calculez et connectivité. Comparer les ordinateurs à simple carte, les modules de calcul et les plateformes industrielles ci-dessous.

| Famille | Facteur de forme | Principales caractéristiques | Besoins typiques |
| --- | --- | --- | --- |
| **Sige** | Ordinateur monocarte (SBC) | Interfaces informatiques et périphériques communes sur une seule carte | Apprentissage, prototypes rapides, réseautage, multimédia et IA de pointe |
| **CM** | Module de calcul de bord à bord | Module compact avec support pour interfaces et dimensions personnalisées | Terminaux embarqués, matériel personnalisé et appareils de production |
| **AIM** | Module de calcul basé sur les prises de courant | Prise de module se connecte à un support; orientée vers l'IA et le multimédia, avec des capacités variables selon le modèle | Systèmes modulaires, terminaux intelligents et vision de la machine |
| **LM** | Module de calcul LGA soudé | Soudé sur un support pour un design de matériel fixe | Intégration profonde et dispositifs de production intégrés |
| **Forge** | Conseil de développement du contrôle industriel | L'accent sur la communication industrielle, le contrôle et l'IMH | Portails industriels, IHM et acquisition de données |

Il s'agit de priorités de sélection, et non de cas d'utilisation exclusive. Vérifiez le modèle spécifique et la révision matérielle pour les cotes de température, les comptes d'interface et le support logiciel.


<details>
<summary>Choix entre CM, AIM et LM</summary>

Les trois fonctions principales de calcul sont fournies. Les principales différences sont les suivantes: **comment ils se connectent à un carte porteuse et comment l'appareil fini est fabriqué et entretenu**.

| Examen | CM | AIM | LM |
| --- | --- | --- | --- |
| Connexion | Connecteurs de bord à bord | Prise de module; AIM7 utilise 260-pin SO-DIMM | Soudage LGA; LM7 utilise des broches 506 |
| Priorité de l'intégration | Dimensions compactes et supports personnalisés | Module amovible avec rétention mécanique | Intégration soudée dans un dessin ou modèle fixe |
| Remplacement | Supprimer avec l'alimentation hors; compte pour le matériel de montage | Supprimer avec l'alimentation hors; compte pour la prise et la rétention | Nécessite une nouvelle soudure |
| Exemples | [CM1](./armsom-cm1), [CM3](./armsom-cm3), [CM5](./armsom-cm5), [CM7S](./armsom-cm7s) | [AIM3](./armsom-aim3), [AIM5](./armsom-aim5), [AIM7](./armsom-aim7) | [LM7](./armsom-lm7) |

:::note
 Vérifier la compatibilité Une forme de connecteur correspondante ne garantit pas l ' interchangeabilité. Vérifiez les attributions des broches, les exigences en matière de puissance, les dimensions, le multiplexage d'interface et le support logiciel avant de remplacer un module ou d'utiliser un support tiers. La capacité d'IA dépend également du modèle, et non seulement du nom de famille. 
:::

</details>

<details>
<summary>Modules, supports et kits de développement</summary>

- **Module de calcul**: intègre les fonctions de processeur, de mémoire et de stockage, selon le modèle et la configuration.
- **Panneau de transport**: fournit la distribution d'électricité, la rupture d'interface et les connexions périphériques.
- **Plateforme ou kit de développement**: combine un module et un support pour l'évaluation, le développement de logiciels et le prototypage. Confirmez les pièces incluses lors de la commande.

| Module | Plateforme de développement correspondante | Objectif |
| --- | --- | --- |
| [CM1](./armsom-cm1) | [CM1-IO](./armsom-cm1#cm1-io-hardware-interface) | Contrôle industriel et évaluation des interfaces |
| [CM5](./armsom-cm5) | [CM5-IO](./armsom-cm5#cm5-io) | Référence de développement et de conception de support intégrée |
| [AIM7](./armsom-aim7) | [AIM-IO](./armsom-aim7#aim-io) | AI, multimédia et évaluation périphérique |
| [LM7](./armsom-lm7) | [W3](./armsom-w3) | Plateforme de développement basée sur LM7 |

**W3 est une plateforme de développement basée sur LM7. Un carte porteuse d'OI n'est pas un autre niveau de performance de calcul.** Après évaluation, vous pouvez concevoir un support dédié à votre produit.

</details>

<details>
<summary>Choix au sein de la famille Sige</summary>

| Modèle | Processeur | Priorité de sélection |
| --- | --- | --- |
| [Sige1](./armsom-sige1) | Rockchip RK3528 | Entrée de gamme Linux, réseau de base et applications légères |
| [Sige3](./armsom-sige3) | Rockchip RK3568B2 | Développement intégré général, mise en réseau et expansion périphérique |
| [Sige5](./armsom-sige5) | Rockchip RK3576 | Informatique générale et edge AI avec un NPU 6 TOPS |
| [Sige6](./armsom-sige6) | Allwinner A733 | Une plateforme Allwinner, sélectionnée en fonction de son écosystème logiciel |
| [Sige7S](./armsom-sige7s) | Rockchip RK3588S | Informatique et AI haute performance dans un format compact |
| [Sige7](./armsom-sige7) | Rockchip RK3588 | Performance et extension à grande vitesse, y compris le stockage double 2.5GbE et PCIe 3.0 |

**Les numéros de modèle ne sont pas un classement de performance multiplateforme.** Sige6 utilise du silicium Allwinner et n'est pas simplement un niveau de performance entre Sige5 et Sige7. Comparer les dimensions, le réseau et l'expansion lors du choix entre Sige7S et Sige7. TOPS décrit le calcul théorique à une précision spécifiée; la performance réelle de l'IA dépend du modèle, des opérateurs supportés, de la mémoire et du déploiement.

</details>

<details>
<summary>Applications industrielles et spécialisées</summary>

- **[Forge1](./armsom-forge1)**: plateforme RK3506J pour HMI, passerelles industrielles et terminaux de contrôle. Comprend les interfaces RS485 et CAN; sa documentation spécifie une plage d'exploitation −40°C à 85°C.
- **[P2pro](./armsom-p2pro)**: plateforme basée sur RK3308 centrée sur les interfaces audio, les applications voix et IoT.
- **[KVM](./armsom-kvm)**: conçu pour le clavier réseau, l'accès à la souris et à la vidéo et la gestion d'équipement à distance.

</details>

<details>
<summary>Commencez par vos besoins</summary>

1. **Obtenez une application en cours d'exécution rapidement**: commencer par Sige ; considérer Forge ou KVM pour le contrôle industriel ou la gestion à distance.
2. **Personnaliser les dimensions, les interfaces et l'enceinte**: choisissez CM, AIM ou LM et évaluez un support correspondant.
3. **Définir les besoins en calcul**: vérifier CPU, mémoire, support de modèle AI et traitement vidéo.
4. **Vérifier la connectivité physique**: vérifier les vitesses Ethernet, les nombres USB, les caméras, les écrans, PCIe et les interfaces industrielles.
5. **Révision des exigences de production**: confirmer les images du système, les pilotes, la puissance, le refroidissement, la température, la conception mécanique et les configurations disponibles.

</details>

## Carte routière de la plate-forme ArmSoM {#armsom-platform-roadmap}

<figure className="armsom-roadmap">
  <a href="/img/armsom-platform-roadmap.png" target="_blank" rel="noopener noreferrer">
    <img src={useBaseUrl("/img/armsom-platform-roadmap.png")} alt="ArmSoM Platform Roadmap" width="1373" height="676" loading="lazy" />
  </a>
  <figcaption><a href="/img/armsom-platform-roadmap.png" target="_blank" rel="noopener noreferrer">Voir la feuille de route en résolution complète -</a></figcaption>
</figure>

## Aperçu du produit ArmSoM   {#armsom-product-overview}

### Sige Série Ordinateurs monocartes {#sige-series-single-board-computers}

**Commencez le développement de logiciels et l'évaluation d'applications sur un seul tableau.** Sige intègre le processeur, la mémoire et les interfaces périphériques communes pour les développeurs qui veulent démarrer un système, connecter le matériel et exécuter les applications rapidement.

- **Apprentissage et prototypage**: développement Linux, formation à la programmation, capteurs et évaluation d'applications.
- **Réseautage et multimédia**: choisissez Ethernet, interfaces de stockage et d'affichage pour les passerelles, serveurs d'accueil ou signalisation numérique.
- **Bord AI**: sélectionnez un modèle équipé de NPU pour votre charge de travail, puis vérifiez le support de l'opérateur et les outils de déploiement.

Sige1 et Sige3 couvrent le niveau d'entrée et le développement intégré général. Sige5 combine le calcul général et l'IA, tandis que Sige6 offre la plateforme Allwinner A733. Sige7S met l'accent sur les dimensions compactes; Sige7 offre plus de réseaux à grande vitesse et d'expansion de stockage.

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-Sige1](/armsom-sige1)<br/>Rockchip RK3528 | [ArmSoM-Sige3](/armsom-sige3)<br/>Rockchip RK3568B2 | [ArmSoM-Sige5](/armsom-sige5)<br/>Rockchip RK3576 |
| --- | --- | --- |
| ![ArmSoM Sige1](/img/sige/armsom-sige1.png) | ![ArmSoM Sige3](/img/sige/armsom-sige3.png) | ![ArmSoM Sige5](/img/sige/armsom-sige5.png) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-Sige6](/armsom-sige6)<br/>Allwinner A733 | [ArmSoM-Sige7](/armsom-sige7)<br/>Rockchip RK3588 | [ArmSoM-Sige7S](/armsom-sige7s)<br/>Rockchip RK3588S |
| --- | --- | --- |
| ![ArmSoM Sige6](/img/sige/armsom-sige6.png) | ![ArmSoM Sige7](/img/sige/armsom-sige7.png) | ![ArmSoM Sige7S](/img/sige/armsom-sige7s.png) |

</div>

<details>
    <summary>
       Comparaison des spécifications pour Sige7s/7/6/5/3/1
    </summary>

|        | Sige7s |Sige7  | Sige6 |  Sige5 | Sige3 |Sige1 |
| --------- | --- | --- |--- | --- |  --- | --- |
| Processus SoC | 8nm | 8nm | 12nm | 8nm | 22nm | 28nm |  
| CPU | Rockchip RK3588s <br/> Cortex-A76 x4 @ 2.4GHz et Cortex-A55 x4 @ 1.8GHz |  Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz et Cortex-A55 x4 @1.8GHz | Allwinner A733 <br/> Cortex-A76 x2 @ 2.0GHz et Cortex-A55 x6 @ 1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz et Cortex-A53 x4 @1.8GHz  | Rockchip RK3568B2 <br/> Cortex-A55 x4 jusqu'à 2.0GHz | Rockchip RK3528 <br/> Cortex-A53 x4 jusqu'à 2.0GHz | 
| GPU | ARM Mali-G610 MP4 |  ARM Mali-G610 MP4  | Imagination BXM-4-64 MC1 |ARM Mali G52 MC3 GPU | Arm Mali‐G52‐2EE | ARM Mali-450 GPU |
| NPU | 6 TOPS@INT8(noyau NPU 3) | 6TOPS@INT8(noyau NPU 3)  | 3 TOPS |6TOPS@INT8(noyau NPU 2) | 1TOP@INT8 | - |
| RAM |  2GB/4GB/8GB/16GB/32GB 64-bit LPDDR4x | 4GB/8GB/16GB/32GB 64-bit LPDDR4x | 2GB/4GB/6GB/8GB/12GB/16GB LPDDR5 | 4/8/16GB 32-bit LPDDR4x | 2/4GB 32-bit LPDDR4x |  2/4GB 32-bit LPDDR4x|
| eMMC| 32GB/64GB/128GB eMMC | 64GB/128GB eMMC | 32GB/64GB/128GB eMMC | 32/128GB eMMC| 32GB eMMC | 8 eMMC |
| Carte TF | Slot Molex, version Spec 2.x/3.x/4.x(SDSC/SDHC/SDXC) |  oui| oui| Oui| Oui |   Oui|
| Produit | 1x HDMI 2.1, prend en charge 8K@60fps <br/> 1x MIPI DSI jusqu'à 1280×800 <br/> 1x DP 1.4 jusqu'à 4K@60fps |  1x HDMI 2.1, prend en charge 8K@60fps <br/> 1x MIPI DSI jusqu'à 4K@60fps <br/> 1x DP 1.4 jusqu'à 8K@30fps | 1x HDMI 2.0, supporte 4K@60fps <br/> 1x MIPI DSI, jusqu'à 4K@60fps <br/> | 1x HDMI 2.1, prend en charge 4K@120fps <br/> 1x MIPI DSI, jusqu'à 2K@60fps <br/>  1x DP1.4, jusqu'à 4K@120fps | 1x MIPI DSI jusqu'à 2K@60fps <br/> 1x HDMI OUT2.0, prend en charge 4K@60fps |  1x HDMI OUT2.0b, supporte 4K@60fps|
| Décoder | 8K@60fps H.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8| 8K@60fps H.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8| H.265/VP9/AVS2 4K@60fps <br/> H.264 4K@30fps | H.264, H.265, VP9, AV1 et AVS2 jusqu'à 8K@30fps ou 4K@120fps | 4Kp60 H.265/H.264/VP9 | H.265, H.264, AVS2 4K@60fps |
| Encodeur | 8K@30fps H.265 / H.264 |  8K@30fps H.265 / H.264| 4K@30fps H264/H265  |H.264 et H.265 jusqu'à 4K@60fps| 1080P60 H.264/H.265 | H.264 et H.265 jusqu'à to1080@60fps|
| Wi-Fi | Module AIC8800 Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax | Module AP6275P Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO avec RSDB |  Module AIC8800 Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax |Module SYN43752 Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO avec RSDB |   Module SYN43752 Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO avec des RSDB | Module SYN43752 Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO avec des RSDB|
| PCIE | - | PCIe 3.0 4-lanes <br/> Clé M.2 M 2280 NVMe SSD pris en charge | PCIe 3.0 2-lanes <br/> Clé M.2 M 2280 NVMe SSD pris en charge | PCIe 2.1 1-lanes <br/> Clé M.2 M 2280 NVMe SSD pris en charge | PCIe 3.0 2-lanes <br/> Clé M.2 M 2280 NVMe SSD pris en charge |  -  |
| Ethernet |  1x Ethernet Gigabit | 2x 2.5G Ethernet |  1x Ethernet Gigabit |  2x Ethernet Gigabit| Ethernet Gigabit et Ethernet 2.5G| Ethernet Gigabit et Ethernet 2.5G|
| Hôte USB |  2x USB 3.0 & 2x USB 2.0 | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 3x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 1x USB 3.0 & 1x USB 2.0  | 2x USB 2.0|
| USB-C |  1x USB-C Prise de courant | 1x USB-C Prise d'alimentation et 1x USB Type-C 3.0(DP1.4/OTG) | 1x USB-C (puissance/OTG) | 1x USB-C Prise d'alimentation et 1x USB Type-C 3.0(DP1.4/OTG)| 1x USB-C Prise d'alimentation et 1x USB3.0 OTG |  1x USB-C Prise d'alimentation et 1x USB2.0 OTG|
| MIPI CSI/DSI | 1x 2-lane MIPI CSI <br/> 1x 2-lane MIPI DSI | 2x 4-lane MIPI CSI <br/> 1x 4-lane MIPI DSI | 1x 4-lane et 1x 2-lane MIPI CSI <br/> 1x 4-lane MIPI DSI | 2x 4-lane MIPI CSI <br/> 1x 4-lane MIPI DSI | 1x 4-lane MIPI CSI <br/> 1x 4-lane MIPI DSI  |  -  |
| En-tête 40-PIN|  oui | oui |  oui |oui | oui | oui |
| LED | LEDs 2x | LEDs 2x | LEDs 2x | LEDs 2x |LEDs 2x |  LEDs 2x|
|Dimensions du tableau|  85 mm × 56 mm × 17 mm | 92mm × 62mm x 14.6mm | 89mm x 56mm x 21.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm |

</details>

### Système sur les modules et les panneaux de transport {#system-on-module-and-carrier-boards}

**Construisez des interfaces personnalisées autour d'un module de calcul établi.** Le module fournit les fonctions de processeur, de mémoire et de stockage principal; le carte porteuse fournit la puissance et les connexions périphériques. Évaluer les applications sur une plateforme de développement correspondante, puis concevoir un support dédié à vos dimensions, connecteurs et exigences de montage.

- **CM / Connexion carte à carte compacte**: pour terminaux personnalisés et périphériques embarqués, avec des options CM1, CM3, CM5 et CM7S pour différents besoins informatiques.
- **Modules AIM / Socket**: pour les appareils intelligents modulaires, les applications AI et multimédia, avec des plateformes telles que AIM3, AIM5 et AIM7.
- **Intégration LM / LGA soudée**: représenté par LM7, pour les modèles à module fixe avec montage, essais et retravaillage appropriés.

CM5-IO, AIM-IO et le W3 basé sur LM7 fournissent des plateformes d'évaluation de développement et d'interface correspondantes. Vérifiez les attributions spécifiques de modules et de broches porteuses, les besoins en puissance et le support logiciel avant de les jumeler.

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-CM5](/armsom-cm5)<br/>Rockchip RK3576 | [ArmSoM-CM7S](/armsom-cm7s)<br/>Rockchip RK3588S | [ArmSoM-AIM5](/armsom-aim5)<br/>Rockchip RK3576 |
| --- | --- | --- |
| ![ArmSoM-CM5](/img/cm/armsom-cm5.png) | ![ArmSoM-CM7S](/img/cm/armsom-cm7s.png) | ![ArmSoM-AIM5](/img/aim/armsom-aim5.png) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-AIM7](/armsom-aim7)<br/>Rockchip RK3588 | [ArmSoM-LM7](/armsom-lm7)<br/>Rockchip RK3588 | [CM7S + CM7S-IO](/armsom-cm7s)<br/>Rockchip RK3588S |
| --- | --- | --- |
| ![ArmSoM-AIM7](/img/aim/armsom-aim7.png) | ![ArmSoM-LM7](/img/lm/armsom-lm7.png) | ![CM7S + CM7S-IO](/img/cm/cm7s-with-carrier.png) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-CM5-IO](/armsom-cm5#cm5-io)<br/>Kit fabricant CM5 | [ArmSoM-AIM-IO](/armsom-aim7#aim-io)<br/>Kit AIM Maker | [ArmSoM-W3](/armsom-w3)<br/>Kit fabricant LM7 |
| --- | --- | --- |
| ![ArmSoM-CM5-IO](/img/cm/armsom-cm5-io.png) | ![ArmSoM-AIM-IO](/img/aim/armsom-aim-io.png) | ![ArmSoM-W3](/img/lm/armsom-w3.png) |

</div>

#### Modules de contrôle industriel {#industrial-control-modules}

[CM1](/armsom-cm1) utilise RK3506J pour HMI, contrôle d'équipement et communication industrielle. Utilisation [CM1-IO](/armsom-cm1#cm1-io-hardware-interface) pour l'évaluation des interfaces, puis développer un support dédié lors de l'intégration du module dans votre propre équipement.

<div class="armsom-product-gallery armsom-product-gallery--2">

| [ArmSoM-CM1](/armsom-cm1)<br/>Module de calcul RK3506J | [ArmSoM-CM1-IO](/armsom-cm1#cm1-io-hardware-interface)<br/>Transporteur montré avec CM1 |
| --- | --- |
| ![ArmSoM CM1 front and back](/img/cm/armsom-cm1-front&back1.jpg) | ![ArmSoM CM1-IO with CM1](/img/cm/armsom-cm1-io.png) |

</div>

### Forge Series Conseils de développement industriel {#forge-series-industrial-development-boards}

**Développer autour de la connectivité, le contrôle et l'HMI de l'équipement.** Forge cible les passerelles industrielles, les interfaces d'opérateur et l'acquisition de données. Choisissez en fonction des interfaces de communication, de la température de fonctionnement et du support logiciel pour votre système cible.

[Forge1](/armsom-forge1) utilise RK3506J et fournit des interfaces de communication industrielle, y compris RS485 et CAN. Sa documentation spécifie une plage de fonctionnement −40°C à 85°C. Utilisez-le pour évaluer les protocoles de l'appareil, afficher les interactions et les applications de contrôle; considérez le module CM1 sur la même plateforme de processeur quand un format matériel personnalisé est nécessaire.

<div class="armsom-product-gallery armsom-product-gallery--1">

| [ArmSoM-Forge1](/armsom-forge1) |
|---------|  
|![armsom-forge1](/img/forge/armsom-forge1.png)|

</div>


### Accessoires {#accessories}

**Compléter votre plateforme avec des écrans, des caméras, un stockage, un refroidissement et des boîtiers.** Sélectionnez les accessoires pour le panneau et l'application pour construire un prototype pratique.

Vérifiez les cartes prises en charge, les assignations d'épingles, les câbles, l'alimentation et les conducteurs avant de connecter les accessoires. Un en-tête correspondant 40-pin ne garantit pas la compatibilité avec chaque périphérique.

<div class="armsom-accessory-pairs">

<div class="armsom-product-gallery">

| [ArmSoM Affichage 10 HD](/armsom-display-10-hd) | [ArmSoM Affichage 7 HD](/armsom-display-7-hd) |
| --- | --- |
| ![ArmSoM Display 10 HD](/img/accessories/armsom-display-10hd.png) | ![ArmSoM Display 7 HD](/img/accessories/armsom-display-7hd.png) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--cameras">

| [ArmSoM Module caméra 1](/armsom-camera-module1) | [ArmSoM Module caméra 2](/armsom-camera-module2) |
| --- | --- |
| ![ArmSoM Module caméra 1](/img/accessories/camera-module1-front.webp) | ![ArmSoM Module caméra 2](/img/accessories/camera-module2-views.webp) |

</div>

</div>

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM Kit de refroidissement actif](/sige-active-cooling-kit) | [Sige Étui DIY 1](/sige-diy-case1) | [64GB eMMC Module](/armsom-emmc-module)<br/>Pour Sige7S |
| --- | --- | --- |
| ![ArmSoM Active Cooling Kit](/img/accessories/sige-active-cooling-fan-real.png) | ![Sige DIY Case 1](/img/accessories/sige-diy-case.png) | ![ArmSoM eMMC Module](/img/accessories/armsom-emmc-module-optimized.webp) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--3 armsom-product-gallery--heatsinks">

| [AIM7 Récepteur thermique](/sige-active-cooling-kit#aim7) | [CM5/CM7S Récepteur thermique](/sige-active-cooling-kit#cm5-cm7s) | [Sige6 Récepteur thermique](/sige-active-cooling-kit#sige6) |
| --- | --- | --- |
| ![AIM7 Heatsink](/img/accessories/heatsinks/aim7-front-optimized.webp) | ![CM5/CM7S Heatsink](/img/accessories/heatsinks/cm5-cm7s-front-optimized.webp) | ![Sige6 Heatsink](/img/accessories/heatsinks/sige6-front-optimized.webp) |

</div>

### Tableau du catalogue des produits   {#product-catalog-table}
| **Série Sige Ordinateurs mono-conseil** | **Système sur les modules et les panneaux de transport** | **IdO/contrôle industriel** | **Accessoires** |  
|---------|--------------|--------------|---------|  
|[ArmSoM-Sige1](/armsom-sige1)  [Rockchip RK3528]|[ArmSoM-CM5](/armsom-cm5)  [Rockchip RK3576] <br/> [ArmSoM-CM5-IO](/armsom-cm5#cm5-io)  [Kit fabricant CM5]|[ArmSoM-Forge1](/armsom-forge1)  [Rockchip RK3506J] | [affichage-10-hd](/armsom-display-10-hd)|
|[ArmSoM-Sige3](/armsom-sige3)  [Rockchip RK3568B2]|[ArmSoM-AIM5](/armsom-aim5)  [Rockchip RK3576] <br/> [ArmSoM-AIM-IO](/armsom-aim7#aim-io)  [Kit AIM Maker]|[ArmSoM-P2pro](/armsom-p2pro)  [Rockchip RK3308] | [ArmSoM Module caméra 1](/armsom-camera-module1) |
|[ArmSoM-Sige5](/armsom-sige5)  [Rockchip RK3576]|[ArmSoM-AIM7](/armsom-aim7)  [Rockchip RK3588] <br/> [ArmSoM-AIM-IO](/armsom-aim7#aim-io)  [Kit AIM Maker]| [ArmSoM-KVM](/armsom-kvm)  [Rockchip RK3568B2] | [ArmSoM Kit de refroidissement actif](/sige-active-cooling-kit) |
|[ArmSoM-Sige6](/armsom-sige6)  [Allwinner A733]|[ArmSoM-LM7](/armsom-lm7)  [Rockchip RK3588]<br/> [ArmSoM-W3](/armsom-w3)  [Kit fabricant LM7]| ---- | [ArmSoM Module caméra 2](/armsom-camera-module2) |
|[ArmSoM-Sige7](/armsom-sige7)  [Rockchip RK3588]|[ArmSoM-CM7s](/armsom-cm7s)  [Rockchip RK3588s]| ---- |  [Cas de bricolage Sige 1](/sige-diy-case1)  |
|[ArmSoM-Sige7s](/armsom-sige7s)  [Rockchip RK3588s]| ---- | ---- | [64GB eMMC Module](/armsom-emmc-module) |
## Centre de documentation   {#documentation-center}

Si vous rencontrez des problèmes lors de l'utilisation de cette documentation, veuillez nous contacter par l'intermédiaire de [forum](http://forum.armsom.org/) ou [Discord](https://discord.gg/THfTEatpfK), et nous allons répondre rapidement.  

### Rejoignez la Communauté   {#join-the-community}

- **Forum officiel**: [Forum ArmSoM](http://forum.armsom.org/) - Le principal canal d'assistance technique, qui soutient à la fois l'anglais et le chinois.  
- **Communauté Discord**: [ArmSoM Discord](https://discord.gg/THfTEatpfK) - Un lieu où les utilisateurs expérimentés et l'équipe ArmSoM sont prêts à vous aider.  
- **GitHub officiel**: [ArmSoM GitHub](https://github.com/armsom)  

### Contactez-nous   {#contact-us}

**Courriel officiel**: sales@armsom.org  

### Contribuer   {#contribute}

Nous vous invitons chaleureusement à contribuer à la documentation ArmSoM en fournissant des commentaires, en soumettant des corrections, en enrichissant le contenu et en mettant en valeur votre travail.  

### À propos de nous   {#about-us}

ArmSoM a été fondée à 2021 par une équipe de jeunes développeurs passionnés, animés par un enthousiasme commun pour l'innovation et la liberté open source.  

Initialement établie à Shenzhen, l'entreprise prévoit de transférer son siège à Singapour dans les trois prochaines années pour attirer des talents mondiaux de même nature.  

### Achat d'échantillons   {#sample-purchase}

- [Site officiel de ArmSoM](https://www.armsom.org/category/all-products)  
- [ArmSoM AliExpress Magasin Officiel](https://www.aliexpress.com/store/1102800175)  
- [ArmSoM Taobao Magasin Officiel](https://armsom.taobao.com/)
