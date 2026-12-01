---
description: "Offizielle ArmSoM technische Dokumentation für die SPI-Nutzung. Hier finden Sie Produktspezifikationen, Konfigurationsschritte, Nutzungshinweise und Referenzen zur eingebetteten Entwicklung."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "SPI Usage"]
image: /img/armsom-social-card.png
sidebar_label: "7. SPI Verwendung"
slug: /interface-usage/spi
sidebar_position: 7
---

# 7. SPI Verwendung {#7-spi-usage}

SPI (Serial Peripheral Interface) ist ein verbreitetes synchrones serielles Kommunikationsprotokoll für den Datenaustausch zwischen Mikrocontrollern (MCU) und externen Geräten. Es wurde von Motorola Anfang der 1980er-Jahre vorgestellt und wird in vielen eingebetteten Systemen eingesetzt, etwa für Sensoren, Displays und Speichergeräte.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">7.1 SPI Funktionsprinzip der Kommunikation</a><a href="#doc-section-2">7.2 SPI Anwendungsbeispiel</a><a href="#doc-section-3">7.3 Loopback-Test</a><a href="#doc-section-4">7.4 Häufige Probleme</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 7.1 SPI Funktionsprinzip der Kommunikation {#71-spi-communication-working-principle}

Das SPI-Protokoll verwendet eine Master-Slave-Architektur, bei der ein Master-Gerät ein oder mehrere Slave-Geräte für den Datenaustausch steuert. Sein Funktionsprinzip umfasst hauptsächlich vier Signalleitungen und Zeitsteuerung:

1. Signalleitungen
- **MOSI (Master Out Slave In)**: Die Datenleitung, die zum Senden von Daten vom Master-Gerät zum Slave-Gerät verwendet wird.
- **MISO (Master In Slave Out)**: Die Datenleitung, die zum Senden von Daten vom Slave-Gerät zum Master-Gerät verwendet wird.
- **SCK (Serielle Uhr)**: Das vom Master-Gerät generierte Taktsignal zur Synchronisierung der Datenübertragung.
- **SS/CS (Slave-Auswahl/Chip-Auswahl)**: Die vom Master-Gerät verwendete Leitung, um das Slave-Gerät für die Kommunikation auszuwählen. Wenn die SS-Leitung niedrig ist, zeigt dies an, dass ein bestimmtes Slave-Gerät für die Kommunikation ausgewählt ist.

2. Datenübertragung
- **Synchrone Übertragung**: Daten werden synchron unter der Steuerung des Taktsignals übertragen. Jeder Taktimpuls überträgt ein Datenbit, das über die MOSI- oder MISO-Leitung gesendet wird.
- **Vollduplex-Kommunikation**: SPI ist ein Vollduplex-Kommunikationsprotokoll, was bedeutet, dass sowohl das Master- als auch das Slave-Gerät gleichzeitig Daten senden und empfangen können.

3. Taktpolarität und Phase
- **Taktpolarität (CPOL)**: Der Pegel der Taktleitung (hoch oder niedrig) bestimmt den Zeitpunkt der Datenübertragung.
- **Taktphase (CPHA)**: Der Datenabtastzeitpunkt, typischerweise an der steigenden oder fallenden Flanke des Taktimpulses.
- SPI unterstützt vier verschiedene Taktkonfigurationen (Kombinationen aus CPOL und CPHA), was die Kompatibilität mit verschiedenen Peripheriegeräten ermöglicht.

<span id="doc-section-2" className="armsom-section-anchor" />

## 7.2 SPI Anwendungsbeispiel {#72-spi-usage-example}

### 7.2.1 SPI Pins {#721-spi-pins}

