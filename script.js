(function () {
  const C = window.EVISION_CONFIG;
  const $ = (s) => document.querySelector(s);

  /* ---------- i18n: English is the default, Arabic via toggle ---------- */
  const I18N = {
    en: {
      pageTitle: "E-VISION Interior Designs | Online Interior Design in Egypt & the Gulf",
      pageDesc: "E-VISION Interior Designs: complete 3D interior design for every room, online in Egypt and the Gulf. Start your project today.",
      navWork: "Work", navStudio: "Studio", navServices: "Services", navProcess: "Process",
      navPackages: "Packages", navCta: "Start Your Project",
      heroEyebrow: "Interior Design Studio — Egypt · KSA · UAE",
      heroLine1: "Design", heroLine2: "your entire", heroLine3: "Home",
      heroSub: "Complete 3D interior design for every room — crafted online, delivered anywhere in Egypt and the Gulf.",
      heroCta: "Start Your Project", heroCtaGhost: "Explore Our Work",
      studioEyebrow: "The Studio",
      studioTitle1: "Spaces that tell", studioTitle2: "your story",
      studioText1: "E-VISION is an interior design studio working across Egypt, Saudi Arabia and the UAE. We design complete homes — villas, apartments and hotels — entirely online, from the first layout to the final photorealistic render of every room.",
      studioText2: "Every project begins with listening: how you live, what you love, and the character of the space itself. The result is interiors of quiet luxury — considered materials, composed light, and details that feel personal from the first moment.",
      statDays: "Days to full delivery", statRevisions: "Revision rounds included",
      statMarkets: "Markets — Egypt, KSA, UAE", statOnline: "Online, wherever you are",
      workEyebrow: "Portfolio", workTitle1: "Selected", workTitle2: "work",
      filterAll: "All", filterResidential: "Residential", filterCommercial: "Commercial & Hotels",
      viewProject: "View Project",
      servicesEyebrow: "What We Do", servicesTitle1: "Explore", servicesTitle2: "services",
      srv1Title: "Interior Design",
      srv1Text: "Complete interior design for villas, apartments and hotels — every room composed as part of one coherent whole, and presented in photorealistic 3D from multiple angles.",
      srv2Title: "Space Planning & Layout",
      srv2Text: "Furniture layouts studied against how you actually live — circulation, proportions and daily rituals — agreed with you before a single render is made.",
      srv3Title: "Materials, Colour & Lighting",
      srv3Text: "A curated palette of stone, timber, fabric and light for the whole home — mood boards you approve first, so every finish belongs together.",
      srv4Title: "Bespoke Furniture & Styling",
      srv4Text: "Wardrobes, TV walls, kitchens and dressing rooms designed as bespoke joinery, finished with the styling details that make a space feel lived in.",
      processEyebrow: "How We Work", processTitle1: "A refined", processTitle2: "process",
      stage1Title: "Discovery",
      stage1Text: "Every project begins with understanding. Send us your floor plan, photos of the space and the style you love — we listen deeply before a single line is drawn.",
      stage2Title: "Concept",
      stage2Text: "We translate your vision into layout and atmosphere: furniture planning and a materials-and-colours board, refined with you until it feels right.",
      stage3Title: "Design",
      stage3Text: "The vision becomes tangible — photorealistic 3D renders of every room from multiple angles, with every finish, fabric and light considered.",
      stage4Title: "Delivery",
      stage4Text: "Three revision rounds, then full online delivery within 15 days of approving the mood board — a home ready to be built, exactly as you saw it.",
      packagesEyebrow: "Packages", packagesTitle1: "Design", packagesTitle2: "packages",
      pkgAptTitle: "Apartment Package",
      pkgAptText: "Complete interior design for your apartment, every room included — 3D design, materials, colors and lighting selection, delivered fully online.",
      pkgVillaTitle: "Villa Package",
      pkgVillaText: "Complete interior design for your villa's interior spaces — photorealistic 3D design with one consistent material palette from the entrance to the last room.",
      pkgCta: "Request a quote",
      packagesNote: "Pricing is set after reviewing your plan. Message us and we'll send you a quote.",
      ctaTitle1: "Start your", ctaTitle2: "creative journey",
      ctaBtn: "Start Your Project",
      contactEyebrow: "Contact", contactTitle1: "Tell us about", contactTitle2: "your project",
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
      pvNext: "Next Project", pvClose: "Close",
      footerMarkets: "Egypt · Saudi Arabia · UAE",
      menuLabel: "Menu"
    },
    ar: {
      pageTitle: "E-VISION Interior Designs | تصميم داخلي أونلاين في مصر والخليج",
      pageDesc: "E-VISION للتصميم الداخلي: تصميم ثلاثي الأبعاد لكل الغرف، أونلاين في مصر ودول الخليج. اطلب تصميمك.",
      navWork: "أعمالنا", navStudio: "الاستوديو", navServices: "خدماتنا", navProcess: "طريقة الشغل",
      navPackages: "الباقات", navCta: "اطلب تصميمك",
      heroEyebrow: "استوديو تصميم داخلي — مصر · السعودية · الإمارات",
      heroLine1: "صمّم", heroLine2: "بيتك", heroLine3: "بالكامل",
      heroSub: "تصميم داخلي متكامل وثلاثي الأبعاد لكل الغرف — أونلاين بالكامل، ويصلك أينما كنت في مصر والخليج.",
      heroCta: "اطلب تصميمك", heroCtaGhost: "شوف أعمالنا",
      studioEyebrow: "الاستوديو",
      studioTitle1: "مساحات تحكي", studioTitle2: "قصتك",
      studioText1: "E-VISION استوديو تصميم داخلي يعمل في مصر والسعودية والإمارات. نصمم بيوتًا كاملة — فلل وشقق وفنادق — أونلاين بالكامل، من أول توزيع للأثاث حتى آخر رندر واقعي لكل غرفة.",
      studioText2: "كل مشروع يبدأ بالإصغاء: كيف تعيش، وما الذي تحبه، وروح المكان نفسه. والنتيجة مساحات بفخامة هادئة — خامات مدروسة وضوء مرسوم وتفاصيل تشبهك من أول لحظة.",
      statDays: "يوم للتسليم الكامل", statRevisions: "جولات تعديل مشمولة",
      statMarkets: "أسواق — مصر والسعودية والإمارات", statOnline: "أونلاين، أينما كنت",
      workEyebrow: "أعمالنا", workTitle1: "مختارات من", workTitle2: "أعمالنا",
      filterAll: "الكل", filterResidential: "سكني", filterCommercial: "تجاري وفندقي",
      viewProject: "شوف المشروع",
      servicesEyebrow: "خدماتنا", servicesTitle1: "اكتشف", servicesTitle2: "خدماتنا",
      srv1Title: "التصميم الداخلي",
      srv1Text: "تصميم داخلي متكامل للفلل والشقق والفنادق — كل غرفة جزء من كلٍّ متناسق، وتُعرض برندرات ثلاثية الأبعاد واقعية من زوايا متعددة.",
      srv2Title: "توزيع المساحات والأثاث",
      srv2Text: "توزيع أثاث مدروس على طريقة حياتك الفعلية — حركة ونسب وطقوس يومية — نتفق عليه معك قبل أي رندر.",
      srv3Title: "الخامات والألوان والإضاءة",
      srv3Text: "لوحة مختارة بعناية من الحجر والخشب والقماش والضوء للبيت كله — مود بورد تعتمده أولًا، فتنتمي كل التشطيبات لبعضها.",
      srv4Title: "الأثاث المصمم والتنسيق",
      srv4Text: "دواليب وحيطان تلفزيون ومطابخ وغرف ملابس تُصمم كنجارة خاصة، وتُستكمل بتفاصيل التنسيق التي تجعل المكان حيًا.",
      processEyebrow: "طريقة الشغل", processTitle1: "رحلة", processTitle2: "مدروسة",
      stage1Title: "الاكتشاف",
      stage1Text: "كل مشروع يبدأ بالفهم. ابعتلنا مخططك وصور المكان والستايل الذي تحبه — نصغي بعمق قبل أن يُرسم أي خط.",
      stage2Title: "الفكرة",
      stage2Text: "نترجم رؤيتك إلى توزيع وأجواء: توزيع أثاث وبوردة خامات وألوان، نطوّرها معك حتى تشعر أنها صارت لك.",
      stage3Title: "التصميم",
      stage3Text: "تصبح الرؤية ملموسة — رندرات ثلاثية الأبعاد واقعية لكل غرفة من زوايا متعددة، بكل تشطيب وقماش وضوء مدروس.",
      stage4Title: "التسليم",
      stage4Text: "ثلاث جولات تعديل، ثم تسليم كامل أونلاين خلال 15 يومًا من اعتماد المود بورد — بيت جاهز للتنفيذ، كما رأيته تمامًا.",
      packagesEyebrow: "الباقات", packagesTitle1: "باقات", packagesTitle2: "التصميم",
      pkgAptTitle: "باقة الشقق",
      pkgAptText: "تصميم داخلي متكامل لشقتك بكل غرفها — تصميم 3D لكل الغرف واختيار الخامات والألوان والإضاءة، وتسليم كامل أونلاين.",
      pkgVillaTitle: "باقة الفلل",
      pkgVillaText: "تصميم داخلي متكامل لفيلتك بكل مساحاتها الداخلية — تصميم 3D واقعي وخامات متناسقة من المدخل لآخر غرفة.",
      pkgCta: "اطلب عرض سعر",
      packagesNote: "التكلفة بتتحدد بعد مراجعة المخطط. ابعتلنا وهنبعتلك عرض السعر.",
      ctaTitle1: "ابدأ", ctaTitle2: "رحلتك الإبداعية",
      ctaBtn: "اطلب تصميمك",
      contactEyebrow: "تواصل معنا", contactTitle1: "كلمنا عن", contactTitle2: "مشروعك",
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
      pvNext: "المشروع التالي", pvClose: "إغلاق",
      footerMarkets: "مصر · السعودية · الإمارات",
      menuLabel: "القائمة"
    }
  };

  let lang = "en";
  try {
    const saved = localStorage.getItem("evision-lang");
    if (saved === "ar" || saved === "en") lang = saved;
  } catch (e) { /* localStorage unavailable */ }
  const t = () => I18N[lang];

  /* ---------- reveal on scroll ---------- */
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" })
    : null;
  function observeReveal(el) { io ? io.observe(el) : el.classList.add("is-visible"); }
  document.querySelectorAll("[data-reveal]").forEach(observeReveal);

  /* ---------- header state ---------- */
  const nav = $(".nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 60);
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- hero slideshow ---------- */
  (function heroMedia() {
    const box = $("#heroMedia");
    const slides = (C.heroSlides && C.heroSlides.length) ? C.heroSlides : [];
    slides.forEach((src, i) => {
      const d = document.createElement("div");
      d.className = "hero__slide" + (i === 0 ? " is-active" : "");
      d.style.backgroundImage = `url("assets/${src}")`;
      box.appendChild(d);
    });
    if (slides.length > 1) {
      let i = 0;
      setInterval(() => {
        box.children[i].classList.remove("is-active");
        i = (i + 1) % slides.length;
        box.children[i].classList.add("is-active");
      }, 6500);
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

  /* ---------- portfolio: editorial grid + project story ---------- */
  const grid = $("#portfolioGrid");
  let activeFilter = "all";
  const projTitle = (p) => (lang === "ar" ? p.title : (p.titleEn || p.title));
  const projLoc = (p) => (lang === "ar" ? p.location : (p.locationEn || p.location));
  const projDesc = (p) => (lang === "ar" ? (p.desc || "") : (p.descEn || p.desc || ""));
  const visibleProjects = () =>
    C.projects.filter((p) => activeFilter === "all" || p.category === activeFilter);

  function renderPortfolio() {
    grid.innerHTML = "";
    visibleProjects().forEach((p) => {
      const card = document.createElement("article");
      card.className = "project-card";
      card.setAttribute("data-reveal", "");
      card.innerHTML =
        `<div class="project-card__media">` +
          `<img src="assets/portfolio/${p.slug}/${p.cover}" alt="${projTitle(p)}" loading="lazy" />` +
          `<span class="project-card__view">${t().viewProject}</span>` +
        `</div>` +
        `<div class="project-card__info"><h3>${projTitle(p)}</h3><p>${projLoc(p)}</p></div>`;
      card.addEventListener("click", () => openProject(p));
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

  /* project story overlay */
  const pv = $("#projectView");
  let currentProject = null;
  function openProject(p) {
    currentProject = p;
    $("#pvHeroImg").src = `assets/portfolio/${p.slug}/${p.cover}`;
    $("#pvHeroImg").alt = projTitle(p);
    $("#pvLocation").textContent = projLoc(p);
    $("#pvTitle").textContent = projTitle(p);
    $("#pvDesc").textContent = projDesc(p);
    const gal = $("#pvGallery");
    gal.innerHTML = "";
    p.images.forEach((img) => {
      const fig = document.createElement("figure");
      fig.innerHTML = `<img src="assets/portfolio/${p.slug}/${img}" alt="${projTitle(p)}" loading="lazy" />`;
      gal.appendChild(fig);
    });
    const list = visibleProjects();
    const next = list[(list.indexOf(p) + 1) % list.length];
    const nextBtn = $("#pvNextBtn");
    nextBtn.textContent = projTitle(next);
    nextBtn.onclick = () => { openProject(next); $("#pvScroll").scrollTop = 0; };
    pv.classList.add("is-open");
    pv.setAttribute("aria-hidden", "false");
    document.body.classList.add("pv-open");
    $("#pvScroll").scrollTop = 0;
  }
  function closeProject() {
    pv.classList.remove("is-open");
    pv.setAttribute("aria-hidden", "true");
    document.body.classList.remove("pv-open");
    currentProject = null;
  }
  $("#pvClose").addEventListener("click", closeProject);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && pv.classList.contains("is-open")) closeProject();
  });

  /* ---------- form selects ---------- */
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
    $("#pvClose").setAttribute("aria-label", dict.pvClose);
    $("#langToggleLabel").textContent = lang === "ar" ? "EN" : "عربي";
    $("#waFloat").href = waBase + "?text=" + encodeURIComponent(dict.waFloatText);
    $("#waLink").href = waBase + "?text=" + encodeURIComponent(dict.waFloatText);
    fillSelects();
    renderPortfolio();
    if (currentProject) openProject(currentProject);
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
