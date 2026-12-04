/* 나란히 흐르는 역사 — 온 누리 옛이야기 · 작성 2026-12-03 · 1.0판
   © 2026 윤성훈 (AINDARK) · CC BY-NC-ND 4.0 (저작자표시-비영리-변경금지) · https://creativecommons.org/licenses/by-nc-nd/4.0/deed.ko
   야사 데이터(정사와 분리). 괄호 안은 JSON 형식입니다. */
WTL_DATA("lore",{
 "_doc": "야사 모음 목록. 새 모음은 kr.js와 같은 형식(키 \"lore:ID\")으로 만들어 등록. kind는 kinds의 id, rel은 rels의 키를 사용.",
 "kinds": [
  {
   "id": "myth",
   "name": "신화·건국",
   "desc": "나라의 기원을 신이나 하늘과 연결한 이야기"
  },
  {
   "id": "legend",
   "name": "설화·전설",
   "desc": "구전되거나 설화집에 실린 이야기. 역사적 사실과 섞여 있음"
  },
  {
   "id": "anec",
   "name": "일화",
   "desc": "실존 인물에 얽힌 에피소드. 기록은 있으나 과장·각색이 있을 수 있음"
  },
  {
   "id": "rumor",
   "name": "속설",
   "desc": "널리 알려졌지만 사실과 다르거나 근거가 약한 이야기"
  }
 ],
 "rels": {
  "전승": "구전·신화 단계의 이야기",
  "기록": "옛 문헌에 실린 이야기(사실 여부는 별개)",
  "각색": "실제 사건이 후대에 크게 각색됨",
  "근거 약함": "사료 근거가 약하거나 반박된 이야기"
 },
 "collections": [
  {
   "id": "KR",
   "name": "국내 야사",
   "short": "국",
   "file": "kr.js",
   "count": 36
  },
  {
   "id": "JP",
   "name": "일본 야사·설화",
   "short": "일",
   "file": "jp.js",
   "count": 16
  },
  {
   "id": "CN",
   "name": "중국 야사·고사",
   "short": "중",
   "file": "cn.js",
   "count": 18
  },
  {
   "id": "WE",
   "name": "서양(유럽·미국) 전설·일화",
   "short": "서",
   "file": "we.js",
   "count": 18
  }
 ]
});
