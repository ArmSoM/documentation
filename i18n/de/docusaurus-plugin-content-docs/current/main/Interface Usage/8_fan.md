---
description: "Offizielle ArmSoM technische Dokumentation für die FAN-Schnittstelle. Hier finden Sie Produktspezifikationen, Konfigurationsschritte, Nutzungshinweise und Referenzen zur eingebetteten Entwicklung."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "FAN Interface"]
image: /img/armsom-social-card.png
sidebar_label: "8. FAN-Schnittstelle"
slug: /interface-usage/fan
sidebar_position: 8
---

# 8. FAN-Schnittstelle {#8-fan-interface}

## 8.1 Schnittstellenmodell und Verbindung {#81-interface-model-and-connection}

Lüfteranschlüsse und Steuerkreise variieren je nach Platine. Die folgenden Modelle verwenden 5V-Lüfter mit PWM-geschalteter Low-Side-Geschwindigkeitsregelung. Die geschaltete Rückgabe ist kein eigenständiger Logikausgang PWM.

| Produkt-/Hardware-Revision | Stecker | Pin-Definition |
| --- | --- | --- |
| Sige5 V1.3, Sige7 V1.1 | CN32, 0.8mm 1×3P | 1: 5V; 2: GND; 3: PWM-geschalteter Low-Side-Return |
| Sige6 V1.0 | J19, 0.8mm 1×2P | 1: 5V; 2: PWM-geschalteter Low-Side-Return |
| Andere Modelle | Siehe Produktschaltplan/Pin-Tabelle | Schließen Sie die Verkabelung nicht aus der Pinzahl oder der Kabelfarbe ab |

![sige5-fan](/img/general-tutorial/interface-usage/fan.png)

<div className="armsom-image-caption">sige5-fan</div>

**Anschlusshinweise:**
- Der 5V-Pin versorgt den Lüfter; GND ist eine feste Masse.
- Ein Platinentransistor schaltet den Low-Side-Return. Ein Zweileiter-Lüfter nutzt den geschalteten Rücklauf zur PWM-Geschwindigkeitsregelung; Durch den Anschluss des Minuspols an eine feste Masse wird dieser Stromkreis umgangen.
- Bei einem Lüfter mit drei /four-wire sind der PWM-Eingang, der Tachoausgang und die Versorgungsrückleitung unterschiedliche Signale. Prüfen Sie Lüfter-Teilenummer, Kabelbelegung und Pinbelegung der Platine; die Abmessungen finden Sie in der Steckverbinderspezifikation.

## 8.2 Verwendung des Lüfters {#82-using-the-fan}

Das folgende Beispiel hat sechs Zustände (0–5). Temperaturschwellenwerte und PWM-Werte hängen vom Bild und Gerätebaum ab:

| Temperatur   | Staat | PWM Geschwindigkeit |
| ------------- | ----- | --------- |
| Unten 50°C    | 0     | 0         |
| 50°C - 55°C   | 1     | 50        |
| 55°C - 60°C   | 2     | 100       |
| 60°C - 65°C   | 3     | 150       |
| 65°C - 70°C   | 4     | 200       |
| Über 70°C    | 5     | 250       |

### 8.2.1 Vbestätigen PWM Lüftergerät wird erkannt {#821-verify-pwm-fan-device-is-recognized}

Nach dem Neustart können Sie überprüfen, ob das Lüftergerät erkannt und korrekt konfiguriert wurde, indem Sie den folgenden Befehl ausführen:

```
root@armsom-sige5:/home/armsom# ls /sys/class/thermal/
```

Wenn die pwm-fan-Konfiguration im Gerätebaum erfolgreich ist, sollten Sie ein Verzeichnis wie … sehen `thermal_zoneX`, das Informationen zur Lüftersteuerung enthält.

### 8.2.2 Anpassen von Temperatur und Lüftergeschwindigkeit {#822-adjusting-temperature-and-fan-speed}

Die Lüftergeschwindigkeit wird über die Temperatur gesteuert. Wenn die Systemtemperatur einen bestimmten Schwellenwert erreicht, passt das System die Lüftergeschwindigkeit automatisch an. Sie können Temperaturänderungen manuell simulieren, um zu testen, ob der Lüfter ordnungsgemäß funktioniert.

Sie können die Temperaturpolitik über das thermische Subsystem steuern. Um beispielsweise den aktuellen Temperaturstatus zu überprüfen, können Sie den folgenden Befehl verwenden:

```
root@armsom-sige5:/home/armsom# cat /sys/class/thermal/thermal_zone0/temp
```

Wenn die Temperatur einen bestimmten Schwellenwert überschreitet, passt das System die Lüftergeschwindigkeit automatisch an. Sie können beispielsweise Stresstests verwenden, um die Temperatur des Chips schnell zu erhöhen und den Betrieb des Lüfters zu überprüfen:

```
root@armsom-sige5:/home/armsom# stress --cpu 4
```
