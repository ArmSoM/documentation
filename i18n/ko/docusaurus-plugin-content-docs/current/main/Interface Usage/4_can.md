---
description: "CAN 사용법에 대한 공식 ArmSoM 기술 문서입니다. 제품 사양, 구성 단계, 사용 지침 및 임베디드 개발 참조를 찾아보세요."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "CAN Usage"]
image: /img/armsom-social-card.png
sidebar_label: "4. CAN 사용법"
sidebar_position: 4
---

# 4. CAN 사용법 {#4-can-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">4.1 CAN 소개</a><a href="#doc-section-2">4.2 사용 예 CAN</a><a href="#doc-section-3">4.3 CAN 의사소통 테스트</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 4.1 CAN 소개 {#41-introduction-to-can}

CAN 프로토콜은 1980년대에 Bosch가 자동차 산업의 요구 사항을 충족하기 위해 개발했습니다. 시간이 지나면서 다른 분야에서도 널리 채택되었습니다. CAN는 여러 장치가 버스를 통해 통신할 수 있도록 하는 메시지 기반 통신 프로토콜입니다. 각 장치(노드)는 버스에 메시지를 보낼 수 있으며 모든 장치는 이러한 메시지를 받을 수 있습니다.

**주요 특징:**
- **다중 마스터**: CAN은 모든 노드가 통신을 시작할 수 있는 다중 마스터 버스 시스템입니다.
- **실시간 기능**: CAN 프로토콜은 실시간이므로 시간 민감도가 높은 애플리케이션에 적합합니다.
- **내결함성**: CAN 강력한 오류 감지 및 내결함성을 갖추고 있어 열악한 환경에서도 안정적으로 작동할 수 있습니다.
- **우선순위**: 메시지 우선순위는 메시지 ID에 따라 결정됩니다. ID가 낮을수록 우선순위가 높습니다.

<span id="doc-section-2" className="armsom-section-anchor" />

## 4.2 사용 예 CAN {#42-example-of-using-can}

### 4.2.1 CAN 핀 {#421-can-pins}

ArmSoM-Sige7 예의 경우 40 핀 헤더에서 CAN의 위치는 다음과 같습니다.

