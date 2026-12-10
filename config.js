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
    { slug: "majlis-men",   title: "مجلس الرجال",        titleEn: "Men's Majlis",       location: "فيلا القادسية — الرياض", locationEn: "Villa Al Qadsiah — Riyadh", category: "residential", cover: "01.jpg", images: ["01.jpg", "02.jpg", "03.jpg", "04.jpg"] },
    { slug: "majlis-women", title: "مجلس النساء",        titleEn: "Women's Majlis",     location: "فيلا القادسية — الرياض", locationEn: "Villa Al Qadsiah — Riyadh", category: "residential", cover: "01.jpg", images: ["01.jpg", "02.jpg", "03.jpg"] },
    { slug: "living",       title: "غرفة المعيشة",       titleEn: "Living Room",        location: "فيلا القادسية — الرياض", locationEn: "Villa Al Qadsiah — Riyadh", category: "residential", cover: "01.jpg", images: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg"] },
    { slug: "dining",       title: "غرفة الطعام",        titleEn: "Dining Room",        location: "فيلا القادسية — الرياض", locationEn: "Villa Al Qadsiah — Riyadh", category: "residential", cover: "01.jpg", images: ["01.jpg", "02.jpg"] },
    { slug: "lobby",        title: "اللوبي والسلّم",     titleEn: "Lobby & Staircase",  location: "فيلا القادسية — الرياض", locationEn: "Villa Al Qadsiah — Riyadh", category: "residential", cover: "01.jpg", images: ["01.jpg", "02.jpg"] },
    { slug: "master-bed",   title: "غرفة النوم الرئيسية", titleEn: "Master Bedroom",     location: "فيلا القادسية — الرياض", locationEn: "Villa Al Qadsiah — Riyadh", category: "residential", cover: "01.jpg", images: ["01.jpg", "02.jpg", "03.jpg", "04.jpg"] },
    { slug: "master-bath",  title: "الحمام الرئيسي",     titleEn: "Master Bathroom",    location: "فيلا القادسية — الرياض", locationEn: "Villa Al Qadsiah — Riyadh", category: "residential", cover: "01.jpg", images: ["01.jpg", "02.jpg", "03.jpg"] },
    { slug: "dressing",     title: "غرفة الملابس",       titleEn: "Dressing Room",      location: "فيلا القادسية — الرياض", locationEn: "Villa Al Qadsiah — Riyadh", category: "residential", cover: "01.jpg", images: ["01.jpg", "02.jpg"] },
    { slug: "girl-bed",     title: "غرفة البنات",        titleEn: "Girl's Bedroom",     location: "فيلا القادسية — الرياض", locationEn: "Villa Al Qadsiah — Riyadh", category: "residential", cover: "01.jpg", images: ["01.jpg", "02.jpg", "03.jpg"] },
    { slug: "girl-bath",    title: "حمام البنات",        titleEn: "Girl's Bathroom",    location: "فيلا القادسية — الرياض", locationEn: "Villa Al Qadsiah — Riyadh", category: "residential", cover: "01.jpg", images: ["01.jpg", "02.jpg", "03.jpg"] },
    { slug: "guest-bath",   title: "حمام الضيوف",        titleEn: "Guest Bathroom",     location: "فيلا القادسية — الرياض", locationEn: "Villa Al Qadsiah — Riyadh", category: "residential", cover: "01.jpg", images: ["01.jpg", "02.jpg"] },
    { slug: "roof",         title: "الروف",              titleEn: "Roof Terrace",       location: "فيلا القادسية — الرياض", locationEn: "Villa Al Qadsiah — Riyadh", category: "residential", cover: "01.jpg", images: ["01.jpg", "02.jpg", "03.jpg", "04.jpg"] },
    { slug: "royal-hotel",  title: "فندق رويال",         titleEn: "Royal Hotel",        location: "مشروع فندقي",             locationEn: "Hotel Project",              category: "commercial",  cover: "01.jpg", images: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg", "09.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg"] },
    { slug: "landscape",    title: "الملاذ الخارجي",     titleEn: "The Outdoor Retreat", location: "لاندسكيب فيلا",          locationEn: "Villa Landscape",            category: "residential", cover: "01.jpg", images: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg"] }
  ]
};
