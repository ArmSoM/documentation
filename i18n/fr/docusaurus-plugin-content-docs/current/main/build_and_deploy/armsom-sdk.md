---
title: "Manuel d’utilisation de armsom-sdk"
description: "Ce guide explique comment utiliser le SDK Linux générique d’ArmSoM pour compiler des images système pour les cartes de développement des séries RK3528, RK3572, RK3576 et RK3588/RK3588S."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "ArmSoM SDK", RK3528, RK3572, RK3576, RK3588, RK3588S, RK3506J, Forge1, CM1]
image: /img/armsom-social-card.png
sidebar_label: "Manuel d’utilisation de armsom-sdk"
slug: /build-system-image/armsom-sdk
sidebar_position: 1
---

# Manuel d’utilisation de armsom-sdk

Ce guide explique comment utiliser le SDK Linux générique d’ArmSoM pour compiler des images système pour les cartes de développement des séries **RK3528, RK3572, RK3576 et RK3588/RK3588S**.

:::info Forge1 / CM1 (RK3506)

La Forge1 est équipée du RK3506J. Pour la Forge1 et la CM1, suivez le [guide du SDK RK3506](https://github.com/ArmSoM/rk3506-rkr4.2-sdk#readme) pour installer les dépendances, télécharger les sources et compiler le système. Vous pouvez ignorer la suite de cette page.

Pour créer une image microSD, lancez `./build.sh lunch` et saisissez le numéro affiché à côté de `armsom_forge1_sd_defconfig` pour la Forge1 ou de `armsom_cm1_sd_defconfig` pour la CM1.

:::

# 2. Développement SDK Environnement Configuration {#2-sdk-development-environment-setup}
Description de l'environnement de développement est la suivante: ArmSom-SDK est développé et testé sur la base du système Ubuntu. Pendant le processus de développement, Ubuntu 22.04 est principalement utilisé. Il est recommandé aux utilisateurs d'utiliser Ubuntu 20.04 ou Ubuntu 22.04. Le système PC par défaut pour Windows 11, et lorsque vous utilisez les outils flashing de Rockchip, le système Windows est nécessaire. Configuration matérielle recommandée : système 64-bit, espace disque dur plus grand que 80GB. Si vous effectuez plusieurs constructions, un espace disque dur plus grand sera nécessaire.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">2.1 Installer les progiciels dépendants SDK</a><a href="#doc-section-2">2.2 Installer repo</a><a href="#doc-section-3">Configuration de 2.3 Git</a><a href="#doc-section-4">2.4 Commuter vers Python 3</a><a href="#doc-section-5">4.1 Update Tout le SDK Utilisation de repo</a><a href="#doc-section-6">4.2 Mettre à jour les répertoires de codes source individuels utilisant Git</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 2.1 Installer les progiciels dépendants SDK {#21-install-sdk-dependent-software-packages}
Installez les progiciels nécessaires à la construction de SDK. Copier le contenu suivant entièrement dans le terminal pour installation : Avant de rafraîchir l'index, vérifiez l'horloge et les dépôts système dans [Mettre à jour la liste des sources du package APT](/fr/getting-start/apt-update#fresh-image-apt).

```
sudo apt-get update && sudo apt-get install git ssh make gcc libssl-dev \
liblz4-tool expect expect-dev g++ patchelf chrpath gawk texinfo chrpath \
diffstat binfmt-support qemu-user-static live-build bison flex fakeroot \
cmake gcc-multilib g++-multilib unzip device-tree-compiler ncurses-dev \
libgucharmap-2-90-dev bzip2 expat gpgv2 cpp-aarch64-linux-gnu libgmp-dev \
libmpc-dev bc python-is-python3 python3-pip python2 u-boot-tools curl \
python3-pyelftools dpkg-dev
```

<span id="doc-section-2" className="armsom-section-anchor" />

## 2.2 Installer repo {#22-install-repo}
ArmSom-SDK utilise repo pour télécharger et gérer les dépôts logiciels de projet.
```
mkdir ~/bin
curl https://storage.googleapis.com/git-repo-downloads/repo > ~/bin/repo
chmod a+x ~/bin/repo
echo PATH=~/bin:$PATH >> ~/.bashrc
source ~/.bashrc
```
Après avoir exécuté les commandes ci-dessus, vérifier que `repo -v` est installé avec succès et fonctionne normalement.

<span id="doc-section-3" className="armsom-section-anchor" />

## Configuration de 2.3 Git {#23-git-configuration}
Définissez vos propres informations git pour assurer un code normal de tirage dans les étapes suivantes. Si vous n'avez pas besoin de soumettre de code, vous pouvez définir n'importe quel nom d'utilisateur et adresse e-mail.
```
git config --global user.name "your name"
git config --global user.email "your mail"
```

<span id="doc-section-4" className="armsom-section-anchor" />

## 2.4 Commuter vers Python 3 {#24-switch-to-python-3}
Si le numéro de version retourné est Python3, il n'est pas nécessaire de changer de version. Si c'est la version Python2 ou si aucun python n'est trouvé, vous pouvez changer de méthode :
```
#Check which Python versions are installed in the current system
ls /usr/bin/python*

#Link python to python3
sudo ln -sf /usr/bin/python3 /usr/bin/python

#Re-check default Python version
python -V
```

# 3. Acquisition du code source SDK {#3-sdk-source-code-acquisition}
Le code ArmSom-SDK est divisé en plusieurs dépôts git pour la gestion de la version séparément. L'outil repo peut être utilisé pour le téléchargement unifié, le commit, le commutation de branche, et d'autres opérations sur ces dépôts git.

Exécutez les commandes suivantes pour créer un répertoire nommé armsom-sdk dans le répertoire d'accueil de l'utilisateur actuel, qui sera utilisé pour stocker le code source SDK.
```
mkdir ~/armsom-sdk
cd armsom-sdk
repo init -u https://github.com/ArmSoM/manifests.git -b linux -m armsom_linux_generic.xml
.repo/repo/repo sync -c -j4
```
![python](/img/advanced_manual/armsom-build/python.png)

<div className="armsom-image-caption">Python</div>


:::tip
 Le dépôt ubuntu24.04 a permis la gestion de git-lfs pour les grands fichiers. Vous pouvez seulement tirer le code complet en exécutant `git lfs pull`
:::

# 4. Mises à jour SDK {#4-sdk-updates}
Nous mettons à jour en permanence ArmSom-SDK et synchronisons le contenu modifié à GitHub en temps réel. Nous accueillons tous les passionnés de développement pour gérer et maintenir conjointement le code open-source. Si vous devez synchroniser le contenu mis à jour localement, vous pouvez utiliser repo ou git pour y parvenir.

<span id="doc-section-5" className="armsom-section-anchor" />

## 4.1 Update Tout le SDK Utilisation de repo {#41-update-entire-sdk-using-repo}
Tout d'abord, mettre à jour .repo/manifests, qui contient des fichiers de configuration de repo et des informations de version de dépôt de documents.
```
# Enter .repo/manifests directory
cd .repo/manifests

# Switch branch to Linux
git checkout linux

# Pull latest manifests
git pull

#Enter SDK top-level folder
cd ~/armsom-sdk

# Synchronize remote repositories
.repo/repo/repo sync -c
```

<span id="doc-section-6" className="armsom-section-anchor" />

## 4.2 Mettre à jour les répertoires de codes source individuels utilisant Git {#42-update-individual-source-code-repositories-using-git}
Parfois, vous ne voulez mettre à jour qu'un dépôt spécifique plutôt que le SDK entier. Ou si vous avez déjà modifié certains dépôts SDK, l'utilisation de la synchronisation repo échouera. Dans de tels cas, vous devez mettre à jour les dépôts individuels. Ici, prendre le dépôt debian12 comme exemple:
```
# Enter debian12 directory
cd debain12

# Checkout to corresponding repository's default branch
git checkout lbc-develop-5.10

# Pull git repository
git pull
```

# 5. Construction automatique de micrologiciels {#5-automatic-firmware-build}
Dans le dossier de niveau supérieur SDK, exécutez les commandes suivantes pour sélectionner le modèle de puce principal du tableau cible et le fichier de configuration SDK.

Exécuter la commande suivante pour sélectionner la puce de configuration et le fichier de configuration :

`./build.sh chip`

Après avoir sélectionné le fichier de configuration, le texte invite rose indiquera la version du noyau utilisée par le fichier de configuration actuel.
![build](/img/advanced_manual/armsom-build/build.png)

<div className="armsom-image-caption">construire</div>


Compilation en un clic de U-Boot, noyau, Roofs et emballage dans l'image update.img:

`./build.sh`

Les images construites sont enregistrées dans le `rockdev/` répertoire.

# 6. Construction de logiciels firmiels étape par étape {#6-step-by-step-firmware-build}
Lors de la compilation du firmware pour la première fois, il est nécessaire d'exécuter le firmware à un clic. Cependant, lors du développement du firmware, il est recommandé d'utiliser le bâtiment cloisonné, en utilisant la fonctionnalité de construction de module unique du SDK.

## 6.1 Sélectionner le fichier de configuration SDK {#61-select-sdk-configuration-file}
Premièrement, vous devez toujours sélectionner le fichier de configuration SDK. Si vous avez déjà effectué une compilation automatique, cette étape peut être ignorée. Ici, en prenant l'image de bureau du système XFCE de la carte sige7 Debian comme exemple : Sélectionnez le fichier de configuration SDK :  
`./build.sh armsom-sige7_rk3588_debian_xfce_linux6.1_defconfig`

## Construction de la boîte U 6.2 {#62-u-boot-build}
`./build.sh uboot`  
L'image U-Boot générée est u-boot/uboot.img.

## Construction de noyau 6.3 {#63-kernel-build}
Image du noyau de la partition de démarrage : d'abord générer le paquet deb du noyau, puis compiler le noyau et le paquet deb généré dans la partition de démarrage. Exécuter les commandes suivantes afin de compléter automatiquement la construction et l'emballage du noyau :
`./build.sh kernel`  
L'image du noyau générée est kernel/extboot.img.

## 6.4 roofs Build {#64-rootfs-build}
Le SDK prend principalement en charge Ubuntu, Debian, bien sûr d'autres systèmes sont également pris en charge mais pas expliqué ici. Ubuntu, Debian prennent en charge différentes versions de bureau, qui ont été spécifiées lors de la sélection du fichier de configuration SDK plus tôt. Construire Debian :  
`./build.sh debian`  
Construire Ubuntu : 
`./build.sh ubuntu`  
Le nom de l'image système est rebaptisé linaro-(SOC model)-(desktop version)-rootfs.img, comme linaro-rk3576-gnome-rootfs.img.

## Emballage d'image 6.5 {#65-image-packaging}
Lorsque le démarrage, le noyau et les Roofs sont tous construits, vous devez exécuter le micrologiciel ./build.sh pour l'emballage du micrologiciel. Ceci vérifie principalement si le fichier de table de partition existe, si chaque partition correspond à la configuration de la table de partition, et copie ou relie tous les fichiers à rockdev/ selon le fichier de configuration. Emballages firmware: 
`./build.sh firmware`  
Générer update.img: 
`./build.sh updateimg`

# 7. Personnaliser le noyau {#7-customizing-the-kernel}
Le noyau que nous fournissons supporte déjà la plupart des fonctionnalités, mais pour ceux qui ont besoin de fonctionnalités personnalisées, il peut ne pas être directement utilisable, d'où la nécessité de configurer le noyau nous-mêmes. Nous prenons l'hym8563 de la puce rtc sur la carte sige7 comme exemple pour expliquer comment ajouter des pilotes et configurer l'arborescence des périphériques.

## 7.1 Modification de la configuration du noyau {#71-modifying-kernel-configuration}
Le système de configuration du noyau Linux se compose de trois parties:
- Makefile : Distribué dans le répertoire de haut niveau et dans divers sous-répertoires du code source du noyau Linux, il définit les règles de compilation du noyau Linux.

- Fichiers de configuration : Fournir aux utilisateurs des options de configuration. Par exemple, les fichiers Kconfig définissent les éléments de configuration. Pendant la compilation, le fichier arch/arm64/configs/armsom_linux_rk3588_defconfig est utilisé pour attribuer des valeurs à ces éléments de configuration.

- Outils de configuration : Inclure l'interpréteur de commande de configuration et l'interface utilisateur de configuration (Linux fournit des interfaces de configuration utilisateur basées sur l'interface de caractères, l'interface graphique Ncurses et l'interface graphique X Window System, correspondant respectivement à faire la configuration, faire menuconfig et faire xconfig).

Pour personnaliser le fichier de configuration, vous pouvez modifier la définition de RK_KERNEL_DEFCONFIG dans le fichier correspondant à l'appareil/rockchip/rk3588/ sur le tableau.
```
#Execute the command
make menuconfig KCONFIG_CONFIG=arch/arm64/configs/armsom_linux_rk3588_defconfig ARCH=arm64
```
![11](/img/advanced_manual/armsom-build/11.png)

<div className="armsom-image-caption">11</div>

Nous choisissons de configurer le pilote hym8563 pour le tableau. En appuyant sur "/" en mode d'entrée en anglais, vous pouvez rechercher. Saisissez "8563" pour localiser l'option de configuration :
![12](/img/advanced_manual/armsom-build/12.png)

<div className="armsom-image-caption">12</div>

Appuyez sur "1" pour sauter directement à l'option correspondante, puis appuyez sur la barre d'espace pour sélectionner le contenu.

Après modification, sélectionnez « Enregistrer » dans le coin inférieur droit. Remarque : Ne pas enregistrer sur le chemin d'origine. Au lieu de cela, sauvegardez sur .config. Ensuite, utilisez les commandes suivantes pour enregistrer le fichier defconfig et écraser le fichier de configuration original.
![13](/img/advanced_manual/armsom-build/13.png)

<div className="armsom-image-caption">13</div>

```
#Save the defconfig file
make savedefconfig ARCH=arm64

#Overwrite the original configuration file
cp defconfig arch/arm64/configs/armsom_linux_rk3588_defconfig
```
Si vous connaissez le nom du pilote, vous pouvez aussi l'ajouter ou le modifier directement dans le fichier armsom_linux_rk3588_defconfig.

## Fichiers de l'arborescence des périphériques 7.2 {#72-device-tree-files}
Dans les cartes de la série Sige, chaque carte a son propre arbre principal d'appareils, situé dans /boot/dtb
```
root@armsom:~# ls /boot/dtb/ -al
total 1708
drwxrwxr-x 3 root root   4096 Dec 23  2025 .
drwxr-xr-x 7 root root   4096 Aug 26 23:23 ..
drwxrwxr-x 2 root root   4096 Dec 23  2025 overlay
-rw-rw-r-- 1 root root 277578 Dec 23  2025 rk3576-armsom-cm5-io.dtb
-rw-rw-r-- 1 root root 280081 Dec 23  2025 rk3576-armsom-sige5.dtb
-rw-rw-r-- 1 root root 295991 Dec 23  2025 rk3576-evb1-v10-linux.dtb
-rw-rw-r-- 1 root root 278216 Dec 23  2025 rk3588-armsom-aim7-io.dtb
-rw-rw-r-- 1 root root 285123 Dec 23  2025 rk3588-armsom-sige7.dtb
-rw-rw-r-- 1 root root 286305 Dec 23  2025 rk3588-armsom-w3.dtb
```
L'arborescence principale utilisée par la carte est spécifiée par /boot/rk-kernel.dtb. rk-kernel.dtb est un lien symbolique pointant vers dtb/rk3588-armsom-sige7.dtb. Par conséquent, le système utilise cet arbre de périphérique pour démarrer. Si vous voulez changer l'arborescence de l'appareil :
```
#Navigate to the /boot directory
cd /boot

#Switch to boot with the rk3588-***.dtb device tree
ln -sf dtb/rk3588-***.dtb rk-kernel.dtb
```

## Fichiers de configuration 7.3 {#73-configuration-files}
Les fichiers de configuration sous /boot/uEnv peuvent configurer l'activation/désactivation des superpositions de l'arborescence des périphériques, les paramètres de démarrage du noyau et le noyau à démarrer.
```
root@armsom:/boot# ls /boot/uEnv/ -la
total 24
drwxrwxr-x 2 root root 4096 Aug 26  2025 .
drwxr-xr-x 7 root root 4096 Aug 26 23:23 ..
lrwxrwxrwx 1 root root   20 Aug 26  2025 uEnv.txt -> uEnvarmsom-sige7.txt
-rw-rw-r-- 1 root root  228 Dec 23  2025 uEnvArmsom.txt
-rw-rw-r-- 1 root root 1794 Dec 23  2025 uEnvarmsom-aim7-io.txt
-rw-rw-r-- 1 root root 2058 Dec 23  2025 uEnvarmsom-sige7.txt
-rw-rw-r-- 1 root root 1794 Dec 23  2025 uEnvarmsom-w3.txt
```
Les fichiers de configuration contiennent des informations telles que la version du noyau, les superpositions de l'arborescence des périphériques et les paramètres de démarrage.

## Superpositions de l'arbre de périphérique 7.4 {#74-device-tree-overlays}
Les superpositions de l'arborescence des périphériques sont situées dans /boot/dtb/overlay
```
root@armsom:/boot# ls /boot/dtb/overlay
rk3588-armsom-can1-m0.dtbo
rk3588-armsom-can1-m1.dtbo
......
```
Actuellement, elles incluent uniquement les configurations pour l'en-tête, la caméra et l'écran 40-pin du tableau. Vous pouvez vous référer à d'autres arbres de périphériques dans arch/arm64/boot/dts/rockchip/overlay dans le SDK pour ajouter les fonctionnalités requises.

Sur les images de Debian 12 et d’Ubuntu 22.04 créées avec la dernière version du SDK ArmSoM, exécutez [`sudo armsom-overlay`](/advanced-manual/overlay#menu-config). Sélectionnez les overlays souhaités parmi ceux que prend en charge votre carte, enregistrez les modifications et redémarrez la carte.

Vous pouvez aussi modifier `/boot/uEnv/uEnv.txt` manuellement, comme dans l’exemple ci-dessous pour la SiGE7.

```
#Modify the configuration file for your board
sudo vi /boot/uEnv/uEnv.txt

#Below is the content of the sige7 configuration file
uname_r=6.1.118-rk3588
initrd=initrd-6.1
size=0x1000000
cmdline="earlyprintk console=ttyFIQ0 console=tty1 consoleblank=0 loglevel=7 rootwait rw rootfstype=ext4"

enable_uboot_overlays=1
#overlay_start

#40pin
#dtoverlay=/dtb/overlay/rk3588-armsom-can1-m0.dtbo
......
#dtoverlay=/dtb/overlay/rk3588-armsom-uart7-m2.dtbo


# Display
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-display-1200x1900-10.1hd-overlay.dtbo

# CAM0
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-armsom-camera-m1-ov13850-csi0-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-armsom-camera-m3-sc132gs-csi0-overlay.dtbo
# CAM1
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-armsom-camera-m1-ov13850-csi1-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-armsom-camera-m3-sc132gs-csi1-overlay.dtbo

#overlay_end

```

Dans cet exemple, les overlays du connecteur à 40 broches, de la caméra et de l’écran sont en commentaire. Retirez le `#` en début de ligne `dtoverlay=` pour activer l’overlay ou remettez-le pour le désactiver. Enregistrez le fichier et redémarrez la carte.

## 7.5 Mise à jour du noyau {#75-updating-the-kernel}
Après avoir modifié les pilotes du noyau ou l'arborescence des périphériques, vous pouvez installer les paquets deb compilés à partir du SDK. Après exécution `./build.sh kernel`, quatre paquets d'installation seront générés dans le répertoire courant.
```
lhd@armsom:~/customized_project/armsom-sdk$ ls *.deb
linux-headers-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb  linux-image-6.1.118-rk3588-dbg_6.1.118-rk3588-203_arm64.deb
linux-image-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb    linux-libc-dev_6.1.118-rk3588-203_arm64.deb
```
- linux-headers-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb                         
Ce paquet contient le code source du noyau. Après l'installation, le code source du noyau sera copié dans /usr/src/linux-headers-6.1.118-rk3588.
- linux-image-6.1.118-rk3588-dbg_6.1.118-rk3588-203_arm64.deb                               
Ce paquet contient le noyau et les pilotes nécessaires au débogage, principalement utilisés pour débogage lorsque le système rencontre des erreurs ou des pannes (installation facultative).
- linux-image-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb                                   
Ce paquet comprend le noyau, les pilotes, les fichiers liés à l'arborescence des périphériques et les scripts de mise à jour.
- linux-libc-dev_6.1.118-rk3588-203_arm64.deb                                       
Ce paquet contient des fichiers d'en-tête pour libc (installation en option).

Il y a au total quatre paquets pour la mise à niveau, mais seulement deux doivent être installés :                
1.linux-headers-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb  
2.linux-image-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb  

Transférez ces deux paquets de mise à niveau dans n'importe quel répertoire du système de fichiers de la carte de développement via ADB ou SSH, puis exécutez la commande suivante pour les installer :
```
armsom@armsom:~$ sudo dpkg -i linux-*.deb
```
Après l'installation, redémarrez.
