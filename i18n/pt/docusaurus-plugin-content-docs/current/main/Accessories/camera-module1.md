---
description: "Documentação técnica oficial ArmSoM para ArmSoM Módulo de câmera 1. Encontre especificações de produtos, etapas de configuração, orientações de uso e referências de desenvolvimento incorporadas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "ArmSoM  Camera Module 1"]
image: /img/accessories/armsom-camera-module1.png
sidebar_label: "Módulo de câmera 1"
slug: /armsom-camera-module1
sidebar_position: 15
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM Módulo de câmera 1 {#armsom-camera-module-1}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">Introdução do produto</a><a href="#compatibility">Compatibilidade</a><a href="#pinout">Pinagem</a><a href="#purchase-samples">Comprar amostras</a></nav>

## 1. Introdução do produto {#product-introduction}

ArmSoM usa uma câmera 4K ultra clara de alto desempenho ov13850.

O módulo OV13850 possui as seguintes características:
* Tamanho do pixel: 1.12 μm × 1.12 μm
* 13 milhões de pixels, 30fps
* Suporta tamanhos de imagem de 13.2MP (4224 x 3136), 10MP (4224 x 2376), 2K (2112 x 1568), EIS1080P (2112 x 1188), EIS 720P (1408 x 792), etc.
Controle de barramento serial de fio duplo (SCCB)
* Saída serial de até 4 canais MIPI
* Faixa de temperatura de trabalho: 0 ℃~60 ℃, faixa de temperatura de armazenamento: -30 ℃~80 ℃

<figure className="armsom-doc-figure" style={{maxWidth: 310}}>
  <img src={useBaseUrl('/img/accessories/camera-module1-front.webp')} width="848" height="848" style={{height: 'auto'}} alt="Vista frontal do ArmSoM Camera Module 1 com a lente e o conector do cabo" />
  <figcaption>Vista frontal do módulo de câmera</figcaption>
</figure>


<span id="doc-section-1" className="armsom-section-anchor" />

## 2. Compatibilidade {#compatibility}
- Sige 3/5/6/7
- LM7 & W3
- CM5 / CM7S
- AIM5 / AIM7

<span id="doc-section-2" className="armsom-section-anchor" />

## 3. Pinagem {#pinout}

<figure className="armsom-doc-figure" style={{maxWidth: 1040}}>
  <img src={useBaseUrl('/img/accessories/camera-module1-ribbon.webp')} width="1640" height="365" style={{height: 'auto'}} alt="ArmSoM Camera Module 1 com o cabo flexível FPC conectado" />
  <figcaption>Módulo de câmera com o cabo flexível FPC conectado</figcaption>
</figure>

|N.º do pino| SYMBOL| Descrição |
| -------- | ----------- | ----------- |
|1| GND| Terreno
|2| CSI_RX_D3N| Canal 3 sinal negativo diferencial
|3| CSI_RX_D3P| Canal 3 sinal positivo diferencial
|4| GND| Terreno 
|5| CSI_RX_D2N| Canal 2 sinal negativo diferencial
|6| CSI_RX_D2P| Canal 2 sinal positivo diferencial
|7| GND |Terreno 
|8| NC | NC
|9| NC | NC
|10| GND| Terreno 
|11| CSI_RX_D1N | Canal 1 sinal negativo diferencial
|12| CSI_RX_D1P |Canal 1 sinal positivo diferencial
|13| GND| Terreno 
|14| CSI_RX_D0N |Canal 0 sinal negativo diferencial 
|15| CSI_RX_D0P| Canal 0 sinal positivo diferencial
|16| GND| Terreno 
|17| CSI_RX_CLK0N|sinal negativo diferencial do clock de saída
|18| CSI_RX_CLK0P|sinal positivo diferencial do clock de saída
|19| MIPI_VSYNC| Sinal de sincronização de quadro
|20| MIPI_CLKOUT |sinal de relógio
|21| NC | NC
|22| NC | NC
|23| MIPI_CSI_PDN| sinal de controle
|24| I2C_SCL| I2C sinal de relógio
|25| I2C_SDA| I2C sinal de dados 
|26|  NC | NC
|27| RESET| Sinal de reinicialização global
|28-29| VCC_3V3 |VCCIO 
|30-31| VCC_5V0 |VCCIO 
<br/>
<div class="cards">
    <a href="https://drive.google.com/file/d/1A4pPL4b7qqqc8NED2NxWfeoRC7hlyvSu/view?usp=drive_link" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📚</i>
            </div>
            <div class="content">
                <h2>ArmSoM Módulo de câmera 1</h2>
            </div>
        </div>
    </a>
</div>

<span id="doc-section-3" className="armsom-section-anchor" />

## 4. Comprar amostras {#purchase-samples}
ArmSoM loja on-line: [https://www.armsom.org/product-page/camera-module-1](https://www.armsom.org/product-page/camera-module-1)
 
ArmSoM Loja online Aliexpress: [https://aliexpress.com/item/3256806937514891.html](https://aliexpress.com/item/3256806937514891.html) 

ArmSoM Loja Taobao: [https://item.taobao.com/item.htm?ft=t&id=802634842391](https://item.taobao.com/item.htm?ft=t&id=802634842391)

OEM e ODM, entre em contato com: sales@armsom.org
