/* N-331 calculators: enktlcalc, ptclcalc, burkittcalc, plasmacalc, ptpcalc. Sources on each page (ENKTL reviews, PTCL/ECHELON-2, Burkitt reviews, plasmacytoma cohorts, PTP reviews). */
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
    enktlcalc(el, U) {
      build(el, U, "NK/T-cell lymphoma pathway tool", [["age", "Age (years)", "e.g. 50"], ["ferr", "Ferritin (µg/L)", "e.g. 400"]], [["confirmed", "Biopsy confirms ENKTL (EBER+)"], ["localised", "Localised (stage I–II)"], ["ebv", "Detectable plasma EBV DNA"], ["fever", "Persistent fever + cytopenias"], ["frail", "Frail / elderly"]], (v, g) => {
        const a = v("age"), f = v("ferr"), L = [];
        if (!n(a) || a < 1 || a > 110 || !n(f) || f < 0 || f > 200000) return null;
        if (!g("confirmed")) { L.push("Not confirmed: deep, generous (repeat if necrotic) biopsy with CD56, cytotoxic markers, EBER."); return L; }
        if (g("fever") && f >= 3000) L.push("Fever, cytopenias, ferritin " + f + ": evaluate for HLH urgently (HScore).");
        L.push(g("localised") ? "Localised: radiotherapy + asparaginase-based non-anthracycline chemotherapy (" + (g("frail") || a >= 70 ? "P-GemOx-type, less toxic" : "SMILE then RT, or P-GemOx") + ")." : "Advanced: asparaginase-based chemotherapy (specialist); consider transplant if fit.");
        if (g("ebv")) L.push("Plasma EBV DNA detectable: adverse prognosis — monitor during/after therapy.");
        return L;
      });
    },
    ptclcalc(el, U) {
      build(el, U, "PTCL pathway tool (IPI-based)", [["age", "Age (years)", "e.g. 62"], ["ecog", "ECOG performance status (0–4)", "e.g. 1"], ["extra", "Extranodal sites (number)", "e.g. 1"]], [["ldh", "LDH above normal"], ["stage", "Stage III–IV"], ["alcl", "ALCL subtype"], ["alk", "ALK positive"], ["cd30", "CD30 ≥ 10%"]], (v, g) => {
        const a = v("age"), e = v("ecog"), x = v("extra"), L = [];
        if (!n(a) || a < 1 || a > 110 || !n(e) || e < 0 || e > 4 || !n(x) || x < 0 || x > 20) return null;
        const ipi = (a > 60 ? 1 : 0) + (e >= 2 ? 1 : 0) + (x > 1 ? 1 : 0) + (g("ldh") ? 1 : 0) + (g("stage") ? 1 : 0);
        L.push("IPI " + ipi + "/5 (" + (ipi <= 1 ? "low" : ipi === 2 ? "low-intermediate" : ipi === 3 ? "high-intermediate" : "high") + ").");
        if (g("alcl") || g("cd30")) L.push("CD30+/ALCL: brentuximab vedotin-CHP (ECHELON-2).");
        else L.push("CD30-negative PTCL-NOS/AITL: CHOP-based therapy or clinical trial.");
        if (g("alcl") && g("alk") && ipi < 2) L.push("ALK+ ALCL, low IPI: good prognosis — ASCT in first remission not routinely needed.");
        else if (a < 70 && e < 2) L.push("Fit: consider autologous transplant in first complete remission.");
        return L;
      });
    },
    burkittcalc(el, U) {
      build(el, U, "Burkitt tumour lysis risk tool", [["ldh", "LDH (× upper limit of normal)", "e.g. 3"], ["urate", "Uric acid (µmol/L)", "e.g. 450"], ["k", "Potassium (mmol/L)", "e.g. 4.8"], ["cr", "Creatinine (µmol/L)", "e.g. 90"]], [["bulky", "Bulky disease (≥ 10 cm)"], ["hiv", "HIV positive"], ["cns", "CNS/CSF involvement"], ["child", "Child"]], (v, g) => {
        const l = v("ldh"), u = v("urate"), k = v("k"), c = v("cr"), L = [];
        if (!n(l) || l < 0 || l > 50 || !n(u) || u < 0 || u > 3000 || !n(k) || k < 1 || k > 10 || !n(c) || c < 10 || c > 2000) return null;
        const lab = (u >= 476 ? 1 : 0) + (k >= 6 ? 1 : 0) + (c > (g("child") ? 100 : 133) ? 1 : 0);
        L.push("Burkitt lymphoma is HIGH tumour-lysis risk by itself" + (l >= 2 || g("bulky") ? " (LDH/bulk raise it further)." : "."));
        if (lab >= 2) L.push("≥ 2 lab abnormalities: laboratory TLS — rasburicase, aggressive fluids, cardiac monitoring, nephrology for dialysis readiness.");
        else L.push("Prevent: IV hydration ~3 L/m²/day, rasburicase (or allopurinol if unavailable/G6PD deficient), electrolytes 6–8-hourly.");
        if (k >= 6) L.push("Potassium " + k + ": treat hyperkalaemia now (ECG).");
        if (g("cns")) L.push("CNS disease: intensified CNS-directed therapy.");
        else L.push("CNS prophylaxis (intrathecal) with chemotherapy.");
        if (g("hiv")) L.push("HIV: continue/start ART; DA-EPOCH-R option with CNS augmentation.");
        return L;
      });
    },
    plasmacalc(el, U) {
      build(el, U, "Plasmacytoma criteria/risk tool", [["size", "Lesion size (cm)", "e.g. 4"], ["bmpc", "Clonal marrow plasma cells (%)", "e.g. 0"]], [["single", "Single lesion on MRI/PET"], ["crab", "CRAB feature (hypercalcaemia, renal, anaemia, other bone lesions)"], ["bone", "Bone (not extramedullary)"], ["persist", "Paraprotein persists ≥ 1 year after RT"], ["neuro", "Neurological deficit (spinal)"]], (v, g) => {
        const s = v("size"), b = v("bmpc"), L = [];
        if (!n(s) || s < 0 || s > 40 || !n(b) || b < 0 || b > 100) return null;
        if (g("neuro")) L.push("Neurological deficit: cord compression pathway — dexamethasone, urgent MRI, surgery/RT.");
        if (g("crab") || !g("single") || b >= 10) { L.push("Not solitary (CRAB, multiple lesions or marrow ≥ 10%): manage as myeloma."); return L; }
        L.push(b > 0 ? "Solitary plasmacytoma with minimal marrow involvement (higher progression risk)." : "Solitary plasmacytoma criteria met.");
        L.push("Radiotherapy (~40–50 Gy) to the lesion.");
        const risk = (g("bone") ? 1 : 0) + (s >= 5 ? 1 : 0) + (g("persist") ? 1 : 0) + (b > 0 ? 1 : 0);
        L.push(risk + " progression risk factor(s); SPEP/FLC every 3–6 months lifelong.");
        return L;
      });
    },
    ptpcalc(el, U) {
      build(el, U, "Post-transfusion purpura tool", [["days", "Days since transfusion", "e.g. 7"], ["plt", "Platelets (×10⁹/L)", "e.g. 8"]], [["female", "Woman with previous pregnancies / prior transfusion"], ["heparin", "Received heparin in last 14 days"], ["dic", "Abnormal coagulation (PT/fibrinogen)"], ["schist", "Schistocytes on film"], ["bleed", "Active bleeding"]], (v, g) => {
        const d = v("days"), p = v("plt"), L = [];
        if (!n(d) || d < 0 || d > 60 || !n(p) || p < 0 || p > 1500) return null;
        if (p >= 100) { L.push("Platelets " + p + ": PTP unlikely."); return L; }
        if (g("schist")) L.push("Schistocytes: exclude TTP urgently (ADAMTS13); do not transfuse platelets unless life-threatening bleed.");
        if (g("dic")) L.push("Coagulopathy: consider DIC — treat cause.");
        if (g("heparin")) L.push("Recent heparin: calculate 4T score, test for HIT; stop heparin if intermediate/high.");
        const fit = d >= 4 && d <= 14 && p < 50;
        L.push(fit ? "Timing and severity fit PTP" + (g("female") ? " (sensitised patient)" : "") + ": send HPA antibodies; give IVIG 2 g/kg over 2–5 days; report to haemovigilance." : "Timing/count less typical of PTP — look for other causes.");
        if (g("bleed") && p < 20) L.push("Active bleeding: HPA-1a-negative platelets if available; tranexamic acid.");
        return L;
      });
    }
  });
})();
