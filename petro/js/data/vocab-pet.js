/* Petroleum vocabulary: basics, geoscience, drilling, reservoir, production, EOR, facilities, HSE.
   Row: [english, arabic, example EN, example AR, emoji?]  — the topic icon is used when no emoji is given. */
(function () {
  "use strict";
  const E = window.EL;
  const T = (id, level, icon, en, ar, rows) => E.vocabAdd(id, level, icon, en, ar, rows.map(r => [r[0], r[1], r[4] || icon, r[2], r[3]]));

  T("pet-basics", "PET", "🛢️", "Petroleum basics", "أساسيات البترول", [
    ["hydrocarbon", "هيدروكربون", "Crude oil is a mixture of hydrocarbons.", "النفط الخام خليط من الهيدروكربونات."],
    ["crude oil", "نفط خام", "Crude oil is transported by pipeline to the refinery.", "يُنقل النفط الخام عبر خط الأنابيب إلى المصفاة."],
    ["natural gas", "غاز طبيعي", "Natural gas is mainly methane.", "الغاز الطبيعي ميثان في معظمه."],
    ["condensate", "متكثّفات غازية", "The gas field also produces some condensate.", "ينتج حقل الغاز أيضًا بعض المتكثّفات."],
    ["source rock", "صخر المصدر", "Organic-rich shale is a common source rock.", "الطفل الغني بالمادة العضوية صخر مصدر شائع."],
    ["reservoir rock", "صخر المكمن", "Sandstone and limestone are typical reservoir rocks.", "الحجر الرملي والجيري صخرا مكمن نموذجيان."],
    ["cap rock", "صخر غطائي", "The cap rock prevents oil from escaping upward.", "يمنع الصخر الغطائي تسرّب النفط إلى الأعلى."],
    ["trap", "مصيدة", "An anticline can form a structural trap.", "يمكن أن يكوّن الطيّ المحدّب مصيدة تركيبية."],
    ["migration", "هجرة (النفط)", "Oil migration from source rock to trap takes a long time.", "هجرة النفط من صخر المصدر إلى المصيدة تستغرق زمنًا طويلًا."],
    ["kerogen", "كيروجين", "Kerogen turns into oil and gas under heat and pressure.", "يتحوّل الكيروجين إلى نفط وغاز تحت الحرارة والضغط."],
    ["porosity", "مسامية", "Porosity measures the void space in a rock.", "تقيس المسامية الفراغات في الصخر."],
    ["permeability", "نفاذية", "Low permeability makes oil flow difficult.", "تجعل النفاذية المنخفضة جريان النفط صعبًا."],
    ["API gravity", "كثافة API", "A higher API gravity means a lighter crude oil.", "كلما ارتفعت كثافة API كان النفط الخام أخفّ."],
    ["sweet crude", "نفط حلو (قليل الكبريت)", "Sweet crude contains little sulfur.", "يحتوي النفط الحلو على كبريت قليل."],
    ["sour crude", "نفط حامضي (عالي الكبريت)", "Sour crude needs more treatment at the refinery.", "يحتاج النفط الحامضي إلى معالجة أكبر في المصفاة."],
    ["heavy oil", "نفط ثقيل", "Heavy oil is thick and flows slowly.", "النفط الثقيل لزج ويجري ببطء."],
    ["unconventional resource", "مورد غير تقليدي", "Shale oil is an unconventional resource.", "نفط الصخر مورد غير تقليدي."],
    ["upstream", "المنبع (الاستكشاف والإنتاج)", "Upstream includes exploration, drilling and production.", "يشمل المنبع الاستكشاف والحفر والإنتاج."],
    ["downstream", "المصب (التكرير والتسويق)", "Refining and marketing are downstream activities.", "التكرير والتسويق أنشطة مصب."]
  ]);

  T("pet-geo", "PET", "🪨", "Geoscience and exploration", "الجيولوجيا والاستكشاف", [
    ["seismic survey", "مسح زلزالي", "A seismic survey maps the subsurface structure.", "يرسم المسح الزلزالي بنية باطن الأرض."],
    ["formation", "تكوين (طبقة صخرية)", "The oil is found in a sandstone formation.", "يوجد النفط في تكوين من الحجر الرملي."],
    ["basin", "حوض رسوبي", "The sedimentary basin contains several fields.", "يحتوي الحوض الرسوبي على عدة حقول."],
    ["fault", "صدع", "A fault can seal or leak hydrocarbons.", "قد يحبس الصدع الهيدروكربونات أو يسرّبها."],
    ["anticline", "طيّة محدّبة", "The anticline traps oil at the top of the structure.", "تحبس الطيّة المحدّبة النفط في أعلى التركيب."],
    ["stratigraphy", "علم الطبقات", "Stratigraphy helps us correlate layers between wells.", "يساعدنا علم الطبقات على ربط الطبقات بين الآبار."],
    ["well log", "سجل البئر", "The well log shows changes in rock properties with depth.", "يُظهر سجل البئر تغيّر خصائص الصخر مع العمق."],
    ["core sample", "عينة لبّية", "We tested the core sample in the laboratory.", "اختبرنا العينة اللبّية في المختبر."],
    ["prospect", "منطقة واعدة", "The company drilled a new prospect last year.", "حفرت الشركة منطقة واعدة جديدة العام الماضي."],
    ["exploration well", "بئر استكشافية", "The exploration well found gas.", "وجدت البئر الاستكشافية غازًا."],
    ["appraisal well", "بئر تقييمية", "An appraisal well defines the size of the discovery.", "تحدد البئر التقييمية حجم الاكتشاف."],
    ["lithology", "التركيب الصخري", "The lithology changes from sandstone to shale.", "يتغيّر التركيب الصخري من حجر رملي إلى طفل."],
    ["shale", "طفل صخري", "Shale has very low permeability.", "للطفل الصخري نفاذية منخفضة جدًا."],
    ["sandstone", "حجر رملي", "Sandstone reservoirs often have good porosity.", "غالبًا ما تكون مسامية مكامن الحجر الرملي جيدة."],
    ["carbonate", "صخر كربوناتي", "Carbonate reservoirs are often fractured.", "كثيرًا ما تكون مكامن الكربونات متشقّقة."],
    ["natural fracture", "كسر طبيعي", "Natural fractures improve flow in tight rocks.", "تحسّن الكسور الطبيعية الجريان في الصخور الكتيمة."],
    ["geophysics", "الجيوفيزياء", "Geophysics uses sound waves to image the earth.", "تستخدم الجيوفيزياء الموجات الصوتية لتصوير الأرض."],
    ["petrophysics", "الفيزياء الصخرية", "Petrophysics links logs to rock and fluid properties.", "تربط الفيزياء الصخرية السجلات بخصائص الصخر والمائع."]
  ]);

  T("pet-drill", "PET", "⛏️", "Drilling", "الحفر", [
    ["drilling rig", "جهاز حفر", "The drilling rig works 24 hours a day.", "يعمل جهاز الحفر على مدار 24 ساعة."],
    ["drill bit", "رأس الحفر", "We changed the drill bit after 80 hours.", "غيّرنا رأس الحفر بعد 80 ساعة."],
    ["drill string", "سلسلة الحفر", "The drill string transmits rotation to the bit.", "تنقل سلسلة الحفر الدوران إلى رأس الحفر."],
    ["drill pipe", "أنبوب الحفر", "Each joint of drill pipe is about nine meters long.", "طول كل وصلة من أنبوب الحفر نحو تسعة أمتار."],
    ["drill collar", "ثقالة الحفر", "Drill collars add weight on the bit.", "تضيف ثقالات الحفر وزنًا على رأس الحفر."],
    ["drilling mud", "طين الحفر", "Drilling mud cools the bit and carries cuttings to the surface.", "يبرّد طين الحفر الرأس ويحمل القطع الصخرية إلى السطح."],
    ["cuttings", "فتات الحفر", "The shale shaker removes cuttings from the mud.", "يزيل هزّاز الطفل فتات الحفر من الطين."],
    ["mud pump", "مضخة الطين", "The mud pump circulates fluid down the drill string.", "تدوّر مضخة الطين المائع في سلسلة الحفر."],
    ["blowout preventer", "مانع الانفجار", "The blowout preventer closes the well in an emergency.", "يغلق مانع الانفجار البئر في الطوارئ."],
    ["casing", "أنبوب التغليف", "We ran the casing to a depth of 3,000 meters.", "أنزلنا أنبوب التغليف إلى عمق 3000 متر."],
    ["cementing", "التسمنت", "Cementing isolates the formations behind the casing.", "يعزل التسمنت التكوينات خلف أنبوب التغليف."],
    ["wellbore", "جوف البئر", "The wellbore must stay stable during drilling.", "يجب أن يبقى جوف البئر مستقرًا أثناء الحفر."],
    ["kick", "ركلة (تدفق غير مرغوب)", "A kick is an unplanned influx of formation fluid.", "الركلة تدفق غير مخطط لمائع التكوين إلى البئر."],
    ["blowout", "انفجار البئر", "A blowout is an uncontrolled release of oil or gas.", "انفجار البئر انطلاق غير متحكم به للنفط أو الغاز."],
    ["rate of penetration", "معدل الاختراق", "The rate of penetration dropped in the hard formation.", "انخفض معدل الاختراق في التكوين الصلب."],
    ["weight on bit", "الوزن على الرأس", "Increase the weight on bit carefully.", "زِد الوزن على الرأس بحذر."],
    ["directional drilling", "الحفر الاتجاهي", "Directional drilling lets us reach targets far from the rig.", "يتيح الحفر الاتجاهي الوصول إلى أهداف بعيدة عن الجهاز."],
    ["horizontal well", "بئر أفقية", "A horizontal well contacts more reservoir rock.", "تتصل البئر الأفقية بصخر مكمن أكثر."],
    ["total depth", "العمق الكلي", "We reached total depth yesterday.", "وصلنا إلى العمق الكلي أمس."],
    ["stuck pipe", "انحشار الأنبوب", "Stuck pipe can cost days of rig time.", "قد يكلّف انحشار الأنبوب أيامًا من وقت الجهاز."],
    ["lost circulation", "فقدان الدوران", "We pumped lost circulation material to stop the losses.", "ضخخنا مادة منع الفقد لإيقاف الخسائر."],
    ["trip", "رحلة (رفع/إنزال السلسلة)", "We made a trip to change the bit.", "قمنا برحلة لتغيير رأس الحفر."],
    ["spud", "بدء الحفر", "The well was spudded on Monday.", "بدأ حفر البئر يوم الاثنين."]
  ]);

  T("pet-reservoir", "PET", "📈", "Reservoir engineering", "هندسة المكامن", [
    ["reservoir", "مكمن", "The reservoir contains oil, water and gas.", "يحتوي المكمن على نفط وماء وغاز."],
    ["reservoir pressure", "ضغط المكمن", "Reservoir pressure declines as we produce oil.", "ينخفض ضغط المكمن مع إنتاج النفط."],
    ["pore pressure", "ضغط المسام", "Pore pressure controls the mud weight we need.", "يتحكم ضغط المسام في وزن الطين الذي نحتاجه."],
    ["saturation", "تشبّع", "Water saturation is the fraction of pore volume filled with water.", "تشبّع الماء هو نسبة حجم المسام المملوءة بالماء."],
    ["relative permeability", "النفاذية النسبية", "Relative permeability depends on saturation.", "تعتمد النفاذية النسبية على التشبّع."],
    ["capillary pressure", "الضغط الشعري", "Capillary pressure controls fluid distribution in the pores.", "يتحكم الضغط الشعري في توزّع الموائع في المسام."],
    ["wettability", "قابلية البلل", "Wettability affects how oil is held in the rock.", "تؤثر قابلية البلل في طريقة احتجاز النفط داخل الصخر."],
    ["drive mechanism", "آلية الدفع", "Water drive is a strong drive mechanism.", "دفع الماء آلية دفع قوية."],
    ["solution gas drive", "دفع الغاز المذاب", "Solution gas drive is common in undersaturated reservoirs.", "دفع الغاز المذاب شائع في المكامن غير المشبعة."],
    ["bubble point", "نقطة الفقاعة", "Below the bubble point, gas comes out of the oil.", "تحت نقطة الفقاعة يتحرر الغاز من النفط."],
    ["formation volume factor", "معامل حجم التكوين", "The formation volume factor converts surface volume to reservoir volume.", "يحوّل معامل حجم التكوين الحجم السطحي إلى حجم المكمن."],
    ["recovery factor", "معامل الاستخلاص", "The recovery factor is the fraction of oil we can produce.", "معامل الاستخلاص هو نسبة النفط التي يمكن إنتاجها."],
    ["original oil in place", "النفط الأصلي في المكان", "The original oil in place was estimated at 500 million barrels.", "قُدّر النفط الأصلي في المكان بـ 500 مليون برميل."],
    ["reserves", "احتياطيات", "Proved reserves are oil we can recover with high certainty.", "الاحتياطيات المؤكدة هي نفط يمكن استخلاصه بدرجة يقين عالية."],
    ["decline curve", "منحنى الهبوط", "We used a decline curve to forecast production.", "استخدمنا منحنى الهبوط للتنبؤ بالإنتاج."],
    ["material balance", "موازنة المادة", "Material balance estimates oil in place from pressure data.", "تقدّر موازنة المادة النفط في المكان من بيانات الضغط."],
    ["skin factor", "عامل التلف", "A positive skin factor indicates formation damage.", "يدل عامل التلف الموجب على تضرر التكوين."],
    ["drawdown", "هبوط الضغط", "A large drawdown may cause sand production.", "قد يسبب هبوط الضغط الكبير إنتاج الرمال."],
    ["pressure buildup", "ارتفاع الضغط بعد الإغلاق", "A pressure buildup test gives permeability and skin.", "يعطي اختبار ارتفاع الضغط النفاذية وعامل التلف."],
    ["PVT analysis", "تحليل PVT", "PVT analysis describes how fluid properties change with pressure.", "يصف تحليل PVT تغيّر خصائص المائع مع الضغط."],
    ["reservoir simulation", "محاكاة المكمن", "Reservoir simulation predicts future performance.", "تتنبأ محاكاة المكمن بالأداء المستقبلي."],
    ["aquifer", "طبقة مائية جوفية", "An active aquifer supports reservoir pressure.", "تدعم الطبقة المائية النشطة ضغط المكمن."]
  ]);

  T("pet-prod", "PET", "🏭", "Completion and production", "الإكمال والإنتاج", [
    ["completion", "إكمال البئر", "The completion design depends on the reservoir.", "يعتمد تصميم إكمال البئر على المكمن."],
    ["tubing", "أنبوب الإنتاج", "Oil flows to the surface through the tubing.", "يجري النفط إلى السطح عبر أنبوب الإنتاج."],
    ["packer", "حاشية (باكر)", "The packer seals the space between tubing and casing.", "تسدّ الحاشية الفراغ بين أنبوب الإنتاج والتغليف."],
    ["perforation", "تثقيب", "Perforation creates openings through the casing.", "ينشئ التثقيب فتحات عبر أنبوب التغليف."],
    ["wellhead", "رأس البئر", "The wellhead controls the flow at the surface.", "يتحكم رأس البئر في الجريان عند السطح."],
    ["Christmas tree", "شجرة الميلاد (رأس الإنتاج)", "The Christmas tree has valves to control the well.", "تحتوي شجرة الميلاد على صمامات للتحكم بالبئر."],
    ["artificial lift", "الرفع الصناعي", "Artificial lift helps when reservoir pressure is low.", "يساعد الرفع الصناعي عندما ينخفض ضغط المكمن."],
    ["electric submersible pump", "مضخة غاطسة كهربائية", "The electric submersible pump increased the rate.", "رفعت المضخة الغاطسة الكهربائية المعدل."],
    ["gas lift", "رفع بالغاز", "Gas lift injects gas to lighten the fluid column.", "يحقن الرفع بالغاز غازًا لتخفيف عمود المائع."],
    ["choke", "خانق", "We reduced the choke size to control the rate.", "صغّرنا حجم الخانق للتحكم بالمعدل."],
    ["flow rate", "معدل الجريان", "The flow rate is 2,000 barrels per day.", "معدل الجريان 2000 برميل في اليوم."],
    ["water cut", "نسبة الماء", "The water cut rose to 40 percent.", "ارتفعت نسبة الماء إلى 40 بالمئة."],
    ["gas-oil ratio", "نسبة الغاز إلى النفط", "A rising gas-oil ratio shows the reservoir is depleting.", "ارتفاع نسبة الغاز إلى النفط يدل على نضوب المكمن."],
    ["separator", "فاصل", "The separator splits oil, gas and water.", "يفصل الفاصل النفط والغاز والماء."],
    ["workover", "صيانة البئر", "The well needs a workover to replace the pump.", "تحتاج البئر إلى صيانة لاستبدال المضخة."],
    ["well stimulation", "تحفيز البئر", "Acidizing is a common well stimulation method.", "التحميض طريقة شائعة لتحفيز البئر."],
    ["acidizing", "التحميض", "Acidizing dissolves carbonate rock near the wellbore.", "يذيب التحميض صخر الكربونات قرب جوف البئر."],
    ["shut in", "يغلق البئر", "We shut in the well for the pressure test.", "أغلقنا البئر لاختبار الضغط."],
    ["produced water", "ماء مصاحب للإنتاج", "Produced water must be treated before disposal.", "يجب معالجة الماء المصاحب للإنتاج قبل التخلص منه."],
    ["sand production", "إنتاج الرمال", "Sand production can erode the equipment.", "قد يؤدي إنتاج الرمال إلى تآكل المعدات."],
    ["scale", "رواسب معدنية", "Scale forms inside the tubing and reduces flow.", "تتكوّن الرواسب المعدنية داخل الأنبوب وتقلّل الجريان."],
    ["corrosion", "تآكل", "Corrosion damaged the flowline.", "أضرّ التآكل بخط الجريان."],
    ["well test", "اختبار البئر", "A well test measures rate, pressure and fluid properties.", "يقيس اختبار البئر المعدل والضغط وخصائص المائع."]
  ]);

  T("pet-eor", "PET", "💧", "Enhanced oil recovery", "الاستخلاص المعزّز للنفط", [
    ["primary recovery", "استخلاص أولي", "Primary recovery uses natural reservoir energy.", "يستخدم الاستخلاص الأولي طاقة المكمن الطبيعية."],
    ["secondary recovery", "استخلاص ثانوي", "Waterflooding is a form of secondary recovery.", "حقن الماء شكل من الاستخلاص الثانوي."],
    ["enhanced oil recovery", "الاستخلاص المعزّز للنفط", "Enhanced oil recovery targets oil left after waterflooding.", "يستهدف الاستخلاص المعزّز النفط المتبقي بعد حقن الماء."],
    ["waterflooding", "حقن الماء", "Waterflooding maintains reservoir pressure.", "يحافظ حقن الماء على ضغط المكمن."],
    ["polymer flooding", "حقن البوليمر", "Polymer flooding increases the viscosity of the injected water.", "يزيد حقن البوليمر لزوجة الماء المحقون."],
    ["surfactant flooding", "حقن المواد الفعّالة سطحيًا", "Surfactant flooding lowers the interfacial tension.", "يخفض حقن المواد الفعّالة سطحيًا التوتر السطحي البيني."],
    ["miscible gas injection", "حقن الغاز الممتزج", "Miscible gas injection can mobilize trapped oil.", "يمكن لحقن الغاز الممتزج تحريك النفط المحبوس."],
    ["steam injection", "حقن البخار", "Steam injection reduces the viscosity of heavy oil.", "يخفض حقن البخار لزوجة النفط الثقيل."],
    ["mobility ratio", "نسبة الحركية", "A high mobility ratio causes poor sweep.", "تسبب نسبة الحركية العالية كنسًا ضعيفًا."],
    ["sweep efficiency", "كفاءة الكنس", "Sweep efficiency measures how much of the reservoir is contacted.", "تقيس كفاءة الكنس نسبة المكمن التي تلامسها المائع المحقون."],
    ["displacement efficiency", "كفاءة الإزاحة", "Displacement efficiency describes oil removal within the swept zone.", "تصف كفاءة الإزاحة إزالة النفط داخل المنطقة المكنوسة."],
    ["residual oil saturation", "تشبّع النفط المتبقي", "Residual oil saturation is the oil left after flooding.", "تشبّع النفط المتبقي هو النفط الباقي بعد الحقن."],
    ["interfacial tension", "التوتر السطحي البيني", "Interfacial tension holds oil droplets in the pores.", "يحتجز التوتر السطحي البيني قطرات النفط في المسام."],
    ["injection well", "بئر حقن", "Water is injected through the injection well.", "يُحقن الماء عبر بئر الحقن."],
    ["breakthrough", "الاختراق", "Water breakthrough occurred after six months.", "حدث اختراق الماء بعد ستة أشهر."],
    ["conformance", "انتظام الكنس", "Conformance control improves the injection profile.", "يحسّن التحكم بانتظام الكنس مقطع الحقن."]
  ]);

  T("pet-facilities", "PET", "🏗️", "Facilities and transport", "المنشآت والنقل", [
    ["pipeline", "خط أنابيب", "The pipeline carries gas to the processing plant.", "ينقل خط الأنابيب الغاز إلى محطة المعالجة."],
    ["flowline", "خط الجريان", "The flowline connects the well to the manifold.", "يربط خط الجريان البئر بالمشعّب."],
    ["manifold", "مشعّب", "The manifold collects flow from several wells.", "يجمع المشعّب الجريان من عدة آبار."],
    ["storage tank", "خزان تخزين", "The storage tank holds 50,000 barrels.", "يتّسع خزان التخزين لـ 50000 برميل."],
    ["compressor", "ضاغط", "The compressor raises the gas pressure.", "يرفع الضاغط ضغط الغاز."],
    ["pump", "مضخة", "The pump moves oil through the pipeline.", "تنقل المضخة النفط عبر خط الأنابيب."],
    ["offshore platform", "منصة بحرية", "The offshore platform is 80 kilometers from the coast.", "تبعد المنصة البحرية 80 كيلومترًا عن الساحل."],
    ["onshore", "برّي", "Most onshore fields are connected by pipelines.", "معظم الحقول البرّية موصولة بخطوط أنابيب."],
    ["flare", "شعلة (حرق الغاز)", "Gas is sent to the flare during an upset.", "يُرسل الغاز إلى الشعلة أثناء الاضطراب."],
    ["gas processing plant", "محطة معالجة الغاز", "The gas processing plant removes water and acid gases.", "تزيل محطة معالجة الغاز الماء والغازات الحمضية."],
    ["dehydration", "نزع الماء", "Gas dehydration prevents hydrate formation.", "يمنع نزع الماء من الغاز تكوّن الهيدرات."],
    ["gas sweetening", "تحلية الغاز", "Gas sweetening removes hydrogen sulfide and carbon dioxide.", "تزيل تحلية الغاز كبريتيد الهيدروجين وثاني أكسيد الكربون."],
    ["custody transfer", "نقل الملكية بالقياس", "Custody transfer metering must be very accurate.", "يجب أن يكون قياس نقل الملكية دقيقًا جدًا."],
    ["LNG", "غاز طبيعي مسال", "LNG is natural gas cooled to a liquid for shipping.", "الغاز الطبيعي المسال غاز مبرّد إلى سائل للشحن."],
    ["export terminal", "محطة تصدير", "Tankers load crude at the export terminal.", "تحمّل الناقلات النفط الخام في محطة التصدير."],
    ["tanker", "ناقلة", "The tanker carries two million barrels.", "تحمل الناقلة مليوني برميل."],
    ["metering", "قياس التدفق", "Metering shows how much oil we produce.", "يُظهر قياس التدفق كمية النفط التي ننتجها."],
    ["wellpad", "منصة آبار", "Eight wells were drilled from one wellpad.", "حُفرت ثماني آبار من منصة آبار واحدة."]
  ]);

  T("pet-hse", "PET", "🦺", "Health, safety and environment", "الصحة والسلامة والبيئة", [
    ["hazard", "خطر", "Identify every hazard before starting the job.", "حدّد كل خطر قبل بدء العمل."],
    ["risk assessment", "تقييم المخاطر", "A risk assessment is required for every task.", "يلزم تقييم المخاطر لكل مهمة."],
    ["permit to work", "تصريح عمل", "No hot work without a permit to work.", "لا عمل ساخن دون تصريح عمل."],
    ["personal protective equipment", "معدات الحماية الشخصية", "Wear your personal protective equipment at all times.", "ارتدِ معدات الحماية الشخصية في كل وقت."],
    ["hard hat", "خوذة", "A hard hat is mandatory on the rig floor.", "الخوذة إلزامية على أرضية الحفر."],
    ["safety glasses", "نظارات السلامة", "Put on your safety glasses before entering the lab.", "ارتدِ نظارات السلامة قبل دخول المختبر."],
    ["hydrogen sulfide", "كبريتيد الهيدروجين", "Hydrogen sulfide is toxic and smells like rotten eggs.", "كبريتيد الهيدروجين سام ورائحته كالبيض الفاسد."],
    ["gas detector", "جهاز كشف الغاز", "The gas detector alarmed near the separator.", "أطلق جهاز كشف الغاز الإنذار قرب الفاصل."],
    ["emergency shutdown", "الإيقاف الطارئ", "The emergency shutdown stopped all production.", "أوقف الإيقاف الطارئ كل الإنتاج."],
    ["muster point", "نقطة التجمّع", "Go to the muster point when the alarm sounds.", "اذهب إلى نقطة التجمّع عند سماع الإنذار."],
    ["lockout tagout", "العزل والتأشير", "Use lockout tagout before maintenance.", "استخدم العزل والتأشير قبل الصيانة."],
    ["near miss", "حادث وشيك", "Report every near miss, even if no one was hurt.", "أبلغ عن كل حادث وشيك حتى لو لم يُصَب أحد."],
    ["incident", "حادثة", "The incident was investigated within 24 hours.", "جرى التحقيق في الحادثة خلال 24 ساعة."],
    ["toolbox talk", "حديث السلامة قبل العمل", "We hold a toolbox talk before every shift.", "نعقد حديث السلامة قبل كل وردية."],
    ["confined space", "حيّز مغلق", "Entering a confined space needs special training.", "يحتاج دخول الحيّز المغلق إلى تدريب خاص."],
    ["fire extinguisher", "طفّاية حريق", "The fire extinguisher is next to the exit.", "طفّاية الحريق بجانب المخرج."],
    ["spill", "تسرّب", "Clean up any spill immediately.", "نظّف أي تسرّب فورًا."],
    ["safety data sheet", "صحيفة بيانات السلامة", "Read the safety data sheet before using the chemical.", "اقرأ صحيفة بيانات السلامة قبل استخدام المادة الكيميائية."],
    ["emission", "انبعاث", "We monitor emissions from the plant.", "نراقب الانبعاثات من المحطة."],
    ["flammable", "قابل للاشتعال", "Keep flammable liquids away from heat.", "أبعد السوائل القابلة للاشتعال عن الحرارة."],
    ["toxic", "سام", "This gas is toxic at low concentrations.", "هذا الغاز سام حتى بتراكيز منخفضة."],
    ["evacuation", "إخلاء", "The evacuation was completed in ten minutes.", "اكتمل الإخلاء في عشر دقائق."]
  ]);
})();
