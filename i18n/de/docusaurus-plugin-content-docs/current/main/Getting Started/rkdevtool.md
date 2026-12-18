---
description: "Firmware oder einzelne Partitionen unter Windows aktualisieren"
keywords: [ArmSoM, Rockchip, RKDevTool, Maskrom, Loader, eMMC, update.img, Partitionen flashen]
image: /img/armsom-social-card.png
sidebar_label: "RKDevTool-Handbuch"
sidebar_position: 18.5
slug: /getting-start/rkdevtool
---

# RKDevTool-Handbuch

RKDevTool ist das Windows-Programm von Rockchip zum Flashen von Firmware. Wenn Sie die passende Datei `update.img` für Ihr ArmSoM-Board haben, [schließen Sie das Board an](#connect) und [schreiben Sie die Firmware auf den eMMC-Speicher](#upgrade). Sobald das neue System startet, ist die Installation abgeschlossen.

<nav className="armsom-doc-shortcuts" aria-label="Schnellzugriff auf Abschnitte"><a href="#connect">Board anschließen</a><a href="#upgrade">1.6 Komplette Firmware installieren</a><a href="#partition">Einzelne Partition aktualisieren</a><a href="#advanced">Häufige Aufgaben</a><a href="#troubleshooting">Fehlerbehebung</a></nav>

Die Dateiendung `.img` kann für verschiedene Formate stehen. Prüfen Sie anhand der Hinweise im Downloadordner, welches Verfahren zu Ihrer Datei passt.

| Heruntergeladene Datei | Vorgehen |
| --- | --- |
| Komplettes Firmwarepaket im Rockchip-Format, z. B. `update.img` | Öffnen Sie **Upgrade Firmware**, um [die Firmware auf den eMMC-Speicher zu schreiben](#upgrade). |
| Image einer einzelnen Partition, z. B. `boot.img` oder `uboot.img` | Öffnen Sie **Download Image** und [aktualisieren Sie nur die Zielpartition](#partition) anhand der passenden Partitionstabelle. |
| Rohabbild eines Datenträgers, z. B. einige Armbian- oder OpenWrt-Images | Folgen Sie den Schritten für Rohabbilder in der [Anleitung zum Flashen von System-Images](./2.flash-img.md). Das Umbenennen in `update.img` ändert das Format nicht. |

:::caution Daten vor dem Flashen sichern
Beim Schreiben werden Daten auf dem Zielspeicher überschrieben. Prüfen Sie das Boardmodell, die Hardware-Revision und das Speicherziel. Sichern Sie wichtige Dateien. Lassen Sie Stromversorgung und USB-Kabel während des Schreibens und der Prüfung angeschlossen.
:::

## Board anschließen {#connect}

1. Suchen Sie Ihr Modell auf der [Downloadseite von ArmSoM](./1.cloud-disk.md). Laden Sie RKDevTool, den Rockchip-Treiberassistenten (DriverAssistant) und das System-Image herunter. Entpacken Sie die Archive einzeln.
2. Starten Sie beim ersten Anschluss `DriverInstall.exe` im Ordner des Treiberassistenten und klicken Sie auf **Install Driver**. Öffnen Sie nach der Installation `RKDevTool.exe`.
3. Trennen Sie das Board von der Stromversorgung. Suchen Sie im [Sige-Handbuch](./sige-family-started.md), im [AIM-Handbuch](./aim-family-started.md) oder in der Anleitung Ihres Modells nach dem **USB-OTG-Anschluss** und der Taste für den Flashmodus. Legen Sie ein USB-Datenkabel bereit.
4. Befolgen Sie die Anschluss- und Einschaltreihenfolge für Ihr Board. Bei Modellen mit separater Stromversorgung verbinden Sie meist zuerst den OTG-Anschluss direkt mit dem PC und halten dann beim Einschalten **Recovery** oder **Maskrom** gedrückt. Lassen Sie die Taste los, sobald RKDevTool das Board erkennt.

| Status am unteren Fensterrand | Nächster Schritt |
| --- | --- |
| Found One LOADER Device | Der Bootloader ist funktionsfähig. Sie können die komplette Firmware oder eine einzelne Partition aktualisieren. |
| Found One MASKROM Device | Dieser Zustand tritt häufig bei leerem Speicher oder beschädigtem Bootloader auf. Sie können die komplette Firmware direkt installieren. Für einzelne Partitionen müssen Sie zuvor [den Bootloader in den Arbeitsspeicher laden](#load-boot). |
| No Devices Found | [Prüfen Sie Treiber, Verkabelung und Einschaltreihenfolge](#troubleshooting). Fahren Sie erst fort, wenn das Board erkannt wird. |

Sind mehrere Boards angeschlossen, wählen Sie das gewünschte Gerät unten rechts in der Liste aus. Schließen Sie beim ersten Versuch am besten nur ein Board an.

## 1. Häufige Aufgaben {#advanced}

Wählen Sie die passende Anleitung aus. Die zwölf Aufgaben sind voneinander unabhängig. Wenn Sie `update.img` installieren möchten, gehen Sie direkt zu [Abschnitt 1.6](#upgrade).

### 1.1 Flash-Konfiguration erstellen {#import-config}

1. Klicken Sie im Reiter **DL Image** oder **Download Image** mit der rechten Maustaste in die Tabelle und wählen Sie **Load Config**.
2. Wählen Sie für eine Partitionstabelle den Dateityp `ParameterFile (*.txt)` und öffnen Sie die passende `parameter.txt`. Für eine gespeicherte Konfiguration wählen Sie `ConfigFile (*.cfg)` und öffnen die entsprechende Datei.
3. Beim Laden von `parameter.txt` legt RKDevTool die Zeilen automatisch anhand der Partitionstabelle an. Prüfen Sie Adressen und Größen. Klicken Sie mit der rechten Maustaste auf überflüssige Einträge und entfernen Sie sie mit **Del Item** aus der Konfiguration.
4. Wählen Sie über **…** am Ende jeder benötigten Zeile die passende Datei aus. Bei mehreren Speichermedien geben Sie in **Storage** das Ziel an.
5. Prüfen Sie die Dateipfade und Häkchen. Wählen Sie im Kontextmenü **Export Config**, um die Einstellungen als `.cfg` zu speichern.
6. Zum automatischen Laden beim Programmstart tragen Sie den Pfad zur `.cfg`-Datei unter `DEFAULT_IMAGE_CONFIG` in die Datei `config.ini` im Ordner von RKDevTool ein.

### 1.2 Boot-Code in den Arbeitsspeicher laden {#load-boot}

Im MASKROM-Modus benötigt das Board den Boot-Code für den Schreibvorgang. `LoaderToDDR` lädt ihn nur in den Arbeitsspeicher. Der Inhalt des Speichermediums bleibt unverändert. Öffnen Sie **Download Image**. Im LOADER-Modus können Sie für eine einzelne Partition direkt zu [Abschnitt 1.4](#partition) wechseln.

1. Doppelklicken Sie in der ersten Zeile der Spalte **Name** auf `Loader` und wählen Sie in der Liste `LoaderToDDR`.
2. Klicken Sie rechts in dieser Zeile auf **…** und wählen Sie die zu Ihrem Board und seiner Speicherkonfiguration passende Loader-Datei, z. B. `MiniLoaderAll.bin`.
3. Setzen Sie nur in der Zeile `LoaderToDDR` ein Häkchen und klicken Sie auf **Run**. Entfernen Sie das Häkchen, sobald die erfolgreiche Übertragung bestätigt ist.

### 1.3 Bootloader auf den Gerätespeicher schreiben {#write-loader}

:::caution Dauerhafte Änderung
Führen Sie diese Schritte nur aus, wenn Sie den Bootloader selbst aktualisieren möchten. Öffnen Sie im Modus **MASKROM** oder **LOADER** den Reiter **Download Image**. Beim Ausführen von `Loader` erzeugt RKDevTool einen IDBlock und schreibt ihn auf den Gerätespeicher.
:::

1. Doppelklicken Sie in der ersten Zeile der Spalte **Name** auf `Loader` und wählen Sie in der Liste `Loader`.
2. Klicken Sie rechts in dieser Zeile auf **…** und wählen Sie die zu Ihrem Board und seiner Speicherkonfiguration passende Loader-Datei, z. B. `MiniLoaderAll.bin`.
3. Prüfen Sie das Zielmedium, markieren Sie nur die Zeile `Loader` und klicken Sie auf **Run**. Warten Sie vor dem Neustart auf die Bestätigung im Protokoll.

### 1.4 Einzelne Partition aktualisieren {#partition}

Wenn Sie nur den Kernel geändert haben und die Partitionierung gleich bleibt, können Sie `boot.img` einzeln aktualisieren. Halten Sie das Partitions-Image und die zum installierten System passende Partitionstabelle `parameter.txt` oder Konfigurationsdatei `.cfg` bereit.

1. [Laden Sie die Partitionstabelle](#import-config) unter **Download Image**, falls sie noch fehlt. Prüfen Sie die Adressen und Größen. Stellen Sie im MASKROM-Modus sicher, dass der [Boot-Code im Arbeitsspeicher](#load-boot) läuft.
2. Entfernen Sie die Häkchen in allen anderen Zeilen. Klicken Sie in der Zeile **Boot** auf **…**, wählen Sie `boot.img` und prüfen Sie, ob das Image in die Partition passt.
3. Hat das Board mehrere Speichermedien, wählen Sie in der Spalte **Storage** das Ziel aus. Markieren Sie nur die Zeile **Boot** und lassen Sie **Write by Address** deaktiviert.
4. Klicken Sie auf **Run** und warten Sie, bis das Protokoll den erfolgreichen Schreibvorgang bestätigt. Prüfen Sie die Änderung nach dem Neustart. Nach einem Kernel-Update können Sie etwa mit `uname -r` die Kernelversion abfragen.

### 1.5 Gerätemodus wechseln {#switch}

1. Um ein kompatibles ADB-, MSC-, MTP- oder UVC-Gerät in den Rockusb-Modus zu versetzen, wählen Sie **Download Image → Switch**. Warten Sie, bis in der Statusleiste **LOADER** oder **MASKROM** erscheint.
2. Für den Wechsel von **LOADER** zu **MASKROM** öffnen Sie **Advanced Function** oder **Pro Features** und klicken auf **Go Maskrom**. Warten Sie, bis das Gerät als **MASKROM** erkannt wird.

### 1.6 Komplette Firmware installieren {#upgrade}

In diesem Beispiel schreiben Sie `update.img` auf den eMMC-Speicher des Boards. Bei einer normalen Aktualisierung können Sie das vorherige Löschen des Speichers und das manuelle Laden des Bootloaders überspringen.

1. Öffnen Sie **Upgrade FW** oder **Upgrade Firmware**. Prüfen Sie, ob an der im Bild mit ④ markierten Stelle **MASKROM** oder **LOADER** steht.
2. Klicken Sie auf ① **Firmware** und wählen Sie die entpackte Datei `update.img`. Prüfen Sie anhand des Dateipfads und der angezeigten Chipdaten, ob die Firmware zum Board passt.
3. Klicken Sie auf ② **Update** oder **Upgrade**. Das Protokoll rechts zeigt den Fortschritt der Übertragung und der Prüfung an. Die Schaltfläche ③ **Switch** dient zum Wechseln des Gerätemodus. Diesen Schritt können Sie hier auslassen.

<figure className="armsom-doc-figure">

![RKDevTool im Reiter Upgrade FW mit den Schaltflächen Firmware, Update und Switch und dem Gerätestatus unten](/img/general-tutorial/armsom-sige7s-rkdevtool_en.png)

<figcaption>Prüfen Sie das Gerät bei ④, wählen Sie mit ① die Firmware und starten Sie mit ② die Aktualisierung.</figcaption>
</figure>

Warten Sie, bis im Protokoll rechts **Download Firmware Success** erscheint. Prüfen Sie dann, ob das Board startet. Beim Neustart kann es aus der Geräteliste verschwinden. Maßgeblich ist der letzte Protokolleintrag rechts im Bild.

<figure className="armsom-doc-figure">

![Rechts im Protokoll steht in der letzten Zeile Download Firmware Success](/img/tools/rkdevtool-success.png)

<figcaption>Während des Neustarts nach dem Schreiben kann unten No Devices Found erscheinen.</figcaption>
</figure>

Falls Sie die Bootschalter verstellt haben, trennen Sie das Board vom Strom und bringen Sie die Schalter gemäß der Anleitung Ihres Modells wieder in die normale Position. Folgen Sie der [Anleitung zum Systemstart und zur Anmeldung](./4.board-startup.md), um sich am Desktop oder über die serielle Konsole anzumelden.

### 1.7 Datei an eine bestimmte Adresse schreiben {#write-address}

:::danger Schreibbereich prüfen
Eine falsche Adresse kann den Bootloader, die Partitionstabelle oder Benutzerdaten überschreiben. Verwenden Sie nur die für Ihr Board angegebene Adresse.
:::

1. Aktivieren Sie unter **Download Image** die Option **Write by Address**.
2. Wählen Sie mit **…** die Datei und tragen Sie die angegebene Startadresse in der Spalte **Address** ein.
3. Prüfen Sie Zielmedium und Schreibbereich. Markieren Sie nur die gewünschte Zeile und klicken Sie auf **Run**. Warten Sie auf die Bestätigung und deaktivieren Sie **Write by Address** vor der nächsten Aktualisierung einer Partition.

### 1.8 Speicher löschen {#erase}

:::danger Vor dem Löschen Daten sichern
**EraseAll** löscht alle Daten auf dem ausgewählten Medium. Für einzelne Sektoren auf eMMC verwenden Sie **EraseLBA**. Wählen Sie genau eine der beiden Methoden.
:::

1. Wechseln Sie in den Modus **MASKROM** und [laden Sie den Boot-Code in den Arbeitsspeicher](#load-boot). Warten Sie auf die Bestätigung, öffnen Sie **Advanced Function** und [prüfen Sie das Zielmedium](#storage).
2. Wählen Sie genau eine der folgenden Optionen und warten Sie anschließend auf die Bestätigung im Protokoll.

   - **Bereich löschen, nur eMMC.** Geben Sie unter **Start** den ersten Sektor und unter **Count** die Anzahl der Sektoren ein. Prüfen Sie den Bereich, klicken Sie auf **EraseLBA** und warten Sie auf die Bestätigung.
   - **Gesamtes Medium löschen, eMMC, NOR oder NAND.** Nur wenn Sie das gesamte Medium löschen möchten, prüfen Sie das Ziel nochmals und klicken Sie anstelle von **EraseLBA** auf **EraseAll**. Warten Sie auf die Bestätigung im Protokoll.

### 1.9 Chipkennung für das Firmwarepaket auslesen {#chip-flag}

1. Schließen Sie das Board an und klicken Sie unter **Advanced Function** auf **ReadChipInfo**.
2. Lesen Sie rechts im Protokoll den Wert für `Image Chip Flag` ab. Verwenden Sie diese Kennung beim Erstellen des Firmwarepakets.

### 1.10 Zwischen mehreren Speichermedien wechseln {#storage}

1. Wechseln Sie in den Modus **MASKROM** und prüfen Sie, ob der [Boot-Code erfolgreich in den Arbeitsspeicher geladen wurde](#load-boot).
2. Klicken Sie unter **Advanced Function** auf **Get Selected Storage**. Ein Häkchen kennzeichnet das aktive Medium, ein Kreis ein verfügbares und ein Kreuz ein nicht unterstütztes Medium.
3. Wählen Sie das gewünschte mit einem Kreis markierte Medium, klicken Sie auf **Switch Storage** und lesen Sie die Liste erneut aus. Prüfen Sie, ob das Häkchen nun am Zielmedium steht.

### 1.11 Firmware entpacken {#unpack}

1. Klicken Sie unter **Advanced Function** in der Zeile **Firmware** auf **…** und wählen Sie `update.img`.
2. Klicken Sie auf **Unpack** und öffnen Sie anschließend den Unterordner `output` von RKDevTool.
3. In `boot.bin` finden Sie den beim Packen verwendeten Loader. `firmware.img` ist das von `afptool` erzeugte Archiv. Im Ordner `Android` liegt der entpackte Inhalt von `firmware.img`.

### 1.12 Eines von mehreren Geräten auswählen {#devices}

1. Öffnen Sie bei mehreren angeschlossenen Boards die Auswahlliste unten rechts und wählen Sie das Zielgerät.
2. Prüfen Sie vor jedem Schreib- oder Löschvorgang Anschluss und Gerätemodus. Lassen Sie im Zweifel nur das Zielgerät angeschlossen.

## Fehlerbehebung {#troubleshooting}

| Problem | Vorgehen |
| --- | --- |
| Kein Gerät erkannt | Prüfen Sie, ob der Rockchip-USB-Treiber installiert und das Kabel am OTG-Anschluss eingesteckt ist. Versuchen Sie ein anderes Datenkabel oder einen anderen USB-Anschluss am Computer. Schalten Sie das Board aus und starten Sie es gemäß der Anleitung für Ihr Modell erneut im Flashmodus. |
| `Download Boot Fail` oder Fehler beim Schreiben des Bootloaders | Prüfen Sie USB-Verbindung, Stromversorgung und Kompatibilität des Loaders mit DDR-Speicher und SoC. Starten Sie das Board vor einem weiteren Versuch neu. Bleibt der Fehler bestehen, prüfen Sie DDR-Speicher und SoC. |
| Flash-Speicher nicht erkannt | Prüfen Sie, ob der Speicher in der Liste der unterstützten Bausteine steht und ob seine Lötstellen intakt sind. |
| Kommunikationsfehler | Prüfen Sie bei sporadischen Fehlern USB-Kabel und Anschluss. Tritt der Fehler jedes Mal auf, prüfen Sie das Board. Starten Sie es vor einem neuen Versuch neu. |
| Datei fehlt oder wird verwendet | Prüfen Sie den Pfad zum entpackten Image oder Firmwarepaket und schließen Sie Programme, die auf die Datei zugreifen. |
| Ungültige Paketkennung | Prüfen Sie das Rockchip-Format und die Schritte zur Paketerstellung. |
| Prüfsumme stimmt nicht | Prüfen Sie, ob die Datei verändert wurde. Vergleichen Sie die Prüfsumme, sofern verfügbar, und laden Sie bei Bedarf das Original erneut herunter. |
| Firmware lässt sich nicht lesen | Aktualisieren Sie das Packprogramm und erstellen Sie das Firmwarepaket erneut. |
| Chipkennung stimmt nicht überein | Stoppen Sie den Vorgang und prüfen Sie Boardmodell und Firmware. Bei eigenen Paketen [lesen Sie die Chipkennung aus](#chip-flag) und prüfen Sie die Parameter. |
| Image größer als die Partition | Prüfen Sie, ob Image und Partitionstabelle zum selben System gehören. Verwenden Sie ein passendes Image. Umgehen Sie die Größenbeschränkung nicht mit **Write by Address**. |
