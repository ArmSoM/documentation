---
description: "Wählen Sie das passende ArmSoM OS-Image für Ihr Board. Hier finden Sie Hinweise zu Debian 12, Ubuntu 22.04 LTS, Peripheriegeräten, Kameras und den Änderungen der einzelnen Versionen."
keywords: [ArmSoM OS, Offizielle System-Images, Versionshinweise, Debian 12, Ubuntu 22.04 LTS, armsom-overlay, armsom-camera]
image: /img/armsom-social-card.png
sidebar_label: "Images und Versionshinweise"
sidebar_position: 1
slug: /getting-start/armsom-os
toc_max_heading_level: 3
---

import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';

# Offizielle ArmSoM-Images und Versionshinweise

Die offiziellen ArmSoM-Images enthalten ein vorkompiliertes Betriebssystem für das jeweilige Board. Laden Sie das passende Image herunter und schreiben Sie es auf das Speichermedium. Anschließend können Sie das System starten, Peripheriegeräte einrichten und Anwendungen entwickeln. ArmSoM plant, die erste Generation der ArmSoM OS-Images im **Dezember 2026** zu veröffentlichen. Die Änderungen der folgenden Versionen finden Sie auf dieser Seite.

<nav className="armsom-doc-shortcuts" aria-label="Schnellzugriff auf die Abschnitte"><a href="#choose">Image auswählen</a><a href="#tools">Peripherie und Kamera</a><a href="#schedule">Zeitplan</a><a href="#changelog">Versionshinweise</a></nav>

## Was ist ArmSoM OS? {#armsom-os}

**ArmSoM OS** ist ein Linux-Betriebssystem für die Entwicklungsboards und Computermodule von ArmSoM. Es enthält die passenden Gerätetreiber, Multimediakomponenten und häufig benötigte Werkzeuge. Zum Erstellen und Veröffentlichen der offiziellen Images verwendet das ArmSoM-Team hauptsächlich das [ArmSoM Linux SDK](../build_and_deploy/armsom-sdk.md).

Der Schwerpunkt liegt derzeit auf **Debian 12** und **Ubuntu 22.04 LTS**. In beiden Versionen können Sie Peripheriegeräte über das grafische Menü von `armsom-overlay` konfigurieren. Die Unterstützung für **Debian 13** und **Ubuntu 24.04 LTS** ist geplant.

<figure className="armsom-doc-figure">
  <img src={useBaseUrl('/img/getting-started/armsom-os-desktop.webp')} alt="GNOME-Desktop von ArmSoM OS Debian 12 auf einem SiGE5" width="1920" height="1080" style={{height: 'auto'}} />
  <figcaption>ArmSoM OS Debian 12 · GNOME-Desktop · SiGE5</figcaption>
</figure>

### Image auswählen und herunterladen {#choose}

Suchen Sie Ihr Board in der [Produktdokumentation](../products.md). Die offiziellen Images finden Sie dort unter „Ressourcen“. Wenn Sie ein Computermodul verwenden, prüfen Sie auch das Modell der Trägerplatine. Wählen Sie die Systemversion anhand der Softwarepakete aus, die Ihr Projekt benötigt. Am Codenamen im Dateinamen erkennen Sie die Distribution und ihre Version.

| Systemversion | Codename | armsom-overlay |
| --- | :---: | :---: |
| **ArmSoM OS Debian 12** | `bookworm` | Grafische Konfiguration verfügbar |
| **ArmSoM OS Ubuntu 22.04 LTS** | `jammy` | Grafische Konfiguration verfügbar |

- **Desktop (GNOME / XFCE)** eignet sich für grafische Anwendungen auf einem angeschlossenen Monitor. Wählen Sie die Desktop-Version von ArmSoM OS Debian 12, wenn Sie in Cheese oder guvcview zwischen Kameramodi wechseln möchten.
- **Server / CLI** eignet sich für die Verwaltung per SSH, den Betrieb von Hintergrunddiensten und die Erfassung von Kameradaten.

