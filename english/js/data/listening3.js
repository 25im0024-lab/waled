/* More A1/A2 listening dialogues (appended to EL.data.listening.dialogues). Same shape as listening.js. */
(function () {
  "use strict";
  const mc = (q, opts, a, ar) => ({ t: "mc", q, opts, a, ar });
  const tf = (q, a, ar) => ({ t: "tf", q, a, ar });
  const fill = (q, a, ar) => ({ t: "fill", q, a: Array.isArray(a) ? a : [a], ar });
  const D = (id, level, icon, title, speakers, lines, qs) => ({ id, level, icon, title, speakers, lines, qs });
  const F = (name, av) => ({ g: "f", name, av }), M = (name, av) => ({ g: "m", name, av });
  window.EL.data.listening.dialogues.push(
    D("restaurant", "A1", "🍽️", ["Ordering food", "طلب الطعام"], { A: M("Waiter", "🧑‍🍳"), B: F("Customer", "👩") }, [
      ["A", "Good evening. A table for two?", "مساء الخير. طاولة لشخصين؟"], ["B", "Yes, please.", "نعم من فضلك."], ["A", "This way, please. Here is the menu.", "من هنا من فضلك. هذه قائمة الطعام."], ["B", "Thank you. What do you recommend?", "شكرًا. ماذا تنصح؟"],
      ["A", "The grilled chicken is very good today.", "الدجاج المشوي جيد جدًا اليوم."], ["B", "I'll have the chicken with rice, please.", "سآخذ الدجاج مع الأرز من فضلك."], ["A", "And to drink?", "وللشرب؟"], ["B", "A glass of orange juice, please.", "كأس عصير برتقال من فضلك."]
    ], [mc("What does the customer eat?", ["Chicken with rice", "Fish", "A salad"], "Chicken with rice", "ماذا تأكل الزبونة؟"), mc("What does she drink?", ["Water", "Orange juice", "Tea"], "Orange juice", "ماذا تشرب؟"), fill("It is a table for ____.", ["two", "2"], "طاولة لـ …"), tf("The waiter recommends the fish.", false, "ينصح النادل بالسمك.")]),
    D("newneighbour", "A1", "👋", ["Meeting a neighbour", "التعرّف على جار"], { A: M("Ali", "🧑"), B: M("Omar", "👨") }, [
      ["A", "Hello! I'm your new neighbour. My name is Ali.", "مرحبًا! أنا جارك الجديد. اسمي علي."], ["B", "Hi, Ali. I'm Omar. Nice to meet you.", "أهلًا يا علي. أنا عمر. تشرّفت بمعرفتك."], ["A", "Nice to meet you, too. Do you live here with your family?", "وأنا أيضًا. هل تسكن هنا مع عائلتك؟"],
      ["B", "Yes. I live with my wife and two sons.", "نعم. أسكن مع زوجتي وابنيّ."], ["A", "That's nice. I live with my wife and a small daughter.", "جميل. أنا أسكن مع زوجتي وابنة صغيرة."], ["B", "Welcome to the building. Do you need any help?", "أهلًا بك في العمارة. هل تحتاج إلى مساعدة؟"],
      ["A", "Thank you. Where is the nearest supermarket?", "شكرًا. أين أقرب سوبرماركت؟"], ["B", "It's just around the corner, next to the pharmacy.", "إنه عند الزاوية بجانب الصيدلية."]
    ], [mc("What is the new neighbour's name?", ["Ali", "Omar", "Sami"], "Ali", "ما اسم الجار الجديد؟"), mc("How many sons does Omar have?", ["One", "Two", "Three"], "Two", "كم ابنًا عند عمر؟"), tf("The supermarket is next to the pharmacy.", true, "السوبرماركت بجانب الصيدلية."), fill("Ali has a small ____.", ["daughter"], "عند علي … صغيرة.")]),
    D("booktable", "A2", "📞", ["Booking a table", "حجز طاولة"], { A: F("Restaurant", "👩‍💼"), B: M("Customer", "🧔") }, [
      ["A", "Good afternoon. Blue Palm Restaurant. How can I help you?", "مساء الخير. مطعم النخلة الزرقاء. كيف أخدمك؟"], ["B", "Hello. I'd like to book a table for Friday evening, please.", "مرحبًا. أودّ حجز طاولة مساء الجمعة من فضلك."], ["A", "Certainly. For how many people?", "بالتأكيد. لكم شخصًا؟"],
      ["B", "For six people. We'd like to come at eight o'clock.", "لستة أشخاص. نودّ الحضور في الثامنة."], ["A", "I'm sorry, we're full at eight. We have a table at half past eight. Is that all right?", "آسفة، نحن ممتلئون في الثامنة. عندنا طاولة في الثامنة والنصف. هل يناسبكم؟"], ["B", "Yes, that's fine.", "نعم، هذا مناسب."],
      ["A", "Could I have your name and phone number, please?", "هل أحصل على اسمك ورقم هاتفك من فضلك؟"], ["B", "It's Hamad, and my number is 5555 0188.", "اسمي حمد ورقمي 5555 0188."], ["A", "Thank you, Hamad. A table for six on Friday at half past eight. See you then.", "شكرًا يا حمد. طاولة لستة أشخاص يوم الجمعة في الثامنة والنصف. إلى اللقاء."]
    ], [mc("When does the customer want to book?", ["Friday evening", "Saturday morning", "Sunday lunch"], "Friday evening", "متى يريد الزبون الحجز؟"), mc("What time do they get the table?", ["Eight o'clock", "Half past eight", "Nine o'clock"], "Half past eight", "في أي ساعة يحصلون على الطاولة؟"), fill("The table is for ____ people.", ["six", "6"], "الطاولة لـ … أشخاص."), tf("The restaurant has a free table at eight.", false, "عند المطعم طاولة خالية في الثامنة.")]),
    D("pharmacy", "A2", "💊", ["At the pharmacy", "في الصيدلية"], { A: F("Pharmacist", "👩‍⚕️"), B: M("Customer", "🧑") }, [
      ["A", "Good morning. How can I help you?", "صباح الخير. كيف أساعدك؟"], ["B", "Good morning. I have a headache and a sore throat since yesterday.", "صباح الخير. عندي صداع والتهاب في الحلق منذ أمس."], ["A", "Do you have a fever?", "هل عندك حمّى؟"],
      ["B", "No, I don't think so, but I feel tired.", "لا أظن، لكنني أشعر بالتعب."], ["A", "I can give you some tablets for the headache and a spray for your throat. Take one tablet twice a day, after food.", "أستطيع أن أعطيك أقراصًا للصداع وبخّاخًا للحلق. خذ قرصًا مرتين في اليوم بعد الأكل."],
      ["B", "Thank you. Is it safe to drive after taking it?", "شكرًا. هل من الآمن القيادة بعد تناوله؟"], ["A", "Yes, but please rest and drink a lot of water. If you still feel ill after three days, see a doctor.", "نعم، لكن ارتح واشرب كثيرًا من الماء. وإن بقيتَ مريضًا بعد ثلاثة أيام فراجع الطبيب."], ["B", "I will. How much is it?", "سأفعل. كم الحساب؟"],
      ["A", "That's seven dinars and five hundred fils.", "سبعة دنانير وخمسمئة فلس."]
    ], [mc("What problems does the customer have?", ["A headache and a sore throat", "A broken leg", "A toothache"], "A headache and a sore throat", "ما مشكلة الزبون؟"), mc("How often should he take the tablets?", ["Once a day", "Twice a day", "Four times a day"], "Twice a day", "كم مرة يتناول الأقراص؟"), tf("The pharmacist says to see a doctor immediately.", false, "تقول الصيدلانية أن يراجع الطبيب فورًا."), fill("The total is ____ dinars and five hundred fils.", ["seven", "7"], "المجموع … دنانير وخمسمئة فلس.")])
  );
})();
