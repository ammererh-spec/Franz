// Mit Internet startet immer die neueste Fassung, ohne (oder bei sehr langsamem Netz) die gespeicherte
const N='filou-1',D=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(D.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('filou-')&&n!=N).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
 const url=e.request.url.split('?')[0],netz=fetch(url,{cache:'no-cache'}).then(async r=>{if(r.ok)await(await caches.open(N)).put(url,r.clone());return r});
 e.waitUntil(netz.catch(()=>{}));
 e.respondWith((async()=>{const alt=await(await caches.open(N)).match(url);if(!alt)return netz;
  return Promise.race([netz.then(r=>r.ok?r:alt,()=>alt),new Promise(f=>setTimeout(f,3000,alt))])})())});
