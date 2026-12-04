/* 나란히 흐르는 역사 — 온 누리 옛이야기 · 1.0판 · © 2026 윤성훈 (AINDARK) · CC BY-NC-ND 4.0
   홈 화면 앱(PWA)용 오프라인 캐시.
   - 화면(index.html): 인터넷이 되면 새로 받고, 안 되면 저장본을 씁니다.
   - 데이터·라이브러리·아이콘: 저장본을 먼저 쓰고 뒤에서 새로 받아 둡니다. */
const CACHE='wtl-1.0-20261204b';
const CORE=['./','index.html','manifest.webmanifest','icons/icon-192.png','lib/geo.js','data/lanes.js','data/events.js','data/geo.js','data/world.js','data/people.js','data/rulers.js','data/lore/index.js','data/curricula/index.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('wtl-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(r.mode==='navigate'||u.pathname.endsWith('/index.html')){
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));return}
  e.respondWith(caches.match(r).then(m=>{const net=fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res}).catch(()=>m);return m||net}));
});
