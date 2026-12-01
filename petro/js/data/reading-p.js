/* Technical and academic reading texts. X(id, section, icon, [title EN, AR], sentences [[en, ar]…], glossary {word: ar}, questions). */
(function () {
  "use strict";
  const E = window.EL;
  const mc = (q, opts, a, ar) => ({ t: "mc", q, opts, a, ar });
  const tf = (q, a, ar) => ({ t: "tf", q, a, ar });
  const fill = (q, a, ar) => ({ t: "fill", q, a: Array.isArray(a) ? a : [a], ar });
  const X = (id, level, icon, title, sentences, gloss, qs) => ({ id, level, icon, title, sentences, gloss, qs });
  E.data.reading.texts.push(
    X("how-frac-works", "FRAC", "💥", ["How hydraulic fracturing works", "كيف يعمل التكسير الهيدروليكي"], [
      ["Some oil and gas reservoirs have very low permeability, so fluids flow through them very slowly.", "بعض مكامن النفط والغاز نفاذيتها منخفضة جدًا لذلك تجري الموائع خلالها ببطء شديد."],
      ["Hydraulic fracturing creates new flow paths in the rock to solve this problem.", "ينشئ التكسير الهيدروليكي مسارات جريان جديدة في الصخر لحل هذه المشكلة."],
      ["First, a well is drilled and cased, and the casing is perforated at selected intervals.", "أولًا تُحفر البئر وتُغلَّف ويُثقَّب الغلاف عند فترات مختارة."],
      ["Then a fluid is pumped at very high pressure until the rock breaks and a fracture opens.", "ثم يُضخّ مائع بضغط عالٍ جدًا حتى ينكسر الصخر ويفتح شق."],
      ["After the fracture is created, the fluid carries a proppant, usually sand, into it.", "بعد تكوّن الشق يحمل المائع مادة داعمة، وعادة رمل، إلى داخله."],
      ["When pumping stops, the proppant holds the fracture open, so oil and gas can flow to the well.", "عندما يتوقف الضخ تُبقي المادة الداعمة الشق مفتوحًا فيجري النفط والغاز إلى البئر."],
      ["The fracturing fluid must be viscous enough to carry the proppant, but it must not damage the reservoir.", "يجب أن يكون مائع التكسير لزجًا بما يكفي لحمل المادة الداعمة لكن دون أن يضر بالمكمن."],
      ["After the job, a breaker reduces the viscosity of the gel, and the fluid flows back to the surface.", "بعد العمل يخفض كاسر لزوجة الهلام ويعود المائع إلى السطح."],
      ["Engineers monitor the pressure during pumping to understand how the fracture grows.", "يراقب المهندسون الضغط أثناء الضخ لفهم كيف ينمو الشق."]
    ], { perforated: "مثقَّب", interval: "فترة / مسافة", viscous: "لزج", breaker: "كاسر (يحلّ الهلام)", "flow path": "مسار جريان" }, [
      mc("Why is hydraulic fracturing used?", ["The reservoir has very low permeability", "The reservoir has too much water", "The well is too deep"], "The reservoir has very low permeability", "لماذا يُستخدم التكسير الهيدروليكي؟"),
      mc("What does the proppant do?", ["It holds the fracture open", "It cools the rock", "It cleans the well"], "It holds the fracture open", "ماذا تفعل المادة الداعمة؟"),
      tf("The fluid must be viscous enough to carry the proppant.", true, "يجب أن يكون المائع لزجًا بما يكفي لحمل المادة الداعمة."),
      fill("After the job, a ____ reduces the viscosity of the gel.", ["breaker"], "بعد العمل يخفض … لزوجة الهلام.")]),

    X("what-is-viscosity", "FRAC", "🍯", ["What is viscosity?", "ما اللزوجة؟"], [
      ["Viscosity is a measure of a fluid's resistance to flow.", "اللزوجة مقياس لمقاومة المائع للجريان."],
      ["Honey has a high viscosity, while water has a low viscosity.", "للعسل لزوجة عالية بينما للماء لزوجة منخفضة."],
      ["For a Newtonian fluid, such as water, the viscosity does not depend on the shear rate.", "في المائع النيوتني مثل الماء لا تعتمد اللزوجة على معدل القص."],
      ["However, many fluids used in oil fields are non-Newtonian.", "لكن كثيرًا من الموائع المستخدمة في الحقول النفطية غير نيوتنية."],
      ["In a shear-thinning fluid, the viscosity decreases as the shear rate increases.", "في المائع المترقّق بالقص تنخفض اللزوجة بزيادة معدل القص."],
      ["This is useful because the fluid is thinner when it is pumped, but thicker when it is almost still.", "وهذا مفيد لأن المائع يكون أرق عند الضخ وأثخن عندما يكاد يكون ساكنًا."],
      ["Temperature also affects viscosity: when a fluid is heated, its viscosity usually decreases.", "تؤثر الحرارة أيضًا في اللزوجة: عند تسخين المائع تنخفض لزوجته عادةً."],
      ["Engineers measure viscosity with viscometers and rheometers at different shear rates and temperatures.", "يقيس المهندسون اللزوجة بمقاييس اللزوجة والريوميترات عند معدلات قص وحرارات مختلفة."],
      ["Viscosity is often reported in centipoise, abbreviated as cP.", "تُذكر اللزوجة غالبًا بالسنتي بويز ويُختصر cP."]
    ], { resistance: "مقاومة", honey: "عسل", thinner: "أرق", "centipoise": "سنتي بويز" }, [
      mc("Which fluid has a high viscosity?", ["Honey", "Water", "Alcohol"], "Honey", "أي مائع لزوجته عالية؟"),
      tf("Water is a Newtonian fluid.", true, "الماء مائع نيوتني."),
      mc("What happens in a shear-thinning fluid when the shear rate increases?", ["The viscosity decreases", "The viscosity increases", "Nothing changes"], "The viscosity decreases", "ماذا يحدث في المائع المترقّق بالقص عند زيادة معدل القص؟"),
      fill("Viscosity is often reported in ____.", ["centipoise"], "تُذكر اللزوجة غالبًا بـ …")]),

    X("oil-to-plastic", "CHEM", "♻️", ["From crude oil to plastic", "من النفط الخام إلى البلاستيك"], [
      ["Crude oil is a mixture of thousands of hydrocarbons, and it cannot be used directly.", "النفط الخام خليط من آلاف الهيدروكربونات ولا يمكن استخدامه مباشرة."],
      ["In the refinery, distillation separates the crude oil into fractions according to boiling point.", "في المصفاة يفصل التقطير النفط الخام إلى أجزاء حسب نقطة الغليان."],
      ["One light fraction, called naphtha, is the main feedstock for many petrochemical plants.", "أحد الأجزاء الخفيفة ويسمى النافثا هو المادة الخام الرئيسية لكثير من مصانع البتروكيماويات."],
      ["In a steam cracker, naphtha or ethane is heated to a very high temperature and broken into smaller molecules.", "في المكسّر البخاري تُسخَّن النافثا أو الإيثان إلى حرارة عالية جدًا وتُكسَّر إلى جزيئات أصغر."],
      ["The products include ethylene and propylene, which are the building blocks of plastics.", "تشمل النواتج الإيثيلين والبروبيلين وهما اللبنات الأساسية للبلاستيك."],
      ["In a polymerization reactor, thousands of ethylene molecules join together to form polyethylene.", "في مفاعل البلمرة ترتبط آلاف جزيئات الإيثيلين معًا لتكوّن البولي إيثيلين."],
      ["The polymer is then melted, mixed with additives and cut into small pellets.", "ثم يُصهر البوليمر ويُخلط بالمضافات ويُقطع إلى حبيبات صغيرة."],
      ["Factories use these pellets to make bags, bottles, pipes and many other products.", "تستخدم المصانع هذه الحبيبات لصنع الأكياس والزجاجات والأنابيب ومنتجات أخرى كثيرة."]
    ], { pellets: "حبيبات", "building blocks": "لبنات أساسية", cracker: "مكسّر", additives: "مضافات" }, [
      mc("What is naphtha?", ["A light fraction used as petrochemical feedstock", "A type of plastic", "A heavy residue"], "A light fraction used as petrochemical feedstock", "ما النافثا؟"),
      mc("Which products are the building blocks of plastics?", ["Ethylene and propylene", "Diesel and bitumen", "Water and sand"], "Ethylene and propylene", "أي نواتج هي اللبنات الأساسية للبلاستيك؟"),
      tf("Polyethylene is made by joining many ethylene molecules.", true, "يُصنع البولي إيثيلين بربط جزيئات إيثيلين كثيرة."),
      fill("The polymer is cut into small ____.", ["pellets"], "يُقطع البوليمر إلى … صغيرة.")]),

    X("polymer-gels", "FRAC", "🧬", ["Polymers and gels in oil fields", "البوليمرات والهلامات في الحقول النفطية"], [
      ["Polymers are long molecules that thicken water, so they are widely used in oil field fluids.", "البوليمرات جزيئات طويلة تُثخّن الماء لذلك تُستخدم على نطاق واسع في موائع الحقول النفطية."],
      ["Guar gum is a natural polymer that comes from guar beans.", "صمغ الغوار بوليمر طبيعي يأتي من حبوب الغوار."],
      ["When guar is mixed with water, it hydrates and the viscosity increases.", "عند خلط الغوار بالماء يترطّب وتزداد اللزوجة."],
      ["A crosslinker can connect the polymer chains and form a gel with much higher viscosity and elasticity.", "يمكن لرابط متصالب أن يربط سلاسل البوليمر ويكوّن هلامًا أعلى لزوجة ومرونة بكثير."],
      ["High temperature, however, can degrade the polymer and reduce the viscosity.", "لكن الحرارة العالية قد تحلّل البوليمر وتخفض اللزوجة."],
      ["Another problem is residue: after the gel breaks, some polymer can remain in the fracture and reduce conductivity.", "مشكلة أخرى هي البقايا: بعد انكسار الهلام قد يبقى بعض البوليمر في الشق ويقلّل التوصيلية."],
      ["For this reason, researchers try to use less polymer while keeping the fluid stable.", "لهذا السبب يحاول الباحثون استخدام بوليمر أقل مع إبقاء المائع مستقرًا."],
      ["They also study additives that improve the performance of the fluid.", "ويدرسون أيضًا مضافات تحسّن أداء المائع."]
    ], { thicken: "يُثخّن", hydrates: "يترطّب", elasticity: "مرونة", conductivity: "توصيلية" }, [
      mc("What is guar gum?", ["A natural polymer", "A synthetic acid", "A type of sand"], "A natural polymer", "ما صمغ الغوار؟"),
      mc("What does a crosslinker do?", ["It connects the polymer chains", "It cools the fluid", "It removes the sand"], "It connects the polymer chains", "ماذا يفعل الرابط المتصالب؟"),
      tf("Polymer residue can reduce fracture conductivity.", true, "قد تقلّل بقايا البوليمر توصيلية الشق."),
      fill("Researchers try to use ____ polymer while keeping the fluid stable.", ["less"], "يحاول الباحثون استخدام بوليمر … مع إبقاء المائع مستقرًا.")]),

    X("rig-day", "PET", "🏗️", ["A day on a drilling rig", "يوم على جهاز حفر"], [
      ["The day shift starts at six in the morning with a safety meeting.", "تبدأ الوردية النهارية في السادسة صباحًا باجتماع سلامة."],
      ["The driller checks the weight on bit, the rotary speed and the mud pressure.", "يفحص الحفّار الوزن على الرأس وسرعة الدوران وضغط الطين."],
      ["As the bit goes deeper, new joints of drill pipe are added to the drill string.", "بينما يتعمق الرأس تُضاف وصلات جديدة من أنبوب الحفر إلى سلسلة الحفر."],
      ["The mud engineer tests the mud properties and adjusts them if necessary.", "يختبر مهندس الطين خصائص الطين ويعدّلها إذا لزم."],
      ["If the bit becomes dull, the crew trips out of the hole and changes it.", "إذا أصبح الرأس كليلًا يرفع الطاقم السلسلة من البئر ويغيّره."],
      ["The geologist examines the cuttings to identify the formation.", "يفحص الجيولوجي فتات الحفر لتحديد التكوين."],
      ["At the end of the shift, the crew writes a daily report and hands over to the night shift.", "في نهاية الوردية يكتب الطاقم تقريرًا يوميًا ويسلّم إلى الوردية الليلية."],
      ["Safety is the first priority at every step.", "السلامة هي الأولوية الأولى في كل خطوة."]
    ], { driller: "حفّار", dull: "كليل (غير حادّ)", joint: "وصلة", rotary: "دوّار" }, [
      mc("What does the geologist examine?", ["The cuttings", "The pump", "The crane"], "The cuttings", "ماذا يفحص الجيولوجي؟"),
      mc("When does the crew trip out of the hole?", ["When the bit becomes dull", "When it starts to rain", "When the shift starts"], "When the bit becomes dull", "متى يرفع الطاقم السلسلة من البئر؟"),
      tf("The day shift starts with a safety meeting.", true, "تبدأ الوردية النهارية باجتماع سلامة."),
      fill("The crew writes a daily ____ at the end of the shift.", ["report"], "يكتب الطاقم … يوميًا في نهاية الوردية.")]),

    X("surfactants-intro", "FRAC", "🫧", ["Surfactants and microemulsions", "المواد الفعّالة سطحيًا والمستحلبات الدقيقة"], [
      ["A surfactant molecule has two parts: a head that loves water and a tail that loves oil.", "لجزيء المادة الفعّالة سطحيًا جزءان: رأس يحب الماء وذيل يحب الزيت."],
      ["Because of this structure, surfactants gather at the interface between oil and water and reduce the interfacial tension.", "بسبب هذا التركيب تتجمع المواد الفعّالة سطحيًا عند السطح البيني بين الزيت والماء وتخفض التوتر البيني."],
      ["Above a certain concentration, called the critical micelle concentration, the molecules form micelles.", "فوق تركيز معين يسمى التركيز الحرج للمذيلات تكوّن الجزيئات مذيلات."],
      ["An emulsion is a mixture of two liquids that do not mix, where one liquid is dispersed as droplets in the other.", "المستحلب خليط من سائلين لا يمتزجان يتشتت فيه أحدهما قطيرات في الآخر."],
      ["A normal emulsion is cloudy and can separate over time.", "المستحلب العادي عكر وقد ينفصل مع الزمن."],
      ["A microemulsion has much smaller droplets, so it is often transparent and thermodynamically stable.", "للمستحلب الدقيق قطيرات أصغر بكثير لذلك يكون غالبًا شفافًا ومستقرًا ترموديناميكيًا."],
      ["The phase behavior of a microemulsion depends on temperature, salinity and the type of surfactant.", "يعتمد سلوك الأطوار للمستحلب الدقيق على الحرارة والملوحة ونوع المادة الفعّالة سطحيًا."],
      ["Researchers study these systems for many applications, including oil recovery and fluids for stimulation.", "يدرس الباحثون هذه الأنظمة لتطبيقات كثيرة منها استخلاص النفط وموائع التحفيز."]
    ], { interface: "السطح البيني", dispersed: "منتشر", transparent: "شفاف", thermodynamically: "ترموديناميكيًا" }, [
      mc("What does the head of a surfactant love?", ["Water", "Oil", "Gas"], "Water", "ماذا يحب رأس المادة الفعّالة سطحيًا؟"),
      tf("A microemulsion is often transparent.", true, "المستحلب الدقيق غالبًا شفاف."),
      mc("What do surfactants reduce?", ["Interfacial tension", "Pressure", "Temperature"], "Interfacial tension", "ماذا تخفض المواد الفعّالة سطحيًا؟"),
      fill("Above the critical micelle concentration, surfactant molecules form ____.", ["micelles"], "فوق التركيز الحرج تكوّن جزيئات المادة الفعّالة …")]),

    X("read-paper", "ACAD", "📄", ["How to read a scientific paper", "كيف تقرأ ورقة علمية"], [
      ["Do not read a scientific paper from beginning to end like a novel.", "لا تقرأ الورقة العلمية من البداية إلى النهاية كأنها رواية."],
      ["Start with the title and the abstract to decide whether the paper is relevant to your work.", "ابدأ بالعنوان والملخّص لتقرّر ما إذا كانت الورقة ذات صلة بعملك."],
      ["Then look at the figures and tables, because they usually show the main results.", "ثم انظر إلى الأشكال والجداول لأنها تُظهر عادةً النتائج الرئيسة."],
      ["Next, read the introduction to understand the problem and the research gap.", "بعد ذلك اقرأ المقدمة لتفهم المشكلة والفجوة البحثية."],
      ["If you need details, read the methods section to see how the experiments were performed.", "إذا احتجت إلى تفاصيل فاقرأ قسم الطرق لترى كيف أُجريت التجارب."],
      ["Finally, read the discussion and the conclusion, and ask: do the data support the conclusions?", "أخيرًا اقرأ المناقشة والخاتمة واسأل: هل تدعم البيانات الاستنتاجات؟"],
      ["Make notes in your own words and write down the new words you learn.", "دوّن ملاحظات بكلماتك الخاصة واكتب الكلمات الجديدة التي تتعلمها."],
      ["Always record the reference so you can cite the paper later.", "سجّل المرجع دائمًا لتتمكن من الاستشهاد بالورقة لاحقًا."]
    ], { novel: "رواية", relevant: "ذات صلة", gap: "فجوة", cite: "يستشهد" }, [
      mc("What should you read first?", ["The title and the abstract", "The conclusion", "The references"], "The title and the abstract", "ماذا تقرأ أولًا؟"),
      tf("The figures and tables usually show the main results.", true, "تُظهر الأشكال والجداول عادةً النتائج الرئيسة."),
      mc("Why should you read the methods section?", ["To see how the experiments were done", "To find the authors' names", "To read the acknowledgments"], "To see how the experiments were done", "لماذا تقرأ قسم الطرق؟"),
      fill("Always record the ____ so you can cite the paper.", ["reference"], "سجّل … دائمًا لتتمكن من الاستشهاد بالورقة.")]),

    X("good-abstract", "ACAD", "📝", ["Writing a good abstract", "كتابة ملخّص جيد"], [
      ["An abstract is a short summary of your whole paper, usually 150 to 250 words.", "الملخّص خلاصة قصيرة لورقتك كلها، عادة من 150 إلى 250 كلمة."],
      ["Many readers read only the abstract, so it must be clear and complete.", "كثير من القراء يقرؤون الملخّص فقط لذلك يجب أن يكون واضحًا وكاملًا."],
      ["A good abstract starts with a sentence about the background and the problem.", "يبدأ الملخّص الجيد بجملة عن الخلفية والمشكلة."],
      ["Then it states the objective: what the study aims to do.", "ثم يذكر الهدف: ماذا تهدف الدراسة إلى فعله."],
      ["Next, it briefly describes the method and the main results, with key numbers.", "بعد ذلك يصف باختصار الطريقة وأهم النتائج مع أرقام أساسية."],
      ["It ends with a conclusion and, if possible, the implication of the findings.", "وينتهي باستنتاج وإن أمكن دلالة النتائج."],
      ["Avoid abbreviations, references and long background in an abstract.", "تجنّب الاختصارات والمراجع والخلفية الطويلة في الملخّص."],
      ["Write the abstract last, when you know exactly what your paper says.", "اكتب الملخّص في النهاية حين تعرف بالضبط ما تقوله ورقتك."]
    ], { summary: "خلاصة", complete: "كامل", implication: "دلالة", abbreviation: "اختصار" }, [
      mc("How long is a typical abstract?", ["150 to 250 words", "About five pages", "One word"], "150 to 250 words", "كم طول الملخّص المعتاد؟"),
      tf("You should write the abstract first.", false, "ينبغي كتابة الملخّص أولًا."),
      mc("What does a good abstract include?", ["Background, objective, method, results and conclusion", "Only the references", "Only the title"], "Background, objective, method, results and conclusion", "ماذا يتضمن الملخّص الجيد؟"),
      fill("Avoid long ____ in an abstract.", ["background"], "تجنّب … الطويلة في الملخّص.")]),

    X("lab-safety-read", "LAB", "🥽", ["Safety in the laboratory", "السلامة في المختبر"], [
      ["Laboratories contain many hazards: chemicals, heat, glass, pressure and electricity.", "تحتوي المختبرات مخاطر كثيرة: مواد كيميائية وحرارة وزجاج وضغط وكهرباء."],
      ["Before entering the lab, you must wear a lab coat, safety goggles and suitable shoes.", "قبل دخول المختبر يجب ارتداء معطف مختبر ونظارات واقية وحذاء مناسب."],
      ["Read the safety data sheet of every chemical before using it.", "اقرأ صحيفة بيانات السلامة لكل مادة كيميائية قبل استخدامها."],
      ["Work with volatile or toxic chemicals only inside the fume hood.", "اعمل مع المواد المتطايرة أو السامة داخل خزانة الأبخرة فقط."],
      ["Never eat or drink in the laboratory, and never taste chemicals.", "لا تأكل ولا تشرب في المختبر ولا تتذوق المواد الكيميائية أبدًا."],
      ["Label every container with the name, the concentration and the date.", "ضع على كل وعاء ملصقًا بالاسم والتركيز والتاريخ."],
      ["If a chemical touches your skin, rinse immediately with water for at least fifteen minutes.", "إذا لامست مادة كيميائية جلدك اشطفها فورًا بالماء لمدة لا تقل عن خمس عشرة دقيقة."],
      ["Know where the eyewash station, the safety shower and the fire extinguisher are.", "اعرف أين محطة غسل العيون ودش الطوارئ وطفّاية الحريق."],
      ["Report every spill and every accident to the supervisor.", "أبلغ المشرف عن كل انسكاب وكل حادث."]
    ], { goggles: "نظارات واقية", volatile: "متطاير", rinse: "يشطف", spill: "انسكاب" }, [
      mc("Where should you work with toxic chemicals?", ["Inside the fume hood", "On the desk", "In the corridor"], "Inside the fume hood", "أين تعمل مع المواد السامة؟"),
      tf("You can eat in the laboratory.", false, "يمكنك الأكل في المختبر."),
      mc("What should you do if a chemical touches your skin?", ["Rinse with water for at least fifteen minutes", "Wipe it with paper", "Ignore it"], "Rinse with water for at least fifteen minutes", "ماذا تفعل إذا لامست مادة كيميائية جلدك؟"),
      fill("Label every container with the name, the concentration and the ____.", ["date"], "ضع ملصقًا بالاسم والتركيز و….")]),

    X("eor-intro", "PET", "💧", ["Enhanced oil recovery", "الاستخلاص المعزّز للنفط"], [
      ["During primary recovery, oil is produced by the natural energy of the reservoir.", "في الاستخلاص الأولي يُنتج النفط بطاقة المكمن الطبيعية."],
      ["As pressure falls, production declines, so operators inject water to maintain pressure. This is secondary recovery.", "مع انخفاض الضغط يهبط الإنتاج لذلك يحقن المشغّلون الماء للحفاظ على الضغط. وهذا استخلاص ثانوي."],
      ["Even after waterflooding, a large part of the oil, often more than half, remains in the reservoir.", "وحتى بعد حقن الماء يبقى جزء كبير من النفط، غالبًا أكثر من النصف، في المكمن."],
      ["Enhanced oil recovery methods try to recover this remaining oil.", "تحاول طرق الاستخلاص المعزّز استخلاص هذا النفط المتبقي."],
      ["Thermal methods, such as steam injection, reduce the viscosity of heavy oil.", "تخفض الطرق الحرارية مثل حقن البخار لزوجة النفط الثقيل."],
      ["Gas injection, such as carbon dioxide, can mix with the oil and make it flow more easily.", "يمكن لحقن الغاز مثل ثاني أكسيد الكربون أن يمتزج بالنفط ويجعله يجري بسهولة أكبر."],
      ["Chemical methods use polymers to improve the sweep and surfactants to lower the interfacial tension.", "تستخدم الطرق الكيميائية البوليمرات لتحسين الكنس والمواد الفعّالة سطحيًا لخفض التوتر البيني."],
      ["The best method depends on the reservoir, the oil and the cost.", "تعتمد أفضل طريقة على المكمن والنفط والتكلفة."]
    ], { maintain: "يحافظ", remaining: "المتبقي", operators: "المشغّلون", sweep: "الكنس" }, [
      mc("What is secondary recovery?", ["Injecting water to maintain pressure", "Producing oil naturally", "Drilling a new well"], "Injecting water to maintain pressure", "ما الاستخلاص الثانوي؟"),
      tf("After waterflooding, no oil remains in the reservoir.", false, "بعد حقن الماء لا يبقى نفط في المكمن."),
      mc("What does steam injection do?", ["It reduces the viscosity of heavy oil", "It increases the pressure of gas", "It cleans the pipeline"], "It reduces the viscosity of heavy oil", "ماذا يفعل حقن البخار؟"),
      fill("Chemical methods use ____ to improve the sweep.", ["polymers"], "تستخدم الطرق الكيميائية … لتحسين الكنس.")]),

    X("refinery-intro", "CHEM", "🏭", ["Inside a refinery", "داخل المصفاة"], [
      ["A refinery turns crude oil into useful products such as gasoline, diesel, jet fuel and bitumen.", "تحوّل المصفاة النفط الخام إلى منتجات مفيدة مثل الغازولين والديزل ووقود الطائرات والقار."],
      ["The first step is desalting, which removes salt and water from the crude oil.", "الخطوة الأولى نزع الأملاح وهي تزيل الملح والماء من النفط الخام."],
      ["Then the oil is heated in a furnace and enters the distillation column.", "ثم يُسخَّن النفط في فرن ويدخل برج التقطير."],
      ["Light products, like gases and naphtha, rise to the top, while heavy products leave from the bottom.", "ترتفع المنتجات الخفيفة مثل الغازات والنافثا إلى الأعلى بينما تخرج الثقيلة من الأسفل."],
      ["The heavy residue goes to cracking units, where large molecules are broken into smaller, more valuable ones.", "تذهب المخلفات الثقيلة إلى وحدات التكسير حيث تُكسَّر الجزيئات الكبيرة إلى أصغر وأعلى قيمة."],
      ["Hydrotreating removes sulfur so that the fuels meet environmental standards.", "تزيل المعالجة الهيدروجينية الكبريت لكي تستوفي الوقود المعايير البيئية."],
      ["Finally, the products are blended to meet the specifications and are sent to storage tanks.", "أخيرًا تُمزج المنتجات لتحقيق المواصفات وتُرسل إلى خزانات التخزين."],
      ["Operators monitor the whole process from a control room.", "يراقب المشغّلون العملية كلها من غرفة تحكم."]
    ], { furnace: "فرن", residue: "مخلفات", blended: "ممزوجة", standards: "معايير" }, [
      mc("What does desalting remove?", ["Salt and water", "Sulfur", "Plastic"], "Salt and water", "ماذا ينزع نزع الأملاح؟"),
      tf("Heavy products leave from the top of the column.", false, "تخرج المنتجات الثقيلة من أعلى البرج."),
      mc("What happens in the cracking units?", ["Large molecules are broken into smaller ones", "Water is added", "Gas is stored"], "Large molecules are broken into smaller ones", "ماذا يحدث في وحدات التكسير؟"),
      fill("Operators monitor the process from a ____ room.", ["control"], "يراقب المشغّلون العملية من غرفة ….")])
  );
})();
