/* Laboratory: equipment, techniques, core analysis, measurement and statistics, lab safety.
   Row: [english, arabic, example EN, example AR, emoji?] */
(function () {
  "use strict";
  const E = window.EL;
  const T = (id, level, icon, en, ar, rows) => E.vocabAdd(id, level, icon, en, ar, rows.map(r => [r[0], r[1], r[4] || icon, r[2], r[3]]));

  T("lab-glass", "LAB", "🧪", "Glassware and basic equipment", "الزجاجيات والأدوات الأساسية", [
    ["beaker", "كأس زجاجي", "Pour the solution into a 250 milliliter beaker.", "صبّ المحلول في كأس زجاجي سعته 250 مل."],
    ["Erlenmeyer flask", "دورق مخروطي", "Swirl the Erlenmeyer flask gently during titration.", "حرّك الدورق المخروطي برفق أثناء المعايرة."],
    ["volumetric flask", "دورق معياري", "Fill the volumetric flask to the mark.", "املأ الدورق المعياري حتى العلامة."],
    ["graduated cylinder", "مخبار مدرّج", "Measure 50 milliliters with a graduated cylinder.", "قِس 50 مل بمخبار مدرّج."],
    ["pipette", "ماصّة", "Use a pipette to transfer exactly 10 milliliters.", "استخدم ماصّة لنقل 10 مل بدقة."],
    ["burette", "سحّاحة", "Read the burette at eye level.", "اقرأ السحّاحة بمستوى العين."],
    ["test tube", "أنبوب اختبار", "Place the test tube in the rack.", "ضع أنبوب الاختبار في الحامل."],
    ["separating funnel", "قمع فصل", "The separating funnel splits oil from water.", "يفصل قمع الفصل الزيت عن الماء."],
    ["Petri dish", "طبق بتري", "Bacteria were grown on a Petri dish.", "نُمّيت البكتيريا على طبق بتري."],
    ["watch glass", "زجاجة ساعة", "Cover the beaker with a watch glass.", "غطِّ الكأس بزجاجة ساعة."],
    ["stirring rod", "ساق تحريك", "Mix with a glass stirring rod.", "امزج بساق تحريك زجاجية."],
    ["funnel", "قمع", "Use a funnel to avoid spills.", "استخدم قمعًا لتفادي الانسكاب."],
    ["crucible", "بوتقة", "Heat the sample in a crucible to measure the ash.", "سخّن العينة في بوتقة لقياس الرماد."],
    ["desiccator", "مجفّفة", "Cool the sample in a desiccator.", "برّد العينة في مجفّفة."],
    ["spatula", "ملعقة مختبر", "Transfer the powder with a spatula.", "انقل المسحوق بملعقة مختبر."],
    ["wash bottle", "قارورة غسيل", "Rinse the electrode with a wash bottle.", "اشطف القطب بقارورة غسيل."],
    ["clamp stand", "حامل بملقط", "Hold the burette in a clamp stand.", "ثبّت السحّاحة في حامل بملقط."]
  ]);

  T("lab-instr", "LAB", "🔬", "Laboratory instruments", "الأجهزة المخبرية", [
    ["analytical balance", "ميزان تحليلي", "Weigh the sample on the analytical balance.", "زِن العينة على الميزان التحليلي."],
    ["hot plate", "سخّان كهربائي", "Heat the solution on a hot plate.", "سخّن المحلول على سخّان كهربائي."],
    ["magnetic stirrer", "محرّك مغناطيسي", "The magnetic stirrer mixes the solution at 500 revolutions per minute.", "يخلط المحرّك المغناطيسي المحلول بسرعة 500 دورة في الدقيقة."],
    ["overhead stirrer", "محرّك علوي", "An overhead stirrer handles viscous samples.", "يتعامل المحرّك العلوي مع العينات اللزجة."],
    ["homogenizer", "خلّاط متجانس", "The homogenizer reduces the droplet size.", "يقلّل الخلّاط المتجانس حجم القطيرات."],
    ["centrifuge", "جهاز طرد مركزي", "The centrifuge separates the solids from the liquid.", "يفصل جهاز الطرد المركزي المواد الصلبة عن السائل."],
    ["water bath", "حمّام مائي", "Keep the sample in a water bath at 60 degrees.", "أبقِ العينة في حمّام مائي عند 60 درجة."],
    ["oven", "فرن تجفيف", "Dry the core in an oven overnight.", "جفّف اللبّ في فرن تجفيف طوال الليل."],
    ["autoclave", "جهاز أوتوكلاف (إناء ضغط)", "The autoclave simulates high pressure and temperature.", "يحاكي الأوتوكلاف الضغط والحرارة العاليين."],
    ["pH meter", "مقياس الحموضة", "Calibrate the pH meter before use.", "عايِر مقياس الحموضة قبل الاستخدام."],
    ["conductivity meter", "مقياس التوصيلية", "A conductivity meter measures salinity.", "يقيس مقياس التوصيلية الملوحة."],
    ["density meter", "مقياس الكثافة", "The density meter gives results in seconds.", "يعطي مقياس الكثافة النتائج في ثوانٍ."],
    ["tensiometer", "مقياس التوتر السطحي", "A tensiometer measures interfacial tension.", "يقيس مقياس التوتر السطحي التوتر البيني."],
    ["spectrophotometer", "مطياف ضوئي", "The spectrophotometer measures absorbance at 500 nanometers.", "يقيس المطياف الضوئي الامتصاص عند 500 نانومتر."],
    ["gas chromatograph", "كروماتوغراف غازي", "The gas chromatograph separates the hydrocarbon components.", "يفصل الكروماتوغراف الغازي مكوّنات الهيدروكربونات."],
    ["FTIR spectrometer", "مطياف الأشعة تحت الحمراء", "The FTIR spectrometer identifies functional groups.", "يحدد مطياف الأشعة تحت الحمراء المجموعات الوظيفية."],
    ["microscope", "مجهر", "We observed the droplets under the microscope.", "لاحظنا القطيرات تحت المجهر."],
    ["particle size analyzer", "محلل حجم الجسيمات", "The particle size analyzer uses laser light.", "يستخدم محلل حجم الجسيمات ضوء الليزر."],
    ["viscometer", "مقياس اللزوجة", "Measure the viscosity with a rotational viscometer.", "قِس اللزوجة بمقياس لزوجة دوّار."],
    ["HPHT cell", "خلية ضغط وحرارة عاليين", "The HPHT cell tests fluids at reservoir conditions.", "تختبر خلية الضغط والحرارة العاليين الموائع بظروف المكمن."],
    ["core flooding apparatus", "جهاز حقن اللبّ", "The core flooding apparatus injects fluid through a core plug.", "يحقن جهاز حقن اللبّ المائع عبر عينة لبّية."],
    ["filter press", "مكبس ترشيح", "A filter press measures fluid loss.", "يقيس مكبس الترشيح فقد المائع."],
    ["flash point tester", "جهاز نقطة الوميض", "The flash point tester heats the sample slowly.", "يسخّن جهاز نقطة الوميض العينة ببطء."],
    ["Karl Fischer titrator", "معاير كارل فيشر", "The Karl Fischer titrator measures the water content.", "يقيس معاير كارل فيشر محتوى الماء."],
    ["fume hood", "خزانة الأبخرة", "Work with volatile chemicals inside the fume hood.", "اعمل مع المواد المتطايرة داخل خزانة الأبخرة."]
  ]);

  T("lab-core", "LAB", "🪨", "Core analysis and petrophysics", "تحليل اللبّ والفيزياء الصخرية", [
    ["core plug", "عينة لبّية صغيرة", "A core plug is typically 2.5 centimeters in diameter.", "قطر العينة اللبّية الصغيرة عادة 2.5 سم."],
    ["porosity measurement", "قياس المسامية", "Porosity measurement uses helium expansion.", "يستخدم قياس المسامية تمدّد الهيليوم."],
    ["permeability measurement", "قياس النفاذية", "Permeability measurement requires a steady flow.", "يتطلب قياس النفاذية جريانًا مستقرًا."],
    ["Darcy's law", "قانون دارسي", "Darcy's law relates flow rate to pressure drop.", "يربط قانون دارسي معدل الجريان بهبوط الضغط."],
    ["pore volume", "حجم المسام", "We injected two pore volumes of brine.", "حقنا حجمين من حجم المسام من المحلول الملحي."],
    ["brine", "محلول ملحي", "The core was saturated with brine.", "شُبّع اللبّ بالمحلول الملحي."],
    ["saturation", "تشبّع", "Oil saturation was calculated from the produced volume.", "حُسب تشبّع النفط من الحجم المنتج."],
    ["Dean-Stark extraction", "استخلاص ديان-ستارك", "Dean-Stark extraction measures the fluids in a core.", "يقيس استخلاص ديان-ستارك الموائع في اللبّ."],
    ["spontaneous imbibition", "التشرّب التلقائي", "Spontaneous imbibition shows the wettability of the rock.", "يُظهر التشرّب التلقائي قابلية بلل الصخر."],
    ["contact angle", "زاوية التماس", "A contact angle below 90 degrees means water-wet.", "تعني زاوية التماس الأقل من 90 درجة أن الصخر محب للماء."],
    ["mercury injection", "حقن الزئبق", "Mercury injection gives the pore size distribution.", "يعطي حقن الزئبق توزيع أحجام المسام."],
    ["CT scan", "مسح مقطعي", "A CT scan shows the internal structure of the core.", "يُظهر المسح المقطعي البنية الداخلية للّب."],
    ["thin section", "مقطع رقيق", "We examined a thin section under polarized light.", "فحصنا مقطعًا رقيقًا تحت الضوء المستقطب."],
    ["X-ray diffraction", "حيود الأشعة السينية", "X-ray diffraction identifies the minerals in the rock.", "يحدد حيود الأشعة السينية المعادن في الصخر."],
    ["scanning electron microscope", "المجهر الإلكتروني الماسح", "The scanning electron microscope shows pore throats.", "يُظهر المجهر الإلكتروني الماسح عنق المسام."],
    ["confining pressure", "الضغط المحيط", "Apply a confining pressure of 2,000 psi.", "طبّق ضغطًا محيطًا قدره 2000 رطل/بوصة مربعة."],
    ["overburden pressure", "ضغط الطبقات العلوية", "Overburden pressure compacts the rock.", "يضغط ضغط الطبقات العلوية الصخر."]
  ]);

  T("lab-meas", "LAB", "📏", "Measurement and data", "القياس والبيانات", [
    ["accuracy", "الدقة (قرب القيمة الحقيقية)", "Accuracy is how close the result is to the true value.", "الدقة هي قرب النتيجة من القيمة الحقيقية."],
    ["precision", "الضبط (تكرارية القياس)", "Precision describes how close repeated measurements are.", "يصف الضبط مدى تقارب القياسات المتكررة."],
    ["uncertainty", "عدم اليقين", "Every measurement has some uncertainty.", "لكل قياس درجة من عدم اليقين."],
    ["error bar", "شريط الخطأ", "The error bars show one standard deviation.", "تُظهر أشرطة الخطأ انحرافًا معياريًا واحدًا."],
    ["standard deviation", "الانحراف المعياري", "The standard deviation of the results was small.", "كان الانحراف المعياري للنتائج صغيرًا."],
    ["mean", "المتوسط", "The mean viscosity was 120 centipoise.", "كان متوسط اللزوجة 120 سنتي بويز."],
    ["median", "الوسيط", "The median is less affected by outliers.", "الوسيط أقل تأثرًا بالقيم الشاذة."],
    ["outlier", "قيمة شاذة", "We excluded one outlier from the data.", "استبعدنا قيمة شاذة واحدة من البيانات."],
    ["replicate", "تكرار (عينة مكرّرة)", "Each test was run in triplicate.", "أُجري كل اختبار ثلاث مرات."],
    ["repeatability", "قابلية التكرار", "Repeatability was within five percent.", "كانت قابلية التكرار ضمن خمسة بالمئة."],
    ["calibration", "معايرة", "Calibration should be done every day.", "يجب إجراء المعايرة كل يوم."],
    ["calibration curve", "منحنى المعايرة", "Plot a calibration curve with five standards.", "ارسم منحنى معايرة بخمسة معايير."],
    ["baseline", "خط الأساس", "Subtract the baseline from the signal.", "اطرح خط الأساس من الإشارة."],
    ["blank", "عينة فارغة (شاهد)", "Run a blank to check for contamination.", "شغّل عينة فارغة للتحقق من التلوّث."],
    ["control sample", "عينة ضابطة", "The control sample contained no additive.", "لم تحتوِ العينة الضابطة على مضاف."],
    ["regression", "انحدار", "Linear regression gave a good fit.", "أعطى الانحدار الخطي توافقًا جيدًا."],
    ["correlation", "ارتباط", "There is a strong correlation between temperature and viscosity.", "يوجد ارتباط قوي بين الحرارة واللزوجة."],
    ["significant difference", "فرق ذو دلالة", "The difference was statistically significant.", "كان الفرق ذا دلالة إحصائية."],
    ["detection limit", "حد الكشف", "The concentration was below the detection limit.", "كان التركيز دون حد الكشف."],
    ["reproducibility", "قابلية إعادة الإنتاج (بين المختبرات)", "Reproducibility between laboratories is lower.", "قابلية إعادة الإنتاج بين المختبرات أقل."],
    ["significant figures", "الأرقام المعنوية", "Report the result to three significant figures.", "اكتب النتيجة بثلاثة أرقام معنوية."]
  ]);

  T("lab-safety", "LAB", "🥽", "Laboratory safety", "السلامة في المختبر", [
    ["lab coat", "معطف مختبر", "Always wear a lab coat in the laboratory.", "ارتدِ معطف المختبر دائمًا في المختبر."],
    ["safety goggles", "نظارات واقية", "Safety goggles protect your eyes from splashes.", "تحمي النظارات الواقية عينيك من الرذاذ."],
    ["gloves", "قفازات", "Wear chemical-resistant gloves.", "ارتدِ قفازات مقاومة للمواد الكيميائية."],
    ["corrosive", "أكّال", "Concentrated acid is corrosive.", "الحمض المركّز أكّال."],
    ["irritant", "مهيّج", "This powder is a skin irritant.", "هذا المسحوق مهيّج للجلد."],
    ["volatile", "متطاير", "Acetone is a volatile solvent.", "الأسيتون مذيب متطاير."],
    ["waste disposal", "التخلّص من النفايات", "Chemical waste disposal follows strict rules.", "يتبع التخلّص من النفايات الكيميائية قواعد صارمة."],
    ["eyewash station", "محطة غسل العيون", "The eyewash station is next to the door.", "محطة غسل العيون بجوار الباب."],
    ["safety shower", "دش الطوارئ", "Use the safety shower if chemicals touch your body.", "استخدم دش الطوارئ إذا لامست المواد الكيميائية جسدك."],
    ["first aid kit", "حقيبة الإسعافات الأولية", "The first aid kit is on the wall.", "حقيبة الإسعافات الأولية على الجدار."],
    ["spill kit", "طقم معالجة الانسكاب", "Use the spill kit for small chemical spills.", "استخدم طقم معالجة الانسكاب للانسكابات الكيميائية الصغيرة."],
    ["label", "ملصق", "Label every container clearly.", "ضع ملصقًا واضحًا على كل وعاء."],
    ["hazard symbol", "رمز الخطر", "The hazard symbol shows the type of risk.", "يوضّح رمز الخطر نوع الخطر."],
    ["ventilation", "تهوية", "Good ventilation is essential when using solvents.", "التهوية الجيدة ضرورية عند استخدام المذيبات."],
    ["pressure vessel", "وعاء ضغط", "Never open a pressure vessel while it is hot.", "لا تفتح وعاء ضغط وهو ساخن."]
  ]);

  T("lab-methods", "LAB", "📋", "Procedure verbs", "أفعال الإجراءات", [
    ["dissolve", "يُذيب", "Dissolve the powder in distilled water.", "أذِب المسحوق في ماء مقطّر."],
    ["dilute", "يخفّف", "Dilute the stock solution to 0.1 molar.", "خفّف المحلول الأصلي إلى 0.1 مولار."],
    ["mix", "يخلط", "Mix for ten minutes at room temperature.", "اخلط لمدة عشر دقائق عند درجة حرارة الغرفة."],
    ["stir", "يحرّك", "Stir continuously until the solution is clear.", "حرّك باستمرار حتى يصبح المحلول صافيًا."],
    ["heat", "يسخّن", "Heat the sample to 80 degrees Celsius.", "سخّن العينة إلى 80 درجة مئوية."],
    ["cool", "يبرّد", "Cool the solution to room temperature.", "برّد المحلول إلى درجة حرارة الغرفة."],
    ["filter", "يرشّح", "Filter the mixture through a paper filter.", "رشّح الخليط عبر ورق ترشيح."],
    ["centrifuge", "يُجري طردًا مركزيًا", "Centrifuge the sample at 4,000 revolutions per minute.", "أجرِ طردًا مركزيًا للعينة بسرعة 4000 دورة في الدقيقة."],
    ["measure", "يقيس", "Measure the viscosity at 25 degrees Celsius.", "قِس اللزوجة عند 25 درجة مئوية."],
    ["record", "يسجّل", "Record the temperature every five minutes.", "سجّل درجة الحرارة كل خمس دقائق."],
    ["titrate", "يعاير", "Titrate the solution with sodium hydroxide.", "عاير المحلول بهيدروكسيد الصوديوم."],
    ["calibrate", "يعايِر (الجهاز)", "Calibrate the instrument before each run.", "عايِر الجهاز قبل كل تشغيل."],
    ["age (a sample)", "يعتّق (العينة)", "The samples were aged at 100 degrees for 24 hours.", "عُتّقت العينات عند 100 درجة لمدة 24 ساعة."],
    ["rinse", "يشطف", "Rinse the cell with distilled water.", "اشطف الخلية بالماء المقطّر."],
    ["weigh", "يزن", "Weigh 2 grams of the polymer accurately.", "زِن 2 غرام من البوليمر بدقة."],
    ["transfer", "ينقل", "Transfer the solution to a volumetric flask.", "انقل المحلول إلى دورق معياري."],
    ["prepare", "يحضّر", "Prepare the solution fresh before the test.", "حضّر المحلول طازجًا قبل الاختبار."],
    ["observe", "يلاحظ", "Observe the sample for phase separation.", "لاحظ العينة بحثًا عن انفصال الأطوار."]
  ]);
})();
