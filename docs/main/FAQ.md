---
description: "Find help with ArmSoM documentation, report errors, suggest changes and troubleshoot Sige7 boot issues."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "FAQ"]
image: /img/armsom-social-card.png
sidebar_label: "FAQs"
slug: /armsom-faqs
sidebar_position: 19
---

import '@site/src/components/CategoryDocCards/overview.css';

# Frequently asked questions {#faq}

Choose a topic to find answers or share feedback.

## Using the documentation and sharing feedback {#documentation-feedback}

<details className="armsom-directory-faq" open>
<summary>Where can I ask a question about the documentation?</summary>

Search the [ArmSoM community forum](http://forum.armsom.org/) for related discussions. When posting, include your board model, system version, steps to reproduce the issue and any error messages. Our support engineers answer questions on the forum daily.

</details>

<details className="armsom-directory-faq">
<summary>How do I report a documentation error?</summary>

Open an issue in the documentation repository on [GitHub](https://github.com/ArmSoM/documentation/issues). Include the page URL, the section with the error and your suggested correction.

</details>

<details className="armsom-directory-faq">
<summary>How can I suggest a new topic or contribute?</summary>

Email [fae@armsom.org](mailto:fae@armsom.org) with your proposed topic or the section you would like to improve. You can also use this address to apply to become a contributor.

</details>

## Sige7 boot issues {#sige7-faq}

<details className="armsom-directory-faq">
<summary>What if my Sige7 won’t start or keeps restarting?</summary>

The ArmSoM-Sige7 can negotiate 9 V, 12 V, 15 V or 20 V over USB PD. The system draws about 30 W including Wi-Fi, an SSD and USB peripherals.

When the kernel driver handles PD negotiation, the board must reach the kernel before negotiation can begin. Some power supplies time out and cut power before then, causing a boot loop.

Try one of these options.

- Use a 12 V USB-C power supply without PD.
- Use Armbian firmware that handles PD negotiation in the U-Boot bootloader. See the [U-Boot patch](https://github.com/armbian/build/blob/31e88922ad2b7a387c30ca9fbda618306dbd638b/patch/u-boot/legacy/u-boot-radxa-rk35xx/board_armsom-sige7/add-u-boot-pd-negotiation-support.patch#L4).
- Boot from eMMC or use a faster SD card.

</details>
