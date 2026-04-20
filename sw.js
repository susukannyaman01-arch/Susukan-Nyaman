// Service Worker Minimal untuk PWA Susukan Nyaman
const CACHE_NAME = 'susukan-nyaman-v1';

self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  // Biarkan browser melakukan fetch normal (network-first)
  event.respondWith(fetch(event.request));
});
