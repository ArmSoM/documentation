---
title: "ArmSoM Kit de refroidissement actif"
description: "ArmSoM kits de refroidissement actif pour AIM7, CM5/CM7S, Sige6 et Sige1/3/5/7, avec photos, spécifications du ventilateur, instructions d'installation et dessins mécaniques."
keywords: [ArmSoM, cooling, heatsink, fan, AIM7, CM5, CM7S, Sige6, Sige1, Sige3, Sige5, Sige7]
image: /img/accessories/sige-active-cooling-fan-real.png
sidebar_label: "ArmSoM Kit de refroidissement actif"
sidebar_position: 16
slug: /sige-active-cooling-kit
toc_max_heading_level: 4
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM Kit de refroidissement actif {#armsom-active-cooling-kit}

<nav className="armsom-doc-shortcuts" aria-label="Section navigation"><a href="#product-introduction">Présentation</a><a href="#photos">Vues du produit</a><a href="#selection">Sélection</a><a href="#fd3007">Ventilateur axial FD3007</a><a href="#3505s-cooling-fan">3505S Spécifications du ventilateur</a><a href="#installation">Mise en place</a><a href="#drawings">Dessins</a><a href="#product-certificates">Certificats</a><a href="#purchase">Achats</a></nav>

<span id="introduction" />

## 1. Introduction {#product-introduction}

ArmSoM kits de refroidissement actif combinent un **dissipateur thermique à ailettes avec ventilateur**. La base transfère la chaleur de la puce aux ailettes, tandis que le flux d'air évacue la chaleur lors de charges de travail soutenues telles que la compilation, l'inférence IA et le traitement multimédia.

Quatre variantes correspondent **AIM7, CM5/CM7S, Sige6 et Sige1/3/5/7**. Vérifiez le modèle de carte, les trous de montage, la zone de contact thermique et le connecteur d'alimentation du ventilateur lors de la sélection d'un kit.

## 2. Vues du produit {#photos}

Cliquez sur une photo pour ouvrir l'image plus grande. La face avant montre le ventilateur, les ailettes et le câble ; l'arrière montre les points de montage et la base de contact thermique.

### 2.1 AIM7 Variante {#aim7}

Pour [ArmSoM AIM7](/fr/armsom-aim7).

<div className="armsom-heatsink-views">
  <figure className="armsom-doc-figure">
    <a href="/img/accessories/heatsinks/aim7-front.webp" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/heatsinks/aim7-front-optimized.webp')} alt="AIM7 variant · Front" loading="lazy" /></a>
    <figcaption>Variante AIM7 · Avant</figcaption>
  </figure>
  <figure className="armsom-doc-figure">
    <a href="/img/accessories/heatsinks/aim7-back.webp" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/heatsinks/aim7-back-optimized.webp')} alt="AIM7 variant · Rear" loading="lazy" /></a>
    <figcaption>Variante AIM7 · Arrière</figcaption>
  </figure>
</div>

### 2.2 CM5/CM7S Variante {#cm5-cm7s}

Pour [ArmSoM CM5](/fr/armsom-cm5) et [ArmSoM CM7S](/fr/armsom-cm7s). Les deux modules utilisent cette variante de dissipateur thermique.

<div className="armsom-heatsink-views">
  <figure className="armsom-doc-figure">
    <a href="/img/accessories/heatsinks/cm5-cm7s-front.webp" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/heatsinks/cm5-cm7s-front-optimized.webp')} alt="CM5/CM7S variant · Front" loading="lazy" /></a>
    <figcaption>Variante CM5/CM7S · Avant</figcaption>
  </figure>
  <figure className="armsom-doc-figure">
    <a href="/img/accessories/heatsinks/cm5-cm7s-back.webp" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/heatsinks/cm5-cm7s-back-optimized.webp')} alt="CM5/CM7S variant · Rear" loading="lazy" /></a>
    <figcaption>Variante CM5/CM7S · Arrière</figcaption>
  </figure>
</div>

### 2.3 Sige6 Variante {#sige6}

Pour [ArmSoM Sige6](/fr/armsom-sige6).

<div className="armsom-heatsink-views">
  <figure className="armsom-doc-figure">
    <a href="/img/accessories/heatsinks/sige6-front.webp" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/heatsinks/sige6-front-optimized.webp')} alt="Sige6 variant · Front" loading="lazy" /></a>
    <figcaption>Variante Sige6 · Avant</figcaption>
  </figure>
  <figure className="armsom-doc-figure">
    <a href="/img/accessories/heatsinks/sige6-back.webp" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/heatsinks/sige6-back-optimized.webp')} alt="Sige6 variant · Rear" loading="lazy" /></a>
    <figcaption>Variante Sige6 · Arrière</figcaption>
  </figure>
</div>

<span id="doc-section-1" />

### 2.4 Sige1/3/5/7 Variant {#sige-blower}

<span id="heatsink" />

<figure className="armsom-doc-figure">
  <a href="/img/accessories/sige-active-cooling-fan-real.png" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/sige-active-cooling-fan-real.png')} alt="Sige1/3/5/7 active cooling kit" /></a>
  <figcaption>Variante Sige1/3/5/7 · Dissipateur thermique et ventilateur</figcaption>
</figure>

<span id="doc-section-2" />

## 3. Sélection et spécifications {#selection}

| Variante | Produits compatibles | Identification visuelle | Fichiers mécaniques |
| --- | --- | --- | --- |
| [AIM7](#aim7) | [AIM7](/fr/armsom-aim7) | Languettes de montage en forme, avec le ventilateur d'un côté des ailettes | [Google Drive](https://drive.google.com/drive/u/0/folders/1sO1_SrbboHyNxpYsITvem3Aa-vut6lm5) |
| [CM5/CM7S](#cm5-cm7s) | [CM5](/fr/armsom-cm5), [CM7S](/fr/armsom-cm7s) | Corps rectangulaire avec trous de montage aux quatre coins | [Google Drive](https://drive.google.com/drive/u/0/folders/1sO1_SrbboHyNxpYsITvem3Aa-vut6lm5) |
| [Sige6](#sige6) | [Sige6](/fr/armsom-sige6) | Contour asymétrique avec pattes de montage étendues | [Google Drive](https://drive.google.com/drive/u/0/folders/1sO1_SrbboHyNxpYsITvem3Aa-vut6lm5) |
| [Sige1/3/5/7](#sige-blower) | [Sige1](/fr/armsom-sige1), [Sige3](/fr/armsom-sige3), [Sige5](/fr/armsom-sige5), [Sige7](/fr/armsom-sige7) | Dissipateur thermique allongé avec un ventilateur 3505S | Dessin mécanique et vidéo d'assemblage |

<figure className="armsom-doc-figure">
  <a href="/img/accessories/heatsinks/compatibility.png" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/heatsinks/compatibility.png')} alt="Heatsink outlines, from left to right: AIM7, CM5/CM7S and Sige6" /></a>
  <figcaption>Gauche : AIM7. Centre : CM5/CM7S. À droite : Sige6. Utilisez ces schémas pour identifier les variantes ; se référer aux dossiers mécaniques pour les dimensions.</figcaption>
</figure>

:::tip
 Sélection d'une variante
AIM7, CM5 et CM7S sont des modules de calcul. Vérifiez également l'espace libre sur la carte support et à l'intérieur du boîtier. Les trous de montage correspondants n'impliquent pas les brochages des connecteurs de ventilateur correspondants ; consulter la documentation du produit concerné avant le câblage.

:::

Le dissipateur thermique Sige1/3/5/7 pèse 30 g. Il est fabriqué en aluminium AL6063-T5 avec une finition sablée et anodisée noir brillant.

<figure className="armsom-doc-figure">
  <a href="/img/accessories/sige-heatsink.png" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/sige-heatsink.png')} alt="Sige1/3/5/7 heatsink mechanical drawing" /></a>
  <figcaption>Variante Sige1/3/5/7 · Contour et dimensions</figcaption>
</figure>

<span id="compatibility" />

Utilisez les épaisseurs de tampon thermique suivantes pour la variante Sige1/3/5/7. Pour les autres variantes, sélectionnez un plot adapté à l'espace de contact réel.

| Conseil | Épaisseur du coussin thermique |
| --- | --- |
| Sige1, Sige3, Sige5 | 2 mm |
| Sige7 | 1 mm |

:::tip
 Compatibilité des boîtiers
Le kit de refroidissement Sige1/3/5/7 et le Sige DIY Case 1 ne peuvent pas être installés ensemble.

:::

### 3.1 Spécifications du ventilateur axial FD3007 {#fd3007}

Les kits AIM7, CM5/CM7S et Sige6 utilisent un dissipateur thermique à ailettes noires et un ventilateur axial. L'échantillon de ventilateur est étiqueté **FD03007S05H, 5 V CC, 0.2 A**. Les dessins FD3007 du fabricant montrent deux variantes de connecteurs avec les mêmes dimensions de ventilateur et le même schéma de montage.

| Article | Spécification pour les deux variantes |
| --- | --- |
| Dimensions du ventilateur | Longueur et largeur chacune 30.0 ± 0.3 mm, épaisseur 7.7 ± 0.3 mm |
| Espacement des trous de montage | 24.0 ± 0.2 mm centre à centre dans les deux sens |
| Trous de montage | Quatre positions, chacune marquée Ø3.3 ± 0.15 mm et Ø4.7 ± 0.15 mm sur le dessin |
| Pistes | UL10064, 32 AWG, 50 ± 5 mm longue |
| Pas de connecteur | 0.8 mm |

Choisissez la rangée qui correspond au nombre de broches sur la fiche de votre ventilateur. Les numéros de broches suivent les dessins du fabricant de la fiche du ventilateur.

| Prise de ventilateur | Épinglez 1 | Épinglez 2 | Épinglez 3 |
| --- | --- | --- | --- |
| 2-pin (2P) | Rouge, alimentation positive | Noir, alimentation négative | — |
| 3-pin (3P) | Rouge, alimentation positive | Noir, alimentation négative | Bleu, entrée de contrôle de vitesse PWM |

Vérifiez le brochage de l'en-tête FAN sur la carte ou le support avant de connecter le ventilateur. Par exemple, l'en-tête J19 de la broche 2 sur Sige6 V1.0 contrôle la vitesse en commutant le fil d'alimentation négatif du ventilateur. [Guide d'en-tête de ventilateur](/fr/interface-usage/fan)

<figure className="armsom-doc-figure" style={{maxWidth: 600}}>
  <img src={useBaseUrl('/img/accessories/heatsinks/fd3007-fan-dimensions.webp')} alt="Front and side views of the FD3007 fan showing mounting-hole spacing and the 2-pin plug wiring" loading="lazy" />
  <figcaption>Dessin dimensionnel du fabricant FD3007 (mm), montrant la version à 2 broches.</figcaption>
</figure>

<span id="doc-section-3" />

### 3.2 3505S Spécifications du ventilateur {#3505s-cooling-fan}

Le kit Sige1/3/5/7 utilise le ventilateur 3505S.

<figure className="armsom-doc-figure">
  <a href="/img/accessories/sige-active-cooling-fan.png" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/sige-active-cooling-fan.png')} alt="sige-active-cooling-fan" /></a>
  <figcaption>3505S dessin du ventilateur</figcaption>
</figure>

#### 3.2.1 Spécifications détaillées {#detailed-specifications}

| **ITEM**                            | **Spécification/condition**                             |
|-------------------------------------|---------------------------------------------------------|
| **Type de roulement**                    | Hydraulique                                               |
| **Tension nominale**                  | DC 5V                                                   |
| **Tension nominale**                   | 2.5~5.5 VDC                                             |
| **Tension de démarrage**                | 2.5 VDC (Temp 25°C)                                     |
| **Courant nominal**                   | 310 mA (Maximum 340 mA)                                    |
| **Vitesse nominale**                     | 10000 tr/min ±10%                                         |
| **Débit d'air**                        | 2.0 CFM (Min 1.80 CFM)                                |
|                                     | 0.056 m³/MIN (Min 0.051 m³/MIN)                         |
| **Pression statique**                 | 26.75 mm-H2O (Min 21.67 mm-H2O)                         |
|                                     | 1.05 pouce-H2O (Min 0.85 pouce-H2O)                       |
| **Niveau de bruit**                     | 54 dB(A) (Max. 56.5 dB(A))                               |
| **Type de protection**                 |                                                         |
| **Résistance protégée**            | YES                                                     |
| **Protection de connexion inversée**      | YES                                                     |
| **Démarrage automatique**                      | NO                                                      |
| **Sortie tachymètre**               | NO                                                      |
| **Sortie d'alarme du rotor de verrouillage**         | NO                                                      |
| **Modulation de largeur d'impulsion**          | YES                                                     |
| **Retour de signal**                 | YES                                                     |
| **Vitesse thermique contrôlée**        | NO                                                      |
| **Type de câble de connexion**            | UL10064 AWG#32, 105±5mm à l'extérieur du cadre, rouge (positif), noir (négatif), bleu (PWM contrôle de vitesse) |
| **Logement**                         | JST 04SUR-32S OU ÉQUIVALENT (Bleu, Noir, Rouge)         |
| **Étiquette**                           | DC5V-0.45A                                              |
| **Borne à broches**                    | NO                                                      |

Source : 3505Spécification d'approbation du ventilateur V1.0 (2024-08-02). Il répertorie séparément le courant nominal de 310mA (340mA maximum) et une étiquette DC5V-0.45A. Le courant nominal est mesuré après trois minutes de fonctionnement continu à la tension nominale ; ce sont des entrées distinctes. Le fournisseur appelle le fil bleu un fil de commande PWM, mais la compatibilité avec un interrupteur côté bas de la carte doit être vérifiée pour la partie ventilateur et le support ; ne le câblez pas uniquement par couleur.

#### 3.2.2 Durée de vie moyenne {#average-lifespan}

Après un fonctionnement continu à une température constante spécifiée, la durée de vie moyenne peut être estimée si 90 % des unités sont toujours opérationnelles après les tests.

| **Palier à manchon** | **Température d'essai** | **Durée du test (heures)** |
|--------------------|-----------------------|------------------------|
| Hydraumatique        | 25°C                  | 33,000                 |
| Hydraumatique        | 40°C                  | 25,000                 |
| Hydraumatique        | 60°C                  | 20,000                 |

#### 3.2.3 Courbes de pression statique et de débit d'air du ventilateur {#fan-static-pressure-and-airflow-curves}

| NO | Cycle de service | Vitesse (RPM) | Courant (mA) | Pression (mm-H2O) | Débit d'air (CFM) | SPL (dB(A)) à 0.1m |
|----|------------|-------------|--------------|------------------|----------------|---------------------|
| 1  | 100%       | 10,000      | 310          | 26.75            | 2.0            | 54                  |

<figure className="armsom-doc-figure">
  <a href="/img/accessories/cooling-kit-air-flow.png" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/cooling-kit-air-flow.png')} alt="cooling-kit-air-flow" /></a>
  <figcaption>Courbes de pression statique et de débit d'air 3505S</figcaption>
</figure>

#### 3.2.4 Autres paramètres {#other-parameters}

- Température de fonctionnement : fonctionnement normal entre -10°C et 50°C
- Température de stockage : Après un stockage entre -20°C et 40°C pendant 500 heures et une période de récupération de 24 heures à température ambiante, toutes les fonctions fonctionnent normalement.
- Humidité : 95% HR. Après 96 heures de tests d'humidité à 40±2°C selon la norme MiL-STD-202F 103B, les mesures de résistance et de résistance d'isolation répondent aux exigences 8.0.
- Modèle de fil FIL : UL10064 AWG#32, longueur du fil externe 105±5mm
    - PIN 1 : Fil bleu (BLUE WIRED) --- (PWM)
    - PIN 2 : Fil noir (FIL NOIR) --- (-)
    - PIN 3 : Fil rouge (FIL ROUGE) --- (+)

<span id="doc-section-5" />

## 4. Installation et utilisation {#installation}

1. Arrêtez et débranchez l’alimentation. Alignez le dissipateur thermique avec les trous de montage et vérifiez qu'il est dégagé des connecteurs et des composants à proximité.
2. Placez un tampon thermique adapté à l'espace de contact entre la puce et la base du dissipateur thermique. Retirez son film protecteur avant le montage.
3. Utiliser des fixations adaptées aux trous et à la hauteur de montage en serrant uniformément. Vérifiez le contact thermique, assurez-vous que la carte n'est pas pliée et gardez le câble éloigné des pales du ventilateur.
4. Vérifiez la tension et le brochage de l'interface FAN de la carte ou du support, connectez le ventilateur, puis rétablissez l'alimentation.
5. Exécutez votre application et vérifiez le fonctionnement du ventilateur, le débit d'air et la température de la puce. Avec des images à température contrôlée, le ventilateur peut s'arrêter à basse température.

:::warning
 Câblage et montage
Coupez l’alimentation avant l’installation ou débranchez le ventilateur. N'identifiez pas l'alimentation, GND ou PWM uniquement par la couleur du fil, et ne forcez pas les connecteurs incompatibles. Des vis trop longues ou une épaisseur de tampon thermique inadaptée peuvent provoquer des interférences, une flexion de la carte ou un mauvais contact.

:::

Pour les emplacements des connecteurs et les méthodes de contrôle, consultez le [AIM7](/fr/armsom-aim7), [CM5](/fr/armsom-cm5), [CM7S](/fr/armsom-cm7s) et [Sige6](/fr/armsom-sige6) les guides de produits et les [guide de l'interface du ventilateur](/fr/interface-usage/fan).

<span id="assembly-instructions" />

Pour la variante Sige1/3/5/7, voir le [ArmSoM vidéo de montage](https://www.youtube.com/watch?v=azB0MyI7scE).

<span id="documents" />

<span id="doc-section-4" />

## 5. Dessins mécaniques {#drawings}

| Variante | Documenter | Disponibilité |
| --- | --- | --- |
| AIM7 | ArmSoM-AIM7 dissipateur thermique | [Google Drive](https://drive.google.com/drive/u/0/folders/1sO1_SrbboHyNxpYsITvem3Aa-vut6lm5) |
| CM5/CM7S | ArmSoM-CM5 / ArmSoM-CM7S dissipateur thermique | [Google Drive](https://drive.google.com/drive/u/0/folders/1sO1_SrbboHyNxpYsITvem3Aa-vut6lm5) |
| Sige6 | ArmSoM-Sige6 dissipateur thermique | [Google Drive](https://drive.google.com/drive/u/0/folders/1sO1_SrbboHyNxpYsITvem3Aa-vut6lm5) |
| Sige1/3/5/7 | [Téléchargez le dessin mécanique](https://drive.google.com/file/d/1DQ92d9owV1JzpOhPE3L9g2yUZR8_7SDt/view?usp=drive_link) | Google Drive |

Les documents mécaniques AIM7, CM5/CM7S et Sige6 partagent un dossier Google Drive. Sélectionnez le dessin de votre modèle de carte.

<span id="doc-section-6" />

## 6. Certificats de produits {#product-certificates}

La documentation du certificat ci-dessous s'applique à la variante Sige1/3/5/7.

### 6.1CE/FCC/RoHS {#ce--fcc--rohs}

<figure className="armsom-doc-figure">
  <a href="/img/accessories/sige-cooling-ce-fc-rohs.webp" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/sige-cooling-ce-fc-rohs.webp')} alt="sige-cooling-ce-fc-rohs" /></a>
  <figcaption>Sige1/3/5/7 · CE/FCC/RoHS</figcaption>
</figure>

## 7. Achats et demandes de renseignements {#purchase}

<span id="purchase-samples" />

Le **Variante Sige1/3/5/7** est disponible dans les magasins suivants. Confirmez le modèle de carte et le tampon thermique correspondant lors de la commande.

| Magasin | Lien produit |
| --- | --- |
| ArmSoM boutique en ligne | [Kit de refroidissement actif Sige](https://www.armsom.org/product-page/sige-active-cooling-kit) |
| ArmSoM boutique AliExpress | [Achetez le kit de refroidissement](https://aliexpress.com/item/3256807357737339.html) |
| ArmSoMmagasin Taobao | [Achetez le kit de refroidissement](https://item.taobao.com/item.htm?id=824930133991) |

Pour **Variantes AIM7, CM5/CM7S et Sige6**, échantillons, tampons thermiques et fixations correspondants, commandes en volume, documentation OEM/ODM ou mécanique, contact [sales@armsom.org](mailto:sales@armsom.org). Spécifiez le modèle de carte, la carte de support, le boîtier et la quantité afin que la configuration correspondante puisse être confirmée.
