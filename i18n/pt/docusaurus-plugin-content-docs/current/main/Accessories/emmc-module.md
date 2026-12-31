---
description: "ArmSoM 64GB eMMC módulo para Sige7S: visão geral do produto, instalação, atualização de imagem, verificações de armazenamento e informações de compra."
keywords: [ArmSoM, Sige7S, RK3588S, eMMC, 64GB, storage module]
image: /img/accessories/armsom-emmc-module.png
sidebar_label: "eMMC Módulo"
sidebar_position: 20
slug: /armsom-emmc-module
---

import useBaseUrl from '@docusaurus/useBaseUrl';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

# ArmSoM eMMC Módulo {#armsom-emmc-module}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">Introdução do produto</a><a href="#specifications">Especificações</a><a href="#compatibility">Compatibilidade</a><a href="#installation-and-use">Instalação e uso</a><a href="#purchase-samples">Comprar amostras</a></nav>

## 1. Introdução do produto {#product-introduction}

O módulo ArmSoM eMMC fornece armazenamento removível do sistema para [Sige7S](./armsom-sige7s). Uma vez instalado e atualizado com uma imagem compatível, ele armazena o sistema operacional, aplicativos e dados do usuário. O módulo pode ser substituído separadamente da placa ao alterar o armazenamento ou preparar outro ambiente de sistema.

eMMC integra memória flash e um controlador de armazenamento em um único pacote. O sistema operacional acessa-o como um dispositivo de bloco; os aplicativos usam o sistema de arquivos montado sem gerenciar o flash diretamente.

<figure className="armsom-doc-figure">
  <a href="/img/accessories/armsom-emmc-module.png" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/armsom-emmc-module-optimized.webp')} alt="ArmSoM eMMC module: chip side on the left and connector side on the right" /></a>
  <figcaption>Lado do chip (esquerda) e lado do conector placa a placa (direita).</figcaption>
</figure>

<span id="doc-section-1" className="armsom-section-anchor" />

## 2. Especificações {#specifications}

| Artigo | Descrição |
| --- | --- |
| Marca | ArmSoM |
| Opção de produto | Módulo 64GB eMMC |
| Conexão | Conecta-se ao conector Sige7S eMMC; dois conectores placa a placa no módulo |
| Uso | Inicialização do sistema, instalação de aplicativos e armazenamento de dados |

:::tip
 Capacidade
64GB é a capacidade nominal da opção de produto vinculada. As ferramentas Linux podem exibir capacidade em GiB; o particionamento e a sobrecarga do sistema de arquivos também reduzem o espaço disponível para arquivos.

:::

<span id="doc-section-2" className="armsom-section-anchor" />

## 3. Compatibilidade {#compatibility}

- ArmSoM Sige7S (Rockchip RK3588S)
- Use uma imagem de sistema Sige7S, incluindo as imagens Debian 12 e Ubuntu 22.04 listadas no [documentação do conselho](./armsom-sige7s).

<span id="doc-section-3" className="armsom-section-anchor" />

## 4. Instalação e uso {#installation-and-use}

### 4.1 Instale o módulo {#install-the-module}

1. Desligue Sige7S, desconecte sua fonte de alimentação e desconecte os cabos conectados antes de instalar o módulo.
2. Localize o conector eMMC usando o [Sige7S layout de hardware](./armsom-sige7s#hardware-interface). Alinhe ambos os conectores na parte inferior do módulo com os conectores correspondentes na placa.
3. Pressione uniformemente sobre as áreas do conector até que o módulo esteja encaixado. Verifique se ambos os lados estão nivelados e totalmente encaixados antes de reconectar a alimentação.

:::warning
 Precauções de instalação
Não insira ou remova o módulo enquanto estiver ligado. Se os conectores não estiverem alinhados, verifique a orientação em vez de forçar o módulo no lugar. Use o módulo com a placa compatível especificada.

:::

### 4.2 Wgrave uma imagem do sistema {#write-a-system-image}

Prepare uma imagem do sistema Sige7S, um cabo de dados USB-A macho para macho, a fonte de alimentação da placa e as ferramentas de atualização Rockchip em um PC com Windows. Siga o ilustrado [Sige7S eMMC instruções intermitentes](./armsom-sige7s#emmc-flashing) para entrar no modo Maskrom ou Loader e escrever a imagem com RKDevTool.

O cabo USB-A conecta a porta flashing USB 3.0 designada da placa ao PC. A porta USB Tipo C fornece energia; consulte o guia da placa para obter as localizações dos pinos de seleção de modo e porta.

:::warning
 Faça backup antes de piscar
A gravação de uma imagem do sistema substitui os dados no armazenamento de destino. Faça backup dos arquivos existentes e use uma imagem destinada a Sige7S. Aguarde até que a ferramenta relate a conclusão antes de desconectar a alimentação ou o cabo de dados.

:::

Depois de piscar, desligue e desconecte a alimentação, remova qualquer cartão microSD inicializável e ligue para verificar a inicialização eMMC.

### 4.3 Verifique o armazenamento em Linux {#check-storage-in-linux}

Execute o seguinte no terminal da placa:

```bash
lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS
findmnt -no SOURCE /
df -h /
```

`lsblk` lista dispositivos de armazenamento e partições, `findmnt` mostra a origem do sistema de arquivos raiz e `df` informa seu espaço disponível. Combine a partição raiz com seu dispositivo pai em `lsblk` para verificar onde o sistema em execução está armazenado. A numeração dos dispositivos depende da imagem e do armazenamento conectado; não presuma que eMMC é sempre `mmcblk0`.

Se o módulo não for detectado, desligue e verifique primeiro ambos os conectores e, em seguida, confirme se a imagem corresponde a Sige7S. Para uma falha de inicialização, use o [porta serial de depuração da placa](./armsom-sige7s#debug-uart) para inspecionar o log de inicialização.

<span id="doc-section-4" className="armsom-section-anchor" />

## 5. Comprar amostras {#purchase-samples}

<PurchaseLinks product="emmc-module" />

Para consultas sobre OEM e ODM, escreva para [sales@armsom.org](mailto:sales@armsom.org).

Selecione **eMMC模块（64GB）** na página do produto. Se comprar um kit de placa, verifique se o módulo já está incluído antes de encomendá-lo separadamente. Para pedidos em grandes quantidades, também é possível usar o e-mail acima.
