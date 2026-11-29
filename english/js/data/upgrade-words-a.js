/* Level up · batch 2a: adjectives and descriptions.
   W(word, [[advanced word, Arabic, register, note, example, Arabic of the example], ...]) — American English. */
(function () {
  "use strict";
  const { W } = window.EL.data.upgrade;

  W("good", [
    ["excellent", "ممتاز", "polite", "الأشهر بديلًا عن good", "The service was excellent.", "كانت الخدمة ممتازة."],
    ["outstanding", "متميّز", "formal", "للأداء أو الجودة العالية", "She did an outstanding job.", "أدّت عملًا متميّزًا."],
    ["great", "رائع", "casual", "ودّية وشائعة", "That's a great idea!", "هذه فكرة رائعة!"]]);
  W("bad", [
    ["terrible", "فظيع", "neutral", "أقوى من bad", "The weather was terrible.", "كان الطقس فظيعًا."],
    ["poor", "رديء", "formal", "للجودة أو الأداء", "The quality of the fabric is poor.", "جودة القماش رديئة."],
    ["awful", "سيّئ جدًا", "casual", "عامية قوية", "I had an awful day.", "مرّ عليّ يوم سيّئ جدًا."]]);
  W("big", [
    ["large", "كبير", "neutral", "الأكثر استخدامًا للأحجام", "We have a large selection of shoes.", "لدينا تشكيلة كبيرة من الأحذية."],
    ["enormous", "هائل", "neutral", "كبير جدًا", "The mall has an enormous parking lot.", "للمول موقف سيارات هائل."],
    ["substantial", "كبير / معتبر", "formal", "للكميات والمبالغ", "They offered a substantial discount.", "قدّموا خصمًا كبيرًا."]]);
  W("small", [
    ["tiny", "صغير جدًا", "neutral", "أصغر من small", "The fitting room is tiny.", "غرفة القياس صغيرة جدًا."],
    ["compact", "مدمج", "neutral", "صغير ومنظّم", "It's a compact bag, perfect for travel.", "إنها حقيبة مدمجة مثالية للسفر."],
    ["modest", "متواضع", "formal", "للأحجام أو المبالغ", "He received a modest salary.", "تقاضى راتبًا متواضعًا."]]);
  W("happy", [
    ["delighted", "مسرور جدًا", "polite", "أقوى وأرقى من happy", "I'm delighted to help you.", "يسعدني جدًا أن أساعدك."],
    ["thrilled", "متحمّس جدًا", "casual", "فرح كبير", "She was thrilled with the gift.", "كانت سعيدة جدًا بالهدية."],
    ["content", "راضٍ", "formal", "سعادة هادئة", "He seems content with his job.", "يبدو راضيًا عن عمله."]]);
  W("sad", [
    ["upset", "منزعج / حزين", "neutral", "حزن أو انزعاج مؤقت", "The customer was upset about the delay.", "كان الزبون منزعجًا من التأخير."],
    ["disappointed", "مخيّب الأمل", "polite", "عندما لا تتحقق التوقعات", "I'm disappointed with the result.", "أنا خائب الأمل من النتيجة."],
    ["heartbroken", "منكسر القلب", "neutral", "حزن عميق", "She was heartbroken when she lost her ring.", "انكسر قلبها حين فقدت خاتمها."]]);
  W("angry", [
    ["furious", "غاضب جدًا", "neutral", "أقوى من angry", "He was furious about the mistake.", "كان غاضبًا جدًا من الخطأ."],
    ["annoyed", "منزعج", "neutral", "غضب خفيف", "She seemed annoyed by the noise.", "بدت منزعجة من الضجيج."],
    ["irritated", "متضايق", "polite", "انزعاج مهذّب", "I could tell he was irritated.", "كنت أعرف أنه متضايق."]]);
  W("tired", [
    ["exhausted", "منهك", "neutral", "تعب شديد", "I'm exhausted after a long shift.", "أنا منهك بعد وردية طويلة."],
    ["worn out", "مرهق", "casual", "تعب بعد جهد", "We were worn out after the sale.", "كنا مرهقين بعد التخفيضات."],
    ["fatigued", "متعب", "formal", "للحالة الطبية أو الرسمية", "Drivers may feel fatigued after long trips.", "قد يشعر السائقون بالتعب بعد الرحلات الطويلة."]]);
  W("hungry", [
    ["starving", "جائع جدًا", "casual", "مبالغة شائعة", "I'm starving. Let's eat.", "أنا جائع جدًا. لنأكل."],
    ["famished", "جائع بشدة", "formal", "أدبية قليلًا", "After the hike, we were famished.", "بعد المشي كنا جائعين جدًا."]]);
  W("scared", [
    ["terrified", "مذعور", "neutral", "خوف شديد", "He was terrified of speaking in public.", "كان مذعورًا من الحديث أمام الناس."],
    ["petrified", "متجمّد من الخوف", "neutral", "خوف يشلّ الحركة", "She was petrified of heights.", "كانت متجمّدة من الخوف من المرتفعات."]]);
  W("excited", [
    ["thrilled", "متحمّس جدًا", "casual", "حماس قوي", "We're thrilled to announce a new store.", "يسعدنا جدًا أن نعلن عن متجر جديد."],
    ["enthusiastic", "متحمّس", "formal", "حماس مستمر ومهني", "He is enthusiastic about learning.", "هو متحمّس للتعلّم."]]);
  W("bored", [
    ["uninterested", "غير مهتم", "formal", "تعبير رسمي", "The customer looked uninterested.", "بدا الزبون غير مهتم."],
    ["fed up", "ضجران", "casual", "مللتُ من شيء متكرر", "I'm fed up with waiting.", "مللتُ من الانتظار."]]);
  W("busy", [
    ["swamped", "غارق في العمل", "casual", "مشغول جدًا", "We're swamped with orders today.", "نحن غارقون في الطلبات اليوم."],
    ["occupied", "مشغول", "formal", "للأشخاص والأوقات", "I'm occupied until noon.", "أنا مشغول حتى الظهر."],
    ["tied up", "مرتبط بأمر", "casual", "لا أستطيع الآن", "She's tied up in a meeting.", "إنها مشغولة في اجتماع."]]);
  W("sick", [
    ["ill", "مريض", "neutral", "للمرض الحقيقي", "He has been ill for a week.", "هو مريض منذ أسبوع."],
    ["unwell", "متوعّك", "polite", "تلطيف مهذّب", "I'm feeling unwell today.", "أشعر بتوعّك اليوم."]]);
  W("surprised", [
    ["astonished", "مندهش", "formal", "دهشة قوية", "We were astonished by the results.", "اندهشنا من النتائج."],
    ["shocked", "مصدوم", "neutral", "دهشة مع صدمة", "She was shocked by the price.", "صُدمت من السعر."]]);
  W("cheap", [
    ["affordable", "بسعر مناسب", "polite", "إيجابية: سعر في المتناول", "These shoes are affordable and comfortable.", "هذه الأحذية بسعر مناسب ومريحة."],
    ["budget-friendly", "مناسب للميزانية", "neutral", "لغة التسويق", "We offer budget-friendly options.", "نقدّم خيارات تناسب الميزانية."],
    ["inexpensive", "غير مكلف", "formal", "محايدة ورسمية", "It's an inexpensive gift.", "إنها هدية غير مكلفة."]]);
  W("expensive", [
    ["costly", "مكلف", "formal", "رسمية", "A mistake here could be costly.", "قد يكون الخطأ هنا مكلفًا."],
    ["pricey", "غالٍ", "casual", "عامية", "That bag is a bit pricey.", "تلك الحقيبة غالية قليلًا."],
    ["high-priced", "مرتفع السعر", "formal", "للمنتجات", "They sell high-priced watches.", "يبيعون ساعات مرتفعة السعر."]]);
  W("easy", [
    ["straightforward", "واضح وبسيط", "formal", "لا تعقيد فيه", "The process is straightforward.", "الإجراء واضح وبسيط."],
    ["effortless", "سهل دون جهد", "formal", "بلا مجهود", "The app makes shopping effortless.", "يجعل التطبيق التسوّق سهلًا دون جهد."]]);
  W("difficult", [
    ["challenging", "صعب ومحفّز", "polite", "أنعم وإيجابية", "It was a challenging week.", "كان أسبوعًا صعبًا."],
    ["demanding", "شاقّ", "formal", "يتطلّب جهدًا", "Retail can be a demanding job.", "قد يكون البيع بالتجزئة عملًا شاقًّا."],
    ["tough", "صعب", "casual", "عامية قوية", "It's a tough decision.", "إنه قرار صعب."]]);
  W("beautiful", [
    ["stunning", "مبهر", "neutral", "جمال لافت", "She wore a stunning dress.", "ارتدت فستانًا مبهرًا."],
    ["gorgeous", "رائع الجمال", "casual", "ودّية", "What a gorgeous view!", "يا له من منظر رائع!"],
    ["elegant", "أنيق", "formal", "جمال راقٍ", "It's an elegant design.", "إنه تصميم أنيق."]]);
  W("rich", [
    ["wealthy", "ثري", "neutral", "للأشخاص", "He comes from a wealthy family.", "هو من عائلة ثرية."],
    ["affluent", "ميسور", "formal", "للمجتمعات والمناطق", "They live in an affluent area.", "يسكنون في منطقة ميسورة."]]);
  W("strong", [
    ["powerful", "قوي", "neutral", "للقوة والتأثير", "She gave a powerful speech.", "ألقت خطابًا مؤثرًا."],
    ["sturdy", "متين", "neutral", "للأشياء", "These boots are sturdy.", "هذه الأحذية متينة."],
    ["robust", "قوي ومتين", "formal", "للأنظمة والخطط", "We have a robust plan.", "لدينا خطة متينة."]]);
  W("weak", [
    ["fragile", "هش", "neutral", "قابل للكسر", "Handle it carefully; it's fragile.", "تعامل معه بحذر فهو هش."],
    ["frail", "ضعيف البنية", "formal", "للمسنّين", "He looked frail after the illness.", "بدا ضعيف البنية بعد المرض."]]);
  W("heavy", [
    ["hefty", "ثقيل ضخم", "casual", "عامية", "That's a hefty bag.", "تلك حقيبة ثقيلة."],
    ["substantial", "كبير ووافر", "formal", "للكميات والوجبات", "We had a substantial meal.", "تناولنا وجبة دسمة."]]);
  W("noisy", [
    ["rowdy", "صاخب", "casual", "ضجيج وفوضى", "The crowd was rowdy.", "كان الحشد صاخبًا."],
    ["deafening", "يصمّ الآذان", "neutral", "شديد جدًا", "The noise was deafening.", "كان الضجيج يصمّ الآذان."]]);
  W("quiet", [
    ["peaceful", "هادئ ومريح", "polite", "هدوء مريح", "It's a peaceful neighborhood.", "إنه حيّ هادئ ومريح."],
    ["tranquil", "ساكن", "formal", "سكينة عميقة", "The beach is tranquil in the morning.", "الشاطئ ساكن في الصباح."]]);
  W("near", [
    ["nearby", "قريب", "neutral", "في المنطقة", "There's a pharmacy nearby.", "توجد صيدلية قريبة."],
    ["within walking distance", "على بُعد مشي", "neutral", "عبارة مفيدة للمواقع", "The mall is within walking distance.", "المول على بُعد مسافة مشي."]]);
  W("far", [
    ["distant", "بعيد", "formal", "للأماكن والأوقات", "It's a distant memory.", "إنها ذكرى بعيدة."],
    ["remote", "نائي", "formal", "مكان بعيد ومعزول", "They live in a remote village.", "يعيشون في قرية نائية."]]);
  W("wet", [
    ["soaked", "غارق بالماء", "neutral", "مبلّل تمامًا", "My shoes are soaked.", "حذائي مبلّل تمامًا."],
    ["damp", "رطب", "neutral", "مبلّل قليلًا", "The towel is still damp.", "المنشفة ما زالت رطبة."]]);
  W("comfortable", [
    ["cozy", "دافئ ومريح", "casual", "راحة دافئة", "It's a cozy sweater.", "إنها سترة دافئة ومريحة."],
    ["pleasant", "لطيف", "polite", "أجواء أو مكان", "The staff made it a pleasant visit.", "جعل الموظفون الزيارة لطيفة."]]);
  W("dangerous", [
    ["risky", "محفوف بالمخاطر", "neutral", "قرار أو عمل", "That's a risky plan.", "تلك خطة محفوفة بالمخاطر."],
    ["hazardous", "خطر", "formal", "للمواد والظروف", "Hazardous materials must be labeled.", "يجب وسم المواد الخطرة."]]);
  W("famous", [
    ["well-known", "معروف", "neutral", "محايدة", "It's a well-known brand.", "إنها علامة معروفة."],
    ["renowned", "مشهور عالميًا", "formal", "شهرة مرموقة", "She is a renowned designer.", "هي مصمّمة مشهورة عالميًا."]]);
  W("popular", [
    ["in demand", "مطلوب", "neutral", "عليه إقبال", "These shoes are in demand this season.", "هذه الأحذية مطلوبة هذا الموسم."],
    ["sought-after", "مرغوب", "formal", "يسعى الناس إليه", "It's a sought-after location.", "إنه موقع مرغوب."]]);
  W("useful", [
    ["helpful", "مفيد", "neutral", "للنصائح والمعلومات", "Thanks, that was very helpful.", "شكرًا، كان ذلك مفيدًا جدًا."],
    ["valuable", "قيّم", "formal", "للمعلومات والخبرة", "You gave me valuable advice.", "قدّمتَ لي نصيحة قيّمة."]]);
  W("polite", [
    ["courteous", "لبق", "formal", "أدب رسمي", "The staff were courteous and helpful.", "كان الموظفون لبقين ومتعاونين."],
    ["respectful", "محترم", "polite", "يُظهر الاحترام", "He is always respectful to customers.", "هو دائمًا محترم مع الزبائن."]]);
  W("rude", [
    ["impolite", "غير مهذّب", "formal", "أنعم من rude", "It's impolite to interrupt.", "المقاطعة تصرّف غير مهذّب."],
    ["disrespectful", "قليل الاحترام", "polite", "عدم احترام", "That comment was disrespectful.", "كان ذلك التعليق قليل الاحترام."]]);
  W("careful", [
    ["cautious", "حذر", "formal", "يتجنب المخاطرة", "Be cautious with the glass items.", "كن حذرًا مع القطع الزجاجية."],
    ["attentive", "منتبه", "polite", "ينتبه للتفاصيل", "She is attentive to every detail.", "هي منتبهة لكل التفاصيل."]]);
  W("clever", [
    ["intelligent", "ذكي", "neutral", "محايدة", "She's an intelligent student.", "هي طالبة ذكية."],
    ["bright", "نابه", "casual", "ذكي وسريع الفهم", "He's a bright young man.", "هو شاب نابه."],
    ["sharp", "حاد الذكاء", "casual", "سريع البديهة", "You've got a sharp mind.", "عقلك حاد."]]);
  W("boring", [
    ["dull", "ممل", "neutral", "بلا حيوية", "The movie was dull.", "كان الفيلم مملًّا."],
    ["tedious", "مضجر", "formal", "ممل وطويل", "Counting stock is tedious.", "جرد البضاعة مضجر."]]);
  W("exciting", [
    ["thrilling", "مثير جدًا", "neutral", "إثارة قوية", "It was a thrilling match.", "كانت مباراة مثيرة جدًا."],
    ["gripping", "آسر", "neutral", "يشدّ الانتباه", "It's a gripping story.", "إنها قصة آسرة."]]);
  W("friendly", [
    ["welcoming", "مرحّب", "polite", "يجعل الناس يشعرون بالترحيب", "The staff were warm and welcoming.", "كان الموظفون ودودين ومرحّبين."],
    ["approachable", "سهل التعامل", "formal", "يسهل التحدّث إليه", "Our manager is very approachable.", "مديرنا سهل التعامل جدًا."]]);
  W("shy", [
    ["reserved", "متحفّظ", "formal", "قليل الكلام", "He's a reserved person.", "هو شخص متحفّظ."],
    ["timid", "خجول وخائف", "neutral", "خجل مع خوف", "The child was timid at first.", "كان الطفل خجولًا في البداية."]]);
  W("honest", [
    ["sincere", "صادق", "polite", "صدق في المشاعر", "Please accept my sincere apology.", "أرجو قبول اعتذاري الصادق."],
    ["trustworthy", "جدير بالثقة", "formal", "يُعتمد عليه", "She is a trustworthy colleague.", "هي زميلة جديرة بالثقة."]]);
  W("generous", [
    ["kind-hearted", "طيّب القلب", "neutral", "لطف وعطاء", "He's a kind-hearted man.", "هو رجل طيّب القلب."],
    ["big-hearted", "كريم", "casual", "سخيّ العاطفة", "She's big-hearted and always helps others.", "هي كريمة وتساعد الآخرين دائمًا."]]);
  W("lazy", [
    ["unmotivated", "غير متحمّس", "polite", "ألطف من lazy", "He seems unmotivated at work.", "يبدو غير متحمّس في العمل."]]);
  W("creative", [
    ["imaginative", "واسع الخيال", "neutral", "أفكار جديدة", "She has an imaginative approach.", "لديها أسلوب واسع الخيال."],
    ["innovative", "مبتكر", "formal", "جديد وفعّال", "They launched an innovative product.", "أطلقوا منتجًا مبتكرًا."]]);
  W("confident", [
    ["self-assured", "واثق من نفسه", "formal", "ثقة هادئة", "He's calm and self-assured.", "هو هادئ وواثق من نفسه."],
    ["poised", "متّزن", "formal", "ثقة واتزان", "She stayed poised during the interview.", "بقيت متّزنة خلال المقابلة."]]);
  W("curious", [
    ["inquisitive", "فضولي للمعرفة", "formal", "يحب السؤال", "He has an inquisitive mind.", "لديه عقل فضولي للمعرفة."],
    ["keen to learn", "حريص على التعلّم", "neutral", "تعبير مهني", "She's keen to learn new skills.", "هي حريصة على تعلّم مهارات جديدة."]]);
  W("healthy", [
    ["fit", "لائق بدنيًا", "casual", "جسم رياضي", "He stays fit by running.", "يحافظ على لياقته بالجري."],
    ["in good health", "بصحة جيدة", "formal", "رسمية", "She is in good health.", "هي بصحة جيدة."]]);
  W("fast", [
    ["rapid", "سريع", "formal", "للتغيّر والنمو", "The company has had rapid growth.", "شهدت الشركة نموًا سريعًا."],
    ["swift", "سريع وحاسم", "formal", "لحركة أو ردّ", "We gave a swift response.", "قدّمنا ردًّا سريعًا."]]);
  W("slow", [
    ["sluggish", "بطيء الحركة", "neutral", "نشاط بطيء", "Sales were sluggish this month.", "كانت المبيعات بطيئة هذا الشهر."]]);
  W("new", [
    ["brand-new", "جديد تمامًا", "neutral", "لم يُستعمل", "I bought a brand-new phone.", "اشتريتُ هاتفًا جديدًا تمامًا."],
    ["latest", "أحدث", "neutral", "آخر ما صدر", "Here's our latest collection.", "هذه أحدث مجموعاتنا."],
    ["modern", "عصري", "neutral", "حديث التصميم", "The store has a modern design.", "للمتجر تصميم عصري."]]);
  W("old", [
    ["outdated", "قديم الطراز", "neutral", "تجاوزه الزمن", "This software is outdated.", "هذا البرنامج قديم الطراز."],
    ["vintage", "كلاسيكي قديم", "neutral", "قديم وثمين", "She collects vintage watches.", "تجمع ساعات كلاسيكية قديمة."],
    ["ancient", "عتيق جدًا", "neutral", "قديم جدًا", "It's an ancient city.", "إنها مدينة عتيقة."]]);
  W("clean", [
    ["spotless", "نظيف تمامًا", "neutral", "بلا بقع", "The store is spotless.", "المتجر نظيف تمامًا."],
    ["immaculate", "نقي تمامًا", "formal", "في غاية النظافة", "The hotel room was immaculate.", "كانت غرفة الفندق في غاية النظافة."]]);
  W("dirty", [
    ["filthy", "قذر", "casual", "شديد الاتساخ", "Your shoes are filthy.", "حذاؤك قذر."],
    ["soiled", "ملطّخ", "formal", "ملطّخ أو متسخ", "Please wash the soiled items separately.", "اغسل القطع المتسخة منفصلة."]]);
  W("hot", [
    ["scorching", "شديد الحرارة", "neutral", "حرّ لافح", "It's scorching today.", "الجو شديد الحرارة اليوم."],
    ["sweltering", "خانق الحرارة", "neutral", "حرّ ورطوبة", "The summer is sweltering here.", "الصيف خانق الحرارة هنا."]]);
  W("cold", [
    ["freezing", "متجمّد", "casual", "برد شديد", "It's freezing in here!", "الجو متجمّد هنا!"],
    ["chilly", "بارد قليلًا", "casual", "برد خفيف", "It's a bit chilly this evening.", "الجو بارد قليلًا هذا المساء."]]);
  W("ready", [
    ["prepared", "مستعد", "formal", "بعد تحضير", "We are prepared for the sale.", "نحن مستعدون للتخفيضات."],
    ["all set", "جاهز تمامًا", "casual", "كل شيء جاهز", "We're all set for tomorrow.", "نحن جاهزون تمامًا لغدٍ."]]);
  W("slim", [
    ["slender", "نحيف رشيق", "formal", "رشاقة", "She has a slender figure.", "لها قوام رشيق."],
    ["lean", "رشيق", "neutral", "جسم قوي نحيف", "He's tall and lean.", "هو طويل ورشيق."]]);
  W("young", [
    ["youthful", "شابّ الروح", "formal", "يبدو شابًا", "She has a youthful look.", "لها مظهر شاب."]]);
  W("kind", [
    ["considerate", "مراعٍ", "polite", "يفكّر بالآخرين", "He's very considerate of others.", "هو مراعٍ جدًا للآخرين."],
    ["thoughtful", "لطيف ومراعٍ", "polite", "يتذكّر ما يهم الآخرين", "That was a thoughtful gift.", "كانت هدية لطيفة ومراعية."]]);
  W("funny", [
    ["hilarious", "مضحك جدًا", "casual", "ضحك كثير", "The show was hilarious.", "كان العرض مضحكًا جدًا."],
    ["amusing", "مسلٍّ", "polite", "يبعث على الابتسام", "It's an amusing story.", "إنها قصة مسلّية."]]);
  W("fashionable", [
    ["stylish", "أنيق عصري", "neutral", "ذوق جيد", "That's a stylish jacket.", "تلك سترة أنيقة."],
    ["trendy", "على الموضة", "casual", "رائج حاليًا", "These sneakers are really trendy.", "هذه الأحذية الرياضية على الموضة فعلًا."],
    ["chic", "أنيق راقٍ", "neutral", "أناقة راقية", "She always looks chic.", "هي تبدو دائمًا أنيقة."]], "عصري / على الموضة");
})();
