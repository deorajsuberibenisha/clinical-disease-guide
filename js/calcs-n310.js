/* N-310 calculators: ahacalc, opcalc, evanscalc, lglcalc, diaphcalc. Sources on each page (Tiede 2020 AHA, COP relapse series, Evans consensus 2024, LGL reviews, diaphragm reviews). */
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
    ahacalc(el, U) {
      build(el, U, "AHA tool", [["aptt", "APTT ratio (patient/control)", "e.g. 2.1"], ["f8", "FVIII level (%)", "e.g. 3"], ["bu", "Inhibitor titre (BU/mL; 0 if not done)", "e.g. 12"]], [["bleed", "Active major bleeding"], ["pt", "PT normal"], ["anticoag", "On heparin/DOAC"], ["post", "Postpartum"], ["la", "Lupus anticoagulant positive"]], (v, g) => {
        const a = v("aptt"), f = v("f8"), b = v("bu"), L = [];
        if (![a, f, b].every(n) || a < 0.5 || a > 10 || f < 0 || f > 300 || b < 0 || b > 10000) return null;
        if (g("anticoag")) L.push("Exclude anticoagulant effect (heparin/DOAC) first.");
        if (a > 1.2 && g("pt") && f < 50) L.push("Isolated prolonged APTT + low FVIII (" + f + "%): " + (b > 0.6 ? "inhibitor " + b + " BU — acquired haemophilia A." : "test Bethesda inhibitor urgently."));
        else if (a > 1.2) L.push("Prolonged APTT: mixing study, FVIII/IX/XI, LA, VWF.");
        else L.push("APTT normal — AHA unlikely.");
        if (g("la")) L.push("LA positive does not exclude AHA.");
        if ((b > 0.6 || (f < 50 && g("pt"))) && a > 1.2 && !g("anticoag")) {
          if (g("bleed")) L.push("Major bleeding: bypassing agent (rFVIIa/aPCC) or porcine FVIII — haematology NOW; FVIII level does not predict bleed risk.");
          L.push("Start immunosuppression (prednisolone ± cyclophosphamide/rituximab); avoid IM injections/procedures; malignancy screen.");
          if (g("post")) L.push("Postpartum: often remits; consider breastfeeding with drug choice.");
        }
        return L;
      });
    },
    opcalc(el, U) {
      build(el, U, "OP tool", [["wt", "Weight (kg)", "e.g. 65"], ["maint", "Current prednisolone (mg/day; 0 if none)", "e.g. 0"]], [["abx", "Failed ≥ 1 antibiotic course"], ["ct", "Patchy migratory/peripheral consolidation or reversed halo"], ["tbneg", "TB/infection excluded"], ["drug", "On amiodarone/MTX/nitrofurantoin/checkpoint inhibitor"], ["ctd", "Features of connective tissue disease"], ["relapse", "Relapse on taper"]], (v, g) => {
        const w = v("wt"), m = v("maint"), L = [];
        if (!n(w) || w < 20 || w > 250 || !n(m) || m < 0 || m > 200) return null;
        if (g("abx") && g("ct")) L.push("Organising pneumonia pattern likely.");
        else L.push("Consider OP if CT pattern and antibiotic failure.");
        if (!g("tbneg")) L.push("Exclude TB/infection and malignancy (sputum, BAL ± biopsy) BEFORE steroids.");
        if (g("drug")) L.push("Stop causative drug.");
        if (g("ctd")) L.push("Screen ANA, RF/CCP, myositis antibodies — secondary OP.");
        if (g("tbneg") && m === 0) L.push("Prednisolone ~" + Math.round(w * 0.5) + "–" + Math.round(w * 0.75) + " mg/day (0.5–0.75 mg/kg) tapering over 6–12 months.");
        if (g("relapse")) L.push(m < 5 ? "Relapse on " + m + " mg/day: increase (~20 mg) and keep maintenance ≥ 5 mg/day longer." : "Relapse: increase dose; consider steroid-sparing agent.");
        return L;
      });
    },
    evanscalc(el, U) {
      build(el, U, "Evans tool", [["hb", "Haemoglobin (g/L)", "e.g. 75"], ["plt", "Platelets (×10⁹/L)", "e.g. 15"], ["age", "Age (years)", "e.g. 30"]], [["dat", "DAT positive"], ["haem", "Haemolysis (↑LDH, ↓haptoglobin, ↑retics)"], ["schisto", "Schistocytes on film"], ["bleed", "Active bleeding"], ["nodes", "Lymphadenopathy/splenomegaly"], ["refract", "Failed steroids"]], (v, g) => {
        const h = v("hb"), p = v("plt"), a = v("age"), L = [];
        if (![h, p, a].every(n) || h < 20 || h > 200 || p < 0 || p > 1500 || a < 0 || a > 110) return null;
        if (g("schisto")) { L.push("Schistocytes: TTP/HUS/DIC — urgent ADAMTS13, haematology; not Evans."); return L; }
        if (g("dat") && g("haem") && p < 100) L.push("Evans syndrome (wAIHA + ITP) likely.");
        else L.push("Criteria incomplete: need DAT+ haemolysis and immune thrombocytopenia.");
        L.push("Secondary screen: " + (a < 18 ? "immunoglobulins, lymphocyte subsets/ALPS (double-negative T cells)." : "ANA, CT for lymphoma, flow cytometry (CLL), HIV/HCV."));
        if (g("nodes")) L.push("Lymphadenopathy: " + (a < 18 ? "ALPS/PID" : "lymphoma/CLL") + " work-up.");
        if (g("bleed") || p < 20) L.push("Platelets " + p + (g("bleed") ? " + bleeding" : "") + ": IVIG + steroids.");
        if (h < 70) L.push("Hb " + h + ": transfuse if symptomatic (crossmatch difficult — warn lab).");
        L.push(g("refract") ? "Second line: rituximab; then TPO-RA, sirolimus, MMF, ciclosporin." : "First line: prednisolone 1 mg/kg.");
        return L;
      });
    },
    lglcalc(el, U) {
      build(el, U, "LGL tool", [["lgl", "LGL count (×10⁹/L)", "e.g. 2.5"], ["anc", "Neutrophils (×10⁹/L)", "e.g. 0.4"], ["hb", "Haemoglobin (g/L)", "e.g. 110"]], [["clonal", "Clonal on TCR/flow"], ["inf", "Recurrent infections"], ["tx", "Transfusion-dependent"], ["ra", "Rheumatoid arthritis"], ["viral", "Recent viral infection/transplant"]], (v, g) => {
        const l = v("lgl"), a = v("anc"), h = v("hb"), L = [];
        if (![l, a, h].every(n) || l < 0 || l > 100 || a < 0 || a > 50 || h < 20 || h > 200) return null;
        if (!g("clonal")) L.push(l >= 2 ? "LGL " + l + " — flow cytometry + TCR clonality." : "LGL " + l + " — test clonality if unexplained cytopenia.");
        else L.push("Clonal LGL proliferation — LGL leukaemia" + (g("ra") ? " (RA overlap/Felty spectrum)." : "."));
        if (g("viral")) L.push("Reactive expansion possible: repeat in 6 months.");
        const treat = a < 0.5 || (a < 1.5 && g("inf")) || g("tx") || h < 90;
        if (g("clonal")) L.push(treat ? "Treatment indicated: methotrexate (± prednisone), or cyclophosphamide/ciclosporin; G-CSF short-term for infection." : "No treatment indication: observe, FBC 3–6 monthly.");
        return L;
      });
    },
    diaphcalc(el, U) {
      build(el, U, "Diaphragm tool", [["up", "Upright FVC (L)", "e.g. 3.0"], ["sup", "Supine FVC (L)", "e.g. 2.4"]], [["ortho", "Orthopnoea"], ["cxr", "Elevated hemidiaphragm on CXR"], ["surg", "Recent cardiac/neck surgery or nerve block"], ["neuro", "Known neuromuscular disease"], ["hyper", "Morning headache/somnolence or raised CO₂"]], (v, g) => {
        const u = v("up"), s = v("sup"), L = [];
        if (!n(u) || !n(s) || u <= 0 || u > 10 || s <= 0 || s > 10) return null;
        const fall = Math.round((u - s) / u * 100);
        L.push("Supine fall " + fall + "%.");
        if (fall >= 30 || (g("ortho") && fall >= 25)) L.push("Suggests bilateral diaphragm weakness: blood gas, sleep study, neuro work-up; nocturnal NIV likely.");
        else if (fall >= 15 || g("cxr")) L.push("Consistent with unilateral weakness: confirm with ultrasound/sniff test; usually no treatment.");
        else L.push("Normal supine change (< 15%).");
        if (g("surg")) L.push("Phrenic injury: often recovers over months — observe; plication if persistent symptomatic.");
        if (g("hyper")) L.push("Hypoventilation features: urgent NIV assessment.");
        if (g("neuro")) L.push("Neuromuscular disease: regular FVC monitoring; NIV per disease pathway.");
        return L;
      });
    }
  });
})();
