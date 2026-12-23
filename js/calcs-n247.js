/* N-247 calculators: stresstestcalc, abpitoecalc, holtercalc, eegcalc, hivtestcalc. Sources on each page (ESC 2024 CCS, ESC 2024 PAD, ESC AF/syncope, NICE NG217, WHO HIV testing). */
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
    stresstestcalc(el, U) {
      build(el, U, "Stable chest pain — test selection", [["age", "Age (years)", "e.g. 58"], ["rf", "Number of risk factors (smoking, diabetes, hypertension, dyslipidaemia, family history)", "e.g. 2"]], [["male", "Male"], ["typ", "Typical angina (all 3: constricting, exertional, relieved by rest/GTN)"], ["atyp", "Atypical (2 of 3)"], ["dysp", "Exertional breathlessness as main symptom"], ["hirisk", "Angina at low effort / known high-risk features"], ["ecgab", "Resting ECG uninterpretable (LBBB, paced, WPW, LVH strain, digoxin)"], ["noimg", "CCTA/stress imaging not available"], ["contra", "ACS < 48 h, severe symptomatic AS, uncontrolled arrhythmia/HF"], ["ckd", "eGFR < 30 or contrast allergy"]], (v, g) => {
        const a = v("age"), rf = v("rf"), L = [];
        if (!n(a) || a < 18 || a > 100 || !n(rf) || rf < 0 || rf > 5) return null;
        if (g("contra")) { L.push("CONTRAINDICATION to stress testing: manage acutely (ACS pathway / treat AS, arrhythmia or HF first)."); return L; }
        let s = (a - 30) / 4 + (g("male") ? 4 : 0) + (g("typ") ? 10 : g("atyp") ? 5 : g("dysp") ? 5 : 0) + rf * 2.5;
        const cat = s < 8 ? "very low (≤ 5%)" : s < 15 ? "low (> 5–15%)" : s < 25 ? "moderate (> 15–50%)" : "high (> 50%)";
        L.push("Approximate clinical likelihood: " + cat + " — simplified estimate; use the ESC 2024 risk-factor-weighted model for formal assessment.");
        if (g("hirisk")) L.push("High-risk features: invasive coronary angiography (with FFR/iFR as needed).");
        else if (s < 8) L.push("Very low likelihood: further testing usually not needed — consider non-cardiac causes; risk factor management.");
        else if (g("noimg")) L.push(g("ecgab") ? "Imaging unavailable and ECG uninterpretable: refer for stress imaging or CCTA." : "Imaging unavailable: exercise ECG for symptoms, capacity and prognosis (≥ 1 mm horizontal/downsloping ST depression = positive; ischaemia at low workload or BP fall = high risk).");
        else if (s < 25 && !g("ckd")) L.push("CCTA preferred to rule out obstructive CAD (also detects non-obstructive plaque → statin). Intermediate stenosis → functional imaging.");
        else L.push("Functional imaging (stress echo, SPECT, PET or CMR)" + (g("ckd") ? " — avoid iodinated contrast." : "."));
        L.push("All: optimal medical therapy — antiplatelet, statin, beta-blocker/CCB, sublingual GTN; risk factor control.");
        return L;
      });
    },
    abpitoecalc(el, U) {
      build(el, U, "ABPI / toe–brachial index", [["rb", "Right brachial systolic (mmHg)", "e.g. 140"], ["lb", "Left brachial systolic (mmHg)", "e.g. 136"], ["ank", "Highest ankle systolic on this leg (DP or PT, mmHg)", "e.g. 98"], ["toe", "Toe systolic (mmHg, optional)", "e.g. 60"]], [["claud", "Typical claudication"], ["ulcer", "Leg ulcer — considering compression"], ["rest", "Rest pain or tissue loss"], ["dm", "Diabetes or CKD"]], (v, g) => {
        const r = v("rb"), l = v("lb"), a = v("ank"), t = v("toe"), L = [];
        if (!n(r) || r < 50 || r > 280 || !n(l) || l < 50 || l > 280 || !n(a) || a < 0 || a > 350 || (n(t) && (t < 0 || t > 300))) return null;
        const br = Math.max(r, l), x = a / br;
        if (Math.abs(r - l) >= 15) L.push("Arm difference " + Math.abs(r - l) + " mmHg: possible subclavian stenosis — use higher arm.");
        L.push("ABPI " + x.toFixed(2) + ": " + (x > 1.4 ? "NON-COMPRESSIBLE (calcified) — unreliable; use toe pressure/TBI." : x >= 1.0 ? "normal." : x > 0.9 ? "borderline." : x >= 0.5 ? "PAD (" + (x <= 0.8 ? "moderate" : "mild") + ")." : "SEVERE PAD."));
        if (n(t)) { const tb = t / br; L.push("TBI " + tb.toFixed(2) + (tb < 0.7 ? " — abnormal (PAD)." : " — normal.") + (t < 30 ? " Toe pressure < 30 mmHg: chronic limb-threatening ischaemia likely." : "")); }
        if (a < 50 || g("rest")) L.push("Rest pain/tissue loss or ankle pressure < 50 mmHg: urgent vascular referral (CLTI).");
        if (x <= 0.9 && x > 0) L.push("PAD: antiplatelet, high-intensity statin, BP/diabetes control, stop smoking, supervised exercise.");
        if (x > 0.9 && x <= 1.4 && g("claud")) L.push("Normal resting ABPI with claudication: exercise ABPI (fall > 20% suggests PAD).");
        if (g("dm") && x > 1.3 && !n(t)) L.push("Diabetes/CKD: measure toe pressure — ABPI often falsely high.");
        if (g("ulcer")) L.push(x > 1.4 ? "Compression: ABPI unreliable — specialist assessment (toe pressure) before compression." : x >= 0.8 ? "Full compression safe (ABPI ≥ 0.8); recheck every 3–6 months." : x >= 0.5 ? "Reduced compression only under specialist supervision." : "NO compression — vascular referral.");
        return L;
      });
    },
    holtercalc(el, U) {
      build(el, U, "Ambulatory ECG", [["freq", "Symptom frequency (episodes per month)", "e.g. 4"], ["pvc", "PVC burden on recording (%, optional)", "e.g. 12"], ["pause", "Longest pause (seconds, optional)", "e.g. 2.5"]], [["syncope", "Syncope suspected arrhythmic"], ["stroke", "Cryptogenic stroke/TIA"], ["corr", "Symptoms coincided with sinus rhythm"], ["af", "AF/flutter recorded"], ["vt", "VT (≥ 3 beats > 100/min) recorded"], ["chb", "Mobitz II or complete heart block recorded"], ["awake", "Pause occurred while awake / symptomatic"], ["svt", "SVT recorded"]], (v, g) => {
        const f = v("freq"), p = v("pvc"), ps = v("pause"), L = [];
        if (!n(f) || f < 0 || f > 1000 || (n(p) && (p < 0 || p > 100)) || (n(ps) && (ps < 0 || ps > 60))) return null;
        L.push(g("stroke") ? "Cryptogenic stroke: prolonged monitoring (≥ 72 h, then patch/ILR) for AF." : g("syncope") && f < 1 ? "Rare syncope: implantable loop recorder." : f >= 30 ? "Daily symptoms: 24–48 h Holter." : f >= 4 ? "Weekly symptoms: 7–14 day patch or event recorder." : "Infrequent symptoms: external loop/event recorder, smartphone ECG, or ILR.");
        if (g("corr")) L.push("Sinus rhythm during typical symptoms: arrhythmia excluded as cause.");
        if (g("af")) L.push("AF/flutter: CHA₂DS₂-VA and anticoagulation decision, rate/rhythm control.");
        if (g("vt")) L.push("VT: echo, cardiology — assess structural heart disease/ICD.");
        if (g("chb")) L.push("High-grade AV block: pacemaker assessment (urgent if symptomatic).");
        if (g("svt")) L.push("SVT: vagal manoeuvres education, beta-blocker/CCB, consider ablation.");
        if (n(ps)) L.push(ps >= 6 || (ps >= 3 && g("awake")) ? "Pause " + ps + " s" + (g("awake") ? " awake/symptomatic" : "") + ": significant — pacing assessment." : "Pause " + ps + " s: likely benign (especially asleep/young/athletic).");
        if (n(p)) L.push(p >= 10 ? "PVC burden " + p + "%: risk of PVC-induced cardiomyopathy — echo; beta-blocker or ablation." : "PVC burden " + p + "%: low — reassure if structurally normal heart.");
        return L;
      });
    },
    eegcalc(el, U) {
      build(el, U, "EEG — indication and result", [["age", "Age (years)", "e.g. 24"], ["hrs", "Hours since last event (optional)", "e.g. 20"]], [["epi", "Clinical history suggests epileptic seizure"], ["sync", "History suggests syncope"], ["coma", "Unexplained reduced consciousness"], ["norm", "EEG normal"], ["ied", "Epileptiform discharges reported"], ["gsw3", "Generalised 3 Hz spike-wave"], ["polysp", "Generalised polyspike-wave"], ["tri", "Triphasic waves"], ["pld", "Lateralised periodic discharges"], ["event", "Typical event captured with no EEG change"]], (v, g) => {
        const a = v("age"), h = v("hrs"), L = [];
        if (!n(a) || a < 0 || a > 110 || (n(h) && (h < 0 || h > 100000))) return null;
        if (g("coma")) L.push("Unexplained reduced consciousness: URGENT EEG to exclude non-convulsive status epilepticus.");
        if (g("sync") && !g("epi")) L.push("Probable syncope: EEG not indicated (NICE) — risk of false-positive findings.");
        if (g("epi")) L.push("EEG supports diagnosis and classification" + (n(h) && h <= 48 ? " — recorded within 48 h (higher yield)." : "; best within 24–48 h or sleep-deprived."));
        if (g("norm")) L.push("Normal EEG does not exclude epilepsy — diagnosis remains clinical (eyewitness/video).");
        if (g("ied") && !g("epi")) L.push("Discharges without a convincing clinical history: do not diagnose epilepsy on EEG alone (~1% of healthy people).");
        if (g("gsw3")) L.push("3 Hz spike-wave: absence epilepsy (avoid carbamazepine).");
        if (g("polysp")) L.push("Polyspike-wave: juvenile myoclonic epilepsy (valproate/levetiracetam; avoid carbamazepine).");
        if (g("tri")) L.push("Triphasic waves: metabolic encephalopathy (hepatic, uraemic) — check ammonia, renal function.");
        if (g("pld")) L.push("Lateralised periodic discharges: acute structural lesion or HSV encephalitis — MRI, LP, aciclovir if suspected.");
        if (g("event")) L.push("Event with apparent loss of awareness and no EEG change: functional (dissociative) seizures likely — specialist explanation and therapy.");
        if (!L.length) L.push("Tick the clinical question to get advice.");
        return L;
      });
    },
    hivtestcalc(el, U) {
      build(el, U, "HIV test result", [["age", "Age (months if < 2 years, else years)", "e.g. 30"], ["days", "Days since possible exposure (optional)", "e.g. 20"], ["vl", "Viral load (copies/mL, optional, if on ART)", "e.g. 50"]], [["infant", "Infant under 18 months"], ["gen4", "Test was 4th-generation Ag/Ab"], ["rdt", "Test was rapid antibody test"], ["r1", "First test reactive"], ["r2", "Second (different) test reactive"], ["r3", "Third (different) test reactive"], ["acute", "Fever, rash, sore throat, lymphadenopathy after exposure"], ["art", "On ART"], ["preg", "Pregnant"]], (v, g) => {
        const a = v("age"), d = v("days"), vl = v("vl"), L = [];
        if (!n(a) || a < 0 || a > 110 || (n(d) && (d < 0 || d > 20000)) || (n(vl) && (vl < 0 || vl > 1e8))) return null;
        if (g("art") && n(vl)) { L.push(vl < 50 ? "Viral load undetectable: suppressed (U=U if sustained < 200)." : vl < 1000 ? "Viral load " + vl + ": low-level viraemia — adherence check, repeat." : "Viral load " + vl + " ≥ 1000: adherence support, repeat in 3 months; switch regimen if persistent."); return L; }
        if (g("infant")) { L.push("Infant < 18 months: maternal antibody — use HIV PCR (NAT) per programme (birth/6 weeks/9 months and after breastfeeding)."); return L; }
        if (n(d) && d <= 3 && !g("r1")) L.push("Exposure within 72 h: consider PEP now (TLD-based).");
        if (!g("r1")) {
          const win = g("gen4") ? 45 : 90;
          if (n(d) && d < win) L.push("Non-reactive but within window (" + win + " days for " + (g("gen4") ? "4th-gen" : "rapid antibody") + "): repeat at " + win + " days" + (g("acute") ? "; symptoms of acute HIV — send HIV RNA now." : "."));
          else L.push("Non-reactive outside window: HIV negative." + (g("preg") ? " Retest in late pregnancy per programme." : ""));
          return L;
        }
        if (g("r1") && g("r2") && g("r3")) L.push("Three consecutive reactive tests: HIV POSITIVE per WHO strategy — disclose with counselling; retest before ART; start rapid ART (TLD), CD4, VL, TB screen, HBV/HCV/syphilis, partner testing.");
        else if (g("r1") && !g("r2")) L.push("Discrepant (reactive then non-reactive): INCONCLUSIVE — do not diagnose; retest in 14 days" + (g("acute") ? "; send HIV RNA (possible acute HIV)." : "."));
        else L.push("Reactive so far: complete the national algorithm before giving a diagnosis.");
        return L;
      });
    }
  });
})();
