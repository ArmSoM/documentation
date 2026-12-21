---
title: "ArmSoM CM1 | RK3506J Documentação do módulo de computação industrial"
image: /img/armsom-social-card.png
description: "ArmSoM-CM1 é um produto de nível industrial com o processador de aplicação RK3506J tri-core Cortex-A7. Ele opera em uma faixa de temperatura de -40°C a 85°C e é projetado especificamente para gateways industriais, IHMs, PLCs, sistemas POS portáteis e aplicações de controle de display de eletrodomésticos."
keywords: [ArmSoM, armsom-CM1, RK3506J Development Boards, RK3506J Core board, Rockchip]
sidebar_label: "CM1"
sidebar_position: 5
slug: /armsom-cm1
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="armsom-cm1-and-cm1-io-development-kit" className="armsom-section-anchor" />

<ProductIntro model="cm1" title="ArmSoM-CM1 e CM1-IO Kit de desenvolvimento" />

<span id="product-introduction" className="armsom-section-anchor" />

## Introdução do produto {#11-product-introduction}

ArmSoM-CM1 é um computador em módulo (COM) baseado no Rockchip RK3506J (tri-core Cortex-A7 + single-core Cortex-M0). Possui um rico conjunto de interfaces periféricas, como SAI, USB2 OTG, RMII e CAN. Este módulo atende aos requisitos mínimos do sistema e inclui uma porta de alimentação e programação Type-C integrada, interface de display DSI MIPI e um slot de expansão para cartão SD.

O kit ArmSoM-CM1 consiste no módulo CM1 emparelhado com a placa transportadora CM1-IO, oferecendo recursos periféricos ainda mais ricos: portas Ethernet duplas 10/100, portas host USB2.0 duplas, Wi-Fi integrado, MIPI Interface de exibição DSI, fone de ouvido, entrada de microfone e 72 GPIOs roteados a partir do módulo principal.

<figure className="armsom-doc-figure"><a href="/img/cm/armsom-cm1.jpg" target="_blank" rel="noopener noreferrer"><img src="/img/cm/armsom-cm1.jpg" alt="CM1 module and development kit" loading="lazy" /></a><figcaption>Módulo CM1 e kit de desenvolvimento · Clique para ver a imagem</figcaption></figure>

O conjunto de desenvolvimento do Kit ArmSoM-CM1 fornece **documentação de desenvolvimento de sistema full-stack Linux** e **recursos de software de código aberto**. Os clientes empresariais podem adquirir diretamente o módulo principal para desenvolvimento do produto final. ArmSoM entregas **código fonte completo do sistema** (incluindo patches de personalização de kernel, drivers periféricos e conjuntos de ferramentas) como hardware de código aberto, acelerando significativamente os ciclos de desenvolvimento de produtos do cliente.

Para maximizar a eficiência do desenvolvimento empresarial e encurtar os ciclos de P&D, integramos sistematicamente os seguintes **recursos de desenvolvimento de ciclo de vida completo** para usuários do módulo principal:

​1. **Ativos de design de hardware**
- Esquemas de referência do módulo principal/placa portadora (incluindo diretrizes de projeto de integridade de sinal de alta velocidade)
- Estrutura Mecânica Modelos 3D (formato STEP)
- Bibliotecas de pegada de componentes principais
- Especificações de conectores industriais e manuais de definição de interface

​2. **Pacote de entrega de software**
- Imagens pré-validadas do sistema de fábrica (construídas com Buildroot)
- Conjunto de ferramentas de compilação cruzada
- Pacote de suporte de placa (BSP) e modelos de configuração de árvore de dispositivos
- Estrutura de desenvolvimento de driver periférico modular

## Áreas de aplicação {#12-application-areas}

O RK3506J encontra ampla aplicação em vários campos, incluindo controle industrial, controle de exibição de dispositivos inteligentes, HMI (Interface Homem-Máquina) e informações industriais e processamento de dados.

<span id="product-hardware" className="armsom-section-anchor" />

## Informações de hardware {#hardware-information}

### CM1 Interfaces de Hardware {#cm1-hardware-interfaces}

<figure className="armsom-doc-figure"><a href="/img/cm/armsom-cm1-front&back1.jpg" target="_blank" rel="noopener noreferrer"><img src="/img/cm/armsom-cm1-front&back1.jpg" alt="CM1 module interfaces" loading="lazy" /></a><figcaption>CM1 interfaces do módulo · Clique para ver a imagem</figcaption></figure>

### CM1 Especificações de hardware {#cm1-hardware-specifications}

