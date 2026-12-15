---
description: "Poser une question sur la documentation ArmSoM, signaler une erreur, proposer du contenu et résoudre les problèmes de démarrage de la Sige7."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "FAQ"]
image: /img/armsom-social-card.png
sidebar_label: "FAQ"
slug: /armsom-faqs
sidebar_position: 19
---

import '@site/src/components/CategoryDocCards/overview.css';

# Questions fréquentes {#faq}

Choisissez une rubrique pour consulter les réponses et les moyens de nous contacter.

## Utilisation de la documentation et retours {#documentation-feedback}

<details className="armsom-directory-faq" open>
<summary>Où poser une question sur la documentation ?</summary>

Recherchez les discussions sur le [forum ArmSoM](http://forum.armsom.org/). Dans votre message, indiquez le modèle de la carte, la version du système, les étapes pour reproduire le problème et les éventuels messages d’erreur. L’équipe d’assistance répond chaque jour aux questions sur le forum.

</details>

<details className="armsom-directory-faq">
<summary>Comment signaler une erreur dans la documentation ?</summary>

Ouvrez un ticket dans la rubrique [Issues du dépôt GitHub](https://github.com/ArmSoM/documentation/issues) de la documentation. Précisez le lien de la page, le passage concerné et la correction proposée.

</details>

<details className="armsom-directory-faq">
<summary>Comment proposer un sujet ou participer à la rédaction ?</summary>

Écrivez à [fae@armsom.org](mailto:fae@armsom.org) en indiquant le sujet ou la rubrique que vous souhaitez compléter. Vous pouvez également demander à rejoindre l’équipe de rédaction à cette adresse.

</details>

## Démarrage de la Sige7 {#sige7-faq}

<details className="armsom-directory-faq">
<summary>Que faire si ma Sige7 ne démarre pas ou redémarre en boucle ?</summary>

La carte ArmSoM-Sige7 peut négocier une tension de 9 V, 12 V, 15 V ou 20 V via USB PD. Le système consomme environ 30 W avec le Wi-Fi, le SSD et les périphériques USB.

Lorsque le pilote du noyau gère la négociation PD, celle-ci ne peut commencer qu’au démarrage du noyau. Certains blocs d’alimentation coupent le courant avant cette étape si le délai d’attente est dépassé, ce qui peut entraîner des redémarrages en boucle.

Vous pouvez essayer les solutions suivantes.

- Utilisez une alimentation USB-C de 12 V sans PD.
- Utilisez un micrologiciel Armbian qui lance la négociation PD dans le chargeur de démarrage U-Boot. Voir le [correctif U-Boot](https://github.com/armbian/build/blob/31e88922ad2b7a387c30ca9fbda618306dbd638b/patch/u-boot/legacy/u-boot-radxa-rk35xx/board_armsom-sige7/add-u-boot-pd-negotiation-support.patch#L4).
- Démarrez depuis l’eMMC ou utilisez une carte SD plus rapide.

</details>
