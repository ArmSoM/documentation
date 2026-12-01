---
description: "Documentação técnica oficial ArmSoM para backup do sistema. Encontre especificações de produtos, etapas de configuração, orientações de uso e referências de desenvolvimento incorporadas."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "System backup"]
image: /img/armsom-social-card.png
sidebar_label: "3. Backup do sistema"
sidebar_position: 3
slug: /build-system-image/backup
---

# 1. Backup do sistema {#1-system-backup}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">1.1 Debian backup do sistema</a><a href="#doc-section-2">1.2 Operação no host Ubuntu</a><a href="#doc-section-3">1.3 Implantar firmware</a><a href="#doc-section-4">2. Armbian backup do sistema</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 1.1 Debian backup do sistema {#11-debian-system-backup}

### 1.1.1 Instalando SSH rsync {#111-installing-ssh-rsync}
```
sudo apt-get install ssh
sudo apt-get install rsync
```

### 1.1.2 Definir senha do usuário root {#112-set-root-user-password}

```
sudo passwd root

#If the current user is already the root user, they can run it directly
passwd
```

### 1.1.3 Definir login root {#113-set-root-login}
**PermitRootLogin é um dos itens de configuração do serviço sshd, que determina se os usuários root têm permissão para efetuar login no sistema por meio de SSH. PermitRootLogin tem os seguintes valores:**

1. **sim:Permitir que o usuário root faça login via SSH**
2. **não: Proibir o usuário root de fazer login através de SSH**
3. **sem senha: Somente usuários root que usam chaves públicas para autenticação têm permissão para fazer login via SSH**
4. **somente comandos forçados: Somente usuários root que se autenticam por meio de comandos forçados (como scp) têm permissão para efetuar login via SSH**

Edite o arquivo de configuração SSH para verificar a configuração da opção PermitRootLogin. Certifique-se de que os usuários root tenham permissão para fazer login

```
vi /etc/ssh/sshd_config

The default is:
#PermitRootLogin prohibit-password
change to:
PermitRootLogin yes
```

**Depois de salvar o arquivo, reinicie o serviço SSH:**

```
sudo systemctl restart sshd
```

### 1.1.4 Limpe arquivos em excesso do sistema {#114-clear-excess-files-from-the-system}

**Ao configurar o ambiente da placa de desenvolvimento, pode haver muito cache residual ou arquivos temporários. Você pode primeiro limpar o espaço no quadro**

**Em primeiro lugar, use o comando para visualizar o uso do espaço em disco**

```
du -sh /*
```

**Limpe arquivos temporários e cache gerados pelo sistema**

```
sudo rm -rf /tmp/*
sudo rm -rf /var/tmp/*
sudo rm -rf /var/cache/
```

**Se não houver nenhum requisito de tamanho de firmware nesta etapa, ele também poderá ser ignorado**

<span id="doc-section-2" className="armsom-section-anchor" />

## 1.2 Operação no host Ubuntu {#12-operation-on-ubuntu-host}

### 1.2.1 Instale o rsync SSH {#121-install-ssh-rsync}

```
sudo apt-get install ssh
sudo apt-get install rsync
```

### 1.2.2 Sincronize os arquivos da placa de desenvolvimento {#122-synchronize-development-board-files}

**Faça ping na placa de desenvolvimento para garantir a comunicação entre o host Ubuntu e a placa de desenvolvimento** **Em seguida, crie um diretório no host Ubuntu para armazenar o sistema de arquivos da placa de desenvolvimento exportado**

```
lhd@lhd:~/3576_rootfs_test$ mkdir rootfs
```

**Use o seguinte comando para sincronizar o sistema de arquivos na placa de desenvolvimento RK3576**

```
sudo rsync -avx root@192.168.100.123:/ rootfs
```

**Entre eles:**

* **Root é o nome de usuário da placa de desenvolvimento**
* **192.168.100.123 é o endereço IP da placa de desenvolvimento, que depende da situação real da placa**
* **/：O diretório raiz é o diretório raiz da placa de desenvolvimento**
* **rootfs：Este é o caminho para a pasta rootfs criada no host Ubuntu**

**Para executar esta etapa, é necessário o usuário root, conforme mencionado anteriormente em como configurar o usuário root para login SSH**

**O processo de sincronização leva algum tempo e, após a execução do comando, o sistema de arquivos da placa de desenvolvimento pode ser sincronizado com o host Ubuntu**

### 1.2.3 Crie um arquivo de imagem {#123-create-an-image-file}

**Primeiro, use o comando dd para criar um arquivo de imagem vazio**

```
lhd@armsom:~/3576_rootfs_test$ dd if=/dev/zero of=rk3576_rootfs.img  bs=1M count=7168
```

**Onde:**

* **/dev/zero:Um arquivo de dispositivo especial usado para gerar um arquivo de tamanho especificado com conteúdo zero**
* **rk3576\_rootfs.img：O arquivo de imagem a ser criado**
* **bs=1M ：Cada bloco lê e grava 1M dados**
* **count=4096：Cada bloco lê e grava 1M dados**

**O tamanho real da contagem aqui pode ser ajustado de acordo com o tamanho do sistema da placa de desenvolvimento**

### 1.2.4 Formatar arquivo de imagem {#124-format-image-file}

**Formate o arquivo de imagem usando o seguinte comando e adicione o rótulo do volume raiz Linux**

