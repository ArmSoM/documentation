---
description: "SPI 사용법에 대한 공식 ArmSoM 기술 문서입니다. 제품 사양, 구성 단계, 사용 지침 및 임베디드 개발 참조를 찾아보세요."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "SPI Usage"]
image: /img/armsom-social-card.png
sidebar_label: "7. SPI 사용법"
slug: /interface-usage/spi
sidebar_position: 7
---

# 7. SPI 사용법 {#7-spi-usage}

SPI(Serial Peripheral Interface)는 마이크로컨트롤러(MCU)와 외부 장치 간의 데이터 교환에 사용되는 일반적인 동기식 직렬 통신 프로토콜입니다. 1980초 Motorola에서 제안한 것으로 센서, 디스플레이, 저장 장치 등 다양한 임베디드 시스템에 널리 사용됩니다.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">7.1 SPI 커뮤니케이션 작동 원리</a><a href="#doc-section-2">7.2 SPI 사용 예</a><a href="#doc-section-3">7.3 루프백 테스트</a><a href="#doc-section-4">7.4 일반적인 문제</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 7.1 SPI 커뮤니케이션 작동 원리 {#71-spi-communication-working-principle}

SPI 프로토콜은 하나의 마스터 장치가 데이터 교환을 위해 하나 이상의 슬레이브 장치를 제어하는 마스터-슬레이브 아키텍처를 사용합니다. 작동 원리에는 주로 4개의 신호 라인과 타이밍 제어가 포함됩니다.

1. 신호선
- **MOSI(마스터 출력 슬레이브 입력)**: 마스터 장치에서 슬레이브 장치로 데이터를 전송하는 데 사용되는 데이터 라인입니다.
- **MISO(마스터 인 슬레이브 아웃)**: 슬레이브 장치에서 마스터 장치로 데이터를 전송하는 데 사용되는 데이터 라인입니다.
- **SCK(직렬 시계)**: 데이터 전송을 동기화하기 위해 마스터 장치에서 생성된 클럭 신호입니다.
- **SS/CS(슬레이브 선택/칩 선택)**: 통신을 위한 슬레이브 장치를 선택하기 위해 마스터 장치가 사용하는 라인입니다. SS 라인이 로우이면 특정 슬레이브 장치가 통신을 위해 선택되었음을 나타냅니다.

2. 데이터 전송
- **동기 전송**: 데이터는 클럭 신호의 제어에 따라 동기적으로 전송됩니다. 각 클럭 펄스는 MOSI 또는 MISO 라인을 통해 전송되는 1비트의 데이터를 전송합니다.
- **전이중 통신**: SPI은 전이중 통신 프로토콜입니다. 즉, 마스터와 슬레이브 장치 모두 동시에 데이터를 보내고 받을 수 있습니다.

3. 클록 극성 및 위상
- **클록 극성(CPOL)**: 클럭 라인의 레벨(하이 또는 로우)에 따라 데이터 전송 타이밍이 결정됩니다.
- **클록 위상(CPHA)**: 일반적으로 클럭 펄스의 상승 또는 하강 에지에서의 데이터 샘플링 타이밍입니다.
- SPI는 4가지 다른 클럭 구성(CPOL과 CPHA의 조합)을 지원하여 다양한 주변 장치와 호환됩니다.

<span id="doc-section-2" className="armsom-section-anchor" />

## 7.2 SPI 사용 예 {#72-spi-usage-example}

### 7.2.1 SPI 핀 {#721-spi-pins}

