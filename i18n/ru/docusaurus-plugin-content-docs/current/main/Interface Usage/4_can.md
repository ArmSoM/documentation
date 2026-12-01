---
description: "Официальная техническая документация ArmSoM по использованию CAN. Найдите спецификации продукта, этапы настройки, руководство по использованию и ссылки на встроенные разработки."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "CAN Usage"]
image: /img/armsom-social-card.png
sidebar_label: "4. CAN Использование"
sidebar_position: 4
---

# 4. CAN Использование {#4-can-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">4.1 Знакомство с CAN</a><a href="#doc-section-2">4.2 Пример использования CAN</a><a href="#doc-section-3">4.3 CAN Тестирование связи</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 4.1 Знакомство с CAN {#41-introduction-to-can}

Протокол CAN был разработан компанией Bosch в 1980s для удовлетворения потребностей автомобильной промышленности. Со временем он получил широкое распространение и в других областях. CAN — это протокол связи на основе сообщений, который позволяет нескольким устройствам обмениваться данными по шине. Каждое устройство (узел) может отправлять сообщения на шину, и все устройства могут получать эти сообщения.

**Ключевые особенности:**
- **Мультимастер**: CAN — это система шин с несколькими главными устройствами, в которой все узлы могут инициировать связь.
- **Возможность работы в режиме реального времени**: Протокол CAN работает в режиме реального времени, что делает его пригодным для приложений с высокой чувствительностью ко времени.
- **Отказоустойчивость**: CAN обладает высоким уровнем обнаружения ошибок и отказоустойчивостью, что позволяет ему надежно работать в суровых условиях.
- **Приоритет**: Приоритет сообщения определяется идентификатором сообщения. Чем ниже идентификатор, тем выше приоритет.

<span id="doc-section-2" className="armsom-section-anchor" />

## 4.2 Пример использования CAN {#42-example-of-using-can}

### 4.2.1 CAN Булавки {#421-can-pins}

Для примера ArmSoM-Sige7 позиция CAN в заголовке контакта 40 следующая:

