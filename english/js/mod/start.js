/* Start here (pre-A1) — alphabet, numbers, survival phrases, spelling your name, first words. */
(function () {
  "use strict";
  const E = window.EL, { $, $$, esc, shuffle } = E;
  const D = E.data.start;
  const letterSay = r => r[1] === "zee" && E.S.accent === "en-GB" ? "zed" : r[1];

  const stat = id => { const x = E.S.done[id]; return x ? x.best : null; };
  const badge = id => { const p = stat(id); return p != null ? (p >= 70 ? "✅ " : "") + p + "%" : "جديد"; };

  function landing() {
    const tiles = [
      ["alpha", "🔤", "The alphabet", "الحروف", "st:alpha-letters"], ["numbers", "🔢", "Numbers", "الأرقام", "st:num-listen"], ["phrases", "💬", "First phrases", "أول العبارات", "st:phrases"],
      ["name", "✍️", "Spell your name", "تهجّ اسمك", null], ["words", "📖", "First words", "أول الكلمات", "st:cvc-read"]
    ];
    $("#view").innerHTML = `<div class="card"><h2>🌱 ابدأ من هنا · Start here</h2>
      <p class="muted">للمبتدئين تمامًا: تعلّم الحروف وأصواتها، والأرقام، وأول العبارات التي تحتاجها كل يوم، ثم اقرأ أول كلماتك. بعدها انتقل إلى مستوى A1 في «الكلمات» و«القواعد». خذ وقتك: عشر دقائق يوميًا تكفي.</p></div>
      <div class="tiles">${tiles.map(t => `<button class="tile" data-k="${t[0]}"><span class="ic">${t[1]}</span><b>${t[2]}</b><span class="ar muted">${t[3]}</span><small>${t[4] ? badge(t[4]) : "تدريب"}</small></button>`).join("")}</div>`;
    $$("#view [data-k]").forEach(b => b.onclick = () => ({ alpha, numbers, phrases, name: spell, words })[b.dataset.k]());
  }

  /* ---------- alphabet ---------- */
  function alpha() {
    $("#view").innerHTML = `<div class="card"><button class="sm" data-back>‹ رجوع</button><h2>🔤 The alphabet · الحروف</h2>
      <p class="muted">اضغط أي حرف لتسمع اسمه وكلمة تبدأ به. الإنجليزية 26 حرفًا، ولكل حرف شكلان: كبير (A) وصغير (a).</p>
      <div class="letters">${D.alphabet.map((r, i) => `<button class="letter" data-i="${i}" aria-label="${r[0]}"><b>${r[0]}${r[0].toLowerCase()}</b><span>${r[4]}</span></button>`).join("")}</div>
      <div class="scenecard" id="lc"><span class="muted">اضغط على حرف · Tap a letter</span></div>
      <div class="row"><button class="primary" data-q="listen">🎧 استمع واختر الحرف</button><button data-q="pic">🖼️ بأي حرف يبدأ؟</button><button data-q="match">🔗 كبير وصغير</button><button data-all>▶ اسمعها كلها</button></div></div>
      <div class="card"><h3>⚠️ انتبه · Watch out</h3><div class="ex-list">${D.alphaTips.map(t => `<div class="ex-item" style="align-items:flex-start"><b class="en" dir="ltr" style="min-width:90px">${esc(t[0])}</b><span style="flex:1">${E.bi(t[1], t[2])}</span></div>`).join("")}</div></div>`;
    $("[data-back]").onclick = landing;
    $$("#view .letter").forEach(b => b.onclick = () => { const r = D.alphabet[+b.dataset.i]; $$("#view .letter.on").forEach(x => x.classList.remove("on")); b.classList.add("on"); E.say(letterSay(r) + ". " + r[0] + " is for " + r[3]);
      $("#lc").innerHTML = `<div class="w" style="font-size:2.6rem">${r[0]}${r[0].toLowerCase()}</div><div style="flex:1"><div class="en" dir="ltr"><b>${r[0]}</b> is for <b>${esc(r[3])}</b> ${r[4]}</div><div class="ar muted">${esc(r[5])} — يُنطق اسم الحرف: ${esc(r[2])}</div></div>${E.sayBtn(r[3], "big")}`; });
    $("[data-all]").onclick = () => E.tts.play(D.alphabet.map(r => ({ s: "A", t: letterSay(r) })), { cast: E.tts.cast({ A: { g: "f" } }), gap: 500 });
    $$("#view [data-q]").forEach(b => b.onclick = () => alphaQuiz(b.dataset.q));
  }
  function alphaQuiz(kind) {
    const L = D.alphabet.map(r => r[0]); let items;
    if (kind === "listen") items = shuffle(D.alphabet).slice(0, 10).map(r => ({ t: "listen", say: letterSay(r), opts: shuffle([r[0], ...shuffle(L.filter(x => x !== r[0])).slice(0, 3)]), a: r[0], big: true, why: { en: r[0] + " (" + letterSay(r) + ")", ar: "اسم الحرف: " + r[2] }, review: r[0], shown: r[0] }));
    else if (kind === "pic") items = shuffle(D.alphabet).slice(0, 10).map(r => ({ t: "mc", pic: r[4], q: "What letter does it start with?", ar: "بأي حرف تبدأ هذه الكلمة؟", opts: shuffle([r[0], ...shuffle(L.filter(x => x !== r[0])).slice(0, 3)]), a: r[0], say: r[3], why: { en: r[3] + " starts with " + r[0], ar: r[5] }, review: r[3], shown: r[0] }));
    else items = [{ t: "match", q: "طابق الحرف الكبير بالصغير · Match", pairs: shuffle(D.alphabet).slice(0, 6).map(r => [r[0], r[0].toLowerCase()]), review: "match" }, { t: "match", q: "طابق الحرف الكبير بالصغير · Match", pairs: shuffle(D.alphabet).slice(0, 6).map(r => [r[0], r[0].toLowerCase()]), review: "match" }];
    E.quiz.run({ root: $("#view"), items, shuffle: false, title: "Alphabet", id: "st:alpha-" + (kind === "listen" ? "letters" : kind), onExit: alpha });
  }

  /* ---------- numbers ---------- */
  function numbers() {
    $("#view").innerHTML = `<div class="card"><button class="sm" data-back>‹ رجوع</button><h2>🔢 Numbers · الأرقام</h2><p class="muted">اضغط أي رقم لتسمعه.</p>
      <div class="numgrid">${D.numbers.map((r, i) => `<button class="numcard" data-i="${i}"><b>${r[0]}</b><span class="en" dir="ltr">${esc(r[1])}</span><small class="ar muted">${esc(r[2])}</small></button>`).join("")}</div>
      <div class="row"><button class="primary" data-q="listen">🎧 استمع واختر الرقم</button><button data-q="word">🔤 ما الرقم؟</button><button data-q="digit">🔢 اختر الكلمة</button></div></div>
      <div class="card"><h3>⚠️ انتبه · Watch out</h3><div class="ex-list">${D.numberTips.map(t => `<div class="ex-item" style="align-items:flex-start"><b class="en" dir="ltr" style="min-width:90px">${esc(t[0])}</b><span style="flex:1">${E.bi(t[1], t[2])}</span></div>`).join("")}</div></div>`;
    $("[data-back]").onclick = landing;
    $$("#view .numcard").forEach(b => b.onclick = () => E.say(D.numbers[+b.dataset.i][1]));
    $$("#view [data-q]").forEach(b => b.onclick = () => numQuiz(b.dataset.q));
  }
  function numQuiz(kind) {
    const N = D.numbers, pick3 = (r, f) => shuffle(N.filter(x => x !== r)).slice(0, 3).map(f);
    const items = shuffle(N).slice(0, 10).map(r => kind === "listen" ? { t: "listen", say: r[1], opts: shuffle([String(r[0]), ...pick3(r, x => String(x[0]))]), a: String(r[0]), big: true, why: { en: r[0] + " = " + r[1], ar: r[2] }, review: r[1], shown: String(r[0]) }
      : kind === "word" ? { t: "mc", q: r[1], ar: r[2], opts: shuffle([String(r[0]), ...pick3(r, x => String(x[0]))]), a: String(r[0]), say: r[1], why: { en: r[0] + " = " + r[1], ar: r[2] }, review: r[1], shown: String(r[0]) }
        : { t: "mc", pic: String(r[0]), q: "Choose the word", ar: "اختر الكلمة", opts: shuffle([r[1], ...pick3(r, x => x[1])]), a: r[1], say: r[1], why: { en: r[0] + " = " + r[1], ar: r[2] }, review: String(r[0]), shown: r[1] });
    E.quiz.run({ root: $("#view"), items, shuffle: false, title: "Numbers", id: "st:num-" + kind, onExit: numbers });
  }

  /* ---------- first phrases ---------- */
  function phrases() {
    $("#view").innerHTML = `<div class="card"><button class="sm" data-back>‹ رجوع</button><h2>💬 First phrases · أول العبارات</h2><p class="muted">اضغط 🔊 للاستماع ثم 🎤 لتكرّر بصوتك.</p>
      <div class="ex-list">${D.phrases.map((p, i) => `<div class="ex-item" style="flex-wrap:wrap"><span class="en" dir="ltr" style="flex:1;min-width:180px"><b>${esc(p[0])}</b>${p[2] ? `<br><small class="muted">💡 ${esc(p[2])}</small>` : ""}</span><span class="ar" style="text-align:end">${esc(p[1])}</span><span>${E.sayBtn(p[0])} <button class="say" data-sh="${i}" aria-label="كرّر / Repeat">🎤</button></span><div data-res="${i}" style="flex-basis:100%"></div></div>`).join("")}</div>
      <div class="row" style="margin-top:12px"><button class="primary" data-q>🎯 اختبر نفسك · Quiz</button></div></div>`;
    $("[data-back]").onclick = landing;
    $$("#view [data-sh]").forEach(b => b.onclick = () => E.dlg.shadow(D.phrases[+b.dataset.sh][0], $(`[data-res="${b.dataset.sh}"]`)));
    $("[data-q]").onclick = () => {
      const P = D.phrases, items = shuffle(P).slice(0, 10).map((p, i) => i % 2 ? { t: "mc", q: p[0], opts: shuffle([p[1], ...shuffle(P.filter(x => x !== p)).slice(0, 3).map(x => x[1])]), a: p[1], say: p[0], review: p[0], shown: p[1] }
        : { t: "mc", q: p[1], opts: shuffle([p[0], ...shuffle(P.filter(x => x !== p)).slice(0, 3).map(x => x[0])]), a: p[0], say: p[0], review: p[1], shown: p[0] });
      E.quiz.run({ root: $("#view"), items, shuffle: false, title: "First phrases", id: "st:phrases", onExit: phrases });
    };
  }

  /* ---------- spell your name ---------- */
  function spell() {
    $("#view").innerHTML = `<div class="card"><button class="sm" data-back>‹ رجوع</button><h2>✍️ Spell your name · تهجّ اسمك</h2>
      <p class="muted">اكتب اسمك بالأحرف الإنجليزية، ثم اضغط «اسمع التهجئة». سيُطلب منك التهجئة كثيرًا في الهاتف والعمل: «Could you spell your name, please?»</p>
      <div class="answer-row"><input id="nm" dir="ltr" type="text" maxlength="24" placeholder="Ahmed" autocomplete="off" aria-label="name"><button class="primary" data-go>🔊 اسمع التهجئة</button></div>
      <div id="sp" class="letters" style="margin-top:12px"></div><p class="muted" id="sph"></p></div>`;
    $("[data-back]").onclick = landing;
    const draw = () => { const v = $("#nm").value.toUpperCase().replace(/[^A-Z]/g, ""); $("#sp").innerHTML = [...v].map(ch => `<button class="letter" data-l="${ch}"><b>${ch}</b></button>`).join(""); $("#sph").textContent = v ? [...v].join(" – ") : ""; $$("#sp [data-l]").forEach(b => b.onclick = () => E.say(letterSay(D.alphabet.find(r => r[0] === b.dataset.l)))); return v; };
    $("#nm").oninput = draw;
    $("[data-go]").onclick = () => { const v = draw(); if (!v) return E.toast("اكتب اسمك أولًا"); E.tts.play([...v].map(ch => ({ s: "A", t: letterSay(D.alphabet.find(r => r[0] === ch)) })), { cast: E.tts.cast({ A: { g: "f" } }), gap: 450 }); E.markDone("st:name", 100); };
  }

  /* ---------- first words (short vowels) ---------- */
  function words() {
    $("#view").innerHTML = `<div class="card"><button class="sm" data-back>‹ رجوع</button><h2>📖 First words · أول الكلمات</h2><p class="muted">كلمات قصيرة من ثلاثة أحرف. اضغط الكلمة لتسمعها بصوت بطيء ثم عادي.</p>
      <div class="tiles">${D.cvc.map((r, i) => `<button class="tile" data-i="${i}" style="min-height:0"><span class="ic">${r[2]}</span><b class="en" dir="ltr" style="font-size:1.4rem">${esc(r[0])}</b><span class="ar muted">${esc(r[1])}</span></button>`).join("")}</div>
      <div class="row" style="margin-top:12px"><button class="primary" data-q="read">🖼️ ما الكلمة؟</button><button data-q="pic">🔤→🖼️ اختر الصورة</button><button data-q="listen">🎧 استمع واختر</button></div></div>`;
    $("[data-back]").onclick = landing;
    $$("#view [data-i]").forEach(b => b.onclick = () => { const r = D.cvc[+b.dataset.i]; E.say(r[0], { slow: true }); setTimeout(() => E.say(r[0]), 900); });
    $$("#view [data-q]").forEach(b => b.onclick = () => {
      const k = b.dataset.q, C = D.cvc, three = r => shuffle(C.filter(x => x !== r)).slice(0, 3);
      const items = shuffle(C).slice(0, 10).map(r => k === "read" ? { t: "mc", pic: r[2], q: "What is this?", ar: "ما هذا؟", opts: shuffle([r[0], ...three(r).map(x => x[0])]), a: r[0], say: r[0], why: { en: r[0], ar: r[1] }, review: r[2], shown: r[0] }
        : k === "pic" ? { t: "word2pic", q: r[0], ar: r[1], opts: shuffle([r[2], ...three(r).map(x => x[2])]), a: r[2], say: r[0], review: r[0], shown: r[2] }
          : { t: "listen", say: r[0], opts: shuffle([r[2], ...three(r).map(x => x[2])]), a: r[2], big: true, why: { en: r[0], ar: r[1] }, review: r[0], shown: r[2] });
      E.quiz.run({ root: $("#view"), items, shuffle: false, title: "First words", id: "st:cvc-" + k, onExit: words });
    });
  }

  E.mod.start = { open: landing };
  E.register("start", "ابدأ", "🌱", landing, 15);
})();
