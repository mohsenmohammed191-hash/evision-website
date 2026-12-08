(function () {
  const C = window.EVISION_CONFIG;
  const $ = (s) => document.querySelector(s);
  const fmt = (n) => Math.round(n).toLocaleString("en-US");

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
  $("#waFloat").href = waBase + "?text=" + encodeURIComponent("أهلاً E-VISION، عايز أستفسر عن التصميم الداخلي");
  $("#igLink").href = "https://instagram.com/" + C.instagram;

  /* ---------- offer in hero ---------- */
  if (!C.offer.active) {
    $("#offerPill").style.display = "none";
    $("#heroPrice").style.display = "none";
  } else {
    const cur = C.pricing[C.offer.country].currency;
    $("#heroPrice").innerHTML =
      `<span class="old"><s>${fmt(C.offer.oldPrice)}</s> بدلاً من</span>` +
      `<span class="new">${fmt(C.offer.price)} <small>${cur}</small></span>` +
      `<span class="note">حتى ${C.offer.maxArea} متر مربع — ${C.pricing[C.offer.country].label}</span>`;
  }

  /* hero offer cards: Egypt + UAE side by side */
  (function offerCards() {
    const box = $("#heroOffers");
    if (!box) return;
    const card = (title, o, cur) =>
      `<div class="offer-card">` +
      `<h3>${title}</h3>` +
      `<div class="offer-card__old"><s>${fmt(o.oldPrice)}</s> بدلاً من</div>` +
      `<div class="offer-card__new">${fmt(o.price)} <small>${cur}</small></div>` +
      `<div class="offer-card__note">حتى ${o.maxArea} متر مربع</div>` +
      `</div>`;
    let html = "";
    if (C.offer.active) html += card("عرض مصر", C.offer, C.pricing[C.offer.country].currency);
    if (C.offerUAE && C.offerUAE.active) html += card("عرض الإمارات", C.offerUAE, C.offerUAE.currency);
    box.innerHTML = html;
    if (!html) box.style.display = "none";
  })();

  /* ---------- portfolio: projects + gallery lightbox ---------- */
  const grid = $("#portfolioGrid");
  function renderPortfolio(filter) {
    grid.innerHTML = "";
    C.projects
      .filter((p) => filter === "all" || p.category === filter)
      .forEach((p) => {
        const card = document.createElement("div");
        card.className = "card";
        card.setAttribute("data-reveal", "");
        card.style.setProperty("--d", (grid.children.length % 3) * 0.12 + "s");
        card.innerHTML =
          `<img src="assets/portfolio/${p.slug}/${p.cover}" alt="${p.title}" loading="lazy" />` +
          `<span class="card__count">${p.images.length} صورة</span>` +
          `<div class="card__info"><h3>${p.title}</h3><p>${p.location}</p></div>`;
        card.addEventListener("click", () => openGallery(p, 0));
        grid.appendChild(card);
        observeReveal(card);
      });
  }
  document.querySelectorAll(".filter").forEach((b) =>
    b.addEventListener("click", () => {
      document.querySelectorAll(".filter").forEach((x) => x.classList.remove("is-active"));
      b.classList.add("is-active");
      renderPortfolio(b.dataset.filter);
    })
  );
  renderPortfolio("all");

  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.innerHTML =
    '<button class="lb__close" aria-label="إغلاق">×</button>' +
    '<button class="lb__nav lb__prev" aria-label="السابق">›</button>' +
    '<img alt="" />' +
    '<button class="lb__nav lb__next" aria-label="التالي">‹</button>' +
    '<div class="lb__bar"><span class="lb__title"></span><span class="lb__counter"></span></div>';
  document.body.appendChild(lb);
  const lbImg = lb.querySelector("img");
  let gallery = null, gIndex = 0;
  function showSlide() {
    lbImg.src = `assets/portfolio/${gallery.slug}/${gallery.images[gIndex]}`;
    lbImg.alt = gallery.title;
    lb.querySelector(".lb__title").textContent = gallery.title;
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
    else if (e.key === "ArrowLeft") step(1);
    else if (e.key === "ArrowRight") step(-1);
  });

  /* ---------- calculator ---------- */
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let shownPrice = 0, priceRaf;
  function animatePrice(target, cur) {
    const el = $("#calcPrice");
    cancelAnimationFrame(priceRaf);
    if (reduce) { el.textContent = fmt(target) + " " + cur; shownPrice = target; return; }
    const from = shownPrice, t0 = performance.now(), dur = 600;
    el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump");
    (function step(t) {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      shownPrice = from + (target - from) * e;
      el.textContent = fmt(shownPrice) + " " + cur;
      if (k < 1) priceRaf = requestAnimationFrame(step);
    })(t0);
  }
  const countrySel = $("#calcCountry");
  const formCountry = $("#formCountry");
  Object.entries(C.pricing).forEach(([k, v]) => {
    countrySel.add(new Option(v.label, k));
    formCountry.add(new Option(v.label, v.label));
  });
  formCountry.add(new Option("أخرى", "أخرى"));

  const range = $("#calcArea"), num = $("#calcAreaNum");
  let lastEstimate = "";

  function calc() {
    const key = countrySel.value;
    const p = C.pricing[key];
    const area = Math.max(1, Number(num.value) || 0);
    $("#areaOut").textContent = area;
    let price = Math.max(p.minPrice, area * p.ratePerM2);
    let old = "", badge = "";

    if (C.offer.active && key === C.offer.country && area <= C.offer.maxArea && price > C.offer.price) {
      old = `<s>${fmt(Math.max(price, C.offer.oldPrice))}</s> ${p.currency}`;
      price = C.offer.price;
      badge = "سعر العرض الحالي";
    }
    $("#calcOld").innerHTML = old;
    animatePrice(price, p.currency);
    $("#calcBadge").textContent = badge;
    $("#calcRate").textContent = `على أساس ${p.ratePerM2} ${p.currency} للمتر — ${area} م²`;
    lastEstimate = `${fmt(price)} ${p.currency} (${area} م² - ${p.label})`;
  }
  range.addEventListener("input", () => { num.value = range.value; calc(); });
  num.addEventListener("input", () => { range.value = Math.min(1000, num.value); calc(); });
  countrySel.addEventListener("change", calc);
  calc();

  $("#calcCta").addEventListener("click", () => {
    $("#formArea").value = num.value;
    formCountry.value = C.pricing[countrySel.value].label;
    $("#formEstimate").value = lastEstimate;
  });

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
      msg.textContent = "من فضلك اكتب الاسم ورقم موبايل صحيح.";
      return;
    }
    if (!fd.get("estimate")) fd.set("estimate", lastEstimate);
    fd.delete("website");
    fd.set("page", location.href);

    btn.disabled = true; btn.textContent = "جاري الإرسال...";
    try {
      if (!C.sheetEndpoint) throw new Error("no-endpoint");
      await fetch(C.sheetEndpoint, { method: "POST", mode: "no-cors", body: new URLSearchParams(fd) });
      const waText = encodeURIComponent(`أهلاً E-VISION، أنا ${name} وبعتلكم طلب تصميم من الموقع.`);
      msg.className = "form__msg ok";
      msg.innerHTML = `تم استلام طلبك، هنكلمك قريب 🙌<br><a href="${waBase}?text=${waText}" target="_blank" rel="noopener">أو كلمنا على واتساب دلوقتي</a>`;
      form.reset();
    } catch (err) {
      console.error(err);
      msg.className = "form__msg err";
      msg.innerHTML = `حصلت مشكلة في الإرسال. <a href="${waBase}" target="_blank" rel="noopener">ابعتلنا على واتساب</a>`;
    } finally {
      btn.disabled = false; btn.textContent = "ابعت الطلب";
    }
  });
})();
