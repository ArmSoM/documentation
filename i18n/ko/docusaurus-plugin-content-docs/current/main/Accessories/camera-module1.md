---
description: "ArmSoM 카메라 모듈 1에 대한 공식 ArmSoM 기술 문서입니다. 제품 사양, 구성 단계, 사용 지침 및 임베디드 개발 참조를 찾아보세요."
keywords: [ArmSoM, Rockchip, embedded Linux, development board, "ArmSoM  Camera Module 1"]
image: /img/accessories/armsom-camera-module1.png
sidebar_label: "카메라 모듈 1"
slug: /armsom-camera-module1
sidebar_position: 15
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# ArmSoM 카메라 모듈 1 {#armsom-camera-module-1}

<nav className="armsom-doc-shortcuts" aria-label="Section shortcuts"><a href="#product-introduction">제품소개</a><a href="#compatibility">호환성</a><a href="#pinout">핀아웃</a><a href="#purchase-samples">샘플 구매</a></nav>

## 1. 제품소개 {#product-introduction}

ArmSoM 고성능 울트라 클리어 4K 카메라 ov13850을 사용합니다.

OV13850 모듈은 다음과 같은 특징을 가지고 있습니다:
* 픽셀 크기: 1.12 μm × 1.12 μm
* 13백만 픽셀, 30fps
* 13.2MP(4224 x 3136), 10MP(4224 x 2376), 2K(2112 x 1568), EIS1080P의 이미지 크기를 지원합니다. (2112 x 1188), EIS 720P (1408 x 792) 등
이중선 직렬 버스 제어(SCCB)
* 최대 4채널 MIPI 시리얼 출력
* 작동 온도 범위: 0 ℃~60 ℃, 보관 온도 범위: -30 ℃~80 ℃

<figure className="armsom-doc-figure" style={{maxWidth: 310}}>
  <img src={useBaseUrl('/img/accessories/camera-module1-front.webp')} width="848" height="848" style={{height: 'auto'}} alt="렌즈와 케이블 커넥터가 보이는 ArmSoM Camera Module 1 정면" />
  <figcaption>카메라 모듈 정면</figcaption>
</figure>


<span id="doc-section-1" className="armsom-section-anchor" />

## 2. 호환성 {#compatibility}
- Sige 3/5/6/7
- LM7 & W3
- CM5 / CM7S
- AIM5 / AIM7

<span id="doc-section-2" className="armsom-section-anchor" />

## 3. 핀아웃 {#pinout}

<figure className="armsom-doc-figure" style={{maxWidth: 1040}}>
  <img src={useBaseUrl('/img/accessories/camera-module1-ribbon.webp')} width="1640" height="365" style={{height: 'auto'}} alt="FPC 케이블을 연결한 ArmSoM Camera Module 1" />
  <figcaption>FPC 케이블을 연결한 카메라 모듈</figcaption>
</figure>

|핀 번호| SYMBOL| 설명 |
| -------- | ----------- | ----------- |
|1| GND| 지상
|2| CSI_RX_D3N| 채널 3 차동 네거티브 신호
|3| CSI_RX_D3P| 채널 3 차동 포지티브 신호
|4| GND| 지상 
|5| CSI_RX_D2N| 채널 2 차동 네거티브 신호
|6| CSI_RX_D2P| 채널 2 차동 포지티브 신호
|7| GND |지상 
|8| NC | NC
|9| NC | NC
|10| GND| 지상 
|11| CSI_RX_D1N | 채널 1 차동 네거티브 신호
|12| CSI_RX_D1P |채널 1 차동 포지티브 신호
|13| GND| 지상 
|14| CSI_RX_D0N |채널 0 차동 네거티브 신호 
|15| CSI_RX_D0P| 채널 0 차동 포지티브 신호
|16| GND| 지상 
|17| CSI_RX_CLK0N|출력 클록 차동 네거티브 신호
|18| CSI_RX_CLK0P|출력 클럭 차동 포지티브 신호
|19| MIPI_VSYNC| 프레임 동기화 신호
|20| MIPI_CLKOUT |시계 신호
|21| NC | NC
|22| NC | NC
|23| MIPI_CSI_PDN| 제어 신호
|24| I2C_SCL| I2C 클럭 신호
|25| I2C_SDA| I2C 데이터 신호 
|26|  NC | NC
|27| RESET| 글로벌 리셋 신호
|28-29| VCC_3V3 |VCCIO 
|30-31| VCC_5V0 |VCCIO 
<br/>
<div class="cards">
    <a href="https://drive.google.com/file/d/1A4pPL4b7qqqc8NED2NxWfeoRC7hlyvSu/view?usp=drive_link" class="card-link">
        <div class="card">
            <div class="icon">
                <i>📚</i>
            </div>
            <div class="content">
                <h2>ArmSoM 카메라 모듈 1</h2>
            </div>
        </div>
    </a>
</div>

<span id="doc-section-3" className="armsom-section-anchor" />

## 4. 샘플 구매 {#purchase-samples}
ArmSoM 온라인 상점: [https://www.armsom.org/product-page/camera-module-1](https://www.armsom.org/product-page/camera-module-1)
 
ArmSoM Aliexpress 온라인 상점: [https://aliexpress.com/item/3256806937514891.html](https://aliexpress.com/item/3256806937514891.html) 

ArmSoM 타오바오 상점: [https://item.taobao.com/item.htm?ft=t&id=802634842391](https://item.taobao.com/item.htm?ft=t&id=802634842391)

OEM&ODM, 연락주세요: sales@armsom.org
