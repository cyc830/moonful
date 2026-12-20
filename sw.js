const PREFIX='moonful-'+self.registration.scope+'-';
const CACHE=PREFIX+'v0.3.0';
const URLS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(URLS.map(u=>new Request(new URL(u,self.registration.scope),{cache:'reload'})));})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('message',event=>{if(event.data==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',event=>{const r=event.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return; if(r.mode==='navigate'){event.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(new URL('./index.html',self.registration.scope))||fetch(r)})());return;}if(URLS.some(u=>new URL(u,self.registration.scope).href===r.url))event.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(r)||fetch(r)})());});
