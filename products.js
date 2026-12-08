/* ==========================================================
   Products page — categories, search, details modal
   ========================================================== */
(function () {
  "use strict";

  var CATS = window.AS_CATEGORIES;
  var ALL = window.AS_PRODUCTS;
  var byId = {};
  CATS.forEach(function (c) { byId[c.id] = c; });

  var state = { cat: "all", q: "" };

  var elList = document.getElementById("catList");
  var elRes = document.getElementById("results");
  var elTitle = document.getElementById("resTitle");
  var elCount = document.getElementById("resCount");
  var elQ = document.getElementById("q");

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function norm(s) { return String(s).toLowerCase(); }

  function haystack(p) {
    return norm([p.title].concat(p.items.map(function (i) { return i.name + " " + i.info; }))
      .concat(p.cats.map(function (c) { return byId[c].label; })).join(" "));
  }
  ALL.forEach(function (p) { p._h = haystack(p); });

  function countFor(id) {
    return id === "all" ? ALL.length : ALL.filter(function (p) { return p.cats.indexOf(id) > -1; }).length;
  }

  /* ---------- Sidebar ---------- */
  function renderCats() {
    var items = [{ id: "all", label: "All Products" }].concat(CATS);
    elList.innerHTML = items.map(function (c) {
      return '<button type="button" class="cat-btn' + (state.cat === c.id ? " active" : "") + '" data-cat="' + c.id + '">' +
        '<span>' + esc(c.label) + '</span><span class="cnt">' + countFor(c.id) + '</span></button>';
    }).join("");
  }

  /* ---------- Cards ---------- */
  function cardHTML(p) {
    var multi = p.items.length > 1;
    var sub = p.items.slice(0, 3).map(function (i) { return i.name; }).join(" • ") + (p.items.length > 3 ? " • +" + (p.items.length - 3) + " more" : "");
    if (!multi) sub = p.items[0].info;
    return '<button type="button" class="card reveal in" data-id="' + p.id + '" aria-label="View details: ' + esc(p.title) + '">' +
      '<span class="thumb"><img src="' + p.img + '" alt="' + esc(p.title) + '" loading="lazy" width="768" height="512"' + (p.fit === "contain" ? ' class="contain"' : "") + '>' +
      '<span class="pill">' + esc(byId[p.cats[0]].short) + '</span>' +
      (multi ? '<span class="cnt">' + p.items.length + ' products</span>' : "") + '</span>' +
      '<span class="body"><h4' + (p.rtl ? ' dir="rtl"' : "") + '>' + esc(p.title) + '</h4>' +
      '<span class="sub">' + esc(sub) + '</span>' +
      '<span class="view">View Details <svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg></span></span></button>';
  }

  function matches(p) {
    if (state.cat !== "all" && p.cats.indexOf(state.cat) === -1) return false;
    if (state.q) {
      var words = norm(state.q).split(/\s+/).filter(Boolean);
      for (var i = 0; i < words.length; i++) if (p._h.indexOf(words[i]) === -1) return false;
    }
    return true;
  }

  function render() {
    var list = ALL.filter(matches);
    var html = "";

    if (!list.length) {
      html = '<div class="empty"><h3>No products found</h3><p>We could not find a product matching your search. Try another name, or ask us on WhatsApp.</p>' +
        '<a class="btn btn-wa" target="_blank" rel="noopener noreferrer" href="' + window.AS.wa("Hello Al-Shifa Veterinary Clinic & Store, I am looking for: " + state.q) + '">Ask on WhatsApp</a></div>';
    } else if (state.cat === "all" && !state.q) {
      html = CATS.map(function (c) {
        var g = list.filter(function (p) { return p.cats[0] === c.id; });
        if (!g.length) return "";
        return '<div class="group" id="g-' + c.id + '"><div class="group-head"><h3>' + esc(c.label) + '</h3><span>' + g.length + ' photo' + (g.length === 1 ? "" : "s") + '</span></div>' +
          '<div class="grid">' + g.map(cardHTML).join("") + '</div></div>';
      }).join("");
    } else {
      html = '<div class="grid">' + list.map(cardHTML).join("") + '</div>';
    }
    elRes.innerHTML = html;

    var label = state.cat === "all" ? "All Products" : byId[state.cat].label;
    elTitle.textContent = state.q ? 'Results for “' + state.q + '”' : label;
    elCount.textContent = list.length + " product photo" + (list.length === 1 ? "" : "s") +
      (state.cat !== "all" && state.q ? " in " + label : "") +
      (state.cat === "all" && !state.q ? " — each photo shows the products listed on its details page" : "");
    renderCats();
  }

  function setCat(id, updateUrl) {
    state.cat = id;
    if (updateUrl !== false && window.history && history.replaceState) {
      try { history.replaceState(null, "", id === "all" ? "products.html" : "products.html?cat=" + id); }
      catch (err) { /* file:// pages can't change URL — filtering still works */ }
    }
    render();
  }

  elList.addEventListener("click", function (e) {
    var b = e.target.closest(".cat-btn");
    if (!b) return;
    setCat(b.getAttribute("data-cat"));
    if (window.innerWidth <= 920) {
      var top = document.querySelector(".toolbar").getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: top, behavior: "smooth" });
    }
  });

  var t;
  elQ.addEventListener("input", function () {
    clearTimeout(t);
    t = setTimeout(function () { state.q = elQ.value.trim(); render(); }, 120);
  });

  /* ---------- Modal ---------- */
  var modal = document.getElementById("modal");
  var mImg = document.getElementById("mImg");
  var mTitle = document.getElementById("mTitle");
  var mTags = document.getElementById("mTags");
  var mList = document.getElementById("mList");
  var mWa = document.getElementById("mWa");
  var lastFocus = null;

  function openModal(id) {
    var p = ALL.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    lastFocus = document.activeElement;
    mImg.src = p.img;
    mImg.alt = p.title;
    mTitle.textContent = p.title;
    mTitle.setAttribute("dir", p.rtl ? "rtl" : "ltr");
    mTags.innerHTML = p.cats.map(function (c) { return '<span class="tag">' + esc(byId[c].label) + '</span>'; }).join("");
    mList.innerHTML = p.items.map(function (i) {
      return '<li><b>' + esc(i.name) + '</b><small>' + esc(i.info) + '</small></li>';
    }).join("");
    mWa.setAttribute("href", window.AS.wa("Hello Al-Shifa Veterinary Clinic & Store, I would like to ask about: " +
      p.items.map(function (i) { return i.name; }).join(", ")));
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("lock");
    document.getElementById("mClose").focus();
  }
  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lock");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  elRes.addEventListener("click", function (e) {
    var c = e.target.closest(".card");
    if (c) openModal(c.getAttribute("data-id"));
  });
  document.getElementById("mClose").addEventListener("click", closeModal);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
    if (e.key === "Tab" && modal.classList.contains("open")) {           // simple focus trap
      var f = modal.querySelectorAll("a[href],button");
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- Init (supports ?cat=injections) ---------- */
  var m = /[?&]cat=([a-z]+)/.exec(location.search);
  if (m && byId[m[1]]) state.cat = m[1];
  render();
})();
