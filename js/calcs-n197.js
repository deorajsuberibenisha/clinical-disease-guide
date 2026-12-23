/* Calculators for batch N-197 (23 Dec 2026): mxcscore, cahcalc, mencheck, vitdcalc, predmcalc.
   Sources as named on each page: myxoedema coma reviews (Popoveniuc-style score, simplified); Endocrine Society CAH 2018;
   ATA 2015 MTC / MEN1 guideline; UK vitamin D guidelines; ADA Standards 2026/2027. */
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

    mxcscore(el, U) {
      build(el, U, "Myxoedema coma diagnostic score (Popoveniuc-style)", [["t", "Temperature (°C)", "e.g. 34"], ["hr", "Heart rate (bpm)", "e.g. 50"], ["gcs", "GCS (3–15)", "e.g. 10"]],
        [["ppt", "Precipitant present (infection, cold, drugs, stopped T4)"], ["gi", "GI: anorexia/pain/constipation (5) — ileus (15) if also ticked next"], ["ileus", "Paralytic ileus / megacolon"], ["na", "Sodium &lt; 130"], ["co2", "Hypercapnia / hypoxaemia"], ["glu", "Hypoglycaemia"], ["hypo", "Hypotension"], ["ecg", "ECG: QT long, low voltage, block"], ["eff", "Pericardial/pleural effusion or oedema"]],
        (v, g) => {
          const t = v("t"), hr = v("hr"), c = v("gcs"), L = []; let s = 0;
          if ((!isNaN(t) && (t < 20 || t > 43)) || (!isNaN(hr) && (hr < 10 || hr > 220)) || (!isNaN(c) && (c < 3 || c > 15 || c % 1))) return null;
          if (!isNaN(t)) s += t > 35 ? 0 : t >= 32 ? 10 : 20;
          if (!isNaN(c)) s += c >= 15 ? 0 : c >= 14 ? 10 : c >= 11 ? 15 : c >= 9 ? 20 : 30;
          if (!isNaN(hr)) s += hr >= 60 ? 0 : hr >= 50 ? 10 : hr >= 40 ? 20 : 30;
          if (g("ileus")) s += 15; else if (g("gi")) s += 5;
          if (g("ppt")) s += 10;
          const met = ["na", "co2", "glu"].filter(g).length; s += met * 10;
          if (g("hypo")) s += 10; if (g("ecg")) s += 10; if (g("eff")) s += 10;
          if (isNaN(t) && isNaN(hr) && isNaN(c) && !s) { L.push("Enter temperature, heart rate, GCS and tick findings."); return L; }
          L.push(`<b>Score ${s}</b>.`);
          if (s >= 60) L.push("<b>Highly suggestive of myxoedema coma: hydrocortisone 100 mg IV, then levothyroxine IV 200–400 mcg load; ICU.</b>");
          else if (s >= 25) L.push("Suggestive / at risk: treat as severe hypothyroidism, close monitoring; low threshold for full treatment.");
          else L.push("Unlikely (&lt; 25): look for other causes.");
          L.push("Send TSH, FT4 and cortisol before treatment, but do not wait for results.");
          return L;
        });
    },

    cahcalc(el, U) {
      build(el, U, "CAH glucocorticoid dosing helper", [["ht", "Height/length (cm)", "e.g. 100"], ["wt", "Weight (kg)", "e.g. 16"], ["ohp", "17-OHP (nmol/L), optional", "e.g. 150"]],
        [["sw", "Salt-wasting (high renin / low Na, high K)"], ["ill", "Intercurrent illness with fever"], ["vom", "Vomiting / unable to take oral / collapse"], ["grow", "Still growing (child/adolescent)"]],
        (v, g) => {
          const h = v("ht"), w = v("wt"), o = v("ohp"), L = [];
          if ((!isNaN(h) && (h < 40 || h > 220)) || (!isNaN(w) && (w < 1.5 || w > 200)) || (!isNaN(o) && (o < 0 || o > 3000))) return null;
          if (!isNaN(o)) L.push(o > 300 ? "17-OHP &gt; 300 nmol/L: classic CAH highly likely." : o > 30 ? "17-OHP raised (30–300): ACTH stimulation test / genetics (non-classic possible)." : "17-OHP not clearly raised (interpret by age, timing, assay).");
          if (isNaN(h) || isNaN(w)) { L.push("Enter height and weight to calculate BSA-based doses."); return L; }
          const bsa = Math.sqrt(h * w / 3600);
          L.push(`BSA ${bsa.toFixed(2)} m².`);
          if (g("grow")) L.push(`Maintenance hydrocortisone 10–15 mg/m²/day = <b>${(10 * bsa).toFixed(1)}–${(15 * bsa).toFixed(1)} mg/day</b> in 3 divided doses.`);
          else L.push("Adult: hydrocortisone 15–25 mg/day in 2–3 doses or prednisolone 5–7.5 mg/day.");
          if (g("sw")) L.push("Salt-wasting: fludrocortisone 0.05–0.2 mg/day; infants add NaCl 1–2 g/day.");
          if (g("vom")) {
            const im = w < 10 ? 25 : w < 30 ? 50 : 100; // age-band approximation by weight
            L.push(`<b>Adrenal crisis: IM/IV hydrocortisone ${im} mg now, 0.9% saline 10–20 mL/kg, glucose; hospital.</b>`);
          } else if (g("ill")) L.push("Sick-day rule: double/triple oral hydrocortisone during fever; do not change fludrocortisone.");
          return L;
        });
    },

    mencheck(el, U) {
      build(el, U, "MEN syndrome check", [["age", "Age (years)", "e.g. 28"]],
        [["pth", "Primary hyperparathyroidism"], ["net", "Pancreatic/duodenal NET (gastrinoma, insulinoma)"], ["pit", "Pituitary adenoma"], ["mtc", "Medullary thyroid carcinoma / raised calcitonin"], ["phaeo", "Phaeochromocytoma"], ["neur", "Mucosal neuromas / marfanoid habitus"], ["fam", "First-degree relative with MEN or known variant"], ["m918", "RET M918T variant"], ["c634", "RET C634 or A883F variant"], ["retmod", "Other (moderate-risk) RET variant"]],
        (v, g) => {
          const a = v("age"), L = [];
          if (!isNaN(a) && (a < 0 || a > 110)) return null;
          const m1 = ["pth", "net", "pit"].filter(g).length;
          if (m1 >= 2 || (m1 >= 1 && g("fam"))) L.push("<b>Clinical/familial MEN1 criteria met: MEN1 genetic testing; screen calcium, PTH, prolactin, IGF-1, gastrin, glucose; pancreas/pituitary MRI.</b>");
          else if (g("pth") && !isNaN(a) && a < 30) L.push("Hyperparathyroidism &lt; 30 years: test for MEN1 (and CDKN1B/CASR).");
          if (g("mtc") || g("m918") || g("c634") || g("retmod")) L.push("MTC/RET: plasma metanephrines (exclude phaeochromocytoma) before any surgery; calcium/PTH; cascade testing.");
          if (g("mtc") && g("neur")) L.push("Features of MEN2B.");
          else if (g("mtc") && (g("phaeo") || g("pth"))) L.push("Features of MEN2A.");
          if (g("m918")) L.push("<b>ATA highest risk: thyroidectomy in first year of life.</b>");
          else if (g("c634")) L.push("<b>ATA high risk: thyroidectomy at or before age 5 (calcitonin-guided).</b>");
          else if (g("retmod")) L.push("ATA moderate risk: annual calcitonin/US from age 5; surgery when calcitonin rises.");
          if (g("phaeo") && !g("mtc")) L.push("Phaeochromocytoma: consider RET, VHL, NF1, SDHx testing.");
          if (!L.length) L.push(m1 || g("fam") ? "Single feature without family history: MEN unlikely but consider testing if young or multifocal." : "Tick findings to assess for MEN1/MEN2.");
          return L;
        });
    },

    vitdcalc(el, U) {
      build(el, U, "Vitamin D status and regimen (UK-style)", [["d", "25(OH)D (nmol/L; ng/mL × 2.5)", "e.g. 20"], ["wt", "Weight (kg)", "e.g. 60"], ["ca", "Adjusted calcium (mmol/L), optional", "e.g. 2.3"]],
        [["sym", "Symptoms/bone disease (osteomalacia, fracture, myopathy)"], ["risk", "Risk factors (dark skin, covered, housebound, malabsorption, antiepileptics)"], ["anti", "Starting bisphosphonate/denosumab"], ["preg", "Pregnant/breastfeeding"], ["mal", "Malabsorption / obesity"]],
        (v, g) => {
          const d = v("d"), w = v("wt"), ca = v("ca"), L = [];
          if ((!isNaN(d) && (d < 0 || d > 500)) || (!isNaN(w) && (w < 2 || w > 300)) || (!isNaN(ca) && (ca < 1 || ca > 4))) return null;
          if (!isNaN(ca) && ca > 2.6) L.push("<b>Calcium raised: do not load — look for primary hyperparathyroidism/granulomatous disease.</b>");
          if (isNaN(d)) { L.push("Enter 25(OH)D level."); return L; }
          if (d > 250) L.push("<b>&gt; 250 nmol/L: possible toxicity — stop supplements, check calcium.</b>");
          else if (d < 25) {
            L.push("<b>Deficient (&lt; 25 nmol/L).</b> Loading ~300,000 IU over 6–10 weeks (e.g. 50,000 IU weekly × 6, or 40,000 IU daily × 7), then 800–2000 IU daily.");
            if (!isNaN(w) && w > 120) L.push("Weight &gt; 120 kg: higher, weight-based loading.");
          } else if (d < 50) L.push(g("sym") || g("risk") || g("anti") ? "Insufficient (25–50) with indication: treat — maintenance 800–2000 IU daily (loading if symptomatic or before antiresorptive)." : "Insufficient (25–50): lifestyle/sun advice and maintenance 400–800 IU daily if risk factors develop.");
          else L.push(d > 125 ? "Above recommended range: no supplement needed; avoid high doses." : "Adequate (≥ 50 nmol/L).");
          if (g("anti") && d < 50) L.push("Correct deficiency before starting antiresorptive therapy.");
          if (g("preg")) L.push("Pregnancy: ≥ 400 IU daily routinely; treat deficiency.");
          if (g("mal")) L.push("Malabsorption/obesity: may need 2–3 times higher doses.");
          L.push("Check adjusted calcium ~1 month after loading.");
          return L;
        });
    },

    predmcalc(el, U) {
      build(el, U, "Glycaemic status and diabetes-prevention plan", [["a1c", "HbA1c (%)", "e.g. 6.1"], ["fpg", "Fasting glucose (mmol/L)", "e.g. 6.2"], ["ogtt", "2-h OGTT glucose (mmol/L)", "e.g. 8.5"], ["bmi", "BMI (kg/m²)", "e.g. 29"], ["age", "Age (years)", "e.g. 45"]],
        [["gdm", "Previous gestational diabetes"], ["sa", "South Asian ethnicity"], ["hb", "Anaemia / haemoglobinopathy / CKD (HbA1c unreliable)"]],
        (v, g) => {
          const a = v("a1c"), f = v("fpg"), o = v("ogtt"), b = v("bmi"), age = v("age"), L = [];
          if ((!isNaN(a) && (a < 3 || a > 20)) || (!isNaN(f) && (f < 2 || f > 40)) || (!isNaN(o) && (o < 2 || o > 50)) || (!isNaN(b) && (b < 10 || b > 80)) || (!isNaN(age) && (age < 5 || age > 110))) return null;
          let dm = false, pre = false;
          if (!isNaN(a)) { if (a >= 6.5) dm = true; else if (a >= 5.7) pre = true; }
          if (!isNaN(f)) { if (f >= 7) dm = true; else if (f >= 5.6) pre = true; }
          if (!isNaN(o)) { if (o >= 11.1) dm = true; else if (o >= 7.8) pre = true; }
          if (isNaN(a) && isNaN(f) && isNaN(o)) { L.push("Enter HbA1c, fasting glucose or OGTT result."); return L; }
          if (g("hb") && !isNaN(a)) L.push("HbA1c may be unreliable — use glucose-based tests.");
          if (dm) L.push("<b>Diabetes range: confirm with repeat test (unless symptomatic) and manage as diabetes.</b>");
          else if (pre) {
            L.push("<b>Prediabetes (ADA criteria).</b> WHO/NICE use FPG 6.1–6.9 and HbA1c 6.0–6.4%.");
            L.push("Intensive lifestyle: weight loss 5–7% or more, ≥ 150 min/week activity; yearly retest; BP/lipids/smoking review.");
            const hi = (!isNaN(b) && b >= 35) || g("gdm") || (!isNaN(age) && age < 60 && !isNaN(b) && b >= 35);
            if (hi || (!isNaN(a) && a >= 6.0) || (!isNaN(f) && f >= 6.1)) L.push("Higher risk: consider metformin (BMI ≥ 35, age &lt; 60, prior GDM, or rising glycaemia); monitor B12.");
          } else L.push("Normoglycaemia: retest every 3 years if risk factors.");
          if (g("sa") && !isNaN(b) && b >= 23) L.push("South Asian with BMI ≥ 23: high-risk group for screening.");
          return L;
        });
    }
  });
})();
