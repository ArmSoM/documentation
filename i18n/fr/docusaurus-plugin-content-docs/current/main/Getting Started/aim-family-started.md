--- 
keywords: [armsom, armsom-aim, som, maker kit, Rockchip]
sidebar_label: "Premiers pas avec la série AIM"
sidebar_position: 18
slug: /aim-family-started
---
description: "Documentation technique officielle ArmSoM pour le manuel de l'utilisateur de la famille AIM. Trouver les spécifications du produit, les étapes de configuration, le guide d'utilisation et les références de développement intégrées. » image: /img/armsom-social-card.png
# Manuel de l'utilisateur de la famille AIM  {#aim-family-user-manual}

Voici la traduction:

---

**Manuel de l'utilisateur AIM :** Ce manuel aide les utilisateurs à comprendre l'utilisation de base du kit de développement AIM et les préparatifs nécessaires. Commencez à utiliser votre module AI -

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">Commencer</a><a href="#doc-section-2">Utilisation de l'interface</a><a href="#doc-section-3">Gravation de l'image du système</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## Commencer {#getting-started}

Avant de commencer à utiliser le kit de développement AIM, veuillez préparer les éléments suivants :

### Préparation des outils {#tools-preparation}
* Alimentation électrique
* Installation du système (choisir une)
  * Démarrer eMMC à bord
    * Câble de données de type C USB : Écrivez l'image au kit de développement AIM depuis le port Type-C. Vous aurez besoin d'un câble de données de type C pour connecter le kit de développement AIM à un PC.
  * Démarrement de carte MicroSD/TF
    * Carte MicroSD/TF : classe 10 ou plus, au moins 8GB SDHC, et lecteur de carte.
    * Les cartes TF à grande vitesse suivantes sont testées et vérifiées par l'équipe ArmSoM :
      * SanDisk 32GB TF (MicroSD) (Recommandé pour les développeurs)
      * SanDisk 32GB TF (MicroSD) Dashcam & Security Surveillance Card (Recommandé pour une exploitation à long terme)
      * SanDisk TF 8G Classe10 microSD 
      * SanDisk TF 128G Classe10 microSD XC TF 128G 48MB/S

Vous pouvez configurer le kit de développement AIM comme un ordinateur de bureau interactif ou un ordinateur sans tête qui ne peut être consulté que par le réseau. Pour configurer le kit de développement AIM comme un ordinateur sans tête, configurer le nom d'hôte, le compte utilisateur, la connexion réseau et SSH lors de l'installation du système d'exploitation pour la première fois. Si vous souhaitez utiliser le kit de développement AIM directement, vous aurez besoin des accessoires supplémentaires suivants:

**Éléments facultatifs**
* Clavier & Souris
* moniteur HDMI et câble HDMI
* Moniteur DP et câble DP
* Câble Ethernet
* Module caméra
  * Il est recommandé d'utiliser le [appareil photo-module1](./armsom-camera-module1).
* Affichage LCD
  * Il est recommandé d'utiliser le [Afficher 10 HD](./armsom-display-10-hd).

### Alimentation électrique {#power-supply}

Le tableau ci-dessous montre les spécifications de puissance nécessaires pour alimenter le kit de développement AIM. Vous pouvez utiliser toute alimentation de haute qualité qui fournit le mode de puissance correct.

| Modèle        | Puissance recommandée (Voltage/current) | Mode de puissance |
| ------------ | ----------------------------------- | ---------- |
| AIM7 + AIM-IO | 5V/3A, 9V/2A, 12V/2A, 15V/2A       | Adaptateur DC, 2.5mm |
| AIM5 + AIM-IO | 5V/3A, 9V/2A, 12V/2A, 15V/2A       | Adaptateur DC, 2.5mm |

<span id="doc-section-2" className="armsom-section-anchor" />

## Utilisation de l'interface {#interface-usage}

Le kit de développement AIM prend en charge plusieurs images système, et vous pouvez choisir l'image appropriée à télécharger en fonction de vos besoins.

:::info
 Une image système comprend le noyau Linux, les programmes de base, etc., qui sont essentiels pour exécuter le kit de développement AIM, de sorte que vous devez installer l'image avant de lancer le produit. 
:::

### 1. Port de débogage en série {#1-debug-serial-port}

