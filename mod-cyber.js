/* ارتقِ v4.30.0 — وحدة خاصة: أكاديمية الأمن السيبراني (تُحمَّل فقط بعد التفعيل من الإعدادات) */
(() => { const s = document.createElement('style'); s.dataset.mod = 'cyber'; s.textContent = ".sr-hero{display:flex;align-items:center;gap:16px;padding:18px;border-radius:22px;margin-bottom:12px;color:#F6F1E3;\n  background:radial-gradient(120% 140% at 100% 0%,#2E7D68 0%,#17483D 55%,#0F2F29 100%);box-shadow:0 14px 34px -18px rgba(15,47,41,.8);position:relative;overflow:hidden}.sr-hero::after{content:\"\";position:absolute;inset:auto -40px -60px auto;width:180px;height:180px;border-radius:50%;border:1px solid rgba(232,200,110,.25);box-shadow:0 0 0 18px rgba(232,200,110,.06),0 0 0 40px rgba(232,200,110,.04)}.sr-hi{display:flex;flex-direction:column;gap:4px;min-width:0;position:relative;z-index:1}.sr-hi b{font-size:19px}.sr-hi span{font-size:13px;opacity:.85}.sr-steps{display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin-top:6px;font-size:11.5px}.sr-steps i{font-style:normal;padding:2px 8px;border-radius:99px;background:rgba(255,255,255,.1);opacity:.65}.sr-steps i.on{background:#E8C86E;color:#1B2B26;opacity:1;font-weight:700}.sr-steps em{font-style:normal;opacity:.5}.sr-next{display:flex;align-items:center;gap:12px;padding:14px 16px;border-radius:18px;background:var(--surface);border:1px solid var(--line);margin-bottom:10px;color:var(--text);box-shadow:var(--shadow-sm,0 2px 8px rgba(0,0,0,.05))}.sr-next>span{width:44px;height:44px;flex:none;border-radius:14px;display:grid;place-items:center;font-size:18px;color:#fff;background:linear-gradient(160deg,#2E7D68,#17483D)}.sr-next div{flex:1;display:flex;flex-direction:column;min-width:0}.sr-next small{color:var(--brand);font-weight:700;font-size:12px}.sr-next b{font-size:16px}.sr-next em{font-style:normal;color:var(--muted);font-size:12.5px}.sr-next.done>span{background:linear-gradient(160deg,#E8C86E,#B8860B)}.sr-unit{padding:4px 10px 10px}.sr-les{display:flex;align-items:center;gap:10px;padding:9px 8px;border-radius:12px;color:var(--text)}.sr-les:hover{background:var(--surface-2)}.sr-les.cur{background:color-mix(in srgb,var(--brand) 9%,transparent);box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--brand) 40%,transparent)}.sr-dot{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;flex:none;font-size:13px;font-weight:700;background:var(--surface-2);color:var(--muted)}.sr-les.l1 .sr-dot,.sr-les.l2 .sr-dot{background:#E8F5EF}.sr-les.l3 .sr-dot{background:#FDF3D7}.sr-les.l4 .sr-dot{background:#E8C86E}.sr-les div{flex:1;display:flex;flex-direction:column;min-width:0}.sr-les b{font-size:14px;font-weight:600}.sr-les small{color:var(--muted);font-size:11.5px}.sr-les em{font-style:normal;font-size:11.5px;color:var(--muted);white-space:nowrap}.sr-note{margin:14px 4px}.sr-bar{height:6px;border-radius:99px;background:var(--surface-3);overflow:hidden;margin:2px 0 8px}.sr-bar i{display:block;height:100%;background:linear-gradient(90deg,#2E7D68,#E8C86E);transition:width .35s}.sr-crumbs{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;margin-bottom:10px;padding-bottom:2px}.sr-crumbs::-webkit-scrollbar{display:none}.sr-crumbs button{flex:none;padding:4px 10px;border-radius:99px;font-size:12px;background:var(--surface);border:1px solid var(--line);color:var(--muted)}.sr-crumbs button.past{color:var(--brand);border-color:color-mix(in srgb,var(--brand) 35%,transparent)}.sr-crumbs button.on{background:var(--brand);color:#fff;border-color:transparent}.sr-crumbs button[disabled]{opacity:.45}.sr-card{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:18px;margin-bottom:12px}.sr-card h2{font-size:18px;margin:0 0 10px}.sr-meta{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}.sr-meta span{padding:4px 10px;border-radius:99px;background:var(--surface-2);font-size:12.5px}.sr-meta .good{color:#15803D}.sr-lead{font-size:16.5px;line-height:1.9}.sr-plan{margin-top:12px;padding:12px 14px;border-radius:14px;background:var(--surface-2)}.sr-plan ul{margin:6px 0 0;padding-inline-start:20px;line-height:1.9}.sr-qq{font-size:16.5px;font-weight:700;line-height:1.8;margin:6px 0 12px}.sr-opts.tf{flex-direction:row}.sr-opts.tf .sr-opt{flex:1;text-align:center}[data-theme=\"dark\"] .sr-les.l1 .sr-dot,[data-theme=\"dark\"] .sr-les.l2 .sr-dot{background:#173A32}[data-theme=\"dark\"] .sr-les.l3 .sr-dot{background:#3A3017}.cy-rules{padding-inline-start:20px;line-height:1.9;margin:6px 0}\n.cy-en{display:block;font-size:11.5px;color:var(--muted);font-family:ui-monospace,Menlo,Consolas,monospace;text-align:start}\n.sr-les.cy-pend{opacity:.7;cursor:default}\n.cy-goal{cursor:default}\n.cy-terms{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px}\n.cy-terms>div{display:flex;flex-direction:column;padding:10px 12px;border-radius:12px;background:var(--surface-2)}\n.cy-terms b{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13px;color:var(--brand)}.cy-terms small{color:var(--muted);line-height:1.6}\n.cy-code{display:flex;flex-direction:column;gap:6px;margin:8px 0}\n.cy-code>div{display:flex;flex-direction:column;gap:2px;padding:8px 10px;border-radius:10px;background:var(--surface-2)}\n.cy-code code,.cy-steps code,.cy-q code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13px;direction:ltr;unicode-bidi:isolate;text-align:left}\n.cy-code span{font-size:13px;color:var(--muted)}\n.cy-ref{display:block;margin-top:6px;font-size:13px;color:var(--brand)}\n.cy-vbox{position:relative;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:#0b1220;margin-bottom:8px;cursor:pointer}\n.cy-vbox img{width:100%;height:100%;object-fit:cover;opacity:.85}.cy-vbox iframe{width:100%;height:100%;border:0}\n.cy-play{position:absolute;inset:0;margin:auto;width:max-content;height:max-content;padding:10px 18px;border-radius:99px;border:none;background:rgba(0,0,0,.6);color:#fff;font:inherit;font-weight:700;cursor:pointer}\n.cy-vt{display:block;line-height:1.6}\n.cy-inrow{display:flex;gap:6px}.cy-inrow .input{flex:1}\n.cy-mist{padding:8px 12px;border-radius:12px;background:var(--surface-2);margin-bottom:8px}.cy-mist p{margin:0 0 4px;line-height:1.8}\n.cy-mist .bad{color:var(--danger)}.cy-mist .good,.cy-gate .good{color:var(--ok)}\n.cy-sim{font-size:12.5px;line-height:1.7;padding:8px 10px;border-radius:10px;background:color-mix(in srgb,var(--warn,#d97706) 12%,var(--surface));margin-bottom:10px}\n.cy-steps{padding-inline-start:20px;margin:0 0 10px;line-height:1.8}\n.cy-steps li{opacity:.6}.cy-steps li.cur{opacity:1;font-weight:700}.cy-steps li.done{opacity:.85;color:var(--ok)}.cy-steps li.done span::before{content:\"✓ \"}\n.cy-steps details{font-weight:400;font-size:12.5px}\n.cy-term{background:#0b1220;color:#d7e3f4;border-radius:12px;padding:10px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13px;text-align:left}\n.cy-term pre{margin:0;max-height:260px;overflow:auto;white-space:pre;font:inherit;font-size:12px;line-height:1.5}\n.cy-line{display:flex;gap:6px;align-items:center;margin-top:6px}.cy-line span{color:#7ee787;white-space:nowrap}\n.cy-line input{flex:1;min-width:0;background:transparent;border:none;outline:none;color:inherit;font:inherit;caret-color:#7ee787}\n.cy-gate{list-style:none;padding:0;margin:6px 0 12px;line-height:1.9}\n\n.cy-week{display:flex;gap:5px;margin-top:8px}.cy-week i{width:14px;height:14px;border-radius:50%;border:1.5px solid rgba(255,255,255,.35)}.cy-week i.on{background:#E8C86E;border-color:#E8C86E}.cy-week i.today{outline:2px solid rgba(255,255,255,.55);outline-offset:1px}\n.cy-ev{background:var(--surface-2);border-radius:12px;padding:10px 12px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12px;line-height:1.6;overflow-x:auto;white-space:pre;text-align:left;margin:0 0 10px}\n.cy-card{display:flex;flex-direction:column;gap:4px;padding:12px 14px;border-radius:14px;background:var(--surface-2);border:1px solid var(--line);margin:8px 0}.cy-card small{color:var(--muted)}.cy-card em{font-style:normal;font-size:12px;color:var(--muted);text-align:left}\n.cy-badges{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px}.cy-badges>div{display:flex;flex-direction:column;align-items:center;text-align:center;gap:2px;padding:12px 8px;border-radius:14px;background:var(--surface-2);opacity:.6}.cy-badges>div.on{opacity:1;border:1px solid var(--line)}.cy-badges span{font-size:26px}.cy-badges small{color:var(--muted);font-size:12px;line-height:1.5}\n.cy-hintp{margin:6px 0;padding:8px 12px;border-radius:12px;background:var(--surface-2)}\n.cy-hint summary{cursor:pointer;color:var(--muted);font-size:13px}\n.cy-tools{display:flex;justify-content:flex-end;gap:6px;margin:6px 0}\n.cy-plan{list-style:none;margin:10px 0 0;padding:0;display:flex;flex-direction:column;gap:6px}.cy-plan a{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:14px;background:var(--surface-2);color:var(--text)}.cy-plan a>span{font-size:20px}.cy-plan b{display:block;font-size:14.5px}.cy-plan small{color:var(--muted);font-size:12.5px}\n.cy-menu{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin-bottom:12px}.cy-menu a{position:relative;display:flex;align-items:center;gap:8px;padding:12px;border-radius:16px;background:var(--surface);border:1px solid var(--line);color:var(--text)}.cy-menu a span{font-size:20px}.cy-menu a b{font-size:14px}.cy-menu em{position:absolute;top:6px;inset-inline-end:8px;font-style:normal;font-size:11px;font-weight:800;background:var(--brand);color:#fff;border-radius:99px;padding:1px 7px}\n.cy-lbl{display:flex;flex-direction:column;gap:4px;font-size:13px;color:var(--muted);margin-bottom:10px}.cy-warn{color:var(--danger);font-weight:700;font-size:13.5px}\n.cy-note{cursor:pointer}.cy-note .md{max-height:9.5em;overflow:hidden}\n.cy-bar{display:grid;grid-template-columns:minmax(110px,auto) 1fr 44px;align-items:center;gap:10px;margin:8px 0}.cy-bar span{font-size:13.5px}.cy-bar>div{height:8px;border-radius:99px;background:var(--surface-2);overflow:hidden}.cy-bar i{display:block;height:100%;background:var(--brand);border-radius:99px}.cy-bar b{font-size:13px;text-align:end}\n.cy-legend{display:flex;flex-wrap:wrap;gap:10px;font-size:12px;color:var(--muted);margin-bottom:8px}\n.cy-mrow{padding:10px 0;border-top:1px solid var(--line)}.cy-mh{display:flex;justify-content:space-between;gap:8px;align-items:baseline}.cy-mh b{font-size:14px}.cy-mh small{color:var(--muted);font-size:12px;white-space:nowrap}\n.cy-cells{display:flex;flex-wrap:wrap;gap:4px;margin:8px 0}.cy-cells>*{width:26px;height:26px;border-radius:8px;display:grid;place-items:center;font-size:13px;background:var(--surface-2);color:var(--muted)}.cy-cells .c3{background:color-mix(in srgb,var(--ok) 18%,var(--surface))}.cy-cells .c2{background:color-mix(in srgb,var(--brand) 14%,var(--surface))}\n.cy-xq .sr-opt.sel{border-color:var(--brand);box-shadow:inset 0 0 0 2px var(--brand)}\n\n.cy-ed{width:100%;box-sizing:border-box;min-height:190px;margin:8px 0;background:#0b1220;color:#d7e3f4;border:1px solid var(--line,#2a3446);border-radius:12px;padding:10px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13.5px;line-height:1.55;text-align:left;tab-size:4;resize:vertical;white-space:pre;overflow:auto}\n.cy-ed:focus{outline:2px solid var(--brand);outline-offset:1px}\n.cy-ptask{padding:10px 12px;border-radius:12px;background:var(--surface-2);line-height:1.8}.cy-ptask p{margin:4px 0}.cy-ptask code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12.5px}\n.cy-pyres{margin:8px 0 0;padding:8px 10px;border-radius:10px;background:var(--surface-2);line-height:1.7;font-weight:600}.cy-pyres.good{color:var(--ok)}.cy-pyres.bad{color:var(--danger)}\n"; document.head.appendChild(s); })();
/* ---------- 🖥 محاكي طرفية تعليمي (ليس Linux حقيقياً) ----------
   يحاكي سلوك bash وGNU coreutils لمجموعة صغيرة من الأوامر على نظام ملفات في الذاكرة،
   مع فحص صلاحيات حقيقي المنطق: فئة واحدة تُطبّق (المالك ← المجموعة ← الآخرون)، وx على كل مجلد في الطريق. */
