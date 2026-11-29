/* "Level up" — more advanced ways to say the same thing (American English).
   U(category, [simple English, Arabic], [[upgraded English, Arabic, register, note in Arabic], ...])
   register: casual (ودّي/عامي) · neutral (محايد) · polite (مهذّب) · formal (رسمي/مهني)
   Batch 1: welcomes and greetings, retail service and selling, phone, interview. */
(function () {
  "use strict";
  const E = window.EL; E.data = E.data || {};
  const items = [];
  const U = (cat, simple, up) => items.push({ id: cat + "-" + (items.length + 1), cat, simple, up });
  const REG = { casual: "ودّي", neutral: "محايد", polite: "مهذّب", formal: "رسمي" };
  const CATS = [["welcome", "👋", "الترحيب والتحيات", "Welcome & greetings"], ["retail", "🛍️", "خدمة الزبون والبيع", "Service & selling"], ["phone", "📞", "الهاتف", "Phone"], ["interview", "🤵", "مقابلة العمل", "Job interview"],
    ["word", "🔤", "كلمات", "Words"], ["phrasal", "🧩", "أفعال مركّبة", "Phrasal verbs"], ["idiom", "💬", "تعابير اصطلاحية", "Idioms"], ["colloc", "🔗", "متلازمات لفظية", "Collocations"]];
  /* W(word, up, ar?) — a vocabulary word: the simple Arabic meaning is taken from the app's word lists unless given.
     up rows: [advanced word, Arabic, register, note, example sentence, Arabic of the example].
     X(cat, simple, up, link) — idioms / phrasal verbs / collocations; `link` is the expression of the app this entry belongs to. */
  const lex = {};
  ((E.data.vocab && E.data.vocab.topics) || []).forEach(t => t.words.forEach(w => { const k = w[0].toLowerCase(); if (!lex[k]) lex[k] = w[1]; }));
  const FALLBACK = { good: "جيد", bad: "سيّئ", need: "يحتاج", want: "يريد", like: "يحبّ", love: "يعشق / يحبّ", think: "يعتقد / يفكّر", know: "يعرف", understand: "يفهم", see: "يرى", find: "يجد", use: "يستخدم", try: "يحاول / يجرّب", start: "يبدأ" };
  const W = (word, up, ar) => items.push({ id: "word-" + (items.length + 1), cat: "word", simple: [word, ar || lex[word.toLowerCase()] || FALLBACK[word.toLowerCase()] || ""], up, inApp: !!lex[word.toLowerCase()] });
  const X = (cat, simple, up, link) => items.push({ id: cat + "-" + (items.length + 1), cat, simple, up, link });

  /* ---------- welcome & greetings ---------- */
  U("welcome", ["Hello! / Hi!", "مرحبًا!"], [
    ["Good to see you.", "سعدتُ برؤيتك.", "neutral", "لشخص تعرفه"],
    ["Hello there! How are you doing?", "أهلًا بك! كيف حالك؟", "casual", "ودّي، للمعارف"],
    ["Welcome! It's a pleasure to have you here.", "أهلًا بك! يسعدنا وجودك.", "polite", "للضيوف والزبائن"]]);
  U("welcome", ["Good morning.", "صباح الخير."], [
    ["Morning!", "صباح الخير!", "casual", "مختصرة بين الزملاء"],
    ["Good morning. I hope you're having a pleasant start to your day.", "صباح الخير. أتمنى لك بداية يوم لطيفة.", "formal", "رسمية ودافئة"]]);
  U("welcome", ["How are you?", "كيف حالك؟"], [
    ["How are you doing today?", "كيف حالك اليوم؟", "neutral", "أكثر طبيعية في الحديث اليومي"],
    ["How have you been?", "كيف كانت أحوالك؟", "neutral", "لشخص لم تره منذ فترة"],
    ["I hope you're well.", "أتمنى أن تكون بخير.", "formal", "في بداية الحديث أو الرسائل"]]);
  U("welcome", ["I'm fine, thank you. And you?", "أنا بخير شكرًا. وأنت؟"], [
    ["I'm doing well, thank you. How about yourself?", "أنا بخير شكرًا لك. وماذا عنك؟", "polite", "مهذّبة ومتوازنة"],
    ["Can't complain. You?", "لا أشتكي. وأنت؟", "casual", "عامية مع الأصدقاء والزملاء"],
    ["Very well, thank you for asking.", "بخير تمامًا، شكرًا على السؤال.", "formal", "رسمية"]]);
  U("welcome", ["What's your name?", "ما اسمك؟"], [
    ["May I have your name, please?", "هل لي بمعرفة اسمك من فضلك؟", "polite", "مناسبة مع الزبائن"],
    ["Could I ask your name?", "هل أستطيع أن أسأل عن اسمك؟", "polite", "أكثر ليونة من السؤال المباشر"],
    ["With whom do I have the pleasure of speaking?", "مع من يسعدني التحدث؟", "formal", "رسمية جدًا، تُستخدم في الهاتف"]]);
  U("welcome", ["Nice to meet you.", "تشرّفتُ بمعرفتك."], [
    ["It's a pleasure to meet you.", "يسعدني لقاؤك.", "polite", "الأكثر استخدامًا في المهنية"],
    ["I'm delighted to meet you.", "يسعدني جدًا لقاؤك.", "formal", "رسمية ودافئة"],
    ["Great to meet you!", "من الرائع لقاؤك!", "casual", "ودّية مع الزملاء الجدد"]]);
  U("welcome", ["Where are you from?", "من أين أنت؟"], [
    ["May I ask where you're from?", "هل لي أن أسأل من أين أنت؟", "polite", "مهذّبة مع الغرباء"],
    ["Are you from around here?", "هل أنت من هذه المنطقة؟", "casual", "تسأل بها عن المنطقة القريبة"]]);
  U("welcome", ["Thank you.", "شكرًا."], [
    ["Thanks a lot.", "شكرًا جزيلًا.", "casual", "ودّية"],
    ["Thank you so much. I really appreciate it.", "شكرًا جزيلًا. أقدّر ذلك حقًا.", "polite", "تُظهر امتنانًا أكبر"],
    ["I'm very grateful for your help.", "أنا ممتن جدًا لمساعدتك.", "formal", "رسمية وصادقة"]]);
  U("welcome", ["You're welcome.", "عفوًا."], [
    ["My pleasure.", "على الرحب والسعة.", "polite", "شائعة جدًا في خدمة العملاء"],
    ["Anytime.", "في أي وقت.", "casual", "بين الأصدقاء والزملاء"],
    ["Happy to help.", "يسعدني أن أساعد.", "neutral", "دافئة ومحايدة"]]);
  U("welcome", ["Sorry.", "آسف."], [
    ["I'm so sorry about that.", "أنا آسف جدًا لذلك.", "polite", "اعتذار صادق"],
    ["My apologies.", "أعتذر.", "formal", "مختصرة ورسمية"],
    ["I apologize for the mistake.", "أعتذر عن الخطأ.", "formal", "عند الخطأ الفعلي"]]);
  U("welcome", ["Excuse me.", "عفوًا / لو سمحت."], [
    ["Pardon me.", "عذرًا.", "polite", "عند المرور أو المقاطعة"],
    ["Sorry to bother you, but…", "آسف على الإزعاج لكن…", "polite", "قبل طلب أو سؤال"]]);
  U("welcome", ["I don't understand.", "لا أفهم."], [
    ["I'm afraid I didn't catch that.", "أخشى أنني لم أسمع ذلك جيدًا.", "polite", "تلطيف مناسب مع الزبائن"],
    ["I'm not following.", "لم أفهم قصدك.", "casual", "حديث بين الزملاء"],
    ["Could you clarify what you mean?", "هل توضّح ما تقصده؟", "formal", "في الاجتماعات"]]);
  U("welcome", ["Can you repeat that, please?", "هل تعيد ذلك من فضلك؟"], [
    ["Could you say that again, please?", "هل تقول ذلك مرة أخرى من فضلك؟", "neutral", "طبيعية ومهذّبة"],
    ["Sorry, what was that?", "آسف، ماذا قلت؟", "casual", "في حديث سريع"],
    ["I beg your pardon?", "عفوًا، ماذا قلت؟", "formal", "رسمية وقديمة الطابع"]]);
  U("welcome", ["Goodbye. / See you later.", "مع السلامة. / أراك لاحقًا."], [
    ["Have a good one.", "أتمنى لك يومًا طيبًا.", "casual", "أمريكية شائعة"],
    ["It was a pleasure. Take care.", "كان من دواعي سروري. اعتنِ بنفسك.", "polite", "عند الفراق بدفء"],
    ["Until next time.", "إلى اللقاء القادم.", "neutral", "تعني أنكما ستلتقيان مجددًا"]]);
  U("welcome", ["Good night.", "تصبح على خير."], [
    ["Sleep well.", "نم جيدًا.", "casual", "للأصدقاء والعائلة"],
    ["Have a restful evening.", "أتمنى لك أمسية هادئة.", "polite", "عند وداع مهذّب مساءً"]]);
  U("welcome", ["Good morning, and welcome to our store.", "صباح الخير ومرحبًا بكم في متجرنا."], [
    ["Good morning, and welcome. Please let me know if I can help in any way.", "صباح الخير ومرحبًا بك. أخبرني إن استطعت مساعدتك بأي شكل.", "polite", "ترحيب كامل مع عرض المساعدة"],
    ["Hi there! Welcome in!", "أهلًا بك! تفضّل بالدخول!", "casual", "للمتاجر الشبابية"],
    ["Welcome to our store. It's a pleasure to have you with us.", "أهلًا بك في متجرنا. يسعدنا وجودك معنا.", "formal", "للمتاجر الراقية"]]);
  U("welcome", ["How can I help you today?", "كيف أستطيع مساعدتك اليوم؟"], [
    ["What can I help you find today?", "ما الذي تبحث عنه اليوم لأساعدك؟", "neutral", "جملة متجر أمريكية شائعة"],
    ["Is there something specific I can help you with?", "هل هناك شيء محدد أستطيع مساعدتك فيه؟", "polite", "مهذّبة وغير ملحّة"],
    ["How may I assist you this morning?", "كيف أستطيع مساعدتك هذا الصباح؟", "formal", "للأماكن الراقية"]]);
  U("welcome", ["Are you looking for anything in particular?", "هل تبحث عن شيء محدد؟"], [
    ["Is there something specific you have in mind?", "هل هناك شيء محدد تفكّر فيه؟", "neutral", "أخف على الزبون"],
    ["Looking for anything special?", "تبحث عن شيء مميّز؟", "casual", "قصيرة وودّية"]]);
  U("welcome", ["Feel free to look around.", "تفضّل بالتجوّل."], [
    ["Please, take your time browsing.", "تفضّل بالتصفّح على راحتك.", "polite", "تعطي الزبون مساحة"],
    ["Have a look around. I'm here if you need me.", "تجوّل براحتك. أنا موجود إن احتجتني.", "neutral", "تجمع الترحيب بالمساعدة"]]);
  U("welcome", ["Please let me know if you need any help.", "أخبرني من فضلك إن احتجت مساعدة."], [
    ["Don't hesitate to ask if I can help with anything.", "لا تتردد في السؤال إن استطعتُ مساعدتك بأي شيء.", "polite", "مهذّبة ومشجّعة"],
    ["I'll be nearby if you need anything.", "سأكون قريبًا إن احتجت أي شيء.", "neutral", "لطيفة وغير مزعجة"],
    ["Just let me know.", "فقط أخبرني.", "casual", "مختصرة"]]);
  U("welcome", ["Take your time. I'll be right here.", "خذ وقتك. سأكون هنا."], [
    ["No rush at all. I'm right here whenever you're ready.", "لا داعي للاستعجال إطلاقًا. أنا هنا حين تكون جاهزًا.", "polite", "تطمئن الزبون"]]);
  U("welcome", ["Is anyone helping you at the moment?", "هل يساعدك أحد الآن؟"], [
    ["Are you being helped?", "هل هناك من يخدمك؟", "neutral", "شائعة في المتاجر"],
    ["Has anyone had a chance to assist you yet?", "هل أتيحت الفرصة لأحد لمساعدتك بعد؟", "polite", "رقيقة وغير مباشرة"]]);
  U("welcome", ["Thank you for visiting us. Have a nice day.", "شكرًا لزيارتنا. أتمنى لك يومًا سعيدًا."], [
    ["Thanks for stopping by. Have a great day!", "شكرًا على مرورك. أتمنى لك يومًا رائعًا!", "casual", "ودّية وسريعة"],
    ["Thank you for shopping with us. We hope to see you again soon.", "شكرًا لتسوّقك معنا. نأمل أن نراك قريبًا.", "polite", "الختام المعتاد في المتاجر"],
    ["It was a pleasure serving you. Have a wonderful day.", "كان من دواعي سروري خدمتك. أتمنى لك يومًا رائعًا.", "formal", "للأماكن الراقية"]]);
  U("welcome", ["Please come again.", "نرجو أن تزورنا مجددًا."], [
    ["We look forward to seeing you again.", "نتطلّع إلى رؤيتك مرة أخرى.", "polite", "الأكثر استخدامًا في الخدمة"],
    ["Hope to see you again soon!", "نأمل أن نراك قريبًا!", "casual", "ودّية"]]);
  U("welcome", ["We have a new collection that just arrived.", "وصلتنا مجموعة جديدة للتو."], [
    ["We've just received our latest collection.", "استلمنا للتو أحدث مجموعاتنا.", "neutral", "أرقى قليلًا"],
    ["Our newest collection just landed.", "وصلت أحدث مجموعاتنا للتو.", "casual", "حيوية وشبابية"]]);
  U("welcome", ["Would you like me to show you our best sellers?", "هل تودّ أن أريك الأكثر مبيعًا؟"], [
    ["May I show you some of our most popular pieces?", "هل لي أن أريك بعضًا من أكثر قطعنا رواجًا؟", "polite", "مهذّبة"],
    ["Want to see what's been selling best?", "هل تودّ رؤية ما يبيع أكثر؟", "casual", "قريبة من الزبون"]]);
  U("welcome", ["Is this a gift or is it for you?", "هل هذه هدية أم لك؟"], [
    ["Would this be for yourself or as a gift?", "هل ستكون لك أم هدية؟", "polite", "تسأل بلطف"]]);

  /* ---------- retail service & selling ---------- */
  U("retail", ["What size do you usually wear?", "ما مقاسك المعتاد؟"], [
    ["What size are you looking for?", "ما المقاس الذي تبحث عنه؟", "neutral", "أبسط وأسرع"],
    ["May I ask what size you normally take?", "هل لي أن أسأل عن المقاس الذي ترتديه عادة؟", "polite", "تتجنب إحراج الزبون"]]);
  U("retail", ["Would you like to try it on?", "هل تودّ تجربتها؟"], [
    ["Would you care to try it on?", "هل تودّ أن تجرّبها؟", "formal", "أرقى وأكثر أدبًا"],
    ["Want to give it a try?", "هل تودّ أن تجرّبها؟", "casual", "ودّية"],
    ["I'd be happy to show you to a fitting room.", "يسعدني أن أرشدك إلى غرفة القياس.", "polite", "تعرض الخدمة"]]);
  U("retail", ["How does it fit?", "كيف المقاس عليك؟"], [
    ["How does that feel?", "كيف تشعر بها؟", "neutral", "طبيعية في المتاجر"],
    ["How's the fit?", "كيف القياس عليك؟", "casual", "مختصرة وطبيعية"]]);
  U("retail", ["Is it too tight or too loose?", "هل هو ضيق أم واسع؟"], [
    ["Does it feel a bit snug, or is the fit just right?", "هل تشعر أنه ضيق قليلًا أم مناسب تمامًا؟", "polite", "تتجنب «ضيق» المباشرة"]]);
  U("retail", ["Let me check the stockroom for your size.", "دعني أتحقق من المخزن عن مقاسك."], [
    ["Allow me to check the stockroom for your size.", "اسمح لي أن أتحقق من المخزن عن مقاسك.", "formal", "رسمية"],
    ["I'll go see if we have your size in the back.", "سأذهب لأرى إن كان لدينا مقاسك في الخلف.", "casual", "عامية أمريكية"]]);
  U("retail", ["I'm sorry, we're out of stock in medium.", "آسف، نفد المقاس المتوسط."], [
    ["Unfortunately, we're sold out of that in medium.", "للأسف نفد ذلك بالمقاس المتوسط.", "polite", "أنعم"],
    ["I'm afraid that size is currently unavailable.", "أخشى أن هذا المقاس غير متوفر حاليًا.", "formal", "رسمية"]]);
  U("retail", ["We can order it for you, and it will arrive in three days.", "نستطيع طلبها لك وستصل خلال ثلاثة أيام."], [
    ["We'd be glad to order it for you; it should arrive within three days.", "يسعدنا طلبها لك، ومن المتوقع أن تصل خلال ثلاثة أيام.", "polite", "تعطي ثقة مع «should»"]]);
  U("retail", ["Do you have this in a bigger size?", "هل عندكم هذا بمقاس أكبر؟"], [
    ["Would you happen to have this in a larger size?", "هل يتوفر لديكم هذا بمقاس أكبر؟", "polite", "مهذّب للزبون"],
    ["Do you carry this in a larger size?", "هل تبيعون هذا بمقاس أكبر؟", "neutral", "«carry» لغة المتاجر"]]);
  U("retail", ["How much is this?", "كم سعر هذا؟"], [
    ["How much does this cost?", "كم تكلفة هذا؟", "neutral", "أوضح"],
    ["Could you tell me the price of this, please?", "هل تخبرني بسعر هذا من فضلك؟", "polite", "مهذّبة"],
    ["What's the price on this one?", "كم سعر هذا؟", "casual", "عامية"]]);
  U("retail", ["The price on the tag is the final price.", "السعر على البطاقة هو السعر النهائي."], [
    ["That's the final price, as marked on the tag.", "هذا هو السعر النهائي كما هو مكتوب على البطاقة.", "neutral", "أوضح وأكثر مهنية"]]);
  U("retail", ["It's twenty per cent off today.", "عليه خصم عشرين بالمئة اليوم."], [
    ["There's twenty percent off today.", "هناك خصم عشرين بالمئة اليوم.", "neutral", "الكتابة الأمريكية «percent»"],
    ["It's discounted by twenty percent today.", "مخفّض بنسبة عشرين بالمئة اليوم.", "formal", "رسمية"]]);
  U("retail", ["Would you like to pay by cash or by card?", "هل تودّ الدفع نقدًا أم بالبطاقة؟"], [
    ["How would you like to pay: cash or card?", "كيف تودّ الدفع: نقدًا أم بالبطاقة؟", "neutral", "قصيرة وواضحة"],
    ["Will that be cash or card?", "نقدًا أم بالبطاقة؟", "casual", "جملة الكاشير الأمريكية"],
    ["How would you prefer to pay today?", "كيف تفضّل الدفع اليوم؟", "polite", "تترك الخيار للزبون"]]);
  U("retail", ["Yes, we accept K-Net, credit cards and cash.", "نعم نقبل كي نت وبطاقات الائتمان والنقد."], [
    ["We accept K-Net, all major credit cards, and cash.", "نقبل كي نت وجميع بطاقات الائتمان الرئيسية والنقد.", "neutral", "أشمل"]]);
  U("retail", ["Here is your change, and here is your receipt.", "هذا هو الباقي وهذا هو الإيصال."], [
    ["Here's your change, along with your receipt.", "هذا هو الباقي مع الإيصال.", "neutral", "أنعم"],
    ["Your change and receipt. Thank you for your purchase.", "الباقي والإيصال. شكرًا لشرائك.", "formal", "رسمية"]]);
  U("retail", ["Would you like a bag?", "هل تودّ كيسًا؟"], [
    ["Would you like me to bag that for you?", "هل تودّ أن أضعها لك في كيس؟", "polite", "تعرض الخدمة"],
    ["Need a bag?", "تحتاج كيسًا؟", "casual", "مختصرة"]]);
  U("retail", ["Do you have a loyalty card?", "هل لديك بطاقة ولاء؟"], [
    ["Are you a member of our loyalty program?", "هل أنت عضو في برنامج الولاء لدينا؟", "polite", "رسمية قليلًا"],
    ["Do you have a rewards card?", "هل لديك بطاقة مكافآت؟", "neutral", "أمريكية شائعة"]]);
  U("retail", ["Do you have your receipt with you?", "هل معك الإيصال؟"], [
    ["May I see your receipt, please?", "هل لي أن أرى الإيصال من فضلك؟", "polite", "الأنسب في الإرجاع"],
    ["Did you happen to bring the receipt?", "هل أحضرتَ الإيصال؟", "neutral", "تخفف الضغط"]]);
  U("retail", ["I'd like to return this, please.", "أودّ إرجاع هذا من فضلك."], [
    ["I'd like to return this item, if possible.", "أودّ إرجاع هذه القطعة إن أمكن.", "polite", "تلطيف"],
    ["I need to bring this back.", "أحتاج إلى إعادة هذا.", "casual", "عامية"]]);
  U("retail", ["I'm very sorry for the inconvenience.", "أعتذر جدًا عن الإزعاج."], [
    ["I sincerely apologize for the inconvenience.", "أعتذر بصدق عن الإزعاج.", "formal", "رسمية"],
    ["I apologize for any trouble this has caused.", "أعتذر عن أي متاعب سبّبها ذلك.", "polite", "تحمل المسؤولية"],
    ["Sorry for the hassle.", "آسف على المتاعب.", "casual", "ودّية مع زبون تعرفه"]]);
  U("retail", ["Would you prefer an exchange or a refund?", "هل تفضّل الاستبدال أم استرداد المبلغ؟"], [
    ["Would you rather exchange it or receive a refund?", "هل تفضّل استبدالها أم استرداد المبلغ؟", "neutral", "طبيعية"],
    ["Which would you prefer: an exchange or a refund?", "أيهما تفضّل: الاستبدال أم الاسترداد؟", "polite", "تعطي خيارين واضحين"]]);
  U("retail", ["I'll need to ask my manager for approval.", "أحتاج إلى موافقة مديري."], [
    ["I'll have to check with my manager first.", "عليّ أن أراجع مديري أولًا.", "neutral", "أنعم وأوضح"],
    ["I'll need to get my manager's approval.", "أحتاج إلى موافقة مديري.", "formal", "رسمية"]]);
  U("retail", ["Let me check what we can do for you.", "دعني أرى ما نستطيع فعله لك."], [
    ["Let me see what options I can offer you.", "دعني أرى الخيارات التي أستطيع تقديمها لك.", "polite", "تعدك بخيارات"],
    ["I'll see what I can do.", "سأرى ما أستطيع فعله.", "casual", "غير ملزمة"]]);
  U("retail", ["Thank you for your patience and understanding.", "شكرًا لصبرك وتفهّمك."], [
    ["I truly appreciate your patience and understanding.", "أقدّر صبرك وتفهّمك حقًا.", "polite", "أدفأ"]]);
  U("retail", ["This would look great on you.", "ستبدو هذه رائعة عليك."], [
    ["This suits you very well.", "هذه تناسبك جدًا.", "neutral", "محايدة وصادقة"],
    ["That's a really flattering color on you.", "هذا لون يبرز جمالك حقًا.", "polite", "مجاملة محترمة"]]);
  U("retail", ["Do you have a budget in mind?", "هل لديك ميزانية محددة؟"], [
    ["Do you have a price range in mind?", "هل لديك نطاق سعري في بالك؟", "neutral", "أنعم من «budget»"],
    ["What budget are you working with?", "ما الميزانية التي لديك؟", "casual", "مباشرة"]]);
  U("retail", ["Would you like me to wrap it as a gift?", "هل تودّ أن أغلّفها كهدية؟"], [
    ["May I gift-wrap that for you?", "هل لي أن أغلّفها لك كهدية؟", "polite", "مهذّبة"],
    ["Want me to gift-wrap it?", "تريد أن أغلّفها كهدية؟", "casual", "مختصرة"]]);
  U("retail", ["You don't have to decide now. I can hold it for you until tomorrow.", "لا يلزمك أن تقرّر الآن. أستطيع حجزه لك حتى الغد."], [
    ["There's no need to decide right away. I'd be happy to hold it for you until tomorrow.", "لا حاجة للقرار فورًا. يسعدني أن أحجزه لك حتى الغد.", "polite", "تخفف الضغط"]]);
  U("retail", ["This is one of our best sellers.", "هذا من أكثر منتجاتنا مبيعًا."], [
    ["This is among our most popular items.", "هذا من أكثر قطعنا رواجًا.", "neutral", "أرقى"],
    ["It's a customer favorite.", "إنه المفضّل لدى الزبائن.", "casual", "مختصرة وجذابة"]]);
  U("retail", ["It's a limited edition, so we only have a few left.", "إنها إصدار محدود لذلك بقي لدينا القليل."], [
    ["Since it's a limited edition, we have only a few pieces remaining.", "بما أنه إصدار محدود، لم يبقَ سوى قطع قليلة.", "formal", "رسمية"],
    ["It's a limited edition, and they're going fast.", "إصدار محدود، ويُباع بسرعة.", "casual", "تخلق إلحاحًا"]]);
  U("retail", ["It's a little more expensive, but the quality lasts much longer.", "سعره أعلى قليلًا لكن جودته تدوم أطول بكثير."], [
    ["It costs a little more, but it's built to last.", "تكلفته أعلى قليلًا لكنه مصنوع ليدوم.", "neutral", "تعبير «built to last»"],
    ["It's a bit of an investment, but the quality will serve you far longer.", "هو استثمار بسيط لكن جودته ستخدمك زمنًا أطول بكثير.", "polite", "لغة البيع الراقية"]]);
  U("retail", ["If you buy two, you get the third one free.", "إذا اشتريت اثنين تحصل على الثالث مجانًا."], [
    ["Buy two and the third is on us.", "اشترِ اثنين والثالث علينا.", "casual", "«on us» أي مجانًا"],
    ["When you purchase two, the third is complimentary.", "عند شراء اثنين، الثالث مجاني.", "formal", "«complimentary» رسمية"]]);
  U("retail", ["Buy one, get one free.", "اشترِ واحدة واحصل على الثانية مجانًا."], [
    ["Two for the price of one.", "اثنتان بسعر واحدة.", "neutral", "التعبير الإعلاني المعتاد"]]);
  U("retail", ["This offer is for a limited time only.", "هذا العرض لفترة محدودة فقط."], [
    ["This offer is available for a limited time.", "هذا العرض متاح لفترة محدودة.", "neutral", "طبيعية"],
    ["The offer is valid for a limited period only.", "العرض ساري لفترة محدودة فقط.", "formal", "رسمية"]]);
  U("retail", ["Offers are valid while stocks last.", "العروض سارية حتى نفاد الكمية."], [
    ["Offers are available while supplies last.", "العروض متاحة حتى نفاد الكمية.", "neutral", "الصيغة الأمريكية «supplies»"],
    ["Valid until sold out.", "ساري حتى النفاد.", "casual", "مختصرة للإعلان"]]);
  U("retail", ["The sale starts on Thursday and ends on Sunday.", "يبدأ التخفيض الخميس وينتهي الأحد."], [
    ["The sale runs from Thursday through Sunday.", "يستمر التخفيض من الخميس حتى الأحد.", "neutral", "«through» شاملة اليوم الأخير"]]);
  U("retail", ["We have up to fifty per cent off selected items.", "لدينا خصم يصل إلى خمسين بالمئة على قطع مختارة."], [
    ["Select items are discounted by up to fifty percent.", "قطع مختارة مخفّضة بنسبة تصل إلى خمسين بالمئة.", "formal", "رسمية"]]);
  U("retail", ["Follow us on Instagram for new offers.", "تابعونا على إنستغرام لعروض جديدة."], [
    ["Follow us on Instagram to stay up to date on our latest offers.", "تابعنا على إنستغرام لتبقى على اطلاع بأحدث العروض.", "neutral", "أوضح"]]);
  U("retail", ["Could you cover for me for ten minutes?", "هل تغطّيني عشر دقائق؟"], [
    ["Would you mind covering for me for ten minutes?", "هل تمانع أن تغطّيني عشر دقائق؟", "polite", "مهذّبة"],
    ["Can you cover me for ten?", "هل تغطّيني عشر دقائق؟", "casual", "بين الزملاء"]]);
  U("retail", ["Could I swap shifts with Ahmad on Thursday?", "هل يمكنني تبديل وردية الخميس مع أحمد؟"], [
    ["Would it be possible to switch shifts with Ahmad on Thursday?", "هل من الممكن تبديل وردية الخميس مع أحمد؟", "polite", "مناسبة للمدير"]]);
  U("retail", ["I'm sorry I'm late. There was heavy traffic.", "آسف على التأخير. كان الزحام شديدًا."], [
    ["I apologize for being late. I got caught in heavy traffic.", "أعتذر عن التأخير، علقتُ في زحام شديد.", "polite", "مهنية"]]);
  U("retail", ["Could I take a day off next week? I have a family event.", "هل يمكنني أخذ يوم إجازة الأسبوع القادم؟ لدي مناسبة عائلية."], [
    ["Would it be possible to take a day off next week? I have a family event.", "هل من الممكن أخذ يوم إجازة الأسبوع القادم؟ لدي مناسبة عائلية.", "polite", "مهذّبة"],
    ["Could I request a day off next week for a family event?", "هل أستطيع طلب يوم إجازة الأسبوع القادم لمناسبة عائلية؟", "formal", "رسمية"]]);
  U("retail", ["I didn't understand. Could you explain it again, please?", "لم أفهم. هل تشرحه مرة أخرى من فضلك؟"], [
    ["I'm sorry, I didn't quite follow. Could you walk me through it again?", "آسف لم أستوعب تمامًا. هل تشرح لي الخطوات مرة أخرى؟", "polite", "«walk me through» أي اشرح لي خطوة بخطوة"]]);
  U("retail", ["Could I have some feedback on my work?", "هل أحصل على ملاحظات عن عملي؟"], [
    ["I'd appreciate any feedback on my work.", "سأقدّر أي ملاحظات على عملي.", "polite", "تظهر الاحترافية"],
    ["Would you mind giving me some feedback on my work?", "هل تمانع أن تعطيني ملاحظات عن عملي؟", "polite", "مهذّبة"]]);
  U("retail", ["Thank you for training me. I'm learning fast.", "شكرًا لتدريبي. أتعلّم بسرعة."], [
    ["I appreciate the training. I'm picking things up quickly.", "أقدّر التدريب. أستوعب الأمور بسرعة.", "polite", "«picking things up» أي أتعلّم بسهولة"]]);

  /* ---------- phone ---------- */
  U("phone", ["Hello, this is the store. How may I help you?", "مرحبًا، المتجر معك. كيف أخدمك؟"], [
    ["Good afternoon, thank you for calling. How can I assist you?", "مساء الخير، شكرًا لاتصالك. كيف أستطيع مساعدتك؟", "polite", "الرد المهني"]]);
  U("phone", ["Could you hold on a moment, please?", "هل تنتظر لحظة من فضلك؟"], [
    ["Would you mind holding for a moment?", "هل تمانع الانتظار لحظة؟", "polite", "مهذّبة"],
    ["Hang on a sec.", "لحظة فقط.", "casual", "للأصدقاء فقط"]]);
  U("phone", ["Could I have your name and phone number, please?", "هل أحصل على اسمك ورقم هاتفك من فضلك؟"], [
    ["May I take your name and contact number?", "هل لي أن أسجّل اسمك ورقم التواصل؟", "formal", "رسمية"],
    ["Can I get your name and number?", "هل أحصل على اسمك ورقمك؟", "casual", "أمريكية مباشرة"]]);
  U("phone", ["I'm sorry, could you repeat that more slowly, please?", "آسف، هل تعيد ذلك ببطء من فضلك؟"], [
    ["I apologize. Would you mind speaking a little more slowly?", "أعتذر. هل تمانع أن تتكلم ببطء أكثر قليلًا؟", "polite", "مهذّبة"]]);
  U("phone", ["Thank you for calling. Have a nice day.", "شكرًا لاتصالك. أتمنى لك يومًا سعيدًا."], [
    ["Thank you for calling us. Have a wonderful day.", "شكرًا لاتصالك بنا. أتمنى لك يومًا رائعًا.", "polite", "أدفأ"]]);

  /* ---------- job interview ---------- */
  U("interview", ["Thank you for inviting me.", "شكرًا على دعوتي."], [
    ["Thank you for the opportunity to interview.", "شكرًا على فرصة إجراء المقابلة.", "formal", "مهنية"],
    ["Thanks for having me.", "شكرًا على استضافتي.", "casual", "ودّية في بيئة مريحة"]]);
  U("interview", ["I'm applying for the sales assistant position.", "أتقدّم لوظيفة مساعد مبيعات."], [
    ["I'm interested in the sales associate position.", "أنا مهتم بوظيفة موظف مبيعات.", "neutral", "«associate» أمريكية"],
    ["I'm here to apply for the sales associate role.", "جئتُ للتقدّم لوظيفة موظف مبيعات.", "polite", "مباشرة"]]);
  U("interview", ["I saw your advertisement online.", "رأيتُ إعلانكم على الإنترنت."], [
    ["I came across your job posting online.", "صادفتُ إعلان الوظيفة لديكم على الإنترنت.", "neutral", "«job posting» أدق"]]);
  U("interview", ["I have two years of experience in retail.", "لدي خبرة سنتين في البيع بالتجزئة."], [
    ["I bring two years of retail experience.", "أحمل خبرة سنتين في البيع بالتجزئة.", "formal", "تعبّر عما تقدّمه"]]);
  U("interview", ["I don't have retail experience yet, but I learn quickly.", "ليست لدي خبرة في البيع بعد، لكنني أتعلّم بسرعة."], [
    ["Although I'm new to retail, I'm a fast learner.", "رغم أنني جديد في البيع، أتعلّم بسرعة.", "formal", "إيجابية"]]);
  U("interview", ["I'm available to start immediately.", "أستطيع البدء فورًا."], [
    ["I'm available to start right away.", "أستطيع البدء في الحال.", "neutral", "طبيعية"],
    ["I could begin as soon as you need me.", "أستطيع أن أبدأ حين تحتاجونني.", "polite", "مرنة"]]);
  U("interview", ["I enjoy helping people and working in a team.", "أحب مساعدة الناس والعمل ضمن فريق."], [
    ["I thrive on helping people and collaborating with a team.", "أزدهر في مساعدة الناس والتعاون مع فريق.", "formal", "«thrive on» تعني أنه يستمد طاقته منها"]]);
  U("interview", ["Could you tell me more about the working hours?", "هل تخبرني أكثر عن ساعات العمل؟"], [
    ["I'd like to know more about the work schedule.", "أودّ معرفة المزيد عن جدول العمل.", "polite", "مهنية"]]);
  U("interview", ["Sorry, could you repeat the question, please?", "آسف، هل تعيد السؤال من فضلك؟"], [
    ["Would you mind repeating the question, please?", "هل تمانع إعادة السؤال من فضلك؟", "polite", "مهذّبة"]]);
  U("interview", ["Thank you for your time. I enjoyed meeting you.", "شكرًا لوقتك. سعدتُ بلقائك."], [
    ["Thank you for taking the time to meet with me.", "شكرًا لأنك خصّصتَ وقتًا لمقابلتي.", "formal", "ختام مهني"]]);
  U("interview", ["I'm very interested in this position.", "أنا مهتم جدًا بهذه الوظيفة."], [
    ["I'm genuinely enthusiastic about this opportunity.", "أنا متحمّس حقًا لهذه الفرصة.", "formal", "تعبّر عن حماس صادق"]]);
  U("interview", ["I look forward to hearing from you.", "أتطلّع إلى ردّكم."], [
    ["I look forward to your response.", "أتطلّع إلى ردّكم.", "formal", "رسمية"],
    ["Hope to hear from you soon.", "آمل أن أسمع منكم قريبًا.", "casual", "أقل رسمية"]]);
  U("interview", ["One of my strengths is that I communicate well with customers.", "من نقاط قوتي أنني أتواصل جيدًا مع الزبائن."], [
    ["One of my key strengths is my ability to build rapport with customers.", "من أهم نقاط قوتي قدرتي على بناء علاقة طيبة مع الزبائن.", "formal", "«build rapport» أي بناء علاقة ثقة"]]);
  U("interview", ["I stay calm and focus on one customer at a time when it's busy.", "أبقى هادئًا وأركّز على زبون واحد في كل مرة عندما يكون المكان مزدحمًا."], [
    ["I stay composed under pressure and give each customer my full attention.", "أبقى متماسكًا تحت الضغط وأعطي كل زبون اهتمامي الكامل.", "formal", "«composed» أرقى من «calm»"]]);
  U("interview", ["I'd like to grow in this company and learn new skills.", "أودّ أن أتطوّر في هذه الشركة وأتعلّم مهارات جديدة."], [
    ["I'm looking to grow with the company and develop new skills.", "أتطلّع إلى النمو مع الشركة وتطوير مهارات جديدة.", "formal", "«grow with the company» عبارة مهنية"]]);

  E.data.upgrade = { items, REG, CATS, U, W, X };
})();
