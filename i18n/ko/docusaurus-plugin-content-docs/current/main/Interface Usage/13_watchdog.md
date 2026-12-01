---
description: "Watchdog 소개에 대한 공식 ArmSoM 기술 문서입니다. 제품 사양, 구성 단계, 사용 지침 및 임베디드 개발 참조를 찾아보세요."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "Watchdog Introduction"]
image: /img/armsom-social-card.png
sidebar_label: "13. 워치독 사용법"
slug: /interface-usage/watchdog
sidebar_position: 13
---

# 13. 워치독 소개 {#13-watchdog-introduction}

**감시견** 시스템의 작동 상태를 모니터링하는 데 사용되는 하드웨어 또는 소프트웨어 메커니즘입니다. 주요 기능은 장애 발생 시 시스템이 자동으로 복구되거나 다시 시작될 수 있도록 하여 시스템의 안정성과 신뢰성을 보장하는 것입니다. 이는 장기간에 걸쳐 지속적인 작동이 필요한 임베디드 시스템, 서버, IoT 장치와 같은 시나리오에서 특히 중요합니다.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">13.1 W작업 원칙</a><a href="#doc-section-2">13.2 DTS &amp; 구성 구성</a><a href="#doc-section-3">13.3 사용법</a><a href="#doc-section-4">13.4 고급 설정</a><a href="#doc-section-5">13.5 외부 감시장치</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 13.1 W작업 원칙 {#131-working-principle}

Watchdog의 작동 원리는 일반적으로 다음과 같습니다.

1. **타이머**: 시스템이 시작되면 Watchdog이 타이머를 활성화합니다. 시스템이 미리 설정된 시간 내에 Watchdog에 "킥" 신호를 보내지 않으면(즉, 시스템이 정기적으로 정상 작동을 나타내는 신호를 보내는 경우) Watchdog은 시스템에 오류가 발생한 것으로 가정하고 시스템 재시작과 같은 미리 정의된 복구 작업을 수행합니다.

2. **킥 동작**: 일반적으로 시스템은 주기적으로(보통 몇 초 또는 몇 분마다) Watchdog에 신호를 보내 시스템이 정상적으로 작동하고 있음을 나타냅니다. 시스템이 고장나거나 정지되어 제때에 신호를 보낼 수 없는 경우 Watchdog은 시스템 작동을 복원하기 위해 재설정을 트리거합니다.

<span id="doc-section-2" className="armsom-section-anchor" />

## 13.2 DTS 및 구성 구성 {#132-dts--config-configuration}

Watchdog의 DTS 노드는 파일에 정의되어 있습니다. `kernel/arch/arm64/boot/dts/rockchip/rk3576.dtsi`, 아래와 같이:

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

사용자는 다음을 활성화해야 합니다. `wdt` 일반적으로 기본적으로 활성화되어 있는 DTS 파일의 노드:

```
&wdt{
    status = "okay";
};
```

다음 구성이 활성화되어 있는지 확인하십시오.

```
CONFIG_WATCHDOG = y
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 13.3 사용법 {#133-usage}

내부 감시 장치의 이름은 다음과 같습니다. `/dev/watchdog`, 사용자는 다음을 통해 장치를 제어할 수 있습니다. `echo` 명령.

```
# Write any character except uppercase 'V' to "kick" the watchdog
echo 12 > /dev/watchdog

# Write the uppercase 'V' character to allow the system to "kick" the watchdog automatically
echo V > /dev/watchdog
```

### 13.3.1 기본 감시 시간 초과 {#1331-default-watchdog-timeout}

기본적으로 시스템은 워치독을 자동으로 "킥"합니다. 대문자 'V' 이외의 문자를 쓴 경우 `/dev/watchdog`, 사용자는 워치독을 수동으로 "킥"해야 합니다. 44초 이내에 문자를 쓰지 않으면 시스템이 다시 시작됩니다.

**계산:**

```
The default uses tclk 24M, wdt_torr is 0x3fffffff
0x3fffffff / 24000000 (clk) = 44 (sec)
wdt_torr ranges from 0x00000fff to 0x7fffffff with 16 levels.
```

### 13.3.2 쉘 스크립트를 사용하여 Watchdog 제거 {#1332-using-a-shell-script-to-kick-the-watchdog}

다음 쉘 스크립트는 30초마다 워치독을 "킥"합니다.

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

### 13.3.3 C 프로그램을 사용하여 Watchdog 제거 {#1333-using-a-c-program-to-kick-the-watchdog}

다음 C 프로그램은 30초마다 워치독을 "킥"합니다.


<details className="armsom-long-code"><summary>전체 코드/명령 및 출력 확장(완전 원본)</summary>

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

## 13.4 고급 설정 {#134-advanced-settings}

`DW_WDT_DEFAULT_SECONDS` Watchdog의 기본 시간 초과 값을 설정하는 데 사용됩니다. 기본적으로 시스템이 이 시간 내에 Watchdog을 "kick"하지 않으면 Watchdog이 재설정을 트리거합니다. 이 값을 수정하면 Watchdog을 트리거하는 시간 초과 기간이 변경됩니다.

### 13.4.1 예제 코드 수정 {#1341-example-code-modification}

기본 시간 제한을 1초로 설정하려면 다음과 같이 수정하면 됩니다.

```c
#define DW_WDT_DEFAULT_SECONDS 1  // Set default timeout to 1 second
```

<span id="doc-section-5" className="armsom-section-anchor" />

## 13.5 외부 감시장치 {#135-external-watchdog}

외부 하드웨어 감시자는 일반적으로 장치 파일을 통해 호스트 시스템과 상호 작용합니다. Linux 시스템에서 장치가 외부 하드웨어 감시를 지원하는 경우 일반적으로 `wdt_XXX` 에서 `/dev/` 디렉토리, 어디에 `XXX` 특정 하드웨어의 이름이나 식별자를 나타냅니다.

다음 명령을 사용하여 외부 하드웨어 감시 장치 파일이 존재하는지 확인할 수 있습니다.

```
ls /dev/wdt_*
```

장치가 존재하는 경우 시스템이 외부 하드웨어 감시를 지원함을 나타냅니다.