Connectez un adaptateur série USB-à-TTL comme suit:

![armsom-aimio-debug](/img/aim/armsom-aimio-debug.png)

<div className="armsom-image-caption">Armom-aimio-debug</div>


| AIM-IO | Connexion | Adaptateur série |
| --- | --- | --- |
| **GND** (pin 11) | ---> | GND |
| **RX** (pin 3) | ---> | TX |
| **TX** (pin 4) | ---> | RX |

### 2. Ethernet {#2-ethernet}

1. Connectez une extrémité d'un câble Ethernet au port Ethernet ArmSoM-AIM et l'autre à un routeur avec une connexion réseau en service.
2. Après le démarrage, DHCP assigne automatiquement une adresse IP à l'interface Ethernet; aucune configuration supplémentaire n'est requise.
3. Utilisez la commande suivante sur le système ArmSoM-AIM Linux pour afficher l'adresse IP :

```bash
root@armsom-aim7:/# ip a
```

Vous pouvez trouver l'adresse IP en connectant un écran HDMI et en exécutant `ip a`, en utilisant [debug port série](#1-debug-serial-port), ou de voir la page d'administration du routeur. Si le tableau n'apparaît pas dans le routeur, vérifiez que Linux a démarré, vérifiez ou remplacez le câble Ethernet et essayez un autre routeur si possible.

:::tip
l ' attribution d ' adresse DHCP sur ArmSoM-AIM ne nécessite aucune configuration supplémentaire. 
:::

Utiliser `ping` pour vérifier la connectivité réseau. Appuyez sur <kbd>Ctrl</kbd>+<kbd>C</kbd> pour arrêter.

```bash
armsom@armsom-aim7:~$ ping www.baidu.com
```

### 3. HDMI {#3-hdmi}

| Modèle | AIM7 | AIM5 |
| --- | --- | --- |
| Résolution | 8Kp60 | 4Kp120 |

1. Connectez ArmSoM-AIM à un écran HDMI avec un câble HDMI.
2. Après le démarrage de Linux, la sortie d'image sur l'écran confirme que HDMI fonctionne.

:::tip
 La plupart des ports portables HDMI ne prennent en charge que la sortie, et non l ' entrée HDMI. Avant de connecter la sortie HDMI de la carte à un ordinateur portable, confirmez que l'ordinateur supporte l'entrée HDMI. Si aucune image n'est affichée, assurez-vous d'utiliser une image de bureau; les images du serveur fournissent uniquement la sortie du terminal. 
:::

### 4. AfficherPorte {#4-displayport}

| Modèle | AIM7 | AIM5 |
| --- | --- | --- |
| Résolution | 4Kp60 | 4Kp60 |

1. Connectez ArmSoM-AIM à un écran DisplayPort avec un câble DP.
2. Après le démarrage de Linux, la sortie d'image sur l'écran confirme que l'interface DP fonctionne.

### 5. USB {#5-usb}

| Modèle | AIM7 |
| --- | --- |
| USB | 1 × Type-C 2.0, 4 × USB 3.0 |

:::info
 Vous pouvez connecter un hub USB pour augmenter le nombre de ports USB. 
:::

#### Tester une souris ou un clavier USB {#test-a-usb-mouse-or-keyboard}

1. Connectez un clavier ou une souris USB à un port ArmSoM-AIM USB.
2. Connectez ArmSoM-AIM à un écran HDMI.
3. Si vous pouvez utiliser le système avec le clavier ou la souris, le port USB fonctionne. Une souris nécessite une image de bureau.

#### Tester un périphérique de stockage USB {#test-a-usb-storage-device}

1. Connectez un lecteur flash USB ou un disque externe USB à un port ArmSoM-AIM USB.
2. La commande suivante doit afficher un `sdX` dispositif lorsque le lecteur est reconnu:

```bash
armsom@armsom-aim7:/# cat /proc/partitions | grep "sd*"
```

3. Montez le lecteur pour afficher ses fichiers :

```bash
armsom@armsom-aim7:/# sudo mount /dev/sda1 /test/
```

4. Utiliser `df -h` vérifier la capacité et le point de montage.

#### Caméra USB {#usb-camera}

