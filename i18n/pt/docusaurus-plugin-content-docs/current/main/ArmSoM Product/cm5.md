---
title: "ArmSoM CM5 | RK3576 Documentação do módulo de computação"
description: "ArmSoM CM5 é um módulo de computação RK3576 para produtos embarcados personalizados, combinando uma CPU de 8-core, desempenho de NPU de até 6 TOPS, processamento multimídia e suporte de design de placa transportadora."
keywords: [ArmSoM CM5, RK3576 compute module, system on module, embedded AI, custom carrier board]
sidebar_label: "CM5"
sidebar_position: 5
slug: /armsom-cm5
image: /img/cm/cm5.png
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import useBaseUrl from '@docusaurus/useBaseUrl';

import ProductIntro from '@site/src/components/ProductIntro';
import FlashOptions from '@site/src/components/FlashOptions';

<span id="product-introduction-armsom-cm5" className="armsom-section-anchor" />

<ProductIntro model="cm5" title="Introdução do produto: ArmSoM-CM5" />

Conheça o ArmSoM-CM5 em 5 minutos.

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## CM5 Visão geral {#overview}

O ArmSoM-CM5 é um módulo de computação desenvolvido pela plataforma AIoT de alto desempenho Rockchip RK3576 de segunda geração 8nm. Ele integra um Cortex-A72 quad-core @ 2.2GHz e um Cortex-A53 quad-core @ 1.8GHz, junto com um coprocessador NEON dedicado, um NPU 6 TOPS e suporta até 16GB de grande memória. Ele suporta codificação e decodificação de vídeo 4K, apresenta um rico conjunto de interfaces e oferece suporte a vários sistemas operacionais.

![ArmSoM-CM5](/img/cm/cm5.png)

<div className="armsom-image-caption">ArmSoM-CM5</div>


:::tip
 Rockchip RK3576
