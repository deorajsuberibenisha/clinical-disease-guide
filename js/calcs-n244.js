/* N-244 calculators: bbbcalc, calfcalc, dysuriacalc, mcvlowcalc, bosniakcalc. Sources on each page (ESC ACS/pacing, NICE NG158/NG109, BSG IDA, Bosniak v2019/CUA 2023). */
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
    bbbcalc(el, U) {
      build(el, U, "Bundle branch block", [["qrs", "QRS duration (ms)", "e.g. 140"], ["ef", "LV ejection fraction (%, optional)", "e.g. 30"]], [["rsr", "rSR′ in V1 (RBBB pattern)"], ["lbbb", "Broad notched R in V6, QS/rS in V1 (LBBB pattern)"], ["lad", "Left axis deviation (≤ −45°)"], ["new", "New compared with old ECG"], ["pain", "Ongoing chest pain"], ["sgar", "Concordant STE ≥ 1 mm or concordant STD V1–V3 or ST/S ≤ −0.25"], ["unstable", "Haemodynamic instability"], ["syncope", "Syncope"], ["pe", "Tachycardia, hypoxia, PE risk"], ["brugada", "Coved ST elevation V1–V2"]], (v, g) => {
        const q = v("qrs"), e = v("ef"), L = [];
        if (!n(q) || q < 60 || q > 300 || (n(e) && (e < 5 || e > 85))) return null;
        const type = g("lbbb") ? "LBBB" : g("rsr") ? "RBBB" : "";
        if (!type) { L.push("Select the QRS morphology."); return L; }
        L.push((q >= 120 ? "Complete " : "Incomplete ") + type + " (QRS " + q + " ms)" + (type === "RBBB" && g("lad") ? " + left anterior fascicular block = BIFASCICULAR block." : "."));
        if (g("pain") && type === "LBBB") L.push(g("sgar") || g("unstable") ? "LBBB with positive Sgarbossa/unstable: treat as STEMI-equivalent — urgent reperfusion." : "LBBB with chest pain, Sgarbossa negative and stable: serial troponin/ECG, urgent cardiology.");
        if (g("pain") && type === "RBBB") L.push("RBBB with ischaemic pain: interpret ST changes; treat as high-risk ACS if ongoing ischaemia.");
        if (type === "LBBB") L.push("LBBB is usually pathological: echocardiogram" + (g("new") ? " (new — also assess for ischaemia)." : "."));
        if (type === "RBBB" && g("pe") && g("new")) L.push("New RBBB with tachycardia/hypoxia: consider pulmonary embolism.");
        if (g("brugada")) L.push("Brugada pattern: cardiology — sudden death risk; avoid provoking drugs, treat fever.");
        if (g("syncope") && (g("lad") || type === "LBBB")) L.push("Syncope with conduction disease: inpatient monitoring/EP study; pacemaker likely.");
        if (type === "LBBB" && n(e) && e <= 35 && q >= 150) L.push("EF " + e + "% with LBBB QRS ≥ 150: CRT indicated if on optimal medical therapy.");
        if (type === "RBBB" && !g("new") && !g("syncope") && !g("pain")) L.push("Isolated asymptomatic RBBB: usually benign — no further tests if examination normal.");
        return L;
      });
    },
    calfcalc(el, U) {
      build(el, U, "Calf pain", [["age", "Age (years)", "e.g. 45"], ["abpi", "ABPI (optional)", "e.g. 0.75"]], [["swell", "Calf swelling/pitting, tenderness along veins"], ["cold", "Cold, pale, pulseless, numb or weak leg"], ["trauma", "Fracture/crush, pain out of proportion or on passive stretch"], ["kick", "Sudden 'kick' during sport"], ["thompson", "Positive Thompson test / gap in Achilles"], ["exert", "Pain on walking relieved by rest in minutes"], ["stand", "Pain on standing, relieved by sitting/bending forward"], ["night", "Night cramps, normal exam"], ["statin", "On statin with muscle aches"], ["fever", "Fever, flood/paddy exposure, conjunctival suffusion"], ["dark", "Dark urine after exertion/crush"]], (v, g) => {
        const a = v("age"), b = v("abpi"), L = [];
        if (!n(a) || a < 10 || a > 110 || (n(b) && (b < 0.1 || b > 2))) return null;
        if (g("cold")) L.push("ACUTE LIMB ISCHAEMIA: emergency — IV heparin, urgent vascular surgery.");
        if (g("trauma")) L.push("COMPARTMENT SYNDROME suspected: emergency orthopaedics, remove casts, fasciotomy.");
        if (g("swell")) L.push("DVT possible: two-level Wells → ultrasound or D-dimer per NICE NG158.");
        if (g("thompson")) L.push("Achilles rupture: equinus splint, urgent orthopaedics.");
        else if (g("kick")) L.push("Calf muscle tear: RICE, analgesia, early mobilisation — ultrasound if DVT not excluded.");
        if (g("dark")) L.push("Rhabdomyolysis: CK, U&E, urinalysis — IV fluids.");
        if (g("fever")) L.push("Leptospirosis possible: doxycycline (mild) or ceftriaxone/benzylpenicillin (severe); serology/PCR, renal and liver tests.");
        if (g("exert")) L.push("Intermittent claudication: ABPI" + (n(b) ? " " + b + (b < 0.9 ? " — PAD confirmed" + (b < 0.5 ? " (severe)" : "") : b > 1.3 ? " — non-compressible; toe pressures" : " — normal; consider other causes") : "") + "; supervised exercise, stop smoking, statin, antiplatelet.");
        if (g("stand")) L.push("Neurogenic claudication: MRI lumbar spine if disabling.");
        if (g("statin")) L.push("Statin myopathy: check CK; stop statin if CK > 10 × ULN or intolerable symptoms.");
        if (g("night")) L.push("Nocturnal leg cramps: stretching; avoid routine quinine.");
        if (L.length === 0) L.push("Check pulses, colour, swelling and compartments first.");
        return L;
      });
    },
    dysuriacalc(el, U) {
      build(el, U, "Dysuria", [["age", "Age (years)", "e.g. 32"], ["egfr", "eGFR (mL/min, optional)", "e.g. 90"]], [["male", "Male"], ["preg", "Pregnant"], ["freq", "Frequency/urgency/suprapubic pain"], ["noct", "Nocturia or cloudy urine"], ["disch", "Vaginal/urethral discharge or itch"], ["sti", "New partner / STI risk"], ["fever", "Fever, rigors, loin pain or vomiting"], ["prost", "Perineal pain, tender prostate"], ["haem", "Visible haematuria"], ["recur", "≥ 2 UTIs in 6 months or ≥ 3 in a year"], ["sterile", "Pyuria with repeatedly negative culture"], ["cath", "Urinary catheter"]], (v, g) => {
        const a = v("age"), e = v("egfr"), L = [];
        if (!n(a) || a < 12 || a > 110 || (n(e) && (e < 1 || e > 200))) return null;
        if (g("fever")) L.push("Upper UTI/pyelonephritis: urine culture, blood tests; 7–14 days antibiotics per local guide; admit if unwell/septic.");
        const nf = !n(e) || e >= 45;
        if (g("male")) {
          if (g("prost")) L.push("Acute prostatitis: culture, quinolone (ciprofloxacin) for 2–4 weeks; check retention.");
          else if (g("sti") || g("disch") || a < 35) L.push("Urethritis/STI likely: first-void NAAT (chlamydia, gonorrhoea); ceftriaxone + doxycycline if gonorrhoea; treat partners.");
          else L.push("UTI in a man: urine culture; 7 days " + (nf ? "nitrofurantoin" : "trimethoprim (eGFR < 45)") + "; consider prostate/BPH.");
        } else {
          if (g("disch")) L.push("Discharge/itch: vaginitis or STI — swabs/NAAT rather than treating as UTI.");
          if (g("preg")) L.push("Pregnancy: send culture; treat 7 days (nitrofurantoin — avoid at term; or cefalexin/amoxicillin per sensitivity).");
          else if (!g("disch") && (g("freq") || g("noct"))) L.push("Uncomplicated cystitis likely: " + (nf ? "nitrofurantoin 100 mg MR twice daily for 3 days" : "eGFR < 45 — avoid nitrofurantoin; use alternative per local guide") + (a >= 65 ? "; over 65 — do not rely on dipstick, culture." : "."));
          if (g("sti")) L.push("STI risk: NAAT for chlamydia/gonorrhoea, trichomonas.");
        }
        if (g("haem")) L.push("Visible haematuria: recheck after treatment — if persistent (or age ≥ 45 without infection) refer urology (bladder cancer pathway).");
        if (g("sterile")) L.push("Sterile pyuria: early-morning urine for TB (×3), STI NAAT, imaging for stones.");
        if (g("recur")) L.push("Recurrent UTI: culture each episode, review risk factors, vaginal oestrogen if postmenopausal, consider prophylaxis and imaging.");
        if (g("cath")) L.push("Catheter UTI: replace catheter before culture; treat only if symptomatic.");
        if (L.length === 0) L.push("Ask about frequency, discharge, fever and STI risk.");
        return L;
      });
    },
    mcvlowcalc(el, U) {
      build(el, U, "Microcytic anaemia", [["hb", "Haemoglobin (g/L)", "e.g. 105"], ["mcv", "MCV (fL)", "e.g. 68"], ["rbc", "RBC count (×10¹²/L)", "e.g. 5.6"], ["ferr", "Ferritin (µg/L, optional)", "e.g. 45"], ["crp", "CRP (mg/L, optional)", "e.g. 4"], ["age", "Age (years)", "e.g. 30"]], [["male", "Male"], ["postmeno", "Postmenopausal woman"], ["menses", "Heavy menstrual bleeding"], ["preg", "Pregnant"], ["hookworm", "Barefoot farming / hookworm risk"], ["fh", "Family history of thalassaemia/HbE"]], (v, g) => {
        const h = v("hb"), m = v("mcv"), r = v("rbc"), f = v("ferr"), c = v("crp"), a = v("age"), L = [];
        if (!n(h) || h < 20 || h > 220 || !n(m) || m < 40 || m > 130 || !n(r) || r < 0.5 || r > 10 || !n(a) || a < 1 || a > 110 || (n(f) && (f < 0 || f > 10000)) || (n(c) && (c < 0 || c > 700))) return null;
        if (m >= 80) { L.push("MCV " + m + " fL: not microcytic."); return L; }
        const mz = m / r;
        L.push("Mentzer index " + mz.toFixed(1) + (mz < 13 ? " — suggests thalassaemia trait." : " — suggests iron deficiency.") + " (screening aid only)");
        const infl = n(c) && c > 10;
        if (n(f)) {
          if (f < 15) L.push("Ferritin " + f + ": iron deficiency confirmed.");
          else if (f < 30) L.push("Ferritin " + f + ": iron deficiency likely.");
          else if (infl && f < 100) L.push("Ferritin " + f + " with inflammation: iron deficiency still possible — check transferrin saturation (< 20%).");
          else L.push("Ferritin " + f + ": iron deficiency unlikely — haemoglobin HPLC/electrophoresis (thalassaemia/HbE trait), consider chronic disease, lead, sideroblastic.");
        } else L.push("Check ferritin (with CRP) first.");
        const id = n(f) && (f < 30 || (infl && f < 100));
        if (id) {
          if (g("male") || g("postmeno")) L.push("Man/postmenopausal woman: bidirectional endoscopy + coeliac serology (BSG).");
          else if (g("menses")) L.push("Heavy menstrual bleeding likely cause — manage; GI tests if GI symptoms or not responding.");
          if (g("hookworm")) L.push("Deworm: albendazole 400 mg; stool for ova.");
          L.push("Oral iron (ferrous sulfate 200 mg once daily or alternate days); recheck Hb in 2–4 weeks; continue 3 months after normal. IV iron if intolerant/malabsorption/late pregnancy.");
        }
        if ((mz < 13 && !id) || g("fh")) L.push("If trait confirmed: no iron unless deficient; partner testing and genetic counselling" + (g("preg") ? " — urgent in pregnancy." : "."));
        return L;
      });
    },
    bosniakcalc(el, U) {
      build(el, U, "Renal cyst (Bosniak 2019)", [["size", "Size (cm)", "e.g. 3.2"], ["age", "Age (years)", "e.g. 66"]], [["simple", "Simple on good-quality ultrasound (anechoic, thin wall)"], ["ctmri", "Characterised on renal-protocol CT/MRI"], ["fewsept", "1–3 thin septa / fine calcification / non-enhancing high-attenuation"], ["manysept", "≥ 4 thin enhancing septa or minimally thickened smooth wall"], ["thick", "Thick (≥ 4 mm) or irregular enhancing wall/septa"], ["nodule", "Enhancing nodule or solid component"], ["multi", "Multiple bilateral cysts / enlarged kidneys / family history"], ["dial", "On dialysis"]], (v, g) => {
        const s = v("size"), a = v("age"), L = [];
        if (!n(s) || s < 0.2 || s > 40 || !n(a) || a < 1 || a > 110) return null;
        if (g("multi")) L.push("Multiple bilateral cysts: consider ADPKD (age-based criteria, family history) — nephrology, BP and renal function.");
        if (g("dial")) L.push("Dialysis: acquired cystic kidney disease — higher RCC risk; surveillance per nephrology.");
        if (!g("ctmri")) {
          if (g("simple")) { L.push("Simple cyst on ultrasound (Bosniak I equivalent): benign — no follow-up."); return L; }
          L.push("Not simple on ultrasound: renal-protocol CT or MRI to classify (Bosniak 2019).");
          return L;
        }
        let cat = "I";
        if (g("nodule")) cat = "IV"; else if (g("thick")) cat = "III"; else if (g("manysept")) cat = "IIF"; else if (g("fewsept")) cat = "II";
        L.push("Bosniak " + cat + ".");
        if (cat === "I" || cat === "II") L.push("Benign — no follow-up (intervene only if symptomatic).");
        else if (cat === "IIF") L.push("Malignancy ~5–10%: imaging at 6–12 months, then yearly if stable (up to 5 years).");
        else {
          L.push("Malignancy " + (cat === "III" ? "~50%" : "~85–90%") + ": urology referral.");
          L.push(s <= 2 ? "≤ 2 cm: active surveillance preferred (CUA 2023)." : s <= 4 ? "2–4 cm: active surveillance or surgery — shared decision." : "> 4 cm: surgery (usually partial nephrectomy) if fit.");
          if (cat === "IV") L.push("Biopsy may help if a solid component is accessible and result would change management.");
          if (a >= 80) L.push("Older/comorbid: weigh competing risks — surveillance often appropriate.");
        }
        return L;
      });
    }
  });
})();
