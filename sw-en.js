/* الشبكة أولا ليصل التحديث فورا، والنسخة المحفوظة عند انقطاع الإنترنت أو بطئه */
const C='eng-v9',F=['./','index.html','style.css','native.js','data.js','data-more.js','teach.js','smart.js','more.js','texts.js','art.js','life.js','app.js','ads.js','manifest-en.json','icon-en-192.png','icon-en-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('eng-')&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith((async()=>{
  const c=await caches.open(C),old=await c.match(e.request);
  const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
  if(!old)return net;
  net.catch(()=>{});
  return Promise.race([net.catch(()=>old),new Promise(r=>setTimeout(()=>r(old),2500))]);
 })());
});
