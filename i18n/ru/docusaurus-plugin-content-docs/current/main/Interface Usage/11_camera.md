---
description: "Официальная техническая документация ArmSoM по использованию камеры. Найдите спецификации продукта, этапы настройки, руководство по использованию и ссылки на встроенные разработки."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Camera Usage"]
image: /img/armsom-social-card.png
sidebar_label: "11. Использование камеры"
slug: /interface-usage/camera
sidebar_position: 11
---

# 11. Использование камеры {#11-camera-usage}

MIPI-CSI (Интерфейс мобильного промышленного процессора — последовательный интерфейс камеры) — это высокоскоростной стандарт интерфейса с низким энергопотреблением, используемый для подключения датчиков изображения и процессоров, широко применяемый в мобильных устройствах, встроенных системах и других электронных устройствах. MIPI-CSI обеспечивает быстрый и эффективный способ передачи видео и изображений высокого разрешения с модуля камеры на процессор.

Интерфейс MIPI-CSI состоит из следующих компонентов:

- Линии данных (D0, D1, D2 и т. д.): эти линии данных используются для передачи данных изображения от камеры к процессору.
- Линия синхронизации (CLK): линия синхронизации обеспечивает сигналы синхронизации между камерой и процессором.
- Приемник MIPI-CSI (CSI-Receiver): Расположенный на процессоре приемник принимает данные MIPI и тактовые сигналы.
- MIPI-CSI Transmitter (CSI-передатчик): Расположенный на камере передатчик отправляет данные изображения в процессор.
- Стандарты MIPI-CSI поддерживают разные скорости передачи данных в зависимости от конкретной реализации (например, MIPI-CSI2 или MIPI-CSI3).

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">11.1 Пример использования камеры</a><a href="#doc-section-2">11.2 RK3588 Блок-схема пути к оборудованию</a><a href="#doc-section-3">11.3 RK3588 Путь камеры:</a><a href="#doc-section-4">11.4 Анализ ссылок:</a><a href="#doc-section-5">11.5 Проверьте информацию о камере.</a><a href="#doc-section-6">11.6 Камера предварительного просмотра</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 11.1 Пример использования камеры {#111-camera-usage-example}

### 11.1.1 Значки для камеры {#1111-camera-pins}

Продукты ArmSoM с поддержкой MIPI-CSI совместимы с [ArmSoM модуль камеры1](./armsom-camera-module1).

В продуктах ArmSoM контакт MIPI-CSI 1 подключается к контакту 1 модуля камеры.

![cm5-camera](/img/general-tutorial/interface-usage/cm5-camera.png)

<div className="armsom-image-caption">cm5-камера</div>


### 11.1.2 Включение интерфейса связи камеры {#1112-enabling-camera-communication-interface}

В операционной системе Ubuntu/debian файл /boot/uEnv/uEnv. txt используется для настройки параметров запуска системы и плагинов дерева устройств. Вы можете отредактировать этот файл, чтобы включить или отключить наложение дерева устройств MIPI-CSI.

Чтобы проверить или включить наложение дерева устройств, связанных с MIPI-CSI, выполните следующие действия:

- **Просмотр конфигурации наложения дерева устройств**

Открыть файл: Откройте файл /boot/uEnv/uEnv. txt через терминал, например:

```bash
root@armsom:/home/armsom# sudo vi /boot/uEnv/uEnv.txt
```

Вот пример активацииarmom-sige5-camera-ov13850-cs0. Чтобы открытьarmom-sige5-camera-ov13850-cs0, используйте следующее:

```
# CAM0
dtoverlay=/dtb/overlay/rk3576-armsom-sige5-camera-ov13850-cs0-overlay.dtbo
# CAM1
dtoverlay=/dtb/overlay/rk3576-armsom-sige5-camera-ov13850-cs1-overlay.dtbo
```

Удалите `#` перед dtoverlay, после редактирования сохраните файл и выйдите из редактора, чтобы перезагрузить систему, чтобы настройки вступили в силу:

