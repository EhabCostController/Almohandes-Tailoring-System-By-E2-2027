const V='tailor-v3', ASSETS=["./", "./index.html", "./logo.png", "./assets/app.css", "./assets/cairo-arabic-wght-normal.woff2", "./assets/cairo-latin-wght-normal.woff2", "./assets/firebase-app.js", "./assets/firebase-database.js", "./assets/html2canvas.min.js", "./assets/lucide.min.js", "./assets/xlsx.full.min.js", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-512.png", "./manifest.json"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// النت أولاً (لوصول التحديثات)، والنسخة المحفوظة عند انقطاعه أو بطئه
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
const net=fetch(q.url,{cache:'no-cache'}).then(async r=>{if(r.ok)await(await caches.open(V)).put(q,r.clone());return r});
e.waitUntil(net.catch(()=>{}));
e.respondWith((async()=>{const c=await caches.match(q,{ignoreSearch:true})||(q.mode==='navigate'?await caches.match('./index.html'):undefined);
if(!c)return net;
return Promise.race([net.then(r=>r.ok?r:c),new Promise(ok=>setTimeout(()=>ok(c),3000))]).catch(()=>c)})())});
