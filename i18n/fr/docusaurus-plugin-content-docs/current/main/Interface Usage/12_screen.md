---
description: "Documentation technique officielle de ArmSoM pour Screen&Touch Usage. Retrouvez les spécifications du produit, les étapes de configuration, les instructions d’utilisation et les références pour le développement embarqué."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Screen&Touch Usage"]
image: /img/armsom-social-card.png
sidebar_label: "12. Utilisation de l'écran et des outils"
slug: /interface-usage/screen
sidebar_position: 12
---

# 12. Utilisation de l'écran et des outils {#12--screentouch-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">Écran 12.1 Mipi</a><a href="#doc-section-2">12.2 HDMI</a><a href="#doc-section-3">Typec 12.3 (affichage numérique)</a><a href="#doc-section-4">Méthodes de débogage de l'écran 12.4</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## Écran 12.1 Mipi {#121-mipi-screen}

ArmSoM produits avec MIPI-DSI support adaptation à la [ArmSoM Affichage 10 HD] module

Raccordez le câblage selon le diagramme suivant

![sige7-display-10-hd](/img/general-tutorial/display-10-hd.png)

<div className="armsom-image-caption">Sige7-affichage-10-hd</div>


:::caution
 L ' interface MIPI-DSI ne supporte pas les opérations de swap à chaud. Ne pas connecter ou déconnecter l'écran d'affichage pendant que le système est allumé. La connexion ou la déconnexion pendant l'alimentation en courant peut provoquer un court-circuit dans le circuit, qui peut déclencher l'arrêt automatique du mécanisme de protection de la carte. Dans les cas graves, il peut endommager l'interface de la puce ou la brûler. 
:::

### 12.1.2 Activer l'interface de communication MIPI-DSI {#1212-enable-mipi-dsi-communication-interface}

L'interface MIPI-CSI est désactivée par défaut et doit être activée pour être utilisée

Dans le système d'exploitation Ubuntu/debian, le fichier txt/boot/uEnv/uEnv. est utilisé pour configurer les paramètres de démarrage du système et les plugins arborescence de périphériques.

Si vous souhaitez vérifier ou activer les plugins de périphérique liés à MIPI-DSI, vous pouvez suivre ces étapes :

-* * Configuration du plugin de l'arborescence de l'appareil**

Ouvrir le fichier : Ouvrez le fichier /boot/uEnv/uEnv. txt à travers le terminal, par exemple :

```bash
root@armsom:/home/armsom# sudo vi /boot/uEnv/uEnv.txt
```

En prenant l'activation d'un armsom sige5-display-10hd comme exemple, ouvrez l'armsom sige5-display-10hd comme suit:

```bash
# Display
dtoverlay=/dtb/overlay/rk3588-armsom-sige7-display-1200x1900-10.1hd-overlay.dtbo
```

Supprimer `#` avant dtoverlay, après avoir édité, enregistrez le fichier et quittez l'éditeur pour redémarrer le système pour que la configuration prenne effet :

```bash
// Run sync first
armsom@armsom:/boot# sync
armsom@armsom:/boot# sudo reboot
```

-Vérifier si l'affichage ArmSoM 10 HD est activé**

Après avoir activé le plugin arborescence de périphérique armom-sige7-display-10hd, redémarrez la carte pour afficher l'écran mipi DSI affichant les journaux système écran/terminal

:::tip
 -Q1: Si la puissance est directement débranchée et redémarrée, peut-elle entraîner une défaillance de démarrage de fichiers non modifiés ou de système de superposition? -A1: Lorsque la débranchation ou l'arrêt forcé est effectué, il peut y avoir une situation où les fichiers ne sont pas synchronisés de la mémoire (RAM) aux périphériques de stockage (comme les disques durs, les SSD) en temps opportun. C'est parce que les systèmes d'exploitation stockent généralement temporairement les données en mémoire et les écrivent périodiquement sur disque. Pour éviter ce problème, il est recommandé d'exécuter la commande « sync » avant de s'arrêter pour s'assurer que toutes les données ont été écrites sur le disque, puis débrancher ou arrêter. 
:::

<span id="doc-section-2" className="armsom-section-anchor" />

## 12.2 HDMI {#122-hdmi}

HDMI est activé par défaut

|Modèle | Sige7 | Sige5 | Sige3 | Sige1 | LM7 (w3) | CM5|
| ----- |  ----- | ------ |----- | ----- |----- |----- |
|Résolution | 8Kp60 | 4Kp120 | 4Kp60 | 4Kp60 | 8Kp60 | 4Kp120|

