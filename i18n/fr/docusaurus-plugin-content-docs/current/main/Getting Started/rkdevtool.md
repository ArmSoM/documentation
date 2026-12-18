---
description: "Installer le micrologiciel ou mettre à jour une partition sous Windows"
keywords: [ArmSoM, Rockchip, RKDevTool, Maskrom, Loader, eMMC, update.img, écriture de partition]
image: /img/armsom-social-card.png
sidebar_label: "Guide de RKDevTool"
sidebar_position: 18.5
slug: /getting-start/rkdevtool
---

# Guide de RKDevTool

RKDevTool est l’utilitaire de programmation de Rockchip pour Windows. Si vous avez le fichier `update.img` de votre carte ArmSoM, [connectez la carte](#connect) puis [installez le micrologiciel sur l’eMMC](#upgrade). Une fois le système démarré, l’installation est terminée.

<nav className="armsom-doc-shortcuts" aria-label="Accès rapide aux sections"><a href="#connect">Connecter la carte</a><a href="#upgrade">1.6 Installer le micrologiciel complet</a><a href="#partition">Mettre à jour une partition</a><a href="#advanced">Fonctions courantes</a><a href="#troubleshooting">Dépannage</a></nav>

Plusieurs formats d’image portent l’extension `.img`. Consultez les instructions du dossier de téléchargement pour choisir la méthode adaptée.

| Fichier téléchargé | Méthode |
| --- | --- |
| Micrologiciel complet au format Rockchip, par exemple `update.img` | Ouvrez **Upgrade Firmware** pour [installer le micrologiciel sur l’eMMC](#upgrade). |
| Image d’une seule partition, par exemple `boot.img` ou `uboot.img` | Ouvrez **Download Image** pour [mettre à jour uniquement la partition voulue](#partition) avec la table de partitions correspondante. |
| Image disque brute, comme certaines images Armbian ou OpenWrt | Suivez la procédure pour les images brutes du [guide d’écriture des images système](./2.flash-img.md). Renommer le fichier en `update.img` ne change pas son format. |

:::caution Sauvegardez vos données
L’écriture écrase les données du support cible. Vérifiez le modèle de la carte, sa révision matérielle et le support choisi. Sauvegardez vos fichiers importants. Laissez l’alimentation et le câble USB branchés pendant l’écriture et la vérification.
:::

## Connecter la carte {#connect}

1. Repérez votre modèle sur la [page des ressources ArmSoM](./1.cloud-disk.md). Téléchargez RKDevTool, le programme d’installation du pilote Rockchip (DriverAssistant) et l’image système. Décompressez chaque archive.
2. À la première connexion, lancez `DriverInstall.exe` dans le dossier de DriverAssistant et cliquez sur **Install Driver**. Une fois le pilote installé, ouvrez `RKDevTool.exe`.
3. Coupez l’alimentation de la carte. Consultez le [guide Sige](./sige-family-started.md), le [guide AIM](./aim-family-started.md) ou la documentation de votre modèle pour repérer le port **USB OTG** et le bouton de récupération. Préparez un câble USB de données.
4. Respectez l’ordre de branchement et de mise sous tension de votre modèle. Sur une carte à alimentation séparée, on relie généralement le port OTG directement à l’ordinateur, puis on maintient **Recovery** ou **Maskrom** enfoncé pendant la mise sous tension. Relâchez le bouton dès que RKDevTool détecte la carte.

| État en bas de la fenêtre | Suite de la procédure |
| --- | --- |
| Found One LOADER Device | Le chargeur d’amorçage fonctionne. Vous pouvez installer le micrologiciel complet ou mettre à jour une seule partition. |
| Found One MASKROM Device | C’est courant si la mémoire est vierge ou si le chargeur est endommagé. Vous pouvez installer directement le micrologiciel complet. Pour écrire une seule partition, commencez par [charger le programme de démarrage en mémoire](#load-boot). |
| No Devices Found | [Vérifiez le pilote, les branchements et l’ordre de mise sous tension](#troubleshooting). Attendez que la carte soit détectée avant de poursuivre. |

Si plusieurs cartes sont connectées, sélectionnez la carte cible dans la liste en bas à droite. Pour un premier essai, branchez une seule carte.

## 1. Fonctions courantes {#advanced}

Choisissez uniquement la procédure qui correspond à votre besoin. Pour installer `update.img`, allez directement à la [section 1.6](#upgrade). Les douze opérations sont indépendantes.

### 1.1 Créer une configuration d’écriture {#import-config}

1. Dans l’onglet **DL Image** ou **Download Image**, faites un clic droit dans le tableau et sélectionnez **Load Config**.
2. Pour une table de partitions, choisissez le type `ParameterFile (*.txt)` et ouvrez le fichier `parameter.txt` correspondant. Pour une configuration enregistrée, choisissez `ConfigFile (*.cfg)` et ouvrez le fichier voulu.
3. Avec `parameter.txt`, RKDevTool crée automatiquement les lignes à partir de la table de partitions. Vérifiez leurs adresses et leurs tailles. Sélectionnez une ligne inutile et choisissez **Del Item** dans le menu contextuel pour la retirer de la configuration.
4. Cliquez sur **…** à droite de chaque ligne à utiliser et choisissez le fichier correspondant. Si plusieurs supports sont disponibles, indiquez la cible dans **Storage**.
5. Vérifiez les chemins et les cases cochées. Faites un clic droit et choisissez **Export Config** pour enregistrer les réglages dans un fichier `.cfg`.
6. Pour charger cette configuration au démarrage, indiquez le chemin du fichier `.cfg` dans le paramètre `DEFAULT_IMAGE_CONFIG` du fichier `config.ini` situé dans le dossier de RKDevTool.

### 1.2 Charger le code Boot en mémoire vive {#load-boot}

En mode MASKROM, le code Boot permet à la carte d’exécuter les opérations de programmation. `LoaderToDDR` le charge uniquement en mémoire vive, sans modifier le support de stockage. Ouvrez **Download Image**. Pour une mise à jour de partition en mode LOADER, passez directement à la [section 1.4](#partition).

1. Dans la première ligne de la colonne **Name**, double-cliquez sur `Loader` et sélectionnez `LoaderToDDR` dans la liste.
2. Cliquez sur **…** à droite de cette ligne. Sélectionnez le chargeur adapté à la carte et à sa configuration mémoire, par exemple `MiniLoaderAll.bin`.
3. Cochez uniquement la ligne `LoaderToDDR`, puis cliquez sur **Run**. Décochez cette ligne dès que le journal confirme la réussite du transfert.

### 1.3 Écrire le chargeur d’amorçage sur le support {#write-loader}

:::caution Écriture permanente
Réservez cette procédure à la mise à jour du chargeur lui-même. En mode **MASKROM** ou **LOADER**, ouvrez **Download Image**. L’exécution de `Loader` crée un IDBlock et l’écrit sur le support de la carte.
:::

1. Dans la première ligne de la colonne **Name**, double-cliquez sur `Loader` et sélectionnez `Loader` dans la liste.
2. Cliquez sur **…** à droite de cette ligne. Sélectionnez le chargeur adapté à la carte et à sa configuration mémoire, par exemple `MiniLoaderAll.bin`.
3. Vérifiez le support cible, cochez uniquement `Loader` et cliquez sur **Run**. Attendez la confirmation dans le journal avant de redémarrer.

### 1.4 Mettre à jour une partition {#partition}

Si vous avez modifié uniquement le noyau et conservé le même partitionnement, vous pouvez écrire `boot.img` seul. Préparez l’image de la partition et la table `parameter.txt` ou le fichier de configuration `.cfg` correspondant au système installé.

1. Dans **Download Image**, [importez la table de partitions](#import-config) si nécessaire. Vérifiez les adresses et les tailles. En mode MASKROM, [chargez le code Boot](#load-boot) si ce n’est pas déjà fait.
2. Décochez les autres lignes. Sur la ligne **Boot**, cliquez sur **…**, sélectionnez `boot.img` et vérifiez que la taille de l’image ne dépasse pas celle de la partition.
3. Si la carte dispose de plusieurs supports, sélectionnez la cible dans la colonne **Storage**. Cochez uniquement **Boot** et laissez **Write by Address** décoché.
4. Cliquez sur **Run** et attendez la confirmation de l’écriture dans le journal. Redémarrez la carte et vérifiez le résultat. Après une mise à jour du noyau, par exemple, exécutez `uname -r` pour contrôler sa version.

### 1.5 Changer le mode de la carte {#switch}

1. Pour passer d’un appareil ADB, MSC, MTP ou UVC compatible au mode Rockusb, cliquez sur **Download Image → Switch**. Attendez que l’état passe à **LOADER** ou **MASKROM**.
2. Pour passer de **LOADER** à **MASKROM**, ouvrez **Advanced Function** (ou **Pro Features**) et cliquez sur **Go Maskrom**. Attendez que la barre d’état indique **MASKROM**.

### 1.6 Installer le micrologiciel complet {#upgrade}

Cet exemple installe `update.img` sur l’eMMC de la carte. Une mise à jour normale ne nécessite ni effacement préalable ni chargement manuel du programme de démarrage.

1. Ouvrez **Upgrade FW** ou **Upgrade Firmware**. Vérifiez que la zone ④ de la capture indique **MASKROM** ou **LOADER**.
2. Cliquez sur ① **Firmware** et choisissez le fichier `update.img` décompressé. Vérifiez le chemin du fichier et la référence de la puce pour confirmer que le micrologiciel convient à la carte.
3. Cliquez sur ② **Update** ou **Upgrade**. Le journal à droite indique la progression du transfert et de la vérification. Le bouton ③ **Switch** sert à changer de mode. Laissez-le de côté pour cette opération.

<figure className="armsom-doc-figure">

![Onglet Upgrade FW de RKDevTool avec les boutons Firmware, Update et Switch et l’état de la carte](/img/general-tutorial/armsom-sige7s-rkdevtool_en.png)

<figcaption>Vérifiez la carte en ④, choisissez le fichier en ① et lancez la mise à jour en ②.</figcaption>
</figure>

Attendez que le journal de droite affiche **Download Firmware Success**, puis vérifiez que la carte démarre. Elle peut disparaître de la liste lors du redémarrage. Consultez alors la dernière ligne du journal, comme sur la capture.

<figure className="armsom-doc-figure">

![Dernière ligne du journal à droite indiquant Download Firmware Success](/img/tools/rkdevtool-success.png)

<figcaption>Après l’écriture, le message No Devices Found peut apparaître pendant le redémarrage.</figcaption>
</figure>

Si vous avez modifié la position des sélecteurs de démarrage, coupez l’alimentation et rétablissez la position normale indiquée pour votre carte. Suivez le [guide de démarrage et de connexion](./4.board-startup.md) pour ouvrir une session depuis le bureau ou la console série.

### 1.7 Écrire un fichier à une adresse précise {#write-address}

:::danger Vérifiez la plage d’écriture
Une adresse incorrecte peut écraser le chargeur, la table de partitions ou vos données. Utilisez uniquement l’adresse indiquée pour votre carte.
:::

1. Dans **Download Image**, cochez **Write by Address**.
2. Cliquez sur **…** pour choisir le fichier. Dans **Address**, saisissez l’adresse de départ fournie pour votre carte.
3. Vérifiez le support et la plage, cochez uniquement cette ligne et cliquez sur **Run**. Attendez la confirmation et décochez **Write by Address** avant de reprendre les écritures par partition.

### 1.8 Effacer le support de stockage {#erase}

:::danger Sauvegardez vos données avant l’effacement
**EraseAll** supprime toutes les données du support choisi. Pour effacer seulement quelques secteurs d’une eMMC, utilisez **EraseLBA**. Choisissez une seule des deux méthodes.
:::

1. Passez en **MASKROM**, [chargez le code Boot en mémoire vive](#load-boot) et attendez la confirmation. Ouvrez **Advanced Function** et [vérifiez le support](#storage).
2. Selon le résultat souhaité, exécutez une seule des deux opérations suivantes et attendez la confirmation dans le journal.

   - **Effacement partiel, eMMC uniquement.** Renseignez le premier secteur dans **Start** et le nombre de secteurs dans **Count**. Vérifiez la plage, cliquez sur **EraseLBA**, puis attendez la fin de l’opération.
   - **Effacement complet, eMMC, NOR ou NAND.** Si vous souhaitez effacer tout le support, vérifiez à nouveau la cible et cliquez sur **EraseAll** à la place de **EraseLBA**. Attendez la confirmation dans le journal.

### 1.9 Lire l’identifiant de la puce pour créer un paquet {#chip-flag}

1. Connectez la carte, ouvrez **Advanced Function** et cliquez sur **ReadChipInfo**.
2. Dans le journal de droite, relevez la valeur de `Image Chip Flag` et utilisez-la pour créer le paquet de micrologiciel.

### 1.10 Sélectionner un support parmi plusieurs {#storage}

1. Passez en **MASKROM** et vérifiez que le [chargement du code Boot en mémoire vive](#load-boot) a réussi.
2. Dans **Advanced Function**, cliquez sur **Get Selected Storage**. Une coche indique le support actif, un cercle un support disponible et une croix un support incompatible.
3. Sélectionnez la cible marquée d’un cercle et cliquez sur **Switch Storage**. Relisez la liste pour vérifier que la coche est passée sur le support voulu.

### 1.11 Décompresser un paquet de micrologiciel {#unpack}

1. Dans **Advanced Function**, cliquez sur **…** sur la ligne **Firmware** et sélectionnez `update.img`.
2. Cliquez sur **Unpack**, puis ouvrez le dossier `output` de RKDevTool.
3. Repérez `boot.bin`, le chargeur utilisé lors de la création du paquet, et `firmware.img`, l’archive produite par `afptool`. Le dossier `Android` contient les fichiers extraits de `firmware.img`.

### 1.12 Choisir une carte parmi plusieurs {#devices}

1. Ouvrez la liste déroulante en bas à droite et choisissez la carte cible.
2. Vérifiez son port et son mode avant toute écriture ou tout effacement. En cas de doute, ne laissez connectée que la carte voulue.

## Dépannage {#troubleshooting}

| Symptôme | Vérifications |
| --- | --- |
| Aucun appareil détecté | Vérifiez le pilote USB Rockchip et le branchement sur le port OTG. Essayez un autre câble de données ou un autre port USB de l’ordinateur. Coupez l’alimentation et répétez la procédure de mise en mode de programmation propre à la carte. |
| `Download Boot Fail` ou échec de l’écriture du chargeur | Vérifiez le câble USB, l’alimentation et la compatibilité du chargeur avec la DDR et le processeur. Redémarrez la carte avant de réessayer. Si le problème persiste, contrôlez la DDR et le processeur. |
| Mémoire flash non reconnue | Vérifiez que la mémoire figure dans la liste de compatibilité et contrôlez ses soudures. |
| Erreur de communication | Si elle est intermittente, vérifiez le câble et le port USB. Si elle est systématique, contrôlez la carte. Redémarrez-la avant de réessayer. |
| Fichier introuvable ou occupé | Vérifiez le chemin de l’image ou du paquet décompressé. Fermez les programmes qui utilisent le fichier. |
| Signature du paquet incorrecte | Vérifiez le format Rockchip et la procédure de création du paquet. |
| Somme de contrôle incorrecte | Vérifiez si le fichier a été modifié. Comparez sa somme de contrôle à celle publiée et téléchargez de nouveau l’original si nécessaire. |
| Échec de lecture du micrologiciel | Mettez à jour l’outil de création du paquet et générez à nouveau le micrologiciel. |
| Identifiant de puce incompatible | Arrêtez l’opération et vérifiez le modèle de la carte et le micrologiciel. Si vous créez votre propre paquet, [lisez l’identifiant de la puce](#chip-flag) pour vérifier vos paramètres. |
| Image trop grande pour la partition | Assurez-vous que l’image et la table de partitions correspondent au même système. Choisissez une image de taille adaptée. Ne contournez pas cette limite avec **Write by Address**. |
