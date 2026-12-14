/* ارتقِ v4.8.0 — وحدة: أكاديمية السيرة النبوية
   تُحمَّل فقط عند فتح هذا القسم (انظر Mod في index.html). لا تعدّل هنا مباشرة دون تحديث رقم الإصدار. */
(() => { const s = document.createElement('style'); s.dataset.mod = 'sira'; s.textContent = ".sr-hero{display:flex;align-items:center;gap:16px;padding:18px;border-radius:22px;margin-bottom:12px;color:#F6F1E3;\n  background:radial-gradient(120% 140% at 100% 0%,#2E7D68 0%,#17483D 55%,#0F2F29 100%);box-shadow:0 14px 34px -18px rgba(15,47,41,.8);position:relative;overflow:hidden}.sr-hero::after{content:\"\";position:absolute;inset:auto -40px -60px auto;width:180px;height:180px;border-radius:50%;border:1px solid rgba(232,200,110,.25);box-shadow:0 0 0 18px rgba(232,200,110,.06),0 0 0 40px rgba(232,200,110,.04)}.sr-hi{display:flex;flex-direction:column;gap:4px;min-width:0;position:relative;z-index:1}.sr-hi b{font-size:19px}.sr-hi span{font-size:13px;opacity:.85}.sr-steps{display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin-top:6px;font-size:11.5px}.sr-steps i{font-style:normal;padding:2px 8px;border-radius:99px;background:rgba(255,255,255,.1);opacity:.65}.sr-steps i.on{background:#E8C86E;color:#1B2B26;opacity:1;font-weight:700}.sr-steps em{font-style:normal;opacity:.5}.sr-next{display:flex;align-items:center;gap:12px;padding:14px 16px;border-radius:18px;background:var(--surface);border:1px solid var(--line);margin-bottom:10px;color:var(--text);box-shadow:var(--shadow-sm,0 2px 8px rgba(0,0,0,.05))}.sr-next>span{width:44px;height:44px;flex:none;border-radius:14px;display:grid;place-items:center;font-size:18px;color:#fff;background:linear-gradient(160deg,#2E7D68,#17483D)}.sr-next div{flex:1;display:flex;flex-direction:column;min-width:0}.sr-next small{color:var(--brand);font-weight:700;font-size:12px}.sr-next b{font-size:16px}.sr-next em{font-style:normal;color:var(--muted);font-size:12.5px}.sr-next.done>span{background:linear-gradient(160deg,#E8C86E,#B8860B)}.sr-due{display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:18px;margin-bottom:12px;background:color-mix(in srgb,var(--gold,#D4A017) 14%,var(--surface));border:1px solid color-mix(in srgb,var(--gold,#D4A017) 40%,transparent);color:var(--text)}.sr-due>span{min-width:44px;height:44px;border-radius:14px;display:grid;place-items:center;font-size:20px;font-weight:800;background:#B8860B;color:#fff}.sr-due div{flex:1;display:flex;flex-direction:column}.sr-due small{color:var(--muted)}.sr-stage{background:var(--surface);border:1px solid var(--line);border-radius:18px;margin-bottom:10px;overflow:hidden}.sr-stage>summary{list-style:none;display:flex;align-items:center;gap:10px;padding:12px 14px;cursor:pointer;position:relative}.sr-stage>summary::-webkit-details-marker{display:none}.sr-sico{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;font-size:20px;background:var(--surface-2);flex:none}.sr-stage summary div{flex:1;display:flex;flex-direction:column;min-width:0}.sr-stage summary small{color:var(--muted);font-size:12px}.sr-mini{position:absolute;inset:auto 14px 0 14px;height:3px;border-radius:3px;background:linear-gradient(90deg,var(--brand) var(--p),transparent 0)}[dir=\"rtl\"] .sr-mini{background:linear-gradient(270deg,var(--brand) var(--p),transparent 0)}.sr-unit{padding:4px 10px 10px}.sr-uh{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 6px 4px;font-size:12.5px;color:var(--muted);font-weight:700}.sr-told{font-style:normal;color:#15803D}.sr-les{display:flex;align-items:center;gap:10px;padding:9px 8px;border-radius:12px;color:var(--text)}.sr-les:hover{background:var(--surface-2)}.sr-les.cur{background:color-mix(in srgb,var(--brand) 9%,transparent);box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--brand) 40%,transparent)}.sr-dot{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;flex:none;font-size:13px;font-weight:700;background:var(--surface-2);color:var(--muted)}.sr-les.l1 .sr-dot,.sr-les.l2 .sr-dot{background:#E8F5EF}.sr-les.l3 .sr-dot{background:#FDF3D7}.sr-les.l4 .sr-dot{background:#E8C86E}.sr-les div{flex:1;display:flex;flex-direction:column;min-width:0}.sr-les b{font-size:14px;font-weight:600}.sr-les small{color:var(--muted);font-size:11.5px}.sr-les em{font-style:normal;font-size:11.5px;color:var(--muted);white-space:nowrap}.sr-note{margin:14px 4px}.sr-bar{height:6px;border-radius:99px;background:var(--surface-3);overflow:hidden;margin:2px 0 8px}.sr-bar i{display:block;height:100%;background:linear-gradient(90deg,#2E7D68,#E8C86E);transition:width .35s}.sr-crumbs{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;margin-bottom:10px;padding-bottom:2px}.sr-crumbs::-webkit-scrollbar{display:none}.sr-crumbs button{flex:none;padding:4px 10px;border-radius:99px;font-size:12px;background:var(--surface);border:1px solid var(--line);color:var(--muted)}.sr-crumbs button.past{color:var(--brand);border-color:color-mix(in srgb,var(--brand) 35%,transparent)}.sr-crumbs button.on{background:var(--brand);color:#fff;border-color:transparent}.sr-crumbs button[disabled]{opacity:.45}.sr-card{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:18px;margin-bottom:12px}.sr-card h2{font-size:18px;margin:0 0 10px}.sr-meta{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}.sr-meta span{padding:4px 10px;border-radius:99px;background:var(--surface-2);font-size:12.5px}.sr-meta .good{color:#15803D}.sr-lead{font-size:16.5px;line-height:1.9}.sr-plan{margin-top:12px;padding:12px 14px;border-radius:14px;background:var(--surface-2)}.sr-plan ul{margin:6px 0 0;padding-inline-start:20px;line-height:1.9}.sr-story p{font-size:16.5px;line-height:2.05;margin:0 0 12px;text-align:justify}.sr-story mark{background:color-mix(in srgb,#E8C86E 35%,transparent);color:inherit;padding:0 3px;border-radius:5px}.sr-inline{border-radius:20px;padding:12px;margin-bottom:12px;background:color-mix(in srgb,var(--brand) 7%,var(--surface));border:1px dashed color-mix(in srgb,var(--brand) 40%,transparent)}.sr-ilh{font-weight:800;color:var(--brand);margin:0 4px 8px;font-size:14px}.sr-tl{list-style:none;margin:0;padding:0 18px 0 0;position:relative}[dir=\"ltr\"] .sr-tl{padding:0 0 0 18px}.sr-tl::before{content:\"\";position:absolute;top:6px;bottom:6px;inset-inline-start:5px;width:2px;background:linear-gradient(#2E7D68,#E8C86E);border-radius:2px}.sr-tl li{position:relative;padding:0 0 14px;animation:srIn .4s both;animation-delay:calc(var(--i,0)*70ms)}.sr-tl li::before{content:\"\";position:absolute;inset-inline-start:-18px;top:6px;width:12px;height:12px;border-radius:50%;background:var(--surface);border:3px solid #2E7D68}.sr-tld{display:block;font-size:12px;color:#B8860B;font-weight:700}.sr-tl b{font-weight:600;line-height:1.7}.sr-tl.sm li{padding-bottom:8px}.sr-tl.sm b{font-size:13.5px}.sr-flips{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}.sr-flip{min-height:84px;padding:12px;border-radius:16px;background:linear-gradient(160deg,#F4FAF7,#E8F5EF);border:1px solid #CFE7DC;color:#17483D;display:flex;flex-direction:column;justify-content:center;gap:6px;text-align:center;font:inherit;cursor:pointer;transition:transform .25s}.sr-flip b{font-size:14.5px}.sr-flip span{display:none;font-size:13px;line-height:1.6;color:var(--text)}.sr-flip.on{background:var(--surface);transform:scale(1.02)}.sr-flip.on span{display:block}.sr-flip.place{background:linear-gradient(160deg,#FFFBEF,#FBF3DA);border-color:#EEDDA8;color:#7A5800}.sr-h4{font-size:15px;margin:16px 0 8px}.sr-facts{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}.sr-facts li{padding:10px 12px;border-radius:14px;background:var(--surface-2);border-inline-start:4px solid #2E7D68}.sr-facts li.g-h{border-color:#0EA5E9}.sr-facts li.g-m{border-color:#B8860B}.sr-facts li.g-k{border-color:#F59E0B}.sr-facts li.g-d{border-color:#DC2626;opacity:.85}.sr-facts p{margin:0 0 6px;font-weight:600;line-height:1.7}.sr-facts div{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.sr-facts small{color:var(--muted);font-size:11.5px}.sr-g{display:inline-block;padding:2px 8px;border-radius:99px;font-size:11px;font-weight:800;background:#DCFCE7;color:#166534}.sr-g.g-h{background:#E0F2FE;color:#075985}.sr-g.g-m{background:#FEF3C7;color:#7A5800}.sr-g.g-k{background:#FFEDD5;color:#9A3412}.sr-g.g-d{background:#FEE2E2;color:#991B1B}.sr-legend{margin-top:12px;font-size:13px}.sr-legend summary{cursor:pointer;color:var(--brand);font-weight:700}.sr-legend p{margin:6px 0;line-height:1.7}.sr-ibar{margin:0;padding-inline-start:20px;line-height:1.95}.sr-ibar li{margin-bottom:6px}.sr-sum{margin-top:12px;padding:12px 14px;border-radius:14px;background:color-mix(in srgb,#E8C86E 18%,var(--surface))}.sr-sum p{margin:4px 0 0;line-height:1.9}.sr-src{margin-top:12px;font-size:13px}.sr-src ul{margin:4px 0 0;padding-inline-start:18px;color:var(--muted);line-height:1.8}.sr-q .sr-qt{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}.sr-qt span{font-size:12px;font-weight:800;color:var(--brand);background:color-mix(in srgb,var(--brand) 10%,transparent);padding:2px 10px;border-radius:99px}.sr-qq{font-size:16.5px;font-weight:700;line-height:1.8;margin:6px 0 12px}.sr-opts.tf{flex-direction:row}.sr-opts.tf .sr-opt{flex:1;text-align:center}.sr-fill{display:flex;gap:8px}.sr-fill .input{flex:1}.sr-ordpool{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}.sr-oi{padding:8px 12px;border-radius:12px;border:1.5px dashed var(--line-2);background:var(--surface-2);font:inherit;color:var(--text);cursor:pointer;text-align:start}.sr-ordans{margin:0 0 10px;padding-inline-start:24px;min-height:12px}.sr-ordans li{padding:8px 10px;margin-bottom:6px;border-radius:12px;background:color-mix(in srgb,var(--brand) 8%,var(--surface));border:1px solid color-mix(in srgb,var(--brand) 25%,transparent)}.sr-ordans li.right{background:#DCFCE7;border-color:#16A34A}.sr-ordans li.wrong{background:#FEE2E2;border-color:#DC2626}.sr-reveal{width:100%}.sr-ans{padding:12px;border-radius:14px;background:var(--surface-2);margin-top:8px}.sr-ans p{margin:0 0 10px;line-height:1.9;font-weight:600}.sr-note-ta{font-family:inherit;line-height:1.9;font-size:14.5px;white-space:pre-wrap}.sr-lbl{display:block;margin:12px 2px 6px;font-weight:700;font-size:14px}.sr-nb{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:10px 12px;margin-top:10px}.sr-nb summary{display:flex;justify-content:space-between;gap:8px;cursor:pointer;list-style:none}.sr-nb summary small{color:var(--muted)}.sr-nb[open] summary{margin-bottom:10px}.sr-narr{font-size:15.5px;line-height:1.95}.sr-warn{padding:10px 12px;border-radius:14px;background:#FFFBEB;color:#92400E;margin-bottom:10px;font-size:13.5px}.sr-nscore{display:flex;justify-content:center;gap:18px;margin-bottom:10px}.sr-check{list-style:none;padding:0;margin:12px 0 0;display:flex;flex-direction:column;gap:6px}.sr-check li{display:flex;gap:10px;align-items:flex-start;padding:8px 10px;border-radius:12px;background:var(--surface-2)}.sr-check li>span{font-weight:800;width:20px;text-align:center}.sr-check li.hit>span{color:#16A34A}.sr-check li.miss{background:#FEF2F2}.sr-check li.miss>span{color:#DC2626}.sr-check div{display:flex;flex-direction:column}.sr-check small{color:var(--muted);font-size:11.5px}.sr-tlb{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:10px 12px;margin-bottom:8px}.sr-tlh{display:flex;align-items:baseline;gap:8px;color:var(--text);margin-bottom:8px}.sr-tlh small{color:var(--muted);font-size:12px;flex:1}.sr-tlh em{font-style:normal;color:#15803D}.sr-dist div{display:grid;grid-template-columns:96px 1fr 28px;align-items:center;gap:8px;margin-bottom:8px;font-size:13px}.sr-dist i{height:8px;border-radius:99px;background:linear-gradient(90deg,#2E7D68 var(--p),var(--surface-3) 0)}[dir=\"rtl\"] .sr-dist i{background:linear-gradient(270deg,#2E7D68 var(--p),var(--surface-3) 0)}[data-theme=\"dark\"] .sr-flip{background:linear-gradient(160deg,#173A32,#122E28);border-color:#24564A;color:#A7E3D0}[data-theme=\"dark\"] .sr-flip.place{background:linear-gradient(160deg,#3A3017,#2A2412);border-color:#5A4A1E;color:#E2C46A}[data-theme=\"dark\"] .sr-les.l1 .sr-dot,[data-theme=\"dark\"] .sr-les.l2 .sr-dot{background:#173A32}[data-theme=\"dark\"] .sr-les.l3 .sr-dot{background:#3A3017}[data-theme=\"dark\"] .sr-check li.miss{background:#3B1414}[data-theme=\"dark\"] .sr-warn{background:#3A2A0A;color:#FCD34D}[data-theme=\"dark\"] .sr-g{background:#14532D;color:#DCFCE7}[data-theme=\"dark\"] .sr-g.g-h{background:#0C4A6E;color:#E0F2FE}[data-theme=\"dark\"] .sr-g.g-m{background:#4A3A0A;color:#FDE68A}[data-theme=\"dark\"] .sr-g.g-k{background:#4A2508;color:#FED7AA}[data-theme=\"dark\"] .sr-g.g-d{background:#4A0F0F;color:#FECACA}.sr-askline{display:flex;justify-content:flex-end;margin:-4px 0 10px}"; document.head.appendChild(s); })();
Object.assign(SIRA, {
  INT: [0, 1, 3, 7, 14, 30],
  LV: [['لم يبدأ', 'Non commencé'], ['قارئ', 'Lecteur'], ['فاهم', 'Compris'], ['حافظ', 'Mémorisé'], ['راوٍ', 'Narrateur']],
  ensure() {
    if (this.data) return Promise.resolve(this.data);
    if (!this._p) this._p = fetch('sira.json').then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then((d) => {
      this.data = d; this.byId = {}; d.lessons.forEach((l, i) => { l.i = i; this.byId[l.id] = l; });
      this.unitOf = {}; this.stageOf = {}; d.stages.forEach((s) => s.units.forEach((u) => u.lessons.forEach((id) => { this.unitOf[id] = u; this.stageOf[id] = s; })));
      return d;
    }).catch((e) => { this._p = null; throw e; });
    return this._p;
  },
  save() { try { localStorage.setItem(this.KEY, JSON.stringify(this.st)); } catch (e) { UI.toast(tr('مساحة التخزين ممتلئة', 'Stockage plein'), 'error'); } },
  logAdd(t, id, s) { const S2 = this.st; S2.log.unshift({ at: Date.now(), t, id, s }); S2.log = S2.log.slice(0, 200); },
  addDays(n) { const d = new Date(); d.setDate(d.getDate() + n); return dayKey(d); },
  norm(t) {
    return String(t || '').replace(/[ؐ-ًؚ-ٰٟۖ-ۭـ]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[^ء-ي0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  },
  shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  /* ---------- مستوى الإتقان لكل درس ---------- */
  level(id) {
    const S2 = this.st; if (!S2.done[id]) return 0;
    const u = this.unitOf?.[id]; if (u && S2.narr[u.id]?.pass) return 4;
    const q = (S2.quiz[id] || [])[0], understood = q && q.s / q.n >= 0.7;
    if (!understood) return 1;
    const items = Object.entries(S2.srs).filter(([k]) => k.startsWith(id + ':c'));
    if (items.length && items.every(([, v]) => v.b >= 3)) return 3;
    return 2;
  },
  mastery() { const L = this.data.lessons; return Math.round(100 * L.reduce((a, l) => a + this.level(l.id), 0) / (L.length * 4)); },
  title(p) { return p >= 90 ? tr('راوي السيرة 🌟', 'Narrateur de la Sîra 🌟') : p >= 65 ? tr('حافظ', 'Mémorisant') : p >= 40 ? tr('فاهم', 'Compréhension') : p >= 10 ? tr('قارئ', 'Lecteur') : tr('بداية الرحلة', 'Début du voyage'); },
  nextLesson() { const L = this.data.lessons, S2 = this.st; if (S2.last && !S2.done[S2.last.id]) return this.byId[S2.last.id]; return L.find((l) => !S2.done[l.id]) || null; },
  gradeBadge(g) { const G = this.data.grades[g]; return `<span class="sr-g g-${g}" title="${esc(G.d)}">${esc(G.t)}</span>`; },
  srcName(k) { const s = this.data.sources[k]; return s ? s.t + (s.a ? ` — ${s.a}` : '') : k; },
  view() { return `<div id="sRoot"></div>`; },
  async mount(arg = '') {
    const root = $('#sRoot'); if (!root) return;
    this.load();
    root.innerHTML = '<div class="en-loading"><span class="spin"></span></div>';
    try { await this.ensure(); } catch (e) {
      root.innerHTML = `${pageHead('🕌 ' + tr('السيرة النبوية', 'La Sîra'), '', '#/home')}<div class="card pad"><p>${tr('تعذّر تحميل محتوى السيرة. تحقق من الاتصال ثم أعد المحاولة (يُحفظ بعدها للعمل دون إنترنت).', 'Impossible de charger le contenu.')}</p><button class="btn btn-primary" id="srRetry" type="button">${tr('أعد المحاولة', 'Réessayer')}</button></div>`;
      $('#srRetry').onclick = () => this.mount(arg); return;
    }
    if (!$('#sRoot')) return;
    root.onclick = null; root.oninput = null;
    const [k, ...rest] = String(arg).split('.'), p = rest.join('.');
    if (k === 'l' && this.byId[p]) return this.lesson(root, p);
    if (k === 'review') return this.review(root, p);
    if (k === 'test') return this.test(root, p);
    if (k === 'narrate') return p ? this.narrate(root, p) : this.narrateList(root);
    if (k === 'timeline') return this.timeline(root);
    if (k === 'notes') return this.notes(root);
    if (k === 'progress') return this.progress(root);
    return this.home(root);
  },

  /* =================== الصفحة الرئيسية للقسم =================== */
  home(root) {
    const D = this.data, S2 = this.st, nx = this.nextLesson(), done = Object.keys(S2.done).length, N = D.lessons.length, m = this.mastery(), due = this.dueCount();
    const lvCls = (id) => ['', 'l1', 'l2', 'l3', 'l4'][this.level(id)];
    root.innerHTML = `${pageHead('🕌 ' + tr('السيرة النبوية الشريفة', 'La Sîra du Prophète ﷺ'), tr('تعلّمها، افهمها، احفظها… ثم ارْوِها بنفسك', 'Apprendre, comprendre, retenir… puis la raconter'), '#/home')}
      <section class="sr-hero rise">
        <div class="sr-ring" style="--p:${m}%"><b class="num">${Q.ar(m)}٪</b><small>${tr('إتقان', 'maîtrise')}</small></div>
        <div class="sr-hi"><b>${this.title(m)}</b><span>${tr(`${Q.ar(done)} من ${Q.ar(N)} درساً`, `${done}/${N} leçons`)} · ${tr(`${Q.ar(Object.values(S2.narr).filter((x) => x.pass).length)} وحدة رويتها`, `${Object.values(S2.narr).filter((x) => x.pass).length} unités racontées`)}</span>
          <div class="sr-steps">${this.LV.slice(1).map((l, i) => `<i class="${m >= [10, 40, 65, 90][i] ? 'on' : ''}">${tr(l[0], l[1])}</i>`).join('<em>›</em>')}</div></div>
      </section>
      ${nx ? `<a class="sr-next rise" style="--i:1" href="${this.R}/l.${nx.id}"><span>▶</span><div><small>${S2.last && S2.last.id === nx.id ? tr('تابع من حيث توقفت', 'Reprendre') : tr('الدرس التالي', 'Leçon suivante')}</small><b>${esc(nx.t)}</b><em>${esc(nx.date)} · ${Q.ar(nx.min)} ${tr('دقائق', 'min')}</em></div>${ic('chev', 20, 'class="flip"')}</a>`
        : `<div class="sr-next done rise"><span>🎉</span><div><b>${tr('أتممت دروس السيرة كلها!', 'Toutes les leçons terminées !')}</b><em>${tr('الآن: رسّخها بالمراجعة، ثم ارْوِ السيرة كاملة.', 'Consolidez puis racontez toute la Sîra.')}</em></div></div>`}
      ${due ? `<a class="sr-due rise" style="--i:2" href="${this.R}/review"><span class="num">${Q.ar(due)}</span><div><b>${tr('مراجعة اليوم', 'Révision du jour')}</b><small>${tr('معلومات حان وقت تثبيتها قبل أن تُنسى', 'Des informations à consolider')}</small></div>${ic('chev', 18, 'class="flip"')}</a>` : ''}
      <div class="sr-tiles rise" style="--i:3">
        <a href="${this.R}/narrate" class="sr-tile hero"><span>🎙</span><b>${tr('تحدّي الراوي', 'Défi du narrateur')}</b><small>${tr('ارْوِ الأحداث بترتيبها دون كتاب', 'Racontez sans le livre')}</small></a>
        <a href="${this.R}/timeline" class="sr-tile"><span>🧭</span><b>${tr('الخط الزمني', 'Chronologie')}</b><small>${tr('والترتيب بالسحب', 'et jeu d’ordre')}</small></a>
        <a href="${this.R}/test" class="sr-tile"><span>📝</span><b>${tr('اختبار تراكمي', 'Test cumulatif')}</b><small>${tr('من كل ما درسته', 'sur tout ce que vous avez appris')}</small></a>
        <a href="${this.R}/notes" class="sr-tile"><span>📓</span><b>${tr('دفتري', 'Mon cahier')}</b><small>${tr(`${Q.ar(Object.keys(S2.notes).length)} ملخصاً`, `${Object.keys(S2.notes).length} résumés`)}</small></a>
        <a href="${this.R}/progress" class="sr-tile"><span>📊</span><b>${tr('تقدّمي', 'Progression')}</b><small>${tr('النتائج والسجل', 'résultats et journal')}</small></a>
        <button type="button" class="sr-tile" data-sr="ask"><span>🤖</span><b>${tr('مساعد السيرة', 'Assistant Sîra')}</b><small>${tr('اسأل عمّا درسته', 'posez vos questions')}</small></button>
      </div>
      <h3 class="sr-h3">${tr('منهج الرحلة', 'Le programme')}</h3>
      ${D.stages.map((st, si) => {
        const ids = st.units.flatMap((u) => u.lessons), d = ids.filter((id) => S2.done[id]).length, open = nx ? this.stageOf[nx.id] === st : si === 0;
        return `<details class="sr-stage rise" ${open ? 'open' : ''}><summary><span class="sr-sico">${st.ico}</span><div><b>${tr('المرحلة', 'Étape')} ${Q.ar(si + 1)}: ${esc(st.t)}</b><small>${esc(st.sub)} · ${Q.ar(d)}/${Q.ar(ids.length)}</small></div><i class="sr-mini" style="--p:${Math.round(100 * d / ids.length)}%"></i></summary>
          ${st.units.map((u) => `<div class="sr-unit"><div class="sr-uh"><span>${esc(u.t)}</span>${S2.narr[u.id]?.pass ? `<em class="sr-told">🎙 ${tr('رُويت', 'racontée')}</em>` : u.lessons.every((id) => S2.done[id]) ? `<a class="chip sm" href="${this.R}/narrate.${u.id}">🎙 ${tr('ارْوِها', 'La raconter')}</a>` : ''}</div>
            ${u.lessons.map((id) => { const l = this.byId[id], lv = this.level(id); return `<a class="sr-les ${lvCls(id)} ${nx && nx.id === id ? 'cur' : ''}" href="${this.R}/l.${id}"><span class="sr-dot">${lv ? ['', '📖', '💡', '🧠', '🎙'][lv] : Q.ar(l.i + 1)}</span><div><b>${esc(l.t)}</b><small>${esc(l.date)}</small></div><em>${lv ? tr(...this.LV[lv]) : Q.ar(l.min) + tr(' د', ' min')}</em></a>`; }).join('')}</div>`).join('')}
        </details>`;
      }).join('')}
      <p class="hint sr-note">${tr('المصادر: القرآن الكريم، الصحيحان، كتب السنن، سيرة ابن هشام، زاد المعاد، الرحيق المختوم، السيرة النبوية الصحيحة للعمري. كل معلومة مُعلَّمة بدرجة ثبوتها. لا صور لذوات الأنبياء والصحابة، ولا موسيقى.', 'Sources : Coran, Sahih, Ibn Hicham, Zad al-Ma‘ad… Chaque information porte son degré d’authenticité.')}</p>`;
    root.onclick = (e) => { if (e.target.closest('[data-sr="ask"]')) this.ask(null); };
  },

  /* =================== محرّك الأسئلة (7 أنماط) =================== */
  quizHtml(q, n) {
    const T = { mcq: tr('اختر', 'Choisir'), who: tr('من الشخصية؟', 'Qui ?'), cause: tr('السبب والنتيجة', 'Cause / effet'), tf: tr('صح أم خطأ', 'Vrai ou faux'), fill: tr('أكمل الفراغ', 'Compléter'), order: tr('رتّب زمنياً', 'Ordonner'), recall: tr('استرجع من ذاكرتك', 'Rappel'), card: tr('بطاقة', 'Carte') }[q.t];
    let body = '';
    if (['mcq', 'who', 'cause'].includes(q.t)) { const ord = this.shuffle(q.o.map((_, i) => i)); body = `<div class="sr-opts">${ord.map((i) => `<button type="button" class="sr-opt" data-o="${i}">${esc(q.o[i])}</button>`).join('')}</div>`; }
    else if (q.t === 'tf') body = `<div class="sr-opts tf"><button type="button" class="sr-opt" data-o="1">✓ ${tr('صح', 'Vrai')}</button><button type="button" class="sr-opt" data-o="0">✗ ${tr('خطأ', 'Faux')}</button></div>`;
    else if (q.t === 'fill') body = `<div class="sr-fill"><input class="input" type="text" dir="rtl" autocomplete="off" placeholder="${tr('اكتب الكلمة الناقصة', 'Mot manquant')}"><button type="button" class="btn btn-primary btn-sm" data-check>${tr('تحقّق', 'Vérifier')}</button></div>`;
    else if (q.t === 'order') { const ord = this.shuffle(q.items.map((_, i) => i)); body = `<div class="sr-ordpool">${ord.map((i) => `<button type="button" class="sr-oi" data-i="${i}">${esc(q.items[i])}</button>`).join('')}</div><ol class="sr-ordans"></ol><div class="row-btns"><button type="button" class="btn btn-ghost btn-sm" data-undo>↺ ${tr('تراجع', 'Annuler')}</button><button type="button" class="btn btn-primary btn-sm" data-check disabled>${tr('تحقّق', 'Vérifier')}</button></div>`; }
    else body = `<button type="button" class="btn btn-ghost sr-reveal" data-reveal>👁 ${tr('أظهر الإجابة بعد أن تتذكّرها', 'Afficher la réponse')}</button><div class="sr-ans" hidden><p>${esc(q.a)}</p><div class="row-btns"><button type="button" class="btn btn-ghost btn-sm" data-self="0">✗ ${tr('لم أتذكّر', 'Oublié')}</button><button type="button" class="btn btn-primary btn-sm" data-self="1">✓ ${tr('تذكّرتها', 'Je savais')}</button></div></div>`;
    return `<div class="sr-q" data-t="${q.t}"><div class="sr-qt"><span>${T}</span>${n ? `<em>${n}</em>` : ''}</div><p class="sr-qq">${esc(q.q)}</p>${body}<div class="sr-fb" hidden></div></div>`;
  },
  /* يربط سؤالاً واحداً داخل box، ويستدعي cb(صح؟، إجابة المستخدم) مرة واحدة */
  quizBind(box, q, cb) {
    const el = box.querySelector('.sr-q'), fb = el.querySelector('.sr-fb'); let fired = false;
    const finish = (ok, given) => {
      if (fired) return; fired = true; el.classList.add(ok ? 'ok' : 'bad');
      const right = ['mcq', 'who', 'cause'].includes(q.t) ? q.o[q.a] : q.t === 'tf' ? (q.a ? tr('صح', 'Vrai') : tr('خطأ', 'Faux')) : q.t === 'fill' ? q.a : q.t === 'order' ? q.items.map((x, i) => `${Q.ar(i + 1)}. ${x}`).join('  ') : '';
      fb.hidden = false;
      fb.innerHTML = `<b>${ok ? tr('أحسنت ✓', 'Bravo ✓') : tr('ليست الإجابة ✗', 'Pas tout à fait ✗')}</b>${!ok && right && q.t !== 'recall' && q.t !== 'card' ? `<p>${tr('الصحيح:', 'Correct :')} <strong>${esc(right)}</strong></p>` : ''}${q.x ? `<p>${esc(q.x)}</p>` : ''}`;
      try { navigator.vibrate?.(ok ? 15 : [40, 40, 40]); } catch (e) {}
      cb(ok, given);
    };
    el.addEventListener('click', (e) => {
      if (fired) return;
      const o = e.target.closest('.sr-opt');
      if (o) { const v = +o.dataset.o, ok = q.t === 'tf' ? (v === 1) === !!q.a : v === q.a; o.classList.add(ok ? 'right' : 'wrong'); if (!ok && q.t !== 'tf') el.querySelector(`.sr-opt[data-o="${q.a}"]`)?.classList.add('right'); if (!ok && q.t === 'tf') el.querySelector(`.sr-opt[data-o="${q.a ? 1 : 0}"]`)?.classList.add('right'); $$('.sr-opt', el).forEach((b) => b.disabled = true); return finish(ok, o.textContent); }
      if (q.t === 'order') {
        const pool = el.querySelector('.sr-ordpool'), ans = el.querySelector('.sr-ordans'), chk = el.querySelector('[data-check]');
        const it = e.target.closest('.sr-oi'); if (it && it.parentElement === pool) { ans.insertAdjacentHTML('beforeend', `<li data-i="${it.dataset.i}">${esc(q.items[+it.dataset.i])}</li>`); it.remove(); chk.disabled = !!pool.children.length; return; }
        if (e.target.closest('[data-undo]')) { const li = ans.lastElementChild; if (li) { pool.insertAdjacentHTML('beforeend', `<button type="button" class="sr-oi" data-i="${li.dataset.i}">${esc(q.items[+li.dataset.i])}</button>`); li.remove(); chk.disabled = true; } return; }
        if (e.target.closest('[data-check]')) { const seq = [...ans.children].map((li) => +li.dataset.i); [...ans.children].forEach((li, k) => li.classList.add(+li.dataset.i === k ? 'right' : 'wrong')); $$('button', el).forEach((b) => b.disabled = true); return finish(seq.every((v, k) => v === k), seq.join(',')); }
      }
      if (q.t === 'fill' && e.target.closest('[data-check]')) {
        const inp = el.querySelector('input'), v = this.norm(inp.value).replace(/ /g, ''); if (!v) { inp.focus(); return; }
        const okv = [q.a, ...(q.alt || [])].map((x) => this.norm(x).replace(/ /g, ''));
        const ok = okv.some((x) => x === v || (x.length > 3 && (Q.lev(x, v) <= 1)));
        inp.disabled = true; el.querySelector('[data-check]').disabled = true; return finish(ok, inp.value);
      }
      if (e.target.closest('[data-reveal]')) { e.target.closest('[data-reveal]').hidden = true; el.querySelector('.sr-ans').hidden = false; return; }
      const s = e.target.closest('[data-self]'); if (s) { $$('[data-self]', el).forEach((b) => b.disabled = true); return finish(s.dataset.self === '1', ''); }
    });
    if (q.t === 'fill') el.querySelector('input').addEventListener('keydown', (e) => { if (e.key === 'Enter') el.querySelector('[data-check]').click(); });
  },
  srsPut(key, ok) {
    const S2 = this.st, it = S2.srs[key] || { b: 0, due: dayKey(), n: 0, bad: 0 };
    it.n++; if (ok) { it.b = Math.min(5, it.b + 1); it.due = this.addDays(this.INT[it.b]); } else { it.b = 0; it.bad++; it.due = dayKey(); }
    S2.srs[key] = it;
  },
  itemOf(key) { const [id, r] = key.split(':'), l = this.byId[id]; if (!l) return null; const n = +r.slice(1); if (r[0] === 'c') { const c = l.cards[n]; return c && { t: 'card', q: c.q, a: c.a }; } return l.quiz[n] || null; },

  /* =================== مشغّل الدرس بالخطوات =================== */
  lesson(root, id) {
    const L = this.byId[id], S2 = this.st, steps = ['intro', ...L.sec.map((_, i) => 's' + i), 'tl', 'ppl', 'facts', 'ibar', 'quiz', 'note'];
    const LBL = { intro: tr('تمهيد', 'Intro'), tl: tr('الأحداث', 'Chronologie'), ppl: tr('الشخصيات', 'Personnages'), facts: tr('احفظ', 'À retenir'), ibar: tr('العبر', 'Leçons'), quiz: tr('اختبار', 'Quiz'), note: tr('دفتري', 'Cahier') };
    let step = S2.last && S2.last.id === id && !S2.done[id] ? Math.min(S2.last.step || 0, steps.length - 1) : 0;
    let qi = 0, qRes = [], inlineOk = {}; this._qSaved = 0;
    const keep = () => { S2.last = { id, step, at: Date.now(), t: L.t }; this.save(); };
    const head = () => pageHead(esc(L.t), `${esc(this.stageOf[id].t)} · ${esc(this.unitOf[id].t)}`, this.R);
    const bar = () => `<div class="sr-bar"><i style="width:${Math.round(100 * (step + 1) / steps.length)}%"></i></div><div class="sr-crumbs">${steps.map((s, i) => `<button type="button" class="${i === step ? 'on' : i < step ? 'past' : ''}" data-go="${i}" ${i > step && !S2.done[id] ? 'disabled' : ''}>${s[0] === 's' && s !== 'quiz' ? Q.ar(+s.slice(1) + 1) : LBL[s]}</button>`).join('')}</div>`;
    const nav = (nextLbl = tr('التالي', 'Suivant'), dis = false) => `<div class="sr-nav"><button type="button" class="btn btn-ghost" data-prev ${step ? '' : 'disabled'}>${tr('→ السابق', '← Préc.')}</button><button type="button" class="btn btn-primary" data-next ${dis ? 'disabled' : ''}>${nextLbl} ←</button></div>`;
    const draw = () => {
      keep();
      const s = steps[step]; let html = '';
      if (s === 'intro') html = `<section class="sr-card rise"><div class="sr-meta"><span>🗓 ${esc(L.date)}</span><span>⏱ ${Q.ar(L.min)} ${tr('دقائق', 'min')}</span>${S2.done[id] ? `<span class="good">✓ ${tr(...this.LV[this.level(id)])}</span>` : ''}</div><p class="sr-lead">${esc(L.intro)}</p>
          <div class="sr-plan"><b>${tr('في هذا الدرس:', 'Au programme :')}</b><ul>${L.sec.map((x) => `<li>${esc(x.h)}</li>`).join('')}<li>${tr('الخط الزمني والشخصيات وما يجب حفظه', 'Chronologie, personnages, à retenir')}</li><li>${tr('اختبار قصير ثم ملخص دفترك', 'Quiz puis résumé pour votre cahier')}</li></ul></div></section>${nav(tr('ابدأ', 'Commencer'))}`;
      else if (s[0] === 's' && s !== 'quiz') {
        const sec = L.sec[+s.slice(1)];
        html = `<section class="sr-card sr-story rise"><h2>${esc(sec.h)}</h2>${sec.p.map((p) => `<p>${this.rich(p)}</p>`).join('')}</section>
          ${sec.q ? `<div class="sr-inline rise"><div class="sr-ilh">✋ ${tr('توقّف وتأكّد من فهمك', 'Vérifiez votre compréhension')}</div><div id="srIQ">${this.quizHtml(sec.q)}</div></div>` : ''}
          ${nav(undefined, sec.q && !inlineOk[s])}`;
      }
      else if (s === 'tl') html = `<section class="sr-card rise"><h2>🧭 ${tr('تسلسل الأحداث', 'Déroulé des événements')}</h2><ol class="sr-tl">${L.tl.map((e, i) => `<li style="--i:${i}"><span class="sr-tld">${esc(e.d)}</span><b>${esc(e.e)}</b></li>`).join('')}</ol>
          <p class="hint">${tr('حاول أن تغمض عينيك وتسرد هذه الأحداث بترتيبها قبل أن تنتقل.', 'Fermez les yeux et récitez ces événements dans l’ordre.')}</p></section>${nav()}`;
      else if (s === 'ppl') html = `<section class="sr-card rise"><h2>👥 ${tr('الشخصيات والأماكن', 'Personnages et lieux')}</h2><p class="hint">${tr('اضغط على البطاقة لتتذكّر الدور قبل أن تراه.', 'Touchez pour révéler.')}</p>
          <div class="sr-flips">${L.ppl.map((p) => `<button type="button" class="sr-flip"><b>${esc(p.n)}</b><span>${esc(p.r)}</span></button>`).join('')}</div>
          ${L.plc.length ? `<h3 class="sr-h4">📍 ${tr('الأماكن', 'Lieux')}</h3><div class="sr-flips">${L.plc.map((p) => `<button type="button" class="sr-flip place"><b>${esc(p.n)}</b><span>${esc(p.r)}</span></button>`).join('')}</div>` : ''}</section>${nav()}`;
      else if (s === 'facts') html = `<section class="sr-card rise"><h2>📌 ${tr('معلومات يجب حفظها', 'À retenir absolument')}</h2><ul class="sr-facts">${L.facts.map((f) => `<li class="g-${f.g}"><p>${esc(f.f)}</p><div>${this.gradeBadge(f.g)}<small>${f.src.map((k) => esc(this.data.sources[k]?.t || k)).join(' · ')}</small></div></li>`).join('')}</ul>
          <details class="sr-legend"><summary>${tr('ما معنى درجات الثبوت؟', 'Les degrés d’authenticité')}</summary>${Object.entries(this.data.grades).map(([k, g]) => `<p>${this.gradeBadge(k)} ${esc(g.d)}</p>`).join('')}</details></section>${nav()}`;
      else if (s === 'ibar') html = `<section class="sr-card rise"><h2>💎 ${tr('الفوائد والعبر', 'Enseignements')}</h2><ul class="sr-ibar">${L.ibar.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
          <div class="sr-sum"><b>${tr('الخلاصة', 'En résumé')}</b><p>${esc(L.sum)}</p></div>
          <div class="sr-src"><b>📚 ${tr('مصادر الدرس', 'Sources')}</b><ul>${L.src.map((k) => `<li>${esc(this.srcName(k))}</li>`).join('')}</ul></div></section>${nav(tr('إلى الاختبار', 'Au quiz'))}`;
      else if (s === 'quiz') {
        if (qi < L.quiz.length) html = `<section class="sr-card rise"><div class="sr-qprog"><span>${tr('سؤال', 'Question')} ${Q.ar(qi + 1)} / ${Q.ar(L.quiz.length)}</span><i style="--p:${Math.round(100 * qi / L.quiz.length)}%"></i></div><div id="srQ">${this.quizHtml(L.quiz[qi])}</div><div class="sr-nav"><span></span><button type="button" class="btn btn-primary" data-qnext hidden>${qi + 1 < L.quiz.length ? tr('السؤال التالي ←', 'Suivante →') : tr('النتيجة ←', 'Résultat →')}</button></div></section>`;
        else {
          const ok = qRes.filter((x) => x.ok).length, pct = Math.round(100 * ok / L.quiz.length);
          html = `<section class="sr-card sr-res rise"><div class="ts-score" style="--p:${pct}%"><b class="num">${Q.ar(pct)}٪</b></div><h2>${pct >= 85 ? tr('ممتاز! فهمت الدرس 🌟', 'Excellent ! 🌟') : pct >= 70 ? tr('جيد جداً', 'Très bien') : tr('تحتاج مراجعة بعض النقاط', 'Quelques points à revoir')}</h2>
            <p class="muted">${tr(`${Q.ar(ok)} صحيحة من ${Q.ar(L.quiz.length)}`, `${ok}/${L.quiz.length}`)}</p>
            ${qRes.some((x) => !x.ok) ? `<div class="sr-mist"><b>${tr('صحّح أخطاءك (ستعود إليك في المراجعة):', 'Vos erreurs (elles reviendront en révision) :')}</b>${qRes.filter((x) => !x.ok).map((x) => { const q = L.quiz[x.i]; return `<div class="sr-mi"><p>${esc(q.q)}</p><strong>${esc(['mcq', 'who', 'cause'].includes(q.t) ? q.o[q.a] : q.t === 'tf' ? (q.a ? tr('صح', 'Vrai') : tr('خطأ', 'Faux')) : q.t === 'fill' ? q.a : q.t === 'order' ? q.items.join(' ← ') : q.a)}</strong>${q.x ? `<small>${esc(q.x)}</small>` : ''}</div>`; }).join('')}</div>` : ''}
            <div class="row-btns"><button type="button" class="btn btn-ghost" data-qagain>↺ ${tr('أعد الاختبار', 'Refaire')}</button></div></section>${nav(tr('ماذا أدوّن؟', 'Que noter ?'))}`;
        }
      }
      else if (s === 'note') {
        const saved = S2.notes[id];
        html = `<section class="sr-card rise"><h2>📓 ${tr('ماذا أدوّن في دفتري؟', 'Que noter dans mon cahier ?')}</h2><p class="hint">${tr('ملخص مركّز لما يجب أن تكتبه، مرتّب: الأحداث ← الشخصيات ← ما لا يُنسى ← الأسباب والنتائج ← العبر. عدّله كما تحب ثم احفظه.', 'Un résumé ciblé, modifiable, à recopier dans votre cahier.')}</p>
          <textarea class="input sr-note-ta" id="srNote" dir="rtl" rows="16">${esc(saved?.text || this.notebook(L, qRes))}</textarea>
          <label class="sr-lbl">${tr('✍️ ملاحظاتي الشخصية', '✍️ Mes notes')}</label><textarea class="input" id="srMine" dir="rtl" rows="3" placeholder="${tr('فائدة خاصة، سؤال أريد البحث عنه…', 'Une réflexion, une question…')}">${esc(saved?.mine || '')}</textarea>
          <div class="sr-ntools"><button type="button" class="chip" data-n="copy">📋 ${tr('نسخ', 'Copier')}</button><button type="button" class="chip" data-n="save">💾 ${tr('حفظ', 'Enregistrer')}</button><button type="button" class="chip" data-n="ai">✨ ${tr('صياغة ذكية', 'Version IA')}</button><button type="button" class="chip" data-n="reset">↺ ${tr('الملخص الأصلي', 'Original')}</button></div></section>
          <div class="sr-nav"><button type="button" class="btn btn-ghost" data-prev>${tr('→ السابق', '← Préc.')}</button><button type="button" class="btn btn-gold" data-finish>✓ ${S2.done[id] ? tr('حفظ والعودة', 'Enregistrer') : tr('أنهِ الدرس وراجع الآن', 'Terminer et réviser')}</button></div>`;
      }
      root.innerHTML = `${head()}${bar()}<div class="sr-askline"><button type="button" class="chip sm" data-sr="ask">🤖 ${tr('اسأل المساعد عن هذا الدرس', 'Demander à l’assistant')}</button></div><div class="sr-stagebox">${html}</div>`;
      if (s[0] === 's' && s !== 'quiz' && L.sec[+s.slice(1)].q) { const box = root.querySelector('#srIQ'); this.quizBind(box, L.sec[+s.slice(1)].q, () => { inlineOk[s] = 1; root.querySelector('[data-next]').disabled = false; }); }
      if (s === 'quiz' && qi < L.quiz.length) this.quizBind(root.querySelector('#srQ'), L.quiz[qi], (ok, given) => { qRes.push({ i: qi, ok, given }); if (!ok) this.srsPut(`${id}:q${qi}`, false); this.save(); const b = root.querySelector('[data-qnext]'); b.hidden = false; b.focus(); });
      if (s === 'quiz' && qi >= L.quiz.length && !this._qSaved) { this._qSaved = 1; const ok = qRes.filter((x) => x.ok).length; (S2.quiz[id] = S2.quiz[id] || []).unshift({ at: Date.now(), s: ok, n: L.quiz.length }); S2.quiz[id] = S2.quiz[id].slice(0, 10); this.logAdd('quiz', id, Math.round(100 * ok / L.quiz.length)); this.save(); if (ok / L.quiz.length >= 0.85) UI.confetti(.5); }
      window.scrollTo({ top: 0 });
    };
    const saveNote = () => { const text = $('#srNote')?.value || '', mine = $('#srMine')?.value || ''; S2.notes[id] = { text, mine, at: Date.now(), t: L.t }; this.save(); };
    root.onclick = async (e) => {
      if (e.target.closest('[data-sr="ask"]')) return this.ask(L);
      const f = e.target.closest('.sr-flip'); if (f) { f.classList.toggle('on'); return; }
      const g = e.target.closest('[data-go]'); if (g && !g.disabled) { if (steps[step] === 'note') saveNote(); step = +g.dataset.go; if (steps[step] === 'quiz') { qi = 0; qRes = []; this._qSaved = 0; } return draw(); }
      if (e.target.closest('[data-next]')) { step = Math.min(steps.length - 1, step + 1); if (steps[step] === 'quiz') { qi = 0; qRes = []; this._qSaved = 0; } return draw(); }
      if (e.target.closest('[data-prev]')) { if (steps[step] === 'note') saveNote(); step = Math.max(0, step - 1); if (steps[step] === 'quiz') { if (qRes.length === L.quiz.length) { qi = L.quiz.length; this._qSaved = 1; } else { qi = 0; qRes = []; this._qSaved = 0; } } return draw(); }
      if (e.target.closest('[data-qnext]')) { qi++; return draw(); }
      if (e.target.closest('[data-qagain]')) { qi = 0; qRes = []; this._qSaved = 0; return draw(); }
      const n = e.target.closest('[data-n]');
      if (n) {
        const k = n.dataset.n;
        if (k === 'copy') { const t = $('#srNote').value + ($('#srMine').value.trim() ? '\n\n✍️ ملاحظاتي:\n' + $('#srMine').value : ''); try { await navigator.clipboard.writeText(t); UI.toast(tr('نُسخ الملخص ✓', 'Copié ✓')); } catch (err) { $('#srNote').select(); document.execCommand?.('copy'); UI.toast(tr('نُسخ الملخص ✓', 'Copié ✓')); } }
        if (k === 'save') { saveNote(); UI.toast(tr('حُفظ في دفترك ✓', 'Enregistré ✓')); }
        if (k === 'reset') { $('#srNote').value = this.notebook(L, qRes); }
        if (k === 'ai') { n.disabled = true; const old = n.innerHTML; n.innerHTML = '<span class="spin"></span>'; try { const t = await this.aiNote(L, qRes); if (t) { $('#srNote').value = t; UI.toast(tr('جاهز — راجعه ثم احفظه', 'Prêt — vérifiez puis enregistrez')); } } catch (err) { this.aiErr(err); } n.disabled = false; n.innerHTML = old; }
        return;
      }
      if (e.target.closest('[data-finish]')) {
        saveNote();
        const first = !S2.done[id];
        if (first) { S2.done[id] = Date.now(); L.cards.forEach((_, i) => { const k = `${id}:c${i}`; if (!S2.srs[k]) S2.srs[k] = { b: 0, due: dayKey(), n: 0, bad: 0 }; }); this.logAdd('lesson', id); }
        S2.last = { id, step: 0, at: Date.now(), t: L.t }; this.save();
        if (first) { UI.confetti(.7); UI.toast(tr('أحسنت! مراجعة قصيرة الآن تثبّت ما تعلّمت', 'Bravo ! Petite révision maintenant')); location.hash = `${this.R}/review.${id}`; }
        else location.hash = this.R;
      }
    };
    draw();
  },
  /* تمييز التواريخ والأرقام داخل السرد */
  rich(p) { return esc(p).replace(/(\d+\s?هـ|سنة\s?\d+|السنة\s(?:الأولى|الثانية|الثالثة|الرابعة|الخامسة|السادسة|السابعة|الثامنة|التاسعة|العاشرة|الحادية عشرة|الثالثة عشرة)[^،.]{0,18}|\{[^}]+\})/g, '<mark>$1</mark>'); },

  /* =================== دفتري: الملخص المقترح =================== */
  notebook(L, qRes = []) {
    const A = (n) => Q.ar(n), G = this.data.grades;
    const facts = L.facts.filter((f) => f.g !== 'd'), weak = L.facts.filter((f) => f.g === 'd');
    const causes = L.quiz.filter((q) => q.t === 'cause');
    const miss = qRes.filter((x) => !x.ok).map((x) => L.quiz[x.i]).filter(Boolean);
    const ans = (q) => ['mcq', 'who', 'cause'].includes(q.t) ? q.o[q.a] : q.t === 'tf' ? (q.a ? 'صح' : 'خطأ') : q.t === 'fill' ? q.a : q.t === 'order' ? q.items.join(' ← ') : q.a;
    const out = [`📖 ${L.t}`, `🗓 ${L.date}`, '', `⭐ الخلاصة: ${L.sum}`, '', '١) الأحداث بالترتيب:'];
    L.tl.forEach((e, i) => out.push(`   ${A(i + 1)}. ${e.e} (${e.d})`));
    out.push('', '٢) الشخصيات ودورها:'); L.ppl.slice(0, 5).forEach((p) => out.push(`   • ${p.n}: ${p.r}`));
    if (L.plc.length) { out.push('', '٣) الأماكن:'); L.plc.forEach((p) => out.push(`   • ${p.n}: ${p.r}`)); }
    out.push('', '٤) معلومات لا تُنسى:'); facts.forEach((f) => out.push(`   • ${f.f}${f.g === 'k' ? ' (محل خلاف)' : f.g === 'm' ? ' (مشهور عند أهل السير)' : ''}`));
    if (weak.length) { out.push('   ⚠️ لا يثبت:'); weak.forEach((f) => out.push(`   ✗ ${f.f}`)); }
    if (causes.length) { out.push('', '٥) الأسباب والنتائج:'); causes.forEach((q) => out.push(`   • ${q.q.replace(/[؟?]$/, '')} ← ${ans(q)}`)); }
    out.push('', '٦) الدروس والعبر:'); L.ibar.forEach((x) => out.push(`   • ${x}`));
    if (miss.length) { out.push('', '🔁 أخطأت فيها — راجعها:'); miss.forEach((q) => out.push(`   • ${q.q} ← ${ans(q)}`)); }
    out.push('', `📚 المصادر: ${L.src.map((k) => this.data.sources[k]?.t || k).join('، ')}`);
    return out.join('\n');
  },
  lessonCtx(L) {
    return JSON.stringify({ title: L.t, date: L.date, story: L.sec.map((s) => ({ h: s.h, p: s.p })), timeline: L.tl.map((e) => `${e.d}: ${e.e}`), people: L.ppl.map((p) => `${p.n}: ${p.r}`), places: L.plc.map((p) => `${p.n}: ${p.r}`), facts: L.facts.map((f) => `${f.f} [${this.data.grades[f.g].t}; ${f.src.map((k) => this.data.sources[k]?.t || k).join('، ')}]`), lessons: L.ibar, summary: L.sum });
  },
  RULES: `قواعد صارمة: اعتمد أولاً على المحتوى المرفق من المنصة. لا تختلق أحداثاً أو روايات أو أحاديث أو تواريخ. لا تنسب نصاً إلى البخاري أو مسلم إلا إذا كان في المحتوى المرفق أو كنت متيقناً منه تماماً. ميّز بوضوح بين الصحيح الثابت والمشهور عند أهل السير وما فيه خلاف والضعيف. إذا سُئلت عن شيء خارج المحتوى فأجب بحذر واذكر أنه من خارج الدرس، وإن لم تكن متأكداً فقل: لا أعلم يقيناً، وأحِل إلى كتب السيرة المعتمدة. اكتب بعربية فصيحة سهلة (أو بلغة المستخدم إن كتب بغيرها)، بتنسيق Markdown مختصر ومنظم. صلِّ على النبي ﷺ عند ذكره. لا تصف ذات النبي ﷺ أو الصحابة بما يُشبه التصوير.`,
  async aiNote(L, qRes) {
    const miss = qRes.filter((x) => !x.ok).map((x) => L.quiz[x.i]?.q).filter(Boolean);
    return AI.generate({ tool: 'sira', system: `أنت مساعد دراسة للسيرة النبوية داخل تطبيق «ارتقِ». ${this.RULES}`, messages: [{ role: 'user', text: `محتوى الدرس (JSON):\n${this.lessonCtx(L)}\n\nأخطاء الطالب في الاختبار: ${miss.join(' | ') || 'لا شيء'}\n\nاكتب «ملخص الدفتر» لهذا الدرس كنص عادي (بدون Markdown ثقيل) بهذه الأقسام بالترتيب: الخلاصة في سطرين، الأحداث بالترتيب، الشخصيات ودورها، التواريخ المهمة (إن ثبتت)، الأسباب والنتائج، معلومات لا تُنسى (مع وسم المختلف فيه والضعيف)، الدروس والعبر، ثم «راجع هذه» لأخطائه. ميّز الأساسي عن الثانوي واحذف الثانوي. لا يتجاوز 220 كلمة.` }] });
  },
  aiErr(e) { if (e?.kind === 'douro') return; if (e?.kind === 'nokey' || /nokey/.test(e?.message || '')) { UI.toast(tr('أضف مفتاح Gemini المجاني من صفحة صاحبي لتفعيل هذه الميزة', 'Ajoutez votre clé Gemini (page Sahbi)'), 'error'); return; } UI.toast(e?.message || 'Error', 'error'); },

  /* =================== مساعد السيرة الذكي =================== */
  ask(L) {
    const S2 = this.st, done = this.data.lessons.filter((l) => S2.done[l.id]);
    const hist = (this._hist = this._hist || {})[L ? L.id : '_'] = this._hist[L ? L.id : '_'] || [];
    const prev = L && L.i > 0 ? this.data.lessons[L.i - 1] : null;
    const chips = L ? [[tr('اشرح لي حدثاً لم أفهمه', 'Explique un événement'), 'اشرح لي بأسلوب بسيط أهم حدث في هذا الدرس وكيف وقع خطوة خطوة.'], [tr('بسّط الدرس', 'Simplifie'), 'بسّط لي هذا الدرس في 6 نقاط قصيرة جداً.'], [tr('أعد السرد كقصة', 'Raconte comme une histoire'), 'أعد سرد هذا الدرس كقصة قصيرة شيّقة بأسلوب سهل، مع الالتزام التام بالمحتوى.'], [tr('اختبرني', 'Teste-moi'), 'اطرح عليّ 5 أسئلة متنوعة (اختيار، صح/خطأ، ترتيب، من الشخصية؟، سبب ونتيجة) من هذا الدرس، وضع الإجابات في آخر الرد تحت عنوان «الإجابات».'], [tr('اربطه بما قبله', 'Lien avec la précédente'), `اربط هذا الدرس بالدرس السابق${prev ? ` («${prev.t}»)` : ''}: ما الذي أدى إلى ماذا؟`], [tr('الفرق بين حدثين', 'Différence'), 'ما الفرق بين حدثين متشابهين في هذا الدرس أو قريبين منه؟ (مثلاً: الإسراء والمعراج، أو العقبة الأولى والثانية) — اختر الأنسب.']]
      : [[tr('اختبرني فيما درست', 'Teste-moi'), 'اختبرني بـ 6 أسئلة متنوعة من الدروس التي درستها، وضع الإجابات في الآخر.'], [tr('رتّب لي الأحداث', 'Remets dans l’ordre'), 'اذكر لي أهم الأحداث التي درستها مرتبة زمنياً في قائمة مختصرة.'], [tr('الفرق بين حدثين', 'Différence'), 'ما الفرق بين بيعة العقبة الأولى والثانية؟ وبين الإسراء والمعراج؟ باختصار.'], [tr('كيف أحفظ السيرة؟', 'Comment retenir ?'), 'أعطني طريقة عملية لحفظ أحداث السيرة بترتيبها حتى أستطيع روايتها بنفسي.']];
    const ctx = L ? `الدرس الحالي (JSON):\n${this.lessonCtx(L)}${prev ? `\n\nملخص الدرس السابق «${prev.t}»: ${prev.sum}` : ''}` : `الدروس التي درسها الطالب (عنوان: خلاصة):\n${done.map((l) => `- ${l.t} (${l.date}): ${l.sum}`).join('\n') || 'لم يدرس شيئاً بعد. فهرس المنهج: ' + this.data.lessons.map((l) => l.t).join('، ')}`;
    const sys = `أنت «مساعد السيرة» في تطبيق ارتقِ: معلّم متخصص في السيرة النبوية، صبور وواضح. مهمتك: الشرح، التبسيط، إعادة السرد، الإجابة عن الأسئلة، صنع أسئلة اختبار، التفريق بين الأحداث المتشابهة، وربط الأحداث ببعضها. ${this.RULES}\n\n${ctx}`;
    const close = UI.modal({
      title: `🤖 ${tr('مساعد السيرة', 'Assistant Sîra')}${L ? ` · <small>${esc(L.t)}</small>` : ''}`, className: 'sr-askm',
      body: `<div class="sr-chat" id="srChat">${hist.length ? hist.map((m) => `<div class="sr-m ${m.role}">${m.role === 'model' ? `<div class="md">${MD.render(m.text)}</div>` : esc(m.text)}</div>`).join('') : `<p class="muted sm">${tr('اختر سؤالاً جاهزاً أو اكتب سؤالك. يجيب المساعد اعتماداً على محتوى الدروس الموثّق، ويبيّن المختلف فيه والضعيف.', 'Choisissez une suggestion ou écrivez votre question.')}</p>`}</div>
        <div class="chip-row sr-achips">${chips.map(([l, q]) => `<button type="button" class="chip sm" data-q="${esc(q)}">${l}</button>`).join('')}</div>
        <div class="sr-ain"><textarea class="input" id="srAsk" rows="2" dir="rtl" placeholder="${tr('اكتب سؤالك…', 'Votre question…')}"></textarea><button type="button" class="btn btn-primary" id="srSend" aria-label="${tr('إرسال', 'Envoyer')}">${ic('chev', 20, lang() === 'ar' ? 'class="flip"' : '')}</button></div>
        ${AI.hasKey() ? '' : `<p class="hint">${tr('يحتاج المساعد مفتاح Gemini المجاني (من صفحة صاحبي). مفتاحك يبقى على جهازك فقط.', 'Nécessite votre clé Gemini gratuite (page Sahbi).')}</p>`}`,
      onMount: (m) => {
        const chat = m.querySelector('#srChat'), inp = m.querySelector('#srAsk'), btn = m.querySelector('#srSend');
        const send = async (text) => {
          text = String(text || '').trim(); if (!text || btn.disabled) return;
          if (!AI.hasKey()) { this.aiErr({ kind: 'nokey' }); return; }
          if (!hist.length) chat.innerHTML = '';
          hist.push({ role: 'user', text }); chat.insertAdjacentHTML('beforeend', `<div class="sr-m user">${esc(text)}</div>`);
          const box = document.createElement('div'); box.className = 'sr-m model'; box.innerHTML = '<span class="spin"></span>'; chat.appendChild(box); chat.scrollTop = chat.scrollHeight;
          inp.value = ''; btn.disabled = true;
          try {
            let acc = '';
            const out = await AI.generate({ tool: 'sira', system: sys, messages: hist.slice(-10).map((x) => ({ role: x.role, text: x.text })), onDelta: (d) => { acc += d; box.innerHTML = `<div class="md">${MD.render(acc)}</div>`; chat.scrollTop = chat.scrollHeight; } });
            const txt = out || acc; hist.push({ role: 'model', text: txt }); box.innerHTML = `<div class="md">${MD.render(txt)}</div>`;
          } catch (e) { hist.pop(); box.remove(); chat.lastElementChild?.remove(); this.aiErr(e); }
          btn.disabled = false; chat.scrollTop = chat.scrollHeight;
        };
        btn.onclick = () => send(inp.value);
        inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(inp.value); } });
        m.querySelector('.sr-achips').addEventListener('click', (e) => { const c = e.target.closest('[data-q]'); if (c) send(c.dataset.q); });
        chat.scrollTop = chat.scrollHeight;
      }
    });
    return close;
  },

  /* =================== المراجعة المتباعدة =================== */
  review(root, only) {
    const S2 = this.st, today = dayKey();
    let keys = only && this.byId[only] ? Object.keys(S2.srs).filter((k) => k.startsWith(only + ':')) : this.dueItems();
    keys = keys.filter((k) => this.itemOf(k));
    keys = this.shuffle(keys).slice(0, 20);
    const head = pageHead('🔁 ' + (only ? tr('مراجعة قصيرة', 'Révision rapide') : tr('مراجعة اليوم', 'Révision du jour')), only ? esc(this.byId[only].t) : tr('التكرار المتباعد: ما تخطئ فيه يعود، وما تتقنه تتباعد مراجعته', 'Répétition espacée'), this.R);
    if (!keys.length) { root.innerHTML = `${head}<div class="card pad sr-empty"><span>🌿</span><h2>${tr('لا مراجعة الآن', 'Rien à réviser')}</h2><p class="muted">${tr('أحسنت! المعلومات تعود إليك تلقائياً في أوقاتها: بعد يوم، ثم 3 أيام، ثم أسبوع، ثم أسبوعين، ثم شهر.', 'Les informations reviennent : J+1, J+3, J+7, J+14, J+30.')}</p><div class="row-btns"><a class="btn btn-primary" href="${this.R}">${tr('العودة', 'Retour')}</a><a class="btn btn-ghost" href="${this.R}/test">📝 ${tr('اختبار تراكمي', 'Test cumulatif')}</a></div></div>`; return; }
    const queue = keys.slice(), retried = new Set(); let ok = 0, total = 0;
    const next = () => {
      if (!queue.length) {
        this.logAdd('review', only || '', Math.round(100 * ok / Math.max(1, total))); this.save();
        const nd = Object.values(S2.srs).map((v) => v.due).filter((d) => d > today).sort()[0];
        root.innerHTML = `${head}<section class="card pad sr-res rise"><div class="ts-score" style="--p:${Math.round(100 * ok / total)}%"><b class="num">${Q.ar(ok)}/${Q.ar(total)}</b></div><h2>${tr('انتهت المراجعة ✓', 'Révision terminée ✓')}</h2><p class="muted">${nd ? tr(`المراجعة القادمة: ${nd}`, `Prochaine révision : ${nd}`) : ''}</p>
          <div class="row-btns"><a class="btn btn-primary" href="${this.R}">${tr('العودة للسيرة', 'Retour')}</a>${only ? `<a class="btn btn-ghost" href="${this.R}/l.${(this.data.lessons[this.byId[only].i + 1] || {}).id || only}">${tr('الدرس التالي ←', 'Leçon suivante →')}</a>` : ''}</div></section>`;
        if (ok === total) UI.confetti(.5); return;
      }
      const key = queue.shift(), q = this.itemOf(key), L = this.byId[key.split(':')[0]];
      root.innerHTML = `${head}<div class="sr-qprog"><span>${Q.ar(total + 1)} · ${tr('بقي', 'reste')} ${Q.ar(queue.length)}</span><i style="--p:${Math.round(100 * total / (total + queue.length + 1))}%"></i></div>
        <section class="sr-card rise"><small class="sr-from">📖 ${esc(L.t)}</small><div id="srQ">${this.quizHtml(q.t === 'card' ? { t: 'card', q: q.q, a: q.a } : q)}</div><div class="sr-nav"><span></span><button type="button" class="btn btn-primary" data-rnext hidden>${tr('التالي ←', 'Suivant →')}</button></div></section>`;
      this.quizBind(root.querySelector('#srQ'), q.t === 'card' ? { t: 'recall', q: q.q, a: q.a } : q, (good) => {
        total++; if (good) ok++;
        // الخطأ: يعود في نفس الجلسة مرة، ويبدأ من الصندوق الأول
        this.srsPut(key, good); if (!good && !retried.has(key)) { retried.add(key); queue.push(key); }
        this.save(); const b = root.querySelector('[data-rnext]'); b.hidden = false; b.focus();
      });
    };
    root.onclick = (e) => { if (e.target.closest('[data-rnext]')) next(); };
    next();
  },

  /* =================== الاختبار التراكمي =================== */
  test(root, scope) {
    const S2 = this.st, D = this.data, doneIds = D.lessons.filter((l) => S2.done[l.id]).map((l) => l.id);
    const head = pageHead('📝 ' + tr('الاختبار التراكمي', 'Test cumulatif'), tr('أسئلة من كل ما درسته، تركّز على ما أخطأت فيه', 'Questions sur tout votre parcours'), this.R);
    if (!scope) {
      if (!doneIds.length) { root.innerHTML = `${head}<div class="card pad sr-empty"><span>📖</span><p>${tr('أكمل درساً واحداً على الأقل ليبدأ الاختبار التراكمي.', 'Terminez au moins une leçon.')}</p><a class="btn btn-primary" href="${this.R}">${tr('ابدأ التعلّم', 'Commencer')}</a></div>`; return; }
      const stages = D.stages.map((st) => ({ st, ids: st.units.flatMap((u) => u.lessons).filter((id) => S2.done[id]) })).filter((x) => x.ids.length);
      root.innerHTML = `${head}<div class="card list rise">
        <a class="row" href="${this.R}/test.all"><span class="ri">🌍</span><div class="rt"><b>${tr('كل ما درسته', 'Tout')}</b><span>${tr(`${Q.ar(doneIds.length)} درساً · 12 سؤالاً`, `${doneIds.length} leçons · 12 questions`)}</span></div>${ic('chev', 18, 'class="flip"')}</a>
        ${stages.map(({ st, ids }) => `<a class="row" href="${this.R}/test.${st.id}"><span class="ri">${st.ico}</span><div class="rt"><b>${esc(st.t)}</b><span>${tr(`${Q.ar(ids.length)} دروس`, `${ids.length} leçons`)}</span></div>${ic('chev', 18, 'class="flip"')}</a>`).join('')}</div>
        ${S2.tests.length ? `<h3 class="sr-h3">${tr('نتائجك السابقة', 'Résultats précédents')}</h3><div class="card list">${S2.tests.slice(0, 6).map((t) => `<div class="row"><span class="ri">${t.s / t.n >= .8 ? '🌟' : '📝'}</span><div class="rt"><b class="num">${Q.ar(t.s)}/${Q.ar(t.n)}</b><span>${esc(t.label)} · ${new Date(t.at).toLocaleDateString(lang() === 'ar' ? 'ar' : 'fr')}</span></div></div>`).join('')}</div>` : ''}`;
      return;
    }
    const st = D.stages.find((x) => x.id === scope), ids = (st ? st.units.flatMap((u) => u.lessons) : doneIds).filter((id) => S2.done[id]);
    if (!ids.length) { location.hash = `${this.R}/test`; return; }
    // الأسئلة التي أخطأ فيها أولاً، ثم عشوائي متوازن بين الدروس
    const weak = Object.entries(S2.srs).filter(([k, v]) => v.bad && ids.includes(k.split(':')[0]) && k.split(':')[1][0] === 'q').map(([k]) => k);
    const pool = this.shuffle(ids.flatMap((id) => this.byId[id].quiz.map((_, i) => `${id}:q${i}`)));
    const pick = [...new Set([...this.shuffle(weak).slice(0, 4), ...pool])].slice(0, 12);
    let i = 0, ok = 0; const res = [];
    const label = st ? st.t : tr('كل ما درسته', 'Tout');
    const draw = () => {
      if (i >= pick.length) {
        S2.tests.unshift({ at: Date.now(), s: ok, n: pick.length, label }); S2.tests = S2.tests.slice(0, 30); this.logAdd('test', scope, Math.round(100 * ok / pick.length)); this.save();
        const pct = Math.round(100 * ok / pick.length); if (pct >= 85) UI.confetti(.6);
        root.innerHTML = `${head}<section class="card pad sr-res rise"><div class="ts-score" style="--p:${pct}%"><b class="num">${Q.ar(pct)}٪</b></div><h2>${pct >= 85 ? tr('ممتاز، معلوماتك راسخة 🌟', 'Excellent 🌟') : pct >= 60 ? tr('جيد، راجع أخطاءك', 'Bien, revoyez vos erreurs') : tr('تحتاج إلى مراجعة', 'À revoir')}</h2>
          ${res.filter((x) => !x.ok).length ? `<div class="sr-mist"><b>${tr('التصحيح:', 'Corrections :')}</b>${res.filter((x) => !x.ok).map((x) => { const q = this.itemOf(x.k), L = this.byId[x.k.split(':')[0]]; return `<div class="sr-mi"><p>${esc(q.q)}</p><strong>${esc(['mcq', 'who', 'cause'].includes(q.t) ? q.o[q.a] : q.t === 'tf' ? (q.a ? tr('صح', 'Vrai') : tr('خطأ', 'Faux')) : q.t === 'fill' ? q.a : q.t === 'order' ? q.items.join(' ← ') : q.a)}</strong>${q.x ? `<small>${esc(q.x)}</small>` : ''}<a href="${this.R}/l.${L.id}">📖 ${esc(L.t)}</a></div>`; }).join('')}</div>` : ''}
          <div class="row-btns"><a class="btn btn-primary" href="${this.R}/test.${scope}" onclick="setTimeout(()=>SIRA.mount('test.${scope}'),0)">↺ ${tr('اختبار جديد', 'Nouveau test')}</a><a class="btn btn-ghost" href="${this.R}">${tr('العودة', 'Retour')}</a></div></section>`;
        return;
      }
      const k = pick[i], q = this.itemOf(k), L = this.byId[k.split(':')[0]];
      root.innerHTML = `${head}<div class="sr-qprog"><span>${tr('سؤال', 'Question')} ${Q.ar(i + 1)} / ${Q.ar(pick.length)}</span><i style="--p:${Math.round(100 * i / pick.length)}%"></i></div>
        <section class="sr-card rise"><small class="sr-from">📖 ${esc(L.t)}</small><div id="srQ">${this.quizHtml(q)}</div><div class="sr-nav"><span></span><button type="button" class="btn btn-primary" data-tnext hidden>${i + 1 < pick.length ? tr('التالي ←', 'Suivant →') : tr('النتيجة ←', 'Résultat →')}</button></div></section>`;
      this.quizBind(root.querySelector('#srQ'), q, (good) => { if (good) ok++; res.push({ k, ok: good }); this.srsPut(k, good); this.save(); const b = root.querySelector('[data-tnext]'); b.hidden = false; b.focus(); });
    };
    root.onclick = (e) => { if (e.target.closest('[data-tnext]')) { i++; draw(); } };
    draw();
  },

  /* =================== تحدّي الراوي =================== */
  scopeEvents(scope) {
    const D = this.data;
    if (scope === 'all') {
      // حدثٌ محوري واحد من كل درس تاريخي (بدون الشمائل)
      return D.lessons.filter((l) => l.st !== 's8').map((l) => {
        const t = this.norm(l.t); let best = l.tl[0], sc = -1;
        l.tl.forEach((e) => { const s = e.k.filter((k) => t.includes(this.norm(k))).length * 10 + e.k.length; if (s > sc) { sc = s; best = e; } });
        return { ...best, lid: l.id, lt: l.t };
      });
    }
    const u = D.stages.flatMap((s) => s.units).find((x) => x.id === scope); if (!u) return [];
    return u.lessons.flatMap((id) => this.byId[id].tl.map((e) => ({ ...e, lid: id, lt: this.byId[id].t })));
  },
  /* يقيس: هل ذكر الراوي كل حدث؟ وهل جاءت الأحداث بترتيبها؟ */
  grade(text, evs) {
    const T = ' ' + this.norm(text) + ' ';
    const cnt = {}; evs.forEach((e) => e.k.forEach((k) => { const n = this.norm(k); cnt[n] = (cnt[n] || 0) + 1; }));
    let cursor = 0;
    const res = evs.map((e) => {
      const found = []; e.k.forEach((k) => { const n = this.norm(k); if (n.length < 2) return; let p = T.indexOf(n, cursor); if (p < 0) p = T.indexOf(n); if (p >= 0) found.push({ n, p }); });
      const distinct = found.some((f) => cnt[f.n] === 1 && f.n.length >= 3);
      const hit = distinct || found.length >= 2 || (found.length === 1 && e.k.length === 1);
      const pos = hit ? Math.min(...found.map((f) => f.p)) : -1; if (hit) cursor = Math.max(cursor, pos);
      return { e, hit, pos };
    });
    const hits = res.filter((r) => r.hit), seq = hits.map((r) => r.pos);
    // أطول تسلسل متزايد = الأحداث التي جاءت في مكانها الصحيح
    const lis = []; seq.forEach((v) => { let lo = 0, hi = lis.length; while (lo < hi) { const m = (lo + hi) >> 1; if (lis[m] < v) lo = m + 1; else hi = m; } lis[lo] = v; });
    return { res, cov: Math.round(100 * hits.length / evs.length), ord: hits.length ? Math.round(100 * lis.length / hits.length) : 0 };
  },
  narrateList(root) {
    const S2 = this.st, D = this.data;
    root.innerHTML = `${pageHead('🎙 ' + tr('تحدّي الراوي', 'Défi du narrateur'), tr('الغاية: أن تروي السيرة بنفسك، بترتيبها، دون الرجوع إلى الكتاب', 'Raconter la Sîra vous-même, dans l’ordre, sans le livre'), this.R)}
      <section class="sr-card rise"><p>${tr('اختر وحدة، ثم احكِ أحداثها بصوتك أو اكتبها بأسلوبك. سيقيس التطبيق: <b>التغطية</b> (هل ذكرت الأحداث الأساسية؟) و<b>الترتيب</b> (هل جاءت بتسلسلها؟). تنجح الوحدة بـ 80٪ تغطية و70٪ ترتيباً، فتصبح «راوياً» لها.', 'Choisissez une unité puis racontez-la. Réussite : 80 % de couverture et 70 % d’ordre.')}</p></section>
      ${D.stages.map((st) => `<h3 class="sr-h3">${st.ico} ${esc(st.t)}</h3><div class="card list">${st.units.map((u) => { const n = S2.narr[u.id], d = u.lessons.filter((id) => S2.done[id]).length; return `<a class="row" href="${this.R}/narrate.${u.id}"><span class="ri">${n?.pass ? '🎙' : d === u.lessons.length ? '▶' : '🔒'}</span><div class="rt"><b>${esc(u.t)}</b><span>${n ? tr(`أفضل نتيجة: تغطية ${Q.ar(n.cov)}٪ · ترتيب ${Q.ar(n.ord)}٪`, `Meilleur : ${n.cov}% / ${n.ord}%`) : tr(`${Q.ar(d)}/${Q.ar(u.lessons.length)} دروس مكتملة`, `${d}/${u.lessons.length} leçons`)}</span></div>${ic('chev', 18, 'class="flip"')}</a>`; }).join('')}</div>`).join('')}
      <a class="sr-next rise" href="${this.R}/narrate.all" style="margin-top:16px"><span>🌟</span><div><small>${tr('التحدي الأكبر', 'Le grand défi')}</small><b>${tr('ارْوِ السيرة كاملة', 'Raconter toute la Sîra')}</b><em>${S2.narr.all ? tr(`أفضل نتيجة: ${Q.ar(S2.narr.all.cov)}٪ · ${Q.ar(S2.narr.all.ord)}٪`, `${S2.narr.all.cov}% / ${S2.narr.all.ord}%`) : tr('من المولد إلى الوفاة: 31 محطة', 'De la naissance au décès : 31 étapes')}</em></div>${ic('chev', 20, 'class="flip"')}</a>`;
  },
  narrate(root, scope) {
    const S2 = this.st, D = this.data, evs = this.scopeEvents(scope); if (!evs.length) { location.hash = `${this.R}/narrate`; return; }
    const u = D.stages.flatMap((s) => s.units).find((x) => x.id === scope), title = u ? u.t : tr('السيرة كاملة', 'Toute la Sîra');
    const lessons = u ? u.lessons : D.lessons.filter((l) => l.st !== 's8').map((l) => l.id), notDone = lessons.filter((id) => !S2.done[id]);
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition; let rec = null, on = false, base = '';
    onLeave(() => { on = false; try { rec?.abort(); } catch (e) {} });
    const draft = (v) => { try { if (v === undefined) return localStorage.getItem('pdzs:nd:' + scope) || ''; localStorage.setItem('pdzs:nd:' + scope, v); } catch (e) { return ''; } };
    root.innerHTML = `${pageHead('🎙 ' + esc(title), tr(`${Q.ar(evs.length)} حدثاً ينتظر أن ترويه`, `${evs.length} événements à raconter`), `${this.R}/narrate`)}
      ${notDone.length ? `<div class="sr-warn">⚠️ ${tr(`لم تُكمل ${Q.ar(notDone.length)} من دروس هذه الوحدة بعد. يمكنك المحاولة، لكن الأفضل أن تُكملها أولاً.`, `${notDone.length} leçon(s) non terminée(s).`)}</div>` : ''}
      <section class="sr-card rise"><p class="sr-lead">${tr('احكِ القصة كما لو كنت تشرحها لصديق: من البداية إلى النهاية، بالترتيب، واذكر الأسماء والأماكن والأرقام المهمة. لا تنظر إلى الدروس!', 'Racontez comme à un ami : du début à la fin, avec les noms, lieux et chiffres.')}</p>
        <textarea class="input sr-narr" id="srNarr" dir="rtl" rows="10" placeholder="${tr('ابدأ الرواية هنا… أو اضغط الميكروفون وتكلّم', 'Écrivez ici… ou utilisez le micro')}">${esc(draft())}</textarea>
        <div class="sr-ntools">${SR ? `<button type="button" class="btn btn-ghost" data-mic>🎤 ${tr('ارْوِ بصوتك', 'Dicter')}</button>` : ''}<button type="button" class="btn btn-primary" data-grade>✓ ${tr('قيّم روايتي', 'Évaluer')}</button>${AI.hasKey() ? `<button type="button" class="btn btn-ghost" data-ai>✨ ${tr('ملاحظات المعلّم الذكي', 'Avis de l’IA')}</button>` : ''}</div></section>
      <div id="srNR"></div>`;
    const ta = root.querySelector('#srNarr'); ta.oninput = () => draft(ta.value);
    const showRes = () => {
      const g = this.grade(ta.value, evs), pass = g.cov >= 80 && g.ord >= 70, prev = S2.narr[scope];
      if (!prev || g.cov + g.ord > prev.cov + prev.ord || (pass && !prev.pass)) S2.narr[scope] = { cov: g.cov, ord: g.ord, pass: pass || !!prev?.pass, at: Date.now() };
      this.logAdd('narrate', scope, g.cov); this.save(); if (pass) UI.confetti(1);
      root.querySelector('#srNR').innerHTML = `<section class="sr-card rise"><div class="sr-nscore"><div class="sr-ring sm" style="--p:${g.cov}%"><b class="num">${Q.ar(g.cov)}٪</b><small>${tr('تغطية', 'couverture')}</small></div><div class="sr-ring sm" style="--p:${g.ord}%"><b class="num">${Q.ar(g.ord)}٪</b><small>${tr('ترتيب', 'ordre')}</small></div></div>
        <h2>${pass ? tr('🎙 أحسنت! أصبحت راوياً لهذه الوحدة', '🎙 Bravo, vous êtes narrateur !') : g.cov >= 50 ? tr('قريب! أكمل ما فاتك وحاول مرة أخرى', 'Presque ! Complétez et réessayez') : tr('بداية طيبة — راجع الأحداث ثم احكِها من جديد', 'Bon début — révisez et recommencez')}</h2>
        <ol class="sr-check">${g.res.map((r) => `<li class="${r.hit ? 'hit' : 'miss'}"><span>${r.hit ? '✓' : '✗'}</span><div><b>${esc(r.e.e)}</b><small>${esc(r.e.d)} · ${esc(r.e.lt)}</small></div></li>`).join('')}</ol>
        <p class="hint">${tr('الأحداث المعلّمة بـ ✗ لم تذكرها (أو لم تذكر ما يدل عليها). القياس آلي بالكلمات المفتاحية، فاذكر الأسماء والأماكن بوضوح.', 'Mesure automatique par mots-clés : citez clairement noms et lieux.')}</p></section>`;
      root.querySelector('#srNR').scrollIntoView({ behavior: 'smooth' });
    };
    root.onclick = async (e) => {
      if (e.target.closest('[data-grade]')) { if (ta.value.trim().split(/\s+/).length < 8) { UI.toast(tr('اكتب أو احكِ أكثر قليلاً', 'Racontez un peu plus')); return; } showRes(); }
      if (e.target.closest('[data-mic]')) {
        const b = e.target.closest('[data-mic]');
        if (on) { on = false; try { rec.stop(); } catch (er) {} b.classList.remove('rec'); b.innerHTML = `🎤 ${tr('ارْوِ بصوتك', 'Dicter')}`; return; }
        rec = new SR(); rec.lang = 'ar-SA'; rec.continuous = true; rec.interimResults = true; base = ta.value ? ta.value.trim() + ' ' : '';
        let fixed = '';
        rec.onresult = (ev) => { let inter = ''; for (let i = ev.resultIndex; i < ev.results.length; i++) { if (ev.results[i].isFinal) fixed += ev.results[i][0].transcript + ' '; else inter += ev.results[i][0].transcript; } ta.value = base + fixed + inter; draft(ta.value); ta.scrollTop = ta.scrollHeight; };
        rec.onend = () => { if (on) { base = ta.value.trim() + ' '; fixed = ''; try { rec.start(); } catch (er) {} } };
        rec.onerror = (ev) => { if (/not-allowed|service/.test(ev.error)) { on = false; UI.toast(tr('اسمح باستعمال الميكروفون', 'Autorisez le micro'), 'error'); } };
        on = true; try { rec.start(); } catch (er) {} b.classList.add('rec'); b.innerHTML = `⏹ ${tr('أوقف', 'Stop')}`;
      }
      if (e.target.closest('[data-ai]')) {
        const b = e.target.closest('[data-ai]'); if (ta.value.trim().split(/\s+/).length < 8) { UI.toast(tr('احكِ أكثر قليلاً أولاً', 'Racontez davantage')); return; }
        b.disabled = true; const old = b.innerHTML; b.innerHTML = '<span class="spin"></span>';
        try {
          const out = await AI.generate({ tool: 'sira', system: `أنت معلّم سيرة يقيّم رواية طالب. ${this.RULES}`, messages: [{ role: 'user', text: `الأحداث المرجعية بالترتيب:\n${evs.map((x, i) => `${i + 1}. ${x.d}: ${x.e}`).join('\n')}\n\nرواية الطالب:\n«${ta.value.slice(0, 6000)}»\n\nقيّم الرواية باختصار وبأسلوب مشجّع: 1) ما أحسن فيه، 2) الأحداث الناقصة، 3) أخطاء في الترتيب، 4) أي معلومة خاطئة (اسم/رقم/تاريخ/مكان) مع تصحيحها من المرجع، 5) نصيحة واحدة لتحسين الرواية. لا تضف أحداثاً من خارج المرجع.` }] });
          const box = document.createElement('section'); box.className = 'sr-card rise'; box.innerHTML = `<h2>✨ ${tr('ملاحظات المعلّم', 'Avis')}</h2><div class="md">${MD.render(out)}</div>`; root.querySelector('#srNR').prepend(box); box.scrollIntoView({ behavior: 'smooth' });
        } catch (er) { this.aiErr(er); }
        b.disabled = false; b.innerHTML = old;
      }
    };
  },

  /* =================== الخط الزمني ولعبة الترتيب =================== */
  timeline(root) {
    const S2 = this.st, D = this.data; let onlyDone = false;
    const draw = () => {
      root.innerHTML = `${pageHead('🧭 ' + tr('الخط الزمني للسيرة', 'Chronologie de la Sîra'), tr('كل الأحداث في مكانها', 'Tous les événements à leur place'), this.R)}
        <div class="sr-ntools"><button type="button" class="btn btn-primary" data-game>🎯 ${tr('لعبة الترتيب', 'Jeu d’ordre')}</button><button type="button" class="chip" data-only aria-pressed="${onlyDone}">${tr('ما درسته فقط', 'Seulement étudié')}</button></div>
        <div id="srGame"></div>
        ${D.stages.filter((st) => st.id !== 's8').map((st) => `<h3 class="sr-h3">${st.ico} ${esc(st.t)}</h3>${st.units.flatMap((u) => u.lessons).filter((id) => !onlyDone || S2.done[id]).map((id) => { const l = this.byId[id]; return `<div class="sr-tlb"><a href="${this.R}/l.${id}" class="sr-tlh"><b>${esc(l.t)}</b><small>${esc(l.date)}</small>${S2.done[id] ? '<em>✓</em>' : ''}</a><ol class="sr-tl sm">${l.tl.map((e) => `<li><span class="sr-tld">${esc(e.d)}</span><b>${esc(e.e)}</b></li>`).join('')}</ol></div>`; }).join('')}`).join('')}`;
    };
    const game = () => {
      const ids = D.lessons.filter((l) => l.st !== 's8' && (!onlyDone || S2.done[l.id])).map((l) => l.id);
      if (ids.length < 4) { UI.toast(tr('أكمل 4 دروس على الأقل، أو ألغِ «ما درسته فقط»', 'Terminez au moins 4 leçons')); return; }
      const chosen = this.shuffle(ids).slice(0, 5).sort((a, b) => this.byId[a].i - this.byId[b].i).map((id) => { const tl = this.byId[id].tl; return tl[Math.floor(Math.random() * tl.length)].e; });
      const q = { t: 'order', q: tr('رتّب هذه الأحداث من الأقدم إلى الأحدث:', 'Du plus ancien au plus récent :'), items: chosen };
      const box = root.querySelector('#srGame'); box.innerHTML = `<section class="sr-card rise">${this.quizHtml(q)}<div class="row-btns"><button type="button" class="btn btn-ghost btn-sm" data-game>↺ ${tr('جولة جديدة', 'Nouvelle partie')}</button></div></section>`;
      this.quizBind(box, q, (ok) => { this.logAdd('order', '', ok ? 100 : 0); this.save(); if (ok) UI.confetti(.4); });
      box.scrollIntoView({ behavior: 'smooth' });
    };
    root.onclick = (e) => { if (e.target.closest('[data-only]')) { onlyDone = !onlyDone; draw(); } else if (e.target.closest('[data-game]')) game(); };
    draw();
  },

  /* =================== دفتري: كل الملخصات =================== */
  notes(root) {
    const S2 = this.st, D = this.data;
    const list = D.lessons.filter((l) => S2.notes[l.id]);
    const all = () => list.map((l) => { const n = S2.notes[l.id]; return n.text + (n.mine?.trim() ? `\n\n✍️ ملاحظاتي:\n${n.mine}` : ''); }).join('\n\n────────────\n\n');
    root.innerHTML = `${pageHead('📓 ' + tr('دفتري', 'Mon cahier'), tr('ملخصات دروسك: عدّلها، انسخها، صدّرها', 'Vos résumés : modifier, copier, exporter'), this.R)}
      ${list.length ? `<div class="sr-ntools"><button type="button" class="chip" data-x="md">⬇️ ${tr('تصدير الكل (.md)', 'Exporter (.md)')}</button><button type="button" class="chip" data-x="txt">⬇️ ${tr('تصدير (.txt)', 'Exporter (.txt)')}</button><button type="button" class="chip" data-x="copy">📋 ${tr('نسخ الكل', 'Tout copier')}</button><button type="button" class="chip" data-x="print">🖨 ${tr('طباعة', 'Imprimer')}</button></div>
        ${list.map((l) => { const n = S2.notes[l.id]; return `<details class="sr-nb" data-id="${l.id}"><summary><b>${esc(l.t)}</b><small>${new Date(n.at).toLocaleDateString(lang() === 'ar' ? 'ar' : 'fr')}</small></summary>
          <textarea class="input sr-note-ta" dir="rtl" rows="14" data-f="text">${esc(n.text)}</textarea><label class="sr-lbl">✍️ ${tr('ملاحظاتي', 'Mes notes')}</label><textarea class="input" dir="rtl" rows="3" data-f="mine">${esc(n.mine || '')}</textarea>
          <div class="sr-ntools"><button type="button" class="chip" data-a="save">💾 ${tr('حفظ', 'Enregistrer')}</button><button type="button" class="chip" data-a="copy">📋 ${tr('نسخ', 'Copier')}</button><a class="chip" href="${this.R}/l.${l.id}">📖 ${tr('الدرس', 'Leçon')}</a><button type="button" class="chip" data-a="del">🗑 ${tr('حذف', 'Supprimer')}</button></div></details>`; }).join('')}`
      : `<div class="card pad sr-empty"><span>📓</span><p>${tr('في آخر كل درس تجد «ماذا أدوّن؟»: ملخصاً جاهزاً تحفظه هنا وتعود إليه دون إعادة الدرس.', 'À la fin de chaque leçon : « Que noter ? ».')}</p><a class="btn btn-primary" href="${this.R}">${tr('ابدأ درساً', 'Commencer')}</a></div>`}`;
    const dl = (ext) => { const blob = new Blob([`# دفتر السيرة النبوية — ارتقِ\n\n${all()}\n`], { type: ext === 'md' ? 'text/markdown;charset=utf-8' : 'text/plain;charset=utf-8' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `daftar-sira.${ext}`; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); };
    root.onclick = async (e) => {
      const x = e.target.closest('[data-x]');
      if (x) { const k = x.dataset.x; if (k === 'md' || k === 'txt') dl(k); if (k === 'copy') { try { await navigator.clipboard.writeText(all()); UI.toast(tr('نُسخ ✓', 'Copié ✓')); } catch (er) {} } if (k === 'print') { const w = window.open('', '_blank'); if (w) { w.document.write(`<html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>دفتر السيرة</title><style>body{font-family:Amiri,serif;white-space:pre-wrap;line-height:1.9;padding:24px;font-size:15px}</style></head><body>${esc(all())}</body></html>`); w.document.close(); w.print(); } } return; }
      const a = e.target.closest('[data-a]'); if (!a) return;
      const box = a.closest('.sr-nb'), id = box.dataset.id;
      if (a.dataset.a === 'save') { S2.notes[id] = { ...S2.notes[id], text: box.querySelector('[data-f="text"]').value, mine: box.querySelector('[data-f="mine"]').value, at: Date.now() }; this.save(); UI.toast(tr('حُفظ ✓', 'Enregistré ✓')); }
      if (a.dataset.a === 'copy') { try { await navigator.clipboard.writeText(box.querySelector('[data-f="text"]').value + '\n\n' + box.querySelector('[data-f="mine"]').value); UI.toast(tr('نُسخ ✓', 'Copié ✓')); } catch (er) {} }
      if (a.dataset.a === 'del') UI.modal({ title: tr('حذف الملخص؟', 'Supprimer ?'), body: `<p>${esc(this.byId[id].t)}</p>`, actions: [{ label: tr('إلغاء', 'Annuler') }, { label: tr('حذف', 'Supprimer'), cls: 'btn-primary', onClick: () => { delete S2.notes[id]; this.save(); this.notes(root); } }] });
    };
  },

  /* =================== لوحة التقدّم =================== */
  progress(root) {
    const S2 = this.st, D = this.data, N = D.lessons.length, done = Object.keys(S2.done).length, m = this.mastery(), due = this.dueCount();
    const dist = [0, 0, 0, 0, 0]; D.lessons.forEach((l) => dist[this.level(l.id)]++);
    const qs = Object.entries(S2.quiz).map(([id, a]) => ({ id, ...a[0] })).sort((a, b) => b.at - a.at);
    const avg = qs.length ? Math.round(100 * qs.reduce((x, q) => x + q.s / q.n, 0) / qs.length) : 0;
    const LOG = { lesson: ['📖', 'أكمل درس', 'Leçon terminée'], quiz: ['💡', 'اختبار درس', 'Quiz'], review: ['🔁', 'مراجعة', 'Révision'], test: ['📝', 'اختبار تراكمي', 'Test cumulatif'], narrate: ['🎙', 'تحدّي الراوي', 'Narration'], order: ['🎯', 'لعبة الترتيب', 'Jeu d’ordre'] };
    const last = S2.last && this.byId[S2.last.id];
    root.innerHTML = `${pageHead('📊 ' + tr('تقدّمي في السيرة', 'Ma progression'), '', this.R)}
      <div class="sr-stats rise">
        <div><b class="num">${Q.ar(Math.round(100 * done / N))}٪</b><span>${tr('إكمال السيرة', 'Complété')}</span></div>
        <div><b class="num">${Q.ar(done)}/${Q.ar(N)}</b><span>${tr('دروس مكتملة', 'Leçons')}</span></div>
        <div><b class="num">${Q.ar(due)}</b><span>${tr('تحتاج مراجعة', 'À réviser')}</span></div>
        <div><b class="num">${Q.ar(m)}٪</b><span>${tr('مستوى الإتقان', 'Maîtrise')}</span></div>
        <div><b class="num">${Q.ar(avg)}٪</b><span>${tr('متوسط الاختبارات', 'Moyenne quiz')}</span></div>
        <div><b class="num">${Q.ar(Object.values(S2.narr).filter((x) => x.pass).length)}</b><span>${tr('وحدات رويتها', 'Unités racontées')}</span></div>
      </div>
      ${last ? `<a class="sr-next rise" href="${this.R}/l.${last.id}"><span>📍</span><div><small>${tr('آخر نقطة وصلت إليها', 'Dernier point')}</small><b>${esc(last.t)}</b><em>${new Date(S2.last.at).toLocaleString(lang() === 'ar' ? 'ar' : 'fr')}</em></div>${ic('chev', 20, 'class="flip"')}</a>` : ''}
      <h3 class="sr-h3">${tr('مستويات الإتقان', 'Niveaux de maîtrise')}</h3>
      <div class="card pad sr-dist">${this.LV.map((l, i) => `<div><span>${['⚪', '📖', '💡', '🧠', '🎙'][i]} ${tr(l[0], l[1])}</span><i style="--p:${Math.round(100 * dist[i] / N)}%"></i><b class="num">${Q.ar(dist[i])}</b></div>`).join('')}
        <p class="hint">${tr('قارئ: أكمل الدرس · فاهم: 70٪+ في اختباره · حافظ: بطاقاته في المراجعة الأسبوعية فما فوق · راوٍ: روى وحدته بنجاح', 'Lecteur → Compris (70 %) → Mémorisé (cartes ≥ J+7) → Narrateur')}</p></div>
      ${qs.length ? `<h3 class="sr-h3">${tr('نتائج اختبارات الدروس', 'Résultats des quiz')}</h3><div class="card list">${qs.slice(0, 10).map((q) => `<a class="row" href="${this.R}/l.${q.id}"><span class="ri">${q.s / q.n >= .85 ? '🌟' : q.s / q.n >= .7 ? '✓' : '↺'}</span><div class="rt"><b>${esc(this.byId[q.id].t)}</b><span class="num">${Q.ar(q.s)}/${Q.ar(q.n)}</span></div></a>`).join('')}</div>` : ''}
      ${S2.tests.length ? `<h3 class="sr-h3">${tr('الاختبارات التراكمية', 'Tests cumulatifs')}</h3><div class="card list">${S2.tests.slice(0, 8).map((t) => `<div class="row"><span class="ri">📝</span><div class="rt"><b class="num">${Q.ar(t.s)}/${Q.ar(t.n)}</b><span>${esc(t.label)}</span></div></div>`).join('')}</div>` : ''}
      <h3 class="sr-h3">${tr('سجل التعلّم والمراجعات', 'Journal')}</h3>
      <div class="card list">${S2.log.length ? S2.log.slice(0, 25).map((x) => { const L = LOG[x.t] || ['•', x.t, x.t]; const t2 = x.id && this.byId[x.id] ? this.byId[x.id].t : x.id === 'all' ? tr('السيرة كاملة', 'Toute la Sîra') : (D.stages.flatMap((s) => s.units).find((u) => u.id === x.id) || D.stages.find((s) => s.id === x.id) || {}).t || ''; return `<div class="row"><span class="ri">${L[0]}</span><div class="rt"><b>${tr(L[1], L[2])}${t2 ? ' · ' + esc(t2) : ''}</b><span>${new Date(x.at).toLocaleString(lang() === 'ar' ? 'ar' : 'fr')}${x.s !== undefined && x.s !== null && x.s !== '' ? ' · ' + Q.ar(x.s) + '٪' : ''}</span></div></div>`; }).join('') : `<p class="pad muted">${tr('لا نشاط بعد.', 'Aucune activité.')}</p>`}</div>`;
  },
});
Mod.ready('sira');
