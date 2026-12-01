---
description: "Offizielle ArmSoM technische Dokumentation zur Watchdog-Einführung. Hier finden Sie Produktspezifikationen, Konfigurationsschritte, Nutzungshinweise und Referenzen zur eingebetteten Entwicklung."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Watchdog Introduction"]
image: /img/armsom-social-card.png
sidebar_label: "13. Watchdog-Nutzung"
slug: /interface-usage/watchdog
sidebar_position: 13
---

# 13. Watchdog-Einführung {#13-watchdog-introduction}

**Wachhund** ist ein Hardware- oder Softwaremechanismus zur Überwachung des Betriebsstatus des Systems. Seine Hauptfunktion besteht darin, sicherzustellen, dass das System im Fehlerfall automatisch wiederhergestellt oder neu gestartet werden kann, um die Stabilität und Zuverlässigkeit des Systems sicherzustellen. Dies ist besonders wichtig in Szenarien wie eingebetteten Systemen, Servern und IoT-Geräten, die einen kontinuierlichen Betrieb über einen langen Zeitraum erfordern.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">13.1 WArbeitsprinzip</a><a href="#doc-section-2">13.2 DTS &amp; Konfigurationskonfiguration</a><a href="#doc-section-3">13.3 Nutzung</a><a href="#doc-section-4">13.4 Erweiterte Einstellungen</a><a href="#doc-section-5">13.5 Externer Watchdog</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 13.1 WArbeitsprinzip {#131-working-principle}

Das Funktionsprinzip eines Watchdogs umfasst typischerweise Folgendes:

1. **Timer**: Beim Systemstart aktiviert der Watchdog einen Timer. Wenn das System innerhalb der voreingestellten Zeit kein „Kick“-Signal an den Watchdog sendet (d. h. das System sendet regelmäßig Signale, um den normalen Betrieb anzuzeigen), geht der Watchdog davon aus, dass das System ausgefallen ist, und führt die vordefinierte Wiederherstellungsaktion durch, z. B. einen Neustart des Systems.

2. **Kick-Operation**: Normalerweise sendet das System regelmäßig (normalerweise alle paar Sekunden oder Minuten) ein Signal an den Watchdog, um anzuzeigen, dass das System normal funktioniert. Wenn das System ausfällt oder einfriert und das Signal nicht rechtzeitig senden kann, löst der Watchdog einen Reset aus, um den Systembetrieb wiederherzustellen.

<span id="doc-section-2" className="armsom-section-anchor" />

## 13.2 DTS- und Konfigurationskonfiguration {#132-dts--config-configuration}

Der DTS-Knoten des Watchdogs ist in der Datei definiert `kernel/arch/arm64/boot/dts/rockchip/rk3576.dtsi`, wie unten gezeigt:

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

Benutzer müssen das aktivieren `wdt` Knoten in der DTS-Datei, der normalerweise standardmäßig aktiviert ist:

```
&wdt{
    status = "okay";
};
```

Stellen Sie sicher, dass die folgende Konfiguration aktiviert ist:

```
CONFIG_WATCHDOG = y
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 13.3 Nutzung {#133-usage}

Das interne Watchdog-Gerät wird benannt `/dev/watchdog`, und Benutzer können das Gerät über steuern `echo` Befehl.

```
# Write any character except uppercase 'V' to "kick" the watchdog
echo 12 > /dev/watchdog

# Write the uppercase 'V' character to allow the system to "kick" the watchdog automatically
echo V > /dev/watchdog
```

### 13.3.1 Standard-Watchdog-Timeout {#1331-default-watchdog-timeout}

Standardmäßig wird das System den Watchdog automatisch „kicken“. Wenn ein anderes Zeichen als das Großbuchstabe „V“ geschrieben wird `/dev/watchdog`, muss der Benutzer den Watchdog manuell „kicken“. Wenn innerhalb von 44 Sekunden keine Zeichen geschrieben werden, wird das System neu gestartet.

**Berechnung:**

```
The default uses tclk 24M, wdt_torr is 0x3fffffff
0x3fffffff / 24000000 (clk) = 44 (sec)
wdt_torr ranges from 0x00000fff to 0x7fffffff with 16 levels.
```

### 13.3.2 Verwenden eines Shell-Skripts zum Kicken des Watchdogs {#1332-using-a-shell-script-to-kick-the-watchdog}

Das folgende Shell-Skript „kickt“ den Watchdog alle 30 Sekunden.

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

### 13.3.3 Verwenden eines C-Programms, um den Watchdog zu kicken {#1333-using-a-c-program-to-kick-the-watchdog}

Das folgende C-Programm „kickt“ den Watchdog alle 30 Sekunden.


<details className="armsom-long-code"><summary>Vollständigen Code/Befehle und Ausgabe erweitern (vollständiges Original)</summary>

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

## 13.4 Erweiterte Einstellungen {#134-advanced-settings}

`DW_WDT_DEFAULT_SECONDS` wird verwendet, um den Standard-Timeout-Wert für den Watchdog festzulegen. Wenn das System den Watchdog nicht innerhalb dieser Zeit „kickt“, löst der Watchdog standardmäßig einen Reset aus. Durch Ändern dieses Werts ändert sich die Zeitüberschreitungsperiode, die den Watchdog auslöst.

### 13.4.1 Beispielcode-Änderung {#1341-example-code-modification}

Wenn Sie das Standard-Timeout auf 1 Sekunden festlegen möchten, können Sie es wie folgt ändern:

```c
#define DW_WDT_DEFAULT_SECONDS 1  // Set default timeout to 1 second
```

<span id="doc-section-5" className="armsom-section-anchor" />

## 13.5 Externer Watchdog {#135-external-watchdog}

Externe Hardware-Watchdogs interagieren normalerweise über Gerätedateien mit dem Hostsystem. Wenn das Gerät in einem Linux-System einen externen Hardware-Watchdog unterstützt, generiert es normalerweise eine Gerätedatei mit dem Namen `wdt_XXX` im `/dev/` Verzeichnis, wo `XXX` stellt den Namen oder die Kennung der spezifischen Hardware dar.

Mit dem folgenden Befehl können Sie überprüfen, ob die externen Hardware-Watchdog-Gerätedateien vorhanden sind:

```
ls /dev/wdt_*
```

Wenn das Gerät vorhanden ist, bedeutet dies, dass das System den externen Hardware-Watchdog unterstützt.
