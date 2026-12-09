--- 
keywords: [armsom, armsom-aim, som, maker kit, Rockchip]
sidebar_label: "Начало работы с серией AIM"
sidebar_position: 18
slug: /aim-family-started
---
описание: «Официальная техническая документация ArmSoM для руководства пользователя семейства AIM. Найдите спецификации продукта, этапы настройки, руководство по использованию и ссылки на встроенные разработки».
изображение: /img/armsom-social-card.png
# Руководство пользователя семейства AIM  {#aim-family-user-manual}

Вот перевод:

---

**Руководство пользователя AIM:** Это руководство помогает пользователям понять основы использования комплекта разработки AIM и необходимые приготовления. Начните использовать модуль AI 🚀

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">Начало работы</a><a href="#doc-section-2">Использование интерфейса</a><a href="#doc-section-3">Запись образа системы</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## Начало работы {#getting-started}

Прежде чем начать использовать комплект разработки AIM, подготовьте следующее:

### Подготовка инструментов {#tools-preparation}
* Источник питания
* Установка системы (выберите один)
  * Встроенная загрузка eMMC
    * USB Кабель для передачи данных Type-C: запись образа в комплект разработки AIM через порт Type-C. Для подключения комплекта разработки AIM к ПК вам понадобится кабель для передачи данных Type-C.
  * Загрузка карты MicroSD/TF
    * Карта MicroSD/TF: класса 10 или выше, минимум 8GB SDHC и устройство для чтения карт.
    * Ниже представлены высокоскоростные TF-карты, протестированные и проверенные командой ArmSoM:
      * SanDisk 32GB TF (MicroSD) (рекомендуется для разработчиков)
      * Видеорегистратор SanDisk 32GB TF (MicroSD) и карта видеонаблюдения (рекомендуется для долгосрочной эксплуатации)
      * SanDisk TF 8G microSD класса 10 
      * SanDisk TF 128G MicroSD класса 10 XC TF 128G 48MB/S

Вы можете настроить комплект разработки AIM как интерактивный настольный компьютер или автономный компьютер, доступ к которому возможен только через сеть. Чтобы настроить комплект разработки AIM в качестве автономного компьютера, настройте имя хоста, учетную запись пользователя, сетевое подключение и SSH при первой установке ОС. Если вы хотите использовать комплект разработки AIM напрямую, вам потребуются следующие дополнительные аксессуары:

**Дополнительные элементы**
* Клавиатура и мышь
* HDMI монитор и HDMI кабель
* Монитор DP и кабель DP
* Ethernet-кабель
* Модуль камеры
  * Рекомендуется использовать [камера-модуль1](./armsom-camera-module1).
* ЖК-дисплей
  * Рекомендуется использовать [Дисплей 10 HD](./armsom-display-10-hd).

### Источник питания {#power-supply}

В таблице ниже показаны характеристики электропитания, необходимые для питания комплекта разработки AIM. Можно использовать любой качественный блок питания, обеспечивающий правильный режим питания.

| Модель        | Рекомендуемая мощность (напряжение/ток) | Режим мощности |
| ------------ | ----------------------------------- | ---------- |
| AIM7 + АИМ-ИО | 5V/3A, 9V/2A, 12V/2A, 15V/2A       | Адаптер постоянного тока, 2.5mm |
| AIM5 + АИМ-ИО | 5V/3A, 9V/2A, 12V/2A, 15V/2A       | Адаптер постоянного тока, 2.5mm |

<span id="doc-section-2" className="armsom-section-anchor" />

## Использование интерфейса {#interface-usage}

Комплект разработки AIM поддерживает несколько образов системы, и вы можете выбрать для загрузки подходящий образ в соответствии с вашими потребностями.

:::info

Образ системы включает ядро Linux, базовые программы и т. д., которые необходимы для запуска комплекта разработки AIM, поэтому вам необходимо установить образ перед запуском продукта.

:::

### 1. Отладка последовательного порта {#1-debug-serial-port}

Подключите последовательный адаптер USB-TTL следующим образом:

