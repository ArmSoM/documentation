---
description: "Documentation technique officielle de ArmSoM pour FAQ. Retrouvez les spécifications du produit, les étapes de configuration, les instructions d’utilisation et les références pour le développement embarqué."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "FAQ"]
image: /img/armsom-social-card.png
sidebar_label: "FAQ"
slug: /armsom-faqs
sidebar_position: 19
---

# FAQ {#faq}

Q1 : Que dois-je faire si j'ai des questions en utilisant le document?

> A1: Vous pouvez partager vos questions en [Communauté ArmSoM](http://forum.armsom.org/), et les ingénieurs de soutien technique répondront à eux sur le forum chaque jour.

Q2 : Que dois-je faire si je trouve une erreur dans le document?

> A2: Vous pouvez utiliser Github pour soumettre des questions

Q3 : Que faire si vous voulez faire des suggestions pour le document ou ajouter un nouveau contenu au document?

> A3: Vous pouvez utiliser l'adresse e-mail pour contacter fae@armsom.org de demander à devenir un contributeur de document. Votre enthousiasme sera notre motivation inébranlable


## Sige7-FAQ {#sige7-faq}

Q1 : Mon ArmSoM-Sige7 ne peut pas démarrer / est coincé dans une boucle de démarrage infinie.

Le ArmSoM-Sige7 prend en charge la négociation de puissance PD USB pour des exigences de tension plus élevées, telles que 9V, 12V, 15V et 20V, pour répondre aux exigences de charge totale du système (environ 30W, y compris le WiFi, SSD, périphériques USB, etc.). Actuellement, la négociation PD est mise en œuvre dans le pilote du noyau, et nous devons démarrer au noyau pour commencer la négociation. Cependant, certaines alimentations peuvent ne pas être patientes en attendant que le ArmSoM-Sige7 négocie et coupera l'alimentation lorsqu'un délai d'arrêt se produit, ce qui conduira à une boucle de démarrage infinie. Nous vous proposons les suggestions suivantes:

- Utilisez une alimentation 12V USB-C sans protocole PD.
- Utilisez le firmware Armbian, qui a porté la négociation PD au chargeur de démarrage (u-boot) [patch](https://github.com/armbian/build/blob/31e88922ad2b7a387c30ca9fbda618306dbd638b/patch/u-boot/legacy/u-boot-radxa-rk35xx/board_armsom-sige7/add-u-boot-pd-negotiation-support.patch#L4).
- Démarrez depuis eMMC ou utilisez une carte SD plus rapide.
