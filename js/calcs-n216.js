/* Calculators for batch N-216 (23 Dec 2026): trdcalc, apaecalc, dmoldcalc, malacalc, cescalc.
   Sources as named on each page: TRD reviews/panel; MHRA/NICE antipsychotic monitoring; ADA Section 13; MALA/EXTRIP reviews; CES reviews. */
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

    trdcalc(el, U) {
      build(el, U, "Treatment-resistant depression helper", [["trials", "Number of adequate antidepressant trials failed", "e.g. 2"], ["wks", "Weeks at therapeutic dose (current drug)", "e.g. 6"], ["phq0", "PHQ-9 at start of current drug", "e.g. 20"], ["phq1", "PHQ-9 now", "e.g. 14"]],
        [["adh", "Good adherence confirmed"], ["bip", "History of mania/hypomania"], ["psych", "Psychotic features"], ["suic", "Active suicidal intent / not eating or drinking"], ["subst", "Ongoing alcohol/substance misuse"], ["thy", "Thyroid/medical cause not checked"]],
        (v, g) => {
          const t = v("trials"), w = v("wks"), a = v("phq0"), b = v("phq1"), L = [];
          if ((!isNaN(t) && (t < 0 || t > 20 || t % 1)) || (!isNaN(w) && (w < 0 || w > 520)) || (!isNaN(a) && (a < 0 || a > 27)) || (!isNaN(b) && (b < 0 || b > 27))) return null;
          if (g("suic")) L.push("<b>Severe risk / not eating or drinking: urgent psychiatric review, safety plan; consider ECT.</b>");
          if (g("bip")) L.push("<b>Bipolarity: reassess as bipolar depression — mood stabiliser, avoid antidepressant monotherapy.</b>");
          if (g("psych")) L.push("Psychotic depression: antidepressant + antipsychotic, or ECT.");
          const pseudo = [];
          if (!g("adh")) pseudo.push("adherence"); if (!isNaN(w) && w < 4) pseudo.push("duration &lt; 4 weeks"); if (g("subst")) pseudo.push("substance use"); if (g("thy")) pseudo.push("medical causes");
          if (pseudo.length) L.push("Possible pseudo-resistance — address: " + pseudo.join(", ") + ".");
          if (!isNaN(t)) L.push(t >= 2 ? "<b>Meets common TRD definition (≥ 2 adequate trials).</b>" : "Does not yet meet TRD definition.");
          if (!isNaN(a) && !isNaN(b) && a > 0) {
            const red = (a - b) / a * 100;
            L.push(`Reduction ${red.toFixed(0)}%: ${b < 5 ? "remission" : red >= 50 ? "response — continue/optimise" : red >= 25 ? "partial response — augment (lithium, T3, SGA)" : "minimal/no response — switch to different class"}.`);
          }
          if (!isNaN(t) && t >= 2) L.push("Next-step options: SGA/lithium augmentation, ECT, rTMS, ketamine/esketamine (specialist); add psychotherapy.");
          if (!L.length) L.push("Enter trials and PHQ-9 scores.");
          return L;
        });
    },

    apaecalc(el, U) {
      build(el, U, "Antipsychotic adverse-effect check", [["wt0", "Baseline weight (kg)", "e.g. 60"], ["wt1", "Current weight (kg)", "e.g. 66"], ["qtc", "QTc (ms)", "e.g. 470"], ["anc", "Neutrophils (× 10⁹/L) — clozapine", "e.g. 1.8"]],
        [["cloz", "On clozapine"], ["early", "Clozapine first 8 weeks"], ["chest", "Fever, chest pain, tachycardia, breathlessness"], ["const", "Constipation (&lt; 3 stools/week)"], ["rest", "Inner restlessness, cannot sit still"], ["dyst", "Sustained muscle spasm / oculogyric crisis"], ["td", "Involuntary orofacial movements"], ["galac", "Galactorrhoea / amenorrhoea / sexual dysfunction"], ["rigid", "Rigidity + fever + confusion"]],
        (v, g) => {
          const w0 = v("wt0"), w1 = v("wt1"), q = v("qtc"), n = v("anc"), L = [];
          if ((!isNaN(w0) && (w0 < 20 || w0 > 300)) || (!isNaN(w1) && (w1 < 20 || w1 > 300)) || (!isNaN(q) && (q < 300 || q > 700)) || (!isNaN(n) && (n < 0 || n > 50))) return null;
          if (g("rigid")) L.push("<b>Possible neuroleptic malignant syndrome: stop antipsychotic, CK, emergency care.</b>");
          if (!isNaN(w0) && !isNaN(w1)) { const p = (w1 - w0) / w0 * 100; L.push(`Weight change ${p.toFixed(1)}%${p > 7 ? " — <b>clinically significant (&gt; 7%)</b>: lifestyle, consider switch/metformin." : "."}`); }
          if (!isNaN(q)) L.push(q > 500 ? "<b>QTc &gt; 500 ms: stop/switch, correct K/Mg, cardiology.</b>" : q > 470 ? "QTc prolonged: review QT drugs, electrolytes, consider switch." : "QTc acceptable.");
          if (g("cloz")) {
            if (!isNaN(n)) L.push(n < 1.0 ? "<b>Neutrophils &lt; 1.0: stop clozapine, daily FBC, haematology.</b>" : n < 1.5 ? "Neutrophils 1.0–1.5: amber — twice-weekly FBC (check BEN thresholds)." : "Neutrophils acceptable.");
            if (g("early") && g("chest")) L.push("<b>Possible clozapine myocarditis: troponin, CRP, ECG, echo; stop clozapine if confirmed.</b>");
            if (g("const")) L.push("<b>Clozapine constipation: laxatives (stimulant + softener), review urgently if pain/vomiting (ileus risk).</b>");
          }
          if (g("dyst")) L.push("<b>Acute dystonia: IM/IV anticholinergic (procyclidine/benztropine).</b>");
          if (g("rest")) L.push("Akathisia: reduce dose, propranolol, switch.");
          if (g("td")) L.push("Tardive dyskinesia: AIMS, reduce/switch (clozapine), stop anticholinergics, VMAT2 inhibitor.");
          if (g("galac")) L.push("Check prolactin; switch to prolactin-sparing drug or add aripiprazole.");
          L.push("Routine: weight weekly 6 weeks, then 12 weeks, 1 year, yearly; glucose/lipids at 12 weeks, 1 year, yearly.");
          return L;
        });
    },

    dmoldcalc(el, U) {
      build(el, U, "Diabetes in older adults: target and deintensification", [["age", "Age (years)", "e.g. 78"], ["a1c", "HbA1c (%)", "e.g. 6.4"], ["egfr", "eGFR (mL/min/1.73 m²)", "e.g. 40"], ["chron", "Number of chronic illnesses", "e.g. 3"]],
        [["mci", "Mild–moderate cognitive impairment or ≥ 2 ADL limitations"], ["severe", "Moderate–severe dementia, end-stage illness or long-term care"], ["hypo", "Hypoglycaemia in past year"], ["su", "On sulfonylurea"], ["ins", "On insulin"], ["glib", "Glibenclamide specifically"], ["met", "On metformin"]],
        (v, g) => {
          const a = v("age"), h = v("a1c"), e = v("egfr"), c = v("chron"), L = [];
          if ((!isNaN(a) && (a < 18 || a > 115)) || (!isNaN(h) && (h < 3 || h > 20)) || (!isNaN(e) && (e < 1 || e > 150)) || (!isNaN(c) && (c < 0 || c > 20 || c % 1))) return null;
          let cat, tgt;
          if (g("severe")) { cat = "very complex/poor health"; tgt = null; }
          else if (g("mci") || (!isNaN(c) && c >= 3)) { cat = "complex/intermediate"; tgt = 8.0; }
          else { cat = "healthy"; tgt = 7.5; }
          L.push(`Health status: <b>${cat}</b> — ${tgt ? "HbA1c target &lt; " + (tgt === 7.5 ? "7.0–7.5" : "8.0") + "%" : "avoid hypoglycaemia and symptomatic hyperglycaemia (no strict HbA1c)"}.`);
          const risky = g("su") || g("ins");
          if (!isNaN(h)) {
            if (risky && (g("hypo") || (tgt && h < tgt - 1) || (!tgt && h < 8))) L.push("<b>Deintensify: reduce/stop sulfonylurea or insulin (HbA1c below need on high-risk drugs).</b>");
            else if (tgt && h > tgt + 0.5) L.push("Above target: intensify with low-hypoglycaemia agents if consistent with goals.");
          }
          if (g("hypo")) L.push("Hypoglycaemia: review drugs, meals, renal function; glucagon/dextrose plan.");
          if (g("glib")) L.push("<b>Stop glibenclamide (prolonged hypoglycaemia).</b>");
          if (g("met") && !isNaN(e)) L.push(e < 30 ? "<b>eGFR &lt; 30: stop metformin.</b>" : e < 45 ? "eGFR 30–45: max metformin 1 g/day." : "Metformin dose OK for eGFR.");
          return L;
        });
    },

    malacalc(el, U) {
      build(el, U, "MALA and EXTRIP dialysis criteria", [["ph", "pH", "e.g. 6.95"], ["lac", "Lactate (mmol/L)", "e.g. 18"], ["egfr", "eGFR (mL/min/1.73 m²)", "e.g. 25"], ["glu", "Glucose (mmol/L)", "e.g. 4.5"]],
        [["met", "On metformin / overdose"], ["shock", "Shock"], ["gcs", "Decreased consciousness"], ["liver", "Liver failure"], ["fail", "Failure of standard therapy"], ["ket", "Ketones ≥ 3 / on SGLT2 inhibitor"]],
        (v, g) => {
          const ph = v("ph"), la = v("lac"), e = v("egfr"), gl = v("glu"), L = [];
          if ((!isNaN(ph) && (ph < 6.3 || ph > 7.8)) || (!isNaN(la) && (la < 0 || la > 40)) || (!isNaN(e) && (e < 1 || e > 150)) || (!isNaN(gl) && (gl < 0.5 || gl > 60))) return null;
          if (g("met") && !isNaN(ph) && !isNaN(la) && ph < 7.35 && la > 5) L.push("<b>Meets MALA definition (pH &lt; 7.35, lactate &gt; 5 on metformin).</b>");
          else if (!isNaN(ph) && !isNaN(la)) L.push("MALA definition not met.");
          L.push("Stop metformin; resuscitate; treat precipitant (sepsis, AKI).");
          const renal = !isNaN(e) && e < 45;
          const crit = [];
          if (!isNaN(la) && la > (renal ? 15 : 20)) crit.push(`lactate &gt; ${renal ? 15 : 20}`);
          if (!isNaN(ph) && ph <= (renal ? 7.1 : 7.0)) crit.push(`pH ≤ ${renal ? "7.1" : "7.0"}`);
          if (g("shock")) crit.push("shock"); if (g("gcs")) crit.push("decreased consciousness"); if (g("fail")) crit.push("failed standard therapy"); if (g("liver") && renal) crit.push("liver failure");
          L.push(crit.length ? `<b>EXTRIP-style indication for haemodialysis (${crit.join(", ")}); CRRT if unstable; continue until lactate &lt; 3, pH &gt; 7.35.</b>` : "No extracorporeal criteria met — supportive care, repeat ABG/lactate 2-hourly.");
          if (!isNaN(gl) && gl < 4) L.push("Hypoglycaemia: IV dextrose.");
          if (g("ket")) L.push("Ketones high: treat DKA/euglycaemic DKA.");
          return L;
        });
    },

    cescalc(el, U) {
      build(el, U, "Cholesterol embolisation likelihood", [["days", "Days since vascular procedure/anticoagulation start", "e.g. 14"], ["cr0", "Baseline creatinine (µmol/L)", "e.g. 110"], ["cr1", "Current creatinine (µmol/L)", "e.g. 240"], ["eos", "Eosinophils (× 10⁹/L)", "e.g. 0.8"]],
        [["livedo", "Livedo reticularis"], ["blue", "Blue/purple toes with palpable pulses"], ["holl", "Hollenhorst plaques on fundoscopy"], ["athero", "Known diffuse atherosclerosis/AAA"], ["anticoag", "On anticoagulant/thrombolysis"], ["biopsy", "Biopsy shows cholesterol clefts"]],
        (v, g) => {
          const d = v("days"), c0 = v("cr0"), c1 = v("cr1"), e = v("eos"), L = [];
          if ((!isNaN(d) && (d < 0 || d > 365)) || (!isNaN(c0) && (c0 < 20 || c0 > 2000)) || (!isNaN(c1) && (c1 < 20 || c1 > 2000)) || (!isNaN(e) && (e < 0 || e > 30))) return null;
          if (g("biopsy")) { L.push("<b>Biopsy-confirmed CES.</b>"); }
          let s = 0;
          if (g("livedo") || g("blue")) s += 2; if (g("holl")) s += 2; if (!isNaN(e) && e > 0.5) s++; if (g("athero")) s++;
          if (!isNaN(d) && d >= 3 && d <= 60) s++;
          let aki = "";
          if (!isNaN(c0) && !isNaN(c1) && c0 > 0) { const r = c1 / c0; aki = r >= 1.5 ? ` (creatinine ×${r.toFixed(1)})` : ""; if (r >= 1.5) s++; }
          if (!g("biopsy")) L.push(s >= 5 ? `<b>CES highly likely${aki}</b> — clinical diagnosis reasonable.` : s >= 3 ? `CES possible${aki} — fundoscopy, skin biopsy.` : "CES less likely — consider other causes.");
          if (!isNaN(d) && d < 3 && !isNaN(c1)) L.push("AKI within 72 h favours contrast-associated AKI.");
          L.push("Management: statin, aspirin, BP control, smoking cessation, supportive renal care.");
          if (g("anticoag")) L.push("Review anticoagulation — stop if not essential.");
          return L;
        });
    }
  });
})();
