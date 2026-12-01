/* Assigns each vocabulary topic to its section (GEN, GEO, DRL, PTF, RES, PRD, TRN, STR, OFF, EQP, HSE, CHEM, LAB, ACAD, ABBR).
   Loaded after the vocabulary files. Topics not listed here keep the section they were written with. */
(function () {
  "use strict";
  const E = window.EL;
  const MAP = {
    "pet-basics": "GEN", "pet-jobs": "GEN", "pet-biz": "GEN",
    "pet-geo": "GEO", "pet-geo2": "GEO",
    "pet-drill": "DRL", "pet-mud": "DRL",
    "lab-core": "PTF",
    "pet-reservoir": "RES", "pet-eor": "RES",
    "pet-prod": "PRD", "pet-flow": "PRD",
    "pet-facilities": "TRN",
    "pet-offshore": "OFF",
    "pet-equip": "EQP", "chem-materials": "EQP",
    "pet-hse": "HSE", "abbr-hse": "ABBR", "abbr-field": "ABBR", "abbr-lab": "ABBR",
    "eng-basics": "LAB"
  };
  E.data.vocab.topics.forEach(t => { if (MAP[t.id]) t.level = MAP[t.id]; else if (t.level === "PET") t.level = "GEN"; });
})();
