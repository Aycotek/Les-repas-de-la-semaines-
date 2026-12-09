/* Cache de l'application uniquement. Les réglages et repas restent dans le stockage du navigateur. */
const PREFIX="repas-"+encodeURIComponent(self.registration.scope)+"-";
const CACHE=PREFIX+"v51-budget-paquets-entiers";
const FICHIERS=["./","index.html","styles.css","app.js","equilibre.js","aujourdhui.js","allergenes.js","illustrations.js","dessins.js","manifest.webmanifest","data/references.js","data/ingredients.js","data/conditionnements.js","data/recipes-hiver.js","data/recipes-printemps.js","data/recipes-ete.js","data/recipes-automne.js","data/recipes-toute-annee.js"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FICHIERS.map(f=>fetch(f,{cache:"reload"}).then(r=>{if(!r.ok)throw new Error(f);return c.put(f,r);})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX) && k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
 const url=new URL(e.request.url);
 const autorises=FICHIERS.map(p=>new URL(p,self.registration.scope).href);
 if(e.request.method!=="GET" || !(autorises.includes(url.href)||(url.origin===self.location.origin && ["assets/dessins/","assets/gen/","assets/photos/"].some(dir=>url.pathname.startsWith(new URL(dir,self.registration.scope).pathname)) && /\.(?:webp|jpg|png)$/.test(url.pathname))))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}return r;}).catch(()=>caches.match(e.request)));
});
