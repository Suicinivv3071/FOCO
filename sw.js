/*! Foco — © 2026 Vini (github.com/Suicinivv3071). Todos os direitos reservados. Proibido copiar, alterar ou redistribuir sem autorização por escrito. Veja LICENSE. */
/* Funciona offline. Sempre busca a versão nova na internet primeiro;
   só usa a cópia guardada se estiver sem internet (ou a rede demorar demais). */
const V='foco-v28';
const FILES=['./','./index.html','./growers.js','./farm.js','./fish.js','./habits.js','./evolution.js','./quiz.js','./cars.js','./feed.js','./map.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png','./icons/apple-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
const fromCache=async(c,req)=>(await c.match(req))||(await c.match(req,{ignoreSearch:true}))||(req.mode==='navigate'?await c.match('./index.html'):undefined);
self.addEventListener('fetch',e=>{const req=e.request,u=new URL(req.url);if(req.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>new Promise(res=>{let done=false;const fin=r=>{if(!done&&r){done=true;res(r)}};
  fetch(new Request(req.url,{cache:'no-cache'})).then(r=>{if(r.ok)c.put(req,r.clone());fin(r);return r}).catch(async()=>{const h=await fromCache(c,req);fin(h||Response.error())});
  // rede muito lenta: depois de 6 s usa a cópia guardada (se houver)
  setTimeout(async()=>{if(done)return;const h=await fromCache(c,req);if(h)fin(h)},6000)})))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(cs=>cs.length?cs[0].focus():self.clients.openWindow('./index.html#foco')))});
