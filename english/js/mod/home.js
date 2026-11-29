/* Home — level, daily goal, tiles for every module, settings and backup. */
(function () {
  'use strict';
  const E = window.EL, { $, $$, esc } = E;

  function levelProgress(l) {
    const vt = E.data.vocab.topics.filter(t => t.level === l), words = vt.reduce((a, t) => a + t.words.length, 0), learned = vt.reduce((a, t) => a + t.words.filter(w => E.S.vocab[t.id + ':' + w[0]]).length, 0);
    const gl = ((E.data.grammar || {}).lessons || []).filter(x => x.level === l), gd = gl.filter(x => E.S.done['g:' + x.id]).length;
    return { words, learned, gl: gl.length, gd };
  }


  /** Suggested next step per skill at the learner's level: first item not yet completed (>=70%). */
  function nextUp() {
    const S = E.S, lv = S.level, doneOk = id => ((S.done[id] || {}).best || 0) >= 70;
    const first = (list, pre, f) => list.find(x => (x.level === lv || !x.level) && !doneOk(pre + x.id)) || null;
    const day = E.dayIdx();
    const g = first(E.mod.grammar.lessons, 'g:'), r = first(E.mod.reading.texts, 'r:'), l = first(E.mod.listening.dialogues, 'l:'), w = E.mod.work.units.find(u => (u.level === lv || lv === 'B1') && !doneOk('w:' + u.id));
    return { g, r, l, w, wr: first(E.mod.writing.tasks, 'wr:'), skill: day % 2 ? 'r' : 'l' };
  }

  function todayCard() {
    const S = E.S, dueW = E.srs.due(E.mod.words.all.map(x => x.key)).length, dueN = E.nb.due().length, n = nextUp();
    const row = (done, label, btn, attr) => `<div class="ex-item"><span>${done ? '✅' : '⬜'} ${label}</span><button class="sm ${done ? '' : 'primary'}" ${attr}>${btn}</button></div>`;
    const steps = [];
    const pn = E.mod.path && E.mod.path.next(S.level); if (pn) steps.push(row(false, `المسار: <b class="en" dir="ltr">${esc(pn.title[0])}</b>`, 'تابع', 'data-t="path"'));
    steps.push(row(!dueW, dueW ? `مراجعة ${dueW} كلمة مستحقّة` : 'لا كلمات مستحقّة للمراجعة', 'ابدأ', 'data-t="words"'));
    steps.push(row(!dueN, dueN ? `مراجعة ${dueN} خطأ من دفتر الأخطاء` : 'دفتر الأخطاء نظيف', 'ابدأ', 'data-t="nb"'));
    if (n.g) steps.push(row(false, `درس قواعد: <b class="en" dir="ltr">${esc(n.g.en)}</b>`, 'افتح', 'data-t="g"'));
    const skill = n.skill === 'r' ? n.r : n.l; if (skill) steps.push(row(false, n.skill === 'r' ? `قراءة: <b class="en" dir="ltr">${esc(skill.title[0])}</b>` : `استماع: <b class="en" dir="ltr">${esc(skill.title[0])}</b>`, 'افتح', 'data-t="s"'));
    if (n.w) steps.push(row(false, `للعمل: <b class="en" dir="ltr">${esc(n.w.title[0])}</b>`, 'افتح', 'data-t="w"'));
    return `<div class="card"><h2>📅 خطة اليوم · Today</h2><p class="muted">حوالي 15–20 دقيقة. الاستمرار اليومي أهم من الطول.</p><div class="ex-list">${steps.join('')}</div></div>`;
  }
  function bindToday() {
    const n = nextUp(), go = (tab, fn) => { E.show(tab); if (fn) fn(); };
    const map = {
      path: () => { const x = E.mod.path.next(E.S.level); if (x) x.open(); }, words: () => go('words'), nb: () => go('notebook'),
      g: () => go('grammar', () => E.mod.grammar.lesson(n.g)),
      s: () => n.skill === 'r' ? go('reading', () => E.mod.reading.open(n.r)) : go('listening', () => E.mod.listening.open(n.l)),
      w: () => go('work', () => E.mod.work.open(n.w))
    };
    $$('#view [data-t]').forEach(b => b.onclick = map[b.dataset.t]);
  }

  const needBackup = () => E.S.xp >= 30 && Date.now() - (E.S.lastExport || 0) > 7 * 864e5;
  const backupCard = () => needBackup() ? `<div class="card" style="border:1px solid var(--warn,#f59e0b)"><h2>💾 احفظ تقدّمك</h2><p class="muted">تقدّمك محفوظ في هذا المتصفح فقط، ويضيع إذا مسحت بيانات المتصفح أو غيّرت الجوال. ${E.S.lastExport ? 'مرّ أكثر من أسبوع على آخر نسخة.' : 'لم تحفظ نسخة احتياطية بعد.'}</p><div class="row"><button class="primary" id="bk-now">⬇️ احفظ نسخة الآن</button><button id="bk-later">ذكّرني لاحقًا</button></div></div>` : '';
  function voiceBox() {
    const t = E.tts; if (!t.supported) return '<p class="muted">⚠️ هذا المتصفح لا يدعم الصوت.</p>';
    const i = t.info(), us = E.S.accent === 'en-US';
    return `<div class="muted" style="margin:8px 0"><button id="s-test">🔊 جرّب الصوت · Test voice</button><br>الصوت المستخدم: <span dir="ltr">${i.names.length ? i.names.map(esc).join(' · ') : 'لا يوجد'}</span>${i.exact ? '' : `<br>⚠️ لا يوجد على جهازك صوت ${us ? 'أمريكي' : 'بريطاني'}. ${/iPhone|iPad|Mac/.test(navigator.userAgent) ? 'على آيفون/آيباد: الإعدادات ← تسهيلات الاستخدام ← المحتوى المنطوق ← الأصوات ← English ← United States، ثم نزّل صوتًا بجودة Enhanced أو Premium (مثل Ava أو Samantha أو Nathan).' : 'على أندرويد: الإعدادات ← اللغة ← تحويل النص إلى كلام ← ثبّت بيانات English (United States).'} ثم أعد فتح التطبيق.`}</div>`;
  }
  function render() {
    const S = E.S, due = E.srs.due(E.mod.words ? E.mod.words.all.map(x => x.key) : []).length, goalPct = Math.min(100, Math.round(100 * E.todayXp() / S.goal));
    const tiles = [
      ['find', '🔎', 'How do I say…?', 'كيف أقول؟ ابحث بالعربي'],
      ['words', '📚', 'Words', 'الكلمات'], ['scenes', '🖼️', 'Picture scenes', 'مشاهد مصوّرة'], ['grammar', '🧩', 'Grammar', 'القواعد'], ['reading', '📖', 'Reading', 'القراءة'],
      ['listening', '🎧', 'Listening', 'الاستماع'], ['writing', '✍️', 'Writing', 'الكتابة'], ['sounds', '🗣️', 'Sounds', 'النطق'], ['expressions', '💬', 'Expressions', 'تعابير وأفعال'], ['work', '💼', 'English for Work', 'الإنجليزية في العمل'], ['retail', '🛍️', 'English for Retail', 'الإنجليزية في المول']
    ];
    $('#view').innerHTML = `
    <div class="card"><div class="hello"><div style="font-size:3rem">👋</div><div style="flex:1"><h2 style="margin:0">أهلًا! Welcome</h2><div class="muted">اختر مستواك وابدأ. كل شيء بالعربية والإنجليزية.</div></div></div>
      <h3>مستواك · Your level</h3>
      <div class="levels">${E.LEVELS.map(l => { const p = levelProgress(l); return `<button data-lv="${l}" class="${l} ${S.level === l ? 'on' : ''}"><b>${l}</b> <small>${E.LEVEL_AR[l]}</small><div class="bar" style="margin-top:6px"><i style="width:${p.words ? 100 * p.learned / p.words : 0}%"></i></div><small>${p.learned}/${p.words} كلمة</small></button>`; }).join('')}</div>
      ${S.placed ? `<p class="muted">نتيجة اختبار تحديد المستوى: <b>${esc(S.placed.level)}</b> (${esc(S.placed.date)})</p>` : ''}
      <div class="row"><button class="primary" data-go="placement">🧪 اختبار تحديد المستوى (5 دقائق)</button>${due ? `<button class="good" data-go="words">🔁 لديك ${due} كلمات للمراجعة</button>` : ''}</div></div>
    ${backupCard()}
    ${todayCard()}
    <div class="card"><h2>🎯 هدف اليوم · Daily goal</h2><div class="bar good"><i style="width:${goalPct}%"></i></div><p class="muted">${E.todayXp()} / ${S.goal} XP · 🔥 ${E.streak()} يوم متتالٍ</p></div>
    <div class="tiles">${tiles.map(([id, ic, en, ar]) => `<button class="tile ${id === 'work' ? 'work' : ''}" data-go="${id}"><span class="ic">${ic}</span><b>${en}</b><small class="ar">${ar}</small></button>`).join('')}</div>
    <div class="card" style="margin-top:14px"><h2>⚙️ الإعدادات · Settings</h2>
      <div class="grid2">
        <label>الترجمة العربية<br><select id="s-hints"><option value="show" ${S.hints === 'show' ? 'selected' : ''}>ظاهرة دائمًا · Always show</option><option value="tap" ${S.hints === 'tap' ? 'selected' : ''}>مخفية حتى أضغط · Tap to reveal</option></select></label>
        <label>اللهجة · Accent<br><select id="s-acc"><option value="en-US" ${S.accent === 'en-US' ? 'selected' : ''}>American 🇺🇸</option><option value="en-GB" ${S.accent === 'en-GB' ? 'selected' : ''}>British 🇬🇧</option></select></label>
        <label>سرعة الصوت · Speed<br><select id="s-slow"><option value="0" ${!S.slow ? 'selected' : ''}>عادي · Normal</option><option value="1" ${S.slow ? 'selected' : ''}>بطيء · Slow 🐢</option></select></label>
        <label>هدف اليوم (XP)<br><select id="s-goal">${[15, 30, 50, 80].map(g => `<option ${S.goal === g ? 'selected' : ''}>${g}</option>`).join('')}</select></label>
        <label><input type="checkbox" id="s-snd" ${S.sound ? 'checked' : ''}> أصوات التصحيح · Sound effects</label>
      </div>
      ${voiceBox()}
      <div class="row"><button id="exp">⬇️ نسخة احتياطية · Export</button><label class="muted">استيراد: <input type="file" id="imp" accept=".json"></label><button class="bad" id="rst">مسح التقدّم · Reset</button></div>
      <p class="muted">التقدّم محفوظ في متصفحك فقط. صدّر نسخة احتياطية من وقت لآخر.${S.lastExport ? '' : ' (لم تُصدّر نسخة بعد)'}</p></div>${E.ai ? E.ai.panel() : ''}`;
    if (E.ai) E.ai.bindPanel();
    bindToday();
    $$('#view [data-go]').forEach(b => b.onclick = () => E.show(b.dataset.go));
    $$('#view [data-lv]').forEach(b => b.onclick = () => { S.level = b.dataset.lv; E.save(); render(); });
    const on = (id, fn) => $(id).onchange = e => { fn(e); E.save(); };
    const doExport = () => { S.lastExport = Date.now(); E.save(); E.download('english-hub-progress.json', JSON.stringify(S, null, 1)); };
    if ($('#bk-now')) { $('#bk-now').onclick = () => { doExport(); render(); E.toast('تم حفظ الملف. احتفظ به في مكان آمن.'); }; $('#bk-later').onclick = () => { S.lastExport = Date.now() - 4 * 864e5; E.save(); render(); }; }   // snooze: asks again in 3 days
    if ($('#s-test')) $('#s-test').onclick = () => E.say('Hello! Welcome to our store. How can I help you today?');
    on('#s-hints', e => { S.hints = e.target.value; }); on('#s-acc', e => { S.accent = e.target.value; E.tts.load(); }); on('#s-slow', e => { S.slow = e.target.value === '1'; });
    on('#s-goal', e => { S.goal = +e.target.value; render(); }); on('#s-snd', e => { S.sound = e.target.checked; });
    $('#exp').onclick = () => { doExport(); render(); };
    $('#imp').onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { if (confirm('سيُستبدل تقدمك الحالي بالملف. متابعة؟')) { E.replaceState(JSON.parse(t)); render(); } } catch (err) { E.toast('ملف غير صالح'); } }); };
    $('#rst').onclick = () => { if (confirm('سيتم حذف كل التقدّم. متأكد؟')) { E.resetState(); render(); } };
  }
  E.mod.levelProgress = levelProgress;
  E.register('home', 'الرئيسية', '🏠', render, 10);
})();
