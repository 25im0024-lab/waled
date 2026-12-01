/* Petro English — bootstrap: tab order, first-visit welcome, service worker. */
(function () {
  'use strict';
  const E = window.EL;
  const ORDER = ['home', 'words', 'lab', 'find', 'notebook'];
  E.tabs.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
  function intro() {
    const steps = [['🛢️', 'أهلًا بك في Petro English', 'إنجليزية البترول والبتروكيماويات والبحث العلمي: مفردات وعبارات بالعربية والإنجليزية مع صور ورموز وصوت وحيل للحفظ.'],
      ['📅', 'ابدأ من «الرئيسية»', 'ستجد «خطة اليوم» (15–20 دقيقة): كلمات مستحقّة للمراجعة، أخطاؤك، نص للقراءة أو الاستماع، وموقف عملي. أخطاؤك تُحفظ تلقائيًا وتعود للمراجعة.'],
      ['💾', 'بياناتك في متصفحك فقط', 'لا حساب ولا خادم. صدّر نسخة احتياطية من الرئيسية. يعمل بدون إنترنت بعد أول تحميل، ويمكن تثبيته على الهاتف.']];
    let i = 0; const m = document.createElement('div'); m.className = 'modal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'مرحبًا');
    const draw = () => { const [ic, t, p] = steps[i]; m.innerHTML = `<div class="box"><div class="big-ic" aria-hidden="true">${ic}</div><h2>${t}</h2><p>${p}</p><div class="dots">${steps.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div><div class="row" style="justify-content:center"><button class="primary" data-next>${i < steps.length - 1 ? 'التالي · Next' : 'هيا نبدأ · Start'}</button><button data-skip>تخطّي</button></div></div>`; m.querySelector('[data-next]').onclick = () => { if (i < steps.length - 1) { i++; draw(); } else close(); }; m.querySelector('[data-skip]').onclick = close; m.querySelector('[data-next]').focus(); };
    const close = () => { m.remove(); E.S.intro = 1; E.save(); };
    document.body.appendChild(m); draw();
    m.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }
  if (!E.S.intro) setTimeout(intro, 400);
  const start = location.hash.replace('#/', '');
  E.show(E.tabs.some(t => t.id === start) ? start : 'home', false);
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    const hadController = !!navigator.serviceWorker.controller; let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadController && !reloaded) { reloaded = true; location.reload(); } });
    navigator.serviceWorker.register('sw.js').catch(() => { /* offline cache is optional */ });
  }
})();
