---
description: "ArmSoM Allegro PCB 파일을 Altium Designer로 가져옵니다: BRD 전제 조건, ALG 변환, 가져오기 단계 및 확인."
keywords: [ArmSoM, Allegro, Altium Designer, PCB, BRD, ALG]
image: /img/armsom-social-card.png
sidebar_label: "알레그로에서 Altium으로"
sidebar_position: 19
slug: /getting-start/allegro-to-altium
---

# Allegro PCB 파일을 Altium Designer로 가져오기 {#import-allegro-pcb-files-into-altium-designer}

ArmSoM는 Allegro 하드웨어 디자인을 제공합니다. 일치하는 제품 및 PCB 개정판을 다음에서 다운로드하십시오. [하드웨어 리소스](./1.cloud-disk.md). 사본 작업 원본을 참조용으로 보관하십시오.

## 워크플로 선택 {#choose-a-workflow}

| 사용 가능한 파일/도구 | 작업 흐름 |
| --- | --- |
| `.brd` + 라이센스 Allegro/Extracta | 로컬 또는 다른 Allegro 워크스테이션에서 변환 |
| `.alg` + 알티움 | ASCII 파일을 직접 가져오기 |
| `.brd` + 알티움 전용 | 획득 `.alg` 먼저 전환 |

PCB 가져오기는 PDF에서 회로도를 다시 생성하지 않습니다.

## 필요할 때 변환 {#convert-when-necessary}

라이센스가 부여된 Allegro 워크스테이션에 보드와 Altium의 `System/Allegro2Altium.bat` 작업 폴더에 있습니다. AD 26.1 이전에도 일치 항목 포함 `AllegroExportViews.txt` 그리고 `AllegroPackageExportViews.txt`. 명령 프롬프트에서 다음을 실행합니다.

```bat
Allegro2Altium.bat "board.brd"
```

결과를 복사하세요 `board.brd.alg` Altium 워크스테이션으로. 확인 `extract.log` 실패시. Extracta는 소스 파일 버전을 지원해야 합니다. 공식 수입업체 문서에는 현재 Allegro 17.4를 통한 지원 목록이 나와 있습니다. 참조 [변환 전제조건 및 문제 해결](https://www.altium.com/documentation/knowledge-base/altium-designer/import-allegro-files-to-altium).

## 가져오기 및 검토 {#import-and-review}

1. Altium의 Allegro 임포터를 활성화합니다.
2. 선택 **파일 → 가져오기 마법사 → Allegro 디자인 파일**.
3. 추가 `.alg`, 또는 `.brd` 라이센스가 있는 경우 Allegro를 로컬에서 사용할 수 있습니다.
4. 포함 `.DCFX` 제공된 경우 제약 조건; 레이어 매핑 및 출력 위치를 검토합니다.
5. 생성된 내용을 완료하고 검사합니다. `.PcbDoc` 그리고 번역 로그.

보드 외곽선, 구멍, 레이어, 패드 번호 및 중요 연결부를 원본과 비교하십시오. 제조하기 전에 제약 조건을 검토하고 설계 규칙 검사를 실행합니다. 성공적으로 개봉하는 것은 제조 검증이 아닙니다.

참조 [Altium의 수입 가이드](https://www.altium.com/documentation/altium-designer/design-tools-interfacing/allegro-import). 이 작업 흐름은 모든 ArmSoM 디자인에 대해 변환 테스트를 거치지 않았습니다. 호환성은 파일 및 도구 버전에 따라 다릅니다.
