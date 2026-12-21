---
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Deploy application"]
image: /img/armsom-social-card.png
sidebar_label: "4. Implementar aplicación"
slug: /build-system-image/Deploy application
sidebar_position: 4
---

# 1. Implementar aplicación {#1-deploy-application}
A menudo tenemos la necesidad de crear una aplicación y hacer que se inicie automáticamente al arrancar. Esto se puede lograr configurando un servicio Systemd. A continuación, usaré la creación de un hello-armsom.service simple como ejemplo para guiarlo en la configuración de su propio servicio Systemd en una placa ArmSoM.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">1.1 escribir guiones</a><a href="#doc-section-2">1.2 crear perfil</a><a href="#doc-section-3">1.3 habilitar hello-armsom.service</a><a href="#doc-section-4">2.1 La estructura de composición del paquete deb</a><a href="#doc-section-5">2.2 Construir paquete deb</a><a href="#doc-section-6">2.3 Modificar paquete deb</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 1.1 escribir guiones {#11-write-scripts}
Escriba un script hello.sh en el directorio /opt:
```
#!/bin/bash

for ((i=1; i<=3; i++))
do
    echo "hello,armsom!" >> /tmp/hello.log
    sleep 1
done
```
El script añade `hello,armsom!` a `/tmp/hello.log` una vez por segundo, tres veces en total.

Agregue permisos de ejecución al script:
```
chmod +x hello.sh
```

<span id="doc-section-2" className="armsom-section-anchor" />

## 1.2 crear perfil {#12-create-profile}
Cree el archivo de servicio `/etc/systemd/system/hello-armsom.service`.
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
`ExecStart` indica a systemd que ejecute `/opt/hello.sh` al iniciar `hello-armsom.service`.

<span id="doc-section-3" className="armsom-section-anchor" />

## 1.3 habilitar hello-armsom.service {#13-enable-hello-armsomservice}
Ejecute el siguiente comando para comprobar si systemd incluye `hello-armsom.service` en la lista.
```
armsom@armsom:~$ sudo systemctl list-unit-files --type=service | grep hello
hello-armsom.service                         disabled        enabled
```
En el ejemplo, `hello-armsom.service` aparece como `disabled`. Si no aparece, compruebe el nombre y la ubicación del archivo.
Vuelva a cargar systemd y habilite los servicios:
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

Ingrese el comando anterior para ver Hola. el servicio está funcionando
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

# 2.Instalar paquete deb {#2install-deb-package}
El paquete deb es un paquete de instalación en el sistema Linux. A veces, los paquetes de instalación de software Linux descargados en línea también aparecen en forma de paquete deb. Como se basa en el paquete tar, también registra la información de permisos del archivo (lectura, escritura, ejecutable), propietario, grupo de usuarios, etc.
Utilice el comando: ` dpkg - l ` para ver el sistema y qué paquetes deb están instalados.

<span id="doc-section-4" className="armsom-section-anchor" />

## 2.1 La estructura de composición del paquete deb {#21-the-composition-structure-of-the-deb-package}
Los paquetes Deb generalmente se dividen en dos partes:

1. El contenido de la instalación es similar al directorio raíz de Linux, lo que indica que el software debe instalarse en el directorio de archivos del sistema Linux.
2. Información de control (colocada en el directorio Debian), generalmente hay varios archivos en el directorio Debian de la siguiente manera.
- Registro de cambios: el archivo registra información como el autor, la versión y la fecha de la última actualización del paquete deb;
- Control: el archivo registra información como el nombre del paquete, el número de versión, la arquitectura, el mantenedor y la descripción;
- Copyright: el archivo registra cierta información de derechos de autor;
- Post script: el script que el software necesita ejecutar después de copiar archivos de directorio normales al sistema.
- Archivo Postrm: script que debe ejecutarse después de la desinstalación del software.
- Entre ellos, control, cartel y cartel son archivos necesarios.

<span id="doc-section-5" className="armsom-section-anchor" />

## 2.2 Construir paquete deb {#22-build-deb-package}
Herramientas de instalación y dependencias:
```
sudo apt-get install build-essential debhelper make autoconf automake dpkg-dev fakeroot pbuilder gnupg
```
Cree el siguiente directorio y archivos:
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
Debian/controlar:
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
Empaquete el directorio anterior en un archivo deb e instálelo en la placa usando el comando dpkg
```
dpkg-deb --build -Zgzip armsom-service armsom-service.deb
sudo dpkg -i armsom-service.deb
```

<span id="doc-section-6" className="armsom-section-anchor" />

## 2.3 Modificar paquete deb {#23-modify-deb-package}
Aquí hay un método general:
```
#Extract the file from the package to the extract/ directory
dpkg -X rkwifibt-broadcom-firmware_1.0.0-1_arm64.deb extract/

#Extract the control information of the extracted package to the extract/DEBIAN/ directory
dpkg -e rkwifibt-broadcom-firmware_1.0.0-1_arm64.deb extract/DEBIAN/

#Modify file xxx

#Repackage the modified content
dpkg-deb --build -Zgzip extract/  *****.deb
```

