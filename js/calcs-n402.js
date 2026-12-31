/* N-402 calculators: kmpcalc, angscalc, empdcalc, dariercalc, pxecalc */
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
    kmpcalc(el, U) {
      build(el, U, "Kasabach–Merritt", [["plt", "Platelets (×10⁹/L)", "e.g. 25"], ["fib", "Fibrinogen (g/L)", "e.g. 0.9"]], [["mass", "Enlarging firm purple vascular mass"], ["bleed", "Active bleeding"], ["proc", "Procedure/surgery planned"], ["airway", "Neck/chest lesion or breathing difficulty"], ["prop", "Thought to be infantile haemangioma, not responding to propranolol"]], (v, g) => {
        const p = v("plt"), f = v("fib"), L = [];
        if (!n(p) || p < 1 || p > 1500 || !n(f) || f < 0.1 || f > 10) return null;
        const kmp = p < 100 && g("mass");
        if (kmp) L.push("Platelets " + p + (f < 1.5 ? ", fibrinogen " + f + " (low)" : "") + " with vascular mass: Kasabach–Merritt phenomenon likely (KHE/tufted angioma) — urgent vascular anomalies/haematology referral, MRI.");
        else if (g("mass")) L.push("Vascular mass with platelets " + p + ": KMP not present; monitor if lesion atypical.");
        else L.push(p < 100 ? "Thrombocytopenia without mass: other causes (consider deep lesion — imaging)." : "Select findings.");
        if (g("prop")) L.push("Lesion not behaving like infantile haemangioma: reconsider KHE.");
        if (kmp) L.push("Treatment: sirolimus ± prednisolone (vincristine alternative).");
        if (g("bleed") || g("proc")) L.push("Bleeding/procedure: transfuse platelets" + (f < 1.5 ? " + cryoprecipitate/fibrinogen" : "") + ".");
        else if (kmp) L.push("No bleeding: avoid routine platelet transfusion (trapping, tumour enlargement).");
        if (g("airway")) L.push("Airway risk: urgent ENT/anaesthesia input.");
        return L;
      });
    },
    angscalc(el, U) {
      build(el, U, "Angiosarcoma", [["age", "Age (years)", "e.g. 75"], ["size", "Largest diameter (cm)", "e.g. 4"]], [["scalp", "Scalp location"], ["bruise", "Bruise-like lesion persisting > 4 weeks"], ["rt", "Previous radiotherapy at site"], ["lymph", "Chronic lymphoedema of limb"], ["bx", "Biopsy-confirmed angiosarcoma"], ["met", "Metastases on CT"], ["unfit", "Unfit for extensive surgery"]], (v, g) => {
        const a = v("age"), s = v("size"), L = [];
        if (!n(a) || a < 1 || a > 110 || !n(s) || s < 0.1 || s > 50) return null;
        if (!g("bx")) {
          const r = ["bruise", "rt", "lymph"].filter(k => g(k)).length + (a >= 60 && g("scalp") ? 1 : 0);
          L.push(r ? "Suspicious features (" + r + "): biopsy promptly (CD31/ERG)." : "Select findings; biopsy any persistent unexplained violaceous lesion.");
          if (g("rt")) L.push("Radiation-associated angiosarcoma possible (often 5–10 years after RT).");
          if (g("lymph")) L.push("Stewart–Treves syndrome possible.");
          return L;
        }
        L.push("Confirmed: stage with CT chest/abdomen; sarcoma MDT.");
        const poor = (s > 5 ? 1 : 0) + (g("scalp") ? 1 : 0);
        if (poor) L.push("Poor prognostic features: " + (s > 5 ? "size > 5 cm " : "") + (g("scalp") ? "scalp site" : "") + ".");
        if (g("met")) L.push("Metastatic: weekly paclitaxel or doxorubicin; palliative care.");
        else if (g("unfit")) L.push("Unfit for surgery: radiotherapy ± weekly paclitaxel.");
        else L.push("Localised: wide excision with clear margins + postoperative radiotherapy.");
        return L;
      });
    },
    empdcalc(el, U) {
      build(el, U, "Extramammary Paget", [["age", "Age (years)", "e.g. 70"], ["wks", "Weeks of symptoms despite treatment", "e.g. 12"]], [["site_v", "Vulval"], ["site_p", "Perianal"], ["site_g", "Penoscrotal/groin"], ["bx", "Biopsy confirms EMPD"], ["nod", "Nodule/thickening (possible invasion)"], ["unfit", "Unfit for surgery"]], (v, g) => {
        const a = v("age"), w = v("wks"), L = [];
        if (!n(a) || a < 1 || a > 110 || !n(w) || w < 0 || w > 1000) return null;
        if (!g("bx")) { L.push(w >= 6 ? "Persistent genital/perianal 'eczema' " + w + " weeks: biopsy for EMPD." : "Treat dermatosis; biopsy if no response by 6 weeks."); return L; }
        if (g("site_p")) L.push("Perianal: colonoscopy — secondary EMPD from rectal cancer common.");
        if (g("site_g")) L.push("Penoscrotal/groin: cystoscopy, urine cytology, prostate assessment.");
        if (g("site_v")) L.push("Vulval: breast and cervical screening; consider cystoscopy/colonoscopy if adjacent.");
        if (g("nod")) L.push("Possible invasion: biopsy nodule, imaging, lymph node assessment.");
        L.push(g("unfit") ? "Unfit: imiquimod 5%, photodynamic therapy or radiotherapy." : "Treatment: Mohs or wide local excision with margin control; imiquimod as alternative.");
        L.push("Long-term follow-up — recurrence common.");
        return L;
      });
    },
    dariercalc(el, U) {
      build(el, U, "Darier disease", [["age", "Age at onset (years)", "e.g. 14"]], [["pap", "Greasy crusted papules in seborrhoeic areas"], ["nail", "Red-white nail streaks with V-notch"], ["palm", "Palmar pits / hand papules"], ["fam", "Family history"], ["heat", "Worse with heat/sweat/sun"], ["hsv", "Sudden painful punched-out erosions / fever"], ["pus", "Pustules, crusting, odour (bacterial)"], ["preg", "Could become pregnant"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 100) return null;
        if (g("hsv")) L.push("URGENT: possible eczema herpeticum — swab, start aciclovir now.");
        const f = ["pap", "nail", "palm", "fam", "heat"].filter(k => g(k)).length + (a >= 6 && a <= 25 ? 1 : 0);
        L.push(f >= 4 ? "Darier disease likely (" + f + "/6) — confirm with biopsy." : f >= 2 ? "Possible Darier (" + f + "/6): examine nails/palms, biopsy." : "Pattern not typical.");
        if (g("pus")) L.push("Bacterial superinfection: swab, antiseptic washes, oral antibiotics.");
        if (f >= 4) L.push("Avoid heat/friction; emollients, topical retinoid/steroid; oral retinoid for widespread disease.");
        if (g("preg") && f >= 4) L.push("Oral retinoids are teratogenic — pregnancy prevention required.");
        return L;
      });
    },
    pxecalc(el, U) {
      build(el, U, "Pseudoxanthoma elasticum", [["abi", "Ankle–brachial index (0 if not done)", "e.g. 0.85"]], [["skin", "Yellow papules on neck/flexures"], ["as", "Angioid streaks"], ["dist", "New visual distortion / central blur"], ["claud", "Claudication"], ["gi", "GI bleeding"], ["preg", "Pregnant"], ["nsaid", "Using aspirin/NSAIDs"]], (v, g) => {
        const b = v("abi"), L = [];
        if (!n(b) || b < 0 || b > 2) return null;
        if (g("skin") && g("as")) L.push("Skin papules + angioid streaks: PXE very likely — confirm with biopsy/ABCC6.");
        else if (g("skin") || g("as")) L.push(g("as") ? "Angioid streaks alone: also consider sickle cell, thalassaemia, Paget disease; skin biopsy." : "Typical skin: fundoscopy and biopsy.");
        else L.push("Select findings.");
        if (g("dist")) L.push("URGENT ophthalmology: possible CNV — anti-VEGF.");
        if (b > 0 && b < 0.9) L.push("ABI " + b + ": peripheral artery disease — risk factor control, exercise, cilostazol.");
        else if (g("claud") && b === 0) L.push("Claudication: measure ABI.");
        if (g("gi")) L.push("GI bleeding: endoscopy.");
        if (g("nsaid")) L.push("Review aspirin/NSAIDs — bleeding risk.");
        if (g("preg")) L.push("Pregnancy: screen for active CNV.");
        return L;
      });
    }
  });
})();
