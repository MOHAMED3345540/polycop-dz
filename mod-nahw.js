/* ارتقِ v4.9.0 — وحدة: أكاديمية النحو العربي
   تُحمَّل فقط عند فتح #/nahw. تعيد استعمال مكوّنات أكاديمية السيرة (نُسخت قواعدها هنا لتبقى الوحدة مستقلة). */
(() => { const s = document.createElement('style'); s.dataset.mod = 'nahw'; s.textContent = ".sr-hero{display:flex;align-items:center;gap:16px;padding:18px;border-radius:22px;margin-bottom:12px;color:#F6F1E3;\n  background:radial-gradient(120% 140% at 100% 0%,#2E7D68 0%,#17483D 55%,#0F2F29 100%);box-shadow:0 14px 34px -18px rgba(15,47,41,.8);position:relative;overflow:hidden}.sr-hero::after{content:\"\";position:absolute;inset:auto -40px -60px auto;width:180px;height:180px;border-radius:50%;border:1px solid rgba(232,200,110,.25);box-shadow:0 0 0 18px rgba(232,200,110,.06),0 0 0 40px rgba(232,200,110,.04)}.sr-hi{display:flex;flex-direction:column;gap:4px;min-width:0;position:relative;z-index:1}.sr-hi b{font-size:19px}.sr-hi span{font-size:13px;opacity:.85}.sr-steps{display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin-top:6px;font-size:11.5px}.sr-steps i{font-style:normal;padding:2px 8px;border-radius:99px;background:rgba(255,255,255,.1);opacity:.65}.sr-steps i.on{background:#E8C86E;color:#1B2B26;opacity:1;font-weight:700}.sr-steps em{font-style:normal;opacity:.5}.sr-next{display:flex;align-items:center;gap:12px;padding:14px 16px;border-radius:18px;background:var(--surface);border:1px solid var(--line);margin-bottom:10px;color:var(--text);box-shadow:var(--shadow-sm,0 2px 8px rgba(0,0,0,.05))}.sr-next>span{width:44px;height:44px;flex:none;border-radius:14px;display:grid;place-items:center;font-size:18px;color:#fff;background:linear-gradient(160deg,#2E7D68,#17483D)}.sr-next div{flex:1;display:flex;flex-direction:column;min-width:0}.sr-next small{color:var(--brand);font-weight:700;font-size:12px}.sr-next b{font-size:16px}.sr-next em{font-style:normal;color:var(--muted);font-size:12.5px}.sr-next.done>span{background:linear-gradient(160deg,#E8C86E,#B8860B)}.sr-due{display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:18px;margin-bottom:12px;background:color-mix(in srgb,var(--gold,#D4A017) 14%,var(--surface));border:1px solid color-mix(in srgb,var(--gold,#D4A017) 40%,transparent);color:var(--text)}.sr-due>span{min-width:44px;height:44px;border-radius:14px;display:grid;place-items:center;font-size:20px;font-weight:800;background:#B8860B;color:#fff}.sr-due div{flex:1;display:flex;flex-direction:column}.sr-due small{color:var(--muted)}.sr-stage{background:var(--surface);border:1px solid var(--line);border-radius:18px;margin-bottom:10px;overflow:hidden}.sr-stage>summary{list-style:none;display:flex;align-items:center;gap:10px;padding:12px 14px;cursor:pointer;position:relative}.sr-stage>summary::-webkit-details-marker{display:none}.sr-sico{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;font-size:20px;background:var(--surface-2);flex:none}.sr-stage summary div{flex:1;display:flex;flex-direction:column;min-width:0}.sr-stage summary small{color:var(--muted);font-size:12px}.sr-unit{padding:4px 10px 10px}.sr-les{display:flex;align-items:center;gap:10px;padding:9px 8px;border-radius:12px;color:var(--text)}.sr-les:hover{background:var(--surface-2)}.sr-les.cur{background:color-mix(in srgb,var(--brand) 9%,transparent);box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--brand) 40%,transparent)}.sr-dot{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;flex:none;font-size:13px;font-weight:700;background:var(--surface-2);color:var(--muted)}.sr-les.l1 .sr-dot,.sr-les.l2 .sr-dot{background:#E8F5EF}.sr-les.l3 .sr-dot{background:#FDF3D7}.sr-les.l4 .sr-dot{background:#E8C86E}.sr-les div{flex:1;display:flex;flex-direction:column;min-width:0}.sr-les b{font-size:14px;font-weight:600}.sr-les small{color:var(--muted);font-size:11.5px}.sr-les em{font-style:normal;font-size:11.5px;color:var(--muted);white-space:nowrap}.sr-note{margin:14px 4px}.sr-bar{height:6px;border-radius:99px;background:var(--surface-3);overflow:hidden;margin:2px 0 8px}.sr-bar i{display:block;height:100%;background:linear-gradient(90deg,#2E7D68,#E8C86E);transition:width .35s}.sr-crumbs{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;margin-bottom:10px;padding-bottom:2px}.sr-crumbs::-webkit-scrollbar{display:none}.sr-crumbs button{flex:none;padding:4px 10px;border-radius:99px;font-size:12px;background:var(--surface);border:1px solid var(--line);color:var(--muted)}.sr-crumbs button.past{color:var(--brand);border-color:color-mix(in srgb,var(--brand) 35%,transparent)}.sr-crumbs button.on{background:var(--brand);color:#fff;border-color:transparent}.sr-crumbs button[disabled]{opacity:.45}.sr-card{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:18px;margin-bottom:12px}.sr-card h2{font-size:18px;margin:0 0 10px}.sr-meta{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}.sr-meta span{padding:4px 10px;border-radius:99px;background:var(--surface-2);font-size:12.5px}.sr-meta .good{color:#15803D}.sr-lead{font-size:16.5px;line-height:1.9}.sr-plan{margin-top:12px;padding:12px 14px;border-radius:14px;background:var(--surface-2)}.sr-plan ul{margin:6px 0 0;padding-inline-start:20px;line-height:1.9}.sr-h4{font-size:15px;margin:16px 0 8px}.sr-facts{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}.sr-facts li{padding:10px 12px;border-radius:14px;background:var(--surface-2);border-inline-start:4px solid #2E7D68}.sr-facts li.g-h{border-color:#0EA5E9}.sr-facts li.g-m{border-color:#B8860B}.sr-facts li.g-k{border-color:#F59E0B}.sr-facts li.g-d{border-color:#DC2626;opacity:.85}.sr-facts p{margin:0 0 6px;font-weight:600;line-height:1.7}.sr-facts div{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.sr-facts small{color:var(--muted);font-size:11.5px}.sr-sum{margin-top:12px;padding:12px 14px;border-radius:14px;background:color-mix(in srgb,#E8C86E 18%,var(--surface))}.sr-sum p{margin:4px 0 0;line-height:1.9}.sr-src{margin-top:12px;font-size:13px}.sr-src ul{margin:4px 0 0;padding-inline-start:18px;color:var(--muted);line-height:1.8}.sr-q .sr-qt{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}.sr-qt span{font-size:12px;font-weight:800;color:var(--brand);background:color-mix(in srgb,var(--brand) 10%,transparent);padding:2px 10px;border-radius:99px}.sr-qq{font-size:16.5px;font-weight:700;line-height:1.8;margin:6px 0 12px}.sr-opts.tf{flex-direction:row}.sr-opts.tf .sr-opt{flex:1;text-align:center}.sr-ordpool{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}.sr-oi{padding:8px 12px;border-radius:12px;border:1.5px dashed var(--line-2);background:var(--surface-2);font:inherit;color:var(--text);cursor:pointer;text-align:start}.sr-ordans{margin:0 0 10px;padding-inline-start:24px;min-height:12px}.sr-ordans li{padding:8px 10px;margin-bottom:6px;border-radius:12px;background:color-mix(in srgb,var(--brand) 8%,var(--surface));border:1px solid color-mix(in srgb,var(--brand) 25%,transparent)}.sr-ordans li.right{background:#DCFCE7;border-color:#16A34A}.sr-ordans li.wrong{background:#FEE2E2;border-color:#DC2626}.sr-note-ta{font-family:inherit;line-height:1.9;font-size:14.5px;white-space:pre-wrap}.sr-lbl{display:block;margin:12px 2px 6px;font-weight:700;font-size:14px}.sr-warn{padding:10px 12px;border-radius:14px;background:#FFFBEB;color:#92400E;margin-bottom:10px;font-size:13.5px}[data-theme=\"dark\"] .sr-les.l1 .sr-dot,[data-theme=\"dark\"] .sr-les.l2 .sr-dot{background:#173A32}[data-theme=\"dark\"] .sr-les.l3 .sr-dot{background:#3A3017}[data-theme=\"dark\"] .sr-warn{background:#3A2A0A;color:#FCD34D}.sr-askline{display:flex;justify-content:flex-end;margin:-4px 0 10px}.nh-ar{font-family:Amiri,'Traditional Arabic',serif;font-size:1.25em;line-height:2;direction:rtl}\n.nh-ar.sm{font-size:1.12em}\n.nh-qr{color:var(--brand)}\n.nh-def{margin:10px 0;padding:10px 14px;border-inline-start:4px solid var(--brand);background:var(--surface-2);border-radius:12px}\n.nh-def p{margin:0 0 6px;font-family:Amiri,'Traditional Arabic',serif;font-size:1.08em;line-height:1.95}\n.nh-cite{display:inline-block;font-size:11.5px;color:var(--muted);line-height:1.6}\n.nh-who{margin-top:10px}.nh-who>b{font-size:13px;color:var(--brand)}\n.nh-exs{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:8px}\n.nh-exs li{display:flex;flex-direction:column;padding:8px 12px;border-radius:12px;background:var(--surface-2)}\n.nh-an{padding:10px 12px;border-radius:12px;border:1px solid var(--line);margin-bottom:10px}\n.nh-an ol{margin:6px 0;padding-inline-start:20px;line-height:1.9}\n.nh-mist{padding:10px 12px;border-radius:12px;background:var(--surface-2);margin-bottom:8px}\n.nh-mist p{margin:0 0 4px;line-height:1.8}\n.nh-mist .bad,.nh-refs .bad{color:var(--danger)}.nh-mist .good,.nh-refs .good{color:var(--ok)}\n.nh-acts{display:flex;flex-direction:column;gap:12px}\n.nh-item{margin-top:10px}\n.nh-clsrow{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 0;border-bottom:1px dashed var(--line);flex-wrap:wrap}\n.nh-w{font-family:Amiri,'Traditional Arabic',serif;font-size:1.2em}\n.nh-cats{display:flex;gap:6px;flex-wrap:wrap}\n.nh-cats .chip.right,.nh-tok.right,.nh-pw select.right{background:color-mix(in srgb,var(--ok) 18%,var(--surface));border-color:var(--ok)}\n.nh-cats .chip.wrong,.nh-tok.wrong,.nh-pw select.wrong{background:color-mix(in srgb,var(--danger) 15%,var(--surface));border-color:var(--danger)}\n.nh-tokens{display:flex;flex-wrap:wrap;gap:8px;direction:rtl}\n.nh-tok{font-family:Amiri,'Traditional Arabic',serif;font-size:1.25em;padding:6px 12px;border-radius:12px;border:1.5px solid var(--line-2);background:var(--surface);color:var(--text);cursor:pointer}\n.nh-check{display:flex;flex-direction:column;gap:6px;margin:8px 0;font-size:13.5px}\n.nh-check label{display:flex;gap:8px;align-items:flex-start}\n.nh-pw{display:grid;grid-template-columns:1fr;gap:6px;padding:8px 0;border-bottom:1px dashed var(--line)}\n@media (min-width:560px){.nh-pw{grid-template-columns:110px 1fr 1fr 1fr;align-items:center}}\n.nh-pw select{min-height:38px;padding:4px 8px}\n.nh-why{grid-column:1/-1;margin:2px 0 0;font-size:13px;line-height:1.7;color:var(--muted)}\n.nh-parse>.btn{margin-top:8px}\n.nh-skills{display:flex;flex-direction:column;gap:8px;padding:12px}\n.nh-skills>div{display:grid;grid-template-columns:120px 1fr auto;gap:8px;align-items:center;font-size:13px}\n.nh-skills i{height:8px;border-radius:99px;background:linear-gradient(90deg,var(--brand) var(--p),var(--surface-3) var(--p))}\n.nh-refs{padding-inline-start:18px;line-height:1.9}\n.nh-refs li{margin-bottom:6px}\n.sr-les.nh-pend{opacity:.62}\n.nh-sum li p{margin:0}\n"; document.head.appendChild(s); })();
/* =====================================================================
   ✍️ NAHW — أكاديمية النحو العربي (واجهة الوحدة؛ النواة في index.html تحوي KEY/load/save/dueCount)
   المحتوى: nahw.json (المنهج والمصادر) + nahw-sN.json (دروس كل مرحلة، تُحمَّل عند الحاجة).
   قاعدة الأكاديمية: لا يُعرض للطالب إلا درس حالته «محقّق»؛ وما لم يُحقق يظهر «قيد التحقق» بلا محتوى.
   ===================================================================== */