```bash
// Run sync first
armsom@armsom:/boot# sync
armsom@armsom:/boot# sudo reboot
```

:::tip
- **Q:** Если я выключу систему напрямую, существует ли риск того, что файл не будет изменен или система наложения не запустится?
- **A:** При выключении питания или принудительном завершении работы существует вероятность того, что файлы не были синхронизированы из памяти (ОЗУ) в хранилище (например, жесткий диск или твердотельный накопитель). Операционная система обычно хранит данные в памяти и периодически записывает их на диск. Чтобы избежать этой проблемы, рекомендуется запустить `sync` перед выключением, чтобы убедиться, что все данные записаны на диск перед выключением или завершением работы.

:::

- **Убедитесь, что ArmSoM Camera-Module1 включен.**

После включения `armsom-camera-module1` наложение дерева устройств и перезагрузка платы. После подключения и включения модуля камеры вы можете проверить журнал загрузки.

```
armsom@armsom:~$ dmesg | grep ov13850
[    3.481341] platform csi2-dphy3: Fixed dependency cycle(s) with /i2c@2ac70000/ov13850_1@10
[    3.482159] platform csi2-dphy0: Fixed dependency cycle(s) with /i2c@2ac80000/ov13850@10
[    3.574146] ov13850 5-0010: driver version: 00.01.05
[    3.574179] ov13850 5-0010: Failed to get power-gpios, maybe no use
[    3.574217] ov13850 5-0010: Looking up avdd-supply from device tree
[    3.574225] ov13850 5-0010: Looking up avdd-supply property in node /i2c@2ac80000/ov13850@10 failed
[    3.574256] ov13850 5-0010: supply avdd not found, using dummy regulator
[    3.574332] ov13850 5-0010: Looking up dovdd-supply from device tree
[    3.574340] ov13850 5-0010: Looking up dovdd-supply property in node /i2c@2ac80000/ov13850@10 failed
[    3.574358] ov13850 5-0010: supply dovdd not found, using dummy regulator
[    3.574383] ov13850 5-0010: Looking up dvdd-supply from device tree
[    3.574390] ov13850 5-0010: Looking up dvdd-supply property in node /i2c@2ac80000/ov13850@10 failed
[    3.574407] ov13850 5-0010: supply dvdd not found, using dummy regulator
[    3.574433] ov13850 5-0010: could not get default pinstate
[    3.574438] ov13850 5-0010: could not get sleep pinstate
[    3.579394] ov13850 5-0010: Detected OV00d850 sensor, REVISION 0xb2
[    3.619842] ov13850 5-0010: Consider updating driver ov13850 to match on endpoints
[    3.619848] rockchip-csi2-dphy csi2-dphy0: dphy0 matches m00_b_ov13850 5-0010:bus type 5
```

<span id="doc-section-2" className="armsom-section-anchor" />

## 11.2 RK3588 Блок-схема пути к оборудованию {#112-rk3588-hardware-path-block-diagram}

![rockchip-camera-hardware-phy](/img/general-tutorial/interface-usage/camera-hardware-phy.png)

<div className="armsom-image-caption">Rockchip-камера-аппаратное обеспечение-phy</div>


- RK3588 поддерживает аппаратные модули ISP 2, и каждое устройство ISP может виртуализировать несколько виртуальных узлов. Программное обеспечение поочередно считывает данные изображения из DDR для каждого пути и обрабатывает их через интернет-провайдера. Для многокамерных решений рекомендуется равномерно распределять поток данных между двумя интернет-провайдерами.

- Обратное чтение: относится к данным, которые собираются в DDR после прохождения VICAP, и после того, как приложение получает данные, адрес буфера передается интернет-провайдеру, а затем интернет-провайдер получает данные изображения из DDR.

<span id="doc-section-3" className="armsom-section-anchor" />

## 11.3 RK3588 Путь камеры: {#113-rk3588-camera-path}

