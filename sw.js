// Service worker of Despeses (generated at build time from web/sw-template.js; do not edit dist/sw.js).
// Everything the app needs is cached on install, so it opens and works with no connection. The data itself
// never goes through here: it lives in the browser's IndexedDB.
const CACHE = 'despeses-13fe1e7bff98'
const ASSETS = [
  "./",
  "./assets/index-BbxSZlKq.css",
  "./assets/index-CmM2TfkP.js",
  "./assets/manrope-DIRNzeTG.ttf",
  "./favicon.svg",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./manifest.webmanifest"
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('despeses-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return
  // Page loads always get the cached app shell (the app has a single page).
  if (req.mode === 'navigate') {
    event.respondWith(caches.match('./', { cacheName: CACHE, ignoreVary: true }).then((hit) => hit || fetch(req)))
    return
  }
  event.respondWith(caches.match(req, { cacheName: CACHE, ignoreSearch: true, ignoreVary: true }).then((hit) => hit || fetch(req)))
})
