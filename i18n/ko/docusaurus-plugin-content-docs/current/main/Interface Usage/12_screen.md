---
description: "화면 및 터치 사용에 대한 공식 ArmSoM 기술 문서입니다. 제품 사양, 구성 단계, 사용 지침 및 임베디드 개발 참조를 찾아보세요."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Screen&Touch Usage"]
image: /img/armsom-social-card.png
sidebar_label: "12. 화면 및 터치 사용법"
slug: /interface-usage/screen
sidebar_position: 12
---

# 12.  화면 및 터치 사용법 {#12--screentouch-usage}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">12.1 미피 화면</a><a href="#doc-section-2">12.2 HDMI</a><a href="#doc-section-3">12.3 typec (DP 디스플레이)</a><a href="#doc-section-4">12.4 화면 디버깅 방법</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 12.1 미피 화면 {#121-mipi-screen}

ArmSoM 제품은 MIPI-DSI 지원 적응을 지원합니다. [ArmSoM 디스플레이 10 HD] 모듈

다음 다이어그램에 따라 배선을 연결하십시오.

![sige7-display-10-hd](/img/general-tutorial/display-10-hd.png)

<div className="armsom-image-caption">sige7-디스플레이-10-hd</div>


:::caution

MIPI-DSI 인터페이스는 핫 스와핑 작업을 지원하지 않습니다. 시스템 전원이 켜져 있는 동안 디스플레이 화면을 연결하거나 분리하지 마십시오. 전원이 켜져 있는 동안 연결하거나 연결을 끊으면 회로에 단락이 발생하여 보드의 보호 메커니즘이 자동으로 종료될 수 있습니다. 심한 경우 칩 인터페이스가 손상되거나 칩이 타버릴 수 있습니다.

:::

### 12.1.2 MIPI-DSI 통신 인터페이스 활성화 {#1212-enable-mipi-dsi-communication-interface}

MIPI-DSI 인터페이스는 기본적으로 꺼져 있으며 사용하려면 활성화해야 합니다.

최신 ArmSoM SDK로 만든 Debian 12 및 Ubuntu 22.04 이미지에서는 다음 두 방법 중 하나를 선택하세요.

