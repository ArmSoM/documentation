--- 
keywords: [armsom, armsom-sige, SBC, maker kit, Rockchip]
sidebar_label: "Sige 시리즈 시작하기"
sidebar_position: 17
slug: /sige-family-started
---
Description: "Sige 제품군 사용자 설명서에 대한 공식 ArmSoM 기술 문서입니다. 제품 사양, 구성 단계, 사용 지침 및 내장된 개발 참조를 찾아보세요."
이미지: /img/armsom-social-card.png
# Sige 제품군 사용 설명서  {#sige-family-user-manual}

Sige 사용자 매뉴얼은 사용자가 Sige 제품의 기본 사용법과 ArmSoM-Sige🚀 사용을 시작하는 데 필요한 준비 사항을 이해하는 데 도움이 됩니다.

<details>
    <summary>
       Sige7/5/3/1 사양 비교
    </summary>

|        | Sige7  | Sige5 | Sige3 |Sige1 |
| --------- | ----- | --- |--- | --- | 
| SoC 프로세스 | 8nm | 8nm | 22nm | 28nm |  
| CPU | Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz 및 Cortex-A55 x4 @1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz 및 Cortex-A53 x4 @1.8GHz  | Rockchip RK3568B2 <br/> Cortex-A55 x4 @2GHz | Rockchip RK3528 <br/> Cortex-A53 x4 @2GHz | 
| GPU | ARM 말리-G610 MP4  | ARM 말리 G52 MC3 GPU | Arm Mali‑G52‑2EE | ARM 말리-450 GPU |
| NPU | 6TOPS@INT8(3 NPU 코어)  | 6TOPS@INT8(2 NPU 코어) | 1TOP@INT8 | - |
| RAM | 4GB/8GB/16GB/32GB 64비트 LPDDR4x | 4/8/16GB 32비트 LPDDR4x | 2/4GB 32비트 LPDDR4x |  2/4GB 32비트 LPDDR4x|
| eMMC| 64GB/128GB eMMC | 32/128GB eMMC| 32GB eMMC | 8 eMMC |
| TF 카드 | Molex 슬롯, 사양 버전 2.x/3.x/4.x(SDSC/SDHC/SDXC)| 예| 예 |   예|
| 출력 | 1x HDMI 2.1, 8K@60fps 지원 <br/> 1x MIPI DSI 최대 4K@60fps <br/> 1x DP 1.4 최대 8K@30fps | 1x HDMI 2.1, 4K@120fps 지원 <br/> 1x MIPI DSI, 최대 2K@60fps <br/>  1x DP1.4, 최대 4K@120fps | 1x MIPI DSI 최대 2K@60fps <br/> 1x HDMI OUT2.0, 4K@60fps 지원 |  1x HDMI OUT2.0b, 4K@60fps 지원|
| 디코더 |  8K@60fps H.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8|  H.264, H.265, VP9, AV1 및 AVS2 등 최대 8K@30fps or4K@120fps| 4KP60 H.265/H.264/VP9  |  H.265, H.264, AVS2 4K@60fps|
| 인코더 | 8K@30fps H.265 / H.264| H.264 및 H.265 ~ 4K@60fps| 1080P60 H.264/H.265 | H.264 및 H.265 위로 to1080@60fps|
| Wi-Fi | AP6275P Wi-Fi 6 모듈 <br/> 802.11a/b/g/n/ac/ax, 2RSDB를 사용한 T2R MIMO | SYN43752 Wi-Fi 6 모듈 <br/> 802.11a/b/g/n/ac/ax, 2RSDB를 사용한 T2R MIMO |   SYN43752 Wi-Fi 6 모듈 <br/> 802.11a/b/g/n/ac/ax, 2RSDB를 사용한 T2R MIMO | SYN43752 Wi-Fi 6 모듈 <br/> 802.11a/b/g/n/ac/ax, 2RSDB를 사용한 T2R MIMO|
| PCIE | PCIe 3.0 4-차선 <br/> M.2 키 M 2280 NVMe SSD 지원 | PCIe 2.1 1-차선 <br/> M.2 키 M 2280 NVMe SSD 지원 | PCIe 3.0 2-차선 <br/> M.2 키 M 2280 NVMe SSD 지원 |  - |
| 이더넷 | 2x 2.5G 이더넷 |   2x 기가비트 이더넷| 기가비트 이더넷 및 2.5G 이더넷| 기가비트 이더넷 및 2.5G 이더넷|
| USB 호스트 | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 1x USB 3.0 & 1x USB 2.0  | 2x USB 2.0|
| USB-C | 1x USB-C 전원 잭 및 1x USB Type-C 3.0(DP1.4/OTG) | 1x USB-C 전원 잭 및 1x USB Type-C 3.0(DP1.4/OTG)| 1x USB-C 전원 잭 및 1x USB3.0 OTG |  1x USB-C 전원 잭 및 1x USB2.0 OTG|
| MIPI CSI/DSI | 2x 4-레인 MIPI CSI <br/> 1x 4 차선 MIPI DSI | 2x 4-레인 MIPI CSI <br/> 1x 4 차선 MIPI DSI | 1x 4-레인 MIPI CSI <br/> 1x 4 차선 MIPI DSI  |   -|
| 40-PIN 헤더| 응 | 응 | 응 | 응 |
| LED | 2x LED | 2x LED |2x LED |  2x LED|
|보드 크기| 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm | 92mm × 62mm x 14.6mm |

</details>

