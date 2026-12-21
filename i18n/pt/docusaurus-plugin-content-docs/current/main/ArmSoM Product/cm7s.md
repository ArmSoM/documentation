---
title: "ArmSoM CM7S | RK3588S Documentação do módulo de computação"
description: "ArmSoM CM7S é um módulo de computação RK3588S para IA embarcada e sistemas multimídia, com uma CPU de 8-core, desempenho de NPU de até 6 TOPS, opções de memória e interfaces de placa transportadora de alta densidade."
keywords: [ArmSoM CM7S, RK3588S compute module, system on module, embedded AI, carrier board]
sidebar_label: "CM7s"
sidebar_position: 5
slug: /armsom-cm7s
image: /img/cm/armsom-cm7s.jpg
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 5
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="armsom-cm7s-product-introduction" className="armsom-section-anchor" />

<ProductIntro model="cm7s" title="ArmSoM-CM7s Introdução ao produto" />

Vamos conhecer o ArmSoM-CM7s e o ArmSoM-CM7s-IO em 5 minutos

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## CM7s Introdução {#cm7s-introduction}

**ArmSoM-CM7s Placa principal: tamanho compacto, desempenho poderoso, construída especificamente para cenários profundamente incorporados.**
A placa vem com o processador principal Rockchip RK3588S 8-core 64 bits (4×Cortex-A76 @ 2.4GHz + 4×Cortex-A55 @ 1.8GHz), construído em um avançado Processo 8nm, oferecendo grande poder de computação e excelente eficiência energética. Possui uma GPU ARM Mali-G610 de alto desempenho, totalmente compatível com APIs gráficas OpenGL ES 3.2, OpenCL 2.2 e Vulkan 1.2. Ele também possui um poderoso NPU 6 TOPS, suportando computação de precisão mista INT4/INT8/INT16, lidando facilmente com inferência de IA de borda.

O módulo oferece uma variedade de interfaces de barramento e expansão, suporta memória flash eMMC de diferentes capacidades e pode ser amplamente utilizado em IoT industrial, computação de ponta e dispositivos inteligentes.

![ArmSoM-CM7s](/img/cm/armsom-cm7s.jpg)

<div className="armsom-image-caption">ArmSoM-CM7s</div>


:::tip
 Rockchip RK3588s
Contando com um ecossistema forte e uma variedade de acessórios de expansão, ArmSoM pode ajudar os usuários a passar facilmente de ideias a protótipos e à produção em massa, tornando-o uma plataforma criativa ideal para criadores, sonhadores e amadores.

:::

:::tip

armsom-cm7s v1.1 Os pinos CN2 2 e 4 não estão funcionando, serão corrigidos na próxima versão v1.2

:::

### Parâmetros principais {#key-parameters}

* **SOC**：Rockchip RK3588S (processo LP 8nm)
* **CPU**：8-núcleo 64-bit（4×Cortex-A76@2.4GHz + 4×Cortex-A55@1.8GHz）
* **GPU**：GPU ARM Mali-G610 3D, suporta OpenGL ES3.2 / OpenCL 2.2 / Vulkan 1.2
* **NPU**：6 TOPS poder de computação, suporta operações mistas INT4/INT8/INT16
* **RAM**：Suporta 4GB/8GB/16GB/32GB LPDDR4/LPDDR4x
* **eMMC**：32/64/128/256GB eMMC
* **interface**:Conector de pinos 3×100 integrado (DF40C-100DP-04V), suporta barramentos multiplexados e pinos de controle como Type-C/DP1.4, HDMI 2.1/eDP1.3, MIPI DPHY/CSI, USB 3.0/2.0, SATA III/PCIe 2.1 ×1, SDIO 3.0/RGMII, SDMMC e I2C/I2S/UART/SPI/CAN/PWM/GPIO.
- **Tensão de entrada do módulo**: 4.0V recomendados; não ultrapassar 5.5V
* **Tamanho**：55 x 40 x 1.6 mm
* **Temperatura operacional**：0℃ ~ 80 ℃
- **Corrente de pico de entrada**: 3A
* **Saída**: CC 3.3 V máx. 600 mA e DC 1.8 V máx. 600 mA
* **Tamanho da placa de circuito impresso**：55 x 40 x 1.6 mm (L x W x H)

### Alimentação do módulo {#module-power-supply}

| Parâmetro | Orientação |
| --- | --- |
| Tensão de alimentação recomendada | 4.0V DC |
| Limite superior de entrada | 5.5V; limite que não pode ser ultrapassado, não a tensão de funcionamento recomendada |
| Corrente de pico de entrada | 3A na entrada do módulo, excluindo a placa portadora e os periféricos |

**O módulo pode ser alimentado diretamente com 5V?**

Dimensione a alimentação para 4.0V regulados, em vez de adotar 5V como padrão. A entrada do PMIC não pode ultrapassar 5.5V. O erro do conversor DC-DC, a sobretensão no arranque ou os transientes de carga podem ultrapassar esse limite e danificar o PMIC. Reserve margem de tensão; não considere apenas o valor nominal da fonte.

A fonte deve suportar os 3A de pico do módulo, com margem adicional para a placa portadora, os periféricos e os transientes. Verifique a tensão, a ondulação e as sobretensões no arranque e nas mudanças de carga na entrada do módulo. Estes valores aplicam-se apenas ao módulo. Siga as especificações próprias das entradas DC, USB e dos periféricos. Não ligue uma entrada da portadora, como 12V, diretamente aos pinos de alimentação do módulo.


### Interfaces de módulo e funções multiplexadas {#module-interfaces}

CM7s expõe sinais de exibição, câmera, USB e expansão de armazenamento por meio de seus conectores placa a placa para designs de portadora personalizados. A tabela abaixo descreve as capacidades de sinal do módulo; as contagens de conectores físicos e as funções disponíveis dependem da configuração de hardware e software da operadora.

| Categoria de interface | Contar e funcionar | Notas |
| --- | --- | --- |
| Tipo C / DisplayPort | 1 USB 3.0 / DP 1.4 grupo de sinal | O esquema lista 4-lane DP, Type-C USB e modos combinados USB + 2-lane DP; a disponibilidade depende da operadora e do software. |
| HDMI /eDP | 1× HDMI 2.1 ou eDP 1.3 | Alternativas multiplexadas, não duas portas independentes. |
| USB | Tipo-C USB 3.0 canal + 1 canal multiplexado opcional USB 3.0 canal; 3× USB 2.0 | O canal Tipo C é separado do grupo de expansão de alta velocidade 2 abaixo. USB 2.0 compreende 1× OTG + 2× Host; não conte duas vezes funções multiplexadas ou portas downstream de hub. |
| SDMMC | 1× SDMMC | Para expansão de armazenamento na operadora. |
| SDIO / RGMII | SDIO 3.0 ou RGMII | Alternativas multiplexadas selecionadas pelo design da portadora, não por duas interfaces independentes. |
| MIPI D-PHY TX | 1× 4-via + 1× 2-via | Duas interfaces de transmissão para expansão de exibição. |
| MIPI D-PHY RX | 2× 2-pista | Duas interfaces de recepção para expansão de câmera. |
| MIPI CSIRX | 1× 4-pista ou 2× 2-pista | Configurações alternativas de pista selecionadas de acordo com a fiação e configuração da câmera. |
| Grupo de expansão de alta velocidade 1 | 1× SATA III ou PCIe 2.1 ×1 | Selecione uma função para este grupo de sinais. |
| Grupo de expansão de alta velocidade 2 | 1× SATA III, PCIe 2.1 ×1 ou USB 3.0 | Selecione uma função para este grupo de sinais; as três alternativas não são portas disponíveis simultaneamente. |

:::note
 Design de operadora e multiplexação de interface
