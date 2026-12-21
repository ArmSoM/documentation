---
title: "ArmSoM AIM7 | RK3588 Documentação do módulo de computação"
description: "ArmSoM AIM7 é um módulo de computação RK3588 para IA de ponta e desenvolvimento multimídia, combinando uma CPU de 8-core, desempenho de NPU de até 6 TOPS, opções de memória e expansão de placa transportadora."
keywords: [ArmSoM AIM7, RK3588 compute module, edge AI module, embedded multimedia, carrier board]
sidebar_label: "AIM7"
sidebar_position: 3
slug: /armsom-aim7
image: /img/aim/aim7.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-aim7" className="armsom-section-anchor" />

<ProductIntro model="aim7" title="Introdução do produto: AIM7" />

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## AIM7 Visão geral {#overview}

ArmSoM-AIM7 usa Rockchip RK3588, um processador 64 de oito núcleos carro-chefe da nova geração com uma frequência principal de até 2.4GHz, 6 TOPS NPU de poder de computação e pode ser equipado com até 32GB de grande memória. Sua interface é compatível com Jetson Nano, enquanto a interface PCIe foi atualizada para PCIe 3.0 4-lane e PCIe 2.1 1-lane.

:::tip
[Bem-vindo à documentação do RK3588AI Module7! O RK3588AI Módulo7 está atualmente em fase de pré-aquecimento do crowdfunding. Fique ligado nas últimas atualizações assinando nossa campanha！](https://www.crowdsupply.com/armsom/rk3588-ai-module7)
:::

![ArmSoM-AIM7](/img/aim/aim7.png)

<div className="armsom-image-caption">ArmSoM-AIM7</div>


AIM7 pode ser aplicado a ARM PC, computação de ponta, servidor em nuvem, inteligência artificial, computação em nuvem, realidade virtual/aumentada, blockchain, NVR inteligente e outros campos.


:::tip
 Rockchip RK3588
- [ArmSoM-Sige7](./armsom-sige7) SBC com IA;
- [ArmSoM-AIM7](./armsom-aim7) AIM7 placa principal, [ArmSoM-AIM-IO](#aim-io)  Placa IO do AIM Companion;
- [ArmSoM-LM7](./armsom-lm7) Placa principal LGA, [ArmSoM-W3](./armsom-w3) Kit de fabricante de placa principal LGA;

Com o poderoso ecossistema e a variedade de módulos de extensão, o ArmSoM pode ajudar os usuários a passar facilmente das ideias ao protótipo e à produção em massa, tornando-o uma plataforma criativa ideal para criadores, sonhadores e amadores.

:::

### Parâmetros principais  {#key-parameters}

- SoC: Rockchip RK3588
- CPU: RK3588 Cortex-A76 quad-core @ 2.4GHz + Cortex-A55 quad-core @ 1.8GHz, processo 8nm  
- GPU: ARM Mali-G610 MP4
- NPU: Potência de computação de até 6 TOPS (INT8), suporta computação mista INT4/INT8/INT16
- VPU/codec:  
  - Decodificação de hardware: 8K@60fps H.265/VP9/AVS2, 8K@30fps H.264 AVC/MVC, 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8  
  - Codificação de hardware: 8K@30fps H.265 / H.264
- RAM: 8GB/16GB/32GB (máx. 32GB) 64bit LPDDR4X
- Flash: 32GB/64GB/128GB eMMC
- Tipo de interface: conector SO-DIMM de 260pin, compatível com Jetson TX2 NX
- **Tensão de entrada do módulo**: 4.0V recomendados; não ultrapassar 5.5V. Corrente de pico de entrada: 3A.
- Temperatura: Temperatura operacional: 0°C a 80°C, Temperatura de armazenamento: -20°C a 85°C
- Umidade: Umidade relativa: Operação: 10% a 90%, Armazenamento: 5% a 95%
- sistema operacional:
   - ArmSoM imagens oficiais: Debian 12, Ubuntu 22.04
   - Suporte de terceiros: Armbian 23.07, Ubuntu 20.04, Ubuntu22.04, Kylin OS
- PCB: design de placa PCB de camada 12
- peso: 17.3g
- Tamanho: 69.6 mm x 45 mm

### Alimentação do módulo {#module-power-supply}

| Parâmetro | Orientação |
| --- | --- |
| Tensão de alimentação recomendada | 4.0V DC |
| Limite superior de entrada | 5.5V; limite que não pode ser ultrapassado, não a tensão de funcionamento recomendada |
| Corrente de pico de entrada | 3A na entrada do módulo, excluindo a placa portadora e os periféricos |

**O módulo pode ser alimentado diretamente com 5V?**

Dimensione a alimentação para 4.0V regulados, em vez de adotar 5V como padrão. A entrada do PMIC não pode ultrapassar 5.5V. O erro do conversor DC-DC, a sobretensão no arranque ou os transientes de carga podem ultrapassar esse limite e danificar o PMIC. Reserve margem de tensão; não considere apenas o valor nominal da fonte.

A fonte deve suportar os 3A de pico do módulo, com margem adicional para a placa portadora, os periféricos e os transientes. Verifique a tensão, a ondulação e as sobretensões no arranque e nas mudanças de carga na entrada do módulo. Estes valores aplicam-se apenas ao módulo. Siga as especificações próprias das entradas DC, USB e dos periféricos. Não ligue uma entrada da portadora, como 12V, diretamente aos pinos de alimentação do módulo.


<span id="doc-section-2" className="armsom-section-anchor" />

## Primeiros passos {#getting-started}

<a href="#aim-io-user-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>✈️</i>
        </div>
        <div class="content">
            <h2>Manual do usuário AIM</h2>
            <p>Como começar a usar seu Módulo AI</p>
        </div>
    </div>
</a>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## AIM7 Hardware {#hardware}

### Interface de Hardware {#hardware-interface}

![ArmSoM-AIM7-front & back](/img/aim/armsom-aim7-front&back.png)

<div className="armsom-image-caption">ArmSoM-AIM7-frente &amp; atrás</div>


:::tip

AIM7 apresenta um formato SO-DIMM de 260 pinos projetado para compatibilidade com placas portadoras NVIDIA Jetson selecionadas. As funções dos pinos, os requisitos de energia e a compatibilidade dos periféricos devem ser verificados em relação à pinagem AIM7 e às configurações validadas da placa transportadora.

:::

### AIM7 Diagrama de blocos {#aim7-block-diagram}
![aim7-product](/img/aim/aim7-product.jpg)

<div className="armsom-image-caption">produto aim7</div>


### Definição de alfinete {#pin-definition}

![ArmSoM-aim7-pinlist](/img/aim/aim7-pinlist.png)

<div className="armsom-image-caption">ArmSoM-aim7-lista de pinos</div>


<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>ArmSoM-AIM7 e Jetson Tabela de comparação AIM</span>
</a>
<br/>

### Especificações de hardware {#hardware-spec}
<details>
    <summary>
        AIM7 Especificações de hardware
    </summary>

<table>
    <thead>
        <tr>
            <th>Categoria</th>
            <th>Função</th>
      </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th>Exibição</th>
            <th><li>1x interface DP</li><li>1x HDMI/interface combinada eDP</li> <li>HDMI até 7680 × 4320@60 Hz; DP até 7680 × 4320@30 Hz; eDP até 3840 × 2160@60 Hz. Os modos reais dependem da operadora e da configuração do sistema.</li></th>
        </tr>
        <tr>
            <th>Câmera</th>
            <th><li>3x 4-lane ou 5x 2-lane MIPI Interfaces CSI, cada pista até 2.5Gbps</li></th>
        </tr>
        <tr>
            <th>Rede</th>
            <th>
              <li>1 GMAC, com interface RGMII/RMII</li>
              <li>Suporta taxa de transferência de dados 10/100/1000Mbps</li>
            </th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>PCIe 3.0 x4: Cada canal suporta taxa de dados de até 8Gbps, suporta modos de configuração 4: 1x4, 2x2, 4x1, 1x2+2x1, cada canal suporta até 8Gbps taxa de dados</li><li>PCIe 2.1 x1: Cada interface PCIe 2.1 suporta faixa 1, taxa de dados de até 5Gbps</li></th>
        </tr>
         <tr>
            <th>USB</th>
            <th><li>1x USB 3.0 (Geração 1)</li><li>3x USB 2.0</li></th>
        </tr>
         <tr>
            <th rowspan="3">Outros</th>
            <th ><li>UART DEBUG x1, UART+controle de fluxo x2</li><li>SPI x2</li><li>I2C x4</li><li>CAN x1</li><li>I2S x2</li><li>SD 4.0, SDHOST 4.0 e SDIO 3.0</li><li>PWM x3, múltiplo GPIOs</li></th>
        </tr>
    </tbody>
</table>

</details>

### Comparação de especificações do concorrente {#competitor-specifications-comparison}
<details>
    <summary>
        AIM7 Especificações de hardware
    </summary>

<div className='gpio_style'>

| Especificações   |ArmSoM-AIM7(Rockchip)                                       | JetsonNano (NVIDIA)                                         | 
| ---------------- | ------------------------------------------------------------ | ------------------------------------------------------------ |
| CPU  |<div className='armsom-color'>ARM®Cortex®-A76 quad-core + ARM®Cortex®-A55 quad-core</div> | Processador ARM® Cortex®-A57 MPCore quad-core  | 
| GPU        |  ARM Mali-G610 MP4  |GPU Maxwell de 128 núcleos  |
| NPU | 6TOPs（INT8） | - |
| Memória           |8GB/32GB 64 bits LPDDR4X, 2112MHz   | 4GB 64 bits LPDDR4, 1600MHz                                   |
| Armazenamento          |  Cartão microSD, 32GB eMMC 5.1 armazenamento flash | Cartão microSD, 16GB eMMC 5.1 armazenamento flash                    |
| Codificação de vídeo   | <div className='armsom-color'>8K@30fps H.265 / H.264</div>| 250 MP/seg, 1x 4K@30 (HEVC), 2x 1080p@60 (HEVC), 4x 1080p@30 (HEVC) | 
| Decodificação de vídeo   | <div className='armsom-color'>8K@60fps H.265/VP9/AVS2, 8K@30fps H.264 AVC/MVC, 4K@60fps AV1, 1080P@60fps MPEG-2/-1/VC-1/VP8</div> | 500 MP/s, 1x 4K@60 (HEVC), 2x 4K@30 (HEVC), 4x 1080p@60 (HEVC), 8x 1080p@30 (HEVC) |
| USB Portas        | 1 USB 3.0,  3 USB 2.0       | 1 USB 3.0, 3 USB 2.0                                         | 
| Ethernet         | 1 10/100/1000 BASE-T   | 1 10/100/1000 BASE-T                                         | 
| Interfaces CSI   |  12 canais (4x2) MIPI CSI-2 D-PHY1.1 (18 Gbps)  | 12 canais (3x4 ou 4x2) MIPI CSI-2 D-PHY 1.1 (18 Gbps)      |
| I/O               |3 UARTs, 2 SPIs, 2 I2S, 4 I2Cs, múltiplo GPIOs               | 3 UARTs, 2SPIs, 2 I2S, 4 I2Cs, múltiplo GPIOs  | 
| PCIE             |<div className='armsom-color'>1 1/2/4lane PCIE3.0 e 1 1lane PCIE2.0</div>| 1 1/2/4lane PCIE2.0 | 
| HDMI Saída      |<div className='armsom-color'>1 HDMI OUT2.1 / 1 eDP 1.3 </div>| 1 HDMI 2.0                                                   |
| Interface DP     | 1 DP1.4a | 1 DP1.2                                                      |
| Interface eDP/DP | <div className='armsom-color'>1 eDP 1.3 / 1 HDMI OUT2.1</div>| 1 eDP 1.4 / 1 DP                                             |
| Interface DSI    | 1 DSI (1 x2) 2 sincronização|1 DSI (1 x2) 2 sincronização                                          | 
| Suporte de sistema operacional       | <div className='armsom-color'>Suporte Debian,Ubuntu,Armbian</div>  | Pacote de software NVIDIA JetPack                                | 
| Tamanho             | 69.6 mm x 45 mm  | 69.6 mm x 45 mm                                              | 
| Fator de forma      | Conector de borda de 260 pinos                                       | Conector de borda de 260 pinos     |
</div>

</details>

### Definições de pinos de hardware {#hardware-pin-definitions}

<details>
    <summary>
        Interface de entrada de vídeo
    </summary>

**Dois MIPI DC (DPHY/CPHY) combo PHY**
* Suporte USE DPHY ou CPHY
* Cada MIPI DPHY V2.0, 4 pistas, 4.5 Gbps por pista
* Cada MIPI CPHY V1.1, 3 pistas, 2.5 Gbps por pista
  
**Quatro MIPI CSI DPHY**
* Cada MIPI DPHY V1.2, 2 pistas, 2.5 Gbps por pista
* Suporte combina 2 DPHY em um 4-lan

Tabela 1. Descrições dos pinos CSI0

|Fixar|	Nome do alfinete	|Descrição do sinal|	Direção|	Tipo de pino|
|---------|--------------|-------------------|--------------|--------------|
|2|	GND|	Terreno  |	|	|
|4|	CSI0_D0_N|	Câmera, CSI 0 Dados 0–|	Entrada|	MIPI D-PHY
|6|	CSI0_D0_P|	Câmera, CSI 0 Dados 0|+ Entrada|	MIPI D-PHY
|8|	GND|	Terreno  |	|	|
|10|	CSI0_CLK_N|	Câmera, CSI 0 Relógio–|	Entrada|	MIPI D-PHY|
|12|	CSI0_CLK_P|	Câmera, CSI 0 Relógio+|	Entrada|	MIPI D-PHY|
|14|GND|	Terreno  |	|	|
|16| CSI0_D1_N|	Câmera, CSI 0 Dados 1–|	Entrada|	MIPI D-PHY|
|18| CSI0_D1_P|	Câmera, CSI 0 Dados 1+|	Entrada	|MIPI D-PHY|
|114| CAM0_PWDN|	Câmera, CSI 0 Dados 1–|	Entrada|	MIPI D-PHY|
|116| CAM0_MCLK|	Câmera, CSI 0 Dados 1+|	Entrada	|MIPI D-PHY|

Tabela 2. Descrições dos pinos CSI1

|Fixar|	Nome do alfinete	|Descrição do sinal|	Direção|	Tipo de pino|
|---------|--------------|-------------------|--------------|--------------|
|1|GND|	Terreno  |	|	|
|3|	MIPI_CSI0_RX_D2N|	Câmera, CSI 1 Dados 0–|	Entrada	|MIPI D-PHY
|5|	MIPI_CSI0_RX_D2P|	Câmera, CSI 1 Dados 0+|	Entrada|	MIPI D-PHY
|7|GND|	Terreno  |	|	|
|9|	CSI1_CLK_N|	Câmera, CSI 1 Relógio–	|Entrada|	MIPI D-PHY
|11| CSI1_CLK_P|	Câmera, CSI 1 Relógio+|	Entrada	|MIPI D-PHY|
|15| CSI1_D1_N|	Câmera, CSI 1 Dados 1–|	Entrada|	MIPI D-PHY|
|17| CSI1_D1_P|	Câmera, CSI 1 Dados 1+|	Entrada	|MIPI D-PHY|
|118| CAM1_PWDN|	Câmera, CSI 0 Dados 1–|	Entrada|	MIPI D-PHY|
|126| CAM1_MCLK|	Câmera, CSI 0 Dados 1+|	Entrada	|MIPI D-PHY|

Tabela 3. Descrições dos pinos CSI2

|Fixar|	Nome do alfinete	|Descrição do sinal|	Direção|	Tipo de pino|
|---------|--------------|-------------------|--------------|--------------|
|20|GND|	Terreno  |	|	|
|22| CSI2_D0_N|	Câmera, CSI 2 Dados 0–|	Entrada|	MIPI D-PHY|
|24| CSI2_D0_P|	Câmera, CSI 2 Dados 0+	|Entrada	|MIPI D-PHY|
|26|GND|	Terreno  |	|	|
|28| CSI2_CLK_N|	Câmera, CSI 2 Relógio–|	Entrada|	MIPI D-PHY|
|30| CSI2_CLK_P|	Câmera, CSI 2 Relógio+|	Entrada|	MIPI D-PHY|
|32|GND|	Terreno  |	|	|
|34| CSI2_D1_N|	Câmera, CSI 2 Dados 1–|	Entrada|	MIPI D-PHY|
|36| CSI2_D1_P|	Câmera, CSI 2 Dados 1+|	Entrada	|MIPI D-PHY|
|120| CAM2_MCLK|	Câmera, CSI 2 Dados 1–|	Entrada|	MIPI D-PHY|
|122| CAM2_PWDN|	Câmera, CSI 2 Dados 1+|	Entrada	|MIPI D-PHY|

Tabela 3. Descrições dos pinos CSI3

|Fixar|	Nome do alfinete	|Descrição do sinal|	Direção|	Tipo de pino|
|---------|--------------|-------------------|--------------|--------------|
|19|GND|	Terreno  |	|	|
|21| CSI3_D0_N|	Câmera, CSI 3 Dados 0–|	Entrada|	MIPI D-PHY|
|23| CSI3_D0_P|	Câmera, CSI 3 Dados 0+	|Entrada	|MIPI D-PHY|
|25|GND|	Terreno  |	|	|
|27| CSI3_CLK_N|	Câmera, CSI 3 Relógio–|	Entrada|	MIPI D-PHY|
|29| CSI3_CLK_P|	Câmera, CSI 3 Relógio+|	Entrada	|MIPI D-PHY|
|31|GND|	Terreno  |	|	|
|33|	CSI3_D1_N|	Câmera, CSI 3 Dados 1–|	Entrada|	MIPI D-PHY|
|35|	CSI3_D1_P|	Câmera, CSI 3 Dados 1+|	Entrada|	MIPI D-PHY|
|216| CAM3_MCLK|	Câmera, CSI 3 Dados 1–|	Entrada|	MIPI D-PHY|
|218| CAM3_PWDN|	Câmera, CSI 3 Dados 1+|	Entrada	|MIPI D-PHY|

Tabela 4. Descrições dos pinos CSI4

|Fixar|	Nome do alfinete	|Descrição do sinal|	Direção|	Tipo de pino|
|---------|--------------|-------------------|--------------|--------------|
|38|GND|	Terreno  |	|	|
|40|	CSI4_D2_N|	Câmera, CSI 4 Dados 2–|	Entrada|	MIPI D/C-PHY|
|42|	CSI4_D2_P|	Câmera, CSI 4 Dados 2+|	Entrada|	MIPI D/C-PHY|
|44|GND|	Terreno  |	|	|
|52|	CSI4_CLK_N|	Câmera, CSI 4 Relógio–|	Entrada|	MIPI D/C-PHY|
|54|	CSI4_CLK_P|	Câmera, CSI 4 Relógio+|	Entrada	|MIPI D/C-PHY|
|46|	CSI4_D0_N|	Câmera, CSI 4 Dados 0–|	Entrada   |MIPI D/C-PHY|
|48|	CSI4_D0_P|	Câmera, CSI 4 Dados 0+|  Entrada   |MIPI D/C-PHY|
|58|	CSI4_D1_N|	Câmera, CSI 4 Dados 1–|	Entrada|  MIPI D/C-PHY|
|60|	CSI4_D1_P|	Câmera, CSI 4 Dados 1+|	Entrada|	MIPI D/C-PHY|
|64|	CSI4_D3_N|	Câmera, CSI 4 Dados 3–|	Entrada|	MIPI D/C-PHY|
|66|	CSI4_D3_P|	Câmera, CSI 4 Dados 3+|  Entrada|	MIPI D/C-PHY|
|228| CAM4_MCLK|	Câmera, CSI 4 Dados 1–|	Entrada|	MIPI D-PHY|
|230| CAM4_PWDN|	Câmera, CSI 4 Dados 1+|	Entrada	|MIPI D-PHY|

</details>

<details>
    <summary>
        Processador de saída de vídeo
    </summary>

**Interface HDMI/eDPTX**

* Suporta configuração x1, x2 e x4 para cada interface
* Suporta todas as taxas de dados para HDMI FRL: 3, 6, 8, 10 e 12Gbps
* Suporte 1.62Gbps, 2.7Gbps e 5.4Gbps para eDP
* Suporta até 7680x4320@60Hz para HDMI TX e 4K@60Hz para eDP
* Suporta formato RGB/YUV (até 10bit) para HDMI TX
* Suporta RGB, YCbCr 4:4:4, YCbCr 4:2:2 e 8/10 bit por formato de vídeo componente para eDP
* Suporte DSC 1.2a para HDMI TX
* Suporta HDCP2.3 para HDMI TX e HDCP1.3 para eDP
  
**Interface DP-TX**
* Suporta interface 2 DP TX 1.4a que combina com USB3.1 Gen1
* Suporte 1/2/4lanes para cada interface
* Suporte 1.62Gbps, 2.7Gbps, 5.4Gbps e 8.1Gbps serializador
* Suporte até 7680x4320@30Hz
* Suporta formato RGB/YUV (até 10bit)
* Suporta transporte de fluxo único (SST)
* Suporta modo DP Alt em USB Type-C
* Suporte HDCP2.3, HDCP 1.3

**MIPI Interface DSI**
* Suporta interfaces 2 MIPI DPHY 2.0
* Suporta 4 pistas de dados e 4.5 Gbps taxa máxima de dados por pista
* Suporta resolução máxima 4K@60 Hz
* Suporta display duplo MIPI: modo esquerdo-direito
* Suporta formato RGB (até 10 bits)
* Suporte DSC 1.1/1.2a

Tabela 5. Descrições dos pinos DSI

|Fixar|	Nome do alfinete | Descrição do sinal|	Direção|	Tipo de pino|
|---------|--------------|-------------------|--------------|--------------|
|68|GND|	Terreno  |	|	|
|70|	DSI_D0_N|	Dados DSI 0–	|Saída|	MIPI D-PHY|
|72|	DSI_D0_P|	Dados DSI 0+|	Saída|	MIPI D-PHY|
|74|GND|	Terreno  |	|	|
|76|	DSI_CLK_N|	Relógio DSI–|	Saída|	MIPI D-PHY|
|78|	DSI_CLK_P|	Relógio DSI+ |Saída	|MIPI D-PHY|
|80|GND|	Terreno  |	|	|
|82|	DSI_D1_N|	Dados DSI 1–	|Saída|	MIPI D-PHY|
|84|	DSI_D1_P|	Dados DSI 1+	|Saída|	MIPI D-PHY|


Tabela 6. Descrições dos pinos DP / USB3.0

|Fixar|	Nome do alfinete	| Descrição do sinal	|Direção	|Tipo de pino|
|---------|--------------|-------------------|--------------|--------------|
|37|GND|	Terreno  |	|	|
|39|	DP0_TXD0_N|	Porta de exibição 0 Pista 0-	|Saída	|DP|
|41|	DP0_TXD0_P|	Porta de exibição 0 Pista 0+	|Saída	|DP|
|43|GND|	Terreno  |	|	|
|45|	DP0_TXD1_N|	Porta de exibição 0 Pista 1–	|Saída	|DP|
|47|	DP0_TXD1_P|	Porta de exibição 0 Pista 1+	|Saída	|DP|
|49|GND|	Terreno  |	|	|
|51|	DP0_TXD2_N|	Porta de exibição 0 Pista 2–	|Saída	|DP|
|53|	DP0_TXD2_P|	Porta de exibição 0 Pista 2+	|Saída	|DP|
|55|GND|	Terreno  |	|	|
|57|	DP0_TXD3_N|	Porta de exibição 0 Pista 3–	|Saída	|DP|
|59|	DP0_TXD3_P|	Porta de exibição 0 Pista 3+	|Saída	|DP|
|86|GND|	Terreno  |	|	|
|88|	DP0_HPD|	Porta de exibição 0 Detecção de hot plug	|Entrada	|Dreno aberto–1.8V|
|90|	DP0_AUX_N|	Porta de exibição 0 Aux–	|Bidir	|DP|
|92|	DP0_AUX_P|	Porta de exibição 0 Aux+	|Bidir	|DP|

Tabela 7. descrições dos pinos eDP/HDMI

|Fixar|	Nome do alfinete	| Descrição do sinal	|Direção	|Tipo de pino|
|---------|--------------|-------------------|--------------|--------------|
|61|GND|	Terreno  |	|	|
|63|	HDMI_TXD2_N/EDP_TX0_D2N|	HDMI/ Pista EDP 2–    |Saída|    HDMI/EDP|
|65|	HDMI_TXD2_P/EDP_TX0_D2P|	HDMI/EDP Pista 2+	|Saída|	HDMI/EDP|
|67|GND|	Terreno  |	|	|
|69|	HDMI_TXD1_N/EDP_TX0_D1N|	HDMI/ Pista EDP 1–	|Saída|	HDMI/EDP|
|71|	HDMI_TXD1_P/EDP_TX0_D1P|	HDMI/EDP Pista 1+	|Saída|	HDMI/EDP|
|73|GND|	Terreno  |	|	|
|75|	HDMI_TXD0_N/EDP_TX0_D0N|	HDMI/ Pista EDP 0–	|Saída|	HDMI/EDP|
|77|	HDMI_TXD0_P/EDP_TX0_D0P|	HDMI/EDP Pista 0+	|Saída|	HDMI/EDP|
|79|GND|	Terreno  |	|	|
|81|	HDMI_CLK_N/EDP_TX0_D3N|	HDMI/EDP Clk Lane–	|Saída|	HDMI/EDP|
|83|	HDMI_CLK_P/EDP_TX0_D3P|	HDMI/EDP Clk Lane+	|Saída|	HDMI/EDP|
|98|	HDMI_SDA / EDP_TX0_AUXN |	HDMI/EDP DDC SDA|Bidir	|Dreno aberto,3.3V|
|100|	HDMI_SCL / EDP_TX0_AUXP|	HDMI/EDP DDC SCL|	Saída|	Dreno aberto,3.3V|
|96|	HDMI_HPD|	HDMI/EDP Detecção de Hot Plug|	Entrada	|Dreno aberto–3.3V|
|94|	HDMI_CEC|	HDMI/EDP CEC|	Bidir|	Dreno aberto–1.8V|
</details>


<details>
    <summary>
        SDIO
    </summary>

* Compatível com protocolo SDIO3.0
* Largura do barramento de dados de 4 bits

Tabela 8. SDIO descrições dos pinos

|Fixar|	Nome do alfinete	|Descrição do sinal|	Direção|	Tipo de pino|
|---------|--------------|-------------------|--------------|--------------|
|217|GND|	Terreno  |	|	|
|219|	SDMMC_DAT0|	Cartão SD ou SDIO Dados 0	|Bidir|	CMOS – 1.8V/3.3V
|221|	SDMMC_DAT1|	Cartão SD ou SDIO Dados 1	|Bidir|	CMOS – 1.8V/3.3V
|223|	SDMMC_DAT2|	Cartão SD ou SDIO Dados 2	|Bidir|	CMOS – 1.8V/3.3V
|225|	SDMMC_DAT3|	Cartão SD ou SDIO Dados 3	|Bidir|	CMOS – 1.8V/3.3V
|227|	SDMMC_CMD|	Cartão SD ou comando SDIO	|Bidir|	CMOS – 1.8V/3.3V
|229|	SDMMC_CLK|	Cartão SD ou relógio SDIO	|Saída|	CMOS – 1.8V/3.3V
|126|	SDMMC_DET|	Cartão SD ou SDIO DET	|Saída|	CMOS – 1.8V/3.3V
</details>

<details>
    <summary>
        GMAC
    </summary>

Tabela 9. Descrições dos pinos Gigabit Ethernet

|Fixar| 	Nome do alfinete	|Descrição do sinal	|Direção	|Tipo de pino|
|---------|--------------|-------------------|--------------|--------------|
|184|	GBE_MDI0_N	|Dados do transformador GbE 0–	|Bidir	|MDI|
|186|	GBE_MDI0_P	|Dados do transformador GbE 0+	|Bidir	|MDI|
|188|	GBE_LED_LINK|LED de link Ethernet (verde)  |Saída |	-|
|190|	GBE_MDI1_N	|Dados do transformador GbE 1–	|Bidir	|MDI|
|192|	GBE_MDI1_P	|Dados do transformador GbE 1+	|Bidir	|MDI|
|194|	GBE_LED_ACT	|LED de atividade Ethernet (amarelo)|	Saída|	-|
|196|	GBE_MDI2_N	|Dados do transformador GbE 2–	|Bidir	|MDI|
|198|	GBE_MDI2_P	|Dados do transformador GbE 2+	|Bidir	|MDI|
|200|GND|	Terreno  |	|	|
|202|	GBE_MDI3_N	|Dados do transformador GbE 3–	|Bidir	|MDI|
|204|	GBE_MDI3_P	|Dados do transformador GbE 3+	|Bidir	|MDI|
</details>

<details>
    <summary>
        USB3.0
    </summary>

* Incorporadas duas interfaces USB 3.0 OTG que combinam com DP TX (USB3OTG_0 e USB3OTG_1)
* Incorporada uma interface host USB 3.0 que combina com Combo PIPE PHY2 (USB3OTG_2)

Tabela 10. USB 3.0 Descrições dos pinos GEN1

|Fixar|	Nome do alfinete	|Descrição do sinal|	Direção|	Tipo de pino|
|---------|--------------|-------------------|--------------|--------------|
|113|GND|	Terreno  |	|	|
|161|	PCIE20_2_RXN/SATA30_2_RXN/USBSS_RX_N	|USB Receber SS- (USB 3.0 Ctrl #0)	|Entrada	|USB SS PHY|
|163|	PCIE20_2_RXP/SATA30_2_RXP/USBSS_RX_P	|USB Receber SS+ (USB 3.0 Ctrl #0)	|Entrada	|USB SS PHY|
|166|	PCIE20_2_TXN/SATA30_2_TXN/USBSS_TX_N	|USB Transmissão SS- (USB 3.0 Ctrl #0)	|Saída	|USB SS PHY|
|168|	PCIE20_2_TXP/SATA30_2_TXP/USBSS_TX_P	|USB Transmissão SS+ (USB 3.0 Ctrl #0)	|Saída	|USB SS PHY|
</details>

<details>
    <summary>
        USB 2.0 Anfitrião
    </summary>

* Compatível com a especificação USB 2.0
* Suporta dois hosts USB 2.0
* Suporta modo de alta velocidade (480 Mbps), velocidade total (12 Mbps) e baixa velocidade (1.5 Mbps)
* Suporta especificação de interface de controlador de host aprimorada (EHCI), revisão 1.0
* Suporta Especificação de Interface de Controlador de Host Aberto (OHCI), Revisão 1.0a

Tabela 11. USB 2.0 descrições dos pinos

|Fixar| 	Nome do alfinete |Descrição do sinal	|Direção	|Tipo de pino|
|---|------------|-------------------|--------------|--------------|
|109|	USB0_D_N|	Porta USB2.0 0 Dados–	|Bidir	|USB FÍSICA|
|111|	USB0_D_P|	Porta USB2.0 0 Dados+	|Bidir	|USB FÍSICA|
|115|	USB1_D_N|	USB 2.0 Porta 1 Dados–	|Bidir	|USB FÍSICA|
|117|	USB1_D_P|	USB 2.0 Porta 1 Dados+	|Bidir	|USB FÍSICA|
|121|	USB2_D_N|	USB 2.0 Porta 2 Dados–	|Bidir	|USB FÍSICA|
|123|	USB2_D_P|	USB 2.0 Porta 2 Dados+	|Bidir	|USB FÍSICA|
</details>

<details>
    <summary>
        PCIe
    </summary>

**PCIe 2.1 interface**
* Compatível com revisão de especificação básica PCI Express 2.1
* Suporta uma pista para cada interface PCIe 2.1
* Suporta apenas Root Complex (RC)
* Suporta taxa de dados 5 Gbps

Tabela 12. PCIe 2.1 descrições dos pinos

|Fixar| 	Nome PIN|	Descrição do sinal |	Direção	|Tipo de pino|
|---|------------|-------------------|--------------|--------------|
|171|GND|	Terreno  |	|	|
|173|	PCIE1_CLK_N|	PCIe #1 Relógio de referência– (PCIe Ctrl #2)	|Saída|	PCIe FÍSICA|
|175|	PCIE1_CLK_P|	PCIe #1 Referência Clock+ (PCIe Ctrl #2)	|Saída|    PCIe FÍSICA|
|165|GND|	Terreno  |	|	|
|167|	PCIE1_RX_N/SATA30_0_RXN|	PCIe #1 Receber 0– (PCIe Ctrl #2 Pista 0)	|Entrada|	PCIe FÍSICA|
|169|	PCIE1_RX_P/SATA30_0_RXP|	PCIe #1 Receber 0+ (PCIe Ctrl #2 Pista 0)	|Entrada|	PCIe FÍSICA|
|172|	PCIE1_TX_N|	PCIe #1 Transmitir 0– (PCIe Ctrl #2 Pista 0)	|Saída|	PCIe FÍSICA|
|174|	PCIE1_TX_P|	PCIe #1 Transmitir 0+ (PCIe Ctrl #2 Pista 0)	|Saída|	PCIe FÍSICA|
|124|	PCIE_20X1_2_WAKE|	PCIe Acorde. 47kΩ pull-up para 3.3V no módulo.	|Entrada|	Dreno aberto – 3.3V|
|182|	PCIE_20X1_2_CLKREQ|	PCIe #1 Solicitação de relógio (PCIe Ctrl #2). 47kΩ pull-up para 3.3V no módulo.	|Bidir|	Dreno aberto – 3.3V|
|183|	PCIE_20X1_2_RST|PCIe #1 Redefinir (PCIe Ctrl #2). 4.7kΩ pull-up para 3.3V no módulo.	|Saída|	Dreno aberto – 3.3V|


**PCIe 3.0 interface**
* Compatível com revisão de especificação básica PCI Express 3.0
* Suporta modos de operação duplos: Root Complex (RC) e End Point (EP)
* Taxas de dados de suporte: 2.5 Gbps (PCIe 1.1), 5 Gbps (PCIe 2.1), 8 Gbps (PCIe 3.0)
* Suporta agregação e bifurcação com pistas 1x 4, pistas 2x 2, pistas 4x 1 e pistas 1x 2 + 2x 1 pistas

Tabela 13. PCIe 3.0 descrições dos pinos

|Fixar 	|Nome do alfinete	    |Descrição do sinal |Direção|	Tipo de pino|
|---|------------|-------------------|--------------|--------------|
|158|GND|	Terreno  |	|	|
|160	|PCIE0_CLK_N	|PCIe #0 Relógio de referência–                 |Saída|	PCIe FÍSICA|
|162	|PCIE0_CLK_P	|PCIe #0 Relógio de referência+                 |Saída|	PCIe FÍSICA|
|129|GND|	Terreno  |	|	|
|131	|PCIE0_RX0_N	|PCIe #0 Receber 0– (PCIe Ctrl #0 Pista 0)|Entrada|	PCIe FÍSICA|
|133	|PCIE0_RX0_P	|PCIe #0 Receber 0+ (PCIe Ctrl #0 Pista 0) |Entrada|	PCIe FÍSICA|
|132|GND|	Terreno  |	|	|
|134	|PCIE0_TX0_N	|PCIe #0 Transmitir 0– (PCIe Ctrl #0 Pista 0) |Saída|	PCIe FÍSICA|
|136	|PCIE0_TX0_P	|PCIe #0 Transmitir 0+ (PCIe Ctrl #0 Pista 0) |Saída|	PCIe FÍSICA|
|177|GND|	Terreno  |	|	|
|179|PCIE_30X4_WAKE    |PCIe Acorde. 47kΩ pull-up para 3.3V no módulo.|Entrada|	Dreno aberto – 3.3V|
|180	|PCIE_30X4_CLKREQ|PCIe #0 Solicitação de relógio (PCIe Ctrl #0). 47kΩpull-up para 3.3V no módulo.|Bidir|Dreno aberto – 3.3V|
|181	|PCIE_30X4_RST    |PCIe #0 Redefinir (PCIe Ctrl #0). 4.7kΩ pull-up para3.3V no módulo.|Bidir|	Dreno aberto – 3.3V|
|135 |GND|	Terreno  |	|	|
|137	|PCIE0_RX1_N	|PCIe #0 Receber 1– (PCIe Ctrl #0 Pista 1)|Entrada|	PCIe FÍSICA|
|139	|PCIE0_RX1_P	|PCIe #0 Receber 1+ (PCIe Ctrl #0 Pista 1)|Entrada|	PCIe FÍSICA|
|138 |GND|	Terreno  |	|	|
|140	|PCIE0_TX1_N	|PCIe #0 Transmitir 1– PCIe Ctrl #0 Pista 1) |Saída|	PCIe FÍSICA|
|142	|PCIE0_TX1_P	|PCIe #0 Transmitir 1+ (PCIe Ctrl #0 Pista 1) |Saída|	PCIe FÍSICA|
|125 |GND|	Terreno  |	|	|
|127|PCIE_30X1_0_WAKE    |PCIe Acorde. 47kΩ pull-up para 3.3V no módulo.|Entrada|	Dreno aberto – 3.3V|
|212	|PCIE_30X1_0_CLKREQ|PCIe #0 Solicitação de relógio (PCIe Ctrl #0). 47kΩpull-up para 3.3V no módulo.|Bidir|Dreno aberto – 3.3V|
|195|PCIE_30X1_0_RST |PCIe #0 Redefinir (PCIe Ctrl #0). 4.7kΩ pull-up para3.3V no módulo.|Bidir|	Dreno aberto – 3.3V|
|147 |GND|	Terreno  |	|	|
|149	|PCIE0_RX2_N	|PCIe #0 Receber 2– (PCIe Ctrl #0 Pista 1)|Entrada|	PCIe FÍSICA|
|151	|PCIE0_RX2_P	|PCIe #0 Receber 2+ (PCIe Ctrl #0 Pista 1)|Entrada|	PCIe FÍSICA|
|144 |GND|	Terreno  |	|	|
|146 |GND|	Terreno  |	|	|
|148	|PCIE0_TX2_N	|PCIe #0 Transmitir 2– PCIe Ctrl #0 Pista 1) |Saída|	PCIe FÍSICA|
|150	|PCIE0_TX2_P	|PCIe #0 Transmitir 2+ (PCIe Ctrl #0 Pista 1) |Saída|	PCIe FÍSICA|
|130|PCIE_30X2_WAKE    |PCIe Acorde. 47kΩ pull-up para 3.3V no módulo.|Entrada|	Dreno aberto – 3.3V|
|120	|PCIE_30X2_CLKREQ|PCIe #0 Solicitação de relógio (PCIe Ctrl #0). 47kΩpull-up para 3.3V no módulo.|Bidir|Dreno aberto – 3.3V|
|195128|PCIE_30X2_RST |PCIe #0 Redefinir (PCIe Ctrl #0). 4.7kΩ pull-up para3.3V no módulo.|Bidir|	Dreno aberto – 3.3V|
|153 |GND|	Terreno  |	|	|
|155	|PCIE0_RX3_N	|PCIe #0 Receber 3– (PCIe Ctrl #0 Pista 1)|Entrada|	PCIe FÍSICA|
|157	|PCIE0_RX3_P	|PCIe #0 Receber 3+ (PCIe Ctrl #0 Pista 1)|Entrada|	PCIe FÍSICA|
|152 |GND|	Terreno  |	|	|
|154	|PCIE0_TX3_N	|PCIe #0 Transmitir 3– PCIe Ctrl #0 Pista 1) |Saída|	PCIe FÍSICA|
|156	|PCIE0_TX3_P	|PCIe #0 Transmitir 3+ (PCIe Ctrl #0 Pista 1) |Saída|	PCIe FÍSICA|
|199|PCIE_30X1_1_WAKE    |PCIe Acorde. 47kΩ pull-up para 3.3V no módulo.|Entrada|	Dreno aberto – 3.3V|
|211	|PCIE_30X1_1_CLKREQ|PCIe #0 Solicitação de relógio (PCIe Ctrl #0). 47kΩpull-up para 3.3V no módulo.|Bidir|Dreno aberto – 3.3V|
|197|PCIE_30X1_1_RST |PCIe #0 Redefinir (PCIe Ctrl #0). 4.7kΩ pull-up para3.3V no módulo.|Bidir|	Dreno aberto – 3.3V|
</details>

<details>
    <summary>
        interface SPI
    </summary>

* Suporte 5 SPI Controladores (SPI0-SPI4)
* Suporta duas saídas de seleção de chip
* Suporta modo serial-master e serial-slave, configurável por software
  
Tabela 14. SPI descrições dos pinos

|Fixar|	Nome do alfinete	|Descrição do sinal	            |Direção|Tipo de pino|
|---|------------|-------------------|--------------|--------------|
|89|	SPI0_MOSI	|SPI 0 Saída Master/Entrada Escrava    |Bidir	|CMOS – 1.8|
|91|	SPI0_SCK	|SPI 0 Relógio	                |Bidir	|CMOS – 1.8|
|93|	SPI0_MISO_M2	|SPI 0 Entrada mestre/Saída escravo    |Bidir	|CMOS – 1.8|
|95|	SPI0_CS0	|SPI 0 Seleção de chip 0	        |Bidir	|CMOS – 1.8|
|97|	SPI0_CS1	|SPI 0 Seleção de chip 1	        |Bidir	|CMOS – 1.8|
|102 |GND|	Terreno  |	|	|
|104|	SPI1_MOSI	|SPI 1 Saída Master/Entrada Escrava	|Bidir	|CMOS – 1.8|
|106|	SPI1_SCK	|SPI 1 Relógio	                |Bidir	|CMOS – 1.8|
|108|	SPI1_MISO	|SPI 1 Entrada mestre/Saída escravo	|Bidir	|CMOS – 1.8|
|110|	SPI1_CS0	|SPI 1 Seleção de chip 0	        |Bidir	|CMOS – 1.8|
|112|	SPI1_CS1	|SPI 1 Seleção de chip 1	        |Bidir	|CMOS – 1.8|
</details>

<details>
    <summary>
        interface I2C
    </summary>
Tabela 15. I2C descrições dos pinos

|Fixar| 	Nome do alfinete	|Descrição do sinal|	Direção|Tipo de pino|
|---|------------|-------------------|--------------|--------------|
|185|	I2C0_SCL	|Geral I2C 0 Relógio. 2.2kΩ pull-up para3.3V no módulo.|	Bidir|	Dreno aberto – 3.3V
|187|	I2C0_SDA	|Geral I2C 0 Dados. 2.2kΩ pull-up para 3.3V no módulo.|	Bidir|	Dreno aberto – 3.3V
|189|	I2C1_SCL |Geral I2C 1 Relógio. 2.2kΩ pull-up para 3.3V no módulo.|	Bidir|	Dreno aberto – 3.3V
|191|	I2C1_SDA	|Geral I2C 1 Dados. 2.2kΩ pull-up para 3.3V no módulo.|	Bidir|	Dreno aberto – 3.3V
|232|	I2C2_SCL	|Geral I2C 2 Relógio. 2.2kΩ pull-up para1.8V no módulo.|	Bidir|	Dreno aberto – 1.8V
|234|	I2C2_SDA	|Geral I2C 2 Dados. 2.2kΩ pull-up para 1.8V no módulo.|	Bidir|	Dreno aberto – 1.8V
|213|	CAM_I2C_SCL	|Câmera I2C Relógio. 2.2kΩ pull-up para 3.3V no módulo.|	Bidir|	Dreno aberto – 3.3V
|215|	CAM_I2C_SDA	|Câmera I2C Dados. 2.2kΩ pull-up para 3.3V no módulo.|	Bidir|	Dreno aberto – 3.3V
</details>

<details>
    <summary>
        interface UART
    </summary>

* Suporte 10 UART interfaces (UART0-UART9)
* FIFO de dois 64 bytes incorporado para operação TX e RX, respectivamente
* Suporta transmissão ou recebimento de dados seriais de 5 bits, 6 bits, 7 bits e 8 bits
* Bits de comunicação assíncrona padrão, como início, parada e paridade
* Suporta diferentes relógios de entrada para operação UART para obter taxa de transmissão de até 4 Mbps
* Suporta modo de controle de fluxo automático para todas as interfaces UART

Tabela 16. UART descrições dos pinos

|Fixar| 	Nome do alfinete	|Descrição do sinal	        |Direção|	Tipo de pino
|---|------------|-------------------|--------------|--------------|
|99|	UART0_TXD	|UART #0 Transmitir	        |Saída|	CMOS – 1.8V
|101|	UART0_RXD	|UART #0 Receber	        |Entrada|	CMOS – 1.8V
|103|	UART0_RTS	|UART #0 Solicitação para envio	|Saída|	CMOS – 1.8V
|105|	UART0_CTS	|UART #0 Limpar para enviar	    |Entrada|	CMOS – 1.8V
|201 |GND|	Terreno  |	|	|
|203|	UART1_TXD	|UART #1 Transmitir	        |Saída|	CMOS – 1.8V
|205|	UART1_RXD	|UART #1 Receber	        |Entrada|	CMOS – 1.8V
|207|	UART1_RTS	|UART #1 Solicitação para envio	|Saída|	CMOS – 1.8V
|209|	UART1_CTS	|UART #1 Limpar para enviar	    |Entrada|	CMOS – 1.8V
|236|	UART2_TXD	|UART #2 Transmitir	        |Saída|	CMOS – 1.8V
|238|	UART2_RXD	|UART #2 Receber	        |Entrada|	CMOS – 1.8V
</details>

<details>
    <summary>
        CAN ônibus
    </summary>

* Suporte para transmissão ou recepção de quadro padrão CAN
* Suporte para transmissão ou recepção de quadro estendido CAN
* Suporta transmissão ou recebimento de quadro de dados, quadro remoto, quadro de sobrecarga, quadro de erro e intervalo de quadro

Tabela 14. CAN descrições dos pinos

|Fixar| 	Nome do alfinete	        |Descrição do sinal|	Tipo de pino de direção
|---|------------|-------------------|--------------|--------------|
|141 |GND|	Terreno  |	|	|
|145|	CAN_TX	 |CAN FÍSICA	    | Saída            |	CMOS – 3.3V
|143|	CAN_RX	 |CAN FÍSICA 	|Entrada              |	CMOS – 3.3V 
</details>

<details>
    <summary>
        GPIO
    </summary>

* Todos os GPIOs podem ser usados para gerar interrupção
* Gatilho de nível de suporte e interrupção de gatilho de borda
* Suporta polaridade configurável de interrupção de disparo de nível
* Suporta borda ascendente configurável, borda descendente e interrupção de disparo de ambas as bordas
* Suporta direção de tração configurável (um pull-up fraco e um pull-down fraco)
* Suporta força de unidade configurável

Tabela 15. GPIO descrições dos pinos

|Fixar| 	Nome do alfinete|	Descrição do sinal|	Direção	|Tipo de pino
|---|------------|-------------------|--------------|--------------|
|87|GPIO0/GPIO1_C5/VBUS_DET|	GPIO #0 ou USB 0 VHabilitar BUS #0	|Bidir	|CMOS – 1.8V
|118|GPIO01/GPIO3_A7/CAM1_PWDN|	GPIO #1 ou relógios genéricos|	Bidir|	CMOS – 1.8V
|124|GPIO02/GPIO3_A3/MIPI_CAM2_PDN |	GPIO #2|	Bidir|	CMOS – 1.8V
|126|GPIO03/GPIO3_D0/PCIE20X1_2_WAKEN_M0 |	GPIO #3	|Bidir|	CMOS – 1.8V
|127|GPIO04/GPIO4_A4/PCIE_30X1_0_WAKE |	GPIO #4	|Bidir|	CMOS – 1.8V
|128|GPIO05/GPIO4_B0/PCIE30X2_PERSTN_M1	 |	GPIO #5	|Bidir|	CMOS – 1.8V
|130|GPIO06/GPIO4_A7/PCIE_30X2_WAKE|	GPIO #6|	Bidir|	CMOS – 1.8V
|206|GPIO07/GPIO3_A0/PWM10|	GPIO #7 ou modulador de largura de pulso	|Bidir|	CMOS – 1.8V
|208|GPIO08/GPIO1_C6/PWM15_IR|	GPIO #8 ou Ventilador Tacômetro	|Bidir|	CMOS – 1.8V
|211|I2S1_MCLK_M0/PCIE30X1_1_CLKREQN_M1|	GPIO #9 ou Relógio Mestre Codec de Áudio|	Bidir|	CMOS – 1.8V
|212|GPIO10/GPIO4_A3/PCIE_30X1_0_CLKREQ |	GPIO #10	|Bidir|	CMOS – 1.8V
|216|GPIO11/GPIO3_B0/MIPI_CAM3_CLKOUT|	GPIO #11 ou relógios genéricos	|Bidir|	CMOS – 1.8V
|218|GPIO12/I2S2_MCLK_M1/MIPI_CAM3_PDN|	GPIO #12 ou modulador de largura de pulso	|Bidir|	CMOS – 1.8V
|228|GPIO13/GPIO3_B1/PWM2/MIPI_CAM4_CLKOUT|	GPIO #13 ou modulador de largura de pulso	|Bidir|	CMOS – 1.8V
|230|GPIO14/GPIO3_A1/PWM11_IR/MIPI_CAM4_PDN | GPIO #14 ou modulador de largura de pulso	|Bidir|	CMOS – 1.8V
</details>

<details>
    <summary>
        interface I2C
    </summary>
Tabela 16. descrições dos pinos I2S

|Fixar| 	Nome do alfinete|	Descrição do sinal|	Direção|	Tipo de pino
|---|------------|-------------------|--------------|--------------|
|199|	I2S0_SCLK/PCIE_30X1_1_WAKE	|Porta de áudio I2S 0 Relógio	|Bidir|	CMOS – 1.8V
|197|	I2S0_FS/PCIE_30X1_1_RST	|Porta de áudio I2S 0 Relógio esquerdo/direito	|Bidir|	CMOS – 1.8V
|193|	I2S0_DOUT	|Porta de áudio I2S 0 Saída de dados	|Saída|	CMOS – 1.8V
|195|	I2S0_DIN/PCIE_30X1_0_RST|	Porta de áudio I2S 0 Entrada de dados	|Entrada|	CMOS – 1.8V
|226|	I2S1_SCLK	|Porta de áudio I2S 1 Relógio|	Bidir	|CMOS – 1.8V
|224|	I2S1_FS	|Porta de áudio I2S 1 Relógio esquerdo/direito	|Bidir|	CMOS – 1.8V
|220|	I2S1_DOUT|	Porta de áudio I2S 1 Saída de dados	|Saída|	CMOS – 1.8V
|222|	I2S1_DIN |	Porta de áudio I2S 1 Entrada de dados	|Entrada	|CMOS – 1.8V
</details>

<details>
    <summary>
      Definições de pinos
    </summary>

|Função ArmSoM-AIM7 |	Número PIN	|Número PIN|	Função ArmSoM-AIM7|
|------------------|-------------------------|-------------------------|-------------------------|
|GND_1|	1|	2|	GND_2|
|CSI1_D0_N|	3|	4|	CSI0_D0_N|
|CSI1_D0_P|	5|	6|	CSI0_D0_P|
|GND_3|	7|	8|	GND_4|
|CSI1_CLK_N|	9|	10|	CSI0_CLK_N|
|CSI1_CLK_P|	11|	12|	CSI0_CLK_P|
|GND_5|	13|	14|	GND_6|
|CSI1_D1_N|	15|	16|	CSI0_D1_N|
|CSI1_D1_P|	17|	18|	CSI0_D1_P|
|GND_7|	19|	20|	GND_8|
|CSI3_D0_N|	21|	22|	CSI2_D0_N|
|CSI3_D0_P|	23|	24|	CSI2_D0_P|
|GND_9|	25|	26|	GND_10|
|CSI3_CLK_N|	27|	28|	CSI2_CLK_N|
|CSI3_CLK_P|	29|	30|	CSI2_CLK_P|
|GND_11|	31|	32|	GND_12|
|CSI3_D1_N|	33|	34|	CSI2_D1_N|
|CSI3_D1_P|	35|	36|	CSI2_D1_P|
|GND_13|	37|	38|	GND_14|
|TYPEC0_SSRX1N/DP0_TXD0_N|	39|	40|	CSI4_D2_N|
|TYPEC0_SSRX1P/DP0_TXD0_P|	41|	42|	CSI4_D2_P|
|GND_15|	43|	44|	GND_16|
|TYPEC0_SSTX1N/DP0_TXD1_N|	45|	46|	CSI4_D0_N|
|TYPEC0_SSTX1P/DP0_TXD1_P|	47|	48|	CSI4_D0_P|
|GND_17|	49|	50|	GND_18|
|TYPEC0_SSRX2N/DP0_TXD2_N|	51|	52|	CSI4_CLK_N|
|TYPEC0_SSRX2P/DP0_TXD2_P|	53|	54|	CSI4_CLK_P|
|GND_19|	55|	56|	GND_20|
|TYPEC0_SSTX2N/DP0_TXD3_N|	57|	58|	CSI4_D1_N|
|TYPEC0_SSTX2P/DP0_TXD3_P|	59|	60|	CSI4_D1_P|
|GND_21|61|	62|	GND_22|
|HDMI_TXD2_N/EDP_TX0_D2N|	63|	64|	CSI4_D3_N|
|HDMI_TXD2_P/EDP_TX0_D2P|	65|	66|	CSI4_D3_P|
|GND_23|	67|	68|	GND_24|
|HDMI_TXD1_N/EDP_TX0_D1N|	69|	70|	DSI_D0_N|
|HDMI_TXD1_P/EDP_TX0_D1P|	71|	72|	DSI_D0_P|
|GND_25|	73|	74|	GND_26|
|HDMI_TXD0_N/EDP_TX0_D0N|	75|	76|	DSI_CLK_N|
|HDMI_TXD0_P/EDP_TX0_D0P|	77|	78|	DSI_CLK_P|
|GND_27|	79|	80|	GND_28|
|HDMI_CLK_N/EDP_TX0_D3N|	81|	82|	DSI_D1_N|
|HDMI_CLK_P/EDP_TX0_D3P|	83|	84|	DSI_D1_P|
|GND_29|	85|	86|	GND_30|
|GPIO0/GPIO1_C5/VBUS_DET|	87|	88|	DP0_HPD|
|SPI0_MOSI|	89|	90|	DP0_AUX_N|
|SPI0_SCK|	91|	92|	DP0_AUX_P|
|SPI0_MISO_M2|	93|	94|	HDMI_CEC|
|SPI0_CS0|	95|	96|	HDMI_HPD|
|SPI0_CS1|	97|	98|	HDMI_SDA / EDP_TX0_AUXN|
|UART0_TXD|	99|	100|	HDMI_SCL / EDP_TX0_AUXP|
|UART0_RXD|	101|	102|	GND_31|
|UART0_RTS|	103|	104|	SPI1_MOSI|
|UART0_CTS|	105|	106|	SPI1_SCK|
|GND_32|	107|	108|	SPI1_MISO|
|USB0_D_N|	109|	110|	SPI1_CS0|
|USB0_D_P|	111|	112|	SPI1_CS1|
|GND_33|	113|	114|	CAM0_PWDN|
|USB1_D_N|	115|	116|	CAM0_MCLK|
|USB1_D_P|	117|	118|	GPIO01/GPIO3_A7/CAM1_PWDN|
|GND_34|	119|	120|	CAM2_MCLK/PCIE30X2_CLKREQN_M1|
|USB2_D_N|	121|	122|	CAM2_PWDN|
|USB2_D_P|	123|	124|	GPIO02/GPIO3_A3/MIPI_CAM2_PDN|
|GND_35|	125|	126|	GPIO03/GPIO3_D0/PCIE20X1_2_WAKEN_M0|
|GPIO04/GPIO4_A4/PCIE_30X1_0_WAKE|	127|	128|	GPIO05/GPIO4_B0/PCIE30X2_PERSTN_M1|
|GND_36|	129|	130|	GPIO06/GPIO4_A7/PCIE_30X2_WAKE|
|PCIE0_RX0_N|	131|	132|	GND_37|
|PCIE0_RX0_P|	133|	134|	PCIE0_TX0_N|
|GND_38|	135|	136|	PCIE0_TX0_P|
|PCIE0_RX1_N|	137|	138|	GND_39|
|PCIE0_RX1_P|	139|	140|	PCIE0_TX1_N|
|GND_40|	141|	142|	PCIE0_TX1_P|
|CAN_RX|	143|	144|	GND_41|
|CAN_TX|	145|	146|	GND_42|
|GND_43|	147|	148|	PCIE0_TX2_N|
|PCIE0_RX2_N|	149|	150|	PCIE0_TX2_P|
|PCIE0_RX2_P|	151|	152|	GND_44|
|GND_45|	153|	154|	PCIE0_TX3_N|
|PCIE0_RX3_N|	155|	156|	PCIE0_TX3_P|
|PCIE0_RX3_P|	157|	158|	GND_46|
|GND_47|	159|	160|	PCIE0_CLK_N|
|PCIE20_2_RXN/SATA30_2_RXN/USBSS_RX_N|	161|	162|	PCIE30_CLK_P|
|PCIE20_2_RXP/SATA30_2_RXP/USBSS_RX_P|	163|	164|	GND_48|
|GND_49|	165|	166|	PCIE20_2_TXN/SATA30_2_TXN/USBSS_TX_N|
|PCIE1_RX_N/SATA30_0_RXN|	167|	168|	PCIE20_2_TXP/SATA30_2_TXP/USBSS_TX_P|
|PCIE1_RX_P/SATA30_0_RXP|	169|	170|	GND_50|
|GND_51|	171|	172|	PCIE1_TX_N/SATA30_0_TXN|
|PCIE1_CLK_N|	173|	174|	PCIE1_TX_P/SATA30_0_TXP|
|PCIE1_CLK_P|	175|	176|	GND_52|
|GND_53|	177|	178|	MOD_SLEEP|
|PCIE_30X4_WAKE|	179|	180|	PCIE_30X4_CLKREQ|
|PCIE_30X4_RST|	181|	182|	PCIE_20X1_2_CLKREQ|
|PCIE_20X1_2_RST|	183|	184|	GBE_MDI0_N|
|I2C0_SCL|	185|	186|	GBE_MDI0_P|
|I2C0_SDA|	187|	188|	GBE_LED_LINK|
|I2C1_SCL|	189|	190|	GBE_MDI1_N|
|I2C1_SDA|	191|	192|	GBE_MDI1_P|
|I2S0_DOUT|	193|	194|	GBE_LED_ACT|
|I2S1_SDI0_M0/PCIE_30X1_0_RST|	195|	196|	GBE_MDI2_N|
|I2S1_LRCK_M0/PCIE_30X1_1_RST|	197|	198|	GBE_MDI2_P|
|I2S0_SCLK/PCIE_30X1_1_WAKE|	199|	200|	GND_54|
|GND_55|	201|	202|	GBE_MDI3_N|
|UART1_TXD|	203|	204|	GBE_MDI3_P|
|UART1_RXD|	205|	206|	GPIO07/GPIO3_A0/PWM10|
|UART1_RTS|	207|	208|	GPIO08/GPIO1_C6/PWM15_IR|
|UART1_CTS|	209|	210|	32KOUT|
|I2S1_MCLK_M0/PCIE30X1_1_CLKREQN_M1|211|212|GPIO10/GPIO4_A3/PCIE_30X1_0_CLKREQ|
|CAM_I2C_SCL|	213|	214|	RECOVERY_KEY|
|CAM_I2C_SDA|	215|	216|	GPIO11/GPIO3_B0/MIPI_CAM3_CLKOUT|
|GND_56|	217|	218|	GPIO12/I2S2_MCLK_M1/MIPI_CAM3_PDN|
|SDMMC_DAT0|	219|	220|	I2S1_DOUT|
|SDMMC_DAT1|	221|	222|	I2S1_DIN|
|SDMMC_DAT2|	223|	224|	I2S1_FS|
|SDMMC_DAT3|	225|	226|	I2S1_SCLK|
|SDMMC_CMD|	227|	228|	GPIO08|
|SDMMC_CLK|	229|	230|	GPIO14|
|GND_57|	231|	232|	I2C2_SCL|
|SHUTDOWN_REQ|	233|234|	I2C2_SDA|
|PMIC_BBAT|	235|	236|	UART2_TXD|
|POWER_EN|	237|	238|	UART2_RXD|
|SYS_RESET|	239|	240|	SLEEP/WAKE
|GND|	241|	242|	GND|
|GND|	243|	244|	GND|
|GND|	245|	246|	GND|
|GND|	247|	248|	GND|
|GND|	249|	250|	GND|
|VDD_IN|	251|	252|	VDD_IN|
|VDD_IN|	253|	254|	VDD_IN|
|VDD_IN|	255|	256|	VDD_IN|
|VDD_IN|	257|	258|	VDD_IN|
|VDD_IN|	259|	260|	VDD_IN  |

</details>


## Introdução ao produto: AIM-IO {#aim-io}

**AIM-IO** é uma placa IO da série ArmSoM AIM, com dimensões de 100x80x29 mm, e também é compatível com os atuais módulos Jetson Nano core. É um minicomputador de IA projetado para fabricantes, alunos e desenvolvedores, capaz de implementar rapidamente a tecnologia de IA em vários dispositivos inteligentes.

<span id="aim-io-doc-section-1" className="armsom-section-anchor" />

## Hardware AIM-IO {#aim-io-hardware}

### Interface de Hardware {#aim-io-hardware-interface}

![AIM-IO](/img/aim/aim-io.png)

<div className="armsom-image-caption">AIM-IO</div>


:::tip

A placa AIM-IO é alimentada por 12V DC.

:::

### Especificações de hardware {#aim-io-hardware-spec}

A placa AIM-IO é uma placa complementar para módulos AIM projetada para ajudar os desenvolvedores que usam módulos AIM na conclusão do desenvolvimento de sistemas e placas embarcadas. Comparado com o Jetson Nano Developer Kit (B01), a placa AIM-IO é do mesmo tamanho, mas adiciona interfaces 2 MIPI CSI, 1 M.2 interface Key-E e 1 MIPI interface DSI.

* 1x DisplayPort
* 1x HDMI-saída
* 4x USB 3.0 Tipo-A
* Gigabit Ethernet
* GPIO: 40-cabeçalho de expansão PIN
* POE: 5 V Alimentação via Ethernet
* Conector de alimentação: Conector DC Barrel para entrada de energia 12V
* Expansão: M.2 (tecla E, PCIe/USB/SDIO/UART), microSD
* MIPI DSI: 1x 4 pistas MIPI DSI até 4K@60fps (x4)
* MIPI CSI0/1: 2x 2 pistas MIPI CSI，Máximo 2.5Gbps por pista.
* MIPI CSI2/3: 1x 4 pistas MIPI CSI，Máximo 2.5Gbps por pista.
* Atualização de firmware e modo de dispositivo via USB Type-C
* Dimensões: 100 x 80 x 29 mm (3.94 x 3.15 x 1.14 pol.)
* Peso: 78.4g

### Definição de alfinete {#aim-io-pin-definition}

<details id="board-40pin">
    <summary>
       AIM7 40-Conector PIN
    </summary>


![ArmSoM AIM7 40Pin](/img/board-pinouts/aim7-40pin.svg)

[Abra a pinagem em tamanho real](/img/board-pinouts/aim7-40pin.svg)

Verificado em relação ao esquema AIM-IO V1.1. Os números no diagrama são pinos físicos. NC significa não conectado; DNP significa não preenchido. Funções alternativas requerem configuração de sistema correspondente; números legados GPIO não são deslocamentos de linha Linux gpiochip. O pino 15 é GPIO3_B0; o pino 31 é GPIO3_B4.

<div className='gpio_style'>

| GPIO número (legado) | Função | Pino físico | Pino físico | Função | GPIO número (legado) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| — | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V | — |
| 20 | UART0_RX_M0 / I2C4_SDA_M2 / PWM2_M0 / GPIO0_C4 | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V | — |
| 21 | UART0_TX_M0 / I2C4_SCL_M2 / PWM4_M0 / I2S1_SDI0_M1 / GPIO0_C5 | <div className='green'>5</div> | <div className='black'>6</div> | GND | — |
| 128 | SPI0_MISO_M1 / UART9_RTSN_M1 / I2S1_MCLK_M0 / GPIO4_A0 | <div className='green'>7</div> | <div className='green'>8</div> | SPDIF0_TX_M0 / I2C5_SCL_M3 / UART1_TX_M1 / GPIO1_B6 | 46 |
| — | GND | <div className='black'>9</div> | <div className='green'>10</div> | PWM13_M2 / I2C5_SDA_M3 / UART1_RX_M1 / GPIO1_B7 | 47 |
| 62 | PWM14_M2 / I2C8_SCL_M2 / UART1_RTSN_M1 / GPIO1_D6 | <div className='green'>11</div> | <div className='green'>12</div> | SPI0_MOSI_M1 / UART9_CTSN_M1 / I2S1_SCLK_M0 / GPIO4_A1 | 129 |
| 58 | SPI1_CLK_M2 / UART4_TX_M0 / PWM0_M1 / I2C1_SCL_M4 / I2S0_SDO3 / I2S0_SDI2 / GPIO1_D2 | <div className='green'>13</div> | <div className='black'>14</div> | GND | — |
| 104 | GPIO3_B0 / PWM9_M0 / MIPI_CAM3_CLKOUT | <div className='green'>15</div> | <div className='green'>16</div> | GPIO1_D5 / SPI1_CS1_M2 / PDM0_SDI0_M0 | 61 |
| — | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | SPI1_CS0_M2 / UART4_RX_M0 / PWM1_M1 / I2C1_SDA_M4 / PDM0_SDI3_M0 / I2S0_SDI1 / GPIO1_D3 | 59 |
| 42 | SPI0_MOSI_M2 / PCIE30X4_PERSTN_M3 / UART4_RX_M2 / PDM1_SDI3_M1 / GPIO1_B2 | <div className='green'>19</div> | <div className='black'>20</div> | GND | — |
| 41 | SPI0_MISO_M2 / PCIE30X4_WAKEN_M3 / PDM1_SDI2_M1 / GPIO1_B1 | <div className='green'>21</div> | <div className='green'>22</div> | SPI1_MISO_M2 / UART6_TX_M2 / I2C7_SCL_M0 / I2S0_SDO1 / GPIO1_D0 | 56 |
| 43 | SPI0_CLK_M2 / SATA0_ACT_LED_M1 / PCIE30X1_0_WAKEN_M2 / PDM1_CLK1_M1 / UART4_TX_M2 / GPIO1_B3 | <div className='green'>23</div> | <div className='green'>24</div> | SPI0_CS0_M2 / PCIE30X1_0_PERSTN_M2 / PDM1_CLK0_M1 / UART7_RX_M2 / GPIO1_B4 | 44 |
| — | GND | <div className='black'>25</div> | <div className='green'>26</div> | GPIO1_B5 / UART7_TX_M2 / SPI0_CS1_M2 | 45 |
| 16 | I2C2_SDA_M0 / CAN0_RX_M0 / SPI0_MOSI_M0 / PWM1_M0 / GPIO0_C0 | <div className='green'>27</div> | <div className='green'>28</div> | GPIO0_B7 / CAN0_TX_M0 / SPI0_CS1_M0 / I2C2_SCL_M0 / PWM0_M0 | 15 |
| 103 | PWM8_M0 / GPIO3_A7 | <div className='green'>29</div> | <div className='black'>30</div> | GND | — |
| 108 | GPIO3_B4 / I2S2_MCLK_M1 / MIPI_CAM3_PDN | <div className='green'>31</div> | <div className='green'>32</div> | GPIO3_A0 / PWM10_M0 / SPI4_MISO_M1 / I2C6_SDA_M4 / I2S3_MCLK | 96 |
| 105 | UART2_TX_M2 / PWM2_M1 / GPIO3_B1 | <div className='green'>33</div> | <div className='black'>34</div> | GND | — |
| 130 | I2S1_LRCK_M0 / SPI0_CLK_M1 / GPIO4_A2 | <div className='green'>35</div> | <div className='green'>36</div> | GPIO1_D7 / I2C8_SDA_M2 / UART1_CTSN_M1 | 63 |
| 57 | UART6_RX_M2 / I2C7_SDA_M0 / GPIO1_D1 / SPI1_MOSI_M2 | <div className='green'>37</div> | <div className='green'>38</div> | GPIO4_A5 / UART3_TX_M2 / I2C3_SDA_M2 / I2S1_SDI0_M0 | 133 |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | GPIO4_B1 / SPI0_CS1_M1 / UART8_RX_M0 / I2C6_SCL_M3 / I2S1_SDO0_M0 | 137 |

</div>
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
            <h2>AIM7 núcleo</h2>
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
            <h2>AIM7uboot</h2>
            <p>ArmSoM/u-boot</p>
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
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 para AIM7:** <br/>Debian 12 (Bookworm) imagens do sistema. Abra a pasta do produto correspondente na unidade compartilhada; as versões disponíveis e variantes de desktop estão listadas lá. | [Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS para AIM7:** <br/>Ubuntu 22.04 Imagens do sistema LTS (Jammy Jellyfish). Selecione a imagem correspondente na pasta do produto no drive compartilhado. | [Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Sistemas de terceiros   {#third-party-systems}

| logotipo  | Descrição  | Baixar|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian para AIM7 :** <br/>  Armbian é uma estrutura de construção de computação que permite aos usuários criar imagens prontas para uso com kernels funcionais em configurações variáveis de espaço de usuário para vários computadores de placa única. Ele fornece várias imagens pré-construídas para algumas placas suportadas. Geralmente são com sabor Debian ou Ubuntu. | [imagem armiana](https://armbian.com/boards/armsom-aim7-io) |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **ubuntu-rockchip para AIM7:** <br/> Este projeto visa fornecer uma experiência Ubuntu padrão para dispositivos Rockchip RK3588. Comece hoje mesmo com uma imagem de servidor ou desktop Ubuntu para um ambiente familiar. | [ubuntu-rockchip](https://github.com/Joshua-Riek/ubuntu-rockchip/releases) |

### AIM7 Recursos de hardware  {#aim7-hardware-resources}

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>AIM7 Recursos de hardware</span>
</a>

<br/>

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📄</i>
            </div>
            <div class="content">
                <h2>AIM7SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>AIM7 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>AIM7SMD</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📑</i>
        </div>
        <div class="content">
            <h2>Ficha técnica</h2>
        </div>
    </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>💡</i>
        </div>
        <div class="content">
            <h2>Caso 3D</h2>
        </div>
    </div>
</a>
</div>
<br/>

<span id="aim-io-doc-section-2" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## AIM7 Manual do usuário {#aim-io-user-manual}

O Manual do Usuário AIM-IO ajuda os usuários a entender o uso básico dos produtos AIM e os preparativos necessários para começar a usar seu ArmSoM-AIM 🚀.

<span id="aim-io-doc-section-3" className="armsom-section-anchor" />

### Primeiros passos {#aim-io-getting-started}

#### Preparação de ferramentas {#aim-io-tools-preparation}

Prepare a fonte de alimentação do kit e escolha a memória eMMC integrada ou um cartão microSD para a inicialização. Os demais itens dependem do uso.

| Uso | O que preparar |
| --- | --- |
| Alimentar o kit | AIM7 + AIM-IO V1.1 e uma fonte (12 V DC, 2–3 A) com plugue cilíndrico com diâmetro externo de 5,5 mm e interno de 2,0 mm. |
| Gravar na memória eMMC integrada | Conecte a porta USB-C de AIM-IO ao computador com um cabo USB-C de dados. Mantenha a placa alimentada durante a gravação. |
| Inicializar pelo microSD | Um cartão microSD (TF) de pelo menos 8 GB, classe 10 ou superior, e um leitor de cartões. |
| Área de trabalho local | Monitor com HDMI ou DisplayPort, cabo de vídeo compatível, teclado e mouse. |
| Acesso remoto por SSH | Configure o nome da máquina, a conta de usuário, a rede e o SSH durante a instalação inicial. Para a conexão com fio, prepare um cabo Ethernet. |
| Câmera | [IMX219](#aim-io-csi-imx219) / [ArmSoM Camera Module 1](./armsom-camera-module1) (OV13850) / [SC132GS](#aim-io-sc132gs) |
| Tela MIPI | [Display 10 HD](./armsom-display-10-hd) |

A ArmSoM testou estes cartões SanDisk: microSD de 32 GB para desenvolvimento, cartões de 32 GB para câmeras veiculares ou de vigilância para uso contínuo, 8 GB classe 10 e microSDXC de 128 GB classe 10 (48 MB/s).

#### Fonte de alimentação {#aim-io-power-supply}

Conecte a fonte ao conector cilíndrico da AIM-IO. Para alimentar o módulo separadamente, consulte a [alimentação do módulo](#module-power-supply).

#### Acessórios {#accessories}

<div class="cards cards--two-column">
<a href="./armsom-display-7-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/display-7-hd.webp')} alt="Display 7 HD" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Display 7 HD</h2>
        <p>Tela sensível ao toque MIPI DSI de 7 polegadas.</p>
    </div>
</div>
</a>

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

<a href="./armsom-camera-module2" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/camera-module2.webp')} alt="Camera Module 2" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Camera Module 2</h2>
        <p>Módulo de câmera MIPI CSI-2 de 8 megapixels com sensor Sony IMX219.</p>
    </div>
</div>
</a>

<a href="./sige-active-cooling-kit#aim7" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/heatsinks/aim7-front-optimized.webp')} alt="Kit de refrigeração ativa ArmSoM · AIM7" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Kit de refrigeração ativa ArmSoM</h2>
        <p>Kit com dissipador de calor e ventilador para AIM7.</p>
    </div>
</div>
</a>
</div>

<span id="aim-io-doc-section-4" className="armsom-section-anchor" />

### Opções de gravação {#aim-io-image-burning-options}

<FlashOptions model="aim7" />

As imagens do sistema da série ArmSoM incluem vários sistemas de arquivos raiz e você pode escolher a imagem apropriada para suas necessidades.

:::info
informações
A imagem do sistema inclui o kernel Linux, programas básicos, etc., que são essenciais para executar produtos da série ArmSoM. Portanto, precisamos instalar a imagem antes de operar o produto.

:::

#### Obtendo a imagem do sistema {#aim-io-obtaining-the-system-image}

Visite a página de introdução dos recursos do Google Drive para obter a imagem do sistema: [Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)

:::tip
1. O nome de usuário/senha padrão para as imagens oficiais é armsom/armsom ou root/root.
2. Ubuntu, Armbian e OpenWrt oferecem mais opções para entusiastas de código aberto fornecidas por ArmSoM.

:::

#### Gravando sistemas Ubuntu, Armbian ou OpenWrt {#aim-io-burning-ubuntu-armbian-or-openwrt-systems}

<span id="flash-community-sd" className="armsom-section-anchor" />

##### Gravar a imagem no microSD com um leitor de cartões {#aim-io-using-a-card-reader-to-burn-to-microsd}

**Usando o Etcher para gravar a imagem do sistema operacional no microSD**

Este método é adequado para gravar o sistema em um cartão SD e está disponível nos sistemas operacionais Windows, macOS e Linux x64.

:::tip
 Preparação
1. Um cartão microSD
2. Um leitor de cartão SD
3. Baixe a imagem do sistema Ubuntu / Armbian / OpenWrt correspondente
4. Insira o cartão SD no leitor SD e conecte-o à porta USB do seu computador

:::

**Usando o Etcher para gravar a imagem do sistema operacional no microSD**

1. Baixe balenaEtcher do [site balena](https://etcher.balena.io/), selecionando a versão do seu sistema operacional host. A versão Linux está no formato AppImage.
2. Insira o cartão microSD no leitor microSD.
3. Abra a janela do Etcher, selecione “Flash do arquivo” e localize a imagem baixada. Clique duas vezes para selecioná-lo.

![balenaEtcher-flash-from-file](/img/tools/balenaEtcher-flash-from-file.png)

<div className="armsom-image-caption">balenaEtcher-flash-do-arquivo</div>


4. Clique em “Selecionar destino” para escolher o cartão microSD no qual deseja gravar.
5. Clique em “Flash” e aguarde a conclusão do processo; isso pode levar algum tempo.
6. Após a gravação bem-sucedida, você verá uma mensagem de confirmação.

![balenaEtcher-flash-success](/img/tools/balenaEtcher-flash-success.png)

<div className="armsom-image-caption">balenaEtcher-flash-sucesso</div>


:::tip
 se o flash falhar
1. No Windows, o processo de gravação de imagem precisa ser “Executar como Administrador”. Alguns usuários Linux podem precisar usar o `chmod` comando para torná-lo executável.
2. Se a gravação da imagem falhar, tente novamente.

:::

**Usando Win32DiskImager para gravar a imagem do sistema operacional em microSD**

1. [Baixar](https://win32diskimager.org/) a ferramenta Win32DiskImager.
2. Abra Win32DiskImager.
3. Clique no ícone da pasta e selecione a imagem que deseja escrever.
4. Após concluir os passos anteriores, clique no botão “Escrever” para começar a escrever a imagem e aguarde o término do processo.

<span id="flash-community-emmc" className="armsom-section-anchor" />

##### Gravar a imagem na eMMC via USB {#aim-io-using-usb-cable-to-burn-to-emmc}

###### Aquisição e instalação de ferramentas {#aim-io-tool-acquisition-and-installation}

Gravar a imagem em eMMC requer a ferramenta de gravação RKDevTool e o RK Driver Assistant (Driver Assistant).

Clique no link: [Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)

![baidu-flash-tool](/img/general-tutorial/baidu-flash-tool.jpeg)

<div className="armsom-image-caption">ferramenta flash baidu</div>


###### Instalando o Assistente de Driver {#aim-io-installing-driver-assistant}

Descompacte o pacote de software Driver Assistant e clique duas vezes em DriverInstall.exe para entrar na interface de instalação do driver.

Clique em “Instalar driver” para iniciar a instalação. Se você não tiver certeza se uma versão antiga do driver já está instalada, primeiro clique em “Desinstalar driver” para removê-lo e, em seguida, clique em “Instalar driver”.

![Instalação do Driver Assistant](/img/general-tutorial/install-driver-assitant.png)

<div className="armsom-image-caption">assistente de driver de instalação</div>


###### Instalando RKDevTool {#aim-io-installing-rkdevtool}

RKDevTool é uma ferramenta de gravação USB dedicada para produtos Rockchip na plataforma Windows, permitindo que você baixe a imagem do sistema para o produto via USB.

Após descompactar o pacote, ele pode ser utilizado sem instalação; clique duas vezes em RKDevTool.exe para acessar a interface do software.

O software possui três seções principais: download da imagem (para gravar a imagem de acordo com o endereço), atualização do firmware e funções avançadas.

###### Modo Maskrom/Loader para gravação de imagem {#aim-io-maskromloader-mode-for-image-burning}

Este modo é adequado para produtos cujo sistema não foi queimado ou onde o sistema queimado está corrompido e não pode ser executado **(Aplicável a todas as situações)**.

Abrimos a ferramenta de gravação RKDevTool e configuramos o produto para entrar no modo de gravação.

```
Please refer to the product-related instructions for operations; the methods to enter Maskrom mode are generally similar across different products.

1. Prepare a Type-C cable for image burning.
2. Disconnect all possible power connections to the product, such as power cables, USB cables, etc.
3. Connect one end of the Type-C cable to the product's OTG interface and the other end to your computer's USB port, then open the RKDevTool software.
4. Short the 10 and 11 pins on the 12-pin interface (as shown) to enter loader mode, then power the product using DC.
5. Wait for the software to prompt that a MASKROM/LOADER device has been found (as shown below), then you can release the button.
6. If it does not succeed, repeat steps 2-5.
```

Encurtando os pinos 10 e 11 para entrar no modo carregador.
![aimio-recovery](/img/aim/aimio-recovery.png)

<div className="armsom-image-caption">recuperação aimio</div>


Mantenha pressionado o botão maskrom no aim7 para entrar no modo maskrom.

![aimio-maskrom](/img/aim/aimio-maskrom.png)

<div className="armsom-image-caption">máscara de aimio</div>


Comece a queimar o sistema.

![rkdevtool-install-emmc](/img/general-tutorial/rkdevtool-install-emmc.png)

<div className="armsom-image-caption">rkdevtool-install-emmc</div>


1. Selecione a opção “Baixar imagem”.
2. Confirme se a placa entrou no modo Maskrom.
3. Clique na célula em branco para selecionar os arquivos MiniLoaderAll e Image a serem usados; o MiniLoaderAll e a imagem correspondentes são armazenados no Google Drive.
4. Na opção “Armazenamento”, selecione a mídia de destino eMMC e selecione “Forçar gravação por endereço” e clique em “Executar”.
5. Aguarde a conclusão da gravação, após o que o dispositivo será reiniciado automaticamente, conforme mostrado no lado direito da imagem com “Baixar imagem OK”.

#### Sistema de gravação Debian {#aim-io-burning-debian-system}

##### Usando um leitor de cartão para gravar em microSD {#aim-io-using-a-card-reader-to-burn-to-microsd-1}

###### Instalando SDDiskTool {#aim-io-installing-sddisktool}

Gravar a imagem em microSD requer o uso da ferramenta de gravação SDDiskTool_version.exe.

Clique no link: [Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)

![baidu-SDDiskTool](/img/general-tutorial/baidu-sd-disk-tool.png)

<div className="armsom-image-caption">baidu-SDDiskTool</div>


Após descompactar o pacote, você poderá utilizá-lo sem instalação; clique duas vezes em SD_Firmware_Tool.exe para acessar a interface do software.

###### Queimando a imagem {#aim-io-burning-the-image}

Abra o arquivo executável SDDiskTool (SD_Firmware_Tool.exe) e insira o cartão SD.

Primeiro, selecione o cartão SD correto para gravar, depois defina o modo de função para "SD Boot", selecione a imagem para gravar e, finalmente, clique em "Iniciar" para criar a imagem de gravação no cartão SD.

![SDDiskTool](/img/general-tutorial/sd-disk-tool.png)

<div className="armsom-image-caption">Ferramenta SDDisk</div>


Seja paciente enquanto o cartão SD está sendo queimado. Se a imagem for grande, o tempo de gravação aumentará proporcionalmente.

:::tip
Lembrete de dica
1. Clicar em "Criar" pode ocasionalmente resultar em um erro informando que não é possível gravar; você pode fechar a janela de erro e tentar começar a criar novamente. Se ainda não funcionar, tente formatar o cartão SD.
2. O firmware baixado do Google Drive precisa ser extraído antes de carregar. Em PCs com Windows, a ferramenta deve ser executada com privilégios de administrador para ser executada.

:::

##### Usando o cabo USB para gravar em eMMC {#aim-io-using-usb-cable-to-burn-to-emmc-1}

Abrimos a ferramenta de gravação RKDevTool e configuramos o produto para entrar no modo de gravação.

```
1. Prepare a Type-C cable for image burning.
2. Disconnect all possible power connections to the product, such as power cables, USB cables, etc.
3. Connect one end of the Type-C cable to the product's OTG interface and the other end to your computer's USB port, then open the RKDevTool software.
4. Press and hold the Recovery button, then power the product using DC.
5. Wait for the software to prompt that a LOADER device has been found (as shown below), then you can release the button.
6. If it does not succeed, repeat steps 2-5.
```

![recovery-flash-tool](/img/general-tutorial/recovery-flash-update.png)

<div className="armsom-image-caption">ferramenta de flash de recuperação</div>


![Ferramenta de gravação Maskrom](/img/general-tutorial/maskroot-flash-update.jpg)

<div className="armsom-image-caption">ferramenta de flash de máscara</div>


O progresso intermitente será exibido à direita e, após a conclusão, você será solicitado:
![rkdevtool-success](/img/tools/rkdevtool-success.png)

<div className="armsom-image-caption">rkdevtool-sucesso</div>


:::tip
 Análise de Falhas de Flashing
Se ocorrer um erro de "Falha na inicialização no download" durante o processo de atualização, ou se houver erros durante o processo, conforme mostrado na imagem, geralmente é devido à má conexão com o cabo USB, cabos de baixa qualidade ou energia insuficiente da porta USB do computador. Altere o cabo USB ou a porta USB no computador para solucionar o problema.

:::

Claro! Aqui está a tradução:

---

## Testes de interfaces e desempenho {#interface-performance-tests}

<span id="aim-io-doc-section-5" className="armsom-section-anchor" />

### Uso da interface {#aim-io-interface-usage}

**AIM5 (RK3576) e AIM7 (RK3588) compartilham a placa portadora AIM-IO; use esta página para conexões de interface e operação básica em qualquer módulo.** Exemplos de saída usam AIM7 com Debian 12 / Linux 6.1 oficial. Confirme os nomes dos dispositivos, números GPIO e sobreposições para seu módulo e imagem.

#### 1. Depurar porta serial {#aim-io-1-debug-serial-port}

Conecte um adaptador serial USB para TTL ao cabeçalho de depuração da placa transportadora, conforme mostrado abaixo. Cruze RX/TX e conecte GND.

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![UART de depuração da AIM-IO com RX no pino 3, TX no pino 4 e GND nos pinos 7, 9 e 11.](/img/aim/aim-io-debug-uart.svg)

<figcaption>Conte da esquerda para a direita, como na foto. Conecte GND a um dos pinos 7, 9 ou 11.</figcaption>
</figure>

Esses números referem-se ao cabeçalho de depuração na imagem, não ao cabeçalho 40-pin.

:::tip
 Configurações da porta serial

- Taxa de transmissão: **1500000**
- Bits de dados: 8
- Bits de parada: 1
- Paridade: Nenhuma
- Controle de fluxo: Nenhum

:::

Configure o terminal serial e ligue a placa para visualizar os logs de inicialização e fazer login.

| Nome de usuário | Senha padrão |
| --- | --- |
| `root` | `root` |
| `armsom` | `armsom` |

#### 2. Porta Ethernet {#aim-io-2-ethernet-port}

1. Primeiro, conecte uma extremidade do cabo Ethernet na porta Ethernet do ArmSoM-AIM e conecte a outra extremidade a um roteador, garantindo que a rede esteja funcionando.
2. Após a inicialização, o sistema atribuirá automaticamente um endereço IP à placa Ethernet via DHCP sem qualquer configuração adicional.
3. Para verificar o endereço IP no sistema ArmSoM-AIM Linux, use o seguinte comando:

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host
       valid_lft forever preferred_lft forever
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether c2:ed:bc:48:3b:7a brd ff:ff:ff:ff:ff:ff
    inet 192.168.10.106/24 brd 192.168.10.255 scope global dynamic noprefixroute eth0
       valid_lft 86396sec preferred_lft 86396sec
    inet6 fe80::7351:88a9:9b4c:11be/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```

Após a inicialização do ArmSoM-AIM, existem três maneiras de verificar o endereço IP:

- Conecte-se a um display HDMI, faça login no sistema e use o terminal para inserir o `ip a` comando.
- Use o terminal de porta serial de depuração para inserir o `ip a` comando para verificar o endereço IP.
- Se não houver porta serial de depuração ou exibição HDMI, você pode verificar o endereço IP do ArmSoM-AIM através da interface de gerenciamento do roteador. No entanto, este método muitas vezes não exibe o endereço IP do ArmSoM-AIM. Se não estiver visível, siga estas etapas de solução de problemas:
    - Primeiro, verifique se o sistema Linux inicializou corretamente. Se o LED verde do ArmSoM-AIM estiver sólido, geralmente indica uma inicialização normal. Se apenas o LED vermelho estiver aceso, o sistema não inicializou corretamente.
    - Certifique-se de que o cabo Ethernet esteja conectado com segurança ou tente um cabo diferente.
    - Teste com outro roteador, pois muitos problemas surgem quando os roteadores não atribuem endereços IP corretamente ou os atribuem, mas não os exibem na interface de gerenciamento.
    - Se nenhum roteador alternativo estiver disponível, conecte um monitor HDMI ou use a porta serial de depuração para verificar o endereço IP.

:::tip

É importante observar que o ArmSoM-AIM atribui automaticamente um endereço IP via DHCP sem qualquer configuração necessária.

:::

4. Use o `ping` comando para verificar a conectividade da rede.

O comando para testar a conectividade de rede é o seguinte. Você pode interromper o `ping` comando usando o atalho Ctrl+C:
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

#### 3. M.2 Tecla E (Wi-Fi / Bluetooth) {#aim-io-3-m2-key-e-wi-fi--bluetooth}

AIM-IO fornece um slot M.2 Key E. O exemplo a seguir usa o testado **Intel AX200**: Wi-Fi usa PCIe, enquanto Bluetooth usa USB. Instale a placa e conecte suas antenas antes de ligar a placa.

##### Identifique o AX200 {#aim-io-identify-the-ax200}

```bash
armsom@armsom:~$ lspci -nnk -s 01:00.0
```

Resultado coletado do quadro:

```text
01:00.0 Network controller [0280]: Intel Corporation Wi-Fi 6 AX200 [8086:2723] (rev 1a)
        Subsystem: Intel Corporation Wi-Fi 6 AX200NGW [8086:0084]
        Kernel driver in use: iwlwifi
        Kernel modules: iwlwifi
```

Usar `lspci -nn` para encontrar primeiro o endereço PCIe real. `Kernel driver in use: iwlwifi` confirma que o motorista está vinculado. Se o log relatar `no suitable firmware found`, verifique se a imagem contém `/lib/firmware/iwlwifi-cc-a0-72.ucode`.

##### Usar Wi-Fi {#aim-io-use-wi-fi}

1. Inicie o NetworkManager, habilite o Wi-Fi e verifique o nome da interface sem fio (`wlp1s0` neste exemplo):

```bash
armsom@armsom:~$ sudo systemctl start NetworkManager
armsom@armsom:~$ sudo nmcli radio wifi on
armsom@armsom:~$ nmcli device status
```

2. Digitalize e liste redes Wi-Fi próximas:

```bash
armsom@armsom:~$ sudo nmcli device wifi list ifname wlp1s0 --rescan yes
```

3. Conecte-se a uma rede e digite a senha quando solicitado:

```bash
armsom@armsom:~$ sudo nmcli --ask device wifi connect 'YourWiFiName' ifname wlp1s0
```

O NetworkManager salva uma conexão bem-sucedida e se reconecta nas inicializações subsequentes. Verifique o status da conexão:

```bash
armsom@armsom:~$ nmcli -f DEVICE,TYPE,STATE device
```

Trecho do quadro:

```text
DEVICE          TYPE      STATE
wlp1s0          wifi      connected
```

4. Desconecte a conexão Wi-Fi atual:

```bash
armsom@armsom:~$ sudo nmcli device disconnect wlp1s0
```

##### Usar Bluetooth {#aim-io-use-bluetooth}

```bash
armsom@armsom:~$ lsusb -d 8087:0029
armsom@armsom:~$ bluetoothctl show
```

Trecho do quadro:

```text
Bus 004 Device 002: ID 8087:0029 Intel Corp. AX200 Bluetooth
Controller 38:7A:0E:75:1A:15 (public)
        Name: armsom
        Alias: armsom
        Class: 0x007c0000
        Powered: yes
```

Coloque o dispositivo de destino no modo de descoberta/emparelhamento e use `bluetoothctl`. Substitua o endereço de exemplo pelo endereço encontrado durante a digitalização:

```text
armsom@armsom:~$ bluetoothctl
[bluetooth]# power on
[bluetooth]# agent on
[bluetooth]# default-agent
[bluetooth]# scan on
[bluetooth]# pair AA:BB:CC:DD:EE:FF
[bluetooth]# trust AA:BB:CC:DD:EE:FF
[bluetooth]# connect AA:BB:CC:DD:EE:FF
[bluetooth]# scan off
[bluetooth]# quit
```

#### 4. HDMI {#aim-io-4-hdmi}

| Modelo | AIM7 | AIM5  |
| ----- | ----- | ------ |
| Resolução | 8Kp60 | 4Kp120 |

1. Use um cabo HDMI para conectar o ArmSoM-AIM a um monitor HDMI.
2. Se o display HDMI exibir uma imagem após a inicialização do sistema Linux, a interface HDMI está funcionando corretamente.

:::tip

Observe que muitos laptops possuem portas HDMI que suportam apenas a funcionalidade de saída. Isso significa que eles não podem exibir a saída HDMI de outros dispositivos em suas telas. Ao tentar conectar a placa de desenvolvimento HDMI a uma porta HDMI de laptop, confirme se o seu laptop suporta a funcionalidade de entrada HDMI. Se nenhuma exibição for exibida, verifique primeiro se a versão do sistema inclui um ambiente desktop, pois as versões do servidor mostram apenas o terminal.

:::

#### 5. DP (DisplayPort) {#aim-io-5-dp-displayport}

| Modelo | AIM7 | AIM5  |
| ----- | ----- | ------ |
| Resolução | 4Kp60 | 4Kp60 |

1. Use um cabo DP para conectar o ArmSoM-AIM a um monitor DP.
2. Se o display DP exibir uma imagem após a inicialização do sistema Linux, a interface DP está funcionando corretamente.

#### 6. USB {#aim-io-6-usb}

AIM-IO fornece quatro portas USB 3.0 Tipo A para teclados, mouses, unidades USB e câmeras UVC.

##### Teclado, mouse e velocidade USB {#aim-io-keyboard-mouse-and-usb-speed}

Conecte um teclado ou mouse para usá-lo na área de trabalho. Inspecione a topologia USB com:

```bash
armsom@armsom:~$ lsusb -t
```

Trecho do quadro:

```text
/:  Bus 03.Port 1: Dev 1, Class=root_hub, Driver=xhci-hcd/1p, 5000M
    |__ Port 1: Dev 2, If 0, Class=Hub, Driver=hub/4p, 5000M
        |__ Port 4: Dev 3, If 0, Class=Mass Storage, Driver=usb-storage, 5000M
```

Verifique a velocidade na linha real do dispositivo: `5000M` indica USB 3.0 para esta unidade; `480M` indica USB 2.0. Velocidades mais baixas são normais para teclados e mouses. A velocidade do hub raiz por si só não estabelece a velocidade do periférico.

##### USB Armazenamento {#aim-io-usb-storage}

```bash
armsom@armsom:~$ lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS /dev/sda
```

Resultado coletado do quadro:

```text
NAME    SIZE TYPE FSTYPE MOUNTPOINTS
sda    29.3G disk
└─sda1 29.3G part vfat
```

Confirme o dispositivo e a partição reais antes da montagem. Este exemplo usa `/dev/sda1`:

```bash
armsom@armsom:~$ sudo mkdir -p /mnt/usb
armsom@armsom:~$ sudo mount /dev/sda1 /mnt/usb
armsom@armsom:~$ ls /mnt/usb
# Unmount before unplugging the drive.
armsom@armsom:~$ sudo umount /mnt/usb
```

##### USB Câmera {#aim-io-usb-camera}

Conecte uma câmera USB compatível com UVC e localize seu nó e formatos suportados. Não use um nó de câmera MIPI para este teste.

```bash
armsom@armsom:~$ v4l2-ctl --list-devices
armsom@armsom:~$ v4l2-ctl -d /dev/videoX --list-formats-ext
```

Substitua `/dev/videoX` pelo nó de captura UVC real. Em uma imagem de desktop, você também pode visualizar a câmera no Cheese.

Em uma sessão de desktop, use o comando a seguir para pré-visualizar com decodificação por hardware. O exemplo usa o nó de captura `/dev/video40`.

```bash
gst-launch-1.0 v4l2src device=/dev/video40 \
  ! 'image/jpeg,width=1920,height=1080,framerate=30/1' \
  ! jpegparse ! mppjpegdec format=NV12 dma-feature=true \
  ! glimagesink sync=false
```

![usb-camera](/img/general-tutorial/usb-camera.webp)

<div className="armsom-image-caption">usb-camera</div>

##### USB Piscando tipo C {#aim-io-usb-type-c-flashing}

A porta Type-C da placa transportadora se conecta a um computador para piscar no modo Loader/Maskrom. Veja [Opções de gravação de imagem](#aim-io-image-burning-options) nesta página. Alimente a placa através da entrada 12V DC descrita acima.

#### 7. Cartão TF {#aim-io-7-tf-card}

Inicialize a partir de eMMC, insira um cartão TF/microSD e inspecione seu dispositivo e partições. Na placa testada, `/dev/mmcblk1` é o cartão TF e `/dev/mmcblk0` é eMMC; não os confunda.

```bash
armsom@armsom:~$ lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS /dev/mmcblk1
armsom@armsom:~$ cat /sys/class/block/mmcblk1/device/type
```

Resultado coletado do quadro:

```text
NAME         SIZE TYPE FSTYPE MOUNTPOINTS
mmcblk1     29.1G disk
├─mmcblk1p1    8M part
├─mmcblk1p2  128M part ext2
└─mmcblk1p3   29G part ext4
SD
```

Este cartão de exemplo contém uma imagem do sistema; um cartão de dados pode ter partições diferentes. Selecione uma partição com um sistema de arquivos de `lsblk`. O exemplo a seguir monta a terceira partição somente leitura:

```bash
armsom@armsom:~$ sudo mkdir -p /mnt/tfcard
armsom@armsom:~$ sudo mount -o ro /dev/mmcblk1p3 /mnt/tfcard
armsom@armsom:~$ ls /mnt/tfcard
armsom@armsom:~$ sudo umount /mnt/tfcard
```

#### 8. RTC {#aim-io-8-rtc}

O AIM7 testado usa um RTC compatível com HYM8563 em `i2c4`. Conecte a bateria reserva RTC e confirme o registro do dispositivo:

```bash
armsom@armsom:~$ cat /sys/class/rtc/rtc0/name
armsom@armsom:~$ dmesg | grep rtc-hym8563
```

Trecho do quadro:

```text
rtc-hym8563 4-0051
[    2.149494] rtc-hym8563 4-0051: rtc information is valid
[    2.156470] rtc-hym8563 4-0051: registered as rtc0
```

Verifique se a hora do sistema está correta antes de gravá-la no RTC:

```bash
armsom@armsom:~$ date
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
armsom@armsom:~$ sudo poweroff
```

Deixe a bateria RTC conectada e desconecte apenas a alimentação principal. Ligue novamente após alguns minutos e use `hwclock -r -f /dev/rtc0` para verificar se o tempo avançou. Desconectar a bateria reserva não testa a cronometragem com bateria reserva.

#### 9. MIPI-CSI {#aim-io-9-mipi-csi}

| Porta | Módulo de câmera | Resolução e taxa de quadros do sensor |
| --- | --- | --- |
| CAM0 (J13) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#aim-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recorte)<br/>640×480 @ 30 fps |
| CAM0 (J13) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#aim-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recorte)<br/>640×480 @ 30 fps |
| CAM1 (J49) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#aim-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recorte)<br/>640×480 @ 30 fps |
| CAM1 (J49) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#aim-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recorte)<br/>640×480 @ 30 fps |
| CAM2 (J12) | [ArmSoM Camera Module 1 (OV13850)](#aim-io-ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| CAM2 (J12) | [SC132GS (DC132, colorido)](#aim-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |
| CAM3 (J24) | [ArmSoM Camera Module 1 (OV13850)](#aim-io-ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| CAM3 (J24) | [SC132GS (DC132, colorido)](#aim-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |

:::caution Atenção

- **Desligue a alimentação antes de conectar ou remover o cabo flat.** Selecione o overlay conforme o endereço I²C real do IMX219. Alguns módulos ArmSoM também usam `0x10`.
- Não reutilize estes sinais da câmera como GPIO.
  - J12 · RESET → J41.11, STROBE / PWDN → M.2 Key E ALERT#
  - J24 · RESET → J41.36, STROBE / PWDN → J41.15

:::

<span id="aim-io-camera-ports-and-overlays" className="armsom-section-anchor" />

**Ativar a câmera pela linha de comando (todos os sistemas)**

No arquivo de inicialização, remova o `#` do início da linha da porta e do módulo em uso. Comente as demais linhas de câmera dessa porta.

```bash
sudo nano /boot/uEnv/uEnvarmsom-aim7-io.txt
```

```ini
# CAM0 (J13)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-raspberry-pi-camera-module-v2-imx219-j13-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-armsom-camera-module2-imx219-j13-overlay.dtbo

# CAM1 (J49)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-raspberry-pi-camera-module-v2-imx219-j49-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-armsom-camera-module2-imx219-j49-overlay.dtbo

# CAM2 (J12)
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-camera-ov13850-cs2-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-camera-sc132gs-cs2-overlay.dtbo

# CAM3 (J24)
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-camera-ov13850-cs3-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-aim7-camera-sc132gs-cs3-overlay.dtbo
```

**Menu gráfico · apenas no ArmSoM OS**

Execute `sudo armsom-overlay` em um terminal. Use ↑/↓ e a barra de espaço para desmarcar o módulo anterior e selecionar o novo na mesma porta. Pressione Esc, selecione **OK** em **Review** e pressione Enter. Consulte o [guia de overlays](/advanced-manual/overlay#menu-config).

Depois de salvar as alterações por qualquer um dos métodos, execute `sudo reboot`. Se o overlay não estiver disponível, atualize o kernel e os arquivos da árvore de dispositivos da placa.

<span id="aim-io-check-sensor-ids" className="armsom-section-anchor" />

<span id="camera-list" className="armsom-section-anchor" />

**Identificar câmeras e nós de vídeo**

```bash
armsom-camera list
```

Localize `/dev/videoN` pelo modelo e pelo conector e substitua o nó nos comandos abaixo.

<span id="aim-io-basic-commands-and-tools" className="armsom-section-anchor" />

<details>
<summary>Instalar as ferramentas de captura se necessário</summary>

Se o sistema não encontrar `gst-launch-1.0`, execute os comandos abaixo.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

As edições desktop e Server permitem tirar fotos e gravar vídeos. A prévia requer um desktop. Pressione `Ctrl+C` para sair. Interrompa todas as capturas antes de mudar de modo.

##### CAM0 (J13) / CAM1 (J49) {#aim-io-csi-imx219}

###### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#aim-io-imx219-camera}

[Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) · [ArmSoM Camera Module 2](/armsom-camera-module2)

**Padrão ao iniciar · 3280×2464 @ 15 fps**

**Capturar uma imagem JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=30 ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=imx219.jpg
```

**Gravar cerca de 10 segundos de vídeo H.264 (MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=150 ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219.mp4
```

**Prévia no ambiente gráfico (tamanho da janela: 820×616)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=3280,height=2464,framerate=15/1 ! \
    videoscale ! video/x-raw,width=820,height=616 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>Mudar para 1920×1080 @ 30 fps</summary>

Duas IMX219 compartilham o mesmo perfil. Acrescente `--all` ao final de `set` e `reset` para mudar as duas ao mesmo tempo.

```bash
sudo armsom-camera set --camera imx219 --size 1920x1080 --fps 30 --all
armsom-camera status
```

**Capturar uma imagem JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=imx219-1080p.jpg
```

**Gravar cerca de 10 segundos de vídeo H.264 (MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=imx219-1080p.mp4
```

**Prévia no ambiente gráfico (tamanho da janela: 960×540)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    videoscale ! video/x-raw,width=960,height=540 ! \
    videoconvert ! ximagesink sync=false
```

| IMX219 | Comando |
| --- | --- |
| 1640×1232 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 1640x1232 --fps 30 --all` |
| 640×480 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 640x480 --fps 30 --all` |

**Restaurar o modo padrão**

```bash
sudo armsom-camera reset --camera imx219 --all
```

</details>

##### CAM2 (J12) / CAM3 (J24) {#aim-io-csi-ov13850-sc132gs}

###### ArmSoM Camera Module 1 (OV13850) {#aim-io-ov13850-camera}

[ArmSoM Camera Module 1](/armsom-camera-module1)

**Padrão ao iniciar · 2112×1568 @ 30 fps**

A exposição automática pode reduzir a taxa de quadros e aumentar o tempo para gravar o mesmo número de quadros.

**Capturar uma imagem JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=60 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850.jpg
```

**Gravar vídeo H.264 (MP4, 300 quadros)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    mpph264enc ! h264parse ! mp4mux ! filesink location=ov13850.mp4
```

**Prévia no ambiente gráfico (tamanho da janela: 1056×784)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videoscale ! video/x-raw,width=1056,height=784 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>Mudar para 4224×3136 @ 7.5 fps</summary>

Com duas OV13850 ativas, use o modo padrão.

```bash
sudo armsom-camera set --camera ov13850 --size 4224x3136 --fps 7.5
armsom-camera status --camera ov13850
```

**Capturar uma imagem JPEG**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=15 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=ov13850-full.jpg
```

**Gravar cerca de 10 segundos de vídeo H.264 (MP4)**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=75 ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    mpph264enc level=60 ! h264parse ! mp4mux ! filesink location=ov13850-full.mp4
```

**Prévia no ambiente gráfico (tamanho da janela: 1056×784)**

```bash
GST_V4L2SRC_MAX_RESOLUTION=4224x3136 gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=4224,height=3136,framerate=15/2 ! \
    videoscale ! video/x-raw,width=1056,height=784 ! \
    videoconvert ! ximagesink sync=false
```

**Restaurar o modo padrão**

```bash
sudo armsom-camera reset --camera ov13850
```

</details>

###### SC132GS (DC132) {#aim-io-sc132gs}

**Padrão ao iniciar · 1080×1280 @ 60 fps**

**Capturar uma imagem JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=120 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs.jpg
```

**Gravar cerca de 10 segundos de vídeo H.264 (MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=600 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=sc132gs.mp4
```

**Prévia no ambiente gráfico (tamanho da janela: 810×960)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=60/1 ! \
    videoscale ! video/x-raw,width=810,height=960 ! \
    videoconvert ! ximagesink sync=false
```

<details>
<summary>Mudar para 1080×1280 @ 120 fps</summary>

Pare todas as capturas antes da troca. A ferramenta reinicia o serviço 3A e seleciona o perfil IQ automaticamente. Para 120 fps, o kernel e o overlay devem aceitar 300 e 600 MHz.

Os dois sensores SC132GS compartilham um arquivo IQ. `--all` aplica o mesmo modo a todos os SC132GS.

Substitua `120` pela taxa de quadros desejada.

```bash
sudo armsom-camera set --camera sc132gs --fps 120 --all
armsom-camera status
```

Ajuste `framerate=60/1` ao valor selecionado. Para gravar cerca de 10 segundos, defina `num-buffers` como dez vezes a taxa de quadros.

**Capturar uma imagem JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=240 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs-120.jpg
```

**Gravar cerca de 10 segundos de vídeo H.264 (MP4)**

```bash
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=1200 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    identity drop-allocation=true ! mpph264enc level=51 ! \
    h264parse ! mp4mux ! filesink location=sc132gs-120.mp4
```

**Prévia no ambiente gráfico (tamanho da janela: 810×960)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videoscale ! video/x-raw,width=810,height=960 ! \
    videoconvert ! ximagesink sync=false
```

**Restaurar o modo padrão**

A 120 fps, os núcleos de alto desempenho entram automaticamente no modo de desempenho máximo. Após a captura, mude a taxa de quadros ou execute `reset` para restaurar a política de frequência anterior.

```bash
sudo armsom-camera reset --camera sc132gs --all
```

</details>

<figure className="armsom-doc-figure">

![Pré-visualização da câmera SC132GS na área de trabalho do SiGE5](/img/general-tutorial/armsom-sc132gs.webp)

<figcaption>armsom-sc132gs</figcaption>
</figure>

##### Visualize quatro câmeras simultaneamente {#aim-io-preview-four-cameras-simultaneously}

Este exemplo usa IMX219 em J13 e J49 e OV13850 em J12 e J24. Ative os quatro overlays correspondentes e reinicie.

Baixe o [script de visualização de quatro janelas](/files/aim7-four-camera-preview.py) para o conselho. Em um terminal de desktop local, entre em seu diretório e execute:

```bash
sudo apt-get install -y python3-gi gir1.2-gtk-3.0 gir1.2-gstreamer-1.0 gir1.2-gst-plugins-base-1.0
sudo systemctl restart rkaiq_3A.service
python3 aim7-four-camera-preview.py
```

O script organiza quatro janelas iguais em uma tela 1920×1080, com câmeras IMX219 na parte superior e câmeras OV13850 abaixo, preservando as proporções. A saída do ISP é dimensionada para 640×480. As taxas medidas foram de aproximadamente 15 FPS para IMX219 e 25 FPS para OV13850. Pressione `Ctrl+C` para sair.

O roteiro usa `/dev/video53`, `/dev/video62`, `/dev/video44`e `/dev/video71` desta configuração de quatro câmeras AIM7. Em outras imagens, identifique os nós de saída do ISP correspondentes usando `armsom-camera list` e atualize a lista de câmeras próximo ao início do script. Este exemplo não foi verificado em AIM5.

Captura de tela do teste (cada imagem da câmera girada 180° para corrigir sua orientação, com títulos inalterados; 1920×1080, compactado sem perdas):

![AIM7 simultaneous four-camera preview](/img/aim/aim7-four-camera-preview.webp)

<div className="armsom-image-caption">AIM7 visualização simultânea de quatro câmeras</div>

:::tip

No desktop do Debian 12, também é possível escolher a câmera e o modo no Cheese e no guvcview. Consulte [Aplicativos de câmera da ArmSoM](/advanced-manual/armsom-camera).

:::

#### 10. MIPI DSI {#aim-io-10-mipi-dsi}

Ambos os módulos conectam monitores através da porta DSI da placa transportadora MIPI, usando suas próprias sobreposições de painel. AIM5 usos `rk3576-armsom-aim5-display-800x1280-8hd-overlay.dtbo`, ativado em `/boot/uEnv/uEnvarmsom-aim5-io.txt`. O exemplo abaixo usa AIM7 e `rk3588-armsom-aim7-display-800x1280-8hd-overlay.dtbo`; deve corresponder ao painel real.

```bash
armsom@armsom:~$ ls /boot/dtb/overlay/rk3588-armsom-aim7-display-*.dtbo
armsom@armsom:~$ sudo nano /boot/uEnv/uEnvarmsom-aim7-io.txt
```

Habilite a linha correspondente:

```ini
dtoverlay=/dtb/overlay/rk3588-armsom-aim7-display-800x1280-8hd-overlay.dtbo
```

Salve e reinicie, depois inspecione a conexão do monitor e toque nos dispositivos de entrada:

```bash
armsom@armsom:~$ ls /sys/class/drm/
armsom@armsom:~$ cat /sys/class/drm/card*-DSI-*/status
armsom@armsom:~$ cat /proc/bus/input/devices
```

A entrada por toque requer um painel, controlador e sobreposição correspondentes.

#### 11. VENTILADOR {#aim-io-11-fan}

Conecte um ventilador ao conector de ventilador da placa transportadora. A árvore oficial de dispositivos `pwm-fan` o motorista ajusta de acordo com a temperatura. a numeração hwmon pode mudar, então localize `pwmfan` primeiro:

```bash
armsom@armsom:~$ grep -H '^pwmfan$' /sys/class/hwmon/hwmon*/name
```

A placa testada usa `hwmon7`:

```bash
armsom@armsom:~$ cat /sys/class/hwmon/hwmon7/name
armsom@armsom:~$ cat /sys/class/hwmon/hwmon7/pwm1
```

```text
pwmfan
0
```

`pwm1` é um valor de controle PWM de 0 a 255, não uma leitura de RPM. Um valor de 0 em baixa temperatura é normal.

#### 12. 40 PIN {#aim-io-12-40-pin}

O cabeçalho AIM-IO 40-pin expõe sinais multiplexados GPIO, I2C, SPI, UART e PWM. **O [mesa de pinos](#aim-io-pin-definition) e os conflitos abaixo são exemplos de AIM7**; use a documentação do módulo AIM5 para confirmar seu mapeamento GPIO. As funções disponíveis dependem da árvore de dispositivos e de outros periféricos conectados.

| Função habilitada | Pinos de cabeçalho físicos para evitar |
| --- | --- |
| I2C4 (RTC, CAM1 e alguns controladores de toque de exibição) | 3, 5 |
| CAM0 I2C2 | 27, 28 |
| Redefinição do OV13850, PWDN e relógios | 11, 15, 31, 33, 36 |
| SC132GS · RESET / STROBE | 11, 15, 36 |
| A configuração de exibição MIPI DSI acima | 7, 32 |

Não altere os pinos usados por uma câmera ou RTC para saídas GPIO. Verifique a propriedade atual antes de usar:

```bash
armsom@armsom:~$ sudo cat /sys/kernel/debug/gpio
armsom@armsom:~$ sudo cat /sys/kernel/debug/pinctrl/pinctrl-rockchip-pinctrl/pinmux-pins
```

Veja [GPIO Uso](<../Interface Usage/2_gpio.md>), [UART Uso](<../Interface Usage/5_uart.md>), [SPI Uso](<../Interface Usage/7_spi.md>)e [PWM Uso](<../Interface Usage/6_pwm.md>), selecionando sinais da definição de pinos do seu módulo. Desligue antes de conectar periféricos e confirme a tensão do sinal em relação à definição e ao esquema do pino da portadora.


<span id="doc-section-5" className="armsom-section-anchor" />

## Certificado de produto {#product-certificate}

### CE/FCC/RoHS {#ce--fcc--rohs}

<span id="doc-section-6" className="armsom-section-anchor" />

## Declaração de Fornecimento {#supply-statement}

O ArmSoM-AIM7 será produzido pelo menos até agosto 2034.

## Comprar amostras  {#purchase-samples}

CrowdSuprimento: [https://www.crowdsupply.com/armsom/rk3588-ai-module7](https://www.crowdsupply.com/armsom/rk3588-ai-module7)

ArmSoM loja on-line: [https://www.armsom.org/product-page/aim7](https://www.armsom.org/product-page/aim7)
 
ArmSoM Loja online Aliexpress: [https://www.aliexpress.com/item/1005012690621621.html](https://www.aliexpress.com/item/1005012690621621.html) 

ArmSoM Loja Taobao: [https://item.taobao.com/item.htm?id=1066393300562](https://item.taobao.com/item.htm?id=1066393300562)

OEM e ODM, entre em contato com: sales@armsom.org

## O que os outros dizem sobre o AIM7? {#what-do-others-say-about-the-aim7}

- [seufoss](https://itsfoss.com/armsom-aim7-review/): ArmSoM AIM7: Um futuro dispositivo Rockchip promissor para desenvolvimento de IA
- [taoofmac](https://taoofmac.com/space/blog/2025/03/12/2000): O Módulo ArmSoM AI 7
- [Tecnicamente inseguro](https://www.youtube.com/watch?v=J9VmcyJ_t4g&list=PLtGrcSFVfrfRr9KafWQoh2wvKzP9F2bYs): ArmSoM AIM7 & AIMIO (RK3588): Benchmarks e DeepSeek em ação
- [comparar](https://sbc.compare/5-armsom-aim7-8gb): AIM7 Comparação de benchmark em sbc.compare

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

Sem medidas eficazes de resfriamento, a temperatura da superfície do chip principal pode exceder 60 graus. Ao manusear o dispositivo, evite o contato direto com o SoC e os indutores de energia circundantes para evitar queimaduras. Certifique-se de que o ambiente esteja bem ventilado durante a operação para evitar o acúmulo de calor localizado, o que pode levar ao superaquecimento. Além disso, não coloque o dispositivo sob luz solar direta. Recomenda-se escolher entre o oficial [dissipador de calor dedicado](./sige-active-cooling-kit#aim7), ou kits de resfriamento de terceiros com base em condições de uso específicas para garantir desempenho ideal de resfriamento.

:::