1. Connectez une caméra USB qui prend en charge les UVC à un port ArmSoM-AIM USB.
2. Utiliser `v4l2-ctl --list-devices` pour identifier le noeud de l'appareil photo, comme `/dev/video0`.
3. Dans une session de bureau, vous pouvez ouvrir directement la caméra USB avec Cheese/guvcview. Consultez [ArmSoM Applications de caméra](../Advanced%20Manual/2.armsom-camera.md) pour les instructions.

![sige-usb-cam](/img/general-tutorial/sige-usb-cam.webp)

<div className="armsom-image-caption">Sige-usb-cam</div>

Vous pouvez également prévisualiser, capturer une image ou enregistrer une vidéo avec GStreamer :

```bash
gst-launch-1.0 v4l2src device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw,format=NV12,width=1920,height=1080 ! xvimagesink
```


<span id="doc-section-3" className="armsom-section-anchor" />

## Gravation de l'image du système {#system-image-burning}

### 1. Obtenir l'image du système {#1-obtaining-the-system-image}

Visitez la page de ressources de Baidu Cloud pour obtenir l'image du système : [Lien nuageux Baidu](https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms)

:::tip
1. Le compte/mot de passe par défaut pour l'image officielle est armsom/armsom, root/root.
2. Le système Debian est adapté et compilé en utilisant le SDK fourni par RK, ce qui le rend plus adapté aux utilisateurs ayant des besoins ISP, GPU, codec et NPU. Il peut être gravé sur eMMC en utilisant RKDevTool ou sur une carte SD en utilisant SDDiskTool.
3. Ubuntu, Armbian et OpenWrt sont des options supplémentaires fournies par ArmSoM pour les amateurs de sources ouvertes. 
:::

### 2. Gravage des systèmes Ubuntu, Armbian, OpenWrt {#2-burning-ubuntu-armbian-openwrt-systems}

#### 2.1. Graver sur microSD en utilisant un lecteur de cartes {#21-burning-to-microsd-using-a-card-reader}

**Graver l'image OS sur microSD via Etcher**

Cette méthode est adaptée pour graver le système sur une carte SD et est disponible sur les systèmes d'exploitation Windows, macOS et Linux x64.

:::tip
Préparation de l ' embout
    1. A microSD card
    2. An SD card reader
    3. Download the Ubuntu/Armbian/OpenWrt system image for the respective product.
    4. Insert the SD card into the SD card reader, then insert the SD card reader into the computer's USB port.
:::

**Graver l'image OS sur microSD via Etcher**

