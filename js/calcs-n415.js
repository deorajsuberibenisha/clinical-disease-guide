/* N-415 calculators: menecalc, picalc, gsdcalc, lmcalc, xancalc */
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
    menecalc(el, U) {
      build(el, U, "Ménétrier disease", [["alb", "Serum albumin (g/L)", "e.g. 24"], ["age", "Age (years)", "e.g. 50"]], [["folds", "Giant folds body/fundus, antrum spared"], ["biopsy", "Deep biopsy: foveolar hyperplasia, no tumour"], ["hp", "H. pylori positive"], ["cmv", "CMV positive"], ["bleed", "Significant bleeding"], ["dys", "Dysplasia on biopsy"], ["prot", "Proteinuria/liver disease present"]], (v, g) => {
        const a = v("alb"), y = v("age"), L = [];
        if (!n(a) || a < 5 || a > 60 || !n(y) || y < 0 || y > 110) return null;
        if (g("prot")) L.push("Proteinuria/liver disease: also consider renal/hepatic causes of low albumin.");
        if (!g("folds")) { L.push(a < 35 ? "Low albumin " + a + ": consider protein-losing gastroenteropathy — endoscopy." : "Select findings."); return L; }
        if (!g("biopsy")) { L.push("Giant folds: snare/deep biopsy to exclude lymphoma and carcinoma."); return L; }
        L.push("Ménétrier disease" + (a < 35 ? " with hypoalbuminaemia (" + a + " g/L)." : "."));
        if (y < 18) { L.push(g("cmv") ? "Child with CMV: usually self-limited; supportive care, ganciclovir if severe." : "Child: usually self-limited; supportive care."); return L; }
        if (g("hp")) L.push("Eradicate H. pylori.");
        if (g("dys")) L.push("Dysplasia: total gastrectomy.");
        else if (a < 25 || g("bleed")) L.push("Severe: cetuximab (anti-EGFR); gastrectomy if refractory.");
        else L.push("High-protein diet, PPI; consider octreotide.");
        L.push("Endoscopic surveillance (gastric cancer risk).");
        return L;
      });
    },
    picalc(el, U) {
      build(el, U, "Pneumatosis intestinalis", [["lac", "Lactate (mmol/L)", "e.g. 1.5"], ["age", "Age (years)", "e.g. 65"], ["sbp", "Systolic BP (mmHg)", "e.g. 120"]], [["perit", "Peritonism/acute abdomen"], ["pvg", "Portal venous gas"], ["asc", "Ascites/poor bowel enhancement on CT"], ["cystic", "Cystic pattern (colon)"], ["benign", "Benign cause (COPD, steroids, chemo, scleroderma)"], ["hco3", "Bicarbonate < 20 mmol/L"]], (v, g) => {
        const l = v("lac"), a = v("age"), s = v("sbp"), L = [];
        if (!n(l) || l < 0 || l > 30 || !n(a) || a < 16 || a > 110 || !n(s) || s < 40 || s > 250) return null;
        let r = 0; if (l > 2) r++; if (s < 90) r += 2; if (g("perit")) r += 2; if (g("pvg")) r++; if (g("asc")) r++; if (g("hco3")) r++; if (a >= 60) r++;
        if (g("cystic")) r--; if (g("benign")) r--;
        if (s < 90 || g("perit") || (g("pvg") && l > 2)) L.push("High risk of bowel ischaemia/necrosis: urgent surgical exploration.");
        else if (r >= 3) L.push("Intermediate risk (score " + r + "): surgical review, close monitoring, repeat lactate in 2–4 h; low threshold for laparoscopy.");
        else L.push("Low risk (score " + Math.max(r, 0) + "): conservative — bowel rest, IV fluids, antibiotics, serial exams.");
        if (g("benign") && r < 3) L.push("Stop/review causative drugs; oxygen therapy for cystic form.");
        return L;
      });
    },
    gsdcalc(el, U) {
      build(el, U, "Gorham–Stout disease", [["age", "Age (years)", "e.g. 20"], ["sites", "Number of bones involved", "e.g. 1"]], [["lysis", "Progressive osteolysis, tapered ends, no new bone"], ["biopsy", "Biopsy: lymphatic/vascular channels, no tumour"], ["chyle", "Chylothorax/pericardial effusion"], ["spine", "Spine/skull base involvement"], ["ca", "High calcium/paraprotein"]], (v, g) => {
        const a = v("age"), s = v("sites"), L = [];
        if (!n(a) || a < 0 || a > 100 || !n(s) || s < 0 || s > 50) return null;
        if (g("ca")) { L.push("High calcium/paraprotein: exclude hyperparathyroidism, myeloma, metastases."); return L; }
        if (!g("lysis")) { L.push("Select findings."); return L; }
        L.push(g("biopsy") ? "Gorham–Stout disease (biopsy-supported)." : "Possible GSD: biopsy to exclude tumour/infection.");
        if (a > 40) L.push("Age " + a + ": atypical — malignancy more likely.");
        if (g("chyle")) L.push("Chylothorax: drainage, MCT diet, octreotide; sirolimus; pleurodesis/duct ligation.");
        if (g("spine")) L.push("Spine/skull base: neurology/neurosurgery review; risk of paralysis/CSF leak.");
        L.push(s <= 1 && !g("chyle") ? "Localised: bisphosphonate ± radiotherapy." : "Extensive: sirolimus and/or interferon + bisphosphonate.");
        return L;
      });
    },
    lmcalc(el, U) {
      build(el, U, "Lentigo maligna", [["size", "Lesion diameter (mm)", "e.g. 15"], ["bres", "Breslow thickness (mm; 0 if in situ)", "e.g. 0"], ["age", "Age (years)", "e.g. 75"]], [["face", "On face/head"], ["unfit", "Unfit for or declines surgery"], ["rec", "Recurrent lesion"]], (v, g) => {
        const s = v("size"), b = v("bres"), a = v("age"), L = [];
        if (!n(s) || s <= 0 || s > 200 || !n(b) || b < 0 || b > 30 || !n(a) || a < 10 || a > 110) return null;
        if (b > 0) {
          const m = b <= 1 ? "1 cm" : b <= 2 ? "1–2 cm" : "2 cm";
          L.push("Invasive LMM, Breslow " + b + " mm: wide excision margin " + m + ".");
          if (b > 0.8) L.push("Discuss sentinel lymph node biopsy; melanoma MDT.");
          return L;
        }
        L.push("Lentigo maligna (in situ), " + s + " mm.");
        if (g("unfit")) L.push("Non-surgical: radiotherapy (good in elderly) or imiquimod; close follow-up (recurrence common).");
        else L.push((g("face") || s > 20 || g("rec") ? "Margin-controlled (staged/Mohs) excision; 9 mm clears ~99%." : "Excision 5–10 mm with margin assessment."));
        if (a >= 85 && !g("unfit")) L.push("Very elderly: discuss risks/benefits; radiotherapy is an option.");
        L.push("Skin checks every 6–12 months; sun protection.");
        return L;
      });
    },
    xancalc(el, U) {
      build(el, U, "Xanthelasma/xanthoma", [["ldl", "LDL cholesterol (mmol/L)", "e.g. 4.2"], ["tg", "Triglycerides (mmol/L)", "e.g. 2.0"]], [["eyelid", "Xanthelasma (eyelids)"], ["erupt", "Eruptive xanthomas"], ["tendon", "Tendon xanthomas"], ["tuber", "Tuberous/palmar crease xanthomas"], ["plane", "Plane xanthomas"], ["chol", "Cholestasis/PBC"], ["child", "Child"]], (v, g) => {
        const l = v("ldl"), t = v("tg"), L = [];
        if (!n(l) || l < 0.1 || l > 30 || !n(t) || t < 0.1 || t > 100) return null;
        if (g("erupt") || t >= 10) L.push("TG " + t + (t >= 10 ? " — very high: pancreatitis risk; fibrate/omega-3, no alcohol, control diabetes." : ": eruptive xanthomas — urgent TG lowering."));
        if (g("tendon") || l >= 4.9) L.push("LDL " + l + (g("tendon") ? " with tendon xanthomas" : "") + ": familial hypercholesterolaemia likely — high-intensity statin, cascade screening" + (g("child") ? "; urgent paediatric lipid clinic" : "") + ".");
        if (g("tuber")) L.push("Tuberous/palmar crease: consider dysbetalipoproteinaemia (APOE).");
        if (g("plane")) L.push(g("chol") ? "Plane xanthomas with cholestasis: treat liver disease." : "Plane xanthomas: check paraprotein if lipids normal.");
        if (g("eyelid")) L.push("Xanthelasma: CV risk assessment; removal by TCA/laser/excision (recurrence common).");
        if (L.length === 0) L.push(l < 3 && t < 1.7 ? "Lipids normal: assess CV risk; check TSH, HbA1c." : "Treat lipids per CV risk; check TSH, HbA1c, LFTs.");
        return L;
      });
    }
  });
})();
