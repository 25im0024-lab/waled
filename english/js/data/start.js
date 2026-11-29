/* "Start here" (pre-A1): the alphabet, numbers, survival phrases and first words. Row formats are described per list. */
(function () {
  "use strict";
  /* [letter, spoken name (spelled so a speech engine says it correctly), Arabic approx. of the name, example word, emoji, Arabic meaning] */
  const alphabet = [
    ["A", "ay", "إيه", "apple", "🍎", "تفاحة"], ["B", "bee", "بي", "ball", "⚽", "كرة"], ["C", "see", "سي", "cat", "🐱", "قطة"], ["D", "dee", "دي", "dog", "🐶", "كلب"], ["E", "ee", "إي", "egg", "🥚", "بيضة"],
    ["F", "eff", "إف", "fish", "🐟", "سمكة"], ["G", "jee", "جي", "grapes", "🍇", "عنب"], ["H", "aitch", "إتش", "hat", "🎩", "قبعة"], ["I", "eye", "آي", "ice cream", "🍦", "آيس كريم"], ["J", "jay", "جاي", "juice", "🧃", "عصير"],
    ["K", "kay", "كاي", "key", "🔑", "مفتاح"], ["L", "ell", "إل", "lemon", "🍋", "ليمون"], ["M", "em", "إم", "moon", "🌙", "قمر"], ["N", "en", "إن", "nose", "👃", "أنف"], ["O", "oh", "أو", "orange", "🍊", "برتقالة"],
    ["P", "pee", "بي", "pen", "🖊️", "قلم"], ["Q", "cue", "كيو", "queen", "👑", "ملكة"], ["R", "ar", "آر", "rabbit", "🐰", "أرنب"], ["S", "ess", "إس", "sun", "☀️", "شمس"], ["T", "tee", "تي", "tree", "🌳", "شجرة"],
    ["U", "you", "يو", "umbrella", "☂️", "مظلة"], ["V", "vee", "في", "violin", "🎻", "كمان"], ["W", "double you", "دَبل يو", "watch", "⌚", "ساعة يد"], ["X", "ex", "إكس", "box", "📦", "صندوق"], ["Y", "why", "واي", "yellow", "🟡", "أصفر"], ["Z", "zee", "زي", "zebra", "🦓", "حمار وحشي"]
  ];
  /* sounds that need care for Arabic speakers: [letters, English tip, Arabic tip] */
  const alphaTips = [
    ["P / B", "English has both /p/ and /b/. For P, release a small puff of air. Compare: pen / Ben.", "في الإنجليزية صوتان /p/ و/b/. مع P أطلق نفَسًا خفيفًا. قارن: pen / Ben."],
    ["V / F", "For V, touch the top teeth to the bottom lip and use your voice. Compare: van / fan.", "مع V تلمس الأسنان العليا الشفة السفلى مع صوت مجهور. قارن: van / fan."],
    ["Vowels A E I O U", "Each vowel letter can make more than one sound. Learn sounds with words, not only letters.", "لكل حرف علّة أكثر من صوت. تعلّم الأصوات مع الكلمات لا مع الحروف وحدها."],
    ["C and G", "C can sound like K (cat) or S (city). G can sound hard (go) or like J (giant).", "حرف C قد يُنطق كـ K (cat) أو S (city)، وحرف G قد يُنطق قاسيًا (go) أو كـ J (giant)."]
  ];
  /* [digit, word, Arabic] */
  const numbers = [
    [0, "zero", "صفر"], [1, "one", "واحد"], [2, "two", "اثنان"], [3, "three", "ثلاثة"], [4, "four", "أربعة"], [5, "five", "خمسة"], [6, "six", "ستة"], [7, "seven", "سبعة"], [8, "eight", "ثمانية"], [9, "nine", "تسعة"], [10, "ten", "عشرة"],
    [11, "eleven", "أحد عشر"], [12, "twelve", "اثنا عشر"], [13, "thirteen", "ثلاثة عشر"], [14, "fourteen", "أربعة عشر"], [15, "fifteen", "خمسة عشر"], [16, "sixteen", "ستة عشر"], [17, "seventeen", "سبعة عشر"], [18, "eighteen", "ثمانية عشر"], [19, "nineteen", "تسعة عشر"], [20, "twenty", "عشرون"],
    [30, "thirty", "ثلاثون"], [40, "forty", "أربعون"], [50, "fifty", "خمسون"], [60, "sixty", "ستون"], [70, "seventy", "سبعون"], [80, "eighty", "ثمانون"], [90, "ninety", "تسعون"], [100, "one hundred", "مئة"]
  ];
  const numberTips = [
    ["13 vs 30", "Listen to the stress: thirTEEN (the end is strong) and THIRty (the start is strong). The same for 14/40, 15/50.", "استمع إلى النبر: thirTEEN (النهاية قوية) وTHIRty (البداية قوية). وكذلك 14/40 و15/50."],
    ["Digits", "English always uses the digits 0–9 (not ٠–٩).", "تستخدم الإنجليزية الأرقام 0–9 دائمًا وليس ٠–٩."]
  ];
  /* [English, Arabic, tip] */
  const phrases = [
    ["Hello! / Hi!", "مرحبًا!", ""], ["Good morning.", "صباح الخير.", "Until about 12 noon."], ["Good afternoon.", "مساء الخير (بعد الظهر).", ""], ["Good evening.", "مساء الخير.", "Used when you meet someone in the evening."], ["Good night.", "تصبح على خير.", "Only when leaving or going to bed."],
    ["How are you?", "كيف حالك؟", ""], ["I'm fine, thank you. And you?", "أنا بخير شكرًا. وأنت؟", ""], ["What's your name?", "ما اسمك؟", ""], ["My name is ...", "اسمي ...", ""], ["Nice to meet you.", "تشرّفت بمعرفتك.", ""],
    ["Where are you from?", "من أين أنت؟", ""], ["I'm from Kuwait.", "أنا من الكويت.", "Change Kuwait to your country."], ["Please.", "من فضلك.", ""], ["Thank you.", "شكرًا.", ""], ["You're welcome.", "عفوًا.", ""],
    ["Sorry.", "آسف.", ""], ["Excuse me.", "عفوًا (لجذب الانتباه).", "To get someone's attention."], ["Yes. / No.", "نعم. / لا.", ""], ["I don't understand.", "لا أفهم.", ""], ["Can you repeat that, please?", "هل تعيد ذلك من فضلك؟", ""],
    ["Can you speak slowly, please?", "هل تتكلّم ببطء من فضلك؟", ""], ["How do you say this in English?", "كيف أقول هذا بالإنجليزية؟", ""], ["Goodbye. / See you later.", "مع السلامة. / أراك لاحقًا.", ""]
  ];
  /* first words with short vowels: [word, Arabic, emoji] */
  const cvc = [
    ["cat", "قطة", "🐱"], ["dog", "كلب", "🐶"], ["sun", "شمس", "☀️"], ["pen", "قلم", "🖊️"], ["bed", "سرير", "🛏️"], ["hat", "قبعة", "🎩"], ["bus", "حافلة", "🚌"], ["cup", "كوب", "☕"], ["pig", "خنزير", "🐷"], ["fox", "ثعلب", "🦊"],
    ["bag", "حقيبة", "👜"], ["map", "خريطة", "🗺️"], ["net", "شبكة", "🥅"], ["pot", "قدر", "🍲"], ["box", "صندوق", "📦"], ["leg", "ساق", "🦵"], ["lip", "شفة", "👄"], ["pin", "دبوس", "📌"], ["van", "شاحنة صغيرة", "🚐"], ["jet", "طائرة نفاثة", "✈️"],
    ["red", "أحمر", "🔴"], ["hen", "دجاجة", "🐔"], ["web", "شبكة العنكبوت", "🕸️"], ["nut", "جوزة", "🥜"]
  ];
  window.EL.data.start = { alphabet, alphaTips, numbers, numberTips, phrases, cvc };
})();
