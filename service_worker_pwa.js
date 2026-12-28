// Service Worker sederhana agar aplikasi memenuhi syarat instalasi PWA & PWABuilder
self.addEventListener('install', (event) => {
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        fetch(event.request).catch(() => new Response('Sedang offline. Periksa koneksi internet Anda.'))
    );
});