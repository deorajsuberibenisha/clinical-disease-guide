/* N-236 calculators: sabcalc, asbcalc, cxcalc, cppcalc, flushcalc. Sources on each page: SAB bundles (SAPG/CMAJ); IDSA ASB 2019; WHO 2021 cervical screening/ASCCP; RCOG GTG41; flushing reviews. */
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
    sabcalc(el, U) {
      build(el, U, "S. aureus bacteraemia classification", [["neg", "Day cultures became negative (days after starting therapy)", "e.g. 2"], ["afeb", "Day fever settled (days)", "e.g. 2"]], [["mrsa", "MRSA"], ["removed", "Source removed/drained"], ["prosth", "Prosthetic valve, device or joint"], ["endo", "Endocarditis on echo"], ["meta", "Metastatic focus (spine, bone, joint, abscess, emboli)"], ["pwid", "Injecting drug use / community-acquired, no focus"], ["haemo", "Haemodialysis"]], (v, g) => {
        const d = v("neg"), f = v("afeb"), L = [];
        if (!n(d) || d < 0 || d > 60 || (n(f) && (f < 0 || f > 60))) return null;
        L.push("Bundle: ID consult, repeat blood cultures every 24–48 h until negative, echocardiography, source control.");
        L.push(g("mrsa") ? "MRSA: vancomycin (AUC-guided) or daptomycin." : "MSSA: flucloxacillin/cloxacillin 2 g IV 4–6-hourly or cefazolin 2 g IV 8-hourly — switch off vancomycin.");
        const comp = d > 3 || (n(f) && f > 3) || !g("removed") || g("prosth") || g("endo") || g("meta");
        if (g("prosth") || g("pwid") || d > 3 || g("haemo")) L.push("High-risk: TOE (after TTE).");
        if (comp) L.push("COMPLICATED SAB: 4–6 weeks IV (endocarditis/osteomyelitis/persistent bacteraemia); image for metastatic foci" + (!g("removed") ? "; remove/drain source urgently" : "") + ".");
        else L.push("UNCOMPLICATED SAB: ≥ 14 days IV from first negative culture (day " + d + "); oral step-down only in selected cases with ID input.");
        if (g("haemo")) L.push("Haemodialysis: cefazolin post-dialysis; line removal/exchange.");
        return L;
      });
    },
    asbcalc(el, U) {
      build(el, U, "Bacteriuria: treat or not?", [["cfu", "Colony count (CFU/mL)", "e.g. 100000"]], [["symp", "Urinary symptoms (dysuria, frequency, loin pain) or fever/sepsis"], ["preg", "Pregnant"], ["uro", "Planned urological procedure with mucosal trauma (TURP, ureteroscopy, PCNL)"], ["cath", "Indwelling catheter"], ["old", "Older adult / care home / diabetes"], ["delir", "Delirium or fall without urinary/systemic signs"], ["tx", "Kidney transplant < 1 month"]], (v, g) => {
        const c = v("cfu"), L = [];
        if (!n(c) || c < 0 || c > 1e12) return null;
        if (g("symp")) { L.push("Symptoms/fever present: this is UTI (not ASB) — treat per UTI guidance" + (g("cath") ? "; change catheter before culture." : ".")); return L; }
        if (c < 1e5 && !g("cath")) L.push("Count " + c + " below 10⁵ CFU/mL: not significant ASB (unless catheter specimen ≥ 10³).");
        if (g("preg")) L.push("Pregnancy: TREAT 4–7 days by susceptibility (nitrofurantoin — avoid at term, cefalexin, amoxicillin), test of cure, re-screen.");
        else if (g("uro")) L.push("Before mucosa-breaching urological procedure: TREAT — targeted antibiotic just before the procedure.");
        else if (g("tx")) L.push("Early kidney transplant: discuss with transplant team.");
        else L.push("DO NOT TREAT: asymptomatic bacteriuria" + (g("cath") ? " (catheter)" : "") + (g("old") ? " (older/diabetes)" : "") + " — antibiotics cause harm without benefit.");
        if (g("delir")) L.push("Delirium/fall: assess other causes (drugs, dehydration, constipation, pain, other infection); observe.");
        return L;
      });
    },
    cxcalc(el, U) {
      build(el, U, "Cervical screening result", [["age", "Age (years)", "e.g. 35"]], [["hpv", "HPV positive"], ["h1618", "HPV 16/18 positive"], ["prevhpv", "HPV positive 12 months ago too"], ["low", "Cytology low-grade (ASC-US/LSIL)"], ["high", "Cytology high-grade (HSIL/ASC-H) or AGC"], ["via", "VIA positive (acetowhite lesion)"], ["elig", "Lesion ablation-eligible (TZ visible, < 75%, no cancer suspicion)"], ["hiv", "Living with HIV"], ["preg", "Pregnant"], ["symp", "Postcoital bleeding / suspicious cervix"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 15 || a > 100) return null;
        if (g("symp")) L.push("Symptoms or suspicious cervix: examine and refer for colposcopy regardless of screening result.");
        if (!g("hpv")) { L.push("HPV negative: routine recall — " + (g("hiv") ? "3–5 years (HIV)." : "5–10 years (WHO; national interval may be 5).")); return L; }
        if (g("high")) L.push("High-grade cytology: URGENT colposcopy ± excision (LEEP/LLETZ).");
        else if (g("h1618")) L.push("HPV 16/18: colposcopy (or treat if screen-and-treat and ablation-eligible).");
        else if (g("via")) L.push(g("elig") ? "HPV+ VIA+ eligible: thermal ablation (screen-and-treat)." : "HPV+ VIA+ not ablation-eligible: LEEP or colposcopy referral.");
        else if (g("low")) L.push("HPV+ low-grade cytology: colposcopy.");
        else L.push(g("prevhpv") ? "Persistent HPV (≥ 12 months): colposcopy." : "HPV+ with negative triage: repeat HPV in 12 months" + (g("hiv") ? " (HIV: consider colposcopy/closer follow-up)." : "."));
        if (g("preg")) L.push("Pregnancy: colposcopy safe; defer treatment unless invasion suspected — reassess postpartum.");
        L.push("After treatment: HPV test of cure at 12 months.");
        if (a < 25) L.push("Age < 25: screening not routinely recommended — manage individually.");
        return L;
      });
    },
    cppcalc(el, U) {
      build(el, U, "Chronic pelvic pain contributors", [["mo", "Duration (months)", "e.g. 8"], ["age", "Age (years)", "e.g. 32"]], [["cyc", "Cyclical / dysmenorrhoea / deep dyspareunia"], ["ibs", "Bloating, bowel habit change relieved by defecation"], ["blad", "Urgency/frequency, pain relieved by voiding, negative cultures"], ["msk", "Pain with posture/movement, tender pelvic floor or trigger points"], ["neuro", "Burning/shooting pain in nerve distribution"], ["psych", "Low mood, anxiety, trauma history"], ["sti", "Discharge, STI risk, prior PID"], ["red", "Red flag: postcoital/postmenopausal bleeding, mass, weight loss, rectal bleeding"]], (v, g) => {
        const m = v("mo"), a = v("age"), L = [];
        if (!n(m) || m < 0 || m > 600 || !n(a) || a < 10 || a > 100) return null;
        if (g("red") || a >= 50) L.push("Red flags/age ≥ 50 with new pain: urgent investigation (ultrasound, CA125, endoscopy as indicated).");
        L.push(m >= 6 ? "≥ 6 months: chronic pelvic pain — multifactorial assessment, 2–3-cycle pain diary, TVS." : "< 6 months: investigate as acute/subacute pelvic pain.");
        const c = [];
        if (g("cyc")) c.push("endometriosis/adenomyosis → 3–6-month hormonal trial (COC/progestogen/LNG-IUS); laparoscopy if fails");
        if (g("ibs")) c.push("IBS → diet, antispasmodics");
        if (g("blad")) c.push("bladder pain syndrome → urology/urogynaecology");
        if (g("msk")) c.push("pelvic floor/myofascial → pelvic physiotherapy");
        if (g("neuro")) c.push("neuropathic/nerve entrapment → amitriptyline/gabapentinoid, pain clinic");
        if (g("sti")) c.push("chronic PID → STI swabs, treat");
        if (g("psych")) c.push("psychological factors → CBT, trauma-informed care");
        L.push(c.length ? "Contributors: " + c.join("; ") + "." : "No dominant contributor: examination, swabs, TVS; consider MDT pain service.");
        if (c.length >= 3) L.push("Multiple contributors: multidisciplinary pelvic pain service.");
        return L;
      });
    },
    flushcalc(el, U) {
      build(el, U, "Flushing: likely cause and tests", [["age", "Age (years)", "e.g. 50"]], [["sweat", "Wet flushing (with sweating)"], ["meno", "Perimenopausal / hypogonadism / ADT"], ["ros", "Facial papules, telangiectasia, triggers (heat, spicy food)"], ["alc", "Triggered by alcohol"], ["drug", "On niacin, CCB, nitrate, PDE5i, vancomycin, opioid, tamoxifen"], ["diar", "Diarrhoea, wheeze or right heart murmur"], ["urt", "Urticaria, pruritus, anaphylaxis episodes"], ["htn", "Paroxysmal headache, palpitations, hypertension, pallor"], ["thy", "Thyroid nodule / family history of MEN2"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 1 || a > 110) return null;
        const b = [];
        if (g("meno")) b.push("menopausal/hypogonadal (HRT, SSRI/SNRI, clonidine)");
        if (g("ros")) b.push("rosacea (trigger avoidance, brimonidine/ivermectin cream)");
        if (g("alc")) b.push("alcohol flush (ALDH2) — reduce alcohol");
        if (g("drug")) b.push("drug-induced — review/switch");
        if (b.length) L.push("Likely benign: " + b.join("; ") + ".");
        if (g("diar")) L.push("Diarrhoea/wheeze/murmur: carcinoid — 24-h urine 5-HIAA (avoid bananas, avocado, walnuts 48 h), chromogranin A, liver imaging.");
        if (g("urt")) L.push("Urticaria/anaphylaxis: mastocytosis — serum tryptase (baseline and within 1–4 h of episode), urinary histamine metabolites.");
        if (g("htn")) L.push("Paroxysms with hypertension: plasma free or urine metanephrines (phaeochromocytoma).");
        if (g("thy")) L.push("Thyroid nodule/MEN2: calcitonin (medullary thyroid cancer).");
        if (!b.length && !g("diar") && !g("urt") && !g("htn") && !g("thy")) L.push((g("sweat") ? "Wet flushing" : "Dry flushing") + " without red flags: flushing diary (triggers, duration, associated symptoms); targeted tests only if features develop.");
        return L;
      });
    }
  });
})();
