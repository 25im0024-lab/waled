/* Home — section progress, today's plan, tiles for every module, settings and backup. */
(function () {
  'use strict';
  const E = window.EL, { $, $$, esc } = E;

  function sectionProgress(l) {
    const vt = E.data.vocab.topics.filter(t => t.level === l), words = vt.reduce((a, t) => a + t.words.length, 0), learned = vt.reduce((a, t) => a + t.words.filter(w => E.S.vocab[t.id + ':' + w[0]]).length, 0);
    return { words, learned };
  }
  const doneOk = id => ((E.S.done[id] || {}).best || 0) >= 70;
  const nextOf = (list, pre) => (list || []).find(x => !doneOk(pre + x.id)) || null;

  function todayCard() {
    const dueW = E.srs.due(E.mod.words.all.map(x => x.key)).length, dueN = E.nb.due().length, day = E.dayIdx();
    const r = nextOf(E.mod.reading && E.mod.reading.texts, 'r:'), l = nextOf(E.mod.listening && E.mod.listening.dialogues, 'l:');
    const u = nextOf((E.mod.petro || {}).units, 'petro:') || nextOf((E.mod.acad || {}).units, 'acad:');
    const row = (done, label, btn, attr) => `<div class="ex-item"><span>${done ? '✅' : '⬜'} ${label}</span><button class="sm ${done ? '' : 'primary'}" ${attr}>${btn}</button></div>`;
    const steps = [row(!dueW, dueW ? `مراجعة ${dueW} كلمة مستحقّة` : 'لا كلمات مستحقّة للمراجعة', 'ابدأ', 'data-t="words"'), row(!dueN, dueN ? `مراجعة ${dueN} خطأ من دفتر الأخطاء` : 'دفتر الأخطاء نظيف', 'ابدأ', 'data-t="nb"')];
    const skill = day % 2 ? r : l; if (skill) steps.push(row(false, `${day % 2 ? 'قراءة' : 'استماع'}: <b class="en" dir="ltr">${esc(skill.title[0])}</b>`, 'افتح', 'data-t="s"'));
    if (u) steps.push(row(false, `موقف عملي: <b class="en" dir="ltr">${esc(u.title[0])}</b>`, 'افتح', 'data-t="u"'));
    return { html: `<div class="card"><h2>📅 خطة اليوم · Today</h2><p class="muted">حوالي 15–20 دقيقة. الاستمرار اليومي أهم من الطول.</p><div class="ex-list">${steps.join('')}</div></div>`, r, l, u, day };
  }
  function bindToday(t) {
    const go = (tab, fn) => { E.show(tab); if (fn) fn(); };
    const map = { words: () => go('words'), nb: () => go('notebook'), s: () => t.day % 2 ? go('reading', () => E.mod.reading.open(t.r)) : go('listening', () => E.mod.listening.open(t.l)),
      u: () => go((E.mod.petro && E.mod.petro.units.includes(t.u)) ? 'petro' : 'acad', () => (E.mod.petro.units.includes(t.u) ? E.mod.petro : E.mod.acad).open(t.u)) };
    $$('#view [data-t]').forEach(b => b.onclick = map[b.dataset.t]);
  }

  const needBackup = () => E.S.xp >= 30 && Date.now() - (E.S.lastExport || 0) > 7 * 864e5;
  const backupCard = () => needBackup() ? `<div class="card" style="border:1px solid #f59e0b"><h2>💾 احفظ تقدّمك</h2><p class="muted">تقدّمك محفوظ في هذا المتصفح فقط، ويضيع إذا مسحت بيانات المتصفح أو غيّرت الجوال. ${E.S.lastExport ? 'مرّ أكثر من أسبوع على آخر نسخة.' : 'لم تحفظ نسخة احتياطية بعد.'}</p><div class="row"><button class="primary" id="bk-now">⬇️ احفظ نسخة الآن</button><button id="bk-later">ذكّرني لاحقًا</button></div></div>` : '';
  function voiceBox() {
    const t = E.tts; if (!t.supported) return '<p class="muted">⚠️ هذا المتصفح لا يدعم الصوت.</p>';
    const i = t.info(), us = E.S.accent === 'en-US';
    return `<div class="muted" style="margin:8px 0"><button id="s-test">🔊 جرّب الصوت · Test voice</button><br>الصوت المستخدم: <span dir="ltr">${i.names.length ? i.names.map(esc).join(' · ') : 'لا يوجد'}</span>${i.exact ? '' : `<br>⚠️ لا يوجد على جهازك صوت ${us ? 'أمريكي' : 'بريطاني'}. ${/iPhone|iPad|Mac/.test(navigator.userAgent) ? 'على آيفون/آيباد: الإعدادات ← تسهيلات الاستخدام ← المحتوى المنطوق ← الأصوات ← English ← United States، ثم نزّل صوتًا بجودة Enhanced أو Premium.' : 'على أندرويد: الإعدادات ← اللغة ← تحويل النص إلى كلام ← ثبّت بيانات English (United States).'} ثم أعد فتح التطبيق.`}</div>`;
  }

  function render() {
    const S = E.S, due = E.srs.due(E.mod.words ? E.mod.words.all.map(x => x.key) : []).length, goalPct = Math.min(100, Math.round(100 * E.todayXp() / S.goal));
    const tiles = [
      ['words', '📚', 'Words', 'المفردات بالصور'], ['lab', '🧪', 'Lab tools', 'أدوات المختبر بالرسوم'], ['acad', '🎓', 'Academic English', 'الإنجليزية الأكاديمية والبحثية'],
      ['reading', '📖', 'Reading', 'القراءة التقنية'], ['listening', '🎧', 'Listening', 'الاستماع'], ['writing', '✍️', 'Writing', 'الكتابة العلمية'], ['speaking', '🎙️', 'Speaking', 'التحدّث والعروض'],
      ['find', '🔎', 'How do I say…?', 'كيف أقول؟ ابحث بالعربي'], ['upgrade', '⬆️', 'Academic style', 'الأسلوب الأكاديمي'], ['numbers', '🔢', 'Numbers & units', 'الأرقام والوحدات والرموز'], ['reader', '📄', 'Paper reader', 'قارئ الأوراق العلمية']
    ].filter(t => E.tabs.some(x => x.id === t[0]));
    const t = todayCard();
    $('#view').innerHTML = `
    <div class="card"><div class="hello"><div style="font-size:3rem">🛢️</div><div style="flex:1"><h2 style="margin:0">أهلًا! Welcome</h2><div class="muted">مفردات البترول والبتروكيماويات والمختبر والأكاديمية، بالصور والصوت وحيل الحفظ.</div></div></div>
      <h3>الأقسام · Sections</h3>
      <div class="levels">${E.LEVELS.map(l => { const p = sectionProgress(l); return `<button data-lv="${l}" class="${S.level === l ? 'on' : ''}"><b>${E.LEVEL_ICON[l]}</b> <small>${E.LEVEL_AR[l]}</small><div class="bar" style="margin-top:6px"><i style="width:${p.words ? 100 * p.learned / p.words : 0}%"></i></div><small>${p.learned}/${p.words}</small></button>`; }).join('')}</div>
      <p class="muted">اختر قسمًا لتصفية الكلمات والنصوص، أو اضغط عليه مرة ثانية للعرض الكامل.</p>
      ${due ? `<div class="row"><button class="good" data-go="words">🔁 لديك ${due} كلمات للمراجعة</button></div>` : ''}</div>
    ${backupCard()}
    ${t.html}
    <div class="card"><h2>🎯 هدف اليوم · Daily goal</h2><div class="bar good"><i style="width:${goalPct}%"></i></div><p class="muted">${E.todayXp()} / ${S.goal} XP · 🔥 ${E.streak()} يوم متتالٍ</p></div>
    <div class="tiles">${tiles.map(([id, ic, en, ar]) => `<button class="tile" data-go="${id}"><span class="ic">${ic}</span><b>${en}</b><small class="ar">${ar}</small></button>`).join('')}</div>
    <div class="card" style="margin-top:14px"><h2>⚙️ الإعدادات · Settings</h2>
      <div class="grid2">
        <label>الترجمة العربية<br><select id="s-hints"><option value="show" ${S.hints === 'show' ? 'selected' : ''}>ظاهرة دائمًا · Always show</option><option value="tap" ${S.hints === 'tap' ? 'selected' : ''}>مخفية حتى أضغط · Tap to reveal</option></select></label>
        <label>اللهجة · Accent<br><select id="s-acc"><option value="en-US" ${S.accent === 'en-US' ? 'selected' : ''}>American 🇺🇸</option><option value="en-GB" ${S.accent === 'en-GB' ? 'selected' : ''}>British 🇬🇧</option></select></label>
        <label>سرعة الصوت · Speed<br><select id="s-slow"><option value="0" ${!S.slow ? 'selected' : ''}>عادي · Normal</option><option value="1" ${S.slow ? 'selected' : ''}>بطيء · Slow 🐢</option></select></label>
        <label>هدف اليوم (XP)<br><select id="s-goal">${[15, 30, 50, 80].map(g => `<option ${S.goal === g ? 'selected' : ''}>${g}</option>`).join('')}</select></label>
        <label><input type="checkbox" id="s-snd" ${S.sound ? 'checked' : ''}> أصوات التصحيح · Sound effects</label>
      </div>
      ${voiceBox()}
      <div class="row"><button id="csv">📑 حمّل قاموس الكلمات (CSV لـ Excel)</button></div>
      <div class="row"><button id="exp">⬇️ نسخة احتياطية · Export</button><label class="muted">استيراد: <input type="file" id="imp" accept=".json"></label><button class="bad" id="rst">مسح التقدّم · Reset</button></div>
      <p class="muted">التقدّم محفوظ في متصفحك فقط. صدّر نسخة احتياطية من وقت لآخر.${S.lastExport ? '' : ' (لم تُصدّر نسخة بعد)'}</p></div>`;
    bindToday(t);
    $$('#view [data-go]').forEach(b => b.onclick = () => E.show(b.dataset.go));
    $$('#view [data-lv]').forEach(b => b.onclick = () => { S.level = S.level === b.dataset.lv ? 'ALL' : b.dataset.lv; E.save(); render(); });
    const on = (id, fn) => $(id).onchange = e => { fn(e); E.save(); };
    const doExport = () => { S.lastExport = Date.now(); E.save(); E.download('petro-english-progress.json', JSON.stringify(S, null, 1)); };
    if ($('#bk-now')) { $('#bk-now').onclick = () => { doExport(); render(); E.toast('تم حفظ الملف. احتفظ به في مكان آمن.'); }; $('#bk-later').onclick = () => { S.lastExport = Date.now() - 4 * 864e5; E.save(); render(); }; }
    if ($('#s-test')) $('#s-test').onclick = () => E.say('The fluid viscosity decreases as the shear rate increases.');
    on('#s-hints', e => { S.hints = e.target.value; }); on('#s-acc', e => { S.accent = e.target.value; E.tts.load(); }); on('#s-slow', e => { S.slow = e.target.value === '1'; });
    on('#s-goal', e => { S.goal = +e.target.value; render(); }); on('#s-snd', e => { S.sound = e.target.checked; });
    $('#csv').onclick = () => {
      const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"', rows = [['القسم', 'الموضوع', 'English', 'العربية', 'Example', 'المثال بالعربية', 'حيلة الحفظ']];
      E.data.vocab.topics.forEach(t => t.words.forEach(w => rows.push([E.LEVEL_AR[t.level] || t.level, t.ar, w[0], w[1], w[3], w[4], E.tip(w[0])])));
      E.download('petro-english-glossary.csv', '\ufeff' + rows.map(r => r.map(q).join(',')).join('\r\n'), 'text/csv;charset=utf-8'); E.toast('تم تنزيل القاموس (' + (rows.length - 1) + ' كلمة)');
    };
    $('#exp').onclick = () => { doExport(); render(); };
    $('#imp').onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(x => { try { if (confirm('سيُستبدل تقدمك الحالي بالملف. متابعة؟')) { E.replaceState(JSON.parse(x)); render(); } } catch (err) { E.toast('ملف غير صالح'); } }); };
    $('#rst').onclick = () => { if (confirm('سيتم حذف كل التقدّم. متأكد؟')) { E.resetState(); render(); } };
  }
  E.register('home', 'الرئيسية', '🏠', render, 10);
})();
