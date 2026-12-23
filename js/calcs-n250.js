/* N-250 calculators: athecgcalc, groinpaincalc, eibcalc, redscalc, aascalc. Sources on each page (International athlete ECG criteria 2017/IC25, Doha 2015, GINA/ATS EIB, IOC REDs 2023, Endocrine Society AAS). */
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
    athecgcalc(el, U) {
      build(el, U, "Athlete ECG (international criteria)", [["age", "Age (years)", "e.g. 22"], ["hr", "Heart rate (bpm)", "e.g. 44"], ["qtc", "QTc (ms)", "e.g. 430"]], [["male", "Male"], ["black", "Black athlete"], ["twi", "T-wave inversion ≥ 1 mm in ≥ 2 contiguous leads (not aVR/III/V1)"], ["twilat", "…in lateral/inferolateral leads"], ["twiv13", "TWI limited to V1–V3"], ["std", "ST depression"], ["q", "Pathological Q waves"], ["lbbb", "Complete LBBB / QRS ≥ 140 ms"], ["wpw", "Ventricular pre-excitation"], ["brug", "Brugada type 1"], ["epsilon", "Epsilon wave"], ["pvc", "≥ 2 PVCs / ventricular arrhythmia"], ["bord", "Number of borderline findings ≥ 2 (axis deviation, atrial enlargement, complete RBBB)"], ["sympt", "Exertional syncope/chest pain or FH of SCD < 50"]], (v, g) => {
        const a = v("age"), hr = v("hr"), q = v("qtc"), L = [];
        if (!n(a) || a < 10 || a > 90 || !n(hr) || hr < 15 || hr > 220 || !n(q) || q < 250 || q > 700) return null;
        const ab = [];
        if (g("twi") && !(g("twiv13") && (a < 16 || g("black")))) ab.push(g("twilat") ? "lateral TWI (HCM until proven otherwise)" : "TWI");
        if (g("std")) ab.push("ST depression"); if (g("q")) ab.push("pathological Q"); if (g("lbbb")) ab.push("LBBB"); if (g("wpw")) ab.push("pre-excitation"); if (g("brug")) ab.push("Brugada type 1"); if (g("epsilon")) ab.push("epsilon wave"); if (g("pvc")) ab.push("PVCs/arrhythmia");
        if (hr < 30) ab.push("profound bradycardia < 30");
        const qlim = g("male") ? 470 : 480;
        if (q >= qlim) ab.push("long QT (≥ " + qlim + ")"); if (q <= 320) ab.push("short QT");
        if (g("bord")) ab.push("≥ 2 borderline findings");
        if (g("twi") && g("twiv13") && (a < 16 || g("black"))) L.push("TWI V1–V3 " + (a < 16 ? "under 16 (juvenile pattern)" : "in Black athlete with preceding J-point/ST elevation") + ": normal variant.");
        if (hr >= 30 && hr < 60) L.push("Sinus bradycardia " + hr + ": normal training adaptation.");
        if (ab.length) L.push("ABNORMAL: " + ab.join(", ") + " — echo, then CMR/Holter/exercise test as indicated; sports cardiology.");
        else L.push("No abnormal findings: normal athlete ECG — participation per clinical assessment.");
        if (g("sympt")) L.push("Symptoms/family history: stop sport until fully evaluated, regardless of ECG.");
        L.push("Criteria updated by IC25 (2025 summit) — check current document.");
        return L;
      });
    },
    groinpaincalc(el, U) {
      build(el, U, "Athletic groin pain", [["age", "Age (years)", "e.g. 24"], ["wk", "Duration (weeks)", "e.g. 6"]], [["add", "Adductor origin tender / painful squeeze test"], ["ilio", "Pain on resisted hip flexion"], ["ing", "Inguinal canal pain, worse with sit-up/cough, no lump"], ["pub", "Pubic symphysis tender"], ["fadir", "FADIR positive / clicking / catching"], ["lump", "Palpable groin lump"], ["wb", "Pain on weight-bearing / hopping / night pain"], ["redS", "Amenorrhoea, low weight or high mileage"], ["acute", "Sudden pain while kicking/sprinting (adolescent)"], ["fever", "Fever, unable to bear weight"]], (v, g) => {
        const a = v("age"), w = v("wk"), L = [];
        if (!n(a) || a < 8 || a > 90 || !n(w) || w < 0 || w > 520) return null;
        if (g("fever")) L.push("Fever/unable to weight-bear: exclude septic arthritis/osteomyelitis — urgent bloods, imaging.");
        if (g("wb") || g("redS")) L.push("Possible FEMORAL NECK/PUBIC STRESS FRACTURE: stop running, MRI urgently" + (g("redS") ? "; assess for REDs." : "."));
        if (g("acute") && a < 20) L.push("Adolescent acute pain: X-ray for apophyseal avulsion (ASIS/AIIS); consider SCFE if limping.");
        if (g("lump")) L.push("Palpable lump: inguinal/femoral hernia — surgical assessment.");
        const ent = [];
        if (g("add")) ent.push("adductor-related"); if (g("ilio")) ent.push("iliopsoas-related"); if (g("ing")) ent.push("inguinal-related"); if (g("pub")) ent.push("pubic-related"); if (g("fadir")) ent.push("hip-related (FAI/labral)");
        if (ent.length) L.push("Doha entity: " + ent.join(", ") + ".");
        L.push("Rehabilitation: adductor (Copenhagen) and core/hip strengthening, load management, graded return over 6–12 weeks.");
        if (w >= 12 && (g("ing") || g("fadir"))) L.push("≥ 3 months failed rehab: consider surgical opinion (" + (g("fadir") ? "hip arthroscopy" : "laparoscopic inguinal repair/release") + ") with imaging (MRI).");
        return L;
      });
    },
    eibcalc(el, U) {
      build(el, U, "Exercise-induced bronchoconstriction", [["pre", "Pre-exercise FEV₁ (L)", "e.g. 3.6"], ["post", "Lowest post-exercise FEV₁ (L)", "e.g. 3.1"]], [["asthma", "Known asthma"], ["stridor", "Inspiratory noise/throat tightness at peak, quick resolution"], ["nosaba", "No response to salbutamol"], ["daily", "Symptoms most days / night symptoms"], ["cold", "Cold-air or pool training"], ["elite", "Competitive athlete (WADA)"]], (v, g) => {
        const p = v("pre"), q = v("post"), L = [];
        if (!n(p) || p < 0.3 || p > 8 || !n(q) || q < 0.2 || q > 8) return null;
        const f = (p - q) / p * 100;
        L.push("FEV₁ fall " + f.toFixed(0) + "%: " + (f >= 10 ? "EIB confirmed" + (f >= 50 ? " (severe)" : f >= 25 ? " (moderate)" : " (mild)") + "." : "not diagnostic of EIB (< 10%)."));
        if (g("stridor") || (g("nosaba") && f < 10)) L.push("Inducible laryngeal obstruction likely: continuous laryngoscopy during exercise; speech and language therapy/breathing retraining.");
        if (f >= 10) {
          if (g("asthma") || g("daily")) L.push("Asthma with EIB: ICS-formoterol as needed and before exercise; add regular ICS-containing controller if symptoms frequent (GINA).");
          else L.push("EIB without asthma: pre-exercise salbutamol (15 min before) or ICS-formoterol; montelukast option; avoid regular SABA monotherapy.");
          L.push("Interval warm-up, mask/scarf in cold air, treat rhinitis" + (g("cold") ? "; minimise cold-air/chlorine exposure where possible." : "."));
          if (g("elite")) L.push("WADA: inhaled salbutamol (within limits), formoterol, salmeterol and ICS permitted — check current list.");
        } else if (!g("stridor")) L.push("Consider deconditioning, cardiac disease, anaemia, or repeat test (EVH/mannitol).");
        return L;
      });
    },
    redscalc(el, U) {
      build(el, U, "REDs risk", [["age", "Age (years)", "e.g. 19"], ["bmi", "BMI (kg/m²)", "e.g. 18.2"], ["hr", "Resting HR (bpm)", "e.g. 46"], ["amen", "Months without periods (women; 0 if regular/male)", "e.g. 7"], ["z", "DXA Z-score (optional)", "e.g. -1.3"]], [["female", "Female"], ["bsi", "Bone stress injury"], ["ed", "Disordered eating / eating disorder"], ["wtloss", "Recent weight loss"], ["libido", "Low libido / low testosterone (men)"], ["ill", "Recurrent illness, fatigue, performance decline"], ["coc", "On combined pill (bleeds may mask)"], ["ortho", "Orthostatic symptoms or electrolyte disturbance"]], (v, g) => {
        const a = v("age"), b = v("bmi"), hr = v("hr"), am = v("amen"), z = v("z"), L = [];
        if (!n(a) || a < 10 || a > 80 || !n(b) || b < 10 || b > 50 || !n(hr) || hr < 20 || hr > 200 || !n(am) || am < 0 || am > 240 || (n(z) && (z < -6 || z > 5))) return null;
        let s = 0; const f = [];
        if (g("female") && am >= 3) { s += 2; f.push("amenorrhoea " + am + " mo"); }
        if (g("bsi")) { s += 2; f.push("bone stress injury"); } if (g("ed")) { s += 2; f.push("disordered eating"); }
        if (b < 18.5) { s++; f.push("low BMI"); } if (g("wtloss")) { s++; f.push("weight loss"); } if (g("libido") && !g("female")) { s++; f.push("low testosterone symptoms"); } if (g("ill")) { s++; f.push("illness/performance"); }
        if (n(z) && z < -1) { s++; f.push("Z-score " + z); }
        const red = hr < 40 || g("ortho") || b < 16;
        L.push(red ? "RED (high risk): " + (hr < 40 ? "HR " + hr + " " : "") + (g("ortho") ? "orthostasis/electrolytes " : "") + (b < 16 ? "BMI " + b : "") + " — medical assessment, consider admission; no training." : s >= 4 ? "YELLOW-RED (moderate–high risk): " + f.join(", ") + " — MDT (sports physician, dietitian, psychologist), modify training." : s >= 2 ? "YELLOW (some risk): " + f.join(", ") + " — dietitian review, monitor." : "GREEN (low risk) on these features.");
        if (s >= 2 || red) L.push("Tests: hCG, LH/FSH, oestradiol/testosterone, prolactin, TFT (low T3), FBC, ferritin, vit D, electrolytes; ECG if bradycardic; DXA if amenorrhoea ≥ 6 months or BSI.");
        if (g("coc")) L.push("Combined pill withdrawal bleeds mask menstrual status and do not protect bone.");
        if (s >= 2) L.push("Treatment: increase energy intake/reduce load, calcium + vitamin D; menses may take 6–12 months to return.");
        return L;
      });
    },
    aascalc(el, U) {
      build(el, U, "Anabolic steroid harm screen", [["sbp", "Systolic BP (mmHg)", "e.g. 148"], ["hct", "Haematocrit (L/L)", "e.g. 0.55"], ["hdl", "HDL (mmol/L, optional)", "e.g. 0.5"], ["alt", "ALT × ULN (optional)", "e.g. 2"], ["age", "Age (years)", "e.g. 32"]], [["cur", "Currently using"], ["oral", "Oral 17α-alkylated agents"], ["inj", "Injecting / shared equipment"], ["female", "Female"], ["gyn", "Gynaecomastia"], ["mood", "Low mood/suicidal thoughts (esp. after stopping)"], ["fert", "Trying to conceive"], ["chest", "Chest pain, palpitations or breathlessness"]], (v, g) => {
        const s = v("sbp"), h = v("hct"), hd = v("hdl"), al = v("alt"), a = v("age"), L = [];
        if (!n(s) || s < 70 || s > 260 || !n(h) || h < 0.2 || h > 0.8 || !n(a) || a < 12 || a > 90 || (n(hd) && (hd < 0.05 || hd > 4)) || (n(al) && (al < 0.1 || al > 100))) return null;
        if (g("mood")) L.push("Depression/suicidality: urgent mental-health assessment (risk peaks after stopping).");
        if (g("chest")) L.push("Cardiac symptoms: ECG, troponin if acute, echo — AAS cardiomyopathy/MI.");
        if (h > 0.54) L.push("Haematocrit " + h + " > 0.54: stop AAS; venesect if symptomatic or very high (thrombosis risk).");
        if (s >= 140) L.push("BP " + s + ": hypertension — treat and recheck after stopping.");
        if (n(hd) && hd < 0.8) L.push("HDL " + hd + ": AAS dyslipidaemia — high CV risk.");
        if (n(al) && al > 1) L.push("ALT " + al + " × ULN" + (g("oral") ? " on oral agents — cholestasis/adenoma risk: ultrasound." : ": note CK/training can raise transaminases — check CK."));
        if (g("inj")) L.push("Injecting: HIV, HBV, HCV testing; HBV vaccination; needle exchange; examine injection sites.");
        if (g("gyn")) L.push("Gynaecomastia: oestradiol level; may need surgical opinion if persistent.");
        if (g("fert")) L.push("Fertility: stop AAS; semen analysis; recovery may take months — fertility/endocrine referral.");
        if (g("female")) L.push("Virilisation risk (voice, clitoromegaly) — may be irreversible: stop now.");
        if (a >= 40) L.push("Age ≥ 40: PSA.");
        L.push(g("cur") ? "Advise stopping with support; plan for post-cycle hypogonadism symptoms (mood, libido) — endocrine input if persistent." : "Post-cessation: monitor LH/FSH/testosterone and mood every 3–6 months.");
        return L;
      });
    }
  });
})();
