---
title: "ArmSoM Aktives Kühlset"
description: "ArmSoM aktive Kühlkits für AIM7, CM5/CM7S, Sige6 und Sige1/3/5/7, mit Fotos, Lüfterspezifikationen, Installationsanweisungen und mechanischen Zeichnungen."
keywords: [ArmSoM, cooling, heatsink, fan, AIM7, CM5, CM7S, Sige6, Sige1, Sige3, Sige5, Sige7]
image: /img/accessories/sige-active-cooling-fan-real.png
sidebar_label: "ArmSoM Aktives Kühlset"
sidebar_position: 16
slug: /sige-active-cooling-kit
toc_max_heading_level: 4
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM Aktives Kühlset {#armsom-active-cooling-kit}

<nav className="armsom-doc-shortcuts" aria-label="Section navigation"><a href="#product-introduction">Einführung</a><a href="#photos">Produktansichten</a><a href="#selection">Auswahl</a><a href="#fd3007">FD3007 Axialventilator</a><a href="#3505s-cooling-fan">3505S Gebläsespezifikationen</a><a href="#installation">Installation</a><a href="#drawings">Zeichnungen</a><a href="#product-certificates">Zertifikate</a><a href="#purchase">Einkauf</a></nav>

<span id="introduction" />

## 1. Einführung {#product-introduction}

ArmSoM aktive Kühlkits kombinieren a **Lamellenkühlkörper mit Lüfter**. Die Basis überträgt die Wärme vom Chip auf die Rippen, während der Luftstrom die Wärme bei anhaltenden Arbeitslasten wie Kompilierung, KI-Inferenz und Multimedia-Verarbeitung abführt.

Vier Varianten passen **AIM7, CM5/CM7S, Sige6 und Sige1/3/5/7**. Überprüfen Sie bei der Auswahl eines Kits das Platinenmodell, die Befestigungslöcher, die thermische Kontaktfläche und den Lüfterstromanschluss.

## 2. Produktansichten {#photos}

Klicken Sie auf ein Foto, um das größere Bild zu öffnen. Auf der Vorderseite sind Lüfter, Lamellen und Kabel zu sehen; Auf der Rückseite sind die Befestigungspunkte und der Thermokontaktsockel zu sehen.

### 2.1 AIM7 Variante {#aim7}

Für [ArmSoM AIM7](/de/armsom-aim7).

<div className="armsom-heatsink-views">
  <figure className="armsom-doc-figure">
    <a href="/img/accessories/heatsinks/aim7-front.webp" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/heatsinks/aim7-front-optimized.webp')} alt="AIM7 variant · Front" loading="lazy" /></a>
    <figcaption>AIM7 Variante · Vorne</figcaption>
  </figure>
  <figure className="armsom-doc-figure">
    <a href="/img/accessories/heatsinks/aim7-back.webp" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/heatsinks/aim7-back-optimized.webp')} alt="AIM7 variant · Rear" loading="lazy" /></a>
    <figcaption>AIM7-Variante · Hinten</figcaption>
  </figure>
</div>

### 2.2 CM5/CM7S Variante {#cm5-cm7s}

Für [ArmSoM CM5](/de/armsom-cm5) und [ArmSoM CM7S](/de/armsom-cm7s). Beide Module verwenden diese Kühlkörpervariante.

<div className="armsom-heatsink-views">
  <figure className="armsom-doc-figure">
    <a href="/img/accessories/heatsinks/cm5-cm7s-front.webp" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/heatsinks/cm5-cm7s-front-optimized.webp')} alt="CM5/CM7S variant · Front" loading="lazy" /></a>
    <figcaption>Variante CM5/CM7S · Vorne</figcaption>
  </figure>
  <figure className="armsom-doc-figure">
    <a href="/img/accessories/heatsinks/cm5-cm7s-back.webp" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/heatsinks/cm5-cm7s-back-optimized.webp')} alt="CM5/CM7S variant · Rear" loading="lazy" /></a>
    <figcaption>Variante CM5/CM7S · Hinten</figcaption>
  </figure>
</div>

### 2.3 Sige6 Variante {#sige6}

Für [ArmSoM Sige6](/de/armsom-sige6).

<div className="armsom-heatsink-views">
  <figure className="armsom-doc-figure">
    <a href="/img/accessories/heatsinks/sige6-front.webp" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/heatsinks/sige6-front-optimized.webp')} alt="Sige6 variant · Front" loading="lazy" /></a>
    <figcaption>Sige6 Variante · Vorne</figcaption>
  </figure>
  <figure className="armsom-doc-figure">
    <a href="/img/accessories/heatsinks/sige6-back.webp" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/heatsinks/sige6-back-optimized.webp')} alt="Sige6 variant · Rear" loading="lazy" /></a>
    <figcaption>Sige6-Variante · Hinten</figcaption>
  </figure>
</div>

<span id="doc-section-1" />

### 2.4 Sige1/3/5/7 Variant {#sige-blower}

<span id="heatsink" />

<figure className="armsom-doc-figure">
  <a href="/img/accessories/sige-active-cooling-fan-real.png" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/sige-active-cooling-fan-real.png')} alt="Sige1/3/5/7 active cooling kit" /></a>
  <figcaption>Variante Sige1/3/5/7 · Kühlkörper und Lüfter</figcaption>
</figure>

<span id="doc-section-2" />

## 3. Auswahl und Spezifikationen {#selection}

| Variante | Kompatible Produkte | Visuelle Identifizierung | Mechanische Dateien |
| --- | --- | --- | --- |
| [AIM7](#aim7) | [AIM7](/de/armsom-aim7) | Geformte Befestigungslaschen, wobei sich der Lüfter auf einer Seite der Lamellen befindet | [Google Drive](https://drive.google.com/drive/u/0/folders/1sO1_SrbboHyNxpYsITvem3Aa-vut6lm5) |
| [CM5/CM7S](#cm5-cm7s) | [CM5](/de/armsom-cm5), [CM7S](/de/armsom-cm7s) | Rechteckiger Körper mit Befestigungslöchern an den vier Ecken | [Google Drive](https://drive.google.com/drive/u/0/folders/1sO1_SrbboHyNxpYsITvem3Aa-vut6lm5) |
| [Sige6](#sige6) | [Sige6](/de/armsom-sige6) | Asymmetrischer Umriss mit verlängerten Befestigungslaschen | [Google Drive](https://drive.google.com/drive/u/0/folders/1sO1_SrbboHyNxpYsITvem3Aa-vut6lm5) |
| [Sige1/3/5/7](#sige-blower) | [Sige1](/de/armsom-sige1), [Sige3](/de/armsom-sige3), [Sige5](/de/armsom-sige5), [Sige7](/de/armsom-sige7) | Verlängerter Kühlkörper mit einem 3505S-Gebläse | Video zur mechanischen Zeichnung und Montage |

<figure className="armsom-doc-figure">
  <a href="/img/accessories/heatsinks/compatibility.png" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/heatsinks/compatibility.png')} alt="Heatsink outlines, from left to right: AIM7, CM5/CM7S and Sige6" /></a>
  <figcaption>Links: AIM7. Mitte: CM5/CM7S. Rechts: Sige6. Verwenden Sie diese Umrisse, um die Varianten zu identifizieren; Die Abmessungen finden Sie in den mechanischen Dateien.</figcaption>
</figure>

:::tip
 Auswahl einer Variante
AIM7, CM5 und CM7S sind Rechenmodule. Überprüfen Sie außerdem den Abstand auf der Trägerplatine und im Inneren des Gehäuses. Passende Montagelöcher bedeuten nicht, dass die Pinbelegung des Lüfteranschlusses übereinstimmt. Konsultieren Sie vor der Verkabelung die entsprechende Produktdokumentation.

:::

Der Sige1/3/5/7 Kühlkörper wiegt 30 g. Es besteht aus AL6063-T5-Aluminium mit sandgestrahlter, glänzend schwarz eloxierter Oberfläche.

<figure className="armsom-doc-figure">
  <a href="/img/accessories/sige-heatsink.png" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/sige-heatsink.png')} alt="Sige1/3/5/7 heatsink mechanical drawing" /></a>
  <figcaption>Variante Sige1/3/5/7 · Umriss und Abmessungen</figcaption>
</figure>

<span id="compatibility" />

Verwenden Sie für die Variante Sige1/3/5/7 die folgenden Wärmeleitpadstärken. Bei den anderen Varianten wählen Sie ein Pad, das zum tatsächlichen Kontaktabstand passt.

| Vorstand | Dicke des Wärmeleitpads |
| --- | --- |
| Sige1, Sige3, Sige5 | 2 mm |
| Sige7 | 1 mm |

:::tip
 Gehäusekompatibilität
Das Kühlset Sige1/3/5/7 und das Sige DIY-Gehäuse 1 können nicht zusammen installiert werden.

:::

### 3.1 Technische Daten des Axialventilators FD3007 {#fd3007}

Die Bausätze AIM7, CM5/CM7S und Sige6 verwenden einen schwarzen Lamellenkühlkörper und einen Axiallüfter. Der Beispielventilator ist beschriftet **FD03007S05H, 5 V DC, 0.2 A**. Die FD3007-Zeichnungen des Herstellers zeigen zwei Steckervarianten mit den gleichen Lüfterabmessungen und dem gleichen Montagemuster.

| Artikel | Spezifikation für beide Varianten |
| --- | --- |
| Ventilatorabmessungen | Länge und Breite jeweils 30.0 ± 0.3 mm, Dicke 7.7 ± 0.3 mm |
| Abstand der Befestigungslöcher | 24.0 ± 0.2 mm Mitte zu Mitte in beide Richtungen |
| Befestigungslöcher | Vier Positionen, in der Zeichnung jeweils mit Ø3.3 ± 0.15 mm und Ø4.7 ± 0.15 mm gekennzeichnet |
| Führt | UL10064, 32 AWG, 50 ± 5 mm lang |
| Steckerabstand | 0.8 mm |

Wählen Sie die Reihe aus, die der Anzahl der Pins Ihres Lüftersteckers entspricht. Die Pin-Nummern richten sich nach den Herstellerzeichnungen des Lüftersteckers.

| Lüfterstecker | Pin 1 | Pin 2 | Pin 3 |
| --- | --- | --- | --- |
| 2-Pin (2P) | Rot, Versorgung positiv | Schwarz, Versorgung negativ | — |
| 3-Pin (3P) | Rot, Versorgung positiv | Schwarz, Versorgung negativ | Blau, PWM Geschwindigkeitsregelungseingang |

Überprüfen Sie die Pinbelegung des FAN-Headers auf der Platine oder dem Träger, bevor Sie den Lüfter anschließen. Beispielsweise steuert der 2-polige J19-Header auf Sige6 V1.0 die Geschwindigkeit durch Umschalten der negativen Versorgungsleitung des Lüfters. [Anleitung zum Lüfterkopf](/de/interface-usage/fan)

<figure className="armsom-doc-figure" style={{maxWidth: 600}}>
  <img src={useBaseUrl('/img/accessories/heatsinks/fd3007-fan-dimensions.webp')} alt="Front and side views of the FD3007 fan showing mounting-hole spacing and the 2-pin plug wiring" loading="lazy" />
  <figcaption>Maßzeichnung des Herstellers FD3007 (mm), die die 2-Pin-Version zeigt.</figcaption>
</figure>

<span id="doc-section-3" />

### 3.2 3505S Gebläsespezifikationen {#3505s-cooling-fan}

Das Kit Sige1/3/5/7 verwendet das Gebläse 3505S.

<figure className="armsom-doc-figure">
  <a href="/img/accessories/sige-active-cooling-fan.png" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/sige-active-cooling-fan.png')} alt="sige-active-cooling-fan" /></a>
  <figcaption>3505S Gebläsezeichnung</figcaption>
</figure>

#### 3.2.1 Detaillierte Spezifikationen {#detailed-specifications}

| **ITEM**                            | **Spezifikation/Bedingung**                             |
|-------------------------------------|---------------------------------------------------------|
| **Lagertyp**                    | Hydraulisch                                               |
| **Nennspannung**                  | Gleichstrom 5V                                                   |
| **Nennspannung**                   | 2.5~5.5 VDC                                             |
| **Startspannung**                | 2.5 VDC (Temp 25°C)                                     |
| **Nennstrom**                   | 310 mA (Max 340 mA)                                    |
| **Nenngeschwindigkeit**                     | 10000 U/min ±10%                                         |
| **Luftstrom**                        | 2.0 CFM (Min. 1.80 CFM)                                |
|                                     | 0.056 m³/MIN (Min 0.051 m³/MIN)                         |
| **Statischer Druck**                 | 26.75 mm-H2O (Min. 21.67 mm-H2O)                         |
|                                     | 1.05 Zoll-H2O (Min. 0.85 Zoll-H2O)                       |
| **Geräuschpegel**                     | 54 dB(A) (Max 56.5 dB(A))                               |
| **Schutzart**                 |                                                         |
| **Widerstandsgeschützt**            | YES                                                     |
| **Reverse-Connect-Schutz**      | YES                                                     |
| **Autostart**                      | NO                                                      |
| **Drehzahlmesserausgang**               | NO                                                      |
| **Alarmausgang „Rotor sperren“.**         | NO                                                      |
| **Pulsweitenmodulation**          | YES                                                     |
| **Signalrückmeldung**                 | YES                                                     |
| **Thermische Geschwindigkeitskontrolle**        | NO                                                      |
| **Verbindungsleitungstyp**            | UL10064 AWG#32, 105±5mm außerhalb des Rahmens, Rot (Positiv), Schwarz (Negativ), Blau (PWM Geschwindigkeitsregelung) |
| **Wohnen**                         | JST 04SUR-32S ODER Äquivalent (Blau, Schwarz, Rot)         |
| **Etikett**                           | DC5V-0.45A                                              |
| **Pin-Anschluss**                    | NO                                                      |

Quelle: 3505S Gebläsezulassungsspezifikation V1.0 (2024-08-02). Es werden separat der Nennstrom von 310mA (maximal 340mA) und ein DC5V-0.45A-Etikett aufgeführt. Der Nennstrom wird nach drei Minuten Dauerbetrieb bei Nennspannung gemessen; Dies sind unterschiedliche Einträge. Der Lieferant nennt das blaue Kabel ein PWM-Steuerkabel, aber die Kompatibilität mit einem Low-Side-Schalter der Platine muss für das Lüfterteil und den Träger überprüft werden; Verkabeln Sie es nicht nur nach der Farbe.

#### 3.2.2 Durchschnittliche Lebensdauer {#average-lifespan}

Nach Dauerbetrieb bei einer vorgegebenen konstanten Temperatur kann die durchschnittliche Lebensdauer abgeschätzt werden, wenn 90 % der Geräte nach dem Test noch betriebsbereit sind.

| **Gleitlager** | **Testtemperatur** | **Testzeit (Stunden)** |
|--------------------|-----------------------|------------------------|
| Hydraumatisch        | 25°C                  | 33,000                 |
| Hydraumatisch        | 40°C                  | 25,000                 |
| Hydraumatisch        | 60°C                  | 20,000                 |

#### 3.2.3 Statischer Lüfterdruck und Luftstromkurven {#fan-static-pressure-and-airflow-curves}

| NO | Arbeitszyklus | Geschwindigkeit (RPM) | Strom (mA) | Druck (mm-H2O) | Luftstrom (CFM) | Schalldruckpegel (dB(A)) bei 0.1m |
|----|------------|-------------|--------------|------------------|----------------|---------------------|
| 1  | 100%       | 10,000      | 310          | 26.75            | 2.0            | 54                  |

<figure className="armsom-doc-figure">
  <a href="/img/accessories/cooling-kit-air-flow.png" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/cooling-kit-air-flow.png')} alt="cooling-kit-air-flow" /></a>
  <figcaption>3505S statische Druck- und Luftstromkurven</figcaption>
</figure>

#### 3.2.4 Andere Parameter {#other-parameters}

- Betriebstemperatur: Normalbetrieb zwischen -10°C und 50°C
- Lagertemperatur: Nach einer Lagerung von -20°C bis 40°C für 500 Stunden und einer Erholungsphase von 24 Stunden bei Raumtemperatur funktionieren alle Funktionen normal
- Luftfeuchtigkeit: 95 % RH. Nach 96 Stunden Feuchtigkeitsprüfung bei 40±2°C gemäß MiL-STD-202F Standard 103B erfüllen Isolationswiderstands- und Festigkeitsmessungen die 8.0-Anforderungen.
- Kabelmodell ANLEITUNGSDRAHT: UL10064 AWG#32, externe Kabellänge 105±5mm
    - PIN 1: Blauer Draht (BLAU VERDRAHTET) --- (PWM)
    - PIN 2: Schwarzer Draht (SCHWARZ WIRED) --- (-)
    - PIN 3: Rotes Kabel (ROT VERDRAHTET) --- (+)

<span id="doc-section-5" />

## 4. Installation und Verwendung {#installation}

1. Schalten Sie das Gerät aus und trennen Sie es von der Stromversorgung. Richten Sie den Kühlkörper an den Montagelöchern aus und prüfen Sie, ob Anschlüsse und benachbarte Komponenten frei sind.
2. Platzieren Sie ein für den Kontaktspalt zwischen Chip und Kühlkörperbasis geeignetes Wärmeleitpad. Entfernen Sie vor der Montage die Schutzfolie.
3. Verwenden Sie Befestigungselemente, die für die Löcher und die Montagehöhe geeignet sind, und ziehen Sie sie gleichmäßig fest. Überprüfen Sie den Wärmekontakt, stellen Sie sicher, dass die Platine nicht verbogen ist, und halten Sie das Kabel von den Lüfterflügeln fern.
4. Überprüfen Sie die Spannung und Pinbelegung der FAN-Schnittstelle der Platine oder des Trägers, schließen Sie den Lüfter an und stellen Sie dann die Stromversorgung wieder her.
5. Führen Sie Ihre Anwendung aus und überprüfen Sie den Lüfterbetrieb, den Luftstrom und die Chiptemperatur. Bei temperaturgesteuerten Bildern kann es sein, dass der Lüfter bei niedrigen Temperaturen stoppt.

:::warning
Warnung Verkabelung und Montage
Trennen Sie die Stromversorgung, bevor Sie den Lüfter installieren oder ausstecken. Identifizieren Sie die Stromversorgung, GND oder PWM, nicht allein anhand der Kabelfarbe und erzwingen Sie keine inkompatiblen Anschlüsse. Überlange Schrauben oder eine ungeeignete Dicke des Wärmeleitpads können zu Störungen, Durchbiegen der Platine oder schlechtem Kontakt führen.

:::

Informationen zu Steckerpositionen und Steuerungsmethoden finden Sie im [AIM7](/de/armsom-aim7), [CM5](/de/armsom-cm5), [CM7S](/de/armsom-cm7s) und [Sige6](/de/armsom-sige6) Produkthandbücher und die [Anleitung zur Lüfterschnittstelle](/de/interface-usage/fan).

<span id="assembly-instructions" />

Für die Variante Sige1/3/5/7 siehe die [ArmSoM Montagevideo](https://www.youtube.com/watch?v=azB0MyI7scE).

<span id="documents" />

<span id="doc-section-4" />

## 5. Mechanische Zeichnungen {#drawings}

| Variante | Dokument | Verfügbarkeit |
| --- | --- | --- |
| AIM7 | ArmSoM-AIM7 Kühlkörper | [Google Drive](https://drive.google.com/drive/u/0/folders/1sO1_SrbboHyNxpYsITvem3Aa-vut6lm5) |
| CM5/CM7S | ArmSoM-CM5 / ArmSoM-CM7S Kühlkörper | [Google Drive](https://drive.google.com/drive/u/0/folders/1sO1_SrbboHyNxpYsITvem3Aa-vut6lm5) |
| Sige6 | ArmSoM-Sige6 Kühlkörper | [Google Drive](https://drive.google.com/drive/u/0/folders/1sO1_SrbboHyNxpYsITvem3Aa-vut6lm5) |
| Sige1/3/5/7 | [Laden Sie die mechanische Zeichnung herunter](https://drive.google.com/file/d/1DQ92d9owV1JzpOhPE3L9g2yUZR8_7SDt/view?usp=drive_link) | Google Drive |

Die mechanischen Dokumente AIM7, CM5/CM7S und Sige6 teilen sich einen Google Drive-Ordner. Wählen Sie die Zeichnung für Ihr Platinenmodell aus.

<span id="doc-section-6" />

## 6. Produktzertifikate {#product-certificates}

Die untenstehende Zertifikatsdokumentation gilt für die Variante Sige1/3/5/7.

### 6.1 CE/FCC/RoHS {#ce--fcc--rohs}

<figure className="armsom-doc-figure">
  <a href="/img/accessories/sige-cooling-ce-fc-rohs.webp" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/sige-cooling-ce-fc-rohs.webp')} alt="sige-cooling-ce-fc-rohs" /></a>
  <figcaption>Sige1/3/5/7 · CE / FCC / RoHS</figcaption>
</figure>

## 7. Einkauf und Anfragen {#purchase}

<span id="purchase-samples" />

Die **Variante Sige1/3/5/7** ist in den folgenden Geschäften erhältlich. Bestätigen Sie bei der Bestellung das Platinenmodell und das passende Wärmeleitpad.

| Speichern | Produktlink |
| --- | --- |
| ArmSoM Online-Shop | [Sige Aktivkühlungsset](https://www.armsom.org/product-page/sige-active-cooling-kit) |
| ArmSoM AliExpress-Shop | [Kaufen Sie das Kühlset](https://aliexpress.com/item/3256807357737339.html) |
| ArmSoM Taobao-Laden | [Kaufen Sie das Kühlset](https://item.taobao.com/item.htm?id=824930133991) |

Für **Varianten AIM7, CM5/CM7S und Sige6**, Muster, passende Wärmeleitpads und Befestigungselemente, Großbestellungen, OEM/ODM oder mechanische Dokumentation, Kontakt [sales@armsom.org](mailto:sales@armsom.org). Geben Sie das Platinenmodell, die Trägerplatine, das Gehäuse und die Menge an, damit die passende Konfiguration bestätigt werden kann.
