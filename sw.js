const C='beo-8e3ef8ea06',F=["./","./assets/index-D6Pr86Pu.js","./assets/web-Bj1D4T9D.js","./assets/web-DGKZWQ6K.js","./assets/web-DMdaI3ey.js","./assets/web-DiaEoXtW.js","./assets/web-Zx5l8dlN.js","./assets/index-COGZ6fyL.css","./assets/lexend-extra-wght-normal-DrNgVLVx.woff2","./assets/lexend-latin-ext-wght-normal-DdlwwmGo.woff2","./assets/lexend-latin-wght-normal-B35vnwOg.woff2","./assets/lexend-vietnamese-wght-normal-ctFJcs6U.woff2","./apple-touch-icon.png","./icon-192.png","./icon-512.png","./icon-maskable.png","./manifest.webmanifest","./privacy.html"]
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())))
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('beo-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())))
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return
if(r.mode==='navigate'&&!r.url.includes('privacy'))return e.respondWith(fetch(r).catch(()=>caches.match('./',{ignoreVary:true})))
e.respondWith(caches.match(r,{ignoreVary:true}).then(x=>x||fetch(r)))})
