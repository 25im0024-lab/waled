/* Learning path — one ordered road per level (Start here, A1, A2, B1) that mixes words, grammar, reading, listening,
   writing and speaking, shows what is done, and opens the next step. Built from the content lists, so it grows with them. */
(function () {
  "use strict";
  const E = window.EL, { $, $$, esc } = E;
  let lv = null;

  const best = id => ((E.S.done[id] || {}).best || 0);
  const anyDone = prefix => Object.keys(E.S.done).some(k => k.startsWith(prefix) && E.S.done[k].best >= 60);
  const isRetailOrExpr = t => /^(rt-|expr-)/.test(t.id) || t.id === "work" || t.id === "mine";
  const learned = t => t.words.filter(w => E.S.vocab[t.id + ":" + w[0]]).length;

  /** The ordered steps for a level. Each step: {kind, icon, title:[en,ar], done(), open()} */
  function steps(level) {
    if (level === "A0") {
      const S = [["alpha", "🔤", ["The alphabet", "الحروف"], "st:alpha-"], ["numbers", "🔢", ["Numbers", "الأرقام"], "st:num-"], ["phrases", "💬", ["First phrases", "أول العبارات"], "st:phrases"], ["name", "✍️", ["Spell your name", "تهجّ اسمك"], "st:name"], ["words", "📖", ["First words", "أول الكلمات"], "st:cvc-"]];
      return S.map(([k, icon, title, pre]) => ({ kind: "start", icon, title, done: () => anyDone(pre), open: () => E.show("start") }));
    }
    const topics = E.mod.words.topics.filter(t => t.level === level && !isRetailOrExpr(t)), L = {
      topic: topics.map(t => ({ kind: "words", icon: t.icon, title: [t.en, t.ar], done: () => learned(t) >= Math.ceil(t.words.length * 0.6), open: () => { E.show("words"); E.mod.words.session(t.words.map(w => ({ t, w, key: t.id + ":" + w[0] })), t.en, () => E.show("words")); } })),
      grammar: E.mod.grammar.lessons.filter(x => x.level === level).map(x => ({ kind: "grammar", icon: x.icon, title: [x.en, x.ar], done: () => best("g:" + x.id) >= 70, open: () => { E.show("grammar"); E.mod.grammar.lesson(x); } })),
      reading: E.mod.reading.texts.filter(x => x.level === level).map(x => ({ kind: "reading", icon: x.icon, title: x.title, done: () => best("r:" + x.id) >= 70, open: () => { E.show("reading"); E.mod.reading.open(x); } })),
      listening: E.mod.listening.dialogues.filter(x => x.level === level).map(x => ({ kind: "listening", icon: x.icon, title: x.title, done: () => best("l:" + x.id) >= 70, open: () => { E.show("listening"); E.mod.listening.open(x); } })),
      writing: E.mod.writing.tasks.filter(x => x.level === level).map(x => ({ kind: "writing", icon: x.icon, title: x.title, done: () => best("wr:" + x.id) >= 70, open: () => { E.show("writing"); E.mod.writing.open(x); } })),
      speaking: E.mod.speaking.tasks.filter(x => x.level === level).map(x => ({ kind: "speaking", icon: x.icon, title: x.title, done: () => best("sp:" + x.id) >= 70, open: () => { E.show("speaking"); E.mod.speaking.open(x); } }))
    };
    const pattern = ["topic", "grammar", "topic", "reading", "grammar", "topic", "listening", "writing", "topic", "speaking"], out = [], idx = {};
    Object.keys(L).forEach(k => { idx[k] = 0; });
    let guard = 0;
    while (Object.keys(L).some(k => idx[k] < L[k].length) && guard++ < 400) pattern.forEach(k => { if (idx[k] < L[k].length) out.push(L[k][idx[k]++]); });
    return out;
  }

  const nextStep = level => steps(level).find(s => !s.done()) || null;

  function render() {
    lv = lv || E.S.level;
    const list = steps(lv), done = list.filter(s => s.done()).length, nx = list.find(s => !s.done());
    $("#view").innerHTML = `<div class="card"><h2>🧭 المسار التعليمي · Learning path</h2>
      <p class="muted">طريق مرتّب لكل مستوى: كلمات، قواعد، قراءة، استماع، كتابة وتحدّث بالتناوب. أكمل الخطوة تلو الأخرى (الدرس يُحتسب بنتيجة 70% فأكثر، والموضوع بتعلّم 60% من كلماته).</p>
      <div class="levels">${["A0", "A1", "A2", "B1"].map(l => `<button data-lv="${l}" class="${l === "A0" ? "" : l} ${lv === l ? "on" : ""}">${l === "A0" ? "<b>🌱</b><br><small>ابدأ</small>" : `<b>${l}</b><br><small>${E.LEVEL_AR[l]}</small>`}</button>`).join("")}</div>
      <div class="bar"><i style="width:${list.length ? 100 * done / list.length : 0}%"></i></div><p class="muted" dir="ltr" style="text-align:center">${done} / ${list.length}</p>
      ${nx ? `<div class="row" style="justify-content:center"><button class="primary big" data-go>▶ تابع: ${esc(nx.title[1])}</button></div>` : '<p class="fb good" style="text-align:center">🎉 أكملت مسار هذا المستوى!</p>'}</div>
      <div class="card"><ol class="path">${list.map((s, i) => { const d = s.done(), isNext = s === nx; return `<li class="${d ? "done" : ""} ${isNext ? "next" : ""}"><button data-i="${i}" ${d ? "" : ""}><span class="st">${d ? "✅" : isNext ? "▶" : "⬜"}</span><span class="ic">${s.icon}</span><span class="tt"><b class="en" dir="ltr">${esc(s.title[0])}</b><small class="ar muted">${esc(s.title[1])}</small></span><span class="tag">${KIND[s.kind]}</span></button></li>`; }).join("")}</ol></div>`;
    $$("#view [data-lv]").forEach(b => b.onclick = () => { lv = b.dataset.lv; render(); });
    $$("#view [data-i]").forEach(b => b.onclick = () => list[+b.dataset.i].open());
    const g = $("[data-go]"); if (g) g.onclick = () => nx.open();
  }
  const KIND = { start: "ابدأ", words: "كلمات", grammar: "قواعد", reading: "قراءة", listening: "استماع", writing: "كتابة", speaking: "تحدّث" };

  E.mod.path = { steps, next: nextStep };
  E.register("path", "المسار", "🧭", render, 12);
})();
