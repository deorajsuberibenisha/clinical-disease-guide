/* N-238 calculators: arfcalc, sahcalc, murmcalc, mediacalc, lvhcalc. Sources on each page: respiratory failure definitions (BTS-based); AFP severe asymptomatic hypertension; ACC/AHA 2020 VHD; ITMIG; ECG LVH criteria studies. */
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
    arfcalc(el, U) {
      build(el, U, "Blood gas: respiratory failure", [["po2", "PaO₂ (kPa)", "e.g. 7.2"], ["pco2", "PaCO₂ (kPa)", "e.g. 8.5"], ["ph", "pH", "e.g. 7.29"], ["hco3", "HCO₃ (mmol/L)", "e.g. 30"]], [["copd", "At risk of hypercapnia (COPD, OHS, neuromuscular, chest wall)"], ["optimal", "Already on optimal medical treatment"], ["gcs", "Reduced consciousness / exhaustion"], ["cardio", "Cardiogenic pulmonary oedema"]], (v, g) => {
        const o = v("po2"), c = v("pco2"), p = v("ph"), h = v("hco3"), L = [];
        if (!n(o) || o < 1 || o > 80 || !n(c) || c < 1 || c > 25 || !n(p) || p < 6.5 || p > 7.8 || (n(h) && (h < 2 || h > 60))) return null;
        const t2 = c > 6.5;
        if (o >= 8 && !t2) L.push("PaO₂ " + o + " kPa: no respiratory failure (on current oxygen — interpret with FiO₂).");
        else if (!t2) L.push("Type 1 respiratory failure (PaO₂ " + o + ", PaCO₂ " + c + ").");
        else L.push("Type 2 respiratory failure (PaCO₂ " + c + ")" + (p < 7.35 ? (n(h) && h > 30 ? " — acute-on-chronic (raised HCO₃)." : " — acute respiratory acidosis.") : (n(h) && h > 28 ? " — chronic compensated." : ".")));
        L.push("Oxygen target: SpO₂ " + (g("copd") || t2 ? "88–92% (controlled Venturi 24–28%; repeat ABG 30–60 min)." : "94–98%."));
        if (g("gcs")) L.push("Reduced consciousness/exhaustion: senior/ICU review — consider intubation if appropriate.");
        if (t2 && p < 7.35) L.push(g("optimal") ? "pH " + p + " < 7.35 despite optimal treatment: start NIV (IPAP 15→20–25, EPAP 4–5); ABG at 1–2 h; set ceiling of care." + (p < 7.25 ? " pH < 7.25: high-risk — NIV in HDU/ICU with intubation plan." : "") : "Optimise treatment (bronchodilators, steroids, antibiotics, controlled O₂), repeat ABG — NIV if pH remains < 7.35.");
        if (!t2 && o < 8) L.push(g("cardio") ? "Cardiogenic oedema: CPAP, nitrates, diuretics." : "Escalate: HFNO if hypoxaemia persists on conventional O₂; treat cause.");
        return L;
      });
    },
    sahcalc(el, U) {
      build(el, U, "Severe BP: urgency or emergency?", [["sbp", "Systolic BP after rest (mmHg)", "e.g. 192"], ["dbp", "Diastolic BP (mmHg)", "e.g. 114"]], [["neuro", "Confusion, severe headache with vomiting, focal deficit, seizure"], ["chest", "Chest pain / ACS / suspected dissection"], ["pulm", "Breathless / pulmonary oedema"], ["fundi", "Papilloedema or retinal haemorrhages"], ["aki", "AKI / haematuria / proteinuria new"], ["preg", "Pregnant or postpartum"], ["missed", "Missed/ran out of antihypertensives"], ["pain", "Pain, anxiety or drug trigger (NSAID, decongestant, stimulant)"]], (v, g) => {
        const s = v("sbp"), d = v("dbp"), L = [];
        if (!n(s) || s < 60 || s > 320 || !n(d) || d < 30 || d > 220 || d >= s) return null;
        if (g("preg") && (s >= 160 || d >= 110)) { L.push("Pregnancy BP ≥ 160/110: SEVERE — treat within 30–60 min (oral nifedipine MR, labetalol or IV hydralazine), assess for pre-eclampsia, magnesium if indicated."); return L; }
        const tod = g("neuro") || g("chest") || g("pulm") || g("fundi") || g("aki");
        if (tod) { L.push("Acute target-organ damage: HYPERTENSIVE EMERGENCY — HDU/ICU, IV titratable agent (labetalol, nicardipine, GTN), condition-specific targets."); return L; }
        if (s < 180 && d < 110) { L.push("BP " + s + "/" + d + ": below severe threshold — manage as routine hypertension."); return L; }
        L.push("Severe asymptomatic hypertension (" + s + "/" + d + "): NOT an emergency — do not lower rapidly (no sublingual nifedipine, no IV drugs).");
        if (g("missed")) L.push("Restart usual medicines.");
        else L.push("Start/uptitrate oral therapy (amlodipine, ACEi/ARB, thiazide-like).");
        if (g("pain")) L.push("Treat pain/anxiety; remove drug trigger; recheck.");
        L.push("Aim for gradual reduction (≈ 160/100 over days, then target over weeks); review within " + (s >= 200 || d >= 120 ? "24–72 hours." : "1 week."));
        return L;
      });
    },
    murmcalc(el, U) {
      build(el, U, "Murmur assessment", [["grade", "Grade (1–6)", "e.g. 3"], ["age", "Age (years)", "e.g. 70"]], [["dias", "Diastolic or continuous"], ["ejec", "Ejection systolic at right upper sternal edge → carotids"], ["pans", "Pansystolic at apex → axilla"], ["rumble", "Mid-diastolic rumble at apex / opening snap"], ["edm", "Early diastolic at left sternal edge"], ["s2", "Soft/single S2 or slow-rising pulse"], ["symp", "Breathlessness, angina, syncope or palpitations"], ["fever", "Fever / embolic signs"], ["rf", "Rheumatic fever history"]], (v, g) => {
        const gr = v("grade"), a = v("age"), L = [];
        if (!n(gr) || gr < 1 || gr > 6 || !n(a) || a < 12 || a > 110) return null;
        if (g("fever")) L.push("Fever/emboli with murmur: possible ENDOCARDITIS — blood cultures × 3 before antibiotics, urgent echo.");
        const lesions = [];
        if (g("ejec")) lesions.push(g("s2") ? "aortic stenosis (likely significant)" : "aortic stenosis or sclerosis");
        if (g("pans")) lesions.push("mitral regurgitation");
        if (g("rumble")) lesions.push("mitral stenosis (rheumatic)");
        if (g("edm")) lesions.push("aortic regurgitation");
        if (lesions.length) L.push("Pattern suggests: " + lesions.join(", ") + ".");
        const echo = g("dias") || g("rumble") || g("edm") || gr >= 3 || g("s2") || g("symp") || g("fever") || g("rf");
        L.push(echo ? "Pathological features: transthoracic ECHO + ECG" + (g("symp") && (g("ejec") || g("s2")) ? " — URGENT (symptomatic possible severe AS)." : ".") : "Soft systolic murmur, no red flags: likely innocent/flow — ECG; echo if older, new or uncertain.");
        if (g("rumble") || g("rf")) L.push("Rheumatic: secondary prophylaxis (benzathine penicillin); warfarin if AF with mitral stenosis.");
        if (a >= 65 && g("ejec")) L.push("Older adult: degenerative AS common — echo surveillance by severity.");
        return L;
      });
    },
    mediacalc(el, U) {
      build(el, U, "Mediastinal mass work-up", [["age", "Age (years)", "e.g. 24"], ["size", "Largest dimension (cm)", "e.g. 9"]], [["ant", "Prevascular (anterior)"], ["mid", "Visceral (middle)"], ["post", "Paravertebral (posterior)"], ["male", "Male"], ["mg", "Ptosis/diplopia/fatigable weakness"], ["bsym", "B symptoms / lymphadenopathy elsewhere"], ["ortho", "Orthopnoea, stridor or SVC obstruction"], ["tb", "TB contact/symptoms"]], (v, g) => {
        const a = v("age"), s = v("size"), L = [];
        if (!n(a) || a < 0 || a > 110 || (n(s) && (s < 0.5 || s > 40))) return null;
        if (g("ortho") || (g("ant") && n(s) && s >= 10)) L.push("AIRWAY RISK: avoid sedation/GA and lying flat; senior anaesthetist and MDT; biopsy under local anaesthesia sitting up.");
        if (g("ant")) {
          const d = ["thymoma/thymic lesion" + (g("mg") ? " (myasthenia — check AChR antibodies)" : ""), "lymphoma", "germ cell tumour", "retrosternal goitre"];
          L.push("Prevascular: " + d.join(", ") + ".");
          if (g("male") && a < 50) L.push("Young male: AFP, β-hCG, LDH (germ cell tumour); testicular exam/ultrasound.");
          L.push("Tests: contrast CT, TFT, LDH, PET-CT if lymphoma; likely resectable thymoma → resect without biopsy (MDT).");
        }
        if (g("mid")) L.push("Visceral: lymphadenopathy (" + (g("tb") ? "TB likely — but confirm, " : "") + "sarcoid, lymphoma, metastatic lung cancer), cysts, oesophageal lesions — EBUS-TBNA for nodes.");
        if (g("post")) L.push("Paravertebral: neurogenic tumour, TB spine/paraspinal abscess, hiatus hernia — MRI.");
        if (g("bsym")) L.push("B symptoms: lymphoma likely — excision/core biopsy; avoid steroids before tissue.");
        if (!g("ant") && !g("mid") && !g("post")) L.push("Select the CT compartment to narrow the differential.");
        return L;
      });
    },
    lvhcalc(el, U) {
      build(el, U, "ECG LVH criteria", [["sv1", "S wave V1 (mm)", "e.g. 18"], ["rv5", "Tallest R in V5/V6 (mm)", "e.g. 22"], ["ravl", "R wave aVL (mm)", "e.g. 12"], ["sv3", "S wave V3 (mm)", "e.g. 15"], ["qrs", "QRS duration (ms)", "e.g. 100"], ["age", "Age (years)", "e.g. 55"]], [["female", "Female"], ["strain", "Lateral ST depression/T inversion (strain)"], ["htn", "Hypertension"], ["athlete", "Trained athlete"], ["murmur", "Ejection systolic murmur"]], (v, g) => {
        const a = v("sv1"), b = v("rv5"), c = v("ravl"), d = v("sv3"), q = v("qrs"), ag = v("age"), L = [];
        const bad = x => !n(x) || x < 0 || x > 80;
        if (bad(a) || bad(b) || bad(c) || bad(d) || !n(ag) || ag < 10 || ag > 110 || (n(q) && (q < 40 || q > 250))) return null;
        const sl = a + b, cv = c + d, cut = g("female") ? 20 : 28;
        const slp = sl >= 35, cvp = cv >= cut;
        L.push("Sokolow–Lyon " + sl + " mm (" + (slp ? "positive" : "negative") + "); Cornell voltage " + cv + " mm (" + (cvp ? "positive" : "negative") + ", cut-off " + cut + ").");
        if (n(q)) { const cp = (g("female") ? cv + 8 : cv) * q; L.push("Cornell product " + Math.round(cp) + " mm·ms (" + (cp >= 2440 ? "positive" : "negative") + ")."); }
        const lvh = slp || cvp;
        if (!lvh) { L.push("No ECG LVH (insensitive — echo if clinical suspicion)."); return L; }
        if (g("strain")) L.push("Strain pattern: worse prognosis.");
        if (g("athlete") && ag < 35 && !g("strain") && slp && !cvp) L.push("Isolated voltage in young athlete: often normal variant — echo if symptoms, family history or strain.");
        else L.push("ECG LVH: confirm with echo (LVMI > 115 men / > 95 women g/m²).");
        if (g("murmur")) L.push("With ejection murmur: exclude aortic stenosis.");
        if (g("htn")) L.push("Hypertensive target-organ damage: intensify BP control (ACEi/ARB/CCB).");
        else if (ag < 40) L.push("Young, no hypertension: exclude HCM (echo/MRI, family history).");
        return L;
      });
    }
  });
})();