Die Platinen der ArmSoM-Serie verfügen über SPI-Peripheriegeräte auf dem 40-Pin-Header. Das folgende Beispiel verwendet die Platine Sige7. [Sige7 40PIN Pinbelegung](https://docs.armsom.org/zh/armsom-sige7#%E5%BC%95%E8%84%9A%E5%AE%9A%E4%B9%89).

| SPI    | Pin         | Funktion  | 
| -------- | ----------- | ----------- |
| SPI0_MOSI_M2 | 19            | Master-zu-Slave-Datenleitung. |
| SPI0_MISO_M2 | 21            | Slave-zu-Master-Datenleitung. |
| SPI0_CLK_M2  | 23            | Vom Master erzeugtes Taktsignal. |
| SPI0_CS0_M2 | 24            | Wird verwendet, um das spezifische Slave-Gerät auszuwählen. |
| SPI0_CS1_M2 | 26            | Wird verwendet, um das spezifische Slave-Gerät auszuwählen.|

### 7.2.2 Aktivieren der SPI Kommunikationsschnittstelle {#722-enabling-spi-communication-interface}

SPI-Schnittstellen sind standardmäßig deaktiviert und müssen zur Verwendung aktiviert werden.

Im Betriebssystem Ubuntu/debian ist /boot/uEnv/uEnv. Die TXT-Datei wird zum Konfigurieren von Systemstartparametern und Gerätebaum-Plugins verwendet. Sie können das SPI-Gerätebaum-Plugin aktivieren oder deaktivieren, indem Sie diese Datei bearbeiten, um sicherzustellen, dass der SPI-Bus beim Start korrekt geladen werden kann.

Gehen Sie folgendermaßen vor, um die SPI-Gerätebaum-Overlays zu überprüfen oder zu aktivieren:

- **Überprüfen Sie die Konfiguration des Gerätebaum-Overlays**

Datei öffnen: Öffnen Sie /boot/uEnv/uEnv. txt-Datei über das Terminal, zum Beispiel:

```bash
root@armsom:/home/armsom# sudo vi /boot/uEnv/uEnv.txt
```

Öffnen Sie am Beispiel der Aktivierung von spi0 und spi1 rk3588-armsom-spi1-m1-cs0-spidev wie folgt:

```
dtoverlay=/dtb/overlay/rk3588-armsom-spi0-m2-cs0-cs1-spidev.dtbo
dtoverlay=/dtb/overlay/rk3588-armsom-spi1-m1-cs0-spidev.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-uart2-m0.dtbo
```

Entfernen Sie die `#` Speichern Sie vor dtoverlay und nach der Bearbeitung die Datei und verlassen Sie den Editor, um das System neu zu starten, damit die Konfiguration wirksam wird:

```bash
// Run sync first
armsom@armsom:/boot# sync
armsom@armsom:/boot# sudo reboot
```

:::tip
- **F: Wenn der Strom abrupt ausgeschaltet wird, bleiben möglicherweise Dateien ungespeichert oder das Overlay-System startet nicht?**
- **A:** Wenn der Strom abrupt ausgeschaltet oder das System gewaltsam heruntergefahren wird, besteht die Gefahr, dass Dateien nicht vom Arbeitsspeicher (RAM) mit Speichergeräten (wie Festplatten oder SSDs) synchronisiert werden. Dies liegt daran, dass das Betriebssystem Daten normalerweise im Speicher zwischenspeichert und sie regelmäßig auf die Festplatte schreibt. Um dieses Problem zu vermeiden, wird empfohlen, vor dem Herunterfahren den Befehl „sync“ auszuführen, um sicherzustellen, dass alle Daten vor dem Ausschalten auf die Festplatte geschrieben werden.

:::

- **Stellen Sie sicher, dass SPI aktiviert ist**

Nachdem Sie das SPI-Gerätebaum-Plugin aktiviert haben, starten Sie das Board neu und verwenden Sie die SPI-Gerätedatei, um festzustellen, ob der SPI-Treiber erfolgreich geladen wurde.

```bash
armsom@armsom-sige5:~$ ls /dev/spi*
/dev/spidev4.1
```
Die Gerätedateien, die SPI_0 entsprechen, sind spidev0.0 und spidev0.1. Der Unterschied zwischen spidev0.0 und spidev0.1 liegt im Chipauswahlsignal. spidev0.0 verwendet CS0, spidev0.1 verwendet CS1 und der Knoten von spid1 ist/dev/spidev1.0.

<span id="doc-section-3" className="armsom-section-anchor" />

## 7.3 Loopback-Test {#73-loopback-test}

Gemäß den relevanten Parametern von ioctl können SPI Testprogramme geschrieben werden. Der Einfachheit halber werden in diesem Beispiel nur SPI-Loopback-Tests durchgeführt. Schließen Sie beim Testen einfach die MISO- und MOSI-Pins von SPI auf der Platine (Pins 19 und 21 auf der Platine) über Jumper-Kappen kurz, um einen Loopback-Test durchzuführen.

Auf diese Weise können die gesendeten Daten zurückgeleitet werden, sodass leicht überprüft werden kann, ob die SPI-Funktionalität ordnungsgemäß funktioniert.

Testcode:


<details className="armsom-long-code"><summary>Vollständigen Code/Befehle und Ausgabe erweitern (vollständiges Original)</summary>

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


### 7.3.1 Kompilieren und ausführen {#731-compile-and-run}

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

## 7.4 Häufige Probleme {#74-common-issues}

### 7.4.1 SPI Kein Signal {#741-spi-no-signal}

Hier sind ein paar Schritte zur Behebung von SPI-Kein-Signal-Problemen:

1. **Stellen Sie sicher, dass der Treiber ausgeführt wird**: Stellen Sie vor dem Debuggen sicher, dass der SPI-Treiber ordnungsgemäß ausgeführt wird und das System für die Verarbeitung von SPI-Vorgängen konfiguriert ist.
   
2. **Überprüfen Sie die IOMUX-Konfiguration**: Stellen Sie sicher, dass die IOMUX-Konfiguration für die vier SPI-Pins (MOSI, MISO, SCK, CS) korrekt und mit Ihrem Hardware-Setup übereinstimmt.

3. **Überprüfen Sie die Signalintegrität**: Überprüfen Sie beim Übertragen von Daten (TX), ob der TX-Pin eine normale Wellenform aufweist. Stellen Sie außerdem sicher, dass das Taktsignal (CLK) vorhanden ist und die Chip Select-Leitung (CS) auf Low gezogen ist.

4. **Verbessern Sie die Signalqualität**: Wenn die Taktfrequenz hoch ist, müssen Sie möglicherweise die Antriebsstärke erhöhen, um die Signalqualität zu verbessern.

5. **Überprüfen Sie, ob DMA aktiviert ist**: Wenn Sie bestätigen möchten, dass DMA aktiviert ist, suchen Sie in den UART-Protokollen nach bestimmten Meldungen. Das Fehlen der folgenden Meldungen weist darauf hin, dass DMA aktiviert ist:

```
[ 0.457137] Failed to request TX DMA channel
[ 0.457237] Failed to request RX DMA channel
```

### 7.4.2 Konfiguration der Taktabtastverzögerung {#742-clock-sampling-delay-configuration}

Bei hohen E/A-Raten von SPI kann der Standardmodus SPI möglicherweise nicht mit der Ausgangsverzögerung des externen Geräts mithalten. Dies kann dazu führen, dass der SPI-Master keine gültigen Daten erfasst. In solchen Fällen ist die Aktivierung der SPI Read Sample Delay (RSD)-Logik erforderlich. Die Hauptmerkmale der RSD-Steuerlogik sind:

- Die konfigurierbaren Verzögerungswerte sind 0, 1, 2 und 3.
- Die Verzögerungseinheit ist 1 SPI Taktzyklus (Controller-Betriebstakt).

Wenn beispielsweise der SPI-Takt (spi_clk) 200MHz ist (mit einer 5ns-Zyklusperiode), wäre die tatsächliche Verzögerungskonfiguration in Bezug auf den effektiven Wert:

- Für eine 12ns rx-sample-delay-Einstellung ist der nächste gültige Verzögerungswert 10ns (da das System 0ns, 5ns, 10ns und 15ns unterstützt).

Wenn Sie also eine Verzögerung von 12ns festlegen, wird diese auf 10ns gerundet.

### 7.4.3 SPI Übertragungsrate und Optimierung der hohen CPU-Auslastung {#743-spi-transfer-rate-and-high-cpu-utilization-optimization}

Wenn die Übertragungsrate SPI niedrig ist oder eine hohe E/A-Last vorliegt, kann die CPU-Auslastung aus folgenden Gründen hoch sein:

- **Kleine Übertragungsgranularität**: Wenn die Übertragungsgröße SPI klein ist, aber viele Übertragungen erforderlich sind, führt dies zu häufigen Planungen und Unterbrechungen.
  - SPI Thread-Planung.
  - Interrupt-Scheduling (wenn interruptgesteuerte Übertragungen verwendet werden).
  - CPU-Leerlaufplanung.

**Optimierungsanweisungen**:

1. **Aktivieren Sie die automatische Laufzeit**: Stellen Sie die Laufzeit-Autosuspend-Verzögerung auf 500ms ein (dieser Wert kann je nach tatsächlichen Tests variieren). Sie können dies ändern, indem Sie Folgendes hinzufügen `rockchip,autosuspend-delay-ms` Attribut zum Gerätebaum (DTS).

2. **Geringere CPU-Last**: Wechseln Sie zu Interrupt-gesteuerten (IRQ) Übertragungen anstelle von direkten Übertragungen, was möglicherweise einen Leistungsvorteil bietet. Für eine DMA-basierte Übertragung müssen Sie möglicherweise auch die Interrupt-Handler optimieren.

3. **Reduzieren Sie die CPU-Last mit DMA**: Passen Sie bei Verwendung von DMA die TX-DMA-Pipeline an, um die Wartezeit in den DMA-Rückruffunktionen zu verkürzen und sicherzustellen, dass die CPU weniger Zeit damit verbringt, darauf zu warten, dass der FIFO die Übertragung beendet.
