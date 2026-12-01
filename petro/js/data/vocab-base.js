/* Base objects shared by every content file. Vocabulary row: [english, arabic, emoji, example EN, example AR].
   Section codes (the "level" of a topic/text/unit): PET · FRAC · CHEM · LAB · ACAD · ABBR */
(function () {
  "use strict";
  const E = window.EL;
  E.data.vocab = { topics: [], lex: {} };
  E.data.expressions = { colloc: [], phrasal: [] };
  E.data.reading = { texts: [] };
  E.data.listening = { dialogues: [], dictation: {} };
  E.data.writing = { tasks: [], errors: [], lessons: [] };
  E.data.speaking = { tasks: [], checks: [] };
  /* what the voice should read: abbreviations are spelled out letter by letter unless they are read as words */
  const SPOKEN = { OPEC: "oh peck", CAPEX: "cap ex", OPEX: "op ex", psi: "P S I", bbl: "barrel", mD: "millidarcy", cP: "centipoise", pH: "P H", H2S: "H two S", "Pa·s": "pascal second", "QA/QC": "Q A, Q C", ASTM: "A S T M", ISO: "I S O", viva: "vy va" };
  E.spoken = t => { t = String(t); return SPOKEN[t] || (/^[A-Z]{2,6}$/.test(t) ? t.split("").join(" ") : t); };
  /* a word that already exists in an earlier topic is not repeated (the first meaning wins) */
  const SEEN = new Set();
  E.vocabAdd = (id, level, icon, en, ar, words) => {
    const rows = words.filter(w => { const k = w[0].toLowerCase(); if (SEEN.has(k)) return false; SEEN.add(k); return true; });
    if (!rows.length) return;
    E.data.vocab.topics.push({ id, level, icon, en, ar, words: rows }); rows.forEach(w => { E.data.vocab.lex[w[0].toLowerCase()] = w[1]; });
  };
})();