<table className="armsom-spec-table">
    <thead>
        <tr>
            <th>Categoria</th>
            <th>Especificação</th>
            <th>Categoria</th>
            <th>Especificação</th>
        </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th scope="row">SOC</th>
            <td><li>Rockchip RK3506J</li></td>
            <th scope="row">CPU</th>
            <td><li>RK3506 Processador Cortex-A7 de três núcleos e Cortex-M0 de núcleo único</li></td>
        </tr>
        <tr>
            <th scope="row">GPU</th>
            <td><li>2D Motor Gráfico</li><li>Hardware de aceleração 2D integrado de alto desempenho</li></td>
            <th scope="row">Memória</th>
            <td><li>256/512MBDDR3L</li></td>
        </tr>
        <tr >
            <th scope="row">Armazenamento</th>
            <td><li>256/512MBNANDFlash</li><li>Suporta expansão de cartão microSD</li></td>
            <th scope="row">Saída de vídeo</th>
            <td><li>1 x MIPI DSI (2Pista, 1.5Gbps)</li></td>
        </tr>
        <tr>
            <th scope="row">40-PIN e 44-PIN</th>
            <td><li>Expõe todas as funções restantes do chip RK3506J</li></td>
            <th scope="row">Botões</th>
            <td><li>1x Chave Maskrom (para entrar no modo de programação Maskrom)</li></td>
        </tr>
        <tr>
            <th scope="row">Fonte de alimentação</th>
            <td><li>Tipo-C 5V</li></td>
            <th scope="row">Suporte de sistema operacional</th>
            <td><li>Oficialmente suportado por Rockchip: Buildroot</li></td>
        </tr>
        <tr>
            <th scope="row">Dimensões</th>
            <td><li>70 mm x 42mm</li></td>
            <th scope="row">Temperatura operacional</th>
            <td><li>-40°C ~ 85°C</li></td>
        </tr>
    </tbody>
</table>

### CM1-IO Interface de Hardware {#cm1-io-hardware-interface}
![ArmSoM CM1-IO](/img/cm/armsom-cm1-io.jpg)

<div className="armsom-image-caption">ArmSoM CM1-IO</div>


### CM1-IO Especificações de hardware {#cm1-io-hardware-specifications}

<table className="armsom-spec-table">
    <thead>
        <tr>
            <th>Categoria</th>
            <th>Especificação</th>
            <th>Categoria</th>
            <th>Especificação</th>
        </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th scope="row">40-PIN e 44-PIN Cabeçalho Feminino</th>
            <td><li>Expande as funções restantes do módulo principal</li></td>
            <th scope="row">40-PIN Cabeçalho</th>
            <td><li>Parcialmente compatível com pinos do Raspberry Pi 40pin para conectar periféricos acessórios avançados</li><li>Suporta UART/SPI/I2C/I2S/PWM/5V Potência/3.3V Potência</li></td>
        </tr>
        <tr>
            <th scope="row">USB Interfaces</th>
            <td><li>1 × Tipo C (somente alimentação e programação)</li>
            <li>2 × USB2.0 HOST</li></td>
            <th scope="row">Rede</th>
            <td><li>2 × 10/100 Portas Ethernet</li><li>1 × WiFi5/BT4.2</li></td>
        </tr>
        <tr>
            <th scope="row">Áudio</th>
            <td><li>1 × Conector de áudio (fone de ouvido/microfone)</li></td>
            <th scope="row">12-PIN Cabeçalho</th>
            <td><li>Suporta RS485/CAN/MICIN/SPK</li></td>
        </tr>
        <tr>
            <th scope="row">Fonte de alimentação</th>
            <td><li>Tipo-C 5V</li><li>DC 12V Jack</li></td>
            <th scope="row">Suporte de sistema operacional</th>
            <td><li>Oficialmente suportado por Rockchip: Buildroot</li></td>
        </tr>
        <tr>
            <th scope="row">Dimensões</th>
            <td><li>100 mm x 70mm</li></td>
            <th scope="row">Temperatura operacional</th>
            <td><li>-40°C ~ 85°C</li></td>
        </tr>
    </tbody>
</table>

### RK3506J Diagrama de blocos {#rk3506j-block-diagram}
<details>
    <summary>
      RK3506J Diagrama de blocos
    </summary>
        <img
  src="/img/forge/rk3506j.png"
  alt="rk3506j block diagram"
  className="session-details-live-video"/>
</details>

### Definições de pinos {#pin-definitions}

<details>
    <summary>
     40-PIN Cabeçalho
    </summary>
       
<div className='gpio_style'>  

| GPIO Número |  Função  |   Fixar    |  Fixar     |  Função  | GPIO Número |  
 :-----------: | :-------------: | :--------: | :--------: | :--------: | :------------: |   
