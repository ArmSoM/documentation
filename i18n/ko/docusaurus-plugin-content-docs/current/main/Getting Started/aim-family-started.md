--- 
keywords: [armsom, armsom-aim, som, maker kit, Rockchip]
sidebar_label: "AIM 시리즈 시작하기"
sidebar_position: 18
slug: /aim-family-started
---
Description: "AIM Family 사용자 매뉴얼에 대한 공식 ArmSoM 기술 문서입니다. 제품 사양, 구성 단계, 사용 지침 및 내장된 개발 참조를 찾아보세요."
이미지: /img/armsom-social-card.png
# AIM 제품군 사용자 매뉴얼  {#aim-family-user-manual}

번역은 다음과 같습니다.

---

**AIM 사용자 매뉴얼:** 이 매뉴얼은 사용자가 AIM 개발 키트의 기본 사용법과 필요한 준비 사항을 이해하는 데 도움이 됩니다. AI 모듈 사용을 시작하세요 🚀

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">시작하기</a><a href="#doc-section-2">인터페이스 사용법</a><a href="#doc-section-3">시스템 이미지 굽기</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 시작하기 {#getting-started}

AIM 개발 키트를 사용하기 전에 다음 항목을 준비하십시오.

### 도구 준비 {#tools-preparation}
* 전원공급장치
* 시스템 설치 (하나 선택)
  * 온보드 eMMC 부팅
    * USB Type-C 데이터 케이블: Type-C 포트에서 AIM 개발 키트에 이미지를 씁니다. AIM 개발 키트를 PC에 연결하려면 Type-C 데이터 케이블이 필요합니다.
  * MicroSD/TF 카드 부팅
    * MicroSD/TF 카드: 클래스 10 이상, 최소 8GB SDHC 및 카드 리더기.
    * 다음은 ArmSoM 팀에서 테스트하고 검증한 고속 TF 카드입니다.
      * SanDisk 32GB TF(MicroSD)(개발자에게 권장)
      * SanDisk 32GB TF(MicroSD) Dashcam 및 보안 감시 카드(장기 작동 권장)
      * SanDisk TF 8G Class10 microSD 
      * SanDisk TF 128G Class10 microSD XC TF 128G 48MB/S

AIM 개발 키트를 대화형 데스크톱 컴퓨터 또는 네트워크를 통해서만 액세스할 수 있는 헤드리스 컴퓨터로 설정할 수 있습니다. AIM 개발 키트를 헤드리스 컴퓨터로 설정하려면 OS를 처음 설치할 때 호스트 이름, 사용자 계정, 네트워크 연결 및 SSH를 구성하십시오. AIM 개발 키트를 직접 사용하려면 다음과 같은 추가 액세서리가 필요합니다.

**선택항목**
* 키보드 및 마우스
* HDMI 모니터 및 HDMI 케이블
* DP 모니터 및 DP 케이블
* 이더넷 케이블
* 카메라 모듈
  * 다음을 사용하는 것이 좋습니다. [카메라 모듈1](./armsom-camera-module1).
* LCD 디스플레이
  * 다음을 사용하는 것이 좋습니다. [디스플레이 10 HD](./armsom-display-10-hd).

### 전원공급장치 {#power-supply}

아래 표에는 AIM 개발 키트에 전원을 공급하는 데 필요한 전원 사양이 나와 있습니다. 올바른 전원 모드를 제공하는 모든 고품질 전원 공급 장치를 사용할 수 있습니다.

| 모델        | 권장 전력(전압/전류) | 전원 모드 |
| ------------ | ----------------------------------- | ---------- |
| AIM7 + AIM-IO | 5V/3A, 9V/2A, 12V/2A, 15V/2A       | DC 어댑터, 2.5mm |
| AIM5 + AIM-IO | 5V/3A, 9V/2A, 12V/2A, 15V/2A       | DC 어댑터, 2.5mm |

<span id="doc-section-2" className="armsom-section-anchor" />

## 인터페이스 사용법 {#interface-usage}

AIM 개발 키트는 여러 시스템 이미지를 지원하며 필요에 따라 적절한 이미지를 선택하여 다운로드할 수 있습니다.

:::info

시스템 이미지에는 AIM 개발 키트 실행에 필수적인 Linux 커널과 기본 프로그램 등이 포함되어 있으므로, 제품 실행 전 이미지 설치가 필요합니다.

:::

### 1. 디버그 직렬 포트 {#1-debug-serial-port}

다음과 같이 USB-to-TTL 직렬 어댑터를 연결합니다.

