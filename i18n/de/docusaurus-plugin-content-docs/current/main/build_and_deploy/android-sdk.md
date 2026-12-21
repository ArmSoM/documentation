---
title: "Benutzerhandbuch für android-sdk"
description: "Holen Sie sich das SDK ArmSoM RK3576 Android 14 von GitHub Releases, extrahieren Sie die geteilten Archive, konfigurieren Sie das Board und erstellen Sie Firmware."
keywords: [ArmSoM, Rockchip, RK3576, Android 14, Android SDK, CM5IO, Sige5]
image: /img/armsom-social-card.png
sidebar_label: "Benutzerhandbuch für android-sdk"
slug: /advanced-manual/sdk-build
sidebar_position: 2
---

# Benutzerhandbuch für android-sdk {#2-android-sdk-usage}

ArmSoM stellt SDKs für Linux und Android für alle seine Produkte bereit. Diese SDKs werden normalerweise auf GitHub gehostet. In dieser Anleitung wird ArmSoM-CM5-IO als Beispiel verwendet, um zu zeigen, wie man die SDK-Firmware erhält und kompiliert. Siehe die [SDK-Repository-README](https://github.com/ArmSoM/rk3576-andriod-sdk/blob/main/README.md). Das SDK wird als aufgeteilte komprimierte Pakete über GitHub Releases veröffentlicht und alle folgenden Befehle werden auf einem Linux-Entwicklungshost ausgeführt.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">2.1 Laden Sie das SDK herunter</a><a href="#doc-section-2">2.2 Extrahieren Sie das SDK</a><a href="#doc-section-3">2.3 Konfigurieren Sie die Zielplatine</a><a href="#doc-section-4">2.4 Erstellen Sie das SDK</a><a href="#doc-section-5">2.5 Fehlerbehebung</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 2.1 Laden Sie das SDK herunter {#21-download-the-sdk}

Öffnen Sie die [rk3576_Android14RKR6-Veröffentlichung](https://github.com/ArmSoM/rk3576-andriod-sdk/releases/tag/rk3576_Android14RKR6) und erweitern **Vermögenswerte**. Laden Sie alle 56 SDK-Teile herunter von `rk3576_Android14RKR6.tar.bz2.aa` durch `rk3576_Android14RKR6.tar.bz2.cd`, in dasselbe Verzeichnis. Behalten Sie die ursprünglichen Dateinamen bei.

:::tip

Laden Sie die geteilten Archivbestände herunter. Das automatisch generierte **Quellcode (zip)** und **Quellcode (tar.gz)** Archive ersetzen nicht das SDK.

:::

<span id="doc-section-2" className="armsom-section-anchor" />

## 2.2 Extrahieren Sie das SDK {#22-extract-the-sdk}

Verketten und extrahieren Sie sie im Verzeichnis, das alle heruntergeladenen Teile enthält:

```bash
cat rk3576_Android14RKR6.tar.bz2.* | tar xj
```

Benutzen `.*` das einzubeziehen `.a*`, `.b*`, und `.c*` Teile. Nur verwenden `.a*` würde spätere Teile weglassen und dazu führen, dass die Extraktion fehlschlägt.

Geben Sie den extrahierten SDK-Stamm ein. Die README-Datei verwendet den folgenden Verzeichnisnamen: Ersetzen Sie es, wenn das tatsächlich extrahierte Verzeichnis einen anderen Namen hat:

```bash
cd rk3576_android14
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 2.3 Konfigurieren Sie die Zielplatine {#23-configure-the-target-board}

Das SDK enthält allgemeinen RK3576-Code. Wählen Sie während der Build-Konfiguration das passende Board-Ziel aus.

In der README-Datei wird auch die Anwendung von CM5IO-Patches beschrieben. Wenn Ihre SDK-Version einen separaten CM5IO-Patchsatz erfordert, besorgen Sie sich passende Patches und wenden Sie sie vom SDK-Stammverzeichnis an:

```bash
git am /path/to/your/patches/*.patch
```

Ersetzen `/path/to/your/patches/` mit dem eigentlichen Patch-Verzeichnis. Die oben verlinkte Version enthält derzeit nur SDK-Archivteile ohne separate Patch-Anhänge. Wenn Sie diese Patches benötigen, wenden Sie sich über das an ArmSoM [SDK-Forum](https://forum.armsom.org/tag/sdk).

<span id="doc-section-4" className="armsom-section-anchor" />

## 2.4 Erstellen Sie das SDK {#24-build-the-sdk}

Initialisieren Sie im SDK-Stammverzeichnis die Build-Umgebung und öffnen Sie das Zielauswahlmenü:

```bash
source build/envsetup.sh
lunch
```

Wählen Sie für CM5IO dessen aus **Benutzerdebug** Ziel. Wählen Sie für ein anderes Board das entsprechende Ziel aus. Führen Sie dann den in der README-Datei bereitgestellten Build-Befehl aus:

```bash
./build.sh -AUKup
```

<span id="doc-section-5" className="armsom-section-anchor" />

## 2.5 Fehlerbehebung {#25-troubleshooting}

- Wenn die Extraktion fehlschlägt, überprüfen Sie, ob alle 56 Teile derselben Version vollständig heruntergeladen wurden und der Befehl alle Teile enthält.
- Wenn das Anwenden von Patches fehlschlägt, überprüfen Sie, ob die Patches mit der SDK-Version und dem Board übereinstimmen.
- Wenn der Build fehlschlägt, behalten Sie die Fehlerausgabe und die Auswahl bei `lunch` Ziel, suchen Sie dann nach bekannten Problemen oder bitten Sie um Hilfe [SDK-Forum](https://forum.armsom.org/tag/sdk).

Aktualisierte SDK-Versionen und Anweisungen finden Sie im [Repository-README](https://github.com/ArmSoM/rk3576-andriod-sdk/blob/main/README.md) und [Seite „Veröffentlichungen“.](https://github.com/ArmSoM/rk3576-andriod-sdk/releases).
