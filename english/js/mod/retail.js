/* English for Retail (Kuwait malls): the unit section (built by the factory) plus a size guide, an interview question bank
   with a mock-interview mode, the two shop scenes and the retail word lists. */
(function () {
  "use strict";
  const E = window.EL, { $, $$, esc, shuffle } = E;
  const R = E.data.retail;

  /* ---------- size guide ---------- */
  function sizes(back) {
    const tbl = t => `<table class="sz"><thead><tr>${t.head.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table><p class="muted">${E.bi(t.note[0], t.note[1])}</p>`;
    $("#view").innerHTML = `<div class="card"><button class="sm" data-back>‹ رجوع</button><h2>📏 دليل المقاسات · Size guide</h2>
      <p class="muted">جداول تقريبية فقط. المقاسات تختلف بين الماركات والدول، فراجع دائمًا جدول الماركة أو اسأل زميلًا أقدم.</p></div>
      <div class="card"><h3>👚 Tops and dresses (women)</h3>${tbl(R.sizes.tops)}</div>
      <div class="card"><h3>👠 Women's shoes</h3>${tbl(R.sizes.shoesWomen)}</div>
      <div class="card"><h3>👞 Men's shoes</h3>${tbl(R.sizes.shoesMen)}</div>
      <div class="card"><h3>كلمات المقاس · Size words</h3><div class="ex-list">${R.sizes.words.map(w => `<div class="ex-item"><span class="en" dir="ltr"><b>${esc(w[0])}</b></span><span class="ar">${esc(w[1])}</span>${E.sayBtn(w[0])}</div>`).join("")}</div>
      <p class="muted">ملاحظة: في الكويت تُستخدم المقاسات الأوروبية والبريطانية والأمريكية معًا، لذلك اسأل الزبون دائمًا: «Which size system do you use?» (أي نظام مقاسات تستخدم؟).</p></div>`;
    $("[data-back]").onclick = back;
  }

  /* ---------- interview question bank ---------- */
  function interview(back) {
    let i = 0, lvl = "b1", hideAnswer = false;
    const done = () => R.interview.filter((_, k) => (E.S.done["rtq:" + k] || {}).best >= 100).length;
    const draw = () => {
      const q = R.interview[i], a = q[lvl];
      $("#view").innerHTML = `<div class="card"><div class="row" style="justify-content:space-between"><button class="sm" data-back>‹ رجوع</button><span class="chip">${i + 1} / ${R.interview.length} · ✅ ${done()}</span></div>
        <h2>🤵 أسئلة المقابلة · Interview questions</h2>
        <div class="row"><button data-mock class="primary">🎤 مقابلة تجريبية · Mock interview</button><button data-prev>‹</button><button data-next>›</button><button data-rand>🎲</button></div>
        <div class="levels" style="max-width:360px"><button data-l="a2" class="${lvl === "a2" ? "on" : ""}"><b>A2</b><br><small>إجابة قصيرة</small></button><button data-l="b1" class="${lvl === "b1" ? "on" : ""}"><b>B1</b><br><small>إجابة أطول</small></button></div></div>
        <div class="card"><div class="bubble"><div class="av">👩‍💼</div><div class="msg"><div class="en" dir="ltr">${esc(q.q[0])} ${E.sayBtn(q.q[0])}</div><div class="ar" dir="rtl">${esc(q.q[1])}</div></div></div>
        <p class="muted">💡 ${E.bi(q.tip[0] || "", q.tip[1] || "")}</p>
        <div class="row"><label class="muted"><input type="checkbox" data-hide ${hideAnswer ? "checked" : ""}> أخفِ الإجابة النموذجية (جرّب أولًا)</label></div>
        <div id="ans" ${hideAnswer ? 'style="display:none"' : ""}><div class="bubble r"><div class="av">🧑</div><div class="msg"><div class="en" dir="ltr">${esc(a[0])} ${E.sayBtn(a[0])}</div><div class="ar" dir="rtl">${esc(a[1])}</div></div></div>
        <p class="muted" dir="ltr" style="text-align:left"><b>Frame:</b> ${esc(q.frame[0])} <span class="ar" dir="rtl">— ${esc(q.frame[1])}</span></p>
        <div class="row"><button class="primary" data-say>🎤 كرّر الإجابة · Say it</button><button data-got>✅ أتقنتها</button></div><div data-res></div></div></div>`;
      $("[data-back]").onclick = back;
      $("[data-prev]").onclick = () => { i = (i + R.interview.length - 1) % R.interview.length; draw(); }; $("[data-next]").onclick = () => { i = (i + 1) % R.interview.length; draw(); };
      $("[data-rand]").onclick = () => { i = Math.floor(Math.random() * R.interview.length); draw(); };
      $$("[data-l]").forEach(b => b.onclick = () => { lvl = b.dataset.l; draw(); });
      $("[data-hide]").onchange = e => { hideAnswer = e.target.checked; $("#ans").style.display = hideAnswer ? "none" : ""; };
      $("[data-say]").onclick = () => E.dlg.shadow(a[0], $("[data-res]"));
      $("[data-got]").onclick = () => { E.markDone("rtq:" + i, 100); E.xp(2); E.toast("+2 XP"); draw(); };
      $("[data-mock]").onclick = () => mock(draw);
    };
    draw();
  }

  /* Mock interview: six random questions are asked aloud; you answer aloud, then compare with a model. */
  function mock(back) {
    const qs = shuffle(R.interview).slice(0, 6); let n = 0;
    E.onLeave(() => { });
    const ask = () => {
      if (n >= qs.length) { E.xp(10); E.toast("أحسنت! أنهيت مقابلة تجريبية +10 XP"); return back(); }
      const q = qs[n];
      $("#view").innerHTML = `<div class="card" style="text-align:center"><button class="sm" data-back>‹ خروج</button><p class="muted">${n + 1} / ${qs.length}</p>
        <div class="bubble"><div class="av">👩‍💼</div><div class="msg"><div class="en" dir="ltr">${esc(q.q[0])} ${E.sayBtn(q.q[0])}</div><div class="ar" dir="rtl">${esc(q.q[1])}</div></div></div>
        <div class="meter" id="clock">45</div><p class="muted">أجب بصوت عالٍ خلال 45 ثانية، ثم قارن بالنموذج.</p>
        <div class="row" style="justify-content:center"><button class="primary big" data-model>👁️ أظهر النموذج</button><button data-skip>التالي ›</button></div><div id="mod"></div></div>`;
      setTimeout(() => E.say(q.q[0]), 250);
      let left = 45; const t = setInterval(() => { left--; const c = $("#clock"); if (c) c.textContent = Math.max(0, left); else clearInterval(t); }, 1000);
      E.onLeave(() => clearInterval(t));
      $("[data-back]").onclick = () => { clearInterval(t); back(); };
      $("[data-skip]").onclick = () => { clearInterval(t); n++; ask(); };
      $("[data-model]").onclick = () => { $("#mod").innerHTML = `<div class="bubble r"><div class="av">🧑</div><div class="msg"><div class="en" dir="ltr">${esc(q.b1[0])} ${E.sayBtn(q.b1[0])}</div><div class="ar" dir="rtl">${esc(q.b1[1])}</div></div></div><p class="muted">💡 ${esc(q.tip[1])}</p>`; };
    };
    ask();
  }

  /* ---------- retail words chooser ---------- */
  function words(back) {
    const tops = E.mod.words.topics.filter(t => R.topicIds.includes(t.id));
    $("#view").innerHTML = `<div class="card"><button class="sm" data-back>‹ رجوع</button><h2>🛍️ مفردات المول · Retail words</h2><p class="muted">اختر موضوعًا وابدأ البطاقات (مع المراجعة المتباعدة). يمكنك أيضًا إيجادها في تبويب «الكلمات».</p></div>
      <div class="tiles">${tops.map(t => `<button class="tile" data-t="${t.id}"><span class="ic">${t.icon}</span><b>${esc(t.en)}</b><span class="ar muted">${esc(t.ar)}</span><span class="tag lv ${t.level}">${t.level}</span><small>${t.words.length} كلمة</small></button>`).join("")}</div>`;
    $("[data-back]").onclick = back;
    $$("#view [data-t]").forEach(b => b.onclick = () => { const t = tops.find(x => x.id === b.dataset.t); E.mod.words.session(t.words.map(w => ({ t, w, key: t.id + ":" + w[0] })), t.en, () => words(back)); });
  }

  /* ---------- shop scenes ---------- */
  const scene = id => back => { E.show("scenes"); E.mod.scenes.open(E.data.scenes.find(s => s.id === id)); };

  E.makeUnits({
    id: "retail", label: "المول", icon: "🛍️", order: 85, prefix: "rt", units: R.units, wordsTopic: "rt-store", wordsLabel: "مفردات المتجر · Store words",
    title: ["English for Retail", "الإنجليزية في المول"], pdf: { href: "guide/english-for-retail.pdf", name: "English-for-Retail-guide.pdf" }, pdf2: { href: "guide/retail-pocket-card.pdf", name: "Retail-pocket-card.pdf", label: "بطاقة الجيب (صفحة واحدة)" },
    intro: "للعاملين في المولات والمتاجر في الكويت: الملابس والألوان والمقاسات والأحذية، والتعامل مع الزبون والمدير والزميل، والتسويق والعروض، ومقابلات العمل. الهدف: أن تبدأ العمل وتندمج بسرعة. الأسعار بالدينار الكويتي (KD) والفلس.",
    extras: [
      { label: "🤵 أسئلة المقابلة · Interview", run: interview },
      { label: "📏 دليل المقاسات · Sizes", run: sizes },
      { label: "🛍️ مفردات المول · Retail words", run: words },
      { label: "👗 مشهد متجر الملابس", run: scene("boutique") },
      { label: "👟 مشهد محل الأحذية", run: scene("shoestore") }
    ]
  });
})();
