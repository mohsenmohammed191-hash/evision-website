/* =========================================================
   E-VISION — إعدادات الموقع (عدّل هنا بس)
   ========================================================= */
window.EVISION_CONFIG = {
  // رقم واتساب (للزرار العائم وبعد إرسال الفورم) — بالصيغة الدولية من غير + أو مسافات
  // مثال مصر: 201001234567   /  مثال السعودية: 966501234567
  whatsappNumber: "201025048784",

  // لينك Google Apps Script Web App (بينتهي بـ /exec) — الليدز بتتسجل في جوجل شيت
  // خطوات الحصول عليه في ملف SETUP.md
  sheetEndpoint: "https://script.google.com/macros/s/AKfycbwN9tPvHrFWi7PQnh_l5PVhoNnR5ALtSj40wYJGPw5AFE7K0iBcqkIPLo-ueUGfFvdYhw/exec",

  instagram: "evisiondesign.studio",

  // خلفية الهيرو المتحركة (اختياري):
  // heroVideo: فيديو MP4 قصير صامت (مثلاً واك ثرو رندر) في assets/ — له الأولوية
  // heroSlides: صور رندرات بتتبدل بحركة زووم بطيئة لو مفيش فيديو
  heroVideo: "",            // مثال: "hero.mp4"
  heroSlides: ["portfolio/majlis.jpg", "portfolio/lobby.jpg", "portfolio/master-bed.jpg", "portfolio/roof.jpg"],

  // أسعار الحاسبة (اقتراح مبدئي — عدّلها براحتك)
  pricing: {
    EG:   { label: "مصر",                  currency: "جنيه",  ratePerM2: 150, minPrice: 15000 },
    SA:   { label: "السعودية",             currency: "ريال",  ratePerM2: 35,  minPrice: 3500 },
    GULF: { label: "باقي دول الخليج",       currency: "دولار", ratePerM2: 10,  minPrice: 1000 }
  },

  // العرض الحالي (مصر بس). خليه active: false لما العرض يخلص
  offer: {
    active: true,
    country: "EG",
    maxArea: 300,      // العرض لحد 300 م²
    price: 30000,      // سعر العرض
    oldPrice: 50000    // السعر قبل العرض
  },

  // معرض الأعمال: حط الصور في assets/portfolio/ واكتب اسم الملف هنا
  // سيب image فاضية لحد ما تضيف الصورة (هيظهر مكانها كارت مؤقت)
  portfolio: [
    { title: "ريسبشن فيلا",        location: "الرياض",   category: "residential", image: "majlis.jpg" },
    { title: "واجهة فندق Royal Hotel", location: "فندقي", category: "commercial",  image: "royal-exterior.jpg" },
    { title: "ريسبشن فندق Royal Hotel", location: "فندقي", category: "commercial",  image: "royal-reception.jpg" },
    { title: "لوبي فندق Royal Hotel",  location: "فندقي", category: "commercial",  image: "royal-lobby.jpg" },
    { title: "جناح فندق Royal Hotel",  location: "فندقي", category: "commercial",  image: "royal-room.jpg" },
    { title: "لاندسكيب فيلا — مسبح",   location: "سكني",  category: "residential", image: "landscape-pool.jpg" },
    { title: "لاندسكيب — جلسة خارجية", location: "سكني",  category: "residential", image: "landscape-pergola.jpg" },
    { title: "لاندسكيب — حائط مائي",   location: "سكني",  category: "residential", image: "landscape-water.jpg" },
    { title: "مجلس نساء",          location: "الرياض",   category: "residential", image: "women.jpg" },
    { title: "غرفة طعام",          location: "الرياض",   category: "residential", image: "dining.jpg" },
    { title: "غرفة نوم رئيسية",     location: "القاهرة",  category: "residential", image: "master-bed.jpg" },
    { title: "حمام رئيسي",         location: "الرياض",   category: "residential", image: "master-bath.jpg" },
    { title: "غرفة ملابس",         location: "الرياض",   category: "residential", image: "dressing.jpg" },
    { title: "غرفة بنات",          location: "الرياض",   category: "residential", image: "girl.jpg" },
    { title: "لوبي فندق",           location: "السعودية", category: "commercial",  image: "hotel-lobby.jpg" },
    { title: "مطبخ مفتوح",          location: "الشيخ زايد", category: "residential", image: "open-kitchen.jpg" },
    { title: "غرفة فندقية توين",    location: "السعودية", category: "commercial",  image: "twin-room.jpg" },
    { title: "ليفينج تاون هاوس",    location: "التجمع",   category: "residential", image: "living.jpg" }
  ]
};