1. Télécharger balenaEtcher de la [site officiel de balena](https://etcher.balena.io/), et sélectionnez le système hôte approprié. La version Linux est en format AppImage.

2. Insérez la carte MicroSD dans le lecteur de carte MicroSD.

3. Ouvrez la fenêtre Etcher, sélectionnez d'abord "Flash du fichier", trouvez l'emplacement où vous avez téléchargé l'image, et double-cliquez pour la sélectionner.

![balenaEtcher-flash-from-file](/img/tools/balenaEtcher-flash-from-file.png)

<div className="armsom-image-caption">balenaEtcher-flash-from-file</div>


4. Puis cliquez sur « Sélectionner la cible » et choisissez la carte MicroSD que vous souhaitez graver.
5. Cliquez sur "Flash" et attendez que le processus de gravure soit terminé. Ça prendra du temps.
6. Une fois que la gravure est réussie, elle sera affichée comme indiqué ci-dessous:

![balenaEtcher-flash-success](/img/tools/balenaEtcher-flash-success.png)

<div className="armsom-image-caption">balenaEtcher-flash-succès</div>


:::tip
Échec de la combustion du tuyau
    1. On Windows, burning the image requires running "as administrator," and some Linux users may need to use the chmod command to make it executable.
    2. If there is an error during the burning process, please try again.
:::

**Graver l'image OS sur microSD via Win32DiskImager**

1. [Télécharger](https://win32diskimager.org/) l'outil Win32DiskImager.
2. Ouvrez Win32DiskImager.
3. Cliquez sur le bouton icône du dossier et sélectionnez l'image que vous voulez graver.
4. Après avoir terminé les étapes ci-dessus, cliquez sur le bouton « Écrire » pour commencer à graver l'image, puis attendez que le processus de gravure soit terminé.

#### 2.2. Graver sur eMMC via le câble USB (Windows) {#22-burning-to-emmc-via-usb-cable-windows}

##### 2.2.1. Acquisition et installation d'outils {#221-tool-acquisition-and-installation}

Pour graver une image sur eMMC, il faut utiliser l'outil RKDevTool et l'assistant de pilote RK (Assistant de pilote).

Cliquez pour entrer le lien : [Lien nuageux Baidu](https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms)

![baidu-flash-tool](/img/general-tutorial/baidu-flash-tool.jpeg)

<div className="armsom-image-caption">outil-clic-boîte</div>


###### 2.2.2. Installation de l'Assistant du Driver {#222-installing-driverassistant}

Décompresser le logiciel DriverAssistant et double-cliquez sur DriverInstall.exe pour entrer dans l'interface d'installation du pilote.

Cliquez sur "Installer le pilote" pour commencer à installer le pilote. Si vous ne savez pas si une version précédente du pilote a été installée, cliquez d'abord sur "Désinstaller le pilote" pour supprimer l'ancienne version, puis sur "Installer le pilote".

![install-driver-assitant](/img/general-tutorial/install-driver-assitant.png)

<div className="armsom-image-caption">install-conducteur-assistant</div>


###### 2.2.3. Installation de l'outil RKDev {#223-installing-rkdevtool}

RKDevTool est un outil de gravure USB dédié pour Rockchip, disponible sur la plate-forme Windows, qui peut être utilisé pour télécharger des images système vers le produit via l'interface USB.

Après avoir dézippé le paquet, vous pouvez l'utiliser sans installation. Double-cliquez sur RKDevTool.exe pour entrer dans l'interface du logiciel.

Le logiciel comprend principalement trois sections : Télécharger l'image (brûler l'image par adresse), Mettre à niveau le logiciel et Fonctions avancées.

##### 2.1.4. Graver l'image en mode MASKROM/Loader {#214-burning-image-in-maskromloader-mode}

Ce mode convient aux produits qui n'ont pas encore été brûlés avec un système ou lorsque le système brûlé est endommagé et ne peut pas fonctionner **(s'adapte à toutes les situations).**

Ouvrez l'outil de gravure RKDevTool et définissez le produit pour le mode de gravure.

**Entrée du mode chargeur**
```
1. Prepare a Type-C cable for burning the image.
2. Disconnect all cables that might power the product, such as the power cable, USB cable, etc.
3. Use a Type-C cable to connect the product's OTG interface to a USB port on the computer, then open the RKDevTool software.
4. Short pin 10 (FC REC) and pin 9 (GND) on the 12-pin connector, then power the product via DC.
5. Wait for the software to prompt "Loader device found" (as shown below), then release the buttons.
6. If unsuccessful, repeat steps 2-5.
```

**Entrée du mode MASKROM**
```
1. Prepare a Type-C cable for burning the image.
2. Disconnect all cables that might power the product, such as the power cable, USB cable, etc.
3. Use a Type-C cable to connect the product's OTG interface to a USB port on the computer, then open the RKDevTool software.
4. Short the solder points on the core board, then power the product via DC.
5. Wait for the software to prompt "Loader device found" (as shown below), then release the buttons.
6. If unsuccessful, repeat steps 2-5.
```

![aim7-maskrom](/img/aim/aim7-maskrom.png)

<div className="armsom-image-caption">objectif7-maskrom</div>


Démarrer la gravure du système :

![rkdevtool-install-emmc](/img/general-tutorial/rkdevtool-install-emmc.png)

<div className="armsom-image-caption">rkdevtool-install-emmc</div>


1. Sélectionnez l'option "Télécharger l'image".
2. Confirmez que le tableau a entré le mode MASKROM/Loader.
3. Cliquez sur les cellules vides pour sélectionner les fichiers MiniLoaderAll et Image à utiliser. Les fichiers MiniLoaderAll et Image correspondants sont stockés dans Baidu Cloud.
4. Dans l'option "stockage", sélectionnez le milieu cible "EMMC"

### 3. Système de gravure Debian {#3-burning-debian-system}

#### 3.1. Utilisation d'un lecteur de carte pour graver en microSD {#31-using-a-card-reader-to-burn-to-microsd}
##### Installation de SDDiskTool {#installing-sddisktool}