<!-- ## Comparison of Sige7/5 and RPI5 Specifications
|        | Sige7  | Sige5 | Raspberry Pi5 |
| --------- | ----- | --- |--- | 
| SoC Process | 8nm | 8nm | 16nm |
| CPU | Rockchip RK3588 <br/> Cortex-A76 x4 @2.4GHz and Cortex-A55 x4 @1.8GHz |  Rockchip RK3576 <br/> Cortex-A72 x4 @2.2GHz and Cortex-A53 x4 @1.8GHz  | BCM2712 Cortex-A76x4 @2.4GHz |
| GPU | ARM Mali-G610 MP4  | ARM Mali G52 MC3 GPU |VideoCore VII GPU @ 800 MHz| 
| NPU | 6TOPS@INT8(3 NPU core)  | 6TOPS@INT8(2 NPU core) | - |
| RAM | 4GB/8GB/16GB/32GB 64-bit LPDDR4x | 4/8/16GB 32-bit LPDDR4x | 1/2/4/8 GB LPDDR4X-4267 SDRAM |
| eMMC| 64GB/128GB eMMC | 32/128GB eMMC | - | 
| TF Card | Molex Slot, Spec Version 2.x/3.x/4.x(SDSC/SDHC/SDXC)| Yes| Yes|
| Output | 1x HDMI 2.1, supports 8K@60fps <br/> 1x MIPI DSI up to 4K@60fps <br/> 1x DP 1.4 up to 8K@30fps | 1x HDMI 2.1, supports 4K@120fps <br/> 1x MIPI DSI, up to 2K@60fps <br/>  1x DP1.4, up to 4K@120fps | Dual 4kp60 HDMI display output|
| Decoder |  8K@60fps H.265/VP9/AVS2 <br/> 8K@30fps H.264 AVC/MVC <br/> 4K@60fps AV1 <br/> 1080P@60fps MPEG-2/-1/VC-1/VP8|  H.264, H.265, VP9, AV1 and AVS2 etc. up to 8K@30fps or4K@120fps| 4kp60 HEVC decoder|
| Encoder | 8K@30fps H.265 / H.264| H.264 and H.265 up to 4K@60fps| - |
| Wi-Fi | AP6275P Wi-Fi 6 Module <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO with RSDB | SYN43752 Wi-Fi 6 Module <br/> 802.11a/b/g/n/ac/ax, 2T2R MIMO with RSDB | Dual-band 802.11ac Wi-Fi 5|
| PCIE | PCIe 3.0 4-lanes <br/> M.2 Key M 2280 NVMe SSD Supported | - | 
| Ethernet | 2x 2.5G Ethernet | 2x Gigabit Ethernet| Gigabit Ethernet|
| USB Host | 1x USB 3.0 & 1x USB 2.0 | 1x USB 3.0 & 1x USB 2.0| 2× USB 3.0 (capable of simultaneous full throughput) <br/> 2× USB 2.0 |
| USB-C | 1x USB-C Power jack & 1x USB Type-C 3.0（DP1.4/OTG） | 1x USB-C Power jack & 1x USB Type-C 3.0（DP1.4/OTG） | 1x USB-C Power jack | 
| MIPI CSI/DSI | 2x 4-lane MIPI CSI <br/> 1x 4-lane MIPI DSI | 2x 4-lane MIPI CSI <br/> 1x 4-lane MIPI DSI | Dual 4-lane MIPI CSI/DSI transceivers |
| 40-PIN Header| yes | yes | yes | 
| LEDs | 2x LEDs | 2x LEDs | - | 2x LEDs|
|Board Dimensions| 92mm × 62mm | 92mm × 62mm | 85.0 x 56.0 mm |  -->

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">시작하기</a><a href="#doc-section-2">이미지 깜박임</a><a href="#doc-section-3">인터페이스 사용법</a><a href="#doc-section-4">CPU/GPU/NPU/DDR</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 시작하기 {#getting-started}

ArmSoM-Sige 제품을 사용하기 전, 다음 사항을 준비해주세요.

### 필요한 도구 {#tools-required}
* 전원공급장치
* 시스템 설치(하나 선택):
  * 온보드 eMMC 부팅
    * USB Type-C 포트에서 Sige 시리즈에 이미지를 쓰기 위한 Type-C 케이블, Sige 시리즈와 PC를 연결하려면 Type-C 데이터 케이블이 필요합니다.
  * MicroSD 카드/TF 카드 부팅
    * MicroSD 카드/TF 카드, 클래스 10 이상, 최소 8GB SDHC 및 카드 리더기 포함
    * 다음 고속 TF 카드는 ArmSoM 팀에서 테스트하고 검증했습니다.
      * SanDisk 32GB TF(MicroSD)(개발자에게 권장)
      * SanDisk 32GB 대시캠 및 보안 모니터링 전용 저장 카드용 TF(MicroSD)(장기 작동 권장)
      * SanDisk TF 8G 클래스 10 microSD
      * SanDisk TF 128G 클래스 10 microSD XC TF 128G 48MB/S

Sige를 데스크톱이 있는 대화형 컴퓨터 또는 네트워크를 통해서만 액세스할 수 있는 헤드리스 컴퓨터로 구성할 수 있습니다. Sige를 헤드리스 컴퓨터로 설정하려면 초기 OS 설치 중에 호스트 이름, 사용자 계정, 네트워크 연결 및 SSH를 구성하십시오. Sige를 직접 사용하려면 다음과 같은 추가 액세서리가 필요합니다.

**옵션 액세서리**
* 키보드 및 마우스
* HDMI 모니터 및 HDMI 케이블
* 이더넷 케이블
* 카메라 모듈
  * 권장사항: [카메라 모듈1](./armsom-camera-module1) 모듈.
* LCD 디스플레이
  * 권장사항: [디스플레이 10 HD](./armsom-display-10-hd).
* 오디오 케이블, 0.8mm 수직 소켓.
* RTC 배터리, 0.8mm 수직 소켓.
* 팬, 0.8mm 수직 소켓.

### 전원공급장치 {#power-supply}

아래 표는 ArmSoM-Sige 시리즈에 전원을 공급하는 데 필요한 전력 사양을 보여줍니다. 올바른 전원 모드를 제공하는 모든 고품질 전원 공급 장치를 사용할 수 있습니다.

| 모델    | 권장 전력(전압/전류) | 전원 모드 |
| -------- | ---------------------------------- | ---------- |
| Sige7    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-PD     |
| Sige5    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-PD     |
| Sige3    | 5V/3A, 9V/2A, 12V/2A, 15V/2A      | USB-PD     |
| Sige1    | 5V/2.5A, 12V/2A                    | 비 PD     |

"DCIN"이라고 표시된 포트에 전원 공급 장치를 삽입합니다. 반드시 올바른 포트를 사용해주세요!

<span id="doc-section-2" className="armsom-section-anchor" />

## 이미지 깜박임 {#image-flashing}

<div class="cards">
    <a href="./getting-start/flash-img" class="card-link">
        <div class="card">
            <div class="icon">
                <i>🎇</i>
            </div>
            <div class="content">
                <h2>플래시 시스템 이미지</h2>
            </div>
        </div>
    </a>
</div>

<span id="doc-section-3" className="armsom-section-anchor" />

## 인터페이스 사용법 {#interface-usage}

ArmSoM-Sige 제품을 처음 사용하는 경우, 다음 내용을 더 잘 이해할 수 있도록 각 제품의 하드웨어 인터페이스를 숙지하시기 바랍니다.

