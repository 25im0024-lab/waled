/* Petroleum at work — situations for field, plant and lab: safety talks, shift handover, reporting, meetings with service companies. */
(function () {
  "use strict";
  const E = window.EL;
  E.makeUnits({
    id: "petro", label: "الحقل والمختبر", icon: "🛢️", order: 30, prefix: "petro", units: E.data.petro.units,
    title: ["Petroleum at work", "الإنجليزية في الحقل والمختبر"],
    intro: "مواقف عملية للمهندس والفني: السلامة، التسليم بين الورديات، التقارير، الاجتماعات مع شركات الخدمات، والعمل في المختبر. لكل وحدة عبارات بالصوت، وحوار، ومحاكاة «ماذا تقول؟»."
  });
})();
