/* N-352 calculators: buriedcalc, vexascalc, prcacalc, blastocalc, hemicrcalc. Sources on each page (concealed penis reviews, VEXAS reviews, PRCA reviews, Blastocystis reviews, hemicrania reviews). */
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
    buriedcalc(el, U) {
      build(el, U, "Buried penis tool", [["spl", "Stretched penile length, fat pad depressed (cm)", "e.g. 3.5"], ["age", "Age (years; 0 for newborn)", "e.g. 0"]], [["adult", "Adult with obesity"], ["inf", "Recurrent balanitis/UTI or urine spraying"], ["ls", "White scarring (lichen sclerosus)"], ["sex", "Unable to have intercourse"], ["dm", "Diabetes or not tested"]], (v, g) => {
        const s = v("spl"), a = v("age"), L = [];
        if (!n(s) || s < 0.5 || s > 25 || !n(a) || a < 0 || a > 100) return null;
        const micro = (a < 1 && s < 2.5) || (a >= 1 && a < 12 && s < 3) || (a >= 18 && s < 7);
        if (micro) L.push("Stretched length " + s + " cm is low for age: possible micropenis — endocrine assessment.");
        else L.push("Stretched length " + s + " cm normal for age: concealed/buried penis rather than micropenis.");
        if (a < 12 && !micro) L.push("Child: reassure; avoid routine circumcision until urology review" + (g("inf") ? "; refer — recurrent infection/spraying." : "."));
        if (g("adult") || a >= 18) {
          L.push("Adult-acquired: weight-loss programme (bariatric surgery if needed); hygiene advice.");
          if (g("dm")) L.push("Check HbA1c.");
          if (g("ls") || g("inf") || g("sex")) L.push("Symptomatic: urology referral for reconstruction" + (g("ls") ? "; biopsy non-healing LS lesions." : "."));
        }
        return L;
      });
    },
    vexascalc(el, U) {
      build(el, U, "VEXAS tool", [["age", "Age (years)", "e.g. 68"], ["mcv", "MCV (fL)", "e.g. 104"]], [["male", "Male"], ["chond", "Ear/nose chondritis"], ["skin", "Neutrophilic rash (Sweet-like) or vasculitis"], ["fever", "Recurrent fever, high CRP"], ["ster", "Relapses when steroids tapered"], ["plt", "Low platelets or MDS"], ["vte", "Unprovoked venous thrombosis"]], (v, g) => {
        const a = v("age"), m = v("mcv"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(m) || m < 50 || m > 150) return null;
        let s = 0;
        if (g("male")) s++; if (a >= 50) s++; if (m > 100) s++;
        const infl = [g("chond"), g("skin"), g("fever")].filter(Boolean).length;
        s += infl; if (g("ster")) s++; if (g("plt")) s++; if (g("vte")) s++;
        L.push("Feature count " + s + "/9 (MCV " + m + ").");
        if (infl >= 1 && m > 100 && a >= 50) L.push("High suspicion: UBA1 testing, bone marrow; rheumatology + haematology.");
        else if (infl >= 1 && (m > 100 || g("plt") || g("ster"))) L.push("Possible VEXAS: consider UBA1 testing.");
        else L.push("VEXAS less likely; pursue other causes.");
        if (g("vte")) L.push("VTE: anticoagulation per standard care.");
        return L;
      });
    },
    prcacalc(el, U) {
      build(el, U, "PRCA tool", [["hb", "Haemoglobin (g/L)", "e.g. 65"], ["ret", "Reticulocytes (×10⁹/L)", "e.g. 5"], ["wbc", "White cells (×10⁹/L)", "e.g. 6"], ["plt", "Platelets (×10⁹/L)", "e.g. 250"]], [["immuno", "Immunocompromised or haemolytic disorder"], ["epo", "On erythropoietin"], ["lgl", "Lymphocytosis/LGLs on film"], ["thym", "Mediastinal mass"]], (v, g) => {
        const hb = v("hb"), r = v("ret"), w = v("wbc"), p = v("plt"), L = [];
        if (!n(hb) || hb < 20 || hb > 200 || !n(r) || r < 0 || r > 1000 || !n(w) || w < 0 || w > 300 || !n(p) || p < 0 || p > 2000) return null;
        if (hb < 70) L.push("Hb " + hb + ": transfuse per symptoms/threshold.");
        if (r >= 25) { L.push("Reticulocytes " + r + ": not PRCA pattern (marrow responding)."); return L; }
        if (w < 3 || p < 100) { L.push("Other cell lines low: aplastic anaemia/MDS/infiltration — marrow."); return L; }
        L.push("Low reticulocytes with normal WBC/platelets: PRCA pattern — bone marrow to confirm.");
        L.push("Send parvovirus B19 PCR" + (g("immuno") ? " (IVIG if positive)." : "."));
        if (g("thym")) L.push("Mediastinal mass: thymoma — thymectomy."); else L.push("CT chest for thymoma.");
        if (g("lgl")) L.push("LGL leukaemia: flow cytometry, haematology.");
        if (g("epo")) L.push("On EPO: anti-EPO antibodies — stop EPO.");
        L.push("If idiopathic: ciclosporin ± prednisolone.");
        return L;
      });
    },
    blastocalc(el, U) {
      build(el, U, "Stool protist tool", [["wks", "Duration of GI symptoms (weeks; 0 if none)", "e.g. 0"]], [["alarm", "Weight loss, bleeding, anaemia, nocturnal symptoms"], ["other", "Other causes excluded (giardia, coeliac, calprotectin)"], ["immuno", "Immunocompromised"], ["path", "Another pathogen on same stool test"]], (v, g) => {
        const w = v("wks"), L = [];
        if (!n(w) || w < 0 || w > 520) return null;
        if (g("alarm")) L.push("Alarm features: investigate (bloods, calprotectin, endoscopy) — do not attribute to protist.");
        if (g("path")) L.push("Treat the other pathogen first.");
        if (w === 0) { L.push("No symptoms: carriage — do not treat; no repeat testing."); return L; }
        if (w < 2) L.push("Short illness: likely other gastroenteritis — supportive; no protist treatment.");
        else if (!g("other")) L.push("Persistent symptoms: exclude giardia, coeliac, IBD/IBS before treating protist.");
        else L.push("Persistent symptoms, other causes excluded: consider metronidazole trial; no test of cure.");
        if (g("immuno") && w >= 2) L.push("Immunocompromised: lower threshold to treat.");
        return L;
      });
    },
    hemicrcalc(el, U) {
      build(el, U, "Hemicrania tool", [["dur", "Attack duration (minutes; 0 if continuous)", "e.g. 15"], ["freq", "Attacks per day (0 if continuous)", "e.g. 8"]], [["uni", "Strictly one-sided, same side"], ["auto", "Ipsilateral tearing, redness, nasal block or ptosis"], ["indo", "Complete response to indomethacin"], ["red", "Abnormal exam, new >50 y, or progressive"], ["gi", "Ulcer, CKD or anticoagulant"]], (v, g) => {
        const d = v("dur"), f = v("freq"), L = [];
        if (!n(d) || d < 0 || d > 1440 || !n(f) || f < 0 || f > 200) return null;
        if (g("red")) L.push("Red flags: urgent MRI brain (pituitary views).");
        if (!g("uni")) { L.push("Not strictly unilateral: hemicranias unlikely — consider migraine/other."); return L; }
        let t;
        if (d === 0) t = "hemicrania continua (if > 3 months)";
        else if (d >= 2 && d <= 30 && f > 5) t = "paroxysmal hemicrania";
        else if (d > 15 && d <= 180 && f <= 8) t = "cluster headache";
        else if (d < 2) t = "SUNCT/SUNA";
        else t = "indeterminate trigeminal autonomic cephalalgia";
        L.push("Pattern suggests " + t + (g("auto") ? " (autonomic features present)." : "."));
        if (g("indo")) L.push("Complete indomethacin response confirms PH/HC: lowest effective dose; PPI.");
        else if (/hemicrania/.test(t)) L.push("Indomethacin trial up to 150 mg/day (225 mg if needed) ~2 weeks, with PPI; MRI.");
        if (g("gi")) L.push("NSAID risk: specialist — consider alternatives (gabapentin, nerve block).");
        return L;
      });
    }
  });
})();
