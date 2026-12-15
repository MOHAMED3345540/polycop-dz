/* ارتقِ v4.10.0 — وحدة خاصة: أكاديمية الأمن السيبراني (تُحمَّل فقط بعد التفعيل من الإعدادات) */
(() => { const s = document.createElement('style'); s.dataset.mod = 'cyber'; s.textContent = ".sr-hero{display:flex;align-items:center;gap:16px;padding:18px;border-radius:22px;margin-bottom:12px;color:#F6F1E3;\n  background:radial-gradient(120% 140% at 100% 0%,#2E7D68 0%,#17483D 55%,#0F2F29 100%);box-shadow:0 14px 34px -18px rgba(15,47,41,.8);position:relative;overflow:hidden}.sr-hero::after{content:\"\";position:absolute;inset:auto -40px -60px auto;width:180px;height:180px;border-radius:50%;border:1px solid rgba(232,200,110,.25);box-shadow:0 0 0 18px rgba(232,200,110,.06),0 0 0 40px rgba(232,200,110,.04)}.sr-hi{display:flex;flex-direction:column;gap:4px;min-width:0;position:relative;z-index:1}.sr-hi b{font-size:19px}.sr-hi span{font-size:13px;opacity:.85}.sr-steps{display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin-top:6px;font-size:11.5px}.sr-steps i{font-style:normal;padding:2px 8px;border-radius:99px;background:rgba(255,255,255,.1);opacity:.65}.sr-steps i.on{background:#E8C86E;color:#1B2B26;opacity:1;font-weight:700}.sr-steps em{font-style:normal;opacity:.5}.sr-next{display:flex;align-items:center;gap:12px;padding:14px 16px;border-radius:18px;background:var(--surface);border:1px solid var(--line);margin-bottom:10px;color:var(--text);box-shadow:var(--shadow-sm,0 2px 8px rgba(0,0,0,.05))}.sr-next>span{width:44px;height:44px;flex:none;border-radius:14px;display:grid;place-items:center;font-size:18px;color:#fff;background:linear-gradient(160deg,#2E7D68,#17483D)}.sr-next div{flex:1;display:flex;flex-direction:column;min-width:0}.sr-next small{color:var(--brand);font-weight:700;font-size:12px}.sr-next b{font-size:16px}.sr-next em{font-style:normal;color:var(--muted);font-size:12.5px}.sr-next.done>span{background:linear-gradient(160deg,#E8C86E,#B8860B)}.sr-unit{padding:4px 10px 10px}.sr-les{display:flex;align-items:center;gap:10px;padding:9px 8px;border-radius:12px;color:var(--text)}.sr-les:hover{background:var(--surface-2)}.sr-les.cur{background:color-mix(in srgb,var(--brand) 9%,transparent);box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--brand) 40%,transparent)}.sr-dot{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;flex:none;font-size:13px;font-weight:700;background:var(--surface-2);color:var(--muted)}.sr-les.l1 .sr-dot,.sr-les.l2 .sr-dot{background:#E8F5EF}.sr-les.l3 .sr-dot{background:#FDF3D7}.sr-les.l4 .sr-dot{background:#E8C86E}.sr-les div{flex:1;display:flex;flex-direction:column;min-width:0}.sr-les b{font-size:14px;font-weight:600}.sr-les small{color:var(--muted);font-size:11.5px}.sr-les em{font-style:normal;font-size:11.5px;color:var(--muted);white-space:nowrap}.sr-note{margin:14px 4px}.sr-card{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:18px;margin-bottom:12px}.sr-card h2{font-size:18px;margin:0 0 10px}.sr-meta{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}.sr-meta span{padding:4px 10px;border-radius:99px;background:var(--surface-2);font-size:12.5px}.sr-meta .good{color:#15803D}[data-theme=\"dark\"] .sr-les.l1 .sr-dot,[data-theme=\"dark\"] .sr-les.l2 .sr-dot{background:#173A32}[data-theme=\"dark\"] .sr-les.l3 .sr-dot{background:#3A3017}.cy-rules{padding-inline-start:20px;line-height:1.9;margin:6px 0}\n.cy-en{display:block;font-size:11.5px;color:var(--muted);font-family:ui-monospace,Menlo,Consolas,monospace}\n[dir=rtl] .cy-en{text-align:right}\n.sr-les.cy-pend{opacity:.7;cursor:default}\n.cy-goal{cursor:default}\n"; document.head.appendChild(s); })();
/* =====================================================================
   🛡 CYBER — واجهة أكاديمية الأمن السيبراني (النواة في index.html: التفعيل والحالة)
   المرحلة الحالية: خريطة المنهج. الدروس والمختبرات تُضاف تدريجياً، ولا يُعرض شيء كجاهز قبل اكتماله واختباره.
   ===================================================================== */
