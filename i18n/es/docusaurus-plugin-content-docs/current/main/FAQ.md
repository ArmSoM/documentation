---
description: "Cómo consultar dudas sobre la documentación de ArmSoM, comunicar errores, proponer cambios y resolver problemas de arranque de la Sige7."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "FAQ"]
image: /img/armsom-social-card.png
sidebar_label: "Preguntas frecuentes"
slug: /armsom-faqs
sidebar_position: 19
---

import '@site/src/components/CategoryDocCards/overview.css';

# Preguntas frecuentes {#faq}

Elige un tema para consultar las respuestas y las vías de contacto.

## Uso de la documentación y comentarios {#documentation-feedback}

<details className="armsom-directory-faq" open>
<summary>¿Dónde puedo hacer preguntas sobre la documentación?</summary>

Busca conversaciones relacionadas en el [foro de ArmSoM](http://forum.armsom.org/). Al publicar, indica el modelo de placa, la versión del sistema, los pasos para reproducir el problema y los mensajes de error. El equipo de soporte técnico responde a las preguntas del foro a diario.

</details>

<details className="armsom-directory-faq">
<summary>¿Cómo comunico un error en la documentación?</summary>

Abre una incidencia en [GitHub Issues](https://github.com/ArmSoM/documentation/issues) en el repositorio de documentación. Incluye el enlace a la página, la sección afectada y la corrección que propones.

</details>

<details className="armsom-directory-faq">
<summary>¿Cómo puedo proponer un tema o colaborar en la redacción?</summary>

Escribe a [fae@armsom.org](mailto:fae@armsom.org) e indica el tema que te interesa o la sección que quieres mejorar. También puedes solicitar colaborar en la documentación a través de esa dirección.

</details>

## Problemas de arranque de la Sige7 {#sige7-faq}

<details className="armsom-directory-faq">
<summary>¿Qué hago si mi Sige7 no arranca o se reinicia continuamente?</summary>

La ArmSoM-Sige7 puede negociar tensiones de 9 V, 12 V, 15 V o 20 V mediante USB PD. El sistema consume unos 30 W con el Wi-Fi, la unidad SSD y los periféricos USB.

Cuando el controlador del núcleo se encarga de la negociación PD, esta solo puede empezar una vez iniciado el núcleo. Algunas fuentes de alimentación agotan el tiempo de espera y cortan el suministro antes de ese momento, lo que puede provocar un bucle de reinicios.

Prueba alguna de estas opciones.

- Usa una fuente de alimentación USB-C de 12 V sin PD.
- Usa un firmware de Armbian que negocie la alimentación PD desde el gestor de arranque U-Boot. Consulta el [parche de U-Boot](https://github.com/armbian/build/blob/31e88922ad2b7a387c30ca9fbda618306dbd638b/patch/u-boot/legacy/u-boot-radxa-rk35xx/board_armsom-sige7/add-u-boot-pd-negotiation-support.patch#L4).
- Arranca desde la eMMC o usa una tarjeta SD más rápida.

</details>
