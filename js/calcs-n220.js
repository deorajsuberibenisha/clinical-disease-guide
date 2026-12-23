/* Calculators for batch N-220 (23 Dec 2026): oligcalc, erascalc, news2calc, medsafecalc, isbarcalc.
   Sources as named on each page: perioperative oliguria reviews; ERAS reviews; RCP NEWS2; WHO Medication Without Harm; AHRQ handoff review. */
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

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    oligcalc(el, U) {
      build(el, U, "Postoperative oliguria", [["wt", "Weight (kg)", "e.g. 70"], ["uo", "Urine output (mL) over period", "e.g. 120"], ["hrs", "Period (hours)", "e.g. 6"], ["cr", "Creatinine now (µmol/L)", "e.g. 140"], ["crb", "Baseline creatinine (µmol/L)", "e.g. 90"], ["k", "Potassium (mmol/L)", "e.g. 5.2"]],
        [["cathok", "Catheter checked / flushed"], ["perf", "Poor perfusion (CRT > 3 s, lactate > 2, hypotension)"], ["over", "Signs of fluid overload"], ["neph", "On NSAID / ACEi / ARB / aminoglycoside"], ["tense", "Tense distended abdomen"], ["bleed", "Falling Hb / bleeding drain"]],
        (v, g) => {
          const w = v("wt"), uo = v("uo"), h = v("hrs"), c = v("cr"), cb = v("crb"), k = v("k"), L = [];
          if ((!isNaN(w) && (w < 2 || w > 300)) || (!isNaN(uo) && (uo < 0 || uo > 20000)) || (!isNaN(h) && (h <= 0 || h > 72)) || [c, cb].some(x => !isNaN(x) && (x < 10 || x > 3000)) || (!isNaN(k) && (k < 1 || k > 10))) return null;
          if (!g("cathok")) L.push("<b>Step 1: check catheter (flush/replace) or bladder scan.</b>");
          if (!isNaN(w) && !isNaN(uo) && !isNaN(h)) {
            const r = uo / w / h;
            let st = r < 0.3 && h >= 24 ? "KDIGO stage 3" : r < 0.5 && h >= 12 ? "KDIGO stage 2" : r < 0.5 && h >= 6 ? "KDIGO stage 1" : r < 0.5 ? "oliguric (&lt; 6 h — monitor)" : "not oliguric";
            L.push(`Urine output ${r.toFixed(2)} mL/kg/h over ${h} h: <b>${st}</b>.`);
          }
          if (!isNaN(c) && !isNaN(cb)) { const ra = c / cb; L.push(`Creatinine ${ra.toFixed(1)}× baseline${ra >= 3 ? " — AKI stage 3" : ra >= 2 ? " — AKI stage 2" : ra >= 1.5 || c - cb >= 26.5 ? " — AKI stage 1" : ""}.`); }
          if (!isNaN(k) && k >= 6.5) L.push("<b>K⁺ ≥ 6.5: emergency hyperkalaemia treatment, ECG, consider RRT.</b>");
          if (g("bleed")) L.push("<b>Bleeding: resuscitate with blood, surgical review.</b>");
          if (g("perf") && !g("over")) L.push("Hypoperfused: 250 mL crystalloid bolus, reassess (passive leg raise); vasopressor if vasodilated and euvolaemic.");
          else if (g("over")) L.push("Overloaded: no more fluid; consider furosemide, senior/renal review.");
          else L.push("Well perfused: avoid repeated boluses (permissive oliguria); review in 1–2 h.");
          if (g("neph")) L.push("Hold NSAIDs/ACEi/ARB/nephrotoxins; adjust drug doses.");
          if (g("tense")) L.push("Measure bladder pressure — abdominal compartment syndrome?");
          return L;
        });
    },

    erascalc(el, U) {
      const items = [["edu", "Preoperative education"], ["opt", "Optimisation (anaemia, smoking, nutrition)"], ["fast", "Clear fluids until 2 h"], ["carb", "Carbohydrate loading"], ["mis", "Minimally invasive approach"], ["temp", "Normothermia"], ["fluid", "Goal-directed / balanced fluids"], ["ponv", "PONV prophylaxis"], ["nodrain", "No routine NG tube/drain"], ["analg", "Opioid-sparing multimodal analgesia"], ["feed", "Oral intake within 24 h"], ["mob", "Mobilised day 0–1"], ["cath", "Catheter out early"], ["ivoff", "IV fluids stopped early"], ["vte", "VTE prophylaxis"]];
      build(el, U, "ERAS compliance", [["los", "Length of stay (days, optional)", "e.g. 4"]], items,
        (v, g) => {
          const los = v("los"), L = [];
          if (!isNaN(los) && (los < 0 || los > 365)) return null;
          const done = items.filter(i => g(i[0])), miss = items.filter(i => !g(i[0]));
          if (!done.length) return ["Tick elements delivered."];
          const pct = Math.round(done.length / items.length * 100);
          L.push(`Compliance ${done.length}/${items.length} (${pct}%) — ${pct >= 70 ? "<b>good (≥ 70% associated with better outcomes)</b>" : "below 70%: target missing elements"}.`);
          if (miss.length) L.push("Missing: " + miss.map(i => i[1]).join("; ") + ".");
          if (!isNaN(los)) L.push(`LOS ${los} days — compare with unit ERAS target.`);
          return L;
        });
    },

    news2calc(el, U) {
      build(el, U, "NEWS2 score", [["rr", "Respiratory rate (/min)", "e.g. 22"], ["spo2", "SpO₂ (%)", "e.g. 94"], ["sbp", "Systolic BP (mmHg)", "e.g. 105"], ["hr", "Pulse (/min)", "e.g. 105"], ["t", "Temperature (°C)", "e.g. 38.4"]],
        [["o2", "On supplemental oxygen"], ["cvpu", "New confusion / V / P / U (not Alert)"], ["s2", "Scale 2 (clinician-set target 88–92%)"]],
        (v, g) => {
          const rr = v("rr"), s = v("spo2"), b = v("sbp"), h = v("hr"), t = v("t"), L = [];
          if ((!isNaN(rr) && (rr < 0 || rr > 80)) || (!isNaN(s) && (s < 40 || s > 100)) || (!isNaN(b) && (b < 30 || b > 300)) || (!isNaN(h) && (h < 10 || h > 250)) || (!isNaN(t) && (t < 25 || t > 45))) return null;
          if ([rr, s, b, h, t].some(isNaN)) return ["Enter all five observations."];
          const sc = {};
          sc.rr = rr <= 8 ? 3 : rr <= 11 ? 1 : rr <= 20 ? 0 : rr <= 24 ? 2 : 3;
          if (!g("s2")) sc.spo2 = s <= 91 ? 3 : s <= 93 ? 2 : s <= 95 ? 1 : 0;
          else sc.spo2 = s <= 83 ? 3 : s <= 85 ? 2 : s <= 87 ? 1 : (s <= 92 || !g("o2")) ? 0 : s <= 94 ? 1 : s <= 96 ? 2 : 3;
          sc.o2 = g("o2") ? 2 : 0;
          sc.sbp = b <= 90 ? 3 : b <= 100 ? 2 : b <= 110 ? 1 : b <= 219 ? 0 : 3;
          sc.hr = h <= 40 ? 3 : h <= 50 ? 1 : h <= 90 ? 0 : h <= 110 ? 1 : h <= 130 ? 2 : 3;
          sc.cons = g("cvpu") ? 3 : 0;
          sc.t = t <= 35 ? 3 : t <= 36 ? 1 : t <= 38 ? 0 : t <= 39 ? 1 : 2;
          const tot = Object.values(sc).reduce((a, x) => a + x, 0), red = Object.values(sc).some(x => x === 3);
          L.push(`<b>NEWS2 = ${tot}</b> (RR ${sc.rr}, SpO₂ ${sc.spo2}, O₂ ${sc.o2}, SBP ${sc.sbp}, pulse ${sc.hr}, consciousness ${sc.cons}, temp ${sc.t}).`);
          if (tot >= 7) L.push("<b>High: emergency response — critical care/rapid response team, continuous monitoring.</b>");
          else if (tot >= 5) L.push("<b>Medium: urgent response — clinician review now, at least hourly observations; consider sepsis.</b>");
          else if (red) L.push("<b>Single parameter 3: urgent ward-based review, at least hourly observations.</b>");
          else L.push(tot === 0 ? "Low: observations at least 12-hourly." : "Low (1–4): ward-based assessment, observations at least 4–6-hourly.");
          L.push("Clinical concern overrides the score. Not for pregnancy or children.");
          return L;
        });
    },

    medsafecalc(el, U) {
      build(el, U, "Prescription risk check", [["n", "Number of regular medicines", "e.g. 9"], ["egfr", "eGFR (mL/min/1.73m²)", "e.g. 35"]],
        [["ha", "High-alert drug (anticoagulant, insulin, opioid, K⁺, chemo)"], ["u", "Dose written with 'U' or 'µg' abbreviation"], ["tz", "Trailing zero / missing leading zero"], ["lasa", "Look-alike / sound-alike drug"], ["allergy", "Allergy status not recorded"], ["mtx", "Methotrexate"], ["trans", "Admission / transfer / discharge"], ["child", "Child (weight-based dose)"], ["old", "Age ≥ 65"]],
        (v, g) => {
          const n = v("n"), e = v("egfr"), L = [];
          if ((!isNaN(n) && (n < 0 || n > 60)) || (!isNaN(e) && (e < 0 || e > 200))) return null;
          if (g("u")) L.push("<b>Write 'units' and 'micrograms' in full.</b>");
          if (g("tz")) L.push("<b>No trailing zeros (5 mg), always leading zero (0.5 mg).</b>");
          if (g("ha")) L.push("High-alert drug: independent double-check, clear dose/route/rate.");
          if (g("lasa")) L.push("Look-alike/sound-alike: use generic name, tall-man lettering, confirm indication.");
          if (g("allergy")) L.push("<b>Record allergy status and reaction type before prescribing.</b>");
          if (g("mtx")) L.push("<b>Methotrexate: ONCE WEEKLY — state the day; folic acid on a different day.</b>");
          if (g("trans")) L.push("Transition of care: full medication reconciliation (WHO High5s).");
          if (g("child")) L.push("Child: confirm current weight; check for 10-fold errors.");
          if (!isNaN(e) && e < 60) L.push(`eGFR ${e}: check renal dose adjustments${e < 30 ? " (<b>many drugs need reduction/avoidance</b>)" : ""}.`);
          if (!isNaN(n) && n >= 5) L.push(`${n} medicines: polypharmacy${n >= 10 ? " (high)" : ""} — structured review/deprescribing${g("old") ? " (STOPP/START)" : ""}.`);
          if (!L.length) L.push("No risk features ticked — still check patient, drug, dose, route, time.");
          return L;
        });
    },

    isbarcalc(el, U) {
      const it = [["i", "Identify yourself and patient"], ["s", "Situation stated (why calling)"], ["b", "Background (diagnosis, history, treatment)"], ["a", "Assessment (obs, NEWS2, your impression)"], ["r", "Clear recommendation / request"], ["code", "Resuscitation / ceiling-of-care status"], ["pend", "Pending results / tasks"], ["ifthen", "If-then contingency plan"], ["rb", "Receiver read-back"]];
      build(el, U, "Handover completeness (ISBAR / I-PASS)", [], it,
        (v, g) => {
          const done = it.filter(x => g(x[0])), miss = it.filter(x => !g(x[0]));
          if (!done.length) return ["Tick the elements included in your handover."];
          const L = [`${done.length}/${it.length} elements covered.`];
          const core = ["i", "s", "b", "a", "r"].filter(k => !g(k));
          if (core.length) L.push("<b>Missing core ISBAR element(s): " + core.map(k => k.toUpperCase()).join(", ") + ".</b>");
          if (miss.length) L.push("Add: " + miss.map(x => x[1]).join("; ") + ".");
          else L.push("<b>Complete structured handover.</b>");
          return L;
        });
    }
  });
})();
