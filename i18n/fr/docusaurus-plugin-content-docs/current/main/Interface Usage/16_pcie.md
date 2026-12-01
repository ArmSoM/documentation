---
description: "Documentation technique officielle de ArmSoM pour PCIe Usage. Retrouvez les spécifications du produit, les étapes de configuration, les instructions d’utilisation et les références pour le développement embarqué."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "PCIe Usage"]
image: /img/armsom-social-card.png
sidebar_label: "16. Utilisation de PCIe"
slug: /interface-usage/pcie
sidebar_position: 16
---

# 16. Utilisation de PCIe {#16-pcie-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">16.1 Introduction à PCIe</a><a href="#doc-section-2">16.2 Contrôleurs PCIe sur RK3588</a><a href="#doc-section-3">Configuration des DTS 16.3 RK3588</a><a href="#doc-section-4">16.4 Comment utiliser les périphériques PCIe</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 16.1 Introduction à PCIe {#161-introduction-to-pcie}

PCIe (Périphéral Component Interconnect Express) est une norme d'interface série haute vitesse utilisée pour connecter la carte mère et les périphériques externes. Il est le successeur de la technologie PCI, visant à fournir une bande passante plus élevée et de meilleures performances.

- Transmission à grande vitesse : L'interface PCIe fournit une chaîne de transmission de données à grande vitesse qui peut être utilisée pour connecter divers périphériques matériels tels que cartes graphiques, périphériques de stockage, adaptateurs réseau, etc. Sa vitesse est généralement exprimée en nombre de bits de données transférés par seconde (p. ex. PCIe x1, x4, x8, x16, etc.), et la bande passante de chaque canal peut être élargie au besoin.
- Connexion point à point : PCIe adopte une architecture de connexion point à point, ce qui signifie que chaque appareil est directement connecté à la fente PCIe de la carte mère, sans partager de bande passante avec d'autres appareils. Cela aide à réduire la latence et à améliorer les performances.
- Prise en charge de la connexion à chaud : L'interface PCIe prend en charge la connexion à chaud, permettant aux utilisateurs d'ajouter ou de supprimer des périphériques PCIe pendant que l'ordinateur est en marche, sans avoir à redémarrer l'ordinateur.
- Large application: L'interface PCIe est largement utilisée pour connecter les cartes graphiques, les disques à l'état solide (SSD), les cartes d'extension, les adaptateurs réseau et d'autres appareils haute performance. Cela permet aux utilisateurs d'un ordinateur d'élargir et de mettre à niveau les performances et les fonctionnalités du système au besoin.

En résumé, PCIe est une norme d'interface série à grande vitesse, flexible et largement utilisée qui joue un rôle critique dans les systèmes informatiques modernes, fournissant une solution fiable pour connecter divers appareils externes.

<span id="doc-section-2" className="armsom-section-anchor" />

## 16.2 Contrôleurs PCIe sur RK3588 {#162-pcie-controllers-on-rk3588}

- RK3588 possède un total de contrôleurs 5 PCIe, avec la même IP matérielle mais différentes configurations. L'un d'eux est un mode DM 4-Lane qui peut supporter l'utilisation en tant qu'EP, tandis que les autres contrôleurs 2-Lane et 3 1-Lane ne peuvent être utilisés que comme RC.
- RK3588 possède deux types de PCIe PHYs, dont l'un est un PCIe 3.0 PHY avec les ports 2 et 4 voies, tandis que l'autre est un PCIe 2.0 PHY avec les ports 3, chacun étant un 2.0 1-Lane combiné avec SATA et USB.
- Les voies 4 du PCIe 3.0 PHY peuvent être divisées en fonction des besoins réels et après scission, le contrôleur correspondant doit être configuré raisonnablement. Toutes les configurations sont effectuées dans le DTS sans que le pilote soit modifié.
  ![pcie-control](/img/general-tutorial/interface-usage/pcie-control.png)

Les ressources matérielles de RK3588 PCIe et les relations correspondantes entre les nœuds de contrôleur PCIe et les nœuds PHY dans le logiciel sont indiquées dans la figure suivante:

![pcie-node](/img/general-tutorial/interface-usage/pcie-node.png)

<div className="armsom-image-caption">Nœud-pcié</div>


<span id="doc-section-3" className="armsom-section-anchor" />

## Configuration des DTS 16.3 RK3588 {#163-rk3588-dts-configuration}

### Interfaces 16.3.1 PCIe sur ArmSoM-W3 {#1631-pcie-interfaces-on-armsom-w3}

- Ici, nous utilisons la carte de développement ArmSoM-W3 comme exemple pour expliquer la configuration PCIe de RK3588.
- La carte de développement ArmSoM-W3 possède une interface 1 PCIe 3.0 x4 et deux interfaces PCIe 2.0, comme le montre la figure:

