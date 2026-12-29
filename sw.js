const cache='fr:'+self.registration.scope+'14'
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(['./index.html','./manifest.webmanifest','./icon.png'].map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 if(e.request.method==='GET')e.respondWith(caches.open(cache).then(async c=>(await c.match(e.request.mode==='navigate'?'./index.html':e.request))||fetch(e.request)))
})
