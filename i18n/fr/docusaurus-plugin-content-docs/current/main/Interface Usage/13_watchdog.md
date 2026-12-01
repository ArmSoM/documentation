---
description: "Documentation technique officielle de ArmSoM pour Watchdog Introduction. Retrouvez les spécifications du produit, les étapes de configuration, les instructions d’utilisation et les références pour le développement embarqué."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Watchdog Introduction"]
image: /img/armsom-social-card.png
sidebar_label: "13. Utilisation du chien de garde"
slug: /interface-usage/watchdog
sidebar_position: 13
---

# 13. Présentation du chien de garde {#13-watchdog-introduction}

**Chien de garde** est un mécanisme matériel ou logiciel utilisé pour surveiller l'état opérationnel du système. Sa fonction principale est de garantir que le système peut automatiquement récupérer ou redémarrer en cas de défaillance, en assurant la stabilité et la fiabilité du système. Il est particulièrement important dans les scénarios tels que les systèmes embarqués, les serveurs et les appareils IoT qui nécessitent un fonctionnement continu sur une longue période.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">13.1 W principe de l'orking</a><a href="#doc-section-2">Configuration de configuration de configuration de configuration de la configuration de 13.2 DTS &amp;</a><a href="#doc-section-3">Utilisation de 13.3</a><a href="#doc-section-4">Paramètres avancés 13.4</a><a href="#doc-section-5">13.5 chien de garde externe</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 13.1 W principe de l'orking {#131-working-principle}

Le principe de travail d'un chien de garde implique généralement ce qui suit:

1. **Heureur**: Lorsque le système démarre, le Watchdog active un minuteur. Si le système n'envoie pas de signal "kick" au chien de garde dans le délai prédéfini (c'est-à-dire que le système envoie régulièrement des signaux pour indiquer un fonctionnement normal), le chien de garde suppose que le système a échoué et effectue l'action de récupération prédéfinie, comme le redémarrage du système.

2. **Opération de lancement**: Normalement, le système envoie périodiquement (généralement toutes les quelques secondes ou minutes) un signal au chien de garde pour indiquer que le système fonctionne normalement. Si le système échoue ou se fige et ne peut pas envoyer le signal à temps, le chien de garde déclenchera une réinitialisation pour restaurer l'opération du système.

<span id="doc-section-2" className="armsom-section-anchor" />

## Configuration DTS et Config 13.2 {#132-dts--config-configuration}

Le nœud DTS de Watchdog est défini dans le fichier `kernel/arch/arm64/boot/dts/rockchip/rk3576.dtsi`, comme indiqué ci-dessous:

```
wdt: watchdog@2ace0000 {
    compatible = "snps,dw-wdt";
    reg = <0x0 0x2ace0000 0x0 0x100>;
    clocks = <&cru TCLK_WDT0>, <&cru PCLK_WDT0>;
    clock-names = "tclk", "pclk";
    interrupts = <GIC_SPI 40 IRQ_TYPE_LEVEL_HIGH>;
    status = "disabled";
};
```

Les utilisateurs doivent permettre `wdt` noeud dans le fichier DTS, qui est généralement activé par défaut :

```
&wdt{
    status = "okay";
};
```

Assurez-vous que la configuration suivante est activée :

```
CONFIG_WATCHDOG = y
```

<span id="doc-section-3" className="armsom-section-anchor" />

## Utilisation de 13.3 {#133-usage}

Le dispositif interne de surveillance est nommé `/dev/watchdog`, et les utilisateurs peuvent contrôler l'appareil via `echo` commande.

```
# Write any character except uppercase 'V' to "kick" the watchdog
echo 12 > /dev/watchdog

# Write the uppercase 'V' character to allow the system to "kick" the watchdog automatically
echo V > /dev/watchdog
```

### 13.3.1 Détection par défaut du chien de garde {#1331-default-watchdog-timeout}

Par défaut, le système va automatiquement "kick" le chien de garde. Si un caractère autre que le majuscule 'V' est écrit à `/dev/watchdog`, l'utilisateur doit manuellement "kick" le chien de garde. Si aucun caractère n'est écrit dans les secondes 44, le système redémarrera.

**Calcul:**

```
The default uses tclk 24M, wdt_torr is 0x3fffffff
0x3fffffff / 24000000 (clk) = 44 (sec)
wdt_torr ranges from 0x00000fff to 0x7fffffff with 16 levels.
```

### 13.3.2 Utilisation d'un script Shell pour lancer le chien de garde {#1332-using-a-shell-script-to-kick-the-watchdog}

Le script shell suivant "kicks" le chien de garde toutes les 30 secondes.

```
#!/bin/bash

# Watchdog device file path
WATCHDOG_DEVICE="/dev/watchdog"

# "Kick" the watchdog every 30 seconds
while true; do
  # Write to the watchdog device
  echo "1" > $WATCHDOG_DEVICE
  
  # Wait for 30 seconds
  sleep 30
done
```

### 13.3.3 Utilisation d'un programme C pour lancer le chien de garde {#1333-using-a-c-program-to-kick-the-watchdog}

Le programme C suivant « kicks » le chien de garde toutes les 30 secondes.


<details className="armsom-long-code"><summary>Développer le code complet/les commandes et la sortie (original complet)</summary>

```
#include <stdio.h>
#include <unistd.h>
#include <fcntl.h>
#include <sys/ioctl.h>
#include <linux/watchdog.h>

int main() {
    int wd;
    
    // Open the watchdog device
    wd = open("/dev/watchdog", O_WRONLY);
    if (wd == -1) {
        perror("Unable to open watchdog device");
        return 1;
    }

    // Set an infinite loop to "kick" the watchdog every 30 seconds
    while (1) {
        // Write to the watchdog device
        if (write(wd, "1", 1) == -1) {
            perror("Unable to write to watchdog device");
            close(wd);
            return 1;
        }

        // Wait for 30 seconds before "kicking" the watchdog again
        sleep(30);
    }

    // Close the device
    close(wd);

    return 0;
}
```

</details>


<span id="doc-section-4" className="armsom-section-anchor" />

## Paramètres avancés 13.4 {#134-advanced-settings}

`DW_WDT_DEFAULT_SECONDS` est utilisé pour définir la valeur de timeout par défaut pour le Watchdog. Par défaut, si le système ne « kick » pas le chien de garde dans ce temps, le chien de garde déclenchera une réinitialisation. Modifier cette valeur change la période de temps qui déclenche le chien de garde.

### 13.4.1 Exemple de modification du code {#1341-example-code-modification}

Si vous voulez définir le timeout par défaut en 1 seconde, vous pouvez le modifier comme suit:

```c
#define DW_WDT_DEFAULT_SECONDS 1  // Set default timeout to 1 second
```

<span id="doc-section-5" className="armsom-section-anchor" />

## 13.5 chien de garde externe {#135-external-watchdog}

Les chiens de garde externes du matériel interagissent habituellement avec le système hôte à travers les fichiers de périphérique. Dans un système Linux, si l'appareil prend en charge un chien de garde externe, il génère généralement un fichier de périphérique nommé `wdt_XXX` dans le `/dev/` répertoire, où `XXX` représente le nom ou l'identificateur du matériel spécifique.

Vous pouvez vérifier si les fichiers périphériques externes de watchdog matériel existent en utilisant la commande suivante:

```
ls /dev/wdt_*
```

Si l'appareil existe, il indique que le système prend en charge le chien de garde externe.
