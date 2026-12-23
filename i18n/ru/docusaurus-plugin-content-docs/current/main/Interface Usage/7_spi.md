---
description: "Официальная техническая документация ArmSoM по использованию SPI. Найдите спецификации продукта, этапы настройки, руководство по использованию и ссылки на встроенные разработки."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "SPI Usage"]
image: /img/armsom-social-card.png
sidebar_label: "7. SPI Использование"
slug: /interface-usage/spi
sidebar_position: 7
---

# 7. SPI Использование {#7-spi-usage}

SPI (Serial Peripheral Interface) — это общий протокол синхронной последовательной связи, используемый для обмена данными между микроконтроллерами (MCU) и внешними устройствами. Он был предложен компанией Motorola в начале 1980s и широко используется в различных встроенных системах, таких как датчики, дисплеи, устройства хранения данных и т. д.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">7.1 SPI Принцип работы связи</a><a href="#doc-section-2">7.2 SPI Пример использования</a><a href="#doc-section-3">7.3 Тест шлейфа</a><a href="#doc-section-4">7.4 Общие проблемы</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 7.1 SPI Принцип работы связи {#71-spi-communication-working-principle}

Протокол SPI использует архитектуру «ведущий-подчиненный», при которой одно ведущее устройство управляет одним или несколькими ведомыми устройствами для обмена данными. Его принцип работы в основном включает в себя четыре сигнальные линии и контроль времени:

1. Сигнальные линии
- **MOSI (главный выход, подчиненный вход)**: Линия данных, используемая для отправки данных от ведущего устройства к ведомому устройству.
- **MISO (Главный в подчиненном состоянии)**: Линия данных, используемая для отправки данных от ведомого устройства к ведущему устройству.
- **SCK (последовательные часы)**: тактовый сигнал, генерируемый ведущим устройством для синхронизации передачи данных.
- **SS/CS (выбор подчиненного/выбор чипа)**: Линия, используемая ведущим устройством для выбора подчиненного устройства для связи. Когда на линии SS низкий уровень, это указывает на то, что для связи выбрано конкретное ведомое устройство.

2. Передача данных
- **Синхронная передача**: Данные передаются синхронно под контролем тактового сигнала. Каждый тактовый импульс передает один бит данных, который отправляется через линию MOSI или MISO.
- **Полнодуплексная связь**: SPI — это полнодуплексный протокол связи, означающий, что как ведущее, так и ведомое устройства могут отправлять и получать данные одновременно.

3. Полярность и фаза часов
- **Полярность часов (CPOL)**: Уровень тактовой линии (высокий или низкий) определяет время передачи данных.
- **Фаза синхронизации (CPHA)**: Время выборки данных, обычно на нарастающем или спадающем фронте тактового импульса.
- SPI поддерживает четыре различные конфигурации тактовой частоты (комбинации CPOL и CPHA), что обеспечивает совместимость с различными периферийными устройствами.

<span id="doc-section-2" className="armsom-section-anchor" />

## 7.2 SPI Пример использования {#72-spi-usage-example}

### 7.2.1 SPI Булавки {#721-spi-pins}

