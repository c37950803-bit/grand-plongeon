// Keeps a copy of the game, so it opens without internet. With internet, players always get the newest files.
const CACHE = 'grand-plongeon-v5';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'css/fonts.css', 'css/style.css', 'js/fr.js', 'js/lang.js', 'js/levels.js', 'js/extra-robiko.js', 'js/extra-cd.js', 'js/extra-bip.js', 'js/extra-manuel.js', 'js/extra-bip-code.js', 'js/bip-runner.js', 'js/order.js', 'js/runner.js', 'js/art.js', 'js/install.js', 'js/count.js', 'js/app.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-apple.png',
  'fonts/el-messiri-arabic.woff2', 'fonts/jetbrains-mono-latin-ext.woff2', 'fonts/jetbrains-mono-latin.woff2', 'fonts/lilita-one-latin-ext.woff2',
  'fonts/lilita-one-latin.woff2', 'fonts/nunito-sans-latin-ext.woff2', 'fonts/nunito-sans-latin.woff2',
  'project/index.html', 'project/guide.html', 'project/guide.js', 'project/main.js', 'project/data.js', 'project/page.js', 'project/style.css', 'project/fish.json'];
addEventListener('install', e => {
  skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
});
addEventListener('activate', e => e.waitUntil((async () => {
  await clients.claim();
  // Remove copies of files that are no longer part of the game.
  const c = await caches.open(CACHE), keep = FILES.map(f => new URL(f, location).href);
  for (const r of await c.keys()) if (!keep.includes(r.url)) await c.delete(r);
})()));
addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  // The Android app, its version number and the private numbers page are never copied.
  if (e.request.method !== 'GET' || u.origin !== location.origin || /\/(app|stats)\//.test(u.pathname)) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try {
      const r = await fetch(e.request, { cache: 'no-cache' });
      if (r.ok && !u.search) e.waitUntil(c.put(e.request, r.clone()));
      return r;
    } catch (err) {
      const old = await c.match(e.request, { ignoreSearch: true });
      if (old) return old;
      throw err;
    }
  })());
});
