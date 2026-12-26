// 오프라인에서도 앱 화면이 열리도록 최근에 받은 파일을 보관 (항상 최신 우선)
const C = 'rbt-v2';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  const ok = u.origin === location.origin || u.hostname === 'www.gstatic.com' || u.hostname.startsWith('fonts.g');
  if (!ok) return; // Firebase 데이터 통신은 건드리지 않음
  e.respondWith(
    fetch(u.origin === location.origin ? new Request(r, { cache: 'no-cache' }) : r).then(res => { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); return res; })
            .catch(() => caches.match(r, { ignoreSearch: true }))
  );
});
