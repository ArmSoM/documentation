---
description: "Documentação técnica oficial ArmSoM para ArmSoM Display 10 HD. Encontre especificações de produtos, etapas de configuração, orientações de uso e referências de desenvolvimento incorporadas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "ArmSoM Display 10 HD"]
image: /img/armsom-social-card.png
sidebar_label: "Tela 10 HD"
sidebar_position: 18
slug: /armsom-display-10-hd
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM Tela 10 HD {#armsom-display-10-hd}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">Introdução do produto</a><a href="#compatibility">Compatibilidade</a><a href="#general-information">Informações gerais</a><a href="#pinout">Pinagem</a><a href="#resources">Recursos</a><a href="#purchase-samples">Comprar amostras</a></nav>

## 1. Introdução do produto {#product-introduction}

O modelo de display ArmSoM Display 10 HD1 é um módulo ALL O' clock TFT LCD (Thin Film Transistor Liquid Crystal Display). Este modelo é composto por um painel LCD TFT, um circuito de acionamento e uma luz de fundo, e também possui uma área de exibição ativa medida diagonalmente de 10.1 polegadas com resolução FHD (1200 horizontal por 1920 pixel vertical) em um arranjo de listras. Exibir 16.7M cores por entrada de sinal RGB de 8 bits.

Adequado para projetos interativos como tablets, sistemas de entretenimento e painéis de informações.

<figure className="armsom-doc-figure">
  <a href="/img/accessories/armsom-display-10hd.png" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/armsom-display-10hd.png')} alt="armsom-display-10hd" /></a>
  <figcaption>armsom-display-10hd</figcaption>
</figure>


<span id="doc-section-1" className="armsom-section-anchor" />

## 2. Compatibilidade {#compatibility}
- Sige 3/5/7
- CM5
- LM7 & W3

<span id="doc-section-2" className="armsom-section-anchor" />

## 3. Informações gerais {#general-information}
- Dimensão do contorno: 143×228.70×2.25 (TYP.) mm 
- Área de exibição: 135.36(H)×216.58(V) mm 
- Número de pixels: 1200RGB(H)×1920(V) pixels 
- Distância de pixel: 0.1128 (H)×0.1128(V) mm 
- Arranjo de pixels: faixa vertical RGB 
- Modo de exibição: IPS 
- Tratamento de superfície: AG 
- Luz de fundo: LED branco 
- Interface do sistema: 4 pista MIPI 
- NTSC: 72（tipo）% 
- Direção de visualização: TODOS VIEW 
- Consumo de energia: mW a definir


<span id="doc-section-3" className="armsom-section-anchor" />

## 4. Pinagem {#pinout}
|N.º do pino| SYMBOL| Descrição |
| -------- | ----------- | ----------- |
|1| NC| OPEN 
|2-3| VDDIN | FONTE DE ENERGIA 3.3V
|4| GND| Terreno 
|5| RESET| Sinal de reinicialização global,=VDDIN 
|6| NC| OPEN 
|7| GND |Terreno 
|8| MIPI_TDN0| MIPI entrada de dados. 
|9| MIPI_TDP0| MIPI entrada de dados. 
|10| GND| Terreno 
|11| MIPI_TDN1| MIPI entrada de dados. 
|12| MIPI_TDP1 |MIPI entrada de dados. 
|13| GND| Terreno 
|14| MIPI_TCN |MIPI entrada de relógio. 
|15| MIPI_TCP| MIPI entrada de relógio. 
|16| GND| Terreno 
|17| MIPI_TDN2| MIPI entrada de dados. 
|18| MIPI_TDP2 |MIPI entrada de dados. 
|19| GND| Terreno 
|20| MIPI_TDN3 |MIPI entrada de dados. 
|21| MIPI_TDP3| MIPI entrada de dados. 
|22| GND | Terreno
|23-24| NC| OPEN 
|25| GND| Terreno 
|26| NC| OPEN 
|27| CABC |PWM sinal de controle para driver de LED 
|28-29| NC |OPEN 
|30| GND| Terreno 
|31-32| LEDK |Cátodo LED 
|33-38| NC |OPEN 
|39-40| LEDA |Ânodo LED
<span id="doc-section-4" className="armsom-section-anchor" />

## 5. Recursos {#resources}
<div class="cards">
    <a href="https://drive.google.com/file/d/13BqkwRQGyNxGWXQ_LBf9IrNkQIbPgAB4/view?usp=drive_link" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📚</i>
            </div>
            <div class="content">
                <h2>armsom-10HD.dwg</h2>
            </div>
        </div>
    </a>
    <a href="https://drive.google.com/drive/folders/1thrBg90Zbeda20YROLaKWQCQYW65OX6S" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📜</i>
            </div>
            <div class="content">
                <h2>armsom-10HD.pdf</h2>
            </div>
        </div>
    </a>

</div>

<span id="doc-section-5" className="armsom-section-anchor" />

## 6. Comprar amostras {#purchase-samples}

ArmSoM loja on-line: [https://www.armsom.org/product-page/armsom-display-10-hd](https://www.armsom.org/product-page/armsom-display-10-hd)
 
ArmSoM Loja online Aliexpress: [https://aliexpress.com/item/3256806439494827.html](https://aliexpress.com/item/3256806439494827.html) 

ArmSoM Loja Taobao: [https://item.taobao.com/item.htm?id=770587380434](https://item.taobao.com/item.htm?id=770587380434)

OEM e ODM, entre em contato com: sales@armsom.org
