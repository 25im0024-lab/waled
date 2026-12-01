/* How to SAY numbers, units, formulas and symbols in English (US). Row: [written, spoken (read by the voice), Arabic note, category]. */
(function () {
  "use strict";
  const E = window.EL;
  const cats = [{ id: "num", icon: "🔢", ar: "الأرقام والنسب" }, { id: "unit", icon: "📏", ar: "الوحدات الحقلية والمخبرية" }, { id: "chem", icon: "🧪", ar: "الصيغ والمركّبات" }, { id: "math", icon: "➗", ar: "الرموز والمعادلات" }, { id: "ref", icon: "📄", ar: "الأوراق والجداول" }];
  const R = (c, rows) => rows.map(r => [r[0], r[1], r[2], c]);
  const rows = [].concat(
    R("num", [
      ["0.5", "zero point five", "الفاصلة العشرية تُنطق point وكل رقم بعدها يُنطق منفردًا."], ["3.14", "three point one four", "بعد point تُقرأ الأرقام واحدًا واحدًا."], ["0.05", "zero point zero five", "الأصفار بعد الفاصلة تُنطق zero."],
      ["2,500", "two thousand five hundred", "الفاصلة للآلاف ولا تُنطق."], ["1,250,000", "one million two hundred fifty thousand", "في الإنجليزية الأمريكية لا نقول and."], ["1.5 × 10⁻⁴", "one point five times ten to the minus four", "الأس السالب: to the minus."],
      ["2 × 10⁵", "two times ten to the fifth", "ten to the fifth = 10 أس 5."], ["10⁻³", "ten to the minus three", ""], ["5%", "five percent", "percent بدون s."], ["1/2", "one half", ""], ["3/4", "three quarters", ""], ["2/3", "two thirds", ""],
      ["3:1", "three to one", "النسبة تُقرأ to."], ["50:50", "fifty fifty", "نسبة متساوية."], ["±5%", "plus or minus five percent", ""], ["~120", "approximately one hundred twenty", "الرمز ~ يُقرأ approximately."],
      ["> 90", "greater than ninety", ""], ["< 10", "less than ten", ""], ["≥ 100", "greater than or equal to one hundred", ""], ["≤ 50", "less than or equal to fifty", ""], ["10–20", "ten to twenty", "المدى يُقرأ to."], ["1st, 2nd, 3rd", "first, second, third", "الأعداد الترتيبية."]
    ]),
    R("unit", [
      ["120 cP", "one hundred twenty centipoise", "وحدة لزوجة. 1 cP = 1 mPa·s."], ["0.5 Pa·s", "zero point five pascal seconds", ""], ["100 s⁻¹", "one hundred per second", "تُقرأ per second أو reciprocal seconds."],
      ["25 °C", "twenty-five degrees Celsius", ""], ["300 K", "three hundred kelvin", "كلفن بدون كلمة degrees."], ["3,000 psi", "three thousand P S I", "psi = pounds per square inch."], ["200 bar", "two hundred bar", ""],
      ["15 MPa", "fifteen megapascals", ""], ["100 kPa", "one hundred kilopascals", ""], ["1 atm", "one atmosphere", ""], ["1,500 bbl/d", "fifteen hundred barrels per day", "في الأرقام التقريبية نقول fifteen hundred."],
      ["60 bpm", "sixty barrels per minute", "معدل الضخ في التكسير."], ["5 mD", "five millidarcies", "وحدة النفاذية."], ["250 mL", "two hundred fifty milliliters", ""], ["2 g/cm³", "two grams per cubic centimeter", ""],
      ["0.85 g/mL", "zero point eight five grams per milliliter", ""], ["30 kg/m³", "thirty kilograms per cubic meter", ""], ["500 rpm", "five hundred revolutions per minute", ""], ["10 mN/m", "ten millinewtons per meter", "وحدة التوتر السطحي."],
      ["150,000 mg/L", "one hundred fifty thousand milligrams per liter", ""], ["10 ppm", "ten parts per million", ""], ["2.5 wt%", "two point five weight percent", ""], ["0.2 vol%", "zero point two volume percent", ""],
      ["1 mol/L", "one mole per liter", "تُقرأ أيضًا one molar."], ["0.1 M", "zero point one molar", ""], ["50 nm", "fifty nanometers", ""], ["5 µm", "five micrometers", "تُسمّى أيضًا microns."],
      ["3 ft", "three feet", ""], ["10 in", "ten inches", ""], ["40 °API", "forty degrees API", ""], ["10 Hz", "ten hertz", ""], ["5 kW", "five kilowatts", ""], ["2 MMscf/d", "two million standard cubic feet per day", ""], ["1 psi/ft", "one P S I per foot", "تدرّج الضغط."]
    ]),
    R("chem", [
      ["H₂O", "H two O", "الماء. تُقرأ الأرقام السفلية كأعداد."], ["CO₂", "C O two", "ثاني أكسيد الكربون."], ["CH₄", "C H four", "الميثان."], ["H₂S", "H two S", "كبريتيد الهيدروجين."], ["NaCl", "N A C L", "كلوريد الصوديوم (sodium chloride)."],
      ["NaOH", "sodium hydroxide", "غالبًا يُنطق الاسم الكامل."], ["HCl", "hydrochloric acid", ""], ["C₂H₄", "C two H four", "الإيثيلين."], ["C₆H₆", "C six H six", "البنزين."], ["pH 7", "P H seven", ""], ["Ca²⁺", "calcium two plus", "الأيون الموجب."],
      ["Cl⁻", "chloride ion", ""], ["SO₄²⁻", "sulfate ion", ""], ["CaCO₃", "calcium carbonate", ""]
    ]),
    R("math", [
      ["y = mx + c", "y equals m x plus c", ""], ["x²", "x squared", ""], ["x³", "x cubed", ""], ["√x", "the square root of x", ""], ["log₁₀", "log base ten", ""], ["ln", "natural log", ""], ["α", "alpha", ""], ["β", "beta", ""],
      ["γ̇", "gamma dot", "معدل القص (shear rate)."], ["τ", "tau", "إجهاد القص (shear stress)."], ["η", "eta", "اللزوجة."], ["μ", "mu", "اللزوجة أو ميكرو."], ["ρ", "rho", "الكثافة."], ["σ", "sigma", "الانحراف المعياري أو الإجهاد."], ["Δ", "delta", ""], ["Δp", "delta P", "فرق الضغط."],
      ["π", "pi", ""], ["∝", "is proportional to", ""], ["≈", "is approximately equal to", ""], ["≠", "does not equal", ""], ["R² = 0.98", "R squared equals zero point nine eight", ""], ["n = 0.4", "n equals zero point four", ""],
      ["G′ and G″", "G prime and G double prime", "معاملا التخزين والفقد."], ["tan δ", "tan delta", ""], ["τ = K γ̇ⁿ", "tau equals K gamma dot to the n", "نموذج قانون القدرة."], ["η = τ / γ̇", "eta equals tau divided by gamma dot", ""]
    ]),
    R("ref", [
      ["Fig. 3", "Figure three", ""], ["Table 2", "Table two", ""], ["Eq. (2)", "Equation two", ""], ["Sec. 3.1", "Section three point one", ""], ["Ref. [4]", "reference four", ""], ["et al.", "et al", "تُقرأ et al وتعني «وآخرون»."],
      ["e.g.", "for example", ""], ["i.e.", "that is", ""], ["vs.", "versus", ""], ["p < 0.05", "p is less than zero point zero five", ""], ["95% CI", "ninety-five percent confidence interval", ""], ["n = 12", "n equals twelve", "حجم العيّنة."], ["SD", "standard deviation", ""], ["2019", "twenty nineteen", "السنوات: twenty twenty-four."], ["2005", "two thousand five", "السنوات من 2000 إلى 2009: two thousand five."]
    ])
  );
  E.data.numbers = { cats, rows, sample: "Hydraulic fracturing fluids must carry proppant into the fracture and then release it with little residue. In this study, the viscosity of a polymer solution was measured at shear rates from 1 to 1,000 per second and at temperatures from 25 to 90 degrees Celsius. The viscosity decreased as the shear rate increased, which indicates shear thinning behavior. The apparent viscosity at 100 per second was 120 centipoise at 25 degrees Celsius, but only 45 centipoise at 90 degrees Celsius. The surfactant lowered the interfacial tension to less than 1 millinewton per meter, and a stable microemulsion formed. These results suggest that a lower polymer loading may be possible when the temperature is controlled." };
})();
