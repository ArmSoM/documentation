---
description: "UART 사용법에 대한 공식 ArmSoM 기술 문서입니다. 제품 사양, 구성 단계, 사용 지침 및 임베디드 개발 참조를 찾아보세요."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "UART Usage"]
image: /img/armsom-social-card.png
sidebar_label: "5. UART 사용법"
slug: /interface-usage/uart
sidebar_position: 5
---
# 5. UART 사용법 {#5-uart-usage}
<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">5.1 UART 소개</a><a href="#doc-section-2">5.2 UART 사용 예</a><a href="#doc-section-3">5.3 콘솔 직렬 포트</a><a href="#doc-section-4">5.4 전송 속도 구성</a><a href="#doc-section-5">5.5 DMA 사용</a><a href="#doc-section-6">5.6 하드웨어 흐름 제어 사용</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 5.1 UART 소개 {#51-introduction-to-uart}

Rockchip UART(범용 비동기 수신기/송신기)는 16550A 직렬 포트 표준을 기반으로 하며 다음 기능을 지원합니다.
- 5, 6, 7, 8 데이터 비트를 지원합니다.
- 1, 1.5, 2 정지 비트를 지원합니다.
- 홀수 및 짝수 패리티를 지원합니다(표시 및 공간 패리티는 지원되지 않음).
- FIFO 수신 및 전송 FIFO(일반적으로 32바이트 또는 64바이트)를 지원합니다.
- 4M의 최대 전송 속도를 지원하지만 실제 전송 속도는 칩 클럭 분할 전략에 따라 다릅니다.
- 인터럽트 구동 전송 모드와 DMA 전송 모드를 지원합니다.
- RTS+CTS를 통해 하드웨어 흐름 제어를 지원합니다.

<span id="doc-section-2" className="armsom-section-anchor" />

