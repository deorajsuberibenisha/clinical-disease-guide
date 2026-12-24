/* N-357 calculators: semen21calc, uelytecalc, xrayfxcalc, nbscalc, biradscalc. Sources on each page (WHO 2021 semen manual, urine index reviews, MSK X-ray teaching, NHS/US newborn blood spot guidance, ACR BI-RADS/AAFP). */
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
    semen21calc(el, U) {
      build(el, U, "Semen analysis (WHO 2021)", [["vol", "Volume (mL)", "e.g. 2.5"], ["conc", "Concentration (million/mL)", "e.g. 20"], ["prog", "Progressive motility (%)", "e.g. 35"], ["morph", "Normal forms (%)", "e.g. 5"]], [["abst", "Abstinence outside 2–7 days or late delivery to lab"], ["fever", "Fever or illness in last 3 months"], ["steroid", "Testosterone/anabolic steroid use"]], (v, g) => {
        const vo = v("vol"), c = v("conc"), p = v("prog"), m = v("morph"), L = [];
        if (!n(vo) || vo < 0 || vo > 20 || !n(c) || c < 0 || c > 500 || !n(p) || p < 0 || p > 100 || !n(m) || m < 0 || m > 100) return null;
        const tot = vo * c, ab = [];
        if (c === 0) { L.push("Azoospermia (confirm on centrifuged sample ×2): FSH, LH, testosterone, karyotype, Y-microdeletion" + (vo < 1.4 ? "; low volume — check pH, CFTR/ejaculatory duct obstruction." : ".")); }
        else {
          if (vo < 1.4) ab.push("low volume (< 1.4 mL)");
          if (c < 16) ab.push("oligozoospermia (" + c + " < 16 M/mL" + (c < 5 ? ", severe" : "") + ")");
          if (tot < 39) ab.push("total count " + tot.toFixed(0) + " M (< 39)");
          if (p < 30) ab.push("asthenozoospermia (progressive " + p + "% < 30)");
          if (m < 4) ab.push("teratozoospermia (" + m + "% < 4)");
          L.push(ab.length ? "Below WHO 2021 lower reference limit: " + ab.join("; ") + "." : "All parameters at or above WHO 2021 lower reference limits (total " + tot.toFixed(0) + " M).");
          if (ab.length) L.push("Repeat after ~3 months; if confirmed, hormones and fertility referral" + (c < 5 ? "; karyotype and Y-microdeletion." : "."));
        }
        if (g("abst")) L.push("Collection conditions outside standard: repeat correctly collected sample.");
        if (g("fever")) L.push("Recent fever suppresses spermatogenesis for ~3 months: repeat later.");
        if (g("steroid")) L.push("Exogenous androgens suppress spermatogenesis: stop and recheck in 3–6 months.");
        L.push("Reference limits are 5th centiles, not fertility cut-offs.");
        return L;
      });
    },
    uelytecalc(el, U) {
      build(el, U, "Urine indices", [["una", "Urine Na (mmol/L)", "e.g. 15"], ["pna", "Serum Na (mmol/L)", "e.g. 132"], ["ucr", "Urine creatinine (µmol/L)", "e.g. 9000"], ["pcr", "Serum creatinine (µmol/L)", "e.g. 180"], ["uosm", "Urine osmolality (mOsm/kg; 0 if unknown)", "e.g. 450"]], [["diur", "Diuretic in last 24 h"], ["hypo", "Assessing hyponatraemia (rather than AKI)"], ["ckd", "Known CKD"]], (v, g) => {
        const un = v("una"), pn = v("pna"), uc = v("ucr"), pc = v("pcr"), uo = v("uosm"), L = [];
        if (!n(un) || un < 0 || un > 300 || !n(pn) || pn < 90 || pn > 190 || !n(uc) || uc <= 0 || uc > 60000 || !n(pc) || pc <= 0 || pc > 3000 || !n(uo) || uo < 0 || uo > 1500) return null;
        if (g("hypo")) {
          if (uo > 0 && uo < 100) L.push("Uosm " + uo + " < 100: appropriately dilute — primary polydipsia or low solute intake.");
          else if (un < 30) L.push("UNa " + un + " < 30: low effective volume (dehydration, heart failure, cirrhosis) likely.");
          else L.push("UNa " + un + " ≥ 30" + (uo > 100 ? " with concentrated urine" : "") + ": SIADH, diuretics, adrenal insufficiency, renal salt loss — assess volume, TSH, cortisol.");
          if (g("diur")) L.push("Diuretic use raises urine Na — interpret with caution.");
          return L;
        }
        const fena = (un * pc) / (pn * uc) * 100;
        L.push("FENa " + fena.toFixed(2) + "%.");
        if (g("diur")) L.push("On diuretics: FENa unreliable — use FEurea (< 35% prerenal, > 50% intrinsic).");
        else if (fena < 1) L.push("< 1%: favours prerenal (but also GN, contrast, early sepsis, HF/cirrhosis).");
        else if (fena > 3) L.push("> 3%: favours intrinsic injury (ATN).");
        else L.push("1–3%: indeterminate.");
        if (g("ckd")) L.push("CKD raises baseline FENa — less discriminatory.");
        L.push("Always pair with volume assessment and urine microscopy.");
        return L;
      });
    },
    xrayfxcalc(el, U) {
      build(el, U, "Fracture description helper", [["ang", "Angulation (degrees)", "e.g. 10"], ["disp", "Displacement (% of shaft width)", "e.g. 20"]], [["views", "Only one view available"], ["artic", "Extends into joint"], ["comm", "Comminuted"], ["physis", "Involves growth plate (child)"], ["open", "Skin breach over fracture"], ["neuro", "Distal neurovascular deficit"], ["lytic", "Underlying lytic/abnormal bone"], ["nai", "Mechanism inconsistent / non-ambulant child"]], (v, g) => {
        const a = v("ang"), d = v("disp"), L = [];
        if (!n(a) || a < 0 || a > 180 || !n(d) || d < 0 || d > 200) return null;
        if (g("neuro")) L.push("Neurovascular compromise: urgent reduction/orthopaedics.");
        if (g("open")) L.push("Open fracture: IV antibiotics, tetanus, photograph, cover, urgent orthopaedics.");
        if (g("views")) L.push("Get a second orthogonal view (and joints above/below).");
        const desc = [g("comm") ? "comminuted" : "simple", g("artic") ? "intra-articular" : "extra-articular", d > 0 ? d + "% displaced" : "undisplaced", a > 0 ? a + "° angulated" : "no angulation"];
        L.push("Description: " + desc.join(", ") + " (displacement/angulation of distal fragment).");
        if (g("artic") && (d > 0 || g("comm"))) L.push("Displaced/comminuted articular fracture: CT and orthopaedic review.");
        if (g("physis")) L.push("Physeal injury: classify Salter-Harris; compare other side; orthopaedic follow-up for growth arrest.");
        if (g("lytic")) L.push("Pathological fracture: cancer/metabolic work-up before fixation.");
        if (g("nai")) L.push("Safeguarding concern: senior review, skeletal survey per protocol.");
        if (d >= 50 || a >= 20) L.push("Significant displacement/angulation: likely needs reduction.");
        return L;
      });
    },
    nbscalc(el, U) {
      build(el, U, "Blood spot repeat checker", [["ga", "Gestation at birth (weeks)", "e.g. 39"], ["hrs", "Age at first sample (hours)", "e.g. 120"], ["days", "Clear days since last transfusion (99 if none)", "e.g. 99"]], [["tsh", "Borderline TSH reported"], ["poor", "Sample rejected (insufficient/layered)"], ["unwell", "Baby clinically unwell"]], (v, g) => {
        const ga = v("ga"), h = v("hrs"), d = v("days"), L = [];
        if (!n(ga) || ga < 22 || ga > 44 || !n(h) || h < 0 || h > 2000 || !n(d) || d < 0 || d > 99) return null;
        if (g("unwell")) L.push("Unwell baby: investigate directly — do not wait for or rely on screening.");
        if (h < 24) L.push("Sample before 24 h: repeat at 48–72 h (or per programme day).");
        if (ga < 32) L.push("Born < 32 weeks: repeat for congenital hypothyroidism (and sickle cell) per programme (e.g. at 28 days or discharge).");
        if (d < 3) L.push("Transfused " + d + " clear day(s) ago: repeat once ≥ 3 clear days after last transfusion (CF, CHT, IMD); SCD may need pre-transfusion sample or later repeat.");
        if (g("tsh")) L.push("Borderline TSH: repeat 7–10 days after first sample.");
        if (g("poor")) L.push("Rejected sample: repeat promptly (within 72 h of request).");
        if (L.length === 0) L.push("No repeat indicated: track result and inform parents.");
        return L;
      });
    },
    biradscalc(el, U) {
      build(el, U, "BI-RADS next step", [["cat", "BI-RADS category (0–6)", "e.g. 3"], ["age", "Age (years)", "e.g. 45"]], [["lump", "Clinically suspicious palpable lump"], ["grow", "Category 3 lesion has grown"], ["disc", "Biopsy result discordant with imaging"], ["dense", "Dense breasts (C or D)"]], (v, g) => {
        const c = v("cat"), a = v("age"), L = [];
        if (!n(c) || c < 0 || c > 6 || c % 1 !== 0 || !n(a) || a < 10 || a > 110) return null;
        const act = ["Incomplete: additional imaging (views/ultrasound) before final category.", "Negative: routine screening.", "Benign: routine screening.", "Probably benign (≤ 2% risk): short-interval imaging at ~6 months, then 12–24 months.", "Suspicious (> 2% to < 95%): core biopsy.", "Highly suggestive (≥ 95%): core biopsy and breast team.", "Known cancer: MDT/treatment planning."];
        L.push("BI-RADS " + c + ": " + act[c]);
        if (g("lump") && c <= 3) L.push("Suspicious lump despite imaging: triple assessment (exam, imaging, biopsy).");
        if (g("grow") && c === 3) L.push("Growth on surveillance: upgrade — biopsy.");
        if (g("disc") && c >= 4) L.push("Radiology-pathology discordance: re-biopsy or surgical excision.");
        if (g("dense") && c <= 2) L.push("Dense breasts lower mammographic sensitivity: discuss supplemental imaging if high risk.");
        if (a < 35 && c === 0) L.push("Under 35: ultrasound is usually first-line.");
        return L;
      });
    }
  });
})();
