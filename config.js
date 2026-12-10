/* =========================================================
   E-VISION — إعدادات الموقع (عدّل هنا بس)
   ========================================================= */
window.EVISION_CONFIG = {
  // رقم واتساب (للزرار العائم وبعد إرسال الفورم) — بالصيغة الدولية من غير + أو مسافات
  whatsappNumber: "201025048784",

  // لينك Google Apps Script Web App (بينتهي بـ /exec) — الليدز بتتسجل في جوجل شيت
  sheetEndpoint: "https://script.google.com/macros/s/AKfycbwN9tPvHrFWi7PQnh_l5PVhoNnR5ALtSj40wYJGPw5AFE7K0iBcqkIPLo-ueUGfFvdYhw/exec",

  instagram: "evisiondesign.studio",

  // خلفية الهيرو المتحركة (اختياري)
  heroVideo: "",
  heroSlides: ["portfolio/majlis.jpg", "portfolio/lobby.jpg", "portfolio/master-bed.jpg", "portfolio/roof.jpg"],

  // دول فورم التواصل (القيمة المرسلة للشيت ثابتة بالعربي، والاسم المعروض بيتبدل مع اللغة)
  countries: [
    { value: "مصر",             en: "Egypt",              ar: "مصر" },
    { value: "السعودية",         en: "Saudi Arabia",       ar: "السعودية" },
    { value: "الإمارات",         en: "UAE",                ar: "الإمارات" },
    { value: "باقي دول الخليج",  en: "Other Gulf Countries", ar: "باقي دول الخليج" },
    { value: "أخرى",             en: "Other",              ar: "أخرى" }
  ],

  // أنواع الوحدات في الفورم (القيمة المرسلة ثابتة بالعربي)
  unitTypes: [
    { value: "شقة",                en: "Apartment",          ar: "شقة" },
    { value: "فيلا",               en: "Villa",              ar: "فيلا" },
    { value: "تاون هاوس / دوبلكس", en: "Townhouse / Duplex", ar: "تاون هاوس / دوبلكس" },
    { value: "مكتب / تجاري",       en: "Office / Commercial", ar: "مكتب / تجاري" },
    { value: "فندق / مطعم",        en: "Hotel / Restaurant", ar: "فندق / مطعم" },
    { value: "أخرى",               en: "Other",              ar: "أخرى" }
  ],

  // معرض الأعمال: كل مشروع فولدر في assets/portfolio/<slug>/ وصوره مرقمة 01.jpg, 02.jpg, ...
  projects: [
    { slug: "majlis-men",   title: "مجلس الرجال",        titleEn: "Men's Majlis",       location: "فيلا القادسية — الرياض", locationEn: "Villa Al Qadsiah — Riyadh", category: "residential",
      descEn: "A formal reception space composed for gathering and ceremony — layered seating, warm stone and brass details, and light that settles the room into quiet grandeur.",
      desc: "مساحة استقبال رسمية مصممة للاجتماع والضيافة — جلسات متعددة وخامات دافئة وتفاصيل نحاسية وإضاءة تمنح المكان هيبة هادئة.", cover: "01.jpg", images: ["01.jpg", "02.jpg", "03.jpg", "04.jpg"] },
    { slug: "majlis-women", title: "مجلس النساء",        titleEn: "Women's Majlis",     location: "فيلا القادسية — الرياض", locationEn: "Villa Al Qadsiah — Riyadh", category: "residential",
      descEn: "An intimate majlis shaped around softness and privacy, where curved forms, gentle tones and filtered daylight create a calm, elegant retreat.",
      desc: "مجلس حميمي تشكّل حول النعومة والخصوصية، حيث تصنع المنحنيات والدرجات الهادئة وضوء النهار المصفّى ملاذًا أنيقًا ومريحًا.", cover: "01.jpg", images: ["01.jpg", "02.jpg", "03.jpg"] },
    { slug: "living",       title: "غرفة المعيشة",       titleEn: "Living Room",        location: "فيلا القادسية — الرياض", locationEn: "Villa Al Qadsiah — Riyadh", category: "residential",
      descEn: "The heart of the villa — an open living space where family life unfolds across generous proportions, textured neutrals and a composed material palette.",
      desc: "قلب الفيلا — مساحة معيشة مفتوحة تنبض بحياة الأسرة، بمساحات رحبة ودرجات محايدة غنية بالملمس ولوحة خامات متناسقة.", cover: "01.jpg", images: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg"] },
    { slug: "dining",       title: "غرفة الطعام",        titleEn: "Dining Room",        location: "فيلا القادسية — الرياض", locationEn: "Villa Al Qadsiah — Riyadh", category: "residential",
      descEn: "A dining room designed for long evenings — sculptural lighting above the table, rich joinery and a palette that deepens as the light fades.",
      desc: "غرفة طعام صُممت لأمسيات طويلة — إضاءة نحتية فوق الطاولة ونجارة غنية ولوحة ألوان تزداد عمقًا مع خفوت الضوء.", cover: "01.jpg", images: ["01.jpg", "02.jpg"] },
    { slug: "lobby",        title: "اللوبي والسلّم",     titleEn: "Lobby & Staircase",  location: "فيلا القادسية — الرياض", locationEn: "Villa Al Qadsiah — Riyadh", category: "residential",
      descEn: "The arrival sequence of the villa: a double-height lobby and staircase that set the tone for everything beyond, in stone, timber and soft light.",
      desc: "تسلسل الوصول إلى الفيلا: لوبي بارتفاع مزدوج وسلّم يرسمان نغمة كل ما يليهما، بالحجر والخشب والضوء الناعم.", cover: "01.jpg", images: ["01.jpg", "02.jpg"] },
    { slug: "master-bed",   title: "غرفة النوم الرئيسية", titleEn: "Master Bedroom",     location: "فيلا القادسية — الرياض", locationEn: "Villa Al Qadsiah — Riyadh", category: "residential",
      descEn: "A serene master suite layered in warm neutrals — a calm composition of upholstered forms, bespoke joinery and morning light.",
      desc: "جناح رئيسي هادئ بطبقات من الدرجات الدافئة — تكوين مريح من الأشكال المنجّدة والنجارة المصممة خصيصًا وضوء الصباح.", cover: "01.jpg", images: ["01.jpg", "02.jpg", "03.jpg", "04.jpg"] },
    { slug: "master-bath",  title: "الحمام الرئيسي",     titleEn: "Master Bathroom",    location: "فيلا القادسية — الرياض", locationEn: "Villa Al Qadsiah — Riyadh", category: "residential",
      descEn: "A spa-like master bathroom in stone and brushed metal, where the rituals of the day begin and end in calm.",
      desc: "حمام رئيسي بروح السبا، بالحجر والمعادن المصقولة، حيث تبدأ طقوس اليوم وتنتهي في هدوء.", cover: "01.jpg", images: ["01.jpg", "02.jpg", "03.jpg"] },
    { slug: "dressing",     title: "غرفة الملابس",       titleEn: "Dressing Room",      location: "فيلا القادسية — الرياض", locationEn: "Villa Al Qadsiah — Riyadh", category: "residential",
      descEn: "A dressing room organised like a boutique — illuminated glass, warm timber and everything in its place.",
      desc: "غرفة ملابس منظمة كبوتيك — زجاج مضيء وخشب دافئ وكل شيء في مكانه.", cover: "01.jpg", images: ["01.jpg", "02.jpg"] },
    { slug: "girl-bed",     title: "غرفة البنات",        titleEn: "Girl's Bedroom",     location: "فيلا القادسية — الرياض", locationEn: "Villa Al Qadsiah — Riyadh", category: "residential",
      descEn: "A girl's bedroom of soft colour and gentle detail, designed to grow with her — playful, calm and entirely her own.",
      desc: "غرفة بنات بألوان ناعمة وتفاصيل رقيقة، صُممت لتكبر معها — مرحة وهادئة وتشبهها تمامًا.", cover: "01.jpg", images: ["01.jpg", "02.jpg", "03.jpg"] },
    { slug: "girl-bath",    title: "حمام البنات",        titleEn: "Girl's Bathroom",    location: "فيلا القادسية — الرياض", locationEn: "Villa Al Qadsiah — Riyadh", category: "residential",
      descEn: "A bright, delicate bathroom for the girls' suite, finished in soft tones with playful yet refined detailing.",
      desc: "حمام مشرق ورقيق لجناح البنات، بدرجات ناعمة وتفاصيل مرحة لكن راقية.", cover: "01.jpg", images: ["01.jpg", "02.jpg", "03.jpg"] },
    { slug: "guest-bath",   title: "حمام الضيوف",        titleEn: "Guest Bathroom",     location: "فيلا القادسية — الرياض", locationEn: "Villa Al Qadsiah — Riyadh", category: "residential",
      descEn: "A guest bathroom that makes a quiet statement — compact, considered and finished to the same standard as the principal rooms.",
      desc: "حمام ضيوف يترك انطباعًا هادئًا — مدمج ومدروس ومشطّب بنفس مستوى الغرف الرئيسية.", cover: "01.jpg", images: ["01.jpg", "02.jpg"] },
    { slug: "roof",         title: "الروف",              titleEn: "Roof Terrace",       location: "فيلا القادسية — الرياض", locationEn: "Villa Al Qadsiah — Riyadh", category: "residential",
      descEn: "The villa's outdoor retreat — a roof terrace for evenings under the sky, with lounge seating, greenery and warm light.",
      desc: "ملاذ الفيلا الخارجي — روف لأمسيات تحت السماء، بجلسات مريحة وخضرة وإضاءة دافئة.", cover: "01.jpg", images: ["01.jpg", "02.jpg", "03.jpg", "04.jpg"] },
    { slug: "royal-hotel",  title: "فندق رويال",         titleEn: "Royal Hotel",        location: "مشروع فندقي",             locationEn: "Hotel Project",              category: "commercial",
      descEn: "A hotel project of layered luxury — guest rooms and public spaces designed for arrival, rest and return.",
      desc: "مشروع فندقي بفخامة متعددة الطبقات — غرف ومساحات عامة صُممت للوصول والراحة والعودة.",  cover: "01.jpg", images: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg", "09.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg"] },
    { slug: "landscape",    title: "الملاذ الخارجي",     titleEn: "The Outdoor Retreat", location: "لاندسكيب فيلا",          locationEn: "Villa Landscape",            category: "residential",
      descEn: "The outdoor retreat: gardens, water and shaded seating composed as a sequence of calm, green rooms.",
      desc: "الملاذ الخارجي: حدائق وماء وجلسات مظللة مرتّبة كسلسلة من الغرف الخضراء الهادئة.", cover: "01.jpg", images: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg"] }
  ]
};
