#!/usr/bin/env node
/* One-page bilingual pocket card for shop-floor staff: the 30 most useful retail phrases, taken verbatim from the app data
   (the script stops if a phrase is missing, so the card can never drift from the app).
   Usage: node tools/make-pocket-card.js   →  guide/retail-pocket-card.pdf  (needs Playwright) */
'use strict';
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const d = require('./load-data.js')().data;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const GROUPS = [
  ['👋', 'الترحيب · Welcome', ['Good morning, and welcome to our store.', 'How can I help you today?', 'Please let me know if you need any help.', 'Thank you for visiting us. Have a nice day.']],
  ['📏', 'المقاس · Sizes', ['What size do you usually wear?', 'Would you like to try it on?', 'The fitting rooms are over there. You can take up to five items.', 'Let me check the stockroom for your size.', 'Do you have this in a bigger size?']],
  ['💰', 'السعر والدفع · Price & payment', ['How much is this?', 'It\'s twenty per cent off today.', 'Would you like to pay by cash or by card?', 'Yes, we accept K-Net, credit cards and cash.', 'Here is your change, and here is your receipt.']],
  ['🔄', 'الإرجاع · Returns', ['I\'d like to return this, please.', 'Do you have your receipt with you?', 'Would you prefer an exchange or a refund?', 'I\'m very sorry for the inconvenience.', 'I\'ll need to ask my manager for approval.']],
  ['🛍️', 'البيع · Selling', ['This would look great on you.', 'Do you have a budget in mind?', 'Would you like me to wrap it as a gift?', 'You don\'t have to decide now. I can hold it for you until tomorrow.']],
  ['📞', 'الهاتف · Phone', ['Hello, this is the store. How may I help you?', 'Let me check for you. Could you hold on a moment, please?', 'Could I have your name and phone number, please?', 'I\'m sorry, could you repeat that more slowly, please?']],
  ['🤝', 'مع المدير والزملاء · Manager & team', ['I didn\'t understand. Could you explain it again, please?', 'Could I swap shifts with Ahmad on Thursday?', 'Thank you for training me. I\'m learning fast.']]
];

const all = new Map();
for (const u of d.retail.units) for (const p of u.phrases) all.set(p[0], p[1]);
for (const p of d.start.phrases) if (!all.has(p[0])) all.set(p[0], p[1]);
for (const u of d.work.units) for (const p of u.phrases) if (!all.has(p[0])) all.set(p[0], p[1]);
let n = 0; const missing = [];
for (const g of GROUPS) for (const e of g[2]) { n++; if (!all.has(e)) missing.push(e); }
if (missing.length) { console.error('Missing from app data:\n  ' + missing.join('\n  ')); process.exit(1); }

const html = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>
@page{size:A4;margin:9mm 10mm}
*{box-sizing:border-box}body{font-family:"Noto Naskh Arabic","Noto Sans Arabic","DejaVu Sans",system-ui,Arial,sans-serif;color:#1b2430;font-size:8.6pt;line-height:1.35;margin:0}
.en{direction:ltr;unicode-bidi:isolate;text-align:left}.ar{direction:rtl;unicode-bidi:isolate;text-align:right;color:#27527a}
header{display:flex;justify-content:space-between;align-items:baseline;border-bottom:2.5px solid #2563eb;padding-bottom:3pt;margin-bottom:5pt}
header h1{font-size:15pt;margin:0}header .ar{font-size:10pt}
.cols{columns:2;column-gap:9pt}
.g{break-inside:avoid;margin-bottom:6pt;border:1px solid #cfd8e3;border-radius:6px;overflow:hidden}
.g h2{margin:0;font-size:8.8pt;background:#e8f0fe;color:#1d4ed8;padding:2pt 6pt}
.r{display:grid;grid-template-columns:1fr 1fr;gap:6pt;padding:2pt 6pt;border-top:1px solid #edf1f6}
.r .en{font-weight:600}.r .ar{font-size:8.2pt}
footer{margin-top:3pt;font-size:7pt;color:#667;text-align:center}
</style></head><body>
<header><h1 class="en">🛍️ Shop-floor pocket card</h1><div class="ar">بطاقة الجيب لعاملي المول</div></header>
<div class="cols">${GROUPS.map(g => `<section class="g"><h2>${g[0]} ${esc(g[1])}</h2>${g[2].map(e => `<div class="r"><div class="en">${esc(e)}</div><div class="ar">${esc(all.get(e))}</div></div>`).join('')}</section>`).join('')}</div>
<footer>English Hub · ${n} phrases · اقرأ كل عبارة بصوت عالٍ 3 مرات · الترجمة العربية لم يراجعها مدرّس معتمد</footer>
</body></html>`;

(async () => {
  const out = path.join(__dirname, '..', 'guide'); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage();
  await p.setContent(html, { waitUntil: 'load' });
  await p.pdf({ path: path.join(out, 'retail-pocket-card.pdf'), format: 'A4', printBackground: true });
  const pages = await p.evaluate(() => Math.ceil(document.documentElement.scrollHeight / 1122));   // ~A4 height in CSS px
  await b.close();
  console.log(`wrote guide/retail-pocket-card.pdf (${n} phrases, ~${pages} page(s) by height estimate)`);
})();
