---
title: "ArmSoM LM7 Ohio RK3588 LGA Système sur module"
description: "ArmSoM LM7 est un module LGA RK3588 pour les produits intégrés profondément, avec un processeur 8-core, jusqu'à la performance du NPU 6 TOPS, les options de mémoire et le support personnalisé de conception de carte de transport."
keywords: [ArmSoM LM7, RK3588 LGA module, system on module, embedded AI, custom carrier board]
sidebar_label: "LM7"
sidebar_position: 4
slug: /armsom-lm7
image: /img/lm/lm7.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';

<span id="product-introduction-lm7" className="armsom-section-anchor" />

<ProductIntro model="lm7" title="Introduction du produit: LM7" />

<div className="armsom-design-preview" data-page="lm7" />

Voyons voir LM7 en 5 minutes.

<section className="preview-product"><div className="preview-product__visual"><img src={require('@site/static/img/lm/lm7.png').default} alt="ArmSoM-lm7" width="636" style={{display: 'block', width: '636px', maxWidth: '100%', height: 'auto', margin: '1.25rem auto'}} /><div className="armsom-image-caption">ArmSoM-lm7</div></div><div className="preview-product__facts"><span className="preview-kicker">Module de calcul LGA</span><h2>Rockchip RK3588</h2><p>Calcul de base. Votre prochain produit.</p><dl><div><dt>CPU</dt><dd>Noyaux 8</dd></div><div><dt>NPU</dt><dd>6 TOPS</dd></div><div><dt>LGA</dt><dd>PIN 506</dd></div><div><dt>PCB</dt><dd>45 × 50 mm</dd></div></dl><a className="armsom-button armsom-button--primary" href="#doc-section-4">Explorer les ressources -</a><a className="preview-text-link" href="#doc-section-2">Lire le manuel d'utilisation →</a></div></section>

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Aperçu général {#overview}

Le ArmSoM-LM7 adopte le dernier Rockchip RK3588, un processeur huit cœurs 64-bit avec une fréquence maximale de 2.4GHz et un NPU 6 TOPS. Il supporte jusqu'à 32GB de grande mémoire.

Supporte le codage vidéo et le décodage 8K, avec un packaging LGA pour une capacité de transmission et une stabilité plus élevées. 






Nous pouvons fournir des matériaux de conception de référence pour les utilisateurs afin de personnaliser en profondeur indépendamment. 

Il peut être appliqué à des domaines diversifiés tels que les PC ARM, l'informatique de bord, les serveurs cloud, l'intelligence artificielle, l'informatique de cloud, la réalité virtuelle/augmentée, la blockchain, les NVR intelligentes, etc.

:::tip
 Rockchip RK3588
- [ArmSoM-Sige7](./armsom-sige7) SBC avec IA;
- [ArmSoM-AIM7](./armsom-aim7) carte centrale AIM7, [ArmSoM-AIM-IO](./armsom-aim7#aim-io)  Conseil d'administration de l'OI de l'AIM;
- [ArmSoM-LM7](./armsom-lm7) Tableau de base de la LGA, [ArmSoM-W3](./armsom-w3) kit de fabrication de panneaux de base LGA;

Avec le puissant écosystème et la variété des modules d'extension, ArmSoM peut aider les utilisateurs à passer facilement des idées aux prototypes en production de masse, en faisant une plateforme créative idéale pour les créateurs, les rêveurs et les amateurs. 
:::

### Paramètres clés  {#key-parameters}

- **SOC**: Rockchip RK3588
- **CPU**: RK3588 quad-core Cortex-A76 @ 2.4GHz + quad-core Cortex-A55 @ 1.8GHz, 8nm process  
- **GPU**: ARM Mali-G610 MP4
- **NPU**: Puissance de calcul jusqu'à 6 TOPS (INT8), supporte le calcul mixte INT4/INT8/INT16
- **VPU/Codec**:  
  - **Décodage du matériel**: 8K@60fps H.265/VP9/AVS2, 8K@30fps H.264 AVC/MVC, 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8  
  - **Encodage matériel**: 8K@30fps H.265 / H.264
- **RAM**: 4GB/8GB/16GB (max. 32GB) 64bit LPDDR4/LPDDR4x
- **Flash**: 16GB/32GB/64GB/128GB eMMC
- **Tension d’entrée du module**: 4.0V recommandés ; ne pas dépasser 5.5V. Courant d’entrée de crête: 3A.
- **Température de fonctionnement**: 0°C ~ 70°C
- **Type d'interface**: Paquet LGA, pins 506 au total
- **Systèmes d'exploitation**: 
  - **ArmSoM images officielles**: Debian 12, Ubuntu 22.04, Android 12
  - **Soutenu par le tiers**: Armbian, Ubuntu 20.04, Ubuntu 22.04, Kylin OS
- **PCB**: Conception de PCB de la couche 12
- **Poids**: A propos de 13.4g  
- **Taille**: 45mm × 50mm × 4.5mm (haut : 2.2mm + PCB : 1.2mm + bas : 1.1mm)

### Alimentation du module {#module-power-supply}

| Paramètre | Recommandation |
| --- | --- |
| Tension d’alimentation recommandée | 4.0V DC |
| Limite supérieure de la tension d’entrée | 5.5V : limite à ne pas dépasser, et non tension de fonctionnement recommandée |
| Courant d’entrée de crête | 3A à l’entrée du module, hors carte porteuse et périphériques |

**Peut-on alimenter directement le module en 5V ?**

Concevez l’alimentation pour une tension régulée de 4.0V plutôt que de retenir 5V par défaut. L’entrée du PMIC ne doit pas dépasser 5.5V. L’erreur de sortie du convertisseur DC-DC, le dépassement au démarrage ou les transitoires de charge peuvent franchir cette limite et endommager le PMIC. Prévoyez une marge de tension ; la valeur nominale de l’alimentation ne suffit pas.

L’alimentation doit fournir le courant de crête de 3A du module, avec une marge supplémentaire pour la carte porteuse, les périphériques et les transitoires. Vérifiez la tension, l’ondulation et les dépassements au démarrage et lors des changements de charge à l’entrée du module. Ces valeurs concernent uniquement le module. Respectez les spécifications propres aux connecteurs DC, à l’USB et aux périphériques. Ne raccordez pas une entrée de carte porteuse telle que 12V directement aux broches d’alimentation du module.

La spécification initiale du LM7, 4.0V ±5% (3.8–4.2V), reste la cible de régulation recommandée. La limite de 5.5V ne valide pas toute la plage 3.8–5.5V comme plage de fonctionnement.


<span id="doc-section-2" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## Manuel d’utilisation {#getting-started}

<a href="./armsom-w3#user-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>LM7 Kit de développement Manuel de l'utilisateur</h2>
            <p>Comment commencer avec votre kit de développement</p>
        </div>
    </div>
</a>

[Le connecteur J12 du W3](/armsom-w3#mipi-csi) accepte l’OV13850 ou le SC132GS. Vérifiez la présence d’une résistance de rappel sur RESET du module SC132GS.

<figure className="armsom-doc-figure">

![armsom-camera-module-1](/img/general-tutorial/armsom-camera-module-1.webp)

<figcaption>armsom-camera-module-1</figcaption>
</figure>

<span id="doc-section-6" className="armsom-section-anchor" />

### Accessoires {#accessories}

Ces accessoires se connectent au LM7 par la carte porteuse W3.

<div class="cards cards--two-column">
<a href="./armsom-display-10-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/display-10-hd.webp')} alt="Display 10 HD" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Display 10 HD</h2>
        <p>Écran tactile MIPI DSI de 10,1 pouces.</p>
    </div>
</div>
</a>

<a href="./armsom-camera-module1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/camera-module1.webp')} alt="Camera Module 1" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Camera Module 1</h2>
        <p>Module caméra OV13850 avec interface MIPI CSI-2.</p>
    </div>
</div>
</a>
</div>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Matériel {#hardware}

### Interface matérielle {#hardware-interface}

:::info
informations  

La ArmSoM-LM7 a une taille extrêmement petite, environ la moitié de la taille d'une carte de crédit.  

:::

![ArmSoM-LM7 front & back](/img/lm/armsom-rk3588_lga_core_board_front_back.png)

<div className="armsom-image-caption">ArmSoM-LM7 avant &amp; arrière</div>

![ArmSoM-LM7 & Credit-Card-Size.webp](/img/lm/Credit-Card-Size.webp)

<div className="armsom-image-caption">ArmSoM-LM7 &amp; Crédit-Card-Size.webp</div>


### Spécifications matérielles {#hardware-spec}

Les informations d'interface sur cette page ont été vérifiées par rapport au schéma interne ArmSoM-LM7 V1.1 de modèle de noyau daté 2023-12-26. Ce schéma n'a pas été publié publiquement. Les capacités d'interface ci-dessous se réfèrent aux signaux du module et nécessitent un support approprié; les fonctions multiplexées partageant les mêmes broches ou PHY ne sont pas des ports indépendants supplémentaires. Ne pas assimiler ces capacités aux connecteurs installés sur le porte-avions W3.

<details>
    <summary>
        Spécifications matérielles LM7
    </summary>
    <table>
    <thead>
        <tr>
            <th>Type</th>
            <th>Fonction</th>
            <th>Quantité</th>
            <th colspan="2">Paramètres</th>
      </tr>
    </thead>
    <tbody align="left">
        <tr >
            <th rowspan="4">Interface d'entrée vidéo</th>
            <th>MIPI Combo PHY DC(DPHY/CPHY)</th>
            <th>2</th>
            <th><li>Soutien DPHY ou CPHY</li><li>Support 4-canal MIPI DPHY V2.0, jusqu'à 4.5Gbps par voie </li><li>Prise en charge du canal 3 MIPI CPHY V1.1, avec jusqu'à 2.5Gbps par voie </li></th>
            <th  rowspan="2">Prise en charge des combinaisons de caméras MIPI :<li>2 MIPI DCPHY + 4 MIPI CSI DPHY(2 ruelles)</li><li>2 MIPI DCPHY + 1 MIPI CSI DPHY(4 voies) + 2 MIPI CSI DPHY(2 voies)</li><li>2 MIPI DCPHY + 2 MIPI CSI DPHY(4 ruelles)</li></th>
        </tr>
        <tr>
            <th>MIPI CSI DPHY</th>
            <th>4</th>
            <th><li>2-canal MIPI DPHY V1.2, jusqu'à 2.5Gbps par voie </li><li>Doubles voies 2 DPHY peuvent être combinées en une seule voie 4lanes DPHY</li></th>
        </tr>
        <tr>
            <th>DVP</th>
            <th>≤1</th>
            <th colspan="2"><li>Interface DVP standard 8/10/12/16-bit, jusqu'à l'entrée des données 150MHz</li><li>Prise en charge de l'interface BT.601/BT.656 et BT.1120 VI</li></th>
        </tr>
        <tr>
            <th>HDMI RX</th>
            <th>1</th>
            <th colspan="2"><li>Support 3.4Gbps-6Gbps HDMI 2.0</li><li>Prise en charge 250Mbps-3.4Gbps HDMI 1.4b</li><li>Prise en charge de HDCP2.3 et HDCP1.4</li></th>
        </tr>
        <tr>
            <th rowspan="4">Interface de sortie d'affichage</th>
            <th>Interface TX HDMI/eDP</th>
            <th>≤2</th>
            <th colspan="2"><li>Prise en charge de la double interface multiplex HDMI/eDP TX (HDMI et eDP dans la même interface multiplexée ne peut pas fonctionner simultanément
）</li><li>HDMI prend en charge la résolution 7680×4320@60Hz et la bande passante 3,6,8,10,12Gbps,HDCP2.3 </li><li>eDP prend en charge la résolution 4K@60Hz,Chaque interface prend en charge les configurations x1,x2,x4, et supporte les bandes de bande passante 1.62Gbps, 2.7Gbps et 5.4Gbps et HDCP1.3</li></th>
        </tr>
        <tr>
            <th>DP TX</th>
            <th>2</th>
            <th colspan="2"><li>Prise en charge de deux interfaces DP TX 1.4a, multiplexées avec USB3.1 Gen1 ; chaque interface DP prend en charge les voies 1/2/4</li><li>Résolution jusqu'à 7680×4320@30Hz (RK3588 Datasheet V1.5)</li><li>Prise en charge de HDCP2.3, HDCP 1.3</li></th>
        </tr>
        <tr>
            <th>MIPI DSI</th>
            <th>2</th>
            <th colspan="2"><li>Prise en charge du double MIPI DPHY 2.0 ou CPHY 1.1,Résolution jusqu'à 4K@60Hz</li><li>Prise en charge de l'affichage double MIPI en mode gauche-droite, prise en charge des formats RGB/YUV (jusqu'à 10bit)</li></th>
        </tr>
        <tr>
            <th>BT.1120 sortie vidéo</th>
            <th>≤1</th>
            <th colspan="2"><li>Supporter le format RGB (jusqu'à 8bit), le débit de données jusqu'à 150MHz,
                 </li><li>Résolution maximale jusqu'à 1920x1080@60Hz</li></th>
        </tr>
        <tr>
            <th rowspan="3">Interface audio</th>
            <th>I2S</th>
            <th>≤4</th>
            <th colspan="2"><li>Voies 8 I2S0/I2S1:Support TX et RX,résolution audio 16-32 bit, débit d'échantillonnage jusqu'à 192KHz</li><li>Voies 2 I2S2/I2S3:Support TX et RX, Résolution audio 16-32 bit, débit d'échantillonnage jusqu'à 192KHz </li></th>
        </tr>
        <tr>
            <th>SPDIF</th>
            <th>≤2</th>
            <th colspan="2"><li>Prise en charge du stockage audio de données 2x 16bit</li><li>Prise en charge de la sortie stéréo biphase</li></th>
        </tr>
        <tr>
            <th>PDM</th>
            <th>≤2</th>
            <th colspan="2"><li>Jusqu'à 8 canaux, résolution audio 16-24 bit, débit d'échantillonnage jusqu'à 192KHz</li><li>Support PDM master mode de réception</li></th>
        </tr>
        <tr>
            <th>Port réseau</th>
            <th>GMAC</th>
            <th>≤2</th>
            <th colspan="2"><li>2 GMACs, fournir RGMII / RMII interface</li><li>Prise en charge du taux de transfert de données 10/100/1000Mbps</li></th>
        </tr>
        <tr>
            <th rowspan="10">Interfaces de communication</th>
            <th>SDIO</th>
            <th>≤1</th>
            <th colspan="2"><li>Support SDIO3.0</li></th>
        </tr>
        <tr>
            <th>Hôte USB 2.0</th>
            <th>2</th>
            <th colspan="2"><li>Prise en charge des double voies USB2.0 Hôte</li></th>
        </tr>
        <tr>
            <th>SATA</th>
            <th>≤3</th>
            <th><li> 3 SATA3.0 contrôleurs, multiplexés avec PCIe2.0 et USB_HOST2 contrôleurs via PIPE PHY0/1/2</li><li> Prise en charge eSATA, jusqu'à taux de données 6Gbps</li></th>
            <th rowspan="3"><li>Support PIPE PHY0 Combo:SATA/PCIe2.1</li><li>Support PIPE PHY1 Combo:SATA/PCIe2.1</li><li>Prise en charge Combo PIPE PHY2 : SATA/PCIe2.1/USB3.1 Gen1</li></th>
        </tr>
        <tr>
            <th>USB3.1 Gen1</th>
            <th>≤3</th>
            <th><li>Les taux de données USB3.1 Gen1 jusqu'à 5Gbps</li><li>Doubles voies USB3.1 OTG, multiplexés avec DP TX (USB3OTG_0 et USB3OTG_1), USB3OTG_0 et USB3OTG_1 supportant USB Type-C et DP Alt</li><li>Une seule voie USB3.1 Hôte multiplexé avec PIPE PHY2 (USB3OTG_2)</li></th>
        </tr>
        <tr>
            <th>PCIe2.1</th>
            <th>≤3</th>
            <th><li>Chaque interface PCIe2.1 prend en charge la voie 1, jusqu'à la vitesse de données 5Gbps</li></th>
        </tr>
        <tr>
            <th>PCIe3.0</th>
            <th>≤4</th>
            <th colspan="2" ><li>Soutien RC et EP</li><li> Prise en charge jusqu'à 8Gbps taux de données par voie</li><li>Prise en charge des modes de combinaison 4: voies 1 x4, voies 2 x2, voies 4 x1, voies 1 x2 + voies 2 x1</li></th>
        </tr>
        <tr>
            <th>SPI</th>
            <th>≤5</th>
            <th colspan="2"><li>Le SoC peut être équipé de contrôleurs 5 SPI; SPI2 est réservé à la gestion de l'alimentation embarquée. D'autres contrôleurs nécessitent des connexions appropriées au multiplexage des broches et au support.</li><li>Chaque contrôleur prend en charge deux sorties sélection de puces</li><li>Support de master série, mode esclave série, configurable logiciel</li></th>
        </tr>
        <tr>
            <th>I2C</th>
            <th>≤9</th>
            <th colspan="2"><li>Le SoC peut être équipé de contrôleurs 9 I2C; I2C0 et I2C1 sont réservés à la gestion de l'alimentation embarquée. D'autres contrôleurs nécessitent des connexions appropriées au multiplexage des broches et au support.</li><li>Prise en charge des modes d'adresse 7-bit et 10-bit</li><li>Débit de données en mode standard jusqu'à 100k bits/s, jusqu'à 400k bits/s en mode rapide</li></th>
        </tr>
        <tr>
            <th>UART</th>
            <th>≤10</th>
            <th colspan="2"><li>Les FIFO 2 64bit intégrés peuvent être utilisés séparément pour les systèmes TX et RX</li><li>Prise en charge des données série 5-bit, 6-bit, 7-bit, 8-bit transmis et reçus, taux de baud jusqu'à 4Mbps</li><li>10 UARTs support automatique de contrôle de débit</li></th>
        </tr>
        <tr>
            <th>CAN</th>
            <th>≤3</th>
            <th colspan="2"><li>Prise en charge des canaux 3 CAN 2.0B</li><li>Prise en charge des cadres standard et étendus CAN transmet et reçoit</li></th>
        </tr>
        <tr>
            <th rowspan="3">Autres interfaces</th>
            <th>GPIO</th>
            <th>GPIOs</th>
            <th colspan="2"><li>La tension GPIO dépend du domaine d'alimentation d'E/S. VCCIO1 et VCCIO3 utilisent 1.8V dans cette conception; ne présumez pas que tous les GPIOs sont 3.3V. Correspondez à la tension logique du support à chaque domaine de broche et utilisez le déplacement de niveau au besoin.</li><li>Tous les GPIOs peuvent être utilisés pour générer des interruptions</li><li>Niveau de soutien déclenché et interruptions déclenchées par le bord</li><li>Prise en charge de la direction de traction configurable (déploiement faible et faible)</li></th>
        </tr>
        <tr>
            <th>ADC</th>
            <th>≤7</th>
            <th colspan="2"><li>Support 7 12bit entrée unique SAR-ADC, taux d'échantillonnage jusqu'à 1MS/s</li><li>SARADC_IN0 est utilisé pour la sélection en mode démarrage; SARADC_IN1 est marqué KEY/RECOVERY. Préservez leurs fonctions de démarrage/récupération lors de la conception de circuits externes.</li></th>
        </tr>
        <tr>
            <th>PWM</th>
            <th>≤16</th>
            <th colspan="2"><li>Jusqu'à 16 sur puce PWMs, mode de capture de prise en charge</li><li>PWM3, PWM7, PWM11, PWM15 sont optimisés pour les applications IR</li></th>
        </tr>
    </tbody>
</table>
</details>

:::info
informations   

Les quantités d'interface dans le tableau sont les valeurs théoriques maximales pour la conception matérielle ou CPU. 

La plupart des pins de fonction ont des relations multiplexées. Pour une configuration facile, veuillez vous référer à la **[Tableau de la fonction de la broche](#lm7-hardware-resources)** pour le LM7.

:::

### Réservations de bus à bord {#onboard-bus-reservations}

Lors de la conception d'un panneau de transport, réservez les bus RK3588 suivants pour les circuits de gestion de l'alimentation embarqués du module LM7:

| Bus | Utilisation à bord |
| --- | --- |
| I2C0 (M2) | Contrôle les régulateurs de puissance du CPU (RK860-2 / RK860-3). |
| I2C1 (M2) | Commande le régulateur d'alimentation NPU (RK860-2). |
| SPI2 (M2) | Se connecte au PCM RK806-1 via les signaux PMIC_SPI. |

Ces bus sont réservés au fonctionnement du module; ne pas réaffecter leurs contrôleurs ou le multiplexage d'épingles pour les périphériques de bord. La sélection d'un autre groupe mux (M0/M1/M2, etc.) ne crée pas de contrôleur indépendant.

Les autres interfaces UART, SPI et I2C doivent être sélectionnées en fonction des définitions de broches LM7 LGA, des connexions porte-carte et de la configuration du logiciel. Un contrôleur qui n'est pas réservé à bord n'est pas automatiquement disponible sur chaque groupe mux, et les interfaces multiplexées ne peuvent pas nécessairement fonctionner simultanément. UARTs peut également être assigné comme un chargeur de démarrage ou une console de débogage Linux.

**Note de documentation:** Les informations ci-dessus ont été vérifiées par rapport au schéma de module de base ArmSoM-LM7 V1.1 daté de 2023-12-26 (`ArmSoM-LM7_1V1_20231226 sch.pdf`) . Il s'agit d'un schéma interne de module de base, et non d'un schéma de tableau de bord W3. Il n'a pas été publié publiquement et n'est pas inclus dans le site Web public ou Google Drive téléchargements. Pour des questions spécifiques sur les rainures ou la conception du support, veuillez contacter [Support technique ArmSoM](mailto:fae@armsom.org).

### Kit de développement (W3)  {#development-kit-w3}

[Kit de développement ArmSoM-LM7 (ArmSoM-W3)](./armsom-w3)

### Interface matérielle (W3) {#hardware-interface-w3}
<details>
    <summary>
        Interface matérielle (W3)
    </summary>
    <img
  src="/img/lm/armsom-lm7-development-kit.jpg"
  alt="W3 Hardware Interface"
  className="session-details-live-video"/>
</details>


<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Ressources {#resources}

### Code source {#source-code}
<div class="cards">
<a href="https://github.com/ArmSoM/manifests" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>- Oui. </h2>
            <p>Construction d'un système Linux</p>
        </div>
    </div>
</a>
<a href="https://github.com/armbian/build" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Armbian </h2>
            <p>Cadre de construction Armbian Linux</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/rockchip-kernel" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📗</i>
        </div>
        <div class="content">
            <h2>Amande W3</h2>
            <p>Amélioration de Rockchip Linux</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/u-boot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>W3 uboot</h2>
            <p>ArmSoM/u-boot</p>
        </div>
    </div>
</a>

<a href="https://github.com/torvalds/linux/blob/master/arch/arm64/boot/dts/rockchip/rk3588-armsom-lm7.dtsi" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>LM7 linux principal ligne</h2>
            <p>torvalds linux</p>
        </div>
    </div>
</a>

<a href="/fr/advanced-manual/rknn-llm" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📕</i>
        </div>
        <div class="content">
            <h2>RKNN-LLM</h2>
            <p>Modèles AI pour puces Rockchip</p>
        </div>
    </div>
</a>
</div>

### Images officielles   {#official-images}

ArmSoM fournit les images système officielles suivantes. Sélectionnez le dossier de produit et la version d'image correspondant dans le lecteur partagé.

Les systèmes suivants ont été testés et vérifiés officiellement par ArmSoM:  

Lien de téléchargement:
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Lien Google Drive</span>
</a>

| logo  | Descriptif  | Télécharger|
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 pour LM7 (W3):** <br/>Images système Debian 12 (Bookworm). Ouvrez le dossier correspondant du produit dans le lecteur partagé; les versions disponibles et les variantes de bureau sont listées là. | [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS pour LM7 (W3):** <br/>Ubuntu 22.04 LTS (Jammy Jellyfish) images système. Sélectionnez l'image correspondante dans le dossier produit du lecteur partagé. | [Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **Android12 pour LM7 :** <br/>Android est un système d'exploitation open-source basé sur le noyau Linux, principalement utilisé pour les appareils mobiles, tablettes et montres intelligentes, entre autres. |[Dossier racine du lecteur Google](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |

#### Informations sur la publication {#release-information}

Consultez l'annonce de sortie officielle initiale de ArmSoM-W3 ici:  [Avis de publication du système pour ArmSoM-W3](http://forum.armsom.org/t/231115-system-release-notice-for-armsom-w3/139)

### Systèmes tiers   {#third-party-systems}

| logo  | Descriptif  | Télécharger|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian pour W3 :** <br/>  Armbian est un cadre de construction informatique qui permet aux utilisateurs de créer des images prêtes à utiliser avec des noyaux de travail dans des configurations d'espaces variables pour différents ordinateurs à carte unique. Il fournit diverses images pré-construire pour certaines cartes prises en charge. Ce sont généralement Debian ou Ubuntu aromatisés. | [image armbian](https://armbian.com/boards/armsom-w3) |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **ubuntu-rockchip pour W3 :** <br/> Ce projet vise à fournir une expérience Ubuntu par défaut pour les appareils Rockchip RK3588. Commencez dès aujourd'hui avec un serveur Ubuntu ou une image de bureau pour un environnement familier. | [ubuntu-rockchip](https://github.com/Joshua-Riek/ubuntu-rockchip/releases) |


### Ressources matérielles LM7  {#lm7-hardware-resources}

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Ressources matérielles LM7</span>
</a>

<br/>

<div class="cards">
    <a href="https://docs.google.com/spreadsheets/d/1hcwwZbGElfGMAEaGHhuznplZgvGaaYRy/edit?usp=drive_link&ouid=116290908759287485424&rtpof=true&sd=true" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>Table de fonction de la broche LM7</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Paquet LM7</h2>
        </div>
    </div>
</a>
</div>
<br/>

#### Trousse de développement (W3) Ressources {#development-kit-w3-resources}

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📦</i>
            </div>
            <div class="content">
                <h2>Schéma</h2>
                <p>fichiers sources (orcad)</p>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Pastilles du circuit imprimé</h2>
            <p>Fichiers sources PCB (PADS) </p>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>2D</h2>
            <p>Fichiers CAO 2D </p>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>SMD</h2>
            <p>composants Position Référence de W3</p>
        </div>
    </div>
</a>
</div>

### Remarque   {#note}

:::tip
 Il n'est pas recommandé d'utiliser le LM7 pour l'affichage 8K, car la sortie HDMI 8K permet de définir des exigences de routage très élevées qui sont pratiquement inatteignables avec une approche de conception de carte de base et de carte de base.  

Voici quelques conseils pour votre référence de conception:

1. Une carte en une seule pièce doit être adoptée.Veuillez noter qu'il n'y a pas de changement de couche sur l'ensemble du chemin de signalisation HDMI.  

2. Suivez strictement les directives de conception de référence matérielle pour le contrôle de l'impédance, l'appariement de la longueur des traces, etc.  

3. Le connecteur HDMI est nécessaire pour supporter le protocole HDMI 2.1 ,8K compatible.

:::

<span id="doc-section-5" className="armsom-section-anchor" />

## Certificat de produit {#product-certificate}

### CE / FCC / RoHS {#ce--fcc--rohs}

![armsom-lm7-ce-fc-rohs](/img/lm/armsom-lm7-ce-fc-rohs.webp)

<div className="armsom-image-caption">Armes de guerre</div>



## État des approvisionnements {#supply-statement}

ArmSoM-LM7 restera en production jusqu'au mois de janvier 2035.

## Acheter des échantillons  {#purchase-samples}
ArmSoM boutique en ligne : [https://www.armsom.org/product-page/lm7-development-kit](https://www.armsom.org/product-page/lm7-development-kit)
 
ArmSoM Boutique en ligne Aliexpress : [https://www.aliexpress.com/item/3256805435700769.html](https://www.aliexpress.com/item/3256805435700769.html) 

ArmSoM Boutique Taobao : [https://item.taobao.com/item.htm?id=714003739668](https://item.taobao.com/item.htm?id=714003739668)

OEM et ODM, veuillez contacter : sales@armsom.org

## Que disent les autres sur le W3 ? {#what-do-others-say-about-the-w3-}

- [Comparaison sbc](https://sbc.compare/69-armsom-w3-8gb): Comparaison des repères W3 sur sbc.comparer

## Annexe {#notes}

:::caution [Protection électrostatique]
1. Avant de manipuler l'appareil, assurez-vous de porter une sangle antistatique ou de prendre des mesures électrostatiques pour éviter les dommages au tableau de développement.
2. L'assemblage doit être effectué dans un environnement sans danger électrostatique, en évitant les opérations dans des conditions sèches et de faible humidité.
3. Lorsqu'il n'est pas utilisé, conserver le dispositif dans un sac antistatique et le conserver dans un environnement à basse humidité, contrôlé à la température appropriée, afin d'éviter une accumulation statique d'électricité.
4. Lors de la manipulation du dispositif, éviter les frictions ou les collisions pour empêcher la production d'électricité statique qui pourrait causer des dommages.
5. Lorsque vous maintenez l'appareil, essayez d'éviter tout contact direct avec les puces du tableau principal pour éviter les dommages statiques.
6. Ne pas brancher ou débrancher des fils ou d'autres dispositifs pendant que l'appareil fonctionne pour éviter les dommages causés par les surtensions électriques.
7. Lors de la connexion ou de la déconnexion des interfaces d'extension GPIO/MIPI, assurez-vous d'éteindre l'alimentation et de débrancher le câble d'alimentation pour éviter les dommages dus au courant électrique.

:::

:::danger [Gestion de la chaleur]

Sans mesures de refroidissement efficaces, la température de surface de la puce principale peut dépasser les degrés 60. Lors de la manipulation de l'appareil, évitez tout contact direct avec la SoC et les inducteurs de puissance environnants pour prévenir les brûlures. Veiller à ce que l'environnement soit bien ventilé pendant l'exploitation afin d'éviter une accumulation de chaleur localisée, ce qui pourrait entraîner une surchauffe. De plus, ne placez pas l'appareil dans la lumière directe du soleil. Il est recommandé de choisir entre les [ventilateur de refroidissement](./sige-active-cooling-kit), [Évier thermique](./sige-diy-case1), ou des kits de refroidissement tiers basés sur des conditions d'utilisation spécifiques pour assurer une performance de refroidissement optimale.

:::