“Ou” indica funções alternativas dentro de um grupo de sinais. Não adicione essas alternativas como portas disponíveis simultaneamente. O canal Type-C/DP também suporta configurações combinadas de pista USB + DP no esquema, portanto, nem sempre é uma escolha mutuamente exclusiva. Type-C descreve um formato de conector; As funções DP e USB requerem o circuito portador correspondente. Confirme as atribuições de pinos, os mapeamentos de pistas e as combinações de uso simultâneo em relação ao esquema, às definições de pinos e à configuração da árvore de dispositivos para a revisão de hardware aplicável.

:::

<span id="doc-section-2" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## CM7s Informações de hardware {#cm7s-hardware-info}

### Interface de hardware {#hardware-interface}

![ArmSoM-CM7s-front & back](/img/cm/cm7s-interface.jpg)

<div className="armsom-image-caption">ArmSoM-CM7s-frente &amp; atrás</div>


:::tip
- Projetado como um conector placa a placa

:::

### ArmSoM CM7s versus Raspberry Pi CM5 {#armsom-cm7s-vs-raspberry-pi-cm5}
Aqui está um gráfico de comparação das especificações do ArmSoM CM7s e do Raspberry Pi CM5:

| Especificação                | ArmSoM CM7s                             | Framboesa Pi CM5               |
|------------------------------|-----------------------------------------|--------------------------------|
| **Processador**                | **RK3588SSoC**                         | Broadcom BCM2712               |
| **Arquitetura de CPU**         | **ARM Cortex-A76 de quatro núcleos e Cortex-A55 de quatro núcleos** | ARM Cortex-A76 de quatro núcleos   |
| **GPU**                      | **ARM Mali-G610 MP4**                   | VideoCore VII                  |
| **NPU**                      | **6 TOPS poder de computação**              | Sem NPU integrado                |
| **Memória**                   | **Suporta até 32GB LPDDR4X**          | 2GB, 4GB, 8GB, 16GB LPDDR4      |
| **Armazenamento**                  | eMMC armazenamento (capacidade opcional)        | eMMC armazenamento (capacidade opcional) |
| **Saída de exibição**           | HDMI 2.1 / eDP 1.3; Canal USB 3.0 / DP 1.4 (incluindo modos combinados USB + DP) | 2x HDMI 2.0                    |
| **Resolução de vídeo**         | **Suporta 8K@60fps**                   | Suporta 4K@60fps              |
| **Interface de rede**        | Sinais GMAC expostos; RJ45 em CM7s-IO | 1x porta Gigabit Ethernet       |
| **USB Portas**                | Tipo-C USB 3.0 + multiplexado opcional USB 3.0; 3× USB 2.0 | 2xUSB3.0，1xUSB2.0             |
| **GPIO**                     | GPIO exposto através de conectores placa a placa; Cabeçalho de 40 pinos em CM7s-IO | 40 pino GPIO                    |
| **Expansibilidade**            | 1× SATA III / PCIe 2.1 ×1; 1× SATA III / PCIe 2.1 ×1 / USB 3.0 (multiplexado dentro de cada grupo) | 1x PCIe 2.0                    |
| **Interface da câmera**         | 2× 2-lane D-PHY RX; CSI RX: 1× 4-pista ou 2× 2-pista | 2x 4 canal MIPI CSI     |
| **Interface de exibição**        | MIPI D-PHY TX：1× 4-pista + 1× 2-pista | 2x 4 canal MIPI DSI     |
| **Entrada de energia**              | 4.0V recomendados; não ultrapassar 5.5V | 5V                          |
| **Dimensões**               | 55mm x 40mm                               | 55mm x 40mm                    |
| **Suporte ao sistema operacional** | Debian, Android, Ubuntu, Armbian, etc.    | Sistema operacional Raspberry Pi, Ubuntu, etc.  |
| **Casos de uso primários**        | Tablets de última geração, computação de ponta, IA, computação em nuvem, AR/VR, segurança inteligente, casa inteligente e muito mais  | Sistemas embarcados, controle industrial, IA/aprendizado de máquina, sinalização digital, IoT, edge computing       |

### Diagrama de blocos do produto {#product-block-diagram}

![ArmSoM-CM7s-product](/img/cm/cm7s-product.png)

<div className="armsom-image-caption">ArmSoM-CM7s-produto</div>


### Especificações de hardware {#hardware-specs}
<table>
    <thead>
        <tr>
            <th>Categoria</th>
            <th>Função</th>
      </tr>
    </thead>
    <tbody align="left">
    <tr>
            <th>SOC</th>
            <th><li>RockChip RK3588S</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3588S Cortex-A76 quad-core @ 2.4GHz e Cortex-A55 quad-core @ 1.8GHz, processo 8nm</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>GPU ARM Mali-G610 MP4</li><li>GPU quad-core ARM Mali-G610 MP4, suporta OpenGL ES 1.1/2.0/3.2, OpenCL 2.2, Vulkan 1.1/1.2, com um poder de computação de 450 GFLOPS</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS@INT8</li><li>Suporta operações mistas INT4, INT8, INT16 e FP16</li><li>Suporta estruturas de aprendizagem profunda: TensorFlow, PyTorch, Caffe e muito mais.</li></th>
        </tr>
         <tr>
            <th>VPU/codec</th>
            <th><li>Decodificação de hardware: suporta 8K@60fps (H.265/VP9/AVS2), 8K@30fps (H.264) e 4K@60fps (AV1).</li><li>Codificação de hardware: 8K@30fps (H.265/H.264), com codificação e decodificação simultâneas.</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>ISP 48MP integrado, suporta HDR e 3DNR</li></th>
        </tr>
        <tr >
            <th>RAM</th>
            <th><li>Suporta 4GB/8GB/16GB/32GB LPDDR4/LPDDR4x</li></th>
        </tr>
        <tr >
            <th>Flash</th>
            <th><li>32GB/64GB/128GB/256GB eMMC</li><li>Sinais SDMMC expostos; o soquete microSD está na operadora</li><li>PCIe 2.1 ×1 sinais expostos; CM7s-IO fornece um soquete M.2 Key M (PCIe 2.1 ×1)</li></th>
        </tr>
        <tr>
            <th>Exibição</th>
            <th><li>1× HDMI 2.1 ou eDP 1.3; HDMI suporta 8K@60Hz ou 4K@120Hz</li><li>1 USB 3.0 / DP 1.4 grupo de sinais, incluindo modos combinados USB + DP; DP suporta até 8K@30Hz</li><li>MIPI D-PHY TX: 1× 4-pista + 1× 2-pista; MIPI DSI suporta até 4K@60Hz</li></th>
        </tr>
        <tr>
            <th>Câmera</th>
            <th><li>MIPI D-PHY RX: 2× 2-lane</li><li>MIPI CSI RX: 1× 4-pista ou 2× 2-pista</li><li>Até 2.5Gbps por pista; as combinações disponíveis dependem da fiação da portadora e da configuração do software</li></th>
        </tr>
        <tr>
            <th>Rede</th>
            <th>
              <li>1x GMAC, fornecendo saída de interface RGMII/RMII</li><li>SDIO 3.0 ou RGMII: sinais multiplexados selecionados de acordo com o design da portadora</li>
            </th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>Grupo 1: 1× SATA III ou PCIe 2.1 ×1</li><li>Grupo 2: 1× SATA III, PCIe 2.1 ×1 ou USB 3.0</li><li>Selecione uma função dentro de cada grupo multiplexado</li></th>
        </tr>
         <tr>
            <th>USB</th>
            <th><li>Canal tipo C USB 3.0; 1 canal multiplexado opcional adicional USB 3.0 canal; 3× USB 2.0</li><li>O canal opcional USB 3.0 compartilha o grupo de expansão de alta velocidade 2 com PCIe / SATA; o canal Type-C é separado</li><li>A funcionalidade Type-C/DP depende do design da portadora</li></th>
        </tr>
        <tr>
            <th>Áudio</th>
            <th><li>SPDIF_Tx x2</li><li>I2S x4</li><li>PDM x2</li></th>
        </tr>
         <tr>
            <th rowspan="3">Outros</th>
            <th ><li>UART DEPURAÇÃO x1</li><li>Sinais relacionados ao controle do ventilador e ao RTC expostos; conector do ventilador, RTC IC e conector da bateria em CM7s-IO</li></th>
        </tr>
    </tbody>