[Sige7 40Распиновка PIN-кода](/ru/interface-usage/40pin#16-armsom-sige7)

| Интерфейс | Пин-код        | Функция           |
|-----------|------------|--------------------|
| CAN1_TX_M1 | 3          | CAN1_M1 Контакт передачи данных |
| CAN1_RX_M1 | 5          | CAN1_M1 Контакт для приема данных |
| CAN1_RX_M0 | 12         | CAN1_M0 Контакт передачи данных |
| CAN1_TX_M0 | 35         | CAN1_M0 Контакт для приема данных |

### 4.2.2 Аппаратные подключения {#422-hardware-connections}
Соединения между модулями CAN: **CAN_TX** соединяется с **CAN_TX**и **CAN_RX** соединяется с **CAN_RX**.

![can-real](/img/general-tutorial/interface-usage/can-real.png)

<div className="armsom-image-caption">может-реально</div>


### 4.2.3 Конфигурация ядра {#423-kernel-configuration}

- **rockchip_linux_defconfig** конфигурация:
```bash
CONFIG_CAN=y
CONFIG_CAN_DEV=y
CONFIG_CAN_ROCKCHIP=y
CONFIG_CANFD_ROCKCHIP=y
```

- Конфигурация ядра:
```bash
cd kernel
make ARCH=arm64 menuconfig
make savedefconfig
```

- Выберите: 
  - **Сетевая поддержка** → **CAN поддержка подсистемы шины** (`*`)
  - **CAN Драйверы устройств** (`*`) → **Драйверы платформы CAN с поддержкой Netlink** (`*`)

![can-config](/img/general-tutorial/interface-usage/can-config.png)

<div className="armsom-image-caption">can-config</div>


### 4.2.4 Конфигурация узла DTS {#424-dts-node-configuration}

**Основные параметры**:
- **прерывает**: Сигнал прерывания генерируется после завершения преобразования.
- **часы**: свойства часов, используемые для управления переключателем часов, а свойство сброса используется для сброса шины.
- **пинктрл**: настраивает настройки контактов, связанные с CAN, и мультиплексирование функций.

```bash
/* can1 */
&can1 {
    compatible = "rockchip,can-2.0";
    reg = <0x0 0xfea60000 0x0 0x1000>;
    interrupts = <GIC_SPI 342 IRQ_TYPE_LEVEL_HIGH>;
    clocks = <&cru CLK_CAN1>, <&cru PCLK_CAN1>;
    clock-names = "baudclk", "apb_pclk";
    resets = <&cru SRST_CAN1>, <&cru SRST_P_CAN1>;
    reset-names = "can", "can-apb";
    tx-fifo-depth = <1>;
    rx-fifo-depth = <6>;
    status = "okay";
    assigned-clocks = <&cru CLK_CAN1>;
    assigned-clock-rates = <200000000>;
    pinctrl-names = "default";
    pinctrl-0 = <&can1m0_pins>;  // Configured according to the schematic
};
```

- `compatible = "rockchip,can-1.0"` используется для соответствия драйверу контроллера CAN.
- `compatible = "rockchip,can-2.0"` используется для соответствия драйверу контроллера CANFD.
- `assigned-clock-rates` используется для настройки тактовой частоты CAN. Если битрейт CAN ниже или равен 3 Mbps, рекомендуется установить тактовую частоту CAN на 100 MHz для более стабильных сигналов. Для битрейта выше 3 Mbps достаточно тактовой частоты 200 MHz.
- **пинктрл** Конфигурация: В соответствии с фактической компоновкой платы настройте `can_h` и `can_l` контакты для функциональности CAN.

### 4.2.5 Включение CAN Интерфейс связи {#425-enabling-can-communication-interface}

По умолчанию интерфейс CAN отключен, и для использования его необходимо включить.

В операционной системе Ubuntu/debian файл /boot/uEnv/uEnv. txt используется для настройки параметров запуска системы и плагинов дерева устройств. Вы можете включить или отключить наложение дерева устройств CAN, отредактировав этот файл, чтобы убедиться, что шина CAN правильно загружается во время загрузки.

**Чтобы проверить или включить наложения дерева устройств, связанные с CAN**, выполните следующие действия:

**Просмотр конфигурации наложения дерева устройств**:
Открыть файл: Откройте файл /boot/uEnv/uEnv. txt через терминал.

Чтобы включить `rk3588-can1-m1`, добавьте следующую строку (в качестве примера):

```
dtoverlay=/dtb/overlay/rk3588-armsom-can1-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c0-m1.dtbo
```

Удалите `#` перед dtoverlay, после редактирования сохраните файл и выйдите из редактора, чтобы перезагрузить систему, чтобы настройки вступили в силу:

```bash
armsom@armsom:/boot$ sudo vi /boot/uEnv/uEnvarmsom-sige7.txt
cmdline="earlyprintk console=ttyFIQ0 console=tty1 consoleblank=0 loglevel=7 roott
wait rw rootfstype=ext4"

enable_uboot_overlays=1
#overlay_start

#40pin
#dtoverlay=/dtb/overlay/rk3588-armsom-can1-m0.dtbo
dtoverlay=/dtb/overlay/rk3588-armsom-can1-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c0-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c1-m0.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c3-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c7-m3.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c8-m4.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm2-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm3-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm5-m2.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm6-m2.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm7-m3.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm8-m0.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm12-m0.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm13-m0.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm13-m2.dtbo
```

После выполнения вышеуказанных изменений перезагрузите систему.
```
armsom@armsom:/boot$ sync
armsom@armsom:/boot$ sudo reboot
```

:::tip
- Вопрос: Если система перезагружается прямым отключением питания, возможно ли, что файлы не обновляются или система оверлея не запускается?
- О: При резком отключении питания или принудительном завершении работы существует риск неправильной синхронизации файлов из памяти (ОЗУ) на устройство хранения (например, жесткий диск или твердотельный накопитель). Это происходит потому, что операционная система обычно кэширует данные в памяти и периодически записывает их на диск. Чтобы избежать этой проблемы, рекомендуется запустить команду «sync» перед выключением, гарантируя, что все данные записаны на диск, прежде чем отключать питание или выключать компьютер.

:::

<span id="doc-section-3" className="armsom-section-anchor" />

## 4.3 CAN Тестирование связи {#43-can-communication-testing}

- **Проверьте текущие сетевые устройства**:
```bash
ifconfig -a
```

- **Начало CAN**:
```bash
ip link set can0 down    # Disable CAN interface
ip link set can0 type can bitrate 500000   # Set bitrate to 500 Kbps
ip -details -statistics link show can0    # Show can0 details
ip link set can0 up      # Enable CAN interface
```

- **Отправить CAN сообщений**:
```bash
cansend can0 123#DEADBEEF            # Send (Standard Frame, Data Frame, ID: 123, Data: DEADBEEF)
cansend can0 123#R                   # Send (Standard Frame, Remote Frame, ID: 123)
cansend can0 00000123#12345678       # Send (Extended Frame, Data Frame, ID: 00000123, Data: DEADBEEF)
cansend can0 00000123#R              # Send (Extended Frame, Remote Frame, ID: 00000123)
```

- **Получайте CAN сообщений**:
```bash
candump can0       # Dump CAN messages from can0
```
