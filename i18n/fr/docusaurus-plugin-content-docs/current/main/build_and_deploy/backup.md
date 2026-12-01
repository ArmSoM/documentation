---
description: "Documentation technique officielle de ArmSoM pour System backup. Retrouvez les spécifications du produit, les étapes de configuration, les instructions d’utilisation et les références pour le développement embarqué."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "System backup"]
image: /img/armsom-social-card.png
sidebar_label: "3. Sauvegarde système"
sidebar_position: 3
slug: /build-system-image/backup
---

# 1. Sauvegarde système {#1-system-backup}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">Sauvegarde système 1.1 Debian</a><a href="#doc-section-2">Opération 1.2 sur l'hôte Ubuntu</a><a href="#doc-section-3">1.3 Déployer le firmware</a><a href="#doc-section-4">2. Sauvegarde système Armbian</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## Sauvegarde système 1.1 Debian {#11-debian-system-backup}

### 1.1.1 Installation de SSH rsync {#111-installing-ssh-rsync}
```
sudo apt-get install ssh
sudo apt-get install rsync
```

### 1.1.2 Définir le mot de passe de l'utilisateur racine {#112-set-root-user-password}

```
sudo passwd root

#If the current user is already the root user, they can run it directly
passwd
```

### 1.1.3 Définir la connexion racine {#113-set-root-login}
**PermitRootLogin est l'un des éléments de configuration du service sshd, qui détermine si les utilisateurs root sont autorisés à se connecter au système par SSH. PermitRootLogin a les valeurs suivantes:**

1. **oui:Autoriser l'utilisateur root à se connecter via SSH**
2. **no:Prohiber l'utilisateur racine de se connecter à travers SSH**
3. **sans mot de passe:Seuls les utilisateurs root qui utilisent des clés publiques pour l'authentification sont autorisés à se connecter via SSH**
4. **commande forcée-seulement:Seuls les utilisateurs root qui authentifient par des commandes forcées (comme scp) sont autorisés à se connecter via SSH**

Modifier le fichier de configuration SSH pour vérifier le réglage de l'option PermitRootLogin. S'assurer que les utilisateurs root sont autorisés à se connecter

```
vi /etc/ssh/sshd_config

The default is:
#PermitRootLogin prohibit-password
change to:
PermitRootLogin yes
```

**Après avoir enregistré le fichier, redémarrez le service SSH :**

```
sudo systemctl restart sshd
```

### 1.1.4 Effacer les fichiers excédentaires du système {#114-clear-excess-files-from-the-system}

**Lors de la configuration de l'environnement de la carte de développement, il peut y avoir beaucoup de cache résiduel ou des fichiers temporaires. Vous pouvez d'abord nettoyer l'espace sur le tableau**

**Premièrement, utilisez la commande pour visualiser l'utilisation de l'espace disque**

```
du -sh /*
```

**Nettoyer les fichiers temporaires et le cache générés par le système**

```
sudo rm -rf /tmp/*
sudo rm -rf /var/tmp/*
sudo rm -rf /var/cache/
```

**Si la taille du firmware n'est pas requise dans cette étape, elle peut également être ignorée.**

<span id="doc-section-2" className="armsom-section-anchor" />

## Opération 1.2 sur l'hôte Ubuntu {#12-operation-on-ubuntu-host}

### 1.2.1 Installer SSH rsync {#121-install-ssh-rsync}

```
sudo apt-get install ssh
sudo apt-get install rsync
```

### 1.2.2 Synchroniser les fichiers de cartes de développement {#122-synchronize-development-board-files}

**Ping le tableau de développement pour assurer la communication entre l'hôte Ubuntu et le tableau de développement** **Ensuite, créez un répertoire sur l'hôte Ubuntu pour stocker le système de fichiers de cartes de développement exporté**

```
lhd@lhd:~/3576_rootfs_test$ mkdir rootfs
```

**Utilisez la commande suivante pour synchroniser le système de fichiers sur la carte de développement RK3576**

```
sudo rsync -avx root@192.168.100.123:/ rootfs
```

**Parmi eux:**

* **Root est le nom d'utilisateur du conseil de développement**
* **192.168.100.123 est l'adresse IP du tableau de développement, qui dépend de la situation réelle du tableau**
* **/:Le répertoire racine est le répertoire racine du tableau de développement**
* **rootfs : c'est le chemin vers le dossier rootfs créé sur l'hôte Ubuntu**

**Pour effectuer cette étape, l'utilisateur root est requis, comme mentionné plus haut sur la façon de configurer l'utilisateur root pour la connexion SSH**

**Le processus de synchronisation prend un certain temps, et après l'exécution de la commande, le système de fichiers de la carte de développement peut être synchronisé avec l'hôte Ubuntu**

### 1.2.3 Créer un fichier image {#123-create-an-image-file}

**Tout d'abord, utilisez la commande dd pour créer un fichier image vide**

```
lhd@armsom:~/3576_rootfs_test$ dd if=/dev/zero of=rk3576_rootfs.img  bs=1M count=7168
```

**où:**

* **/dev/zero:Un fichier de périphérique spécial utilisé pour générer un fichier d'une taille spécifiée avec un contenu zéro**
* **rk3576\_rootfs.img:Le fichier image à créer**
* **bs=1M :Chaque bloc lit et écrit des données 1M**
* **count=4096:Chaque bloc lit et écrit les données 1M**

**La taille réelle du compte ici peut être ajustée en fonction de la taille du système du tableau de développement**

### Fichier image format 1.2.4 {#124-format-image-file}