ArmSoM 시리즈 보드는 40 핀 헤더에 SPI 주변 장치가 있습니다. 다음 예에서는 Sige7 보드를 사용합니다. [Sige7 40PIN 핀아웃](https://docs.armsom.org/zh/armsom-sige7#%E5%BC%95%E8%84%9A%E5%AE%9A%E4%B9%89).

| SPI    | 핀         | 기능  | 
| -------- | ----------- | ----------- |
| SPI0_MOSI_M2 | 19            | 마스터-슬레이브 데이터 라인. |
| SPI0_MISO_M2 | 21            | 슬레이브-마스터 데이터 라인. |
| SPI0_CLK_M2  | 23            | 마스터에 의해 생성된 클록 신호. |
| SPI0_CS0_M2 | 24            | 특정 슬레이브 장치를 선택하는데 사용됩니다. |
| SPI0_CS1_M2 | 26            | 특정 슬레이브 장치를 선택하는데 사용됩니다.|

### 7.2.2 활성화 SPI 통신 인터페이스 {#722-enabling-spi-communication-interface}

SPI 인터페이스는 기본적으로 비활성화되어 있으며 사용하려면 활성화해야 합니다.

Ubuntu/debian 운영 체제에서는/boot/uEnv/uEnv. txt 파일은 시스템 시작 매개변수와 장치 트리 플러그인을 구성하는 데 사용됩니다. SPI 버스가 시작 시 올바르게 로드될 수 있도록 이 파일을 편집하여 SPI 장치 트리 플러그인을 활성화하거나 비활성화할 수 있습니다.

SPI 장치 트리 오버레이를 확인하거나 활성화하려면 다음 단계를 따르세요.

- **장치 트리 오버레이 구성 확인**

파일 열기: /boot/uEnv/uEnv를 엽니다. txt 파일을 터미널을 통해 전송합니다. 예:

```bash
root@armsom:/home/armsom# sudo vi /boot/uEnv/uEnv.txt
```

spi0 및 spi1 활성화를 예로 들어 다음과 같이 rk3588-armsom-spi1-m1-cs0-spidev를 엽니다.

```
dtoverlay=/dtb/overlay/rk3588-armsom-spi0-m2-cs0-cs1-spidev.dtbo
dtoverlay=/dtb/overlay/rk3588-armsom-spi1-m1-cs0-spidev.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-uart2-m0.dtbo
```

제거 `#` dtoverlay 이전, 편집 후 파일을 저장하고 편집기를 종료하여 구성이 적용되도록 시스템을 다시 시작합니다.

```bash
// Run sync first
armsom@armsom:/boot# sync
armsom@armsom:/boot# sudo reboot
```

:::tip
- **Q: 전원이 갑자기 꺼지면 파일이 저장되지 않은 상태로 남아 있거나 오버레이 시스템이 부팅되지 않을 수 있나요?**
- **A:** 갑자기 전원이 꺼지거나 시스템이 강제 종료되면 메모리(RAM)에서 저장장치(하드드라이브, SSD 등)로 파일이 동기화되지 않을 위험이 있습니다. 이는 운영 체제가 일반적으로 메모리에 데이터를 캐시하고 주기적으로 디스크에 쓰기 때문에 발생합니다. 이 문제를 방지하려면 종료하기 전에 "sync" 명령을 실행하여 전원을 끄기 전에 모든 데이터가 디스크에 기록되었는지 확인하는 것이 좋습니다.

:::

- **SPI가 활성화되었는지 확인하세요.**

SPI 장치 트리 플러그인을 활성화한 후 보드를 다시 시작하고 SPI 장치 파일을 사용하여 SPI 드라이버가 성공적으로 로드되었는지 확인합니다.

```bash
armsom@armsom-sige5:~$ ls /dev/spi*
/dev/spidev4.1
```
SPI_0에 해당하는 장치 파일은 spidev0.0 및 spidev0.1입니다. spidev0.0과 spidev0.1의 차이점은 칩 선택 신호에 있습니다. spidev0.0는 CS0을 사용하고, spidev0.1은 CS1을 사용하며, spid1의 노드는/dev/spidev1.0입니다.

<span id="doc-section-3" className="armsom-section-anchor" />

## 7.3 루프백 테스트 {#73-loopback-test}

ioctl의 관련 매개변수에 따라 SPI 테스트 프로그램을 작성할 수 있습니다. 단순화를 위해 이 예에서는 SPI 루프백 테스트만 수행합니다. 테스트하는 동안 보드의 SPI MISO 및 MOSI 핀(보드의 핀 19 및 21)을 점퍼 캡을 통해 단락시켜 루프백 테스트를 수행합니다.

이러한 방식으로 전송된 데이터를 루프백할 수 있으므로 SPI 기능이 제대로 작동하는지 쉽게 확인할 수 있습니다.

테스트 코드:


<details className="armsom-long-code"><summary>전체 코드/명령 및 출력 확장(완전 원본)</summary>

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


### 7.3.1 컴파일 및 실행 {#731-compile-and-run}

```
# Compile
armsom@armsom-sige5:~$ gcc spi_selftest.c -o spi_selftest

# Run
armsom@armsom-sige5:~$ sudo ./spi_selftest /dev/spidev4.1 // Shorted
SPI Mode: 0x2
Bits per word: 8
Max speed: 10000000 Hz (10000 KHz)
TX Buffer: hello the world ! ArmSoM is awesome!
RX Buffer: hello the world ! ArmSoM is awesome!

armsom@armsom-sige5:~$ sudo ./spi_selftest /dev/spidev4.1 // Not shorted
SPI Mode: 0x2
Bits per word: 8
Max speed: 10000000 Hz (10000 KHz)
TX Buffer: hello the world ! ArmSoM is awesome!
RX Buffer: ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒
```


<span id="doc-section-4" className="armsom-section-anchor" />

## 7.4 일반적인 문제 {#74-common-issues}

### 7.4.1 SPI 신호 없음 {#741-spi-no-signal}

다음은 SPI 신호 없음 문제를 해결하는 몇 가지 단계입니다.

1. **드라이버가 실행 중인지 확인**: 디버깅하기 전에 SPI 드라이버가 올바르게 실행 중이고 시스템이 SPI 작업을 처리하도록 구성되어 있는지 확인하세요.
   
2. **IOMUX 구성 확인**: 4개의 SPI 핀(MOSI, MISO, SCK, CS)에 대한 IOMUX 구성이 정확하고 하드웨어 설정과 일치하는지 확인하십시오.

3. **신호 무결성 확인**: 데이터(TX) 전송 시 TX 핀의 파형이 정상인지 확인합니다. 또한 클록(CLK) 신호가 있고 칩 선택(CS) 라인이 로우로 풀려 있는지 확인하십시오.

4. **신호 품질 향상**: 클럭 주파수가 높으면 신호 품질을 개선하기 위해 드라이브 강도를 높여야 할 수도 있습니다.

5. **DMA가 활성화되어 있는지 확인하세요.**: DMA가 활성화되었는지 확인하려면 UART 로그에서 특정 메시지를 찾아보세요. 다음 메시지가 없으면 DMA가 활성화되었음을 나타냅니다.

```
[ 0.457137] Failed to request TX DMA channel
[ 0.457237] Failed to request RX DMA channel
```

### 7.4.2 클럭 샘플링 지연 구성 {#742-clock-sampling-delay-configuration}

높은 SPI IO 속도의 경우 표준 SPI 모드가 외부 장치의 출력 지연을 일치시키지 못할 수 있습니다. 이로 인해 SPI 마스터가 유효한 데이터를 캡처하지 못할 수 있습니다. 이러한 경우 SPI Read Sample Delay(rsd) 로직을 활성화해야 합니다. rsd 제어 로직의 주요 기능은 다음과 같습니다.

- 구성 가능한 지연 값은 0, 1, 2, 3입니다.
- 지연 단위는 1 SPI 클럭 주기(컨트롤러 동작 클럭)입니다.

예를 들어, SPI 클록(spi_clk)이 200MHz(사이클 주기 5ns)인 경우 유효 값 측면에서 실제 지연 구성은 다음과 같습니다.

- 12ns rx-sample-delay 설정의 경우 가장 가까운 유효 지연 값은 10ns입니다(시스템이 0ns, 5ns, 10ns 및 15ns를 지원하므로).

따라서 12ns 지연을 설정하면 10ns로 반올림됩니다.

### 7.4.3 SPI 전송 속도 및 높은 CPU 활용도 최적화 {#743-spi-transfer-rate-and-high-cpu-utilization-optimization}

SPI 전송 속도가 낮거나 I/O 로드가 높을 경우 다음과 같은 이유로 CPU 사용률이 높아질 수 있습니다.

- **작은 전송 세분성**: SPI 전송 크기는 작지만 많은 전송이 필요한 경우 빈번한 스케줄링 및 인터럽트가 발생합니다.
  - SPI 스레드 스케줄링.
  - 인터럽트 스케줄링(인터럽트 기반 전송이 사용되는 경우)
  - CPU 유휴 스케줄링.

**최적화 방향**:

1. **자동 런타임 활성화**: 런타임 자동 일시 중단 지연을 500ms로 설정합니다(이 값은 실제 테스트에 따라 달라질 수 있음). 이를 추가하여 수정할 수 있습니다. `rockchip,autosuspend-delay-ms` 장치 트리(DTS)에 대한 속성입니다.

2. **CPU 부하 감소**: 직접 전송 대신 IRQ(인터럽트 구동) 전송으로 전환하여 성능 이점을 제공할 수 있습니다. DMA 기반 전송의 경우 인터럽트 핸들러도 최적화해야 할 수 있습니다.

3. **DMA로 CPU 부하 줄이기**: DMA를 사용하는 경우 TX DMA 파이프라인을 조정하여 DMA 콜백 함수의 대기 시간을 줄이고 CPU가 FIFO 전송이 완료될 때까지 기다리는 시간을 줄이십시오.
