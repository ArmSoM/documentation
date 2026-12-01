---
description: "Offizielle ArmSoM technische Dokumentation für die UART-Nutzung. Hier finden Sie Produktspezifikationen, Konfigurationsschritte, Nutzungshinweise und Referenzen zur eingebetteten Entwicklung."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "UART Usage"]
image: /img/armsom-social-card.png
sidebar_label: "5. UART Verwendung"
slug: /interface-usage/uart
sidebar_position: 5
---
# 5. UART Verwendung {#5-uart-usage}
<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">5.1 Einführung in UART</a><a href="#doc-section-2">5.2 UART Anwendungsbeispiel</a><a href="#doc-section-3">5.3 Serieller Port der Konsole</a><a href="#doc-section-4">5.4 Baudratenkonfiguration</a><a href="#doc-section-5">5.5 Mit DMA</a><a href="#doc-section-6">5.6 Verwenden der Hardware-Flusskontrolle</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 5.1 Einführung in UART {#51-introduction-to-uart}

Rockchip UART (Universal Asynchronous Receiver/Transmitter) basiert auf dem seriellen Port-Standard 16550A und unterstützt die folgenden Funktionen:
- Unterstützt 5, 6, 7, 8 Datenbits.
- Unterstützt 1, 1.5, 2 Stoppbits.
- Unterstützt ungerade und gerade Parität (Mark- und Space-Parität werden nicht unterstützt).
- Unterstützt den Empfang von FIFO und das Senden von FIFO, normalerweise 32 Bytes oder 64 Bytes.
- Unterstützt eine maximale Baudrate von 4M, die tatsächliche Baudrate hängt jedoch von der Taktteilungsstrategie des Chips ab.
- Unterstützt den Interrupt-gesteuerten Übertragungsmodus und den DMA-Übertragungsmodus.
- Unterstützt Hardware-Flusskontrolle mit RTS+CTS.

<span id="doc-section-2" className="armsom-section-anchor" />

