---
description: "Documentation technique officielle de ArmSoM pour UART Usage. Retrouvez les spécifications du produit, les étapes de configuration, les instructions d’utilisation et les références pour le développement embarqué."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "UART Usage"]
image: /img/armsom-social-card.png
sidebar_label: "5. Utilisation de UART"
slug: /interface-usage/uart
sidebar_position: 5
---
# 5. Utilisation de UART {#5-uart-usage}
<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">5.1 Introduction à UART</a><a href="#doc-section-2">Exemple d'utilisation de 5.2 UART</a><a href="#doc-section-3">Port série de consoles 5.3</a><a href="#doc-section-4">Configuration de taux de baud 5.4</a><a href="#doc-section-5">5.5 Utilisation de DMA</a><a href="#doc-section-6">5.6 Utilisation du contrôle de débit matériel</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 5.1 Introduction à UART {#51-introduction-to-uart}

Rockchip UART (Récepteur/Transmetteur Asynchrone Universel) est basé sur la norme de port série 16550A et prend en charge les caractéristiques suivantes:
- Prend en charge les bits de données 5, 6, 7, 8.
- Prend en charge les bits d'arrêt 1, 1.5, 2.
- Supporte la parité étrange et même (la parité des marques et des espaces ne sont pas supportées).
- Les supports reçoivent FIFO et transmettent FIFO, généralement des octets 32 ou 64.
- Prend en charge un taux de baud de 4M maximum, mais le taux de baud dépend de la stratégie de division de l'horloge à puce.
- Prise en charge du mode de transmission par interruption et du mode de transmission DMA.
- Prise en charge du contrôle de flux matériel avec RTS+CTS.

<span id="doc-section-2" className="armsom-section-anchor" />

## Exemple d'utilisation de 5.2 UART {#52-uart-usage-example}
### 5.2.1 Pins UART {#521-uart-pins}
- En prenant comme exemple le ArmSoM-Sige7, le UARTs standard est intégré dans l'en-tête 40-pin et peut être multiplexé pour la fonctionnalité UART.
- La UARTs disponible pour le multiplexage dans l'en-tête de la broche 40: [Définition de Sige7 40PIN](/fr/interface-usage/40pin#16-armsom-sige7)

| UART       | Épingle    | UART       | Épingle    | Fonction     |
|------------|--------|------------|--------|--------------|
| UART2_TX_M0 | 8      | UART3_TX_M1 | 12     | Transmettre une épingle |
| UART2_RX_M0 | 10     | UART3_RX_M1 | 35     | Recevoir une épingle  |
| UART7_TX_M1 | 15     | UART4_TX_M2 | 23     | Transmettre une épingle |
| UART7_RX_M1 | 11     | UART4_RX_M2 | 19     | Recevoir une épingle  |
| UART7_TX_M2 | 26     | ----------- | ------ | Transmettre une épingle |
| UART7_RX_M2 | 24     | ----------- | ------ | Recevoir une épingle  |

### 5.2.2 Permettre UART Interface de communication {#522-enabling-uart-communication-interface}

Par défaut, les interfaces UART sont désactivées et doivent être activées pour une utilisation.

:::tip
 Le port série de débogage est activé par défaut, disponible sur les broches 8/10 de l'en-tête 40-pin. 
:::

Dans le système d'exploitation Ubuntu/debian, le fichier txt/boot/uEnv/uEnv. est utilisé pour configurer les paramètres de démarrage du système et les plugins arborescence de périphériques. Vous pouvez modifier ce fichier pour activer ou désactiver les superpositions de périphériques UART afin de s'assurer que le bus UART est correctement chargé au démarrage.

Pour vérifier ou activer les superpositions de périphériques UART, suivez les étapes suivantes :

- **Configuration de superposition de l'arborescence des périphériques**

Ouvrir le fichier : Ouvrez le fichier /boot/uEnv/uEnv. txt à travers le terminal, par exemple :

```bash
root@armsom:/home/armsom# sudo vi /boot/uEnv/uEnv.txt
```

Par exemple, pour permettre `uart3-m1`, ajouter `rk3588-uart3-m1` à la section superpositions comme ceci:

```
#dtoverlay=/dtb/overlay/rk3588-armsom-uart2-m2.dtbo
dtoverlay=/dtb/overlay/rk3588-armsom-uart3-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-uart4-m2.dtbo

```

Supprimer `#` avant dtoverlay, après avoir édité, enregistrez le fichier et quittez l'éditeur pour redémarrer le système pour que la configuration prenne effet :

