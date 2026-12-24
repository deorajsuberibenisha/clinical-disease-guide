/* N-315 calculators: csarcalc, kouniscalc, ciedcalc, rrpcalc, jnacalc. Sources on each page (HRS/European CS consensus, Kounis reviews, EHRA CIED 2020, RRP reviews, JNA reviews). */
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
    csarcalc(el, U) {
      build(el, U, "Cardiac sarcoid tool", [["age", "Age (years)", "e.g. 45"], ["ef", "LVEF (%)", "e.g. 45"]], [["avb", "High-grade AV block"], ["vt", "Sustained VT"], ["extra", "Known extracardiac sarcoidosis"], ["lge", "Patchy LGE on CMR"], ["pet", "Focal FDG uptake on PET"], ["syncope", "Unexplained syncope"]], (v, g) => {
        const a = v("age"), e = v("ef"), L = [];
        if (!n(a) || a < 10 || a > 100 || !n(e) || e < 5 || e > 85) return null;
        if ((g("avb") && a < 60) || g("vt") || (g("extra") && (g("syncope") || e < 50))) L.push("High suspicion: CMR, then FDG-PET (with dietary prep).");
        if (g("lge") && g("pet")) L.push("Imaging consistent with active cardiac sarcoidosis" + (g("extra") ? " (probable by HRS criteria)." : " — seek tissue (extracardiac or EMB)."));
        if (g("pet")) L.push("Active inflammation: prednisolone + early methotrexate; repeat PET 3–6 months.");
        const icd = g("vt") || e <= 35 || (e < 50 && g("lge")) || (g("avb") && g("lge"));
        if (icd) L.push("ICD indicated/strongly considered (VT, LVEF " + e + "%, LGE or pacing need).");
        else if (g("avb")) L.push("Pacing needed: consider ICD-capable device.");
        if (e < 50) L.push("Guideline HF therapy.");
        return L;
      });
    },
    kouniscalc(el, U) {
      build(el, U, "Kounis tool", [["sbp", "Systolic BP (mmHg)", "e.g. 95"]], [["allergy", "Allergic reaction/anaphylaxis"], ["ecg", "Ischaemic ECG/raised troponin"], ["cad", "Known CAD (no stent)"], ["stent", "Coronary stent"], ["stemi", "ST elevation persisting"]], (v, g) => {
        const s = v("sbp"), L = [];
        if (!n(s) || s < 30 || s > 260) return null;
        if (!(g("allergy") && g("ecg"))) { L.push("Kounis requires allergic reaction + coronary ischaemia."); return L; }
        const t = g("stent") ? "III" : g("cad") ? "II" : "I";
        L.push("Probable Kounis type " + t + ".");
        L.push(s < 90 ? "Hypotension: IM adrenaline 0.5 mg (avoid IV bolus), fluids; antihistamine, steroid." : "Treat allergy: IM adrenaline if anaphylaxis, antihistamine, steroid.");
        if (t === "I" && s >= 100) L.push("Type I (spasm): GTN/calcium-channel blocker; avoid beta-blockers.");
        if (t !== "I" || g("stemi")) L.push("ACS pathway: aspirin, urgent angiography" + (t === "III" ? " (stent thrombosis)." : "."));
        L.push("Tryptase at 1–2 h; prefer fentanyl over morphine; allergy follow-up.");
        return L;
      });
    },
    ciedcalc(el, U) {
      build(el, U, "CIED infection tool", [["days", "Days since last device procedure", "e.g. 40"]], [["pocket", "Pocket erythema/swelling/discharge"], ["erosion", "Device/lead erosion"], ["bact", "Positive blood cultures"], ["sa", "Staphylococcus aureus"], ["veg", "Lead/valve vegetation on TOE"], ["dep", "Pacing-dependent"], ["superf", "Only superficial incisional (stitch) infection"]], (v, g) => {
        const d = v("days"), L = [];
        if (!n(d) || d < 0 || d > 20000) return null;
        if (g("superf") && !g("pocket") && !g("erosion") && !g("bact")) { L.push("Superficial incisional infection: 7–10 days oral antibiotics, close review (≤ 30 days of procedure)."); return L; }
        const definite = g("pocket") || g("erosion") || g("veg") || (g("bact") && g("sa"));
        if (!definite && g("bact")) L.push("Bacteraemia in device patient: TOE ± FDG-PET; extraction recommended if no other source (especially S. aureus).");
        if (definite) {
          L.push("CIED infection: complete device + lead extraction (pocket: within 2 weeks).");
          L.push(g("veg") ? "CIED endocarditis: 4–6 weeks antibiotics after removal." : g("bact") ? "Bloodstream infection: ≥ 14 days after removal." : "Pocket infection: 10–14 days after removal.");
        }
        L.push("Blood cultures ×3 before antibiotics; empirical vancomycin; never aspirate pocket.");
        if (g("dep")) L.push("Pacing-dependent: temporary/externalised active-fixation pacing bridge.");
        if (definite) L.push("Reimplant after cultures clear — contralateral/leadless/subcutaneous; reassess need.");
        return L;
      });
    },
    rrpcalc(el, U) {
      build(el, U, "RRP tool", [["age", "Age at onset (years)", "e.g. 3"], ["surg", "Surgeries in past 12 months", "e.g. 5"]], [["distal", "Tracheal/pulmonary spread"], ["trach", "Tracheostomy"], ["airway", "Current stridor/airway compromise"], ["vacc", "HPV vaccinated"]], (v, g) => {
        const a = v("age"), s = v("surg"), L = [];
        if (!n(a) || a < 0 || a > 90 || !n(s) || s < 0 || s > 52) return null;
        L.push(a < 12 ? "Juvenile-onset RRP: more aggressive course." : "Adult-onset RRP.");
        if (g("airway")) L.push("Airway compromise: urgent microlaryngoscopy and debulking.");
        if (s >= 4 || g("distal")) L.push("Frequent surgery (" + s + "/year)" + (g("distal") ? " or distal spread" : "") + ": adjuvant therapy — bevacizumab (intralesional/systemic).");
        else L.push("Debulking as needed (microdebrider/laser, preserve normal mucosa).");
        if (g("distal")) L.push("Distal disease: chest CT surveillance; malignancy risk.");
        if (g("trach")) L.push("Tracheostomy present: plan decannulation when feasible (distal spread risk).");
        if (!g("vacc")) L.push("Offer HPV vaccination (adjuvant + prevention).");
        return L;
      });
    },
    jnacalc(el, U) {
      build(el, U, "JNA tool", [["age", "Age (years)", "e.g. 15"]], [["male", "Male"], ["uni", "Unilateral obstruction + recurrent epistaxis"], ["ppf", "Pterygopalatine fossa involvement"], ["itf", "Infratemporal fossa/orbit"], ["skull", "Skull base erosion/intracranial"], ["imaged", "CT/MRI done"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 1 || a > 90) return null;
        if (g("male") && a >= 8 && a <= 25 && g("uni")) L.push("Classic JNA profile — DO NOT biopsy in clinic.");
        if (!g("imaged")) { L.push("Contrast CT + MRI first."); return L; }
        let st = "I";
        if (g("skull")) st = "III"; else if (g("itf")) st = "IIc"; else if (g("ppf")) st = "IIa–b";
        L.push("Approximate Radkowski stage " + st + ".");
        L.push(st === "I" || st === "IIa–b" ? "Endoscopic resection ± preoperative embolisation." : st === "IIc" ? "Extended endoscopic/combined approach; embolisation." : "Skull base team; open/extended approach; radiotherapy if unresectable.");
        L.push("Crossmatch; MRI at 3–6 months for residual.");
        return L;
      });
    }
  });
})();
