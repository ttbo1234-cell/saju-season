/* 내 인생의 계절을 읽다 — PWA 서비스 워커 (오프라인 열람용)
   정적 파일만 캐시합니다. 방문자의 입력값·사주 결과는 어디에도 전송·저장하지 않습니다. */
var CACHE_NAME = 'saju-season-web-v11';
var PRECACHE = [
  './',
  './index.html',
  './manifest.json',
  './og-preview.png',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png'
];

/* HTML 문서(페이지 이동·index.html 직접 요청)인지 판별 */
function isHtmlRequest(req, url){
  if (req.mode === 'navigate') return true;
  if (req.destination === 'document') return true;
  var path = url.pathname;
  return path.charAt(path.length - 1) === '/' || path.slice(-10) === 'index.html';
}

self.addEventListener('install', function(event){
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function(cache){ return cache.addAll(PRECACHE); })
      .then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function(event){
  event.waitUntil(
    caches.keys()
      .then(function(keys){
        return Promise.all(keys.map(function(k){
          if (k !== CACHE_NAME) return caches.delete(k);
          return null;
        }));
      })
      .then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(event){
  var req = event.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (e) { return; }
  /* 다른 사이트(예: 카카오페이 송금 링크)는 건드리지 않습니다. */
  if (url.origin !== self.location.origin) return;

  /* HTML·페이지 이동은 네트워크 우선.
     HTTP 캐시도 건너뛰고(no-store) 항상 최신 HTML을 받아 캐시에 넣으며,
     네트워크가 끊겼을 때만 캐시로 엽니다. */
  if (isHtmlRequest(req, url)) {
    event.respondWith(
      fetch(req, {cache: 'no-store'})
        .then(function(res){
          if (res && res.ok) {
            var copy = res.clone();
            caches.open(CACHE_NAME).then(function(cache){ cache.put(req, copy); });
          }
          return res;
        })
        .catch(function(){
          return caches.match(req).then(function(hit){
            return hit || caches.match('./index.html') || caches.match('./');
          });
        })
    );
    return;
  }

  /* 그 밖의 같은 출처 정적 파일은 캐시 우선(없으면 받아서 캐시에 넣음). */
  event.respondWith(
    caches.match(req).then(function(hit){
      if (hit) return hit;
      return fetch(req).then(function(res){
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE_NAME).then(function(cache){ cache.put(req, copy); });
        }
        return res;
      });
    })
  );
});
