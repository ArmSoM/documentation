---
description: "Documentation technique officielle de ArmSoM pour 9_rtc. Retrouvez les spécifications du produit, les étapes de configuration, les instructions d’utilisation et les références pour le développement embarqué."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "9_rtc"]
image: /img/armsom-social-card.png
sidebar_label: "9. Interface RTC"
slug: /interface-usage/rtc
sidebar_position: 9
---
## 9. Interface RTC {#9-rtc-interface}

### 9.1 RTC Introduction {#91-rtc-introduction}

Le CCF (réalité) est un dispositif de chronométrage qui permet de suivre la date et l'heure actuelles.

Le **HYM8563** est une puce d'horloge en temps réel (RTC) de faible puissance qui fournit des informations précises sur l'heure et la date. Il comprend une sortie d'horloge programmable, une sortie d'interruption et un détecteur de puissance. Toutes les adresses et données sont transférées en série via l'interface de bus I2C. La vitesse maximale du bus est 400Kbits/s, et après chaque opération de lecture ou d'écriture, le registre d'adresse intégré augmente automatiquement.

Voici les principales caractéristiques et fonctions de la **HYM8563** puce:

- **Fonction Horloge et Calendrier**: L'HYM8563 fournit des informations précises sur l'heure et la date, en tenant compte de l'affichage et du calendrier de l'année, du mois, du jour, de la semaine, de l'heure, de la minute et de la seconde.
- **Batterie**: La puce est équipée d'un circuit alimenté par batterie, qui assure un fonctionnement continu même lorsque l'alimentation principale est désactivée.
- **Fonction d'alarme**: La puce intègre une fonction d'alarme, vous permettant de régler un temps d'alarme qui déclenche une alerte lorsque le temps spécifié est atteint.
- **Fonction minuterie**: Il comprend également une fonction minuterie, vous permettant de définir les durées et les heures de début, déclenchant des événements lorsque le minuteur expire.
- **Compensation de température**: La puce a une compensation de température, qui règle automatiquement la fréquence de l'horloge en fonction de la température ambiante pour maintenir la précision du temps.
- **Interface de communication**: L'HYM8563 communique avec le contrôleur principal ou le microprocesseur via l'interface I2C (circuit inter-intégré). Cette interface simple et facile à utiliser est largement utilisée dans de nombreux systèmes embarqués.

### Exemple d'utilisation du CCF 9.2 {#92-rtc-usage-example}

#### Schéma schématique 9.2.1 {#921-schematic-diagram}
![rtc-sch](/img/general-tutorial/interface-usage/rtc-sch.jpg)

<div className="armsom-image-caption">er c-sch</div>


:::tip
- Le produit ArmSoM inclut déjà la puce d'horloge, il suffit de connecter l'alimentation du RTC.
- La batterie RTC utilise un connecteur à trous 0.8mm 1X2P; les spécifications détaillées peuvent être trouvées dans la fiche de données du connecteur de disque réseau. 
:::

#### Pinout RTC 9.2.2 {#922-rtc-pinout}

| Puissance du CCF | Épingle  | Fonction |
| --------- | ---- | -------- |
| +         | 1    | Positif |
| -         | 2    | Négatif |

#### Configuration du noyau 9.2.3 {#923-kernel-configuration}

- **rockchip_linux_defconfig** configuration:

```bash
CONFIG_RTC_HCTOSYS=y                # Enable RTC time setting to system time
CONFIG_RTC_HCTOSYS_DEVICE="rtc0"    # Default RTC device for time synchronization
CONFIG_RTC_SYSTOHC=y                # Enable system time setting to RTC
CONFIG_RTC_SYSTOHC_DEVICE="rtc0"    # Default RTC device for system time synchronization
```

#### Configuration de l'arborescence des périphériques 9.2.4 {#924-device-tree-configuration}

