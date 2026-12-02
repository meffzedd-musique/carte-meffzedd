// Dernière version si internet, sinon la copie gardée sur le téléphone.
const C='carte-v3';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','icone.png','manifeste.webmanifest','TikTokSans-Bold.ttf','TikTokSans-Medium.ttf'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(
 fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const copie=r.clone();caches.open(C).then(c=>c.put(e.request.url.split('?')[0],copie))}return r})
 .catch(()=>caches.match(e.request,{ignoreSearch:true})))});
