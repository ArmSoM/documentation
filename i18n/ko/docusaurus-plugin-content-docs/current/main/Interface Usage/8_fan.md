---
description: "FAN 인터페이스에 대한 공식 ArmSoM 기술 문서입니다. 제품 사양, 구성 단계, 사용 지침 및 임베디드 개발 참조를 찾아보세요."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "FAN Interface"]
image: /img/armsom-social-card.png
sidebar_label: "8. 팬 인터페이스"
slug: /interface-usage/fan
sidebar_position: 8
---

# 8. 팬 인터페이스 {#8-fan-interface}

## 8.1 인터페이스 모델 및 연결 {#81-interface-model-and-connection}

팬 커넥터와 제어 회로는 보드에 따라 다릅니다. 아래 모델은 PWM 스위치 로우사이드 속도 제어 기능이 있는 5V 팬을 사용합니다. 스위치드 리턴은 독립형 로직 PWM 출력이 아닙니다.

| 제품/하드웨어 개정 | 커넥터 | 핀 정의 |
| --- | --- | --- |
| Sige5 V1.3, Sige7 V1.1 | CN32, 0.8mm 1×3P | 1: 5V; 2: GND; 3: PWM 스위치 로우사이드 리턴 |
| Sige6 V1.0 | J19, 0.8mm 1×2P | 1: 5V; 2: PWM 스위치 로우사이드 리턴 |
| 다른 모델 | 제품 회로도/핀 표를 참조하세요. | 핀 수나 전선 색상으로 배선을 추론하지 마십시오. |

![sige5-fan](/img/general-tutorial/interface-usage/fan.png)

<div className="armsom-image-caption">sige5-팬</div>

**연결 참고사항:**
- 5V 핀은 팬을 공급합니다. GND은 고정지상입니다.
- 보드 트랜지스터는 로우사이드 리턴을 전환합니다. 2선식 팬은 PWM 속도 제어를 위해 스위치드 리턴을 사용합니다. 음극 리드를 고정 접지에 연결하면 이 회로를 우회합니다.
- 3 /four-wire 팬의 PWM 입력, 회전수 출력, 전원 리턴은 서로 다른 신호입니다. 팬 부품 번호, 배선, 보드 핀 정의를 확인하고 치수는 커넥터 사양을 참조하십시오.

## 8.2 선풍기 사용하기 {#82-using-the-fan}

다음 예에는 6가지 상태(0~5)가 있습니다. 온도 임계값과 PWM 값은 이미지와 장치 트리에 따라 다릅니다.

| 온도   | 상태 | PWM 속도 |
| ------------- | ----- | --------- |
| 아래 50°C    | 0     | 0         |
| 50°C - 55°C   | 1     | 50        |
| 55°C - 60°C   | 2     | 100       |
| 60°C - 65°C   | 3     | 150       |
| 65°C - 70°C   | 4     | 200       |
| 70°C 이상    | 5     | 250       |

### 8.2.1 Verify PWM 팬 장치가 인식되었습니다. {#821-verify-pwm-fan-device-is-recognized}

재부팅 후 다음 명령을 실행하여 팬 장치가 올바르게 인식되고 구성되었는지 확인할 수 있습니다.

```
root@armsom-sige5:/home/armsom# ls /sys/class/thermal/
```

장치 트리에서 pwm-fan 구성이 성공하면 다음과 같은 디렉터리가 표시되어야 합니다. `thermal_zoneX`, 팬 제어와 관련된 정보가 포함되어 있습니다.

### 8.2.2 온도 및 팬 속도 조정 {#822-adjusting-temperature-and-fan-speed}

팬 속도는 온도에 따라 제어됩니다. 시스템 온도가 특정 임계값에 도달하면 시스템이 자동으로 팬 속도를 조정합니다. 팬이 올바르게 작동하는지 테스트하기 위해 온도 변화를 수동으로 시뮬레이션할 수 있습니다.

열 하위 시스템을 통해 온도 정책을 제어할 수 있습니다. 예를 들어 현재 온도 상태를 확인하려면 다음 명령을 사용할 수 있습니다.

```
root@armsom-sige5:/home/armsom# cat /sys/class/thermal/thermal_zone0/temp
```

온도가 특정 임계값을 초과하면 시스템이 자동으로 팬 속도를 조정합니다. 예를 들어 스트레스 테스트를 사용하여 칩 온도를 빠르게 높이고 팬 작동을 확인할 수 있습니다.

```
root@armsom-sige5:/home/armsom# stress --cpu 4
```
