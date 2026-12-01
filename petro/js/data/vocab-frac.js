/* Hydraulic fracturing, fracturing fluids, rheology, polymers/gels, surfactants and microemulsions (general terms only).
   Row: [english, arabic, example EN, example AR, emoji?] */
(function () {
  "use strict";
  const E = window.EL;
  const T = (id, level, icon, en, ar, rows) => E.vocabAdd(id, level, icon, en, ar, rows.map(r => [r[0], r[1], r[4] || icon, r[2], r[3]]));

  T("frac-basics", "FRAC", "💥", "Hydraulic fracturing", "التكسير الهيدروليكي", [
    ["hydraulic fracturing", "التكسير الهيدروليكي", "Hydraulic fracturing makes shale wells economic.", "يجعل التكسير الهيدروليكي آبار الصخر الطفلي مجدية اقتصاديًا."],
    ["fracturing fluid", "مائع التكسير", "The fracturing fluid carries proppant into the fracture.", "يحمل مائع التكسير المادة الداعمة إلى داخل الشق."],
    ["fracture", "شق / كسر", "The fracture extends away from the wellbore.", "يمتد الشق بعيدًا عن جوف البئر."],
    ["proppant", "مادة داعمة", "Sand is the most common proppant.", "الرمل هو المادة الداعمة الأكثر شيوعًا."],
    ["fracture conductivity", "توصيلية الشق", "Fracture conductivity controls how easily oil flows to the well.", "تتحكم توصيلية الشق في سهولة جريان النفط إلى البئر."],
    ["fracture half-length", "نصف طول الشق", "The fracture half-length was 120 meters.", "كان نصف طول الشق 120 مترًا."],
    ["fracture width", "عرض الشق", "A wider fracture can accept larger proppant.", "يمكن لشق أعرض أن يستقبل مادة داعمة أكبر."],
    ["fracture gradient", "تدرّج التكسير", "The fracture gradient limits the injection pressure.", "يحدّ تدرّج التكسير من ضغط الحقن."],
    ["breakdown pressure", "ضغط الانهيار (بدء الكسر)", "The formation broke down at a pressure of 7,000 psi.", "انهار التكوين عند ضغط 7000 رطل/بوصة مربعة."],
    ["closure pressure", "ضغط الإغلاق", "The fracture closes when the pressure falls below the closure pressure.", "يُغلق الشق حين ينخفض الضغط دون ضغط الإغلاق."],
    ["net pressure", "الضغط الصافي", "Net pressure drives fracture growth.", "يدفع الضغط الصافي نمو الشق."],
    ["pad", "مرحلة التمهيد (بدون مادة داعمة)", "The pad opens the fracture before the proppant arrives.", "تفتح مرحلة التمهيد الشق قبل وصول المادة الداعمة."],
    ["slurry", "ملاط (مائع محمّل بالمادة الداعمة)", "The slurry contains fluid and proppant.", "يحتوي الملاط على مائع ومادة داعمة."],
    ["stage", "مرحلة (تكسير)", "We pumped twenty stages in this horizontal well.", "ضخخنا عشرين مرحلة في هذه البئر الأفقية."],
    ["leakoff", "تسرّب المائع إلى التكوين", "Fluid leakoff reduces fracture efficiency.", "يقلّل تسرّب المائع كفاءة الشق."],
    ["screenout", "انسداد (بالمادة الداعمة)", "A screenout stops the treatment early.", "يوقف الانسداد المعالجة مبكرًا."],
    ["minifrac", "تكسير تجريبي صغير", "The minifrac gave us the closure pressure.", "أعطانا التكسير التجريبي ضغط الإغلاق."],
    ["flowback", "الارتداد (عودة المائع)", "Flowback begins after the treatment.", "يبدأ الارتداد بعد المعالجة."],
    ["propped fracture", "شق مدعوم", "A propped fracture stays open after pumping stops.", "يبقى الشق المدعوم مفتوحًا بعد توقف الضخ."],
    ["fracture complexity", "تعقيد الشق", "Natural fractures increase fracture complexity.", "تزيد الكسور الطبيعية من تعقيد الشق."],
    ["tight reservoir", "مكمن كتيم", "Tight reservoirs need stimulation to produce.", "تحتاج المكامن الكتيمة إلى تحفيز لتنتج."]
  ]);

  T("frac-fluids", "FRAC", "🧴", "Fracturing fluids and additives", "موائع التكسير ومضافاتها", [
    ["slickwater", "ماء منزلق", "Slickwater uses a friction reducer and has low viscosity.", "يستخدم الماء المنزلق مخفّضًا للاحتكاك ولزوجته منخفضة."],
    ["linear gel", "هلام خطي", "A linear gel is a polymer solution without crosslinker.", "الهلام الخطي محلول بوليمر دون رابط متصالب."],
    ["crosslinked gel", "هلام متصالب", "The crosslinked gel carries more proppant.", "يحمل الهلام المتصالب مادة داعمة أكثر."],
    ["foam fluid", "مائع رغوي", "Foam fluid uses less water.", "يستهلك المائع الرغوي ماءً أقل."],
    ["viscoelastic surfactant fluid", "مائع مادة فعّالة سطحيًا لزج مرن", "A viscoelastic surfactant fluid leaves no polymer residue.", "لا يترك مائع المادة الفعّالة سطحيًا اللزج المرن بقايا بوليمر."],
    ["guar gum", "صمغ الغوار", "Guar gum is a natural polymer from guar beans.", "صمغ الغوار بوليمر طبيعي من حبوب الغوار."],
    ["hydroxypropyl guar", "غوار هيدروكسي بروبيل", "Hydroxypropyl guar is a modified guar with less residue.", "غوار هيدروكسي بروبيل غوار معدّل بقايا أقل."],
    ["crosslinker", "رابط متصالب", "Borate is a common crosslinker for guar.", "البورات رابط متصالب شائع للغوار."],
    ["breaker", "كاسر (يحلّ الهلام)", "The breaker reduces the gel viscosity after the job.", "يخفض الكاسر لزوجة الهلام بعد العمل."],
    ["enzyme breaker", "كاسر إنزيمي", "An enzyme breaker works at moderate temperatures.", "يعمل الكاسر الإنزيمي عند درجات حرارة معتدلة."],
    ["oxidizer breaker", "كاسر مؤكسِد", "Ammonium persulfate is an oxidizer breaker.", "بيرسلفات الأمونيوم كاسر مؤكسِد."],
    ["friction reducer", "مخفّض الاحتكاك", "The friction reducer lowers the pumping pressure.", "يخفض مخفّض الاحتكاك ضغط الضخ."],
    ["clay stabilizer", "مثبّت الطين", "A clay stabilizer prevents clay swelling.", "يمنع مثبّت الطين انتفاخ الطين."],
    ["biocide", "مبيد حيوي", "A biocide controls bacteria in the fluid.", "يتحكم المبيد الحيوي بالبكتيريا في المائع."],
    ["scale inhibitor", "مانع الترسّبات", "A scale inhibitor protects the tubing.", "يحمي مانع الترسّبات أنبوب الإنتاج."],
    ["buffer", "منظّم الحموضة", "A buffer keeps the pH in the required range.", "يُبقي منظّم الحموضة الرقم الهيدروجيني ضمن المدى المطلوب."],
    ["fluid loss additive", "مضاف منع الفقد", "A fluid loss additive builds a filter cake.", "يكوّن مضاف منع الفقد كعكة ترشيح."],
    ["gel stabilizer", "مثبّت الهلام", "A gel stabilizer protects the polymer at high temperature.", "يحمي مثبّت الهلام البوليمر عند الحرارة العالية."],
    ["base fluid", "المائع الأساسي", "Water is the base fluid in most treatments.", "الماء هو المائع الأساسي في معظم المعالجات."],
    ["energized fluid", "مائع مُطاقَّم (بالغاز)", "Energized fluids contain nitrogen or carbon dioxide.", "تحتوي الموائع المُطاقَّمة على نيتروجين أو ثاني أكسيد الكربون."],
    ["fluid efficiency", "كفاءة المائع", "High fluid efficiency means less leakoff.", "تعني كفاءة المائع العالية تسرّبًا أقل."],
    ["residue", "بقايا", "Polymer residue can reduce fracture conductivity.", "قد تقلّل بقايا البوليمر توصيلية الشق."],
    ["filter cake", "كعكة الترشيح", "The filter cake forms on the fracture face.", "تتكوّن كعكة الترشيح على سطح الشق."],
    ["regained permeability", "النفاذية المستعادة", "We measured the regained permeability of the core.", "قسنا النفاذية المستعادة للّب."]
  ]);

  T("frac-rheo", "FRAC", "🌀", "Rheology", "علم الانسياب (الريولوجيا)", [
    ["rheology", "علم الانسياب (ريولوجيا)", "Rheology describes how fluids flow and deform.", "يصف علم الانسياب كيف تجري الموائع وتتشوّه."],
    ["viscosity", "لزوجة", "Viscosity is a fluid's resistance to flow.", "اللزوجة مقاومة المائع للجريان."],
    ["shear rate", "معدل القص", "Viscosity was measured at a shear rate of 100 per second.", "قيست اللزوجة عند معدل قص 100 في الثانية."],
    ["shear stress", "إجهاد القص", "Shear stress increases with shear rate.", "يزداد إجهاد القص مع معدل القص."],
    ["Newtonian fluid", "مائع نيوتني", "Water is a Newtonian fluid.", "الماء مائع نيوتني."],
    ["non-Newtonian fluid", "مائع غير نيوتني", "Polymer solutions are non-Newtonian fluids.", "محاليل البوليمر موائع غير نيوتنية."],
    ["shear thinning", "ترقّق بالقص", "Shear thinning means viscosity decreases as the shear rate increases.", "الترقّق بالقص يعني انخفاض اللزوجة بزيادة معدل القص."],
    ["shear thickening", "تثخّن بالقص", "Some suspensions show shear thickening.", "تُظهر بعض المعلّقات تثخّنًا بالقص."],
    ["yield stress", "إجهاد الخضوع", "The gel flows only above its yield stress.", "يجري الهلام فقط فوق إجهاد الخضوع."],
    ["thixotropy", "تأثّر اللزوجة بالزمن (تيكسوتروبي)", "Thixotropy is a time-dependent viscosity recovery.", "التيكسوتروبي استعادة للزوجة تعتمد على الزمن."],
    ["viscoelasticity", "اللزوجة المرونية", "The gel shows both viscous and elastic behavior.", "يُظهر الهلام سلوكًا لزجًا ومرنًا معًا."],
    ["storage modulus", "معامل التخزين", "The storage modulus G prime measures elastic behavior.", "يقيس معامل التخزين G برايم السلوك المرن."],
    ["loss modulus", "معامل الفقد", "The loss modulus G double prime measures viscous behavior.", "يقيس معامل الفقد G دبل برايم السلوك اللزج."],
    ["complex viscosity", "اللزوجة المركبة", "Complex viscosity is obtained from oscillatory tests.", "تُستخرج اللزوجة المركبة من الاختبارات التذبذبية."],
    ["power law", "قانون القدرة", "The power law model describes shear thinning fluids.", "يصف نموذج قانون القدرة الموائع المترقّقة بالقص."],
    ["consistency index", "معامل الاتساق", "A higher consistency index means a thicker fluid.", "يعني معامل الاتساق الأعلى مائعًا أثخن."],
    ["flow behavior index", "دليل سلوك الجريان", "A flow behavior index below one indicates shear thinning.", "يدل دليل سلوك الجريان الأقل من واحد على الترقّق بالقص."],
    ["Bingham plastic", "لدن بنغهام", "Some muds behave like a Bingham plastic.", "تتصرف بعض الطيون كلدن بنغهام."],
    ["apparent viscosity", "اللزوجة الظاهرية", "Apparent viscosity depends on the shear rate.", "تعتمد اللزوجة الظاهرية على معدل القص."],
    ["rheometer", "مقياس الانسياب (ريوميتر)", "We used a rheometer with a cone and plate.", "استخدمنا ريوميترًا بمخروط وصفيحة."],
    ["viscometer", "مقياس اللزوجة", "A viscometer measures viscosity at fixed speeds.", "يقيس مقياس اللزوجة اللزوجة عند سرعات ثابتة."],
    ["frequency sweep", "مسح التردد", "A frequency sweep shows how the structure responds to time scale.", "يُظهر مسح التردد استجابة البنية لمقياس الزمن."],
    ["amplitude sweep", "مسح السعة", "An amplitude sweep finds the linear viscoelastic region.", "يحدد مسح السعة منطقة اللزوجة المرونية الخطية."],
    ["relaxation time", "زمن الاسترخاء", "Relaxation time reflects how fast the network rearranges.", "يعكس زمن الاسترخاء سرعة إعادة ترتيب الشبكة."],
    ["tan delta", "ظلّ زاوية الفقد", "A tan delta below one means the sample is gel-like.", "يعني ظلّ زاوية الفقد الأقل من واحد أن العينة تشبه الهلام."]
  ]);

  T("frac-poly", "FRAC", "🧬", "Polymers and gels", "البوليمرات والهلامات", [
    ["polymer", "بوليمر", "A polymer is a long chain of repeating units.", "البوليمر سلسلة طويلة من وحدات متكررة."],
    ["polysaccharide", "سكّر متعدد", "Guar is a polysaccharide.", "الغوار سكّر متعدد."],
    ["galactomannan", "غالاكتومانان", "Guar gum is a galactomannan.", "صمغ الغوار غالاكتومانان."],
    ["molecular weight", "الوزن الجزيئي", "A higher molecular weight gives higher viscosity.", "يعطي الوزن الجزيئي الأعلى لزوجة أعلى."],
    ["hydration", "ترطيب (امتصاص الماء)", "The polymer needs time for full hydration.", "يحتاج البوليمر إلى وقت للترطيب الكامل."],
    ["crosslinking", "التصالب", "Crosslinking turns a solution into a gel.", "يحوّل التصالب المحلول إلى هلام."],
    ["polymer loading", "تركيز البوليمر", "We reduced the polymer loading to lower the residue.", "خفّضنا تركيز البوليمر لتقليل البقايا."],
    ["entanglement", "تشابك السلاسل", "Chain entanglement increases viscosity.", "يزيد تشابك السلاسل اللزوجة."],
    ["gel network", "شبكة الهلام", "The gel network traps the solvent.", "تحتجز شبكة الهلام المذيب."],
    ["hydrogel", "هلام مائي", "A hydrogel contains a lot of water.", "يحتوي الهلام المائي على كثير من الماء."],
    ["anionic", "أنيوني (سالب الشحنة)", "An anionic polymer carries negative charges.", "يحمل البوليمر الأنيوني شحنات سالبة."],
    ["nonionic", "غير أيوني", "Guar gum is nonionic.", "صمغ الغوار غير أيوني."],
    ["cationic", "كاتيوني (موجب الشحنة)", "Cationic additives can adsorb on clay.", "قد تمتز المضافات الكاتيونية على الطين."],
    ["polyelectrolyte", "بوليمر كهرلي", "A polyelectrolyte swells in water because of its charges.", "ينتفخ البوليمر الكهرلي في الماء بسبب شحناته."],
    ["synergy", "تآزر", "We observed synergy between the polymer and the surfactant.", "لاحظنا تآزرًا بين البوليمر والمادة الفعّالة سطحيًا."],
    ["degradation", "تحلّل / تدهور", "Thermal degradation reduces the viscosity.", "يخفض التحلّل الحراري اللزوجة."],
    ["thermal stability", "الثبات الحراري", "The gel has good thermal stability up to 120 degrees.", "للهلام ثبات حراري جيد حتى 120 درجة."],
    ["hydrolysis", "تحلّل مائي", "Hydrolysis breaks the polymer chain.", "يكسر التحلّل المائي سلسلة البوليمر."],
    ["cross-link density", "كثافة التصالب", "Higher cross-link density makes the gel stiffer.", "تجعل كثافة التصالب الأعلى الهلام أصلب."],
    ["swelling", "انتفاخ", "Swelling of the polymer depends on salinity.", "يعتمد انتفاخ البوليمر على الملوحة."],
    ["salinity", "ملوحة", "High salinity can reduce polymer viscosity.", "قد تخفض الملوحة العالية لزوجة البوليمر."],
    ["proppant suspension", "تعليق المادة الداعمة", "Good elasticity improves proppant suspension.", "تحسّن المرونة الجيدة تعليق المادة الداعمة."],
    ["settling", "ترسّب", "Proppant settling is slower in a viscoelastic fluid.", "يكون ترسّب المادة الداعمة أبطأ في مائع لزج مرن."]
  ]);

  T("frac-surf", "FRAC", "🫧", "Surfactants and microemulsions", "المواد الفعّالة سطحيًا والمستحلبات الدقيقة", [
    ["surfactant", "مادة فعّالة سطحيًا", "A surfactant has a water-loving head and an oil-loving tail.", "للمادة الفعّالة سطحيًا رأس محب للماء وذيل محب للزيت."],
    ["micelle", "مذيلة (ميسيل)", "Micelles form above the critical micelle concentration.", "تتكوّن المذيلات فوق التركيز الحرج للمذيلات."],
    ["critical micelle concentration", "التركيز الحرج للمذيلات", "The critical micelle concentration was 8 millimolar.", "كان التركيز الحرج للمذيلات 8 مللي مولار."],
    ["hydrophilic", "محب للماء", "The head group is hydrophilic.", "المجموعة الرأسية محبة للماء."],
    ["hydrophobic", "كاره للماء", "The tail is hydrophobic.", "الذيل كاره للماء."],
    ["amphiphilic", "ثنائي الألفة", "Surfactants are amphiphilic molecules.", "المواد الفعّالة سطحيًا جزيئات ثنائية الألفة."],
    ["anionic surfactant", "مادة فعّالة أنيونية", "An anionic surfactant carries a negative head group.", "تحمل المادة الفعّالة الأنيونية مجموعة رأسية سالبة."],
    ["co-surfactant", "مادة فعّالة مساعدة", "An alcohol often acts as a co-surfactant.", "غالبًا ما يعمل الكحول مادة فعّالة مساعدة."],
    ["emulsion", "مستحلب", "An emulsion is a dispersion of one liquid in another.", "المستحلب انتشار سائل في سائل آخر."],
    ["microemulsion", "مستحلب دقيق", "A microemulsion is thermodynamically stable and transparent.", "المستحلب الدقيق مستقر ترموديناميكيًا وشفاف."],
    ["single-phase microemulsion", "مستحلب دقيق أحادي الطور", "A single-phase microemulsion looks like one clear liquid.", "يبدو المستحلب الدقيق أحادي الطور سائلًا واحدًا صافيًا."],
    ["phase behavior", "سلوك الأطوار", "We studied the phase behavior at different salinities.", "درسنا سلوك الأطوار عند ملوحات مختلفة."],
    ["Winsor type", "نوع وينسور", "Winsor type III has a middle microemulsion phase.", "يحتوي نوع وينسور الثالث على طور مستحلب دقيق أوسط."],
    ["oil phase", "الطور الزيتي", "The oil phase was added slowly.", "أُضيف الطور الزيتي ببطء."],
    ["aqueous phase", "الطور المائي", "The aqueous phase contains the polymer.", "يحتوي الطور المائي على البوليمر."],
    ["droplet size", "حجم القطيرات", "Droplet size was measured by light scattering.", "قيس حجم القطيرات بتشتّت الضوء."],
    ["zeta potential", "جهد زيتا", "A high zeta potential improves stability.", "يحسّن جهد زيتا العالي الثبات."],
    ["adsorption", "امتزاز", "Surfactant adsorption on the rock increases cost.", "يزيد امتزاز المادة الفعّالة سطحيًا على الصخر التكلفة."],
    ["wettability alteration", "تغيير قابلية البلل", "Wettability alteration can release trapped oil.", "يمكن لتغيير قابلية البلل أن يحرّر النفط المحبوس."],
    ["foam", "رغوة", "The surfactant produces stable foam.", "تنتج المادة الفعّالة سطحيًا رغوة مستقرة."],
    ["emulsifier", "مستحلِب", "An emulsifier stabilizes the droplets.", "يثبّت المستحلِب القطيرات."],
    ["solubilization", "الإذابة بالمذيلات", "Solubilization increases the oil in the micelles.", "تزيد الإذابة بالمذيلات النفط داخلها."],
    ["phase inversion", "انقلاب الطور", "Temperature can cause phase inversion.", "قد تسبب الحرارة انقلاب الطور."]
  ]);
})();
