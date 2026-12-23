---
description: "PWM 사용법에 대한 공식 ArmSoM 기술 문서입니다. 제품 사양, 구성 단계, 사용 지침 및 임베디드 개발 참조를 찾아보세요."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "PWM Usage"]
image: /img/armsom-social-card.png
sidebar_label: "6. PWM 사용법"
slug: /interface-usage/pwm
sidebar_position: 6
---

# 6. PWM 사용법 {#6-pwm-usage}

펄스 폭 변조(PWM)는 펄스 신호의 폭을 조정하여 전력 전송을 제어하는 데 사용되는 기술입니다. 이는 모터 속도 제어, LED 밝기 조정 및 디지털 신호를 사용하여 아날로그 제어를 시뮬레이션하는 기타 시나리오와 같은 애플리케이션에 일반적으로 사용됩니다.

**PWM의 주요 기능**

- **조정 가능한 듀티 사이클**: PWM의 주요 특징은 신호의 "켜짐" 상태와 "꺼짐" 상태의 비율인 듀티 사이클을 조정하는 기능입니다. 듀티 사이클을 조정하면 부하에 전달되는 전력을 효율적으로 제어할 수 있습니다.

- **주파수 제어**: PWM 신호의 주파수는 펄스가 반복되는 속도를 결정합니다. 주파수 범위는 애플리케이션 요구 사항에 따라 수 헤르츠(Hz)에서 수 킬로헤르츠(kHz)까지입니다.

- **고효율**: PWM 신호는 신호가 완전히 "켜지거나" 완전히 "꺼져" 전력 손실을 최소화하므로 매우 효율적입니다.

- **디지털 신호를 사용한 아날로그 제어 시뮬레이션**: PWM 신호는 디지털이지만 다양한 듀티 사이클은 연속 아날로그 전압을 효과적으로 시뮬레이션할 수 있으므로 모터 및 조명과 같은 장치를 제어하는 데 이상적입니다.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">6.1 PWM 작동 원리</a><a href="#doc-section-2">6.2 PWM 사용 예</a><a href="#doc-section-3">6.3 상세 PWM 사용법</a><a href="#doc-section-4">6.4 PWM 백라이트</a><a href="#doc-section-5">6.5 일반적인 문제</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 6.1 PWM 작동 원리 {#61-pwm-working-principle}

PWM 신호는 구형파이며, 여기서 높은 레벨(ON) 기간을 펄스 폭이라고 하고 낮은 레벨(OFF) 기간을 기간의 나머지 부분이라고 합니다. 신호의 듀티 사이클은 전체 기간에 대한 하이 레벨 시간의 비율입니다.

듀티 사이클은 일반적으로 백분율로 표시됩니다.

**듀티 사이클 = (상위 수준 시간 / 기간) × 100%**

예를 들면:

- 50% 듀티 사이클은 신호가 해당 기간의 절반 동안 높은 레벨로 유지되고 나머지 절반 동안은 낮은 레벨로 유지됨을 의미합니다.
- 25% 듀티 사이클은 신호가 해당 기간의 1/4 동안 높게 유지되고 나머지 3/4 동안 낮게 유지됨을 의미합니다.

<span id="doc-section-2" className="armsom-section-anchor" />

## 6.2 PWM 사용 예 {#62-pwm-usage-examples}

### 6.2.1 PWM 핀 {#621-pwm-pins}

