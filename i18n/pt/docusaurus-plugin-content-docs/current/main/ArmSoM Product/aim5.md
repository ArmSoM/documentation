---
title: "ArmSoM AIM5 | RK3576 Documentação do módulo de computação"
description: "ArmSoM-AIM5 adota processador de plataforma AIoT de alto desempenho Rockchip RK3576 8nm de segunda geração"
keywords: [ArmSoM, armsom-aim5, RK3576  Development Boards, RK3576 Core board, Rockchip]
sidebar_label: "AIM5"
sidebar_position: 3
slug: /armsom-aim5
image: /img/aim/aim5.jpg
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-aim5" className="armsom-section-anchor" />

<ProductIntro model="aim5" title="Introdução do produto: AIM5" />

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Visão geral {#overview}
ArmSoM-AIM5 adota processador de plataforma AIOT de alto desempenho Rockchip RK3576 de segunda geração 8nm, integrando 4 Cortex-A72 e 4 Cortex-A53 e coprocessadores NEON independentes; Construído em vários mecanismos de hardware incorporados poderosos, fornecendo excelente desempenho para aplicativos de ponta e suportando decodificadores 4K@120fps H.265, VP9, ​​AVS2 e AV1, suportando decodificador 4k@60fps H.264; Também suporta codificadores 4K@60fps H.264 e H.265, GPU 3D integrada, totalmente compatível com OpenGL ES1.1/2.0/3.2, OpenCL 2.0 e Vulkan 1.1.

É aplicável a ARM PC, computação de ponta, dispositivos pessoais de Internet móvel e outros produtos multimídia.
![ArmSoM-AIM5](/img/aim/aim5.jpg)

<div className="armsom-image-caption">ArmSoM-AIM5</div>


### Parâmetros principais {#key-parameters}

- SoC: Rockchip RK3576
- CPU: Integrado com quad core Cortex-A72 @ 2.2GHz e quad core Cortex-A53 @ 1.8GHz, bem como um coprocessador NEON separado.
- GPU: GPU ARM Mali G52 MC3.
- NPU: Com poder de computação de até 6TOPs (INT8), suporta operações mistas de INT4/INT8/INT16.
- VPU/codec:
  - Decodificação rígida: Suporta H.264, H.265, VP9, AV1 e AVS2, entre outros 8K@30fps ou 4K@120fps O decodificador JPEG da mais alta qualidade 4K@60fps
  - Codificado: Suporta H.264 e H.265, com JPEG sendo o mais alto 4K@60fps .
- RAM: 8/16GB 32 bits LPDDR5, RK3576 suporta até 16GB.
- Flash: 32/64/128GB eMMC.
- **Tensão de entrada do módulo**: 4.0V recomendados; não ultrapassar 5.5V. Corrente de pico de entrada: 3A.
- Temperatura de trabalho:0℃ ~ 80℃
- Sistema operacional
  - Rockchip suporte oficial:Android 14，Debian12，Buildroot
  - Suporte de terceiros:Armbian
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
            <h2>AIM5 Manual do usuário</h2>
            <p>Como começar a usar seu Módulo AI</p>
        </div>
    </div>
</a>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Hardware {#hardware}

### Interface de Hardware {#hardware-interface}

![ArmSoM-AIM5-front & back](/img/aim/armsom-aim5-front&back.png)

<div className="armsom-image-caption">ArmSoM-AIM5-frente &amp; atrás</div>


:::tip

Todos os pinos de AIM5 são compatíveis com NVIDIA Jetson TX2 e NVIDIA Jetson Nano, com as mesmas dimensões

:::

### Diagrama do Produto {#product-diagram}


**USB topologia:** USBHUB_HOST1–4 na tabela de conectores do módulo são portas downstream do hub do módulo, e não quatro controladores SoC independentes. AIM-IO V1.1 também possui um hub RTS5411S; suas portas USB-A compartilham largura de banda upstream. A operação simultânea de USB3, PCIe e SATA depende do muxing PHY do módulo e da imagem do sistema.

### Especificações de hardware {#hardware-specifications}
<details>
    <summary>
        AIM5 Especificações de hardware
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
            <th><li>1x interface DP</li><li>1x HDMI/interface combinada eDP</li> <li>2-lane MIPI Porta DSI </li></th>
        </tr>
        <tr>
            <th>câmera</th>
            <th><li>1x 4-lane + 4x 2-lane MIPI Interface CSI, até 2.5Gbps por linha</li></th>
        </tr>
        <tr>
            <th>Rede</th>
            <th>
              <li>1 GMAC, com interface RGMII/RMII</li>
              <li>suporta taxa de transferência de dados 10/100/1000Mbps</li>
            </th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>2 interfaces selecionáveis PCIe 2.1 ×1, até 5 Gbps cada; nem um único link ×2. As funções PCIe/SATA/USB3 que compartilham um PHY são mutuamente exclusivas.</li></th>
        </tr>
         <tr>
            <th>USB</th>
            <th><li>1x USB 3.0 (Geração 1)</li><li>3x USB 2.0</li></th>
        </tr>
         <tr>
            <th rowspan="3">Outros</th>
            <th ><li>UART DEBUG x1, UART+controle de fluxo x2</li><li>SPI x2</li><li>I2C 1.8V x1，I2C 3.3V x3</li><li>pode x1</li><li>I2S x2</li><li>SD 4.0, SDHOST 4.0 e SDIO 3.0</li><li>PWM x4, Múltiplo GPIO</li></th>
        </tr>
    </tbody>
</table>

</details>

### Comparação de especificações do concorrente {#competitor-specifications-comparison}

<details>
    <summary>
        AIM5 Especificações de hardware
    </summary>

| Especificação                        | ArmSoM-AIM5               | JetsonNano (NVIDIA)                |
|--------------------------------------|-----------------------------------|--------------------------------|
| CPU  |<div className='armsom-color'>ARM®Cortex®-A72 de quatro núcleos + ARM®Cortex®-A53 de quatro núcleos</div> | Processador ARM® Cortex®-A57 MPCore quad-core  | 
| GPU        |  GPU ARM Mali G52 MC3  |GPU Maxwell de 128 núcleos  |
| NPU | 6TOPs（INT8） | - |
| Memória           |8/16GB 32bit LPDDR4X, 2112MHz   | 4GB 64 bits LPDDR4, 1600MHz                                   |
| Armazenamento          |  Cartão microSD, 32/64/128GB eMMC 5.1 armazenamento flash | Cartão microSD, 16GB eMMC 5.1 armazenamento flash                    |
| Codificação de vídeo   | <div className='armsom-color'>Suporta H.264 e H.265, sendo JPEG o mais alto 4K@60fps</div>| 250 MP/seg, 1x 4K@30 (HEVC), 2x 1080p@60 (HEVC), 4x 1080p@30 (HEVC) | 
| Decodificação de vídeo   | <div className='armsom-color'>8K@30fps ou 4K@120fps H.264, H.265, VP9, AV1 e AVS2, máximo 4K JPEG</div> | 500 MP/s, 1x 4K@60 (HEVC), 2x 4K@30 (HEVC), 4x 1080p@60 (HEVC), 8x 1080p@30 (HEVC) |
| USB Portas        | 1 USB 3.0,  3 USB 2.0       | 1 USB 3.0, 3 USB 2.0                                         | 
| Ethernet         | 1 10/100/1000 BASE-T   | 1 10/100/1000 BASE-T                                         | 
| Interfaces CSI   |1x 4-lane + 4x 2-lane MIPI Interface CSI, máximo 2.5Gbps por linha, máximo 2.5Gbps por linha| 12 canais (3x4 ou 4x2) MIPI CSI-2 D-PHY 1.1 (18 Gbps)      |
| I/O               |3 UARTs, 2 SPIs, 2 I2S, 4 I2Cs, múltiplo GPIOs               | 3 UARTs, 2SPIs, 2 I2S, 4 I2Cs, múltiplo GPIOs  | 
| PCIE             |<div className='armsom-color'>2 × PCIe 2.1 ×1 (mux)</div>| 1 1/2/4lane PCIE2.0 |
| HDMI Saída      |<div className='armsom-color'>1 HDMI OUT2.1 / 1 eDP 1.3 </div>| 1 HDMI 2.0                                                   |
| Interface DP     | 1 DP1.4a | 1 DP1.2                                                      |
| Interface eDP/DP | <div className='armsom-color'>1 eDP 1.3 / 1 HDMI OUT2.1</div>| 1 eDP 1.4 / 1 DP                                             |
| Interface DSI    | 1 DSI (1 x2) 2 sincronização|1 DSI (1 x2) 2 sincronização                                          | 
| Suporte de sistema operacional       | <div className='armsom-color'>Suporte Debian,Ubuntu,Armbian</div>  | Pacote de software NVIDIA JetPack                                | 
| Tamanho             | 69.6 mm x 45 mm  | 69.6 mm x 45 mm                                              | 
| Fator de forma      | Conector de borda de 260 pinos                                       | Conector de borda de 260 pinos     |

</details>

### Definição de interface de função {#function-interface-definition}

<details>
    <summary>
       40-PIN
    </summary>
AIM5 usa a mesma operadora AIM-IO que AIM7. Esta tabela mapeia J41 no AIM-IO V1.1 para RK3576 GPIOs em AIM5; não use números AIM7/RK3588 GPIO. Os números usam banco × 32 + grupo × 8 + deslocamento. Selecione funções mux na árvore de dispositivos; os sinais roteados através dos deslocadores de nível também são restringidos pelo circuito portador.

<div className='gpio_style'>

| número GPIO | Função | Fixar | Fixar | Função | número GPIO |
 :-----------: | :-------------: | :--------: | :--------: | :--------: | :------------: | 
|  | +3.3V | <div className='red'>1</div> | <div className='red'>2</div> | +5.0V |  |
| 23 | SAI0_LRCK_M1/I2C3_SDA_M1/SPI0_CLK_M0/GPIO0_C7_d | <div className='green'>3</div> | <div className='red'>4</div> | +5.0V |  |
| 22 | SAI0_SCLK_M1/I2C3_SCL_M1/SPI0_CSN0_M0/GPIO0_C6_d | <div className='green'>5</div> | <div className='black'>6</div> | GND |  |
| 60 | UART10_RTSN_M1/I2C5_SCL_M1/GPIO1_D4_d | <div className='green'>7</div> | <div className='green'>8</div> | UART5_TX_M0/SPI3_MISO_M1/I2C3_SDA_M2/GPIO3_D5_d | 125 |
|  | GND | <div className='black'>9</div> | <div className='green'>10</div> | UART5_RX_M0/SPI3_CLK_M1/I2C3_SCL_M2/GPIO3_D4_d | 124 |
| 127 | UART5_RTSN_M0/SPI3_CSN1_M1/PWM2_CH7_M3/GPIO3_D7_d | <div className='green'>11</div> | <div className='green'>12</div> | SAI2_SCLK_M0/UART10_RX_M1/I3C0_SDA_PU_M1/GPIO1_D1_d | 57 |
| 75 | UART1_RTSN_M1/SPI4_CLK_M3/GPIO2_B3_d | <div className='green'>13</div> | <div className='black'>14</div> | GND |  |
| 49 | SAI3_MCLK_M1/UART3_RX_M2/GPIO1_C1_d | <div className='green'>15</div> | <div className='green'>16</div> | UART8_TX_M1/SPI4_CSN1_M3/I2C4_SCL_M2/GPIO2_A6_d | 70 |
|  | +3.3V | <div className='red'>17</div> | <div className='green'>18</div> | UART1_CTSN_M1/SPI4_CSN0_M3/GPIO2_B2_d | 74 |
| 82 | UART11_CTSN_M1/SPI1_MOSI_M1/PWM1_CH2_M2/GPIO2_C2_d | <div className='green'>19</div> | <div className='black'>20</div> | GND |  |
| 83 | UART11_RTSN_M1/SPI1_MISO_M1/PWM0_CH0_M2/GPIO2_C3_d | <div className='green'>21</div> | <div className='green'>22</div> | UART7_RTSN_M0/SPI4_MISO_M3/GPIO2_B5_d | 77 |
| 85 | UART11_RX_M1/SPI1_CLK_M1/PWM1_CH4_M2/GPIO2_C5_d | <div className='green'>23</div> | <div className='green'>24</div> | UART11_TX_M1/SPI1_CSN0_M1/PWM1_CH3_M2/GPIO2_C4_d | 84 |
|  | GND | <div className='black'>25</div> | <div className='green'>26</div> | UART9_TX_M0/SPI1_CSN1_M1/PWM1_CH1_M2/GPIO2_C1_d | 81 |
| 16 | I2C2_SDA_M0/UART1_RX_M0/PWM1_CH3_M0/GPIO0_C0_d | <div className='green'>27</div> | <div className='green'>28</div> | I2C2_SCL_M0/UART1_TX_M0/PWM1_CH4_M0/GPIO0_B7_d | 15 |
| 98 | UART3_CTSN_M0/SPI3_MISO_M0/CAN1_TX_M3/GPIO3_A2_d | <div className='green'>29</div> | <div className='black'>30</div> | GND |  |
| 0 | GPIO0_A0_d | <div className='green'>31</div> | <div className='green'>32</div> | UART6_RX_M1/I3C1_SDA_M0/PWM2_CH3_M2/GPIO2_D3_d | 91 |
| 95 | UART9_CTSN_M0/SPI3_CSN1_M0/PWM2_CH7_M2/GPIO2_D7_d | <div className='green'>33</div> | <div className='black'>34</div> | GND |  |
| 58 | SAI2_LRCK_M0/I3C0_SCL_M1/PWM1_CH3_M1/GPIO1_D2_d | <div className='green'>35</div> | <div className='green'>36</div> | UART5_CTSN_M0/SPI3_MOSI_M1/PWM2_CH6_M3/GPIO3_D6_d | 126 |
| 76 | UART7_CTSN_M0/SPI4_MOSI_M3/GPIO2_B4_d | <div className='green'>37</div> | <div className='green'>38</div> | SAI2_SDI_M0/I3C0_SDA_M1/PWM1_CH4_M1/GPIO1_D3_d | 59 |
|  | GND | <div className='black'>39</div> | <div className='green'>40</div> | SAI2_SDO_M0/UART10_TX_M1/GPIO1_D0_d | 56 |
</div>
</details>

<details>
    <summary>
        Definição de alfinete
    </summary>

:::caution

No esquema AIM5 V1.0, os rótulos de rede DP e os nomes das funções do conector discordam quanto à polaridade nos pinos 41/47/53/59. A tabela mantém os rótulos originais da rede para rastreabilidade. Não use essas etiquetas DP como referência de roteamento de PCB sem verificar a netlist CAD original. Isto é separado do uso confirmado da operadora AIM-IO.

:::

|Função ArmSoM-AIM5 |	Número PIN	|Número PIN|	Função ArmSoM-AIM5|
|------------------|-------------------------|-------------------------|-------------------------|
|GND_1|	1|	2|	GND_2|
|MIPI_DPHY_CSI3_RX_D0N|	3|	4|	MIPI_DPHY_CSI1_RX_D0N|
|MIPI_DPHY_CSI3_RX_D0P|	5|	6|	MIPI_DPHY_CSI1_RX_D0P|
|GND_3|	7|	8|	GND_4|
|MIPI_DPHY_CSI3_RX_CLKN|	9|	10|	MIPI_DPHY_CSI1_RX_CLKN|
|MIPI_DPHY_CSI3_RX_CLKP|	11|	12|	MIPI_DPHY_CSI1_RX_CLKP|
|GND_5|	13|	14|	GND_6|
|MIPI_DPHY_CSI3_RX_D1N|	15|	16|	MIPI_DPHY_CSI1_RX_D1N|
|MIPI_DPHY_CSI3_RX_D1P|	17|	18|	MIPI_DPHY_CSI1_RX_D1P|
|GND_7|	19|	20|	GND_8|
|MIPI_DPHY_CSI3_RX_D2N|	21|	22|	MIPI_DPHY_CSI1_RX_D2N|
|MIPI_DPHY_CSI3_RX_D2P|	23|	24|	MIPI_DPHY_CSI1_RX_D2P|
|GND_9|	25|	26|	GND_10|
|MIPI_DPHY_CSI4_RX_CLKN|	27|	28|	MIPI_DPHY_CSI2_RX_CLKN|
|MIPI_DPHY_CSI4_RX_CLKP|	29|	30|	MIPI_DPHY_CSI2_RX_CLKP|
|GND_11|	31|	32|	GND_12|
|MIPI_DPHY_CSI3_RX_D3N|	33|	34|	MIPI_DPHY_CSI1_RX_D3N|
|MIPI_DPHY_CSI3_RX_D3P|	35|	36|	MIPI_DPHY_CSI1_RX_D3P|
|GND_13|	37|	38|	GND_14|
|DP_TX_D0N/USB3_OTG0_SSRX1N|	39|	40|	MIPI_DPHY_CSI1_RX_D2N|
|DP_TX_D0N/USB3_OTG0_SSRX1P|	41|	42|	MIPI_DPHY_CSI1_RX_D2P|
|GND_15|	43|	44|	GND_16|
|DP_TX_D1N/USB3_OTG0_SSTX1N|	45|	46|	MIPI_DPHY_CSI1_RX_D0N|
|DP_TX_D1N/USB3_OTG0_SSTX1P|	47|	48|	MIPI_DPHY_CSI1_RX_D0P|
|GND_17|	49|	50|	GND_18|
|DP_TX_D2N/USB3_OTG0_SSRX2N|	51|	52|	MIPI_DPHY_CSI0_RX_CLKN|
|DP_TX_D2N/USB3_OTG0_SSRX2P|	53|	54|	MIPI_DPHY_CSI0_RX_CLKP|
|GND_19|	55|	56|	GND_20|
|DP_TX_D3N/USB3_OTG0_SSTX2N|	57|	58|	MIPI_DPHY_CSI0_RX_D1N|
|DP_TX_D3N/USB3_OTG0_SSTX2P|	59|	60|	MIPI_DPHY_CSI0_RX_D1P|
|GND_21|61|	62|	GND_22|
|HDMI_TX_D2N/EDP_TX_D2N|	63|	64|	MIPI_DPHY_CSI0_RX_D3N|
|HDMI_TX_D2P/EDP_TX_D2P|	65|	66|	MIPI_DPHY_CSI0_RX_D3P|
|GND_23|	67|	68|	GND_24|
|HDMI_TX_D1N/EDP_TX_D1N|	69|	70|	DSI_D0_N|
|HDMI_TX_D1P/EDP_TX_D1P|	71|	72|	DSI_D0_P|
|GND_25|	73|	74|	GND_26|
|HDMI_TX_D0N/EDP_TX_D0N|	75|	76|	DSI_CLK_N|
|HDMI_TX_D0P/EDP_TX_D0P|	77|	78|	DSI_CLK_P|
|GND_27|	79|	80|	GND_28|
|HDMI_TX_D3N/EDP_TX_D3N|	81|	82|	DSI_D1_N|
|HDMI_TX_D3P/EDP_TX_D3P|	83|	84|	DSI_D1_P|
|GND_29|	85|	86|	GND_30|
|GPIO2_B0|	87|	88|	DP_HPDIN_M0|
|SPI1_MOSI_M1|	89|	90|	DP_TX_AUXN|
|SPI1_CLK_M1|	91|	92|	DP_TX_AUXP|
|SPI1_MISO_M1|	93|	94|	HDMI_TX_CEC_M0|
|SPI1_CSN0_M1|	95|	96|	HDMI_TX_HPDIN_M0|
|SPI1_CSN1_M1|	97|	98|	CON98|
|UART3_TX_M1|	99|	100|	CON100|
|UART3_RX_M1|	101|	102|	GND_31|
|UART3_RTSN_M1|	103|	104|	SPI4_MOSI_M3|
|UART3_CTSN_M1|	105|	106|	SPI4_CLK_M3|
|GND_32|	107|	108|	SPI4_MISO_M3|
|USB0_DM|	109|	110|	SPI4_CSN0_M3|
|USB0_DP|	111|	112|	SPI4_CSN1_M3|
|GND_33|	113|	114|	MIPI_DCPHY_CSI_CAM0_PDN_H|
|USBHUB_HOST1_DM|	115|	116|	MIPI_DCPHY_CSI_CAM0_CLKOUT|
|USBHUB_HOST1_DP|	117|	118|	GPIO3_A2/VI_CIF_CLKO|
|GND_34|	119|	120|	MIPI_DPHY_CSI_CAM1_PDN_H|
|USBHUB_HOST2_DM|	121|	122|	MIPI_DPHY_CSI_CAM1_CLKOUT|
|USBHUB_HOST2_DP|	123|	124|	GPIO4_A3/PCIE1_WAKEn_M2|
|GND_35|	125|	126|	GPIO0_A7/SDMMC0_DET_L|
|GPIO2_B1|	127|	128|	GPIO2_B6|
|GND_36|	129|	130|	GPIO2_B7|
|PCIE0_RXN/SATA0_RXN|	131|	132|	GND_37|
|PCIE0_RXP/SATA0_RXP|	133|	134|	PCIE0_TXN/SATA0_TXN|
|GND_38|	135|	136|	PCIE0_TXP/SATA0_TXP|
|USBHUB_HOST3_DM|	137|	138|	GND_39|
|USBHUB_HOST3_DP|	139|	140|	USBHUB_HOST4_DM|
|GND_40|	141|	142|	USBHUB_HOST4_DP|
|CAN1_RX_M1|	143|	144|	GND_41|
|CAN1_TX_M1|	145|	146|	GND_42|
|GND_43|	147|	148|	UART4_CTSN_M0|
|UART4_TX_M0|	149|	150|	UART4_RTSN_M0|
|UART4_RX_M0|	151|	152|	GND_44|
|GND_45|	153|	154|	UART8_CTSN_M0|
|UART8_TX_M0|	155|	156|	UART8_RTSN_M0|
|UART8_RX_M0|	157|	158|	GND_46|
|GND_47|	159|	160|	PCIE0_REFCLKN|
|USB3_HOST1_SSRXN|	161|	162|	PCIE0_REFCLKP|
|USB3_HOST1_SSRXP|	163|	164|	GND_48|
|GND_49|	165|	166|	USB3_HOST1_SSTXN|
|PCIE1_RXN|	167|	168|	USB3_HOST1_SSTXP|
|PCIE1_RXP|	169|	170|	GND_50|
|GND_51|	171|	172|	PCIE1_TXN|
|PCIE1_REFCLKN|	173|	174|	PCIE1_TXP|
|PCIE1_REFCLKP|	175|	176|	GND_52|
|GND_53|	177|	178|	MOD_SLEEP|
|PCIE0_WAKEn_M2|	179|	180|	PCIE0_CLKREQn_M2|
|PCIE0_PERSTn|	181|	182|	PCIE1_CLKREQn_M2|
|PCIE1_PERSTn|	183|	184|	PHY0_MDI0-|
|I2C2_SCL_M0_CC_RTC|	185|	186|	PHY0_MDI0+|
|I2C2_SDA_M0_CC_RTC|	187|	188|	PHY0_LED2/CFG_LDO1|
|I2C3_SCL_M1|	189|	190|	PHY0_MDI1-|
|I2C3_SDA_M1|	191|	192|	PHY0_MDI1+|
|SAI2_SDO_M0|	193|	194|	PHY0_LED0/CFG_EXT|
|SAI2_SDI_M0|	195|	196|	PHY0_MDI2-|
|SAI2_LRCK_M0|	197|	198|	PHY0_MDI2+|
|SAI2_SCLK_M0|	199|	200|	GND_54|
|GND_55|	201|	202|	PHY0_MDI3-|
|UART5_TX_M0|	203|	204|	PHY0_MDI3+|
|UART5_RX_M0|	205|	206|	GPIO2_D3/PWM2_CH3_M2|
|UART5_RTSN_M0|	207|	208|	GPIO2_D4/PWM2_CH4_M2|
|UART5_CTSN_M0|	209|	210|	CLK1_32K_OUT|
|GPIO1_D4/SAI2_MCLK_M0| 211| 212|  GPIO2_C0|
|I2C4_SCL_M1|	213|	214|	RECOVERY_KEY|
|I2C4_SDA_M1|	215|	216|	GPIO0_A0/REF_CLK0_OUT|
|GND_56|	217|	218|	GPIO1_C1/SAI3_MCLK_M1|
|SDMMC_DAT0|	219|	220|	SAI3_SDO_M1|
|SDMMC_DAT1|	221|	222|	SAI3_SDI_M1|
|SDMMC_DAT2|	223|	224|	SAI3_LRCK_M1|
|SDMMC_DAT3|	225|	226|	SAI3_SCLK_M1|
|SDMMC_CMD|	227|	228|	GPIO2_D7/CAM2_CLKOUT|
|SDMMC_CLK|	229|	230|	GPIO2_D5/PWM2_CH5_M2|
|GND_57|	231|	232|	I2C0_SCL_M0|
|SHUTDOWN_REQ|	233|234|	I2C0_SDA_M0|
|PMIC_BBAT|	235|	236|	UART0_TX_M0_DEBUG|
|POWER_EN|	237|	238|	UART0_RX_M0_DEBUG|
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
            <h2>AIM5 núcleo</h2>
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
            <h2>AIM5uboot</h2>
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

### Imagens Oficiais {#official-images}

ArmSoM fornece as seguintes imagens oficiais do sistema. Selecione a pasta do produto e a versão da imagem correspondentes no drive compartilhado.

Os seguintes sistemas foram testados e verificados oficialmente por ArmSoM: 

Google Drive:
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Google Drive</span>
</a>

| logotipo  | Descrição  | Baixar|
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 para AIM5:** <br/>Debian 12 (Bookworm) imagens do sistema. Abra a pasta do produto correspondente na unidade compartilhada; as versões disponíveis e variantes de desktop estão listadas lá. | [Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **Android 14 para AIM5:** <br/>Torne o seu dispositivo mais pessoal, protegido e acessível com a mais recente atualização do sistema operacional. Qualidade de foto aprimorada, novos temas e papéis de parede gerados por IA. Atualizações de privacidade para sua saúde, segurança e dados. E recursos de acessibilidade expandidos. |[Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Sistemas de terceiros {#third-party-systems}

| logotipo  | Descrição  | Baixar|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian para AIM5 :** <br/>  Armbian é uma estrutura de construção de computação que permite aos usuários criar imagens prontas para uso com um kernel funcional baseado na configuração variável do espaço do usuário de vários computadores de placa única. Ele fornece várias imagens pré-construídas para alguns computadores de placa única suportados, normalmente baseados em Debian ou Ubuntu. | [imagem armiana](https://armbian.com/boards?vendor=armsom)     |

### Materiais de ferragem {#hardware-material}

Obtenha informações de hardware, como esquemas de kits de desenvolvimento, PCBs, DXF, etc., e invista rapidamente no desenvolvimento

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Baixar link</span>
</a>

<br/>

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📦</i>
            </div>
            <div class="content">
                <h2>AIM5 Esquemas</h2>
            </div>
        </div>
    </a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>AIM5 2D</h2>
        </div>
    </div>
</a>

</div>

<span id="aim-io-doc-section-2" className="armsom-section-anchor" />

<span id="product-manual" className="armsom-section-anchor" />

## AIM5 Manual do usuário {#aim-io-user-manual}

O Manual do Usuário AIM-IO ajuda os usuários a entender o uso básico dos produtos AIM e os preparativos necessários para começar a usar seu ArmSoM-AIM 🚀.

<span id="aim-io-doc-section-3" className="armsom-section-anchor" />

### Primeiros passos {#aim-io-getting-started}

#### Preparação de ferramentas {#aim-io-tools-preparation}

Prepare a fonte de alimentação do kit e escolha a memória eMMC integrada ou um cartão microSD para a inicialização. Os demais itens dependem do uso.

| Uso | O que preparar |
| --- | --- |
| Alimentar o kit | AIM5 + AIM-IO V1.1 e uma fonte (12 V DC, 2–3 A) com plugue cilíndrico com diâmetro externo de 5,5 mm e interno de 2,0 mm. |
| Gravar na memória eMMC integrada | Conecte a porta USB-C de AIM-IO ao computador com um cabo USB-C de dados. Mantenha a placa alimentada durante a gravação. |
| Inicializar pelo microSD | Um cartão microSD (TF) de pelo menos 8 GB, classe 10 ou superior, e um leitor de cartões. |
| Área de trabalho local | Monitor com HDMI ou DisplayPort, cabo de vídeo compatível, teclado e mouse. |
| Acesso remoto por SSH | Configure o nome da máquina, a conta de usuário, a rede e o SSH durante a instalação inicial. Para a conexão com fio, prepare um cabo Ethernet. |
| Câmera | [ArmSoM Camera Module 1](./armsom-camera-module1) (OV13850) |
| Tela MIPI | [Display 10 HD](./armsom-display-10-hd) |

A ArmSoM testou estes cartões SanDisk: microSD de 32 GB para desenvolvimento, cartões de 32 GB para câmeras veiculares ou de vigilância para uso contínuo, 8 GB classe 10 e microSDXC de 128 GB classe 10 (48 MB/s).

#### Fonte de alimentação {#aim-io-power-supply}

Conecte a fonte ao conector cilíndrico da AIM-IO. Para alimentar o módulo separadamente, consulte a [alimentação do módulo](#module-power-supply).

#### Acessórios {#accessories}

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
</div>

<span id="aim-io-doc-section-4" className="armsom-section-anchor" />

### Opções de gravação {#aim-io-image-burning-options}

<FlashOptions model="aim5" />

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


Mantenha pressionado o botão maskrom em AIM5 para entrar no modo maskrom.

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

Exemplos de saída usam AIM7 com Debian 12 / Linux 6.1 oficial. Confirme os nomes dos dispositivos, números GPIO e sobreposições para seu módulo e imagem.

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
| CAM0 (J13) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#aim-io-imx219-camera) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recorte)<br/>640×480 @ 30 fps |
| CAM0 (J13) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#aim-io-imx219-camera) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recorte)<br/>640×480 @ 30 fps |
| CAM1 (J49) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#aim-io-imx219-camera) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recorte)<br/>640×480 @ 30 fps |
| CAM1 (J49) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#aim-io-imx219-camera) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recorte)<br/>640×480 @ 30 fps |
| CAM2 (J12) | [ArmSoM Camera Module 1 (OV13850)](#aim-io-ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| CAM2 (J12) | [SC132GS (DC132, colorido)](#aim-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |
| CAM3 (J24) | [ArmSoM Camera Module 1 (OV13850)](#aim-io-ov13850-camera) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| CAM3 (J24) | [SC132GS (DC132, colorido)](#aim-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |

:::caution Atenção

- **Desligue a alimentação antes de conectar ou remover o cabo flat.** Selecione o overlay conforme o endereço I²C real do IMX219.
- CAM2 compartilha pinos com `I²C4-M3` no conector de 40 pinos. Desative `PWM2_CH7_M2` ao usar a OV13850 em CAM3.

:::

<span id="aim-io-camera-ports-and-overlays" className="armsom-section-anchor" />

**Ativar a câmera pela linha de comando (todos os sistemas)**

No arquivo de inicialização, remova o `#` do início da linha da porta e do módulo em uso. Comente as demais linhas de câmera dessa porta.

```bash
sudo nano /boot/uEnv/uEnvarmsom-aim5-io.txt
```

```ini
# CAM0 (J13)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-imx219-cs0-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-armsom-camera-module2-imx219-j13-overlay.dtbo

# CAM1 (J49)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-imx219-cs1-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-armsom-camera-module2-imx219-j49-overlay.dtbo

# CAM2 (J12)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-ov13850-cs2-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-sc132gs-cs2-overlay.dtbo

# CAM3 (J24)
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-ov13850-cs3-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3576-armsom-aim5-camera-sc132gs-cs3-overlay.dtbo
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

Localize `/dev/videoN` pelo modelo e pelo conector e substitua o nó nos comandos abaixo. Com duas câmeras do mesmo modelo, use o ID ou o nó de vídeo de `list` no lugar do modelo.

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
    mpph264enc level=51 ! h264parse ! mp4mux ! filesink location=imx219.mp4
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
    mpph264enc ! h264parse ! mp4mux ! filesink location=imx219-1080p.mp4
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
    mpph264enc level=52 ! h264parse ! mp4mux ! filesink location=ov13850-full.mp4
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
    identity drop-allocation=true ! queue max-size-buffers=24 max-size-bytes=0 max-size-time=0 ! \
    mpph264enc level=51 ! h264parse ! mp4mux ! filesink location=sc132gs.mp4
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

As cinco taxas usam o mesmo arquivo IQ do ISP39. Para 120 fps, o kernel e o overlay devem oferecer suporte a 300 e 600 MHz. As taxas de 15, 25 e 30 fps exigem uma única SC132GS.

```bash
sudo armsom-camera set --camera sc132gs --fps 120
armsom-camera status --camera sc132gs
```

**Capturar uma imagem JPEG**

```bash
gst-launch-1.0 -q v4l2src device=/dev/video11 io-mode=mmap num-buffers=240 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videorate drop-only=true ! video/x-raw,framerate=1/1 ! \
    jpegenc quality=95 ! multifilesink location=sc132gs-120.jpg
```

**Gravar cerca de 10 segundos de vídeo H.264 (MP4)**

```bash
taskset -c 4-7 gst-launch-1.0 -e v4l2src device=/dev/video11 io-mode=dmabuf num-buffers=1200 ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    queue max-size-buffers=24 max-size-bytes=0 max-size-time=0 ! \
    mpph264enc level=51 ! h264parse ! mp4mux ! filesink location=sc132gs-120.mp4
```

**Prévia no ambiente gráfico (tamanho da janela: 810×960)**

```bash
gst-launch-1.0 v4l2src device=/dev/video11 io-mode=mmap ! \
    video/x-raw,format=NV12,width=1080,height=1280,framerate=120/1 ! \
    videoscale ! video/x-raw,width=810,height=960 ! \
    videoconvert ! ximagesink sync=false
```

Substitua `120` pela taxa desejada e ajuste `framerate` no GStreamer.

**Restaurar o modo padrão**

A 120 fps, os núcleos de alto desempenho entram automaticamente no modo de desempenho máximo. Após a captura, mude a taxa de quadros ou execute `reset` para restaurar a política de frequência anterior.

```bash
sudo armsom-camera reset --camera sc132gs
```

</details>

<figure className="armsom-doc-figure">

![Pré-visualização da câmera SC132GS na área de trabalho do SiGE5](/img/general-tutorial/armsom-sc132gs.webp)

<figcaption>armsom-sc132gs</figcaption>
</figure>

<span id="aim-io-preview-four-cameras-simultaneously" className="armsom-section-anchor" />

A [prévia de quatro câmeras na AIM7](/armsom-aim7#aim-io-preview-four-cameras-simultaneously) serve apenas como referência. Os números dos dispositivos da AIM7 não se aplicam à AIM5. Verifique cada porta da AIM5 antes de combinar os fluxos de vídeo.

:::tip

No desktop do Debian 12, também é possível escolher a câmera e o modo no Cheese e no guvcview. Consulte [Aplicativos de câmera da ArmSoM](/advanced-manual/armsom-camera).

:::

#### 10. MIPI DSI {#aim-io-10-mipi-dsi}

Use a sobreposição AIM5 para o seu painel. O exemplo abaixo usa o painel 800 × 1280.

```bash
armsom@armsom:~$ ls /boot/dtb/overlay/rk3576-armsom-aim5-display-*.dtbo
armsom@armsom:~$ sudo nano /boot/uEnv/uEnvarmsom-aim5-io.txt
```

Habilite a linha correspondente:

```ini
dtoverlay=/dtb/overlay/rk3576-armsom-aim5-display-800x1280-8hd-overlay.dtbo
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

O cabeçalho AIM-IO 40-pin expõe sinais multiplexados GPIO, I2C, SPI, UART e PWM. **O [mesa de pinos](./armsom-aim7#aim-io-pin-definition) e os conflitos abaixo são exemplos de AIM7**; use a documentação do módulo AIM5 para confirmar seu mapeamento GPIO. As funções disponíveis dependem da árvore de dispositivos e de outros periféricos conectados.

| Função habilitada | Pinos de cabeçalho físicos para evitar |
| --- | --- |
| I2C4 (RTC, CAM1 e alguns controladores de toque de exibição) | 3, 5 |
| CAM0 I2C2 | 27, 28 |
| Redefinição do OV13850, PWDN e relógios | 11, 15, 31, 33, 36 |
| A configuração de exibição MIPI DSI acima | 7, 32 |

Não altere os pinos usados por uma câmera ou RTC para saídas GPIO. Verifique a propriedade atual antes de usar:

```bash
armsom@armsom:~$ sudo cat /sys/kernel/debug/gpio
armsom@armsom:~$ sudo cat /sys/kernel/debug/pinctrl/pinctrl-rockchip-pinctrl/pinmux-pins
```

Veja [GPIO Uso](<../Interface Usage/2_gpio.md>), [UART Uso](<../Interface Usage/5_uart.md>), [SPI Uso](<../Interface Usage/7_spi.md>)e [PWM Uso](<../Interface Usage/6_pwm.md>), selecionando sinais da definição de pinos do seu módulo. Desligue antes de conectar periféricos e confirme a tensão do sinal em relação à definição e ao esquema do pino da portadora.


<span id="doc-section-5" className="armsom-section-anchor" />

## Certificações de produto {#product-certifications}

### CE/FCC/RoHS {#ce--fcc--rohs}

<span id="doc-section-6" className="armsom-section-anchor" />

## Declaração de Fornecimento {#supply-statement}

ArmSoM-AIM5 permanecerá em produção pelo menos até agosto 2034.


## Comprar amostras  {#purchase-samples}

CrowdSuprimento: [https://www.crowdsupply.com/armsom/rk3588-ai-module5](https://www.crowdsupply.com/armsom/rk3588-ai-module7)

ArmSoM loja on-line: [https://www.armsom.org/product-page/aim5](https://www.armsom.org/product-page/aim7)
 
ArmSoM Loja online Aliexpress: [https://www.aliexpress.com/item/3256805434864544.html](https://www.aliexpress.com/item/3256805434864544.html) 

ArmSoM Loja Taobao: [https://item.taobao.com/item.htm?id=714794342755](https://item.taobao.com/item.htm?id=714794342755)

OEM e ODM, entre em contato com: sales@armsom.org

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