**Поддержка нескольких датчиков:**

- Один аппаратный интернет-провайдер поддерживает до 4 мультиплексированных путей, а поддерживаемые разрешения для мультиплексирования интернет-провайдера следующие:
- 2 мультиплексированные пути: максимальное разрешение 3840x2160, конфигурация, соответствующая DTS, 2 rkisp_vir устройства.
- Мультиплексированные пути 3 или 4: максимальное разрешение 2560x1536, устройства, соответствующие конфигурации DTS 3 или 4 rkisp_vir.
- Аппаратное обеспечение поддерживает сбор до 7 путей датчиков: 6 MIPI + 1 DVP, а программный путь для нескольких датчиков выглядит следующим образом:

**На следующей схеме показана ссылка для подключения камеры RK3588, которая может поддерживать до 7 камер.**
![rockchip-camera-entity](/img/general-tutorial/interface-usage/camera-entity.png)

<div className="armsom-image-caption">Rockchip-камера-объект</div>


<span id="doc-section-4" className="armsom-section-anchor" />

## 11.4 Анализ ссылок: {#114-link-analysis}

![rockchip-camera-entity-single](/img/general-tutorial/interface-usage/camera-entity-single.png)

<div className="armsom-image-caption">Rockchip-камера-объект-сингл</div>


- На рисунке: mipi camera2 ---&gt; <font color="red" size="3">csi2_dphy1</font> ---> mipi2_csi2 ---> rkcif_mipi_lvds2--->rkcif_mipi_lvds2_sditf --->rkisp0_vir2

- Соответствующий узел: imx415 ---&gt; <font color="red" size="3">csi2_dphy0</font> ---> mipi2_csi2 ---> rkcif_mipi_lvds2--->rkcif_mipi_lvds2_sditf --->rkisp0_vir2

- Связь связей: датчик ---&gt; csi2 dphy ----&gt; хост mipi csi ---&gt; vicap

- Анализ надежного соединения: датчик камеры ---&gt; dphy ---&gt; модуль mipi_csi2 анализирует протокол mipi ---&gt; vicap <font color="red" size="3">(узел rkcif представляет vicap)</font>

- Анализ пунктирной ссылки: vicap ---&gt; rkcif_mipi_lvds2_sditf ---&gt; isp

:::tip

Связь между каждым узлом vicap и интернет-провайдером обозначается узлом XXX_sditf, который виртуально создается для соответствия этой связи.

:::


<span id="doc-section-5" className="armsom-section-anchor" />

## 11.5 Проверьте информацию о камере. {#115-check-camera-information}

### 11.5.1 Проверьте, установлена ли камера на шине I2C. {#1151-check-if-camera-is-mounted-on-the-i2c-bus}

```bash
root@armsom:/# i2cdetect -y 5
     0  1  2  3  4  5  6  7  8  9  a  b  c  d  e  f
00:                         -- -- -- -- -- -- -- --
10: UU -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
20: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
30: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
40: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
50: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
60: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
70: -- -- -- -- -- -- -- --
```

### 11.5.2 Проверить топологию {#1152-check-topology}

```bash
root@armsom:/home/armsom# media-ctl -d /dev/media0 -p
```

### 11.5.3 Проверить файлы в файловой системе Sys {#1153-check-files-in-sys-filesystem}

Ядро назначает файлы описания информации об устройстве для камеры в `/sys/class/video4linux` каталог.

```bash
armsom@armsom:~$ grep ov13850 /sys/class/video4linux/v*/name
/sys/class/video4linux/v4l-subdev2/name:m00_b_ov13850 5-0010
```

Найдите соответствующий видеоузел Камеры:

```bash
armsom@armsom:~$ grep "" /sys/class/video4linux/v*/name | grep mainpath
/sys/class/video4linux/video22/name:rkisp_mainpath
/sys/class/video4linux/video31/name:rkisp_mainpath
```