Pour graver l'image en eMMC, utilisez le `SDDiskTool_<version>.exe` outil.

Cliquez sur le lien suivant pour y accéder : [Lien nuageux Baidu](https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms)

![baidu-SDDiskTool](/img/general-tutorial/baidu-sd-disk-tool.png)

<div className="armsom-image-caption">outil de baidu-SDDisk</div>


Après avoir extrait le fichier compressé, vous pouvez utiliser le logiciel sans installation. Il suffit de double-cliquer sur le fichier SD_Firmware_Tool.exe pour ouvrir l'outil.

##### Graver l'image {#burning-the-image}

Ouvrez le fichier exécutable SDDiskTool (SD_Firmware_Tool.exe) et insérez la carte SD.

Tout d'abord, sélectionnez la carte SD correcte que vous voulez graver. Ensuite, définissez le mode fonction à **Démarrage SD** et choisissez l'image que vous voulez graver. Enfin, cliquez sur le bouton "Créer" pour commencer à créer la carte SD amorçable.

![SDDiskTool](/img/general-tutorial/sd-disk-tool.png)

<div className="armsom-image-caption">Outil SDDisk</div>


Soyez patiente car la carte SD est en train d'être brûlée. Plus l'image est grande, plus le processus de gravure prendra de temps.

:::tip
 d ' astuce
1. Si vous rencontrez une erreur en disant qu'elle ne peut pas graver l'image après avoir cliqué sur "Créer", essayez de fermer la fenêtre d'erreur et de recommencer le processus de création. Si cela ne fonctionne pas, essayez de formater la carte SD.
2. Le firmware téléchargé depuis Baidu Cloud doit être extrait avant de pouvoir être chargé. Sur un PC Windows, vous devez exécuter l'outil avec des privilèges d'administrateur. 
:::

#### 3.2. Utilisation d'un câble USB pour graver vers eMMC {#32-using-a-usb-cable-to-burn-to-emmc}

Nous utiliserons l'outil RKDev pour graver l'image et mettre le produit en mode gravure.

```
1. Prepare a Type-C cable for burning the image.
2. Disconnect all cables that might power the product, such as the power cord and USB cables.
3. Connect one end of the Type-C cable to the OTG port on the product and the other end to the USB port on the computer, then open the RKDevTool software.
4. Hold down the Recovery button and power the product using the DC supply.
5. Wait for the software to indicate that a LOADER device has been detected (as shown below), then release the button.
6. If unsuccessful, repeat steps 2-5.
```

![recovery-flash-tool](/img/general-tutorial/recovery-flash-update.png)

<div className="armsom-image-caption">outil de récupération-flash-tool</div>


![maskroom-flash-tool](/img/general-tutorial/maskroot-flash-update.jpg)

<div className="armsom-image-caption">outil de masque-flash-tool</div>


Les progrès brûlants seront montrés à droite. Une fois l'outil terminé, vous en informerez :

![rkdevtool-success](/img/tools/rkdevtool-success.png)

<div className="armsom-image-caption">rkdevtool-succès</div>


:::tip
 Dépannage Défaillances de gravure Si vous rencontrez une erreur "Téléchargez la panne de démarrage" ou d'autres erreurs pendant le processus de gravure (comme indiqué ci-dessous), il est généralement dû à un mauvais USB connexion, câbles de faible qualité, ou une puissance insuffisante de l'ordinateur. USB port. Essayez de remplacer le USB ou utilisant un câble différent USB port sur l'ordinateur pour dépanner. 
:::

:::note
noter Quelle est la différence entre le mode Maskrom et le mode chargeur?
* **Mode Maskrom**: Lorsque le Flash n'est pas encore gravé avec le firmware, la puce entrera en mode Maskrom pour le firmware initial. Pendant le développement, si le mode Loader ne démarre pas correctement, le mode Maskrom peut également être utilisé pour graver le firmware.
* **Mode chargeur**: Ce mode est déclenché lors du démarrage d'un uboot lorsqu'une broche spécifique est pressée. En mode Loader, le firmware peut être mis à jour et gravé. Vous pouvez également graver des images de partitions individuelles pour faciliter le débogage. 
:::
