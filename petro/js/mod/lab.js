/* Lab tools — an illustrated gallery of petroleum / petrochemical laboratory equipment: shape, parts, use, safety, plus drills. */
(function () {
  'use strict';
  const E = window.EL, { $, $$, esc, shuffle } = E;
  const D = E.data.labtools;
  let group = 'ALL';
  const pic = (t, cls) => E.svgWrap(E.icons[t.icon] || '', cls);
  const seen = id => (E.S.done['lab:' + id] || {}).best >= 100;

  function landing() {
    const list = D.tools.filter(t => group === 'ALL' || t.group === group), n = D.tools.filter(t => seen(t.id)).length;
    $('#view').innerHTML = `<div class="card"><h2>🧪 أدوات المختبر · Lab tools</h2>
      <p class="muted">رسوم لأدوات مختبر البترول والبتروكيماويات: الاسم والشكل وأجزاؤه واستعماله بسطر واحد. اضغط أداة لتراها وتسمع نطقها. (الرسوم تخطيطية للتعرّف على الشكل لا للمقاسات الدقيقة.)</p>
      <div class="levels">${[['ALL', '🧰', 'الكل']].concat(D.groups.map(g => [g[0], g[1], g[2]])).map(g => `<button data-g="${g[0]}" class="${group === g[0] ? 'on' : ''}"><b>${g[1]}</b><br><small>${esc(g[2])}</small></button>`).join('')}</div>
      <div class="row"><span class="chip">${n} / ${D.tools.length} ✅ شاهدتها</span><button class="primary" data-q="pic">🖼️ ما اسم هذه الأداة؟</button><button data-q="use">❓ ما الأداة المناسبة؟</button><button data-q="listen">🎧 استمع واختر الصورة</button></div></div>
      <div class="tiles">${list.map(t => `<button class="tile" data-id="${t.id}"><span class="ic labic">${pic(t)}</span><b class="en" dir="ltr">${esc(t.en)}</b><small class="ar muted">${esc(t.ar)}</small>${seen(t.id) ? '<small>✅</small>' : ''}</button>`).join('')}</div>`;
    $$('#view [data-g]').forEach(b => b.onclick = () => { group = b.dataset.g; landing(); });
    $$('#view [data-id]').forEach(b => b.onclick = () => open(D.tools.find(t => t.id === b.dataset.id)));
    $$('#view [data-q]').forEach(b => b.onclick = () => quiz(b.dataset.q, list.length >= 4 ? list : D.tools));
  }

  function open(t) {
    const idx = D.tools.indexOf(t), prev = D.tools[(idx + D.tools.length - 1) % D.tools.length], next = D.tools[(idx + 1) % D.tools.length];
    E.markDone('lab:' + t.id, 100);
    $('#view').innerHTML = `<div class="card"><div class="row" style="justify-content:space-between"><button class="sm" data-back>‹ الأدوات · Tools</button><span class="muted">${idx + 1} / ${D.tools.length}</span></div>
      <div class="labhero">${pic(t, 'big')}</div>
      <h2 class="en" dir="ltr" style="text-align:center">${esc(t.en)} ${E.sayBtn(t.en, 'big')}</h2><div class="ar" style="text-align:center;font-size:1.15rem">${esc(t.ar)}</div>
      <div class="ex-list" style="margin-top:12px">
        <div class="ex-item" style="flex-direction:column;align-items:stretch"><b>الاستعمال · Use</b>${E.bi(t.use[0], t.use[1])}</div>
        <div class="ex-item" style="flex-direction:column;align-items:stretch"><b>الأجزاء · Main parts</b><ol class="parts">${t.parts.map((p, i) => `<li><span class="en" dir="ltr">${esc(p[0])}</span> ${E.sayBtn(p[0])} <span class="ar muted">${esc(p[1] || '')}</span></li>`).join('')}</ol></div>
      </div>
      <div class="row" style="justify-content:space-between;margin-top:10px"><button class="sm" data-prev>‹ ${esc(prev.en)}</button><button class="sm" data-next>${esc(next.en)} ›</button></div></div>`;
    $('[data-back]').onclick = landing; $('[data-prev]').onclick = () => open(prev); $('[data-next]').onclick = () => open(next);
    setTimeout(() => E.say(t.en), 250);
  }

  function quiz(kind, pool) {
    const names = x => x.en, pick = n => shuffle(D.tools.filter(x => !n.includes(x))).slice(0, 3);
    const items = shuffle(pool).slice(0, 8).map(t => {
      const others = pick([t]);
      if (kind === 'pic') return { t: 'mc', pic: pic(t, 'big'), q: 'What is this? ما هذه الأداة؟', opts: shuffle([t.en, ...others.map(names)]), a: t.en, say: t.en, why: { en: t.en + ': ' + t.use[0], ar: t.ar + ': ' + t.use[1] }, review: t.en + ' = ' + t.ar, shown: t.en };
      if (kind === 'use') return { t: 'mc', q: t.use[0], ar: 'أي أداة تُستخدم لهذا؟', opts: shuffle([t.en, ...others.map(names)]), a: t.en, say: t.en, why: { en: t.en, ar: t.ar }, review: t.use[1] + ' = ' + t.en, shown: t.en };
      return { t: 'listen', say: t.en, opts: shuffle([t.en, ...others.map(names)]), a: t.en, big: false, why: { en: t.en, ar: t.ar }, review: t.en, shown: t.en };
    });
    E.quiz.run({ root: $('#view'), items, shuffle: false, title: 'Lab tools', id: 'labq:' + kind, onExit: landing });
  }

  E.mod.lab = { tools: D.tools, landing, open };
  E.register('lab', 'أدوات المختبر', '🧪', landing, 32);
})();
