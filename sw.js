const C="domingos-v10",F="domingos-figurinhas-2";
const BASE=["./","manifest.json","icone2-192.png","icone2-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==F).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin||new URL(e.request.url).pathname.startsWith("/api/"))return;
/* figurinha nao muda: vem da copia guardada */
if(new URL(e.request.url).pathname.startsWith("/fig/")){e.respondWith(caches.open(F).then(c=>c.match(e.request).then(g=>g||fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}))));return}
e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
/* Notificações push (prontas para o futuro) */
self.addEventListener("push",e=>{let d={};try{d=e.data?e.data.json():{}}catch(_){d={title:"Nossos Domingos",body:e.data?e.data.text():""}}
e.waitUntil(self.registration.showNotification(d.title||"Nossos Domingos",{body:d.body||"",icon:"icone2-192.png",badge:"icone2-192.png",data:{url:d.url||"./"}}))});
self.addEventListener("notificationclick",e=>{e.notification.close();const u=(e.notification.data&&e.notification.data.url)||"./";
e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>{for(const c of l){if("focus" in c)return c.focus()}return clients.openWindow(u)}))});