const CyTerm = {
  make(spec) {
    const fs = {};
    (spec.fs || []).concat(spec.pre || []).forEach(([p, t, m, o, g, c]) => { fs[p] = { t, m, o, g, c: c || '', mt: 'Dec 15 10:00' }; });
    const procs = (spec.procs || []).map((x) => ({ ...x }));
    const S = { fs, cwd: spec.start || '/home/student', user: 'student', groups: spec.groups || ['student'], hist: [], last: '', procs, sig: [], npid: 2100, net: spec.net || null, sys: spec.sys || null, vars: {}, rc: 0, steps: 0, svcs: (spec.svcs || []).map((x) => ({ ...x })), journal: spec.journal || [], pkgs: spec.pkgs || [], socks: (spec.socks || []).map((x) => ({ ...x })), neigh: (spec.net?.neigh || []).map((x) => x.slice()), gitOn: !!spec.git, gitcfg: spec.gitcfg ? { ...spec.gitcfg } : undefined };
    /* أوامر تمهيد صامتة (مثل بناء تاريخ Git للتحدي) */
    if (spec.boot) { spec.boot.forEach((l) => this.run(S, l)); S.hist = []; S.last = ''; S.pipe = []; if (spec.bootCwd) S.cwd = spec.bootCwd; if (spec.bootCfg === false) S.gitcfg = undefined; }
    return S;
  },
  norm(S, p) {
    if (!p || p === '~') p = '/home/student'; else if (p.startsWith('~/')) p = '/home/student' + p.slice(1);
    const parts = (p.startsWith('/') ? p : S.cwd + '/' + p).split('/'), out = [];
    for (const x of parts) { if (!x || x === '.') continue; if (x === '..') out.pop(); else out.push(x); }
    return '/' + out.join('/');
  },
  parent(p) { return p === '/' ? '/' : p.slice(0, p.lastIndexOf('/')) || '/'; },
  base(p) { return p === '/' ? '/' : p.slice(p.lastIndexOf('/') + 1); },
  cls(S, n) { return n.o === S.user ? 6 : S.groups.includes(n.g) ? 3 : 0; },
  can(S, n, bit) { const b = { r: 4, w: 2, x: 1 }[bit]; return ((n.m >> this.cls(S, n)) & b) === b; },
  /* x على كل مجلد في الطريق إلى p (دون p نفسه) */
  reach(S, p) { const parts = p.split('/').filter(Boolean); let cur = ''; if (!this.can(S, S.fs['/'], 'x')) return false; for (let i = 0; i < parts.length - 1; i++) { cur += '/' + parts[i]; const n = S.fs[cur]; if (!n || n.t !== 'd') return 'nodir'; if (!this.can(S, n, 'x')) return false; } return true; },
  kids(S, d) { const pre = d === '/' ? '/' : d + '/'; return Object.keys(S.fs).filter((k) => k !== d && k.startsWith(pre) && !k.slice(pre.length).includes('/')).map((k) => k.slice(pre.length)).sort((a, b) => a.replace(/^\./, '').localeCompare(b.replace(/^\./, ''))); },
  modeStr(n) { const t = n.t === 'd' ? 'd' : '-'; let s = ''; [6, 3, 0].forEach((sh) => { const v = (n.m >> sh) & 7; s += (v & 4 ? 'r' : '-') + (v & 2 ? 'w' : '-') + (v & 1 ? 'x' : '-'); }); if (n.m & 0o1000) s = s.slice(0, 8) + (s[8] === 'x' ? 't' : 'T'); return t + s; },
  size(n) { return n.t === 'd' ? 4096 : new TextEncoder().encode(n.c).length; },
  longLine(n, name) { return `${this.modeStr(n)} ${n.t === 'd' ? 2 : 1} ${n.o.padEnd(7)} ${n.g.padEnd(7)} ${String(this.size(n)).padStart(5)} ${n.mt} ${name}`; },
  chmodParse(spec, cur) {
    if (/^[0-7]{3,4}$/.test(spec)) return parseInt(spec, 8);
    let m = cur;
    for (const part of spec.split(',')) {
      const r = /^([ugoa]*)([+\-=])([rwx]*)$/.exec(part); if (!r) return null;
      const who = r[1] || 'a', bits = [...r[3]].reduce((a, c) => a | { r: 4, w: 2, x: 1 }[c], 0);
      const shifts = [...new Set([...who].flatMap((w) => (w === 'a' ? [6, 3, 0] : [{ u: 6, g: 3, o: 0 }[w]])))];
      shifts.forEach((sh) => { if (r[2] === '+') m |= bits << sh; else if (r[2] === '-') m &= ~(bits << sh); else m = (m & ~(7 << sh)) | (bits << sh); });
    }
    return m;
  },
  glob(S, pat) {
    if (!/[*?]/.test(pat)) return [pat];
    const i = pat.lastIndexOf('/'), dir = i >= 0 ? pat.slice(0, i) || '/' : '', bp = pat.slice(i + 1), dp = this.norm(S, dir || '.');
    if (!S.fs[dp] || S.fs[dp].t !== 'd' || !this.can(S, S.fs[dp], 'r')) return [pat];
    const re = new RegExp('^' + bp.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$');
    const hits = this.kids(S, dp).filter((k) => re.test(k) && (bp.startsWith('.') || !k.startsWith('.'))).sort().map((k) => (dir ? (dir === '/' ? '/' : dir + '/') : '') + k);
    return hits.length ? hits : [pat];
  },
  splitG(S, line) { const out = []; const re = /"([^"]*)"|'([^']*)'|(\S+)/g; let m; while ((m = re.exec(line))) { if (m[3] != null) out.push(...this.glob(S, m[3])); else out.push(m[1] ?? m[2]); } return out; },
  split(line) { const out = []; const re = /"([^"]*)"|'([^']*)'|(\S+)/g; let m; while ((m = re.exec(line))) out.push(m[1] ?? m[2] ?? m[3]); return out; },
  /* تقسيم الأنبوب | خارج علامات التنصيص */
  pipes(line) { const segs = []; let cur = '', q = null; for (const ch of line) { if (q) { if (ch === q) q = null; cur += ch; } else if (ch === '"' || ch === "'") { q = ch; cur += ch; } else if (ch === '|') { segs.push(cur); cur = ''; } else cur += ch; } segs.push(cur); return segs.map((x) => x.trim()); },
  run(S, line) {
    line = line.trim(); if (!line) return '';
    S.hist.push(line); S.pipe = []; S.outs = []; S.steps = 0;
    try { this.seq(S, line, 0); } catch (e) { S.outs.push(String(e.message || e)); S.rc = 2; }
    S.last = S.outs.filter((x) => x !== '').join('\n'); return S.last;
  },
  /* تقسيم على ; وأسطر جديدة و && و || خارج التنصيص وخارج كتل if/for */
  toks(str) {
    const out = []; let cur = '', q = null, depth = 0;
    const words = () => cur.trim().split(/\s+/);
    for (let i = 0; i < str.length; i++) {
      const ch = str[i], two = str.slice(i, i + 2);
      if (q) { if (ch === q) q = null; cur += ch; continue; }
      if (ch === '"' || ch === "'") { q = ch; cur += ch; continue; }
      if (ch === '#' && (i === 0 || /\s/.test(str[i - 1]))) { while (i < str.length && str[i] !== '\n') i++; i--; continue; }
      const boundary = ch === ';' || ch === '\n' || two === '&&' || two === '||';
      if (boundary) {
        const w = cur.trim().split(/\s+/)[0];
        const opened = (cur.match(/(^|[\s;])(if|for|while)\s/g) || []).length, closed = (cur.match(/(^|[\s;])(fi|done)(?=[\s;]|$)/g) || []).length;
        if (opened > closed || depth > 0) { cur += ch === '\n' ? ';' : two === '&&' || two === '||' ? two : ch; if (two === '&&' || two === '||') i++; continue; }
        if (cur.trim()) out.push({ c: cur.trim() });
        if (two === '&&' || two === '||') { out.push({ op: two }); i++; } else out.push({ op: ';' });
        cur = ''; continue;
      }
      cur += ch;
    }
    if (q) throw new Error('bash: unexpected EOF while looking for matching `' + q + "'");
    if (cur.trim()) out.push({ c: cur.trim() });
    return out;
  },
  seq(S, str, lvl) {
    if (lvl > 20) throw new Error('bash: maximum nesting level exceeded');
    const T = this.toks(str); let skip = false, prevOp = ';', n = 0;
    for (const t of T) {
      if (t.op) { prevOp = t.op; continue; }
      if (prevOp === '&&' && S.rc !== 0) continue;
      if (prevOp === '||' && S.rc === 0) continue;
      if (++S.steps > 400) throw new Error('(المحاكاة: توقف التنفيذ بعد 400 خطوة لحماية التطبيق)');
      this.stmt(S, t.c, lvl);
    }
  },
  /* if COND; then A; [else B;] fi  و  for V in LIST; do A; done */
  stmt(S, c, lvl) {
    let m; c = c.replace(/(^|[\s;])(then|do|else)\s*;+/g, '$1$2 ').replace(/;\s*;+/g, ';');
    if ((m = /^if\s+([\s\S]+?);?\s*then\s+([\s\S]*?)(?:;?\s*else\s+([\s\S]*?))?;?\s*fi$/.exec(c))) {
      this.seq(S, m[1], lvl + 1); const ok = S.rc === 0;
      if (ok) this.seq(S, m[2], lvl + 1); else if (m[3]) this.seq(S, m[3], lvl + 1); else S.rc = 0;
      return;
    }
    if ((m = /^for\s+([A-Za-z_]\w*)\s+in\s+([\s\S]*?);?\s*do\s+([\s\S]*?);?\s*done$/.exec(c))) {
      const items = this.expand(S, m[2]).trim().split(/\s+/).filter(Boolean).flatMap((x) => this.glob(S, x));
      for (const it of items) { S.vars[m[1]] = it; this.seq(S, m[3], lvl + 1); }
      return;
    }
    if (/^(if|for|while)\b/.test(c)) { S.outs.push('bash: syntax error near unexpected token'); S.rc = 2; return; }
    const asg = /^([A-Za-z_]\w*)=("([^"]*)"|'([^']*)'|(\S*))$/.exec(c);
    if (asg) { S.vars[asg[1]] = asg[3] ?? asg[4] ?? this.expand(S, asg[5] || ''); S.rc = 0; return; }
    const line = this.expand(S, c), segs = this.pipes(line);
    if (segs.some((x) => !x)) { S.outs.push("bash: syntax error near unexpected token `|'"); S.rc = 2; return; }
    S._segs = segs; let inp = null; S.rc = 0;
    segs.forEach((seg, i) => { S._si = i; inp = this.exec(S, seg, i ? inp : null); });
    if (S.rcx === undefined) S.rc = this.guessRc(S.lastCmd?.cmd, inp); else { S.rc = S.rcx; }
    S.rcx = undefined;
    S.outs.push(inp);
  },
  guessRc(cmd, out) {
    if (cmd === 'grep' || cmd === 'pgrep') return out ? 0 : 1;
    return /(No such file|Permission denied|command not found|Operation not permitted|invalid|cannot |Failed|^E: |[Uu]sage|No such process|not known|Could not|unknown|syntax error|Not a directory|Is a directory|timed out)/m.test(out || '') ? 1 : 0;
  },
  /* توسيع المتغيرات: $X و${X} و$? خارج التنصيص المفرد */
  expand(S, str) {
    let out = '', q = null;
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (q === "'") { if (ch === "'") q = null; out += ch; continue; }
      if (ch === "'" && !q) { q = "'"; out += ch; continue; }
      if (ch === '"') { q = q === '"' ? null : '"'; out += ch; continue; }
      if (ch === '$' && str[i + 1] === '(') {
        let d = 0, j = i + 1; for (; j < str.length; j++) { if (str[j] === '(') d++; else if (str[j] === ')' && --d === 0) break; }
        const inner = str.slice(i + 2, j), save = S.outs; S.outs = []; this.seq(S, inner, 1); const res = S.outs.filter((x) => x !== '').join('\n'); S.outs = save;
        out += q === '"' ? res.replace(/\n+$/, '') : res.trim().replace(/\s*\n\s*/g, ' '); i = j; continue;
      }
      if (ch === '$') {
        const r = /^\$(?:\{([A-Za-z_]\w*)\}|([A-Za-z_]\w*)|(\?)|(#))/.exec(str.slice(i));
        if (r) { const k = r[1] || r[2]; out += r[3] ? String(S.rc ?? 0) : r[4] ? '0' : k === 'USER' ? S.user : k === 'HOME' ? '/home/' + S.user : k === 'PWD' ? S.cwd : (S.vars[k] ?? ''); i += r[0].length - 1; continue; }
      }
      out += ch;
    }
    return out;
  },
  /* أداة: قراءة ملف مع فحص الصلاحيات، ترجع {c} أو {e} */
  readf(S, t, cmd) {
    const p = this.norm(S, t), n = S.fs[p], r = this.reach(S, p);
    if (r === false) return { e: `${cmd}: ${t}: Permission denied` };
    if (!n || r === 'nodir') return { e: `${cmd}: ${t}: No such file or directory` };
    if (n.t === 'd') return { e: `${cmd}: ${t}: Is a directory`, dir: true };
    if (!this.can(S, n, 'r')) return { e: `${cmd}: ${t}: Permission denied` };
    return { c: n.c };
  },
  /* تجوال متكرر داخل مجلد مع احترام الصلاحيات: cb(path, node) و err(path) */
  walk(S, p, cb, err) {
    const n = S.fs[p]; if (!n) return; cb(p, n); if (n.t !== 'd') return;
    if (!this.can(S, n, 'r') || !this.can(S, n, 'x')) { if (p !== '/') err(p); return; }
    this.kids(S, p).forEach((k) => this.walk(S, (p === '/' ? '' : p) + '/' + k, cb, err));
  },
  exec(S, line, stdin) {
    let redir = null, app = false; const gt = line.match(/^(.*?)\s*(>>?)\s*(\S+)\s*$/); if (gt && /^(echo|printf)\b/.test(line)) { redir = gt[3]; app = gt[2] === '>>'; line = gt[1]; }
    const a = this.splitG(S, line), cmd = a[0], args = a.slice(1), flags = args.filter((x) => /^-[a-zA-Z]+$/.test(x)).join('').replace(/-/g, ''), ops = args.filter((x) => !/^-[a-zA-Z]+$/.test(x));
    S.lastCmd = { cmd, flags, args }; S.pipe.push(S.lastCmd);
    const fs = S.fs, out = [];
    const nf = (c, p) => `${c}: cannot access '${p}': No such file or directory`;
    switch (cmd) {
      case 'whoami': out.push(S.user); break;
      case 'id': {
        const G = {}, GM = {}; (S.fs['/etc/group']?.c || 'student:x:1000:\nadm:x:4:\ndev:x:1002:\nshadow:x:42:\nsudo:x:27:\n').split('\n').forEach((l) => { const f = l.split(':'); if (f[0]) { G[f[0]] = f[2]; GM[f[0]] = (f[3] || '').split(',').filter(Boolean); } });
        const who = ops[0] || S.user;
        if (who === S.user) { out.push(`uid=1000(${S.user}) gid=1000(${S.user}) groups=${S.groups.map((g) => `${G[g] ?? (g === S.user ? 1000 : '?')}(${g})`).join(',')}`); break; }
        const pw = (S.fs['/etc/passwd']?.c || '').split('\n').map((l) => l.split(':')).find((f) => f[0] === who);
        if (!pw) { out.push(`id: '${who}': no such user`); S.rcx = 1; break; }
        const pg = Object.keys(G).find((g) => G[g] === pw[3]) || pw[3], extra = Object.keys(GM).filter((g) => GM[g].includes(who) && g !== pg);
        out.push(`uid=${pw[2]}(${who}) gid=${pw[3]}(${pg}) groups=${[`${pw[3]}(${pg})`, ...extra.map((g) => `${G[g]}(${g})`)].join(',')}`); break;
      }
      case 'pwd': out.push(S.cwd); break;
      case 'clear': S.clear = true; break;
      case 'help': out.push('الأوامر المدعومة في هذه المحاكاة:', 'whoami id pwd ls [-l -a] cd', 'mkdir touch cat echo [> ملف]', 'rm rmdir chmod history clear', 'grep [-i -n -v -c -r] find [-name -type]', 'head tail [-n] wc [-l]   والأنبوب |', 'printf [> ملف]   $(أمر)   *.log'); if (S.gitOn) out.push('git init|config|status|add|rm|commit|log|show|diff|restore|branch|switch|merge'); if (S.procs.length) out.push('ps [aux -ef] pgrep [-f] kill [-9 -15 -l]'); if (S.sys) out.push('uname [-r -a] hostname nproc', 'free [-h] df [-h]'); if (S.net) out.push('ip a   ip route   ip neigh   ping -c', 'nslookup   getent hosts   curl [-I -v -k]', 'ip link   ip route get   tracepath   tcpdump -nr'); if (S.socks.length) out.push('ss [-t -u -l -n -a -p]'); out.push('[ ] test   if/for   VAR=قيمة   && ||   bash ملف.sh', 'getent passwd|group   groups'); if (S.svcs.length) out.push('systemctl status|list-units|is-active   journalctl -u -n -p'); if (S.pkgs.length) out.push('apt list --installed|--upgradable   apt show   dpkg -l'); break;
      case 'history': S.hist.forEach((h, i) => out.push(`${String(i + 1).padStart(5)}  ${h}`)); break;
      case 'cd': {
        const p = this.norm(S, ops[0] || '~'), n = fs[p], name = ops[0] || '~';
        if (!n) { out.push(`bash: cd: ${name}: No such file or directory`); break; }
        if (n.t !== 'd') { out.push(`bash: cd: ${name}: Not a directory`); break; }
        if (this.reach(S, p) !== true || !this.can(S, n, 'x')) { out.push(`bash: cd: ${name}: Permission denied`); break; }
        S.cwd = p; break;
      }
      case 'ls': {
        const targets = ops.length ? ops : ['.'];
        targets.forEach((t, ti) => {
          const p = this.norm(S, t), n = fs[p], r = this.reach(S, p);
          if (!n || r === 'nodir') { out.push(nf('ls', t)); return; }
          if (r === false) { out.push(`ls: cannot access '${t}': Permission denied`); return; }
          if (n.t === 'f') { out.push(flags.includes('l') ? this.longLine(n, t) : t); return; }
          if (!this.can(S, n, 'r')) { out.push(`ls: cannot open directory '${t}': Permission denied`); return; }
          if (targets.length > 1) out.push(`${ti ? '\n' : ''}${t}:`);
          let names = this.kids(S, p).filter((x) => flags.includes('a') || !x.startsWith('.'));
          if (flags.includes('a')) names = ['.', '..', ...names];
          if (flags.includes('l')) {
            const canX = this.can(S, n, 'x');
            if (canX) out.push(`total ${names.reduce((acc, x) => { const q = x === '.' ? p : x === '..' ? this.parent(p) : (p === '/' ? '' : p) + '/' + x, m = fs[q]; return acc + (m.t === 'd' ? 4 : Math.ceil(this.size(m) / 4096) * 4); }, 0)}`); else out.push('total 0');
            names.forEach((x) => { const q = x === '.' ? p : x === '..' ? this.parent(p) : (p === '/' ? '' : p) + '/' + x; if (!canX) { out.push(`ls: cannot access '${t}/${x}': Permission denied`); return; } out.push(this.longLine(fs[q], x)); });
            if (!canX) names.forEach((x) => out.push(`-????????? ? ?       ?           ?            ? ${x}`));
          } else if (names.length) out.push(names.join('  '));
        });
        break;
      }
      case 'mkdir': case 'touch': {
        if (!ops.length) { out.push(`${cmd}: missing operand`); break; }
        ops.forEach((t) => {
          const p = this.norm(S, t), dir = fs[this.parent(p)], r = this.reach(S, p);
          if (cmd === 'mkdir' && fs[p]) { out.push(`mkdir: cannot create directory '${t}': File exists`); return; }
          if (cmd === 'touch' && fs[p]) { if (this.reach(S, p) === true) fs[p].mt = 'Dec 15 10:05'; return; }
          if (!dir || r === 'nodir') { out.push(cmd === 'mkdir' ? `mkdir: cannot create directory '${t}': No such file or directory` : `touch: cannot touch '${t}': No such file or directory`); return; }
          if (r !== true || !this.can(S, dir, 'w') || !this.can(S, dir, 'x')) { out.push(cmd === 'mkdir' ? `mkdir: cannot create directory '${t}': Permission denied` : `touch: cannot touch '${t}': Permission denied`); return; }
          fs[p] = cmd === 'mkdir' ? { t: 'd', m: 0o755, o: S.user, g: S.user, c: '', mt: 'Dec 15 10:05' } : { t: 'f', m: 0o644, o: S.user, g: S.user, c: '', mt: 'Dec 15 10:05' };
        });
        break;
      }
      case 'cat': {
        if (!ops.length) { out.push('cat: missing operand (في المحاكاة)'); break; }
        ops.forEach((t) => {
          const p = this.norm(S, t), n = fs[p], r = this.reach(S, p);
          if (r === false) { out.push(`cat: ${t}: Permission denied`); return; }
          if (!n || r === 'nodir') { out.push(`cat: ${t}: No such file or directory`); return; }
          if (n.t === 'd') { out.push(`cat: ${t}: Is a directory`); return; }
          if (!this.can(S, n, 'r')) { out.push(`cat: ${t}: Permission denied`); return; }
          out.push(n.c.replace(/\n$/, ''));
        });
        break;
      }
      case 'echo': case 'printf': {
        let text = ops.join(' '), nl = '\n';
        if (cmd === 'printf') { if (!ops.length) { out.push('printf: usage: printf format [arguments]'); break; } let k = 1; text = ops[0].replace(/%s/g, () => ops[k++] ?? '').replace(/\\n/g, '\n').replace(/\\t/g, '\t'); nl = ''; }
        if (!redir) { out.push(text.replace(/\n$/, '')); break; }
        const p = this.norm(S, redir), n = fs[p], dir = fs[this.parent(p)], r = this.reach(S, p);
        if (r !== true && r !== 'nodir') { out.push(`bash: ${redir}: Permission denied`); break; }
        if (!dir || r === 'nodir') { out.push(`bash: ${redir}: No such file or directory`); break; }
        if (n) { if (n.t === 'd') { out.push(`bash: ${redir}: Is a directory`); break; } if (!this.can(S, n, 'w')) { out.push(`bash: ${redir}: Permission denied`); break; } n.c = (app ? n.c : '') + text + nl; n.mt = 'Dec 15 10:05'; break; }
        if (!this.can(S, dir, 'w') || !this.can(S, dir, 'x')) { out.push(`bash: ${redir}: Permission denied`); break; }
        fs[p] = { t: 'f', m: 0o644, o: S.user, g: S.user, c: text + nl, mt: 'Dec 15 10:05' }; break;
      }
      case 'rm': case 'rmdir': {
        if (!ops.length) { out.push(`${cmd}: missing operand`); break; }
        ops.forEach((t) => {
          const p = this.norm(S, t), n = fs[p], dir = fs[this.parent(p)], r = this.reach(S, p);
          const pre = cmd === 'rm' ? `rm: cannot remove '${t}'` : `rmdir: failed to remove '${t}'`;
          if (r === false) { out.push(`${pre}: Permission denied`); return; }
          if (!n || r === 'nodir') { out.push(`${pre}: No such file or directory`); return; }
          if (cmd === 'rm' && n.t === 'd') { out.push(`${pre}: Is a directory`); return; }
          if (cmd === 'rmdir' && n.t !== 'd') { out.push(`${pre}: Not a directory`); return; }
          if (cmd === 'rmdir' && this.kids(S, p).length) { out.push(`${pre}: Directory not empty`); return; }
          if (!this.can(S, dir, 'w') || !this.can(S, dir, 'x')) { out.push(`${pre}: Permission denied`); return; }
          delete fs[p];
        });
        break;
      }
      case 'chmod': {
        if (ops.length < 2) { out.push(ops.length ? `chmod: missing operand after '${ops[0]}'` : 'chmod: missing operand'); break; }
        const [mode, ...files] = ops;
        files.forEach((t) => {
          const p = this.norm(S, t), n = fs[p], r = this.reach(S, p);
          if (r === false) { out.push(`chmod: cannot access '${t}': Permission denied`); return; }
          if (!n || r === 'nodir') { out.push(nf('chmod', t)); return; }
          const m = this.chmodParse(mode, n.m & 0o7777); if (m === null) { out.push(`chmod: invalid mode: '${mode}'`); return; }
          if (n.o !== S.user) { out.push(`chmod: changing permissions of '${t}': Operation not permitted`); return; }
          n.m = m;
        });
        break;
      }
      case 'grep': {
        const pat = ops[0]; if (pat === undefined) { out.push('Usage: grep [OPTION]... PATTERNS [FILE]...'); break; }
        let re; try { re = new RegExp(pat, flags.includes('i') ? 'i' : ''); } catch (e) { re = new RegExp(pat.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), flags.includes('i') ? 'i' : ''); }
        const inv = flags.includes('v'), num = flags.includes('n'), cnt = flags.includes('c'), rec = /[rR]/.test(flags);
        const scan = (text, label) => { const ls = text.replace(/\n$/, '').split('\n'); let k = 0; ls.forEach((ln, i) => { if (re.test(ln) !== inv) { k++; if (!cnt) out.push(`${label ? label + ':' : ''}${num ? i + 1 + ':' : ''}${ln}`); } }); if (cnt) out.push(`${label ? label + ':' : ''}${k}`); };
        const files = ops.slice(1);
        if (!files.length && !rec) { if (stdin !== null) scan(stdin, ''); else out.push('(المحاكاة: grep بلا ملف ينتظر الإدخال — أعطه ملفاً أو استعمل الأنبوب |)'); break; }
        const many = files.length > 1 || rec;
        (files.length ? files : ['.']).forEach((t) => {
          const p = this.norm(S, t), n = S.fs[p];
          if (n && n.t === 'd') {
            if (!rec) { out.push(`grep: ${t}: Is a directory`); return; }
            if (this.reach(S, p) !== true) { out.push(`grep: ${t}: Permission denied`); return; }
            const lab = (q) => { if (q === p) return t; const rel = q.slice(p === '/' ? 1 : p.length + 1); return t === '.' ? rel : (t === '/' ? '/' : t.replace(/\/+$/, '') + '/') + rel; };
            this.walk(S, p, (q, m) => { if (m.t !== 'f') return; if (!this.can(S, m, 'r')) { out.push(`grep: ${lab(q)}: Permission denied`); return; } scan(m.c, lab(q)); }, (q) => out.push(`grep: ${lab(q)}: Permission denied`));
            return;
          }
          const r = this.readf(S, t, 'grep'); if (r.e) { out.push(r.e); return; } scan(r.c, many ? t : '');
        });
        if (flags.includes('q')) { S.rcx = out.some((x) => !/^grep: /.test(x)) ? 0 : out.length ? 2 : 1; out.length = 0; }
        break;
      }
      case 'find': {
        let i = 0, start = '.'; if (args[0] && !args[0].startsWith('-')) { start = args[0]; i = 1; }
        let name = null, type = null; for (; i < args.length; i++) { if (args[i] === '-name') name = args[++i]; else if (args[i] === '-type') type = args[++i]; else if (args[i] === '-iname') name = '(?i)' + args[++i]; else { out.push(`find: unknown predicate \`${args[i]}'`); name = undefined; break; } }
        if (name === undefined) break;
        const p = this.norm(S, start), n = S.fs[p];
        if (!n || this.reach(S, p) === 'nodir') { out.push(`find: '${start}': No such file or directory`); break; }
        if (this.reach(S, p) === false) { out.push(`find: '${start}': Permission denied`); break; }
        const ci = name && name.startsWith('(?i)'), g = name && new RegExp('^' + name.replace('(?i)', '').replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$', ci ? 'i' : '');
        const show = (q) => (start === '/' ? q : start.replace(/\/$/, '') + q.slice(p === '/' ? 0 : p.length));
        this.walk(S, p, (q, m) => { if (type && m.t !== type) return; if (g && !g.test(this.base(q))) return; out.push(q === p ? start : show(q)); }, (q) => out.push(`find: '${show(q)}': Permission denied`));
        break;
      }
      case 'head': case 'tail': {
        let nl = 10; const rest = []; for (let i = 0; i < args.length; i++) { if (args[i] === '-n') nl = +args[++i]; else if (/^-\d+$/.test(args[i])) nl = +args[i].slice(1); else rest.push(args[i]); }
        if (!Number.isFinite(nl) || nl < 0) { out.push(`${cmd}: invalid number of lines`); break; }
        const cut = (text) => { const ls = text.replace(/\n$/, '').split('\n'); return (cmd === 'head' ? ls.slice(0, nl) : ls.slice(Math.max(0, ls.length - nl))).join('\n'); };
        if (!rest.length) { if (stdin !== null) out.push(cut(stdin)); else out.push(`(المحاكاة: ${cmd} يحتاج ملفاً أو أنبوباً)`); break; }
        rest.forEach((t, k) => { const r = this.readf(S, t, cmd); if (r.e) { out.push(r.e.replace(`${cmd}: ${t}:`, `${cmd}: cannot open '${t}' for reading:`)); return; } if (rest.length > 1) out.push(`${k ? '\n' : ''}==> ${t} <==`); out.push(cut(r.c)); });
        break;
      }
      case 'wc': {
        const cnt = (text) => { const l = (text.match(/\n/g) || []).length, w = (text.match(/\S+/g) || []).length, c = new TextEncoder().encode(text).length; const sel = flags ? [flags.includes('l') && l, flags.includes('w') && w, flags.includes('c') && c].filter((x) => x !== false) : [l, w, c]; return sel; };
        if (!ops.length) { if (stdin !== null) out.push(cnt(stdin + (stdin && !stdin.endsWith('\n') ? '\n' : '')).join(' ')); else out.push('(المحاكاة: wc يحتاج ملفاً أو أنبوباً)'); break; }
        ops.forEach((t) => { const r = this.readf(S, t, 'wc'); if (r.e) { out.push(r.e); return; } out.push(`${cnt(r.c).join(' ')} ${t}`); });
        break;
      }
      case 'nslookup': {
        const N = S.net; if (!N) { out.push(';; connection timed out; no servers could be reached'); break; }
        const name = ops[0]; if (!name) { out.push('(المحاكاة: اكتب nslookup ثم الاسم)'); break; }
        const srv = ((S.fs['/etc/resolv.conf']?.c || '').match(/nameserver\s+(\S+)/) || [])[1] || N.gw;
        if (!(N.up || []).includes(srv)) { out.push(';; connection timed out; no servers could be reached', ''); break; }
        out.push(`Server:\t\t${srv}`, `Address:\t${srv}#53`, '');
        const ip = (N.dns || {})[name];
        if (ip) out.push('Non-authoritative answer:', `Name:\t${name}`, `Address: ${ip}`); else out.push(`** server can't find ${name}: NXDOMAIN`);
        break;
      }
      case 'ss': {
        const L = S.socks || [], wantT = flags.includes('t'), wantU = flags.includes('u'), lst = flags.includes('l'), all = flags.includes('a'), num = flags.includes('n');
        const svc = { 22: 'ssh', 53: 'domain', 80: 'http', 443: 'https', 3306: 'mysql', 25: 'smtp', 68: 'bootpc', 631: 'ipp', 8080: 'http-alt', 21: 'ftp', 23: 'telnet' };
        const fmt = (a) => { const i = a.lastIndexOf(':'), port = a.slice(i + 1); return num || port === '*' ? a : a.slice(0, i + 1) + (svc[port] || port); };
        out.push('Netid State      Recv-Q Send-Q Local Address:Port    Peer Address:Port' + (flags.includes('p') ? ' Process' : ''));
        L.filter((x) => !x.pid || S.procs.some((q) => q.pid === x.pid)).filter((x) => ((!wantT && !wantU) || (wantT && x.p === 'tcp') || (wantU && x.p === 'udp')) && (all || (lst ? ['LISTEN', 'UNCONN'].includes(x.st) : !['LISTEN', 'UNCONN'].includes(x.st))))
          .forEach((x) => out.push(`${x.p.padEnd(5)} ${x.st.padEnd(10)} 0      ${x.st === 'LISTEN' ? '128' : '0  '}    ${fmt(x.l).padStart(18)} ${fmt(x.r || '0.0.0.0:*').padStart(18)}${flags.includes('p') ? (x.u === S.user ? `  users:(("${x.proc}",pid=${x.pid},fd=3))` : '') : ''}`));
        break;
      }
      case 'curl': {
        const N = S.net; let url = ops.find((x) => /^https?:\/\//.test(x) || /^[\w.-]+(:\d+)?(\/|$)/.test(x)); const head = flags.includes('I'), verb = flags.includes('v'), ins = flags.includes('k');
        if (!url) { out.push("curl: try 'curl --help' for more information"); break; }
        if (!/^https?:\/\//.test(url)) url = 'http://' + url;
        const u = /^(https?):\/\/([^/:]+)(?::(\d+))?(\/.*)?$/.exec(url); if (!u) { out.push(`curl: (3) URL rejected: Malformed input to a URL function`); break; }
        const [, sch, host, pt, path = '/'] = u, port = +(pt || (sch === 'https' ? 443 : 80));
        const line = (S.fs['/etc/hosts']?.c || '').split('\n').find((l) => l.split(/\s+/).slice(1).includes(host)), ip = /^\d+\.\d+\.\d+\.\d+$/.test(host) ? host : line ? line.split(/\s+/)[0] : (N?.dns || {})[host];
        if (!N || !ip) { out.push(`curl: (6) Could not resolve host: ${host}`); break; }
        const site = (N.web || {})[`${host}:${port}`] || (N.web || {})[`${ip}:${port}`];
        if (!site) { out.push(`curl: (7) Failed to connect to ${host} port ${port} after 0 ms: Couldn't connect to server`); break; }
        if (sch === 'https' && site.cert && !ins) { out.push(`curl: (60) SSL certificate problem: ${site.cert}`, 'More details here: https://curl.se/docs/sslcerts.html'); break; }
        const pg = (site.pages || {})[path] || site.pages?.['*'] || { code: 404, msg: 'Not Found', h: { 'Content-Type': 'text/html' }, body: '<h1>404 Not Found</h1>' };
        const hdr = [`HTTP/1.1 ${pg.code} ${pg.msg}`, ...Object.entries({ Server: site.server || 'nginx', ...(pg.h || {}) }).map(([k, v]) => `${k}: ${v}`)];
        if (verb) { out.push(`*   Trying ${ip}:${port}...`, `* Connected to ${host} (${ip}) port ${port}`, `> ${head ? 'HEAD' : 'GET'} ${path} HTTP/1.1`, `> Host: ${host}`, '> User-Agent: curl/8.5.0', '>', ...hdr.map((h) => '< ' + h), '<'); if (!head) out.push(pg.body || ''); }
        else if (head) out.push(...hdr); else out.push(pg.body || '');
        break;
      }
      case 'tracepath': case 'traceroute': {
        const N = S.net, host = ops[ops.length - 1]; if (!N) { out.push('tracepath: Network is unreachable'); break; }
        if (!host) { out.push(`Usage: ${cmd} [-n] <destination>`); break; }
        if (cmd === 'traceroute') { out.push('(المحاكاة: traceroute غير مثبّت هنا؛ استعمل tracepath، فهو لا يحتاج صلاحيات المدير)'); break; }
        const line = (S.fs['/etc/hosts']?.c || '').split('\n').find((l) => l.split(/\s+/).slice(1).includes(host)), ip = /^\d+\.\d+\.\d+\.\d+$/.test(host) ? host : line ? line.split(/\s+/)[0] : (N.dns || {})[host];
        if (!ip) { out.push(`tracepath: ${host}: Name or service not known`); break; }
        const hops = (N.paths || {})[ip] || (ip.startsWith(N.netaddr.split('.').slice(0, 3).join('.') + '.') ? [ip] : [N.gw, null, null]);
        out.push(` 1?: [LOCALHOST]                      pmtu 1500`);
        hops.forEach((h, i) => { const n = i + 1, last = i === hops.length - 1 && h === ip; out.push(h ? ` ${n}:  ${(h === N.gw ? '_gateway' : h).padEnd(40)} ${(0.4 + i * 0.9).toFixed(3)}ms${last ? ' reached' : ''}` : ` ${n}:  no reply`); });
        const ok = hops[hops.length - 1] === ip; out.push(ok ? `     Resume: pmtu 1500 hops ${hops.length} back ${hops.length}` : `     Too many hops: pmtu 1500`, ...(ok ? [] : ['     Resume: pmtu 1500']));
        break;
      }
      case 'tcpdump': {
        const ri = args.indexOf('-r'), rf = ri >= 0 ? args[ri + 1] : (args.find((x) => /^-[a-z]*r$/.test(x)) ? args[args.findIndex((x) => /^-[a-z]*r$/.test(x)) + 1] : null);
        if (!rf) { out.push('tcpdump: (المحاكاة) الالتقاط الحي يحتاج صلاحيات خاصة؛ اقرأ ملف التقاط محفوظاً بـ tcpdump -nr ملف'); break; }
        const r = this.readf(S, rf, 'tcpdump'); if (r.e) { out.push(r.e.replace(/^tcpdump: [^:]+: /, `tcpdump: ${rf}: `)); break; }
        let cnt = Infinity; const ci = args.indexOf('-c'); if (ci >= 0) cnt = +args[ci + 1] || Infinity;
        const skip = new Set([ri, ri + 1, ci, ci + 1].filter((x) => x >= 0)), expr = args.filter((x, i) => !skip.has(i) && !/^-/.test(x)).filter((x) => x !== rf && String(x) !== String(cnt));
        const conds = []; for (let i = 0; i < expr.length; i++) { const w = expr[i]; if (w === 'and') continue; if (['tcp', 'udp', 'icmp', 'arp'].includes(w)) conds.push((l) => (w === 'tcp' ? / Flags \[/.test(l) : w === 'udp' ? / IP /.test(l) && !/ Flags \[| ICMP /.test(l) : w === 'icmp' ? / ICMP /.test(l) : /ARP,/.test(l))); else if (w === 'host') { const h = expr[++i]; conds.push((l) => l.includes(` ${h}.`) || l.includes(` ${h} `) || l.includes(` ${h}:`)); } else if (w === 'port') { const pt = expr[++i]; conds.push((l) => new RegExp(`\\.${pt}[ :,]`).test(l)); } else if (w === 'src' || w === 'dst') { const h = expr[++i] === 'host' ? expr[++i] : expr[i]; conds.push((l) => { const m = /IP (\S+) > (\S+):/.exec(l); if (!m) return false; const side = w === 'src' ? m[1] : m[2]; return side === h || side.startsWith(h + '.'); }); } else { out.push(`tcpdump: syntax error in filter expression: syntax error`); return out.join('\n'); } }
        out.push(`reading from file ${rf}, link-type EN10MB (Ethernet), snapshot length 262144`);
        r.c.replace(/\n$/, '').split('\n').filter((l) => conds.every((f) => f(l))).slice(0, cnt).forEach((l) => out.push(l));
        break;
      }
      case '[': case 'test': {
        let a = args.slice(); if (cmd === '[') { if (a[a.length - 1] !== ']') { out.push("bash: [: missing `]'"); S.rcx = 2; break; } a = a.slice(0, -1); }
        let neg = false; if (a[0] === '!') { neg = true; a = a.slice(1); }
        const un = (o) => a[1] === undefined ? '' : a[1];
        const node = (x) => { const p = this.norm(S, x); return this.reach(S, p) === true ? S.fs[p] : null; };
        let ok = false;
        if (a.length === 1) ok = a[0] !== '';
        else if (a.length === 2) { const n = node(a[1]); ok = { '-e': !!n, '-f': n?.t === 'f', '-d': n?.t === 'd', '-r': !!n && this.can(S, n, 'r'), '-w': !!n && this.can(S, n, 'w'), '-x': !!n && this.can(S, n, 'x'), '-s': !!n && n.t === 'f' && n.c.length > 0, '-z': a[1] === '', '-n': a[1] !== '' }[a[0]] ?? false; }
        else if (a.length === 3) { const [x, op, y] = a, nx = +x, ny = +y; const isn = (v) => /^-?\d+$/.test(v);
          if (['-eq', '-ne', '-gt', '-lt', '-ge', '-le'].includes(op) && !(isn(x) && isn(y))) { out.push(`bash: [: ${isn(x) ? y : x}: integer expression expected`); S.rcx = 2; break; }
          ok = { '=': x === y, '==': x === y, '!=': x !== y, '-eq': nx === ny, '-ne': nx !== ny, '-gt': nx > ny, '-lt': nx < ny, '-ge': nx >= ny, '-le': nx <= ny }[op] ?? false; }
        S.rcx = (ok !== neg) ? 0 : 1; break;
      }
      case 'true': S.rcx = 0; break;
      case 'false': S.rcx = 1; break;
      case 'bash': case 'sh': case 'source': case '.': {
        const f = ops[0]; if (!f) { out.push('(المحاكاة: لا توجد صدفة تفاعلية متداخلة؛ اكتب bash ملف.sh)'); break; }
        const r = this.readf(S, f, cmd); if (r.e) { out.push(r.e.replace(`${cmd}: ${f}:`, `${cmd}: ${f}:`)); S.rcx = 127; break; }
        S.outs.push(out.join('\n')); out.length = 0; const save = S.outs; S.outs = [];
        this.seq(S, r.c.replace(/^#!.*\n/, ''), 1); const res = S.outs.filter((x) => x !== '').join('\n'); S.outs = save; out.push(res); S.rcx = S.rc; break;
      }
      case 'getent': {
        if (ops[0] === 'passwd' || ops[0] === 'group') {
          const f = this.readf(S, '/etc/' + ops[0], 'getent'); if (f.e) break;
          f.c.replace(/\n$/, '').split('\n').filter((l) => !ops[1] || l.split(':')[0] === ops[1] || l.split(':')[2] === ops[1]).forEach((l) => out.push(l));
          if (ops[1] && !out.length) S.rcx = 2; break;
        }
        if (ops[0] !== 'hosts' || !ops[1]) { out.push('(المحاكاة: getent passwd|group|hosts [الاسم])'); break; }
        const host = ops[1], line = (S.fs['/etc/hosts']?.c || '').split('\n').find((l) => l.split(/\s+/).slice(1).includes(host)), ip = line ? line.split(/\s+/)[0] : (S.net?.dns || {})[host];
        if (ip) out.push(`${ip.padEnd(15)} ${host}`); else S.rcx = 2;
        break;
      }
      case 'groups': out.push(S.groups.join(' ')); break;
      case 'systemctl': {
        const sub = ops[0] || 'list-units', name = (ops[1] || '').replace(/\.service$/, ''), sv = S.svcs.find((x) => x.n === name);
        if (['start', 'stop', 'restart', 'enable', 'disable', 'reload', 'mask'].includes(sub)) { if (!name) { out.push(`Too few arguments.`); S.rcx = 1; break; } out.push(`Failed to ${sub} ${name}.service: Interactive authentication required.`, `See system logs and 'systemctl status ${name}.service' for details.`); S.rcx = 1; break; }
        if (sub === 'status') {
          if (!sv) { out.push(`Unit ${name}.service could not be found.`); S.rcx = 4; break; }
          const dot = sv.a === 'active' ? '●' : sv.a === 'failed' ? '×' : '○';
          out.push(`${dot} ${sv.n}.service - ${sv.d}`, `     Loaded: loaded (/lib/systemd/system/${sv.n}.service; ${sv.e}; preset: enabled)`, `     Active: ${sv.a} (${sv.a === 'active' ? 'running' : sv.a === 'failed' ? 'Result: exit-code' : 'dead'}) since Mon 2026-12-15 09:00:00 UTC; 1h ago`);
          if (sv.pid && sv.a === 'active') out.push(`   Main PID: ${sv.pid} (${sv.exe || sv.n})`);
          const L = S.journal.filter((j) => j.u === sv.n).slice(-5); if (L.length) out.push('', ...L.map((j) => `${j.t} irtaqi-lab ${j.id}: ${j.m}`));
          S.rcx = sv.a === 'active' ? 0 : 3; break;
        }
        if (sub === 'is-active') { out.push(sv ? (sv.a === 'active' ? 'active' : sv.a) : 'inactive'); S.rcx = sv?.a === 'active' ? 0 : 3; break; }
        if (sub === 'is-enabled') { out.push(sv ? sv.e : `Failed to get unit file state for ${name}.service: No such file or directory`); S.rcx = sv?.e === 'enabled' ? 0 : 1; break; }
        if (sub === 'list-units' || sub === 'list-unit-files') {
          const st = (args.find((x) => x.startsWith('--state=')) || '').slice(8), files = sub === 'list-unit-files';
          const L = S.svcs.filter((x) => files ? true : (st ? (st === 'running' ? x.a === 'active' : x.a === st) : x.a !== 'inactive'));
          if (files) { out.push('UNIT FILE                    STATE           PRESET'); L.forEach((x) => out.push(`${(x.n + '.service').padEnd(28)} ${x.e.padEnd(15)} enabled`)); out.push('', `${L.length} unit files listed.`); }
          else { out.push('  UNIT                         LOAD   ACTIVE SUB     DESCRIPTION'); L.forEach((x) => out.push(`${x.a === 'failed' ? '●' : ' '} ${(x.n + '.service').padEnd(28)} loaded ${x.a.padEnd(6)} ${(x.a === 'active' ? 'running' : x.a === 'failed' ? 'failed' : 'dead').padEnd(7)} ${x.d}`)); out.push('', `${L.length} loaded units listed.`); }
          break;
        }
        out.push(`Unknown command verb '${sub}'.`); S.rcx = 1; break;
      }
      case 'journalctl': {
        let L = S.journal.slice(); const ui = args.indexOf('-u'), ni = args.indexOf('-n'), pi = args.indexOf('-p');
        const P = { emerg: 0, alert: 1, crit: 2, err: 3, warning: 4, notice: 5, info: 6, debug: 7 };
        if (!S.groups.some((g) => ['adm', 'systemd-journal'].includes(g))) { L = L.filter((j) => j.user === S.user); out.push('Hint: You are currently not seeing messages from other users and the system.', "      Users in groups 'adm', 'systemd-journal' can see all messages.", "      Pass -q to turn off this notice."); }
        if (ui >= 0) { const u = (args[ui + 1] || '').replace(/\.service$/, ''); L = L.filter((j) => j.u === u); }
        if (pi >= 0) { const v = args[pi + 1]; const lim = /^\d$/.test(v) ? +v : P[v]; if (lim === undefined) { out.push(`Failed to parse priority value: ${v}`); S.rcx = 1; break; } L = L.filter((j) => (j.p ?? 6) <= lim); }
        if (ni >= 0) L = L.slice(-(+args[ni + 1] || 10));
        if (!L.length) out.push('-- No entries --'); else L.forEach((j) => out.push(`${j.t} irtaqi-lab ${j.id}: ${j.m}`));
        break;
      }
      case 'apt': case 'apt-get': {
        const sub = ops[0];
        if (['install', 'remove', 'purge', 'upgrade', 'update', 'autoremove'].includes(sub)) {
          if (sub === 'update') { out.push('Reading package lists... Done', 'E: Could not open lock file /var/lib/apt/lists/lock - open (13: Permission denied)', 'E: Unable to lock directory /var/lib/apt/lists/'); S.rcx = 100; break; }
          out.push('E: Could not open lock file /var/lib/dpkg/lock-frontend - open (13: Permission denied)', 'E: Unable to acquire the dpkg frontend lock (/var/lib/dpkg/lock-frontend), are you root?'); S.rcx = 100; break;
        }
        if (sub === 'list') {
          out.push('Listing... Done'); const up = args.some((x) => /^--upgrad/.test(x)), inst = args.includes('--installed');
          S.pkgs.filter((k) => (!up || k.nv) && (!inst || true)).forEach((k) => out.push(up ? `${k.n}/stable-security ${k.nv} amd64 [upgradable from: ${k.v}]` : `${k.n}/stable,now ${k.v} amd64 [installed]`));
          break;
        }
        if (sub === 'show') { const k = S.pkgs.find((x) => x.n === ops[1]); if (!k) { out.push(`N: Unable to locate package ${ops[1] || ''}`, `E: No packages found`); S.rcx = 100; break; } out.push(`Package: ${k.n}`, `Version: ${k.v}`, `Priority: optional`, `Maintainer: ${k.mt || 'Debian Maintainers'}`, `Description: ${k.d}`); break; }
        out.push(`E: Invalid operation ${sub || ''}`); S.rcx = 100; break;
      }
      case 'dpkg': {
        if (!flags.includes('l')) { out.push('(المحاكاة: dpkg -l فقط)'); break; }
        out.push('Desired=Unknown/Install/Remove/Purge/Hold', '| Status=Not/Inst/Conf-files/Unpacked/halF-conf/Half-inst/trig-aWait/Trig-pend', '|/ Err?=(none)/Reinst-required (Status,Err: uppercase=bad)', '||/ Name           Version          Architecture Description', '+++-==============-================-============-=================================');
        S.pkgs.forEach((k) => out.push(`ii  ${k.n.padEnd(14)} ${k.v.padEnd(16)} amd64        ${k.d}`)); break;
      }
      case 'ps': {
        const bsd = ops.some((x) => /^[aux]+$/.test(x)), all = bsd || /[eA]/.test(flags), full = flags.includes('f');
        const me = S.npid++, list = S.procs.concat([{ pid: me, user: S.user, tty: 'pts/0', cmd: 'ps' + (args.length ? ' ' + args.join(' ') : ''), st: 'R+', cpu: 0, mem: 0.1, ppid: 1201 }]);
        (S._segs || []).forEach((sg, k) => { if (k !== S._si) list.push({ pid: S.npid++, user: S.user, tty: 'pts/0', cmd: sg.split(/\s+/)[0] === 'grep' ? sg.replace(/^grep/, 'grep --color=auto') : sg, st: 'S+', cpu: 0, mem: 0.0, ppid: 1201 }); });
        const sel = all ? list : list.filter((p) => p.user === S.user && p.tty === 'pts/0');
        const short = (p) => (bsd || full ? p.cmd : p.cmd.split(' ')[0].split('/').pop().replace(/^-/, ''));
        if (bsd) { out.push('USER         PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND'); sel.forEach((p) => out.push(`${p.user.padEnd(8)} ${String(p.pid).padStart(7)} ${p.cpu.toFixed(1).padStart(4)} ${p.mem.toFixed(1).padStart(4)} ${String(p.vsz || 9000).padStart(6)} ${String(p.rss || 3000).padStart(5)} ${(p.tty || '?').padEnd(8)} ${(p.st || 'S').padEnd(4)} 10:00   ${p.cpu > 50 ? '12:41' : '0:00'} ${p.cmd}`)); }
        else if (full) { out.push('UID          PID    PPID  C STIME TTY          TIME CMD'); sel.forEach((p) => out.push(`${p.user.padEnd(8)} ${String(p.pid).padStart(7)} ${String(p.ppid ?? 1).padStart(7)} ${String(Math.min(99, Math.round(p.cpu))).padStart(2)} 10:00 ${(p.tty || '?').padEnd(8)} ${p.cpu > 50 ? '00:12:41' : '00:00:00'} ${p.cmd}`)); }
        else { out.push('    PID TTY          TIME CMD'); sel.forEach((p) => out.push(`${String(p.pid).padStart(7)} ${(p.tty || '?').padEnd(8)} ${p.cpu > 50 ? '00:12:41' : '00:00:00'} ${short(p)}`)); }
        break;
      }
      case 'pgrep': {
        if (!ops.length) { out.push('pgrep: no matching criteria specified'); break; }
        S.procs.filter((p) => p.cmd.split(' ')[0].split('/').pop().includes(ops[0]) || (flags.includes('f') && p.cmd.includes(ops[0]))).forEach((p) => out.push(String(p.pid)));
        break;
      }
      case 'kill': {
        const SIG = { HUP: 1, INT: 2, KILL: 9, TERM: 15, STOP: 19, CONT: 18 };
        if (args[0] === '-l') { out.push(' 1) SIGHUP\t 2) SIGINT\t 3) SIGQUIT\t 9) SIGKILL\t15) SIGTERM\t18) SIGCONT\t19) SIGSTOP'); break; }
        let sig = 15, rest = args;
        if (args[0] === '-s' && args[1]) { sig = SIG[args[1].toUpperCase().replace(/^SIG/, '')] || +args[1]; rest = args.slice(2); }
        else if (args[0] && args[0].startsWith('-')) { const v = args[0].slice(1).toUpperCase().replace(/^SIG/, ''); sig = /^\d+$/.test(v) ? +v : SIG[v]; rest = args.slice(1); if (!sig) { out.push(`bash: kill: ${args[0].slice(1)}: invalid signal specification`); break; } }
        if (!rest.length) { out.push('kill: usage: kill [-s sigspec | -n signum | -sigspec] pid | jobspec ... or kill -l [sigspec]'); break; }
        rest.forEach((t) => {
          if (!/^\d+$/.test(t)) { out.push(`bash: kill: ${t}: arguments must be process or job IDs`); return; }
          const i = S.procs.findIndex((p) => p.pid === +t);
          if (i < 0) { out.push(`bash: kill: (${t}) - No such process`); return; }
          const p = S.procs[i];
          if (p.user !== S.user) { out.push(`bash: kill: (${t}) - Operation not permitted`); return; }
          S.sig.push({ pid: p.pid, sig });
          if (sig === 19) { p.st = 'T'; return; }
          if (sig === 18) { p.st = p.cpu > 50 ? 'R' : 'S'; return; }
          if (sig === 9 || !(p.trap || []).includes(sig)) S.procs.splice(i, 1);
        });
        break;
      }
      case 'uname': { const sy = S.sys || {}; out.push(flags.includes('a') ? `Linux irtaqi-lab ${sy.kernel || '6.8.0-45-generic'} #45-Ubuntu SMP PREEMPT_DYNAMIC x86_64 x86_64 x86_64 GNU/Linux` : flags.includes('r') ? (sy.kernel || '6.8.0-45-generic') : 'Linux'); break; }
      case 'hostname': out.push((S.fs['/etc/hostname']?.c || 'irtaqi-lab\n').trim()); break;
      case 'nproc': out.push(String((S.sys || {}).cpus || 2)); break;
      case 'free': {
        const m = (S.sys || {}).mem || { total: 3984588, used: 1258291, free: 1677721, shared: 12288, cache: 1048576, avail: 2516582, swap: 2097148 };
        const h = (k) => { if (!flags.includes('h')) return String(k); if (!k) return '0B'; const u = ['Ki', 'Mi', 'Gi', 'Ti']; let v = k, i = 0; while (v >= 1000 && i < 3) { v /= 1024; i++; } return (v < 10 ? v.toFixed(1) : Math.round(v)) + u[i]; };
        const c = (x) => h(x).padStart(12);
        out.push('               total        used        free      shared  buff/cache   available');
        out.push(`Mem:    ${c(m.total)}${c(m.used)}${c(m.free)}${c(m.shared)}${c(m.cache)}${c(m.avail)}`);
        out.push(`Swap:   ${c(m.swap)}${c(0)}${c(m.swap)}`);
        break;
      }
      case 'df': {
        out.push(flags.includes('h') ? 'Filesystem      Size  Used Avail Use% Mounted on' : 'Filesystem     1K-blocks    Used Available Use% Mounted on');
        const rows = (S.sys || {}).disks || [['/dev/sda1', 20509264, 7445212, 12000148, '/'], ['tmpfs', 1992292, 0, 1992292, '/dev/shm']];
        const H = (k) => { const u = ['K', 'M', 'G', 'T']; let v = k, i = 0; while (v >= 1024 && i < 3) { v /= 1024; i++; } return k === 0 ? '0' : (v < 10 ? v.toFixed(1) : Math.round(v)) + u[i]; };
        const mountOf = (o) => { const q = this.norm(S, o); return rows.filter((r) => q === r[4] || q.startsWith(r[4] === '/' ? '/' : r[4] + '/')).sort((a, b) => b[4].length - a[4].length)[0]; };
        (ops.length ? [...new Set(ops.map(mountOf).filter(Boolean))] : rows).forEach(([fsn, size, used, av, mnt]) => {
          const pc = size ? Math.ceil((used * 100) / (used + av)) + '%' : '-';
          out.push(flags.includes('h') ? `${fsn.padEnd(14)} ${H(size).padStart(5)} ${H(used).padStart(5)} ${H(av).padStart(5)} ${pc.padStart(4)} ${mnt}` : `${fsn.padEnd(14)} ${String(size).padStart(9)} ${String(used).padStart(7)} ${String(av).padStart(9)} ${pc.padStart(4)} ${mnt}`);
        });
        break;
      }
      case 'ip': {
        const N = S.net; const sub = (ops[0] || '').toLowerCase();
        if (!N) { out.push('ip: الشبكة غير مفعّلة في هذا المختبر'); break; }
        if (['a', 'addr', 'address'].includes(sub)) {
          out.push('1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000', '    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00', '    inet 127.0.0.1/8 scope host lo', '       valid_lft forever preferred_lft forever');
          out.push(`2: ${N.dev}: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP group default qlen 1000`, `    link/ether ${N.mac} brd ff:ff:ff:ff:ff:ff`, `    inet ${N.ip}/${N.pfx} brd ${N.brd} scope global dynamic ${N.dev}`, '       valid_lft 86123sec preferred_lft 86123sec');
        } else if (['l', 'link'].includes(sub)) {
          out.push('1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN mode DEFAULT group default qlen 1000', '    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00');
          out.push(`2: ${N.dev}: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP mode DEFAULT group default qlen 1000`, `    link/ether ${N.mac} brd ff:ff:ff:ff:ff:ff`);
          (N.vlans || []).forEach((v, i) => out.push(`${3 + i}: ${N.dev}.${v}@${N.dev}: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc noqueue state UP mode DEFAULT group default qlen 1000`, `    link/ether ${N.mac} brd ff:ff:ff:ff:ff:ff`));
        } else if (['r', 'route'].includes(sub) && ops[1] === 'get') {
          const dst = ops[2]; if (!dst || !/^\d+\.\d+\.\d+\.\d+$/.test(dst)) { out.push('Error: any valid prefix is expected rather than "' + (dst || '') + '".'); break; }
          const toN = (a) => a.split('.').reduce((x, y) => x * 256 + +y, 0), d = toN(dst);
          const rts = [{ net: N.netaddr, pfx: N.pfx, dev: N.dev, kernel: true }, ...(N.routes || []), { net: '0.0.0.0', pfx: 0, via: N.gw, dev: N.dev }];
          const best = rts.filter((r) => { const m = r.pfx ? (2 ** 32 - 2 ** (32 - r.pfx)) : 0; return (Math.floor(d / 2 ** (32 - r.pfx)) === Math.floor(toN(r.net) / 2 ** (32 - r.pfx))) || r.pfx === 0; }).sort((a, b) => b.pfx - a.pfx)[0];
          out.push(`${dst} ${best.via ? 'via ' + best.via + ' ' : ''}dev ${best.dev || N.dev} src ${N.ip} uid 1000`, '    cache');
        } else if (['n', 'neigh', 'neighbour', 'neighbor'].includes(sub)) {
          (S.neigh || []).forEach(([ip, mac, st]) => out.push(st === 'FAILED' || st === 'INCOMPLETE' ? `${ip} dev ${N.dev} ${st}` : `${ip} dev ${N.dev} lladdr ${mac} ${st}`));
        } else if (['r', 'route'].includes(sub)) {
          out.push(`default via ${N.gw} dev ${N.dev} proto dhcp metric 100`, ...(N.routes || []).map((r) => `${r.net}/${r.pfx} via ${r.via} dev ${r.dev || N.dev} proto static`), `${N.netaddr}/${N.pfx} dev ${N.dev} proto kernel scope link src ${N.ip} metric 100`);
        } else out.push(`Object "${ops[0] || ''}" is unknown, try "ip help".`);
        break;
      }
      case 'ping': {
        const N = S.net; if (!N) { out.push('ping: connect: Network is unreachable'); break; }
        let cnt = 4, host = null; for (let i = 0; i < args.length; i++) { if (args[i] === '-c') { cnt = Math.max(1, Math.min(10, +args[i + 1] || 1)); i++; } else if (!args[i].startsWith('-')) host = args[i]; }
        if (!host) { out.push('ping: usage error: Destination address required'); break; }
        let ip = /^\d+\.\d+\.\d+\.\d+$/.test(host) ? host : null;
        if (!ip) { const line = (S.fs['/etc/hosts']?.c || '').split('\n').find((l) => l.split(/\s+/).slice(1).includes(host)); ip = line ? line.split(/\s+/)[0] : (N.dns || {})[host] || null; }
        if (!ip) { out.push(`ping: ${host}: Name or service not known`); break; }
        const up = ip === N.ip || ip.startsWith('127.') || (N.up || []).includes(ip), mac = (N.macs || {})[ip];
        if (ip.startsWith(N.netaddr.split('.').slice(0, 3).join('.') + '.') && ip !== N.ip) { S.neigh = (S.neigh || []).filter((x) => x[0] !== ip); S.neigh.push(up ? [ip, mac || '52:54:00:12:35:' + ip.split('.')[3].padStart(2, '0').slice(-2), 'REACHABLE'] : [ip, '', 'FAILED']); } ttl = ip === N.ip || ip.startsWith('127.') ? 64 : (N.ttl || {})[ip] || 64;
        out.push(`PING ${host} (${ip}) 56(84) bytes of data.`);
        const ts = []; for (let i = 1; i <= cnt; i++) if (up) { const t = ip.startsWith('127.') || ip === N.ip ? 0.03 + i * 0.004 : 0.4 + ((i * 37) % 9) / 10; ts.push(t); out.push(`64 bytes from ${ip === host ? ip : host + ' (' + ip + ')'}: icmp_seq=${i} ttl=${ttl} time=${t.toFixed(3)} ms`); }
        out.push('', `--- ${host} ping statistics ---`, `${cnt} packets transmitted, ${up ? cnt : 0} received, ${up ? 0 : 100}% packet loss, time ${(cnt - 1) * 1001}ms`);
        if (up) { const mn = Math.min(...ts), mx = Math.max(...ts), av = ts.reduce((a, b) => a + b, 0) / ts.length; out.push(`rtt min/avg/max/mdev = ${mn.toFixed(3)}/${av.toFixed(3)}/${mx.toFixed(3)}/${((mx - mn) / 2).toFixed(3)} ms`); }
        if (!args.includes('-c')) out.push('(المحاكاة توقفت بعد 4 حزم.', 'في Linux الحقيقي يستمر ping حتى Ctrl+C،', 'لذلك استعمل ‎-c)');
        break;
      }
      case 'git': { const r = this.git(S, args); if (r) out.push(r); break; }
      case 'sudo': case 'su': out.push(`${cmd}: غير مدعوم في هذه المحاكاة.`, 'أنت مستخدم عادي بلا صلاحيات إدارة.'); break;
      default:
        if (/^\.?\.?\//.test(cmd)) { const p = this.norm(S, cmd), n = S.fs[p], r = this.reach(S, p); if (r !== true || !n) { out.push(`bash: ${cmd}: ${r === false ? 'Permission denied' : 'No such file or directory'}`); S.rcx = r === false ? 126 : 127; break; } if (n.t === 'd') { out.push(`bash: ${cmd}: Is a directory`); S.rcx = 126; break; } if (!this.can(S, n, 'x') || !this.can(S, n, 'r')) { out.push(`bash: ${cmd}: Permission denied`); S.rcx = 126; break; } return this.exec(S, 'bash ' + cmd, stdin); }
        out.push(`bash: ${cmd}: command not found`); S.rcx = 127;
    }
    return out.join('\n');
  },
  prompt(S) { const p = S.cwd === '/home/student' ? '~' : S.cwd.startsWith('/home/student/') ? '~' + S.cwd.slice(13) : S.cwd; return `student@irtaqi-lab:${p}$`; },
  check(S, c) {
    if (!c) return false;
    switch (c.k) {
      case 'ran': return (S.pipe || []).some((x) => x.cmd === c.cmd);
      case 'ranflag': return (S.pipe || []).some((x) => x.cmd === c.cmd && x.flags.includes(c.flag));
      case 'cwd': return S.cwd === c.path;
      case 'exists': return !!S.fs[c.path] && S.fs[c.path].t === c.type;
      case 'content': return !!S.fs[c.path] && S.fs[c.path].c.startsWith(c.starts);
      case 'mode': return !!S.fs[c.path] && (S.fs[c.path].m & 0o777) === c.mode;
      case 'out': return (S.last || '').includes(c.includes);
      case 'sig': return S.sig.some((x) => x.pid === c.pid && (c.sigs || [c.sig]).includes(x.sig));
      case 'gone': return !S.procs.some((p) => p.pid === c.pid);
      case 'all': return c.of.every((x) => this.check(S, x));
      case 'ranarg': return (S.pipe || []).some((x) => x.cmd === c.cmd && (c.any || [c.arg]).some((a) => x.args.includes(a)));
      case 'missing': return !S.fs[c.path];
      case 'git': return this.gCheck(S, c);
      case 'outre': return new RegExp(c.re).test(S.last || '');
    }
    return false;
  }
};
/* ---------- 🌿 محاكي Git تعليمي داخل CyTerm (ليس Git حقيقياً) ----------
   يحاكي: init، config، status، add، rm [--cached]، commit -m، log [--oneline -p]، show، diff [--staged]،
   restore [--staged]، branch، switch [-c]، checkout [-b]، merge (تقديم سريع أو دمج ثلاثي مع تعارضات)، و.gitignore.
   الهدف: فهم الحالات الثلاث (العمل/التجهيز/المستودع) وأن التاريخ لا يُنسى. */
Object.assign(CyTerm, {
  gHash(s) { let out = ''; for (let k = 0; k < 5; k++) { let h = 0x811c9dc5 ^ k; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } out += h.toString(16).padStart(8, '0'); } return out; },
  gRepo(S) { const g = S.git || {}; let d = S.cwd; for (;;) { if (g[d]) return g[d]; if (d === '/') return null; d = this.parent(d); } },
  gWork(S, R) { const pre = R.root === '/' ? '/' : R.root + '/', t = {}; Object.keys(S.fs).forEach((p) => { if (!p.startsWith(pre) || S.fs[p].t !== 'f') return; const rel = p.slice(pre.length); if (rel === '.git' || rel.startsWith('.git/')) return; t[rel] = S.fs[p].c; }); return t; },
  gIgnored(S, R, rel) {
    const gi = S.fs[(R.root === '/' ? '' : R.root) + '/.gitignore']; if (!gi) return false;
    const name = rel.split('/').pop();
    let ign = false;
    gi.c.split('\n').map((x) => x.trim()).filter((x) => x && !x.startsWith('#')).forEach((raw) => {
      const neg = raw.startsWith('!'), pat = neg ? raw.slice(1) : raw; let hit;
      if (pat.endsWith('/')) { const d = pat.slice(0, -1).replace(/^\//, ''); hit = rel.split('/').slice(0, -1).includes(d) || rel.startsWith(d + '/'); }
      else { const re = new RegExp('^' + pat.replace(/^\//, '').replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '[^/]*').replace(/\?/g, '[^/]') + '$'); hit = pat.includes('/') ? re.test(rel) : re.test(name) || rel.split('/').slice(0, -1).some((seg) => re.test(seg)); }
      if (hit) ign = !neg;
    });
    return ign;
  },
  gHead(R) { return R.branches[R.head] || null; },
  gTree(R, id) { return id ? R.commits[id].tree : {}; },
  gAnc(R, a, b) { /* هل a سلف لـ b؟ */ const seen = new Set(), st = [b]; while (st.length) { const x = st.pop(); if (!x || seen.has(x)) continue; if (x === a) return true; seen.add(x); st.push(...R.commits[x].parents); } return false; },
  gChain(R, id) { const out = [], seen = new Set(), st = [id]; while (st.length) { const x = st.shift(); if (!x || seen.has(x)) continue; seen.add(x); out.push(x); st.push(...R.commits[x].parents); } return out.sort((a, b) => R.commits[b].n - R.commits[a].n); },
  gDiff(a, b, name) {
    const A = a == null ? [] : a.replace(/\n$/, '').split('\n'), B = b == null ? [] : b.replace(/\n$/, '').split('\n'), out = [`diff --git a/${name} b/${name}`];
    if (a == null) out.push('new file mode 100644'); if (b == null) out.push('deleted file mode 100644');
    out.push(`--- ${a == null ? '/dev/null' : 'a/' + name}`, `+++ ${b == null ? '/dev/null' : 'b/' + name}`);
    /* فرق بسيط بأطول تسلسل مشترك */
    const n = A.length, m = B.length, L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    let i = 0, j = 0; out.push(`@@ -1,${n} +1,${m} @@`);
    while (i < n || j < m) { if (i < n && j < m && A[i] === B[j]) { out.push(' ' + A[i]); i++; j++; } else if (j < m && (i >= n || L[i][j + 1] >= L[i + 1][j])) { out.push('+' + B[j]); j++; } else { out.push('-' + A[i]); i++; } }
    return out;
  },
  gTreeDiff(t1, t2) { return [...new Set([...Object.keys(t1), ...Object.keys(t2)])].sort().filter((k) => t1[k] !== t2[k]); },
  gState(S, R) {
    const head = this.gTree(R, this.gHead(R)), W = this.gWork(S, R), I = R.index;
    const cf = R.conflicts || [], staged = this.gTreeDiff(head, I).filter((k) => !cf.includes(k)).map((k) => [k in head ? (k in I ? 'modified' : 'deleted') : 'new file', k]);
    const unstaged = Object.keys(I).sort().filter((k) => W[k] !== I[k] && !cf.includes(k)).map((k) => [k in W ? 'modified' : 'deleted', k]);
    const untracked = Object.keys(W).sort().filter((k) => !(k in I) && !this.gIgnored(S, R, k));
    return { staged, unstaged, untracked, W };
  },
  gWrite(S, R, tree) { /* يكتب شجرة في مجلد العمل ويحذف الملفات المتتبعة غير الموجودة فيها */
    const pre = R.root === '/' ? '' : R.root;
    Object.keys(R.index).forEach((k) => { if (!(k in tree)) delete S.fs[pre + '/' + k]; });
    Object.entries(tree).forEach(([k, c]) => { const parts = k.split('/'); let d = pre; parts.slice(0, -1).forEach((x) => { d += '/' + x; if (!S.fs[d]) S.fs[d] = { t: 'd', m: 0o755, o: S.user, g: S.user, c: '', mt: 'Dec 15 10:05' }; }); const p = pre + '/' + k; if (S.fs[p]) S.fs[p].c = c; else S.fs[p] = { t: 'f', m: 0o644, o: S.user, g: S.user, c, mt: 'Dec 15 10:05' }; });
  },
  gCommit(S, R, msg, parents, tree) {
    R.seq = (R.seq || 0) + 1; const id = this.gHash(msg + '|' + parents.join(',') + '|' + R.seq + '|' + JSON.stringify(tree));
    const cfg = S.gitcfg || {}; R.commits[id] = { id, msg, parents, tree: { ...tree }, n: R.seq, author: `${cfg['user.name']} <${cfg['user.email']}>`, date: `Tue Dec 15 10:${String(4 + R.seq).padStart(2, '0')}:00 2026 +0100` };
    R.branches[R.head] = id; return id;
  },
  gLogEntry(R, id, oneline, deco) {
    const c = R.commits[id], d = deco ? Object.entries(R.branches).filter(([, v]) => v === id).map(([b]) => (b === R.head ? 'HEAD -> ' + b : b)) : [];
    const ds = d.length ? ` (${d.join(', ')})` : '';
    if (oneline) return [`${id.slice(0, 7)}${ds} ${c.msg}`];
    return [`commit ${id}${ds}`, ...(c.parents.length > 1 ? [`Merge: ${c.parents.map((x) => x.slice(0, 7)).join(' ')}`] : []), `Author: ${c.author}`, `Date:   ${c.date}`, '', `    ${c.msg}`, ''];
  },
  gFind(R, ref) { if (!ref || ref === 'HEAD') return this.gHead(R); if (R.branches[ref]) return R.branches[ref]; const m = /^HEAD~(\d+)$/.exec(ref); if (m) { let x = this.gHead(R); for (let k = 0; k < +m[1] && x; k++) x = R.commits[x].parents[0]; return x; } const ids = Object.keys(R.commits).filter((x) => x.startsWith(ref.toLowerCase())); return ref.length >= 4 && ids.length === 1 ? ids[0] : null; },
  git(S, args) {
    const sub = args[0], rest = args.slice(1), out = [], R = this.gRepo(S);
    const need = () => { if (!R) { out.push('fatal: not a git repository (or any of the parent directories): .git'); S.rcx = 128; return false; } return true; };
    const relOf = (t) => { const p = this.norm(S, t), pre = R.root === '/' ? '/' : R.root + '/'; return p === R.root ? '' : p.startsWith(pre) ? p.slice(pre.length) : null; };
    switch (sub) {
      case undefined: case 'help': case '--help': out.push('usage: git <command> [<args>]', '', 'المدعوم في المحاكاة: init config status add rm commit log show diff restore branch switch checkout merge'); break;
      case 'init': {
        S.git = S.git || {}; const root = S.cwd;
        if (S.git[root]) { out.push(`Reinitialized existing Git repository in ${root}/.git/`); break; }
        S.git[root] = { root, index: {}, commits: {}, branches: {}, head: 'main' };
        S.fs[(root === '/' ? '' : root) + '/.git'] = { t: 'd', m: 0o755, o: S.user, g: S.user, c: '', mt: 'Dec 15 10:05' };
        out.push(`Initialized empty Git repository in ${root}/.git/`); break;
      }
      case 'config': {
        S.gitcfg = S.gitcfg || {}; const a = rest.filter((x) => x !== '--global');
        if (a[0] === '--list' || a[0] === '-l') { Object.entries(S.gitcfg).forEach(([k, v]) => out.push(`${k}=${v}`)); break; }
        if (!a[0]) { out.push('usage: git config [<options>]'); S.rcx = 129; break; }
        if (a.length === 1) { if (S.gitcfg[a[0]] != null) out.push(S.gitcfg[a[0]]); else S.rcx = 1; break; }
        S.gitcfg[a[0]] = a.slice(1).join(' '); break;
      }
      case 'status': {
        if (!need()) break; const st = this.gState(S, R);
        out.push(`On branch ${R.head}`); if (R.merging) out.push(...((R.conflicts || []).length ? ['You have unmerged paths.', '  (fix conflicts and run "git commit")'] : ['All conflicts fixed but you are still merging.', '  (use "git commit" to conclude merge)']));
        if (!this.gHead(R)) out.push('', 'No commits yet');
        const cf = R.conflicts || [];
        if (st.staged.length) out.push('', 'Changes to be committed:', '  (use "git restore --staged <file>..." to unstage)', ...st.staged.map(([k, f]) => `\t${(k + ':').padEnd(12)}${f}`));
        if (cf.length) out.push('', 'Unmerged paths:', '  (use "git add <file>..." to mark resolution)', ...cf.map((f) => `\tboth modified:   ${f}`));
        if (st.unstaged.length) out.push('', 'Changes not staged for commit:', '  (use "git add <file>..." to update what will be committed)', '  (use "git restore <file>..." to discard changes in working directory)', ...st.unstaged.map(([k, f]) => `\t${(k + ':').padEnd(12)}${f}`));
        if (st.untracked.length) out.push('', 'Untracked files:', '  (use "git add <file>..." to include in what will be committed)', ...st.untracked.map((f) => '\t' + f));
        if (!st.staged.length && !st.unstaged.length && !cf.length) out.push('', st.untracked.length ? 'nothing added to commit but untracked files present (use "git add" to track)' : this.gHead(R) ? 'nothing to commit, working tree clean' : 'nothing to commit (create/copy files and use "git add" to track)');
        break;
      }
      case 'add': {
        if (!need()) break; const force = rest.includes('-f') || rest.includes('--force'), paths = rest.filter((x) => !x.startsWith('-'));
        if (!paths.length) { out.push('Nothing specified, nothing added.', "hint: Maybe you wanted to say 'git add .'?"); break; }
        const W = this.gWork(S, R), ign = [];
        for (const t of paths) {
          const rel = relOf(t); if (rel === null) { out.push(`fatal: ${t}: '${t}' is outside repository at '${R.root}'`); S.rcx = 128; return out.join('\n'); }
          const inDir = (k) => rel === '' || k === rel || k.startsWith(rel + '/');
          const hits = Object.keys(W).filter(inDir), dels = Object.keys(R.index).filter((k) => inDir(k) && !(k in W));
          if (!hits.length && !dels.length) { out.push(`fatal: pathspec '${t}' did not match any files`); S.rcx = 128; return out.join('\n'); }
          hits.forEach((k) => { if (!(k in R.index) && this.gIgnored(S, R, k) && !force) { if (k === rel) ign.push(t); return; } R.index[k] = W[k]; if (R.conflicts) R.conflicts = R.conflicts.filter((x) => x !== k); });
          dels.forEach((k) => delete R.index[k]);
        }
        if (ign.length) { out.push('The following paths are ignored by one of your .gitignore files:', ...ign, 'hint: Use -f if you really want to add them.'); S.rcx = 1; }
        break;
      }
      case 'rm': {
        if (!need()) break; const cached = rest.includes('--cached'), paths = rest.filter((x) => !x.startsWith('-'));
        for (const t of paths) {
          const rel = relOf(t); if (rel == null || !(rel in R.index)) { out.push(`fatal: pathspec '${t}' did not match any files`); S.rcx = 128; return out.join('\n'); }
          delete R.index[rel]; if (!cached) delete S.fs[this.norm(S, t)]; out.push(`rm '${rel}'`);
        }
        break;
      }
      case 'commit': {
        if (!need()) break; const mi = rest.findIndex((x) => x === '-m' || x === '-am'), msg = mi >= 0 ? rest[mi + 1] : null;
        if (rest.includes('-am') || rest.includes('-a')) { const W = this.gWork(S, R); Object.keys(R.index).forEach((k) => { if (k in W) R.index[k] = W[k]; else delete R.index[k]; }); }
        if (!msg) { out.push('(المحاكاة: لا يوجد محرر نصوص — استعمل git commit -m "رسالة")'); S.rcx = 1; break; }
        const cfg = S.gitcfg || {};
        if (!cfg['user.name'] || !cfg['user.email']) { out.push('Author identity unknown', '', '*** Please tell me who you are.', '', 'Run', '', '  git config --global user.email "you@example.com"', '  git config --global user.name "Your Name"', '', 'to set your account\'s default identity.', "fatal: unable to auto-detect email address"); S.rcx = 128; break; }
        if ((R.conflicts || []).length) { out.push('error: Committing is not possible because you have unmerged files.', 'hint: Fix them up in the work tree, and then use \'git add <file>\'', 'fatal: Exiting because of an unresolved conflict.'); S.rcx = 128; break; }
        const head = this.gHead(R), ht = this.gTree(R, head), ch = this.gTreeDiff(ht, R.index);
        if (!ch.length && !R.merging) { const st = this.gState(S, R); out.push(`On branch ${R.head}`, st.untracked.length ? 'nothing added to commit but untracked files present (use "git add" to track)' : 'nothing to commit, working tree clean'); S.rcx = 1; break; }
        const parents = head ? [head] : []; if (R.merging) { parents.push(R.merging); R.merging = null; }
        const id = this.gCommit(S, R, msg, parents, R.index);
        out.push(`[${R.head}${head ? '' : ' (root-commit)'} ${id.slice(0, 7)}] ${msg}`, ` ${ch.length} file${ch.length === 1 ? '' : 's'} changed`);
        ch.forEach((k) => { if (!(k in ht)) out.push(` create mode 100644 ${k}`); else if (!(k in R.index)) out.push(` delete mode 100644 ${k}`); });
        break;
      }
      case 'log': {
        if (!need()) break; const head = this.gHead(R);
        if (!head) { out.push(`fatal: your current branch '${R.head}' does not have any commits yet`); S.rcx = 128; break; }
        const one = rest.includes('--oneline'), patch = rest.includes('-p'), all = rest.includes('--all');
        const nI = rest.findIndex((x) => /^-\d+$/.test(x) || x === '-n'); let lim = Infinity; if (nI >= 0) lim = rest[nI] === '-n' ? +rest[nI + 1] : +rest[nI].slice(1);
        let ids = all ? [...new Set(Object.values(R.branches).flatMap((b) => this.gChain(R, b)))].sort((a, b) => R.commits[b].n - R.commits[a].n) : this.gChain(R, head);
        ids.slice(0, lim).forEach((id) => { out.push(...this.gLogEntry(R, id, one, true)); if (patch) { const c = R.commits[id], pt = this.gTree(R, c.parents[0]); this.gTreeDiff(pt, c.tree).forEach((k) => out.push(...this.gDiff(pt[k], c.tree[k], k))); out.push(''); } });
        break;
      }
      case 'show': {
        if (!need()) break; const ref = rest.find((x) => !x.startsWith('-')) || 'HEAD';
        const m = /^([^:]+):(.+)$/.exec(ref);
        if (m) { const id = this.gFind(R, m[1]); if (!id) { out.push(`fatal: invalid object name '${m[1]}'.`); S.rcx = 128; break; } const c = R.commits[id].tree[m[2]]; if (c == null) { out.push(`fatal: path '${m[2]}' does not exist in '${m[1]}'`); S.rcx = 128; break; } out.push(c.replace(/\n$/, '')); break; }
        const id = this.gFind(R, ref); if (!id) { out.push(`fatal: ambiguous argument '${ref}': unknown revision or path not in the working tree.`); S.rcx = 128; break; }
        const c = R.commits[id], pt = this.gTree(R, c.parents[0]);
        out.push(...this.gLogEntry(R, id, false, true)); this.gTreeDiff(pt, c.tree).forEach((k) => out.push(...this.gDiff(pt[k], c.tree[k], k)));
        break;
      }
      case 'diff': {
        if (!need()) break; const staged = rest.includes('--staged') || rest.includes('--cached');
        if (staged) { const ht = this.gTree(R, this.gHead(R)); this.gTreeDiff(ht, R.index).forEach((k) => out.push(...this.gDiff(ht[k], R.index[k], k))); }
        else { const W = this.gWork(S, R); Object.keys(R.index).sort().filter((k) => W[k] !== R.index[k]).forEach((k) => out.push(...this.gDiff(R.index[k], W[k], k))); }
        break;
      }
      case 'restore': {
        if (!need()) break; const st = rest.includes('--staged'), paths = rest.filter((x) => !x.startsWith('-')), ht = this.gTree(R, this.gHead(R));
        for (const t of paths) {
          const rel = relOf(t); if (rel == null) continue;
          if (st) { if (rel in ht) R.index[rel] = ht[rel]; else delete R.index[rel]; }
          else { if (!(rel in R.index)) { out.push(`error: pathspec '${t}' did not match any file(s) known to git`); S.rcx = 1; continue; } const p = this.norm(S, t); if (S.fs[p]) S.fs[p].c = R.index[rel]; else S.fs[p] = { t: 'f', m: 0o644, o: S.user, g: S.user, c: R.index[rel], mt: 'Dec 15 10:05' }; }
        }
        break;
      }
      case 'branch': {
        if (!need()) break; const a = rest.filter((x) => !x.startsWith('-'));
        if (rest.includes('-d') || rest.includes('-D')) { const b = a[0]; if (!R.branches[b]) { out.push(`error: branch '${b}' not found`); S.rcx = 1; break; } if (b === R.head) { out.push(`error: cannot delete branch '${b}' used by worktree at '${R.root}'`); S.rcx = 1; break; } if (rest.includes('-d') && !this.gAnc(R, R.branches[b], this.gHead(R))) { out.push(`error: the branch '${b}' is not fully merged.`, `hint: If you are sure you want to delete it, run 'git branch -D ${b}'`); S.rcx = 1; break; } out.push(`Deleted branch ${b} (was ${R.branches[b].slice(0, 7)}).`); delete R.branches[b]; break; }
        if (!a.length) { const names = [...new Set([R.head, ...Object.keys(R.branches)])].sort(); names.forEach((b) => { if (R.branches[b] || b === R.head) out.push((b === R.head ? '* ' : '  ') + b); }); break; }
        const head = this.gHead(R); if (!head) { out.push(`fatal: not a valid object name: '${R.head}'`); S.rcx = 128; break; }
        if (R.branches[a[0]]) { out.push(`fatal: a branch named '${a[0]}' already exists`); S.rcx = 128; break; }
        R.branches[a[0]] = head; break;
      }
      case 'switch': case 'checkout': {
        if (!need()) break; const create = rest.includes('-c') || rest.includes('-b'), b = rest.filter((x) => !x.startsWith('-'))[0];
        if (!b) { out.push(sub === 'switch' ? 'fatal: missing branch or commit argument' : '(المحاكاة: git checkout اسم_الفرع)'); S.rcx = 128; break; }
        if (create) { if (R.branches[b]) { out.push(`fatal: a branch named '${b}' already exists`); S.rcx = 128; break; } const head = this.gHead(R); if (head) R.branches[b] = head; R.head = b; out.push(`Switched to a new branch '${b}'`); break; }
        if (!R.branches[b]) { out.push(sub === 'switch' ? `fatal: invalid reference: ${b}` : `error: pathspec '${b}' did not match any file(s) known to git`); S.rcx = 1; break; }
        if (b === R.head) { out.push(`Already on '${b}'`); break; }
        const st = this.gState(S, R); if (st.staged.length || st.unstaged.length) { out.push('error: Your local changes to the following files would be overwritten by checkout:', ...[...st.staged, ...st.unstaged].map(([, f]) => '\t' + f), 'Please commit your changes or stash them before you switch branches.', 'Aborting'); S.rcx = 1; break; }
        const t = this.gTree(R, R.branches[b]); this.gWrite(S, R, t); R.index = { ...t }; R.head = b; out.push(`Switched to branch '${b}'`); break;
      }
      case 'merge': {
        if (!need()) break; const b = rest.filter((x) => !x.startsWith('-'))[0], ours = this.gHead(R), theirs = R.branches[b];
        if (!theirs) { out.push(`merge: ${b} - not something we can merge`); S.rcx = 1; break; }
        if (this.gAnc(R, theirs, ours)) { out.push('Already up to date.'); break; }
        const st = this.gState(S, R); if (st.staged.length || st.unstaged.length) { out.push('error: Your local changes to the following files would be overwritten by merge:', ...[...st.staged, ...st.unstaged].map(([, f]) => '\t' + f), 'Please commit your changes or stash them before you merge.', 'Aborting'); S.rcx = 1; break; }
        if (this.gAnc(R, ours, theirs)) { const t = this.gTree(R, theirs), ch = this.gTreeDiff(this.gTree(R, ours), t); this.gWrite(S, R, t); R.index = { ...t }; R.branches[R.head] = theirs; out.push(`Updating ${ours.slice(0, 7)}..${theirs.slice(0, 7)}`, 'Fast-forward', ...ch.map((k) => ' ' + k), ` ${ch.length} file${ch.length === 1 ? '' : 's'} changed`); break; }
        /* أقرب سلف مشترك */
        const oa = new Set(this.gChain(R, ours)), base = this.gChain(R, theirs).find((x) => oa.has(x)), BT = this.gTree(R, base), OT = this.gTree(R, ours), TT = this.gTree(R, theirs), res = {}, conf = [];
        new Set([...Object.keys(BT), ...Object.keys(OT), ...Object.keys(TT)]).forEach((k) => {
          const bb = BT[k], o = OT[k], t = TT[k]; let v;
          if (o === t) v = o; else if (o === bb) v = t; else if (t === bb) v = o; else { conf.push(k); v = `<<<<<<< HEAD\n${o || ''}=======\n${t || ''}>>>>>>> ${b}\n`; }
          if (v != null) res[k] = v;
        });
        this.gWrite(S, R, res);
        if (conf.length) { R.index = { ...res }; conf.forEach((k) => { R.index[k] = OT[k]; }); R.conflicts = conf; R.merging = theirs; conf.forEach((k) => out.push(`Auto-merging ${k}`, `CONFLICT (content): Merge conflict in ${k}`)); out.push('Automatic merge failed; fix conflicts and then commit the result.'); S.rcx = 1; break; }
        R.index = { ...res }; R.merging = theirs; const cfg = S.gitcfg || {}; if (!cfg['user.name']) { out.push('Author identity unknown'); S.rcx = 128; break; }
        R.merging = null; this.gCommit(S, R, `Merge branch '${b}'`, [ours, theirs], res); out.push("Merge made by the 'ort' strategy.", ...this.gTreeDiff(OT, res).map((k) => ' ' + k));
        break;
      }
      default: out.push(`git: '${sub}' is not a git command. See 'git --help'.`); S.rcx = 1;
    }
    return out.join('\n');
  },
  gCheck(S, c) {
    const R = S.git && Object.values(S.git)[0]; if (!R) return false;
    switch (c.what) {
      case 'init': return true;
      case 'commits': { const h = this.gHead(R); return !!h && this.gChain(R, h).length >= c.n; }
      case 'tracked': { const t = this.gTree(R, this.gHead(R)); return c.yes ? c.path in t : !(c.path in t); }
      case 'staged': return c.yes ? c.path in R.index : !(c.path in R.index);
      case 'branch': return !!R.branches[c.name];
      case 'on': return R.head === c.name;
      case 'clean': { const st = this.gState(S, R); return !st.staged.length && !st.unstaged.length && !R.merging && !(R.conflicts || []).length; }
      case 'msg': return Object.values(R.commits).some((x) => new RegExp(c.re, 'i').test(x.msg));
      case 'merged': { const h = this.gHead(R), t = R.branches[c.name]; return !!h && !!t && this.gAnc(R, t, h); }
      case 'ignored': return this.gIgnored(S, R, c.path);
      case 'cfg': return !!(S.gitcfg && S.gitcfg['user.name'] && S.gitcfg['user.email']);
      default: return false;
    }
  },
});
/* ================= 🪟 CyPS: محاكي تعليمي لـ PowerShell (جلسة مسؤول على جهاز وهمي) =================
   ليس PowerShell حقيقياً: مجموعة صغيرة من الأوامر بنفس الأسماء والصيغ، تعمل على بيانات وهمية للمختبر. */
const CyPS = {
  make(spec) {
    const c = (a) => (a || []).map((x) => ({ ...x }));
    return { host: spec.host || 'DESKTOP-LAB', user: spec.user || 'labadmin', admin: spec.admin !== false, cwd: 'C:\\Windows\\system32', procs: c(spec.procs), svcs: c(spec.svcs), users: c(spec.users),
      groups: JSON.parse(JSON.stringify(spec.groups || { Administrators: [] })), events: c(spec.events), tasks: c(spec.tasks), conns: c(spec.conns), hist: [], last: '', pipe: [], done: [], vars: {} };
  },
  prompt(S) { return `PS ${S.cwd}>`; },
  ALIAS: { gps: 'get-process', ps: 'get-process', gsv: 'get-service', where: 'where-object', '?': 'where-object', select: 'select-object', sort: 'sort-object', measure: 'measure-object', fl: 'format-list', ft: 'format-table', cls: 'clear-host', clear: 'clear-host', kill: 'stop-process', spps: 'stop-process', help: 'get-help', h: 'get-history', history: 'get-history' },
  /* تقسيم على | خارج الأقواس والتنصيص */
  split(line, sep) { const out = []; let cur = '', q = null, d = 0; for (const ch of line) { if (q) { if (ch === q) q = null; cur += ch; continue; } if (ch === '"' || ch === "'") { q = ch; cur += ch; continue; } if ('{(@'.includes(ch) && ch !== '@') d++; if ('})'.includes(ch)) d--; if (ch === sep && d === 0) { out.push(cur.trim()); cur = ''; continue; } cur += ch; } out.push(cur.trim()); return out; },
  words(s) { const out = []; let cur = '', q = null, d = 0; for (const ch of s) { if (q) { if (ch === q) { q = null; continue; } cur += ch; continue; } if ((ch === '"' || ch === "'") && d === 0) { q = ch; continue; } if (ch === '{' || ch === '(') d++; if (ch === '}' || ch === ')') d--; if (/\s/.test(ch) && d === 0) { if (cur) out.push(cur); cur = ''; continue; } cur += ch; } if (cur) out.push(cur); return out; },
  params(ws) { const P = { _: [] }; for (let i = 0; i < ws.length; i++) { const w = ws[i]; if (/^-[A-Za-z]/.test(w)) { const [k, v] = w.slice(1).split(':'); const key = k.toLowerCase(); if (v !== undefined) P[key] = v; else if (i + 1 < ws.length && !/^-[A-Za-z]/.test(ws[i + 1])) P[key] = ws[++i]; else P[key] = true; } else P._.push(w); } return P; },
  err(cmd, msg) { const e = new Error(`${cmd}: ${msg}`); e.ps = true; throw e; },
  run(S, line) {
    line = line.trim(); if (!line) return '';
    S.hist.push(line); S.pipe = [];
    let out;
    try { const stages = this.split(line, '|'); let data = null; stages.forEach((st, i) => { data = this.stage(S, st, data, i === stages.length - 1); }); out = this.render(data); }
    catch (e) { out = e.ps ? e.message : `ParserError: ${e.message}`; }
    S.last = out; return out;
  },
  /* كل مرحلة ترجع {rows, cols, kind} أو نصاً */
  stage(S, st, inp, isLast) {
    const ws = this.words(st); if (!ws.length) this.err('ParserError', 'An empty pipe element is not allowed.');
    let cmd = ws[0].toLowerCase(); cmd = this.ALIAS[cmd] || cmd; const P = this.params(ws.slice(1)); S.pipe.push({ cmd, raw: st.toLowerCase() });
    const T = (rows, cols, kind) => ({ rows, cols, kind });
    const need = (what) => { if (!S.admin) this.err(ws[0], `Access is denied. (${what})`); };
    switch (cmd) {
      case 'get-process': { let r = S.procs; if (P._[0] || P.name) { const n = String(P._[0] || P.name).toLowerCase(); r = r.filter((p) => p.Name.toLowerCase() === n); if (!r.length) this.err('Get-Process', `Cannot find a process with the name "${P._[0] || P.name}". Verify the process name and call the cmdlet again.`); } if (P.id) r = r.filter((p) => String(p.Id) === String(P.id)); return T(r, ['NPM(K)', 'PM(M)', 'WS(M)', 'CPU(s)', 'Id', 'ProcessName'], 'proc'); }
      case 'get-service': { let r = S.svcs; const n = P._[0] || P.name; if (n) { const re = new RegExp('^' + String(n).replace(/\*/g, '.*') + '$', 'i'); r = r.filter((s) => re.test(s.Name)); if (!r.length) this.err('Get-Service', `Cannot find any service with service name '${n}'.`); } return T(r, ['Status', 'Name', 'DisplayName'], 'svc'); }
      case 'get-ciminstance': { const cls = String(P._[0] || P.classname || '').toLowerCase(); if (cls !== 'win32_service') this.err('Get-CimInstance', '(المحاكاة: Win32_Service فقط)'); let r = S.svcs.map((s) => ({ ...s, State: s.Status, StartMode: s.StartType === 'Automatic' ? 'Auto' : s.StartType })); if (P.filter) { const m = /name\s*=\s*'([^']+)'/i.exec(P.filter); if (m) r = r.filter((s) => s.Name.toLowerCase() === m[1].toLowerCase()); } return T(r, ['Name', 'State', 'StartMode', 'PathName'], 'cim'); }
      case 'get-localuser': { let r = S.users.map((u) => ({ ...u, Enabled: u.Enabled ? 'True' : 'False' })); if (P._[0] || P.name) r = r.filter((u) => u.Name.toLowerCase() === String(P._[0] || P.name).toLowerCase()); return T(r, ['Name', 'Enabled', 'Description'], 'user'); }
      case 'get-localgroupmember': { const g = P.group || P.name || P._[0]; if (!g) this.err('Get-LocalGroupMember', 'Missing an argument for parameter \'Group\'.'); const k = Object.keys(S.groups).find((x) => x.toLowerCase() === String(g).toLowerCase()); if (!k) this.err('Get-LocalGroupMember', `Group ${g} was not found.`); return T(S.groups[k].map((m) => ({ ObjectClass: m.c || 'User', Name: m.n, PrincipalSource: m.s || 'Local' })), ['ObjectClass', 'Name', 'PrincipalSource'], 'gm'); }
      case 'get-winevent': {
        let log = P.logname || P._[0], id = null, max = P.maxevents ? +P.maxevents : null;
        if (P.filterhashtable) { const h = P.filterhashtable; const lm = /logname\s*=\s*'?"?([\w-]+)/i.exec(h), im = /\bid\s*=\s*'?"?([\d,\s]+)/i.exec(h); if (!lm) this.err('Get-WinEvent', 'No events were found that match the specified selection criteria.'); log = lm[1]; if (im) id = im[1].split(',').map((x) => +x.trim()); }
        if (!log) this.err('Get-WinEvent', '(المحاكاة: حدّد -LogName أو -FilterHashtable)');
        if (/^security$/i.test(log)) need('Security log');
        let r = S.events.filter((e) => e.Log.toLowerCase() === String(log).toLowerCase()); if (id) r = r.filter((e) => id.includes(e.Id));
        r = r.slice().sort((a, b) => (a.TimeCreated < b.TimeCreated ? 1 : -1)); if (max) r = r.slice(0, max);
        if (!r.length) this.err('Get-WinEvent', 'No events were found that match the specified selection criteria.');
        return T(r, ['TimeCreated', 'Id', 'LevelDisplayName', 'Message'], 'evt');
      }
      case 'get-scheduledtask': { let r = S.tasks.map((t) => ({ ...t, Actions: t.Execute + (t.Arguments ? ' ' + t.Arguments : '') })); const n = P.taskname || P._[0]; if (n) { r = r.filter((t) => t.TaskName.toLowerCase() === String(n).toLowerCase()); if (!r.length) this.err('Get-ScheduledTask', `No MSFT_ScheduledTask objects found with property 'TaskName' equal to '${n}'.`); } return T(r, ['TaskPath', 'TaskName', 'State'], 'task'); }
      case 'get-nettcpconnection': { let r = S.conns; if (P.state) r = r.filter((c) => c.State.toLowerCase() === String(P.state).toLowerCase()); if (P.localport) r = r.filter((c) => String(c.LocalPort) === String(P.localport)); return T(r, ['LocalAddress', 'LocalPort', 'RemoteAddress', 'RemotePort', 'State', 'OwningProcess'], 'tcp'); }
      case 'whoami': { if (String(P._[0] || '').toLowerCase() === '/groups' || P.groups) return `GROUP INFORMATION\n-----------------\n\nGroup Name                         Type             Attributes\n================================== ================ ==================================================\nEveryone                           Well-known group Mandatory group, Enabled by default, Enabled group\n${S.admin ? 'BUILTIN\\Administrators             Alias            Mandatory group, Enabled by default, Enabled group, Group owner\nMandatory Label\\High Mandatory Level   Label            '  : 'BUILTIN\\Users                      Alias            Mandatory group, Enabled by default, Enabled group\nMandatory Label\\Medium Mandatory Level Label            '}`; return `${S.host.toLowerCase()}\\${S.user}`; }
      case 'hostname': return S.host;
      case 'stop-process': { need('Stop-Process'); const id = P.id || P._[0]; const i = S.procs.findIndex((p) => String(p.Id) === String(id) || p.Name.toLowerCase() === String(P.name || '').toLowerCase()); if (i < 0) this.err('Stop-Process', `Cannot find a process with the process identifier ${id}.`); S.done.push(`stop-process:${S.procs[i].Id}`); S.conns = S.conns.filter((c) => c.OwningProcess !== S.procs[i].Id); S.procs.splice(i, 1); return ''; }
      case 'stop-service': { need('Stop-Service'); const sv = S.svcs.find((s) => s.Name.toLowerCase() === String(P.name || P._[0]).toLowerCase()); if (!sv) this.err('Stop-Service', `Cannot find any service with service name '${P.name || P._[0]}'.`); sv.Status = 'Stopped'; S.done.push(`stop-service:${sv.Name}`); return ''; }
      case 'set-service': { need('Set-Service'); const sv = S.svcs.find((s) => s.Name.toLowerCase() === String(P.name || P._[0]).toLowerCase()); if (!sv) this.err('Set-Service', `Service '${P.name || P._[0]}' was not found on computer '.'.`); if (P.startuptype) { sv.StartType = String(P.startuptype); S.done.push(`set-service:${sv.Name}:${sv.StartType.toLowerCase()}`); } return ''; }
      case 'disable-localuser': { need('Disable-LocalUser'); const u = S.users.find((x) => x.Name.toLowerCase() === String(P.name || P._[0]).toLowerCase()); if (!u) this.err('Disable-LocalUser', `User ${P.name || P._[0]} was not found.`); u.Enabled = false; S.done.push(`disable-localuser:${u.Name.toLowerCase()}`); return ''; }
      case 'remove-localgroupmember': { need('Remove-LocalGroupMember'); const g = Object.keys(S.groups).find((x) => x.toLowerCase() === String(P.group || '').toLowerCase()); if (!g) this.err('Remove-LocalGroupMember', `Group ${P.group} was not found.`); const m = String(P.member || '').toLowerCase(); const i = S.groups[g].findIndex((x) => x.n.toLowerCase() === m || x.n.toLowerCase().endsWith('\\' + m)); if (i < 0) this.err('Remove-LocalGroupMember', `Principal ${P.member} was not found in group ${g}.`); S.done.push(`remove-member:${g.toLowerCase()}:${S.groups[g][i].n.split('\\').pop().toLowerCase()}`); S.groups[g].splice(i, 1); return ''; }
      case 'unregister-scheduledtask': case 'disable-scheduledtask': { need(cmd); const n = String(P.taskname || P._[0]).toLowerCase(); const t = S.tasks.find((x) => x.TaskName.toLowerCase() === n); if (!t) this.err(ws[0], `No MSFT_ScheduledTask objects found with property 'TaskName' equal to '${P.taskname || P._[0]}'.`); if (cmd === 'unregister-scheduledtask') { if (!/^\$false$/i.test(String(P.confirm || ''))) return `(المحاكاة: في PowerShell الحقيقي سيُطلب تأكيد. أضف -Confirm:$false لتجاوزه)`; S.tasks = S.tasks.filter((x) => x !== t); S.done.push(`unregister-task:${n}`); } else { t.State = 'Disabled'; S.done.push(`disable-task:${n}`); } return ''; }
      case 'clear-host': S.clear = true; return '';
      case 'get-history': return S.hist.map((h, i) => `${String(i + 1).padStart(4)} ${h}`).join('\n');
      case 'get-help': return 'الأوامر المدعومة في هذه المحاكاة:\nGet-Process  Get-Service  Get-CimInstance Win32_Service  Get-LocalUser  Get-LocalGroupMember -Group\nGet-WinEvent -FilterHashtable @{LogName=\'Security\'; Id=4625} [-MaxEvents N]  Get-ScheduledTask  Get-NetTCPConnection [-State Listen]\nwhoami [/groups]  hostname  Stop-Process  Stop-Service  Set-Service -StartupType  Disable-LocalUser  Remove-LocalGroupMember\nUnregister-ScheduledTask -Confirm:$false  Disable-ScheduledTask\nالأنابيب: Where-Object  Select-Object  Sort-Object  Measure-Object  Format-List  Format-Table';
      /* ---------- أوامر الأنبوب ---------- */
      case 'where-object': {
        if (!inp || typeof inp === 'string') this.err('Where-Object', 'لا يوجد ما يُرشَّح (ضع الأمر بعد |)');
        let prop, op, val; const blk = /^\{\s*\$_\.(\w+)\s+(-\w+)\s+(.+?)\s*\}$/.exec(ws.slice(1).join(' '));
        if (blk) { [, prop, op, val] = blk; val = val.replace(/^['"]|['"]$/g, ''); } else { prop = P._[0]; const k = Object.keys(P).find((x) => x !== '_'); op = '-' + k; val = P[k]; }
        if (!prop || !op) this.err('Where-Object', '(المحاكاة: Where-Object { $_.Prop -eq \'value\' } أو Where-Object Prop -eq value)');
        const f = this.cmp(op.toLowerCase(), String(val)); return T(inp.rows.filter((r) => f(r[Object.keys(r).find((x) => x.toLowerCase() === prop.toLowerCase())])), inp.cols, inp.kind);
      }
      case 'select-object': {
        if (!inp || typeof inp === 'string') return inp;
        let rows = inp.rows; if (P.first) rows = rows.slice(0, +P.first); if (P.last) rows = rows.slice(-+P.last);
        if (P.expandproperty) { const k = String(P.expandproperty); const key = (r) => Object.keys(r).find((x) => x.toLowerCase() === k.toLowerCase()); return rows.map((r) => (k.toLowerCase() === 'actions' ? `Execute   : ${r.Execute}\nArguments : ${r.Arguments || ''}` : String(r[key(r)] ?? ''))).join('\n'); }
        const props = (P.property || P._[0]); if (props) { const cols = String(props).split(',').map((x) => x.trim()).filter(Boolean).map((c) => (Object.keys(rows[0] || {}).find((x) => x.toLowerCase() === c.toLowerCase()) || c)); return T(rows, cols, inp.kind); }
        return T(rows, inp.cols, inp.kind);
      }
      case 'sort-object': { if (!inp || typeof inp === 'string') return inp; const k = String(P.property || P._[0] || inp.cols[0]); const key = (r) => r[Object.keys(r).find((x) => x.toLowerCase() === k.toLowerCase())]; const rows = inp.rows.slice().sort((a, b) => { const x = key(a), y = key(b); const n = typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y)); return P.descending ? -n : n; }); return T(rows, inp.cols, inp.kind); }
      case 'measure-object': { const n = inp && typeof inp !== 'string' ? inp.rows.length : 0; return `\nCount             : ${n}\nAverage           :\nSum               :\nMaximum           :\nMinimum           :\nProperty          :\n`; }
      case 'format-list': { if (!inp || typeof inp === 'string') return inp; const props = P.property || P._[0]; return inp.rows.map((r) => { const ks = props && props !== '*' ? String(props).split(',').map((x) => x.trim()) : Object.keys(r).filter((k) => !['Log'].includes(k)); const w = Math.max(...ks.map((k) => k.length)); return ks.map((k) => `${k.padEnd(w)} : ${r[Object.keys(r).find((x) => x.toLowerCase() === k.toLowerCase())] ?? ''}`).join('\n'); }).join('\n\n'); }
      case 'format-table': { if (!inp || typeof inp === 'string') return inp; const props = P.property || P._[0]; return props ? T(inp.rows, String(props).split(',').map((x) => x.trim()), inp.kind) : inp; }
      default:
        if (/^(ls|dir|cd|cat|pwd|grep|sudo|chmod|apt)$/.test(cmd)) this.err(ws[0], `(المحاكاة: هذا مختبر PowerShell على Windows. اكتب Get-Help لقائمة الأوامر)`);
        this.err(ws[0], `The term '${ws[0]}' is not recognized as a name of a cmdlet, function, script file, or executable program.\nCheck the spelling of the name, or if a path was included, verify that the path is correct and try again.`);
    }
  },
  cmp(op, v) {
    const num = (x) => (typeof x === 'number' ? x : parseFloat(x));
    const L = { '-eq': (x) => String(x).toLowerCase() === v.toLowerCase(), '-ne': (x) => String(x).toLowerCase() !== v.toLowerCase(), '-like': (x) => new RegExp('^' + v.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$', 'i').test(String(x)), '-notlike': (x) => !L['-like'](x), '-match': (x) => new RegExp(v, 'i').test(String(x)), '-gt': (x) => num(x) > num(v), '-lt': (x) => num(x) < num(v), '-ge': (x) => num(x) >= num(v), '-le': (x) => num(x) <= num(v) };
    if (!L[op]) this.err('Where-Object', `(المحاكاة: المعامل ${op} غير مدعوم)`); return L[op];
  },
  cell(r, c) {
    const P = { 'NPM(K)': r.NPM ?? 12, 'PM(M)': (r.PM ?? 20).toFixed ? (r.PM ?? 20).toFixed(2) : r.PM, 'WS(M)': (r.WS ?? 30).toFixed ? (r.WS ?? 30).toFixed(2) : r.WS, 'CPU(s)': (r.CPU ?? 0).toFixed ? (r.CPU ?? 0).toFixed(2) : r.CPU, ProcessName: r.Name };
    const v = c in P ? P[c] : r[Object.keys(r).find((x) => x.toLowerCase() === c.toLowerCase())]; return v === undefined || v === null ? '' : String(v);
  },
  render(d) {
    if (d === null || d === undefined) return ''; if (typeof d === 'string') return d;
    if (!d.rows.length) return '';
    const cols = d.cols, W = cols.map((c) => Math.min(c === 'Message' ? 150 : 60, Math.max(c.length, ...d.rows.map((r) => this.cell(r, c).length))));
    const line = (vals) => vals.map((v, i) => (i === vals.length - 1 ? v : v.padEnd(W[i]))).join(' ').replace(/\s+$/, '');
    return ['', line(cols), line(W.map((w) => '-'.repeat(w))), ...d.rows.map((r) => line(cols.map((c, i) => { const s = this.cell(r, c); return s.length > W[i] ? s.slice(0, W[i] - 1) + '…' : s; }))), ''].join('\n');
  },
  check(S, c) {
    switch (c.k) {
      case 'ran': return S.pipe.some((x) => x.cmd === c.cmd);
      case 'ranarg': return S.pipe.some((x) => x.cmd === c.cmd && (c.any || [c.arg]).some((a) => x.raw.includes(String(a).toLowerCase())));
      case 'out': return (S.last || '').toLowerCase().includes(String(c.includes).toLowerCase());
      case 'done': return S.done.includes(c.what);
      case 'all': return c.of.every((x) => this.check(S, x));
      default: return false;
    }
  },
};
/* ================= 🐍 CyPy: Python حقيقي (Pyodide) داخل Web Worker — يُحمّل عند أول تشغيل فقط =================
   - لا شيء يُحمّل مع التطبيق؛ يبدأ التحميل حين يضغط المتعلم «شغّل».
   - الكود يعمل في عامل منفصل: حلقة لا تنتهي لا تجمّد الواجهة، وتُقطع بعد مهلة.
   - لا وصول إلى ملفات الجهاز: نظام ملفات في الذاكرة يُملأ بملفات التمرين. */
const CyPy = {
  BASE: 'https://cdn.jsdelivr.net/npm/pyodide@0.29.3/',
  w: null, st: 'idle', seq: 0, pend: {}, waiters: [],
  H: `import sys, io, os, json, traceback, builtins
def __cy_run(code, test, files):
    try: os.makedirs('/lab', exist_ok=True); os.chdir('/lab')
    except Exception: pass
    for n, c in json.loads(files).items():
        if c is None:
            if os.path.exists(n): os.remove(n)
            continue
        d = os.path.dirname(n)
        if d: os.makedirs(d, exist_ok=True)
        with open(n, 'w', encoding='utf-8') as f: f.write(c)
    def _inp(*a): raise RuntimeError('input() is not available in this lab: put the value in a variable')
    ns = {'__name__': '__main__', '__builtins__': builtins, 'input': _inp}
    ns_code = code
    buf = io.StringIO(); old = (sys.stdout, sys.stderr); sys.stdout = sys.stderr = buf
    err = ''
    try:
        exec(compile(code, 'main.py', 'exec'), ns)
    except SystemExit:
        pass
    except BaseException as e:
        ln = getattr(e, 'lineno', None) if isinstance(e, SyntaxError) and getattr(e, 'filename', '') == 'main.py' else None
        tb = e.__traceback__
        while tb is not None:
            if tb.tb_frame.f_code.co_filename == 'main.py': ln = tb.tb_lineno
            tb = tb.tb_next
        if isinstance(e, SyntaxError): ln = None
        err = ('line %s: ' % ln if ln else '') + ''.join(traceback.format_exception_only(type(e), e)).strip()
    finally:
        sys.stdout, sys.stderr = old
    out = buf.getvalue()
    ok = None; msg = ''
    if not err and test:
        ns['__out'] = out; ns['__code'] = ns_code
        try:
            exec(compile(test, 'check.py', 'exec'), ns); ok = True
        except AssertionError as e:
            ok = False; msg = str(e)
        except BaseException as e:
            ok = False; msg = type(e).__name__ + ': ' + str(e)
    return [out[:20000], err, ok, msg]
`,
  start() {
    if (this.st === 'ready' || this.st === 'loading') return;
    this.st = 'loading';
    const src = `importScripts(${JSON.stringify(this.BASE + 'pyodide.js')});
let py = null;
const boot = loadPyodide({ indexURL: ${JSON.stringify(this.BASE)} }).then((p) => { py = p; p.runPython(${JSON.stringify(this.H)}); postMessage({ boot: true }); }).catch((e) => postMessage({ boot: false, e: String(e) }));
onmessage = async (ev) => { const d = ev.data; await boot; if (!py) return postMessage({ id: d.id, fail: 'no-python' });
  try { const r = py.globals.get('__cy_run')(d.code, d.test || '', JSON.stringify(d.files || {})); const o = r.toJs(); r.destroy(); postMessage({ id: d.id, out: o[0], err: o[1], ok: o[2], msg: o[3] }); }
  catch (e) { postMessage({ id: d.id, fail: String(e) }); } };`;
    let url;
    try { url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' })); this.w = new Worker(url); }
    catch (e) { this.st = 'fail'; this.flush(false); return; }
    this.w.onmessage = (e) => {
      const d = e.data;
      if ('boot' in d) { this.st = d.boot ? 'ready' : 'fail'; if (!d.boot) this.kill('fail'); this.flush(d.boot); return; }
      const p = this.pend[d.id]; if (!p) return; delete this.pend[d.id]; clearTimeout(p.t); p.res(d);
    };
    this.w.onerror = () => { if (this.st === 'loading') { this.st = 'fail'; this.kill('fail'); this.flush(false); } };
  },
  flush(ok) { const w = this.waiters; this.waiters = []; w.forEach((f) => f(ok)); },
  kill(st) { try { this.w && this.w.terminate(); } catch (e) {} this.w = null; Object.values(this.pend).forEach((p) => { clearTimeout(p.t); p.res({ fail: 'stopped' }); }); this.pend = {}; this.st = st || 'idle'; },
  /* ينتظر جاهزية Python؛ يعيد true/false */
  boot() { return new Promise((res) => { if (this.st === 'ready') return res(true); this.waiters.push(res); if (this.st !== 'loading') { if (this.st === 'fail') this.st = 'idle'; this.start(); } }); },
  /* يشغّل الكود ثم الاختبار؛ المهلة لا تبدأ إلا بعد جاهزية Python */
  async run(code, test, files, ms) {
    if (!(await this.boot())) return { fail: 'boot' };
    const id = ++this.seq;
    return new Promise((res) => {
      const t = setTimeout(() => { delete this.pend[id]; this.kill('idle'); res({ timeout: true }); }, ms || 6000);
      this.pend[id] = { res, t };
      this.w.postMessage({ id, code, test, files });
    });
  },
};
/* =====================================================================
   🛡 CYBER — واجهة أكاديمية الأمن السيبراني (النواة في index.html: التفعيل والحالة)
   المحتوى يُضاف تدريجياً، ولا يُعرض شيء كجاهز قبل اكتماله واختباره.
   ===================================================================== */
Object.assign(CYBER, {
  data: null, _p: null,
  nm(x) { return lang() === 'ar' ? Q.ar(x) : String(x); },
  /* ملفات الأكاديمية تُطلب برقم الإصدار حتى لا يخلط عامل الخدمة بين منهج جديد ودروس قديمة، ثم تُحذف النسخ القديمة من ذاكرة المحتوى */
  getJSON(name) {
    return fetch(`${name}?v=${CONFIG.VERSION}`, { cache: 'no-cache' }).then((r) => { if (!r.ok) throw new Error('net'); this.prune(name); return r.json(); });
  },
  async prune(name) {
    try { if (!('caches' in window)) return; for (const k of await caches.keys()) { const c = await caches.open(k); for (const rq of await c.keys()) { const u = new URL(rq.url); if (u.pathname.endsWith('/' + name) && u.search !== `?v=${CONFIG.VERSION}`) await c.delete(rq); } } } catch (e) {}
  },
  async ensure() {
    if (this.data) return this.data;
    if (!this._p) this._p = this.getJSON('cyber.json').then((d) => (this.data = d)).catch((e) => { this._p = null; throw e; });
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
    if (k === 'l' && this.topic(p)) return this.player(root, p);
    if (k === 's' && this.data.stages[+p]) return this.stage(root, +p);
    if (k === 'tracks') return this.tracks(root);
    if (k === 't' && this.data.tracks.find((x) => x.id === p && x.topics)) return this.trackPage(root, p);
    if (/^q[mwyfb]?$/.test(k)) return this.quest(root, k, p);
    if (['nb', 'pf', 'map', 'rev', 'exam', 'cert'].includes(k)) return this.tools(root, k, p);
    return this.home(root);
  },
  home(root) {
    const D = this.data, N = D.stages.reduce((a, s) => a + s.topics.length, 0), ready = D.stages.reduce((a, s) => a + s.topics.filter((t) => t.st === 'ready').length, 0);
    root.innerHTML = `${pageHead('🛡 ' + tr('أكاديمية الأمن السيبراني', 'Académie de cybersécurité'), tr('من الصفر المطلق إلى مستوى احترافي — بالممارسة لا بالحفظ', 'Du zéro au niveau professionnel'), '#/settings')}
      <section class="sr-hero rise">
        <div class="sr-ring" style="--p:0%"><b class="num">${this.nm(ready)}</b><small>/${this.nm(N)}</small></div>
        <div class="sr-hi"><b>${tr('خريطة الطريق جاهزة', 'Feuille de route prête')}</b><span>${tr(`${this.nm(D.stages.length)} مراحل أساسية — ${this.nm(D.tracks.length)} مسارات تخصص — ${this.nm(N)} موضوعاً`, `${D.stages.length} étapes · ${D.tracks.length} spécialisations · ${N} sujets`)}</span>
          <div class="sr-steps"><i>${tr('افهم', 'Comprendre')}</i><em>›</em><i>${tr('طبّق', 'Pratiquer')}</i><em>›</em><i>${tr('ابنِ', 'Construire')}</i><em>›</em><i>${tr('أثبت', 'Prouver')}</i></div></div>
      </section>
      <a class="sr-next rise cy-qentry" href="${this.R}/q"><span>🎮</span><div><small>Cyber Quest</small><b>${tr('مهمة اليوم · ألغاز · تحديات CTF', 'Mission du jour · énigmes · CTF')}</b><em>${tr('تدرّب على ما تعلمته في تحديات قصيرة', 'Entraînez-vous en défis courts')}</em></div></a>
      ${this.coachHtml()}
      ${this.menuHtml()}
      <section class="sr-card rise"><h2>⚖️ ${tr('قواعد الأكاديمية', 'Règles')}</h2><ul class="cy-rules">${D.rules.map((r) => `<li>${esc(r)}</li>`).join('')}</ul></section>
      ${(() => { const nx = this.next(), S2 = this.load(), last = S2.last && this.topic(S2.last.id);
        return `${last && this.lv(last.id) < 3 ? `<a class="sr-next rise" href="${this.R}/l.${last.id}"><span>▶</span><div><small>${tr('تابع من حيث توقفت', 'Reprendre')}</small><b>${esc(last.t)}</b><em>${esc(S2.last.step || '')}</em></div></a>` : ''}
        ${nx ? `<a class="sr-next rise cy-goal" href="${this.R}/l.${nx.id}"><span>🎯</span><div><small>${tr('هدفك الحالي', 'Objectif actuel')}</small><b>${esc(nx.t)}</b><em>${this.where(nx)} — ${tr('الإجراء التالي: ', 'Action suivante : ')}${esc(this.nextAction(nx.id))}</em></div></a>` : `<div class="sr-next rise cy-goal"><span>🎯</span><div><small>${tr('هدفك الحالي', 'Objectif actuel')}</small><b>${tr('أتممت كل الدروس الجاهزة حالياً', 'Toutes les leçons prêtes sont faites')}</b><em>${tr('دروس جديدة تُضاف بعد التحقق من مراجعها.', 'De nouvelles leçons arrivent.')}</em></div></div>`}`; })()}
      <h3 class="sr-h3">${tr('المنهج', 'Le programme')}</h3>
      ${D.stages.map((s) => `<a class="sr-les rise" href="${this.R}/s.${s.n}"><span class="sr-dot num">${this.nm(s.n)}</span><div><b>${esc(s.t)}</b><small dir="ltr" class="cy-en">${esc(s.en)}</small><small>${tr(`${this.nm(s.topics.length)} موضوعاً`, `${s.topics.length} sujets`)}${s.pre.length ? ' · ' + tr('يتطلب: ', 'Prérequis : ') + s.pre.map((x) => tr('المرحلة ', 'étape ') + this.nm(x)).join('، ') : ''}</small></div></a>`).join('')}
      <a class="sr-les rise" href="${this.R}/tracks"><span class="sr-dot">🧭</span><div><b>${tr('المرحلة ٨: مسارات التخصص المتقدمة', 'Étape 8 : spécialisations')}</b><small>${tr(`${this.nm(D.tracks.length)} مسارات، لكل منها متطلبات وأهداف مختلفة`, `${D.tracks.length} parcours`)}</small></div></a>
      <p class="hint sr-note">${tr('كل موضوع سيُبنى على ثماني طبقات: ', 'Chaque sujet aura huit niveaux : ')}${D.layers.map((l) => esc(l[1])).join(' ← ')}.</p>`;
    this.coachBind(root);
  },
  stage(root, n) {
    const s = this.data.stages[n];
    root.innerHTML = `${pageHead(`${tr('المرحلة', 'Étape')} ${this.nm(s.n)}: ${esc(s.t)}`, s.en, this.R)}
      <section class="sr-card rise"><h2>🎯 ${tr('ما ستقدر عليه في نهاية المرحلة', 'Ce que vous saurez faire')}</h2><ul class="cy-rules">${s.out.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>
        ${s.pre.length ? `<p class="hint">${tr('المتطلبات: ', 'Prérequis : ')}${s.pre.map((x) => `${tr('المرحلة', 'étape')} ${this.nm(x)} (${esc(this.data.stages[x].t)})`).join('، ')}</p>` : `<p class="hint">${tr('لا تتطلب أي معرفة سابقة.', 'Aucun prérequis.')}</p>`}</section>
      <h3 class="sr-h3">${tr('الموضوعات', 'Sujets')}</h3>
      ${this.unitHtml(s.topics)}
      ${s.proj ? `<section class="sr-card rise"><h2>🛠 ${tr('مشاريع هذه المرحلة', 'Projets de l’étape')}</h2><ul class="cy-rules">${s.proj.map((o) => `<li>${esc(o)}</li>`).join('')}</ul></section>` : ''}`;
  },
  unitHtml(topics) {
    return `<div class="sr-unit">${topics.map((t, i) => { const lk = t.st === 'ready' ? this.locked(t.id) : [];
        const inner = `<span class="sr-dot ${t.st === 'ready' ? '' : 'num'}">${t.st !== 'ready' ? this.nm(i + 1) : lk.length ? '🔒' : ['○', '📖', '🛠', '🏅'][this.lv(t.id)]}</span><div><b>${esc(t.t)}</b><small dir="ltr" class="cy-en">${esc(t.en)}</small><small>${t.st !== 'ready' ? tr('قيد الإعداد', 'En préparation') : lk.length ? tr('يُفتح بعد إثبات مهارة: ', 'Débloqué après : ') + lk.map((x) => esc(this.topic(x).t)).join('، ') : tr(...this.LVN[this.lv(t.id)])}</small></div>`;
        return t.st === 'ready' && !lk.length ? `<a class="sr-les l${this.lv(t.id)}" href="${this.R}/l.${t.id}">${inner}</a>` : `<div class="sr-les cy-pend">${inner}</div>`; }).join('')}</div>`;
  },
  tracks(root) {
    const D = this.data;
    root.innerHTML = `${pageHead('🧭 ' + tr('مسارات التخصص', 'Spécialisations'), tr('ليست متساوية في الصعوبة ولا قابلة للتبادل: لكل مسار متطلباته وهدفه المهني', 'Ni également difficiles, ni interchangeables'), this.R)}
      ${D.tracks.map((t) => `<section class="sr-card rise"><h2>${esc(t.t)}</h2><p class="cy-en" dir="ltr">${esc(t.en)}</p><p>${esc(t.goal)}</p>
        <div class="sr-meta"><span>📈 ${esc(t.lvl)}</span><span>🔑 ${tr('يتطلب: ', 'Prérequis : ')}${t.pre.map((x) => `${tr('المرحلة', 'étape')} ${this.nm(x)}`).join('، ')}</span></div>
        ${t.topics ? `<a class="btn btn-primary" href="${this.R}/t.${t.id}">${tr(`ادخل المسار — ${this.nm(t.topics.length)} دروس`, `Ouvrir le parcours — ${t.topics.length} leçons`)}</a>` : `<p class="hint">${tr('دروس هذا المسار قيد الإعداد.', 'Leçons en préparation.')}</p>`}</section>`).join('')}`;
  },
  trackPage(root, id) {
    const t = this.data.tracks.find((x) => x.id === id);
    root.innerHTML = `${pageHead('🧭 ' + esc(t.t), t.en, `${this.R}/tracks`)}
      <section class="sr-card rise"><h2>🎯 ${tr('ما ستقدر عليه في نهاية المسار', 'Ce que vous saurez faire')}</h2><p>${esc(t.goal)}</p>${t.out ? `<ul class="cy-rules">${t.out.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>` : ''}
        <p class="hint">${tr('المتطلبات: ', 'Prérequis : ')}${t.pre.map((x) => `${tr('المرحلة', 'étape')} ${this.nm(x)} (${esc(this.data.stages[x].t)})`).join('، ')}</p></section>
      <h3 class="sr-h3">${tr('الدروس', 'Leçons')}</h3>
      ${this.unitHtml(t.topics)}`;
  },
/* ================= الدروس: البيانات والمستويات ================= */
  _les: {}, _lp: {},
  LVN: [['لم يبدأ', 'Non commencé'], ['اطّلع', 'Découvert'], ['طبّق في المختبر', 'Pratiqué'], ['أثبت المهارة', 'Compétence prouvée']],
  topic(id) { for (const s of this.data.stages) { const t = s.topics.find((x) => x.id === id); if (t) return { ...t, stage: s.n }; } for (const k of this.data.tracks || []) { const t = (k.topics || []).find((x) => x.id === id); if (t) return { ...t, stage: 8, track: k.id, trackT: k.t }; } return null; },
  home8(t) { return t.track ? `${this.R}/t.${t.track}` : `${this.R}/s.${t.stage}`; },
  where(t) { return t.track ? esc(t.trackT) : `${tr('المرحلة', 'Étape')} ${this.nm(t.stage)}`; },
  ready() { return [...this.data.stages.flatMap((s) => s.topics.filter((t) => t.st === 'ready').map((t) => ({ ...t, stage: s.n }))), ...(this.data.tracks || []).flatMap((k) => (k.topics || []).filter((t) => t.st === 'ready').map((t) => ({ ...t, stage: 8, track: k.id, trackT: k.t })))]; },
  P(id) { const S2 = this.load(); return S2.prog[id] = S2.prog[id] || { seen: 0, vc: {}, lab: [], ind: {}, quiz: [], proj: null }; },
  best(id) { return (this.P(id).quiz || []).reduce((m, x) => Math.max(m, x.p), 0); },
  lv(id) {
    const p = this.load().prog[id]; if (!p) return 0;
    if (p.labOk && p.indOk && this.best(id) >= 80) return 3;
    if (p.labOk) return 2;
    return p.seen ? 1 : 0;
  },
  /* فتح بالمهارة: لا يكفي فتح الدرس السابق؛ يجب إتمام مختبره والنجاح في تقييمه (٧٠٪) */
  locked(id) { const t = this.topic(id); return (t.pre || []).filter((x) => { const p = this.load().prog[x]; return !(p && p.labOk && this.best(x) >= 70); }); },
  next() { return this.ready().find((t) => this.lv(t.id) < 3 && !this.locked(t.id).length) || null; },
  nextAction(id) { const p = this.load().prog[id]; if (!p || !p.seen) return tr('ابدأ الدرس', 'Commencer'); if (!p.labOk) return tr('أكمل المختبر الموجَّه', 'Terminer le labo'); if (!p.indOk) return tr('حل التمارين المستقلة', 'Exercices autonomes'); if (this.best(id) < 80) return tr('اجتز تقييم المهارة (٨٠٪)', 'Réussir l’évaluation'); return tr('راجع', 'Réviser'); },
  async lesson(id) {
    if (this._les[id]) return this._les[id];
    const t = this.topic(id); if (!t || t.st !== 'ready') return null;
    if (!this._lp[t.f]) this._lp[t.f] = this.getJSON(t.f).then((d) => { const D0 = this._data0 = this._data0 || { refs: {}, videos: {}, fs: {} }; Object.assign(D0.refs, d.refs); Object.assign(D0.videos, d.videos); Object.assign(D0.fs, d.fs || {}); d.lessons.forEach((L) => { this._les[L.id] = L; }); return d; }).catch((e) => { delete this._lp[t.f]; throw e; });
    await this._lp[t.f]; return this._les[id] || null;
  },

  /* ================= مشغّل الدرس (الطبقات الثماني) ================= */
  async player(root, id) {
    const t = this.topic(id), lk = t.st === 'ready' ? this.locked(id) : ['x'];
    if (lk.length) { location.hash = this.home8(t); return; }
    root.innerHTML = '<div class="en-loading"><span class="spin"></span></div>';
    let L; try { L = await this.lesson(id); } catch (e) { root.innerHTML = `${pageHead(esc(t.t), '', this.R)}${emptyState('wifiOff', 'ai', tr('تعذّر تحميل الدرس', 'Leçon indisponible'), tr('تحقق من الاتصال.', 'Vérifiez la connexion.'), '')}`; return; }
    if (!$('#cyRoot')) return;
    if (!L) { root.innerHTML = `${pageHead(esc(t.t), '', this.R)}${emptyState('info', 'ai', tr('الدرس غير متاح في هذه النسخة', 'Leçon indisponible'), tr('أعد تحميل التطبيق ليصلك آخر تحديث.', 'Rechargez l’application.'), '')}`; return; }
    const D = this._data0, S2 = this.load(), P = this.P(id);
    const steps = ['intro', 'concept', 'tech', 'video', 'guided', 'indep', 'adv', 'proj', 'assess'];
    const LBL = { intro: tr('مقدمة', 'Intro'), concept: tr('الفهم', 'Concepts'), tech: tr('تقنياً', 'Technique'), video: tr('فيديو', 'Vidéo'), guided: tr('مختبر موجَّه', 'Labo guidé'), indep: tr('تطبيق مستقل', 'Autonome'), adv: tr('أعمق', 'Avancé'), proj: tr('مشروع', 'Projet'), assess: tr('تقييم', 'Évaluation') };
    let step = S2.last && S2.last.id === id ? Math.max(0, steps.indexOf(S2.last.k)) : 0;
    const ref = (k) => { const r = D.refs[k]; return r ? `<a class="cy-ref" href="${r.url}" target="_blank" rel="noopener">📘 ${esc(r.t)}</a>` : ''; };
    const nav = (dis) => `<div class="sr-nav"><button type="button" class="btn btn-ghost" data-prev ${step ? '' : 'disabled'}>${tr('→ السابق', '← Préc.')}</button>${step < steps.length - 1 ? `<button type="button" class="btn btn-primary" data-next ${dis ? 'disabled' : ''}>${tr('التالي ←', 'Suivant →')}</button>` : `<a class="btn btn-gold" href="${this.home8(t)}">${tr('إلى المرحلة', 'Retour')}</a>`}</div>`;
    const mcqs = (items, key) => items.map((it, j) => `<div class="sr-q cy-q" data-key="${key}" data-j="${j}"><p class="sr-qq">${esc(it.q)}</p>${it.k === 'input' ? `<div class="cy-inrow"><input class="input" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false"><button type="button" class="btn btn-primary btn-sm" data-inp>${tr('تحقق', 'Vérifier')}</button></div>` : `<div class="sr-opts">${this.shuf(it.o.map((_, x) => x)).map((x) => `<button type="button" class="sr-opt" data-o="${x}">${esc(it.o[x])}</button>`).join('')}</div>`}<div class="sr-fb" hidden></div></div>`).join('');
    const draw = () => {
      const k = steps[step]; S2.last = { id, k, step: LBL[k], at: Date.now() }; if (step >= 1) P.seen = P.seen || Date.now(); this.save();
      let h = '';
      if (k === 'intro') h = `<section class="sr-card rise"><div class="sr-meta"><span>⏱ ${this.nm(L.min)} ${tr('دقيقة تقريباً', 'min env.')}</span><span dir="ltr">${esc(L.en)}</span><span>${tr(...this.LVN[this.lv(id)])}</span></div><p class="sr-lead">${esc(L.intro)}</p>
          <div class="sr-plan"><b>${tr('مسار الدرس:', 'Parcours :')}</b><ul>${steps.slice(1).map((x) => `<li>${LBL[x]}</li>`).join('')}</ul></div>
          <p class="hint">${tr('يُحسب الدرس «مهارة مثبتة» فقط بعد: إتمام المختبر، وحل التمارين المستقلة كلها، و٨٠٪ في التقييم.', 'Compétence prouvée : labo + exercices autonomes + 80 %.')}</p></section>`;
      else if (k === 'concept') h = `<section class="sr-card rise"><h2>💡 ${tr('الفهم', 'Comprendre')}</h2>${L.concept.map((p) => `<p>${esc(p)}</p>`).join('')}</section>
          <section class="sr-card rise"><h2>📖 ${tr('المصطلحات', 'Vocabulaire')}</h2><div class="cy-terms">${L.terms.map(([en, ar, d]) => `<div><b dir="ltr">${esc(en)}</b><span>${esc(ar)}</span><small>${esc(d)}</small></div>`).join('')}</div></section>`;
      else if (k === 'tech') h = L.tech.map((b) => `<section class="sr-card rise">${b.p ? `<p>${esc(b.p)}</p>` : ''}${b.code ? `<div class="cy-code">${b.code.map(([c, d]) => `<div><code dir="ltr">${esc(c)}</code><span>${esc(d)}</span></div>`).join('')}</div>` : ''}${b.ref ? ref(b.ref) : ''}</section>`).join('');
      else if (k === 'video') h = `${L.video.length ? '' : `<section class="sr-card rise"><p>${tr('لم نجد بعد فيديو موثوقاً لهذا الدرس؛ لا نضع روابط غير متحقق منها. اعتمد على المراجع الرسمية في الطبقات السابقة واللاحقة.', 'Pas encore de vidéo vérifiée pour cette leçon.')}</p></section>`}${L.video.map((v) => { const V = D.videos[v.v]; const emb = V.kind === 'playlist' ? `https://www.youtube-nocookie.com/embed/videoseries?list=${V.id}` : `https://www.youtube-nocookie.com/embed/${V.id}`, ext = V.kind === 'playlist' ? `https://www.youtube.com/playlist?list=${V.id}` : `https://www.youtube.com/watch?v=${V.id}`;
          return `<section class="sr-card rise cy-vid"><div class="cy-vbox" data-emb="${emb}">${V.kind === 'video' ? `<img loading="lazy" alt="" src="https://i.ytimg.com/vi/${V.id}/hqdefault.jpg">` : ''}<button type="button" class="cy-play" aria-label="${tr('تشغيل', 'Lire')}">▶ ${V.kind === 'playlist' ? tr('قائمة تشغيل', 'Playlist') : ''}</button></div>
            <b class="cy-vt">${esc(V.title)}</b><small class="muted">${esc(V.author)} · ${V.lang === 'ar' ? tr('بالعربية', 'en arabe') : tr('بالإنجليزية', 'en anglais')}</small><p>${esc(v.why)}</p><a class="chip sm" href="${ext}" target="_blank" rel="noopener">↗ YouTube</a></section>`; }).join('')}
          <section class="sr-card rise"><h2>✋ ${tr('تأكد من فهمك', 'Vérifiez')}</h2>${mcqs(L.vcheck, 'vc')}</section>
          <p class="hint">${tr('تحققنا من وجود الفيديو وعنوانه وقناته؛ وموضوعه مأخوذ من عنوانه ووصفه.', 'Vidéo vérifiée (titre, chaîne).')}</p>`;
      else if (k === 'guided') h = L.lab ? this.labHtml(L) : L.pylab ? this.pyLabHtml(L, mcqs(L.guided.items, 'g')) : `<section class="sr-card rise"><h2>🛠 ${esc(L.guided.t)}</h2>${mcqs(L.guided.items, 'g')}</section>`;
      else if (k === 'indep') h = `<section class="sr-card rise"><h2>🧠 ${tr('تطبيق مستقل — بلا تلميحات', 'Autonome — sans indices')}</h2>${mcqs(L.indep, 'ind')}</section>`;
      else if (k === 'adv') h = `<section class="sr-card rise"><h2>🚀 ${tr('للتعمق', 'Pour aller plus loin')}</h2><p>${esc(L.adv)}</p></section>
          <section class="sr-card rise"><h2>⚠️ ${tr('أخطاء شائعة', 'Erreurs fréquentes')}</h2>${L.mist.map(([m, c]) => `<div class="cy-mist"><p class="bad">✗ ${esc(m)}</p><p class="good">✓ ${esc(c)}</p></div>`).join('')}</section>
          <section class="sr-card rise"><h2>📚 ${tr('المراجع', 'Références')}</h2>${L.refs.map(ref).join('')}</section>`;
      else if (k === 'proj') h = `<section class="sr-card rise"><h2>🧩 ${tr('مشروع صغير على جهازك', 'Mini-projet')}: ${esc(L.proj.t)}</h2><ol class="cy-rules">${L.proj.steps.map((x) => `<li>${esc(x)}</li>`).join('')}</ol><b>${tr('المُخرجات', 'Livrables')}</b><ul class="cy-rules">${L.proj.deliver.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
          <p class="hint">${tr('هذا مشروع موجَّه تنجزه خارج التطبيق؛ لا نستطيع التحقق منه آلياً، فيُسجّل «موجَّهاً — بإقرارك» ولا يدخل في حساب إثبات المهارة.', 'Projet guidé hors application : déclaré, non vérifié automatiquement.')}</p>
          <textarea class="input" id="cyProj" dir="auto" rows="4" placeholder="${tr('لخّص ما فعلت ونتائجه (بدون كلمات مرور أو بيانات حساسة)', 'Résumé (sans données sensibles)')}">${esc(P.proj?.note || '')}</textarea>
          <button type="button" class="btn btn-ghost btn-sm" data-proj>${P.proj?.done ? '✓ ' + tr('سُجّل — حدّث', 'Mis à jour') : tr('سجّل أنني أنجزته', 'Marquer comme fait')}</button></section>`;
      else if (k === 'assess') h = this.assessHtml(L, id);
      root.innerHTML = `${pageHead(esc(L.t), `${this.where(t)} — ${esc(L.en)}`, this.home8(t))}
        <div class="sr-bar"><i style="width:${Math.round(100 * (step + 1) / steps.length)}%"></i></div>
        <div class="sr-crumbs">${steps.map((x, i) => `<button type="button" class="${i === step ? 'on' : i < step ? 'past' : ''}" data-go="${i}">${LBL[x]}</button>`).join('')}</div>
        <div class="cy-tools"><button type="button" class="chip sm" data-note>📝 ${tr('دوّن ملاحظة', 'Noter')}</button><button type="button" class="chip sm" data-mentor>🤖 ${tr('اسأل المرشد', 'Demander au mentor')}</button></div>
        <div>${h}</div>${k === 'assess' ? '' : nav()}`;
      if (k === 'guided' && L.lab) this.labBind(root, L, id);
      if (k === 'guided' && L.pylab) this.pyLabBind(root, L, id);
      if (k === 'video') root.querySelectorAll('.cy-vbox').forEach((b) => b.addEventListener('click', () => { if (b.querySelector('iframe')) return; b.innerHTML = `<iframe src="${b.dataset.emb}" title="video" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>`; }, { once: true }));
      if (k === 'assess') this.assessBind(root, L, id, draw);
      window.scrollTo({ top: 0 });
    };
    root.onclick = (e) => {
      if (e.target.closest('[data-mentor]')) return this.mentor({ L, step: LBL[steps[step]] });
      if (e.target.closest('[data-note]')) return this.noteEdit(null, null, { t: L.t.split(':')[0], tags: [L.en], lesson: id });
      const g = e.target.closest('[data-go]'); if (g) { step = +g.dataset.go; return draw(); }
      if (e.target.closest('[data-next]')) { step = Math.min(steps.length - 1, step + 1); return draw(); }
      if (e.target.closest('[data-prev]')) { step = Math.max(0, step - 1); return draw(); }
      if (e.target.closest('[data-proj]')) { P.proj = { done: true, at: Date.now(), note: $('#cyProj').value.trim().slice(0, 2000) }; this.save(); UI.toast(tr('سُجّل كمشروع موجَّه ✓', 'Enregistré ✓')); return draw(); }
      const q = e.target.closest('.cy-q'); if (!q || q.dataset.done) return;
      const key = q.dataset.key, j = +q.dataset.j, it = (key === 'vc' ? L.vcheck : key === 'g' ? L.guided.items : L.indep)[j];
      let ok = null;
      if (e.target.closest('[data-inp]')) { const v = q.querySelector('input').value.trim().toLowerCase().replace(/\s+/g, ''); if (!v) return; ok = it.a.some((x) => String(x).toLowerCase().replace(/\s+/g, '') === v); q.querySelector('input').disabled = true; e.target.closest('[data-inp]').disabled = true; }
      const o = e.target.closest('.sr-opt'); if (o) { ok = +o.dataset.o === it.a; o.classList.add(ok ? 'right' : 'wrong'); if (!ok && key !== 'ind') q.querySelector(`.sr-opt[data-o="${it.a}"]`)?.classList.add('right'); $$('.sr-opt', q).forEach((b) => b.disabled = true); }
      if (ok === null) return;
      q.dataset.done = 1; q.classList.add(ok ? 'ok' : 'bad');
      const fb = q.querySelector('.sr-fb'); fb.hidden = false; fb.innerHTML = `<b>${ok ? tr('صحيح ✓', 'Correct ✓') : tr('ليس بعد ✗', 'Pas encore ✗')}</b>${!ok && it.k === 'input' && key !== 'ind' ? `<p>${tr('الجواب:', 'Réponse :')} <code dir="ltr">${esc(it.a[0])}</code></p>` : ''}${it.why && (ok || key !== 'ind') ? `<p>${esc(it.why)}</p>` : ''}${!ok && key === 'ind' ? `<p>${tr('في التطبيق المستقل لا نكشف الجواب: راجع الدرس أو المختبر ثم أعد المحاولة.', 'En autonomie, pas de réponse : révisez puis réessayez.')}</p>` : ''}`;
      if (key === 'vc') P.vc[j] = ok;
      if (key === 'g') { if (ok && !P.lab.includes(j)) P.lab.push(j); if (P.lab.length >= L.guided.items.length) P.labOk = P.labOk || Date.now(); if (!ok) { q.insertAdjacentHTML('beforeend', `<button type="button" class="chip sm" data-retry>${tr('↺ أعد المحاولة', '↺ Réessayer')}</button>`); } }
      if (key === 'ind') { P.ind[j] = ok; P.indOk = P.indOk || (L.indep.every((_, x) => P.ind[x] === true) ? Date.now() : 0);  /* إثبات المهارة لا يُسحب بمحاولة لاحقة */ if (!ok) { P.struggle = (P.struggle || 0) + 1; q.insertAdjacentHTML('beforeend', `<button type="button" class="chip sm" data-retry>${tr('↺ أعد المحاولة', '↺ Réessayer')}</button>`); } }
      this.save();
    };
    root.addEventListener('click', (e) => { const r = e.target.closest('[data-retry]'); if (!r) return; const q = r.closest('.cy-q'), key = q.dataset.key, j = +q.dataset.j, it = (key === 'g' ? L.guided.items : L.indep)[j]; const tmp = document.createElement('div'); tmp.innerHTML = mcqs([it], key); const nq = tmp.firstElementChild; nq.dataset.j = j; q.replaceWith(nq); });
    draw();
  },
  shuf(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },

  /* ---------- المختبر الموجَّه: المحاكي ---------- */
  labHtml(L) {
    return `<section class="sr-card rise cy-lab"><div class="cy-sim">🧪 ${L.lab.shell === 'ps' ? tr('محاكاة تعليمية لـ PowerShell على Windows — ليست نظاماً حقيقياً. بيانات وهمية وأوامر محدودة (اكتب Get-Help).', 'PowerShell simulé — pas un vrai système (Get-Help).') : tr('محاكاة تعليمية لطرفية Linux — ليست نظاماً حقيقياً. تدعم أوامر محدودة (اكتب help)، وتطبّق قواعد الصلاحيات الحقيقية على نظام ملفات وهمي.', 'Simulation pédagogique d’un terminal Linux — pas un vrai système.')}${L.lab.git ? ' ' + tr('ومعها محاكي Git تعليمي يدعم الأوامر الأساسية فقط؛ جرّب Git الحقيقي على جهازك.', 'Git simulé (commandes de base).') : ''}</div>
      <ol class="cy-steps">${L.lab.steps.map((s, i) => `<li data-i="${i}"><span>${esc(s.t)}</span>${s.hint ? `<details><summary>${tr('تلميح', 'Indice')}</summary><code dir="ltr">${esc(s.hint)}</code></details>` : ''}</li>`).join('')}</ol>
      <div class="cy-term" dir="ltr"><pre id="cyOut"></pre><div class="cy-line"><span id="cyPr"></span><input id="cyIn" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="terminal"></div></div>
      <div class="row-btns"><button type="button" class="btn btn-ghost btn-sm" data-labreset>↺ ${tr('ابدأ المختبر من جديد', 'Recommencer')}</button></div></section>`;
  },
  labBind(root, L, id) {
    const P = this.P(id), D = this._data0, base = D.fs[L.lab.fs] || [];
    const CyT = L.lab.shell === 'ps' ? CyPS : CyTerm; let S = CyT.make({ ...L.lab, fs: base }), cur = 0;
    const out = $('#cyOut'), inp = $('#cyIn'), pr = $('#cyPr');
    const paint = () => { root.querySelectorAll('.cy-steps li').forEach((li, i) => { li.className = i < cur ? 'done' : i === cur ? 'cur' : ''; }); pr.textContent = CyT.prompt(S) + ' '; };
    const done = () => { P.lab = L.lab.steps.map((_, i) => i).slice(0, cur); if (cur >= L.lab.steps.length) { P.labOk = P.labOk || Date.now(); out.textContent += `\n✓ أنهيت المختبر.`; UI.toast(tr('✓ أكملت المختبر الموجَّه', '✓ Labo terminé')); } this.save(); };
    out.textContent = tr('اكتب أوامرك هنا. ابدأ بالخطوة الأولى في القائمة.', 'Tapez vos commandes ici.');
    paint();
    inp.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return; const line = inp.value; inp.value = '';
      const before = CyT.prompt(S), res = CyT.run(S, line);
      if (S.clear) { out.textContent = ''; S.clear = false; } else out.textContent += `\n${before} ${line}` + (res ? '\n' + res : '');
      while (cur < L.lab.steps.length && CyT.check(S, L.lab.steps[cur].check)) cur++;
      done(); paint(); out.scrollTop = out.scrollHeight;
    });
    root.querySelector('[data-labreset]').onclick = () => { S = CyT.make({ ...L.lab, fs: base }); cur = 0; out.textContent = ''; paint(); inp.focus(); };
    inp.focus({ preventScroll: true });
  },

  /* ---------- المختبر الموجَّه: Python حقيقي ---------- */
  pyLabHtml(L, alt) {
    const P = this.P(L.id), cur = Math.min(P.pyc || 0, L.pylab.steps.length - 1);
    return `<section class="sr-card rise cy-lab"><div class="cy-sim">🐍 ${tr('Python حقيقي (Pyodide) يعمل داخل متصفحك في بيئة معزولة: لا يصل إلى ملفات جهازك ولا إلى الشبكة. يحتاج اتصالاً عند أول تشغيل لتحميله (نحو ١٢ ميغابايت).', 'Vrai Python (Pyodide) isolé dans le navigateur. Premier lancement : connexion requise (~12 Mo).')}</div>
      <ol class="cy-steps">${L.pylab.steps.map((s, i) => `<li data-i="${i}"><span>${esc(s.t)}</span></li>`).join('')}</ol>
      <div id="cyPyTask"></div>
      <textarea class="cy-ed" id="cyEd" dir="ltr" rows="10" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Python"></textarea>
      <div class="row-btns"><button type="button" class="btn btn-primary btn-sm" data-pyrun>▶ ${tr('شغّل وتحقق', 'Exécuter')}</button><button type="button" class="btn btn-ghost btn-sm" data-pyreset>↺ ${tr('الكود الأولي', 'Code initial')}</button></div>
      <div class="cy-term" dir="ltr"><pre id="cyOut"></pre></div>
      <p class="cy-pyres" id="cyPyRes" hidden></p>
      <p class="hint">${tr('اختصار: Ctrl+Enter للتشغيل. زر Tab يضيف أربع مسافات.', 'Ctrl+Entrée pour exécuter.')}</p></section>
      <section class="sr-card rise" id="cyPyAlt" hidden><h2>🛠 ${tr('بديل دون اتصال', 'Alternative hors ligne')}: ${esc(L.guided.t)}</h2><p class="hint">${tr('تعذّر تحميل Python. يمكنك إكمال المختبر بقراءة الكود والتنبؤ بنتيجته، ثم العودة لكتابته حين يتوفر الاتصال.', 'Python indisponible : exercices de lecture de code.')}</p>${alt}</section>`;
  },
  pyLabBind(root, L, id) {
    const P = this.P(id), steps = L.pylab.steps; P.py = P.py || {};
    let cur = Math.min(P.pyc || 0, steps.length - 1), busy = false;
    const ed = $('#cyEd'), out = $('#cyOut'), task = $('#cyPyTask');
    const paint = () => {
      const all = (P.pyc || 0) >= steps.length;
      root.querySelectorAll('.cy-steps li').forEach((li, i) => { li.className = i < (P.pyc || 0) ? 'done' : i === cur ? 'cur' : ''; li.style.cursor = i <= (P.pyc || 0) ? 'pointer' : ''; });
      const s = steps[cur];
      task.innerHTML = `<div class="cy-ptask"><b>${this.nm(cur + 1)}. ${esc(s.t)}</b><p>${esc(s.task)}</p>${s.files ? `<p class="hint">📄 ${tr('ملفات التمرين:', 'Fichiers :')} ${Object.keys(s.files).filter((f) => s.files[f] !== null).map((f) => `<code dir="ltr">${esc(f)}</code>`).join(' ')}</p>` : ''}${s.hint ? `<details><summary>${tr('تلميح', 'Indice')}</summary><p>${esc(s.hint)}</p></details>` : ''}${all ? `<p class="good">✓ ${tr('أنهيت المختبر. يمكنك مراجعة أي خطوة.', 'Labo terminé.')}</p>` : ''}</div>`;
      ed.value = P.py[cur] != null ? P.py[cur] : s.starter || '';
    };
    const save = () => { P.py[cur] = ed.value.slice(0, 20000); this.save(); };
    const run = async () => {
      if (busy) return; busy = true; save();
      const s = steps[cur], btn = root.querySelector('[data-pyrun]'), res = $('#cyPyRes'); btn.disabled = true;
      const verdict = (ok, txt) => { res.hidden = false; res.className = 'cy-pyres ' + (ok ? 'good' : 'bad'); res.textContent = (ok ? '✓ ' : '✗ ') + txt; };
      res.hidden = true;
      out.textContent = CyPy.st === 'ready' ? '…' : tr('… تحميل Python (مرة واحدة)', '… chargement de Python');
      const r = await CyPy.run(ed.value, s.test, s.files, s.ms);
      busy = false; btn.disabled = false; if (!$('#cyEd')) return;
      if (r.fail === 'boot') { out.textContent = ''; verdict(false, tr('تعذّر تحميل Python (لا اتصال أو المتصفح يمنع ذلك). جرّب لاحقاً، أو استعمل البديل أدناه.', 'Python indisponible.')); $('#cyPyAlt').hidden = false; return; }
      if (r.timeout) { out.textContent = ''; verdict(false, tr('تجاوز الكود المهلة وأُوقف. هل توجد حلقة لا تنتهي؟', 'Délai dépassé (boucle infinie ?).')); return; }
      if (r.fail) { out.textContent = r.fail; verdict(false, tr('تعذّر التشغيل. أعد المحاولة.', 'Échec.')); return; }
      out.textContent = (r.out || '') + (r.err ? (r.out ? '\n' : '') + r.err : '') || tr('(لا مخرجات)', '(aucune sortie)');
      if (r.err) verdict(false, tr('في الكود خطأ — اقرأ آخر سطر في المخرجات: نوع الخطأ ورقم السطر.', 'Erreur dans le code.'));
      else if (r.ok === true) verdict(true, tr('صحيح — اجتاز الكود الفحص.', 'Correct.'));
      else if (r.ok === false) verdict(false, tr('لم يجتز الفحص', 'Vérification échouée') + (r.msg ? ': ' + r.msg : ''));
      if (r.ok === true) {
        if (cur >= (P.pyc || 0)) { P.pyc = cur + 1; P.lab = steps.map((_, i) => i).slice(0, P.pyc); }
        if (P.pyc >= steps.length && !P.labOk) { P.labOk = Date.now(); UI.toast(tr('✓ أكملت المختبر الموجَّه', '✓ Labo terminé')); }
        this.save();
        if (cur < steps.length - 1 && cur + 1 <= P.pyc) { cur++; paint(); res.textContent += ' — ' + tr('انتقلنا إلى الخطوة التالية.', 'Étape suivante.'); } else paint();
      }
    };
    root.querySelector('[data-pyrun]').onclick = run;
    root.querySelector('[data-pyreset]').onclick = () => { delete P.py[cur]; this.save(); paint(); };
    root.querySelectorAll('.cy-steps li').forEach((li) => li.addEventListener('click', () => { const i = +li.dataset.i; if (i <= (P.pyc || 0) && i < steps.length) { save(); cur = i; paint(); out.textContent = ''; $('#cyPyRes').hidden = true; } }));
    ed.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run(); return; }
      if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); const a = ed.selectionStart, b = ed.selectionEnd; ed.value = ed.value.slice(0, a) + '    ' + ed.value.slice(b); ed.selectionStart = ed.selectionEnd = a + 4; }
    });
    ed.addEventListener('input', () => { clearTimeout(this._pyT); this._pyT = setTimeout(save, 600); });
    paint();
  },

  /* ---------- تقييم المهارة ---------- */
  assessHtml(L, id) {
    const P = this.P(id), b = this.best(id);
    const gate = [[P.labOk, tr('المختبر الموجَّه', 'Labo guidé')], [P.indOk, tr('التمارين المستقلة كلها صحيحة', 'Exercices autonomes')], [b >= 80, tr('٨٠٪ في التقييم', '80 % à l’évaluation')]];
    return `<section class="sr-card rise"><h2>🏅 ${tr('تقييم المهارة', 'Évaluation')}</h2><ul class="cy-gate">${gate.map(([ok, l]) => `<li class="${ok ? 'good' : ''}">${ok ? '✓' : '○'} ${l}</li>`).join('')}</ul>
      ${L.quiz.map((q, i) => `<div class="sr-q cy-aq" data-i="${i}"><p class="sr-qq">${esc(q.q)}</p><div class="sr-opts">${this.shuf(q.o.map((_, x) => x)).map((x) => `<button type="button" class="sr-opt" data-o="${x}">${esc(q.o[x])}</button>`).join('')}</div><div class="sr-fb" hidden></div></div>`).join('')}
      <div id="cyAres"></div></section>
      <div class="sr-nav"><button type="button" class="btn btn-ghost" data-prev>${tr('→ السابق', '← Préc.')}</button><a class="btn btn-gold" href="${this.home8(this.topic(id))}">${tr('إلى المرحلة', 'Retour')}</a></div>`;
  },
  assessBind(root, L, id, redraw) {
    const ans = {};
    root.querySelectorAll('.cy-aq').forEach((el) => el.addEventListener('click', (e) => {
      const o = e.target.closest('.sr-opt'); if (!o || el.dataset.done) return; el.dataset.done = 1;
      const i = +el.dataset.i, q = L.quiz[i], ok = +o.dataset.o === q.a; ans[i] = ok;
      o.classList.add(ok ? 'right' : 'wrong'); if (!ok) el.querySelector(`.sr-opt[data-o="${q.a}"]`).classList.add('right'); $$('.sr-opt', el).forEach((b) => b.disabled = true);
      const fb = el.querySelector('.sr-fb'); fb.hidden = false; fb.innerHTML = `<b>${ok ? tr('صحيح ✓', 'Correct ✓') : tr('ليس بعد ✗', 'Pas encore ✗')}</b>${q.why ? `<p>${esc(q.why)}</p>` : ''}`;
      if (Object.keys(ans).length === L.quiz.length) {
        const S2 = this.load(), P = this.P(id), p = Math.round(100 * Object.values(ans).filter(Boolean).length / L.quiz.length);
        P.quiz.unshift({ at: Date.now(), p, sk: L.quiz.map((qq, k) => [qq.skill, ans[k] ? 1 : 0]) }); P.quiz = P.quiz.slice(0, 10);
        const tmr = new Date(); tmr.setDate(tmr.getDate() + 1);
        L.quiz.forEach((_, k) => { const key = `${id}:q${k}`, it = S2.srs[key] || { b: 0, n: 0, bad: 0, due: dayKey(tmr) }; if (!ans[k]) { it.b = 0; it.bad++; it.due = dayKey(tmr); } S2.srs[key] = it; }); // تُستعمل في المراجعة المتباعدة (مرحلة لاحقة)
        S2.log.unshift({ t: 'assess', id, p, at: Date.now() }); S2.log = S2.log.slice(0, 300); this.save();
        $('#cyAres').innerHTML = `<div class="sr-res"><div class="ts-score" style="--p:${p}%"><b class="num">${this.nm(p)}٪</b></div><h2>${this.lv(id) >= 3 ? tr('🏅 مهارة مثبتة', '🏅 Compétence prouvée') : p >= 80 ? tr('نجحت في التقييم — أكمل الشروط الأخرى', 'Réussi — complétez les autres conditions') : tr('راجع الفهم والمختبر ثم أعد', 'Revoyez puis recommencez')}</h2><button type="button" class="btn btn-ghost btn-sm" data-again>↺ ${tr('أعد التقييم', 'Refaire')}</button></div>`;
        $('#cyAres [data-again]').onclick = () => redraw();
      }
    }));
  }
});
/* ================= 🎮 Cyber Quest: مهام يومية، ألغاز، CTF، تحدٍّ أسبوعي ================= */
Object.assign(CYBER, {
  qd: null, _qp: null,
  async qEnsure() {
    if (this.qd) return this.qd;
    if (!this._qp) this._qp = this.getJSON('cyber-quest.json').then((d) => (this.qd = d)).catch((e) => { this._qp = null; throw e; });
    return this._qp;
  },
  Q() {
    const S2 = this.load();
    const q = S2.quest = Object.assign({ xp: 0, days: {}, mdone: {}, myst: {}, ctf: {}, weekly: {}, cards: [], badges: {}, seed: '' }, S2.quest || {});
    if (!q.seed) { const a = new Uint8Array(12); crypto.getRandomValues(a); q.seed = [...a].map((b) => b.toString(16).padStart(2, '0')).join(''); this.save(); }
    return q;
  },
  async sha(s) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join(''); },
  hnum(s) { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; },
  async flag(id) { return 'FLAG{' + (await this.sha(`pdzf:${this.Q().seed}:${id}`)).slice(0, 12) + '}'; },
  open(it) { return (it.need || []).every((id) => this.lv(id) >= 2); },
  weekKey(d = new Date()) { const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); const day = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - day); const y = t.getUTCFullYear(); return `${y}-W${String(Math.ceil(((t - Date.UTC(y, 0, 1)) / 864e5 + 1) / 7)).padStart(2, '0')}`; },
  rank(xp) { const R = this.qd.ranks; let i = 0; while (i + 1 < R.length && xp >= R[i + 1][0]) i++; return { cur: R[i], nxt: R[i + 1] || null }; },
  /* آخر يوم نشاط قبل اليوم (لمهام العودة) */
  awayDays() { const q = this.Q(), today = dayKey(), past = Object.keys(q.days).filter((d) => d < today).sort(); if (!past.length) return 0; return Math.round((new Date(today) - new Date(past[past.length - 1])) / 864e5); },
  todayMission() {
    const q = this.Q(), today = dayKey(), D = this.qd;
    const dm = q.mdone[today] && D.missions.find((x) => x.id === q.mdone[today]); if (dm) return { m: dm, done: true };
    const pool = D.missions.filter((m) => this.open(m)); if (!pool.length) return null;
    const back = this.awayDays() >= 3, easy = pool.filter((m) => m.easy), use = back && easy.length ? easy : pool.filter((m) => !m.easy).length ? pool.filter((m) => !m.easy) : pool;
    return { m: use[this.hnum(today + q.seed) % use.length], done: false, back };
  },
  weeklyNow() { const D = this.qd, wk = this.weekKey(), dn = D.weekly.find((w) => w.id === this.Q().weekly[wk]); if (dn) return { w: dn, wk, done: true }; const pool = D.weekly.filter((w) => this.open(w)); if (!pool.length) return null; return { w: pool[this.hnum(wk) % pool.length], wk, done: false }; },
  gain(xp, why) {
    const q = this.Q(), before = this.rank(q.xp).cur; q.xp += xp; q.days[dayKey()] = 1; this.save();
    const after = this.rank(q.xp).cur; UI.toast(`+${this.nm(xp)} XP · ${why}`, 'gold');
    if (after !== before) setTimeout(() => { UI.confetti(1.1); UI.toast(tr(`🎖 رتبة جديدة: ${after[1]}`, `🎖 Nouveau rang : ${after[2]}`), 'gold'); }, 700);
    this.badgeCheck();
  },
  badgeCheck() {
    const q = this.Q(), D = this.qd, has = (k) => q.badges[k], give = (k) => { if (has(k)) return; q.badges[k] = Date.now(); const b = D.badges.find((x) => x[0] === k); if (b) setTimeout(() => UI.toast(`${b[1]} ${tr('شارة جديدة', 'Badge')}: ${b[2]}`, 'gold'), 1400); };
    if (Object.keys(q.mdone).length) give('first');
    const wk = this.weekKey(); if (Object.keys(q.days).filter((d) => this.weekKey(new Date(d + 'T12:00:00')) === wk).length >= 3) give('week3');
    const solved = Object.values(q.ctf).filter((x) => x.at); if (solved.length >= 1) give('flag1'); if (solved.length >= 5) give('flag5');
    if (solved.some((x) => !x.hints)) give('nohint');
    const om = D.myst.filter((y) => this.open(y)); if (om.length === D.myst.length && om.every((y) => q.myst[y.id]?.at)) give('myst');
    if (Object.keys(q.weekly).length) give('weekly');
    if (q.cards.length >= 6) give('cards6');
    this.save();
  },
  /* حقن العلم في البيئة: كل نص يحوي {FLAG} */
  inject(env, fl) { return JSON.parse(JSON.stringify(env).split('{FLAG}').join(fl)); },
  needTxt(it) { const miss = (it.need || []).filter((id) => this.lv(id) < 2).map((id) => this.topic(id)).filter(Boolean); return miss.length ? `${tr('يُفتح بعد مختبر: ', 'Après le labo : ')}${miss.map((t) => esc(t.t.split(':')[0])).join('، ')}` : ''; },

  async quest(root, k, p) {
    try { await this.qEnsure(); } catch (e) {
      root.innerHTML = `${pageHead('🎮 Cyber Quest', '', this.R)}${emptyState('wifiOff', 'ai', tr('تعذّر تحميل التحديات', 'Défis indisponibles'), tr('تحتاج اتصالاً بالإنترنت أول مرة.', 'Connexion requise la première fois.'), `<button class="btn btn-primary" data-r>${tr('إعادة المحاولة', 'Réessayer')}</button>`)}`;
      root.querySelector('[data-r]').onclick = () => this.mount(k + (p ? '.' + p : '')); return;
    }
    if (!$('#cyRoot')) return;
    if (k === 'qm') return this.qMission(root);
    if (k === 'qw') return this.qWeekly(root);
    if (k === 'qy' && this.qd.myst.find((x) => x.id === p)) return this.qMyst(root, p);
    if (k === 'qf' && this.qd.ctf.find((x) => x.id === p)) return this.qCtf(root, p);
    if (k === 'qb') return this.qBadges(root);
    return this.qHome(root);
  },
  qHome(root) {
    const q = this.Q(), D = this.qd, tm = this.todayMission(), wk = this.weeklyNow(), rk = this.rank(q.xp);
    const pct = rk.nxt ? Math.round(100 * (q.xp - rk.cur[0]) / (rk.nxt[0] - rk.cur[0])) : 100;
    const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return dayKey(d); });
    const resume = D.ctf.find((c) => q.ctf[c.id] && !q.ctf[c.id].at && this.open(c));
    root.innerHTML = `${pageHead('🎮 Cyber Quest', tr('تحديات قصيرة على ما تعلمته فعلاً — كلها داخل محاكاة آمنة', 'Défis courts sur ce que vous avez appris — en simulation sûre'), this.R)}
      <section class="sr-hero rise"><div class="sr-ring" style="--p:${pct}%"><b class="num">${this.nm(q.xp)}</b><small>XP</small></div>
        <div class="sr-hi"><b>🎖 ${tr(rk.cur[1], rk.cur[2])}</b><span>${rk.nxt ? tr(`${this.nm(rk.nxt[0] - q.xp)} XP إلى «${rk.nxt[1]}»`, `${rk.nxt[0] - q.xp} XP avant « ${rk.nxt[2]} »`) : tr('أعلى رتبة حالياً', 'Rang maximal')}</span>
        <div class="cy-week" aria-label="${tr('نشاط آخر ٧ أيام', '7 derniers jours')}">${days.map((d) => `<i class="${q.days[d] ? 'on' : ''}${d === dayKey() ? ' today' : ''}"></i>`).join('')}</div></div></section>
      ${tm && tm.back && !tm.done ? `<p class="hint sr-note">👋 ${tr('مرحباً بعودتك! لا شيء يُحسب ضدك هنا — مهمة اليوم قصيرة لتستعيد الإيقاع.', 'Bon retour ! Rien ne compte contre vous — mission courte pour reprendre.')}</p>` : ''}
      ${resume ? `<a class="sr-next rise" href="${this.R}/qf.${resume.id}"><span>▶</span><div><small>${tr('تابع التحدي', 'Reprendre le défi')}</small><b>🚩 ${esc(resume.t)}</b></div></a>` : ''}
      ${tm ? `<a class="sr-next rise cy-goal" href="${this.R}/qm"><span>${tm.done ? '✓' : '🎯'}</span><div><small>${tr('مهمة اليوم', 'Mission du jour')} — ${this.nm(tm.m.min)} ${tr('دقائق', 'min')}</small><b>${esc(tm.m.t)}</b><em>${tm.done ? tr('أنجزتها اليوم — عد غداً لمهمة جديدة', 'Faite — revenez demain') : `+${this.nm(tm.m.xp)} XP`}</em></div></a>`
        : `<section class="sr-card rise"><p>🔒 ${tr('تُفتح المهام اليومية بعد أن تُتمّ مختبر أول درس.', 'Les missions s’ouvrent après le premier labo.')}</p>${this.next() ? `<a class="btn btn-primary btn-sm" href="${this.R}/l.${this.next().id}">${tr('إلى الدرس', 'Aller à la leçon')}</a>` : ''}</section>`}
      ${wk ? `<a class="sr-next rise" href="${this.R}/qw"><span>${wk.done ? '🏆' : '🗓'}</span><div><small>${tr('تحدي الأسبوع', 'Défi de la semaine')} — ${this.nm(wk.w.min)} ${tr('دقيقة', 'min')}</small><b>${esc(wk.w.t)}</b><em>${wk.done ? tr('أنجزته هذا الأسبوع', 'Réussi cette semaine') : `+${this.nm(wk.w.xp)} XP`}</em></div></a>` : ''}
      <h3 class="sr-h3">🚩 ${tr('تحديات CTF', 'Défis CTF')}</h3>
      <div class="sr-unit">${D.ctf.map((c) => { const st = q.ctf[c.id], op = this.open(c); const inner = `<span class="sr-dot">${st?.at ? '🏴' : op ? ['', '①', '②', '③'][c.lvl] : '🔒'}</span><div><b>${c.boss ? '👑 ' : ''}${esc(c.t)}</b><small>${op ? `+${this.nm(c.xp)} XP` : this.needTxt(c)}</small></div>`; return op ? `<a class="sr-les ${st?.at ? 'l3' : ''}" href="${this.R}/qf.${c.id}">${inner}</a>` : `<div class="sr-les cy-pend">${inner}</div>`; }).join('')}</div>
      <h3 class="sr-h3">🔎 ${tr('ألغاز التحقيق', 'Énigmes')}</h3>
      <div class="sr-unit">${D.myst.map((y) => { const st = q.myst[y.id], op = this.open(y); const inner = `<span class="sr-dot">${st?.at ? '✓' : op ? '?' : '🔒'}</span><div><b>${esc(y.t)}</b><small>${op ? `+${this.nm(y.xp)} XP` : this.needTxt(y)}</small></div>`; return op ? `<a class="sr-les ${st?.at ? 'l3' : ''}" href="${this.R}/qy.${y.id}">${inner}</a>` : `<div class="sr-les cy-pend">${inner}</div>`; }).join('')}</div>
      <a class="sr-les rise" href="${this.R}/qb"><span class="sr-dot">🃏</span><div><b>${tr('الشارات وبطاقات المفاجأة', 'Badges et cartes')}</b><small>${this.nm(Object.keys(q.badges).length)}/${this.nm(D.badges.length)} ${tr('شارة', 'badges')} — ${this.nm(q.cards.length)}/${this.nm(D.cards.length)} ${tr('بطاقة', 'cartes')}</small></div></a>
      <p class="hint sr-note">${tr('الأعلام تُولَّد على جهازك أنت (تختلف من متعلم لآخر)، فلا فائدة من نقلها. وهذه تحديات تعليمية داخل محاكاة — ليست أنظمة حقيقية.', 'Les drapeaux sont générés sur votre appareil. Défis pédagogiques en simulation.')}</p>`;
  },

  /* ---------- طرفية عامة للمهام والتحديات ---------- */
  qTermHtml(steps, ps) {
    return `<section class="sr-card rise cy-lab"><div class="cy-sim">🧪 ${ps ? tr('محاكاة تعليمية لـ PowerShell على جهاز Windows وهمي — ليست نظاماً حقيقياً (اكتب Get-Help).', 'PowerShell simulé sur un poste Windows fictif — pas un vrai système (tapez Get-Help).') : tr('محاكاة تعليمية لطرفية Linux — ليست نظاماً حقيقياً (اكتب help لقائمة الأوامر).', 'Terminal Linux simulé — pas un vrai système (tapez help).')}</div>
      ${steps ? `<ol class="cy-steps">${steps.map((s, i) => `<li data-i="${i}"><span>${esc(s.t)}</span>${s.hint ? `<details><summary>${tr('تلميح', 'Indice')}</summary><code dir="ltr">${esc(s.hint)}</code></details>` : ''}</li>`).join('')}</ol>` : ''}
      <div class="cy-term" dir="ltr"><pre id="cyOut"></pre><div class="cy-line"><span id="cyPr"></span><input id="cyIn" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="terminal"></div></div>
      <div class="row-btns"><button type="button" class="btn btn-ghost btn-sm" data-labreset>↺ ${tr('ابدأ من جديد', 'Recommencer')}</button></div></section>`;
  },
  qTermBind(root, env, steps, onDone) {
    const CyT = env.shell === 'ps' ? CyPS : CyTerm, mk = () => CyT.make({ ...env, fs: this.qd.base });
    let S = mk(), cur = 0, fin = false;
    const out = $('#cyOut'), inp = $('#cyIn'), pr = $('#cyPr');
    const paint = () => { if (steps) root.querySelectorAll('.cy-steps li').forEach((li, i) => { li.className = i < cur ? 'done' : i === cur ? 'cur' : ''; }); pr.textContent = CyT.prompt(S) + ' '; };
    out.textContent = tr('اكتب أوامرك هنا.', 'Tapez vos commandes ici.'); paint();
    inp.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return; const line = inp.value; inp.value = '';
      const before = CyT.prompt(S), res = CyT.run(S, line);
      if (S.clear) { out.textContent = ''; S.clear = false; } else out.textContent += `\n${before} ${line}` + (res ? '\n' + res : '');
      if (steps) { while (cur < steps.length && CyT.check(S, steps[cur].check)) cur++; if (cur >= steps.length && !fin) { fin = true; out.textContent += '\n✓ ' + tr('أنجزت كل الخطوات.', 'Toutes les étapes faites.'); onDone && onDone(); } }
      paint(); out.scrollTop = out.scrollHeight;
    });
    root.querySelector('[data-labreset]').onclick = () => { S = mk(); cur = fin ? steps.length : 0; out.textContent = ''; paint(); inp.focus(); };
    inp.focus({ preventScroll: true });
  },
  qStory(icon, t, story, meta = '') { return `<section class="sr-card rise"><h2>${icon} ${esc(t)}</h2><p>${esc(story)}</p>${meta}<div class="cy-tools"><button type="button" class="chip sm" data-mentor>🤖 ${tr('اسأل المرشد', 'Mentor')}</button></div></section>`; },
  qDebrief(txt) { return `<section class="sr-card rise cy-debrief" id="cyDeb" hidden><h2>💡 ${tr('ما الذي تعلمته', 'À retenir')}</h2><p>${esc(txt)}</p><div id="cyCard"></div><a class="btn btn-gold" href="${this.R}/q">${tr('إلى Cyber Quest', 'Retour au Quest')}</a></section>`; },

  qMission(root) {
    const tm = this.todayMission();
    if (!tm) return this.qHome(root);
    const m = tm.m, q = this.Q();
    root.innerHTML = `${pageHead('🎯 ' + tr('مهمة اليوم', 'Mission du jour'), `${this.nm(m.min)} ${tr('دقائق', 'min')} — +${this.nm(m.xp)} XP`, this.R + '/q')}
      ${this.qStory('🎯', m.t, m.story, tm.done ? `<p class="hint">✓ ${tr('أنجزتها اليوم. يمكنك إعادتها للتدرّب دون نقاط.', 'Déjà faite aujourd’hui : entraînement sans points.')}</p>` : '')}
      ${this.qTermHtml(m.steps, (m.env || {}).shell === 'ps')}${this.qDebrief(m.debrief)}`;
    root.querySelector('[data-mentor]').onclick = () => this.mentor({ mission: m });
    this.qTermBind(root, m.env, m.steps, () => {
      $('#cyDeb').hidden = false;
      if (tm.done) return;
      q.mdone[dayKey()] = m.id;
      /* مفاجأة: بطاقة حقيقة جديدة، وإن اكتملت المجموعة فنقاط إضافية */
      const left = this.qd.cards.map((_, i) => i).filter((i) => !q.cards.includes(i));
      let bonus = 0;
      if (left.length) { const i = left[this.hnum(dayKey() + q.seed) % left.length]; q.cards.push(i); const c = this.qd.cards[i]; $('#cyCard').innerHTML = `<div class="cy-card rise"><small>🎁 ${tr('بطاقة مفاجأة', 'Carte surprise')}</small><b>${c[0]} ${esc(c[1])}</b><em dir="ltr">${esc(c[2])}</em></div>`; }
      else { bonus = 10; $('#cyCard').innerHTML = `<p class="hint">🎁 ${tr('جمعت كل البطاقات! +١٠ XP إضافية.', 'Toutes les cartes ! +10 XP.')}</p>`; }
      this.gain(m.xp + bonus, tr('مهمة اليوم', 'Mission du jour'));
      $('#cyDeb').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  },
  qWeekly(root) {
    const wn = this.weeklyNow(); if (!wn) return this.qHome(root);
    const w = wn.w, q = this.Q();
    root.innerHTML = `${pageHead('🗓 ' + tr('تحدي الأسبوع', 'Défi de la semaine'), `${this.nm(w.min)} ${tr('دقيقة', 'min')} — +${this.nm(w.xp)} XP`, this.R + '/q')}
      ${this.qStory('🗓', w.t, w.story, wn.done ? `<p class="hint">🏆 ${tr('أنجزته هذا الأسبوع. تحدٍّ جديد الأسبوع القادم.', 'Réussi. Nouveau défi la semaine prochaine.')}</p>` : `<p class="hint">${tr('يتجدد التحدي كل أسبوع. خذ وقتك: يمكنك الخروج والعودة، لكن تقدّم الطرفية لا يُحفظ.', 'Renouvelé chaque semaine.')}</p>`)}
      ${this.qTermHtml(w.steps, (w.env || {}).shell === 'ps')}${this.qDebrief(w.debrief)}`;
    root.querySelector('[data-mentor]').onclick = () => this.mentor({ mission: w });
    this.qTermBind(root, w.env, w.steps, () => { $('#cyDeb').hidden = false; if (wn.done) return; q.weekly[wn.wk] = w.id; this.gain(w.xp, tr('تحدي الأسبوع', 'Défi hebdo')); UI.confetti(1.2); });
  },
  qMyst(root, id) {
    const y = this.qd.myst.find((x) => x.id === id), q = this.Q();
    if (!this.open(y)) return this.qHome(root);
    const st = q.myst[id] = q.myst[id] || { tries: 0, at: 0 };
    root.innerHTML = `${pageHead('🔎 ' + esc(y.t), tr('لغز تحقيق', 'Énigme'), this.R + '/q')}
      ${this.qStory('🔎', y.t, y.story)}
      <section class="sr-card rise"><h2>🧾 ${tr('الدليل', 'Indice')}</h2><pre class="cy-ev" dir="ltr">${esc(y.ev)}</pre>
        <div class="cy-inrow"><input class="input" id="cyAns" dir="auto" autocomplete="off" placeholder="${tr('إجابتك', 'Votre réponse')}" ${st.at ? 'disabled' : ''}><button type="button" class="btn btn-primary" data-ans ${st.at ? 'disabled' : ''}>${tr('تحقق', 'Vérifier')}</button></div>
        <p class="sr-fb" id="cyMsg" ${st.at ? '' : 'hidden'}>${st.at ? `<b>✓ ${tr('حللته', 'Résolu')}</b><p>${esc(y.why)}</p>` : ''}</p>
        ${st.at ? '' : `<details class="cy-hint"><summary>${tr('تلميح', 'Indice')}</summary><p>${esc(y.hint)}</p></details>`}</section>`;
    const go = async () => {
      const v = $('#cyAns').value; if (!v.trim()) return;
      const h = await this.sha('pdzq:' + v.normalize('NFKC').replace(/[\s‎‏]+/g, '').toLowerCase()), ok = y.ah.includes(h), msg = $('#cyMsg');
      st.tries++; msg.hidden = false;
      if (ok) { st.at = Date.now(); this.save(); msg.innerHTML = `<b>✓ ${tr('إجابة صحيحة', 'Correct')}</b><p>${esc(y.why)}</p>`; $('#cyAns').disabled = true; root.querySelector('[data-ans]').disabled = true; this.gain(y.xp, tr('لغز', 'Énigme')); }
      else { this.save(); msg.innerHTML = `<b>✗ ${tr('ليس بعد — أعد قراءة الدليل', 'Pas encore — relisez l’indice')}</b>`; $('#cyAns').select(); }
    };
    root.querySelector('[data-mentor]').onclick = () => this.mentor({ ctf: { t: y.t, story: y.story + '\nالدليل:\n' + y.ev, hints: [y.hint] } });
    root.querySelector('[data-ans]').onclick = go; $('#cyAns').addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
  },
  async qCtf(root, id) {
    const c = this.qd.ctf.find((x) => x.id === id), q = this.Q();
    if (!this.open(c)) return this.qHome(root);
    const st = q.ctf[id] = q.ctf[id] || { open: Date.now(), hints: 0, tries: 0, at: 0 }; this.save();
    const fl = await this.flag(id); if (!$('#cyRoot')) return;
    const xpNow = () => Math.max(Math.round(c.xp / 2), Math.round(c.xp * (1 - 0.15 * st.hints)));
    root.innerHTML = `${pageHead(`🚩 ${esc(c.t)}`, `CTF · ${tr('المستوى', 'Niveau')} ${this.nm(c.lvl)}`, this.R + '/q')}
      ${this.qStory(c.boss ? '👑' : '🚩', c.t, c.story, `<p class="hint">${tr('ابحث في الطرفية عن نص بالشكل FLAG{...} ثم الصقه في الخانة أدناه.', 'Trouvez FLAG{...} puis collez-le ci-dessous.')}</p>`)}
      ${this.qTermHtml(null, (c.env || {}).shell === 'ps')}
      <section class="sr-card rise"><h2>🏁 ${tr('العلم', 'Drapeau')}</h2>
        <div class="cy-inrow"><input class="input" id="cyFlag" dir="ltr" autocomplete="off" placeholder="FLAG{...}" ${st.at ? 'disabled' : ''}><button type="button" class="btn btn-primary" data-fl ${st.at ? 'disabled' : ''}>${tr('تحقق', 'Valider')}</button></div>
        <p class="sr-fb" id="cyMsg" ${st.at ? '' : 'hidden'}>${st.at ? `<b>🏴 ${tr('محلول', 'Résolu')}</b><p>${esc(c.writeup)}</p>` : ''}</p>
        <div id="cyHints">${c.hints.slice(0, st.hints).map((h, i) => `<p class="cy-hintp">💡 ${this.nm(i + 1)}. ${esc(h)}</p>`).join('')}</div>
        ${st.at ? '' : `<button type="button" class="btn btn-ghost btn-sm" data-hint ${st.hints >= c.hints.length ? 'disabled' : ''}>💡 ${tr('تلميح', 'Indice')} (${this.nm(st.hints)}/${this.nm(c.hints.length)}) · ${tr('النقاط الآن', 'XP actuel')}: <span id="cyXp">${this.nm(xpNow())}</span></button>`}</section>`;
    this.qTermBind(root, this.inject(c.env, fl), null);
    root.querySelector('[data-mentor]').onclick = () => this.mentor({ ctf: c });
    const hb = root.querySelector('[data-hint]');
    if (hb) hb.onclick = () => { if (st.hints >= c.hints.length) return; st.hints++; this.save(); $('#cyHints').insertAdjacentHTML('beforeend', `<p class="cy-hintp">💡 ${this.nm(st.hints)}. ${esc(c.hints[st.hints - 1])}</p>`); hb.innerHTML = `💡 ${tr('تلميح', 'Indice')} (${this.nm(st.hints)}/${this.nm(c.hints.length)}) · ${tr('النقاط الآن', 'XP actuel')}: <span id="cyXp">${this.nm(xpNow())}</span>`; if (st.hints >= c.hints.length) hb.disabled = true; };
    const go = () => {
      const v = $('#cyFlag').value.trim(); if (!v) return; const msg = $('#cyMsg'); st.tries++; msg.hidden = false;
      if (v === fl) { st.at = Date.now(); this.save(); msg.innerHTML = `<b>🏴 ${tr('علم صحيح!', 'Drapeau correct !')}</b><p>${esc(c.writeup)}</p>`; $('#cyFlag').disabled = true; root.querySelector('[data-fl]').disabled = true; if (hb) hb.remove(); this.gain(xpNow(), 'CTF'); UI.confetti(c.boss ? 1.6 : 1); }
      else { this.save(); msg.innerHTML = `<b>✗ ${/^FLAG\{[0-9a-f]{12}\}$/.test(v) ? tr('علم بالشكل الصحيح لكنه ليس علم هذا التحدي على جهازك.', 'Format correct, mais pas le drapeau de ce défi.') : tr('ليس العلم. الشكل المتوقع FLAG{...}', 'Ce n’est pas le drapeau (format FLAG{...}).')}</b>`; }
    };
    root.querySelector('[data-fl]').onclick = go; $('#cyFlag').addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
  },
  qBadges(root) {
    const q = this.Q(), D = this.qd;
    root.innerHTML = `${pageHead('🃏 ' + tr('الشارات والبطاقات', 'Badges et cartes'), '', this.R + '/q')}
      <section class="sr-card rise"><h2>🏅 ${tr('الشارات', 'Badges')}</h2><div class="cy-badges">${D.badges.map((b) => `<div class="${q.badges[b[0]] ? 'on' : ''}"><span>${q.badges[b[0]] ? b[1] : '🔒'}</span><b>${esc(b[2])}</b><small>${esc(b[3])}</small></div>`).join('')}</div></section>
      <section class="sr-card rise"><h2>🎁 ${tr('بطاقات المفاجأة', 'Cartes surprise')}</h2>${q.cards.length ? q.cards.map((i) => D.cards[i]).map((c) => `<div class="cy-card"><b>${c[0]} ${esc(c[1])}</b><em dir="ltr">${esc(c[2])}</em></div>`).join('') : `<p class="hint">${tr('كل مهمة يومية تكشف بطاقة حقيقة جديدة من مراجع الدروس.', 'Chaque mission du jour révèle une carte.')}</p>`}
        <p class="hint">${this.nm(q.cards.length)}/${this.nm(D.cards.length)}</p></section>`;
  },
});
/* ================= 🤖 المرشد الذكي (عند الطلب فقط) + 🧭 المدرّب (بلا ذكاء اصطناعي) ================= */
Object.assign(CYBER, {
  /* إحصاء المهارات من آخر تقييم لكل درس: نظري / عملي / استدلال */
  skills() {
    const acc = { theory: [0, 0], practice: [0, 0], reason: [0, 0] };
    Object.values(this.load().prog || {}).forEach((p) => { const last = (p.quiz || [])[0]; (last?.sk || []).forEach(([k, ok]) => { if (acc[k]) { acc[k][0] += ok; acc[k][1]++; } }); });
    return Object.fromEntries(Object.entries(acc).map(([k, [a, n]]) => [k, n ? Math.round(100 * a / n) : null]));
  },
  SKN: { theory: ['الفهم النظري', 'Théorie'], practice: ['التطبيق العملي', 'Pratique'], reason: ['الاستدلال والتحليل', 'Raisonnement'] },
  ctxLesson(L) {
    return [`العنوان: ${L.t} (${L.en})`, 'المفاهيم:\n- ' + L.concept.join('\n- '), 'تقنياً:\n- ' + L.tech.map((b) => [b.p, ...(b.code || []).map(([c, d]) => `${c} = ${d}`)].filter(Boolean).join(' | ')).join('\n- '),
      'المصطلحات: ' + L.terms.map(([e, a]) => `${e}=${a}`).join('، '), 'المراجع الرسمية للدرس: ' + L.refs.map((r) => this._data0?.refs[r]?.t).filter(Boolean).join('؛ ')].join('\n');
  },
  mentor(ctx = {}) {
    const L = ctx.L, c = ctx.ctf, m = ctx.mission;
    const done = this.ready().filter((t) => this.lv(t.id) >= 2).map((t) => t.t.split(':')[0]);
    const sys = `أنت «المرشد» في أكاديمية أمن سيبراني تعليمية داخل تطبيق «ارتقِ». تجيب بالعربية الفصحى السهلة، بإيجاز، وتكتب الأوامر والمصطلحات التقنية بالإنجليزية داخل \`code\`.
قواعد لا تُخرق:
1) الأخلاق والقانون: تشرح المفاهيم الهجومية لفهمها والدفاع ضدها فقط. ترفض بلطف وباختصار أي طلب لاختراق أو فحص أو استغلال نظام أو حساب أو شبكة لا يملكها المتعلم أو ليس لديه تصريح مكتوب باختباره، وأي طلب لكتابة برمجيات خبيثة أو سرقة بيانات اعتماد أو تجاوز حماية أو إخفاء أثر. بعد الرفض اقترح بديلاً قانونياً: مختبر معزول على جهازه، أو تطبيقات معرّضة للثغرات عمداً يشغّلها محلياً، أو منصات تدريب مصرّح بها.
2) الصدق: لا تخترع روابط أو أرقام إصدارات أو تواريخ أو أسماء أدوات. إن لم تكن متأكداً قل «يحتاج تحققاً من التوثيق الرسمي» واذكر اسم المرجع الرسمي المناسب (صفحات man، توثيق المورّد، OWASP، NIST، MITRE ATT&CK) دون رابط مخترع.
3) التعلم لا الحل الجاهز: في المختبرات والتحديات أعطِ تلميحاً واحداً متدرجاً أو سؤالاً موجِّهاً، ولا تكتب الحل الكامل إلا إذا طلب المتعلم ذلك صراحة بعد محاولته. لا تعرف أعلام CTF (تُولَّد على جهاز المتعلم) فلا تخمّنها.
4) المحاكي في التطبيق تعليمي محدود (أوامر قليلة)؛ لا تدّعِ أنه نظام حقيقي، وانصح بتجربة ما يتجاوزه على آلة افتراضية يملكها المتعلم.
5) لا تطلب من المتعلم كلمات مرور أو مفاتيح أو بيانات حساسة، ونبّهه إن لصق شيئاً منها.
المتعلم: أثبت مختبرات: ${done.join('، ') || 'لا شيء بعد'}.${(() => { const sk = this.skills(), low = Object.entries(sk).filter(([, v]) => v !== null).sort((a, b) => a[1] - b[1])[0]; return low ? ` أضعف جوانبه حالياً: ${this.SKN[low[0]][0]} (${low[1]}٪).` : ''; })()}
${L ? `\nالدرس المفتوح (المحتوى المحقق — اعتمد عليه أولاً)${ctx.step ? '، والمتعلم الآن في خطوة: ' + ctx.step : ''}:\n${this.ctxLesson(L)}` : ''}${c ? `\nالتحدي المفتوح (CTF): ${c.t}\nالقصة: ${c.story}\nالتلميحات الرسمية بالترتيب (لا تتجاوزها إلا تدريجياً): ${c.hints.join(' ← ')}` : ''}${m ? `\nالمهمة المفتوحة: ${m.t}\nالقصة: ${m.story}\nالخطوات: ${m.steps.map((s) => s.t).join(' ← ')}` : ''}`;
    const chips = L ? [['لم أفهم', 'لم أفهم هذه الخطوة. اشرحها بخطوات صغيرة مع مثال من الدرس.'], ['سؤال موجِّه', 'اطرح عليّ سؤالاً واحداً يختبر فهمي لهذا الدرس، ولا تذكر الجواب حتى أجيب.'], ['أين يُستعمل؟', 'أين يُستعمل هذا في عمل أمني حقيقي (دفاعي)؟ مثال واحد واقعي.'], ['خطأ في المختبر', 'كتبت أمراً في المختبر وظهر خطأ. ساعدني أفهم رسالة الخطأ دون أن تعطيني الحل الكامل.']]
      : c || m ? [['تلميح صغير', 'أعطني تلميحاً صغيراً واحداً فقط دون كشف الحل.'], ['من أين أبدأ؟', 'لا أعرف من أين أبدأ. ما أول أمر منطقي ولماذا؟'], ['اشرح الدرس المستفاد', 'بعد أن أحل التحدي: ما الدرس الأمني الحقيقي منه؟']]
      : [['ماذا أدرس الآن؟', 'بحسب ما أثبتّه، ما الخطوة التالية الأنسب لي ولماذا؟'], ['خطة أسبوع', 'اقترح خطة واقعية لأسبوع (٣٠ دقيقة يومياً) اعتماداً على تقدمي.'], ['المسار المهني', 'ما الفرق بين الفريق الأزرق والأحمر وأمن التطبيقات كمسارات مهنية للمبتدئ؟']];
    const hist = [];
    UI.modal({ title: `🤖 ${tr('المرشد', 'Mentor')}${L ? ` · <small>${esc(L.t.split(':')[0])}</small>` : c ? ` · <small>${esc(c.t)}</small>` : ''}`, className: 'sr-askm',
      body: `<div class="sr-chat" id="cyMC"><p class="muted sm">${tr('مرشد ذكي اختياري: يشرح ويوجّه ولا يعطي الحلول جاهزة، ويرفض أي مساعدة على أنظمة لا تملكها. قد يخطئ: المرجع هو الدرس والتوثيق الرسمي. لا تلصق كلمات مرور أو مفاتيح.', 'Mentor IA facultatif : guide sans donner les solutions, refuse toute aide hors cadre autorisé. Peut se tromper.')}</p></div>
        <div class="chip-row sr-achips">${chips.map(([l, q]) => `<button type="button" class="chip sm" data-q="${esc(q)}">${l}</button>`).join('')}</div>
        <div class="sr-ain"><textarea class="input" id="cyMQ" rows="2" dir="auto" placeholder="${tr('اكتب سؤالك…', 'Votre question…')}"></textarea><button type="button" class="btn btn-primary" id="cyMS" aria-label="${tr('إرسال', 'Envoyer')}">${ic('chev', 20, lang() === 'ar' ? 'class="flip"' : '')}</button></div>
        ${AI.hasKey() ? '' : `<p class="hint">${tr('يحتاج مفتاح Gemini المجاني الخاص بك (من صفحة صاحبي)، ويبقى على جهازك. كل الأكاديمية تعمل بدونه.', 'Nécessite votre clé Gemini (page Sahbi). Tout le reste fonctionne sans.')}</p>`}`,
      onMount: (md) => {
        const chat = md.querySelector('#cyMC'), inp = md.querySelector('#cyMQ'), btn = md.querySelector('#cyMS');
        const secret = /(password|passwd|api[_-]?key|secret|token|كلمة\s*(ال)?سر|كلمة\s*المرور)\s*[:=]\s*\S{4,}|AKIA[0-9A-Z]{12,}|-----BEGIN [A-Z ]*PRIVATE KEY-----/i;
        const send = async (text) => {
          text = String(text || '').trim(); if (!text || btn.disabled) return;
          if (secret.test(text)) { UI.toast(tr('يبدو أن رسالتك تحوي كلمة سر أو مفتاحاً. احذفه قبل الإرسال.', 'Votre message semble contenir un secret. Retirez-le.'), 'error'); return; }
          if (!AI.hasKey()) { UI.toast(tr('أضف مفتاح Gemini من صفحة صاحبي', 'Ajoutez votre clé Gemini'), 'error'); return; }
          if (!hist.length) chat.innerHTML = '';
          hist.push({ role: 'user', text }); chat.insertAdjacentHTML('beforeend', `<div class="sr-m user">${esc(text)}</div>`);
          const box = document.createElement('div'); box.className = 'sr-m model'; box.innerHTML = '<span class="spin"></span>'; chat.appendChild(box); inp.value = ''; btn.disabled = true;
          try {
            const out = await AI.generate({ tool: 'sahbi', system: sys, messages: hist.slice(-10), onDelta: (full) => { box.innerHTML = `<div class="md">${MD.render(full)}</div>`; chat.scrollTop = chat.scrollHeight; } });
            hist.push({ role: 'model', text: out }); box.innerHTML = `<div class="md">${MD.render(out)}</div><small class="muted">${tr('🤖 رد آلي — تحقق من الدرس والمراجع الرسمية', '🤖 Réponse IA — vérifiez')}</small>`;
          } catch (e) { hist.pop(); box.remove(); chat.lastElementChild?.remove(); if (e?.kind !== 'douro') UI.toast(e?.kind === 'nokey' ? tr('أضف مفتاح Gemini', 'Clé requise') : (e?.message || tr('الخدمة غير متاحة الآن', 'Service indisponible')), 'error'); }
          btn.disabled = false; chat.scrollTop = chat.scrollHeight;
        };
        btn.onclick = () => send(inp.value); inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(inp.value); } });
        md.querySelector('.sr-achips').addEventListener('click', (e) => { const b = e.target.closest('[data-q]'); if (b) send(b.dataset.q); });
      } });
  },

  /* ---------- 🧭 المدرّب: جلسة اليوم بثلاثة أحجام (بلا ذكاء اصطناعي، يعمل دون اتصال) ---------- */
  SIZES: { quick: [10, 'سريعة', 'Rapide'], normal: [25, 'عادية', 'Normale'], deep: [45, 'عميقة', 'Approfondie'] },
  coachPlan(size) {
    const S2 = this.load(), items = [], due = this.srsDue ? this.srsDue().length : 0, budget = this.SIZES[size][0]; let used = 0;
    const add = (min, icon, t, sub, href) => { if (used + min > budget + 5 && items.length) return; items.push({ min, icon, t, sub, href }); used += min; };
    if (due) add(Math.min(10, 2 + due), '🔁', tr(`مراجعة ${this.nm(due)} سؤالاً حان موعدها`, `Réviser ${due} question(s)`), tr('المراجعة المتباعدة تثبّت ما تعلمته', 'Répétition espacée'), `${this.R}/rev`);
    const last = S2.last && this.topic(S2.last.id), nx = this.next();
    const les = last && this.lv(last.id) < 3 ? last : nx;
    if (les && size !== 'quick') add(size === 'deep' ? 25 : 15, '📘', les.t.split(':')[0], last && les.id === last.id ? tr(`تابع: ${S2.last.step || ''}`, 'Reprendre') : tr('الدرس التالي في مسارك', 'Leçon suivante'), `${this.R}/l.${les.id}`);
    const qd = this.qd, tm = qd && this.todayMission();
    if (tm && !tm.done) add(tm.m.min, '🎯', tm.m.t, tr('مهمة اليوم', 'Mission du jour'), `${this.R}/qm`);
    if (qd) {
      const sk = this.skills(), weak = Object.entries(sk).filter(([, v]) => v !== null).sort((a, b) => a[1] - b[1])[0]?.[0];
      const q = this.Q(), y = qd.myst.find((x) => this.open(x) && !q.myst[x.id]?.at), f = qd.ctf.find((x) => this.open(x) && !q.ctf[x.id]?.at), wn = this.weeklyNow();
      const pick = weak === 'reason' ? [y, f] : [f, y];
      if (size === 'deep' && wn && !wn.done) add(wn.w.min, '🗓', wn.w.t, tr('تحدي الأسبوع', 'Défi hebdo'), `${this.R}/qw`);
      pick.filter(Boolean).forEach((x) => add(x === y ? 5 : 10, x === y ? '🔎' : '🚩', x.t, x === y ? tr('لغز تحقيق (استدلال)', 'Énigme') : tr('تحدي CTF (تطبيق)', 'CTF'), `${this.R}/${x === y ? 'qy' : 'qf'}.${x.id}`));
    }
    if (!items.length && les) add(15, '📘', les.t.split(':')[0], tr('ابدأ من هنا', 'Commencer ici'), `${this.R}/l.${les.id}`);
    return { items, used };
  },
  coachHtml() {
    const sz = this.load().coach || 'normal';
    return `<section class="sr-card rise cy-coach"><h2>🧭 ${tr('جلسة اليوم', 'Séance du jour')}</h2>
      <div class="chip-row" role="tablist">${Object.entries(this.SIZES).map(([k, v]) => `<button type="button" class="chip sm ${k === sz ? 'on' : ''}" data-size="${k}" aria-pressed="${k === sz}">${tr(v[1], v[2])} — ${this.nm(v[0])} ${tr('د', 'min')}</button>`).join('')}</div>
      <div id="cyPlan"></div><div class="cy-tools"><button type="button" class="chip sm" data-mentor>🤖 ${tr('اسأل المرشد', 'Demander au mentor')}</button></div></section>`;
  },
  async coachBind(root) {
    const box = root.querySelector('#cyPlan'); if (!box) return;
    const paint = () => {
      const sz = this.load().coach || 'normal', { items, used } = this.coachPlan(sz);
      box.innerHTML = items.length ? `<ol class="cy-plan">${items.map((x) => `<li><a href="${x.href}"><span>${x.icon}</span><div><b>${esc(x.t)}</b><small>${esc(x.sub)} — ~${this.nm(x.min)} ${tr('د', 'min')}</small></div></a></li>`).join('')}</ol><p class="hint">${tr(`المجموع نحو ${this.nm(used)} دقيقة. لا بأس إن لم تكمل: ما أنجزته يُحفظ.`, `Environ ${used} min. Rien n’est perdu si vous arrêtez.`)}</p>` : `<p class="hint">${tr('أنجزت كل ما هو متاح حالياً. أحسنت!', 'Tout est fait pour l’instant !')}</p>`;
    };
    paint();
    root.querySelector('.cy-coach [data-mentor]').onclick = () => this.mentor({});
    root.querySelector('.cy-coach .chip-row').addEventListener('click', (e) => { const b = e.target.closest('[data-size]'); if (!b) return; this.load().coach = b.dataset.size; this.save(); root.querySelectorAll('.cy-coach [data-size]').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); paint(); });
    try { await this.qEnsure(); if (root.isConnected) paint(); } catch (e) {}
  },
});
/* ================= 📝 الدفتر التقني · 💼 ملف الإنجازات · 🗺 خريطة المهارات · 🔁 المراجعة · 🎓 اختبار المرحلة · 📜 الشهادات ================= */
Object.assign(CYBER, {
  SECRET: /(password|passwd|pwd|api[_-]?key|secret|token|كلمة\s*(ال)?سر|كلمة\s*المرور)\s*[:=]\s*\S{4,}|AKIA[0-9A-Z]{12,}|AIza[0-9A-Za-z_-]{20,}|gh[pousr]_[0-9A-Za-z]{20,}|-----BEGIN [A-Z ]*PRIVATE KEY-----/i,
  tools(root, k, p) {
    if (k === 'nb') return this.notebook(root);
    if (k === 'pf') return this.portfolio(root);
    if (k === 'map') return this.skillMap(root);
    if (k === 'rev') return this.review(root);
    if (k === 'exam') return this.exam(root, +p || 0);
    if (k === 'cert') return this.certs(root);
  },
  menuHtml() {
    const due = this.srsDue().length;
    return `<div class="cy-menu rise">${[['rev', '🔁', tr('المراجعة', 'Révision'), due ? this.nm(due) : ''], ['map', '🗺', tr('خريطة المهارات', 'Compétences'), ''], ['nb', '📝', tr('الدفتر التقني', 'Carnet'), this.nm(this.load().notes.length) || ''], ['pf', '💼', tr('ملف الإنجازات', 'Portfolio'), ''], ['cert', '📜', tr('الشهادات المهنية', 'Certifications'), '']]
      .map(([r, i, t, b]) => `<a href="${this.R}/${r}"><span>${i}</span><b>${t}</b>${b && b !== '٠' ? `<em class="num">${b}</em>` : ''}</a>`).join('')}</div>`;
  },

  /* ---------- 📝 الدفتر التقني ---------- */
  noteEdit(n, after, pre) {
    const S2 = this.load(), isNew = !n; n = n || { id: 'n' + Date.now().toString(36), t: '', body: '', tags: [], at: Date.now(), ...(pre || {}) };
    UI.modal({ title: `📝 ${isNew ? tr('ملاحظة جديدة', 'Nouvelle note') : tr('تعديل الملاحظة', 'Modifier')}`, className: 'sr-askm',
      body: `<label class="cy-lbl">${tr('العنوان', 'Titre')}<input class="input" id="nbT" dir="auto" maxlength="120" value="${esc(n.t)}"></label>
        <label class="cy-lbl">${tr('الملاحظة (يدعم Markdown والأوامر بين `علامات`)', 'Note (Markdown)')}<textarea class="input" id="nbB" dir="auto" rows="8" maxlength="20000">${esc(n.body)}</textarea></label>
        <label class="cy-lbl">${tr('وسوم مفصولة بفاصلة', 'Tags (virgules)')}<input class="input" id="nbG" dir="auto" maxlength="200" value="${esc((n.tags || []).join('، '))}"></label>
        <p class="hint">🔒 ${tr('لا تحفظ هنا كلمات مرور أو مفاتيح أو بيانات حقيقية لأي جهة: الدفتر غير مشفّر ويدخل في النسخة الاحتياطية.', 'Ne stockez ni mots de passe ni clés : carnet non chiffré.')}</p><p class="cy-warn" id="nbW" hidden></p>`,
      actions: [...(isNew ? [] : [{ label: tr('حذف', 'Supprimer'), cls: 'btn-ghost', onClick: (close) => { UI.confirm({ title: tr('حذف الملاحظة؟', 'Supprimer ?'), body: esc(n.t), okLabel: tr('حذف', 'Supprimer'), danger: true }).then((ok) => { if (!ok) return; S2.notes = S2.notes.filter((x) => x.id !== n.id); this.save(); close(); after && after(); }); return false; } }]),
        { label: tr('حفظ', 'Enregistrer'), cls: 'btn-primary', onClick: () => {
          const t = $('#nbT').value.trim(), body = $('#nbB').value.trim(), tags = $('#nbG').value.split(/[,،]/).map((x) => x.trim()).filter(Boolean).slice(0, 10), w = $('#nbW');
          if (!t && !body) { w.hidden = false; w.textContent = tr('اكتب عنواناً أو نصاً.', 'Écrivez quelque chose.'); return false; }
          if (this.SECRET.test(t + '\n' + body)) { w.hidden = false; w.textContent = tr('⚠️ يبدو أن النص يحوي كلمة سر أو مفتاحاً أو رمزاً سرياً. احذفه أو استبدله بـ ***، ثم احفظ.', '⚠️ Le texte semble contenir un secret. Remplacez-le par *** puis enregistrez.'); return false; }
          Object.assign(n, { t: t || body.split('\n')[0].slice(0, 60), body, tags, up: Date.now() });
          if (isNew) S2.notes.unshift(n); this.save(); UI.toast(tr('حُفظت ✓', 'Enregistrée ✓')); after && after();
        } }] });
  },
  notebook(root) {
    const S2 = this.load();
    root.innerHTML = `${pageHead('📝 ' + tr('الدفتر التقني', 'Carnet technique'), tr('أوامرك، ملاحظاتك، ودروسك المستفادة — على جهازك', 'Vos commandes et notes — sur votre appareil'), this.R)}
      <section class="sr-card rise"><div class="cy-inrow"><input class="input" id="nbQ" type="search" dir="auto" placeholder="${tr('ابحث في العناوين والنصوص والوسوم…', 'Rechercher…')}"><button type="button" class="btn btn-primary" data-new>＋ ${tr('ملاحظة', 'Note')}</button></div>
        <div class="row-btns"><button type="button" class="btn btn-ghost btn-sm" data-exp ${S2.notes.length ? '' : 'disabled'}>⬇ ${tr('تصدير Markdown', 'Exporter Markdown')}</button></div></section>
      <div id="nbL"></div>`;
    const list = () => {
      const xb = root.querySelector('[data-exp]'); if (xb) xb.disabled = !S2.notes.length;
      const q = ($('#nbQ')?.value || '').trim().toLowerCase(), N = S2.notes.filter((n) => !q || (n.t + ' ' + n.body + ' ' + (n.tags || []).join(' ')).toLowerCase().includes(q));
      $('#nbL').innerHTML = N.length ? N.map((n) => `<section class="sr-card rise cy-note" data-id="${n.id}"><h2>${esc(n.t)}</h2>${n.tags?.length ? `<div class="sr-meta">${n.tags.map((g) => `<span>#${esc(g)}</span>`).join('')}</div>` : ''}<div class="md">${MD.render(n.body.slice(0, 600))}${n.body.length > 600 ? '…' : ''}</div><small class="muted">${esc(fmtD(n.up || n.at, { day: 'numeric', month: 'short', year: 'numeric' }))}</small></section>`).join('')
        : emptyState('notebook', 'ai', q ? tr('لا نتائج', 'Aucun résultat') : tr('الدفتر فارغ', 'Carnet vide'), q ? tr('جرّب كلمة أخرى.', 'Essayez un autre mot.') : tr('دوّن الأوامر التي تعلمتها ورسائل الأخطاء التي فهمتها: دفترك مرجعك الشخصي.', 'Notez commandes et erreurs comprises.'));
    };
    list();
    $('#nbQ').addEventListener('input', list);
    root.onclick = (e) => {
      if (e.target.closest('[data-new]')) return this.noteEdit(null, list);
      if (e.target.closest('[data-exp]')) { const md = `# ${tr('الدفتر التقني — ارتقِ', 'Carnet technique')}\n\n` + S2.notes.map((n) => `## ${n.t}\n${n.tags?.length ? n.tags.map((g) => '#' + g.replace(/\s+/g, '_')).join(' ') + '\n' : ''}\n${n.body}\n`).join('\n---\n\n'); downloadBlob(new Blob([md], { type: 'text/markdown;charset=utf-8' }), `notebook-${dayKey()}.md`); return; }
      const c = e.target.closest('.cy-note'); if (c) this.noteEdit(S2.notes.find((n) => n.id === c.dataset.id), list);
    };
  },

  /* ---------- 💼 ملف الإنجازات ---------- */
  pfData() {
    const S2 = this.load(), q = this.Q(), qd = this.qd;
    const proven = this.ready().filter((t) => this.lv(t.id) === 3).map((t) => ({ t: t.t, at: (S2.prog[t.id].quiz || [])[0]?.at || 0, best: this.best(t.id) }));
    const labs = this.ready().filter((t) => this.lv(t.id) >= 2).length;
    const flags = qd ? qd.ctf.filter((c) => q.ctf[c.id]?.at).map((c) => ({ t: c.t, at: q.ctf[c.id].at, hints: q.ctf[c.id].hints })) : [];
    const weekly = qd ? Object.values(q.weekly).map((id) => qd.weekly.find((w) => w.id === id)?.t).filter(Boolean) : [];
    const projs = this.ready().filter((t) => S2.prog[t.id]?.proj?.done).map((t) => ({ t: t.t, note: S2.prog[t.id].proj.note }));
    const exams = Object.entries(S2.exams || {}).filter(([, e]) => e.pass).map(([n, e]) => ({ n: +n, best: e.best, at: e.at }));
    return { proven, labs, flags, weekly, projs, exams, xp: q.xp, rank: qd ? this.rank(q.xp).cur : null };
  },
  async portfolio(root) {
    try { await this.qEnsure(); } catch (e) {}
    if (!$('#cyRoot')) return;
    const d = this.pfData(), sk = this.skills(), dt = (x) => esc(fmtD(x, { day: 'numeric', month: 'short', year: 'numeric' }));
    root.innerHTML = `${pageHead('💼 ' + tr('ملف الإنجازات', 'Portfolio'), tr('ما أثبتّه فعلاً، مفصولاً عمّا صرّحت به', 'Ce qui est prouvé, séparé du déclaratif'), this.R)}
      <section class="sr-card rise"><h2>✅ ${tr('تحقق منه التطبيق آلياً', 'Vérifié automatiquement')}</h2>
        <div class="sr-meta"><span>🏅 ${this.nm(d.proven.length)} ${tr('مهارة مثبتة', 'compétences')}</span><span>🧪 ${this.nm(d.labs)} ${tr('مختبر', 'labos')}</span><span>🏴 ${this.nm(d.flags.length)} CTF</span>${d.rank ? `<span>🎖 ${tr(d.rank[1], d.rank[2])} — ${this.nm(d.xp)} XP</span>` : ''}</div>
        ${d.exams.map((e) => `<p>🎓 ${tr(`اجتاز اختبار المرحلة ${this.nm(e.n)} بنتيجة ${this.nm(e.best)}٪`, `Examen étape ${e.n} réussi (${e.best} %)`)} — ${dt(e.at)}</p>`).join('')}
        ${d.proven.length ? `<ul class="cy-rules">${d.proven.map((x) => `<li>${esc(x.t)} — ${this.nm(x.best)}٪${x.at ? ' — ' + dt(x.at) : ''}</li>`).join('')}</ul>` : `<p class="hint">${tr('لا مهارات مثبتة بعد: أتمّ المختبر والتمارين المستقلة و٨٠٪ في تقييم أي درس.', 'Aucune compétence prouvée pour l’instant.')}</p>`}
        ${d.flags.length ? `<h3 class="sr-h3">🏴 CTF</h3><ul class="cy-rules">${d.flags.map((f) => `<li>${esc(f.t)}${f.hints ? '' : ' — ' + tr('بلا تلميحات', 'sans indice')}</li>`).join('')}</ul>` : ''}
        ${d.weekly.length ? `<h3 class="sr-h3">🏆 ${tr('تحديات أسبوعية', 'Défis hebdo')}</h3><ul class="cy-rules">${d.weekly.map((w) => `<li>${esc(w)}</li>`).join('')}</ul>` : ''}</section>
      <section class="sr-card rise"><h2>📊 ${tr('توزيع المهارات (آخر تقييم لكل درس)', 'Répartition des compétences')}</h2>${this.skillBars(sk)}</section>
      <section class="sr-card rise"><h2>🧩 ${tr('مشاريع موجَّهة — بإقرارك', 'Projets guidés — déclarés')}</h2>${d.projs.length ? d.projs.map((x) => `<div class="cy-card"><b>${esc(x.t)}</b>${x.note ? `<small>${esc(x.note.slice(0, 300))}</small>` : ''}</div>`).join('') : `<p class="hint">${tr('سجّل مشاريع الدروس التي تنجزها على جهازك من خطوة «مشروع» في كل درس.', 'Enregistrez vos projets depuis chaque leçon.')}</p>`}
        <p class="hint">${tr('هذه لا يتحقق منها التطبيق؛ اعرض على من يقيّمك المخرجات نفسها (لقطات، تقارير).', 'Non vérifiés : montrez vos livrables.')}</p></section>
      <div class="row-btns"><button type="button" class="btn btn-primary" data-pfx>⬇ ${tr('تصدير الملف (Markdown)', 'Exporter (Markdown)')}</button></div>`;
    root.querySelector('[data-pfx]').onclick = () => {
      const L = [`# ${tr('ملف الإنجازات — أكاديمية الأمن السيبراني (ارتقِ)', 'Portfolio cybersécurité')}`, '', `${tr('تاريخ التصدير', 'Exporté le')}: ${dayKey()}`, '', `## ${tr('تحقق منه التطبيق آلياً', 'Vérifié')}`, `- ${tr('مهارات مثبتة', 'Compétences')}: ${d.proven.length}`, `- ${tr('مختبرات', 'Labos')}: ${d.labs}`, `- CTF: ${d.flags.length}`, d.rank ? `- ${tr('الرتبة', 'Rang')}: ${tr(d.rank[1], d.rank[2])} (${d.xp} XP)` : '',
        ...d.exams.map((e) => `- ${tr('اختبار المرحلة', 'Examen étape')} ${e.n}: ${e.best}%`), ...d.proven.map((x) => `- ✅ ${x.t} (${x.best}%)`), ...d.flags.map((f) => `- 🏴 ${f.t}`), ...d.weekly.map((w) => `- 🏆 ${w}`), '', `## ${tr('مشاريع موجَّهة (بإقرار المتعلم، غير متحقق منها آلياً)', 'Projets déclarés')}`, ...d.projs.map((x) => `- ${x.t}${x.note ? ': ' + x.note.replace(/\n/g, ' ') : ''}`), '', `> ${tr('ملاحظة: التحقق الآلي يجري داخل محاكاة تعليمية على جهاز المتعلم.', 'Vérification faite en simulation pédagogique.')}`].filter((x) => x !== '');
      downloadBlob(new Blob([L.join('\n') + '\n'], { type: 'text/markdown;charset=utf-8' }), `portfolio-${dayKey()}.md`);
    };
  },
  skillBars(sk) {
    return Object.entries(sk).map(([k, v]) => `<div class="cy-bar"><span>${tr(...this.SKN[k])}</span><div><i style="width:${v ?? 0}%"></i></div><b class="num">${v === null ? '—' : this.nm(v) + '٪'}</b></div>`).join('') + `<p class="hint">${tr('نظري = الفهم · عملي = تنفيذ الأوامر · استدلال = تحليل المواقف. يُحسب من أسئلة التقييم الموسومة.', 'Calculé depuis les évaluations.')}</p>`;
  },

  /* ---------- 🗺 خريطة المهارات ---------- */
  skillMap(root) {
    const D = this.data, S2 = this.load(), sk = this.skills();
    root.innerHTML = `${pageHead('🗺 ' + tr('خريطة المهارات', 'Carte des compétences'), tr('أين أنت في المنهج كله', 'Où vous en êtes'), this.R)}
      <section class="sr-card rise"><h2>📊 ${tr('جوانب المهارة', 'Dimensions')}</h2>${this.skillBars(sk)}</section>
      <section class="sr-card rise"><h2>🧭 ${tr('المراحل', 'Étapes')}</h2><div class="cy-legend"><span>🏅 ${tr('مثبتة', 'prouvée')}</span><span>🛠 ${tr('طُبّقت', 'pratiquée')}</span><span>📖 ${tr('اطّلعت', 'vue')}</span><span>○ ${tr('جاهزة', 'prête')}</span><span>· ${tr('قيد الإعداد', 'à venir')}</span></div>
        ${D.stages.map((s) => { const r = s.topics.filter((t) => t.st === 'ready'), pr = r.filter((t) => this.lv(t.id) === 3).length, ex = (S2.exams || {})[s.n];
          return `<div class="cy-mrow"><div class="cy-mh"><b>${this.nm(s.n)}. ${esc(s.t)}</b><small>${r.length ? `${this.nm(pr)}/${this.nm(r.length)} ${tr('مثبتة', 'prouvées')}` : tr('قيد الإعداد', 'à venir')}${ex?.pass ? ' — 🎓' : ''}</small></div>
            <div class="cy-cells">${s.topics.map((t) => { const l = t.st === 'ready' ? this.lv(t.id) : -1, ic2 = l < 0 ? '·' : ['○', '📖', '🛠', '🏅'][l]; return t.st === 'ready' && !this.locked(t.id).length ? `<a class="c${l}" href="${this.R}/l.${t.id}" title="${esc(t.t)}">${ic2}</a>` : `<span class="c${l}" title="${esc(t.t)}">${ic2}</span>`; }).join('')}</div>
            ${r.length && r.every((t) => this.lv(t.id) >= 2) ? `<a class="chip sm" href="${this.R}/exam.${s.n}">🎓 ${ex?.pass ? tr('أعد اختبار المرحلة', 'Refaire l’examen') : tr('اختبار المرحلة', 'Examen de l’étape')}</a>` : ''}</div>`; }).join('')}</section>
      <p class="hint sr-note">${tr('اختبار المرحلة يُفتح حين تطبّق كل دروسها الجاهزة في المختبر، ويخلط أسئلة من كل الدروس.', 'L’examen s’ouvre quand tous les labos de l’étape sont faits.')}</p>`;
  },

  /* ---------- 🔁 المراجعة المتباعدة ---------- */
  IV: [1, 3, 7, 16, 35],
  srsDue() { const today = dayKey(), s = this.load().srs || {}; return Object.entries(s).filter(([k, it]) => it.due <= today && this.topic(k.split(':')[0])).map(([k]) => k); },
  async review(root) {
    const keys = this.shuf(this.srsDue()).slice(0, 15);
    root.innerHTML = `${pageHead('🔁 ' + tr('المراجعة المتباعدة', 'Révision espacée'), tr('أسئلة من تقييماتك السابقة حان موعدها', 'Questions arrivées à échéance'), this.R)}<div id="rvB"><div class="en-loading"><span class="spin"></span></div></div>`;
    if (!keys.length) { const s = Object.values(this.load().srs || {}), nx = s.map((x) => x.due).sort()[0]; $('#rvB').innerHTML = emptyState('check', 'ai', tr('لا مراجعة اليوم', 'Rien à réviser'), nx ? tr(`أقرب موعد: ${nx}. التكرار المتباعد يعمل حين لا تراجع كل يوم كل شيء.`, `Prochaine échéance : ${nx}.`) : tr('بعد أول تقييم درس، ستظهر أسئلته هنا في مواعيد متباعدة لتثبيتها.', 'Après une évaluation, ses questions reviendront ici.')); return; }
    const items = []; for (const k of keys) { const [id, qk] = k.split(':'); let L; try { L = await this.lesson(id); } catch (e) { continue; } const q = L?.quiz[+qk.slice(1)]; if (q) items.push({ k, id, q, t: L.t }); }
    if (!$('#rvB')) return;
    let i = 0, good = 0;
    const draw = () => {
      if (i >= items.length) { $('#rvB').innerHTML = `<section class="sr-card rise"><h2>✅ ${tr('انتهت مراجعة اليوم', 'Révision terminée')}</h2><p>${tr(`${this.nm(good)} من ${this.nm(items.length)} صحيحة. الأسئلة الصحيحة تعود بعد مدة أطول، والخاطئة غداً.`, `${good}/${items.length} correctes.`)}</p><a class="btn btn-gold" href="${this.R}">${tr('إلى الأكاديمية', 'Retour')}</a></section>`; return; }
      const it = items[i], ord = this.shuf(it.q.o.map((_, x) => x));
      $('#rvB').innerHTML = `<div class="sr-bar"><i style="width:${Math.round(100 * i / items.length)}%"></i></div><section class="sr-card rise sr-q"><small class="muted">${esc(it.t.split(':')[0])} — ${this.nm(i + 1)}/${this.nm(items.length)}</small><p class="sr-qq">${esc(it.q.q)}</p><div class="sr-opts">${ord.map((x) => `<button type="button" class="sr-opt" data-o="${x}">${esc(it.q.o[x])}</button>`).join('')}</div><div class="sr-fb" hidden></div></section>`;
      $('#rvB .sr-opts').onclick = (e) => {
        const o = e.target.closest('.sr-opt'); if (!o || o.disabled) return; const ok = +o.dataset.o === it.q.a, S2 = this.load(), s = S2.srs[it.k], nd = new Date();
        o.classList.add(ok ? 'right' : 'wrong'); if (!ok) $(`#rvB .sr-opt[data-o="${it.q.a}"]`).classList.add('right'); $$('#rvB .sr-opt').forEach((b) => b.disabled = true);
        if (ok) { good++; s.b = Math.min(this.IV.length - 1, (s.b || 0) + 1); s.n = (s.n || 0) + 1; } else { s.b = 0; s.bad = (s.bad || 0) + 1; }
        nd.setDate(nd.getDate() + (ok ? this.IV[s.b] : 1)); s.due = dayKey(nd); this.save();
        const fb = $('#rvB .sr-fb'); fb.hidden = false; fb.innerHTML = `<b>${ok ? tr('صحيح ✓', 'Correct ✓') : tr('ليس بعد ✗', 'Pas encore ✗')}</b>${it.q.why ? `<p>${esc(it.q.why)}</p>` : ''}<p class="muted sm">${tr('يعود بعد', 'Revient dans')} ${this.nm(ok ? this.IV[s.b] : 1)} ${tr('يوم', 'j')}</p><button type="button" class="btn btn-primary btn-sm" data-nx>${tr('التالي', 'Suivant')}</button>`;
        fb.querySelector('[data-nx]').onclick = () => { i++; draw(); };
      };
    };
    draw();
  },

  /* ---------- 🎓 اختبار المرحلة (أسئلة مختلطة من كل الدروس) ---------- */
  async exam(root, n) {
    const s = this.data.stages[n]; if (!s) return this.home(root);
    const r = s.topics.filter((t) => t.st === 'ready');
    if (!r.length || !r.every((t) => this.lv(t.id) >= 2)) { location.hash = `${this.R}/map`; return; }
    root.innerHTML = `${pageHead(`🎓 ${tr('اختبار المرحلة', 'Examen de l’étape')} ${this.nm(n)}`, esc(s.t), `${this.R}/map`)}<div id="exB"><div class="en-loading"><span class="spin"></span></div></div>`;
    const pool = []; for (const t of r) { let L; try { L = await this.lesson(t.id); } catch (e) { continue; } (L?.quiz || []).forEach((q) => pool.push({ ...q, from: L.t })); (L?.indep || []).filter((q) => q.k !== 'input').forEach((q) => pool.push({ ...q, skill: 'reason', from: L.t })); }
    if (!$('#exB')) return;
    const N = Math.min(15, pool.length), qs = this.shuf(pool).slice(0, N), ans = {};
    $('#exB').innerHTML = `<section class="sr-card rise"><p>${tr(`${this.nm(N)} سؤالاً مختلطاً من دروس المرحلة. النجاح من ٧٥٪. لا تظهر الإجابات إلا في النهاية.`, `${N} questions mélangées. Réussite : 75 %.`)}</p></section>
      ${qs.map((q, i) => `<section class="sr-card sr-q cy-xq" data-i="${i}"><small class="muted">${this.nm(i + 1)}. ${esc(q.from.split(':')[0])}</small><p class="sr-qq">${esc(q.q)}</p><div class="sr-opts">${this.shuf(q.o.map((_, x) => x)).map((x) => `<button type="button" class="sr-opt" data-o="${x}">${esc(q.o[x])}</button>`).join('')}</div></section>`).join('')}
      <div class="row-btns"><button type="button" class="btn btn-primary" data-sub disabled>${tr('سلّم الإجابات', 'Valider')}</button></div><div id="exR"></div>`;
    const sub = $('#exB [data-sub]');
    $('#exB').addEventListener('click', (e) => {
      const o = e.target.closest('.sr-opt'); if (o && !sub.dataset.done) { const box = o.closest('.cy-xq'); $$('.sr-opt', box).forEach((b) => b.classList.toggle('sel', b === o)); ans[+box.dataset.i] = +o.dataset.o; sub.disabled = Object.keys(ans).length < N; return; }
      if (e.target.closest('[data-sub]') && !sub.dataset.done) {
        sub.dataset.done = 1; sub.disabled = true; let ok = 0;
        qs.forEach((q, i) => { const box = $(`#exB .cy-xq[data-i="${i}"]`), good = ans[i] === q.a; if (good) ok++; $$('.sr-opt', box).forEach((b) => { b.disabled = true; const x = +b.dataset.o; if (x === q.a) b.classList.add('right'); else if (x === ans[i]) b.classList.add('wrong'); }); if (q.why) box.insertAdjacentHTML('beforeend', `<p class="muted sm">${esc(q.why)}</p>`); });
        const p = Math.round(100 * ok / N), S2 = this.load(); S2.exams = S2.exams || {}; const ex = S2.exams[n] = S2.exams[n] || { best: 0, tries: 0 };
        ex.tries++; ex.best = Math.max(ex.best, p); if (p >= 75) { ex.pass = ex.pass || Date.now(); ex.at = ex.at || Date.now(); } this.save();
        $('#exR').innerHTML = `<section class="sr-card rise"><h2>${p >= 75 ? '🎓 ' + tr('اجتزت المرحلة', 'Étape validée') : '📈 ' + tr('ليس بعد', 'Pas encore')}</h2><p class="num" style="font-size:28px;font-weight:800">${this.nm(p)}٪</p><p>${p >= 75 ? tr('أُضيف إلى ملف إنجازاتك.', 'Ajouté au portfolio.') : tr('راجع الدروس التي أخطأت في أسئلتها ثم أعد المحاولة؛ الأسئلة تتغير كل مرة.', 'Révisez puis réessayez ; les questions changent.')}</p><div class="row-btns"><button type="button" class="btn btn-ghost" data-again>↺ ${tr('محاولة جديدة', 'Nouvel essai')}</button><a class="btn btn-gold" href="${this.R}/map">${tr('خريطة المهارات', 'Carte')}</a></div></section>`;
        if (p >= 75) UI.confetti(1.4);
        $('#exR [data-again]').onclick = () => this.exam(root, n);
        $('#exR').scrollIntoView({ behavior: 'smooth' });
      }
    });
  },

  /* ---------- 📜 الشهادات المهنية (معلومات متحقق منها من المواقع الرسمية في 15 ديسمبر 2026) ---------- */
  certs(root) {
    const C = [
      { n: 'ISC2 Certified in Cybersecurity (CC)', lvl: tr('بداية تامة', 'Débutant total'), url: 'https://www.isc2.org/certifications/cc',
        f: [[tr('الخبرة المطلوبة', 'Expérience'), tr('لا تشترط خبرة عملية', 'Aucune')], [tr('الصيغة', 'Format'), tr('اختبار تكيفي (CAT) منذ 1 أكتوبر 2025: من 100 إلى 125 سؤالاً', 'Adaptatif (CAT) : 100 à 125 items')], [tr('المدة', 'Durée'), tr('ساعتان', '2 heures')], [tr('النجاح', 'Réussite'), '700 / 1000']] },
      { n: 'CompTIA Network+ (N10-009)', lvl: tr('أساسيات الشبكات', 'Réseaux'), url: 'https://www.comptia.org/certifications/network',
        f: [[tr('الأسئلة', 'Questions'), tr('90 كحد أقصى (اختيار من متعدد وأسئلة أداء عملية)', '90 max (QCM + pratiques)')], [tr('المدة', 'Durée'), tr('90 دقيقة', '90 min')], [tr('النجاح', 'Réussite'), tr('720 على مقياس 100–900', '720 / 100–900')], [tr('الخبرة الموصى بها', 'Expérience conseillée'), tr('A+ و9–12 شهراً في دعم الشبكات', 'A+ et 9–12 mois')]] },
      { n: 'CompTIA Security+ (SY0-801 / SY0-701)', lvl: tr('أول شهادة أمنية شاملة', 'Sécurité générale'), url: 'https://www.comptia.org/en/certifications/security/v8/',
        f: [[tr('الإصدار', 'Version'), tr('SY0-801 أُطلق في 17 نوفمبر 2026 (بالإنجليزية). SY0-701 بالإنجليزية يتقاعد في 11 يونيو 2027', 'SY0-801 lancé le 17/11/2026 ; SY0-701 (anglais) retiré le 11/06/2027')], [tr('الأسئلة', 'Questions'), tr('90 كحد أقصى (اختيار من متعدد وأسئلة أداء عملية)', '90 max')], [tr('المدة', 'Durée'), tr('90 دقيقة', '90 min')], [tr('النجاح', 'Réussite'), tr('750 على مقياس 100–900', '750 / 100–900')], [tr('الخبرة الموصى بها', 'Expérience conseillée'), tr('سنتان عمليتان في إدارة الأمن', '2 ans en administration sécurité')]] },
    ];
    root.innerHTML = `${pageHead('📜 ' + tr('الشهادات المهنية', 'Certifications'), tr('معلومات من المواقع الرسمية — تحقّق قبل الحجز', 'Infos officielles — vérifiez avant de réserver'), this.R)}
      <section class="sr-card rise"><p>${tr('الشهادة لا تغني عن المهارة؛ لكنها تساعد في أول وظيفة. ترتيب مقترح لمن يبدأ من الصفر: CC ثم Network+ ثم Security+. الأسعار والتواريخ تتغير، لذلك لا نعرض أسعاراً.', 'Ordre suggéré : CC, Network+, Security+. Prix et dates changent.')}</p></section>
      ${C.map((c) => `<section class="sr-card rise"><h2 dir="ltr" style="text-align:start">${esc(c.n)}</h2><div class="sr-meta"><span>${esc(c.lvl)}</span></div><div class="cy-code">${c.f.map(([a, b]) => `<div><code>${esc(a)}</code><span>${esc(b)}</span></div>`).join('')}</div><a class="cy-ref" href="${c.url}" target="_blank" rel="noopener">🔗 ${tr('الصفحة الرسمية', 'Page officielle')}</a></section>`).join('')}
      <p class="hint sr-note">${tr('آخر تحقق من هذه الصفحات الرسمية: 15 ديسمبر 2026.', 'Dernière vérification : 15 décembre 2026.')}</p>`;
  },
});
Mod.ready('cyber');
