// Arshad: Version badal kar v5 kar diya hai taaki browser naya update uthaye
const cacheName = 'apna-store-v12';

const assets = [
  '/',
  'index.html',
  'style.css',
  'script.js',
  'manifest.json',
  'photos/qr_code.jpeg',
  'photos/icon.png',
  'photos/vivek.jpeg'
];

// 1. Install Event: Saari files ko save karna
self.addEventListener('install', e => {
  self.skipWaiting(); // Professional Trick: Purane worker ko turant hatao
  e.waitUntil(
    caches.open(cacheName).then(cache => {
      console.log('Arshad: Files cache ho rahi hain');
      return cache.addAll(assets);
    })
  );
});

// 2. Activate Event: Purana kachra (Cache) saaf karna
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(names => {
      return Promise.all(
        names.map(cache => {
          if (cache !== cacheName) {
            console.log('Arshad: Purana cache delete ho gaya');
            return caches.delete(cache);
          }
        })
      );
    })
  );
  return self.clients.claim(); // App ko turant naye version par le jao
});

// 3. Fetch Event: Pehle Network se check karo, phir cache se
self.addEventListener('fetch', e => {
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const clone = res.clone();
        caches.open(cacheName).then(cache => cache.put(e.request, clone));
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});