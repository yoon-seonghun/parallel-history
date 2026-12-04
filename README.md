# 나란히 흐르는 역사 — 온 누리 옛이야기

한국·중국·일본·북방·인도·동남아·서아시아·이집트와 아프리카·그리스와 로마·유럽·아메리카, 11개 지역의 역사를 **한 시간축 위에 나란히** 놓고 보는 비교 연표입니다.

**웹에서 보기: https://parallel-history.aindark0.workers.dev**

> *Parallel History* — an interactive comparative world-history timeline (Korean, English, Japanese, Chinese and French).

## 주요 기능

- **비교 연표** — 구석기(약 70만 년 전)부터 현재까지. 선사 구간은 압축 눈금.
- **연동 패널** — 그 시기 나라, 대형 이벤트, 상세 연표, 인물, 야사, 세계 지도가 연표를 따라 함께 바뀜.
- **군주·인물** — 지역별 역대 군주 약 1,580명, 인물 약 580명.
- **교과 표시** — 한국·일본·중국·미국 교육과정 기준 표시와 비교.
- **교과 노트** — 한국 교육과정(2022 개정) 기준 단원 개요·탐구 질문과 교과 항목 1,060개의 요점·핵심 용어.
- **야사** — 신화·전설·일화·소문을 정사와 구분해 신뢰도와 함께 수록.
- **세계 지도** — 기원전 3400년~2024년 시대별 국경, 선택 항목의 위치와 영역 강조.
- **통합 검색** — 왕조·군주·인물·사건·야사·연도를 한 번에.
- **도킹 패널** — 좌·우·하단 배치, 떠 있는 창, 접기.
- **다국어** — 한국어·English·日本語·中文(简体)·Français. 화면부터 사건·군주·인물·야사·교과 노트·지명까지 모두 번역 (`?lang=en` 처럼 주소로도 선택). 한국어 원문이 기준입니다.
- **모바일** — 휴대폰에서는 연표 + 패널 하나 + 하단 탭·연도 슬라이더로 바뀌고, 필터는 패널 제목줄의 「필터」 버튼으로 엽니다. 홈 화면에 추가하면 앱처럼 열리고 한 번 본 데이터는 인터넷 없이도 볼 수 있습니다(PWA).

## 실행

서버가 필요 없는 정적 파일입니다.

- 웹: 게시 주소에서 바로 열기
- 내 PC: 저장소를 내려받아 `index.html`을 브라우저로 열기 (인터넷 연결 없이 동작)

## 폴더 구성

```
index.html            화면과 동작
data/lanes.js         지역·왕조
data/events.js        대형 이벤트·상세 연표·시대 흐름
data/rulers.js        군주
data/people.js        인물
data/curricula/       나라별 교육과정 표시 (notes/: 교과 설명)
data/i18n/            언어별 번역
data/lore/            야사
data/geo.js           수도·장소 좌표
data/borders.js       시대별 국경 (Cliopatria, CC BY 4.0)
data/world.js         현재 국경 지도 (world-atlas, ISC)
lib/geo.js            지도 라이브러리 (d3-geo, topojson-client, ISC)
```

## 자료 기준

- 연대는 교과서·주요 개설서의 통설을 따릅니다. 고대 연대는 학설에 따라 차이가 있습니다.
- 교과 표시와 교과 설명은 작성자가 각국 교육과정 문서를 바탕으로 정리한 것으로, 특정 교과서의 내용과 다를 수 있습니다.
- 시대별 국경은 Cliopatria(Seshat Global History Databank)의 해석이며 단순화되어 있습니다.

## 라이선스

© 2026 윤성훈 (AINDARK) — [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.ko) (저작자표시-비영리-변경금지)

- 원작자를 표시하면 비영리 목적으로 그대로 공유할 수 있습니다.
- 영리 목적 이용, 내용을 바꾼 2차 배포는 허용되지 않습니다.
- `data/borders.js`(CC BY 4.0), `data/world.js`·`lib/geo.js`(ISC)는 각 원저작물의 라이선스를 따릅니다. 자세한 내용은 [LICENSE.txt](LICENSE.txt)를 보세요.

오류 제보나 의견은 이 저장소의 Issues에 남겨 주세요.
