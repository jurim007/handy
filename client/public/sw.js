// Change this name when offline.html or the icon changes, so phones save the new files
const CACHE = 'handy-offline-v1';
const OFFLINE_PAGE = '/offline.html';

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE).then((cache) => cache.addAll([OFFLINE_PAGE, '/icons/icon-192.png'])),
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((names) =>
                Promise.all(names.filter((name) => name !== CACHE).map((name) => caches.delete(name))),
            ),
    );
});

// Pages always come from the internet, so users never see an old version.
// The saved files are only used when there is no connection.
self.addEventListener('fetch', (event) => {
    const { request } = event;

    if (request.mode === 'navigate') {
        event.respondWith(fetch(request).catch(() => caches.match(OFFLINE_PAGE)));
    } else if (new URL(request.url).pathname === '/icons/icon-192.png') {
        event.respondWith(fetch(request).catch(() => caches.match(request)));
    }
});
