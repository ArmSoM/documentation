---
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Deploy application"]
image: /img/armsom-social-card.png
sidebar_label: "4. Implantar aplicativo"
slug: /build-system-image/Deploy application
sidebar_position: 4
---

# 1. Implantar aplicativo {#1-deploy-application}
Muitas vezes temos a necessidade de criar um aplicativo e fazê-lo iniciar automaticamente na inicialização. Isso pode ser conseguido configurando um serviço Systemd. Abaixo, usarei a criação de um hello.service simples como exemplo para guiá-lo na configuração de seu próprio serviço Systemd em uma placa ArmSoM.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">1.1 escrever scripts</a><a href="#doc-section-2">1.2 criar perfil</a><a href="#doc-section-3">1.3 ativar hello-armsom.service</a><a href="#doc-section-4">2.1 A estrutura de composição do pacote deb</a><a href="#doc-section-5">2.2 Construir pacote deb</a><a href="#doc-section-6">2.3 Modificar pacote deb</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 1.1 escrever scripts {#11-write-scripts}
Escreva um script hello.sh no diretório /opt:
```
#!/bin/bash

for ((i=1; i<=3; i++))
do
    echo "hello,armsom!" >> /tmp/hello.log
    sleep 1
done
```
A função implementada por este script é imprimir o "Hello, ArmSoM!" string três vezes por segundo no arquivo /tmp/wello.log.

Adicione permissões de execução ao script:
```
chmod +x hello.sh
```

<span id="doc-section-2" className="armsom-section-anchor" />

## 1.2 criar perfil {#12-create-profile}
Crie um olá braço. arquivo de configuração de serviço no diretório/etc/systemd/system/:
```
[Unit]
Description=Hello Armsom Service
After=network.target

[Service]
Type=simple
User=armsom
ExecStart=/opt/hello.sh
Restart=no
StandardOutput=journal

[Install]
WantedBy=multi-user.target
```
O campo ExecutStart define o script de inicialização automática para o hello armsom. serviço serviço como/opt/hello.sh. Quando ativamos o hello. função de inicialização do serviço,/opt/hello.sh será executada após a inicialização

<span id="doc-section-3" className="armsom-section-anchor" />

## 1.3 ativar hello-armsom.service {#13-enable-hello-armsomservice}
Digite o comando 'sudo systemctl list unit files - type=service | grep hello' para verificar se hello.service foi adicionado à lista de serviços
```
armsom@armsom:/etc/systemd/system$ sudo systemctl list-unit-files --type=service | grep hello
hello-armsom.service                         disabled        enabled
```
Você pode ver isso Olá. o serviço está em um estado desativado. Se não houver exibição após inserir o comando acima, o serviço que você criou está com problema e precisa ser investigado cuidadosamente.
Recarregue o systemd e ative os serviços:
```
# Reload systemd configuration
sudo systemctl daemon-reload

# Enable self startup upon startup
sudo systemctl enable hello-armsom.service

# Start the service immediately
sudo systemctl start hello-armsom.service

# View service status
sudo systemctl status hello-armsom.service

# View service logs
sudo journalctl -u hello-armsom.service -f
```

Digite o comando acima para ver o Olá. serviço está em execução
```
armsom@armsom:~$ sudo systemctl status hello-armsom.service
○ hello-armsom.service - Hello Armsom Service
     Loaded: loaded (/etc/systemd/system/hello-armsom.service; enabled; preset: enabled)
     Active: inactive (dead) since Thu 2026-01-08 11:30:33 CST; 3s ago
   Duration: 3.059s
    Process: 3510 ExecStart=/opt/hello.sh (code=exited, status=0/SUCCESS)
   Main PID: 3510 (code=exited, status=0/SUCCESS)
        CPU: 15ms
armsom@armsom:~$
armsom@armsom:~$ cat /tmp/hello.log
hello,armsom!
hello,armsom!
hello,armsom!
```

