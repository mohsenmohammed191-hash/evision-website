(function () {
  const C = window.EVISION_CONFIG;
  const $ = (s) => document.querySelector(s);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- i18n: English site, Arabic via footer toggle ---------- */
  const I18N = {
    en: {
      pageTitle: "E-VISION Interior Designs | Luxury Interior Design in Egypt & the Gulf",
      pageDesc: "E-VISION Interior Designs: luxury, modern and timeless interiors — complete 3D design for villas, apartments and hotels, online in Egypt and the Gulf.",
      navHome: "Home", navProjects: "Projects", navAbout: "About", navContact: "Contact", navRequest: "Make Request",
      heroEyebrow: "Interior Design Studio — Egypt · KSA · UAE",
      heroMore: "View Project",
      metaLocation: "Location", metaType: "Type", metaScope: "Scope",
      typeResidential: "Residential", typeCommercial: "Commercial & Hotel",
      scopeFull: "Full Interior Design",
      aboutEyebrow: "About E-Vision",
      aboutTitle: "Crafting Extraordinary Homes, Room by Room",
      aboutText1: "E-VISION is an interior design studio working across Egypt, Saudi Arabia and the UAE. We design complete homes — villas, apartments and hotels — entirely online, from the first layout to the final photorealistic render of every room.",
      aboutText2: "Every project begins with listening: how you live, what you love, and the character of the space itself. The result is interiors of quiet luxury — considered materials, composed light, and details that feel personal from the first moment.",
      statDays: "Days to full delivery", statRevisions: "Revision rounds", statOnline: "Online, anywhere",
      aboutCta: "Make Request",
      projectsTitle: "Our Projects",
      projectsSub: "Explore E-Vision's projects of luxurious and innovative interior designs. Each project reflects our commitment to craftsmanship, creativity, and excellence.",
      servicesEyebrow: "What We Do",
      servicesTitle: "Redefining Luxury Interior Design",
      srv1Title: "Interior Design",
      srv1Text: "Complete interior design for villas, apartments and hotels — every room composed as part of one coherent whole, presented in photorealistic 3D from multiple angles.",
      srv2Title: "Space Planning & Layout",
      srv2Text: "Furniture layouts studied against how you actually live — circulation, proportions and daily rituals — agreed with you before a single render is made.",
      srv3Title: "Materials, Colour & Lighting",
      srv3Text: "A curated palette of stone, timber, fabric and light for the whole home — mood boards you approve first, so every finish belongs together.",
      srv4Title: "Bespoke Furniture & Styling",
      srv4Text: "Wardrobes, TV walls, kitchens and dressing rooms designed as bespoke joinery, finished with the styling details that make a space feel lived in.",
      processTitle: "A Refined Process",
      stage1Title: "Discovery", stage1Text: "Send us your floor plan, photos of the space and the style you love — we listen deeply before a single line is drawn.",
      stage2Title: "Concept", stage2Text: "Layout and atmosphere: furniture planning and a materials-and-colours board, refined with you until it feels right.",
      stage3Title: "Design", stage3Text: "Photorealistic 3D renders of every room from multiple angles, with every finish, fabric and light considered.",
      stage4Title: "Delivery", stage4Text: "Three revision rounds, then full online delivery within 15 days of approving the mood board.",
      pkgAptTitle: "Apartment Package",
      pkgAptText: "Complete interior design for your apartment, every room included — 3D design, materials, colors and lighting selection, delivered fully online.",
      pkgVillaTitle: "Villa Package",
      pkgVillaText: "Complete interior design for your villa's interior spaces — photorealistic 3D design with one consistent material palette from the entrance to the last room.",
      pkgCta: "Request a quote",
      packagesNote: "Pricing is set after reviewing your plan. Message us and we'll send you a quote.",
      ctaTitle: "Let's design your space", ctaSub: "Schedule a meeting with us", ctaBtn: "Contact Us",
      contactEyebrow: "Contact", contactTitle: "Tell Us About Your Project",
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
      formErrSend: "Something went wrong.", formErrWa: "Message us on WhatsApp",
      waFloatText: "Hello E-VISION, I'd like to ask about interior design",
      waAfterForm: (name) => `Hello E-VISION, I'm ${name} and I just sent a design request through the website.`,
      footerTagline: "Luxury, modern & timeless interiors — designed online in Egypt and the Gulf.",
      footerLinks: "Our Links", footerContact: "Contact",
      footerMarkets: "Egypt · Saudi Arabia · UAE", footerOnline: "Fully online studio",
      pvBrief: "The Brief", pvApproach: "The Approach", pvDetails: "The Details",
      pvNext: "Next Project", pvClose: "Close", menuLabel: "Menu",
      briefText: (p) => `The brief for ${p.title} called for a space of quiet luxury — generous in proportion, calm in palette, and composed around the way the family truly lives, in ${p.location}.`,
      approachText: (p) => `We began with layout and light, then layered materials, bespoke joinery and styling until every angle of ${p.title} belonged to one coherent whole.`,
      detailsText: (p) => `Stone, timber, fabric and brushed metal were curated as a single palette, with lighting designed in layers — so ${p.title} feels considered from the first moment to the last detail.`
    },
    ar: {
      pageTitle: "E-VISION Interior Designs | تصميم داخلي فاخر في مصر والخليج",
      pageDesc: "E-VISION للتصميم الداخلي: مساحات فاخرة وعصرية وخالدة — تصميم ثلاثي الأبعاد متكامل للفلل والشقق والفنادق، أونلاين في مصر والخليج.",
      navHome: "الرئيسية", navProjects: "المشاريع", navAbout: "عن الاستوديو", navContact: "تواصل", navRequest: "اطلب تصميمك",
      heroEyebrow: "استوديو تصميم داخلي — مصر · السعودية · الإمارات",
      heroMore: "شوف المشروع",
      metaLocation: "الموقع", metaType: "النوع", metaScope: "النطاق",
      typeResidential: "سكني", typeCommercial: "تجاري وفندقي",
      scopeFull: "تصميم داخلي متكامل",
      aboutEyebrow: "عن E-Vision",
      aboutTitle: "نصنع بيوتًا استثنائية، غرفة بعد غرفة",
      aboutText1: "E-VISION استوديو تصميم داخلي يعمل في مصر والسعودية والإمارات. نصمم بيوتًا كاملة — فلل وشقق وفنادق — أونلاين بالكامل، من أول توزيع للأثاث حتى آخر رندر واقعي لكل غرفة.",
      aboutText2: "كل مشروع يبدأ بالإصغاء: كيف تعيش، وما الذي تحبه، وروح المكان نفسه. والنتيجة مساحات بفخامة هادئة — خامات مدروسة وضوء مرسوم وتفاصيل تشبهك من أول لحظة.",
      statDays: "يوم للتسليم الكامل", statRevisions: "جولات تعديل", statOnline: "أونلاين، أينما كنت",
      aboutCta: "اطلب تصميمك",
      projectsTitle: "مشاريعنا",
      projectsSub: "اكتشف مشاريع E-Vision في التصميم الداخلي الفاخر والمبتكر. كل مشروع يعكس التزامنا بالحرفية والإبداع والتميز.",
      servicesEyebrow: "خدماتنا",
      servicesTitle: "نعيد تعريف التصميم الداخلي الفاخر",
      srv1Title: "التصميم الداخلي",
      srv1Text: "تصميم داخلي متكامل للفلل والشقق والفنادق — كل غرفة جزء من كلٍّ متناسق، وتُعرض برندرات ثلاثية الأبعاد واقعية من زوايا متعددة.",
      srv2Title: "توزيع المساحات والأثاث",
      srv2Text: "توزيع أثاث مدروس على طريقة حياتك الفعلية — حركة ونسب وطقوس يومية — نتفق عليه معك قبل أي رندر.",
      srv3Title: "الخامات والألوان والإضاءة",
      srv3Text: "لوحة مختارة بعناية من الحجر والخشب والقماش والضوء للبيت كله — مود بورد تعتمده أولًا، فتنتمي كل التشطيبات لبعضها.",
      srv4Title: "الأثاث المصمم والتنسيق",
      srv4Text: "دواليب وحيطان تلفزيون ومطابخ وغرف ملابس تُصمم كنجارة خاصة، وتُستكمل بتفاصيل التنسيق التي تجعل المكان حيًا.",
      processTitle: "رحلة مدروسة",
      stage1Title: "الاكتشاف", stage1Text: "ابعتلنا مخططك وصور المكان والستايل الذي تحبه — نصغي بعمق قبل أن يُرسم أي خط.",
      stage2Title: "الفكرة", stage2Text: "توزيع وأجواء: توزيع أثاث وبوردة خامات وألوان، نطوّرها معك حتى تشعر أنها صارت لك.",
      stage3Title: "التصميم", stage3Text: "رندرات ثلاثية الأبعاد واقعية لكل غرفة من زوايا متعددة، بكل تشطيب وقماش وضوء مدروس.",
      stage4Title: "التسليم", stage4Text: "ثلاث جولات تعديل، ثم تسليم كامل أونلاين خلال 15 يومًا من اعتماد المود بورد.",
      pkgAptTitle: "باقة الشقق",
      pkgAptText: "تصميم داخلي متكامل لشقتك بكل غرفها — تصميم 3D لكل الغرف واختيار الخامات والألوان والإضاءة، وتسليم كامل أونلاين.",
      pkgVillaTitle: "باقة الفلل",
      pkgVillaText: "تصميم داخلي متكامل لفيلتك بكل مساحاتها الداخلية — تصميم 3D واقعي وخامات متناسقة من المدخل لآخر غرفة.",
      pkgCta: "اطلب عرض سعر",
      packagesNote: "التكلفة بتتحدد بعد مراجعة المخطط. ابعتلنا وهنبعتلك عرض السعر.",
      ctaTitle: "خلينا نصمم مساحتك", ctaSub: "احجز ميعاد معانا", ctaBtn: "تواصل معنا",
      contactEyebrow: "تواصل معنا", contactTitle: "كلمنا عن مشروعك",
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
      formErrSend: "حصلت مشكلة في الإرسال.", formErrWa: "ابعتلنا على واتساب",
      waFloatText: "أهلاً E-VISION، عايز أستفسر عن التصميم الداخلي",
      waAfterForm: (name) => `أهلاً E-VISION، أنا ${name} وبعتلكم طلب تصميم من الموقع.`,
      footerTagline: "مساحات فاخرة وعصرية وخالدة — تُصمم أونلاين في مصر والخليج.",
      footerLinks: "روابطنا", footerContact: "تواصل",
      footerMarkets: "مصر · السعودية · الإمارات", footerOnline: "استوديو أونلاين بالكامل",
      pvBrief: "المطلوب", pvApproach: "المنهج", pvDetails: "التفاصيل",
      pvNext: "المشروع التالي", pvClose: "إغلاق", menuLabel: "القائمة",
      briefText: (p) => `كان المطلوب في ${p.title} مساحة بفخامة هادئة — رحبة النسب، هادئة الألوان، ومرسومة حول طريقة حياة الأسرة الحقيقية، في ${p.location}.`,
      approachText: (p) => `بدأنا بالتوزيع والضوء، ثم طبّقنا الخامات والنجارة المصممة والتنسيق حتى صارت كل زاوية في ${p.title} جزءًا من كلٍّ واحد متناسق.`,
      detailsText: (p) => `اختير الحجر والخشب والقماش والمعادن المصقولة كلوحة واحدة، وصُممت الإضاءة على طبقات — لتشعر في ${p.title} أن كل شيء مدروس من أول لحظة لآخر تفصيلة.`
    }
  };

  let lang = "en";
  try {
    const saved = localStorage.getItem("evision-lang");
    if (saved === "ar" || saved === "en") lang = saved;
  } catch (e) { /* ignore */ }
  const t = () => I18N[lang];
  const projTitle = (p) => (lang === "ar" ? p.title : (p.titleEn || p.title));
  const projLoc = (p) => (lang === "ar" ? p.location : (p.locationEn || p.location));
  const projDesc = (p) => (lang === "ar" ? (p.desc || "") : (p.descEn || p.desc || ""));
  const bySlug = (slug) => C.projects.find((p) => p.slug === slug);

  /* ---------- preloader ---------- */
  window.addEventListener("load", () => {
    setTimeout(() => $("#preloader").classList.add("is-done"), reduceMotion ? 0 : 900);
  });
  setTimeout(() => $("#preloader").classList.add("is-done"), 3200); // safety

  /* ---------- reveal + parallax ---------- */
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" })
    : null;
  function observeReveal(el) { io ? io.observe(el) : el.classList.add("is-visible"); }
  document.querySelectorAll("[data-reveal]").forEach(observeReveal);

  const parallaxEls = Array.from(document.querySelectorAll("[data-parallax]"));
  if (!reduceMotion && parallaxEls.length) {
    let ticking = false;
    const update = () => {
      const vh = window.innerHeight;
      parallaxEls.forEach((img) => {
        const r = img.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const progress = (r.top + r.height / 2 - vh / 2) / vh; // -0.5..0.5
        img.style.transform = `scale(1.14) translateY(${progress * -26}px)`;
      });
      ticking = false;
    };
    window.addEventListener("scroll", () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ---------- header + back to top ---------- */
  const nav = $(".nav"), toTop = $("#toTop");
  const onScroll = () => {
    nav.classList.toggle("is-scrolled", window.scrollY > 70);
    toTop.classList.toggle("is-visible", window.scrollY > 700);
  };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  const navLinks = $("#navLinks");
  $("#navToggle").addEventListener("click", () => {
    const open = navLinks.classList.toggle("is-open");
    nav.classList.toggle("menu-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  });
  navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    nav.classList.remove("menu-open");
    document.body.style.overflow = "";
  }));
  $("#year").textContent = new Date().getFullYear();

  /* ---------- links ---------- */
  const waBase = "https://wa.me/" + C.whatsappNumber;
  $("#igLink").href = "https://instagram.com/" + C.instagram;
  $("#heroIg").href = "https://instagram.com/" + C.instagram;
  $("#footIg").href = "https://instagram.com/" + C.instagram;

  /* ---------- hero video slider ---------- */
  const HERO_SLIDES = [
    { slug: "living", video: "assets/hero-living.mp4", poster: "assets/hero-living-poster.jpg" },
    { slug: "dining", video: "assets/hero-dining.mp4", poster: "assets/hero-dining-poster.jpg" },
    { slug: "master-bath", video: "assets/hero-bath.mp4", poster: "assets/hero-bath-poster.jpg" }
  ];
  const heroBox = $("#heroSlides");
  HERO_SLIDES.forEach((s, i) => {
    const d = document.createElement("div");
    d.className = "hero__slide" + (i === 0 ? " is-active" : "");
    d.innerHTML = `<video src="${s.video}" poster="${s.poster}" muted loop playsinline preload="${i === 0 ? "auto" : "metadata"}"></video>`;
    heroBox.appendChild(d);
  });
  $("#heroTotal").textContent = HERO_SLIDES.length;
  let heroIndex = 0, heroTimer = null;
  const SLIDE_MS = 7000;

  function heroText() {
    const p = bySlug(HERO_SLIDES[heroIndex].slug);
    const content = $(".hero__content");
    $("#heroEyebrow").textContent = t().heroEyebrow;
    $("#heroTitle").textContent = projTitle(p);
    $("#heroDesc").textContent = projDesc(p);
    $("#heroLocation").textContent = projLoc(p);
    $("#heroType").textContent = p.category === "commercial" ? t().typeCommercial : t().typeResidential;
    $("#heroScope").textContent = t().scopeFull;
    $("#heroCurrent").textContent = heroIndex + 1;
    Array.from(content.children).forEach((el) => {
      el.classList.remove("rise"); void el.offsetWidth; el.classList.add("rise");
    });
    const bar = $("#heroProgress");
    bar.style.transition = "none"; bar.style.transform = "scaleX(0)";
    void bar.offsetWidth;
    bar.style.transition = `transform ${SLIDE_MS}ms linear`;
    bar.style.transform = "scaleX(1)";
  }
  function heroGo(i) {
    heroIndex = (i + HERO_SLIDES.length) % HERO_SLIDES.length;
    Array.from(heroBox.children).forEach((slide, k) => {
      const v = slide.querySelector("video");
      if (k === heroIndex) {
        slide.classList.add("is-active");
        if (v && !reduceMotion) { v.currentTime = 0; v.play().catch(() => {}); }
      } else {
        slide.classList.remove("is-active");
        if (v) v.pause();
      }
    });
    heroText();
    clearInterval(heroTimer);
    if (!reduceMotion) heroTimer = setInterval(() => heroGo(heroIndex + 1), SLIDE_MS);
  }
  $("#heroPrev").addEventListener("click", () => heroGo(heroIndex - 1));
  $("#heroNext").addEventListener("click", () => heroGo(heroIndex + 1));
  $("#heroMore").addEventListener("click", (e) => {
    e.preventDefault();
    openProject(bySlug(HERO_SLIDES[heroIndex].slug));
  });

  /* ---------- projects carousel (auto-scroll, edge to edge) ---------- */
  const track = $("#carTrack");
  function buildCarousel() {
    track.innerHTML = "";
    const items = C.projects.concat(C.projects); // duplicated for seamless loop
    items.forEach((p) => {
      const fig = document.createElement("figure");
      fig.className = "car-card";
      fig.dataset.slug = p.slug;
      fig.innerHTML =
        `<img src="assets/portfolio/${p.slug}/${p.cover}" alt="${projTitle(p)}" loading="lazy" draggable="false" />` +
        `<figcaption><h3>${projTitle(p)}</h3><p>${projLoc(p)}</p></figcaption>`;
      fig.addEventListener("click", () => { if (!dragMoved) openProject(p); });
      track.appendChild(fig);
    });
  }
  let carX = 0, carPaused = false, dragMoved = false;
  function carLoop() {
    if (!carPaused && !reduceMotion) {
      carX -= 0.55;
      const half = track.scrollWidth / 2;
      if (half > 0 && -carX >= half) carX += half;
      track.style.transform = `translateX(${carX}px)`;
      markActiveCard();
    }
    requestAnimationFrame(carLoop);
  }
  function markActiveCard() {
    const cards = track.children;
    if (!cards.length) return;
    const cardW = cards[0].getBoundingClientRect().width;
    if (!cardW) return;
    const idx = Math.round(-carX / cardW) % C.projects.length;
    Array.from(cards).forEach((c, k) => c.classList.toggle("is-active", k % C.projects.length === idx));
  }
  const carousel = $("#carousel");
  carousel.addEventListener("mouseenter", () => { carPaused = true; });
  carousel.addEventListener("mouseleave", () => { carPaused = false; });
  carousel.addEventListener("touchstart", () => { carPaused = true; }, { passive: true });
  carousel.addEventListener("touchend", () => { setTimeout(() => { carPaused = false; }, 2500); }, { passive: true });
  function carStep(dir) {
    const cardW = track.children[0] ? track.children[0].getBoundingClientRect().width : 320;
    carX -= dir * cardW;
    const half = track.scrollWidth / 2;
    if (half > 0) { if (-carX >= half) carX += half; if (carX > 0) carX -= half; }
    track.style.transition = "transform .7s cubic-bezier(.2,.7,.2,1)";
    track.style.transform = `translateX(${carX}px)`;
    setTimeout(() => { track.style.transition = ""; }, 720);
    markActiveCard();
  }
  $("#carPrev").addEventListener("click", () => carStep(-1));
  $("#carNext").addEventListener("click", () => carStep(1));
  // drag to scroll
  let dragStartX = null, dragStartCarX = 0;
  track.addEventListener("pointerdown", (e) => {
    dragStartX = e.clientX; dragStartCarX = carX; dragMoved = false; carPaused = true;
  });
  window.addEventListener("pointermove", (e) => {
    if (dragStartX === null) return;
    const dx = e.clientX - dragStartX;
    if (Math.abs(dx) > 6) dragMoved = true;
    carX = dragStartCarX + dx;
    const half = track.scrollWidth / 2;
    if (half > 0) { if (-carX >= half) carX += half; if (carX > 0) carX -= half; }
    track.style.transform = `translateX(${carX}px)`;
  });
  window.addEventListener("pointerup", () => {
    if (dragStartX !== null) { dragStartX = null; setTimeout(() => { carPaused = false; dragMoved = false; }, 400); }
  });

  /* duo + banner click */
  document.querySelectorAll("[data-project]").forEach((el) => {
    el.addEventListener("click", () => openProject(bySlug(el.dataset.project)));
  });
  function fillDuoTitles() {
    document.querySelectorAll("[data-duo-title]").forEach((el) => {
      el.textContent = projTitle(bySlug(el.dataset.duoTitle));
    });
    document.querySelectorAll("[data-duo-loc]").forEach((el) => {
      el.textContent = projLoc(bySlug(el.dataset.duoLoc));
    });
  }

  /* ---------- project page overlay ---------- */
  const pv = $("#projectView");
  let currentProject = null;
  function openProject(p) {
    if (!p) return;
    currentProject = p;
    $("#pvHeroImg").src = `assets/portfolio/${p.slug}/${p.cover}`;
    $("#pvHeroImg").alt = projTitle(p);
    $("#pvTitle").textContent = projTitle(p);
    $("#pvDesc").textContent = projDesc(p);
    $("#pvLocation").textContent = projLoc(p);
    $("#pvType").textContent = p.category === "commercial" ? t().typeCommercial : t().typeResidential;
    $("#pvScope").textContent = t().scopeFull;
    const named = { title: projTitle(p), location: projLoc(p) };
    $("#pvBriefText").textContent = t().briefText(named);
    $("#pvApproachText").textContent = t().approachText(named);
    $("#pvDetailsText").textContent = t().detailsText(named);
    const gal = $("#pvGallery");
    gal.innerHTML = "";
    p.images.forEach((img) => {
      const fig = document.createElement("figure");
      fig.innerHTML = `<img src="assets/portfolio/${p.slug}/${img}" alt="${projTitle(p)}" loading="lazy" />`;
      gal.appendChild(fig);
    });
    const idx = C.projects.indexOf(p);
    const next = C.projects[(idx + 1) % C.projects.length];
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

  /* ---------- ring cursor ---------- */
  if (window.matchMedia("(pointer:fine)").matches && !reduceMotion) {
    const ring = document.createElement("div");
    ring.className = "cursor-ring";
    document.body.appendChild(ring);
    let mx = -100, my = -100, rx = -100, ry = -100;
    window.addEventListener("mousemove", (e) => {
      mx = e.clientX; my = e.clientY;
      ring.classList.add("is-on");
      const hoverable = e.target.closest("a,button,.car-card,.duo-card,.projects__banner,input,select,textarea");
      ring.classList.toggle("is-hover", !!hoverable);
    });
    (function ringLoop() {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
      ring.style.left = rx + "px"; ring.style.top = ry + "px";
      requestAnimationFrame(ringLoop);
    })();
  }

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
    $("#langToggleLabel").textContent = lang === "ar" ? "English" : "العربية";
    const wa = waBase + "?text=" + encodeURIComponent(dict.waFloatText);
    $("#waFloat").href = wa;
    $("#waLink").href = wa;
    $("#heroWa").href = wa;
    $("#footWa").href = wa;
    $("#footPhone").href = wa;
    fillSelects();
    fillDuoTitles();
    buildCarousel();
    heroText();
    if (currentProject) openProject(currentProject);
  }
  $("#langToggle").addEventListener("click", () => {
    lang = lang === "ar" ? "en" : "ar";
    try { localStorage.setItem("evision-lang", lang); } catch (e) { /* ignore */ }
    applyLanguage();
  });
  applyLanguage();
  heroGo(0);
  requestAnimationFrame(carLoop);

  /* ---------- lead form -> Google Sheet ---------- */
  const form = $("#leadForm"), msg = $("#formMsg"), btn = $("#submitBtn");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    msg.className = "form__msg"; msg.textContent = "";
    const fd = new FormData(form);
    if (fd.get("website")) return;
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
