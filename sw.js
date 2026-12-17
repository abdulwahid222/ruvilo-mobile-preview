/* Keep this value aligned with BUILD_ID in index.html. */
const BUILD_ID = '2026-12-17.4';
const CACHE_PREFIX = 'ruvilo-';
const CACHE_NAME = `${CACHE_PREFIX}${BUILD_ID}`;
const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
  './icons/favicon-16.png'
];

async function networkFirst(request, fetchFn, cache, fallbackRequest, timeoutMs = 0, keepAlive) {
  const fetchResult = Promise.resolve().then(() => fetchFn(request)).then(async response => {
    if (response && response.ok && cache) {
      try { await cache.put(request, response.clone()); } catch { /* Keep the network response usable. */ }
    }
    return { response };
  }, error => ({ error }));
  if (keepAlive) keepAlive(fetchResult.then(() => undefined));
  let timer;
  const result = timeoutMs > 0
    ? await Promise.race([fetchResult, new Promise(resolve => { timer = setTimeout(() => resolve({ timedOut: true }), timeoutMs); })])
    : await fetchResult;
  if (!result.timedOut) {
    if (timer) clearTimeout(timer);
    if (!result.error) return result.response;
    const cached = cache ? await cache.match(request) : null;
    if (cached) return cached;
    const fallback = cache && fallbackRequest ? await cache.match(fallbackRequest) : null;
    if (fallback) return fallback;
    throw result.error;
  }
  const cached = cache ? await cache.match(request) : null;
  if (cached) return cached;
  const fallback = cache && fallbackRequest ? await cache.match(fallbackRequest) : null;
  if (fallback) return fallback;
  const lateResult = await fetchResult;
  if (lateResult.error) throw lateResult.error;
  return lateResult.response;
}

if (typeof self !== 'undefined' && self.addEventListener) {
  self.addEventListener('install', event => {
    event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(PRECACHE_URLS)));
  });

  self.addEventListener('activate', event => {
    event.waitUntil((async () => {
      const names = await caches.keys();
      await Promise.all(names.filter(name => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME).map(name => caches.delete(name)));
      await self.clients.claim();
    })());
  });

  self.addEventListener('message', event => {
    if (event.data?.type === 'ACTIVATE_UPDATE') self.skipWaiting();
  });

  self.addEventListener('fetch', event => {
    const request = event.request;
    if (request.method !== 'GET') return;
    const requestUrl = new URL(request.url);
    if (requestUrl.origin !== self.location.origin) return;

    const shellUrl = new URL('./index.html', self.registration.scope).href;
    const isNavigation = request.mode === 'navigate';
    const isIndex = requestUrl.href === shellUrl;
    if (isNavigation || isIndex) {
      let releaseNetworkLifetime;
      const networkLifetime = new Promise(resolve => { releaseNetworkLifetime = resolve; });
      event.waitUntil(networkLifetime);
      event.respondWith(caches.open(CACHE_NAME).then(cache =>
        networkFirst(request, fetch, cache, shellUrl, 4000, pending => pending.then(releaseNetworkLifetime, releaseNetworkLifetime)))
        .catch(error => { releaseNetworkLifetime(); throw error; }));
      return;
    }

    const precacheUrls = PRECACHE_URLS.map(url => new URL(url, self.registration.scope).href);
    if (precacheUrls.includes(requestUrl.href)) {
      event.respondWith(caches.open(CACHE_NAME).then(async cache => {
        const cached = await cache.match(request);
        if (cached) return cached;
        return networkFirst(request, fetch, cache);
      }));
    }
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { BUILD_ID, CACHE_NAME, PRECACHE_URLS, networkFirst };
}
