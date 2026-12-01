/* Visual layer, part 2: drawings for the petroleum sections added later, and more memory tips (Arabic). Loaded after vocab-visual.js. */
(function () {
  "use strict";
  const E = window.EL;
  const V = {
    /* geology & seismic */
    "seismic interpretation": "svg:seismic", "2D seismic": "svg:seismic", "3D seismic": "svg:seismic", "geophone": "svg:seismic", "vibroseis": "svg:seismic", "airgun": "svg:seismic", "streamer": "svg:seismic", "horizon": "svg:strata", "reflector": "svg:seismic",
    "syncline": "svg:anticline", "fold": "svg:anticline", "normal fault": "svg:fault", "reverse fault": "svg:fault", "thrust fault": "svg:fault", "strike-slip fault": "svg:fault", "stratum": "svg:strata", "strata": "svg:strata", "seal": "svg:strata",
    "petroleum system": "svg:reservoir-fluids", "play": "svg:strata", "basement": "svg:strata",
    /* petrophysics */
    "wireline logging": "svg:logging-tool", "logging tool": "svg:logging-tool", "log": "svg:logging-tool", "formation tester": "svg:logging-tool", "logging while drilling": "svg:logging-tool", "gamma ray": "svg:logging-tool", "resistivity": "svg:logging-tool",
    "effective porosity": "svg:pores", "total porosity": "svg:pores", "water saturation": "svg:pores", "oil saturation": "svg:pores", "tortuosity": "svg:permeability", "capillary": "svg:interfacial-tension", "transition zone": "svg:reservoir-fluids", "fluid contact": "svg:reservoir-fluids",
    "oil-water contact": "svg:reservoir-fluids", "gas cap": "svg:reservoir-fluids", "free water level": "svg:reservoir-fluids", "conventional core": "svg:core-flood", "sidewall core": "svg:core-flood",
    /* drilling */
    "derrick": "svg:derrick", "mast": "svg:derrick", "drawworks": "svg:top-drive", "top drive": "svg:top-drive", "rotary table": "svg:rig-floor", "rig floor": "svg:rig-floor", "roller cone bit": "svg:drill-bit", "PDC bit": "svg:drill-bit",
    "casing string": "svg:wellbore", "annulus": "svg:wellbore", "conductor casing": "svg:wellbore", "surface casing": "svg:wellbore", "intermediate casing": "svg:wellbore", "production casing": "svg:wellbore", "liner": "svg:wellbore", "cement job": "svg:wellbore", "primary cementing": "svg:wellbore",
    "choke manifold": "svg:control-valve", "accumulator": "svg:pressure-gauge", "mud motor": "svg:pump", "tubing hanger": "svg:christmas-tree", "wellhead spool": "svg:christmas-tree",
    /* reservoir & production */
    "dry gas": "🔥", "gas condensate": "💧", "IPR curve": "svg:trend-down", "pressure derivative": "svg:trend-down", "decline curve": "svg:trend-down",
    "sucker rod pump": "svg:pumpjack", "progressive cavity pump": "svg:pump", "hydraulic pump": "svg:pump", "jet pump": "svg:pump", "downhole pump": "svg:pump", "slickline": "svg:logging-tool", "wireline": "svg:logging-tool", "coiled tubing": "🌀",
    "three-phase separator": "svg:separator", "production separator": "svg:separator", "test separator": "svg:separator", "slug catcher": "svg:separator", "flare stack": "svg:flare", "desalter": "svg:separator",
    "gathering system": "svg:pipeline", "SCADA": "🖥️", "fiscal metering": "svg:flow-meter",
    /* transport & storage */
    "trunk line": "svg:pipeline", "gathering line": "svg:pipeline", "pump station": "svg:centrifugal-pump", "compressor station": "svg:compressor", "pig": "svg:pig", "pig launcher": "svg:pig", "pig receiver": "svg:pig", "intelligent pigging": "svg:pig",
    "VLCC": "svg:tanker", "product tanker": "svg:tanker", "LNG carrier": "svg:tanker", "road tanker": "🚛", "rail tank car": "🚂", "liquefaction": "svg:lng-tank", "regasification": "svg:lng-tank",
    "flow meter": "svg:flow-meter", "orifice plate": "svg:flow-meter", "turbine meter": "svg:flow-meter", "ultrasonic meter": "svg:flow-meter", "Coriolis meter": "svg:flow-meter", "positive displacement meter": "svg:flow-meter",
    "tank farm": "svg:floating-roof-tank", "fixed roof tank": "svg:floating-roof-tank", "floating roof tank": "svg:floating-roof-tank", "internal floating roof": "svg:floating-roof-tank", "spherical tank": "svg:sphere-tank", "bullet tank": "svg:bullet-tank", "cryogenic tank": "svg:lng-tank",
    "storage capacity": "svg:tank", "tank bottom": "svg:tank", "salt cavern": "svg:salt-cavern", "rock cavern": "svg:salt-cavern", "depleted reservoir": "svg:salt-cavern", "underground storage": "svg:salt-cavern", "floating storage": "svg:tanker",
    /* offshore */
    "fixed platform": "svg:jacket", "jacket": "svg:jacket", "gravity-based structure": "svg:jacket", "tension leg platform": "svg:tlp", "spar": "svg:spar", "floating production unit": "svg:fpso", "FSO": "svg:fpso", "topsides": "svg:platform",
    "subsea tree": "svg:subsea-tree", "subsea manifold": "svg:subsea-tree", "marine riser": "svg:subsea-tree", "subsea BOP": "svg:bop", "blind shear ram": "svg:bop", "lower marine riser package": "svg:bop", "drillship": "svg:tanker", "jack-up rig": "svg:jacket", "semi-submersible": "svg:tlp",
    /* equipment */
    "centrifugal pump": "svg:centrifugal-pump", "reciprocating pump": "svg:pumpjack", "impeller": "svg:centrifugal-pump", "centrifugal compressor": "svg:compressor", "reciprocating compressor": "svg:compressor", "screw compressor": "svg:compressor",
    "pressure vessel": "svg:tank", "shell and tube heat exchanger": "svg:heat-exchanger", "plate heat exchanger": "svg:heat-exchanger", "air cooler": "svg:heat-exchanger", "tray column": "svg:distillation-column", "packed column": "svg:distillation-column", "fired heater": "svg:flare",
    "safety relief valve": "svg:safety-valve", "rupture disk": "svg:safety-valve", "globe valve": "svg:control-valve", "ball valve": "svg:control-valve", "gate valve": "svg:control-valve", "butterfly valve": "svg:control-valve", "check valve": "svg:control-valve", "needle valve": "svg:control-valve", "solenoid valve": "svg:control-valve",
    "pressure transmitter": "svg:pressure-gauge", "level transmitter": "svg:pressure-gauge", "flow transmitter": "svg:flow-meter", "thermocouple": "svg:thermometer", "Christmas tree": "svg:christmas-tree",
    /* HSE */
    "fire triangle": "svg:fire-triangle", "explosion": "💥", "hot work": "🔥", "pool fire": "🔥", "jet fire": "🔥", "BLEVE": "💥", "H2S": "svg:h2s", "toxic release": "svg:h2s", "fire and gas detection": "svg:gas-detector", "hazardous area": "⚠️", "fire water": "🚒", "deluge system": "🚿",
    /* chem */
    "cracker furnace": "svg:cracking", "fractionator": "svg:distillation-column", "quench": "🧊", "polymer grade": "svg:polymer-chain", "ethylene oxide": "svg:molecule", "ethylene glycol": "svg:molecule", "polyester": "svg:polymer-chain", "nylon": "svg:polymer-chain", "epoxy": "svg:crosslink", "polyurethane": "svg:polymer-chain",
    "steam reforming": "svg:reactor", "Haber process": "svg:reactor", "Fischer–Tropsch": "svg:reactor", "gas-to-liquids": "svg:reactor", "alkane": "svg:molecule", "alkene": "svg:molecule", "alkyne": "svg:molecule", "cycloalkane": "svg:benzene-ring", "isomer": "svg:molecule", "functional group": "svg:molecule"
  };
  const TIPS = {
    "wireline": "wire = سلك + line = خط: أدوات تُنزل على كابل سلكي.", "slickline": "slick = أملس + line: سلك أملس بلا ضفائر.", "coiled tubing": "coil = ملفوف: أنبوب فولاذي طويل ملفوف على بكرة.", "subsea": "sub = تحت + sea = بحر.", "offshore": "off = بعيدًا عن + shore = الساحل.", "onshore": "on = على + shore: على اليابسة.",
    "upstream": "up + stream: أعلى النهر، أي الاستكشاف والإنتاج.", "midstream": "mid = وسط: بين المنبع والمصب، أي النقل والتخزين.", "downstream": "down + stream: أسفل النهر، أي التكرير والتسويق.",
    "porosity": "pore + osity: نسبة المسام. الذاكرة: اسفنجة فيها ثقوب.", "permeability": "perm (يمرّ عبر) + ability: قدرة الصخر على تمرير الموائع.", "lithology": "litho = حجر + logy = علم.", "stratigraphy": "strata (طبقات) + graphy (كتابة/وصف).",
    "anticline": "anti = ضد + cline = ميل: طيّة تميل الطبقات فيها بعيدًا عن القمة (قبّة).", "syncline": "syn = معًا + cline = ميل: طيّة تميل الطبقات نحو المركز (مقعّرة).", "seismic": "seismos اليونانية = زلزال.", "geophone": "geo = أرض + phone = صوت: «يسمع» الأرض.", "hydrophone": "hydro = ماء + phone = صوت.",
    "petrophysics": "petro = صخر + physics.", "resistivity": "resist = يقاوم: مقاومة الصخر لمرور التيار.", "gamma ray": "إشعاع غاما: طفل = إشعاع عالٍ.", "caliper": "كاليبر = فرجار: يقيس قطر البئر.", "wellbore": "well + bore (ثقب): ثقب البئر.",
    "blowout preventer": "blowout = انفجار البئر + preventer = مانع.", "kick": "ركلة: دفعة مفاجئة من المائع إلى البئر.", "drawworks": "draw = يسحب + works: الونش الذي يسحب السلسلة.", "casing": "case = غلاف: غلاف الفولاذ للبئر.", "liner": "line = يبطّن: غلاف جزئي يبطّن البئر.",
    "cementing": "cement = إسمنت: تثبيت الغلاف بالإسمنت.", "tripping": "trip = رحلة: رحلة السلسلة للأعلى والأسفل.", "stabilizer": "stable = ثابت: يثبّت السلسلة في المركز.", "centralizer": "central = مركز: يُبقي الغلاف في المركز.",
    "gas lift": "gas + lift = رفع بالغاز.", "workover": "work + over: العمل مجددًا على البئر.", "intervention": "intervene = يتدخل: تدخل في بئر قائمة.", "separator": "separate = يفصل: فاصل الطور.", "dehydration": "de = نزع + hydr = ماء: نزع الماء.",
    "pigging": "pig = خنزير: يقال إن الاسم من صوت احتكاك المكشطة داخل الخط، وبعضهم يفسّره اختصارًا لـ Pipeline Inspection Gauge.", "pipeline": "pipe + line: خط الأنابيب.", "tanker": "tank + er: ناقلة بخزانات.", "demurrage": "غرامة تأخير السفينة عن التحميل أو التفريغ.", "jetty": "رصيف بارز في الماء.",
    "bund": "جدار احتواء حول الخزان يحتجز التسرّب.", "overfill": "over = فوق + fill = يملأ: طفح الخزان.", "cavitation": "cavity = تجويف: فقاعات تتكوّن وتنهار داخل المضخة.", "impeller": "impel = يدفع: يدفع السائل.", "suction": "الشفط: جانب دخول السائل للمضخة.",
    "discharge": "الدفع: جانب خروج السائل من المضخة.", "transformer": "transform = يحوّل: يحوّل الجهد الكهربائي.", "thermocouple": "thermo = حرارة + couple = زوج: معدنان يولّدان جهدًا بالحرارة.", "actuator": "act = يعمل: يحرّك الصمام.",
    "hazard": "الخطر: مصدر محتمل للضرر. أما risk فاحتمال حدوث الضرر.", "HAZOP": "اختصار HAZard and OPerability study: دراسة المخاطر والتشغيل.", "BLEVE": "اختصار Boiling Liquid Expanding Vapor Explosion: انفجار بخار السائل المغلي المتمدد.", "flammable": "قابل للاشتعال، وinflammable تعني أيضًا قابل للاشتعال (لا تعني عكسه!).",
    "toxic": "tox = سمّ: سام.", "remediation": "remedy = علاج: علاج البيئة الملوّثة.", "medevac": "medical + evacuation: إخلاء طبي.", "alkane": "ane: مشبع. وene: رابطة مزدوجة. وyne: رابطة ثلاثية.", "alkene": "ene = رابطة مزدوجة.", "alkyne": "yne = رابطة ثلاثية.",
    "polyester": "poly + ester: بوليمر من إسترات.", "nylon": "اسم تجاري ابتُكر عام 1938، وليس له معنى لغوي.", "fertilizer": "fertile = خصب: يجعل التربة خصبة.", "methanol": "meth = واحد كربون + ol = كحول.", "ethanol": "eth = كربونان + ol = كحول.", "polypropylene": "poly + propylene: بوليمر البروبيلين.",
    "cracking": "crack = يكسّر: تكسير الجزيئات الكبيرة.", "reforming": "re + form: إعادة تشكيل الجزيئات.", "distillation": "distill = يقطّر: فصل بالغليان والتكثيف.", "naphtha": "كلمة من أصل فارسي قديم للنفط الخفيف.",
    "accuracy": "الدقة: A for Actual value، قرب القياس من القيمة الحقيقية.", "precision": "الضبط: تقارب القياسات المتكررة من بعضها."
  };
  E.data.tips = Object.assign(E.data.tips || {}, TIPS);
  E.data.visualMap = Object.assign(E.data.visualMap || {}, V);
  E.data.vocab.topics.forEach(t => t.words.forEach(w => { const v = V[w[0]]; if (v) w[2] = v; }));
})();
