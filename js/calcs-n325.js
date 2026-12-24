/* N-325 calculators: insulinomacalc, ladacalc, cadcalc, vaacalc, sbtcalc. Sources on each page (MSD/Endotext insulinoma, LADA consensus 2020, CAD reviews, SVS 2020 visceral aneurysms, small bowel cancer reviews). */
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
    insulinomacalc(el, U) {
      build(el, U, "Hypoglycaemia (insulinoma) tool", [["glu", "Plasma glucose at symptoms (mmol/L)", "e.g. 2.5"], ["ins", "Insulin (pmol/L)", "e.g. 40"], ["cpep", "C-peptide (nmol/L)", "e.g. 0.4"], ["pro", "Proinsulin (pmol/L)", "e.g. 10"]], [["su", "Sulfonylurea/meglitinide screen positive"], ["relief", "Symptoms relieved by glucose"], ["diab", "Has diabetes / access to insulin"]], (v, g) => {
        const gl = v("glu"), i = v("ins"), c = v("cpep"), p = v("pro"), L = [];
        if (!n(gl) || gl < 0.5 || gl > 30 || !n(i) || i < 0 || i > 10000 || !n(c) || c < 0 || c > 20 || !n(p) || p < 0 || p > 1000) return null;
        if (gl >= 3.0) { L.push("Glucose ≥ 3.0 mmol/L: not hypoglycaemic — continue supervised fast or repeat during symptoms."); return L; }
        L.push(g("relief") ? "Whipple triad satisfied." : "Document symptom relief with glucose (Whipple triad).");
        const hyperIns = i >= 18;
        if (!hyperIns) L.push("Insulin suppressed: non-insulin-mediated — consider adrenal insufficiency, liver failure, sepsis, IGF-2 tumour.");
        else if (c < 0.2) L.push("High insulin, low C-peptide: exogenous insulin" + (g("diab") ? " (access present)." : "."));
        else if (g("su")) L.push("Endogenous insulin with positive sulfonylurea screen: secretagogue ingestion.");
        else if (p >= 5) L.push("Endogenous hyperinsulinism (insulin ≥ 18 pmol/L, C-peptide ≥ 0.2, proinsulin ≥ 5): insulinoma likely — EUS / GLP-1R PET; check insulin antibodies; MEN1 screen.");
        else L.push("Equivocal: repeat, check insulin antibodies; specialist review.");
        return L;
      });
    },
    ladacalc(el, U) {
      build(el, U, "LADA tool", [["age", "Age (years)", "e.g. 40"], ["cp", "Random C-peptide (nmol/L)", "e.g. 0.5"], ["egfr", "eGFR", "e.g. 90"]], [["gad", "GAD (or other islet) antibody positive"], ["cvd", "Cardiovascular disease"], ["ketone", "Ketones raised / unwell"]], (v, g) => {
        const a = v("age"), c = v("cp"), e = v("egfr"), L = [];
        if (!n(a) || a < 18 || a > 110 || !n(c) || c < 0 || c > 10 || !n(e) || e < 0 || e > 200) return null;
        if (g("ketone")) L.push("Ketosis: assess for DKA; insulin now.");
        if (!g("gad")) { L.push("Antibody negative: manage as type 2 (consider MODY if young, family history)."); return L; }
        L.push("LADA (antibody positive). Avoid sulfonylureas.");
        if (c < 0.3) L.push("C-peptide < 0.3: multiple-dose insulin (type 1 regimen).");
        else if (c <= 0.7) L.push("C-peptide 0.3–0.7 (grey zone): insulin (basal) + metformin" + (e >= 30 ? "" : " (avoid metformin if eGFR < 30)") + "; add DPP-4i/GLP-1 RA" + (g("cvd") ? " — GLP-1 RA/SGLT2i for CVD (SGLT2i: ketone caution)." : "."));
        else L.push("C-peptide > 0.7: modified type 2 algorithm (metformin first" + (g("cvd") ? "; GLP-1 RA for CVD" : "") + "); recheck C-peptide yearly.");
        L.push("Screen TSH and coeliac serology.");
        return L;
      });
    },
    cadcalc(el, U) {
      build(el, U, "Cold agglutinin tool", [["hb", "Haemoglobin (g/L)", "e.g. 95"], ["titre", "Cold agglutinin titre (reciprocal)", "e.g. 512"], ["ldh", "LDH (× upper limit)", "e.g. 1.5"]], [["c3d", "DAT C3d positive"], ["igg", "DAT IgG strongly positive"], ["cold", "Cold-induced acrocyanosis"], ["infect", "Recent Mycoplasma/EBV/COVID"], ["sympt", "Transfusion need or disabling fatigue"]], (v, g) => {
        const h = v("hb"), t = v("titre"), l = v("ldh"), L = [];
        if (!n(h) || h < 20 || h > 200 || !n(t) || t < 0 || t > 1000000 || !n(l) || l < 0 || l > 50) return null;
        const haem = l > 1 || h < 120;
        if (g("igg") && !g("c3d")) L.push("IgG DAT pattern: warm AIHA — steroids are first line there.");
        else if (g("c3d") && t >= 64 && haem) L.push("Consistent with cold agglutinin " + (g("infect") ? "syndrome (secondary — usually self-limiting; treat cause)." : "disease: SPEP/immunofixation, marrow for clonal B cells."));
        else L.push("Criteria incomplete: repeat DAT and titre with sample kept at 37 °C.");
        L.push("Cold avoidance; warmed blood and IV fluids; folic acid. No corticosteroids.");
        if (g("sympt") || h < 80) L.push("Symptomatic: rituximab ± bendamustine; complement inhibitor (sutimlimab) as rescue/alternative.");
        return L;
      });
    },
    vaacalc(el, U) {
      build(el, U, "Visceral aneurysm tool", [["size", "Diameter (cm)", "e.g. 2"], ["growth", "Growth (mm/year)", "e.g. 0"]], [["pseudo", "Pseudoaneurysm"], ["splenic", "Splenic artery"], ["fertile", "Woman of childbearing potential"], ["sympt", "Symptomatic / pain"], ["rupt", "Rupture / haemodynamic instability"], ["frail", "High surgical risk / limited life expectancy"]], (v, g) => {
        const s = v("size"), gr = v("growth"), L = [];
        if (!n(s) || s < 0 || s > 30 || !n(gr) || gr < 0 || gr > 100) return null;
        if (g("rupt")) { L.push("Rupture: resuscitate; emergency embolisation or surgery (ligation ± splenectomy)."); return L; }
        let treat = false, why = "";
        if (g("pseudo")) { treat = true; why = "pseudoaneurysm (any size)"; }
        else if (g("splenic") && g("fertile")) { treat = true; why = "splenic true aneurysm in woman of childbearing potential"; }
        else if (g("sympt")) { treat = true; why = "symptomatic"; }
        else if (s > 3 || gr >= 5) { treat = true; why = s > 3 ? "> 3 cm" : "enlarging"; }
        if (treat && g("frail") && !g("pseudo") && !g("sympt")) L.push("Meets threshold (" + why + ") but high risk: individualise; surveillance acceptable.");
        else if (treat) L.push("Repair indicated (" + why + "): endovascular first line if anatomy suitable.");
        else L.push("Small, stable, asymptomatic: CTA surveillance every 1–3 years.");
        return L;
      });
    },
    sbtcalc(el, U) {
      build(el, U, "Small bowel tumour tool", [["age", "Age (years)", "e.g. 65"], ["hb", "Haemoglobin (g/L)", "e.g. 100"]], [["ida", "Iron deficiency, normal OGD + colonoscopy"], ["obst", "Obstructive symptoms / stricture"], ["flush", "Flushing/diarrhoea (carcinoid)"], ["crohn", "Crohn's disease"], ["coeliac", "Coeliac disease"], ["mass", "Mass/intussusception on imaging"]], (v, g) => {
        const a = v("age"), h = v("hb"), L = [];
        if (!n(a) || a < 1 || a > 110 || !n(h) || h < 20 || h > 200) return null;
        if (g("mass")) L.push("Mass/adult intussusception: assume tumour — surgical/MDT referral.");
        if (g("ida")) L.push(g("obst") ? "Obscure bleeding + obstruction: CT/MR enterography; avoid capsule (retention risk); enteroscopy." : "Obscure bleeding: capsule endoscopy (or CT enterography if > 50 y/ risk) then enteroscopy for biopsy.");
        else if (g("obst")) L.push("Obstructive symptoms: CT/MR enterography.");
        if (g("flush")) L.push("Carcinoid features: urinary 5-HIAA, chromogranin, liver imaging; NET pathway (octreotide).");
        if (g("crohn")) L.push("Crohn's: new/refractory stricture may hide adenocarcinoma.");
        if (g("coeliac")) L.push("Coeliac: lymphoma/adenocarcinoma risk if refractory symptoms.");
        if (h < 100) L.push("Hb " + h + ": iron replacement while investigating.");
        if (!L.length) L.push("No red flags entered: small bowel tumour unlikely.");
        return L;
      });
    }
  });
})();