![pcie-armsom-w3](/img/general-tutorial/interface-usage/pcie-armsom-w3.png)

<div className="armsom-image-caption">Pcie-armsom-w3</div>


### Configuration DTS liée à 16.3.2 PCIe sur le ArmSoM-W3 Development Board : {#1632-pcie-related-dts-configuration-on-the-armsom-w3-development-board}

Généralement, selon le schéma, les broches d'alimentation, les broches de réinitialisation et le nœud de contrôleur PCIe correct et le nœud PHY sont configurés dans le DTS.

- Dans le noyau/arch/arm64/boot/dts/rockchip/rk3588-armsom-w3.dts, configurer comme suit:


<details className="armsom-long-code"><summary>Développer le code complet/les commandes et la sortie (original complet)</summary>

```bash
/ {
	vcc12v_dcin: vcc12v-dcin {
		compatible = "regulator-fixed";
		regulator-name = "vcc12v_dcin";
		regulator-always-on;
		regulator-boot-on;
		regulator-min-microvolt = <12000000>;
		regulator-max-microvolt = <12000000>;
	};

	vcc5v0_sys: vcc5v0-sys {
		compatible = "regulator-fixed";
		regulator-name = "vcc5v0_sys";
		regulator-always-on;
		regulator-boot-on;
		regulator-min-microvolt = <5000000>;
		regulator-max-microvolt = <5000000>;
		vin-supply = <&vcc12v_dcin>;
	};

	vcc3v3_pcie2x1l0: vcc3v3-pcie2x1l0 {
		compatible = "regulator-fixed";
		regulator-name = "vcc3v3_pcie2x1l0";
		regulator-min-microvolt = <3300000>;
		regulator-max-microvolt = <3300000>;
		enable-active-high;
		regulator-boot-on;
		regulator-always-on;
		gpios = <&gpio1 RK_PD2 GPIO_ACTIVE_HIGH>;
		startup-delay-us = <50000>;
		vin-supply = <&vcc5v0_sys>;
	};

	vcc3v3_pcie2x1l2: vcc3v3-pcie2x1l2 {
		compatible = "regulator-fixed";
		regulator-name = "vcc3v3_pcie2x1l2";
		regulator-min-microvolt = <3300000>;
		regulator-max-microvolt = <3300000>;
		startup-delay-us = <5000>;
		vin-supply = <&vcc_3v3_s3>;
	};

	vcc3v3_pcie30: vcc3v3-pcie30 {
		compatible = "regulator-fixed";
		regulator-name = "vcc3v3_pcie30";
		regulator-min-microvolt = <3300000>;
		regulator-max-microvolt = <3300000>;
		enable-active-high;
		gpios = <&gpio1 RK_PA4 GPIO_ACTIVE_HIGH>;
		startup-delay-us = <5000>;
		vin-supply = <&vcc5v0_sys>;
	};
}

&pcie2x1l0 {
	reset-gpios = <&gpio4 RK_PA5 GPIO_ACTIVE_HIGH>;
	vpcie3v3-supply = <&vcc3v3_pcie2x1l0>;
	status = "okay";
};

&pcie2x1l2 {
	reset-gpios = <&gpio3 RK_PB0 GPIO_ACTIVE_HIGH>;
	vpcie3v3-supply = <&vcc3v3_pcie2x1l2>;
	status = "okay";
};

&combphy1_ps {
	status = "okay";
};

&pcie30phy {
	rockchip,pcie30-phymode = <PHY_MODE_PCIE_AGGREGATION>;
	status = "okay";
};

&pcie3x4 {
	reset-gpios = <&gpio4 RK_PB6 GPIO_ACTIVE_HIGH>;
	vpcie3v3-supply = <&vcc3v3_pcie30>;
	status = "okay";
};
```

</details>


- pcie30phy, combphy1_ps: Nœuds PHY

- pcie3x4, pcie2x1l0, pcie2x1l2: Nœuds du contrôleur PCIe

- réinitialisation des gpios : Attribut de la broche de réinitialisation

- vcc3v3_pcie2x1l0, vcc3v3_pcie2x1l2, vcc3v3_pcie30: nœuds de broche d'alimentation

<span id="doc-section-4" className="armsom-section-anchor" />

## 16.4 Comment utiliser les périphériques PCIe {#164-how-to-use-pcie-devices}

Exécution `lspci` commande listera les informations sur tous les appareils PCI, y compris le fabricant, le modèle, l'adresse PCI, etc. La sortie est généralement fournie sous forme de texte et triée par ordre d'adresse du bus (BDF: Bus, Device, Function).

