/* More A1/A2 reading texts (appended to EL.data.reading.texts). Same shape as reading.js. */
(function () {
  "use strict";
  const mc = (q, opts, a, ar) => ({ t: "mc", q, opts, a, ar });
  const tf = (q, a, ar) => ({ t: "tf", q, a, ar });
  const fill = (q, a, ar) => ({ t: "fill", q, a: Array.isArray(a) ? a : [a], ar });
  const X = (id, level, icon, title, sentences, gloss, qs) => ({ id, level, icon, title, sentences, gloss, qs });
  window.EL.data.reading.texts.push(
    X("supermarket", "A1", "🛒", ["At the supermarket", "في السوبرماركت"], [
      ["Mona goes to the supermarket on Thursday.", "تذهب منى إلى السوبرماركت يوم الخميس."], ["She has a shopping list.", "معها قائمة تسوّق."], ["She needs milk, bread, eggs and some fruit.", "تحتاج إلى الحليب والخبز والبيض وبعض الفاكهة."],
      ["First, she buys milk and eggs.", "أولًا تشتري الحليب والبيض."], ["Then she buys bananas and grapes.", "ثم تشتري الموز والعنب."], ["The bananas are cheap, but the grapes are expensive.", "الموز رخيص لكن العنب غالٍ."],
      ["She pays at the cashier and puts everything in a bag.", "تدفع عند الكاشير وتضع كل شيء في كيس."], ["Then she goes home.", "ثم تعود إلى البيت."]
    ], { "shopping list": "قائمة تسوّق", cashier: "أمين الصندوق" }, [
      mc("When does Mona go to the supermarket?", ["On Thursday", "On Friday", "On Sunday"], "On Thursday", "متى تذهب منى إلى السوبرماركت؟"), mc("Which fruit is expensive?", ["Bananas", "Grapes", "Milk"], "Grapes", "أي فاكهة غالية؟"),
      tf("She buys bread and rice.", false, "تشتري الخبز والأرز."), fill("She pays at the ____.", ["cashier"], "تدفع عند …")]),
    X("neighbour", "A1", "🏠", ["My new neighbour", "جاري الجديد"], [
      ["I have a new neighbour.", "عندي جار جديد."], ["His name is Ali.", "اسمه علي."], ["He is thirty years old and he is a teacher.", "عمره ثلاثون عامًا وهو معلّم."], ["He lives with his wife and two children.", "يسكن مع زوجته وطفليه."],
      ["They have a small dog.", "عندهم كلب صغير."], ["Yesterday I said hello to him.", "أمس سلّمتُ عليه."], ["He is very friendly.", "هو ودود جدًا."], ["Today we are having tea together.", "اليوم نشرب الشاي معًا."]
    ], { neighbour: "جار", friendly: "ودود" }, [
      mc("What is Ali's job?", ["Teacher", "Doctor", "Driver"], "Teacher", "ما عمل علي؟"), mc("How many children does he have?", ["One", "Two", "Three"], "Two", "كم طفلًا عنده؟"),
      tf("Ali has a cat.", false, "عند علي قطة."), fill("Today they are having ____ together.", ["tea"], "اليوم يشربون … معًا.")]),
    X("eid", "A2", "🌙", ["Eid in my family", "العيد في عائلتي"], [
      ["Eid is my favourite holiday.", "العيد هو إجازتي المفضلة."], ["On the first day, we wake up early and go to the mosque with my father.", "في اليوم الأول نستيقظ مبكرًا ونذهب إلى المسجد مع أبي."], ["After that, we visit my grandparents.", "بعد ذلك نزور جدّيّ."],
      ["My grandmother makes delicious sweets, and the children get small gifts.", "تصنع جدتي حلويات لذيذة ويحصل الأطفال على هدايا صغيرة."], ["Then we visit our uncles and aunts, and we drink Arabic coffee with dates.", "ثم نزور أعمامنا وعماتنا ونشرب القهوة العربية مع التمر."],
      ["In the evening, we have a big family dinner.", "وفي المساء نتناول عشاءً عائليًا كبيرًا."], ["I like Eid because everyone is together and happy.", "أحب العيد لأن الجميع مجتمعون وسعداء."]
    ], { sweets: "حلويات", uncles: "أعمام / أخوال", aunts: "عمات / خالات" }, [
      mc("Where do they go on the first morning?", ["To the mosque", "To the beach", "To the mall"], "To the mosque", "إلى أين يذهبون صباح اليوم الأول؟"), mc("Who makes the sweets?", ["The grandmother", "The mother", "The aunt"], "The grandmother", "من تصنع الحلويات؟"),
      tf("They have a big dinner in the evening.", true, "يتناولون عشاءً كبيرًا في المساء."), mc("Why does the writer like Eid?", ["Because of the food", "Because everyone is together and happy", "Because of the gifts only"], "Because everyone is together and happy", "لماذا يحب الكاتب العيد؟")]),
    X("busyday", "A2", "📅", ["A busy day", "يوم مزدحم"], [
      ["Yesterday was a very busy day for Fahad.", "كان أمس يومًا مزدحمًا جدًا بالنسبة لفهد."], ["He woke up at six o'clock and had a quick breakfast.", "استيقظ في السادسة وتناول فطورًا سريعًا."], ["He drove to work, but there was a lot of traffic, so he arrived late.", "قاد إلى العمل لكن كان هناك ازدحام كثير فوصل متأخرًا."],
      ["In the morning, he had two meetings and wrote three emails.", "في الصباح عقد اجتماعين وكتب ثلاث رسائل إلكترونية."], ["At lunchtime, he ate a sandwich at his desk.", "وقت الغداء أكل شطيرة على مكتبه."], ["In the afternoon, he visited a client and showed him some new products.", "بعد الظهر زار عميلًا وأراه بعض المنتجات الجديدة."],
      ["He left the office at six, but he was very tired.", "غادر المكتب في السادسة لكنه كان متعبًا جدًا."], ["When he got home, he had dinner and went to bed early.", "عندما وصل إلى البيت تناول العشاء ونام مبكرًا."]
    ], { traffic: "ازدحام مروري", client: "عميل" }, [
      mc("Why did Fahad arrive late?", ["There was a lot of traffic", "He woke up late", "His car was broken"], "There was a lot of traffic", "لماذا وصل فهد متأخرًا؟"), mc("What did he do at lunchtime?", ["He ate a sandwich at his desk", "He went to a restaurant", "He slept"], "He ate a sandwich at his desk", "ماذا فعل وقت الغداء؟"),
      tf("He visited a client in the afternoon.", true, "زار عميلًا بعد الظهر."), fill("He went to bed ____.", ["early"], "نام …")])
  );
})();
