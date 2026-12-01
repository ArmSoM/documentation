---
description: "Documentación técnica oficial ArmSoM para preguntas frecuentes. Encuentre especificaciones de productos, pasos de configuración, guías de uso y referencias de desarrollo integradas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "FAQ"]
image: /img/armsom-social-card.png
sidebar_label: "Preguntas frecuentes"
slug: /armsom-faqs
sidebar_position: 19
---

# FAQ {#faq}

P1: ¿Qué debo hacer si tengo preguntas mientras uso el documento?

> A1: Puedes compartir tus preguntas en [ArmSoM Comunidad](http://forum.armsom.org/), y los ingenieros de soporte técnico les responderán en el foro todos los días.

P2: ¿Qué debo hacer si encuentro un error en el documento?

> R2: Puedes usar Github para enviar problemas

P3: ¿Qué sucede si desea proporcionar sugerencias para el documento o desea agregar contenido nuevo al documento?

> A3: Puede utilizar la dirección de correo electrónico para contactar fae@armsom.org para postularse para convertirse en colaborador de documentos. Su entusiasmo será nuestra motivación incansable.


## Sige7-Preguntas frecuentes {#sige7-faq}

P1: Mi ArmSoM-Sige7 no puede arrancar/está atascado en un bucle de arranque infinito.

El ArmSoM-Sige7 admite la negociación de energía de USB PD para requisitos de voltaje más altos, como 9V, 12V, 15V y 20V, para cumplir con los requisitos de carga de energía total del sistema (alrededor de 30W, incluidos WiFi, SSD, USB periféricos, etc.). Actualmente, la negociación de PD está implementada en el controlador del kernel y debemos iniciar el kernel para iniciar la negociación. Sin embargo, es posible que algunas fuentes de alimentación no sean pacientes mientras esperan que ArmSoM-Sige7 negocie y cortarán la energía cuando se agote el tiempo de espera, lo que provocará un bucle de arranque infinito. Ofrecemos las siguientes sugerencias:

- Utilice una fuente de alimentación 12V USB-C sin protocolo PD.
- Utilice el firmware Armbian, que ha portado la negociación de PD al gestor de arranque (u-boot) [parche](https://github.com/armbian/build/blob/31e88922ad2b7a387c30ca9fbda618306dbd638b/patch/u-boot/legacy/u-boot-radxa-rk35xx/board_armsom-sige7/add-u-boot-pd-negotiation-support.patch#L4).
- Arranque desde eMMC o use una tarjeta SD más rápida.
