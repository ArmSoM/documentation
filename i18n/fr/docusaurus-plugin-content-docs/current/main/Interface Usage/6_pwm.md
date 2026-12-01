---
description: "Documentation technique officielle de ArmSoM pour PWM Usage. Retrouvez les spécifications du produit, les étapes de configuration, les instructions d’utilisation et les références pour le développement embarqué."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "PWM Usage"]
image: /img/armsom-social-card.png
sidebar_label: "6. Utilisation de PWM"
slug: /interface-usage/pwm
sidebar_position: 6
---

# 6. Utilisation de PWM {#6-pwm-usage}

La modulation de largeur d'impulsion (PWM) est une technique utilisée pour contrôler la transmission de puissance en ajustant la largeur du signal d'impulsion. Il est couramment utilisé dans des applications telles que le contrôle de la vitesse du moteur, le réglage de la luminosité LED, et d'autres scénarios où les signaux numériques sont utilisés pour simuler le contrôle analogique.

**Principales caractéristiques de PWM**

- **Cycle de service réglable**: La principale caractéristique de PWM est la capacité de régler le cycle de service, qui est le rapport de l'état "on" à l'état "off" du signal. En ajustant le cycle de service, la puissance fournie à la charge peut être contrôlée efficacement.

- **Contrôle de fréquence**: La fréquence d'un signal PWM détermine la vitesse à laquelle les impulsions sont répétées. La fréquence peut varier de quelques Hertz (Hz) à plusieurs kilohertz (kHz), selon les besoins de l'application.

- **Haute efficacité**: Les signaux PWM sont très efficaces car le signal est soit entièrement « activé » ou complètement « éteint », ce qui minimise la perte de puissance.

