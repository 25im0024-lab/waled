/* Two more picture scenes for the retail section: a clothing store and a shoe store (inline SVG drawn for this tool). */
(function () {
  "use strict";
  const { R, C, El, P, L, T } = window.EL.vis;
  const O = (id, en, ar, ex, exAr, g, box) => ({ id, en, ar, ex, exAr, g, box });

  const floor = (wall, flr) => R(0, 0, 800, 345, wall) + R(0, 345, 800, 155, flr) + R(0, 338, 800, 10, "#7c5a3a") + [...Array(7)].map((_, i) => L(i * 130 + 40, 348, i * 130 - 20, 500, "#c9a77f", 2)).join("");
  const tee = (x, y, c) => P(`M${x} ${y} l14 -8 l12 0 l14 8 l10 14 l-12 8 l-4 -6 l0 40 l-40 0 l0 -40 l-4 6 l-12 -8z`, c);

  /* ---------- clothing store ---------- */
  const boutique = {
    id: "boutique", level: "A2", icon: "🛍️", en: "Clothing store", ar: "متجر ملابس",
    bg: floor("#f3e8ff", "#d9c2a0"),
    objects: [
      O("sale sign", "sale sign", "لافتة تخفيضات", "The sale sign says fifty per cent off.", "تقول لافتة التخفيضات خصم خمسين بالمئة.",
        R(300, 22, 200, 70, "#dc2626", 10) + R(308, 30, 184, 54, "none", 6, 'stroke="#fff" stroke-width="3"') + T(400, 62, "SALE", 34, "#fff", "middle", 'font-weight="800"') + T(400, 80, "up to 50% off", 13, "#fee2e2") + L(360, 0, 360, 22, "#6b7280", 3) + L(440, 0, 440, 22, "#6b7280", 3), [300, 22, 200, 70]),
      O("fitting room", "fitting room", "غرفة قياس", "The fitting room is on the left.", "غرفة القياس على اليسار.",
        R(14, 108, 140, 240, "#e2e8f0", 6) + R(22, 116, 124, 224, "#7c3aed", 4) + [0, 1, 2, 3, 4, 5].map(i => L(34 + i * 20, 118, 34 + i * 20, 338, "#6d28d9", 3)).join("") + R(14, 100, 140, 14, "#475569", 4) + C(130, 230, 5, "#fde047") + T(84, 90, "FITTING", 14, "#475569", "middle", 'font-weight="700"'), [14, 100, 140, 248]),
      O("mannequin", "mannequin", "عارضة أزياء (مانيكان)", "The mannequin is wearing a red dress.", "تلبس العارضة فستانًا أحمر.",
        C(222, 130, 17, "#e5e7eb") + R(216, 146, 12, 16, "#d1d5db") + P("M190 170 Q222 160 254 170 L262 250 L246 350 L198 350 L182 250 Z", "#dc2626") + R(192, 218, 60, 8, "#991b1b") + R(216, 350, 12, 6, "#6b7280") + R(196, 356, 52, 8, "#4b5563", 3), [178, 112, 90, 254]),
      O("clothes rack", "clothes rack", "حامل ملابس", "The shirts are on the clothes rack.", "القمصان على حامل الملابس.",
        L(290, 205, 480, 205, "#6b7280", 6) + L(300, 205, 300, 340, "#6b7280", 5) + L(470, 205, 470, 340, "#6b7280", 5) + R(290, 338, 30, 6, "#4b5563", 2) + R(450, 338, 30, 6, "#4b5563", 2) +
        [["#2563eb", 310], ["#16a34a", 340], ["#f59e0b", 370], ["#ec4899", 400], ["#0ea5e9", 430]].map(([c, x]) => L(x + 8, 205, x + 8, 214, "#374151", 2) + R(x - 4, 214, 24, 80, c, 4)).join(""), [286, 195, 200, 150]),
      O("hanger", "hanger", "علّاقة ملابس", "Please put the dress on a hanger.", "ضع الفستان على علّاقة من فضلك.",
        C(180, 52, 6, "none", 'stroke="#6b7280" stroke-width="3"') + P("M180 58 L150 90 L210 90 Z", "none", 'stroke="#6b7280" stroke-width="4" stroke-linejoin="round"') + L(180, 46, 180, 40, "#6b7280", 3), [148, 38, 64, 56]),
      O("price tag", "price tag", "بطاقة السعر", "The price tag says nine dinars and nine hundred fils.", "تقول بطاقة السعر تسعة دنانير وتسعمئة فلس.",
        L(500, 175, 520, 232, "#9ca3af", 2) + P("M508 232 L548 232 L556 252 L548 284 L508 284 Z", "#fef9c3", 'stroke="#a16207" stroke-width="2"') + C(528, 242, 4, "#a16207") + T(528, 268, "KD 9.900", 12, "#1b2430", "middle", 'font-weight="700"'), [502, 228, 58, 60]),
      O("shelf", "shelf", "رفّ", "The sweaters are folded on the shelf.", "السترات الصوفية مطويّة على الرف.",
        R(540, 100, 240, 8, "#8b5a2b") + R(540, 170, 240, 8, "#8b5a2b") + R(540, 240, 240, 8, "#8b5a2b") + R(536, 100, 8, 148, "#6f4720") + R(776, 100, 8, 148, "#6f4720") +
        [["#2563eb", 560], ["#f59e0b", 612]].map(([c, x]) => R(x, 78, 44, 22, c, 3) + R(x, 56, 44, 22, "#fff", 3) + R(x + 2, 56, 40, 22, c, 3, 'opacity=".75"')).join("") +
        [["#16a34a", 560], ["#dc2626", 608], ["#7c3aed", 656]].map(([c, x]) => R(x, 148, 40, 22, c, 3) + R(x, 126, 40, 22, c, 3, 'opacity=".75"')).join("") + [["#0ea5e9", 560], ["#f472b6", 612], ["#eab308", 664]].map(([c, x]) => R(x, 218, 44, 22, c, 3) + R(x, 196, 44, 22, c, 3, 'opacity=".75"')).join(""), [536, 52, 250, 198]),
      O("handbag", "handbag", "حقيبة يد", "She likes this black handbag.", "تعجبها هذه الحقيبة السوداء.",
        R(566, 316, 76, 22, "#6b7280", 3) + R(570, 338, 8, 8, "#6b7280") + R(630, 338, 8, 8, "#6b7280") + P("M578 316 L574 280 L634 280 L630 316 Z", "#111827") + P("M590 280 Q604 252 618 280", "none", 'stroke="#111827" stroke-width="5"') + C(604, 296, 4, "#fbbf24"), [562, 250, 84, 98]),
      O("mirror", "mirror", "مرآة", "Look at yourself in the mirror.", "انظر إلى نفسك في المرآة.",
        El(730, 330, 36, 62, "#7c5a3a") + El(730, 330, 30, 56, "#bfe3ff") + P("M708 300 Q730 270 750 300", "none", 'stroke="#fff" stroke-width="4" opacity=".7"') + L(715, 380, 705, 408, "#7c5a3a", 5) + L(745, 380, 755, 408, "#7c5a3a", 5), [692, 264, 78, 144]),
      O("cash desk", "cash desk", "طاولة الدفع", "Please pay at the cash desk.", "ادفع عند طاولة الدفع من فضلك.",
        R(300, 392, 220, 78, "#78350f", 5) + R(296, 384, 228, 12, "#a16207", 4) + R(320, 348, 70, 36, "#374151", 4) + R(328, 354, 54, 16, "#86efac", 2) + R(340, 372, 30, 8, "#9ca3af", 2) + R(420, 366, 70, 18, "#e5e7eb", 3) + T(455, 379, "RECEIPT", 9, "#374151"), [296, 346, 232, 126]),
      O("shopping bag", "shopping bag", "كيس تسوّق", "Here is your shopping bag.", "تفضّل كيس التسوّق.",
        R(558, 410, 56, 62, "#f43f5e", 4) + P("M572 410 Q586 380 600 410", "none", 'stroke="#9f1239" stroke-width="4"') + T(586, 446, "♥", 22, "#fff"), [554, 380, 64, 94])
    ]
  };

  /* ---------- shoe store ---------- */
  const shoe = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${P("M0 40 L0 22 Q4 12 20 12 L34 18 Q50 24 70 26 Q92 28 92 40 Z", c)}${R(0, 40, 92, 10, "#f8fafc", 4, 'stroke="#9ca3af" stroke-width="1"')}${L(34, 20, 46, 26, "#fff", 3)}${L(44, 16, 56, 22, "#fff", 3)}</g>`;
  const shoestore = {
    id: "shoestore", level: "A2", icon: "👟", en: "Shoe store", ar: "محل أحذية",
    bg: floor("#ecfeff", "#d6c4a8"),
    objects: [
      O("sale sign", "sale sign", "لافتة تخفيضات", "Look at the sale sign. Shoes are thirty per cent off.", "انظر إلى لافتة التخفيضات. الأحذية بخصم ثلاثين بالمئة.",
        R(290, 18, 220, 64, "#f97316", 10) + T(400, 52, "SHOES SALE", 28, "#fff", "middle", 'font-weight="800"') + T(400, 72, "30% off", 14, "#ffedd5") + L(350, 0, 350, 18, "#6b7280", 3) + L(450, 0, 450, 18, "#6b7280", 3), [290, 18, 220, 64]),
      O("sneakers", "sneakers", "حذاء رياضي", "These sneakers are light and comfortable.", "هذا الحذاء الرياضي خفيف ومريح.",
        R(30, 150, 240, 8, "#8b5a2b") + shoe(70, 100, "#2563eb"), [60, 98, 112, 54]),
      O("high heels", "high heels", "حذاء بكعب عالٍ", "She wears high heels to weddings.", "ترتدي كعبًا عاليًا في حفلات الزفاف.",
        P("M190 150 L190 112 Q196 100 212 102 L232 126 Q250 136 262 140 L262 150 Z", "#dc2626") + R(190, 146, 74, 6, "#7f1d1d", 3) + P("M196 118 L200 150 L190 150 Z", "#7f1d1d"), [186, 98, 82, 56]),
      O("boots", "boots", "جزمة", "These boots are waterproof.", "هذه الجزمة مقاومة للماء.",
        R(300, 150, 250, 8, "#8b5a2b") + P("M330 150 L330 96 L362 96 L364 124 Q392 128 396 150 Z", "#78350f") + R(330, 146, 70, 8, "#451a03", 3) + L(330, 108, 362, 108, "#451a03", 2), [326, 92, 76, 64]),
      O("sandals", "sandals", "صندل", "Sandals are great for the summer.", "الصنادل رائعة للصيف.",
        R(430, 144, 90, 8, "#92400e", 4) + P("M432 144 L520 144 L514 130 L440 130 Z", "#f59e0b") + L(458, 132, 470, 144, "#92400e", 5) + L(486, 132, 496, 144, "#92400e", 5) + P("M440 130 Q476 108 514 130", "none", 'stroke="#92400e" stroke-width="5"'), [428, 106, 96, 50]),
      O("slippers", "slippers", "خُفّ منزلي", "I wear slippers at home.", "أرتدي الخفّ في البيت.",
        R(590, 150, 190, 8, "#8b5a2b") + El(640, 138, 34, 14, "#a78bfa") + El(626, 134, 18, 8, "#c4b5fd") + El(722, 138, 34, 14, "#a78bfa") + El(708, 134, 18, 8, "#c4b5fd"), [598, 118, 150, 40]),
      O("shoe box", "shoe box", "علبة حذاء", "The shoes are in the shoe box.", "الحذاء في علبة الحذاء.",
        R(60, 230, 110, 40, "#b45309", 3) + R(56, 222, 118, 14, "#d97706", 3) + R(60, 270, 110, 40, "#92400e", 3) + R(56, 262, 118, 12, "#b45309", 3) + T(115, 256, "SIZE 42", 12, "#fff", "middle", 'font-weight="700"'), [54, 220, 124, 94]),
      O("stool", "stool", "كرسي قياس", "Please sit on the stool and try the shoes.", "اجلس على الكرسي وجرّب الحذاء.",
        R(330, 340, 120, 24, "#0f766e", 8) + R(342, 364, 8, 56, "#134e4a") + R(430, 364, 8, 56, "#134e4a"), [326, 336, 130, 88]),
      O("foot measure", "foot measure", "جهاز قياس القدم", "Let me measure your foot.", "دعني أقيس قدمك.",
        R(480, 400, 130, 30, "#94a3b8", 4) + R(488, 392, 114, 14, "#e2e8f0", 3) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => L(496 + i * 13, 392, 496 + i * 13, 400, "#475569", 2)).join("") + R(484, 372, 12, 30, "#475569", 2), [478, 370, 136, 62]),
      O("socks", "socks", "جوارب", "Try the shoes with socks.", "جرّب الحذاء مع الجوارب.",
        P("M650 330 L674 330 L674 380 Q674 404 698 408 L698 424 Q650 424 650 392 Z", "#fb7185") + R(650, 330, 24, 10, "#fff") + P("M700 330 L724 330 L724 380 Q724 404 748 408 L748 424 Q700 424 700 392 Z", "#38bdf8") + R(700, 330, 24, 10, "#fff"), [644, 326, 110, 102])
    ]
  };

  // Label positions for the "Show names" overlay (the default, box centre, would sit on top of the drawing)
  const LAB = {
    boutique: { "sale sign": [400, 112], "price tag": [548, 308], handbag: [604, 364], shelf: [660, 270], "clothes rack": [380, 322], hanger: [182, 110] },
    shoestore: { "sale sign": [400, 106], sneakers: [118, 182], "high heels": [228, 182], boots: [364, 182], sandals: [478, 182], slippers: [690, 182], "foot measure": [548, 452] }
  };
  [boutique, shoestore].forEach(sc => sc.objects.forEach(o => { const l = LAB[sc.id][o.id]; if (l) o.lab = l; }));
  window.EL.data.scenes.push(boutique, shoestore);
})();
