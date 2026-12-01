/* Academic English units for researchers: supervisor, conferences, presentations, reviewers, thesis defense.
   Same shape as petro.js. Simulation option: [text, quality (2 best, 1 weak, 0 inappropriate), why-en, why-ar]. */
(function () {
  "use strict";
  const E = window.EL;
  const F = (name, av) => ({ g: "f", name, av }), M = (name, av) => ({ g: "m", name, av });
  const P = (en, ar, tip) => [en, ar, tip || ""];
  const U = (id, level, icon, title, desc, phrases, speakers, lines, sim, ai, email) => ({ id, level, icon, title, desc, phrases, dialogue: { id: "acad-" + id, title, speakers, lines }, sim, ai, ...(email ? { email } : {}) });
  const S = (say, sayAr, opts) => ({ say: [say, sayAr], opts });
  const O = (t, q, why, whyAr) => [t, q, why, whyAr];

  const units = [
    U("supervisor-email", "ACAD", "✉️", ["Emailing your supervisor", "مراسلة المشرف"], ["Write clear, polite emails to a supervisor or professor.", "اكتب رسائل واضحة ومهذبة إلى المشرف أو الأستاذ."], [
      P("Dear Professor Smith,", "عزيزي البروفيسور سميث،", "Use Dear + title + last name. Use Dr. or Professor."), P("I hope you are well.", "آمل أن تكون بخير."),
      P("I am writing to update you on my progress.", "أكتب لأطلعك على تقدّمي."), P("I have completed the first set of experiments.", "أنهيت المجموعة الأولى من التجارب."),
      P("The results are attached to this email.", "النتائج مرفقة بهذه الرسالة."), P("I would appreciate your feedback on the draft.", "سأكون ممتنًا لملاحظاتك على المسودة."),
      P("Would it be possible to meet this week?", "هل من الممكن أن نلتقي هذا الأسبوع؟"), P("I am available on Tuesday or Wednesday.", "أنا متاح يوم الثلاثاء أو الأربعاء."),
      P("I apologize for the delay in replying.", "أعتذر عن التأخر في الرد."), P("Thank you for your time and guidance.", "شكرًا لوقتك وتوجيهك."), P("Kind regards,", "مع خالص التحية،")
    ], { A: M("Supervisor", "👨‍🏫"), B: F("Student", "👩‍🎓") }, [
      ["B", "Good morning, Professor. I sent you an email about the first experiments.", "صباح الخير يا بروفيسور. أرسلت لك رسالة عن التجارب الأولى."], ["A", "Yes, I read it. The results look interesting. Why is the viscosity so low at high temperature?", "نعم قرأتها. النتائج مثيرة. لماذا اللزوجة منخفضة هكذا عند الحرارة العالية؟"],
      ["B", "I think the polymer degrades above 90 degrees, but I need more tests to confirm.", "أعتقد أن البوليمر يتحلل فوق 90 درجة لكنني أحتاج إلى اختبارات أكثر للتأكد."], ["A", "Good. Add a control sample and repeat each test three times.", "جيد. أضف عيّنة ضابطة وكرّر كل اختبار ثلاث مرات."],
      ["B", "Of course. When would you like to see the next draft?", "بالتأكيد. متى تودّ رؤية المسودة التالية؟"], ["A", "Send it by the end of next week, please.", "أرسلها بنهاية الأسبوع القادم من فضلك."]
    ], [
      S("Why did you not reply to my email?", "لماذا لم تردّ على رسالتي؟", [O("I apologize for the delay. I was running experiments, and I will send my reply today.", 2, "Polite apology, reason, and a clear action.", "اعتذار مهذب وسبب وإجراء واضح."), O("I was busy.", 1, "Add an apology and a plan.", "أضف اعتذارًا وخطة."), O("I didn't think it was important.", 0, "Disrespectful to your supervisor.", "عدم احترام للمشرف.")]),
      S("Can you meet me tomorrow at ten?", "هل تستطيع مقابلتي غدًا في العاشرة؟", [O("Yes, of course. I'll bring my results and the draft.", 2, "Positive and prepared.", "إيجابي ومستعد."), O("I don't know.", 1, "Check your schedule and answer clearly.", "تحقق من جدولك وأجب بوضوح."), O("No.", 0, "Offer an alternative time.", "اقترح وقتًا بديلًا.")]),
      S("I have some comments on your draft.", "لدي بعض الملاحظات على مسودتك.", [O("Thank you. I'll review them carefully and send a revised version by Friday.", 2, "Grateful and gives a deadline.", "ممتن ويحدد موعدًا."), O("Okay.", 1, "Acknowledge and commit to a timeline.", "أقرّ والتزم بجدول."), O("I disagree with all of them.", 0, "Discuss specific points politely instead.", "ناقش النقاط المحددة بأدب بدلًا من ذلك.")])
    ], { role: ["a professor", "a master's student writing an update"], goal: "update your supervisor and agree the next steps" },
      { subject: "Progress update and meeting request", body: [["Dear Professor Smith,", "عزيزي البروفيسور سميث،"], ["I hope you are well.", "آمل أن تكون بخير."], ["I am writing to update you on my progress. I have completed the first set of rheology experiments, and the results are attached.", "أكتب لأطلعك على تقدّمي. أنهيت المجموعة الأولى من تجارب الريولوجيا والنتائج مرفقة."], ["The main finding is that the viscosity decreases sharply above 90 degrees Celsius.", "النتيجة الرئيسة أن اللزوجة تنخفض بحدة فوق 90 درجة مئوية."], ["Would it be possible to meet this week to discuss the next steps? I am available on Tuesday or Wednesday.", "هل من الممكن أن نلتقي هذا الأسبوع لنناقش الخطوات التالية؟ أنا متاح الثلاثاء أو الأربعاء."], ["Thank you for your time and guidance.", "شكرًا لوقتك وتوجيهك."], ["Kind regards,", "مع خالص التحية،"], ["Ahmad", "أحمد"]] }),

    U("research-update", "ACAD", "📈", ["Research progress meeting", "اجتماع تقدّم البحث"], ["Explain what you did, what you found and what is next.", "اشرح ما فعلته وما وجدته وما التالي."], [
      P("Let me give you a brief update on my work.", "اسمح لي أن أقدّم لك لمحة موجزة عن عملي."), P("The aim of this stage was to evaluate the stability of the gel.", "كان هدف هذه المرحلة تقييم ثبات الهلام."),
      P("I tested three concentrations at four temperatures.", "اختبرت ثلاثة تراكيز عند أربع درجات حرارة."), P("The results show that viscosity increases with concentration.", "تُظهر النتائج أن اللزوجة تزداد مع التركيز."),
      P("However, there is some variation between replicates.", "لكن هناك بعض التباين بين المكررات."), P("I think this may be due to the mixing time.", "أعتقد أن السبب قد يكون زمن الخلط."),
      P("One limitation is the small number of samples.", "أحد القيود قلة عدد العينات."), P("My next step is to repeat the tests with a longer hydration time.", "خطوتي التالية إعادة الاختبارات بزمن ترطيب أطول."),
      P("Do you have any suggestions?", "هل لديك أي اقتراحات؟"), P("That's a good point. I hadn't considered that.", "هذه نقطة جيدة. لم أفكر فيها.")
    ], { A: F("Supervisor", "👩‍🏫"), B: M("Student", "👨‍🎓") }, [
      ["A", "Please give me a brief update on your work.", "من فضلك أعطني لمحة موجزة عن عملك."], ["B", "I tested three polymer concentrations at four temperatures to evaluate the stability of the gel.", "اختبرت ثلاثة تراكيز من البوليمر عند أربع درجات حرارة لتقييم ثبات الهلام."],
      ["A", "And what did you find?", "وماذا وجدت؟"], ["B", "Viscosity increases with concentration and decreases with temperature, as expected. However, there is some variation between replicates.", "تزداد اللزوجة مع التركيز وتنخفض مع الحرارة كما هو متوقع. لكن هناك تباين بين المكررات."],
      ["A", "What do you think causes the variation?", "ما الذي تظنه سبب التباين؟"], ["B", "It may be due to the hydration time. I plan to repeat the tests with a longer mixing time.", "قد يكون بسبب زمن الترطيب. أخطط لإعادة الاختبارات بزمن خلط أطول."],
      ["A", "Good. Also check the pH, because it affects hydration.", "جيد. افحص الرقم الهيدروجيني أيضًا لأنه يؤثر في الترطيب."], ["B", "That's a good point. I hadn't considered that.", "هذه نقطة جيدة. لم أفكر فيها."]
    ], [
      S("What was the aim of this experiment?", "ما هدف هذه التجربة؟", [O("The aim was to evaluate how temperature affects the stability of the gel.", 2, "Clear, specific and uses academic style.", "واضح ومحدد وبأسلوب أكاديمي."), O("To see what happens.", 1, "Too vague.", "عام جدًا."), O("My supervisor asked me to.", 0, "Not a scientific aim.", "ليس هدفًا علميًا.")]),
      S("Your results are not consistent.", "نتائجك غير متسقة.", [O("You're right. I think it may be due to the mixing time, so I will repeat the tests and control it.", 2, "Accepts the point, gives a hypothesis and a plan.", "يقبل الملاحظة ويضع فرضية وخطة."), O("The data are perfect.", 0, "Not credible.", "غير مقنع."), O("It's not a problem.", 1, "Show you understand the issue.", "أظهر أنك فهمت المشكلة.")]),
      S("What will you do next?", "ماذا ستفعل بعد ذلك؟", [O("First, I'll repeat the tests with a longer hydration time. Then I'll compare the rheology at all temperatures.", 2, "Clear sequence of steps.", "تسلسل واضح للخطوات."), O("Maybe more tests.", 1, "Be specific.", "كن محددًا."), O("Nothing.", 0, "A researcher always has a next step.", "للباحث دائمًا خطوة تالية.")])
    ], { role: ["a supervisor", "a master's student presenting progress"], goal: "explain aims, results, limitations and next steps" }),

    U("conference-qa", "ACAD", "🎤", ["Questions at a conference", "الأسئلة في المؤتمرات"], ["Ask and answer questions politely after a talk.", "اسأل وأجب بأدب بعد العرض."], [
      P("Thank you for an interesting talk.", "شكرًا على عرض مثير للاهتمام."), P("I have a question about your methodology.", "لدي سؤال عن منهجيتك."),
      P("Could you clarify how you measured the viscosity?", "هل توضّح كيف قِست اللزوجة؟"), P("Did you consider the effect of salinity?", "هل أخذت تأثير الملوحة في الحساب؟"),
      P("How would this work under field conditions?", "كيف سيعمل هذا في الظروف الحقلية؟"), P("That's a good question.", "هذا سؤال جيد."),
      P("To answer your question, we did not test that, but we plan to.", "للإجابة عن سؤالك لم نختبر ذلك لكننا نخطط له."), P("I'm afraid I don't have the data with me, but I can send it to you.", "للأسف ليست معي البيانات لكن يمكنني إرسالها لك."),
      P("Could you repeat the question, please?", "هل تعيد السؤال من فضلك؟"), P("Let's discuss this after the session.", "لنناقش ذلك بعد الجلسة.")
    ], { A: M("Chair", "🧑‍💼"), B: F("Speaker", "👩‍🔬") }, [
      ["A", "Thank you for the presentation. Are there any questions?", "شكرًا على العرض. هل من أسئلة؟"], ["B", "Yes. Thank you for an interesting talk. Could you clarify how you measured the viscosity?", "نعم. شكرًا على عرض مثير. هل توضّح كيف قِست اللزوجة؟"],
      ["A", "Good question. We used a rotational rheometer with a cone and plate at twenty-five degrees.", "سؤال جيد. استخدمنا ريوميترًا دوّارًا بمخروط وصفيحة عند 25 درجة."], ["B", "And did you consider the effect of salinity?", "وهل أخذتم تأثير الملوحة في الحساب؟"],
      ["A", "Not yet, but it is part of our next study.", "ليس بعد لكنه جزء من دراستنا التالية."], ["B", "Thank you. That would be very useful for field applications.", "شكرًا. سيكون ذلك مفيدًا جدًا للتطبيقات الحقلية."]
    ], [
      S("Could you explain how you measured the particle size?", "هل توضّح كيف قِست حجم الجسيمات؟", [O("Of course. We used dynamic light scattering at twenty-five degrees. I can show the details on the next slide.", 2, "Direct, polite and offers more.", "مباشر ومهذب ويعرض المزيد."), O("It's in the paper.", 1, "Answer briefly and politely first.", "أجب باختصار وبأدب أولًا."), O("That's a stupid question.", 0, "Never be rude.", "لا تكن فظًّا أبدًا.")]),
      S("Did you test this in a real field?", "هل اختبرتم هذا في حقل حقيقي؟", [O("Not yet. So far, the results are from laboratory tests, and field trials are planned.", 2, "Honest about the limitation.", "صادق بشأن القيد."), O("Yes, many times.", 0, "Do not claim what you did not do.", "لا تدّعِ ما لم تفعله."), O("I don't want to answer.", 0, "Unprofessional.", "غير مهني.")]),
      S("I'm not sure I understand your conclusion.", "لست متأكدًا أنني فهمت استنتاجك.", [O("Let me explain it differently. In short, the gel remained stable up to 100 degrees.", 2, "Rephrases clearly and briefly.", "يعيد الصياغة بوضوح وإيجاز."), O("Read the paper.", 0, "Rude.", "فظّ."), O("Never mind.", 1, "Try to clarify.", "حاول التوضيح.")])
    ], { role: ["a conference chair", "a researcher answering questions"], goal: "answer politely and admit limitations honestly" }),

    U("present-results", "ACAD", "📊", ["Presenting your results", "عرض النتائج"], ["Present data, figures and conclusions clearly.", "اعرض البيانات والأشكال والاستنتاجات بوضوح."], [
      P("Good morning, everyone. Thank you for coming.", "صباح الخير للجميع. شكرًا لحضوركم."), P("Today I will present the results of my study on gel stability.", "سأعرض اليوم نتائج دراستي عن ثبات الهلام."),
      P("My presentation has three parts: methods, results and conclusions.", "عرضي من ثلاثة أجزاء: الطرق والنتائج والاستنتاجات."), P("As you can see in this figure, viscosity decreases with temperature.", "كما ترون في هذا الشكل تنخفض اللزوجة مع الحرارة."),
      P("The x-axis shows the shear rate, and the y-axis shows the viscosity.", "المحور السيني يبيّن معدل القص والمحور الصادي يبيّن اللزوجة."), P("This result is consistent with previous studies.", "هذه النتيجة متسقة مع دراسات سابقة."),
      P("There is a significant difference between the two samples.", "يوجد فرق ذو دلالة بين العينتين."), P("To sum up, the new gel is stable and leaves less residue.", "خلاصة القول إن الهلام الجديد مستقر ويترك بقايا أقل."),
      P("Thank you for your attention.", "شكرًا لانتباهكم."), P("I would be happy to take any questions.", "يسعدني الإجابة عن أي أسئلة.")
    ], { A: F("Presenter", "👩‍🏫"), B: M("Audience", "🧑‍🎓") }, [
      ["A", "Good morning, everyone. Today I will present the results of my study on gel stability.", "صباح الخير للجميع. سأعرض اليوم نتائج دراستي عن ثبات الهلام."], ["A", "My presentation has three parts: methods, results and conclusions.", "عرضي من ثلاثة أجزاء: الطرق والنتائج والاستنتاجات."],
      ["A", "As you can see in this figure, the viscosity decreases as the shear rate increases, which is typical of shear thinning behavior.", "كما ترون في هذا الشكل تنخفض اللزوجة مع زيادة معدل القص وهذا نموذجي لسلوك الترقّق بالقص."], ["A", "There is a significant difference between the two samples at high temperature.", "يوجد فرق ذو دلالة بين العينتين عند الحرارة العالية."],
      ["A", "To sum up, the new gel is stable and leaves less residue. Thank you for your attention.", "خلاصة القول إن الهلام الجديد مستقر ويترك بقايا أقل. شكرًا لانتباهكم."], ["B", "Thank you. Could you go back to the figure with the two curves?", "شكرًا. هل تعودين إلى الشكل ذي المنحنيين؟"]
    ], [
      S("How would you open your presentation?", "كيف تفتتح عرضك؟", [O("Good morning, everyone. Today I will present the results of my study on gel stability.", 2, "Greets, states the topic clearly.", "تحية وموضوع واضح."), O("So… um… I'm going to talk about stuff.", 1, "Be clear and confident.", "كن واضحًا وواثقًا."), O("Don't look at me.", 0, "Unprofessional.", "غير مهني.")]),
      S("How do you describe a decreasing curve in a figure?", "كيف تصف منحنى متناقصًا في شكل؟", [O("As you can see, the viscosity decreases sharply at low shear rates and then levels off.", 2, "Direct, specific trend language.", "لغة اتجاه محددة ومباشرة."), O("It goes down.", 1, "Use more precise trend vocabulary.", "استخدم مفردات أدق."), O("It's obvious.", 0, "Never assume the audience understands.", "لا تفترض أن الجمهور فهم.")]),
      S("How do you close your presentation?", "كيف تختتم عرضك؟", [O("To sum up, the new gel is stable and leaves less residue. Thank you. I would be happy to take any questions.", 2, "Summary, thanks and invitation.", "خلاصة وشكر ودعوة للأسئلة."), O("That's all.", 1, "Add a summary and thanks.", "أضف خلاصة وشكرًا."), O("I'm done. Bye.", 0, "Abrupt.", "مفاجئ.")])
    ], { role: ["a conference audience member", "a researcher giving a talk"], goal: "present results with figures and take questions" }),

    U("reviewer-response", "ACAD", "📝", ["Responding to reviewers", "الرد على المحكّمين"], ["Respond politely and precisely to reviewers' comments.", "ردّ بأدب ودقة على تعليقات المحكّمين."], [
      P("We thank the reviewers for their constructive comments.", "نشكر المحكّمين على تعليقاتهم البنّاءة."), P("Reviewer 1 pointed out that the sample size was small.", "أشار المحكّم الأول إلى أن حجم العيّنة صغير."),
      P("We agree with this comment and have added more experiments.", "نتفق مع هذا التعليق وقد أضفنا تجارب أكثر."), P("We have revised the manuscript accordingly.", "عدّلنا المخطوطة وفقًا لذلك."),
      P("The changes are highlighted in yellow.", "التعديلات مظلّلة باللون الأصفر."), P("We respectfully disagree with this point because…", "نختلف باحترام مع هذه النقطة لأن…"),
      P("This is beyond the scope of the present study.", "هذا خارج نطاق الدراسة الحالية."), P("We have added a sentence to the limitations section.", "أضفنا جملة إلى قسم القيود."),
      P("We hope the revised version is now suitable for publication.", "نأمل أن تكون النسخة المعدّلة الآن مناسبة للنشر."), P("Thank you for considering our manuscript.", "شكرًا لنظركم في مخطوطتنا.")
    ], { A: F("Editor", "👩‍💼"), B: M("Author", "🧑‍🔬") }, [
      ["A", "The reviewers have asked for major revisions. Are you able to address them?", "طلب المحكّمون تعديلات كبيرة. هل تستطيع معالجتها؟"], ["B", "Yes. Reviewer 1 pointed out that the sample size was small, and we agree. We have added more experiments.", "نعم. أشار المحكّم الأول إلى أن حجم العيّنة صغير ونحن نتفق. أضفنا تجارب أكثر."],
      ["A", "And Reviewer 2 wants a field test?", "والمحكّم الثاني يريد اختبارًا حقليًا؟"], ["B", "We respectfully disagree. A field test is beyond the scope of this study, but we added it to the future work.", "نختلف باحترام. الاختبار الحقلي خارج نطاق هذه الدراسة لكننا أضفناه إلى الأعمال المستقبلية."],
      ["A", "Please highlight all changes in the revised manuscript.", "من فضلك ظلّل كل التعديلات في المخطوطة المعدّلة."], ["B", "Of course. The changes are highlighted in yellow.", "بالتأكيد. التعديلات مظلّلة بالأصفر."]
    ], [
      S("Reviewer 2 says your conclusion is too strong.", "يقول المحكّم الثاني إن استنتاجك قوي أكثر من اللازم.", [O("We agree. We have softened the conclusion and added a sentence about the limitations.", 2, "Accepts and acts politely.", "يقبل ويتصرف بأدب."), O("The reviewer is wrong.", 0, "Never attack a reviewer.", "لا تهاجم المحكّم أبدًا."), O("Okay.", 1, "Explain what you changed.", "اشرح ما غيّرته.")]),
      S("Reviewer 1 asks for a new experiment you cannot do.", "يطلب المحكّم الأول تجربة جديدة لا تستطيع إجراءها.", [O("We appreciate this suggestion. It is beyond the scope of the present study, and we mention it as future work.", 2, "Polite and explains why.", "مهذب ويشرح السبب."), O("We won't do it.", 0, "Too blunt.", "حاد جدًا."), O("We'll ignore it.", 0, "Every comment needs a response.", "كل تعليق يحتاج ردًا.")]),
      S("How do you end your response letter?", "كيف تنهي رسالة الرد؟", [O("We thank the reviewers again and hope the revised manuscript is now suitable for publication.", 2, "Polite, professional ending.", "ختام مهذب ومهني."), O("Please accept it.", 0, "Too demanding.", "مُلحّ جدًا."), O("That's all.", 1, "Add thanks.", "أضف شكرًا.")])
    ], { role: ["a journal editor", "an author responding to reviewers"], goal: "respond to comments politely and precisely" }),

    U("thesis-defense", "ACAD", "🎓", ["Thesis defense (viva)", "مناقشة الرسالة"], ["Answer committee questions confidently and honestly.", "أجب عن أسئلة اللجنة بثقة وصدق."], [
      P("Thank you for the opportunity to present my work.", "شكرًا على فرصة عرض عملي."), P("The main contribution of this thesis is a new fluid system.", "المساهمة الرئيسة لهذه الرسالة نظام مائع جديد."),
      P("Could you explain why you chose this method?", "هل تشرح لماذا اخترت هذه الطريقة؟"), P("I chose this method because it is simple and reproducible.", "اخترت هذه الطريقة لأنها بسيطة وقابلة للتكرار."),
      P("What are the limitations of your study?", "ما قيود دراستك؟"), P("One limitation is that all tests were done in the laboratory.", "أحد القيود أن كل الاختبارات أُجريت في المختبر."),
      P("That's an interesting point. I would like to think about it.", "هذه نقطة مثيرة. أودّ أن أفكر فيها."), P("I don't have the exact number, but I can check and send it afterwards.", "ليس عندي الرقم الدقيق لكن يمكنني التحقق وإرساله لاحقًا."),
      P("In future work, I would like to test this in the field.", "في الأعمال المستقبلية أودّ اختبار هذا في الحقل."), P("Thank you for your questions and your time.", "شكرًا على أسئلتكم ووقتكم.")
    ], { A: M("Examiner", "🧑‍🏫"), B: F("Candidate", "👩‍🎓") }, [
      ["A", "Thank you for your presentation. Why did you choose this method?", "شكرًا على عرضك. لماذا اخترت هذه الطريقة؟"], ["B", "I chose it because it is simple, reproducible, and widely used in the literature.", "اخترتها لأنها بسيطة وقابلة للتكرار ومستخدمة على نطاق واسع في الأدبيات."],
      ["A", "What are the main limitations of your study?", "ما أهم قيود دراستك؟"], ["B", "All tests were done in the laboratory, and the number of samples was limited.", "كل الاختبارات أجريت في المختبر وكان عدد العينات محدودًا."],
      ["A", "What is the exact residue percentage at 100 degrees?", "ما النسبة الدقيقة للبقايا عند 100 درجة؟"], ["B", "I don't have the exact number with me, but it was below three percent. I can send you the data afterwards.", "ليس عندي الرقم الدقيق لكنه كان أقل من ثلاثة بالمئة. يمكنني إرسال البيانات لاحقًا."],
      ["A", "Thank you. What would you do next?", "شكرًا. ماذا ستفعل بعد ذلك؟"], ["B", "In future work, I would like to test the system in the field.", "في الأعمال المستقبلية أودّ اختبار النظام في الحقل."]
    ], [
      S("What is the main contribution of your thesis?", "ما المساهمة الرئيسة لرسالتك؟", [O("The main contribution is a new fluid system with less residue and good stability at high temperature.", 2, "Direct and specific.", "مباشر ومحدد."), O("Many things.", 1, "State one clear contribution.", "اذكر مساهمة واحدة واضحة."), O("Nothing new.", 0, "Never undervalue your work.", "لا تقلّل من قيمة عملك.")]),
      S("I think your result is wrong.", "أظن أن نتيجتك خاطئة.", [O("Could you tell me which point concerns you? I can explain the data and the repeated tests.", 2, "Calm and invites specifics.", "هادئ ويطلب التفاصيل."), O("You are wrong.", 0, "Never argue rudely.", "لا تجادل بفظاظة."), O("Maybe. I don't know.", 1, "Defend with evidence.", "دافع بالأدلة.")]),
      S("Do you know the exact value?", "هل تعرف القيمة الدقيقة؟", [O("I don't remember it exactly, but it was around two percent. I can confirm and send it afterwards.", 2, "Honest, gives approximate value and offers follow-up.", "صادق ويعطي قيمة تقريبية ويعرض المتابعة."), O("Yes. (guessing a number)", 0, "Never invent numbers.", "لا تخترع أرقامًا."), O("No idea.", 1, "Offer to check.", "اعرض التحقق.")])
    ], { role: ["a thesis examiner", "a candidate defending a thesis"], goal: "answer questions honestly and with confidence" })
  ];
  E.data.acad = { units };
})();