![armsom-aimio-debug](/img/aim/armsom-aimio-debug.png)

<div className="armsom-image-caption">оружие-аимио-отладка</div>


| AIM-IO | Подключение | Последовательный адаптер |
| --- | --- | --- |
| **GND** (контактный номер 11) | ---> | GND |
| **RX** (контактный номер 3) | ---> | TX |
| **TX** (контактный номер 4) | ---> | RX |

### 2. Ethernet {#2-ethernet}

1. Подключите один конец кабеля Ethernet к порту Ethernet ArmSoM-AIM, а другой — к маршрутизатору с работающим сетевым подключением.
2. После запуска DHCP автоматически назначает IP-адрес интерфейсу Ethernet; никакой дополнительной настройки не требуется.
3. Используйте следующую команду в системе ArmSoM-AIM Linux, чтобы просмотреть IP-адрес:

```bash
root@armsom-aim7:/# ip a
```

Вы можете узнать IP-адрес, подключив дисплей HDMI и запустив `ip a`, используя [отладка последовательного порта](#1-debug-serial-port)или просмотрите страницу администрирования маршрутизатора. Если плата не отображается в маршрутизаторе, убедитесь, что Linux загрузился, проверьте или замените кабель Ethernet и, если возможно, попробуйте другой маршрутизатор.

:::tip

Назначение адреса DHCP на ArmSoM-AIM не требует дополнительной настройки.

:::

Использование `ping` для проверки подключения к сети. Пресса <kbd>Ctrl</kbd>+<kbd>C</kbd> чтобы остановить это.

```bash
armsom@armsom-aim7:~$ ping www.baidu.com
```

### 3. HDMI {#3-hdmi}

| Модель | AIM7 | AIM5 |
| --- | --- | --- |
| Разрешение | 8Kp60 | 4Кр120 |

1. Подключите ArmSoM-AIM к дисплею HDMI с помощью кабеля HDMI.
2. После запуска Linux вывод изображения на дисплей подтверждает, что HDMI работает.

:::tip

Большинство портов HDMI ноутбука поддерживают только вывод, а не ввод HDMI. Прежде чем подключать выход HDMI платы к ноутбуку, убедитесь, что ноутбук поддерживает вход HDMI. Если изображение не отображается, убедитесь, что вы используете изображение рабочего стола; образы сервера обеспечивают только вывод данных через терминал.

:::

### 4. ДисплейПорт {#4-displayport}

| Модель | AIM7 | AIM5 |
| --- | --- | --- |
| Разрешение | 4Kp60 | 4Kp60 |

1. Подключите ArmSoM-AIM к дисплею DisplayPort с помощью кабеля DP.
2. После запуска Linux вывод изображения на дисплей подтверждает, что интерфейс DP работает.

### 5. USB {#5-usb}

| Модель | AIM7 |
| --- | --- |
| USB | 1 × Тип-C 2.0, 4 × USB 3.0 |

:::info

Вы можете подключить концентратор USB, чтобы расширить количество портов USB.

:::

#### Проверьте мышь или клавиатуру USB {#test-a-usb-mouse-or-keyboard}

1. Подключите клавиатуру или мышь USB к порту ArmSoM-AIM USB.
2. Подключите ArmSoM-AIM к дисплею HDMI.
3. Если вы можете управлять системой с помощью клавиатуры или мыши, порт USB работает. Для мыши требуется изображение рабочего стола.

#### Проверьте устройство хранения данных USB {#test-a-usb-storage-device}

1. Подключите флэш-накопитель USB или внешний диск USB к порту ArmSoM-AIM USB.
2. Следующая команда должна отобразить `sdX` устройство, когда диск распознается:

```bash
armsom@armsom-aim7:/# cat /proc/partitions | grep "sd*"
```

3. Подключите диск для просмотра его файлов:

```bash
armsom@armsom-aim7:/# sudo mount /dev/sda1 /test/
```

4. Использование `df -h` проверить емкость и точку монтирования.

#### USB Камера {#usb-camera}

1. Подключите камеру USB, поддерживающую UVC, к порту ArmSoM-AIM USB.
2. Использование `v4l2-ctl --list-devices` для идентификации узла устройства камеры, например `/dev/video0`.
3. В сеансе рабочего стола USB-камеру можно открыть напрямую через Cheese/guvcview. Инструкции приведены в разделе [ArmSoM Приложения для камеры](../Advanced%20Manual/2.armsom-camera.md).

![sige-usb-cam](/img/general-tutorial/sige-usb-cam.webp)

<div className="armsom-image-caption">Sige-USB-камера</div>

Вы также можете просмотреть, захватить изображение или записать видео с помощью GStreamer:

```bash
gst-launch-1.0 v4l2src device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw,format=NV12,width=1920,height=1080 ! xvimagesink
```


<span id="doc-section-3" className="armsom-section-anchor" />

## Запись образа системы {#system-image-burning}

### 1. Получение образа системы {#1-obtaining-the-system-image}

Посетите страницу ресурсов Baidu Cloud, чтобы получить образ системы: [Облачная ссылка Baidu](https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms)

:::tip
1. Учетная запись/пароль по умолчанию для официального образа — Armsom/armsom, root/root.
2. Система Debian адаптирована и скомпилирована с использованием SDK, предоставленного RK, что делает ее более подходящей для пользователей, которым нужен интернет-провайдер, графический процессор, кодек и NPU. Его можно записать на eMMC с помощью RKDevTool или на SD-карту с помощью SDDiskTool.
3. Ubuntu, Armbian и OpenWrt — это дополнительные опции, предоставляемые ArmSoM для энтузиастов открытого исходного кода.

:::

### 2. Горящие системы Ubuntu, Armbian, OpenWrt {#2-burning-ubuntu-armbian-openwrt-systems}

#### 2.1. Запись на microSD с помощью картридера {#21-burning-to-microsd-using-a-card-reader}

**Запись образа ОС на microSD через Etcher**

Этот метод подходит для записи системы на SD-карту и доступен в операционных системах Windows, macOS и Linux x64.

:::tip
подсказка Подготовка
    1. A microSD card
    2. An SD card reader
    3. Download the Ubuntu/Armbian/OpenWrt system image for the respective product.
    4. Insert the SD card into the SD card reader, then insert the SD card reader into the computer's USB port.
:::

**Запись образа ОС на microSD через Etcher**

1. Загрузите balenaEtcher с сайта [официальный сайт балены](https://etcher.balena.io/)и выберите подходящую хост-систему. Версия Linux имеет формат AppImage.

2. Вставьте карту MicroSD в устройство чтения карт MicroSD.

3. Откройте окно Etcher, сначала выберите «Прошить из файла», найдите место, куда вы загрузили изображение, и дважды щелкните его, чтобы выбрать.

![balenaEtcher-flash-from-file](/img/tools/balenaEtcher-flash-from-file.png)

<div className="armsom-image-caption">balenaEtcher-flash-из-файла</div>


4. Затем нажмите «Выбрать цель» и выберите карту MicroSD, которую хотите записать.
5. Нажмите «Прошить» и дождитесь завершения процесса записи. Это займет некоторое время.
6. Как только запись завершится успешно, она будет выглядеть так, как показано на рисунке ниже:

![balenaEtcher-flash-success](/img/tools/balenaEtcher-flash-success.png)

<div className="armsom-image-caption">balenaEtcher-flash-успех</div>


:::tip
 Не удалось записать
    1. On Windows, burning the image requires running "as administrator," and some Linux users may need to use the chmod command to make it executable.
    2. If there is an error during the burning process, please try again.
:::

**Запись образа ОС на microSD через Win32DiskImager**

1. [Скачать](https://win32diskimager.org/) инструмент Win32DiskImager.
2. Откройте Win32DiskImager.
3. Нажмите кнопку со значком папки и выберите изображение, которое хотите записать.
4. После выполнения вышеуказанных шагов нажмите кнопку «Записать», чтобы начать запись образа, затем дождитесь завершения процесса записи.

#### 2.2. Запись на eMMC через кабель USB (Windows) {#22-burning-to-emmc-via-usb-cable-windows}

##### 2.2.1. Приобретение и установка инструмента {#221-tool-acquisition-and-installation}

Для записи образа в eMMC необходимо использовать RKDevTool и RK Driver Assistant (DriverAssistant).

Нажмите, чтобы войти по ссылке: [Облачная ссылка Baidu](https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms)

![baidu-flash-tool](/img/general-tutorial/baidu-flash-tool.jpeg)

<div className="armsom-image-caption">Baidu-flash-инструмент</div>


###### 2.2.2. Установка DriverAssistant {#222-installing-driverassistant}

Разархивируйте пакет программного обеспечения DriverAssistant и дважды щелкните DriverInstall.exe, чтобы войти в интерфейс установки драйверов.

Нажмите «Установить драйвер», чтобы начать установку драйвера. Если вы не уверены, была ли установлена ​​предыдущая версия драйвера, сначала нажмите «Удалить драйвер», чтобы удалить старую версию, затем нажмите «Установить драйвер».

![install-driver-assitant](/img/general-tutorial/install-driver-assitant.png)

<div className="armsom-image-caption">помощник по установке драйверов</div>


###### 2.2.3. Установка RKDevTool {#223-installing-rkdevtool}

RKDevTool — это специальный инструмент для записи USB для Rockchip, доступный на платформе Windows, который можно использовать для загрузки системных образов в продукт через интерфейс USB.

После распаковки пакета вы сможете использовать его без установки. Дважды щелкните RKDevTool.exe, чтобы войти в интерфейс программного обеспечения.

Программное обеспечение в основном состоит из трех разделов: «Загрузка образа» (запись образа по адресу), «Обновление прошивки» и «Дополнительные функции».

##### 2.1.4. Запись образа в режиме MASKROM/Loader {#214-burning-image-in-maskromloader-mode}

Этот режим подходит для продуктов, которые еще не были записаны вместе с системой или где записанная система повреждена и не может работать. **(подходит для всех ситуаций).**

Откройте инструмент записи RKDevTool и установите продукт в режим записи.

**Вход в режим загрузчика**
```
1. Prepare a Type-C cable for burning the image.
2. Disconnect all cables that might power the product, such as the power cable, USB cable, etc.
3. Use a Type-C cable to connect the product's OTG interface to a USB port on the computer, then open the RKDevTool software.
4. Short pin 10 (FC REC) and pin 9 (GND) on the 12-pin connector, then power the product via DC.
5. Wait for the software to prompt "Loader device found" (as shown below), then release the buttons.
6. If unsuccessful, repeat steps 2-5.
```

**Вход в режим MASKROM**
```
1. Prepare a Type-C cable for burning the image.
2. Disconnect all cables that might power the product, such as the power cable, USB cable, etc.
3. Use a Type-C cable to connect the product's OTG interface to a USB port on the computer, then open the RKDevTool software.
4. Short the solder points on the core board, then power the product via DC.
5. Wait for the software to prompt "Loader device found" (as shown below), then release the buttons.
6. If unsuccessful, repeat steps 2-5.
```

![aim7-maskrom](/img/aim/aim7-maskrom.png)

<div className="armsom-image-caption">aim7-маскром</div>


Начинаем прожигать систему:

![rkdevtool-install-emmc](/img/general-tutorial/rkdevtool-install-emmc.png)

<div className="armsom-image-caption">rkdevtool-install-emmc</div>


1. Выберите опцию «Загрузить изображение».
2. Убедитесь, что плата перешла в режим MASKROM/Loader.
3. Щелкните пустые ячейки, чтобы выбрать файлы MiniLoaderAll и Image для использования. Соответствующие файлы MiniLoaderAll и Image хранятся в Baidu Cloud.
4. В опции «Хранилище» выберите целевой носитель «EMMC

### 3. Горящая система Debian {#3-burning-debian-system}

#### 3.1. Использование кард-ридера для записи на microSD {#31-using-a-card-reader-to-burn-to-microsd}
##### Установка SDDiskTool {#installing-sddisktool}

Чтобы записать изображение в eMMC, используйте `SDDiskTool_<version>.exe` инструмент.

Нажмите следующую ссылку, чтобы получить к ней доступ: [Облачная ссылка Baidu](https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms)

![baidu-SDDiskTool](/img/general-tutorial/baidu-sd-disk-tool.png)

<div className="armsom-image-caption">baidu-SDDiskTool</div>


После извлечения сжатого файла вы можете использовать программное обеспечение без установки. Просто дважды щелкните файл SD_Firmware_Tool.exe, чтобы открыть инструмент.

##### Запись изображения {#burning-the-image}

Откройте исполняемый файл SDDiskTool (SD_Firmware_Tool.exe) и вставьте SD-карту.

Сначала выберите правильную SD-карту, которую хотите записать. Затем установите режим функции на **SD-загрузка** и выберите изображение, которое хотите записать. Наконец, нажмите кнопку «Создать», чтобы начать создание загрузочной SD-карты.

![SDDiskTool](/img/general-tutorial/sd-disk-tool.png)

<div className="armsom-image-caption">SDDiskTool</div>


Пожалуйста, будьте терпеливы, так как SD-карта сжигается. Чем больше изображение, тем дольше будет длиться процесс записи.

:::tip
 Примечание
1. Если вы столкнулись с ошибкой о том, что невозможно записать образ после нажатия «Создать», попробуйте закрыть окно с ошибкой и снова запустить процесс создания. Если это не помогло, попробуйте отформатировать SD-карту.
2. Прошивку, загруженную из Baidu Cloud, необходимо извлечь перед загрузкой. На ПК с Windows вам необходимо запустить инструмент с правами администратора.

:::

#### 3.2. Использование кабеля USB для записи на eMMC {#32-using-a-usb-cable-to-burn-to-emmc}

Мы будем использовать RKDevTool для записи образа и перевода продукта в режим записи.

```
1. Prepare a Type-C cable for burning the image.
2. Disconnect all cables that might power the product, such as the power cord and USB cables.
3. Connect one end of the Type-C cable to the OTG port on the product and the other end to the USB port on the computer, then open the RKDevTool software.
4. Hold down the Recovery button and power the product using the DC supply.
5. Wait for the software to indicate that a LOADER device has been detected (as shown below), then release the button.
6. If unsuccessful, repeat steps 2-5.
```

![recovery-flash-tool](/img/general-tutorial/recovery-flash-update.png)

<div className="armsom-image-caption">инструмент восстановления-flash</div>


![maskroom-flash-tool](/img/general-tutorial/maskroot-flash-update.jpg)

<div className="armsom-image-caption">маскарум-flash-инструмент</div>


Ход записи будет показан справа. После завершения инструмент уведомит вас:

![rkdevtool-success](/img/tools/rkdevtool-success.png)

<div className="armsom-image-caption">rkdevtool-успех</div>


:::tip
 Устранение неполадок при записи
Если вы столкнулись с ошибкой «Download Boot Fail» или другими ошибками в процессе записи (как показано ниже), это обычно происходит из-за плохого соединения USB, некачественных кабелей или недостаточного питания порта USB компьютера. Попробуйте заменить кабель USB или использовать другой порт USB на компьютере для устранения неполадок.

:::

:::note
 В чем разница между режимом Maskrom и режимом загрузчика?
* **Режим Маскрома**: Когда Flash еще не прописан с прошивкой, чип перейдет в режим Maskrom для первоначальной записи прошивки. Если во время разработки режим загрузчика не запускается должным образом, для записи прошивки также можно использовать режим Maskrom.
* **Режим загрузчика**: этот режим запускается во время запуска uboot при нажатии определенного контакта. В режиме загрузчика можно выполнять запись и обновление прошивки. Вы также можете записать отдельные образы разделов для облегчения отладки.

:::
