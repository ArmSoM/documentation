---
description: "Offizielle ArmSoM technische Dokumentation für FAQ. Hier finden Sie Produktspezifikationen, Konfigurationsschritte, Nutzungshinweise und Referenzen zur eingebetteten Entwicklung."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "FAQ"]
image: /img/armsom-social-card.png
sidebar_label: "FAQs"
slug: /armsom-faqs
sidebar_position: 19
---

# FAQ {#faq}

F1: Was soll ich tun, wenn ich bei der Verwendung des Dokuments Fragen habe?

> A1: Sie können Ihre Fragen hier teilen [ArmSoM Gemeinschaft](http://forum.armsom.org/), und Techniker des technischen Supports werden sie täglich im Forum beantworten.

F2: Was soll ich tun, wenn ich einen Fehler im Dokument finde?

> A2: Sie können Github verwenden, um Probleme einzureichen

F3: Was ist, wenn Sie Vorschläge für das Dokument machen oder dem Dokument neue Inhalte hinzufügen möchten?

> A3: Sie können die E-Mail-Adresse zur Kontaktaufnahme verwenden fae@armsom.org sich als Dokumentmitarbeiter bewerben. Ihre Begeisterung wird unsere unermüdliche Motivation sein


## Sige7-FAQ {#sige7-faq}

F1: Mein ArmSoM-Sige7 kann nicht booten/hängt in einer Endlos-Boot-Schleife fest.

Der ArmSoM-Sige7 unterstützt USB PD-Stromaushandlung für höhere Spannungsanforderungen, wie 9V, 12V, 15V und 20V, um die Gesamtstromlastanforderungen des Systems zu erfüllen (ca. 30W, einschließlich WLAN, SSD, USB Peripheriegeräte usw.). Derzeit ist die PD-Aushandlung im Kernel-Treiber implementiert und wir müssen den Kernel booten, um die Aushandlung zu starten. Einige Netzteile sind jedoch möglicherweise nicht geduldig, während sie darauf warten, dass ArmSoM-Sige7 ausgehandelt wird, und unterbrechen die Stromversorgung, wenn eine Zeitüberschreitung auftritt, was zu einer Endlos-Boot-Schleife führt. Wir bieten Ihnen folgende Vorschläge:

- Verwenden Sie ein 12V USB-C-Netzteil ohne PD-Protokoll.
- Verwenden Sie die Firmware Armbian, die die PD-Aushandlung auf den Bootloader (U-Boot) portiert hat. [Patch](https://github.com/armbian/build/blob/31e88922ad2b7a387c30ca9fbda618306dbd638b/patch/u-boot/legacy/u-boot-radxa-rk35xx/board_armsom-sige7/add-u-boot-pd-negotiation-support.patch#L4).
- Booten Sie von eMMC oder verwenden Sie eine schnellere SD-Karte.
