---
sidebar_label: "Página principal"
title: "Centro de desenvolvimento de hardware de código aberto ArmSoM"
description: "Documentação oficial do desenvolvedor ArmSoM para computadores de placa única Rockchip e módulos de sistema. Encontre especificações de produtos, imagens Linux, recursos de hardware e tutoriais de desenvolvimento incorporados."
keywords: [ArmSoM, Rockchip SBC, system on module, RK3588, RK3576, embedded Linux, RKNN]
image: /img/armsom-docs-social-v2.png
sidebar_position: 1
slug: /
---

import useBaseUrl from "@docusaurus/useBaseUrl";

<div className="armsom-design-preview" data-page="home" />

<section class="armsom-hero">
  <div class="armsom-hero__copy">
    <p class="armsom-eyebrow">HARDWARE ABERTO · IA INCORPORADA · ROCKCHIP</p>
    <h1>Crie o próximo produto incorporado com mais rapidez.</h1>
    <p class="armsom-hero__lead">Explore computadores de placa única Rockchip, sistemas em módulos, imagens Linux e documentação prática de engenharia — desde a primeira inicialização até o hardware de produção.</p>
    <div class="armsom-hero__actions">
      <a class="armsom-button armsom-button--primary" href="#choose-your-platform">Escolha uma plataforma <span>→</span></a>
      <a class="armsom-button armsom-button--secondary" href="./getting-start/cloud-disk">Comece a construir</a>
    </div>
    <div class="armsom-proof"><span><strong>6 TOPS</strong> IA de ponta</span><span><strong>8K</strong> multimídia</span><span><strong>Abrir</strong> recursos de hardware</span></div>
  </div>
  <div class="armsom-hero__visual"><img src={useBaseUrl("/img/banana.jpg")} alt="ArmSoM open-source hardware platforms" width="1362" height="451" loading="eager" fetchpriority="high" /></div>
</section>

<nav className="preview-resources" aria-label="Quick resources"><a href="/pt/getting-start/cloud-disk"><strong>Imagens do sistema <span>↗</span></strong><small>Baixe e comece</small></a><a href="/pt/getting-start/flash-img"><strong>Guia piscando <span>↗</span></strong><small>Prepare sua primeira inicialização</small></a><a href="/pt/armsom-faqs"><strong>Suporte técnico <span>↗</span></strong><small>Encontre respostas para perguntas comuns</small></a></nav>


## Escolha sua plataforma {#choose-your-platform}

<p class="armsom-section-lead">Comece pelo resultado que você deseja. Cada plataforma inclui especificações, referências de interface, recursos de software e orientações de configuração.</p>

<div class="armsom-choice-grid">
  <a class="armsom-choice-card" href="./armsom-sige7"><span class="armsom-choice-card__icon">✦</span><small>ALTO DESEMPENHO</small><h3>Sige7 · RK3588</h3><p>Edge AI, multimídia 8K, NAS e Linux de alto desempenho.</p><strong>6 TOPS · duplo 2.5GbE →</strong></a>
  <a class="armsom-choice-card" href="./armsom-sige5"><span class="armsom-choice-card__icon">◈</span><small>IA EQUILIBRADA</small><h3>Sige5 · RK3576</h3><p>Uma plataforma prática para IA, redes e protótipos rápidos.</p><strong>6 TOPS · WiFi 6 →</strong></a>
  <a class="armsom-choice-card" href="./armsom-cm5"><span class="armsom-choice-card__icon">▣</span><small>HARDWARE PERSONALIZADO</small><h3>CM5 · RK3576</h3><p>Módulo de computação e design de placa transportadora para produtos de produção.</p><strong>SoM · design de operadora →</strong></a>
  <a class="armsom-choice-card" href="./armsom-forge1"><span class="armsom-choice-card__icon">⌁</span><small>CONTROLE INDUSTRIAL</small><h3>Forge1 · RK3506J</h3><p>IHM industrial, gateways e sistemas de controle de longa duração.</p><strong>Nível industrial →</strong></a>
</div>