```bash
// Run sync first
armsom@armsom:/boot# sync
armsom@armsom:/boot# sudo reboot
```

:::tip
- Q: Si le système est redémarré en tirant directement la puissance, est-il possible que les fichiers ne soient pas mis à jour ou que le système de superposition ne démarre pas?
- R : Lorsque vous déconnectez brusquement la puissance ou forcez un arrêt, il y a un risque que les fichiers ne soient pas correctement synchronisés de la mémoire (RAM) au périphérique de stockage (p. ex. disque dur ou SSD). Cela se produit parce que le système d'exploitation cache généralement les données en mémoire et les écrit périodiquement sur le disque. Pour éviter ce problème, il est recommandé d'exécuter la commande « sync » avant de fermer, en s'assurant que toutes les données sont écrites sur le disque avant de tirer la puissance ou d'arrêter. 
:::

- **Vérifier que UART est activé**

Après le redémarrage, vous pouvez vérifier si le UART fonctionne correctement en exécutant la commande suivante :

```bash
root@armsom:/home/armsom# ls /dev/tty*  # List terminal devices
// After configuring the serial port, the corresponding software nodes will be:
UART3:   /dev/ttyS3
UART4:   /dev/ttyS4
```

### 5.2.3 Utilisation du port série pour réveiller le système {#523-using-serial-port-to-wake-up-the-system}
La fonction de réveil du port série maintient le port série ouvert pendant la veille du système, et définit le port série interruption comme source de réveil. Pour utiliser ce paramètre, les paramètres suivants doivent être ajoutés à la source de l'arborescence de l'appareil (DTS) :

```bash
&uart1 {
    wakeup-source;
};
```

<span id="doc-section-3" className="armsom-section-anchor" />

## Port série de consoles 5.3 {#53-console-serial-port}
- Dans ArmSoM-Sige7, UART2 est utilisé comme port série console pour les utilisateurs de voir les informations de démarrage et pour le débogage quotidien.
### Pilote 5.3.1 {#531-driver}

```bash
kernel/drivers/soc/rockchip/fiq_debugger/rk_fiq_debugger.c
```

### Configuration des DTS 5.3.2 {#532-dts-configuration}
Depuis le `fiq_debugger` et les ports série réguliers sont mutuellement exclusifs, lorsque les `fiq_debugger` Le noeud est activé, le noeud UART doit être désactivé.

```bash
fiq_debugger: fiq-debugger {
    compatible = "rockchip,fiq-debugger";
    rockchip,serial-id = <2>;
    rockchip,wake-irq = <0>;
    /* If enabling uart uses irq instead of fiq */
    rockchip,irq-mode-enable = <1>;
    rockchip,baudrate = <1500000>;  /* Only 115200 and 1500000 */
    interrupts = <GIC_SPI 423 IRQ_TYPE_LEVEL_LOW>;
    pinctrl-names = "default";
    pinctrl-0 = <&uart2m0_xfer>;
    status = "okay";
};

&uart2 {
    status = "disabled";
};
```
Voici une brève explication de certains paramètres:
- `rockchip,serial-id`: Le numéro UART utilisé. Modifier le serial-id enregistrera le `fiq_debugger` comme un autre dispositif TtyFIQ.
- `rockchip,irq-mode-enable`: Réglez sur 1 pour utiliser les interruptions IRQ, 0 pour utiliser les interruptions FIQ.
- `interrupts`: Configuration pour les interruptions auxiliaires, généralement peut rester par défaut.

### Essais 5.3.3 {#533-testing}
Un programme de test officiel est disponible pour le débogage UART : `ts_uart.uart` ( stocké dans le lecteur réseau sous 1. Outils de développement -&gt; Outils de test), ainsi que deux fichiers de test `send_0x55` et `send_00_ff`. 

Poussez le programme d'essai sur un chemin sur le tableau de développement:

```bash
adb root
adb remount
adb push ts_uart.uart /data
adb push send_0x55 /data
adb push send_00_ff /data
```

Définir les autorisations exécutables pour le programme de test :

```bash
sudo chmod +x /data/ts_uart.uart
```

Utilisez la commande suivante pour obtenir de l'aide pour le programme :

```bash
console:/ # ./data/ts_uart.uart
```
**Exemples d'essai:**
- Envoi des données :
```bash
ts_uart s init.rc 1500000 0 0 0 /dev/ttyS0
```
- Mode boucle-retour:
```bash
ts_uart m init.rc 1500000 0 0 0 /dev/ttyS0
```

