/* ارتقِ v4.8.0 — وحدة: أكاديميات اللغات (الدروس، التمارين، الاختبارات، الإدارة)
   تُحمَّل فقط عند فتح هذا القسم (انظر Mod في index.html). لا تعدّل هنا مباشرة دون تحديث رقم الإصدار. */
(() => { const s = document.createElement('style'); s.dataset.mod = 'lang'; s.textContent = ".sk-line{height:14px;margin:10px 0}.st-ok{background:rgba(5,150,105,.1);color:#047857}.st-warn{background:rgba(217,119,6,.12);color:#B45309}.st-bad{background:rgba(220,38,38,.1);color:var(--danger)}.st-wait{background:var(--surface-2);color:var(--muted)}[data-theme=\"dark\"] .st-ok{color:#34D399}[data-theme=\"dark\"] .st-warn{color:#FBBF24}.lab{display:flex;flex-direction:column;gap:3px;min-width:0}.lab span{display:none;font-size:11px;font-weight:800;color:var(--muted)}@media (max-width:760px){.lab span{display:block}}.lv-A0{--lv:#0F766E;--lv2:#2DD4BF}.lv-A1{--lv:#0369A1;--lv2:#7DD3FC}.lv-A2{--lv:#4F46E5;--lv2:#A5B4FC}.lv-B1{--lv:#7C3AED;--lv2:#C4B5FD}.lv-B2{--lv:#C026D3;--lv2:#F0ABFC}.lv-C1{--lv:#C2410C;--lv2:#FDBA74}.lv-C2{--lv:#A16207;--lv2:#F7D774}.sk-L{--sk:#0EA5E9;--skd:#0369A1}.sk-S{--sk:#F97316;--skd:#C2410C}.sk-R{--sk:#10B981;--skd:#047857}.sk-W{--sk:#8B5CF6;--skd:#6D28D9}.en-ltr{unicode-bidi:isolate}.en-badge{display:inline-grid;place-items:center;min-width:44px;height:44px;padding:0 8px;border-radius:14px;font-weight:800;font-size:16px;color:#fff;\n  background:linear-gradient(140deg,var(--lv2),var(--lv));box-shadow:0 6px 16px -8px var(--lv);flex:none;font-family:Inter,var(--font)}.en-badge.big{min-width:64px;height:64px;border-radius:20px;font-size:24px}.en-badge svg{width:20px;height:20px}.en-intro h2{font-size:19px;margin-bottom:6px}.en-levels{display:grid;gap:12px;margin-top:16px;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr))}.en-lvcard{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 14px;align-items:center;text-align:start;padding:16px;border-radius:var(--r);\n  background:var(--surface);border:1px solid var(--line);box-shadow:var(--shadow-sm);transition:transform .2s var(--ease),box-shadow .2s,border-color .2s;min-height:44px}.en-lvcard:hover{transform:translateY(-2px);box-shadow:var(--shadow);border-color:var(--lv2)}.en-lvcard .en-badge{grid-row:span 2}.en-lvcard .t b{display:block;font-size:16px}.en-lvcard .t small{color:var(--muted);font-size:12.5px}.en-lvcard .d{grid-column:1/-1;color:var(--text-2);font-size:13.5px;margin-top:6px;line-height:1.6}.en-hero{border-radius:24px;padding:22px;color:#fff;position:relative;overflow:hidden;\n  background:radial-gradient(120% 140% at 100% 0%,var(--lv2) 0%,transparent 55%),linear-gradient(145deg,var(--lv),#0B2A2E);box-shadow:var(--shadow-lg)}.en-hero::after{content:\"\";position:absolute;inset:0;background:var(--pattern);opacity:.08;pointer-events:none}.en-hero>*{position:relative;z-index:1}.en-hero-main{display:flex;align-items:center;gap:16px}.en-hero-main>div:nth-child(2){flex:1 1 170px}.en-hero .k{font-size:12.5px;font-weight:700;opacity:.8}.en-hero h2{font-size:clamp(19px,4.4vw,25px);line-height:1.35}.en-hero h2 .en-ltr{opacity:.75;font-weight:700;font-size:.75em}.en-hero p{margin-top:6px;opacity:.92;font-size:14px;line-height:1.7}.en-hero-act{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;margin-top:18px}.en-hero-act .btn-ghost{background:rgba(255,255,255,.12);color:#fff;border-color:rgba(255,255,255,.22)}.en-next{display:inline-flex;align-items:center;gap:6px;font-size:13px;opacity:.9;min-width:0;max-width:100%}.en-next .en-ltr{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.en-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:16px}@media (max-width:640px){.en-stats{grid-template-columns:repeat(2,minmax(0,1fr))}}.en-stat{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:12px 14px;min-width:0}.en-stat span{display:block;font-size:12px;font-weight:700;color:var(--muted)}.en-stat b{display:block;font-size:20px;margin-top:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.en-stat b small{font-size:13px;color:var(--muted)}.en-stat b a{font-size:14px;color:var(--brand)}.en-skills{display:grid;gap:10px;grid-template-columns:repeat(2,minmax(0,1fr))}@media (max-width:560px){.en-skills{grid-template-columns:minmax(0,1fr)}}.en-skill{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:6px 12px;padding:14px;border-radius:18px;background:var(--surface);border:1px solid var(--line);transition:transform .2s var(--ease),box-shadow .2s}.en-skill:hover{transform:translateY(-2px);box-shadow:var(--shadow)}.en-skill .ico{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;color:#fff;background:var(--skd)}.en-skill .nm b{display:block;font-size:15px}.en-skill .nm small{color:var(--muted);font-size:12px}.en-skill .pc{font-size:18px}.en-skill .en-bar{grid-column:1/-1}.en-hint{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:12px;padding:12px 14px;border-radius:14px;background:rgba(212,160,23,.1);border:1px solid rgba(212,160,23,.28);font-size:14px}.en-hint>span{flex:1;min-width:200px}.en-hint svg{color:var(--gold-lo);flex:none}.en-path{list-style:none;margin:0;padding:0;display:grid;gap:8px;position:relative}.en-node a{display:grid;grid-template-columns:auto minmax(0,1fr) minmax(90px,30%);align-items:center;gap:12px;padding:10px 14px;border-radius:16px;background:var(--surface);border:1px solid var(--line);min-height:60px}.en-node.cur a{border-color:var(--lv2);box-shadow:0 0 0 3px color-mix(in srgb,var(--lv2) 25%,transparent)}.en-node.next .en-badge{filter:saturate(.35);opacity:.75}.en-node .tx b{display:block;font-size:14.5px}.en-node .tx small{color:var(--muted);font-size:12px}.en-node .pv{display:grid;gap:4px;text-align:end}.en-node .pv b{font-size:13px}.en-note{display:flex;gap:10px;margin-top:22px;padding:14px;border-radius:14px;background:var(--surface-2);color:var(--text-2);font-size:13px;line-height:1.75}.en-note svg{flex:none;margin-top:3px;color:var(--brand)}.en-lvhead{border-top:4px solid var(--lv)}.en-lvhead p{color:var(--text-2);line-height:1.8}.en-goals{margin:12px 0 14px;font-size:14px}.en-goals ul{margin:6px 0 0;padding-inline-start:20px;display:grid;gap:4px;color:var(--text-2)}.en-tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:18px 0 12px}@media (max-width:560px){.en-tabs{grid-template-columns:repeat(2,minmax(0,1fr))}}.en-tab{display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:14px;background:var(--surface);border:1px solid var(--line);font-weight:700;font-size:14px;min-height:48px;min-width:0}.en-tab span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.en-tab svg{color:var(--sk);flex:none}.en-tab b{font-size:12.5px;color:var(--muted)}.en-tab.on{background:var(--skd);border-color:var(--skd);color:#fff}.en-tab.on svg,.en-tab.on b{color:#fff}.en-listhead{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:baseline;margin:6px 2px 10px;font-size:13px;color:var(--muted)}.en-listhead b{color:var(--text);font-size:15px}.en-list{list-style:none;margin:0;padding:0;display:grid;gap:10px}.en-row{display:flex;gap:14px;padding:10px;border-radius:18px;background:var(--surface);border:1px solid var(--line);transition:transform .18s var(--ease),box-shadow .18s}.en-row:hover{transform:translateY(-1px);box-shadow:var(--shadow)}.en-row.st-2{background:color-mix(in srgb,var(--ok) 5%,var(--surface))}.en-row .th{position:relative;flex:none;width:128px;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:var(--surface-3)}.en-row .th img{width:100%;height:100%;object-fit:cover;display:block}.en-row .th em{position:absolute;bottom:5px;inset-inline-end:5px;font-style:normal;font-size:11px;font-weight:700;color:#fff;background:#141414;padding:1px 6px;border-radius:6px}.en-row .bd{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1}.en-row .bd b{font-size:15px;line-height:1.35}.en-row .n{font-size:11.5px;color:var(--muted);font-weight:700}.en-row .g{font-size:13px;color:var(--text-2);line-height:1.5}@media (max-width:420px){.en-row .th{width:100px}.en-row .bd b{font-size:14px}}.en-lesson{display:grid;gap:16px;grid-template-columns:minmax(0,1fr)}@media (min-width:980px){.en-lesson{grid-template-columns:minmax(0,1fr) 320px;align-items:start}.en-side{position:sticky;top:calc(var(--top-h) + 16px)}}.en-main,.en-side{display:grid;gap:14px;min-width:0}.en-player{position:relative;aspect-ratio:16/9;border-radius:20px;overflow:hidden;background:#000;box-shadow:var(--shadow-lg)}.en-player iframe,.en-player #enYT{position:absolute;inset:0;width:100%;height:100%;border:0}.en-poster{position:absolute;inset:0;width:100%;height:100%;padding:0;display:block;cursor:pointer}.en-poster img{width:100%;height:100%;object-fit:cover;opacity:.88}.en-poster .pl{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:76px;height:76px;border-radius:50%;display:grid;place-items:center;color:#fff;\n  background:linear-gradient(140deg,#ff4e45,#c4120a);box-shadow:0 10px 30px rgba(0,0,0,.45);transition:transform .2s var(--spring)}.en-poster:hover .pl{transform:translate(-50%,-50%) scale(1.08)}.en-poster .rs{position:absolute;bottom:12px;inset-inline-start:12px;background:rgba(0,0,0,.75);color:#fff;font-size:12.5px;font-weight:700;padding:4px 10px;border-radius:999px}.en-perr{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:18px;text-align:center;color:#fff;background:#111}.en-perr p{font-size:14.5px;max-width:420px}.en-perr small{opacity:.7;font-size:12px;max-width:380px}.en-perr .row-btns{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}.en-perr .btn-ghost{color:#fff;border-color:rgba(255,255,255,.3);background:rgba(255,255,255,.08)}.en-watch{display:grid;gap:8px}.en-watch-top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;font-size:13px}.en-bar.watch{height:10px}.en-nav{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}.en-side h3{font-size:16px;margin-bottom:8px}.en-goal{display:flex;gap:8px;align-items:flex-start;font-size:14.5px;line-height:1.6}.en-goal svg{color:var(--brand);flex:none;margin-top:3px}.en-meta{display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px 14px;margin:14px 0;font-size:13.5px}.en-meta dt{color:var(--muted);font-weight:700}@media (pointer:coarse){.en-meta dd a{display:inline-flex;align-items:center;min-height:44px}.en-meta{align-items:center}}.en-meta dd{margin:0;min-width:0;overflow-wrap:anywhere}@media (max-width:480px){.en-hero{padding:18px}.en-hero-main{flex-wrap:wrap}.en-hero .en-ring{margin-inline-start:auto}.en-node a{grid-template-columns:auto minmax(0,1fr) 72px;gap:10px}}.en-est{margin-top:14px;font-size:13px;opacity:.92}.en-est a{color:#fff;text-decoration:underline;text-underline-offset:3px}.en-px{display:grid;gap:14px}.en-px-head{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}.en-px-head h3{display:flex;align-items:center;gap:8px;font-size:17px}.en-px .sm,.en-test .sm{font-size:13px;line-height:1.7}.en-items{display:grid;gap:12px}.en-it{padding:14px;border-radius:16px;background:var(--surface-2);display:grid;gap:10px}.en-it .qq,.qq{font-weight:700;font-size:15px;line-height:1.6}.qq.big{font-size:18px;margin:8px 0 4px}.en-opts{display:grid;gap:8px}.en-opt{text-align:start;padding:11px 14px;border-radius:12px;background:var(--surface);border:1.5px solid var(--line-2);font-weight:600;min-height:46px;transition:border-color .15s,background .15s}.en-opt:hover{border-color:var(--brand-2)}.en-opt.ok{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 12%,var(--surface))}.en-opt.no{border-color:var(--danger);background:color-mix(in srgb,var(--danger) 10%,var(--surface))}.en-it.lock .en-opt{pointer-events:none}.en-gap{display:flex;gap:8px}.en-gap .input{flex:1;min-width:0}.en-gap .input.ok{border-color:var(--ok)}.en-gap .input.no{border-color:var(--danger)}.en-built{min-height:48px;padding:8px;border-radius:12px;border:1.5px dashed var(--line-2);display:flex;flex-wrap:wrap;gap:6px;background:var(--surface)}.en-bank{display:flex;flex-wrap:wrap;gap:6px}.en-chip{padding:8px 12px;border-radius:999px;background:var(--surface);border:1px solid var(--line-2);font-weight:700;font-size:14px;min-height:40px}.en-built .en-chip{background:color-mix(in srgb,var(--brand) 12%,var(--surface));border-color:var(--brand-2)}.en-say{display:grid;gap:10px}.en-sent{padding:12px 14px;border-radius:16px;background:var(--surface-2);border:1.5px solid transparent;display:grid;gap:8px}.en-sent.ok{border-color:var(--ok)}.en-sent.no{border-color:var(--warn)}.en-sent .tx{font-size:17px;font-weight:700}.en-sent .acts{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.en-sent .self{display:inline-flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:12.5px;color:var(--muted);margin-inline-start:auto}.en-sent .self .en-chip{font-size:12.5px;padding:6px 10px;min-height:36px}.en-sent [data-a=\"rec\"].on,.en-sent [data-a=\"record\"].on{animation:enpulse 1s infinite}.en-sent audio{width:100%;max-width:340px;height:36px}.en-wr{display:grid;gap:10px}.en-wr .en-task{display:block;padding:12px 14px;border-radius:14px;background:var(--surface-2)}.en-wr .en-task p{margin:4px 0;font-weight:600;line-height:1.6}.en-wr textarea{min-height:140px;font-size:15px;line-height:1.7;resize:vertical}.en-wr .wc{font-size:12.5px;color:var(--muted)}.en-wr .wc.ok{color:var(--ok);font-weight:700}.en-wr .model{padding:12px 14px;border-radius:14px;border:1px solid rgba(212,160,23,.35);background:rgba(212,160,23,.08);font-size:14px;line-height:1.75}.en-wr .ai{padding:12px 14px;border-radius:14px;background:var(--surface-2);font-size:14px}.en-wr .checks{display:grid;gap:6px;font-size:14px}.en-wr .ck{display:flex;gap:8px;align-items:flex-start;min-height:36px;cursor:pointer}.en-wr .ck input{margin-top:4px;width:18px;height:18px;flex:none}.en-px-foot{display:flex;flex-wrap:wrap;align-items:center;gap:12px;padding-top:6px;border-top:1px solid var(--line)}.en-master{display:grid;gap:10px;margin-top:14px}.en-master h3{font-size:16px}.en-master ul{list-style:none;margin:0;padding:0;display:grid;gap:6px;font-size:13.5px}.en-master li{display:flex;gap:8px;align-items:flex-start;color:var(--text-2)}.en-master li i{width:15px;height:15px;border-radius:50%;border:2px solid var(--line-2);flex:none;margin-top:3px}.en-master li.ok{color:var(--ok)}.en-master li svg{flex:none;margin-top:2px}.en-master.is-ok{border:1.5px solid var(--ok)}.en-master .btn{justify-self:start}.en-test{display:grid;gap:12px;max-width:720px;margin-inline:auto}.en-qbox{display:grid;gap:10px}.en-qbox .en-bar{margin-bottom:6px}.en-listen{display:flex;justify-content:center}.en-plsk{display:grid;gap:10px;margin:14px auto 6px;max-width:420px;text-align:start}.en-plsk>div{display:grid;grid-template-columns:1fr auto;gap:4px 10px;align-items:center}.en-plsk>div>b{font-size:13.5px}.en-plsk .en-bar{grid-column:1/-1}.en-pldet{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.en-review{background:var(--surface-2);border-radius:14px;padding:10px 14px}.en-review summary{cursor:pointer;font-weight:700;min-height:36px;display:flex;align-items:center}.en-review ol{margin:8px 0 0;padding-inline-start:20px;display:grid;gap:10px;font-size:14px;line-height:1.6}@media (max-width:420px){.en-sent .self{margin-inline-start:0}.en-gap{flex-wrap:wrap}.en-gap .btn{width:100%}}@media (pointer:coarse){.en-chip,.en-sent .self .en-chip,.en-wr .ck,.en-review summary,.en-est a{min-height:44px}.en-est a{display:inline-flex;align-items:center}}.en-idle{display:flex;gap:10px;align-items:flex-start;margin-top:14px;padding:12px 14px;border-radius:14px;background:color-mix(in srgb,var(--warn) 10%,var(--surface));border:1px solid color-mix(in srgb,var(--warn) 35%,transparent);font-size:14px;line-height:1.6}.en-idle svg{color:var(--warn);flex:none;margin-top:2px}.en-motiv{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:16px}@media (max-width:760px){.en-motiv{grid-template-columns:minmax(0,1fr)}}.en-mcard{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:18px;background:var(--surface);border:1px solid var(--line);min-width:0}.en-mcard>div{display:grid;gap:2px;min-width:0}.en-mcard b{font-size:14px}.en-mcard span{font-size:16px;font-weight:800}.en-mcard small{font-size:12px;color:var(--muted);line-height:1.5}.en-mcard .en-ring{color:var(--brand)}.en-mcard .en-ring b{color:var(--text);font-size:15px}.en-mcard.wk .en-bar{margin:6px 0 2px}.en-flame{position:relative;width:58px;height:58px;border-radius:18px;display:grid;place-items:center;color:var(--muted);background:var(--surface-2);flex:none}.en-flame.on{color:#EA580C;background:rgba(234,88,12,.12)}.en-flame b{position:absolute;bottom:3px;inset-inline-end:6px;font-size:13px;color:var(--text)}.en-goalbtn{grid-column:1/-1;justify-self:start}.en-chart svg{width:100%;height:150px;display:block}.en-chart rect{fill:color-mix(in srgb,var(--brand-2) 45%,var(--surface-3))}.en-chart rect.hit{fill:var(--brand)}.en-chart line.goal{stroke:var(--gold);stroke-width:1.5;stroke-dasharray:5 4}.en-chart text{font-size:11px;fill:var(--muted);font-family:var(--font)}.en-legend{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:12px;color:var(--muted);margin-top:6px}.en-legend span{display:inline-flex;align-items:center;gap:6px}.en-legend i{width:12px;height:12px;border-radius:3px;background:color-mix(in srgb,var(--brand-2) 45%,var(--surface-3))}.en-legend i.hit{background:var(--brand)}.en-legend i.line{height:0;border-top:2px dashed var(--gold);border-radius:0;width:16px}.en-badges{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,150px),1fr));gap:10px}.en-bdg{display:grid;justify-items:center;text-align:center;gap:4px;padding:14px 10px;border-radius:18px;background:var(--surface);border:1px solid var(--line);opacity:.62}.en-bdg .ico{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:var(--surface-3);color:var(--muted)}.en-bdg b{font-size:13.5px}.en-bdg small{font-size:11.5px;color:var(--muted);line-height:1.45}.en-bdg.on{opacity:1;border-color:rgba(212,160,23,.45);background:linear-gradient(180deg,rgba(247,215,116,.14),var(--surface))}.en-bdg.on .ico{background:linear-gradient(140deg,var(--gold-hi),var(--gold-lo));color:#3b2a00}.en-admin-info{display:grid;gap:10px;font-size:14px;line-height:1.7}.en-adfilter{display:flex;gap:8px;margin:14px 0}.en-adfilter .input{flex:1;min-width:0}.en-adlist{list-style:none;margin:0;padding:0;display:grid;gap:8px}.en-adlist li{display:flex;align-items:center;gap:10px;padding:8px;border-radius:14px;background:var(--surface);border:1px solid var(--line);flex-wrap:wrap}.en-adlist li.hid{opacity:.55}.en-adlist img{width:96px;height:54px;border-radius:8px;object-fit:cover;background:var(--surface-3);flex:none}.en-adlist .tx{flex:1;min-width:150px;display:grid;gap:2px}.en-adlist .tx b{font-size:14px}.en-adlist .tx small{font-size:12px;color:var(--muted);direction:ltr;text-align:start}.en-adlist .ac{display:flex;gap:2px;flex-wrap:wrap}.en-adlist .ac .icon-btn:disabled{opacity:.3}.modal.en-edit{max-width:560px}.modal.en-edit .ck{display:flex;gap:8px;align-items:center;min-height:44px}.fgrid{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}@media (max-width:420px){.fgrid{grid-template-columns:minmax(0,1fr)}}.fgrid{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}.fgrid>.full{grid-column:1/-1}@media (max-width:420px){.fgrid{grid-template-columns:1fr}}.cover.st-classic .frame{border:4px double var(--ac);outline:1px solid var(--ac);outline-offset:-12px}.cover.st-modern .frame{inset:0}.cover.st-modern .frame::before{content:\"\";position:absolute;top:0;bottom:0;inset-inline-start:0;width:22px;background:var(--ac)}.cover.st-modern .frame::after{content:\"\";position:absolute;top:0;inset-inline:0;height:6px;background:linear-gradient(90deg,var(--ac),transparent)}.cover.st-minimal .frame{inset:40px auto auto 50%;width:120px;height:3px;transform:translateX(-50%);background:var(--ac)}"; document.head.appendChild(s); })();
Object.assign(EN, {
  TITLE: 'English Academy', LN_AR: 'الإنجليزية', LN_FR: 'anglais', SUB_AR: 'أكاديمية الإنجليزية · من A0 إلى C2', SUB_FR: 'Académie d’anglais · de A0 à C2',
  SK_ICON: { L: 'headphones', S: 'mic', R: 'book', W: 'pen' },
  _st: 0,
  saveSoon() { clearTimeout(this._st); this._st = setTimeout(() => this.save(), 1200); },
  activeDays() { return Object.values(this.load().days).filter((v) => v >= 60).length; },
  /* الدرس التالي المقترح: آخر درس قيد المشاهدة، وإلا أول درس غير مكتمل في المستوى الحالي */
  weakest(lv) {
    const arr = this.SKILLS.map((sk) => ({ sk, p: this.pct(this.list(lv, sk)) }));
    arr.sort((a, b) => a.p - b.p);
    return arr[0].p === arr[arr.length - 1].p ? null : arr[0];
  },

  /* ---------- أدوات العرض ---------- */
  skName(sk) { const s = this.data.skills[sk]; return lang() === 'ar' ? s.ar : s.fr; },
  lvName(lv) { const x = this.data.lvById[lv]; return lang() === 'ar' ? x.ar : x.fr; },
  goal(l) { return lang() === 'ar' ? l.gar : l.gfr; },
  dur(s) { s = Math.round(s || 0); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return h ? `${h}:${pad2(m)}:${pad2(x)}` : `${m}:${pad2(x)}`; },
  hours(s) { const h = s / 3600; return h < 1 ? `${Math.round(s / 60)} ${tr('د', 'min')}` : `${h.toFixed(1)} ${tr('سا', 'h')}`; },
  en(s) { return `<span lang="${this.LANG}" dir="ltr" class="en-ltr">${esc(s)}</span>`; },
  thumb(yt) { return `https://i.ytimg.com/vi/${encodeURIComponent(yt)}/mqdefault.jpg`; },
  bar(p, cls = '') { return `<div class="en-bar ${cls}" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div>`; },
  lessonHref(l) { return `${this.R}/l.${l.id}`; },

  /* ---------- نقطة الدخول من الموجّه ---------- */
  view() {
    return `<div id="enRoot" class="en"><div class="sk sk-hero"></div><div class="grid" style="margin-top:20px"><div class="sk sk-card"></div><div class="sk sk-card"></div></div></div>`;
  },
  async mount(arg) {
    const root = $('#enRoot'); if (!root) return;
    try { await this.content(); }
    catch (e) {
      root.innerHTML = `${pageHead(this.TITLE, '', '#/tools')}<div class="card soon-box"><h2>${tr('تعذر تحميل الدروس', 'Impossible de charger les leçons')}</h2><p>${tr('تحقق من اتصالك بالإنترنت ثم أعد المحاولة.', 'Vérifiez votre connexion puis réessayez.')}</p><button class="btn btn-primary" type="button" data-en="retry" style="margin-top:16px">${tr('إعادة المحاولة', 'Réessayer')}</button></div>`;
      root.querySelector('[data-en="retry"]').onclick = () => Router.render(true);
      return;
    }
    if (!$('#enRoot')) return; // غادر الطالب الصفحة أثناء التحميل
    const P = this.load();
    if (arg.startsWith('l.')) return this.lessonPage(root, arg.slice(2));
    if (arg === 'place') return this.testPage(root, 'place');
    if (arg === 'admin' || arg.startsWith('admin.')) return this.adminPage(root, arg.slice(6));
    if (arg.startsWith('test.') && this.LEVELS.includes(arg.slice(5))) return this.testPage(root, 'exam', arg.slice(5));
    const [lv, sk] = arg.split('.');
    if (this.LEVELS.includes(lv)) return this.levelPage(root, lv, this.SKILLS.includes(sk) ? sk : null);
    if (!P.cur) return this.pickPage(root);
    this.homePage(root);
  },

  /* ---------- 1) اختيار المستوى لأول مرة ---------- */
  pickPage(root) {
    const D = this.data;
    root.innerHTML = `${pageHead(this.TITLE, tr('تعلّم ' + this.LN_AR + ` من الصفر حتى ${this.LEVELS[this.LEVELS.length - 1]}: 4 مهارات، ${this.LEVELS.length} مستويات، ` + D.lessons.length + ' درساً', `De zéro à ${this.LEVELS[this.LEVELS.length - 1]} : 4 compétences, ${this.LEVELS.length} niveaux, ` + D.lessons.length + ' leçons'), '#/tools')}
      <div class="card pad rise en-intro">
        <h2>${tr('من أين تبدأ؟', 'Par où commencer ?')}</h2>
        <p class="muted">${tr('لست متأكداً من مستواك؟ اجتز اختبار تحديد المستوى (10 إلى 25 دقيقة)، أو اختر مستواك مباشرة من القائمة. يمكنك تغييره في أي وقت.', 'Pas sûr de votre niveau ? Passez le test de positionnement (10 à 25 min) ou choisissez directement. Vous pourrez changer.')}</p>
        <a class="btn btn-gold" href="${this.R}/place" style="margin-top:12px">${ic('target', 17)} ${tr('اختبار تحديد المستوى', 'Test de positionnement')}</a>
      </div>
      <div class="en-levels">${D.levels.map((x, i) => `
        <button type="button" class="en-lvcard lv-${x.id} rise" style="--i:${i}" data-en="pick" data-lv="${x.id}">
          <span class="en-badge lv-${x.id}">${x.id}</span>
          <span class="t"><b>${esc(this.lvName(x.id))}</b><small>${this.en(x.name)}</small></span>
          <span class="d">${esc(lang() === 'ar' ? x.can_ar : x.can_fr)}</span>
        </button>`).join('')}</div>`;
    root.querySelectorAll('[data-en="pick"]').forEach((b) => b.onclick = () => {
      const P = this.load(); P.cur = b.dataset.lv; P.since = P.since || Date.now(); this.save();
      UI.toast(tr(`مستواك الحالي: ${P.cur}`, `Votre niveau : ${P.cur}`));
      Router.render();
    });
  },

  /* ---------- 2) لوحة الطالب ---------- */
  homePage(root) {
    this.checkRewards();
    const D = this.data, P = this.load(), lv = P.cur;
    const lvList = this.list(lv), lvPct = this.pct(lvList), lvDone = this.done(lvList);
    const all = D.lessons.filter((l) => !l.hidden), allDone = this.done(all);
    const next = this.nextLesson(lv);
    const weak = this.weakest(lv);
    const last = P.last && D.byId[P.last.id];
    const lastAct = P.last ? new Intl.DateTimeFormat(lang() === 'ar' ? 'ar-DZ' : 'fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(P.last.at)) : '—';
    const left = lvList.length - lvDone;
    const nextLv = this.LEVELS[this.LEVELS.indexOf(lv) + 1];
    const msg = lvDone === lvList.length
      ? tr(`أكملت كل دروس مستوى ${lv} 🎉 بقي لك اختبار الانتقال.`, `Toutes les leçons du niveau ${lv} sont terminées 🎉 Il reste le test de passage.`)
      : tr(`أكملت ${lvPct}% من مستوى ${lv}. بقي لك ${left} ${left === 1 ? 'درس' : left <= 10 ? 'دروس' : 'درساً'} واختبار الانتقال${nextLv ? ' إلى ' + nextLv : ''}.`, `Vous avez fait ${lvPct}% du niveau ${lv}. Il reste ${left} leçon${left > 1 ? 's' : ''} et le test de passage${nextLv ? ' vers ' + nextLv : ''}.`);
    const est = this.estimate(), ms = this.mastery(lv);
    const nextIdx = this.LEVELS.indexOf(lv);

    root.innerHTML = `${pageHead(this.TITLE, tr(this.SUB_AR, this.SUB_FR), '#/tools')}
      <section class="en-hero lv-${lv} rise">
        <div class="en-hero-main">
          <span class="en-badge big">${lv}</span>
          <div style="min-width:0"><div class="k">${tr('مستواك الحالي', 'Votre niveau')}</div><h2>${esc(this.lvName(lv))} ${this.lvName(lv) !== D.lvById[lv].name ? this.en('· ' + D.lvById[lv].name) : ''}</h2><p>${esc(msg)}</p></div>
          ${this.ring(lvPct)}
        </div>
        <div class="en-hero-act">
          ${next ? `<a class="btn btn-gold" href="${this.lessonHref(next)}">${ic('play', 18)} ${this.status(next) === 1 ? tr('أكمل الدرس', 'Reprendre') : tr('ابدأ الدرس التالي', 'Leçon suivante')}</a>
          <span class="en-next">${ic(this.SK_ICON[next.sk], 15)} ${esc(this.skName(next.sk))} · ${this.en(next.t)}</span>` : ''}
          <a class="btn btn-ghost" href="${this.R}/${lv}">${tr('دروس المستوى', 'Leçons du niveau')}</a>
          <a class="btn btn-ghost" href="${this.R}/test.${lv}">${ic('target', 16)} ${tr('اختبار الانتقال', 'Test de passage')}${ms.tb !== null ? ` · ${ms.tb}%` : ''}</a>
        </div>
        <div class="en-est">${est ? tr(`مستواك التقديري: <b>${est}</b> (تقدير داخلي، ليس شهادة رسمية)`, `Niveau estimé : <b>${est}</b> (indicatif, pas un certificat)`) : tr('لم يُقدَّر مستواك بعد.', 'Niveau pas encore estimé.')} · <a href="${this.R}/place">${this.load().place ? tr('أعد اختبار تحديد المستوى', 'Refaire le positionnement') : tr('اختبار تحديد المستوى', 'Test de positionnement')}</a></div>
      </section>

      ${this.motivHtml()}
      <div class="en-stats rise" style="--i:1">
        ${[[tr('دروس مكتملة', 'Leçons terminées'), `${allDone}<small>/${all.length}</small>`],
           [tr('دروس متبقية', 'Leçons restantes'), all.length - allDone],
           [tr('وقت التعلم', 'Temps d’apprentissage'), this.hours(this.totalSec())],
           [tr('أيام التعلم', 'Jours d’apprentissage'), this.activeDays()],
           [tr('آخر درس', 'Dernière leçon'), last ? `<a href="${this.lessonHref(last)}">${this.en(last.t)}</a>` : '—'],
           [tr('آخر نشاط', 'Dernière activité'), esc(lastAct)]
          ].map(([k, v]) => `<div class="en-stat"><span>${k}</span><b class="num">${v}</b></div>`).join('')}
      </div>

      <section class="section">
        <div class="sec-head"><h2><span class="bar"></span>${tr(`المهارات الأربع في ${lv}`, `Les 4 compétences en ${lv}`)}</h2></div>
        <div class="en-skills">${this.SKILLS.map((sk) => { const li = this.list(lv, sk), p = this.pct(li); return `
          <a class="en-skill sk-${sk}" href="${this.R}/${lv}.${sk}"><span class="ico">${ic(this.SK_ICON[sk], 20)}</span>
            <span class="nm"><b>${esc(this.skName(sk))}</b><small>${this.done(li)}/${li.length} ${tr('دروس', 'leçons')}</small></span>
            <b class="num pc">${p}%</b>${this.bar(p, 'sk-' + sk)}</a>`; }).join('')}</div>
        ${weak ? `<div class="en-hint">${ic('target', 18)}<span>${tr(`ركّز على <b>${esc(this.skName(weak.sk))}</b>: هي أضعف مهارة عندك في هذا المستوى (${weak.p}%).`, `Travaillez <b>${esc(this.skName(weak.sk))}</b> : c'est votre compétence la plus faible à ce niveau (${weak.p}%).`)}</span><a class="link-more" href="${this.R}/${lv}.${weak.sk}">${tr('ابدأ', 'Commencer')} ${ic('chev', 15, 'class="flip"')}</a></div>` : ''}
      </section>

      <section class="section">
        <div class="sec-head"><h2><span class="bar"></span>${tr('خريطة التقدم', 'Carte de progression')}</h2></div>
        <ol class="en-path">${this.LEVELS.map((x, i) => { const li = this.list(x), p = this.pct(li), dn = this.done(li); const state = dn === li.length && li.length ? 'done' : x === lv ? 'cur' : i < nextIdx ? 'past' : 'next'; return `
          <li class="en-node ${state} lv-${x}"><a href="${this.R}/${x}">
            <span class="en-badge lv-${x}">${state === 'done' ? ic('check', 18) : x}</span>
            <span class="tx"><b>${x} · ${esc(this.lvName(x))}</b><small>${state === 'cur' ? tr('أنت هنا', 'Vous êtes ici') + ' · ' : ''}${tr(`${li.length - dn} درس متبقٍ`, `${li.length - dn} leçon(s) restante(s)`)}</small></span>
            <span class="pv"><b class="num">${p}%</b>${this.bar(p)}</span></a></li>`; }).join('')}</ol>
      </section>

      <div class="en-note">${ic('info', 16)}<span>${tr('يُحسب الدرس مكتملاً عندما تشاهد 85% من الفيديو فعلاً داخل الموقع. القفز إلى النهاية لا يُحتسب. التقدم محفوظ على هذا الجهاز فقط، وتنقله بالنسخة الاحتياطية من الإعدادات. التقييم داخلي وتقديري، وليس شهادة CEFR رسمية.', 'Une leçon est terminée quand 85% de la vidéo a réellement été regardée ici. Avancer à la fin ne compte pas. La progression reste sur cet appareil (transférable via la sauvegarde). Évaluation interne et indicative, pas un certificat CECRL officiel.')}</span></div>
      <div class="row-btns" style="margin-top:12px"><button type="button" class="btn btn-ghost btn-sm" data-en="chg">${tr('تغيير مستواي', 'Changer de niveau')}</button><a class="btn btn-ghost btn-sm" href="${this.R}/admin">${ic('sliders', 15)} ${tr('إدارة الدروس (للمسؤول)', 'Gérer les leçons (admin)')}</a></div>
      ${Ads.banner('tools-bottom')}`;
    root.querySelector('[data-en="chg"]').onclick = () => { this.load().cur = null; this.save(); Router.render(); };
    root.querySelector('[data-en="goals"]').onclick = () => this.editGoals();
  },

  /* ---------- 3) صفحة المستوى ---------- */
  levelPage(root, lv, sk) {
    const D = this.data, x = D.lvById[lv], P = this.load();
    sk = sk || (this.weakest(lv)?.sk) || 'L';
    const li = this.list(lv, sk);
    const goals = lang() === 'ar' ? x.goals_ar : x.goals_fr;
    root.innerHTML = `${pageHead(`${lv} · ${esc(this.lvName(lv))}`, this.en(x.name), this.R)}
      <section class="card pad en-lvhead lv-${lv} rise">
        <p>${esc(lang() === 'ar' ? x.dar : x.dfr)}</p>
        <div class="en-goals"><b>${tr('في نهاية هذا المستوى ستستطيع:', 'À la fin de ce niveau, vous saurez :')}</b><ul>${goals.map((g) => `<li>${esc(g)}</li>`).join('')}</ul></div>
        ${P.cur === lv ? `<span class="en-tag done">${ic('check', 13)} ${tr('مستواك الحالي', 'Votre niveau actuel')}</span>` : `<button class="btn btn-ghost btn-sm" type="button" data-en="setlv">${tr('اجعله مستواي الحالي', 'En faire mon niveau')}</button>`}
      </section>
      ${this.masteryHtml(lv)}
      <div class="en-tabs rise" role="tablist" style="--i:1">${this.SKILLS.map((s) => { const p = this.pct(this.list(lv, s)); return `
        <a role="tab" aria-selected="${s === sk}" class="en-tab sk-${s} ${s === sk ? 'on' : ''}" href="${this.R}/${lv}.${s}">${ic(this.SK_ICON[s], 17)}<span>${esc(this.skName(s))}</span><b class="num">${p}%</b></a>`; }).join('')}</div>
      <div class="en-listhead"><b>${this.en(`${lv} ${D.skills[sk].en}`)}</b><span>${this.done(li)}/${li.length} ${tr('مكتملة', 'terminées')} · ${this.dur(li.reduce((s, l) => s + l.dur, 0))}</span></div>
      <ol class="en-list">${li.map((l, i) => `
        <li class="rise" style="--i:${Math.min(i, 8)}"><a class="en-row st-${this.status(l)}" href="${this.lessonHref(l)}">
          <span class="th"><img loading="lazy" decoding="async" src="${this.thumb(l.yt)}" alt="" width="128" height="72"><em class="num">${this.dur(l.dur)}</em></span>
          <span class="bd"><small class="n">${tr('الدرس', 'Leçon')} ${i + 1}</small><b>${this.en(l.t)}</b><span class="g">${esc(this.goal(l))}</span>${this.stTag(l)}</span>
        </a></li>`).join('')}</ol>`;
    root.querySelector('[data-en="setlv"]')?.addEventListener('click', () => { P.cur = lv; P.since = P.since || Date.now(); this.save(); UI.toast(tr(`مستواك الحالي: ${lv}`, `Votre niveau : ${lv}`)); Router.render(true); });
  },

  /* ---------- 4) صفحة الدرس + المشغل ---------- */
  lessonPage(root, id) {
    const D = this.data, l = D.byId[id];
    if (!l) { root.innerHTML = Views.notFound(); return; }
    const sib = this.list(l.lv, l.sk), idx = sib.findIndex((x) => x.id === l.id);
    const prev = sib[idx - 1], next = sib[idx + 1];
    const r = this.rec(l.id);
    const resume = r && r.pos > 5 && r.pos < (r.dur || l.dur) - 10 ? r.pos : 0;
    const ytUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(l.yt)}`;
    root.innerHTML = `${pageHead(this.en(l.t), `${l.lv} · ${esc(this.skName(l.sk))} · ${tr('الدرس', 'Leçon')} ${idx + 1}/${sib.length}`, `${this.R}/${l.lv}.${l.sk}`)}
      <div class="en-lesson">
        <div class="en-main">
          <div class="en-player" id="enPlayer">
            <button type="button" class="en-poster" data-en="play" aria-label="${tr('تشغيل الفيديو', 'Lire la vidéo')}">
              <img src="https://i.ytimg.com/vi/${encodeURIComponent(l.yt)}/hqdefault.jpg" alt="" decoding="async">
              <span class="pl">${ic('play', 30)}</span>
              ${resume ? `<span class="rs">${tr('استكمال من', 'Reprendre à')} ${this.dur(resume)}</span>` : ''}
            </button>
          </div>
          <div class="en-watch card pad">
            <div class="en-watch-top"><span id="enStatus">${this.stTag(l)}</span><span class="muted num" id="enCov">${tr('شوهد فعلياً', 'Vu réellement')}: ${Math.round(this.cov(l) * 100)}%</span></div>
            ${this.bar(Math.round(this.cov(l) * 100), 'watch').replace('class="en-bar', 'id="enBar" class="en-bar')}
            <small class="muted">${tr('يكتمل الدرس عند مشاهدة 85% من الفيديو فعلاً + نتيجة 60% في التمرين. التقديم السريع لا يُحتسب.', 'Leçon validée : 85% de visionnage réel + 60% à l’exercice. Avancer rapidement ne compte pas.')}</small>
          </div>
          <div id="enPx"><div class="sk" style="height:180px;border-radius:20px"></div></div>
          <div class="en-nav">
            ${prev ? `<a class="btn btn-ghost" href="${this.lessonHref(prev)}">${ic('back', 16, 'class="flip"')} ${tr('السابق', 'Précédent')}</a>` : '<span></span>'}
            ${next ? `<a class="btn btn-primary" href="${this.lessonHref(next)}">${tr('الدرس التالي', 'Leçon suivante')} ${ic('chev', 16, 'class="flip"')}</a>` : `<a class="btn btn-primary" href="${this.R}/${l.lv}">${tr('العودة للمستوى', 'Retour au niveau')}</a>`}
          </div>
        </div>
        <aside class="en-side">
          <div class="card pad">
            <h3>${tr('هدف الدرس', 'Objectif')}</h3>
            <p class="en-goal">${ic('target', 18)} <span>${esc(this.goal(l))}</span></p>
            <dl class="en-meta">
              <dt>${tr('المستوى', 'Niveau')}</dt><dd><a href="${this.R}/${l.lv}">${l.lv} · ${esc(this.lvName(l.lv))}</a></dd>
              <dt>${tr('المهارة', 'Compétence')}</dt><dd>${esc(this.skName(l.sk))}</dd>
              <dt>${tr('المدة', 'Durée')}</dt><dd class="num">${this.dur(l.dur)}</dd>
              <dt>${tr('المصدر', 'Source')}</dt><dd>${this.en(l.ch)}</dd>
            </dl>
            <a class="btn btn-ghost btn-sm" href="${ytUrl}" target="_blank" rel="noopener">${ic('play', 15)} ${tr('افتح على YouTube', 'Ouvrir sur YouTube')}</a>
          </div>
        </aside>
      </div>`;
    root.querySelector('[data-en="play"]').onclick = () => this.play(l, resume);
    this.mountPractice(l);
  },

  /* ---------- مشغل YouTube الرسمي ---------- */
  ytApi() {
    if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
    if (!this._api) this._api = new Promise((res, rej) => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { try { prev && prev(); } catch (e) {} res(window.YT); };
      const s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api'; s.async = true;
      s.onerror = () => { this._api = null; rej(new Error('net')); };
      document.head.appendChild(s);
      setTimeout(() => { if (!(window.YT && window.YT.Player)) { this._api = null; rej(new Error('timeout')); } }, 15000);
    });
    return this._api;
  },
  async play(l, start) {
    const box = $('#enPlayer'); if (!box) return;
    box.innerHTML = `<div class="en-loading"><span class="spin"></span></div>`;
    let YTns;
    try { YTns = await this.ytApi(); }
    catch (e) { return this.playerError(l, 'net'); }
    if (!$('#enPlayer')) return;
    box.innerHTML = '<div id="enYT"></div>';
    const P = this.load(), r = this.rec(l.id, true);
    let lastIdx = -1, timer = null, player = null;
    const day = () => dayKey();
    const refresh = () => {
      const c = Math.round(this.cov(l) * 100);
      const bar = $('#enBar i'); if (bar) bar.style.width = c + '%';
      const cv = $('#enCov'); if (cv) cv.textContent = `${tr('شوهد فعلياً', 'Vu réellement')}: ${c}%`;
      const st = $('#enStatus'); if (st) st.innerHTML = this.stTag(l);
    };
    const mark = (tm) => {
      const i = Math.floor(tm / this.SEG); if (i < 0) return;
      let s = r.seg; if (s.length <= i) s = s.padEnd(i + 1, '0');
      if (s[i] !== '1') s = s.slice(0, i) + '1' + s.slice(i + 1);
      r.seg = s; lastIdx = i;
    };
    const tick = () => {
      if (!player || typeof player.getPlayerState !== 'function') return;
      if (player.getPlayerState() !== 1) return; // 1 = يعمل فعلاً
      const tm = player.getCurrentTime() || 0, d = player.getDuration() || l.dur;
      if (d > 0) r.dur = Math.round(d);
      mark(tm);
      r.pos = Math.round(tm); r.sec = (r.sec || 0) + 1;
      P.days[day()] = (P.days[day()] || 0) + 1;
      P.last = { id: l.id, at: Date.now() };
      if (!r.st) r.st = 1;
      r.yt = l.yt;
      if (r.sec % 30 === 0) this.checkRewards();
      if (r.st < 2 && this.cov(l) >= this.DONE) {
        r.st = 2; r.doneAt = Date.now(); this.save(); this.checkRewards();
        if (this.complete(l)) { UI.toast(tr('أحسنت! اكتمل الدرس ✔', 'Bravo ! Leçon terminée ✔')); UI.confetti(.5); }
        else UI.toast(tr('شاهدت الفيديو ✔ أكمل التمرين أسفله ليكتمل الدرس.', 'Vidéo vue ✔ Faites l’exercice ci-dessous pour valider.'));
      }
      refresh(); this.saveSoon();
    };
    const stop = () => { clearInterval(timer); timer = null; this.save(); };
    onLeave(() => { if (timer) stop(); try { player?.destroy?.(); } catch (x) {} }); // لا مؤقت ولا مشغّل يبقى بعد مغادرة الدرس
    player = new YTns.Player('enYT', {
      host: 'https://www.youtube-nocookie.com',
      videoId: l.yt, width: '100%', height: '100%',
      playerVars: { autoplay: 1, rel: 0, playsinline: 1, modestbranding: 1, start: Math.floor(start || 0), hl: lang(), cc_lang_pref: 'en', origin: location.origin },
      events: {
        onReady: (e) => { try { e.target.playVideo(); } catch (x) {} },
        onStateChange: (e) => {
          if (e.data === 1 && !timer) timer = setInterval(tick, 1000);
          if (e.data === 2 || e.data === 0) { stop(); if (e.data === 0) { r.pos = 0; this.save(); } }
        },
        onError: (e) => { stop(); this.playerError(l, e.data); }
      }
    });
    Router._leave.push(() => { stop(); try { player && player.destroy && player.destroy(); } catch (e) {} });
  },
  playerError(l, code) {
    const box = $('#enPlayer'); if (!box) return;
    const ytUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(l.yt)}`;
    const msg = code === 'net' ? tr('تعذر تحميل مشغل YouTube. تحقق من اتصالك بالإنترنت.', 'Impossible de charger le lecteur YouTube. Vérifiez votre connexion.')
      : (code === 101 || code === 150 || code === 153) ? tr('صاحب الفيديو لا يسمح بتشغيله خارج YouTube.', 'Le propriétaire n’autorise pas la lecture hors de YouTube.')
      : code === 100 ? tr('هذا الفيديو حُذف أو أصبح خاصاً.', 'Cette vidéo a été supprimée ou rendue privée.')
      : tr('حدث خطأ أثناء تشغيل الفيديو.', 'Erreur pendant la lecture.');
    box.innerHTML = `<div class="en-perr">${ic('info', 26)}<p>${msg}</p>
      <div class="row-btns">${code !== 100 ? `<a class="btn btn-primary btn-sm" href="${ytUrl}" target="_blank" rel="noopener">${tr('شاهد على YouTube', 'Regarder sur YouTube')}</a>` : ''}
      <button type="button" class="btn btn-ghost btn-sm" data-en="retry">${tr('إعادة المحاولة', 'Réessayer')}</button></div>
      ${code !== 'net' && code !== 100 ? `<small>${tr('المشاهدة خارج الموقع لا يمكن قياسها، لذلك لا تُحتسب تلقائياً.', 'Le visionnage hors du site ne peut pas être mesuré et ne compte pas automatiquement.')}</small>` : ''}</div>`;
    box.querySelector('[data-en="retry"]').onclick = () => this.play(l, (this.rec(l.id) || {}).pos || 0);
  },
  px: null, _pxLoading: null,

  async practice() {
    if (this.px) return this.px;
    if (!this._pxLoading) this._pxLoading = fetch(this.PXF).then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then((d) => { this.px = d; return d; }).catch((e) => { this._pxLoading = null; throw e; });
    return this._pxLoading;
  },

  /* ---------- حالة الدرس الكاملة ---------- */
  done(list) { return list.filter((l) => this.complete(l)).length; },
  stTag(l) {
    const st = this.status(l), c = Math.round(this.cov(l) * 100), px = this.pxScore(l);
    if (this.complete(l)) return `<span class="en-tag done">${ic('check', 13)} ${tr('مكتمل', 'Terminé')} · ${px}%</span>`;
    if (st === 2) return `<span class="en-tag prog">${tr('شوهد · التمرين متبقٍ', 'Vu · exercice à faire')}${px !== null ? ` (${px}%)` : ''}</span>`;
    if (px !== null) return `<span class="en-tag prog">${tr('التمرين', 'Exercice')} ${px}% · ${tr('الفيديو', 'vidéo')} ${c}%</span>`;
    if (st === 1) return `<span class="en-tag prog">${tr('قيد المشاهدة', 'En cours')} · ${c}%</span>`;
    return `<span class="en-tag">${tr('لم يبدأ', 'Non commencé')}</span>`;
  },
  nextLesson(lv) {
    const P = this.load();
    const last = P.last && this.data.byId[P.last.id];
    if (last && last.lv === lv && !this.complete(last) && !last.hidden) return last;
    const bySk = this.SKILLS.map((sk) => this.list(lv, sk).filter((l) => !this.complete(l)));
    const maxLen = Math.max(0, ...bySk.map((a) => a.length));
    for (let i = 0; i < maxLen; i++) for (const a of bySk) if (a[i]) return a[i];
    return null;
  },

  /* ---------- الإتقان والمستوى التقديري ---------- */
  norm(s) { return String(s || '').toLowerCase().replace(/[’‘`´]/g, "'").replace(/[.,!?;:"«»()]/g, ' ').replace(/\s+/g, ' ').trim(); },
  words(s) { return this.norm(s).replace(/'/g, '').split(' ').filter(Boolean); },
  match(target, heard) { // نسبة كلمات الجملة التي سُمعت بالترتيب (LCS)
    const a = this.words(target), b = this.words(heard);
    if (!a.length) return 0;
    const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
    return dp[a.length][b.length] / a.length;
  },
  shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  itemHtml(it, i) {
    if (it.t === 'q' || it.t === 'l') {
      const opts = this.shuffle(it.o.map((x, k) => ({ x, k })));
      return `<div class="en-it" data-i="${i}" data-t="q"><p class="qq">${it.t === 'l' ? `<button type="button" class="btn btn-ghost btn-sm" data-say>${ic('headphones', 15)} ${tr('استمع', 'Écouter')}</button> ` : ''}${this.en(it.t === 'l' ? it.q : it.q)}</p>
        <div class="en-opts">${opts.map((o) => `<button type="button" class="en-opt" data-k="${o.k}"><span lang="${this.LANG}" dir="ltr">${esc(o.x)}</span></button>`).join('')}</div></div>`;
    }
    if (it.t === 'g') return `<div class="en-it" data-i="${i}" data-t="g"><p class="qq">${this.en(it.q)}</p>
        <div class="en-gap"><input class="input" dir="ltr" lang="${this.LANG}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${tr('اكتب الإجابة', 'Votre réponse')}"><button type="button" class="btn btn-primary btn-sm" data-chk>${tr('تحقق', 'Vérifier')}</button></div><div class="fb"></div></div>`;
    if (it.t === 'o') {
      const w = it.a.split(' ');
      let sh = this.shuffle(w); let n = 0; while (sh.join(' ') === it.a && w.length > 1 && n++ < 5) sh = this.shuffle(w);
      return `<div class="en-it" data-i="${i}" data-t="o"><p class="qq">${tr('رتّب الكلمات لتكوين جملة صحيحة:', 'Remettez les mots dans l’ordre :')}</p>
        <div class="en-built" dir="ltr" lang="${this.LANG}"></div><div class="en-bank" dir="ltr" lang="${this.LANG}">${sh.map((x) => `<button type="button" class="en-chip">${esc(x)}</button>`).join('')}</div>
        <button type="button" class="btn btn-primary btn-sm" data-chk>${tr('تحقق', 'Vérifier')}</button><div class="fb"></div></div>`;
    }
    return '';
  },
  /* ربط عنصر وإرجاع نتيجته عبر onScore(score 0..1) */
  bindItem(el, it, onScore) {
    const t = el.dataset.t;
    el.querySelector('[data-say]')?.addEventListener('click', () => { if (!this.sayEn(it.say)) UI.toast(tr('القراءة الصوتية غير متوفرة في هذا المتصفح.', 'Synthèse vocale indisponible.'), 'error'); });
    if (t === 'q') {
      el.querySelectorAll('.en-opt').forEach((b) => b.onclick = () => {
        if (el.classList.contains('lock')) return;
        el.classList.add('lock');
        const ok = b.dataset.k === '0';
        b.classList.add(ok ? 'ok' : 'no');
        el.querySelector('.en-opt[data-k="0"]').classList.add('ok');
        onScore(ok ? 1 : 0);
      });
    }
    if (t === 'g') {
      const inp = el.querySelector('input'), fb = el.querySelector('.fb'); let tries = 0;
      const chk = () => {
        if (el.classList.contains('lock') || !inp.value.trim()) return;
        tries++;
        const ok = it.a.some((a) => this.norm(a) === this.norm(inp.value));
        if (ok) { el.classList.add('lock'); inp.classList.add('ok'); fb.innerHTML = `<span class="good">${ic('check', 14)} ${tr('صحيح', 'Correct')}</span>`; onScore(tries === 1 ? 1 : 0.5); }
        else if (tries < 2) { fb.innerHTML = `<span class="bad">${tr('ليس بعد، حاول مرة أخرى.', 'Pas encore, réessayez.')}</span>`; inp.select(); }
        else { el.classList.add('lock'); inp.classList.add('no'); fb.innerHTML = `<span class="bad">${tr('الإجابة الصحيحة:', 'Réponse :')}</span> ${this.en(it.a[0])}`; onScore(0); }
      };
      el.querySelector('[data-chk]').onclick = chk;
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') chk(); });
    }
    if (t === 'o') {
      const built = el.querySelector('.en-built'), bank = el.querySelector('.en-bank'), fb = el.querySelector('.fb'); let tries = 0;
      el.addEventListener('click', (e) => {
        const c = e.target.closest('.en-chip'); if (!c || el.classList.contains('lock')) return;
        (c.parentElement === bank ? built : bank).appendChild(c);
      });
      el.querySelector('[data-chk]').onclick = () => {
        if (el.classList.contains('lock') || bank.children.length) { if (bank.children.length) fb.innerHTML = `<span class="bad">${tr('استعمل كل الكلمات.', 'Utilisez tous les mots.')}</span>`; return; }
        tries++;
        const ok = this.norm([...built.children].map((x) => x.textContent).join(' ')) === this.norm(it.a);
        if (ok) { el.classList.add('lock'); fb.innerHTML = `<span class="good">${ic('check', 14)} ${tr('صحيح', 'Correct')}</span>`; onScore(tries === 1 ? 1 : 0.5); }
        else if (tries < 2) fb.innerHTML = `<span class="bad">${tr('ليس بعد، حاول مرة أخرى.', 'Pas encore, réessayez.')}</span>`;
        else { el.classList.add('lock'); fb.innerHTML = `<span class="bad">${tr('الترتيب الصحيح:', 'Ordre correct :')}</span> ${this.en(it.a)}`; onScore(0); }
      };
    }
  },

  /* ---------- قسم التمرين في صفحة الدرس ---------- */
  async mountPractice(l) {
    const box = $('#enPx'); if (!box) return;
    let D;
    try { D = await this.practice(); } catch (e) { box.innerHTML = `<p class="muted">${tr('تعذر تحميل التمرين. تحقق من الاتصال.', 'Impossible de charger l’exercice.')}</p>`; return; }
    if (!$('#enPx')) return;
    const X = D.lessons[l.id] || (l.ex && l.ex.length ? { ex: l.ex } : {});
    const ex = X.ex || [], say = X.say || [], wr = X.wr || null;
    const parts = []; // كل جزء له وزن ونتيجة
    ex.forEach(() => parts.push({ w: 1, s: null }));
    say.forEach(() => parts.push({ w: 1, s: null }));
    if (wr) parts.push({ w: 2, s: null });
    if (!parts.length) { box.innerHTML = ''; return; }
    const r0 = this.rec(l.id), best = r0 && typeof r0.px === 'number' ? r0.px : null;
    const title = l.sk === 'S' ? tr('تدرّب على النطق', 'Entraînement à l’oral') : l.sk === 'W' ? tr('تمرين الكتابة', 'Exercice d’écriture') : l.sk === 'L' ? tr('أسئلة الفهم بعد المشاهدة', 'Questions de compréhension') : tr('أسئلة القراءة والفهم', 'Lecture et compréhension');
    box.innerHTML = `<section class="card pad en-px">
      <div class="en-px-head"><h3>${ic(this.SK_ICON[l.sk], 19)} ${title}</h3><span class="en-tag ${best !== null && best >= this.PASS_PX ? 'done' : ''}" id="enBest">${best !== null ? tr('أفضل نتيجة', 'Meilleur score') + ': ' + best + '%' : tr('لم تُنجز بعد', 'Pas encore fait')}</span></div>
      ${l.sk === 'L' || l.sk === 'R' ? `<p class="muted sm">${tr('شاهد الفيديو أولاً، ثم أجب. بعض الأسئلة عن محتوى الفيديو وبعضها عن لغة الدرس.', 'Regardez d’abord la vidéo. Certaines questions portent sur la vidéo, d’autres sur la langue.')}</p>` : ''}
      <div class="en-items">${ex.map((it, i) => this.itemHtml(it, i)).join('')}</div>
      ${say.length ? `<div class="en-say">${this.sayHtml(say)}</div>` : ''}
      ${wr ? this.writeHtml(l, wr) : ''}
      <div class="en-px-foot"><button type="button" class="btn btn-gold" data-en="score">${ic('check', 17)} ${tr('احسب نتيجتي', 'Calculer mon score')}</button><span id="enPxRes" class="muted"></span></div>
    </section>`;
    const set = (k, s) => { parts[k].s = s; };
    box.querySelectorAll('.en-items .en-it').forEach((el) => { const i = +el.dataset.i; this.bindItem(el, ex[i], (s) => set(i, s)); });
    if (say.length) this.bindSay(box, say, (k, s) => set(ex.length + k, s));
    if (wr) this.bindWrite(box, l, wr, (s) => set(parts.length - 1, s));
    box.querySelector('[data-en="score"]').onclick = () => {
      const pending = parts.filter((p) => p.s === null).length;
      const tot = parts.reduce((a, p) => a + p.w, 0), got = parts.reduce((a, p) => a + p.w * (p.s || 0), 0);
      const sc = Math.round(100 * got / tot);
      const r = this.rec(l.id, true);
      const prev = typeof r.px === 'number' ? r.px : null;
      r.px = Math.max(prev || 0, sc); r.pxAt = Date.now(); r.pxTries = (r.pxTries || 0) + 1;
      this.load().last = { id: l.id, at: Date.now() };
      this.logDay(30);
      this.save(); this.checkRewards();
      const res = box.querySelector('#enPxRes');
      res.innerHTML = `${tr('نتيجتك', 'Votre score')}: <b class="num">${sc}%</b>${pending ? ` · ${tr(`${pending} عنصر لم يُنجز`, `${pending} élément(s) non faits`)}` : ''}`;
      box.querySelector('#enBest').textContent = `${tr('أفضل نتيجة', 'Meilleur score')}: ${r.px}%`;
      box.querySelector('#enBest').classList.toggle('done', r.px >= this.PASS_PX);
      const st = $('#enStatus'); if (st) st.innerHTML = this.stTag(l);
      if (this.complete(l) && (prev || 0) < this.PASS_PX) { UI.toast(tr('أحسنت! اكتمل الدرس ✔', 'Bravo ! Leçon terminée ✔')); UI.confetti(.6); }
      else if (sc < this.PASS_PX) UI.toast(tr(`تحتاج ${this.PASS_PX}% لإكمال الدرس. أعد المحاولة بعد مراجعة الفيديو.`, `Il faut ${this.PASS_PX}% pour valider. Revoyez la vidéo et réessayez.`), 'error');
      else if (this.status(l) < 2) UI.toast(tr('نتيجة جيدة! أكمل مشاهدة الفيديو ليكتمل الدرس.', 'Bon score ! Terminez la vidéo pour valider.'));
    };
  },
  logDay(sec) { const P = this.load(); P.days[dayKey()] = (P.days[dayKey()] || 0) + sec; },

  /* ---------- التحدث: استمع، قل، قارن ---------- */
  sayHtml(say) {
    const canRec = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
    const canMic = !!(navigator.mediaDevices && window.MediaRecorder);
    return `<p class="muted sm">${canRec ? tr('استمع للجملة ثم اضغط على الميكروفون وقلها بصوت واضح. المتصفح يحوّل صوتك إلى نص ونقارنه بالجملة. هذا تمرين وليس تقييماً دقيقاً للنطق.', 'Écoutez la phrase, appuyez sur le micro et répétez-la. Le navigateur transcrit votre voix et nous comparons. C’est un entraînement, pas une évaluation précise.')
      : tr('متصفحك لا يدعم التعرف على الكلام. استمع، سجّل صوتك واستمع إليه، ثم قيّم نفسك بصدق.', 'Votre navigateur ne reconnaît pas la voix. Écoutez, enregistrez-vous, réécoutez puis auto-évaluez-vous.')}</p>
      ${say.map((s, k) => `<div class="en-sent" data-k="${k}">
        <p class="tx">${this.en(s)}</p>
        <div class="acts">
          <button type="button" class="btn btn-ghost btn-sm" data-a="listen">${ic('headphones', 15)} ${tr('استمع', 'Écouter')}</button>
          ${canRec ? `<button type="button" class="btn btn-primary btn-sm" data-a="rec">${ic('mic', 15)} ${tr('قلها', 'Dire')}</button>` : canMic ? `<button type="button" class="btn btn-primary btn-sm" data-a="record">${ic('mic', 15)} ${tr('سجّل', 'Enregistrer')}</button>` : ''}
          <span class="self">${tr('تقييمك:', 'Auto-éval :')} <button type="button" class="en-chip" data-a="good">${tr('نطقتها جيداً', 'Bien dit')}</button><button type="button" class="en-chip" data-a="again">${tr('أحتاج تدريباً', 'À retravailler')}</button></span>
        </div><div class="fb"></div></div>`).join('')}`;
  },
  bindSay(box, say, onScore) {
    const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
    box.querySelectorAll('.en-sent').forEach((row) => {
      const k = +row.dataset.k, text = say[k], fb = row.querySelector('.fb');
      let rec = null, mr = null, chunks = [], auto = 0;
      onLeave(() => { try { rec?.abort(); } catch (x) {} try { if (mr && mr.state === 'recording') mr.stop(); } catch (x) {} });
      const mark = (s, how) => { row.classList.remove('ok', 'no'); row.classList.add(s >= 1 ? 'ok' : 'no'); onScore(k, s); row.dataset.how = how; };
      row.addEventListener('click', async (e) => {
        const b = e.target.closest('[data-a]'); if (!b) return;
        const a = b.dataset.a;
        if (a === 'listen') { if (!this.sayEn(text)) UI.toast(tr('القراءة الصوتية غير متوفرة في هذا المتصفح.', 'Synthèse vocale indisponible.'), 'error'); }
        if (a === 'good') { mark(Math.max(auto, 1), 'self'); fb.innerHTML = `<span class="good">${tr('تقييم ذاتي ✓', 'Auto-évaluation ✓')}</span>`; }
        if (a === 'again') { mark(Math.max(auto, 0), 'self'); fb.innerHTML = `<span class="bad">${tr('استمع مرة أخرى وكرّر ببطء.', 'Réécoutez et répétez lentement.')}</span>`; }
        if (a === 'rec' && Rec) {
          if (rec) { try { rec.stop(); } catch (x) {} return; }
          rec = new Rec(); rec.lang = this.ASR; rec.interimResults = false; rec.maxAlternatives = 3;
          b.classList.add('on'); fb.innerHTML = `<span class="muted">${tr('أستمع… قل الجملة الآن', 'J’écoute… dites la phrase')}</span>`;
          rec.onresult = (ev) => {
            const alts = [...ev.results[0]].map((x) => x.transcript);
            const scores = alts.map((h) => this.match(text, h));
            const i = scores.indexOf(Math.max(...scores)), m = scores[i];
            auto = m >= 0.7 ? 1 : m >= 0.5 ? 0.5 : 0;
            fb.innerHTML = `${tr('سمعنا:', 'Entendu :')} ${this.en('“' + alts[i] + '”')} · <b class="num">${Math.round(m * 100)}%</b> ${m >= 0.7 ? `<span class="good">${ic('check', 14)}</span>` : `<span class="bad">${tr('حاول مرة أخرى', 'Réessayez')}</span>`}`;
            mark(auto, 'asr'); this.logDay(10);
          };
          rec.onerror = (ev) => { fb.innerHTML = `<span class="bad">${ev.error === 'not-allowed' || ev.error === 'service-not-allowed' ? tr('اسمح للموقع باستعمال الميكروفون من إعدادات المتصفح.', 'Autorisez le micro dans le navigateur.') : ev.error === 'no-speech' ? tr('لم نسمع شيئاً. اقترب من الميكروفون.', 'Rien entendu. Rapprochez-vous du micro.') : tr('تعذر التعرف على الكلام. يمكنك تقييم نفسك.', 'Reconnaissance impossible. Auto-évaluez-vous.')}</span>`; };
          rec.onend = () => { b.classList.remove('on'); rec = null; };
          try { rec.start(); } catch (x) { rec = null; b.classList.remove('on'); }
        }
        if (a === 'record') {
          if (mr && mr.state === 'recording') { mr.stop(); return; }
          try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mr = new MediaRecorder(stream); chunks = [];
            mr.ondataavailable = (ev) => chunks.push(ev.data);
            mr.onstop = () => { stream.getTracks().forEach((t2) => t2.stop()); b.classList.remove('on'); const url = URL.createObjectURL(new Blob(chunks, { type: mr.mimeType })); fb.innerHTML = `<audio controls src="${url}"></audio><small class="muted">${tr('التسجيل يبقى على جهازك فقط ولا يُحفظ.', 'L’enregistrement reste sur votre appareil, il n’est pas conservé.')}</small>`; this.logDay(10); };
            mr.start(); b.classList.add('on'); fb.innerHTML = `<span class="muted">${tr('جارٍ التسجيل… اضغط مرة أخرى للإيقاف', 'Enregistrement… appuyez pour arrêter')}</span>`;
            setTimeout(() => { if (mr && mr.state === 'recording') mr.stop(); }, 15000);
          } catch (x) { fb.innerHTML = `<span class="bad">${tr('اسمح للموقع باستعمال الميكروفون.', 'Autorisez le micro.')}</span>`; }
        }
      });
    });
  },

  /* ---------- الكتابة: مهمة + عدد كلمات + نموذج + تقييم ذاتي + تصحيح اختياري بصاحبي ---------- */
  CHECKS: () => [tr('أجبت عن كل ما تطلبه المهمة', 'J’ai répondu à toute la consigne'), tr('استعملت قاعدة الدرس بشكل صحيح', 'J’ai bien utilisé la règle de la leçon'), tr('الجمل تبدأ بحرف كبير وتنتهي بعلامة ترقيم', 'Majuscules et ponctuation correctes'), tr('قارنت نصي بالنموذج وصححت أخطائي', 'J’ai comparé avec le modèle et corrigé')],
  writeHtml(l, wr) {
    const r = this.rec(l.id) || {};
    return `<div class="en-wr">
      <div class="en-task"><b>${tr('المهمة', 'Consigne')}</b><p>${this.en(wr.task)}</p><small class="muted">${tr('على الأقل', 'Au moins')} ${wr.min} ${tr('كلمة', 'mots')}</small></div>
      <textarea class="input" rows="6" dir="ltr" lang="${this.LANG}" spellcheck="true" placeholder="${this.LANG === 'fr' ? 'Écrivez ici…' : 'Write here…'}">${esc(r.wr || '')}</textarea>
      <div class="wc"><span class="num" data-wc>0</span> / ${wr.min} ${tr('كلمة', 'mots')}</div>
      <div class="row-btns"><button type="button" class="btn btn-ghost btn-sm" data-w="model">${ic('book', 15)} ${tr('أظهر الإجابة النموذجية', 'Voir le modèle')}</button>
        <button type="button" class="btn btn-ghost btn-sm" data-w="ai">${ic('sparkles', 15)} ${tr('صحّح لي بصاحبي', 'Corriger avec Sahbi')} <span class="badge badge-cost">${coin(12)} ${CONFIG.COST_AI}</span></button></div>
      <div class="model" hidden><b>${tr('إجابة نموذجية (ليست الوحيدة الصحيحة):', 'Modèle (pas la seule bonne réponse) :')}</b><p lang="${this.LANG}" dir="ltr">${esc(wr.model).replace(/\n/g, '<br>')}</p></div>
      <div class="ai md" hidden></div>
      <div class="checks"><b>${tr('قيّم نصك بصدق:', 'Évaluez votre texte :')}</b>${this.CHECKS().map((c, i) => `<label class="ck"><input type="checkbox" data-c="${i}"> <span>${esc(c)}</span></label>`).join('')}</div>
    </div>`;
  },
  bindWrite(box, l, wr, onScore) {
    const w = box.querySelector('.en-wr'), ta = w.querySelector('textarea'), wc = w.querySelector('[data-wc]');
    const count = () => (ta.value.trim().match(/[\p{L}\p{N}’'-]+/gu) || []).length;
    const score = () => {
      const n = count(); const ticks = w.querySelectorAll('[data-c]:checked').length;
      const s = Math.min(1, n / wr.min) * 0.4 + ticks * 0.15;
      wc.textContent = n; wc.parentElement.classList.toggle('ok', n >= wr.min);
      if (n || ticks) onScore(Math.min(1, s));
    };
    let t0 = 0;
    ta.addEventListener('input', () => { score(); clearTimeout(t0); t0 = setTimeout(() => { const r = this.rec(l.id, true); r.wr = ta.value.slice(0, 4000); this.saveSoon(); }, 600); });
    w.querySelectorAll('[data-c]').forEach((c) => c.onchange = score);
    score();
    w.querySelector('[data-w="model"]').onclick = async () => {
      const m = w.querySelector('.model');
      if (m.hidden && count() < Math.min(wr.min, 10)) {
        const go = await UI.confirm({ title: tr('اكتب أولاً', 'Écrivez d’abord'), body: tr('ستتعلم أكثر إذا كتبت محاولتك قبل رؤية النموذج. هل تريد رؤيته الآن؟', 'Vous apprendrez mieux en écrivant d’abord. Voir le modèle maintenant ?'), okLabel: tr('أظهره', 'Afficher') });
        if (!go) return;
      }
      m.hidden = !m.hidden;
    };
    w.querySelector('[data-w="ai"]').onclick = async (e) => {
      const btn = e.currentTarget, out = w.querySelector('.ai');
      if (!AI.hasKey()) { AI.showGuide(); return; }
      if (count() < 5) { UI.toast(tr('اكتب نصك أولاً.', 'Écrivez d’abord votre texte.'), 'error'); return; }
      btn.disabled = true; out.hidden = false; out.innerHTML = `<p class="muted">${tr('صاحبي يقرأ نصك…', 'Sahbi lit votre texte…')}</p>`;
      try {
        const full = await AI.generate({
          tool: this.TOOL,
          system: `You are a kind, precise ${this.TARGET} writing tutor for an Algerian university student at CEFR level ${l.lv}. The lesson goal: "${l.gfr}" / lesson: "${l.t}". Reply in ${lang() === 'ar' ? 'Arabic (simple Modern Standard Arabic)' : 'French'}, but quote ${this.TARGET} corrections in ${this.TARGET}. Format in short Markdown: 1) a score out of 10 for this level, 2) up to 4 corrections as "wrong → right" with a one-line reason, 3) a corrected version of the full text, 4) one tip for next time. Do not invent errors. If the text is off-task, say so kindly.`,
          messages: [{ role: 'user', text: `TASK: ${wr.task}\n\nMY TEXT:\n"""\n${ta.value.slice(0, 3000)}\n"""` }]
        });
        out.innerHTML = MD.render(full);
        this.logDay(60); this.save();
      } catch (err) {
        out.innerHTML = err.kind === 'douro' ? '' : `<p class="bad">${esc(err.message || String(err))}</p>`;
        if (err.kind === 'douro') out.hidden = true;
      }
      btn.disabled = false;
    };
  },

  /* ---------- الاختبارات: تحديد المستوى + الانتقال ---------- */
  async testPage(root, kind, lv) {
    let D;
    try { D = await this.practice(); } catch (e) { root.innerHTML = `${pageHead(tr('اختبار', 'Test'), '', this.R)}<div class="card soon-box"><p>${tr('تعذر تحميل الاختبار. تحقق من الاتصال.', 'Impossible de charger le test.')}</p></div>`; return; }
    if (!$('#enRoot')) return;
    const isPlace = kind === 'place';
    const title = isPlace ? tr('اختبار تحديد المستوى', 'Test de positionnement') : tr(`اختبار الانتقال · ${lv}`, `Test de passage · ${lv}`);
    const intro = isPlace
      ? tr(`اختبار تكيّفي: ${this.PL_N} أسئلة لكل مستوى من A1 إلى ${this.LEVELS[this.LEVELS.length - 1]} (قواعد، مفردات واستماع). إذا كانت نتيجتك حدّية نضيف أسئلة تأكيد لنكون أدق. يتوقف الاختبار عند حدك. استعمل السماعات. المدة: 10 إلى 25 دقيقة.`, `Test adaptatif : ${this.PL_N} questions par niveau, de A1 à ${this.LEVELS[this.LEVELS.length - 1]} (grammaire, vocabulaire, écoute). En cas de résultat limite, des questions de confirmation sont ajoutées. Le test s’arrête à votre limite. Utilisez un casque. Durée : 10 à 25 min.`)
      : tr(`${(D.bank[lv] || []).length} أسئلة في القواعد والمفردات والاستماع لمستوى ${lv}. تحتاج ${this.PASS_TEST}% للنجاح. يمكنك إعادة الاختبار.`, `${(D.bank[lv] || []).length} questions (grammaire, vocabulaire, écoute) de niveau ${lv}. ${this.PASS_TEST}% pour réussir. Vous pouvez recommencer.`);
    root.innerHTML = `${pageHead(title, '', isPlace ? this.R : `${this.R}/${lv}`)}
      <section class="card pad en-test rise"><p>${esc(intro)}</p>
      <p class="muted sm">${tr('هذا تقييم داخلي تقديري، وليس شهادة CEFR رسمية.', 'Évaluation interne indicative, pas un certificat CECRL officiel.')}</p>
      <button type="button" class="btn btn-primary" data-en="start">${ic('play', 17)} ${tr('ابدأ', 'Commencer')}</button></section>`;
    root.querySelector('[data-en="start"]').onclick = () => isPlace ? this.runPlacement(root, D) : this.runExam(root, D, lv);
  },
  /* يعرض سلسلة أسئلة ويعيد الإجابات */
  quiz(root, items, label, onDone) {
    let i = 0; const res = [];
    const show = () => {
      const it = items[i];
      const opts = this.shuffle(it.o.map((x, k) => ({ x, k })));
      const hasTTS = !!window.speechSynthesis;
      root.querySelector('.en-qbox').innerHTML = `
        <div class="en-qtop"><span>${esc(label(i))}</span><span class="num">${i + 1}/${items.length}</span></div>${this.bar(Math.round(100 * i / items.length))}
        ${it.t === 'l' ? `<div class="en-listen">${hasTTS ? `<button type="button" class="btn btn-ghost" data-say>${ic('headphones', 18)} ${tr('استمع (مرتان كحد أقصى)', 'Écouter (2 fois max)')}</button>` : `<p class="muted sm">${tr('الصوت غير متوفر في متصفحك، اقرأ الجملة:', 'Audio indisponible, lisez :')} ${this.en(it.say)}</p>`}</div>` : ''}
        <p class="qq big">${this.en(it.q)}</p>
        <div class="en-opts">${opts.map((o) => `<button type="button" class="en-opt" data-k="${o.k}"><span lang="${this.LANG}" dir="ltr">${esc(o.x)}</span></button>`).join('')}</div>`;
      const box = root.querySelector('.en-qbox');
      let plays = 0;
      box.querySelector('[data-say]')?.addEventListener('click', (e) => { if (plays >= 2) return; plays++; this.sayEn(it.say); if (plays >= 2) e.currentTarget.disabled = true; });
      if (it.t === 'l' && hasTTS) setTimeout(() => { if (plays === 0) { plays++; this.sayEn(it.say); } }, 350);
      box.querySelectorAll('.en-opt').forEach((b) => b.onclick = () => {
        res.push({ it, ok: b.dataset.k === '0', pick: it.o[+b.dataset.k] });
        i++; if (i < items.length) show(); else onDone(res);
      });
    };
    show();
  },
  runExam(root, D, lv) {
    const items = this.shuffle(D.bank[lv] || []);
    root.querySelector('.en-test').innerHTML = '<div class="en-qbox"></div>';
    this.quiz(root, items, () => `${tr('اختبار الانتقال', 'Test de passage')} · ${lv}`, (res) => {
      const sc = Math.round(100 * res.filter((x) => x.ok).length / res.length);
      const P = this.load(); P.tests = P.tests || {};
      const t0 = P.tests[lv] || { best: 0, tries: 0 };
      P.tests[lv] = { best: Math.max(t0.best || 0, sc), last: sc, at: Date.now(), tries: (t0.tries || 0) + 1 };
      this.logDay(120); this.save(); this.checkRewards();
      const m = this.mastery(lv), pass = sc >= this.PASS_TEST;
      const nx = this.LEVELS[this.LEVELS.indexOf(lv) + 1];
      root.querySelector('.en-test').innerHTML = `
        <div class="en-result ${pass ? 'pass' : 'fail'}">${this.ring(sc)}<h2>${pass ? tr('نجحت في الاختبار! 🎉', 'Test réussi ! 🎉') : tr('لم تصل بعد إلى ' + this.PASS_TEST + '%', 'Pas encore ' + this.PASS_TEST + '%')}</h2>
        <p>${m.ok ? tr(`أتقنت مستوى ${lv}: الدروس والمهارات والاختبار كلها مكتملة.`, `Niveau ${lv} maîtrisé : leçons, compétences et test validés.`) : pass ? tr('لاعتبار المستوى متقناً، أكمل أيضاً شروط الدروس والمهارات في صفحة المستوى.', 'Pour maîtriser le niveau, complétez aussi les leçons et compétences.') : tr('راجع الدروس التي أخطأت فيها ثم أعد المحاولة.', 'Révisez puis réessayez.')}</p></div>
        ${this.review(res)}
        <div class="row-btns">${m.ok && nx ? `<button type="button" class="btn btn-gold" data-en="next">${tr(`انتقل إلى ${nx}`, `Passer au ${nx}`)}</button>` : ''}<a class="btn btn-ghost" href="${this.R}/${lv}">${tr('صفحة المستوى', 'Page du niveau')}</a><button type="button" class="btn btn-ghost" data-en="again">${tr('أعد الاختبار', 'Recommencer')}</button></div>`;
      if (m.ok) UI.confetti(.8);
      root.querySelector('[data-en="again"]').onclick = () => this.runExam(root, D, lv);
      root.querySelector('[data-en="next"]')?.addEventListener('click', () => { P.cur = nx; this.save(); location.hash = this.R; });
    });
  },
  /* اختبار تحديد المستوى (تكيّفي ومطوّل):
     8 أسئلة لكل مستوى (منها سؤالا استماع على الأقل). 6/8 فأكثر = نجاح والانتقال للمستوى التالي.
     4–5/8 = منطقة حدّية: 4 أسئلة إضافية، والنجاح بـ 8/12. أقل من 4 = توقف.,
     المصدر: بنك الانتقال + بنك تحديد المستوى، بلا تكرار. */
  PL_N: 8, PL_PASS: 6, PL_BORDER: 4, PL_EXTRA: 4, PL_PASS2: 8,
  placePool(D, lv) {
    const seen = new Set(), out = [];
    for (const it of [...((D.place || {})[lv] || []), ...((D.bank || {})[lv] || [])]) { const k = (it.say || '') + '|' + it.q; if (!seen.has(k)) { seen.add(k); out.push(it); } }
    return out;
  },
  placePick(pool, n) {
    const ls = this.shuffle(pool.filter((x) => x.t === 'l')), qs = this.shuffle(pool.filter((x) => x.t !== 'l'));
    const nl = Math.min(ls.length, Math.max(2, Math.round(n / 4)));
    return this.shuffle([...ls.slice(0, nl), ...qs.slice(0, n - nl), ...ls.slice(nl)].slice(0, n));
  },
  runPlacement(root, D) {
    const order = this.LEVELS.slice(1).filter((lv) => this.placePool(D, lv).length >= this.PL_N);
    const detail = []; let li = 0;
    const sk = { l: [0, 0], q: [0, 0] };
    root.querySelector('.en-test').innerHTML = '<div class="en-qbox"></div>';
    const tally = (res) => res.forEach((r) => { const k = r.it.t === 'l' ? 'l' : 'q'; sk[k][1]++; if (r.ok) sk[k][0]++; });
    const block = () => {
      const lv = order[li], pool = this.placePool(D, lv);
      const first = this.placePick(pool, this.PL_N);
      const lab = () => `${tr('تحديد المستوى', 'Positionnement')} · ${tr('المرحلة', 'étape')} ${li + 1}/${order.length}`;
      this.quiz(root, first, lab, (res) => {
        tally(res);
        const c = res.filter((x) => x.ok).length;
        const rest = pool.filter((x) => !first.includes(x));
        if (c >= this.PL_PASS) return next({ lv, c, n: res.length, ok: true });
        if (c >= this.PL_BORDER && rest.length >= this.PL_EXTRA) {
          const more = this.placePick(rest, this.PL_EXTRA);
          return this.quiz(root, more, () => `${lab()} · ${tr('أسئلة تأكيد', 'questions de confirmation')}`, (res2) => {
            tally(res2);
            const c2 = c + res2.filter((x) => x.ok).length, n2 = res.length + res2.length;
            next({ lv, c: c2, n: n2, ok: c2 >= this.PL_PASS2, border: true });
          });
        }
        next({ lv, c, n: res.length, ok: false });
      });
    };
    const next = (d) => { detail.push(d); if (d.ok && li < order.length - 1) { li++; block(); } else finish(); };
    const finish = () => {
      const passed = detail.filter((d) => d.ok).map((d) => d.lv);
      const est = passed.length ? passed[passed.length - 1] : 'A0';
      const fail = detail.find((d) => !d.ok);
      let start = fail ? fail.lv : est;
      if (fail && fail.lv === order[0] && fail.c / fail.n < .5) start = 'A0';
      const near = fail && fail.c / fail.n >= .5 ? fail.lv : null; // قريب من المستوى التالي
      const total = detail.reduce((a, d) => a + d.n, 0), right = detail.reduce((a, d) => a + d.c, 0);
      const pct = (x) => (x[1] ? Math.round(100 * x[0] / x[1]) : null);
      const P = this.load(); P.place = { lv: est, start, at: Date.now(), detail, near, skills: { l: pct(sk.l), q: pct(sk.q) }, n: total }; this.logDay(Math.min(900, total * 25)); this.save(); this.checkRewards();
      const top = est === this.LEVELS[this.LEVELS.length - 1] && !fail;
      root.querySelector('.en-test').innerHTML = `
        <div class="en-result pass"><span class="en-badge big lv-${est}">${est}</span>
          <h2>${tr('مستواك التقديري', 'Votre niveau estimé')}: ${est} · ${esc(this.lvName(est))}</h2>
          ${near ? `<p>${tr(`أنت قريب من مستوى <b>${near}</b> (${fail.c}/${fail.n}). بقليل من المراجعة تصل إليه.`, `Vous êtes proche du niveau <b>${near}</b> (${fail.c}/${fail.n}). Encore un petit effort !`)}</p>` : ''}
          <p>${top ? tr('وصلت إلى أعلى مستوى متاح حالياً في هذه الأكاديمية. 🎉', 'Vous avez atteint le plus haut niveau disponible actuellement. 🎉') : tr(`ننصحك بالبدء من دروس مستوى <b>${start}</b>.`, `Nous vous conseillons de commencer au niveau <b>${start}</b>.`)}</p>
          <div class="en-pldet">${detail.map((d) => `<span class="en-tag ${d.ok ? 'done' : ''}">${d.lv}: ${d.c}/${d.n}${d.border ? ' *' : ''}</span>`).join('')}</div>
          <div class="en-plsk">
            <div><b>${tr('القواعد والمفردات', 'Grammaire et vocabulaire')}</b><span class="num">${pct(sk.q) ?? '—'}%</span>${this.bar(pct(sk.q) || 0)}</div>
            <div><b>${tr('الاستماع', 'Écoute')}</b><span class="num">${pct(sk.l) ?? '—'}%</span>${this.bar(pct(sk.l) || 0)}</div>
          </div>
          <p class="muted sm">${tr(`أجبت عن ${total} سؤالاً (${right} صحيحة). ${detail.some((d) => d.border) ? '* مستوى احتاج أسئلة تأكيد. ' : ''}هذا تقدير داخلي وليس شهادة رسمية، وستؤكده اختبارات الانتقال.`, `${total} questions (${right} justes). ${detail.some((d) => d.border) ? '* niveau confirmé par des questions supplémentaires. ' : ''}Estimation interne, pas un certificat officiel ; les tests de passage la confirmeront.`)}</p></div>
        <div class="row-btns"><button type="button" class="btn btn-gold" data-en="use">${tr(`ابدأ من ${start}`, `Commencer au ${start}`)}</button><a class="btn btn-ghost" href="${this.R}">${tr('اختر بنفسي', 'Choisir moi-même')}</a></div>`;
      root.querySelector('[data-en="use"]').onclick = () => { P.cur = start; P.since = P.since || Date.now(); this.save(); location.hash = this.R; };
    };
    if (!order.length) { finish(); return; }
    block();
  },
  review(res) {
    const wrong = res.filter((x) => !x.ok);
    if (!wrong.length) return `<p class="good" style="text-align:center">${tr('كل إجاباتك صحيحة!', 'Toutes vos réponses sont justes !')}</p>`;
    return `<details class="en-review"><summary>${tr(`مراجعة الأخطاء (${wrong.length})`, `Revoir les erreurs (${wrong.length})`)}</summary><ol>${wrong.map((x) => `<li>${x.it.t === 'l' ? `<small class="muted">${tr('الجملة المسموعة', 'Phrase entendue')}: ${this.en(x.it.say)}</small><br>` : ''}${this.en(x.it.q)}<br><span class="bad">✗ ${this.en(x.pick)}</span> · <span class="good">✓ ${this.en(x.it.o[0])}</span></li>`).join('')}</ol></details>`;
  },

  /* ---------- كتلة الإتقان في صفحة المستوى ---------- */
  masteryHtml(lv) {
    const m = this.mastery(lv);
    const row = (ok, txt) => `<li class="${ok ? 'ok' : ''}">${ok ? ic('check', 15) : '<i></i>'}<span>${txt}</span></li>`;
    return `<section class="card pad en-master ${m.ok ? 'is-ok' : ''}">
      <h3>${m.ok ? tr(`أتقنت مستوى ${lv} 🏅`, `Niveau ${lv} maîtrisé 🏅`) : tr(`شروط إتقان ${lv}`, `Conditions pour valider ${lv}`)}</h3>
      <ul>${row(m.okL, tr(`تقدم الدروس ${m.lvP}% (المطلوب ${this.MASTER_LV}%)`, `Progression des leçons ${m.lvP}% (requis ${this.MASTER_LV}%)`))}
        ${row(m.okS, tr(`كل مهارة ${this.MASTER_SK}% على الأقل: `, `Chaque compétence ≥ ${this.MASTER_SK}% : `) + m.sk.map((x) => `${esc(this.skName(x.s))} ${x.p}%`).join(' · '))}
        ${row(m.okT, tr(`اختبار الانتقال ${this.PASS_TEST}%+ ${m.tb !== null ? `(أفضل نتيجة ${m.tb}%)` : ''}`, `Test de passage ≥ ${this.PASS_TEST}% ${m.tb !== null ? `(meilleur ${m.tb}%)` : ''}`))}</ul>
      <a class="btn ${m.okL && m.okS ? 'btn-gold' : 'btn-ghost'} btn-sm" href="${this.R}/test.${lv}">${ic('target', 15)} ${m.tb !== null ? tr('أعد اختبار الانتقال', 'Refaire le test') : tr('اختبار الانتقال', 'Test de passage')}</a>
      ${!(m.okL && m.okS) && m.tb === null ? `<small class="muted">${tr('يمكنك أخذه الآن، لكن الإتقان يتطلب الشروط الثلاثة معاً.', 'Possible dès maintenant, mais la validation exige les trois conditions.')}</small>` : ''}
    </section>`;
  },
  todaySec() { return this.load().days[dayKey()] || 0; },
  weekDone() {
    const since = Date.now() - 7 * 864e5, P = this.load();
    return Object.values(P.lessons).filter((r) => r.cAt && r.cAt >= since).length;
  },
  BADGES: [
    { id: 'first', icon: 'play', ar: 'الخطوة الأولى', fr: 'Premier pas', dar: 'أكمل أول درس', dfr: 'Terminez une leçon', ok: (s) => s.done >= 1 },
    { id: 'l10', icon: 'check', ar: '10 دروس', fr: '10 leçons', dar: 'أكمل 10 دروس', dfr: 'Terminez 10 leçons', ok: (s) => s.done >= 10 },
    { id: 'l50', icon: 'star', ar: '50 درساً', fr: '50 leçons', dar: 'أكمل 50 درساً', dfr: 'Terminez 50 leçons', ok: (s) => s.done >= 50 },
    { id: 'l100', icon: 'sparkles', ar: '100 درس', fr: '100 leçons', dar: 'أكمل 100 درس', dfr: 'Terminez 100 leçons', ok: (s) => s.done >= 100 },
    { id: 's3', icon: 'flame', ar: '3 أيام متتالية', fr: '3 jours de suite', dar: '5 دقائق يومياً لـ 3 أيام', dfr: '5 min/jour pendant 3 jours', ok: (s) => s.streak >= 3 },
    { id: 's7', icon: 'flame', ar: 'أسبوع كامل', fr: 'Une semaine', dar: '7 أيام متتالية', dfr: '7 jours de suite', ok: (s) => s.streak >= 7 },
    { id: 's30', icon: 'flame', ar: 'شهر من الالتزام', fr: 'Un mois', dar: '30 يوماً متتالية', dfr: '30 jours de suite', ok: (s) => s.streak >= 30 },
    { id: 'h1', icon: 'timer', ar: 'ساعة تعلم', fr: '1 heure', dar: 'ساعة تعلم في المجموع', dfr: '1 h d’apprentissage', ok: (s) => s.sec >= 3600 },
    { id: 'h10', icon: 'timer', ar: '10 ساعات', fr: '10 heures', dar: '10 ساعات تعلم', dfr: '10 h d’apprentissage', ok: (s) => s.sec >= 36000 },
    { id: 'place', icon: 'target', ar: 'عرفت مستواك', fr: 'Niveau connu', dar: 'اجتز اختبار تحديد المستوى', dfr: 'Passez le test de positionnement', ok: (s) => s.place },
    { id: 'speak', icon: 'mic', ar: 'جريء في الكلام', fr: 'Orateur', dar: 'أكمل 5 دروس تحدث', dfr: '5 leçons d’oral', ok: (s) => s.bySk.S >= 5 },
    { id: 'write', icon: 'pen', ar: 'القلم الذهبي', fr: 'Plume d’or', dar: 'أكمل 5 دروس كتابة', dfr: '5 leçons d’écriture', ok: (s) => s.bySk.W >= 5 },
    { id: 'all4', icon: 'grid', ar: 'متوازن', fr: 'Équilibré', dar: 'درس مكتمل في كل مهارة', dfr: 'Une leçon dans chaque compétence', ok: (s) => ['L', 'S', 'R', 'W'].every((k) => s.bySk[k] >= 1) },
    { id: 'master', icon: 'shield', ar: 'مستوى متقن', fr: 'Niveau validé', dar: 'أتقن مستوى كاملاً', dfr: 'Validez un niveau entier', ok: (s) => s.mastered >= 1 }
  ],
  checkRewards() {
    if (!this.data) return;
    const P = this.load(); let changed = false;
    this.data.lessons.forEach((l) => { const r = P.lessons[l.id]; if (r && !r.cAt && this.complete(l)) { r.cAt = Date.now(); changed = true; } });
    const s = this.stats(); P.badges = P.badges || [];
    this.BADGES.forEach((b) => {
      if (!P.badges.includes(b.id) && b.ok(s)) { P.badges.push(b.id); changed = true; setTimeout(() => { UI.toast(tr(`شارة جديدة: ${b.ar} 🏅`, `Nouveau badge : ${b.fr} 🏅`), 'gold'); UI.confetti(.5); }, 400); }
    });
    const g = this.goals();
    if (this.todaySec() >= g.day * 60 && P.goalPaid !== dayKey()) {
      P.goalPaid = dayKey(); changed = true;
      try { Douro.earn(this.GOAL_REWARD, this.KEY + 'goal'); } catch (e) {}
      UI.toast(tr(`حققت هدف اليوم (${g.day} دقيقة)! +${this.GOAL_REWARD} دورو`, `Objectif du jour atteint (${g.day} min) ! +${this.GOAL_REWARD} Douros`), 'gold');
    }
    if (changed) this.save();
  },

  /* ---------- لوحة التحفيز في الصفحة الرئيسية للأكاديمية ---------- */
  motivHtml() {
    const g = this.goals(), tMin = Math.floor(this.todaySec() / 60), wk = this.weekDone(), st = this.streak();
    const pDay = Math.min(100, Math.round(100 * tMin / g.day)), pWk = Math.min(100, Math.round(100 * wk / g.week));
    const idle = this.idleDays();
    const P = this.load();
    const cheer = pDay >= 100 ? tr('هدف اليوم محقق. ممتاز! 🌟', 'Objectif du jour atteint. Excellent ! 🌟')
      : tMin > 0 ? tr(`بقي ${g.day - tMin} دقيقة لتحقيق هدف اليوم.`, `Encore ${g.day - tMin} min pour l’objectif du jour.`)
      : tr('ابدأ بدرس قصير اليوم، حتى 10 دقائق تصنع الفرق.', 'Commencez par une courte leçon, même 10 minutes comptent.');
    return `${idle !== null && idle >= 3 ? `<div class="en-idle rise">${ic('info', 18)}<span>${tr(`لم تتعلم منذ ${idle} أيام. عُد بدرس قصير لتحافظ على ما تعلمته!`, `Pas d’apprentissage depuis ${idle} jours. Revenez avec une courte leçon !`)}</span></div>` : ''}
      <section class="en-motiv rise" style="--i:1">
        <div class="en-mcard">${this.ring(pDay, 70)}<div><b>${tr('هدف اليوم', 'Objectif du jour')}</b><span class="num">${tMin}/${g.day} ${tr('دقيقة', 'min')}</span><small>${esc(cheer)}</small></div></div>
        <div class="en-mcard"><span class="en-flame ${st ? 'on' : ''}">${ic('flame', 26)}<b class="num">${st}</b></span><div><b>${tr('سلسلة التعلم', 'Série')}</b><span>${st} ${tr(st === 1 ? 'يوم' : 'أيام', st === 1 ? 'jour' : 'jours')}</span><small>${tr('5 دقائق يومياً على الأقل', 'Au moins 5 min par jour')}</small></div></div>
        <div class="en-mcard wk"><div style="flex:1;min-width:0"><b>${tr('هدف الأسبوع', 'Objectif de la semaine')}</b><span class="num">${wk}/${g.week} ${tr('دروس', 'leçons')}</span>${this.bar(pWk)}<small>${tr('آخر 7 أيام', '7 derniers jours')}</small></div></div>
        <button type="button" class="btn btn-ghost btn-sm en-goalbtn" data-en="goals">${ic('target', 15)} ${tr('عدّل أهدافي', 'Mes objectifs')}</button>
      </section>
      <section class="section">
        <div class="sec-head"><h2><span class="bar"></span>${tr('نشاطك في آخر 14 يوماً', 'Activité des 14 derniers jours')}</h2><span class="muted num" style="font-size:13px">${this.hours(this.totalSec())} ${tr('في المجموع', 'au total')}</span></div>
        ${this.chartHtml(g.day)}
      </section>
      <section class="section">
        <div class="sec-head"><h2><span class="bar"></span>${tr('الشارات', 'Badges')}</h2><span class="muted num" style="font-size:13px">${(P.badges || []).length}/${this.BADGES.length}</span></div>
        <div class="en-badges">${this.BADGES.map((b) => { const on = (P.badges || []).includes(b.id); return `<div class="en-bdg ${on ? 'on' : ''}" title="${esc(lang() === 'ar' ? b.dar : b.dfr)}"><span class="ico">${ic(b.icon, 20)}</span><b>${esc(lang() === 'ar' ? b.ar : b.fr)}</b><small>${esc(lang() === 'ar' ? b.dar : b.dfr)}</small></div>`; }).join('')}</div>
      </section>`;
  },
  chartHtml(goalMin) {
    const P = this.load(), days = [];
    for (let i = 13; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); days.push({ d, m: Math.round((P.days[dayKey(d)] || 0) / 60) }); }
    const max = Math.max(goalMin, ...days.map((x) => x.m), 1);
    const W = 560, H = 150, pad = 22, bw = (W - pad * 2) / 14;
    const y = (m) => H - pad - (H - pad * 2) * (m / max);
    const fmtD = new Intl.DateTimeFormat(lang() === 'ar' ? 'ar-DZ' : 'fr-FR', { weekday: 'narrow' });
    const label = tr('دقائق التعلم يومياً', 'Minutes par jour');
    return `<div class="en-chart card pad"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}" preserveAspectRatio="none">
      <line x1="${pad}" x2="${W - pad}" y1="${y(goalMin)}" y2="${y(goalMin)}" class="goal"/>
      ${days.map((x, i) => `<rect x="${pad + i * bw + bw * 0.18}" y="${y(x.m)}" width="${bw * 0.64}" height="${Math.max(0, H - pad - y(x.m))}" rx="4" class="${x.m >= goalMin ? 'hit' : ''}"><title>${x.m} ${tr('دقيقة', 'min')}</title></rect>
        <text x="${pad + i * bw + bw / 2}" y="${H - 6}" text-anchor="middle">${esc(fmtD.format(x.d))}</text>`).join('')}
      </svg><div class="en-legend"><span><i class="hit"></i>${tr('تحقق الهدف', 'Objectif atteint')}</span><span><i></i>${tr('أقل من الهدف', 'Sous l’objectif')}</span><span><i class="line"></i>${tr('الهدف', 'Objectif')} ${goalMin} ${tr('د', 'min')}</span></div></div>`;
  },
  editGoals() {
    const g = this.goals();
    UI.modal({
      title: tr('أهدافي', 'Mes objectifs'),
      body: `<div class="field"><label>${tr('دقائق التعلم يومياً', 'Minutes par jour')}</label><div class="seg" data-g="day">${this.GOAL_DAY.map((v) => `<button type="button" class="${g.day === v ? 'on' : ''}" data-v="${v}">${v}</button>`).join('')}</div></div>
        <div class="field"><label>${tr('دروس مكتملة في الأسبوع', 'Leçons terminées par semaine')}</label><div class="seg" data-g="week">${this.GOAL_WEEK.map((v) => `<button type="button" class="${g.week === v ? 'on' : ''}" data-v="${v}">${v}</button>`).join('')}</div></div>
        <p class="muted sm">${tr(`عند تحقيق هدف اليوم تحصل على ${this.GOAL_REWARD} دورو (مرة واحدة يومياً).`, `Objectif du jour atteint = ${this.GOAL_REWARD} Douros (une fois par jour).`)}</p>`,
      actions: [{ label: t('save') || tr('حفظ', 'Enregistrer'), cls: 'btn-primary', onClick: () => { this.save(); Router.render(true); } }],
      onMount: (m) => m.querySelectorAll('.seg').forEach((sg) => sg.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; sg.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b)); g[sg.dataset.g] = +b.dataset.v; }))
    });
  },

  /* =====================================================================
     المرحلة 8: لوحة إدارة المحتوى  (#/en/admin),
     ===================================================================== */
  ytId(s) {
    s = String(s || '').trim();
    if (/^[\w-]{11}$/.test(s)) return s;
    const m = s.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/|youtube-nocookie\.com\/embed\/)([\w-]{11})/);
    return m ? m[1] : null;
  },
  /* التحقق من الفيديو: الصورة المصغرة (وجوده) + oEmbed إن سمح المتصفح (العنوان والقناة والسماح بالتضمين) */
  async checkVideo(id) {
    const thumb = await new Promise((res) => { const im = new Image(); im.onload = () => res(im.naturalWidth > 120); im.onerror = () => res(false); im.src = `https://i.ytimg.com/vi/${id}/mqdefault.jpg?${Date.now()}`; setTimeout(() => res(null), 8000); });
    let meta = null, embed = null;
    try {
      const r = await fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent('https://www.youtube.com/watch?v=' + id)}`);
      if (r.ok) { meta = await r.json(); embed = true; } else if (r.status === 401 || r.status === 403) embed = false; else if (r.status === 404 || r.status === 400) embed = 'gone';
    } catch (e) { /* المتصفح منع الطلب (CORS): نكتفي بفحص الصورة */ }
    return { exists: embed === 'gone' ? false : thumb, embed: embed === 'gone' ? null : embed, meta };
  },
  cleanData() { const D = this.data; return { v: D.v || 1, updated: dayKey(), note: D.note, skills: D.skills, levels: D.levels, lessons: D.lessons.map((l) => { const c = { ...l }; return c; }) }; },
  saveDraft() {
    const clean = this.cleanData();
    try { localStorage.setItem(this.LS_CONTENT, JSON.stringify(clean)); } catch (e) { UI.toast(t('storage_err'), 'error'); return; }
    this.data = null; this._loading = null;
  },
  isDraft() { try { return !!localStorage.getItem(this.LS_CONTENT); } catch (e) { return false; } },
  exportContent() {
    const blob = new Blob([JSON.stringify(this.cleanData())], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = this.DATA;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    UI.toast(tr('تم تنزيل ' + this.DATA + '. ارفعه إلى GitHub مكان الملف القديم.', '' + this.DATA + ' téléchargé. Remplacez l’ancien fichier sur GitHub.'));
  },
  adminPage(root, flt) {
    const D = this.data;
    const [lv, sk] = (flt || 'A1.L').split('.');
    const li = D.lessons.filter((l) => l.lv === lv && l.sk === sk).sort((a, b) => a.o - b.o);
    root.innerHTML = `${pageHead(tr('إدارة دروس الأكاديمية', 'Gestion des leçons'), tr(`${D.lessons.length} درساً`, `${D.lessons.length} leçons`), this.R)}
      <section class="card pad en-admin-info rise">
        <p>${tr('تعديلاتك تُحفظ <b>مسودةً على هذا الجهاز</b> وتراها فوراً. لنشرها للطلاب: اضغط «تصدير ' + this.DATA + '» ثم ارفع الملف إلى GitHub مكان القديم (Add file ← Upload files).', 'Vos modifications sont enregistrées <b>en brouillon sur cet appareil</b>. Pour les publier : « Exporter ' + this.DATA + ' » puis remplacez le fichier sur GitHub.')}</p>
        <div class="row-btns">
          <button type="button" class="btn btn-primary btn-sm" data-ad="add">${ic('plus', 15)} ${tr('إضافة درس', 'Ajouter une leçon')}</button>
          <button type="button" class="btn btn-gold btn-sm" data-ad="export">${ic('download', 15)} ${tr('تصدير ' + this.DATA + '', 'Exporter ' + this.DATA + '')}</button>
          <button type="button" class="btn btn-ghost btn-sm" data-ad="checkall">${ic('shield', 15)} ${tr('فحص كل الفيديوهات', 'Vérifier toutes les vidéos')}</button>
          <label class="btn btn-ghost btn-sm">${ic('upload', 15)} ${tr('استيراد ملف', 'Importer')}<input type="file" accept="application/json,.json" hidden data-ad="import"></label>
          ${this.isDraft() ? `<button type="button" class="btn btn-ghost btn-sm" data-ad="discard">${ic('trash', 15)} ${tr('حذف المسودة', 'Abandonner le brouillon')}</button>` : ''}
        </div>
        ${this.isDraft() ? `<span class="en-tag prog">${tr('مسودة غير منشورة على هذا الجهاز', 'Brouillon local non publié')}</span>` : ''}
        <div id="enCheck"></div>
      </section>
      <div class="en-adfilter rise" style="--i:1">
        <select class="input" data-ad="lv">${this.LEVELS.map((x) => `<option ${x === lv ? 'selected' : ''}>${x}</option>`).join('')}</select>
        <select class="input" data-ad="sk">${this.SKILLS.map((x) => `<option value="${x}" ${x === sk ? 'selected' : ''}>${esc(this.skName(x))}</option>`).join('')}</select>
      </div>
      <ol class="en-adlist">${li.map((l, i) => `<li class="${l.hidden ? 'hid' : ''}">
        <img loading="lazy" src="${this.thumb(l.yt)}" alt="" width="96" height="54">
        <div class="tx"><b>${i + 1}. ${this.en(l.t)}</b><small>${esc(l.yt)} · ${this.dur(l.dur)}${l.hidden ? ' · ' + tr('مخفي', 'masqué') : ''}${l.custom ? ' · ' + tr('مضاف', 'ajouté') : ''}</small></div>
        <div class="ac">
          <button type="button" class="icon-btn" data-ad="up" data-id="${l.id}" ${i === 0 ? 'disabled' : ''} aria-label="up">${ic('chev', 16, 'style="transform:rotate(-90deg)"')}</button>
          <button type="button" class="icon-btn" data-ad="down" data-id="${l.id}" ${i === li.length - 1 ? 'disabled' : ''} aria-label="down">${ic('chev', 16, 'style="transform:rotate(90deg)"')}</button>
          <button type="button" class="icon-btn" data-ad="hide" data-id="${l.id}" aria-label="hide">${ic(l.hidden ? 'eye' : 'eyeoff', 17)}</button>
          <button type="button" class="icon-btn" data-ad="edit" data-id="${l.id}" aria-label="edit">${ic('pen', 17)}</button>
          <button type="button" class="icon-btn" data-ad="del" data-id="${l.id}" aria-label="delete">${ic('trash', 17)}</button>
        </div></li>`).join('')}</ol>`;
    const go = () => { location.hash = `${this.R}/admin.${root.querySelector('[data-ad="lv"]').value}.${root.querySelector('[data-ad="sk"]').value}`; };
    root.querySelector('[data-ad="lv"]').onchange = go; root.querySelector('[data-ad="sk"]').onchange = go;
    const commit = (msg) => { this.saveDraft(); if (msg) UI.toast(msg); Router.render(true); };
    root.querySelector('[data-ad="import"]').onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try { const d = JSON.parse(await f.text()); if (!Array.isArray(d.lessons) || !Array.isArray(d.levels)) throw 0; this.data = d; commit(tr('تم الاستيراد كمسودة.', 'Importé en brouillon.')); }
      catch (x) { UI.toast(tr('ملف غير صالح.', 'Fichier invalide.'), 'error'); }
    };
    root.addEventListener('click', async (e) => {
      const b = e.target.closest('button[data-ad]'); if (!b) return;
      const act = b.dataset.ad, l = b.dataset.id && D.lessons.find((x) => x.id === b.dataset.id);
      if (act === 'export') this.exportContent();
      if (act === 'add') this.editLesson(null, lv, sk);
      if (act === 'edit' && l) this.editLesson(l);
      if (act === 'hide' && l) { l.hidden = !l.hidden; commit(l.hidden ? tr('أُخفي الدرس مؤقتاً.', 'Leçon masquée.') : tr('الدرس ظاهر الآن.', 'Leçon visible.')); }
      if ((act === 'up' || act === 'down') && l) {
        const j = li.indexOf(l) + (act === 'up' ? -1 : 1), o = li[j]; if (!o) return;
        li.splice(li.indexOf(l), 1); li.splice(j, 0, l); li.forEach((x, k) => { x.o = k + 1; }); commit();
      }
      if (act === 'del' && l) {
        if (!(await UI.confirm({ title: tr('حذف الدرس؟', 'Supprimer la leçon ?'), body: `${esc(l.t)} — ${tr('سيُحذف من المسودة. يمكنك بدلاً من ذلك إخفاؤه مؤقتاً.', 'Elle sera retirée du brouillon. Vous pouvez aussi la masquer.')}`, okLabel: tr('حذف', 'Supprimer'), danger: true }))) return;
        D.lessons.splice(D.lessons.indexOf(l), 1); li.splice(li.indexOf(l), 1); li.forEach((x, k) => { x.o = k + 1; }); commit(tr('حُذف الدرس.', 'Leçon supprimée.'));
      }
      if (act === 'discard') {
        if (!(await UI.confirm({ title: tr('حذف المسودة؟', 'Abandonner le brouillon ?'), body: tr('ستعود الدروس إلى النسخة المنشورة على الموقع.', 'Retour à la version publiée.'), okLabel: tr('حذف', 'Supprimer'), danger: true }))) return;
        try { localStorage.removeItem(this.LS_CONTENT); } catch (x) {} this.data = null; this._loading = null; Router.render(true);
      }
      if (act === 'checkall') {
        const out = root.querySelector('#enCheck'); b.disabled = true;
        const list = D.lessons.slice(), bad = []; let n = 0;
        for (const x of list) {
          const r = await this.checkVideo(x.yt); n++;
          if (r.exists === false || r.embed === false) bad.push({ x, r });
          out.innerHTML = `<p class="muted sm">${tr('جارٍ الفحص', 'Vérification')} ${n}/${list.length}…</p>`;
          if (!$('#enCheck')) return;
        }
        out.innerHTML = bad.length ? `<div class="en-idle">${ic('info', 18)}<span>${tr('فيديوهات تحتاج استبدالاً:', 'Vidéos à remplacer :')} ${bad.map((y) => `<b>${y.x.id}</b> ${esc(y.x.t)} (${y.r.exists === false ? tr('محذوف أو خاص', 'supprimée/privée') : tr('يمنع التضمين', 'intégration interdite')})`).join('، ')}</span></div>`
          : `<p class="good">${ic('check', 15)} ${tr(`كل الفيديوهات (${list.length}) موجودة.`, `Toutes les vidéos (${list.length}) existent.`)}</p>`;
        b.disabled = false;
      }
    });
  },
  editLesson(l, lv0, sk0) {
    const D = this.data, isNew = !l;
    const x = l ? { ...l } : { lv: lv0, sk: sk0, yt: '', t: '', gar: '', gfr: '', ch: '', dur: 0, custom: 1, ex: [] };
    const exTxt = (x.ex || []).filter((it) => it.t === 'q').map((it) => [it.q, ...it.o].join(' | ')).join('\n');
    UI.modal({
      title: isNew ? tr('درس جديد', 'Nouvelle leçon') : tr('تعديل الدرس', 'Modifier la leçon'), className: 'en-edit',
      body: `<div class="field"><label>${tr('رابط YouTube أو المعرّف', 'Lien YouTube ou ID')}</label><div class="en-gap"><input class="input" dir="ltr" name="yt" value="${esc(x.yt)}" placeholder="https://www.youtube.com/watch?v=…"><button type="button" class="btn btn-ghost btn-sm" data-chk>${tr('تحقق', 'Vérifier')}</button></div><div class="fb" data-fb></div>
          ${!isNew ? `<small class="muted">${tr('تغيير الفيديو يحتفظ بعنوان الدرس وأهدافه وترتيبه. مشاهدة الفيديو القديم لا تُحتسب للجديد.', 'Changer la vidéo conserve titre, objectifs et ordre. Le visionnage de l’ancienne vidéo ne compte pas.')}</small>` : ''}</div>
        <div class="field"><label>${tr('عنوان الدرس (' + this.LN_AR + ')', 'Titre (' + this.LN_FR + ')')}</label><input class="input" dir="ltr" name="t" value="${esc(x.t)}"></div>
        <div class="fgrid"><div class="field"><label>${tr('المستوى', 'Niveau')}</label><select class="input" name="lv">${this.LEVELS.map((v) => `<option ${v === x.lv ? 'selected' : ''}>${v}</option>`).join('')}</select></div>
          <div class="field"><label>${tr('المهارة', 'Compétence')}</label><select class="input" name="sk">${this.SKILLS.map((v) => `<option value="${v}" ${v === x.sk ? 'selected' : ''}>${esc(this.skName(v))}</option>`).join('')}</select></div></div>
        <div class="field"><label>${tr('هدف الدرس بالعربية', 'Objectif (arabe)')}</label><input class="input" name="gar" dir="rtl" value="${esc(x.gar)}"></div>
        <div class="field"><label>${tr('هدف الدرس بالفرنسية', 'Objectif (français)')}</label><input class="input" name="gfr" dir="ltr" value="${esc(x.gfr)}"></div>
        <div class="fgrid"><div class="field"><label>${tr('القناة', 'Chaîne')}</label><input class="input" name="ch" dir="ltr" value="${esc(x.ch)}"></div>
          <div class="field"><label>${tr('المدة (د:ث)', 'Durée (m:s)')}</label><input class="input" name="dur" dir="ltr" value="${x.dur ? this.dur(x.dur) : ''}" placeholder="5:30"></div></div>
        ${x.custom ? `<div class="field"><label>${tr('أسئلة الدرس (اختياري) — سطر لكل سؤال: السؤال | الصحيح | خطأ | خطأ', 'Questions (facultatif) — une par ligne : question | bonne | fausse | fausse')}</label><textarea class="input" name="ex" dir="ltr" rows="4">${esc(exTxt)}</textarea><small class="muted">${tr('بدون أسئلة: يكتمل الدرس بمشاهدة الفيديو فقط.', 'Sans questions : la leçon est validée par la vidéo seule.')}</small></div>` : `<small class="muted">${tr('تمارين هذا الدرس في english-practice.json.', 'Les exercices de cette leçon sont dans english-practice.json.')}</small>`}
        <label class="ck"><input type="checkbox" name="hidden" ${x.hidden ? 'checked' : ''}> ${tr('إخفاء الدرس مؤقتاً', 'Masquer temporairement')}</label>`,
      actions: [
        { label: t('cancel'), cls: 'btn-ghost' },
        { label: tr('حفظ', 'Enregistrer'), cls: 'btn-primary', onClick: (close, btn) => { this.saveLesson(btn.closest('.modal'), l, x).then((ok) => { if (ok) { close(); Router.render(true); } }); return false; } }
      ],
      onMount: (m) => {
        const fb = m.querySelector('[data-fb]');
        m.querySelector('[data-chk]').onclick = async () => {
          const id = this.ytId(m.querySelector('[name="yt"]').value);
          if (!id) { fb.innerHTML = `<span class="bad">${tr('رابط YouTube غير صالح.', 'Lien YouTube invalide.')}</span>`; return; }
          fb.innerHTML = `<span class="muted">${tr('جارٍ التحقق…', 'Vérification…')}</span>`;
          const r = await this.checkVideo(id);
          if (r.exists === false) fb.innerHTML = `<span class="bad">${tr('الفيديو غير موجود أو خاص.', 'Vidéo introuvable ou privée.')}</span>`;
          else if (r.embed === false) fb.innerHTML = `<span class="bad">${tr('صاحب الفيديو يمنع تشغيله خارج YouTube.', 'Intégration interdite par le propriétaire.')}</span>`;
          else {
            fb.innerHTML = `<span class="good">${ic('check', 14)} ${tr('الفيديو موجود', 'Vidéo trouvée')}${r.meta ? ': ' + esc(r.meta.title) + ' — ' + esc(r.meta.author_name) : ''}</span>${r.embed === null ? `<br><small class="muted">${tr('لم نستطع التأكد من السماح بالتضمين من المتصفح؛ جرّبه في صفحة الدرس.', 'Autorisation d’intégration non vérifiable ici ; testez sur la page de la leçon.')}</small>` : ''}`;
            if (r.meta) { const t1 = m.querySelector('[name="t"]'), c1 = m.querySelector('[name="ch"]'); if (!t1.value) t1.value = r.meta.title; if (!c1.value) c1.value = r.meta.author_name; }
          }
          m.dataset.ok = r.exists === false || r.embed === false ? '0' : '1';
        };
      }
    });
  },
  async saveLesson(m, l, x) {
    const v = (n) => (m.querySelector(`[name="${n}"]`)?.value || '').trim();
    const yt = this.ytId(v('yt')), fb = m.querySelector('[data-fb]');
    if (!yt) { fb.innerHTML = `<span class="bad">${tr('أدخل رابط YouTube صالحاً.', 'Entrez un lien YouTube valide.')}</span>`; return false; }
    if (!v('t')) { UI.toast(tr('العنوان مطلوب.', 'Titre requis.'), 'error'); return false; }
    if (!l || l.yt !== yt) {
      const r = await this.checkVideo(yt);
      if (r.exists === false || r.embed === false) { fb.innerHTML = `<span class="bad">${r.exists === false ? tr('الفيديو غير موجود أو خاص.', 'Vidéo introuvable ou privée.') : tr('صاحب الفيديو يمنع تشغيله خارج YouTube.', 'Intégration interdite.')}</span>`; return false; }
    }
    const durS = v('dur').split(':').map(Number); const dur = durS.length === 2 && durS.every((n) => !isNaN(n)) ? durS[0] * 60 + durS[1] : durS.length === 3 ? durS[0] * 3600 + durS[1] * 60 + durS[2] : (x.dur || 300);
    const D = this.data;
    const target = l || { id: `${v('lv')}${v('sk')}X${Date.now().toString(36)}`, custom: 1 };
    const moved = l && (l.lv !== v('lv') || l.sk !== v('sk'));
    Object.assign(target, { yt, t: v('t'), lv: v('lv'), sk: v('sk'), gar: v('gar') || v('gfr') || v('t'), gfr: v('gfr') || v('gar') || v('t'), ch: v('ch') || 'YouTube', dur: dur || 300, hidden: !!m.querySelector('[name="hidden"]').checked || undefined });
    if (target.custom) {
      target.ex = (m.querySelector('[name="ex"]')?.value || '').split('\n').map((s) => s.split('|').map((z) => z.trim()).filter(Boolean)).filter((p) => p.length >= 3).map((p) => ({ t: 'q', q: p[0], o: p.slice(1) }));
    }
    if (!l || moved) target.o = Math.max(0, ...D.lessons.filter((z) => z.lv === target.lv && z.sk === target.sk && z !== target).map((z) => z.o)) + 1;
    if (!l) D.lessons.push(target);
    this.saveDraft(); UI.toast(tr('حُفظ في المسودة.', 'Enregistré en brouillon.'));
    return true;
  },
});
Mod.ready('lang');
