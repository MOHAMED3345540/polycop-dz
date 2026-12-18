/* =====================================================================
   Irtaqi — Service Worker (تطبيق PWA يعمل بدون إنترنت)
   ---------------------------------------------------------------------
   الاستراتيجيات:
   - ملفات التطبيق الأساسية: تُخزَّن عند التثبيت (precache).
   - صفحات التنقل: الشبكة أولاً (مع مهلة قصيرة) ثم النسخة المخزنة.
   - ملفات الموقع نفسه: stale-while-revalidate (سريع + يتحدّث في الخلفية).
   - الخطوط ومكتبات CDN: cache-first (تُحمَّل مرة واحدة ثم تعمل بدون إنترنت).
   - طلبات Gemini API: الشبكة فقط — لا تُخزَّن أبداً.
   مهم: غيّر VERSION عند كل نشر جديد حتى يحصل المستخدمون على التحديث.
   ===================================================================== */

const APPV = '4.30.0';
const VERSION = `pdz-v${APPV}`;
const SHELL_CACHE = `${VERSION}-shell`;
const RUNTIME_CACHE = `${VERSION}-runtime`;
const REMIND_CACHE = 'irtaqi-remind'; // حالة التذكير اليومي (تكتبها الصفحة)
/* محتوى الدروس والبيانات (JSON) ومكتبة PDF: لا تُنزَّل مسبقاً؛ تُحفظ عند أول استعمال
   أو عند تنزيلها يدوياً من الإعدادات، وتبقى بين الإصدارات (تتحدّث في الخلفية). */
const CONTENT_CACHE = 'irtaqi-content-v1';
const CDN_CACHE = 'pdz-cdn-v1'; // يبقى بين الإصدارات لأن محتوى CDN ثابت

const SHELL = [
  './',
  './index.html',
  './manifest.json',
  // شيفرة الأكاديميات (تُحمَّل في الصفحة عند الطلب فقط، وتُخزَّن هنا ليعمل كل قسم دون إنترنت)
  `./mod-quran.js?v=${APPV}`,
  `./mod-sira.js?v=${APPV}`,
  `./mod-read.js?v=${APPV}`,
  `./mod-lang.js?v=${APPV}`,
  `./mod-nahw.js?v=${APPV}`,
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png'
];

const CDN_HOSTS = [
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  'cdn.jsdelivr.net',
  'unpkg.com',
  'cdnjs.cloudflare.com'
];

const NEVER_CACHE_HOSTS = ['generativelanguage.googleapis.com'];

/* ---------- التثبيت ---------- */
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) => cache.addAll(SHELL))
  );
});

/* ---------- التفعيل: حذف الكاش القديم ---------- */
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((k) => k !== SHELL_CACHE && k !== RUNTIME_CACHE && k !== CDN_CACHE && k !== REMIND_CACHE && k !== CONTENT_CACHE && !k.startsWith('pdzq-'))
        .map((k) => caches.delete(k))
    );
    await self.clients.claim();
  })());
});

/* ---------- رسالة من الصفحة: تفعيل النسخة الجديدة فوراً ---------- */
self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

/* ---------- اعتراض الطلبات ---------- */
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (NEVER_CACHE_HOSTS.includes(url.hostname)) return; // الذكاء الاصطناعي: شبكة فقط

  // 1) التنقل بين الصفحات
  if (req.mode === 'navigate') {
    event.respondWith(networkFirst(req));
    return;
  }

  // 2) الخطوط والمكتبات الخارجية
  if (CDN_HOSTS.includes(url.hostname)) {
    event.respondWith(cacheFirst(req, CDN_CACHE));
    return;
  }

  // 3) ملفات الموقع نفسه
  if (url.origin === self.location.origin) {
    const content = /\.json$/.test(url.pathname) && !url.pathname.endsWith('manifest.json') || /pdf(\.worker)?\.min\.js$/.test(url.pathname);
    event.respondWith(staleWhileRevalidate(req, content ? CONTENT_CACHE : RUNTIME_CACHE));
  }
});

