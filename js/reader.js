/* Clinical Disease Guide — reading layer (25 Dec 2026)
   Themes, fonts (book serifs, legible sans, three handwriting faces), full-page or contents-beside layout,
   instant section jumps, a slim section bar, one-section-at-a-time reading, justified text,
   a selection toolbar (dictionary, Google, Wikipedia, Gemini, ChatGPT, Claude, Perplexity, copy)
   and a book finish for Save as PDF (running title, page numbers, theme ink).
   Loaded in <head> so the saved theme is applied before the first paint. Works alongside js/app.js
   without changing it: settings are added to the existing Reading panel. Saved in localStorage "cdg-reader". */
(function () {
  "use strict";
  var KEY = "cdg-reader", root = document.documentElement;
  var DEF = { rt: "classic", rf: "", rl: "side", rj: false, rb: true, instant: true, one: false };
  var P = {};
  try { P = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { P = {}; }
  for (var k in DEF) if (!(k in P)) P[k] = DEF[k];
  // ?rt=lavender&rf=literata in the address shows a theme for this visit only (used for PDF checks and sharing a look)
  try { var qs = new URLSearchParams(location.search); ["rt", "rf", "rl"].forEach(function (q) { if (qs.has(q)) P[q] = qs.get(q); }); } catch (e) {}

  var THEMES = [
    ["classic", "Classic", "The original paper look", "#F8F6F1", "#0F2C59", "#3A6B5C", "Lora,Georgia,serif"],
    ["lavender", "Lavender calm", "Soft blue-grey, like your slides", "#F3F5F9", "#29294F", "#CF4B72", "'Palatino Linotype',Palatino,'Book Antiqua',Lora,serif"],
    ["ivory", "Ivory book", "A printed textbook page", "#F6F1E6", "#2A201A", "#8C2F2F", "Literata,Georgia,serif"],
    ["sage", "Sage study", "Gentle green, calm for hours", "#EDF2EC", "#1D4A3C", "#B5543C", "Lora,Georgia,serif"],
    ["journal", "Handwritten book", "A real book written by hand", "#FBF4E4", "#1F2D6B", "#B23A2E", "Caveat,cursive"],
    ["notebook", "Notebook", "Ruled paper and neat handwriting", "#FFFDF6", "#1D3A8A", "#C0392B", "Caveat,Kalam,cursive"],
    ["sepia", "Sepia", "Warm e-reader paper", "#F1E7D0", "#5A361A", "#9A5B2A", "Lora,Georgia,serif"],
    ["midnight", "Midnight", "Deep indigo night", "#121528", "#D4D6F7", "#E0668C", "'Palatino Linotype',Palatino,Lora,serif"],
    ["graphite", "Graphite", "Quiet dark for night duty", "#141517", "#F1EBDD", "#9DC5B0", "Lora,Georgia,serif"]
  ];
  var FONTS = [
    ["", "Theme", "The theme's own fonts", "inherit"],
    ["literata", "Literata", "Book serif", "Literata,Georgia,serif"],
    ["garamond", "Garamond", "Classic book", "'EB Garamond',Garamond,serif"],
    ["palatino", "Palatino", "Elegant serif", "'Palatino Linotype',Palatino,'Book Antiqua',serif"],
    ["sans", "Clean sans", "Crisp and modern", "'Source Sans 3','Segoe UI',sans-serif"],
    ["hyper", "Hyperlegible", "Easiest letters", "'Atkinson Hyperlegible Next','Atkinson Hyperlegible',Verdana,sans-serif"],
    ["shantell", "Natural hand", "Real human handwriting", "'Shantell Sans',cursive"],
    ["kalam", "Neat hand", "Tidy handwriting", "Kalam,cursive"],
    ["patrick", "Marker hand", "Round handwriting", "'Patrick Hand',cursive"],
    ["caveat", "Flowing hand", "Pen script", "Caveat,cursive"],
    ["cursive", "Cursive", "Joined-up script", "'Dancing Script',cursive"],
    ["typewriter", "Typewriter", "Old typed notes", "'Courier Prime',monospace"]
  ];
  // Google Fonts families: one stylesheet each, so a missing family never blocks the others
  var GF = {
    literata: "Literata:ital,opsz,wght@0,7..72,400..700;1,7..72,400..700",
    garamond: "EB+Garamond:ital,wght@0,400..700;1,400..700",
    hyper: "Atkinson+Hyperlegible+Next:ital,wght@0,400..700;1,400..700",
    hyper2: "Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400",
    kalam: "Kalam:wght@300;400;700",
    patrick: "Patrick+Hand",
    caveat: "Caveat:wght@400..700",
    shantell: "Shantell+Sans:ital,wght,BNCE,INFM@0,300..800,-100..100,0..100;1,300..800,-100..100,0..100",
    cursive: "Dancing+Script:wght@400..700",
    typewriter: "Courier+Prime:ital,wght@0,400;0,700;1,400"
  };
  var NEEDS = { literata: ["literata"], garamond: ["garamond"], hyper: ["hyper", "hyper2"], kalam: ["kalam", "caveat"], patrick: ["patrick", "caveat"], caveat: ["caveat"], shantell: ["shantell", "caveat"], cursive: ["cursive"], typewriter: ["typewriter"] };
  var THEME_NEEDS = { ivory: ["literata"], sepia: ["literata"], notebook: ["kalam", "caveat"], journal: ["shantell", "caveat"] };
  var loaded = {};
  function loadFont(id) {
    if (loaded[id] || !GF[id]) return; loaded[id] = 1;
    var l = document.createElement("link"); l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=" + GF[id] + "&display=swap";
    (document.head || root).appendChild(l);
  }
  function fontsFor() {
    (THEME_NEEDS[P.rt] || []).forEach(loadFont);
    (NEEDS[P.rf] || []).forEach(loadFont);
  }

  function apply() {
    P.rt && P.rt !== "classic" ? root.setAttribute("data-rt", P.rt) : root.removeAttribute("data-rt");
    P.rf ? root.setAttribute("data-rf", P.rf) : root.removeAttribute("data-rf");
    root.setAttribute("data-rl", P.rl === "full" ? "full" : "side");
    P.rj ? root.setAttribute("data-rj", "1") : root.removeAttribute("data-rj");
    P.rb ? root.setAttribute("data-rb", "1") : root.removeAttribute("data-rb");
    P.instant ? root.setAttribute("data-rinstant", "1") : root.removeAttribute("data-rinstant");
    fontsFor();
    // the browser bar colour follows the page
    var t = THEMES.filter(function (x) { return x[0] === P.rt; })[0];
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", P.rt === "classic" ? "#0F2C59" : t[3]);
    document.dispatchEvent(new Event("cdg-theme"));   // js/app.js sets the light or dark tint that goes with the theme
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} apply(); }
  apply();   // before first paint
  // for the light/dark button and "Reset to default" in js/app.js
  window.CDG_THEME = { get: function () { return P.rt || "classic"; }, set: function (rt) { P.rt = rt; save(); }, reset: function () { P = Object.assign({}, DEF); save(); } };

  /* ---------- helpers ---------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  function toast(msg) {
    var t = $(".rd-toast"); if (t) t.remove();
    t = document.createElement("div"); t.className = "rd-toast"; t.setAttribute("role", "status"); t.textContent = msg;
    document.body.appendChild(t); setTimeout(function () { t.remove(); }, 3200);
  }
  function copyText(s) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(s).catch(function () { legacyCopy(s); });
    legacyCopy(s); return Promise.resolve();
  }
  function legacyCopy(s) {
    var ta = document.createElement("textarea"); ta.value = s; ta.style.cssText = "position:fixed;opacity:0;top:0";
    document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (e) {} ta.remove();
  }
  var chapterTitle = function () { var h = $("article .art-head h1"); return h ? h.textContent.trim() : ""; };
  var curPage = function () { var m = location.hash.match(/^#\/d\/([^/]+)/); return m ? m[1] : ""; };

  /* ---------- instant jumps: section links, contents, Next/Previous land at once ---------- */
  var nativeSIV = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = function (o) {
    var sec = this.closest && this.closest("article section.fold-sec");
    if (P.instant && o && typeof o === "object" && o.behavior === "smooth") { o = Object.assign({}, o, { behavior: "auto" }); }
    if (P.one && sec && this === sec) oneOpen(sec);
    var r = nativeSIV.call(this, o);
    if (sec && this === sec) { sec.classList.remove("rd-flash"); void sec.offsetWidth; sec.classList.add("rd-flash"); setTimeout(function () { sec.classList.remove("rd-flash"); }, 1200); }
    return r;
  };
  // one section at a time: close the others (no animation), remember the state like the app does
  function oneOpen(sec) {
    $$("article section.fold-sec").forEach(function (x) {
      if (x === sec || x.classList.contains("shut")) return;
      x.classList.add("noanim", "shut"); var b = $(".sec-tg", x); if (b) b.setAttribute("aria-expanded", "false");
      requestAnimationFrame(function () { requestAnimationFrame(function () { x.classList.remove("noanim"); }); });
    });
    try { var id = curPage(); if (id) sessionStorage.setItem("cdg-fold:" + id, JSON.stringify($$("article .fold-sec:not(.shut)").map(function (x) { return x.id; }))); } catch (e) {}
  }

  /* ---------- section bar ---------- */
  var barTick = 0, barLast = "";
  function markBar() {
    var bar = $("#view .rd-bar"); if (!bar) return;
    var secs = $$("#view article section.fold-sec"), lim = Math.max((parseFloat(getComputedStyle(root).getPropertyValue("--rd-top")) || 60) + 90, innerHeight * 0.3), cur = secs[0];
    secs.forEach(function (s) { if (s.getBoundingClientRect().top <= lim) cur = s; });
    if (!cur || cur.id === barLast) return; barLast = cur.id;
    $$("button", bar).forEach(function (b) {
      var on = b.getAttribute("data-rsec") === cur.id; b.classList.toggle("on", on);
      if (on) bar.scrollLeft = b.offsetLeft - bar.clientWidth / 2 + b.offsetWidth / 2;
    });
  }
  addEventListener("scroll", function () { if (barTick) return; barTick = setTimeout(function () { barTick = 0; markBar(); }, 90); }, { passive: true });
  function buildBar() {
    var art = $("#view article"); if (!art || $(".rd-bar", art)) return;
    barLast = "";
    var secs = $$("section.fold-sec", art); if (secs.length < 3) return;
    var bar = document.createElement("nav"); bar.className = "rd-bar on no-print"; bar.setAttribute("aria-label", "Chapter sections");
    bar.innerHTML = secs.map(function (s, i) { return '<button type="button" data-rsec="' + esc(s.id) + '"><i>' + (i + 1) + "</i>" + esc(s.getAttribute("data-title") || s.id) + "</button>"; }).join("");
    secs[0].parentNode.insertBefore(bar, secs[0]);
    var tb = $("#topbar"); if (tb) root.style.setProperty("--rd-top", tb.offsetHeight + "px");
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-rsec]"); if (!b) return;
      jumpTo(b.getAttribute("data-rsec"));
    });
    markBar();
  }
  function jumpTo(id) {
    var sec = document.getElementById(id); if (!sec) return;
    if (sec.classList.contains("shut")) { var tg = $(".sec-tg", sec); if (tg) tg.click(); }
    sec.scrollIntoView({ behavior: P.instant ? "auto" : "smooth", block: "start" });
    var p = curPage(); if (p) try { history.replaceState(history.state, "", "#/d/" + p + "/" + id); } catch (e) {}
  }
  // when one section opens in one-at-a-time mode, fold the rest
  document.addEventListener("click", function (e) {
    if (!P.one) return;
    var tg = e.target.closest && e.target.closest("article .sec-tg"); if (!tg) return;
    var sec = tg.closest("section.fold-sec");
    setTimeout(function () { if (sec && !sec.classList.contains("shut")) { oneOpen(sec); nativeSIV.call(sec, { block: "start" }); } }, 0);
  });

  /* ---------- selection toolbar ---------- */
  var IC = {
    def: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/></svg>',
    web: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    wiki: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9S14.5 18.3 12 21c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/></svg>',
    ai: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5c.5 4.6 2.9 7 7.5 7.5-4.6.5-7 2.9-7.5 7.5-.5-4.6-2.9-7-7.5-7.5 4.6-.5 7-2.9 7.5-7.5zM19 15.5c.25 2 1.25 3 3 3.25-1.75.25-2.75 1.25-3 3.25-.25-2-1.25-3-3-3.25 1.75-.25 2.75-1.25 3-3.25z"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg>'
  };
  var AIS = [
    ["gemini", "Gemini", function (q) { return "https://gemini.google.com/app?q=" + encodeURIComponent(q); }],
    ["chatgpt", "ChatGPT", function (q) { return "https://chatgpt.com/?q=" + encodeURIComponent(q); }],
    ["claude", "Claude", function (q) { return "https://claude.ai/new?q=" + encodeURIComponent(q); }],
    ["perplexity", "Perplexity", function (q) { return "https://www.perplexity.ai/search?q=" + encodeURIComponent(q); }]
  ];
  var selBox = null, defBox = null, selText = "", selTimer = 0;
  function hideSel() { if (selBox) { selBox.remove(); selBox = null; } }
  function hideDef() { if (defBox) { defBox.remove(); defBox = null; } }
  function selectionInfo() {
    var s = window.getSelection && window.getSelection(); if (!s || s.isCollapsed || !s.rangeCount) return null;
    var t = s.toString().replace(/\s+/g, " ").trim(); if (!t || t.length > 600) return null;
    var r = s.getRangeAt(0), n = r.commonAncestorContainer; n = n.nodeType === 1 ? n : n.parentElement;
    if (!n || !n.closest("#view") || n.closest("input,textarea,select,[contenteditable],.calc")) return null;
    var rect = r.getBoundingClientRect(); if (!rect || (!rect.width && !rect.height)) return null;
    return { text: t, rect: rect };
  }
  function place(el, rect, below) {
    var w = el.offsetWidth, h = el.offsetHeight, vw = document.documentElement.clientWidth;
    var x = Math.max(8, Math.min(vw - w - 8, rect.left + rect.width / 2 - w / 2));
    var top = below ? rect.bottom + 10 : rect.top - h - 10;
    var tb = $("#topbar"), minTop = (tb ? tb.getBoundingClientRect().bottom : 0) + 6;
    if (!below && top < minTop) top = rect.bottom + 10;
    el.style.left = x + scrollX + "px"; el.style.top = top + scrollY + "px";
  }
  function showSel() {
    var info = selectionInfo(); if (!info) { hideSel(); return; }
    selText = info.text;
    var words = selText.split(" ").length, single = words <= 3 && selText.length <= 40;
    if (!selBox) {
      selBox = document.createElement("div"); selBox.className = "rd-sel"; selBox.setAttribute("role", "toolbar"); selBox.setAttribute("aria-label", "Look up the selected text");
      document.body.appendChild(selBox);
      selBox.addEventListener("pointerdown", function (e) { e.preventDefault(); });   // keep the selection while tapping
      selBox.addEventListener("mousedown", function (e) { e.preventDefault(); });
      selBox.addEventListener("click", onSelClick);
    }
    selBox.innerHTML = (single ? '<button type="button" data-a="def">' + IC.def + "Define</button>" : "") +
      '<button type="button" data-a="google">' + IC.web + "Google</button>" +
      '<button type="button" data-a="wiki">' + IC.wiki + "Wikipedia</button><span class=\"sep\"></span>" +
      AIS.map(function (a) { return '<button type="button" data-a="' + a[0] + '">' + (a[0] === "gemini" ? IC.ai : "") + a[1] + "</button>"; }).join("") +
      '<span class="sep"></span><button type="button" data-a="copy" aria-label="Copy">' + IC.copy + "Copy</button>";
    var coarse = window.matchMedia && matchMedia("(pointer:coarse)").matches;
    place(selBox, info.rect, coarse);   // on touch screens sit below, clear of the phone's own menu
  }
  function prompt(t) {
    var ch = chapterTitle();
    return "Explain this clearly for a doctor or medical student, with the key facts, mechanism and clinical relevance:\n\n\"" + t + "\"" + (ch ? "\n\n(Context: the chapter \"" + ch + "\" in a clinical reference.)" : "");
  }
  function openUrl(u) { var w = window.open(u, "_blank", "noopener"); if (!w) location.assign(u); }
  function onSelClick(e) {
    var b = e.target.closest("button[data-a]"); if (!b) return;
    var a = b.getAttribute("data-a"), t = selText;
    var rect = selBox.getBoundingClientRect();
    if (a === "def") { hideSel(); define(t, rect); return; }
    if (a === "copy") { copyText(t).then(function () { toast("Copied"); }); hideSel(); return; }
    if (a === "google") { openUrl("https://www.google.com/search?q=" + encodeURIComponent(t)); hideSel(); return; }
    if (a === "wiki") { openUrl("https://en.wikipedia.org/w/index.php?search=" + encodeURIComponent(t)); hideSel(); return; }
    var ai = AIS.filter(function (x) { return x[0] === a; })[0]; if (!ai) return;
    var q = prompt(t);
    copyText(q).then(function () { toast("Question copied. If " + ai[1] + " opens with an empty box, paste it there."); });
    openUrl(ai[2](q)); hideSel();
  }
  document.addEventListener("selectionchange", function () { clearTimeout(selTimer); selTimer = setTimeout(showSel, 260); });
  addEventListener("scroll", function () { if (selBox && !selectionInfo()) hideSel(); }, { passive: true });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { hideSel(); hideDef(); } });
  document.addEventListener("pointerdown", function (e) { if (defBox && !e.target.closest(".rd-def")) hideDef(); }, true);
  addEventListener("hashchange", function () { hideSel(); hideDef(); });

  /* ---------- dictionary card ---------- */
  function define(t, rect) {
    hideDef();
    var w = t.replace(/^[^\w]+|[^\w]+$/g, "");
    defBox = document.createElement("div"); defBox.className = "rd-def"; defBox.setAttribute("role", "dialog"); defBox.setAttribute("aria-label", "Dictionary: " + w);
    var links = '<div class="more">' +
      '<a target="_blank" rel="noopener" href="https://www.merriam-webster.com/medical/' + encodeURIComponent(w) + '">Medical dictionary</a>' +
      '<a target="_blank" rel="noopener" href="https://medlineplus.gov/search/?query=' + encodeURIComponent(w) + '">MedlinePlus</a>' +
      '<a target="_blank" rel="noopener" href="https://www.google.com/search?q=' + encodeURIComponent("define " + w) + '">Google</a>' +
      '<a target="_blank" rel="noopener" href="https://en.wikipedia.org/w/index.php?search=' + encodeURIComponent(w) + '">Wikipedia</a></div>';
    defBox.innerHTML = '<button type="button" class="x" aria-label="Close">×</button><h5>' + esc(w) + '</h5><p class="ld">Looking up…</p>' + links;
    document.body.appendChild(defBox);
    $(".x", defBox).onclick = hideDef;
    place(defBox, rect, true);
    var box = defBox;
    if (!navigator.onLine) { $(".ld", box).textContent = "You are offline. The dictionary needs an internet connection."; return; }
    fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + encodeURIComponent(w.toLowerCase()))
      .then(function (r) { if (!r.ok) throw r.status; return r.json(); })
      .then(function (d) {
        if (box !== defBox) return;
        var e0 = d[0] || {}, ph = e0.phonetic || ((e0.phonetics || []).filter(function (p) { return p.text; })[0] || {}).text || "";
        var au = ((e0.phonetics || []).filter(function (p) { return p.audio; })[0] || {}).audio || "";
        var html = "";
        d.slice(0, 2).forEach(function (en) {
          (en.meanings || []).slice(0, 3).forEach(function (m) {
            html += '<span class="pos">' + esc(m.partOfSpeech || "") + "</span><ol>" + (m.definitions || []).slice(0, 3).map(function (df) {
              return "<li>" + esc(df.definition) + (df.example ? ' <span class="ex">“' + esc(df.example) + "”</span>" : "") + "</li>";
            }).join("") + "</ol>";
          });
        });
        var ld = $(".ld", box); if (!ld) return;
        var head = document.createElement("div");
        head.innerHTML = (ph ? '<p class="ph">' + esc(ph) + (au ? ' <button type="button" class="say" aria-label="Hear it">🔊</button>' : "") + "</p>" : "") + html;
        ld.replaceWith(head);
        var say = $(".say", box); if (say) say.onclick = function () { try { new Audio(au).play(); } catch (e) {} };
      })
      .catch(function () {
        var ld = box && $(".ld", box);
        if (ld) ld.textContent = "Not in the general dictionary (many medical terms are not). Try the medical dictionary or MedlinePlus below.";
      });
  }

  /* ---------- Reading settings: themes, fonts, layout and reading aids ---------- */
  function renderOpts() {
    var pressed = function (c) { return c ? "true" : "false"; };
    var themes = THEMES.map(function (t) {
      return '<button type="button" data-rk="rt" data-rv="' + t[0] + '" aria-pressed="' + pressed(P.rt === t[0]) + '">' +
        '<span class="sw" style="background:' + t[3] + ";color:" + t[4] + '"><b style="font-family:' + t[6] + '">Aa</b><s style="background:' + t[4] + '"></s><s style="background:' + t[4] + '"></s><u style="background:' + t[5] + '"></u></span>' +
        '<span class="nm">' + t[1] + "<small>" + t[2] + "</small></span></button>";
    }).join("");
    var fonts = FONTS.map(function (f) {
      return '<button type="button" data-rk="rf" data-rv="' + f[0] + '" aria-pressed="' + pressed(P.rf === f[0]) + '"><b style="font-family:' + (f[0] ? f[3] : "var(--hf)") + '">Aa</b><small>' + f[1] + "</small></button>";
    }).join("");
    var seg = function (key, opts) { return '<div class="seg">' + opts.map(function (o) { return '<button type="button" data-rk="' + key + '" data-rv="' + o[0] + '" aria-pressed="' + pressed(String(P[key]) === o[0]) + '">' + o[1] + "</button>"; }).join("") + "</div>"; };
    var tog = function (key, label) { return '<label class="toggle">' + label + '<input type="checkbox" data-rk="' + key + '"' + (P[key] ? " checked" : "") + "></label>"; };
    return '<div class="rd-opts">' +
      '<div class="opt"><b>Theme</b><div class="rd-themes">' + themes + "</div></div>" +
      '<div class="opt"><b>Font</b><div class="rd-fonts">' + fonts + "</div>" +
      '<div class="rd-sample"><b>Acute kidney injury</b>Oliguria means urine output under 0.5 mL/kg/h for 6 hours. Stop nephrotoxins and check potassium.</div></div>' +
      '<div class="opt"><b>Layout</b>' + seg("rl", [["side", "Contents beside"], ["full", "Full page"]]) + "</div>" +
      '<div class="opt"><b>Reading aids</b>' +
        tog("instant", "Jump straight to a section") + tog("rb", "Section bar at the top") + tog("one", "Open one section at a time") + tog("rj", "Justified text, like a book") +
      "</div></div>";
  }
  function preloadPreviewFonts() { ["literata", "garamond", "hyper", "shantell", "kalam", "patrick", "caveat", "cursive", "typewriter"].forEach(loadFont); }
  function enhancePanel() {
    var body = $("#prefsBody"); if (!body || $(".rd-opts", body)) return;
    body.insertAdjacentHTML("afterbegin", renderOpts());
    // the app's own Typeface choice is replaced by the Font grid; Page tint only shapes the Classic theme
    $$(".opt", body).forEach(function (o) {
      if (o.closest(".rd-opts")) return;
      var b = o.firstElementChild, name = b ? b.textContent.trim() : "";
      if (name === "Typeface") o.hidden = true;
      if (name === "Page tint") { o.hidden = P.rt !== "classic"; o.firstElementChild.textContent = "Classic tint"; }
      if (name === "Contents panel") o.hidden = P.rl === "full";
    });
  }
  function refreshPanel() { var o = $("#prefsBody .rd-opts"); if (o) o.remove(); enhancePanel(); }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".rd-opts button[data-rk]"); if (!b) return;
    var k = b.getAttribute("data-rk"), v = b.getAttribute("data-rv");
    P[k] = v;
    if (k === "rl" && v === "side") { var s = $("#tocShow"); if (s && root.dataset.toc === "closed") s.click(); }
    save(); refreshPanel(); afterLayoutChange();
  });
  document.addEventListener("change", function (e) {
    var c = e.target; if (!c.matches || !c.matches(".rd-opts input[type=checkbox]")) return;
    P[c.getAttribute("data-rk")] = c.checked; save(); afterLayoutChange();
  });
  function afterLayoutChange() {
    if (P.rb) buildBar();
    if (P.one) { var open = $$("article section.fold-sec:not(.shut)"); if (open.length > 1) oneOpen(open[0]); }
  }

  /* ---------- Save as PDF: running title and page numbers in the margins ---------- */
  function printStyle() {
    var t = chapterTitle(); if (!t) return;
    var q = function (s) { return '"' + s.replace(/\\/g, "").replace(/"/g, "'").slice(0, 90) + '"'; };
    var fam = getComputedStyle(root).getPropertyValue("--body") || "sans-serif";
    var col = "#7a7f8c", f = "font:7.6pt " + fam + ";color:" + col + ";";
    var css = "@page{size:A4;margin:17mm 16mm 18mm 16mm;" +
      "@top-left{content:" + q(t) + ";" + f + "vertical-align:bottom;padding-bottom:4mm}" +
      "@top-right{content:\"Clinical Disease Guide\";" + f + "vertical-align:bottom;padding-bottom:4mm}" +
      "@bottom-left{content:\"For qualified health professionals · check doses against your local formulary\";" + f + "}" +
      "@bottom-right{content:counter(page) \" / \" counter(pages);" + f + "}}" +
      "@page:first{@top-left{content:none}@top-right{content:none}}";
    var st = document.getElementById("rd-print");
    if (!st) { st = document.createElement("style"); st.id = "rd-print"; st.media = "print"; document.head.appendChild(st); }
    st.textContent = css;
  }
  addEventListener("beforeprint", printStyle);
  // print every folded detail (answers, image notes): a closed <details> keeps its space in print but is not drawn
  let printOpened = [];
  function openForPrint() { document.querySelectorAll("article details:not([open])").forEach(d => { d.open = true; printOpened.push(d); }); }
  addEventListener("beforeprint", openForPrint);
  addEventListener("afterprint", () => { printOpened.forEach(d => d.open = false); printOpened = []; });
  const mqPrint = matchMedia("print"); if (mqPrint.addEventListener) mqPrint.addEventListener("change", e => e.matches && openForPrint());

  /* PDF file maker (iPad / iPhone): theme ink for js/pdf-make.js */
  window.CDG_READER = {
    prefs: function () { return Object.assign({}, P); },
    _mark: function () { barLast = ""; markBar(); },
    set: function (o) { Object.assign(P, o || {}); save(); afterLayoutChange(); },
    pdfInk: function () {
      var map = {
        lavender: { head: "#29294F", accent: "#3F4796", hot: "#CF4B72", soft: "#F3F5F9" }, midnight: { head: "#29294F", accent: "#3F4796", hot: "#CF4B72", soft: "#F3F5F9" },
        ivory: { head: "#2A201A", accent: "#8C2F2F", hot: "#8C2F2F", soft: "#F8F4EC" }, sepia: { head: "#2A201A", accent: "#8C2F2F", hot: "#8C2F2F", soft: "#F8F4EC" },
        sage: { head: "#1D4A3C", accent: "#3A6B5C", hot: "#B5543C", soft: "#F2F6F1" }, graphite: { head: "#1D4A3C", accent: "#3A6B5C", hot: "#B5543C", soft: "#F2F6F1" },
        notebook: { head: "#1D3A8A", accent: "#C0392B", hot: "#C0392B", soft: "#FBF8EE" }, journal: { head: "#1F2D6B", accent: "#B23A2E", hot: "#B23A2E", soft: "#FBF5E8" }
      };
      return map[P.rt] || { head: "#0F2C59", accent: "#2F6656", hot: "#3A6B5C", soft: "#F6F5F1" };
    }
  };

  /* ---------- long chapter summaries: show the first sentences, the rest behind More ---------- */
  function tidySub() {
    var sub = $("#view .art-head .sub"); if (!sub || sub.getAttribute("data-rd")) return;
    sub.setAttribute("data-rd", "1");
    var full = sub.innerHTML, txt = sub.textContent; if (txt.length <= 260) return;
    var parts = txt.split(/(?<=[.!?])\s+(?=[A-Z0-9(])/), short = "";
    for (var i = 0; i < parts.length; i++) { if (short && (short + " " + parts[i]).length > 240) break; short += (short ? " " : "") + parts[i]; if (short.length >= 110) break; }
    if (!short || short.length > 300) short = txt.slice(0, 220).replace(/\s+\S*$/, "") + "…";
    sub.textContent = short + " ";
    var more = document.createElement("button"); more.type = "button"; more.className = "rd-more"; more.textContent = "More";
    more.onclick = function () { sub.innerHTML = full; };
    sub.appendChild(more);
  }

  /* ---------- Share: system share sheet where available, otherwise copy the link ---------- */
  function addShare() {
    if ($("#rdShareBtn")) return;
    var mode = $("#modeBtn"); if (!mode) return;
    var b = document.createElement("button"); b.type = "button"; b.className = "aa"; b.id = "rdShareBtn";
    b.title = "Share this guide or the page you are reading"; b.setAttribute("aria-label", "Share");
    b.innerHTML = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="m8.3 10.8 7.4-4.4M8.3 13.2l7.4 4.4"/></svg><span class="aa-txt">Share</span>';
    b.addEventListener("click", sharePage);
    mode.parentNode.insertBefore(b, mode);
  }
  function sharePage() {
    var home = !location.hash || location.hash === "#/" || location.hash === "#";
    var h = $("#view h1"), page = chapterTitle() || (h ? h.textContent.trim() : "");
    var url = location.href.split("?")[0];
    var title = home || !page ? "Clinical Disease Guide" : page + " — Clinical Disease Guide";
    var text = home || !page ? "Clinical Disease Guide: evidence-based diseases, drugs, doses and calculators for Bhutan and South Asia." : page + " in the Clinical Disease Guide.";
    if (navigator.share && /^https?:/.test(location.protocol)) {
      navigator.share({ title: title, text: text, url: url }).catch(function (e) { if (e && e.name !== "AbortError") copyLink(url); });
    } else copyLink(url);
  }
  function copyLink(url) { copyText(url).then(function () { toast("Link copied — paste it into a message to share."); }); }

  /* ---------- wire up once the page exists ---------- */
  function start() {
    addShare(); btLinks();
    var bv = $("#view"); if (bv) new MutationObserver(function () { btLinks(); }).observe(bv, { childList: true });
    var rs = $("#results"); if (rs) new MutationObserver(function () { kwFirst(rs); }).observe(rs, { childList: true });
    var view = $("#view"); if (!view) return;
    new MutationObserver(function () { printStyle(); tidySub(); if (P.rb) buildBar(); if (P.one) { var open = $$("article section.fold-sec:not(.shut)"); if (open.length > 1) oneOpen(open[0]); } }).observe(view, { childList: true });
    var pb = $("#prefsBody");
    if (pb) new MutationObserver(enhancePanel).observe(pb, { childList: true });
    var aa = $("#aaBtn"); if (aa) aa.addEventListener("click", preloadPreviewFonts);
    if (P.rb) buildBar();
    addEventListener("resize", function () { var tb = $("#topbar"); if (tb) root.style.setProperty("--rd-top", tb.offsetHeight + "px"); }, { passive: true });
  }
  /* ---------- Connected pages: long link lists fold away; plain-language footer note ---------- */
  var NOTE = "Written for doctors, nurses and pharmacists. Please check each dose against the product you are giving and your local protocol before prescribing.";
  function tidyDrugPage() {
    $$(".conn-row:not([data-rdc])").forEach(function (row) {
      row.setAttribute("data-rdc", "1");
      var h = $("h3", row), pills = $$(".cpill:not(.conn-more)", row);
      if (!h || pills.length <= 10) return;
      var title = h.textContent.trim();
      h.innerHTML = '<button type="button" class="rd-conn-tg" aria-expanded="false"><span>' + esc(title) + '</span><b>' + pills.length + '</b><i aria-hidden="true"></i></button>';
      row.classList.add("rd-conn-shut");
    });
    var n = $(".dref-note:not([data-rdn])");
    if (n) { n.setAttribute("data-rdn", "1"); var t = n.firstChild; if (t && t.nodeType === 3) t.nodeValue = NOTE; }
    var k = $(".dref-note .unv-key:not([data-rdn])");
    if (k) { k.setAttribute("data-rdn", "1"); k.textContent = " † A dagger marks a point still being checked against a primary source."; }
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".rd-conn-tg"); if (!b) return;
    var row = b.closest(".conn-row"), open = row.classList.toggle("rd-conn-shut") === false;
    b.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) { $$(".conn-rest", row).forEach(function (r) { r.hidden = false; }); $$(".conn-more", row).forEach(function (m) { m.remove(); }); }
  });
  new MutationObserver(function () { tidyDrugPage(); }).observe(document.documentElement, { childList: true, subtree: true });

  /* ---------- Search: a disease whose common name is exactly what was typed ("flu", "piles", "lou gehrig disease") comes first ---------- */
  var KWX = null, KWP = null, KWN = 0;
  function kwNorm(x) { return String(x).toLowerCase().replace(/[\u2019'`]/g, "").replace(/[^a-z0-9+]+/g, " ").trim(); }
  function kwIndex() {
    var P = window.CDG_CAT && CDG_CAT.pages; if (!P) return null;
    if (KWX && KWP === P && KWN > 0) return KWX;   // the catalog may arrive in parts; build again until it has keywords
    KWX = {}; KWP = P; KWN = 0;
    P.forEach(function (p) { if (p.keywords && p.keywords.length) KWN++; (p.keywords || []).forEach(function (k) { var n = kwNorm(k); if (n.length < 2) return; var l = KWX[n] || (KWX[n] = []); if (l.indexOf(p) < 0) l.push(p); }); });
    return KWX;
  }
  function kwFirst(res) {
    var q = $("#topbar input[type=search], input[type=search]"), X = kwIndex(); if (!q || !X) return;
    var n = kwNorm(q.value); if (n.length < 2) return; var hit = X[n]; if (!hit) return;
    var qw = n.split(" "), w = function (p) { var t = " " + kwNorm(p.title) + " "; return qw.every(function (x) { return t.indexOf(" " + x + " ") > -1 || t.indexOf(" " + x + "s ") > -1; }) ? 0 : 1; };
    if (hit.length > 3) hit = hit.filter(function (p) { return !w(p); });   // a common word: only the pages that carry it in their name
    if (!hit.length || hit.length > 3) return;
    hit = hit.slice().sort(function (a, b) { return w(a) - w(b); });   // a page that also has the words in its name first
    var links = $$("a.res", res); if (!links.length) return;
    var tag = n + "|" + links.length + "|" + (links[0].getAttribute("href") || ""); if (res.__kw === tag) return; res.__kw = tag;   // never act twice on the same list
    if (hit.every(function (p, i) { return links[i] && links[i].getAttribute("href") === "#/d/" + p.id; })) return;   // already first (also stops this observer looping)
    if (links.slice(0, 3).some(function (a) { return kwNorm($("b", a) ? $("b", a).textContent : "") === n; })) return;   // something named exactly that is already near the top
    hit.slice().reverse().forEach(function (p) {
      var href = "#/d/" + p.id, a = links.filter(function (l) { return l.getAttribute("href") === href; })[0];
      if (!a) { a = document.createElement("a"); a.className = "res"; a.href = href; a.innerHTML = '<span class="kind">Disease</span><b>' + esc(p.title) + "</b><small>" + esc(q.value.trim()) + " is another name</small>"; }
      res.insertBefore(a, res.querySelector("a.res"));
    });
    links = $$("a.res", res); links.forEach(function (a, i) { a.setAttribute("data-i", i); });
    res.__kw = n + "|" + links.length + "|" + (links[0].getAttribute("href") || "");
  }


  /* ---------- Bhutan guidelines ⇄ disease chapters and drug monographs (links built into js/bt-links.js by _work/btlink/build.js) ---------- */
  var BTX_V = "7c6fca4319", btxP = null;
  function btx() {
    if (window.CDG_BTX) return Promise.resolve(window.CDG_BTX);
    return btxP || (btxP = new Promise(function (ok, no) { var sc = document.createElement("script"); sc.src = "js/bt-links.js?v=" + BTX_V; sc.onload = function () { ok(window.CDG_BTX); }; sc.onerror = function () { btxP = null; no(); }; document.head.appendChild(sc); }));
  }
  function btCase(n) { return n.replace(/(^|[\s-])([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); }); }
  function btPills(list) { return list.map(function (x) { return '<a class="cpill rd-bt-pill" href="' + esc(x[0]) + '">' + esc(x[1]) + '</a>'; }).join(""); }
  function btLinks() {
    var h = location.hash, m;
    if ((m = h.match(/^#\/fdb\/([^/?]+)/))) {
      var conn = $("#view section.conn"); if (!conn || $(".rd-btx", conn)) return;
      var id = decodeURIComponent(m[1]);
      btx().then(function (X) {
        var L = (X.drug[id] || []).map(function (i) { return X.S[i]; }); if (!L.length || !conn.isConnected || $(".rd-btx", conn)) return;
        var row = document.createElement("div"); row.className = "conn-row rd-btx";
        row.innerHTML = "<h3>Bhutan guidelines</h3><div class=\"conn-pills\">" + btPills(L) + "</div>";
        conn.appendChild(row); tidyDrugPage();
      }).catch(function () {});
    } else if ((m = h.match(/^#\/drug\/([^/?]+)/))) {   // Bhutan drug library page: find the monograph by name
      var lh = $("#view .art-head"); if (!lh || $(".rd-btx", lh)) return;
      var nm = decodeURIComponent(m[1]).toLowerCase().replace(/\s*\(.*$/, "").trim();
      btx().then(function (X) {
        if (!lh.isConnected || $(".rd-btx", lh)) return;
        var id = X.drug[nm.replace(/\s+/g, "-")] ? nm.replace(/\s+/g, "-") : Object.keys(X.N).filter(function (k) { return X.N[k] === nm; })[0];
        var L = id ? (X.drug[id] || []).slice(0, 8).map(function (i) { return X.S[i]; }) : []; if (!L.length) return;
        var d = document.createElement("div"); d.className = "related rd-btx";
        d.innerHTML = "Bhutan guidelines " + btPills(L).replace(/cpill rd-bt-pill/g, "rd-bt-pill");
        var act = $(".art-actions", lh); act ? act.after(d) : lh.appendChild(d);
      }).catch(function () {});
    } else if ((m = h.match(/^#\/d\/([^/?]+)/))) {
      var head = $("#view .art-head"); if (!head || $(".rd-btx", head)) return;
      var did = decodeURIComponent(m[1]);
      btx().then(function (X) {
        var L = X.dis[did] || []; if (!L.length || !head.isConnected || $(".rd-btx", head)) return;
        var d = document.createElement("div"); d.className = "related rd-btx";
        d.innerHTML = "Bhutan guidelines " + btPills(L).replace(/cpill rd-bt-pill/g, "rd-bt-pill");
        var rel = $(".related", head); rel ? rel.after(d) : head.appendChild(d);
      }).catch(function () {});
    } else if ((m = h.match(/^#\/bt\/([^/?]+)/)) && window.CDG_BT && CDG_BT.isCh("#/bt/" + m[1])) {
      var bh = $("#view .art-head"); if (!bh || $(".rd-btx", bh)) return;
      var pre = "#/bt/" + m[1];
      btx().then(function (X) {
        if (!bh.isConnected || $(".rd-btx", bh)) return;
        var dis = [], seen = {};
        Object.keys(X.dis).forEach(function (id) { if (X.dis[id].some(function (x) { return x[0] === pre || x[0].indexOf(pre + "/") === 0; })) dis.push(id); });
        var cat = (window.CDG_CAT && CDG_CAT.pages) || [], tt = {}; cat.forEach(function (p) { tt[p.id] = p.title; });
        var dl = dis.filter(function (id) { return tt[id]; }).map(function (id) { return ["#/d/" + id, tt[id]]; });
        var dr = [];
        (X.C[pre] || []).forEach(function (id) { if (!seen[id]) { seen[id] = 1; dr.push(["#/fdb/" + id, btCase(X.N[id] || id)]); } });
        if (!dl.length && !dr.length) return;
        var box = document.createElement("section"); box.className = "conn rd-btx no-print";
        box.innerHTML = (dl.length ? '<div class="conn-row"><h3>Disease chapters in this app</h3><div class="conn-pills">' + btPills(dl) + "</div></div>" : "") +
          (dr.length ? '<div class="conn-row"><h3>Medicines in this guideline</h3><div class="conn-pills">' + btPills(dr) + "</div></div>" : "");
        bh.appendChild(box); tidyDrugPage();
      }).catch(function () {});
    }
  }
  addEventListener("hashchange", function () { setTimeout(btLinks, 60); });

  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", start) : start();
})();
