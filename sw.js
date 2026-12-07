const CACHE_NAME = 'lmbrly-shell-v3';
const APP_SHELL = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './supabase-config.js',
  './vendor/supabase.min.js',
  './manifest.webmanifest',
  './brand/brand-ui.css',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './docs/brand-tokens.css',
  './brand/svg/lmbrly-favicon.svg',
  './brand/svg/lmbrly-horizontal.svg',
  './brand/svg/lmbrly-horizontal-monochrome.svg',
  './brand/svg/lmbrly-horizontal-tagline.svg',
  './brand/svg/lmbrly-horizontal-primary.svg',
  './brand/svg/lmbrly-horizontal-dark-transparent.svg',
  './brand/svg/lmbrly-horizontal-reversed.svg',
  './brand/svg/lmbrly-icon-dark.svg',
  './brand/svg/lmbrly-icon-light.svg',
  './brand/png/app-icons/lmbrly-icon-180.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => (key.startsWith('benchpilot-shell-') || key.startsWith('lmbrly-shell-')) && key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(caches.match('./index.html').then(cached => cached || fetch(request)));
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request).then(response => {
        if (response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