<div class="armsom-paths"><a href="#product-series"><strong>Qual família ArmSoM se adapta ao seu projeto?</strong><span>Compare séries e opções de integração →</span></a><a href="#product-catalog-table"><strong>Precisa de uma comparação completa?</strong><span>Navegue pelo catálogo de produtos →</span></a></div>

## Comparação de séries de produtos {#product-series}

Escolha primeiro sua abordagem de desenvolvimento e depois a computação e a conectividade. Compare abaixo computadores de placa única, módulos de computação e plataformas industriais.

| Família | Fator de forma | Principais características | Necessidades típicas |
| --- | --- | --- | --- |
| **Sige** | Computador de placa única (SBC) | Computação e interfaces periféricas comuns em uma placa | Aprendizagem, protótipos rápidos, redes, multimídia e IA de ponta |
| **CM** | Módulo de computação placa a placa | Módulo compacto com suporte para interfaces e dimensões personalizadas | Terminais incorporados, hardware personalizado e dispositivos de produção |
| **AIM** | Módulo de computação baseado em soquete | O soquete do módulo se conecta a um suporte; orientado para IA e multimídia, com recursos que variam de acordo com o modelo | Sistemas modulares, terminais inteligentes e visão mecânica |
| **LM** | Módulo de computação LGA soldado | Soldado em um suporte para um design de hardware fixo | Integração profunda e dispositivos de produção incorporados |
| **Forge** | Placa de desenvolvimento de controle industrial | Foco em comunicação industrial, controle e IHM | Gateways industriais, IHM e aquisição de dados |

Estas são prioridades de seleção, não casos de uso exclusivos. Verifique o modelo específico e a revisão de hardware para classificações de temperatura, contagens de interface e suporte de software.


<details>
<summary>Escolhendo entre CM, AIM e LM</summary>

Todos os três fornecem as principais funções de computação. As principais diferenças são **como eles se conectam a uma operadora e como o dispositivo final é fabricado e mantido**.

| Consideração | CM | AIM | LM |
| --- | --- | --- | --- |
| Conexão | Conectores placa a placa | Soquete do módulo; AIM7 usa SO-DIMM de 260 pinos | Soldagem LGA; LM7 usa pinos 506 |
| Prioridade de integração | Dimensões compactas e transportadores personalizados | Módulo removível com retenção mecânica | Integração soldada em um design fixo |
| Substituição | Remova com energia desligada; conta para montagem de hardware | Remova com energia desligada; conta para soquete e retenção | Requer retrabalho de solda |
| Exemplos | [CM1](./armsom-cm1), [CM3](./armsom-cm3), [CM5](./armsom-cm5), [CM7S](./armsom-cm7s) | [AIM3](./armsom-aim3), [AIM5](./armsom-aim5), [AIM7](./armsom-aim7) | [LM7](./armsom-lm7) |

:::note
 Verifique a compatibilidade
Um formato de conector correspondente não garante intercambialidade. Verifique as atribuições dos pinos, os requisitos de energia, as dimensões, a multiplexação de interface e o suporte de software antes de substituir um módulo ou usar um suporte de terceiros. A capacidade da IA ​​também depende do modelo, não apenas do sobrenome.

:::

</details>

<details>
<summary>Módulos, operadoras e kits de desenvolvimento</summary>

- **Módulo de computação**: integra as funções de processador, memória e armazenamento, dependendo do modelo e configuração.
- **Placa transportadora**: fornece fornecimento de energia, interrupção de interface e conexões periféricas.
- **Plataforma ou kit de desenvolvimento**: combina módulo e suporte para avaliação, desenvolvimento de software e prototipagem. Confirme quais peças estão incluídas no pedido.