</table>

### RK3588S Diagrama de blocos {#rk3588s-block-diagram}
<details>
    <summary>
        RK3588S Diagrama de blocos
    </summary>
    <img
  src="/img/sige/rk3588s.png"
  alt="rk3588S block diagram"
  className="session-details-live-video"/>
</details>

### Definição de alfinete {#pin-definition}

![ArmSoM-cm7s-pinlist](/img/cm/cm7s-pinlist.png)

<div className="armsom-image-caption">ArmSoM-cm7s-pinlist</div>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>ArmSoM-CM7s_Pinout</span>
</a>
<br/>

### documentação de hardware {#hardware-documentation}

Obtenha esquemas CM7s e CM7s-IO, arquivos DXF e outros materiais de hardware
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
                <h2>CM7s / CM7s-IO SCH</h2>
            </div>
        </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>CM7s / CM7s-IO 2D</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📜</i>
        </div>
        <div class="content">
            <h2>CM7s / CM7s-IO SMD</h2>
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

<span id="doc-section-3" className="armsom-section-anchor" />

## CM7s-IO Introdução {#cm7s-io-introduction}
O CM7s-IO é a placa IO para o ArmSoM CM7s, medindo 100x79x41 mm. É ótimo para avaliar rapidamente os recursos da plataforma ArmSoM CM7s, depurar drivers periféricos e desenvolver protótipos de sistema. Ele também pode servir como um projeto de hardware de referência para produtos como gateways industriais, terminais de inferência de IA de ponta e dispositivos interativos multimídia, ajudando os usuários a fazer uma transição suave da prototipagem para a implantação em massa.

<span id="doc-section-4" className="armsom-section-anchor" />

## CM7s-IO Informações de hardware {#cm7s-io-hardware-info}

### Especificações de hardware {#hardware-specs-1}

A placa CM7s-IO é uma placa de expansão projetada especificamente para o módulo de computação CM7s, com o objetivo de ajudar no desenvolvimento de sistemas e placas embarcadas.

- 1x HDMI saída, 1x saída Tipo C (DP)
- 4× USB 3.0 Tipo A (expandido por um hub RTS5411S USB e compartilhando seu link upstream)
- Suporta Gigabit Ethernet RJ45
- Atualização de firmware e modo de dispositivo via USB Type-C
- GPIO: 40 cabeçalho de pinos
- Conector de alimentação: conector DC para entrada de energia 12V
- Expansão: M.2 (tecla M, PCIe 2.1 ×1), microSD
- MIPI DSI: 1x 4-lane MIPI DSI, suporta até 4K@60fps (x4)
- MIPI CSI0: 1x 4-lane MIPI CSI, até 2.5Gbps por pista
- MIPI CSI1: 1x 2-lane MIPI CSI, até 2.5Gbps por pista
- Outros: HPOUT, FAN, VRTC
- Dimensões: 100 x 79 x 1.6 mm (3.94 × 3.11 × 0.06 polegadas)
- Peso: 60g

### Interface de hardware {#hardware-interface-1}

![ArmSoM-CM7s-IO](/img/cm/cm7s-io-layout.png)

<div className="armsom-image-caption">ArmSoM-CM7s-IO</div>


:::tip

A placa CM7s-IO usa energia 12V DC.

:::
### Definição de alfinete {#pin-definition-1}

<details id="board-40pin">
    <summary>
       40 Soquete PIN
    </summary>


![ArmSoM CM7S 40Pin](/img/board-pinouts/cm7s-40pin.svg)

[Abra a pinagem em tamanho real](/img/board-pinouts/cm7s-40pin.svg)

Verificado em relação ao esquema CM7S-IO V1.0. Os números no diagrama são pinos físicos. NC significa não conectado; DNP significa não preenchido. Funções alternativas requerem configuração de sistema correspondente; números legados GPIO não são deslocamentos de linha Linux gpiochip.

<div className='gpio_style'>

| GPIO número (legado) | Função | Pino físico | Pino físico | Função | GPIO número (legado) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| — | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V | — |
| 63 | GPIO1_D7 / PWM15_IR_M3 / UART1_CTSN_M1 / I2C8_SDA_M2 | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V | — |
| 62 | GPIO1_D6 / PWM14_M2 / UART1_RTSN_M1 / I2C8_SCL_M2 | <div className='green'>5</div> | <div className='black'>6</div> | GND | — |
| 39 | GPIO1_A7 / PWM3_IR_M3 / SPI2_CS0_M0 / PDM1_SDI0_M1 | <div className='green'>7</div> | <div className='green'>8</div> | UART2_TX_M0 / GPIO0_B5 / I2S1_MCLK_M1 / I2C1_SCL_M0 | 13 |
| — | GND | <div className='black'>9</div> | <div className='green'>10</div> | UART2_RX_M0 / GPIO0_B6 / I2S1_SCLK_M1 / I2C1_SDA_M0 | 14 |
| 130 | GPIO4_A2 / I2S1_LRCK_M0 / SPI0_CLK_M1 | <div className='green'>11</div> | <div className='green'>12</div> | GPIO3_B2 / UART2_RX_M2 / I2S2_SDI_M1 / PWM3_IR_M1 | 106 |
| 131 | GPIO4_A3 / UART0_TX_M2 | <div className='green'>13</div> | <div className='black'>14</div> | GND | — |
| 18 | GPIO0_C2 | <div className='green'>15</div> | <div className='green'>16</div> | GPIO1_A0 / UART6_RX_M1 / SPI4_MISO_M2 / I2C2_SDA_M4 | 32 |
| — | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | GPIO1_A1 / UART6_TX_M1 / SPI4_MOSI_M2 / I2C2_SCL_M4 | 33 |
| 42 | GPIO1_B2 / UART4_RX_M2 / SPI0_MOSI_M2 / PDM1_SDI3_M1 | <div className='green'>19</div> | <div className='black'>20</div> | GND | — |
| 41 | GPIO1_B1 / SPI0_MISO_M2 / PDM1_SDI2_M1 | <div className='green'>21</div> | <div className='green'>22</div> | GPIO1_B0 / SPI2_CS1_M0 / PDM1_SDI1_M1 | 40 |
| 43 | GPIO1_B3 / UART4_TX_M2 / SPI0_CLK_M2 / PDM1_CLK1_M1 | <div className='green'>23</div> | <div className='green'>24</div> | GPIO1_B4 / UART7_RX_M2 / SPI0_CS0_M2 / PDM1_CLK0_M1 | 44 |
| — | GND | <div className='black'>25</div> | <div className='green'>26</div> | GPIO1_B5 / UART7_TX_M2 / SPI0_CS1_M2 | 45 |
| 57 | GPIO1_D1 / SPI1_MOSI_M2 / UART6_RX_M2 / I2C7_SDA_M0 / PDM0_SDI1_M0 / I2S0_SDO2 / I2S0_SDI3 | <div className='green'>27</div> | <div className='green'>28</div> | GPIO1_D0 / SPI1_MISO_M2 / UART6_TX_M2 / I2C7_SCL_M0 / I2S0_SDO1 | 56 |
| 58 | GPIO1_D2 / SPI1_CLK_M2 / UART4_TX_M0 / PWM0_M1 / I2C1_SCL_M4 / PDM0_SDI2_M0 / I2S0_SDO3 / I2S0_SDI2 | <div className='green'>29</div> | <div className='black'>30</div> | GND | — |
| 59 | GPIO1_D3 / SPI1_CS0_M2 / UART4_RX_M0 / PWM1_M1 / I2C1_SDA_M4 / PDM0_SDI3_M0 / I2S0_SDI1 | <div className='green'>31</div> | <div className='green'>32</div> | GPIO4_B2 / CAN1_RX_M1 / PWM14_M1 / I2S1_SDO1_M0 / UART8_RTSN_M0 / SPI0_CS0_M1 / I2C7_SCL_M3 | 138 |
| 139 | GPIO4_B3 / CAN1_TX_M1 / PWM15_IR_M1 / I2S1_SDO2_M0 / UART8_CTSN_M0 / I2C7_SDA_M3 | <div className='green'>33</div> | <div className='black'>34</div> | GND | — |
| 52 | GPIO1_C4 / SPI4_CS1_M0 / PWM11_IR_M2 / I2C2_SDA_M3 / PDM0_CLK1_M0 | <div className='green'>35</div> | <div className='green'>36</div> | GPIO1_D5 / SPI1_CS1_M2 / PDM0_SDI0_M0 | 61 |
| 54 | GPIO1_C6 / PWM15_IR_M2 / I2C4_SDA_M4 / PDM0_CLK0_M0 | <div className='green'>37</div> | <div className='green'>38</div> | GPIO0_C4 / I2C4_SDA_M2 / PDM0_CLK1_M1 / UART0_RX_M0 / PWM2_M0 | 20 |
| — | GND | <div className='black'>39</div> | <div className='green'>40</div> | GPIO0_C5 / I2S1_SDI0_M1 / I2C4_SCL_M2 / PWM4_M0 / UART0_TX_M0 | 21 |

