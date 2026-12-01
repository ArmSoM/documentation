---
description: "Documentação técnica oficial ArmSoM para uso de câmeras. Encontre especificações de produtos, etapas de configuração, orientações de uso e referências de desenvolvimento incorporadas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Camera Usage"]
image: /img/armsom-social-card.png
sidebar_label: "11. Uso da câmera"
slug: /interface-usage/camera
sidebar_position: 11
---

# 11. Uso da câmera {#11-camera-usage}

MIPI-CSI (Mobile Industry Processor Interface - Camera Serial Interface) é um padrão de interface de alta velocidade e baixo consumo de energia usado para conectar sensores e processadores de imagem, amplamente aplicado em dispositivos móveis, sistemas embarcados e outros dispositivos eletrônicos. MIPI-CSI fornece uma maneira rápida e eficiente de transmitir vídeo e imagens de alta resolução do módulo da câmera para o processador.

A interface MIPI-CSI consiste nos seguintes componentes:

- Linhas de dados (D0, D1, D2, etc.): Essas linhas de dados são usadas para transmitir dados de imagem da câmera para o processador.
- Linha do relógio (CLK): A linha do relógio fornece sinais de sincronização entre a câmera e o processador.
- Receptor MIPI-CSI (Receptor CSI): Localizado no processador, o receptor recebe dados MIPI e sinais de clock.
- MIPI-Transmissor CSI (Transmissor CSI): Localizado na câmera, o transmissor envia dados de imagem para o processador.
- Os padrões MIPI-CSI suportam diferentes taxas de dados, dependendo da implementação específica (como MIPI-CSI2 ou MIPI-CSI3).

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">11.1 Exemplo de uso de câmera</a><a href="#doc-section-2">11.2 RK3588 Diagrama de blocos do caminho de hardware</a><a href="#doc-section-3">11.3 RK3588 Caminho da câmera:</a><a href="#doc-section-4">11.4 Análise de links:</a><a href="#doc-section-5">11.5 Verifique as informações da câmera</a><a href="#doc-section-6">11.6 Visualização da câmera</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 11.1 Exemplo de uso de câmera {#111-camera-usage-example}

### 11.1.1 Pinos da câmera {#1111-camera-pins}

Os produtos ArmSoM com suporte MIPI-CSI são compatíveis com o [ArmSoM módulo de câmera1](./armsom-camera-module1).

Em produtos ArmSoM, o pino MIPI-CSI 1 se conecta ao pino 1 do módulo da câmera.

![cm5-camera](/img/general-tutorial/interface-usage/cm5-camera.png)

<div className="armsom-image-caption">câmera cm5</div>


### 11.1.2 Habilitando interface de comunicação da câmera {#1112-enabling-camera-communication-interface}

No sistema operacional Ubuntu/debian, o arquivo /boot/uEnv/uEnv. txt é usado para configurar parâmetros de inicialização do sistema e plug-ins da árvore de dispositivos. Você pode editar este arquivo para ativar ou desativar as sobreposições de árvore de dispositivos MIPI-CSI.

Para verificar ou ativar sobreposições de árvore de dispositivos relacionadas a MIPI-CSI, siga estas etapas:

- **Exibir configuração de sobreposição de árvore de dispositivos**

Abrir arquivo: Abra o arquivo/boot/uEnv/uEnv. txt através do terminal, por exemplo:

```bash
root@armsom:/home/armsom# sudo vi /boot/uEnv/uEnv.txt
```

Aqui está um exemplo de ativação de armsom-sige5-camera-ov13850-cs0. Para abrir armsom-sige5-camera-ov13850-cs0, use o seguinte:

```
# CAM0
dtoverlay=/dtb/overlay/rk3576-armsom-sige5-camera-ov13850-cs0-overlay.dtbo
# CAM1
dtoverlay=/dtb/overlay/rk3576-armsom-sige5-camera-ov13850-cs1-overlay.dtbo
```