Welche Systeme und Desktop-Umgebungen für Ihr Board verfügbar sind, sehen Sie im [Downloadverzeichnis](./1.cloud-disk.md#doc-section-1). Prüfen Sie nach dem Download den [Dateinamen des Images](./1.cloud-disk.md#doc-section-4). Folgen Sie dann den Anleitungen zum [Schreiben des Images](./2.flash-img.md) und zur [ersten Anmeldung](./4.board-startup.md).

### Peripheriegeräte und Kameras einrichten {#tools}

Öffnen Sie das grafische Menü mit `sudo armsom-overlay` in einem Terminal auf dem Desktop, per SSH oder über die serielle Konsole. Das funktioniert auch in der Server-Version. Welche Schnittstellen und Peripheriegeräte zur Auswahl stehen, hängt vom Board ab.

<div className="cards">
  <Link className="card card-link" to="/advanced-manual/overlay#menu-config">
    <img src={useBaseUrl('/img/getting-started/armsom-overlay-menu.webp')} alt="Menü von armsom-overlay zur Konfiguration der Peripheriegeräte auf dem CM5" width="1575" height="836" loading="lazy" style={{width: '100%', height: 'auto', aspectRatio: '16 / 9', objectFit: 'contain', borderRadius: '6px'}} />
    <strong style={{margin: '0.75rem 0 0.35rem'}}>armsom-overlay · Peripherie</strong>
    <p>Wählen Sie im Terminalmenü eine Kamera, ein Display oder Funktionen der 40-poligen Stiftleiste aus. Speichern Sie die Auswahl und starten Sie das Board neu.</p>
    <span className="preview-text-link">Zur Anleitung für Peripheriegeräte →</span>
  </Link>
  <Link className="card card-link" to="/advanced-manual/armsom-camera">
    <img src={useBaseUrl('/img/advanced_manual/armsom-camera/cheese-fullscreen.webp')} alt="Kameravorschau in Cheese auf dem Debian-12-Desktop eines CM7S" width="1152" height="632" loading="lazy" style={{width: '100%', height: 'auto', aspectRatio: '16 / 9', objectFit: 'contain', borderRadius: '6px'}} />
    <strong style={{margin: '0.75rem 0 0.35rem'}}>armsom-camera · Kamera</strong>
    <p>Wählen Sie über die Befehlszeile eine Kamera aus, wechseln Sie den Modus und nehmen Sie Fotos oder Videos auf. Die Abbildung zeigt die Vorschau in Cheese unter Debian 12.</p>
    <span className="preview-text-link">Zur Kameraanleitung →</span>
  </Link>
</div>

Für eine MIPI-Kamera wählen Sie im Menü die passende Schnittstelle und das Kameramodul aus. Speichern Sie die Einstellungen und starten Sie das Board neu. Auf Boards mit RK3576, RK3588 oder RK3588S und installierten Kamerakomponenten zeigt [`armsom-camera list`](../Advanced%20Manual/2.armsom-camera.md#server-list) die erkannten Kameras mit den verfügbaren Auflösungen und Bildraten an.

## Geplante Veröffentlichungen {#schedule}

Ab **Dezember 2026** plant ArmSoM, die offiziellen Images nach Generationen zu veröffentlichen. Nach jedem Update finden Sie hier die unterstützten Boards, neue Funktionen, Fehlerbehebungen, bekannte Probleme und Hinweise zum Upgrade. Der neueste Eintrag steht oben.

- **Hauptversionen** sind einmal pro Jahr geplant. Die erste Generation beginnt mit **V1.0**, die nächste mit **V2.0**.
- **Zwischenversionen** wie **V1.1** oder **V1.2** erscheinen nach Bedarf im Laufe des Jahres. Sie erweitern die Hardwareunterstützung, verbessern Werkzeuge oder beheben Fehler.

Das Image und die zugrunde liegende Linux-Distribution haben voneinander unabhängige Versionsnummern. Die ersten Images für ArmSoM OS Debian 12 und ArmSoM OS Ubuntu 22.04 LTS tragen daher beide die Versionsnummer **V1.0**.

## Versionshinweise zu den Images {#changelog}

### V1.0 · Erste Generation der offiziellen Images {#v1-0}

**Veröffentlichung für Dezember 2026 geplant**

| Bereich | Für die erste Version geplant |
| --- | --- |
| Betriebssysteme | ArmSoM OS Debian 12 und ArmSoM OS Ubuntu 22.04 LTS |
| Peripheriegeräte | Mit dem integrierten Werkzeug [armsom-overlay](./14.overlay.md#menu-config) konfigurieren Sie Geräte im Desktop-Terminal, per SSH oder über die serielle Konsole, ohne die Startkonfiguration manuell zu bearbeiten. |
| Kamera | Das integrierte Werkzeug [armsom-camera](../Advanced%20Manual/2.armsom-camera.md#server-cli) ermöglicht Foto- und Videoaufnahmen ohne angeschlossenen Monitor. |
| Entwicklung und Anpassung | Mit dem [ArmSoM Linux SDK](../build_and_deploy/armsom-sdk.md) passen Sie Kernel, Gerätebaum und Root-Dateisystem an. |

Bei der Veröffentlichung ergänzen wir die Liste der unterstützten Boards, die zugehörigen Kernelversionen und die Hinweise zum Upgrade. Die bereits verfügbaren Images für Ihr Board finden Sie im [ArmSoM-Ordner auf Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56?usp=drive_link).