**Formater le fichier image en utilisant la commande suivante et ajouter l'étiquette de volume racine Linux**

```
sudo mkfs.ext4 -F -L linuxroot rk3576_rootfs.img
```

**Cette commande crée un système de fichiers ext4 sur le `rk3576_rootfs.img` fichier, qui peut être utilisé pour stocker des données ou comme un fichier d'image de disque.**

### 1.2.5 Remplissez le fichier image {#125-fill-in-image-file}

**Montez l'image du fichier racine et copiez le système de fichiers modifié. Utilisez la commande suivante pour terminer l'opération :**

```
mkdir rk3576_rootfs_mount
sudo mount rk3576_rootfs.img rk3576_rootfs_mount
sudo cp -rfp rootfs/* rk3576_rootfs_mount
```

**Après l'exécution de la commande précédente, il est nécessaire de désinstaller l'image**

```
sudo umount rk3576_mork3576_rootfs_mountunt
```

### 1.2.6 Simplifier les fichiers d'images {#126-simplify-image-files}


**Vérifiez l'intégrité du fichier image et réduisez la taille du fichier**

```
lhd@armsom:~/3576_rootfs_test$ sudo e2fsck -p -f rk3576_rootfs.img
linuxroot: 97295/655360 files (0.1% non-contiguous), 1442978/2621440 blocks
lhd@armsom:~/3576_rootfs_test$ sudo resize2fs -M rk3576_rootfs.img
resize2fs 1.46.5 (30-Dec-2021)
Resizing the filesystem on rk3576_rootfs.img to 1556652 (4k) blocks.
The filesystem on rk3576_rootfs.img is now 1556652 (4k) blocks long.
```

**Ainsi, une image système contenant la carte de développement originale complète a été obtenue**

<span id="doc-section-3" className="armsom-section-anchor" />

## 1.3 Déployer le firmware {#13-deploy-firmware}

**Après avoir obtenu le firmware, il est nécessaire de le tester et de déployer le firmware pour rebrûler l'image du système de fichiers racine sur le panneau de développement pour tester** 
![rkdevtool](/img/rkdevtool.png)

<div className="armsom-image-caption">rkdevtool</div>


**1 .Burn firmware pour les tableaux de développement sans applications déployées**

**2.Power sur la carte de développement et le mettre en mode Loader. Utilisez l'outil de gravure Rockchip RKDevToolv3.28, sélectionnez la partition rootfs, cliquez sur la table de partition du périphérique pour confirmer l'emplacement de la partition, et finalement sélectionnez le firmware comme indiqué dans la figure ci-dessus**

**3.Entrez le système pour confirmer l'existence des fichiers précédemment déployés**

<span id="doc-section-4" className="armsom-section-anchor" />

## 2. Sauvegarde système Armbian {#2-armbian-system-backup}

Il est recommandé d'utiliser le `armbian-config` outil pour sauvegarder une carte SD. [Sauvegarde de configuration Armbian](/fr/getting-start/armbian-config#103-example-usage)

Suivez le script ci-dessous pour générer une image de sauvegarde :


<details className="armsom-long-code"><summary>Développer le code complet/les commandes et la sortie (original complet)</summary>

```
#!/bin/bash

# The following operations are performed on the USB partition to avoid affecting local storage. The USB partition is mounted on/mnt

# Root partition type of GPT partition table
PARTITION_TYPE_UUID_ROOT="B921B045-1DF0-41C3-AF44-4C6F280D3FAE"

# Create an empty image
truncate --size=6500M sdcard.img

# Create a root partition starting from 16MiB
echo "1 : name=\"rootfs\", start=16MiB, type=${PARTITION_TYPE_UUID_ROOT}"|sfdisk --label gpt sdcard.img

# Create a loop device
losetup -fP ./sdcard.img

# Create root partition mount directory
mkdir -p rootfs_mount

# Create an ext4 partition
sudo mkfs.ext4 /dev/loop0p1

# Get root partition uuid
rootfs_uuid=$(blkid -s UUID -o value /dev/loop0p1)

# Mount root partition
sudo mount /dev/loop0p1 ./rootfs_mount/

# Transfer the local disk file rsync to the mounted root partition
sudo rsync -aHWh -X --exclude="/dev/*" --exclude="/proc/*" --exclude="/run/*" --exclude="/tmp/*" --exclude="/sys/*" --exclude="/mnt/*" --info=progress0,stats1 / ./rootfs_mount/

# Modify the root partition uuid in the kernel startup parameters
sudo sed -i "s|^rootdev=UUID.*$|rootdev=UUID=${rootfs_uuid}|g" ./rootfs_mount/boot/armbianEnv.txt
sudo sed -i "s|^UUID.*$|UUID=${rootfs_uuid}|g"  ./rootfs_mount/etc/fstab

# Automatically resize partition size upon startup
sudo chroot ./rootfs_mount/ systemctl --no-reload enable armbian-resize-filesystem.service

# Synchronize disk write operations
sudo sync

# Uninstall root partition
sudo umount ./rootfs_mount

# Install uboot onto the loop image
source /usr/lib/u-boot/platform_install.sh
write_uboot_platform $DIR /dev/loop0

# Uninstall loop device
losetup -D

# The generated sdcard.img is the same as a normal Armbian image, and can be written to both EMMC and SD cards. After entering the system, you need to run the command sudo systemctl start Armbian-resite-filesystem.service to expand the partition to its normal size
```

</details>


Graver sur la partition de carte SD :

`sudo dd if=./sdcard.img of=/dev/mmcblk1 bs=4M status=progress conv=sync`
