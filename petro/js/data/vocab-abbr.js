/* Abbreviations and acronyms used in oil & gas, the laboratory and research.
   Row: [abbreviation, "full form — Arabic meaning", example EN, example AR]. The spoken form is the abbreviation itself. */
(function () {
  "use strict";
  const E = window.EL;
  const T = (id, level, icon, en, ar, rows) => E.vocabAdd(id, level, icon, en, ar, rows.map(r => [r[0], r[1], r[4] || icon, r[2], r[3]]));

  T("abbr-field", "ABBR", "🔤", "Oil and gas abbreviations", "اختصارات النفط والغاز", [
    ["BOP", "Blowout Preventer — مانع الانفجار", "The BOP was tested before drilling.", "اختُبر مانع الانفجار قبل الحفر."],
    ["BHA", "Bottom Hole Assembly — تجميعة قاع البئر", "The BHA includes the bit and the drill collars.", "تضم تجميعة قاع البئر رأس الحفر وثقالات الحفر."],
    ["ROP", "Rate Of Penetration — معدل الاختراق", "ROP is measured in meters per hour.", "يُقاس معدل الاختراق بالمتر في الساعة."],
    ["WOB", "Weight On Bit — الوزن على الرأس", "Reduce the WOB to avoid damaging the bit.", "خفّض الوزن على الرأس لتجنب تلف الرأس."],
    ["TD", "Total Depth — العمق الكلي", "The well reached TD at 4,200 meters.", "بلغت البئر العمق الكلي عند 4200 متر."],
    ["MD", "Measured Depth — العمق المقاس", "Measured depth follows the wellbore path.", "يتبع العمق المقاس مسار البئر."],
    ["TVD", "True Vertical Depth — العمق الرأسي الحقيقي", "TVD is always less than or equal to MD.", "العمق الرأسي الحقيقي أقل من العمق المقاس أو يساويه."],
    ["MWD", "Measurement While Drilling — القياس أثناء الحفر", "MWD tools send direction data to the surface.", "ترسل أدوات القياس أثناء الحفر بيانات الاتجاه إلى السطح."],
    ["LWD", "Logging While Drilling — التسجيل أثناء الحفر", "LWD gives formation data in real time.", "يعطي التسجيل أثناء الحفر بيانات التكوين لحظيًا."],
    ["NPT", "Non-Productive Time — الوقت غير المنتج", "Stuck pipe increases NPT.", "يزيد انحشار الأنبوب الوقت غير المنتج."],
    ["BHP", "Bottom Hole Pressure — ضغط قاع البئر", "BHP was recorded by a gauge.", "سُجّل ضغط قاع البئر بمقياس."],
    ["BHT", "Bottom Hole Temperature — حرارة قاع البئر", "BHT is 110 degrees Celsius.", "حرارة قاع البئر 110 درجات مئوية."],
    ["GOR", "Gas-Oil Ratio — نسبة الغاز إلى النفط", "The GOR increased after one year.", "ارتفعت نسبة الغاز إلى النفط بعد سنة."],
    ["WOR", "Water-Oil Ratio — نسبة الماء إلى النفط", "A high WOR increases water handling costs.", "ترفع نسبة الماء إلى النفط العالية تكلفة معالجة الماء."],
    ["OOIP", "Original Oil In Place — النفط الأصلي في المكان", "OOIP was estimated by volumetrics.", "قُدّر النفط الأصلي في المكان بالطريقة الحجمية."],
    ["EUR", "Estimated Ultimate Recovery — الاستخلاص النهائي المقدّر", "The EUR of this well is 600,000 barrels.", "الاستخلاص النهائي المقدّر لهذه البئر 600000 برميل."],
    ["EOR", "Enhanced Oil Recovery — الاستخلاص المعزّز للنفط", "EOR targets the oil left after waterflooding.", "يستهدف الاستخلاص المعزّز النفط المتبقي بعد حقن الماء."],
    ["IOR", "Improved Oil Recovery — تحسين الاستخلاص", "IOR includes infill drilling and waterflooding.", "يشمل تحسين الاستخلاص الحفر البيني وحقن الماء."],
    ["ESP", "Electric Submersible Pump — مضخة غاطسة كهربائية", "The ESP failed after eight months.", "تعطّلت المضخة الغاطسة الكهربائية بعد ثمانية أشهر."],
    ["PVT", "Pressure-Volume-Temperature — ضغط حجم حرارة", "The PVT report gives the bubble point.", "يعطي تقرير PVT نقطة الفقاعة."],
    ["API", "American Petroleum Institute — معهد البترول الأمريكي", "API gravity is measured in degrees.", "تُقاس كثافة API بالدرجات."],
    ["BOPD", "Barrels Of Oil Per Day — برميل نفط في اليوم", "The well produces 1,500 BOPD.", "تنتج البئر 1500 برميل نفط في اليوم."],
    ["MMSCFD", "Million Standard Cubic Feet per Day — مليون قدم مكعب قياسي يوميًا", "The plant processes 200 MMSCFD of gas.", "تعالج المحطة 200 مليون قدم مكعب قياسي يوميًا من الغاز."],
    ["FPSO", "Floating Production Storage and Offloading — وحدة عائمة للإنتاج والتخزين والتفريغ", "The FPSO stores oil offshore.", "تخزّن الوحدة العائمة النفط في البحر."],
    ["LNG", "Liquefied Natural Gas — غاز طبيعي مسال", "LNG is shipped in special tankers.", "يُشحن الغاز الطبيعي المسال في ناقلات خاصة."],
    ["NGL", "Natural Gas Liquids — سوائل الغاز الطبيعي", "NGL includes ethane, propane and butane.", "تشمل سوائل الغاز الطبيعي الإيثان والبروبان والبيوتان."],
    ["psi", "pounds per square inch — رطل لكل بوصة مربعة", "The pump pressure was 5,000 psi.", "كان ضغط المضخة 5000 رطل/بوصة مربعة."],
    ["bbl", "barrel — برميل", "One bbl equals 159 liters.", "البرميل الواحد يعادل 159 لترًا."],
    ["mD", "millidarcy — ميلي دارسي", "The permeability is 0.1 mD.", "النفاذية 0.1 ميلي دارسي."]
  ]);

  T("abbr-hse", "ABBR", "🦺", "HSE and operations abbreviations", "اختصارات السلامة والتشغيل", [
    ["HSE", "Health, Safety and Environment — الصحة والسلامة والبيئة", "HSE is our first priority.", "الصحة والسلامة والبيئة أولويتنا الأولى."],
    ["PPE", "Personal Protective Equipment — معدات الحماية الشخصية", "PPE must be worn at all times.", "يجب ارتداء معدات الحماية الشخصية في كل الأوقات."],
    ["SDS", "Safety Data Sheet — صحيفة بيانات السلامة", "Check the SDS before handling the chemical.", "راجع صحيفة بيانات السلامة قبل التعامل مع المادة."],
    ["H2S", "Hydrogen Sulfide — كبريتيد الهيدروجين", "H2S alarms sound at 10 parts per million.", "تنطلق إنذارات كبريتيد الهيدروجين عند 10 أجزاء في المليون."],
    ["PTW", "Permit To Work — تصريح العمل", "No work without a valid PTW.", "لا عمل دون تصريح عمل ساري."],
    ["JSA", "Job Safety Analysis — تحليل سلامة العمل", "The team completed a JSA before the job.", "أكمل الفريق تحليل سلامة العمل قبل العمل."],
    ["ESD", "Emergency Shutdown — الإيقاف الطارئ", "ESD closes all the main valves.", "يغلق الإيقاف الطارئ كل الصمامات الرئيسية."],
    ["LOTO", "Lockout Tagout — العزل والتأشير", "LOTO protects workers during maintenance.", "يحمي العزل والتأشير العاملين أثناء الصيانة."],
    ["SOP", "Standard Operating Procedure — إجراء تشغيل قياسي", "Follow the SOP step by step.", "اتبع إجراء التشغيل القياسي خطوة بخطوة."],
    ["QA/QC", "Quality Assurance / Quality Control — ضمان الجودة / مراقبة الجودة", "QA/QC checks every batch.", "يفحص ضمان ومراقبة الجودة كل دفعة."],
    ["KPI", "Key Performance Indicator — مؤشر الأداء الرئيسي", "Safety is the first KPI.", "السلامة هي أول مؤشر أداء رئيسي."],
    ["CAPEX", "Capital Expenditure — النفقات الرأسمالية", "The project needs high CAPEX.", "يحتاج المشروع إلى نفقات رأسمالية عالية."],
    ["OPEX", "Operating Expenditure — النفقات التشغيلية", "Reducing OPEX improves profit.", "يحسّن خفض النفقات التشغيلية الربح."],
    ["MSDS", "Material Safety Data Sheet — صحيفة بيانات سلامة المادة (الاسم القديم لـ SDS)", "MSDS is the older name for SDS.", "MSDS هو الاسم الأقدم لـ SDS."],
    ["TBT", "Toolbox Talk — حديث السلامة قبل العمل", "Every shift starts with a TBT.", "تبدأ كل وردية بحديث السلامة."]
  ]);

  T("abbr-lab", "ABBR", "🔬", "Laboratory and research abbreviations", "اختصارات المختبر والبحث", [
    ["HPHT", "High Pressure High Temperature — ضغط وحرارة عاليان", "The test was done under HPHT conditions.", "أُجري الاختبار بظروف ضغط وحرارة عاليين."],
    ["CMC", "Critical Micelle Concentration — التركيز الحرج للمذيلات", "CMC was found by surface tension.", "وُجد التركيز الحرج للمذيلات بالتوتر السطحي."],
    ["HLB", "Hydrophilic-Lipophilic Balance — التوازن بين الألفة للماء والزيت", "The HLB value guides surfactant selection.", "تساعد قيمة HLB في اختيار المادة الفعّالة سطحيًا."],
    ["IFT", "Interfacial Tension — التوتر السطحي البيني", "IFT dropped from 30 to 0.1 mN/m.", "انخفض التوتر السطحي البيني من 30 إلى 0.1 ميلي نيوتن/م."],
    ["FTIR", "Fourier-Transform Infrared Spectroscopy — مطيافية الأشعة تحت الحمراء", "FTIR confirmed the functional groups.", "أكدت مطيافية الأشعة تحت الحمراء المجموعات الوظيفية."],
    ["XRD", "X-Ray Diffraction — حيود الأشعة السينية", "XRD showed the clay minerals.", "أظهر حيود الأشعة السينية معادن الطين."],
    ["SEM", "Scanning Electron Microscopy — المجهر الإلكتروني الماسح", "SEM images show the pore structure.", "تُظهر صور المجهر الإلكتروني الماسح بنية المسام."],
    ["TEM", "Transmission Electron Microscopy — المجهر الإلكتروني النافذ", "TEM reveals the droplet shape.", "يكشف المجهر الإلكتروني النافذ شكل القطيرات."],
    ["NMR", "Nuclear Magnetic Resonance — الرنين المغناطيسي النووي", "NMR measures pore size distribution.", "يقيس الرنين المغناطيسي النووي توزيع أحجام المسام."],
    ["DLS", "Dynamic Light Scattering — تشتّت الضوء الديناميكي", "DLS gave a mean droplet size of 20 nanometers.", "أعطى تشتّت الضوء الديناميكي متوسط حجم قطيرات 20 نانومتر."],
    ["GC", "Gas Chromatography — الكروماتوغرافيا الغازية", "GC separated the light hydrocarbons.", "فصلت الكروماتوغرافيا الغازية الهيدروكربونات الخفيفة."],
    ["HPLC", "High-Performance Liquid Chromatography — الكروماتوغرافيا السائلة عالية الأداء", "HPLC measured the polymer residue.", "قاست الكروماتوغرافيا السائلة عالية الأداء بقايا البوليمر."],
    ["TGA", "Thermogravimetric Analysis — التحليل الحراري الوزني", "TGA shows the thermal stability of the polymer.", "يُظهر التحليل الحراري الوزني الثبات الحراري للبوليمر."],
    ["DSC", "Differential Scanning Calorimetry — المسعر الماسح التفاضلي", "DSC detects phase transitions.", "يكشف المسعر الماسح التفاضلي التحولات الطورية."],
    ["pH", "potential of Hydrogen — الرقم الهيدروجيني", "The pH was adjusted to 9.", "ضُبط الرقم الهيدروجيني على 9."],
    ["TDS", "Total Dissolved Solids — المواد الصلبة الذائبة الكلية", "TDS of the brine was 150,000 milligrams per liter.", "المواد الصلبة الذائبة الكلية في المحلول الملحي 150000 ملغ/لتر."],
    ["ASTM", "American Society for Testing and Materials — الجمعية الأمريكية للاختبارات والمواد", "The test follows an ASTM standard.", "يتبع الاختبار معيارًا من ASTM."],
    ["ISO", "International Organization for Standardization — المنظمة الدولية للتقييس", "The lab is ISO certified.", "المختبر حاصل على شهادة ISO."],
    ["SPE", "Society of Petroleum Engineers — جمعية مهندسي البترول", "The paper was presented at an SPE conference.", "عُرضت الورقة في مؤتمر لجمعية مهندسي البترول."],
    ["OPEC", "Organization of the Petroleum Exporting Countries — منظمة الدول المصدرة للنفط", "OPEC meets regularly to discuss production.", "تجتمع أوبك دوريًا لمناقشة الإنتاج."],
    ["DOI", "Digital Object Identifier — المعرّف الرقمي للمقال", "Give the DOI in the reference.", "اذكر المعرّف الرقمي في المرجع."],
    ["RPM", "Revolutions Per Minute — دورة في الدقيقة", "The stirrer ran at 500 RPM.", "دار المحرّك بسرعة 500 دورة في الدقيقة."],
    ["cP", "centipoise — سنتي بويز (وحدة لزوجة)", "The viscosity was 50 cP.", "كانت اللزوجة 50 سنتي بويز."],
    ["Pa·s", "pascal-second — باسكال ثانية (وحدة لزوجة)", "One Pa·s equals 1,000 cP.", "الباسكال ثانية الواحد يعادل 1000 سنتي بويز."]
  ]);
})();