| Módulo | Plataforma de desenvolvimento correspondente | Objetivo |
| --- | --- | --- |
| [CM1](./armsom-cm1) | [CM1-IO](./armsom-cm1#cm1-io-hardware-interface) | Controle industrial e avaliação de interface |
| [CM5](./armsom-cm5) | [CM5-IO](./armsom-cm5#cm5-io) | Referência de desenvolvimento incorporado e design de operadora |
| [AIM7](./armsom-aim7) | [AIM-IO](./armsom-aim7#aim-io) | Avaliação de IA, multimídia e periféricos |
| [LM7](./armsom-lm7) | [W3](./armsom-w3) | Plataforma de desenvolvimento baseada em LM7 |

**W3 é uma plataforma de desenvolvimento baseada em LM7. Uma operadora IO não é outro nível de desempenho computacional.** Após a avaliação, você pode projetar uma transportadora dedicada para o seu produto.

</details>

<details>
<summary>Escolhendo dentro da família Sige</summary>

| Modelo | Processador | Prioridade de seleção |
| --- | --- | --- |
| [Sige1](./armsom-sige1) | Rockchip RK3528 | Linux de nível básico, rede básica e aplicativos leves |
| [Sige3](./armsom-sige3) | Rockchip RK3568B2 | Desenvolvimento embarcado geral, redes e expansão periférica |
| [Sige5](./armsom-sige5) | Rockchip RK3576 | Computação geral e IA de ponta com um NPU 6 TOPS |
| [Sige6](./armsom-sige6) | Allwinner A733 | Uma plataforma Allwinner, selecionada tendo em mente o seu ecossistema de software |
| [Sige7S](./armsom-sige7s) | Rockchip RK3588S | Computação de alto desempenho e IA em formato compacto |
| [Sige7](./armsom-sige7) | Rockchip RK3588 | Desempenho e expansão de alta velocidade, incluindo armazenamento duplo de 2.5GbE e PCIe 3.0 |

**Os números dos modelos não são uma classificação de desempenho entre plataformas.** Sige6 usa silício Allwinner e não é simplesmente um nível de desempenho entre Sige5 e Sige7. Compare dimensões, rede e expansão ao escolher entre Sige7S e Sige7. TOPS descreve computação teórica com uma precisão especificada; o desempenho real da IA ​​depende do modelo, dos operadores suportados, da memória e da implantação.

</details>

<details>
<summary>Aplicações industriais e especializadas</summary>

- **[Forge1](./armsom-forge1)**: Plataforma baseada em RK3506J para IHM, gateways industriais e terminais de controle. Inclui interfaces RS485 e CAN; sua documentação especifica uma faixa operacional de −40°C a 85°C.
- **[P2pro](./armsom-p2pro)**: plataforma baseada em RK3308 focada em interfaces de áudio, voz e aplicações IoT.
- **[KVM](./armsom-kvm)**: projetado para acesso por teclado, mouse e vídeo baseado em rede e gerenciamento remoto de equipamentos.

</details>

<details>
<summary>Comece com seus requisitos</summary>

1. **Coloque um aplicativo em execução rapidamente**: comece com Sige; considere Forge ou KVM para controle industrial ou gerenciamento remoto.
2. **Personalize dimensões, interfaces e gabinete**: escolha CM, AIM ou LM e avalie uma operadora correspondente.
3. **Definir necessidades de computação**: verifique CPU, memória, suporte ao modelo AI e processamento de vídeo.
4. **Verifique a conectividade física**: verifique velocidades Ethernet, contagens de USB, câmeras, displays, PCIe e interfaces industriais.
5. **Revise os requisitos de produção**: confirme imagens do sistema, drivers, energia, resfriamento, temperatura, projeto mecânico e configurações disponíveis.

</details>

## ArmSoM Roteiro da plataforma {#armsom-platform-roadmap}

<figure className="armsom-roadmap">
  <a href="/img/armsom-platform-roadmap.png" target="_blank" rel="noopener noreferrer">
    <img src={useBaseUrl("/img/armsom-platform-roadmap.png")} alt="ArmSoM Platform Roadmap" width="1373" height="676" loading="lazy" />
  </a>
  <figcaption><a href="/img/armsom-platform-roadmap.png" target="_blank" rel="noopener noreferrer">Veja o roteiro em resolução total ↗</a></figcaption>
</figure>

## ArmSoM Visão geral do produto   {#armsom-product-overview}

### Computadores de placa única série Sige {#sige-series-single-board-computers}

**Inicie o desenvolvimento de software e a avaliação de aplicativos em uma placa.** Sige integra processador, memória e interfaces periféricas comuns para desenvolvedores que desejam inicializar um sistema, conectar hardware e executar aplicativos rapidamente.

- **Aprendizagem e prototipagem**: Linux desenvolvimento, educação em programação, sensores e avaliação de aplicações.
- **Rede e multimídia**: escolha interfaces Ethernet, de armazenamento e de exibição para gateways, servidores domésticos ou sinalização digital.
- **IA de borda**: selecione um modelo equipado com NPU para sua carga de trabalho e verifique o suporte do operador e as ferramentas de implantação.

Sige1 e Sige3 cobrem o desenvolvimento integrado básico e geral. Sige5 combina computação geral com IA, enquanto Sige6 oferece a plataforma Allwinner A733. Sige7S enfatiza dimensões compactas; Sige7 oferece mais rede de alta velocidade e expansão de armazenamento.

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-Sige1](/armsom-sige1)<br/>Rockchip RK3528 | [ArmSoM-Sige3](/armsom-sige3)<br/>Rockchip RK3568B2 | [ArmSoM-Sige5](/armsom-sige5)<br/>Rockchip RK3576 |
| --- | --- | --- |
| ![ArmSoM Sige1](/img/sige/armsom-sige1.png) | ![ArmSoM Sige3](/img/sige/armsom-sige3.png) | ![ArmSoM Sige5](/img/sige/armsom-sige5.png) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-Sige6](/armsom-sige6)<br/>Allwinner A733 | [ArmSoM-Sige7](/armsom-sige7)<br/>Rockchip RK3588 | [ArmSoM-Sige7S](/armsom-sige7s)<br/>Rockchip RK3588S |
| --- | --- | --- |
| ![ArmSoM Sige6](/img/sige/armsom-sige6.png) | ![ArmSoM Sige7](/img/sige/armsom-sige7.png) | ![ArmSoM Sige7S](/img/sige/armsom-sige7s.png) |

</div>

<details>
    <summary>
       Comparação de especificações para Sige7s/7/6/5/3/1
    </summary>

|        | Sige7s |Sige7  | Sige6 |  Sige5 | Sige3 |Sige1 |
| --------- | --- | --- |--- | --- |  --- | --- |
| Processo SoC | 8nm | 8nm | 12nm | 8nm | 22nm | 28nm |  
| CPU | Rockchip RK3588s <br/> Cortex-A76 x4 @ 2.4GHz e Cortex-A55 x4 @ 1.8GHz |  Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz e Cortex-A55 x4 @1.8GHz | Allwinner A733 <br/> Cortex-A76 x2 @ 2.0GHz e Cortex-A55 x6 @ 1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz e Cortex-A53 x4 @1.8GHz  | Rockchip RK3568B2 <br/> Cortex-A55 x4 até 2.0GHz | Rockchip RK3528 <br/> Cortex-A53 x4 até 2.0GHz | 
| GPU | ARM Mali-G610 MP4 |  ARM Mali-G610 MP4  | Imaginação BXM-4-64 MC1 |GPU ARM Mali G52 MC3 | Armar Mali‑G52‑2EE | GPU ARM Mali-450 |
| NPU | 6 TOPS@INT8(3 Núcleo NPU) | 6TOPS@INT8(3 Núcleo NPU)  | 3 TOPS |6TOPS@INT8(2 Núcleo NPU) | 1TOP@INT8 | - |
| RAM |  2GB/4GB/8GB/16GB/32GB 64 bits LPDDR4x | 4GB/8GB/16GB/32GB 64 bits LPDDR4x | 2GB/4GB/6GB/8GB/12GB/16GB LPDDR5 | 4/8/16GB 32 bits LPDDR4x | 2/4GB 32 bits LPDDR4x |  2/4GB 32 bits LPDDR4x|
| eMMC| 32GB/64GB/128GB eMMC | 64GB/128GB eMMC | 32GB/64GB/128GB eMMC | 32/128GB eMMC| 32GB eMMC | 8 eMMC |
| Cartão TF | Slot Molex, versão de especificação 2.x/3.x/4.x(SDSC/SDHC/SDXC) |  sim| sim| Sim| Sim |   Sim|
| Saída | 1x HDMI 2.1, suporta 8K@60fps <br/> 1x MIPI DSI até 1280×800 <br/> 1x DP 1.4 até 4K@60fps |  1x HDMI 2.1, suporta 8K@60fps <br/> 1x MIPI DSI até 4K@60fps <br/> 1x DP 1.4 até 8K@30fps | 1x HDMI 2.0, suporta 4K@60fps <br/> 1x MIPI DSI, até 4K@60fps <br/> | 1x HDMI 2.1, suporta 4K@120fps <br/> 1x MIPI DSI, até 2K@60fps <br/>  1x DP1.4, até 4K@120fps | 1x MIPI DSI até 2K@60fps <br/> 1x HDMI OUT2.0, suporta 4K@60fps |  1x HDMI OUT2.0b, suporta 4K@60fps|
| Decodificador | 8K@60fpsH.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8| 8K@60fpsH.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fpsAV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8| H.265/VP9/AVS2 4K@60fps <br/> H.264 4K@30fps | H.264, H.265, VP9, AV1 e AVS2 até 8K@30fps ou 4K@120fps | 4Kp60 H.265/H.264/VP9 | H.265, H.264, AVS2 4K@60fps |
| Codificador | 8K@30fps H.265 / H.264 |  8K@30fps H.265 / H.264| 4K@30fps H264/H265  |H.264 e H.265 até 4K@60fps| 1080P60 H.264/H.265 | H.264 e H.265 até to1080@60fps|
| Wi-Fi | Módulo AIC8800 Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax | Módulo Wi-Fi 6 AP6275P <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO com RSDB |  Módulo AIC8800 Wi-Fi 6 <br/> 802.11a/b/g/n/ac/ax |Módulo Wi-Fi SYN43752 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO com RSDB |   Módulo Wi-Fi SYN43752 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO com RSDBs | Módulo Wi-Fi SYN43752 6 <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO com RSDBs|
| PCIE | - | PCIe 3.0 4-pistas <br/> M.2 Chave M 2280 NVMe SSD compatível | PCIe 3.0 2-pistas <br/> M.2 Chave M 2280 NVMe SSD compatível | PCIe 2.1 1-pistas <br/> M.2 Chave M 2280 NVMe SSD compatível | PCIe 3.0 2-pistas <br/> M.2 Chave M 2280 NVMe SSD compatível |  -  |
| Ethernet |  1x Gigabit Ethernet | 2x 2.5G Ethernet |  1x Gigabit Ethernet |  2x Gigabit Ethernet| Ethernet Gigabit e Ethernet 2.5G| Ethernet Gigabit e Ethernet 2.5G|
| USB Anfitrião |  2x USB 3.0 & 2x USB 2.0 | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 3x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 1x USB 3.0 & 1x USB 2.0  | 2x USB 2.0|
| USB-C |  1x USB-C Conector de alimentação | 1x USB-C Conector de alimentação e 1x USB Tipo-C 3.0（DP1.4/OTG） | 1x USB-C (Alimentação/OTG) | 1x USB-C Conector de alimentação e 1x USB Tipo-C 3.0（DP1.4/OTG）| 1x USB-C Conector de alimentação e 1x USB3.0 OTG |  1x USB-C Conector de alimentação e 1x USB2.0 OTG|
| MIPI CSI/DSI | 1x 2-pista MIPI CSI <br/> 1x 2-pista MIPI DSI | 2x 4-pista MIPI CSI <br/> 1x 4-pista MIPI DSI | 1x 4-pista e 1x 2-pista MIPI CSI <br/> 1x 4-pista MIPI DSI | 2x 4-pista MIPI CSI <br/> 1x 4-pista MIPI DSI | 1x 4-pista MIPI CSI <br/> 1x 4-pista MIPI DSI  |  -  |
| 40-PIN Cabeçalho|  sim | sim |  sim |sim | sim | sim |
| LEDs | 2x LEDs | 2x LEDs | 2x LEDs | 2x LEDs |2x LEDs |  2x LEDs|
|Dimensões da placa|  85 mm × 56 mm × 17 mm | 92mm × 62mm x 14.6mm | 89mm x 56mm x 21.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm |

</details>

### Sistema em Módulo e Placas Transportadoras {#system-on-module-and-carrier-boards}

**Crie interfaces personalizadas em torno de um módulo de computação estabelecido.** O módulo fornece as funções principais de processador, memória e armazenamento; o portador fornece energia e conexões periféricas. Avalie aplicações em uma plataforma de desenvolvimento correspondente e, em seguida, projete um suporte dedicado para suas dimensões, conectores e requisitos de montagem.

- **CM / Conexão placa a placa compacta**: para terminais personalizados e dispositivos embarcados, com opções CM1, CM3, CM5 e CM7S para diferentes necessidades de computação.
- **Módulos baseados em AIM/Socket**: para dispositivos inteligentes modulares, aplicações de IA e multimídia, com plataformas incluindo AIM3, AIM5 e AIM7.
- **Integração LM / LGA soldada**: representado por LM7, para projetos de módulos fixos com processos adequados de montagem, teste e retrabalho.

CM5-IO, AIM-IO e o W3 baseado em LM7 fornecem plataformas correspondentes de desenvolvimento e avaliação de interface. Verifique as atribuições específicas do módulo e dos pinos da portadora, os requisitos de energia e o suporte de software antes de emparelhá-los.

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-CM5](/armsom-cm5)<br/>Rockchip RK3576 | [ArmSoM-CM7S](/armsom-cm7s)<br/>Rockchip RK3588S | [ArmSoM-AIM5](/armsom-aim5)<br/>Rockchip RK3576 |
| --- | --- | --- |
| ![ArmSoM-CM5](/img/cm/armsom-cm5.png) | ![ArmSoM-CM7S](/img/cm/armsom-cm7s.png) | ![ArmSoM-AIM5](/img/aim/armsom-aim5.png) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-AIM7](/armsom-aim7)<br/>Rockchip RK3588 | [ArmSoM-LM7](/armsom-lm7)<br/>Rockchip RK3588 | [CM7S + CM7S-IO](/armsom-cm7s)<br/>Rockchip RK3588S |
| --- | --- | --- |
| ![ArmSoM-AIM7](/img/aim/armsom-aim7.png) | ![ArmSoM-LM7](/img/lm/armsom-lm7.png) | ![CM7S + CM7S-IO](/img/cm/cm7s-with-carrier.png) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM-CM5-IO](/armsom-cm5#cm5-io)<br/>CM5 Kit do fabricante | [ArmSoM-AIM-IO](/armsom-aim7#aim-io)<br/>Kit AIM Maker | [ArmSoM-W3](/armsom-w3)<br/>LM7 Kit do fabricante |
| --- | --- | --- |
| ![ArmSoM-CM5-IO](/img/cm/armsom-cm5-io.png) | ![ArmSoM-AIM-IO](/img/aim/armsom-aim-io.png) | ![ArmSoM-W3](/img/lm/armsom-w3.png) |

</div>

#### Módulos de controle industrial {#industrial-control-modules}

[CM1](/armsom-cm1) usa RK3506J para IHM, controle de equipamentos e comunicação industrial. Usar [CM1-IO](/armsom-cm1#cm1-io-hardware-interface) para avaliação de interface e, em seguida, desenvolva um suporte dedicado ao integrar o módulo em seu próprio equipamento.

<div class="armsom-product-gallery armsom-product-gallery--2">

| [ArmSoM-CM1](/armsom-cm1)<br/>RK3506J módulo de computação | [ArmSoM-CM1-IO](/armsom-cm1#cm1-io-hardware-interface)<br/>Operadora mostrada com CM1 |
| --- | --- |
| ![ArmSoM CM1 front and back](/img/cm/armsom-cm1-front&back1.jpg) | ![ArmSoM CM1-IO with CM1](/img/cm/armsom-cm1-io.png) |

</div>

### Placas de desenvolvimento industrial da série Forge {#forge-series-industrial-development-boards}

**Desenvolva em torno de conectividade, controle e IHM de equipamentos.** Forge tem como alvo gateways industriais, interfaces de operação e aquisição de dados. Escolha com base nas interfaces de comunicação, temperatura operacional e suporte de software para seu sistema de destino.

[Forge1](/armsom-forge1) usa RK3506J e fornece interfaces de comunicação industrial, incluindo RS485 e CAN. Sua documentação especifica uma faixa operacional de −40°C a 85°C. Use-o para avaliar protocolos de dispositivos, exibir interação e controlar aplicativos; considere o módulo CM1 na mesma plataforma de processador quando um formato de hardware personalizado for necessário.

<div class="armsom-product-gallery armsom-product-gallery--1">

| [ArmSoM-Forge1](/armsom-forge1) |
|---------|  
|![armsom-forge1](/img/forge/armsom-forge1.png)|

</div>


### Acessórios {#accessories}

**Complete sua plataforma com displays, câmeras, armazenamento, refrigeração e gabinetes.** Selecione acessórios para a placa e aplicação para construir um protótipo prático.

Verifique as placas suportadas, as atribuições dos pinos, os cabos, a alimentação e os drivers antes de conectar os acessórios. Um cabeçalho de 40 pinos correspondente não garante compatibilidade com todos os periféricos.

<div class="armsom-accessory-pairs">

<div class="armsom-product-gallery">

| [ArmSoM Tela 10 HD](/armsom-display-10-hd) | [ArmSoM Tela 7 HD](/armsom-display-7-hd) |
| --- | --- |
| ![ArmSoM Display 10 HD](/img/accessories/armsom-display-10hd.png) | ![ArmSoM Display 7 HD](/img/accessories/armsom-display-7hd.png) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--cameras">

| [ArmSoM Módulo de câmera 1](/armsom-camera-module1) | [ArmSoM Módulo de câmera 2](/armsom-camera-module2) |
| --- | --- |
| ![ArmSoM Módulo de câmera 1](/img/accessories/camera-module1-front.webp) | ![ArmSoM Módulo de câmera 2](/img/accessories/camera-module2-views.webp) |

</div>

</div>

<div class="armsom-product-gallery armsom-product-gallery--3">

| [ArmSoM Kit de resfriamento ativo](/sige-active-cooling-kit) | [Estojo DIY Sige 1](/sige-diy-case1) | [64GB eMMC Módulo](/armsom-emmc-module)<br/>Por Sige7S |
| --- | --- | --- |
| ![ArmSoM Active Cooling Kit](/img/accessories/sige-active-cooling-fan-real.png) | ![Sige DIY Case 1](/img/accessories/sige-diy-case.png) | ![ArmSoM eMMC Module](/img/accessories/armsom-emmc-module-optimized.webp) |

</div>

<div class="armsom-product-gallery armsom-product-gallery--3 armsom-product-gallery--heatsinks">

| [AIM7 Dissipador de calor](/sige-active-cooling-kit#aim7) | [CM5/CM7S Dissipador de calor](/sige-active-cooling-kit#cm5-cm7s) | [Sige6 Dissipador de calor](/sige-active-cooling-kit#sige6) |
| --- | --- | --- |
| ![AIM7 Heatsink](/img/accessories/heatsinks/aim7-front-optimized.webp) | ![CM5/CM7S Heatsink](/img/accessories/heatsinks/cm5-cm7s-front-optimized.webp) | ![Sige6 Heatsink](/img/accessories/heatsinks/sige6-front-optimized.webp) |

</div>

### Tabela de Catálogo de Produtos   {#product-catalog-table}
| **Computadores de placa única da série Sige** | **Sistema em Módulo e Placas Transportadoras** | **IoT/Controle Industrial** | **Acessórios** |  
|---------|--------------|--------------|---------|  
|[ArmSoM-Sige1](/armsom-sige1)  [Rockchip RK3528]|[ArmSoM-CM5](/armsom-cm5)  [Rockchip RK3576] <br/> [ArmSoM-CM5-IO](/armsom-cm5#cm5-io)  [CM5 Kit do fabricante]|[ArmSoM-Forge1](/armsom-forge1)  [Rockchip RK3506J] | [display-10-hd](/armsom-display-10-hd)|
|[ArmSoM-Sige3](/armsom-sige3)  [Rockchip RK3568B2]|[ArmSoM-AIM5](/armsom-aim5)  [Rockchip RK3576] <br/> [ArmSoM-AIM-IO](/armsom-aim7#aim-io)  [Kit AIM Maker]|[ArmSoM-P2pro](/armsom-p2pro)  [Rockchip RK3308] | [ArmSoM Módulo de câmera 1](/armsom-camera-module1) |
|[ArmSoM-Sige5](/armsom-sige5)  [Rockchip RK3576]|[ArmSoM-AIM7](/armsom-aim7)  [Rockchip RK3588] <br/> [ArmSoM-AIM-IO](/armsom-aim7#aim-io)  [Kit AIM Maker]| [ArmSoM-KVM](/armsom-kvm)  [Rockchip RK3568B2] | [ArmSoM Kit de resfriamento ativo](/sige-active-cooling-kit) |
|[ArmSoM-Sige6](/armsom-sige6)  [Allwinner A733]|[ArmSoM-LM7](/armsom-lm7)  [Rockchip RK3588]<br/> [ArmSoM-W3](/armsom-w3)  [LM7 Kit do fabricante]| ---- | [ArmSoM Módulo de câmera 2](/armsom-camera-module2) |
|[ArmSoM-Sige7](/armsom-sige7)  [Rockchip RK3588]|[ArmSoM-CM7s](/armsom-cm7s)  [Rockchip RK3588s]| ---- |  [Estojo DIY Sige 1](/sige-diy-case1)  |
|[ArmSoM-Sige7s](/armsom-sige7s)  [Rockchip RK3588s]| ---- | ---- | [64GB eMMC Módulo](/armsom-emmc-module) |
## Centro de Documentação   {#documentation-center}

Se você encontrar algum problema ao usar esta documentação, entre em contato conosco através do [fórum](http://forum.armsom.org/) ou [Discord](https://discord.gg/THfTEatpfK), e responderemos prontamente.  

### Junte-se à comunidade   {#join-the-community}

- **Fórum Oficial**: [ArmSoM Fórum](http://forum.armsom.org/) - O principal canal de suporte técnico, com suporte em inglês e chinês.  
- **Comunidade Discord**: [ArmSoM Discord](https://discord.gg/THfTEatpfK) - Um lugar onde usuários experientes e a equipe ArmSoM estão prontos para atendê-lo.  
- **GitHub oficial**: [ArmSoM GitHub](https://github.com/armsom)  

### Contate-nos   {#contact-us}

**E-mail oficial**: sales@armsom.org  

### Contribua   {#contribute}

Convidamos você calorosamente a contribuir com a documentação do ArmSoM fornecendo feedback, enviando correções, enriquecendo o conteúdo e apresentando seu trabalho.  

### Sobre nós   {#about-us}

ArmSoM foi fundada em 2021 por uma equipe de jovens desenvolvedores apaixonados, movidos por um entusiasmo compartilhado pela inovação e liberdade de código aberto.  

Inicialmente estabelecida em Shenzhen, a empresa planeia mudar a sua sede para Singapura nos próximos três anos para atrair talentos globais com ideias semelhantes.  

### Compra de amostra   {#sample-purchase}

- [ArmSoM Site Oficial](https://www.armsom.org/category/all-products)  
- [ArmSoM Loja Oficial AliExpress](https://www.aliexpress.com/store/1102800175)  
- [ArmSoM Loja Oficial Taobao](https://armsom.taobao.com/)
