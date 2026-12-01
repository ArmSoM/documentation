---
description: "Documentation technique officielle de ArmSoM pour Camera Usage. Retrouvez les spécifications du produit, les étapes de configuration, les instructions d’utilisation et les références pour le développement embarqué."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Camera Usage"]
image: /img/armsom-social-card.png
sidebar_label: "11. Utilisation de la caméra"
slug: /interface-usage/camera
sidebar_position: 11
---

# 11. Utilisation de la caméra {#11-camera-usage}

MIPI-CSI (Mobile Industry Processor Interface - Camera Serial Interface) est une norme d'interface haute vitesse et de faible puissance utilisée pour connecter des capteurs et des processeurs d'images, largement appliquée dans les appareils mobiles, les systèmes embarqués et d'autres appareils électroniques. MIPI-CSI fournit un moyen rapide et efficace de transmettre des vidéos et des images haute résolution du module de la caméra au processeur.

L'interface MIPI-CSI est composée des composants suivants:

- Lignes de données (D0, D1, D2, etc.): Ces lignes de données sont utilisées pour transmettre des données d'image de l'appareil photo au processeur.
- Ligne d'horloge (CLK): La ligne d'horloge fournit des signaux de synchronisation entre la caméra et le processeur.
- Récepteur MIPI-CSI (CSI-Receiver) : Situé sur le processeur, le récepteur reçoit les données et les signaux d'horloge MIPI.
- Émetteur MIPI-CSI (CSI-Transmetteur) : Situé sur la caméra, l'émetteur envoie des données d'image au processeur.
- Les normes MIPI-CSI prennent en charge différents taux de données, selon l'implémentation spécifique (comme MIPI-CSI2 ou MIPI-CSI3).

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">Exemple d'utilisation de la caméra 11.1</a><a href="#doc-section-2">Schéma de la voie matérielle 11.2 RK3588</a><a href="#doc-section-3">11.3 RK3588 Chemin de l'appareil photo:</a><a href="#doc-section-4">Analyse de lien 11.4 :</a><a href="#doc-section-5">11.5 Vérifiez les informations de la caméra</a><a href="#doc-section-6">Caméra de prévisualisation 11.6</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## Exemple d'utilisation de la caméra 11.1 {#111-camera-usage-example}

### Pins de caméra 11.1.1 {#1111-camera-pins}

Les produits ArmSoM avec le support MIPI-CSI sont compatibles avec la [ArmSoM appareil photo-module1](./armsom-camera-module1).

Dans les produits ArmSoM, la broche MIPI-CSI 1 se connecte à la broche 1 du module caméra.

![cm5-camera](/img/general-tutorial/interface-usage/cm5-camera.png)

<div className="armsom-image-caption">cm5-caméra</div>


### Interface de communication caméra activée 11.1.2 {#1112-enabling-camera-communication-interface}

Dans le système d'exploitation Ubuntu/debian, le fichier txt/boot/uEnv/uEnv. est utilisé pour configurer les paramètres de démarrage du système et les plugins arborescence de périphériques. Vous pouvez modifier ce fichier pour activer ou désactiver les superpositions de périphériques MIPI-CSI.

Pour vérifier ou activer les superpositions de périphériques liées à MIPI-CSI, suivez les étapes suivantes :

- **Configuration de superposition de l'arborescence des périphériques**

Ouvrir le fichier : Ouvrez le fichier /boot/uEnv/uEnv. txt à travers le terminal, par exemple :

```bash
root@armsom:/home/armsom# sudo vi /boot/uEnv/uEnv.txt
```

Voici un exemple d'activation d'armom-sige5-camera-ov13850-cs0. Pour ouvrir les brasom-sige5-camera-ov13850-cs0, utilisez ce qui suit:

```
# CAM0
dtoverlay=/dtb/overlay/rk3576-armsom-sige5-camera-ov13850-cs0-overlay.dtbo
# CAM1
dtoverlay=/dtb/overlay/rk3576-armsom-sige5-camera-ov13850-cs1-overlay.dtbo
```