1. Connectez les produits ArmSoM et les moniteurs HDMI en utilisant des câbles HDMI
2. Si le moniteur HDMI a une sortie image après le démarrage du système Linux, il indique que l'interface HDMI fonctionne correctement

:::tip
 Notez que de nombreux ordinateurs portables sont équipés d ' une interface HDMI, mais que l ' interface HDMI de l ' ordinateur portable n ' a généralement qu ' une fonction de sortie et n ' a pas la fonction HDMI en fonction, ce qui signifie qu ' il ne peut pas afficher la sortie HDMI d ' autres appareils sur l ' écran de l ' ordinateur portable. Lorsque vous voulez connecter le HDMI de la carte de développement à l'interface HDMI de votre ordinateur portable, veuillez d'abord confirmer que votre ordinateur portable supporte le HDMI en fonction. Lorsque HDMI n'affiche pas, veuillez d'abord vérifier si le système que vous utilisez a une version de bureau. Si c'est une version serveur, seul le terminal peut être vu 
:::

#### Essai d'affichage 12.2.1 HDMI vers VGA {#1221-hdmi-to-vga-display-test}
1. Les accessoires suivants doivent être préparés -HDMI au convertisseur VGA -Un câble VGA, supportant l'écran d'interface VGA

2. L'essai d'affichage HDMI à VGA est le suivant :

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">Sige-hdmi-vga</div>


:::tip
 Lorsque vous utilisez l'écran HDMI vers VGA, les produits ArmSoM Sige et les systèmes Linux ne nécessitent aucun réglage, tant que l'interface HDMI de la carte de développement peut s'afficher normalement. Donc, s'il y a des problèmes lors des essais, veuillez vérifier s'il y a des problèmes avec le convertisseur HDMI vers VGA, le câble VGA et le moniteur. 
:::

<span id="doc-section-3" className="armsom-section-anchor" />

## Typec 12.3 (affichage numérique) {#123-typec-dp-display}

Le support d'affichage DP dépend du panneau, du routage du carte porteuse et de l'image du système.

|Modèle | Sige7 | Sige5 | Sige3 | Sige1 | LM7 (w3) | CM5|
| ----- |  ----- | ------ |----- | ----- |----- |----- |
| Limite de résolution | 7680×4320@30Hz | 4K@120Hz | Pas de PDD de type C | Pas de PDD de type C | W3: 7680×4320@30Hz | CM5: 4K@120Hz, routage du carte porteuse requis |

Il s'agit de limites de spécification d'interface, pas de modes garantis pour chaque panneau/image. LM7 et CM5 sont des modules et nécessitent un carte porteuse qui relie les signaux DP. Un connecteur de type C seul n'implique pas un support DP.

1. Connecter les produits ArmSoM et les écrans de typec à l'aide d'un câble de typec
2. Si l'image est sortie depuis le moniteur TypeC après le démarrage du système Linux, elle indique que l'interface TypeC fonctionne correctement

:::tip
 Notez que la fonction de sortie TypeC du produit ArmSoM est 5V/2A. Les écrans de typeC au-delà de cette gamme sont recommandés pour utiliser une alimentation externe. Si l'interface DP de l'appareil d'affichage nécessite une alimentation externe, vous devez trouver un adaptateur d'alimentation approprié. Habituellement, le manuel d'instruction d'un dispositif d'affichage précise les spécifications de l'alimentation requise, comme la tension, le courant et d'autres paramètres. Assurez-vous d'utiliser un adaptateur d'alimentation qui répond aux exigences pour éviter d'endommager l'appareil. 
:::

<span id="doc-section-4" className="armsom-section-anchor" />

## Méthodes de débogage de l'écran 12.4 {#124-screen-debugging-methods}

### Écran 12.4.1 Mipi {#1241-mipi-screen}

Lors du débogage des écrans MIPI, il est généralement nécessaire de prêter une attention particulière à la puissance de l'écran sur la séquence d'initialisation (` panel in sequence `) et la séquence d'initialisation de l'alimentation hors tension (` panel exit sequence `).

**Travaux de préparation**

Lors de l'obtention d'un nouvel écran MIPI, les fabricants d'écran fournissent généralement deux documents importants : * * feuille de spécifications de l'écran * * et * * séquence d'initialisation de l'écran * *. Ces documents sont des documents clés pour le débogage et la configuration des écrans. Ce qui suit utilise l'écran ArmSoM Display 10 HD comme exemple pour illustrer comment utiliser ces matériaux.

