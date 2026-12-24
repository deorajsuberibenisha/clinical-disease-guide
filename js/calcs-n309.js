/* N-309 calculators: ctclcalc, appxcalc, dfspcalc, phcalc, c3gcalc. Sources on each page (ISCL/EORTC, ASCO/PSOGI, European DFSP guideline, GeneReviews PH1, KDIGO/C3G reviews). */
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
    ctclcalc(el, U) {
      build(el, U, "CTCL stage tool", [["bsa", "Body surface area with patches/plaques (%)", "e.g. 8"], ["sez", "Sézary cells (/µL; 0 if not done)", "e.g. 0"]], [["tumour", "Tumour ≥ 1 cm"], ["eryth", "Erythroderma (≥ 80% BSA)"], ["nodes", "Clinically abnormal nodes"], ["nodeinv", "Nodes histologically involved"], ["visc", "Visceral involvement"]], (v, g) => {
        const b = v("bsa"), s = v("sez"), L = [];
        if (!n(b) || b < 0 || b > 100 || !n(s) || s < 0 || s > 100000) return null;
        const T = g("eryth") ? 4 : g("tumour") ? 3 : b >= 10 ? 2 : 1;
        const B = s >= 1000 ? 2 : s >= 250 ? 1 : 0;
        let st;
        if (g("visc")) st = "IVB";
        else if (g("nodeinv") || B === 2) st = "IVA";
        else if (T === 4) st = "III";
        else if (T === 3) st = "IIB";
        else if (g("nodes")) st = "IIA";
        else st = T === 1 ? "IA" : "IB";
        L.push("Approximate stage " + st + " (T" + T + ", B" + B + ").");
        if (["IA", "IB", "IIA"].includes(st)) L.push("Early stage: skin-directed therapy (potent topical steroids, NB-UVB/PUVA, chlormethine); good prognosis.");
        else L.push("Advanced stage: specialist systemic therapy (bexarotene, interferon, methotrexate, mogamulizumab, brentuximab if CD30+, ECP); consider transplant.");
        if (B === 2 && T === 4) L.push("Sézary syndrome pattern.");
        return L;
      });
    },
    appxcalc(el, U) {
      build(el, U, "Appendix tumour tool", [["size", "Tumour size (cm)", "e.g. 1.2"]], [["net", "Neuroendocrine tumour"], ["lamn", "LAMN (low-grade mucinous)"], ["high", "HAMN/adenocarcinoma/goblet cell"], ["perf", "Perforation or mucin outside appendix"], ["margin", "Positive resection margin"], ["adverse", "NET: mesoappendix > 3 mm, LVI, base involvement or grade 2"]], (v, g) => {
        const s = v("size"), L = [];
        if (!n(s) || s < 0 || s > 30) return null;
        if (g("perf")) L.push("Perforation/peritoneal mucin: refer to peritoneal malignancy centre (CT, markers; CRS + HIPEC if PMP).");
        if (g("net")) L.push(s > 2 || g("adverse") ? "NET " + s + " cm with risk features: consider right hemicolectomy (MDT)." : "NET " + s + " cm, no adverse features: appendicectomy sufficient.");
        if (g("lamn") && !g("perf")) L.push(g("margin") ? "LAMN with positive margin: further resection (caecal/RHC) per MDT." : "Non-perforated, fully excised LAMN: surveillance (CT + CEA/CA19-9).");
        if (g("high")) L.push("High-grade/adenocarcinoma: right hemicolectomy for staging ± chemotherapy.");
        if (!g("net") && !g("lamn") && !g("high") && !g("perf")) L.push("Enter histology type.");
        return L;
      });
    },
    dfspcalc(el, U) {
      build(el, U, "DFSP tool", [["size", "Tumour size (cm)", "e.g. 4"]], [["confirmed", "Biopsy-confirmed DFSP (CD34+)"], ["mohs", "Mohs surgery available"], ["resect", "Resectable without major morbidity"], ["recur", "Recurrent tumour"], ["fs", "Fibrosarcomatous change"], ["mets", "Metastatic"]], (v, g) => {
        const s = v("size"), L = [];
        if (!n(s) || s <= 0 || s > 60) return null;
        if (!g("confirmed")) { L.push("Deep incisional biopsy (CD34, COL1A1-PDGFB) before definitive surgery."); return L; }
        if (g("mets")) { L.push("Metastatic: imatinib/systemic therapy (sarcoma MDT)."); return L; }
        if (!g("resect")) L.push("Unresectable: imatinib (neoadjuvant) then reassess for surgery.");
        else if (g("mohs")) L.push("Mohs micrographic surgery (preferred; lowest recurrence).");
        else L.push("Wide local excision with 2–3 cm margins + full margin assessment; delay reconstruction until clear.");
        if (g("recur")) L.push("Recurrence: margin-controlled re-excision; consider imatinib/radiotherapy.");
        if (g("fs")) L.push("Fibrosarcomatous DFSP: higher metastatic risk — CT chest, sarcoma MDT.");
        L.push("Follow-up 6–12 monthly for ≥ 5 years.");
        return L;
      });
    },
    phcalc(el, U) {
      build(el, U, "PH tool", [["uox", "Urine oxalate (mmol/1.73 m²/day)", "e.g. 1.2"], ["egfr", "eGFR (mL/min/1.73 m²)", "e.g. 70"]], [["stone", "Calcium oxalate stones/nephrocalcinosis"], ["infant", "Infant"], ["glyc", "Raised urine glycolate"], ["agxt", "Biallelic AGXT (PH1)"], ["tx", "Oxalate recurrence in kidney graft"], ["gi", "Malabsorption/bariatric surgery"]], (v, g) => {
        const u = v("uox"), e = v("egfr"), L = [];
        if (!n(u) || u < 0 || u > 20 || !n(e) || e < 0 || e > 200) return null;
        if (u < 0.5) L.push("Urine oxalate " + u + " normal (< 0.5)" + (e < 30 ? " — but unreliable in advanced CKD: check plasma oxalate." : "."));
        else if (u < 0.8) L.push("Mild hyperoxaluria (" + u + "): consider dietary/enteric causes; repeat.");
        else L.push("Marked hyperoxaluria (" + u + "): primary hyperoxaluria likely" + (g("gi") ? " (or enteric — check history)." : " — genetic testing (AGXT, GRHPR, HOGA1)."));
        if (g("agxt") || (u >= 0.8 && g("glyc"))) L.push("PH1: pyridoxine trial ≥ 3 months; refer for lumasiran/nedosiran.");
        if (u >= 0.8 || g("agxt")) L.push("Fluids > 2–3 L/m²/day, potassium citrate; avoid dehydration.");
        if (e < 30 || g("infant")) L.push("Low eGFR/infant: plasma oxalate; intensive dialysis/RNAi; transplant planning (specialist).");
        if (g("tx")) L.push("Graft oxalate deposition: PH work-up urgently.");
        return L;
      });
    },
    c3gcalc(el, U) {
      build(el, U, "C3G tool", [["upcr", "Urine protein:creatinine (mg/mmol)", "e.g. 150"], ["egfr", "eGFR (mL/min/1.73 m²)", "e.g. 60"], ["weeks", "Weeks of low C3", "e.g. 16"]], [["biopsy", "Biopsy: C3-dominant IF"], ["mgus", "Monoclonal protein present"], ["infect", "Recent/ongoing infection"], ["inhib", "Complement inhibitor available"]], (v, g) => {
        const p = v("upcr"), e = v("egfr"), w = v("weeks"), L = [];
        if (![p, e, w].every(n) || p < 0 || p > 3000 || e < 0 || e > 200 || w < 0 || w > 1000) return null;
        if (!g("biopsy")) L.push(w >= 12 ? "Low C3 > 12 weeks: kidney biopsy (LM/IF/EM)." : "Low C3 < 12 weeks: likely post-infectious — recheck at 8–12 weeks.");
        if (g("mgus")) L.push("Monoclonal protein: MGRS — haematology; clone-directed therapy.");
        if (g("infect")) L.push("Treat infection; infection-related GN must be excluded.");
        if (g("biopsy") && !g("mgus")) {
          const sev = p > 200 || e < 60;
          L.push("C3G: ACEi/ARB, BP < 130/80." + (sev ? " Moderate–severe (UPCR " + p + ", eGFR " + e + "): MMF + glucocorticoids" + (g("inhib") ? " or complement inhibitor (iptacopan/pegcetacoplan) after meningococcal vaccination." : ".") : " Mild: supportive, monitor 3-monthly."));
          L.push("Complement work-up: C3NeF, factor H/I, genetics.");
        }
        return L;
      });
    }
  });
})();
