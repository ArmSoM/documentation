---
description: "Especificações, placas compatíveis, localização dos conectores CSI e instalação do cabo flexível para o módulo de câmara ArmSoM Camera Module 2 de 8 megapíxeis com Sony IMX219."
keywords: [ArmSoM, IMX219, camera module, MIPI CSI-2]
image: /img/accessories/camera-module2-views.webp
sidebar_label: "Módulo de câmera 2"
slug: /armsom-camera-module2
sidebar_position: 15.5
---

import useBaseUrl from '@docusaurus/useBaseUrl';
import PurchaseLinks from '@site/src/components/PurchaseLinks';

# ArmSoM Módulo de câmera 2 {#armsom-camera-module-2}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">Introdução do produto</a><a href="#specifications">Especificações</a><a href="#compatibility">Placas Compatíveis</a><a href="#installation">Conexão e uso</a><a href="#purchase-samples">Comprar amostras</a></nav>

## 1. Introdução do produto {#product-introduction}

ArmSoM Módulo de câmera 2 usa um sensor Sony IMX219 para capturar imagens estáticas em até 3280 × 2464 pixels. Um conector de fita de 15 pinos na parte traseira conecta o módulo à porta MIPI CSI-2 da placa para visualização ao vivo, fotografia com lapso de tempo e projetos de visão computacional. Procure `Cam Module 2` abaixo da lente.

<figure className="armsom-doc-figure" style={{maxWidth: 680}}>
  <img
    src={useBaseUrl('/img/accessories/camera-module2-views-680.webp')}
    srcSet={useBaseUrl('/img/accessories/camera-module2-views-680.webp') + ' 1x, ' + useBaseUrl('/img/accessories/camera-module2-views.webp') + ' 2x'}
    alt="ArmSoM Camera Module 2 showing the lens and board markings on the front and the ribbon connector on the back"
  />
  <figcaption>Lado da lente (esquerda) e lado do conector de fita (direita).</figcaption>
</figure>

## 2. Especificações {#specifications}

| Artigo | Especificação |
| --- | --- |
| Sensor de imagem | Sony IMX219, aproximadamente 8 megapixels |
| Resolução ativa | 3280 × 2464 pixels |
| Formato óptico/tamanho do pixel | 1/4 polegada / 1.12 µm × 1.12 µm |
| Distância focal/abertura | 3.04 mm / F2.0 |
| Campo de visão | 62.2° horizontal, 48.8° vertical |
| Interface do módulo | Conector de fita de 15 pinos, duas pistas MIPI CSI-2 |

As taxas de quadros disponíveis dependem da resolução e do driver da placa. Por exemplo, o driver CM7S IMX219 oferece 15 fps a 3280 × 2464 e 30 fps a 1920 × 1080. [Veja modos de captura CM7S](./advanced-manual/armsom-camera#prepare)

## 3. Placas Compatíveis {#compatibility}

O módulo funciona com placas ArmSoM equipadas com porta de câmera IMX219. A tabela lista os conectores identificados nos manuais da placa. Para um módulo de computação, selecione o soquete e o cabo plano para sua placa transportadora.

| Placa / placa de expansão | Conector IMX219 |
| --- | --- |
| [CM5 + CM5-IO](./armsom-cm5#cm5-io-mipi-csi) | MIPI-CSI0 (J25, 15 pinos) |
| CM5 + CM4 Nano B IO | CAM0 |
| [CM7S + CM7S-IO](./armsom-cm7s#312-mipi-csi) | CAM0 (J25, 2 pistas) |
| [AIM5 + AIM-IO](./armsom-aim5#aim-io-9-mipi-csi) | CAM0 (J13) ou CAM1 (J49) |
| [AIM7 + AIM-IO](./armsom-aim7#aim-io-9-mipi-csi) | CAM0 (J13) ou CAM1 (J49) |
| [Sige6](./armsom-sige6#313-mipi-csi) | MIPI-CSI0 (J12, frente) |
| [Sige7S](./armsom-sige7s#313-mipi-csi) | MIPI-CSI (J10, passo de 0,5 mm) |

## 4. Conexão e uso {#installation}

1. Com a placa desligada, conecte a fita entre o módulo da câmera e a porta da câmera da placa listada acima. Alinhe os contatos metálicos com os contatos em cada soquete e feche ambas as travas.
2. Ligue a placa e abra as configurações da câmera. Selecione **IMX219** para a porta que você conectou e habilite-a.

Em um CM5 com a placa base CM4 Nano B IO, execute `sudo armsom-overlay` e selecione a opção CAM0 correspondente ao endereço I²C do IMX219. Ao editar `/boot/uEnv/uEnvarmsom-cm5-cm4-nano-b-io.txt` manualmente, ative apenas uma das duas opções. O exemplo usa `0x1a`.

- Raspberry Pi Camera Module 2 → `raspberrypi-camera-v2 (IMX219, CAM0, 0x10)`
- ArmSoM Camera Module 2 → `armsom-camera-m2 (IMX219, CAM0, 0x1a)`

```ini
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-cm4-nano-b-io-raspberrypi-camera-v2-imx219-cs0-overlay.dtbo
dtoverlay=/dtb/overlay/rk3576-armsom-cm5-cm4-nano-b-io-armsom-camera-m2-imx219-cs0-overlay.dtbo
```

<figure className="armsom-doc-figure" style={{maxWidth: 500}}>
  <img
    src={useBaseUrl('/img/accessories/camera-module2-ribbon.webp')}
    srcSet={[
      useBaseUrl('/img/accessories/camera-module2-ribbon.webp') + ' 500w',
      useBaseUrl('/img/accessories/camera-module2-ribbon-1000.webp') + ' 1000w',
      useBaseUrl('/img/accessories/camera-module2-ribbon-full.webp') + ' 1086w',
    ].join(', ')}
    sizes="(max-width: 312px) calc(100vw - 2rem), 280px"
    style={{width: 280, maxHeight: 'none'}}
    loading="lazy"
    alt="The ribbon exits the lower edge of Camera Module 2 and folds back up on the right, exposing its metal contacts."
  />
  <figcaption>As tiras prateadas expostas na extremidade livre são os contatos da fita.</figcaption>
</figure>

## 5. Comprar amostras {#purchase-samples}

<PurchaseLinks product="camera-module2" />

Para consultas sobre OEM e ODM, escreva para [sales@armsom.org](mailto:sales@armsom.org).

Para amostras ou pedidos de volume, especifique **ArmSoM Módulo de câmera 2 (IMX219)** e o modelo da sua placa para que a equipe de vendas possa confirmar o cabo plano.