</div>
</details>

<details>
    <summary>
        FAN
    </summary>
Conector 0.8mm (CN5)

|Fixar |Tarefa |   Descrição |
 :--------: | :---------: | :--------: | 
|1    | VCC5V0_DEVICE_S0 | 5V potência de saída |
|2    | GND | GND | 
|3    | Retorno trocado | Conectado ao coletor Q45 e controlado por FAN_PWM6_M0 através de Q45/Q46; não é um pino PWM de nível lógico direto |
</details>

<details>
    <summary>
        HPOUT
    </summary>
0.8mm conector (CN4)

|Fixar        | Tarefa  | Descrição|
|:--------: | :---------: | :--------:  | 
|1          | AOR         | Canal certo      |
|2          | AOL         | Canal esquerdo      |
|3          | GND         | GND      |
</details>

<details>
    <summary>
        VRTC
    </summary>

0.8mm conector (J27)

|Fixar        | Tarefa  | Descrição|
 :--------: | :---------: | :--------: | 
|1          | +         | Eletrodo positivo  |
|2          | -         | eletrodo negativo  |
</details>

<span id="doc-section-5" className="armsom-section-anchor" />

## Primeiros passos {#getting-started}

<a href="#product-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>CM7s-IO Manual do usuário</h2>
            <p>Como começar a usar seu kit CM7s</p>
        </div>
    </div>
</a>