Remova o `#` antes do dtoverlay, após a edição, salve o arquivo e saia do editor para reiniciar o sistema para que a configuração tenha efeito:

```bash
// Run sync first
armsom@armsom:/boot# sync
armsom@armsom:/boot# sudo reboot
```

:::tip
- **Q:** Se eu desligar o sistema diretamente, existe o risco de o arquivo não ser modificado ou de o sistema de sobreposição não iniciar?
- **A:** Ao desligar ou desligar forçadamente, existe a possibilidade de os arquivos não terem sido sincronizados da memória (RAM) para o armazenamento (por exemplo, disco rígido ou SSD). O sistema operacional normalmente armazena dados na memória e os grava no disco periodicamente. Para evitar esse problema, é recomendável executar o `sync` comando antes de desligar para garantir que todos os dados sejam gravados no disco antes de desligar ou desligar.

:::

- **Verifique se ArmSoM Camera-Module1 está ativado**

Depois de ativar o `armsom-camera-module1` sobreposição da árvore de dispositivos e reinicialização da placa, assim que o módulo da câmera estiver conectado e ligado, você poderá verificar o log de inicialização.

```
armsom@armsom:~$ dmesg | grep ov13850
[    3.481341] platform csi2-dphy3: Fixed dependency cycle(s) with /i2c@2ac70000/ov13850_1@10
[    3.482159] platform csi2-dphy0: Fixed dependency cycle(s) with /i2c@2ac80000/ov13850@10
[    3.574146] ov13850 5-0010: driver version: 00.01.05
[    3.574179] ov13850 5-0010: Failed to get power-gpios, maybe no use
[    3.574217] ov13850 5-0010: Looking up avdd-supply from device tree
[    3.574225] ov13850 5-0010: Looking up avdd-supply property in node /i2c@2ac80000/ov13850@10 failed
[    3.574256] ov13850 5-0010: supply avdd not found, using dummy regulator
[    3.574332] ov13850 5-0010: Looking up dovdd-supply from device tree
[    3.574340] ov13850 5-0010: Looking up dovdd-supply property in node /i2c@2ac80000/ov13850@10 failed
[    3.574358] ov13850 5-0010: supply dovdd not found, using dummy regulator
[    3.574383] ov13850 5-0010: Looking up dvdd-supply from device tree
[    3.574390] ov13850 5-0010: Looking up dvdd-supply property in node /i2c@2ac80000/ov13850@10 failed
[    3.574407] ov13850 5-0010: supply dvdd not found, using dummy regulator
[    3.574433] ov13850 5-0010: could not get default pinstate
[    3.574438] ov13850 5-0010: could not get sleep pinstate
[    3.579394] ov13850 5-0010: Detected OV00d850 sensor, REVISION 0xb2
[    3.619842] ov13850 5-0010: Consider updating driver ov13850 to match on endpoints
[    3.619848] rockchip-csi2-dphy csi2-dphy0: dphy0 matches m00_b_ov13850 5-0010:bus type 5
```

<span id="doc-section-2" className="armsom-section-anchor" />

## 11.2 RK3588 Diagrama de blocos do caminho de hardware {#112-rk3588-hardware-path-block-diagram}

![rockchip-camera-hardware-phy](/img/general-tutorial/interface-usage/camera-hardware-phy.png)

<div className="armsom-image-caption">rockchip-câmera-hardware-phy</div>


- O RK3588 suporta módulos de hardware 2 ISP e cada dispositivo ISP pode virtualizar vários nós virtuais. O software lê os dados de imagem do DDR para cada caminho e os processa por meio do ISP. Para soluções multicâmeras, recomenda-se distribuir uniformemente o fluxo de dados entre os dois ISPs.

- Readback: refere-se aos dados coletados no DDR após passar pelo VICAP e, após o aplicativo obter os dados, o endereço do buffer é enviado ao ISP e, em seguida, o ISP obtém os dados da imagem do DDR.

