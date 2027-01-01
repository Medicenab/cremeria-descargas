// Service worker mínimo: permite instalar el panel como app. No guarda nada en caché (siempre datos y versión al día).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
