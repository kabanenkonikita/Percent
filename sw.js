/* Offline PWA: GitHub Pages project path, no absolute URLs. */
const CACHE_NAME='matematika-lab-v2026-12-06-clear-proportion-positions-v11';
const FILES=['./','./index.html','./relations.js','./relations.js?v=20261206-menu11','./scale.js','./scale.js?v=20261206-menu11','./proportions.js','./proportions.js?v=20261206-menu11','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(Promise.all([caches.keys().then(keys=>Promise.all(keys.filter(key=>(key.startsWith('procenty-lab-') || key.startsWith('matematika-lab-')) && key!==CACHE_NAME).map(key=>caches.delete(key)))),self.clients.claim()]));});
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
 if(request.mode==='navigate'){
  event.respondWith(fetch(request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put('./index.html',copy));}return response;}).catch(()=>caches.match('./index.html')));
 }else if(/\\.js$/.test(new URL(request.url).pathname)){
  // JavaScript: network-first, чтобы iPhone/iPad получали изменения без очистки данных приложения.
  event.respondWith(fetch(request).then(response=>{
   if(response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(request,copy));}
   return response;
  }).catch(()=>caches.match(request)));
 }else{
  event.respondWith(caches.match(request).then(hit=>hit||fetch(request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(request,copy));}return response;})));
 }
});
