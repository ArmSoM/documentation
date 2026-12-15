---
description: "Saiba como tirar dúvidas sobre a documentação da ArmSoM, relatar erros, sugerir alterações e resolver problemas de inicialização da Sige7."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "FAQ"]
image: /img/armsom-social-card.png
sidebar_label: "Perguntas frequentes"
slug: /armsom-faqs
sidebar_position: 19
---

import '@site/src/components/CategoryDocCards/overview.css';

# Perguntas frequentes {#faq}

Escolha um assunto para consultar as respostas e os canais de contato.

## Uso da documentação e sugestões {#documentation-feedback}

<details className="armsom-directory-faq" open>
<summary>Onde posso tirar dúvidas sobre a documentação?</summary>

Procure discussões relacionadas no [fórum da ArmSoM](http://forum.armsom.org/). Ao publicar, informe o modelo da placa, a versão do sistema, os passos para reproduzir o problema e as mensagens de erro. A equipe de suporte técnico responde às perguntas no fórum todos os dias.

</details>

<details className="armsom-directory-faq">
<summary>Como relato um erro na documentação?</summary>

Abra uma ocorrência em [GitHub Issues](https://github.com/ArmSoM/documentation/issues) no repositório da documentação. Inclua o link da página, o trecho com o erro e a correção sugerida.

</details>

<details className="armsom-directory-faq">
<summary>Como posso sugerir um assunto ou contribuir com a documentação?</summary>

Envie um e-mail para [fae@armsom.org](mailto:fae@armsom.org) indicando o assunto que gostaria de incluir ou a seção que gostaria de melhorar. Você também pode solicitar a participação na equipe de documentação pelo mesmo endereço.

</details>

## Inicialização da Sige7 {#sige7-faq}

<details className="armsom-directory-faq">
<summary>O que fazer se a Sige7 não inicializar ou reiniciar continuamente?</summary>

A ArmSoM-Sige7 pode negociar tensões de 9 V, 12 V, 15 V ou 20 V via USB PD. O sistema consome cerca de 30 W, incluindo Wi-Fi, SSD e periféricos USB.

Quando o driver do kernel controla a negociação PD, ela só começa na etapa de inicialização do kernel. Em algumas fontes de alimentação, o tempo de espera se esgota antes dessa etapa. A fonte corta a alimentação e a placa pode reiniciar continuamente.

Experimente uma das opções a seguir.

- Use uma fonte de alimentação USB-C de 12 V sem PD.
- Use um firmware do Armbian que faça a negociação PD no carregador de inicialização U-Boot. Consulte o [patch do U-Boot](https://github.com/armbian/build/blob/31e88922ad2b7a387c30ca9fbda618306dbd638b/patch/u-boot/legacy/u-boot-radxa-rk35xx/board_armsom-sige7/add-u-boot-pd-negotiation-support.patch#L4).
- Inicialize pela eMMC ou use um cartão SD mais rápido.

</details>
