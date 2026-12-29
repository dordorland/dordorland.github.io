/* 手機主畫面版：把整本手札存一份在裝置裡，沒有網路也能打開。只管手札這一頁，不影響官網其他頁面。 */
const C='journal-2027',PAGE='journal-2027.html';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.add(new Request(PAGE,{cache:'no-cache'}))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode!=='navigate')return;
 e.respondWith(caches.open(C).then(async c=>{const old=await c.match(PAGE);
  const fresh=fetch(PAGE,{cache:'no-cache'}).then(async r=>{if(r.ok)await c.put(PAGE,r.clone());return r});
  if(old){e.waitUntil(fresh.catch(()=>{}));return old}return fresh}))});
