// الشبكة أولاً، ثم النسخة المحفوظة
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||!e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open("tebras").then(x=>x.put(e.request,c));return r;}).catch(()=>caches.match(e.request)));
});