# 2.Instale o pacote deb {#2install-deb-package}
O pacote Deb é um pacote de instalação no sistema Linux. Às vezes, os pacotes de instalação de software Linux baixados online também aparecem na forma de pacote deb. Por ser baseado no pacote tar, ele também registra as informações de permissão do arquivo (leitura, gravação, executável), proprietário, grupo de usuários, etc.
Use o comando: ` dpkg - l ` para visualizar o sistema e quais pacotes deb estão instalados.

<span id="doc-section-4" className="armsom-section-anchor" />

## 2.1 A estrutura de composição do pacote deb {#21-the-composition-structure-of-the-deb-package}
Os pacotes Deb são geralmente divididos em duas partes:

1. O conteúdo da instalação é semelhante ao diretório raiz de Linux, indicando que o software precisa ser instalado no diretório de arquivos do sistema Linux.
2. Informações de controle (colocadas no diretório DEBIAN), geralmente existem vários arquivos no diretório DEBIAN como segue.
- Changelog: O arquivo registra informações como autor, versão e data da última atualização do pacote deb;
- Controle: O arquivo registra informações como nome do pacote, número da versão, arquitetura, mantenedor e descrição;
- Direitos autorais: O arquivo registra algumas informações de direitos autorais;
- Post script: O script que o software precisa executar após copiar os arquivos normais do diretório para o sistema.
- Arquivo Postrm: Script que precisa ser executado após a desinstalação do software.
- Entre eles, controle, pôster e pôster são arquivos necessários.

<span id="doc-section-5" className="armsom-section-anchor" />

## 2.2 Construir pacote deb {#22-build-deb-package}
Ferramentas de instalação e dependências:
```
sudo apt-get install build-essential debhelper make autoconf automake dpkg-dev fakeroot pbuilder gnupg
```
Crie o seguinte diretório e arquivos:
```
armsom@armsom:~$ tree armsom-service/
armsom-service/
├── DEBIAN
│   ├── control
│   ├── postinst
│   └── postrm
├── etc
│   └── systemd
│       └── system
│           └── hello-armsom.service
└── opt
    └── hello.sh

6 directories, 5 files
```
DEBIAN/controle:
```
Package: armsom-service
Version: 1.0.0-1
Section: utils
Priority: optional
Architecture: arm64
Depends: bash, systemd
Maintainer: armsom <armsom@example.com>
Description: Armsom
 ```
 postinst:
 ```
 #!/bin/bash

if [ "$1" = "upgrade" ] || [ "$1" = "install" ];then
    echo "armsom-service installing"
    if [ -f "/opt/hello.sh" ]; then
        chmod +x /opt/hello.sh
        echo "✓ The execution permission of/opt/hello.sh has been set"
    fi

    systemctl enable hello-armsom
    systemctl start hello-armsom
fi
```
postrm
```
#!/bin/bash
if [ "$1" = "upgrade" ] ; then
    echo "upgrade"
elif [ "$1" = "remove" ] || [ "$1" = "purge" ] ; then
    echo "remove armsom-service"
    systemctl stop hello-armsom.service
    systemctl disable hello-armsom.service
fi

```
Empacote o diretório acima em um arquivo deb e instale-o na placa usando o comando dpkg
```
dpkg-deb --build -Zgzip armsom-service armsom-service.deb
sudo dpkg -i armsom-service.deb
```

<span id="doc-section-6" className="armsom-section-anchor" />

## 2.3 Modificar pacote deb {#23-modify-deb-package}
Aqui está um método geral:
```
#Extract the file from the package to the extract/ directory
dpkg -X rkwifibt-broadcom-firmware_1.0.0-1_arm64.deb extract/

#Extract the control information of the extracted package to the extract/DEBIAN/ directory
dpkg -e rkwifibt-broadcom-firmware_1.0.0-1_arm64.deb extract/DEBIAN/

#Modify file xxx

#Repackage the modified content
dpkg-deb --build -Zgzip extract/  *****.deb
```