async function networkFirst(req) {
  const cache = await caches.open(SHELL_CACHE);
  try {
    const res = await promiseTimeout(fetch(req), 3500);
    if (res && res.ok) cache.put('./index.html', res.clone());
    return res;
  } catch (e) {
    return (await cache.match('./index.html')) ||
           (await cache.match('./')) ||
           new Response('<h1 dir="rtl">لا يوجد اتصال بالإنترنت</h1>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }
}

async function cacheFirst(req, cacheName) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(req);
  if (hit) return hit;
  try {
    const res = await fetch(req);
    if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
    return res;
  } catch (e) {
    return new Response('', { status: 504 });
  }
}

async function staleWhileRevalidate(req, cacheName = RUNTIME_CACHE) {
  const cache = await caches.open(cacheName);
  const hit = (await cache.match(req)) || (await caches.match(req));
  const network = fetch(req)
    .then((res) => { if (res && res.ok) cache.put(req, res.clone()); return res; })
    .catch(() => null);
  return hit || (await network) || new Response('', { status: 504 });
}

function promiseTimeout(p, ms) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('timeout')), ms);
    p.then((v) => { clearTimeout(t); resolve(v); }, (e) => { clearTimeout(t); reject(e); });
  });
}


/* ---------- 🔔 التذكير اليومي في الخلفية (Periodic Background Sync — Android/Chrome) ---------- */
async function remindCheck() {
  const cache = await caches.open(REMIND_CACHE);
  const r = await cache.match('./__remind.json'); if (!r) return;
  const d = await r.json(); if (!d.on || d.push) return; // مع خادم الإشعارات: هو من يرسل في الوقت المحدد
  const now = new Date(), pad = (n) => String(n).padStart(2, '0');
  const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const [h, m] = String(d.time || '20:00').split(':').map(Number);
  if (now.getHours() * 60 + now.getMinutes() < h * 60 + m) return;
  const s = await cache.match('./__sent.json'); const sent = s ? (await s.json()).day : '';
  if (sent === today || d.last === today) return;
  // إذا كُتبت الحالة اليوم نعرف ما المعلّق بدقّة، وإلا نرسل رسالة عامة
  const fresh = d.day === today;
  if (fresh && !d.pending) return;
  await self.registration.showNotification(d.title || 'ارتقِ', {
    body: fresh ? d.body : d.generic, icon: 'icon-192.png', badge: 'icon-192.png', tag: 'irtaqi-daily', renotify: true,
    data: { url: d.url || './#/home' }
  });
  await cache.put('./__sent.json', new Response(JSON.stringify({ day: today })));
}
self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'irtaqi-daily') event.waitUntil(remindCheck().catch(() => {}));
});

/* ---------- الضغط على الإشعار: افتح التطبيق على الصفحة المناسبة ---------- */
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = new URL(event.notification.data?.url || './#/home', self.registration.scope).href;
  event.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const w of wins) {
      if (w.url.startsWith(self.registration.scope)) { await w.focus(); try { await w.navigate(target); } catch {} return; }
    }
    await self.clients.openWindow(target);
  })());
});

/* ---------- 🔔 إشعار من الخادم (يصل حتى والتطبيق مغلق) ----------
   الخادم يرسل إشعاراً فارغاً في الوقت المحدد؛ نعرض النص من آخر حالة كتبها التطبيق */
self.addEventListener('push', (event) => {
  event.waitUntil((async () => {
    let d = {};
    try { const r = await (await caches.open(REMIND_CACHE)).match('./__remind.json'); if (r) d = await r.json(); } catch (e) {}
    const now = new Date(), pad = (n) => String(n).padStart(2, '0');
    const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    const ar = !/^Irtaqi/.test(d.title || '');
    const fresh = d.day === today;
    const body = fresh && d.pending ? d.body
      : fresh ? (ar ? 'أتممت مهام اليوم — بارك الله فيك 🤍 مراجعة خفيفة تثبّت حفظك.' : 'Tout est fait aujourd’hui 🤍')
      : (d.generic || 'وِردك ومراجعة كلماتك في انتظارك 🌿');
    await self.registration.showNotification(d.title || 'ارتقِ · تذكيرك اليومي', {
      body, icon: 'icon-192.png', badge: 'icon-192.png', tag: 'irtaqi-daily', renotify: true,
      lang: ar ? 'ar' : 'fr', dir: ar ? 'rtl' : 'ltr', data: { url: d.url || './#/home' }
    });
    try { await (await caches.open(REMIND_CACHE)).put('./__sent.json', new Response(JSON.stringify({ day: today }))); } catch (e) {}
  })());
});
