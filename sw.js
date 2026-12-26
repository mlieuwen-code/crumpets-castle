// keeps the whole game on the device so it works with no internet
const V='castle-6',F=['./','index.html','manifest.webmanifest','londrina-400.woff2','londrina-900.woff2','andika-400.woff2','andika-700.woff2','icon-192.png','icon-512.png','icon-180.png','voice-1.json','voice-2.json','voice-3.json','voice-4.json','voice-5.json','voice-s1.json','voice-s2.json','voice-s3.json','voice-s4.json','voice-s5.json','voice-letters.json'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('castle-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const page=e.request.mode==='navigate';
  e.respondWith(page?fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put('./',c))}return r}).catch(()=>caches.match('./')):caches.match(e.request).then(r=>r||fetch(e.request)))});
