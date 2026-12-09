/* ==========================================================
   Al-Shifa Veterinary Clinic & Store — shared behaviour
   ========================================================== */
(function () {
  "use strict";

  var CLINIC = "Al-Shifa Veterinary Clinic & Store";
  var PHONE_TEL = "03199232431";        // 0319 9232431
  var WA_NUMBER = "923488184889";       // same number, international format (Pakistan +92)

  window.AS = {
    clinic: CLINIC,
    tel: "tel:" + PHONE_TEL,
    wa: function (msg) {
      return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg || ("Hello " + CLINIC + ", I would like some information."));
    }
  };

  /* ---------- Icon sprite ---------- */
  var sprite =
    '<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true"><defs>' +
    '<symbol id="i-phone" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></symbol>' +
    '<symbol id="i-wa" viewBox="0 0 24 24"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/><g transform="translate(7.6 7.4) scale(.4)"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" stroke-width="3.4"/></g></symbol>' +
    '<symbol id="i-paw" viewBox="0 0 24 24"><g fill="currentColor" stroke="none"><ellipse cx="5.6" cy="11" rx="2.1" ry="2.7"/><ellipse cx="9.6" cy="6.2" rx="2.1" ry="2.8"/><ellipse cx="14.4" cy="6.2" rx="2.1" ry="2.8"/><ellipse cx="18.4" cy="11" rx="2.1" ry="2.7"/><path d="M12 11.2c-3.2 0-6.2 3.6-6.2 6.2 0 1.8 1.4 2.6 3.1 2.6 1.1 0 2-.5 3.1-.5s2 .5 3.1.5c1.7 0 3.1-.8 3.1-2.6 0-2.6-3-6.2-6.2-6.2z"/></g></symbol>' +
    '<symbol id="i-steth" viewBox="0 0 24 24"><path d="M11 2v2M5 2v2M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/></symbol>' +
    '<symbol id="i-syringe" viewBox="0 0 24 24"><path d="m18 2 4 4M17 7l3-3M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5M9 11l4 4M5 19l-3 3M14 4l6 6"/></symbol>' +
    '<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></symbol>' +
    '<symbol id="i-heart" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></symbol>' +
    '<symbol id="i-heartplus" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/><path d="M12 8.5v5M9.5 11h5"/></symbol>' +
    '<symbol id="i-pin" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></symbol>' +
    '<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></symbol>' +
    '<symbol id="i-menu" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></symbol>' +
    '<symbol id="i-close" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></symbol>' +
    '<symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></symbol>' +
    '<symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>' +
    '<symbol id="i-box" viewBox="0 0 24 24"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/></symbol>' +
    '<symbol id="i-scalpel" viewBox="0 0 24 24"><path d="M3 21 11 13"/><path d="M11 13 18 6 16 4 9 11Z"/></symbol>' +
    '<symbol id="i-worm" viewBox="0 0 24 24"><circle cx="17" cy="6" r="2.3"/><path d="M15.3 7.7c-1.2 1.2-3.3.8-4.3 2s-.3 3.2-1.5 4.3-3.3.7-4.3 1.9"/></symbol>' +
    '</defs></svg>';
  document.body.insertAdjacentHTML("afterbegin", sprite);

  window.icon = function (name, cls) {
    return '<svg class="ic ' + (cls || "") + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
  };

  /* ---------- Contact links (Call / WhatsApp) ---------- */
  document.querySelectorAll("[data-call]").forEach(function (a) { a.setAttribute("href", window.AS.tel); });
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    a.setAttribute("href", window.AS.wa(a.getAttribute("data-wa") || undefined));
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener noreferrer");
  });

  var yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear() > 2026 ? new Date().getFullYear() : 2026;

  /* ---------- Header shadow + mobile menu ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() { if (header) header.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  var menuBtn = document.getElementById("menuBtn");
  var links = document.getElementById("navLinks");
  function setMenu(open) {
    if (!menuBtn || !links) return;
    links.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.innerHTML = window.icon(open ? "close" : "menu");
  }
  if (menuBtn && links) {
    menuBtn.innerHTML = window.icon("menu");
    menuBtn.addEventListener("click", function (e) {
      e.stopPropagation(); // setMenu() below replaces menuBtn's inner icon, which would
      // detach the click's own target from the DOM before this event bubbles to the
      // document listener below — stopping it here keeps that listener from ever
      // seeing (and misreading) this same click.
      setMenu(!links.classList.contains("open"));
    });
    links.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
    document.addEventListener("click", function (e) {
      if (links.classList.contains("open") && !e.target.closest(".nav")) setMenu(false);
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 920) setMenu(false); });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Learn More (About) ---------- */
  var lm = document.getElementById("learnMore");
  var panel = document.getElementById("morePanel");
  if (lm && panel) {
    lm.addEventListener("click", function () {
      var open = !panel.classList.contains("open");
      panel.classList.toggle("open", open);
      lm.setAttribute("aria-expanded", String(open));
      lm.querySelector(".lbl").textContent = open ? "Show Less" : "Learn More";
      if (open) setTimeout(function () { panel.scrollIntoView({ behavior: "smooth", block: "center" }); }, 220);
    });
  }

  /* ---------- Home: product category tiles ---------- */
  var tiles = document.getElementById("catTiles");
  if (tiles && window.AS_CATEGORIES && window.AS_PRODUCTS) {
    tiles.innerHTML = window.AS_CATEGORIES.map(function (c, i) {
      var n = window.AS_PRODUCTS.filter(function (p) { return p.cats.indexOf(c.id) > -1; }).length;
      return '<a class="tile reveal d' + ((i % 3) + 1) + '" href="products.html?cat=' + c.id + '">' +
        '<div class="thumb"><img src="assets/images/products/' + c.cover + '" alt="' + c.label + '" loading="lazy" width="768" height="512"></div>' +
        '<div class="body"><div><h3>' + c.label + '</h3><small>' + n + ' product photo' + (n === 1 ? "" : "s") + '</small></div>' +
        '<span class="go">' + window.icon("arrow") + '</span></div></a>';
    }).join("");
    tiles.querySelectorAll(".reveal").forEach(function (el) { if (io) io.observe(el); else el.classList.add("in"); });
  }

  /* ---------- Home: active nav on scroll ---------- */
  var spy = document.querySelectorAll('.nav-links a[href^="#"]');
  if (spy.length && "IntersectionObserver" in window) {
    var map = {};
    spy.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          spy.forEach(function (a) { a.classList.remove("active"); });
          map[en.target.id].classList.add("active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) so.observe(s); });
  }
})();
