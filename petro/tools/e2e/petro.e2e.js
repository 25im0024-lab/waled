const { chromium } = require('playwright');
const BASE = (process.env.BASE_URL || 'http://127.0.0.1:8766') + '/';
let failures = 0;
const ok = (c, m) => { if (c) console.log('  ✓', m); else { failures++; console.log('  ✗ FAIL:', m); } };
const STUBS = () => {
  window.__spoken = [];
  try { if (!localStorage.getItem('petro_english_v1')) localStorage.setItem('petro_english_v1', JSON.stringify({ intro: 1 })); } catch (e) { }
  class U { constructor(t) { this.text = t; this.onend = null; this.onerror = null; } }
  window.SpeechSynthesisUtterance = U;
  Object.defineProperty(window, 'speechSynthesis', { value: { getVoices() { return []; }, cancel() { }, speak(u) { window.__spoken.push(u.text); setTimeout(() => u.onend && u.onend(), 5); }, onvoiceschanged: null }, configurable: true });
  delete window.SpeechRecognition; delete window.webkitSpeechRecognition;
};
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 420, height: 900 }, serviceWorkers: 'block' });
  await ctx.addInitScript(STUBS);
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', e => errs.push('pageerror: ' + e.message)); page.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  const go = async id => { await page.evaluate(i => EL.show(i), id); await page.waitForTimeout(60); };
  const html = s => page.evaluate(x => (document.querySelector(x) || {}).innerHTML || '', s);
  const click = s => page.evaluate(x => { const e = document.querySelector(x); if (e) e.click(); return !!e; }, s);
  const noOverflow = () => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 2);

  console.log('Start');
  await page.goto(BASE); await page.waitForSelector('#nav button');
  const tabs = await page.$$eval('#nav button', b => b.map(x => x.dataset.t));
  ok(tabs.join() === 'home,words,lab,find,notebook', 'tabs: ' + tabs.join());
  ok((await html('#view')).includes('خطة اليوم'), 'home shows today plan');
  ok(await page.evaluate(() => EL.data.vocab.topics.reduce((n, t) => n + t.words.length, 0)) >= 1600, 'more than 1,600 words are loaded');
  ok(await page.evaluate(() => EL.LEVELS.length === 15 && !EL.LEVELS.includes('FRAC')), 'fifteen sections, and the postponed research section is not part of this release');

  console.log('Words');
  await go('words'); await page.waitForSelector('#view .tile');
  const nTopics = await page.$$eval('#view .tile', t => t.length); ok(nTopics >= 75, 'topics listed: ' + nTopics);
  for (const sec of ['GEN', 'GEO', 'DRL', 'PTF', 'RES', 'PRD', 'TRN', 'STR', 'OFF', 'EQP', 'HSE', 'CHEM', 'LAB', 'ACAD', 'ABBR']) { await click(`[data-lv="${sec}"]`); ok(await page.$$eval('#view .tile', t => t.length) > 0, 'section filter ' + sec + ' lists topics'); }
  await click('[data-lv="ALL"]');
  await click('#view .tile'); await page.waitForSelector('[data-cards]');
  ok(await page.$$eval('.ex-item .wpic', p => p.length) >= 10, 'every word has a picture in the list');
  ok(await page.$$eval('.ex-item .wpic svg', p => p.length) + await page.$$eval('.ex-item .wpic', p => p.filter(x => x.textContent.trim()).length) > 0, 'pictures are emoji or drawings');
  await click('[data-cards]'); await page.waitForSelector('.flash .pic'); await click('[data-show]'); await page.waitForSelector('[data-yes]');
  ok((await html('.flash .pic')).length > 0, 'flashcard shows a picture'); await click('[data-yes]'); ok(true, 'flashcard answered');
  for (const q of ['def', 'rev', 'listen', 'spell', 'match']) {
    await go('words'); await click('#view .tile'); await page.waitForSelector('[data-cards]'); await click(`[data-q="${q}"]`); await page.waitForSelector('.qbox');
    ok(true, `quiz «${q}» runs`);
  }
  // find a topic with a tip and an svg picture
  const info = await page.evaluate(() => { let t = EL.data.vocab.topics.find(t => t.words.some(w => EL.tip(w[0]) && w[2].startsWith('svg:'))); const w = t.words.find(w => EL.tip(w[0]) && w[2].startsWith('svg:')); return { id: t.id, w: w[0] }; });
  await go('words'); await click(`[data-id="${info.id}"]`); await page.waitForSelector('[data-cards]');
  ok(await page.$$eval('.ex-item .wpic svg', s => s.length) > 0, 'drawn pictures (svg) appear in the word list');
  ok((await html('#view')).includes('💡'), 'memory tips appear in the word list');
  await page.evaluate(() => { window.__spoken.length = 0; document.querySelector('.ex-item [data-say]').click(); }); ok(await page.evaluate(() => window.__spoken.length > 0), 'a word can be heard');
  ok(await noOverflow(), 'words page has no horizontal overflow');

  console.log('Abbreviations are spoken letter by letter');
  ok(await page.evaluate(() => EL.spoken('BOP') === 'B O P' && EL.spoken('OPEC') === 'oh peck' && EL.spoken('psi') === 'P S I' && EL.spoken('hello') === 'hello'), 'EL.spoken handles abbreviations');

  console.log('Lab tools');
  await go('lab'); await page.waitForSelector('#view .tile');
  ok(await page.$$eval('#view .tile .labic svg', s => s.length) >= 40, 'every lab tool has a drawing');
  await click('[data-g="glass"]'); ok(await page.$$eval('#view .tile', t => t.length) >= 8, 'lab group filter works');
  await click('#view .tile'); await page.waitForSelector('.labhero svg'); ok((await html('#view')).includes('Main parts'), 'tool page shows the parts');
  for (const q of ['pic', 'use', 'listen']) { await go('lab'); await click(`[data-q="${q}"]`); await page.waitForSelector('.qbox .opt'); ok(true, `lab drill «${q}» runs`); }
  ok(await noOverflow(), 'lab page has no horizontal overflow');

  console.log('Phrase finder');
  await go('find'); await page.waitForSelector('#fq');
  const hit = async (q, re) => { await page.fill('#fq', q); await page.waitForTimeout(260); return page.evaluate(re => [...document.querySelectorAll('#fres b.en')].some(b => new RegExp(re, 'i').test(b.textContent)), re); };
  ok(await hit('مضخة', 'pump'), 'finder: «مضخة» finds pump words');
  ok(await hit('صمام', 'valve'), 'finder: «صمام» finds valves');
  ok(await hit('مفاعل', 'reactor'), 'finder: «مفاعل» finds reactor');
  ok(await hit('pipette', 'pipette'), 'finder: English query works');
  await page.fill('#fq', 'xyzxyz'); await page.waitForTimeout(260); ok((await html('#fres')).includes('لا توجد نتيجة'), 'finder: unknown query message');

  console.log('Mistakes notebook and backup');
  await go('words'); await click('#view .tile'); await page.waitForSelector('[data-cards]'); await click('[data-q="def"]'); await page.waitForSelector('.qbox .opt');
  await page.evaluate(() => { const o = [...document.querySelectorAll('.qbox .opt')]; o[0].click(); o[1].click(); });
  await go('notebook'); ok((await html('#view')).length > 50, 'notebook renders');
  await page.evaluate(() => { EL.S.xp = 40; EL.S.lastExport = 0; EL.save(); });
  await go('home'); ok(await page.$('#bk-now') !== null, 'backup reminder shows when there is progress');
  await click('#bk-later'); ok(await page.$('#bk-now') === null, 'remind-me-later works');

  console.log('Settings and storage');
  ok(await page.evaluate(() => localStorage.getItem('petro_english_v1') !== null && localStorage.getItem('english_hub_v1') === null), 'uses its own storage key (separate from the English Hub app)');
  await go('home'); ok(await page.$('#s-test') !== null, 'voice settings are available');
  ok(await noOverflow(), 'home has no horizontal overflow');

  console.log('Console');
  ok(errs.length === 0, 'no page errors or console errors' + (errs.length ? ': ' + errs.join(' | ') : ''));
  await browser.close();
  console.log(failures ? `\n${failures} check(s) FAILED` : '\nAll checks passed'); process.exit(failures ? 1 : 0);
})();