<span id="doc-section-6" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Materiais de Desenvolvimento {#development-materials}

### Código-fonte do SDK {#sdk-source-code}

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
            <h2>CM7s núcleo</h2>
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
            <h2>CM7suboot</h2>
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

### Link da unidade na nuvem {#cloud-drive-link}
Links do Google Drive, incluindo informações de software e hardware:
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Link do Google Drive</span>
</a>

### Espelho oficial {#official-mirror}

ArmSoM fornece as seguintes imagens oficiais do sistema. Selecione a pasta do produto e a versão da imagem correspondentes no drive compartilhado. [Como faço para atualizar uma imagem do sistema?](/getting-start/flash-img)📤📤

Os seguintes sistemas foram oficialmente testados e verificados por ArmSoM:

| Logotipo | Descrição | Baixar |
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 para CM7s-IO:** <br/>Debian 12 (Bookworm) imagens do sistema. Abra a pasta do produto correspondente na unidade compartilhada; as versões disponíveis e variantes de desktop estão listadas lá. | [Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS para CM7s-IO:** <br/>Ubuntu 22.04 Imagens do sistema LTS (Jammy Jellyfish). Selecione a imagem correspondente na pasta do produto no drive compartilhado. | [Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Espelho de terceiros {#third-party-mirror}

| logotipo  | Descrição  | Baixar|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian para CM7s-IO:** <br/>  Armbian é uma estrutura de construção de computação que permite aos usuários criar imagens prontas para uso com kernels funcionais baseados em várias configurações de computador de placa única. Ele fornece uma variedade de imagens pré-construídas para alguns computadores de placa única suportados, geralmente baseados em Debian ou Ubuntu. | [Armbian Imagem](https://armbian.com/boards/armsom-cm7s-io) |

<span id="product-manual" className="armsom-section-anchor" />

## Manual do usuário {#user-manual}
### 1. Preparação para começar {#1-preparation-for-getting-started}

#### Preparação de ferramentas {#tool-preparation}

Prepare a fonte de alimentação do kit e escolha a memória eMMC integrada ou um cartão microSD para a inicialização. Os demais itens dependem do uso.

| Uso | O que preparar |
| --- | --- |
| Alimentar o kit | CM7s + CM7s-IO V1.0 e uma fonte (12 V DC) com plugue cilíndrico com diâmetro externo de 5,5 mm, compatível com o pino central de 2,0 mm da entrada. |
| Gravar na memória eMMC integrada | Conecte a porta USB-C de CM7s-IO ao computador com um cabo USB-C de dados. Mantenha a placa alimentada durante a gravação. |
| Inicializar pelo microSD | Um cartão microSD (TF) de pelo menos 8 GB, classe 10 ou superior, e um leitor de cartões. |
| Área de trabalho local | Monitor com HDMI, cabo de vídeo compatível, teclado e mouse. |
| Acesso remoto por SSH | Configure o nome da máquina, a conta de usuário, a rede e o SSH durante a instalação inicial. Para a conexão com fio, prepare um cabo Ethernet. |
| Câmera | Para OV13850 de quatro pistas, use [ArmSoM Camera Module 1](./armsom-camera-module1). Para IMX219 de duas pistas, use [Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) ou [ArmSoM Camera Module 2](./armsom-camera-module2). |
| Tela MIPI | [Display 10 HD](./armsom-display-10-hd) |
| Periféricos opcionais | Fones de ouvido com fio de 3,5 mm. Use o microfone integrado para gravar. |

A ArmSoM testou estes cartões SanDisk: microSD de 32 GB para desenvolvimento, cartões de 32 GB para câmeras veiculares ou de vigilância para uso contínuo, 8 GB classe 10 e microSDXC de 128 GB classe 10 (48 MB/s).

#### Fonte de alimentação {#power-supply}

Conecte a fonte de 12 V CC ao conector cilíndrico de CM7s-IO, com polo positivo no centro.

#### Conta necessária para fazer login {#account-needed-to-log-in}
| Nome de usuário | Senha
| :----: | :----: |
| root | root | 
| armsom | armsom | 

#### Acessório {#accessory}

Os acessórios oficiais que projetamos para o ArmSoM-CM7s-IO destinam-se a ajudá-lo a obter o melhor desempenho do seu computador.

<div class="cards cards--two-column">
<a href="./armsom-display-10-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-10hd.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Display-10-hd</h2>
        <p>Tela sensível ao toque de 10.1 polegadas, pode ser usada para projetos interativos como sistemas de entretenimento e painéis de informações.</p>
    </div>
</div>
</a>

<a href="./armsom-camera-module1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-camera-module1-real.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Módulo de câmera1</h2>
        <p>O módulo de câmera1 é compatível com o OV13850 e é um módulo de câmera de baixo consumo de energia.</p>
    </div>
</div>
</a>

<a href="./armsom-camera-module2" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/catalog/camera-module2.webp')} alt="ArmSoM Camera Module 2 (IMX219)"/>
    </div>
    <div class="card-content">
        <h2>Módulo de câmera 2</h2>
        <p>Módulo de câmera MIPI CSI-2 de 8 megapixels com sensor Sony IMX219.</p>
    </div>
</div>
</a>

<a href="./sige-active-cooling-kit#cm5-cm7s" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/heatsinks/cm5-cm7s-front-optimized.webp')} alt="Kit de refrigeração ativa ArmSoM · CM5 / CM7S" loading="lazy"/>
    </div>
    <div class="card-content">
        <h2>Kit de refrigeração ativa ArmSoM</h2>
        <p>Kit com dissipador de calor e ventilador para CM5 / CM7S.</p>
    </div>
</div>
</a>
</div>

### 2. Opções de gravação {#2-choose-burning-method}

<FlashOptions model="cm7s" />

## Testes de interfaces e desempenho {#interface-performance-tests}

### 3. Uso da interface {#3-interface-usage}

Se esta é a primeira vez que usa o Kit CM7s, familiarize-se primeiro com os produtos. [CM7s Interface de hardware](./armsom-cm7s#hardware-interface) e [CM7s-IO Interface de hardware](./armsom-cm7s#hardware-interface-1)，para que você possa entender melhor o conteúdo a seguir.

#### 3.1 Depuração de porta serial {#31-debugging-serial-port}

Conecte o adaptador USB para TTL (CH340) ao conector de 40 pinos da placa CM7s-IO. Cruze TX e RX e conecte GND a GND.

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![Conexão da UART de depuração da placa CM7s-IO. Ligue o pino 6 (GND) ao GND, o pino 8 (TX) ao RX e o pino 10 (RX) ao TX.](/img/cm/cm-io-debug-uart.svg)

<figcaption>Com o botão RESET à esquerda, a coluna da direita tem os pinos pares, começando pelo pino 2 no topo.</figcaption>
</figure>

:::tip

Parâmetros de comunicação serial
- Taxa de transmissão: 1500000
- Bits de dados: 8
- Bits de parada: 1
- Paridade: Nenhuma
- Controle de fluxo: Nenhum

:::

#### 3.2 Porta Ethernet {#32-ethernet-port}

1. Primeiro, conecte uma extremidade do cabo Ethernet na porta Ethernet do ArmSoM-CM7s-IO e conecte a outra extremidade ao roteador, certificando-se de que a rede esteja funcionando corretamente.
2. Assim que o sistema for iniciado, ele atribuirá automaticamente um endereço IP à placa Ethernet via DHCP, sem necessidade de outra configuração.
3. No sistema ArmSoM-CM7s Linux, o comando para verificar o endereço IP é mostrado abaixo, onde end1 é o nome do dispositivo Ethernet.

```bash
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host noprefixroute
       valid_lft forever preferred_lft forever
2: dummy0: <BROADCAST,NOARP> mtu 1500 qdisc noop state DOWN group default qlen 1000
    link/ether 46:fc:71:98:e2:45 brd ff:ff:ff:ff:ff:ff
3: end1: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether d6:3c:08:0f:a4:05 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.156/24 brd 192.168.1.255 scope global dynamic noprefixroute end1
       valid_lft 43188sec preferred_lft 43188sec
    inet6 fd45:d3b4:e549::8a2/128 scope global dynamic noprefixroute
       valid_lft 43186sec preferred_lft 43186sec
    inet6 fd45:d3b4:e549:0:54c0:d3b4:6f75:62be/64 scope global dynamic noprefixroute
       valid_lft 5386sec preferred_lft 2686sec
    inet6 fe80::aeef:d7f3:1189:902b/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```
Após a inicialização do CM7s, existem três maneiras de verificar o endereço IP:

- Conecte um monitor HDMI, faça login no sistema e use o terminal para entrar no `ip a` comando para verificar o endereço IP.
- Conecte um [depurar porta serial](./armsom-cm7s#31-debugging-serial-port) e use o terminal para entrar no `ip a` comando para verificar o endereço IP.
- Se você não possui uma porta serial de depuração ou um monitor HDMI, você também pode verificar o endereço IP da porta Ethernet do kit CM7s através da interface de gerenciamento do roteador. No entanto, às vezes o endereço IP pode não estar visível no roteador. Se o endereço IP não estiver visível, solucione o problema da seguinte forma:
    - Primeiro, verifique se o sistema Linux iniciou normalmente. Se a luz verde no Kit CM7s estiver constante, geralmente ele iniciou corretamente.
    - Verifique se o cabo Ethernet está conectado corretamente ou tente um cabo diferente.
    - Tente usar um roteador diferente, pois foram encontrados problemas em que os roteadores não conseguem atribuir endereços IP corretamente ou o endereço IP atribuído não aparece no roteador.
    - Se nenhum outro roteador estiver disponível, você precisará conectar um monitor HDMI ou usar uma porta serial de depuração para verificar o endereço IP.

:::tip

Observe que a atribuição automática de IP do DHCP no CM7s não requer nenhuma configuração.

:::

4. Use o utilitário ping para verificar a conectividade da rede.

O comando a seguir testa a conectividade de rede. Você pode interromper o ping pressionando Ctrl+C.
```bash
armsom@armsom:~$ sudo ping -I end1 www.baidu.com
PING www.wshifen.com (103.235.46.96) from 192.168.1.156 end1: 56(84) bytes of data.
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=1 ttl=44 time=311 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=2 ttl=44 time=311 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=3 ttl=44 time=312 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=5 ttl=44 time=312 ms
64 bytes from 103.235.46.96 (103.235.46.96): icmp_seq=6 ttl=44 time=311 ms
^C
--- www.wshifen.com ping statistics ---
6 packets transmitted, 5 received, 16.6667% packet loss, time 5021ms
rtt min/avg/max/mdev = 311.040/311.447/311.866/0.296 ms
```
:::tip

Apenas usuários regulares precisam usar o sudo; raiz não.

:::

#### 3.3 HDMI {#33-hdmi}

CM7s-IO suporta HDMI até 8Kp60.

1. Conecte o CM7s-IO a um monitor HDMI usando um cabo HDMI.
2. Após inicializar Linux, a saída da imagem no monitor HDMI indica que a porta HDMI está funcionando corretamente.

:::tip

Nota: Embora muitos laptops tenham uma porta HDMI, ela geralmente é somente de saída e não suporta entrada HDMI. Isso significa que a saída HDMI de outro dispositivo não pode ser exibida na tela do laptop.
Antes de conectar a saída HDMI da placa de desenvolvimento a um laptop, certifique-se de que o laptop suporte a entrada HDMI.
Se não houver exibição de HDMI, primeiro verifique se o sistema instalado inclui um ambiente de desktop. Uma versão do servidor exibe apenas o terminal.

:::

##### Teste de exibição HDMI para VGA {#hdmi-to-vga-display-test}
1. Prepare os seguintes acessórios:
- Adaptador HDMI para VGA
- Um cabo VGA e um monitor com porta VGA

2. O teste de exibição de HDMI para VGA é mostrado abaixo.

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip

Ao usar a saída de vídeo HDMI para VGA, nenhuma configuração é necessária no kit CM7s ou em Linux; a saída HDMI da placa de desenvolvimento só precisa funcionar corretamente. Se o teste falhar, verifique o adaptador HDMI para VGA, o cabo VGA e o monitor.

:::

#### 3.4 Display DP (Tipo C) {#34-dp-display-type-c}

A porta Type-C em CM7s-IO suporta saída de vídeo DisplayPort (DP). Para conectar um monitor com entrada de vídeo Tipo C, use um cabo USB-C a USB-C completo que suporte transmissão de vídeo DP Alt Mode. Um cabo USB-C somente para carregamento não pode transportar vídeo.

Para um monitor com entrada DisplayPort padrão, use um cabo de vídeo USB-C para DisplayPort que suporte saída de uma fonte USB-C DP Alt Mode para um monitor DP.

#### 3.5 USB {#35-usb}

##### Testando com um mouse ou teclado USB {#testing-with-a-usb-mouse-or-keyboard}
1. Conecte um teclado USB a uma porta USB no CM7s.
2. Conecte o CM7s a um monitor HDMI.
3. Se o mouse ou teclado puder operar o sistema normalmente, a porta USB está funcionando corretamente (um mouse só pode ser usado com um sistema desktop).

##### Testando com um dispositivo de armazenamento USB {#testing-with-a-usb-storage-device}
1. Primeiro, conecte uma unidade flash USB ou disco rígido externo USB a uma porta USB no ArmSoM-CM7s.
2. Execute o seguinte comando. Se um `sdX` dispositivo aparece na saída, a unidade USB foi detectada com sucesso.
```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0   30720000 sda
   8        1   30718976 sda1
```
3. Use o `mount` comando para montar a unidade USB em `/mnt`, então você pode visualizar seus arquivos.

```bash
armsom@armsom:~$ mkdir -p /test
armsom@armsom:~$ sudo mount /dev/sda1 /test/
mount: /test: /dev/sda1 already mounted on /test.
```

4. Após a montagem, use `df -h` para visualizar o uso da capacidade da unidade USB e o ponto de montagem.

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda1        30G   64K   30G   1% /test
```

##### USB Câmera {#cm7s-usb-camera}

1. Conecte uma câmera USB compatível com UVC a uma porta USB host de CM7s-IO.

2. Use `v4l2-ctl --list-devices` para identificar o nó de captura da câmera USB. Este exemplo usa `/dev/video40`.
```bash
v4l2-ctl --list-devices
v4l2-ctl -d /dev/video40 --list-formats-ext
```

Em uma sessão de desktop, use o comando a seguir para pré-visualizar com decodificação por hardware. O exemplo usa o nó de captura `/dev/video40`.

```bash
gst-launch-1.0 v4l2src device=/dev/video40 \
  ! 'image/jpeg,width=1920,height=1080,framerate=30/1' \
  ! jpegparse ! mppjpegdec format=NV12 dma-feature=true \
  ! glimagesink sync=false
```

![usb-camera](/img/general-tutorial/usb-camera.webp)

<div className="armsom-image-caption">usb-camera</div>

#### 3.6 M.2 Tecla M {#36-m2-key-m}

O CM7s-IO fornece um conector M.2 Key M:

- Há um conector M.2 Key M na parte traseira do produto. A placa possui um orifício de montagem padrão M.2 2280 para um SSD M.2 2280 NVMe.  
  **<font color='red'>Nota: Esta interface M.2 não suporta SSDs M.2 SATA.</font>**

Após conectar o dispositivo NVMe, tente montá-lo em um diretório recém-criado. Uma montagem bem-sucedida indica que está funcionando.
```
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ sudo mount /dev/nvme0n1 temp
```

#### 3.7 Slot para cartão Micro SD {#37-micro-sd-card-slot}

O CM7s-IO possui um slot para cartão microSD integrado padrão, usado principalmente como unidade de inicialização do sistema ou para armazenamento adicional.

1. Para usar um cartão SD como unidade de inicialização do sistema, insira o cartão SD inicializável preparado no slot para cartão Micro SD antes de ligar a placa.
O CM7s inicializará primeiro a partir do cartão SD.

2. Para usar o cartão SD para armazenamento adicional, siga as etapas abaixo. Primeiro, verifique as mensagens de log geradas quando o cartão SD é inserido:
```bash
armsom@armsom:~$ [  293.228591] mmc_host mmc1: Bus speed (slot 0) = 148500000Hz (slot req 150000000Hz, actual 148500000HZ div = 0)
[  293.309039] dwmmc_rockchip fe2c0000.mmc: Successfully tuned phase to 155
[  293.309114] mmc1: new ultra high speed SDR104 SDHC card at address 0001
[  293.310505] mmcblk1: mmc1:0001 ASTC 7.44 GiB
[  293.326321]  mmcblk1: p1 p2
```
A saída mostra que o sistema detectou o cartão SD inserido (`mmcblk1`, capacidade 7.44 GiB, com partições `p1` e `p2`). Em seguida, verifique as informações do dispositivo do cartão SD.

```bash
armsom@armsom:~$ sudo fdisk -l /dev/mmcblk1
Disk /dev/mmcblk1: 7.44 GiB, 7990149120 bytes, 15605760 sectors
Units: sectors of 1 * 512 = 512 bytes
Sector size (logical/physical): 512 bytes / 512 bytes
I/O size (minimum/optimal): 512 bytes / 512 bytes
Disklabel type: gpt
Disk identifier: BDFDC9CF-2FC3-46BB-AF10-C9DF254BB1E2

Device           Start      End  Sectors  Size Type
/dev/mmcblk1p1   32768  1081343  1048576  512M Linux extended boot
/dev/mmcblk1p2 1081344 15605726 14524383  6.9G Linux filesystem
```
A partição do sistema de arquivos é `/dev/mmcblk1p2`. Monte o cartão SD da seguinte forma:

```bash
armsom@armsom:~$ sudo mkdir -p /mnt/sdcard
armsom@armsom:~$ sudo mount /dev/mmcblk1p2 /mnt/sdcard
[  491.938107] EXT4-fs (mmcblk1p2): recovery complete
[  491.939897] EXT4-fs (mmcblk1p2): mounted filesystem with ordered data mode. Quota mode: disabled.
mount: (hint) your fstab has been modified, but systemd still uses
       the old version; use 'systemctl daemon-reload' to reload.
armsom@armsom:~$ df -h /mnt/sdcard
Filesystem      Size  Used Avail Use% Mounted on
/dev/mmcblk1p2  6.8G  6.6G     0 100% /mnt/sdcard
armsom@armsom:~$ cd /mnt/sdcard/
armsom@armsom:~$ ls
bin   dev  home  lost+found  mnt  proc  run   snap  swapfile  tmp  var
boot  etc  lib   media       opt  root  sbin  srv   sys       usr
```

#### 3.8 Áudio {#38-audio}

Conecte os fones de ouvido com fio de 3,5 mm a CN4 da CM7S-IO. A gravação usa o microfone integrado em J9.

O sistema configura a placa de som analógica ao iniciar. Os comandos abaixo selecionam a placa pelo ID.

##### 1. Listar as placas de som {#1-view-the-systems-sound-cards}

```bash
aplay -l
arecord -l
```

Localize `rockchipes8388` na lista de dispositivos de reprodução. O número da placa pode mudar após a reinicialização.

##### 2. Testar os canais esquerdo e direito {#2-configure-audio-controls}

O primeiro comando testa cada canal uma vez. O segundo reproduz uma amostra no canal direito. Você pode substituir o caminho pelo do seu arquivo WAV.

```bash
speaker-test -D plughw:CARD=rockchipes8388,DEV=0 -c 2 -t wav -l 1
aplay -D plughw:CARD=rockchipes8388,DEV=0 /usr/share/sounds/alsa/Front_Right.wav
```

##### 3. Gravar áudio {#3-record-audio}

Fale ao microfone por cinco segundos.

```bash
arecord -D plughw:CARD=rockchipes8388,DEV=0 -f S16_LE -r 48000 -c 2 -d 5 /tmp/mic.wav
```

##### 4. Reproduzir a gravação {#4-play-audio}

```bash
aplay -D plughw:CARD=rockchipes8388,DEV=0 /tmp/mic.wav
```

#### 3.9 40 PIN {#39-40-pin}

O CM7s fornece um conector 40-pin GPIO que é compatível com as aplicações de sensores mais comumente disponíveis.

##### Usando fiação-armbian {#using-wiring-armbian}

Baixe o código-fonte do wireOP para a placa de desenvolvimento: [fiação-armbian](https://github.com/ArmSoM/wiring-armbian)

- Depois de baixar o código-fonte do wireOP, crie e instale-o executando os seguintes comandos:
```bash
armsom@armsom:~$ cd wiring-armbian/
armsom@armsom:~$ chmod +x build
armsom@armsom:~$ sudo ./build
```

- Após a conclusão da compilação, edite `/etc/armbian-release`, altere o nome do quadro para `'armsom-cm7s'`, salve e saia.
```bash
armsom@armsom:~$ sudo vi /etc/armbian-release
BOARD=armsom-cm7s
```

- A saída do `gpio readall` O comando de teste é mostrado abaixo.
```bash
 armsom@armsom:~$ sudo gpio readall
 +------+-----+----------+--------+---+  ArmSoM-CM7s +---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 |      |     |     3.3V |        |   |  1 || 2  |   |        | 5V       |     |      |
 |   63 |   0 | I2C8_SDA | (null) | 0 |  3 || 4  |   |        | 5V       |     |      |
 |   62 |   1 | I2C8_SCL | (null) | 0 |  5 || 6  |   |        | GND      |     |      |
 |   39 |   2 | GPIO1_A7 |     IN | 1 |  7 || 8  | 1 | ALT10  | UART2_TX | 3   | 13   |
 |      |     |      GND |        |   |  9 || 10 | 1 | ALT10  | UART2_RX | 4   | 14   |
 |  130 |   5 | GPIO4_A2 |     IN | 0 | 11 || 12 | 1 | IN     | GPIO3_B2 | 6   | 106  |
 |   13 |   7 | GPIO4_A3 |  ALT10 | 1 | 13 || 14 |   |        | GND      |     |      |
 |   18 |   8 | GPIO0_C2 |     IN | 1 | 15 || 16 | 0 | IN     | UART6_RX | 9   | 32   |
 |      |     |     3.3V |        |   | 17 || 18 | 0 | IN     | UART6_TX | 10  | 33   |
 |   42 |  11 | SPI_MOSI |     IN | 0 | 19 || 20 |   |        | GND      |     |      |
 |   41 |  12 | SPI_MISO |     IN | 0 | 21 || 22 | 1 | IN     | GPIO1_B0 | 13  | 40   |
 |   43 |  14 | SPI_SCLK |     IN | 0 | 23 || 24 | 1 | IN     | SPI0_CS0 | 15  | 44   |
 |      |     |      GND |        |   | 25 || 26 | 1 | IN     | SPI0_CS1 | 16  | 45   |
 |   57 |  17 | I2C7_SDA | (null) | 0 | 27 || 28 | 0 | (null) | I2C7_SCL | 18  | 56   |
 |   58 |  19 | UART4_TX | (null) | 0 | 29 || 30 |   |        | GND      |     |      |
 |   59 |  20 | UART4_RX | (null) | 0 | 31 || 32 | 1 | IN     | PWM14_M1 | 21  | 138  |
 |  139 |  22 |  CAN1_TX |     IN | 1 | 33 || 34 |   |        | GND      |     |      |
 |   52 |  23 | GPIO1_C4 |  ALT11 | 1 | 35 || 36 | 0 | (null) | GPIO1_D5 | 24  | 61   |
 |   54 |  25 | GPIO1_C6 |     IN | 1 | 37 || 38 | 1 | IN     | UART0_RX | 26  | 20   |
 |      |     |      GND |        |   | 39 || 40 | 1 | IN     | UART0_TX | 27  | 21   |
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |
 +------+-----+----------+--------+---+  ArmSoM-CM7s +---+--------+----------+-----+------+
```

- Defina o pino GPIO para o modo de saída. O argumento é o número wPi correspondente ao pino.

```bash
armsom@armsom:~$ sudo gpio mode 5 out
```

- Leia o nível lógico atual do pino correspondente.
```bash
armsom@armsom:~$ sudo gpio read 5
0
```

- Defina o pino GPIO para produzir um nível alto. Em seguida, meça a tensão do pino com um multímetro; uma leitura de 3.3 V indica sucesso.

```bash
armsom@armsom:~$ sudo gpio write 5 1
armsom@armsom:~$ sudo gpio read 5
1
```

- Defina o pino GPIO para produzir um nível baixo. Em seguida, meça a tensão do pino com um multímetro; uma leitura de 0 V indica sucesso.
```bash
armsom@armsom:~$ sudo gpio write 5 0
armsom@armsom:~$ sudo gpio read 5
0
```

- Outros pinos podem ser configurados da mesma forma; basta alterar o número wPi para o número correspondente ao pino desejado.

#### 3.10LED RGB {#310-rgb-led}

O CM7s possui um LED de usuário (verde) e um LED indicador de energia (vermelho).

- LED do usuário
  Por padrão, ele atua como um LED de pulsação e pode ser controlado pelo usuário.

- LED indicador de energia
  Por padrão, um LED aceso continuamente indica que o sistema está operando normalmente.

O LED do usuário pode ser controlado com os seguintes comandos.

```bash
armsom@armsom:~$ echo 0 > /sys/class/leds/led-green-usr/brightness (off)
armsom@armsom:~$ echo 1 > /sys/class/leds/led-green-usr/brightness (on continuously)
armsom@armsom:~$ echo heartbeat > /sys/class/leds/led-green-usr/trigger (restore heartbeat mode)
```

#### 3.11 RTC {#311-rtc}

- O CM7s integra um **LK8563S** Chip RTC. O CM7s-IO também possui um conector VRTC integrado para uma bateria RTC.

```bash
armsom@armsom:~$ sudo dmesg | grep -w rtc
[    2.024480] rtc-hym8563 6-0051: rtc information is invalid
[    2.032951] rtc-hym8563 6-0051: registered as rtc0
[    2.033959] rtc-hym8563 6-0051: setting system clock to 2021-01-01T12:00:00 UTC (1609502400)
```

- Localizar `rtc0`e use os seguintes comandos para definir a hora do sistema e sincronizá-la com `rtc0`.

```bash
// Read the current time from the RTC chip
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 07:26:02.198445+08:00

// View the current system time
armsom@armsom:~$ date
Tue Apr 28 07:26:38 AM CST 2026

// Set the system time
armsom@armsom:~$ sudo date -s "2026-10-12 10:30:00"
Mon Oct 12 10:30:00 AM CST 2026

// Write the current system time to the RTC
armsom@armsom:~$ sudo hwclock -w -f /dev/rtc0

// Read the RTC chip's time again
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-10-12 10:30:45.494092+08:00
```

- Se uma bateria RTC estiver conectada, desligue e reinicie o CM7s e verifique o tempo RTC. O comando a seguir deve mostrar que o RTC mantém o tempo configurado acima (como se não tivesse perdido energia).
- Se nenhuma bateria RTC estiver conectada, o comando a seguir mostrará que a hora foi redefinida porque o RTC perdeu energia e seus dados.

```bash
armsom@armsom:~$ sudo hwclock -r -f /dev/rtc0
2026-04-28 07:26:02.198445+08:00
```

#### 3.12 MIPI-CSI {#312-mipi-csi}

| Porta | Módulo de câmera | Resolução e taxa de quadros do sensor |
| --- | --- | --- |
| MIPI-CSI0 · CAM0 (J25) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#cm7s-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recorte)<br/>640×480 @ 30 fps |
| MIPI-CSI0 · CAM0 (J25) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#cm7s-io-csi-imx219) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recorte)<br/>640×480 @ 30 fps |
| MIPI-CSI1 · CAM1 (J12) | [ArmSoM Camera Module 1 (OV13850)](#ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |

:::caution Atenção

**Desligue a alimentação antes de conectar ou remover o cabo flat.** Selecione o overlay conforme o endereço I²C real do IMX219. Alguns módulos ArmSoM também usam `0x10`.

:::

<span id="enable-camera-configuration" className="armsom-section-anchor" />

**Ativar a câmera pela linha de comando (todos os sistemas)**

No arquivo de inicialização, remova o `#` do início da linha da porta e do módulo em uso. Comente as demais linhas de câmera dessa porta.

```bash
sudo nano /boot/uEnv/uEnvarmsom-cm7s-io.txt
```

```ini
# MIPI-CSI0 · CAM0 (J25)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-raspberry-cam-v2-imx219-cs0-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-armsom-cam-m2-imx219-cs0-overlay.dtbo

# MIPI-CSI1 · CAM1 (J12)
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-armsom-cam-m1-ov13850-cs1-overlay.dtbo
```

**Menu gráfico · apenas no ArmSoM OS**

Execute `sudo armsom-overlay` em um terminal. Use ↑/↓ e a barra de espaço para desmarcar o módulo anterior e selecionar o novo na mesma porta. Pressione Esc, selecione **OK** em **Review** e pressione Enter. Consulte o [guia de overlays](/advanced-manual/overlay#menu-config).

Depois de salvar as alterações por qualquer um dos métodos, execute `sudo reboot`. Se o overlay não estiver disponível, atualize o kernel e os arquivos da árvore de dispositivos da placa.

<span id="check-cameras-and-device-nodes" className="armsom-section-anchor" />

<span id="camera-list" className="armsom-section-anchor" />

**Identificar câmeras e nós de vídeo**

```bash
armsom-camera list
```

Localize `/dev/videoN` pelo modelo e pelo conector e substitua o nó nos comandos abaixo.

<span id="tools-and-the-3a-service" className="armsom-section-anchor" />

<details>
<summary>Instalar as ferramentas de captura se necessário</summary>

Se o sistema não encontrar `gst-launch-1.0`, execute os comandos abaixo.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

As edições desktop e Server permitem tirar fotos e gravar vídeos. A prévia requer um desktop. Pressione `Ctrl+C` para sair. Interrompa todas as capturas antes de mudar de modo.

##### MIPI-CSI0 · J25 {#cm7s-io-csi-imx219}

###### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#imx219-camera}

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

```bash
sudo armsom-camera set --camera imx219 --size 1920x1080 --fps 30
armsom-camera status --camera imx219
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
| 1640×1232 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 1640x1232 --fps 30` |
| 640×480 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 640x480 --fps 30` |

**Restaurar o modo padrão**

```bash
sudo armsom-camera reset --camera imx219
```

</details>

<details>
<summary>MJPEG / AVI · 1920×1080 @ 30 fps</summary>

```bash
sudo armsom-camera set --camera imx219 --size 1920x1080 --fps 30
gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=mmap num-buffers=300 ! \
    video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! \
    videoconvert ! jpegenc ! avimux ! filesink location=imx219.avi
sudo armsom-camera reset --camera imx219
```

</details>

##### MIPI-CSI1 · J12 {#cm7s-io-csi-ov13850}

###### ArmSoM Camera Module 1 (OV13850) {#ov13850-camera}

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

<figure className="armsom-doc-figure">

![armsom-camera-module-1](/img/general-tutorial/armsom-camera-module-1.webp)

<figcaption>armsom-camera-module-1</figcaption>
</figure>

##### Visualize ambas as câmeras simultaneamente {#preview-both-cameras-simultaneously}

Baixe o [CM7s script de visualização de janela dupla](/files/cm7s-dual-camera-preview.py) para o conselho. Em um terminal de desktop local, entre em seu diretório e execute:

```bash
sudo apt-get install -y python3-gi gir1.2-gtk-3.0 gir1.2-gstreamer-1.0 gir1.2-gst-plugins-base-1.0
sudo systemctl restart rkaiq_3A.service
python3 cm7s-dual-camera-preview.py
```

O script tem como alvo uma tela 1920×1080, com IMX219 à esquerda e OV13850 à direita. Cada saída ISP é 640×480, dimensionada proporcionalmente para 960×720 sem corte. Atualize a lista de câmeras se os números dos nós forem diferentes. Pressione `Ctrl+C` para sair.

Exemplo de visualização de câmera dupla:

![CM7s IMX219 and OV13850 simultaneous preview](/img/cm/cm7s-dual-camera-preview.webp)

:::tip

No desktop do Debian 12, também é possível escolher a câmera e o modo no Cheese e no guvcview. Consulte [Aplicativos de câmera da ArmSoM](/advanced-manual/armsom-camera).

:::

#### 3.13 MIPI DSI {#313-mipi-dsi}

A interface CM7s MIPI-DSI suporta resoluções de até 2K@60Hz.

1. Conecte o cabo plano conforme mostrado abaixo.

![cm5-io-display-10-hd](/img/cm/cm5-io-display-10-hd.png)

<div className="armsom-image-caption">cm5-io-display-10-hd</div>


2. A imagem Linux não habilita a configuração LCD MIPI por padrão. Para usar um LCD MIPI, habilite-o manualmente.

```bash
armsom@armsom:~$ sudo nano /boot/uEnv/uEnvarmsom-cm7s-io.txt
#dtoverlay=/dtb/overlay/rk3588s-armsom-cm7s-io-display-1200x1900-10.1hd-overlay.dtbo
```
Remova o comentário desta linha, salve e saia e reinicie. O LCD deve acender.

<span id="cm7s-certificates" className="armsom-section-anchor" />

## Certificado de produto {#product-certificate}

### CE / FCC / RoHS {#ce--fcc--rohs}

![Certificado CE, declaração de conformidade do fornecedor para a FCC e certificado RoHS do ArmSoM-CM7S](/img/cm/cm7s-ce-fcc-rohs.webp)

<div className="armsom-image-caption">cm7s-ce-fcc-rohs</div>

## Declaração de Fornecimento {#supply-statement}

ArmSoM-CM7s será produzido pelo menos até agosto 2034.

## Comprar amostras {#purchase-samples}

ArmSoM Site Oficial: [https://www.armsom.org/product-page/cm7s](https://www.armsom.org/product-page/cm7s)

ArmSoM Loja oficial do AliExpress: [https://aliexpress.ru/item/1005013244630755.html?gatewayAdapt=glo2rus&sku_id=12000060657514869](https://aliexpress.ru/item/1005013244630755.html?gatewayAdapt=glo2rus&sku_id=12000060657514869) 

ArmSoM Loja Oficial Taobao: [https://item.taobao.com/item.htm?id=1074292029401](https://item.taobao.com/item.htm?id=1074292029401)

Para OEM e ODM, entre em contato com: sales@armsom.org

## Perspectiva do Especialista {#expert-perspective}

<!-- - [itsfoss ArmSoM-CM5](https://itsfoss.com/armsom-cm5)：ArmSoM CM7s Powerful Replacement for Raspberry Pi CM4
- [Technically Unsure](https://www.youtube.com/watch?v=pfsBDO3XehA&list=PLtGrcSFVfrfRbFqx8nbtYvVVwbHp_Nza4): ArmSoM CM5 | Can it outperform Raspberry Pi CM5?
- [Platima Tinkers](https://www.youtube.com/watch?v=p55ehXBBLPE): ArmSoM CM5 review: an RK3576 compute module with true CM4 compatibility
- [sbc compare](https://sbc.compare/83-armsom-cm5-8gb): CM5  Benchmark Comparison on sbc.compare -->

## Caso de usuário {#user-case}

<!-- - [edge machine learning](https://www.armsom.org/post/accelerating-conservation-science-with-armsom-cm5-som): edge machine learning -->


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

Sem medidas eficazes de resfriamento, a temperatura da superfície do chip principal pode exceder 60 graus. Ao manusear o dispositivo, evite o contato direto com o SoC e os indutores de energia circundantes para evitar queimaduras. Certifique-se de que o ambiente esteja bem ventilado durante a operação para evitar o acúmulo de calor localizado, o que pode levar ao superaquecimento. Além disso, não coloque o dispositivo sob luz solar direta. Recomenda-se escolher entre o oficial [dissipador de calor dedicado](./sige-active-cooling-kit#cm5-cm7s), ou kits de resfriamento de terceiros com base em condições de uso específicas para garantir desempenho ideal de resfriamento.

:::