**메뉴에서 설정** — 터미널에서 [`sudo armsom-overlay`](/advanced-manual/overlay#menu-config) 명령을 실행하세요. 보드 모델과 배선에 맞는 MIPI-DSI 항목을 선택하고 변경 사항을 저장한 후 보드를 재부팅하세요.

**수동 설정** — 텍스트 편집기에서 `/boot/uEnv/uEnv.txt` 파일을 열고 아래 예시를 참고하여 보드에 맞게 수정하세요.

```bash
sudo vi /boot/uEnv/uEnv.txt
```

armsom sige5-display-10hd 활성화를 예로 들어 armsom sige5-display-10hd를 다음과 같이 엽니다.

```bash
# Display
dtoverlay=/dtb/overlay/rk3588-armsom-sige7-display-1200x1900-10.1hd-overlay.dtbo
```

제거 `#` dtoverlay 이전, 편집 후 파일을 저장하고 편집기를 종료하여 구성이 적용되도록 시스템을 다시 시작합니다.

```bash
// Run sync first
armsom@armsom:~$ sync
armsom@armsom:~$ sudo reboot
```

- ArmSoM 디스플레이 10 HD가 활성화되어 있는지 확인**

armsom-sige7-display-10hd 장치 트리 플러그인을 활성화한 후 보드를 다시 시작하면 시스템 화면/터미널 로그를 표시하는 MIPI DSI 화면을 볼 수 있습니다.

:::tip

-Q1: 전원을 직접 뽑았다가 다시 시작하면 파일이 수정되지 않거나 오버레이 시스템 시작에 실패할 수 있나요?
-A1: 직접 연결을 끊거나 강제 종료할 경우 메모리(RAM)에서 저장 장치(하드 드라이브, SSD 등)로 파일이 적시에 동기화되지 않는 상황이 발생할 수 있습니다. 이는 운영 체제가 일반적으로 데이터를 일시적으로 메모리에 저장하고 주기적으로 이 데이터를 디스크에 쓰기 때문입니다. 이 문제를 방지하려면 종료하기 전에 'sync' 명령을 실행하여 모든 데이터가 디스크에 기록되었는지 확인한 후 플러그를 뽑거나 종료하는 것이 좋습니다.

:::

<span id="doc-section-2" className="armsom-section-anchor" />

## 12.2 HDMI {#122-hdmi}

HDMI는 기본적으로 켜져 있습니다.

|모델 | Sige7 | Sige5 | Sige3 | Sige1 | LM7 (w3) | CM5|
| ----- |  ----- | ------ |----- | ----- |----- |----- |
|해상도 | 8Kp60 | 4Kp120 | 4Kp60 | 4Kp60 | 8Kp60 | 4Kp120|

1. ArmSoM 제품과 HDMI 모니터를 HDMI 케이블로 연결하세요.
2. Linux 시스템을 시작한 후 HDMI 모니터에 이미지 출력이 나타나면 HDMI 인터페이스가 제대로 작동하고 있음을 나타냅니다.

:::tip

많은 노트북에는 HDMI 인터페이스가 함께 제공되지만 노트북의 HDMI 인터페이스에는 일반적으로 출력 기능만 있고 HDMI 기능은 없습니다. 즉, 노트북 화면에 다른 장치의 HDMI 출력을 표시할 수 없습니다.
개발 보드의 HDMI를 노트북의 HDMI 인터페이스에 연결하려면 먼저 노트북이 HDMI 기능을 지원하는지 확인하세요.
HDMI이 표시되지 않는 경우, 먼저 사용 중인 시스템이 데스크톱 버전인지 확인하세요. 서버버전이라면 단말기만 보입니다

:::

#### 12.2.1 HDMI VGA 디스플레이 테스트 {#1221-hdmi-to-vga-display-test}
1. 다음 액세서리를 준비해야 합니다.
-HDMI를 VGA 변환기로
-VGA 인터페이스 디스플레이를 지원하는 VGA 케이블 1개

2. HDMI VGA 디스플레이 테스트는 다음과 같습니다

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip

HDMI을 VGA 디스플레이로 사용하는 경우, ArmSoM Sige 제품 및 Linux 시스템은 개발 보드의 HDMI 인터페이스가 정상적으로 표시될 수 있는 한 어떠한 설정도 필요하지 않습니다. 따라서 테스트 중 문제가 발생하는 경우 HDMI to VGA 컨버터, VGA 케이블, 모니터에 문제가 있는지 확인하시기 바랍니다.

:::

<span id="doc-section-3" className="armsom-section-anchor" />

## 12.3 typec (DP 디스플레이) {#123-typec-dp-display}

DP 디스플레이 지원은 보드, 캐리어 라우팅 및 시스템 이미지에 따라 다릅니다.

|모델 | Sige7 | Sige5 | Sige3 | Sige1 | LM7 (w3) | CM5|
| ----- |  ----- | ------ |----- | ----- |----- |----- |
| 해결 한도 | 7680×4320@30Hz | 4K@120Hz | Type-C DP 없음 | Type-C DP 없음 | W3: 7680×4320@30Hz | CM5: 4K@120Hz, 이동통신사 라우팅 필요 |

이는 인터페이스 사양 제한이며 모든 패널/이미지에 대해 보장되는 모드는 아닙니다. LM7 및 CM5은 모듈이며 DP 신호를 라우팅하는 캐리어가 필요합니다. Type-C 커넥터만으로는 DP 지원을 의미하지 않습니다.

1. Typec 케이블을 사용하여 ArmSoM 제품과 Typec 디스플레이를 연결하세요.
2. Linux 시스템을 시작한 후 TypeC 모니터에 이미지 출력이 있으면 TypeC 인터페이스가 제대로 작동하고 있음을 나타냅니다.

:::tip

참고로 ArmSoM 제품의 TypeC 출력 기능은 5V/2A 입니다. 이 범위를 넘어서는 TypeC 디스플레이는 외부 전원 공급 장치를 사용하는 것이 좋습니다. 디스플레이 장치의 DP 인터페이스에 외부 전원 공급 장치가 필요한 경우 적합한 전원 어댑터를 찾아야 합니다.
일반적으로 디스플레이 장치의 사용 설명서에는 전압, 전류 및 기타 매개변수와 같은 필요한 전원 공급 장치의 사양이 명시되어 있습니다. 장치 손상을 방지하려면 요구 사항을 충족하는 전원 어댑터를 사용하십시오.

:::

<span id="doc-section-4" className="armsom-section-anchor" />

## 12.4 화면 디버깅 방법 {#124-screen-debugging-methods}

### 12.4.1 미피 화면 {#1241-mipi-screen}

MIPI 화면을 디버깅할 때 일반적으로 화면의 초기화 순서에 특별한 주의를 기울여야 합니다(` panel in sequence `) 및 전원 끄기 초기화 시퀀스(` panel exit sequence `).

**준비작업**

새로운 MIPI 화면을 구입할 때 화면 제조업체는 일반적으로 두 가지 중요한 문서를 제공합니다. * * 화면 사양 시트 * * 그리고 * * 화면 초기화 순서 * *. 이 문서는 화면 디버깅 및 구성을 위한 핵심 자료입니다. 다음은 ArmSoM 디스플레이 10 HD 화면을 예로 들어 이러한 자료를 사용하는 방법을 보여줍니다.

- 화면 사양서: 화면 사양서에서는 해상도, 색 농도, 인터페이스 유형 등 화면에 대한 세부 매개변수를 확인할 수 있습니다.
- 초기화 순서: 화면 제조업체는 제어 명령과 화면 시작 타이밍을 포함하는 초기화 순서를 제공합니다. 초기화 순서에는 *가 포함됩니다. * 패널을 순서대로 * * (전원 켜기 초기화) 및 * * 패널 종료 순서 * * (전원 끄기 초기화) 코드. 이러한 시퀀스를 올바르게 구성하면 시작 및 종료 중에 화면이 제대로 작동하도록 할 수 있습니다.

예를 들어 ArmSoM 디스플레이 10 HD 화면에 대해서는 관련 문서를 참조하세요. [ArmSoM 디스플레이 10 HD] (/armsom-display-10-hd).

![mipi-dsi](/img/general-tutorial/interface-usage/mipi-dsi.png)

<div className="armsom-image-caption">mipi-dsi</div>


#### 12.4.1.1.  디버깅 단계 분석 {#12411--debugging-step-analysis}

MIPI 화면의 조명 프로세스는 ArmSoM-Sige5를 예로 들어 설명합니다. GitHub: [armsom-sige5-display-10hd.dts]( https://github.com/ArmSoM/rockchip-kernel/blob/rk-6.1-rkr4.1/arch/arm64/boot/dts/rockchip/overlay/armsom-sige5-display-10hd.dts )

**1단계: 먼저 화면 백라이트를 켜세요.**

ArmSoM의 디바이스 트리 구성에 백라이트 제어에 관한 구성을 추가해야 합니다. 다음은 백라이트 구성과 관련된 단계입니다.

**백라이트 구성 노드**

MIPI 화면의 인터페이스 회로도에 따르면 화면 백라이트는 PWM1에 의해 제어되는 것으로 알려져 있습니다. RK 화면의 백라이트 구성 방법에 따라 다음과 같은 '백라이트' 구성 노드를 얻을 수 있습니다.


<details className="armsom-long-code"><summary>전체 코드/명령 및 출력 확장(완전 원본)</summary>

```dts
backlight: backlight {
    status = "okay";
    compatible = "pwm-backlight";
    pwms = <&pwm1_6ch_1 0 25000 0>;
    brightness-levels = <
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    95  95  95  95  95  95  95  95
    88  89  90  91  92  93  94  95
    96  97  98  99 100 101 102 103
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
};
```

</details>


구성 분석
```
-Compatible="PWM backlight": Specify that the backlight control is PWM backlight.
-` pwms=<&pwm1_6ch_1 0 25000 0>`: Associate the PWM signal with backlight control, specifying PWM1, frequency 25KHz, and duty cycle as 0.
-Brightness levels: Define the brightness levels of the backlight, where 95 and 200 represent brightness values, 255 represents maximum brightness, and 88 to 255 are effective brightness levels.
-` default brightness level=<200>`: Define the default backlight brightness as 200.
```

**2 단계: 화면 사양 및 초기화 순서에 따라 MIPI DSI 노드를 구성합니다.**

Linux 시스템에서 LCD 화면은 일반적으로 초기화 및 초기화 취소 프로세스를 거칩니다. 따라서 제조사에서 제공하는 초기화 코드를 MIPI DSI 드라이버에서 해당 DCS(Display Command Set) 시퀀스로 변환해야 합니다. 제조업체에서 레지스터 매뉴얼을 제공하지 않았기 때문에 어떤 레지스터가 구체적으로 구성되어 있는지 알 필요가 없습니다. 구성을 위해 초기화 시퀀스 코드를 장치 트리 형식으로 변환하기만 하면 됩니다.

더블바이트 명령을 예로 들면 초기화 코드는 다음과 유사할 수 있습니다.

```
Generic_Short_Write_1P(0xB0,0x01);
```

이 코드는 2바이트의 데이터 '0xB0 0x01'과 함께 0x15 명령을 보낸 후 5밀리초 지연을 보내는 것을 나타냅니다.

```
SET_GENERIC(4);
W_D(0x21); W_D(0xBF); W_D(0x80); W_D(0x99);
```
다음 구성으로 변환하겠습니다.
```
39 00 04 21 BF 80 99
```

이 방법을 통해 사용자는 제조사에서 제공하는 초기화 코드를 장치 트리에서 DCS 구성으로 하나씩 변환하여 화면이 정상적으로 시작되도록 할 수 있습니다.

RK 화면의 DCS 시퀀스를 얻기 위해 초기화 시퀀스 코드를 다음과 같이 구성합니다.



<details className="armsom-long-code"><summary>전체 코드/명령 및 출력 확장(완전 원본)</summary>

```
panel-init-sequence = [
        15 00 02 B0 01
        15 00 02 C0 26
        15 00 02 C1 10
        15 00 02 C2 0E
        15 00 02 C3 00
        15 00 02 C4 00
        15 00 02 C5 23
        15 00 02 C6 11
        15 00 02 C7 22
        15 00 02 C8 20
        15 00 02 C9 1E
        15 00 02 CA 1C
        15 00 02 CB 0C
        15 00 02 CC 0A
        15 00 02 CD 08
        15 00 02 CE 06
        15 00 02 CF 18
        15 00 02 D0 02
        15 00 02 D1 00
        15 00 02 D2 00
        15 00 02 D3 00
        15 00 02 D4 26
        15 00 02 D5 0F
        15 00 02 D6 0D
        15 00 02 D7 00
        15 00 02 D8 00
        15 00 02 D9 23
        15 00 02 DA 11
        15 00 02 DB 21
        15 00 02 DC 1F
        15 00 02 DD 1D
        15 00 02 DE 1B
        15 00 02 DF 0B
        15 00 02 E0 09
        15 00 02 E1 07
        15 00 02 E2 05
        15 00 02 E3 17
        15 00 02 E4 01
        15 00 02 E5 00
        15 00 02 E6 00
        15 00 02 E7 00
        15 00 02 B0 03
        15 00 02 BE 04
        15 00 02 B9 40
        15 00 02 CC 88
        15 00 02 C8 0C
        15 00 02 C9 07
        15 00 02 CD 01
        15 00 02 CA 40
        15 00 02 CE 1A
        15 00 02 CF 60
        15 00 02 D2 08
        15 00 02 D3 08
        15 00 02 DB 01
        15 00 02 D9 06
        15 00 02 D4 00
        15 00 02 D5 01
        15 00 02 D6 04
        15 00 02 D7 03
        15 00 02 C2 00
        15 00 02 C3 0E
        15 00 02 C4 00
        15 00 02 C5 0E
        15 00 02 DD 00
        15 00 02 DE 0E
        15 00 02 E6 00
        15 00 02 E7 0E
        15 00 02 C2 00
        15 00 02 C3 0E
        15 00 02 C4 00
        15 00 02 C5 0E
        15 00 02 DD 00
        15 00 02 DE 0E
        15 00 02 E6 00
        15 00 02 E7 0E
        15 00 02 B0 06
        15 00 02 C0 A5
        15 00 02 D5 1C
        15 00 02 C0 00
        15 00 02 B0 00
        15 00 02 BD 30

        15 00 02 F9 5C
        15 00 02 C2 14
        15 00 02 C4 14
        15 00 02 BF 15
        15 00 02 C0 0C


        15 00 02 B0 00
        15 00 02 B1 79
        15 00 02 BA 8F

        05 78 01 11
        05 78 01 29
	];
```

</details>



화면 사양서의 화면 매개변수와 결합하여 다음 구성을 얻습니다.
![screen-datasheet](/img/general-tutorial/interface-usage/screen-datasheet.png)

<div className="armsom-image-caption">스크린 데이터시트</div>


```
disp_timings0: display-timings {
    native-mode = <&dsi1_timing0>;
    dsi1_timing0: timing0 {
    clock-frequency = <160000000>;
    hactive = <1200>;
    vactive = <1920>;
    hfront-porch = <80>;
    hsync-len = <1>;
    hback-porch = <60>;
    vfront-porch = <35>;
    vsync-len = <1>;
    vback-porch = <25>;
    hsync-active = <0>;
    vsync-active = <0>;
    de-active = <0>;
    pixelclk-active = <1>;
    };
};
```

**3단계: 해당 DSI 노드를 열고 시작 로고를 사용합니다.**

```bash
//Open the PWM node for backlight
&pwm1_6ch_1 {
    status = "okay";
    pinctrl-names = "active";
    pinctrl-0 = <&pwm1m0_ch1>;
};
	
&mipidcphy0 {
    status = "okay";
};
	
&dsi_in_vp1 {
    status = "okay";
};

&vp1 {
    assigned-clocks = <&cru DCLK_VP1_SRC>;
    assigned-clock-parents = <&cru PLL_VPLL>;
}
	
//Configure DSI to display the startup logo
&route_dsi {
    status = "okay";
};
```

MIPI-DSI 미리보기
![display-armsom-10-hd](/img/general-tutorial/interface-usage/display-armsom-10-hd.jpeg)

<div className="armsom-image-caption">디스플레이-armsom-10-hd</div>


#### 12.4.1.2 디버깅 중 {#12412-debugging}

다음 명령을 사용하여 VOP 상태를 쿼리할 수 있습니다.

```bash
cat /sys/kernel/debug/dri/0/summary
```
획득된 VOP 상태는 다음 그림에 표시됩니다.
![display-vop](/img/general-tutorial/interface-usage/display-vop.png)

<div className="armsom-image-caption">디스플레이-VOP</div>

-Video Portx: Video Port의 현재 상태를 보여주는 표
- 커넥터: 현재 비디오 포트에 연결된 출력 인터페이스
- 디스플레이 모드: 비디오 포트의 현재 출력 타이밍
- Clusterx-winx(Esmartx-winx): 레이어 정보 

### 12.4.2 DP 화면 {#1242-dp-screen}
ArmSoM-W3 하드웨어에는 최대 7680×4320@30Hz(RK3588 데이터시트 V1.5) 해상도의 Type-C 인터페이스 출력 DP가 있으며, PHY 링크 속도는 8.1Gbps/lane에 도달할 수 있습니다.

#### 12.4.2.1 DTS 구성 {#12421-dts-configuration}

DP 컨트롤러의 구성은 다음과 같습니다.

```bash
&dp0 {
    status = "okay";
};
&dp0_in_vp2 {
    status = "okay";
};
```

PHY 구성은 다음과 같습니다.
```bash
&usbdp_phy0 {
&usbdp_phy0 {
	status = "okay";
	orientation-switch;
	svid = <0xff01>;
	sbu1-dc-gpios = <&gpio4 RK_PA6 GPIO_ACTIVE_HIGH>;
	sbu2-dc-gpios = <&gpio4 RK_PA7 GPIO_ACTIVE_HIGH>;

	port {
		#address-cells = <1>;
		#size-cells = <0>;
		usbdp_phy0_orientation_switch: endpoint@0 {
			reg = <0>;
			remote-endpoint = <&usbc0_orien_sw>;
		};

		usbdp_phy0_dp_altmode_mux: endpoint@1 {
			reg = <1>;
			remote-endpoint = <&dp_altmode_mux>;
		};
	};
};
```

**Type-C 인터페이스 구성 PD 칩**

Type-C 인터페이스는 Type-C의 CC 감지 및 PD 협상을 통해 레인 및 HPD의 상태를 구성해야 하므로 PD 칩 구성도 필요합니다.
(현재 fusb302 및 husb311과 같은 PD 칩 보유):

<details className="armsom-long-code"><summary>전체 코드/명령 및 출력 확장(완전 원본)</summary>

```bash
&i2c4 {
	status = "okay";
	pinctrl-names = "default";
	pinctrl-0 = <&i2c4m1_xfer>;

	usbc0: fusb302@22 {
		compatible = "fcs,fusb302";
		reg = <0x22>;
		interrupt-parent = <&gpio3>;
		interrupts = <RK_PB4 IRQ_TYPE_LEVEL_LOW>;
		int-n-gpios = <&gpio3 RK_PB4 GPIO_ACTIVE_LOW>;
		pinctrl-names = "default";
		pinctrl-0 = <&usbc0_int>;
		//vbus-supply = <&vcc12v_dcin>;
		vbus-supply = <&vbus5v0_typec>;
		status = "okay";

		ports {
			#address-cells = <1>;
			#size-cells = <0>;

			port@0 {
				reg = <0>;
				usbc0_role_sw: endpoint@0 {
					remote-endpoint = <&dwc3_0_role_switch>;
				};
			};
		};

		usb_con: connector {
			compatible = "usb-c-connector";
			label = "USB-C";
			data-role = "dual";
			power-role = "dual";
			try-power-role = "sink";
			op-sink-microwatt = <1000000>;
			sink-pdos =
				<PDO_FIXED(5000, 3000, PDO_FIXED_USB_COMM)
				 PDO_FIXED(9000, 3000, PDO_FIXED_USB_COMM)
				 PDO_FIXED(12000, 3000, PDO_FIXED_USB_COMM)>;
			source-pdos =
				<PDO_FIXED(5000, 3000, PDO_FIXED_USB_COMM)>;

			altmodes {
				#address-cells = <1>;
				#size-cells = <0>;

				altmode@0 {
					reg = <0>;
					svid = <0xff01>;
					vdo = <0xffffffff>;
				};
			};

			ports {
				#address-cells = <1>;
				#size-cells = <0>;

				port@0 {
					reg = <0>;
					usbc0_orien_sw: endpoint {
						remote-endpoint = <&usbdp_phy0_orientation_switch>;
					};
				};

				port@1 {
					reg = <1>;
					dp_altmode_mux: endpoint {
						remote-endpoint = <&usbdp_phy0_dp_altmode_mux>;
					};
				};
			};
		};
	};
};
```

</details>


**DP 시작 로고 구성**

```bash
&route_dp0 {
    status = "okay";
    connect = <&vp2_out_dp0>;
};
```

이 구성의 연결 속성을 사용하면 DP가 U-Boot 단계 동안 VOP 포트 2를 바인딩할 수 있으므로 dtsi의 구성에서는 DP가 VOP 포트 2를 바인딩할 수 있어야 합니다.

```bash
&dp0_in_vp2 {
    status = "okay";
};
```

:::tip

현재 Type-C 인터페이스에는 DP 시작 로고를 사용하지 마세요!

:::

#### 12.4.2.2 디버깅 중 {#12422-debugging}
**커넥터 상태를 확인하십시오.**
/sys/class/drm 디렉토리에서 드라이버가 등록한 다양한 카드를 볼 수 있습니다. 여기서 카드0-DP-1는 DP 디스플레이 장치입니다.

```bash
armsom@armsom:~$  ls /sys/class/drm/
card0  card0-DP-1  card0-HDMI-A-1  card0-Writeback-1  card1  renderD128  renderD129  version
```

예를 들어 카드0-DP-1을 사용하면 다음 내용이 기록됩니다.

```bash
armsom@armsom:~$  ls /sys/class/drm/card0-DP-1/
device  dpms  edid  enabled  modes  power  status  subsystem  uevent
```

**활성화 상태를 보려면 활성화하세요.**

```bash
armsom@armsom:~$  cat /sys/class/drm/card0-DP-1/enabled
disabled
```

**상태 보기 연결 상태:**

```bash
armsom@armsom:~$  cat /sys/class/drm/card0-DP-1/status
disconnected
```

**필수 DP 활성화/비활성화**

```bash
#Mandatory ban on DP
rk3588_s:/ # echo off > /sys/class/drm/card0-DP-1/status
#Mandatory Enable DP
rk3588_s:/ # echo on > /sys/class/drm/card0-DP-1/status
#Restore hot plug detection
rk3588_s:/ # echo detect > /sys/class/drm/card0-DP-1/status
```

###12.4.3 HDMI 화면

**HDMI 관련 DTS 구성**

- 커널\arch\arm64\boot\dts\rockchip\rk3588-armsom-w3.dts


<details className="armsom-long-code"><summary>전체 코드/명령 및 출력 확장(완전 원본)</summary>

```bash
//Enable HDMI0 function
&hdmi0 {
    status = "okay";
};

//Open hardware phy for HDMI0
&hdptxphy_hdmi0 {
    status = "okay";
};

//Configure HDMI0 to VP0
&hdmi0_in_vp0 {
    status = "okay";
};

//Open HDMI0 audio output
&hdmi0_sound {
    status = "okay";
};

//Configure HDMI0 to display the startup logo
&route_hdmi0 {
    status = "okay";
};

//Open the hdmi1 function
&hdmi1 {
    status = "okay";
};

//Open the hardware phy of hdmi1
&hdptxphy_hdmi1 {
    status = "okay";
};

//Configure HDMI1 to VP1
&hdmi1_in_vp1 {
    status = "okay";
};

//Open HDMI1 audio output
&hdmi1_sound {
    status = "okay";
};

//Configure HDMI1 to display the boot logo on top
&route_hdmi1 {
    status = "okay";
};
```

</details>

