const CACHE="mercury-dily-v36";
const ASSETS=["./","index.html","motory.html","engine.html","diagnostika.html","encyklopedie.html","vrtule.html","zakazky.html","lode.html","prehled.html","poznamky.html","prirucky.html","tech.js","servis.html","app.js","roky.js","naplne.js","servisdily.js","testy.js","fotky.js","sync.js","asistent.js","hledani.js","data.json?v=8","manifest.json","icon.svg","ikona-mercury.png","ikona-180.png","ikona-192.png","ikona-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)));self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return;
  const save=resp=>{if(resp.ok){const cp=resp.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));}return resp;};
  if(/\.(png|jpg|svg)$/.test(u.pathname)||u.pathname.endsWith("data.json")){
    e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(save)));
  }else{
    e.respondWith(fetch(e.request,{cache:"no-cache"}).then(save).catch(()=>caches.match(e.request,{ignoreSearch:true})));
  }
});