<span id="doc-section-3" className="armsom-section-anchor" />

## 11.3 RK3588 Caminho da câmera: {#113-rk3588-camera-path}

**Suporte multisensor:**

- Um único ISP de hardware suporta até 4 caminhos multiplexados, e as resoluções suportadas para multiplexação de ISP são as seguintes:
- 2 caminhos multiplexados: resolução máxima 3840x2160, configuração DTS correspondente 2 rkisp_vir dispositivos.
- 3 ou 4 caminhos multiplexados: resolução máxima 2560x1536, configuração DTS correspondente 3 ou 4 rkisp_vir dispositivos.
- O hardware suporta a coleta de até 7 caminhos de sensores: 6 MIPI + 1 DVP, e o caminho do software para vários sensores é o seguinte:

**O diagrama a seguir mostra o link de conexão da câmera RK3588, que pode suportar até 7 câmeras.**
![rockchip-camera-entity](/img/general-tutorial/interface-usage/camera-entity.png)

<div className="armsom-image-caption">entidade-câmera-rockchip</div>


<span id="doc-section-4" className="armsom-section-anchor" />

## 11.4 Análise de links: {#114-link-analysis}

![rockchip-camera-entity-single](/img/general-tutorial/interface-usage/camera-entity-single.png)

<div className="armsom-image-caption">rockchip-camera-entity-single</div>


- Na figura: câmera mipi2 ---&gt; <font color="red" size="3">csi2_dphy1</font> ---> mipi2_csi2 ---> rkcif_mipi_lvds2--->rkcif_mipi_lvds2_sditf --->rkisp0_vir2

- Nó correspondente: imx415 ---&gt; <font color="red" size="3">csi2_dphy0</font> ---> mipi2_csi2 ---> rkcif_mipi_lvds2--->rkcif_mipi_lvds2_sditf --->rkisp0_vir2

- Relacionamento do link: sensor ---&gt; csi2 dphy ----&gt; mipi csi host ---&gt; vicap

- Análise de link sólido: sensor de câmera ---&gt; dphy ---&gt; mipi_csi2 módulo analisa protocolo mipi ---&gt; vicap <font color="red" size="3">(nó rkcif representa vicap)</font>

- Análise de link tracejado: vicap ---&gt; rkcif_mipi_lvds2_sditf ---&gt; isp

:::tip

O relacionamento de link entre cada nó vicap e o ISP é indicado pelo nó XXX_sditf que é virtualmente criado para corresponder a esse relacionamento.

:::


<span id="doc-section-5" className="armsom-section-anchor" />

## 11.5 Verifique as informações da câmera {#115-check-camera-information}

### 11.5.1 Verifique se a câmera está montada no barramento I2C {#1151-check-if-camera-is-mounted-on-the-i2c-bus}

```bash
root@armsom:/# i2cdetect -y 5
     0  1  2  3  4  5  6  7  8  9  a  b  c  d  e  f
00:                         -- -- -- -- -- -- -- --
10: UU -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
20: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
30: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
40: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
50: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
60: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
70: -- -- -- -- -- -- -- --
```

### 11.5.2 Verifique a topologia {#1152-check-topology}

```bash
root@armsom:/home/armsom# media-ctl -d /dev/media0 -p
```

### 11.5.3 Verifique arquivos no sistema de arquivos Sys {#1153-check-files-in-sys-filesystem}

O kernel atribui arquivos de descrição de informações do dispositivo para a câmera no `/sys/class/video4linux` diretório.

```bash
armsom@armsom:~$ grep ov13850 /sys/class/video4linux/v*/name
/sys/class/video4linux/v4l-subdev2/name:m00_b_ov13850 5-0010
```

Encontre o nó de vídeo correspondente da câmera:

```bash
armsom@armsom:~$ grep "" /sys/class/video4linux/v*/name | grep mainpath
/sys/class/video4linux/video22/name:rkisp_mainpath
/sys/class/video4linux/video31/name:rkisp_mainpath
```

