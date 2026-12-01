/* More drawings: logging, tanks, pumps, offshore structures, shipping, fire, storage. (64×64, same style as icons-lab.js) */
(function () {
  "use strict";
  const E = window.EL; E.icons = E.icons || {};
  const L = 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
  const WATER = 'fill="#38bdf8" fill-opacity=".5" stroke="none"', OIL = 'fill="#f59e0b" fill-opacity=".65" stroke="none"', SOFT = 'fill="currentColor" fill-opacity=".14" stroke="none"', ROCK = 'fill="#a8a29e" fill-opacity=".5" stroke="none"';
  const add = (k, inner) => { E.icons[k] = inner; };

  add("logging-tool", `<rect ${ROCK} x="4" y="8" width="20" height="48"/><path ${L} d="M4 8H24V56H4Z"/><path ${L} d="M44 4V16M40 16H48V48H40ZM44 48V56"/><rect ${SOFT} x="40" y="16" width="8" height="32"/><path ${L} d="M26 32H38M30 28L26 32L30 36"/><path ${L} d="M44 24H48M44 32H48M44 40H48"/>`);
  add("floating-roof-tank", `<path ${OIL} d="M14 22H50V52Q50 56 46 56H18Q14 56 14 52Z"/><path ${L} d="M14 12V52Q14 56 18 56H46Q50 56 50 52V12M14 12H50"/><path ${L} d="M12 22H52" stroke-width="3"/><path ${L} d="M20 12V22M44 12V22" stroke-dasharray="2 2"/>`);
  add("sphere-tank", `<circle ${SOFT} cx="32" cy="28" r="18"/><circle ${L} cx="32" cy="28" r="18"/><path ${L} d="M14 28H50M20 16Q32 22 44 16M20 40Q32 34 44 40"/><path ${L} d="M20 42L14 58M44 42L50 58M32 46V58M10 58H54"/>`);
  add("bullet-tank", `<path ${SOFT} d="M10 20H54V40H10Z"/><path ${L} d="M10 24Q10 20 14 20H50Q54 20 54 24V36Q54 40 50 40H14Q10 40 10 36ZM18 40V52M46 40V52M12 52H52M32 20V12M28 12H36"/>`);
  add("centrifugal-pump", `<circle ${SOFT} cx="26" cy="36" r="16"/><path ${L} d="M26 20C38 20 42 32 38 40C34 48 22 50 16 42C10 34 14 22 26 20Z"/><path ${L} d="M26 36L34 30M26 36L20 28M26 36L22 44"/><path ${L} d="M26 20V10H58M42 36H60M6 36H10M18 54H34M26 52V56"/><circle cx="26" cy="36" r="2.4" fill="currentColor"/>`);
  add("subsea-tree", `<path ${WATER} d="M2 12Q8 8 14 12T26 12T38 12T50 12T62 12V60H2Z"/><path ${L} d="M2 12Q8 8 14 12T26 12T38 12T50 12T62 12"/><path ${ROCK} d="M2 54H62V60H2Z"/><path ${L} d="M32 54V26M26 26H38M26 34H38M24 44H40M32 26V18M28 18H36M44 36H56M20 40H8"/><path ${L} d="M32 18V12" stroke-dasharray="2 2"/>`);
  add("jacket", `<path ${WATER} d="M2 34Q8 30 14 34T26 34T38 34T50 34T62 34V62H2Z"/><path ${L} d="M12 12H52V20H12ZM18 20L12 58M46 20L52 58M24 20V58M40 20V58M17 36H47M14 48H50M24 36L40 48M40 36L24 48"/><path ${L} d="M44 12V6H52V12M20 12V8"/>`);
  add("tlp", `<path ${WATER} d="M2 26Q8 22 14 26T26 26T38 26T50 26T62 26V62H2Z"/><path ${L} d="M12 8H52V16H12ZM16 16V32M48 16V32M12 32H20M44 32H52M16 32V56M48 32V56M16 56L12 60M48 56L52 60"/><rect ${SOFT} x="12" y="8" width="40" height="8"/>`);
  add("spar", `<path ${WATER} d="M2 22Q8 18 14 22T26 22T38 22T50 22T62 22V62H2Z"/><path ${L} d="M10 8H54V16H10Z"/><path ${L} d="M26 16V56Q32 60 38 56V16"/><rect ${SOFT} x="26" y="16" width="12" height="40"/><path ${L} d="M26 30L10 52M38 30L54 52"/>`);
  add("fpso", `<path ${WATER} d="M2 44Q8 40 14 44T26 44T38 44T50 44T62 44V60H2Z"/><path ${L} d="M6 38H58L52 48H12Z"/><path ${SOFT} d="M6 38H58L52 48H12Z"/><path ${L} d="M14 38V28H26V38M32 38V22H38V38M44 38V30H50V38M32 22V16M28 16H36"/><path d="M14 16Q18 22 16 26Q12 28 10 24Q10 20 14 16Z" fill="#f97316" fill-opacity=".7" stroke="none"/>`);
  add("tanker", `<path ${WATER} d="M2 46Q8 42 14 46T26 46T38 46T50 46T62 46V60H2Z"/><path ${L} d="M4 36H60L54 46H10Z"/><path ${SOFT} d="M4 36H60L54 46H10Z"/><path ${L} d="M46 36V26H54V36M14 36V30M24 36V30M34 36V30M12 30H36"/>`);
  add("pig", `<path ${SOFT} d="M4 24H60V40H4Z"/><path ${L} d="M4 24H60M4 40H60"/><path ${L} d="M16 28Q24 26 32 28V36Q24 38 16 36ZM32 28L40 32L32 36"/><path ${L} d="M28 24V20M24 20H32"/><path ${L} d="M20 28V36M26 28V36" opacity=".6"/>`);
  add("top-drive", `<rect ${SOFT} x="20" y="6" width="24" height="18" rx="3"/><path ${L} d="M20 9Q20 6 23 6H41Q44 6 44 9V21Q44 24 41 24H23Q20 24 20 21ZM32 24V36M28 36H36L34 42H30ZM32 42V58M14 12L20 12M44 12H52M14 6V30M52 6V30"/><path ${L} d="M26 14H38M26 18H38"/>`);
  add("salt-cavern", `<rect ${ROCK} x="4" y="14" width="56" height="46"/><path ${L} d="M4 14H60V60H4Z"/><path ${SOFT} d="M22 34Q22 26 32 26Q42 26 42 34V44Q42 52 32 52Q22 52 22 44Z"/><path ${L} d="M22 34Q22 26 32 26Q42 26 42 34V44Q42 52 32 52Q22 52 22 44ZM32 26V6M28 6H36"/><path ${GAS_FILL()} />`);
  function GAS_FILL() { return 'd="M24 36H40V44Q40 50 32 50Q24 50 24 44Z" fill="#a3e635" fill-opacity=".6" stroke="none"'; }
  add("fire-triangle", `<path ${SOFT} d="M32 8L58 54H6Z"/><path ${L} d="M32 8L58 54H6Z"/><path d="M32 22Q40 32 36 40Q32 44 28 40Q26 32 32 22Z" fill="#f97316" fill-opacity=".75" stroke="none"/><path ${L} d="M14 46H22M42 46H50M30 52H34" opacity=".5"/>`);
  add("christmas-tree", `<path ${L} d="M32 56V20M24 20H40M22 28H42M24 36H40M20 44H44M16 56H48"/><path ${L} d="M28 12H36V20H28Z"/><path ${L} d="M40 28H54M42 36H54M10 28H22"/><circle ${L} cx="52" cy="14" r="5"/><path ${L} d="M52 14L54 11"/>`);
  add("flow-meter", `<path ${L} d="M4 40H18M46 40H60"/><rect ${SOFT} x="18" y="30" width="28" height="20" rx="4"/><path ${L} d="M18 34Q18 30 22 30H42Q46 30 46 34V46Q46 50 42 50H22Q18 50 18 46Z"/><circle ${L} cx="32" cy="40" r="5"/><path ${L} d="M32 30V22M24 22H40V14H24Z"/><path ${L} d="M28 18H36"/>`);
  add("rig-floor", `<path ${L} d="M8 56H56M8 56V44H56V56"/><rect ${SOFT} x="8" y="44" width="48" height="12"/><path ${L} d="M32 44V8M26 8H38M28 20H36M28 32H36"/><circle ${L} cx="32" cy="44" r="6"/><path ${L} d="M12 40V24M52 40V24M12 24L20 18M52 24L44 18" opacity=".6"/>`);
  add("lng-tank", `<path ${SOFT} d="M12 20H52V50H12Z"/><path ${L} d="M12 20Q12 12 32 12Q52 12 52 20V50H12Z"/><path ${WATER} d="M16 36H48V48H16Z"/><path ${L} d="M40 6L44 12M24 6L20 12" opacity=".6"/><path ${L} d="M8 24L56 24" stroke-dasharray="2 3"/><path ${L} d="M30 6L32 12M34 6L32 12"/>`);
  add("safety-valve", `<path ${L} d="M10 48H54M32 48V28M24 28H40M28 28V16Q28 10 32 10Q36 10 36 16V28"/><path ${SOFT} d="M22 38L32 48L22 58M42 38L32 48L42 58" />`);
})();
