// Service Worker for KwaraWatch - Offline Support

const CACHE_NAME = 'kwarawatch-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/css/styles.css',
  '/js/app.js',
  '/js/components/offline-indicator.js',
  '/js/components/header.js',
  '/js/modules/storage-manager.js',
  '/js/modules/form-handler.js',
  '/js/modules/whatsapp-sender.js',
  '/js/components/whatsapp-chat.js',
  '/js/modules/dashboard-data.js',
  '/js/views/home-view.js',
  '/js/views/queue-view.js',
  '/js/views/whatsapp-view.js',
  '/js/views/dashboard-view.js',
  '/assets/icons/icon.svg'
];

// Install event - cache assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

// Fetch event - serve cached content when offline
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Return cached version or fetch from network
        return response || fetch(event.request);
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});