| 하드웨어 인터페이스 | [Sige7](./armsom-sige7#hardware-interface) | [Sige5](./armsom-sige5#hardware-interface) | [Sige1](./armsom-sige1#hardware-interface) |
| ------------------ | ------------------------------------------ | ----------------------------------------- | ----------------------------------------- |

### 디버그 직렬 포트 {#debug-serial-port}

다음과 같이 USB을 TTL 직렬 케이블에 연결합니다.

![armsom-sige7-debug](/img/sige/armsom-sige7-debug.png)

<div className="armsom-image-caption">armsom-sige7-디버그</div>


| Sige7/5/3/1       | 연결 | 직렬 모듈 |
| ----------------- | ---------- | ------------- |
| **GND** (핀 6)   | --->       | GND           |
| **TX** (핀 8)    | --->       | RX            |
| **RX** (핀 10)   | --->       | TX            |

### 이더넷 포트 {#ethernet-port}

1. 먼저, 네트워크 케이블의 한쪽 끝을 ArmSoM-SigeX의 이더넷 포트에 연결하고 다른 쪽 끝을 라우터에 연결하세요. 네트워크가 작동하는지 확인하십시오.
2. 시스템이 부팅되면 추가 구성 없이 DHCP를 통해 이더넷 포트에 IP 주소가 자동으로 할당됩니다.
3. ArmSoM-SigeX Linux 시스템의 IP 주소를 확인하려면 다음 명령을 사용하세요.

```bash
armsom@armsom-sige7:~$ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host
       valid_lft forever preferred_lft forever
2: enP4p65s0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether c6:9c:b0:7e:2b:1f brd ff:ff:ff:ff:ff:ff permaddr aa:a6:84:1b:0d:21
    inet 192.168.10.54/24 brd 192.168.10.255 scope global dynamic noprefixroute enP4p65s0
       valid_lft 86221sec preferred_lft 86221sec
    inet6 fe80::5bb0:d96f:926d:b334/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
3: enP2p33s0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN group default qlen 1000
    link/ether be:ed:22:01:47:d9 brd ff:ff:ff:ff:ff:ff permaddr a2:fb:fa:79:de:fb
4: wlan0: <NO-CARRIER,BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state DORMANT group default qlen 1000
    link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
```

ArmSoM-SigeX가 시작된 후 IP 주소를 확인하는 세 가지 방법이 있습니다.

- HDMI 모니터를 연결하고 시스템에 로그인한 후 터미널 명령을 사용하세요. `ip a` IP 주소를 보려면
- 사용 [디버그 직렬 포트](#debug-serial-port) 터미널을 입력하고 `ip a` IP 주소를 확인하는 명령입니다.
- 디버그 직렬 포트와 HDMI 모니터 모두 사용할 수 없는 경우 라우터의 관리 인터페이스를 통해 ArmSoM-SigX 이더넷 포트의 IP 주소를 확인할 수 있습니다. 그러나 이 방법을 사용하면 ArmSoM-SigeX IP 주소가 표시되지 않는 경우가 있습니다. 표시되지 않으면 다음 문제 해결 단계를 시도해 보세요.
  - Linux 시스템이 제대로 시작되었는지 확인하세요. ArmSoM-SigeX의 녹색 표시등이 켜져 있으면 일반적으로 시스템이 올바르게 부팅되었음을 의미합니다. 빨간색 표시등만 켜져 있으면 시스템이 제대로 부팅되지 않은 것입니다.
  - 네트워크 케이블이 단단히 연결되어 있는지 확인하거나 다른 케이블을 사용해 보십시오.
  - 다른 라우터를 사용해 보세요. 라우터의 일반적인 문제에는 IP 주소를 할당할 수 없거나 IP 주소를 올바르게 할당할 수 없지만 라우터 인터페이스에 표시되지 않는 것이 포함됩니다.
  - 대체 라우터를 사용할 수 없는 경우 HDMI 모니터나 디버그 직렬 포트를 사용하여 IP 주소를 확인하세요.

:::tip

ArmSoM-SigeX에 IP 주소를 자동으로 할당하는 DHCP에는 추가 구성이 필요하지 않습니다.

:::

4. 사용 `ping` 네트워크 연결을 확인하는 도구입니다.

네트워크 연결을 테스트하는 명령은 다음과 같습니다. 중지할 수 있습니다. `ping` Ctrl+C 단축키를 사용하여 명령을 실행합니다.

```bash
armsom@armsom-sige7:~$ ping www.baidu.com
PING www.a.shifen.com (183.2.172.185): 56 data bytes
64 bytes from 183.2.172.185: icmp_seq=0 ttl=53 time=8.370 ms
64 bytes from 183.2.172.185: icmp_seq=1 ttl=53 time=8.917 ms
64 bytes from 183.2.172.185: icmp_seq=2 ttl=53 time=8.511 ms
64 bytes from 183.2.172.185: icmp_seq=3 ttl=53 time=8.673 ms
^C
--- www.a.shifen.com ping statistics ---
4 packets transmitted, 4 packets received, 0% packet loss
round-trip min/avg/max/stddev = 8.370/8.618/8.917/0.203 ms
```

### WIFI {#wifi}

ArmSoM-Sige 시리즈 제품에는 WIFI 모듈이 내장되어 있으므로 외부 네트워크 장치가 필요하지 않습니다. 그들은 [표준 4세대 안테나](https://www.armsom.org/product-page/sige7-metal-shell).

**서버 이미지의 명령줄을 통해 WIFI에 연결**

1. 먼저 다음 방법 중 하나를 사용하여 Linux 시스템에 로그인하세요.
   - ArmSoM-SigeX가 네트워크 케이블에 연결되어 있으면 SSH를 통해 원격으로 로그인할 수 있습니다.
   - ArmSoM-SigeX가 디버그 직렬 포트를 통해 연결된 경우 직렬 터미널을 사용하여 Linux 시스템에 로그인합니다.
   - ArmSoM-SigeX가 HDMI 모니터에 연결된 경우 HDMI 디스플레이를 통해 Linux 시스템에 로그인할 수 있습니다.

2. 사용 `nmcli dev wifi` 사용 가능한 WIFI 핫스팟을 검색하는 명령:

   ```bash
   # 1. Enable WIFI
   armsom@armsom-sige:/# nmcli r wifi on
   # 2. Scan for WIFI
   armsom@armsom-sige:/# nmcli dev wifi
   # 3. Connect to a WIFI network
   armsom@armsom-sige:/# nmcli dev wifi connect "wifi_name" password "wifi_password"
   ```

   ![wifi-nmcli-scan](/img/general-tutorial/wifi-nmcli-scan.png)

3. 사용 `nmcli` 스캔한 WIFI에 연결하는 명령:

   - 바꾸기 `wifi_name` 연결하려는 WIFI 핫스팟 이름을 입력하세요.
   - 바꾸기 `wifi_password` WIFI 핫스팟 비밀번호를 입력하세요.

   ```bash
   armsom@armsom-sige7:~$ nmcli dev wifi connect "ydtx_5G" password "ydtx123456"
   Device 'wlan0' successfully activated with "wlan0b6d10bba-e1d5-4b6d-a17f-7d5ab44bbb6f".
   ```

4. 사용 `ip addr show wlan0` WIFI IP 주소를 보는 명령:

   ```bash
   armsom@armsom-sige7:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86321sec preferred_lft 86321sec
       inet6 fe80::850d:3119:e0:afa3/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

5. 사용 `ping` WIFI 네트워크 연결을 테스트하는 명령입니다. 당신은 `ping` Ctrl+C 단축키를 사용하여 명령:

   ```bash
   armsom@armsom-sige7:~$ ping www.baidu.com
   PING www.a.shifen.com (183.2.172.185): 56 data bytes
   64 bytes from 183.2.172.185: icmp_seq=0 ttl=53 time=8.370 ms
   64 bytes from 183.2.172.185: icmp_seq=1 ttl=53 time=8.917 ms
   64 bytes from 183.2.172.185: icmp_seq=2 ttl=53 time=8.511 ms
   64 bytes from 183.2.172.185: icmp_seq=3 ttl=53 time=8.673 ms
   ^C
   --- www.a.shifen.com ping statistics ---
   4 packets transmitted, 4 packets received, 0% packet loss
   round-trip min/avg/max/stddev = 8.370/8.618/8.917/0.203 ms
   ```

**서버 이미지의 GUI를 통해 WIFI에 연결**

1. 다음 방법 중 하나를 사용하여 Linux 시스템에 로그인하세요.
   - 개발 보드가 네트워크 케이블에 연결되어 있으면 SSH를 통해 원격으로 로그인할 수 있습니다.
   - 개발 보드가 디버그 직렬 포트를 통해 연결된 경우 직렬 터미널을 사용하여 Linux 시스템에 로그인합니다(minicom은 그래픽 인터페이스를 표시할 수 없으므로 직렬 소프트웨어에는 MobaXterm을 사용하십시오).
   - 개발 보드가 HDMI 모니터에 연결된 경우 HDMI 디스플레이를 통해 Linux 시스템에 로그인합니다.

2. 다음을 입력하세요. `nmtui` 터미널에서 WIFI 연결 인터페이스를 여는 명령:

   ![wifi-nmcli](/img/general-tutorial/wifi-nmcli.png)

   ```bash
   armsom@armsom-sige7:~$ nmtui
   ```

3. "연결 활성화"를 선택하고 Enter를 누르십시오.

   ![wifi-nmcli-connect](/img/general-tutorial/wifi-nmcli-connect.png)

4. 연결하려는 WIFI 핫스팟을 선택하고 비밀번호를 입력하세요. 성공적으로 연결되면 연결된 WIFI 이름 옆에 별표 "*"가 나타납니다.

   ![wifi-nmcli-success](/img/general-tutorial/wifi-nmcli-success.png)

5. 사용 `ip addr show wlan0` WIFI IP 주소를 보는 명령:

   ```bash
   armsom@armsom-sige7:~$ ip addr show wlan0
   4: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
       link/ether b8:2d:28:5a:52:6a brd ff:ff:ff:ff:ff:ff
       inet 192.168.10.9/24 brd 192.168.10.255 scope global dynamic noprefixroute wlan0
          valid_lft 86316sec preferred_lft 86316sec
       inet6 fe80::a422:3494:3147:92d/64 scope link noprefixroute
          valid_lft forever preferred_lft forever
   ```

6. 사용 `ping` WIFI 네트워크 연결을 테스트하는 명령입니다. 당신은 `ping` Ctrl+C 단축키를 사용하여 명령:

   ```bash
   armsom@armsom-sige7:~$ ping www.baidu.com
   PING www.a.shifen.com (183.2.172.185): 56 data bytes
   64 bytes from 183.2.172.185: icmp_seq=0 ttl=53 time=8.370 ms
   64 bytes from 183.2.172.185: icmp_seq=1 ttl=53 time=8.917 ms
   64 bytes from 183.2.172.185: icmp_seq=2 ttl=53 time=8.511 ms
   64 bytes from 183.2.172.185: icmp_seq=3 ttl=53 time=8.673 ms
   ^C
   --- www.a.shifen.com ping statistics ---
   4 packets transmitted, 4 packets received, 0% packet loss
   round-trip min/avg/max/stddev = 8.370/8.618/8.917/0.203 ms
   ```

**데스크톱 이미지 테스트 방법**

1. 바탕화면의 네트워크 구성 아이콘을 클릭하세요. (WIFI 테스트 중에는 네트워크 케이블을 연결하지 마세요.)
2. WIFI에 연결한 후 브라우저를 열어 인터넷에 접속할 수 있는지 확인하세요.

   ![wifi-desktop-set](/img/general-tutorial/wifi-desktop-set.png)

**네트워크 설정**
<div class="cards">
<a href="./getting-start/startup/#3-login-method" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🎾</i>
        </div>
        <div class="content">
            <h2>로그인 방법</h2>
            <p>직렬 포트 액세스, SSH 액세스</p>
        </div>
    </div>
</a>
<a href="./getting-start/startup-network#56-static-network-configuration" class="card-link">
    <div class="card">
        <div class="icon">
            <i>🌐</i>
        </div>
        <div class="content">
            <h2>고정 IP 주소 설정</h2>
        </div>
    </div>
</a>
<a href="./getting-start/startup-network#57-create-wifi-hotspot" class="card-link">
    <div class="card">
        <div class="icon">
            <i>📘</i>
        </div>
        <div class="content">
            <h2>와이파이 핫스팟</h2>
        </div>
    </div>
</a>
</div>

### BT   {#bt}

```
# 1. Activate bluetooth  
armsom@armsom-sige7:/# service bluetooth start
# 2. Enter to bluetoothctl
armsom@armsom-sige7:/# bluetoothctl
# 3. Input the below commands to connect
armsom@armsom-sige7:/# power on
armsom@armsom-sige7:/# agent on
armsom@armsom-sige7:/# default-agent
armsom@armsom-sige7:/# scan on
armsom@armsom-sige7:/# pair yourDeviceMAC
```
### HDMI {#hdmi}

| 모델 | Sige7 | Sige5 | Sige3 | Sige1 |
| ----- | ----- | ----- | ----- | ----- |
| 해상도 | 8Kp60 | 4Kp120 | 4Kp60 | 4Kp60 |

1. HDMI 케이블을 사용하여 ArmSoM-Sige를 HDMI 디스플레이에 연결합니다.
2. Linux 시스템을 부팅한 후 HDMI 디스플레이에 이미지가 표시되면 HDMI 인터페이스가 올바르게 작동하는 것입니다.

:::tip

많은 노트북에는 HDMI 포트가 있지만 일반적으로 HDMI 출력만 있고 HDMI 입력은 지원하지 않습니다. 이는 노트북 화면에 다른 장치의 HDMI 출력을 표시할 수 없음을 의미합니다. 개발 보드의 HDMI를 노트북의 HDMI 포트에 연결하기 전에 노트북이 HDMI 기능을 지원하는지 확인하세요. 디스플레이가 없으면 먼저 시스템이 데스크톱 버전인지 확인하세요. 서버 버전에서는 터미널만 표시될 수 있습니다.

:::

#### HDMI ~ VGA 디스플레이 테스트 {#hdmi-to-vga-display-test}
1. 필수 액세서리:
- HDMI-VGA 변환기
- VGA 케이블 및 VGA 포트가 있는 디스플레이

2. HDMI에서 VGA 디스플레이 테스트는 아래와 같습니다.

![sige-hdmi-vga](/img/general-tutorial/sige-hdmi-vga.jpg)

<div className="armsom-image-caption">sige-hdmi-vga</div>


:::tip

HDMI를 VGA로 변환하는 경우 ArmSoM-Sige 제품이나 Linux 시스템에 대한 추가 구성이 필요하지 않습니다. 문제가 발생하면 HDMI-VGA 변환기, VGA 케이블 및 디스플레이에 문제가 있는지 확인하세요.

:::
### USB {#usb}

| 모델 | Sige7 | Sige5 | Sige3 | Sige1 |
| ----- | ----- | ----- | ----- | ----- |
| USB | 1x Type-C 3.0, 1x USB3.0, 1x USB2.0 | 1x Type-C 3.0, 1x USB3.0, 1x USB2.0 | 1x Type-C 3.0, 1x USB3.0, 1x USB2.0 | 2x USB2.0 |

:::info

USB 인터페이스는 USB 허브를 사용하여 확장할 수 있습니다.

:::

#### 테스트 USB 마우스 또는 키보드 {#testing-usb-mouse-or-keyboard}
1. USB 키보드를 ArmSoM-Sige 제품의 USB 포트에 삽입하세요.
2. ArmSoM-Sige 제품을 HDMI 디스플레이에 연결하세요.
3. 마우스나 키보드가 시스템을 정상적으로 작동하는 경우 USB 인터페이스가 올바르게 작동하는 것입니다(마우스는 시스템의 데스크탑 버전에서만 작동합니다).

#### 테스트 USB 저장 장치 {#testing-usb-storage-device}
1. USB 플래시 드라이브 또는 USB 외장 하드 드라이브를 ArmSoM-Sige 제품의 USB 포트에 삽입하세요.
2. 다음 명령을 실행하십시오. 당신이 본다면 `sdX` 출력하면 USB 드라이브가 성공적으로 인식됩니다.
```
armsom@armsom-sige7:/# cat /proc/partitions | grep "sd*"
major minor  #blocks  name
   8        0  122880000 sda
```
3. 사용 `mount` USB 드라이브를 마운트하는 명령 `/mnt` USB 드라이브에 있는 파일을 확인하세요.
```
armsom@armsom-sige7:/# sudo mount /dev/sda1 /test/
```
4. 장착 후 사용하세요. `df -h` USB 드라이브의 용량 사용량과 마운트 지점을 확인하는 명령:
```
armsom@armsom-sige7:/test# df -h | grep "sd"
/dev/sda        4.7G  4.7G     0  100% /test
```

#### USB 카메라 {#usb-camera}

1. UVC 프로토콜을 지원하는 USB 카메라를 준비하여 ArmSoM-Sige 제품의 USB 포트에 연결하세요.

2. `v4l2-ctl --list-devices`로 USB 카메라의 캡처 장치 노드를 확인합니다. 이 예에서는 `/dev/video40`을 사용합니다.
```
armsom@armsom-sige7:/# v4l2-ctl --list-devices
Logitech HD Webcam C93 (usb-xhci-hcd.5.auto-1):
        /dev/video40
        /dev/video41
        /dev/media4
```

3. 데스크톱 환경에서는 Cheese/guvcview로 USB 카메라를 바로 열 수 있습니다. 사용 방법은 [ArmSoM 카메라 애플리케이션](../Advanced%20Manual/2.armsom-camera.md)을 참고하세요.

![sige-usb-cam](/img/general-tutorial/sige-usb-cam.webp)

<div className="armsom-image-caption">sige-usb-캠</div>

사진을 캡처하려면:
```bash
gst-launch-1.0 v4l2src device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw,format=NV12,width=1920,height=1080 ! jpegenc ! multifilesink location=/home/armsom/test.jpg;
```

비디오를 녹화하려면:
```bash
gst-launch-1.0 v4l2src num-buffers=512 device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw, format=NV12, width=1920, height=1080, framerate=30/1 ! tee name=t ! queue ! mpph264enc ! queue ! h264parse ! mpegtsmux ! filesink location=/home/armsom/test.mp4
```

ArmSoM 데스크톱 이미지를 실행하는 Sige5의 그래픽 세션에서 1080p30 MJPEG를 지원하는 USB 카메라를 하드웨어 디코딩으로 미리 볼 수 있습니다. `/dev/video40`을 카메라의 실제 캡처 장치 노드로 바꾸세요.
```bash
gst-launch-1.0 v4l2src device=/dev/video40 \
  ! 'image/jpeg,width=1920,height=1080,framerate=30/1' \
  ! jpegparse ! mppjpegdec format=NV12 dma-feature=true \
  ! glimagesink sync=false
```

![usb-camera](/img/general-tutorial/usb-camera.webp)

<div className="armsom-image-caption">usb-camera</div>


### M.2 키M {#m2-key-m}

ArmSoM-Sige7/5/3는 M.2 키 M 커넥터를 제공합니다.

- 제품 뒷면에 M.2 Key M 커넥터가 있습니다. 보드에는 M.2 2280 NVMe SSD를 배치하기 위한 표준 M.2 2280 장착 구멍이 포함되어 있습니다.  
  **<font color='red'>참고: 이 M.2 인터페이스는 M.2 SATA SSD를 지원하지 않습니다.</font>**

```
armsom@armsom-sige:/# mkdir temp
armsom@armsom-sige:/# mount /dev/nvme0n1 temp
```

### 오디오 {#audio}

시스템의 사운드 카드 보기:  

```bash 
armsom@armsom-sige:/# aplay -l  
**** List of PLAYBACK Hardware Devices ****  
card 0: rockchipdp0 [rockchip,dp0], device 0: rockchip,dp0 spdif-hifi-0 [rockchip,dp0 spdif-hifi-0]  
 Subdevices: 1/1  
 Subdevice #0: subdevice #0  
card 1: rockchipes8316 [rockchip-es8316], device 0: fe470000.i2s-ES8316 HiFi es8316.7-0011-0 [fe470000.i2s-ES8316 HiFi es8316.7-0011-0]  
  Subdevices: 1/1  
  Subdevice #0: subdevice #0  
card 2: rockchiphdmi0 [rockchip-hdmi0], device 0: rockchip-hdmi0 i2s-hifi-0 [rockchip-hdmi0 i2s-hifi-0]  
  Subdevices: 1/1  
  Subdevice #0: subdevice #0
```

### FAN {#fan}

Sige 제품에는 0.8mm 커넥터를 사용하는 5V 팬이 장착되어 있습니다.

팬은 현재 5가지 기본 상태로 작동합니다.

| 온도 범위 | 상태 | PWM 속도 |
| ----------------- | ----- | --------- |
| 50°C 미만    | 0     | 0         |
| 50°C - 55°C       | 1     | 50        |
| 55°C - 60°C       | 2     | 100       |
| 60°C - 65°C       | 3     | 150       |
| 65°C - 70°C       | 4     | 200       |
| 70°C 이상        | 5     | 250       |

```
// Check current fan speed
armsom@armsom-sige:/# cat /sys/class/hwmon/hwmon9/pwm1
```

### 40 비밀번호   {#40-pin}

Sige 제품은 시중에 나와 있는 대부분의 센서와 호환되는 40-PIN GPIO 헤더를 제공합니다.   

#### 배선 Armbian 지침 {#wiring-armbian-instructions}

WiringOP 코드를 다음에서 다운로드하세요. [배선-암비안](https://github.com/ArmSoM/wiring-armbian).

- 출력을 테스트합니다. `gpio readall` 아래와 같이 명령을 내립니다.

:::note

다음은 현재 보드에 대한 배선 참조가 아닌 WiringOP의 역사적 Sige7 출력입니다. 핀 13/15에 대한 이전 매핑은 V1.1 회로도와 다릅니다: 13=GPIO3_C0 (112), 15=GPIO3_B7 (111). 제품 핀 정의를 따르고 설치된 WiringOP 보드 매핑을 확인합니다. 다른 Sige 모델에서 이러한 예시 번호를 재사용하지 마십시오.

:::

```
 +------+-----+----------+--------+---+  ArmSoM-Sige7(BPI-M7) +---+--------+----------+-----+------+  
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |  
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+  
 |      |     |     3.3V |        |   |  1 || 2  |   |        | 5V       |     |      |  
 |  139 |   0 |    SDA.7 |     IN | 1 |  3 || 4  |   |        | 5V       |     |      |  
 |  138 |   1 |    SCL.7 |     IN | 1 |  5 || 6  |   |        | GND      |     |      |  
 |  115 |   2 |    PWM15 |    OUT | 0 |  7 || 8  | 1 | ALT10  | GPIO0_B5 | 3   | 13   |  
 |      |     |      GND |        |   |  9 || 10 | 1 | ALT10  | GPIO0_B6 | 4   | 14   |  
 |  113 |   5 | GPIO3_C1 |     IN | 0 | 11 || 12 | 1 | IN     | GPIO3_B5 | 6   | 109  |  
 |  111 |   7 | GPIO3_B7 |     IN | 0 | 13 || 14 |   |        | GND      |     |      |  
 |  112 |   8 | GPIO3_C0 |     IN | 0 | 15 || 16 | 0 | IN     | GPIO3_A4 | 9   | 100  |  
 |      |     |     3.3V |        |   | 17 || 18 | 1 | IN     | GPIO4_C4 | 10  | 148  |  
 |   42 |  11 | SPI0_TXD |     IN | 1 | 19 || 20 |   |        | GND      |     |      |  
 |   41 |  12 | SPI0_RXD |     IN | 1 | 21 || 22 |   |        | SARADC_IN4 |     |      |  
 |   43 |  14 | SPI0_CLK |     IN | 1 | 23 || 24 | 1 | IN     | SPI0_CS0 | 15  | 44   |  
 |      |     |      GND |        |   | 25 || 26 | 1 | IN     | SPI0_CS1 | 16  | 45   |  
 |  150 |  17 | GPIO4_C6 |     IN | 1 | 27 || 28 | 0 | OUT    | GPIO4_C5 | 18  | 149  |  
 |   63 |  19 | GPIO1_D7 |     IN | 1 | 29 || 30 |   |        | GND      |     |      |  
 |   47 |  20 | GPIO1_B7 |     IN | 1 | 31 || 32 | 0 | IN     | GPIO3_C2 | 21  | 114  |  
 |  103 |  22 | GPIO3_A7 |     IN | 1 | 33 || 34 |   |        | GND      |     |      |  
 |  110 |  23 | GPIO3_B6 |     IN | 0 | 35 || 36 | 0 | IN     | GPIO3_B1 | 24  | 105  |  
 |    0 |  25 | GPIO0_A0 |     IN | 1 | 37 || 38 | 0 | IN     | GPIO3_B2 | 26  | 106  |  
 |      |     |      GND |        |   | 39 || 40 | 1 | IN     | GPIO3_B3 | 27  | 107  |  
 +------+-----+----------+--------+---+----++----+---+--------+----------+-----+------+  
 | GPIO | wPi |   Name   |  Mode  | V | Physical | V |  Mode  | Name     | wPi | GPIO |  
 +------+-----+----------+--------+---+  ArmSoM-Sige7(BPI-M7) +---+--------+----------+-----+------+  
```

- GPIO 핀을 출력 모드로 설정합니다. 세 번째 매개변수에는 핀에 해당하는 wPi 번호가 필요합니다.

```
root@armsom-sige7:~/wiring-armbian# gpio mode 2 out
```

- GPIO 핀을 로우 레벨로 출력하도록 설정하세요. 설정 후에는 멀티미터를 사용하여 핀의 전압을 측정할 수 있습니다. 0V로 표시되면 낮은 레벨이 성공적으로 설정된 것입니다.

```
root@armsom-sige7:~/wiring-armbian# gpio write 2 0
```

- 높은 레벨을 출력하려면 GPIO 핀을 설정하세요. 설정 후에는 멀티미터를 사용하여 핀의 전압을 측정할 수 있습니다. 3.3V로 표시되면 높은 레벨이 성공적으로 설정된 것입니다.

```
root@armsom-sige7:~/wiring-armbian# gpio write 2 1
```

- 다른 핀의 설정 방법도 비슷합니다. wPi 번호를 해당 핀 번호로 변경하면 됩니다.

### RGB LED {#rgb-led}

Sige에는 녹색 LED와 빨간색 LED라는 두 개의 사용자 표시 LED가 있습니다. 

- 사용자 녹색 LED  
  기본적으로 커널 실행을 지속적으로 나타냅니다.   

- 사용자 빨간색 LED
  기본적으로 꺼져 있으며 사용자가 제어할 수 있습니다.  

사용자는 다음 명령으로 제어할 수 있습니다.   

```  
armsom@armsom-sige:/# sudo su  
armsom@armsom-sige:/# echo timer > /sys/class/leds/red/trigger  
armsom@armsom-sige:/# echo activity > /sys/class/leds/red/trigger
```

### RTC   {#rtc}

- 시즈의 특징은 **hym8563** RTC 칩.  
- 먼저 2핀 헤더를 이용하여 RTC 배터리를 삽입하여 RTC IC에 전원을 공급합니다.
- RTC 커넥터에 RTC 배터리를 보관하고 생성된 rtc hym8563 장치를 확인해야 합니다. 

```bash 
armsom@armsom-sige:/# dmesg | grep rtc  
[ 6.407133] rtc-hym8563 6-0051: rtc information is valid  
[ 6.412731] rtc-hym8563 6-0051: registered as rtc0  
[ 6.413779] rtc-hym8563 6-0051: setting system clock to 2022-06-22T01:22:26 UTC (1655860946)  
```

- rtc0을 찾은 후 다음 명령을 사용하여 시스템 시간을 설정하고 rtc0에 동기화합니다.  

```bash
armsom@armsom-sige7:/# hwclock -r  
2023-11-03 10:32:40.461910+00:00  
armsom@armsom-sige7:/# date  
Fri 3rd Nov 10:33:12 UTC 2023
armsom@armsom-sige7:/# hwclock -w  
armsom@armsom-sige7:/# hwclock -r  
armsom@armsom-sige7:/# poweroff  
```

- 10+분 동안 RTC 배터리를 끄고 배터리를 다시 삽입한 후 Sige7를 부팅하고 RTC가 시스템 시계와 동기화되었는지 확인합니다.   

```bash
armsom@armsom-sige7:/# hwclock -r  
2023-11-03 10:35:40.461910+00:00  
armsom@armsom-sige7:/# date
Fri 3rd Nov 10:36:01 UTC 2023
```

### MIPI CSI {#mipi-csi}
#### ArmSoM 카메라 모듈1 사용 {#using-armsom-camera-module1}

카메라는 [카메라 모듈1](./armsom-camera-module1). 카메라 모듈을 연결하고 전원을 켜면 부팅 로그를 볼 수 있습니다.

```bash
root@armsom-sige7:/# dmesg | grep ov13850
[    2.302905] ov13850 5-0010: driver version: 00.01.05
[    2.302944] ov13850 5-0010: Failed to get power-gpios, maybe no use
[    2.303067] ov13850 5-0010: supply avdd not found, using dummy regulator
[    2.303153] ov13850 5-0010: supply dovdd not found, using dummy regulator
[    2.303186] ov13850 5-0010: supply dvdd not found, using dummy regulator
[    2.303213] ov13850 5-0010: could not get default pinstate
[    2.303220] ov13850 5-0010: could not get sleep pinstate
[    2.308532] ov13850 5-0010: Detected OV00d850 sensor, REVISION 0xb2
[    2.332058] ov13850 5-0010: Consider updating driver ov13850 to match on endpoints
[    2.332084] rockchip-csi2-dphy csi2-dphy0: dphy0 matches m00_b_ov13850 5-0010:bus type 5
```

#### 다음을 사용하여 이미지를 캡처합니다. `v4l2-ctl` {#capture-images-using-v4l2-ctl}

```bash
# MIPI-CSI1
v4l2-ctl -d /dev/video31 --set-selection=target=crop,top=0,left=0,width=2112,height=1568 --set-fmt-video=width=2112,height=1568,pixelformat=NV12 --stream-mmap=3 --stream-to=/nv12.bin --stream-count=1 --stream-poll
# MIPI-CSI0
v4l2-ctl -d /dev/video22 --set-selection=target=crop,top=0,left=0,width=2112,height=1568 --set-fmt-video=width=2112,height=1568,pixelformat=NV12 --stream-mmap=3 --stream-to=/nv12.bin --stream-count=1 --stream-poll
```

#### 다음을 사용하여 비디오를 녹화합니다. `gst-launch-1.0` {#record-video-using-gst-launch-10}

```bash
# MIPI-CSI1
gst-launch-1.0 v4l2src device=/dev/video31 ! video/x-raw,format=NV12,width=2112,height=1568, framerate=30/1 ! xvimagesink
# MIPI-CSI0
gst-launch-1.0 v4l2src device=/dev/video22 ! video/x-raw,format=NV12,width=2112,height=1568, framerate=30/1 ! xvimagesink
gst-launch-1.0 v4l2src device=/dev/video0 ! video/x-raw,format=NV12,width=2112,height=1568, framerate=30/1 ! xvimagesink
```

<figure className="armsom-doc-figure">

![armsom-camera-module-1](/img/general-tutorial/armsom-camera-module-1.webp)

<figcaption>armsom-camera-module-1</figcaption>
</figure>


[ArmSoM 카메라 모듈1](./armsom-camera-module1)
 
### MIPI DSI {#mipi-dsi}

ArmSoM-Sige7/5/3는 최대 4K@60Hz.의 해상도를 지원합니다.

1. 아래 이미지와 같이 케이블을 연결하세요.

![sige7-display-10-hd](/img/general-tutorial/display-10-hd.png)

<div className="armsom-image-caption">sige7-디스플레이-10-hd</div>


2. 10.1인치 MIPI LCD 화면 구성하기

- 기본적으로 Linux 이미지에는 MIPI LCD 화면 구성이 활성화되어 있지 않습니다. MIPI LCD 화면을 사용하려면 수동으로 활성화해야 합니다.

- 사용 `nano` 열다 `/boot/armbianEnv.txt` 파일:

```bash
sudo nano /boot/armbianEnv.txt
```

- 이 파일에서 "overlays=" 키워드를 찾거나 추가하세요.

```bash
// Choose according to your product
overlays=armsom-sige7-display-10hd // Sige7
overlays=armsom-sige5-display-10hd // Sige5
overlays=armsom-sige3-display-10hd // Sige3
```

단축키: Ctrl + S 저장 Ctrl + X 종료

편집 후 오버레이 설정을 적용하고 디스플레이 10 HD를 지원하려면 장치를 다시 시작하세요.

<span id="doc-section-4" className="armsom-section-anchor" />

## CPU/GPU/NPU/DDR {#cpugpunpuddr}

다음 예에서는 Sige7를 사용하여 CPU, GPU, NPU 및 DDR에 대한 고정 주파수 및 성능 모드를 설정하는 방법을 보여줍니다.

### 고정 주파수 설정 {#fixed-frequency-settings}
#### CPU 고정 주파수 {#cpu-fixed-frequency}
ArmSoM-Sige7 CPU는 4 A55 코어와 4 A76 코어로 구성되며 세 개의 개별 그룹으로 관리됩니다. 노드는 다음과 같습니다:

```
/sys/devices/system/cpu/cpufreq/policy0: (corresponding to 4 A55: CPU0-3)
affected_cpus     cpuinfo_max_freq  cpuinfo_transition_latency  scaling_available_frequencies  scaling_cur_freq  scaling_governor  scaling_min_freq  stats
cpuinfo_cur_freq  cpuinfo_min_freq  related_cpus                scaling_available_governors    scaling_driver    scaling_max_freq  scaling_setspeed

/sys/devices/system/cpu/cpufreq/policy4: (corresponding to 2 A76: CPU4-5)
affected_cpus     cpuinfo_max_freq  cpuinfo_transition_latency  scaling_available_frequencies  scaling_cur_freq  scaling_governor  scaling_min_freq  stats
cpuinfo_cur_freq  cpuinfo_min_freq  related_cpus                scaling_available_governors    scaling_driver    scaling_max_freq  scaling_setspeed

/sys/devices/system/cpu/cpufreq/policy6: (corresponding to 2 A76: CPU6-7)
affected_cpus     cpuinfo_max_freq  cpuinfo_transition_latency  scaling_available_frequencies  scaling_cur_freq  scaling_governor  scaling_min_freq  stats
cpuinfo_cur_freq  cpuinfo_min_freq  related_cpus                scaling_available_governors    scaling_driver    scaling_max_freq  scaling_setspeed

root@armsom-sige7:/ # cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_frequencies // Get current supported CPU frequencies
408000 600000 816000 1008000 1200000 1416000 1608000 1800000 2016000 2208000 2400000 
root@armsom-sige7:/ # cat /sys/devices/system/cpu/cpufreq/policy6/scaling_available_governors // Get CPU operating modes
conservative ondemand userspace powersave performance schedutil 
```

기본값은 자동 주파수 스케일링 모드: schedutil(복원하려면 이 모드로 설정)입니다.

##### 수동 고정 주파수 설정 {#manual-fixed-frequency-settings}
```
root@armsom-sige7:/ $ su
root@armsom-sige7:/ # echo userspace > /sys/devices/system/cpu/cpufreq/policy6/scaling_governor // Manual fixed frequency mode: userspace
root@armsom-sige7:/ # echo 2016000 > /sys/devices/system/cpu/cpufreq/policy6/scaling_setspeed // Set frequency to 2016000
root@armsom-sige7:/ # cat /sys/devices/system/cpu/cpufreq/policy6/cpuinfo_cur_freq // Verify if set successfully
2016000
```
다른 두 CPU 그룹도 해당 노드를 동작시켜 유사하게 설정할 수 있습니다.

#### GPU 고정 주파수 {#gpu-fixed-frequency}
##### GPU 노드 경로 {#gpu-node-path}
```
root@armsom-sige7:/ # ls /sys/class/devfreq/fb000000.gpu/    
available_frequencies  cur_freq  governor  max_freq  name              power      target_freq  trans_stat
available_governors    device    load      min_freq  polling_interval  subsystem  timer        uevent
root@armsom-sige7:/ # cat /sys/class/devfreq/fb000000.gpu/available_frequencies  // Get supported GPU frequencies
1000000000 900000000 800000000 700000000 600000000 500000000 400000000 300000000 200000000
root@armsom-sige7:/ # cat /sys/class/devfreq/fb000000.gpu/available_governors // Get GPU operating modes
dmc_ondemand userspace powersave performance simple_ondemand
```
기본값은 자동 주파수 스케일링 모드입니다: simple_ondemand(복원하려면 이 모드로 설정).

##### 수동 고정 주파수 설정 {#manual-fixed-frequency-settings-1}
```
root@armsom-sige7:/ $ su
root@armsom-sige7:/ # echo userspace > /sys/class/devfreq/fb000000.gpu/governor // Manual fixed frequency mode: userspace
root@armsom-sige7:/ # echo 1000000000 > /sys/class/devfreq/fb000000.gpu/userspace/set_freq // Set frequency to 1000000000
root@armsom-sige7:/ # cat /sys/class/devfreq/fb000000.gpu/cur_freq  // Verify if set successfully
1000000000
root@armsom-sige7:/ # cat /sys/class/devfreq/fb000000.gpu/load   // Check GPU load
28@300000000Hz
```

#### DDR 고정 주파수 {#ddr-fixed-frequency}
##### DDR 노드 경로 {#ddr-node-path}
```
root@armsom-sige7:/ # ls /sys/class/devfreq/dmc/  
available_frequencies  cur_freq  downdifferential  load      min_freq  polling_interval  subsystem      target_freq  trans_stat  upthreshold
available_governors    device    governor          max_freq  name      power             system_status  timer        uevent
root@armsom-sige7:/ # cat /sys/class/devfreq/dmc/available_frequencies // Get supported DDR frequencies
528000000 1068000000 1560000000 2112000000
root@armsom-sige7:/ # cat /sys/class/devfreq/dmc/available_governors // Get DDR operating modes
dmc_ondemand userspace powersave performance simple_ondemand
```
기본값은 자동 주파수 스케일링 모드입니다: dmc_ondemand(복원하려면 이 모드로 설정).

##### 수동 고정 주파수 설정  {#manual-fixed-frequency-settings-2}
```
root@armsom-sige7:/ $ su
root@armsom-sige7:/ # echo userspace > /sys/class/devfreq/dmc/governor // Manual fixed frequency mode: userspace
root@armsom-sige7:/ # echo 2112000000 > /sys/class/devfreq/dmc/userspace/set_freq  // Set frequency to 2112000000
root@armsom-sige7:/ # cat /sys/class/devfreq/dmc/cur_freq   // Verify if set successfully
2112000000
root@armsom-sige7:/ # cat /sys/class/devfreq/dmc/load  // Check DDR load
7@528000000Hz
```

#### NPU 고정 주파수 {#npu-fixed-frequency}
##### NPU 노드 경로 {#npu-node-path}
```
root@armsom-sige7:/ # ls /sys/class/devfreq/fdab0000.npu/
available_frequencies  cur_freq  governor  max_freq  name              power      target_freq  trans_stat  userspace
available_governors    device    load      min_freq  polling_interval  subsystem  timer        uevent
root@armsom-sige7:/ # cat /sys/class/devfreq/fdab0000.npu/available_frequencies     // Get supported NPU frequencies       
200000000 300000000 400000000 500000000 600000000 700000000 800000000 900000000 1000000000
root@armsom-sige7:/ # cat /sys/class/devfreq/fdab0000.npu/available_governors // Get NPU operating modes 
dmc_ondemand userspace powersave performance simple_ondemand
```
기본값은 자동 주파수 스케일링 모드입니다: simple_ondemand(복원하려면 이 모드로 설정).

##### 수동 고정 주파수 설정  {#manual-fixed-frequency-settings-3}
```
root@armsom-sige7:/ $ su
root@armsom-sige7:/ # echo userspace > /sys/class/devfreq/fdab0000.npu/governor // Manual fixed frequency mode: userspace
root@armsom-sige7:/ # echo 1000000000 > /sys/class/devfreq/fdab0000.npu/userspace/set_freq // Set frequency to 1000000000
root@armsom-sige7:/ # cat /sys/class/devfreq/fdab0000.npu/cur_freq  // Verify if set successfully
1000000000
root@armsom-sige7:/ # cat /sys/kernel/debug/rknpu/load // Check NPU load
NPU load:  Core0:  0%, Core1:  0%, Core2:  0%,
```

### 성능 모드 {#performance-modes}

```
root@armsom-sige7:/ $ su
root@armsom-sige7:/ # echo performance > /sys/devices/system/cpu/cpufreq/policy6/scaling_governor
root@armsom-sige7:/ # echo performance > /sys/class/devfreq/fb000000.gpu/governor
root@armsom-sige7:/ # echo performance > /sys/class/devfreq/dmc/governor
root@armsom-sige7:/ # echo performance > /sys/class/devfreq/fdab0000.npu/governor
```
