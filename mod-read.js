/* ارتقِ v4.8.0 — وحدة: نادي القارئ
   تُحمَّل فقط عند فتح هذا القسم (انظر Mod في index.html). لا تعدّل هنا مباشرة دون تحديث رقم الإصدار. */
(() => { const s = document.createElement('style'); s.dataset.mod = 'read'; s.textContent = ".rc-enc{padding:10px 14px;border-radius:14px;background:color-mix(in srgb,var(--brand) 8%,var(--surface));font-size:14px;line-height:1.8;margin:0 0 10px}.rc-cover{width:46px;height:62px;flex:none;border-radius:6px 10px 10px 6px;display:grid;place-items:center;font-size:20px;position:relative;color:#fff;background:linear-gradient(160deg,#2E7D68,#17483D);box-shadow:inset 4px 0 0 rgba(0,0,0,.18),0 4px 10px -6px rgba(0,0,0,.4)}.rc-cover em{position:absolute;bottom:3px;inset-inline:0;text-align:center;font-style:normal;font-size:8px;font-weight:800;opacity:.85}.rc-cover.big{width:70px;height:96px;font-size:30px}.c-sharia{background:linear-gradient(160deg,#2E7D68,#17483D)}.c-sira{background:linear-gradient(160deg,#B8860B,#7A5800)}.c-adab{background:linear-gradient(160deg,#9D4EDD,#5A189A)}.c-self{background:linear-gradient(160deg,#16A34A,#166534)}.c-biz{background:linear-gradient(160deg,#0EA5E9,#075985)}.c-sci{background:linear-gradient(160deg,#6366F1,#3730A3)}.c-phil{background:linear-gradient(160deg,#64748B,#334155)}.c-cult{background:linear-gradient(160deg,#F97316,#9A3412)}.c-edu{background:linear-gradient(160deg,#EC4899,#9D174D)}.rc-pbar{display:block;height:6px;border-radius:99px;background:var(--surface-3);overflow:hidden;margin:6px 0 3px}.rc-pbar b{display:block;height:100%;background:linear-gradient(90deg,#2E7D68,#E8C86E);border-radius:inherit}[dir=\"rtl\"] .rc-pbar b{margin-inline-start:0}.rc-cont{margin-bottom:10px}.rc-contm{display:flex;align-items:center;gap:12px;padding:14px;border-radius:18px;background:var(--surface);border:1px solid var(--line);color:var(--text)}.rc-contm div{flex:1;min-width:0;display:flex;flex-direction:column}.rc-contm small{color:var(--brand);font-weight:700;font-size:12px}.rc-contm b{font-size:16px}.rc-contm em{font-style:normal;color:var(--muted);font-size:12.5px}.rc-go{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(160deg,#E8C86E,#B8860B);color:#fff;font-size:17px;flex:none}.rc-empty{text-align:center}.rc-empty>span{font-size:40px;display:block}.rc-today{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:18px;background:var(--surface);border:1px solid var(--line);margin-bottom:10px}.rc-today .sr-ring.sm{width:84px;height:84px}.rc-today .sr-ring b{font-size:19px}.rc-tdi{flex:1;display:flex;flex-direction:column;gap:3px;font-size:12.5px;color:var(--muted)}.rc-tdi b{color:var(--text);font-size:15px}.rc-level{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:18px;margin-bottom:10px;color:var(--text);background:linear-gradient(135deg,color-mix(in srgb,#E8C86E 16%,var(--surface)),var(--surface));border:1px solid color-mix(in srgb,#E8C86E 45%,transparent)}.rc-level>span{font-size:30px}.rc-level div{flex:1;display:flex;flex-direction:column;min-width:0}.rc-level small{color:#7A5800;font-weight:700;font-size:12px}.rc-level em{font-style:normal;font-size:11.5px;color:var(--muted);line-height:1.5}.rc-books{display:flex;flex-direction:column;gap:8px;margin-bottom:12px}.rc-book{display:flex;gap:12px;align-items:center;padding:10px 12px;border-radius:16px;background:var(--surface);border:1px solid var(--line);color:var(--text)}.rc-book div{flex:1;min-width:0;display:flex;flex-direction:column}.rc-book small{color:var(--muted);font-size:12px}.rc-two{display:grid;grid-template-columns:1fr 1fr;gap:8px}.rc-two label{display:flex;flex-direction:column;gap:4px;font-size:12.5px;color:var(--muted)}.rc-flt{margin-bottom:10px}.rc-file{cursor:pointer}.rc-det .rc-dh{display:flex;gap:14px;margin-bottom:12px}.rc-dh div{flex:1;display:flex;flex-direction:column;gap:2px;min-width:0}.rc-dh small{color:var(--muted);font-size:12.5px}.rc-st{font-size:12px;font-weight:700;color:var(--brand)}.rc-sess{margin:12px 0;padding:12px;border-radius:14px;background:var(--surface-2);display:flex;flex-direction:column;gap:8px}.rc-tmr{display:flex;align-items:center;justify-content:space-between;gap:10px}.rc-tmr span{font-size:26px;font-weight:800;color:var(--brand)}.rc-acts{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}.rc-acts select{flex:1 1 140px}.rc-nh{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.rc-cta{width:100%;padding:12px;border-radius:14px;border:1.5px dashed #B8860B;background:color-mix(in srgb,#E8C86E 12%,var(--surface));color:var(--text);font:inherit;font-weight:700;margin-bottom:10px;cursor:pointer}.rc-notes{display:flex;flex-direction:column;gap:8px}.rc-note{padding:10px 12px;border-radius:14px;background:var(--surface);border:1px solid var(--line);border-inline-start:4px solid #2E7D68}.rc-note.k-quote{border-inline-start-color:#B8860B}.rc-note.k-reflect{border-inline-start-color:#9D4EDD}.rc-note.k-vocab{border-inline-start-color:#0EA5E9}.rc-note.k-question{border-inline-start-color:#F97316}.rc-note.k-action{border-inline-start-color:#16A34A}.rc-note.k-summary{border-inline-start-color:#7C3AED}.rc-note.k-connect{border-inline-start-color:#EC4899}.rc-nm{display:flex;flex-wrap:wrap;gap:8px;font-size:11.5px;color:var(--muted);margin-bottom:4px}.rc-nm span{font-weight:700;color:var(--text)}.rc-nm a{color:var(--brand)}.rc-nm em{font-style:normal}.rc-note p{margin:0 0 6px;line-height:1.85;white-space:pre-wrap}.rc-nt{display:flex;gap:6px;align-items:center}.rc-nt small{margin-inline-start:auto;color:var(--muted);font-size:11px}.rc-more{margin-top:10px;font-size:13px}.rc-more summary{cursor:pointer;font-weight:700}.rc-mk{display:block;padding:6px 0;color:var(--brand)}.rc-hlq{margin:6px 0;color:var(--muted)}.rc-reader{--rfs:19px;--rlh:1.95;display:flex;flex-direction:column;height:calc(100dvh - var(--top-h) - var(--nav-h) - 18px - env(safe-area-inset-bottom));min-height:420px;border-radius:16px;overflow:hidden;border:1px solid var(--line);position:relative}@media (min-width:900px){.rc-reader{height:calc(100dvh - var(--top-h) - 32px)}}.rc-th-paper{background:#FBF7EC;color:#2B2618}.rc-th-sepia{background:#F1E4C8;color:#3B2F1E}.rc-th-night{background:#15171C;color:#D7D3C8}.rc-th-white{background:#fff;color:#1a1a1a}.rc-rtop{display:flex;align-items:center;gap:4px;padding:6px 8px;border-bottom:1px solid rgba(128,128,128,.2)}.rc-rtop .icon-btn{color:inherit;width:36px;height:38px;flex:none}.rc-rt{flex:1;min-width:0;display:flex;flex-direction:column}.rc-rt b{font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rc-rt small{font-size:11.5px;opacity:.7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rc-pg{height:3px;background:rgba(128,128,128,.2)}.rc-pg i{display:block;height:100%;background:#B8860B;width:0;transition:width .3s}.rc-page{flex:1;overflow-y:auto;padding:18px 20px 40px;font-size:var(--rfs);line-height:var(--rlh);overscroll-behavior:contain;-webkit-user-select:text;user-select:text}.rc-ff-amiri .rc-page{font-family:Amiri,'Traditional Arabic',serif}.rc-ff-sans .rc-page{font-family:inherit}.rc-page p{margin:0 0 .8em;text-align:justify}.rc-page img{max-width:100%;height:auto;display:block;margin:10px auto;border-radius:6px}.rc-page h1,.rc-page h2,.rc-page h3{line-height:1.5;margin:.6em 0 .4em}.rc-page mark.rc-hl{background:rgba(232,200,110,.55);color:inherit;border-radius:3px}.rc-page mark.rc-find{background:#FDE047;color:#111}.rc-th-night .rc-page mark.rc-hl{background:rgba(184,134,11,.55)}.rc-cv{display:block;margin:0 auto;max-width:100%;box-shadow:0 2px 10px rgba(0,0,0,.15);background:#fff}.rc-th-night .rc-cv{filter:invert(.9) hue-rotate(180deg)}.rc-ptext{margin-top:12px;font-size:calc(var(--rfs) * .85)}.rc-ptext summary{cursor:pointer;font-size:13px;opacity:.8}.rc-ptext div{margin-top:8px;white-space:normal}.rc-rnav{display:flex;align-items:center;justify-content:space-between;padding:6px 10px;border-top:1px solid rgba(128,128,128,.2)}.rc-rnav .btn{color:inherit}.rc-rnav span{font-size:12.5px;opacity:.75}.rc-sel{position:absolute;inset-inline:8px;bottom:58px;display:flex;gap:4px;justify-content:center;flex-wrap:wrap;padding:6px;border-radius:14px;background:var(--surface);border:1px solid var(--line-2);box-shadow:0 10px 24px -10px rgba(0,0,0,.35);z-index:5}.rc-sel button{padding:7px 10px;border-radius:10px;font:inherit;font-size:13px;background:var(--surface-2);color:var(--text);border:none;cursor:pointer}.rc-sel:not([hidden])~.rc-ai{display:none}.rc-sres{max-height:50vh;overflow-y:auto;display:flex;flex-direction:column;gap:6px;margin-top:8px}.rc-sr{text-align:start;padding:8px 10px;border-radius:10px;background:var(--surface-2);border:none;font:inherit;font-size:13.5px;line-height:1.7;color:var(--text);cursor:pointer}.rc-sr small{display:block;color:var(--brand);font-weight:700}.rc-toc .row.on{background:color-mix(in srgb,var(--brand) 10%,transparent)}.rc-toc{max-height:45vh;overflow-y:auto}.rc-ctx{font-size:12.5px;margin-bottom:8px}.rc-ctx summary{cursor:pointer;color:var(--brand)}.rc-ctx p{color:var(--muted);line-height:1.7}.rc-keep{margin-top:8px}.rc-cue{font-size:17px;font-weight:700;line-height:1.9;margin:8px 0 12px}.rc-ans{padding:12px;border-radius:14px;background:var(--surface-2);margin-top:8px}.rc-ans p{white-space:pre-wrap;line-height:1.9}.rc-chs{display:flex;flex-direction:column;gap:8px}.rc-ch{display:flex;align-items:center;gap:10px;padding:12px;border-radius:16px;background:var(--surface);border:1px solid var(--line)}.rc-ch>span{font-size:24px}.rc-ch div{flex:1;min-width:0;display:flex;flex-direction:column}.rc-ch small{color:var(--muted);font-size:12px}.rc-ch.on{border-color:color-mix(in srgb,var(--brand) 45%,transparent);background:color-mix(in srgb,var(--brand) 5%,var(--surface))}.rc-ch .chip[aria-pressed=\"true\"]{background:var(--brand);color:#fff}.rc-journey{display:flex;align-items:center;overflow-x:auto;gap:0;padding:12px 4px;scrollbar-width:none}.rc-journey::-webkit-scrollbar{display:none}.rc-journey div{flex:none;display:flex;flex-direction:column;align-items:center;gap:3px;width:64px;opacity:.45}.rc-journey div span{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;font-size:19px;background:var(--surface-2)}.rc-journey div small{font-size:10px;text-align:center;line-height:1.3}.rc-journey div.ok{opacity:.85}.rc-journey div.cur{opacity:1}.rc-journey div.cur span{background:#FDF3D7;box-shadow:0 0 0 3px #E8C86E}.rc-journey i{flex:none;width:14px;height:2px;background:var(--line-2);margin-bottom:18px}.rc-week{display:flex;align-items:flex-end;gap:6px;height:150px}.rc-week div{flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:2px}.rc-week i{width:70%;min-height:3px;border-radius:6px 6px 2px 2px;background:linear-gradient(#2E7D68,#E8C86E)}.rc-week small{font-size:10.5px}.rc-week em{font-style:normal;font-size:10px;color:var(--muted)}.rc-badges{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}@media (min-width:700px){.rc-badges{grid-template-columns:repeat(5,1fr)}}.rc-badges div{padding:10px 6px;border-radius:14px;background:var(--surface);border:1px solid var(--line);text-align:center;display:flex;flex-direction:column;gap:2px;opacity:.45;filter:grayscale(1)}.rc-badges div.on{opacity:1;filter:none;border-color:color-mix(in srgb,#E8C86E 55%,transparent)}.rc-badges span{font-size:24px}.rc-badges b{font-size:12.5px}.rc-badges small{font-size:10.5px;color:var(--muted);line-height:1.4}.rc-tl{display:flex;flex-direction:column;gap:6px;border-inline-start:2px solid var(--line-2);padding-inline-start:12px;margin-inline-start:6px}.rc-tl a{display:flex;flex-direction:column;color:var(--text);position:relative}.rc-tl a::before{content:\"\";position:absolute;inset-inline-start:-19px;top:6px;width:10px;height:10px;border-radius:50%;background:#2E7D68}.rc-tl em{font-style:normal;font-size:11.5px;color:#B8860B}.rc-tl small{font-size:12px;color:var(--muted)}[data-theme=\"dark\"] .rc-level small{color:#E2C46A}"; document.head.appendChild(s); })();
Object.assign(RC, {
  L: (s) => (lang() === 'ar' ? s : (RC.FRM[s] || s)),
  FRM: {"العلوم الشرعية": "Sciences islamiques", "السيرة النبوية والتاريخ": "Sîra et histoire", "اللغة العربية والأدب": "Langue arabe et littérature", "تطوير الذات": "Développement personnel", "المال والأعمال والاقتصاد": "Finance, business, économie", "العلوم والتكنولوجيا": "Sciences et technologie", "الفكر والفلسفة": "Pensée et philosophie", "الثقافة العامة": "Culture générale", "التربية وعلم النفس": "Éducation et psychologie", "فكرة مهمة": "Idée clé", "تأمّل شخصي": "Réflexion", "اقتباس": "Citation", "مفردة جديدة": "Nouveau mot", "سؤال": "Question", "درس مستفاد": "Leçon", "تطبيق عملي": "Action", "ملخّص": "Résumé", "ربط بين كتابين": "Lien entre deux livres", "أقرؤه الآن": "En cours", "أريد قراءته": "À lire", "أتممته": "Terminé", "متوقف مؤقتاً": "En pause", "اقرأ 10 صفحات اليوم": "Lire 10 pages aujourd’hui", "يتجدد يومياً": "Se renouvelle chaque jour", "كتاب في الشهر": "Un livre par mois", "أتمم كتاباً هذا الشهر": "Terminer un livre ce mois-ci", "7 أيام من القراءة": "7 jours de lecture", "اقرأ 7 أيام خلال 10 أيام — لا بأس بأيام راحة": "7 jours de lecture en 10 jours", "اكتشف فكرة جديدة": "Découvrir une idée", "سجّل فكرة جديدة اليوم": "Notez une nouvelle idée aujourd’hui", "اختبر فهمك للفصل": "Tester sa compréhension", "أجب عن أسئلة من ملاحظاتك": "Répondez à partir de vos notes", "اشرح الفكرة بأسلوبك": "Expliquer avec ses mots", "اكتب شرحاً لفكرة بكلماتك": "Expliquez une idée avec vos mots", "تذكّر ما قرأته سابقاً": "Se souvenir de ses lectures", "استرجع 5 أفكار في المراجعة": "Retrouvez 5 idées en révision", "اربط بين كتابين": "Relier deux livres", "اكتب علاقة بين فكرتين من كتابين": "Reliez deux idées de deux livres", "أول كتاب": "Premier livre", "أتممت أول كتاب": "Premier livre terminé", "أول فكرة": "Première idée", "سجّلت أول ملاحظة": "Première note", "جامع الفوائد": "Collectionneur", "25 ملاحظة معرفية": "25 notes de savoir", "المتأمّل": "Le penseur", "5 تأمّلات أو شروح بأسلوبك": "5 réflexions personnelles", "الملخِّص": "Le synthétiseur", "كتبت ملخص كتاب أتممته": "Résumé d’un livre terminé", "أسبوع قراءة": "Semaine de lecture", "سلسلة من 7 أيام قراءة (يوم راحة بينها مسموح)": "Série de 7 jours (repos permis)", "شهر قراءة": "Mois de lecture", "30 يوم قراءة في المجموع": "30 jours de lecture au total", "ذاكرة متينة": "Mémoire solide", "تذكّرت 20 فكرة في المراجعة": "20 idées retenues", "المستكشف": "L’explorateur", "قرأت في 4 أصناف مختلفة": "4 catégories différentes", "صاحب التحدي": "Relève le défi", "أنجزت أول تحدٍّ": "Premier défi réussi", "ناسج الأفكار": "Tisseur d’idées", "ربطت بين كتابين": "Deux livres reliés", "ألف صفحة": "Mille pages", "1000 صفحة مقروءة": "1000 pages lues", "عشرة كتب": "Dix livres", "أتممت 10 كتب": "10 livres terminés", "من القراءة إلى العمل": "De la lecture à l’action", "5 تطبيقات عملية": "5 actions concrètes"},
  CATS: [['sharia', 'العلوم الشرعية', '🕌'], ['sira', 'السيرة النبوية والتاريخ', '🏛'], ['adab', 'اللغة العربية والأدب', '✒️'], ['self', 'تطوير الذات', '🌱'], ['biz', 'المال والأعمال والاقتصاد', '💼'], ['sci', 'العلوم والتكنولوجيا', '🔬'], ['phil', 'الفكر والفلسفة', '💭'], ['cult', 'الثقافة العامة', '🌍'], ['edu', 'التربية وعلم النفس', '🧠']],
  NT: { idea: ['فكرة مهمة', '💡'], reflect: ['تأمّل شخصي', '🪞'], quote: ['اقتباس', '❝'], vocab: ['مفردة جديدة', '🔤'], question: ['سؤال', '❓'], lesson: ['درس مستفاد', '🎓'], action: ['تطبيق عملي', '✅'], summary: ['ملخّص', '📝'], connect: ['ربط بين كتابين', '🔗'] },
  SRS_T: ['idea', 'lesson', 'quote', 'vocab', 'summary', 'connect'], INT: [1, 3, 7, 14, 30, 60],
  ST: { reading: ['أقرؤه الآن', '📖'], want: ['أريد قراءته', '🔖'], done: ['أتممته', '✅'], paused: ['متوقف مؤقتاً', '⏸'] },
  LIBS: [['مؤسسة هنداوي', 'كتب عربية مجانية ومرخّصة للتحميل', 'https://www.hindawi.org/books/'], ['المكتبة الشاملة', 'كتب التراث العربي والإسلامي', 'https://shamela.ws/'], ['مشروع غوتنبرغ', 'كتب الملك العام (لغات متعددة)', 'https://www.gutenberg.org/'], ['أرشيف الإنترنت', 'كتب الملك العام', 'https://archive.org/details/texts']],
  /* اقتراحات مختارة (عناوين فقط، بلا ملفات) */
  CATALOG: {
    sharia: [['الأربعون النووية', 'الإمام النووي', 1], ['رياض الصالحين', 'الإمام النووي', 2], ['الفوائد', 'ابن قيم الجوزية', 2]],
    sira: [['الرحيق المختوم', 'صفي الرحمن المباركفوري', 1], ['رجال حول الرسول', 'خالد محمد خالد', 1], ['المقدمة', 'ابن خلدون', 3]],
    adab: [['النظرات', 'مصطفى لطفي المنفلوطي', 1], ['الأيام', 'طه حسين', 2], ['وحي القلم', 'مصطفى صادق الرافعي', 3]],
    self: [['العادات الذرية', 'جيمس كلير', 1], ['العادات السبع للناس الأكثر فعالية', 'ستيفن كوفي', 2], ['الإنسان يبحث عن المعنى', 'فيكتور فرانكل', 2]],
    biz: [['أغنى رجل في بابل', 'جورج كلاسون', 1], ['سيكولوجية المال', 'مورجان هاوسل', 1], ['الأب الغني والأب الفقير', 'روبرت كيوساكي', 1]],
    sci: [['تاريخ موجز للزمن', 'ستيفن هوكينغ', 2], ['كون', 'كارل ساغان', 2]],
    phil: [['شروط النهضة', 'مالك بن نبي', 2], ['الإسلام بين الشرق والغرب', 'علي عزت بيغوفيتش', 3], ['مشكلة الثقافة', 'مالك بن نبي', 2]],
    cult: [['ماذا خسر العالم بانحطاط المسلمين', 'أبو الحسن الندوي', 2], ['رحلة ابن بطوطة', 'ابن بطوطة', 2]],
    edu: [['التفكير السريع والبطيء', 'دانيال كانمان', 3], ['الذكاء العاطفي', 'دانيال جولمان', 2]]
  },
  CH: {
    p10: ['اقرأ 10 صفحات اليوم', '📄', 'يتجدد يومياً'], month: ['كتاب في الشهر', '📅', 'أتمم كتاباً هذا الشهر'], d7: ['7 أيام من القراءة', '🔥', 'اقرأ 7 أيام خلال 10 أيام — لا بأس بأيام راحة'],
    idea: ['اكتشف فكرة جديدة', '💡', 'سجّل فكرة جديدة اليوم'], test: ['اختبر فهمك للفصل', '🧩', 'أجب عن أسئلة من ملاحظاتك'], explain: ['اشرح الفكرة بأسلوبك', '🗣', 'اكتب شرحاً لفكرة بكلماتك'],
    recall: ['تذكّر ما قرأته سابقاً', '🔁', 'استرجع 5 أفكار في المراجعة'], connect: ['اربط بين كتابين', '🔗', 'اكتب علاقة بين فكرتين من كتابين']
  },
  BADGES: {
    first_book: ['أول كتاب', '📗', 'أتممت أول كتاب'], first_note: ['أول فكرة', '💡', 'سجّلت أول ملاحظة'], notes25: ['جامع الفوائد', '🗂', '25 ملاحظة معرفية'],
    reflect5: ['المتأمّل', '🪞', '5 تأمّلات أو شروح بأسلوبك'], summary: ['الملخِّص', '📝', 'كتبت ملخص كتاب أتممته'], days7: ['أسبوع قراءة', '🔥', 'سلسلة من 7 أيام قراءة (يوم راحة بينها مسموح)'],
    days30: ['شهر قراءة', '🏅', '30 يوم قراءة في المجموع'], review20: ['ذاكرة متينة', '🧠', 'تذكّرت 20 فكرة في المراجعة'], cats4: ['المستكشف', '🧭', 'قرأت في 4 أصناف مختلفة'],
    chal1: ['صاحب التحدي', '🎯', 'أنجزت أول تحدٍّ'], connect: ['ناسج الأفكار', '🔗', 'ربطت بين كتابين'], pages1000: ['ألف صفحة', '📚', '1000 صفحة مقروءة'], books10: ['عشرة كتب', '🏆', 'أتممت 10 كتب'], action5: ['من القراءة إلى العمل', '✅', '5 تطبيقات عملية']
  },
  save() { try { localStorage.setItem(this.KEY, JSON.stringify(this.st)); } catch (e) { UI.toast(tr('مساحة التخزين ممتلئة — صدّر دفترك واحذف بعض الكتب', 'Stockage plein'), 'error'); } },
  book(id) { return this.load().books.find((b) => b.id === id); },
  catName(k) { const c = this.CATS.find((x) => x[0] === k); return c ? RC.L(c[1]) : (this.load().cats.includes(k) ? k : tr('عام', 'Général')); },
  catIco(k) { return (this.CATS.find((x) => x[0] === k) || [0, 0, '📘'])[2]; },
  addDays(n, d = new Date()) { const x = new Date(d); x.setDate(x.getDate() + n); return dayKey(x); },

  /* ---------- IndexedDB للملفات ---------- */
  db() {
    if (this._db) return this._db;
    return this._db = new Promise((ok, no) => { const r = indexedDB.open('irtaqi-books', 1); r.onupgradeneeded = () => r.result.createObjectStore('files'); r.onsuccess = () => ok(r.result); r.onerror = () => { this._db = null; no(r.error); }; });
  },
  async put(id, v) { const d = await this.db(); return new Promise((ok, no) => { const t = d.transaction('files', 'readwrite'); t.objectStore('files').put(v, id); t.oncomplete = () => ok(); t.onerror = () => no(t.error); }); },
  async get(id) { const d = await this.db(); return new Promise((ok, no) => { const r = d.transaction('files').objectStore('files').get(id); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); },
  async del(id) { try { const d = await this.db(); d.transaction('files', 'readwrite').objectStore('files').delete(id); } catch (e) {} },

  /* ---------- قارئ ZIP صغير (لملفات EPUB) ---------- */
  async unzip(buf) {
    const u8 = new Uint8Array(buf), dv = new DataView(buf); let e = u8.length - 22;
    while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--;
    if (e < 0) throw new Error('zip');
    const n = dv.getUint16(e + 10, true); let p = dv.getUint32(e + 16, true); const files = {};
    const dec = new TextDecoder();
    for (let i = 0; i < n; i++) {
      if (dv.getUint32(p, true) !== 0x02014b50) break;
      const method = dv.getUint16(p + 10, true), csize = dv.getUint32(p + 20, true), nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), lo = dv.getUint32(p + 42, true);
      const name = dec.decode(u8.subarray(p + 46, p + 46 + nl));
      files[name] = async () => {
        const start = lo + 30 + dv.getUint16(lo + 26, true) + dv.getUint16(lo + 28, true), data = u8.subarray(start, start + csize);
        if (method === 0) return data;
        const ds = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
        return new Uint8Array(await new Response(ds).arrayBuffer());
      };
      p += 46 + nl + xl + cl;
    }
    return files;
  },
  resolve(base, href) { const parts = (base.includes('/') ? base.slice(0, base.lastIndexOf('/') + 1) : '') .split('/').filter(Boolean); href.split('#')[0].split('/').forEach((s) => { if (s === '..') parts.pop(); else if (s && s !== '.') parts.push(decodeURIComponent(s)); }); return parts.join('/'); },
  async epub(buf) {
    const Z = await this.unzip(buf), dec = new TextDecoder(), txt = async (n) => dec.decode(await Z[n]());
    const xml = (s) => new DOMParser().parseFromString(s, 'application/xml');
    const cont = xml(await txt('META-INF/container.xml')), opfPath = cont.querySelector('rootfile').getAttribute('full-path'), opf = xml(await txt(opfPath));
    const meta = (t) => opf.getElementsByTagNameNS('*', t)[0]?.textContent?.trim() || '';
    const man = {}; [...opf.getElementsByTagNameNS('*', 'item')].forEach((it) => { man[it.getAttribute('id')] = { href: this.resolve(opfPath, it.getAttribute('href')), type: it.getAttribute('media-type'), props: it.getAttribute('properties') || '' }; });
    const spine = [...opf.getElementsByTagNameNS('*', 'itemref')].filter((r) => r.getAttribute('linear') !== 'no').map((r) => man[r.getAttribute('idref')]).filter((m) => m && Z[m.href]);
    const titles = {};
    try {
      const nav = Object.values(man).find((m) => m.props.includes('nav'));
      if (nav) { const d = new DOMParser().parseFromString(await txt(nav.href), 'text/html'); d.querySelectorAll('nav a[href]').forEach((a) => { const h = this.resolve(nav.href, a.getAttribute('href')); if (!titles[h]) titles[h] = a.textContent.trim(); }); }
      else { const ncx = Object.values(man).find((m) => /ncx/.test(m.type)); if (ncx) { const d = xml(await txt(ncx.href)); [...d.getElementsByTagNameNS('*', 'navPoint')].forEach((np) => { const c = np.getElementsByTagNameNS('*', 'content')[0], l = np.getElementsByTagNameNS('*', 'text')[0]; if (c && l) { const h = this.resolve(ncx.href, c.getAttribute('src')); if (!titles[h]) titles[h] = l.textContent.trim(); } }); } }
    } catch (e) {}
    const imgs = {};
    const read = async (i) => {
      const it = spine[i], raw = await txt(it.href);
      let doc = new DOMParser().parseFromString(raw, 'application/xhtml+xml'); if (doc.querySelector('parsererror')) doc = new DOMParser().parseFromString(raw, 'text/html');
      const body = doc.body || doc.getElementsByTagName('body')[0]; if (!body) return '';
      body.querySelectorAll('script,style,link,iframe,object,embed,form,input,button,meta').forEach((x) => x.remove());
      for (const el of body.querySelectorAll('*')) {
        [...el.attributes].forEach((a) => { const n = a.name.toLowerCase(); if (n.startsWith('on') || n === 'style' || n === 'class' || n === 'id') el.removeAttribute(a.name); });
        if (el.tagName.toLowerCase() === 'a') el.removeAttribute('href');
        const src = el.getAttribute('src') || el.getAttribute('xlink:href') || el.getAttribute('href');
        if (/^(img|image)$/i.test(el.tagName) && src && !/^data:|^https?:/.test(src)) {
          const path = this.resolve(it.href, src);
          if (Z[path]) { if (!imgs[path]) imgs[path] = URL.createObjectURL(new Blob([await Z[path]()], { type: (Object.values(man).find((m) => m.href === path) || {}).type || 'image/*' })); if (el.tagName.toLowerCase() === 'img') el.setAttribute('src', imgs[path]); else el.setAttribute('href', imgs[path]); }
          else el.remove();
        } else if (/^(img|image)$/i.test(el.tagName) && src && /^https?:/.test(src)) el.remove();
      }
      return body.innerHTML;
    };
    const plain = async (i) => { const d = new DOMParser().parseFromString(await txt(spine[i].href), 'text/html'); return (d.body?.textContent || '').replace(/\s+/g, ' ').trim(); };
    return { title: meta('title'), author: meta('creator'), n: spine.length, title_of: (i) => titles[spine[i].href] || '', read, plain, revoke: () => Object.values(imgs).forEach((u) => URL.revokeObjectURL(u)) };
  },
  txtBook(buf) {
    let s = new TextDecoder('utf-8').decode(buf); if ((s.match(/�/g) || []).length > 20) { try { s = new TextDecoder('windows-1256').decode(buf); } catch (e) {} }
    const paras = s.replace(/\r/g, '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean), chs = []; let cur = [];
    paras.forEach((p) => { cur.push(p); if (cur.join(' ').length > 6000) { chs.push(cur); cur = []; } }); if (cur.length) chs.push(cur);
    return { title: '', author: '', n: chs.length, title_of: (i) => tr(`الجزء ${RC.n(i + 1)}`, `Partie ${i + 1}`), read: async (i) => chs[i].map((p) => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join(''), plain: async (i) => chs[i].join(' '), revoke: () => {} };
  },
  _pdf: null,
  pdfLib() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    if (this._pdf) return this._pdf;
    return this._pdf = new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'pdf.min.js'; s.onload = () => { window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'pdf.worker.min.js'; ok(window.pdfjsLib); }; s.onerror = () => { this._pdf = null; no(new Error('pdfjs')); }; document.head.appendChild(s); });
  },

  /* ---------- الجلسات والعادة (لطيفة: لا عقاب ولا مسح) ---------- */
  logSession(bid, min, pg) {
    if (min < 0.5 && pg <= 0) return;
    const S2 = this.load(), b = this.book(bid), d = dayKey();
    S2.sess.push({ d, b: bid, min: Math.round(min * 10) / 10, pg: Math.max(0, Math.round(pg)), at: Date.now() }); if (S2.sess.length > 3000) S2.sess.splice(0, S2.sess.length - 3000);
    if (b) { b.mins = (b.mins || 0) + min; b.pagesRead = (b.pagesRead || 0) + Math.max(0, pg); b.last = Date.now(); if (b.st === 'want' || b.st === 'paused') b.st = 'reading'; b.started = b.started || Date.now(); }
    this.save(); this.checkBadges();
  },
  days() { return [...new Set(this.load().sess.map((x) => x.d))].sort(); },
  runs() { const L = this.days(), out = []; let n = 0, prev = null; L.forEach((d) => { const g = prev ? Math.round((new Date(d) - new Date(prev)) / 864e5) : 1; n = g <= 2 ? n + 1 : 1; out.push([d, n]); prev = d; }); return out; },
  streak() {
    const R = this.runs(), S2 = this.load(), best = Math.max(0, ...R.map((x) => x[1]));
    if (best !== (S2.best || 0) && best > (S2.best || 0)) { S2.best = best; this.save(); }
    if (!R.length) return 0; const [last, n] = R[R.length - 1];
    return Math.round((new Date(dayKey()) - new Date(last)) / 864e5) <= 2 ? n : 0;
  },
  absentDays() { const L = this.days(); return L.length ? Math.round((new Date(dayKey()) - new Date(L[L.length - 1])) / 864e5) : null; },
  monthStats() { const m = dayKey().slice(0, 7), S2 = this.load(); return { pg: S2.sess.filter((x) => x.d.startsWith(m)).reduce((a, x) => a + x.pg, 0), books: S2.books.filter((b) => b.done && dayKey(new Date(b.done)).startsWith(m)).length, days: new Set(S2.sess.filter((x) => x.d.startsWith(m)).map((x) => x.d)).size }; },
  encourage() {
    const a = this.absentDays(), t = this.day(), g = this.load().goal, st = this.streak(), m = this.monthStats();
    if (a === null) return tr('ابدأ بخمس دقائق فقط اليوم — القراءة عادة تُبنى بلطف 🌱', 'Commencez par 5 minutes 🌱');
    if (a >= 3) return tr(`مرحباً بعودتك 🌿 إنجازاتك كلها محفوظة. ما رأيك بخمس دقائق من «${esc(this.current()?.t || 'كتابك')}»؟`, 'Bon retour 🌿 Tout est conservé.');
    if (this.goalPct() >= 1) return tr(`أتممت هدف اليوم ✨ ${g.mode === 'pages' ? `${RC.n(t.pg)} صفحة` : `${RC.n(Math.round(t.min))} دقيقة`} — ما قرأته اليوم أهم من الكم.`, 'Objectif du jour atteint ✨');
    if (st >= 3) return tr(`${RC.n(st)} أيام من القراءة 🔥 جلسة قصيرة تكفي للحفاظ على الإيقاع.`, `${st} jours de lecture 🔥`);
    return m.days ? tr(`قرأت ${RC.n(m.days)} يوماً هذا الشهر. كل صفحة تبني قارئاً.`, `${m.days} jours ce mois-ci.`) : tr('جلسة قصيرة اليوم تكفي لتبدأ.', 'Une courte séance suffit.');
  },
  checkBadges() {
    const S2 = this.load(), N = S2.notes, B = S2.badges, got = [], give = (k, c) => { if (c && !B[k]) { B[k] = Date.now(); got.push(k); } };
    const done = S2.books.filter((b) => b.st === 'done');
    give('first_book', done.length >= 1); give('books10', done.length >= 10); give('first_note', N.length >= 1); give('notes25', N.length >= 25);
    give('reflect5', N.filter((n) => n.k === 'reflect').length >= 5); give('summary', done.some((b) => N.some((n) => n.b === b.id && n.k === 'summary')));
    give('days7', (this.streak(), (this.load().best || 0) >= 7)); give('days30', this.days().length >= 30); give('review20', (S2.revOk || 0) >= 20);
    give('cats4', new Set(S2.books.filter((b) => b.mins || b.cur || b.pct).map((b) => b.cat)).size >= 4); give('chal1', S2.chal.done.length >= 1);
    give('connect', N.some((n) => n.k === 'connect')); give('pages1000', S2.sess.reduce((a, x) => a + x.pg, 0) >= 1000); give('action5', N.filter((n) => n.k === 'action').length >= 5);
    if (got.length) { this.save(); setTimeout(() => { UI.toast(`🏅 ${tr('وسام جديد:', 'Nouveau badge :')} ${got.map((k) => RC.L(this.BADGES[k][0])).join('، ')}`); UI.confetti(.5); }, 300); }
    this.checkChallenges();
  },
  ev(k) { const S2 = this.load(); S2.ev.push({ k, d: dayKey(), at: Date.now() }); if (S2.ev.length > 500) S2.ev.splice(0, 100); this.save(); this.checkChallenges(); },
  chProgress(k, a) {
    const S2 = this.load(), since = a.start, today = dayKey(), evs = (kk) => S2.ev.filter((e) => e.k === kk && e.d >= since).length;
    switch (k) {
      case 'p10': return [this.day(today).pg, 10];
      case 'month': return [S2.books.filter((b) => b.done && dayKey(new Date(b.done)) >= since).length, 1];
      case 'd7': return [new Set(S2.sess.filter((x) => x.d >= since).map((x) => x.d)).size, 7];
      case 'idea': return [S2.notes.filter((n) => n.k === 'idea' && dayKey(new Date(n.at)) === today).length, 1];
      case 'test': return [evs('test'), 1]; case 'explain': return [S2.notes.filter((n) => n.k === 'reflect' && n.tag === 'explain' && dayKey(new Date(n.at)) >= since).length, 1];
      case 'recall': return [S2.ev.filter((e) => e.k === 'rev_ok' && e.d >= since).length, 5]; case 'connect': return [S2.notes.filter((n) => n.k === 'connect' && dayKey(new Date(n.at)) >= since).length, 1];
    }
    return [0, 1];
  },
  checkChallenges() {
    const S2 = this.load(); let changed = false;
    Object.entries(S2.chal.act).forEach(([k, a]) => {
      const [v, t] = this.chProgress(k, a);
      if (k === 'd7' && this.addDays(-10) > a.start && v < 7) { a.start = dayKey(); changed = true; return; } // نافذة لطيفة تتجدد بلا لوم
      if (v >= t && a.doneOn !== dayKey()) { S2.chal.done.push({ k, at: Date.now() }); changed = true; if (k === 'p10' || k === 'idea') a.doneOn = dayKey(); else delete S2.chal.act[k]; setTimeout(() => { UI.toast(`🎯 ${tr('أنجزت التحدي:', 'Défi réussi :')} ${RC.L(this.CH[k][0])}`); UI.confetti(.6); }, 200); }
    });
    if (changed) { this.save(); }
  },

  /* ---------- الملاحظات والمراجعة المتباعدة ---------- */
  addNote(bid, k, t, loc = '', tag = '') {
    t = String(t || '').trim(); if (!t) return null;
    const S2 = this.load(), n = { id: uid(), b: bid || '', k, t, loc, tag, at: Date.now() };
    if (this.SRS_T.includes(k)) n.srs = { b: 0, due: this.addDays(1) };
    S2.notes.unshift(n); this.save(); this.checkBadges(); return n;
  },
  cue(n) {
    if (n.k === 'vocab') { const m = n.t.split(/[:：\-–—]/); return m.length > 1 ? m[0].trim() : n.t.split(/\s+/)[0]; }
    const w = n.t.split(/\s+/); return w.length > 6 ? w.slice(0, Math.min(4, Math.ceil(w.length / 4))).join(' ') + ' …' : null;
  },

  /* ---------- التوجيه ---------- */
  view() { return `<div id="rcRoot"></div>`; },
  async mount(arg = '') {
    const root = $('#rcRoot'); if (!root) return; this.load();
    root.onclick = root.oninput = root.onchange = root.onsubmit = null;
    const [k, ...r] = String(arg).split('.'), p = r.join('.');
    if (k === 'lib') return this.library(root, p);
    if (k === 'add') return this.add(root, p);
    if (k === 'b' && this.book(p)) return this.detail(root, p);
    if (k === 'r' && this.book(p)) return this.reader(root, p);
    if (k === 'nb') return this.notebook(root, p);
    if (k === 'rev') return this.review(root);
    if (k === 'ch') return this.challenges(root);
    if (k === 'st') return this.dashboard(root);
    if (k === 'next') return this.recommend(root);
    return this.home(root);
  },
  bar(f) { return `<i class="rc-pbar"><b style="width:${Math.round(100 * f)}%"></b></i>`; },
  card(b) { const f = this.pct(b); return `<a class="rc-book" href="${this.R}/b.${b.id}"><span class="rc-cover c-${b.cat}">${this.catIco(b.cat)}<em>${b.type === 'paper' ? '📕' : b.type.toUpperCase()}</em></span><div><b>${esc(b.t)}</b><small>${esc(b.a || '')}${b.a ? ' · ' : ''}${RC.L(this.ST[b.st][0])}${b.fav ? ' · ⭐' : ''}</small>${b.st !== 'want' ? `${this.bar(f)}<small>${this.where(b)}</small>` : ''}</div></a>`; },

  /* ---------- الصفحة الرئيسية ---------- */
  home(root) {
    const S2 = this.load(), cur = this.current(), lv = this.level(), g = S2.goal, t = this.day(), gp = this.goalPct(), st = this.streak(), due = this.due().length, m = this.monthStats();
    root.innerHTML = `${pageHead('📚 ' + tr('نادي القارئ', 'Le Club de lecture'), tr('من القراءة… إلى المعرفة التي تبقى', 'Lire… et retenir'), '#/self')}
      <p class="rc-enc rise">${this.encourage()}</p>
      ${cur ? `<section class="rc-cont rise"><a href="${cur.type === 'paper' ? `${this.R}/b.${cur.id}` : `${this.R}/r.${cur.id}`}" class="rc-contm"><span class="rc-cover c-${cur.cat}">${this.catIco(cur.cat)}</span><div><small>${tr('تقرأ الآن', 'En cours')}</small><b>${esc(cur.t)}</b><em>${this.where(cur)}</em>${this.bar(this.pct(cur))}</div><span class="rc-go">${cur.type === 'paper' ? '✍️' : '▶'}</span></a></section>`
        : `<section class="card pad rise rc-empty"><span>📖</span><h2>${tr('ابدأ رحلتك القرائية', 'Commencez votre voyage')}</h2><p>${tr('أضف كتاباً ورقياً تقرؤه، أو استورد ملف كتاب (PDF أو EPUB أو TXT) تملكه.', 'Ajoutez un livre papier ou importez un fichier.')}</p><div class="row-btns"><a class="btn btn-primary" href="${this.R}/add">➕ ${tr('أضف كتاباً', 'Ajouter un livre')}</a><a class="btn btn-ghost" href="${this.R}/next">🧭 ${tr('ماذا أقرأ؟', 'Quoi lire ?')}</a></div></section>`}
      <section class="rc-today rise"><div class="sr-ring sm" style="--p:${Math.round(100 * gp)}%"><b class="num">${g.mode === 'pages' ? RC.n(t.pg) : RC.n(Math.round(t.min))}</b><small>/${RC.n(g.v)} ${g.mode === 'pages' ? tr('ص', 'p') : tr('د', 'min')}</small></div>
        <div class="rc-tdi"><b>${tr('هدف اليوم', 'Objectif du jour')}</b><span>🔥 ${tr(`${RC.n(st)} يوم قراءة`, `${st} jours`)}${S2.best > st ? ` · ${tr('الأفضل', 'record')} ${RC.n(S2.best)}` : ''}</span><span>📅 ${tr(`هذا الشهر: ${RC.n(m.pg)}/${RC.n(g.mp)} صفحة · ${RC.n(m.books)}/${RC.n(g.mb)} كتاب`, `Mois : ${m.pg}/${g.mp} p · ${m.books}/${g.mb} livre`)}</span></div>
        <button type="button" class="icon-btn" data-rc="goal" aria-label="${tr('الأهداف', 'Objectifs')}">⚙️</button></section>
      <a class="rc-level rise" href="${this.R}/st"><span>${lv.ico}</span><div><small>${tr('مستواك', 'Votre niveau')}</small><b>${lv.name}</b>${this.bar(lv.frac)}<em>${lv.next ? tr(`${RC.n(lv.p)} / ${RC.n(lv.next)} نقطة — الفهم والتلخيص والتذكّر تزيدها أكثر من عدد الصفحات`, `${lv.p}/${lv.next} pts`) : tr('بلغت أعلى مستوى ✨', 'Niveau maximal ✨')}</em></div></a>
      <div class="sr-tiles rise">
        <a href="${this.R}/lib" class="sr-tile"><span>📚</span><b>${tr('مكتبتي', 'Ma bibliothèque')}</b><small>${tr(`${RC.n(S2.books.length)} كتاب`, `${S2.books.length} livres`)}</small></a>
        <a href="${this.R}/nb" class="sr-tile"><span>📓</span><b>${tr('دفتر المعرفة', 'Carnet de savoir')}</b><small>${tr(`${RC.n(S2.notes.length)} ملاحظة`, `${S2.notes.length} notes`)}</small></a>
        <a href="${this.R}/rev" class="sr-tile"><span>🔁</span><b>${tr('تذكّر ما قرأت', 'Se souvenir')}</b><small>${due ? tr(`${RC.n(due)} فكرة اليوم`, `${due} aujourd’hui`) : tr('لا شيء الآن', 'Rien')}</small></a>
        <a href="${this.R}/ch" class="sr-tile"><span>🎯</span><b>${tr('التحديات', 'Défis')}</b><small>${tr(`${RC.n(Object.keys(S2.chal.act).length)} نشط`, `${Object.keys(S2.chal.act).length} actifs`)}</small></a>
        <a href="${this.R}/st" class="sr-tile"><span>📊</span><b>${tr('رحلتي', 'Mon parcours')}</b><small>${tr('الإحصاءات والأوسمة', 'stats, badges')}</small></a>
        <a href="${this.R}/next" class="sr-tile"><span>🧭</span><b>${tr('ماذا أقرأ بعد؟', 'Prochain livre')}</b><small>${tr('اقتراحات مختارة', 'suggestions')}</small></a></div>
      <div class="row-btns rise"><a class="btn btn-ghost btn-sm" href="${this.R}/add">➕ ${tr('أضف كتاباً', 'Ajouter')}</a><button type="button" class="btn btn-ghost btn-sm" data-rc="ask">🤖 ${tr('مساعد القارئ', 'Assistant')}</button></div>`;
    root.onclick = (e) => { const b = e.target.closest('[data-rc]'); if (!b) return; if (b.dataset.rc === 'goal') this.goalModal(); if (b.dataset.rc === 'ask') this.ask(null, ''); };
  },
  goalModal() {
    const S2 = this.load(), g = S2.goal;
    UI.modal({ title: '⚙️ ' + tr('أهدافي القرائية', 'Mes objectifs'), body: `<div class="field"><label>${tr('هدف يومي (ابدأ صغيراً)', 'Objectif quotidien')}</label><div class="chips" id="rgM">${[['min', 5], ['min', 10], ['min', 20], ['min', 30], ['pages', 10], ['pages', 20]].map(([m, v]) => `<button type="button" class="chip" data-m="${m}" data-v="${v}" aria-pressed="${g.mode === m && g.v === v}">${RC.n(v)} ${m === 'min' ? tr('دقائق', 'min') : tr('صفحات', 'pages')}</button>`).join('')}</div></div>
      <div class="field"><label>${tr('هدف الشهر', 'Objectif du mois')}</label><div class="rc-two"><label>${tr('كتب', 'livres')} <input class="input num" type="number" min="0" max="20" id="rgB" value="${g.mb}"></label><label>${tr('صفحات', 'pages')} <input class="input num" type="number" min="0" max="5000" step="50" id="rgP" value="${g.mp}"></label></div></div>
      <div class="field"><label>${tr('اهتماماتي', 'Mes centres d’intérêt')}</label><div class="chips" id="rgI">${this.CATS.map(([k, n, i]) => `<button type="button" class="chip sm" data-k="${k}" aria-pressed="${g.interests.includes(k)}">${i} ${RC.L(n)}</button>`).join('')}</div></div>
      <p class="hint">${tr('لا عقاب على الغياب: يوم راحة بين يومَي قراءة لا يكسر سلسلتك، وأفضل سلسلة وإنجازاتك لا تُمسح أبداً.', 'Pas de pénalité : un jour de repos par semaine.')}</p>`,
      actions: [{ label: t('save'), cls: 'btn-primary', onClick: () => { const m = $('#rgM [aria-pressed="true"]'); if (m) { g.mode = m.dataset.m; g.v = +m.dataset.v; } g.mb = Math.max(0, +$('#rgB').value || 0); g.mp = Math.max(0, +$('#rgP').value || 0); g.interests = [...$$('#rgI [aria-pressed="true"]')].map((x) => x.dataset.k); this.save(); this.mount(''); } }],
      onMount: (m) => m.addEventListener('click', (e) => { const c = e.target.closest('#rgM .chip'); if (c) $$('#rgM .chip', m).forEach((x) => x.setAttribute('aria-pressed', x === c)); const i = e.target.closest('#rgI .chip'); if (i) i.setAttribute('aria-pressed', i.getAttribute('aria-pressed') !== 'true'); }) });
  },

  /* ---------- المكتبة ---------- */
  library(root, f = 'all') {
    const S2 = this.load(); let flt = f || 'all', cat = '', coll = '';
    const draw = () => {
      let L = S2.books.slice();
      if (['reading', 'want', 'done', 'paused'].includes(flt)) L = L.filter((b) => b.st === flt); if (flt === 'fav') L = L.filter((b) => b.fav);
      if (cat) L = L.filter((b) => b.cat === cat); if (coll) L = L.filter((b) => (b.coll || []).includes(coll));
      L.sort((a, b) => flt === 'recent' ? b.added - a.added : (b.last || b.added) - (a.last || a.added));
      const cats = [...this.CATS.map((c) => c[0]), ...S2.cats];
      root.innerHTML = `${pageHead('📚 ' + tr('مكتبتي', 'Ma bibliothèque'), tr(`${RC.n(S2.books.length)} كتاب`, `${S2.books.length} livres`), this.R)}
        <div class="m-modes">${[['all', 'الكل'], ['reading', 'أقرؤه الآن'], ['want', 'أريد قراءته'], ['done', 'أتممته'], ['paused', 'متوقف'], ['fav', '⭐ المفضلة'], ['recent', 'أُضيف حديثاً']].map(([k, l]) => `<button type="button" class="chip sm" data-f="${k}" aria-pressed="${flt === k}">${l}</button>`).join('')}</div>
        <div class="rc-two rc-flt"><select class="input" id="rcC"><option value="">${tr('كل الأصناف', 'Toutes catégories')}</option>${cats.map((k) => `<option value="${esc(k)}" ${cat === k ? 'selected' : ''}>${esc(this.catName(k))}</option>`).join('')}</select><select class="input" id="rcK"><option value="">${tr('كل المجموعات', 'Toutes collections')}</option>${S2.colls.map((k) => `<option ${coll === k ? 'selected' : ''}>${esc(k)}</option>`).join('')}</select></div>
        <div class="rc-books">${L.map((b) => this.card(b)).join('') || `<div class="card pad sr-empty"><span>📭</span><p>${tr('لا كتب هنا', 'Aucun livre')}</p></div>`}</div>
        <div class="row-btns"><a class="btn btn-primary" href="${this.R}/add">➕ ${tr('أضف كتاباً', 'Ajouter')}</a></div>`;
    };
    root.onclick = (e) => { const b = e.target.closest('[data-f]'); if (b) { flt = b.dataset.f; draw(); } };
    root.onchange = (e) => { if (e.target.id === 'rcC') { cat = e.target.value; draw(); } if (e.target.id === 'rcK') { coll = e.target.value; draw(); } };
    draw();
  },

  /* ---------- إضافة كتاب: ورقي أو ملف ---------- */
  add(root, pre) {
    const S2 = this.load(), cats = [...this.CATS.map((c) => [c[0], RC.L(c[1])]), ...S2.cats.map((c) => [c, c])];
    const [pt, pa, pc] = (pre || '').split('|').map((x) => decodeURIComponent(x || ''));
    root.innerHTML = `${pageHead('➕ ' + tr('أضف كتاباً', 'Ajouter un livre'), '', this.R)}
      <section class="card pad rise"><h3 class="q-h3" style="margin-top:0">📕 ${tr('كتاب ورقي أو كتاب أتابعه', 'Livre papier')}</h3>
        <form id="rcF"><div class="field"><label>${tr('العنوان', 'Titre')}</label><input class="input" name="t" required value="${esc(pt || '')}"></div>
          <div class="rc-two"><div class="field"><label>${tr('المؤلف', 'Auteur')}</label><input class="input" name="a" value="${esc(pa || '')}"></div><div class="field"><label>${tr('عدد الصفحات', 'Pages')}</label><input class="input num" name="p" type="number" min="1" max="20000" inputmode="numeric"></div></div>
          <div class="rc-two"><div class="field"><label>${tr('الصنف', 'Catégorie')}</label><select class="input" name="c">${cats.map(([k, n]) => `<option value="${esc(k)}" ${pc === k ? 'selected' : ''}>${esc(n)}</option>`).join('')}<option value="__new">+ ${tr('صنف جديد…', 'Nouvelle…')}</option></select></div>
            <div class="field"><label>${tr('الحالة', 'Statut')}</label><select class="input" name="s">${Object.entries(this.ST).map(([k, v]) => `<option value="${k}" ${(pt ? 'want' : 'reading') === k ? 'selected' : ''}>${v[1]} ${RC.L(v[0])}</option>`).join('')}</select></div></div>
          <div class="field"><label>${tr('مجموعة (اختياري)', 'Collection (optionnel)')}</label><input class="input" name="k" list="rcColl" placeholder="${tr('مثال: قراءات رمضان', 'ex. Lectures d’été')}"><datalist id="rcColl">${S2.colls.map((c) => `<option>${esc(c)}</option>`).join('')}</datalist></div>
          <button class="btn btn-primary btn-block" type="submit">${tr('أضف إلى مكتبتي', 'Ajouter')}</button></form></section>
      <section class="card pad rise"><h3 class="q-h3" style="margin-top:0">📲 ${tr('استورد ملف كتاب تملكه', 'Importer un fichier')}</h3>
        <p class="hint">${tr('PDF أو EPUB أو TXT. يُحفظ على جهازك فقط ويُقرأ دون إنترنت.', 'PDF, EPUB ou TXT. Stocké sur votre appareil.')}</p>
        <label class="btn btn-ghost btn-block rc-file">📂 ${tr('اختر ملفاً', 'Choisir un fichier')}<input type="file" id="rcFile" accept=".pdf,.epub,.txt,application/pdf,application/epub+zip,text/plain" hidden></label><div id="rcImp"></div></section>
      <section class="card pad rise"><h3 class="q-h3" style="margin-top:0">🏛 ${tr('مكتبات مجانية وقانونية', 'Bibliothèques gratuites et légales')}</h3>
        <p class="hint">${tr('نحترم حقوق المؤلفين: حمّل من هذه المصادر كتباً مرخّصة أو في الملك العام، ثم استوردها هنا.', 'Respect du droit d’auteur : téléchargez puis importez.')}</p>
        <div class="card list">${this.LIBS.map(([n, d, u]) => `<a class="row" href="${u}" target="_blank" rel="noopener"><span class="ri">🔗</span><div class="rt"><b>${n}</b><span>${d}</span></div></a>`).join('')}</div></section>`;
    root.onchange = async (e) => {
      if (e.target.name === 'c' && e.target.value === '__new') { const n = prompt(tr('اسم الصنف الجديد', 'Nom de la catégorie')); if (n && n.trim()) { S2.cats.push(n.trim()); this.save(); e.target.insertAdjacentHTML('afterbegin', `<option value="${esc(n.trim())}" selected>${esc(n.trim())}</option>`); e.target.value = n.trim(); } else e.target.value = 'self'; }
      if (e.target.id === 'rcFile' && e.target.files[0]) {
        const f = e.target.files[0], box = $('#rcImp'), ext = (f.name.split('.').pop() || '').toLowerCase(), type = ext === 'epub' ? 'epub' : ext === 'pdf' ? 'pdf' : ext === 'txt' ? 'txt' : '';
        if (!type) { UI.toast(tr('الصيغ المدعومة: PDF وEPUB وTXT', 'Formats : PDF, EPUB, TXT'), 'error'); return; }
        box.innerHTML = '<div class="en-loading"><span class="spin"></span></div>';
        try {
          const buf = await f.arrayBuffer(), id = uid(); let t2 = f.name.replace(/\.[^.]+$/, ''), a2 = '', pages = 0, n = 0;
          if (type === 'epub') { const E = await this.epub(buf); t2 = E.title || t2; a2 = E.author; n = E.n; let ch = 0; for (let i = 0; i < E.n; i++) ch += (await E.plain(i)).length; pages = Math.max(1, Math.round(ch / 1500)); E.revoke(); }
          if (type === 'txt') { const T = this.txtBook(buf); n = T.n; let ch = 0; for (let i = 0; i < T.n; i++) ch += (await T.plain(i)).length; pages = Math.max(1, Math.round(ch / 1500)); }
          if (type === 'pdf') { const lib = await this.pdfLib(), doc = await lib.getDocument({ data: buf.slice(0) }).promise; pages = doc.numPages; try { const md = await doc.getMetadata(); t2 = md.info?.Title?.trim() || t2; a2 = md.info?.Author?.trim() || ''; } catch (er) {} doc.destroy(); }
          await this.put(id, { blob: new Blob([buf], { type: f.type || 'application/octet-stream' }), name: f.name });
          S2.books.unshift({ id, t: t2, a: a2, cat: 'cult', type, pages, n, st: 'reading', added: Date.now(), coll: [], size: f.size });
          this.save(); UI.toast(tr('أُضيف الكتاب ✓ عدّل صنفه من صفحته', 'Livre ajouté ✓')); location.hash = `${this.R}/b.${id}`;
        } catch (er) { box.innerHTML = `<p class="qa-warn">${tr('تعذّر فتح الملف. تأكد أنه غير محمي بكلمة سر وغير تالف.', 'Fichier illisible.')}</p>`; }
      }
    };
    root.onsubmit = (e) => {
      e.preventDefault(); const f = new FormData(e.target), k = String(f.get('k') || '').trim();
      if (k && !S2.colls.includes(k)) S2.colls.push(k);
      const b = { id: uid(), t: String(f.get('t')).trim(), a: String(f.get('a') || '').trim(), cat: String(f.get('c')), type: 'paper', pages: +f.get('p') || 0, cur: 0, st: String(f.get('s')), added: Date.now(), coll: k ? [k] : [] };
      S2.books.unshift(b); this.save(); UI.toast(tr('أُضيف ✓', 'Ajouté ✓')); location.hash = `${this.R}/b.${b.id}`;
    };
  },

  /* ---------- صفحة الكتاب (للورقي: جلسة القراءة) ---------- */
  detail(root, id) {
    const S2 = this.load(), b = this.book(id), N = S2.notes.filter((n) => n.b === id), marks = S2.marks[id] || [], hl = S2.hl[id] || [];
    let timer = null, t0 = 0, acc = 0;
    const tick = () => { const el = $('#rcTm'); if (el) { const s = Math.round((acc + (t0 ? Date.now() - t0 : 0)) / 1000); el.textContent = `${RC.n(Math.floor(s / 60))}:${RC.n(String(s % 60).padStart(2, '0'))}`; } };
    onLeave(() => clearInterval(timer));
    root.innerHTML = `${pageHead(esc(b.t), esc(b.a || ''), `${this.R}/lib`)}
      <section class="card pad rise rc-det"><div class="rc-dh"><span class="rc-cover big c-${b.cat}">${this.catIco(b.cat)}</span><div><span class="rc-st">${this.ST[b.st][1]} ${RC.L(this.ST[b.st][0])}</span><b>${esc(this.catName(b.cat))}</b><small>${b.type === 'paper' ? tr('كتاب ورقي', 'Livre papier') : b.type.toUpperCase()}${b.pages ? ` · ${RC.n(b.pages)} ${tr('صفحة', 'pages')}${b.type === 'epub' || b.type === 'txt' ? tr(' (تقديرياً)', ' (estim.)') : ''}` : ''}</small>${this.bar(this.pct(b))}<small>${this.where(b)} · ⏱ ${RC.n(Math.round(b.mins || 0))} ${tr('دقيقة', 'min')}</small></div></div>
        ${b.type !== 'paper' ? `<a class="btn btn-gold btn-block" href="${this.R}/r.${id}">▶ ${b.loc || b.cur ? tr('تابع من حيث توقفت', 'Reprendre') : tr('ابدأ القراءة', 'Commencer')}</a>`
          : `<div class="rc-sess"><b>${tr('جلسة قراءة', 'Séance de lecture')}</b><div class="rc-tmr"><span id="rcTm" class="num">٠:٠٠</span><button type="button" class="btn btn-primary btn-sm" data-d="tm">▶ ${tr('ابدأ المؤقت', 'Chrono')}</button></div>
            <div class="rc-two"><label>${tr('وصلتُ إلى صفحة', 'Arrivé page')}<input class="input num" type="number" id="rcPg" min="0" max="${b.pages || 20000}" value="${b.cur || ''}" inputmode="numeric"></label><label>${tr('أو دقائق القراءة', 'ou minutes')}<input class="input num" type="number" id="rcMn" min="0" max="600" inputmode="numeric"></label></div>
            <button type="button" class="btn btn-gold btn-block" data-d="log">✓ ${tr('سجّل الجلسة', 'Enregistrer')}</button></div>`}
        <div class="rc-acts"><select class="input" id="rcSt">${Object.entries(this.ST).map(([k, v]) => `<option value="${k}" ${b.st === k ? 'selected' : ''}>${v[1]} ${RC.L(v[0])}</option>`).join('')}</select>
          <select class="input" id="rcCat">${[...this.CATS.map((c) => [c[0], RC.L(c[1])]), ...S2.cats.map((c) => [c, c])].map(([k, n]) => `<option value="${esc(k)}" ${b.cat === k ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>
          <button type="button" class="chip" data-d="fav" aria-pressed="${!!b.fav}">⭐</button><button type="button" class="chip" data-d="ask">🤖</button><button type="button" class="chip" data-d="edit">✏️</button><button type="button" class="chip" data-d="del">🗑</button></div></section>
      <section class="card pad rise"><div class="rc-nh"><h3 class="q-h3" style="margin:0">📓 ${tr('معرفتي من هذا الكتاب', 'Mon savoir de ce livre')}</h3><button type="button" class="btn btn-primary btn-sm" data-d="note">➕</button></div>
        ${b.st === 'done' && !N.some((n) => n.k === 'summary') ? `<button type="button" class="rc-cta" data-d="sum">📝 ${tr('اكتب ملخصك الشخصي للكتاب — أثمن ما يبقى منه', 'Écrivez votre résumé du livre')}</button>` : ''}
        ${N.length ? `<div class="rc-notes">${N.map((n) => this.noteHtml(n, false)).join('')}</div>` : `<p class="muted sm">${tr('سجّل أفكارك واقتباساتك ودروسك أثناء القراءة؛ ستعود إليك في المراجعة لتبقى.', 'Notez vos idées : elles reviendront en révision.')}</p>`}
        ${marks.length || hl.length ? `<details class="rc-more"><summary>🔖 ${tr('العلامات والتظليل', 'Signets et surlignages')} (${RC.n(marks.length + hl.length)})</summary>${marks.map((m) => `<a class="rc-mk" href="${this.R}/r.${id}" data-go='${esc(JSON.stringify(m.loc))}'>🔖 ${esc(m.t)}</a>`).join('')}${hl.map((h) => `<p class="rc-hlq">🖍 «${esc(h.text.slice(0, 180))}»</p>`).join('')}</details>` : ''}</section>`;
    root.onclick = (e) => {
      const g = e.target.closest('[data-go]'); if (g) { try { b.loc = JSON.parse(g.dataset.go); if (typeof b.loc === 'number') b.cur = b.loc; this.save(); } catch (er) {} return; }
      const x = e.target.closest('[data-d]'); if (!x) return;
      switch (x.dataset.d) {
        case 'tm': if (t0) { acc += Date.now() - t0; t0 = 0; clearInterval(timer); x.innerHTML = `▶ ${tr('تابع', 'Reprendre')}`; } else { t0 = Date.now(); timer = setInterval(tick, 1000); x.innerHTML = `⏸ ${tr('إيقاف', 'Pause')}`; } break;
        case 'log': {
          const np = +($('#rcPg').value || 0), mins = (acc + (t0 ? Date.now() - t0 : 0)) / 60000 || +($('#rcMn').value || 0), pg = Math.max(0, np - (b.cur || 0));
          if (!pg && !mins) { UI.toast(tr('أدخل الصفحة التي وصلتها أو مدة القراءة', 'Indiquez la page ou la durée'), 'error'); return; }
          if (np) b.cur = Math.min(np, b.pages || np); this.logSession(id, mins || pg * 1.5, pg); clearInterval(timer);
          if (b.pages && b.cur >= b.pages && b.st !== 'done') { b.st = 'done'; b.done = Date.now(); this.save(); this.checkBadges(); UI.confetti(.8); }
          this.reflect(id, () => this.detail(root, id)); break;
        }
        case 'fav': b.fav = !b.fav; this.save(); x.setAttribute('aria-pressed', b.fav); break;
        case 'ask': this.ask(b, ''); break;
        case 'note': this.noteModal(id); break;
        case 'sum': this.noteModal(id, 'summary'); break;
        case 'edit': UI.modal({ title: '✏️', body: `<div class="field"><label>${tr('العنوان', 'Titre')}</label><input class="input" id="reT" value="${esc(b.t)}"></div><div class="field"><label>${tr('المؤلف', 'Auteur')}</label><input class="input" id="reA" value="${esc(b.a || '')}"></div><div class="field"><label>${tr('عدد الصفحات', 'Pages')}</label><input class="input num" id="reP" type="number" value="${b.pages || ''}"></div>`, actions: [{ label: t('save'), cls: 'btn-primary', onClick: () => { b.t = $('#reT').value.trim() || b.t; b.a = $('#reA').value.trim(); b.pages = +$('#reP').value || b.pages; this.save(); this.detail(root, id); } }] }); break;
        case 'del': UI.modal({ title: tr('حذف الكتاب؟', 'Supprimer ?'), body: `<p>${esc(b.t)}</p><p class="hint">${tr('تبقى ملاحظاتك في دفتر المعرفة.', 'Vos notes sont conservées.')}</p>`, actions: [{ label: tr('إلغاء', 'Annuler') }, { label: tr('حذف', 'Supprimer'), cls: 'btn-primary', onClick: () => { S2.books = S2.books.filter((y) => y.id !== id); this.del(id); this.save(); location.hash = `${this.R}/lib`; } }] }); break;
      }
      const nb = e.target.closest('[data-n]'); if (nb) this.noteAction(nb, () => this.detail(root, id));
    };
    root.onchange = (e) => { if (e.target.id === 'rcSt') { b.st = e.target.value; if (b.st === 'done' && !b.done) { b.done = Date.now(); UI.confetti(.7); } this.save(); this.checkBadges(); this.detail(root, id); } if (e.target.id === 'rcCat') { b.cat = e.target.value; this.save(); } };
  },
  noteHtml(n, withBook = true) { const b = n.b && this.book(n.b); return `<div class="rc-note k-${n.k}" data-id="${n.id}"><div class="rc-nm"><span>${this.NT[n.k][1]} ${RC.L(this.NT[n.k][0])}${n.tag === 'explain' ? ' · ' + tr('بأسلوبي', 'mes mots') : ''}</span>${withBook && b ? `<a href="${this.R}/b.${b.id}">${esc(b.t)}</a>` : ''}${n.loc ? `<em>${esc(String(n.loc))}</em>` : ''}</div><p>${esc(n.t)}</p><div class="rc-nt"><button type="button" class="chip sm" data-n="edit">✏️</button><button type="button" class="chip sm" data-n="copy">📋</button><button type="button" class="chip sm" data-n="del">🗑</button>${n.srs ? `<small>🔁 ${n.srs.due}</small>` : ''}</div></div>`; },
  noteAction(btn, redraw) {
    const S2 = this.load(), id = btn.closest('.rc-note').dataset.id, n = S2.notes.find((x) => x.id === id); if (!n) return;
    if (btn.dataset.n === 'copy') { navigator.clipboard?.writeText(n.t).then(() => UI.toast(tr('نُسخ ✓', 'Copié ✓'))).catch(() => {}); }
    if (btn.dataset.n === 'del') { S2.notes = S2.notes.filter((x) => x.id !== id); this.save(); redraw(); }
    if (btn.dataset.n === 'edit') UI.modal({ title: '✏️', body: `<textarea class="input" id="rnE" rows="6" dir="auto">${esc(n.t)}</textarea>`, actions: [{ label: t('save'), cls: 'btn-primary', onClick: () => { n.t = $('#rnE').value.trim() || n.t; this.save(); redraw(); } }] });
  },
  noteModal(bid, k0 = 'idea', text = '', loc = '', done) {
    const S2 = this.load();
    UI.modal({ title: '✍️ ' + tr('أضف إلى دفتر المعرفة', 'Ajouter au carnet'), body: `<div class="chips" id="rnK">${Object.entries(this.NT).map(([k, v]) => `<button type="button" class="chip sm" data-k="${k}" aria-pressed="${k === k0}">${v[1]} ${RC.L(v[0])}</button>`).join('')}</div>
      <select class="input" id="rnB" style="margin-top:8px"><option value="">${tr('بدون كتاب', 'Sans livre')}</option>${S2.books.map((b) => `<option value="${b.id}" ${b.id === bid ? 'selected' : ''}>${esc(b.t)}</option>`).join('')}</select>
      <textarea class="input" id="rnT" rows="5" dir="auto" style="margin-top:8px" placeholder="${tr('اكتب بأسلوبك… (للمفردة: الكلمة: معناها)', 'Écrivez…')}">${esc(text)}</textarea><input class="input" id="rnL" style="margin-top:8px" placeholder="${tr('الصفحة أو الفصل (اختياري)', 'Page/chapitre (opt.)')}" value="${esc(String(loc || ''))}">
      <p class="hint">${tr('الأفكار والدروس والاقتباسات والمفردات تعود إليك في «تذكّر ما قرأت» لتبقى.', 'Idées, leçons, citations et mots reviennent en révision.')}</p>`,
      actions: [{ label: t('save'), cls: 'btn-primary', onClick: () => { const k = $('#rnK [aria-pressed="true"]')?.dataset.k || 'idea'; const n = this.addNote($('#rnB').value, k, $('#rnT').value, $('#rnL').value); if (n) { UI.toast(tr('حُفظ في دفتر المعرفة ✓', 'Ajouté ✓')); if (k === 'idea') this.ev('idea'); } done ? done() : this.mount(location.hash.split('/').slice(2).join('/')); } }],
      onMount: (m) => m.querySelector('#rnK').addEventListener('click', (e) => { const c = e.target.closest('.chip'); if (c) $$('#rnK .chip', m).forEach((x) => x.setAttribute('aria-pressed', x === c)); }) });
  },
  /* أسئلة ما بعد الجلسة (اختيارية) */
  reflect(bid, after) {
    const Qs = [['main', 'ما الفكرة الرئيسة لما قرأت؟', 'idea'], ['learn', 'ماذا تعلّمت اليوم؟', 'lesson'], ['surp', 'ما الذي فاجأك؟', 'reflect'], ['own', 'اشرح الفكرة بأسلوبك', 'reflect'], ['apply', 'كيف تطبّق هذا في حياتك؟', 'action']];
    UI.modal({ title: '🪞 ' + tr('لحظة تأمّل (اختيارية)', 'Moment de réflexion (optionnel)'), body: `<p class="hint">${tr('سطر واحد يكفي — هكذا تتحول القراءة إلى معرفة تبقى. اترك ما لا تريد.', 'Une ligne suffit.')}</p>${Qs.map(([k, q]) => `<div class="field"><label>${q}</label><textarea class="input" rows="2" dir="auto" data-q="${k}"></textarea></div>`).join('')}`,
      actions: [{ label: tr('تخطَّ', 'Passer'), onClick: () => after?.() }, { label: t('save'), cls: 'btn-primary', onClick: () => { let n = 0; Qs.forEach(([k, q, type]) => { const v = $(`[data-q="${k}"]`)?.value?.trim(); if (v) { this.addNote(bid, type, v, '', k === 'own' ? 'explain' : ''); n++; if (k === 'main') this.ev('idea'); } }); if (n) UI.toast(tr(`حُفظت ${n} في دفتر المعرفة ✓`, `${n} note(s) ✓`)); after?.(); } }] });
  },

  /* ---------- القارئ الرقمي ---------- */
  async reader(root, id) {
    const S2 = this.load(), b = this.book(id), P = S2.prefs;
    root.innerHTML = `<div class="en-loading"><span class="spin"></span></div>`;
    let rec; try { rec = await this.get(id); } catch (e) {}
    if (!rec) { root.innerHTML = `${pageHead(esc(b.t), '', `${this.R}/b.${id}`)}<div class="card pad"><p>${tr('ملف الكتاب غير موجود على هذا الجهاز (ربما حُذفت بيانات المتصفح). استورده من جديد من صفحة الإضافة.', 'Fichier absent de cet appareil.')}</p></div>`; return; }
    const buf = await rec.blob.arrayBuffer(); if (!$('#rcRoot')) return;
    // الجلسة: نحسب الوقت النشط فقط (الصفحة ظاهرة، وتفاعل خلال دقيقتين)
    let active = 0, lastAct = Date.now(); const startPct = this.pct(b), startPage = b.cur || 0, seen = new Set();
    const iv = setInterval(() => { if (document.visibilityState === 'visible' && Date.now() - lastAct < 120000) active += 15; }, 15000);
    const poke = () => { lastAct = Date.now(); }; ['pointerdown', 'keydown', 'scroll', 'wheel'].forEach((t) => window.addEventListener(t, poke, { passive: true }));
    const finish = () => {
      clearInterval(iv); ['pointerdown', 'keydown', 'scroll', 'wheel'].forEach((t) => window.removeEventListener(t, poke));
      const pg = b.type === 'pdf' ? Math.max(0, seen.size - 1) : Math.max(0, Math.round((this.pct(b) - startPct) * (b.pages || 0)));
      this.logSession(id, active / 60, pg); if (this.pct(b) >= 0.98 && b.st !== 'done') { b.st = 'done'; b.done = Date.now(); this.save(); this.checkBadges(); }
      return active >= 180 || pg >= 3;
    };
    let leaving = false;
    onLeave(() => { if (!leaving) { const ask = finish(); if (ask) setTimeout(() => this.reflect(id), 400); } doc?.revoke?.(); pdf?.destroy?.(); });
    const theme = () => `rc-th-${P.th}`;
    root.innerHTML = `<div class="rc-reader ${theme()}" style="--rfs:${P.fs}px;--rlh:${P.lh}">
      <div class="rc-rtop"><a class="icon-btn" href="${this.R}/b.${id}" aria-label="${tr('رجوع', 'Retour')}">${ic('chev', 20, lang() === 'ar' ? '' : 'class="flip"')}</a><div class="rc-rt"><b>${esc(b.t)}</b><small id="rcWhere"></small></div>
        <button type="button" class="icon-btn" data-r="mark" aria-label="🔖">🔖</button><button type="button" class="icon-btn" data-r="search" aria-label="🔎">🔎</button><button type="button" class="icon-btn" data-r="toc" aria-label="☰">☰</button><button type="button" class="icon-btn" data-r="prefs" aria-label="Aa">Aa</button><button type="button" class="icon-btn" data-r="ask" aria-label="${tr('مساعد القارئ', 'Assistant')}">🤖</button></div>
      <div class="rc-pg" id="rcBar"><i></i></div>
      <article class="rc-page" id="rcPage" dir="auto"></article>
      <div class="rc-rnav"><button type="button" class="btn btn-ghost btn-sm" data-r="prev">${tr('→ السابق', '← Préc.')}</button><span class="num" id="rcPos"></span><button type="button" class="btn btn-ghost btn-sm" data-r="next">${tr('التالي ←', 'Suiv. →')}</button></div>
      <div class="rc-sel" id="rcSel" hidden><button type="button" data-s="hl">🖍 ${tr('ظلّل', 'Surligner')}</button><button type="button" data-s="quote">❝ ${tr('اقتباس', 'Citation')}</button><button type="button" data-s="note">✍️ ${tr('ملاحظة', 'Note')}</button><button type="button" data-s="vocab">🔤 ${tr('مفردة', 'Mot')}</button><button type="button" data-s="ask">🤖 ${tr('اشرح', 'Expliquer')}</button></div>
</div>`;
    const page = $('#rcPage'), where = $('#rcWhere'), pos = $('#rcPos'), barI = root.querySelector('#rcBar i');
    let doc = null, pdf = null, ch = 0, curText = '', saveT = null, chars = b.chars || null;
    const setBar = () => { const f = this.pct(b); barI.style.width = Math.round(100 * f) + '%'; where.textContent = this.where(b).replace(/<[^>]+>/g, ''); };
    const applyHl = () => { (S2.hl[id] || []).filter((h) => h.c === ch).forEach((h) => { const w = document.createTreeWalker(page, NodeFilter.SHOW_TEXT); let nd; while ((nd = w.nextNode())) { const i = nd.nodeValue.indexOf(h.text); if (i >= 0) { const r = document.createRange(); r.setStart(nd, i); r.setEnd(nd, i + h.text.length); const m = document.createElement('mark'); m.className = 'rc-hl'; try { r.surroundContents(m); } catch (e) {} break; } } }); };
    /* ---- EPUB / TXT ---- */
    const flowPct = () => { const max = page.scrollHeight - page.clientHeight, f = max > 0 ? page.scrollTop / max : 1; if (!chars) return (ch + f) / doc.n; const tot = chars.reduce((a, x) => a + x, 0) || 1, before = chars.slice(0, ch).reduce((a, x) => a + x, 0); return (before + f * chars[ch]) / tot; };
    const openCh = async (i, frac = 0, find) => {
      ch = Math.max(0, Math.min(doc.n - 1, i)); page.innerHTML = '<div class="en-loading"><span class="spin"></span></div>';
      page.innerHTML = (await doc.read(ch)) || `<p class="muted">${tr('(صفحة فارغة)', '(vide)')}</p>`; curText = page.textContent.replace(/\s+/g, ' ').trim();
      applyHl(); b.chTitle = doc.title_of(ch) || page.querySelector('h1,h2,h3')?.textContent?.trim()?.slice(0, 60) || tr(`فصل ${RC.n(ch + 1)}`, `Chap. ${ch + 1}`);
      pos.textContent = `${RC.n(ch + 1)} / ${RC.n(doc.n)}`;
      requestAnimationFrame(() => {
        if (find) { const w = document.createTreeWalker(page, NodeFilter.SHOW_TEXT); let nd; while ((nd = w.nextNode())) { const k = nd.nodeValue.indexOf(find); if (k >= 0) { const r = document.createRange(); r.setStart(nd, k); r.setEnd(nd, k + find.length); const m = document.createElement('mark'); m.className = 'rc-find'; try { r.surroundContents(m); m.scrollIntoView({ block: 'center' }); } catch (e) {} break; } } }
        else page.scrollTop = frac * (page.scrollHeight - page.clientHeight);
        b.loc = { c: ch, f: frac }; b.pct = flowPct(); this.save(); setBar();
      });
    };
    /* ---- PDF ---- */
    let pdfZoom = 1, rendering = false, pdfTexts = {};
    const pdfText = async (n) => { if (pdfTexts[n] !== undefined) return pdfTexts[n]; const pg = await pdf.getPage(n), tc = await pg.getTextContent(); return pdfTexts[n] = tc.items.map((x) => x.str + (x.hasEOL ? '\n' : ' ')).join('').replace(/[ \t]+/g, ' ').trim(); };
    const openPdf = async (n, showText) => {
      if (rendering) return; rendering = true;
      n = Math.max(1, Math.min(pdf.numPages, n)); b.cur = n; seen.add(n);
      const pg = await pdf.getPage(n), w = page.clientWidth - 8, vp0 = pg.getViewport({ scale: 1 }), sc = (w / vp0.width) * pdfZoom, vp = pg.getViewport({ scale: sc }), dpr = Math.min(2, window.devicePixelRatio || 1);
      const cv = document.createElement('canvas'); cv.width = Math.floor(vp.width * dpr); cv.height = Math.floor(vp.height * dpr); cv.style.width = Math.floor(vp.width) + 'px'; cv.className = 'rc-cv';
      await pg.render({ canvasContext: cv.getContext('2d'), viewport: vp, transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : null }).promise;
      curText = await pdfText(n);
      page.innerHTML = ''; page.appendChild(cv);
      page.insertAdjacentHTML('beforeend', `<details class="rc-ptext" ${showText ? 'open' : ''}><summary>📄 ${tr('نص الصفحة (للتظليل والاقتباس والبحث)', 'Texte de la page')}</summary><div dir="auto">${curText ? esc(curText).replace(/\n/g, '<br>') : `<span class="muted">${tr('لا نص قابل للاستخراج (صفحة مصوّرة)', 'Page scannée')}</span>`}</div></details>`);
      applyHlPdf(); pos.textContent = `${RC.n(n)} / ${RC.n(pdf.numPages)}`; page.scrollTop = 0; this.save(); setBar(); rendering = false;
    };
    const applyHlPdf = () => { const box = page.querySelector('.rc-ptext div'); if (!box) return; (S2.hl[id] || []).filter((h) => h.c === b.cur).forEach((h) => { box.innerHTML = box.innerHTML.replace(esc(h.text), `<mark class="rc-hl">${esc(h.text)}</mark>`); }); };
    try {
      if (b.type === 'pdf') { const lib = await this.pdfLib(); pdf = await lib.getDocument({ data: buf }).promise; if (!b.pages) { b.pages = pdf.numPages; } await openPdf(b.cur || 1); }
      else {
        doc = b.type === 'epub' ? await this.epub(buf) : this.txtBook(buf);
        if (!chars) { chars = []; for (let i = 0; i < doc.n; i++) chars.push((await doc.plain(i)).length); b.chars = chars; this.save(); }
        await openCh(b.loc?.c || 0, b.loc?.f || 0);
        page.addEventListener('scroll', () => { clearTimeout(saveT); saveT = setTimeout(() => { const max = page.scrollHeight - page.clientHeight; b.loc = { c: ch, f: max > 0 ? page.scrollTop / max : 0 }; b.pct = flowPct(); this.save(); setBar(); }, 400); }, { passive: true });
      }
    } catch (e) { page.innerHTML = `<p class="qa-warn">${tr('تعذّر فتح الكتاب على هذا الجهاز. إن كان PDF فقد يحتاج اتصالاً أول مرة لتحميل القارئ.', 'Impossible d’ouvrir ce livre.')}</p>`; return; }
    const loc = () => (b.type === 'pdf' ? tr(`ص ${b.cur}`, `p. ${b.cur}`) : b.chTitle || tr(`فصل ${ch + 1}`, `ch. ${ch + 1}`));
    const sel = $('#rcSel'); let selText = '';
    const onSel = () => { const s = window.getSelection(), t2 = s && !s.isCollapsed && page.contains(s.anchorNode) ? s.toString().trim() : ''; selText = t2.slice(0, 2000); sel.hidden = !selText; };
    document.addEventListener('selectionchange', onSel); onLeave(() => document.removeEventListener('selectionchange', onSel));
    const prefs = () => UI.modal({ title: 'Aa ' + tr('راحة القراءة', 'Confort de lecture'), body: `<div class="field"><label>${tr('حجم الخط', 'Taille')}</label><div class="chips">${[15, 17, 19, 22, 25].map((v) => `<button type="button" class="chip sm" data-p="fs" data-v="${v}" aria-pressed="${P.fs === v}">${RC.n(v)}</button>`).join('')}</div></div>
      <div class="field"><label>${tr('تباعد الأسطر', 'Interligne')}</label><div class="chips">${[1.6, 1.95, 2.3].map((v) => `<button type="button" class="chip sm" data-p="lh" data-v="${v}" aria-pressed="${P.lh === v}">${v}</button>`).join('')}</div></div>
      <div class="field"><label>${tr('الخلفية', 'Fond')}</label><div class="chips">${[['paper', 'ورقي'], ['sepia', 'بُنّي'], ['night', 'ليلي'], ['white', 'أبيض']].map(([v, l]) => `<button type="button" class="chip sm" data-p="th" data-v="${v}" aria-pressed="${P.th === v}">${l}</button>`).join('')}</div></div>
      <div class="field"><label>${tr('الخط', 'Police')}</label><div class="chips">${[['amiri', 'أميري'], ['sans', 'عادي']].map(([v, l]) => `<button type="button" class="chip sm" data-p="ff" data-v="${v}" aria-pressed="${P.ff === v}">${l}</button>`).join('')}</div></div>
      ${b.type === 'pdf' ? `<div class="field"><label>${tr('تكبير الصفحة', 'Zoom')}</label><div class="chips">${[1, 1.4, 1.8].map((v) => `<button type="button" class="chip sm" data-p="z" data-v="${v}" aria-pressed="${pdfZoom === v}">${v}×</button>`).join('')}</div></div>` : ''}`,
      onMount: (m) => m.addEventListener('click', (e) => { const c = e.target.closest('[data-p]'); if (!c) return; const k = c.dataset.p, v = isNaN(+c.dataset.v) ? c.dataset.v : +c.dataset.v; $$(`[data-p="${k}"]`, m).forEach((x) => x.setAttribute('aria-pressed', x === c)); if (k === 'z') { pdfZoom = v; openPdf(b.cur); return; } P[k] = v; this.save(); const r = root.querySelector('.rc-reader'); r.className = `rc-reader ${theme()} rc-ff-${P.ff}`; r.style.setProperty('--rfs', P.fs + 'px'); r.style.setProperty('--rlh', P.lh); }) });
    const search = () => UI.modal({ title: '🔎 ' + tr('ابحث في الكتاب', 'Rechercher'), body: `<div class="sr-ain"><input class="input" id="rsQ" dir="auto" placeholder="${tr('كلمة أو عبارة', 'Mot ou phrase')}"><button type="button" class="btn btn-primary" id="rsGo">🔎</button></div><div id="rsR" class="rc-sres"></div>`,
      onMount: (m) => {
        const go = async () => {
          const q = m.querySelector('#rsQ').value.trim(); if (q.length < 2) return; const out = m.querySelector('#rsR'); out.innerHTML = '<div class="en-loading"><span class="spin"></span></div>'; const res = [];
          const nq = q.toLowerCase(), N = b.type === 'pdf' ? pdf.numPages : doc.n;
          for (let i = 0; i < N && res.length < 60; i++) { const T = b.type === 'pdf' ? await pdfText(i + 1) : await doc.plain(i), low = T.toLowerCase(); let k = low.indexOf(nq); while (k >= 0 && res.length < 60) { res.push({ i, k, s: T.slice(Math.max(0, k - 50), k + q.length + 50) }); k = low.indexOf(nq, k + q.length); } }
          out.innerHTML = res.length ? `<p class="hint">${tr(`${RC.n(res.length)} نتيجة`, `${res.length} résultat(s)`)}</p>` + res.map((r, j) => `<button type="button" class="rc-sr" data-j="${j}"><small>${b.type === 'pdf' ? tr(`ص ${RC.n(r.i + 1)}`, `p. ${r.i + 1}`) : esc(doc.title_of(r.i) || tr(`فصل ${RC.n(r.i + 1)}`, `ch. ${r.i + 1}`))}</small>…${esc(r.s).replace(new RegExp(esc(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), (x) => `<mark>${x}</mark>`)}…</button>`).join('') : `<p class="muted">${tr('لا نتائج', 'Aucun résultat')}</p>`;
          out.onclick = (e) => { const x = e.target.closest('[data-j]'); if (!x) return; const r = res[+x.dataset.j]; (m.closest('.overlay') || m).querySelector('[data-x]')?.click(); if (b.type === 'pdf') openPdf(r.i + 1, true); else openCh(r.i, 0, q); };
        };
        m.querySelector('#rsGo').onclick = go; m.querySelector('#rsQ').addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); }); setTimeout(() => m.querySelector('#rsQ').focus(), 50);
      } });
    const toc = () => { const marks = S2.marks[id] || []; UI.modal({ title: '☰ ' + tr('المحتويات والعلامات', 'Sommaire et signets'), body: `${marks.length ? `<h4>🔖 ${tr('علاماتي', 'Mes signets')}</h4><div class="card list">${marks.map((m2, j) => `<button type="button" class="row" data-mk="${j}"><span class="ri">🔖</span><div class="rt"><b>${esc(m2.t)}</b><span>${new Date(m2.at).toLocaleDateString(lang() === 'ar' ? 'ar' : 'fr')}</span></div></button>`).join('')}</div>` : ''}
      ${b.type !== 'pdf' ? `<h4>📑 ${tr('الفصول', 'Chapitres')}</h4><div class="card list rc-toc">${Array.from({ length: doc.n }, (_, i) => `<button type="button" class="row ${i === ch ? 'on' : ''}" data-ch="${i}"><span class="ri num">${RC.n(i + 1)}</span><div class="rt"><b>${esc(doc.title_of(i) || tr(`فصل ${RC.n(i + 1)}`, `Chapitre ${i + 1}`))}</b></div></button>`).join('')}</div>` : `<div class="field"><label>${tr('اذهب إلى صفحة', 'Aller à la page')}</label><div class="sr-ain"><input class="input num" type="number" id="rgP" min="1" max="${pdf.numPages}" value="${b.cur}"><button type="button" class="btn btn-primary" data-gp>←</button></div></div>`}`,
      onMount: (m) => m.addEventListener('click', (e) => { const c = e.target.closest('[data-ch]'), k = e.target.closest('[data-mk]'), gp = e.target.closest('[data-gp]'); const close = () => (m.closest('.overlay') || m).querySelector('[data-x]')?.click(); if (c) { close(); openCh(+c.dataset.ch, 0); } if (k) { const l = marks[+k.dataset.mk].loc; close(); if (b.type === 'pdf') openPdf(l); else openCh(l.c, l.f); } if (gp) { close(); openPdf(+m.querySelector('#rgP').value || 1); } }) }); };
    root.onclick = (e) => {
      const r = e.target.closest('[data-r]'), s = e.target.closest('[data-s]');
      if (r) switch (r.dataset.r) {
        case 'prev': b.type === 'pdf' ? openPdf(b.cur - 1) : (page.scrollTop > 40 ? page.scrollBy({ top: -page.clientHeight * 0.9, behavior: 'smooth' }) : ch > 0 && openCh(ch - 1, 1)); break;
        case 'next': if (b.type === 'pdf') openPdf(b.cur + 1); else if (page.scrollTop + page.clientHeight < page.scrollHeight - 30) page.scrollBy({ top: page.clientHeight * 0.9, behavior: 'smooth' }); else if (ch < doc.n - 1) openCh(ch + 1, 0); else { b.pct = 1; this.save(); setBar(); UI.toast(tr('وصلت إلى نهاية الكتاب 🎉', 'Fin du livre 🎉')); } break;
        case 'mark': { const L = S2.marks[id] = S2.marks[id] || [], l = b.type === 'pdf' ? b.cur : { ...b.loc }; L.unshift({ loc: l, t: `${loc()} · ${(b.type === 'pdf' ? curText : curText).slice(0, 40)}…`, at: Date.now() }); this.save(); UI.toast(tr('🔖 حُفظت العلامة', '🔖 Signet ajouté')); break; }
        case 'search': search(); break; case 'toc': toc(); break; case 'prefs': prefs(); break;
        case 'ask': this.ask(b, curText, loc()); break;
      }
      if (s && selText) {
        const k = s.dataset.s;
        if (k === 'hl') { (S2.hl[id] = S2.hl[id] || []).push({ c: b.type === 'pdf' ? b.cur : ch, text: selText, at: Date.now() }); this.save(); window.getSelection().removeAllRanges(); if (b.type === 'pdf') applyHlPdf(); else applyHl(); UI.toast('🖍 ✓'); }
        if (k === 'quote') { this.addNote(id, 'quote', `«${selText}»`, loc()); UI.toast(tr('❝ حُفظ الاقتباس بنصه من الكتاب', '❝ Citation enregistrée')); }
        if (k === 'note') this.noteModal(id, 'idea', '', loc(), () => {});
        if (k === 'vocab') this.noteModal(id, 'vocab', `${selText}: `, loc(), () => {});
        if (k === 'ask') this.ask(b, selText, loc(), true);
        sel.hidden = true;
      }
    };
    root.querySelector('.rc-reader').classList.add(`rc-ff-${P.ff}`);
    window.addEventListener('keydown', function kd(e) { if (!$('#rcPage')) { window.removeEventListener('keydown', kd); return; } if (e.target.matches('input,textarea')) return; if (e.key === 'ArrowLeft') root.querySelector(lang() === 'ar' ? '[data-r="next"]' : '[data-r="prev"]').click(); if (e.key === 'ArrowRight') root.querySelector(lang() === 'ar' ? '[data-r="prev"]' : '[data-r="next"]').click(); });
  },

  /* ---------- مساعد القارئ (اختياري، عند الطلب فقط) ---------- */
  ask(b, passage = '', where = '', isSel = false) {
    const S2 = this.load(), notes = b ? S2.notes.filter((n) => n.b === b.id).slice(0, 25).map((n) => `[${RC.L(this.NT[n.k][0])}] ${n.t}`) : [];
    const has = passage && passage.trim().length > 20, hist = [];
    const sys = `أنت «مساعد القارئ» في نادي القارئ بتطبيق ارتقِ: تساعد القارئ على الفهم ولا تقرأ عنه.
قواعد دقة صارمة:
1) ${has ? `اعتمد على «النص المتاح» أدناه (${isSel ? 'مقطع اختاره القارئ' : 'الصفحة/الفصل الحالي'} فقط — ليس الكتاب كله). لا تدّعِ أنك قرأت الكتاب كاملاً.` : 'لا يتوفر لديك نص الكتاب. إن سُئلت عن محتواه فقل ذلك بوضوح، واطلب من القارئ لصق المقطع أو الاعتماد على ملاحظاته.'}
2) لا تخترع اقتباسات ولا تنسب كلاماً للمؤلف دون دليل من النص المتاح. عند النقل من النص ضعه بين «» وصرّح أنه من النص.
3) افصل بوضوح بين «ما يقوله الكتاب» و«شرحي/رأيي» بعناوين صريحة.
4) إن لم تجد الجواب في النص المتاح فقل: «هذا غير موجود في المقطع المتاح».
5) اكتب بعربية سهلة (أو بلغة القارئ)، بإيجاز ووضوح وتنظيم Markdown، وبأمثلة عملية عند الشرح.
الكتاب: ${b ? `«${b.t}»${b.a ? ` لـ ${b.a}` : ''} (${this.catName(b.cat)})${where ? ` — الموضع: ${where}` : ''}` : 'غير محدد'}.
${has ? `النص المتاح:\n"""\n${passage.slice(0, 9000)}\n"""` : ''}
${notes.length ? `ملاحظات القارئ على هذا الكتاب (من كتابته هو):\n${notes.join('\n')}` : ''}`;
    const chips = [['اشرح ببساطة', 'اشرح لي هذا المقطع بعربية بسيطة.'], ['المفردات والمفاهيم', 'وضّح الكلمات والمفاهيم الصعبة في هذا المقطع.'], ['مثال عملي', 'اشرح الفكرة الأساسية بمثال عملي من الحياة.'], ['أسئلة للفهم', 'اطرح عليّ 4 أسئلة لفهم المقطع، والإجابات في آخر الرد.'], ['ملخص قصير', 'لخّص المقطع المتاح في 5 نقاط، وبيّن أنه ملخص للمقطع لا للكتاب.'], ['اربط بالفصول', 'اربط هذا بما سجّلته من ملاحظات عن الفصول السابقة.'], ['تمارين مراجعة', 'أعطني 3 تمارين مراجعة قصيرة.'], ['ناقشني', 'ناقشني في الفكرة الأساسية: اطرح رأياً مخالفاً بأدب واسألني رأيي.'], ['إلى أفعال', 'حوّل أفكار هذا المقطع إلى 3 أفعال عملية أبدأ بها هذا الأسبوع.']];
    UI.modal({ title: `🤖 ${tr('مساعد القارئ', 'Assistant de lecture')}`, className: 'sr-askm',
      body: `${has ? `<details class="rc-ctx"><summary>${tr(`النص الذي سيعتمد عليه (${RC.n(Math.min(passage.length, 9000))} حرفاً — ${isSel ? 'تحديدك' : 'الموضع الحالي'} فقط)`, 'Texte utilisé')}</summary><p dir="auto">${esc(passage.slice(0, 600))}${passage.length > 600 ? '…' : ''}</p></details>` : `<textarea class="input" id="raP" rows="3" dir="auto" placeholder="${tr('للكتب الورقية: الصق هنا فقرة تريد شرحها (اختياري)', 'Collez un passage (optionnel)')}"></textarea>`}
        <div class="sr-chat" id="raC"><p class="muted sm">${tr('يساعدك على الفهم ولا يغني عن القراءة. لا يخترع اقتباسات، ويفصل بين كلام الكتاب وشرحه.', 'Il aide à comprendre ; il n’invente pas de citations.')}</p></div>
        <div class="chip-row sr-achips">${chips.map(([l, q]) => `<button type="button" class="chip sm" data-q="${esc(q)}">${l}</button>`).join('')}</div>
        <div class="sr-ain"><textarea class="input" id="raQ" rows="2" dir="auto" placeholder="${tr('سؤالك…', 'Votre question…')}"></textarea><button type="button" class="btn btn-primary" id="raS">${ic('chev', 20, lang() === 'ar' ? 'class="flip"' : '')}</button></div>
        ${AI.hasKey() ? '' : `<p class="hint">${tr('يحتاج مفتاح Gemini المجاني (من صفحة صاحبي). القراءة وكل الميزات الأخرى تعمل دونه.', 'Clé Gemini requise.')}</p>`}`,
      onMount: (m) => {
        const chat = m.querySelector('#raC'), inp = m.querySelector('#raQ'), btn = m.querySelector('#raS'); let s2 = sys;
        const send = async (text) => {
          text = String(text || '').trim(); if (!text || btn.disabled) return;
          if (!AI.hasKey()) { UI.toast(tr('أضف مفتاح Gemini من صفحة صاحبي', 'Ajoutez votre clé Gemini'), 'error'); return; }
          const pasted = m.querySelector('#raP')?.value?.trim(); if (pasted && !hist.length) s2 = sys.replace('لا يتوفر لديك نص الكتاب.', 'لا يتوفر نص الكتاب كاملاً، لكن القارئ لصق مقطعاً:') + `\nالمقطع الذي لصقه القارئ:\n"""\n${pasted.slice(0, 6000)}\n"""`;
          if (!hist.length) chat.innerHTML = '';
          hist.push({ role: 'user', text }); chat.insertAdjacentHTML('beforeend', `<div class="sr-m user">${esc(text)}</div>`);
          const box = document.createElement('div'); box.className = 'sr-m model'; box.innerHTML = '<span class="spin"></span>'; chat.appendChild(box); inp.value = ''; btn.disabled = true;
          try { let acc = ''; const out = await AI.generate({ tool: 'read', system: s2, messages: hist.slice(-10).map((x) => ({ role: x.role, text: x.text })), onDelta: (d) => { acc += d; box.innerHTML = `<div class="md">${MD.render(acc)}</div>`; chat.scrollTop = chat.scrollHeight; } }); const txt = out || acc; hist.push({ role: 'model', text: txt }); box.innerHTML = `<div class="md">${MD.render(txt)}</div><button type="button" class="chip sm rc-keep">💾 ${tr('احفظ في دفتر المعرفة', 'Garder')}</button>`; box.querySelector('.rc-keep').onclick = () => { this.addNote(b?.id || '', 'reflect', `🤖 ${txt.slice(0, 1500)}`, where, 'ai'); UI.toast(tr('حُفظ ✓ (موسوم كشرح من المساعد)', 'Gardé ✓')); }; if (/أسئلة|تمارين/.test(text)) this.ev('test'); }
          catch (e) { hist.pop(); box.remove(); chat.lastElementChild?.remove(); if (e?.kind !== 'douro') UI.toast(e?.kind === 'nokey' ? tr('أضف مفتاح Gemini', 'Clé requise') : (e?.message || tr('الخدمة غير متاحة الآن', 'Service indisponible')), 'error'); }
          btn.disabled = false; chat.scrollTop = chat.scrollHeight;
        };
        btn.onclick = () => send(inp.value); inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(inp.value); } });
        m.querySelector('.sr-achips').addEventListener('click', (e) => { const c = e.target.closest('[data-q]'); if (c) send(c.dataset.q); });
      } });
  },

  /* ---------- دفتر المعرفة ---------- */
  notebook(root, pre) {
    const S2 = this.load(); let q = '', k = pre || '', bk = '';
    const all = () => S2.notes.filter((n) => (!k || n.k === k) && (!bk || n.b === bk) && (!q || n.t.toLowerCase().includes(q.toLowerCase())));
    const exp = (ext) => { const L = all(), byB = {}; L.forEach((n) => { (byB[n.b || ''] = byB[n.b || ''] || []).push(n); }); const txt = `# ${tr('دفتر المعرفة — نادي القارئ', 'Carnet de savoir')}\n\n` + Object.entries(byB).map(([id, ns]) => { const b = this.book(id); return `## ${b ? `${b.t}${b.a ? ' — ' + b.a : ''}` : tr('ملاحظات عامة', 'Notes générales')}\n\n` + ns.map((n) => `- ${this.NT[n.k][1]} **${RC.L(this.NT[n.k][0])}**${n.loc ? ` (${n.loc})` : ''}: ${n.t.replace(/\n/g, '\n  ')}`).join('\n'); }).join('\n\n'); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: ext === 'md' ? 'text/markdown;charset=utf-8' : 'text/plain;charset=utf-8' })); a.download = `knowledge-notebook.${ext}`; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); };
    const draw = () => {
      root.innerHTML = `${pageHead('📓 ' + tr('دفتر المعرفة', 'Carnet de savoir'), tr('مكتبتك المعرفية الشخصية', 'Votre bibliothèque de savoir'), this.R)}
        <div class="sr-ain"><input class="input" type="search" id="rnS" dir="auto" placeholder="🔎 ${tr('ابحث في معرفتك', 'Rechercher')}" value="${esc(q)}"><button type="button" class="btn btn-primary" data-nb="add">➕</button></div>
        <div class="m-modes"><button type="button" class="chip sm" data-k="" aria-pressed="${!k}">${tr('الكل', 'Tout')} ${RC.n(S2.notes.length)}</button>${Object.entries(this.NT).map(([kk, v]) => { const c = S2.notes.filter((n) => n.k === kk).length; return c ? `<button type="button" class="chip sm" data-k="${kk}" aria-pressed="${k === kk}">${v[1]} ${RC.L(v[0])} ${RC.n(c)}</button>` : ''; }).join('')}</div>
        <div class="rc-two"><select class="input" id="rnB"><option value="">${tr('كل الكتب', 'Tous les livres')}</option>${S2.books.filter((b) => S2.notes.some((n) => n.b === b.id)).map((b) => `<option value="${b.id}" ${bk === b.id ? 'selected' : ''}>${esc(b.t)}</option>`).join('')}</select><div class="sr-ntools" style="margin:0"><button type="button" class="chip" data-nb="md">⬇️ .md</button><button type="button" class="chip" data-nb="txt">⬇️ .txt</button><button type="button" class="chip" data-nb="connect">🔗 ${tr('اربط فكرتين', 'Relier')}</button></div></div>
        <div class="rc-notes"></div>`;
      list();
    };
    /* عرض تدريجي: 60 ملاحظة ثم المزيد عند الاقتراب من آخر القائمة — يبقى سريعاً مع آلاف الملاحظات */
    const PAGE = 60; let cur = [], shown = 0;
    const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => { if (es.some((x) => x.isIntersecting)) more(); }, { rootMargin: '600px' }) : null;
    onLeave(() => io?.disconnect());
    const more = () => {
      const box = root.querySelector('.rc-notes'); if (!box) return;
      box.querySelector('.rc-more-s')?.remove();
      const n = io ? PAGE : cur.length, next = cur.slice(shown, shown + n);
      box.insertAdjacentHTML('beforeend', next.map((x) => this.noteHtml(x)).join('')); shown += next.length;
      if (shown < cur.length) { box.insertAdjacentHTML('beforeend', '<i class="rc-more-s" aria-hidden="true" style="display:block;height:1px"></i>'); io.observe(box.lastElementChild); }
    };
    const list = () => {
      const box = root.querySelector('.rc-notes'); if (!box) return;
      cur = all(); shown = 0; io?.disconnect();
      if (!cur.length) { box.innerHTML = `<div class="card pad sr-empty"><span>📓</span><p>${q ? tr('لا نتائج', 'Aucun résultat') : tr('دفترك فارغ. أثناء القراءة: ظلّل واحفظ الاقتباسات والأفكار، وبعد الجلسة أجب عن سؤال تأمّل واحد.', 'Carnet vide.')}</p></div>`; return; }
      box.innerHTML = ''; more();
    };
    let deb = null; onLeave(() => clearTimeout(deb));
    root.oninput = (e) => { if (e.target.id === 'rnS') { q = e.target.value; clearTimeout(deb); deb = setTimeout(list, 120); } };
    root.onchange = (e) => { if (e.target.id === 'rnB') { bk = e.target.value; draw(); } };
    root.onclick = (e) => {
      const c = e.target.closest('[data-k]'); if (c && c.closest('.m-modes')) { k = c.dataset.k; draw(); return; }
      const x = e.target.closest('[data-nb]');
      if (x) { if (x.dataset.nb === 'add') this.noteModal('', 'idea', '', '', draw); if (x.dataset.nb === 'md' || x.dataset.nb === 'txt') exp(x.dataset.nb); if (x.dataset.nb === 'connect') this.connect(draw); return; }
      const nb = e.target.closest('[data-n]'); if (nb) this.noteAction(nb, draw);
    };
    draw();
  },
  /* تحدي الربط: فكرتان من كتابين مختلفين من ملاحظاتك */
  connect(after) {
    const S2 = this.load(), ideas = S2.notes.filter((n) => n.b && ['idea', 'lesson', 'quote'].includes(n.k));
    const books = [...new Set(ideas.map((n) => n.b))];
    if (books.length < 2) { UI.toast(tr('تحتاج أفكاراً من كتابين مختلفين على الأقل', 'Il faut des idées de deux livres'), 'error'); return; }
    const sh = (a) => a.sort(() => Math.random() - 0.5), [b1, b2] = sh(books.slice()), i1 = sh(ideas.filter((n) => n.b === b1))[0], i2 = sh(ideas.filter((n) => n.b === b2))[0];
    UI.modal({ title: '🔗 ' + tr('اربط بين فكرتين', 'Relier deux idées'), body: `<div class="rc-note"><div class="rc-nm"><span>${esc(this.book(b1)?.t || '')}</span></div><p>${esc(i1.t)}</p></div><div class="rc-note"><div class="rc-nm"><span>${esc(this.book(b2)?.t || '')}</span></div><p>${esc(i2.t)}</p></div><div class="field"><label>${tr('ما العلاقة بينهما؟ (تكامل، تعارض، مثال، سبب ونتيجة…)', 'Quel lien ?')}</label><textarea class="input" id="rcX" rows="4" dir="auto"></textarea></div>`,
      actions: [{ label: tr('فكرتان أخريان', 'Autres') , onClick: () => setTimeout(() => this.connect(after), 50) }, { label: t('save'), cls: 'btn-primary', onClick: () => { const v = $('#rcX').value.trim(); if (v) { this.addNote('', 'connect', `${this.book(b1)?.t} ↔ ${this.book(b2)?.t}: ${v}`); UI.toast('🔗 ✓'); } after?.(); } }] });
  },

  /* ---------- تذكّر ما قرأت (مراجعة متباعدة) ---------- */
  review(root) {
    const S2 = this.load(), q = this.due().sort(() => Math.random() - 0.5).slice(0, 15); let i = 0, okc = 0;
    const head = pageHead('🔁 ' + tr('تذكّر ما قرأت', 'Se souvenir'), tr('أفكارك تعود إليك: غداً، ثم بعد 3 أيام، فأسبوع، فأسبوعين، فشهر', 'J+1, J+3, J+7, J+14, J+30'), this.R);
    const draw = () => {
      if (i >= q.length) { if (q.length) { UI.confetti(.4); } root.innerHTML = `${head}<div class="card pad sr-empty"><span>🌿</span><h2>${q.length ? tr(`تذكّرت ${RC.n(okc)} من ${RC.n(q.length)}`, `${okc}/${q.length}`) : tr('لا أفكار للمراجعة الآن', 'Rien à réviser')}</h2><p class="muted">${tr('الأفكار المهمة التي تسجّلها تعود هنا تلقائياً في أوقاتها.', 'Vos idées reviennent ici automatiquement.')}</p><a class="btn btn-primary" href="${this.R}">${tr('العودة', 'Retour')}</a></div>`; return; }
      const n = q[i], b = this.book(n.b), cue = this.cue(n);
      root.innerHTML = `${head}<div class="sr-qprog"><span>${RC.n(i + 1)} / ${RC.n(q.length)}</span><i style="--p:${Math.round(100 * i / q.length)}%"></i></div>
        <section class="card pad rise"><small class="sr-from">${this.NT[n.k][1]} ${RC.L(this.NT[n.k][0])} · ${esc(b?.t || tr('ملاحظة عامة', 'Note'))}${n.loc ? ' · ' + esc(String(n.loc)) : ''}</small>
        <p class="rc-cue">${cue ? esc(cue) : tr('تذكّر الفكرة التي سجّلتها هنا… ما هي؟ وكيف تشرحها؟', 'De quelle idée s’agit-il ?')}</p>
        <button type="button" class="btn btn-ghost btn-block" data-v="show">👁 ${tr('أظهر ملاحظتي بعد أن أتذكّر', 'Révéler')}</button><div class="rc-ans" hidden><p>${esc(n.t)}</p><div class="row-btns"><button type="button" class="btn btn-ghost btn-sm" data-v="0">✗ ${tr('نسيتها', 'Oubliée')}</button><button type="button" class="btn btn-ghost btn-sm" data-v="1">〰 ${tr('تذكّرت جزءاً', 'En partie')}</button><button type="button" class="btn btn-primary btn-sm" data-v="2">✓ ${tr('تذكّرتها', 'Je savais')}</button></div></div></section>`;
    };
    root.onclick = (e) => {
      const v = e.target.closest('[data-v]'); if (!v) return;
      if (v.dataset.v === 'show') { v.hidden = true; root.querySelector('.rc-ans').hidden = false; return; }
      const r = +v.dataset.v, n = q[i], s = n.srs; s.b = r === 2 ? Math.min(this.INT.length - 1, s.b + 1) : r === 1 ? s.b : 0; s.due = this.addDays(r === 0 ? 1 : this.INT[s.b]);
      if (r === 2) { okc++; S2.revOk = (S2.revOk || 0) + 1; S2.ev.push({ k: 'rev_ok', d: dayKey(), at: Date.now() }); }
      this.save(); this.checkBadges(); i++; draw();
    };
    draw();
  },

  /* ---------- التحديات (اختيارية) ---------- */
  challenges(root) {
    const S2 = this.load();
    const draw = () => {
      root.innerHTML = `${pageHead('🎯 ' + tr('تحديات القراءة', 'Défis de lecture'), tr('اختيارية تماماً — فعّل ما يناسبك وألغِ متى شئت', 'Optionnels'), this.R)}
        <div class="rc-chs">${Object.entries(this.CH).map(([k, v]) => { const a = S2.chal.act[k], pr = a ? this.chProgress(k, a) : null, n = S2.chal.done.filter((x) => x.k === k).length; return `<div class="rc-ch ${a ? 'on' : ''}"><span>${v[1]}</span><div><b>${RC.L(v[0])}</b><small>${RC.L(v[2])}${n ? ` · ✓ ${RC.n(n)}` : ''}</small>${a ? `${this.bar(Math.min(1, pr[0] / pr[1]))}<small class="num">${RC.n(Math.min(pr[0], pr[1]))}/${RC.n(pr[1])}</small>` : ''}</div>
          ${k === 'connect' ? `<button type="button" class="btn btn-ghost btn-sm" data-go="connect">${tr('ابدأ', 'Go')}</button>` : k === 'recall' ? `<a class="btn btn-ghost btn-sm" href="${this.R}/rev">${tr('ابدأ', 'Go')}</a>` : k === 'explain' ? `<button type="button" class="btn btn-ghost btn-sm" data-go="explain">${tr('ابدأ', 'Go')}</button>` : k === 'test' ? `<button type="button" class="btn btn-ghost btn-sm" data-go="test">${tr('ابدأ', 'Go')}</button>` : ''}
          <button type="button" class="chip sm" data-c="${k}" aria-pressed="${!!a}">${a ? tr('مفعّل', 'Actif') : tr('فعّل', 'Activer')}</button></div>`; }).join('')}</div>
        <p class="hint">${tr('لا يضيع شيء إن لم تُكمل تحدياً: ينتهي بهدوء وتبقى إنجازاتك.', 'Rien n’est perdu si un défi n’est pas terminé.')}</p>`;
    };
    root.onclick = (e) => {
      const c = e.target.closest('[data-c]'); if (c) { const k = c.dataset.c; if (S2.chal.act[k]) delete S2.chal.act[k]; else S2.chal.act[k] = { start: dayKey() }; this.save(); this.checkChallenges(); draw(); return; }
      const g = e.target.closest('[data-go]'); if (!g) return;
      if (g.dataset.go === 'connect') this.connect(draw);
      if (g.dataset.go === 'explain') { const ideas = S2.notes.filter((n) => ['idea', 'lesson'].includes(n.k)); const pick = ideas[Math.floor(Math.random() * ideas.length)]; UI.modal({ title: '🗣 ' + tr('اشرح الفكرة بأسلوبك', 'Expliquez avec vos mots'), body: `${pick ? `<div class="rc-note"><p>${esc(pick.t)}</p></div>` : `<p class="hint">${tr('اختر فكرة من آخر ما قرأت.', 'Choisissez une idée récente.')}</p>`}<textarea class="input" id="rxE" rows="5" dir="auto" placeholder="${tr('كأنك تشرحها لصديق…', 'Comme à un ami…')}"></textarea>`, actions: [{ label: t('save'), cls: 'btn-primary', onClick: () => { const v = $('#rxE').value.trim(); if (v) { this.addNote(pick?.b || '', 'reflect', v, '', 'explain'); UI.toast('✓'); } draw(); } }] }); }
      if (g.dataset.go === 'test') {
        const pool = S2.notes.filter((n) => n.b && ['idea', 'lesson', 'summary'].includes(n.k)).slice(0, 40);
        if (!pool.length) { UI.toast(tr('سجّل بعض الأفكار أولاً، أو اطلب أسئلة من مساعد القارئ داخل الكتاب', 'Ajoutez des idées d’abord'), 'error'); return; }
        const n = pool[Math.floor(Math.random() * pool.length)];
        UI.modal({ title: '🧩 ' + tr('اختبر فهمك', 'Testez votre compréhension'), body: `<p>${tr('من كتاب', 'Du livre')} «${esc(this.book(n.b)?.t || '')}»${n.loc ? ' · ' + esc(String(n.loc)) : ''}:</p><p class="rc-cue">${tr('ما الفكرة التي سجّلتها هنا؟ لماذا هي مهمة؟ وما مثالها؟', 'Quelle idée ? Pourquoi importante ?')}</p><textarea class="input" id="rxT" rows="4" dir="auto"></textarea><details><summary>${tr('أظهر ملاحظتي للمقارنة', 'Comparer')}</summary><p>${esc(n.t)}</p></details>`, actions: [{ label: tr('تم', 'Fait'), cls: 'btn-primary', onClick: () => { if ($('#rxT').value.trim()) { this.addNote(n.b, 'reflect', $('#rxT').value.trim(), n.loc, 'explain'); this.ev('test'); UI.toast('🧩 ✓'); } draw(); } }] });
      }
    };
    draw();
  },

  /* ---------- رحلتي: لوحة هادئة ---------- */
  dashboard(root) {
    const S2 = this.load(), lv = this.level(), done = S2.books.filter((b) => b.st === 'done').sort((a, b) => b.done - a.done);
    const mins = S2.sess.reduce((a, x) => a + x.min, 0), pages = S2.sess.reduce((a, x) => a + x.pg, 0), D = this.days();
    const last30 = []; for (let k = 29; k >= 0; k--) { const d = this.addDays(-k); last30.push(this.day(d).min); }
    const wk = last30.slice(-7), avg = Math.round(last30.reduce((a, x) => a + x, 0) / 30), maxW = Math.max(10, ...wk);
    const cats = new Set(S2.books.filter((b) => b.mins || b.cur || b.pct).map((b) => b.cat)), m = this.monthStats();
    root.innerHTML = `${pageHead('📊 ' + tr('رحلتي القرائية', 'Mon parcours'), '', this.R)}
      <section class="rc-journey rise">${this.LV.map((l, i) => `<div class="${i < lv.i ? 'ok' : i === lv.i ? 'cur' : ''}"><span>${l[3]}</span><small>${tr(l[1], l[2])}</small></div>`).join('<i></i>')}</section>
      <p class="hint" style="text-align:center">${tr(`${RC.n(lv.p)} نقطة. الملخصات والتأمّلات والتذكّر في المراجعة تعطي نقاطاً أكثر من عدد الصفحات.`, `${lv.p} points.`)}</p>
      <div class="sr-stats rise"><div><b class="num">${RC.n(done.length)}</b><span>${tr('كتاب أتممته', 'livres lus')}</span></div><div><b class="num">${RC.n(S2.books.filter((b) => b.st === 'reading').length)}</b><span>${tr('أقرؤه الآن', 'en cours')}</span></div><div><b class="num">${RC.n(pages)}</b><span>${tr('صفحة', 'pages')}</span></div>
        <div><b class="num">${RC.n(Math.round(mins / 60 * 10) / 10)}</b><span>${tr('ساعة قراءة', 'heures')}</span></div><div><b class="num">${RC.n(avg)}</b><span>${tr('دقيقة يومياً (30 يوماً)', 'min/jour')}</span></div><div><b class="num">${RC.n(this.streak())} / ${RC.n(S2.best || 0)}</b><span>${tr('السلسلة / الأفضل', 'série / record')}</span></div>
        <div><b class="num">${RC.n(cats.size)}</b><span>${tr('صنفاً استكشفته', 'catégories')}</span></div><div><b class="num">${RC.n(S2.notes.length)}</b><span>${tr('ملاحظة معرفية', 'notes')}</span></div><div><b class="num">${RC.n(S2.revOk || 0)}</b><span>${tr('فكرة تذكّرتها', 'idées retenues')}</span></div></div>
      <h3 class="sr-h3">${tr('هذا الأسبوع (دقائق)', 'Cette semaine (min)')}</h3><div class="card pad rc-week">${wk.map((v, i) => `<div><i style="height:${Math.round(100 * v / maxW)}%"></i><small>${RC.n(Math.round(v))}</small><em>${new Date(this.addDays(i - 6)).toLocaleDateString(lang() === 'ar' ? 'ar' : 'fr', { weekday: 'short' })}</em></div>`).join('')}</div>
      <p class="hint">${tr(`هذا الشهر: ${RC.n(m.pg)} صفحة في ${RC.n(m.days)} يوماً · ${RC.n(D.length)} يوم قراءة منذ البداية`, `Ce mois : ${m.pg} pages`)}</p>
      <h3 class="sr-h3">🏅 ${tr('الأوسمة', 'Badges')}</h3><div class="rc-badges">${Object.entries(this.BADGES).map(([k, v]) => `<div class="${S2.badges[k] ? 'on' : ''}" title="${esc(RC.L(v[2]))}"><span>${v[1]}</span><b>${RC.L(v[0])}</b><small>${RC.L(v[2])}</small></div>`).join('')}</div>
      <h3 class="sr-h3">📜 ${tr('خط الكتب التي أتممتها', 'Livres terminés')}</h3><div class="rc-tl">${done.map((b) => `<a href="${this.R}/b.${b.id}"><em>${new Date(b.done).toLocaleDateString(lang() === 'ar' ? 'ar' : 'fr')}</em><b>${esc(b.t)}</b><small>${esc(this.catName(b.cat))}${S2.notes.some((n) => n.b === b.id && n.k === 'summary') ? ' · 📝' : ''}</small></a>`).join('') || `<p class="muted">${tr('أول كتاب تتمّه سيظهر هنا ✨', 'Votre premier livre apparaîtra ici')}</p>`}</div>`;
  },

  /* ---------- ماذا أقرأ بعد؟ (اقتراحات قليلة ومدروسة) ---------- */
  recommend(root) {
    const S2 = this.load(), lv = this.level().i, owned = new Set(S2.books.map((b) => b.t.trim()));
    const read = S2.books.filter((b) => b.st === 'done'), explored = new Set(S2.books.map((b) => b.cat)), interests = S2.goal.interests.length ? S2.goal.interests : [...explored].filter((k) => this.CATALOG[k]);
    const want = S2.books.filter((b) => b.st === 'want').sort((a, b) => (interests.includes(b.cat) ? -1 : 0) - (interests.includes(a.cat) ? -1 : 0)).slice(0, 2);
    const diff = lv <= 1 ? 1 : lv <= 3 ? 2 : 3, picks = [];
    const tryCat = (k, why) => { (this.CATALOG[k] || []).filter(([t2, , d]) => !owned.has(t2) && d <= diff).forEach(([t2, a, d]) => { if (picks.length < 3 && !picks.some((p) => p.t === t2)) picks.push({ t: t2, a, k, why }); }); };
    interests.forEach((k) => tryCat(k, tr('من اهتماماتك', 'Vos intérêts')));
    if (read.length) tryCat(read[0].cat, tr(`لأنك أتممت «${read[0].t}»`, `Après « ${read[0].t} »`));
    Object.keys(this.CATALOG).filter((k) => !explored.has(k)).forEach((k) => tryCat(k, tr('لتستكشف صنفاً جديداً', 'Nouvelle catégorie')));
    root.innerHTML = `${pageHead('🧭 ' + tr('ماذا أقرأ بعد؟', 'Quel prochain livre ?'), tr('اختيارات قليلة ومدروسة، لا قائمة لا تنتهي', 'Peu de choix, bien choisis'), this.R)}
      ${want.length ? `<h3 class="sr-h3">🔖 ${tr('من قائمتك', 'Dans votre liste')}</h3><div class="rc-books">${want.map((b) => this.card(b)).join('')}</div>` : ''}
      <h3 class="sr-h3">✨ ${tr('اقتراحات تناسب مستواك', 'Suggestions')}</h3>
      ${picks.length ? `<div class="card list">${picks.map((p) => `<div class="row"><span class="ri">${this.catIco(p.k)}</span><div class="rt"><b>${esc(p.t)}</b><span>${esc(p.a)} · ${esc(this.catName(p.k))} · ${esc(p.why)}</span></div><a class="btn btn-ghost btn-sm" href="${this.R}/add.${encodeURIComponent(p.t)}|${encodeURIComponent(p.a)}|${p.k}">🔖 ${tr('أضف لقائمتي', 'À lire')}</a></div>`).join('')}</div>` : `<p class="muted">${tr('أضف اهتماماتك من ⚙️ في صفحة النادي لتحصل على اقتراحات.', 'Ajoutez vos intérêts.')}</p>`}
      <p class="hint">${tr('الاقتراحات عناوين معروفة فقط؛ احصل على الكتاب من مكتبتك أو من مصدر قانوني. يمكنك تعديل اهتماماتك من ⚙️.', 'Titres seulement : procurez-vous le livre légalement.')}</p>`;
  },
});
Mod.ready('read');
