--- 
keywords: [armsom, armsom-aim, som, maker kit, Rockchip]
sidebar_label: "Primeiros passos com a série AIM"
sidebar_position: 18
slug: /aim-family-started
---
description: "Documentação técnica oficial ArmSoM para o manual do usuário da família AIM. Encontre especificações do produto, etapas de configuração, orientações de uso e referências de desenvolvimento incorporadas."
imagem: /img/armsom-social-card.png
# Manual do usuário da família AIM  {#aim-family-user-manual}

Aqui está a tradução:

---

**Manual do usuário AIM:** Este manual ajuda os usuários a compreender o uso básico do kit de desenvolvimento AIM e os preparativos necessários. Comece a usar seu Módulo AI 🚀

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">Primeiros passos</a><a href="#doc-section-2">Uso da interface</a><a href="#doc-section-3">Gravação de imagem do sistema</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## Primeiros passos {#getting-started}

Antes de começar a usar o kit de desenvolvimento AIM, prepare os seguintes itens:

### Preparação de ferramentas {#tools-preparation}
* Fonte de alimentação
* Instalação do sistema (escolha uma)
  * Inicialização eMMC integrada
    * USB Cabo de dados Tipo C: Grave a imagem no kit de desenvolvimento AIM a partir da porta Tipo C. Você precisará de um cabo de dados Tipo C para conectar o kit de desenvolvimento AIM a um PC.
  * Inicialização do cartão MicroSD/TF
    * Cartão MicroSD/TF: Classe 10 ou superior, pelo menos 8GB SDHC e um leitor de cartão.
    * A seguir estão os cartões TF de alta velocidade testados e verificados pela equipe ArmSoM:
      * SanDisk 32GB TF (MicroSD) (recomendado para desenvolvedores)
      * SanDisk 32GB TF (MicroSD) Dashcam e cartão de vigilância de segurança (recomendado para operação de longo prazo)
      * SanDisk TF 8G Classe10 microSD 
      * SanDisk TF 128G Class10 microSD XC TF 128G 48MB/S

Você pode configurar o kit de desenvolvimento AIM como um computador desktop interativo ou um computador headless que só pode ser acessado pela rede. Para configurar o kit de desenvolvimento AIM como um computador headless, configure o nome do host, a conta do usuário, a conexão de rede e o SSH ao instalar o sistema operacional pela primeira vez. Se quiser usar o kit de desenvolvimento AIM diretamente, você precisará dos seguintes acessórios adicionais:

**Itens opcionais**
* Teclado e mouse
* HDMI monitor e HDMI cabo
* Monitor DP e cabo DP
* Cabo Ethernet
* Módulo de câmera
  * Recomenda-se usar o [módulo de câmera1](./armsom-camera-module1).
* Visor LCD
  * Recomenda-se usar o [Tela 10 HD](./armsom-display-10-hd).

### Fonte de alimentação {#power-supply}

A tabela abaixo mostra as especificações de energia necessárias para alimentar o kit de desenvolvimento AIM. Você pode usar qualquer fonte de alimentação de alta qualidade que forneça o modo de energia correto.

| Modelo        | Potência recomendada (tensão/corrente) | Modo de energia |
| ------------ | ----------------------------------- | ---------- |
| AIM7 + AIM-IO | 5V/3A, 9V/2A, 12V/2A, 15V/2A       | Adaptador CC, 2.5mm |
| AIM5 + AIM-IO | 5V/3A, 9V/2A, 12V/2A, 15V/2A       | Adaptador CC, 2.5mm |

<span id="doc-section-2" className="armsom-section-anchor" />

## Uso da interface {#interface-usage}

O kit de desenvolvimento AIM oferece suporte a várias imagens de sistema e você pode escolher a imagem apropriada para download de acordo com suas necessidades.

:::info
informações
Uma imagem do sistema inclui o kernel Linux, programas básicos, etc., que são essenciais para executar o kit de desenvolvimento AIM, portanto, é necessário instalar a imagem antes de executar o produto.

:::

### 1. Depurar porta serial {#1-debug-serial-port}