Supprimer `#` avant dtoverlay, après avoir édité, enregistrez le fichier et quittez l'éditeur pour redémarrer le système pour que la configuration prenne effet :

```bash
// Run sync first
armsom@armsom:/boot# sync
armsom@armsom:/boot# sudo reboot
```

:::tip
- **Q:** Si je coupe le système directement, y a-t-il un risque que le fichier ne soit pas modifié ou que le système de recouvrement ne démarre pas?
- **A:** Lorsque vous êtes en panne ou que vous êtes en panne, il est possible que les fichiers n'aient pas été synchronisés de la mémoire (RAM) au stockage (p. ex. disque dur ou SSD). Le système d'exploitation stocke généralement les données en mémoire et les écrit sur disque périodiquement. Pour éviter cette question, il est recommandé de lancer le `sync` commande avant de s'éteindre pour s'assurer que toutes les données sont écrites sur le disque avant de s'éteindre ou de s'éteindre. 
:::

- **Vérifier si ArmSoM Camera-Module1 est activé**

Après avoir permis `armsom-camera-module1` Vous pouvez vérifier le journal de démarrage une fois que le module de la caméra est connecté et allumé, vous pouvez redémarrer le panneau.

```
armsom@armsom:~$ dmesg | grep ov13850
[    3.481341] platform csi2-dphy3: Fixed dependency cycle(s) with /i2c@2ac70000/ov13850_1@10
[    3.482159] platform csi2-dphy0: Fixed dependency cycle(s) with /i2c@2ac80000/ov13850@10
[    3.574146] ov13850 5-0010: driver version: 00.01.05
[    3.574179] ov13850 5-0010: Failed to get power-gpios, maybe no use
[    3.574217] ov13850 5-0010: Looking up avdd-supply from device tree
[    3.574225] ov13850 5-0010: Looking up avdd-supply property in node /i2c@2ac80000/ov13850@10 failed
[    3.574256] ov13850 5-0010: supply avdd not found, using dummy regulator
[    3.574332] ov13850 5-0010: Looking up dovdd-supply from device tree
[    3.574340] ov13850 5-0010: Looking up dovdd-supply property in node /i2c@2ac80000/ov13850@10 failed
[    3.574358] ov13850 5-0010: supply dovdd not found, using dummy regulator
[    3.574383] ov13850 5-0010: Looking up dvdd-supply from device tree
[    3.574390] ov13850 5-0010: Looking up dvdd-supply property in node /i2c@2ac80000/ov13850@10 failed
[    3.574407] ov13850 5-0010: supply dvdd not found, using dummy regulator
[    3.574433] ov13850 5-0010: could not get default pinstate
[    3.574438] ov13850 5-0010: could not get sleep pinstate
[    3.579394] ov13850 5-0010: Detected OV00d850 sensor, REVISION 0xb2
[    3.619842] ov13850 5-0010: Consider updating driver ov13850 to match on endpoints
[    3.619848] rockchip-csi2-dphy csi2-dphy0: dphy0 matches m00_b_ov13850 5-0010:bus type 5
```

<span id="doc-section-2" className="armsom-section-anchor" />

## Schéma de la voie matérielle 11.2 RK3588 {#112-rk3588-hardware-path-block-diagram}

![rockchip-camera-hardware-phy](/img/general-tutorial/interface-usage/camera-hardware-phy.png)

<div className="armsom-image-caption">matériel de camera-chip-roche</div>


- Le RK3588 prend en charge les modules matériels du FSI 2, et chaque périphérique du FSI peut virtualiser plusieurs nœuds virtuels. Le logiciel lit les données d'image de DDR pour chaque chemin à son tour et les traite à travers le FAI. Pour les solutions multicaméra, il est recommandé de distribuer uniformément le flux de données aux deux FSI.

- Reprise : désigne les données recueillies dans le DDR après avoir passé par VICAP, et après que l'application obtient les données, l'adresse tampon est poussée vers le FSI, puis le FSI obtient les données d'image à partir du DDR.