-Livre de spécifications d'écran: Dans le cahier de spécifications d'écran, vous pouvez trouver des paramètres détaillés sur l'écran, tels que la résolution, la profondeur de couleur, le type d'interface, etc. -Séquence d'initialisation: Le fabricant d'écran fournira une séquence d'initialisation qui comprend des commandes de contrôle et de timing pour le démarrage de l'écran. La séquence d'initialisation comprend * * panneau dans l'ordre * * (puissance sur initialisation) et * * séquence de sortie du panneau * * (démarrage de l'initialisation). La configuration correcte de ces séquences peut garantir que l'écran fonctionne correctement pendant le démarrage et l'arrêt.

Par exemple, pour l'écran HD ArmSoM Display 10, veuillez consulter la documentation pertinente [ArmSoM Affichage 10 HD] (/armsom-display-10-hd).

![mipi-dsi](/img/general-tutorial/interface-usage/mipi-dsi.png)

<div className="armsom-image-caption">Mipi-dsi</div>


#### 12.4.1.1. Analyse des étapes de débogage {#12411--debugging-step-analysis}

Le processus d'éclairage de l'écran mipi prend ArmSoM-Sige5 comme exemple, github: [armsom-sige5-display-10hd.dts]( https://github.com/ArmSoM/rockchip-kernel/blob/rk-6.1-rkr4.1/arch/arm64/boot/dts/rockchip/overlay/armsom-sige5-display-10hd.dts )

**Étape 1 : d'abord, allumez le rétroéclairage de l'écran**

Dans la configuration de l'arborescence des périphériques de ArmSoM, il est nécessaire d'ajouter une configuration concernant la commande du rétroéclairage. Voici les étapes pertinentes pour configurer le rétroéclairage.

**Noeud de configuration du rétroéclairage**

Selon le diagramme de circuit d'interface de l'écran MIPI, on sait que le rétroéclairage de l'écran est contrôlé par PWM1. Selon la méthode de configuration du rétroéclairage de l'écran RK, nous pouvons obtenir les nœuds de configuration suivants:


<details className="armsom-long-code"><summary>Développer le code complet/les commandes et la sortie (original complet)</summary>

```dts
backlight: backlight {
    status = "okay";
    compatible = "pwm-backlight";
    pwms = <&pwm1_6ch_1 0 25000 0>;
    brightness-levels = <
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    88  89  90  91  92  93  94  95
    96  97  98  99 100 101 102 103
    104 105 106 107 108 109 110 111
    112 113 114 115 116 117 118 119
    120 121 122 123 124 125 126 127
    128 129 130 131 132 133 134 135
    136 137 138 139 140 141 142 143
    144 145 146 147 148 149 150 151
    152 153 154 155 156 157 158 159
    160 161 162 163 164 165 166 167
    168 169 170 171 172 173 174 175
    176 177 178 179 180 181 182 183
    184 185 186 187 188 189 190 191
    192 193 194 195 196 197 198 199
    200 201 202 203 204 205 206 207
    208 209 210 211 212 213 214 215
    216 217 218 219 220 221 222 223
    224 225 226 227 228 229 230 231
    232 233 234 235 236 237 238 239
    240 241 242 243 244 245 246 247
    248 249 250 251 252 253 254 255
    >;
    default-brightness-level = <200>;
};
```

</details>


Analyse de configuration
```
-Compatible="PWM backlight": Specify that the backlight control is PWM backlight.
-` pwms=<&pwm1_6ch_1 0 25000 0>`: Associate the PWM signal with backlight control, specifying PWM1, frequency 25KHz, and duty cycle as 0.
-Brightness levels: Define the brightness levels of the backlight, where 95 and 200 represent brightness values, 255 represents maximum brightness, and 88 to 255 are effective brightness levels.
-` default brightness level=<200>`: Define the default backlight brightness as 200.
```

**Étape 2: Configurer les nœuds DSI MIPI selon les spécifications de l'écran et la séquence d'initialisation**

Dans les systèmes Linux, les écrans LCD subissent généralement des processus d'initialisation et de déinitialisation. Il est donc nécessaire de convertir le code d'initialisation fourni par le constructeur en la séquence correspondante de DCS (Display Command Set) dans le pilote DSI MIPI. Comme le fabricant n'a pas fourni de manuel de registre, nous n'avons pas besoin de savoir quels registres sont configurés spécifiquement. Nous n'avons besoin que de convertir le code de séquence d'initialisation en format arborescence de périphérique pour la configuration.

En prenant la commande double octet comme exemple, le code d'initialisation peut être similaire à ce qui suit :

```
Generic_Short_Write_1P(0xB0,0x01);
```

Ce code représente l'envoi de la commande 0x15 avec les octets 2 de données '0xB0 0x01', suivi d'un délai de millisecondes 5.

```
SET_GENERIC(4);
W_D(0x21); W_D(0xBF); W_D(0x80); W_D(0x99);
```
Nous allons le convertir en configuration suivante:
```
39 00 04 21 BF 80 99
```

Grâce à cette méthode, les utilisateurs peuvent convertir les codes d'initialisation fournis par le fabricant en configurations DCS dans l'arborescence de l'appareil un par un, en veillant à ce que l'écran démarre normalement.

Organisez le code de séquence d'initialisation pour obtenir la séquence DCS de l'écran RK, comme suit:



<details className="armsom-long-code"><summary>Développer le code complet/les commandes et la sortie (original complet)</summary>

```
panel-init-sequence = [
        15 00 02 B0 01
        15 00 02 C0 26
        15 00 02 C1 10
        15 00 02 C2 0E
        15 00 02 C3 00
        15 00 02 C4 00
        15 00 02 C5 23
        15 00 02 C6 11
        15 00 02 C7 22
        15 00 02 C8 20
        15 00 02 C9 1E
        15 00 02 CA 1C
        15 00 02 CB 0C
        15 00 02 CC 0A
        15 00 02 CD 08
        15 00 02 CE 06
        15 00 02 CF 18
        15 00 02 D0 02
        15 00 02 D1 00
        15 00 02 D2 00
        15 00 02 D3 00
        15 00 02 D4 26
        15 00 02 D5 0F
        15 00 02 D6 0D
        15 00 02 D7 00
        15 00 02 D8 00
        15 00 02 D9 23
        15 00 02 DA 11
        15 00 02 DB 21
        15 00 02 DC 1F
        15 00 02 DD 1D
        15 00 02 DE 1B
        15 00 02 DF 0B
        15 00 02 E0 09
        15 00 02 E1 07
        15 00 02 E2 05
        15 00 02 E3 17
        15 00 02 E4 01
        15 00 02 E5 00
        15 00 02 E6 00
        15 00 02 E7 00
        15 00 02 B0 03
        15 00 02 BE 04
        15 00 02 B9 40
        15 00 02 CC 88
        15 00 02 C8 0C
        15 00 02 C9 07
        15 00 02 CD 01
        15 00 02 CA 40
        15 00 02 CE 1A
        15 00 02 CF 60
        15 00 02 D2 08
        15 00 02 D3 08
        15 00 02 DB 01
        15 00 02 D9 06
        15 00 02 D4 00
        15 00 02 D5 01
        15 00 02 D6 04
        15 00 02 D7 03
        15 00 02 C2 00
        15 00 02 C3 0E
        15 00 02 C4 00
        15 00 02 C5 0E
        15 00 02 DD 00
        15 00 02 DE 0E
        15 00 02 E6 00
        15 00 02 E7 0E
        15 00 02 C2 00
        15 00 02 C3 0E
        15 00 02 C4 00
        15 00 02 C5 0E
        15 00 02 DD 00
        15 00 02 DE 0E
        15 00 02 E6 00
        15 00 02 E7 0E
        15 00 02 B0 06
        15 00 02 C0 A5
        15 00 02 D5 1C
        15 00 02 C0 00
        15 00 02 B0 00
        15 00 02 BD 30

        15 00 02 F9 5C
        15 00 02 C2 14
        15 00 02 C4 14
        15 00 02 BF 15
        15 00 02 C0 0C


        15 00 02 B0 00
        15 00 02 B1 79
        15 00 02 BA 8F

        05 78 01 11
        05 78 01 29
	];
```

</details>



Combiné avec les paramètres d'écran du cahier des spécifications d'écran, la configuration suivante est obtenue.
![screen-datasheet](/img/general-tutorial/interface-usage/screen-datasheet.png)

<div className="armsom-image-caption">feuille de données de l'écran</div>


```
disp_timings0: display-timings {
    native-mode = <&dsi1_timing0>;
    dsi1_timing0: timing0 {
    clock-frequency = <160000000>;
    hactive = <1200>;
    vactive = <1920>;
    hfront-porch = <80>;
    hsync-len = <1>;
    hback-porch = <60>;
    vfront-porch = <35>;
    vsync-len = <1>;
    vback-porch = <25>;
    hsync-active = <0>;
    vsync-active = <0>;
    de-active = <0>;
    pixelclk-active = <1>;
    };
};
```

**Étape 3 : Ouvrez le nœud DSI correspondant et utilisez le logo de démarrage**

```bash
//Open the PWM node for backlight
&pwm1_6ch_1 {
    status = "okay";
    pinctrl-names = "active";
    pinctrl-0 = <&pwm1m0_ch1>;
};
	
&mipidcphy0 {
    status = "okay";
};
	
&dsi_in_vp1 {
    status = "okay";
};

&vp1 {
    assigned-clocks = <&cru DCLK_VP1_SRC>;
    assigned-clock-parents = <&cru PLL_VPLL>;
}
	
//Configure DSI to display the startup logo
&route_dsi {
    status = "okay";
};
```

Aperçu de MIPI-DSI
![display-armsom-10-hd](/img/general-tutorial/interface-usage/display-armsom-10-hd.jpeg)

<div className="armsom-image-caption">affichage-armsom-10-hd</div>


#### Déboguement 12.4.1.2 {#12412-debugging}

Vous pouvez demander l'état de VOP en utilisant la commande suivante :

```bash
cat /sys/kernel/debug/dri/0/summary
```
La figure suivante montre l'état de VOP obtenu:
![display-vop](/img/general-tutorial/interface-usage/display-vop.png)

<div className="armsom-image-caption">affichage-vop</div>

-Video Portx: Tableau montrant l'état actuel du port vidéo
- Connecteur: L'interface de sortie actuellement connectée au port vidéo
- Mode d'affichage : Calendrier actuel de sortie du port vidéo
- Clusterx-winx(Esmartx-winx): Info couche 

### Écran DP 12.4.2 {#1242-dp-screen}
Le matériel ArmSoM-W3 possède une sortie d'interface type C DP avec une résolution allant jusqu'à 7680×4320@30Hz (RK3588 Datasheet V1.5) , La vitesse de la liaison PHY peut atteindre 8.1Gbps/lane.

#### Configuration des DTS 12.4.2.1 {#12421-dts-configuration}

La configuration du contrôleur DP est la suivante:

```bash
&dp0 {
    status = "okay";
};
&dp0_in_vp2 {
    status = "okay";
};
```

La configuration PHY est la suivante:
```bash
&usbdp_phy0 {
&usbdp_phy0 {
	status = "okay";
	orientation-switch;
	svid = <0xff01>;
	sbu1-dc-gpios = <&gpio4 RK_PA6 GPIO_ACTIVE_HIGH>;
	sbu2-dc-gpios = <&gpio4 RK_PA7 GPIO_ACTIVE_HIGH>;

	port {
		#address-cells = <1>;
		#size-cells = <0>;
		usbdp_phy0_orientation_switch: endpoint@0 {
			reg = <0>;
			remote-endpoint = <&usbc0_orien_sw>;
		};

		usbdp_phy0_dp_altmode_mux: endpoint@1 {
			reg = <1>;
			remote-endpoint = <&dp_altmode_mux>;
		};
	};
};
```

**Configuration de l'interface type-C puce PD**

L'interface Type-C doit configurer l'état de la voie et HPD par détection CC et négociation PD du Type-C, il est donc également nécessaire de configurer la puce PD (Actuellement tenir des puces PD comme fusb302 et husb311):

<details className="armsom-long-code"><summary>Développer le code complet/les commandes et la sortie (original complet)</summary>

```bash
&i2c4 {
	status = "okay";
	pinctrl-names = "default";
	pinctrl-0 = <&i2c4m1_xfer>;

	usbc0: fusb302@22 {
		compatible = "fcs,fusb302";
		reg = <0x22>;
		interrupt-parent = <&gpio3>;
		interrupts = <RK_PB4 IRQ_TYPE_LEVEL_LOW>;
		int-n-gpios = <&gpio3 RK_PB4 GPIO_ACTIVE_LOW>;
		pinctrl-names = "default";
		pinctrl-0 = <&usbc0_int>;
		//vbus-supply = <&vcc12v_dcin>;
		vbus-supply = <&vbus5v0_typec>;
		status = "okay";

		ports {
			#address-cells = <1>;
			#size-cells = <0>;

			port@0 {
				reg = <0>;
				usbc0_role_sw: endpoint@0 {
					remote-endpoint = <&dwc3_0_role_switch>;
				};
			};
		};

		usb_con: connector {
			compatible = "usb-c-connector";
			label = "USB-C";
			data-role = "dual";
			power-role = "dual";
			try-power-role = "sink";
			op-sink-microwatt = <1000000>;
			sink-pdos =
				<PDO_FIXED(5000, 3000, PDO_FIXED_USB_COMM)
				 PDO_FIXED(9000, 3000, PDO_FIXED_USB_COMM)
				 PDO_FIXED(12000, 3000, PDO_FIXED_USB_COMM)>;
			source-pdos =
				<PDO_FIXED(5000, 3000, PDO_FIXED_USB_COMM)>;

			altmodes {
				#address-cells = <1>;
				#size-cells = <0>;

				altmode@0 {
					reg = <0>;
					svid = <0xff01>;
					vdo = <0xffffffff>;
				};
			};

			ports {
				#address-cells = <1>;
				#size-cells = <0>;

				port@0 {
					reg = <0>;
					usbc0_orien_sw: endpoint {
						remote-endpoint = <&usbdp_phy0_orientation_switch>;
					};
				};

				port@1 {
					reg = <1>;
					dp_altmode_mux: endpoint {
						remote-endpoint = <&usbdp_phy0_dp_altmode_mux>;
					};
				};
			};
		};
	};
};
```

</details>


**Configurer le logo de démarrage DP**

```bash
&route_dp0 {
    status = "okay";
    connect = <&vp2_out_dp0>;
};
```

Il est à noter que l'attribut connect de cette configuration permet à DP de lier VOP Port2 pendant la phase U-Boot, de sorte que la configuration en dtsi devrait permettre à DP de lier VOP Port2:

```bash
&dp0_in_vp2 {
    status = "okay";
};
```

:::tip
 Actuellement, n'utilisez pas le logo de démarrage DP avec l'interface Type-C! 
:::

#### Déboguement 12.4.2.2 {#12422-debugging}
**Vérifier l'état du connecteur:**
Dans le répertoire /sys/class/drm, vous pouvez voir les différentes cartes enregistrées par le pilote, où les cartes 0-DP-1 sont des périphériques d'affichage DP

```bash
armsom@armsom :~$  ls /sys/class/drm/
card0  card0-DP-1  card0-HDMI-A-1  card0-Writeback-1  card1  renderD128  renderD129  version
```

En prenant comme exemple la carte0-DP-1, le contenu suivant est enregistré :

```bash
armsom@armsom :~$  ls /sys/class/drm/card0-DP-1/
device  dpms  edid  enabled  modes  power  status  subsystem  uevent
```

**Activer pour afficher l'état activé :**

```bash
armsom@armsom :~$  cat /sys/class/drm/card0-DP-1/enabled
disabled
```

**État de la connexion de la vue d'état :**

```bash
armsom@armsom :~$  cat /sys/class/drm/card0-DP-1/status
disconnected
```

**Obligatoire Activer/désactiver le DP**

```bash
#Mandatory ban on DP
rk3588_s:/ # echo off > /sys/class/drm/card0-DP-1/status
#Mandatory Enable DP
rk3588_s:/ # echo on > /sys/class/drm/card0-DP-1/status
#Restore hot plug detection
rk3588_s:/ # echo detect > /sys/class/drm/card0-DP-1/status
```

###12.4.3 HDMI Écran

**Configuration DTS liée à HDMI**

- noyau\arch\arm64\boot\dts\rockchip\rk3588-armsom-w3.dts


<details className="armsom-long-code"><summary>Développer le code complet/les commandes et la sortie (original complet)</summary>

```bash
//Enable HDMI0 function
&hdmi0 {
    status = "okay";
};

//Open hardware phy for HDMI0
&hdptxphy_hdmi0 {
    status = "okay";
};

//Configure HDMI0 to VP0
&hdmi0_in_vp0 {
    status = "okay";
};

//Open HDMI0 audio output
&hdmi0_sound {
    status = "okay";
};

//Configure HDMI0 to display the startup logo
&route_hdmi0 {
    status = "okay";
};

//Open the hdmi1 function
&hdmi1 {
    status = "okay";
};

//Open the hardware phy of hdmi1
&hdptxphy_hdmi1 {
    status = "okay";
};

//Configure HDMI1 to VP1
&hdmi1_in_vp1 {
    status = "okay";
};

//Open HDMI1 audio output
&hdmi1_sound {
    status = "okay";
};

//Configure HDMI1 to display the boot logo on top
&route_hdmi1 {
    status = "okay";
};
```

</details>