```
sudo mkfs.ext4 -F -L linuxroot rk3576_rootfs.img
```

**Este comando cria um sistema de arquivos ext4 no `rk3576_rootfs.img` arquivo, que pode ser usado para armazenar dados ou como um arquivo de imagem de disco.**

### 1.2.5 Preencha o arquivo de imagem {#125-fill-in-image-file}

**Monte a imagem do arquivo raiz e copie o sistema de arquivos modificado nela. Use o seguinte comando para concluir a operação:**

```
mkdir rk3576_rootfs_mount
sudo mount rk3576_rootfs.img rk3576_rootfs_mount
sudo cp -rfp rootfs/* rk3576_rootfs_mount
```

**Após executar o comando anterior, é necessário desinstalar a imagem**

```
sudo umount rk3576_mork3576_rootfs_mountunt
```

### 1.2.6 Simplifique arquivos de imagem {#126-simplify-image-files}


**Verifique a integridade do arquivo de imagem e reduza o tamanho do arquivo**

```
lhd@armsom:~/3576_rootfs_test$ sudo e2fsck -p -f rk3576_rootfs.img
linuxroot: 97295/655360 files (0.1% non-contiguous), 1442978/2621440 blocks
lhd@armsom:~/3576_rootfs_test$ sudo resize2fs -M rk3576_rootfs.img
resize2fs 1.46.5 (30-Dec-2021)
Resizing the filesystem on rk3576_rootfs.img to 1556652 (4k) blocks.
The filesystem on rk3576_rootfs.img is now 1556652 (4k) blocks long.
```

**Assim, foi obtida uma imagem do sistema contendo a placa de desenvolvimento original completa**

<span id="doc-section-3" className="armsom-section-anchor" />

## 1.3 Implantar firmware {#13-deploy-firmware}

**Após obter o firmware, é necessário testá-lo e implantar o firmware para gravar novamente a imagem do sistema de arquivos raiz na placa de desenvolvimento para teste** 
![rkdevtool](/img/rkdevtool.png)

<div className="armsom-image-caption">rkdevtool</div>


**1.Grave firmware para placas de desenvolvimento sem aplicativos implantados**

**2.Ligue a placa de desenvolvimento e coloque-a no modo Loader. Use a ferramenta de gravação Rockchip RKDevToolv3.28, selecione a partição rootfs, clique na tabela de partição do dispositivo para confirmar o local da partição e, finalmente, selecione o firmware conforme mostrado na figura acima**

**3.Entre no sistema para confirmar se os arquivos implantados anteriormente existem**

<span id="doc-section-4" className="armsom-section-anchor" />

## 2. Armbian backup do sistema {#2-armbian-system-backup}

Recomenda-se usar o `armbian-config` ferramenta para fazer backup em um cartão SD. [Armbian-config Backup](/pt/getting-start/armbian-config#103-example-usage)

Siga o script abaixo para gerar uma imagem de backup:


<details className="armsom-long-code"><summary>Expanda o código/comandos completos e a saída (original completo)</summary>

```
#!/bin/bash

# The following operations are performed on the USB partition to avoid affecting local storage. The USB partition is mounted on/mnt

# Root partition type of GPT partition table
PARTITION_TYPE_UUID_ROOT="B921B045-1DF0-41C3-AF44-4C6F280D3FAE"

# Create an empty image
truncate --size=6500M sdcard.img

# Create a root partition starting from 16MiB
echo "1 : name=\"rootfs\", start=16MiB, type=${PARTITION_TYPE_UUID_ROOT}"|sfdisk --label gpt sdcard.img

# Create a loop device
losetup -fP ./sdcard.img

# Create root partition mount directory
mkdir -p rootfs_mount

# Create an ext4 partition
sudo mkfs.ext4 /dev/loop0p1

# Get root partition uuid
rootfs_uuid=$(blkid -s UUID -o value /dev/loop0p1)

# Mount root partition
sudo mount /dev/loop0p1 ./rootfs_mount/

# Transfer the local disk file rsync to the mounted root partition
sudo rsync -aHWh -X --exclude="/dev/*" --exclude="/proc/*" --exclude="/run/*" --exclude="/tmp/*" --exclude="/sys/*" --exclude="/mnt/*" --info=progress0,stats1 / ./rootfs_mount/

# Modify the root partition uuid in the kernel startup parameters
sudo sed -i "s|^rootdev=UUID.*$|rootdev=UUID=${rootfs_uuid}|g" ./rootfs_mount/boot/armbianEnv.txt
sudo sed -i "s|^UUID.*$|UUID=${rootfs_uuid}|g"  ./rootfs_mount/etc/fstab

# Automatically resize partition size upon startup
sudo chroot ./rootfs_mount/ systemctl --no-reload enable armbian-resize-filesystem.service

# Synchronize disk write operations
sudo sync

# Uninstall root partition
sudo umount ./rootfs_mount

# Install uboot onto the loop image
source /usr/lib/u-boot/platform_install.sh
write_uboot_platform $DIR /dev/loop0

# Uninstall loop device
losetup -D

# The generated sdcard.img is the same as a normal Armbian image, and can be written to both EMMC and SD cards. After entering the system, you need to run the command sudo systemctl start Armbian-resite-filesystem.service to expand the partition to its normal size
```

</details>


Gravar na partição do cartão SD:

`sudo dd if=./sdcard.img of=/dev/mmcblk1 bs=4M status=progress conv=sync`
