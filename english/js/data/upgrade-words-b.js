/* Level up · batch 2b: verbs, nouns, work and retail words.
   W(word, [[advanced word, Arabic, register, note, example, Arabic of the example], ...], Arabic of the simple word if it is not in the app) — American English. */
(function () {
  "use strict";
  const { W } = window.EL.data.upgrade;

  /* ---------- everyday verbs ---------- */
  W("help", [
    ["assist", "يساعد", "formal", "الأكثر استخدامًا في الخدمة", "May I assist you with anything?", "هل أستطيع مساعدتك بأي شيء؟"],
    ["lend a hand", "يمدّ يد العون", "casual", "تعبير ودّي", "Could you lend a hand with these boxes?", "هل تمدّ لي يد العون مع هذه الصناديق؟"]]);
  W("buy", [
    ["purchase", "يشتري", "formal", "الأكثر رسمية", "You can purchase it online.", "يمكنك شراؤه عبر الإنترنت."],
    ["pick up", "يشتري بسرعة", "casual", "شراء عابر", "I'll pick up some milk on the way.", "سأشتري بعض الحليب في الطريق."]]);
  W("pay", [
    ["settle", "يسدّد", "formal", "للفواتير والمبالغ", "Please settle the bill at the counter.", "يرجى تسديد الفاتورة عند المنضدة."],
    ["cover", "يتحمّل الدفع", "casual", "أدفع عنك", "Dinner is on me. I'll cover it.", "العشاء عليّ. سأدفع."]]);
  W("write", [
    ["draft", "يصوغ مسودة", "formal", "كتابة أولية", "I'll draft the email this afternoon.", "سأصوغ مسودة الرسالة بعد الظهر."],
    ["jot down", "يدوّن بسرعة", "casual", "ملاحظات سريعة", "Let me jot down your number.", "دعني أدوّن رقمك."]]);
  W("speak", [
    ["address", "يخاطب", "formal", "حديث رسمي لجمهور", "She will address the staff tomorrow.", "ستخاطب الموظفين غدًا."]]);
  W("walk", [
    ["stroll", "يتمشّى", "neutral", "مشي هادئ", "We strolled through the mall.", "تمشّينا في المول."]]);
  W("run", [
    ["jog", "يهرول", "neutral", "جري خفيف", "I jog every morning.", "أهرول كل صباح."],
    ["sprint", "يعدو بسرعة", "neutral", "جري سريع", "He sprinted to catch the bus.", "ركض بسرعة ليلحق بالحافلة."]]);
  W("wait", [
    ["await", "ينتظر", "formal", "للأمور الرسمية", "We await your reply.", "ننتظر ردّكم."],
    ["hold on", "ينتظر لحظة", "casual", "في الحديث", "Hold on, I'll be right back.", "انتظر لحظة، سأعود حالًا."]]);
  W("call", [
    ["contact", "يتواصل", "formal", "هاتف أو رسالة", "Please contact us if you need help.", "يرجى التواصل معنا إن احتجتم مساعدة."],
    ["reach out", "يتواصل مع", "neutral", "للتواصل بمبادرة", "Feel free to reach out anytime.", "لا تتردد في التواصل في أي وقت."],
    ["give a call", "يتّصل", "casual", "ودّية", "Give me a call tomorrow.", "اتّصل بي غدًا."]]);
  W("learn", [
    ["master", "يتقن", "neutral", "إجادة تامة", "It takes time to master a language.", "يحتاج إتقان لغة إلى وقت."],
    ["pick up", "يتعلّم بسهولة", "casual", "يلتقط المهارة", "She picked up Spanish quickly.", "تعلّمت الإسبانية بسرعة."]]);
  W("teach", [
    ["instruct", "يعلّم", "formal", "تعليمات رسمية", "He instructs new staff.", "هو يدرّب الموظفين الجدد."],
    ["coach", "يدرّب", "neutral", "تدريب شخصي", "She coaches junior staff.", "تدرّب الموظفين المبتدئين."]]);
  W("bring", [
    ["fetch", "يحضر", "neutral", "يذهب ويعود بالشيء", "Could you fetch the manager?", "هل تحضر المدير؟"],
    ["deliver", "يوصل", "formal", "يسلّم إلى جهة", "We deliver to your door.", "نوصل إلى باب منزلك."]]);
  W("carry", [
    ["transport", "ينقل", "formal", "للبضائع والأشخاص", "The truck transports goods daily.", "تنقل الشاحنة البضائع يوميًا."],
    ["haul", "يجرّ بجهد", "casual", "نقل حمولة ثقيلة", "We hauled the boxes upstairs.", "حملنا الصناديق بجهد إلى الأعلى."]]);
  W("send", [
    ["dispatch", "يرسل رسميًا", "formal", "شحن أو إرسال رسمي", "We dispatch orders within a day.", "نرسل الطلبات خلال يوم."],
    ["forward", "يحوّل", "neutral", "لإعادة إرسال رسالة", "Please forward this email to the team.", "يرجى تحويل هذه الرسالة إلى الفريق."]]);
  W("need", [
    ["require", "يتطلّب", "formal", "رسمية", "This job requires patience.", "يتطلّب هذا العمل صبرًا."]]);
  W("want", [
    ["would like", "يودّ", "polite", "للطلب المهذّب", "I'd like a larger size, please.", "أودّ مقاسًا أكبر من فضلك."],
    ["prefer", "يفضّل", "polite", "تعبّر عن تفضيل", "I'd prefer the blue one.", "أفضّل الأزرق."]]);
  W("like", [
    ["enjoy", "يستمتع", "neutral", "أقوى من like", "I enjoy working with customers.", "أستمتع بالعمل مع الزبائن."],
    ["be fond of", "يحبّ", "formal", "ميل لطيف", "She's fond of classic styles.", "هي تحبّ الأنماط الكلاسيكية."],
    ["be into", "مهتم بـ", "casual", "هواية أو اهتمام", "I'm into photography.", "أنا مهتم بالتصوير."]]);
  W("love", [
    ["adore", "يعشق", "neutral", "حب قوي", "She adores her little brother.", "هي تعشق أخاها الصغير."],
    ["be passionate about", "شغوف بـ", "formal", "شغف مهني", "I'm passionate about customer service.", "أنا شغوف بخدمة الزبائن."]]);
  W("think", [
    ["believe", "يعتقد", "neutral", "قناعة", "I believe this is the best option.", "أعتقد أن هذا أفضل خيار."],
    ["consider", "يرى / يدرس", "formal", "تفكير متأنٍّ", "We are considering your request.", "ندرس طلبكم."]]);
  W("know", [
    ["be aware of", "يدرك", "formal", "معرفة بوجود أمر", "We are aware of the issue.", "نحن ندرك المشكلة."],
    ["be familiar with", "ملمّ بـ", "formal", "معرفة جيدة", "Are you familiar with this system?", "هل أنت ملمّ بهذا النظام؟"]]);
  W("understand", [
    ["grasp", "يستوعب", "neutral", "فهم الفكرة", "I can't grasp this rule.", "لا أستطيع استيعاب هذه القاعدة."],
    ["comprehend", "يفهم تمامًا", "formal", "فهم عميق", "She couldn't comprehend the contract.", "لم تستطع فهم العقد تمامًا."],
    ["get it", "فهمت", "casual", "عامية", "Oh, I get it now!", "آه، فهمتُ الآن!"]]);
  W("see", [
    ["notice", "يلاحظ", "neutral", "ينتبه لشيء", "Did you notice the new sign?", "هل لاحظت اللافتة الجديدة؟"],
    ["spot", "يرصد", "casual", "يلمح شيئًا", "I spotted a mistake on the tag.", "رصدتُ خطأ على البطاقة."],
    ["observe", "يراقب", "formal", "ملاحظة منتبهة", "We observed the customers' behavior.", "راقبنا سلوك الزبائن."]]);
  W("find", [
    ["discover", "يكتشف", "neutral", "يعثر على الجديد", "We discovered a better supplier.", "اكتشفنا مورّدًا أفضل."],
    ["locate", "يحدّد موقع", "formal", "يعثر على مكان", "Can you locate the item in the system?", "هل تستطيع تحديد القطعة في النظام؟"]]);
  W("use", [
    ["utilize", "يستخدم", "formal", "رسمية؛ وغالبًا use أفضل", "We utilize modern equipment.", "نستخدم معدات حديثة."]]);
  W("try", [
    ["attempt", "يحاول", "formal", "محاولة جادّة", "We attempted to contact you twice.", "حاولنا التواصل معك مرتين."],
    ["give it a go", "يجرّب", "casual", "جرّب بلا خوف", "Why not give it a go?", "لم لا تجرّبه؟"]]);
  W("start", [
    ["begin", "يبدأ", "neutral", "محايدة", "Let's begin with the first item.", "لنبدأ بالبند الأول."],
    ["commence", "يستهلّ", "formal", "رسمية جدًا", "The meeting will commence at ten.", "سيبدأ الاجتماع عند العاشرة."],
    ["kick off", "ينطلق", "casual", "بداية نشطة", "Let's kick off the sale on Thursday.", "لننطلق بالتخفيضات يوم الخميس."]]);
  W("finish", [
    ["complete", "يُكمل", "neutral", "ينهي بالكامل", "Please complete the form.", "يرجى إكمال النموذج."],
    ["conclude", "يختتم", "formal", "ختام رسمي", "Let's conclude the meeting.", "لنختم الاجتماع."],
    ["wrap up", "ينهي", "casual", "ينجز الأخير", "We'll wrap up in ten minutes.", "سننهي خلال عشر دقائق."]], "ينهي");
  W("stop", [
    ["cease", "يتوقف", "formal", "يتوقف تمامًا", "The store ceased operations in May.", "أوقف المتجر نشاطه في مايو."],
    ["halt", "يوقف", "formal", "إيقاف مفاجئ", "They halted production.", "أوقفوا الإنتاج."]], "يتوقف");
  W("change", [
    ["modify", "يعدّل", "formal", "تعديل جزئي", "We may modify the schedule.", "قد نعدّل الجدول."],
    ["switch", "يبدّل", "casual", "تبديل بين أمرين", "Can we switch tables?", "هل نبدّل الطاولات؟"]], "يغيّر");
  W("show", [
    ["demonstrate", "يعرض عمليًا", "formal", "شرح بالمثال", "Let me demonstrate how it works.", "دعني أريك كيف يعمل."],
    ["display", "يعرض", "neutral", "للبضائع", "We display new items at the entrance.", "نعرض القطع الجديدة عند المدخل."],
    ["present", "يقدّم", "formal", "عرض رسمي", "She presented the results.", "قدّمت النتائج."]], "يُظهر");
  W("give", [
    ["provide", "يوفّر", "formal", "خدمة أو معلومات", "We provide free alterations.", "نوفّر التعديل مجانًا."],
    ["offer", "يعرض", "neutral", "اقتراح مهذّب", "May I offer you a discount?", "هل لي أن أعرض عليك خصمًا؟"]], "يعطي");
  W("keep", [
    ["retain", "يحتفظ", "formal", "للرسميات", "Please retain your receipt.", "يرجى الاحتفاظ بالإيصال."],
    ["hold on to", "يتمسّك", "casual", "لا تتخلّص منه", "Hold on to the tag.", "احتفظ بالبطاقة."]], "يحتفظ");
  W("let", [
    ["allow", "يسمح", "neutral", "إتاحة", "We allow returns within 14 days.", "نسمح بالإرجاع خلال 14 يومًا."],
    ["permit", "يأذن", "formal", "إذن رسمي", "Photography is not permitted.", "التصوير غير مسموح."]], "يترك / يسمح");
  W("check", [
    ["verify", "يتحقّق", "formal", "تأكيد صحة", "Please verify your details.", "يرجى التحقق من بياناتك."],
    ["double-check", "يتحقّق مجددًا", "neutral", "فحص ثانٍ", "Let me double-check the size.", "دعني أتحقق من المقاس مرة أخرى."]], "يفحص");
  W("fix", [
    ["repair", "يصلح", "neutral", "إصلاح شيء معطّل", "We can repair the zipper.", "نستطيع إصلاح السحّاب."],
    ["resolve", "يحلّ", "formal", "حلّ مشكلة", "We'll resolve the issue today.", "سنحلّ المشكلة اليوم."],
    ["sort out", "يرتّب / يحلّ", "casual", "ينظّم الأمور", "I'll sort out the problem.", "سأحلّ المشكلة."]], "يصلح");
  W("explain", [
    ["clarify", "يوضّح", "formal", "يزيل الغموض", "Could you clarify the policy?", "هل توضّح السياسة؟"],
    ["walk through", "يشرح خطوة بخطوة", "neutral", "عرض متدرّج", "Let me walk you through the steps.", "دعني أشرح لك الخطوات."]], "يشرح");
  W("choose", [
    ["select", "يختار", "formal", "اختيار رسمي", "Please select a size.", "يرجى اختيار مقاس."],
    ["pick", "يختار", "casual", "اختيار سريع", "Pick any color you like.", "اختر أي لون تحبّه."]], "يختار");
  W("remember", [
    ["recall", "يتذكّر", "formal", "استحضار", "I can't recall her name.", "لا أستطيع تذكّر اسمها."],
    ["keep in mind", "يضع في الاعتبار", "neutral", "ينبّه إلى شيء", "Keep in mind that the store closes early.", "ضع في الاعتبار أن المتجر يغلق مبكرًا."]], "يتذكّر");
  W("increase", [
    ["climb", "يرتفع", "neutral", "ارتفاع تدريجي", "Sales climbed in December.", "ارتفعت المبيعات في ديسمبر."],
    ["soar", "يقفز", "neutral", "ارتفاع سريع", "Prices soared last year.", "قفزت الأسعار العام الماضي."],
    ["surge", "يرتفع فجأة", "formal", "موجة ارتفاع", "Demand surged before Eid.", "ارتفع الطلب فجأة قبل العيد."]]);
  W("decrease", [
    ["decline", "ينخفض", "formal", "هبوط تدريجي", "Sales declined slightly.", "انخفضت المبيعات قليلًا."],
    ["drop", "ينخفض", "neutral", "انخفاض واضح", "Prices dropped in January.", "انخفضت الأسعار في يناير."],
    ["plummet", "ينهار", "formal", "هبوط حاد", "Profits plummeted last quarter.", "انهارت الأرباح في الربع الماضي."]]);
  W("improve", [
    ["enhance", "يعزّز", "formal", "يرفع الجودة", "We want to enhance the customer experience.", "نريد تعزيز تجربة الزبون."],
    ["boost", "يرفع", "neutral", "يزيد النتائج", "The offer will boost sales.", "سيرفع العرض المبيعات."]]);
  W("grow", [
    ["expand", "يتوسّع", "formal", "نمو في الحجم", "The company plans to expand.", "تخطّط الشركة للتوسّع."],
    ["flourish", "يزدهر", "formal", "نمو ناجح", "Small businesses can flourish here.", "يمكن للأعمال الصغيرة أن تزدهر هنا."]]);
  W("manage", [
    ["oversee", "يشرف على", "formal", "إشراف", "She oversees the sales floor.", "هي تشرف على قاعة البيع."],
    ["handle", "يتولّى", "neutral", "يتعامل مع أمر", "I'll handle this customer.", "سأتولّى هذا الزبون."]]);
  W("organise", [
    ["coordinate", "ينسّق", "formal", "ينسّق بين أطراف", "He coordinates the deliveries.", "ينسّق عمليات التوصيل."],
    ["arrange", "يرتّب", "neutral", "ترتيب الأشياء أو المواعيد", "Can you arrange a meeting?", "هل تستطيع ترتيب اجتماع؟"]], "ينظّم");
  W("attend", [
    ["be present at", "يحضر", "formal", "رسمية", "All staff must be present at the training.", "على كل الموظفين الحضور في التدريب."]]);
  W("submit", [
    ["hand in", "يسلّم", "casual", "تسليم ورقة", "Please hand in your report today.", "يرجى تسليم تقريرك اليوم."],
    ["turn in", "يسلّم", "casual", "تسليم", "Turn in your timesheet on Friday.", "سلّم جدول ساعاتك يوم الجمعة."]]);
  W("negotiate", [
    ["bargain", "يساوم", "casual", "تفاوض على سعر", "Customers sometimes bargain at the market.", "يساوم الزبائن أحيانًا في السوق."],
    ["haggle", "يتفاصل", "casual", "مساومة قوية", "He haggled over the price.", "تفاصل على السعر."]]);
  W("review", [
    ["evaluate", "يقيّم", "formal", "تقييم رسمي", "We evaluate every supplier.", "نقيّم كل مورّد."],
    ["go over", "يراجع", "casual", "مراجعة سريعة", "Let's go over the numbers.", "لنراجع الأرقام."]]);
  W("approve", [
    ["authorize", "يخوّل", "formal", "إذن رسمي", "Only managers can authorize refunds.", "المديرون فقط يخوّلون الاسترداد."],
    ["sign off on", "يوافق رسميًا", "casual", "يعتمد الأمر", "The boss signed off on the plan.", "اعتمد المدير الخطة."]]);
  W("cancel", [
    ["call off", "يلغي", "casual", "للأحداث", "They called off the sale.", "ألغوا التخفيضات."],
    ["withdraw", "يسحب", "formal", "يتراجع رسميًا", "She withdrew her application.", "سحبت طلبها."]]);
  W("postpone", [
    ["put off", "يؤجّل", "casual", "تأجيل", "Let's put off the meeting.", "لنؤجّل الاجتماع."],
    ["reschedule", "يعيد جدولة", "neutral", "موعد جديد", "Can we reschedule for Monday?", "هل نعيد الموعد ليوم الاثنين؟"]]);
  W("hire", [
    ["recruit", "يوظّف", "formal", "بحث عن موظفين", "We're recruiting new sales staff.", "نحن نوظّف موظفي مبيعات جدد."],
    ["take on", "يضمّ", "casual", "يوظّف شخصًا", "They took on three new employees.", "ضمّوا ثلاثة موظفين جدد."]]);
  W("resign", [
    ["step down", "يتنحّى", "neutral", "ترك منصب", "The manager stepped down last month.", "تنحّى المدير الشهر الماضي."],
    ["quit", "يترك العمل", "casual", "عامية", "He quit his job.", "ترك عمله."]]);
  W("apologise", [
    ["offer my sincere apologies", "أقدّم اعتذاري الصادق", "formal", "اعتذار رسمي", "I offer my sincere apologies for the delay.", "أقدّم اعتذاري الصادق عن التأخير."],
    ["owe you an apology", "أدين لك باعتذار", "neutral", "اعتراف بالخطأ", "I owe you an apology.", "أدين لك باعتذار."]]);

  /* ---------- nouns: work, money, people ---------- */
  W("job", [
    ["position", "منصب", "formal", "وظيفة محددة", "She applied for the position.", "تقدّمت للمنصب."],
    ["role", "دور", "neutral", "المهام في فريق", "What's your role in the team?", "ما دورك في الفريق؟"],
    ["occupation", "مهنة", "formal", "في النماذج", "Write your occupation here.", "اكتب مهنتك هنا."]], "وظيفة");
  W("money", [
    ["funds", "أموال", "formal", "مبالغ مخصّصة", "We don't have enough funds.", "ليس لدينا أموال كافية."],
    ["cash", "نقد", "neutral", "مال حاضر", "Do you have any cash?", "هل معك نقد؟"]]);
  W("price", [
    ["cost", "تكلفة", "neutral", "ما يُدفع", "What's the cost of delivery?", "كم تكلفة التوصيل؟"],
    ["rate", "سعر الخدمة", "formal", "للخدمات", "What's your hourly rate?", "كم سعرك بالساعة؟"],
    ["fee", "رسوم", "formal", "مقابل خدمة", "There's a small delivery fee.", "هناك رسوم توصيل صغيرة."]]);
  W("discount", [
    ["markdown", "تخفيض سعر", "formal", "لغة المتاجر", "We have markdowns on winter items.", "لدينا تخفيضات على قطع الشتاء."],
    ["reduction", "تخفيض", "formal", "تخفيض رسمي", "There's a 10% reduction.", "هناك تخفيض بنسبة 10%."],
    ["deal", "عرض مميّز", "casual", "صفقة جيدة", "That's a great deal!", "إنه عرض رائع!"]]);
  W("customer", [
    ["client", "عميل", "formal", "لخدمات مهنية", "Our clients value quality.", "عملاؤنا يقدّرون الجودة."],
    ["shopper", "متسوّق", "neutral", "من يتسوّق", "The mall attracts many shoppers.", "يجذب المول متسوّقين كثيرين."],
    ["patron", "زبون دائم", "formal", "رسمية وراقية", "Our patrons enjoy fine service.", "يستمتع زبائننا بخدمة راقية."]]);
  W("shop assistant", [
    ["sales associate", "موظف مبيعات", "neutral", "المسمّى الأمريكي", "A sales associate will help you.", "سيساعدك موظف مبيعات."],
    ["sales representative", "ممثّل مبيعات", "formal", "مسمّى رسمي", "A sales representative will call you.", "سيتّصل بك ممثّل مبيعات."]]);
  W("salary", [
    ["earnings", "دخل", "neutral", "ما يكسبه", "His earnings increased this year.", "ارتفع دخله هذا العام."],
    ["compensation", "تعويضات ومزايا", "formal", "راتب مع المزايا", "The package includes compensation and benefits.", "تشمل الحزمة تعويضات ومزايا."],
    ["pay", "أجر", "casual", "مختصرة", "The pay is good.", "الأجر جيد."]]);
  W("colleague", [
    ["coworker", "زميل عمل", "neutral", "الأمريكية الشائعة", "My coworker covered my shift.", "غطّى زميلي وردية عملي."],
    ["teammate", "زميل فريق", "casual", "عضو في الفريق", "He's a great teammate.", "هو زميل رائع في الفريق."],
    ["associate", "شريك عمل", "formal", "في الشركات", "She's a business associate.", "هي شريكة عمل."]]);
  W("problem", [
    ["issue", "مشكلة", "polite", "ألطف من problem", "We have an issue with the order.", "لدينا مشكلة في الطلب."],
    ["challenge", "تحدٍّ", "polite", "مشكلة بنظرة إيجابية", "It's a challenge, but we can solve it.", "إنه تحدٍّ لكننا نستطيع حلّه."],
    ["hiccup", "عقبة بسيطة", "casual", "مشكلة صغيرة", "We had a small hiccup with delivery.", "واجهنا عقبة بسيطة في التوصيل."]], "مشكلة");
  W("idea", [
    ["suggestion", "اقتراح", "polite", "فكرة تعرضها", "I have a suggestion.", "لدي اقتراح."],
    ["concept", "مفهوم", "formal", "فكرة عامة", "The concept is simple.", "المفهوم بسيط."]], "فكرة");
  W("house", [
    ["residence", "مسكن", "formal", "في الوثائق", "State your place of residence.", "اذكر مكان إقامتك."],
    ["home", "منزل", "neutral", "دافئة", "Welcome to our home.", "أهلًا بك في منزلنا."]]);
  W("car", [
    ["vehicle", "مركبة", "formal", "في النصوص الرسمية", "Park your vehicle in the lot.", "أوقف مركبتك في الموقف."],
    ["ride", "سيارة / وسيلة", "casual", "عامية", "I need a ride to work.", "أحتاج إلى من يوصلني إلى العمل."]]);
  W("teacher", [
    ["instructor", "مدرّب / مدرّس", "formal", "مهنية", "The instructor was very clear.", "كان المدرّب واضحًا جدًا."],
    ["tutor", "مدرّس خصوصي", "neutral", "تعليم فردي", "She works as a math tutor.", "تعمل مدرّسة رياضيات خصوصية."]]);
  W("doctor", [
    ["physician", "طبيب", "formal", "رسمية", "Please consult a physician.", "يرجى استشارة طبيب."]]);
  W("trip", [
    ["journey", "رحلة طويلة", "formal", "رحلة بعيدة", "It was a long journey.", "كانت رحلة طويلة."],
    ["getaway", "رحلة قصيرة للراحة", "casual", "عطلة قصيرة", "We planned a weekend getaway.", "خططنا لرحلة قصيرة في نهاية الأسبوع."]], "رحلة");

  /* ---------- retail words ---------- */
  W("refund", [
    ["reimbursement", "تعويض مالي", "formal", "استرداد رسمي", "You'll receive a full reimbursement.", "ستحصل على تعويض مالي كامل."],
    ["money back", "استرداد المبلغ", "casual", "ودّية", "We offer a money-back guarantee.", "نقدّم ضمان استرداد المبلغ."]]);
  W("exchange", [
    ["swap", "يستبدل", "casual", "تبديل بسيط", "Can I swap it for a larger size?", "هل أستطيع استبداله بمقاس أكبر؟"],
    ["replacement", "بديل", "neutral", "قطعة جديدة بدل المعيبة", "We'll send you a replacement.", "سنرسل لك بديلًا."]]);
  W("in stock", [
    ["available", "متوفر", "neutral", "موجود للشراء", "Is this available in black?", "هل هذا متوفر بالأسود؟"],
    ["on hand", "متوفر لدينا", "formal", "لغة المخزون", "We have ten units on hand.", "لدينا عشر قطع متوفرة."]]);
  W("out of stock", [
    ["sold out", "نفد", "neutral", "انتهى كله", "That size is sold out.", "نفد ذلك المقاس."],
    ["unavailable", "غير متوفر", "formal", "رسمية", "The item is currently unavailable.", "القطعة غير متوفرة حاليًا."]]);
  W("queue", [
    ["line", "طابور", "neutral", "الكلمة الأمريكية", "Please wait in line.", "يرجى الانتظار في الطابور."]]);
  W("best seller", [
    ["top seller", "الأكثر مبيعًا", "neutral", "تسويق", "This is our top seller.", "هذا هو الأكثر مبيعًا لدينا."],
    ["customer favorite", "المفضّل لدى الزبائن", "neutral", "جذّاب في الإعلان", "It's a customer favorite.", "إنه المفضّل لدى الزبائن."]]);
  W("limited edition", [
    ["exclusive", "حصري", "neutral", "لا يتوفر في كل مكان", "It's an exclusive collection.", "إنها مجموعة حصرية."],
    ["one-of-a-kind", "فريد من نوعه", "neutral", "لا مثيل له", "Each piece is one-of-a-kind.", "كل قطعة فريدة من نوعها."]]);
  W("sale", [
    ["clearance", "تصفية", "neutral", "تخفيضات لتفريغ المخزون", "Winter items are on clearance.", "قطع الشتاء في التصفية."],
    ["promotion", "عرض ترويجي", "formal", "حملة تسويقية", "We run a promotion every month.", "نقيم عرضًا ترويجيًا كل شهر."]]);
  W("new arrivals", [
    ["latest collection", "أحدث مجموعة", "neutral", "لغة المتاجر", "Take a look at our latest collection.", "ألقِ نظرة على أحدث مجموعاتنا."]]);
  W("voucher", [
    ["coupon", "كوبون", "neutral", "قسيمة خصم", "Do you have a coupon?", "هل لديك كوبون؟"],
    ["gift card", "بطاقة هدية", "neutral", "رصيد للشراء", "She gave me a gift card.", "أعطتني بطاقة هدية."]]);
  W("receipt", [
    ["proof of purchase", "إثبات الشراء", "formal", "للإرجاع والضمان", "Please bring your proof of purchase.", "يرجى إحضار إثبات الشراء."]]);
  W("brand", [
    ["label", "ماركة", "casual", "في عالم الموضة", "It's a luxury label.", "إنها ماركة فاخرة."]]);
  W("shirt", [
    ["top", "قطعة علوية", "casual", "للقمصان والبلوزات", "That top goes well with jeans.", "تلك القطعة العلوية تناسب الجينز."]]);
  W("trousers", [
    ["pants", "بنطلون", "neutral", "الكلمة الأمريكية", "These pants are on sale.", "هذه البناطيل مخفّضة."],
    ["slacks", "بنطلون رسمي", "formal", "بنطلون قماشي", "He wore dark slacks.", "ارتدى بنطلونًا قماشيًا داكنًا."]]);
  W("trainers", [
    ["sneakers", "حذاء رياضي", "neutral", "الكلمة الأمريكية", "I need new sneakers.", "أحتاج إلى حذاء رياضي جديد."]]);
})();
