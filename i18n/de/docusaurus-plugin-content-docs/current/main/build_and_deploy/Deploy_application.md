---
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Deploy application"]
image: /img/armsom-social-card.png
sidebar_label: "4. Anwendung bereitstellen"
slug: /build-system-image/Deploy application
sidebar_position: 4
---

# 1. Anwendung bereitstellen {#1-deploy-application}
Wir müssen oft eine Anwendung erstellen und dafür sorgen, dass sie beim Booten automatisch startet. Dies kann durch die Einrichtung eines Systemd-Dienstes erreicht werden. Im Folgenden verwende ich die Erstellung eines einfachen hello-armsom.service als Beispiel, um Sie durch die Einrichtung Ihres eigenen Systemd-Dienstes auf einem ArmSoM-Board zu führen.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">1.1 Skripte schreiben</a><a href="#doc-section-2">1.2 Profil erstellen</a><a href="#doc-section-3">1.3 aktiviere hello-armsom.service</a><a href="#doc-section-4">2.1 Die Zusammensetzungsstruktur des Deb-Pakets</a><a href="#doc-section-5">2.2 Deb-Paket erstellen</a><a href="#doc-section-6">2.3 Deb-Paket ändern</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 1.1 Skripte schreiben {#11-write-scripts}
Schreiben Sie ein hello.sh-Skript in das Verzeichnis /opt:
```
#!/bin/bash

for ((i=1; i<=3; i++))
do
    echo "hello,armsom!" >> /tmp/hello.log
    sleep 1
done
```
Das Skript schreibt `hello,armsom!` einmal pro Sekunde in `/tmp/hello.log`, insgesamt dreimal.

Fügen Sie dem Skript Ausführungsberechtigungen hinzu:
```
chmod +x hello.sh
```

<span id="doc-section-2" className="armsom-section-anchor" />

## 1.2 Profil erstellen {#12-create-profile}
Erstellen Sie die Dienstdatei `/etc/systemd/system/hello-armsom.service`.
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
`ExecStart` legt fest, dass systemd beim Start von `hello-armsom.service` das Skript `/opt/hello.sh` ausführt.

<span id="doc-section-3" className="armsom-section-anchor" />

## 1.3 aktiviere hello-armsom.service {#13-enable-hello-armsomservice}
Prüfen Sie mit dem folgenden Befehl, ob systemd `hello-armsom.service` auflistet.
```
armsom@armsom:~$ sudo systemctl list-unit-files --type=service | grep hello
hello-armsom.service                         disabled        enabled
```
Im Beispiel hat `hello-armsom.service` den Status `disabled`. Falls der Dienst fehlt, prüfen Sie Dateinamen und Speicherort.
Laden Sie systemd neu und aktivieren Sie die Dienste:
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

Geben Sie den obigen Befehl ein, um „Hallo“ anzuzeigen. Dienst läuft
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

# 2.Deb-Paket installieren {#2install-deb-package}
Das Deb-Paket ist ein Installationspaket im Linux-System. Manchmal erscheinen online heruntergeladene Linux-Softwareinstallationspakete auch in Form eines Deb-Pakets. Da es auf dem TAR-Paket basiert, zeichnet es auch die Berechtigungsinformationen der Datei (Lesen, Schreiben, ausführbar), Besitzer, Benutzergruppe usw. auf.
Verwenden Sie den Befehl: ` dpkg - l ` um das System und die installierten Deb-Pakete anzuzeigen.

<span id="doc-section-4" className="armsom-section-anchor" />

## 2.1 Die Zusammensetzungsstruktur des Deb-Pakets {#21-the-composition-structure-of-the-deb-package}
Deb-Pakete sind im Allgemeinen in zwei Teile unterteilt:

1. Der Installationsinhalt ähnelt dem Stammverzeichnis von Linux, was darauf hinweist, dass die Software im Dateiverzeichnis auf dem Linux-System installiert werden muss.
2. Steuerinformationen (im DEBIAN-Verzeichnis abgelegt), normalerweise befinden sich im DEBIAN-Verzeichnis mehrere Dateien wie folgt.
- Änderungsprotokoll: Die Datei zeichnet Informationen wie den Autor, die Version und das letzte Aktualisierungsdatum des Deb-Pakets auf;
- Kontrolle: Die Datei zeichnet Informationen wie Paketname, Versionsnummer, Architektur, Betreuer und Beschreibung auf;
- Urheberrecht: Die Datei enthält einige Urheberrechtsinformationen.
- Post-Skript: Das Skript, das die Software ausführen muss, nachdem normale Verzeichnisdateien auf das System kopiert wurden.
- Postrm-Datei: Skript, das nach der Deinstallation der Software ausgeführt werden muss.
- Darunter sind Kontrolle, Poster und Poster notwendige Dateien.

<span id="doc-section-5" className="armsom-section-anchor" />

## 2.2 Deb-Paket erstellen {#22-build-deb-package}
Installationstools und Abhängigkeiten:
```
sudo apt-get install build-essential debhelper make autoconf automake dpkg-dev fakeroot pbuilder gnupg
```
Erstellen Sie das folgende Verzeichnis und die folgenden Dateien:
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
Debian/Kontrolle:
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
Packen Sie das obige Verzeichnis in eine Deb-Datei und installieren Sie es mit dem Befehl dpkg auf dem Board
```
dpkg-deb --build -Zgzip armsom-service armsom-service.deb
sudo dpkg -i armsom-service.deb
```

<span id="doc-section-6" className="armsom-section-anchor" />

## 2.3 Deb-Paket ändern {#23-modify-deb-package}
Hier ist eine allgemeine Methode:
```
#Extract the file from the package to the extract/ directory
dpkg -X rkwifibt-broadcom-firmware_1.0.0-1_arm64.deb extract/

#Extract the control information of the extracted package to the extract/DEBIAN/ directory
dpkg -e rkwifibt-broadcom-firmware_1.0.0-1_arm64.deb extract/DEBIAN/

#Modify file xxx

#Repackage the modified content
dpkg-deb --build -Zgzip extract/  *****.deb
```

