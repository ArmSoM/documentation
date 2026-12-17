---
title: "ArmSoM LM7 | RK3588 Documentação do sistema no módulo LGA"
description: "ArmSoM LM7 é um sistema em módulo RK3588 LGA para produtos embarcados profundamente integrados, com uma CPU de 8 núcleos, desempenho de NPU de até 6 TOPS, opções de memória e suporte de design de placa transportadora personalizado."
keywords: [ArmSoM LM7, RK3588 LGA module, system on module, embedded AI, custom carrier board]
sidebar_label: "LM7"
sidebar_position: 4
slug: /armsom-lm7
image: /img/lm/lm7.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';

<span id="product-introduction-lm7" className="armsom-section-anchor" />

<ProductIntro model="lm7" title="Introdução do produto: LM7" />

<div className="armsom-design-preview" data-page="lm7" />

Vamos conhecer LM7 em 5 minutos.

<section className="preview-product"><div className="preview-product__visual"><img src={require('@site/static/img/lm/lm7.png').default} alt="ArmSoM-lm7" width="636" style={{display: 'block', width: '636px', maxWidth: '100%', height: 'auto', margin: '1.25rem auto'}} /><div className="armsom-image-caption">ArmSoM-lm7</div></div><div className="preview-product__facts"><span className="preview-kicker">Módulo de computação LGA</span><h2>Rockchip RK3588</h2><p>Computação central. Seu próximo produto.</p><dl><div><dt>CPU</dt><dd>8 núcleos</dd></div><div><dt>NPU</dt><dd>6 TOPS</dd></div><div><dt>LGA</dt><dd>506 PIN</dd></div><div><dt>PCB</dt><dd>45 × 50 mm</dd></div></dl><a className="armsom-button armsom-button--primary" href="#doc-section-4">Explorar recursos ↗</a><a className="preview-text-link" href="#doc-section-2">Leia o manual do usuário →</a></div></section>

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Visão geral {#overview}

O ArmSoM-LM7 adota o carro-chefe mais recente do Rockchip, o RK3588, que é um processador 64 de oito núcleos com uma frequência máxima de até 2.4GHz e um NPU 6 TOPS. Suporta até 32GB de grande memória.

Suporta codificação e decodificação de vídeo 8K, com embalagem LGA para maior capacidade de transmissão e estabilidade. 






Podemos fornecer materiais de design de referência de rodapé para os usuários personalizarem em profundidade de forma independente. 

Pode ser aplicado em campos diversificados, como PCs ARM, computação de ponta, servidores em nuvem, inteligência artificial, computação em nuvem, realidade virtual/aumentada, blockchain, NVRs inteligentes, etc.

:::tip
 Rockchip RK3588
- [ArmSoM-Sige7](./armsom-sige7) SBC com IA;
- [ArmSoM-AIM7](./armsom-aim7) AIM7 placa principal, [ArmSoM-AIM-IO](./armsom-aim7#aim-io)  Placa IO do AIM Companion;
- [ArmSoM-LM7](./armsom-lm7) Placa principal LGA, [ArmSoM-W3](./armsom-w3) Kit de fabricante de placa principal LGA;

Com o poderoso ecossistema e a variedade de módulos de extensão, o ArmSoM pode ajudar os usuários a passar facilmente das ideias ao protótipo e à produção em massa, tornando-o uma plataforma criativa ideal para criadores, sonhadores e amadores.

:::

### Parâmetros principais  {#key-parameters}

- **SOC**: Rockchip RK3588
- **CPU**: RK3588 Cortex-A76 quad-core @ 2.4GHz + Cortex-A55 quad-core @ 1.8GHz, processo 8nm  
- **GPU**: ARM Mali-G610 MP4
- **NPU**: Potência de computação de até 6 TOPS (INT8), suporta computação mista INT4/INT8/INT16
- **VPU/codec**:  
  - **Decodificação de hardware**: 8K@60fps H.265/VP9/AVS2, 8K@30fps H.264 AVC/MVC, 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8  
  - **Codificação de hardware**: 8K@30fps H.265 / H.264
- **RAM**: 4GB/8GB/16GB (máx. 32GB) 64bit LPDDR4/LPDDR4x
- **Flash**: 16GB/32GB/64GB/128GB eMMC
- **Tensão de entrada do módulo**: 4.0V recomendados; não ultrapassar 5.5V. Corrente de pico de entrada: 3A.
- **Temperatura operacional**: 0°C ~ 70°C
- **Tipo de interface**: Pacote LGA, 506 pinos no total
- **Sistemas operacionais**: 
  - **ArmSoM imagens oficiais**: Debian 12, Ubuntu 22.04, Android 12
  - **Apoiado por terceiros**: Armbian, Ubuntu 20.04, Ubuntu 22.04, Kylin OS
- **PCB**: Design de PCB de camada 12
- **Peso**: Cerca de 13.4g  
- **Tamanho**: 45mm × 50mm × 4.5mm (superior: 2.2mm + PCB: 1.2mm + inferior: 1.1mm)

### Alimentação do módulo {#module-power-supply}

| Parâmetro | Orientação |
| --- | --- |
| Tensão de alimentação recomendada | 4.0V DC |
| Limite superior de entrada | 5.5V; limite que não pode ser ultrapassado, não a tensão de funcionamento recomendada |
| Corrente de pico de entrada | 3A na entrada do módulo, excluindo a placa portadora e os periféricos |

**O módulo pode ser alimentado diretamente com 5V?**

Dimensione a alimentação para 4.0V regulados, em vez de adotar 5V como padrão. A entrada do PMIC não pode ultrapassar 5.5V. O erro do conversor DC-DC, a sobretensão no arranque ou os transientes de carga podem ultrapassar esse limite e danificar o PMIC. Reserve margem de tensão; não considere apenas o valor nominal da fonte.

A fonte deve suportar os 3A de pico do módulo, com margem adicional para a placa portadora, os periféricos e os transientes. Verifique a tensão, a ondulação e as sobretensões no arranque e nas mudanças de carga na entrada do módulo. Estes valores aplicam-se apenas ao módulo. Siga as especificações próprias das entradas DC, USB e dos periféricos. Não ligue uma entrada da portadora, como 12V, diretamente aos pinos de alimentação do módulo.

Mantém-se 4.0V ±5% (3.8–4.2V) como objetivo de regulação recomendado para LM7. O limite de 5.5V não valida todo o intervalo 3.8–5.5V como gama de funcionamento.


<span id="doc-section-2" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## Manual do usuário {#getting-started}

<a href="./armsom-w3#user-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>LM7 Manual do usuário do kit de desenvolvimento</h2>
            <p>Como começar com seu kit de desenvolvimento</p>
        </div>
    </div>
</a>

[O conector J12 da W3](/armsom-w3#mipi-csi) aceita OV13850 ou SC132GS. Verifique o pull-up de RESET no módulo SC132GS.

<figure className="armsom-doc-figure">

![armsom-camera-module-1](/img/general-tutorial/armsom-camera-module-1.webp)

<figcaption>armsom-camera-module-1</figcaption>
</figure>

<span id="doc-section-6" className="armsom-section-anchor" />

### Acessórios {#accessories}

Estes acessórios se conectam ao LM7 por meio da placa portadora W3.

<div class="cards cards--two-column">
<a href="./armsom-display-10-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/display-10-hd.webp')} alt="Display 10 HD" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Display 10 HD</h2>
        <p>Tela sensível ao toque MIPI DSI de 10,1 polegadas.</p>
    </div>
</div>
</a>

<a href="./armsom-camera-module1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/camera-module1.webp')} alt="Camera Module 1" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Camera Module 1</h2>
        <p>Módulo de câmera OV13850 com interface MIPI CSI-2.</p>
    </div>
</div>
</a>
</div>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Hardware {#hardware}

### Interface de Hardware {#hardware-interface}

:::info
informações  

O ArmSoM-LM7 tem um tamanho extremamente pequeno, cerca de metade do tamanho de um cartão de crédito.  

:::

![ArmSoM-LM7 front & back](/img/lm/armsom-rk3588_lga_core_board_front_back.png)

<div className="armsom-image-caption">ArmSoM-LM7 frente &amp; atrás</div>

![ArmSoM-LM7 & Credit-Card-Size.webp](/img/lm/Credit-Card-Size.webp)

<div className="armsom-image-caption">ArmSoM-LM7 &amp; Credit-Card-Size.webp</div>


### Especificações de hardware {#hardware-spec}

As informações da interface nesta página foram verificadas em relação ao esquema interno do módulo principal ArmSoM-LM7 V1.1 datado de 2023-12-26. Este esquema não foi divulgado publicamente. As capacidades de interface abaixo referem-se aos sinais do módulo e requerem uma placa portadora adequada; funções multiplexadas que compartilham os mesmos pinos ou PHY não são portas independentes adicionais. Não compare essas capacidades com os conectores instalados no suporte W3.

<details>
    <summary>
        LM7 Especificações de hardware
    </summary>
    <table>
    <thead>
        <tr>
            <th>Tipo</th>
            <th>Função</th>
            <th>Quantidade</th>
            <th colspan="2">Parâmetros</th>
      </tr>
    </thead>
    <tbody align="left">
        <tr >
            <th rowspan="4">Interface de entrada de vídeo</th>
            <th>MIPI Combinação DC(DPHY/CPHY) PHY</th>
            <th>2</th>
            <th><li>Suporta DPHY ou CPHY</li><li>Suporta canal 4 MIPI DPHY V2.0, com até 4.5Gbps por pista </li><li>Suporta canal 3 MIPI CPHY V1.1, com até 2.5Gbps por pista </li></th>
            <th  rowspan="2">Combinações de câmeras MIPI suportadas:<li>2 MIPI DCPHY + 4 MIPI CSI DPHY(2 pistas)</li><li>2 MIPI DCPHY + 1 MIPI CSI DPHY(4 pistas) + 2 MIPI CSI DPHY(2 pistas)</li><li>2 MIPI DCPHY + 2 MIPI CSI DPHY(4 pistas)</li></th>
        </tr>
        <tr>
            <th>MIPI CSI DPHY</th>
            <th>4</th>
            <th><li>2 canal MIPI DPHY V1.2, com até 2.5Gbps por pista </li><li>Duas pistas 2 DPHY podem ser combinadas em uma única 4 pistas DPHY</li></th>
        </tr>
        <tr>
            <th>DVP</th>
            <th>≤1</th>
            <th colspan="2"><li>Interface DVP padrão de 8/10/12/16 bits, entrada de dados de até 150MHz</li><li>Suporta interface BT.601/BT.656 e BT.1120 VI</li></th>
        </tr>
        <tr>
            <th>HDMIRX</th>
            <th>1</th>
            <th colspan="2"><li>Suporte 3.4Gbps-6Gbps HDMI 2.0</li><li>Suporte 250Mbps-3.4Gbps HDMI 1.4b</li><li>Suporta HDCP2.3 e HDCP1.4</li></th>
        </tr>
        <tr>
            <th rowspan="4">Interface de saída de exibição</th>
            <th>Interface HDMI/eDPTX</th>
            <th>≤2</th>
            <th colspan="2"><li>Suporta interface multiplex dupla HDMI/eDP TX（HDMI e eDP dentro da mesma interface multiplexada não podem operar simultaneamente
）</li><li>HDMI suporta resolução 7680×4320@60Hz e largura de banda 3,6,8,10,12Gbps, HDCP2.3 </li><li>eDP suporta resolução 4K@60Hz, cada interface suporta configurações x1, x2, x4, suporta largura de banda 1.62Gbps, 2.7Gbps e 5.4Gbps e HDCP1.3</li></th>
        </tr>
        <tr>
            <th>DP TX</th>
            <th>2</th>
            <th colspan="2"><li>Suporta duas interfaces DP TX 1.4a, multiplexadas com USB3.1 Gen1; cada interface DP suporta pistas 1/2/4</li><li>Resolução até 7680×4320@30Hz (RK3588 Ficha técnica V1.5)</li><li>Suporte HDCP2.3, HDCP 1.3</li></th>
        </tr>
        <tr>
            <th>MIPI DSI</th>
            <th>2</th>
            <th colspan="2"><li>Suporta dual MIPI DPHY 2.0 ou CPHY 1.1, Resolução de até 4K@60Hz</li><li>Suporta exibição dupla MIPI no modo esquerda-direita, suporta formatos RGB/YUV (até 10bit)</li></th>
        </tr>
        <tr>
            <th>BT.1120 saída de vídeo</th>
            <th>≤1</th>
            <th colspan="2"><li>Suporta formato RGB (até 8bit), taxa de dados de até 150MHz,
                 </li><li>Resolução máxima de até 1920x1080@60Hz</li></th>
        </tr>
        <tr>
            <th rowspan="3">Interface de áudio</th>
            <th>I2S</th>
            <th>≤4</th>
            <th colspan="2"><li>8 pistas I2S0/I2S1: Suporta TX e RX, resolução de áudio 16-32 bit, taxa de amostragem de até 192KHz</li><li>2 pistas I2S2/I2S3: Suporta TX e RX, resolução de áudio 16-32 bit, taxa de amostragem de até 192KHz </li></th>
        </tr>
        <tr>
            <th>SPDIF</th>
            <th>≤2</th>
            <th colspan="2"><li>Suporta armazenamento de dados de áudio 2x 16bit</li><li>Suporta saída estéreo bifásica</li></th>
        </tr>
        <tr>
            <th>PDM</th>
            <th>≤2</th>
            <th colspan="2"><li>Até 8 canais, resolução de áudio 16-24 bit, taxa de amostragem de até 192KHz</li><li>Suporta modo de recepção mestre PDM</li></th>
        </tr>
        <tr>
            <th>Porta de rede</th>
            <th>GMAC</th>
            <th>≤2</th>
            <th colspan="2"><li>2 GMACs, fornecem interface RGMII / RMII</li><li>Suporta taxa de transferência de dados 10/100/1000Mbps</li></th>
        </tr>
        <tr>
            <th rowspan="10">Interfaces de comunicação</th>
            <th>SDIO</th>
            <th>≤1</th>
            <th colspan="2"><li>Suporte SDIO3.0</li></th>
        </tr>
        <tr>
            <th>USB 2.0 Anfitrião</th>
            <th>2</th>
            <th colspan="2"><li>Suporta host USB2.0 de pista dupla</li></th>
        </tr>
        <tr>
            <th>SATA</th>
            <th>≤3</th>
            <th><li> 3 Controladores SATA3.0, multiplexados com controladores PCIe2.0 e USB_HOST2 via PIPE PHY0/1/2</li><li> Suporta eSATA, taxa de dados de até 6Gbps</li></th>
            <th rowspan="3"><li>Suporte combinado PIPE PHY0:SATA/PCIe2.1</li><li>Suporte combinado PIPE PHY1:SATA/PCIe2.1</li><li>Suporte combinado PIPE PHY2:SATA/PCIe2.1/USB3.1 Gen1</li></th>
        </tr>
        <tr>
            <th>USB3.1 Gen1</th>
            <th>≤3</th>
            <th><li>Taxas de dados USB3.1 Gen1 de até 5Gbps</li><li>Pistas duplas USB3.1 OTG, multiplexado com DP TX (USB3OTG_0 e USB3OTG_1), USB3OTG_0 e USB3OTG_1 suporte USB Type-C e DP Alt</li><li>Host USB3.1 de pista única multiplexado com PIPE PHY2 (USB3OTG_2)</li></th>
        </tr>
        <tr>
            <th>PCIe2.1</th>
            <th>≤3</th>
            <th><li>Cada interface PCIe2.1 suporta faixa 1, taxa de dados de até 5Gbps</li></th>
        </tr>
        <tr>
            <th>PCIe3.0</th>
            <th>≤4</th>
            <th colspan="2" ><li>Suporte RC e EP</li><li> Suporta taxa de dados de até 8Gbps por pista</li><li>Suporta modos de combinação 4: 1 pista x4, 2 pistas x2, 4 pistas x1, 1 pista x2 + 2 pistas x1</li></th>
        </tr>
        <tr>
            <th>SPI</th>
            <th>≤5</th>
            <th colspan="2"><li>O SoC possui até 5 SPI controladores; SPI2 é reservado para gerenciamento de energia integrado. Outros controladores requerem multiplexação de pinos adequada e conexões de placa transportadora.</li><li>Cada controlador suporta duas saídas de seleção de chip</li><li>Suporta mestre serial, modos escravo serial, configurável por software</li></th>
        </tr>
        <tr>
            <th>I2C</th>
            <th>≤9</th>
            <th colspan="2"><li>O SoC possui até 9 I2C controladores; I2C0 e I2C1 são reservados para gerenciamento de energia integrado. Outros controladores requerem multiplexação de pinos adequada e conexões de placa transportadora.</li><li>Suporta modos de endereço de 7 bits e 10 bits</li><li>Taxa de dados no modo padrão de até 100k bits/s, até 400k bits/s no modo rápido</li></th>
        </tr>
        <tr>
            <th>UART</th>
            <th>≤10</th>
            <th colspan="2"><li>FIFOs 2 64bit integrados, podem ser usados para TX e RX separadamente</li><li>Suporta transmissão e recepção de dados seriais de 5 bits, 6 bits, 7 bits, 8 bits, taxa de transmissão de até 4Mbps</li><li>10 UARTs suporta modo de controle de fluxo automático</li></th>
        </tr>
        <tr>
            <th>CAN</th>
            <th>≤3</th>
            <th colspan="2"><li>Suporta canais 3 CAN 2.0B</li><li>Suporte CAN transmissão e recepção de quadros padrão e estendidos</li></th>
        </tr>
        <tr>
            <th rowspan="3">Outras interfaces</th>
            <th>GPIO</th>
            <th>GPIOs</th>
            <th colspan="2"><li>A tensão GPIO depende do domínio de potência de E/S. VCCIO1 e VCCIO3 usam 1.8V neste design; não presuma que todos os GPIOs são 3.3V. Combine a tensão lógica da placa portadora com cada domínio de pino e use a mudança de nível quando necessário.</li><li>Todos os GPIOs podem ser usados para gerar interrupções</li><li>Interrupções acionadas por nível de suporte e acionadas por borda</li><li>Suporta direção de pull-up configurável (pull-up fraco e pull-down fraco)</li></th>
        </tr>
        <tr>
            <th>ADC</th>
            <th>≤7</th>
            <th colspan="2"><li>Suporta SAR-ADCs de entrada única de 7 12bit, taxa de amostragem de até 1MS/s</li><li>SARADC_IN0 é usado para seleção do modo de inicialização; SARADC_IN1 é rotulado como CHAVE/RECUPERAÇÃO. Preservar suas funções de inicialização/recuperação ao projetar circuitos externos.</li></th>
        </tr>
        <tr>
            <th>PWM</th>
            <th>≤16</th>
            <th colspan="2"><li>Até 16 PWMs no chip, suporta modo de captura</li><li>PWM3, PWM7, PWM11, PWM15 são otimizados para aplicações IR</li></th>
        </tr>
    </tbody>
</table>
</details>

:::info
informações   

As grandezas de interface na tabela são os valores teóricos máximos para o projeto de hardware ou CPU. 

A maioria dos pinos de função possui relacionamentos multiplexados. Para fácil configuração, consulte o **[Tabela de funções de pinos](#lm7-hardware-resources)** para LM7.

:::

### Reservas de ônibus a bordo {#onboard-bus-reservations}

Ao projetar uma placa portadora, reserve os seguintes barramentos RK3588 para o circuito de gerenciamento de energia integrado do módulo LM7:

| Ônibus | Uso a bordo |
| --- | --- |
| I2C0 (M2) | Controla os reguladores de potência de núcleo grande da CPU (RK860-2 / RK860-3). |
| I2C1 (M2) | Controla o regulador de energia NPU (RK860-2). |
| SPI2 (M2) | Conecta-se ao PMIC RK806-1 através dos sinais PMIC_SPI. |

Esses barramentos são reservados para operação do módulo; não reatribuam seus controladores ou multiplexem pinos para periféricos de placa transportadora. Selecionar outro grupo mux (M0/M1/M2, etc.) não cria um controlador independente.

Outras interfaces UART, SPI e I2C devem ser selecionadas de acordo com as definições de pinos LGA LM7, conexões da placa transportadora e configuração de software. Um controlador que não está reservado on-board não está automaticamente disponível em todos os grupos mux e as interfaces multiplexadas não podem necessariamente operar simultaneamente. UARTs também pode ser atribuído como bootloader ou console de depuração Linux.

**Nota de documentação:** As informações acima foram verificadas em relação ao esquema do módulo principal ArmSoM-LM7 V1.1 datado de 2023-12-26 (`ArmSoM-LM7_1V1_20231226 sch.pdf`). Este é um esquema de módulo central interno, não um esquema de placa transportadora W3. Ele não foi lançado publicamente e não está incluído no site público ou nos downloads do Google Drive. Para atribuições específicas de pinos ou dúvidas sobre design de placa transportadora, entre em contato [ArmSoM suporte técnico](mailto:fae@armsom.org).

### Kit de Desenvolvimento (W3)  {#development-kit-w3}

[ArmSoM-LM7 Kit de desenvolvimento (ArmSoM-W3)](./armsom-w3)

### Interface de hardware (W3) {#hardware-interface-w3}
<details>
    <summary>
        Interface de hardware (W3)
    </summary>
    <img
  src="/img/lm/armsom-lm7-development-kit.jpg"
  alt="W3 Hardware Interface"
  className="session-details-live-video"/>
</details>


<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Recursos {#resources}

### Código Fonte {#source-code}
<div class="cards">
<a href="https://github.com/ArmSoM/manifests" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>ArmSom-bsp </h2>
            <p>Construindo um Sistema Linux</p>
        </div>
    </div>
</a>
<a href="https://github.com/armbian/build" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Armbian </h2>
            <p>Armbian Linux estrutura de construção</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/rockchip-kernel" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📗</i>
        </div>
        <div class="content">
            <h2>Kernel W3</h2>
            <p>Melhorado Rockchip Linux</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/u-boot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>W3 uboot</h2>
            <p>ArmSoM/u-boot</p>
        </div>
    </div>
</a>

<a href="https://github.com/torvalds/linux/blob/master/arch/arm64/boot/dts/rockchip/rk3588-armsom-lm7.dtsi" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>LM7 linux principal</h2>
            <p>torvalds linux</p>
        </div>
    </div>
</a>

<a href="/pt/advanced-manual/rknn-llm" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📕</i>
        </div>
        <div class="content">
            <h2>RKNN-LLM</h2>
            <p>Modelos de IA para Rockchip chips</p>
        </div>
    </div>
</a>
</div>

### Imagens Oficiais   {#official-images}

ArmSoM fornece as seguintes imagens oficiais do sistema. Selecione a pasta do produto e a versão da imagem correspondentes no drive compartilhado.

Os seguintes sistemas foram testados e verificados oficialmente por ArmSoM:  

Link para baixar:
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Link do Google Drive</span>
</a>

| logotipo  | Descrição  | Baixar|
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 para LM7 (W3):** <br/>Debian 12 (Bookworm) imagens do sistema. Abra a pasta do produto correspondente na unidade compartilhada; as versões disponíveis e variantes de desktop estão listadas lá. | [Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS para LM7 (W3):** <br/>Ubuntu 22.04 Imagens do sistema LTS (Jammy Jellyfish). Selecione a imagem correspondente na pasta do produto no drive compartilhado. | [Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **Android12 para LM7:** <br/>Android é um sistema operacional de código aberto baseado no kernel Linux, usado principalmente para dispositivos móveis, tablets e smartwatches, entre outros dispositivos inteligentes. |[Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)  |

#### Liberar informações {#release-information}

Veja o anúncio de lançamento oficial inicial de ArmSoM-W3 aqui:  [Aviso de lançamento do sistema para ArmSoM-W3](http://forum.armsom.org/t/231115-system-release-notice-for-armsom-w3/139)

### Sistemas de terceiros   {#third-party-systems}

| logotipo  | Descrição  | Baixar|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian para W3:** <br/>  Armbian é uma estrutura de construção de computação que permite aos usuários criar imagens prontas para uso com kernels funcionais em configurações variáveis de espaço de usuário para vários computadores de placa única. Ele fornece várias imagens pré-construídas para algumas placas suportadas. Geralmente são com sabor Debian ou Ubuntu. | [imagem armiana](https://armbian.com/boards/armsom-w3) |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **ubuntu-rockchip para W3:** <br/> Este projeto visa fornecer uma experiência Ubuntu padrão para dispositivos Rockchip RK3588. Comece hoje mesmo com uma imagem de servidor ou desktop Ubuntu para um ambiente familiar. | [ubuntu-rockchip](https://github.com/Joshua-Riek/ubuntu-rockchip/releases) |


### LM7 Recursos de hardware  {#lm7-hardware-resources}

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>LM7 Recursos de hardware</span>
</a>

<br/>

<div class="cards">
    <a href="https://docs.google.com/spreadsheets/d/1hcwwZbGElfGMAEaGHhuznplZgvGaaYRy/edit?usp=drive_link&ouid=116290908759287485424&rtpof=true&sd=true" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>LM7 Tabela de funções de pinos</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>LM7 Pacote</h2>
        </div>
    </div>
</a>
</div>
<br/>

#### Recursos do Kit de Desenvolvimento (W3) {#development-kit-w3-resources}

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📦</i>
            </div>
            <div class="content">
                <h2>Esquemas</h2>
                <p>arquivos de origem (orcad)</p>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Ilhas da PCB</h2>
            <p>Arquivos de origem PCB (PADS) </p>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>2D</h2>
            <p>2D arquivos CAD </p>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>SMD</h2>
            <p>Componentes Referência de posição de W3</p>
        </div>
    </div>
</a>
</div>

### Nota   {#note}

:::tip

Não é recomendado usar LM7 para exibição 8K, porque a saída HDMI 8K impõe requisitos de roteamento de layout muito altos que são basicamente inatingíveis com uma abordagem de design de placa principal + placa base.  

Aqui estão algumas dicas para sua referência de design:

1. Um design de placa de peça única deve ser adotado. Preste atenção para que não haja mudança de camada em todo o caminho do sinal HDMI.  

2. Siga rigorosamente as diretrizes de projeto de referência de hardware para controle de impedância, correspondência de comprimento de traço, etc.  

3. O conector HDMI é necessário para suportar o protocolo HDMI 2.1, compatível com 8K.

:::

<span id="doc-section-5" className="armsom-section-anchor" />

## Certificado de produto {#product-certificate}

### CE/FCC/RoHS {#ce--fcc--rohs}

![armsom-lm7-ce-fc-rohs](/img/lm/armsom-lm7-ce-fc-rohs.webp)

<div className="armsom-image-caption">armsom-lm7-ce-fc-rohs</div>



## Declaração de Fornecimento {#supply-statement}

ArmSoM-LM7 permanecerá em produção pelo menos até janeiro 2035.

## Comprar amostras  {#purchase-samples}
ArmSoM loja on-line: [https://www.armsom.org/product-page/lm7-development-kit](https://www.armsom.org/product-page/lm7-development-kit)
 
ArmSoM Loja online Aliexpress: [https://www.aliexpress.com/item/3256805435700769.html](https://www.aliexpress.com/item/3256805435700769.html) 

ArmSoM Loja Taobao: [https://item.taobao.com/item.htm?id=714003739668](https://item.taobao.com/item.htm?id=714003739668)

OEM e ODM, entre em contato com: sales@armsom.org

## O que os outros dizem sobre o W3? {#what-do-others-say-about-the-w3-}

- [comparar](https://sbc.compare/69-armsom-w3-8gb): Comparação de benchmark W3 em sbc.compare

## Notas {#notes}

:::caution [Proteção Eletrostática]
1. Antes de manusear o dispositivo, certifique-se de usar uma pulseira antiestática ou tomar medidas de descarga eletrostática para evitar danos à placa de desenvolvimento.
2. A montagem deve ser realizada em ambiente seguro eletrostático, evitando operações em condições secas e de baixa umidade.
3. Quando não estiver em uso, guarde o dispositivo em um saco antiestático e mantenha-o em um ambiente com temperatura controlada e baixa umidade para evitar o acúmulo de eletricidade estática.
4. Ao manusear o dispositivo, evite atritos ou colisões para evitar a geração de eletricidade estática que pode causar danos.
5. Ao segurar o dispositivo, tente evitar o contato direto com os chips da placa-mãe para evitar danos estáticos.
6. Não conecte ou desconecte fios ou outros dispositivos enquanto o dispositivo estiver funcionando para evitar danos causados por picos elétricos.
7. Ao conectar ou desconectar as interfaces de expansão GPIO/MIPI, certifique-se de desligar a energia e desconectar o cabo de alimentação para evitar danos causados pela corrente elétrica.

:::

:::danger
perigo [Gerenciamento de calor]

Sem medidas eficazes de resfriamento, a temperatura da superfície do chip principal pode exceder 60 graus. Ao manusear o dispositivo, evite o contato direto com o SoC e os indutores de energia circundantes para evitar queimaduras. Certifique-se de que o ambiente esteja bem ventilado durante a operação para evitar o acúmulo de calor localizado, o que pode levar ao superaquecimento. Além disso, não coloque o dispositivo sob luz solar direta. Recomenda-se escolher entre o oficial [ventilador de resfriamento](./sige-active-cooling-kit), [dissipador de calor](./sige-diy-case1), ou kits de resfriamento de terceiros com base em condições de uso específicas para garantir desempenho ideal de resfriamento.

:::
