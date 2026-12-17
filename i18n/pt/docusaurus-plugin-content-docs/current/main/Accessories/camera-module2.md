---
description: "Especificações, placas compatíveis, localização dos conectores CSI e instalação do cabo flexível para o módulo de câmara ArmSoM Camera Module 2 de 8 megapíxeis com Sony IMX219."
keywords: [ArmSoM, IMX219, camera module, MIPI CSI-2]
image: /img/accessories/camera-module2-views.webp
sidebar_label: "Módulo de câmera 2"
slug: /armsom-camera-module2
sidebar_position: 15.5
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM Módulo de câmera 2 {#armsom-camera-module-2}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">Introdução do produto</a><a href="#specifications">Especificações</a><a href="#compatibility">Placas Compatíveis</a><a href="#installation">Conexão e uso</a><a href="#rk3576-imx219">Modos de captura</a><a href="#purchase-samples">Comprar amostras</a></nav>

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

Escolha o conector da placa e da placa de expansão. O endereço I²C do módulo deve corresponder ao overlay da IMX219 disponível no SDK.

| Placa / placa de expansão | Conector IMX219 | I²C |
| --- | --- | --- |
| [CM5 + CM5-IO](./armsom-cm5#cm5-io-mipi-csi) | J25 (CAM0, 15 pinos) | `0x10` / `0x1a` |
| [CM5 + CM4 Nano B IO](#cm5-cm4-nano-b-io) | CAM0 | `0x10` / `0x1a` |
| [CM7S + CM7S-IO](./armsom-cm7s#312-mipi-csi) | J25 · CAM0 (duas pistas) | `0x10` / `0x1a` |
| [AIM5 + AIM-IO](./armsom-aim5#aim-io-9-mipi-csi) | CAM0 (J13) ou CAM1 (J49) | `0x10` / `0x1a` |
| [AIM7 + AIM-IO](./armsom-aim7#aim-io-9-mipi-csi) | CAM0 (J13) ou CAM1 (J49) | `0x10` / `0x1a` |
| [Sige6](./armsom-sige6#313-mipi-csi) | MIPI-CSI0 na frente do quadro | — |
| [Sige7S](./armsom-sige7s#313-mipi-csi) | J10 (MIPI-CSI, 0.5 mm pitch) | `0x10` / `0x1a` |

<details id="cm5-cm4-nano-b-io">
<summary>CM5 + CM4 Nano B IO · CAM0</summary>

Os dois overlays vêm desativados por padrão. Remova o `#` apenas do início da linha correspondente ao endereço I²C do módulo, salve o arquivo e reinicie a placa.

```bash
sudo nano /boot/uEnv/uEnvarmsom-cm5-cm4-nano-b-io.txt
```

```ini
# Raspberry Pi Camera Module 2 (IMX219, 0x10)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-cm4-nano-b-io-camera-imx219-cs0-overlay.dtbo
# ArmSoM Camera Module 2 (IMX219, 0x1a)
#dtoverlay=/dtb/overlay/rk3576-armsom-cm5-cm4-nano-b-io-armsom-cam-m2-imx219-cs0-overlay.dtbo
```

</details>

## 4. Conexão e uso {#installation}

1. Com a placa desligada, conecte a fita entre o módulo da câmera e a porta da câmera da placa listada acima. Alinhe os contatos metálicos com os contatos em cada soquete e feche ambas as travas.
2. Ligue a placa e abra o guia MIPI-CSI correspondente na tabela acima. Em placas Rockchip, ative apenas um overlay compatível por conector, salve e reinicie.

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

### RK3576 / RK3588 / RK3588S · Modos de captura {#rk3576-imx219}

Em CM5, AIM5, CM7S, AIM7 e SiGE7S, as imagens do Debian 12 e do Ubuntu 22.04 com `armsom-camera-mode` permitem alternar o modo nas edições desktop e Server. O modo padrão já permite capturar imagens. Encerre todas as prévias e gravações antes de mudar de modo.

| Resolução e taxa de quadros | Campo de visão | Comando para uma câmera |
| --- | --- | --- |
| **3280×2464 @ 15 fps** (padrão) | Completo | `sudo armsom-camera-mode 3280x2464` |
| 1640×1232 @ 30 fps | Completo | `sudo armsom-camera-mode 1640x1232` |
| 1920×1080 @ 30 fps | Recorte central | `sudo armsom-camera-mode 1920x1080` |
| 640×480 @ 30 fps | Recorte central | `sudo armsom-camera-mode 640x480` |

Ao usar duas IMX219 no AIM5 ou no AIM7, altere o modo das duas ao mesmo tempo, por exemplo com `sudo armsom-camera-mode --all 1640x1232`.

**Verificar o modo atual e o nó de saída do ISP**

```bash
armsom-camera-mode --camera imx219 status
```

Veja os exemplos de captura, gravação e prévia na área de trabalho para [CM5](/armsom-cm5#cm5-io-csi-imx219) · [AIM5](/armsom-aim5#aim-io-csi-imx219) · [CM7S](/armsom-cm7s#cm7s-io-csi-imx219) · [AIM7](/armsom-aim7#aim-io-csi-imx219) · [SiGE7S](/armsom-sige7s#sige7s-csi-imx219). No desktop do Debian 12, também é possível selecionar o modo no [aplicativo de câmera](/advanced-manual/armsom-camera#prepare).

## 5. Comprar amostras {#purchase-samples}

Para amostras ou pedidos de volume, especifique **ArmSoM Módulo de câmera 2 (IMX219)** e o modelo da sua placa para que a equipe de vendas possa confirmar o cabo plano. [Contato ArmSoM vendas](mailto:sales@armsom.org)