Object.assign(CYBER, {
  data: null, _p: null,
  async ensure() {
    if (this.data) return this.data;
    if (!this._p) this._p = fetch('cyber.json', { cache: 'no-cache' }).then((r) => { if (!r.ok) throw new Error('net'); return r.json(); }).then((d) => (this.data = d)).catch((e) => { this._p = null; throw e; });
    return this._p;
  },
  view() { return '<div id="cyRoot"><div class="en-loading"><span class="spin"></span></div></div>'; },
  async mount(arg = '') {
    const root = $('#cyRoot'); if (!root) return;
    try { await this.ensure(); } catch (e) {
      root.innerHTML = `${pageHead('🛡 ' + tr('أكاديمية الأمن السيبراني', 'Cybersécurité'), '', '#/settings')}${emptyState('wifiOff', 'ai', tr('تعذّر تحميل المنهج', 'Programme indisponible'), tr('تحتاج اتصالاً في أول مرة.', 'Connexion requise la première fois.'), `<button type="button" class="btn btn-primary" data-r>${tr('إعادة المحاولة', 'Réessayer')}</button>`)}`;
      root.querySelector('[data-r]').onclick = () => this.mount(arg); return;
    }
    if (!$('#cyRoot')) return;
    const [k, p] = String(arg).split('.');
    if (k === 's' && this.data.stages[+p]) return this.stage(root, +p);
    if (k === 'tracks') return this.tracks(root);
    return this.home(root);
  },
  home(root) {
    const D = this.data, N = D.stages.reduce((a, s) => a + s.topics.length, 0), ready = D.stages.reduce((a, s) => a + s.topics.filter((t) => t.st === 'ready').length, 0);
    root.innerHTML = `${pageHead('🛡 ' + tr('أكاديمية الأمن السيبراني', 'Académie de cybersécurité'), tr('من الصفر المطلق إلى مستوى احترافي — بالممارسة لا بالحفظ', 'Du zéro au niveau professionnel'), '#/settings')}
      <section class="sr-hero rise">
        <div class="sr-ring" style="--p:0%"><b class="num">${Q.ar(ready)}</b><small>/${Q.ar(N)}</small></div>
        <div class="sr-hi"><b>${tr('خريطة الطريق جاهزة', 'Feuille de route prête')}</b><span>${tr(`${Q.ar(D.stages.length)} مراحل أساسية · ${Q.ar(D.tracks.length)} مسارات تخصص · ${Q.ar(N)} موضوعاً`, `${D.stages.length} étapes · ${D.tracks.length} spécialisations · ${N} sujets`)}</span>
          <div class="sr-steps"><i>${tr('افهم', 'Comprendre')}</i><em>›</em><i>${tr('طبّق', 'Pratiquer')}</i><em>›</em><i>${tr('ابنِ', 'Construire')}</i><em>›</em><i>${tr('أثبت', 'Prouver')}</i></div></div>
      </section>
      <section class="sr-card rise"><h2>⚖️ ${tr('قواعد الأكاديمية', 'Règles')}</h2><ul class="cy-rules">${D.rules.map((r) => `<li>${esc(r)}</li>`).join('')}</ul></section>
      <div class="sr-next rise cy-goal"><span>🎯</span><div><small>${tr('هدفك الحالي', 'Objectif actuel')}</small><b>${tr('المرحلة', 'Étape')} ${Q.ar(0)}: ${esc(D.stages[0].t)}</b><em>${tr('الدروس الأولى قيد الإعداد والتحقق من مراجعها وفيديوهاتها.', 'Premières leçons en préparation.')}</em></div></div>
      <h3 class="sr-h3">${tr('المنهج', 'Le programme')}</h3>
      ${D.stages.map((s) => `<a class="sr-les rise" href="${this.R}/s.${s.n}"><span class="sr-dot num">${Q.ar(s.n)}</span><div><b>${esc(s.t)}</b><small dir="ltr" class="cy-en">${esc(s.en)}</small><small>${tr(`${Q.ar(s.topics.length)} موضوعاً`, `${s.topics.length} sujets`)}${s.pre.length ? ' · ' + tr('يتطلب: ', 'Prérequis : ') + s.pre.map((x) => tr('المرحلة ', 'étape ') + Q.ar(x)).join('، ') : ''}</small></div></a>`).join('')}
      <a class="sr-les rise" href="${this.R}/tracks"><span class="sr-dot">🧭</span><div><b>${tr('المرحلة ٨: مسارات التخصص المتقدمة', 'Étape 8 : spécialisations')}</b><small>${tr(`${Q.ar(D.tracks.length)} مسارات، لكل منها متطلبات وأهداف مختلفة`, `${D.tracks.length} parcours`)}</small></div></a>
      <p class="hint sr-note">${tr('كل موضوع سيُبنى على ثماني طبقات: ', 'Chaque sujet aura huit niveaux : ')}${D.layers.map((l) => esc(l[1])).join(' ← ')}.</p>`;
  },
  stage(root, n) {
    const s = this.data.stages[n];
    root.innerHTML = `${pageHead(`${tr('المرحلة', 'Étape')} ${Q.ar(s.n)}: ${esc(s.t)}`, s.en, this.R)}
      <section class="sr-card rise"><h2>🎯 ${tr('ما ستقدر عليه في نهاية المرحلة', 'Ce que vous saurez faire')}</h2><ul class="cy-rules">${s.out.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>
        ${s.pre.length ? `<p class="hint">${tr('المتطلبات: ', 'Prérequis : ')}${s.pre.map((x) => `${tr('المرحلة', 'étape')} ${Q.ar(x)} (${esc(this.data.stages[x].t)})`).join('، ')}</p>` : `<p class="hint">${tr('لا تتطلب أي معرفة سابقة.', 'Aucun prérequis.')}</p>`}</section>
      <h3 class="sr-h3">${tr('الموضوعات', 'Sujets')}</h3>
      <div class="sr-unit">${s.topics.map((t, i) => `<div class="sr-les ${t.st === 'ready' ? '' : 'cy-pend'}"><span class="sr-dot num">${Q.ar(i + 1)}</span><div><b>${esc(t.t)}</b><small dir="ltr" class="cy-en">${esc(t.en)}</small><small>${t.st === 'ready' ? '' : tr('قيد الإعداد', 'En préparation')}</small></div></div>`).join('')}</div>
      ${s.proj ? `<section class="sr-card rise"><h2>🛠 ${tr('مشاريع هذه المرحلة', 'Projets de l’étape')}</h2><ul class="cy-rules">${s.proj.map((o) => `<li>${esc(o)}</li>`).join('')}</ul></section>` : ''}`;
  },
  tracks(root) {
    const D = this.data;
    root.innerHTML = `${pageHead('🧭 ' + tr('مسارات التخصص', 'Spécialisations'), tr('ليست متساوية في الصعوبة ولا قابلة للتبادل: لكل مسار متطلباته وهدفه المهني', 'Ni également difficiles, ni interchangeables'), this.R)}
      ${D.tracks.map((t) => `<section class="sr-card rise"><h2>${esc(t.t)}</h2><p class="cy-en" dir="ltr">${esc(t.en)}</p><p>${esc(t.goal)}</p>
        <div class="sr-meta"><span>📈 ${esc(t.lvl)}</span><span>🔑 ${tr('يتطلب: ', 'Prérequis : ')}${t.pre.map((x) => `${tr('المرحلة', 'étape')} ${Q.ar(x)}`).join('، ')}</span></div></section>`).join('')}`;
  }
});

Mod.ready('cyber');
