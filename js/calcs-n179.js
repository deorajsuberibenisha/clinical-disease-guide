/* Calculators for batch N-179 (23 Dec 2026): ipicalc, etcheck, dipsscalc, rcccheck, blcacheck.
   Sources as named on each page: ESMO DLBCL (IPI); Tefferi 2024 ET (IPSET-thrombosis); DIPSS (myelofibrosis reviews);
   EAU RCC 2024/2025; EAU NMIBC 2021 risk groups. */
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

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    ipicalc(el, U) {
      build(el, U, "International Prognostic Index (DLBCL)", [["age", "Age (years)", "e.g. 65"], ["ext", "Number of extranodal sites", "e.g. 1"]],
        [["ldh", "LDH above upper limit of normal"], ["ecog", "ECOG performance status ≥ 2"], ["stage", "Ann Arbor stage III or IV"], ["hbv", "HBsAg or anti-HBc positive"]],
        (v, g) => {
          const a = v("age"), e = v("ext"), L = [];
          if ((!isNaN(a) && (a < 15 || a > 110)) || (!isNaN(e) && (e < 0 || e > 10))) return null;
          if (isNaN(a)) return ["Enter age (and tick factors)."];
          let s = (a > 60 ? 1 : 0) + (g("ldh") ? 1 : 0) + (g("ecog") ? 1 : 0) + (g("stage") ? 1 : 0) + (!isNaN(e) && e > 1 ? 1 : 0);
          const grp = s <= 1 ? "low" : s === 2 ? "low-intermediate" : s === 3 ? "high-intermediate" : "high";
          L.push(`IPI <b>${s}/5 — ${grp} risk</b>.`);
          if (a <= 60) { const aa = (g("ldh") ? 1 : 0) + (g("ecog") ? 1 : 0) + (g("stage") ? 1 : 0); L.push(`Age-adjusted IPI ${aa}/3 (${["low", "low-intermediate", "high-intermediate", "high"][aa]}).`); }
          L.push("Standard: R-CHOP every 21 days (6 cycles typical); consider CNS prophylaxis assessment if high risk/specific sites.");
          if (g("hbv")) L.push("<b>HBV markers positive: antiviral prophylaxis (entecavir/tenofovir) before rituximab.</b>");
          return L;
        });
    },

    etcheck(el, U) {
      build(el, U, "Essential thrombocythaemia (IPSET-thrombosis)", [["plt", "Platelets (×10⁹/L)", "e.g. 700"], ["age", "Age (years)", "e.g. 55"], ["fer", "Ferritin (µg/L)", "e.g. 80"]],
        [["thr", "Previous arterial or venous thrombosis"], ["jak2", "JAK2 V617F positive"], ["bcr", "BCR::ABL1 positive"], ["react", "Infection, inflammation, cancer or post-splenectomy"], ["bleed", "Bleeding symptoms"], ["cv", "Cardiovascular risk factors"]],
        (v, g) => {
          const p = v("plt"), a = v("age"), f = v("fer"), L = [];
          if ((!isNaN(p) && (p < 0 || p > 5000)) || (!isNaN(a) && (a < 0 || a > 110)) || (!isNaN(f) && (f < 0 || f > 10000))) return null;
          if (g("bcr")) return ["<b>BCR::ABL1 positive: chronic myeloid leukaemia</b>, not ET."];
          if (!isNaN(f) && f < 30) L.push(`Ferritin ${f}: iron deficiency — likely reactive thrombocytosis (and may mask PV). Treat and repeat FBC.`);
          if (g("react")) L.push("Reactive cause present — treat it and repeat FBC before diagnosing ET.");
          if (!isNaN(p) && p < 450) L.push("Platelets &lt; 450: below ET threshold.");
          if (!isNaN(a)) {
            const old = a > 60, j = g("jak2"), t = g("thr");
            const grp = t || (old && j) ? "high" : old ? "intermediate" : j ? "low" : "very low";
            L.push(`IPSET-thrombosis: <b>${grp} risk</b>.`);
            L.push(grp === "high" ? "Aspirin + cytoreduction (hydroxycarbamide; interferon if young/pregnant)." : grp === "very low" ? "Observation or low-dose aspirin if vasomotor symptoms; CV risk control." : "Low-dose aspirin; CV risk control.");
          }
          if ((!isNaN(p) && p > 1000) || g("bleed")) L.push("Platelets &gt; 1000 or bleeding: check von Willebrand activity (acquired vWD) before aspirin; consider cytoreduction.");
          if (g("cv")) L.push("Control smoking, BP, lipids, diabetes.");
          if (!L.length) L.push("Enter values.");
          return L;
        });
    },

    dipsscalc(el, U) {
      build(el, U, "DIPSS (myelofibrosis)", [["age", "Age (years)", "e.g. 68"], ["hb", "Haemoglobin (g/L)", "e.g. 95"], ["wbc", "WBC (×10⁹/L)", "e.g. 12"], ["bl", "Circulating blasts (%)", "e.g. 0"]],
        [["sym", "Constitutional symptoms (weight loss &gt; 10%, fever, night sweats)"], ["tx", "Potential transplant candidate (fit, age &lt; 70)"]],
        (v, g) => {
          const a = v("age"), h = v("hb"), w = v("wbc"), b = v("bl"), L = [];
          if ((!isNaN(a) && (a < 0 || a > 110)) || (!isNaN(h) && (h < 20 || h > 220)) || (!isNaN(w) && (w < 0 || w > 500)) || (!isNaN(b) && (b < 0 || b > 100))) return null;
          if (isNaN(a) || isNaN(h)) return ["Enter age and haemoglobin (and other values)."];
          const s = (a > 65 ? 1 : 0) + (h < 100 ? 2 : 0) + (!isNaN(w) && w > 25 ? 1 : 0) + (!isNaN(b) && b >= 1 ? 1 : 0) + (g("sym") ? 1 : 0);
          const grp = s === 0 ? "low" : s <= 2 ? "intermediate-1" : s <= 4 ? "intermediate-2" : "high";
          L.push(`DIPSS <b>${s} — ${grp} risk</b>.`);
          L.push(grp === "low" ? "Observe if asymptomatic; treat symptoms/anaemia." : grp === "intermediate-1" ? "JAK inhibitor if symptomatic splenomegaly; observe otherwise." : "JAK inhibitor for spleen/symptoms; <b>evaluate for allogeneic transplant</b> if fit.");
          if (g("tx") && (grp === "intermediate-2" || grp === "high")) L.push("Refer to transplant centre (HLA typing of siblings).");
          if (h < 100) L.push("Anaemia: transfusion, ESA/danazol/luspatercept; momelotinib is a JAK inhibitor option with anaemia benefit.");
          return L;
        });
    },

    rcccheck(el, U) {
      build(el, U, "Renal mass tool", [["size", "Tumour size (cm)", "e.g. 3.5"], ["egfr", "eGFR (mL/min/1.73m²)", "e.g. 70"]],
        [["fat", "Macroscopic fat on CT (angiomyolipoma)"], ["cyst", "Cystic lesion (use Bosniak)"], ["frail", "Frail / limited life expectancy"], ["solitary", "Solitary kidney or CKD"], ["vhl", "VHL / hereditary syndrome"], ["met", "Metastases present"], ["ivc", "Renal vein / IVC tumour thrombus"]],
        (v, g) => {
          const s = v("size"), e = v("egfr"), L = [];
          if ((!isNaN(s) && (s < 0.1 || s > 40)) || (!isNaN(e) && (e < 2 || e > 200))) return null;
          if (g("fat")) return ["Macroscopic fat: <b>angiomyolipoma</b> — usually benign; intervene if &gt; 4 cm or symptomatic/bleeding."];
          if (g("cyst")) L.push("Cystic mass: apply Bosniak classification (III–IV need management/surveillance).");
          if (g("met")) L.push("<b>Metastatic: IMDC risk grouping</b>, immunotherapy-based combination; biopsy if not previously confirmed; selected cytoreductive nephrectomy/SBRT.");
          else if (!isNaN(s)) {
            const t = s <= 4 ? "T1a" : s <= 7 ? "T1b" : "≥ T2";
            L.push(`Size ${s} cm: <b>${t}</b>.`);
            if (g("frail") && s <= 4) L.push("Frail with small mass: active surveillance or thermal ablation (consider biopsy).");
            else if (s <= 7) L.push("Partial nephrectomy (nephron-sparing) preferred.");
            else L.push(g("solitary") ? "Large tumour in solitary kidney/CKD: partial nephrectomy if feasible." : "Radical nephrectomy (partial if feasible and needed for renal function).");
          }
          if (g("ivc")) L.push("Venous tumour thrombus: specialist surgical centre.");
          if (g("vhl")) L.push("VHL: nephron-sparing, intervene at ~3 cm, lifelong surveillance.");
          if (!isNaN(e) && e < 60) L.push(`eGFR ${e}: prioritise nephron-sparing.`);
          if (!L.length) L.push("Enter size or tick features.");
          return L;
        });
    },

    blcacheck(el, U) {
      build(el, U, "Bladder cancer (simplified EAU NMIBC risk)", [["age", "Age (years)", "e.g. 68"], ["size", "Largest tumour (cm)", "e.g. 2"]],
        [["mibc", "Muscle-invasive (T2+) on TURBT"], ["t1", "T1 (lamina propria invasion)"], ["hg", "High grade (G3)"], ["cis", "Carcinoma in situ"], ["multi", "Multiple tumours"], ["rec", "Recurrent tumour"], ["vh", "Variant histology / LVI / prostatic urethra"], ["bcgf", "BCG-unresponsive"]],
        (v, g) => {
          const a = v("age"), s = v("size"), L = [];
          if ((!isNaN(a) && (a < 10 || a > 110)) || (!isNaN(s) && (s < 0.1 || s > 20))) return null;
          if (g("mibc")) return ["<b>Muscle-invasive</b>: staging CT; neoadjuvant cisplatin chemotherapy + radical cystectomy, or trimodality bladder preservation."];
          if (g("bcgf")) return ["<b>BCG-unresponsive: radical cystectomy</b> (alternatives in trials/unfit)."];
          const any = ["t1", "hg", "cis", "multi", "rec", "vh"].some(g) || !isNaN(s);
          if (!any) return ["Tick TURBT findings."];
          const nRisk = [(!isNaN(a) && a > 70), g("multi"), (!isNaN(s) && s >= 3)].filter(Boolean).length;
          let grp;
          if (g("vh") || (g("t1") && g("hg") && (g("cis") || nRisk >= 2))) grp = "very high";
          else if (g("hg") || g("t1") || g("cis")) grp = "high";
          else if (g("multi") || g("rec") || (!isNaN(s) && s >= 3)) grp = "intermediate";
          else grp = "low";
          L.push(`Simplified EAU risk: <b>${grp}</b>.`);
          L.push(grp === "low" ? "Single immediate post-TURBT chemotherapy instillation; cystoscopy at 3 months." : grp === "intermediate" ? "Intravesical chemotherapy or BCG (1 year)." : grp === "high" ? "Re-TURBT if T1/incomplete; BCG induction + maintenance 1–3 years." : "<b>Offer immediate radical cystectomy</b>; BCG 1–3 years if refused/unfit.");
          L.push("Smoking cessation; lifelong cystoscopic surveillance.");
          return L;
        });
    }
  });
})();
