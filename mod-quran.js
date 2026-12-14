/* ارتقِ v4.8.0 — وحدة: أكاديمية القرآن (الحفظ، التسميع، المصحف، التحديات، المتشابهات)
   تُحمَّل فقط عند فتح هذا القسم (انظر Mod في index.html). لا تعدّل هنا مباشرة دون تحديث رقم الإصدار. */
(() => { const s = document.createElement('style'); s.dataset.mod = 'quran'; s.textContent = ".q-hero{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:12px}.q-hero div{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:12px;text-align:center;display:grid}.q-hero b{font-size:22px}.q-hero span{font-size:12.5px;color:var(--text-2)}.q-card{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:16px;margin-bottom:12px;box-shadow:var(--shadow-sm);display:grid;gap:8px}.q-ch{display:flex;justify-content:space-between;align-items:center;gap:8px}.q-tag{font-weight:800;font-size:13px;padding:5px 12px;border-radius:99px;color:#fff}.q-tag.new{background:#B8860B}.q-tag.near{background:#0F766E}.q-tag.far{background:#4F46E5}.q-big{font-family:'Amiri Quran',Amiri,serif;font-size:28px;margin:4px 0 0}.q-list{display:grid;gap:8px}.q-item{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:14px;background:var(--surface-2);color:var(--text);text-decoration:none}.q-item div{flex:1;min-width:0;display:grid}.q-item span{font-size:13px;color:var(--text-2)}.q-item.done{opacity:.6}.q-sn{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:var(--surface);border:1px solid var(--line);font-weight:800;flex:none}.q-method h3{margin:0 0 6px}.q-juz{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:6px}.q-j{aspect-ratio:1;border-radius:10px;display:grid;place-items:center;background:linear-gradient(0deg,#0F766E var(--p),var(--surface-2) var(--p));border:1px solid var(--line);font-size:13px}.q-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px}.q-s{display:grid;gap:2px;padding:10px 8px;border-radius:14px;border:1px solid var(--line);background:linear-gradient(0deg,rgba(15,118,110,.18) var(--p),var(--surface) var(--p));text-align:center;color:var(--text);cursor:pointer;font:inherit}.q-s b{font-size:14px}.q-s small{font-size:11.5px;color:var(--text-2)}.q-s span{font-size:11px;color:var(--text-2)}.q-s.full{border-color:#0F766E;background:rgba(15,118,110,.16)}.q-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-bottom:6px}.q-step{display:grid;gap:2px;padding:8px 4px;border-radius:14px;border:1px solid var(--line);background:var(--surface);font:inherit;color:var(--text);cursor:pointer;text-align:center}.q-step span{width:24px;height:24px;margin:0 auto;border-radius:50%;background:var(--surface-2);display:grid;place-items:center;font-weight:800;font-size:12px}.q-step b{font-size:12.5px}.q-step small{font-size:11px;color:var(--text-2)}.q-step.ok{border-color:#0F766E;background:rgba(15,118,110,.12)}.q-step.ok span{background:#0F766E;color:#fff}.q-tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0}.q-basmala{text-align:center;font-family:'Amiri Quran',Amiri,serif;font-size:24px;margin:10px 0}.q-text{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:14px 16px;font-family:'Amiri Quran',Amiri,'Traditional Arabic',serif;font-size:clamp(22px,6vw,28px);line-height:2.3;direction:rtl;text-align:justify}.q-ay{margin:0 0 6px;padding:2px 6px;border-radius:10px;cursor:pointer;transition:background .2s}.q-ay.playing{background:rgba(212,160,23,.18)}.q-ay.prev{opacity:.55;font-size:.85em}.q-text[data-hide=\"1\"] .q-ay:not(.show):not(.prev) .q-w{filter:blur(7px);user-select:none}.q-text[data-hide=\"2\"] .q-ay:not(.show):not(.prev) .q-w,.q-text[data-hide=\"2\"] .q-ay:not(.show):not(.prev) .q-first{filter:blur(7px);user-select:none}.q-end{margin-top:14px}.q-up{margin:4px 0 0;line-height:1.8}.q-card{padding:16px;border-radius:18px;background:var(--surface);border:1px solid var(--line);box-shadow:var(--shadow-sm);margin-bottom:12px}.q-card h3{font-size:15.5px;margin-bottom:12px;line-height:1.65;font-weight:700}.q-now{margin:10px 0 0;padding:8px 14px;border-radius:12px;background:color-mix(in srgb,var(--brand) 10%,var(--surface));color:var(--brand);font-weight:800;font-size:14px;text-align:center}.q-tools .chip[aria-pressed=\"true\"]{background:var(--brand);color:#fff;border-color:transparent}.q-sheikh{display:flex;align-items:center;gap:12px;margin:14px 0 4px;padding:12px 14px;border-radius:16px;background:linear-gradient(135deg,color-mix(in srgb,var(--gold) 16%,var(--surface)),var(--surface));border:1px solid color-mix(in srgb,var(--gold) 40%,transparent);color:var(--text)}.q-sheikh>span{font-size:26px}.q-sheikh div{flex:1;display:flex;flex-direction:column}.q-sheikh small{color:var(--muted);font-size:12.5px}.ts-card{padding:14px}.ts-top{display:flex;align-items:center;gap:10px;margin-bottom:10px}.ts-prog{flex:1;height:8px;border-radius:99px;background:var(--surface-3);overflow:hidden}.ts-prog i{display:block;height:100%;width:var(--p,0%);background:linear-gradient(90deg,var(--brand),var(--gold));transition:width .3s}.ts-text{max-height:46vh;overflow-y:auto;padding:6px 4px;font-size:25px;line-height:2.2}.tw{border-radius:6px;padding:0 2px;transition:filter .25s,background .25s,color .25s}.ts-text[data-show=\"0\"] .tw.p{filter:blur(7px);opacity:.55;user-select:none}.ts-text[data-show=\"1\"] .tw.p{color:var(--text-2)}.tw.ok{color:#15803D}.tw.fix{color:#B45309}.tw.err{color:#fff;background:#DC2626;animation:tsShake .35s}.tw.skip{color:#B45309;background:rgba(245,158,11,.18);text-decoration:underline wavy}.tw.cur{outline:2px dashed var(--brand);outline-offset:3px;filter:none!important;opacity:1!important;color:transparent}.ts-text[data-show=\"1\"] .tw.cur{color:var(--text)}[data-theme=\"dark\"] .tw.ok{color:#4ADE80}.ts-msg{margin-top:10px;padding:10px 12px;border-radius:12px;background:var(--surface-2);font-size:14px;line-height:1.7;text-align:center;min-height:44px}.ts-msg.bad{background:rgba(220,38,38,.1);color:#B91C1C;font-weight:700}.ts-msg.warn{background:rgba(245,158,11,.14);color:#92400E}.ts-msg.good{color:#15803D}[data-theme=\"dark\"] .ts-msg.bad{color:#FCA5A5}[data-theme=\"dark\"] .ts-msg.warn{color:#FCD34D}[data-theme=\"dark\"] .ts-msg.good{color:#4ADE80}.ts-w{font-family:'Amiri Quran',Amiri,serif;font-size:21px;font-weight:400}.ts-heard{min-height:20px;font-size:13px;color:var(--muted);text-align:center;margin-top:6px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.ts-ctrl{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:12px}.ts-ctrl .btn{flex:1}.ts-mic{width:76px;height:76px;border-radius:50%;flex:none;display:grid;place-items:center;color:#fff;background:linear-gradient(160deg,#14B8A6,var(--brand));box-shadow:0 10px 24px -8px var(--brand)}.ts-mic.on{background:#DC2626;box-shadow:0 0 0 0 rgba(220,38,38,.5);animation:tsPulse 1.4s infinite}.ts-mic[disabled]{opacity:.4}.ts-tip{margin-top:12px;text-align:center}.ts-res{text-align:center}.ts-res h2{margin-top:10px;font-size:19px}.ts-errs .row{align-items:center}.tw.unh{color:#15803D;text-decoration:underline dotted rgba(180,83,9,.6);text-underline-offset:6px}[data-theme=\"dark\"] .tw.unh{color:#4ADE80}.ts-text[data-show=\"0\"] .m-n{opacity:.9}.m-paper,.m-page{position:relative;background:linear-gradient(180deg,#FFFDF6,#FBF5E4);color:#1B1A16;border:2px solid #C9A227;border-radius:8px;\n  box-shadow:inset 0 0 0 4px #FFFBEF,inset 0 0 0 5.5px #1F6F5C,inset 0 0 0 8px #FFFBEF,inset 0 0 0 9px #C9A227,0 10px 28px -14px rgba(60,40,0,.35);padding:22px 20px}.q-text.m-paper{border-radius:8px;padding:22px 20px}.m-paper .q-ay{display:inline;margin:0;padding:0 2px;border-radius:6px}.m-paper .q-ay.prev{font-size:1em}.m-n{display:inline-flex;align-items:center;justify-content:center;min-width:1.6em;height:1.6em;padding:0 .1em;margin:0 .12em;vertical-align:middle;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cg fill='none' stroke='%23B8860B'%3E%3Ccircle cx='20' cy='20' r='14.5' stroke-width='1.7'/%3E%3Ccircle cx='20' cy='20' r='11' stroke-width='.8'/%3E%3C/g%3E%3Cg fill='%23B8860B'%3E%3Ccircle cx='20' cy='3' r='2'/%3E%3Ccircle cx='20' cy='37' r='2'/%3E%3Ccircle cx='3' cy='20' r='2'/%3E%3Ccircle cx='37' cy='20' r='2'/%3E%3Ccircle cx='8' cy='8' r='1.4'/%3E%3Ccircle cx='32' cy='8' r='1.4'/%3E%3Ccircle cx='8' cy='32' r='1.4'/%3E%3Ccircle cx='32' cy='32' r='1.4'/%3E%3C/g%3E%3C/svg%3E\") center/contain no-repeat;\n  color:#7A5800;font-family:Amiri,'Amiri Quran',serif;font-weight:700;font-size:.6em;line-height:1;user-select:none}.m-nav{display:flex;align-items:center;gap:8px;margin-bottom:8px}.m-nav .icon-btn{width:46px;height:46px;border-radius:14px;background:var(--surface);border:1px solid var(--line)}.m-nav .icon-btn[disabled],.m-bottom .btn[disabled]{opacity:.35}.m-where{flex:1;display:flex;flex-direction:column;align-items:center;padding:6px 10px;border-radius:14px;background:var(--surface);border:1px solid var(--line);min-width:0}.m-where b{font-size:15px}.m-where small{color:var(--muted);font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.m-tools{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:12px}.m-stage{transition:opacity .2s}.m-stage.loading{opacity:.45}.m-stage.in-next .m-page{animation:mInN .28s var(--ease,ease)}.m-stage.in-prev .m-page{animation:mInP .28s var(--ease,ease)}[dir=\"ltr\"] .m-stage.in-next .m-page{animation-name:mInP}[dir=\"ltr\"] .m-stage.in-prev .m-page{animation-name:mInN}.m-page{max-width:640px;margin:0 auto 16px;padding:18px 20px 12px}.m-ph{display:flex;justify-content:space-between;gap:10px;font-family:Amiri,serif;font-size:14px;color:#7A5800;border-bottom:1px solid rgba(201,162,39,.55);padding:0 4px 6px;margin-bottom:6px}.mp-body{font-family:'Amiri Quran',Amiri,'Traditional Arabic',serif;font-size:calc(clamp(21px,5.6vw,27px) * var(--mfs,1));line-height:2.3;text-align:justify;direction:rtl;word-spacing:.04em}.m-ay{cursor:pointer;border-radius:6px;transition:background .2s;-webkit-tap-highlight-color:transparent}.m-ay.playing{background:rgba(212,160,23,.24)}.m-ay.sel{background:rgba(31,111,92,.14);box-shadow:0 0 0 2px rgba(31,111,92,.25)}.m-sh{display:flex;flex-direction:column;align-items:center;margin:12px 0 4px;padding:6px 10px 4px;border:1.5px solid #C9A227;border-radius:12px;line-height:1.5;\n  background:linear-gradient(90deg,#F1E3B8,#FBF3DA 25%,#FBF3DA 75%,#F1E3B8);box-shadow:inset 0 0 0 3px #FBF3DA,inset 0 0 0 4px rgba(31,111,92,.5)}.m-sh span{font-family:Amiri,serif;font-weight:700;font-size:.82em;color:#1F4E43}.m-sh small{font-family:Amiri,serif;font-size:.5em;color:#7A5800}.m-bas{text-align:center;margin:2px 0 4px;font-size:.95em}.m-rub{color:#B8860B;font-size:.9em}.m-pf{display:flex;justify-content:center;margin-top:6px}.m-pf span{display:inline-grid;place-items:center;min-width:42px;height:42px;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cg fill='none' stroke='%23B8860B'%3E%3Ccircle cx='20' cy='20' r='14.5' stroke-width='1.7'/%3E%3Ccircle cx='20' cy='20' r='11' stroke-width='.8'/%3E%3C/g%3E%3Cg fill='%23B8860B'%3E%3Ccircle cx='20' cy='3' r='2'/%3E%3Ccircle cx='20' cy='37' r='2'/%3E%3Ccircle cx='3' cy='20' r='2'/%3E%3Ccircle cx='37' cy='20' r='2'/%3E%3Ccircle cx='8' cy='8' r='1.4'/%3E%3Ccircle cx='32' cy='8' r='1.4'/%3E%3Ccircle cx='8' cy='32' r='1.4'/%3E%3Ccircle cx='32' cy='32' r='1.4'/%3E%3C/g%3E%3C/svg%3E\") center/contain no-repeat;color:#7A5800;font-family:Amiri,serif;font-weight:700;font-size:14px}@media (min-width:880px){.m-stage.spread{display:grid;grid-template-columns:1fr 1fr;gap:0;direction:rtl;max-width:1180px;margin:0 auto}.m-stage.spread .m-page{max-width:none;margin:0 0 16px;border-radius:0}.m-stage.spread .m-page:nth-child(odd){border-radius:10px 0 0 10px;border-inline-end-width:1px}.m-stage.spread .m-page:nth-child(even){border-radius:0 10px 10px 0;border-inline-start-width:1px}.m-stage.spread .m-page:only-child{border-radius:10px}}.m-bottom{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:4px 0 8px}.m-sel{position:fixed;inset-inline:12px;bottom:calc(var(--nav-h,64px) + 12px + env(safe-area-inset-bottom));z-index:40;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;\n  padding:10px 12px;border-radius:16px;background:var(--surface);border:1px solid var(--line-2);box-shadow:var(--shadow-lg,0 12px 30px -10px rgba(0,0,0,.3));max-width:640px;margin:0 auto}.m-sel[hidden]{display:none}.m-sel div{display:flex;gap:6px;align-items:center;flex-wrap:wrap}.m-open{display:inline-flex;margin:10px 0 0;font-size:13.5px;font-weight:700;color:var(--brand)}.m-entry{margin-top:12px}[data-theme=\"dark\"] .m-paper,[data-theme=\"dark\"] .m-page{background:linear-gradient(180deg,#1C1A12,#17150E);color:#EFE8D4;border-color:#A8861F;\n  box-shadow:inset 0 0 0 4px #1C1A12,inset 0 0 0 5.5px #2C8C73,inset 0 0 0 8px #1C1A12,inset 0 0 0 9px #A8861F,0 10px 28px -14px rgba(0,0,0,.6)}[data-theme=\"dark\"] .m-sh{background:linear-gradient(90deg,#3A3017,#2A2412 25%,#2A2412 75%,#3A3017);box-shadow:inset 0 0 0 3px #2A2412,inset 0 0 0 4px rgba(44,140,115,.6)}[data-theme=\"dark\"] .m-sh span{color:#9FE3CF}[data-theme=\"dark\"] .m-ph,[data-theme=\"dark\"] .m-n,[data-theme=\"dark\"] .m-pf span,[data-theme=\"dark\"] .m-sh small{color:#E2C46A}[data-theme=\"dark\"] .tw.ok{color:#4ADE80}.qa-board{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:0 0 10px}.qa-board div{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:8px 4px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:1px}.qa-board span{font-size:16px}.qa-board b{font-size:17px;color:var(--brand)}.qa-board small{font-size:10.5px;color:var(--muted);line-height:1.3}.qa-def,.qa-weak{font-size:13px;padding:8px 12px;border-radius:12px;margin:0 0 10px;line-height:1.8}.qa-def{background:color-mix(in srgb,var(--brand) 8%,var(--surface))}.qa-weak{background:#FFFBEB;color:#78350F}.qa-weak a{color:inherit;font-weight:700;text-decoration:underline}[data-theme=\"dark\"] .qa-weak{background:#3A2A0A;color:#FCD34D}.qa-tools{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px}.qa-tool{display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:11px;border-radius:16px;background:var(--surface);border:1px solid var(--line);color:var(--text);font:inherit;text-align:start;cursor:pointer}.qa-tool span{font-size:21px}.qa-tool b{font-size:13.5px}.qa-tool small{font-size:11px;color:var(--muted)}.qa-tool.hero{grid-column:span 3;flex-direction:row;align-items:center;gap:10px;background:linear-gradient(135deg,color-mix(in srgb,#B8860B 16%,var(--surface)),var(--surface));border-color:color-mix(in srgb,#B8860B 40%,transparent)}.qa-tool.hero span{font-size:26px}@media (min-width:760px){.qa-tools{grid-template-columns:repeat(6,1fr)}.qa-tool.hero{grid-column:span 6}}.qa-gentry{margin-bottom:8px}.qa-rateq{width:100%;margin:0 0 4px;text-align:center}.qa-gbar{display:flex;gap:3px;margin:2px 0 10px}.qa-gbar i{flex:1;height:6px;border-radius:99px;background:var(--surface-3)}.qa-gbar i.ok{background:#2E7D68}.qa-gbar i.cur{background:#E8C86E}.qa-set{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px;font-size:12.5px;color:var(--muted)}.qa-set label{display:flex;align-items:center;gap:4px}.qa-set select{padding:4px 6px;border-radius:10px;border:1px solid var(--line-2);background:var(--surface);color:var(--text);font:inherit}.qa-chk input{accent-color:var(--brand)}.qa-phase .q-text{margin:10px 0}.qa-ph{display:flex;align-items:center;gap:8px;margin-bottom:6px}.qa-ph span{font-size:22px}.qa-ph b{font-size:17px;flex:1}.qa-ph small{color:var(--muted)}.qa-phs{display:flex;gap:6px;margin-bottom:8px}.qa-phs i{font-style:normal;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-size:14px;background:var(--surface-2);opacity:.5}.qa-phs i.ok{opacity:1;background:#E8F5EF}.qa-phs i.cur{opacity:1;background:#FDF3D7;box-shadow:0 0 0 2px #E8C86E}.qa-hide[data-lv=\"1\"] .gw:not(:first-child){filter:blur(5px)}.qa-hide[data-lv=\"2\"] .gw{filter:blur(6px)}.qa-hide[data-lv=\"2\"] .gw:first-child{filter:none}.qa-hide[data-lv=\"3\"] .gw{filter:blur(8px);opacity:.4}.qa-hide .gw{transition:filter .3s}.qa-hide .q-ay:active .gw{filter:none!important;opacity:1}.btn.pulse{animation:tsPulse 1.4s 2}.qa-rb{padding:6px 2px}.qa-rbw{font-family:'Amiri Quran',Amiri,serif;font-size:23px;line-height:2.2;text-align:justify;margin-bottom:8px}.qa-rbw .tw.p{filter:blur(7px);opacity:.5}.qa-rbw .tw.rev{filter:none!important;opacity:1!important}.qa-rbw .tw.cur{outline:2px dashed var(--brand);outline-offset:3px;color:transparent;filter:none;opacity:1}.qa-rbw .tw.ok{color:#15803D}.qa-rbw .tw.fix{color:#B45309}.qa-rbw .tw.err{background:#DC2626;color:#fff}.qa-rbw .tw.unh{color:#15803D;text-decoration:underline dotted}.qa-rbmsg{font-size:13.5px;padding:8px 10px;border-radius:12px;background:var(--surface-2);text-align:center;line-height:1.7;margin-bottom:8px}.qa-rbmsg.bad{background:rgba(220,38,38,.1);color:#B91C1C}.qa-rbmsg.warn{background:rgba(245,158,11,.14);color:#92400E}.qa-rbmsg.good{color:#15803D;font-weight:700}.qa-rbb,.qa-self{display:flex;justify-content:center;align-items:center;gap:8px;flex-wrap:wrap}.qa-rbb[hidden],.qa-self[hidden]{display:none}.ts-mic.sm{width:54px;height:54px}.qa-chg{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}.qa-chc{display:flex;flex-direction:column;gap:3px;padding:14px;border-radius:16px;background:var(--surface);border:1px solid var(--line);color:var(--text)}.qa-chc span{font-size:24px}.qa-chc b{font-size:14.5px}.qa-chc small{color:var(--muted);font-size:12px;line-height:1.5}@media (min-width:760px){.qa-chg{grid-template-columns:repeat(4,1fr)}}.qa-prompt{margin-bottom:10px}.qa-prompt b{display:block;margin-top:8px}.qa-ctx,.qa-given{font-family:'Amiri Quran',Amiri,serif;font-size:22px;line-height:2.1}.qa-given{color:var(--brand)}.qa-opt{font-family:'Amiri Quran',Amiri,serif;font-size:19px;line-height:1.9}.qa-spot{line-height:2.6;text-align:justify}.qa-sw{font-family:'Amiri Quran',Amiri,serif;font-size:21px;padding:0 4px;border-radius:8px;border:1px dashed transparent;background:none;color:var(--text);cursor:pointer}.qa-sw:hover{border-color:var(--line-2)}.qa-sw.right{background:#DCFCE7}.qa-sw.wrong{background:#FEE2E2}.qa-mtop{display:flex;gap:8px;align-items:center;margin-bottom:8px}.qa-mtop select{flex:1}.qa-mc{background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:12px;margin-bottom:10px}.qa-mcols{display:grid;grid-template-columns:1fr;gap:8px}@media (min-width:760px){.qa-mcols{grid-template-columns:1fr 1fr}}.qa-mcols>div{padding:10px;border-radius:14px;background:linear-gradient(180deg,#FFFDF6,#FBF5E4);border:1px solid #EEDDA8;color:#1B1A16}.qa-mcols small{display:block;color:#7A5800;font-weight:700;margin-bottom:4px}.qa-mcols p{margin:0;font-family:'Amiri Quran',Amiri,serif;font-size:20px;line-height:2.1;text-align:justify}mark.qa-d{background:rgba(220,38,38,.16);color:#991B1B;border-radius:5px;padding:0 2px}.qa-exp{font-size:13px;line-height:1.8;margin:8px 0}.qa-conf{display:inline-block;font-size:12px;font-weight:700;color:#B45309;margin-bottom:6px}.qa-blank{display:inline-block;min-width:80px;border-bottom:2px dashed var(--brand);color:var(--brand)}.qa-mo{font-family:'Amiri Quran',Amiri,serif;font-size:19px}[data-theme=\"dark\"] .qa-mcols>div{background:linear-gradient(180deg,#1C1A12,#17150E);border-color:#5A4A1E;color:#EFE8D4}[data-theme=\"dark\"] .qa-mcols small{color:#E2C46A}.qa-sum{white-space:pre-wrap;font-family:inherit;font-size:14px;line-height:1.9;margin:0;background:var(--surface-2);padding:12px;border-radius:12px;max-height:340px;overflow:auto}.qa-hl{box-shadow:0 0 0 2px #E8C86E}.qa-tags{display:flex;flex-wrap:wrap;gap:6px}.qa-t{padding:4px 10px;border-radius:99px;background:var(--surface-2);font-size:13px}.qa-t.ok{background:#E8F5EF;color:#17483D}.qa-t.m{background:#EDE9FE;color:#5B21B6}.qa-t.s{background:#FEF3C7;color:#7A5800}.qa-nadd{display:flex;gap:8px;align-items:flex-end;margin-bottom:8px}.qa-nadd textarea{flex:1}.qa-ns{margin-bottom:8px}.qa-note{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:10px;margin-bottom:8px}.qa-nmeta{font-size:11.5px;color:var(--muted);margin-bottom:6px}.qa-split{display:flex;height:14px;border-radius:99px;overflow:hidden;background:var(--surface-3);margin:6px 0}.qa-split i{display:block}.qa-leg{display:flex;flex-wrap:wrap;gap:10px;font-size:12.5px;margin-bottom:6px}.qa-leg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-inline-end:4px}.qa-dash .sr-stats{margin-top:10px}.qa-dims{display:grid;gap:6px;margin:12px 0;text-align:start}.qa-dims div{display:flex;justify-content:space-between;gap:10px;padding:8px 12px;border-radius:12px;background:var(--surface-2);font-size:13.5px}.qa-dims span{color:var(--muted);text-align:end}.ts-note{margin:10px 0 0}.qa-riw{display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;margin-bottom:8px;font-size:13px}.qa-riw small{width:100%;text-align:center;color:var(--muted);font-size:11.5px}.qa-riw .chip[aria-pressed=\"true\"]{background:var(--brand);color:#fff}.qa-prog{height:22px;border-radius:99px;background:var(--surface-3);position:relative;overflow:hidden;margin-top:10px}.qa-prog i{display:block;height:100%;width:0;background:var(--brand);transition:width .2s}.qa-prog span{position:absolute;inset:0;display:grid;place-items:center;font-size:12px;font-weight:700}"; document.head.appendChild(s); })();
Object.assign(Q, {
  JUZ: [[1, 1], [2, 142], [2, 253], [3, 93], [4, 24], [4, 148], [5, 82], [6, 111], [7, 88], [8, 41], [9, 93], [11, 6], [12, 53], [15, 1], [17, 1], [18, 75], [21, 1], [23, 1], [25, 21], [27, 56], [29, 46], [33, 31], [36, 28], [39, 32], [41, 47], [46, 1], [51, 31], [58, 1], [67, 1], [78, 1]],
  /* الروايتان: النص والتلاوة. ترقيم الآيات في الاثنتين على العدّ الكوفي (6236) ليتطابق النص والصوت */
  MODES: [['ayah', 'آية بآية', 'Verset par verset'], ['all', 'المقطع كاملاً', 'Passage entier'], ['cum', 'تراكمي', 'Cumulatif']],
  UNITS: { ayah: ['آيات', 'versets'], page: ['صفحة', 'page'], rub: ['ربع حزب', 'quart de hizb'], surah: ['سورة كاملة', 'sourate entière'] },
  DAYS_AR: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
  /* جدول مراجعة القريب المقترح: بعد 1، 2، 3، 5، 7 أيام من الحفظ، ثم ينتقل إلى دورة البعيد الأسبوعية */
  off(s) { if (!this._off) { this._off = [0]; this.META.forEach((m, i) => this._off.push(this._off[i] + m.c)); } return this._off[s - 1]; },
  gnum(s, a) { return this.off(s) + a; },
  juzOf(s, a) { let j = 1; this.JUZ.forEach(([js, ja], i) => { if (s > js || (s === js && a >= ja)) j = i + 1; }); return j; },
  audioUrl(s, a) {
    const rw = this.riw(), list = this.RIWAYAT[rw].reciters, r = list.some(([k]) => k === this.load().plan?.reciter) ? this.load().plan.reciter : list[0][0];
    if (rw === 'warsh') return `https://everyayah.com/data/${r}/${String(s).padStart(3, '0')}${String(a).padStart(3, '0')}.mp3`;
    return `https://cdn.islamic.network/quran/audio/128/${r}/${this.gnum(s, a)}.mp3`;
  },
  /* حدود الصفحات (604، مصحف المدينة) وأرباع الأحزاب (240): تُحمَّل مرة من المصدر الرسمي وتُخزَّن */
  async ensureRefs() {
    if (this.refs) return this.refs;
    try { const c = JSON.parse(localStorage.getItem('pdzq:refs') || 'null'); if (c && c.page?.length === 604 && c.rub?.length === 240) return (this.refs = c); } catch (e) {}
    try {
      const d = (await (await fetch('https://api.alquran.cloud/v1/meta')).json()).data;
      const c = { page: d.pages.references.map((x) => [x.surah, x.ayah]), rub: d.hizbQuarters.references.map((x) => [x.surah, x.ayah]) };
      if (c.page.length === 604 && c.rub.length === 240) { this.refs = c; try { localStorage.setItem('pdzq:refs', JSON.stringify(c)); } catch (e) {} }
    } catch (e) { /* بلا اتصال: نرجع للحساب بالآيات */ }
    return this.refs;
  },
  pageOf(s, a) { return this.refs ? this.unitIdx(this.refs.page, s, a) + 1 : null; },
  unitLabel() { const p = this.load().plan || {}, u = p.unit || 'ayah', n = p.daily || 5; return u === 'ayah' ? `${this.ar(n)} ${tr('آيات', 'versets')}` : u === 'page' ? (n === 2 ? tr('صفحتان', '2 pages') : tr('صفحة', '1 page')) : u === 'rub' ? tr('ربع حزب', '¼ hizb') : tr('سورة كاملة', 'sourate entière'); },
  memorize(s, a1, a2) {
    const P = this.load(), d = dayKey();
    P.mem[s] = Math.max(P.mem[s] || 0, a2);
    P.log.push({ id: uid(), d, s, a1, a2, n: 0 });
    P.days[d] = true;
    if (P.cur && P.cur.s === s) P.cur.a = a2 + 1;
    this.normCur(); this.save();
  },
  /* سورة محفوظة من قبل: تدخل مباشرة في مراجعة البعيد */
  markKnown(s, on) {
    const P = this.load(), c = this.META[s - 1].c;
    if (on) { P.mem[s] = c; P.log = P.log.filter((x) => x.s !== s); P.log.push({ id: uid(), d: '2000-01-01', s, a1: 1, a2: c, pre: 1, n: this.STEPS.length }); }
    else { delete P.mem[s]; P.log = P.log.filter((x) => x.s !== s); }
    P.far = { i: 0, d: '', ids: [] }; this.normCur(); this.save();
  },
  upcoming() { const t = dayKey(), near = this.near(); return this.load().log.filter((x) => this.stage(x) < this.STEPS.length && !near.includes(x)).map((x) => ({ x, in: this.STEPS[this.stage(x)] - this.daysAgo(x.d) })).filter((y) => y.in > 0).sort((a, b) => a.in - b.in); },
  /* البعيد: كل المحفوظ الأقدم من 7 أيام يُقسَّم ليُراجَع كاملاً خلال 7 أيام تقريباً */
  rate(id, r) {
    const P = this.load(), x = P.log.find((y) => y.id === id); if (!x) return;
    if (r === 0) { this.markReviewed(id, true); x.iv = 7; }
    else if (this.stage(x) < this.STEPS.length) { if (r === 2) this.markReviewed(id); else { const t = dayKey(); (P.rev[t] = P.rev[t] || []).includes(id) || P.rev[t].push(id); x.nearDay = t; this.save(); } }
    else { this.markReviewed(id); const iv = x.iv || 7; x.iv = r === 2 ? Math.min(120, Math.round(iv * 1.8)) : Math.max(3, Math.round(iv / 2)); x.lr = dayKey(); this.save(); }
    QA.event(x.s, x.a1, x.a2, 'rev', r); if (!(QA.day().rev.includes(id))) QA.day().rev.push(id); QA.save();
  },
  markReviewed(id, again) {
    const P = this.load(), t = dayKey();
    Object.keys(P.rev).forEach((d) => { if (d < t) delete P.rev[d]; });
    const first = !(P.rev[t] = P.rev[t] || []).includes(id); if (first) P.rev[t].push(id);
    const x = P.log.find((y) => y.id === id);
    if (x && again) { x.n = 0; x.d = t; delete x.pre; } // أخطأت كثيراً: يعود لجدول القريب من جديد
    else if (x && first && this.stage(x) < this.STEPS.length) { x.n = this.stage(x) + 1; x.nearDay = t; }
    this.save();
  },
  rng: (x) => `${x.a1 === 1 && x.a2 === Q.META[x.s - 1].c ? 'كاملة' : `${Q.ar(x.a1)}${x.a2 > x.a1 ? '–' + Q.ar(x.a2) : ''}`}`,

  /* ---------- الواجهة ---------- */
  view() { return `<div id="qRoot"></div>`; },
  async mount(arg) {
    const root = $('#qRoot'); if (!root) return;
    this.stop(); onLeave(() => this.stop());
    const a = String(arg || '');
    if (['page', 'rub'].includes(this.load().plan?.unit) && !this.refs) { root.innerHTML = '<div class="en-loading"><span class="spin"></span></div>'; await this.ensureRefs(); if (!$('#qRoot')) return; }
    if (a === 'm' || a.startsWith('m.')) return this.mushaf(root, a);
    if (a === 'ch' || a.startsWith('ch.')) return QA.challenges(root, a.slice(3));
    if (a === 'mt' || a.startsWith('mt.')) return QA.mutash(root, a.slice(3));
    if (a === 'nb' || a.startsWith('nb.')) return QA.notebook(root, a.slice(3));
    if (a.startsWith('g.')) { const [, s, a1, a2] = a.split('.'); return QA.guided(root, +s, +a1, +a2 || +a1); }
    if (a === 'setup' || !this.load().plan) return this.setup(root);
    if (a === 'progress') return this.progress(root);
    if (a.startsWith('r.')) { const [, s, a1, a2, k, id] = a.split('.'); return this.reader(root, +s, +a1, +a2, k || 'n', id); }
    if (a.startsWith('t.')) { const [, s, a1, a2] = a.split('.'); return this.tasmee(root, +s, +a1, +a2 || +a1); }
    this.home(root);
  },
  setup(root) {
    const P = this.load(), p = Object.assign({ riwaya: 'hafs', dir: 'back', unit: 'ayah', daily: 5, reciter: '', reps: 3, newDays: [0, 1, 2, 3, 4] }, P.plan || {}), st = P.cur?.s || 114;
    let rw = p.riwaya;
    const recOpts = () => this.RIWAYAT[rw].reciters.map(([k, n]) => `<option value="${k}" ${p.reciter === k ? 'selected' : ''}>${n}</option>`).join('');
    const amounts = (u) => u === 'ayah' ? [3, 5, 7, 10, 15].map((n) => [n, `${this.ar(n)} ${tr('آيات', 'v.')}`]) : u === 'page' ? [[1, tr('صفحة', '1 page')], [2, tr('صفحتان', '2 pages')]] : [[1, u === 'rub' ? tr('ربع حزب', '¼ hizb') : tr('سورة', '1 sourate')]];
    const amtHtml = (u, cur) => amounts(u).map(([n, l], i) => `<button type="button" class="chip" data-v="${n}" aria-pressed="${amounts(u).some(([m]) => m === cur) ? cur === n : i === (u === 'ayah' ? 1 : 0)}">${l}</button>`).join('');
    root.innerHTML = `${pageHead('📖 ' + tr('حفظ القرآن الكريم', 'Mémoriser le Coran'), tr('خطة منظمة: حفظ جديد، ومراجعة مدروسة لا تترك شيئاً يُنسى', 'Un plan : du nouveau et une révision structurée'), P.plan ? '#/quran' : '#/home')}
      <article class="card pad rise q-method"><h3>${tr('الجدول المقترح (يمكنك تعديله)', 'Le programme conseillé (modifiable)')}</h3>
        <ol class="support-steps"><li><b>${tr('الحفظ الجديد', 'Nouveau')}</b>: ${tr('5 أيام في الأسبوع (الأحد ← الخميس)، بخطوات: استماع، قراءة نظراً، تسميع غيباً، ثم ربط بما قبله.', '5 jours par semaine (dim. → jeu.) : écoute, lecture, récitation, liaison.')}</li>
        <li><b>${tr('مراجعة القريب', 'Révision proche')}</b>: ${tr('كل مقطع جديد يُراجَع بعد ١ و٢ و٣ و٥ و٧ أيام من حفظه، لأن النسيان يكون أسرع في الأيام الأولى.', 'chaque passage est revu à J+1, 2, 3, 5 et 7 : l’oubli est plus rapide au début.')}</li>
        <li><b>${tr('مراجعة البعيد', 'Révision lointaine')}</b>: ${tr('بعد اليوم السابع يدخل المقطع دورة أسبوعية تمرّ على كل محفوظك القديم.', 'ensuite, un cycle hebdomadaire couvre tout l’ancien.')}</li>
        <li><b>${tr('يوما التثبيت (الجمعة والسبت)', 'Jours de consolidation (ven. & sam.)')}</b>: ${tr('لا حفظ جديد، ومقدار مضاعف من مراجعة البعيد.', 'pas de nouveau, révision lointaine doublée.')}</li></ol>
        <p class="muted sm">${tr('نصيحة: احفظ في وقت ثابت (بعد الفجر مثلاً)، وصلِّ بما حفظت، واقرأ على شيخ أو معلّم متقن ليصحّح لك التلاوة.', 'Conseil : un horaire fixe, réciter dans la prière, et faire vérifier sa récitation par un enseignant.')}</p></article>
      <form class="card pad rise" id="qSet" style="--i:1">
        <div class="field"><label>${tr('الرواية', 'Lecture (riwaya)')}</label><div class="chips" id="qRw">${Object.entries(this.RIWAYAT).map(([k, v]) => `<button type="button" class="chip" data-v="${k}" aria-pressed="${rw === k}">${lang() === 'ar' ? v.ar : v.fr}</button>`).join('')}</div>
          <span class="hint">${tr('النص والتلاوة يتبعان الرواية التي تختارها. نص ورش من مجمع الملك فهد لطباعة المصحف الشريف.', 'Le texte et la récitation suivent la lecture choisie. Texte Warsh : Complexe du Roi Fahd.')}</span></div>
        <div class="field"><label>${tr('القارئ', 'Récitateur')}</label><select class="input" name="r" id="qRec">${recOpts()}</select></div>
        <div class="field"><label>${tr('أبدأ (أو أكمل) من سورة', 'Commencer par la sourate')}</label><select class="input" name="s">${this.META.map((m, i) => `<option value="${i + 1}" ${i + 1 === st ? 'selected' : ''}>${this.ar(i + 1)}. ${m.n} (${this.ar(m.c)} ${tr('آية', 'v.')})</option>`).join('')}</select></div>
        <div class="field"><label>${tr('الاتجاه بعد إتمام السورة', 'Ensuite')}</label><div class="chips" id="qDir">
          <button type="button" class="chip" data-v="back" aria-pressed="${p.dir === 'back'}">${tr('نحو الأقصر (الناس ← البقرة)', 'Des courtes vers les longues')}</button>
          <button type="button" class="chip" data-v="fwd" aria-pressed="${p.dir === 'fwd'}">${tr('بترتيب المصحف (الفاتحة ← الناس)', 'Ordre du Mushaf')}</button></div></div>
        <div class="field"><label>${tr('وحدة الحفظ اليومي', 'Unité quotidienne')}</label><div class="chips" id="qUnit">${Object.entries(this.UNITS).map(([k, [a, f]]) => `<button type="button" class="chip" data-v="${k}" aria-pressed="${p.unit === k}">${lang() === 'ar' ? a : f}</button>`).join('')}</div></div>
        <div class="field"><label>${tr('المقدار', 'Quantité')}</label><div class="chips" id="qDaily">${amtHtml(p.unit, p.daily)}</div>
          <span class="hint" id="qUnitHint"></span></div>
        <div class="field"><label>${tr('أيام الحفظ الجديد', 'Jours de nouveau')}</label><div class="chips" id="qDays">${this.DAYS_AR.map((d, i) => `<button type="button" class="chip sm" data-d="${i}" aria-pressed="${p.newDays.includes(i)}">${lang() === 'ar' ? d : ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'][i]}</button>`).join('')}</div>
          <span class="hint">${tr('الأيام غير المحددة تصبح أيام تثبيت ومراجعة فقط.', 'Les autres jours : consolidation et révision.')}</span></div>
        <div class="field"><label>${tr('وقتي اليومي للقرآن', 'Mon temps quotidien')}</label><div class="chips" id="qMin">${[15, 30, 45, 60, 90].map((n) => `<button type="button" class="chip" data-v="${n}" aria-pressed="${(p.minutes || 30) === n}">${this.ar(n)} ${tr('دقيقة', 'min')}</button>`).join('')}</div>
          <span class="hint">${tr('تُبنى مراجعة اليوم على قدر وقتك؛ وإن انقطعت أياماً لا تتضاعف عليك المهام، بل تُرتَّب الأولويات.', 'La révision s’adapte à votre temps, sans surcharge après une absence.')}</span></div>
        <div class="field"><label>${tr('طريقة التكرار عند الاستماع', 'Mode de répétition')}</label><div class="chips" id="qMode">${this.MODES.map(([k, a, f]) => `<button type="button" class="chip" data-v="${k}" aria-pressed="${(p.repMode || 'ayah') === k}">${tr(a, f)}</button>`).join('')}</div>
          <span class="hint">${tr('آية بآية: تكرّر كل آية ثم تنتقل · المقطع كاملاً: تكرّر كل ما حدّدته · تراكمي: آية ثم تربطها بما قبلها (١، ٢، ١–٢، ٣، ١–٣…)', 'Verset par verset · Passage entier · Cumulatif (1, 2, 1–2, 3, 1–3…)')}</span></div>
        <div class="field"><label>${tr('عدد مرات التكرار', 'Nombre de répétitions')}</label><div class="chips" id="qReps">${[1, 3, 5, 7, 10].map((n) => `<button type="button" class="chip" data-v="${n}" aria-pressed="${p.reps === n}">${this.ar(n)}×</button>`).join('')}</div></div>
        <button class="btn btn-primary btn-block" type="submit">${ic('check', 18)} ${P.plan ? t('save') : tr('ابدأ الخطة', 'Commencer')}</button>
        <a class="q-sheikh m-entry" href="#/quran/m"><span>📖</span><div><b>${tr('تصفّح المصحف', 'Parcourir le Mushaf')}</b><small>${tr('صفحة، صفحتان، حزب، جزء أو سورة', 'Page, double page, hizb, juz…')}</small></div>${ic('chev', 18, 'class="flip"')}</a>
        <p class="hint" style="margin-top:10px">${tr('هل تحفظ سوراً من قبل؟ بعد البدء افتح «تقدّمي» واضغط على السورة لتضيفها إلى المراجعة.', 'Vous connaissez déjà des sourates ? Ajoutez-les dans « Progression ».')}</p>
      </form>`;
    const hint = () => { const u = root.querySelector('#qUnit [aria-pressed="true"]')?.dataset.v; root.querySelector('#qUnitHint').textContent = u === 'surah' ? tr('مناسب للسور القصيرة. للسور الطويلة (كالبقرة) اختر صفحة أو ربع حزب.', 'Idéal pour les courtes sourates ; pour les longues, choisissez page ou quart.') : u === 'page' || u === 'rub' ? tr('حسب تقسيم مصحف المدينة (604 صفحة، 240 ربعاً). لا يتجاوز المقطع نهاية السورة.', 'Selon le Mushaf de Médine (604 pages, 240 quarts), sans dépasser la sourate.') : tr('ابدأ بمقدار صغير تستطيع الالتزام به يومياً؛ الاستمرار أهم من الكثرة.', 'Mieux vaut peu mais chaque jour.'); };
    hint();
    const pick = (id) => root.querySelector(`#${id} [aria-pressed="true"]`)?.dataset.v;
    root.onclick = (e) => {
      const d = e.target.closest('#qDays [data-d]'); if (d) { d.setAttribute('aria-pressed', d.getAttribute('aria-pressed') !== 'true'); return; }
      const b = e.target.closest('.chips [data-v]'); if (!b) return;
      b.parentElement.querySelectorAll('[data-v]').forEach((x) => x.setAttribute('aria-pressed', x === b));
      if (b.closest('#qRw')) { rw = b.dataset.v; root.querySelector('#qRec').innerHTML = recOpts(); }
      if (b.closest('#qUnit')) { root.querySelector('#qDaily').innerHTML = amtHtml(b.dataset.v); hint(); }
    };
    root.onsubmit = async (e) => {
      e.preventDefault(); const f = new FormData(e.target), s = +f.get('s');
      const nd = [...root.querySelectorAll('#qDays [aria-pressed="true"]')].map((x) => +x.dataset.d);
      const prevRw = P.plan?.riwaya;
      P.plan = { riwaya: rw, reciter: String(f.get('r')), dir: pick('qDir') || 'back', unit: pick('qUnit') || 'ayah', daily: +(pick('qDaily') || 5), newDays: nd.length ? nd : [0, 1, 2, 3, 4], reps: +(pick('qReps') || 3), repMode: pick('qMode') || 'ayah', minutes: +(pick('qMin') || P.plan?.minutes || 30), echo: !!P.plan?.echo, at: P.plan?.at || Date.now() };
      if (prevRw && prevRw !== rw) UI.toast(tr('تغيّرت الرواية: سيُحمَّل النص الجديد عند فتح كل سورة.', 'Lecture changée : le nouveau texte sera chargé.'));
      P.cur = { s, a: (P.mem[s] || 0) + 1 }; this.normCur(); this.save();
      if (['page', 'rub'].includes(P.plan.unit)) await this.ensureRefs();
      UI.toast(tr('بارك الله فيك، الخطة جاهزة 🤍', 'Plan prêt 🤍'));
      if (location.hash === '#/quran') { root.onsubmit = null; root.onclick = null; this.home(root); scrollTo(0, 0); } else location.hash = '#/quran';
    };
  },
  item(x, kind) {
    const done = this.reviewed(x.id);
    return `<a class="q-item ${done ? 'done' : ''}" href="#/quran/r.${x.s}.${x.a1}.${x.a2}.${kind}.${x.id}"><span class="q-sn">${this.ar(x.s)}</span><div><b>${this.name(x.s)}</b><span>${tr('الآيات', 'v.')} ${this.rng(x)}</span></div>${done ? '<span class="good">✓</span>' : ic('chev', 18, 'class="flip"')}</a>`;
  },
  home(root) {
    const P = this.load(), c = this.chunk(), todayDone = !!P.days[dayKey()], nearAll = this.near(), near = QA.capNear(nearAll), far = this.far(), mc = this.memCount(), newDay = this.isNewDay(), up = this.upcoming().slice(0, 4);
    const pct = Math.round(1000 * mc / this.TOTAL) / 10;
    root.innerHTML = `${pageHead('📖 ' + tr('حفظ القرآن الكريم', 'Mémoriser le Coran'), tr('وِردك لليوم: حفظ ومراجعة', 'Votre programme du jour'), '#/home')}
      <section class="q-hero rise"><div><b class="num">${this.ar(mc)}</b><span>${tr('آية محفوظة', 'versets')}</span></div><div><b class="num">${this.ar(pct)}٪</b><span>${tr('من القرآن', 'du Coran')}</span></div><div><b class="num">🔥 ${this.ar(this.streak())}</b><span>${tr('أيام متتالية', 'jours')}</span></div></section>
      ${QA.board(nearAll, near, far)}
      <section class="q-card rise" style="--i:1"><div class="q-ch"><span class="q-tag new">${tr('١ · الحفظ الجديد', '1 · Nouveau')}</span><small class="muted">${this.unitLabel()} · ${lang() === 'ar' ? this.RIWAYAT[this.riw()].ar : this.RIWAYAT[this.riw()].fr}</small></div>
        ${!c ? `<p>${tr('ما شاء الله! أتممت حفظ الخطة كاملة. 🤍 واصل المراجعة.', 'Plan terminé ! Continuez la révision.')}</p>`
          : !newDay && !todayDone ? `<p>🌿 ${tr('اليوم يوم تثبيت: لا حفظ جديد، ركّز على المراجعة (مقدار البعيد مضاعف).', 'Jour de consolidation : pas de nouveau, révision doublée.')}</p><a class="btn btn-ghost btn-sm" href="#/quran/r.${c.s}.${c.a1}.${c.a2}.n">${tr('أريد أن أحفظ اليوم رغم ذلك', 'Mémoriser quand même')}</a>`
          : todayDone ? `<p class="good">✓ ${tr('أتممت حفظ اليوم. بارك الله فيك! غداً:', 'Fait pour aujourd’hui. Demain :')} <b>${this.name(c.s)}</b> ${this.ar(c.a1)}${c.a2 > c.a1 ? '–' + this.ar(c.a2) : ''}</p><a class="btn btn-ghost btn-sm" href="#/quran/r.${c.s}.${c.a1}.${c.a2}.n">${tr('أريد أن أحفظ أكثر اليوم', 'Continuer aujourd’hui')}</a>`
          : `<h2 class="q-big">${tr('سورة', 'Sourate')} ${this.name(c.s)}</h2><p class="muted">${tr('الآيات', 'Versets')} ${this.ar(c.a1)}${c.a2 > c.a1 ? ' – ' + this.ar(c.a2) : ''} · ${tr('الجزء', 'Juz')} ${this.ar(this.juzOf(c.s, c.a1))}</p><a class="btn btn-gold btn-block" href="#/quran/r.${c.s}.${c.a1}.${c.a2}.n">${ic('play', 17)} ${tr('ابدأ الحفظ', 'Commencer')}</a>`}
      </section>
      <section class="q-card rise" style="--i:2"><div class="q-ch"><span class="q-tag near">${tr('٢ · مراجعة القريب', '2 · Révision proche')}</span><small class="muted">${tr('بعد ١، ٢، ٣، ٥، ٧ أيام', 'J+1, 2, 3, 5, 7')}</small></div>
        ${near.length ? `<div class="q-list">${near.map((x) => this.item(x, 'v')).join('')}</div>` : `<p class="muted sm">${tr('لا مراجعة قريبة اليوم.', 'Pas de révision proche aujourd’hui.')}</p>`}
        ${up.length ? `<p class="muted sm q-up">${tr('القادم', 'À venir')}: ${up.map((y) => `${this.name(y.x.s)} ${this.ar(y.x.a1)}${y.x.a2 > y.x.a1 ? '–' + this.ar(y.x.a2) : ''} (${y.in === 1 ? tr('غداً', 'demain') : tr(`بعد ${this.ar(y.in)} أيام`, `dans ${y.in} j`)})`).join(' · ')}</p>` : ''}</section>
      <section class="q-card rise" style="--i:3"><div class="q-ch"><span class="q-tag far">${tr('٣ · مراجعة البعيد', '3 · Révision lointaine')}</span><small class="muted">${tr('فواصل تتكيّف مع إتقانك', 'intervalles adaptatifs')}</small></div>
        ${far.length ? `<div class="q-list">${far.map((x) => this.item(x, 'v')).join('')}</div>` : `<p class="muted sm">${tr('محفوظك الأقدم من أسبوع سيدخل هنا تلقائياً.', 'Vos acquis de plus d’une semaine apparaîtront ici.')}</p>`}</section>
      ${QA.tools()}
      <a class="q-sheikh m-entry rise" style="--i:4" href="#/sira"><span>🕌</span><div><b>${tr('السيرة النبوية الشريفة', 'La Sîra')}</b><small>${tr('33 درساً تفاعلياً · مراجعة متباعدة · تحدّي الراوي', '33 leçons · révision espacée · narration')}</small></div>${ic('chev', 18, 'class="flip"')}</a>
      <a class="q-sheikh m-entry rise" style="--i:4" href="#/quran/m"><span>📖</span><div><b>${tr('المصحف الشريف', 'Le Mushaf')}</b><small>${(() => { const v = this.vstate(), pg = this.pageOf(v.s, v.a); return localStorage.getItem('pdzq:view') ? tr(`أكمل من ${this.name(v.s)}${pg ? ' · صفحة ' + this.ar(pg) : ''}`, `Reprendre : ${this.name(v.s)}${pg ? ' · p. ' + pg : ''}`) : tr('تصفّح بالصفحة أو الصفحتين أو الحزب أو الجزء', 'Par page, double page, hizb, juz…'); })()}</small></div>${ic('chev', 18, 'class="flip"')}</a>
      <div class="row-btns rise" style="--i:4"><a class="btn btn-ghost" href="#/quran/progress">📊 ${tr('تقدّمي', 'Progression')}</a><a class="btn btn-ghost" href="#/quran/setup">⚙️ ${tr('تعديل الخطة', 'Modifier le plan')}</a></div>`;
  },
  progress(root) {
    const P = this.load(), mc = this.memCount();
    const juzDone = this.JUZ.map(([s, a], i) => { const [s2, a2] = this.JUZ[i + 1] || [115, 1]; let tot = 0, m = 0; for (let k = s; k <= Math.min(114, s2); k++) { const from = k === s ? a : 1, to = k === s2 ? a2 - 1 : this.META[k - 1].c; if (to < from) continue; tot += to - from + 1; m += Math.max(0, Math.min(to, P.mem[k] || 0) - from + 1); } return tot ? m / tot : 0; });
    root.innerHTML = `${pageHead('📊 ' + tr('تقدّمي في الحفظ', 'Ma progression'), tr('اضغط على أي سورة تحفظها من قبل لإضافتها إلى المراجعة', 'Touchez une sourate déjà connue pour l’ajouter'), '#/quran')}
      ${QA.dashboard()}
      <section class="q-hero rise"><div><b class="num">${this.ar(mc)}</b><span>${tr('آية', 'versets')}</span></div><div><b class="num">${this.ar(juzDone.filter((x) => x >= 1).length)}</b><span>${tr('جزء كامل', 'juz complets')}</span></div><div><b class="num">${this.ar(Object.keys(P.days).length)}</b><span>${tr('يوم حفظ', 'jours')}</span></div></section>
      <h3 class="q-h3">${tr('الأجزاء', 'Les juz')}</h3>
      <div class="q-juz rise">${juzDone.map((x, i) => `<div class="q-j" style="--p:${Math.round(x * 100)}%"><b>${this.ar(i + 1)}</b></div>`).join('')}</div>
      <h3 class="q-h3">${tr('السور', 'Les sourates')}</h3>
      <div class="q-grid rise">${this.META.map((m, i) => { const k = P.mem[i + 1] || 0, p = Math.round(100 * k / m.c); return `<button type="button" class="q-s ${p >= 100 ? 'full' : p ? 'part' : ''}" data-s="${i + 1}" style="--p:${p}%"><span class="num">${this.ar(i + 1)}</span><b>${m.n}</b><small>${p ? this.ar(p) + '٪' : this.ar(m.c) + ' ' + tr('آية', 'v.')}</small></button>`; }).join('')}</div>`;
    root.onclick = (e) => {
      const b = e.target.closest('[data-s]'); if (!b) return; const s = +b.dataset.s, full = (P.mem[s] || 0) >= this.META[s - 1].c;
      UI.modal({ title: `${tr('سورة', 'Sourate')} ${this.name(s)}`, body: `<p>${full ? tr('هذه السورة محفوظة. هل تريد إزالتها من محفوظك؟', 'Sourate mémorisée. La retirer ?') : tr('هل تحفظ هذه السورة كاملة من قبل؟ ستُضاف إلى مراجعة البعيد.', 'Vous la connaissez déjà ? Elle sera ajoutée à la révision.')}</p>`,
        actions: [{ label: tr('افتح السورة', 'Ouvrir'), cls: 'btn-ghost', onClick: () => { location.hash = `#/quran/r.${s}.1.${this.META[s - 1].c}.v`; } },
          { label: full ? tr('إزالة', 'Retirer') : tr('نعم، أحفظها', 'Oui, je la connais'), cls: full ? 'btn-ghost' : 'btn-primary', onClick: () => { this.markKnown(s, !full); this.progress(root); UI.toast(full ? tr('أُزيلت', 'Retirée') : tr('أُضيفت إلى المراجعة ✓', 'Ajoutée ✓')); } }] });
    };
  },

  /* ---------- القارئ: حفظ أو مراجعة ---------- */
  stop() { clearTimeout(this._t); if (this.audio) { this.audio.pause(); this.audio.src = ''; } this._q = null; $$('.q-ay.playing,.m-ay.playing').forEach((x) => x.classList.remove('playing')); const n = $('#qNow'); if (n) { n.textContent = ''; n.hidden = true; } },
  /* تسلسل التشغيل حسب طريقة التكرار */
  seq(list, reps, mode) {
    const out = [], A = (x) => this.ar(x[1]), R = (arr, lbl) => { for (let r = 1; r <= reps; r++) arr.forEach((x) => out.push({ x, lbl: `${lbl} · ${this.ar(r)}/${this.ar(reps)}` })); };
    if (mode === 'all') R(list, list.length > 1 ? `${tr('المقطع كاملاً', 'Passage')} ${A(list[0])}–${A(list[list.length - 1])}` : `${tr('آية', 'v.')} ${A(list[0])}`);
    else if (mode === 'cum') list.forEach((x, i) => { R([x], `${tr('آية', 'v.')} ${A(x)}`); if (i > 0) R(list.slice(0, i + 1), `${tr('ربط', 'Liaison')} ${A(list[0])}–${A(x)}`); });
    else list.forEach((x) => R([x], `${tr('آية', 'v.')} ${A(x)}`));
    return out;
  },
  play(list, reps, onEnd, o = {}) {
    this.stop(); const a = this.audio || (this.audio = new Audio()), seq = this.seq(list, Math.max(1, reps || 1), o.mode || 'ayah'); let i = 0; this._q = seq;
    const now = (t) => { const n = $('#qNow'); if (n) { n.textContent = t; n.hidden = !t; } };
    const step = () => {
      if (this._q !== seq) return;
      if (i >= seq.length) { now(''); $$('.q-ay.playing,.m-ay.playing').forEach((x) => x.classList.remove('playing')); onEnd?.(); return; }
      const { x: [s, ay], lbl } = seq[i]; $$('.q-ay').forEach((x) => x.classList.toggle('playing', +x.dataset.a === ay));
      $$('.m-ay').forEach((x) => { const on = +x.dataset.s === s && +x.dataset.a === ay; x.classList.toggle('playing', on); if (on) x.scrollIntoView({ block: 'center', behavior: 'smooth' }); });
      if (seq.length > 1) now('🔁 ' + lbl);
      const url = this.audioUrl(s, ay);
      QA.cached(url).then((blob) => { if (this._q !== seq) return; if (a._blob) { URL.revokeObjectURL(a._blob); a._blob = null; } a.src = blob || url; if (blob) a._blob = blob; a.playbackRate = QA.load().set.speed || 1; a.play().catch(() => { UI.toast(tr('تعذّر تشغيل التلاوة. تحقق من الاتصال أو نزّل الصوت للعمل دون إنترنت.', 'Lecture impossible. Vérifiez la connexion.'), 'error'); this.stop(); onEnd?.(); }); });
    };
    a.onended = () => {
      if (this._q !== seq) return;
      const go = () => { if (this._q !== seq) return; i++; step(); };
      // مهلة الترديد: صمت بطول الآية ليعيدها الحافظ بصوته
      if (o.echo && isFinite(a.duration) && a.duration > 0) { now('🗣 ' + tr('ردّد الآن بصوتك…', 'À vous de répéter…')); this._t = setTimeout(go, Math.min(a.duration * 1000 + 700, 40000)); }
      else if (o.gap) this._t = setTimeout(go, o.gap * 1000);
      else go();
    };
    step();
  },
  /* =====================================================================
     🎙 التسميع على الشيخ: يستمع لتلاوتك من الحفظ ويقارنها بنص المصحف كلمة بكلمة
     - يتقدّم مع النتائج المؤقتة فوراً (لا ينتظر نهاية الجملة) فيواكب سرعتك
     - إذا سبقته أو فات المتعرّف كلمات، يلحق بك ولا يحسبها خطأ (الوضع المرن),
     ===================================================================== */
  async tasmee(root, s, a1, a2) {
    const head = () => pageHead(`🎙 ${tr('التسميع', 'Récitation')} · ${this.name(s)}`, `${tr('الآيات', 'Versets')} ${this.ar(a1)}${a2 > a1 ? ' – ' + this.ar(a2) : ''} · ${lang() === 'ar' ? this.RIWAYAT[this.riw()].ar : this.RIWAYAT[this.riw()].fr}`, `#/quran`);
    root.innerHTML = `${head()}<div class="en-loading"><span class="spin"></span></div>`;
    let tx; try { tx = await this.text(s); } catch (e) { root.innerHTML = `${head()}<div class="card pad"><p>${tr('تعذّر تحميل نص السورة. تحتاج اتصالاً بالإنترنت أول مرة فقط.', 'Impossible de charger le texte.')}</p></div>`; return; }
    if (!$('#qRoot')) return;
    const E = []; for (let a = a1; a <= a2; a++) tx[a - 1].split(/\s+/).filter(Boolean).forEach((w, j, arr) => { const n = this.norm(w); if (n) E.push({ w, n, a, last: j === arr.length - 1 }); else if (E.length) E[E.length - 1].w += ' ' + w; });
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition, canAI = AI.hasKey() && !!window.MediaRecorder;
    const fresh = () => ({ pos: 0, marks: E.map(() => 0), tries: 0, miss: 0, errs: [], events: [] });
    let st = fresh(), view = st, rec = null, on = false, show = false, interim = '', mr = null, chunks = [], aiBusy = false, doneTxt = {}, lastPos = -1;
    let strict = localStorage.getItem('pdzq:strict') === '1';
    onLeave(() => { on = false; try { rec?.abort(); } catch (e) {} try { mr?.stop(); } catch (e) {} });
    const beep = () => { try { navigator.vibrate?.([120, 60, 120]); const C = this._ac || (this._ac = new (window.AudioContext || window.webkitAudioContext)()); const o = C.createOscillator(), g = C.createGain(); o.frequency.value = 330; g.gain.setValueAtTime(.18, C.currentTime); g.gain.exponentialRampToValueAtTime(.001, C.currentTime + .35); o.connect(g).connect(C.destination); o.start(); o.stop(C.currentTime + .36); } catch (e) {} };
    const msg = (t, cls = '') => { const m = root.querySelector('#tsMsg'); if (m) { m.className = 'ts-msg ' + cls; m.innerHTML = t; } };
    const CLS = ['p', 'ok', 'err', 'skip', 'fix', 'unh'];
    const words = () => { let html = ''; E.forEach((x, i) => { html += `<span class="tw p" data-i="${i}">${esc(x.w)}</span> `; if (x.last) html += `<span class="m-n">${this.ar(x.a)}</span> `; }); return html; };
    let spans = [];
    /* تحديث خفيف: نغيّر فقط الكلمات التي تبدّلت حالتها (سريع حتى في المقاطع الطويلة) */
    const paint = () => {
      const t = root.querySelector('#tsText'); if (!t) return;
      if (spans.length !== E.length) spans = [...t.querySelectorAll('.tw')];
      t.dataset.show = show ? 1 : 0;
      for (let i = 0; i < E.length; i++) { const c = 'tw ' + CLS[view.marks[i]] + (i === view.pos && on ? ' cur' : ''); if (spans[i].className !== c) spans[i].className = c; }
      if (view.pos !== lastPos) { lastPos = view.pos; spans[Math.min(view.pos, E.length - 1)]?.scrollIntoView({ block: 'nearest' }); const pr = root.querySelector('#tsProg'); if (pr) pr.style.setProperty('--p', Math.round(100 * view.pos / E.length) + '%'); }
      const h = root.querySelector('#tsHeard'); if (h) h.textContent = interim;
    };
    const draw = () => {
      spans = []; lastPos = -1;
      root.innerHTML = `${head()}
        <div class="ts-card card rise">
          <div class="ts-top"><div class="ts-prog" id="tsProg"><i></i></div>
            <button type="button" class="chip sm" data-ts="strict" aria-pressed="${strict}" title="${tr('المرن يتجاهل الكلمات التي لم يلتقطها الميكروفون', 'Souple : ignore les mots non captés')}">${strict ? tr('🎯 دقيق', '🎯 Strict') : tr('🌿 مرن', '🌿 Souple')}</button>
            <button type="button" class="chip sm" data-ts="show" aria-pressed="${show}">${show ? tr('👁 ظاهر', '👁 Visible') : tr('🙈 مخفي', '🙈 Masqué')}</button></div>
          <div class="ts-text m-paper" id="tsText" data-show="${show ? 1 : 0}">${words()}</div>
          <div class="ts-msg" id="tsMsg">${SR ? tr('اضغط على الميكروفون واقرأ من حفظك بسرعتك العادية. كل كلمة صحيحة تظهر بالأخضر.', 'Touchez le micro et récitez à votre rythme. Chaque mot juste apparaît en vert.') : canAI ? tr('متصفحك لا يدعم التعرّف المباشر — سنسجّل تلاوتك ثم يصحّحها الذكاء الاصطناعي.', 'Reconnaissance directe indisponible : enregistrement puis correction par l’IA.') : tr('متصفحك لا يدعم التعرّف على الصوت. استعمل Chrome أو Safari، أو أضف مفتاح Gemini في صاحبي.', 'Navigateur non compatible : utilisez Chrome/Safari ou ajoutez une clé Gemini.')}</div>
          <div class="ts-heard" id="tsHeard" dir="rtl"></div>
          <div class="ts-ctrl">
            <button type="button" class="btn btn-ghost btn-sm" data-ts="hint" ${on ? '' : 'disabled'}>💡 ${tr('افتح عليّ', 'Souffle-moi')}</button>
            <button type="button" class="ts-mic ${on ? 'on' : ''}" data-ts="mic" aria-label="${tr('ابدأ/أوقف', 'Démarrer/arrêter')}" ${!SR && !canAI ? 'disabled' : ''}>${aiBusy ? '<span class="spin"></span>' : ic('mic', 30)}</button>
            <button type="button" class="btn btn-ghost btn-sm" data-ts="reset">↺ ${tr('من البداية', 'Recommencer')}</button></div>
        </div>
        <p class="hint ts-note">ℹ️ ${tr('يقيس التسميع صحة تسلسل الكلمات فقط. التعرّف الصوتي قد يخطئ، فإن لم يتبيّن كلمةً طلب الإعادة بدل احتسابها خطأ. التجويد والمخارج لا يُحكم عليها هنا.', 'La récitation vérifie l’ordre des mots seulement ; le tajwid n’est pas évalué.')}</p>
        <p class="hint ts-tip">${strict ? tr('الوضع الدقيق: كل كلمة لم يسمعها يحسبها إسقاطاً. مناسب للتسميع الهادئ المتمهّل.', 'Mode strict : tout mot non entendu compte comme oubli.') : tr('الوضع المرن: إذا سبقتَ الميكروفون أو لم يلتقط كلمة، يلحق بك ولا يحسبها خطأ. ينبّهك فقط عند كلمة مختلفة فعلاً.', 'Mode souple : si vous allez plus vite que le micro, il vous suit sans compter d’erreur.')}</p>`;
      paint();
    };
    const finish = () => {
      on = false; try { rec?.stop(); } catch (e) {}
      const ok = view.marks.filter((m) => m === 1).length, unh = view.marks.filter((m) => m === 5).length, pct = Math.round(100 * (ok + unh) / E.length), errs = view.errs.filter((x, i, a) => a.findIndex((y) => y.i === x.i) === i);
      const P = this.load(); P.tasmee = P.tasmee || []; P.tasmee.unshift({ s, a1, a2, pct, e: errs.length, at: Date.now() }); P.tasmee = P.tasmee.slice(0, 60); this.save();
      try { const r = errs.length === 0 && unh <= Math.max(1, E.length * 0.15) ? 2 : errs.length <= 1 + Math.floor(E.length / 40) ? 1 : 0; QA.event(s, a1, a2, 'tas', r); if (r === 2 && a2 > a1) QA.event(s, a1, a2, 'link', 2); errs.forEach((x) => QA.ayErr(s, E[x.i].a)); QA.day().tas.push({ s, a1, a2, pct, e: errs.length }); QA.save(); } catch (er) {}
      if (pct >= 90 && errs.length <= 1) UI.confetti(.6);
      const grade = errs.length === 0 && pct >= 95 ? tr('ممتاز، حفظ متقن 🌟', 'Excellent 🌟') : errs.length <= 2 ? tr('جيد جداً، ثبّت مواضع الخطأ', 'Très bien') : errs.length <= 5 ? tr('جيد، يحتاج مراجعة', 'Bien, à revoir') : tr('يحتاج إعادة حفظ لهذا المقطع', 'À remémoriser');
      root.innerHTML = `${head()}
        <section class="card pad rise ts-res"><div class="ts-score" style="--p:${pct}%"><b class="num">${this.ar(pct)}٪</b></div><h2>${grade}</h2>
          <p class="muted">${tr(`${this.ar(ok)} كلمة صحيحة من ${this.ar(E.length)} · ${this.ar(errs.length)} موضع خطأ${unh ? ` · ${this.ar(unh)} لم تُسمع بوضوح` : ''}`, `${ok}/${E.length} mots justes · ${errs.length} erreur(s)${unh ? ` · ${unh} non captés` : ''}`)}</p></section>
        ${errs.length ? `<h3 class="q-h3">${tr('مواضع الخطأ', 'Erreurs')}</h3><div class="card list rise ts-errs">${errs.map((x) => { const e = E[x.i]; return `<div class="row"><span class="ri">${x.t === 'skip' ? '⤼' : x.t === 'swap' ? '⇄' : x.t === 'hint' ? '💡' : '✗'}</span><div class="rt"><b class="ts-w">${esc(e.w)}</b><span>${tr('آية', 'v.')} ${this.ar(e.a)} · ${x.t === 'skip' ? tr('أسقطتها', 'oublié') : x.t === 'swap' ? tr('قدّمت وأخّرت', 'inversion') : x.t === 'hint' ? tr('فُتح عليك', 'soufflé') : x.h ? tr('سُمعت', 'entendu') + ' «' + esc(x.h) + '»' : tr('خطأ', 'erreur')}</span></div><button type="button" class="icon-btn" data-ts="hear" data-a="${e.a}">🔊</button></div>`; }).join('')}</div>` : ''}
        <div class="qa-dims"><div><b>${tr('تسلسل الكلمات', 'Enchaînement')}</b><span class="num">${this.ar(pct)}٪</span></div><div><b>${tr('جودة التعرّف الصوتي', 'Qualité de reconnaissance')}</b><span class="num">${this.ar(Math.round(100 * (E.length - unh) / E.length))}٪</span></div><div><b>${tr('النطق والتجويد والمخارج', 'Prononciation et tajwid')}</b><span>${tr('لا يقيّمها التطبيق — اعرض تلاوتك على شيخ متقن', 'Non évalués — faites-vous écouter par un enseignant')}</span></div></div>
        ${unh ? `<p class="hint" style="margin-top:10px">${tr('الكلمات التي لم تُسمع بوضوح تظهر بخط منقّط في النص، ولا تُحسب أخطاء. إن أردت تدقيقها اختر الوضع «دقيق».', 'Les mots non captés sont soulignés en pointillé et ne comptent pas comme erreurs.')}</p>` : ''}
        <div class="row-btns q-end"><button type="button" class="btn btn-gold" data-ts="again">↺ ${tr('سمّع مرة أخرى', 'Recommencer')}</button><a class="btn btn-ghost" href="#/quran/r.${s}.${a1}.${a2}.v">${tr('راجع المقطع', 'Revoir le passage')}</a></div>`;
    };
    const say = (ev) => {
      if (!ev) return;
      if (ev.t === 'wrong') { beep(); msg(`⚠️ ${tr('توقّف! هناك خطأ — أعد قراءة الكلمة', 'Stop ! Erreur — relisez le mot')}`, 'bad'); }
      else if (ev.t === 'open') { beep(); msg(`💡 ${tr('الصواب:', 'Correct :')} <b class="ts-w">${esc(E[ev.i].w)}</b>`, 'bad'); }
      else if (ev.t === 'skip') { beep(); msg(`⤼ ${tr('أسقطت:', 'Oublié :')} <b class="ts-w">${esc(E[ev.i].w)}</b>`, 'warn'); }
      else if (ev.t === 'swap') { beep(); msg(`⇄ ${tr('قدّمت وأخّرت:', 'Inversion :')} <b class="ts-w">${esc(E[ev.i].w)}</b> ${tr('ثم', 'puis')} <b class="ts-w">${esc(E[ev.i + 1].w)}</b>`, 'bad'); }
      else if (ev.t === 'unsure') msg(`🔁 ${tr('لم أتبيّن هذه الكلمة جيداً — أعدها بوضوح (لن تُحسب خطأ)', 'Mot incertain — répétez clairement (pas une erreur)')}`, 'warn');
      else if (ev.t === 'unh') msg(`〰 ${tr('تجاوزنا كلمة لم يتبيّنها الميكروفون، ولم تُحسب خطأ', 'Mot non capté ignoré')}`, 'warn');
    };
    const toW = (t) => String(t).split(/\s+/).map((w) => this.norm(w)).filter(Boolean);
    const startSR = () => {
      rec = new SR(); rec.lang = 'ar-SA'; rec.continuous = true; rec.interimResults = true; rec.maxAlternatives = 1;
      rec.onstart = () => { doneTxt = {}; };
      rec.onresult = (ev) => {
        let fin = '', inter = '';
        for (let i = ev.resultIndex; i < ev.results.length; i++) {
          const r = ev.results[i];
          if (r.isFinal) {
            // بعض هواتف Android تعيد النتيجة النهائية في نفس الموضع: نعالج فقط الجزء الجديد
            const t = r[0].transcript.trim(), old = doneTxt[i];
            if (old !== t) { fin += ' ' + (old && t.startsWith(old) ? t.slice(old.length) : t); doneTxt[i] = t; }
          }
          else inter += ' ' + r[0].transcript;
        }
        interim = (fin + ' ' + inter).trim().split(/\s+/).slice(-8).join(' ');
        if (fin.trim()) {
          const ns = this.match(st, toW(fin), E, { strict }), ev2 = ns.events.pop();
          const moved = ns.pos > st.pos; st = ns; st.events = [];
          if (ev2) say(ev2); else if (moved) msg(`✓ ${tr('أحسنت، واصل', 'Bien, continuez')}`, 'good');
        }
        // النتائج المؤقتة: نتقدّم معك فوراً دون انتظار نهاية الجملة
        view = inter.trim() ? this.match(st, toW(inter), E, { strict, soft: true }) : st;
        paint();
        if (st.pos >= E.length || view.pos >= E.length) { if (view.pos > st.pos) st = view; setTimeout(finish, 400); }
      };
      rec.onerror = (e) => { if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { on = false; UI.toast(tr('اسمح باستعمال الميكروفون من إعدادات المتصفح', 'Autorisez le micro'), 'error'); draw(); } else if (e.error === 'network') { on = false; UI.toast(tr('التعرّف الصوتي يحتاج اتصالاً بالإنترنت', 'Connexion requise'), 'error'); draw(); } };
      // عند انقطاع الاستماع (يحدث في Android بعد كل جملة) نثبّت ما تقدّمتَ فيه ونعيد التشغيل فوراً
      rec.onend = () => { if (view.pos > st.pos) { st = { ...view, events: [] }; } if (on && st.pos < E.length) { try { rec.start(); } catch (e) { setTimeout(() => { try { on && rec.start(); } catch (e) {} }, 150); } } };
      try { rec.start(); } catch (e) {}
    };
    const startAI = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        chunks = []; mr = new MediaRecorder(stream); mr.ondataavailable = (e) => e.data.size && chunks.push(e.data);
        mr.onstop = async () => {
          stream.getTracks().forEach((t) => t.stop());
          const blob = new Blob(chunks, { type: mr.mimeType || 'audio/webm' }); if (blob.size < 2000) { draw(); return; }
          aiBusy = true; draw(); msg(tr('يستمع الشيخ الذكي لتلاوتك…', 'Analyse de votre récitation…'));
          try {
            const data = await new Promise((ok) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.readAsDataURL(blob); });
            const out = await AI.generate({ tool: 'sahbi', system: 'You are a precise Arabic speech-to-text engine for Quran recitation. Transcribe EXACTLY the words the reciter actually said, in Arabic script without diacritics, in order, including mistakes, repetitions and omissions. Do NOT correct to the Mushaf text. Output only the transcript.', messages: [{ role: 'user', text: 'Transcribe this recitation verbatim.', image: { mime: (blob.type || 'audio/webm').split(';')[0], data } }] });
            aiBusy = false; st = this.match(fresh(), toW(out), E, { strict: true }); view = st;
            for (let i = st.pos; i < E.length; i++) if (!st.marks[i]) { st.marks[i] = 3; st.errs.push({ i, t: 'skip' }); }
            finish();
          } catch (e) { aiBusy = false; draw(); if (e.kind !== 'douro') UI.toast(e.message || 'Error', 'error'); }
        };
        mr.start(); on = true; draw(); msg(`🔴 ${tr('جارٍ التسجيل… اقرأ المقطع كاملاً ثم اضغط الميكروفون للإنهاء', 'Enregistrement… récitez puis touchez le micro')}`);
      } catch (e) { UI.toast(tr('اسمح باستعمال الميكروفون', 'Autorisez le micro'), 'error'); }
    };
    root.onclick = (e) => {
      const b = e.target.closest('[data-ts]'); if (!b || b.disabled) return;
      switch (b.dataset.ts) {
        case 'mic':
          if (aiBusy) return;
          if (on) { on = false; if (mr && mr.state === 'recording') { mr.stop(); return; } if (view.pos > st.pos) st = { ...view, events: [] }; view = st; try { rec?.stop(); } catch (e) {} draw(); if (st.pos > 0) msg(tr('توقّف مؤقتاً — اضغط للمتابعة من حيث وقفت', 'En pause — touchez pour reprendre')); return; }
          if (SR) { on = true; draw(); startSR(); msg(`🎧 ${tr('أستمع إليك… ابدأ القراءة', 'Je vous écoute…')}`); } else startAI();
          break;
        case 'strict': strict = !strict; try { localStorage.setItem('pdzq:strict', strict ? '1' : '0'); } catch (e) {} b.setAttribute('aria-pressed', strict); b.textContent = strict ? tr('🎯 دقيق', '🎯 Strict') : tr('🌿 مرن', '🌿 Souple'); { const tip = root.querySelector('.ts-tip'); if (tip) tip.textContent = strict ? tr('الوضع الدقيق: كل كلمة لم يسمعها يحسبها إسقاطاً. مناسب للتسميع الهادئ المتمهّل.', 'Mode strict : tout mot non entendu compte comme oubli.') : tr('الوضع المرن: إذا سبقتَ الميكروفون أو لم يلتقط كلمة، يلحق بك ولا يحسبها خطأ. ينبّهك فقط عند كلمة مختلفة فعلاً.', 'Mode souple : il vous suit sans compter d’erreur.'); } break;
        case 'show': show = !show; b.setAttribute('aria-pressed', show); b.textContent = show ? tr('👁 ظاهر', '👁 Visible') : tr('🙈 مخفي', '🙈 Masqué'); paint(); break;
        case 'hint': { if (view.pos > st.pos) st = { ...view, events: [] }; if (st.pos < E.length) {
          // تلميح تدريجي: أول الكلمة أولاً، ثم الكلمة كاملة إن احتجت
          if (st.hintAt !== st.pos) { st.hintAt = st.pos; msg(`💡 ${tr('تبدأ بـ', 'Commence par')} «<b class="ts-w">${esc([...E[st.pos].w.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')].slice(0, 2).join(''))}</b>…»`, 'warn'); break; }
          st.marks[st.pos] = 2; st.errs.push({ i: st.pos, t: 'hint' }); msg(`💡 <b class="ts-w">${esc(E[st.pos].w)}</b>`, 'warn'); st.pos++; st.tries = 0; st.miss = 0; view = st; paint(); if (st.pos >= E.length) finish(); } break; }
        case 'reset': on = false; try { rec?.abort(); } catch (e) {} st = view = fresh(); interim = ''; draw(); break;
        case 'again': st = view = fresh(); interim = ''; draw(); break;
        case 'hear': this.play([[s, +b.dataset.a]], 1); break;
      }
    };
    draw();
  },
  /* =====================================================================
     📖 المصحف: تصفّح بإطار يحاكي صفحات المصحف، مع اختيار طريقة العرض
     صفحة · صفحتان · ربع حزب · حزب · جزء · سورة — ويحفظ آخر موضع قراءة,
     ===================================================================== */
  VIEWS: [['page', 'صفحة', 'Page'], ['spread', 'صفحتان', '2 pages'], ['rub', 'ربع حزب', 'Quart'], ['hizb', 'حزب', 'Hizb'], ['juz', 'جزء', 'Juz'], ['surah', 'سورة', 'Sourate']],
  vstate() { try { return Object.assign({ mode: 'page', s: 1, a: 1, size: 0 }, JSON.parse(localStorage.getItem('pdzq:view') || '{}')); } catch (e) { return { mode: 'page', s: 1, a: 1, size: 0 }; } },
  vsave(v) { try { localStorage.setItem('pdzq:view', JSON.stringify(v)); } catch (e) {} },
  prevAy(s, a) { return a > 1 ? [s, a - 1] : s > 1 ? [s - 1, this.META[s - 2].c] : [1, 1]; },
  unitList(mode) {
    const R = this.refs;
    if (mode === 'page' || mode === 'spread') return R?.page || null;
    if (mode === 'rub') return R?.rub || null;
    if (mode === 'hizb') return R ? R.rub.filter((_, i) => i % 4 === 0) : null;
    if (mode === 'juz') return this.JUZ;
    return this.META.map((_, i) => [i + 1, 1]);
  },
  vIndex(mode, s, a) { const L = this.unitList(mode); let i = this.unitIdx(L, s, a); if (mode === 'spread') i -= i % 2; return i; },
  vRange(mode, i) {
    const L = this.unitList(mode), st = L[i], nx = L[i + (mode === 'spread' ? 2 : 1)];
    const end = nx ? this.prevAy(nx[0], nx[1]) : [114, 6];
    return { s1: st[0], a1: st[1], s2: end[0], a2: end[1] };
  },
  vLabel(mode, i) {
    const A = (n) => this.ar(n);
    switch (mode) {
      case 'page': return `${tr('صفحة', 'Page')} ${A(i + 1)}`;
      case 'spread': return `${tr('الصفحتان', 'Pages')} ${A(i + 1)}–${A(Math.min(604, i + 2))}`;
      case 'rub': return `${tr('الحزب', 'Hizb')} ${A(Math.floor(i / 4) + 1)} · ${[tr('بدايته', 'début'), tr('الربع', '¼'), tr('النصف', '½'), tr('ثلاثة أرباع', '¾')][i % 4]}`;
      case 'hizb': return `${tr('الحزب', 'Hizb')} ${A(i + 1)}`;
      case 'juz': return `${tr('الجزء', 'Juz')} ${A(i + 1)}`;
      default: return `${tr('سورة', 'Sourate')} ${this.name(i + 1)}`;
    }
  },
  async mushaf(root, arg) {
    const v = this.vstate(), parts = String(arg || '').split('.');
    if (parts[1]) { v.s = Math.min(114, Math.max(1, +parts[1] || 1)); v.a = Math.max(1, +parts[2] || 1); }
    root.innerHTML = `<div class="en-loading"><span class="spin"></span></div>`;
    await this.ensureRefs(); if (!$('#qRoot')) return;
    if (!this.unitList(v.mode)) { v.mode = 'surah'; UI.toast(tr('عرض الصفحات يحتاج اتصالاً بالإنترنت أول مرة. نعرض بالسورة الآن.', 'Connexion requise une fois pour les pages.')); }
    const rubSet = new Set((this.refs?.rub || []).map(([s, a]) => s + ':' + a));
    let busy = false, sel = null;
    const total = () => this.unitList(v.mode).length, step = () => (v.mode === 'spread' ? 2 : 1);
    const go = (d) => {
      let i = this.vIndex(v.mode, v.s, v.a) + d * step();
      if (i < 0 || i >= total()) return;
      const st = this.unitList(v.mode)[i]; v.s = st[0]; v.a = st[1]; this.vsave(v); this.stop(); render(d);
    };
    const pageHtml = (pg, ays) => {
      const [s0, a0] = ays[0];
      return `<article class="m-page" data-p="${pg}">
        <header class="m-ph"><span>${this.name(s0)}</span><span>${tr('الجزء', 'Juz')} ${this.ar(this.juzOf(s0, a0))}</span></header>
        <div class="mp-body">${ays.map(([s, a, t]) => `${a === 1 ? `<div class="m-sh"><span>${tr('سورة', 'Sourate')} ${this.name(s)}</span><small>${this.ar(this.META[s - 1].c)} ${tr('آية', 'v.')} · ${this.META[s - 1].t === 'm' ? tr('مكية', 'mecquoise') : tr('مدنية', 'médinoise')}</small></div>${s !== 1 && s !== 9 ? `<div class="m-bas">${this.BASMALA}</div>` : ''}` : ''}${rubSet.has(s + ':' + a) && !(s === 1 && a === 1) ? '<span class="m-rub" title="ربع الحزب">۞</span> ' : ''}<span class="m-ay" data-s="${s}" data-a="${a}">${esc(t)}</span><span class="m-n">${this.ar(a)}</span> `).join('')}</div>
        ${pg ? `<footer class="m-pf"><span class="num">${this.ar(pg)}</span></footer>` : ''}
      </article>`;
    };
    const render = async (dir = 0) => {
      if (busy) return; busy = true;
      const i = this.vIndex(v.mode, v.s, v.a), r = this.vRange(v.mode, i);
      const surahs = []; for (let s = r.s1; s <= r.s2; s++) surahs.push(s);
      const bar = root.querySelector('.m-stage'); if (bar) bar.classList.add('loading');
      let texts; try { texts = await Promise.all(surahs.map((s) => this.text(s))); } catch (e) { busy = false; root.innerHTML = `${pageHead('📖 ' + tr('المصحف', 'Le Mushaf'), '', '#/quran')}<div class="card pad"><p>${tr('تعذّر تحميل النص. تحتاج اتصالاً بالإنترنت أول مرة فقط لكل سورة.', 'Impossible de charger le texte (connexion requise la première fois).')}</p><button type="button" class="btn btn-primary" id="mRetry">${tr('أعد المحاولة', 'Réessayer')}</button></div>`; root.querySelector('#mRetry').onclick = () => render(); return; }
      if (!$('#qRoot')) { busy = false; return; }
      const ays = []; surahs.forEach((s, k) => { const from = s === r.s1 ? r.a1 : 1, to = s === r.s2 ? r.a2 : this.META[s - 1].c; for (let a = from; a <= to; a++) ays.push([s, a, texts[k][a - 1]]); });
      const pages = []; ays.forEach((x) => { const pg = this.pageOf(x[0], x[1]) || 0; let c = pages[pages.length - 1]; if (!c || c.p !== pg) { c = { p: pg, ays: [] }; pages.push(c); } c.ays.push(x); });
      const n = total(), idx = i;
      root.innerHTML = `${pageHead('📖 ' + tr('المصحف الشريف', 'Le Noble Coran'), `${lang() === 'ar' ? this.RIWAYAT[this.riw()].ar : this.RIWAYAT[this.riw()].fr}`, '#/quran')}
        <div class="qa-riw rise">${this.load().plan ? `<span>📖 ${tr('رواية', 'Lecture')} ${this.RIWAYAT[this.riw()][lang() === 'ar' ? 'ar' : 'fr']}</span>` : Object.entries(this.RIWAYAT).map(([k, v]) => `<button type="button" class="chip sm" data-riw="${k}" aria-pressed="${this.riw() === k}">${v[lang() === 'ar' ? 'ar' : 'fr']}</button>`).join('')}${this.riw() === 'warsh' ? `<small>${tr('نص ورش وتلاوته متطابقان؛ أرقام الصفحات والأحزاب تقريبية (مأخوذة من مصحف المدينة برواية حفص).', 'Pagination approximative (Mushaf de Médine, Hafs).')}</small>` : ''}</div>
        <div class="m-modes rise" role="tablist">${this.VIEWS.filter(([k]) => this.unitList(k)).map(([k, a, f]) => `<button type="button" class="chip sm" data-mv="${k}" aria-pressed="${v.mode === k}">${tr(a, f)}</button>`).join('')}</div>
        <div class="m-nav rise">
          <button type="button" class="icon-btn" data-m="prev" ${idx <= 0 ? 'disabled' : ''} aria-label="${tr('السابق', 'Précédent')}">${ic('chev', 22, lang() === 'ar' ? '' : 'class="flip"')}</button>
          <button type="button" class="m-where" data-m="jump"><b>${this.vLabel(v.mode, idx)}</b><small>${this.name(r.s1)}${r.s2 !== r.s1 ? ' – ' + this.name(r.s2) : ''} · ${tr('الجزء', 'Juz')} ${this.ar(this.juzOf(r.s1, r.a1))}</small></button>
          <button type="button" class="icon-btn" data-m="next" ${idx + step() >= n ? 'disabled' : ''} aria-label="${tr('التالي', 'Suivant')}">${ic('chev', 22, lang() === 'ar' ? 'class="flip"' : '')}</button>
        </div>
        <div class="m-tools rise"><button type="button" class="chip sm" data-m="play">▶ ${tr('استمع', 'Écouter')}</button><button type="button" class="chip sm" data-m="stopa">■</button><button type="button" class="chip sm" data-m="smaller">A−</button><button type="button" class="chip sm" data-m="bigger">A+</button>
          ${r.s1 === r.s2 ? `<a class="chip sm" href="#/quran/t.${r.s1}.${r.a1}.${r.a2}">🎙 ${tr('سمّع هذا', 'Réciter')}</a>` : ''}</div>
        <div class="q-now" id="qNow" hidden></div>
        <div class="m-stage ${v.mode === 'spread' ? 'spread' : ''} ${dir > 0 ? 'in-next' : dir < 0 ? 'in-prev' : ''}" style="--mfs:${[1, 1.12, 1.25, 1.4, .9][v.size] || 1}">${pages.map((x) => pageHtml(x.p, x.ays)).join('')}</div>
        <div class="m-bottom"><button type="button" class="btn btn-ghost btn-sm" data-m="prev" ${idx <= 0 ? 'disabled' : ''}>${tr('→ السابق', '← Précédent')}</button><span class="muted num">${this.ar(idx + 1)} / ${this.ar(n)}</span><button type="button" class="btn btn-ghost btn-sm" data-m="next" ${idx + step() >= n ? 'disabled' : ''}>${tr('التالي ←', 'Suivant →')}</button></div>
        <div class="m-sel" id="mSel" hidden></div>`;
      if (dir) window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
      busy = false;
    };
    const jump = () => {
      const close = UI.modal({
        title: tr('اذهب إلى', 'Aller à'),
        body: `<div class="field"><label>${tr('السورة', 'Sourate')}</label><select class="input" id="mjS">${this.META.map((m, i) => `<option value="${i + 1}" ${i + 1 === v.s ? 'selected' : ''}>${this.ar(i + 1)}. ${m.n}</option>`).join('')}</select></div>
          ${this.refs ? `<div class="field"><label>${tr('رقم الصفحة (١–٦٠٤)', 'Page (1–604)')}</label><input class="input num" id="mjP" type="number" min="1" max="604" inputmode="numeric" placeholder="${this.pageOf(v.s, v.a) || ''}"></div>` : ''}
          <div class="field"><label>${tr('الجزء', 'Juz')}</label><select class="input" id="mjJ"><option value="">—</option>${this.JUZ.map((_, i) => `<option value="${i}">${tr('الجزء', 'Juz')} ${this.ar(i + 1)}</option>`).join('')}</select></div>`,
        actions: [{ label: tr('اذهب', 'Aller'), cls: 'btn-primary', onClick: () => {
          const p = +($('#mjP')?.value || 0), j = $('#mjJ').value, s = +$('#mjS').value;
          if (p >= 1 && p <= 604 && this.refs) [v.s, v.a] = this.refs.page[p - 1];
          else if (j !== '') [v.s, v.a] = this.JUZ[+j];
          else { v.s = s; v.a = 1; }
          this.vsave(v); render();
        } }]
      });
    };
    const showSel = (el) => {
      const s = +el.dataset.s, a = +el.dataset.a, box = root.querySelector('#mSel');
      $$('.m-ay.sel', root).forEach((x) => x.classList.remove('sel')); el.classList.add('sel'); sel = [s, a];
      v.s = s; v.a = a; this.vsave(v); // آخر موضع قراءة
      box.hidden = false;
      box.innerHTML = `<b>${this.name(s)} · ${tr('آية', 'v.')} ${this.ar(a)}</b><div><button type="button" class="chip sm" data-m="one">▶ ${tr('استمع', 'Écouter')}</button><button type="button" class="chip sm" data-m="from">⏩ ${tr('من هنا', 'Depuis ici')}</button><a class="chip sm" href="#/quran/t.${s}.${a}.${Math.min(this.META[s - 1].c, a + 9)}">🎙 ${tr('سمّع', 'Réciter')}</a><button type="button" class="icon-btn" data-m="x">✕</button></div>`;
    };
    root.onclick = (e) => {
      const rb = e.target.closest('[data-riw]'); if (rb) { try { localStorage.setItem('pdzq:riw', rb.dataset.riw); } catch (er) {} this.stop(); render(); return; }
      const mv = e.target.closest('[data-mv]');
      if (mv) { v.mode = mv.dataset.mv; this.vsave(v); this.stop(); render(); return; }
      const ay = e.target.closest('.m-ay'); if (ay) { showSel(ay); return; }
      const b = e.target.closest('[data-m]'); if (!b || b.disabled) return;
      const cur = () => { const i = this.vIndex(v.mode, v.s, v.a), r = this.vRange(v.mode, i), out = []; for (let s = r.s1; s <= r.s2; s++) { const f = s === r.s1 ? r.a1 : 1, t = s === r.s2 ? r.a2 : this.META[s - 1].c; for (let a = f; a <= t; a++) out.push([s, a]); } return out; };
      switch (b.dataset.m) {
        case 'prev': go(-1); break;
        case 'next': go(1); break;
        case 'jump': jump(); break;
        case 'play': this.play(cur(), 1); break;
        case 'stopa': this.stop(); break;
        case 'bigger': case 'smaller': { const order = [4, 0, 1, 2, 3], k = order.indexOf(v.size || 0); v.size = order[Math.max(0, Math.min(4, k + (b.dataset.m === 'bigger' ? 1 : -1)))]; this.vsave(v); root.querySelector('.m-stage').style.setProperty('--mfs', [1, 1.12, 1.25, 1.4, .9][v.size]); break; }
        case 'one': if (sel) this.play([sel], 1); break;
        case 'from': if (sel) { const all = cur(), k = all.findIndex(([s, a]) => s === sel[0] && a === sel[1]); this.play(all.slice(Math.max(0, k)), 1); } break;
        case 'x': root.querySelector('#mSel').hidden = true; $$('.m-ay.sel', root).forEach((x) => x.classList.remove('sel')); break;
      }
    };
    // سحب الصفحة بالإصبع: إلى اليمين = الصفحة التالية (كتقليب المصحف)
    let tx0 = null, ty0 = 0;
    root.ontouchstart = (e) => { if (e.target.closest('.m-stage')) { tx0 = e.touches[0].clientX; ty0 = e.touches[0].clientY; } };
    root.ontouchend = (e) => { if (tx0 === null) return; const dx = e.changedTouches[0].clientX - tx0, dy = e.changedTouches[0].clientY - ty0; tx0 = null; if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) go(dx > 0 === (lang() === 'ar') ? 1 : -1); };
    const onKey = (e) => { if (!$('.m-stage') || e.target.matches('input,select,textarea')) return; if (e.key === 'ArrowLeft') go(lang() === 'ar' ? 1 : -1); if (e.key === 'ArrowRight') go(lang() === 'ar' ? -1 : 1); };
    document.addEventListener('keydown', onKey); onLeave(() => document.removeEventListener('keydown', onKey));
    this.vsave(v);
    render();
  },
  async reader(root, s, a1, a2, kind, id) {
    const P = this.load(), isNew = kind === 'n';
    root.innerHTML = `${pageHead(`${tr('سورة', 'Sourate')} ${this.name(s)}`, `${tr('الآيات', 'Versets')} ${this.ar(a1)}${a2 > a1 ? ' – ' + this.ar(a2) : ''}`, '#/quran')}<div class="en-loading"><span class="spin"></span></div>`;
    await this.ensureRefs();
    let tx; try { tx = await this.text(s); } catch (e) { root.querySelector('.en-loading').outerHTML = `<div class="card pad"><p>${tr('تعذّر تحميل نص السورة. تحتاج اتصالاً بالإنترنت أول مرة فقط.', 'Impossible de charger le texte (connexion requise la première fois).')}</p></div>`; return; }
    if (!$('#qRoot')) return;
    let hide = isNew ? 0 : 2, reps = P.plan?.reps || 3, mode = P.plan?.repMode || 'ayah', echo = !!P.plan?.echo; // 0 ظاهر · 1 أول كلمة · 2 مخفي
    const keep = () => { if (P.plan) { P.plan.reps = reps; P.plan.repMode = mode; P.plan.echo = echo; this.save(); } };
    const opt = () => ({ mode, echo });
    const steps = [[tr('استمع', 'Écouter'), 3], [tr('اقرأ نظراً', 'Lire'), 5], [tr('سمّع غيباً', 'Réciter'), 3], [tr('اربط بما قبلها', 'Relier'), 1]];
    const cnt = [0, 0, 0, 0];
    const ayahs = []; for (let k = a1; k <= a2; k++) ayahs.push(k);
    const prev = isNew && a1 > 1 ? a1 - 1 : null;
    const draw = () => {
      const pg = this.pageOf(s, a1), pg2 = this.pageOf(s, a2);
      root.innerHTML = `${pageHead(`${tr('سورة', 'Sourate')} ${this.name(s)}`, `${tr('الآيات', 'Versets')} ${this.ar(a1)}${a2 > a1 ? ' – ' + this.ar(a2) : ''}${pg ? ` · ${tr('صفحة', 'p.')} ${this.ar(pg)}${pg2 > pg ? '–' + this.ar(pg2) : ''}` : ''} · ${lang() === 'ar' ? this.RIWAYAT[this.riw()].ar : this.RIWAYAT[this.riw()].fr} · ${isNew ? tr('حفظ جديد', 'nouveau') : tr('مراجعة', 'révision')}`, '#/quran')}
        ${isNew ? `<div class="q-steps rise">${steps.map(([l, n], i) => `<button type="button" class="q-step ${cnt[i] >= n ? 'ok' : ''}" data-st="${i}"><span>${this.ar(i + 1)}</span><b>${l}</b><small class="num">${this.ar(cnt[i])}/${this.ar(n)}</small></button>`).join('')}</div>
          <p class="hint">${tr('اضغط على الخطوة بعد كل مرة تنجزها. في خطوة «سمّع غيباً» استعمل زر الإخفاء.', 'Touchez une étape à chaque répétition. Pour « Réciter », masquez le texte.')}</p>` : `<p class="hint">${tr('النص مخفي: سمّع من حفظك، واضغط على أي آية لتكشفها وتتأكد.', 'Texte masqué : récitez, puis touchez un verset pour vérifier.')}</p>`}
        <div class="q-tools rise"><button type="button" class="btn btn-primary btn-sm" data-q="play">${ic('play', 16)} ${tr('استمع للمقطع', 'Écouter')}</button><button type="button" class="btn btn-ghost btn-sm" data-q="stop">■</button>
          <button type="button" class="chip sm" data-q="mode">🔁 ${tr(...this.MODES.find((m) => m[0] === mode).slice(1))}</button>
          <button type="button" class="chip sm" data-q="reps">${this.ar(reps)}×</button>
          <button type="button" class="chip sm" data-q="echo" aria-pressed="${echo}">🗣 ${tr('مهلة للترديد', 'Pause pour répéter')}</button>
          <button type="button" class="chip sm" data-q="hide">${[tr('👁 ظاهر', '👁 Visible'), tr('◐ أول كلمة', '◐ 1er mot'), tr('🙈 مخفي', '🙈 Masqué')][hide]}</button></div>
        <div class="q-now" id="qNow" hidden></div>
        ${isNew ? `<a class="q-sheikh qa-gentry rise" href="#/quran/g.${s}.${a1}.${a2}"><span>🧭</span><div><b>${tr('جلسة حفظ موجّهة (موصى بها)', 'Séance guidée (recommandée)')}</b><small>${tr('استمع ← ردّد مع القارئ ← وحدك ← إخفاء ← استحضار ← ربط', 'Écouter → répéter → masquer → rappeler → enchaîner')}</small></div>${ic('chev', 18, 'class="flip"')}</a>` : ''}
        <a class="m-open" href="#/quran/m.${s}.${a1}">📖 ${tr('اعرضها في المصحف', 'Voir dans le Mushaf')}</a>
        <a class="q-sheikh rise" href="#/quran/t.${s}.${a1}.${a2}"><span>🎙</span><div><b>${tr('سمّع على الشيخ', 'Réciter au cheikh')}</b><small>${tr('اقرأ بصوتك من حفظك، وينبّهك عند كل خطأ', 'Récitez de mémoire, il vous signale chaque erreur')}</small></div>${ic('chev', 18, 'class="flip"')}</a>
        ${s !== 1 && s !== 9 && a1 === 1 ? `<div class="q-basmala">${this.BASMALA}</div>` : ''}
        <div class="q-text m-paper" data-hide="${hide}">
          ${prev ? `<p class="q-ay prev" data-a="${prev}"><span class="q-w">${esc(tx[prev - 1])}</span> <span class="m-n">${this.ar(prev)}</span></p>` : ''}
          ${ayahs.map((k) => { const w = tx[k - 1].split(/\s+/); return `<p class="q-ay" data-a="${k}"><span class="q-first">${esc(w[0])}</span><span class="q-w"> ${esc(w.slice(1).join(' '))}</span> <span class="m-n">${this.ar(k)}</span></p>`; }).join('')}
        </div>
        <div class="row-btns q-end">${isNew ? `<button type="button" class="btn btn-gold" data-q="done">✓ ${tr('حفظتُها بإذن الله', 'Mémorisé')}</button>` : `<p class="hint qa-rateq">${tr('كيف كانت مراجعتك؟ (يتكيّف موعد المراجعة القادمة مع جوابك)', 'Comment s’est passée la révision ?')}</p><button type="button" class="btn btn-gold" data-q="rev">✓ ${tr('متقنة', 'Parfaite')}</button><button type="button" class="btn btn-ghost" data-q="weak">〰 ${tr('بأخطاء يسيرة', 'Quelques erreurs')}</button><button type="button" class="btn btn-ghost" data-q="again">✗ ${tr('نسيت كثيراً', 'Beaucoup oublié')}</button>`}</div>`;
    };
    root.onclick = (e) => {
      const st = e.target.closest('[data-st]'); if (st) { const i = +st.dataset.st; cnt[i]++; if (i === 0 && cnt[0] === 1) this.play(ayahs.map((k) => [s, k]), reps, null, opt()); if (i === 2 && hide === 0) hide = 2; draw(); return; }
      const ay = e.target.closest('.q-ay'); if (ay && !e.target.closest('[data-q]')) { if (+root.querySelector('.q-text').dataset.hide) ay.classList.toggle('show'); this.play([[s, +ay.dataset.a]], 1); return; }
      const b = e.target.closest('[data-q]'); if (!b) return;
      switch (b.dataset.q) {
        case 'play': this.play(ayahs.map((k) => [s, k]), reps, null, opt()); break;
        case 'stop': this.stop(); break;
        case 'reps': reps = [1, 3, 5, 7, 10][([1, 3, 5, 7, 10].indexOf(reps) + 1) % 5]; keep(); this.stop(); draw(); break;
        case 'mode': { const i = this.MODES.findIndex((m) => m[0] === mode); mode = this.MODES[(i + 1) % this.MODES.length][0]; keep(); this.stop(); draw(); UI.toast('🔁 ' + tr(...this.MODES.find((m) => m[0] === mode).slice(1))); break; }
        case 'echo': echo = !echo; keep(); this.stop(); draw(); break;
        case 'hide': hide = (hide + 1) % 3; draw(); break;
        case 'done': this.memorize(s, a1, a2); this.stop(); UI.confetti(.5); UI.toast(tr('بارك الله في حفظك 🤍 سيظهر في مراجعة القريب غداً', 'Bravo 🤍 À réviser dès demain')); location.hash = '#/quran'; break;
        case 'rev': case 'weak': case 'again': { const r = { rev: 2, weak: 1, again: 0 }[b.dataset.q]; if (id) this.rate(id, r); this.stop(); UI.toast(r === 0 ? tr('ستعود في مراجعة القريب، ونعيد ربطها بما قبلها وما بعدها', 'Elle revient en révision proche') : r === 1 ? tr('ستعود إليك أقرب من المعتاد', 'Elle reviendra plus tôt') : tr('أحسنت 🤍 سنباعد موعدها', 'Bravo 🤍')); location.hash = '#/quran'; break; }
      }
    };
    draw();
  },
});
Object.assign(QA, {
  LV: [['—', '—'], ['تعرّف', 'Découverte'], ['حفظ أولي', 'Mémorisation'], ['استظهار', 'Récitation'], ['ربط', 'Enchaînement'], ['تثبيت', 'Consolidé'], ['إتقان', 'Maîtrisé']],
  LVC: ['#94A3B8', '#94A3B8', '#60A5FA', '#2E7D68', '#0EA5E9', '#B8860B', '#7C3AED'],
  save() { try { localStorage.setItem(this.KEY, JSON.stringify(this.st)); } catch (e) { UI.toast(t('storage_err'), 'error'); } },
  today() { return dayKey(); },
  day() { const d = this.load().days, k = dayKey(); return d[k] = d[k] || { mem: [], rev: [], err: [], tas: [], ch: { ok: 0, n: 0 }, mt: { ok: 0, n: 0 } }; },
  ref: (s, a) => `${Q.name(s)} ${Q.ar(a)}`,

  /* ---------- الأحداث ومستويات الإتقان ---------- */
  entriesFor(s, a1, a2 = a1) { return Q.load().log.filter((x) => x.s === s && x.a1 <= a2 && x.a2 >= a1); },
  /* r: 2 أتقن · 1 أخطاء قليلة · 0 لم يستحضر — k: rev مراجعة، tas تسميع، link ربط، ch تحدٍّ، self استحضار ذاتي، mem حفظ */
  event(s, a1, a2, k, r) {
    const S2 = this.load(), d = dayKey();
    this.entriesFor(s, a1, a2).forEach((x) => { const L = S2.ev[x.id] = S2.ev[x.id] || []; L.push({ d, k, r }); if (L.length > 60) L.splice(0, L.length - 60); });
    for (let a = a1; a <= a2; a++) { const key = s + ':' + a, A = S2.ay[key] = S2.ay[key] || { e: 0, ok: 0, last: '' }; if (r === 2) A.ok++; A.last = d; }
    this.save();
  },
  ayErr(s, a, n = 1) { const S2 = this.load(), key = s + ':' + a, A = S2.ay[key] = S2.ay[key] || { e: 0, ok: 0, last: '' }; A.e += n; A.last = dayKey(); const D = this.day(); if (!D.err.includes(key)) D.err.push(key); this.save(); },
  sessionMinutes(near, far) { const c = Q.chunk(), nw = Q.isNewDay() && c && !Q.load().days[dayKey()] ? c.a2 - c.a1 + 1 : 0, rv = [...near, ...far].filter((x) => !Q.reviewed(x.id)).reduce((a, x) => a + x.a2 - x.a1 + 1, 0); return Math.max(nw || rv ? 5 : 0, Math.round(this.cost(nw, 'new') + this.cost(rv, 'rev'))); },

  /* بعد الانقطاع لا نضاعف: مراجعة القريب تُعرض بقدر الطاقة، والباقي يبقى مستحقاً للأيام التالية */
  capNear(all) {
    const cap = Math.max(10, Math.round(this.budgetAyahs() * 0.6)), done = all.filter((x) => Q.reviewed(x.id)), todo = all.filter((x) => !Q.reviewed(x.id));
    todo.sort((a, b) => (this.lastR(a) - this.lastR(b)) || b.d.localeCompare(a.d));
    const out = []; let sum = 0; for (const x of todo) { if (sum >= cap && out.length) break; out.push(x); sum += x.a2 - x.a1 + 1; }
    this._nearDef = todo.length - out.length; return [...out, ...done];
  },
  board(nearAll, near, far) {
    const P = Q.load(), mins = this.sessionMinutes(near, far), weak = P.log.filter((x) => this.lastR(x) < 2), defN = (this._nearDef || 0) + (P.far?.d === dayKey() ? P.far.def || 0 : 0);
    const st = this.stats();
    return `<section class="qa-board rise"><div><span>⏱</span><b class="num">${Q.ar(mins)}</b><small>${tr('دقيقة متوقعة اليوم', 'min prévues')}</small></div>
      <div><span>🧱</span><b class="num">${Q.ar(weak.length)}</b><small>${tr('مقطع ضعيف', 'fragiles')}</small></div>
      <div><span>🌟</span><b class="num">${Q.ar(st.mastA)}</b><small>${tr('آية متقنة', 'v. maîtrisés')}</small></div>
      <div><span>📈</span><b class="num">${Q.ar(st.stab)}٪</b><small>${tr('ثبات الحفظ', 'stabilité')}</small></div></section>
      ${defN ? `<p class="qa-def">🌿 ${tr(`رتّبنا يومك على قدر وقتك (${Q.ar(this.minutes())} دقيقة): أُجّل ${Q.ar(defN)} مقطعاً للأيام القادمة دون مضاعفة عليك.`, `Journée adaptée : ${defN} passage(s) reporté(s) sans surcharge.`)}</p>` : ''}
      ${weak.length ? `<p class="qa-weak">🧱 ${tr('ضعيف يحتاج تثبيتاً:', 'À consolider :')} ${weak.slice(0, 4).map((x) => `<a href="#/quran/r.${x.s}.${x.a1}.${x.a2}.v.${x.id}">${Q.name(x.s)} ${Q.rng(x)}</a>`).join('، ')}</p>` : ''}`;
  },
  tools() {
    const c = Q.chunk();
    return `<h3 class="q-h3">${tr('أكاديمية الإتقان', 'Académie de maîtrise')}</h3><div class="qa-tools rise">
      ${c ? `<a href="#/quran/g.${c.s}.${c.a1}.${c.a2}" class="qa-tool hero"><span>🧭</span><b>${tr('جلسة حفظ موجّهة', 'Séance guidée')}</b><small>${tr('خطوة بخطوة لمقطع اليوم', 'pas à pas')}</small></a>` : ''}
      <a href="#/quran/ch" class="qa-tool"><span>🎯</span><b>${tr('الربط والتحديات', 'Défis')}</b><small>${tr('ماذا بعد؟ أكمل…', 'Et ensuite ?')}</small></a>
      <a href="#/quran/mt" class="qa-tool"><span>🔀</span><b>${tr('المتشابهات', 'Similaires')}</b><small>${tr('ميّز بين المواضع', 'distinguer')}</small></a>
      <a href="#/quran/nb" class="qa-tool"><span>📓</span><b>${tr('دفتر الحفظ', 'Cahier')}</b><small>${tr('ملخص الجلسة وملاحظاتك', 'résumé, notes')}</small></a>
      <button type="button" class="qa-tool" onclick="QA.ask()"><span>🤖</span><b>${tr('المدرّب', 'Coach')}</b><small>${tr('اختياري', 'optionnel')}</small></button>
      <button type="button" class="qa-tool" onclick="QA.offline()"><span>📥</span><b>${tr('دون إنترنت', 'Hors ligne')}</b><small>${tr('نزّل النص والصوت', 'texte + audio')}</small></button></div>`;
  },

  /* ---------- الصوت دون إنترنت ---------- */
  async cached(url) { try { const c = await caches.open(this.AC), r = await c.match(url); return r ? URL.createObjectURL(await r.blob()) : null; } catch (e) { return null; } },
  async download(list, onP) {
    const c = await caches.open(this.AC); let ok = 0, fail = 0;
    for (let i = 0; i < list.length; i++) {
      const url = Q.audioUrl(list[i][0], list[i][1]);
      try { if (!(await c.match(url))) { const r = await fetch(url, { mode: 'cors' }); if (!r.ok) throw 0; await c.put(url, r); } ok++; } catch (e) { fail++; }
      onP?.(i + 1, list.length);
    }
    return { ok, fail };
  },
  async audioCount() { try { return (await (await caches.open(this.AC)).keys()).length; } catch (e) { return 0; } },
  offline() {
    const P = Q.load(), c = Q.chunk(), due = [...Q.near(), ...Q.far()];
    const memSur = Object.keys(P.mem).map(Number), next = c ? [c.s] : [];
    const close = UI.modal({
      title: '📥 ' + tr('الحفظ دون إنترنت', 'Hors connexion'),
      body: `<p class="sm">${tr('التكرار، وعرض النص، والتقدّم، والمراجعة، والتحديات، والدفتر تعمل كلها على جهازك. نزّل مرة واحدة ما تحتاجه:', 'Tout fonctionne sur l’appareil. Téléchargez une fois :')}</p>
        <div class="card list"><button type="button" class="row" data-off="text"><span class="ri">📜</span><div class="rt"><b>${tr('نص سورك المحفوظة وسورة خطتك', 'Texte de vos sourates')}</b><span>${tr(`${Q.ar(new Set([...memSur, ...next]).size)} سورة · رواية ${Q.RIWAYAT[Q.riw()].ar}`, `${new Set([...memSur, ...next]).size} sourates`)}</span></div></button>
        <button type="button" class="row" data-off="audio"><span class="ri">🎧</span><div class="rt"><b>${tr('تلاوة وِرد اليوم ومراجعته', 'Audio du jour')}</b><span>${tr(`${Q.ar((c ? c.a2 - c.a1 + 1 : 0) + due.reduce((a, x) => a + x.a2 - x.a1 + 1, 0))} آية بصوت قارئك`, 'versets du jour')}</span></div></button>
        <button type="button" class="row" data-off="clear"><span class="ri">🗑</span><div class="rt"><b>${tr('حذف الصوت المنزّل', 'Supprimer l’audio')}</b><span id="qaAC">…</span></div></button></div>
        <div class="qa-prog" id="qaOP" hidden><i></i><span></span></div>
        <p class="hint">${tr('بحاجة إلى إنترنت دائماً: التعرّف على الصوت في التسميع (خدمة المتصفح)، والمساعد الذكي. الحفظ نفسه لا يتوقف عليهما.', 'Toujours en ligne : la reconnaissance vocale et l’assistant IA. La mémorisation n’en dépend pas.')}</p>`,
      onMount: async (m) => {
        const ac = m.querySelector('#qaAC'); ac.textContent = tr(`${Q.ar(await this.audioCount())} ملف`, `${await this.audioCount()} fichiers`);
        const prog = (i, n) => { const b = m.querySelector('#qaOP'); b.hidden = false; b.querySelector('i').style.width = Math.round(100 * i / n) + '%'; b.querySelector('span').textContent = `${Q.ar(i)}/${Q.ar(n)}`; };
        m.addEventListener('click', async (e) => {
          const b = e.target.closest('[data-off]'); if (!b || b.disabled) return; b.disabled = true;
          if (b.dataset.off === 'text') { const L = [...new Set([...memSur, ...next])]; let ok = 0; for (let i = 0; i < L.length; i++) { try { await Q.text(L[i]); ok++; } catch (er) {} prog(i + 1, L.length); } UI.toast(ok === L.length ? tr('نُزّل النص ✓', 'Texte téléchargé ✓') : tr(`نُزّلت ${ok} من ${L.length} — تحقق من الاتصال`, `${ok}/${L.length}`), ok === L.length ? '' : 'error'); }
          if (b.dataset.off === 'audio') { const L = []; if (c) for (let a = c.a1; a <= c.a2; a++) L.push([c.s, a]); due.forEach((x) => { for (let a = x.a1; a <= x.a2; a++) L.push([x.s, a]); }); const r = await this.download(L, prog); UI.toast(r.fail ? tr(`نُزّل ${r.ok}، وتعذّر ${r.fail} (قد لا يسمح خادم هذا القارئ بالتنزيل)`, `${r.ok} ok, ${r.fail} échecs`) : tr('نُزّلت التلاوة ✓', 'Audio téléchargé ✓'), r.fail ? 'error' : ''); ac.textContent = tr(`${Q.ar(await this.audioCount())} ملف`, `${await this.audioCount()} fichiers`); }
          if (b.dataset.off === 'clear') { try { await caches.delete(this.AC); } catch (er) {} ac.textContent = tr('٠ ملف', '0'); UI.toast(tr('حُذف', 'Supprimé')); }
          b.disabled = false;
        });
      }
    });
    return close;
  },

  /* ---------- مكوّن الاستحضار: ميكروفون (إن وُجد) أو كشف ذاتي ---------- */
  /* opts: { words: [{w,n}], onDone(r, info), allowSelf } — r: 2 صحيح · 1 خطأ يسير · 0 لم يستحضر */
  recallBox(box, words, opts = {}) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition, N = words.length;
    const E = words.map((x, i) => ({ ...x, a: x.a || 0, last: i === N - 1 }));
    let st = { pos: 0, marks: E.map(() => 0), tries: 0, miss: 0, errs: [], events: [] }, view = st, rec = null, on = false, hints = 0, done = false, doneTxt = {}, unsure = 0;
    const CLS = ['p', 'ok', 'err', 'skip', 'fix', 'unh'];
    box.innerHTML = `<div class="qa-rb"><div class="qa-rbw" dir="rtl">${E.map((x, i) => `<span class="tw p" data-i="${i}">${esc(x.w)}</span>`).join(' ')}</div>
      <div class="qa-rbmsg" aria-live="polite">${SR ? tr('اضغط 🎙 واقرأ من حفظك، أو حاول ذهنياً ثم اكشف وقيّم نفسك.', 'Touchez 🎙 et récitez, ou essayez de tête puis révélez.') : tr('اقرأ من حفظك ثم اكشف وقيّم نفسك.', 'Récitez puis révélez.')}</div>
      <div class="qa-rbb">${SR ? `<button type="button" class="ts-mic sm" data-rb="mic" aria-label="${tr('ميكروفون', 'Micro')}">${ic('mic', 22)}</button>` : ''}
        <button type="button" class="btn btn-ghost btn-sm" data-rb="hint">💡 ${tr('تلميح', 'Indice')}</button><button type="button" class="btn btn-ghost btn-sm" data-rb="show">👁 ${tr('اكشف', 'Révéler')}</button></div>
      <div class="qa-self" hidden><button type="button" class="btn btn-ghost btn-sm" data-rb="s0">✗ ${tr('لم أستحضرها', 'Oubliée')}</button><button type="button" class="btn btn-ghost btn-sm" data-rb="s1">〰 ${tr('بأخطاء يسيرة', 'Quelques erreurs')}</button><button type="button" class="btn btn-primary btn-sm" data-rb="s2">✓ ${tr('استحضرتها كاملة', 'Parfait')}</button></div></div>`;
    const spans = [...box.querySelectorAll('.tw')], msg = (h, c = '') => { const m = box.querySelector('.qa-rbmsg'); m.className = 'qa-rbmsg ' + c; m.innerHTML = h; };
    const paint = () => spans.forEach((sp, i) => { const c = 'tw ' + CLS[view.marks[i]] + (i === view.pos && on ? ' cur' : ''); if (sp.className !== c) sp.className = c; });
    const stop = () => { on = false; try { rec?.stop(); } catch (e) {} const b = box.querySelector('[data-rb="mic"]'); b?.classList.remove('on'); };
    const finish = (r, info) => { if (done) return; done = true; stop(); box.querySelector('.qa-rbb').hidden = true; box.querySelector('.qa-self').hidden = true; spans.forEach((sp) => sp.classList.add('rev')); opts.onDone?.(r, info); };
    const evaluate = () => {
      if (view.pos > st.pos) st = { ...view, events: [] };
      const ok = st.marks.filter((m) => m === 1 || m === 4).length, unh = st.marks.filter((m) => m === 5).length, bad = st.errs.filter((e, i, a) => a.findIndex((y) => y.i === e.i) === i);
      // التعرّف غير المؤكد: نطلب الإعادة بدل تسجيل خطأ غير حقيقي
      if (st.pos < N || unh > Math.max(1, N * 0.2)) { unsure++; msg(unsure >= 2 ? tr('لم يتبيّن التعرّف الصوتي تلاوتك بوضوح. قيّم نفسك بعد الكشف بدلاً من ذلك.', 'Reconnaissance incertaine : évaluez-vous.') : tr('🔁 لم أتبيّن كل الكلمات بوضوح — أعد المحاولة بصوت أوضح وتمهّل (لن يُحسب خطأ).', '🔁 Reconnaissance incertaine — réessayez (pas une erreur).'), 'warn'); if (unsure >= 2) { box.querySelector('[data-rb="show"]').click(); } else { st = view = { pos: 0, marks: E.map(() => 0), tries: 0, miss: 0, errs: [], events: [] }; paint(); } return; }
      const r = bad.length === 0 ? 2 : bad.length <= 1 + Math.floor(N / 15) ? 1 : 0;
      msg(r === 2 ? `✓ ${tr('أحسنت! تسلسل الكلمات صحيح.', 'Bravo ! Enchaînement correct.')}` : `${tr('مواضع تحتاج انتباهاً:', 'À revoir :')} ${bad.map((e) => `<b>${esc(E[e.i].w)}</b>`).join('، ')}`, r === 2 ? 'good' : 'bad');
      finish(r, { bad: bad.map((e) => E[e.i]), ok, unh, mic: true });
    };
    box.addEventListener('click', (e) => {
      const b = e.target.closest('[data-rb]'); if (!b || done) return;
      const k = b.dataset.rb;
      if (k === 'mic') {
        if (on) { stop(); evaluate(); return; }
        rec = new SR(); rec.lang = 'ar-SA'; rec.continuous = true; rec.interimResults = true;
        rec.onstart = () => { doneTxt = {}; };
        rec.onresult = (ev) => {
          let fin = '', inter = '';
          for (let i = ev.resultIndex; i < ev.results.length; i++) { const r = ev.results[i]; if (r.isFinal) { const t = r[0].transcript.trim(), old = doneTxt[i]; if (old !== t) { fin += ' ' + (old && t.startsWith(old) ? t.slice(old.length) : t); doneTxt[i] = t; } } else inter += ' ' + r[0].transcript; }
          const toW = (t) => t.split(/\s+/).map((w) => Q.norm(w)).filter(Boolean);
          if (fin.trim()) { const ns = Q.match(st, toW(fin), E, {}); const ev2 = ns.events.pop(); st = ns; st.events = []; if (ev2?.t === 'wrong') msg(`⚠️ ${tr('تمهّل — كلمة لم تطابق، أعدها', 'Mot non conforme, répétez')}`, 'bad'); if (ev2?.t === 'unsure') msg(`🔁 ${tr('لم أتبيّن الكلمة، أعدها بوضوح', 'Mot incertain, répétez')}`, 'warn'); }
          view = inter.trim() ? Q.match(st, toW(inter), E, { soft: true }) : st; paint();
          if (view.pos >= N) { stop(); setTimeout(evaluate, 300); }
        };
        rec.onend = () => { if (view.pos > st.pos) st = { ...view, events: [] }; if (on && st.pos < N) { try { rec.start(); } catch (er) {} } };
        rec.onerror = (ev) => { if (/not-allowed|service/.test(ev.error)) { stop(); msg(tr('اسمح باستعمال الميكروفون، أو اكشف وقيّم نفسك.', 'Autorisez le micro ou évaluez-vous.'), 'warn'); } if (ev.error === 'network') { stop(); msg(tr('التعرّف الصوتي يحتاج إنترنت — اكشف وقيّم نفسك.', 'Reconnaissance hors ligne indisponible.'), 'warn'); } };
        on = true; b.classList.add('on'); try { rec.start(); } catch (er) {} msg(`🎧 ${tr('أستمع… اقرأ الآن', 'J’écoute…')}`); paint(); return;
      }
      if (k === 'hint') {
        // تلميح تدريجي: أول حرفين ← الكلمة كاملة (دون كشف الآية)
        const p = Math.max(view.pos, st.pos); if (p >= N) return; hints++;
        const w = E[p].w; if (spans[p].dataset.h !== '1') { spans[p].dataset.h = '1'; msg(`💡 ${tr('تبدأ الكلمة بـ', 'Commence par')} «${esc([...w.replace(/[ً-ٰٟۖ-ۭ]/g, '')].slice(0, 2).join(''))}…»`, 'warn'); }
        else { spans[p].className = 'tw fix'; st = { ...st, pos: p + 1, marks: st.marks.map((m, i) => (i === p ? 4 : m)) }; view = st; msg(`💡 «${esc(w)}»`, 'warn'); paint(); }
        return;
      }
      if (k === 'show') { stop(); spans.forEach((sp) => sp.classList.add('rev')); box.querySelector('.qa-rbb').hidden = true; box.querySelector('.qa-self').hidden = !opts.allowSelf && opts.allowSelf !== undefined; if (opts.allowSelf === false) finish(0, { revealed: true }); return; }
      if (k[0] === 's') { const r = +k[1]; finish(hints > 1 && r === 2 ? 1 : r, { self: true, hints }); }
    });
    return { stop };
  },

  /* ---------- جلسة الحفظ الموجّهة (محرّك الحفظ) ---------- */
  PH: [['استمع', 'Écouter', '🎧'], ['ردّد مع القارئ', 'Avec le récitateur', '🗣'], ['ردّد وحدك', 'Seul', '🔁'], ['إخفاء تدريجي', 'Masquage', '◐'], ['استحضر', 'Rappel', '🧠']],
  async guided(root, s, a1, a2) {
    const S2 = this.load(), set = S2.set;
    const head = () => pageHead(`🧭 ${tr('جلسة حفظ', 'Séance')} · ${Q.name(s)}`, `${tr('الآيات', 'Versets')} ${Q.ar(a1)}${a2 > a1 ? '–' + Q.ar(a2) : ''} · ${Q.RIWAYAT[Q.riw()][lang() === 'ar' ? 'ar' : 'fr']}`, '#/quran');
    root.innerHTML = `${head()}<div class="en-loading"><span class="spin"></span></div>`;
    let tx; try { tx = await Q.text(s); } catch (e) { root.innerHTML = `${head()}<div class="card pad"><p>${tr('تعذّر تحميل النص. تحتاج اتصالاً أول مرة فقط.', 'Texte indisponible hors ligne.')}</p></div>`; return; }
    if (!$('#qRoot')) return;
    S2.seen[`${s}:${a1}-${a2}`] = dayKey(); this.save();
    const ay = []; for (let k = a1; k <= a2; k++) ay.push(k);
    let i = 0, ph = 0, hideLv = 1, pend = [], linkDone = {}, finalPhase = false;
    const words = (k) => tx[k - 1].split(/\s+/).filter(Boolean).map((w) => ({ w, n: Q.norm(w), a: k })).filter((x) => x.n);
    const playCur = (list, reps, echo) => Q.play(list, reps, () => { const b = root.querySelector('[data-g="next"]'); if (b) { b.disabled = false; b.classList.add('pulse'); } }, { mode: 'ayah', echo, gap: set.gap });
    const ctxList = (k) => (set.ctx && k > 1 ? [[s, k - 1], [s, k]] : [[s, k]]);
    const bar = () => `<div class="qa-gbar">${ay.map((k, j) => `<i class="${j < i || finalPhase ? 'ok' : j === i ? 'cur' : ''}"></i>`).join('')}</div>`;
    const setBar = () => `<div class="qa-set"><label>${tr('السرعة', 'Vitesse')}<select data-set="speed">${[0.75, 0.9, 1, 1.15, 1.3].map((v) => `<option value="${v}" ${set.speed === v ? 'selected' : ''}>${v}×</option>`).join('')}</select></label>
      <label>${tr('التكرار', 'Répétitions')}<select data-set="reps">${[1, 2, 3, 5, 7, 10].map((v) => `<option value="${v}" ${set.reps === v ? 'selected' : ''}>${Q.ar(v)}</option>`).join('')}</select></label>
      <label>${tr('توقّف بين الآيات', 'Pause')}<select data-set="gap">${[0, 2, 4, 6].map((v) => `<option value="${v}" ${set.gap === v ? 'selected' : ''}>${v ? Q.ar(v) + tr('ث', 's') : tr('بلا', 'aucune')}</option>`).join('')}</select></label>
      <label class="qa-chk"><input type="checkbox" data-set="ctx" ${set.ctx ? 'checked' : ''}> ${tr('مع الآية السابقة', 'Avec le verset précédent')}</label></div>`;
    const ayHtml = (k, mode) => { const w = tx[k - 1].split(/\s+/); return `<p class="q-ay ${mode}" data-a="${k}">${w.map((x, j) => `<span class="gw" style="--j:${j}">${esc(x)}</span>`).join(' ')} <span class="m-n">${Q.ar(k)}</span></p>`; };
    const draw = () => {
      Q.stop();
      if (finalPhase) {
        root.innerHTML = `${head()}${bar()}<section class="card pad rise qa-phase"><div class="qa-ph"><span>🏁</span><b>${tr('استحضار المقطع كاملاً', 'Réciter tout le passage')}</b></div>
          <p class="hint">${tr('اقرأ المقطع كله من حفظك بالترتيب. هذا ما يثبت الربط بين آياته.', 'Récitez tout le passage dans l’ordre.')}</p><div id="qaRB" class="m-paper"></div>
          <div class="row-btns"><button type="button" class="btn btn-gold" data-g="save" disabled>✓ ${tr('سجّل الحفظ بإذن الله', 'Enregistrer')}</button></div></section>`;
        this.recallBox(root.querySelector('#qaRB'), ay.flatMap(words), { onDone: (r) => { pend.push(['self', a1, a2, r]); if (a2 > a1) pend.push(['link', a1, a2, r]); root.querySelector('[data-g="save"]').disabled = false; if (r < 2) UI.toast(tr('لا بأس — سجّله، وستعود إليك المراجعة القريبة غداً', 'Pas grave : la révision proche suivra')); } });
        return;
      }
      const k = ay[i], P = this.PH[ph];
      let body = '';
      if (ph === 0) body = `<p class="hint">${tr(`استمع بانتباه ${Q.ar(set.reps)} مرات وعيناك على النص.`, `Écoutez ${set.reps} fois en suivant le texte.`)}</p><div class="q-text m-paper">${set.ctx && k > 1 ? ayHtml(k - 1, 'prev') : ''}${ayHtml(k, '')}</div><button type="button" class="btn btn-primary btn-block" data-g="play">▶ ${tr('استمع', 'Écouter')} ×${Q.ar(set.reps)}</button>`;
      if (ph === 1) body = `<p class="hint">${tr('اقرأ بصوتٍ مسموع مع القارئ في الوقت نفسه، والنص أمامك.', 'Lisez à voix haute avec le récitateur.')}</p><div class="q-text m-paper">${ayHtml(k, '')}</div><button type="button" class="btn btn-primary btn-block" data-g="play">🗣 ${tr('ابدأ الترديد مع القارئ', 'Répéter avec lui')} ×${Q.ar(set.reps)}</button>`;
      if (ph === 2) body = `<p class="hint">${tr('يقرأ القارئ ثم يسكت بقدر الآية: ردّدها وحدك في الصمت.', 'Il récite puis se tait : répétez seul.')}</p><div class="q-text m-paper">${ayHtml(k, '')}</div><button type="button" class="btn btn-primary btn-block" data-g="echo">🔁 ${tr('ابدأ', 'Commencer')} ×${Q.ar(set.reps)}</button>`;
      if (ph === 3) body = `<p class="hint">${tr('يختفي النص تدريجياً. اقرأ من حفظك، وأخفِ أكثر حين تستطيع.', 'Le texte disparaît peu à peu.')}</p><div class="q-text m-paper qa-hide" data-lv="${hideLv}">${ayHtml(k, '')}</div><div class="row-btns"><button type="button" class="btn btn-ghost btn-sm" data-g="less">◑ ${tr('أظهر أكثر', 'Moins masquer')}</button><button type="button" class="btn btn-primary btn-sm" data-g="more">◐ ${tr('أخفِ أكثر', 'Masquer plus')}</button></div>`;
      if (ph === 4) body = `<p class="hint">${tr('بدون النظر: استحضر الآية. لن تنتقل للتالية حتى تستحضرها.', 'Sans regarder : rappelez le verset.')}</p><div id="qaRB" class="m-paper"></div>`;
      root.innerHTML = `${head()}${bar()}${setBar()}
        <section class="card pad rise qa-phase"><div class="qa-ph"><span>${P[2]}</span><b>${tr(P[0], P[1])}</b><small>${tr('الآية', 'Verset')} ${Q.ar(k)} · ${Q.ar(i + 1)}/${Q.ar(ay.length)}</small></div>
          <div class="qa-phs">${this.PH.map((x, j) => `<i class="${j < ph ? 'ok' : j === ph ? 'cur' : ''}" title="${tr(x[0], x[1])}">${x[2]}</i>`).join('')}</div>
          ${body}<div class="q-now" id="qNow" hidden></div>
          <div class="sr-nav"><button type="button" class="btn btn-ghost" data-g="back" ${i || ph ? '' : 'disabled'}>${tr('→ رجوع', '← Retour')}</button>${ph < 4 ? `<button type="button" class="btn btn-primary" data-g="next">${tr('التالي ←', 'Suivant →')}</button>` : '<span></span>'}</div></section>`;
      if (ph === 4) this.recallBox(root.querySelector('#qaRB'), words(k), { onDone: (r, info) => {
        info?.bad?.forEach((w) => this.ayErr(s, w.a));
        if (r === 0) { UI.toast(tr('لا بأس، نعيدها مع القارئ ثم نحاول مجدداً', 'On répète avec le récitateur puis on réessaie')); setTimeout(() => { ph = 1; draw(); }, 1300); return; }
        pend.push(['self', k, k, r]);
        const nb = document.createElement('div'); nb.className = 'sr-nav'; nb.innerHTML = `<span></span><button type="button" class="btn btn-primary" data-g="adv">${i + 1 < ay.length ? tr('الآية التالية ←', 'Verset suivant →') : tr('استحضار المقطع ←', 'Passage entier →')}</button>`;
        root.querySelector('.qa-phase').appendChild(nb);
      } });
    };
    root.onchange = (e) => { const sel = e.target.closest('[data-set]'); if (!sel) return; const k = sel.dataset.set; set[k] = k === 'ctx' ? sel.checked : +sel.value; this.save(); if (Q.audio) Q.audio.playbackRate = set.speed; };
    root.onclick = (e) => {
      const b = e.target.closest('[data-g]'); if (!b || b.disabled) return;
      const k = ay[i];
      switch (b.dataset.g) {
        case 'play': playCur(ph === 0 ? ctxList(k) : [[s, k]], set.reps, false); break;
        case 'echo': playCur([[s, k]], set.reps, true); break;
        case 'more': hideLv = Math.min(3, hideLv + 1); root.querySelector('.qa-hide').dataset.lv = hideLv; break;
        case 'less': hideLv = Math.max(0, hideLv - 1); root.querySelector('.qa-hide').dataset.lv = hideLv; break;
        case 'next': ph = Math.min(4, ph + 1); if (ph === 3) hideLv = 1; draw(); break;
        case 'back': if (ph) ph--; else if (i) { i--; ph = 4; } draw(); break;
        case 'adv':
          if (i + 1 < ay.length) {
            // ربط: بعد كل آية جديدة نستحضر ما سبق معها
            if (i >= 1 && !linkDone[i]) { linkDone[i] = 1; const from = ay[Math.max(0, i - 2)], to = ay[i]; root.innerHTML = `${head()}${bar()}<section class="card pad rise qa-phase"><div class="qa-ph"><span>🔗</span><b>${tr('اربط بما قبلها', 'Enchaîner')}</b><small>${Q.ar(from)}–${Q.ar(to)}</small></div><p class="hint">${tr('اقرأ هذه الآيات متصلة من حفظك.', 'Récitez ces versets d’un trait.')}</p><div id="qaRB" class="m-paper"></div></section>`;
              this.recallBox(root.querySelector('#qaRB'), ay.slice(Math.max(0, i - 2), i + 1).flatMap(words), { onDone: (r) => { pend.push(['link', from, to, r]); const nb = document.createElement('div'); nb.className = 'sr-nav'; nb.innerHTML = `<span></span><button type="button" class="btn btn-primary" data-g="adv">${tr('الآية التالية ←', 'Verset suivant →')}</button>`; root.querySelector('.qa-phase').appendChild(nb); } });
              return; }
            i++; ph = 0; draw();
          } else { finalPhase = true; draw(); }
          break;
        case 'save': {
          Q.memorize(s, a1, a2);
          const D = this.day(); D.mem.push([s, a1, a2]);
          pend.forEach(([kk, x1, x2, r]) => this.event(s, x1, x2, kk, r));
          this.event(s, a1, a2, 'mem', 2); Q.stop(); UI.confetti(.6);
          UI.toast(tr('بارك الله في حفظك 🤍 ستعود إليك غداً في مراجعة القريب', 'Bravo 🤍 Révision demain'));
          location.hash = '#/quran/nb.today'; break;
        }
      }
    };
    onLeave(() => { root.onchange = null; });
    draw();
  },

  /* ---------- التحديات والربط ---------- */
  CH: { complete: ['أكمل الآية', 'Complète le verset', '✍️', 'يظهر أول الآية، فتكمل الباقي من حفظك'], next: ['ماذا بعد؟', 'Et ensuite ?', '⏭', 'ما الآية التي تلي هذه؟'], middle: ['من منتصف المحفوظ', 'Depuis le milieu', '🎯', 'موضع عشوائي، فأكمل ما بعده'], link: ['تحدّي الربط', 'Enchaînement', '🔗', 'نهاية مقطع ← بداية الذي بعده (ولو في صفحة أو سورة أخرى)'], spot: ['اكتشف الخطأ', 'Trouve l’erreur', '🔍', 'نص تدريبي فيه كلمة وُضعت عمداً في غير موضعها'], surah: ['تسميع سورة كاملة', 'Sourate entière', '📖', 'تسمّع سورة كاملة على الشيخ'], old: ['المحفوظ القديم', 'Anciens acquis', '⏳', 'آيات حفظتها منذ مدة'], random: ['اختبار عشوائي', 'Aléatoire', '🎲', 'مزيج من كل الأنماط'] },
  memAyahs() { const P = Q.load(), out = []; Object.entries(P.mem).forEach(([s, n]) => { for (let a = 1; a <= n; a++) out.push([+s, a]); }); return out; },
  textCached(s) { return Q._t[`${Q.riw()}:${s}`] || null; }, // متزامن: من ذاكرة الجلسة (تُملأ عبر Q.warm/Q.text)
  async textsFor(list) { const T = {}; for (const s of [...new Set(list.map((x) => x[0]))]) { T[s] = (await Q.cachedText(s)); if (!T[s]) { try { T[s] = await Q.text(s); } catch (e) {} } } return T; },
  shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  wordsOf(t, a) { return String(t).split(/\s+/).filter(Boolean).map((w) => ({ w, n: Q.norm(w), a })).filter((x) => x.n); },
  async build(type, T, pool) {
    const P = Q.load(), memOf = (s) => P.mem[s] || 0, avg = this.stats(), strong = avg.stab >= 60;
    const pick = (f) => this.shuffle(pool.filter(f))[0];
    const has = ([s]) => !!T[s];
    if (type === 'random') return this.build(this.shuffle(['complete', 'next', 'middle', 'link', 'complete', 'next'])[0], T, pool);
    if (type === 'complete') {
      const x = pick((x) => has(x) && T[x[0]][x[1] - 1].split(/\s+/).length >= 5); if (!x) return null;
      const w = T[x[0]][x[1] - 1].split(/\s+/), cut = Math.max(1, Math.round(w.length * (strong ? 0.25 : 0.4)));
      return { type, s: x[0], a1: x[1], a2: x[1], prompt: `<span class="qa-given">${esc(w.slice(0, cut).join(' '))}</span> …`, expect: this.wordsOf(w.slice(cut).join(' '), x[1]), k: 'ch' };
    }
    if (type === 'next' || type === 'middle' || type === 'old') {
      let src = pool; if (type === 'old') { const old = P.log.filter((y) => this.gap(y.d, dayKey()) >= 30 || y.pre); if (!old.length) return null; src = old.flatMap((y) => { const L = []; for (let a = y.a1; a <= y.a2; a++) L.push([y.s, a]); return L; }); }
      const x = this.shuffle(src.filter((x) => has(x) && x[1] < memOf(x[0])))[0]; if (!x) return null;
      const [s, a] = x, cur = T[s][a - 1], nx = T[s][a];
      if (type === 'next') {
        const st5 = (t) => t.split(/\s+/).slice(0, 6).join(' ');
        const mt = (await this.pairsOf(s, a + 1)).map(([s2, a2]) => this.textCached(s2)?.[a2 - 1]).filter(Boolean).map(st5);
        const cand = [...new Set([...mt, ...[a + 2, a - 1, a + 3, a - 2].filter((k) => k >= 1 && k <= T[s].length && k !== a + 1).map((k) => st5(T[s][k - 1]))])].filter((v) => v !== st5(nx));
        const opts = this.shuffle([st5(nx), ...cand.slice(0, 3)]);
        return { type, s, a1: a + 1, a2: a + 1, mcq: true, prompt: `<p class="qa-ctx">${esc(cur)} <span class="m-n">${Q.ar(a)}</span></p><b>${tr('ما الآية التالية؟', 'Quel verset suit ?')}</b>`, opts, ans: opts.indexOf(st5(nx)), k: 'link' };
      }
      const n2 = Math.min(memOf(s), a + (strong ? 2 : 1));
      return { type, s, a1: a + 1, a2: n2, prompt: `<p class="qa-ctx">${esc(cur)} <span class="m-n">${Q.ar(a)}</span></p><b>${tr(`أكمل من حفظك: ${n2 > a + 1 ? 'الآيتين التاليتين' : 'الآية التالية'}`, 'Continuez de mémoire')}</b>`, expect: [a + 1, n2].filter((v, i, arr) => i === 0 || v !== arr[0]).flatMap((k) => this.wordsOf(T[s][k - 1], k)), k: type === 'old' ? 'ch' : 'link' };
    }
    if (type === 'link') {
      // نهاية مقطع محفوظ ← بداية التالي، ويشمل الانتقال بين الصفحات والسور
      const ends = P.log.filter((y) => T[y.s] && (y.a2 < memOf(y.s) || (y.a2 === Q.META[y.s - 1].c && memOf(y.s === 114 ? 1 : y.s + 1) && T[y.s === 114 ? 1 : y.s + 1])));
      const pages = Q.refs ? pool.filter((x) => has(x) && x[1] < memOf(x[0]) && Q.pageOf(x[0], x[1] + 1) !== Q.pageOf(x[0], x[1])) : [];
      const c = this.shuffle([...ends.map((y) => [y.s, y.a2]), ...pages])[0]; if (!c) return this.build('next', T, pool);
      let [s, a] = c, s2 = s, a2 = a + 1;
      if (a >= Q.META[s - 1].c) { s2 = s === 114 ? 1 : s + 1; a2 = 1; }
      if (!T[s2]) return this.build('next', T, pool);
      const w = T[s][a - 1].split(/\s+/), tail = w.slice(-6).join(' '), nxw = T[s2][a2 - 1].split(/\s+/);
      return { type, s: s2, a1: a2, a2, prompt: `<p class="qa-ctx">… ${esc(tail)} <span class="m-n">${Q.ar(a)}</span></p><b>${s2 !== s ? tr(`انتهت سورة ${Q.name(s)}. ما بداية السورة التالية (${Q.name(s2)})؟`, `Début de ${Q.name(s2)} ?`) : Q.refs && Q.pageOf(s, a) !== Q.pageOf(s2, a2) ? tr('انتهت الصفحة. ما بداية الصفحة التالية؟', 'Début de la page suivante ?') : tr('ما بداية المقطع التالي؟', 'Début du passage suivant ?')}</b>`, expect: this.wordsOf(nxw.slice(0, Math.min(nxw.length, 8)).join(' '), a2), k: 'link' };
    }
    if (type === 'spot') {
      const x = pick((x) => has(x) && T[x[0]][x[1] - 1].split(/\s+/).length >= 6); if (!x) return null;
      const [s, a] = x, orig = T[s][a - 1].split(/\s+/);
      // الكلمة البديلة: من الموضع المتشابه إن وُجد (أنفع تدريب)، وإلا من آية أخرى محفوظة
      let pos = -1, repl = '';
      const mts = await this.pairsOf(s, a);
      for (const [s2, a3] of mts) { const t2 = this.textCached(s2)?.[a3 - 1]; if (!t2) continue; const d = this.diff(orig, t2.split(/\s+/)); const ia = d.a.findIndex((f) => f), ib = d.b.findIndex((f) => f); if (ia >= 0 && ib >= 0 && Q.norm(orig[ia]) !== Q.norm(t2.split(/\s+/)[ib])) { pos = ia; repl = t2.split(/\s+/)[ib]; break; } }
      if (pos < 0) { const other = this.shuffle(pool.filter((y) => has(y) && !(y[0] === s && y[1] === a)))[0]; if (!other) return null; const ow = T[other[0]][other[1] - 1].split(/\s+/).filter((v) => Q.norm(v).length >= 3 && !orig.some((o) => Q.norm(o) === Q.norm(v))); if (!ow.length) return null; pos = 1 + Math.floor(Math.random() * (orig.length - 2)); repl = this.shuffle(ow)[0]; }
      const shown = orig.slice(); shown[pos] = repl;
      return { type, s, a1: a, a2: a, spot: true, shown, pos, orig, k: 'ch' };
    }
    return null;
  },
  async challenges(root, type) {
    const P = Q.load(), pool = this.memAyahs();
    const head = (sub) => pageHead('🎯 ' + tr('الربط والتحديات', 'Défis et enchaînement'), sub || tr('كل الأسئلة من نص المصحف الموثّق لروايتك، ومن محفوظك فقط', 'Questions tirées de votre mémorisation'), type ? '#/quran/ch' : '#/quran');
    if (!pool.length) { root.innerHTML = `${head()}<div class="card pad sr-empty"><span>🌱</span><p>${tr('تبدأ التحديات بعد أن تحفظ أول مقطع.', 'Mémorisez un premier passage.')}</p><a class="btn btn-primary" href="#/quran">${tr('إلى الحفظ', 'Mémoriser')}</a></div>`; return; }
    if (!type) {
      const full = Object.entries(P.mem).filter(([s, n]) => n >= Q.META[s - 1].c).map(([s]) => +s);
      root.innerHTML = `${head()}<div class="qa-chg rise">${Object.entries(this.CH).map(([k, v]) => `<a class="qa-chc" href="#/quran/ch.${k}"><span>${v[2]}</span><b>${tr(v[0], v[1])}</b><small>${esc(v[3])}</small></a>`).join('')}</div>
        ${this.load().tests.length ? `<h3 class="sr-h3">${tr('نتائجك الأخيرة', 'Derniers résultats')}</h3><div class="card list">${this.load().tests.slice(0, 6).map((x) => `<div class="row"><span class="ri">${this.CH[x.k]?.[2] || '🎯'}</span><div class="rt"><b class="num">${Q.ar(x.ok)}/${Q.ar(x.n)}</b><span>${tr(...(this.CH[x.k] || ['', '']).slice(0, 2))} · ${new Date(x.at).toLocaleDateString(lang() === 'ar' ? 'ar' : 'fr')}</span></div></div>`).join('')}</div>` : ''}`;
      return;
    }
    if (type === 'surah') {
      const full = Object.entries(P.mem).filter(([s, n]) => n >= Q.META[s - 1].c).map(([s]) => +s), part = Object.entries(P.mem).filter(([s, n]) => n < Q.META[s - 1].c).map(([s, n]) => [+s, n]);
      root.innerHTML = `${head(tr('اختر سورة وسمّعها كاملة دون النظر', 'Choisissez une sourate'))}<div class="card list">${full.map((s) => `<a class="row" href="#/quran/t.${s}.1.${Q.META[s - 1].c}"><span class="ri">📖</span><div class="rt"><b>${Q.name(s)}</b><span>${Q.ar(Q.META[s - 1].c)} ${tr('آية', 'v.')}</span></div>${ic('chev', 18, 'class="flip"')}</a>`).join('')}${part.map(([s, n]) => `<a class="row" href="#/quran/t.${s}.1.${n}"><span class="ri">◐</span><div class="rt"><b>${Q.name(s)}</b><span>${tr(`المحفوظ: ١–${Q.ar(n)}`, `1–${n}`)}</span></div>${ic('chev', 18, 'class="flip"')}</a>`).join('')}</div>`;
      return;
    }
    root.innerHTML = `${head(tr(...this.CH[type].slice(0, 2)))}<div class="en-loading"><span class="spin"></span></div>`;
    await this.loadMut(); await Q.ensureRefs();
    const T = await this.textsFor(pool); if (!$('#qRoot')) return;
    const N = 6; let qn = 0, ok = 0; const res = [];
    const next = async () => {
      if (qn >= N) {
        const S2 = this.load(); S2.tests.unshift({ at: Date.now(), k: type, ok, n: N }); S2.tests = S2.tests.slice(0, 40); const D = this.day(); D.ch.ok += ok; D.ch.n += N; this.save();
        if (ok === N) UI.confetti(.6);
        root.innerHTML = `${head()}<section class="card pad sr-res rise"><div class="ts-score" style="--p:${Math.round(100 * ok / N)}%"><b class="num">${Q.ar(ok)}/${Q.ar(N)}</b></div><h2>${ok === N ? tr('ثبات ممتاز 🌟', 'Excellent 🌟') : ok >= N - 2 ? tr('جيد، راجع ما أخطأت فيه', 'Bien') : tr('هذه مواضع تحتاج تثبيتاً', 'À consolider')}</h2>
          ${res.filter((x) => x.r < 2).length ? `<div class="sr-mist">${res.filter((x) => x.r < 2).map((x) => `<div class="sr-mi"><p>${Q.name(x.s)} ${Q.ar(x.a1)}${x.a2 > x.a1 ? '–' + Q.ar(x.a2) : ''}</p><a href="#/quran/r.${x.s}.${Math.max(1, x.a1 - 1)}.${x.a2}.v">📖 ${tr('راجعها الآن', 'Revoir')}</a></div>`).join('')}</div>` : ''}
          <div class="row-btns"><button type="button" class="btn btn-primary" data-c="again">↺ ${tr('جولة أخرى', 'Encore')}</button><a class="btn btn-ghost" href="#/quran/ch">${tr('التحديات', 'Défis')}</a></div></section>`;
        return;
      }
      let q = null; for (let tries = 0; tries < 8 && !q; tries++) q = await this.build(type, T, pool);
      if (!q) { root.innerHTML = `${head()}<div class="card pad sr-empty"><span>🌱</span><p>${type === 'old' ? tr('لا يوجد محفوظ مرّ عليه 30 يوماً بعد.', 'Aucun acquis de plus de 30 jours.') : tr('محفوظك الحالي لا يكفي لهذا النمط بعد (أو نص السورة غير منزّل).', 'Pas assez de matière pour ce défi.')}</p><a class="btn btn-ghost" href="#/quran/ch">${tr('اختر تحدياً آخر', 'Autre défi')}</a></div>`; return; }
      const record = (r, bad) => {
        qn++; if (r === 2) ok++; res.push({ ...q, r });
        this.event(q.s, q.a1, q.a2, q.k, r); if (r < 2) { (bad && bad.length ? bad.map((w) => w.a) : [q.a1]).forEach((a) => this.ayErr(q.s, a)); }
        const nb = root.querySelector('.qa-qnext'); if (nb) nb.hidden = false;
      };
      root.innerHTML = `${head()}<div class="sr-qprog"><span>${Q.ar(qn + 1)} / ${Q.ar(N)}</span><i style="--p:${Math.round(100 * qn / N)}%"></i></div>
        <section class="card pad rise"><small class="sr-from">${this.CH[q.type][2]} ${tr(...this.CH[q.type].slice(0, 2))} · ${tr('سورة', 'Sourate')} ${Q.name(q.s)}</small>
        ${q.spot ? `<div class="qa-warn">⚠️ ${tr('نص تدريبي مُعدَّل عمداً — ليس نص المصحف. فيه كلمة واحدة في غير موضعها: اضغط عليها.', 'Texte modifié exprès pour l’exercice — pas le texte du Mushaf.')}</div><p class="qa-spot" dir="rtl">${q.shown.map((w, j) => `<button type="button" class="qa-sw" data-w="${j}">${esc(w)}</button>`).join(' ')}</p>` : `<div class="qa-prompt">${q.prompt}</div>`}
        ${q.mcq ? `<div class="sr-opts">${q.opts.map((o, j) => `<button type="button" class="sr-opt qa-opt" data-o="${j}">${esc(o)} …</button>`).join('')}</div>` : ''}
        <div id="qaRB" class="${q.expect ? 'm-paper' : ''}"></div><div class="sr-fb" hidden></div>
        <div class="sr-nav"><span></span><button type="button" class="btn btn-primary qa-qnext" data-c="next" hidden>${qn + 1 < N ? tr('التالي ←', 'Suivant →') : tr('النتيجة ←', 'Résultat →')}</button></div></section>`;
      if (q.expect) this.recallBox(root.querySelector('#qaRB'), q.expect, { onDone: (r, info) => record(r, info?.bad) });
      root.onclick = (e) => {
        const c = e.target.closest('[data-c]'); if (c) { if (c.dataset.c === 'next') next(); if (c.dataset.c === 'again') { qn = 0; ok = 0; res.length = 0; next(); } return; }
        const o = e.target.closest('.qa-opt'); if (o && !o.disabled) { const v = +o.dataset.o, good = v === q.ans; o.classList.add(good ? 'right' : 'wrong'); root.querySelector(`.qa-opt[data-o="${q.ans}"]`).classList.add('right'); $$('.qa-opt', root).forEach((b) => b.disabled = true); const fb = root.querySelector('.sr-fb'); fb.hidden = false; fb.innerHTML = `<b>${good ? tr('أحسنت ✓', 'Bravo ✓') : tr('ليست هي ✗', 'Non ✗')}</b><p class="qa-ctx">${esc(T[q.s][q.a1 - 1])} <span class="m-n">${Q.ar(q.a1)}</span></p>`; root.querySelector('.sr-q, .card')?.classList.add(good ? 'ok' : 'bad'); record(good ? 2 : 0); return; }
        const w = e.target.closest('.qa-sw'); if (w && !w.disabled) { const good = +w.dataset.w === q.pos; $$('.qa-sw', root).forEach((b) => b.disabled = true); root.querySelector(`.qa-sw[data-w="${q.pos}"]`).classList.add('right'); if (!good) w.classList.add('wrong'); const fb = root.querySelector('.sr-fb'); fb.hidden = false; fb.innerHTML = `<b>${good ? tr('أحسنت، هذه هي ✓', 'Bravo ✓') : tr('ليست هي ✗', 'Non ✗')}</b><p>${tr('الصواب في المصحف:', 'Texte exact :')}</p><p class="qa-ctx">${esc(q.orig.join(' '))} <span class="m-n">${Q.ar(q.a1)}</span></p>`; record(good ? 2 : 0); }
      };
    };
    next();
  },

  /* ---------- المتشابهات: محسوبة من نص الرواية نفسه، لا من الذكاء الاصطناعي ---------- */
  mut: null,
  async loadMut() { if (this.mut) return this.mut; try { const d = await (await fetch('quran-mutashabihat.json')).json(); this.mut = d; } catch (e) { this.mut = null; } return this.mut; },
  g2sa(g) { let s = 1; while (s < 114 && Q.off(s + 1) <= g) s++; return [s, g - Q.off(s) + 1]; },
  async pairsOf(s, a) { const m = await this.loadMut(); if (!m) return []; const g = Q.off(s) + a - 1, L = m[Q.riw()] || m.hafs, out = []; L.forEach(([x, y]) => { if (x === g) out.push(this.g2sa(y)); else if (y === g) out.push(this.g2sa(x)); }); await Q.warm(out.map((p) => p[0])); return out; },
  /* فرق على مستوى الكلمات (أطول تسلسل مشترك بعد توحيد الحروف) */
  diff(A, B) {
    const a = A.map((w) => Q.norm(w)), b = B.map((w) => Q.norm(w)), n = a.length, m = b.length, L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const da = new Array(n).fill(true), db = new Array(m).fill(true); let i = 0, j = 0;
    while (i < n && j < m) { if (a[i] === b[j]) { da[i] = db[j] = false; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
    return { a: da, b: db };
  },
  span(flags) { const f = flags.indexOf(true), l = flags.lastIndexOf(true); return f < 0 ? null : [f, l]; },
  async mutash(root, arg) {
    const P = Q.load(), S2 = this.load(), riw = Q.riw();
    const head = (sub) => pageHead('🔀 ' + tr('الآيات المتشابهة', 'Versets similaires'), sub || tr(`مواضع متشابهة محسوبة من نص ${Q.RIWAYAT[riw].ar} نفسه`, 'Calculés à partir du texte de votre riwaya'), '#/quran');
    root.innerHTML = `${head()}<div class="en-loading"><span class="spin"></span></div>`;
    const m = await this.loadMut(); if (!$('#qRoot')) return;
    if (!m) { root.innerHTML = `${head()}<div class="card pad"><p>${tr('تعذّر تحميل فهرس المتشابهات. تحقق من الاتصال مرة واحدة.', 'Index indisponible.')}</p></div>`; return; }
    const L = (m[riw] || m.hafs).map(([x, y]) => [this.g2sa(x), this.g2sa(y)]);
    const isMem = ([s, a]) => (P.mem[s] || 0) >= a;
    let scope = arg && arg.startsWith('s') ? +arg.slice(1) : null, page = 0;
    const list = () => {
      let r = L.filter((p) => (scope ? p[0][0] === scope || p[1][0] === scope : isMem(p[0]) || isMem(p[1])));
      const key = (p) => `${Q.off(p[0][0]) + p[0][1] - 1}-${Q.off(p[1][0]) + p[1][1] - 1}`;
      return r.map((p) => ({ p, k: key(p), c: S2.mt[key(p)]?.e || 0, both: isMem(p[0]) && isMem(p[1]) })).sort((x, y) => y.c - x.c || y.both - x.both);
    };
    const card = async (it, idx) => {
      const [[s1, a1], [s2, a2]] = it.p, t1 = (await Q.text(s1))[a1 - 1].split(/\s+/), t2 = (await Q.text(s2))[a2 - 1].split(/\s+/), d = this.diff(t1, t2);
      const hl = (w, f) => w.map((x, i) => (f[i] ? `<mark class="qa-d">${esc(x)}</mark>` : esc(x))).join(' ');
      const sp1 = this.span(d.a), sp2 = this.span(d.b), ph = (w, sp) => (sp ? w.slice(sp[0], sp[1] + 1).join(' ') : tr('(لا شيء)', '(rien)'));
      return `<article class="qa-mc rise" data-i="${idx}">${it.c ? `<span class="qa-conf">⚠️ ${tr(`خلطتَ بينهما ${Q.ar(it.c)} مرة`, `Confondus ${it.c} fois`)}</span>` : ''}
        <div class="qa-mcols"><div><small>${Q.name(s1)} · ${tr('آية', 'v.')} ${Q.ar(a1)} ${isMem([s1, a1]) ? '✓' : ''}</small><p>${hl(t1, d.a)} <span class="m-n">${Q.ar(a1)}</span></p></div>
          <div><small>${Q.name(s2)} · ${tr('آية', 'v.')} ${Q.ar(a2)} ${isMem([s2, a2]) ? '✓' : ''}</small><p>${hl(t2, d.b)} <span class="m-n">${Q.ar(a2)}</span></p></div></div>
        <p class="qa-exp">💡 ${tr(`في ${Q.name(s1)}: «${esc(ph(t1, sp1))}» — وفي ${Q.name(s2)}: «${esc(ph(t2, sp2))}». ما سواهما متطابق تقريباً.`, `${Q.name(s1)} : « ${esc(ph(t1, sp1))} » — ${Q.name(s2)} : « ${esc(ph(t2, sp2))} ».`)}</p>
        <button type="button" class="btn btn-primary btn-sm" data-mt="train" data-i="${idx}">🎯 ${tr('تدرّب على التمييز', 'S’entraîner')}</button></article>`;
    };
    const draw = async () => {
      const items = list(), per = 8, slice = items.slice(page * per, page * per + per);
      const surOpts = [...new Set(L.flatMap((p) => [p[0][0], p[1][0]]))].sort((x, y) => x - y);
      root.innerHTML = `${head()}<div class="qa-mtop"><select class="input" id="qaMS"><option value="">${tr('في محفوظي', 'Dans mes acquis')} (${Q.ar(L.filter((p) => isMem(p[0]) || isMem(p[1])).length)})</option>${surOpts.map((s) => `<option value="${s}" ${scope === s ? 'selected' : ''}>${Q.ar(s)}. ${Q.name(s)}</option>`).join('')}</select>${items.length ? `<button type="button" class="btn btn-gold btn-sm" data-mt="session">🎯 ${tr('جلسة تدريب', 'Séance')}</button>` : ''}</div>
        <p class="hint">${tr('القائمة مستخرجة آلياً بمقارنة كلمات الآيات في نص روايتك (تطابق كبير مع اختلاف يسير، أو بداية واحدة ثم افتراق). المواضع التي خلطتَ فيها تظهر أولاً.', 'Liste calculée automatiquement en comparant les mots des versets.')}</p>
        <div id="qaML">${items.length ? '<div class="en-loading"><span class="spin"></span></div>' : `<div class="card pad sr-empty"><span>🔀</span><p>${scope ? tr('لا متشابهات مسجّلة لهذه السورة.', 'Aucun.') : tr('لا متشابهات في محفوظك بعد — اختر سورة من القائمة لتتصفح.', 'Choisissez une sourate.')}</p></div>`}</div>
        ${items.length > per ? `<div class="m-bottom"><button type="button" class="btn btn-ghost btn-sm" data-mt="prev" ${page ? '' : 'disabled'}>${tr('→ السابق', '← Préc.')}</button><span class="muted num">${Q.ar(page + 1)}/${Q.ar(Math.ceil(items.length / per))}</span><button type="button" class="btn btn-ghost btn-sm" data-mt="nextp" ${(page + 1) * per < items.length ? '' : 'disabled'}>${tr('التالي ←', 'Suiv. →')}</button></div>` : ''}`;
      if (!items.length) return;
      try { const html = []; for (let i = 0; i < slice.length; i++) html.push(await card(slice[i], page * per + i)); if ($('#qaML')) $('#qaML').innerHTML = html.join(''); }
      catch (e) { if ($('#qaML')) $('#qaML').innerHTML = `<div class="card pad"><p>${tr('تعذّر تحميل نص بعض السور — تحتاج اتصالاً أول مرة.', 'Texte indisponible hors ligne.')}</p></div>`; }
    };
    const train = async (queue) => {
      let n = 0, okc = 0;
      const step = async () => {
        if (!queue.length) { const D = this.day(); D.mt.ok += okc; D.mt.n += n; this.save(); root.innerHTML = `${head()}<section class="card pad sr-res rise"><div class="ts-score" style="--p:${Math.round(100 * okc / Math.max(1, n))}%"><b class="num">${Q.ar(okc)}/${Q.ar(n)}</b></div><h2>${okc === n ? tr('تمييز ممتاز 🌟', 'Parfait 🌟') : tr('المواضع التي أخطأت فيها ستظهر أولاً في المرة القادمة', 'Vos confusions reviendront en premier')}</h2><div class="row-btns"><a class="btn btn-primary" href="#/quran/mt">${tr('العودة للمتشابهات', 'Retour')}</a></div></section>`; return; }
        const it = queue.shift(), side = Math.random() < 0.5 ? 0 : 1, [[s1, a1], [s2, a2]] = it.p, [sA, aA] = side ? [s2, a2] : [s1, a1];
        const t1 = (await Q.text(s1))[a1 - 1].split(/\s+/), t2 = (await Q.text(s2))[a2 - 1].split(/\s+/), d = this.diff(t1, t2);
        let sp1 = this.span(d.a), sp2 = this.span(d.b);
        // إن كان الفرق زيادة في جهة واحدة نوسّع النطاق بكلمة مجاورة ليكون للخيارين نص
        if (!sp1) sp1 = [Math.max(0, (sp2 ? sp2[0] : 0) - 1), Math.max(0, (sp2 ? sp2[0] : 0) - 1)];
        if (!sp2) sp2 = [Math.max(0, sp1[0] - 1), Math.max(0, sp1[0] - 1)];
        const opt1 = t1.slice(sp1[0], sp1[1] + 1).join(' '), opt2 = t2.slice(sp2[0], sp2[1] + 1).join(' ');
        if (Q.norm(opt1) === Q.norm(opt2)) { step(); return; }
        const tw = side ? t2 : t1, sp = side ? sp2 : sp1, right = side ? opt2 : opt1, opts = this.shuffle([opt1, opt2]);
        n++;
        root.innerHTML = `${head(tr('أيّ الصيغتين في هذا الموضع؟', 'Quelle formulation ici ?'))}<section class="card pad rise"><small class="sr-from">${Q.name(sA)} · ${tr('آية', 'v.')} ${Q.ar(aA)}</small>
          <p class="qa-ctx">${esc(tw.slice(0, sp[0]).join(' '))} <span class="qa-blank">……</span> ${esc(tw.slice(sp[1] + 1).join(' '))} <span class="m-n">${Q.ar(aA)}</span></p>
          <div class="sr-opts">${opts.map((o, j) => `<button type="button" class="sr-opt qa-mo" data-o="${j}">${esc(o)}</button>`).join('')}</div><div class="sr-fb" hidden></div>
          <div class="sr-nav"><span></span><button type="button" class="btn btn-primary" data-mt="step" hidden>${tr('التالي ←', 'Suivant →')}</button></div></section>`;
        root.onclick = (e) => {
          const o = e.target.closest('.qa-mo'); if (o && !o.disabled) {
            const good = opts[+o.dataset.o] === right; if (good) okc++;
            $$('.qa-mo', root).forEach((b) => { b.disabled = true; if (opts[+b.dataset.o] === right) b.classList.add('right'); }); if (!good) o.classList.add('wrong');
            const S3 = this.load(), r = S3.mt[it.k] = S3.mt[it.k] || { e: 0, ok: 0 }; good ? r.ok++ : r.e++; if (!good) { this.ayErr(sA, aA); } this.save();
            const fb = root.querySelector('.sr-fb'); fb.hidden = false; fb.innerHTML = `<b>${good ? tr('أحسنت ✓', 'Bravo ✓') : tr('خلطتَ بين الموضعين ✗', 'Confusion ✗')}</b><p>${tr(`في ${Q.name(s1)}: «${esc(opt1)}» · وفي ${Q.name(s2)}: «${esc(opt2)}»`, `${Q.name(s1)} : ${esc(opt1)} · ${Q.name(s2)} : ${esc(opt2)}`)}</p>`;
            root.querySelector('[data-mt="step"]').hidden = false; return;
          }
          if (e.target.closest('[data-mt="step"]')) step();
        };
      };
      step();
    };
    root.onchange = (e) => { if (e.target.id === 'qaMS') { scope = e.target.value ? +e.target.value : null; page = 0; draw(); } };
    root.onclick = (e) => {
      const b = e.target.closest('[data-mt]'); if (!b) return;
      if (b.dataset.mt === 'prev') { page--; draw(); } if (b.dataset.mt === 'nextp') { page++; draw(); }
      if (b.dataset.mt === 'train') train([list()[+b.dataset.i]]);
      if (b.dataset.mt === 'session') { const it = list(); train([...it.filter((x) => x.c), ...this.shuffle(it.filter((x) => !x.c))].slice(0, 6)); }
    };
    onLeave(() => { root.onchange = null; });
    draw();
  },

  /* ---------- دفتر الحفظ وملخص الجلسة ---------- */
  summary(d = dayKey()) {
    const D = this.load().days[d], P = Q.load(); if (!D) return '';
    const ref = (k) => { const [s, a] = k.split(':').map(Number); return `${Q.name(s)} ${Q.ar(a)}`; };
    const revd = (P.rev[d] || []).map((id) => P.log.find((x) => x.id === id)).filter(Boolean);
    const weak = P.log.filter((x) => this.lastR(x) < 2).slice(0, 6), c = Q.chunk();
    const L = [`📓 ملخص جلسة ${d}`, `📖 الرواية: ${Q.RIWAYAT[Q.riw()].ar}`, ''];
    L.push('✅ ماذا حفظت؟'); D.mem.length ? D.mem.forEach(([s, a1, a2]) => L.push(`   • ${Q.name(s)} ${Q.ar(a1)}–${Q.ar(a2)}`)) : L.push('   • لا حفظ جديد');
    L.push('', '🔁 ماذا راجعت؟'); revd.length ? revd.forEach((x) => L.push(`   • ${Q.name(x.s)} ${Q.rng(x)}`)) : L.push('   • لا مراجعة مسجّلة');
    if (D.tas.length) { L.push('', '🎙 التسميع:'); D.tas.forEach((x) => L.push(`   • ${Q.name(x.s)} ${Q.ar(x.a1)}–${Q.ar(x.a2)}: تسلسل ${Q.ar(x.pct)}٪${x.e ? ` · ${Q.ar(x.e)} موضع` : ''}`)); }
    if (D.ch.n || D.mt.n) L.push('', `🎯 التحديات: ${Q.ar(D.ch.ok)}/${Q.ar(D.ch.n)}${D.mt.n ? ` · المتشابهات: ${Q.ar(D.mt.ok)}/${Q.ar(D.mt.n)}` : ''}`);
    L.push('', '⚠️ أين أخطأت؟'); D.err.length ? D.err.slice(0, 12).forEach((k) => L.push(`   • ${ref(k)}`)) : L.push('   • لا أخطاء مسجّلة — بارك الله فيك');
    if (weak.length) { L.push('', '🧱 يحتاج تثبيتاً:'); weak.forEach((x) => L.push(`   • ${Q.name(x.s)} ${Q.rng(x)}`)); }
    L.push('', '➡️ الجلسة القادمة:'); if (c) L.push(`   • حفظ جديد: ${Q.name(c.s)} ${Q.ar(c.a1)}–${Q.ar(c.a2)}`); L.push('   • ابدأ بمراجعة القريب، ثم المواضع التي أخطأت فيها اليوم.');
    return L.join('\n');
  },
  notebook(root, arg) {
    const P = Q.load(), S2 = this.load(), st = this.stats();
    let q = '';
    const full = Object.entries(P.mem).filter(([s, n]) => n >= Q.META[s - 1].c).map(([s]) => +s), part = Object.entries(P.mem).filter(([s, n]) => n && n < Q.META[s - 1].c);
    const master = P.log.filter((x) => this.level(x) >= 6), stable = P.log.filter((x) => this.level(x) === 5);
    const errs = Object.entries(S2.ay).filter(([, v]) => v.e).sort((a, b) => b[1].e - a[1].e).slice(0, 10);
    const conf = Object.entries(S2.mt).filter(([, v]) => v.e).sort((a, b) => b[1].e - a[1].e).slice(0, 8);
    const lastT = (P.tasmee || [])[0], c = Q.chunk();
    const perWeek = (P.plan?.newDays?.length || 5) * (P.plan?.unit === 'ayah' ? (P.plan?.daily || 5) : 15);
    const leftSur = c ? Q.META[c.s - 1].c - c.a1 + 1 : 0, eta = perWeek ? Math.ceil(leftSur / perWeek) : 0;
    const sum = this.summary();
    const draw = () => {
      const notes = S2.notes.filter((n) => !q || n.t.includes(q));
      root.innerHTML = `${pageHead('📓 ' + tr('دفتر الحفظ', 'Cahier de mémorisation'), tr('متابعتك وملاحظاتك في مكان واحد', 'Suivi et notes'), '#/quran')}
        ${sum ? `<section class="card pad rise ${arg === 'today' ? 'qa-hl' : ''}"><h3 class="q-h3" style="margin-top:0">🗒 ${tr('ملخص جلسة اليوم', 'Résumé du jour')}</h3><pre class="qa-sum" id="qaSum">${esc(sum)}</pre>
          <div class="sr-ntools"><button type="button" class="chip" data-nb="copy">📋 ${tr('نسخ', 'Copier')}</button><button type="button" class="chip" data-nb="print">🖨 ${tr('طباعة', 'Imprimer')}</button><button type="button" class="chip" data-nb="keep">💾 ${tr('احفظه في ملاحظاتي', 'Garder')}</button></div></section>` : ''}
        <div class="sr-stats rise"><div><b class="num">${Q.ar(full.length)}</b><span>${tr('سورة كاملة', 'sourates')}</span></div><div><b class="num">${Q.ar(st.mastA)}</b><span>${tr('آية متقنة', 'v. maîtrisés')}</span></div><div><b class="num">${lastT ? new Date(lastT.at).toLocaleDateString(lang() === 'ar' ? 'ar' : 'fr') : '—'}</b><span>${tr('آخر تسميع', 'Dernière récitation')}</span></div></div>
        <h3 class="sr-h3">📚 ${tr('السور التي أحفظها', 'Mes sourates')}</h3><div class="card pad qa-tags">${full.map((s) => `<span class="qa-t ok">${Q.name(s)}</span>`).join('')}${part.map(([s, n]) => `<span class="qa-t">${Q.name(+s)} ١–${Q.ar(n)}</span>`).join('') || `<span class="muted">${tr('لا شيء بعد', 'Rien encore')}</span>`}</div>
        ${master.length || stable.length ? `<h3 class="sr-h3">🌟 ${tr('المقاطع المتقنة والثابتة', 'Passages maîtrisés')}</h3><div class="card pad qa-tags">${master.map((x) => `<span class="qa-t m">${Q.name(x.s)} ${Q.rng(x)}</span>`).join('')}${stable.map((x) => `<span class="qa-t s">${Q.name(x.s)} ${Q.rng(x)}</span>`).join('')}</div>` : ''}
        <h3 class="sr-h3">⚠️ ${tr('آيات أخطئ فيها كثيراً', 'Versets fragiles')}</h3><div class="card list">${errs.length ? errs.map(([k, v]) => { const [s, a] = k.split(':').map(Number); return `<a class="row" href="#/quran/r.${s}.${Math.max(1, a - 1)}.${Math.min(Q.META[s - 1].c, a + 1)}.v"><span class="ri num">${Q.ar(v.e)}×</span><div class="rt"><b>${Q.name(s)} · ${tr('آية', 'v.')} ${Q.ar(a)}</b><span>${tr(`نجحت ${Q.ar(v.ok)} مرة · آخر مرة ${v.last}`, `${v.ok} réussites`)}</span></div>${ic('chev', 18, 'class="flip"')}</a>`; }).join('') : `<p class="pad muted">${tr('لا شيء — بارك الله فيك', 'Rien')}</p>`}</div>
        ${conf.length ? `<h3 class="sr-h3">🔀 ${tr('مواضع التشابه التي أخلط بينها', 'Confusions')}</h3><div class="card list">${conf.map(([k, v]) => { const [g1, g2] = k.split('-').map(Number), [s1, a1] = this.g2sa(g1), [s2, a2] = this.g2sa(g2); return `<a class="row" href="#/quran/mt.s${s1}"><span class="ri num">${Q.ar(v.e)}×</span><div class="rt"><b>${Q.name(s1)} ${Q.ar(a1)} ↔ ${Q.name(s2)} ${Q.ar(a2)}</b></div></a>`; }).join('')}</div>` : ''}
        <h3 class="sr-h3">🎯 ${tr('نتائج الاختبارات', 'Résultats')}</h3><div class="card list">${[...(P.tasmee || []).slice(0, 4).map((x) => ({ at: x.at, t: `🎙 ${Q.name(x.s)} ${Q.ar(x.a1)}–${Q.ar(x.a2)}`, v: `${Q.ar(x.pct)}٪` })), ...S2.tests.slice(0, 4).map((x) => ({ at: x.at, t: `${this.CH[x.k]?.[2] || '🎯'} ${tr(...(this.CH[x.k] || ['', '']).slice(0, 2))}`, v: `${Q.ar(x.ok)}/${Q.ar(x.n)}` }))].sort((a, b) => b.at - a.at).map((x) => `<div class="row"><div class="rt"><b>${x.t}</b><span>${new Date(x.at).toLocaleDateString(lang() === 'ar' ? 'ar' : 'fr')}</span></div><b class="num">${x.v}</b></div>`).join('') || `<p class="pad muted">${tr('لا نتائج بعد', 'Aucun')}</p>`}</div>
        <h3 class="sr-h3">🧭 ${tr('أهدافي القادمة', 'Mes prochains objectifs')}</h3><div class="card pad"><p>${c ? tr(`التالي: ${Q.name(c.s)} من الآية ${Q.ar(c.a1)}. إتمام السورة بإذن الله خلال نحو ${Q.ar(Math.max(1, eta))} أسبوع بوتيرتك الحالية.`, `Suivant : ${Q.name(c.s)} v.${c.a1} — environ ${Math.max(1, eta)} semaine(s).`) : tr('أتممت خطتك — ركّز على الإتقان والمراجعة.', 'Plan terminé.')}</p></div>
        <h3 class="sr-h3">✍️ ${tr('ملاحظاتي', 'Mes notes')}</h3>
        <div class="qa-nadd"><textarea class="input" id="qaNT" rows="2" dir="rtl" placeholder="${tr('ملاحظة: موضع أتوقف فيه، فائدة، هدف…', 'Une note…')}"></textarea><button type="button" class="btn btn-primary" data-nb="add">${tr('أضف', 'Ajouter')}</button></div>
        <input class="input qa-ns" id="qaNS" type="search" dir="rtl" placeholder="🔎 ${tr('ابحث في ملاحظاتك', 'Rechercher')}" value="${esc(q)}">
        <div class="qa-notes">${notes.map((n) => `<div class="qa-note" data-id="${n.id}"><div class="qa-nmeta">${new Date(n.at).toLocaleString(lang() === 'ar' ? 'ar' : 'fr')}${n.tag === 'sum' ? ' · 🗒' : ''}</div><textarea class="input" rows="${Math.min(12, n.t.split('\n').length + 1)}" dir="rtl">${esc(n.t)}</textarea><div class="sr-ntools"><button type="button" class="chip" data-nb="save">💾</button><button type="button" class="chip" data-nb="ncopy">📋</button><button type="button" class="chip" data-nb="del">🗑</button></div></div>`).join('') || `<p class="muted pad">${q ? tr('لا نتائج', 'Aucun résultat') : tr('لا ملاحظات بعد', 'Aucune note')}</p>`}</div>`;
    };
    const copy = async (t) => { try { await navigator.clipboard.writeText(t); UI.toast(tr('نُسخ ✓', 'Copié ✓')); } catch (e) {} };
    root.oninput = (e) => { if (e.target.id === 'qaNS') { q = e.target.value.trim(); const pos = e.target.selectionStart; draw(); const i = $('#qaNS'); i.focus(); i.setSelectionRange(pos, pos); } };
    root.onclick = (e) => {
      const b = e.target.closest('[data-nb]'); if (!b) return; const k = b.dataset.nb, box = b.closest('.qa-note'), id = box?.dataset.id;
      if (k === 'copy') copy(sum);
      if (k === 'print') { const w = window.open('', '_blank'); if (w) { w.document.write(`<html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>ملخص الجلسة</title><style>body{font-family:Amiri,serif;white-space:pre-wrap;line-height:1.9;padding:24px;font-size:15px}</style></head><body>${esc(sum)}</body></html>`); w.document.close(); w.print(); } }
      if (k === 'keep') { S2.notes.unshift({ id: uid(), at: Date.now(), t: sum, tag: 'sum' }); this.save(); UI.toast(tr('حُفظ ✓', 'Enregistré ✓')); draw(); }
      if (k === 'add') { const t2 = $('#qaNT').value.trim(); if (!t2) return; S2.notes.unshift({ id: uid(), at: Date.now(), t: t2 }); this.save(); draw(); }
      if (k === 'save') { const n = S2.notes.find((x) => x.id === id); n.t = box.querySelector('textarea').value; n.at = Date.now(); this.save(); UI.toast(tr('حُفظ ✓', 'Enregistré ✓')); }
      if (k === 'ncopy') copy(box.querySelector('textarea').value);
      if (k === 'del') { S2.notes = S2.notes.filter((x) => x.id !== id); this.save(); draw(); }
    };
    onLeave(() => { root.oninput = null; });
    draw();
  },

  /* ---------- لوحة الإتقان (تُضاف أعلى صفحة التقدّم) ---------- */
  dashboard() {
    const P = Q.load(), st = this.stats(), mem = st.mem;
    const juz = Q.JUZ.map(([s, a], i) => { const [s2, a2] = Q.JUZ[i + 1] || [115, 1]; let tot = 0, m = 0, ma = 0; for (let k = s; k <= Math.min(114, s2); k++) { const from = k === s ? a : 1, to = k === s2 ? a2 - 1 : Q.META[k - 1].c; if (to < from) continue; tot += to - from + 1; m += Math.max(0, Math.min(to, P.mem[k] || 0) - from + 1); P.log.filter((x) => x.s === k && this.level(x) >= 5).forEach((x) => { ma += Math.max(0, Math.min(to, x.a2) - Math.max(from, x.a1) + 1); }); } return { m: m / tot, ma: ma / tot }; });
    const tas = (P.tasmee || []).slice(0, 30), tasR = tas.length ? Math.round(tas.reduce((a, x) => a + x.pct, 0) / tas.length) : null;
    const errs = Object.entries(this.load().ay).filter(([, v]) => v.e).sort((a, b) => b[1].e - a[1].e).slice(0, 5);
    let planned = 0, did = 0; for (let k = 0; k < 30; k++) { const d = new Date(); d.setDate(d.getDate() - k); if (P.plan?.newDays?.includes(d.getDay())) { planned++; if (P.days[dayKey(d)]) did++; } }
    const sessions = new Set([...Object.keys(P.days), ...Object.keys(this.load().days)]).size;
    const dueA = [...Q.near(), ...Q.far()].filter((x) => !Q.reviewed(x.id)).reduce((a, x) => a + x.a2 - x.a1 + 1, 0);
    const seg = (v, c, l) => (v ? `<i style="flex:${v};background:${c}" title="${l}: ${v}"></i>` : '');
    return `<section class="card pad rise qa-dash"><h3 class="q-h3" style="margin-top:0">🕋 ${tr('لوحة الإتقان', 'Tableau de maîtrise')}</h3>
      <div class="qa-split">${seg(st.newA, this.LVC[2], 'حفظ جديد')}${seg(st.recA, this.LVC[3], 'مستظهر')}${seg(st.stabA, this.LVC[5], 'ثابت')}${seg(st.mastA, this.LVC[6], 'متقن')}${seg(Math.max(0, mem ? 0 : 1), 'var(--surface-3)', '')}</div>
      <div class="qa-leg"><span><i style="background:${this.LVC[2]}"></i>${tr('حفظ جديد', 'Nouveau')} <b class="num">${Q.ar(st.newA)}</b></span><span><i style="background:${this.LVC[3]}"></i>${tr('مستظهر', 'Récité')} <b class="num">${Q.ar(st.recA)}</b></span><span><i style="background:${this.LVC[5]}"></i>${tr('ثابت', 'Consolidé')} <b class="num">${Q.ar(st.stabA)}</b></span><span><i style="background:${this.LVC[6]}"></i>${tr('متقن', 'Maîtrisé')} <b class="num">${Q.ar(st.mastA)}</b></span></div>
      <p class="hint">${tr('النِّسب بالآيات. «متقن» لا يُمنح بنجاح واحد: يحتاج نجاحاً متكرراً في أيام مختلفة على مدى شهر بأنواع اختبار مختلفة، ويُعاد تصنيفه عند ظهور ضعف.', 'En versets. « Maîtrisé » exige des réussites répétées sur un mois.')}</p>
      <div class="sr-stats"><div><b class="num">${Q.ar(Math.round(1000 * mem / Q.TOTAL) / 10)}٪</b><span>${tr('محفوظ من القرآن', 'mémorisé')}</span></div><div><b class="num">${Q.ar(Math.round(1000 * st.mastA / Q.TOTAL) / 10)}٪</b><span>${tr('متقن', 'maîtrisé')}</span></div><div><b class="num">${Q.ar(dueA)}</b><span>${tr('آية للمراجعة اليوم', 'à réviser')}</span></div>
        <div><b class="num">${Q.ar(juz.filter((x) => x.m >= 1).length)}/${Q.ar(juz.filter((x) => x.ma >= 1).length)}</b><span>${tr('أجزاء محفوظة/متقنة', 'juz mém./maîtr.')}</span></div><div><b class="num">${Q.ar(st.stab)}٪</b><span>${tr('ثبات الحفظ', 'stabilité')}</span></div><div><b class="num">${tasR === null ? '—' : Q.ar(tasR) + '٪'}</b><span>${tr('نجاح التسميع', 'récitation')}</span></div>
        <div><b class="num">${Q.ar(sessions)}</b><span>${tr('جلسة', 'séances')}</span></div><div><b class="num">${planned ? Q.ar(Math.round(100 * did / planned)) + '٪' : '—'}</b><span>${tr('الالتزام (30 يوماً)', 'assiduité')}</span></div><div><b class="num">${Q.ar(st.weak.length)}</b><span>${tr('مقاطع ضعيفة', 'fragiles')}</span></div></div>
      ${errs.length ? `<p class="sm"><b>${tr('أكثر المواضع خطأً:', 'Erreurs fréquentes :')}</b> ${errs.map(([k, v]) => { const [s, a] = k.split(':').map(Number); return `${Q.name(s)} ${Q.ar(a)} (${Q.ar(v.e)})`; }).join(' · ')}</p>` : ''}
      <p class="hint">${tr('«ثبات الحفظ» متوسط مستويات الإتقان لكل آية محفوظة. «نجاح التسميع» يقيس صحة تسلسل الكلمات فقط، لا التجويد.', 'La stabilité = moyenne des niveaux. La récitation mesure l’enchaînement des mots, pas le tajwid.')}</p></section>`;
  },

  /* ---------- المدرّب الذكي (اختياري، لا يتوقف عليه شيء) ---------- */
  ask(ctxSeg) {
    const P = Q.load(), st = this.stats(), S2 = this.load(), hist = this._hist = this._hist || [];
    const errs = Object.entries(S2.ay).filter(([, v]) => v.e).sort((a, b) => b[1].e - a[1].e).slice(0, 8).map(([k, v]) => { const [s, a] = k.split(':').map(Number); return `${Q.name(s)}:${a} (${v.e} أخطاء)`; });
    const conf = Object.entries(S2.mt).filter(([, v]) => v.e).slice(0, 6).map(([k]) => { const [g1, g2] = k.split('-').map(Number), x = this.g2sa(g1), y = this.g2sa(g2); return `${Q.name(x[0])}:${x[1]} ↔ ${Q.name(y[0])}:${y[1]}`; });
    const c = Q.chunk();
    const sys = `أنت «مدرّب الحفظ» في أكاديمية إتقان القرآن داخل تطبيق ارتقِ: مدرّب شخصي هادئ ومشجّع دون مبالغة.
قواعد لا تُخالف أبداً:
1) لا تكتب نص أي آية ولا جزءاً من آية، ولا تقتبس القرآن مطلقاً: أشر إلى المواضع بالسورة ورقم الآية فقط (مثل: البقرة: 255). التطبيق يعرض النص من مصدر موثوق.
2) لا تخترع أحاديث ولا تنسب تفسيراً إلى مفسّر بعينه بنصّه. عند شرح المعنى العام أو المفردات قل: «المعنى إجمالاً كما في كتب التفسير المعتمدة كالتفسير الميسّر وتفسير السعدي» بإيجاز، وانصح بالرجوع إليها.
3) رواية المستخدم: ${Q.RIWAYAT[Q.riw()].ar}. لا تخلط بين الروايات، ولا تتكلم في الفروق بينها إلا إن سُئلت، ومع التحفّظ.
4) لا تحكم على التجويد أو المخارج أبداً؛ التطبيق يقيس تسلسل الكلمات فقط. انصح بالعرض على شيخ متقن للتجويد.
5) اقترح طرقاً عملية: التكرار، الربط، الإخفاء التدريجي، التحديات الموجودة في التطبيق (#/quran/ch)، المتشابهات (#/quran/mt)، الجلسة الموجّهة، المراجعة.
6) اكتب بعربية فصيحة سهلة (أو بلغة المستخدم)، وبإيجاز وتنظيم Markdown.
بيانات المستخدم: محفوظه ${st.mem} آية (جديد ${st.newA}، مستظهر ${st.recA}، ثابت ${st.stabA}، متقن ${st.mastA})؛ ثبات الحفظ ${st.stab}٪؛ وقته اليومي ≈ ${this.minutes()} دقيقة؛ خطته: ${P.plan ? `${P.plan.daily} ${P.plan.unit} في أيام ${P.plan.newDays.join(',')}` : 'لا خطة'}؛ المقطع الحالي: ${c ? `${Q.name(c.s)} ${c.a1}-${c.a2}` : '—'}؛ ${ctxSeg ? `يسأل عن: ${Q.name(ctxSeg.s)} ${ctxSeg.a1}-${ctxSeg.a2}؛ ` : ''}أكثر الآيات خطأً: ${errs.join('، ') || 'لا شيء'}؛ متشابهات يخلط بينها: ${conf.join('، ') || 'لا شيء'}؛ مقاطع ضعيفة: ${st.weak.slice(0, 6).map((x) => `${Q.name(x.s)} ${x.a1}-${x.a2}`).join('، ') || 'لا شيء'}.`;
    const chips = [[tr('كيف أحفظ مقطع اليوم؟', 'Comment mémoriser ?'), 'اقترح لي طريقة عملية مفصّلة لحفظ مقطع اليوم حسب طوله ووقتي.'], [tr('حلّل أخطائي', 'Analyse mes erreurs'), 'حلّل أخطائي السابقة ومواضع ضعفي، وما خطة علاجها هذا الأسبوع؟'], [tr('تدريب المتشابهات', 'Versets similaires'), 'اقترح تدريبات على المتشابهات التي أخلط بينها.'], [tr('خطة مراجعة', 'Plan de révision'), 'اقترح خطة مراجعة واقعية لمحفوظي حسب وقتي دون أن أُرهق.'], [tr('المعنى العام', 'Sens général'), 'أعطني المعنى العام لمقطع اليوم باختصار شديد ليعينني على الحفظ، مع شرح مفردتين صعبتين، دون نقل نص الآيات.'], [tr('انقطعت أياماً', 'J’ai décroché'), 'انقطعت عدة أيام. كيف أعود دون أن أُثقل على نفسي؟']];
    UI.modal({
      title: `🤖 ${tr('مدرّب الحفظ', 'Coach de mémorisation')}`, className: 'sr-askm',
      body: `<div class="sr-chat" id="qaChat">${hist.length ? hist.map((m) => `<div class="sr-m ${m.role}">${m.role === 'model' ? `<div class="md">${MD.render(m.text)}</div>` : esc(m.text)}</div>`).join('') : `<p class="muted sm">${tr('المدرّب يقترح ويحلّل ويشجّع، ولا يكتب نص القرآن ولا يحكم على التجويد. كل الحفظ والمراجعة يعملان دونه.', 'Le coach conseille ; il n’écrit pas le texte coranique et ne juge pas le tajwid.')}</p>`}</div>
        <div class="chip-row sr-achips">${chips.map(([l, q2]) => `<button type="button" class="chip sm" data-q="${esc(q2)}">${l}</button>`).join('')}</div>
        <div class="sr-ain"><textarea class="input" id="qaAsk" rows="2" dir="rtl" placeholder="${tr('اكتب سؤالك…', 'Votre question…')}"></textarea><button type="button" class="btn btn-primary" id="qaSend" aria-label="${tr('إرسال', 'Envoyer')}">${ic('chev', 20, lang() === 'ar' ? 'class="flip"' : '')}</button></div>
        ${AI.hasKey() ? '' : `<p class="hint">${tr('يحتاج المدرّب مفتاح Gemini المجاني (من صفحة صاحبي)؛ يبقى على جهازك فقط.', 'Nécessite votre clé Gemini gratuite.')}</p>`}`,
      onMount: (m) => {
        const chat = m.querySelector('#qaChat'), inp = m.querySelector('#qaAsk'), btn = m.querySelector('#qaSend');
        const send = async (text) => {
          text = String(text || '').trim(); if (!text || btn.disabled) return;
          if (!AI.hasKey()) { UI.toast(tr('أضف مفتاح Gemini من صفحة صاحبي أولاً', 'Ajoutez votre clé Gemini'), 'error'); return; }
          if (!hist.length) chat.innerHTML = '';
          hist.push({ role: 'user', text }); chat.insertAdjacentHTML('beforeend', `<div class="sr-m user">${esc(text)}</div>`);
          const box = document.createElement('div'); box.className = 'sr-m model'; box.innerHTML = '<span class="spin"></span>'; chat.appendChild(box); chat.scrollTop = chat.scrollHeight; inp.value = ''; btn.disabled = true;
          try { let acc = ''; const out = await AI.generate({ tool: 'quran', system: sys, messages: hist.slice(-10).map((x) => ({ role: x.role, text: x.text })), onDelta: (d) => { acc += d; box.innerHTML = `<div class="md">${MD.render(acc)}</div>`; chat.scrollTop = chat.scrollHeight; } }); const txt = out || acc; hist.push({ role: 'model', text: txt }); box.innerHTML = `<div class="md">${MD.render(txt)}</div>`; }
          catch (e) { hist.pop(); box.remove(); chat.lastElementChild?.remove(); if (e?.kind !== 'douro') UI.toast(e?.kind === 'nokey' ? tr('أضف مفتاح Gemini', 'Clé requise') : (e?.message || tr('الخدمة غير متاحة الآن — الحفظ يعمل دونها', 'Service indisponible')), 'error'); }
          btn.disabled = false; chat.scrollTop = chat.scrollHeight;
        };
        btn.onclick = () => send(inp.value);
        inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(inp.value); } });
        m.querySelector('.sr-achips').addEventListener('click', (e) => { const ch = e.target.closest('[data-q]'); if (ch) send(ch.dataset.q); });
      }
    });
  },
});
Mod.ready('quran');