No ArmSoM-Sige5, os nós de câmera dupla são: video22 e video31.

### 11.5.4 Encontre todos os dispositivos de câmera {#1154-find-all-camera-devices}


<details className="armsom-long-code"><summary>Expanda o código/comandos completos e a saída (original completo)</summary>

```bash
armsom@armsom:~$ v4l2-ctl --list-devices
rkisp-statistics (platform: rkisp):
        /dev/video29
        /dev/video30
        /dev/video38
        /dev/video39

rkcif-mipi-lvds2 (platform:rkcif):
        /dev/media0
        /dev/media1

rkcif (platform:rkcif-mipi-lvds2):
        /dev/video0
        /dev/video1
        /dev/video2
        /dev/video3
        /dev/video4
        /dev/video5
        /dev/video6
        /dev/video7
        /dev/video8
        /dev/video9
        /dev/video10

rkcif (platform:rkcif-mipi-lvds4):
        /dev/video11
        /dev/video12
        /dev/video13
        /dev/video14
        /dev/video15
        /dev/video16


        /dev/video17
        /dev/video18
        /dev/video19
        /dev/video20
        /dev/video21

rkisp_mainpath (platform:rkisp0-vir0):
        /dev/video22
        /dev/video23
        /dev/video24
        /dev/video25
        /dev/video26
        /dev/video27
        /dev/video28
        /dev/media2

rkisp_mainpath (platform:rkisp1-vir1):
        /dev/video31
        /dev/video32
        /dev/video33
        /dev/video34
        /dev/video35
        /dev/video36
        /dev/video37
        /dev/media3
```

</details>


Aqui, `/dev/video22` e `/dev/video31` são os dispositivos de câmera.

### 11.5.5 Verifique os formatos suportados para visualização {#1155-check-supported-formats-for-preview}

A seguir está o resultado da consulta da câmera ov13850 no nó video22:

```bash
root@armsom:/# v4l2-ctl -d /dev/video22 --list-formats-ext
ioctl: VIDIOC_ENUM_FMT
        Type: Video Capture Multiplanar

        [0]: 'UYVY' (UYVY 4:2:2)
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
        [1]: 'NV16' (Y/UV 4:2:2)
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
        [2]: 'NV61' (Y/VU 4:2:2)
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
        [3]: 'NV21' (Y/VU 4:2:0)
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
        [4]: 'NV12' (Y/UV 4:2:0)
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
        [5]: 'NM21' (Y/VU 4:2:0 (N-C))
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
        [6]: 'NM12' (Y/UV 4:2:0 (N-C))
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
```

### 11.5.6 V visualizar todas as informações do dispositivo {#1156-view-all-device-information}


<details className="armsom-long-code"><summary>Expanda o código/comandos completos e a saída (original completo)</summary>

