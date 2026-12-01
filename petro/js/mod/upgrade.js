/* "Level up" tab — the same idea said in a more advanced way, with the register (casual / neutral / polite / formal)
   and when to use it. Two drills: match simple→advanced, and "which one is more polite/formal?". */
(function () {
  'use strict';
  const E = window.EL, { $, $$, esc, shuffle } = E;
  const D = E.data.upgrade, RANK = { casual: 0, neutral: 1, polite: 2, formal: 3 };
  const RCOL = { casual: '#f59e0b', neutral: '#64748b', polite: '#2563eb', formal: '#7c3aed' };
  let cat = 'ALL', shown = 40;
  const list = () => D.items.filter(i => cat === 'ALL' || i.cat === cat);
  const tag = r => `<span class="tag" style="background:${RCOL[r]}22;color:${RCOL[r]};border:1px solid ${RCOL[r]}55;border-radius:8px;padding:1px 8px;font-size:.78rem;white-space:nowrap">${D.REG[r]}</span>`;

  function landing() {
    const items = list();
    $('#view').innerHTML = `<div class="card"><h2>⬆️ الأسلوب الأكاديمي · Academic style</h2>
      <p class="muted">نفس المعنى بأسلوب علمي أرقى: من الجملة اليومية إلى صياغة الأبحاث والتقارير. لكل عبارة بدائل مع الصوت ووسم يوضّح مدى الرسمية: ${Object.keys(D.REG).map(r => tag(r) ).join(' ')}</p>
      <p class="muted">💡 الأكاديمي ليس دائمًا الأفضل: في الحديث مع الزملاء استعمل الأبسط، وفي الورقة العلمية استعمل الأكاديمي.</p>
      <div class="levels">${[['ALL', '📚', 'الكل', 'All']].concat(D.CATS.map(c => [c[0], c[1], c[2], c[3]])).map(c => `<button data-c="${c[0]}" class="${cat === c[0] ? 'on' : ''}"><b>${c[1]}</b><br><small>${c[2]}</small></button>`).join('')}</div>
      <div class="row"><span class="chip">${items.length} عبارة</span><button class="primary" data-q="match">🔗 طابق البسيطة بالمتطورة</button><button data-q="reg">🎚️ أيهما أكثر رسمية؟</button></div></div>
      ${items.slice(0, shown).map(card).join('')}${items.length > shown ? `<div class="row" style="justify-content:center"><button class="big" data-more>عرض المزيد · Show more (${items.length - shown})</button></div>` : ''}`;
    $$('#view [data-c]').forEach(b => b.onclick = () => { cat = b.dataset.c; shown = 40; landing(); });
    const more = $('#view [data-more]'); if (more) more.onclick = () => { const y = window.scrollY; shown += 40; landing(); window.scrollTo(0, y); };
    $$('#view [data-q]').forEach(b => b.onclick = () => quiz(b.dataset.q));
  }

  const card = it => `<div class="card up-card"><div class="row" dir="ltr" style="justify-content:space-between;align-items:center;flex-wrap:nowrap;gap:8px"><b class="en" dir="ltr" style="flex:1;text-align:left">${esc(it.simple[0])}</b>${E.sayBtn(it.simple[0], 'big')}</div>
    <div class="ar muted" dir="rtl">${esc(it.simple[1])}</div>
    <div class="ex-list" style="margin-top:6px">${it.up.map(u => `<div class="ex-item" style="flex-direction:column;align-items:stretch;gap:2px;border-inline-start:3px solid ${RCOL[u[2]]}">
      <div class="row" dir="ltr" style="justify-content:space-between;align-items:center;flex-wrap:nowrap;gap:8px"><span class="en" dir="ltr" style="flex:1;text-align:left">⬆️ <b>${esc(u[0])}</b></span>${E.sayBtn(u[0])}</div>
      <div class="ar" dir="rtl">${esc(u[1])}</div>
      <div class="row" dir="rtl" style="justify-content:flex-start;gap:8px">${tag(u[2])}<small class="muted">${esc(u[3] || '')}</small></div>${u[4] ? `<div class="row" dir="ltr" style="justify-content:space-between;align-items:center;flex-wrap:nowrap;gap:8px;margin-top:2px"><span class="en muted" dir="ltr" style="flex:1;text-align:left;font-size:.92rem">“${esc(u[4])}”</span>${E.sayBtn(u[4])}</div>${u[5] ? `<div class="ar muted" dir="rtl" style="font-size:.9rem">${esc(u[5])}</div>` : ''}` : ''}</div>`).join('')}</div></div>`;

  function quiz(kind) {
    const pool = shuffle(list()); let items = [];
    if (kind === 'match') {
      const seen = new Set(), src = pool.filter(i => i.up.length && !seen.has(i.up[0][0].toLowerCase()) && seen.add(i.up[0][0].toLowerCase()));   // no two pairs may share the same answer text
      for (let k = 0; k + 3 <= src.length && items.length < 3; k += 5) items.push({ t: 'match', q: 'طابق العبارة البسيطة بنسختها المتطورة · Match', pairs: src.slice(k, k + 5).map(i => [i.simple[0], i.up[0][0]]), review: 'simple → advanced' });
      if (!items.length && src.length >= 3) items.push({ t: 'match', q: 'Match', pairs: src.slice(0, Math.min(5, src.length)).map(i => [i.simple[0], i.up[0][0]]), review: 'simple → advanced' });
    } else {
      for (const it of pool) {          // two upgrades of the same sentence with clearly different formality
        if (it.up.length < 2) continue;
        const a = shuffle(it.up)[0], b = shuffle(it.up).find(x => RANK[x[2]] !== RANK[a[2]]); if (!b) continue;
        const hi = RANK[a[2]] > RANK[b[2]] ? a : b;
        items.push({ t: 'mc', q: 'Which one sounds more formal and polite?', ar: 'أيهما أكثر رسمية وتهذيبًا؟', opts: shuffle([a[0], b[0]]), a: hi[0], say: hi[0], why: { en: hi[0], ar: 'الأكثر رسمية وتهذيبًا (' + D.REG[hi[2]] + ')' }, review: hi[0] });
        if (items.length >= 8) break;
      }
    }
    if (!items.length) return E.toast('لا توجد أسئلة كافية في هذا القسم');
    E.quiz.run({ root: $('#view'), items, shuffle: false, title: kind === 'match' ? 'Level up · Match' : 'Level up · Register', id: 'up:' + kind + ':' + cat, onExit: landing });
  }

  E.mod.upgrade = { items: D.items, landing };
  E.register('upgrade', 'أسلوب أكاديمي', '⬆️', landing, 60);
})();
