---
description: "ArmSoM 디스플레이 10 HD에 대한 공식 ArmSoM 기술 문서입니다. 제품 사양, 구성 단계, 사용 지침 및 임베디드 개발 참조를 찾아보세요."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "ArmSoM Display 10 HD"]
image: /img/armsom-social-card.png
sidebar_label: "디스플레이 10 HD"
sidebar_position: 18
slug: /armsom-display-10-hd
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM 디스플레이 10 HD {#armsom-display-10-hd}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">제품소개</a><a href="#compatibility">호환성</a><a href="#general-information">일반 정보</a><a href="#pinout">핀아웃</a><a href="#resources">자원</a><a href="#purchase-samples">샘플 구매</a></nav>

## 1. 제품소개 {#product-introduction}

디스플레이 모델 ArmSoM 디스플레이 10 HD1은 ALL O' clock TFT LCD(Thin Film Transistor Liquid Crystal Display) 모듈입니다. 이 모델은 TFT LCD 패널, 구동 회로 및 백라이트로 구성되어 있으며 스트라이프 배열의 FHD(1200 가로 x 1920 세로 픽셀) 해상도를 갖춘 10.1인치 대각선 측정 활성 디스플레이 영역을 갖습니다. 8 비트 R.G.B 신호 입력으로 16.7M 색상을 표시합니다.

태블릿, 엔터테인먼트 시스템, 정보 대시보드와 같은 대화형 프로젝트에 적합합니다.

<figure className="armsom-doc-figure">
  <a href="/img/accessories/armsom-display-10hd.png" target="_blank" rel="noopener noreferrer"><img src={useBaseUrl('/img/accessories/armsom-display-10hd.png')} alt="armsom-display-10hd" /></a>
  <figcaption>armsom-디스플레이-10hd</figcaption>
</figure>


<span id="doc-section-1" className="armsom-section-anchor" />

## 2. 호환성 {#compatibility}
- 시게 3/5/7
- CM5
- LM7 & W3

<span id="doc-section-2" className="armsom-section-anchor" />

## 3. 일반 정보 {#general-information}
- 개략 차원: 143×228.70×2.25 (TYP.) mm 
- 표시 영역: 135.36(H)×216.58(V) mm 
- 픽셀 수: 1200RGB(H)×1920(V) 픽셀 
- 픽셀 피치: 0.1128 (H)×0.1128(V) mm 
- 픽셀 배열: RGB 세로 줄무늬 
- 디스플레이 모드: IPS 
- 표면 처리: AG 
- 백라이트: 백색 LED 
- 시스템 인터페이스: 4 차선 MIPI 
- NTSC: 72(유형) % 
- 보는 방향: ALL VIEW 
- 전력 소비: TBD mW


<span id="doc-section-3" className="armsom-section-anchor" />

## 4. 핀아웃 {#pinout}
|핀 번호| SYMBOL| 설명 |
| -------- | ----------- | ----------- |
|1| NC| OPEN 
|2-3| VDDIN | 전원공급장치 3.3V
|4| GND| 지상 
|5| RESET| 글로벌 리셋 신호,=VDDIN 
|6| NC| OPEN 
|7| GND |지상 
|8| MIPI_TDN0| MIPI 데이터 입력. 
|9| MIPI_TDP0| MIPI 데이터 입력. 
|10| GND| 지상 
|11| MIPI_TDN1| MIPI 데이터 입력. 
|12| MIPI_TDP1 |MIPI 데이터 입력. 
|13| GND| 지상 
|14| MIPI_TCN |MIPI 시계 입력. 
|15| MIPI_TCP| MIPI 시계 입력. 
|16| GND| 지상 
|17| MIPI_TDN2| MIPI 데이터 입력. 
|18| MIPI_TDP2 |MIPI 데이터 입력. 
|19| GND| 지상 
|20| MIPI_TDN3 |MIPI 데이터 입력. 
|21| MIPI_TDP3| MIPI 데이터 입력. 
|22| GND | 지상
|23-24| NC| OPEN 
|25| GND| 지상 
|26| NC| OPEN 
|27| CABC |PWM LED 드라이버용 제어 신호 
|28-29| NC |OPEN 
|30| GND| 지상 
|31-32| LEDK |LED 음극 
|33-38| NC |OPEN 
|39-40| LEDA |LED 양극
<span id="doc-section-4" className="armsom-section-anchor" />

## 5. 자원 {#resources}
<div class="cards">
    <a href="https://drive.google.com/file/d/13BqkwRQGyNxGWXQ_LBf9IrNkQIbPgAB4/view?usp=drive_link" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📚</i>
            </div>
            <div class="content">
                <h2>armsom-10HD.dwg</h2>
            </div>
        </div>
    </a>
    <a href="https://drive.google.com/drive/folders/1thrBg90Zbeda20YROLaKWQCQYW65OX6S" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📜</i>
            </div>
            <div class="content">
                <h2>armsom-10HD.pdf</h2>
            </div>
        </div>
    </a>

</div>

<span id="doc-section-5" className="armsom-section-anchor" />

## 6. 샘플 구매 {#purchase-samples}

ArmSoM 온라인 상점: [https://www.armsom.org/product-page/armsom-display-10-hd](https://www.armsom.org/product-page/armsom-display-10-hd)
 
ArmSoM Aliexpress 온라인 상점: [https://aliexpress.com/item/3256806439494827.html](https://aliexpress.com/item/3256806439494827.html) 

ArmSoM 타오바오 상점: [https://item.taobao.com/item.htm?id=770587380434](https://item.taobao.com/item.htm?id=770587380434)

OEM&ODM, 연락주세요: sales@armsom.org
