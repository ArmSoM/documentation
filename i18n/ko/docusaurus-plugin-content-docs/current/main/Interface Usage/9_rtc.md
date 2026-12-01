---
description: "9_rtc에 대한 공식 ArmSoM 기술 문서. 제품 사양, 구성 단계, 사용 지침 및 임베디드 개발 참조를 찾아보세요."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "9_rtc"]
image: /img/armsom-social-card.png
sidebar_label: "9. RTC 인터페이스"
slug: /interface-usage/rtc
sidebar_position: 9
---
## 9. RTC 인터페이스 {#9-rtc-interface}

### 9.1 RTC 소개 {#91-rtc-introduction}

RTC(Real-Time Clock)는 현재 날짜와 시간을 추적하는 시간 관리 장치입니다.

는 **HYM8563** 정확한 시간과 날짜 정보를 제공하는 저전력 실시간 시계(RTC) 칩입니다. 여기에는 프로그래밍 가능한 클록 출력, 인터럽트 출력 및 전원 차단 감지기가 포함되어 있습니다. 모든 주소와 데이터는 I2C 버스 인터페이스를 통해 직렬로 전송됩니다. 최대 버스 속도는 400Kbits/s이며, 각 읽기 또는 쓰기 작업 후에 내장 주소 레지스터가 자동으로 증가합니다.

주요 특징과 기능은 다음과 같습니다. **HYM8563** 칩:

- **시계 및 달력 기능**: HYM8563은 정확한 시간 및 날짜 정보를 제공하여 연도, 월, 일, 요일, 시, 분, 초의 표시 및 타이밍을 지원합니다.
- **배터리 구동**: 칩에는 배터리 구동 회로가 장착되어 있어 주 전원 공급 장치가 꺼진 경우에도 지속적인 작동을 보장합니다.
- **알람 기능**: 칩에는 알람 기능이 통합되어 있어 지정된 시간에 도달하면 경고를 발생시키는 알람 시간을 설정할 수 있습니다.
- **타이머 기능**: 타이머 기능도 포함되어 있어 시작 시간과 지속 시간을 설정하고 타이머가 만료되면 이벤트를 트리거할 수 있습니다.
- **온도 보상**: 칩에는 시간 정확도를 유지하기 위해 주변 온도에 따라 클록 주파수를 자동으로 조정하는 온도 보상 기능이 있습니다.
- **통신 인터페이스**: HYM8563은 I2C(Inter-Integrated Circuit) 인터페이스를 통해 메인 컨트롤러 또는 마이크로프로세서와 통신합니다. 이 간단하고 사용하기 쉬운 인터페이스는 많은 임베디드 시스템에서 널리 사용됩니다.

### 9.2 RTC 사용 예 {#92-rtc-usage-example}

#### 9.2.1 구성도 {#921-schematic-diagram}
![rtc-sch](/img/general-tutorial/interface-usage/rtc-sch.jpg)

<div className="armsom-image-caption">RTC-SCH</div>


:::tip
- ArmSoM 제품에는 이미 클럭 칩이 포함되어 있으므로 RTC 전원 공급 장치를 연결하기만 하면 됩니다.
- RTC 배터리는 0.8mm 1x2P 스루홀 커넥터를 사용합니다. 자세한 사양은 네트워크 디스크 커넥터 데이터시트에서 확인할 수 있습니다.

:::

#### 9.2.2 RTC 핀아웃 {#922-rtc-pinout}

| RTC 전원 | 핀  | 기능 |
| --------- | ---- | -------- |
| +         | 1    | 긍정적 |
| -         | 2    | 네거티브 |

#### 9.2.3 커널 구성 {#923-kernel-configuration}

- **rockchip_linux_defconfig** 구성:

```bash
CONFIG_RTC_HCTOSYS=y                # Enable RTC time setting to system time
CONFIG_RTC_HCTOSYS_DEVICE="rtc0"    # Default RTC device for time synchronization
CONFIG_RTC_SYSTOHC=y                # Enable system time setting to RTC
CONFIG_RTC_SYSTOHC_DEVICE="rtc0"    # Default RTC device for system time synchronization
```

#### 9.2.4 장치 트리 구성 {#924-device-tree-configuration}

