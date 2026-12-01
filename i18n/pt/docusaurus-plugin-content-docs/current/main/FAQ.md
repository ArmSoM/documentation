---
description: "Documentação técnica oficial ArmSoM para FAQ. Encontre especificações de produtos, etapas de configuração, orientações de uso e referências de desenvolvimento incorporadas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "FAQ"]
image: /img/armsom-social-card.png
sidebar_label: "Perguntas frequentes"
slug: /armsom-faqs
sidebar_position: 19
---

# FAQ {#faq}

P1: O que devo fazer se tiver dúvidas ao usar o documento?

> A1: Você pode compartilhar suas perguntas em [ArmSoM Comunidade](http://forum.armsom.org/), e os engenheiros de suporte técnico responderão no fórum todos os dias.

P2: O que devo fazer se encontrar um erro no documento?

> A2: Você pode usar o Github para enviar problemas

Q3: E se você quiser fornecer sugestões para o documento ou adicionar novo conteúdo ao documento?

> A3: Você pode usar o endereço de e-mail para entrar em contato fae@armsom.org para se inscrever para se tornar um contribuidor de documentos. Seu entusiasmo será nossa motivação incessante


## Sige7-FAQ {#sige7-faq}

Q1: Meu ArmSoM-Sige7 não consegue inicializar/está preso em um loop de inicialização infinito.

O ArmSoM-Sige7 suporta negociação de energia PD USB para requisitos de tensão mais altos, como 9V, 12V, 15V e 20V, para atender aos requisitos totais de carga de energia do sistema (cerca de 30W, incluindo WiFi, SSD, USB periféricos, etc.). Atualmente, a negociação PD é implementada no driver do kernel e precisamos inicializar o kernel para iniciar a negociação. No entanto, algumas fontes de alimentação podem não ser pacientes enquanto aguardam a negociação do ArmSoM-Sige7 e cortarão a energia quando ocorrer um tempo limite, levando a um loop de inicialização infinito. Oferecemos as seguintes sugestões:

- Use uma fonte de alimentação 12V USB-C sem protocolo PD.
- Use o firmware Armbian, que portou a negociação PD para o bootloader (u-boot) [remendo](https://github.com/armbian/build/blob/31e88922ad2b7a387c30ca9fbda618306dbd638b/patch/u-boot/legacy/u-boot-radxa-rk35xx/board_armsom-sige7/add-u-boot-pd-negotiation-support.patch#L4).
- Inicialize a partir de eMMC ou use um cartão SD mais rápido.
