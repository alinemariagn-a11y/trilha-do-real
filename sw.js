// Guarda o app no celular para abrir sem internet. Com internet, busca sempre a versão nova.
const V='trilha-v12', A=['./','index.html','questoes.js','questoes2.js','questoes3.js','questoes4.js','questoes5.js','jogo.js','jogo2.js','provas.js','expl.js','licoes1.js','licoes2.js','aulas.js','plano.js','manifest.json','icone-192.png','icone-180.png','icone-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('trilha-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin!==location.origin&&!/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
  e.respondWith(fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const c=x.clone();e.waitUntil(caches.open(V).then(k=>k.put(r,c)))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||(r.mode==='navigate'?caches.match('index.html'):Response.error()))))});
