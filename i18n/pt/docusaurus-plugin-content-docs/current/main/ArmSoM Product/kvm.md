---
title: "ArmSoMKVM | Documentação da plataforma de desenvolvimento remoto KVM"
description: "ArmSoM-KVM KVM sobre IP Design de gateway de controle industrial com Rockchip RK3568. ArmSoM-KVM é um dispositivo IP KVM projetado para monitoramento e controle remoto de dispositivos industriais. Ele pode conectar o vídeo, o mouse e o teclado do computador de controle industrial da máquina da linha de produção ao console remoto através de uma rede para realizar o gerenciamento remoto da máquina. O dispositivo também fornece uma porta para conexão ao console local. Suporta gerenciamento local de máquinas."
keywords: [ArmSoM, armsom-kvm, PIKVM, Rockchip, RK3568]
sidebar_label: "KVM"
sidebar_position: 11
slug: /armsom-kvm
image: /img/link/armsom-kvm-interface.jpg
toc_collapsible: true
toc_min_heading_level: 2
toc_max_heading_level: 4
hide_title: true
---

import ProductIntro from '@site/src/components/ProductIntro';
import ProductAccessories from '@site/src/components/ProductAccessories';
import SdkSourceCards from '@site/src/components/SdkSourceCards';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

<ProductIntro model="kvm" title="Introdução do produto" />
Vamos conhecer o ArmSoM-KVM em 5 minutos.

<span id="doc-section-1" className="armsom-section-anchor" />

<span id="product-introduction" className="armsom-section-anchor" />

## Visão geral {#overview}
ArmSoM-KVM KVM sobre IP Design de gateway de controle industrial com Rockchip RK3568. ArmSoM-KVM é um dispositivo IP KVM projetado para monitoramento e controle remoto de dispositivos industriais. Ele pode conectar o vídeo, o mouse e o teclado do computador de controle industrial da máquina da linha de produção ao console remoto através de uma rede para realizar o gerenciamento remoto da máquina. O dispositivo também fornece uma porta para conexão ao console local. Suporta gerenciamento local de máquinas.

Para melhorar a disponibilidade da conexão, ArmSoM-KVM usa portas de rede duplas para garantir o uso eficaz do sistema. ArmSoM-KVM também fornece acesso sem fio opcional e suporta o mais recente protocolo de comunicação Wi-Fi 6.

ArmSoM-KVM suporta uma variedade de especificações de interface de vídeo, incluindo VGA, HDMI, DVI, DP e USB e interfaces tradicionais de mouse e teclado PS/2, que podem conectar facilmente vários tipos de estações de trabalho e computadores industriais, reduzir a necessidade de vários acessórios de conversão de protocolo periférico e cabos de conexão e reduzir a complexidade de instalação e manutenção. Torna o site mais limpo e ajuda a melhorar a estabilidade geral do sistema.

O ArmSoM-KVM fornece duas interfaces de comunicação serial RS-232 e duas RS-485. Com o suporte do protocolo de comunicação de interface, você pode controlar de forma flexível mais dispositivos externos através do dispositivo conectado à porta serial RS485/RS232. Além disso, o iKVM também fornece entrada digital 4 e interface de saída digital 1, que pode ser usada para acessar o circuito da lâmpada de três cores da máquina do produto para obter as informações de status da máquina simultaneamente; A interface do botão de controle de permissão de acesso (intertravamento) também está disponível, suportando permissões de controle remoto e próximo ao ativar ou desativar.

:::tip
 Direção da aplicação
- Fabricação Inteligente: Equipamento Inteligente, Fabricação Inteligente, Rendimento Inteligente
- Energia Inteligente: Gerenciamento de Ativos de Dados (DAM), Gerenciamento de Saúde de Equipamentos (EHM), Gerenciamento de Segurança Operacional

:::


<span id="doc-section-2" className="armsom-section-anchor" />

## Parâmetros principais {#key-parameters}

- Design compacto e leve para economizar espaço;
- suporta uma variedade de especificações de interface de vídeo, incluindo VGA, HDMI, DVI, DP, USB e interface tradicional de mouse e teclado PS/2, compatível com várias interfaces da máquina;
- Capacidade poderosa de codec de vídeo, suporte para ajuste dinâmico de taxa de bits, fortalece fps (quadros por segundo), fornece exibição de vídeo de alta qualidade, transmissão de vídeo mais suave;
- módulo de computação independente integrado, pode realizar alguns cálculos leves na borda, como detecção de borda, identificação de falhas, etc., expandir a aplicação de algoritmos inteligentes de IA;
- processador de aplicativos universal, pode ser equipado de forma flexível com outros aplicativos;
- Design de alta confiabilidade, suporte DDR e CPU Cache full link ECC;
- fornece interface RS-232 de alta velocidade e interface RS-485;
- O terminal de controle local suporta operação com teclado e mouse USB;
- dois adaptadores de rede 10/100/1000 Mbps integrados fornecem redundância de LAN ou operação de IP duplo
- suporta ambientes de servidor de múltiplas plataformas: dispositivos seriais Windows, Mac, Sun, Linux e VT100

