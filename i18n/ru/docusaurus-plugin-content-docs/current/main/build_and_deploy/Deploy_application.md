---
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Deploy application"]
image: /img/armsom-social-card.png
sidebar_label: "4. Развернуть приложение"
slug: /build-system-image/Deploy application
sidebar_position: 4
---

# 1. Развернуть приложение {#1-deploy-application}
Нам часто приходится создавать приложение и автоматически запускать его при загрузке. Этого можно добиться, настроив службу Systemd. Ниже я буду использовать создание простого hello.service в качестве примера, который поможет вам настроить собственный сервис Systemd на плате ArmSoM.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">1.1 писать сценарии</a><a href="#doc-section-2">1.2 создать профиль</a><a href="#doc-section-3">1.3 включить hello-armsom.service</a><a href="#doc-section-4">2.1 Состав пакета deb.</a><a href="#doc-section-5">2.2 Сборка deb-пакета</a><a href="#doc-section-6">2.3 Изменить пакет deb</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 1.1 писать сценарии {#11-write-scripts}
Напишите скрипт hello.sh в каталоге /opt:
```
#!/bin/bash

for ((i=1; i<=3; i++))
do
    echo "hello,armsom!" >> /tmp/hello.log
    sleep 1
done
```
Функция, реализуемая этим скриптом, заключается в печати сообщения «Привет, ArmSoM!» три раза в секунду в файл /tmp/wello.log.

Добавьте разрешения на выполнение скрипту:
```
chmod +x hello.sh
```

<span id="doc-section-2" className="armsom-section-anchor" />

## 1.2 создать профиль {#12-create-profile}
Создайте приветственное сообщение. файл конфигурации службы в каталоге /etc/systemd/system/:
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
Поле ExecutStart определяет самозапускающийся сценарий для helloarmom. сервисное обслуживание как/opt/hello.sh. Когда мы включаем hello. функция запуска службы /opt/hello.sh будет выполнена после запуска

<span id="doc-section-3" className="armsom-section-anchor" />

## 1.3 включить hello-armsom.service {#13-enable-hello-armsomservice}
Введите команду 'sudo systemctl list unit files - type=service | grep hello', чтобы проверить, добавлен ли hello.service в список служб.
```
armsom@armsom:/etc/systemd/system$ sudo systemctl list-unit-files --type=service | grep hello
hello-armsom.service                         disabled        enabled
```
Вы можете видеть это Привет. служба находится в отключенном состоянии. Если после ввода приведенной выше команды дисплей не отображается, значит, в созданной вами службе возникла проблема, и ее необходимо тщательно изучить.
Перезагрузите systemd и включите службы:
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

Введите команду выше, чтобы увидеть сообщение Hello. служба работает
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

# 2.Установить пакет deb. {#2install-deb-package}
Пакет Deb — это установочный пакет в системе Linux. Иногда установочные пакеты программного обеспечения Linux, загруженные онлайн, также появляются в виде deb-пакета. Поскольку он основан на пакете tar, он также записывает информацию о разрешениях файла (чтение, запись, исполняемый файл), владельце, группе пользователей и т. д.
Используйте команду: ` dpkg - l ` для просмотра системы и установленных пакетов deb.

<span id="doc-section-4" className="armsom-section-anchor" />

## 2.1 Состав пакета deb. {#21-the-composition-structure-of-the-deb-package}
Пакеты Deb обычно делятся на две части:

1. Содержимое установки аналогично корневому каталогу Linux, что указывает на то, что программное обеспечение необходимо установить в файловый каталог в системе Linux.
2. Управляющая информация (размещается в каталоге DEBIAN), обычно в каталоге DEBIAN имеется несколько файлов следующим образом.
- Журнал изменений: файл записывает такую информацию, как автор, версия и дата последнего обновления пакета deb;
- Управление: в файле записывается такая информация, как имя пакета, номер версии, архитектура, сопровождающий и описание;
- Авторское право: в файле записана некоторая информация об авторских правах;
- Постскриптум: сценарий, который программа должна выполнить после копирования обычных файлов каталога в систему.
- Файл Postrm: сценарий, который необходимо выполнить после удаления программного обеспечения.
- Среди них необходимые файлы — control, Poster и Poster.

<span id="doc-section-5" className="armsom-section-anchor" />

## 2.2 Сборка deb-пакета {#22-build-deb-package}
Инструменты установки и зависимости:
```
sudo apt-get install build-essential debhelper make autoconf automake dpkg-dev fakeroot pbuilder gnupg
```
Создайте следующий каталог и файлы:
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
ДЕБИАН/контроль:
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
Упакуйте указанный выше каталог в файл deb и установите его на плату с помощью команды dpkg.
```
dpkg-deb --build -Zgzip armsom-service armsom-service.deb
sudo dpkg -i armsom-service.deb
```

<span id="doc-section-6" className="armsom-section-anchor" />

## 2.3 Изменить пакет deb {#23-modify-deb-package}
Вот общий метод:
```
#Extract the file from the package to the extract/ directory
dpkg -X rkwifibt-broadcom-firmware_1.0.0-1_arm64.deb extract/

#Extract the control information of the extracted package to the extract/DEBIAN/ directory
dpkg -e rkwifibt-broadcom-firmware_1.0.0-1_arm64.deb extract/DEBIAN/

#Modify file xxx

#Repackage the modified content
dpkg-deb --build -Zgzip extract/  *****.deb
```

