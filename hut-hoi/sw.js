// Bộ nhớ riêng của app hút hơi; không đụng bộ nhớ của app nhà xưởng, nhà BTCT cùng trang
const M='hthh-bando',C='hthh-v15',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('hthh-')&&k!==C&&k!==M).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 // ô bản đồ đã xem được giữ lại để mở khi mất mạng; không tải trước hàng loạt
 if(u.hostname==='tile.openstreetmap.org'){e.respondWith(caches.open(M).then(c=>c.match(e.request).then(o=>{const n=fetch(e.request).then(r=>{if(r.ok)e.waitUntil(c.put(e.request,r.clone()).catch(()=>{}));return r});if(o){e.waitUntil(n.catch(()=>{}));return o}return n})));return}
 if(u.origin!==location.origin)return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html',{cacheName:C}))))});