```bash
&i2c6 {
	status = "okay";
	hym8563: hym8563@51 {
		compatible = "haoyu,hym8563";
		reg = <0x51>;
		#clock-cells = <0>;
		clock-frequency = <32768>;
		clock-output-names = "hym8563";
		pinctrl-names = "default";
		pinctrl-0 = <&rtc_int>;
		interrupt-parent = <&gpio0>;
		interrupts = <RK_PB0 IRQ_TYPE_LEVEL_LOW>;
	};
};

&pinctrl {
	hym8563 {
			rtc_int: rtc-int {
				rockchip,pins = <0 RK_PB0 RK_FUNC_GPIO &pcfg_pull_none>;
			};
	};
};
```

#### 9.2.5 RTC 디버깅 {#925-rtc-debugging}

- RTC가 I2C 버스에 탑재되어 있는지 확인하세요.

```bash
root@armsom-sige5:/home/armsom# sudo i2cdetect -y 2
     0  1  2  3  4  5  6  7  8  9  a  b  c  d  e  f
00:                         -- -- -- -- -- -- -- --
10: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
20: -- -- UU -- -- -- -- -- -- -- -- -- -- -- -- --
30: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
40: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
50: -- UU -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
60: -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --
70: -- -- -- -- -- -- -- --
```

I2C 디바이스(RTC)가 탑재된 것을 확인할 수 있습니다. `/dev/i2c-6` 주소가 있는 버스 `0x51`.

## 9.3 RTC 테스트 {#93-rtc-testing}

Linux 시스템에는 시스템 시간과 RTC 시간이라는 두 가지 유형의 시간이 있습니다.

- **시스템 시간**: 운영 체제에 의해 유지 관리되며 일반적으로 시스템의 부팅 타임스탬프를 기반으로 현재 날짜와 시간을 나타냅니다.
- **RTC 시간**: 하드웨어 시계(일반적으로 온보드 실시간 시계 칩)에 의해 유지되며 시스템 전원이 꺼지는 시간을 추적합니다. RTC는 일반적으로 전원이 없어도 계속 작동합니다.

### 9.3.1 사용 중 `hwclock` 그리고 `date` 명령 {#931-using-hwclock-and-date-commands}

Linux에서는 `date` 그리고 `time` 명령은 시스템 시간을 조작하는 데 사용됩니다. `hwclock` 명령은 RTC 시간을 읽고 설정하는 데 사용됩니다.

#### 9.3.2 VRTC 시간 보기 {#932-view-rtc-time}

현재 RTC 시간을 읽으려면 다음을 사용하십시오. `hwclock -r` 명령:

```bash
root@armsom-sige5:/home/armsom# hwclock -r
2025-01-04 15:49:01.391974+08:00
```

이는 RTC 시간이 2025-01-04 15:49:01이고 시간대 정보가 있음을 나타냅니다(UTC+8의 경우 +08:00).

#### 9.3.3 Vew 시스템 시간 {#933-view-system-time}

현재 시스템 시간을 보려면 `date` 명령:

```bash
root@armsom-sige5:/home/armsom# date
Sat Jan 04 2025 15:49:21 CST
```

이는 시스템 시간이 중국 표준시(CST) 기준으로 2025-01-04 15:49:21임을 나타냅니다.

#### 9.3.4 시스템 시간을 RTC에 동기화 {#934-sync-system-time-to-rtc}

현재 시스템 시간을 RTC와 동기화하려면 다음 명령을 사용하십시오.

```bash
root@armsom-sige5:/home/armsom# sudo hwclock --systohc
```

이 명령은 현재 시스템 시간을 RTC에 기록합니다.

#### 9.3.5 RTC를 시스템 시간에 동기화 {#935-sync-rtc-to-system-time}

RTC 시간을 시스템 시간과 동기화하려면 다음 명령을 사용하십시오.

```bash
root@armsom-sige5:/home/armsom# sudo hwclock --hctosys
```

그러면 시스템 시간이 RTC 시간으로 설정됩니다.

#### 9.3.6 전원 끄기 및 재부팅 {#936-power-off-and-reboot}

기기를 끄고 3분을 기다린 후 시스템을 재부팅하고 시스템 시간을 다시 확인하세요.

```bash
root@armsom-sige5:/home/armsom# date   # Sync RTC to system time
Sat Jan 04 2025 15:52:31 CST
```

이는 RTC 시간에서 시스템 시간이 성공적으로 업데이트되었음을 나타냅니다.
