/* Interactive learning, part 1: the live screens (25 Dec 2026).
   Uses the heartbeat engine in js/game-monitor.js (CDG_MON). Everything drawn here is calculated from that model in mV and ms,
   so what is measured on the paper is what the text says. Teaching simulation, not a recording of a patient. */
(function () {
  "use strict";
  const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
  const LEADS = ["I", "II", "III", "aVR", "aVL", "aVF", "V1", "V2", "V3", "V4", "V5", "V6"];
  const still = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  const dpr = () => Math.min(2, window.devicePixelRatio || 1);

  // what every real recording has: slow drift with breathing and a trace of muscle noise (under 0.03 mV)
  const rough = (lead, ms) => { const p = lead.charCodeAt(lead.length - 1) + lead.length * 3, x = ms / 1000; return .014 * Math.sin(x * 1.5 + p * .2) + .0045 * Math.sin(x * 233 + p) * Math.sin(x * 7.1 + p) + .0035 * Math.sin(x * 391 + p * 2) * Math.sin(x * 3.7); };
  /* ---------- a rhythm that can change: segments of models, joined between two beats ---------- */
  function story(o, seed) {
    const mk = (s, i) => CDG_MON.model(s.spec, s.hr, s.age == null ? o.age : s.age, (seed || 11) + i);
    const S = [{ from: -1e9, base: 0, M: mk(o, 0), st: o }];
    const at = ms => { let i = S.length - 1; while (i > 0 && S[i].from > ms) i--; return S[i]; };
    const loc = (g, ms) => g.from < -1e8 ? ms : ms - g.from + g.base;
    // next: {spec, hr, pause ms, shock, bp, sp, rr}; starts just after the running beat, then an optional silence
    function change(next, now) {
      const g = at(now), l = loc(g, now); let from = now + 350;
      if (!g.M.chaos) { const b = g.M.beatsIn(l - 1200, l + 5000).filter(q => q.t > l + 120)[0]; if (b) from = now + (b.t - l) - (next.shock ? 0 : 25); if (from > now + 1800) from = now + 500; }
      const M = mk(next, S.length); let base = 4000;
      if (!M.chaos) { const b = M.beatsIn(4000, 14000)[0]; if (b) base = b.t - (M.pr || 160) - 90; }
      S.push({ from, base: base - (next.pause || 0), quiet: next.pause || 0, shock: next.shock, M, st: next });
      if (S.length > 4) S.splice(1, S.length - 4); return from;
    }
    // recording faults for the theory page: the two arm wires exchanged, muscle tremor, mains hum, a moving baseline
    const SW = { I: ["I", -1], II: ["III", 1], III: ["II", 1], aVR: ["aVL", 1], aVL: ["aVR", 1] };
    function volt(lead, ms) {
      const w = o.swap && SW[lead]; let v = w ? w[1] * raw(w[0], ms) : raw(lead, ms); const p = lead.charCodeAt(lead.length - 1), x = ms / 1000;
      if (o.art === "tremor") v += (lead[0] === "V" ? .03 : .1) * Math.sin(x * 2 * Math.PI * 5.2 + p + Math.sin(x * 2.1)) * (.7 + .3 * Math.sin(x * 3.3 + p)); if (o.art === "mains") v += .07 * Math.sin(x * 2 * Math.PI * 50 + p); if (o.art === "wander") v += .32 * Math.sin(x * 2 * Math.PI * .24 + p * .4);
      return v;
    }
    function raw(lead, ms) {
      const g = at(ms), d = ms - g.from;
      if (g.shock && d >= 0 && d < 420) { const k = { I: .8, II: 1, III: .7, aVR: -.9, aVL: .3, aVF: .9 }[lead] || 1; return k * (d < 12 ? d / 12 * 4 : d < 24 ? 4 - (d - 12) / 12 * 6 : -2 * Math.exp(-(d - 24) / 110)); }
      if (g.quiet && d < g.quiet) return .012 * Math.sin(ms / 310) + rough(lead, ms);
      return g.M.volt(lead, loc(g, ms)) + rough(lead, ms);
    }
    const pleth = (ms, r) => { const g = at(ms), d = ms - g.from; if (g.from > 0 && d < 420) { const p = S[S.indexOf(g) - 1]; if (p && !p.st.dead) return p.M.pleth(loc(p, g.from), r) * Math.pow(1 - Math.max(0, d) / 420, 2); } return g.st.dead || (g.quiet && d < g.quiet + 200) ? 0 : g.M.pleth(loc(g, ms), r); };
    const rate = ms => { const g = at(ms), d = ms - g.from; return g.st.dead || g.M.chaos ? null : g.quiet && d < g.quiet ? 0 : d < 4000 && g.from > 0 ? Math.round(g.M.hr) : g.M.rate(loc(g, ms)); };
    return { volt, pleth, rate, change, at, state: ms => at(ms).st, last: () => S[S.length - 1] };
  }

  /* ---------- the live screen: bedside monitor or 12-lead paper ---------- */
  function live(box, o) {
    box.innerHTML = '<div class="lv-scr"><canvas class="lv-bg" aria-hidden="true"></canvas><canvas class="lv-fg" role="img" aria-label="' + (o.label || "Live ECG") + '"></canvas><div class="lv-num" aria-live="off"></div><div class="lv-cal" hidden></div></div>';
    const scr = box.firstChild, bg = scr.children[0], fg = scr.children[1], num = scr.children[2], cal = scr.children[3], b = bg.getContext("2d"), g = fg.getContext("2d");
    let S = story(o, 11), mode = o.mode || "paper", W = 0, H = 0, clock = 9000, last = 0, raf = 0, frozen = still(), vis = true, cells = [], mm = 4, gain = 10, nn = 0, drag = null, off = false;
    const resp = ms => { const q0 = S.state(ms).rr, r = q0 == null ? o.rr : q0; if (!r) return 0; const u = (ms / (60000 / r)) % 1, q = u < .4 ? Math.sin(u / .4 * Math.PI / 2) : Math.cos((u - .4) / .6 * Math.PI / 2); return q * q; };
    const spanOf = (M, lead) => { const m = o.swap && { II: "III", III: "II", aVR: "aVL", aVL: "aVR" }[lead], r = M.range(m || lead); return o.swap && lead === "I" ? [-r[1], -r[0]] : [r[0], r[1]]; };
    function layout() {
      W = scr.clientWidth; if (!W) return false; const nar = W < 620; cells = [];
      const M = S.last().M; scr.dataset.mode = mode;
      if (mode === "paper") {
        const cols = nar ? 2 : 4, rows = nar ? 6 : 3, secs = 2.5; mm = W / (cols * secs * 25); const big = Math.max(...LEADS.map(l => { const r = spanOf(M, l); return r[1] - r[0]; }));
        gain = big > 3 ? 5 : 10; const rh = clamp(big * gain + 5, nar ? 17 : 21, 31) * mm;
        const G = nar ? LEADS.map((l, i) => [l, i < 6 ? 0 : 1, i % 6]) : LEADS.map((l, i) => [l, Math.floor(i / 3), i % 3]);
        G.forEach(([l, c, r]) => cells.push({ l, x: c * W / cols, y: r * rh, w: W / cols, h: rh, px: mm * 25 / 1000, mv: gain * mm, c: "#17171c" }));
        cells.push({ l: "II", x: 0, y: rows * rh, w: W, h: Math.max(rh, 20 * mm), px: mm * 25 / 1000, mv: gain * mm, c: "#17171c", strip: 1 });
        H = rows * rh + Math.max(rh, 20 * mm);
      } else {
        const list = [["II", 1.3, "#5fe08f"], [o.v || "V1", 1.3, "#5fe08f"]]; if (o.sp !== 0) list.push(["pl", .8, "#58d2ea"]); if (o.rr) list.push(["rr", .6, "#efd268"]);
        H = nar ? 300 : 330; const sum = list.reduce((a, r) => a + r[1], 0), w = nar ? W : W - 170; let y = nar ? 74 : 0; const hh = H - y;
        list.forEach(r => { const h = hh * r[1] / sum; cells.push({ l: r[0], x: 0, y, w, h, px: .1, mv: 40, c: r[2], mon: 1 }); y += h; });
      }
      cells.forEach(c => { if (c.l.length < 4 && c.l !== "pl" && c.l !== "rr") { const [lo, hi] = spanOf(M, c.l), pad = c.mon ? 10 : 4; if (c.mon) c.mv = Math.min(c.mv, (c.h - pad * 2) / (hi - lo)); c.z = clamp(c.y + c.h / 2 + (hi + lo) / 2 * c.mv, c.y + 6, c.y + c.h - 4); } else c.z = c.y + c.h - 6; });
      scr.style.height = H + "px"; [bg, fg].forEach(k => { k.width = W * dpr(); k.height = H * dpr(); k.getContext("2d").setTransform(dpr(), 0, 0, dpr(), 0, 0); }); grid(); return true;
    }
    function grid() {
      b.clearRect(0, 0, W, H);
      if (mode === "paper") {
        b.fillStyle = "#fffaf7"; b.fillRect(0, 0, W, H);
        for (let p = 0; p < 2; p++) { b.strokeStyle = p ? "#eeb1a6" : "#f8dfda"; b.lineWidth = p ? .9 : .5; b.beginPath(); for (let i = 0; i * mm <= W; i++) if (!!(i % 5) !== !!p) { b.moveTo(i * mm, 0); b.lineTo(i * mm, H); } for (let i = 0; i * mm <= H; i++) if (!!(i % 5) !== !!p) { b.moveTo(0, i * mm); b.lineTo(W, i * mm); } b.stroke(); }
        b.fillStyle = "#17171c"; b.font = "600 12px system-ui,sans-serif"; cells.forEach(c => { const w = b.measureText(c.l).width; b.fillStyle = "rgba(255,250,247,.85)"; b.fillRect(c.x + 4, c.y + 3, w + 4, 14); b.fillStyle = "#17171c"; b.fillText(c.l, c.x + 6, c.y + 14); });
      } else { b.fillStyle = "#0b121c"; b.fillRect(0, 0, W, H); b.font = "600 11px system-ui,sans-serif"; cells.forEach(c => { b.fillStyle = c.c; b.globalAlpha = .8; b.fillText(c.l === "pl" ? "Pleth" : c.l === "rr" ? "Resp" : c.l, 8, c.y + (c.l === "pl" || c.l === "rr" ? 9 : 13)); b.globalAlpha = 1; }); }
    }
    const val = (c, ms) => c.l === "pl" ? c.z - S.pleth(ms, resp(ms)) * (c.h - 22) : c.l === "rr" ? c.z - resp(ms) * (c.h - 22) : clamp(c.z - S.volt(c.l, ms) * c.mv, c.y + 1, c.y + c.h - 1);
    function seg(c, a, e) {
      const span = c.w / c.px, step = c.mon ? 5 : o.art === "mains" ? 2 : 4; let from = a;
      while (from < e) {
        const o0 = from % span, to = Math.min(e, from + span - o0), x0 = c.x + o0 * c.px, x1 = x0 + (to - from) * c.px, gap = c.strip || c.mon ? 16 : 9;
        g.save(); g.beginPath(); g.rect(c.x, c.y, c.w, c.h); g.clip(); g.clearRect(x0 - .3, c.y, x1 - x0 + gap, c.h); if (x1 + gap > c.x + c.w) g.clearRect(c.x, c.y, x1 + gap - c.x - c.w, c.h);
        g.strokeStyle = c.c; g.lineWidth = c.mon ? 1.8 : 1.25; g.lineJoin = g.lineCap = "round"; g.beginPath(); const s0 = Math.max(from - step * 2, from - o0); let f = 1;
        for (let m = s0; m <= to + .01; m += step) { const x = c.x + (m - (from - o0)) * c.px, y = val(c, m); f ? g.moveTo(x, y) : g.lineTo(x, y); f = 0; } g.lineTo(x1, val(c, to)); g.stroke(); g.restore(); from = to + .001;
      }
    }
    function paint() { if (!layout()) return; g.clearRect(0, 0, W, H); cells.forEach(c => seg(c, Math.max(0, clock - c.w / c.px + 40), clock)); numbers(); }
    function numbers() {
      const s = S.state(clock), r = S.rate(clock), M = S.last().M, hr = s.dead ? 0 : r == null ? "– –" : r;
      num.innerHTML = mode === "paper" ? `<span>25 mm/s</span><span>${gain} mm/mV</span>${gain === 5 ? "<span>half size</span>" : ""}<span class="r"${o.norate ? " hidden" : ""}>${r == null ? "Rate cannot be counted" : hr + " a minute"}</span>`
        : `<b class="h"><i>HR</i>${hr}</b><b class="s"><i>SpO₂</i>${s.sp ? s.sp : "– –"}</b><b class="p"><i>BP</i>${s.bp || "– –"}</b><b class="q"><i>RR</i>${s.rr ? Math.round(s.rr) : "– –"}</b>`;
    }
    function frame(t) { raf = 0; if (off) return; if (!fg.isConnected) return stop(); if (frozen || !vis || document.hidden) return; const d = Math.min(70, t - last); last = t; const a = clock; clock += d; if (W) cells.forEach(c => seg(c, a, clock)); if (clock > nn) { numbers(); nn = clock + 800; } raf = requestAnimationFrame(frame); }
    const go = () => { if (!raf && !frozen && vis && !document.hidden && !off) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    const io = new IntersectionObserver(e => { vis = e[e.length - 1].isIntersecting; go(); }), ro = new ResizeObserver(() => { if (Math.abs(scr.clientWidth - W) > 1) paint(); }), vc = () => go();
    function stop() { off = true; io.disconnect(); ro.disconnect(); document.removeEventListener("visibilitychange", vc); cancelAnimationFrame(raf); }
    /* calipers: drag on the paper */
    const pt = e => { const r = scr.getBoundingClientRect(); return [clamp(e.clientX - r.left, 0, W), clamp(e.clientY - r.top, 0, H)]; };
    fg.addEventListener("pointerdown", e => { if (mode !== "paper" || (e.pointerType === "touch" && !frozen)) return; drag = pt(e); fg.setPointerCapture(e.pointerId); if (!frozen) api.freeze(true); });
    fg.addEventListener("pointermove", e => { if (!drag) return; const p = pt(e), x = Math.min(p[0], drag[0]), y = Math.min(p[1], drag[1]), w = Math.abs(p[0] - drag[0]), h = Math.abs(p[1] - drag[1]); if (w < 3 && h < 3) return; const ms = Math.round(w / (mm * 25) * 1000 / 10) * 10, mv = (h / mm / gain).toFixed(1); api.last = { ms, mv: +mv, rw: w / (mm * 25) * 1000 }; if (api.onmeasure) api.onmeasure(api.last);
      cal.hidden = false; cal.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`; cal.innerHTML = `<span style="${x > W * .6 ? "right:0" : "left:0"};${y < 46 ? "top:calc(100% + 4px)" : "bottom:calc(100% + 4px)"}"><b>${ms} ms</b>${ms >= 200 && !o.norate ? " · " + Math.round(60000 / ms) + " a minute" : ""} · ${mv} mV</span>`; });
    const end = () => { drag = null; }; fg.addEventListener("pointerup", end); fg.addEventListener("pointercancel", end);
    const api = {
      stop, paint, get frozen() { return frozen; }, get mode() { return mode; }, get clock() { return clock; }, get story() { return S; },
      freeze(v) { frozen = v; scr.classList.toggle("frozen", v); if (!v) cal.hidden = true; if (api.onfreeze) api.onfreeze(v); go(); },
      view(m) { mode = m; cal.hidden = true; paint(); },
      change(n) { if (frozen) api.freeze(false); const t = S.change(n, clock); nn = 0; if (mode !== "paper") setTimeout(() => !off && numbers(), Math.max(0, t - clock) + 60); return t - clock; },
      reset(n) { S = story(n || o, 11); clock = 9000; nn = 0; paint(); go(); }
    };
    scr.classList.toggle("frozen", frozen); paint(); io.observe(fg); ro.observe(scr); document.addEventListener("visibilitychange", vc); go(); return api;
  }

  /* ---------- helper: a canvas that redraws itself when its width changes ---------- */
  function flat(cv, h, draw) { const run = () => { const W = cv.clientWidth; if (!W) return; const HH = typeof h === "function" ? h(W) : h; cv.style.height = HH + "px"; cv.width = W * dpr(); cv.height = HH * dpr(); const g = cv.getContext("2d"); g.setTransform(dpr(), 0, 0, dpr(), 0, 0); draw(g, W, HH); }; let w = 0; const ro = new ResizeObserver(() => { if (!cv.isConnected) return ro.disconnect(); if (Math.abs(cv.clientWidth - w) > 1) { w = cv.clientWidth; run(); } }); ro.observe(cv); w = cv.clientWidth; run(); }
  const paper = (g, W, H, mm) => { g.fillStyle = "#fffaf7"; g.fillRect(0, 0, W, H); for (let p = 0; p < 2; p++) { g.strokeStyle = p ? "#f0bdb3" : "#fae6e2"; g.lineWidth = p ? .9 : .5; g.beginPath(); for (let i = 0; i * mm <= W; i++) if (!!(i % 5) !== !!p) { g.moveTo(i * mm, 0); g.lineTo(i * mm, H); } for (let i = 0; i * mm <= H; i++) if (!!(i % 5) !== !!p) { g.moveTo(0, i * mm); g.lineTo(W, i * mm); } g.stroke(); } };

  /* small trace for lists */
  function thumb(cv, o) { flat(cv, o.h || 54, (g, W, H) => { const M = CDG_MON.model(o.spec, o.hr, o.age, 21), l = o.lead || "II", [a, b] = M.range(l), k = Math.min(20, (H - 12) / (b - a)), z = H / 2 + (a + b) / 2 * k, px = o.px || .062; if (o.h) { g.lineWidth = 1; g.strokeStyle = "#f3cfc8"; for (let x = .5; x < W; x += 200 * px) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = z % (k / 2); y < H; y += k / 2) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); } } g.strokeStyle = getComputedStyle(cv).color; g.lineWidth = 1.5; g.lineJoin = "round"; g.beginPath(); for (let x = 0; x <= W; x += .7) { const y = z - M.volt(l, 4000 + x / px) * k; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }); }

  /* ---------- one beat, enlarged, with the normal beat behind it ---------- */
  function closeup(cv, o, lead, ghost) {
    flat(cv, W => W < 460 ? 250 : 290, (g, W, H) => {
      const M = CDG_MON.model(Object.assign({}, o.spec, { steady: 1 }), o.hr, o.age, 21), bs = M.beatsIn(5000, 14000), pick = bs[o.beat || 2]; if (!pick) return;
      const ms = Math.min(1000, Math.max(620, pick.QT + 330)), px = W / ms, mm = px * 40, before = clamp(M.pr + 80, 160, 420), t0 = pick.t - before, [a, b] = M.range(lead), k = Math.min(mm * 10, (H - 96) / Math.max(.6, b - Math.min(a, 0))), z = 34 + Math.max(b, .1) * k; paper(g, W, H, mm);
      const line = (Q, tt, col, w) => { g.strokeStyle = col; g.lineWidth = w; g.lineJoin = "round"; g.beginPath(); for (let x = 0; x <= W; x += .6) { const y = z - Q.volt(lead, tt + x / px) * k; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); };
      if (ghost) { const N = CDG_MON.model({ k: "sinus", x: [], steady: 1 }, 72, o.age, 21), q = N.beatsIn(5000, 9000)[1]; line(N, q.t - before, "rgba(70,90,120,.28)", 4); }
      line(M, t0, "#17171c", 2.2);
      const X = t => (t - t0) * px, y0 = H - 40, bar = (t1, t2, name, v, col, row) => { const x1 = Math.max(2, X(t1)), x2 = Math.min(W - 2, X(t2)), y = y0 + row * 19; g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 2; g.beginPath(); g.moveTo(x1, y - 5); g.lineTo(x1, y + 5); g.moveTo(x1, y); g.lineTo(x2, y); g.moveTo(x2, y - 5); g.lineTo(x2, y + 5); g.stroke(); g.font = "600 12px system-ui,sans-serif"; const s = name + " " + v, w = g.measureText(s).width; const cx = clamp((x1 + x2) / 2 - w / 2, 3, W - w - 3); if (w + 8 < x2 - x1) { g.fillStyle = "#fffaf7"; g.fillRect(cx - 4, y - 7, w + 8, 14); g.fillStyle = col; g.fillText(s, cx, y + 4); } else { g.fillStyle = "rgba(255,250,247,.9)"; const rx = x2 + 5 + w > W ? x1 - w - 7 : x2 + 5; g.fillRect(rx - 2, y - 8, w + 4, 16); g.fillStyle = col; g.fillText(s, rx, y + 4); } };
      const conducted = M.spec.k === "sinus" || M.spec.k === "wenck" || M.spec.k === "avb2" || M.spec.k === "hgb" || M.spec.k === "mat"; if (conducted) { const p = M.atria().filter(x => x < pick.t && pick.t - x < 500).pop(); if (p != null) bar(p, pick.t, "PR", Math.round(pick.t - p) + " ms", "#2b6cb0", 0); }
      bar(pick.t, pick.t + pick.D, "QRS", Math.round(pick.D) + " ms", "#b3372e", conducted ? 1 : 0); if (o.qt !== 0) bar(pick.t, pick.t + pick.QT, "QT", Math.round(pick.QT) + " ms", "#2f7d57", conducted ? 0 : 1);
      g.fillStyle = "#17171c"; g.font = "700 13px system-ui,sans-serif"; g.fillText("Lead " + lead, 8, 18);
      if (ghost) { g.fillStyle = "rgba(70,90,120,.75)"; g.font = "600 12px system-ui,sans-serif"; const s = "Grey: a normal beat"; g.fillText(s, W - g.measureText(s).width - 8, 18); }
    });
  }

  /* ---------- ladder: what the atria, AV node and ventricles are doing under the trace ---------- */
  function ladder(cv, o) {
    flat(cv, 212, (g, W, H) => {
      const M = CDG_MON.model(o.spec, o.hr, o.age, 21), secs = W < 520 ? 3.6 : 6, t0 = 5000, px = W / secs / 1000, l = o.lad || "II", [a, b] = M.range(l), top = 104, k = Math.min(34, (top - 22) / (b - a)), z = 12 + b * k, st = getComputedStyle(cv), ink = st.color, K = M.spec.k; g.lineJoin = "round";
      M.volt(l, t0 + secs * 1000 + 1500); g.strokeStyle = ink; g.lineWidth = 1.7; g.beginPath(); for (let x = 0; x <= W; x += .7) { const y = z - M.volt(l, t0 + x / px) * k; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
      const R = [[top + 8, 30, "Atria"], [top + 38, 30, "AV node"], [top + 68, 30, "Ventricles"]], X = t => (t - t0) * px; g.globalAlpha = .13; g.fillStyle = "#2b6cb0"; g.fillRect(0, R[0][0], W, 30); g.fillStyle = "#b07a14"; g.fillRect(0, R[1][0], W, 30); g.fillStyle = "#b3372e"; g.fillRect(0, R[2][0], W, 30); g.globalAlpha = 1;
      const ln = (x1, y1, x2, y2, c, w) => { g.strokeStyle = c; g.lineWidth = w || 2.2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); }, stopBar = (x, y) => ln(x - 6, y, x + 6, y, ink, 2.4);
      const bs = M.beatsIn(t0 - 700, t0 + secs * 1000 + 500), yA = R[0][0], yN = R[1][0], yV = R[2][0], yE = yV + 30, cA = "#3b82c4", cN = "#c08a1e", cV = "#c9443a";
      if (K === "af" || K === "afchb" || K === "preaf") { g.strokeStyle = cA; g.lineWidth = 1.4; g.beginPath(); for (let x = 0; x < W; x += 5) { const y = yA + 15 + 12 * Math.sin(x * 1.7) * Math.cos(x * .37); x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); for (let x = 9; x < W; x += 17) { const d = 5 + 9 * Math.abs(Math.sin(x * 2.3)); ln(x, yN, x + 3, yN + d, cN, 1.4); } }
      let at = M.atria().filter(t => t > t0 - 900 && t < t0 + secs * 1000 + 300); if (K === "flutter" || K === "flutv") { at = []; const ar = 60000 / (M.spec.ar || (K === "flutv" ? 300 : o.hr * 2)); for (const q of bs) at.push(q.t - 170); const base = at[0]; at = []; for (let t = base; t < t0 + secs * 1000 + 300; t += ar) at.push(t); }
      const used = new Set(), link = q => { if (/^(chb|vt|aivr|bidir|paced|nocap|junct|svt|afchb|ddd|pstand)$/.test(K) || M.spec.k === "af") return null; let best = null; at.forEach(p => { const d = q.t - p; if (d > 70 && d < 480 && !used.has(p)) best = best == null || p > best ? p : best; }); if (best != null) used.add(best); return best; };
      bs.forEach(q => { const x = X(q.t), e = X(q.t + Math.min(q.D, 170) * .7), p = link(q);
        if (K === "svt") { ln(x - 6, yN + 30, x, yV, cV); ln(x - 14, yN + 4, x - 4, yN + 28, cN); ln(x - 4, yN + 28, x + 8, yN + 4, cN); ln(x + 8, yN + 4, x + 12, yA, cA); ln(x, yV, e, yE, cV); }
        else if (p != null) { const xp = X(p); ln(xp, yA, xp + 5, yN, cA); ln(xp + 5, yN, x - 2, yV, cN); ln(x, yV, e, yE, cV); }
        else if (/^(vt|aivr|bidir|paced|nocap|ddd)$/.test(K) || (K === "chb" && M.spec.esc === "w")) { ln(x, yE - 2, e + 4, yV, cV); }
        else if (K === "junct" || K === "chb" || K === "afchb") { ln(x - 5, yV - 5, x, yV, cN); ln(x, yV, e, yE, cV); }
        else { ln(x - 14, yN + 2, x - 2, yV, cN); ln(x, yV, e, yE, cV); } });
      at.forEach(p => { if (used.has(p) || K === "svt") return; const x = X(p); ln(x, yA, x + 5, yN, cA); const d = /^flut/.test(K) ? 9 : 15; ln(x + 5, yN, x + 9, yN + d, cN); stopBar(x + 9, yN + d); });
      g.font = "600 11.5px system-ui,sans-serif"; R.forEach(r => { const w = g.measureText(r[2]).width; g.fillStyle = st.getPropertyValue("--panel") || "#fff"; g.globalAlpha = .82; g.fillRect(3, r[0] + 7, w + 8, 16); g.globalAlpha = 1; g.fillStyle = ink; g.fillText(r[2], 7, r[0] + 19); });
    });
  }
  window.CDG_LIVE = { live, thumb, closeup, ladder, flat, story };
})();
