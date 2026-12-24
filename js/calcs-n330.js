/* N-330 calculators: follymcalc, mclcalc, mzlcalc, pcnslcalc, cmmlcalc. Sources on each page (ESMO FL, MCL reviews, gastric MALT reviews, PCNSL reviews, CMML reviews). */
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
    follymcalc(el, U) {
      build(el, U, "Follicular lymphoma treatment-trigger tool (GELF-type)", [["node", "Largest node/mass (cm)", "e.g. 4"], ["hb", "Haemoglobin (g/L)", "e.g. 130"], ["plt", "Platelets (×10⁹/L)", "e.g. 200"]], [["three", "≥ 3 nodal sites each ≥ 3 cm"], ["bsx", "B symptoms"], ["spleen", "Symptomatic splenomegaly"], ["compress", "Organ compression / effusion"], ["ldh", "Raised LDH"], ["fast", "Rapid growth of one site"], ["limited", "Stage I–II limited disease"]], (v, g) => {
        const nd = v("node"), h = v("hb"), p = v("plt"), L = [];
        if (!n(nd) || nd < 0 || nd > 40 || !n(h) || h < 20 || h > 220 || !n(p) || p < 0 || p > 2000) return null;
        const trig = [nd >= 7, g("three"), g("bsx"), g("spleen"), g("compress"), h < 100, p < 100].filter(Boolean).length;
        if (g("fast") || (g("ldh") && g("bsx"))) L.push("Rapid growth/LDH + B symptoms: re-biopsy to exclude transformation to DLBCL.");
        if (g("limited") && trig === 0) L.push("Limited stage: involved-site radiotherapy (potentially curative).");
        else if (trig > 0) L.push(trig + " high-burden trigger(s): start therapy — anti-CD20-based immunochemotherapy (specialist).");
        else L.push("Low burden, no triggers: watch and wait (or rituximab monotherapy); review every 3–6 months.");
        L.push("Before anti-CD20: HBV serology.");
        return L;
      });
    },
    mclcalc(el, U) {
      build(el, U, "Mantle cell lymphoma pathway tool", [["age", "Age (years)", "e.g. 66"], ["ki", "Ki-67 (%)", "e.g. 20"]], [["fit", "Fit for intensive therapy"], ["tp53", "TP53 mutation / del17p"], ["blast", "Blastoid/pleomorphic histology"], ["indolent", "Leukaemic non-nodal, asymptomatic"], ["af", "Atrial fibrillation / on anticoagulant"]], (v, g) => {
        const a = v("age"), k = v("ki"), L = [];
        if (!n(a) || a < 18 || a > 110 || !n(k) || k < 0 || k > 100) return null;
        const high = g("tp53") || g("blast") || k >= 30;
        if (g("indolent") && !high) { L.push("Indolent leukaemic MCL, low Ki-67: observation may be appropriate (specialist)."); return L; }
        if (high) L.push("High-risk biology (" + [g("tp53") ? "TP53" : "", g("blast") ? "blastoid" : "", k >= 30 ? "Ki-67 ≥ 30%" : ""].filter(Boolean).join(", ") + "): consider trial/novel agents; poor chemo response if TP53.");
        L.push(g("fit") && a < 70 ? "Fit: intensive immunochemotherapy with BTK inhibitor (TRIANGLE-type) ± ASCT; rituximab maintenance." : "Older/unfit: bendamustine-rituximab ± BTK inhibitor, then rituximab maintenance.");
        if (g("af")) L.push("AF/anticoagulation: BTK inhibitors raise AF and bleeding risk — cardio-oncology review; prefer second-generation BTKi.");
        return L;
      });
    },
    mzlcalc(el, U) {
      build(el, U, "Marginal zone lymphoma tool", [["months", "Months since H. pylori eradication (0 if not yet)", "e.g. 0"]], [["gastric", "Gastric MALT"], ["hp", "H. pylori positive"], ["t1118", "t(11;18) positive"], ["deep", "Deep invasion / nodal spread"], ["persist", "Lymphoma persists on re-biopsy"], ["hcv", "HCV positive (splenic/nodal)"]], (v, g) => {
        const m = v("months"), L = [];
        if (!n(m) || m < 0 || m > 240) return null;
        if (g("hcv")) L.push("HCV-associated MZL: direct-acting antivirals may induce remission.");
        if (!g("gastric")) { L.push("Non-gastric MZL: localised → radiotherapy; disseminated symptomatic → rituximab-based therapy; asymptomatic → observe."); return L; }
        if (g("hp") && m === 0) L.push("H. pylori eradication first line (60–90% remission)" + (g("t1118") || g("deep") ? "; t(11;18)/deep disease predicts failure — plan radiotherapy." : "."));
        else if (!g("hp") && m === 0) L.push("H. pylori negative: eradication may still be tried (ESMO) but response low; radiotherapy usually needed.");
        if (m > 0) L.push(g("persist") ? (m < 12 ? "Persistent at " + m + " months: responses can take 12+ months — continue surveillance if stable." : "Persistent ≥ 12 months: involved-site radiotherapy or rituximab.") : "Confirm H. pylori cleared; endoscopic surveillance with biopsies.");
        return L;
      });
    },
    pcnslcalc(el, U) {
      build(el, U, "PCNSL pathway tool", [["age", "Age (years)", "e.g. 65"], ["crcl", "Creatinine clearance (mL/min)", "e.g. 70"]], [["herniation", "Signs of herniation / severe raised ICP"], ["steroid", "Steroids already given"], ["hiv", "HIV positive"], ["eye", "Visual floaters / vitritis"], ["fit", "Fit for intensive therapy"]], (v, g) => {
        const a = v("age"), cr = v("crcl"), L = [];
        if (!n(a) || a < 1 || a > 110 || !n(cr) || cr < 0 || cr > 250) return null;
        if (g("herniation")) L.push("Herniation risk: give dexamethasone now despite biopsy implications; urgent neurosurgery.");
        else L.push(g("steroid") ? "Steroids given: stop if clinically safe and delay biopsy (ideally 7–10 days) to avoid non-diagnostic sample." : "Withhold steroids until stereotactic biopsy.");
        if (g("hiv")) L.push("HIV: consider toxoplasmosis (serology, empirical treatment); EBV PCR in CSF; optimise ART.");
        L.push("Stage: slit-lamp exam" + (g("eye") ? " (vitreous biopsy if vitritis)" : "") + ", CSF if safe, HIV, body CT/PET" + ".");
        if (cr >= 50) L.push("CrCl ≥ 50: high-dose methotrexate-based induction suitable" + (g("fit") && a < 70 ? "; consolidation with ASCT (thiotepa-based)." : "; consolidation per fitness (avoid WBRT in elderly)."));
        else L.push("CrCl < 50: HD-MTX limited — specialist dose adjustment or alternatives.");
        return L;
      });
    },
    cmmlcalc(el, U) {
      build(el, U, "CMML criteria tool (WHO 2022)", [["mono", "Monocytes (×10⁹/L)", "e.g. 1.2"], ["wbc", "WBC (×10⁹/L)", "e.g. 9"], ["months", "Months monocytosis persisted", "e.g. 4"]], [["reactive", "Reactive cause present (TB, infection, recovery)"], ["bcr", "BCR-ABL negative"], ["clonal", "Clonal marker (cytogenetics/NGS) or dysplasia"], ["blasts", "Blasts ≥ 20% (blood or marrow)"]], (v, g) => {
        const m = v("mono"), w = v("wbc"), mo = v("months"), L = [];
        if (!n(m) || m < 0 || m > 200 || !n(w) || w <= 0 || w > 500 || !n(mo) || mo < 0 || mo > 240) return null;
        const pct = Math.round(m / w * 100);
        if (m > w) return null;
        L.push("Monocytes " + m + " ×10⁹/L (" + pct + "% of WBC).");
        if (g("blasts")) { L.push("Blasts ≥ 20%: this is AML — urgent haematology."); return L; }
        if (m < 0.5 || pct < 10) { L.push("Below CMML thresholds (≥ 0.5 and ≥ 10%)."); return L; }
        if (g("reactive")) L.push("Treat/exclude reactive cause first and repeat FBC.");
        if (mo < 3) L.push("Repeat — persistence ≥ 3 months required.");
        if (mo >= 3 && !g("reactive")) L.push(g("bcr") && g("clonal") ? "Meets CMML pattern: " + (w >= 13 ? "myeloproliferative" : "myelodysplastic") + " type — CPSS risk; HU for proliferation, HMA for higher risk, transplant assessment if fit." : "Marrow with cytogenetics/NGS and BCR-ABL to confirm.");
        return L;
      });
    }
  });
})();
