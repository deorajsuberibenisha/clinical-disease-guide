/* N-280 calculators: pphtncalc, ppsychcalc, ppanaemiacalc, purcalc, pnanxcalc. Sources on each page (NICE NG133, RCPsych/reviews, BSH 2020, postpartum bladder care guidance, NICE CG192). */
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
    pphtncalc(el, U) {
      build(el, U, "Postpartum BP helper", [["sbp", "Systolic BP (mmHg)", "e.g. 152"], ["dbp", "Diastolic BP (mmHg)", "e.g. 98"], ["day", "Days since birth", "e.g. 4"]], [["sym", "Severe headache, visual disturbance, epigastric pain, breathlessness or seizure"], ["onmeds", "Already on antihypertensive"], ["mdopa", "On methyldopa"], ["black", "Black African or Caribbean family origin"], ["bf", "Breastfeeding"]], (v, g) => {
        const s = v("sbp"), d = v("dbp"), day = v("day"), L = [];
        if (!n(s) || s < 60 || s > 260 || !n(d) || d < 30 || d > 160 || !n(day) || day < 0 || day > 365) return null;
        if (g("mdopa")) L.push("Methyldopa: stop within 2 days of birth and switch (depression risk).");
        if (s >= 160 || d >= 110 || g("sym")) {
          L.push("SEVERE / SYMPTOMATIC: urgent treatment (oral nifedipine, IV labetalol or hydralazine); PET bloods (FBC, creatinine, LFT) and urine PCR; consider magnesium sulfate for severe pre-eclampsia/eclampsia; exclude stroke/CVT if neuro signs.");
          if (day > 42) L.push("Beyond 6 weeks: consider secondary hypertension/other causes.");
          return L;
        }
        if (s >= 140 || d >= 90) {
          L.push("BP " + s + "/" + d + " (≥ 140/90): " + (g("onmeds") ? "uptitrate/add second agent (nifedipine or amlodipine + enalapril)." : (g("black") ? "start nifedipine or amlodipine (preferred first in Black women)." : "start enalapril (monitor creatinine and potassium).")) + " Target < 140/90.");
          if (g("bf")) L.push("Breastfeeding: avoid diuretics and ARBs where possible; enalapril/nifedipine/amlodipine acceptable.");
        } else if (g("onmeds") && (s < 130 || d < 80)) L.push("BP " + s + "/" + d + " below ~130/80 on treatment: step down antihypertensives.");
        else L.push("BP " + s + "/" + d + ": at target — continue monitoring.");
        if (day <= 7) L.push("BP often peaks days 3–6: check daily (≥ 4×/day inpatient if pre-eclampsia); review days 3–5 after discharge.");
        L.push(day >= 42 ? "6–8 week review: if still hypertensive refer/assess for chronic hypertension; annual BP thereafter (lifelong CV risk)." : "Review at 2 weeks if on treatment and at 6–8 weeks.");
        return L;
      });
    },
    ppsychcalc(el, U) {
      build(el, U, "Postpartum psychosis screen", [["day", "Days since birth", "e.g. 6"], ["temp", "Temperature (°C)", "e.g. 37.0"]], [["conf", "Confusion/perplexity or rapidly fluctuating state"], ["psych", "Delusions or hallucinations"], ["mania", "Elated/irritable mood, little sleep, racing thoughts"], ["dep", "Severe depression, hopelessness"], ["harm", "Thoughts/plans to harm self or baby"], ["bip", "History of bipolar disorder or previous postpartum psychosis"], ["intr", "Unwanted intrusive harm thoughts that she finds horrifying (insight)"], ["neuro", "Headache, seizures or focal neurology"]], (v, g) => {
        const day = v("day"), t = v("temp"), L = [];
        if (!n(day) || day < 0 || day > 730 || !n(t) || t < 33 || t > 43) return null;
        const core = g("conf") || g("psych") || g("mania");
        if (t >= 38 || g("neuro")) L.push("ORGANIC CAUSE first: " + (t >= 38 ? "fever — sepsis screen; " : "") + (g("neuro") ? "neurology — exclude eclampsia, CVT, encephalitis (BP, imaging); " : "") + "bloods: FBC, CRP, U&E, Ca, glucose, TFT.");
        if (g("harm")) L.push("RISK TO SELF/BABY: do not leave alone; emergency psychiatric assessment now; baby supervised.");
        if (core) L.push("POSSIBLE POSTPARTUM PSYCHOSIS" + (day <= 28 ? " (peak-risk window)" : "") + ": same-day emergency psychiatric assessment; admission (ideally mother and baby unit); antipsychotic ± benzodiazepine; lithium/ECT per specialist.");
        else if (g("dep")) L.push("Severe depression: urgent perinatal mental health assessment (risk assessment).");
        if (g("intr") && !core) L.push("Intrusive ego-dystonic harm thoughts with insight suggest perinatal OCD, not psychosis — CBT/ERP, reassurance.");
        if (g("bip") && !core) L.push("High risk (bipolar/previous episode): daily contact first 2 weeks, protect sleep, perinatal plan, consider prophylaxis.");
        if (!L.length) L.push("No red-flag features ticked — routine postnatal mental health check (EPDS, GAD-2).");
        return L;
      });
    },
    ppanaemiacalc(el, U) {
      build(el, U, "Postpartum anaemia plan", [["hb", "Haemoglobin (g/L)", "e.g. 85"], ["wt", "Weight (kg)", "e.g. 60"]], [["bleed", "Ongoing bleeding"], ["unstable", "Tachycardia > 120, hypotension, syncope or chest pain"], ["sympt", "Symptomatic (fatigue, breathlessness)"], ["intol", "Oral iron not tolerated or ineffective"], ["thal", "Known thalassaemia trait"]], (v, g) => {
        const hb = v("hb"), w = v("wt"), L = [];
        if (!n(hb) || hb < 20 || hb > 200 || !n(w) || w < 30 || w > 200) return null;
        if (g("bleed") || g("unstable")) { L.push("BLEEDING/INSTABILITY: treat cause (uterotonics, tranexamic acid, theatre), transfuse red cells 1 unit at a time and reassess" + (hb < 70 ? " (Hb " + hb + ")." : ".")); return L; }
        if (hb >= 100) { L.push("Hb " + hb + " g/L: not anaemic — continue iron–folic acid if antenatal deficiency."); return L; }
        if (g("thal")) L.push("Thalassaemia trait: check ferritin before iron.");
        if (hb < 70 && g("sympt")) L.push("Hb " + hb + " with symptoms: consider transfusion (1 unit, reassess) vs IV iron if stable — shared decision.");
        else if (hb < 90 && g("sympt") || g("intol")) L.push("IV iron (e.g. iron sucrose or ferric carboxymaltose/derisomaltose per local dosing; " + w + " kg) — faster correction; observe for hypersensitivity.");
        else L.push("Oral iron 40–80 mg elemental once daily or alternate days for ≥ 3 months.");
        L.push("Recheck Hb in 2–4 weeks (expect +10–20 g/L); ferritin at 3 months.");
        return L;
      });
    },
    purcalc(el, U) {
      build(el, U, "Postpartum voiding tool", [["hrs", "Hours since birth / catheter removal without voiding", "e.g. 6"], ["vol", "Volume of first void (mL; 0 if none)", "e.g. 0"], ["pvr", "Post-void residual or catheter volume (mL; 0 if not measured)", "e.g. 0"]], [["epi", "Epidural/spinal"], ["instr", "Instrumental delivery or prolonged labour"], ["peri", "Severe perineal pain/swelling"], ["sym", "Suprapubic fullness or uterus displaced"]], (v, g) => {
        const h = v("hrs"), vol = v("vol"), p = v("pvr"), L = [];
        if (!n(h) || h < 0 || h > 240 || !n(vol) || vol < 0 || vol > 3000 || !n(p) || p < 0 || p > 4000) return null;
        if (p > 0) {
          if (p > 500) L.push("Residual " + p + " mL (> 500): indwelling catheter 24–48 h" + (p > 1000 ? " (longer per protocol for > 1 L)" : "") + ", then trial without catheter; check urine for infection.");
          else if (p > 150) L.push("Residual " + p + " mL (150–500): encourage voiding, repeat measurement after next void; catheter if rising.");
          else L.push("Residual " + p + " mL: normal.");
        } else if (h >= 6 || (vol > 0 && vol < 150) || g("sym")) L.push("Retention suspected (" + (h >= 6 ? "no void by 6 h" : g("sym") ? "symptoms" : "small void") + "): bladder scan or in-out catheter to measure residual now.");
        else L.push("Continue monitoring: record time and volume of first void; aim within 6 hours.");
        if (g("epi") || g("instr")) L.push("Risk factors present: closer monitoring.");
        if (g("peri")) L.push("Severe perineal pain/swelling: examine for haematoma; analgesia.");
        L.push("Persistent retention after failed trials: teach intermittent self-catheterisation; urogynaecology referral.");
        return L;
      });
    },
    pnanxcalc(el, U) {
      build(el, U, "Perinatal anxiety screen", [["gad", "GAD-7 score (0–21)", "e.g. 11"]], [["preg", "Currently pregnant"], ["tok", "Severe fear of childbirth"], ["intr", "Intrusive harm thoughts with avoidance/checking (insight)"], ["trauma", "Flashbacks/nightmares after previous birth"], ["panic", "Panic attacks"], ["dep", "Low mood/anhedonia"], ["si", "Suicidal thoughts"]], (v, g) => {
        const s = v("gad"), L = [];
        if (!n(s) || s < 0 || s > 21) return null;
        if (g("si")) L.push("SUICIDAL THOUGHTS: same-day risk assessment and perinatal mental health referral.");
        L.push("GAD-7 " + s + ": " + (s >= 15 ? "severe" : s >= 10 ? "moderate" : s >= 5 ? "mild" : "minimal") + " anxiety.");
        if (s >= 15) L.push("Severe: perinatal mental health team; CBT plus consider SSRI (sertraline often preferred).");
        else if (s >= 10) L.push("Moderate: fast-track high-intensity CBT; consider SSRI if persistent or preferred.");
        else if (s >= 5) L.push("Mild: guided self-help/psychoeducation; review.");
        if (g("intr")) L.push("Perinatal OCD pattern: reassure thoughts ≠ intent; CBT with exposure and response prevention.");
        if (g("trauma")) L.push("Possible birth-related PTSD: trauma-focused CBT or EMDR (debrief alone is not treatment).");
        if (g("tok") && g("preg")) L.push("Tokophobia: specialist midwife/obstetric + mental health support; birth plan discussion; offer planned caesarean if vaginal birth still unacceptable.");
        if (g("panic")) L.push("Panic: CBT; exclude thyroid disease/anaemia.");
        if (g("dep")) L.push("Comorbid depression: EPDS/PHQ-9 and treat.");
        L.push("Avoid routine benzodiazepines.");
        return L;
      });
    }
  });
})();
