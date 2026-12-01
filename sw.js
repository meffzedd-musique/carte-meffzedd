// Garde la carte sur le téléphone pour l'afficher sans internet.
const C='carte-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','icone.png','manifeste.webmanifest'])))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.open(C).then(async c=>{
 const garde=await c.match(e.request,{ignoreSearch:true});
 const neuf=fetch(e.request).then(r=>{if(r.ok)c.put(e.request.url.split('?')[0],r.clone());return r}).catch(()=>garde);
 return garde||neuf}))});
