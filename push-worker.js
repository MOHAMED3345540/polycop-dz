/* =====================================================================
   ارتقِ · Irtaqi — خادم الإشعارات اليومية (Cloudflare Worker مجاني)
   ---------------------------------------------------------------------
   - يحفظ اشتراك كل مستخدم (عنوان الإشعار + وقت التذكير) في قاعدة D1.
   - كل دقيقة (Cron) يرسل إشعاراً فارغاً لمن حان وقته، فيستيقظ تطبيق
     المستخدم ويعرض وِرده وكلماته من بياناته المحلية — حتى والتطبيق مغلق.
   - لا يخزّن أي بيانات شخصية: فقط عنوان الإشعار والوقت.
   - مفاتيح VAPID تُولَّد تلقائياً عند أول تشغيل وتُحفظ في القاعدة.
   الإعداد (مرة واحدة): اربط قاعدة D1 باسم المتغير DB، وأضف Cron: * * * * *
   ===================================================================== */

const SUBJECT = 'https://mohamed3345540.github.io/polycop-dz/';
const PUSH_HOSTS = [/(^|\.)fcm\.googleapis\.com$/, /(^|\.)push\.services\.mozilla\.com$/, /(^|\.)push\.apple\.com$/, /(^|\.)notify\.windows\.com$/, /(^|\.)push\.api\.chromecast\.com$/];
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' };

const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json', ...CORS } });
const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const enc = new TextEncoder();

let ready = false;
async function ensure(env) {
  if (ready) return;
  await env.DB.batch([
    env.DB.prepare('CREATE TABLE IF NOT EXISTS subs (endpoint TEXT PRIMARY KEY, minute INTEGER NOT NULL, sent INTEGER NOT NULL DEFAULT 0, upd INTEGER NOT NULL)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS subs_minute ON subs(minute)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT NOT NULL)')
  ]);
  ready = true;
}

/* مفاتيح VAPID: تُنشأ مرة واحدة وتبقى ثابتة */
let keys = null;
async function vapid(env) {
  if (keys) return keys;
  await ensure(env);
  const row = await env.DB.prepare('SELECT v FROM kv WHERE k = ?').bind('vapid').first();
  let jwk;
  if (row) jwk = JSON.parse(row.v);
  else {
    const kp = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
    jwk = await crypto.subtle.exportKey('jwk', kp.privateKey);
    await env.DB.prepare('INSERT OR IGNORE INTO kv (k, v) VALUES (?, ?)').bind('vapid', JSON.stringify(jwk)).run();
    const again = await env.DB.prepare('SELECT v FROM kv WHERE k = ?').bind('vapid').first(); // في حال سبقنا طلب آخر
    jwk = JSON.parse(again.v);
  }
  const priv = await crypto.subtle.importKey('jwk', jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const pub = await crypto.subtle.importKey('jwk', { kty: 'EC', crv: 'P-256', x: jwk.x, y: jwk.y, ext: true }, { name: 'ECDSA', namedCurve: 'P-256' }, true, ['verify']);
  keys = { priv, pubRaw: b64u(await crypto.subtle.exportKey('raw', pub)) };
  return keys;
}

async function jwt(aud, priv) {
  const h = b64u(enc.encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
  const p = b64u(enc.encode(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 3500, sub: SUBJECT })));
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, priv, enc.encode(`${h}.${p}`));
  return `${h}.${p}.${b64u(sig)}`;
}

/* إشعار بدون محتوى: لا يحتاج تشفيراً، والتطبيق يعرض النص من بياناته المحلية */
async function sendPush(endpoint, k) {
  const u = new URL(endpoint);
  const token = await jwt(`${u.protocol}//${u.host}`, k.priv);
  return fetch(endpoint, { method: 'POST', headers: { TTL: '3600', Urgency: 'high', Authorization: `vapid t=${token}, k=${k.pubRaw}`, 'Content-Length': '0' } });
}

function validEndpoint(ep) {
  try { const u = new URL(ep); return u.protocol === 'https:' && ep.length < 1000 && PUSH_HOSTS.some((r) => r.test(u.hostname)); } catch (e) { return false; }
}

async function runDue(env, now = Date.now()) {
  await ensure(env);
  const k = await vapid(env);
  const m = Math.floor(now / 60000) % 1440;
  // الدقيقة الحالية وثلاث قبلها (في حال تأخّر الـ Cron) — ومرة واحدة كل ~20 ساعة لكل مشترك
  const mins = [0, 1, 2, 3].map((d) => (m - d + 1440) % 1440);
  const { results } = await env.DB.prepare('SELECT endpoint FROM subs WHERE minute IN (?, ?, ?, ?) AND sent < ? LIMIT 500').bind(...mins, now - 20 * 3600 * 1000).all();
  let ok = 0, gone = 0;
  await Promise.all(results.map(async ({ endpoint }) => {
    try {
      const r = await sendPush(endpoint, k);
      if (r.status === 404 || r.status === 410) { gone++; await env.DB.prepare('DELETE FROM subs WHERE endpoint = ?').bind(endpoint).run(); }
      else if (r.ok) { ok++; await env.DB.prepare('UPDATE subs SET sent = ? WHERE endpoint = ?').bind(now, endpoint).run(); }
    } catch (e) {}
  }));
  return { due: results.length, ok, gone };
}

export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
    const url = new URL(req.url);
    try {
      if (url.pathname === '/vapid') return json({ key: (await vapid(env)).pubRaw });
      if (url.pathname === '/sub' && req.method === 'POST') {
        const b = await req.json().catch(() => ({}));
        const ep = b?.sub?.endpoint, [hh, mm] = String(b.time || '').split(':').map(Number), tz = Number(b.tz);
        if (!validEndpoint(ep) || !(hh >= 0 && hh < 24 && mm >= 0 && mm < 60) || !(Math.abs(tz) <= 900)) return json({ error: 'bad request' }, 400);
        await ensure(env);
        const minute = ((hh * 60 + mm + tz) % 1440 + 1440) % 1440; // tz = getTimezoneOffset() بالدقائق
        await env.DB.prepare('INSERT INTO subs (endpoint, minute, sent, upd) VALUES (?, ?, 0, ?) ON CONFLICT(endpoint) DO UPDATE SET minute = excluded.minute, upd = excluded.upd, sent = CASE WHEN subs.minute = excluded.minute THEN subs.sent ELSE 0 END')
          .bind(ep, minute, Date.now()).run();
        return json({ ok: true, minute });
      }
      if (url.pathname === '/unsub' && req.method === 'POST') {
        const b = await req.json().catch(() => ({}));
        if (b?.endpoint) { await ensure(env); await env.DB.prepare('DELETE FROM subs WHERE endpoint = ?').bind(String(b.endpoint)).run(); }
        return json({ ok: true });
      }
      if (url.pathname === '/') {
        await ensure(env);
        const n = await env.DB.prepare('SELECT COUNT(*) AS n FROM subs').first();
        return json({ app: 'Irtaqi push', ok: true, subscribers: n?.n || 0 });
      }
      return json({ error: 'not found' }, 404);
    } catch (e) {
      return json({ error: 'server', detail: String(e && e.message || e) }, 500);
    }
  },
  async scheduled(event, env, ctx) {
    ctx.waitUntil(runDue(env, event.scheduledTime || Date.now()));
  }
};