## 5.2 UART 사용 예 {#52-uart-usage-example}
### 5.2.1 UART 핀 {#521-uart-pins}
- ArmSoM-Sige7을 예로 들면 일반 UARTs는 40-핀 헤더에 통합되어 UART 기능을 위해 다중화될 수 있습니다.
- 40 핀 헤더의 멀티플렉싱에 사용 가능한 UARTs: [Sige7 40PIN 정의](/ko/interface-usage/40pin#16-armsom-sige7)

| UART       | 핀    | UART       | 핀    | 기능     |
|------------|--------|------------|--------|--------------|
| UART2_TX_M0 | 8      | UART3_TX_M1 | 12     | 전송 핀 |
| UART2_RX_M0 | 10     | UART3_RX_M1 | 35     | 핀 받기  |
| UART7_TX_M1 | 15     | UART4_TX_M2 | 23     | 전송 핀 |
| UART7_RX_M1 | 11     | UART4_RX_M2 | 19     | 핀 받기  |
| UART7_TX_M2 | 26     | ----------- | ------ | 전송 핀 |
| UART7_RX_M2 | 24     | ----------- | ------ | 핀 받기  |

### 5.2.2 활성화 UART 통신 인터페이스 {#522-enabling-uart-communication-interface}

기본적으로 UART 인터페이스는 비활성화되어 있으므로 활성화해야 사용할 수 있습니다.

:::tip

디버그 직렬 포트는 기본적으로 활성화되어 있으며 40 핀 헤더의 8/10 핀에서 사용할 수 있습니다.

:::

Ubuntu/debian 운영 체제에서는/boot/uEnv/uEnv. txt 파일은 시스템 시작 매개변수와 장치 트리 플러그인을 구성하는 데 사용됩니다. 이 파일을 편집하여 UART 장치 트리 오버레이를 활성화 또는 비활성화하여 시작 시 UART 버스가 제대로 로드되도록 할 수 있습니다.

UART 장치 트리 오버레이를 확인하거나 활성화하려면 다음 단계를 따르세요.

- **장치 트리 오버레이 구성 보기**

파일 열기: /boot/uEnv/uEnv를 엽니다. txt 파일을 터미널을 통해 전송합니다. 예:

```bash
root@armsom:/home/armsom# sudo vi /boot/uEnv/uEnv.txt
```

예를 들어 활성화하려면 `uart3-m1`, 추가 `rk3588-uart3-m1` 다음과 같이 오버레이 섹션으로 이동합니다.

```
#dtoverlay=/dtb/overlay/rk3588-armsom-uart2-m2.dtbo
dtoverlay=/dtb/overlay/rk3588-armsom-uart3-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-uart4-m2.dtbo

```

제거 `#` dtoverlay 이전, 편집 후 파일을 저장하고 편집기를 종료하여 구성이 적용되도록 시스템을 다시 시작합니다.

```bash
// Run sync first
armsom@armsom:/boot# sync
armsom@armsom:/boot# sudo reboot
```

:::tip
- Q: 전원을 직접 뽑아 시스템을 재부팅하면 파일이 업데이트되지 않거나 오버레이 시스템이 시작되지 않는 경우도 있나요?
- A: 갑자기 전원을 끊거나 강제로 종료할 경우, 메모리(RAM)에서 저장장치(예: 하드드라이브, SSD)로 파일이 제대로 동기화되지 않을 위험이 있습니다. 이는 운영 체제가 일반적으로 메모리에 데이터를 캐시하고 주기적으로 디스크에 쓰기 때문에 발생합니다. 이 문제를 방지하려면 종료하기 전에 "sync" 명령을 실행하여 전원을 끄거나 종료하기 전에 모든 데이터가 디스크에 기록되었는지 확인하는 것이 좋습니다.

:::

- **UART가 활성화되었는지 확인하세요.**

재부팅 후 다음 명령을 실행하여 UART이 올바르게 작동하는지 확인할 수 있습니다.

```bash
root@armsom:/home/armsom# ls /dev/tty*  # List terminal devices
// After configuring the serial port, the corresponding software nodes will be:
UART3:   /dev/ttyS3
UART4:   /dev/ttyS4
```

### 5.2.3 직렬 포트를 사용하여 시스템 깨우기 {#523-using-serial-port-to-wake-up-the-system}
직렬 포트 깨우기 기능은 시스템 대기 중에 직렬 포트를 열어두고 직렬 포트 인터럽트를 깨우기 소스로 설정합니다. 이를 사용하려면 다음 매개변수를 장치 트리 소스(DTS)에 추가해야 합니다.

```bash
&uart1 {
    wakeup-source;
};
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 5.3 콘솔 직렬 포트 {#53-console-serial-port}
- ArmSoM-Sige7에서 UART2는 사용자가 부팅 정보를 확인하고 일일 디버깅을 위한 콘솔 직렬 포트로 사용됩니다.
### 5.3.1 운전사 {#531-driver}

```bash
kernel/drivers/soc/rockchip/fiq_debugger/rk_fiq_debugger.c
```

### 5.3.2 DTS 구성 {#532-dts-configuration}
이후 `fiq_debugger` 일반 직렬 포트는 상호 배타적입니다. `fiq_debugger` 노드가 활성화되면 해당 일반 UART 노드를 비활성화해야 합니다.

```bash
fiq_debugger: fiq-debugger {
    compatible = "rockchip,fiq-debugger";
    rockchip,serial-id = <2>;
    rockchip,wake-irq = <0>;
    /* If enabling uart uses irq instead of fiq */
    rockchip,irq-mode-enable = <1>;
    rockchip,baudrate = <1500000>;  /* Only 115200 and 1500000 */
    interrupts = <GIC_SPI 423 IRQ_TYPE_LEVEL_LOW>;
    pinctrl-names = "default";
    pinctrl-0 = <&uart2m0_xfer>;
    status = "okay";
};

&uart2 {
    status = "disabled";
};
```
다음은 일부 매개변수에 대한 간략한 설명입니다.
- `rockchip,serial-id`: UART 번호가 사용되고 있습니다. 일련번호를 변경하면 등록됩니다. `fiq_debugger` 다른 ttyFIQ 장치로.
- `rockchip,irq-mode-enable`: IRQ 인터럽트를 사용하려면 1로 설정하고, FIQ 인터럽트를 사용하려면 0로 설정합니다.
- `interrupts`: 보조 인터럽트에 대한 구성은 일반적으로 기본값으로 유지될 수 있습니다.

### 5.3.3 테스트 중 {#533-testing}
UART 디버깅을 위한 공식 테스트 프로그램을 사용할 수 있습니다: `ts_uart.uart` (네트워크 드라이브의 1. 개발 도구 -&gt; 테스트 도구 아래에 저장됨), 두 개의 테스트 파일과 함께 `send_0x55` 그리고 `send_00_ff`. 

개발 보드의 경로에 테스트 프로그램을 푸시합니다.

```bash
adb root
adb remount
adb push ts_uart.uart /data
adb push send_0x55 /data
adb push send_00_ff /data
```

테스트 프로그램에 대한 실행 권한을 설정합니다.

```bash
sudo chmod +x /data/ts_uart.uart
```

프로그램에 대한 도움말을 보려면 다음 명령을 사용하십시오.

```bash
console:/ # ./data/ts_uart.uart
```
**테스트 예:**
- 데이터 전송 중:
```bash
ts_uart s init.rc 1500000 0 0 0 /dev/ttyS0
```
- 루프백 모드:
```bash
ts_uart m init.rc 1500000 0 0 0 /dev/ttyS0
```

### 5.3.3.1 테스트 보내기 {#5331-testing-send}
다음 명령을 사용하여 파일과 함께 데이터를 보냅니다. `send_0x55` 그리고 `send_00_ff` 보낼 데이터:

```bash
./data/ts_uart.uart s ./data/send_0x55 1500000 0 0 0 /dev/ttyS3
./data/ts_uart.uart s ./data/send_00_ff 1500000 0 0 0 /dev/ttyS3
```

PC에 연결된 USB-to-UART 어댑터를 사용하면 직렬 포트 디버그 도구를 통해 전송을 검증할 수 있습니다.

### 5.3.3.2 테스트 수신 {#5332-testing-receive}
데이터를 받으려면 다음 명령을 사용하십시오. `receive_0x55` 수신된 데이터를 저장할 파일로:

```bash
./data/ts_uart.uart r ./data/receive_0x55 1500000 0 0 0 /dev/ttyS1
```

PC 측에서 직렬 디버그 도구를 사용하여 데이터를 전송하면 프로그램이 수신된 데이터를 16진수 ASCII 값으로 자동으로 확인하고 인쇄합니다.

### 5.3.3.3 내부 루프백 테스트 {#5333-internal-loop-back-test}
내부 루프백 테스트의 경우 다음 명령을 사용합니다.

```bash
./data/ts_uart.uart m ./data/send_00_ff 1500000 0 0 0 /dev/ttyS3
```

Ctrl+C를 눌러 테스트를 중지하고 로그를 확인하여 전송 및 수신된 데이터의 일관성을 비교할 수 있습니다.

```bash
Sending data from file to port...
send:1172, receive:1172 total:1172 # Data matches, test successful
send:3441, receive:3537 total:3441 # Data mismatch, test failed
```

테스트에 실패하면 직렬 포트 또는 동일한 직렬 포트를 사용하는 다른 프로그램에 문제가 있음을 나타낼 수 있습니다. 다음 명령을 사용하면 어떤 프로그램이 직렬 포트를 사용하고 있는지 확인할 수 있습니다.

```bash
lsof | grep ttyS3
```

<span id="doc-section-4" className="armsom-section-anchor" />

## 5.4 전송 속도 구성 {#54-baud-rate-configuration}

UART 전송 속도는 다음과 같이 계산됩니다. 

```
UART Baud Rate = Clock Source / Internal Divider / 16
```

클록 소스가 24M 크리스털에 의해 직접 제공되는 경우 UART는 내부 분배기를 사용하여 원하는 전송 속도를 달성합니다. 클럭 소스가 PLL 분할이 있는 CRU 모듈에서 나오는 경우 UART 전송 속도는 일반적으로 작동 중인 클럭 소스의 1/16입니다. 지원되는 실제 전송 속도와 데이터 전송 안정성은 주로 UART 클럭 분할 전략에 의해 결정됩니다.

Rockchip UART는 115200, 460800, 921600, 1500000, 3000000 및 4000000와 같은 일반적인 전송 속도에 대한 안정적인 지원을 보장합니다. 특별한 전송 속도의 경우 작업 시계 분할 전략을 조정해야 할 수도 있습니다.

<span id="doc-section-5" className="armsom-section-anchor" />

## 5.5 DMA 사용 {#55-using-dma}

UART의 DMA 전송 모드는 CPU 부하를 줄여주기 때문에 대용량 데이터를 전송할 때 더 유리합니다. 일반적으로 DMA는 인터럽트 모드에 비해 전송 속도를 크게 향상시키지 않습니다. 이는 최신 CPU의 성능이 뛰어나고 주변 장치 수준에서 전송 병목 현상이 발생할 가능성이 더 높기 때문입니다. 또한 DMA를 시작하려면 추가 리소스가 필요하며, UART 데이터의 길이가 가변적인 경우가 많아 DMA 전송 효율성이 저하될 수 있습니다.

따라서 일반적으로 기본 인터럽트 전송 모드를 사용하는 것이 좋습니다. DMA를 사용할 수 없는 경우 다음 로그가 표시될 수 있습니다.

```bash
failed to request DMA, use interrupt mode
```

DMA 채널이 제한된 경우 다음 로그가 표시될 수 있습니다.

```bash
got rx dma channels only
```

<span id="doc-section-6" className="armsom-section-anchor" />

## 5.6 하드웨어 흐름 제어 사용 {#56-using-hardware-flow-control}

하드웨어 흐름 제어를 사용할 때 UART 드라이버가 하드웨어 흐름 제어 기능을 활성화하고 CTS 및 RTS 흐름 제어 핀이 DTS에서 올바르게 구성되었는지 확인하세요. 높은 전송 속도(1.5M 이상)와 대용량 데이터 볼륨이 있는 시나리오에서는 하드웨어 흐름 제어(4선 UART)를 사용하는 것이 좋습니다.
