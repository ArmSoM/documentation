---
title: "ArmSoM AIM3 | Documentação do módulo de computação RK3568B2"
image: /img/armsom-social-card.png
description: "ArmSoM-AIM3"
keywords: [armsom, armsom-aim3, RK3568  Development Boards, RK3568 Core borad, rockchip]
sidebar_label: "AIM3"
sidebar_position: 3
slug: /armsom-aim3
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import ProductIntro from '@site/src/components/ProductIntro';

<span id="aim3-product-overview" className="armsom-section-anchor" />

<ProductIntro model="aim3" title="AIM3 Visão geral do produto" />

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Visão geral {#overview}
ArmSoM-AIM3 é um System-on-Chip (SoC) de uso geral de médio a alto padrão com alto desempenho e baixo consumo de energia. Construído com base na tecnologia de processo 22nm, integra:
- CPU ARM Cortex-A55 de quatro núcleos @ 2GHz
- GPU ARM Mali G52
- NPU suportando INT8/INT16/FP16/BFP16 com poder de computação 1 TOPS@INT8
- Unidade de processamento de vídeo avançada com suporte:
  - 4Kp60 H.265/VP9 decodificação
  - Codificação 1080p60 H.264

### Especificações principais {#key-specifications}
- **SOC**: Rockchip RK3568
- **Memória**: 2/4/8GB LPDDR4x
- **Armazenamento**: 8/16/32/64GB eMMC
- **Tensão de entrada do módulo**: 4.0V recomendados; não ultrapassar 5.5V. Corrente de pico de entrada: 3A.
- **Temperatura operacional**: 0℃ ~ 60℃
- **Dimensões**: 92×62×14.6mm
- **Suporte de sistema operacional**:
  - Oficial: Android 12, Debian 11, Buildroot
  - Comunidade: Armbian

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

<span id="product-manual" className="armsom-section-anchor" />

## Manual do usuário {#getting-started}
<a href="./armsom-aim7#aim-io-user-manual" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📝</i>
        </div>
        <div class="content">
            <h2>Manual do usuário AIM-IO</h2>
            <p>Guia de início rápido para AIM-IO</p>
        </div>
    </div>
</a>

<span id="doc-section-3" className="armsom-section-anchor" />

<span id="product-hardware" className="armsom-section-anchor" />

## Especificações de hardware {#hardware-specifications}

### Layout da interface {#interface-layout}
![ArmSoM-AIM3-a](/img/aim/aim3-a.png)

<div className="armsom-image-caption">ArmSoM-AIM3-a</div>

![ArmSoM-AIM3-b](/img/aim/aim3-b.png)

<div className="armsom-image-caption">ArmSoM-AIM3-b</div>


:::tip

Todos os pinos GPIO mantêm compatibilidade com placas de desenvolvimento NVIDIA Jetson TX2 e Nano, com formato idêntico.

:::

### Diagrama de blocos {#block-diagram}

<details>
    <summary>Rockchip RK3568B2 (SoC)</summary>

![Rockchip RK3568B2](/img/sige/rk3568b2.png)

</details>

### Especificações detalhadas {#detailed-specifications}
<details>
    <summary>Especificações completas de hardware</summary>

<table>
    <thead>
        <tr>
            <th>Categoria</th>
            <th>Recursos</th>
      </tr>
    </thead>
    <tbody align="left">
        <tr>
            <th>Exibição</th>
            <td><li>1× HDMI interface</li><li>1× interface eDP, exposta separadamente de HDMI</li><li>1× 4-lane MIPI Interface DSI; a transportadora deve encaminhar as faixas necessárias</li></td>
        </tr>
        <tr>
            <th>Câmera</th>
            <td><li>2x 2-pista MIPI CSI (2.5Gbps por pista)</li></td>
        </tr>
        <tr>
            <th>Rede</th>
            <td>
              <li>1x GMAC com interface RGMII/RMII</li>
              <li>Suporte 10/100/1000Mbps</li>
            </td>
        </tr>
        <tr>
            <th>alta velocidade</th>
            <th><li>1x PCIe 2.0</li>
            <li>1x PCIe 3.0x2</li>
            <li>1x SATA</li>
            </th>
        </tr>
        <tr>
            <th>USB</th>
            <td><li>1x USB 3.0 (Geração 1)</li><li>3x USB 2.0</li></td>
        </tr>
        <tr>
            <th>I/O</th>
            <td><li>Depurar UART x1, UART+FC x2</li>
                <li>SPI x2, I2C x4 (1.8V/3.3V)</li>
                <li>CAN x1, I2S x2</li>
                <li>SD 4.0/SDIO 3.0</li>
                <li>PWM x4, GPIOs</li></td>
        </tr>
    </tbody>
</table>
</details>

<span id="doc-section-4" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Recursos de Desenvolvimento {#development-resources}

### Fontes SDK {#sdk-sources}

<div class="cards">
<a href="https://github.com/armbian/build" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>Armbian</h2>
            <p>Ambiente de compilação do Armbian Linux</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/rockchip-kernel" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>AIM3 Linux</h2>
            <p>Kernel Linux para Rockchip</p>
        </div>
    </div>
</a>

<a href="https://github.com/ArmSoM/u-boot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📚</i>
        </div>
        <div class="content">
            <h2>AIM3 U-Boot</h2>
            <p>Código-fonte do carregador de inicialização</p>
        </div>
    </div>
</a>

<a href="./advanced-manual/rknn-llm" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>RKNN-LLM</h2>
            <p>Executar modelos de IA no Rockchip</p>
        </div>
    </div>
</a>
</div>

### Imagens Oficiais {#official-images}
ArmSoM fornece as seguintes imagens oficiais do sistema. Selecione a pasta do produto e a versão da imagem correspondentes no drive compartilhado.

| OS | Descrição | Baixar |
|:---:|:---|:---:|
| ![Debian 12](/img/sige/debian12-1.png) | **Debian 12 para AIM3:** <br/>Debian 12 (Bookworm) imagens do sistema. Abra a pasta do produto correspondente na unidade compartilhada; as versões disponíveis e variantes de desktop estão listadas lá. | [Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56) |
| ![android](/img/sige/android.png) | **Android 12 para AIM3:**  Controles de privacidade aprimorados e recursos alimentados por IA | Em breve |

[Gravar uma imagem do sistema](./getting-start/flash-img)

### Imagens da comunidade {#community-images}
| OS | Descrição | Baixar |
|:---:|:---|:---:|
| ![armbian](/img/armbian-logo.png) | **Armbian para AIM3:**  Construções Linux personalizáveis para SBCs | [Armbian Imagem](https://armbian.com/boards?vendor=armsom) |

### Recursos de hardware {#hardware-resources}

Abra a pasta AIM3 no Google Drive.

<div class="cards">
<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📦</i>
        </div>
        <div class="content">
            <h2>AIM3 · Esquemas elétricos</h2>
        </div>
    </div>
</a>

<a href="https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📐</i>
        </div>
        <div class="content">
            <h2>AIM3 · Desenhos 2D</h2>
        </div>
    </div>
</a>
</div>

<span id="doc-section-5" className="armsom-section-anchor" />

## Certificações {#certifications}
- Compatível com CE/FCC/RoHS

<span id="doc-section-6" className="armsom-section-anchor" />

## Disponibilidade {#availability}
ArmSoM-AIM3 permanecerá em produção pelo menos até agosto 2034.

## Compras {#purchasing}
- Loja oficial: 
- Consultas OEM: sales@armsom.org

## Notas importantes {#important-notes}
:::caution [Proteção ESD]
1. Sempre use pulseiras antiestáticas ao manusear
2. Armazene em sacos antiestáticos quando não estiver em uso
3. Evite contato direto com componentes IC

:::

:::danger
perigo [Gestão Térmica]
- A temperatura da superfície do chip pode exceder 60°C sem resfriamento
- Usar oficial [kits de resfriamento](./sige-active-cooling-kit) ou soluções de terceiros
- Garanta ventilação adequada durante a operação

:::
