---
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Deploy application"]
image: /img/armsom-social-card.png
sidebar_label: "4. Déploiement de la demande"
slug: /build-system-image/Deploy application
sidebar_position: 4
---

# 1. Déploiement de la demande {#1-deploy-application}
Nous avons souvent le besoin de créer une application et de la faire démarrer automatiquement au démarrage. Pour ce faire, il est possible de mettre en place un service Systemd. Ci-dessous, je vais utiliser la création d'un simple hello.service comme exemple pour vous guider dans la configuration de votre propre service Systemd sur une carte ArmSoM.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">Les scripts d'écriture 1.1</a><a href="#doc-section-2">1.2 créer un profil</a><a href="#doc-section-3">1.3 active hello-armsom.service</a><a href="#doc-section-4">2.1 La structure de composition du paquet de déb</a><a href="#doc-section-5">2.2 Construisez le paquet de déb</a><a href="#doc-section-6">2.3 Modifier le paquet deb</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## Les scripts d'écriture 1.1 {#11-write-scripts}
Écrivez un script hello.sh dans le répertoire /opt :
```
#!/bin/bash

for ((i=1; i<=3; i++))
do
    echo "hello,armsom!" >> /tmp/hello.log
    sleep 1
done
```
La fonction implémentée par ce script est d'imprimer la chaîne "Hello, ArmSoM!" trois fois par seconde dans le fichier /tmp/wello.log.

Ajouter les permissions d'exécution au script :
```
chmod +x hello.sh
```

<span id="doc-section-2" className="armsom-section-anchor" />

## 1.2 créer un profil {#12-create-profile}
Créez un fichier de configuration de service hello armom. dans le répertoire /etc/systemd/system/directory:
```
[Unit]
Description=Hello Armsom Service
After=network.target

[Service]
Type=simple
User=armsom
ExecStart=/opt/hello.sh
Restart=no
StandardOutput=journal

[Install]
WantedBy=multi-user.target
```
Le champ ExecutStart définit le script de démarrage automatique pour le service hello armom. as/opt/hello.sh. Lorsque nous enclencheons la fonction de démarrage de service hello., /opt/hello.sh sera exécuté après le démarrage

<span id="doc-section-3" className="armsom-section-anchor" />

## 1.3 active hello-armsom.service {#13-enable-hello-armsomservice}
Saisissez la commande 'sudo systemctl list unit files - type=service | grep hello' pour vérifier si hello.service a été ajouté à la liste de services
```
armsom@armsom:/etc/systemd/system$ sudo systemctl list-unit-files --type=service | grep hello
hello-armsom.service                         disabled        enabled
```
Vous pouvez voir que le service Hello. est dans un état handicapé. S'il n'y a pas d'affichage après avoir entré la commande ci-dessus, le service que vous avez créé a un problème et doit être soigneusement étudié. Rechargez systemd et activez les services :
```
# Reload systemd configuration
sudo systemctl daemon-reload

# Enable self startup upon startup
sudo systemctl enable hello-armsom.service

# Start the service immediately
sudo systemctl start hello-armsom.service

# View service status
sudo systemctl status hello-armsom.service

# View service logs
sudo journalctl -u hello-armsom.service -f
```

Saisissez la commande ci-dessus pour voir que le service Hello. est en cours d'exécution
```
armsom@armsom:~$ sudo systemctl status hello-armsom.service
○ hello-armsom.service - Hello Armsom Service
     Loaded: loaded (/etc/systemd/system/hello-armsom.service; enabled; preset: enabled)
     Active: inactive (dead) since Thu 2026-01-08 11:30:33 CST; 3s ago
   Duration: 3.059s
    Process: 3510 ExecStart=/opt/hello.sh (code=exited, status=0/SUCCESS)
   Main PID: 3510 (code=exited, status=0/SUCCESS)
        CPU: 15ms
armsom@armsom:~$
armsom@armsom:~$ cat /tmp/hello.log
hello,armsom!
hello,armsom!
hello,armsom!
```

