/* N-408 calculators: vipcalc, nelscalc, ptlcalc, riedcalc, hbscalc */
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
    vipcalc(el, U) {
      build(el, U, "Secretory diarrhoea / VIPoma", [["vol", "Stool volume (mL/day)", "e.g. 3000"], ["na", "Stool sodium (mmol/L)", "e.g. 100"], ["k", "Stool potassium (mmol/L)", "e.g. 40"], ["vip", "Plasma VIP (pg/mL; 0 if not done)", "e.g. 400"], ["sk", "Serum potassium (mmol/L)", "e.g. 2.6"]], [["fast", "Diarrhoea persists during 48 h fast"], ["lax", "Laxative screen positive"], ["inf", "Stool infection found"]], (v, g) => {
        const vol = v("vol"), na = v("na"), k = v("k"), vip = v("vip"), sk = v("sk"), L = [];
        if (!n(vol) || vol < 0 || vol > 20000 || !n(na) || na < 0 || na > 200 || !n(k) || k < 0 || k > 200 || !n(vip) || vip < 0 || vip > 100000 || !n(sk) || sk < 1 || sk > 9) return null;
        const gap = Math.round(290 - 2 * (na + k));
        L.push("Stool osmotic gap " + gap + " mOsm/kg: " + (gap < 50 ? "secretory." : gap > 100 ? "osmotic." : "mixed/indeterminate."));
        if (g("lax")) L.push("Laxative screen positive: factitious diarrhoea.");
        if (g("inf")) L.push("Infection found: treat first.");
        if (sk < 3) L.push("Serum K " + sk + ": urgent IV potassium, ECG monitoring.");
        if (vip > 250) L.push("VIP " + vip + " pg/mL: VIPoma — octreotide, CT/MRI/DOTATATE, surgery.");
        else if (vip > 0) L.push("VIP " + vip + ": not diagnostic (repeat during diarrhoea).");
        else if (gap < 50 && (g("fast") || vol > 1000) && !g("lax") && !g("inf")) L.push("Secretory diarrhoea " + vol + " mL/day: measure VIP, gastrin, calcitonin, 5-HIAA.");
        return L;
      });
    },
    nelscalc(el, U) {
      build(el, U, "Nelson syndrome", [["acth1", "Earlier ACTH (ng/L)", "e.g. 300"], ["acth2", "Latest ACTH (ng/L)", "e.g. 700"], ["yrs", "Years since bilateral adrenalectomy", "e.g. 2"]], [["pig", "Progressive hyperpigmentation"], ["mri", "Pituitary tumour growth on MRI"], ["vis", "Visual field defect / cranial nerve palsy"], ["rt", "Previous pituitary radiotherapy"], ["preDose", "ACTH taken before glucocorticoid dose"]], (v, g) => {
        const a1 = v("acth1"), a2 = v("acth2"), y = v("yrs"), L = [];
        if (!n(a1) || a1 < 1 || a1 > 100000 || !n(a2) || a2 < 1 || a2 > 100000 || !n(y) || y < 0 || y > 60) return null;
        if (!g("preDose")) L.push("Measure ACTH before the morning glucocorticoid dose for reliable trend.");
        const rising = a2 > a1 * 1.2;
        if (g("vis")) L.push("Visual/cranial nerve involvement: urgent MRI and neurosurgery.");
        if ((a2 > 500 && rising) || g("mri")) L.push("Meets criteria for Nelson syndrome/corticotroph progression: surgery or radiotherapy referral.");
        else if (rising) L.push("ACTH rising (" + a1 + " → " + a2 + "): repeat ACTH and MRI in 3–6 months.");
        else L.push("ACTH stable: continue surveillance.");
        if (g("pig") && !g("mri") && !rising) L.push("Pigmentation with stable ACTH: check glucocorticoid adequacy.");
        L.push(y <= 5 ? "Within 5 years: highest risk — MRI yearly." : "Beyond 5 years: still lifelong surveillance (every 2–4 years).");
        return L;
      });
    },
    ptlcalc(el, U) {
      build(el, U, "Primary thyroid lymphoma", [["age", "Age (years)", "e.g. 68"], ["wks", "Weeks of rapid growth", "e.g. 6"], ["ldh", "LDH (U/L)", "e.g. 300"]], [["hashi", "Known Hashimoto/positive TPO"], ["stridor", "Stridor or breathlessness"], ["bx_dlbcl", "Biopsy: DLBCL"], ["bx_malt", "Biopsy: MALT lymphoma"], ["bx_ana", "Biopsy: anaplastic carcinoma"], ["local", "Disease limited to thyroid/neck nodes"]], (v, g) => {
        const a = v("age"), w = v("wks"), l = v("ldh"), L = [];
        if (!n(a) || a < 1 || a > 110 || !n(w) || w < 0 || w > 520 || !n(l) || l < 10 || l > 20000) return null;
        if (g("stridor")) L.push("Airway threat: urgent ENT/anaesthesia; biopsy, then steroids.");
        if (g("bx_ana")) { L.push("Anaplastic carcinoma: urgent oncology (different pathway)."); return L; }
        if (g("bx_dlbcl")) L.push("DLBCL: PET-CT, R-CHOP ± radiotherapy; HBV screen.");
        else if (g("bx_malt")) L.push(g("local") ? "Localised MALT: radiotherapy alone." : "Advanced MALT: systemic therapy (rituximab-based).");
        else L.push((g("hashi") && w <= 26 ? "Rapid goitre in Hashimoto: suspect lymphoma" : "Rapid goitre") + " — urgent ultrasound and core biopsy with flow cytometry.");
        if (l > 250) L.push("LDH " + l + ": raised (higher-grade disease more likely).");
        return L;
      });
    },
    riedcalc(el, U) {
      build(el, U, "Riedel thyroiditis", [["igg4", "Serum IgG4 (g/L)", "e.g. 2.0"], ["kg", "Weight (kg)", "e.g. 60"]], [["hard", "Stone-hard fixed goitre"], ["comp", "Compressive symptoms/stridor"], ["bx", "Biopsy: fibrosis with IgG4 plasma cells, no malignancy"], ["other", "Retroperitoneal fibrosis/sclerosing cholangitis/orbital disease"], ["hypo", "Hypothyroid"], ["relapse", "Relapse on steroid taper"], ["preg", "Pregnant"]], (v, g) => {
        const i = v("igg4"), w = v("kg"), L = [];
        if (!n(i) || i < 0 || i > 50 || !n(w) || w < 1 || w > 250) return null;
        if (!g("bx")) { L.push(g("hard") ? "Hard fixed goitre: core/open biopsy to exclude anaplastic cancer/lymphoma." : "Select findings."); if (i > 1.35) L.push("IgG4 " + i + " g/L raised (supportive, not diagnostic)."); return L; }
        L.push("Riedel/IgG4-related thyroiditis confirmed.");
        L.push(g("relapse") ? "Relapse: rituximab or azathioprine/methotrexate/MMF." : "Prednisolone ~" + Math.round(0.6 * w) + " mg/day, taper over months" + (g("preg") ? "." : "; tamoxifen as alternative/adjunct."));
        if (g("comp")) L.push("Airway compression: isthmusectomy/tracheostomy if no rapid steroid response.");
        if (g("hypo")) L.push("Levothyroxine replacement.");
        if (g("other")) L.push("Multifocal IgG4-RD: rheumatology, systemic imaging.");
        return L;
      });
    },
    hbscalc(el, U) {
      build(el, U, "Hungry bone risk", [["pth", "Pre-op PTH (pg/mL)", "e.g. 1500"], ["alp", "Pre-op ALP (× upper limit of normal)", "e.g. 4"], ["ca", "Pre-op corrected calcium (mmol/L)", "e.g. 2.3"], ["age", "Age (years)", "e.g. 40"]], [["dial", "Dialysis ≥ 5 years"], ["total", "Total parathyroidectomy (no autotransplant)"], ["bone", "Radiological bone disease"], ["postCa", "Post-op Ca < 2.1 with low phosphate"]], (v, g) => {
        const p = v("pth"), a = v("alp"), c = v("ca"), ag = v("age"), L = [];
        if (!n(p) || p < 1 || p > 10000 || !n(a) || a <= 0 || a > 50 || !n(c) || c < 1 || c > 4.5 || !n(ag) || ag < 1 || ag > 110) return null;
        let r = 0; if (p > 1000) r += 2; if (a > 3) r += 2; if (c < 2.4) r++; if (ag < 45) r++; if (g("dial")) r++; if (g("total")) r++; if (g("bone")) r++;
        L.push("Risk score " + r + "/9: " + (r >= 5 ? "high" : r >= 3 ? "moderate" : "low") + " risk of hungry bone syndrome.");
        if (r >= 3) L.push("Pre-op calcitriol/vitamin D loading; post-op calcium 6–12-hourly for ≥ 3–4 days; IV calcium gluconate ready.");
        if (g("postCa")) L.push("Hungry bone syndrome present: IV calcium infusion, oral calcium 3–12 g/day, calcitriol 1–4 µg/day, magnesium.");
        return L;
      });
    }
  });
})();
