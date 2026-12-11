/*! Racha — © 2026 Vini (github.com/Suicinivv3071). Todos os direitos reservados. Veja LICENSE. */
/* Funciona offline: busca a versão nova primeiro e usa a cópia guardada sem internet. O online (Firebase) nunca passa por aqui. */
const V='racha-v18';
const FILES=['./','./index.html','./online.js','./music.js','./career.js','./circuit.js','./world.js','./vehicles.js','./cars.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('racha-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const fromCache=async(c,req)=>(await c.match(req))||(await c.match(req,{ignoreSearch:true}))||(req.mode==='navigate'?await c.match('./index.html'):undefined);
self.addEventListener('fetch',e=>{const req=e.request,u=new URL(req.url);if(req.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>new Promise(res=>{let done=false;const fin=r=>{if(!done&&r){done=true;res(r)}};
  fetch(new Request(req.url,{cache:'no-cache'})).then(r=>{if(r.ok)c.put(req,r.clone());fin(r);return r}).catch(async()=>{const h=await fromCache(c,req);fin(h||Response.error())});
  setTimeout(async()=>{if(done)return;const h=await fromCache(c,req);if(h)fin(h)},6000)})))});
