---
description: "O módulo de câmera 3 da ArmSoM usa o sensor de obturador global SmartSens SC132GS. Consulte as especificações da lente, as placas compatíveis e como conectar o cabo flexível de 22 para 31 pinos."
keywords: [ArmSoM, SC132GS, DC132, obturador global, módulo de câmera, MIPI CSI-2]
image: /img/accessories/camera-module3-views.webp
sidebar_label: "Módulo de câmera 3"
slug: /armsom-camera-module3
sidebar_position: 15.75
---

import useBaseUrl from '@docusaurus/useBaseUrl';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

# ArmSoM Módulo de câmera 3 {#armsom-camera-module-3}

<nav className="armsom-doc-shortcuts" aria-label="Atalhos para as seções"><a href="#product-introduction">Introdução ao produto</a><a href="#specifications">Especificações</a><a href="#compatibility">Placas compatíveis</a><a href="#installation">Conexão do cabo flexível</a><a href="#resources">Downloads</a><a href="#purchase-samples">Comprar amostras</a></nav>

## 1. Introdução ao produto {#product-introduction}

O módulo de câmera 3 da ArmSoM usa o sensor de imagem SmartSens SC132GS com obturador global e resolução de 1080 × 1280 pixels. O obturador global expõe todos os pixels ao mesmo tempo, o que reduz a inclinação e a distorção na imagem de objetos que se movem em alta velocidade. O módulo permite ler códigos de barras em uma esteira, verificar a posição de peças ou acompanhar objetos em movimento.

<figure className="armsom-doc-figure" style={{maxWidth: 680}}>
  <img
    src={useBaseUrl('/img/accessories/camera-module3-views-680.webp')}
    srcSet={useBaseUrl('/img/accessories/camera-module3-views-680.webp') + ' 1x, ' + useBaseUrl('/img/accessories/camera-module3-views.webp') + ' 2x'}
    width="680" height="340" style={{height: 'auto'}}
    alt="Módulo de câmera 3 da ArmSoM com a lente e a inscrição Cam Module 3 na frente e o conector de 22 pinos no verso"
  />
  <figcaption>À esquerda, o lado da lente. À direita, o lado do conector do cabo flexível.</figcaption>
</figure>

## 2. Especificações {#specifications}

| Característica | Especificação |
| --- | --- |
| Sensor de imagem | SmartSens SC132GS, aproximadamente 1,3 megapixels, obturador global |
| Resolução | 1080 × 1280 pixels (largura × altura) |
| Formato óptico / tamanho do pixel | 1/4 de polegada / 2,7 µm × 2,7 µm |
| Distância focal / abertura | 4,81 mm / F1.8 |
| Campo de visão | 79° na horizontal, 61° na vertical, 100° na diagonal |
| Interface do módulo | MIPI CSI-2 de quatro pistas, conector para cabo flexível de 22 pinos com contatos inferiores, trava basculante e passo de 0,5 mm |
| Dimensões da placa | 25 mm × 25 mm |
| Furos de montagem | 4 furos de 2 mm de diâmetro, com 21 mm entre os centros tanto na horizontal quanto na vertical |

O SC132GS atinge até 120 fps no modo linear de 10 bits. Nas placas da tabela abaixo, a configuração padrão da versão colorida do DC132 é de **60 fps**.

## 3. Placas compatíveis {#compatibility}

Use o **cabo flexível FPC de 22 para 31 pinos** correspondente. Consulte a tabela para identificar o conector da câmera na placa de desenvolvimento ou na placa de expansão. Clique no nome da placa para ver um exemplo de captura com o SC132GS.

| Placa de desenvolvimento / placa de expansão | Conector para o SC132GS |
| --- | --- |
| [Sige5](./armsom-sige5#sige-manual-sc132gs) | CAM0 (J12) ou CAM1 (J25) |
| [Sige7](./armsom-sige7#sige-manual-sc132gs) | CAM0 (J12) ou CAM1 (J25) |
| [CM5 + CM5-IO](./armsom-cm5#cm5-io-sc132gs) | MIPI-CSI1 (J12) |
| [AIM5 + AIM-IO](./armsom-aim5#aim-io-sc132gs) | CAM2 (J12) ou CAM3 (J24) |
| [AIM7 + AIM-IO](./armsom-aim7#aim-io-sc132gs) | CAM2 (J12) ou CAM3 (J24) |
| [LM7 + W3](./armsom-w3#w3-sc132gs) | CAM0 (J12) |

Antes de usar o conector J12 da W3, acesse o link “LM7 + W3” na tabela para conferir os requisitos de conexão no manual da W3.

## 4. Conexão do cabo flexível {#installation}

1. **Desconecte a alimentação da placa** e abra a trava do conector no verso do módulo. Insira a **extremidade de 22 pinos (passo de 0,5 mm)** com os contatos metálicos voltados para a placa da câmera. Encaixe o cabo até o fim e feche a trava.
2. Insira a **extremidade de 31 pinos (passo de 0,3 mm)** no conector da placa indicado na tabela. Alinhe os contatos metálicos do cabo com os do conector. Verifique se o cabo está reto e sem dobras e feche a trava.

<figure className="armsom-doc-figure" style={{maxWidth: 380}}>
  <img
    src={useBaseUrl('/img/accessories/camera-module3-ribbon.webp')}
    srcSet={useBaseUrl('/img/accessories/camera-module3-ribbon.webp') + ' 500w, ' + useBaseUrl('/img/accessories/camera-module3-ribbon-full.webp') + ' 1086w'}
    sizes="(max-width: 412px) calc(100vw - 2rem), 380px"
    width="1086" height="1448" style={{width: '100%', height: 'auto', maxHeight: 'none'}}
    loading="lazy"
    alt="Frente e verso da câmera com o cabo flexível conectado. A imagem à esquerda mostra os 31 contatos metálicos na extremidade inferior. À direita, vê-se o conector de 22 pinos no verso do módulo."
  />
  <figcaption>Os contatos na parte inferior da imagem à esquerda se conectam à placa. A imagem à direita mostra a orientação do cabo ao encaixá-lo no módulo.</figcaption>
</figure>

## 5. Downloads {#resources}

Procure `SC132GS` ou `DC132` no [Google Drive da ArmSoM](https://drive.google.com/drive/folders/1x2KOX1F4-DVyyV_9qfdH28PWIORcWH56?usp=drive_link) para consultar a folha de dados do sensor, o desenho com as dimensões do módulo e o esquema elétrico do cabo flexível.

## 6. Comprar amostras {#purchase-samples}

<PurchaseLinks product="camera-module3" />

Para consultas sobre OEM e ODM, escreva para [sales@armsom.org](mailto:sales@armsom.org).

Para solicitar amostras ou fazer pedidos em grande quantidade, informe **ArmSoM Camera Module 3 (SC132GS)** e o modelo da placa de desenvolvimento ou de expansão. Assim, a equipe de vendas poderá confirmar qual cabo flexível você precisa usar.
