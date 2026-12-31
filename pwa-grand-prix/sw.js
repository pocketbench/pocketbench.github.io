// Service worker: modello unico per tutti i giochi, tools/admin-app/build.js lo scrive in dist/<id>/sw.js
// sostituendo prefisso, versione ed elenco dei file da tenere in cache.
// Il dominio è condiviso con gli altri giochi: si cancellano solo le cache di questo gioco (prefisso).
const PREFIX = 'grand-prix-';
const CACHE = `${PREFIX}88fea15c7d`;
const ASSETS = ["./","./css/main.css","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./icons/icon.svg","./index.html","./js/main.js","./manifest.webmanifest","./vetrina/abitacolo.png","./vetrina/dall-alto.jpg","./vetrina/inclinata.jpg","./vetrina/index.html","./vetrina/inseguimento-alto.jpg","./vetrina/inseguimento.jpg","./vetrina/vetrina.css","./vetrina/vetrina.js"];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(caches.match(event.request).then((hit) => hit ?? fetch(event.request)));
});
