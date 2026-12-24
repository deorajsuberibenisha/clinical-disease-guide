/* N-319 calculators: epolcalc, vincalc, botcalc, usarcalc, ckdpcalc. Sources on each page (AAGL/2021 polyp guide, BASHH/NHS VIN, ESGO BOT, ESGO uterine sarcoma, UK Renal Association 2019). */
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
    epolcalc(el, U) {
      build(el, U, "Endometrial polyp tool", [["size", "Polyp size (cm)", "e.g. 1.2"], ["age", "Age (years)", "e.g. 50"]], [["post", "Postmenopausal"], ["bleed", "Abnormal bleeding"], ["tam", "Tamoxifen / risk factors (obesity, Lynch)"], ["subf", "Subfertility"]], (v, g) => {
        const s = v("size"), a = v("age"), L = [];
        if (!n(s) || s <= 0 || s > 10 || !n(a) || a < 12 || a > 100) return null;
        let remove = false, why = [];
        if (g("bleed")) { remove = true; why.push("symptomatic"); }
        if (g("post") && (s > 2 || g("tam"))) { remove = true; why.push("postmenopausal > 2 cm or risk factors"); }
        if (!g("post") && g("tam")) { remove = true; why.push("cancer risk factors"); }
        if (g("subf")) { remove = true; why.push("subfertility (consider)"); }
        L.push(remove ? "Hysteroscopic polypectomy with histology (" + why.join(", ") + ")." : "Asymptomatic low-risk polyp: observation acceptable; re-scan if symptoms.");
        if (g("post") && g("bleed")) L.push("Postmenopausal bleeding: histology essential to exclude cancer.");
        return L;
      });
    },
    vincalc(el, U) {
      build(el, U, "VIN tool", [["age", "Age (years)", "e.g. 45"]], [["biopsy", "Punch biopsy done"], ["hsil", "Biopsy: HSIL (HPV)"], ["dvin", "Biopsy: dVIN"], ["ls", "Background lichen sclerosus"], ["smoker", "Smoker"], ["ulcer", "Ulcer/nodule"], ["immuno", "Immunosuppressed/HIV"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 10 || a > 100) return null;
        if (g("ulcer")) L.push("Ulcer/nodule: urgent biopsy to exclude invasive SCC; gynae-oncology.");
        if (!g("biopsy")) { L.push("Punch biopsy before any treatment."); return L; }
        if (g("dvin")) L.push("dVIN: excision with clear margins (imiquimod ineffective).");
        else if (g("hsil")) L.push("HSIL: imiquimod 5%, excision or laser; examine cervix, vagina, anus.");
        if (g("ls")) L.push("Lichen sclerosus: long-term potent topical steroid; lifelong review.");
        if (g("smoker")) L.push("Stop smoking — lowers recurrence.");
        if (g("immuno")) L.push("Immunosuppressed: multifocal/recurrent — close follow-up.");
        L.push("Follow up 6–12 monthly long term.");
        return L;
      });
    },
    botcalc(el, U) {
      build(el, U, "BOT tool", [["age", "Age (years)", "e.g. 32"]], [["fert", "Fertility wanted"], ["muc", "Mucinous"], ["micro", "Micropapillary pattern"], ["invimp", "Invasive implants"], ["bilat", "Bilateral"], ["staged", "Peritoneal staging done"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 10 || a > 100) return null;
        if (g("invimp")) { L.push("Invasive implants: manage as low-grade serous carcinoma — gynae-oncology MDT."); }
        L.push(g("fert") ? "Fertility-sparing: " + (g("bilat") ? "bilateral cystectomy (preserve ovarian tissue)." : "unilateral salpingo-oophorectomy (or cystectomy — higher recurrence).") : "Hysterectomy + BSO.");
        if (!g("staged")) L.push("Staging: washings, omentectomy, peritoneal biopsies (no lymphadenectomy).");
        if (g("muc")) L.push("Mucinous: appendicectomy; check CEA/CA19-9.");
        if (g("micro")) L.push("Micropapillary: higher recurrence — closer follow-up.");
        L.push("Ultrasound follow-up 6-monthly × 2 years, then yearly.");
        return L;
      });
    },
    usarcalc(el, U) {
      build(el, U, "Uterine sarcoma concern tool", [["age", "Age (years)", "e.g. 55"], ["growth", "Growth in past year (cm)", "e.g. 3"]], [["post", "Postmenopausal"], ["tam", "Tamoxifen use"], ["rt", "Prior pelvic radiation"], ["mri", "MRI suspicious (DWI restriction, necrosis, irregular)"], ["bleed", "Abnormal bleeding"]], (v, g) => {
        const a = v("age"), gr = v("growth"), L = [];
        if (!n(a) || a < 15 || a > 100 || !n(gr) || gr < 0 || gr > 30) return null;
        const pts = (g("post") && gr > 0 ? 2 : 0) + (gr >= 2 ? 1 : 0) + (g("tam") ? 1 : 0) + (g("rt") ? 1 : 0) + (g("mri") ? 3 : 0) + (g("bleed") && g("post") ? 1 : 0);
        L.push(pts >= 3 ? "High concern for sarcoma (" + pts + " pts): gynae-oncology; MRI/CT staging; en bloc hysterectomy — NO morcellation or transabdominal biopsy." : pts >= 1 ? "Some risk features (" + pts + " pts): MRI before surgery; avoid morcellation." : "Low concern: usual fibroid pathway.");
        if (g("post") && g("bleed")) L.push("Postmenopausal bleeding: endometrial assessment.");
        return L;
      });
    },
    ckdpcalc(el, U) {
      build(el, U, "CKD in pregnancy tool", [["cr", "Creatinine (µmol/L)", "e.g. 110"], ["pcr", "Urine PCR (mg/mmol)", "e.g. 50"], ["sbp", "Systolic BP (mmHg)", "e.g. 130"]], [["preg", "Currently pregnant"], ["acei", "On ACE inhibitor/ARB"], ["mmf", "On mycophenolate"], ["dial", "On dialysis"], ["tx", "Kidney transplant"]], (v, g) => {
        const c = v("cr"), p = v("pcr"), s = v("sbp"), L = [];
        if (!n(c) || c < 20 || c > 1500 || !n(p) || p < 0 || p > 2000 || !n(s) || s < 60 || s > 250) return null;
        const risk = g("dial") || c >= 180 ? "very high" : c >= 125 || p >= 100 || s >= 140 ? "high" : "moderate";
        L.push("Obstetric/renal risk: " + risk + " — joint renal–obstetric care.");
        if (g("acei")) L.push(g("preg") ? "Stop ACEi/ARB now; switch to labetalol/nifedipine." : "Plan switch from ACEi/ARB before conception.");
        if (g("mmf")) L.push(g("preg") ? "Mycophenolate: stop now (teratogenic) — switch to azathioprine; fetal medicine." : "Stop mycophenolate ≥ 6 weeks before conception.");
        L.push("Aspirin 75 mg from 12 weeks; BP target ~135/85.");
        if (p >= 300) L.push("Nephrotic-range proteinuria: LMWH thromboprophylaxis.");
        if (g("dial")) L.push("Dialysis: intensify to > 20 h/week.");
        if (g("tx")) L.push("Transplant: ideally ≥ 1 year stable graft; monitor tacrolimus levels.");
        return L;
      });
    }
  });
})();
