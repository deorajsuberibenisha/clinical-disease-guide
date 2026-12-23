/* N-275 calculators: cmscalc, choanalcalc, bedcalc, cshcalc, pphcalc. Sources on each page (Qinghai CMS consensus 2005/Villafuerte 2016, choanal atresia reviews, DSM-5/NICE NG69, ESC syncope 2018, postprandial hypotension reviews). */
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
    cmscalc(el, U) {
      build(el, U, "Qinghai chronic mountain sickness score", [["hb", "Haemoglobin (g/dL)", "e.g. 22"], ["alt", "Altitude of residence (m)", "e.g. 3800"], ["s1", "Breathlessness/palpitations (0–3)", "e.g. 2"], ["s2", "Sleep disturbance (0–3)", "e.g. 1"], ["s3", "Cyanosis (0–3)", "e.g. 2"], ["s4", "Dilated veins (0–3)", "e.g. 1"], ["s5", "Paraesthesia (0–3)", "e.g. 1"], ["s6", "Headache (0–3)", "e.g. 2"], ["s7", "Tinnitus (0–3)", "e.g. 1"]], [["female", "Female"], ["smoke", "Smoker / indoor wood smoke"], ["lung", "COPD or chronic lung disease"], ["osa", "Snoring/sleep apnoea or obesity"], ["pv", "Splenomegaly, itching after bathing, thrombosis"], ["rhf", "Leg oedema, raised JVP"]], (v, g) => {
        const hb = v("hb"), alt = v("alt"), s = [1, 2, 3, 4, 5, 6, 7].map(i => v("s" + i)), L = [];
        if (!n(hb) || hb < 5 || hb > 30 || !n(alt) || alt < 0 || alt > 6000 || !s.every(x => n(x) && x >= 0 && x <= 3)) return null;
        const thr = g("female") ? 19 : 21, ee = hb >= thr, tot = s.reduce((a, b) => a + b, 0) + (ee ? 3 : 0);
        const sev = tot >= 15 ? "SEVERE" : tot >= 11 ? "MODERATE" : tot >= 6 ? "MILD" : "absent";
        L.push("Qinghai score " + tot + " (Hb " + hb + " g/dL " + (ee ? "≥" : "<") + " " + thr + " → " + (ee ? "excessive erythrocytosis, +3" : "no EE, 0") + ") → CMS " + sev + ".");
        if (alt < 2500) L.push("Residence below 2500 m: CMS unlikely — look for other causes of erythrocytosis.");
        if (g("pv")) L.push("Features of polycythaemia vera: JAK2 mutation test, haematology.");
        if (g("lung") || g("osa")) L.push("Secondary contributors: optimise COPD, sleep study/OHS assessment, weight loss.");
        if (g("smoke")) L.push("Stop smoking; improve ventilation/cookstove.");
        if (tot >= 6 && ee) L.push("Treatment options: acetazolamide 250 mg daily; isovolaemic venesection for symptomatic severe EE (avoid iron deficiency); time at lower altitude; relocation curative.");
        if (g("rhf") || tot >= 11) L.push("Echo for pulmonary hypertension/right heart failure; specialist review.");
        return L;
      });
    },
    choanalcalc(el, U) {
      build(el, U, "Choanal atresia helper", [["age", "Age (days; use 365×years for older)", "e.g. 1"], ["spo2", "SpO₂ at rest (%)", "e.g. 82"]], [["cyclic", "Cyanosis at rest improving when crying"], ["feed", "Choking/desaturation with feeds"], ["cath", "6 Fr catheter will not pass > 3 cm (side checked)"], ["both", "Blocked on both sides"], ["uni", "Long-standing one-sided nasal discharge/obstruction"], ["charge", "Coloboma, heart defect, ear anomalies or genital anomalies"]], (v, g) => {
        const a = v("age"), s = v("spo2"), L = [];
        if (!n(a) || a < 0 || a > 36500 || !n(s) || s < 30 || s > 100) return null;
        if (g("both") || (g("cyclic") && a <= 60)) {
          L.push("Suspected BILATERAL choanal atresia — airway emergency: oral airway (Guedel or McGovern nipple), prone, oxygen; intubate if fails" + (s < 90 ? " (SpO₂ " + s + "%)" : "") + ".");
          L.push("Nil by mouth — orogastric tube feeds; urgent ENT; CT nose (after suction/decongestion) for planning; early endoscopic repair.");
        } else if (g("uni") || (g("cath") && !g("both"))) L.push("Likely UNILATERAL atresia/stenosis: nasendoscopy + CT; elective endoscopic repair (often preschool).");
        else L.push("Features not typical — consider nasal congestion, piriform aperture stenosis, cardiac/respiratory causes of cyanosis.");
        if (g("feed") && !g("both")) L.push("Feeding desaturation: monitor feeds; assess airway.");
        if (g("charge")) L.push("CHARGE features: echo, ophthalmology, hearing test, renal ultrasound, CHD7 genetics.");
        return L;
      });
    },
    bedcalc(el, U) {
      build(el, U, "Binge eating disorder criteria", [["freq", "Binge episodes per week (average)", "e.g. 5"], ["mo", "Duration (months)", "e.g. 6"], ["bmi", "BMI (kg/m²)", "e.g. 33"]], [["loc", "Sense of loss of control during episodes"], ["f1", "Eats much more rapidly than normal"], ["f2", "Eats until uncomfortably full"], ["f3", "Eats large amounts when not hungry"], ["f4", "Eats alone because embarrassed"], ["f5", "Disgusted, depressed or guilty afterwards"], ["purge", "Vomiting, laxatives, fasting or excessive exercise to compensate"], ["suic", "Self-harm or suicidal thoughts"]], (v, g) => {
        const fr = v("freq"), m = v("mo"), b = v("bmi"), L = [];
        if (!n(fr) || fr < 0 || fr > 100 || !n(m) || m < 0 || m > 600 || !n(b) || b < 10 || b > 90) return null;
        if (g("suic")) L.push("Suicide/self-harm risk: assess today.");
        const feats = ["f1", "f2", "f3", "f4", "f5"].filter(g).length;
        if (g("purge")) L.push("Regular compensatory behaviours → bulimia nervosa pathway (not BED); check electrolytes.");
        else if (g("loc") && fr >= 1 && m >= 3 && feats >= 3) {
          const sev = fr >= 14 ? "EXTREME" : fr >= 8 ? "SEVERE" : fr >= 4 ? "MODERATE" : "MILD";
          L.push("Meets DSM-5 criteria for binge eating disorder — " + sev + " (" + fr + " binges/week; " + feats + "/5 features).");
          L.push("Start BED-focused guided self-help (CBT-based); if ineffective/unacceptable, group or individual CBT-ED; regular eating (3 meals + snacks), avoid strict dieting.");
          if (fr >= 4) L.push("Moderate–severe: consider specialist referral; lisdexamfetamine where licensed (not as sole treatment).");
        } else L.push("Does not meet full criteria (needs loss of control, ≥ 1/week for ≥ 3 months, ≥ 3 features) — monitor; address eating pattern and mood.");
        if (b >= 30) L.push("BMI " + b + ": check BP, HbA1c, lipids, LFTs; weight management after binge control; neutral non-stigmatising language.");
        return L;
      });
    },
    cshcalc(el, U) {
      build(el, U, "Carotid sinus massage interpretation", [["age", "Age (years)", "e.g. 80"], ["asys", "Longest pause/asystole during CSM (seconds)", "e.g. 4"], ["drop", "Systolic BP fall during CSM (mmHg)", "e.g. 30"]], [["repro", "Symptoms reproduced (syncope/near-syncope)"], ["unexpl", "Recurrent unexplained syncope or falls"], ["contra", "TIA/stroke < 3 months, carotid bruit without Doppler, recent MI or VT/VF history"], ["drugs", "On antihypertensives/vasodilators or rate-slowing drugs"], ["upright", "CSM also done upright/tilt"]], (v, g) => {
        const a = v("age"), as = v("asys"), dr = v("drop"), L = [];
        if (!n(a) || a < 18 || a > 110 || !n(as) || as < 0 || as > 60 || !n(dr) || dr < 0 || dr > 150) return null;
        if (g("contra")) { L.push("CONTRAINDICATION to CSM present — do not perform (Doppler first if bruit); interpret any existing result cautiously."); }
        const ci = as >= 3, vd = dr >= 50;
        const type = ci && vd ? "MIXED" : ci ? "CARDIOINHIBITORY" : vd ? "VASODEPRESSOR" : "";
        if (!type) L.push("Normal response (pause " + as + " s, SBP fall " + dr + " mmHg)." + (g("upright") ? "" : " Repeat upright — vasodepressor responses can be missed supine."));
        else L.push(type + " carotid sinus " + (g("repro") ? "SYNDROME (symptoms reproduced)." : "hypersensitivity (asymptomatic — may be incidental)."));
        if (ci && g("repro") && g("unexpl")) L.push("Recurrent unpredictable syncope with cardioinhibitory CSS: dual-chamber pacemaker (ESC 2018, class IIa).");
        if (vd || (type === "MIXED")) L.push("Vasodepressor component: pacing less effective — reduce hypotensive drugs, fluids; midodrine/fludrocortisone limited evidence.");
        if (g("drugs")) L.push("Review/stop vasodilators, antihypertensives and rate-slowing drugs where possible.");
        if (a >= 65) L.push("Multifactorial falls assessment; avoid tight collars, care with neck movements.");
        return L;
      });
    },
    pphcalc(el, U) {
      build(el, U, "Postprandial BP assessment", [["pre", "Systolic BP before meal (mmHg)", "e.g. 135"], ["post", "Lowest systolic BP within 2 h after meal (mmHg)", "e.g. 108"], ["mins", "Time of lowest BP after meal start (minutes)", "e.g. 45"]], [["sym", "Dizziness, falls or syncope after meals"], ["oh", "Also orthostatic hypotension"], ["pd", "Parkinson's/MSA/diabetic autonomic neuropathy"], ["meds", "Antihypertensives taken with meals"], ["glu", "Symptoms 2–3 h after meal with sweating (possible late dumping)"]], (v, g) => {
        const p = v("pre"), q = v("post"), t = v("mins"), L = [];
        if (!n(p) || p < 60 || p > 260 || !n(q) || q < 40 || q > 260 || !n(t) || t < 0 || t > 240) return null;
        const fall = p - q, pph = fall >= 20 || (p >= 100 && q < 90);
        L.push("Fall " + fall + " mmHg at " + t + " min → " + (pph ? "POSTPRANDIAL HYPOTENSION" + (g("sym") ? " (symptomatic)." : ".") : "criteria not met (< 20 mmHg)."));
        if (t > 120) L.push("Nadir beyond 2 h: outside definition — consider other causes.");
        if (pph) {
          L.push("Advise: smaller frequent meals, fewer refined carbohydrates, 350–500 mL water before meals, sit/lie 30–60 min after eating, avoid alcohol with meals.");
          if (g("meds")) L.push("Move antihypertensives away from mealtimes; review diuretics/nitrates.");
          if (g("sym")) L.push("Refractory: acarbose with meals (best evidence), caffeine with meals, octreotide (specialist).");
        }
        if (g("oh") || g("pd")) L.push("Autonomic failure: combined management of orthostatic and postprandial hypotension; check supine hypertension.");
        if (g("glu")) L.push("Late symptoms with sweating: check glucose (late dumping/reactive hypoglycaemia).");
        return L;
      });
    }
  });
})();
