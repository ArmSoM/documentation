---
title: "android-sdk 사용 설명서"
description: "GitHub 릴리스에서 ArmSoM RK3576 Android 14 SDK를 다운로드하고, 분할 아카이브를 추출하고, 보드를 구성하고, 펌웨어를 빌드하세요."
keywords: [ArmSoM, Rockchip, RK3576, Android 14, Android SDK, CM5IO, Sige5]
image: /img/armsom-social-card.png
sidebar_label: "android-sdk 사용 설명서"
slug: /advanced-manual/sdk-build
sidebar_position: 2
---

# android-sdk 사용 설명서 {#2-android-sdk-usage}

ArmSoM는 자사의 모든 제품에 대해 Linux 및 Android용 SDK를 제공합니다. 이러한 SDK는 일반적으로 GitHub에서 호스팅됩니다. 이 가이드에서는 ArmSoM-CM5-IO를 예로 들어 SDK 펌웨어를 구하고 컴파일하는 방법을 보여줍니다. 다음을 참조하세요. [SDK 저장소 읽어보기](https://github.com/ArmSoM/rk3576-andriod-sdk/blob/main/README.md). SDK는 GitHub 릴리스를 통해 분할 압축 패키지로 릴리스되며 다음 명령은 모두 Linux 개발 호스트에서 실행됩니다.

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#doc-section-1">2.1 SDK 다운로드</a><a href="#doc-section-2">2.2 SDK 추출</a><a href="#doc-section-3">2.3 타겟 보드 구성</a><a href="#doc-section-4">2.4 SDK 빌드</a><a href="#doc-section-5">2.5 문제 해결</a></nav>

<span id="doc-section-1" className="armsom-section-anchor" />

## 2.1 SDK 다운로드 {#21-download-the-sdk}

열기 [rk3576_Android14RKR6 출시](https://github.com/ArmSoM/rk3576-andriod-sdk/releases/tag/rk3576_Android14RKR6) 확장하고 **자산**. 다음에서 모든 56 SDK 부품을 다운로드하세요. `rk3576_Android14RKR6.tar.bz2.aa` 통해 `rk3576_Android14RKR6.tar.bz2.cd`, 같은 디렉터리에 넣습니다. 원본 파일 이름을 유지하십시오.

:::tip

분할 아카이브 자산을 다운로드합니다. 자동으로 생성된 **소스 코드(zip)** 그리고 **소스코드(tar.gz)** 아카이브는 SDK를 대체하지 않습니다.

:::

<span id="doc-section-2" className="armsom-section-anchor" />

## 2.2 SDK 추출 {#22-extract-the-sdk}

다운로드한 모든 부분이 포함된 디렉터리에서 해당 부분을 연결하고 추출합니다.

```bash
cat rk3576_Android14RKR6.tar.bz2.* | tar xj
```

사용 `.*` 포함하다 `.a*`, `.b*`, 그리고 `.c*` 부품. 만 사용 `.a*` 이후 부분이 생략되어 추출이 실패하게 됩니다.

추출된 SDK 루트를 입력하세요. README에서는 다음 디렉터리 이름을 사용합니다. 실제 추출된 디렉토리의 이름이 다른 경우 이를 바꾸십시오.

```bash
cd rk3576_android14
```

<span id="doc-section-3" className="armsom-section-anchor" />

## 2.3 타겟 보드 구성 {#23-configure-the-target-board}

SDK에는 일반적인 RK3576 코드가 포함되어 있습니다. 빌드 구성 중에 일치하는 보드 대상을 선택하십시오.

README에서는 CM5IO 패치 적용에 대해서도 설명합니다. SDK 버전에 별도의 CM5IO 패치 세트가 필요한 경우 일치하는 패치를 구하여 SDK 루트에서 적용하십시오.

```bash
git am /path/to/your/patches/*.patch
```

바꾸기 `/path/to/your/patches/` 실제 패치 디렉토리와 함께. 위에 링크된 릴리스에는 현재 SDK 아카이브 부분만 포함되어 있으며 별도의 패치 첨부 파일은 없습니다. 이러한 패치가 필요한 경우 다음을 통해 ArmSoM에 문의하세요. [SDK 포럼](https://forum.armsom.org/tag/sdk).

<span id="doc-section-4" className="armsom-section-anchor" />

## 2.4 SDK 빌드 {#24-build-the-sdk}

SDK 루트에서 빌드 환경을 초기화하고 대상 선택 메뉴를 엽니다.

```bash
source build/envsetup.sh
lunch
```

CM5IO의 경우 해당 항목을 선택합니다. **사용자 디버그** 목표. 다른 보드의 경우 해당 대상을 선택하세요. 그런 다음 README에 제공된 빌드 명령을 실행하십시오.

```bash
./build.sh -AUKup
```

<span id="doc-section-5" className="armsom-section-anchor" />

## 2.5 문제 해결 {#25-troubleshooting}

- 추출이 실패하면 동일한 릴리스의 모든 56 부분이 완전히 다운로드되었는지, 명령에 모든 부분이 포함되어 있는지 확인하세요.
- 패치 적용이 실패할 경우 패치가 SDK 버전 및 보드와 일치하는지 확인하세요.
- 빌드가 실패하면 오류 출력을 유지하고 선택됨 `lunch` 그런 다음 알려진 문제를 검색하거나 [SDK 포럼](https://forum.armsom.org/tag/sdk).

업데이트된 SDK 릴리스 및 지침은 다음을 참조하세요. [저장소 읽어보기](https://github.com/ArmSoM/rk3576-andriod-sdk/blob/main/README.md) 그리고 [릴리스 페이지](https://github.com/ArmSoM/rk3576-andriod-sdk/releases).