|             |   +3.3V   | <div className='red'>1</div>  |  <div className='red'>2</div>   |   +5.0V  |             |  
|     4     |   RM_IO4/SAI0_SDI0/GPIO0_A4_d| <div className='green'>3</div>  |  <div className='red'>4</div>   |   +5.0V    |           |             |
|     5     | RM_IO5/SAI0_SDI1/GPIO0_A5_d  |  <div className='green'>5</div>  | <div className='black'>6</div>  |    GND    |           |             |
|59|DSMC_SLV_RDYN/RM_IO31/UART5_RX_M1<br/>FLEXBUS0_D0/DSMC_CSN3/VO_LCDC_D0<br/>GPIO1_D3_d |  <div className='green'>7</div>  | <div className='green'>8</div>  |<div className='orange-txt'>UART0_TX</div>RM_IO22/JTAG_TCK_M1/GPIO0_C6_u   |     22      |
||GND|  <div className='black'>9</div>  | <div className='green'>10</div> |<div className='orange-txt'>UART0_RX</div>RM_IO23/JTAG_TMS_M1/GPIO0_C7_u  |     23  |
|58|DSMC_SLV_CSN0/RM_IO30/UART5_TX_M1<br/>FLEXBUS0_D1/DSMC_CSN2/VO_LCDC_D1<br/>GPIO1_D2_d| <div className='green'>11</div>  |<div className='green'>12</div>|GPIO1_D1_d/DSMC_SLV_D7<br/>RM_IO29UART5_RTSN_M1/DSM_AUD_LP_M0<br/>FLEXBUS0_D2/DSMC_DQS1/VO_LCDC_D2|57|
| 52 |DSMC_SLV_D2/FLEXBUS0_D7<br/>DSMC_D11/VO_LCDC_D7<br/>GPIO1_C4_d | <div className='green'>13</div>  | <div className='green'>14</div> |GPIO1_C5_d<br/>DSMC_SLV_D3/FLEXBUS0_D6<br/>DSMC_D12/VO_LCDC_D6|53|
|51  |DSMC_SLV_D1/RM_IO28/SAI2_SDO_M1<br/>FLEXBUS1_CSN_M5/FLEXBUS0_D8<br/>DSMC_D10/VO_LCDC_D8<br/>GPIO1_C3_d | <div className='green'>15</div>  | <div className='green'>16</div> |GPIO1_C2_d<br/>DSMC_SLV_D0/RM_IO27SAI2_SDI_M1<br/>FLEXBUS0_CSN_M5/DSM_AUD_RP_M0<br/>FLEXBUS0_D9/DSMC_D9/VO_LCDC_D9| 50 |
|  |  +3.3V | <div className='red'>17</div> | <div className='green'>18</div> |GPIO1_C1_d/DSMC_SLV_DQS0/SAI2_MCLK_M1<br/>FLEXBUS1_CSN_M4/DSM_AUD_RN_M0<br/>FLEXBUS0_CLK/DSMC_D8/VO_LCDC_D10    |  49 |
| 48 |DSMC_SLV_CLK/FLEXBUS0_CSN_M4<br/>DSMC_INT1/FLEXBUS1_CLK<br/>DSMC_RESETN/VO_LCDC_D11<br/>GPIO1_C0_d| <div className='green'>19</div>  | <div className='green'>20</div> |SARADC_IN2/GPIO4_B2_z| 138  |
| 46 |FLEXBUS0_CSN_M3/FLEXBUS0_D11<br/>FLEXBUS1_D14/DSMC_CSN0<br/>VO_LCDC_D13/GPIO1_B6_d| <div className='green'>21</div>  | <div className='green'>22</div> |GPIO1_B7_d<br/>FLEXBUS1_CSN_M3/FLEXBUS0_D10<br/>FLEXBUS1_D15/DSMC_RDYN/VO_LCDC_D1 | 47  |
| 44 |FLEXBUS0_CSN_M2/FLEXBUS0_D13<br/>FLEXBUS1_D12/DSMC_D6<br/>VO_LCDC_D15GPIO1_B4_d| <div className='green'>23</div>  | <div className='green'>24</div> |GPIO1_B5_d<br/>FLEXBUS1_CSN_M2/FLEXBUS0_D12<br/>FLEXBUS1_D13/DSMC_D7/VO_LCDC_D14 | 45 |
| |  GND | <div className='black'>25</div>  | <div className='green'>26</div> |GPIO1_B3_d<br/>RM_IO26/SAI2_LRCK_M1FLEXBUS1_CSN_M1<br/>FLEXBUS0_D14/FLEXBUS1_D11<br/>DSMC_INT3/VO_LCDC_D16|     43      |
|  41 |RM_IO24/UART5_CTSN_M1<br/>FLEXBUS1_CSN_M0/FLEXBUS1_D9<br/>DSMC_CSN1/VO_LCDC_D184<br/>GPIO1_B1_d|  <div className='green'>27</div>  | <div className='green'>28</div> |GPIO1_B2_d<br/>RM_IO25/SAI2_SCLK_M1FLEXBUS0_CSN_M1<br/>FLEXBUS0_D15/FLEXBUS1_D10<br/>DSMC_INT2/VO_LCDC_D17| 42 |
|40  |FLEXBUS0_CSN_M0/FLEXBUS1_D8<br/>DSMC_D5/VO_LCDC_D19<br/>GPIO1_B0_d| <div className='green'>29</div>  | <div className='black'>30</div> |    GND     |           |
|38 |FLEXBUS1_D6/DSMC_D3<br/>VO_LCDC_D21/GPIO1_A6_d| <div className='green'>31</div>  | <div className='green'>32</div> |GPIO1_A7_d/FLEXBUS1_D7<br/>DSMC_D4/VO_LCDC_D20|    39     |
| 37  |FLEXBUS1_D5/DSMC_D2VO_LCDC_D22<br/>GPIO1_A5_d| <div className='green'>33</div>  | <div className='black'>34</div> |    GND     |      |
| 35  |FLEXBUS1_D3/DSMC_D0/VO_LCDC_CLK<br/>GPIO1_A3_d| <div className='green'>35</div>  | <div className='green'>36</div> |GPIO1_A4_d/FLEXBUS1_D4<br/>DSMC_D1/VO_LCDC_D23   |    36      |
|33 |DSMC_SLV_INT/DSMC_INT0<br/>FLEXBUS1_D1/DSMC_CLKN<br/>VO_LCDC_VSYNC/GPIO1_A1_d | <div className='green'>37</div>  | <div className='green'>38</div> |GPIO1_A2_d/FLEXBUS1_D2<br/>DSMC_DQS0/VO_LCDC_HSYNC|     34     |
| |  GND | <div className='black'>39</div>  | <div className='green'>40</div> |GPIO1_A0_d/FLEXBUS1_D0<br/>DSMC_CLKP/VO_LCDC_DEN|     32     |

