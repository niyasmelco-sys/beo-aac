const C='beo-8d7869226e',F=["./","./assets/index-Do-hfWmk.js","./assets/web-Bu_Y1E4K.js","./assets/web-DRrjbt7D.js","./assets/web-D_He42lN.js","./assets/web-DpNO2gOQ.js","./assets/web-uak5E7JO.js","./assets/index-COGZ6fyL.css","./assets/lexend-extra-wght-normal-DrNgVLVx.woff2","./assets/lexend-latin-ext-wght-normal-DdlwwmGo.woff2","./assets/lexend-latin-wght-normal-B35vnwOg.woff2","./assets/lexend-vietnamese-wght-normal-ctFJcs6U.woff2","./apple-touch-icon.png","./icon-192.png","./icon-512.png","./icon-maskable.png","./manifest.webmanifest","./privacy.html"]
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())))
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('beo-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())))
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return
if(r.mode==='navigate'&&!r.url.includes('privacy'))return e.respondWith(fetch(r).catch(()=>caches.match('./',{ignoreVary:true})))
e.respondWith(caches.match(r,{ignoreVary:true}).then(x=>x||fetch(r)))})