ArmSoM 시리즈 보드에는 모든 40 핀에 PWM 핀이 있습니다. 예를 들어 Sige7을 사용하면 다음과 같습니다. [Sige7 40PIN 정의](https://docs.armsom.org/armsom-sige7#hardware-pin-definitions)

### 6.2.2 PWM 통신 인터페이스 활성화 {#622-enabling-pwm-communication-interfaces}

PWM 인터페이스는 기본적으로 비활성화되어 있으며 사용하려면 활성화해야 합니다.

최신 ArmSoM SDK로 만든 Debian 12 및 Ubuntu 22.04 이미지에서는 다음 두 방법 중 하나를 선택하세요.

**메뉴에서 설정** — 터미널에서 [`sudo armsom-overlay`](/advanced-manual/overlay#menu-config) 명령을 실행하세요. 보드 모델과 배선에 맞는 PWM 항목을 선택하고 변경 사항을 저장한 후 보드를 재부팅하세요.

**수동 설정** — 텍스트 편집기에서 `/boot/uEnv/uEnv.txt` 파일을 열고 아래 예시를 참고하여 보드에 맞게 수정하세요.

```bash
sudo vi /boot/uEnv/uEnv.txt
```

pwm2-m1 및 pwm5-m2의 활성화를 예로 들어 다음과 같이 수정합니다.
```
root@armsom:~# vi /boot/uEnv/uEnvarmsom-sige7.txt
...
dtoverlay=/dtb/overlay/rk3588-armsom-pwm2-m1.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm3-m1.dtbo
dtoverlay=/dtb/overlay/rk3588-armsom-pwm5-m2.dtbo
#dtoverlay=/dtb/overlay/rk3588-armsom-pwm6-m2.dtbo
.....
```

편집 후 파일을 저장하고 편집기를 종료합니다. 변경 사항을 적용하려면 시스템을 재부팅하십시오.

```bash
// First execute sync
root@armsom-sige5:/home/armsom# sync
root@armsom-sige5:/home/armsom# sudo reboot
```

:::tip
- Q: 전원을 직접 뽑아 시스템을 재부팅하면 파일이 업데이트되지 않거나 오버레이 시스템이 시작되지 않는 경우도 있나요?
- A: 갑자기 전원을 끊거나 강제로 종료할 경우, 메모리(RAM)에서 저장장치(예: 하드드라이브, SSD)로 파일이 제대로 동기화되지 않을 위험이 있습니다. 이는 운영 체제가 일반적으로 메모리에 데이터를 캐시하고 주기적으로 디스크에 쓰기 때문에 발생합니다. 이 문제를 방지하려면 종료하기 전에 "sync" 명령을 실행하여 전원을 끄거나 종료하기 전에 모든 데이터가 디스크에 기록되었는지 확인하는 것이 좋습니다.

:::

<span id="doc-section-3" className="armsom-section-anchor" />

## 6.3 상세 PWM 사용법 {#63-detailed-pwm-usage}

PWM의 커널 및 사용자 공간 사용량은 다음을 참조하세요. `Documentation/pwm.txt` 파일. 다음은 사용자 공간 섹션에 초점을 맞춘 것입니다. 에 설명된 대로 `pwm.txt` 문서에서 PWM는 다음 아래에 사용자 공간 인터페이스를 제공합니다. `/sys/class/pwm/` 디렉토리. PWM 드라이버가 성공적으로 로드되면 `pwmchip0` 디렉토리는 아래에 생성됩니다 `/sys/class/pwm/`. PWM 타이머 0를 활성화하려면 다음과 같이 작성하세요. `0` 에 `export` 파일. 이것은 `pwm0` 디렉토리. 반대로 글쓰기는 `0` 에 `unexport` 파일은 PWM 타이머를 비활성화하고 `pwm0` 디렉토리. 디렉터리에는 다음 파일이 포함되어 있습니다.

- `enable`: 쓰기 `1` PWM를 활성화하려면 다음을 작성하세요. `0` PWM를 비활성화합니다.
- `polarity`: 옵션은 `normal` 또는 `inversed`, 출력 핀 레벨이 반전되었는지 여부를 나타냅니다.
- `duty_cycle`: 일반 모드에서 이는 한 주기(나노초) 내 상위 레벨 기간의 지속 시간을 나타냅니다. 반전 모드에서는 낮은 수준의 지속 시간을 나타냅니다.
- `period`: PWM 파동의 주기를 나노초 단위로 나타냅니다.
- `oneshot_count`: 원샷 모드에서의 PWM 파형 개수를 나타냅니다. 값은 255를 초과할 수 없습니다.

### 6.3.1 PWM 장비 확인 {#631-check-pwm-equipment}

PWM 통신 인터페이스를 활성화한 후 다음 명령을 사용하여 PWM이 켜져 있는지 확인할 수 있습니다.

```
root@armsom:~# ls /sys/class/pwm/
pwmchip0  pwmchip1  pwmchip2
root@armsom:~# cat /sys/kernel/debug/pwm
platform/febd0010.pwm, 1 PWM device
 pwm-0   ((null)              ): period: 0 ns duty: 0 ns polarity: normal

platform/fd8b0020.pwm, 1 PWM device
 pwm-0   ((null)              ): period: 0 ns duty: 0 ns polarity: normal

platform/fd8b0010.pwm, 1 PWM device
 pwm-0   (pwm-fan             ): requested period: 50000 ns duty: 0 ns polarity: normal
```
시스템은 기본적으로 팬 PWM을 활성화하도록 설정되어 있습니다. 여러 개의 PWM 장치 트리 플러그인이 활성화되면 PWM 컨트롤러 값이 작을수록 시스템에서 할당하는 PWM 칩도 작아집니다. 예를 들어 위의 예에서
Pwmchip1은 pwm2-m1에 해당하고, pwmchip2는 pwm5-m2에 해당하며, pwm-fan에 해당하는 노드는 pwmchip0에 해당하는 pwm1입니다.

### 6.3.2 PWM 제어 모드 {#632-pwm-control-mode}

아래는 이에 대한 예입니다. `pwmchip1` 설정하다 `pwm2` 출력 주파수는 100KHz, 듀티 사이클은 50%, 일반 극성, 원샷 모드:

```

echo 0 > /sys/class/pwm/pwmchip1/export


echo 1000000 > /sys/class/pwm/pwmchip1/pwm0/period


echo 500000 > /sys/class/pwm/pwmchip1/pwm0/duty_cycle


echo "normal" > /sys/class/pwm/pwmchip1/pwm0/polarity


echo 1 > /sys/class/pwm/pwmchip1/pwm0/enable


echo 0 > /sys/class/pwm/pwmchip1/unexport
```

<span id="doc-section-4" className="armsom-section-anchor" />

## 6.4 PWM 백라이트 {#64-pwm-backlight}

연속 모드는 PWM, 특히 백라이트에 가장 자주 사용됩니다.

### 6.4.1 백라이트 DTS {#641-backlight-dts}

다음은 DTS 파일의 일반적인 백라이트 구성 노드입니다.


<details className="armsom-long-code"><summary>전체 코드/명령 및 출력 확장(완전 원본)</summary>

```
backlight: backlight {
    compatible = "pwm-backlight";
    pwms = <&pwm0 0 25000 0>;
    brightness-levels = <
        0 1 2 3 4 5 6 7
        8 9 10 11 12 13 14 15
        16 17 18 19 20 21 22 23
        24 25 26 27 28 29 30 31
        32 33 34 35 36 37 38 39
        40 41 42 43 44 45 46 47
        48 49 50 51 52 53 54 55
        56 57 58 59 60 61 62 63
        64 65 66 67 68 69 70 71
        72 73 74 75 76 77 78 79
        80 81 82 83 84 85 86 87
        88 89 90 91 92 93 94 95
        96 97 98 99 100 101 102 103
        104 105 106 107 108 109 110 111
        112 113 114 115 116 117 118 119
        120 121 122 123 124 125 126 127
        128 129 130 131 132 133 134 135
        136 137 138 139 140 141 142 143
        144 145 146 147 148 149 150 151
        152 153 154 155 156 157 158 159
        160 161 162 163 164 165 166 167
        168 169 170 171 172 173 174 175
        176 177 178 179 180 181 182 183
        184 185 186 187 188 189 190 191
        192 193 194 195 196 197 198 199
        200 201 202 203 204 205 206 207
        208 209 210 211 212 213 214 215
        216 217 218 219 220 221 222 223
        224 225 226 227 228 229 230 231
        232 233 234 235 236 237 238 239
        240 241 242 243 244 245 246 247
        248 249 250 251 252 253 254 255
    >;
    default-brightness-level = <200>;
    enable-gpios = <&gpio1 13 GPIO_ACTIVE_HIGH>;
};
```

</details>


- `pwms = <&pwm0 0 25000 0>` 위의 PWM 노드 섹션에 설명되어 있습니다.
- 는 `brightness-levels` 배열에는 일반적으로 256 요소가 포함되며, 255는 PWM의 최대 밝기를 나타냅니다.
- `default-brightness-level` 이 예에서는 200로 설정된 기본 백라이트 수준을 지정합니다.
- `enable-gpios` 백라이트를 활성화하는 데 사용되는 GPIO 핀을 나타내며, 사용하지 않으면 삭제할 수 있습니다.

### 6.4.2 PWM 백라이트 디버깅 {#642-pwm-backlight-debugging}

백라이트 꺼짐 값을 결정하려면 `brightness-level`, 명령줄을 통해 값을 써서 백라이트 밝기를 디버깅할 수 있습니다. `/sys/class/backlight/backlight/brightness`. PWM를 일반 극성으로 설정한 경우 값의 범위는 0부터 255까지입니다. 당신은 조정할 수 있습니다 `brightness-levels` 그에 따라 배열하여 관찰된 백라이트 밝기를 기반으로 최소값과 최대값을 변경합니다.

<span id="doc-section-5" className="armsom-section-anchor" />

## 6.5 일반적인 문제 {#65-common-issues}

### 6.5.1 PWM PWM 레귤레이터용 핀 풀 구성 {#651-pwm-pin-pull-configuration-for-pwm-regulator}

재부팅하는 동안 GRF 레지스터가 재설정되지 않아 PWM 조정기의 기본 전압이 변경될 수 있습니다. 이를 방지하려면 PWM 핀의 풀업 또는 풀다운을 기본 상태와 일치하도록 구성하세요. 이는 전압 조정을 위해 PWM를 사용할 때만 필요합니다.

- 하드웨어 회로도를 사용하여 PWM 핀의 기본 풀업 또는 풀다운 상태를 결정합니다. 예를 들어 전압 조정기인 PWM2의 경우 풀 구성에 대한 회로도를 확인하세요(예: 풀다운의 경우 "d", 풀업의 경우 "u").

- DTS 파일에서 PWM 풀다운 pinctrl을 정의합니다.

```
pwm2_pin_pull_down: pwm2-pin-pull-down {
    rockchip,pins =
    <1 19 RK_FUNC_1 &pcfg_pull_down>;
};
```

- 그런 다음 DTS에서 PWM pinctrl을 적용합니다.

```
&pwm2 {
    status = "okay";
    pinctrl-names = "active";
    pinctrl-0 = <&pwm2_pin_pull_down>;
};
```

### 6.5.2 오실로스코프에서 PWM 파형을 감지할 수 없습니다. {#652-unable-to-detect-pwm-waveform-on-oscilloscope}

오실로스코프에 파형이 표시되지 않으면 다음을 확인하십시오.

1. PWM 카운터 레지스터를 검사하여 값이 변경되는지 확인합니다. 레지스터가 변경되지 않으면 PWM 작업에 문제가 있음을 나타냅니다.
2. 일반적인 문제에는 클럭 문제, 잘못된 PWM 레지스터 구성(예: PWM 활성화, 올바른 듀티 사이클 설정) 및 RK3368와 같은 칩에 필요한 추가 구성이 포함됩니다.

카운터 레지스터가 변경되지만 신호가 여전히 표시되지 않으면 다음과 같은 핀 구성에 문제가 있을 수 있습니다.

1. IOMUX 문제.
2. IO 도메인 구성이 잘못되었습니다.
