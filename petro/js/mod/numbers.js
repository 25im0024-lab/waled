/* Numbers, units and symbols — how to SAY them in English (data + figures in talks and papers).
   Each row: [written form, spoken form, Arabic note]. The spoken form is what the voice reads. */
(function () {
  'use strict';
  const E = window.EL, { $, $$, esc, shuffle } = E;
  const D = E.data.numbers;
  let cat = D.cats[0].id;

  function landing() {
    const c = D.cats.find(x => x.id === cat), rows = D.rows.filter(r => r[3] === cat);
    $('#view').innerHTML = `<div class="card"><h2>🔢 الأرقام والوحدات والرموز · Say it</h2>
      <p class="muted">كيف تنطق الأرقام والوحدات والمعادلات في العروض والأوراق العلمية. اضغط 🔊 للاستماع. تمرين «اسمع واختر» يدرّب أذنك.</p>
      <div class="levels">${D.cats.map(x => `<button data-c="${x.id}" class="${cat === x.id ? 'on' : ''}"><b>${x.icon}</b><br><small>${esc(x.ar)}</small></button>`).join('')}</div>
      <div class="row"><span class="chip">${rows.length} عنصر</span><button class="primary" data-q="listen">🎧 اسمع واختر</button><button data-q="read">👁️ اقرأ واختر النطق</button></div></div>
      <div class="card"><div class="ex-list">${rows.map(r => `<div class="ex-item" style="align-items:flex-start;flex-direction:column;gap:2px">
        <div class="row" dir="ltr" style="justify-content:space-between;width:100%;flex-wrap:nowrap;gap:8px"><b class="en" dir="ltr" style="flex:1;text-align:left;font-size:1.05rem">${esc(r[0])}</b>${E.sayBtn(r[1], 'big')}</div>
        <span class="en muted" dir="ltr" style="text-align:left">“${esc(r[1])}”</span><span class="ar muted" dir="rtl">${esc(r[2])}</span></div>`).join('')}</div></div>`;
    $$('#view [data-c]').forEach(b => b.onclick = () => { cat = b.dataset.c; landing(); });
    $$('#view [data-q]').forEach(b => b.onclick = () => quiz(b.dataset.q, rows));
  }

  function quiz(kind, rows) {
    const pool = shuffle(rows).slice(0, 8), all = D.rows;
    const wrong = (r, key) => shuffle(all.filter(x => x[key] !== r[key] && x[3] === r[3])).slice(0, 3).map(x => x[key]);
    const items = pool.map(r => kind === 'listen'
      ? { t: 'listen', say: r[1], opts: shuffle([r[0], ...wrong(r, 0)]), a: r[0], big: false, why: { en: r[0] + ' = ' + r[1], ar: r[2] }, review: r[1], shown: r[0] }
      : { t: 'mc', q: r[0], ar: 'كيف تُنطق؟', opts: shuffle([r[1], ...wrong(r, 1)]), a: r[1], say: r[1], why: { en: r[0] + ' = ' + r[1], ar: r[2] }, review: r[0], shown: r[1] });
    E.quiz.run({ root: $('#view'), items, shuffle: false, title: 'Numbers · ' + cat, id: 'num:' + kind + ':' + cat, onExit: landing });
  }

  E.mod.numbers = { landing };
  E.register('numbers', 'أرقام ووحدات', '🔢', landing, 65);
})();