```bash
root@armsom:/# v4l2-ctl --all --device /dev/video22
Driver Info:
        Driver name      : rkisp_v10
        Card type        : rkisp_mainpath
        Bus info         : platform:rkisp-vir1
        Driver version   : 2.9.0
        Capabilities     : 0x84201000
                Video Capture Multiplanar
                Streaming
                Extended Pix Format
                Device Capabilities
        Device Caps      : 0x04201000
                Video Capture Multiplanar
                Streaming
                Extended Pix Format
Media Driver Info:
        Driver name      : rkisp-vir1
        Model            : rkisp0
        Serial           :
        Bus info         : platform:rkisp-vir1
        Media version    : 6.1.99
        Hardware revision: 0x00000000 (0)
        Driver version   : 6.1.99
Interface Info:
        ID               : 0x03000007
        Type             : V4L Video
Entity Info:
        ID               : 0x00000006 (6)
        Name             : rkisp_mainpath
        Function         : V4L2 I/O
        Pad 0x01000009   : 0: Sink
          Link 0x0200000a: from remote pad 0x1000004 of entity 'rkisp-isp-subdev' (Unknown V4L2 Sub-Device): Data, Enabled
Priority: 2
Format Video Capture Multiplanar:
        Width/Height      : 2112/1568
        Pixel Format      : 'NV12' (Y/UV 4:2:0)
        Field             : None
        Number of planes  : 1
        Flags             :
        Colorspace        : Default
        Transfer Function : Default
        YCbCr/HSV Encoding: Default
        Quantization      : Full Range
        Plane 0           :
           Bytes per Line : 2112
           Size Image     : 4967424
Selection Video Capture: crop, Left 0, Top 0, Width 2112, Height 1568, Flags:
Selection Video Capture: crop_bounds, Left 0, Top 0, Width 2112, Height 1568, Flags:
Selection Video Output: crop, Left 0, Top 0, Width 2112, Height 1568, Flags:
Selection Video Output: crop_bounds, Left 0, Top 0, Width 2112, Height 1568, Flags:

Image Processing Controls

                     pixel_rate 0x009f0902 (int64)  : min=0 max=1000000000 step=1 default=1000000000 value=120000000 flags=read-only, volatile
```

</details>


### 11.5.7 Mudar para outras resoluções {#1157-switch-to-other-resolutions}

OV13850 suporta múltiplas resoluções de saída, o padrão é 2112/1568. Agora altere a resolução de saída para 4224x3136.
```
media-ctl -d /dev/media0 --set-v4l2 '"m00_b_ov13850 5-0010":0[fmt:SBGGR10_1X10/4224x3136]'
media-ctl -d /dev/media2 --set-v4l2 '"rkcif-mipi-lvds1":0[fmt:SBGGR10_1X10/4224x3136]'
```
Outras resoluções também podem ser definidas da mesma forma acima

### 11.5.8 Captura de câmera {#1158-camera-capture}
Em ArmSoM Sige7, o comando de visualização da Câmera é:

- Inicie o serviço RKAIQ 3A：

```bash
systemctl restart rkaiq_3A.service
```
- captura de tela:
```bash
v4l2-ctl -d /dev/video22 --set-fmt-video=width=2112,height=1568,pixelformat=NV12 --stream-mmap=3 --stream-skip=30 --stream-to=/mnt/output.yuv --stream-count=1 --stream-poll
```
Dessa forma, você pode usar o ISP para processar o arquivo yuv com bons resultados

![rockchip-camera-gts](/img/general-tutorial/interface-usage/camera-gts.png)

<div className="armsom-image-caption">câmera-rockchip-gts</div>


<span id="doc-section-6" className="armsom-section-anchor" />

## 11.6 Visualização da câmera {#116-preview-camera}
Os seguintes formatos de comando, resoluções e taxas de quadros podem ser modificados de acordo com as necessidades reais:
```bash
gst-launch-1.0 v4l2src device=/dev/video22 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videoconvert ! \
    autovideosink

gst-launch-1.0 v4l2src device=/dev/video31 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videoconvert ! \
    autovideosink
```

## 11.7 Desenvolvimento de aplicativos de câmera {#117-camera-application-development}

Os clientes podem desenvolver aplicativos relacionados a câmeras de acordo com suas necessidades. Abaixo está um exemplo de aplicativo de câmera dupla desenvolvido usando QT:

![rockchip-camera-two](/img/general-tutorial/interface-usage/camera-two.png)

<div className="armsom-image-caption">rockchip-câmera-dois</div>


:::tip

Atualmente, o sistema Armbian não suporta serviços 3A, portanto a correção do ISP para calibração de imagem da câmera não pode ser ativada. Os clientes que necessitam de funcionalidade de câmera podem usar o sistema Debian, que é oficialmente suportado por Rockchip. Se uma câmera não for suportada por Debian, os clientes podem entrar em contato com o suporte oficial de ArmSoM para obter assistência.

:::
