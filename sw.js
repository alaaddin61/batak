// Oyun /kiraathane/ adresine taşındı: eski kopya silinir, bu adresin çevrimdışı kaydı kalkar.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.delete('batak-2').then(() => self.registration.unregister())));
