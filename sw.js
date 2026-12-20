self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r.url,{cache:"no-store"}).then(res=>{
    if(res.ok){const c=res.clone();caches.open("gw").then(x=>x.put(r.url,c));}
    return res;
  }).catch(()=>caches.match(r.url)));
});
