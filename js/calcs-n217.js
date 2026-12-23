/* Calculators for batch N-217 (23 Dec 2026): amencalc, spirocalc, ctheadcalc, hapcalc, abgcalc.
   Sources as named on each page: AAFP/Patient amenorrhoea; ERS/ATS 2022; CT head resources; WHO HAP; blood gas resources. */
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

    amencalc(el, U) {
      build(el, U, "Amenorrhoea: likely category", [["fsh", "FSH (IU/L)", "e.g. 6"], ["prl", "Prolactin (mIU/L)", "e.g. 400"], ["tsh", "TSH (mU/L)", "e.g. 2"], ["bmi", "BMI (kg/m²)", "e.g. 17"], ["age", "Age (years)", "e.g. 22"]],
        [["hcg", "Pregnancy test positive"], ["primary", "Never menstruated (primary)"], ["breast", "No breast development"], ["andro", "Hirsutism/acne or high testosterone"], ["pcosus", "Polycystic ovaries on ultrasound"], ["exer", "Excessive exercise / weight loss / stress"], ["dc", "Previous D&C / uterine surgery"], ["pph", "Severe postpartum haemorrhage"], ["drug", "Antipsychotic / metoclopramide"]],
        (v, g) => {
          const f = v("fsh"), p = v("prl"), t = v("tsh"), b = v("bmi"), a = v("age"), L = [];
          if ((!isNaN(f) && (f < 0 || f > 300)) || (!isNaN(p) && (p < 0 || p > 100000)) || (!isNaN(t) && (t < 0 || t > 200)) || (!isNaN(b) && (b < 8 || b > 80)) || (!isNaN(a) && (a < 8 || a > 60))) return null;
          if (g("hcg")) { L.push("<b>Pregnant — manage pregnancy.</b>"); return L; }
          if (!isNaN(t) && t > 4.5) L.push("Raised TSH: hypothyroidism (can raise prolactin).");
          if (!isNaN(p) && p > 1000) L.push(p > 3000 ? "<b>Marked hyperprolactinaemia: MRI pituitary (prolactinoma?).</b>" : "Raised prolactin: repeat, check drugs/TSH; MRI if persistent." + (g("drug") ? " Drug-induced likely." : ""));
          if (!isNaN(f) && f > 25) L.push("<b>High FSH: ovarian insufficiency — repeat in 4–6 weeks" + ((g("primary") || (!isNaN(a) && a < 30)) ? "; karyotype (Turner/fragile X premutation)" : "") + "; oestrogen replacement.</b>");
          else if (!isNaN(f)) {
            if (g("andro") || g("pcosus")) L.push("Normal FSH + androgen excess/PCO: likely PCOS — metabolic screen, endometrial protection.");
            else if (g("exer") || (!isNaN(b) && b < 18.5)) L.push("Low/normal FSH with low weight/exercise/stress: functional hypothalamic amenorrhoea — weight restoration, bone health.");
            else if (g("pph")) L.push("<b>Post-PPH: Sheehan syndrome — check pituitary function (cortisol first).</b>");
            else L.push("Low/normal FSH: hypothalamic or pituitary cause — consider MRI.");
          }
          if (g("dc")) L.push("Previous curettage: consider Asherman syndrome (hysteroscopy).");
          if (g("primary") && g("breast")) L.push("Primary amenorrhoea without breasts: FSH + karyotype.");
          else if (g("primary")) L.push("Primary with breasts: check uterus/vagina on ultrasound (MRKH, outflow obstruction, AIS).");
          if (!L.length) L.push("Enter FSH, prolactin and TSH after a negative pregnancy test.");
          return L;
        });
    },

    spirocalc(el, U) {
      build(el, U, "Spirometry interpretation", [["fev1z", "FEV1 z-score", "e.g. -2.8"], ["fvcz", "FVC z-score", "e.g. -0.9"], ["ratz", "FEV1/FVC z-score", "e.g. -2.4"], ["ratio", "FEV1/FVC (decimal, post-BD)", "e.g. 0.62"], ["fev1p", "FEV1 % predicted", "e.g. 58"], ["bdr", "BD change in FEV1 (% of predicted)", "e.g. 6"]],
        [["poorq", "Poor quality / not repeatable"], ["tlc", "TLC below LLN on lung volumes"]],
        (v, g) => {
          const a = v("fev1z"), b = v("fvcz"), r = v("ratz"), ra = v("ratio"), fp = v("fev1p"), bd = v("bdr"), L = [];
          if ([a, b, r].some(x => !isNaN(x) && (x < -10 || x > 6)) || (!isNaN(ra) && (ra < 0.2 || ra > 1)) || (!isNaN(fp) && (fp < 5 || fp > 200)) || (!isNaN(bd) && (bd < -50 || bd > 100))) return null;
          if (g("poorq")) L.push("<b>Poor quality — interpret with caution / repeat.</b>");
          const obs = !isNaN(r) ? r < -1.645 : (!isNaN(ra) ? ra < 0.7 : null);
          const lowfvc = !isNaN(b) && b < -1.645;
          if (obs === null && isNaN(b)) return ["Enter FEV1/FVC z-score (or ratio) and FVC z-score."];
          if (obs && lowfvc) L.push("<b>Obstruction with low FVC: mixed defect or air trapping — measure lung volumes.</b>");
          else if (obs) L.push("<b>Airflow obstruction</b> (ratio below LLN" + (isNaN(r) ? " — fixed 0.70 used" : "") + ").");
          else if (lowfvc) L.push(g("tlc") ? "<b>Restrictive defect (TLC &lt; LLN).</b>" : "Low FVC with preserved ratio: possible restriction — confirm with TLC.");
          else if (!isNaN(a) && a < -1.645) L.push("Low FEV1 with preserved ratio (PRISm).");
          else L.push("Spirometry within normal limits.");
          if (!isNaN(a) && (obs || lowfvc || a < -1.645)) L.push(`Severity (FEV1 z ${a}): ${a > -2.5 ? "mild" : a >= -4 ? "moderate" : "severe"}.`);
          if (obs && !isNaN(ra) && ra < 0.7 && !isNaN(fp)) L.push(`GOLD grade ${fp >= 80 ? 1 : fp >= 50 ? 2 : fp >= 30 ? 3 : 4} (FEV1 ${fp}% predicted).`);
          if (!isNaN(bd)) L.push(bd > 10 ? "Significant bronchodilator response (&gt; 10% predicted) — supports asthma." : "No significant bronchodilator response.");
          if (!isNaN(ra) && !isNaN(r) && ra < 0.7 && r >= -1.645) L.push("Note: ratio &lt; 0.70 but above LLN — fixed ratio may overdiagnose (older adults).");
          return L;
        });
    },

    ctheadcalc(el, U) {
      build(el, U, "CT head findings: urgent actions", [["shift", "Midline shift (mm)", "e.g. 7"], ["gcs", "GCS", "e.g. 12"]],
        [["edh", "Extradural (lens-shaped)"], ["sdh", "Subdural (crescent)"], ["sah", "Subarachnoid blood"], ["ich", "Intraparenchymal haemorrhage"], ["ivh", "Intraventricular blood / hydrocephalus"], ["cist", "Effaced basal cisterns"], ["isch", "Early ischaemic signs / hyperdense MCA"], ["fx", "Skull fracture (depressed/base)"], ["anticoag", "On anticoagulant"], ["pneumo", "Pneumocephalus"]],
        (v, g) => {
          const s = v("shift"), gc = v("gcs"), L = [];
          if ((!isNaN(s) && (s < 0 || s > 40)) || (!isNaN(gc) && (gc < 3 || gc > 15 || gc % 1))) return null;
          const bleed = g("edh") || g("sdh") || g("ich") || g("sah") || g("ivh");
          if (g("edh")) L.push("<b>Extradural haematoma: urgent neurosurgery (may deteriorate rapidly).</b>");
          if (g("sdh")) L.push("Subdural: neurosurgical opinion (urgent if thick, shift or GCS drop).");
          if (g("sah")) L.push("<b>SAH: CTA for aneurysm, nimodipine, neurosurgery.</b>");
          if (g("ich")) L.push("Intracerebral haemorrhage: BP control, reverse anticoagulation, neurosurgery/stroke team.");
          if (g("ivh")) L.push("<b>IVH/hydrocephalus: neurosurgery (EVD).</b>");
          if (g("cist") || (!isNaN(s) && s > 5)) L.push("<b>Mass effect (effaced cisterns / shift &gt; 5 mm): raised ICP measures, head-up, osmotherapy, urgent neurosurgery.</b>");
          if (g("isch")) L.push(bleed ? "Ischaemic signs plus blood — not a thrombolysis candidate." : "<b>Early ischaemia: stroke team — thrombolysis/thrombectomy assessment (CTA, ASPECTS).</b>");
          if (g("fx")) L.push("Skull fracture: neurosurgery if depressed/open; base of skull — watch CSF leak.");
          if (g("pneumo")) L.push("Pneumocephalus: implies open fracture/dural breach.");
          if (g("anticoag") && bleed) L.push("<b>Reverse anticoagulation now.</b>");
          if (!isNaN(gc) && gc <= 8) L.push("<b>GCS ≤ 8: secure airway.</b>");
          if (!L.length) L.push("No critical findings ticked — still obtain radiologist report; early stroke CT may be normal.");
          return L;
        });
    },

    hapcalc(el, U) {
      build(el, U, "Household air pollution exposure", [["hrs", "Hours per day near fire/stove", "e.g. 4"], ["yrs", "Years of exposure", "e.g. 25"]],
        [["solid", "Wood/dung/crop waste/coal fuel"], ["kero", "Kerosene for cooking/lighting"], ["indoor", "Cooking indoors without chimney/hood"], ["child", "Child &lt; 5 in household"], ["preg", "Pregnant woman in household"], ["sympt", "Chronic cough/breathlessness"], ["coheat", "Charcoal/coal heater in closed room"]],
        (v, g) => {
          const h = v("hrs"), y = v("yrs"), L = [];
          if ((!isNaN(h) && (h < 0 || h > 24)) || (!isNaN(y) && (y < 0 || y > 100))) return null;
          const pol = g("solid") || g("kero");
          if (!pol) { L.push("Clean fuel reported — low HAP exposure."); if (g("coheat")) L.push("<b>Closed-room charcoal heater: CO poisoning risk — ventilate, CO alarm.</b>"); return L; }
          if (!isNaN(h) && !isNaN(y)) { const hy = h * y; L.push(`Exposure ${hy.toFixed(0)} hour-years${hy >= 100 ? " — <b>high (COPD risk comparable to smoking)</b>" : ""}.`); }
          if (g("sympt")) L.push("<b>Symptoms: spirometry for COPD (biomass COPD), CXR if indicated.</b>");
          if (g("child")) L.push("Child &lt; 5: high pneumonia risk — keep away from hearth, vaccinate (PCV, Hib), early care for fast breathing.");
          if (g("preg")) L.push("Pregnancy: low birthweight/stillbirth risk — reduce exposure.");
          if (g("coheat")) L.push("<b>Charcoal heater in closed room: CO poisoning risk.</b>");
          L.push(g("indoor") ? "Advise: switch to LPG/electric (induction), chimney or outdoor cooking, ventilation, dry fuel." : "Advise: move to clean fuels (LPG/electric); maintain ventilation.");
          return L;
        });
    },

    abgcalc(el, U) {
      build(el, U, "Blood gas stepwise interpreter", [["ph", "pH", "e.g. 7.21"], ["pco2", "PaCO₂ (mmHg; kPa × 7.5)", "e.g. 25"], ["hco3", "HCO₃⁻ (mmol/L)", "e.g. 10"], ["na", "Na⁺ (mmol/L)", "e.g. 138"], ["cl", "Cl⁻ (mmol/L)", "e.g. 104"], ["alb", "Albumin (g/L)", "e.g. 30"]],
        [["chronic", "Chronic respiratory disease (for compensation)"]],
        (v, g) => {
          const ph = v("ph"), c = v("pco2"), h = v("hco3"), na = v("na"), cl = v("cl"), al = v("alb"), L = [];
          if ((!isNaN(ph) && (ph < 6.5 || ph > 8)) || (!isNaN(c) && (c < 5 || c > 200)) || (!isNaN(h) && (h < 1 || h > 70)) || (!isNaN(na) && (na < 90 || na > 200)) || (!isNaN(cl) && (cl < 50 || cl > 150)) || (!isNaN(al) && (al < 5 || al > 70))) return null;
          if (isNaN(ph) || isNaN(c) || isNaN(h)) return ["Enter pH, PaCO₂ and HCO₃⁻."];
          const acid = ph < 7.35, alk = ph > 7.45;
          let prim = "";
          if (acid) prim = h < 22 ? "metabolic acidosis" : c > 45 ? "respiratory acidosis" : "acidaemia (check values)";
          else if (alk) prim = h > 26 ? "metabolic alkalosis" : c < 35 ? "respiratory alkalosis" : "alkalaemia (check values)";
          else prim = (h < 22 && c < 35) ? "normal pH with low HCO₃⁻ and CO₂ (mixed or compensated)" : (h > 26 && c > 45) ? "normal pH with high HCO₃⁻ and CO₂ (mixed or compensated)" : "normal acid-base";
          L.push(`pH ${ph}: <b>${prim}</b>.`);
          if (h < 22) {
            const exp = 1.5 * h + 8;
            L.push(`Winter's expected PaCO₂ ${exp.toFixed(1)} ± 2: ${c > exp + 2 ? "<b>additional respiratory acidosis</b>" : c < exp - 2 ? "<b>additional respiratory alkalosis</b>" : "appropriate compensation"}.`);
          } else if (prim === "metabolic alkalosis") {
            const exp = 40 + 0.7 * (h - 24); L.push(`Expected PaCO₂ ≈ ${exp.toFixed(0)} mmHg.`);
          } else if (prim === "respiratory acidosis") {
            const exp = 24 + (g("chronic") ? 3.5 : 1) * (c - 40) / 10; L.push(`Expected HCO₃⁻ ≈ ${exp.toFixed(0)} (${g("chronic") ? "chronic" : "acute"}): ${h > exp + 2 ? "additional metabolic alkalosis" : h < exp - 2 ? "additional metabolic acidosis" : "appropriate"}.`);
          } else if (prim === "respiratory alkalosis") {
            const exp = 24 - (g("chronic") ? 5 : 2) * (40 - c) / 10; L.push(`Expected HCO₃⁻ ≈ ${exp.toFixed(0)} (${g("chronic") ? "chronic" : "acute"}).`);
          }
          if (!isNaN(na) && !isNaN(cl)) {
            let ag = na - (cl + h); const raw = ag;
            if (!isNaN(al)) ag = ag + 0.25 * (40 - al);
            L.push(`Anion gap ${raw.toFixed(0)}${!isNaN(al) ? " (albumin-corrected " + ag.toFixed(0) + ")" : ""}: ${ag > 16 ? "<b>high</b>" : "normal"}.`);
            if (ag > 16 && h < 24) {
              const dr = (ag - 12) / (24 - h);
              L.push(`Delta ratio ${dr.toFixed(2)}: ${dr < 0.4 ? "hyperchloraemic NAGMA" : dr < 0.8 ? "mixed HAGMA + NAGMA" : dr <= 2 ? "pure HAGMA" : "HAGMA + metabolic alkalosis"}.`);
              L.push("HAGMA causes: lactate, ketones, renal failure, toxins (methanol, ethylene glycol, salicylate, metformin) — check osmolar gap.");
            } else if (h < 22) L.push("NAGMA causes: diarrhoea, RTA, saline, acetazolamide.");
          }
          return L;
        });
    }
  });
})();
