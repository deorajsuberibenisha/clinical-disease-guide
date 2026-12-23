/* Calculators for batch N-226 (23 Dec 2026): painscalc, rsicalc, deathcalc, cscicalc, telecalc.
   Sources as named on each page: FLACC/PAINAD/CPOT; RSI reviews and NHS guideline; AoMRC 2025; Scottish palliative guidelines; WHO telemedicine. */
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

    painscalc(el, U) {
      build(el, U, "Pain score (NRS / FLACC / PAINAD)", [["nrs", "Self-reported NRS 0–10 (if able)", "e.g. 6"], ["f1", "Face / facial expression (0–2)", "e.g. 1"], ["f2", "Legs / body language (0–2)", "e.g. 1"], ["f3", "Activity / breathing (0–2)", "e.g. 1"], ["f4", "Cry / vocalisation (0–2)", "e.g. 2"], ["f5", "Consolability (0–2)", "e.g. 1"]],
        [["dementia", "Adult with dementia (items = PAINAD)"]],
        (v, g) => {
          const n = v("nrs"), it = ["f1", "f2", "f3", "f4", "f5"].map(v), L = [];
          if ((!isNaN(n) && (n < 0 || n > 10)) || it.some(x => !isNaN(x) && (x < 0 || x > 2 || x % 1))) return null;
          const band = s => s === 0 ? "no pain" : s <= 3 ? "mild" : s <= 6 ? "moderate" : "severe";
          if (!isNaN(n)) L.push(`Self-report NRS ${n}: <b>${band(n)}</b> — self-report takes priority.`);
          if (it.some(x => !isNaN(x))) {
            const s = it.reduce((a, x) => a + (isNaN(x) ? 0 : x), 0), miss = it.filter(isNaN).length;
            L.push(`${g("dementia") ? "PAINAD" : "FLACC"} ${s}/10${miss ? ` (${miss} item${miss > 1 ? "s" : ""} not scored)` : ""}: <b>${band(s)}</b>.`);
          }
          if (!L.length) return ["Enter NRS or behavioural items (0–2 each)."];
          const top = Math.max(isNaN(n) ? 0 : n, it.reduce((a, x) => a + (isNaN(x) ? 0 : x), 0));
          L.push(top >= 7 ? "Severe: prompt analgesia (consider opioid), reassess in 15–30 min." : top >= 4 ? "Moderate: multimodal analgesia (paracetamol + NSAID ± weak/low-dose opioid), reassess in 30–60 min." : top > 0 ? "Mild: paracetamol/NSAID, non-drug measures." : "Reassess regularly.");
          return L;
        });
    },

    rsicalc(el, U) {
      build(el, U, "RSI drug doses", [["wt", "Weight (kg)", "e.g. 70"], ["sbp", "Systolic BP (mmHg)", "e.g. 85"], ["k", "Potassium (mmol/L)", "e.g. 4.5"]],
        [["child", "Child"], ["burn", "Burns/crush > 24 h, neuromuscular disease, or MH history"], ["dav", "Predicted difficult airway"]],
        (v, g) => {
          const w = v("wt"), s = v("sbp"), k = v("k"), L = [];
          if ((!isNaN(w) && (w < 1 || w > 250)) || (!isNaN(s) && (s < 20 || s > 300)) || (!isNaN(k) && (k < 1 || k > 10))) return null;
          if (isNaN(w)) return ["Enter weight."];
          const shock = !isNaN(s) && s < 90;
          const kd = shock ? 0.5 : (g("child") ? 2 : 1.5);
          L.push(`Ketamine ${kd} mg/kg = <b>${(kd * w).toFixed(0)} mg</b> IV${shock ? " (shock: reduced dose)" : ""}.`);
          if (!shock) L.push(`Propofol alternative 1–2 mg/kg = ${(1 * w).toFixed(0)}–${(2 * w).toFixed(0)} mg (hypotension risk).`);
          const rd = g("child") ? 1 : 1.2;
          L.push(`Rocuronium ${rd} mg/kg = <b>${(rd * w).toFixed(0)} mg</b>; sugammadex 16 mg/kg = ${(16 * w).toFixed(0)} mg for immediate reversal.`);
          const noSux = g("burn") || (!isNaN(k) && k >= 5.5);
          L.push(noSux ? "<b>Avoid suxamethonium</b> (hyperkalaemia/burn/crush/NM disease/MH)." : `Suxamethonium alternative 1.5 mg/kg = ${(1.5 * w).toFixed(0)} mg.`);
          if (shock) L.push("<b>Shock: fluids + vasopressor running/push-dose adrenaline 10–20 µg ready before induction.</b>");
          if (g("dav")) L.push("Predicted difficult airway: most experienced operator, videolaryngoscope, bougie, SGA and scalpel kit open; consider awake technique.");
          L.push("Preoxygenate 3 min + nasal 15 L/min; confirm with waveform ETCO₂.");
          return L;
        });
    },

    deathcalc(el, U) {
      build(el, U, "Confirmation of death checklist", [["min", "Minutes of continuous observation", "e.g. 5"], ["temp", "Core temperature (°C)", "e.g. 36"]],
        [["dnacpr", "Resuscitation not indicated (DNACPR / CPR stopped)"], ["pulse", "No central pulse"], ["heart", "No heart sounds"], ["resp", "No breath sounds / respiratory effort"], ["pupil", "Pupils fixed, no light response"], ["corneal", "No corneal reflex"], ["supra", "No motor response to supra-orbital pressure"], ["return", "Any return of activity during observation"], ["device", "Implanted pacemaker / ICD"], ["unnatural", "Sudden / unexpected / violent / suspicious"]],
        (v, g) => {
          const m = v("min"), t = v("temp"), L = [];
          if ((!isNaN(m) && (m < 0 || m > 120)) || (!isNaN(t) && (t < 10 || t > 45))) return null;
          if (!g("dnacpr")) return ["Confirm resuscitation is not indicated before confirming death."];
          if (!isNaN(t) && t < 32) return ["<b>Hypothermic: rewarm before confirming death.</b>"];
          if (g("return")) return ["Return of activity — restart the 5-minute observation from the next arrest."];
          const circ = g("pulse") && g("heart") && g("resp");
          if (!circ) L.push("Cardiorespiratory criteria incomplete: confirm no pulse, heart sounds and breathing.");
          if (!isNaN(m) && m < 5) L.push(`Observed ${m} min — continue to ≥ 5 minutes.`);
          const neuro = g("pupil") && g("corneal") && g("supra");
          if (circ && (isNaN(m) || m >= 5)) L.push(neuro ? "<b>Criteria met: record time of death now.</b>" : "Complete neurological checks (pupils, corneal reflex, supra-orbital pressure).");
          if (g("device")) L.push("Record implanted device — must be deactivated/removed before cremation.");
          if (g("unnatural")) L.push("<b>Reportable death: inform police/coroner/medical examiner per law.</b>");
          L.push("Document identity, findings, time, informant, your name and signature.");
          return L;
        });
    },

    cscicalc(el, U) {
      build(el, U, "Oral morphine → syringe driver", [["oral", "Total oral morphine per 24 h (mg)", "e.g. 60"], ["egfr", "eGFR (mL/min/1.73m²)", "e.g. 50"], ["mid", "Midazolam needed per 24 h (mg)", "e.g. 10"]],
        [["naive", "Opioid-naïve"], ["secr", "Respiratory secretions"], ["nausea", "Nausea / vomiting"], ["agit", "Terminal agitation"]],
        (v, g) => {
          const o = v("oral"), e = v("egfr"), mz = v("mid"), L = [];
          if ((!isNaN(o) && (o < 0 || o > 5000)) || (!isNaN(e) && (e < 1 || e > 200)) || (!isNaN(mz) && (mz < 0 || mz > 500))) return null;
          let sc;
          if (g("naive") || isNaN(o) || o === 0) { sc = 10; L.push("Opioid-naïve: morphine 5–10 mg SC/24 h (use 10 mg here)."); }
          else { sc = o / 2; L.push(`Oral ${o} mg/24 h → <b>SC morphine ${sc.toFixed(1)} mg/24 h</b> (÷ 2).`); }
          L.push(`Breakthrough: ${(sc / 6).toFixed(1)} mg SC 1-hourly PRN (≈ 1/6).`);
          if (!isNaN(e) && e < 30) L.push("<b>eGFR &lt; 30: morphine accumulates — specialist advice; consider oxycodone/alfentanil, reduce doses.</b>");
          if (!isNaN(mz) || g("agit")) L.push(!isNaN(mz) && mz > 30 ? `Midazolam ${mz} mg/24 h: &gt; 30 mg — specialist advice.` : `Midazolam ${isNaN(mz) ? "10" : mz} mg/24 h; PRN 2.5–5 mg SC.`);
          if (g("nausea")) L.push("Nausea: haloperidol 1.5–5 mg/24 h or levomepromazine 5–25 mg/24 h.");
          if (g("secr")) L.push("Secretions: hyoscine butylbromide 60–120 mg/24 h (or glycopyrronium).");
          L.push("Give a stat SC dose if symptomatic (steady state 4–6 h); check compatibility; ≤ 3 drugs.");
          return L;
        });
    },

    telecalc(el, U) {
      build(el, U, "Is remote consultation suitable?", [],
        [["id", "Identity and location confirmed"], ["consent", "Consent obtained, private setting"], ["chest", "Chest pain / severe breathlessness"], ["neuro", "New neurological deficit"], ["abdo", "Severe abdominal pain"], ["child", "Unwell infant/child (lethargy, poor feeding)"], ["suicide", "Suicidal thoughts / safeguarding concern"], ["exam", "Needs examination or tests to decide"], ["chronic", "Stable chronic disease follow-up"], ["minor", "Minor illness / results discussion / medication review"], ["poor", "Poor connection or communication difficulty"]],
        (v, g) => {
          const L = [];
          if (!g("id") || !g("consent")) L.push("First: verify identity and current location, obtain consent, ensure privacy.");
          const red = ["chest", "neuro", "abdo", "child", "suicide"].filter(g);
          if (red.length) { L.push("<b>Red flag(s): arrange emergency/in-person care now — do not manage remotely.</b>"); return L; }
          if (g("exam")) L.push("Needs examination/tests: book in-person review (or local health worker assessment).");
          if (g("poor")) L.push("Poor connection/communication: switch to phone, use interpreter/family, or see in person.");
          if ((g("chronic") || g("minor")) && !g("exam")) L.push("<b>Suitable for remote care</b>: structured history, home readings, clear safety-netting, document modality.");
          if (L.length === 0 || (L.length === 1 && !g("id"))) L.push("Tick the reason for consultation.");
          return L;
        });
    }
  });
})();
