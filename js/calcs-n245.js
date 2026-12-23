/* N-245 calculators: b12calc, pulcalc, ggtcalc, dxacalc, idwacalc. Sources on each page (NICE NG239, NICE NG126, BSG 2018/2021, WHO/ISCD/NOGG, ESC HF). */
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
    b12calc(el, U) {
      build(el, U, "Vitamin B12 status", [["tot", "Total B12 (ng/L, optional)", "e.g. 160"], ["act", "Active B12 (pmol/L, optional)", "e.g. 30"], ["mma", "Methylmalonic acid (µmol/L, optional)", "e.g. 0.5"]], [["neuro", "Neurological features (paraesthesia, ataxia, cognitive)"], ["anaemia", "Anaemia/macrocytosis"], ["if", "Intrinsic factor antibody positive"], ["diet", "Vegan/vegetarian diet"], ["drug", "Metformin or long-term PPI"], ["surg", "Gastrectomy/bariatric/ileal resection"], ["n2o", "Recreational nitrous oxide"], ["preg", "Pregnant"]], (v, g) => {
        const t = v("tot"), a = v("act"), m = v("mma"), L = [];
        if ((n(t) && (t < 10 || t > 5000)) || (n(a) && (a < 1 || a > 500)) || (n(m) && (m < 0 || m > 100))) return null;
        if (!n(t) && !n(a)) { L.push("Enter total or active B12."); return L; }
        let st = "ind";
        if ((n(t) && t < 180) || (n(a) && a < 25)) st = "def";
        else if ((n(t) && t > 350) || (n(a) && a > 70)) st = "ok";
        if (st === "ind" && n(m)) st = m > 0.45 ? "def" : "ok";
        L.push(st === "def" ? "Vitamin B12 deficiency confirmed (NICE NG239 thresholds)." : st === "ok" ? "Deficiency unlikely on these results." : "Indeterminate — check MMA (or repeat/active B12); treat if strong clinical suspicion.");
        if (g("preg") && st !== "ok") L.push("Pregnancy lowers total B12 physiologically — interpret with care.");
        if (st !== "ok" || g("neuro")) {
          if (g("neuro")) L.push("Neurological features: URGENT hydroxocobalamin 1 mg IM alternate days until no further improvement, then every 2 months — do not wait for results if strongly suspected.");
          else if (g("if") || g("surg")) L.push("Malabsorption (pernicious anaemia/surgery): hydroxocobalamin 1 mg IM 3×/week for 2 weeks, then every 2–3 months lifelong — or oral ≥ 1 mg daily.");
          else if (g("diet")) L.push("Dietary: oral cyanocobalamin (50–150 µg or 1 mg daily) plus dietary advice.");
          else L.push("Treat: IM loading or oral ≥ 1 mg daily; check IF antibodies for cause.");
          if (g("drug")) L.push("Metformin/PPI: review need; monitor B12.");
          if (g("n2o")) L.push("Nitrous oxide: stop; myelopathy can occur with normal B12 — MMA/homocysteine help.");
          L.push("Check folate; treat B12 before folate. If severe anaemia, monitor potassium.");
        }
        if (st === "ok" && g("neuro")) L.push("Normal results with neurology: consider other causes (but treat if N₂O use or strong suspicion).");
        return L;
      });
    },
    pulcalc(el, U) {
      build(el, U, "Pregnancy of unknown location — hCG", [["h1", "First hCG (IU/L)", "e.g. 1200"], ["h2", "Second hCG ~48 h later (IU/L)", "e.g. 2100"], ["hrs", "Hours between samples", "e.g. 48"]], [["unstable", "Haemodynamic instability / collapse"], ["pain", "Significant pain or shoulder-tip pain"], ["mass", "Adnexal mass or free fluid on TVUS"], ["ivf", "IVF / previous ectopic / tubal surgery"]], (v, g) => {
        const a = v("h1"), b = v("h2"), hr = v("hrs"), L = [];
        if (!n(a) || a < 1 || a > 1e6 || (n(b) && (b < 0 || b > 1e6)) || (n(hr) && (hr < 1 || hr > 240))) return null;
        if (g("unstable")) { L.push("UNSTABLE: suspected ruptured ectopic — resuscitate, urgent gynaecology/theatre regardless of hCG."); return L; }
        if (g("pain") || g("mass")) L.push("Pain or adnexal mass/fluid: same-day gynaecology review — ectopic until proven otherwise.");
        if (!n(b)) { L.push("Repeat hCG as near as possible to 48 h (not earlier)." + (a >= 1500 ? " hCG ≥ 1500 with empty uterus: ectopic concern — senior review." : "")); return L; }
        if (n(hr) && hr < 44) L.push("Sample interval < 48 h — interpret cautiously (NICE: no earlier than 48 h).");
        const ch = (b - a) / a * 100;
        L.push("hCG change " + (ch >= 0 ? "+" : "") + ch.toFixed(0) + "% over " + (n(hr) ? hr : 48) + " h.");
        if (ch > 63) L.push("Rise > 63%: likely developing intrauterine pregnancy — repeat TVUS (sooner if hCG ≥ 1500 IU/L: " + (b >= 1500 ? "now ≥ 1500 — scan to locate" : "below 1500") + "). Ectopic still possible; heterotopic rare" + (g("ivf") ? " (higher after IVF)." : "."));
        else if (ch < -50) L.push("Fall > 50%: likely failing pregnancy — urine pregnancy test in 2 weeks; return if positive or symptoms.");
        else L.push("Change between −50% and +63%: suboptimal — clinical review in early pregnancy unit within 24 h (higher ectopic risk).");
        if (g("ivf")) L.push("High-risk history: lower threshold for review.");
        L.push("Clinical symptoms override hCG numbers.");
        return L;
      });
    },
    ggtcalc(el, U) {
      build(el, U, "Raised GGT", [["ggt", "GGT (U/L)", "e.g. 150"], ["uln", "GGT upper limit of normal (U/L)", "e.g. 50"], ["alp", "ALP × ULN (optional)", "e.g. 1"], ["alt", "ALT × ULN (optional)", "e.g. 1.5"]], [["etoh", "Alcohol above guideline / AUDIT-C positive"], ["met", "Obesity, diabetes or metabolic syndrome"], ["drug", "Enzyme inducer (phenytoin, carbamazepine, rifampicin…)"], ["hf", "Heart failure"], ["itch", "Itch, jaundice, RUQ pain"], ["mcv", "Raised MCV"]], (v, g) => {
        const x = v("ggt"), u = v("uln"), ap = v("alp"), al = v("alt"), L = [];
        if (!n(x) || x < 1 || x > 10000 || !n(u) || u < 10 || u > 200 || (n(ap) && (ap < 0.1 || ap > 50)) || (n(al) && (al < 0.1 || al > 100))) return null;
        const r = x / u;
        if (r <= 1) { L.push("GGT within normal range."); if (n(ap) && ap > 1) L.push("Raised ALP with normal GGT: bone, pregnancy or growth — not hepatic."); return L; }
        L.push("GGT " + r.toFixed(1) + " × ULN.");
        const chol = n(ap) && ap > 1;
        if (chol || g("itch")) L.push("Cholestatic pattern: ultrasound (duct dilatation), AMA, consider MRCP; review drugs.");
        if (g("etoh")) L.push("Alcohol likely contributor" + (g("mcv") ? " (raised MCV supports)" : "") + ": brief intervention, thiamine if dependent; GGT should fall within 2–6 weeks of abstinence.");
        if (g("drug")) L.push("Enzyme induction: an isolated rise < 3 × ULN usually needs no action.");
        if (g("met")) L.push("MASLD likely: ultrasound, FIB-4, weight loss, cardiometabolic risk management.");
        if (g("hf")) L.push("Hepatic congestion: optimise heart failure.");
        const other = (n(al) && al > 1) || chol;
        if (other || r >= 3 || (!g("etoh") && !g("drug") && !g("met") && !g("hf"))) L.push("Liver screen: HBsAg, anti-HCV, ferritin/TSAT, autoantibodies/immunoglobulins, ultrasound; FIB-4 for fibrosis (BSG 2018).");
        else L.push("Address cause and repeat LFTs in 3–6 months.");
        return L;
      });
    },
    dxacalc(el, U) {
      build(el, U, "DXA interpretation", [["age", "Age (years)", "e.g. 66"], ["t", "Lowest T-score (hip/femoral neck/spine)", "e.g. -2.1"], ["z", "Z-score (optional, if < 50/premenopausal)", "e.g. -1.0"], ["hip", "FRAX 10-yr hip fracture % (optional)", "e.g. 3.5"], ["mof", "FRAX 10-yr major osteoporotic % (optional)", "e.g. 18"]], [["young", "Premenopausal woman or man < 50"], ["fx", "Previous fragility fracture (hip or vertebral)"], ["steroid", "Glucocorticoids ≥ 3 months"], ["oa", "Spinal OA/fractures inflating spine BMD"], ["deno", "Currently on denosumab"]], (v, g) => {
        const a = v("age"), t = v("t"), z = v("z"), h = v("hip"), m = v("mof"), L = [];
        if (!n(a) || a < 18 || a > 110 || (!n(t) && !n(z)) || (n(t) && (t < -7 || t > 5)) || (n(z) && (z < -7 || z > 5)) || (n(h) && (h < 0 || h > 100)) || (n(m) && (m < 0 || m > 100))) return null;
        if (g("young")) {
          if (!n(z)) { L.push("Use the Z-score in premenopausal women and men under 50."); return L; }
          L.push(z <= -2 ? "Z-score " + z + ": below expected range for age — secondary causes work-up (Ca, vit D, PTH, TFT, coeliac, testosterone, steroids, myeloma)." : "Z-score " + z + ": within expected range for age.");
          if (g("fx")) L.push("Fragility fracture in a young adult: specialist referral.");
          return L;
        }
        if (!n(t)) { L.push("Enter the T-score."); return L; }
        L.push("T-score " + t + ": " + (t <= -2.5 ? (g("fx") ? "severe (established) osteoporosis." : "osteoporosis.") : t < -1 ? "osteopenia (low bone mass)." : "normal."));
        if (g("oa")) L.push("Spine may be falsely high — base decisions on hip/femoral neck.");
        const frax = (n(h) && h >= 3) || (n(m) && m >= 20);
        if (g("fx") || t <= -2.5) L.push("Treat: oral bisphosphonate (alendronate 70 mg weekly) + calcium/vitamin D; IV zoledronate or denosumab if intolerant; anabolic agent if very high risk.");
        else if (t < -1 && (frax || g("steroid"))) L.push("Osteopenia with high fracture risk" + (g("steroid") ? " / glucocorticoids" : "") + ": treat (bisphosphonate).");
        else if (t < -1) L.push(n(h) || n(m) ? "Osteopenia, FRAX below threshold: lifestyle, calcium/vitamin D, falls prevention; repeat DXA in 2–5 years." : "Osteopenia: calculate FRAX with femoral neck BMD to decide.");
        else L.push("Normal: lifestyle measures; reassess if risk changes.");
        if (g("deno")) L.push("Denosumab: never stop abruptly — rebound vertebral fractures; plan bisphosphonate transition.");
        L.push("Secondary cause bloods if low BMD: calcium, vit D, PTH, TFT, renal/liver, coeliac, myeloma screen (men: testosterone).");
        return L;
      });
    },
    idwacalc(el, U) {
      build(el, U, "Iron stores", [["hb", "Haemoglobin (g/L)", "e.g. 128"], ["ferr", "Ferritin (µg/L)", "e.g. 14"], ["tsat", "Transferrin saturation (%, optional)", "e.g. 18"], ["crp", "CRP (mg/L, optional)", "e.g. 3"], ["age", "Age (years)", "e.g. 29"]], [["male", "Male"], ["postmeno", "Postmenopausal"], ["hf", "Heart failure"], ["ckd", "CKD"], ["rls", "Restless legs"], ["hmb", "Heavy menstrual bleeding"], ["gi", "GI symptoms"]], (v, g) => {
        const h = v("hb"), f = v("ferr"), ts = v("tsat"), c = v("crp"), a = v("age"), L = [];
        if (!n(h) || h < 30 || h > 220 || !n(f) || f < 0 || f > 10000 || !n(a) || a < 12 || a > 110 || (n(ts) && (ts < 0 || ts > 100)) || (n(c) && (c < 0 || c > 700))) return null;
        const anaemic = g("male") ? h < 130 : h < 120;
        const infl = (n(c) && c > 10) || g("hf") || g("ckd");
        let id = f < 30 || (infl && f < 100 && (!n(ts) || ts < 20));
        if (g("hf") && f >= 100 && f < 300 && n(ts) && ts < 20) id = true;
        if (!id) { L.push("Ferritin " + f + ": iron deficiency unlikely" + (infl && !n(ts) ? " — but check TSAT with inflammation." : ".")); if (g("rls") && f < 75) L.push("Restless legs: replace iron to ferritin > 75."); return L; }
        L.push((anaemic ? "Iron deficiency ANAEMIA (Hb " + h + ")" : "Iron deficiency without anaemia (Hb " + h + ")") + ".");
        if (g("male") || g("postmeno")) L.push(a >= 50 || g("gi") ? "Bidirectional endoscopy + coeliac serology (BSG)." : "Coeliac serology; discuss GI investigation (younger asymptomatic man).");
        else { L.push("Coeliac serology."); if (g("hmb")) L.push("Heavy menstrual bleeding: tranexamic acid / LNG-IUS; gynaecology if persistent."); if (g("gi")) L.push("GI symptoms: GI investigation."); }
        if (g("hf")) L.push("Heart failure with iron deficiency: IV iron (improves symptoms, reduces HF hospitalisation).");
        else if (g("ckd")) L.push("CKD: IV iron often preferred.");
        else L.push("Oral iron once daily or alternate days for 3 months; target ferritin > 50; recheck after course.");
        if (g("rls")) L.push("Restless legs: aim ferritin > 75.");
        return L;
      });
    }
  });
})();
