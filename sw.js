// Opens the saved game straight away, even with no signal. The page itself checks for a newer build and puts it here.
const CACHE='flux-app',SHELL=['./','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-mask.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('/version.json')||u.searchParams.has('fresh'))return;
 e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true,ignoreVary:true})).then(r=>r||fetch(e.request)))});
