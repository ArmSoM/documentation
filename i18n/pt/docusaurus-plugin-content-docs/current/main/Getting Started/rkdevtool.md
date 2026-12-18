---
description: "Grave o firmware completo ou atualize uma partição pelo Windows"
keywords: [ArmSoM, Rockchip, RKDevTool, Maskrom, Loader, eMMC, update.img, gravação de partições]
image: /img/armsom-social-card.png
sidebar_label: "Guia do RKDevTool"
sidebar_position: 18.5
slug: /getting-start/rkdevtool
---

# Guia do RKDevTool

O RKDevTool é a ferramenta da Rockchip para gravar firmware pelo Windows. Se você já baixou o `update.img` do seu modelo da ArmSoM, [conecte a placa](#connect) e [grave o firmware completo na eMMC](#upgrade).

<nav className="armsom-doc-shortcuts" aria-label="Atalhos para as seções"><a href="#connect">Conectar a placa</a><a href="#upgrade">Gravar o firmware completo</a><a href="#partition">Atualizar uma partição</a><a href="#advanced">Funções comuns</a><a href="#troubleshooting">Solução de problemas</a></nav>

O método de gravação depende do formato da imagem. Vários formatos usam a extensão `.img`. Consulte as instruções na pasta de download para identificar o formato do arquivo.

| Arquivo baixado | Como gravar |
| --- | --- |
| Pacote completo de firmware no formato da Rockchip, como `update.img` | Abra **Upgrade FW** para [gravar o firmware completo na eMMC](#upgrade) |
| Imagem de uma partição, como `boot.img` ou `uboot.img` | Abra **DL Image** e use a tabela de partições correspondente para [atualizar apenas a partição desejada](#partition) |
| Imagem de disco em formato RAW, como algumas imagens do Armbian e do OpenWrt | Siga as instruções para imagens RAW no [guia de gravação de imagens do sistema](./2.flash-img.md). Renomear o arquivo para `update.img` não converte o formato |

:::caution Faça um backup antes de gravar
A gravação sobrescreve dados no dispositivo de destino. Confira o modelo da placa, a revisão do hardware e o dispositivo de armazenamento. Faça uma cópia dos arquivos importantes. Mantenha a alimentação da placa e o cabo USB conectados durante a gravação e a verificação.
:::

## Preparar e conectar a placa {#connect}

1. Localize seu modelo na [página de downloads da ArmSoM](./1.cloud-disk.md). Baixe o RKDevTool, o assistente de drivers da Rockchip (DriverAssistant) e a imagem do sistema. Descompacte cada arquivo separadamente.
2. Na primeira conexão, execute `DriverInstall.exe` na pasta do DriverAssistant e clique em **Install Driver**. Quando a instalação terminar, abra `RKDevTool.exe`.
3. Desconecte a alimentação da placa. Consulte o [manual da série Sige](./sige-family-started.md), o [manual da série AIM](./aim-family-started.md) ou as instruções do seu modelo para localizar a porta **USB OTG** e o botão de gravação. Separe um cabo USB de dados.
4. Siga as instruções da placa para conectar o computador e entrar no modo de gravação. Em placas com alimentação independente, normalmente você conecta a porta OTG diretamente ao computador e mantém **Recovery** ou **Maskrom** pressionado enquanto liga a alimentação. Solte o botão quando a mensagem de detecção aparecer na parte inferior da janela.

| Estado na parte inferior da janela | Próximo passo |
| --- | --- |
| Found One LOADER Device | O carregador de inicialização funciona. Você pode gravar o firmware completo ou atualizar uma partição |
| Found One MASKROM Device | É comum em placas sem sistema ou com o carregador de inicialização danificado. Você pode gravar o firmware completo diretamente. Para atualizar uma única partição, primeiro [carregue o código de inicialização na memória](#load-boot) |
| No Devices Found | [Verifique o driver, os cabos e a sequência de alimentação](#troubleshooting). Aguarde a detecção da placa antes de continuar |

Se houver várias placas conectadas, [selecione a placa de destino](#devices) na lista do canto inferior direito. Na primeira vez, é melhor conectar apenas uma placa.

## 1. Funções comuns {#advanced}

Cada seção descreve uma tarefa independente. Escolha apenas a operação de que precisa. Se você tem o pacote completo `update.img`, vá direto para a [seção 1.6](#upgrade).

### 1.1 Criar uma configuração de gravação {#import-config}

1. Abra a aba **DL Image** ou **Download Image**. Clique com o botão direito na tabela e selecione **Load Config**.
2. Escolha o tipo de arquivo `ParameterFile (*.txt)` e abra o `parameter.txt` do seu sistema. O RKDevTool cria automaticamente uma linha para cada partição da tabela. Se já tiver uma configuração salva, escolha `ConfigFile (*.cfg)` e abra o arquivo correspondente.
3. Selecione as linhas de que não precisa, clique com o botão direito e escolha **Del Item**. Essa ação remove as entradas apenas da configuração.
4. Clique em **…** no fim de cada linha que pretende usar e selecione o arquivo correspondente. Confira os nomes, endereços e tamanhos das partições.
5. Se a placa tiver vários dispositivos de armazenamento, indique o destino na coluna **Storage**. Se houver apenas um, pule esta etapa.
6. Para reutilizar a configuração, clique com o botão direito na tabela e selecione **Export Config**. Salve o arquivo com a extensão `.cfg`.
7. Para carregar a configuração ao abrir o RKDevTool, informe o caminho do arquivo `.cfg` na opção `DEFAULT_IMAGE_CONFIG` do arquivo `config.ini`, na pasta da ferramenta. Sempre que carregar uma configuração, confira os caminhos e as linhas marcadas.

### 1.2 Carregar o código de inicialização na RAM {#load-boot}

No modo MASKROM, carregue o código de inicialização (Boot) na memória antes de gravar uma partição, apagar dados ou mudar de dispositivo de armazenamento. Se a placa já estiver no modo LOADER, você pode atualizar uma partição diretamente.

1. Em **DL Image**, clique duas vezes em `Loader` na coluna **Name** da primeira linha e selecione `LoaderToDDR`.
2. Clique em **…** à direita dessa linha e escolha o Loader compatível com a placa e a configuração de memória, por exemplo, `MiniLoaderAll.bin`.
3. Marque apenas a linha `LoaderToDDR` e clique em **Run**. Aguarde a confirmação de sucesso no log e desmarque a linha.

`LoaderToDDR` carrega o código apenas na RAM. Os dados armazenados na placa permanecem intactos. Se a transferência falhar, confira a conexão USB e o Loader e reinicie a placa antes de tentar novamente.

### 1.3 Gravar o Loader {#write-loader}

:::caution Esta operação altera a inicialização da placa
Ao executar a entrada `Loader`, o RKDevTool gera um IDBlock e o grava no armazenamento. Use essa opção somente para atualizar o carregador de inicialização com o arquivo da sua placa. Para executar o código na RAM, siga a [seção 1.2](#load-boot).
:::

1. Confirme se o estado da placa é **MASKROM** ou **LOADER**.
2. Em **DL Image**, clique duas vezes no campo **Name** da primeira linha e escolha `Loader`. Clique em **…** e selecione o arquivo Loader compatível com a placa e a memória.
3. Confira o dispositivo de destino. Marque apenas a linha `Loader` e clique em **Run**.
4. Aguarde a confirmação da gravação no log e desmarque a linha. Em caso de erro, consulte a [tabela de diagnóstico](#troubleshooting) antes de tentar novamente.

### 1.4 Gravar a imagem de uma partição {#partition}

Se o esquema de partições continua o mesmo, você pode substituir apenas a imagem que modificou.

1. Em **DL Image**, [carregue a tabela de partições ou a configuração](#import-config) se ainda não fez isso. Use o `parameter.txt` do sistema instalado para conferir o endereço e a capacidade da partição.
2. No modo MASKROM, [carregue o código de inicialização na RAM](#load-boot). No modo LOADER, prossiga para a próxima etapa.
3. Desmarque todas as linhas. Clique em **…** na linha da partição que deseja atualizar. Para atualizar o U-Boot, escolha `uboot.img` em **Uboot**. Para atualizar a partição de inicialização, escolha `boot.img` em **Boot**.
4. Confira se a imagem cabe na partição. Se houver vários dispositivos de armazenamento, selecione o destino em **Storage**. Mantenha a opção **Write by Address** desmarcada.
5. Marque somente a caixa da partição desejada e clique em **Run**. A cor da linha indica a posição do cursor. As caixas marcadas determinam o que será gravado.
6. Aguarde a confirmação da gravação no log e reinicie a placa. Se atualizou o U-Boot, confira a versão no log de inicialização do console serial.

### 1.5 Mudar o modo do dispositivo {#switch}

**De ADB, MSC, MTP ou UVC para Rockusb**

1. Confirme se o RKDevTool detecta o dispositivo e se ele permite a mudança de modo.
2. Abra **DL Image** e clique em **Switch**.
3. Aguarde até que o dispositivo apareça como **LOADER** ou **MASKROM** na parte inferior da janela.

**De LOADER para MASKROM**

1. Verifique se a placa aparece como **LOADER**.
2. Na aba **Pro Features** ou **Advanced Function**, clique em **Go Maskrom**.
3. Aguarde a indicação **MASKROM** antes de continuar.

### 1.6 Atualizar o firmware completo {#upgrade}

Neste exemplo, vamos gravar o `update.img` na eMMC da placa. Em uma atualização normal, você pode pular as etapas de apagar o armazenamento e carregar o código de inicialização manualmente.

1. Abra a aba **Upgrade FW** ou **Upgrade Firmware** e confirme se o campo ④ mostra **MASKROM** ou **LOADER**.
2. Clique em ① **Firmware** e selecione o `update.img` extraído do pacote. Confira o caminho do arquivo e os dados do chip exibidos pelo RKDevTool para confirmar que o firmware é adequado à placa.
3. Clique em ② **Update** ou **Upgrade**. O log à direita mostrará o progresso da transferência e da verificação. O botão ③ **Switch** serve para mudar de modo e não precisa ser acionado durante a gravação.

<figure className="armsom-doc-figure">

![Aba Upgrade FW do RKDevTool com os botões Firmware, Update e Switch e o estado da placa na parte inferior](/img/general-tutorial/armsom-sige7s-rkdevtool_en.png)

<figcaption>Confira o dispositivo em ④, selecione o firmware em ① e inicie a atualização em ②.</figcaption>
</figure>

Aguarde a mensagem `Download Firmware Success` no log à direita antes de verificar se a placa iniciou. A placa pode desaparecer da lista ao reiniciar. Confira a última linha do log, como na imagem abaixo.

<figure className="armsom-doc-figure">

![Última linha do log à direita com a mensagem Download Firmware Success](/img/tools/rkdevtool-success.png)

<figcaption>Quando a placa reiniciar após a gravação, o RKDevTool poderá exibir No Devices Found.</figcaption>
</figure>

Se você alterou a posição das chaves de inicialização, desconecte a alimentação e restaure a configuração normal conforme o manual da placa. Consulte o [guia de inicialização e acesso ao sistema](./4.board-startup.md) e confirme pelo monitor ou pelo console serial se é possível entrar no novo sistema.

### 1.7 Gravar um arquivo por endereço {#write-address}

:::danger Confira o endereço e o intervalo de gravação
Um endereço incorreto pode sobrescrever o carregador de inicialização, a tabela de partições ou os dados do usuário. Use essa função somente quando as instruções da placa especificarem o endereço e o dispositivo de destino.
:::

1. Abra **DL Image**, desmarque todas as linhas e ative **Write by Address**.
2. Clique em **…** na linha que pretende usar e selecione o arquivo.
3. Em **Address**, informe o endereço inicial indicado na documentação do seu modelo. Confira o dispositivo de destino e o intervalo que o arquivo ocupará.
4. Marque apenas essa linha e clique em **Run**. Aguarde a confirmação no log e desmarque **Write by Address** antes de voltar a gravar por partição.

### 1.8 Apagar dados do dispositivo {#erase}

1. Entre no [modo MASKROM](#switch) e [carregue o código de inicialização na RAM](#load-boot). Prossiga somente após a confirmação de sucesso.
2. Abra **Pro Features** e [confira o dispositivo de destino](#storage). Escolha um dos dois métodos a seguir.

:::caution Apagar um intervalo de setores da eMMC
A operação apaga todos os setores do intervalo indicado. Confira o setor inicial e a quantidade de setores.
:::

1. Confirme se o destino é a eMMC. Em **Start**, informe o setor inicial. Em **Count**, informe a quantidade de setores que deseja apagar.
2. Confira o intervalo, clique em **EraseLBA** e aguarde a confirmação no log.

:::danger Apagar toda a memória eMMC, NOR ou NAND
**EraseAll** remove todos os dados do dispositivo selecionado, inclusive os de inicialização. Tenha um backup e o firmware de recuperação em mãos antes de continuar.
:::

1. Confira mais uma vez a placa e o dispositivo de destino.
2. Clique em **EraseAll** somente se quiser apagar todo o conteúdo. Mantenha a alimentação conectada até o log confirmar o fim da operação.

### 1.9 Ler o identificador do chip para empacotar o firmware {#chip-flag}

1. Conecte a placa de destino e abra **Pro Features**.
2. Clique em **ReadChipInfo** e procure `Image Chip Flag` no log à direita.
3. Anote o valor lido na placa e use-o como identificador do chip ao gerar o pacote de firmware.

### 1.10 Trabalhar com vários dispositivos de armazenamento {#storage}

1. Entre no modo MASKROM e [carregue o código de inicialização na RAM](#load-boot). Aguarde a confirmação no log.
2. Em **Pro Features**, clique em **Get Selected Storage** para consultar a lista.
3. Confira o dispositivo atual. Se a lista exibir símbolos, a marca de seleção indica o dispositivo atual, o círculo indica uma opção disponível e o X indica uma opção incompatível.
4. Para trocar de dispositivo, escolha o destino disponível marcado com um círculo e clique em **Switch Storage**.
5. Clique novamente em **Get Selected Storage** e confirme se o destino escolhido está ativo antes de gravar ou apagar dados.

### 1.11 Desempacotar o firmware {#unpack}

1. Em **Pro Features**, clique em **…** na linha **Firmware** e selecione o pacote `update.img`.
2. Clique em **Unpack** e aguarde o fim da extração.
3. Abra a pasta `output` no diretório do RKDevTool. O arquivo `boot.bin` contém o Loader usado para criar o pacote. O arquivo `firmware.img` foi gerado pelo `afptool`. A pasta `Android` contém os arquivos extraídos de `firmware.img`.

### 1.12 Selecionar uma placa entre vários dispositivos {#devices}

1. Antes de iniciar a operação, abra a lista de dispositivos no canto inferior direito do RKDevTool.
2. Selecione a placa que deseja usar e confira o identificador da conexão e o modo da placa.
3. Confira novamente a placa e o dispositivo de armazenamento antes de clicar em **Run**, **Update** ou em um botão de exclusão. Se não conseguir distinguir as placas, deixe apenas a placa de destino conectada antes de iniciar a operação.

## Solução de problemas {#troubleshooting}

| Problema | O que verificar |
| --- | --- |
| No Devices Found | Confira o driver USB da Rockchip e a conexão na porta OTG. Teste outro cabo de dados ou outra porta USB do computador. Desconecte a alimentação e entre novamente no modo de gravação conforme as instruções da placa. |
| `Download Boot Fail` ou falha na inicialização da memória | Verifique a alimentação, a conexão USB e a compatibilidade do Loader com o chip e a memória DDR. Reinicie a placa antes de tentar novamente. Se o problema persistir, verifique a DDR e o processador da placa. |
| Falha ao detectar a memória flash ou gravar o Loader | Confirme se o Loader é compatível com o chip de memória flash da placa. Se a falha persistir com um Loader compatível, solicite uma inspeção das conexões e da solda do chip. |
| Erro de comunicação | Se for ocasional, verifique o cabo e a porta USB. Se ocorrer sempre no mesmo ponto, confira a alimentação e o log da placa. Reinicie a placa antes de tentar novamente. |
| Não é possível abrir a imagem ou o firmware | Verifique se o arquivo existe no caminho indicado, se foi descompactado e se outro programa está usando o arquivo. |
| Identificador de pacote inválido | Confirme se o arquivo é um pacote de firmware da Rockchip e confira como ele foi gerado. |
| Falha na verificação do firmware | Verifique se o arquivo foi modificado, compare a soma de verificação com a publicada e baixe o arquivo novamente se estiver corrompido. |
| Erro de leitura do pacote | Se você criou o firmware, atualize a ferramenta de empacotamento e gere o pacote novamente. Se baixou o arquivo, solicite um pacote compatível com sua placa. |
| O identificador do chip não corresponde ao firmware | Interrompa a gravação e confira o modelo da placa e o firmware. Se você cria o pacote, [leia o identificador do chip](#chip-flag) e gere o pacote novamente com esse valor. |
| A imagem é maior que a partição | Confira se a imagem e a tabela de partições pertencem ao mesmo sistema. Use uma imagem que caiba na partição ou corrija o pacote. Mantenha a opção **Write by Address** desmarcada. |