<span id="doc-section-3" className="armsom-section-anchor" />

## Imagem do produto {#product-image}
![armsom-kvm-interface](/img/link/armsom-kvm-interface.jpg)

<div className="armsom-image-caption">interface armsom-kvm</div>


:::tip

Suporte de vídeo HDMI, VGA, DP e DVI, suporte para placas de expansão 4
![armsom-kvm-video-interface](/img/link/armsom-kvm-video-interface.png)

<div className="armsom-image-caption">armsom-kvm-interface de vídeo</div>

:::

<span id="product-hardware" className="armsom-section-anchor" />

### Especificações de hardware {#hardware-spec}

|Modelo|ArmSoM-KVM|
| :--------: | :----------:|
|SoC	|Rockchip RK3568 CPU ARM Cortex-A55 de quatro núcleos 2GHz |
|CPU	|Mali-G52 1-Core-2EE OpenGL ES3.2 Vu1kn 1.1 OpenCL 2.0 |
|RAM	|2G DDR4|
|Flash|16G eMMC flash|
|Porta KVM	|1*VÍDEO (HDMI/VGA/DVI/DP) 1*USB3.0 TipoA|
|Porta do controlador local|1*VÍDEO (HDMI/VGA/DVI/DP) 2*USB2.0 Tipo A 2*PS/2 |
|rede|2*giga porta RJ45|
|porta serial|2 * RS232, RS485|
|Mídia Virtual|1*USB3.0 Tipo A|
|Porta E/S digital |Entrada IO digital*4 saída IO digital*1|
|controle	|1*PS/2|
|DC |1*Slot DC|
|Rato/teclado|USB,PS/2|
|Sistema operacional |Debian10|
|Tamanho |16.00 x 12.50 x 3.15 cm|
|Peso |600g|
|Temperatura operacional	| 0℃ ~ 80℃|

### Topologia de interface {#interface-topology}
![armsom-kvm_5](/img/link/armsom-kvm_5.png)

<div className="armsom-image-caption">armsom-kvm_5</div>


### ArmSoM-Produto KVM {#armsom-kvm-product}

ArmSoM trabalha em estreita colaboração com a ikasinfo para fornecer soluções totais aos clientes. A IKASinfo é uma empresa nacional de alta tecnologia com sede em Chongqing, comprometida em impulsionar a indústria manufatureira em direção à Indústria 4.0. Com filiais nas principais cidades da China e no exterior, a IKAS desenvolveu tecnologias de ponta, incluindo algoritmos inteligentes de tomada de decisão baseados na tecnologia "ROPN + AI", que têm capacitado a indústria de semicondutores e gradualmente adotados em outros setores.

![armsom-kvm_1](/img/link/armsom-kvm_1.jpg)

<div className="armsom-image-caption">armsom-kvm_1</div>


### ArmSoM-Soluções totais KVM {#armsom-kvm-total-solutions}

![armsom-kvm_5](/img/link/armsom-kvm_2.png)

<div className="armsom-image-caption">armsom-kvm_5</div>


<span id="doc-section-4" className="armsom-section-anchor" />

### Cooperação {#cooperation}

1. Trabalhamos em estreita colaboração com a IKASinfo para fornecer soluções totais aos nossos clientes
2. Se você quiser fazer OEM e ODM, entre em contato com: sales@armsom.org


<span id="doc-section-5" className="armsom-section-anchor" />

<span id="product-resources" className="armsom-section-anchor" />

## Recursos {#resources}

### Código-fonte do SDK {#sdk-source-code}

<SdkSourceCards model="kvm" />

## Imagem do sistema {#system-image}

A equipe ArmSoM usa Debian bullseye como sistema operacional oficial.[Como fazer flash de imagem](/getting-start/flash-img)📤

### Imagem Oficial {#official-image}

#### Baixar {#download}

Os seguintes sistemas foram testados e verificados pelo oficial ArmSoM:

Endereço do disco de rede: [Pasta raiz do Google Drive](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56)

**alvo de debate**  

Localização do firmware: 3. Linux imagem/debian/ArmSoM-P2pro  


<span id="product-manual" className="armsom-section-anchor" />

## Manual do usuário {#user-manual}

Confira as [interfaces de hardware](#interface-topology) antes de conectar a placa.

[Inicialização](./getting-start/startup#doc-section-1) · [Login](./getting-start/startup#doc-section-3)

### Acessórios {#accessories}

<ProductAccessories model="kvm" />

<span id="doc-section-6" className="armsom-section-anchor" />

## Comprar amostras {#purchase-samples}

<PurchaseLinks product="kvm" />

Para consultas sobre OEM e ODM, escreva para [sales@armsom.org](mailto:sales@armsom.org).