<span id="doc-section-3" className="armsom-section-anchor" />

## 11.3 RK3588 Chemin de l'appareil photo: {#113-rk3588-camera-path}

**Soutien multicapteurs :**

- Un seul ISP matériel prend en charge jusqu'à 4 multiplexed paths, et les résolutions prises en charge pour le multiplexage ISP sont les suivantes:
- 2 chemins multiplexés: résolution maximale 3840x2160, configuration correspondante DTS 2 rkisp_vir périphériques.
- 3 ou 4 chemins multiplexés: résolution maximale 2560x1536, configuration correspondante DTS 3 ou 4 rkisp_vir périphériques.
- Le matériel supporte la collecte jusqu'à 7 chemins de capteur: 6 MIPI + 1 DVP, et le chemin logiciel pour plusieurs capteurs est le suivant:

**Le diagramme suivant montre le lien de connexion de la caméra RK3588, qui peut prendre en charge jusqu'à 7 caméras.**
![rockchip-camera-entity](/img/general-tutorial/interface-usage/camera-entity.png)

<div className="armsom-image-caption">l'entité de la puce de roche-caméra-entité</div>


<span id="doc-section-4" className="armsom-section-anchor" />

## Analyse de lien 11.4 : {#114-link-analysis}

![rockchip-camera-entity-single](/img/general-tutorial/interface-usage/camera-entity-single.png)

<div className="armsom-image-caption">pierre-caméra-entité-single</div>


- Dans la figure: mipi camera2---&gt; <font color="red" size="3">csi2_dphy1</font> ---> mipi2_csi2 ---> rkcif_mipi_lvds2--->rkcif_mipi_lvds2_sditf --->rkisp0_vir2

- Noeud correspondant: imx415 ---&gt; <font color="red" size="3">csi2_dphy0</font> ---> mipi2_csi2 ---> rkcif_mipi_lvds2--->rkcif_mipi_lvds2_sditf --->rkisp0_vir2

- Relation de liaison : capteur---&gt; csi2 dphy----&gt;mipi csi host---&gt;vicap

- Analyse de liaison solide : Capteur de caméra ---&gt; dphy ---&gt; Module mipi_csi2 analyse le protocole mipi ---&gt; vicap <font color="red" size="3">( le nœud rkcif représente vicap )</font>

- Analyse des liens dashed : vicap ---&gt; rkcif_mipi_lvds2_sditf ---&gt; isp

:::tip

La relation de lien entre chaque nœud vicap et le FSI est indiquée par le nœud XXX_sditf qui est pratiquement créé pour correspondre à cette relation. 
:::


<span id="doc-section-5" className="armsom-section-anchor" />

## 11.5 Vérifiez les informations de la caméra {#115-check-camera-information}

### 11.5.1 Vérifiez si la caméra est montée sur le bus I2C {#1151-check-if-camera-is-mounted-on-the-i2c-bus}

```bash
root@armsom:/# i2cdetect -y 5
     0  1  2  3  4  5  6  7  8  9  a  b  c  d  e  f
00:                         -- -- -- -- -- -- -- --
10: UU -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
20: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
30: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
40: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
50: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
60: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
70: -- -- -- -- -- -- -- --
```

### 11.5.2 Vérifier la topologie {#1152-check-topology}

```bash
root@armsom:/home/armsom# media-ctl -d /dev/media0 -p
```

### 11.5.3 Vérifier les fichiers dans le système de fichiers Sys {#1153-check-files-in-sys-filesystem}

Le noyau assigne des fichiers de description d'information de périphérique pour la caméra dans le `/sys/class/video4linux` répertoire.

```bash
armsom@armsom:~$ grep ov13850 /sys/class/video4linux/v*/name
/sys/class/video4linux/v4l-subdev2/name:m00_b_ov13850 5-0010
```

Trouvez le nœud vidéo correspondant de la caméra:

