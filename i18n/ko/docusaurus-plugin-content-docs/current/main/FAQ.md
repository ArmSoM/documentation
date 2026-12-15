---
description: "ArmSoM 문서에 관해 질문하고 오류를 신고하거나 문서 작성에 참여하는 방법과 Sige7 부팅 문제의 해결 방법을 안내합니다."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "FAQ"]
image: /img/armsom-social-card.png
sidebar_label: "자주 묻는 질문"
slug: /armsom-faqs
sidebar_position: 19
---

import '@site/src/components/CategoryDocCards/overview.css';

# 자주 묻는 질문 {#faq}

궁금한 항목을 선택하면 답변과 문의 방법을 확인할 수 있습니다.

## 문서 이용 및 의견 보내기 {#documentation-feedback}

<details className="armsom-directory-faq" open>
<summary>문서에 관한 질문은 어디에 올리면 되나요?</summary>

[ArmSoM 커뮤니티 포럼](http://forum.armsom.org/)에서 관련 게시물을 먼저 검색해 보세요. 질문을 올릴 때는 보드 모델, 시스템 버전, 문제 재현 절차와 오류 메시지를 함께 적어 주세요. 기술 지원팀이 매일 포럼에서 질문에 답변합니다.

</details>

<details className="armsom-directory-faq">
<summary>문서에서 오류를 발견하면 어떻게 신고하나요?</summary>

문서 저장소의 [GitHub Issues](https://github.com/ArmSoM/documentation/issues)에 페이지 링크, 오류가 있는 부분과 수정 제안을 올려 주세요.

</details>

<details className="armsom-directory-faq">
<summary>새 주제를 제안하거나 문서 작성에 참여하려면 어떻게 해야 하나요?</summary>

추가할 주제나 보완할 내용을 [fae@armsom.org](mailto:fae@armsom.org) 주소로 보내 주세요. 같은 주소로 문서 작성 참여도 신청할 수 있습니다.

</details>

## Sige7 부팅 문제 {#sige7-faq}

<details className="armsom-directory-faq">
<summary>Sige7이 부팅되지 않거나 계속 재부팅되면 어떻게 해야 하나요?</summary>

ArmSoM-Sige7은 USB PD를 통해 9 V, 12 V, 15 V 또는 20 V로 전압을 협상할 수 있습니다. Wi-Fi, SSD, USB 주변 기기를 포함한 시스템 전체의 소비 전력은 약 30 W입니다.

커널 드라이버가 PD 협상을 처리하는 경우 커널 부팅 단계에 도달해야 협상을 시작할 수 있습니다. 일부 전원 공급 장치는 그 전에 대기 시간이 초과되면 전원을 차단하므로 보드가 계속 재부팅될 수 있습니다.

다음 방법을 시도해 보세요.

- PD를 지원하지 않는 12 V USB-C 전원 공급 장치를 사용합니다.
- 부트로더인 U-Boot에서 PD 협상을 처리하는 Armbian 펌웨어를 사용합니다. [U-Boot 패치](https://github.com/armbian/build/blob/31e88922ad2b7a387c30ca9fbda618306dbd638b/patch/u-boot/legacy/u-boot-radxa-rk35xx/board_armsom-sige7/add-u-boot-pd-negotiation-support.patch#L4)를 참고하세요.
- eMMC에서 부팅하거나 더 빠른 SD 카드를 사용합니다.

</details>
