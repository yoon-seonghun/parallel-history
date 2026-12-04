/* 나란히 흐르는 역사 — 온 누리 옛이야기 · 작성 2026-12-03 · 1.0판
   © 2026 윤성훈 (AINDARK) · CC BY-NC-ND 4.0 (저작자표시-비영리-변경금지) · https://creativecommons.org/licenses/by-nc-nd/4.0/deed.ko
   괄호 안은 JSON 형식입니다. */
WTL_DATA("curricula",{
 "_doc": "교육과정 목록. 새 국가는 kr.js와 같은 형식(키 \"cur:국가ID\")으로 만들어 file에 지정하면 선택 메뉴에 나타납니다.",
 "curricula": [
  {
   "id": "KR",
   "name": "대한민국",
   "short": "한",
   "file": "kr.js",
   "status": "초안"
  },
  {
   "id": "JP",
   "name": "일본",
   "short": "일",
   "file": "jp.js",
   "status": "초안"
  },
  {
   "id": "CN",
   "name": "중국",
   "short": "중",
   "file": "cn.js",
   "status": "초안"
  },
  {
   "id": "US",
   "name": "미국(캘리포니아 기준)",
   "short": "미",
   "file": "us.js",
   "status": "초안"
  }
 ]
});
