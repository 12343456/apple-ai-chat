const CACHE='apple-ai-offline-v1';
const HOME=new URL('./index.html',self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate' && new URL(e.request.url).origin===self.location.origin){e.respondWith(caches.open(CACHE).then(c=>c.match(HOME)).then(r=>r||fetch(e.request)));}});