</div>  
</details>

<details>
    <summary>
    12-PIN Cabeçalho
    </summary>

| Fixar  | Tarefa   | Descrição                  | Fixar  | Tarefa   | Descrição                  |
    :--------: | :---------: | :--------: |  :--------: |  :--------: |  :--------: | 
| 1    | RS485_A      | Sinal diferencial RS485 (+) | 2    | RS485_B      | Sinal diferencial RS485 (-) |
| 3    | CAN_L        | CAN Sinal diferencial de barramento (baixo) | 4    | CAN_H        | CAN Sinal diferencial de barramento (alto) |
| 5    | GND          | Aterramento do Sistema              | 6    | VBAT_RTC    | Entrada de bateria do relógio em tempo real RTC |
| 7    | MICIN_P      | Entrada de microfone (+) (diferencial) | 8    | MICIN_N      | Entrada de microfone (-) (diferencial) |
| 9    | MICIN_P      | Entrada de microfone (+) (canal alternativo) | 10   | MICIN_N      | Entrada de microfone (-) (canal alternativo) |
| 11   | SPK_P        | Saída de alto-falante (+) (diferencial) | 12  | SPK_N        | Saída de alto-falante (-) (diferencial) |
</details>

### FLEXBUS {#flexbus}
<details>
    <summary>
    Correspondência FLEXBUS
    </summary>

| Pino J8002 | Tarefa  |    número GPIO     | FlexBUS0 |
 :--------: | :---------: | :--------: |  :--------: | 
| 1~8  | DSMC_* / FLEXBUS1_D0~D7  | GPIO1_A0~A7 | Somente entrada       |
| 9    | DSMC_D5 / FLEXBUS1_D8    | GPIO1_B0    | FLEXBUS0_CSN_M0  |
|11    | CAN1_TX / FLEXBUS1_D10   | GPIO1_B2    | FLEXBUS0_D15
|12~16 | CAN1_RX … DSMC_RDYN      | GPIO1_B3~B7 | FLEXBUS0_D14~D10 |
|18    | DSM_AUD_RN               | GPIO1_C1    | FLEXBUS0_CLK     |
|19    | DSM_AUD_RP               | GPIO1_C2    | FLEXBUS0_D9      |
|20~24 | MIPI_DSI_TE ~ RMII1_RSTn | GPIO1_C3~C7 | FLEXBUS0_D8~D4   |
|25    | USB20_OTG1_DRV_H         | GPIO1_D0    | FLEXBUS0_D3      |
|26    | UART4_RTSN               | GPIO1_D1    | FLEXBUS0_D2      |
|27    | UART4_RX                 | GPIO1_D2    | FLEXBUS0_D1      |
|28    | UART4_TX                 | GPIO1_D3    | FLEXBUS0_D0      |
</details>

