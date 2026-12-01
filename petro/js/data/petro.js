/* Petroleum at work. Each unit: phrases [en, ar, tip?], a dialogue, and a simulation of workplace choices.
   Simulation option: [text, quality (2 best, 1 acceptable but weak, 0 inappropriate), why-en, why-ar]. */
(function () {
  "use strict";
  const E = window.EL;
  const F = (name, av) => ({ g: "f", name, av }), M = (name, av) => ({ g: "m", name, av });
  const P = (en, ar, tip) => [en, ar, tip || ""];
  const U = (id, level, icon, title, desc, phrases, speakers, lines, sim, ai) => ({ id, level, icon, title, desc, phrases, dialogue: { id: "petro-" + id, title, speakers, lines }, sim, ai });
  const S = (say, sayAr, opts) => ({ say: [say, sayAr], opts });
  const O = (t, q, why, whyAr) => [t, q, why, whyAr];

  const units = [
    U("safety-brief", "PET", "🦺", ["Safety briefing and toolbox talk", "الإحاطة الأمنية وحديث السلامة"], ["Give and understand safety instructions clearly.", "قدّم تعليمات السلامة وافهمها بوضوح."], [
      P("Before we start, let's review the hazards.", "قبل أن نبدأ لنراجع المخاطر."), P("Everyone must wear hard hats, safety glasses and gloves.", "على الجميع ارتداء الخوذة ونظارات السلامة والقفازات."),
      P("The muster point is next to the main gate.", "نقطة التجمّع بجانب البوابة الرئيسية."), P("If you hear the alarm, stop work and go to the muster point.", "إذا سمعت الإنذار فأوقف العمل واذهب إلى نقطة التجمّع."),
      P("There is a risk of hydrogen sulfide in this area.", "يوجد خطر كبريتيد الهيدروجين في هذه المنطقة.", "Say H two S: hydrogen sulfide."), P("Does everyone have a gas detector?", "هل مع الجميع جهاز كشف غاز؟"),
      P("Do not start the job without a permit to work.", "لا تبدأ العمل دون تصريح عمل."), P("Stop the job if you feel it is unsafe.", "أوقف العمل إذا شعرت أنه غير آمن.", "Everyone has the right to stop work."),
      P("Report every near miss, even a small one.", "أبلغ عن كل حادث وشيك حتى الصغير."), P("Are there any questions?", "هل من أسئلة؟"), P("I understand. Can you repeat the last point, please?", "فهمت. هل تعيد النقطة الأخيرة من فضلك؟")
    ], { A: M("Supervisor", "👷"), B: F("Engineer", "👩‍🔧") }, [
      ["A", "Good morning, everyone. Before we start, let's review the hazards for today's job.", "صباح الخير للجميع. قبل أن نبدأ لنراجع مخاطر عمل اليوم."], ["A", "We are working near the separator, so there is a risk of hydrogen sulfide.", "نعمل بالقرب من الفاصل لذا هناك خطر كبريتيد الهيدروجين."],
      ["B", "Do we need gas detectors for everyone?", "هل نحتاج أجهزة كشف غاز للجميع؟"], ["A", "Yes. Everyone must carry a personal gas detector and wear hard hats, glasses and gloves.", "نعم. على الجميع حمل جهاز كشف غاز شخصي وارتداء الخوذة والنظارات والقفازات."],
      ["B", "Where is the muster point if the alarm sounds?", "أين نقطة التجمّع إذا انطلق الإنذار؟"], ["A", "It is next to the main gate. Stop work immediately and walk there.", "بجانب البوابة الرئيسية. أوقف العمل فورًا واذهب إليها مشيًا."],
      ["B", "Is the permit to work signed?", "هل تصريح العمل موقّع؟"], ["A", "Yes, it was signed this morning. And remember: if anything feels unsafe, stop the job.", "نعم وُقّع هذا الصباح. وتذكّر: إذا شعرت بأي خطر فأوقف العمل."],
      ["B", "Understood. Thank you for the briefing.", "مفهوم. شكرًا على الإحاطة."]
    ], [
      S("Does everyone understand the safety instructions?", "هل يفهم الجميع تعليمات السلامة؟", [O("Yes, but could you repeat where the muster point is?", 2, "Honest and clear: asks about the exact detail you missed.", "صريح وواضح: تسأل عن التفصيل الذي فاتك."), O("Yes.", 1, "Do not say yes if you are not sure. Ask when in doubt.", "لا تقل نعم إن لم تكن متأكدًا. اسأل عند الشك."), O("I never listen to these talks.", 0, "Dangerous and unprofessional.", "خطِر وغير مهني.")]),
      S("The gas detector alarm is sounding!", "إنذار جهاز كشف الغاز يعمل!", [O("Stop work, move upwind to the muster point, and report to the supervisor.", 2, "Correct emergency response: stop, move away, report.", "استجابة صحيحة: توقّف وابتعد وأبلغ."), O("Let me finish this valve first.", 0, "Never delay in a gas alarm.", "لا تؤجّل أبدًا عند إنذار الغاز."), O("It's probably a false alarm.", 0, "Treat every alarm as real.", "تعامل مع كل إنذار على أنه حقيقي.")]),
      S("Do you have a permit for this hot work?", "هل لديك تصريح لهذا العمل الساخن؟", [O("Not yet. I'll stop and get the permit before I start.", 2, "Honest and safe: no hot work without a permit.", "صريح وآمن: لا عمل ساخن دون تصريح."), O("It's a quick job, so I don't need one.", 0, "Every hot work needs a permit.", "كل عمل ساخن يحتاج إلى تصريح."), O("Maybe. I'll check later.", 1, "Check before the job, not after.", "تحقق قبل العمل لا بعده.")]),
      S("I saw a worker without safety glasses.", "رأيت عاملًا بدون نظارات سلامة.", [O("Thanks for telling me. I'll talk to him right away and remind the team.", 2, "Takes action and thanks the reporter.", "يتصرف ويشكر المبلّغ."), O("It's his problem.", 0, "Safety is everyone's responsibility.", "السلامة مسؤولية الجميع."), O("Don't worry about it.", 1, "Minor issues become accidents. Act on it.", "الأمور الصغيرة تتحول إلى حوادث. تصرّف.")])
    ], { role: ["a site supervisor", "an engineer new to the site"], goal: "ask for clarification and confirm that you understand the instructions" }),

    U("shift-handover", "PET", "🔄", ["Shift handover", "تسليم الوردية"], ["Hand over the status of wells and equipment clearly.", "سلّم حالة الآبار والمعدات بوضوح."], [
      P("Here is the handover for the night shift.", "هذا تسليم الوردية الليلية."), P("Well A-12 is producing 1,800 barrels per day.", "البئر A-12 تنتج 1800 برميل في اليوم."),
      P("The water cut has increased to 35 percent.", "ارتفعت نسبة الماء إلى 35 بالمئة."), P("We shut in Well B-4 for a pressure test.", "أغلقنا البئر B-4 لاختبار ضغط."),
      P("The pump on the separator is making a strange noise.", "المضخة على الفاصل تُصدر صوتًا غريبًا."), P("Please keep an eye on the tank level.", "يرجى مراقبة مستوى الخزان."),
      P("There was a small leak on the flowline, but it is repaired.", "كان هناك تسرّب صغير في خط الجريان لكنه أُصلح."), P("Nothing else to report.", "لا شيء آخر للإبلاغ."),
      P("Are there any outstanding permits?", "هل توجد تصاريح معلّقة؟"), P("I'll follow up on that first thing tomorrow.", "سأتابع ذلك أول شيء غدًا.")
    ], { A: M("Day shift", "👷"), B: M("Night shift", "🧑‍🔧") }, [
      ["A", "Here is the handover. Well A-12 is producing about 1,800 barrels per day.", "هذا هو التسليم. البئر A-12 تنتج نحو 1800 برميل في اليوم."], ["B", "Okay. How is the water cut?", "حسنًا. كيف نسبة الماء؟"],
      ["A", "It has increased to 35 percent since yesterday, so please keep an eye on it.", "ارتفعت إلى 35 بالمئة منذ أمس لذا يرجى مراقبتها."], ["B", "Understood. Any problems with the equipment?", "مفهوم. هل من مشاكل في المعدات؟"],
      ["A", "The pump on the separator is making a strange noise. Maintenance will check it tonight.", "المضخة على الفاصل تُصدر صوتًا غريبًا. ستفحصها الصيانة الليلة."], ["B", "Got it. Are there any open permits?", "فهمت. هل هناك تصاريح مفتوحة؟"],
      ["A", "Only one, for the pressure test on Well B-4. It is signed and on the board.", "واحد فقط لاختبار الضغط على البئر B-4. موقّع وعلى اللوحة."], ["B", "Thanks. Nothing else?", "شكرًا. لا شيء آخر؟"], ["A", "Nothing else to report. Have a safe shift.", "لا شيء آخر. وردية آمنة."]
    ], [
      S("What is the status of Well A-12?", "ما حالة البئر A-12؟", [O("It's producing 1,800 barrels per day. The water cut is up to 35 percent.", 2, "Clear numbers and the important change.", "أرقام واضحة والتغيير المهم."), O("It's fine.", 1, "Too vague for a handover.", "عام جدًا لتسليم وردية."), O("I forgot to check.", 0, "Unacceptable in a handover.", "غير مقبول في التسليم.")]),
      S("Is there anything unusual on the separator?", "هل هناك شيء غير عادي على الفاصل؟", [O("The pump is noisy. Maintenance will check it tonight, so please monitor it.", 2, "Reports the problem, the action and the request.", "تذكر المشكلة والإجراء والطلب."), O("No.", 0, "You noticed a noise. Report it.", "لاحظت صوتًا؛ أبلغ عنه."), O("Maybe something. I'm not sure.", 1, "Give the facts you know.", "اذكر الحقائق التي تعرفها.")]),
      S("Are there any open permits?", "هل هناك تصاريح مفتوحة؟", [O("One, for the pressure test on Well B-4. It's on the permit board.", 2, "Specific and shows where to find it.", "محدد ويبيّن مكان العثور عليه."), O("I think so.", 1, "Check and give exact information.", "تحقق وأعطِ معلومات دقيقة."), O("Not my job.", 0, "Handover is everyone's job.", "التسليم مسؤولية الجميع.")])
    ], { role: ["a day-shift engineer", "a night-shift engineer"], goal: "hand over well status, problems and open permits" }),

    U("drilling-meeting", "PET", "⛏️", ["Drilling morning meeting", "اجتماع الحفر الصباحي"], ["Report drilling progress and problems.", "اعرض تقدّم الحفر والمشاكل."], [
      P("We drilled 250 meters in the last 24 hours.", "حفرنا 250 مترًا في آخر 24 ساعة."), P("We are currently at 3,200 meters.", "نحن حاليًا عند 3200 متر."),
      P("The rate of penetration dropped in the hard formation.", "انخفض معدل الاختراق في التكوين الصلب."), P("We tripped out to change the bit.", "رفعنا السلسلة لتغيير رأس الحفر."),
      P("We lost some mud to the formation.", "فقدنا بعض الطين إلى التكوين."), P("We increased the mud weight to 1.3.", "رفعنا وزن الطين إلى 1.3."),
      P("We had a small kick, but the crew closed the well in time.", "حدثت ركلة صغيرة لكن الطاقم أغلق البئر في الوقت المناسب."), P("The next step is to run the casing.", "الخطوة التالية إنزال أنبوب التغليف."),
      P("What is the plan for the next 24 hours?", "ما الخطة لـ 24 ساعة القادمة؟"), P("We are behind schedule by two days.", "نحن متأخرون عن الجدول يومين.")
    ], { A: M("Drilling manager", "👨‍💼"), B: F("Drilling engineer", "👩‍🔧") }, [
      ["A", "Good morning. What is the situation?", "صباح الخير. ما الوضع؟"], ["B", "We are at 3,200 meters. We drilled 250 meters in the last 24 hours.", "نحن عند 3200 متر. حفرنا 250 مترًا في آخر 24 ساعة."],
      ["A", "Any problems?", "أي مشاكل؟"], ["B", "The rate of penetration dropped in the hard limestone, so we tripped out to change the bit.", "انخفض معدل الاختراق في الحجر الجيري الصلب لذا رفعنا السلسلة لتغيير الرأس."],
      ["A", "And the mud?", "والطين؟"], ["B", "We lost some mud to the formation, so we pumped lost circulation material. The losses have stopped.", "فقدنا بعض الطين إلى التكوين فضخخنا مادة منع الفقد. توقفت الخسائر."],
      ["A", "What is the plan for the next 24 hours?", "ما الخطة لـ 24 ساعة القادمة؟"], ["B", "We will drill to 3,400 meters and then circulate and prepare to run the casing.", "سنحفر حتى 3400 متر ثم ندوّر ونستعد لإنزال أنبوب التغليف."]
    ], [
      S("How is the drilling progress?", "كيف تقدّم الحفر؟", [O("We drilled 250 meters in 24 hours and we are at 3,200 meters. We are on schedule.", 2, "Numbers and status: what a manager needs.", "أرقام وحالة: ما يحتاجه المدير."), O("It's going.", 1, "Give numbers.", "أعطِ أرقامًا."), O("I don't know.", 0, "You must know your own progress.", "يجب أن تعرف تقدّمك.")]),
      S("Why did the rate of penetration drop?", "لماذا انخفض معدل الاختراق؟", [O("We entered a harder formation, so we tripped out to change the bit.", 2, "Gives the cause and the action.", "يذكر السبب والإجراء."), O("The bit is bad.", 1, "Too general. Explain what you found.", "عام جدًا. اشرح ما وجدته."), O("Because of the rig.", 0, "Not clear, not helpful.", "غير واضح وغير مفيد.")]),
      S("We lost some mud. What did you do?", "فقدنا بعض الطين. ماذا فعلتم؟", [O("We pumped lost circulation material and the losses stopped.", 2, "Action and result.", "إجراء ونتيجة."), O("Nothing yet.", 0, "Losses need immediate action.", "الفقد يحتاج إلى إجراء فوري."), O("We'll see.", 1, "Be specific about the plan.", "كن محددًا في الخطة.")])
    ], { role: ["a drilling manager", "a drilling engineer"], goal: "report progress, problems and next steps" }),

    U("service-company", "PET", "🤝", ["Meeting a service company", "الاجتماع مع شركة خدمات"], ["Discuss a job, a quote and a schedule with a service company.", "ناقش عملًا وعرض سعر وجدولًا مع شركة خدمات."], [
      P("We need a fracturing job on three wells.", "نحتاج إلى عمل تكسير على ثلاث آبار."), P("Could you send us a quotation by Friday?", "هل ترسل لنا عرض سعر بحلول الجمعة؟"),
      P("What equipment and crew will you provide?", "ما المعدات والطاقم الذين ستوفرونهم؟"), P("Our fluid has to be stable at 110 degrees Celsius.", "يجب أن يكون مائعنا مستقرًا عند 110 درجات مئوية."),
      P("What is the lead time for the proppant?", "ما مدة تجهيز المادة الداعمة؟"), P("The price must include mobilization and demobilization.", "يجب أن يشمل السعر نقل المعدات وفكّها."),
      P("Can you share the safety record of your crew?", "هل تشاركوننا سجل السلامة لطاقمكم؟"), P("We expect a daily report after each stage.", "نتوقع تقريرًا يوميًا بعد كل مرحلة."),
      P("Let's agree on the schedule.", "لنتفق على الجدول."), P("I'll send you the technical specifications today.", "سأرسل لكم المواصفات الفنية اليوم.")
    ], { A: M("Operator engineer", "👨‍💼"), B: F("Service company", "👩‍💼") }, [
      ["A", "We need a fracturing job on three wells next month.", "نحتاج إلى عمل تكسير على ثلاث آبار الشهر القادم."], ["B", "Understood. What are the reservoir conditions?", "مفهوم. ما ظروف المكمن؟"],
      ["A", "The temperature is 110 degrees Celsius and the depth is 3,000 meters.", "الحرارة 110 درجات مئوية والعمق 3000 متر."], ["B", "We can provide a crew and the equipment. What fluid do you need?", "نستطيع توفير طاقم ومعدات. ما المائع الذي تحتاجونه؟"],
      ["A", "A fluid that is stable at that temperature and leaves little residue.", "مائع مستقر عند هذه الحرارة ويترك بقايا قليلة."], ["B", "We will propose a design. Could I have the core and fluid data?", "سنقترح تصميمًا. هل أحصل على بيانات اللبّ والمائع؟"],
      ["A", "Of course. Please send us a quotation by Friday, including mobilization.", "بالطبع. أرسل لنا عرض سعر بحلول الجمعة شاملًا نقل المعدات."], ["B", "Will do. We will also share our safety record.", "سنفعل. وسنشارككم سجل السلامة أيضًا."]
    ], [
      S("What do you need from us?", "ماذا تحتاجون منا؟", [O("A quotation by Friday and the safety record of your crew.", 2, "Specific and with a deadline.", "محدد وبموعد."), O("Everything.", 0, "Be specific.", "كن محددًا."), O("I'll tell you later.", 1, "Delays the process.", "يؤخر العملية.")]),
      S("Our price includes the equipment only.", "سعرنا يشمل المعدات فقط.", [O("Could you also include mobilization and demobilization, please?", 2, "Polite and specific negotiation.", "تفاوض مهذّب ومحدد."), O("That's too expensive.", 1, "Explain what you want changed.", "اشرح ما تريد تغييره."), O("No way.", 0, "Rude.", "فظّ.")]),
      S("The proppant will arrive in three weeks.", "ستصل المادة الداعمة خلال ثلاثة أسابيع.", [O("That's too late for our schedule. Can you deliver in ten days?", 2, "Clear problem and a proposed solution.", "مشكلة واضحة وحل مقترح."), O("Fine.", 1, "Check against your schedule first.", "قارن بجدولك أولًا."), O("Then we'll cancel everything.", 0, "Too aggressive.", "عدواني جدًا.")])
    ], { role: ["an operator engineer", "a service company representative"], goal: "agree on scope, price and schedule" }),

    U("lab-work", "LAB", "🧪", ["Working in the lab", "العمل في المختبر"], ["Follow and explain a lab procedure and report results.", "اتبع إجراءً مخبريًا واشرحه وقدّم النتائج."], [
      P("First, weigh two grams of polymer on the balance.", "أولًا زِن غرامين من البوليمر على الميزان."), P("Add it slowly to the water while stirring.", "أضفه ببطء إلى الماء مع التحريك."),
      P("Stir for thirty minutes until the polymer is fully hydrated.", "حرّك ثلاثين دقيقة حتى يترطّب البوليمر تمامًا."), P("Adjust the pH to nine using sodium hydroxide.", "اضبط الرقم الهيدروجيني على تسعة بهيدروكسيد الصوديوم."),
      P("Measure the viscosity at twenty-five degrees Celsius.", "قِس اللزوجة عند 25 درجة مئوية."), P("Repeat the test three times.", "كرّر الاختبار ثلاث مرات."),
      P("The sample separated into two phases.", "انفصلت العينة إلى طورين."), P("The results are not reproducible.", "النتائج غير قابلة للتكرار."),
      P("Did you calibrate the instrument?", "هل عايرت الجهاز؟"), P("Please record all the observations in the notebook.", "يرجى تسجيل كل الملاحظات في الدفتر."), P("Clean the equipment and dispose of the waste correctly.", "نظّف المعدات وتخلّص من النفايات بشكل صحيح.")
    ], { A: F("Researcher", "👩‍🔬"), B: M("Technician", "🧑‍🔬") }, [
      ["A", "Today we will prepare a polymer solution. First, weigh two grams of polymer on the balance.", "اليوم سنحضّر محلول بوليمر. أولًا زِن غرامين من البوليمر على الميزان."], ["B", "Okay. Should I add it directly to the water?", "حسنًا. هل أضيفه مباشرة إلى الماء؟"],
      ["A", "Add it slowly while stirring, otherwise it will form lumps.", "أضفه ببطء مع التحريك وإلا تكوّنت كتل."], ["B", "How long should I stir?", "كم أحرّك؟"],
      ["A", "About thirty minutes, until it is fully hydrated. Then adjust the pH to nine.", "نحو ثلاثين دقيقة حتى يترطّب تمامًا. ثم اضبط الرقم الهيدروجيني على تسعة."], ["B", "And then measure the viscosity?", "وبعدها نقيس اللزوجة؟"],
      ["A", "Yes, at twenty-five degrees, and repeat three times. Record everything in the notebook.", "نعم عند 25 درجة وكرّر ثلاث مرات. سجّل كل شيء في الدفتر."], ["B", "Understood. I'll start now.", "مفهوم. سأبدأ الآن."]
    ], [
      S("Did you calibrate the pH meter today?", "هل عايرت مقياس الحموضة اليوم؟", [O("Yes, with buffers at pH 4, 7 and 10. The slope was good.", 2, "Specific evidence of calibration.", "دليل محدد على المعايرة."), O("I think so.", 1, "Verify before measuring.", "تحقق قبل القياس."), O("Calibration is not important.", 0, "Wrong. Measurements depend on it.", "خطأ؛ القياسات تعتمد عليها.")]),
      S("Why are the results different from yesterday?", "لماذا تختلف النتائج عن أمس؟", [O("The temperature was different. I'll repeat the test at a controlled temperature.", 2, "Gives a possible cause and a plan.", "يذكر سببًا محتملًا وخطة."), O("I don't know, and I won't check.", 0, "Unprofessional.", "غير مهني."), O("The instrument is bad.", 1, "Check before blaming the instrument.", "تحقق قبل أن تلوم الجهاز.")]),
      S("The sample separated into two layers.", "انفصلت العينة إلى طبقتين.", [O("I'll note the time and temperature, take a photo and check the composition.", 2, "Documents the observation and investigates.", "يوثّق الملاحظة ويتقصّى."), O("Throw it away.", 0, "You lose important data.", "تفقد بيانات مهمة."), O("It's fine.", 1, "Phase separation is a result.", "انفصال الأطوار نتيجة.")])
    ], { role: ["a lab supervisor", "a new technician"], goal: "explain and confirm a lab procedure" }),

    U("incident-report", "PET", "🚨", ["Reporting an incident or a problem", "الإبلاغ عن حادث أو مشكلة"], ["Describe what happened, when, and what action you took.", "صف ما حدث ومتى وما الإجراء الذي اتخذته."], [
      P("I would like to report an incident.", "أودّ الإبلاغ عن حادثة."), P("It happened at 10 a.m. near the tank farm.", "حدثت الساعة 10 صباحًا قرب منطقة الخزانات."),
      P("A hose came loose and some oil spilled on the ground.", "انفصل خرطوم وانسكب بعض النفط على الأرض."), P("Nobody was injured.", "لم يُصَب أحد."),
      P("We stopped the pump immediately.", "أوقفنا المضخة فورًا."), P("The area was isolated and cleaned.", "عُزلت المنطقة ونُظّفت."),
      P("We think the cause was a worn connection.", "نعتقد أن السبب وصلة متآكلة."), P("We recommend replacing all similar hoses.", "نوصي باستبدال كل الخراطيم المماثلة."),
      P("A full investigation will be completed within a week.", "سيكتمل التحقيق الكامل خلال أسبوع."), P("I will send you the written report today.", "سأرسل لك التقرير المكتوب اليوم.")
    ], { A: F("HSE officer", "👩‍💼"), B: M("Operator", "👷") }, [
      ["B", "I would like to report an incident that happened this morning.", "أودّ الإبلاغ عن حادثة وقعت هذا الصباح."], ["A", "Please tell me exactly what happened.", "من فضلك أخبرني بالضبط ما حدث."],
      ["B", "At about ten, a hose came loose near the tank farm and some oil spilled on the ground.", "في الساعة العاشرة تقريبًا انفصل خرطوم قرب منطقة الخزانات وانسكب نفط على الأرض."], ["A", "Was anyone injured?", "هل أصيب أحد؟"],
      ["B", "No. We stopped the pump immediately and isolated the area.", "لا. أوقفنا المضخة فورًا وعزلنا المنطقة."], ["A", "What was the cause?", "ما السبب؟"],
      ["B", "We think it was a worn connection. We recommend replacing similar hoses.", "نعتقد أنها وصلة متآكلة. نوصي باستبدال الخراطيم المماثلة."], ["A", "Thank you. Please send me the written report today.", "شكرًا. أرسل لي التقرير المكتوب اليوم."]
    ], [
      S("What happened?", "ماذا حدث؟", [O("At ten a.m., a hose came loose and some oil spilled. Nobody was hurt and we stopped the pump immediately.", 2, "Clear order: when, what, injuries, action.", "ترتيب واضح: متى وماذا وإصابات وإجراء."), O("Something went wrong.", 1, "Give facts.", "اذكر الحقائق."), O("It wasn't my fault.", 0, "Report facts, not blame.", "أبلغ بالحقائق لا باللوم.")]),
      S("Was the area made safe?", "هل أُمّنت المنطقة؟", [O("Yes, we isolated it and the spill was cleaned up under supervision.", 2, "Confirms the safety actions.", "يؤكد إجراءات السلامة."), O("Probably.", 1, "Confirm before reporting.", "تأكد قبل الإبلاغ."), O("No one cared.", 0, "Unprofessional.", "غير مهني.")]),
      S("What do you recommend?", "ماذا توصي؟", [O("Replace all similar hoses and add a connection check to the daily routine.", 2, "Practical prevention steps.", "خطوات وقاية عملية."), O("Do nothing.", 0, "Does not prevent a repeat.", "لا يمنع التكرار."), O("Let someone else decide.", 1, "Give your professional view.", "قدّم رأيك المهني.")])
    ], { role: ["an HSE officer", "an operator reporting an incident"], goal: "report what happened and recommend actions" }),

    U("plant-operations", "CHEM", "🏭", ["Plant operations and process talk", "العمل في المصنع وحديث العمليات"], ["Describe process conditions and abnormal situations in a plant.", "صف ظروف العملية والحالات غير الطبيعية في المصنع."], [
      P("The reactor temperature is 20 degrees above the set point.", "حرارة المفاعل أعلى من القيمة المضبوطة بـ 20 درجة."), P("The column pressure is rising slowly.", "ضغط البرج يرتفع ببطء."),
      P("Reduce the feed rate by ten percent.", "خفّض معدل التغذية بنسبة عشرة بالمئة."), P("The conversion is lower than expected.", "نسبة التحويل أقل من المتوقع."),
      P("We suspect the catalyst is deactivating.", "نشتبه في خمول المحفّز."), P("The heat exchanger is fouled.", "المبادل الحراري متّسخ بالترسّبات."),
      P("Open the bypass and isolate the pump.", "افتح خط الالتفاف واعزل المضخة."), P("The control valve is stuck in the open position.", "صمام التحكم عالق في وضع الفتح."),
      P("We need to shut the unit down for maintenance.", "نحتاج إلى إيقاف الوحدة للصيانة."), P("What are the current operating conditions?", "ما ظروف التشغيل الحالية؟")
    ], { A: M("Process engineer", "👨‍🔧"), B: F("Operator", "👩‍🏭") }, [
      ["A", "What are the current operating conditions of the reactor?", "ما ظروف التشغيل الحالية للمفاعل؟"], ["B", "The temperature is 20 degrees above the set point and the pressure is stable.", "الحرارة أعلى من القيمة المضبوطة بـ 20 درجة والضغط مستقر."],
      ["A", "Is the conversion normal?", "هل نسبة التحويل طبيعية؟"], ["B", "No, it is lower than expected. We suspect the catalyst is deactivating.", "لا، أقل من المتوقع. نشتبه في خمول المحفّز."],
      ["A", "Reduce the feed rate by ten percent and watch the temperature.", "خفّض معدل التغذية عشرة بالمئة وراقب الحرارة."], ["B", "Understood. The heat exchanger also seems fouled.", "مفهوم. المبادل الحراري يبدو متّسخًا بالترسّبات أيضًا."],
      ["A", "Then we will plan a shutdown for cleaning. Please prepare the checklist.", "إذن سنخطط لإيقاف للتنظيف. جهّز قائمة الفحص."]
    ], [
      S("The reactor temperature is rising. What should we do?", "حرارة المفاعل ترتفع. ماذا نفعل؟", [O("Reduce the feed rate, check the cooling, and inform the supervisor.", 2, "Safe, systematic and communicates.", "آمن ومنهجي ويبلّغ."), O("Ignore it. It will go down.", 0, "Dangerous.", "خطِر."), O("Increase the feed.", 0, "Makes it worse.", "يزيد الأمر سوءًا.")]),
      S("Why is the conversion low?", "لماذا نسبة التحويل منخفضة؟", [O("It could be catalyst deactivation or low temperature. I'll check the data and the samples.", 2, "Gives hypotheses and a plan to verify.", "يضع فرضيات وخطة تحقق."), O("I don't know.", 1, "Offer possible causes.", "اعرض أسبابًا محتملة."), O("The weather.", 0, "Not helpful.", "غير مفيد.")]),
      S("The pump has failed. What now?", "تعطّلت المضخة. ماذا الآن؟", [O("Switch to the standby pump, isolate the failed one and call maintenance.", 2, "Correct operating sequence.", "تسلسل تشغيلي صحيح."), O("Wait and see.", 0, "Risk of process upset.", "خطر اضطراب العملية."), O("Turn everything off.", 1, "Too drastic if a standby exists.", "مبالغ فيه إذا وُجدت مضخة احتياطية.")])
    ], { role: ["a process engineer", "an operator reporting abnormal conditions"], goal: "describe plant conditions and agree on actions" })
  ];
  E.data.petro = { units };
})();
