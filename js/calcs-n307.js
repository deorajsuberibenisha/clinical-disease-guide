/* N-307 calculators: dcdcalc, fiicalc, apscalc, esellacalc, xlhcalc. Sources on each page (EACD DCD 2019, RCPCH FII 2021, APS reviews, empty sella reviews, XLH guidelines). */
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
    dcdcalc(el, U) {
      build(el, U, "DCD screening tool", [["age", "Age (years)", "e.g. 7"], ["pct", "MABC-2 total percentile", "e.g. 5"]], [["impact", "Interferes with daily living/school"], ["early", "Onset in early development"], ["neuro", "Abnormal neurological exam/weakness/Gowers sign"], ["vision", "Visual impairment not corrected"], ["id", "Intellectual disability explains motor level"], ["adhd", "Attention/hyperactivity problems"], ["reading", "Reading/spelling difficulty"]], (v, g) => {
        const a = v("age"), p = v("pct"), L = [];
        if (!n(a) || a < 2 || a > 80 || !n(p) || p < 0 || p > 100) return null;
        if (g("neuro")) { L.push("Abnormal neurology: investigate (CK, neurology) — DCD diagnosis excluded until explained."); return L; }
        if (g("vision") || g("id")) L.push("Criterion D not met (visual/intellectual explanation) — address primary issue.");
        const a1 = p <= 16, b = g("impact"), c = g("early");
        if (a1 && b && c && !g("vision") && !g("id")) L.push("DCD criteria met" + (p <= 5 ? " (MABC-2 ≤ 5th centile)" : " (≤ 16th centile — monitor/confirm)") + (a < 5 ? "; under age 5 — diagnose cautiously, reassess." : "."));
        else L.push("Criteria not fully met (motor " + (a1 ? "≤" : ">") + " 16th centile; impact " + (b ? "yes" : "no") + "; early onset " + (c ? "yes" : "no") + ").");
        if (g("adhd")) L.push("Assess for ADHD (co-occurs ~50%).");
        if (g("reading")) L.push("Assess for dyslexia/learning disorder.");
        if (a1 && b) L.push("Task-oriented OT/physio (CO-OP, NTT); school adjustments; promote physical activity.");
        return L;
      });
    },
    fiicalc(el, U) {
      build(el, U, "FII concern tool", [["drs", "Number of doctors/hospitals consulted in 12 months", "e.g. 4"]], [["discrep", "Reported symptoms differ from independent observations"], ["settings", "Symptoms only at home / not at school"], ["child", "Child does not corroborate carer reports"], ["implaus", "Implausible or inconsistent history"], ["tests", "Carer pushes for more tests/treatments despite normal results"], ["school", "Excessive school absence/restriction"], ["induced", "Possible poisoning/suffocation/tampering (e.g. unexplained toxicology, witnessed apnoea only by carer)"]], (v, g) => {
        const d = v("drs"), L = [];
        if (!n(d) || d < 0 || d > 200) return null;
        if (g("induced")) { L.push("IMMEDIATE SERIOUS RISK: follow child protection procedures now; refer to social care/police; secure samples; do not confront carer before strategy discussion."); return L; }
        const s = ["discrep", "settings", "child", "implaus", "tests", "school"].filter(k => g(k)).length + (d >= 5 ? 1 : 0);
        L.push("Alerting signs: " + s + " (not proof of FII).");
        if (s >= 3) L.push("Perplexing presentation pathway: one responsible paediatrician; multi-agency chronology; consensus formulation; Health and Education Rehabilitation Plan; refer to social care if harm continues.");
        else if (s >= 1) L.push("Monitor; coordinate care through one lead clinician; avoid unnecessary investigations; document carefully.");
        else L.push("No alerting signs entered.");
        return L;
      });
    },
    apscalc(el, U) {
      build(el, U, "APS tool", [["age", "Age at first manifestation (years)", "e.g. 30"]], [["candida", "Chronic mucocutaneous candidiasis"], ["hpth", "Hypoparathyroidism"], ["addison", "Addison disease"], ["thyroid", "Autoimmune thyroid disease"], ["t1d", "Type 1 diabetes"], ["b12", "Pernicious anaemia/B12 deficiency"], ["vit", "Vitiligo/alopecia"], ["thyroxineplan", "Planning to start thyroxine"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 100) return null;
        const t1 = ["candida", "hpth", "addison"].filter(k => g(k)).length;
        if (t1 >= 2) L.push("APS-1 (APECED) likely (" + t1 + "/3 triad) — AIRE genetics; screen all components.");
        else if (g("addison") && (g("thyroid") || g("t1d"))) L.push("APS-2 (Schmidt) pattern.");
        else if (g("thyroid") && g("t1d")) L.push("APS-3 type pattern (thyroid + T1D, no Addison) — screen for Addison periodically.");
        else L.push("Single component — periodic screening for others if symptoms.");
        if (!g("addison")) L.push("Screen adrenal: 9 am cortisol, ACTH, 21-hydroxylase antibodies.");
        if (!g("thyroid")) L.push("TSH ± TPO antibodies.");
        if (!g("t1d")) L.push("Glucose/HbA1c.");
        L.push("B12, coeliac serology" + (g("candida") || t1 >= 1 ? ", calcium/PTH" : "") + ".");
        if (g("thyroxineplan") && !g("addison")) L.push("BEFORE thyroxine: exclude adrenal insufficiency (steroids first if present).");
        else if (g("thyroxineplan")) L.push("Ensure glucocorticoid replacement established before thyroxine.");
        return L;
      });
    },
    esellacalc(el, U) {
      build(el, U, "Empty sella tool", [["cort", "9 am cortisol (nmol/L)", "e.g. 350"], ["ft4", "Free T4 (pmol/L)", "e.g. 14"], ["prl", "Prolactin (mU/L)", "e.g. 300"]], [["secondary", "Previous pituitary surgery/radiotherapy/PPH/tumour"], ["hypogon", "Low sex steroids with low/normal LH-FSH"], ["lowigf", "Low IGF-1 for age"], ["iih", "Headache/papilloedema/obesity"], ["leak", "Clear nasal discharge"]], (v, g) => {
        const c = v("cort"), f = v("ft4"), p = v("prl"), L = [];
        if (![c, f, p].every(n) || c < 0 || c > 2000 || f < 0 || f > 100 || p < 0 || p > 20000) return null;
        const def = [];
        if (c < 100) def.push("ACTH (cortisol " + c + " — likely deficient; start hydrocortisone)");
        else if (c < 400) def.push("possible ACTH deficiency (cortisol " + c + " — dynamic test)");
        if (f < 11) def.push("TSH (fT4 " + f + " low)");
        if (g("hypogon")) def.push("gonadotrophins");
        if (g("lowigf")) def.push("GH (test before replacing)");
        L.push(def.length ? "Deficits: " + def.join("; ") + "." : "No deficit identified on entered results.");
        if (c < 400 && f < 11) L.push("Replace cortisol BEFORE thyroxine.");
        if (p > 700) L.push("Raised prolactin " + p + ": stalk effect/drugs; repeat.");
        if (g("secondary")) L.push("Secondary empty sella: higher hypopituitarism risk — full endocrine assessment.");
        if (g("iih")) L.push("Look for IIH: fundoscopy, MRV, LP pressure.");
        if (g("leak")) L.push("Possible CSF rhinorrhoea: beta-2 transferrin, ENT/neurosurgery.");
        if (!def.length && !g("secondary")) L.push("Normal function: reassure; repeat testing only if symptoms.");
        return L;
      });
    },
    xlhcalc(el, U) {
      build(el, U, "XLH tool", [["age", "Age (years)", "e.g. 3"], ["po4", "Serum phosphate (mmol/L)", "e.g. 0.8"], ["alp", "ALP (U/L)", "e.g. 600"], ["vitd", "25-OH vitamin D (nmol/L)", "e.g. 60"]], [["tmp", "TmP/GFR low (renal phosphate wasting)"], ["fam", "Affected parent (X-linked pattern)"], ["phex", "PHEX variant / high FGF23"], ["pseudo", "Fractures/pseudofractures"], ["nephro", "Nephrocalcinosis"], ["buro", "Burosumab available"]], (v, g) => {
        const a = v("age"), p = v("po4"), al = v("alp"), d = v("vitd"), L = [];
        if (![a, p, al, d].every(n) || a < 0 || a > 100 || p < 0 || p > 5 || al < 0 || al > 5000 || d < 0 || d > 500) return null;
        const lowP = a < 12 ? p < 1.2 : p < 0.8;
        if (d < 30) L.push("Vitamin D " + d + " nmol/L deficient: treat and recheck (nutritional rickets possible).");
        if (!lowP) { L.push("Phosphate " + p + " not low for age — XLH unlikely."); return L; }
        L.push("Hypophosphataemia (" + p + " mmol/L)" + (g("tmp") ? " with renal phosphate wasting." : " — measure TmP/GFR."));
        if (g("phex")) L.push("XLH confirmed.");
        else if (g("tmp")) L.push("Likely FGF23-mediated (" + (g("fam") ? "X-linked family pattern" : "test PHEX/FGF23; exclude TIO in adults") + ").");
        if (g("phex") || g("tmp")) {
          if (g("buro")) L.push(a < 18 ? "Burosumab (paediatric specialist)." : g("pseudo") ? "Adult with (pseudo)fractures: burosumab recommended." : "Adult: burosumab suggested if symptomatic.");
          else L.push("Conventional therapy: oral phosphate in divided doses + calcitriol/alfacalcidol.");
        }
        if (g("nephro")) L.push("Nephrocalcinosis: review phosphate/calcitriol doses; renal follow-up.");
        L.push("Monitor PO4, Ca, creatinine, ALP, PTH; renal US; dental, orthopaedic review.");
        return L;
      });
    }
  });
})();
