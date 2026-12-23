/* Calculators for batch N-196 (23 Dec 2026): sczcheck, ciwacalc, cowscalc, hhscalc, bwpscalc.
   Sources as named on each page: NICE CG178; CIWA-Ar (ASAM 2020 / reviews); COWS (Wesson & Ling) with WHO OAMT;
   JBDS HHS 2022; Burch-Wartofsky Point Scale / JTA 2016. */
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

    sczcheck(el, U) {
      build(el, U, "Schizophrenia: diagnosis and treatment stage (NICE CG178)", [["mon", "Duration of psychotic symptoms (months)", "e.g. 2"], ["trials", "Adequate antipsychotic trials so far (0–5)", "e.g. 1"]],
        [["del", "Delusions"], ["hal", "Hallucinations"], ["dis", "Disorganised speech / thought disorder"], ["neg", "Negative symptoms"], ["cat", "Catatonic features"], ["sub", "Substance use could explain symptoms"], ["org", "Organic cause not excluded (bloods, neurological signs)"], ["mood", "Prominent mood episode (mania/depression) throughout"], ["risk", "Suicide/violence/self-neglect risk"]],
        (v, g) => {
          const m = v("mon"), t = v("trials"), L = [];
          if ((!isNaN(m) && (m < 0 || m > 600)) || (!isNaN(t) && (t < 0 || t > 5))) return null;
          const core = ["del", "hal", "dis"].filter(g).length, n = core + ["neg", "cat"].filter(g).length;
          if (g("risk")) L.push("<b>Risk present: urgent mental health assessment / safety plan.</b>");
          if (g("org") || g("sub")) L.push("Exclude organic/substance causes first: FBC, U&amp;E, TSH, glucose, HIV/syphilis, drug screen; imaging if neurological signs.");
          if (g("mood")) L.push("Mood episode prominent: consider bipolar/psychotic depression or schizoaffective disorder.");
          if (n >= 2 && core >= 1) {
            L.push(`${n} symptom domains with ≥ 1 core symptom.` + (!isNaN(m) ? (m >= 1 ? " Duration ≥ 1 month meets ICD-11 duration" + (m >= 6 ? " (and DSM-5 6 months)." : "; DSM-5 needs 6 months incl. prodrome.") : " Duration &lt; 1 month: acute/brief psychotic disorder possible.") : ""));
          } else if (n) L.push("Fewer than 2 domains or no core symptom: criteria not met — reassess.");
          if (!isNaN(t)) {
            if (t === 0) L.push("Start one oral antipsychotic chosen with the patient + CBTp + family intervention; refer early intervention service.");
            else if (t === 1) L.push("One trial: if adequate dose 4–6 weeks failed, switch to a different antipsychotic; check adherence.");
            else L.push("<b>≥ 2 adequate trials: treatment resistance — offer clozapine</b> (neutrophil monitoring, constipation, myocarditis watch).");
          }
          if (!L.length) L.push("Tick features and/or enter duration and number of antipsychotic trials.");
          L.push("Physical health: weight, BP, HbA1c, lipids, smoking — baseline, 12 weeks, yearly.");
          return L;
        });
    },

    ciwacalc(el, U) {
      build(el, U, "CIWA-Ar alcohol withdrawal score", [["nv", "Nausea/vomiting (0–7)", "e.g. 2"], ["tr", "Tremor (0–7)", "e.g. 3"], ["sw", "Paroxysmal sweats (0–7)", "e.g. 2"], ["an", "Anxiety (0–7)", "e.g. 3"], ["ag", "Agitation (0–7)", "e.g. 2"], ["ta", "Tactile disturbances (0–7)", "e.g. 0"], ["au", "Auditory disturbances (0–7)", "e.g. 0"], ["vi", "Visual disturbances (0–7)", "e.g. 0"], ["hd", "Headache (0–7)", "e.g. 1"], ["or", "Orientation (0–4)", "e.g. 0"]],
        [["sz", "Previous withdrawal seizures or DTs"], ["liver", "Severe liver disease or elderly"], ["head", "Head injury / sepsis suspected"]],
        (v, g) => {
          const ks = ["nv", "tr", "sw", "an", "ag", "ta", "au", "vi", "hd", "or"]; let s = 0, n = 0;
          for (const k of ks) { const x = v(k); if (isNaN(x)) continue; if (x < 0 || x > (k === "or" ? 4 : 7) || x % 1) return null; s += x; n++; }
          const L = [];
          if (!n) L.push("Enter item scores (missing items count as 0).");
          else {
            L.push(`<b>CIWA-Ar ${s}/67</b>${n < 10 ? ` (${10 - n} items blank)` : ""}.`);
            if (s >= 19) L.push("<b>Severe/complicated withdrawal: high-dose benzodiazepine, HDU/ICU review, frequent rescoring.</b>");
            else if (s >= 10) L.push("Moderate: give benzodiazepine (e.g. chlordiazepoxide 50 mg or diazepam 10–20 mg), rescore hourly until &lt; 10.");
            else L.push("Mild (&lt; 10): supportive care, no routine benzodiazepine; rescore every 4 h.");
            if ((v("ta") >= 4 || v("vi") >= 4 || v("au") >= 4)) L.push("Hallucinations: complicated withdrawal — treat early.");
          }
          if (g("sz")) L.push("Prior seizures/DTs: consider fixed-dose regimen and inpatient care.");
          if (g("liver")) L.push("Liver disease/elderly: lorazepam (shorter-acting), avoid oversedation.");
          if (g("head")) L.push("Look for head injury, sepsis, hypoglycaemia, Wernicke — CIWA-Ar is not diagnostic.");
          L.push("Always: IV thiamine before glucose; replace K, Mg, phosphate.");
          return L;
        });
    },

    cowscalc(el, U) {
      build(el, U, "COWS opioid withdrawal score", [["hr", "Resting pulse (bpm)", "e.g. 105"], ["sw", "Sweating (0–4)", "e.g. 1"], ["re", "Restlessness (0,1,3,5)", "e.g. 1"], ["pu", "Pupil size (0,1,2,5)", "e.g. 1"], ["bo", "Bone/joint aches (0,1,2,4)", "e.g. 1"], ["rn", "Runny nose/tearing (0,1,2,4)", "e.g. 1"], ["gi", "GI upset (0,1,2,3,5)", "e.g. 1"], ["tm", "Tremor (0,1,2,4)", "e.g. 1"], ["ya", "Yawning (0,1,2,4)", "e.g. 1"], ["ax", "Anxiety/irritability (0,1,2,4)", "e.g. 1"], ["gs", "Gooseflesh (0,3,5)", "e.g. 0"]],
        [["bup", "Planning buprenorphine induction"], ["meth", "Long-acting opioid (methadone) last dose &lt; 48 h"], ["preg", "Pregnant"]],
        (v, g) => {
          const L = []; let s = 0, n = 0; const hr = v("hr");
          if (!isNaN(hr)) { if (hr < 30 || hr > 220) return null; s += hr <= 80 ? 0 : hr <= 100 ? 1 : hr <= 120 ? 2 : 4; n++; }
          for (const k of ["sw", "re", "pu", "bo", "rn", "gi", "tm", "ya", "ax", "gs"]) { const x = v(k); if (isNaN(x)) continue; if (x < 0 || x > 5 || x % 1) return null; s += x; n++; }
          if (!n) L.push("Enter pulse and item scores.");
          else {
            const cat = s < 5 ? "no active withdrawal" : s <= 12 ? "mild" : s <= 24 ? "moderate" : s <= 36 ? "moderately severe" : "severe";
            L.push(`<b>COWS ${s}</b> — ${cat}.`);
            if (g("bup")) L.push(s >= 12 ? "Adequate withdrawal to start buprenorphine (e.g. 2–4 mg, review in 1–2 h)." : "<b>Too early for buprenorphine: risk of precipitated withdrawal — wait and rescore (aim COWS ≥ 12, ≥ 8 for short-acting).</b>");
            else if (s >= 5) L.push("Options: start OAMT (methadone low dose, titrate slowly) or symptomatic care (clonidine, loperamide, antiemetic).");
          }
          if (g("meth")) L.push("Recent methadone: delay buprenorphine longer (often &gt; 36–72 h) or specialist low-dose induction.");
          if (g("preg")) L.push("Pregnancy: start/continue OAMT, do not detox.");
          L.push("Give take-home naloxone and overdose education.");
          return L;
        });
    },

    hhscalc(el, U) {
      build(el, U, "HHS calculator (JBDS 2022)", [["na", "Sodium (mmol/L)", "e.g. 148"], ["glu", "Glucose (mmol/L)", "e.g. 40"], ["urea", "Urea (mmol/L)", "e.g. 15"], ["ket", "Blood ketones (mmol/L)", "e.g. 0.8"], ["ph", "pH", "e.g. 7.35"], ["wt", "Weight (kg)", "e.g. 70"]],
        [["hf", "Heart failure / severe CKD"], ["coma", "GCS &lt; 12 or focal signs"]],
        (v, g) => {
          const na = v("na"), gl = v("glu"), u = v("urea"), k = v("ket"), ph = v("ph"), w = v("wt"), L = [];
          if ((!isNaN(na) && (na < 100 || na > 200)) || (!isNaN(gl) && (gl < 1 || gl > 150)) || (!isNaN(u) && (u < 0 || u > 80)) || (!isNaN(k) && (k < 0 || k > 15)) || (!isNaN(ph) && (ph < 6.5 || ph > 7.8)) || (!isNaN(w) && (w < 20 || w > 300))) return null;
          if (isNaN(na) || isNaN(gl)) { L.push("Enter sodium and glucose (and urea) to calculate osmolality."); return L; }
          const osm = 2 * na + gl + (isNaN(u) ? 0 : u), cna = na + 0.3 * (gl - 5.5);
          L.push(`Calculated osmolality <b>${osm.toFixed(0)}</b> mOsm/kg${isNaN(u) ? " (urea not entered)" : ""}; corrected Na ≈ ${cna.toFixed(0)} mmol/L.`);
          const ketHi = !isNaN(k) && k >= 3, acid = !isNaN(ph) && ph < 7.3;
          if (osm >= 320 && gl >= 30 && !ketHi && !acid) L.push("<b>Meets HHS criteria.</b> 0.9% saline first (~1 L in 1 h); start insulin 0.05 u/kg/h when glucose stops falling with fluids" + (!isNaN(k) && k > 1 ? " — ketones &gt; 1: start insulin now." : "."));
          else if (osm >= 320 && (ketHi || acid)) L.push("<b>Mixed DKA/HHS: fixed-rate insulin with fluids; follow both protocols, slower osmolality fall.</b>");
          else if (ketHi || acid) L.push("Ketonaemia/acidosis without hyperosmolality: DKA pathway.");
          else L.push("HHS criteria not met (osm ≥ 320 and glucose ≥ 30 without ketoacidosis).");
          if (!isNaN(w) && osm >= 320) L.push(`Estimated fluid deficit ${Math.round(w * 0.1)}–${Math.round(w * 0.22)} L (100–220 mL/kg); insulin 0.05 u/kg/h = ${(w * 0.05).toFixed(1)} units/h.`);
          L.push("Targets: osmolality ↓ 3–8 mOsm/kg/h, glucose ↓ ≤ 5 mmol/L/h to 10–15, Na ↓ ≤ 10 mmol/L/24 h; LMWH, foot protection.");
          if (g("hf")) L.push("Heart failure/CKD: 250–500 mL boluses with frequent reassessment.");
          if (g("coma")) L.push("Reduced GCS/focal signs: HDU/ICU, airway, CT head.");
          return L;
        });
    },

    bwpscalc(el, U) {
      build(el, U, "Burch-Wartofsky Point Scale (thyroid storm)", [["t", "Temperature (°C)", "e.g. 38.8"], ["hr", "Heart rate (bpm)", "e.g. 135"]],
        [["cns1", "Mild CNS: agitation"], ["cns2", "Moderate/severe CNS: delirium, psychosis, lethargy, seizure, coma"], ["gi1", "GI: diarrhoea, nausea, vomiting, abdominal pain"], ["gi2", "Unexplained jaundice"], ["hf1", "Mild heart failure: pedal oedema"], ["hf2", "Moderate: bibasal crackles"], ["hf3", "Severe: pulmonary oedema"], ["af", "Atrial fibrillation"], ["ppt", "Precipitant identified (infection, surgery, etc.)"]],
        (v, g) => {
          const t = v("t"), hr = v("hr"), L = []; let s = 0;
          if ((!isNaN(t) && (t < 33 || t > 44)) || (!isNaN(hr) && (hr < 30 || hr > 250))) return null;
          if (!isNaN(t)) s += t < 37.2 ? 0 : t < 37.8 ? 5 : t < 38.3 ? 10 : t < 38.9 ? 15 : t < 39.4 ? 20 : t < 40 ? 25 : 30;
          if (!isNaN(hr)) s += hr < 100 ? 0 : hr < 110 ? 5 : hr < 120 ? 10 : hr < 130 ? 15 : hr < 140 ? 20 : 25;
          s += g("cns2") ? 20 : g("cns1") ? 10 : 0;
          s += g("gi2") ? 20 : g("gi1") ? 10 : 0;
          s += g("hf3") ? 15 : g("hf2") ? 10 : g("hf1") ? 5 : 0;
          if (g("af")) s += 10; if (g("ppt")) s += 10;
          if (isNaN(t) && isNaN(hr) && !s) { L.push("Enter temperature and heart rate and tick findings."); return L; }
          L.push(`<b>BWPS ${s}</b>.`);
          if (s >= 45) L.push("<b>Highly suggestive of thyroid storm: HDU/ICU — beta-blocker, PTU (or carbimazole), iodine ≥ 1 h after thionamide, hydrocortisone, cooling with paracetamol.</b>");
          else if (s >= 25) L.push("Impending storm (25–44): treat aggressively, clinical judgement.");
          else L.push("&lt; 25: storm unlikely — treat thyrotoxicosis and look for other causes.");
          L.push("Score supports, but does not replace, clinical diagnosis; do not wait for TFTs.");
          return L;
        });
    }
  });
})();