Object.assign(NAHW, {
  data: null, _p: null, _les: {}, _lp: {},
  INT: [1, 3, 7, 14, 30, 60],
  ROLES: ['مبتدأ', 'خبر', 'فاعل', 'مفعول به', 'فعل ماضٍ', 'فعل مضارع', 'فعل أمر'],
  CASES: ['مرفوع', 'منصوب', 'مجرور', 'مبني'],
  SIGNS: ['الضمة', 'الفتحة', 'الكسرة', 'الفتح', 'السكون'],
  SKILL: { def: 'فهم التعريفات', identify: 'تمييز التراكيب', apply: 'تطبيق القواعد', reason: 'تعليل الحكم', correct: 'تصحيح الخطأ', parse: 'الإعراب' },
  LV: [['لم يبدأ', 'Non commencé'], ['دُرس', 'Étudiée'], ['فُهم', 'Comprise'], ['أُتقن', 'Maîtrisée']],

  /* ---------- البيانات ---------- */
  async ensure() {
    if (this.data) return this.data;
    if (!this._p) this._p = fetch('nahw.json', { cache: 'no-cache' }).then((r) => { if (!r.ok) throw new Error('net'); return r.json(); })
      .then((d) => { this.data = d; this.topics = {}; d.stages.forEach((s) => s.topics.forEach((t) => { t.stage = s.n; this.topics[t.id] = t; })); return d; })
      .catch((e) => { this._p = null; throw e; });
    return this._p;
  },
  async lesson(id) {
    const t = this.topics[id]; if (!t || t.st !== 'verified') return null;
    if (this._les[id]) return this._les[id];
    const f = t.f;
    if (!this._lp[f]) this._lp[f] = fetch(f, { cache: 'no-cache' }).then((r) => { if (!r.ok) throw new Error('net'); return r.json(); })
      .then((d) => { d.lessons.forEach((L) => { if (L.st === 'verified') this._les[L.id] = L; }); return d; }).catch((e) => { delete this._lp[f]; throw e; });
    await this._lp[f]; return this._les[id] || null;
  },
  verified() { return this.data.stages.flatMap((s) => s.topics).filter((t) => t.st === 'verified'); },
  lv(id) { return this.load().lv[id] || 0; },
  /* الإتقان لا يُقاس بفتح الدرس: يحتاج اختباراً ناجحاً وتطبيقاً صحيحاً ومراجعة لاحقة ناجحة */
  recalc(id) {
    const S2 = this.load(), q = S2.quiz[id] || [], a = S2.act[id] || { n: 0, ok: 0 }, best = q.reduce((m, x) => Math.max(m, x.p), 0);
    const later = Object.entries(S2.srs).some(([k, v]) => k.startsWith(id + ':') && v.okLater);
    let lv = S2.lv[id] ? 1 : 0;
    if (S2.fin && S2.fin[id]) lv = Math.max(lv, 1);
    if (best >= 70) lv = 2;
    if (best >= 80 && a.n >= 3 && a.ok / a.n >= 0.7 && later) lv = 3;
    S2.lv[id] = lv; return lv;
  },
  locked(t) { return (t.pre || []).filter((p) => this.lv(p) < 2); },
  srcName(k) { const s = this.data.sources[k]; return s ? `${s.t} — ${s.a}` : k; },
  short(k) { return { ajr: 'الآجرومية', wadih: 'النحو الواضح', qatr: 'قطر الندى', qatrSh: 'شرح قطر الندى', alf: 'الألفية', aqil: 'شرح ابن عقيل', mughni: 'مغني اللبيب', ghal: 'جامع الدروس' }[k] || k; },
  shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  addDays(n) { const d = new Date(); d.setDate(d.getDate() + n); return dayKey(d); },
  log(t, id) { const S2 = this.load(); S2.log.unshift({ t, id, at: Date.now() }); S2.log = S2.log.slice(0, 300); },

  /* ---------- التوجيه ---------- */
  view() { return '<div id="nhRoot"><div class="en-loading"><span class="spin"></span></div></div>'; },
  async mount(arg = '') {
    const root = $('#nhRoot'); if (!root) return;
    try { await this.ensure(); } catch (e) {
      root.innerHTML = `${pageHead('✍️ ' + tr('أكاديمية النحو العربي', 'Grammaire arabe'), '', '#/self')}${emptyState('wifiOff', 'ai', tr('تعذّر تحميل المنهج', 'Programme indisponible'), tr('تحتاج اتصالاً في أول مرة؛ بعدها يعمل دون إنترنت.', 'Connexion requise la première fois.'), `<button type="button" class="btn btn-primary" data-r>${tr('إعادة المحاولة', 'Réessayer')}</button>`)}`;
      root.querySelector('[data-r]').onclick = () => this.mount(arg); return;
    }
    if (!$('#nhRoot')) return;
    root.onclick = root.onchange = root.oninput = null;
    const [k, ...r] = String(arg).split('.'), p = r.join('.');
    if (k === 'l' && this.topics[p]) return this.player(root, p);
    if (k === 'p' && this.topics[p]) return this.pendingView(root, p);
    if (k === 'rev') return this.review(root);
    if (k === 'test') return this.test(root);
    if (k === 'nb') return this.notebook(root, p);
    if (k === 'prog') return this.progress(root);
    if (k === 'src') return this.sources(root);
    return this.home(root);
  },

  /* ---------- الرئيسية ---------- */
  home(root) {
    const S2 = this.load(), D = this.data, V = this.verified(), N = V.length, due = this.dueCount();
    const m = N ? Math.round(100 * V.reduce((a, t) => a + this.lv(t.id), 0) / (3 * N)) : 0;
    const nx = V.find((t) => this.lv(t.id) < 2 && !this.locked(t).length);
    const all = D.stages.flatMap((s) => s.topics), pend = all.filter((t) => t.st !== 'verified').length;
    const ico = (t) => { if (t.st !== 'verified') return '⏳'; if (this.locked(t).length) return '🔒'; return ['', '📖', '💡', '🧠'][this.lv(t.id)] || '•'; };
    root.innerHTML = `${pageHead('✍️ ' + tr('أكاديمية النحو العربي', 'Académie de grammaire arabe'), tr('من الصفر إلى الإعراب — بدروس محقّقة من مصادرها', 'Du zéro à l’analyse — leçons vérifiées'), '#/self')}
      <section class="sr-hero rise">
        <div class="sr-ring" style="--p:${m}%"><b class="num">${Q.ar(m)}٪</b><small>${tr('إتقان', 'maîtrise')}</small></div>
        <div class="sr-hi"><b>${tr(`${Q.ar(V.filter((t) => this.lv(t.id) >= 3).length)} درساً متقناً من ${Q.ar(N)}`, `${V.filter((t) => this.lv(t.id) >= 3).length}/${N} maîtrisées`)}</b><span>${tr(`${Q.ar(N)} درساً محقّقاً متاحاً · ${Q.ar(pend)} موضوعاً قيد التحقق`, `${N} leçons vérifiées · ${pend} en cours de vérification`)}</span>
          <div class="sr-steps">${this.LV.slice(1).map((l) => `<i>${tr(l[0], l[1])}</i>`).join('<em>›</em>')}</div></div>
      </section>
      ${nx ? `<a class="sr-next rise" style="--i:1" href="${this.R}/l.${nx.id}"><span>▶</span><div><small>${S2.last && S2.last.id === nx.id ? tr('تابع من حيث توقفت', 'Reprendre') : tr('الدرس التالي', 'Leçon suivante')}</small><b>${esc(nx.t)}</b><em>${tr('المرحلة', 'Étape')} ${Q.ar(nx.stage)}</em></div></a>`
        : `<div class="sr-next done rise"><span>🎉</span><div><b>${tr('أتممت كل الدروس المحققة المتاحة', 'Toutes les leçons vérifiées sont faites')}</b><em>${tr('رسّخها بالمراجعة والاختبار التراكمي. دروس جديدة تُضاف بعد التحقق منها.', 'Consolidez par la révision.')}</em></div></div>`}
      ${due ? `<a class="sr-due rise" style="--i:2" href="${this.R}/rev"><span class="num">${Q.ar(due)}</span><div><b>${tr('مراجعة اليوم', 'Révision du jour')}</b><small>${tr('أسئلة من دروسك حان وقت تثبيتها', 'Questions à consolider')}</small></div></a>` : ''}
      <div class="sr-tiles rise" style="--i:3">
        <a href="${this.R}/test" class="sr-tile hero"><span>📝</span><b>${tr('اختبار تراكمي', 'Test cumulatif')}</b><small>${tr('يقيس الفهم والتطبيق والتعليل', 'compréhension, application, justification')}</small></a>
        <a href="${this.R}/nb" class="sr-tile"><span>📓</span><b>${tr('ماذا أدوّن؟', 'Mon cahier')}</b><small>${tr(`${Q.ar(Object.keys(S2.notes).length)} ملخصاً`, `${Object.keys(S2.notes).length} fiches`)}</small></a>
        <a href="${this.R}/prog" class="sr-tile"><span>📊</span><b>${tr('تقدّمي', 'Progression')}</b><small>${tr('حسب المهارة', 'par compétence')}</small></a>
        <a href="${this.R}/src" class="sr-tile"><span>📚</span><b>${tr('المصادر والتحقق', 'Sources')}</b><small>${tr('كيف نتحقق من الدروس', 'méthode de vérification')}</small></a>
        <button type="button" class="sr-tile" data-nh="ask"><span>🤖</span><b>${tr('المعلم الذكي', 'Professeur IA')}</b><small>${tr('اختياري، ويعتمد دروسنا', 'optionnel')}</small></button>
      </div>
      <h3 class="sr-h3">${tr('المنهج', 'Le programme')}</h3>
      ${D.stages.map((st) => {
        const v = st.topics.filter((t) => t.st === 'verified'), d = v.filter((t) => this.lv(t.id) >= 2).length, open = nx ? nx.stage === st.n : st.n === 1;
        return `<details class="sr-stage rise" ${open ? 'open' : ''}><summary><span class="sr-sico">${Q.ar(st.n)}</span><div><b>${tr('المرحلة', 'Étape')} ${Q.ar(st.n)}: ${esc(st.t)}</b><small>${v.length ? tr(`${Q.ar(d)}/${Q.ar(v.length)} محقّق مفهوم`, `${d}/${v.length}`) : tr('قيد التحقق', 'en vérification')} · ${tr(`${Q.ar(st.topics.length)} موضوعاً`, `${st.topics.length} sujets`)}</small></div></summary>
          <div class="sr-unit">${st.topics.map((t) => {
            const lk = t.st === 'verified' ? this.locked(t) : [];
            const href = t.st !== 'verified' ? `${this.R}/p.${t.id}` : lk.length ? `${this.R}/p.${t.id}` : `${this.R}/l.${t.id}`;
            return `<a class="sr-les l${t.st === 'verified' ? this.lv(t.id) : 0} ${nx && nx.id === t.id ? 'cur' : ''} ${t.st !== 'verified' ? 'nh-pend' : ''}" href="${href}"><span class="sr-dot">${ico(t)}</span><div><b>${esc(t.t)}</b><small>${t.st !== 'verified' ? tr('قيد التحقق — لم يُنشر بعد', 'En cours de vérification') : lk.length ? tr('يتطلب: ', 'Prérequis : ') + lk.map((p) => esc(this.topics[p].t)).join('، ') : tr(...this.LV[this.lv(t.id)])}</small></div></a>`;
          }).join('')}</div></details>`;
      }).join('')}
      <p class="hint sr-note">${tr('كل درس هنا مطابَق نصاً بمصادره (الآجرومية، النحو الواضح، قطر الندى، شرح ابن عقيل، مغني اللبيب). الموضوعات التي لم نتحقق منها بعد لا تُعرض كدروس.', 'Chaque leçon est vérifiée sur ses sources ; les sujets non vérifiés ne sont pas publiés.')}</p>`;
    root.onclick = (e) => { if (e.target.closest('[data-nh="ask"]')) this.ask(null); };
  },
  pendingView(root, id) {
    const t = this.topics[id], lk = t.st === 'verified' ? this.locked(t) : [];
    root.innerHTML = `${pageHead(esc(t.t), tr('المرحلة', 'Étape') + ' ' + Q.ar(t.stage), this.R)}
      ${t.st === 'verified' ? `<section class="sr-card rise"><h2>🔒 ${tr('هذا الدرس يحتاج ما قبله', 'Prérequis nécessaires')}</h2><p>${tr('لا نقدّم مفهوماً قبل متطلباته. أنهِ أولاً (واجتز اختبار) هذه الدروس:', 'Terminez d’abord :')}</p><div class="sr-unit">${lk.map((p) => `<a class="sr-les" href="${this.R}/l.${p}"><span class="sr-dot">📖</span><div><b>${esc(this.topics[p].t)}</b><small>${tr(...this.LV[this.lv(p)])}</small></div></a>`).join('')}</div></section>`
        : `<section class="sr-card rise"><h2>⏳ ${tr('قيد التحقق العلمي', 'En cours de vérification')}</h2><p>${tr('لم يُنشر هذا الموضوع بعد، لأننا لا نعرض درساً قبل مطابقته بمصادره.', 'Ce sujet n’est pas encore publié.')}</p>
          ${t.plan && t.plan.length ? `<h3 class="sr-h4">${tr('المواضع المحددة في المصادر', 'Passages identifiés')}</h3><ul class="nh-refs">${t.plan.map((p) => `<li><b>${esc(this.short(p.src))}</b> — ${esc(p.loc)}</li>`).join('')}</ul>` : ''}
          <div class="sr-warn">${esc(t.need)}</div></section>`}`;
  },

  /* ---------- مشغّل الدرس ---------- */
  async player(root, id) {
    const t = this.topics[id];
    if (t.st !== 'verified' || this.locked(t).length) return this.pendingView(root, id);
    root.innerHTML = '<div class="en-loading"><span class="spin"></span></div>';
    let L; try { L = await this.lesson(id); } catch (e) { root.innerHTML = `${pageHead(esc(t.t), '', this.R)}${emptyState('wifiOff', 'ai', tr('تعذّر تحميل الدرس', 'Leçon indisponible'), tr('تحقق من الاتصال ثم أعد المحاولة.', 'Vérifiez la connexion.'), '')}`; return; }
    if (!L || !$('#nhRoot')) return;
    const S2 = this.load(), updated = S2.seen[id] && S2.seen[id] < L.v; S2.seen[id] = L.v;
    const steps = ['intro', 'def', 'body', 'ex', 'mist', 'act', 'sum', 'quiz', 'note'];
    const LBL = { intro: tr('تمهيد', 'Intro'), def: tr('التعريف', 'Définition'), body: tr('الشرح', 'Explication'), ex: tr('أمثلة وإعراب', 'Exemples'), mist: tr('أخطاء شائعة', 'Erreurs'), act: tr('تدرّب', 'Pratique'), sum: tr('الخلاصة', 'Résumé'), quiz: tr('التقييم', 'Évaluation'), note: tr('ماذا أدوّن؟', 'Cahier') };
    let step = S2.last && S2.last.id === id ? Math.min(S2.last.step || 0, steps.length - 1) : 0;
    let qAns = {};
    const keep = () => { S2.last = { id, step, at: Date.now(), t: L.t }; if (!S2.lv[id]) S2.lv[id] = 1; this.save(); };
    const src = (k, loc) => `<span class="nh-cite">📖 ${esc(this.short(k))}${loc ? ' · ' + esc(loc) : ''}</span>`;
    const ex = (s, quran) => `<span class="nh-ar ${quran ? 'nh-qr' : ''}">${quran ? '﴿' : ''}${esc(s)}${quran ? '﴾' : ''}</span>`;
    const nav = (lbl = tr('التالي', 'Suivant'), dis = false) => `<div class="sr-nav"><button type="button" class="btn btn-ghost" data-prev ${step ? '' : 'disabled'}>${tr('→ السابق', '← Préc.')}</button><button type="button" class="btn btn-primary" data-next ${dis ? 'disabled' : ''}>${lbl} ${tr('←', '→')}</button></div>`;
    const draw = () => {
      keep(); const s = steps[step]; let h = '';
      if (s === 'intro') h = `<section class="sr-card rise">${updated ? `<div class="sr-warn">${tr('حُدّث هذا الدرس بتصحيح علمي بعد زيارتك السابقة. تقدّمك وملاحظاتك محفوظة كما هي.', 'Cette leçon a été corrigée depuis votre dernière visite.')}</div>` : ''}
          <div class="sr-meta"><span>🎓 ${esc(L.lvl)}</span><span>✅ ${tr('محقّق', 'vérifié')} ${esc(L.chk)}</span>${this.lv(id) >= 2 ? `<span class="good">${tr(...this.LV[this.lv(id)])}</span>` : ''}</div>
          <p class="sr-lead">${esc(L.intro)}</p>
          <div class="sr-plan"><b>${tr('أهداف الدرس:', 'Objectifs :')}</b><ul>${L.obj.map((o) => `<li>${esc(o)}</li>`).join('')}</ul></div>
          ${L.pre.length ? `<div class="sr-plan"><b>${tr('المتطلبات السابقة:', 'Prérequis :')}</b><ul>${L.pre.map((p) => `<li><a href="${this.R}/l.${p}">${esc(this.topics[p]?.t || p)}</a> — ${tr(...this.LV[this.lv(p)])}</li>`).join('')}</ul></div>` : ''}</section>${nav()}`;
      else if (s === 'def') h = `<section class="sr-card rise"><h2>📌 ${tr('التعريف كما في المصادر', 'Définitions (sources)')}</h2>
          ${L.defs.map((d) => `<blockquote class="nh-def"><p>${esc(d.q)}</p>${src(d.src, d.loc)}</blockquote>`).join('')}
          <p class="hint">${tr('النص منقول بحروفه من نسخة المكتبة الشاملة؛ ستجد الشرح المبسّط في الخطوة التالية.', 'Texte cité tel quel ; explication à l’étape suivante.')}</p></section>${nav()}`;
      else if (s === 'body') h = `<section class="sr-card rise"><h2>💡 ${tr('الشرح', 'Explication')}</h2>${L.body.map((p) => `<p>${esc(p)}</p>`).join('')}
          ${(L.defs2 || []).map((d) => `<blockquote class="nh-def"><p>${esc(d.q)}</p>${src(d.src, d.loc)}</blockquote>`).join('')}</section>
          ${L.diff ? `<section class="sr-card rise nh-diff"><h2>⚖️ ${esc(L.diff.t)}</h2>${L.diff.items.map((d) => `<div class="nh-who"><b>${esc(d.who)}</b><blockquote class="nh-def"><p>${esc(d.q)}</p>${src(d.src, d.loc)}</blockquote></div>`).join('')}<div class="sr-sum"><b>${tr('بمستواك الآن', 'À votre niveau')}</b><p>${esc(L.diff.level)}</p></div></section>` : ''}${nav()}`;
      else if (s === 'ex') h = `<section class="sr-card rise"><h2>🧩 ${tr('أمثلة محقّقة', 'Exemples vérifiés')}</h2><ul class="nh-exs">${L.ex.map((e) => `<li>${ex(e.s, e.quran)}${src(e.src, e.loc)}</li>`).join('')}</ul></section>
          <section class="sr-card rise"><h2>🔍 ${tr('التحليل خطوة خطوة', 'Analyse pas à pas')}</h2>${L.an.map((a) => `<div class="nh-an"><div class="nh-ar">${esc(a.s)}</div><ol>${a.steps.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>${src(a.src, a.loc)}</div>`).join('')}
          ${L.srcnote ? `<div class="sr-warn">${esc(L.srcnote)}</div>` : ''}<p class="hint">${esc(L.edit)}</p></section>${nav()}`;
      else if (s === 'mist') h = `<section class="sr-card rise"><h2>⚠️ ${tr('أخطاء شائعة', 'Erreurs fréquentes')}</h2>${L.mist.map((m) => `<div class="nh-mist"><p class="bad">✗ ${esc(m.m)}</p><p class="good">✓ ${esc(m.c)}</p>${src(m.src)}</div>`).join('')}</section>${nav(tr('إلى التدريب', 'Pratiquer'))}`;
      else if (s === 'act') h = `<div class="nh-acts">${L.act.map((a, i) => this.actHtml(L, a, i)).join('')}</div>${nav()}`;
      else if (s === 'sum') h = `<section class="sr-card rise"><h2>🧾 ${tr('الخلاصة', 'Résumé')}</h2><ul class="sr-facts nh-sum">${L.sum.map((x) => `<li><p>${esc(x)}</p></li>`).join('')}</ul>
          <div class="sr-src"><b>📚 ${tr('مصادر الدرس', 'Sources')}</b><ul>${L.refs.map((r) => `<li>${esc(this.srcName(r.src))} — ${esc(r.loc)}</li>`).join('')}</ul></div></section>${nav(tr('إلى التقييم', 'À l’évaluation'))}`;
      else if (s === 'quiz') h = this.quizHtml(L, qAns) + nav(tr('ماذا أدوّن؟', 'Cahier'), Object.keys(qAns).length < L.quiz.length);
      else if (s === 'note') {
        const n = S2.notes[id];
        h = `<section class="sr-card rise"><h2>📓 ${tr('ماذا أدوّن اليوم؟', 'Que noter aujourd’hui ?')}</h2><p class="hint">${tr('ملخص مأخوذ من الدرس المحقّق فقط. عدّله بأسلوبك واحفظه.', 'Résumé issu de la leçon vérifiée.')}</p>
          <textarea class="input sr-note-ta" id="nhNote" dir="rtl" rows="14">${esc(n?.text || this.noteText(L))}</textarea>
          <label class="sr-lbl">${tr('✍️ ملاحظاتي الشخصية', '✍️ Mes notes')}</label><textarea class="input" id="nhMine" dir="rtl" rows="3" placeholder="${tr('سؤال أو مثال من عندك…', 'Une question, un exemple…')}">${esc(n?.mine || '')}</textarea>
          <div class="sr-ntools"><button type="button" class="chip" data-n="copy">📋 ${tr('نسخ', 'Copier')}</button><button type="button" class="chip" data-n="save">💾 ${tr('حفظ', 'Enregistrer')}</button><button type="button" class="chip" data-n="reset">↺ ${tr('الملخص الأصلي', 'Résumé initial')}</button></div>
          <div class="sr-nav"><button type="button" class="btn btn-ghost" data-prev>${tr('→ السابق', '← Préc.')}</button><button type="button" class="btn btn-gold" data-finish>✓ ${tr('حفظ وإنهاء الدرس', 'Enregistrer et terminer')}</button></div></section>`;
      }
      root.innerHTML = `${pageHead(esc(L.t), `${tr('المرحلة', 'Étape')} ${Q.ar(t.stage)} · ${esc(L.lvl)}`, this.R)}
        <div class="sr-bar"><i style="width:${Math.round(100 * (step + 1) / steps.length)}%"></i></div>
        <div class="sr-crumbs">${steps.map((x, i) => `<button type="button" class="${i === step ? 'on' : i < step ? 'past' : ''}" data-go="${i}">${LBL[x]}</button>`).join('')}</div>
        <div class="sr-askline"><button type="button" class="chip sm" data-nh="ask">🤖 ${tr('اسأل المعلم عن هذا الدرس', 'Demander au professeur')}</button><a class="chip sm" href="${this.report(L)}">🚩 ${tr('أبلغ عن خطأ علمي', 'Signaler une erreur')}</a></div>
        <div>${h}</div>`;
      if (s === 'act') this.actBind(root, L);
      if (s === 'quiz') this.quizBind(root, L, qAns, () => { const b = root.querySelector('[data-next]'); if (b) b.disabled = Object.keys(qAns).length < L.quiz.length; });
      window.scrollTo({ top: 0 });
    };
    const saveNote = () => { const tx = $('#nhNote')?.value; if (tx == null) return; S2.notes[id] = { text: tx, mine: $('#nhMine')?.value || '', at: Date.now(), t: L.t, v: L.v }; this.save(); };
    root.onclick = async (e) => {
      if (e.target.closest('[data-nh="ask"]')) return this.ask(L);
      const g = e.target.closest('[data-go]'); if (g) { if (steps[step] === 'note') saveNote(); step = +g.dataset.go; return draw(); }
      if (e.target.closest('[data-next]')) { step = Math.min(steps.length - 1, step + 1); return draw(); }
      if (e.target.closest('[data-prev]')) { if (steps[step] === 'note') saveNote(); step = Math.max(0, step - 1); return draw(); }
      if (e.target.closest('[data-qagain]')) { qAns = {}; return draw(); }
      const n = e.target.closest('[data-n]');
      if (n) {
        if (n.dataset.n === 'copy') { const tx = $('#nhNote').value + ($('#nhMine').value.trim() ? '\n\n✍️ ملاحظاتي:\n' + $('#nhMine').value : ''); try { await navigator.clipboard.writeText(tx); UI.toast(tr('نُسخ ✓', 'Copié ✓')); } catch (er) { UI.toast(tr('تعذّر النسخ', 'Copie impossible'), 'error'); } }
        if (n.dataset.n === 'save') { saveNote(); UI.toast(tr('حُفظ في دفترك ✓', 'Enregistré ✓')); }
        if (n.dataset.n === 'reset') $('#nhNote').value = this.noteText(L);
        return;
      }
      if (e.target.closest('[data-finish]')) {
        saveNote(); S2.fin = S2.fin || {}; const first = !S2.fin[id]; S2.fin[id] = S2.fin[id] || Date.now();
        L.quiz.forEach((_, i) => { const k = `${id}:q${i}`; if (!S2.srs[k]) S2.srs[k] = { b: 0, due: this.addDays(1), n: 0, bad: 0, at: dayKey() }; });
        (L.parse || []).forEach((_, i) => { const k = `${id}:p${i}`; if (!S2.srs[k]) S2.srs[k] = { b: 0, due: this.addDays(1), n: 0, bad: 0, at: dayKey() }; });
        this.recalc(id); S2.last = null; this.log('lesson', id); this.save();
        if (first) { UI.confetti(.6); UI.toast(tr('أحسنت! أسئلة هذا الدرس ستعود إليك غداً للمراجعة', 'Bravo ! Révision demain')); }
        location.hash = this.R;
      }
    };
    draw();
  },

  /* ---------- الأنشطة ---------- */
  actHtml(L, a, i) {
    const head = `<div class="sr-qt"><span>${esc(a.tag)}</span>${a.src ? `<em>${esc(this.short(a.src))}${a.loc ? ' · ' + esc(a.loc) : ''}</em>` : ''}</div>${a.t ? `<p class="sr-qq">${esc(a.t)}</p>` : ''}`;
    let b = '';
    if (a.k === 'mcq') b = a.items.map((it, j) => `<div class="sr-q nh-item" data-a="${i}" data-j="${j}"><p class="nh-ar sm">${esc(it.q)}</p><div class="sr-opts">${this.shuffle(it.o.map((_, x) => x)).map((x) => `<button type="button" class="sr-opt" data-o="${x}">${esc(it.o[x])}</button>`).join('')}</div><div class="sr-fb" hidden></div></div>`).join('');
    if (a.k === 'cls') b = a.items.map((it, j) => `<div class="sr-q nh-item" data-a="${i}" data-j="${j}"><p class="nh-ar sm">${esc(it.s)}</p>${it.w.map(([w], x) => `<div class="nh-clsrow" data-x="${x}"><span class="nh-w">${esc(w)}</span><span class="nh-cats">${a.cats.map((c, y) => `<button type="button" class="chip sm" data-c="${y}">${esc(c)}</button>`).join('')}</span></div>`).join('')}<div class="sr-fb" hidden></div></div>`).join('');
    if (a.k === 'err') b = a.items.map((it, j) => `<div class="sr-q nh-item" data-a="${i}" data-j="${j}"><div class="nh-tokens">${it.w.map((w, x) => `<button type="button" class="nh-tok" data-x="${x}">${esc(w)}</button>`).join(' ')}</div><div class="sr-fb" hidden></div></div>`).join('');
    if (a.k === 'order') b = a.items.map((it, j) => `<div class="sr-q nh-item" data-a="${i}" data-j="${j}"><div class="sr-ordpool">${this.shuffle(it.w.map((_, x) => x)).map((x) => `<button type="button" class="sr-oi" data-i="${x}">${esc(it.w[x])}</button>`).join('')}</div><ol class="sr-ordans"></ol><div class="row-btns"><button type="button" class="btn btn-ghost btn-sm" data-undo>↶</button><button type="button" class="btn btn-primary btn-sm" data-check disabled>${tr('تحقق', 'Vérifier')}</button></div><div class="sr-fb" hidden></div></div>`).join('');
    if (a.k === 'build') b = `<div class="sr-q nh-item" data-a="${i}" data-j="0"><textarea class="input" dir="rtl" rows="3" placeholder="${tr('اكتب جملتك هنا…', 'Votre phrase…')}"></textarea><div class="nh-check">${a.check.map((c) => `<label><input type="checkbox"> ${esc(c)}</label>`).join('')}</div><p class="hint">${tr('هذا النشاط لا يُصحَّح آلياً لأن الجمل الصحيحة كثيرة: راجع جملتك بالشروط أعلاه، أو اطلب رأي المعلم الذكي (اختياري).', 'Non corrigé automatiquement : vérifiez avec la liste, ou demandez au professeur IA.')}</p><button type="button" class="chip sm" data-buildai>🤖 ${tr('اطلب رأي المعلم', 'Avis du professeur')}</button></div>`;
    if (a.k === 'parse') b = (L.parse || []).map((p, j) => `<div class="sr-q nh-item nh-parse" data-a="${i}" data-j="${j}"><p class="nh-ar">${esc(p.s)}</p><span class="nh-cite">📖 ${esc(this.short(p.src))} · ${esc(p.loc)}</span>
      ${p.w.map((w, x) => `<div class="nh-pw" data-x="${x}"><b class="nh-ar sm">${esc(w.w)}</b><select class="input" data-f="role"><option value="">${tr('الموقع', 'Fonction')}</option>${this.ROLES.map((r) => `<option>${r}</option>`).join('')}</select><select class="input" data-f="case"><option value="">${tr('الحكم', 'Cas')}</option>${this.CASES.map((r) => `<option>${r}</option>`).join('')}</select><select class="input" data-f="sign"><option value="">${tr('العلامة', 'Signe')}</option>${this.SIGNS.map((r) => `<option>${r}</option>`).join('')}</select><p class="nh-why" hidden></p></div>`).join('')}
      <button type="button" class="btn btn-primary btn-sm" data-pcheck>${tr('تحقق', 'Vérifier')}</button><div class="sr-fb" hidden></div></div>`).join('');
    return `<section class="sr-card rise nh-act">${head}${b}</section>`;
  },
  actScore(L, ok) { const S2 = this.load(), a = S2.act[L.id] = S2.act[L.id] || { n: 0, ok: 0 }; a.n++; if (ok) a.ok++; this.recalc(L.id); this.save(); },
  fb(el, ok, html) { const fb = el.querySelector('.sr-fb'); el.classList.add(ok ? 'ok' : 'bad'); fb.hidden = false; fb.innerHTML = `<b>${ok ? tr('أحسنت ✓', 'Bravo ✓') : tr('ليست الإجابة ✗', 'Pas tout à fait ✗')}</b>${html ? `<p>${html}</p>` : ''}`; try { navigator.vibrate?.(ok ? 15 : [40, 40, 40]); } catch (e) {} },
  actBind(root, L, onScore) {
    const score = onScore || ((ok) => this.actScore(L, ok));
    const box = root.querySelector('.nh-acts') || root; if (!box) return;
    box.addEventListener('click', (e) => {
      const el = e.target.closest('.nh-item'); if (!el || el.dataset.done) return;
      const a = L.act[+el.dataset.a], it = a.items ? a.items[+el.dataset.j] : null;
      if (a.k === 'mcq') { const o = e.target.closest('.sr-opt'); if (!o) return; const ok = +o.dataset.o === it.a; o.classList.add(ok ? 'right' : 'wrong'); if (!ok) el.querySelector(`.sr-opt[data-o="${it.a}"]`)?.classList.add('right'); $$('.sr-opt', el).forEach((b) => b.disabled = true); el.dataset.done = 1; this.fb(el, ok, esc(it.why)); score(ok, el); }
      if (a.k === 'cls') {
        const c = e.target.closest('[data-c]'); if (!c) return; const row = c.closest('.nh-clsrow'); if (row.dataset.done) return;
        const x = +row.dataset.x, ok = +c.dataset.c === it.w[x][1]; row.dataset.done = ok ? 'ok' : 'bad'; c.classList.add(ok ? 'right' : 'wrong'); if (!ok) row.querySelector(`[data-c="${it.w[x][1]}"]`).classList.add('right'); $$('[data-c]', row).forEach((b) => b.disabled = true);
        const rows = $$('.nh-clsrow', el); if (rows.every((r) => r.dataset.done)) { const all = rows.every((r) => r.dataset.done === 'ok'); el.dataset.done = 1; this.fb(el, all, all ? '' : tr('راجع الكلمات المعلّمة بالأخضر.', 'Voir les corrections en vert.')); score(all, el); }
      }
      if (a.k === 'err') { const tk = e.target.closest('.nh-tok'); if (!tk) return; const ok = +tk.dataset.x === it.bad; tk.classList.add(ok ? 'right' : 'wrong'); const r = el.querySelector(`.nh-tok[data-x="${it.bad}"]`); r.classList.add('right'); $$('.nh-tok', el).forEach((b) => b.disabled = true); el.dataset.done = 1; this.fb(el, ok, `${tr('الصواب:', 'Correct :')} <span class="nh-ar sm">${esc(it.fix)}</span> — ${esc(it.why)}`); score(ok, el); }
      if (a.k === 'order') {
        const pool = el.querySelector('.sr-ordpool'), ans = el.querySelector('.sr-ordans'), chk = el.querySelector('[data-check]');
        const oi = e.target.closest('.sr-oi'); if (oi && oi.parentElement === pool) { ans.insertAdjacentHTML('beforeend', `<li data-i="${oi.dataset.i}">${esc(it.w[+oi.dataset.i])}</li>`); oi.remove(); chk.disabled = !!pool.children.length; return; }
        if (e.target.closest('[data-undo]')) { const li = ans.lastElementChild; if (li) { pool.insertAdjacentHTML('beforeend', `<button type="button" class="sr-oi" data-i="${li.dataset.i}">${esc(it.w[+li.dataset.i])}</button>`); li.remove(); chk.disabled = true; } return; }
        if (e.target.closest('[data-check]')) { const seq = [...ans.children].map((li) => +li.dataset.i), ok = seq.every((v, k) => v === k); [...ans.children].forEach((li, k) => li.classList.add(+li.dataset.i === k ? 'right' : 'wrong')); $$('button', el).forEach((b) => b.disabled = true); el.dataset.done = 1; this.fb(el, ok, `${tr('الترتيب المطلوب:', 'Ordre attendu :')} <span class="nh-ar sm">${esc(it.w.join(' '))}</span>`); score(ok, el); }
      }
      if (a.k === 'build' && e.target.closest('[data-buildai]')) { const s = el.querySelector('textarea').value.trim(); if (!s) { el.querySelector('textarea').focus(); return; } this.ask(L, `هذه جملتي في نشاط «${a.t}»: «${s}». الشروط: ${a.check.join('؛ ')}. لا تصحح لي مباشرة: اسألني سؤالاً يساعدني أن أكتشف بنفسي إن كان فيها خطأ، واعتمد قواعد الدرس فقط.`); }
      if (a.k === 'parse' && e.target.closest('[data-pcheck]')) {
        const p = L.parse[+el.dataset.j]; let all = true, filled = true;
        $$('.nh-pw', el).forEach((row) => { const w = p.w[+row.dataset.x]; ['role', 'case', 'sign'].forEach((f) => { const sel = row.querySelector(`[data-f="${f}"]`); if (!sel.value) filled = false; }); });
        if (!filled) { UI.toast(tr('اختر الموقع والحكم والعلامة لكل كلمة', 'Complétez chaque mot'), 'error'); return; }
        $$('.nh-pw', el).forEach((row) => { const w = p.w[+row.dataset.x]; ['role', 'case', 'sign'].forEach((f) => { const sel = row.querySelector(`[data-f="${f}"]`), ok = sel.value === w[f]; sel.classList.add(ok ? 'right' : 'wrong'); sel.disabled = true; if (!ok) all = false; }); const why = row.querySelector('.nh-why'); why.hidden = false; why.innerHTML = `<b>${esc(w.role)} · ${esc(w.case)} · ${esc(w.sign)}</b> — ${esc(w.why)}`; });
        el.querySelector('[data-pcheck]').disabled = true; el.dataset.done = 1; this.fb(el, all, all ? '' : tr('قارن اختياراتك بالسبب المكتوب تحت كل كلمة.', 'Comparez avec la justification.')); score(all, el);
      }
    });
  },
  /* ---------- التقييم ---------- */
  quizHtml(L, ans) {
    const done = Object.keys(ans).length === L.quiz.length, ok = Object.values(ans).filter(Boolean).length, pct = Math.round(100 * ok / L.quiz.length);
    return `<section class="sr-card rise"><h2>📝 ${tr('التقييم', 'Évaluation')}</h2><p class="hint">${tr('يُعدّ الدرس «مفهوماً» عند ٧٠٪، و«متقناً» عند ٨٠٪ مع نجاحك في التدريب ومراجعة لاحقة.', 'Comprise à 70 %, maîtrisée à 80 % + pratique + révision.')}</p>
      ${L.quiz.map((q, i) => `<div class="sr-q nh-quiz" data-i="${i}"><div class="sr-qt"><span>${esc(this.SKILL[q.skill] || '')}</span><em>${Q.ar(i + 1)}/${Q.ar(L.quiz.length)}</em></div><p class="sr-qq">${esc(q.q)}</p><div class="sr-opts">${this.shuffle(q.o.map((_, x) => x)).map((x) => `<button type="button" class="sr-opt" data-o="${x}">${esc(q.o[x])}</button>`).join('')}</div><div class="sr-fb" hidden></div></div>`).join('')}
      ${done ? `<div class="sr-res"><div class="ts-score" style="--p:${pct}%"><b class="num">${Q.ar(pct)}٪</b></div><h2>${pct >= 80 ? tr('ممتاز — فهم متين', 'Excellent') : pct >= 70 ? tr('جيد — فهمت الدرس', 'Bien') : tr('تحتاج مراجعة الشرح ثم المحاولة', 'À revoir')}</h2><div class="row-btns"><button type="button" class="btn btn-ghost" data-qagain>↺ ${tr('أعد التقييم', 'Refaire')}</button></div></div>` : ''}</section>`;
  },
  quizBind(root, L, ans, onAns) {
    root.querySelectorAll('.nh-quiz').forEach((el) => el.addEventListener('click', (e) => {
      const o = e.target.closest('.sr-opt'); if (!o || el.dataset.done) return;
      const i = +el.dataset.i, q = L.quiz[i], ok = +o.dataset.o === q.a; el.dataset.done = 1;
      o.classList.add(ok ? 'right' : 'wrong'); if (!ok) el.querySelector(`.sr-opt[data-o="${q.a}"]`)?.classList.add('right'); $$('.sr-opt', el).forEach((b) => b.disabled = true);
      this.fb(el, ok, esc(q.why)); ans[i] = ok; onAns();
      if (Object.keys(ans).length === L.quiz.length) {
        const S2 = this.load(), p = Math.round(100 * Object.values(ans).filter(Boolean).length / L.quiz.length);
        (S2.quiz[L.id] = S2.quiz[L.id] || []).unshift({ at: Date.now(), p, sk: L.quiz.map((qq, k) => [qq.skill, ans[k] ? 1 : 0]) }); S2.quiz[L.id] = S2.quiz[L.id].slice(0, 10);
        Object.entries(ans).forEach(([k, v]) => { if (!v) { const key = `${L.id}:q${k}`; const it = S2.srs[key] || { b: 0, n: 0, bad: 0, at: dayKey() }; it.b = 0; it.bad++; it.due = this.addDays(1); S2.srs[key] = it; } });
        this.recalc(L.id); this.log('quiz', L.id); this.save();
        const sec = el.closest('.sr-card'); sec.outerHTML = this.quizHtml(L, ans); this.quizBind(root, L, ans, onAns);
        root.querySelectorAll('.nh-quiz').forEach((q2) => { const k = +q2.dataset.i; q2.dataset.done = 1; $$('.sr-opt', q2).forEach((b) => { b.disabled = true; if (+b.dataset.o === L.quiz[k].a) b.classList.add('right'); }); });
      }
    }));
  },

  /* ---------- المراجعة المتباعدة ---------- */
  async review(root) {
    const S2 = this.load(), today = dayKey(), keys = Object.keys(S2.srs).filter((k) => S2.srs[k].due <= today).sort((a, b) => S2.srs[a].b - S2.srs[b].b).slice(0, 15);
    const head = pageHead('🔁 ' + tr('مراجعة اليوم', 'Révision du jour'), tr('الأسئلة تعود إليك بعد يوم، ثم ٣، ثم أسبوع، ثم أسبوعين، ثم شهر — وتقترب إذا أخطأت', 'J+1, J+3, J+7, J+14, J+30 — plus tôt en cas d’erreur'), this.R);
    if (!keys.length) { root.innerHTML = `${head}${emptyState('check', 'ai', tr('لا مراجعة الآن', 'Rien à réviser'), tr('أسئلة كل درس تُنهيه تعود إليك في وقتها.', 'Les questions reviendront en temps voulu.'), `<a class="btn btn-primary" href="${this.R}">${tr('العودة', 'Retour')}</a>`)}`; return; }
    root.innerHTML = `${head}<div class="en-loading"><span class="spin"></span></div>`;
    const items = [];
    for (const k of keys) { const [id, r] = k.split(':'); let L = null; try { L = await this.lesson(id); } catch (e) {} if (!L) continue; const n = +r.slice(1); if (r[0] === 'q' && L.quiz[n]) items.push({ k, L, q: L.quiz[n] }); if (r[0] === 'p' && L.parse && L.parse[n]) items.push({ k, L, p: L.parse[n] }); }
    if (!$('#nhRoot')) return;
    let i = 0, okc = 0;
    const put = (k, r) => { const it = S2.srs[k]; it.n++; const later = it.at && it.at < today; if (r === 2) { it.b = Math.min(this.INT.length - 1, it.b + 1); it.due = this.addDays(this.INT[it.b]); if (later) it.okLater = 1; } else if (r === 1) { it.due = this.addDays(this.INT[Math.max(0, it.b - 1)]); } else { it.b = 0; it.bad++; it.due = this.addDays(1); } this.recalc(k.split(':')[0]); this.save(); };
    const draw = () => {
      if (i >= items.length) { this.log('review'); this.save(); root.innerHTML = `${head}<section class="sr-card sr-res rise"><div class="ts-score" style="--p:${Math.round(100 * okc / Math.max(1, items.length))}%"><b class="num">${Q.ar(okc)}/${Q.ar(items.length)}</b></div><h2>${tr('انتهت مراجعة اليوم', 'Révision terminée')}</h2><a class="btn btn-primary" href="${this.R}">${tr('العودة', 'Retour')}</a></section>`; return; }
      const it = items[i];
      root.innerHTML = `${head}<div class="sr-qprog"><span>${Q.ar(i + 1)} / ${Q.ar(items.length)}</span><i style="--p:${Math.round(100 * i / items.length)}%"></i></div>
        <section class="sr-card rise"><small class="sr-from">${esc(it.L.t)}</small>${it.q ? `<div class="sr-q nh-rq"><p class="sr-qq">${esc(it.q.q)}</p><div class="sr-opts">${this.shuffle(it.q.o.map((_, x) => x)).map((x) => `<button type="button" class="sr-opt" data-o="${x}">${esc(it.q.o[x])}</button>`).join('')}</div><div class="sr-fb" hidden></div></div>`
          : this.actHtml({ ...it.L, parse: [it.p] }, { k: 'parse', tag: tr('مختبر الإعراب', 'Analyse'), t: '' }, 0).replace('<section class="sr-card rise nh-act">', '<div class="nh-acts">').replace(/<\/section>$/, '</div>')}
        <div class="sr-nav"><span></span><button type="button" class="btn btn-primary" data-rnext hidden>${tr('التالي', 'Suivant')} ${tr('←', '→')}</button></div></section>`;
      if (it.q) root.querySelector('.nh-rq').onclick = (e) => { const o = e.target.closest('.sr-opt'), el = e.currentTarget; if (!o || el.dataset.done) return; el.dataset.done = 1; const ok = +o.dataset.o === it.q.a; o.classList.add(ok ? 'right' : 'wrong'); if (!ok) el.querySelector(`.sr-opt[data-o="${it.q.a}"]`).classList.add('right'); $$('.sr-opt', el).forEach((b) => b.disabled = true); this.fb(el, ok, esc(it.q.why)); if (ok) okc++; put(it.k, ok ? 2 : 0); root.querySelector('[data-rnext]').hidden = false; };
      else this.actBind(root, { ...it.L, parse: [it.p], act: [{ k: 'parse' }] }, (ok, el) => { const wrong = $$('select.wrong', el).length, tot = $$('select', el).length; const r = ok ? 2 : wrong <= Math.ceil(tot / 3) ? 1 : 0; if (ok) okc++; put(it.k, r); root.querySelector('[data-rnext]').hidden = false; });
      root.querySelector('[data-rnext]').onclick = () => { i++; draw(); };
    };
    draw();
  },

  /* ---------- الاختبار التراكمي (حسب المهارة) ---------- */
  async test(root) {
    const S2 = this.load(), V = this.verified().filter((t) => this.lv(t.id) >= 2);
    const head = pageHead('📝 ' + tr('اختبار تراكمي', 'Test cumulatif'), tr('من الدروس التي فهمتها فقط', 'Sur les leçons comprises'), this.R);
    if (!V.length) { root.innerHTML = `${head}${emptyState('target', 'ai', tr('لم يحن وقته بعد', 'Pas encore'), tr('اجتز تقييم درس واحد على الأقل (٧٠٪) ليُفتح الاختبار التراكمي.', 'Réussissez au moins une évaluation de leçon.'), `<a class="btn btn-primary" href="${this.R}">${tr('إلى الدروس', 'Aux leçons')}</a>`)}`; return; }
    root.innerHTML = `${head}<div class="en-loading"><span class="spin"></span></div>`;
    const pool = [];
    for (const t of V) { const L = await this.lesson(t.id); if (!L) continue; L.quiz.forEach((q) => pool.push({ L, q })); (L.parse || []).forEach((p) => pool.push({ L, p })); }
    if (!$('#nhRoot')) return;
    const bySkill = {}; this.shuffle(pool).forEach((x) => { const k = x.p ? 'parse' : x.q.skill; (bySkill[k] = bySkill[k] || []).push(x); });
    const pick = []; let r = 0; while (pick.length < Math.min(12, pool.length)) { const ks = Object.keys(bySkill).filter((k) => bySkill[k].length); if (!ks.length) break; const k = ks[r++ % ks.length]; pick.push(bySkill[k].shift()); }
    const res = {};
    root.innerHTML = `${head}<div class="nh-acts">${pick.map((x, i) => x.q ? `<div class="sr-card"><div class="sr-q nh-tq" data-i="${i}"><div class="sr-qt"><span>${esc(this.SKILL[x.q.skill])}</span><em>${esc(x.L.t)}</em></div><p class="sr-qq">${esc(x.q.q)}</p><div class="sr-opts">${this.shuffle(x.q.o.map((_, y) => y)).map((y) => `<button type="button" class="sr-opt" data-o="${y}">${esc(x.q.o[y])}</button>`).join('')}</div><div class="sr-fb" hidden></div></div></div>`
      : `<div class="sr-card nh-tp" data-i="${i}"><div class="sr-qt"><span>${esc(this.SKILL.parse)}</span><em>${esc(x.L.t)}</em></div>${this.actHtml({ ...x.L, parse: [x.p] }, { k: 'parse', tag: '', t: '' }, 0).replace(/^<section[^>]*>/, '').replace(/<\/section>$/, '')}</div>`).join('')}</div><div id="nhTRes"></div>`;
    const finish = () => {
      if (Object.keys(res).length < pick.length) return;
      const sk = {}; pick.forEach((x, i) => { const k = x.p ? 'parse' : x.q.skill; sk[k] = sk[k] || [0, 0]; sk[k][1]++; if (res[i]) sk[k][0]++; });
      const ok = Object.values(res).filter(Boolean).length, pct = Math.round(100 * ok / pick.length);
      S2.tests.unshift({ at: Date.now(), p: pct, sk }); S2.tests = S2.tests.slice(0, 20); this.log('test'); this.save();
      $('#nhTRes').innerHTML = `<section class="sr-card sr-res rise"><div class="ts-score" style="--p:${pct}%"><b class="num">${Q.ar(pct)}٪</b></div><h2>${tr('نتيجتك حسب المهارة', 'Résultat par compétence')}</h2><div class="nh-skills">${Object.entries(sk).map(([k, [a, b]]) => `<div><span>${esc(this.SKILL[k])}</span><i style="--p:${Math.round(100 * a / b)}%"></i><b class="num">${Q.ar(a)}/${Q.ar(b)}</b></div>`).join('')}</div><a class="btn btn-primary" href="${this.R}">${tr('العودة', 'Retour')}</a></section>`;
      $('#nhTRes').scrollIntoView({ behavior: 'smooth' });
    };
    root.querySelectorAll('.nh-tq').forEach((el) => el.addEventListener('click', (e) => { const o = e.target.closest('.sr-opt'); if (!o || el.dataset.done) return; el.dataset.done = 1; const x = pick[+el.dataset.i], ok = +o.dataset.o === x.q.a; o.classList.add(ok ? 'right' : 'wrong'); if (!ok) el.querySelector(`.sr-opt[data-o="${x.q.a}"]`).classList.add('right'); $$('.sr-opt', el).forEach((b) => b.disabled = true); this.fb(el, ok, esc(x.q.why)); res[+el.dataset.i] = ok; finish(); }));
    root.querySelectorAll('.nh-tp').forEach((card) => { const i = +card.dataset.i, x = pick[i]; this.actBind(card, { ...x.L, parse: [x.p], act: [{ k: 'parse' }] }, (ok) => { res[i] = ok; finish(); }); });
  },

  /* ---------- الدفتر ---------- */
  noteText(L) {
    const n = L.note, o = [`✍️ ${L.t}`, '', `⭐ القاعدة: ${n.rule}`, '', `📌 التعريف: ${n.def}`];
    if (n.cond.length) { o.push('', '🔹 شروط وتفاصيل مهمة:'); n.cond.forEach((x) => o.push(`   • ${x}`)); }
    if (n.ex.length) { o.push('', '🧩 أمثلة:'); n.ex.forEach((x) => o.push(`   • ${x}`)); }
    if (n.exc.length) { o.push('', '⚠️ استثناءات وتنبيهات:'); n.exc.forEach((x) => o.push(`   • ${x}`)); }
    if (n.mist.length) { o.push('', '✗ أخطاء أتجنبها:'); n.mist.forEach((x) => o.push(`   • ${x}`)); }
    o.push('', `📚 ${L.refs.map((r) => this.short(r.src) + ' (' + r.loc + ')').join('؛ ')}`);
    return o.join('\n');
  },
  notebook(root, id) {
    const S2 = this.load();
    if (id && S2.notes[id]) {
      const n = S2.notes[id];
      root.innerHTML = `${pageHead('📓 ' + esc(n.t), tr('دفتري', 'Mon cahier'), `${this.R}/nb`)}<section class="sr-card rise"><textarea class="input sr-note-ta" id="nhNote" dir="rtl" rows="16">${esc(n.text)}</textarea><label class="sr-lbl">${tr('✍️ ملاحظاتي', '✍️ Mes notes')}</label><textarea class="input" id="nhMine" dir="rtl" rows="3">${esc(n.mine || '')}</textarea>
        <div class="sr-ntools"><button type="button" class="chip" data-n="save">💾 ${tr('حفظ', 'Enregistrer')}</button><button type="button" class="chip" data-n="copy">📋 ${tr('نسخ', 'Copier')}</button><a class="chip" href="${this.R}/l.${id}">📖 ${tr('افتح الدرس', 'Ouvrir la leçon')}</a></div></section>`;
      root.onclick = async (e) => { const b = e.target.closest('[data-n]'); if (!b) return; if (b.dataset.n === 'save') { n.text = $('#nhNote').value; n.mine = $('#nhMine').value; n.at = Date.now(); this.save(); UI.toast(tr('حُفظ ✓', 'Enregistré ✓')); } if (b.dataset.n === 'copy') { try { await navigator.clipboard.writeText($('#nhNote').value + ($('#nhMine').value.trim() ? '\n\n✍️ ' + $('#nhMine').value : '')); UI.toast(tr('نُسخ ✓', 'Copié ✓')); } catch (er) {} } };
      return;
    }
    const L = Object.entries(S2.notes).sort((a, b) => b[1].at - a[1].at);
    root.innerHTML = `${pageHead('📓 ' + tr('ماذا أدوّن؟ — دفتري', 'Mon cahier'), tr('ملخصات دروسك المحفوظة', 'Vos fiches'), this.R)}
      ${L.length ? `<div class="sr-unit">${L.map(([k, n]) => `<a class="sr-les" href="${this.R}/nb.${k}"><span class="sr-dot">📝</span><div><b>${esc(n.t)}</b><small>${new Date(n.at).toLocaleDateString(lang() === 'ar' ? 'ar' : 'fr')}</small></div></a>`).join('')}</div>`
        : emptyState('notebook', 'ai', tr('دفترك فارغ', 'Cahier vide'), tr('في آخر كل درس خطوة «ماذا أدوّن؟» فيها ملخص محقّق تعدّله وتحفظه.', 'Chaque leçon se termine par une fiche à enregistrer.'), '')}`;
  },

  /* ---------- التقدّم ---------- */
  progress(root) {
    const S2 = this.load(), V = this.verified(), sk = {};
    Object.values(S2.quiz).forEach((arr) => (arr[0]?.sk || []).forEach(([k, v]) => { sk[k] = sk[k] || [0, 0]; sk[k][1]++; sk[k][0] += v; }));
    S2.tests.slice(0, 3).forEach((t) => Object.entries(t.sk).forEach(([k, [a, b]]) => { sk[k] = sk[k] || [0, 0]; sk[k][0] += a; sk[k][1] += b; }));
    root.innerHTML = `${pageHead('📊 ' + tr('تقدّمي في النحو', 'Ma progression'), tr('الإتقان يُقاس بالفهم والتطبيق والمراجعة، لا بعدد الدروس المفتوحة', 'Mesuré par la compréhension, pas par les leçons ouvertes'), this.R)}
      <div class="sr-stats rise">${[1, 2, 3].map((l) => `<div><b class="num">${Q.ar(V.filter((t) => this.lv(t.id) >= l).length)}</b><span>${tr(...this.LV[l])}</span></div>`).join('')}<div><b class="num">${Q.ar(this.dueCount())}</b><span>${tr('للمراجعة اليوم', 'à réviser')}</span></div></div>
      <h3 class="sr-h3">${tr('حسب المهارة', 'Par compétence')}</h3>
      ${Object.keys(sk).length ? `<div class="sr-card nh-skills">${Object.entries(sk).map(([k, [a, b]]) => `<div><span>${esc(this.SKILL[k] || k)}</span><i style="--p:${Math.round(100 * a / b)}%"></i><b class="num">${Q.ar(Math.round(100 * a / b))}٪</b></div>`).join('')}</div>` : `<p class="hint">${tr('تظهر هنا نتائجك بعد أول تقييم.', 'Vos résultats apparaîtront ici.')}</p>`}
      <h3 class="sr-h3">${tr('الدروس', 'Leçons')}</h3>
      <div class="sr-unit">${V.map((t) => { const q = S2.quiz[t.id] || [], a = S2.act[t.id]; return `<a class="sr-les l${this.lv(t.id)}" href="${this.R}/l.${t.id}"><span class="sr-dot">${['○', '📖', '💡', '🧠'][this.lv(t.id)]}</span><div><b>${esc(t.t)}</b><small>${tr(...this.LV[this.lv(t.id)])}${q.length ? ` · ${tr('أفضل تقييم', 'meilleur')} ${Q.ar(Math.max(...q.map((x) => x.p)))}٪` : ''}${a ? ` · ${tr('تدريب', 'pratique')} ${Q.ar(Math.round(100 * a.ok / a.n))}٪` : ''}</small></div></a>`; }).join('')}</div>`;
  },

  /* ---------- المصادر والتحقق ---------- */
  sources(root) {
    const D = this.data, all = D.stages.flatMap((s) => s.topics);
    root.innerHTML = `${pageHead('📚 ' + tr('المصادر وطريقة التحقق', 'Sources et vérification'), '', this.R)}
      <section class="sr-card rise"><h2>${tr('كيف نتحقق', 'Méthode')}</h2><p>${esc(D.method)}</p><p class="hint">${tr(`آخر بناء للمحتوى: ${D.built} · ${all.filter((t) => t.st === 'verified').length} درساً محققاً · ${all.filter((t) => t.st !== 'verified').length} موضوعاً قيد التحقق`, '')}</p></section>
      <section class="sr-card rise"><h2>${tr('المصادر', 'Sources')}</h2><ul class="nh-refs">${Object.values(D.sources).map((s) => `<li><b>${esc(s.t)}</b> — ${esc(s.a)}<br><small>${esc(s.ed)}</small><br>${s.st === 'consulted' ? `<span class="good">✓ ${tr('نصه متاح ومطابَق', 'consulté')}</span>` : `<span class="bad">✗ ${esc(s.why || '')}</span>`} · <a href="${s.url}" target="_blank" rel="noopener">${tr('الكتاب في الشاملة', 'Shamela')}</a></li>`).join('')}</ul></section>
      <section class="sr-card rise"><h2>${tr('ما الذي لم يكتمل بعد', 'En attente')}</h2><ul class="nh-refs">${all.filter((t) => t.st !== 'verified').map((t) => `<li><a href="${this.R}/p.${t.id}">${esc(t.t)}</a> <small>(${tr('المرحلة', 'étape')} ${Q.ar(t.stage)})</small></li>`).join('')}</ul></section>
      <section class="sr-card rise"><h2>${tr('وجدت خطأً؟', 'Une erreur ?')}</h2><p>${tr('إن وجدت في درس خطأً علمياً أو نقلاً لا يطابق مصدره، أبلغنا من زر «أبلغ عن خطأ علمي» داخل الدرس. التصحيح يُنشر بإصدار جديد للدرس، ولا يمس تقدّمك ولا ملاحظاتك.', 'Signalez-la depuis la leçon ; la correction ne touche pas votre progression.')}</p></section>`;
  },
  report(L) { return `mailto:ahmeeeedyasin@gmail.com?subject=${encodeURIComponent(`[النحو] ملاحظة علمية: ${L.t} (${L.id} v${L.v})`)}&body=${encodeURIComponent('الموضع في الدرس:\n\nالملاحظة:\n\nالمصدر الذي يؤيد الملاحظة (الكتاب والباب أو الصفحة):\n')}`; },

  /* ---------- المعلم الذكي (اختياري) ---------- */
  ctx(L) {
    if (!L) return '';
    const o = [`# الدرس المحقّق: ${L.t} (المستوى: ${L.lvl})`, '## التعريفات المنقولة بنصها:'];
    L.defs.concat(L.defs2 || []).forEach((d) => o.push(`- «${d.q}» — ${this.short(d.src)}، ${d.loc}`));
    o.push('## الشرح المعتمد:'); L.body.forEach((p) => o.push(p));
    if (L.diff) { o.push(`## مسألة خلافية: ${L.diff.t}`); L.diff.items.forEach((d) => o.push(`- ${d.who}: «${d.q}» (${this.short(d.src)}، ${d.loc})`)); o.push(L.diff.level); }
    o.push('## أمثلة محققة:'); L.ex.forEach((e) => o.push(`- ${e.s} (${this.short(e.src)}، ${e.loc})`));
    o.push('## تحليلات معتمدة:'); L.an.forEach((a) => o.push(`- ${a.s}: ${a.steps.join(' ')}`));
    (L.parse || []).forEach((p) => o.push(`- إعراب «${p.s}»: ${p.w.map((w) => `${w.w}: ${w.role}، ${w.case}، ${w.sign}`).join('؛ ')}`));
    o.push('## أخطاء شائعة:'); L.mist.forEach((m) => o.push(`- ${m.m} ← ${m.c}`));
    o.push('## الخلاصة:'); L.sum.forEach((x) => o.push(`- ${x}`));
    o.push(`## مراجع الدرس: ${L.refs.map((r) => `${this.short(r.src)} (${r.loc})`).join('؛ ')}`);
    return o.join('\n');
  },
  ask(L, preset) {
    const S2 = this.load(), V = this.data ? this.verified() : [];
    const known = V.filter((t) => this.lv(t.id) >= 2).map((t) => t.t), weak = V.filter((t) => this.lv(t.id) === 1).map((t) => t.t);
    const sys = `أنت «معلم النحو» في أكاديمية النحو بتطبيق ارتقِ: معلم صبور يعلّم بالأسئلة الموجِّهة.
طريقتك: (1) اسأل الطالب سؤالاً يقوده إلى الجواب قبل أن تكشفه. (2) إذا أخطأ فساعده على اكتشاف خطئه بنفسه، ثم بيّن لماذا كان صواباً أو خطأً. (3) قدّم الأمثلة من أمثلة الدرس المحققة أولاً. (4) إن لاحظت نقصاً في متطلب سابق فنبّه إليه.
قيود علمية صارمة لا تُخالف:
- مصدرك الأول والوحيد في الأحكام: «محتوى الدرس المحقق» أدناه ومراجعه المذكورة. أنت لست مرجعاً مستقلاً.
- لا تخترع اقتباساً ولا تنسب قولاً أو صفحة إلى كتاب أو عالم. إن ذكرت مرجعاً فاذكر فقط ما في «مراجع الدرس».
- إذا سُئلت عمّا لا يغطيه الدرس فقل بوضوح: «هذا خارج ما تحققنا منه في الدرس؛ يحتاج تحققاً علمياً من مصدر معتمد» ثم ساعد بما في الدرس فقط إن أمكن.
- ميّز صراحة بين «جواب من الدرس المحقق» و«جواب يحتاج تحققاً».
- لا تخالف محتوى الدرس. إن رأيت فيه ما يبدو خطأً فلا تصححه من عندك: قل «قد يكون هنا ما يستحق المراجعة العلمية» واقترح على الطالب زر «أبلغ عن خطأ علمي».
- إن لم تكن متأكداً فقل «لا أعرف يقيناً» ولا تختلق شرحاً.
- ما تولّده من شرح أو تمارين هو مساعدة مؤقتة، وليس جزءاً من المنهج.
- اكتب بعربية فصيحة سهلة تناسب مستوى الطالب، بإيجاز، واضبط بالشكل أواخر الكلمات في الأمثلة.
الطالب: درس وفهم: ${known.join('، ') || 'لا شيء بعد'}؛ بدأ ولم يُتقن: ${weak.join('، ') || 'لا شيء'}.
${L ? '\nمحتوى الدرس المحقق:\n' + this.ctx(L) : '\nلا يوجد درس محدد مفتوح: أجب فقط عن تنظيم الدراسة واختيار الدرس التالي من المنهج، وكل حكم نحوي خارج الدروس المحققة يحتاج تحققاً.'}`;
    const chips = L ? [['سؤال موجِّه', 'اطرح عليّ سؤالاً موجِّهاً واحداً يختبر فهمي لهذا الدرس، ولا تذكر الجواب حتى أجيب.'], ['لم أفهم التعريف', 'لم أفهم التعريف. اشرحه لي بخطوات صغيرة مع مثال من أمثلة الدرس.'], ['لماذا؟', 'اختر مثالاً من الدرس واسألني لماذا جاءت الكلمة بهذه الحركة، ثم صحّح تعليلي.'], ['الفرق بين', 'ما الفرق بين مفهومين في هذا الدرس قد أخلط بينهما؟ اسألني أولاً.']]
      : [['ماذا أدرس الآن؟', 'بحسب ما أتقنته، ما الدرس الذي أبدأ به الآن ولماذا؟']];
    const hist = [];
    UI.modal({ title: `🤖 ${tr('معلم النحو', 'Professeur de grammaire')}`, className: 'sr-askm',
      body: `<div class="sr-chat" id="nhC"><p class="muted sm">${tr('يعتمد على الدرس المحقق المفتوح فقط، ويقول «يحتاج تحققاً» لما خرج عنه. اختياري تماماً: كل الأكاديمية تعمل بدونه.', 'S’appuie uniquement sur la leçon vérifiée. Facultatif.')}</p></div>
        <div class="chip-row sr-achips">${chips.map(([l, q]) => `<button type="button" class="chip sm" data-q="${esc(q)}">${l}</button>`).join('')}</div>
        <div class="sr-ain"><textarea class="input" id="nhQ" rows="2" dir="auto" placeholder="${tr('اكتب سؤالك أو جوابك…', 'Votre question…')}"></textarea><button type="button" class="btn btn-primary" id="nhS">${ic('chev', 20, lang() === 'ar' ? 'class="flip"' : '')}</button></div>
        ${AI.hasKey() ? '' : `<p class="hint">${tr('يحتاج مفتاح Gemini المجاني (من صفحة صاحبي).', 'Clé Gemini requise.')}</p>`}`,
      onMount: (m) => {
        const chat = m.querySelector('#nhC'), inp = m.querySelector('#nhQ'), btn = m.querySelector('#nhS');
        const send = async (text) => {
          text = String(text || '').trim(); if (!text || btn.disabled) return;
          if (!AI.hasKey()) { UI.toast(tr('أضف مفتاح Gemini من صفحة صاحبي', 'Ajoutez votre clé Gemini'), 'error'); return; }
          if (!hist.length) chat.innerHTML = '';
          hist.push({ role: 'user', text }); chat.insertAdjacentHTML('beforeend', `<div class="sr-m user">${esc(text)}</div>`);
          const box = document.createElement('div'); box.className = 'sr-m model'; box.innerHTML = '<span class="spin"></span>'; chat.appendChild(box); inp.value = ''; btn.disabled = true;
          try { let acc = ''; const out = await AI.generate({ tool: 'nahw', system: sys, messages: hist.slice(-10), onDelta: (d) => { acc += d; box.innerHTML = `<div class="md">${MD.render(acc)}</div>`; chat.scrollTop = chat.scrollHeight; } }); const txt = out || acc; hist.push({ role: 'model', text: txt }); box.innerHTML = `<div class="md">${MD.render(txt)}</div><small class="muted">${tr('🤖 شرح مساعد — ليس جزءاً من المنهج المحقق', '🤖 Aide IA — hors programme vérifié')}</small>`; }
          catch (e) { hist.pop(); box.remove(); chat.lastElementChild?.remove(); if (e?.kind !== 'douro') UI.toast(e?.kind === 'nokey' ? tr('أضف مفتاح Gemini', 'Clé requise') : (e?.message || tr('الخدمة غير متاحة الآن', 'Service indisponible')), 'error'); }
          btn.disabled = false; chat.scrollTop = chat.scrollHeight;
        };
        btn.onclick = () => send(inp.value); inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(inp.value); } });
        m.querySelector('.sr-achips').addEventListener('click', (e) => { const c = e.target.closest('[data-q]'); if (c) send(c.dataset.q); });
        if (preset) { inp.value = preset; }
      } });
  }
});

Mod.ready('nahw');
