/* Clinical Disease Guide: the look of the whole app (28 Dec 2026)
   Classic (no attribute, exactly as before), Ultramarine (data-design="azure") or Pine and coral (data-design="pine").
   Chosen under Aa, "Design", and saved on the device in localStorage "cdg-design". The styles are in css/design.css.
   Loaded in <head> after js/reader.js, so the saved look is there before the first paint. A design brings its own colours in
   light and dark; choosing one of the reading themes goes back to Classic. The same pages and the same content in every design. */
(function () {
  "use strict";
  var KEY = "cdg-design", root = document.documentElement;
  var LIST = [
    ["", "Classic", "The guide as you know it", "#F8F6F1", "#0F2C59", "#3A6B5C", "Lora,Georgia,serif"],
    ["azure", "Ultramarine", "Clean white and strong blue", "#1a35c9", "#ffffff", "#ffd257", "'Hanken Grotesk',sans-serif"],
    ["pine", "Pine and coral", "Deep green, soft round pages", "#0c4037", "#ffffff", "#ff7a59", "'Bricolage Grotesque',sans-serif"]
  ];
  var FONT = { azure: "Hanken+Grotesk:ital,wght@0,400..800;1,400..700", pine: "Bricolage+Grotesque:opsz,wght@12..96,600..800&family=Figtree:ital,wght@0,400..800;1,400..700" };
  var BAR = { azure: ["#1a35c9", "#0f1a5e"], pine: ["#0c4037", "#0a2d27"] };
  var S = {};
  try { S = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { S = {}; }
  if (typeof S !== "object") S = {};
  try { var q = new URLSearchParams(location.search).get("design"); if (q !== null) S = { d: q === "classic" ? "" : q, nav: S.nav }; } catch (e) {}   // for this visit only
  if (!FONT[S.d]) S.d = "";
  var loaded = {}, $ = function (s, r) { return (r || document).querySelector(s); };
  function font(d) {
    if (!FONT[d] || loaded[d]) return; loaded[d] = 1;
    var l = document.createElement("link"); l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=" + FONT[d] + "&display=swap";
    (document.head || root).appendChild(l);
  }
  function apply() {
    if (S.d) {
      root.setAttribute("data-design", S.d); root.removeAttribute("data-rt"); font(S.d);
      S.nav === false ? root.removeAttribute("data-dznav") : root.setAttribute("data-dznav", "1");
      var m = $('meta[name="theme-color"]'); if (m) m.setAttribute("content", BAR[S.d][root.getAttribute("data-tint") === "sepia" ? 1 : 0]);
    } else { root.removeAttribute("data-design"); root.removeAttribute("data-dznav"); }
  }
  function save() { try { S.d || S.nav === false ? localStorage.setItem(KEY, JSON.stringify(S)) : localStorage.removeItem(KEY); } catch (e) {} }
  function set(d) {
    var was = S.d; S.d = FONT[d] ? d : ""; save();
    if (!S.d && was && window.CDG_THEME) window.CDG_THEME.set(window.CDG_THEME.get());   // the reading theme shows again
    apply(); decorate(); panel();
    window.dispatchEvent(new Event("resize"));   // the top bar may be taller or lower now
  }
  apply();
  // js/reader.js writes the reading theme on <html> each time a setting changes: while a design is on, the design keeps the page
  document.addEventListener("cdg-theme", function () { if (S.d) { apply(); setTimeout(apply, 0); } });

  /* ---------- the menu: at the foot of the screen on a phone, under the top bar on a computer ---------- */
  var ic = function (p) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + "</svg>"; };
  var NAV = [
    ["#/", "Home", /^#?\/?$/, '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/>'],
    ["#/az", "Diseases", /^#\/(az|d|spec)(\/|$)/, '<path d="M6 3.5h11a1.5 1.5 0 0 1 1.5 1.5v15.5H7A2 2 0 0 1 5 18.5V5a1.5 1.5 0 0 1 1-1.5z"/><path d="M5 18.5a2 2 0 0 1 2-2h11.5M9 8h6M9 11.5h4"/>'],
    ["#/drugs", "Drugs", /^#\/(drugs|drug|fdb)(\/|$)/, '<path d="M10.5 20.5a5 5 0 0 1-7-7l10-10a5 5 0 0 1 7 7z"/><path d="M8.5 8.5l7 7"/>'],
    ["#/bt", "Bhutan", /^#\/bt(\/|$)/, '<path d="M12 2.500l-5.500 4h11z"/><path d="M7.800 6.500v3.500h8.400V6.500"/><path d="M2.800 13.800 5.500 10h13l2.700 3.800z"/><path d="M4.800 13.800v7h14.400v-7"/><path d="M10 20.800v-3.600h4v3.600M7.500 17h.01M16.500 17h.01"/>'],
    ["#/game", "Quest", /^#\/game(\/|$)/, '<path d="M12 20s-7.5-4.600-7.5-10.200A4.3 4.3 0 0 1 12 7.200a4.3 4.3 0 0 1 7.5 2.600C19.5 15.400 12 20 12 20z"/>'],
    ["#/learn", "Learn", /^#\/learn(\/|$)/, '<path d="M3 12h4l2.5-7 4.5 14 2.5-7H21"/>'],
    ["#/calcs", "Calculators", /^#\/calcs(\/|$)/, '<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/>'],
    ["#/opd", "OPD consult", /^#\/opd(\/|$)/, '<path d="M6 3.5v5a4 4 0 0 0 8 0v-5M10 12.5V16a4.5 4.5 0 0 0 9 0v-2.5"/><circle cx="19" cy="11.5" r="2"/>']
  ];
  function nav() {
    var n = $("#dzNav");
    if (!S.d || S.nav === false) { if (n) n.remove(); return; }
    if (!n) {
      n = document.createElement("nav"); n.id = "dzNav"; n.className = "dz-nav no-print"; n.setAttribute("aria-label", "Main menu");
      n.innerHTML = NAV.map(function (x) { return '<a href="' + x[0] + '"><i>' + ic(x[3]) + "</i><span>" + x[1] + "</span></a>"; }).join("");
      var tb = $("#topbar"); if (!tb) return; tb.parentNode.insertBefore(n, tb.nextSibling);
    }
    var h = location.hash;
    [].forEach.call(n.children, function (a, i) { NAV[i][2].test(h) ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); });
  }

  /* ---------- small changes to the page itself, made and undone with the design ---------- */
  function decorate() {
    nav();
    var head = $("#view .art-head"), top = head && $(".dz-top", head);
    if (head && S.d && !top) {   // the coloured part of a chapter holds the name, the age tabs and the summary; the picture and buttons stand below it
      var sub = $(".sub", head);
      if (sub && sub.parentNode === head) {
        top = document.createElement("div"); top.className = "dz-top";
        while (head.firstChild && head.firstChild !== sub) top.appendChild(head.firstChild);
        top.appendChild(sub); head.insertBefore(top, head.firstChild);
      }
    } else if (top && !S.d) { while (top.firstChild) head.insertBefore(top.firstChild, top); top.remove(); }
  }

  /* ---------- the choice, first in the Aa panel ---------- */
  function panel() {
    var body = $("#prefsBody"); if (!body || !body.firstElementChild) return;
    var old = $(".dz-opt", body); if (old) old.remove();
    LIST.forEach(function (x) { font(x[0]); });
    body.insertAdjacentHTML("afterbegin", '<div class="opt dz-opt"><b>Design</b><div class="dz-picks">' + LIST.map(function (x) {
      return '<button type="button" data-dz="' + x[0] + '" aria-pressed="' + (S.d === x[0]) + '"><span class="dz-pv" style="background:' + x[3] + ";color:" + x[4] + '"><b style="font-family:' + x[6] + '">Aa</b><i style="background:' + x[5] + '"></i></span><strong>' + x[1] + "</strong><small>" + x[2] + "</small></button>";
    }).join("") + "</div>" + (S.d ? '<label class="toggle">Menu bar<input type="checkbox" data-dznav-in' + (S.nav === false ? "" : " checked") + "></label>" : "") + "</div>");
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-dz]"); if (b) { set(b.getAttribute("data-dz")); var f = $('[data-dz="' + S.d + '"]'); if (f) f.focus(); return; }
    if (S.d && e.target.closest && (e.target.closest('.rd-opts button[data-rk="rt"]') || e.target.closest("[data-reset]"))) { S = { d: "" }; save(); setTimeout(function () { set(""); }, 0); }
  }, true);
  document.addEventListener("change", function (e) {
    if (!e.target.matches || !e.target.matches("[data-dznav-in]")) return;
    S.nav = e.target.checked; save(); apply(); nav(); window.dispatchEvent(new Event("resize"));
  });
  addEventListener("hashchange", nav);
  function start() {
    var v = $("#view"), pb = $("#prefsBody"); if (!v) return;
    new MutationObserver(function () { if (S.d) decorate(); }).observe(v, { childList: true });
    if (pb) new MutationObserver(function () { if (pb.firstElementChild && !$(".dz-opt", pb)) panel(); }).observe(pb, { childList: true });
    if (S.d) decorate();
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", start) : start();
  window.CDG_DESIGN = { get: function () { return S.d; }, set: set };
})();