![armsom-aimio-debug](/img/aim/armsom-aimio-debug.png)

<div className="armsom-image-caption">armsom-aimio-디버그</div>


| AIM-IO | 연결 | 직렬 어댑터 |
| --- | --- | --- |
| **GND** (핀 11) | ---> | GND |
| **RX** (핀 3) | ---> | TX |
| **TX** (핀 4) | ---> | RX |

### 2. 이더넷 {#2-ethernet}

1. 이더넷 케이블의 한쪽 끝을 ArmSoM-AIM 이더넷 포트에 연결하고 다른 쪽 끝을 네트워크 연결이 작동하는 라우터에 연결합니다.
2. 시작 후 DHCP는 자동으로 이더넷 인터페이스에 IP 주소를 할당합니다. 추가 구성이 필요하지 않습니다.
3. ArmSoM-AIM Linux 시스템에서 다음 명령을 사용하여 IP 주소를 확인하세요.

```bash
root@armsom-aim7:/# ip a
```

HDMI 디스플레이를 연결하고 실행하면 IP 주소를 찾을 수 있습니다. `ip a`, 사용하여 [디버그 직렬 포트](#1-debug-serial-port), 또는 라우터의 관리 페이지를 보는 중입니다. 보드가 라우터에 나타나지 않으면 Linux이 부팅되었는지 확인하고 이더넷 케이블을 확인 또는 교체한 후 가능하면 다른 라우터를 사용해 보십시오.

:::tip

ArmSoM-AIM의 DHCP 주소 할당에는 추가 설정이 필요하지 않습니다.

:::

사용 `ping` 네트워크 연결을 확인합니다. 언론 <kbd>Ctrl</kbd>+<kbd>C</kbd> 그것을 멈추기 위해.

```bash
armsom@armsom-aim7:~$ ping www.baidu.com
```

### 3. HDMI {#3-hdmi}

| 모델 | AIM7 | AIM5 |
| --- | --- | --- |
| 해상도 | 8Kp60 | 4Kp120 |

1. HDMI 케이블을 사용하여 ArmSoM-AIM을 HDMI 디스플레이에 연결합니다.
2. Linux이 시작된 후 디스플레이의 이미지 출력은 HDMI이 작동하고 있음을 확인합니다.

:::tip

대부분의 노트북 HDMI 포트는 출력만 지원하고 HDMI 입력은 지원하지 않습니다. 보드의 HDMI 출력을 노트북에 연결하기 전에 노트북이 HDMI 입력을 지원하는지 확인하세요. 이미지가 표시되지 않으면 데스크톱 이미지를 사용하고 있는지 확인하세요. 서버 이미지는 터미널 출력만 제공합니다.

:::

### 4. 디스플레이포트 {#4-displayport}

| 모델 | AIM7 | AIM5 |
| --- | --- | --- |
| 해상도 | 4Kp60 | 4Kp60 |

1. DP 케이블을 사용하여 ArmSoM-AIM을 DisplayPort 디스플레이에 연결합니다.
2. Linux가 시작된 후 디스플레이의 이미지 출력은 DP 인터페이스가 작동하고 있음을 확인합니다.

### 5. USB {#5-usb}

| 모델 | AIM7 |
| --- | --- |
| USB | 1 × C형 2.0, 4 × USB 3.0 |

:::info

USB 허브를 연결하여 USB 포트 수를 확장할 수 있습니다.

:::

#### USB 마우스 또는 키보드 테스트 {#test-a-usb-mouse-or-keyboard}

1. USB 키보드나 마우스를 ArmSoM-AIM USB 포트에 연결하세요.
2. ArmSoM-AIM을 HDMI 디스플레이에 연결합니다.
3. 키보드나 마우스로 시스템을 조작할 수 있으면 USB 포트가 작동하는 것입니다. 마우스에는 데스크탑 이미지가 필요합니다.

#### USB 저장 장치 테스트 {#test-a-usb-storage-device}

1. USB 플래시 드라이브 또는 외부 USB 디스크를 ArmSoM-AIM USB 포트에 연결하세요.
2. 다음 명령은 `sdX` 드라이브가 인식되면 장치:

```bash
armsom@armsom-aim7:/# cat /proc/partitions | grep "sd*"
```

3. 파일을 보려면 드라이브를 마운트하세요.

```bash
armsom@armsom-aim7:/# sudo mount /dev/sda1 /test/
```

4. 사용 `df -h` 용량과 마운트 지점을 확인하세요.

#### USB 카메라 {#usb-camera}

1. UVC를 지원하는 USB 카메라를 ArmSoM-AIM USB 포트에 연결하세요.
2. 사용 `v4l2-ctl --list-devices` 다음과 같은 카메라 장치 노드를 식별합니다. `/dev/video0`.
3. 데스크톱 환경에서는 Cheese/guvcview로 USB 카메라를 바로 열 수 있습니다. 사용 방법은 [ArmSoM 카메라 애플리케이션](../Advanced%20Manual/2.armsom-camera.md)을 참고하세요.

![sige-usb-cam](/img/general-tutorial/sige-usb-cam.webp)

<div className="armsom-image-caption">sige-usb-캠</div>

GStreamer를 사용하여 이미지를 미리 보거나 캡처하거나 비디오를 녹화할 수도 있습니다.

```bash
gst-launch-1.0 v4l2src device=/dev/video0 io-mode=4 ! videoconvert ! video/x-raw,format=NV12,width=1920,height=1080 ! xvimagesink
```


<span id="doc-section-3" className="armsom-section-anchor" />

## 시스템 이미지 굽기 {#system-image-burning}

### 1. 시스템 이미지 얻기 {#1-obtaining-the-system-image}

시스템 이미지를 얻으려면 Baidu Cloud 리소스 페이지를 방문하세요. [바이두 클라우드 링크](https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms)

:::tip
1. 공식 이미지의 기본 계정/비밀번호는 armsom/armsom, root/root입니다.
2. Debian 시스템은 RK에서 제공하는 SDK를 사용하여 조정 및 컴파일되므로 ISP, GPU, 코덱 및 NPU 요구 사항이 있는 사용자에게 더 적합합니다. RKDevTool을 사용하여 eMMC에 구울 수도 있고 SDDiskTool을 사용하여 SD 카드에 구울 수도 있습니다.
3. Ubuntu, Armbian, OpenWrt는 오픈 소스 매니아를 위해 ArmSoM에서 제공하는 추가 옵션입니다.

:::

### 2. 버닝 Ubuntu, Armbian, OpenWrt 시스템 {#2-burning-ubuntu-armbian-openwrt-systems}

#### 2.1. 카드 리더기를 사용하여 microSD에 굽기 {#21-burning-to-microsd-using-a-card-reader}

**Etcher를 통해 OS 이미지를 microSD에 굽기**

이 방법은 시스템을 SD 카드에 굽는 데 적합하며 Windows, macOS 및 Linux x64 운영 체제에서 사용할 수 있습니다.

:::tip
 준비
    1. A microSD card
    2. An SD card reader
    3. Download the Ubuntu/Armbian/OpenWrt system image for the respective product.
    4. Insert the SD card into the SD card reader, then insert the SD card reader into the computer's USB port.
:::

**Etcher를 통해 OS 이미지를 microSD에 굽기**

1. 다음에서 balenaEtcher를 다운로드하세요. [발레나 공식 홈페이지](https://etcher.balena.io/)을 클릭하고 적절한 호스트 시스템을 선택합니다. Linux 버전은 AppImage 형식입니다.

2. MicroSD 카드를 MicroSD 카드 리더기에 삽입하세요.

3. Etcher 창을 열고 먼저 "파일에서 플래시"를 선택한 다음 이미지를 다운로드한 위치를 찾아 두 번 클릭하여 선택합니다.

![balenaEtcher-flash-from-file](/img/tools/balenaEtcher-flash-from-file.png)

<div className="armsom-image-caption">balenaEtcher-플래시-파일</div>


4. 그런 다음 "대상 선택"을 클릭하고 구우려는 MicroSD 카드를 선택하십시오.
5. "플래시"를 클릭하고 굽기 과정이 완료될 때까지 기다립니다. 시간이 좀 걸립니다.
6. 굽기에 성공하면 아래 그림과 같이 표시됩니다.

![balenaEtcher-flash-success](/img/tools/balenaEtcher-flash-success.png)

<div className="armsom-image-caption">balenaEtcher-플래시-성공</div>


:::tip
 굽기 실패
    1. On Windows, burning the image requires running "as administrator," and some Linux users may need to use the chmod command to make it executable.
    2. If there is an error during the burning process, please try again.
:::

**Win32DiskImager를 통해 OS 이미지를 microSD에 굽기**

1. [다운로드](https://win32diskimager.org/) Win32DiskImager 도구.
2. Win32DiskImager를 엽니다.
3. 폴더 아이콘 버튼을 클릭한 다음 구울 이미지를 선택하세요.
4. 위 단계를 완료한 후 "쓰기" 버튼을 클릭하여 이미지 굽기를 시작한 다음 굽기 과정이 완료될 때까지 기다립니다.

#### 2.2. USB 케이블을 통해 eMMC에 굽기(Windows) {#22-burning-to-emmc-via-usb-cable-windows}

##### 2.2.1. 도구 획득 및 설치 {#221-tool-acquisition-and-installation}

이미지를 eMMC에 굽기 위해서는 RKDevTool 및 RK 드라이버 어시스턴트(DriverAssistant)를 사용해야 합니다.

링크를 입력하려면 클릭하세요: [바이두 클라우드 링크](https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms)

![baidu-flash-tool](/img/general-tutorial/baidu-flash-tool.jpeg)

<div className="armsom-image-caption">바이두 플래시 도구</div>


###### 2.2.2. DriverAssistant 설치 {#222-installing-driverassistant}

DriverAssistant 소프트웨어 패키지의 압축을 풀고 DriverInstall.exe를 두 번 클릭하여 드라이버 설치 인터페이스로 들어갑니다.

드라이버 설치를 시작하려면 "드라이버 설치"를 클릭하세요. 이전 버전의 드라이버가 설치되었는지 확실하지 않은 경우 먼저 "드라이버 제거"를 클릭하여 이전 버전을 제거한 다음 "드라이버 설치"를 클릭하십시오.

![install-driver-assitant](/img/general-tutorial/install-driver-assitant.png)

<div className="armsom-image-caption">설치 드라이버 보조자</div>


###### 2.2.3. RKDevTool 설치 {#223-installing-rkdevtool}

RKDevTool은 Windows 플랫폼에서 사용할 수 있는 Rockchip 전용 USB 굽기 도구로, USB 인터페이스를 통해 시스템 이미지를 제품에 다운로드하는 데 사용할 수 있습니다.

패키지의 압축을 해제하신 후 설치 없이 사용하실 수 있습니다. RKDevTool.exe를 두 번 클릭하여 소프트웨어 인터페이스로 들어갑니다.

소프트웨어는 주로 이미지 다운로드(주소별로 이미지 굽기), 펌웨어 업그레이드 및 고급 기능의 세 가지 섹션으로 구성됩니다.

##### 2.1.4. 마스크롬/로더 모드에서 이미지 굽기 {#214-burning-image-in-maskromloader-mode}

이 모드는 아직 시스템으로 소각되지 않았거나 소각된 시스템이 손상되어 실행할 수 없는 제품에 적합합니다. **(모든 상황에 적합).**

RKDevTool 굽기 도구를 열고 제품을 굽기 모드로 설정합니다.

**로더 모드 들어가기**
```
1. Prepare a Type-C cable for burning the image.
2. Disconnect all cables that might power the product, such as the power cable, USB cable, etc.
3. Use a Type-C cable to connect the product's OTG interface to a USB port on the computer, then open the RKDevTool software.
4. Short pin 10 (FC REC) and pin 9 (GND) on the 12-pin connector, then power the product via DC.
5. Wait for the software to prompt "Loader device found" (as shown below), then release the buttons.
6. If unsuccessful, repeat steps 2-5.
```

**마스크롬 모드 들어가기**
```
1. Prepare a Type-C cable for burning the image.
2. Disconnect all cables that might power the product, such as the power cable, USB cable, etc.
3. Use a Type-C cable to connect the product's OTG interface to a USB port on the computer, then open the RKDevTool software.
4. Short the solder points on the core board, then power the product via DC.
5. Wait for the software to prompt "Loader device found" (as shown below), then release the buttons.
6. If unsuccessful, repeat steps 2-5.
```

![aim7-maskrom](/img/aim/aim7-maskrom.png)

<div className="armsom-image-caption">aim7-마스크롬</div>


시스템 굽기 시작:

![rkdevtool-install-emmc](/img/general-tutorial/rkdevtool-install-emmc.png)

<div className="armsom-image-caption">rkdevtool-설치-emmc</div>


1. "이미지 다운로드" 옵션을 선택하세요.
2. 보드가 MASKROM/로더 모드로 전환되었는지 확인합니다.
3. 사용할 MiniLoaderAll 및 이미지 파일을 선택하려면 빈 셀을 클릭하세요. 해당 MiniLoaderAll 및 이미지 파일은 Baidu Cloud에 저장됩니다.
4. "저장소" 옵션에서 대상 매체 "EMMC를 선택합니다.

### 3. 버닝 Debian 시스템 {#3-burning-debian-system}

#### 3.1. 카드 리더를 사용하여 microSD에 굽기 {#31-using-a-card-reader-to-burn-to-microsd}
##### SDDiskTool 설치 {#installing-sddisktool}

이미지를 eMMC로 구우려면 `SDDiskTool_<version>.exe` 도구.

액세스하려면 다음 링크를 클릭하세요. [바이두 클라우드 링크](https://pan.baidu.com/s/14qfAZM3QqgJPuFVjKRSBUw?pwd=arms)

![baidu-SDDiskTool](/img/general-tutorial/baidu-sd-disk-tool.png)

<div className="armsom-image-caption">baidu-SDDiskTool</div>


압축 파일을 추출한 후에는 설치 없이 소프트웨어를 사용할 수 있습니다. SD_Firmware_Tool.exe 파일을 두 번 클릭하면 도구가 열립니다.

##### 이미지 굽기 {#burning-the-image}

SDDiskTool 실행 파일(SD_Firmware_Tool.exe)을 열고 SD 카드를 삽입하세요.

먼저, 구우려는 올바른 SD 카드를 선택하십시오. 그런 다음 기능 모드를 다음으로 설정하십시오. **SD 부팅** 그리고 굽고 싶은 이미지를 선택하세요. 마지막으로 "만들기" 버튼을 클릭하여 부팅 가능한 SD 카드 생성을 시작합니다.

![SDDiskTool](/img/general-tutorial/sd-disk-tool.png)

<div className="armsom-image-caption">SDDisk도구</div>


SD 카드가 굽는 중이므로 잠시 기다려 주십시오. 이미지가 클수록 굽는 데 시간이 더 오래 걸립니다.

:::tip
 참고
1. "만들기"를 클릭한 후 이미지를 구울 수 없다는 오류가 발생하면 오류 창을 닫고 만들기 프로세스를 다시 시작해 보세요. 그래도 작동하지 않으면 SD 카드를 포맷해 보세요.
2. Baidu Cloud에서 다운로드한 펌웨어는 로드하기 전에 추출해야 합니다. Windows PC에서는 관리자 권한으로 도구를 실행해야 합니다.

:::

#### 3.2. USB 케이블을 사용하여 eMMC에 굽기 {#32-using-a-usb-cable-to-burn-to-emmc}

RKDevTool을 사용하여 이미지를 굽고 제품을 굽기 모드로 전환하겠습니다.

```
1. Prepare a Type-C cable for burning the image.
2. Disconnect all cables that might power the product, such as the power cord and USB cables.
3. Connect one end of the Type-C cable to the OTG port on the product and the other end to the USB port on the computer, then open the RKDevTool software.
4. Hold down the Recovery button and power the product using the DC supply.
5. Wait for the software to indicate that a LOADER device has been detected (as shown below), then release the button.
6. If unsuccessful, repeat steps 2-5.
```

![recovery-flash-tool](/img/general-tutorial/recovery-flash-update.png)

<div className="armsom-image-caption">복구 플래시 도구</div>


![maskroom-flash-tool](/img/general-tutorial/maskroot-flash-update.jpg)

<div className="armsom-image-caption">마스크룸 플래시 도구</div>


레코딩 진행 상황이 오른쪽에 표시됩니다. 완료되면 도구에서 다음을 알려줍니다.

![rkdevtool-success](/img/tools/rkdevtool-success.png)

<div className="armsom-image-caption">rkdevtool-성공</div>


:::tip
 굽기 실패 문제 해결
굽는 과정에서 "다운로드 부팅 실패" 오류 또는 기타 오류(아래 참조)가 발생하는 경우, 이는 일반적으로 USB 연결 상태가 좋지 않거나, 케이블 품질이 낮거나, 컴퓨터의 USB 포트 전원이 부족하기 때문입니다. 문제를 해결하려면 USB 케이블을 교체하거나 컴퓨터의 다른 USB 포트를 사용해 보세요.

:::

:::note
 마스크롬 모드와 로더 모드의 차이점은 무엇인가요?
* **마스크롬 모드**: 플래시가 아직 펌웨어로 굽지 않은 경우 칩은 초기 펌웨어 굽기를 위해 Maskrom 모드로 들어갑니다. 개발 중에 로더 모드가 제대로 시작되지 않으면 Maskrom 모드를 사용하여 펌웨어를 구울 수도 있습니다.
* **로더 모드**: 이 모드는 특정 핀을 누르면 uboot 시작 중에 트리거됩니다. 로더 모드에서는 펌웨어 굽기 및 업그레이드를 수행할 수 있습니다. 더 쉬운 디버깅을 위해 개별 파티션 이미지를 구울 수도 있습니다.

:::