```bash
armsom@armsom:~$ grep "" /sys/class/video4linux/v*/name | grep mainpath
/sys/class/video4linux/video22/name:rkisp_mainpath
/sys/class/video4linux/video31/name:rkisp_mainpath
```

Dans le ArmSoM-Sige5, les nœuds à double caméra sont : video22 et video31.

### 11.5.4 Trouver tous les appareils photo {#1154-find-all-camera-devices}


<details className="armsom-long-code"><summary>Développer le code complet/les commandes et la sortie (original complet)</summary>

```bash
armsom@armsom:~$ v4l2-ctl --list-devices
rkisp-statistics (platform: rkisp):
        /dev/video29
        /dev/video30
        /dev/video38
        /dev/video39

rkcif-mipi-lvds2 (platform:rkcif):
        /dev/media0
        /dev/media1

rkcif (platform:rkcif-mipi-lvds2):
        /dev/video0
        /dev/video1
        /dev/video2
        /dev/video3
        /dev/video4
        /dev/video5
        /dev/video6
        /dev/video7
        /dev/video8
        /dev/video9
        /dev/video10

rkcif (platform:rkcif-mipi-lvds4):
        /dev/video11
        /dev/video12
        /dev/video13
        /dev/video14
        /dev/video15
        /dev/video16


        /dev/video17
        /dev/video18
        /dev/video19
        /dev/video20
        /dev/video21

rkisp_mainpath (platform:rkisp0-vir0):
        /dev/video22
        /dev/video23
        /dev/video24
        /dev/video25
        /dev/video26
        /dev/video27
        /dev/video28
        /dev/media2

rkisp_mainpath (platform:rkisp1-vir1):
        /dev/video31
        /dev/video32
        /dev/video33
        /dev/video34
        /dev/video35
        /dev/video36
        /dev/video37
        /dev/media3
```

</details>


Ici, `/dev/video22` et `/dev/video31` sont les appareils de la caméra.

### 11.5.5 Vérifier les formats pris en charge pour l'aperçu {#1155-check-supported-formats-for-preview}

Voici le résultat de la requête de la caméra ov13850 sur le nœud vidéo22:

```bash
root@armsom:/# v4l2-ctl -d /dev/video22 --list-formats-ext
ioctl: VIDIOC_ENUM_FMT
        Type: Video Capture Multiplanar

        [0]: 'UYVY' (UYVY 4:2:2)
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
        [1]: 'NV16' (Y/UV 4:2:2)
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
        [2]: 'NV61' (Y/VU 4:2:2)
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
        [3]: 'NV21' (Y/VU 4:2:0)
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
        [4]: 'NV12' (Y/UV 4:2:0)
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
        [5]: 'NM21' (Y/VU 4:2:0 (N-C))
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
        [6]: 'NM12' (Y/UV 4:2:0 (N-C))
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
```

### 11.5.6 View Toutes les informations sur l'appareil {#1156-view-all-device-information}


<details className="armsom-long-code"><summary>Développer le code complet/les commandes et la sortie (original complet)</summary>

