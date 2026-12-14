importScripts('./version.js')
const cachePrefix='DTR-ui:'+self.registration.scope+':'
const cacheName=cachePrefix+globalThis.DTR_VERSION
const core=['/','/index.html','/app.js','/version.js','/guide.js','/engine.js','/link.js','/vault.js','/cars.js','/i18n.js','/icons.js','/plots.js','/score.js','/setup.js','/shifts.js','/theme.css','/tracks.js','/wordmark.svg','/logo.svg','/manifest.webmanifest','/icon-192.png','/icon-512.png','/fonts/rajdhani.woff2','/fonts/barlow.woff2','/fonts/barlow-condensed.woff2'].map(p=>new URL('.'+p,self.registration.scope).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(core.map(url=>new Request(url,{cache:"reload"})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const n of await caches.keys())if(n.startsWith(cachePrefix)&&n!==cacheName)await caches.delete(n)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url)
 url.search='';url.hash=''
 if(e.request.method!=='GET'||url.origin!==location.origin||!core.includes(url.href))return
 e.respondWith(caches.open(cacheName).then(async c=>(await c.match(url.href))||fetch(e.request)))
})