[Sige7 40PIN 핀아웃](/ko/interface-usage/40pin#16-armsom-sige7)

| 인터페이스 | 핀        | 기능           |
|-----------|------------|--------------------|
| CAN1_TX_M1 | 3          | CAN1_M1 데이터 전송 핀 |
| CAN1_RX_M1 | 5          | CAN1_M1 데이터 수신 핀 |
| CAN1_RX_M0 | 12         | CAN1_M0 데이터 전송 핀 |
| CAN1_TX_M0 | 35         | CAN1_M0 데이터 수신 핀 |

### 4.2.2 하드웨어 연결 {#422-hardware-connections}
CAN 모듈 간 연결: **CAN_TX** 에 연결 **CAN_TX**, 그리고 **CAN_RX** 에 연결 **CAN_RX**.

![can-real](/img/general-tutorial/interface-usage/can-real.png)

<div className="armsom-image-caption">진짜일 수 있다</div>


### 4.2.3 커널 구성 {#423-kernel-configuration}

- **rockchip_linux_defconfig** 구성:
```bash
CONFIG_CAN=y
CONFIG_CAN_DEV=y
CONFIG_CAN_ROCKCHIP=y
CONFIG_CANFD_ROCKCHIP=y
```

- 커널 구성:
```bash
cd kernel
make ARCH=arm64 menuconfig
make savedefconfig
```

- 선택: 
  - **네트워킹 지원** → **CAN 버스 하위 시스템 지원** (`*`)
  - **CAN 장치 드라이버** (`*`) → **Netlink를 지원하는 플랫폼 CAN 드라이버** (`*`)

![can-config](/img/general-tutorial/interface-usage/can-config.png)

<div className="armsom-image-caption">구성 가능</div>


### 4.2.4 DTS 노드 구성 {#424-dts-node-configuration}

**주요 매개변수**:
- **인터럽트**: 변환이 완료되면 발생하는 인터럽트 신호입니다.
- **시계**: 클럭 스위치를 구동하는 데 사용되는 클럭 속성, 버스를 재설정하는 데 사용되는 재설정 속성입니다.
- **핀 컨트롤**: CAN 관련 핀 설정 및 기능 다중화를 구성합니다.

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

- `compatible = "rockchip,can-1.0"` CAN 컨트롤러 드라이버를 일치시키는 데 사용됩니다.
- `compatible = "rockchip,can-2.0"` CANFD 컨트롤러 드라이버를 일치시키는 데 사용됩니다.
- `assigned-clock-rates` CAN 클럭 속도를 구성하는 데 사용됩니다. CAN 비트 ​​전송률이 3 Mbps 이하인 경우 보다 안정적인 신호를 위해 CAN 클럭을 100 MHz로 설정하는 것이 좋습니다. 3 Mbps보다 높은 비트 전송률의 경우 200 MHz 클럭이면 충분합니다.
- **핀 컨트롤** 구성: 실제 보드 레이아웃에 따라 구성 `can_h` 그리고 `can_l` CAN 기능용 핀입니다.

### 4.2.5 활성화 CAN 통신 인터페이스 {#425-enabling-can-communication-interface}

기본적으로 CAN 인터페이스는 비활성화되어 있으며, 사용하려면 활성화해야 합니다.

최신 ArmSoM SDK로 만든 Debian 12 및 Ubuntu 22.04 이미지에서는 다음 두 방법 중 하나를 선택하세요.

**메뉴에서 설정** — 터미널에서 [`sudo armsom-overlay`](/advanced-manual/overlay#menu-config) 명령을 실행하세요. 보드 모델과 배선에 맞는 CAN 항목을 선택하고 변경 사항을 저장한 후 보드를 재부팅하세요.

**수동 설정** — 텍스트 편집기에서 `/boot/uEnv/uEnv.txt` 파일을 열고 아래 예시를 참고하여 보드에 맞게 수정하세요.

활성화하려면 `rk3588-can1-m1`, 다음 줄을 추가합니다(예:).

```
dtoverlay=/dtb/overlay/rk3588-armsom-can1-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-i2c0-m1.dtbo
```

제거 `#` dtoverlay 이전, 편집 후 파일을 저장하고 편집기를 종료하여 구성이 적용되도록 시스템을 다시 시작합니다.

```bash
armsom@armsom:~$ sudo vi /boot/uEnv/uEnvarmsom-sige7.txt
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

위 수정 사항을 실행한 후 시스템을 다시 시작합니다.
```
armsom@armsom:~$ sync
armsom@armsom:~$ sudo reboot
```

:::tip
- Q: 전원을 직접 뽑아 시스템을 재부팅하면 파일이 업데이트되지 않거나 오버레이 시스템이 시작되지 않는 경우도 있나요?
- A: 갑자기 전원을 끊거나 강제로 종료할 경우, 메모리(RAM)에서 저장장치(예: 하드드라이브, SSD)로 파일이 제대로 동기화되지 않을 위험이 있습니다. 이는 운영 체제가 일반적으로 메모리에 데이터를 캐시하고 주기적으로 디스크에 쓰기 때문에 발생합니다. 이 문제를 방지하려면 종료하기 전에 "sync" 명령을 실행하여 전원을 끄거나 종료하기 전에 모든 데이터가 디스크에 기록되었는지 확인하는 것이 좋습니다.

:::

<span id="doc-section-3" className="armsom-section-anchor" />

## 4.3 CAN 의사소통 테스트 {#43-can-communication-testing}

- **현재 네트워크 장치 확인**:
```bash
ifconfig -a
```

- **시작 CAN**:
```bash
ip link set can0 down    # Disable CAN interface
ip link set can0 type can bitrate 500000   # Set bitrate to 500 Kbps
ip -details -statistics link show can0    # Show can0 details
ip link set can0 up      # Enable CAN interface
```

- **CAN 메시지 보내기**:
```bash
cansend can0 123#DEADBEEF            # Send (Standard Frame, Data Frame, ID: 123, Data: DEADBEEF)
cansend can0 123#R                   # Send (Standard Frame, Remote Frame, ID: 123)
cansend can0 00000123#12345678       # Send (Extended Frame, Data Frame, ID: 00000123, Data: DEADBEEF)
cansend can0 00000123#R              # Send (Extended Frame, Remote Frame, ID: 00000123)
```

- **CAN 메시지 받기**:
```bash
candump can0       # Dump CAN messages from can0
```
