---
description: "Importieren Sie ArmSoM Allegro PCB-Dateien in Altium Designer: BRD-Voraussetzungen, ALG-Konvertierung, Importschritte und Prüfungen."
keywords: [ArmSoM, Allegro, Altium Designer, PCB, BRD, ALG]
image: /img/armsom-social-card.png
sidebar_label: "Allegro zu Altium"
sidebar_position: 19
slug: /getting-start/allegro-to-altium
---

# Importieren Sie Allegro PCB-Dateien in Altium Designer {#import-allegro-pcb-files-into-altium-designer}

ArmSoM bietet Allegro-Hardwaredesigns. Laden Sie das passende Produkt und die PCB-Revision herunter von [Hardwareressourcen](./1.cloud-disk.md). An einer Kopie arbeiten; Bewahren Sie das Original als Referenz auf.

## Wählen Sie einen Workflow {#choose-a-workflow}

| Dateien/Tools verfügbar | Arbeitsablauf |
| --- | --- |
| `.brd` + lizenziertes Allegro/Extracta | Konvertieren Sie lokal oder auf einer anderen Allegro-Workstation |
| `.alg` + Altium | Importieren Sie die ASCII-Datei direkt |
| `.brd` + Nur Altium | Besorgen Sie sich eine `.alg` Konvertierung zuerst |

Beim PCB-Import wird der Schaltplan nicht aus einem PDF neu erstellt.

## Konvertieren Sie bei Bedarf {#convert-when-necessary}

Platzieren Sie auf der lizenzierten Allegro-Workstation die Platine und Altiums `System/Allegro2Altium.bat` in einem Arbeitsordner. Vor 26.1 n. Chr. auch Matching einbeziehen `AllegroExportViews.txt` und `AllegroPackageExportViews.txt`. Führen Sie in der Eingabeaufforderung Folgendes aus:

```bat
Allegro2Altium.bat "board.brd"
```

Kopieren Sie das Ergebnis `board.brd.alg` zur Altium-Workstation. Überprüfen `extract.log` auf Misserfolg. Extracta muss die Quelldateiversion unterstützen; In der offiziellen Importdokumentation wird derzeit die Unterstützung durch Allegro 17.4 aufgeführt. Siehe [Konvertierungsvoraussetzungen und Fehlerbehebung](https://www.altium.com/documentation/knowledge-base/altium-designer/import-allegro-files-to-altium).

## Importieren und überprüfen {#import-and-review}

1. Aktivieren Sie den Allegro-Importer von Altium.
2. Auswählen **Datei → Import-Assistent → Allegro Design-Dateien**.
3. Hinzufügen `.alg`, oder `.brd` Bei Lizenz ist Allegro lokal verfügbar.
4. Einbeziehen `.DCFX` Einschränkungen, falls angegeben; Überprüfen Sie die Ebenenzuordnung und den Ausgabeort.
5. Beenden und überprüfen Sie das Generierte `.PcbDoc` und Übersetzungsprotokoll.

Vergleichen Sie Platinenumrisse, Löcher, Lagen, Pad-Nummern und kritische Verbindungen mit dem Original. Überprüfen Sie vor der Fertigung die Einschränkungen und führen Sie Prüfungen der Designregeln durch. Das erfolgreiche Öffnen ist keine Fertigungsvalidierung.

Siehe [Altiums Importleitfaden](https://www.altium.com/documentation/altium-designer/design-tools-interfacing/allegro-import). Dieser Workflow wurde nicht bei jedem ArmSoM-Design auf die Konvertierung getestet; Die Kompatibilität hängt von der Datei- und Toolversion ab.