В ArmSoM-Sige5 узлами с двумя камерами являются: video22 и video31.

### 11.5.4 Найти все устройства с камерами {#1154-find-all-camera-devices}


<details className="armsom-long-code"><summary>Развернуть полный код/команды и вывод (полный оригинал)</summary>

```bash
armsom@armsom:~$ v4l2-ctl --list-devices
rkisp-statistics (platform: rkisp):
        /dev/video29
        /dev/video30
        /dev/video38
        /dev/video39

rkcif-mipi-lvds2 (platform:rkcif):
        /dev/media0
        /dev/media1

rkcif (platform:rkcif-mipi-lvds2):
        /dev/video0
        /dev/video1
        /dev/video2
        /dev/video3
        /dev/video4
        /dev/video5
        /dev/video6
        /dev/video7
        /dev/video8
        /dev/video9
        /dev/video10

rkcif (platform:rkcif-mipi-lvds4):
        /dev/video11
        /dev/video12
        /dev/video13
        /dev/video14
        /dev/video15
        /dev/video16


        /dev/video17
        /dev/video18
        /dev/video19
        /dev/video20
        /dev/video21

rkisp_mainpath (platform:rkisp0-vir0):
        /dev/video22
        /dev/video23
        /dev/video24
        /dev/video25
        /dev/video26
        /dev/video27
        /dev/video28
        /dev/media2

rkisp_mainpath (platform:rkisp1-vir1):
        /dev/video31
        /dev/video32
        /dev/video33
        /dev/video34
        /dev/video35
        /dev/video36
        /dev/video37
        /dev/media3
```

</details>


Здесь, `/dev/video22` и `/dev/video31` являются устройствами камеры.

### 11.5.5 Проверьте поддерживаемые форматы для предварительной версии {#1155-check-supported-formats-for-preview}

Ниже приведен результат запроса камеры ov13850 на узле video22:

```bash
root@armsom:/# v4l2-ctl -d /dev/video22 --list-formats-ext
ioctl: VIDIOC_ENUM_FMT
        Type: Video Capture Multiplanar

        [0]: 'UYVY' (UYVY 4:2:2)
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
        [1]: 'NV16' (Y/UV 4:2:2)
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
        [2]: 'NV61' (Y/VU 4:2:2)
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
        [3]: 'NV21' (Y/VU 4:2:0)
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
        [4]: 'NV12' (Y/UV 4:2:0)
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
        [5]: 'NM21' (Y/VU 4:2:0 (N-C))
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
        [6]: 'NM12' (Y/UV 4:2:0 (N-C))
                Size: Stepwise 32x32 - 2112x1568 with step 8/8
```

### 11.5.6 Vпросмотреть всю информацию об устройстве {#1156-view-all-device-information}


<details className="armsom-long-code"><summary>Развернуть полный код/команды и вывод (полный оригинал)</summary>

