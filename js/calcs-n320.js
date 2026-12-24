/* N-320 calculators: ogctcalc, scstcalc, tescalc, pxfcalc, adtkdcalc. Sources on each page (ESGO-SIOPE 2020, GCT reviews, TES reviews, PXF reviews, KDIGO ADTKD 2015). */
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
    ogctcalc(el, U) {
      build(el, U, "Ovarian germ cell tumour tool", [["age", "Age (years)", "e.g. 16"], ["afp", "AFP (ng/mL)", "e.g. 5"], ["hcg", "hCG (IU/L)", "e.g. 2"], ["ldh", "LDH (U/L)", "e.g. 400"]], [["stage1a", "Stage IA–IB after full staging"], ["postnorm", "Markers normalised after surgery"], ["fert", "Fertility wanted"], ["lung", "Lung disease / bleomycin concern"]], (v, g) => {
        const a = v("age"), af = v("afp"), h = v("hcg"), l = v("ldh"), L = [];
        if (!n(a) || a < 1 || a > 80 || !n(af) || af < 0 || af > 1e6 || !n(h) || h < 0 || h > 1e7 || !n(l) || l < 0 || l > 20000) return null;
        if (af > 20) L.push("Raised AFP: yolk sac/mixed non-dysgerminoma component.");
        if (h > 5) L.push("Raised hCG: choriocarcinoma/mixed or syncytiotrophoblast in dysgerminoma (exclude pregnancy).");
        if (l > 250 && af <= 20) L.push("Raised LDH with normal AFP: consistent with dysgerminoma.");
        L.push(g("fert") ? "Fertility-sparing surgery (USO + staging, preserve uterus and other ovary)." : "Surgery + staging.");
        if (g("stage1a") && g("postnorm")) L.push("Stage IA–IB with normal markers: active surveillance option.");
        else L.push("BEP chemotherapy (3 cycles resected, 4 advanced)" + (g("lung") ? "; limit/omit bleomycin." : "; limit bleomycin courses."));
        if (a < 18) L.push("Under 18: paediatric/AYA oncology; karyotype if dysgerminoma.");
        return L;
      });
    },
    scstcalc(el, U) {
      build(el, U, "Sex cord-stromal tumour tool", [["age", "Age (years)", "e.g. 52"], ["endo", "Endometrial thickness (mm)", "e.g. 12"]], [["pmb", "Postmenopausal/abnormal bleeding"], ["inhibin", "Raised inhibin"], ["viril", "Virilisation / raised testosterone"], ["precoc", "Precocious puberty"], ["fert", "Fertility wanted (stage IA)"], ["fam", "Family history (pleuropulmonary blastoma, thyroid, DICER1)"]], (v, g) => {
        const a = v("age"), e = v("endo"), L = [];
        if (!n(a) || a < 0 || a > 100 || !n(e) || e < 0 || e > 50) return null;
        if (g("viril")) L.push("Androgen excess: Sertoli-Leydig tumour likely — offer DICER1 testing.");
        if (g("inhibin") || g("pmb") || g("precoc")) L.push(a < 18 && g("precoc") ? "Oestrogen excess in a child: juvenile granulosa cell tumour — paediatric oncology." : "Oestrogen/inhibin: granulosa cell tumour likely.");
        if ((g("pmb") || e >= 4 && a >= 50) && !g("fert")) L.push("Endometrial sampling (thickness " + e + " mm) — risk of hyperplasia/cancer.");
        L.push(g("fert") ? "Fertility-sparing USO + staging; endometrial biopsy." : "Hysterectomy + BSO + staging.");
        if (g("fam")) L.push("Family history: genetic counselling (DICER1).");
        L.push("Long-term follow-up with inhibin/oestradiol (late recurrence up to decades).");
        return L;
      });
    },
    tescalc(el, U) {
      build(el, U, "Thoracic endometriosis tool", [["eps", "Number of pneumothorax/haemoptysis episodes", "e.g. 2"]], [["catam", "Within 72 h of menses onset"], ["right", "Right-sided"], ["pelvic", "Known pelvic endometriosis"], ["haemopt", "Cyclic haemoptysis"], ["tension", "Large/tension pneumothorax now"], ["vats", "VATS done"]], (v, g) => {
        const e = v("eps"), L = [];
        if (!n(e) || e < 0 || e > 50) return null;
        if (g("tension")) L.push("Treat acute pneumothorax first (decompression/drain).");
        const sus = g("catam") && (e >= 2 || g("pelvic") || g("right"));
        L.push(sus ? "Probable thoracic endometriosis syndrome." : g("catam") ? "Possible TES — document timing over cycles." : "Ask about timing with menses.");
        if (g("haemopt")) L.push("Cyclic haemoptysis: CT during menses; hormonal therapy.");
        if (sus && !g("vats")) L.push("VATS: inspect diaphragm, resect/repair implants, pleurodesis.");
        if (sus) L.push("Continue hormonal ovarian suppression (GnRH analogue + add-back or dienogest) after surgery.");
        if (g("pelvic") || sus) L.push("Gynaecology review for pelvic endometriosis.");
        return L;
      });
    },
    pxfcalc(el, U) {
      build(el, U, "Pseudoexfoliation tool", [["iop", "IOP (mmHg)", "e.g. 24"]], [["disc", "Optic disc/field damage"], ["narrow", "Narrow angle on gonioscopy"], ["cat", "Cataract surgery planned"], ["phaco", "Phacodonesis / poor dilation"], ["asthma", "Asthma/COPD"]], (v, g) => {
        const i = v("iop"), L = [];
        if (!n(i) || i < 3 || i > 80) return null;
        if (i >= 35) L.push("IOP " + i + ": urgent lowering (topical ± acetazolamide); same-week glaucoma review.");
        if (g("disc") || i > 21) L.push(g("disc") ? "Pseudoexfoliative glaucoma: treat to target (prostaglandin analogue" + (g("asthma") ? "; avoid timolol" : " ± timolol") + "), consider SLT; surgery if progressing." : "Ocular hypertension with PXF: low threshold to treat (higher conversion risk).");
        else L.push("PXF without glaucoma: IOP + disc check 6–12 monthly.");
        if (g("narrow")) L.push("Narrow angle: consider laser iridotomy/lens extraction.");
        if (g("cat") || g("phaco")) L.push("Cataract surgery: experienced surgeon; pupil expansion, capsular tension ring ready.");
        return L;
      });
    },
    adtkdcalc(el, U) {
      build(el, U, "ADTKD tool", [["egfr", "eGFR (mL/min/1.73m²)", "e.g. 50"], ["age", "Age (years)", "e.g. 30"], ["pcr", "Urine PCR (mg/mmol)", "e.g. 10"]], [["fam", "Affected parent/sibling (AD pattern)"], ["gout", "Gout before 30 / high urate"], ["blood", "Haematuria"], ["cysts", "Renal cysts / diabetes / low Mg"], ["anaemia", "Childhood anaemia, low BP, high K"], ["donor", "Related living donor planned"]], (v, g) => {
        const e = v("egfr"), a = v("age"), p = v("pcr"), L = [];
        if (!n(e) || e < 2 || e > 150 || !n(a) || a < 0 || a > 100 || !n(p) || p < 0 || p > 2000) return null;
        const bland = p < 50 && !g("blood");
        if (!bland) L.push("Significant proteinuria/haematuria: consider glomerular disease (biopsy may be needed).");
        if (g("fam") && bland && e < 90) L.push("Familial CKD with bland urine: suspect ADTKD — genetic testing (UMOD, MUC1 assay, REN, HNF1B).");
        if (g("gout")) L.push("Early gout: UMOD-ADTKD likely; urate lowering (allopurinol/febuxostat).");
        if (g("cysts")) L.push("Cysts/diabetes/low Mg: HNF1B — check glucose, Mg, LFT.");
        if (g("anaemia")) L.push("Childhood anaemia, low BP, high K: REN-ADTKD — consider fludrocortisone (specialist).");
        if (a < 18 && !g("fam")) L.push("Child with bland CKD, no family history: consider nephronophthisis.");
        if (g("donor")) L.push("Test related donor for family variant before donation.");
        L.push("Standard CKD care (BP, anaemia, bone); cascade testing.");
        return L;
      });
    }
  });
})();