### Envoyer le test 5.3.3.1 {#5331-testing-send}
Envoi de données en utilisant la commande suivante, avec fichiers `send_0x55` et `send_00_ff` comme les données à envoyer:

```bash
./data/ts_uart.uart s ./data/send_0x55 1500000 0 0 0 /dev/ttyS3
./data/ts_uart.uart s ./data/send_00_ff 1500000 0 0 0 /dev/ttyS3
```

Vous pouvez utiliser un adaptateur USB-à-UART connecté à un PC pour valider la transmission à l'aide d'un outil de débogue de port série.

### 5.3.3.2 Tester recevoir {#5332-testing-receive}
Pour recevoir les données, utilisez la commande suivante, avec `receive_0x55` comme fichier pour enregistrer les données reçues:

```bash
./data/ts_uart.uart r ./data/receive_0x55 1500000 0 0 0 /dev/ttyS1
```

Envoyez les données à l'aide d'un outil de débogage en série du côté PC, et le programme vérifiera et imprimera automatiquement les données reçues en valeurs ASCII hexadécimales.

### Essai interne de retour de boucle 5.3.3.3 {#5333-internal-loop-back-test}
Pour un test interne de retour en boucle, utilisez la commande suivante :

```bash
./data/ts_uart.uart m ./data/send_00_ff 1500000 0 0 0 /dev/ttyS3
```

Vous pouvez arrêter le test en appuyant sur Ctrl+C et vérifier le journal pour comparer les données envoyées et reçues pour en assurer la cohérence :

```bash
Sending data from file to port...
send:1172, receive:1172 total:1172 # Data matches, test successful
send:3441, receive:3537 total:3441 # Data mismatch, test failed
```

Si le test échoue, il peut indiquer un problème avec le port série ou un autre programme utilisant le même port série. Vous pouvez vérifier quel programme utilise le port série avec la commande suivante :

```bash
lsof | grep ttyS3
```

<span id="doc-section-4" className="armsom-section-anchor" />

## Configuration de taux de baud 5.4 {#54-baud-rate-configuration}

Le taux de baud-baud UART est calculé comme suit: 

```
UART Baud Rate = Clock Source / Internal Divider / 16
```

Lorsque la source d'horloge est directement fournie par un cristal 24M, le UART utilisera le diviseur interne pour atteindre le taux de baud. Lorsque la source d'horloge est issue du module CRU avec la division PLL, le taux de baud UART est généralement 1/16 de la source d'horloge de travail. La vitesse de baudisation réelle et la stabilité de transmission des données sont principalement déterminées par la stratégie de division de l'horloge UART.

Rockchip UART assure un support stable pour les taux de bauds communs tels que 115200, 460800, 921600, 1500000, 3000000 et 4000000. Pour les taux de baudisme spéciaux, il peut être nécessaire de modifier la stratégie de division de l'horlogerie.

<span id="doc-section-5" className="armsom-section-anchor" />

## 5.5 Utilisation de DMA {#55-using-dma}

Le mode de transmission DMA pour UART est plus bénéfique lorsque vous transmettez de grandes quantités de données, car il réduit la charge du processeur. En général, le DMA n'améliore pas significativement la vitesse de transmission par rapport au mode d'interruption. En effet, les processeurs modernes ont des performances élevées et les goulets d'étranglement de transmission sont plus probables au niveau périphérique. De plus, le démarrage de DMA nécessite des ressources supplémentaires, et les données UART ont souvent des longueurs variables, ce qui peut réduire l'efficacité de transmission de DMA.

Il est donc généralement recommandé d'utiliser le mode de transmission d'interruption par défaut. Vous pouvez voir le journal suivant si la DMA n'est pas disponible:

```bash
failed to request DMA, use interrupt mode
```

Si les canaux DMA sont limités, vous pouvez voir le journal suivant:

```bash
got rx dma channels only
```

<span id="doc-section-6" className="armsom-section-anchor" />

## 5.6 Utilisation du contrôle de débit matériel {#56-using-hardware-flow-control}

Lorsque vous utilisez le contrôle de flux matériel, assurez-vous que le pilote UART permet le contrôle de flux matériel et que les broches de contrôle de flux CTS et RTS sont configurées correctement dans le DTS. Il est recommandé d'utiliser le contrôle du débit matériel (UART à quatre fils) dans des scénarios à taux de baud (1.5M et plus) et à grands volumes de données.
