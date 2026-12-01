---
description: "Offizielle ArmSoM technische Dokumentation für die PWM-Nutzung. Hier finden Sie Produktspezifikationen, Konfigurationsschritte, Nutzungshinweise und Referenzen zur eingebetteten Entwicklung."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "PWM Usage"]
image: /img/armsom-social-card.png
sidebar_label: "6. PWM Verwendung"
slug: /interface-usage/pwm
sidebar_position: 6
---

# 6. PWM Verwendung {#6-pwm-usage}

Pulsweitenmodulation (PWM) ist eine Technik zur Steuerung der Leistungsübertragung durch Anpassung der Breite des Pulssignals. Es wird häufig in Anwendungen wie der Motorgeschwindigkeitssteuerung, der Anpassung der LED-Helligkeit und anderen Szenarien verwendet, in denen digitale Signale zur Simulation einer analogen Steuerung verwendet werden.

**Hauptmerkmale von PWM**

- **Einstellbarer Arbeitszyklus**: Das Hauptmerkmal von PWM ist die Möglichkeit, den Arbeitszyklus anzupassen, der das Verhältnis des „Ein“-Zustands zum „Aus“-Zustand des Signals darstellt. Durch Anpassen des Arbeitszyklus kann die an die Last abgegebene Leistung effizient gesteuert werden.

- **Frequenzsteuerung**: Die Frequenz eines PWM-Signals bestimmt die Häufigkeit, mit der die Impulse wiederholt werden. Die Frequenz kann je nach Anwendungsbedarf zwischen einigen Hertz (Hz) und mehreren Kilohertz (kHz) liegen.

- **Hohe Effizienz**: PWM-Signale sind hocheffizient, da das Signal entweder vollständig „ein“ oder vollständig „aus“ ist, wodurch der Leistungsverlust minimiert wird.

- **Simulation einer analogen Steuerung mithilfe digitaler Signale**: Obwohl PWM-Signale digital sind, können ihre unterschiedlichen Arbeitszyklen effektiv eine kontinuierliche analoge Spannung simulieren, was sie ideal für die Steuerung von Geräten wie Motoren und Lichtern macht.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">6.1 PWM Funktionsprinzip</a><a href="#doc-section-2">6.2 PWM Anwendungsbeispiele</a><a href="#doc-section-3">6.3 Detaillierte PWM Verwendung</a><a href="#doc-section-4">6.4 PWM Hintergrundbeleuchtung</a><a href="#doc-section-5">6.5 Häufige Probleme</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 6.1 PWM Funktionsprinzip {#61-pwm-working-principle}

Ein PWM-Signal ist eine Rechteckwelle, wobei die Dauer des hohen Pegels (EIN) als Impulsbreite bezeichnet wird und die Dauer des niedrigen Pegels (AUS) der verbleibende Teil der Periode ist. Der Arbeitszyklus des Signals ist das Verhältnis der High-Pegel-Zeit zur Gesamtperiode.

Der Arbeitszyklus wird normalerweise in Prozent ausgedrückt:

**Arbeitszyklus = (High-Level-Zeit/Periode) × 100%**

Zum Beispiel:

- Ein Arbeitszyklus von 50 % bedeutet, dass das Signal für die Hälfte der Periode auf einem hohen Pegel und für die andere Hälfte auf einem niedrigen Pegel bleibt.
- Ein Arbeitszyklus von 25 % bedeutet, dass das Signal für ein Viertel der Periode hoch und für die restlichen drei Viertel niedrig bleibt.

<span id="doc-section-2" className="armsom-section-anchor" />

## 6.2 PWM Anwendungsbeispiele {#62-pwm-usage-examples}

### 6.2.1 PWM Pins {#621-pwm-pins}

