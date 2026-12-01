/* Loads every data file (in tools/data-order.json order) into a sandbox (no DOM) and returns window.EL. Shared by the validator and tests. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
module.exports = function load() {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const EL = { data: {}, mod: {}, esc, $: () => null, $$: () => [], shuffle: a => a.slice(), pick: a => a[0] };
  const ctx = { window: { EL }, console };
  vm.createContext(ctx);
  const order = JSON.parse(fs.readFileSync(path.join(__dirname, 'data-order.json'), 'utf8'));
  for (const f of order) vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/data', f + '.js'), 'utf8'), ctx, { filename: f + '.js' });
  return EL;
};
