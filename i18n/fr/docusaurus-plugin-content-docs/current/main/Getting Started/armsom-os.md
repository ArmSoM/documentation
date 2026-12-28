---
description: "Choisissez l’image ArmSoM OS adaptée à votre carte. Découvrez les éditions Debian 12 et Ubuntu 22.04 LTS, les outils de configuration des périphériques et des caméras, ainsi que les notes de version."
keywords: [ArmSoM OS, Images officielles, notes de version, Debian 12, Ubuntu 22.04 LTS, armsom-overlay, armsom-camera]
image: /img/armsom-social-card.png
sidebar_label: "Images et notes de version"
sidebar_position: 1
slug: /getting-start/armsom-os
toc_max_heading_level: 3
---

import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';

# Images officielles d’ArmSoM et notes de version

Chaque image officielle d’ArmSoM contient un système précompilé pour un modèle de carte précis. Téléchargez l’image qui correspond à votre carte et écrivez-la sur le support de stockage. Vous pourrez ensuite démarrer le système, configurer les périphériques et développer vos applications. ArmSoM prévoit de publier la première génération d’images ArmSoM OS en **décembre 2026**. Cette page recensera les mises à jour suivantes.

<nav className="armsom-doc-shortcuts" aria-label="Accès rapide aux rubriques"><a href="#choose">Choisir une image</a><a href="#tools">Périphériques et caméras</a><a href="#schedule">Calendrier</a><a href="#changelog">Notes de version</a></nav>

## Présentation d’ArmSoM OS {#armsom-os}

**ArmSoM OS** est un système Linux conçu pour les cartes de développement et les modules de calcul d’ArmSoM. Il intègre les pilotes propres à chaque carte, des composants multimédias et des outils courants. L’équipe ArmSoM utilise principalement le kit de développement [ArmSoM Linux SDK](../build_and_deploy/armsom-sdk.md) pour compiler et publier les images officielles.

Les images ArmSoM OS reposent actuellement surtout sur **Debian 12** et **Ubuntu 22.04 LTS**. Les deux versions permettent de configurer les périphériques dans le menu graphique d’`armsom-overlay`. La prise en charge de **Debian 13** et d’**Ubuntu 24.04 LTS** est prévue.

<figure className="armsom-doc-figure">
  <img src={useBaseUrl('/img/getting-started/armsom-os-desktop.webp')} alt="Bureau GNOME d’ArmSoM OS Debian 12 sur une carte SiGE5" width="1920" height="1080" style={{height: 'auto'}} />
  <figcaption>ArmSoM OS Debian 12 · Bureau GNOME · SiGE5</figcaption>
</figure>

### Choisir et télécharger une image {#choose}

Dans la [documentation des produits](../products.md), sélectionnez le modèle de votre carte, puis ouvrez « Ressources → Image officielle ». Si vous utilisez un module de calcul, vérifiez aussi le modèle de la carte porteuse. Choisissez la version du système en fonction des paquets dont dépend votre projet. Le nom de code de la distribution figure dans le nom du fichier.

| Version du système | Nom de code | armsom-overlay |
| --- | :---: | :---: |
| **ArmSoM OS Debian 12** | `bookworm` | Configuration graphique disponible |
| **ArmSoM OS Ubuntu 22.04 LTS** | `jammy` | Configuration graphique disponible |

- **Édition de bureau (GNOME / XFCE)** pour utiliser des applications graphiques avec un écran. Si vous souhaitez changer de mode de capture dans Cheese ou guvcview, choisissez l’édition de bureau d’ArmSoM OS Debian 12.
- **Édition en ligne de commande (Server / CLI)** pour administrer la carte via SSH, déployer des services en arrière-plan ou collecter les données d’une caméra.