## 5.2 UART Anwendungsbeispiel {#52-uart-usage-example}
### 5.2.1 UART Pins {#521-uart-pins}
- Am Beispiel der ArmSoM-Sige7 sind die regulären UARTs in den 40-Pin-Header integriert und können für die UART-Funktionalität gemultiplext werden.
- Die verfügbaren UARTs für das Multiplexen im 40-Pin-Header: [Sige7 40PIN-Definition](/de/interface-usage/40pin#16-armsom-sige7)

| UART       | Pin    | UART       | Pin    | Funktion     |
|------------|--------|------------|--------|--------------|
| UART2_TX_M0 | 8      | UART3_TX_M1 | 12     | Pin übertragen |
| UART2_RX_M0 | 10     | UART3_RX_M1 | 35     | Pin erhalten  |
| UART7_TX_M1 | 15     | UART4_TX_M2 | 23     | Pin übertragen |
| UART7_RX_M1 | 11     | UART4_RX_M2 | 19     | Pin erhalten  |
| UART7_TX_M2 | 26     | ----------- | ------ | Pin übertragen |
| UART7_RX_M2 | 24     | ----------- | ------ | Pin erhalten  |

### 5.2.2 Aktivieren der UART Kommunikationsschnittstelle {#522-enabling-uart-communication-interface}

Standardmäßig sind UART-Schnittstellen deaktiviert und müssen zur Verwendung aktiviert werden.

:::tip

Der serielle Debug-Port ist standardmäßig aktiviert und an den Pins 8/10 des 40-Pin-Headers verfügbar.

:::

Im Betriebssystem Ubuntu/debian ist /boot/uEnv/uEnv. Die TXT-Datei wird zum Konfigurieren von Systemstartparametern und Gerätebaum-Plugins verwendet. Sie können diese Datei bearbeiten, um UART-Gerätebaum-Overlays zu aktivieren oder zu deaktivieren, um sicherzustellen, dass der UART-Bus beim Start ordnungsgemäß geladen wird.

Gehen Sie folgendermaßen vor, um UART-Gerätebaum-Overlays zu überprüfen oder zu aktivieren:

- **Gerätebaum-Overlay-Konfiguration anzeigen**

Datei öffnen: Öffnen Sie /boot/uEnv/uEnv. txt-Datei über das Terminal, zum Beispiel:

```bash
root@armsom:/home/armsom# sudo vi /boot/uEnv/uEnv.txt
```

Zum Beispiel zum Aktivieren `uart3-m1`, hinzufügen `rk3588-uart3-m1` zum Overlays-Bereich wie folgt:

```
#dtoverlay=/dtb/overlay/rk3588-armsom-uart2-m2.dtbo
dtoverlay=/dtb/overlay/rk3588-armsom-uart3-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-uart4-m2.dtbo

```

Entfernen Sie die `#` Speichern Sie vor dtoverlay und nach der Bearbeitung die Datei und verlassen Sie den Editor, um das System neu zu starten, damit die Konfiguration wirksam wird:

```bash
// Run sync first
armsom@armsom:/boot# sync
armsom@armsom:/boot# sudo reboot
```

:::tip
- F: Wenn das System durch direktes Ausschalten neu gestartet wird, ist es dann möglich, dass Dateien nicht aktualisiert werden oder das Overlay-System nicht startet?
- A: Wenn Sie plötzlich die Stromversorgung unterbrechen oder ein Herunterfahren erzwingen, besteht das Risiko, dass Dateien möglicherweise nicht ordnungsgemäß vom Arbeitsspeicher (RAM) mit dem Speichergerät (z. B. Festplatte oder SSD) synchronisiert werden. Dies liegt daran, dass das Betriebssystem normalerweise Daten im Speicher zwischenspeichert und sie regelmäßig auf die Festplatte schreibt. Um dieses Problem zu vermeiden, wird empfohlen, vor dem Herunterfahren den Befehl „sync“ auszuführen und sicherzustellen, dass alle Daten auf die Festplatte geschrieben werden, bevor der Strom abgeschaltet oder heruntergefahren wird.

:::

- **Stellen Sie sicher, dass UART aktiviert ist**

Nach dem Neustart können Sie überprüfen, ob der UART ordnungsgemäß funktioniert, indem Sie den folgenden Befehl ausführen:

```bash
root@armsom:/home/armsom# ls /dev/tty*  # List terminal devices
// After configuring the serial port, the corresponding software nodes will be:
UART3:   /dev/ttyS3
UART4:   /dev/ttyS4
```

### 5.2.3 Verwenden des seriellen Ports zum Aufwecken des Systems {#523-using-serial-port-to-wake-up-the-system}
Die Weckfunktion des seriellen Ports hält den seriellen Port während des System-Standby offen und legt den Interrupt des seriellen Ports als Weckquelle fest. Um dies zu nutzen, müssen der Gerätebaumquelle (DTS) folgende Parameter hinzugefügt werden:

```bash
&uart1 {
    wakeup-source;
};
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 5.3 Serieller Port der Konsole {#53-console-serial-port}
- In ArmSoM-Sige7 wird UART2 als serieller Port der Konsole verwendet, damit Benutzer Startinformationen anzeigen und das tägliche Debugging durchführen können.
### 5.3.1 Treiber {#531-driver}

```bash
kernel/drivers/soc/rockchip/fiq_debugger/rk_fiq_debugger.c
```

### 5.3.2 DTS-Konfiguration {#532-dts-configuration}
Seit dem `fiq_debugger` und reguläre serielle Schnittstellen schließen sich gegenseitig aus, wenn die `fiq_debugger` Wenn der Knoten aktiviert ist, muss der entsprechende reguläre UART-Knoten deaktiviert sein.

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
Hier ist eine kurze Erklärung einiger Parameter:
- `rockchip,serial-id`: Die verwendete Nummer UART. Durch Ändern der Seriennummer wird die registriert `fiq_debugger` als anderes ttyFIQ-Gerät.
- `rockchip,irq-mode-enable`: Auf 1 einstellen, um IRQ-Interrupts zu verwenden, 0, um FIQ-Interrupts zu verwenden.
- `interrupts`: Konfiguration für Hilfsinterrupts, kann normalerweise als Standard beibehalten werden.

### 5.3.3 Testen {#533-testing}
Für das UART-Debugging steht ein offizielles Testprogramm zur Verfügung: `ts_uart.uart` (im Netzlaufwerk unter 1 gespeichert. Entwicklungstools -&gt; Testtools), zusammen mit zwei Testdateien `send_0x55` und `send_00_ff`. 

Schieben Sie das Testprogramm auf einen Pfad auf der Entwicklungsplatine:

```bash
adb root
adb remount
adb push ts_uart.uart /data
adb push send_0x55 /data
adb push send_00_ff /data
```

Legen Sie die ausführbaren Berechtigungen für das Testprogramm fest:

```bash
sudo chmod +x /data/ts_uart.uart
```

Verwenden Sie den folgenden Befehl, um Hilfe für das Programm zu erhalten:

```bash
console:/ # ./data/ts_uart.uart
```
**Testbeispiele:**
- Daten senden:
```bash
ts_uart s init.rc 1500000 0 0 0 /dev/ttyS0
```
- Loopback-Modus:
```bash
ts_uart m init.rc 1500000 0 0 0 /dev/ttyS0
```

### 5.3.3.1 Senden testen {#5331-testing-send}
Senden Sie Daten mit dem folgenden Befehl mit Dateien `send_0x55` und `send_00_ff` als zu sendende Daten:

```bash
./data/ts_uart.uart s ./data/send_0x55 1500000 0 0 0 /dev/ttyS3
./data/ts_uart.uart s ./data/send_00_ff 1500000 0 0 0 /dev/ttyS3
```

Sie können einen an einen PC angeschlossenen USB-zu-UART-Adapter verwenden, um die Übertragung mit einem Debug-Tool für die serielle Schnittstelle zu validieren.

### 5.3.3.2 Empfangstest {#5332-testing-receive}
Um Daten zu empfangen, verwenden Sie den folgenden Befehl mit `receive_0x55` als Datei zum Speichern empfangener Daten:

```bash
./data/ts_uart.uart r ./data/receive_0x55 1500000 0 0 0 /dev/ttyS1
```

Senden Sie Daten mit einem seriellen Debug-Tool auf der PC-Seite, und das Programm überprüft die empfangenen Daten automatisch und druckt sie in hexadezimalen ASCII-Werten aus.

### 5.3.3.3 Interner Loopback-Test {#5333-internal-loop-back-test}
Verwenden Sie für einen internen Loopback-Test den folgenden Befehl:

```bash
./data/ts_uart.uart m ./data/send_00_ff 1500000 0 0 0 /dev/ttyS3
```

Sie können den Test stoppen, indem Sie Strg+C drücken und das Protokoll überprüfen, um gesendete und empfangene Daten auf Konsistenz zu vergleichen:

```bash
Sending data from file to port...
send:1172, receive:1172 total:1172 # Data matches, test successful
send:3441, receive:3537 total:3441 # Data mismatch, test failed
```

Wenn der Test fehlschlägt, kann dies auf ein Problem mit der seriellen Schnittstelle oder einem anderen Programm hinweisen, das dieselbe serielle Schnittstelle verwendet. Mit dem folgenden Befehl können Sie überprüfen, welches Programm die serielle Schnittstelle verwendet:

```bash
lsof | grep ttyS3
```

<span id="doc-section-4" className="armsom-section-anchor" />

## 5.4 Baudratenkonfiguration {#54-baud-rate-configuration}

Die UART Baudrate wird wie folgt berechnet: 

```
UART Baud Rate = Clock Source / Internal Divider / 16
```

Wenn die Taktquelle direkt von einem 24M-Quarz bereitgestellt wird, verwendet der UART den internen Teiler, um die gewünschte Baudrate zu erreichen. Wenn die Taktquelle vom CRU-Modul mit PLL-Aufteilung stammt, beträgt die Baudrate UART im Allgemeinen 1/16 der Arbeitstaktquelle. Die tatsächlich unterstützte Baudrate und die Stabilität der Datenübertragung werden hauptsächlich durch die Taktteilungsstrategie UART bestimmt.

Rockchip UART gewährleistet eine stabile Unterstützung für gängige Baudraten wie 115200, 460800, 921600, 1500000, 3000000 und 4000000. Für spezielle Baudraten können Anpassungen der Arbeitstaktteilungsstrategie erforderlich sein.

<span id="doc-section-5" className="armsom-section-anchor" />

## 5.5 Mit DMA {#55-using-dma}

Der DMA-Übertragungsmodus für UART ist bei der Übertragung großer Datenmengen vorteilhafter, da er die CPU-Last reduziert. Im Allgemeinen verbessert DMA die Übertragungsgeschwindigkeit im Vergleich zum Interrupt-Modus nicht wesentlich. Dies liegt daran, dass moderne CPUs über eine hohe Leistung verfügen und Übertragungsengpässe eher auf der Peripherieebene auftreten. Darüber hinaus erfordert das Starten von DMA zusätzliche Ressourcen und UART-Daten haben häufig variable Längen, was die DMA-Übertragungseffizienz verringern kann.

Daher wird im Allgemeinen empfohlen, den Standard-Interrupt-Übertragungsmodus zu verwenden. Wenn DMA nicht verfügbar ist, wird möglicherweise das folgende Protokoll angezeigt:

```bash
failed to request DMA, use interrupt mode
```

Wenn die DMA-Kanäle begrenzt sind, wird möglicherweise das folgende Protokoll angezeigt:

```bash
got rx dma channels only
```

<span id="doc-section-6" className="armsom-section-anchor" />

## 5.6 Verwenden der Hardware-Flusskontrolle {#56-using-hardware-flow-control}

Stellen Sie bei Verwendung der Hardware-Flusskontrolle sicher, dass der UART-Treiber die Hardware-Flusskontrollfunktion aktiviert und die CTS- und RTS-Flusskontroll-Pins im DTS korrekt konfiguriert sind. In Szenarien mit hohen Baudraten (1.5M und höher) und großen Datenmengen wird die Verwendung der Hardware-Flusskontrolle (Vierdraht UART) empfohlen.
