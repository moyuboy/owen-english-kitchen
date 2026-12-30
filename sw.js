/* Owen英语私厨 — 离线缓存 Service Worker
 * 原生普通脚本（非 ES 模块）。
 * 预缓存地址全部相对于 sw.js 自身解析，部署在任意子目录均可使用。
 */
'use strict';

var CACHE_PREFIX = 'Owen英语私厨-' + self.registration.scope + '-';
var PREVIOUS_PREFIX = 'tianpule-shi-english-' + self.registration.scope + '-';
/* build.py 会把唯一占位符替换为基于内容哈希的 shell-<hash>。 */
var CACHE_NAME = CACHE_PREFIX + 'shell-2d2742c48df0dd81';

var PRECACHE_PATHS = [
  './index.html',
  './style.css',
  './food.js',
  './sales.js',
  './daily.js',
  './reporting.js',
  './owen.js',
  './voice.js',
  './store.js',
  './cards.js',
  './backup-sync.js',
  './app.js',
  './pasture.webp',
  './owen.webp',
  './owen-formal.webp',
  './owen-sport.webp',
  './icon.png',
  './manifest.webmanifest'
];

function toAbsolute(path) {
  return new URL(path, self.location.href).href;
}

var PRECACHE_URLS = PRECACHE_PATHS.map(toAbsolute);
var INDEX_URL = toAbsolute('./index.html');
var SCOPE_URL = new URL(self.registration.scope);
var SCOPE_PATH = SCOPE_URL.pathname;
var SCOPE_PATH_NO_SLASH = SCOPE_PATH.length > 1 ? SCOPE_PATH.replace(/\/$/, '') : SCOPE_PATH;

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(PRECACHE_URLS.map(function(url) { return new Request(url,{cache:'reload'}); }));
    }).then(function () {
      if (typeof self.skipWaiting === 'function') return self.skipWaiting();
      return undefined;
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        /* 只清理本应用命名空间下的旧缓存，其他应用缓存保持不动。 */
        if ((key.startsWith(CACHE_PREFIX) || key.startsWith(PREVIOUS_PREFIX)) && key !== CACHE_NAME) {
          return caches.delete(key);
        }
        return undefined;
      }));
    }).then(function () {
      if (self.clients && typeof self.clients.claim === 'function') {
        return self.clients.claim();
      }
      return undefined;
    })
  );
});

function isInScope(requestUrl) {
  if (!requestUrl || requestUrl.origin !== SCOPE_URL.origin) return false;
  if (SCOPE_PATH === '/') return true;
  var path = requestUrl.pathname;
  return path === SCOPE_PATH ||
    path === SCOPE_PATH_NO_SLASH ||
    path.indexOf(SCOPE_PATH) === 0;
}

function isPrecachedAsset(requestUrl) {
  return PRECACHE_URLS.indexOf(requestUrl.href) !== -1;
}

function cachedIndexFallback() {
  return caches.open(CACHE_NAME).then(function (cache) {
    return cache.match(INDEX_URL);
  }).then(function (cached) {
    return cached || Response.error();
  });
}

/* 页面和脚本来自同一版本。缓存缺项才回源，不重复请求 HTML。 */
function handleNavigation(request) {
  return cachedIndexFallback().then(function(response) {
    return response.ok ? response : fetch(request);
  });
}

/* 预缓存清单内的静态资源：缓存优先，缓存缺失时才回源。 */
function handleAsset(request) {
  return caches.open(CACHE_NAME).then(function (cache) {
    return cache.match(request).then(function (cached) {
      return cached || fetch(request);
    });
  });
}

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (!request || request.method !== 'GET') return;

  var requestUrl;
  try {
    requestUrl = new URL(request.url);
  } catch (err) {
    return;
  }

  if (!isInScope(requestUrl)) return;

  if (request.mode === 'navigate' && (requestUrl.pathname === SCOPE_PATH ||
      requestUrl.pathname === SCOPE_PATH_NO_SLASH || requestUrl.pathname === new URL(INDEX_URL).pathname)) {
    event.respondWith(handleNavigation(request));
    return;
  }

  /* 不在清单中的资源（包括外部字体、接口、统计脚本等）不拦截，交给浏览器默认处理。 */
  if (!isPrecachedAsset(requestUrl)) return;
  event.respondWith(handleAsset(request));
});
