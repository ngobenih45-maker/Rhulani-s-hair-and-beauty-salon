/* ==========================================================
   Rhulani's Hair and Beauty Salon - Site Script
   ========================================================== */
(function () {
  "use strict";

  /* ---------- Settings ---------- */
  var WA_NUMBER = "27739987436"; // +27 73 998 7436
  var SALON = "Rhulani's Hair and Beauty Salon";
  var EMAIL = "rhulanikona4@gmail.com";
  var TZ = "Africa/Johannesburg";

  // Hours in 24h format: [openHour, openMin, closeHour, closeMin]
  var HOURS = {
    0: [8, 0, 14, 0],   // Sunday
    1: [8, 0, 17, 30],  // Monday
    2: [8, 0, 17, 30],
    3: [8, 0, 17, 30],
    4: [8, 0, 17, 30],
    5: [8, 0, 17, 30],  // Friday
    6: [8, 0, 16, 0]    // Saturday
  };
  var DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  /* ---------- Helpers ---------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function waLink(message) {
    return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(message);
  }
  function openWhatsApp(message) {
    window.open(waLink(message), "_blank", "noopener");
  }
  function fmt(h, m) {
    var suffix = h >= 12 ? "PM" : "AM";
    var hh = h % 12 === 0 ? 12 : h % 12;
    return hh + ":" + (m < 10 ? "0" + m : m) + " " + suffix;
  }

  /* ---------- Automated WhatsApp messages ---------- */
  // Any element with data-wa-service builds a message from the service the client clicked.
  var SERVICE_MESSAGES = {
    "Braids and Plaiting": "I would like to book a braiding appointment. Please let me know which styles you offer, the price, and the earliest available time.",
    "Weaves, Wigs and Installs": "I would like to book a weave, wig or installation. Please let me know the price and the earliest available time.",
    "Colour and Treatments": "I am interested in hair colour or a treatment. Please let me know the options, the price and the earliest available time.",
    "Cuts and Styling": "I would like to book a cut and styling appointment. Please let me know the price and the earliest available time.",
    "Makeup": "I would like to book a makeup appointment. Please let me know the price and the earliest available time.",
    "Nails and Skin Care": "I would like to book a nails or skin care appointment. Please let me know the price and the earliest available time.",
    "Bridal and Special Occasions": "I would like to enquire about bridal or special occasion styling. Please let me know your packages and availability."
  };

  document.addEventListener("click", function (e) {
    var svc = e.target.closest("[data-wa-service]");
    if (svc) {
      e.preventDefault();
      var name = svc.getAttribute("data-wa-service");
      var body = SERVICE_MESSAGES[name] ||
        "I would like to book a " + name + " appointment. Please let me know the price and the earliest available time.";
      openWhatsApp("Hello " + SALON + ", " + body);
      return;
    }
    var quick = e.target.closest("[data-wa-msg]");
    if (quick) {
      e.preventDefault();
      openWhatsApp("Hello " + SALON + ", " + quick.getAttribute("data-wa-msg"));
    }
  });

  /* ---------- Preloader ---------- */
  window.addEventListener("load", function () {
    var pre = $(".preloader");
    if (pre) setTimeout(function () { pre.classList.add("done"); }, 350);
  });

  /* ---------- Header and mobile menu ---------- */
  var header = $("#header");
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 40);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var toggle = $(".nav-toggle");
  var nav = $("#nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    });
    $all("a", nav).forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  /* ---------- Footer year ---------- */
  $all(".year").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Missing image fallback (logo and gallery) ---------- */
  document.addEventListener("error", function (e) {
    var img = e.target;
    if (!img || img.tagName !== "IMG") return;
    img.style.display = "none";
    var host = img.closest(".ring-item, .m-item, .about-frame");
    if (host) host.classList.add("img-missing");
    var face = img.closest(".card-face");
    if (face) face.classList.add("no-logo");
  }, true);

  // Catch images that already failed before this script ran
  $all("img").forEach(function (img) {
    if (img.complete && img.naturalWidth === 0) {
      img.dispatchEvent(new Event("error"));
      img.style.display = "none";
      var host = img.closest(".ring-item, .m-item, .about-frame");
      if (host) host.classList.add("img-missing");
      var face = img.closest(".card-face");
      if (face) face.classList.add("no-logo");
    }
  });

  /* ---------- Scroll reveal ---------- */
  var reveals = $all(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- Falling petals ---------- */
  var petals = $(".petals");
  if (petals && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var count = window.innerWidth < 620 ? 9 : 18;
    for (var i = 0; i < count; i++) {
      var p = document.createElement("span");
      p.className = "petal";
      p.style.left = Math.random() * 100 + "%";
      p.style.animationDuration = 9 + Math.random() * 10 + "s";
      p.style.animationDelay = -Math.random() * 15 + "s";
      p.style.transform = "scale(" + (0.6 + Math.random() * 0.9) + ")";
      petals.appendChild(p);
    }
  }

  /* ---------- 3D tilt (cards and hero) ---------- */
  var canHover = window.matchMedia("(hover: hover)").matches;
  if (canHover) {
    $all("[data-tilt]").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = "rotateY(" + x * 16 + "deg) rotateX(" + -y * 16 + "deg) translateZ(10px)";
      });
      card.addEventListener("mouseleave", function () { card.style.transform = ""; });
    });

    var hero = $(".hero");
    var card3d = $(".card-3d");
    if (hero && card3d) {
      hero.addEventListener("mousemove", function (e) {
        var x = e.clientX / window.innerWidth - 0.5;
        var y = e.clientY / window.innerHeight - 0.5;
        card3d.style.transform = "rotateY(" + x * 30 + "deg) rotateX(" + -y * 24 + "deg)";
      });
      hero.addEventListener("mouseleave", function () { card3d.style.transform = ""; });
    }
  } else {
    // Touch devices: gentle tilt from device orientation is skipped; use a slow auto sway instead.
    var c = $(".card-3d");
    if (c) {
      var t = 0;
      setInterval(function () {
        t += 0.04;
        c.style.transform = "rotateY(" + Math.sin(t) * 14 + "deg) rotateX(" + Math.cos(t) * 6 + "deg)";
      }, 40);
    }
  }

  /* ---------- Open / closed status and hours highlight ---------- */
  function salonNow() {
    var parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: TZ, weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false
    }).formatToParts(new Date());
    var map = {};
    parts.forEach(function (p) { map[p.type] = p.value; });
    var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return { day: days[map.weekday], h: parseInt(map.hour, 10) % 24, m: parseInt(map.minute, 10) };
  }

  function updateStatus() {
    var badges = $all(".open-badge");
    if (!badges.length) return;
    var now = salonNow();
    var today = HOURS[now.day];
    var mins = now.h * 60 + now.m;
    var openM = today[0] * 60 + today[1];
    var closeM = today[2] * 60 + today[3];
    var text, isOpen = mins >= openM && mins < closeM;

    if (isOpen) {
      text = "Open now - closes at " + fmt(today[2], today[3]);
    } else if (mins < openM) {
      text = "Closed - opens today at " + fmt(today[0], today[1]);
    } else {
      var nd = (now.day + 1) % 7;
      text = "Closed - opens " + DAY_NAMES[nd] + " at " + fmt(HOURS[nd][0], HOURS[nd][1]);
    }
    badges.forEach(function (b) {
      b.classList.toggle("open", isOpen);
      b.classList.toggle("closed", !isOpen);
      var span = $(".status-text", b);
      if (span) span.textContent = text;
    });

    $all("[data-days]").forEach(function (row) {
      var days = row.getAttribute("data-days").split(",").map(Number);
      row.classList.toggle("today", days.indexOf(now.day) !== -1);
    });
  }
  updateStatus();
  setInterval(updateStatus, 60000);

  /* ---------- 3D rotating gallery ring ---------- */
  var ring = $(".ring");
  if (ring) {
    var stage = $(".ring-stage");
    var items = $all(".ring-item", ring);
    var n = items.length;
    var step = 360 / n;
    var angle = 0;
    var autoTimer = null;

    function layout() {
      var w = Math.min(230, Math.max(150, stage.clientWidth * 0.34));
      var radius = Math.round((w / 2) / Math.tan(Math.PI / n)) + 24;
      stage.style.setProperty("--w", w + "px");
      items.forEach(function (it, i) {
        it.style.setProperty("--w", w + "px");
        it.style.transform = "rotateY(" + i * step + "deg) translateZ(" + radius + "px)";
      });
      render();
    }
    function render() { ring.style.transform = "translateZ(-" + 0 + "px) rotateY(" + angle + "deg)"; }
    function go(dir) { angle += dir * step; render(); }
    function startAuto() { stopAuto(); autoTimer = setInterval(function () { go(-1); }, 3600); }
    function stopAuto() { if (autoTimer) clearInterval(autoTimer); }

    layout();
    window.addEventListener("resize", layout);
    startAuto();

    var prev = $("[data-ring-prev]");
    var next = $("[data-ring-next]");
    if (prev) prev.addEventListener("click", function () { go(1); startAuto(); });
    if (next) next.addEventListener("click", function () { go(-1); startAuto(); });

    // Drag to rotate (mouse and touch)
    var dragging = false, startX = 0, startAngle = 0, moved = 0;
    function down(x) { dragging = true; startX = x; startAngle = angle; moved = 0; ring.classList.add("dragging"); stopAuto(); }
    function move(x) {
      if (!dragging) return;
      moved = x - startX;
      angle = startAngle + moved * 0.35;
      render();
    }
    function up() {
      if (!dragging) return;
      dragging = false;
      ring.classList.remove("dragging");
      angle = Math.round(angle / step) * step;
      render();
      startAuto();
    }
    stage.addEventListener("mousedown", function (e) { down(e.clientX); });
    window.addEventListener("mousemove", function (e) { move(e.clientX); });
    window.addEventListener("mouseup", up);
    stage.addEventListener("touchstart", function (e) { down(e.touches[0].clientX); }, { passive: true });
    stage.addEventListener("touchmove", function (e) { move(e.touches[0].clientX); }, { passive: true });
    stage.addEventListener("touchend", up);

    // Click opens lightbox (ignore if it was a drag)
    items.forEach(function (it) {
      it.addEventListener("click", function () {
        if (Math.abs(moved) > 8) return;
        var img = $("img", it);
        if (img && img.style.display !== "none") openLightbox(img.src, img.alt);
      });
    });
  }

  /* ---------- Lightbox ---------- */
  var lightbox = $(".lightbox");
  function openLightbox(src, alt) {
    if (!lightbox) return;
    var img = $("img", lightbox);
    img.src = src; img.alt = alt || "";
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox || e.target.closest(".lightbox-close")) closeLightbox();
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLightbox(); });
  }
  $all(".m-item").forEach(function (it) {
    it.addEventListener("click", function () {
      var img = $("img", it);
      if (img && img.style.display !== "none") openLightbox(img.src, img.alt);
    });
  });

  /* ---------- Booking form -> WhatsApp ---------- */
  var booking = $("#booking-form");
  if (booking) {
    var dateInput = $("#b-date", booking);
    if (dateInput) {
      var d = new Date();
      dateInput.min = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    }
    function buildBookingMessage() {
      var name = $("#b-name", booking).value.trim();
      var service = $("#b-service", booking).value;
      var date = $("#b-date", booking).value;
      var time = $("#b-time", booking).value;
      var notes = $("#b-notes", booking).value.trim();
      var msg = "Hello " + SALON + ", my name is " + name + ". I would like to book: " + service + ".";
      if (date) msg += " Preferred date: " + date + ".";
      if (time) msg += " Preferred time: " + time + ".";
      if (notes) msg += " Notes: " + notes;
      msg += " Please confirm availability.";
      return msg;
    }
    booking.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!booking.reportValidity()) return;
      openWhatsApp(buildBookingMessage());
    });
    var mailBtn = $("[data-email-booking]", booking);
    if (mailBtn) {
      mailBtn.addEventListener("click", function () {
        if (!booking.reportValidity()) return;
        window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Booking request") +
          "&body=" + encodeURIComponent(buildBookingMessage());
      });
    }
  }

  /* ---------- Contact form -> WhatsApp or email ---------- */
  var contact = $("#contact-form");
  if (contact) {
    function buildContactMessage() {
      var name = $("#c-name", contact).value.trim();
      var phone = $("#c-phone", contact).value.trim();
      var topic = $("#c-topic", contact).value;
      var text = $("#c-message", contact).value.trim();
      return "Hello " + SALON + ", my name is " + name + (phone ? " (" + phone + ")" : "") +
        ". Subject: " + topic + ". " + text;
    }
    contact.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!contact.reportValidity()) return;
      openWhatsApp(buildContactMessage());
    });
    var cMail = $("[data-email-contact]", contact);
    if (cMail) {
      cMail.addEventListener("click", function () {
        if (!contact.reportValidity()) return;
        window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent($("#c-topic", contact).value) +
          "&body=" + encodeURIComponent(buildContactMessage());
      });
    }
  }
})();