Sempre acreditamos que os melhores produtos surgem de conversas profundas com os usuários. Obrigado a um profissional em nossa comunidade de código aberto que identificou áreas de melhoria em nossa documentação ArmSoM-CM1 e construiu proativamente o 
[ArmSoM CM1 — Plug-in do Código Claude](https://github.com/savaughn/armsom) para nós, tornando mais fácil para os usuários entenderem claramente o mapeamento do FLEXBUS em ArmSoM-CM1.

<span id="product-resources" className="armsom-section-anchor" />

## Recursos de Desenvolvimento {#development-resources}

### Código-fonte do SDK {#sdk-source-code}
<div class="cards">
    <a href="https://github.com/ArmSoM/rk3506-rkr4.2-sdk" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📚</i>
            </div>
            <div class="content">
                <h2>Código Fonte</h2>
                <p>Linux para placas de desenvolvimento ARM</p>
            </div>
        </div>
    </a>
</div>

<span id="flash-images" className="armsom-section-anchor" />

### Imagens Oficiais {#official-images}

A equipe ArmSoM usa Buildroot como base para o sistema operacional oficial CM1. [Como atualizar a imagem do sistema?](/getting-start/flash-img)📤

Os seguintes sistemas foram testados e validados por ArmSoM:

Endereço da unidade na nuvem:

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Link do Google Drive</span>
</a>

| logotipo | Descrição | Baixar|
|:--------: | :---------: | :--------: |
|raiz de construção | **raiz de construção para CM1:** <br/> Linux Kernel 6.1, suporte RT-Thread 4.1, <br/> suporta programas bare metal, suporta AMP heterogêneo multi-core, <br/> Patches em tempo real Preempt-RT/Xenomai, <br/> estrutura de UI leve LVGL. |[Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Recursos de hardware {#hardware-resources}

Obtenha CM1 Esquemas, arquivos DXF e outros recursos de hardware.

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Link do Google Drive</span>
</a>
<br/>

<div class="cards">
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>CM1SCH</h2>
            </div>
        </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>CM1 2D Desenho</h2>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>CM1 Mapa do Designador de Referência</h2>
        </div>
    </div>
</a>
</div>

<span id="product-manual" className="armsom-section-anchor" />

## Manual do usuário {#user-manual}

:::tip

O texto a seguir usa o kit CM1 para representar CM1+CM1-IO

:::

<span id="flash-tools" className="armsom-section-anchor" />

### Preparação de ferramentas {#tool-preparation}

Prepare a fonte de alimentação do kit e escolha a memória NAND integrada ou um cartão microSD para a inicialização. Os demais itens dependem do uso.

| Uso | O que preparar |
| --- | --- |
| Alimentar o kit | CM1 + CM1-IO V1.1 e uma fonte (12 V DC, 2 A) com plugue cilíndrico com diâmetro externo de 5,5 mm, compatível com o pino central de 2,0 mm da entrada. |
| Gravar na memória NAND integrada | Conecte a porta USB-C de CM1 ao computador com um cabo USB-C de dados. Mantenha a placa alimentada durante a gravação. |
| Inicializar pelo microSD | Um cartão microSD (TF) de pelo menos 8 GB, classe 10 ou superior, e um leitor de cartões. |
| Periféricos opcionais | Para o console serial, use um adaptador USB-TTL. Conforme a necessidade, prepare um cabo Ethernet, uma tela LCD, um cabo de áudio para o conector de 0,8 mm ou fones de ouvido de 3,5 mm. |

A ArmSoM testou estes cartões SanDisk: microSD de 32 GB para desenvolvimento, cartões de 32 GB para câmeras veiculares ou de vigilância para uso contínuo, 8 GB classe 10 e microSDXC de 128 GB classe 10 (48 MB/s).

#### Acessórios {#accessories}

Nossos acessórios oficiais projetados para o Kit ArmSoM-CM1 visam ajudá-lo a obter o melhor desempenho do seu computador.

<div class="cards">
<a href="./armsom-display-7-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-7hd.png')} alt="ArmSoM Display 7 HD"/>
    </div>
    <div class="card-content">
        <h2>Display-7-hd</h2>
        <p>Uma tela sensível ao toque de 7 polegadas adequada para projetos interativos como sistemas de entretenimento e painéis de informações.</p>
    </div>
</div>
</a>
</div>

### Alimentação {#power-supply}

Para usar o kit, conecte a fonte de 12 V CC ao conector cilíndrico da placa base CM1-IO. Quando usado separadamente, o módulo CM1 pode receber 5 V pela sua porta USB-C.

### Opções de gravação {#selection-of-burning-method}

<FlashOptions model="cm1" />

## Testes de interfaces e desempenho {#interface-usage}

Se você estiver usando o Kit CM1 pela primeira vez, familiarize-se com cada produto [interface de hardware](#cm1-io-hardware-interface).

Se iniciou sessão como `root` no Buildroot, omita `sudo` nos comandos abaixo.

### Porta de depuração {#debug-port}


<img src="/img/cm/armsom-cm1-debug.png" alt="CM1-IO USB to TTL serial connection" width="400" style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

Conecte o cabo serial USB ao TTL conforme mostrado abaixo:

| CM1-IO       | conectar  | porto |
| --------------- | ----- | ------ |
| **GND** (pino 6) | ---> | GND |
| **TX** (pino 8)  | ---> | RX |
| **RX** (pino 10) | ---> | TX |

O PC também pode se conectar à interface Type-C para depuração adb

### gmac {#gmac}

1. Primeiramente, insira uma extremidade do cabo Ethernet na interface Ethernet do Kit CM1, conecte a outra extremidade do cabo ao roteador e certifique-se de que a rede esteja desobstruída
2. Após o sistema ser iniciado, ele atribuirá automaticamente um endereço IP à placa Ethernet através de DHCP, sem qualquer outra configuração necessária
3. O comando para visualizar endereços IP no sistema Linux do CM1 Kit é o seguinte
```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
2: can0: <NOARP,ECHO> mtu 16 qdisc noop state DOWN group default qlen 10
    link/can
3: eth0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether 16:b1:42:f4:f6:69 brd ff:ff:ff:ff:ff:ff
4: eth1: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether 32:81:2f:73:98:c8 brd ff:ff:ff:ff:ff:ff
5: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether cc:64:1a:61:e9:b5 brd ff:ff:ff:ff:ff:ff
```

4. Use a ferramenta ping para determinar se a rede está conectada.

O comando para testar a conectividade de rede é o seguinte. O comando ping pode ser interrompido pressionando a tecla de atalho Ctrl+C
```bash
armsom@armsom:~$ ping www.baidu.com
PING www.a.shifen.com (183.2.172.185): 56 data bytes
64 bytes from 183.2.172.185: icmp_seq=0 ttl=53 time=8.370 ms
64 bytes from 183.2.172.185: icmp_seq=1 ttl=53 time=8.917 ms
64 bytes from 183.2.172.185: icmp_seq=2 ttl=53 time=8.511 ms
64 bytes from 183.2.172.185: icmp_seq=3 ttl=53 time=8.673 ms
^C
--- www.a.shifen.com ping statistics ---
4 packets transmitted, 4 packets received, 0% packet loss
round-trip min/avg/max/stddev = 8.370/8.618/8.917/0.203 ms
```

### WIFI {#wifi}

#### Estação Wi-Fi {#wifi-station}

O modo Wi-Fi Station é um modo operacional que permite que um dispositivo Wi-Fi se conecte a uma rede Wi-Fi e se comunique com outros dispositivos.

<details className="armsom-terminal-details">
<summary>Veja comandos completos e saída do terminal</summary>

```bash
armsom@armsom:~$ sudo ifconfig wlan0 up #Open wlan0
armsom@armsom:~$ ifconfig -a
armsom@armsom:~$ ifconfig -a
can0 Link encap:UNSPEC HWaddr 00-00-00-00-00-00-00-00-00-00-00-00-00-00-00-00
NOARP MTU:16 Metric:1
RX packets:0 errors:0 dropped:0 overruns:0 frame:0
TX packets:0 errors:0 dropped:0 overruns:0 carrier:0
collisions:0 txqueuelen:10
RX bytes:0 (0.0 B) TX bytes:0 (0.0 B)
Interrupt:45

eth0 Link encap:Ethernet HWaddr 9E:3C:0C:CC:4D:1D
UP BROADCAST MULTICAST MTU:1500 Metric:1
RX packets:0 errors:0 dropped:0 overruns:0 frame:0
TX packets:0 errors:0 dropped:0 overruns:0 carrier:0
collisions:0 txqueuelen:1000
RX bytes:0 (0.0 B) TX bytes:0 (0.0 B)
Interrupt:54 Base address:0x2000

eth1 Link encap:Ethernet HWaddr A2:3C:0C:CC:4D:1D
UP BROADCAST MULTICAST MTU:1500 Metric:1
RX packets:0 errors:0 dropped:0 overruns:0 frame:0
TX packets:0 errors:0 dropped:0 overruns:0 carrier:0
collisions:0 txqueuelen:1000 RX bytes:0 (0.0 B) TX bytes:0 (0.0 B)
Interrupt:56 Base address:0x2000

lo Link encap:Local Loopback
inet addr:127.0.0.1 Mask:255.0.0.0
UP LOOPBACK RUNNING MTU:65536 Metric:1
RX packets:578 errors:0 dropped:0 overruns:0 frame:0
TX packets:578 errors:0 dropped:0 overruns:0 carrier:0
collisions:0 txqueuelen:1000
RX bytes:28940 (28.2 KiB) TX bytes:28940 (28.2 KiB)

wlan0 Link encap:Ethernet HWaddr CC:64:1A:61:E8:19
BROADCAST MULTICAST MTU:1500 Metric: 1
RX packets: 0 errors: 0 dropped: 0 overruns: 0 frame: 0
TX packets: 0 errors: 0 dropped: 0 overruns: 0 carrier: 0
collisions: 0 txqueuelen: 1000
RX bytes: 0 (0.0 B) TX bytes: 0 (0.0 B)
armsom@armsom:~$ connmanctl #Enter the Wi-Fi console
connmanctl> enable wifi #Enable Wi-Fi, enabled by default
connmanctl> agent on #Turn on the agent
connmanctl> scan wifi #Turn on Wi-Fi scanning, supports multiple scans
connmanctl> services #List scanned Wi-Fi networks
connmanctl> services
 TP-Link_210A         wifi_cc641a61e819_54502d4c696e6b5f32313041_managed_psk
    lulu                 wifi_cc641a61e819_6c756c75_managed_psk
    Triductor_5GAp       wifi_cc641a61e819_547269647563746f725f35474170_managed_none
    OrayBox-2.4G-FD5C    wifi_cc641a61e819_4f726179426f782d322e34472d46443543_managed_none
    R4R-2G               wifi_cc641a61e819_5234522d3247_managed_psk
                         wifi_cc641a61e819_hidden_managed_psk
    R3mini_Router2G      wifi_cc641a61e819_52336d696e695f526f757465723247_managed_psk
    R4R-5G               wifi_cc641a61e819_5234522d3547_managed_psk
    lulu_5G              wifi_cc641a61e819_6c756c755f3547_managed_psk
    OrayBox-5G-FD5C      wifi_cc641a61e819_4f726179426f782d35472d46443543_managed_none
    ydtx                 wifi_cc641a61e819_79647478_managed_psk
    Tri_Mesh_FH_         wifi_cc641a61e819_5472695f4d6573685f46485f_managed_psk
    Triductor_2GAp       wifi_cc641a61e819_547269647563746f725f32474170_managed_none
    R3mini_Router5G      wifi_cc641a61e819_52336d696e695f526f757465723547_managed_psk
    DIRECT-a4-HP M227f LaserJet wifi_cc641a61e819_4449524543542d61342d4850204d32323766204c617365724a6574_managed_psk
    CFG_2G               wifi_cc641a61e819_4346475f3247_managed_psk
                         wifi_cc641a61e819_hidden_managed_none
    Kingstar-Lo          wifi_cc641a61e819_4b696e67737461722d4c6f_managed_psk
    jachunfree_5         wifi_cc641a61e819_6a616368756e667265655f35_managed_psk
    ChinaNet-mbCu-5G     wifi_cc641a61e819_4368696e614e65742d6d6243752d3547_managed_psk
    HH-V-1               wifi_cc641a61e819_48482d562d31_managed_psk
    ChinaNet-2MNZ        wifi_cc641a61e819_4368696e614e65742d324d4e5a_managed_psk
    ChinaNet-AtTi        wifi_cc641a61e819_4368696e614e65742d41745469_managed_psk
    ChinaNet-mbCu        wifi_cc641a61e819_4368696e614e65742d6d624375_managed_psk
    recynova             wifi_cc641a61e819_726563796e6f7661_managed_psk
    DIRECT-sk-HUAWEI PixLab X1 wifi_cc641a61e819_4449524543542d736b2d485541574549205069784c6162205831_managed_psk
    ChinaNet-AtTi-5G     wifi_cc641a61e819_4368696e614e65742d417454692d3547_managed_psk
    recynova-5G          wifi_cc641a61e819_726563796e6f76612d3547_managed_psk
    Eureka-office        wifi_cc641a61e819_457572656b612d6f6666696365_managed_psk
    BTWIFI6-042426       wifi_cc641a61e819_425457494649362d303432343236_managed_psk
    Eureka-guest         wifi_cc641a61e819_457572656b612d6775657374_managed_psk
    ACCO-TEST            wifi_cc641a61e819_4143434f2d54455354_managed_psk
    Kingstar-Lo-5G       wifi_cc641a61e819_4b696e67737461722d4c6f2d3547_managed_psk
    jachun_link5g        wifi_cc641a61e819_6a616368756e5f6c696e6b3567_managed_psk
    ChinaNet-Ns24        wifi_cc641a61e819_4368696e614e65742d4e733234_managed_psk
    CMCC-YM6M            wifi_cc641a61e819_434d43432d594d364d_managed_none
```

</details>
Na lista de Wi-Fi verificada, use connect XXXX para conectar.

```bash
connmanctl> connect wifi_cc641a61e819_79647478_managed_psk
connmanctl> exit #Exit the terminal.
```
Após a conexão bem-sucedida, use o comando ifconfig para visualizar o endereço IP obtido por wlan0.

```bash
armsom@armsom:~$ ping www.baidu.com
```

### BT {#bt}

**1. Ver Bluetooth**

```bash
armsom@armsom:~$ hciconfig -a
hci0:   Type: Primary  Bus: USB
        BD Address: CC:64:1A:61:E9:B6  ACL MTU: 1021:6  SCO MTU: 255:12
        UP RUNNING
        RX bytes:824 acl:0 sco:0 events:63 errors:0
        TX bytes:2289 acl:0 sco:0 commands:63 errors:0
        Features: 0xff 0xff 0xff 0xfa 0xdb 0xbf 0x7b 0x87
        Packet type: DM1 DM3 DM5 DH1 DH3 DH5 HV1 HV2 HV3
        Link policy: RSWITCH HOLD SNIFF PARK
        Link mode: PERIPHERAL ACCEPT
        Name: 'BlueZ 5.77'
        Class: 0x000414
        Service Classes: Unspecified
        Device Class: Audio/Video, Loudspeaker
        HCI Version: 5.2 (0xb)  Revision: 0xddc8
        LMP Version: 5.2 (0xb)  Subversion: 0x1141
        Manufacturer: Realtek Semiconductor Corporation (93)
```
**bluetoothctl**
```bash
armsom@armsom:~$ bluetoothctl
```
**Digite o seguinte comando para conectar**
```bash
[bluetooth]# power on
[bluetooth]# agent on
[bluetooth]# default-agent
[bluetooth]# scan on
[bluetooth]# pair yourDeviceMAC
```

### USB {#usb}

**USB armazenamento**
1. Primeiro, insira a unidade flash USB ou o disco rígido portátil USB na interface USB do kit CM1
2. Se você puder ver a saída do sdX executando o comando a seguir, isso indica que o reconhecimento da unidade USB foi bem-sucedido
```
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0  122880000 sda
```
3. O comando mount pode ser usado para montar uma unidade USB em/mnt, e então os arquivos na unidade USB podem ser visualizados

```
armsom@armsom:~$ sudo mount /dev/sda1 /mnt
```

4. Após a montagem, você pode usar o `df - h` comando para visualizar o uso da capacidade e os pontos de montagem da unidade flash USB

```
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /mnt
```

### áudio {#audio}

<figure className="armsom-doc-figure"><a href="/img/cm/armsom-cm1-sound.png" target="_blank" rel="noopener noreferrer"><img src="/img/cm/armsom-cm1-sound.png" alt="CM1-IO audio wiring" loading="lazy" /></a><figcaption>CM1-IO fiação de áudio · Clique para ver a imagem</figcaption></figure>
Verifique a placa de som no sistema.

```bash
armsom@armsom:~$ aplay -l
**** List of PLAYBACK Hardware Devices ****
card 0: rockchiprk730 [rockchip-rk730], device 0: dailink-multicodecs HiFi-0 [dailink-multicodecs HiFi-0]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
```

gravação de som
```bash
arecord -D hw:0,0 -f S16_LE -t wav -c2 -r 16000 -d 5 /userdata/t.wav
```

reprodução
```bash
aplay /userdata/t.wav
```

## Declaração de longevidade do produto {#product-longevity-statement}

ArmSoM-CM1 será produzido pelo menos até julho 2035.

## Comprar amostras {#purchase-samples}

ArmSoM Site Independente: [https://item.taobao.com/item.htm?ft=t&id=965592864051](https://item.taobao.com/item.htm?ft=t&id=965592864051)

ArmSoM Loja Oficial AliExpress:

ArmSoM Loja Oficial Taobao: [https://item.taobao.com/item.htm?ft=t&id=965592864051](https://item.taobao.com/item.htm?ft=t&id=965592864051)

Para OEM e ODM, entre em contato com: sales@armsom.org

## Notas importantes {#important-notes}

:::caution [Proteção contra descarga eletrostática (ESD)]
1. Sempre use uma pulseira antiestática ou tome precauções contra descargas eletrostáticas antes de manusear o dispositivo para evitar danos.
2. A montagem deve ser realizada em um ambiente controlado por ESD. Evite a operação em condições secas e de baixa umidade.
3. Quando não estiver em uso, guarde o dispositivo em uma embalagem antiestática em um ambiente com temperatura controlada e baixa umidade.
4. Evite fricção ou colisão ao manusear o dispositivo para evitar a geração de eletricidade estática.
5. Manuseie o dispositivo pelas bordas, evitando contato direto com chips da placa-mãe.
6. Não conecte ou desconecte cabos ou outros dispositivos enquanto o sistema estiver ligado para evitar danos causados por picos de corrente.
7. Antes de conectar/desconectar interfaces de expansão GPIO/MIPI, desligue o dispositivo e desconecte o cabo de alimentação.

:::

:::danger
perigo [Gestão Térmica]

Sem medidas eficazes de resfriamento, a temperatura da superfície do SoC principal pode exceder 60°C. Evite o contato direto com o SoC e os indutores de energia circundantes para evitar queimaduras. Garanta ventilação adequada ao redor do dispositivo durante a operação. Não coloque o SBC sob luz solar direta. Recomenda-se usar o oficial [Kit de ventilador e dissipador de calor](./sige-active-cooling-kit) ou [Caso faça você mesmo](./sige-diy-case1), ou soluções de resfriamento adequadas de terceiros para garantir desempenho térmico ideal.

:::
