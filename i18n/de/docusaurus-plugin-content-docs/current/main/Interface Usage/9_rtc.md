---
description: "Offizielle ArmSoM technische Dokumentation für 9_rtc. Hier finden Sie Produktspezifikationen, Konfigurationsschritte, Nutzungshinweise und Referenzen zur eingebetteten Entwicklung."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "9_rtc"]
image: /img/armsom-social-card.png
sidebar_label: "9. RTC-Schnittstelle"
slug: /interface-usage/rtc
sidebar_position: 9
---
## 9. RTC-Schnittstelle {#9-rtc-interface}

### 9.1 RTC-Einführung {#91-rtc-introduction}

RTC (Real-Time Clock) ist ein Zeitmessgerät, das das aktuelle Datum und die aktuelle Uhrzeit verfolgt.

Die **HYM8563** ist ein Echtzeituhr-Chip (RTC) mit geringem Stromverbrauch, der genaue Zeit- und Datumsinformationen liefert. Es umfasst einen programmierbaren Taktausgang, einen Interrupt-Ausgang und einen Power-Down-Detektor. Alle Adressen und Daten werden seriell über die I2C-Busschnittstelle übertragen. Die maximale Busgeschwindigkeit beträgt 400Kbit/s und nach jedem Lese- oder Schreibvorgang erhöht sich das eingebettete Adressregister automatisch.

Hier sind die Hauptmerkmale und Funktionen des **HYM8563** Chip:

- **Uhr- und Kalenderfunktion**: Der HYM8563 liefert genaue Zeit- und Datumsinformationen und unterstützt die Anzeige und Zeitmessung von Jahr, Monat, Tag, Wochentag, Stunde, Minute und Sekunde.
- **Batteriebetrieben**: Der Chip ist mit einer batteriebetriebenen Schaltung ausgestattet, die einen kontinuierlichen Betrieb auch bei ausgeschalteter Hauptstromversorgung gewährleistet.
- **Alarmfunktion**: Der Chip verfügt über eine Alarmfunktion, mit der Sie eine Alarmzeit einstellen können, die bei Erreichen der angegebenen Zeit einen Alarm auslöst.
- **Timer-Funktion**: Es enthält auch eine Timer-Funktion, mit der Sie Startzeiten und -dauern festlegen und Ereignisse auslösen können, wenn der Timer abläuft.
- **Temperaturkompensation**: Der Chip verfügt über eine Temperaturkompensation, die die Taktfrequenz automatisch an die Umgebungstemperatur anpasst, um die Zeitgenauigkeit aufrechtzuerhalten.
- **Kommunikationsschnittstelle**: Der HYM8563 kommuniziert mit dem Hauptcontroller oder Mikroprozessor über die I2C-Schnittstelle (Inter-Integrated Circuit). Diese einfache und benutzerfreundliche Schnittstelle wird häufig in vielen eingebetteten Systemen verwendet.

### 9.2 RTC-Nutzungsbeispiel {#92-rtc-usage-example}

#### 9.2.1 Schematisches Diagramm {#921-schematic-diagram}
![rtc-sch](/img/general-tutorial/interface-usage/rtc-sch.jpg)

<div className="armsom-image-caption">rtc-sch</div>


:::tip
- Das Produkt ArmSoM enthält bereits den Uhrenchip, schließen Sie einfach das RTC-Netzteil an.
- Die RTC-Batterie verwendet einen 0.8mm 1x2P-Durchsteckverbinder; Die detaillierten Spezifikationen finden Sie im Datenblatt des Netzwerk-Disk-Anschlusses.

:::

#### 9.2.2 RTC-Pinbelegung {#922-rtc-pinout}

| RTC-Leistung | Pin  | Funktion |
| --------- | ---- | -------- |
| +         | 1    | Positiv |
| -         | 2    | Negativ |

#### 9.2.3 Kernel-Konfiguration {#923-kernel-configuration}

- **rockchip_linux_defconfig** Konfiguration:

```bash
CONFIG_RTC_HCTOSYS=y                # Enable RTC time setting to system time
CONFIG_RTC_HCTOSYS_DEVICE="rtc0"    # Default RTC device for time synchronization
CONFIG_RTC_SYSTOHC=y                # Enable system time setting to RTC
CONFIG_RTC_SYSTOHC_DEVICE="rtc0"    # Default RTC device for system time synchronization
```

#### 9.2.4 Gerätebaumkonfiguration {#924-device-tree-configuration}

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

#### 9.2.5 RTC-Debugging {#925-rtc-debugging}

- Überprüfen Sie, ob die RTC auf dem I2C-Bus montiert ist:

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

Sie können sehen, dass ein I2C-Gerät (RTC) auf dem montiert ist `/dev/i2c-6` Bus mit Adresse `0x51`.

## 9.3 RTC-Test {#93-rtc-testing}

In einem Linux-System gibt es zwei Arten von Zeit: Systemzeit und RTC-Zeit.

- **Systemzeit**: Wird vom Betriebssystem verwaltet und stellt das aktuelle Datum und die aktuelle Uhrzeit dar, normalerweise basierend auf dem Startzeitstempel des Systems.
- **RTC-Zeit**: Wird von der Hardware-Uhr (normalerweise ein integrierter Echtzeituhr-Chip) verwaltet und verfolgt die Zeit, wenn das System ausgeschaltet ist. Der RTC läuft grundsätzlich auch ohne Strom weiter.

### 9.3.1 Verwendung `hwclock` und `date` Befehle {#931-using-hwclock-and-date-commands}

In Linux ist die `date` und `time` Befehle werden verwendet, um die Systemzeit zu manipulieren, während die `hwclock` Mit dem Befehl wird die RTC-Zeit gelesen und eingestellt.

#### 9.3.2 VRTC-Zeit anzeigen {#932-view-rtc-time}

Um die aktuelle RTC-Zeit abzulesen, verwenden Sie die `hwclock -r` Befehl:

```bash
root@armsom-sige5:/home/armsom# hwclock -r
2025-01-04 15:49:01.391974+08:00
```

Dies zeigt an, dass die RTC-Zeit 2025-01-04 15:49:01 ist, mit den Zeitzoneninformationen (+08:00 für UTC+8).

#### 9.3.3 VSystemzeit anzeigen {#933-view-system-time}

Um die aktuelle Systemzeit anzuzeigen, verwenden Sie die `date` Befehl:

```bash
root@armsom-sige5:/home/armsom# date
Sat Jan 04 2025 15:49:21 CST
```

Dies zeigt an, dass die Systemzeit 2025-01-04 15:49:21 in China Standard Time (CST) ist.

#### 9.3.4 Systemzeit mit RTC synchronisieren {#934-sync-system-time-to-rtc}

Wenn Sie die aktuelle Systemzeit mit der RTC synchronisieren möchten, verwenden Sie den folgenden Befehl:

```bash
root@armsom-sige5:/home/armsom# sudo hwclock --systohc
```

Dieser Befehl schreibt die aktuelle Systemzeit in die RTC.

#### 9.3.5 Synchronisieren Sie RTC mit der Systemzeit {#935-sync-rtc-to-system-time}

Um die RTC-Zeit mit der Systemzeit zu synchronisieren, verwenden Sie den folgenden Befehl:

```bash
root@armsom-sige5:/home/armsom# sudo hwclock --hctosys
```

Dadurch wird die Systemzeit auf die RTC-Zeit eingestellt.

#### 9.3.6 Ausschalten und neu starten {#936-power-off-and-reboot}

Nachdem Sie das Gerät ausgeschaltet und 3 Minuten gewartet haben, starten Sie das System neu und überprüfen Sie die Systemzeit erneut:

```bash
root@armsom-sige5:/home/armsom# date   # Sync RTC to system time
Sat Jan 04 2025 15:52:31 CST
```

Dies zeigt, dass die Systemzeit erfolgreich von der RTC-Zeit aktualisiert wurde.