Die Platine der ArmSoM-Serie hat PWM-Pins auf allen 40-Pins, am Beispiel von Sige7: [Sige7 40PIN-Definition](https://docs.armsom.org/armsom-sige7#hardware-pin-definitions)

### 6.2.2 Aktivieren von PWM Kommunikationsschnittstellen {#622-enabling-pwm-communication-interfaces}

PWM-Schnittstellen sind standardmäßig deaktiviert und müssen zur Verwendung aktiviert werden.

Im Betriebssystem Ubuntu/debit ist /boot/uEnv/uEnv. Die TXT-Datei wird zum Konfigurieren von Systemstartparametern und Gerätebaum-Plugins verwendet. Sie können das Gerätebaum-Plugin PWM aktivieren oder deaktivieren, indem Sie diese Datei bearbeiten

Gehen Sie folgendermaßen vor, um PWM-bezogene Overlays zu überprüfen oder zu aktivieren:

- **Gerätebaum-Overlay-Konfiguration anzeigen**

Datei öffnen: Öffnen Sie /boot/uEnv/uEnv. txt-Datei über das Terminal, zum Beispiel:

```bash
root@armsom:/home/armsom# sudo /boot/uEnv/uEnvarmsom-sige7.txt
```

Nehmen Sie als Beispiel die Aktivierung von pwm2-m1 und pwm5-m2 und ändern Sie sie wie folgt:
```
root@armsom:~# vi /boot/uEnv/uEnvarmsom-sige7.txt
...
dtoverlay=/dtb/overlay/rk3588-armsom-pwm2-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm3-m1.dtbo
dtoverlay=/dtb/overlay/rk3588-armsom-pwm5-m2.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm6-m2.dtbo
.....
```

Speichern Sie nach der Bearbeitung die Datei und verlassen Sie den Editor. Starten Sie das System neu, damit die Änderungen wirksam werden:

```bash
// First execute sync
root@armsom-sige5:/home/armsom# sync
root@armsom-sige5:/home/armsom# sudo reboot
```

:::tip
- F: Wenn das System durch direktes Ausschalten neu gestartet wird, ist es dann möglich, dass Dateien nicht aktualisiert werden oder das Overlay-System nicht startet?
- A: Wenn Sie plötzlich die Stromversorgung unterbrechen oder ein Herunterfahren erzwingen, besteht das Risiko, dass Dateien möglicherweise nicht ordnungsgemäß vom Arbeitsspeicher (RAM) mit dem Speichergerät (z. B. Festplatte oder SSD) synchronisiert werden. Dies liegt daran, dass das Betriebssystem normalerweise Daten im Speicher zwischenspeichert und sie regelmäßig auf die Festplatte schreibt. Um dieses Problem zu vermeiden, wird empfohlen, vor dem Herunterfahren den Befehl „sync“ auszuführen und sicherzustellen, dass alle Daten auf die Festplatte geschrieben werden, bevor der Strom abgeschaltet oder heruntergefahren wird.

:::

<span id="doc-section-3" className="armsom-section-anchor" />

## 6.3 Detaillierte PWM Verwendung {#63-detailed-pwm-usage}

Informationen zur Kernel- und User-Space-Nutzung von PWM finden Sie im `Documentation/pwm.txt` Datei. Im Folgenden liegt der Schwerpunkt auf dem User-Space-Bereich. Wie in der beschrieben `pwm.txt` Dokument, PWM bietet User-Space-Schnittstellen unter dem `/sys/class/pwm/` Verzeichnis. Sobald der PWM-Treiber erfolgreich geladen wurde, a `pwmchip0` Das Verzeichnis wird unter erstellt `/sys/class/pwm/`. Um den PWM-Timer 0 zu aktivieren, schreiben Sie `0` zum `export` Datei. Dadurch entsteht ein `pwm0` Verzeichnis. Umgekehrt das Schreiben `0` zum `unexport` Die Datei deaktiviert den PWM-Timer und löscht die `pwm0` Verzeichnis. Das Verzeichnis enthält die folgenden Dateien:

- `enable`: Schreiben `1` Um PWM zu aktivieren, schreiben Sie `0` um PWM zu deaktivieren.
- `polarity`: Optionen sind `normal` oder `inversed`Gibt an, ob der Ausgangspinpegel invertiert ist.
- `duty_cycle`: Im Normalmodus stellt dies die Dauer der High-Level-Periode innerhalb eines Zyklus dar (in Nanosekunden). Im umgekehrten Modus stellt dies die Low-Level-Dauer dar.
- `period`: Stellt die Periode der PWM-Welle dar (in Nanosekunden).
- `oneshot_count`: Stellt die Anzahl der PWM Wellenformen im One-Shot-Modus dar. Der Wert darf 255 nicht überschreiten.

### 6.3.1 Überprüfen Sie die Ausrüstung PWM {#631-check-pwm-equipment}

Nachdem Sie die Kommunikationsschnittstelle PWM aktiviert haben, können Sie mit dem folgenden Befehl überprüfen, ob PWM aktiviert ist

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
Das System aktiviert standardmäßig den Lüfter PWM. Wenn mehrere PWM-Gerätebaum-Plugins aktiviert sind, gilt: Je kleiner der Controller-Wert PWM, desto kleiner ist der vom System zugewiesene PWM-Chip. Zum Beispiel im obigen Beispiel
Pwmchip1 entspricht pwm2-m1, pwmchip2 entspricht pwm5-m2 und der Knoten, der pwm-fan entspricht, ist pwm1, entsprechend pwmchip0.

### 6.3.2 PWM Steuermodus {#632-pwm-control-mode}

Unten finden Sie ein Beispiel dafür `pwmchip1` einstellen `pwm2` Ausgangsfrequenz auf 100KHz, mit einem Tastverhältnis von 50%, normale Polarität, im One-Shot-Modus:

```

echo 0 > /sys/class/pwm/pwmchip1/export


echo 1000000 > /sys/class/pwm/pwmchip1/pwm0/period


echo 500000 > /sys/class/pwm/pwmchip1/pwm0/duty_cycle


echo "normal" > /sys/class/pwm/pwmchip1/pwm0/polarity


echo 1 > /sys/class/pwm/pwmchip1/pwm0/enable


echo 0 > /sys/class/pwm/pwmchip1/unexport
```

<span id="doc-section-4" className="armsom-section-anchor" />

## 6.4 PWM Hintergrundbeleuchtung {#64-pwm-backlight}

Der Dauermodus wird am häufigsten für PWM verwendet, insbesondere für die Hintergrundbeleuchtung.

### 6.4.1 Hintergrundbeleuchtung DTS {#641-backlight-dts}

Unten ist ein typischer Hintergrundbeleuchtungskonfigurationsknoten in der DTS-Datei:


<details className="armsom-long-code"><summary>Vollständigen Code/Befehle und Ausgabe erweitern (vollständiges Original)</summary>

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


- `pwms = <&pwm0 0 25000 0>` wird oben im Abschnitt PWM-Knoten beschrieben.
- Die `brightness-levels` Das Array enthält normalerweise 256 Elemente, wobei 255 die volle Helligkeit in PWM darstellt.
- `default-brightness-level` Gibt die Standard-Hintergrundbeleuchtungsstufe an, die in diesem Beispiel auf 200 eingestellt ist.
- `enable-gpios` gibt den GPIO-Pin an, der zum Aktivieren der Hintergrundbeleuchtung verwendet wird und gelöscht werden kann, wenn er nicht verwendet wird.

### 6.4.2 PWM Hintergrundbeleuchtungs-Debugging {#642-pwm-backlight-debugging}

Um den Wert für die Ausschaltung der Hintergrundbeleuchtung zu bestimmen `brightness-level`können Sie die Helligkeit der Hintergrundbeleuchtung über die Befehlszeile debuggen, indem Sie Werte in schreiben `/sys/class/backlight/backlight/brightness`. Wenn PWM auf normale Polarität eingestellt ist, liegen die Werte im Bereich von 0 bis 255. Sie können die anpassen `brightness-levels` Array entsprechend, wobei die minimalen und maximalen Werte basierend auf der beobachteten Helligkeit der Hintergrundbeleuchtung geändert werden.

<span id="doc-section-5" className="armsom-section-anchor" />

## 6.5 Häufige Probleme {#65-common-issues}

### 6.5.1 PWM Pin-Pull-Konfiguration für PWM Regler {#651-pwm-pin-pull-configuration-for-pwm-regulator}

Während eines Neustarts werden die GRF-Register möglicherweise nicht zurückgesetzt, was dazu führt, dass sich die Standardspannung des PWM-Reglers ändert. Um dies zu vermeiden, konfigurieren Sie den Pull-Up oder Pull-Down des PWM-Pins so, dass er seinem Standardzustand entspricht. Dies ist nur erforderlich, wenn PWM zur Spannungsregelung verwendet wird.

- Verwenden Sie das Hardwareschema, um den Standard-Pull-up- oder Pull-down-Zustand für den PWM-Pin zu bestimmen. Überprüfen Sie beispielsweise für PWM2 als Spannungsregler den Schaltplan auf seine Pull-Konfiguration (z. B. „d“ für Pull-Down, „u“ für Pull-Up).

- Definieren Sie in der DTS-Datei das Pulldown-Pinctrl PWM:

```
pwm2_pin_pull_down: pwm2-pin-pull-down {
    rockchip,pins =
    <1 19 RK_FUNC_1 &pcfg_pull_down>;
};
```

- Wenden Sie dann die Pinctrl PWM im DTS an:

```
&pwm2 {
    status = "okay";
    pinctrl-names = "active";
    pinctrl-0 = <&pwm2_pin_pull_down>;
};
```

### 6.5.2 Die Wellenform PWM kann auf dem Oszilloskop nicht erkannt werden {#652-unable-to-detect-pwm-waveform-on-oscilloscope}

Wenn die Wellenform auf dem Oszilloskop nicht sichtbar ist, überprüfen Sie Folgendes:

1. Überprüfen Sie das Zählerregister PWM, um zu überprüfen, ob sich die Werte ändern. Wenn sich das Register nicht ändert, deutet dies auf ein Problem mit der Operation PWM hin.
2. Häufige Probleme sind Taktprobleme, falsche PWM-Registerkonfigurationen (z. B. Aktivieren von PWM, Einstellen des richtigen Arbeitszyklus) und zusätzliche Konfigurationen, die für Chips wie RK3368 erforderlich sind.

Wenn sich das Zählerregister ändert, das Signal aber immer noch nicht sichtbar ist, liegt das Problem möglicherweise an der Pin-Konfiguration, z. B.:

1. IOMUX-Probleme.
2. Fehlkonfigurationen der E/A-Domäne.
