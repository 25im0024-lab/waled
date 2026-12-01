/* Petrochemicals and refining: processes, products, feedstocks, polymers, plant equipment.
   Row: [english, arabic, example EN, example AR, emoji?] */
(function () {
  "use strict";
  const E = window.EL;
  const T = (id, level, icon, en, ar, rows) => E.vocabAdd(id, level, icon, en, ar, rows.map(r => [r[0], r[1], r[4] || icon, r[2], r[3]]));

  T("chem-refining", "CHEM", "🏭", "Refining processes", "عمليات التكرير", [
    ["refinery", "مصفاة", "The refinery processes 300,000 barrels of crude per day.", "تعالج المصفاة 300000 برميل من النفط الخام يوميًا."],
    ["distillation", "تقطير", "Distillation separates crude oil by boiling point.", "يفصل التقطير النفط الخام حسب نقطة الغليان."],
    ["crude distillation unit", "وحدة تقطير النفط الخام", "The crude distillation unit is the heart of the refinery.", "وحدة تقطير النفط الخام قلب المصفاة."],
    ["fraction", "جزء (مقطّر)", "Each fraction leaves the column at a different height.", "يخرج كل جزء من البرج عند ارتفاع مختلف."],
    ["boiling range", "مدى الغليان", "Naphtha has a boiling range of 30 to 200 degrees Celsius.", "مدى غليان النافثا من 30 إلى 200 درجة مئوية."],
    ["cracking", "تكسير (كيميائي)", "Cracking breaks large molecules into smaller ones.", "يكسر التكسير الجزيئات الكبيرة إلى أصغر."],
    ["fluid catalytic cracking", "التكسير الحفزي المائع", "Fluid catalytic cracking produces gasoline from heavy oil.", "ينتج التكسير الحفزي المائع الغازولين من النفط الثقيل."],
    ["hydrocracking", "التكسير الهيدروجيني", "Hydrocracking uses hydrogen and a catalyst at high pressure.", "يستخدم التكسير الهيدروجيني الهيدروجين ومحفّزًا عند ضغط عالٍ."],
    ["catalytic reforming", "الإصلاح الحفزي", "Catalytic reforming raises the octane number.", "يرفع الإصلاح الحفزي رقم الأوكتان."],
    ["hydrotreating", "المعالجة الهيدروجينية", "Hydrotreating removes sulfur from diesel.", "تزيل المعالجة الهيدروجينية الكبريت من الديزل."],
    ["desulfurization", "نزع الكبريت", "Desulfurization is required to meet fuel standards.", "نزع الكبريت مطلوب لتحقيق معايير الوقود."],
    ["coking", "التفحيم (الكوكنة)", "Coking converts the heaviest residue into coke and lighter products.", "يحوّل التفحيم أثقل المخلفات إلى فحم كوك ومنتجات أخفّ."],
    ["alkylation", "الألكلة", "Alkylation makes a high-octane gasoline component.", "تنتج الألكلة مكوّنًا للغازولين عالي الأوكتان."],
    ["isomerization", "الأزمرة", "Isomerization converts straight-chain molecules into branched ones.", "تحوّل الأزمرة الجزيئات المستقيمة إلى متفرعة."],
    ["vacuum distillation", "التقطير الفراغي", "Vacuum distillation separates heavy fractions without cracking.", "يفصل التقطير الفراغي الأجزاء الثقيلة دون تكسيرها."],
    ["residue", "مخلفات ثقيلة", "The atmospheric residue goes to the vacuum unit.", "تذهب المخلفات الجوية إلى الوحدة الفراغية."],
    ["desalting", "نزع الأملاح", "Desalting removes salt from crude before distillation.", "ينزع نزع الأملاح الملح من الخام قبل التقطير."],
    ["blending", "مزج", "Gasoline blending meets the required specifications.", "يحقق مزج الغازولين المواصفات المطلوبة."],
    ["sulfur recovery", "استرجاع الكبريت", "The sulfur recovery unit converts hydrogen sulfide to elemental sulfur.", "تحوّل وحدة استرجاع الكبريت كبريتيد الهيدروجين إلى كبريت عنصري."]
  ]);

  T("chem-products", "CHEM", "⛽", "Refinery products and properties", "منتجات التكرير وخصائصها", [
    ["naphtha", "نافثا", "Naphtha is the main feedstock for many petrochemical plants.", "النافثا المادة الخام الرئيسية لكثير من مصانع البتروكيماويات."],
    ["gasoline", "غازولين (بنزين)", "Gasoline is a mixture of light hydrocarbons.", "الغازولين خليط من هيدروكربونات خفيفة."],
    ["kerosene", "كيروسين", "Jet fuel is a type of kerosene.", "وقود الطائرات نوع من الكيروسين."],
    ["diesel", "ديزل", "Diesel has a higher energy density than gasoline.", "كثافة الطاقة في الديزل أعلى منها في الغازولين."],
    ["fuel oil", "زيت الوقود", "Ships often burn heavy fuel oil.", "تحرق السفن غالبًا زيت الوقود الثقيل."],
    ["bitumen", "قار (بيتومين)", "Bitumen is used to build roads.", "يُستخدم القار في بناء الطرق."],
    ["liquefied petroleum gas", "غاز البترول المسال", "Liquefied petroleum gas is sold in cylinders.", "يُباع غاز البترول المسال في أسطوانات."],
    ["lubricant", "زيت تشحيم", "Base oil is the main component of a lubricant.", "الزيت الأساسي المكوّن الرئيسي لزيت التشحيم."],
    ["wax", "شمع", "Paraffin wax can block pipelines in cold weather.", "قد يسدّ شمع البارافين الأنابيب في الطقس البارد."],
    ["petroleum coke", "فحم الكوك البترولي", "Petroleum coke is used as fuel in cement plants.", "يُستخدم فحم الكوك البترولي وقودًا في مصانع الإسمنت."],
    ["octane number", "رقم الأوكتان", "A higher octane number resists engine knock.", "يقاوم رقم الأوكتان الأعلى الطرق في المحرك."],
    ["cetane number", "رقم السيتان", "The cetane number measures diesel ignition quality.", "يقيس رقم السيتان جودة اشتعال الديزل."],
    ["flash point", "نقطة الوميض", "The flash point of this fuel is 60 degrees Celsius.", "نقطة وميض هذا الوقود 60 درجة مئوية."],
    ["pour point", "نقطة الانسكاب", "Waxy crude has a high pour point.", "للنفط الشمعي نقطة انسكاب عالية."],
    ["cloud point", "نقطة التعكّر", "Diesel becomes cloudy below its cloud point.", "يتعكّر الديزل تحت نقطة التعكّر."],
    ["vapor pressure", "ضغط البخار", "Gasoline has a high vapor pressure.", "ضغط بخار الغازولين مرتفع."],
    ["density", "كثافة", "Density is measured at 15 degrees Celsius.", "تُقاس الكثافة عند 15 درجة مئوية."],
    ["sulfur content", "محتوى الكبريت", "Low sulfur content is required by regulation.", "يفرض القانون محتوى كبريت منخفضًا."],
    ["specification", "مواصفة", "The product meets the specification.", "المنتج مطابق للمواصفة."]
  ]);

  T("chem-feed", "CHEM", "⚗️", "Petrochemical building blocks", "اللبنات الأساسية للبتروكيماويات", [
    ["petrochemical", "بتروكيماويات", "Petrochemicals are chemicals made from oil and gas.", "البتروكيماويات مواد كيميائية مصنوعة من النفط والغاز."],
    ["feedstock", "مادة خام (تغذية)", "Ethane is a common feedstock for ethylene.", "الإيثان مادة خام شائعة للإيثيلين."],
    ["olefin", "أوليفين", "Ethylene and propylene are olefins.", "الإيثيلين والبروبيلين أوليفينات."],
    ["ethylene", "إيثيلين", "Ethylene is the most produced petrochemical.", "الإيثيلين أكثر البتروكيماويات إنتاجًا."],
    ["propylene", "بروبيلين", "Propylene is used to make polypropylene.", "يُستخدم البروبيلين لصنع البولي بروبيلين."],
    ["butadiene", "بوتادايين", "Butadiene is used to make synthetic rubber.", "يُستخدم البوتادايين لصنع المطاط الصناعي."],
    ["aromatics", "أروماتيات", "Benzene, toluene and xylene are aromatics.", "البنزين والتولوين والزايلين أروماتيات."],
    ["benzene", "بنزين (مركب أروماتي)", "Benzene is a toxic aromatic compound.", "البنزين مركب أروماتي سام."],
    ["methanol", "ميثانول", "Methanol is made from synthesis gas.", "يُصنع الميثانول من الغاز التخليقي."],
    ["ammonia", "أمونيا", "Ammonia is the basis for nitrogen fertilizers.", "الأمونيا أساس الأسمدة النيتروجينية."],
    ["urea", "يوريا", "Urea is produced from ammonia and carbon dioxide.", "تُنتج اليوريا من الأمونيا وثاني أكسيد الكربون."],
    ["synthesis gas", "غاز تخليقي", "Synthesis gas is a mixture of hydrogen and carbon monoxide.", "الغاز التخليقي خليط من الهيدروجين وأول أكسيد الكربون."],
    ["steam cracking", "التكسير بالبخار", "Steam cracking produces ethylene from ethane or naphtha.", "ينتج التكسير بالبخار الإيثيلين من الإيثان أو النافثا."],
    ["monomer", "مونومر (وحدة بنائية)", "Ethylene is the monomer of polyethylene.", "الإيثيلين مونومر البولي إيثيلين."],
    ["polymerization", "البلمرة", "Polymerization joins monomers into long chains.", "تربط البلمرة المونومرات في سلاسل طويلة."],
    ["intermediate", "مركّب وسيط", "Ethylene oxide is an important intermediate.", "أكسيد الإيثيلين مركّب وسيط مهم."],
    ["derivative", "مشتق", "Many plastics are derivatives of ethylene.", "كثير من البلاستيك مشتقات من الإيثيلين."],
    ["natural gas liquids", "سوائل الغاز الطبيعي", "Natural gas liquids include ethane and propane.", "تشمل سوائل الغاز الطبيعي الإيثان والبروبان."],
    ["ethane", "إيثان", "Ethane cracking is cheaper than naphtha cracking.", "تكسير الإيثان أرخص من تكسير النافثا."],
    ["propane", "بروبان", "Propane is stored as a liquid under pressure.", "يُخزَّن البروبان سائلًا تحت الضغط."]
  ]);

  T("chem-process", "CHEM", "🔬", "Chemical processes and reactions", "العمليات والتفاعلات الكيميائية", [
    ["reactor", "مفاعل", "The reaction takes place in a fixed-bed reactor.", "يحدث التفاعل في مفاعل بقاعدة ثابتة."],
    ["catalyst", "محفّز", "A catalyst speeds up the reaction without being consumed.", "يسرّع المحفّز التفاعل دون أن يُستهلك."],
    ["conversion", "نسبة التحويل", "The conversion of ethane is 65 percent.", "نسبة تحويل الإيثان 65 بالمئة."],
    ["selectivity", "الانتقائية", "High selectivity means fewer by-products.", "تعني الانتقائية العالية نواتج جانبية أقل."],
    ["yield", "المردود", "The ethylene yield was 30 percent.", "كان مردود الإيثيلين 30 بالمئة."],
    ["by-product", "ناتج جانبي", "Hydrogen is a valuable by-product.", "الهيدروجين ناتج جانبي قيّم."],
    ["hydrogenation", "الهدرجة", "Hydrogenation adds hydrogen to a double bond.", "تضيف الهدرجة الهيدروجين إلى رابطة مزدوجة."],
    ["dehydrogenation", "نزع الهيدروجين", "Dehydrogenation of propane produces propylene.", "ينتج نزع الهيدروجين من البروبان البروبيلين."],
    ["oxidation", "أكسدة", "Partial oxidation produces useful intermediates.", "تنتج الأكسدة الجزئية مركّبات وسيطة مفيدة."],
    ["exothermic", "ناشر للحرارة", "The reaction is exothermic and needs cooling.", "التفاعل ناشر للحرارة ويحتاج إلى تبريد."],
    ["endothermic", "ماص للحرارة", "Cracking is strongly endothermic.", "التكسير ماص للحرارة بشدة."],
    ["residence time", "زمن المكوث", "A short residence time reduces coke formation.", "يقلّل زمن المكوث القصير تكوّن الكوك."],
    ["reaction rate", "سرعة التفاعل", "The reaction rate doubles with each ten degrees.", "تتضاعف سرعة التفاعل مع كل عشر درجات."],
    ["equilibrium", "اتزان", "The reaction reaches equilibrium after an hour.", "يصل التفاعل إلى الاتزان بعد ساعة."],
    ["catalyst deactivation", "خمول المحفّز", "Coke deposition causes catalyst deactivation.", "يسبب ترسّب الكوك خمول المحفّز."],
    ["mass balance", "موازنة الكتلة", "We checked the mass balance of the unit.", "تحققنا من موازنة الكتلة للوحدة."],
    ["energy balance", "موازنة الطاقة", "The energy balance shows the heat duty.", "تُظهر موازنة الطاقة الحمل الحراري."],
    ["purity", "نقاء", "The product has a purity of 99.9 percent.", "نقاء المنتج 99.9 بالمئة."],
    ["separation", "فصل", "Separation consumes most of the plant energy.", "يستهلك الفصل معظم طاقة المصنع."]
  ]);

  T("chem-equip", "CHEM", "🏗️", "Plant equipment", "معدات المصنع", [
    ["distillation column", "برج تقطير", "The distillation column has fifty trays.", "في برج التقطير خمسون صينية."],
    ["tray", "صينية", "Vapor and liquid contact on each tray.", "يتلامس البخار والسائل على كل صينية."],
    ["packing", "حشوة", "Structured packing reduces the pressure drop.", "تقلّل الحشوة المنظّمة هبوط الضغط."],
    ["reflux", "الارتجاع", "A higher reflux ratio improves the separation.", "تحسّن نسبة الارتجاع الأعلى الفصل."],
    ["reboiler", "مُعيد الغلي", "The reboiler provides heat to the column.", "يوفّر مُعيد الغلي الحرارة للبرج."],
    ["condenser", "مكثّف", "The condenser cools the overhead vapor.", "يبرّد المكثّف البخار العلوي."],
    ["heat exchanger", "مبادل حراري", "The heat exchanger recovers heat from the product.", "يستعيد المبادل الحراري الحرارة من المنتج."],
    ["furnace", "فرن", "The furnace heats the feed to 850 degrees Celsius.", "يسخّن الفرن التغذية إلى 850 درجة مئوية."],
    ["boiler", "مرجل", "The boiler produces steam for the plant.", "ينتج المرجل البخار للمصنع."],
    ["vessel", "وعاء (خزان ضغط)", "The pressure vessel was inspected last month.", "فُحص وعاء الضغط الشهر الماضي."],
    ["valve", "صمام", "Close the valve before opening the line.", "أغلق الصمام قبل فتح الخط."],
    ["control valve", "صمام تحكم", "The control valve keeps the flow constant.", "يُبقي صمام التحكم الجريان ثابتًا."],
    ["relief valve", "صمام أمان", "The relief valve opens at 10 bar.", "يفتح صمام الأمان عند 10 بار."],
    ["fouling", "تلوّث الأسطح (ترسّب)", "Fouling reduces heat transfer.", "يقلّل التلوّث انتقال الحرارة."],
    ["fixed bed", "قاعدة ثابتة", "The catalyst sits in a fixed bed.", "يستقر المحفّز في قاعدة ثابتة."],
    ["fluidized bed", "قاعدة مميّعة", "A fluidized bed gives good mixing.", "تعطي القاعدة المميّعة خلطًا جيدًا."],
    ["control room", "غرفة التحكم", "The operators watch the plant from the control room.", "يراقب المشغّلون المصنع من غرفة التحكم."],
    ["instrumentation", "أجهزة القياس والتحكم", "Instrumentation measures pressure, temperature and flow.", "تقيس أجهزة القياس والتحكم الضغط والحرارة والجريان."],
    ["shutdown", "إيقاف (للصيانة)", "The annual shutdown lasts three weeks.", "يستمر الإيقاف السنوي ثلاثة أسابيع."],
    ["turnaround", "الصيانة الشاملة", "We plan the turnaround a year in advance.", "نخطّط للصيانة الشاملة قبل سنة."]
  ]);

  T("chem-poly", "CHEM", "♻️", "Polymers and plastics", "البوليمرات والبلاستيك", [
    ["plastic", "بلاستيك", "Most plastics are made from petrochemicals.", "معظم البلاستيك مصنوع من البتروكيماويات."],
    ["polyethylene", "بولي إيثيلين", "Polyethylene is used in bags and bottles.", "يُستخدم البولي إيثيلين في الأكياس والزجاجات."],
    ["polypropylene", "بولي بروبيلين", "Polypropylene is strong and light.", "البولي بروبيلين قوي وخفيف."],
    ["polyvinyl chloride", "بولي كلوريد الفينيل", "Polyvinyl chloride is used in pipes.", "يُستخدم بولي كلوريد الفينيل في الأنابيب."],
    ["polystyrene", "بوليسترين", "Polystyrene is used in packaging foam.", "يُستخدم البوليسترين في رغوة التغليف."],
    ["thermoplastic", "لدائن حرارية", "A thermoplastic softens when heated.", "تلين اللدائن الحرارية عند التسخين."],
    ["thermoset", "لدائن متصلّدة بالحرارة", "A thermoset cannot be melted again.", "لا يمكن إعادة صهر اللدائن المتصلّدة بالحرارة."],
    ["resin", "راتنج", "The resin is sold as small pellets.", "يُباع الراتنج على شكل حبيبات صغيرة."],
    ["additive", "مضاف", "Additives improve the plastic's properties.", "تحسّن المضافات خصائص البلاستيك."],
    ["plasticizer", "ملدِّن", "A plasticizer makes the polymer flexible.", "يجعل الملدِّن البوليمر مرنًا."],
    ["copolymer", "بوليمر مشترك", "A copolymer contains two different monomers.", "يحتوي البوليمر المشترك على مونومرين مختلفين."],
    ["extrusion", "بثق", "Extrusion forms pipes from molten plastic.", "يشكّل البثق الأنابيب من البلاستيك المصهور."],
    ["injection molding", "القولبة بالحقن", "Injection molding makes complex plastic parts.", "تصنع القولبة بالحقن أجزاءً بلاستيكية معقدة."],
    ["recycling", "إعادة التدوير", "Recycling reduces plastic waste.", "تقلّل إعادة التدوير نفايات البلاستيك."],
    ["synthetic rubber", "مطاط صناعي", "Synthetic rubber is used in tires.", "يُستخدم المطاط الصناعي في الإطارات."],
    ["fiber", "ألياف", "Polyester fiber is made from petrochemicals.", "تُصنع ألياف البوليستر من البتروكيماويات."],
    ["solvent", "مذيب", "Toluene is a common solvent.", "التولوين مذيب شائع."],
    ["adhesive", "مادة لاصقة", "Many adhesives contain petrochemical resins.", "تحتوي كثير من المواد اللاصقة على راتنجات بتروكيماوية."]
  ]);
})();
