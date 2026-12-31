/* N-407 calculators: glucacalc, dcscalc, porocalc, eedcalc, apdcalc */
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
    glucacalc(el, U) {
      build(el, U, "Glucagonoma", [["glu", "Fasting glucagon (pg/mL)", "e.g. 1200"], ["egfr", "eGFR (mL/min/1.73m²)", "e.g. 80"]], [["nme", "Necrolytic migratory erythema (biopsy-consistent)"], ["dm", "New/worsening diabetes"], ["wt", "Weight loss"], ["anaem", "Anaemia"], ["vte", "Venous thrombosis"], ["mass", "Pancreatic mass on imaging"], ["liver", "Cirrhosis/coeliac/pancreatitis"]], (v, g) => {
        const gl = v("glu"), e = v("egfr"), L = [];
        if (!n(gl) || gl < 1 || gl > 100000 || !n(e) || e < 1 || e > 200) return null;
        const f = ["nme", "dm", "wt", "anaem", "vte"].filter(k => g(k)).length;
        if (gl > 1000) L.push("Glucagon " + gl + " pg/mL: strongly suggests glucagonoma.");
        else if (gl > 200) L.push("Glucagon " + gl + " pg/mL: moderately raised" + (e < 30 ? " — renal failure can cause this." : " — consider fasting, stress, pancreatitis.") );
        else L.push("Glucagon normal.");
        if (gl <= 1000 && g("nme") && g("liver")) L.push("NME without high glucagon and liver/gut disease: pseudoglucagonoma.");
        if (g("mass") || gl > 1000) L.push("Stage: CT, EUS, DOTATATE PET; screen for MEN1; refer for resection.");
        else if (f >= 2) L.push(f + "/5 features: CT pancreas.");
        if (gl > 1000 || g("mass")) L.push("Thromboprophylaxis; octreotide/lanreotide for symptoms (watch glucose); zinc and amino acids for rash.");
        return L;
      });
    },
    dcscalc(el, U) {
      build(el, U, "Dissecting cellulitis of scalp", [["nod", "Number of active nodules/abscesses", "e.g. 4"], ["mon", "Months of disease", "e.g. 12"]], [["sinus", "Interconnecting sinus tracts"], ["alop", "Scarring alopecia"], ["fungal", "Positive fungal culture"], ["hs", "Hidradenitis/acne conglobata/pilonidal"], ["fail", "Relapsed after antibiotics"], ["iso_fail", "Failed/relapsed after isotretinoin"], ["ulcer", "Chronic non-healing ulcer"]], (v, g) => {
        const nd = v("nod"), m = v("mon"), L = [];
        if (!n(nd) || nd < 0 || nd > 100 || !n(m) || m < 0 || m > 600) return null;
        if (g("fungal")) { L.push("Positive fungal culture: treat as kerion/tinea capitis."); return L; }
        const sev = (nd >= 5 || g("sinus")) ? (g("alop") ? "severe" : "moderate") : (nd > 0 ? "mild" : "inactive");
        L.push("Severity: " + sev + " (" + nd + " active lesions).");
        if (sev === "inactive") L.push("Inactive: maintenance and laser hair removal to prevent relapse.");
        else if (g("iso_fail")) L.push("Isotretinoin failure: TNF inhibitor (adalimumab), TB screen; laser or excision.");
        else if (g("fail") || sev !== "mild") L.push("Isotretinoin 0.5–1 mg/kg/day ≥ 4–6 months (specialist).");
        else L.push("Doxycycline 100 mg twice daily ± intralesional steroid.");
        if (g("hs")) L.push("Follicular occlusion disease: treat all sites; consider adalimumab.");
        if (g("ulcer") || m > 120) L.push((g("ulcer") ? "Non-healing ulcer" : "Long-standing disease") + ": biopsy suspicious areas (SCC).");
        return L;
      });
    },
    porocalc(el, U) {
      build(el, U, "Porokeratosis risk", [["age", "Age (years)", "e.g. 55"], ["size", "Largest lesion diameter (cm)", "e.g. 1"], ["yrs", "Years present", "e.g. 10"]], [["linear", "Linear variant"], ["immuno", "Immunosuppressed/transplant"], ["nodule", "Nodule, ulcer or bleeding in lesion"], ["many", "Many lesions (DSAP)"], ["confirmed", "Biopsy-confirmed"]], (v, g) => {
        const a = v("age"), s = v("size"), y = v("yrs"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(s) || s <= 0 || s > 100 || !n(y) || y < 0 || y > 100) return null;
        if (g("nodule")) L.push("Nodule/ulcer: biopsy or excise — exclude SCC.");
        let r = 0; if (g("linear")) r += 2; if (g("immuno")) r += 2; if (s >= 5) r++; if (y >= 10) r++; if (a >= 60) r++;
        L.push("Malignancy risk factors: " + r + " → " + (r >= 3 ? "higher risk: skin review every 6 months." : "standard: yearly review."));
        if (!g("confirmed")) L.push("Confirm with dermoscopy/biopsy of edge.");
        L.push(g("many") ? "DSAP: sun protection, topical lovastatin 2% ± cholesterol twice daily." : "Localised: cryotherapy, 5-FU, PDT or excision.");
        return L;
      });
    },
    eedcalc(el, U) {
      build(el, U, "Erythema elevatum diutinum", [["months", "Duration (months)", "e.g. 6"], ["hb", "Haemoglobin (g/L)", "e.g. 130"]], [["bx", "Biopsy: LCV/EED"], ["iga", "IgA paraprotein"], ["hiv", "HIV positive"], ["coeliac", "Coeliac serology positive"], ["g6pd", "G6PD deficient"], ["fib", "Firm fibrotic nodules"]], (v, g) => {
        const m = v("months"), h = v("hb"), L = [];
        if (!n(m) || m < 0 || m > 600 || !n(h) || h < 30 || h > 220) return null;
        if (!g("bx")) L.push("Biopsy extensor lesion to confirm.");
        else L.push("EED confirmed.");
        if (g("iga")) L.push("IgA paraprotein: haematology — exclude myeloma/MPD.");
        if (g("hiv")) L.push("HIV: start/optimise ART — lesions may resolve.");
        if (g("coeliac")) L.push("Coeliac: gluten-free diet.");
        if (!g("iga") && !g("hiv") && !g("coeliac")) L.push("Screen: SPEP/immunofixation, HIV, coeliac, hepatitis, ANCA.");
        if (g("g6pd")) L.push("G6PD deficient: avoid dapsone — colchicine or tetracycline/niacinamide.");
        else L.push("Dapsone 50–150 mg/day (after G6PD test)" + (h < 110 ? "; Hb " + h + " — caution, haemolysis." : ".") + " FBC monitoring.");
        if (g("fib")) L.push("Fibrotic nodules respond poorly: intralesional steroid or excision.");
        return L;
      });
    },
    apdcalc(el, U) {
      build(el, U, "Acquired perforating dermatosis", [["itch", "Itch score (0–10)", "e.g. 8"], ["hba1c", "HbA1c (%)", "e.g. 8.5"], ["phos", "Phosphate (mmol/L)", "e.g. 2.1"]], [["dial", "On dialysis"], ["plug", "Papules with central keratotic plug"], ["koeb", "Lesions along scratch lines"], ["bx", "Biopsy confirms perforation"], ["burrow", "Burrows or family itching"]], (v, g) => {
        const i = v("itch"), a = v("hba1c"), p = v("phos"), L = [];
        if (!n(i) || i < 0 || i > 10 || !n(a) || a < 3 || a > 20 || !n(p) || p < 0.2 || p > 6) return null;
        if (g("burrow")) { L.push("Burrows/family itch: treat scabies first."); return L; }
        const f = ["plug", "koeb", "bx"].filter(k => g(k)).length;
        L.push(g("bx") || f >= 2 ? "Acquired perforating dermatosis likely." : "Possible APD: biopsy a typical papule.");
        if (a > 8) L.push("HbA1c " + a + "%: improve glycaemic control.");
        if (p > 1.8) L.push("Phosphate " + p + ": optimise binders/dialysis (itch).");
        if (i >= 7) L.push("Severe itch: emollients, " + (g("dial") ? "gabapentin 100–300 mg after dialysis" : "gabapentin (renal dose)") + ", NB-UVB.");
        else if (i > 0) L.push("Emollients, antihistamine, potent topical steroid to papules.");
        L.push("Topical retinoid/keratolytic; consider doxycycline or allopurinol if refractory.");
        return L;
      });
    }
  });
})();
