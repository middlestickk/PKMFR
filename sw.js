const cache='fr:'+self.registration.scope+'17130'
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(['./index.html','./manifest.webmanifest','./icon.png'].map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.clients.claim();for(const k of await caches.keys())if(['1','11','12','13','14','20','30','31','32','40','41','42','421','43','50','60','61','62','63','64','70','72','73','74','741','75','83','852','900','1100','1450','1500','1710','1720','1730','1740','1750','1760','1770','1780','1790','17100','17110','17120'].some(v=>k==='fr:'+self.registration.scope+v))await caches.delete(k)})()))
self.addEventListener('fetch',e=>{
 if(e.request.method==='GET' && new URL(e.request.url).origin===self.location.origin)e.respondWith(caches.open(cache).then(async c=>(await c.match(e.request.mode==='navigate'?'./index.html':e.request))||fetch(e.request)))
})