```bash
&i2c6 {
	status = "okay";
	hym8563: hym8563@51 {
		compatible = "haoyu,hym8563";
		reg = <0x51>;
		#clock-cells = <0>;
		clock-frequency = <32768>;
		clock-output-names = "hym8563";
		pinctrl-names = "default";
		pinctrl-0 = <&rtc_int>;
		interrupt-parent = <&gpio0>;
		interrupts = <RK_PB0 IRQ_TYPE_LEVEL_LOW>;
	};
};

&pinctrl {
	hym8563 {
			rtc_int: rtc-int {
				rockchip,pins = <0 RK_PB0 RK_FUNC_GPIO &pcfg_pull_none>;
			};
	};
};
```

#### Déboguement du CCF 9.2.5 {#925-rtc-debugging}

- Vérifiez si le RTC est monté sur le bus I2C:

```bash
root@armsom-sige5:/home/armsom# sudo i2cdetect -y 2
     0  1  2  3  4  5  6  7  8  9  a  b  c  d  e  f
00:                         -- -- -- -- -- -- -- --
10: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
20: -- -- UU -- -- -- -- -- -- -- -- -- -- -- -- --
30: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
40: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
50: -- UU -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
60: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
70: -- -- -- -- -- -- -- --
```

Vous pouvez voir qu'un périphérique I2C (RTC) est monté sur le `/dev/i2c-6` bus avec adresse `0x51`.

## Essais RTC 9.3 {#93-rtc-testing}

Dans un système Linux, il existe deux types de temps : le temps du système et le temps du CCF.

- **Heure du système**: Maintenance par le système d'exploitation, il représente la date et l'heure actuelles, généralement en fonction de l'horodatage de démarrage du système.
- **Heure du CCF**: Maintenance par l'horloge matérielle (généralement une puce d'horloge à bord en temps réel), elle garde une trace du temps lorsque le système est éteint. Le CCF continue généralement à fonctionner même sans puissance.

### Utilisation de 9.3.1 `hwclock` et `date` Commandes {#931-using-hwclock-and-date-commands}

Dans Linux, la `date` et `time` les commandes sont utilisées pour manipuler le temps du système, tandis que le `hwclock` commande est utilisée pour lire et définir l'heure du CCF.

#### Heure du CCF 9.3.2 View {#932-view-rtc-time}

Pour lire l'heure du CCF, utilisez le `hwclock -r` commande & #160;:

```bash
root@armsom-sige5:/home/armsom# hwclock -r
2025-01-04 15:49:01.391974+08:00
```

Cela indique que le temps du CCF est 2025-01-04 15:49:01, avec les informations du fuseau horaire (+08:00 pour UTC+8).

#### Heure du système 9.3.3 View {#933-view-system-time}

Pour voir l'heure du système actuel, utilisez le `date` commande & #160;:

```bash
root@armsom-sige5:/home/armsom# date
Sat Jan 04 2025 15:49:21 CST
```

Cela indique que le temps du système est 2025-01-04 15:49:21, en heure normale de la Chine (CST).

#### 9.3.4 Sync Temps du système pour RTC {#934-sync-system-time-to-rtc}

Si vous voulez synchroniser l'heure du système actuel avec le CCF, utilisez la commande suivante :

```bash
root@armsom-sige5:/home/armsom# sudo hwclock --systohc
```

Cette commande écrira l'heure du système actuel au CCF.

#### 9.3.5 Synchroniser le CCF au temps du système {#935-sync-rtc-to-system-time}

Pour synchroniser l'heure du CCF avec l'heure du système, utilisez la commande suivante :

```bash
root@armsom-sige5:/home/armsom# sudo hwclock --hctosys
```

Cela va régler le temps du système à l'heure du CCF.

#### 9.3.6 Alimentation hors tension et redémarrage {#936-power-off-and-reboot}

Après avoir éteint l'appareil et attendu les minutes 3, redémarrez le système et vérifiez à nouveau le système :

```bash
root@armsom-sige5:/home/armsom# date   # Sync RTC to system time
Sat Jan 04 2025 15:52:31 CST
```

Cela montre que le temps du système a été mis à jour avec succès à partir du CCF.
