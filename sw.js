// サービスワーカー: 電波がないときのために、ファイルをスマホの中に取っておく。
// ふだんは新しいものを取りに行き、3秒待っても来なければ取っておいたものを使う。
const CACHE = 'study-map', FONTS = 'study-map-fonts';
const FILES = ['./', 'app.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/apple-touch-icon.png',
  ...['roadmap', 'quiz-html', 'quiz-js', 'quiz-tools', 'quiz-ts', 'quiz-react', 'quiz-next', 'quiz-web', 'quiz-api', 'quiz-db', 'quiz-sec', 'quiz-ops', ...['new','js','tools','ts','react','next','web','api','db','sec','ops'].map(n => 'quiz2-' + n),
    'words', ...['start','html','js','tools','ts','react','next','web','api','db','sec','ops','career','more'].map(n => 'lesson-' + n)].map(f => `data/${f}.js`)];

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.origin === location.origin) e.respondWith(fresh(e));
  else if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) e.respondWith(font(e.request));
});
async function fresh(e) {
  const c = await caches.open(CACHE), key = e.request.mode === 'navigate' ? './' : e.request;
  const net = fetch(e.request, {cache: 'no-cache'}).then(async r => { if (r.ok) await c.put(key, r.clone()); return r; });
  e.waitUntil(net.catch(() => {}));
  const old = await c.match(key, {ignoreSearch: true});
  if (!old) return net;
  return Promise.race([net.then(r => r.ok ? r : old, () => old), new Promise(r => setTimeout(r, 3000, old))]);
}
async function font(req) {
  const c = await caches.open(FONTS), old = await c.match(req);
  if (old) return old;
  const r = await fetch(req); c.put(req, r.clone()); return r;
}
