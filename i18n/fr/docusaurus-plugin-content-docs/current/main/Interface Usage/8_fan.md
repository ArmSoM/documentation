---
description: "Documentation technique officielle de ArmSoM pour FAN Interface. Retrouvez les spécifications du produit, les étapes de configuration, les instructions d’utilisation et les références pour le développement embarqué."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "FAN Interface"]
image: /img/armsom-social-card.png
sidebar_label: "8. Interface FAN"
slug: /interface-usage/fan
sidebar_position: 8
---

# 8. Interface FAN {#8-fan-interface}

## Modèle et connexion d'interface 8.1 {#81-interface-model-and-connection}

Les connecteurs et les circuits de commande varient selon les panneaux. Les modèles ci-dessous utilisent des ventilateurs 5V avec un contrôle de vitesse à faible interrupteur PWM. Le retour commuté n'est pas une sortie logique autonome PWM.

| Révision produit/matériel | Connecteur | Définition de la broche |
| --- | --- | --- |
| Sige5 V1.3, Sige7 V1.1 | CNC32, 0.8mm 1×3P | 1: 5V; 2: GND; 3: PWM-switched bas-side retour |
| Sige6 V1.0 | J19, 0.8mm 1×2P | 1: 5V; 2: PWM-switched bas-side retour |
| Autres modèles | Voir le tableau schématique/pin du produit | Ne pas déduire le câblage à partir du nombre de broches ou de la couleur du fil |

![sige5-fan](/img/general-tutorial/interface-usage/fan.png)

<div className="armsom-image-caption">Sige5-fan</div>

**Notes de connexion :**
- La broche 5V fournit le ventilateur; GND est un sol fixe.
- Un transistor de carte commute le retour bas-côté. Un ventilateur à deux fils utilise le retour commuté pour le contrôle de vitesse PWM; connecter sa piste négative au sol fixe contourne ce circuit.
- L'entrée PWM, la sortie du tachymètre et le retour de puissance d'un ventilateur trois /four-wire sont différents. Vérifiez le numéro de pièce du ventilateur, l'attribution du fil et la définition de la broche de la carte; consultez les spécifications de connecteur pour les dimensions.

## 8.2 Utilisation du ventilateur {#82-using-the-fan}

L'exemple suivant a six états (0–5). Les seuils de température et les valeurs PWM dépendent de l'arborescence de l'image et de l'appareil:

| Température   | État | PWM Vitesse |
| ------------- | ----- | --------- |
| Sous 50°C    | 0     | 0         |
| 50°C - 55°C   | 1     | 50        |
| 55°C - 60°C   | 2     | 100       |
| 60°C - 65°C   | 3     | 150       |
| 65°C - 70°C   | 4     | 200       |
| Au-dessus de 70°C    | 5     | 250       |

### Le ventilateur 8.2.1 Verify PWM est reconnu {#821-verify-pwm-fan-device-is-recognized}

Après le redémarrage, vous pouvez vérifier si le ventilateur a été reconnu et configuré correctement en exécutant la commande suivante :

```
root@armsom-sige5:/home/armsom# ls /sys/class/thermal/
```

Si la configuration pwm-fan est réussie dans l'arborescence des périphériques, vous devriez voir un répertoire comme `thermal_zoneX`, qui contient des informations relatives au contrôle du ventilateur.

### 8.2.2 Température de réglage et vitesse du ventilateur {#822-adjusting-temperature-and-fan-speed}

La vitesse du ventilateur est contrôlée par la température. Lorsque la température du système atteint un certain seuil, le système règle automatiquement la vitesse du ventilateur. Vous pouvez simuler manuellement les changements de température pour tester si le ventilateur fonctionne correctement.

Vous pouvez contrôler la politique de température à travers le sous-système thermique. Par exemple, pour vérifier l'état actuel de la température, vous pouvez utiliser la commande suivante :

```
root@armsom-sige5:/home/armsom# cat /sys/class/thermal/thermal_zone0/temp
```

Si la température dépasse un certain seuil, le système règle automatiquement la vitesse du ventilateur. Par exemple, vous pouvez utiliser des tests de stress pour augmenter rapidement la température de la puce et vérifier le fonctionnement du ventilateur:

```
root@armsom-sige5:/home/armsom# stress --cpu 4
```
