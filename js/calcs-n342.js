/* N-342 calculators: itbscalc, pattendcalc, pttdcalc, severcalc, achtendcalc. Sources on each page (ITBS reviews, patellar tendinopathy reviews, PTTD StatPearls, Sever StatPearls, JOSPT Achilles CPG 2024). */
(function () {
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const build = (el, U, title, nums, checks, fn) => {
    el.innerHTML = `<h4>${title}</h4>${nums.length ? `<div class="row">${nums.map(a => num(...a)).join("")}</div>` : ""}<div class="checks">${checks.map(a => chk(...a)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const out = U.$(".out", el), v = k => { const i = U.$(`[data-k=${k}]`, el); return i ? parseFloat(i.value) : NaN; }, g = k => U.$(`[data-k=${k}]`, el).checked;
    const go = () => { const r = fn(v, g); out.innerHTML = ul(r === null ? ["Check values."] : r); };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  };
  const n = x => !isNaN(x);
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {
    itbscalc(el, U) {
      build(el, U, "ITBS return-to-run tool", [["pain", "Pain during run (0–10)", "e.g. 5"], ["km", "Pain-free running distance (km)", "e.g. 3"]], [["epi", "Tender over lateral femoral epicondyle"], ["lock", "Locking, effusion or joint-line pain"], ["bone", "Bony tenderness / night pain"], ["abd", "Weak hip abductors"]], (v, g) => {
        const p = v("pain"), k = v("km"), L = [];
        if (!n(p) || p < 0 || p > 10 || !n(k) || k < 0 || k > 100) return null;
        if (g("lock")) { L.push("Locking/effusion/joint-line pain: assess for meniscal or ligament injury (MRI)."); return L; }
        if (g("bone")) { L.push("Bony/night pain: exclude stress fracture."); return L; }
        if (!g("epi")) L.push("Epicondyle not tender: reconsider diagnosis.");
        if (p >= 5) L.push("Pain " + p + "/10: pause running; cross-train (swim/cycle if painless); hip abductor program; consider steroid injection if severe.");
        else L.push("Pain " + p + "/10: run within pain-free distance (~" + k + " km) on flat ground, increase ≤ 10%/week.");
        if (g("abd")) L.push("Hip abductor strengthening is the core of rehab (2–8 weeks).");
        return L;
      });
    },
    pattendcalc(el, U) {
      build(el, U, "Patellar tendinopathy loading tool", [["pain", "Pain on single-leg decline squat (0–10)", "e.g. 5"], ["weeks", "Weeks of structured loading done", "e.g. 0"]], [["inferior", "Localised pain at inferior patellar pole"], ["season", "In-season / competing"], ["teen", "Age under 16"], ["snap", "Sudden pop, cannot straight-leg raise"], ["steroid", "Had steroid injection"]], (v, g) => {
        const p = v("pain"), w = v("weeks"), L = [];
        if (!n(p) || p < 0 || p > 10 || !n(w) || w < 0 || w > 520) return null;
        if (g("snap")) { L.push("Possible tendon rupture: urgent orthopaedic review."); return L; }
        if (g("teen")) L.push("Under 16: consider Sinding-Larsen-Johansson / Osgood-Schlatter.");
        if (!g("inferior")) L.push("Pain not localised to inferior pole: reconsider (PFPS, fat pad).");
        L.push(p >= 5 ? "Stage 1: isometric holds (5 × 45 s, 70% effort) daily; reduce jumping volume." : w < 6 ? "Stage 2: heavy slow resistance (3×/week)." : "Stage 3–4: energy storage (jumps) then return to sport.");
        if (g("season")) L.push("In-season: isometrics before training; cap jump volume.");
        if (g("steroid")) L.push("Recent steroid: avoid heavy loading for 2 weeks (rupture risk).");
        if (w >= 24 && p >= 4) L.push("No progress after " + w + " weeks: sports physician; adjuncts (GTN patch).");
        return L;
      });
    },
    pttdcalc(el, U) {
      build(el, U, "PTTD stage tool", [["raises", "Single-leg heel raises possible", "e.g. 3"]], [["pain", "Medial ankle pain/swelling"], ["flat", "Arch collapse / too many toes"], ["rigid", "Deformity not correctable passively"], ["lateral", "Lateral ankle pain (impingement)"], ["warm", "Warm, red, swollen foot with neuropathy"]], (v, g) => {
        const r = v("raises"), L = [];
        if (!n(r) || r < 0 || r > 50) return null;
        if (g("warm")) { L.push("Possible Charcot foot: offload urgently, X-ray, specialist."); return L; }
        let st = !g("flat") ? 1 : g("rigid") ? 3 : 2;
        if (r < 8 && st === 1 && g("pain")) L.push("Weak heel raise (" + r + "): early dysfunction.");
        L.push("Estimated stage " + st + (g("lateral") ? " (with lateral impingement)" : "") + ".");
        L.push(st === 1 ? "Orthosis with medial arch support, tibialis posterior strengthening, NSAID short course, weight management." : st === 2 ? "Custom orthosis or ankle brace (AFO); physio; refer if no improvement in 3 months." : "Rigid deformity: foot and ankle surgical referral; AFO meanwhile.");
        return L;
      });
    },
    severcalc(el, U) {
      build(el, U, "Heel pain (child) tool", [["age", "Age (years)", "e.g. 11"], ["weeks", "Weeks of symptoms", "e.g. 3"]], [["squeeze", "Pain on calcaneal squeeze"], ["activity", "Worse with running/jumping"], ["night", "Night or rest pain"], ["fever", "Fever, swelling, redness"], ["joints", "Other joints swollen / morning stiffness"]], (v, g) => {
        const a = v("age"), w = v("weeks"), L = [];
        if (!n(a) || a < 0 || a > 25 || !n(w) || w < 0 || w > 520) return null;
        if (g("fever")) { L.push("Fever/swelling: exclude osteomyelitis — bloods, X-ray/MRI urgently."); return L; }
        if (g("night")) L.push("Night/rest pain: X-ray ± MRI (tumour, stress fracture).");
        if (g("joints")) L.push("Other joints: consider juvenile idiopathic arthritis/enthesitis.");
        if (a < 7 || a > 16) L.push("Age " + a + " is outside the usual range for Sever disease.");
        if (g("squeeze") && g("activity") && !g("night")) L.push("Sever disease likely: pain-guided activity, heel cups/raises, calf stretches, supportive shoes; settles with growth.");
        if (w > 8) L.push("Over 8 weeks: consider imaging.");
        if (!L.length) L.push("Not typical: review diagnosis.");
        return L;
      });
    },
    achtendcalc(el, U) {
      build(el, U, "Achilles tendinopathy tool", [["pain", "Pain with hopping/heel raise (0–10)", "e.g. 4"], ["dist", "Pain distance above heel insertion (cm)", "e.g. 4"]], [["thompson", "Thompson test abnormal / sudden snap"], ["fq", "Recent fluoroquinolone"], ["ster", "On oral steroids"], ["spa", "Back pain/other enthesitis, under 45"], ["weeks12", "Already done 12+ weeks of loading"]], (v, g) => {
        const p = v("pain"), d = v("dist"), L = [];
        if (!n(p) || p < 0 || p > 10 || !n(d) || d < 0 || d > 20) return null;
        if (g("thompson")) { L.push("Possible rupture: immobilise in equinus, urgent rupture pathway."); return L; }
        if (g("fq")) L.push("Stop fluoroquinolone if possible" + (g("ster") ? " — steroid + fluoroquinolone: high rupture risk" : "") + ".");
        if (g("spa")) L.push("Consider spondyloarthritis (CRP, HLA-B27, rheumatology).");
        const ins = d < 2;
        L.push((ins ? "Insertional" : "Mid-portion") + " tendinopathy: " + (p >= 5 ? "isometric calf holds, reduce load." : "progressive calf loading (heavy slow resistance) 3×/week.") + (ins ? " Avoid dropping heel below step; heel lift." : ""));
        if (g("weeks12") && p >= 4) L.push("Persisting despite 12+ weeks: consider shockwave, sports physician; avoid steroid injection.");
        return L;
      });
    }
  });
})();
