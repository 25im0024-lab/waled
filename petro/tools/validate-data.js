#!/usr/bin/env node
/* Content validator for Petro English. Run: node tools/validate-data.js (exit 1 on any error). */
'use strict';
const EL = require('./load-data.js')(), d = EL.data;
const errors = [], warns = [];
const err = (w, m) => errors.push(w + ': ' + m), warn = (w, m) => warns.push(w + ': ' + m);
const AR = /[؀-ۿ]/, LATIN = /[A-Za-z]/;
const BRIT = /\b(colour|centre|metre|litre|per cent|organis|realis|apologis|favour|programme|licence|cheque|grey|neighbour|behaviour|analyse|catalogue|tyre|jewellery|sulphur|aluminium|travell|cancell|modell|labell|practise)/i;
const sections = ['GEN', 'GEO', 'DRL', 'PTF', 'RES', 'PRD', 'TRN', 'STR', 'OFF', 'EQP', 'HSE', 'CHEM', 'LAB', 'ACAD', 'ABBR'];

/* vocabulary */
const ids = new Set(), seen = new Map(); let nWords = 0;
d.vocab.topics.forEach(t => {
  if (ids.has(t.id)) err('topic', 'duplicate id ' + t.id); ids.add(t.id);
  if (!sections.includes(t.level)) err('topic:' + t.id, 'unknown section ' + t.level);
  if (!t.words.length) err('topic:' + t.id, 'empty');
  t.words.forEach(w => {
    nWords++; const k = w[0].toLowerCase(), where = t.id + '/' + w[0];
    if (seen.has(k)) err(where, 'duplicate word (also in ' + seen.get(k) + ')'); seen.set(k, t.id);
    if (!LATIN.test(w[0])) err(where, 'english missing');
    if (!AR.test(w[1])) err(where, 'arabic meaning missing');
    if (!w[2]) err(where, 'no picture');
    if (w[2].startsWith('svg:') && !EL.icons[w[2].slice(4)]) err(where, 'unknown svg icon ' + w[2]);
    if (!LATIN.test(w[3] || '')) err(where, 'example (EN) missing');
    if (!AR.test(w[4] || '')) err(where, 'example (AR) missing');
    if (BRIT.test(w[0] + ' ' + w[3])) err(where, 'use American spelling');
    if (!/[.!?]$/.test(w[3])) warn(where, 'example has no final punctuation');
    const stem = w[0].toLowerCase().replace(/[^a-z ]/g, '').slice(0, 4);
    if (t.level !== 'ABBR' && !/\b(and|of|to)\b/.test(w[0]) && stem.length >= 4 && !w[3].toLowerCase().includes(stem) && !w[3].toLowerCase().replace(/[^a-z ]/g, '').includes(stem)) warn(where, 'example may not contain the word');
  });
});
/* expressions */
['colloc', 'phrasal'].forEach(k => d.expressions[k].forEach(r => { const w = 'expr:' + r[0]; if (!LATIN.test(r[0])) err(w, 'english'); if (!AR.test(r[1])) err(w, 'arabic'); if (!LATIN.test(r[3])) err(w, 'example'); if (!AR.test(r[4])) err(w, 'example arabic'); if (BRIT.test(r[0] + r[3])) err(w, 'American spelling'); }));
/* tips and picture map */
Object.entries(d.tips || {}).forEach(([k, v]) => { if (!seen.has(k)) warn('tip:' + k, 'no word with this name'); if (!AR.test(v)) err('tip:' + k, 'tip must be Arabic'); });
Object.entries(d.visualMap || {}).forEach(([k, v]) => { if (!seen.has(k.toLowerCase())) warn('visual:' + k, 'no word with this name'); if (v.startsWith('svg:') && !EL.icons[v.slice(4)]) err('visual:' + k, 'unknown icon ' + v); });
/* lab tools */
const toolIds = new Set();
d.labtools.tools.forEach(t => {
  const w = 'tool:' + t.id; if (toolIds.has(t.id)) err(w, 'duplicate'); toolIds.add(t.id);
  if (!EL.icons[t.icon]) err(w, 'no drawing');
  if (!LATIN.test(t.en) || !AR.test(t.ar)) err(w, 'names');
  [t.what, t.use, t.say, t.safe].forEach((p, i) => { if (!LATIN.test(p[0]) || !AR.test(p[1])) err(w, 'bilingual text #' + i); });
  if (!t.parts.length || t.parts.some(p => !LATIN.test(p[0]) || !AR.test(p[1] || ''))) err(w, 'parts need English and Arabic');
  if (!d.labtools.groups.some(g => g[0] === t.group)) err(w, 'unknown group ' + t.group);
  if (BRIT.test(t.en + t.use[0] + t.say[0])) err(w, 'American spelling');
});
/* drawings used nowhere */
const used = new Set([...Object.values(d.visualMap || {}).filter(v => v.startsWith('svg:')).map(v => v.slice(4)), ...d.labtools.tools.map(t => t.icon)]);
const unused = Object.keys(EL.icons).filter(k => !used.has(k)); if (unused.length) warn('icons', 'drawn but unused: ' + unused.join(', '));
/* optional data sets kept for later releases (validated only when loaded) */
if (d.numbers) d.numbers.rows.forEach(r => { if (!LATIN.test(r[1])) err('numbers:' + r[0], 'spoken form'); });
console.log(`topics ${d.vocab.topics.length} · words ${nWords} · expressions ${d.expressions.colloc.length + d.expressions.phrasal.length} · lab tools ${d.labtools.tools.length} · drawings ${Object.keys(EL.icons).length} · tips ${Object.keys(d.tips || {}).length}`);
warns.slice(0, 12).forEach(w => console.log('warn  ' + w)); if (warns.length > 12) console.log(`warn  … and ${warns.length - 12} more`);
if (errors.length) { errors.forEach(e => console.log('ERROR ' + e)); console.log(`\n${errors.length} error(s)`); process.exit(1); }
console.log('OK — no content errors');
