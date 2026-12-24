/* N-322 calculators: atccalc, ptcacalc, cbsyncalc, cartcalc, dbacalc. Sources on each page (ATA 2021 ATC, parathyroid carcinoma reviews, Armstrong 2013 CBD criteria, cartilage tumour reviews, DBA consensus 2024). */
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
    atccalc(el, U) {
      build(el, U, "Anaplastic thyroid cancer tool", [["age", "Age (years)", "e.g. 70"]], [["stridor", "Stridor / airway compromise"], ["core", "Core biopsy confirms ATC"], ["braf", "BRAF V600E positive"], ["resect", "Resectable (R0/R1 feasible)"], ["mets", "Distant metastases (IVC)"], ["frail", "Frail / declines aggressive care"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 10 || a > 110) return null;
        if (g("stridor")) L.push("Airway: urgent expert airway team (ENT/anaesthesia); dexamethasone; avoid emergency tracheostomy through tumour if possible.");
        if (!g("core")) { L.push("Fast-track core biopsy with BRAF V600E testing; CT/PET staging within days."); return L; }
        if (g("frail")) L.push("Goals of care: best supportive care is reasonable; palliative care now.");
        else if (g("braf") && (g("mets") || !g("resect"))) L.push("BRAF V600E with IVC/unresectable: dabrafenib + trametinib (ATA 2021).");
        else if (g("resect") && !g("mets")) L.push("Resectable: surgery then adjuvant chemoradiation" + (g("braf") ? " (± neoadjuvant BRAF/MEK — low evidence)." : "."));
        else L.push("BRAF-negative advanced: clinical trial, immunotherapy or chemotherapy; palliative radiotherapy.");
        L.push("Early palliative care involvement in all.");
        return L;
      });
    },
    ptcacalc(el, U) {
      build(el, U, "Parathyroid carcinoma suspicion tool", [["ca", "Corrected calcium (mmol/L)", "e.g. 3.6"], ["pth", "PTH (× upper limit normal)", "e.g. 6"], ["size", "Lesion size (cm)", "e.g. 3"]], [["mass", "Palpable neck mass"], ["both", "Both bone and renal disease"], ["fam", "Jaw tumours / family history (HPT-JT)"], ["recur", "Recurrent hyperparathyroidism after surgery"]], (v, g) => {
        const c = v("ca"), p = v("pth"), s = v("size"), L = [];
        if (!n(c) || c < 1.5 || c > 6 || !n(p) || p < 0 || p > 100 || !n(s) || s < 0 || s > 15) return null;
        const pts = (c >= 3.5 ? 2 : c >= 3 ? 1 : 0) + (p >= 4 ? 2 : p >= 2 ? 1 : 0) + (s >= 3 ? 1 : 0) + (g("mass") ? 2 : 0) + (g("both") ? 1 : 0) + (g("fam") ? 1 : 0) + (g("recur") ? 1 : 0);
        L.push(pts >= 5 ? "High suspicion (" + pts + " pts): avoid FNA; experienced endocrine surgeon for en bloc resection; CDC73 testing." : pts >= 3 ? "Intermediate (" + pts + " pts): careful imaging (4D-CT/sestamibi); surgeon aware of carcinoma risk." : "Low suspicion: likely adenoma — standard parathyroidectomy pathway.");
        if (c >= 3.5) L.push("Severe hypercalcaemia: IV fluids, zoledronic acid; cinacalcet; denosumab if refractory.");
        if (g("fam")) L.push("HPT-JT features: germline CDC73 testing and family screening.");
        return L;
      });
    },
    cbsyncalc(el, U) {
      build(el, U, "Corticobasal syndrome tool", [["age", "Age at onset (years)", "e.g. 65"], ["months", "Symptom duration (months)", "e.g. 24"]], [["asym", "Markedly asymmetric"], ["rigid", "Limb rigidity/akinesia"], ["dyst", "Limb dystonia"], ["myoc", "Limb myoclonus"], ["aprax", "Limb apraxia"], ["sens", "Cortical sensory deficit"], ["alien", "Alien limb"], ["ldopa", "Good levodopa response"]], (v, g) => {
        const a = v("age"), m = v("months"), L = [];
        if (!n(a) || a < 20 || a > 100 || !n(m) || m < 0 || m > 600) return null;
        const motor = ["rigid", "dyst", "myoc"].filter(k => g(k)).length;
        const cort = ["aprax", "sens", "alien"].filter(k => g(k)).length;
        if (g("ldopa")) L.push("Good levodopa response argues against CBS — consider Parkinson's disease.");
        if (m < 6) L.push("Rapid course (< 6 months): exclude CJD, stroke, tumour (MRI DWI, EEG).");
        const prob = !g("ldopa") && g("asym") && motor >= 2 && cort >= 2 && a >= 50;
        const poss = !g("ldopa") && motor >= 1 && cort >= 1;
        L.push(prob ? "Probable CBS pattern (Armstrong): MRI, consider amyloid/tau biomarkers (AD in some)." : poss ? "Possible CBS pattern: MRI, neurology review." : "Pattern not typical of CBS.");
        if (g("myoc")) L.push("Myoclonus: clonazepam or levetiracetam.");
        if (g("dyst")) L.push("Dystonia: botulinum toxin; physio/OT.");
        if (prob || poss) L.push("MDT: physio, OT, SLT, falls, swallow; advance care planning.");
        return L;
      });
    },
    cartcalc(el, U) {
      build(el, U, "Cartilage tumour tool", [["age", "Age (years)", "e.g. 30"], ["cap", "Cartilage cap thickness on MRI (mm; 0 if enchondroma/unknown)", "e.g. 5"]], [["osteo", "Osteochondroma (exostosis)"], ["multi", "Multiple lesions / syndrome (MO, Ollier, Maffucci)"], ["pain", "New pain (not mechanical)"], ["growth", "Growth after skeletal maturity"], ["axial", "Pelvis/shoulder girdle/axial"], ["symp", "Mechanical symptoms / deformity"]], (v, g) => {
        const a = v("age"), c = v("cap"), L = [];
        if (!n(a) || a < 0 || a > 100 || !n(c) || c < 0 || c > 100) return null;
        const adult = a >= 18;
        const flags = (g("pain") ? 1 : 0) + (g("growth") && adult ? 1 : 0) + (g("osteo") && adult && c > 10 ? 1 : 0) + (g("axial") ? 1 : 0);
        if (flags >= 1 && (g("pain") || g("growth") || c > 10)) L.push("Red flags (" + flags + "): suspect chondrosarcoma — MRI/CT, refer bone sarcoma centre (no local biopsy).");
        else L.push(g("osteo") ? "Benign-appearing osteochondroma: observe." : "Benign-appearing enchondroma: observe; X-ray follow-up.");
        if (g("symp")) L.push("Symptomatic/deformity: elective excision.");
        if (g("multi")) L.push("Syndrome: genetic counselling (MO = EXT1/2); periodic surveillance; Ollier/Maffucci 25–30% transformation.");
        return L;
      });
    },
    dbacalc(el, U) {
      build(el, U, "DBA tool", [["age", "Age (months)", "e.g. 3"], ["hb", "Haemoglobin (g/dL)", "e.g. 6"], ["mcv", "MCV (fL)", "e.g. 100"], ["retic", "Reticulocytes (%)", "e.g. 0.2"], ["fer", "Ferritin (µg/L)", "e.g. 400"]], [["anom", "Thumb/craniofacial/cardiac anomaly"], ["eada", "Raised eADA"], ["parvo", "Parvovirus excluded"], ["steroid", "Steroid-responsive (current)"]], (v, g) => {
        const a = v("age"), h = v("hb"), m = v("mcv"), r = v("retic"), f = v("fer"), L = [];
        if (!n(a) || a < 0 || a > 600 || !n(h) || h < 1 || h > 20 || !n(m) || m < 50 || m > 140 || !n(r) || r < 0 || r > 30 || !n(f) || f < 0 || f > 20000) return null;
        const pattern = h < 11 && r < 1 && a < 12;
        if (pattern) L.push("Anaemia with reticulocytopenia in infancy" + (m > 95 ? " (macrocytic)" : "") + ": consider DBA — marrow, eADA, ribosomal gene panel" + (g("parvo") ? "." : "; exclude parvovirus/TEC."));
        if (g("anom") || g("eada")) L.push("Supportive features present (anomalies/eADA).");
        if (h < 9) L.push("Transfuse to keep pre-transfusion Hb 9–10 g/dL.");
        if (a < 12) L.push("< 12 months: transfusion rather than steroids.");
        else if (!g("steroid")) L.push("≥ 12 months: steroid trial (maintenance ≤ 0.3 mg/kg/day prednisone).");
        if (f >= 1000) L.push("Ferritin " + f + ": start/intensify iron chelation.");
        L.push("Consider HSCT (matched donor; test sibling); lifelong cancer surveillance.");
        return L;
      });
    }
  });
})();