```bash
armsom@armsom:~$ lspci
0000:00:00.0 PCI bridge: Rockchip Electronics Co., Ltd Device 3588 (rev 01)
0000:01:00.0 Non-Volatile memory controller: Intel Corporation NVMe Optane Memory Series
0002:20:00.0 PCI bridge: Rockchip Electronics Co., Ltd Device 3588 (rev 01)
0002:21:00.0 Ethernet controller: Realtek Semiconductor Co., Ltd. RTL8125 2.5GbE Controller (rev 05)
0003:30:00.0 PCI bridge: Rockchip Electronics Co., Ltd Device 3588 (rev 01)
0003:31:00.0 Network controller: Broadcom Inc. and subsidiaries Device 449d (rev 02)
0004:40:00.0 PCI bridge: Rockchip Electronics Co., Ltd Device 3588 (rev 01)
0004:41:00.0 Ethernet controller: Realtek Semiconductor Co., Ltd. RTL8125 2.5GbE Controller (rev 05)
```

L'interface PCIe est couramment utilisée pour connecter les disques à haute vitesse à l'état solide (SSD). Ici, nous utilisons le contrôleur de mémoire non volatile (NVMe) produit par Intel Corporation comme exemple pour expliquer l'utilisation du contrôleur NVMe.

### 16.4.1 Utilisation du contrôleur NVMe {#1641-using-the-nvme-controller}

1. Vérifiez si le périphérique NVMe est reconnu :

  - Exécutez la commande suivante pour vérifier si le système reconnaît correctement le périphérique NVMe :

```bash
armsom@armsom:/$  lspci | grep NVMe
0000:01:00.0 Non-Volatile memory controller: Intel Corporation NVMe Optane Memory Series
```

Si vous voyez des informations sur un périphérique NVMe lié à Intel Corporation, cela signifie que l'appareil a été reconnu.

2. Trouvez le noeud de l'appareil :

```bash
ls /dev/nvme*
/dev/nvme0  /dev/nvme0n1
```

3. Afficher les informations de partition du périphérique:

```bash
armsom@armsom:/$ lsblk
NAME         MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS
mmcblk0      179:0    0 58.3G  0 disk
├─mmcblk0p1  179:1    0    4M  0 part
├─mmcblk0p2  179:2    0    4M  0 part
├─mmcblk0p3  179:3    0   64M  0 part
├─mmcblk0p4  179:4    0  128M  0 part
├─mmcblk0p5  179:5    0   32M  0 part
├─mmcblk0p6  179:6    0   14G  0 part
├─mmcblk0p7  179:7    0  128M  0 part
└─mmcblk0p8  179:8    0 43.9G  0 part
mmcblk0boot0 179:32   0    4M  1 disk
mmcblk0boot1 179:64   0    4M  1 disk
mmcblk1      179:96   0 29.7G  0 disk
├─mmcblk1p1  179:97   0  512M  0 part /boot/firmware
└─mmcblk1p2  179:98   0 29.2G  0 part /
nvme0n1      259:0    0 13.4G  0 disk /mnt
```


   Les périphériques NVMe sont généralement représentés dans le format /dev/nvmeXnY, où X est le numéro du périphérique NVMe, et Y le numéro de partition. Dans ce cas, le nom du périphérique NVMe est nvme0n1.

4. Formater comme système de fichiers EXT4 (exécutez l'opération de formatage selon vos besoins)

```bash
sudo mkfs.ext4 /dev/nvme0n1
```

5. Montez le dispositif

```bash
armsom@armsom:~$ sudo mount /dev/nvme0n1 /mnt
```

6. Affichage du chemin de montage

```bash
df -h
/dev/nvme0n1     14G   24K   13G   1% /mnt
```

ou

```bash
cat /proc/mounts  | grep nvme
/dev/nvme0n1 /mnt ext4 rw,relatime 0 0
```


7. Démonter le dispositif


```bash
umount /mnt
```

### 16.4.2 Essai de vitesse de lecture et d'écriture {#1642-read-and-write-speed-test}


 Utilisez la commande dd pour lire et écrire les tests :

  - Commande de test d'écriture & #160;:

```
sudo dd if=/dev/zero of=/dev/nvme0n1 bs=1M count=1000
```

Le paramètre si est le fichier d'entrée (habituellement /dev/zero, utilisé pour les tests d'écriture), le paramètre est le fichier de sortie (habituellement votre périphérique NVMe), le paramètre bs est la taille du bloc, et le paramètre de comptage est le nombre de blocs à exécuter.

 -  Lire la commande test & #160;:

```
sudo dd if=/dev/nvme0n1 of=/dev/null bs=1M count=1000
```

Les performances de lecture et d'écriture peuvent être affectées par divers facteurs, dont le modèle de l'appareil, la configuration du matériel et les conditions d'essai.
