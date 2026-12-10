(function () {
  const C = window.EVISION_CONFIG;
  const $ = (s) => document.querySelector(s);

  /* ---------- i18n: English is the default, Arabic via toggle ---------- */
  const I18N = {
    en: {
      pageTitle: "E-VISION Interior Designs | Online Interior Design in Egypt & the Gulf",
      pageDesc: "E-VISION Interior Designs: complete 3D interior design for every room, online in Egypt and the Gulf. Start your project today.",
      navPortfolio: "Portfolio", navPackages: "Packages", navServices: "How We Work", navCta: "Start Your Project",
      heroPill: "Limited-time offer",
      heroTitle: "Design Your Entire Home",
      heroSub: "Complete 3D interior design for every room — online in Egypt and the Gulf.",
      heroCta: "Start Your Project", heroCtaGhost: "See Our Work",
      portfolioTitle: "Our Work",
      filterAll: "All", filterResidential: "Residential", filterCommercial: "Commercial & Hotels",
      photosCount: (n) => n + (n === 1 ? " photo" : " photos"),
      servicesTitle: "How We Work",
      step1Title: "Send Us Your Plan",
      step1Text: "Your apartment or villa floor plan, photos of the space, and the style you love.",
      step2Title: "Layout & Concept",
      step2Text: "We prepare the furniture layout and the materials-and-colors board, and agree on them together.",
      step3Title: "3D Design",
      step3Text: "Photorealistic renders of every room from multiple angles.",
      step4Title: "Revisions & Delivery",
      step4Text: "Revisions until it looks exactly right, delivered fully online.",
      packagesTitle: "Design Packages",
      pkgAptTitle: "Apartment Package",
      pkgAptText: "Complete interior design for your apartment, every room included — 3D design, materials, colors and lighting selection, delivered fully online.",
      pkgVillaTitle: "Villa Package",
      pkgVillaText: "Complete interior design for your villa's interior spaces — photorealistic 3D design with one consistent material palette from the entrance to the last room.",
      packagesNote: "Pricing is set after reviewing your plan. Message us and we'll send you a quote.",
      contactTitle: "Start Your Project",
      contactSub: "Leave your details and we'll get back to you within 24 hours.",
      contactLi1: "Available online in Egypt and the Gulf",
      contactLi2: "3D design for every room",
      formName: "Name *", formPhone: "Mobile / WhatsApp *", formCountry: "Country", formCity: "City",
      formUnit: "Unit Type", formArea: "Area (m²)", formDetails: "Additional Details",
      formPlaceholder: "Number of rooms, the style you love, your execution timeline...",
      formSubmit: "Send Request", formSending: "Sending...",
      formErrFields: "Please enter your name and a valid mobile number.",
      formOk: "Request received — we'll contact you soon 🙌",
      formOkWa: "Or message us on WhatsApp now",
      formErrSend: "Something went wrong.",
      formErrWa: "Message us on WhatsApp",
      waFloatText: "Hello E-VISION, I'd like to ask about interior design",
      waAfterForm: (name) => `Hello E-VISION, I'm ${name} and I just sent a design request through the website.`,
      lbClose: "Close", lbPrev: "Previous", lbNext: "Next",
      menuLabel: "Menu"
    },
    ar: {
      pageTitle: "E-VISION Interior Designs | تصميم داخلي أونلاين في مصر والخليج",
      pageDesc: "E-VISION للتصميم الداخلي: تصميم ثلاثي الأبعاد لكل الغرف، أونلاين في مصر ودول الخليج. اطلب تصميمك.",
      navPortfolio: "أعمالنا", navPackages: "الباقات", navServices: "خدماتنا", navCta: "اطلب تصميمك",
      heroPill: "عرض لفترة محدودة",
      heroTitle: "صمّم بيتك بالكامل",
      heroSub: "تصميم داخلي متكامل وثلاثي الأبعاد لكل الغرف — أونلاين في مصر ودول الخليج",
      heroCta: "اطلب تصميمك", heroCtaGhost: "شوف أعمالنا",
      portfolioTitle: "أعمالنا",
      filterAll: "الكل", filterResidential: "سكني", filterCommercial: "تجاري وفندقي",
      photosCount: (n) => n + " صورة",
      servicesTitle: "إزاي بنشتغل",
      step1Title: "تبعتلنا المخطط",
      step1Text: "مخطط الشقة أو الفيلا وصور المكان وذوقك اللي بتحبه.",
      step2Title: "توزيع وفكرة",
      step2Text: "بنجهز توزيع الأثاث وبوردة الخامات والألوان ونتفق عليها.",
      step3Title: "تصميم 3D",
      step3Text: "رندرات واقعية لكل الغرف من أكتر من زاوية.",
      step4Title: "تعديلات وتسليم",
      step4Text: "تعديلات لحد ما توصل للشكل اللي يرضيك، وتسليم أونلاين.",
      packagesTitle: "باقات التصميم",
      pkgAptTitle: "باقة الشقق",
      pkgAptText: "تصميم داخلي متكامل لشقتك بكل غرفها — تصميم 3D لكل الغرف واختيار الخامات والألوان والإضاءة، وتسليم كامل أونلاين.",
      pkgVillaTitle: "باقة الفلل",
      pkgVillaText: "تصميم داخلي متكامل لفيلتك بكل مساحاتها الداخلية — تصميم 3D واقعي وخامات متناسقة من المدخل لآخر غرفة.",
      packagesNote: "التكلفة بتتحدد بعد مراجعة المخطط. ابعتلنا وهنبعتلك عرض السعر.",
      contactTitle: "اطلب تصميمك",
      contactSub: "سيب بياناتك وهنكلمك خلال 24 ساعة.",
      contactLi1: "متاح أونلاين في مصر ودول الخليج",
      contactLi2: "تصميم ثلاثي الأبعاد لكل الغرف",
      formName: "الاسم *", formPhone: "رقم الموبايل / واتساب *", formCountry: "البلد", formCity: "المدينة",
      formUnit: "نوع الوحدة", formArea: "المساحة (م²)", formDetails: "تفاصيل إضافية",
      formPlaceholder: "عدد الغرف، الستايل اللي بتحبه، موعد التنفيذ...",
      formSubmit: "ابعت الطلب", formSending: "جاري الإرسال...",
      formErrFields: "من فضلك اكتب الاسم ورقم موبايل صحيح.",
      formOk: "تم استلام طلبك، هنكلمك قريب 🙌",
      formOkWa: "أو كلمنا على واتساب دلوقتي",
      formErrSend: "حصلت مشكلة في الإرسال.",
      formErrWa: "ابعتلنا على واتساب",
      waFloatText: "أهلاً E-VISION، عايز أستفسر عن التصميم الداخلي",
      waAfterForm: (name) => `أهلاً E-VISION، أنا ${name} وبعتلكم طلب تصميم من الموقع.`,
      lbClose: "إغلاق", lbPrev: "السابق", lbNext: "التالي",
      menuLabel: "القائمة"
    }
  };

  let lang = "en";
  try {
    const saved = localStorage.getItem("evision-lang");
    if (saved === "ar" || saved === "en") lang = saved;
  } catch (e) { /* localStorage unavailable */ }
  const t = () => I18N[lang];

  /* ---------- animations: reveal on scroll ---------- */
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      }), { threshold: 0.15, rootMargin: "0px 0px -40px 0px" })
    : null;
  function observeReveal(el) { io ? io.observe(el) : el.classList.add("is-visible"); }
  document.querySelectorAll("[data-reveal]").forEach(observeReveal);

  /* sticky header shrink */
  const nav = $(".nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 30);
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* hero media: video or Ken Burns slideshow */
  (function heroMedia() {
    const box = $("#heroMedia");
    if (C.heroVideo) {
      box.innerHTML = `<video src="assets/${C.heroVideo}" autoplay muted loop playsinline preload="metadata"></video>`;
      $(".hero").classList.add("has-media");
    } else if (C.heroSlides && C.heroSlides.length) {
      C.heroSlides.forEach((src, i) => {
        const d = document.createElement("div");
        d.className = "hero__slide" + (i === 0 ? " is-active" : "");
        d.style.backgroundImage = `url("assets/${src}")`;
        box.appendChild(d);
      });
      $(".hero").classList.add("has-media");
      const slides = box.children; let i = 0;
      if (slides.length > 1) setInterval(() => {
        slides[i].classList.remove("is-active");
        i = (i + 1) % slides.length;
        slides[i].classList.add("is-active");
      }, 6000);
    }
  })();

  /* ---------- nav ---------- */
  $("#navToggle").addEventListener("click", () => $("#navLinks").classList.toggle("is-open"));
  document.querySelectorAll("#navLinks a").forEach((a) =>
    a.addEventListener("click", () => $("#navLinks").classList.remove("is-open"))
  );
  $("#year").textContent = new Date().getFullYear();

  /* ---------- links ---------- */
  const waBase = "https://wa.me/" + C.whatsappNumber;
  $("#igLink").href = "https://instagram.com/" + C.instagram;

  /* ---------- portfolio: projects + gallery lightbox ---------- */
  const grid = $("#portfolioGrid");
  let activeFilter = "all";
  const projTitle = (p) => (lang === "ar" ? p.title : (p.titleEn || p.title));
  const projLoc = (p) => (lang === "ar" ? p.location : (p.locationEn || p.location));

  function renderPortfolio() {
    grid.innerHTML = "";
    C.projects
      .filter((p) => activeFilter === "all" || p.category === activeFilter)
      .forEach((p) => {
        const card = document.createElement("div");
        card.className = "card";
        card.setAttribute("data-reveal", "");
        card.style.setProperty("--d", (grid.children.length % 3) * 0.12 + "s");
        card.innerHTML =
          `<img src="assets/portfolio/${p.slug}/${p.cover}" alt="${projTitle(p)}" loading="lazy" />` +
          `<span class="card__count">${t().photosCount(p.images.length)}</span>` +
          `<div class="card__info"><h3>${projTitle(p)}</h3><p>${projLoc(p)}</p></div>`;
        card.addEventListener("click", () => openGallery(p, 0));
        grid.appendChild(card);
        observeReveal(card);
      });
  }
  document.querySelectorAll(".filter").forEach((b) =>
    b.addEventListener("click", () => {
      document.querySelectorAll(".filter").forEach((x) => x.classList.remove("is-active"));
      b.classList.add("is-active");
      activeFilter = b.dataset.filter;
      renderPortfolio();
    })
  );

  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.innerHTML =
    '<button class="lb__close">×</button>' +
    '<button class="lb__nav lb__prev">›</button>' +
    '<img alt="" />' +
    '<button class="lb__nav lb__next">‹</button>' +
    '<div class="lb__bar"><span class="lb__title"></span><span class="lb__counter"></span></div>';
  document.body.appendChild(lb);
  const lbImg = lb.querySelector("img");
  let gallery = null, gIndex = 0;
  function showSlide() {
    lbImg.src = `assets/portfolio/${gallery.slug}/${gallery.images[gIndex]}`;
    lbImg.alt = projTitle(gallery);
    lb.querySelector(".lb__title").textContent = projTitle(gallery);
    lb.querySelector(".lb__counter").textContent = (gIndex + 1) + " / " + gallery.images.length;
    const multi = gallery.images.length > 1;
    lb.querySelector(".lb__prev").style.display = multi ? "" : "none";
    lb.querySelector(".lb__next").style.display = multi ? "" : "none";
  }
  function step(d) {
    if (!gallery) return;
    gIndex = (gIndex + d + gallery.images.length) % gallery.images.length;
    showSlide();
  }
  function openGallery(project, index) {
    gallery = project; gIndex = index || 0;
    showSlide();
    lb.classList.add("is-open");
  }
  function closeGallery() { lb.classList.remove("is-open"); gallery = null; }
  lb.querySelector(".lb__close").addEventListener("click", closeGallery);
  lb.querySelector(".lb__prev").addEventListener("click", () => step(-1));
  lb.querySelector(".lb__next").addEventListener("click", () => step(1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeGallery(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") closeGallery();
    else if (e.key === "ArrowLeft") step(lang === "ar" ? 1 : -1);
    else if (e.key === "ArrowRight") step(lang === "ar" ? -1 : 1);
  });

  /* ---------- form selects (labels follow language, values stay Arabic) ---------- */
  const formCountry = $("#formCountry");
  const formUnit = $("#formUnit");
  function fillSelects() {
    const keep = (sel, items) => {
      const v = sel.value;
      sel.innerHTML = "";
      items.forEach((it) => sel.add(new Option(it[lang], it.value)));
      if (v) sel.value = v;
    };
    keep(formCountry, C.countries);
    keep(formUnit, C.unitTypes);
  }

  /* ---------- apply language ---------- */
  function applyLanguage() {
    const dict = t();
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = dict.pageTitle;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", dict.pageDesc);
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    $("#formMessage").placeholder = dict.formPlaceholder;
    $("#navToggle").setAttribute("aria-label", dict.menuLabel);
    $("#langToggleLabel").textContent = lang === "ar" ? "EN" : "عربي";
    $("#waFloat").href = waBase + "?text=" + encodeURIComponent(dict.waFloatText);
    lb.querySelector(".lb__close").setAttribute("aria-label", dict.lbClose);
    lb.querySelector(".lb__prev").setAttribute("aria-label", dict.lbPrev);
    lb.querySelector(".lb__next").setAttribute("aria-label", dict.lbNext);
    fillSelects();
    renderPortfolio();
    if (gallery) showSlide();
  }
  $("#langToggle").addEventListener("click", () => {
    lang = lang === "ar" ? "en" : "ar";
    try { localStorage.setItem("evision-lang", lang); } catch (e) { /* ignore */ }
    applyLanguage();
  });
  applyLanguage();

  /* ---------- lead form -> Google Sheet ---------- */
  const form = $("#leadForm"), msg = $("#formMsg"), btn = $("#submitBtn");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    msg.className = "form__msg"; msg.textContent = "";
    const fd = new FormData(form);
    if (fd.get("website")) return; // honeypot (spam)
    const name = (fd.get("name") || "").trim(), phone = (fd.get("phone") || "").trim();
    if (!name || phone.replace(/\D/g, "").length < 8) {
      msg.className = "form__msg err";
      msg.textContent = t().formErrFields;
      return;
    }
    fd.delete("website");
    fd.set("page", location.href);
    fd.set("lang", lang);

    btn.disabled = true; btn.textContent = t().formSending;
    try {
      if (!C.sheetEndpoint) throw new Error("no-endpoint");
      await fetch(C.sheetEndpoint, { method: "POST", mode: "no-cors", body: new URLSearchParams(fd) });
      const waText = encodeURIComponent(t().waAfterForm(name));
      msg.className = "form__msg ok";
      msg.innerHTML = `${t().formOk}<br><a href="${waBase}?text=${waText}" target="_blank" rel="noopener">${t().formOkWa}</a>`;
      form.reset();
    } catch (err) {
      console.error(err);
      msg.className = "form__msg err";
      msg.innerHTML = `${t().formErrSend} <a href="${waBase}" target="_blank" rel="noopener">${t().formErrWa}</a>`;
    } finally {
      btn.disabled = false; btn.textContent = t().formSubmit;
    }
  });
})();