```bash
root@armsom:/# v4l2-ctl --all --device /dev/video22
Driver Info:
        Driver name      : rkisp_v10
        Card type        : rkisp_mainpath
        Bus info         : platform:rkisp-vir1
        Driver version   : 2.9.0
        Capabilities     : 0x84201000
                Video Capture Multiplanar
                Streaming
                Extended Pix Format
                Device Capabilities
        Device Caps      : 0x04201000
                Video Capture Multiplanar
                Streaming
                Extended Pix Format
Media Driver Info:
        Driver name      : rkisp-vir1
        Model            : rkisp0
        Serial           :
        Bus info         : platform:rkisp-vir1
        Media version    : 6.1.99
        Hardware revision: 0x00000000 (0)
        Driver version   : 6.1.99
Interface Info:
        ID               : 0x03000007
        Type             : V4L Video
Entity Info:
        ID               : 0x00000006 (6)
        Name             : rkisp_mainpath
        Function         : V4L2 I/O
        Pad 0x01000009   : 0: Sink
          Link 0x0200000a: from remote pad 0x1000004 of entity 'rkisp-isp-subdev' (Unknown V4L2 Sub-Device): Data, Enabled
Priority: 2
Format Video Capture Multiplanar:
        Width/Height      : 2112/1568
        Pixel Format      : 'NV12' (Y/UV 4:2:0)
        Field             : None
        Number of planes  : 1
        Flags             :
        Colorspace        : Default
        Transfer Function : Default
        YCbCr/HSV Encoding: Default
        Quantization      : Full Range
        Plane 0           :
           Bytes per Line : 2112
           Size Image     : 4967424
Selection Video Capture: crop, Left 0, Top 0, Width 2112, Height 1568, Flags:
Selection Video Capture: crop_bounds, Left 0, Top 0, Width 2112, Height 1568, Flags:
Selection Video Output: crop, Left 0, Top 0, Width 2112, Height 1568, Flags:
Selection Video Output: crop_bounds, Left 0, Top 0, Width 2112, Height 1568, Flags:

Image Processing Controls

                     pixel_rate 0x009f0902 (int64)  : min=0 max=1000000000 step=1 default=1000000000 value=120000000 flags=read-only, volatile
```

</details>


### 11.5.7 Switch vers d'autres résolutions {#1157-switch-to-other-resolutions}

OV13850 prend en charge plusieurs résolutions de sortie, par défaut est 2112/1568. Maintenant, changez la résolution de sortie en 4224x3136.
```
media-ctl -d /dev/media0 --set-v4l2 '"m00_b_ov13850 5-0010":0[fmt:SBGGR10_1X10/4224x3136]'
media-ctl -d /dev/media2 --set-v4l2 '"rkcif-mipi-lvds1":0[fmt:SBGGR10_1X10/4224x3136]'
```
D'autres résolutions peuvent également être formulées de la même manière que ci-dessus.

### Capture de la caméra 11.5.8 {#1158-camera-capture}
Dans ArmSoM Sige7, la commande de prévisualisation pour Camera est :

- Démarrer le service RKAIQ 3A:

```bash
systemctl restart rkaiq_3A.service
```
- capture d'écran & #160;:
```bash
v4l2-ctl -d /dev/video22 --set-fmt-video=width=2112,height=1568,pixelformat=NV12 --stream-mmap=3 --stream-skip=30 --stream-to=/mnt/output.yuv --stream-count=1 --stream-poll
```
De cette façon, vous pouvez utiliser ISP pour traiter le fichier yuv avec de bons résultats

![rockchip-camera-gts](/img/general-tutorial/interface-usage/camera-gts.png)

<div className="armsom-image-caption">camée-camée-gts</div>


<span id="doc-section-6" className="armsom-section-anchor" />

## Caméra de prévisualisation 11.6 {#116-preview-camera}
Les formats de commande, les résolutions et les taux d'images suivants peuvent être modifiés en fonction des besoins réels :
```bash
gst-launch-1.0 v4l2src device=/dev/video22 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videoconvert ! \
    autovideosink

gst-launch-1.0 v4l2src device=/dev/video31 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videoconvert ! \
    autovideosink
```

## Développement d'applications de caméras 11.7 {#117-camera-application-development}

Les clients peuvent développer des applications liées à la caméra en fonction de leurs besoins. Voici un exemple d'application à double caméra développée à l'aide de QT :

![rockchip-camera-two](/img/general-tutorial/interface-usage/camera-two.png)

<div className="armsom-image-caption">Caméra-chip-deux</div>


:::tip
 Actuellement, le système Armbian ne supporte pas les services 3A, de sorte que la correction ISP pour l ' étalonnage des images de la caméra ne peut pas être activée. Les clients qui ont besoin de la fonctionnalité de la caméra peuvent utiliser le système Debian, qui est officiellement pris en charge par Rockchip. Si une caméra n'est pas prise en charge par Debian, les clients peuvent contacter le support officiel ArmSoM pour obtenir de l'aide. 
:::