# 2.Installer le paquet de déb {#2install-deb-package}
Deb package est un paquet d'installation dans le système Linux. Parfois, les logiciels d'installation Linux téléchargés en ligne apparaissent également sous la forme de package deb. Comme il est basé sur le paquet tar, il enregistre également les informations de permission du fichier (lire, écrire, exécuter), propriétaire, groupe d'utilisateurs, etc. Utilisez la commande & #160;: ` dpkg - l ` pour voir le système et quels paquets de déb sont installés.

<span id="doc-section-4" className="armsom-section-anchor" />

## 2.1 La structure de composition du paquet de déb {#21-the-composition-structure-of-the-deb-package}
Les paquets de Deb sont généralement divisés en deux parties:

1. Le contenu d'installation est similaire au répertoire racine de Linux, ce qui indique que le logiciel doit être installé dans le répertoire de fichiers du système Linux.
2. Informations de contrôle (placées dans le répertoire DEBIAN), il y a généralement plusieurs fichiers dans le répertoire DEBIAN comme suit.
- Changelog: Le fichier enregistre des informations telles que l'auteur, la version et la date de dernière mise à jour du paquet deb;
- Contrôle : les dossiers enregistrent des informations telles que le nom du paquet, le numéro de version, l'architecture, le responsable et la description;
- Droit d'auteur : le dossier enregistre certaines informations sur le droit d'auteur;
- Post script: Le script que le logiciel doit exécuter après avoir copié des fichiers de répertoires normaux vers le système.
- Fichier Postrm : Script qui doit être exécuté après la désinstallation du logiciel.
- Parmi eux, le contrôle, l'affiche et l'affiche sont des fichiers nécessaires.

<span id="doc-section-5" className="armsom-section-anchor" />

## 2.2 Construisez le paquet de déb {#22-build-deb-package}
Outils d'installation et dépendances :
```
sudo apt-get install build-essential debhelper make autoconf automake dpkg-dev fakeroot pbuilder gnupg
```
Créer le répertoire et les fichiers suivants :
```
armsom@armsom:~$ tree armsom-service/
armsom-service/
├── DEBIAN
│   ├── control
│   ├── postinst
│   └── postrm
├── etc
│   └── systemd
│       └── system
│           └── hello-armsom.service
└── opt
    └── hello.sh

6 directories, 5 files
```
DEBIAN/contrôle:
```
Package: armsom-service
Version: 1.0.0-1
Section: utils
Priority: optional
Architecture: arm64
Depends: bash, systemd
Maintainer: armsom <armsom@example.com>
Description: Armsom
 ```
 postinst:
 ```
 #!/bin/bash

if [ "$1" = "upgrade" ] || [ "$1" = "install" ];then
    echo "armsom-service installing"
    if [ -f "/opt/hello.sh" ]; then
        chmod +x /opt/hello.sh
        echo "✓ The execution permission of/opt/hello.sh has been set"
    fi

    systemctl enable hello-armsom
    systemctl start hello-armsom
fi
```
postrm
```
#!/bin/bash
if [ "$1" = "upgrade" ] ; then
    echo "upgrade"
elif [ "$1" = "remove" ] || [ "$1" = "purge" ] ; then
    echo "remove armsom-service"
    systemctl stop hello-armsom.service
    systemctl disable hello-armsom.service
fi

```
Paquetez le répertoire ci-dessus dans un fichier deb et installez-le sur la carte en utilisant la commande dpkg
```
dpkg-deb --build -Zgzip armsom-service armsom-service.deb
sudo dpkg -i armsom-service.deb
```

<span id="doc-section-6" className="armsom-section-anchor" />

## 2.3 Modifier le paquet deb {#23-modify-deb-package}
Voici une méthode générale:
```
#Extract the file from the package to the extract/ directory
dpkg -X rkwifibt-broadcom-firmware_1.0.0-1_arm64.deb extract/

#Extract the control information of the extracted package to the extract/DEBIAN/ directory
dpkg -e rkwifibt-broadcom-firmware_1.0.0-1_arm64.deb extract/DEBIAN/

#Modify file xxx

#Repackage the modified content
dpkg-deb --build -Zgzip extract/  *****.deb
```