- **Simulation du contrôle analogique à l'aide de signaux numériques**: Bien que les signaux PWM soient numériques, leurs différents cycles de fonctionnement peuvent simuler efficacement une tension analogique continue, ce qui les rend idéales pour les dispositifs de commande tels que les moteurs et les lumières.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">6.1 Principe de travail PWM</a><a href="#doc-section-2">6.2 PWM Exemples d'utilisation</a><a href="#doc-section-3">Utilisation 6.3 détaillée PWM</a><a href="#doc-section-4">6.4 PWM rétroéclairage</a><a href="#doc-section-5">6.5 Questions communes</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 6.1 Principe de travail PWM {#61-pwm-working-principle}

Un signal PWM est une onde carrée, où la durée de haut niveau (ON) est appelée la largeur de l'impulsion, et la durée de bas niveau (OFF) est la partie restante de la période. Le cycle de fonctionnement du signal est le rapport entre le temps de pointe et la période totale.

Le cycle d'essai est généralement exprimé en pourcentage:

**Cycle de service = (temps/période de haute activité) × 100%**

Par exemple:

- Un cycle de travail 50% signifie que le signal reste à un niveau élevé pendant la moitié de la période et à un niveau bas pour l'autre moitié.
- Un cycle de travail 25% signifie que le signal reste élevé pendant un quart de la période et faible pour les trois quarts restants.

<span id="doc-section-2" className="armsom-section-anchor" />

## 6.2 PWM Exemples d'utilisation {#62-pwm-usage-examples}

### 6.2.1 Pins PWM {#621-pwm-pins}

La carte ArmSoM de la série a des broches PWM sur toutes les broches 40, en prenant Sige7 comme exemple: [Définition de Sige7 40PIN](https://docs.armsom.org/armsom-sige7#hardware-pin-definitions)

### 6.2.2 Permettre PWM Interfaces de communication {#622-enabling-pwm-communication-interfaces}

Les interfaces PWM sont désactivées par défaut et doivent être activées pour une utilisation.

Dans le système d'exploitation Ubuntu/debit, le fichier txt/boot/uEnv/uEnv. est utilisé pour configurer les paramètres de démarrage du système et les plugins arborescence de périphériques. Vous pouvez activer ou désactiver le plugin arborescence de périphérique PWM en éditant ce fichier

Pour vérifier ou activer les superpositions liées à PWM, suivez les étapes suivantes :

- **Configuration de superposition de l'arborescence des périphériques**

Ouvrir le fichier : Ouvrez le fichier /boot/uEnv/uEnv. txt à travers le terminal, par exemple :

```bash
root@armsom:/home/armsom# sudo /boot/uEnv/uEnvarmsom-sige7.txt
```

En prenant l'exemple de l'activation de pwm2-m1 et pwm5-m2, modifier comme suit:
```
root@armsom:~# vi /boot/uEnv/uEnvarmsom-sige7.txt
...
dtoverlay=/dtb/overlay/rk3588-armsom-pwm2-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm3-m1.dtbo
dtoverlay=/dtb/overlay/rk3588-armsom-pwm5-m2.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm6-m2.dtbo
.....
```

Après édition, enregistrez le fichier et quittez l'éditeur. Redémarrer le système pour que les modifications prennent effet:

```bash
// First execute sync
root@armsom-sige5:/home/armsom# sync
root@armsom-sige5:/home/armsom# sudo reboot
```

:::tip
- Q: Si le système est redémarré en tirant directement la puissance, est-il possible que les fichiers ne soient pas mis à jour ou que le système de superposition ne démarre pas?
- R : Lorsque vous déconnectez brusquement la puissance ou forcez un arrêt, il y a un risque que les fichiers ne soient pas correctement synchronisés de la mémoire (RAM) au périphérique de stockage (p. ex. disque dur ou SSD). Cela se produit parce que le système d'exploitation cache généralement les données en mémoire et les écrit périodiquement sur le disque. Pour éviter ce problème, il est recommandé d'exécuter la commande « sync » avant de fermer, en s'assurant que toutes les données sont écrites sur le disque avant de tirer la puissance ou d'arrêter. 
:::

<span id="doc-section-3" className="armsom-section-anchor" />

## Utilisation 6.3 détaillée PWM {#63-detailed-pwm-usage}

Pour l'utilisation du noyau et de l'espace utilisateur de PWM, se référer à la `Documentation/pwm.txt` fichier. Ci-dessous, vous vous concentrez sur la section espace utilisateur. Comme décrit dans le `pwm.txt` document, PWM fournit des interfaces utilisateur-espace sous la `/sys/class/pwm/` répertoire. Une fois que le pilote PWM est chargé avec succès, un `pwmchip0` répertoire est créé sous `/sys/class/pwm/`- Oui. Pour activer le minuteur PWM 0, écrivez `0` à la `export` fichier. Cela crée une `pwm0` répertoire. Inversement, écrire `0` à la `unexport` fichier désactive le minuteur PWM et supprime le `pwm0` répertoire. Le répertoire contient les fichiers suivants:

- `enable`: Écrire `1` pour activer PWM, écrire `0` pour désactiver PWM.
- `polarity`: Les options sont `normal` ou `inversed`, indiquant si le niveau de la broche de sortie est inversé.
- `duty_cycle`: En mode normal, cela représente la durée de la période de haut niveau dans un cycle (en nanosecondes). En mode inversé, cela représente la durée de faible niveau.
- `period`: Représente la période de l'onde PWM (en nanosecondes).
- `oneshot_count`: Représente le nombre de formes d'onde PWM en mode à une prise. La valeur ne peut pas dépasser 255.

### 6.3.1 Vérifier les équipements PWM {#631-check-pwm-equipment}

Après avoir activé l'interface de communication PWM, vous pouvez utiliser la commande suivante pour vérifier si PWM est activé

```
root@armsom:~# ls /sys/class/pwm/
pwmchip0  pwmchip1  pwmchip2
root@armsom:~# cat /sys/kernel/debug/pwm
platform/febd0010.pwm, 1 PWM device
 pwm-0   ((null)              ): period: 0 ns duty: 0 ns polarity: normal

platform/fd8b0020.pwm, 1 PWM device
 pwm-0   ((null)              ): period: 0 ns duty: 0 ns polarity: normal

platform/fd8b0010.pwm, 1 PWM device
 pwm-0   (pwm-fan             ): requested period: 50000 ns duty: 0 ns polarity: normal
```
Le système permet par défaut d'activer le ventilateur PWM. Lorsque plusieurs plugins de l'arborescence de périphériques PWM sont activés, plus la valeur de contrôleur PWM est petite, plus la puce PWM allouée par le système est petite. Par exemple, dans l'exemple ci-dessus, Pwmchip1 correspond à pwm2-m1, pwmchip2 correspond à pwm5-m2, et le noeud correspondant à pwm-fan est pwm1 correspondant à pwmchip0.

### Mode de commande 6.3.2 PWM {#632-pwm-control-mode}

Voici un exemple pour `pwmchip1` à définir `pwm2` fréquence de sortie à 100KHz, avec un cycle de fonctionnement de 50%, polarité normale, en mode One-Shot:

```

echo 0 > /sys/class/pwm/pwmchip1/export


echo 1000000 > /sys/class/pwm/pwmchip1/pwm0/period


echo 500000 > /sys/class/pwm/pwmchip1/pwm0/duty_cycle


echo "normal" > /sys/class/pwm/pwmchip1/pwm0/polarity


echo 1 > /sys/class/pwm/pwmchip1/pwm0/enable


echo 0 > /sys/class/pwm/pwmchip1/unexport
```

<span id="doc-section-4" className="armsom-section-anchor" />

## 6.4 PWM rétroéclairage {#64-pwm-backlight}

Le mode continu est le plus utilisé pour PWM, surtout pour le rétroéclairage.

### 6.4.1 DTS rétroéclairage {#641-backlight-dts}

Voici un nœud de configuration typique du rétroéclairage dans le fichier DTS :


<details className="armsom-long-code"><summary>Développer le code complet/les commandes et la sortie (original complet)</summary>

```
backlight: backlight {
    compatible = "pwm-backlight";
    pwms = <&pwm0 0 25000 0>;
    brightness-levels = <
        0 1 2 3 4 5 6 7
        8 9 10 11 12 13 14 15
        16 17 18 19 20 21 22 23
        24 25 26 27 28 29 30 31
        32 33 34 35 36 37 38 39
        40 41 42 43 44 45 46 47
        48 49 50 51 52 53 54 55
        56 57 58 59 60 61 62 63
        64 65 66 67 68 69 70 71
        72 73 74 75 76 77 78 79
        80 81 82 83 84 85 86 87
        88 89 90 91 92 93 94 95
        96 97 98 99 100 101 102 103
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
    enable-gpios = <&gpio1 13 GPIO_ACTIVE_HIGH>;
};
```

</details>


- `pwms = <&pwm0 0 25000 0>` est décrite dans la section PWM ci-dessus.
- Le `brightness-levels` le tableau contient généralement des éléments 256, avec 255 représentant la luminosité complète dans PWM.
- `default-brightness-level` spécifie le niveau de rétroéclairage par défaut, qui est défini à 200 dans cet exemple.
- `enable-gpios` indique la broche GPIO utilisée pour activer le rétroéclairage, qui peut être supprimé si elle n'est pas utilisée.

### Déboguement de la rétroéclairage 6.4.2 PWM {#642-pwm-backlight-debugging}

Pour déterminer la valeur de décrochage du rétroéclairage pour la `brightness-level`, vous pouvez déboguer la luminosité de rétroéclairage via la ligne de commande en écrivant des valeurs à `/sys/class/backlight/backlight/brightness`- Oui. Si PWM est réglé à la polarité normale, les valeurs vont de 0 à 255. Vous pouvez ajuster le `brightness-levels` en conséquence, modifier les valeurs minimales et maximales en fonction de la luminosité observée du rétroéclairage.

<span id="doc-section-5" className="armsom-section-anchor" />

## 6.5 Questions communes {#65-common-issues}

### Configuration de tirage d'épingle 6.5.1 PWM pour régulateur PWM {#651-pwm-pin-pull-configuration-for-pwm-regulator}

Lors d'un redémarrage, les registres GRF ne peuvent pas être réinitialisés, ce qui entraîne une modification de la tension par défaut du régulateur PWM. Pour éviter cela, configurez le pull-up ou le pull-down de la pin PWM pour correspondre à son état par défaut. Ceci n'est nécessaire que lorsque vous utilisez PWM pour la régulation de la tension.

- Utilisez le schéma matériel pour déterminer l'état de traction ou de traction par défaut pour la broche PWM. Par exemple, pour PWM2 comme régulateur de tension, vérifiez le schéma de sa configuration de traction (par exemple, "d" pour le tirage vers le bas, "u" pour le tirage vers le haut).

- Dans le fichier DTS, définissez la pinctrl déroulante PWM :

```
pwm2_pin_pull_down: pwm2-pin-pull-down {
    rockchip,pins =
    <1 19 RK_FUNC_1 &pcfg_pull_down>;
};
```

- Ensuite, appliquez la pinctrl PWM dans le DTS :

```
&pwm2 {
    status = "okay";
    pinctrl-names = "active";
    pinctrl-0 = <&pwm2_pin_pull_down>;
};
```

### 6.5.2 Impossible de détecter PWM Waveform sur l'oscilloscope {#652-unable-to-detect-pwm-waveform-on-oscilloscope}

Si la forme d'onde n'est pas visible sur l'oscilloscope, vérifiez ce qui suit :

1. Inspectez le registre du compteur PWM pour vérifier si les valeurs changent. Si le registre ne change pas, il indique un problème avec l'opération PWM.
2. Les problèmes courants comprennent les problèmes d'horloge, les configurations incorrectes des registres PWM (par exemple, activer PWM, définir le cycle de fonctionnement correct) et les configurations supplémentaires requises pour les puces comme RK3368.

Si le registre du compteur change mais que le signal n'est toujours pas visible, le problème peut être lié à la configuration de la broche, comme :

1. Les problèmes de l'OIMUX.
2. Les erreurs de configuration du domaine de l'OI.
