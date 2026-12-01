---
description: "Официальная техническая документация ArmSoM для Watchdog Introduction. Найдите спецификации продукта, этапы настройки, руководство по использованию и ссылки на встроенные разработки."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Watchdog Introduction"]
image: /img/armsom-social-card.png
sidebar_label: "13. Использование сторожевого таймера"
slug: /interface-usage/watchdog
sidebar_position: 13
---

# 13. Введение в сторожевой таймер {#13-watchdog-introduction}

**Сторожевой пес** это аппаратный или программный механизм, используемый для мониторинга рабочего состояния системы. Его основная функция — обеспечить возможность автоматического восстановления или перезапуска системы в случае сбоя, обеспечивая стабильность и надежность системы. Это особенно важно в таких сценариях, как встроенные системы, серверы и устройства Интернета вещей, которые требуют непрерывной работы в течение длительного периода.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">13.1 WПринцип работы</a><a href="#doc-section-2">13.2 DTS &amp; Конфигурация конфигурации</a><a href="#doc-section-3">13.3 Использование</a><a href="#doc-section-4">13.4 Расширенные настройки</a><a href="#doc-section-5">13.5 Внешний сторожевой таймер</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 13.1 WПринцип работы {#131-working-principle}

Принцип работы Watchdog обычно включает в себя следующее:

1. **Таймер**: При запуске системы Watchdog активирует таймер. Если система не отправляет сигнал «Kick» сторожевому таймеру в течение заданного времени (т. е. система регулярно отправляет сигналы, указывающие на нормальную работу), сторожевой таймер предполагает, что в системе произошел сбой, и выполняет заранее определенное действие по восстановлению, например, перезапуск системы.

2. **Ударная операция**: Обычно система периодически (обычно каждые несколько секунд или минут) отправляет сигнал сторожевому таймеру, чтобы указать, что система работает нормально. Если система выходит из строя или зависает и не может вовремя отправить сигнал, Watchdog инициирует сброс для восстановления работы системы.

<span id="doc-section-2" className="armsom-section-anchor" />

## 13.2 Конфигурация DTS и конфигурации {#132-dts--config-configuration}

Узел DTS сторожевого таймера определен в файле `kernel/arch/arm64/boot/dts/rockchip/rk3576.dtsi`, как показано ниже:

```
wdt: watchdog@2ace0000 {
    compatible = "snps,dw-wdt";
    reg = <0x0 0x2ace0000 0x0 0x100>;
    clocks = <&cru TCLK_WDT0>, <&cru PCLK_WDT0>;
    clock-names = "tclk", "pclk";
    interrupts = <GIC_SPI 40 IRQ_TYPE_LEVEL_HIGH>;
    status = "disabled";
};
```

Пользователям необходимо включить `wdt` узел в файле DTS, который обычно включен по умолчанию:

```
&wdt{
    status = "okay";
};
```

Убедитесь, что включена следующая конфигурация:

```
CONFIG_WATCHDOG = y
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 13.3 Использование {#133-usage}

Внутреннее сторожевое устройство имеет имя `/dev/watchdog`, и пользователи могут управлять устройством через `echo` команда.

```
# Write any character except uppercase 'V' to "kick" the watchdog
echo 12 > /dev/watchdog

# Write the uppercase 'V' character to allow the system to "kick" the watchdog automatically
echo V > /dev/watchdog
```

### 13.3.1 Таймаут сторожевого таймера по умолчанию {#1331-default-watchdog-timeout}

По умолчанию система автоматически «пинает» сторожевого таймера. Если в `/dev/watchdog`, пользователь должен вручную «кинуть» сторожевой таймер. Если в течение 44 секунд не будет записано ни одного символа, система перезагрузится.

**Расчет:**

```
The default uses tclk 24M, wdt_torr is 0x3fffffff
0x3fffffff / 24000000 (clk) = 44 (sec)
wdt_torr ranges from 0x00000fff to 0x7fffffff with 16 levels.
```

### 13.3.2 Использование сценария оболочки для отключения сторожевого таймера {#1332-using-a-shell-script-to-kick-the-watchdog}

Следующий сценарий оболочки «пинает» сторожевой таймер каждые 30 секунд.

```
#!/bin/bash

# Watchdog device file path
WATCHDOG_DEVICE="/dev/watchdog"

# "Kick" the watchdog every 30 seconds
while true; do
  # Write to the watchdog device
  echo "1" > $WATCHDOG_DEVICE
  
  # Wait for 30 seconds
  sleep 30
done
```

### 13.3.3 Использование программы C для устранения сторожевого пса {#1333-using-a-c-program-to-kick-the-watchdog}

Следующая программа на C «пинает» сторожевой таймер каждые 30 секунд.


<details className="armsom-long-code"><summary>Развернуть полный код/команды и вывод (полный оригинал)</summary>

```
#include <stdio.h>
#include <unistd.h>
#include <fcntl.h>
#include <sys/ioctl.h>
#include <linux/watchdog.h>

int main() {
    int wd;
    
    // Open the watchdog device
    wd = open("/dev/watchdog", O_WRONLY);
    if (wd == -1) {
        perror("Unable to open watchdog device");
        return 1;
    }

    // Set an infinite loop to "kick" the watchdog every 30 seconds
    while (1) {
        // Write to the watchdog device
        if (write(wd, "1", 1) == -1) {
            perror("Unable to write to watchdog device");
            close(wd);
            return 1;
        }

        // Wait for 30 seconds before "kicking" the watchdog again
        sleep(30);
    }

    // Close the device
    close(wd);

    return 0;
}
```

</details>


<span id="doc-section-4" className="armsom-section-anchor" />

## 13.4 Расширенные настройки {#134-advanced-settings}

`DW_WDT_DEFAULT_SECONDS` используется для установки значения таймаута по умолчанию для Watchdog. По умолчанию, если система не «кинет» сторожевой таймер в течение этого времени, сторожевой таймер инициирует сброс. Изменение этого значения изменяет период ожидания, при котором активируется сторожевой таймер.

### 13.4.1 Пример модификации кода {#1341-example-code-modification}

Если вы хотите установить тайм-аут по умолчанию на 1 секунды, вы можете изменить его следующим образом:

```c
#define DW_WDT_DEFAULT_SECONDS 1  // Set default timeout to 1 second
```

<span id="doc-section-5" className="armsom-section-anchor" />

## 13.5 Внешний сторожевой таймер {#135-external-watchdog}

Внешние устройства наблюдения за оборудованием обычно взаимодействуют с хост-системой через файлы устройств. В системе Linux, если устройство поддерживает внешний аппаратный сторожевой таймер, оно обычно генерирует файл устройства с именем `wdt_XXX` в `/dev/` каталог, где `XXX` представляет имя или идентификатор конкретного оборудования.

Вы можете проверить, существуют ли файлы внешнего аппаратного сторожевого устройства, используя следующую команду:

```
ls /dev/wdt_*
```

Если устройство существует, это означает, что система поддерживает внешний аппаратный сторожевой таймер.
