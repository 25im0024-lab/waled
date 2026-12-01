/* Listening dialogues (technical and academic) and dictation sentences per section. D(id, section, icon, [title], speakers, lines, questions). */
(function () {
  "use strict";
  const E = window.EL;
  const mc = (q, opts, a, ar) => ({ t: "mc", q, opts, a, ar });
  const tf = (q, a, ar) => ({ t: "tf", q, a, ar });
  const fill = (q, a, ar) => ({ t: "fill", q, a: Array.isArray(a) ? a : [a], ar });
  const D = (id, level, icon, title, speakers, lines, qs) => ({ id, level, icon, title, speakers, lines, qs });
  const F = (name, av) => ({ g: "f", name, av }), M = (name, av) => ({ g: "m", name, av });
  E.data.listening.dialogues.push(
    D("frac-design", "FRAC", "💥", ["Planning a fracturing job", "التخطيط لعمل تكسير"], { A: M("Engineer", "👨‍🔧"), B: F("Service company", "👩‍💼") }, [
      ["A", "We plan to fracture a horizontal well with twenty stages.", "نخطط لتكسير بئر أفقية بعشرين مرحلة."], ["B", "What is the reservoir temperature?", "ما حرارة المكمن؟"],
      ["A", "It is about one hundred and ten degrees Celsius.", "نحو مئة وعشر درجات مئوية."], ["B", "Then we need a gel that stays stable at that temperature. Do you prefer a low-residue fluid?", "إذن نحتاج هلامًا يبقى مستقرًا عند هذه الحرارة. هل تفضلون مائعًا قليل البقايا؟"],
      ["A", "Yes, residue is a concern because it can reduce the conductivity of the fracture.", "نعم البقايا مصدر قلق لأنها قد تقلّل توصيلية الشق."], ["B", "Understood. We will propose a design and send the pumping schedule by Thursday.", "مفهوم. سنقترح تصميمًا ونرسل جدول الضخ بحلول الخميس."]
    ], [mc("How many stages are planned?", ["Ten", "Twenty", "Thirty"], "Twenty", "كم مرحلة مخططة؟"), mc("What is the reservoir temperature?", ["About 110 degrees Celsius", "About 70 degrees Celsius", "About 150 degrees Celsius"], "About 110 degrees Celsius", "ما حرارة المكمن؟"), tf("The engineer is worried about residue.", true, "المهندس قلق من البقايا."), fill("The service company will send the pumping ____ by Thursday.", ["schedule"], "سترسل الشركة جدول … بحلول الخميس.")]),

    D("rheology-lab", "LAB", "🌀", ["In the rheology lab", "في مختبر الريولوجيا"], { A: F("Researcher", "👩‍🔬"), B: M("Technician", "🧑‍🔬") }, [
      ["A", "Did you calibrate the rheometer this morning?", "هل عايرت الريوميتر هذا الصباح؟"], ["B", "Yes, with a standard oil. The error was less than two percent.", "نعم بزيت معياري. كان الخطأ أقل من اثنين بالمئة."],
      ["A", "Good. Please run a flow curve from one to one thousand per second at twenty-five degrees.", "جيد. من فضلك شغّل منحنى جريان من واحد إلى ألف في الثانية عند 25 درجة."], ["B", "Should I use the cone and plate?", "هل أستخدم المخروط والصفيحة؟"],
      ["A", "Yes. And after that, do an amplitude sweep to find the linear region.", "نعم. وبعد ذلك أجرِ مسح سعة لإيجاد المنطقة الخطية."], ["B", "Okay. I'll repeat each test three times and record the results.", "حسنًا. سأكرر كل اختبار ثلاث مرات وأسجل النتائج."]
    ], [mc("What did the technician use to calibrate?", ["A standard oil", "Water", "A polymer gel"], "A standard oil", "بماذا عاير الفني؟"), mc("Which geometry will be used?", ["Cone and plate", "Two cylinders", "A needle"], "Cone and plate", "أي شكل هندسي سيُستخدم؟"), tf("The technician will test each sample once.", false, "سيختبر الفني كل عيّنة مرة واحدة."), fill("They will do an amplitude ____ to find the linear region.", ["sweep"], "سيجريان مسح … لإيجاد المنطقة الخطية.")]),

    D("rig-safety", "PET", "⛑️", ["Rig floor safety", "السلامة على أرضية الحفر"], { A: M("Safety officer", "🦺"), B: M("New worker", "👷") }, [
      ["A", "Welcome to the rig. First, wear your hard hat and safety glasses at all times on the rig floor.", "أهلًا بك في الجهاز. أولًا ارتدِ الخوذة ونظارات السلامة في كل الأوقات على أرضية الحفر."], ["B", "Understood. What should I do if I hear the alarm?", "مفهوم. ماذا أفعل إذا سمعت الإنذار؟"],
      ["A", "Stop work immediately and go to the muster point at the main gate.", "أوقف العمل فورًا واذهب إلى نقطة التجمّع عند البوابة الرئيسية."], ["B", "And if I see something unsafe?", "وإذا رأيت شيئًا غير آمن؟"],
      ["A", "You have the right to stop the job. Then report it to your supervisor.", "لديك الحق في إيقاف العمل. ثم أبلغ مشرفك."], ["B", "Thank you. That is very clear.", "شكرًا. هذا واضح جدًا."]
    ], [mc("Where is the muster point?", ["At the main gate", "On the rig floor", "In the lab"], "At the main gate", "أين نقطة التجمّع؟"), tf("The new worker may stop an unsafe job.", true, "يحق للعامل الجديد إيقاف عمل غير آمن."), mc("What must be worn on the rig floor?", ["Hard hat and safety glasses", "A suit and a tie", "Sandals"], "Hard hat and safety glasses", "ماذا يجب ارتداؤه على أرضية الحفر؟"), fill("After stopping the job, report it to the ____.", ["supervisor"], "بعد إيقاف العمل أبلغ ….")]),

    D("supervisor-meeting", "ACAD", "👩‍🏫", ["Meeting with a supervisor", "اجتماع مع المشرف"], { A: F("Professor", "👩‍🏫"), B: M("Student", "👨‍🎓") }, [
      ["A", "Thanks for the draft. The introduction is clear, but the research gap is not strong enough.", "شكرًا على المسودة. المقدمة واضحة لكن الفجوة البحثية ليست قوية بما يكفي."], ["B", "Do you think I should add more references?", "هل تظن أنه ينبغي أن أضيف مراجع أكثر؟"],
      ["A", "Yes, especially recent papers from the last five years. Also, please describe the method in more detail.", "نعم خاصة أوراقًا حديثة من آخر خمس سنوات. وصِف الطريقة بتفصيل أكبر أيضًا."], ["B", "Okay. When would you like the revised version?", "حسنًا. متى تريدين النسخة المعدّلة؟"],
      ["A", "By next Sunday. And send me the results table before that.", "بحلول الأحد القادم. وأرسل لي جدول النتائج قبل ذلك."], ["B", "I will send it on Thursday.", "سأرسله يوم الخميس."]
    ], [mc("What is the problem with the introduction?", ["The research gap is not strong enough", "It is too long", "It has no title"], "The research gap is not strong enough", "ما مشكلة المقدمة؟"), tf("The professor wants more recent references.", true, "تريد البروفيسورة مراجع أحدث."), mc("When is the revised version due?", ["Next Sunday", "Tomorrow", "In a month"], "Next Sunday", "متى موعد النسخة المعدّلة؟"), fill("The student will send the results table on ____.", ["Thursday"], "سيرسل الطالب جدول النتائج يوم ….")]),

    D("refinery-tour", "CHEM", "🏭", ["A refinery tour", "جولة في مصفاة"], { A: M("Guide", "🧑‍🏭"), B: F("Visitor", "👩‍🎓") }, [
      ["A", "This tall tower is the crude distillation column. It separates the crude oil by boiling point.", "هذا البرج الطويل هو برج تقطير النفط الخام. يفصل النفط الخام حسب نقطة الغليان."], ["B", "Where do the light products go?", "أين تذهب المنتجات الخفيفة؟"],
      ["A", "They rise to the top. Heavy products leave from the bottom.", "ترتفع إلى الأعلى. وتخرج الثقيلة من الأسفل."], ["B", "And what is that unit over there?", "وما تلك الوحدة هناك؟"],
      ["A", "That is the catalytic cracker. It breaks heavy molecules into gasoline and diesel.", "تلك وحدة التكسير الحفزي. تكسر الجزيئات الثقيلة إلى غازولين وديزل."], ["B", "Is it safe to take photos here?", "هل التصوير هنا آمن؟"], ["A", "No, cameras are not allowed in the process area.", "لا، الكاميرات غير مسموحة في منطقة العمليات."]
    ], [mc("What does the distillation column separate?", ["Crude oil by boiling point", "Water from sand", "Plastic from metal"], "Crude oil by boiling point", "ماذا يفصل برج التقطير؟"), tf("Heavy products leave from the top.", false, "تخرج المنتجات الثقيلة من الأعلى."), mc("What does the catalytic cracker produce?", ["Gasoline and diesel", "Salt", "Steam only"], "Gasoline and diesel", "ماذا تنتج وحدة التكسير الحفزي؟"), tf("Photos are allowed in the process area.", false, "التصوير مسموح في منطقة العمليات.")]),

    D("conference-hallway", "ACAD", "☕", ["Talking to a researcher at a conference", "الحديث مع باحث في مؤتمر"], { A: F("Dr. Lina", "👩‍🔬"), B: M("Student", "👨‍🎓") }, [
      ["B", "Excuse me, Dr. Lina. I really enjoyed your talk about microemulsions.", "عفوًا دكتورة لينا. استمتعت كثيرًا بعرضك عن المستحلبات الدقيقة."], ["A", "Thank you! Are you working on something similar?", "شكرًا! هل تعمل على شيء مشابه؟"],
      ["B", "I'm studying fracturing fluids for my master's thesis. I have a question about your phase diagrams.", "أدرس موائع التكسير في رسالة الماجستير. لدي سؤال عن مخططات الأطوار لديك."], ["A", "Sure. What would you like to know?", "بالطبع. ماذا تريد أن تعرف؟"],
      ["B", "How did you determine the boundaries between the phases?", "كيف حددتِ الحدود بين الأطوار؟"], ["A", "We used visual observation and titration, then confirmed with light scattering. I can send you the paper.", "استخدمنا الملاحظة البصرية والمعايرة ثم أكدنا بتشتّت الضوء. يمكنني إرسال الورقة لك."],
      ["B", "That would be great. Here is my email address.", "سيكون ذلك رائعًا. هذا عنواني البريدي."]
    ], [mc("What did the student like?", ["The talk about microemulsions", "The coffee", "The venue"], "The talk about microemulsions", "ما الذي أعجب الطالب؟"), mc("How did the researcher confirm the phase boundaries?", ["With light scattering", "By guessing", "With a thermometer"], "With light scattering", "كيف أكدت الباحثة حدود الأطوار؟"), tf("Dr. Lina will send the paper.", true, "ستُرسل الدكتورة لينا الورقة."), fill("The student is studying fracturing ____ for a master's thesis.", ["fluids"], "يدرس الطالب … التكسير في رسالة ماجستير.")])
  );
  E.data.listening.dictation = {
    PET: ["The well is producing two thousand barrels per day.", "Stop work and go to the muster point.", "We trip out of the hole to change the bit.", "The water cut has increased to thirty-five percent.", "Close the valve before opening the line.", "The pressure test was completed successfully."],
    FRAC: ["The proppant holds the fracture open.", "Viscosity decreases as the shear rate increases.", "A breaker reduces the viscosity of the gel.", "The gel shows both viscous and elastic behavior.", "Polymer residue can reduce fracture conductivity.", "A surfactant lowers the interfacial tension."],
    CHEM: ["Naphtha is the main feedstock for the cracker.", "Ethylene is the building block of polyethylene.", "The catalyst speeds up the reaction.", "The heavy residue goes to the cracking unit.", "Reduce the feed rate by ten percent.", "The heat exchanger is fouled."],
    LAB: ["Weigh two grams of polymer on the balance.", "Calibrate the pH meter before each measurement.", "Repeat each test three times.", "Work with solvents inside the fume hood.", "Rinse the electrode with distilled water.", "Record all the observations in the notebook."],
    ACAD: ["The results indicate a clear trend.", "Further research is needed in this area.", "The data are consistent with previous studies.", "We would like to thank the reviewers.", "The aim of this study is to evaluate the stability of the gel.", "Could you clarify how you measured the viscosity?"]
  };
})();
