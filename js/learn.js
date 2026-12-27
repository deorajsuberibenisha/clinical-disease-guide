/* Interactive learning (25 Dec 2026): ECG, echo, X-ray, ultrasound and blood gases, as they look at the bedside.
   Lessons are data: CDG_LEARN.add(section, [lesson, …]) in js/learn-ecg*.js, learn-gas.js, learn-echo.js, learn-usg.js, learn-xray.js. */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const KEY = "cdg-learn-v1"; let P = {}; try { P = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} };
  const SEC = [["ecg", "ECG", "Live 12-lead and monitor, with the treatment"], ["echo", "Echo", "Real moving hearts and what to do next"], ["usg", "Ultrasound", "Lungs, belly, injury, pregnancy, eyes and skin"], ["xray", "X-ray", "Real films with the findings marked"], ["ct", "CT", "Head, chest, belly and trauma scans"], ["mri", "MRI", "Brain, spine, joints, belly and safety"], ["gas", "Blood gases", "ABG and VBG, read step by step"], ["lab", "Lab tests", "Blood, urine, stool and fluids, for adults and children"]];
  const L = {}; SEC.forEach(s => { L[s[0]] = []; }); const BY = {};
  let stopAll = []; const keep = x => { if (x && x.stop) stopAll.push(x); return x; };
  const clean = () => { stopAll.forEach(x => { try { x.stop(); } catch (e) {} }); stopAll = []; };
  addEventListener("hashchange", () => { if (!/^#\/learn/.test(location.hash)) clean(); });
  function add(sec, list) { list.forEach(l => { if (BY[l.id]) { if (BY[l.id].stub && !l.stub) { Object.assign(BY[l.id], l); delete BY[l.id].stub; } return; } l.sec = sec; BY[l.id] = l; L[sec].push(l); }); L[sec].sort((a, b) => (b.th ? 1 : 0) - (a.th ? 1 : 0)); }
  const link = l => `#/learn/${l.sec}/${l.id}`;
  const nameOf = s => SEC.find(x => x[0] === s)[1];

  /* ---------- hub: grouped icon tiles, movable and customisable (27 Dec 2026) ---------- */
  const SVG = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    trace: '<path d="M2.5 12.5h4l2-6 3.6 12 2.6-9 1.5 3h5.3"/>',
    heart: '<path d="M12 20S3.5 15 3.5 9.2A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8.5 2.2C20.500 15 12 20 12 20z"/><path d="M7.5 12h2.2l1.3-2.4 2 4.4 1.2-2h2.3"/>',
    probe: '<path d="M10 3h4v5l-2 2-2-2z"/><path d="M8.2 13.2a5.5 5.5 0 0 1 7.6 0M5.6 16a9.3 9.3 0 0 1 12.800 0M3.2 19a13 13 0 0 1 17.600 0"/>',
    chest: '<path d="M12 3.5v17M12 7C9 6 5 8 5 12M12 11c-3-1-6 .5-6.500 4M12 15c-2.500-.8-4.500 0-5.500 2.500M12 7c3-1 7 1 7 5M12 11c3-1 6 .5 6.500 4M12 15c2.500-.8 4.500 0 5.500 2.500"/>',
    ring: '<circle cx="12" cy="11" r="8"/><circle cx="12" cy="11" r="3.200"/><path d="M5 21h14"/>',
    brain: '<path d="M12 5.5C11 3.600 7.500 3.800 7.200 6.400 4.800 6.800 4 9.500 5.300 11.200 3.800 13 4.600 16 7.200 16.400c.3 2.800 3.800 3.600 4.800 1.600 1 2 4.500 1.200 4.800-1.600 2.600-.4 3.400-3.400 1.900-5.200 1.300-1.700.5-4.400-1.900-4.800C16.500 3.800 13 3.600 12 5.500zM12 5.500V18"/>',
    bubbles: '<circle cx="8.500" cy="14.500" r="5"/><circle cx="16.500" cy="8" r="3.500"/><circle cx="17" cy="17.500" r="2"/>',
    drop: '<path d="M12 3.500s6.500 7 6.500 11.500a6.500 6.500 0 0 1-13 0C5.500 10.500 12 3.500 12 3.500z"/><path d="M9 15.500a3 3 0 0 0 3 3"/>',
    tube: '<path d="M8 3h8M9.500 3v14.500a2.500 2.500 0 0 0 5 0V3M9.500 11h5"/>',
    scope: '<path d="M9 3.500l4 2-3.500 7-4-2zM8 12.500a6.500 6.500 0 0 0 8 6M5 21h14M17 9a6 6 0 0 1-1 9.500"/>',
    target: '<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="4.500"/><circle cx="12" cy="12" r=".8"/>',
    steth: '<path d="M6 3.500v6a4.500 4.500 0 0 0 9 0v-6M10.500 14v1.500a4.800 4.800 0 0 0 9.500 0V13"/><circle cx="20" cy="11" r="2"/>',
    star: '<path d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.800-5.200-2.800-5.200 2.800 1-5.800-4.300-4.100 5.900-.8z"/>'
  };
  const COL = ["#c0392b", "#d35400", "#b7791f", "#2f7d57", "#0f766e", "#1d6fa5", "#3b5bdb", "#6d4bc3", "#a03d7c", "#47566b"];
  const GRP = [["heart", "Heart"], ["img", "Imaging"], ["lab", "Bloods and lab"], ["prac", "Practice"]];
  const TILE = { ecg: ["heart", "trace", 0], echo: ["heart", "heart", 8], xray: ["img", "chest", 9], usg: ["img", "probe", 4], ct: ["img", "ring", 5], mri: ["img", "brain", 7], lab: ["lab", "drop", 0, "Bloods and lab"], gas: ["lab", "bubbles", 6], practice: ["prac", "target", 3, "Practise"] };
  const HKEY = "cdg-learn-home-v1";
  const loadHome = () => { let h; try { h = JSON.parse(localStorage.getItem(HKEY)); } catch (e) {} h = h && h.g && h.t ? h : { g: {}, t: {} }; const seen = new Set(); GRP.forEach(g => { h.g[g[0]] = (h.g[g[0]] || []).filter(id => TILE[id] && !seen.has(id) && seen.add(id)); }); Object.keys(TILE).forEach(id => { if (!seen.has(id)) h.g[TILE[id][0]].push(id); }); return h; };
  const saveHome = h => { try { localStorage.setItem(HKEY, JSON.stringify(h)); } catch (e) {} };

  function hub(v) {
    document.title = "Interactive learning · Clinical Disease Guide";
    const all = Object.values(BY), done = all.filter(l => P[l.id] && P[l.id].q).length, last = P._last && BY[P._last];
    let H = loadHome(), edit = false, sel = null;
    v.innerHTML = `<div class="lr lr-hub"><header class="lr-top lr-hhead"><div><h1>Interactive learning</h1><p>See it live, read it step by step, then treat it.</p></div><button type="button" class="lr-btn" data-edit aria-pressed="false">Customise</button></header>
      <p class="lr-hint" hidden>Drag a tile to move it, also into another group. Tap a tile to change its colour, icon, size or name.</p>
      <div class="lr-home"></div><div class="lr-panel" hidden></div>
      ${last ? `<a class="lr-cont" href="${link(last)}"><small>Continue</small><b>${esc(last.t)}</b><span>${nameOf(last.sec)}</span></a>` : ""}
      <div class="lr-hero" data-hero></div><div class="lr-herocap"><span>Normal sinus rhythm, running now</span></div>
      ${done ? `<p class="lr-prog">${done} of ${all.length} lessons finished on this device.</p>` : ""}</div>`;
    const root = v.querySelector(".lr-hub"), home = v.querySelector(".lr-home"), panel = v.querySelector(".lr-panel"), eb = v.querySelector("[data-edit]");
    const has = id => id === "practice" || (L[id] && L[id].length);
    const cfg = id => Object.assign({ c: COL[TILE[id][2]], i: TILE[id][1], name: TILE[id][3] || nameOf(id) }, H.t[id]);
    const sub = id => { if (id === "practice") return "Cases and questions"; const n = L[id].length, d = L[id].filter(l => P[l.id] && P[l.id].q).length; return `${n} ${id === "lab" ? "page" : "lesson"}${n > 1 ? "s" : ""}${d ? ` · ${d} done` : ""}`; };
    function tile(id) {
      const c = cfg(id), photo = c.i === "photo" && id !== "practice", ico = photo ? `<span class="lr-ico photo" data-pic="${id}"></span>` : `<span class="lr-ico">${SVG(ICON[c.i] || ICON[TILE[id][1]])}</span>`;
      const inner = `${ico}<span class="lr-tt"><b>${esc(c.name)}</b><small>${sub(id)}</small></span>`, cls = `lr-tile${c.big ? " big" : ""}${c.hide ? " off" : ""}${sel === id ? " sel" : ""}`;
      return edit ? `<button type="button" class="${cls}" data-id="${id}" style="--tc:${c.c}" aria-pressed="${sel === id}">${inner}</button>` : `<a class="${cls}" data-id="${id}" style="--tc:${c.c}" href="#/learn/${id}">${inner}</a>`;
    }
    function draw() {
      home.innerHTML = GRP.map(g => { const ids = H.g[g[0]].filter(id => has(id) && (edit || !cfg(id).hide)); return ids.length || edit ? `<section class="lr-set"><h2>${g[1]}</h2><div class="lr-tiles" data-g="${g[0]}">${ids.map(tile).join("")}</div></section>` : ""; }).join("");
      home.querySelectorAll("[data-pic]").forEach(el => pic(el, el.dataset.pic));
      drawPanel();
    }
    function drawPanel() {
      panel.hidden = !edit; if (!edit) return;
      if (!sel) { panel.innerHTML = '<button type="button" class="lr-btn" data-reset>Reset to the original layout</button>'; return; }
      const c = cfg(sel), name = esc(c.name);
      panel.innerHTML = `<label class="lr-f">Name <input type="text" maxlength="24" value="${name}" data-name></label>
        <div class="lr-f">Colour <div class="lr-sw">${COL.map(x => `<button type="button" data-col="${x}" style="--tc:${x}" aria-label="Colour ${x}" aria-pressed="${x === c.c}"></button>`).join("")}<input type="color" value="${c.c}" data-any aria-label="Any colour"></div></div>
        <div class="lr-f">Icon <div class="lr-ics">${Object.keys(ICON).map(k => `<button type="button" data-ic="${k}" aria-label="${k}" aria-pressed="${k === c.i}">${SVG(ICON[k])}</button>`).join("")}${sel === "practice" ? "" : `<button type="button" data-ic="photo" aria-pressed="${c.i === "photo"}">Picture</button>`}</div></div>
        <div class="lr-f lr-act"><button type="button" class="lr-btn" data-mv="-1">Move earlier</button><button type="button" class="lr-btn" data-mv="1">Move later</button><button type="button" class="lr-btn" data-big>${c.big ? "Small tile" : "Large tile"}</button><button type="button" class="lr-btn" data-hide>${c.hide ? "Show" : "Hide"}</button><button type="button" class="lr-btn" data-reset>Reset all</button></div>`;
    }
    const set = o => { H.t[sel] = Object.assign({}, H.t[sel], o); saveHome(H); draw(); };
    const sync = () => { home.querySelectorAll(".lr-tiles").forEach(z => { const shown = [...z.querySelectorAll("[data-id]")].map(x => x.dataset.id), moved = new Set([...home.querySelectorAll("[data-id]")].map(x => x.dataset.id)); H.g[z.dataset.g] = shown.concat(H.g[z.dataset.g].filter(id => !moved.has(id))); }); saveHome(H); };
    function move(d) {   // one step, crossing into the next group at the ends
      const k = GRP.map(g => g[0]); let gi = k.findIndex(g => H.g[g].includes(sel)), a = H.g[k[gi]], i = a.indexOf(sel), j = i + d; a.splice(i, 1);
      if (j >= 0 && j <= a.length) a.splice(j, 0, sel); else if (k[gi + d]) { const b = H.g[k[gi + d]]; b.splice(d < 0 ? b.length : 0, 0, sel); } else a.splice(i, 0, sel);
      saveHome(H); draw();
    }
    eb.onclick = () => { edit = !edit; sel = null; eb.textContent = edit ? "Done" : "Customise"; eb.setAttribute("aria-pressed", edit); root.classList.toggle("editing", edit); v.querySelector(".lr-hint").hidden = !edit; draw(); };
    panel.onclick = e => { const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
      if (d.col) set({ c: d.col }); else if (d.ic) set({ i: d.ic }); else if (d.mv) move(+d.mv); else if ("big" in d) set({ big: !cfg(sel).big }); else if ("hide" in d) set({ hide: !cfg(sel).hide });
      else if ("reset" in d) { try { localStorage.removeItem(HKEY); } catch (x) {} H = loadHome(); sel = null; draw(); } };
    panel.onchange = e => { if (e.target.matches("[data-name]")) set({ name: e.target.value.trim() || undefined }); else if (e.target.matches("[data-any]")) set({ c: e.target.value }); };
    home.onclick = e => { const t = e.target.closest("button[data-id]"); if (t && e.detail === 0) { sel = t.dataset.id; draw(); } };   // keyboard; pointers are handled below
    home.onpointerdown = e => {
      const t = edit && e.button === 0 && e.target.closest("[data-id]"); if (!t) return; e.preventDefault();
      const x0 = e.clientX, y0 = e.clientY; let moved = false;
      const mv = ev => {
        if (!moved && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 8) return; moved = true; t.classList.add("drag"); ev.preventDefault();
        const at = document.elementFromPoint(ev.clientX, ev.clientY), over = at && at.closest("[data-id]"), zone = at && at.closest(".lr-tiles");
        if (over && over !== t && home.contains(over)) { const r = over.getBoundingClientRect(); over.parentNode.insertBefore(t, ev.clientX > r.left + r.width / 2 ? over.nextSibling : over); }
        else if (zone && !over && zone !== t.parentNode) zone.appendChild(t);
      };
      const up = ev => { removeEventListener("pointermove", mv); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); if (moved) sync(); if (ev.type === "pointerup") { sel = t.dataset.id; draw(); } else draw(); };
      addEventListener("pointermove", mv, { passive: false }); addEventListener("pointerup", up); addEventListener("pointercancel", up);
    };
    draw();
    keep(CDG_LIVE.live(v.querySelector("[data-hero]"), { spec: { k: "sinus", x: [] }, hr: 72, age: 40, mode: "monitor", v: "V5", sp: 98, bp: "118/74", rr: 14, label: "Live monitor, normal sinus rhythm" }));
  }
  function pic(el, s) {
    const l = L[s].find(x => x.cover) || L[s].find(x => !x.th) || L[s][0]; if (!l) return;
    if (l.ecg) { el.innerHTML = "<canvas></canvas>"; el.classList.add("ecg"); CDG_LIVE.thumb(el.firstChild, l.ecg); }
    else if (l.media) { const m = l.media[0]; el.innerHTML = m.poster || !m.vid ? `<img${m.top ? ' class="crop"' : ""} src="${esc(m.poster || m.src)}" alt="" loading="lazy" crossorigin="anonymous">` : ""; }
    else if (s === "lab") el.innerHTML = '<span class="lr-gasp">Hb 7.4 L<br>MCV 62 L<br>TSH 2.1</span>';
    else if (s === "gas") el.innerHTML = '<span class="lr-gasp">pH 7.40<br>pCO₂ 40<br>HCO₃ 24</span>';
    else if (window.CDG_STACK && CDG_STACK.first("brain")) el.innerHTML = `<img src="${esc(CDG_STACK.first("brain"))}" alt="" loading="lazy" crossorigin="anonymous">`;
  }

  /* ---------- list of lessons ---------- */
  function list(v, s) {
    if (s === "lab") return CDG_TESTS.list(v);
    document.title = nameOf(s) + " · Interactive learning"; const G = []; L[s].forEach(l => { let g = G.find(x => x[0] === l.grp); if (!g) G.push(g = [l.grp, []]); g[1].push(l); });
    v.innerHTML = `<div class="lr"><nav class="lr-back"><a href="#/learn">Interactive learning</a></nav><header class="lr-top"><h1>${nameOf(s)}</h1><p>${SEC.find(x => x[0] === s)[2]}</p><p><a class="lr-btn pri" href="#/learn/practice/${s}">Practise ${s === "gas" ? "blood gases" : nameOf(s)}</a></p></header>${s === "gas" && window.CDG_GAS ? '<section class="lr-tool" data-gas></section>' : ""}
      ${G.map(g => `<section class="lr-grp"><h2>${esc(g[0])}</h2><div class="lr-rows">${g[1].map(l => `<a class="lr-row" href="${link(l)}">${l.ecg ? `<span class="lr-th ecg"><canvas data-th="${l.id}"></canvas></span>` : l.th ? thTile(l) : l.media ? `<span class="lr-th">${l.media[0].poster || !l.media[0].vid ? `<img${l.media[0].top ? ' class="crop"' : ""} src="${esc(l.media[0].poster || l.media[0].src)}" alt="" loading="lazy" crossorigin="anonymous">` : ""}</span>` : `<span class="lr-th g">${esc(l.mini || "")}</span>`}<span class="lr-tx"><b>${esc(l.t)}</b><small>${esc(l.see)}</small></span>${P[l.id] && P[l.id].q ? `<span class="lr-ok">${P[l.id].q[0]}/${P[l.id].q[1]}</span>` : ""}</a>`).join("")}</div></section>`).join("")}</div>`;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); { const l = BY[e.target.dataset.th]; CDG_LIVE.thumb(e.target, Object.assign({ lead: (l.beat || ["II"])[0] }, l.ecg)); }; } }), { rootMargin: "300px" }); v.querySelectorAll("[data-th]").forEach(c => io.observe(c));
    const gx = v.querySelector("[data-gas]"); if (gx) keep(CDG_GAS.tool(gx));
  }

  const firstM = l => { for (const p of l.th) if (p.m) return [].concat(p.m)[0]; }, imgOf = m => m.poster || m.th || (m.vid ? "" : m.src);
  const thTile = l => { const m = l.pic === 0 ? null : firstM(l); return m && imgOf(m) ? `<span class="lr-th"><img src="${esc(imgOf(m))}" alt="" loading="lazy" crossorigin="anonymous"></span>` : `<span class="lr-th t">${esc(l.mini || "Theory")}</span>`; };

  /* ---------- a theory page: text, tables, real pictures and working models ---------- */
  function theory(v, l) {
    const id = l.id, all = L[l.sec], nx = all[all.indexOf(l) + 1]; document.title = l.t + " · Interactive learning"; P[id] = P[id] || {}; P[id].s = 1; P._last = id; save();
    const para = p => [].concat(p || []).map(x => /^</.test(x) && !/^<(b|a|i|sub)\b/.test(x) ? x : `<p>${x}</p>`).join(""), tab = t => `<div class="lr-tab"><table><thead><tr>${t[0].map(c => `<th scope="col">${c}</th>`).join("")}</tr></thead><tbody>${t.slice(1).map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    v.innerHTML = `<div class="lr lr-theory"><nav class="lr-back"><a href="#/learn">Interactive learning</a><a href="#/learn/${l.sec}">${nameOf(l.sec)}</a></nav><header class="lr-top"><h1>${esc(l.t)}</h1><p>${esc(l.see)}</p></header>
      ${l.th.length > 3 ? `<nav class="lr-toc" aria-label="On this page">${l.th.map((p, i) => `<button type="button" data-go="${i}">${p.h}</button>`).join("")}</nav>` : ""}
      ${l.th.map((p, i) => `<section class="lr-sec" id="th-${i}"><h2>${p.h}</h2>${para(p.p)}${p.lab ? `<div class="lb" data-lab-i="${i}"></div>` : ""}${p.stack ? `<div class="lr-live" data-sk="${p.stack}"></div>` : ""}${p.fig ? `<figure class="lr-fig">${CDG_FIG[p.fig]()}${p.figcap ? `<figcaption>${p.figcap}</figcaption>` : ""}</figure>` : ""}${p.svg ? `<figure class="lr-fig">${p.svg}${p.svgcap ? `<figcaption>${p.svgcap}</figcaption>` : ""}</figure>` : ""}${p.ecg ? `<div class="lr-live" data-ecg-i="${i}"></div>${p.ecgcap ? `<p class="sc-cap">${p.ecgcap}</p>` : ""}` : ""}${p.beat ? `<div class="lr-beats">${p.beat.map((b, k) => `<figure><canvas data-tb="${i},${k}" role="img" aria-label="${esc(b.cap || "One heartbeat, enlarged")}"></canvas>${b.cap ? `<figcaption>${b.cap}</figcaption>` : ""}</figure>`).join("")}</div>` : ""}${p.ol ? ol(p.ol) : ""}${p.ul ? li(p.ul) : ""}${p.tb ? tab(p.tb) : ""}${p.m ? `<div class="lr-media${[].concat(p.m).length > 1 ? " two" : ""}">${[].concat(p.m).map((m, k) => `<figure>${m.h2 ? `<h3>${m.h2}</h3>` : ""}<div data-tm="${i},${k}"></div></figure>`).join("")}</div>` : ""}${para(p.p2)}</section>`).join("")}
      ${l.q ? secn("q", "Check yourself", "<div data-quiz></div>") : ""}${l.ch && l.ch.length ? secn("more", "Read the full chapter", `<p class="lr-ch">${l.ch.map(c => `<a class="lr-btn" href="#/d/${c[0]}">${esc(c[1])}</a>`).join("")}</p>`) : ""}
      ${l.src ? `<details class="lr-src"><summary>Sources</summary>${li(l.src.map(s => s[1] ? `<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>` : esc(s[0])))}</details>` : ""}${nx ? `<a class="lr-cont" href="${link(nx)}"><small>Next</small><b>${esc(nx.t)}</b><span>${esc(nx.grp)}</span></a>` : ""}</div>`;
    v.querySelectorAll("[data-go]").forEach(b => b.onclick = () => v.querySelector("#th-" + b.dataset.go).scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block: "start" }));
    // each picture and model starts only when it comes near the screen
    const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const el = e.target, d = el.dataset; io.unobserve(el); el.style.minHeight = ""; if (d.sk) { keep(CDG_STACK.stack(el, d.sk)); } else if (d.labI) { const p = l.th[+d.labI]; keep(CDG_LAB[p.lab](el, p.lo)); } else if (d.ecgI) { const q = l.th[+d.ecgI].ecg; keep(CDG_LIVE.live(el, Object.assign({ age: 40, sp: 98, bp: "118/74", rr: 14, label: "Live ECG" }, q))); } else if (d.tb) { const [i, k] = d.tb.split(","), b = l.th[+i].beat[+k]; CDG_LIVE.closeup(el, b, b.lead || "II", !!b.ghost); } else { const [i, k] = d.tm.split(","), m = [].concat(l.th[+i].m)[+k]; keep((m.vid ? CDG_SCAN.clip : CDG_SCAN.film)(el, m)); } }), { rootMargin: "500px" });
    v.querySelectorAll("[data-lab-i],[data-ecg-i],[data-tb],[data-tm],[data-sk]").forEach(x => { if (x.tagName !== "CANVAS") x.style.minHeight = "240px"; io.observe(x); }); keep({ stop() { io.disconnect(); } });
    const qz = v.querySelector("[data-quiz]"); if (qz) quiz(qz, l.q, r => { P[id].q = r; save(); });
  }

  /* ---------- one lesson ---------- */
  const li = a => a && a.length ? `<ul>${a.map(x => `<li>${x}</li>`).join("")}</ul>` : "", ol = a => `<ol class="lr-steps">${a.map(x => Array.isArray(x) ? `<li><b>${x[0]}</b>${x[1] ? `<span>${x[1]}</span>` : ""}</li>` : `<li><span>${x}</span></li>`).join("")}</ol>`;
  const secn = (id, h, body) => body ? `<section class="lr-sec" id="lr-${id}"><h2>${h}</h2>${body}</section>` : "";
  const G3 = [["bt", "Bhutan"], ["sa", "South Asia"], ["int", "International"]];
  const num = x => { const r = x >= 100 ? Math.round(x) : x >= 10 ? Math.round(x * 10) / 10 : Math.round(x * 100) / 100; return String(r); };
  function doses(l) {
    if (!l.dose) return ""; const kid = l.dose.some(d => d.kg);
    return secn("dose", "Doses", `${kid ? `<label class="lr-kg">Child's weight <input type="number" inputmode="decimal" min="1" max="60" step="0.5" value="15" data-kg> kg</label>` : ""}<div class="lr-doses">${l.dose.map((d, i) => `<div class="lr-dose"><h3>${d.d}</h3>${d.a ? `<p><i>Adult</i>${d.a}</p>` : ""}${d.kg || d.c ? `<p><i>Child</i>${d.c || ""}${d.kg ? `<strong data-d="${i}"></strong>` : ""}</p>` : ""}${d.how ? `<p class="how">${d.how}</p>` : ""}${d.no ? `<p class="no"><b>Do not give:</b> ${d.no}</p>` : ""}${d.bt ? `<p class="stk">${d.bt}</p>` : ""}</div>`).join("")}</div>`);
  }
  function calcKg(v, l) {
    const i = v.querySelector("[data-kg]"); if (!i) return; const run = () => { const w = parseFloat(i.value); v.querySelectorAll("[data-d]").forEach(el => { const k = l.dose[+el.dataset.d].kg; if (!(w >= 1 && w <= 60)) { el.textContent = "Enter a weight from 1 to 60 kg"; return; }
      el.innerHTML = [].concat(k).map(q => { const raw = w * q.per, x = q.max ? Math.min(raw, q.max) : raw, hi = q.to ? Math.min(w * q.to, q.max || 1e9) : 0; return `${q.n ? q.n + ": " : ""}${num(x)}${hi && hi > x ? "–" + num(hi) : ""} ${q.u}${q.max && raw >= q.max ? " (maximum)" : ""}${q.mgml ? ` = ${num(x / q.mgml)}${hi && hi > x ? "–" + num(hi / q.mgml) : ""} mL of ${q.mgml} ${q.u.split(" ")[0]}/mL` : ""} <small>${num(w)} × ${q.per}${q.to ? "–" + q.to : ""} ${q.u}/kg</small>`; }).join("<br>"); }); }; i.oninput = run; run();
  }
  function screen(v, l) {   // the live ECG with its controls
    const box = v.querySelector("[data-live]"); if (!box) return; const e = l.ecg, base = Object.assign({ label: "Live ECG: " + l.t }, e), S = keep(CDG_LIVE.live(box, base));
    const fz = v.querySelector("[data-fz]"), vw = v.querySelectorAll("[data-vw]"), say = v.querySelector("[data-say]"), nm = v.querySelector("[data-norm]"); let tm = 0, T = [];
    S.onfreeze = f => { fz.textContent = f ? "Run" : "Freeze"; fz.setAttribute("aria-pressed", f); }; S.onfreeze(S.frozen); fz.onclick = () => S.freeze(!S.frozen);
    vw.forEach(b => b.onclick = () => { vw.forEach(k => { k.classList.toggle("on", k === b); k.setAttribute("aria-pressed", k === b); }); S.view(b.dataset.vw); });
    nm.onclick = () => { const on = nm.getAttribute("aria-pressed") !== "true"; T.forEach(clearTimeout); nm.setAttribute("aria-pressed", on); S.reset(on ? { spec: { k: "sinus", x: [] }, hr: 72, age: e.age, bp: "118/74", sp: 98, rr: 14 } : base); say.textContent = on ? "This is a normal ECG. Tap again to go back." : ""; };
    v.querySelectorAll("[data-act]").forEach(b => b.onclick = () => { const a = l.act[+b.dataset.act]; T.forEach(clearTimeout); T = []; if (nm.getAttribute("aria-pressed") === "true") nm.click(); v.querySelectorAll("[data-act]").forEach(k => k.classList.toggle("on", k === b)); if (a.from) S.reset(Object.assign({}, base, a.from)); else if (S.changed) S.reset(base); S.changed = 1; say.innerHTML = `<b>${a.b}</b> ${a.wait || ""}`; let t = 900;
      a.to.forEach(n => { T.push(setTimeout(() => S.change(Object.assign({ age: e.age, rr: e.rr }, n)), t)); if (n.say) T.push(setTimeout(() => { say.innerHTML = `<b>${a.b}</b> ${n.say}`; }, t + 700)); t += n.for || 4000; });
      T.push(setTimeout(() => { say.innerHTML = `<b>${a.b}</b> ${a.end}`; }, t)); });
    const rs = v.querySelector("[data-rs]"); if (rs) rs.onclick = () => { T.forEach(clearTimeout); T = []; S.changed = 0; v.querySelectorAll("[data-act]").forEach(k => k.classList.remove("on")); S.reset(base); say.textContent = ""; };
    keep({ stop() { T.forEach(clearTimeout); } });
  }
  function lesson(v, id) {
    const l = BY[id]; if (!l) { v.innerHTML = '<div class="lr"><p>This lesson was not found.</p><p><a href="#/learn">Interactive learning</a></p></div>'; return; }
    if (l.stub) return CDG_TESTS.need(v, [l.n], () => lesson(v, id));
    if (l.lt) return CDG_TESTS.page(v, l);
    if (l.th) return theory(v, l);
    document.title = l.t + " · Interactive learning"; P[id] = P[id] || {}; P[id].s = 1; P._last = id; save();
    if (l.ecg) ["nobeat", "lad", "qt"].forEach(k => { if (l[k] !== undefined && l.ecg[k] === undefined) l.ecg[k] = l[k]; });
    const all = L[l.sec], ix = all.indexOf(l), nx = all[ix + 1], e = l.ecg, g = l.g || {}, mx = l.mx || {};
    v.innerHTML = `<div class="lr"><nav class="lr-back"><a href="#/learn">Interactive learning</a><a href="#/learn/${l.sec}">${nameOf(l.sec)}</a></nav><header class="lr-top"><h1>${esc(l.t)}</h1><p>${esc(l.see)}</p></header>
      ${e ? `<div class="lr-live"><div data-live></div><div class="sc-bar"><div class="lr-seg" role="group" aria-label="Screen"><button type="button" data-vw="paper" class="on" aria-pressed="true">12-lead</button><button type="button" data-vw="monitor" aria-pressed="false">Monitor</button></div><button type="button" class="lr-chip" data-fz>Freeze</button><button type="button" class="lr-chip" data-norm aria-pressed="false">Compare with normal</button><span class="lr-hint">Freeze, then drag on the paper to measure</span></div></div>` : ""}
      ${e && l.act ? `<div class="lr-act"><h2>Try the treatment</h2><div>${l.act.map((a, i) => `<button type="button" class="lr-btn" data-act="${i}">${a.b}</button>`).join("")}<button type="button" class="lr-chip" data-rs>Start again</button></div></div>` : ""}<p class="lr-say" data-say aria-live="polite"></p>
      ${l.stack ? `<div class="lr-live" data-sk="${l.stack}"></div>` : ""}${l.media ? `<div class="lr-media">${l.media.map((m, i) => `<figure data-m="${i}">${m.h2 ? `<h2>${m.h2}</h2>` : ""}<div></div></figure>`).join("")}</div>` : ""}${l.gas && window.CDG_GAS ? '<div data-slip></div>' : ""}
      ${secn("key", "How to spot it", l.key ? ol(l.key) : "")}
      ${l.rd ? secn("read", "The reading", `<div class="lr-read">${l.rd.map(r => `<div${r[2] ? ' class="ab"' : ""}><b>${r[0]}</b><span>${r[1]}</span></div>`).join("")}</div>${e && !e.nobeat ? `<div class="lr-beats">${(l.beat || ["II"]).map(b => `<canvas data-beat="${b}" role="img" aria-label="One beat in lead ${b}, enlarged"></canvas>`).join("")}</div>` : ""}`) : ""}
      ${l.why ? secn("why", e ? "What the heart is doing" : "Why it looks like this", `${e && e.lad !== 0 && !e.nobeat ? '<canvas class="lr-lad" data-lad role="img" aria-label="Rhythm strip with a ladder diagram: atria, AV node, ventricles"></canvas>' : ""}<p>${l.why}</p>`) : ""}
      ${secn("cause", "Causes", li(l.cause))}
      ${mx.first || mx.a ? secn("mx", "What to do", (mx.first ? `<h3>First minutes</h3>${ol(mx.first)}` : "") + (mx.a || []).map(x => `<h3>${x[0]}</h3>${ol(x[1])}`).join("") + (mx.after ? `<h3>Afterwards</h3>${li(mx.after)}` : "")) : ""}
      ${doses(l)}
      ${g.bt || g.sa || g.int ? secn("guide", "What the guidelines say", `<dl class="lr-g">${G3.filter(k => g[k[0]]).map(k => `<dt>${k[1]}</dt><dd>${g[k[0]]}</dd>`).join("")}</dl>`) : ""}
      ${l.trap ? secn("trap", "Do not be fooled", `<dl class="lr-g">${l.trap.map(t => `<dt>${t[2] && BY[t[2]] ? `<a href="${link(BY[t[2]])}">${t[0]}</a>` : t[0]}</dt><dd>${t[1]}</dd>`).join("")}</dl>`) : ""}
      ${l.q ? secn("q", "Check yourself", `<div data-quiz></div>`) : ""}
      ${l.ch && l.ch.length ? secn("more", "Read the full chapter", `<p class="lr-ch">${l.ch.map(c => `<a class="lr-btn" href="#/d/${c[0]}">${esc(c[1])}</a>`).join("")}</p>`) : ""}
      ${l.src ? `<details class="lr-src"><summary>Sources</summary>${li(l.src.map(s => s[1] ? `<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>` : esc(s[0])))}${e ? "<p>The ECG is a simulation drawn from measured normal values and the published criteria for this pattern. It is not a recording of a patient.</p>" : ""}</details>` : ""}
      ${nx ? `<a class="lr-cont" href="${link(nx)}"><small>Next</small><b>${esc(nx.t)}</b><span>${esc(nx.grp)}</span></a>` : ""}</div>`;
    screen(v, l); v.querySelectorAll("[data-beat]").forEach(c => CDG_LIVE.closeup(c, e, c.dataset.beat, l.ghost !== 0)); const ld = v.querySelector("[data-lad]"); if (ld) CDG_LIVE.ladder(ld, e);
    v.querySelectorAll("[data-m]").forEach(f => { const m = l.media[+f.dataset.m]; keep((m.vid ? CDG_SCAN.clip : CDG_SCAN.film)(f.lastElementChild, m)); });
    v.querySelectorAll("[data-sk]").forEach(el => keep(CDG_STACK.stack(el, el.dataset.sk)));
    const sl = v.querySelector("[data-slip]"); if (sl) keep(CDG_GAS.slip(sl, l)); calcKg(v, l); const qz = v.querySelector("[data-quiz]"); if (qz) quiz(qz, l.q, r => { P[id].q = r; save(); });
  }

  /* ---------- questions ---------- */
  function quiz(el, Q, done) {
    let right = 0, n = 0; el.innerHTML = Q.map((q, i) => `<div class="lr-q" data-q="${i}"><p><b>${i + 1}.</b> ${q.q}</p><div>${order(q.o.length, i + q.q.length).map(k => `<button type="button" data-o="${k}">${q.o[k]}</button>`).join("")}</div><p class="lr-ans" hidden></p></div>`).join("");
    el.onclick = e => { const b = e.target.closest("[data-o]"); if (!b) return; const w = b.closest("[data-q]"), q = Q[+w.dataset.q]; if (w.dataset.d) return; w.dataset.d = 1; n++; const ok = +b.dataset.o === 0; if (ok) right++; w.querySelectorAll("[data-o]").forEach(k => { k.disabled = true; if (+k.dataset.o === 0) k.classList.add("ok"); else if (k === b) k.classList.add("no"); }); const a = w.querySelector(".lr-ans"); a.hidden = false; a.innerHTML = `<b>${ok ? "Correct." : "Not this one."}</b> ${q.w}`; if (n === Q.length) done([right, n]); };
  }
  const order = (n, s) => { const a = [...Array(n).keys()]; let x = s * 7919 + 13; for (let i = n - 1; i > 0; i--) { x = (x * 1103515245 + 12345) % 2147483648; const j = x % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };   // the first option in the data is the right one

  function render(v, a, b) { clean(); if ((a === "practice" || a === "test") && /^lab/.test(b || "")) CDG_TESTS.need(v, null, () => CDG_PRACTICE.render(v, b)); else if (a === "practice" || a === "test") CDG_PRACTICE.render(v, b); else if (a === "lab" && window.CDG_INTERP && CDG_INTERP.is(b)) CDG_INTERP.open(v, b); else if (a === "lab" && /^g-/.test(b || "")) CDG_TESTS.list(v, b); else if (a && b) lesson(v, decodeURIComponent(b)); else if (a && L[a] && L[a].length) list(v, a); else hub(v); }
  window.CDG_LEARN = { add, render, by: BY, lists: L, clean, keep, link, nameOf, order, quiz, secs: SEC, P, save, esc };
})();
