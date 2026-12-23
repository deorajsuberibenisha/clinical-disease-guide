/* Calculators for batch N-207 (23 Dec 2026): ipfcalc, nivcalc, lccheck, amylcalc, ssnhlcalc.
   Sources as named on each page: ATS/ERS/JRS/ALAT 2022 IPF/PPF; ERS/ATS 2017 + BTS/ICS NIV; NICE NG188;
   cardiac amyloid diagnostic reviews; AAO-HNS 2019 sudden hearing loss. */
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

    ipfcalc(el, U) {
      build(el, U, "Pulmonary fibrosis: progression check", [["fvc0", "FVC % predicted 12 months ago", "e.g. 78"], ["fvc1", "FVC % predicted now", "e.g. 70"], ["dl0", "DLCO % predicted 12 months ago", "e.g. 60"], ["dl1", "DLCO % predicted now", "e.g. 50"], ["spo2", "Resting SpO₂ (%)", "e.g. 93"]],
        [["ipf", "Diagnosis is IPF (MDT)"], ["symp", "Worsening symptoms in past year"], ["ct", "Radiological progression on HRCT"], ["acute", "Rapid worsening over &lt; 1 month"], ["exp", "Exposure (birds, moulds, dust) or CTD features"]],
        (v, g) => {
          const a = v("fvc0"), b = v("fvc1"), c = v("dl0"), d = v("dl1"), s = v("spo2"), L = [];
          if ([a, b, c, d].some(x => !isNaN(x) && (x < 5 || x > 160)) || (!isNaN(s) && (s < 50 || s > 100))) return null;
          let phys = false;
          if (!isNaN(a) && !isNaN(b)) { const dd = a - b; L.push(`FVC change ${dd >= 0 ? "−" : "+"}${Math.abs(dd).toFixed(0)}% predicted (absolute).`); if (dd >= 5) phys = true; }
          if (!isNaN(c) && !isNaN(d)) { const dd = c - d; L.push(`DLCO change ${dd >= 0 ? "−" : "+"}${Math.abs(dd).toFixed(0)}% predicted.`); if (dd >= 10) phys = true; }
          if (g("acute")) L.push("<b>Rapid deterioration: possible acute exacerbation — exclude infection, PE, heart failure, pneumothorax; admit.</b>");
          if (g("exp")) L.push("Exposure/CTD features: consider hypersensitivity pneumonitis or CTD-ILD before labelling IPF (MDT).");
          if (g("ipf")) L.push("IPF: antifibrotic (nintedanib or pirfenidone) if available; rehab, vaccination, no antacids/antireflux surgery for IPF itself.");
          else { const n = (g("symp") ? 1 : 0) + (g("ct") ? 1 : 0) + (phys ? 1 : 0); L.push(n >= 2 ? `<b>Meets progressive pulmonary fibrosis criteria (${n}/3): consider nintedanib.</b>` : `PPF criteria ${n}/3 (need 2 of: symptoms, imaging, physiology within a year).`); }
          if (!isNaN(s) && s <= 88) L.push("Resting SpO₂ ≤ 88%: assess for long-term oxygen.");
          if (!L.length) L.push("Enter lung function values and tick features.");
          return L;
        });
    },

    nivcalc(el, U) {
      build(el, U, "NIV decision and starting settings", [["ph", "pH", "e.g. 7.28"], ["co2", "PaCO₂ (kPa; mmHg ÷ 7.5)", "e.g. 8.5"], ["rr", "Respiratory rate (/min)", "e.g. 28"], ["gcs", "GCS", "e.g. 14"]],
        [["omt", "Optimal medical therapy given (bronchodilators, steroids, controlled O₂)"], ["vomit", "Vomiting / cannot protect airway"], ["ptx", "Undrained pneumothorax"], ["arrest", "Respiratory arrest / peri-arrest"], ["face", "Facial trauma / burns"], ["onniv", "Already on NIV for 1–2 h"], ["ceiling", "NIV is ceiling of treatment"]],
        (v, g) => {
          const ph = v("ph"), c = v("co2"), r = v("rr"), gc = v("gcs"), L = [];
          if ((!isNaN(ph) && (ph < 6.8 || ph > 7.7)) || (!isNaN(c) && (c < 1 || c > 25)) || (!isNaN(r) && (r < 2 || r > 70)) || (!isNaN(gc) && (gc < 3 || gc > 15 || gc % 1))) return null;
          if (g("arrest") || g("vomit") || g("face") || (!isNaN(gc) && gc <= 8)) { L.push("<b>NIV contraindicated here: intubation/invasive ventilation if appropriate to ceiling of care.</b>"); return L; }
          if (g("ptx")) L.push("<b>Drain pneumothorax before NIV.</b>");
          if (isNaN(ph) || isNaN(c)) { L.push("Enter pH and PaCO₂."); return L; }
          const hyper = ph < 7.35 && c > 6.5;
          if (g("onniv")) {
            L.push(hyper ? (ph < 7.25 ? "<b>Not improving on NIV (pH &lt; 7.25): check mask/leak/settings, increase IPAP; escalate to intubation if appropriate.</b>" : "Partial response: optimise IPAP (up to 20–30), recheck ABG in 1–2 h.") : "Improving: continue, wean hours as pH and CO₂ normalise.");
          } else if (hyper) {
            L.push(g("omt") ? "<b>Persistent hypercapnic acidosis despite medical therapy: start bilevel NIV.</b>" : "Hypercapnic acidosis: give optimal medical therapy; start NIV if pH &lt; 7.35 and PaCO₂ &gt; 6.5 kPa persist.");
            L.push("Start: EPAP 4–5 cmH₂O, IPAP 10–15 cmH₂O; titrate IPAP over 10–30 min to 20–30 as tolerated; full face mask; SpO₂ 88–92%.");
            if (ph < 7.25) L.push("pH &lt; 7.25: HDU/ICU setting with intubation plan (no lower pH limit for a trial).");
            L.push("Repeat ABG 1–2 h after starting.");
          } else if (ph < 7.35) L.push("Acidosis without hypercapnia: metabolic cause — NIV not indicated for this.");
          else L.push("No respiratory acidosis: NIV not indicated now; controlled oxygen 88–92% if CO₂ retainer.");
          if (!isNaN(r) && r > 30) L.push("RR &gt; 30: high work of breathing.");
          if (g("ceiling")) L.push("NIV is ceiling: agree palliative plan if it fails.");
          return L;
        });
    },

    lccheck(el, U) {
      build(el, U, "Long COVID assessment helper", [["wks", "Weeks since acute COVID-19", "e.g. 14"], ["drop", "SpO₂ fall on 1-min sit-to-stand (%)", "e.g. 2"], ["hr", "Heart rate rise on standing (bpm)", "e.g. 25"]],
        [["chest", "Chest pain / exertional chest symptoms"], ["breath", "Severe or worsening breathlessness"], ["neuro", "New focal neurology / confusion"], ["pem", "Post-exertional malaise (crash 12–48 h after effort)"], ["fog", "Cognitive symptoms"], ["mood", "Low mood / anxiety / suicidal thoughts"], ["work", "Unable to work / study"]],
        (v, g) => {
          const w = v("wks"), dr = v("drop"), hr = v("hr"), L = [];
          if ((!isNaN(w) && (w < 0 || w > 520)) || (!isNaN(dr) && (dr < 0 || dr > 40)) || (!isNaN(hr) && (hr < -40 || hr > 120))) return null;
          if (g("chest") || g("breath") || g("neuro")) L.push("<b>Red flags: urgent assessment for PE, myocarditis/ACS, stroke or other acute cause.</b>");
          if (!isNaN(dr) && dr >= 3) L.push("<b>Desaturation ≥ 3% on exertion: investigate (CXR, D-dimer/CTPA, echo) before rehabilitation.</b>");
          if (!isNaN(w)) L.push(w >= 12 ? "≥ 12 weeks: post-COVID-19 syndrome (if not explained otherwise)." : w >= 4 ? "4–12 weeks: ongoing symptomatic COVID-19." : "&lt; 4 weeks: acute COVID-19 phase.");
          if (!isNaN(hr) && hr >= 30) L.push("HR rise ≥ 30 bpm on standing: possible POTS — fluids, salt, compression; specialist if severe.");
          L.push("Baseline: FBC, U&E, LFT, TFT, HbA1c, CRP, ferritin, B12/folate, vitamin D; ECG; CXR at 12 weeks if respiratory symptoms.");
          if (g("pem")) L.push("<b>PEM: energy management/pacing; avoid graded exercise.</b>");
          if (g("fog")) L.push("Cognitive strategies; check sleep, mood, medicines.");
          if (g("mood")) L.push("Screen for depression/anxiety; urgent help if suicidal.");
          if (g("work")) L.push("Phased return to work/school with adjustments; MDT/rehab referral.");
          return L;
        });
    },

    amylcalc(el, U) {
      build(el, U, "Cardiac amyloidosis: suspicion and pathway", [["wall", "Max LV wall thickness (mm)", "e.g. 14"], ["age", "Age (years)", "e.g. 76"], ["per", "Perugini grade on bone scan (0–3, blank if not done)", "e.g. 2"]],
        [["lowv", "Low/normal QRS voltage despite thick wall"], ["ctx", "Bilateral carpal tunnel / lumbar stenosis / biceps rupture"], ["hypo", "Intolerant of antihypertensives / hypotension"], ["trop", "Persistently raised troponin"], ["avb", "AV block / pacemaker"], ["mono", "Monoclonal protein on FLC/immunofixation"], ["flcdone", "FLC + serum/urine immunofixation done"], ["neuro", "Peripheral/autonomic neuropathy"]],
        (v, g) => {
          const w = v("wall"), a = v("age"), p = v("per"), L = [];
          if ((!isNaN(w) && (w < 4 || w > 40)) || (!isNaN(a) && (a < 18 || a > 110)) || (!isNaN(p) && (p < 0 || p > 3 || p % 1))) return null;
          const flags = ["lowv", "ctx", "hypo", "trop", "avb", "neuro"].filter(g).length;
          if (!isNaN(w)) L.push(w >= 12 ? `Wall thickness ${w} mm (≥ 12): with ${flags} red flag(s).` : `Wall thickness ${w} mm (&lt; 12) — amyloid less likely.`);
          if ((!isNaN(w) && w >= 12 && flags >= 1) || flags >= 2) L.push("<b>Suspect cardiac amyloidosis: next serum FLC + serum/urine immunofixation, then bone scintigraphy.</b>");
          if (g("mono")) { L.push("<b>Monoclonal protein: urgent haematology; tissue biopsy to type (AL vs ATTR) — bone scan cannot exclude AL.</b>"); return L; }
          if (!isNaN(p)) {
            if (!g("flcdone")) L.push("Interpret bone scan only after AL excluded (FLC + immunofixation).");
            else L.push(p >= 2 ? "<b>Perugini ≥ 2 with no monoclonal protein: ATTR-CM confirmed — TTR genotyping, tafamidis, cardio-amyloid clinic.</b>" : p === 1 ? "Grade 1: needs histology (CMR ± biopsy)." : "Grade 0: ATTR-CM very unlikely; consider other causes (or AL).");
          }
          L.push("Avoid digoxin, verapamil/diltiazem; diuretics for congestion; anticoagulate AF.");
          if (!isNaN(a) && a < 60 && g("neuro")) L.push("Younger + neuropathy: hereditary ATTR — genetic testing and family screening.");
          return L;
        });
    },

    ssnhlcalc(el, U) {
      build(el, U, "Sudden hearing loss: criteria and plan", [["db", "Loss (dB) across 3 consecutive frequencies", "e.g. 40"], ["hrs", "Hours over which loss developed", "e.g. 12"], ["days", "Days since onset", "e.g. 3"], ["wt", "Weight (kg)", "e.g. 65"]],
        [["weber", "Weber lateralises to the good ear (Rinne positive)"], ["cond", "Wax / effusion / abnormal tympanic membrane"], ["bilat", "Bilateral or recurrent"], ["neuro", "Focal neurology (ataxia, dysarthria, facial weakness)"], ["dm", "Diabetes / steroid contraindication"], ["incomplete", "Incomplete recovery after oral steroids"]],
        (v, g) => {
          const db = v("db"), h = v("hrs"), d = v("days"), w = v("wt"), L = [];
          if ((!isNaN(db) && (db < 0 || db > 130)) || (!isNaN(h) && (h < 0 || h > 2000)) || (!isNaN(d) && (d < 0 || d > 400)) || (!isNaN(w) && (w < 5 || w > 250))) return null;
          if (g("neuro")) { L.push("<b>Focal neurology: stroke pathway (AICA/posterior circulation) — urgent imaging.</b>"); return L; }
          if (g("cond")) L.push("Conductive cause likely: treat wax/effusion; audiometry if doubt.");
          const meets = !isNaN(db) && db >= 30 && !isNaN(h) && h <= 72;
          if (!isNaN(db) && !isNaN(h)) L.push(meets ? "<b>Meets SSNHL definition (≥ 30 dB, 3 frequencies, ≤ 72 h).</b>" : "Does not meet strict SSNHL definition — still assess with audiometry.");
          if (g("weber")) L.push("Tuning forks support sensorineural loss.");
          if (g("bilat")) L.push("Bilateral/recurrent: consider autoimmune, Ménière's, ototoxic drugs, systemic disease — targeted tests.");
          if (!isNaN(d)) {
            if (d <= 14) L.push(g("dm") ? "Within 2 weeks: steroid therapy — intratympanic preferred if systemic steroids contraindicated." : `<b>Within 2 weeks: oral prednisolone ${isNaN(w) ? "1 mg/kg" : Math.min(60, Math.round(w)) + " mg"} daily (max ~60 mg) for 7–14 days with taper.</b>`);
            else if (d <= 42) L.push("2–6 weeks: intratympanic steroid salvage; HBOT option to 3 months.");
            else L.push("&gt; 6 weeks: steroid benefit unlikely; hearing rehabilitation.");
          }
          if (g("incomplete")) L.push("Incomplete recovery: intratympanic steroid salvage.");
          L.push("MRI internal auditory meatus; repeat audiometry at end of treatment and within 6 months.");
          return L;
        });
    }
  });
})();
