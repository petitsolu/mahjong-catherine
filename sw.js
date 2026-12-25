// Jeu disponible sans connexion. À chaque mise à jour du jeu, changer le numéro.
const C='mahjong-3',F=['./','index.html','moteur.js','photos.js','sons.js','manifest.webmanifest','texte-600.woff2','texte-800.woff2','logo.webp','coucou.webp','ballons.webp','cheveux.webp','regard.webp','fenetre.webp','classique.webp','mer.webp','jardin.webp','gourmand.webp','animaux.webp','noel.webp','souvenirs.webp','photo-1.webp','photo-2.webp','photo-3.webp','photo-4.webp','photo-5.webp','icone-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.indexOf('mahjong-')===0).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.open(C).then(c=>c.match(r,{ignoreSearch:true}).then(x=>x||fetch(r).catch(()=>r.mode==='navigate'?c.match('index.html'):Response.error()))))});
