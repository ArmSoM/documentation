---
description: "Hilfe zur ArmSoM-Dokumentation, zum Melden von Fehlern, zur Mitarbeit und zu Startproblemen beim Sige7."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "FAQ"]
image: /img/armsom-social-card.png
sidebar_label: "FAQs"
slug: /armsom-faqs
sidebar_position: 19
---

import '@site/src/components/CategoryDocCards/overview.css';

# Häufig gestellte Fragen {#faq}

Wählen Sie ein Thema, um Antworten und Kontaktmöglichkeiten zu finden.

## Dokumentation und Feedback {#documentation-feedback}

<details className="armsom-directory-faq" open>
<summary>Wo kann ich Fragen zur Dokumentation stellen?</summary>

Suchen Sie im [ArmSoM-Forum](http://forum.armsom.org/) nach ähnlichen Fragen. Nennen Sie in Ihrem Beitrag das Boardmodell, die Systemversion, die Schritte zum Nachstellen des Problems und etwaige Fehlermeldungen. Unser Supportteam beantwortet täglich Fragen im Forum.

</details>

<details className="armsom-directory-faq">
<summary>Wie melde ich einen Fehler in der Dokumentation?</summary>

Erstellen Sie im Dokumentationsrepository auf [GitHub](https://github.com/ArmSoM/documentation/issues) ein Issue. Geben Sie den Link zur Seite, die betroffene Stelle und Ihren Korrekturvorschlag an.

</details>

<details className="armsom-directory-faq">
<summary>Wie kann ich Themen vorschlagen oder mitarbeiten?</summary>

Schreiben Sie an [fae@armsom.org](mailto:fae@armsom.org) und nennen Sie das gewünschte Thema oder den Abschnitt, den Sie überarbeiten möchten. Über diese Adresse können Sie sich auch für die Mitarbeit an der Dokumentation anmelden.

</details>

## Startprobleme beim Sige7 {#sige7-faq}

<details className="armsom-directory-faq">
<summary>Was kann ich tun, wenn mein Sige7 nicht startet oder ständig neu startet?</summary>

Der ArmSoM-Sige7 kann über USB PD eine Spannung von 9 V, 12 V, 15 V oder 20 V aushandeln. Das System benötigt einschließlich WLAN, SSD und USB-Peripherie etwa 30 W.

Wenn der Kerneltreiber die PD-Aushandlung übernimmt, beginnt sie erst beim Start des Kernels. Einige Netzteile schalten nach einer Zeitüberschreitung schon vorher ab. Dadurch kann das Board in eine Neustartschleife geraten.

Probieren Sie eine der folgenden Möglichkeiten aus.

- Verwenden Sie ein 12-V-USB-C-Netzteil ohne PD.
- Verwenden Sie eine Armbian-Firmware, bei der bereits der Bootloader U-Boot die PD-Aushandlung übernimmt. Siehe [U-Boot-Patch](https://github.com/armbian/build/blob/31e88922ad2b7a387c30ca9fbda618306dbd638b/patch/u-boot/legacy/u-boot-radxa-rk35xx/board_armsom-sige7/add-u-boot-pd-negotiation-support.patch#L4).
- Starten Sie von eMMC oder verwenden Sie eine schnellere SD-Karte.

</details>
