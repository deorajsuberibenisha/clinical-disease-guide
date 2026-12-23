/* Calculators for batch N-217 (23 Dec 2026): amencalc, spirocalc, ctheadcalc, hapcalc. (abgcalc removed 23 Dec: duplicate of calcs-batchr abgcalc; page abg-interpretation retired as duplicate of acidbase-adult)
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
    }
  });
})();
