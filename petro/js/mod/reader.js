/* Paper reader — paste any English text (an abstract, a paragraph of a paper, a procedure). Words from the built-in term lists
   are highlighted by type; tap a word for its meaning and add it to "My words". Everything stays in the browser. */
(function () {
  'use strict';
  const E = window.EL, { $, $$, esc } = E;
  let text = '';

  /** word → {ar, kind} from the vocabulary topics (kind = section code of the topic) */
  let LEX = null;
  function lex() {
    if (LEX) return LEX; LEX = new Map();
    E.data.vocab.topics.forEach(t => t.words.forEach(w => { const k = w[0].toLowerCase(); if (!LEX.has(k)) LEX.set(k, { ar: w[1], kind: t.level, topic: t.ar, en: w[0] }); }));
    return LEX;
  }
  /** candidate forms of a token: itself, simple de-inflections */
  const forms = w => { const f = [w]; if (w.endsWith('ies')) f.push(w.slice(0, -3) + 'y'); if (w.endsWith('es')) f.push(w.slice(0, -2)); if (w.endsWith('s')) f.push(w.slice(0, -1)); if (w.endsWith('ed')) { f.push(w.slice(0, -2)); f.push(w.slice(0, -1)); } if (w.endsWith('ing')) { f.push(w.slice(0, -3)); f.push(w.slice(0, -3) + 'e'); } if (w.endsWith('ly')) f.push(w.slice(0, -2)); return f; };
  const find = w => { const L = lex(); for (const f of forms(w.toLowerCase())) if (L.has(f)) return L.get(f); return null; };

  function analyze(t) {
    const L = lex(), multi = [...L.keys()].filter(k => k.includes(' ')).sort((a, b) => b.length - a.length);
    let html = '', i = 0; const found = new Map(), re = /[A-Za-z][A-Za-z'’-]*|[^A-Za-z]+/g; const parts = t.match(re) || [];
    const lower = t.toLowerCase();
    // multi-word terms first (e.g. "shear rate"): mark their spans
    const spans = []; multi.forEach(m => { let p = 0; while ((p = lower.indexOf(m, p)) >= 0) { const e = p + m.length; if (!/[a-z]/.test(lower[p - 1] || ' ') && !/[a-z]/.test(lower[e] || ' ') && !spans.some(s => p < s[1] && e > s[0])) spans.push([p, e, m]); p = e; } });
    spans.sort((a, b) => a[0] - b[0]);
    let pos = 0, si = 0;
    for (const part of parts) {
      const start = pos, end = pos + part.length; pos = end;
      const sp = spans.find(s => start >= s[0] && start < s[1]);
      if (sp) { if (start === sp[0]) { const info = L.get(sp[2]); found.set(sp[2], info); html += `<span class="rd k-${info.kind}" data-w="${esc(sp[2])}">${esc(t.slice(sp[0], sp[1]))}</span>`; } continue; }
      if (/^[A-Za-z]/.test(part)) { const info = find(part); if (info) { found.set(info.en.toLowerCase(), info); html += `<span class="rd k-${info.kind}" data-w="${esc(info.en.toLowerCase())}">${esc(part)}</span>`; } else html += esc(part); } else html += esc(part).replace(/\n/g, '<br>');
    }
    return { html, found };
  }

  function render() {
    $('#view').innerHTML = `<div class="card"><h2>📄 قارئ الأوراق العلمية · Paper reader</h2>
      <p class="muted">الصق أي نص إنجليزي (ملخّص ورقة، فقرة، إجراء مختبري). تُلوَّن المصطلحات التي في قوائم التطبيق، واضغط أي كلمة ملوّنة لترى معناها وتضيفها إلى «كلماتي». النص لا يغادر جهازك.</p>
      <textarea id="rd-in" dir="ltr" rows="7" style="width:100%;font-size:1rem;padding:10px;border-radius:12px" placeholder="Paste English text here…" aria-label="Text">${esc(text)}</textarea>
      <div class="row"><button class="primary" id="rd-go">🔍 حلّل النص · Analyze</button><button id="rd-sample">نص تجريبي · Sample</button><button id="rd-clear">مسح</button></div></div>
      <div id="rd-out"></div>`;
    $('#rd-go').onclick = () => { text = $('#rd-in').value; show(); };
    $('#rd-clear').onclick = () => { text = ''; render(); };
    $('#rd-sample').onclick = () => { text = E.data.numbers.sample || ''; render(); show(); };
    if (text) show();
  }

  function show() {
    const out = $('#rd-out'); if (!text.trim()) { out.innerHTML = ''; return; }
    const { html, found } = analyze(text);
    const legend = E.LEVELS.map(l => `<span class="rd k-${l}">${E.LEVEL_ICON[l]} ${E.LEVEL_AR[l]}</span>`).join(' ');
    const list = [...found.values()].sort((a, b) => a.en.localeCompare(b.en));
    out.innerHTML = `<div class="card"><div class="row">${legend}</div>
      <div class="en" dir="ltr" style="line-height:2;font-size:1.05rem;text-align:left">${html}</div>
      <div class="row"><button id="rd-say">🔊 اقرأ النص</button></div></div>
      <div class="card"><h3>المصطلحات الموجودة · Terms found (${list.length})</h3><div class="ex-list">${list.map(w => `<div class="ex-item"><span class="en" dir="ltr" style="flex:1"><b>${esc(w.en)}</b></span><span class="ar" style="text-align:end">${esc(w.ar)}</span>${E.sayBtn(w.en)}<button class="sm" data-add="${esc(w.en)}">⭐</button></div>`).join('')}</div></div>`;
    $('#rd-say').onclick = () => E.say(text.slice(0, 1500));
    $$('#rd-out [data-w]').forEach(b => b.onclick = () => { const info = lex().get(b.dataset.w); if (info) { E.say(info.en); E.toast(info.en + ' = ' + info.ar); } });
    $$('#rd-out [data-add]').forEach(b => b.onclick = () => { const w = list.find(x => x.en === b.dataset.add); if (!w || E.S.custom.some(c => c.en === w.en)) return E.toast('موجودة في كلماتي'); E.S.custom.push({ en: w.en, ar: w.ar, ex: '' }); E.save(); E.toast('أُضيفت إلى كلماتي ⭐'); });
  }

  E.mod.reader = { analyze, render };
  E.register('reader', 'قارئ الأوراق', '📄', render, 66);
})();
