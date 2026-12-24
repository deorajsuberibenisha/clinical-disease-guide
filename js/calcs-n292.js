/* N-292 calculators: sadcalc, sepanxcalc, arfidcalc, soundtolcalc, lhcalc. Sources on each page (schizoaffective reviews, AACAP recalled, CBT-AR/DSM-5, BSA recalled, DTS/FITTER). */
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
    sadcalc(el, U) {
      build(el, U, "Schizoaffective diagnosis and treatment tool", [["total", "Total illness duration (months)", "e.g. 24"], ["mood", "Months with major mood episode", "e.g. 15"], ["psyonly", "Weeks of psychosis WITHOUT mood symptoms", "e.g. 4"]], [["mania", "Manic episodes (bipolar type)"], ["dep", "Depressive episodes"], ["subst", "Substance use could explain"], ["resist", "Failed ≥ 2 antipsychotics"], ["suic", "Suicidal ideation/attempts"], ["adher", "Poor adherence"], ["female", "Woman of childbearing potential"]], (v, g) => {
        const t = v("total"), m = v("mood"), p = v("psyonly"), L = [];
        if (!n(t) || t <= 0 || t > 720 || !n(m) || m < 0 || m > t || !n(p) || p < 0 || p > 3000) return null;
        const pct = Math.round(m / t * 100);
        if (g("subst")) L.push("Exclude substance-induced psychosis first.");
        if (p >= 2 && pct > 50) L.push("Criteria pattern met: psychosis " + p + " wk without mood + mood " + pct + "% of illness → schizoaffective disorder (" + (g("mania") ? "bipolar" : "depressive") + " type).");
        else if (p < 2) L.push("Psychosis only during mood episodes → mood disorder with psychotic features more likely.");
        else L.push("Mood " + pct + "% of illness (≤ 50%) → schizophrenia more likely.");
        L.push("Antipsychotic (paliperidone licensed; risperidone/olanzapine alternatives)" + (g("adher") ? "; long-acting injectable." : "."));
        if (g("mania")) L.push(g("female") ? "Mood stabiliser: lithium preferred; AVOID valproate." : "Add mood stabiliser (lithium or valproate).");
        else if (g("dep")) L.push("Add antidepressant (e.g. fluoxetine) with antipsychotic.");
        if (g("resist") || g("suic")) L.push("Clozapine indicated (treatment resistance/suicidality); FBC monitoring.");
        if (g("suic")) L.push("Suicide risk plan; crisis contacts.");
        L.push("Metabolic monitoring (weight, glucose, lipids), ECG; CBTp and family intervention.");
        return L;
      });
    },
    sepanxcalc(el, U) {
      build(el, U, "Separation anxiety severity tool", [["age", "Age (years)", "e.g. 8"], ["wks", "Duration (weeks)", "e.g. 6"], ["miss", "School days missed in last month", "e.g. 5"]], [["distress", "Excessive distress at separation"], ["worryharm", "Worry harm will befall carer"], ["refuse", "Refuses school/going out"], ["alone", "Refuses to sleep alone"], ["nightm", "Nightmares about separation"], ["somatic", "Stomach aches/headaches before separation"], ["parent", "Parent highly anxious"], ["cbtfail", "No response to adequate CBT"]], (v, g) => {
        const a = v("age"), w = v("wks"), mi = v("miss"), L = [];
        if (!n(a) || a < 0 || a > 100 || !n(w) || w < 0 || w > 1000 || !n(mi) || mi < 0 || mi > 31) return null;
        const sx = ["distress", "worryharm", "refuse", "alone", "nightm", "somatic"].filter(k => g(k)).length;
        const need = a >= 18 ? 26 : 4;
        L.push("Symptoms " + sx + "/6 (DSM-5 needs ≥ 3); duration " + w + " wk (needs ≥ " + need + ").");
        if (a < 2) { L.push("Separation anxiety is normal at this age (peaks 8–18 months)."); return L; }
        if (sx >= 3 && w >= need) {
          L.push("Separation anxiety disorder likely.");
          L.push((mi >= 5 ? "Significant absence (" + mi + " days): URGENT graded school return plan with school." : "Maintain attendance; school plan.") + " CBT with graded exposure" + (a < 8 ? " (parent-led)." : "."));
          if (g("parent")) L.push("Support/treat parental anxiety.");
          if (g("cbtfail") || mi >= 10) L.push("Consider SSRI (fluoxetine or sertraline), monitor suicidality.");
        } else L.push("Sub-threshold: psychoeducation, consistent brief goodbyes, review in 4 weeks.");
        return L;
      });
    },
    arfidcalc(el, U) {
      build(el, U, "ARFID assessment tool", [["age", "Age (years)", "e.g. 10"], ["wt", "Weight (kg)", "e.g. 24"], ["ht", "Height (cm)", "e.g. 138"], ["foods", "Number of accepted foods", "e.g. 12"], ["hr", "Heart rate (/min)", "e.g. 70"]], [["body", "Body image/weight concerns"], ["sens", "Sensory sensitivity"], ["interest", "Lack of interest in eating"], ["fear", "Fear of choking/vomiting"], ["supp", "Dependent on supplements/tube"], ["loss", "Weight loss/falling centiles"], ["gums", "Bleeding gums/bruising/bone pain"]], (v, g) => {
        const a = v("age"), w = v("wt"), h = v("ht"), f = v("foods"), hr = v("hr"), L = [];
        if (!n(a) || a < 1 || a > 100 || !n(w) || w < 3 || w > 250 || !n(h) || h < 50 || h > 230 || !n(f) || f < 0 || f > 500 || !n(hr) || hr < 20 || hr > 220) return null;
        const bmi = Math.round(w / Math.pow(h / 100, 2) * 10) / 10;
        L.push("BMI " + bmi + (a < 18 ? " (plot on age/sex centile chart)." : bmi < 17.5 ? " — underweight." : "."));
        if (g("body")) { L.push("Body image concerns → assess for anorexia/bulimia, not ARFID."); return L; }
        const types = [g("sens") ? "sensory sensitivity" : "", g("interest") ? "lack of interest" : "", g("fear") ? "fear of aversive consequences" : ""].filter(Boolean);
        if (types.length && (g("loss") || g("supp") || f < 20)) L.push("ARFID likely (" + types.join(" + ") + "); " + f + " accepted foods.");
        if (f < 20) L.push("Fewer than 20 foods: dietitian review; screen iron, B12, vitamin D, zinc, vitamin C.");
        if (g("gums")) L.push("Possible scurvy: vitamin C level, start supplementation.");
        if (hr < 50 || (a >= 18 && bmi < 15)) L.push("Medical instability (HR " + hr + (a >= 18 && bmi < 15 ? ", BMI " + bmi : "") + "): admit; ECG, electrolytes; refeeding precautions.");
        L.push("Treatment: MDT; CBT-AR (age ≥ 10) or family-based exposure; SLT/OT for sensory/oral-motor.");
        return L;
      });
    },
    soundtolcalc(el, U) {
      build(el, U, "Sound tolerance tool", [["age", "Age (years)", "e.g. 25"], ["hrs", "Hours per day wearing ear protection", "e.g. 4"]], [["loud", "Everyday sounds feel too loud/painful"], ["trigger", "Specific sounds (chewing, breathing) trigger anger/disgust"], ["fearsnd", "Fear/avoidance of sounds"], ["tinn", "Tinnitus"], ["unilat", "Unilateral, sudden or with hearing loss/vertigo"], ["facial", "Facial weakness"], ["autism", "Autism/sensory processing difference"], ["anx", "Anxiety/depression"]], (v, g) => {
        const a = v("age"), h = v("hrs"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(h) || h < 0 || h > 24) return null;
        const types = [g("loud") ? "hyperacusis" : "", g("trigger") ? "misophonia" : "", g("fearsnd") ? "phonophobia" : ""].filter(Boolean);
        L.push(types.length ? "Pattern: " + types.join(" + ") + "." : "Tick features to classify.");
        if (g("unilat") || g("facial")) L.push("Red flags: ENT referral; audiogram" + (g("facial") ? "; facial palsy (stapedius) — assess." : "; exclude sudden SNHL/Ménière's."));
        if (h >= 2) L.push("Ear protection " + h + " h/day: reduce gradually — over-protection increases sensitivity; use only in genuinely loud settings.");
        if (g("loud")) L.push("Hyperacusis: audiometry + ULLs; sound therapy (sound generators/enriched sound); CBT.");
        if (g("trigger")) L.push("Misophonia: CBT, coping strategies, background masking, school/work adjustments.");
        if (g("tinn")) L.push("Tinnitus: combined tinnitus/hyperacusis management.");
        if (g("autism")) L.push("Autism: sensory plan; ear defenders situational only.");
        if (g("anx")) L.push("Treat comorbid anxiety/depression.");
        return L;
      });
    },
    lhcalc(el, U) {
      build(el, U, "Lipohypertrophy dose adjustment tool", [["dose", "Total daily insulin dose (units)", "e.g. 60"], ["inj", "Injections per day", "e.g. 4"], ["reuse", "Uses per needle", "e.g. 5"], ["len", "Needle length (mm)", "e.g. 8"]], [["lh", "Lipohypertrophy found on palpation"], ["rot", "No systematic site rotation"], ["hypo", "Unexplained hypoglycaemia"], ["var", "Erratic glucose/rising doses"]], (v, g) => {
        const d = v("dose"), i = v("inj"), r = v("reuse"), l = v("len"), L = [];
        if (!n(d) || d < 1 || d > 500 || !n(i) || i < 1 || i > 10 || !n(r) || r < 1 || r > 100 || !n(l) || l < 4 || l > 13) return null;
        const risk = [r > 1, g("rot"), i >= 4, l > 6].filter(Boolean).length;
        L.push("LH risk factors: " + risk + "/4 (needle reuse, no rotation, ≥ 4 injections/day, needle > 6 mm).");
        if (g("lh")) {
          const lo = Math.round(d * 0.8), hi = Math.round(d * 0.9);
          L.push("Stop injecting into LH. When moving to healthy tissue reduce total dose 10–20%: ≈ " + lo + "–" + hi + " units/day; check glucose 4×/day (or CGM) for 1–2 weeks.");
        } else if (g("var") || g("hypo")) L.push("Palpate all sites lying and standing — LH often missed.");
        if (r > 1) L.push("Needle used " + r + "× — single use.");
        if (l > 4) L.push("Switch to 4 mm pen needle at 90°.");
        if (g("rot") || g("lh")) L.push("Rotation: quadrants per site, injections ≥ 1 cm apart, move weekly.");
        return L;
      });
    }
  });
})();
