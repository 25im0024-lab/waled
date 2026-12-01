/* "How do I say…?" — offline phrase finder. Type Arabic (or English) and get ready-made English phrases with audio.
   Index = phrases of the Work and Retail units, the Start-here phrases, interview questions/answers and every vocabulary word. */
(function () {
  'use strict';
  const E = window.EL, { $, $$, esc } = E;

  /* ---------- Arabic-friendly normalization ---------- */
  const SYN = [   // words people use for the same thing; every member is mapped to the first
    ['لزوجه', 'لزوجة', 'لزج', 'سماكه'],
    ['مائع', 'سائل', 'موائع', 'سوائل', 'مواد سائله'],
    ['بير', 'بئر', 'ابار', 'آبار'],
    ['مكمن', 'خزان', 'مكامن', 'خزانات', 'طبقه'],
    ['ضخ', 'حقن', 'يضخ', 'تضخيخ'],
    ['حفر', 'ثقب', 'حفاره', 'حفار'],
    ['تكسير', 'تصديع', 'تفتيت'],
    ['ضغط', 'ضغوط'],
    ['حراره', 'حرارة', 'سخونه', 'درجه'],
    ['سلامه', 'امان', 'امن'],
    ['بحث', 'دراسه', 'ابحاث', 'دراسات'],
    ['نتيجه', 'نتائج', 'ناتج'],
    ['فرضيه', 'افتراض', 'فرضية'],
    ['مشرف', 'استاذ', 'دكتور', 'بروفيسور'],
    ['ورقه', 'مقاله', 'بحث منشور', 'ورقة'],
    ['مراجعه', 'تحكيم', 'محكم', 'مراجع'],
    ['اعتذر', 'اعتذار', 'اسف', 'معذره', 'عذرا'],
    ['انتظر', 'انتظار', 'لحظه', 'دقيقه'],
    ['مرحبا', 'اهلا', 'سلام', 'تحيه'],
    ['شكرا', 'شكر', 'امتنان']
  ];
  const canon = {}; SYN.forEach(g => g.forEach(w => { canon[w] = g[0]; }));
  const norm = s => String(s || '').toLowerCase()
    .replace(/[ً-ْٰـ]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
  const stem = w => {                          // light stemming: drop the article / one-letter prefixes and plural-ish endings
    if (!/[؀-ۿ]/.test(w)) return w;
    let x = w.replace(/^(وال|بال|لل|فال|كال|ال)/, '');
    if (x.length > 4) x = x.replace(/^[وبلفك](?=.{4,})/, '');
    if (x.length > 4) x = x.replace(/(ات|ون|ين|ان|ها|هم|نا|ك|ي)$/, '');
    if (canon[x] || canon[w]) return canon[x] || canon[w];
    if (x.length >= 5) x = x.replace(/^[تيان](?=.{4,})/, '');   // verb prefixes: تنتظر / ينتظر / انتظر → نتظر
    return x;
  };
  const STOP = new Set(['اريد', 'اود', 'ابي', 'ابغي', 'ممكن', 'هل', 'كيف', 'اقول', 'قول', 'عندي', 'عندكم', 'لو', 'من', 'في', 'علي', 'الي', 'ان', 'انا', 'هذا', 'هذه', 'ما', 'ماذا', 'يعني', 'بدي', 'لازم', 'فضلك', 'عن', 'مع']);
  const tokens = (s, drop) => { let t = norm(s).split(' ').filter(Boolean); if (drop) { const k = t.filter(w => !STOP.has(w)); if (k.length) t = k; } return t.map(stem); };

  /* ---------- index ---------- */
  let INDEX = null;
  function build() {
    const out = [], seen = new Set();
    const add = (en, ar, kind, where, tip) => {
      const k = en.toLowerCase(); if (!en || !ar || seen.has(k + '|' + kind)) return; seen.add(k + '|' + kind);
      out.push({ en, ar, kind, where, tip: tip || '', tk: tokens(ar), te: norm(en).split(' ') });
    };
    const D = E.data;
    [['petro', 'الحقل والمختبر'], ['acad', 'الأكاديمي']].forEach(([id, lab]) => ((D[id] && D[id].units) || []).forEach(u => u.phrases.forEach(p => add(p[0], p[1], 0, lab + ' · ' + u.title[1], p[2]))));
    ((D.labtools && D.labtools.tools) || []).forEach(t => add(t.en, t.ar, 1, 'أدوات المختبر', t.use[1]));
    ((D.upgrade && D.upgrade.items) || []).forEach(i => i.up.forEach(u => add(u[0], u[1], 0, 'الأسلوب الأكاديمي · ' + D.upgrade.REG[u[2]], u[3])));
    ((D.vocab && D.vocab.topics) || []).forEach(t => t.words.forEach(w => add(w[0], w[1], 2, 'كلمات · ' + t.ar)));
    ['colloc', 'phrasal'].forEach(k => ((D.expressions || {})[k] || []).forEach(r => add(r[0], r[1], 1, 'عبارات · ' + (k === 'colloc' ? 'متلازمات' : 'أفعال مركّبة'))));
    return out;
  }

  /** search(q) → ranked hits (max 40). Every query word must be found (by prefix) in the Arabic or English text. */
  function search(q) {
    if (!INDEX) INDEX = build();
    const qt = tokens(q, true); if (!qt.length || norm(q).length < 2) return [];
    const latin = !/[\u0600-\u06FF]/.test(q), qe = norm(q);
    const hits = [];
    for (const r of INDEX) {
      let score = 0, n = 0;
      if (latin) { if (!r.te.length || !norm(r.en).includes(qe)) continue; score = 10 + (r.te[0] === qe.split(' ')[0] ? 3 : 0) - r.te.length * .1; n = qt.length; }
      else {
        for (const t of qt) {
          const exact = r.tk.includes(t), pre = !exact && r.tk.some(x => Math.min(x.length, t.length) >= 4 && (x.startsWith(t) || t.startsWith(x)));
          if (exact) { score += 3; n++; } else if (pre) { score += 1.5; n++; }
        }
        if (!n) continue;
        score -= r.tk.length * .05;
      }
      hits.push({ r, n, s: score - r.kind * 1.2 });
    }
    const best = Math.max(0, ...hits.map(h => h.n));              // all words matched if possible, else the best partial matches
    return hits.filter(h => h.n === best).sort((a, b) => b.s - a.s).slice(0, 40).map(h => h.r);
  }

  const TRY = ['مضخة', 'صمام', 'مفاعل', 'ميزان', 'مجهر', 'سلامة', 'حفر', 'مكمن', 'تقطير', 'بلاستيك', 'نتائج', 'فرضية'];
  function render() {
    $('#view').innerHTML = `<div class="card"><h2>🔎 كيف أقول…؟ · How do I say…?</h2>
      <p class="muted">اكتب بالعربي ما تريد قوله، فتظهر عبارات إنجليزية جاهزة مع الصوت. تعمل بدون إنترنت.</p>
      <input id="fq" type="search" dir="auto" autocomplete="off" inputmode="search" enterkeyhint="search" placeholder="مثال: مضخة، صمام، مفاعل، فرضية…" aria-label="ابحث" style="width:100%;font-size:1.1rem;padding:12px;border-radius:12px">
      <div class="row" id="fchips" style="margin-top:8px">${TRY.map(t => `<button class="chip" data-q="${t}">${t}</button>`).join('')}</div></div>
      <div id="fres"></div>`;
    const input = $('#fq'), res = $('#fres');
    const run = () => {
      const q = input.value.trim();
      if (!q) { res.innerHTML = ''; return; }
      const hits = search(q);
      res.innerHTML = hits.length
        ? `<div class="card"><p class="muted">${hits.length} نتيجة · اضغط 🔊 للاستماع</p><div class="ex-list">${hits.map(r => `<div class="ex-item" style="align-items:flex-start;flex-direction:column;gap:2px">
            <div class="row" dir="ltr" style="justify-content:space-between;align-items:center;width:100%;flex-wrap:nowrap;gap:8px"><b class="en" dir="ltr" style="text-align:left;flex:1">${esc(r.en)}</b>${E.sayBtn(r.en, 'big')}</div>
            <span class="ar" dir="rtl">${esc(r.ar)}</span><small class="muted" dir="rtl">${esc(r.where)}</small>${r.tip ? `<small class="muted en" dir="ltr" style="align-self:flex-end;text-align:left">💡 ${esc(r.tip)}</small>` : ''}</div>`).join('')}</div></div>`
        : `<div class="card"><p>لا توجد نتيجة لـ «${esc(q)}».</p><p class="muted">جرّب كلمة أبسط أو مرادفًا (مثلًا «ثمن» بدل «تكلفة»)، أو اكتب بالإنجليزية.</p></div>`;
    };
    let t = null; input.oninput = () => { clearTimeout(t); t = setTimeout(run, 120); };
    $$('#fchips [data-q]').forEach(b => b.onclick = () => { input.value = b.dataset.q; run(); input.focus(); });
    input.focus({ preventScroll: true });
  }

  E.mod.find = { search, render };
  E.register('find', 'كيف أقول؟', '🔎', render, 11);
})();
