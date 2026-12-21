---
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Deploy application"]
image: /img/armsom-social-card.png
sidebar_label: "4. Deploy application"
slug: /build-system-image/Deploy application
sidebar_position: 4
---

# 1. Deploy application
We often have the need to create an application and make it start automatically upon boot. This can be achieved by setting up a Systemd service. Below, I'll use the creation of a simple hello-armsom.service as an example to guide you through setting up your own Systemd service on an ArmSoM board.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">1.1 write scripts</a><a href="#doc-section-2">1.2 create profile</a><a href="#doc-section-3">1.3 enable hello-armsom.service</a><a href="#doc-section-4">2.1 The composition structure of the deb package</a><a href="#doc-section-5">2.2 Build deb package</a><a href="#doc-section-6">2.3 Modify deb package</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 1.1 write scripts
Write a hello.sh script in the /opt directory:
```
#!/bin/bash

for ((i=1; i<=3; i++))
do
    echo "hello,armsom!" >> /tmp/hello.log
    sleep 1
done
```
The script appends `hello,armsom!` to `/tmp/hello.log` once per second, three times in total.

Add execution permissions to the script:
```
chmod +x hello.sh
```

<span id="doc-section-2" className="armsom-section-anchor" />

## 1.2 create profile
Create the service file `/etc/systemd/system/hello-armsom.service`.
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
`ExecStart` tells systemd to run `/opt/hello.sh` when `hello-armsom.service` starts.

<span id="doc-section-3" className="armsom-section-anchor" />

## 1.3 enable hello-armsom.service
Run the following command to check whether systemd lists `hello-armsom.service`.
```
armsom@armsom:~$ sudo systemctl list-unit-files --type=service | grep hello
hello-armsom.service                         disabled        enabled
```
The example shows `hello-armsom.service` as `disabled`. If the service is missing, check the file name and location.
Reload systemd and enable services:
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

Check the status of `hello-armsom.service` with the following command.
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

# 2.Install deb package
Deb package is an installation package in Linux system. Sometimes, Linux software installation packages downloaded online also appear in the form of deb package. As it is based on tar package, it also records the file's permission information (read, write, executable), owner, user group, etc.
Use the command: ` dpkg - l ` to view the system and which deb packages are installed.

<span id="doc-section-4" className="armsom-section-anchor" />

## 2.1 The composition structure of the deb package
Deb packages are generally divided into two parts:

1. The installation content is similar to the root directory of Linux, indicating that the software needs to be installed in the file directory on the Linux system.
2. Control information (placed in the Debian directory), usually there are several files in the Debian directory as follows.
- Changelog: The file records information such as the author, version, and last update date of the deb package;
- Control: The file records information such as package name, version number, architecture, maintainer, and description;
- Copyright: The file records some copyright information;
- Post script: The script that the software needs to execute after copying normal directory files to the system.
- Postrm file: Script that needs to be executed after software uninstallation.
- Among them, control, poster, and poster are necessary files.

<span id="doc-section-5" className="armsom-section-anchor" />

## 2.2 Build deb package
Installation tools and dependencies:
```
sudo apt-get install build-essential debhelper make autoconf automake dpkg-dev fakeroot pbuilder gnupg
```
Create the following directory and files:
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
Debian/control:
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
Package the above directory into a deb file and install it on the board using the dpkg command
```
dpkg-deb --build -Zgzip armsom-service armsom-service.deb
sudo dpkg -i armsom-service.deb
```

<span id="doc-section-6" className="armsom-section-anchor" />

## 2.3 Modify deb package
Here is a general method:
```
#Extract the file from the package to the extract/ directory
dpkg -X rkwifibt-broadcom-firmware_1.0.0-1_arm64.deb extract/

#Extract the control information of the extracted package to the extract/DEBIAN/ directory
dpkg -e rkwifibt-broadcom-firmware_1.0.0-1_arm64.deb extract/DEBIAN/

#Modify file xxx

#Repackage the modified content
dpkg-deb --build -Zgzip extract/  *****.deb
```

