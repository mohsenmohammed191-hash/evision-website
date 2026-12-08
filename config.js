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

  // عرض الإمارات (لفترة محدودة)
  offerUAE: {
    active: true,
    price: 4500,
    oldPrice: 6000,
    currency: "درهم",
    maxArea: 300
  },

  // معرض الأعمال: كل مشروع فولدر في assets/portfolio/<slug>/ وصوره مرقمة 01.jpg, 02.jpg, ...
  // cover = أول صورة في images، والضغط على الكارت بيفتح معرض المشروع كامل
  projects: [
    { slug: "majlis-men",   title: "مجلس الرجال",        location: "فيلا القادسية — الرياض", category: "residential", cover: "01.jpg", images: ["01.jpg", "02.jpg", "03.jpg", "04.jpg"] },
    { slug: "majlis-women", title: "مجلس النساء",        location: "فيلا القادسية — الرياض", category: "residential", cover: "01.jpg", images: ["01.jpg", "02.jpg", "03.jpg"] },
    { slug: "living",       title: "غرفة المعيشة",       location: "فيلا القادسية — الرياض", category: "residential", cover: "01.jpg", images: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg"] },
    { slug: "dining",       title: "غرفة الطعام",        location: "فيلا القادسية — الرياض", category: "residential", cover: "01.jpg", images: ["01.jpg", "02.jpg"] },
    { slug: "lobby",        title: "اللوبي والسلّم",     location: "فيلا القادسية — الرياض", category: "residential", cover: "01.jpg", images: ["01.jpg", "02.jpg"] },
    { slug: "master-bed",   title: "غرفة النوم الرئيسية", location: "فيلا القادسية — الرياض", category: "residential", cover: "01.jpg", images: ["01.jpg", "02.jpg", "03.jpg", "04.jpg"] },
    { slug: "master-bath",  title: "الحمام الرئيسي",     location: "فيلا القادسية — الرياض", category: "residential", cover: "01.jpg", images: ["01.jpg", "02.jpg", "03.jpg"] },
    { slug: "dressing",     title: "غرفة الملابس",       location: "فيلا القادسية — الرياض", category: "residential", cover: "01.jpg", images: ["01.jpg", "02.jpg"] },
    { slug: "girl-bed",     title: "غرفة البنات",        location: "فيلا القادسية — الرياض", category: "residential", cover: "01.jpg", images: ["01.jpg", "02.jpg", "03.jpg"] },
    { slug: "girl-bath",    title: "حمام البنات",        location: "فيلا القادسية — الرياض", category: "residential", cover: "01.jpg", images: ["01.jpg", "02.jpg", "03.jpg"] },
    { slug: "guest-bath",   title: "حمام الضيوف",        location: "فيلا القادسية — الرياض", category: "residential", cover: "01.jpg", images: ["01.jpg", "02.jpg"] },
    { slug: "roof",         title: "الروف",              location: "فيلا القادسية — الرياض", category: "residential", cover: "01.jpg", images: ["01.jpg", "02.jpg", "03.jpg", "04.jpg"] },
    { slug: "royal-hotel",  title: "فندق رويال",         location: "مشروع فندقي",             category: "commercial",  cover: "01.jpg", images: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg", "09.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg"] },
    { slug: "landscape",    title: "الملاذ الخارجي",     location: "لاندسكيب فيلا",           category: "residential", cover: "01.jpg", images: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg"] }
  ]
};