```bash
root@armsom:/# v4l2-ctl --all --device /dev/video22
Driver Info:
        Driver name      : rkisp_v10
        Card type        : rkisp_mainpath
        Bus info         : platform:rkisp-vir1
        Driver version   : 2.9.0
        Capabilities     : 0x84201000
                Video Capture Multiplanar
                Streaming
                Extended Pix Format
                Device Capabilities
        Device Caps      : 0x04201000
                Video Capture Multiplanar
                Streaming
                Extended Pix Format
Media Driver Info:
        Driver name      : rkisp-vir1
        Model            : rkisp0
        Serial           :
        Bus info         : platform:rkisp-vir1
        Media version    : 6.1.99
        Hardware revision: 0x00000000 (0)
        Driver version   : 6.1.99
Interface Info:
        ID               : 0x03000007
        Type             : V4L Video
Entity Info:
        ID               : 0x00000006 (6)
        Name             : rkisp_mainpath
        Function         : V4L2 I/O
        Pad 0x01000009   : 0: Sink
          Link 0x0200000a: from remote pad 0x1000004 of entity 'rkisp-isp-subdev' (Unknown V4L2 Sub-Device): Data, Enabled
Priority: 2
Format Video Capture Multiplanar:
        Width/Height      : 2112/1568
        Pixel Format      : 'NV12' (Y/UV 4:2:0)
        Field             : None
        Number of planes  : 1
        Flags             :
        Colorspace        : Default
        Transfer Function : Default
        YCbCr/HSV Encoding: Default
        Quantization      : Full Range
        Plane 0           :
           Bytes per Line : 2112
           Size Image     : 4967424
Selection Video Capture: crop, Left 0, Top 0, Width 2112, Height 1568, Flags:
Selection Video Capture: crop_bounds, Left 0, Top 0, Width 2112, Height 1568, Flags:
Selection Video Output: crop, Left 0, Top 0, Width 2112, Height 1568, Flags:
Selection Video Output: crop_bounds, Left 0, Top 0, Width 2112, Height 1568, Flags:

Image Processing Controls

                     pixel_rate 0x009f0902 (int64)  : min=0 max=1000000000 step=1 default=1000000000 value=120000000 flags=read-only, volatile
```

</details>


### 11.5.7 Переключиться на другие разрешения {#1157-switch-to-other-resolutions}

OV13850 поддерживает несколько разрешений вывода, по умолчанию — 2112/1568. Теперь измените выходное разрешение на 4224x3136.
```
media-ctl -d /dev/media0 --set-v4l2 '"m00_b_ov13850 5-0010":0[fmt:SBGGR10_1X10/4224x3136]'
media-ctl -d /dev/media2 --set-v4l2 '"rkcif-mipi-lvds1":0[fmt:SBGGR10_1X10/4224x3136]'
```
Другие разрешения также можно установить так же, как указано выше.

### 11.5.8 Захват камеры {#1158-camera-capture}
В ArmSoM Sige7 команда предварительного просмотра для камеры:

- Запустите службу RKAIQ 3A:

```bash
systemctl restart rkaiq_3A.service
```
- скриншот:
```bash
v4l2-ctl -d /dev/video22 --set-fmt-video=width=2112,height=1568,pixelformat=NV12 --stream-mmap=3 --stream-skip=30 --stream-to=/mnt/output.yuv --stream-count=1 --stream-poll
```
Таким образом, вы можете использовать ISP для обработки файла yuv с хорошими результатами.

![rockchip-camera-gts](/img/general-tutorial/interface-usage/camera-gts.png)

<div className="armsom-image-caption">Rockchip-камера-GTS</div>


<span id="doc-section-6" className="armsom-section-anchor" />

## 11.6 Камера предварительного просмотра {#116-preview-camera}
Следующие форматы команд, разрешения и частоты кадров могут быть изменены в соответствии с фактическими потребностями:
```bash
gst-launch-1.0 v4l2src device=/dev/video22 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videoconvert ! \
    autovideosink

gst-launch-1.0 v4l2src device=/dev/video31 ! \
    video/x-raw,format=NV12,width=2112,height=1568,framerate=30/1 ! \
    videoconvert ! \
    autovideosink
```

## 11.7 Разработка приложений для камеры {#117-camera-application-development}

Клиенты могут разрабатывать приложения, связанные с камерами, в соответствии со своими потребностями. Ниже приведен пример приложения с двумя камерами, разработанного с использованием QT:

![rockchip-camera-two](/img/general-tutorial/interface-usage/camera-two.png)

<div className="armsom-image-caption">Rockchip-камера-два</div>


:::tip

В настоящее время система Armbian не поддерживает услуги 3A, поэтому коррекцию ISP для калибровки изображения камеры невозможно активировать. Клиенты, которым требуется функциональность камеры, могут использовать систему Debian, которая официально поддерживается Rockchip. Если камера не поддерживается Debian, клиенты могут обратиться за помощью в официальную службу поддержки ArmSoM.

:::