Платы серии ArmSoM имеют периферийные устройства SPI на контактном разъеме 40. В следующем примере используется плата Sige7. [Sige7 40Распиновка PIN-кода](https://docs.armsom.org/zh/armsom-sige7#%E5%BC%95%E8%84%9A%E5%AE%9A%E4%B9%89).

| SPI    | Пин-код         | Функция  | 
| -------- | ----------- | ----------- |
| SPI0_MOSI_M2 | 19            | Линия передачи данных «главный-подчиненный». |
| SPI0_MISO_M2 | 21            | Линия передачи данных от ведомого к ведущему. |
| SPI0_CLK_M2  | 23            | Тактовый сигнал, генерируемый мастером. |
| SPI0_CS0_M2 | 24            | Используется для выбора конкретного ведомого устройства. |
| SPI0_CS1_M2 | 26            | Используется для выбора конкретного ведомого устройства.|

### 7.2.2 Включение SPI Интерфейс связи {#722-enabling-spi-communication-interface}

Интерфейсы SPI по умолчанию отключены, и их необходимо включить для использования.

В образах Debian 12 и Ubuntu 22.04, собранных с помощью последней версии ArmSoM SDK, выберите один из двух способов настройки.

**Через меню** — Выполните в терминале команду [`sudo armsom-overlay`](/advanced-manual/overlay#menu-config). Выберите пункт SPI с учётом модели платы и схемы подключения, сохраните изменения и перезагрузите плату.

**Вручную** — Откройте `/boot/uEnv/uEnv.txt` в текстовом редакторе и измените настройки для своей платы по примеру ниже.

```bash
sudo vi /boot/uEnv/uEnv.txt
```

На примере активации spi0 и spi1 откройте rk3588-armsom-spi1-m1-cs0-spidev следующим образом:

```
dtoverlay=/dtb/overlay/rk3588-armsom-spi0-m2-cs0-cs1-spidev.dtbo
dtoverlay=/dtb/overlay/rk3588-armsom-spi1-m1-cs0-spidev.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-uart2-m0.dtbo
```

Удалите `#` перед dtoverlay, после редактирования сохраните файл и выйдите из редактора, чтобы перезагрузить систему, чтобы настройки вступили в силу:

```bash
// Run sync first
armsom@armsom:~$ sync
armsom@armsom:~$ sudo reboot
```

:::tip
- **Вопрос: Если питание резко отключится, могут ли файлы остаться несохраненными или система оверлея не загрузится?**
- **A:** При резком отключении питания или принудительном завершении работы системы существует риск того, что файлы не будут синхронизированы из памяти (ОЗУ) на устройства хранения данных (например, жесткие диски или твердотельные накопители). Это происходит потому, что операционная система обычно кэширует данные в памяти и периодически записывает их на диск. Чтобы предотвратить эту проблему, рекомендуется запустить команду «sync» перед выключением, чтобы убедиться, что все данные записаны на диск перед выключением питания.

:::

- **Убедитесь, что SPI включен.**

После включения плагина дерева устройств SPI перезапустите плату и используйте файл устройства SPI, чтобы определить, успешно ли загружен драйвер SPI.

```bash
armsom@armsom:~$ ls /dev/spi*
/dev/spidev4.1
```
Файлы устройства, соответствующие SPI_0, — это spidev0.0 и spidev0.1. Разница между spidev0.0 и spidev0.1 заключается в сигнале выбора чипа. spidev0.0 использует CS0, spidev0.1 использует CS1, а узел spid1 — /dev/spidev1.0.

<span id="doc-section-3" className="armsom-section-anchor" />

## 7.3 Тест шлейфа {#73-loopback-test}

В соответствии с соответствующими параметрами ioctl можно написать программы тестирования SPI. Для простоты в этом примере проводится только тестирование по шлейфу SPI. Во время тестирования просто закоротите контакты MISO и MOSI SPI на плате (контакты 19 и 21 на плате) через перемычки, чтобы выполнить тестирование по обратной связи.

Таким образом, отправленные данные можно зациклить, что позволяет легко проверить, правильно ли работает функциональность SPI.

Тестовый код:


<details className="armsom-long-code"><summary>Развернуть полный код/команды и вывод (полный оригинал)</summary>

```c
#include <sys/ioctl.h>
#include <sys/types.h>
#include <sys/stat.h>
#include <fcntl.h>
#include <unistd.h>
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
#include <linux/spi/spidev.h>

#define SPI_DEV_PATH "/dev/spidev4.1"

/* SPI receive and send buffers */
unsigned char tx_buffer[100] = "hello the world ! ArmSoM is awesome!";
unsigned char rx_buffer[100];

int fd;                  					// SPI device file descriptor
static unsigned  mode = SPI_MODE_2;         // SPI mode
static uint8_t bits = 8;        			// Bits per word for data
static uint32_t speed = 10000000; 			// Transmission speed
static uint16_t delay = 0;          			// Delay between transmissions

// SPI transfer function
void transfer(int fd, uint8_t const *tx, uint8_t const *rx, size_t len)
{
  	int ret;
  	struct spi_ioc_transfer tr = {
      	.tx_buf = (unsigned long)tx,
      	.rx_buf = (unsigned long)rx,
      	.len = len,
      	.delay_usecs = delay,
      	.speed_hz = speed,
      	.bits_per_word = bits,
      	.tx_nbits = 1,
      	.rx_nbits = 1
  	};

  	// Perform SPI transfer
  	ret = ioctl(fd, SPI_IOC_MESSAGE(1), &tr);
  	if (ret < 1)
  	  	perror("SPI transfer failed");
}

// SPI initialization function
void spi_init(int fd)
{
  	int ret;

	// Set SPI mode
  	ret = ioctl(fd, SPI_IOC_WR_MODE32, &mode);
  	if (ret == -1)
  	  	perror("Can't set SPI mode");

	// Set bits per word
  	ret = ioctl(fd, SPI_IOC_WR_BITS_PER_WORD, &bits);
  	if (ret == -1)
    	perror("Can't set bits per word");

	// Set maximum speed
  	ret = ioctl(fd, SPI_IOC_WR_MAX_SPEED_HZ, &speed);
  	if (ret == -1)
    	perror("Can't set max speed");

	// Print configuration
   	printf("SPI Mode: 0x%x\n", mode);
    printf("Bits per word: %d\n", bits);
    printf("Max speed: %d Hz (%d KHz)\n", speed, speed / 1000);
}

int main(int argc, char *argv[])
{
	if (argc < 2) {
    	fprintf(stderr, "Usage: %s [device_path]\n", argv[0]);
    	return -1;
	}

	// Open SPI device
	fd = open(argv[1], O_RDWR); // Open the file and enable read/write
    if (fd < 0) {
        perror("Can't open SPI device");
        return -1;
    }

	// Initialize SPI configuration
	spi_init(fd);

	// Clear receive buffer
	memset(rx_buffer, 0, sizeof(rx_buffer));

	// Perform data transmission and reception
	transfer(fd, tx_buffer, rx_buffer, sizeof(tx_buffer));

	// Print the contents of send and receive buffers
	printf("TX Buffer: %s\n", tx_buffer);
	printf("RX Buffer: %s\n", rx_buffer);

	// Close the device
	close(fd);

	return 0;
}
```

</details>


### 7.3.1 Компилировать и запускать {#731-compile-and-run}

```
# Compile
armsom@armsom:~$ gcc spi_selftest.c -o spi_selftest

# Run
armsom@armsom:~$ sudo ./spi_selftest /dev/spidev4.1 // Shorted
SPI Mode: 0x2
Bits per word: 8
Max speed: 10000000 Hz (10000 KHz)
TX Buffer: hello the world ! ArmSoM is awesome!
RX Buffer: hello the world ! ArmSoM is awesome!

armsom@armsom:~$ sudo ./spi_selftest /dev/spidev4.1 // Not shorted
SPI Mode: 0x2
Bits per word: 8
Max speed: 10000000 Hz (10000 KHz)
TX Buffer: hello the world ! ArmSoM is awesome!
RX Buffer: ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒
```


<span id="doc-section-4" className="armsom-section-anchor" />

## 7.4 Общие проблемы {#74-common-issues}

### 7.4.1 SPI Нет сигнала {#741-spi-no-signal}

Вот несколько шагов по устранению проблем с SPI отсутствием сигнала:

1. **Убедитесь, что драйвер запущен**: Перед отладкой убедитесь, что драйвер SPI работает правильно и система настроена для обработки операций SPI.
   
2. **Проверьте конфигурацию IOMUX**: Убедитесь, что конфигурация IOMUX для четырех контактов SPI (MOSI, MISO, SCK, CS) правильна и соответствует настройке вашего оборудования.

3. **Проверьте целостность сигнала**: При передаче данных (TX) проверьте контакт TX на наличие нормальной формы сигнала. Также убедитесь, что тактовый сигнал (CLK) присутствует и что на линии выбора чипа (CS) установлен низкий уровень.

4. **Улучшение качества сигнала**: Если тактовая частота высока, возможно, вам придется увеличить мощность привода, чтобы улучшить качество сигнала.

5. **Проверьте, включен ли DMA**: Если вы хотите убедиться, что DMA включен, найдите конкретные сообщения в журналах UART. Отсутствие следующих сообщений указывает на то, что DMA включен:

```
[ 0.457137] Failed to request TX DMA channel
[ 0.457237] Failed to request RX DMA channel
```

### 7.4.2 Конфигурация задержки выборки тактового сигнала {#742-clock-sampling-delay-configuration}

При высоких скоростях ввода-вывода SPI стандартный режим SPI может не соответствовать задержке вывода внешнего устройства. Это может привести к тому, что мастер SPI не сможет захватить действительные данные. В таких случаях требуется включение логики SPI Read Sample Delay (rsd). Ключевые особенности логики управления RSD:

- Настраиваемые значения задержки: 0, 1, 2 и 3.
- Единицей задержки является 1 SPI тактовый цикл (рабочие часы контроллера).

Например, если тактовый сигнал SPI (spi_clk) равен 200MHz (с периодом цикла 5ns), фактическая конфигурация задержки с точки зрения эффективного значения будет такой:

- Для настройки 12ns rx-sample-delay ближайшее допустимое значение задержки — 10ns (поскольку система поддерживает 0ns, 5ns, 10ns и 15ns).

Таким образом, если вы установите задержку 12ns, она будет округлена до 10ns.

### 7.4.3 SPI Оптимизация скорости передачи данных и высокой загрузки ЦП {#743-spi-transfer-rate-and-high-cpu-utilization-optimization}

Когда скорость передачи SPI низкая или имеется высокая нагрузка ввода-вывода, загрузка ЦП может быть высокой по следующим причинам:

- **Небольшая степень детализации передачи**: Если размер передачи SPI небольшой, но требуется много передач, это приведет к частому планированию и прерываниям.
  - SPI планирование потоков.
  - Планирование прерываний (если используются передачи, управляемые прерываниями).
  - Планирование простоя процессора.

**Направления оптимизации**:

1. **Включить автоматическое время выполнения**: установите задержку автоприостановки во время выполнения на 500ms (это значение может меняться в зависимости от фактического тестирования). Вы можете изменить это, добавив `rockchip,autosuspend-delay-ms` атрибут дерева устройств (DTS).

2. **Снижение нагрузки на процессор**: переключение на передачу, управляемую прерываниями (IRQ), вместо прямой передачи, что может обеспечить преимущество в производительности. Для передачи на основе DMA вам также может потребоваться оптимизировать обработчики прерываний.

3. **Уменьшите нагрузку на процессор с помощью DMA**: При использовании DMA настройте конвейер TX DMA, чтобы сократить время ожидания в функциях обратного вызова DMA и обеспечить, чтобы ЦП тратил меньше времени на ожидание завершения передачи FIFO.
