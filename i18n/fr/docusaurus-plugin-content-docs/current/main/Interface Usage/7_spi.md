---
description: "Documentation technique officielle de ArmSoM pour SPI Usage. Retrouvez les spécifications du produit, les étapes de configuration, les instructions d’utilisation et les références pour le développement embarqué."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "SPI Usage"]
image: /img/armsom-social-card.png
sidebar_label: "7. Utilisation de SPI"
slug: /interface-usage/spi
sidebar_position: 7
---

# 7. Utilisation de SPI {#7-spi-usage}

SPI (Sérial Peripheral Interface) est un protocole de communication série synchrone commun utilisé pour l'échange de données entre microcontrôleurs (MCU) et périphériques externes. Il a été proposé par Motorola dans les 1980s tôt et est largement utilisé dans divers systèmes embarqués tels que les capteurs, les écrans, les dispositifs de stockage, et plus encore.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">7.1 SPI Principe de travail de la communication</a><a href="#doc-section-2">Exemple d'utilisation de 7.2 SPI</a><a href="#doc-section-3">Essai de retour de boucle 7.3</a><a href="#doc-section-4">7.4 Questions communes</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 7.1 SPI Principe de travail de la communication {#71-spi-communication-working-principle}

Le protocole SPI utilise une architecture maître-esclave, où un appareil maître contrôle un ou plusieurs appareils esclaves pour l'échange de données. Son principe de fonctionnement comprend principalement quatre lignes de signal et un contrôle de la synchronisation:

1. Lignes de signalisation
- **MOSI (Maître hors Esclave)**: La ligne de données utilisée pour envoyer des données du périphérique maître au périphérique esclave.
- **MISO (Maître en esclave)**: La ligne de données utilisée pour envoyer les données du périphérique esclave au périphérique maître.
- **COU (horloge de série)**: Le signal d'horloge généré par le dispositif maître pour synchroniser la transmission de données.
- **SS/CS (Sélection d'esclave/Chip)**: La ligne utilisée par le périphérique maître pour sélectionner le périphérique esclave pour la communication. Lorsque la ligne SS est basse, elle indique qu'un périphérique esclave spécifique est sélectionné pour la communication.

2. Transmission des données
- **Transmission synchrone**: Les données sont transmises synchronement sous le contrôle du signal de l'horloge. Chaque impulsion d'horloge transmet un bit de données, qui est envoyé par la ligne MOSI ou MISO.
- **Communication intégrale**: SPI est un protocole de communication duplex complet, ce qui signifie que les périphériques maître et esclave peuvent envoyer et recevoir des données simultanément.

3. Polarité et phase de l'horloge
- **Polarité de l'horloge (CPOL)**: Le niveau de la ligne d'horloge (haute ou basse) détermine le moment de la transmission des données.
- **Phase d'horlogerie (CPHA)**: Le moment de l'échantillonnage des données, généralement au bord ascendant ou descendant de l'impulsion de l'horloge.
- SPI prend en charge quatre configurations d'horloges différentes (combinaisons de CPOL et CPHA), ce qui permet une compatibilité avec différents périphériques.

<span id="doc-section-2" className="armsom-section-anchor" />

## Exemple d'utilisation de 7.2 SPI {#72-spi-usage-example}

### 7.2.1 Pins SPI {#721-spi-pins}

Les cartes ArmSoM de la série ont des périphériques SPI sur l'en-tête 40-pin. L'exemple suivant utilise la carte Sige7. [Pinout Sige7 40PIN](https://docs.armsom.org/zh/armsom-sige7#%E5%BC%95%E8%84%9A%E5%AE%9A%E4%B9%89).

| SPI    | Épingle         | Fonction  | 
| -------- | ----------- | ----------- |
| SPI0_MOSI_M2 | 19            | Ligne de données Master-to-Slave. |
| SPI0_MISO_M2 | 21            | Ligne de données Esclave-à-Maître. |
| SPI0_CLK_M2  | 23            | Signal d'horloge généré par le maître. |
| SPI0_CS0_M2 | 24            | Utilisé pour sélectionner le périphérique esclave spécifique. |
| SPI0_CS1_M2 | 26            | Utilisé pour sélectionner le périphérique esclave spécifique.|

### 7.2.2 Permettre SPI Interface de communication {#722-enabling-spi-communication-interface}

Les interfaces SPI sont désactivées par défaut et doivent être activées pour une utilisation.

Dans le système d'exploitation Ubuntu/debian, le fichier txt/boot/uEnv/uEnv. est utilisé pour configurer les paramètres de démarrage du système et les plugins arborescence de périphériques. Vous pouvez activer ou désactiver le plugin de l'arborescence de périphérique SPI en éditant ce fichier pour s'assurer que le bus SPI peut être chargé correctement au démarrage.

Pour vérifier ou activer les superpositions de l'arborescence SPI, suivez les étapes suivantes :

- **Vérifier la configuration de recouvrement de l'arbre de périphérique**

Ouvrir le fichier : Ouvrez le fichier /boot/uEnv/uEnv. txt à travers le terminal, par exemple :

```bash
root@armsom:/home/armsom# sudo vi /boot/uEnv/uEnv.txt
```

En prenant l'activation de spi0 et spi1 comme exemple, ouvrir rk3588-armsom-spi1-m1-cs0-spidev comme suit:

```
dtoverlay=/dtb/overlay/rk3588-armsom-spi0-m2-cs0-cs1-spidev.dtbo
dtoverlay=/dtb/overlay/rk3588-armsom-spi1-m1-cs0-spidev.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-uart2-m0.dtbo
```

Supprimer `#` avant dtoverlay, après avoir édité, enregistrez le fichier et quittez l'éditeur pour redémarrer le système pour que la configuration prenne effet :

```bash
// Run sync first
armsom@armsom:/boot# sync
armsom@armsom:/boot# sudo reboot
```

:::tip
- **Q: Si l'alimentation est coupée brusquement, les fichiers peuvent-ils rester non enregistrés ou le système de superposition ne peut pas démarrer?**
- **A:** Lorsque l'alimentation est brusquement coupée ou que le système est fortement coupé, il y a un risque que les fichiers ne soient pas synchronisés de la mémoire (RAM) aux périphériques de stockage (comme les disques durs ou les SSD). Cela se produit parce que le système d'exploitation cache généralement les données en mémoire et les écrit périodiquement sur disque. Pour éviter ce problème, il est recommandé d'exécuter la commande -ync-- avant de fermer pour s'assurer que toutes les données sont écrites sur le disque avant de s'éteindre. 
:::

- **Vérifier que SPI est activé**

Après avoir activé le plugin de l'arborescence de périphériques SPI, redémarrez le tableau et utilisez le fichier de périphériques SPI pour déterminer si le pilote SPI a été chargé avec succès.

```bash
armsom@armsom-sige5:~$ ls /dev/spi*
/dev/spidev4.1
```
Les fichiers de périphérique correspondant à SPI_0 sont spidev0.0 et spidev0.1. La différence entre spidev0.0 et spidev0.1 réside dans le signal de sélection de puces. spidev0.0 utilise CS0, spidev0.1 utilise CS1, et le noeud de spid1 est/dev/spidev1.0.

<span id="doc-section-3" className="armsom-section-anchor" />

## Essai de retour de boucle 7.3 {#73-loopback-test}

Selon les paramètres pertinents de ioctl, les programmes de test SPI peuvent être écrits. Pour plus de simplicité, cet exemple ne conduit que des tests de retour en boucle SPI. Lors des essais, il suffit de court-circuiter les broches MISO et MOSI de SPI sur la carte (pins 19 et 21 sur la carte) par des bouchons de saut pour réaliser des essais de retour.

De cette façon, les données envoyées peuvent être lues en boucle, ce qui facilite la vérification de la fonctionnalité SPI qui fonctionne correctement.

Code d'essai:


<details className="armsom-long-code"><summary>Développer le code complet/les commandes et la sortie (original complet)</summary>

```c
#include <sys/ioctl.h>
#include <sys/types.h>
#include <sys/stat.h>
#include <fcntl.h>
#include <unistd.h>
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
#include <linux/spi/spidev.h>

#define SPI_DEV_PATH "/dev/spidev4.1"

/* SPI receive and send buffers */
unsigned char tx_buffer[100] = "hello the world ! ArmSoM is awesome!";
unsigned char rx_buffer[100];

int fd;                  					// SPI device file descriptor
static unsigned  mode = SPI_MODE_2;         // SPI mode
static uint8_t bits = 8;        			// Bits per word for data
static uint32_t speed = 10000000; 			// Transmission speed
static uint16_t delay = 0;          			// Delay between transmissions

// SPI transfer function
void transfer(int fd, uint8_t const *tx, uint8_t const *rx, size_t len)
{
  	int ret;
  	struct spi_ioc_transfer tr = {
      	.tx_buf = (unsigned long)tx,
      	.rx_buf = (unsigned long)rx,
      	.len = len,
      	.delay_usecs = delay,
      	.speed_hz = speed,
      	.bits_per_word = bits,
      	.tx_nbits = 1,
      	.rx_nbits = 1
  	};

  	// Perform SPI transfer
  	ret = ioctl(fd, SPI_IOC_MESSAGE(1), &tr);
  	if (ret < 1)
  	  	perror("SPI transfer failed");
}

// SPI initialization function
void spi_init(int fd)
{
  	int ret;

	// Set SPI mode
  	ret = ioctl(fd, SPI_IOC_WR_MODE32, &mode);
  	if (ret == -1)
  	  	perror("Can't set SPI mode");

	// Set bits per word
  	ret = ioctl(fd, SPI_IOC_WR_BITS_PER_WORD, &bits);
  	if (ret == -1)
    	perror("Can't set bits per word");

	// Set maximum speed
  	ret = ioctl(fd, SPI_IOC_WR_MAX_SPEED_HZ, &speed);
  	if (ret == -1)
    	perror("Can't set max speed");

	// Print configuration
   	printf("SPI Mode: 0x%x\n", mode);
    printf("Bits per word: %d\n", bits);
    printf("Max speed: %d Hz (%d KHz)\n", speed, speed / 1000);
}

int main(int argc, char *argv[])
{
	if (argc < 2) {
    	fprintf(stderr, "Usage: %s [device_path]\n", argv[0]);
    	return -1;
	}

	// Open SPI device
	fd = open(argv[1], O_RDWR); // Open the file and enable read/write
    if (fd < 0) {
        perror("Can't open SPI device");
        return -1;
    }

	// Initialize SPI configuration
	spi_init(fd);

	// Clear receive buffer
	memset(rx_buffer, 0, sizeof(rx_buffer));

	// Perform data transmission and reception
	transfer(fd, tx_buffer, rx_buffer, sizeof(tx_buffer));

	// Print the contents of send and receive buffers
	printf("TX Buffer: %s\n", tx_buffer);
	printf("RX Buffer: %s\n", rx_buffer);

	// Close the device
	close(fd);

	return 0;
}
```

</details>


### 7.3.1 Compiler et exécuter {#731-compile-and-run}

```
# Compile
armsom@armsom-sige5:~$ gcc spi_selftest.c -o spi_selftest

# Run
armsom@armsom-sige5:~$ sudo ./spi_selftest /dev/spidev4.1 // Shorted
SPI Mode: 0x2
Bits per word: 8
Max speed: 10000000 Hz (10000 KHz)
TX Buffer: hello the world ! ArmSoM is awesome!
RX Buffer: hello the world ! ArmSoM is awesome!

armsom@armsom-sige5:~$ sudo ./spi_selftest /dev/spidev4.1 // Not shorted
SPI Mode: 0x2
Bits per word: 8
Max speed: 10000000 Hz (10000 KHz)
TX Buffer: hello the world ! ArmSoM is awesome!
RX Buffer: ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒
```


<span id="doc-section-4" className="armsom-section-anchor" />

## 7.4 Questions communes {#74-common-issues}

### 7.4.1 SPI Pas de signal {#741-spi-no-signal}

Voici quelques étapes pour dépanner SPI aucun problème de signal:

1. **S'assurer que le conducteur fonctionne**: Avant de déboger, assurez-vous que le pilote SPI fonctionne correctement et que le système est configuré pour gérer les opérations SPI.
   
2. **Vérifier la configuration IOMUX**: Vérifiez que la configuration IOMUX des quatre broches SPI (MOSI, MISO, SCK, CS) est correcte et alignée avec votre configuration matérielle.

3. **Vérifier l'intégrité du signal**: Lors de la transmission des données (TX), vérifiez la broche TX pour obtenir une forme d'onde normale. Vérifiez également que le signal d'horloge (CLK) est présent et que la ligne Chip Select (CS) est tirée à basse altitude.

4. **Améliorer la qualité des signaux**: Si la fréquence de l'horloge est élevée, vous devrez peut-être augmenter la force de l'entraînement pour améliorer la qualité du signal.

5. **Vérifiez si DMA est activé**: Si vous voulez confirmer que DMA est activé, recherchez des messages spécifiques dans les journaux UART. L'absence des messages suivants indique que le DMA est activé :

```
[ 0.457137] Failed to request TX DMA channel
[ 0.457237] Failed to request RX DMA channel
```

### Configuration du délai d'échantillonnage de l'horloge 7.4.2 {#742-clock-sampling-delay-configuration}

Pour les débits élevés de SPI IO, le mode standard SPI peut ne pas être en mesure de correspondre au délai de sortie du périphérique externe. Cela peut entraîner l'échec du maître SPI à capturer des données valides. Dans de tels cas, il est nécessaire d'activer la logique SPI Read Sample Delay (rsd) . Les principales caractéristiques de la logique de contrôle rsd sont les suivantes:

- Les valeurs de retard configurables sont 0, 1, 2 et 3.
- L'unité de retard est le cycle d'horloge 1 SPI (horloge de commande).

Par exemple, si l'horloge SPI (spi_clk) est 200MHz (avec une période de cycle 5ns), la configuration de retard réelle en termes de valeur effective serait:

- Pour un réglage de retard de 12ns rx-sample-delay, la valeur de retard la plus proche valide est 10ns (puisque le système prend en charge 0ns, 5ns, 10ns et 15ns).

Ainsi, si vous définissez un délai 12ns, il sera arrondi à 10ns.

### 7.4.3 SPI Taux de transfert et optimisation d'utilisation élevée des processeurs {#743-spi-transfer-rate-and-high-cpu-utilization-optimization}

Lorsque le taux de transfert SPI est faible ou qu'il y a une charge élevée d'entrées/sorties, l'utilisation du processeur peut être élevée pour les raisons suivantes :

- **Granularité de transfert**Si la taille du transfert SPI est petite, mais que de nombreux transferts sont nécessaires, cela déclenchera des horaires fréquents et des interruptions.
  - Programmation des fils SPI.
  - Horaires interrompus (si des transferts interrompus sont utilisés).
  - CPU occurence sans emploi.

**Orientations d'optimisation**:

1. **Activer l'exécution automatique**: Réglez le délai d'exécution sur 500ms (cette valeur peut varier en fonction des tests réels). Vous pouvez modifier cela en ajoutant le `rockchip,autosuspend-delay-ms` l'attribut à l'arborescence des périphériques (DTS).

2. **Charge du processeur inférieur**: Passer à des transferts à interruption (IRQ) au lieu de transferts directs, ce qui pourrait offrir un avantage de performance. Pour un transfert basé sur le DMA, vous devrez peut-être optimiser les gestionnaires d'interruption aussi bien.

3. **Réduire la charge de processeur avec DMA**: Si vous utilisez DMA, ajustez le pipeline DMA TX pour réduire le temps d'attente dans les fonctions de rappel DMA et assurez-vous que le CPU passe moins de temps à attendre que le FIFO termine la transmission.