Conecte um adaptador serial USB para TTL da seguinte forma:

![armsom-aimio-debug](/img/aim/armsom-aimio-debug.png)

<div className="armsom-image-caption">armsom-aimio-debug</div>


| AIM-IO | Conexão | Adaptador serial |
| --- | --- | --- |
| **GND** (pino 11) | ---> | GND |
| **RX** (pino 3) | ---> | TX |
| **TX** (pino 4) | ---> | RX |

### 2. Ethernet {#2-ethernet}

1. Conecte uma extremidade de um cabo Ethernet à porta Ethernet ArmSoM-AIM e a outra a um roteador com uma conexão de rede funcionando.
2. Após a inicialização, o DHCP atribui automaticamente um endereço IP à interface Ethernet; nenhuma configuração adicional é necessária.
3. Use o seguinte comando no sistema ArmSoM-AIM Linux para visualizar o endereço IP:

```bash
root@armsom-aim7:/# ip a
```

Você pode encontrar o endereço IP conectando um display HDMI e executando `ip a`, usando o [depurar porta serial](#1-debug-serial-port)ou visualizando a página de administração do roteador. Se a placa não aparecer no roteador, verifique se Linux foi inicializado, verifique ou substitua o cabo Ethernet e tente outro roteador, se possível.

:::tip

A atribuição de endereço DHCP em ArmSoM-AIM não requer configuração adicional.

:::

Usar `ping` para verificar a conectividade da rede. Pressione <kbd>Ctrl</kbd>+<kbd>C</kbd> para pará-lo.

```bash
armsom@armsom-aim7:~$ ping www.baidu.com
```

### 3. HDMI {#3-hdmi}

| Modelo | AIM7 | AIM5 |
| --- | --- | --- |
| Resolução | 8Kp60 | 4Kp120 |

1. Conecte ArmSoM-AIM a um monitor HDMI com um cabo HDMI.
2. Após Linux iniciar, a saída de imagem no display confirma que HDMI está funcionando.

:::tip

A maioria das portas HDMI de laptop suporta apenas saída, não entrada HDMI. Antes de conectar a saída HDMI da placa a um laptop, confirme se o laptop suporta a entrada HDMI. Se nenhuma imagem for exibida, certifique-se de estar usando uma imagem de desktop; imagens de servidor fornecem apenas saída de terminal.

:::

### 4. Porta de exibição {#4-displayport}

| Modelo | AIM7 | AIM5 |
| --- | --- | --- |
| Resolução | 4Kp60 | 4Kp60 |

1. Conecte ArmSoM-AIM a um monitor DisplayPort com um cabo DP.
2. Após Linux iniciar, a saída de imagem no display confirma que a interface DP está funcionando.

### 5. USB {#5-usb}

| Modelo | AIM7 |
| --- | --- |
| USB | 1 × Tipo-C 2.0, 4 × USB 3.0 |

:::info
informações
Você pode conectar um hub USB para expandir o número de portas USB.

:::

#### Teste um mouse ou teclado USB {#test-a-usb-mouse-or-keyboard}

1. Conecte um teclado ou mouse USB a uma porta ArmSoM-AIM USB.
2. Conecte ArmSoM-AIM a um display HDMI.
3. Se você puder operar o sistema com teclado ou mouse, a porta USB está funcionando. Um mouse requer uma imagem da área de trabalho.

#### Teste um dispositivo de armazenamento USB {#test-a-usb-storage-device}

1. Conecte uma unidade flash USB ou disco USB externo a uma porta ArmSoM-AIM USB.
2. O comando a seguir deve exibir um `sdX` dispositivo quando a unidade é reconhecida:

```bash
armsom@armsom-aim7:/# cat /proc/partitions | grep "sd*"
```

3. Monte a unidade para visualizar seus arquivos:

```bash
armsom@armsom-aim7:/# sudo mount /dev/sda1 /test/
```

4. Usar `df -h` para verificar a capacidade e o ponto de montagem.

#### USB Câmera {#usb-camera}

1. Conecte uma câmera USB que suporte UVC a uma porta ArmSoM-AIM USB.
2. Usar `v4l2-ctl --list-devices` para identificar o nó do dispositivo da câmera, como `/dev/video0`.
3. Em uma sessão de desktop, você pode abrir a câmera USB diretamente com Cheese/guvcview. Consulte [ArmSoM Aplicativos de câmera](../Advanced%20Manual/2.armsom-camera.md) para ver as instruções.

![sige-usb-cam](/img/general-tutorial/sige-usb-cam.webp)

<div className="armsom-image-caption">sige-usb-cam</div>

Você também pode visualizar, capturar uma imagem ou gravar vídeo com o GStreamer:

```bash
gst-launch-1.0 v4l2src device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw,format=NV12,width=1920,height=1080 ! xvimagesink
```


<span id="doc-section-3" className="armsom-section-anchor" />

## Gravação de imagem do sistema {#system-image-burning}

### 1. Obtendo a imagem do sistema {#1-obtaining-the-system-image}

Visite a página de recursos do Baidu Cloud para obter a imagem do sistema: [Link da nuvem Baidu](https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms)

:::tip
1. A conta/senha padrão para a imagem oficial é armsom/armsom, root/root.
2. O sistema Debian é adaptado e compilado usando o SDK fornecido pela RK, tornando-o mais adequado para usuários com necessidades de ISP, GPU, codec e NPU. Ele pode ser gravado em eMMC usando RKDevTool ou em um cartão SD usando SDDiskTool.
3. Ubuntu, Armbian e OpenWrt são opções adicionais fornecidas por ArmSoM para entusiastas de código aberto.

:::

### 2. Gravando Sistemas Ubuntu, Armbian, OpenWrt {#2-burning-ubuntu-armbian-openwrt-systems}

#### 2.1. Gravando em microSD usando um leitor de cartão {#21-burning-to-microsd-using-a-card-reader}

**Gravando a imagem do sistema operacional em microSD via Etcher**

Este método é adequado para gravar o sistema em um cartão SD e está disponível nos sistemas operacionais Windows, macOS e Linux x64.

:::tip
 Preparação
    1. A microSD card
    2. An SD card reader
    3. Download the Ubuntu/Armbian/OpenWrt system image for the respective product.
    4. Insert the SD card into the SD card reader, then insert the SD card reader into the computer's USB port.
:::

**Gravando a imagem do sistema operacional em microSD via Etcher**

1. Baixe balenaEtcher do [Site oficial da Balena](https://etcher.balena.io/)e selecione o sistema host apropriado. A versão Linux está no formato AppImage.

2. Insira o cartão MicroSD no leitor de cartão MicroSD.

3. Abra a janela do Etcher, primeiro selecione “Flash do arquivo”, encontre o local onde você baixou a imagem e clique duas vezes para selecioná-la.

![balenaEtcher-flash-from-file](/img/tools/balenaEtcher-flash-from-file.png)

<div className="armsom-image-caption">balenaEtcher-flash-do-arquivo</div>


4. Em seguida, clique em “Selecionar destino” e escolha o cartão MicroSD que deseja gravar.
5. Clique em “Flash” e aguarde a conclusão do processo de gravação. Isso levará algum tempo.
6. Assim que a gravação for bem-sucedida, ela será exibida conforme mostrado abaixo:

![balenaEtcher-flash-success](/img/tools/balenaEtcher-flash-success.png)

<div className="armsom-image-caption">balenaEtcher-flash-sucesso</div>


:::tip
 Falha na gravação
    1. On Windows, burning the image requires running "as administrator," and some Linux users may need to use the chmod command to make it executable.
    2. If there is an error during the burning process, please try again.
:::

**Gravando a imagem do sistema operacional em microSD via Win32DiskImager**

1. [Baixar](https://win32diskimager.org/) a ferramenta Win32DiskImager.
2. Abra Win32DiskImager.
3. Clique no botão do ícone da pasta e selecione a imagem que deseja gravar.
4. Após concluir as etapas acima, clique no botão “Escrever” para iniciar a gravação da imagem e aguarde a conclusão do processo de gravação.

#### 2.2. Gravando em eMMC via cabo USB (Windows) {#22-burning-to-emmc-via-usb-cable-windows}

##### 2.2.1. Aquisição e instalação de ferramentas {#221-tool-acquisition-and-installation}

Gravar uma imagem em eMMC requer o uso do RKDevTool e do RK Driver Assistant (DriverAssistant).

Clique para entrar no link: [Link da nuvem Baidu](https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms)

![baidu-flash-tool](/img/general-tutorial/baidu-flash-tool.jpeg)

<div className="armsom-image-caption">ferramenta flash baidu</div>


###### 2.2.2. Instalando o DriverAssistant {#222-installing-driverassistant}

Descompacte o pacote de software DriverAssistant e clique duas vezes em DriverInstall.exe para entrar na interface de instalação do driver.

Clique em “Instalar Driver” para iniciar a instalação do driver. Se você não tiver certeza se uma versão anterior do driver foi instalada, primeiro clique em “Desinstalar driver” para remover a versão antiga e, em seguida, clique em “Instalar driver”.

![install-driver-assitant](/img/general-tutorial/install-driver-assitant.png)

<div className="armsom-image-caption">assistente de driver de instalação</div>


###### 2.2.3. Instalando RKDevTool {#223-installing-rkdevtool}

RKDevTool é uma ferramenta de gravação USB dedicada para Rockchip, disponível na plataforma Windows, que pode ser usada para baixar imagens do sistema para o produto por meio da interface USB.

Depois de descompactar o pacote, você poderá usá-lo sem instalação. Clique duas vezes em RKDevTool.exe para entrar na interface do software.

O software possui principalmente três seções: Baixar imagem (gravar imagem por endereço), Atualização de firmware e Funções avançadas.

##### 2.1.4. Gravando imagem no modo MASKROM/Loader {#214-burning-image-in-maskromloader-mode}

Este modo é adequado para produtos que ainda não foram queimados com um sistema ou onde o sistema queimado está danificado e não pode funcionar **(adequado para todas as situações).**

Abra a ferramenta de gravação RKDevTool e configure o produto para o modo de gravação.

**Entrando no modo carregador**
```
1. Prepare a Type-C cable for burning the image.
2. Disconnect all cables that might power the product, such as the power cable, USB cable, etc.
3. Use a Type-C cable to connect the product's OTG interface to a USB port on the computer, then open the RKDevTool software.
4. Short pin 10 (FC REC) and pin 9 (GND) on the 12-pin connector, then power the product via DC.
5. Wait for the software to prompt "Loader device found" (as shown below), then release the buttons.
6. If unsuccessful, repeat steps 2-5.
```

**Entrando no modo MASKROM**
```
1. Prepare a Type-C cable for burning the image.
2. Disconnect all cables that might power the product, such as the power cable, USB cable, etc.
3. Use a Type-C cable to connect the product's OTG interface to a USB port on the computer, then open the RKDevTool software.
4. Short the solder points on the core board, then power the product via DC.
5. Wait for the software to prompt "Loader device found" (as shown below), then release the buttons.
6. If unsuccessful, repeat steps 2-5.
```

![aim7-maskrom](/img/aim/aim7-maskrom.png)

<div className="armsom-image-caption">aim7-maskrom</div>


Comece a gravar o sistema:

![rkdevtool-install-emmc](/img/general-tutorial/rkdevtool-install-emmc.png)

<div className="armsom-image-caption">rkdevtool-install-emmc</div>


1. Selecione a opção “Baixar imagem”.
2. Confirme se a placa entrou no modo MASKROM/Loader.
3. Clique nas células em branco para selecionar os arquivos MiniLoaderAll e Image a serem usados. Os arquivos MiniLoaderAll e Image correspondentes são armazenados no Baidu Cloud.
4. Na opção “Armazenamento”, selecione a mídia alvo “EMMC

### 3. Gravando Sistema Debian {#3-burning-debian-system}

#### 3.1. Usando um leitor de cartão para gravar em microSD {#31-using-a-card-reader-to-burn-to-microsd}
##### Instalando SDDiskTool {#installing-sddisktool}

Para gravar a imagem em eMMC, use o `SDDiskTool_<version>.exe` ferramenta.

Clique no link a seguir para acessá-lo: [Link da nuvem Baidu](https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms)

![baidu-SDDiskTool](/img/general-tutorial/baidu-sd-disk-tool.png)

<div className="armsom-image-caption">baidu-SDDiskTool</div>


Após extrair o arquivo compactado, você pode usar o software sem instalação. Basta clicar duas vezes no arquivo SD_Firmware_Tool.exe para abrir a ferramenta.

##### Queimando a imagem {#burning-the-image}

Abra o arquivo executável SDDiskTool (SD_Firmware_Tool.exe) e insira o cartão SD.

Primeiro, selecione o cartão SD correto que deseja gravar. Em seguida, defina o modo de função para **Inicialização SD** e escolha a imagem que deseja gravar. Por fim, clique no botão “Criar” para começar a criar o cartão SD inicializável.

![SDDiskTool](/img/general-tutorial/sd-disk-tool.png)

<div className="armsom-image-caption">Ferramenta SDDisk</div>


Por favor, seja paciente, pois o cartão SD está sendo queimado. Quanto maior a imagem, mais demorado será o processo de gravação.

:::tip
 Nota
1. Se você encontrar um erro informando que não é possível gravar a imagem após clicar em “Criar”, tente fechar a janela de erro e iniciar o processo de criação novamente. Se isso não funcionar, tente formatar o cartão SD.
2. O firmware baixado do Baidu Cloud deve ser extraído antes de ser carregado. Em um PC com Windows, você precisa executar a ferramenta com privilégios de administrador.

:::

#### 3.2. Usando um cabo USB para gravar em eMMC {#32-using-a-usb-cable-to-burn-to-emmc}

Usaremos o RKDevTool para gravar a imagem e colocar o produto em modo de gravação.

```
1. Prepare a Type-C cable for burning the image.
2. Disconnect all cables that might power the product, such as the power cord and USB cables.
3. Connect one end of the Type-C cable to the OTG port on the product and the other end to the USB port on the computer, then open the RKDevTool software.
4. Hold down the Recovery button and power the product using the DC supply.
5. Wait for the software to indicate that a LOADER device has been detected (as shown below), then release the button.
6. If unsuccessful, repeat steps 2-5.
```

![recovery-flash-tool](/img/general-tutorial/recovery-flash-update.png)

<div className="armsom-image-caption">ferramenta de flash de recuperação</div>


![maskroom-flash-tool](/img/general-tutorial/maskroot-flash-update.jpg)

<div className="armsom-image-caption">ferramenta de flash de máscara</div>


O progresso da gravação será mostrado à direita. Depois de concluído, a ferramenta irá notificá-lo:

![rkdevtool-success](/img/tools/rkdevtool-success.png)

<div className="armsom-image-caption">rkdevtool-sucesso</div>


:::tip
 Solução de problemas de falhas de gravação
Se você encontrar um erro "Falha na inicialização no download" ou outros erros durante o processo de gravação (como mostrado abaixo), geralmente é devido a uma conexão USB ruim, cabos de baixa qualidade ou energia insuficiente da porta USB do computador. Tente substituir o cabo USB ou usar uma porta USB diferente no computador para solucionar o problema.

:::

:::note
 Qual é a diferença entre o modo Maskrom e o modo Loader?
* **Modo Máscararom**: Quando o Flash ainda não estiver gravado com firmware, o chip entrará no modo Maskrom para a gravação inicial do firmware. Durante o desenvolvimento, se o modo Loader não iniciar corretamente, o modo Maskrom também pode ser usado para gravar o firmware.
* **Modo carregador**: Este modo é acionado durante a inicialização do uboot quando um pino específico é pressionado. No modo Loader, a gravação e atualização do firmware podem ser realizadas. Você também pode gravar imagens de partição individuais para facilitar a depuração.

:::
