# موقع E-VISION — خطوات التشغيل

## الملفات
- `index.html` الصفحة · `styles.css` الشكل · `script.js` البرمجة
- `config.js` ← **كل اللي هتعدّله هنا**: رقم الواتساب، لينك الشيت، أسعار الحاسبة، العرض، صور الأعمال
- `google-apps-script.gs` ← كود ربط جوجل شيت
- `assets/logo.png` اللوجو · `assets/portfolio/` حط صور أعمالك هنا

## 1) ربط الفورم بجوجل شيت (5 دقايق)
1. افتح [sheets.new](https://sheets.new) واعمل شيت جديد وسمّيه مثلاً "E-VISION Leads".
2. من فوق: **Extensions ← Apps Script**.
3. امسح أي كود موجود، والصق محتوى `google-apps-script.gs` كله، واعمل Save.
4. **Deploy ← New deployment** ← من الترس اختار **Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
5. اضغط Deploy ← وافق على الصلاحيات (Advanced ← Go to project ← Allow).
6. انسخ **Web app URL** (بينتهي بـ `/exec`) وحطه في `config.js` في `sheetEndpoint`.
7. افتح الموقع وجرب تبعت الفورم ← المفروض صف جديد يظهر في تاب **Leads**.

> لو عدلت الكود بعدين: Deploy ← Manage deployments ← Edit ← Version: New version (عشان اللينك يفضل زي ما هو).
> عايز إيميل مع كل ليد؟ اكتب إيميلك في `NOTIFY_EMAIL` جوه الكود.

## 2) إضافة صور الأعمال
- حط الصور في `assets/portfolio/` (يفضل JPG/WebP، عرض ~1600px، أقل من 500KB للصورة).
- في `config.js` اكتب اسم الملف في `image`، مثال: `image: "villa-reception.jpg"`.
- `category`: `residential` (سكني) أو `commercial` (تجاري/فندقي).

## 3) الرفع أونلاين (مجاني)
- **Netlify Drop**: ادخل [app.netlify.com/drop](https://app.netlify.com/drop) واسحب فولدر `website` كله ← هيديك لينك فوراً. وتقدر تربط دومين بعدين.
- أو **GitHub Pages / Cloudflare Pages** لو عندك ريبو.

## 4) أسعار الحاسبة
في `config.js` ← `pricing`: سعر المتر والحد الأدنى لكل بلد. و`offer` للعرض الحالي (خلي `active: false` لما يخلص).
