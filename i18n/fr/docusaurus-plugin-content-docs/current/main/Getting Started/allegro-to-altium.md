---
description: "Importer des fichiers PCB ArmSoM Allegro dans Altium Designer: prérequis BRD, conversion ALG, étapes d'importation et contrôles."
keywords: [ArmSoM, Allegro, Altium Designer, PCB, BRD, ALG]
image: /img/armsom-social-card.png
sidebar_label: "Allegro à Altium"
sidebar_position: 19
slug: /getting-start/allegro-to-altium
---

# Importer des fichiers Allegro PCB dans Altium Designer {#import-allegro-pcb-files-into-altium-designer}

ArmSoM fournit des conceptions de matériel Allegro. Télécharger le produit correspondant et la révision PCB à partir [Matériel](./1.cloud-disk.md)- Oui. Travaillez sur une copie; conservez l'original comme référence.

## Choisir un flux de travail {#choose-a-workflow}

| Fichiers / outils disponibles | Flux de travail |
| --- | --- |
| `.brd` + Allegro/Extracta sous licence | Convertissez localement ou sur un autre poste de travail Allegro |
| `.alg` + Altium | Importer le fichier ASCII directement |
| `.brd` + Altium seulement | Obtenir une `.alg` première conversion |

L'importation de PCB ne recrée pas le schéma à partir d'un PDF.

## Convertir si nécessaire {#convert-when-necessary}

Sur le poste de travail Allegro autorisé, mettre le tableau et Altium `System/Allegro2Altium.bat` dans un dossier de travail. Avant AD 26.1, inclure également la correspondance `AllegroExportViews.txt` et `AllegroPackageExportViews.txt`- Oui. Dans Command Prompt lance :

```bat
Allegro2Altium.bat "board.brd"
```

Copier le résultat `board.brd.alg` à la station de travail Altium. Vérifier `extract.log` sur échec. Extraka doit prendre en charge la version du fichier source; la documentation officielle de l'importateur énumère actuellement le support par Allegro 17.4. Voir [prérequis de conversion et dépannage](https://www.altium.com/documentation/knowledge-base/altium-designer/import-allegro-files-to-altium).

## Importation et réexamen {#import-and-review}

1. Activer l'importateur Allegro d'Altium.
2. Sélectionnez **Fichier → Importer un Assistant → Allegro Fichiers de conception**.
3. Ajouter `.alg`ou `.brd` lorsque Allegro sous licence est disponible localement.
4. Inclure `.DCFX` les contraintes si elles sont fournies; examiner la cartographie des couches et l'emplacement des sorties.
5. Terminer et inspecter les produits `.PcbDoc` et le journal de traduction.

Comparer les contours, les trous, les couches, les numéros de coussinets et les connexions critiques avec l'original. Avant la fabrication, examiner les contraintes et exécuter les vérifications de la conception-règle; ouvrir avec succès n'est pas la validation de fabrication.

Voir [Guide d'importation d'Altium](https://www.altium.com/documentation/altium-designer/design-tools-interfacing/allegro-import)- Oui. Ce workflow n'a pas été testé sur chaque conception de ArmSoM ; la compatibilité dépend des versions de fichiers et d'outils.