Le [dossier de téléchargement du produit](./1.cloud-disk.md#doc-section-1) indique les systèmes et environnements de bureau disponibles pour chaque carte. Après le téléchargement, vérifiez le [nom du fichier image](./1.cloud-disk.md#doc-section-4), puis suivez les guides pour [écrire l’image](./2.flash-img.md) et [vous connecter pour la première fois](./4.board-startup.md).

### Configuration des périphériques et utilisation des caméras {#tools}

Exécutez `sudo armsom-overlay` depuis un terminal du bureau, une session SSH ou une console série pour ouvrir le menu graphique. Ce menu est également disponible dans l’édition Server. Les interfaces et périphériques proposés dépendent du modèle de carte.

<div className="cards">
  <Link className="card card-link" to="/advanced-manual/overlay#menu-config">
    <img src={useBaseUrl('/img/getting-started/armsom-overlay-menu.webp')} alt="Menu de configuration des périphériques d’armsom-overlay sur un CM5" width="1575" height="836" loading="lazy" style={{width: '100%', height: 'auto', aspectRatio: '16 / 9', objectFit: 'contain', borderRadius: '6px'}} />
    <strong style={{margin: '0.75rem 0 0.35rem'}}>armsom-overlay · Périphériques</strong>
    <p>Dans le menu du terminal, sélectionnez une caméra, un écran ou les fonctions du connecteur à 40 broches. Enregistrez vos choix et redémarrez la carte pour les appliquer.</p>
    <span className="preview-text-link">Configurer les périphériques →</span>
  </Link>
  <Link className="card card-link" to="/advanced-manual/armsom-camera">
    <img src={useBaseUrl('/img/advanced_manual/armsom-camera/cheese-fullscreen.webp')} alt="Aperçu de la caméra dans Cheese sur le bureau Debian 12 d’un CM7S" width="1152" height="632" loading="lazy" style={{width: '100%', height: 'auto', aspectRatio: '16 / 9', objectFit: 'contain', borderRadius: '6px'}} />
    <strong style={{margin: '0.75rem 0 0.35rem'}}>armsom-camera · Caméras</strong>
    <p>Sélectionnez une caméra, changez de mode, prenez des photos et enregistrez des vidéos en ligne de commande. L’illustration montre l’aperçu dans Cheese sous Debian 12.</p>
    <span className="preview-text-link">Consulter le guide des caméras →</span>
  </Link>
</div>

Pour utiliser une caméra MIPI, sélectionnez l’interface et le module correspondants dans le menu, enregistrez vos choix et redémarrez la carte. Sur les cartes RK3576, RK3588 et RK3588S équipées des composants logiciels de la caméra, la commande [`armsom-camera list`](../Advanced%20Manual/2.armsom-camera.md#server-list) affiche les caméras détectées, les résolutions et les fréquences d’images disponibles.

## Calendrier de publication {#schedule}

À partir de **décembre 2026**, ArmSoM prévoit de publier ses images officielles par génération. Après chaque mise à jour, cette page indiquera les cartes prises en charge, les nouveautés, les correctifs, les problèmes connus et la procédure de mise à niveau. La version la plus récente figurera en tête de liste.

- **Versions majeures** — ArmSoM prévoit une version majeure par an. La première génération commence avec la **V1.0** et la suivante avec la **V2.0**.
- **Versions mineures** — Des mises à jour telles que la **V1.1** ou la **V1.2** pourront paraître en cours d’année selon les besoins, pour prendre en charge de nouveaux équipements, améliorer les outils ou corriger des anomalies.

Le numéro de version de l’image est indépendant de celui de la distribution Linux. Ainsi, les premières images d’ArmSoM OS Debian 12 et d’ArmSoM OS Ubuntu 22.04 LTS porteront toutes deux le numéro **V1.0**.

## Notes de version des images {#changelog}

### V1.0 · Première génération d’images officielles {#v1-0}

**Publication prévue en décembre 2026**

| Rubrique | Contenu prévu pour la première version |
| --- | --- |
| Systèmes de base | ArmSoM OS Debian 12 et ArmSoM OS Ubuntu 22.04 LTS |
| Périphériques | L’outil intégré [armsom-overlay](./14.overlay.md#menu-config) permet de configurer les périphériques depuis un terminal du bureau, une session SSH ou une console série, sans modifier manuellement les fichiers de démarrage. |
| Caméras | L’outil intégré [armsom-camera](../Advanced%20Manual/2.armsom-camera.md#server-cli) permet de prendre des photos et d’enregistrer des vidéos sans écran. |
| Développement et personnalisation | Le kit [ArmSoM Linux SDK](../build_and_deploy/armsom-sdk.md) permet de personnaliser le noyau, l’arborescence matérielle (Device Tree) et le système de fichiers racine. |

Lors de la publication, nous préciserons les cartes prises en charge, les versions du noyau correspondantes et la procédure de mise à niveau. Pour installer le système dès maintenant, téléchargez l’image de votre carte dans le [dossier ArmSoM sur Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56?usp=drive_link).
