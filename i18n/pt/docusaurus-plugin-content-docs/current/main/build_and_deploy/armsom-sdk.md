---
title: "Manual do usuário do armsom-sdk"
description: "Este guia mostra como usar o SDK Linux genérico da ArmSoM para compilar imagens do sistema para placas de desenvolvimento das séries RK3528, RK3572, RK3576 e RK3588/RK3588S."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "ArmSoM SDK", RK3528, RK3572, RK3576, RK3588, RK3588S, RK3506J, Forge1, CM1]
image: /img/armsom-social-card.png
sidebar_label: "Manual do usuário do armsom-sdk"
slug: /build-system-image/armsom-sdk
sidebar_position: 1
---

# Manual do usuário do armsom-sdk

Este guia mostra como usar o SDK Linux genérico da ArmSoM para compilar imagens do sistema para placas de desenvolvimento das séries **RK3528, RK3572, RK3576 e RK3588/RK3588S**.

:::info Forge1 / CM1 (RK3506)

A Forge1 usa o RK3506J. Para Forge1 e CM1, siga o [guia do SDK RK3506](https://github.com/ArmSoM/rk3506-rkr4.2-sdk#readme) para instalar as dependências, baixar o código-fonte e compilar o sistema. Pule as demais etapas desta página.

Para criar uma imagem para microSD, execute `./build.sh lunch` e digite o número exibido ao lado de `armsom_forge1_sd_defconfig` para Forge1 ou `armsom_cm1_sd_defconfig` para CM1.

:::

# 2. Configuração do ambiente de desenvolvimento SDK {#2-sdk-development-environment-setup}
A descrição do ambiente de desenvolvimento é a seguinte:
ArmSom-SDK é desenvolvido e testado com base no sistema Ubuntu. Durante o processo de desenvolvimento, Ubuntu 22.04 é usado principalmente. É recomendado que os usuários usem Ubuntu 20.04 ou Ubuntu 22.04.
O padrão do sistema do PC é Windows 11 e, ao usar as ferramentas de flash do Rockchip, o sistema Windows é necessário.
Configuração de hardware recomendada: sistema de 64 bits, espaço em disco rígido maior que 80GB. Se você executar várias compilações, será necessário maior espaço no disco rígido.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">2.1 Instalar pacotes de software dependentes do SDK</a><a href="#doc-section-2">2.2 Instalar repositório</a><a href="#doc-section-3">2.3 Configuração Git</a><a href="#doc-section-4">2.4 Mudar para Python 3</a><a href="#doc-section-5">4.1 Atualizar todo o SDK usando repositório</a><a href="#doc-section-6">4.2 Atualizar repositórios de código-fonte individuais usando Git</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 2.1 Instalar pacotes de software dependentes do SDK {#21-install-sdk-dependent-software-packages}
Instale os pacotes de software necessários para a construção do SDK. Copie o seguinte conteúdo inteiramente no terminal para instalação:
Antes de atualizar o índice, verifique o relógio do sistema e os repositórios em [Atualizar a lista de fontes de pacotes APT](/pt/getting-start/apt-update#fresh-image-apt).

```
sudo apt-get update && sudo apt-get install git ssh make gcc libssl-dev \
liblz4-tool expect expect-dev g++ patchelf chrpath gawk texinfo chrpath \
diffstat binfmt-support qemu-user-static live-build bison flex fakeroot \
cmake gcc-multilib g++-multilib unzip device-tree-compiler ncurses-dev \
libgucharmap-2-90-dev bzip2 expat gpgv2 cpp-aarch64-linux-gnu libgmp-dev \
libmpc-dev bc python-is-python3 python3-pip python2 u-boot-tools curl \
python3-pyelftools dpkg-dev
```

<span id="doc-section-2" className="armsom-section-anchor" />

## 2.2 Instalar repositório {#22-install-repo}
ArmSom-SDK usa repositório para baixar e gerenciar repositórios de software de projeto.
```
mkdir ~/bin
curl https://storage.googleapis.com/git-repo-downloads/repo > ~/bin/repo
chmod a+x ~/bin/repo
echo PATH=~/bin:$PATH >> ~/.bashrc
source ~/.bashrc
```
Depois de executar os comandos acima, verifique se `repo -v` é instalado com sucesso e funciona normalmente.

<span id="doc-section-3" className="armsom-section-anchor" />

## 2.3 Configuração Git {#23-git-configuration}
Defina suas próprias informações do git para garantir a extração normal do código nas etapas subsequentes. Se não precisar enviar o código, você pode definir qualquer nome de usuário e endereço de e-mail.
```
git config --global user.name "your name"
git config --global user.email "your mail"
```

<span id="doc-section-4" className="armsom-section-anchor" />

## 2.4 Mudar para Python 3 {#24-switch-to-python-3}
Se o número da versão retornado for Python3, nenhuma mudança adicional de versão do Python será necessária. Se for a versão Python2 ou nenhum Python for encontrado, você pode alternar usando o seguinte método:
```
#Check which Python versions are installed in the current system
ls /usr/bin/python*

#Link python to python3
sudo ln -sf /usr/bin/python3 /usr/bin/python

#Re-check default Python version
python -V
```

# 3. Aquisição de código-fonte SDK {#3-sdk-source-code-acquisition}
O código ArmSom-SDK é dividido em vários repositórios git para gerenciamento de versões separadamente. A ferramenta repo pode ser usada para download unificado, confirmação, troca de ramificação e outras operações nesses repositórios git.

Execute os comandos a seguir para criar um diretório chamado armsom-sdk no diretório inicial do usuário atual, que será usado para armazenar o código-fonte do SDK.
```
mkdir ~/armsom-sdk
cd armsom-sdk
repo init -u https://github.com/ArmSoM/manifests.git -b linux -m armsom_linux_generic.xml
.repo/repo/repo sync -c -j4
```
![python](/img/advanced_manual/armsom-build/python.png)

<div className="armsom-image-caption">píton</div>


:::tip

O repositório ubuntu24.04 habilitou o git-lfs para gerenciar arquivos grandes. Você só pode extrair o código completo executando `git lfs pull`
:::

# 4. Atualizações do SDK {#4-sdk-updates}
Atualizamos continuamente o ArmSom-SDK e sincronizamos o conteúdo modificado com o GitHub em tempo real. Damos as boas-vindas a todos os entusiastas do desenvolvimento para gerenciar e manter conjuntamente o código-fonte aberto. Se precisar sincronizar o conteúdo atualizado localmente, você pode usar repo ou git para fazer isso.

<span id="doc-section-5" className="armsom-section-anchor" />

## 4.1 Atualizar todo o SDK usando repositório {#41-update-entire-sdk-using-repo}
Primeiro, atualize .repo/manifests, que contém arquivos de configuração do repositório e registra informações de versão do repositório.
```
# Enter .repo/manifests directory
cd .repo/manifests

# Switch branch to Linux
git checkout linux

# Pull latest manifests
git pull

#Enter SDK top-level folder
cd ~/armsom-sdk

# Synchronize remote repositories
.repo/repo/repo sync -c
```

<span id="doc-section-6" className="armsom-section-anchor" />

## 4.2 Atualizar repositórios de código-fonte individuais usando Git {#42-update-individual-source-code-repositories-using-git}
Às vezes, você deseja atualizar apenas um repositório específico, em vez de todo o SDK. Ou se você já modificou alguns repositórios do SDK, o uso da sincronização do repositório falhará. Nesses casos, você precisa atualizar repositórios individuais.
Tomando aqui o repositório debian12 como exemplo:
```
# Enter debian12 directory
cd debain12

# Checkout to corresponding repository's default branch
git checkout lbc-develop-5.10

# Pull git repository
git pull
```

# 5. Construção automática de firmware {#5-automatic-firmware-build}
Na pasta de nível superior do SDK, execute os seguintes comandos para selecionar o modelo de chip principal da placa de destino e o arquivo de configuração do SDK.

Execute o seguinte comando para selecionar o chip de configuração e o arquivo de configuração:

`./build.sh chip`

Depois de selecionar o arquivo de configuração, o texto rosa do prompt indicará a versão do kernel usada pelo arquivo de configuração atual.
![build](/img/advanced_manual/armsom-build/build.png)

<div className="armsom-image-caption">construir</div>


Compilação com um clique de U-Boot, kernel, Rootfs e empacotamento na imagem update.img:

`./build.sh`

As imagens construídas são salvas no `rockdev/` diretório.

# 6. Construção de firmware passo a passo {#6-step-by-step-firmware-build}
Ao compilar o firmware pela primeira vez, é necessário executar a compilação do firmware com um clique. No entanto, durante o desenvolvimento do firmware, é recomendado usar a construção particionada, utilizando a funcionalidade de construção de módulo único do SDK.

## 6.1 Selecione o arquivo de configuração do SDK {#61-select-sdk-configuration-file}
Primeiro, você ainda precisa selecionar o arquivo de configuração do SDK. Se você já executou a compilação automática, esta etapa pode ser ignorada. Tomando aqui a imagem da área de trabalho XFCE do sistema Debian da placa sige7 como exemplo:
Selecione o arquivo de configuração do SDK:  
`./build.sh armsom-sige7_rk3588_debian_xfce_linux6.1_defconfig`

## 6.2 Versão U-Boot {#62-u-boot-build}
`./build.sh uboot`  
A imagem U-Boot gerada é u-boot/uboot.img.

## 6.3 Construção do Kernel {#63-kernel-build}
Imagem do kernel da partição de inicialização: primeiro gere o pacote deb do kernel, depois compile o kernel e empacote o pacote deb gerado na partição de inicialização.
Execute os seguintes comandos para concluir automaticamente a construção e o empacotamento do kernel:
`./build.sh kernel`  
A imagem do kernel gerada é kernel/extboot.img.

## 6.4 compilação rootfs {#64-rootfs-build}
O SDK suporta principalmente Ubuntu, Debian, é claro que outros sistemas também são suportados, mas não explicados aqui.
Ubuntu, Debian suportam diferentes versões de desktop, que foram especificadas ao selecionar o arquivo de configuração do SDK anteriormente. 
Construir Debian:  
`./build.sh debian`  
Construir Ubuntu: 
`./build.sh ubuntu`  
O nome da imagem do sistema foi renomeado para linaro-(modelo SOC)-(versão desktop)-rootfs.img, como linaro-rk3576-gnome-rootfs.img.

## 6.5 Embalagem de imagem {#65-image-packaging}
Quando u-boot, kernel e Rootfs são construídos, você precisa executar o firmware ./build.sh para empacotamento de firmware. Isso verifica principalmente se o arquivo da tabela de partição existe, se cada partição corresponde à configuração da tabela de partição e copia ou vincula todos os arquivos para rockdev/ de acordo com o arquivo de configuração.
Embalagem de firmware: 
`./build.sh firmware`  
Gerar update.img: 
`./build.sh updateimg`

# 7. Personalizando o Kernel {#7-customizing-the-kernel}
O kernel que fornecemos já suporta a maioria dos recursos, mas para aqueles que precisam de funcionalidades customizadas, ele pode não ser utilizável diretamente, daí a necessidade de configurarmos o kernel nós mesmos.
Tomamos o chip rtc hym8563 na placa sige7 como exemplo para explicar como adicionar drivers e configurar a árvore de dispositivos.

## 7.1 Modificando a configuração do kernel {#71-modifying-kernel-configuration}
O sistema de configuração do kernel Linux consiste em três partes:
- Makefile: Distribuído no diretório de nível superior e em vários subdiretórios do código-fonte do kernel Linux, ele define as regras de compilação para o kernel Linux.

- Arquivos de configuração: fornecem aos usuários opções de configuração. Por exemplo, os arquivos Kconfig definem itens de configuração. Durante a compilação, o arquivo arch/arm64/configs/armsom_linux_rk3588_defconfig é usado para atribuir valores a esses itens de configuração.

- Ferramentas de configuração: Inclui o interpretador de comandos de configuração e a interface de usuário de configuração (Linux fornece interfaces de configuração de usuário baseadas em interface de caracteres, interface gráfica Ncurses e interface gráfica X Window System, correspondentes a make config, make menuconfig e make xconfig respectivamente).

Para personalizar o arquivo de configuração, você pode modificar a definição de RK_KERNEL_DEFCONFIG no arquivo correspondente em device/rockchip/rk3588/ na placa.
```
#Execute the command
make menuconfig KCONFIG_CONFIG=arch/arm64/configs/armsom_linux_rk3588_defconfig ARCH=arm64
```
![11](/img/advanced_manual/armsom-build/11.png)

<div className="armsom-image-caption">11</div>

Optamos por configurar o driver hym8563 para a placa. Pressionar "/" no modo de entrada em inglês permite a pesquisa. Digite "8563" para localizar a opção de configuração:
![12](/img/advanced_manual/armsom-build/12.png)

<div className="armsom-image-caption">12</div>

Pressione "1" para ir diretamente para a opção correspondente e pressione a barra de espaço para selecionar o conteúdo.

Após a modificação, selecione “Salvar” no canto inferior direito. Nota: Não salve no caminho original. Em vez disso, salve em .config. Em seguida, use os seguintes comandos para salvar o arquivo defconfig e substituir o arquivo de configuração original.
![13](/img/advanced_manual/armsom-build/13.png)

<div className="armsom-image-caption">13</div>

```
#Save the defconfig file
make savedefconfig ARCH=arm64

#Overwrite the original configuration file
cp defconfig arch/arm64/configs/armsom_linux_rk3588_defconfig
```
Se você souber o nome do driver, também poderá adicioná-lo ou modificá-lo diretamente no arquivo armsom_linux_rk3588_defconfig.

## 7.2 Arquivos de árvore de dispositivos {#72-device-tree-files}
Nas placas da série sige, cada placa possui sua própria árvore de dispositivos principal, localizada em /boot/dtb
```
root@armsom:~# ls /boot/dtb/ -al
total 1708
drwxrwxr-x 3 root root   4096 Dec 23  2025 .
drwxr-xr-x 7 root root   4096 Aug 26 23:23 ..
drwxrwxr-x 2 root root   4096 Dec 23  2025 overlay
-rw-rw-r-- 1 root root 277578 Dec 23  2025 rk3576-armsom-cm5-io.dtb
-rw-rw-r-- 1 root root 280081 Dec 23  2025 rk3576-armsom-sige5.dtb
-rw-rw-r-- 1 root root 295991 Dec 23  2025 rk3576-evb1-v10-linux.dtb
-rw-rw-r-- 1 root root 278216 Dec 23  2025 rk3588-armsom-aim7-io.dtb
-rw-rw-r-- 1 root root 285123 Dec 23  2025 rk3588-armsom-sige7.dtb
-rw-rw-r-- 1 root root 286305 Dec 23  2025 rk3588-armsom-w3.dtb
```
A árvore de dispositivos principal usada pela placa é especificada por /boot/rk-kernel.dtb. rk-kernel.dtb é um link simbólico que aponta para dtb/rk3588-armsom-sige7.dtb. Portanto, o sistema usa esta árvore de dispositivos para inicializar.
Se você quiser mudar a árvore de dispositivos:
```
#Navigate to the /boot directory
cd /boot

#Switch to boot with the rk3588-***.dtb device tree
ln -sf dtb/rk3588-***.dtb rk-kernel.dtb
```

## 7.3 Arquivos de configuração {#73-configuration-files}
Os arquivos de configuração em /boot/uEnv podem configurar a ativação/desativação de sobreposições de árvore de dispositivos, parâmetros de inicialização do kernel e o kernel para inicialização.
```
root@armsom:/boot# ls /boot/uEnv/ -la
total 24
drwxrwxr-x 2 root root 4096 Aug 26  2025 .
drwxr-xr-x 7 root root 4096 Aug 26 23:23 ..
lrwxrwxrwx 1 root root   20 Aug 26  2025 uEnv.txt -> uEnvarmsom-sige7.txt
-rw-rw-r-- 1 root root  228 Dec 23  2025 uEnvArmsom.txt
-rw-rw-r-- 1 root root 1794 Dec 23  2025 uEnvarmsom-aim7-io.txt
-rw-rw-r-- 1 root root 2058 Dec 23  2025 uEnvarmsom-sige7.txt
-rw-rw-r-- 1 root root 1794 Dec 23  2025 uEnvarmsom-w3.txt
```
Os arquivos de configuração contêm informações como versão do kernel, sobreposições de árvore de dispositivos e parâmetros de inicialização.

## 7.4 Sobreposições de árvore de dispositivos {#74-device-tree-overlays}
As sobreposições da árvore de dispositivos estão localizadas em /boot/dtb/overlay
```
root@armsom:/boot# ls /boot/dtb/overlay
rk3588-armsom-can1-m0.dtbo
rk3588-armsom-can1-m1.dtbo
......
```
Atualmente, eles incluem apenas configurações para o cabeçalho de 40 pinos, câmera e tela da placa. Você pode consultar outras árvores de dispositivos em arch/arm64/boot/dts/rockchip/overlay no SDK para adicionar as funcionalidades necessárias.

Nas imagens do Debian 12 e do Ubuntu 22.04 criadas com a versão mais recente do SDK da ArmSoM, execute [`sudo armsom-overlay`](/advanced-manual/overlay#menu-config). Selecione os overlays desejados entre os compatíveis com a placa, salve as alterações e reinicie a placa.

Você também pode editar `/boot/uEnv/uEnv.txt` manualmente, como no exemplo da SiGE7 a seguir.

```
#Modify the configuration file for your board
sudo vi /boot/uEnv/uEnv.txt

#Below is the content of the sige7 configuration file
uname_r=6.1.118-rk3588
initrd=initrd-6.1
size=0x1000000
cmdline="earlyprintk console=ttyFIQ0 console=tty1 consoleblank=0 loglevel=7 rootwait rw rootfstype=ext4"

enable_uboot_overlays=1
#overlay_start

#40pin
#dtoverlay=/dtb/overlay/rk3588-armsom-can1-m0.dtbo
......
#dtoverlay=/dtb/overlay/rk3588-armsom-uart7-m2.dtbo


# Display
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-display-1200x1900-10.1hd-overlay.dtbo

# CAM0
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-armsom-camera-m1-ov13850-csi0-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-armsom-camera-m3-sc132gs-csi0-overlay.dtbo
# CAM1
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-armsom-camera-m1-ov13850-csi1-overlay.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-sige7-armsom-camera-m3-sc132gs-csi1-overlay.dtbo

#overlay_end

```

Neste exemplo, os overlays do conector de 40 pinos, da câmera e da tela estão comentados. Remova o `#` no início da linha `dtoverlay=` para ativar o overlay ou recoloque-o para desativar. Salve o arquivo e reinicie a placa.

## 7.5 Atualizando o Kernel {#75-updating-the-kernel}
Depois de modificar os drivers do kernel ou a árvore de dispositivos, você pode instalar os pacotes deb compilados a partir do SDK.
Depois de executar `./build.sh kernel`, quatro pacotes de instalação serão gerados no diretório atual.
```
lhd@armsom:~/customized_project/armsom-sdk$ ls *.deb
linux-headers-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb  linux-image-6.1.118-rk3588-dbg_6.1.118-rk3588-203_arm64.deb
linux-image-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb    linux-libc-dev_6.1.118-rk3588-203_arm64.deb
```
- linux-headers-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb                         
Este pacote contém o código-fonte do kernel. Após a instalação, o código-fonte do kernel será copiado para /usr/src/linux-headers-6.1.118-rk3588.
- linux-image-6.1.118-rk3588-dbg_6.1.118-rk3588-203_arm64.deb                               
Este pacote contém o kernel e os drivers necessários para depuração, usados principalmente para depuração quando o sistema encontra erros ou travamentos (instalação opcional).
- linux-image-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb                                   
Este pacote inclui o kernel, drivers, arquivos relacionados à árvore de dispositivos e scripts de atualização.
- linux-libc-dev_6.1.118-rk3588-203_arm64.deb                                       
Este pacote contém alguns arquivos de cabeçalho para libc (instalação opcional).

Existem quatro pacotes no total para a atualização, mas apenas dois precisam ser instalados:                
1.linux-headers-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb  
2.linux-image-6.1.118-rk3588_6.1.118-rk3588-203_arm64.deb  

Transfira esses dois pacotes de atualização para qualquer diretório no sistema de arquivos da placa de desenvolvimento via ADB ou SSH e execute o seguinte comando para instalá-los:
```
armsom@armsom:~$ sudo dpkg -i linux-*.deb
```
Após a instalação, reinicie.
