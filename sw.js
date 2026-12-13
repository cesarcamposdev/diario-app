// guarda o app no celular para abrir sem internet; mude o número ao atualizar
const CACHE="diario-v1";
const ARQUIVOS=["./","index.html","pdf-lib.min.js","manifest.webmanifest","icone-192.png","icone-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARQUIVOS))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("diario-")&&k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener("fetch",e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