- [ArmSoM-Sige5](./armsom-sige5) Computador de Placa Única;
- [ArmSoM-CM5](./armsom-cm5) RK3576 CM5 Módulo de computação, [ArmSoM-CM5-IO](#cm5-io) CM5 placa IO complementar;

Aproveitando um ecossistema robusto e uma variedade de acessórios de expansão, ArmSoM ajuda os usuários a fazer uma transição fácil do conceito para o protótipo e para a produção em massa, tornando-o uma plataforma criativa ideal para criadores, sonhadores e amadores.

:::

:::tip

Há um problema com o Pin 21 no ArmSoM-CM5 v1.2 não funcionando corretamente, mas foi corrigido na v1.3. As placas atualmente à venda e as que serão lançadas são todas v1.3 ou superior, então você pode comprá-las e usá-las com confiança. Também lançaremos o CM5 v2.0 (versão LPDDR4X) posteriormente para acomodar diferentes faixas de preço de memória.

:::

### Especificações principais {#key-specifications}

- **SoC:** Rockchip RK3576
- **CPU:** Integra Cortex-A72 quad-core @ 2.2GHz, Cortex-A53 quad-core @ 1.8GHz e um coprocessador NEON dedicado.
- **GPU:** GPU ARM Mali G52 MC3.
- **NPU:** Potência de computação de até 6 TOPS (INT8), suportando computação de precisão mista INT4/INT8/INT16.
- **Codec VPU/Vídeo:**
  - **Decodificação:** Suporta H.264, H.265, VP9, AV1 e AVS2 até 8K@30fps ou 4K@120fps e decodificação JPEG de alta qualidade até 4K@60fps.
  - **Codificação:** Suporta H.264 e H.265，JPEG até 4K@60fps.
- **RAM:** 2/4/8/16GB 32bit LPDDR5 (V1.3) / LPDDR4X (V2.0), com RK3576 suportando até 16GB.
- **Flash:** 32/64/128GB eMMC.
- **WIFI/BT**: IEEE integrado 802.11a/b/g/n/ac/ax WIFI6 e BT5.3 [syn43752](https://www.synaptics.com/products/wireless/syn43752-wi-fi-bluetooth-combo)
- **Tensão de entrada do módulo**: 4.0V recomendados; não ultrapassar 5.5V. Corrente de pico de entrada: 3A.
- **Temperatura operacional:** 0℃ ~ 80℃
- **Peso:** 12g
- **Dimensões:**
    - CM5: 55 x 40 mm x 4.9mm
    - CM5-IO: 100 x 80 x 29 mm (3.94 x 3.15 x 1.14 polegadas)

### Alimentação do módulo {#module-power-supply}

| Parâmetro | Orientação |
| --- | --- |
| Tensão de alimentação recomendada | 4.0V DC |
| Limite superior de entrada | 5.5V; limite que não pode ser ultrapassado, não a tensão de funcionamento recomendada |
| Corrente de pico de entrada | 3A na entrada do módulo, excluindo a placa portadora e os periféricos |

**O módulo pode ser alimentado diretamente com 5V?**

Dimensione a alimentação para 4.0V regulados, em vez de adotar 5V como padrão. A entrada do PMIC não pode ultrapassar 5.5V. O erro do conversor DC-DC, a sobretensão no arranque ou os transientes de carga podem ultrapassar esse limite e danificar o PMIC. Reserve margem de tensão; não considere apenas o valor nominal da fonte.

A fonte deve suportar os 3A de pico do módulo, com margem adicional para a placa portadora, os periféricos e os transientes. Verifique a tensão, a ondulação e as sobretensões no arranque e nas mudanças de carga na entrada do módulo. Estes valores aplicam-se apenas ao módulo. Siga as especificações próprias das entradas DC, USB e dos periféricos. Não ligue uma entrada da portadora, como 12V, diretamente aos pinos de alimentação do módulo.

As correntes do teste de esforço da CPU correspondem às condições medidas, não aos picos de todas as cargas. A fonte do módulo deve continuar a suportar uma corrente de pico de 3A.


<span id="doc-section-2" className="armsom-section-anchor" />

## Primeiros passos {#getting-started}

<a href="#cm5-io-getting-started" class="card-link">
    <div class="card">
        <div class="icon">
            <i>✈️</i>
        </div>
        <div class="content">
            <h2>CM5 Manual do usuário</h2>
            <p>Como começar a usar seu módulo CM5</p>
        </div>
    </div>
</a>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## CM5 Hardware {#hardware}

### Interface de Hardware {#hardware-interface}

![ArmSoM-CM5-front & back](/img/cm/armsom-cm5-front&back1.jpg)

<div className="armsom-image-caption">ArmSoM-CM5-frente &amp; atrás</div>

![ArmSoM-CM5-rpi-cm4-io](/img/cm/cm5-rpi-cm4-io.png)

<div className="armsom-image-caption">ArmSoM-CM5-rpi-cm4-io</div>


:::tip
- Projetado como um conector placa a placa.
- Devido às limitações de PIN do chip RK3576, ele suporta apenas 1 HDMI e 1 DSI, enquanto o Raspberry Pi CM4 suporta até 2 HDMI e 2 DSI.
- ArmSoM-CM5 possui PCIe e USB3 adicionais em comparação com o Raspberry Pi CM4.

Você pode usar o rodapé Raspberry Pi CM4.

:::

### ArmSoM CM5 versus Raspberry Pi CM4 {#armsom-cm5-vs-raspberry-pi-cm4}

Abaixo está uma tabela de comparação entre ArmSoM CM5 e Raspberry Pi CM4:

| Especificação           | ArmSoM CM5                        | Framboesa Pi CM4               |
|-------------------------|----------------------------------|--------------------------------|
| **Processador**           | **RK3576SoC**                    | Broadcom BCM2711               |
| **Arquitetura de CPU**    | **ARM Cortex-A72 de quatro núcleos e Cortex-A53 de quatro núcleos** | ARM Cortex-A72 de quatro núcleos      |
| **GPU**                 | **GPU ARM Mali G52 MC3**          | VideoCore VI                   |
| **Memória**              | **Até 16GB LPDDR5 (V1.3) / LPDDR4X (V2.0)**             | 1GB, 2GB, 4GB, 8GB LPDDR4      |
| **Armazenamento**             | eMMC armazenamento (capacidades opcionais) | Sem armazenamento integrado, suporta cartões microSD |
| **Saída de exibição**      | 1x HDMI 2.1, 1x DP               | 2x HDMI 2.0                    |
| **Resolução de vídeo**    | **Suporta 4K@120fps**            | Suporta 4K@30fps              |
| **Interface de rede**   | Gigabit PHY integrado com sinais MDI expostos | 1x porta Gigabit Ethernet       |
| **USB Portas**           | USB/DP + USB/PCIe/SATA multiplexação; veja notas de interface   | 1x USB 2.0                  |
| **GPIO**                | GPIO exposto através de conectores; CM5-IO fornece o cabeçalho 40-pin | 40-PIN GPIO                    |
| **Expansibilidade**       | PCIe0/SATA0 + PCIe1/SATA1/USB3     | 1x PCIe 2.0                    |
| **Interface da câmera**    | 1x 4-pista MIPI CSI, 1x 2-pista MIPI CSI | 1x 4-pista MIPI CSI, 1x 2-pista MIPI CSI |
| **Interface de exibição**   | 1x 4-pista MIPI DSI                | 2x 4-pista MIPI DSI             |
| **Entrada de energia**         | 4.0V recomendados; não ultrapassar 5.5V | 5V                             |
| **Dimensões**          | 55mm x 40mm                       | 55mm x 40mm                    |
| **Suporte ao sistema operacional** | Debian, Android, Ubuntu, etc. | Raspberry Pi OS, Ubuntu, outros|
| **Casos de uso primários**   | Desenvolvimento de IA, sistemas embarcados, controle industrial, projetos DIY, educação, IoT | Projetos DIY, educação, IoT, etc. |

### CM5 Diagrama de blocos {#cm5-block-diagram}

![ArmSoM-CM5-product](/img/cm/cm5-product.png)

<div className="armsom-image-caption">ArmSoM-CM5-produto</div>


### Especificações de hardware {#hardware-spec}

<table>
    <thead>
        <tr>
            <th>Categoria</th>
            <th>Função</th>
      </tr>
    </thead>
    <tbody align="left">
    <tr>
            <th>SoC</th>
            <th><li>Rockchip RK3576</li></th>
        </tr>
        <tr>
            <th>CPU</th>
            <th><li>RK3576 Quad-core Cortex-A72@2.2GHz e Quad-core Cortex-A53@1.8GHz, processo 8nm</li></th>
        </tr>
        <tr>
            <th>GPU</th>
            <th><li>GPU ARM Mali G52 MC3</li><li>Totalmente compatível com OpenGL ES 1.1, 2.0 e 3.2, OpenCL até 2.0 e Vulkan 1.1. O mecanismo de hardware 2D dedicado com MMU maximiza o desempenho da tela e fornece uma operação muito suave.</li></th>
        </tr>
        <tr>
            <th>NPU</th>
            <th><li>6 TOPS@INT8</li><li>Suporta precisão mista INT4, INT8, INT16, FP16, BF16 e TF32</li><li>Suporta estruturas de aprendizagem profunda: TensorFlow, Caffe, TFLite, PyTorch, ONNX, Android NN, etc.</li></th>
        </tr>
         <tr>
            <th>VPU/codec</th>
            <th><li>Decodificação de hardware: Suporta H.264, H.265, VP9, AV1 e AVS2 até 8K@30fps ou 4K@120fps e decodificação JPEG de alta qualidade até 4K@60fps.</li><li>Codificação de hardware: Suporta H.264 e H.265，JPEG até 4K@60fps.</li></th>
        </tr>
         <tr>
            <th>ISP</th>
            <th><li>ISP, 16MP</li></th>
        </tr>
        <tr >
            <th>RAM</th>
            <th><li>2GB/4GB/8GB/16GB (até 16GB) 32 bits LPDDR5 (V1.3) / LPDDR4X (V2.0)</li></th>
        </tr>
        <tr >
            <th>Flash</th>
            <th><li>32/64/128GB eMMC</li><li>Expansão microSD através de um slot de cartão de operadora</li><li>PCIe 2.1 ×1 NVMe SSD através do soquete M.2 M-Key em CM5-IO</li></th>
        </tr>
        <tr>
            <th>Exibição</th>
            <th><li>1x HDMI FORA 2.1, suporta 4K@120fps</li><li>1x MIPI Resolução DSI até 2560×1600@60Hz</li><li>1x DP 1.4 resolução até 4K@120fps</li></th>
        </tr>
        <tr>
            <th>Câmera</th>
            <th><li>1x 4Pistas MIPI CSI, até 2.5Gbps por pista</li><li>1x 2Pistas MIPI CSI, até 2.5Gbps por pista</li></th>
        </tr>
        <tr>
            <th>Rede</th>
            <th>
              <li>Gigabit Ethernet PHY integrado (família RTL8211F), com sinais diferenciais MDI expostos através do conector placa a placa; o soquete RJ45 está no suporte</li>
               <li>IEEE integrado 802.11a/b/g/n/ac/ax WIFI6 e BT5.3 <a href="https://www.synaptics.com/products/wireless/syn43752-wi-fi-bluetooth-combo">syn43752</a></li>
            </th>
        </tr>
        <tr>
            <th>PCIe</th>
            <th><li>2 interfaces multiplexadas PCIe 2.1 ×1 (até 5GT/s); veja as notas da interface abaixo</li></th>
        </tr>
         <tr>
            <th>USB</th>
            <th><li>1 USB 3.2 Grupo de interface Gen1/DP (Modo Alt Type-C)</li><li>1 adicional USB 3.2 Interface Gen1 multiplexada com PCIe1 / SATA1; ambos os grupos possuem sinais complementares USB 2.0, sujeitos a restrições de multiplexação</li></th>
        </tr>
        <tr>
            <th>Áudio</th>
            <th><li>SPDIF_Tx x1</li><li>Áudio analógico esquerdo/direito fornecido pelo codec ES8388 em CM5-IO</li><li>I2S x1</li></th>
        </tr>
         <tr>
            <th rowspan="3">Outros</th>
            <th ><li>UART DEPURAÇÃO x1</li><li>VENTILADOR x1</li><li>RTC x1</li></th>
        </tr>
    </tbody>
</table>

### Interfaces de Módulo e Multiplexação {#module-interfaces}

Com base nos esquemas CM5 V1.3 e CM5-IO V1.1 e na folha de dados RK3576 V1.0 (páginas 16–20). Os limites de chips não implicam disponibilidade simultânea de todas as interfaces; a operação real depende da fiação da portadora e da configuração do software.

| Grupo de interfaces | Funções disponíveis | Restrições |
| --- | --- | --- |
| USBDP | USB 3.2 Gen1 (5Gbps) / DP 1.4, com modo Alt Type-C | DP até 4K@120Hz; USB e DP compartilham faixas de alta velocidade e exigem uma configuração de faixa correspondente |
| Combinação PHY0 | PCIe 2.1 ×1 / SATA 3.1 | Selecione um; PCIe até 5GT/s, SATA até 6GT/s |
| Combinação PHY1 | PCIe 2.1 ×1 / SATA 3.1 / USB 3.2 Gen1 | Selecione um; selecionar PCIe1 ou SATA1 desativa USB3 OTG1 e seu companheiro USB2 OTG1 |
| HDMI | HDMI 2.1, até 4K@120Hz | CM5-IO fornece um soquete HDMI; a multiplexação HDMI/eDP em nível de chip por si só não estabelece suporte de operadora para eDP |
| MIPI DSI | 1×4-lane D-PHY, até 2560×1600@60Hz | Requer sincronização de painel, drivers e cabeamento compatíveis |
| MIPICSI | 1×4-via + 1×2-via | Conforme roteado em CM5-IO |

CM5-IO usa PCIe0 para M.2 e o modo USB da outra interface combinada para seu hub USB. Os conectores microSD, M.2, 40 pinos, ventilador e fone de ouvido estão na operadora; o módulo expõe os sinais correspondentes. USB 3.2 Gen1 também é comumente chamado de USB 3.0 (5Gbps).

### RK3576 Diagrama de blocos {#rk3576-block-diagram}
<details>
    <summary>
        RK3576 Diagrama de blocos
    </summary>
    <img
  src="/img/sige/rk3576.png"
  alt="rk3576 block diagram"
  className="session-details-live-video"/>
</details>

### Definições de pinos de hardware {#hardware-pin-definitions}

![ArmSoM-cm5-pinlist](/img/cm/cm5-pinlist.png)

<div className="armsom-image-caption">ArmSoM-cm5-lista de pinos</div>


### Características elétricas {#electrical-characteristics}
Aqui está uma tabela que mostra o consumo atual de ArmSoM-CM5 e ArmSoM-CM5-IO em diferentes estados:

| Não. | Produto | SoC | Tensão de entrada CC | Corrente de espera (interface do sistema operacional) | Corrente desligada | Corrente máxima (teste de estresse da CPU) |
| --- | --- | --- | --- | --- | --- | --- |
| 3 | CM5 | RK3576 | 4.0 V | 350 mA | 0.1 mA | 1040 mA |
| 4 | CM5-IO | RK3576 | 12.0 V | 480 mA | 27 mA | 735 mA |

A tensão de entrada do módulo CM5 recomendada é 4.0V e não deve exceder 5.5V. A tabela mantém as medições originais de consumo de energia. A entrada CM5-IO 12.0V refere-se à entrada da placa portadora, não à alimentação do módulo; siga os requisitos de energia CM5-IO separados abaixo.


## CM5-IO Introdução ao produto {#cm5-io}

A CM5-IO é a placa IO para ArmSoM CM5, com dimensões de 100x80x29 mm. É um computador de IA em miniatura projetado especificamente para fabricantes, alunos e desenvolvedores, permitindo a rápida aplicação da tecnologia de IA em vários dispositivos inteligentes.

<span id="cm5-io-doc-section-1" className="armsom-section-anchor" />

## CM5-IO Informações de hardware {#cm5-io-hardware-information}

### Especificações de hardware {#cm5-io-hardware-specifications}

A placa CM5-IO é uma placa de expansão projetada especificamente para o módulo de computação CM5, visando auxiliar no desenvolvimento de sistemas e placas embarcadas.

- 1x HDMI saída, 1x saída Typec (DP)
- 4x USB 3.0 Tipo-A, expandido por um hub RTS5411S compartilhando um link upstream USB 3.0
- Gigabit Ethernet RJ45 com taps PoE expostos em J5; A alimentação PoE requer um módulo de alimentação PoE compatível
- Atualização de firmware e modo de dispositivo via USB Type-C
- GPIO: 40-cabeçalho PIN
- Conector de alimentação: Conector DC Barrel para entrada de energia 12V, diâmetro externo 5.5mm, diâmetro interno 2.0mm, centro positivo, externo negativo
- Expansão: M.2 (tecla M, suporta PCIe), microSD
- MIPI DSI: 1x 4-lane MIPI DSI, capacidade de chip até 2560×1600@60Hz, sujeito a suporte de painel e software
- MIPI CSI0: 1x 4-lane MIPI CSI, cada pista até 2.5Gbps
- MIPI CSI1: 1x 2-lane MIPI CSI, cada pista até 2.5Gbps
- Outros: HPOUT, FAN, VRTC
- Faixa de tensão: 5V-23V
- Dimensões: 100 x 80 x 29 mm (3.94 x 3.15 x 1.14 polegadas)
- Peso: 65.2g

### Interfaces de Hardware {#cm5-io-hardware-interfaces}

![ArmSoM-cm5-io](/img/cm/cm5-io-layout.png)

<div className="armsom-image-caption">ArmSoM-cm5-io</div>


:::tip

A placa cm5-io usa uma fonte de alimentação 12V DC.

:::

### Definição de alfinete {#cm5-io-pin-definition}

<details>
    <summary>
        40-cabeçalho PIN
    </summary>
<div className='gpio_style'>

| número GPIO |  Função |   Fixar    |  Fixar     |  Função  | número GPIO |
 :-----------: | :-------------: | :--------: | :--------: | :--------: | :------------: | 
| |   +3.3V   | <div className='red'>1</div>  |  <div className='red'>2</div>   |   +5.0V  |      |  
|140| CAN1_RX_M2 / I2C3_SDA_M0 / UART2_RX_M1 / GPIO4_B4_d   | <div className='green'>3</div>  |  <div className='red'>4</div>   |   +5.0V    |      |
|141| CAN1_TX_M2 / I2C3_SCL_M0 / UART2_TX_M1 / GPIO4_B5_d   |  <div className='green'>5</div>  | <div className='black'>6</div>  |GND | -           |
|20| PWM0_CH0_M0 / GPIO0_C4_d  |  <div className='green'>7</div>  | <div className='green'>8</div>  |  <div className='orange-txt'>UART0_TX_M0</div> / GPIO0_D4_u |28|
|  - |   GND    |  <div className='black'>9</div>  | <div className='green'>10</div> |  <div className='orange-txt'>UART0_RX_M0</div> / GPIO0_D5_u |     29      |
| - |  -   | <div className='green'>11</div>  | <div className='green'>12</div> | -    |     -     |
|-|- | <div className='green'>13</div>  | <div className='black'>14</div> |    GND     |             |
| - | - | <div className='green'>15</div>  | <div className='green'>16</div> | GPIO2_D1_d /  UART4_RX_M0 / I2C6_SDA_M2 / PWM2_CH1_M2  | 89 |
|  |  +3.3V | <div className='red'>17</div> | <div className='green'>18</div> |   GPIO2_D0_d / UART4_TX_M0 / I2C6_SCL_M2 / PWM2_CH0_M2  |88|
| 97 |  I2C7_SDA_M1 / SPI3_MOSI_M0 / UART3_RX_M0 / GPIO3_A1_d | <div className='green'>19</div>  | <div className='black'>20</div> |    GND     |  - |
| 98 |  CAN1_TX_M3 / SPI3_MISO_M0 / SPDIF_RX1_M1 / UART3_CTSN_M0 / GPIO3_A2_d  | <div className='green'>21</div>  | <div className='green'>22</div> | SARADC_VIN4 |  - |
| 96 |  I2C7_SCL_M1 / SPI3_CLK_M0 / UART3_TX_M0 / GPIO3_A0_d  | <div className='green'>23</div>  | <div className='green'>24</div> | GPIO3_A3_d / CAN1_RX_M3 / SPI3_CSN0_M0  / UART3_RTSN_M0 / SPDIF_TX1_M1 | 99|
|- |  GND | <div className='black'>25</div>  | <div className='green'>26</div> | - | - |
|  111 |  I2C4_SDA_M3 / UART2_RX_M2 / GPIO3_B7_d |  <div className='green'>27</div>  | <div className='green'>28</div> | GPIO2_D6_d / PWM2_CH6_M2 / SAI3_MCLK_M2  | 94 |
|112| I2C4_SCL_M3 / UART2_TX_M2 / GPIO3_C0_d  | <div className='green'>29</div>  | <div className='black'>30</div> |    GND     |      -     |
|126|   SPI3_MOSI_M1 / PWM2_CH6_M3 / GPIO3_D6_d| <div className='green'>31</div>  | <div className='green'>32</div> | -  | -  |
| -  | - | <div className='green'>33</div>  | <div className='black'>34</div> |    GND     |  -    |
| -  | -   | <div className='green'>35</div>  | <div className='green'>36</div> |  - |   - |
| - | - | <div className='green'>37</div> | <div className='green'>38</div> |  -    |   -   |
| -|  GND | <div className='black'>39</div>  | <div className='green'>40</div> | -   |     -     |

</div>
</details>

:::note
 Compartilhado 40 pinos e sinal de ventilador
Fixar 28 ações `PWM2_CH6_M2 / SAI3_MCLK_M2` com controle de ventilador; estas não podem ser configuradas como duas funções independentes simultaneamente. Um `-` na tabela indica uma função não exposta nesta operadora e não deve ser tratada como um GPIO disponível. O pino 22 é uma entrada ADC, não um GPIO digital de uso geral.

:::


<details>
    <summary>
        FAN
    </summary>
0.8mm conector (CN32)

|Fixar |Tarefa |   Descrição |
 :--------: | :---------: | :--------: | 
|1    | VCC_5V0 | 5V Saída de energia |
|2    | GND | GND |
|3    | Retorno do ventilador comutado | Conectado ao coletor Q45 e controlado por Q45/Q46; não é uma saída PWM de nível lógico direto |
</details>

<details>
    <summary>
        HPOUT
    </summary>
0.8mm conector (CN3)

|Fixar        | Tarefa  | Descrição|
 :--------: | :---------: | :--------: | 
|1          | AOR         | canal certo      |
|2          | AOL         | canal esquerdo      |
|3          | GND         | GND          |
</details>

<details>
    <summary>
        VRTC
    </summary>

0.8mm conector (J27)

|Fixar        | Tarefa  | Descrição|
 :--------: | :---------: | :--------: | 
|1          | +         | Pólo positivo      |
|2          | -         | Pólo negativo    |
</details>

<details>
    <summary>
        Entrada PoE (J5)
    </summary>

| Fixar  | Tarefa | Descrição |
| :--: | :--------: | :---------: |
|  1   |    VC1     |     TX1     |
|  2   |    VC2     |     RX1     |
|  3   |    VC3     |     TX2     |
|  4   |    VC4     |     RX2     |

</details>


<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Recursos {#resources}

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
            <h2>CM5 núcleo</h2>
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
            <h2>CM5uboot</h2>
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

### Imagem Oficial {#official-image}

ArmSoM fornece as seguintes imagens oficiais do sistema. Selecione a pasta do produto e a versão da imagem correspondentes no drive compartilhado. [Como fazer flash de imagem](/getting-start/flash-img)📤

#### Baixar {#download}

Os seguintes sistemas foram testados e verificados pelo oficial ArmSoM:

Endereço do disco de rede: 
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Link do Google Drive</span>
</a>

| logotipo  | Descrição  | Baixar|
|:--------: | :---------: | :--------:  | 
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 para CM5:** <br/>Debian 12 (Bookworm) imagens do sistema. Abra a pasta do produto correspondente na unidade compartilhada; as versões disponíveis e variantes de desktop estão listadas lá. | [Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
|![Android](/img/sige/android.png) | **Android14 para CM5:** <br/>Torne o seu dispositivo mais pessoal, protegido e acessível com a mais recente atualização do sistema operacional. Qualidade de foto aprimorada, novos temas e papéis de parede gerados por IA. Atualizações de privacidade para sua saúde, segurança e dados. E recursos de acessibilidade expandidos. |[Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS para CM5:** <br/>Ubuntu 22.04 Imagens do sistema LTS (Jammy Jellyfish). Selecione a imagem correspondente na pasta do produto no drive compartilhado. | [Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

### Sistema de Terceiros   {#third-party-system}

| logotipo  | Descrição  | Baixar|
|:--------: | :---------: | :--------:  | 
|![armbian-logo](/img/armbian-logo.png) | **Armbian para CM5 :** <br/>  Armbian é uma estrutura de construção de computação que permite aos usuários criar imagens prontas para uso com kernels funcionais em configurações variáveis de espaço de usuário para vários computadores de placa única. Ele fornece várias imagens pré-construídas para algumas placas suportadas. Geralmente são com sabor Debian ou Ubuntu. |**CM5-IO**:[imagem armiana](https://armbian.com/boards/armsom-cm5-io)   <br/>  **CM5-RPI-CM4-IO**:[imagem armiana](https://armbian.com/boards/armsom-cm5-rpi-cm4-io)   |
|![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4)          | **ubuntu-rockchip para CM5:** <br/> Este projeto visa fornecer uma experiência Ubuntu padrão para dispositivos Rockchip RK3588. Comece hoje mesmo com uma imagem de servidor ou desktop Ubuntu para um ambiente familiar. | [imagem ubuntu-rockchip](https://github.com/Joshua-Riek/ubuntu-rockchip/releases)      |
| ![Maskrom Studio](/img/maskrom-studio-logo.png) | **Windows on Arm para CM5-IO (UEFI da comunidade)** <br/> O Windows 11 23H2 inicia pela eMMC com [edk2-rk3576](https://github.com/gahingwoo/edk2-rk3576) 0.6.2 ou posterior. O [woa-rk3576](https://github.com/gahingwoo/woa-rk3576) a partir da versão 0.6.3 (WinPE) e o Maskrom Studio a partir da 0.2.6 aceitam 32, 64 e 128 GB. A instalação foi testada em um CM5-IO com o módulo de 32 GB. As configurações de 64 e 128 GB foram verificadas apenas em CI. Projeto da comunidade sem suporte da ArmSoM. [Instalação e suporte ao hardware](../Getting%20Started/16.windows-on-arm-cm5-io.md) | **CM5-IO** <br/> [Firmware UEFI](https://github.com/gahingwoo/edk2-rk3576/releases/latest) <br/> [Drivers do Windows](https://github.com/gahingwoo/woa-rk3576/releases/latest) <br/> [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases/latest) |

### Recursos de hardware  {#hardware-resources}

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>CM5 Recursos de hardware</span>
</a>
<br/>

[ArmSoM-CM5 tabela de pinos](https://docs.google.com/spreadsheets/d/1TFBTV2u73eYIFKA2MqlkeFjA-SvN_Uhu/edit?usp=drive_link&ouid=116290908759287485424&rtpof=true&sd=true) - mesa de pinos

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📦</i>
            </div>
            <div class="content">
                <h2>CM5</h2>
                <p>SCH,2D</p>
            </div>
        </div>
    </a>
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📗</i>
            </div>
            <div class="content">
                <h2>CM5-IO</h2>
                <p>SCH,PCB,2D,SMD</p>
            </div>
        </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Ficha técnica</h2>
            <p>IC, ficha técnica do conector</p>
        </div>
    </div>
</a>
</div>

<span id="cm5-io-doc-section-2" className="armsom-section-anchor" />

### CM5-IO Recursos {#cm5-io-resources}

#### Código-fonte do SDK {#cm5-io-sdk-source-code}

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

<a href="https://github.com/ArmSoM/rk3576-andriod-sdk" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Android14 SDK</h2>
            <p>Melhorado Rockchip Android</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/rockchip-kernel" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📗</i>
        </div>
        <div class="content">
            <h2>CM5 núcleo</h2>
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
            <h2>CM5uboot</h2>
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

#### Imagens Oficiais {#cm5-io-official-images}

ArmSoM fornece as seguintes imagens oficiais do sistema. Selecione a pasta do produto e a versão da imagem correspondentes no drive compartilhado. [Como fazer flash de imagem](/getting-start/flash-img)📤

##### Baixar {#cm5-io-download}

Os seguintes sistemas foram testados e verificados pelo oficial ArmSoM:

Endereço do disco de rede: 
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>Link do Google Drive</span>
</a>

| Logotipo | Descrição | Baixar |
|:----:|:-----------:|:--------:|
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 para CM5-IO:** <br/>Debian 12 (Bookworm) imagens do sistema. Abra a pasta do produto correspondente na unidade compartilhada; as versões disponíveis e variantes de desktop estão listadas lá. | [Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Ubuntu](/img/sige/ubuntu.png) | **Ubuntu 22.04 LTS para CM5-IO:** <br/>Ubuntu 22.04 Imagens do sistema LTS (Jammy Jellyfish). Selecione a imagem correspondente na pasta do produto no drive compartilhado. | [Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![Android](/img/sige/android.png) | **Android 14 para CM5:** <br/> A atualização mais recente do sistema operacional torna seu dispositivo mais personalizado, seguro e acessível. Oferece qualidade de foto aprimorada, novos temas e papéis de parede gerados por IA. As atualizações de privacidade protegem sua saúde, segurança e dados, ao mesmo tempo que expandem os recursos de acessibilidade. | [Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |

#### Imagens de terceiros {#cm5-io-third-party-images}

| Logotipo | Descrição | Baixar |
|:----:|:-----------:|:--------:|
| ![armbian-logo](/img/armbian-logo.png) | **Armbian para CM5:** <br/> Armbian é uma estrutura de construção que permite aos usuários criar imagens prontas para uso com um kernel funcional baseado em várias configurações de espaço de usuário para computadores de placa única. Ele fornece uma variedade de imagens pré-construídas para alguns SBCs suportados, normalmente baseados em Debian ou Ubuntu. | [Armbian Imagem](https://armbian.com/boards/armsom-cm5-io) |
| ![Joshua Riek](https://avatars.githubusercontent.com/u/10427125?v=4) | **Ubuntu-Rockchip para CM5:** <br/> Este projeto visa fornecer a experiência Ubuntu padrão para dispositivos Rockchip RK3588. Comece imediatamente escolhendo o servidor Ubuntu apropriado ou imagem de desktop e desfrute de um ambiente familiar. | [Ubuntu-Rockchip Imagem](https://github.com/Joshua-Riek/ubuntu-rockchip/releases) |
| ![Maskrom Studio](/img/maskrom-studio-logo.png) | **Windows on Arm para CM5-IO (UEFI da comunidade)** <br/> O Windows 11 23H2 inicia pela eMMC com [edk2-rk3576](https://github.com/gahingwoo/edk2-rk3576) 0.6.2 ou posterior. O [woa-rk3576](https://github.com/gahingwoo/woa-rk3576) a partir da versão 0.6.3 (WinPE) e o Maskrom Studio a partir da 0.2.6 aceitam 32, 64 e 128 GB. A instalação foi testada em um CM5-IO com o módulo de 32 GB. As configurações de 64 e 128 GB foram verificadas apenas em CI. Projeto da comunidade sem suporte da ArmSoM. [Instalação e suporte ao hardware](../Getting%20Started/16.windows-on-arm-cm5-io.md) | [Firmware UEFI](https://github.com/gahingwoo/edk2-rk3576/releases/latest) <br/> [Drivers do Windows](https://github.com/gahingwoo/woa-rk3576/releases/latest) <br/> [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases/latest) |

#### Recursos de hardware {#cm5-io-hardware-resources}

Obtenha esquemas, PCB, DXF e outras documentações de hardware para o kit de desenvolvimento cm5-io para iniciar seu desenvolvimento rapidamente.


<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="btn">
  <span>CM5 Recursos de hardware</span>
</a>
<br/>

[ArmSoM-CM5 tabela de pinos](https://docs.google.com/spreadsheets/d/1TFBTV2u73eYIFKA2MqlkeFjA-SvN_Uhu/edit?usp=drive_link&ouid=116290908759287485424&rtpof=true&sd=true) - mesa de pinos

<div class="cards">
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📦</i>
            </div>
            <div class="content">
                <h2>CM5</h2>
                <p>SCH,2D</p>
            </div>
        </div>
    </a>
    <a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📗</i>
            </div>
            <div class="content">
                <h2>CM5-IO</h2>
                <p>SCH,PCB,2D,SMD</p>
            </div>
        </div>
</a>
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📃</i>
        </div>
        <div class="content">
            <h2>Ficha técnica</h2>
            <p>IC, ficha técnica do conector</p>
        </div>
    </div>
</a>
</div>


<span id="product-manual" className="armsom-section-anchor" />

## CM5 Manual do usuário {#cm5-manual}

<span id="cm5-io-doc-section-3" className="armsom-section-anchor" />

### Primeiros passos {#cm5-io-getting-started}

:::tip

No texto a seguir, "CM5 Kit" refere-se a CM5 + CM5-IO.

:::

#### Preparação de ferramentas {#cm5-io-tools-preparation}

Prepare a fonte de alimentação do kit e escolha a memória eMMC integrada ou um cartão microSD para a inicialização. Os demais itens dependem do uso.

| Uso | O que preparar |
| --- | --- |
| Alimentar o kit | CM5 + CM5-IO V1.1 e uma fonte (12 V DC) com plugue cilíndrico com diâmetro externo de 5,5 mm, compatível com o pino central de 2,0 mm da entrada. |
| Gravar na memória eMMC integrada | Conecte a porta USB-C de CM5-IO ao computador com um cabo USB-C de dados. Mantenha a placa alimentada durante a gravação. |
| Inicializar pelo microSD | Um cartão microSD (TF) de pelo menos 8 GB, classe 10 ou superior, e um leitor de cartões. |
| Área de trabalho local | Monitor com HDMI, cabo de vídeo compatível, teclado e mouse. |
| Acesso remoto por SSH | Configure o nome da máquina, a conta de usuário, a rede e o SSH durante a instalação inicial. Para a conexão com fio, prepare um cabo Ethernet. |
| Câmera | Para OV13850 de quatro pistas, use [ArmSoM Camera Module 1](./armsom-camera-module1). Para IMX219 de duas pistas, use [Raspberry Pi Camera Module 2](https://www.raspberrypi.com/products/camera-module-v2/) ou [ArmSoM Camera Module 2](./armsom-camera-module2). |
| Tela MIPI | [Display 10 HD](./armsom-display-10-hd) |
| Periféricos opcionais | O cabo de áudio, a bateria RTC e a ventoinha usam conectores verticais independentes de 0,8 mm. Escolha os acessórios necessários. |

A ArmSoM testou estes cartões SanDisk: microSD de 32 GB para desenvolvimento, cartões de 32 GB para câmeras veiculares ou de vigilância para uso contínuo, 8 GB classe 10 e microSDXC de 128 GB classe 10 (48 MB/s).

#### Fonte de alimentação {#cm5-io-power-supply}

Conecte a fonte de 12 V CC ao conector cilíndrico de CM5-IO, com polo positivo no centro.

<span id="doc-section-6" className="armsom-section-anchor" />

#### Acessórios {#accessories}

Os acessórios oficiais projetados para ArmSoM-CM5-IO destinam-se a ajudá-lo a obter o desempenho ideal do seu computador.

<div class="cards cards--two-column">

<a href="./armsom-display-10-hd" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-display-10hd.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Tela-10-HD</h2>
        <p>Uma tela sensível ao toque de 10.1 polegadas, ideal para projetos interativos como sistemas de entretenimento e painéis de informações.</p>
    </div>
</div>
</a>

<a href="./armsom-camera-module1" class="card-link">
<div class="card">
    <div class="card-image">
        <img src={useBaseUrl('/img/accessories/armsom-camera-module1-real.png')} alt="Card Image"/>
    </div>
    <div class="card-content">
        <h2>Módulo de câmera 1</h2>
        <p>O módulo de câmera 1, compatível com o sensor OV13850, é um módulo de câmera de baixa potência.</p>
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

#### Opções de gravação {#cm5-io-choosing-a-flashing-method}

<FlashOptions model="cm5" />

## Testes de interfaces e desempenho {#interface-performance-tests}

<span id="cm5-io-doc-section-4" className="armsom-section-anchor" />

### Uso da interface {#cm5-io-interface-usage}

Se você estiver usando o Kit CM5 pela primeira vez, familiarize-se com o [interfaces de hardware](#cm5-io-hardware-interfaces) de cada produto, o que o ajudará a entender melhor o conteúdo a seguir.

#### Depurando porta serial {#cm5-io-debugging-serial-port}

Conecte o adaptador USB para TTL ao conector de 40 pinos da placa CM5-IO. Cruze TX e RX e conecte GND a GND.

<figure className="armsom-doc-figure" style={{maxWidth: '48rem'}}>

![Conexão da UART de depuração da placa CM5-IO. Ligue o pino 6 (GND) ao GND, o pino 8 (TX) ao RX e o pino 10 (RX) ao TX.](/img/cm/cm-io-debug-uart.svg)

<figcaption>Com o botão RESET à esquerda, a coluna da direita tem os pinos pares, começando pelo pino 2 no topo.</figcaption>
</figure>

#### Porta Ethernet {#cm5-io-ethernet-port}

1. Primeiro, insira uma extremidade do cabo Ethernet na porta Ethernet do Kit CM5 e conecte a outra extremidade ao roteador, garantindo que a rede esteja funcionando corretamente.
2. Após a inicialização do sistema, um endereço IP será atribuído automaticamente à placa Ethernet via DHCP, sem necessidade de configuração adicional.
3. Para visualizar o endereço IP no sistema Linux no Kit CM5, use o seguinte comando:

```
armsom@armsom:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host noprefixroute
       valid_lft forever preferred_lft forever
2: end0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether c6:9c:b0:7e:2b:1f brd ff:ff:ff:ff:ff:ff permaddr aa:a6:84:1b:0d:21
    inet 192.168.10.78/24 brd 192.168.10.255 scope global dynamic noprefixroute enP4p65s0
       valid_lft 86221sec preferred_lft 86221sec
    inet6 fe80::5bb0:d96f:926d:b334/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
3: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether cc:64:1a:33:b5:40 brd ff:ff:ff:ff:ff:ff
4: wlan1: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether ce:64:1a:33:b5:40 brd ff:ff:ff:ff:ff:ff
```

Após a inicialização do Kit CM5, existem três maneiras de verificar o endereço IP:

- Conecte um monitor HDMI, faça login no sistema e use o terminal para entrar no `ip a` comando para verificar o endereço IP.
- Conecte um [depurar porta serial](#cm5-io-debugging-serial-port) e use o terminal para entrar no `ip a` comando para verificar o endereço IP.
- Se você não possui uma porta serial de depuração ou um monitor HDMI, você também pode verificar o endereço IP da porta Ethernet do kit CM5 através da interface de gerenciamento do roteador. No entanto, às vezes o endereço IP pode não estar visível no roteador. Se o endereço IP não estiver visível, solucione o problema da seguinte forma:
    - Primeiro, verifique se o sistema Linux iniciou normalmente. Se a luz verde no Kit CM5 estiver constante, geralmente ele iniciou corretamente.
    - Verifique se o cabo Ethernet está conectado corretamente ou tente um cabo diferente.
    - Tente usar um roteador diferente, pois foram encontrados problemas em que os roteadores não conseguem atribuir endereços IP corretamente ou o endereço IP atribuído não aparece no roteador.
    - Se nenhum outro roteador estiver disponível, você precisará conectar um monitor HDMI ou usar uma porta serial de depuração para verificar o endereço IP.

:::tip

Observe que a atribuição automática de IP DHCP no Kit CM5 não requer nenhuma configuração.

:::

4. Use o `ping` ferramenta para verificar a conectividade da rede.

O comando para testar a conectividade de rede é mostrado abaixo. Você pode interromper o `ping` comando pressionando `Ctrl+C`.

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

#### Wi-Fi {#cm5-io-wifi}

O kit CM5 inclui um módulo Wi-Fi integrado, portanto, nenhum dispositivo de rede externo é necessário. Ele usa o [antena padrão da 4ª geração](https://www.armsom.org/product-page/sige7-metal-shell).

**Conecte-se ao Wi-Fi usando a imagem do servidor via linha de comando**

1. Primeiro, faça login no sistema Linux. Você pode fazer isso de três maneiras:
   - Se o Kit CM5 estiver conectado a um cabo de rede, você poderá fazer login remotamente via SSH.
   - Se o Kit CM5 estiver conectado a uma porta serial de depuração, você poderá usar um terminal serial para efetuar login.
   - Se o kit CM5 estiver conectado a um display HDMI, você poderá fazer login usando o terminal exibido na tela HDMI.

2. Use o `nmcli dev wifi` comando para procurar pontos de acesso WiFi próximos.

   ```bash
   # 1. Enable WiFi
   armsom@armsom:~$ nmcli r wifi on
   # 2. Scan for WiFi
   armsom@armsom:~$ nmcli dev wifi
   # 3. Connect to a WiFi network
   armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_password"
   ```

   ![Wi-Fi nmcli scan](/img/general-tutorial/wifi-nmcli-scan.png)

3. Use o `nmcli` comando para conectar-se à rede WiFi verificada:

   - Substituir `wifi_name` com o nome do ponto de acesso WiFi ao qual você deseja se conectar.
   - Substituir `wifi_password` com a senha desse ponto de acesso WiFi.

   ```bash
   armsom@armsom:~$ nmcli dev wifi connect "wifi_name" password "wifi_password"
   Device 'wlan0' successfully activated with "wlan0b6d10bba-e1d5-4b6d-a17f-7d5ab44bbb6f".
   ```

4. Use o `ip addr show wlan0` comando para visualizar o endereço IP da conexão WiFi.

   ```bash
   armsom@armsom:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86321sec preferred_lft 86321sec
       inet6 fe80::850d:3119:e0:afa3/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

5. Use o `ping` comando para testar a conectividade de rede via WiFi. Você pode interromper o comando ping usando `Ctrl+C`.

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

**Conecte-se ao Wi-Fi usando a imagem do servidor via interface gráfica**

1. Faça login no sistema Linux. Você pode fazer isso de três maneiras:
   - Se o Kit CM5 estiver conectado a um cabo de rede, você poderá fazer login remotamente via SSH.
   - Se o Kit CM5 estiver conectado a uma porta serial de depuração, você pode usar um terminal serial para fazer login (use MobaXterm, pois o Minicom não pode exibir a interface gráfica).
   - Se o kit CM5 estiver conectado a um display HDMI, você poderá fazer login usando o terminal exibido na tela HDMI.

2. Na linha de comando, digite o `nmtui` comando para abrir a interface de conexão WiFi.

   ![Wi-Fi nmtui](/img/general-tutorial/wifi-nmcli.png)

   ```bash
   armsom@armsom:~$ nmtui
   ```

3. Selecione "Ativar uma conexão" e pressione Enter.

   ![Wi-Fi nmtui connect](/img/general-tutorial/wifi-nmcli-connect.png)

4. Selecione o ponto de acesso Wi-Fi ao qual deseja se conectar e digite a senha. Uma vez conectado, um asterisco (*) aparecerá próximo à rede Wi-Fi conectada.

   ![Wi-Fi nmtui success](/img/general-tutorial/wifi-nmcli-success.png)

5. Use o `ip addr show wlan0` comando para visualizar o endereço IP da conexão WiFi.

   ```bash
   armsom@armsom:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86316sec preferred_lft 86316sec
       inet6 fe80::a422:3494:3147:92d/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

6. Use o `ping` comando para testar a conectividade da rede WiFi. Você pode interromper o comando ping usando `Ctrl+C`.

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

**Método de teste para imagem de desktop**

1. Clique no ícone de configuração de rede na área de trabalho (certifique-se de que o cabo de rede esteja desconectado ao testar o Wi-Fi).
2. Depois de se conectar com sucesso ao Wi-Fi, você pode abrir um navegador para verificar se consegue acessar a Internet.

   ![Wi-Fi desktop set](/img/general-tutorial/wifi-desktop-set.png)

**Configurações de rede**
**Configurações de rede**
<div class="cards">
<a href="./getting-start/startup/#3-login-method" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🎾</i>
        </div>
        <div class="content">
            <h2>Métodos de login</h2>
            <p>Acesso à porta serial, acesso SSH</p>
        </div>
    </div>
</a>
<a href="./getting-start/startup-network#56-static-network-configuration" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🌐</i>
        </div>
        <div class="content">
            <h2>Definir endereço IP estático</h2>
        </div>
    </div>
</a>
<a href="./getting-start/startup-network#57-create-wifi-hotspot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>Ponto de acesso Wi-Fi</h2>
        </div>
    </div>
</a>
</div>

#### Bluetooth {#cm5-io-bluetooth}

```bash
# 1. Activate Bluetooth
armsom@armsom:~$ sudo service bluetooth start
# 2. Enter bluetoothctl
armsom@armsom:~$ bluetoothctl
# 3. Enter the following commands to connect
[bluetooth]# power on
[bluetooth]# agent on
[bluetooth]# default-agent
[bluetooth]# scan on
[bluetooth]# pair yourDeviceMAC
```

#### HDMI {#cm5-io-hdmi}

O kit CM5 suporta HDMI até 4Kp120.

1. Use um cabo HDMI para conectar o kit CM5 a um monitor HDMI.
2. Após inicializar o sistema Linux, se o display HDMI tiver uma saída de imagem, isso indica que a interface HDMI está funcionando normalmente.

:::tip

Nota: Muitos laptops possuem uma porta HDMI, mas geralmente suporta apenas saída, não entrada HDMI. Isso significa que ele não pode exibir a saída HDMI de outros dispositivos na tela do laptop. Se você planeja conectar o HDMI da placa de desenvolvimento à porta HDMI de um laptop, primeiro confirme se o seu laptop suporta entrada HDMI. Se HDMI não exibir nada, verifique se o sistema que você está usando possui uma versão desktop, pois a versão do servidor exibirá apenas um terminal.

:::

##### HDMI para teste de exibição VGA {#cm5-io-hdmi-to-vga-display-test}

1. Você precisará dos seguintes acessórios:
   - HDMI para adaptador VGA
   - Um cabo VGA e um monitor que suporte entrada VGA

2. O teste de exibição de HDMI para VGA é mostrado abaixo:

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip

Ao usar HDMI para monitor VGA, não há necessidade de configurar nada no kit CM5 ou no sistema Linux. Contanto que a interface HDMI na placa de desenvolvimento seja exibida corretamente, ela deverá funcionar. Se você encontrar problemas, verifique o adaptador HDMI para VGA, cabo VGA e monitor.

:::

#### USB {#cm5-io-usb}

##### USB Teste de conexão de mouse ou teclado {#cm5-io-usb-mouse-or-keyboard-connection-test}

1. Insira um teclado USB na porta CM5 do Kit USB.
2. Conecte o kit CM5 a um display HDMI.
3. Se o mouse ou teclado puder operar o sistema normalmente, isso indica que a porta USB está funcionando corretamente (o mouse só pode ser usado em uma versão desktop do sistema).

##### USB Teste de conexão do dispositivo de armazenamento {#cm5-io-usb-storage-device-connection-test}

1. Insira uma unidade flash USB ou disco rígido externo USB na porta USB do kit CM5.
2. Execute o seguinte comando. Se você vir uma saída para `sdX`, indica que a unidade USB foi reconhecida com sucesso:

```bash
armsom@armsom:~$ cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0  122880000 sda
```

3. Use o `mount` comando para montar a unidade USB em `/mnt/`, e então você pode visualizar os arquivos na unidade USB:

```bash
armsom@armsom:~$ sudo mount /dev/sda1 /test/
```

4. Após a montagem, utilize o `df -h` comando para verificar a capacidade da unidade USB e o ponto de montagem:

```bash
armsom@armsom:~$ df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /test
```

##### USB Câmera {#cm5-io-usb-camera}

1. Prepare uma câmera USB que suporte o protocolo UVC e, em seguida, insira a câmera USB na porta USB do kit CM5.

2. Use `v4l2-ctl --list-devices` para identificar o nó de captura da câmera USB. Este exemplo usa `/dev/video40`.

```bash
armsom@armsom:~$ v4l2-ctl --list-devices
Logitech HD Webcam C93 (usb-xhci-hcd.5.auto-1):
        /dev/video40
        /dev/video41
        /dev/media4
```

3. Em uma sessão de desktop, você pode abrir a câmera USB diretamente com Cheese/guvcview. Consulte [ArmSoM Aplicativos de câmera](../Advanced%20Manual/2.armsom-camera.md) para ver as instruções.

![sige-usb-cam](/img/general-tutorial/sige-usb-cam.webp)

<div className="armsom-image-caption">sige-usb-cam</div>

Comando para tirar uma foto:

```bash
gst-launch-1.0 v4l2src device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw,format=NV12,width=1920,height=1080 ! jpegenc ! multifilesink location=/home/armsom/test.jpg;
```

Comando para gravar um vídeo:

```bash
gst-launch-1.0 v4l2src num-buffers=512 device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw, format=NV12, width=1920, height=1080, framerate=30/1 ! tee name=t ! queue ! mpph264enc ! queue ! h264parse ! mpegtsmux ! filesink location=/home/armsom/test.mp4
```

Verifique as resoluções e taxas de quadros MJPEG disponíveis no nó de captura.

```bash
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


#### M.2 Tecla M {#cm5-io-m2-key-m}

O Kit CM5 possui um conector M.2 Key M:

- Na parte traseira do produto, há um conector M.2 Key M. A placa inclui um orifício de montagem padrão M.2 2280 para implantar um SSD M.2 2280 NVMe.  
  **<font color='red'>Nota: Esta interface M.2 não suporta SSDs M.2 SATA.</font>**

```
armsom@armsom:~$ mkdir temp
armsom@armsom:~$ sudo mount /dev/nvme0n1 temp
```

#### Áudio {#cm5-io-audio}

Conecte os fones de ouvido à saída HPOUT da CM5-IO.

O sistema configura a placa de som analógica ao iniciar. Os comandos abaixo selecionam a placa pelo ID.

**Listar as placas de som**

```bash
aplay -l
arecord -l
```

Localize `rockchipes8388c` na lista de dispositivos de reprodução. O número da placa pode mudar após a reinicialização.

**Testar os canais esquerdo e direito**

O primeiro comando testa cada canal uma vez. O segundo reproduz uma amostra no canal direito. Você pode substituir o caminho pelo do seu arquivo WAV.

```bash
speaker-test -D plughw:CARD=rockchipes8388c,DEV=0 -c 2 -t wav -l 1
aplay -D plughw:CARD=rockchipes8388c,DEV=0 /usr/share/sounds/alsa/Front_Right.wav
```

**Gravar áudio**

:::tip Conexão do microfone

A placa tem dois pontos de teste para o microfone, `T34` e `T35`. Para gravar com o codec de áudio integrado, é preciso soldar um microfone diferencial externo a esses dois pontos. O conector de fones de ouvido serve apenas para reprodução.

:::

Fale ao microfone por cinco segundos.

```bash
arecord -D plughw:CARD=rockchipes8388c,DEV=0 -f S16_LE -r 48000 -c 2 -d 5 /tmp/mic.wav
```

**Reproduzir a gravação**

```bash
aplay -D plughw:CARD=rockchipes8388c,DEV=0 /tmp/mic.wav
```

#### FAN {#cm5-io-fan}

O kit CM5 vem com uma ventoinha 5V usando um conector 0.8mm.

O ventilador tem cinco estados padrão:

| Temperatura | Estado | PWM Velocidade |
| ----------- | ----- | --------- |
| Abaixo de 50°C   | 0     | 0         |
| 50°C-55°C    | 1     | 50        |
| 55°C-60°C    | 2     | 100       |
| 60°C-65°C    | 3     | 150       |
| 65°C-70°C    | 4     | 200       |
| Acima de 70°C   | 5     | 250       |

```bash
// Check the current speed 
armsom@armsom:~$ cat /sys/class/hwmon/hwmon9/pwm1
```

#### 40 PIN {#cm5-io-40-pin}

O kit CM5 fornece um conector 40-PIN GPIO, compatível com a maioria dos sensores do mercado.

#### RGB LED {#cm5-io-rgb-led}

O Kit CM5 possui um LED verde.

- **LED verde do usuário:** Por padrão, permanece aceso para indicar que o sistema está operando normalmente.

#### RTC {#cm5-io-rtc}

- O kit CM5 está equipado com um RTC IC **LK8563S**.
- Primeiro, insira a bateria RTC no conector de 2 pinos para alimentar o RTC IC.
- Nota: A bateria RTC deve permanecer no conector RTC e confirmar que o dispositivo RTC LK8563S foi criado.

```bash
armsom@armsom:~$ sudo dmesg | grep rtc
[    3.476710] rtc-hym8563 2-0051: rtc information is valid
[    3.488534] rtc-hym8563 2-0051: registered as rtc0
[    3.490109] rtc-hym8563 2-0051: setting system clock to 2024-06-16T09:45:52 UTC (1718531152)
```

- Localize rtc0 e use os seguintes comandos para definir a hora do sistema e sincronizá-la com rtc0.

```bash
armsom@armsom:~$ sudo hwclock -r
2023-11-03 10:32:40.461910+00:00
armsom@armsom:~$ date
Fri Nov 03 2023 10:33:12 UTC
armsom@armsom:~$ sudo hwclock -w
armsom@armsom:~$ sudo hwclock -r
armsom@armsom:~$ sudo poweroff
```

- Remova a bateria RTC, aguarde 10 minutos ou mais, reinsira a bateria RTC e ligue Sige7. Verifique se o RTC está sincronizado com o relógio do sistema.

```bash
armsom@armsom:~$ sudo hwclock -r
2023-11-03 10:35:40.461910+00:00
armsom@armsom:~$ date
Fri Nov 03 2023 10:36:01 UTC
```

#### MIPI-CSI {#cm5-io-mipi-csi}

| Porta | Módulo de câmera | Resolução e taxa de quadros do sensor |
| --- | --- | --- |
| MIPI-CSI0 (J25) | [Raspberry Pi Camera Module 2 (IMX219, 0x10)](#cm5-io-using-raspberry-pi-camera-module-2) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recorte)<br/>640×480 @ 30 fps |
| MIPI-CSI0 (J25) | [ArmSoM Camera Module 2 (IMX219, 0x1a)](#cm5-io-using-raspberry-pi-camera-module-2) | **3280×2464 @ 15 fps**<br/>1640×1232 @ 30 fps<br/>1920×1080 @ 30 fps (recorte)<br/>640×480 @ 30 fps |
| MIPI-CSI1 (J12) | [ArmSoM Camera Module 1 (OV13850)](#cm5-io-using-the-armsom-camera-module1) | **2112×1568 @ 30 fps**<br/>4224×3136 @ 7.5 fps |
| MIPI-CSI1 (J12) | [SC132GS (DC132, colorido)](#cm5-io-sc132gs) | 1080×1280 @ 15 / 25 / 30 / **60** / 120 fps |

:::caution Atenção

**Desligue a alimentação antes de conectar ou remover o cabo flat.** J25 e J12 podem ser usados ao mesmo tempo. Para J25, escolha o overlay de acordo com o endereço I²C real do módulo. Use `raspberrypi-camera-v2` para `0x10` e `armsom-camera-m2` para `0x1a`.

:::

<span id="cm5-io-enable-camera-configuration" className="armsom-section-anchor" />

**Ativar a câmera pela linha de comando (todos os sistemas)**

No arquivo de inicialização, remova o `#` do início da linha da porta e do módulo em uso. Comente as demais linhas de câmera dessa porta.

```bash
sudo nano /boot/uEnv/uEnvarmsom-cm5-io.txt
```

```ini
# MIPI-CSI0 (J25)
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-raspberry-cam-v2-imx219-cs0-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-armsom-cam-m2-imx219-cs0-overlay.dtbo

# MIPI-CSI1 (J12)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-armsom-cam-m1-ov13850-cs1-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-io-armsom-dc132-sc132gs-cs1-overlay.dtbo
```

**Menu gráfico · apenas no ArmSoM OS**

Execute `sudo armsom-overlay` em um terminal. Use ↑/↓ e a barra de espaço para desmarcar o módulo anterior e selecionar o novo na mesma porta. Pressione Esc, selecione **OK** em **Review** e pressione Enter. Consulte o [guia de overlays](/advanced-manual/overlay#menu-config).

- J25 · Raspberry Pi Camera Module 2 (`0x10`) → `raspberrypi-camera-v2 (imx219-cs0)`
- J25 · ArmSoM Camera Module 2 (`0x1a`) → `armsom-camera-m2 (imx219-cs0)`
- J12 · ArmSoM Camera Module 1 → `armsom-camera-m1 (ov13850-cs1)`
- J12 · SC132GS → `ArmSoM DC132 (SC132GS, J12 CSI1)`

Depois de salvar as alterações por qualquer um dos métodos, execute `sudo reboot`. Se o overlay não estiver disponível, atualize o kernel e os arquivos da árvore de dispositivos da placa.

<span id="cm5-io-basic-commands" className="armsom-section-anchor" />

<span id="camera-list" className="armsom-section-anchor" />

**Identificar câmeras e nós de vídeo**

```bash
armsom-camera list
```

Localize `/dev/videoN` pelo modelo e pelo conector e substitua o nó nos comandos abaixo. Com duas câmeras do mesmo modelo, use o ID ou o nó de vídeo de `list` no lugar do modelo.

<span id="cm5-io-install-gst-launch-10" className="armsom-section-anchor" />

<details>
<summary>Instalar as ferramentas de captura se necessário</summary>

Se o sistema não encontrar `gst-launch-1.0`, execute os comandos abaixo.

```bash
sudo apt-get update
sudo apt-get install gstreamer1.0*
```

</details>

As edições desktop e Server permitem tirar fotos e gravar vídeos. A prévia requer um desktop. Pressione `Ctrl+C` para sair. Interrompa todas as capturas antes de mudar de modo.

##### MIPI-CSI0 · J25 {#cm5-io-csi-imx219}

###### IMX219 · Raspberry Pi Camera Module 2 / ArmSoM Camera Module 2 {#cm5-io-using-raspberry-pi-camera-module-2}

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
| 1640×1232 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 1640x1232 --fps 30` |
| 640×480 @ 30 fps | `sudo armsom-camera set --camera imx219 --size 640x480 --fps 30` |

**Restaurar o modo padrão**

```bash
sudo armsom-camera reset --camera imx219
```

</details>

<figure className="armsom-doc-figure">

![CM5 IMX219 sample photo of a desk and a rubber duck](/img/cm/cm5-imx219-sample.webp)

<figcaption>armsom-camera-module-2</figcaption>
</figure>

##### MIPI-CSI1 · J12 {#cm5-io-csi-ov13850-sc132gs}

###### ArmSoM Camera Module 1 (OV13850) {#cm5-io-using-the-armsom-camera-module1}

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

###### SC132GS (DC132) {#cm5-io-sc132gs}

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

As cinco taxas usam o mesmo arquivo IQ do ISP39. Para 120 fps, o kernel e o overlay devem oferecer suporte a 300 e 600 MHz.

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

:::tip

No desktop do Debian 12, também é possível escolher a câmera e o modo no Cheese e no guvcview. Consulte [Aplicativos de câmera da ArmSoM](/advanced-manual/armsom-camera).

:::

#### MIPI DSI {#cm5-io-mipi-dsi}

O Kit CM5 suporta resoluções de até 2560×1600@60Hz.

1. Conecte o cabo plano conforme mostrado na imagem abaixo:

![cm5-io-display-10-hd](/img/cm/cm5-io-display-10-hd.png)

<div className="armsom-image-caption">cm5-io-display-10-hd</div>


2. Configurando uma tela LCD de 10.1 polegadas MIPI:

- A imagem Linux não habilita a configuração da tela LCD MIPI por padrão. Para usar a tela LCD MIPI, você precisa habilitá-la manualmente.

- Usar `nano` para abrir o `/boot/armbianEnv.txt` arquivo:

```bash
sudo nano /boot/armbianEnv.txt
```

- Encontre ou adicione a palavra-chave "overlays=" no arquivo.

```bash
// Choose one based on the product you have
overlays=armsom-cm5-io-display-10hd // cm5-kit
overlays=armsom-cm5-rpi-cm4-io-display // cm5-rpi-cm4-io
```

Teclas de atalho: Ctrl + S para salvar Ctrl + X para sair

```bash
// Remount the file system
armsom@armsom:~$ sudo mount -o remount
// or
armsom@armsom:~$ sync
```

Se você também precisar usar a funcionalidade de toque, precisará carregar o driver correspondente:

```bash
armsom@armsom:~$ sudo insmod /usr/lib/modules/6.1.75-vendor-rk35xx/kernel/drivers/input/touchscreen/gt9xx/goodix_gt9xx.ko
```

Reinicie o dispositivo para aplicar as configurações de sobreposições e ativar o suporte Display 10 HD.

## Certificados do produto {#cm5-certificates}

### CE / FCC / RoHS {#ce--fcc--rohs}

![Certificado CE, declaração de conformidade do fornecedor para a FCC e certificado RoHS do ArmSoM-CM5](/img/cm/cm5-ce-fcc-rohs.webp)

<div className="armsom-image-caption">cm5-ce-fcc-rohs</div>

<span id="doc-section-5" className="armsom-section-anchor" />

## Declaração de Fornecimento  {#supply-declaration}

ArmSoM-CM5 permanecerá em produção pelo menos até agosto 2034.

## Comprar amostras {#purchase-samples}

ArmSoM Site Oficial: [https://www.armsom.org/product-page/cm5](https://www.armsom.org/product-page/cm5)

ArmSoM Loja oficial do AliExpress: [https://aliexpress.com/item/3256807679122184.html](https://aliexpress.com/item/3256807679122184.html) 

ArmSoM Loja Oficial Taobao: [https://item.taobao.com/item.htm?id=842137173767](https://item.taobao.com/item.htm?id=842137173767)

Para OEM e ODM, entre em contato com: sales@armsom.org

<span id="cm5-io-doc-section-5" className="armsom-section-anchor" />

### CM5-IO · Compra de amostras {#cm5-io-purchase-samples}

ArmSoM Site Oficial: [https://www.armsom.org/product-page/cm5](https://www.armsom.org/product-page/cm5)

ArmSoM Loja oficial do AliExpress: [https://aliexpress.com/item/3256807679122184.html](https://aliexpress.com/item/3256807679122184.html) 

ArmSoM Loja Oficial Taobao: [https://item.taobao.com/item.htm?id=842137173767](https://item.taobao.com/item.htm?id=842137173767)

Para OEM e ODM, entre em contato com: sales@armsom.org

## O que os outros dizem sobre o CM5? {#what-do-others-say-about-the-cm5}

- [seu foss ArmSoM-CM5](https://itsfoss.com/armsom-cm5):ArmSoM CM5 Substituição poderosa para Raspberry Pi CM4
- [Tecnicamente inseguro](https://www.youtube.com/watch?v=pfsBDO3XehA&list=PLtGrcSFVfrfRbFqx8nbtYvVVwbHp_Nza4): ArmSoM CM5 &#124; Ele consegue vencer o Raspberry Pi CM5?
- [Platima Tinkers](https://www.youtube.com/watch?v=p55ehXBBLPE): ArmSoM CM5 Revisão: RK3576 Módulo de computação com REAL CM4 Compatibilidade
- [comparar](https://sbc.compare/83-armsom-cm5-8gb): CM5 Comparação de benchmark em sbc.compare

<span id="cm5-io-doc-section-6" className="armsom-section-anchor" />

### CM5-IO · O que os outros dizem sobre o CM5? {#cm5-io-what-do-others-say-about-the-cm5}

- [seu foss ArmSoM-CM5](https://itsfoss.com/armsom-cm5):ArmSoM CM5 Substituição poderosa para Raspberry Pi CM4
- [Tecnicamente inseguro](https://www.youtube.com/watch?v=pfsBDO3XehA&list=PLtGrcSFVfrfRbFqx8nbtYvVVwbHp_Nza4): ArmSoM CM5 &#124; Ele consegue vencer o Raspberry Pi CM5?

## Caso de uso {#use-case}

- [aprendizado de máquina de ponta](https://www.armsom.org/post/accelerating-conservation-science-with-armsom-cm5-som): aprendizado de máquina de ponta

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

### CM5-IO · Notas {#cm5-io-notes}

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
