---
description: "FAQ에 대한 공식 ArmSoM 기술 문서입니다. 제품 사양, 구성 단계, 사용 지침 및 임베디드 개발 참조를 찾아보세요."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "FAQ"]
image: /img/armsom-social-card.png
sidebar_label: "자주 묻는 질문"
slug: /armsom-faqs
sidebar_position: 19
---

# FAQ {#faq}

Q1: 문서 이용 중 궁금한 점이 있으면 어떻게 해야 하나요?

> A1: 다음에서 질문을 공유할 수 있습니다. [ArmSoM 커뮤니티](http://forum.armsom.org/), 기술 지원 엔지니어가 매일 포럼에서 답변해 드립니다.

Q2: 문서에 오류가 발견되면 어떻게 해야 하나요?

> A2: Github을 사용하여 이슈를 제출할 수 있습니다.

Q3: 문서에 대한 제안을 제공하고 싶거나 문서에 새 콘텐츠를 추가하고 싶다면 어떻게 해야 합니까?

> A3: 이메일 주소를 사용하여 연락할 수 있습니다. fae@armsom.org 문서 기고자가 되기 위해 지원합니다. 당신의 열정은 우리의 끊임없는 동기가 될 것입니다


## Sige7-FAQ {#sige7-faq}

Q1: ArmSoM-Sige7이(가) 부팅할 수 없거나 무한 부팅 루프에 갇혔습니다.

ArmSoM-Sige7은 USB PD 전력 협상을 지원하여 9V, 12V, 15V, 20V 등의 더 높은 전압을 요청할 수 있습니다. 이를 통해 WiFi, SSD, USB 주변기기 등을 포함한 전체 시스템 전력 부하(약 30W)를 충족합니다. 현재 PD 협상은 커널 드라이버에 구현되어 있어 커널 부팅 후에 시작됩니다. 그러나 일부 전원 공급 장치는 ArmSoM-Sige7의 협상을 기다리는 동안 시간 초과가 발생하면 전원을 차단하여 무한 부팅 루프를 일으킬 수 있습니다. 다음을 권장합니다:

- PD 프로토콜이 없는 12V USB-C 전원 공급 장치를 사용하세요.
- PD 협상을 부트로더(u-boot)로 포팅한 Armbian 펌웨어를 사용하세요. [패치](https://github.com/armbian/build/blob/31e88922ad2b7a387c30ca9fbda618306dbd638b/patch/u-boot/legacy/u-boot-radxa-rk35xx/board_armsom-sige7/add-u-boot-pd-negotiation-support.patch#L4).
- eMMC에서 부팅하거나 더 빠른 SD 카드를 사용하세요.
