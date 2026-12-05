/* New-disease batch N-44 calculators (5 Dec 2026, session f75a768b). File: js/calcs-n44.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  porphplan(el, U) {
    el.innerHTML = `<h4>Acute porphyria — test result and attack plan (Merck 2026)</h4><div class="row"><label>Urine PBG screen${"<select data-k=\"scr\"><option value=\"u\">Not done</option><option value=\"p\">Positive</option><option value=\"n\">Negative</option></select>"}</label><label>Urine PBG (mg/g creatinine)<input type="number" data-k="pbg" min="0" max="500" step="0.1"></label><label>Urine ALA (mg/g creatinine)<input type="number" data-k="ala" min="0" max="500" step="0.1"></label><label>Weight (kg)<input type="number" data-k="wt" min="20" max="250" step="0.1"></label><label>Sodium (mmol/L)<input type="number" data-k="na" min="90" max="170" step="1"></label><label>Age (years)<input type="number" data-k="age" min="5" max="100" step="1"></label></div><div class="checks">${chk("car", "Known gene carrier (may have high baseline PBG)")}${chk("wk", "Any muscle weakness or bulbar signs")}${chk("sz", "Seizure")}${chk("vom", "Vomiting — cannot take oral sugar")}${chk("trig", "Possible trigger: new drug, fasting, alcohol, infection, luteal phase")}${chk("rec", "Recurrent or predictable attacks")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => parseFloat(g(k).value), out = U.$(".out", el), L = [];
      const scr = g("scr").value, pbg = n("pbg"), ala = n("ala"), wt = n("wt"), na = n("na"), age = n("age");
      let att = false;
      if (!isNaN(pbg) || !isNaN(ala)) {
        const hi = (!isNaN(pbg) && pbg > 10) || (!isNaN(ala) && ala > 10);
        if (hi) { att = true; L.push("<b>PBG/ALA above 10 mg/g creatinine → acute porphyric attack</b>" + (c("car") ? " — but known carriers can excrete similar amounts between attacks; judge with the clinical picture." : ".")); }
        else L.push("PBG and ALA not raised → an acute porphyric attack is unlikely; look for another cause.");
        if (!isNaN(ala) && ala > 10 && !isNaN(pbg) && pbg <= 10) L.push("High ALA with normal PBG → consider lead poisoning, ALAD-deficiency porphyria or tyrosinaemia type 1.");
      } else if (scr === "p") { att = true; L.push("Screen positive → send quantitative PBG, ALA and creatinine on the same random urine; treat now if the picture fits."); }
      else if (scr === "n") L.push("Screen negative → quantitative test only if suspicion stays high.");
      else L.push("Send a urine PBG screen in any unexplained severe abdominal pain with vomiting, constipation, tachycardia, weakness, bulbar or psychiatric symptoms.");
      if (att) {
        if (c("trig")) L.push("Stop every possible trigger — check each drug in a porphyria drug database.");
        const sev = c("wk") || c("sz") || (!isNaN(na) && na < 135);
        if (!isNaN(wt)) L.push("IV heme 3–4 mg/kg once daily × 4 days = <b>" + (wt * 3).toFixed(0) + "–" + (wt * 4).toFixed(0) + " mg/day</b>" + (sev ? " — <b>start immediately</b> (weakness, seizure or low sodium)." : " — start now if the attack is not mild.") + " Give with albumin where possible.");
        else L.push("Enter weight for the heme dose (3–4 mg/kg daily × 4 days)." + (sev ? " Severe features — start heme immediately." : ""));
        L.push("Dextrose 300–500 g/day: " + (c("vom") ? "IV — 3 L of 10% over 24 h (125 mL/h) via central line, or 1 L of 50% to limit fluid and hyponatraemia." : "by mouth if tolerated; IV if vomiting."));
        if (!isNaN(na) && na < 135) L.push("Sodium " + na + " mmol/L — avoid hypotonic fluids; check magnesium; SIADH likely.");
        if (c("sz")) L.push("Seizure: correct sodium and magnesium; use levetiracetam — avoid barbiturates, phenytoin and other antiseizure drugs.");
        if (c("wk")) L.push("Weakness/bulbar signs: monitor respiratory function and SpO2 continuously — risk of respiratory failure.");
        L.push("Symptoms: opioids for pain, ondansetron for vomiting. Monitor HR, BP, fluids, electrolytes, bladder, power, reflexes.");
      }
      if (c("rec")) L.push("Recurrent attacks (adults): givosiran 2.5 mg/kg SC monthly" + (!isNaN(wt) ? " = " + (wt * 2.5).toFixed(0) + " mg" : "") + "; or prophylactic heme before predictable attacks — specialist plan.");
      if (!isNaN(age) && age > 49) L.push("Age > 49: liver ultrasound yearly or twice yearly (HCC surveillance).");
      L.push("Give a carrier card / medical alert and offer genetic testing to relatives.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  hdcag(el, U) {
    el.innerHTML = `<h4>Huntington disease — CAG result and chorea treatment choice (Merck 2026)</h4><div class="row"><label>CAG repeats (larger allele)<input type="number" data-k="cag" min="5" max="150" step="1"></label><label>Age at onset (years, if symptomatic)<input type="number" data-k="age" min="1" max="95" step="1"></label></div><div class="checks">${chk("sym", "Has chorea or other symptoms")}${chk("dep", "Depression or suicidal thoughts")}${chk("agi", "Agitation or psychosis")}${chk("cou", "Genetic counselling done before the test")}${chk("kids", "Has or plans children")}${chk("clz", "On clozapine")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => parseFloat(g(k).value), out = U.$(".out", el), L = [];
      const cag = n("cag"), age = n("age");
      if (!c("cou")) L.push("<b>Genetic counselling should come before any test</b> — especially predictive testing of an at-risk relative.");
      if (!isNaN(cag)) {
        if (cag <= 26) L.push("<b>" + cag + " repeats: normal.</b>" + (c("sym") ? " Symptoms need another explanation." : ""));
        else if (cag <= 35) L.push("<b>" + cag + " repeats: normal but unstable</b> — will not cause HD in this person, but children are at increased risk." + (c("kids") ? " Offer reproductive counselling." : ""));
        else if (cag <= 39) L.push("<b>" + cag + " repeats: abnormal, variable penetrance</b> — may or may not develop HD; unstable in offspring.");
        else L.push("<b>" + cag + " repeats: abnormal, complete penetrance</b> — HD will develop; larger repeats mean earlier onset (anticipation). Each child has a 50% risk.");
      } else L.push("Enter the CAG repeat count from the genetic report.");
      if (!isNaN(age) && age < 20) L.push("Onset before 20 → juvenile (Westphal) HD: expect seizures and parkinsonism rather than chorea.");
      if (c("sym")) {
        if (c("dep")) L.push("Depressed: <b>avoid VMAT-2 inhibitors</b> (tetrabenazine, deutetrabenazine) — use an antipsychotic (haloperidol, risperidone, olanzapine, chlorpromazine) for chorea; SSRI for mood; assess suicide risk now.");
        else L.push("Chorea first line: VMAT-2 inhibitor (deutetrabenazine better tolerated), titrated; watch sedation, akathisia, parkinsonism, new depression. Antipsychotic is the alternative" + (c("agi") ? " — preferred here because of agitation/psychosis." : "."));
        L.push("Increase antipsychotic dose until symptoms are controlled or side effects (lethargy, parkinsonism) appear.");
        L.push("Discuss end-of-life wishes early, while the person can decide.");
      }
      if (c("clz")) L.push("Clozapine: frequent white cell counts — agranulocytosis risk.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  vitcb3(el, U) {
    el.innerHTML = `<h4>Scurvy and pellagra — likelihood and adult treatment (Merck 2026; NEML 2025)</h4><div class="row"><label>Patient${"<select data-k=\"who\"><option value=\"m\">Adult man</option><option value=\"w\">Adult woman</option><option value=\"c\">Child</option></select>"}</label><label>Blood ascorbic acid (mg/dL, if done)<input type="number" data-k="asc" min="0" max="5" step="0.01"></label></div><div class="checks">${chk("fol", "Perifollicular haemorrhage / coiled hairs")}${chk("gum", "Swollen, purple, bleeding gums")}${chk("bru", "Leg bruising, haemarthrosis or poor healing")}${chk("rash", "Symmetrical rash on sun-exposed skin (glove, boot, necklace)")}${chk("mou", "Glossitis / stomatitis")}${chk("dia", "Diarrhoea")}${chk("cns", "Confusion, psychosis or memory loss")}${chk("risk", "Poor diet, alcohol, malabsorption or maize/millet staple")}${chk("smk", "Smoker")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => parseFloat(g(k).value), out = U.$(".out", el), L = [];
      const who = g("who").value, asc = n("asc");
      const sc = ["fol", "gum", "bru"].filter(c).length, pe = ["rash", "mou", "dia", "cns"].filter(c).length;
      if (!isNaN(asc)) L.push("Ascorbic acid " + asc + " mg/dL: " + (asc < 0.2 ? "<b>deficient</b> (< 0.2)." : asc < 0.6 ? "marginal (0.2–0.6)." : "not deficient."));
      if (sc) {
        L.push("<b>Scurvy " + (c("fol") ? "very likely" : "possible") + "</b>" + (c("fol") ? " — perifollicular haemorrhage around hyperkeratotic follicles is almost pathognomonic." : " — gum bleeding and bruises alone are non-specific; check platelets and clotting (normal in scurvy)."));
        if (who === "c") L.push("Child: X-ray knees (Fraenkel line, ground-glass bone); vitamin C dose by age — follow the paediatric formulary.");
        else L.push("Treat: ascorbic acid 500–1000 mg once daily for 1–2 weeks = <b>2–4 tablets of Vitamin C 250 mg</b> (NEML) daily, then a diet giving 1–2× daily needs.");
      }
      if (pe) {
        L.push("<b>Pellagra " + (c("rash") && pe >= 2 ? "likely" : "possible") + "</b>" + (c("rash") ? " — distribution on sun-exposed/pressure skin is the key clue." : " — the rash distribution is the most specific sign."));
        L.push(who === "c" ? "Child: nicotinamide dose per paediatric formulary; add other B vitamins." : "Treat: nicotinamide 250–500 mg once daily plus other B vitamins (riboflavin, pyridoxine). Note NEML B-complex has only 16 mg nicotinamide — not enough alone.");
        if (c("cns")) L.push("Confusion: give thiamine as well — the CNS picture is hard to separate from thiamine deficiency.");
      }
      if (!sc && !pe) L.push("Tick the clinical signs present.");
      if (sc && pe) L.push("Both deficiencies together — common with undernutrition and alcohol; treat both.");
      if (!c("risk") && (sc || pe)) L.push("No dietary cause found — consider malabsorption, chronic diarrhoea, cirrhosis" + (pe ? ", carcinoid syndrome or Hartnup disease." : "."));
      if (who !== "c") L.push("Prevention: vitamin C " + (who === "w" ? 75 : 90) + (c("smk") ? " + 35" : "") + " = <b>" + ((who === "w" ? 75 : 90) + (c("smk") ? 35 : 0)) + " mg/day</b>; five servings of fruit/vegetables give > 200 mg.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  ncscrit(el, U) {
    el.innerHTML = `<h4>NF1 (2021) and TSC (2021) diagnostic criteria (Merck 2026)</h4><div class="row"><label>Age (years)<input type="number" data-k="age" min="0" max="100" step="0.1"></label><label>Puberty${"<select data-k=\"pub\"><option value=\"pre\">Prepubertal</option><option value=\"post\">Postpubertal</option></select>"}</label><label>Café-au-lait macules above size cut-off (> 5 mm pre / > 15 mm post)<input type="number" data-k="cal" min="0" max="200" step="1"></label></div><p><b>NF1 features</b></p><div class="checks">${chk("frk", "Axillary or inguinal freckling")}${chk("nf", "≥ 2 neurofibromas or 1 plexiform")}${chk("og", "Optic pathway glioma")}${chk("lis", "≥ 2 Lisch nodules or ≥ 2 choroidal abnormalities")}${chk("bone", "Sphenoid dysplasia, tibial bowing or long-bone pseudarthrosis")}${chk("nfv", "Germline NF1 pathogenic variant")}</div><p><b>TSC major features</b></p><div class="checks">${chk("t_hm", "≥ 3 hypomelanotic macules ≥ 5 mm")}${chk("t_af", "≥ 3 angiofibromas or fibrous cephalic plaque")}${chk("t_ug", "≥ 2 ungual fibromas")}${chk("t_sh", "Shagreen patch")}${chk("t_rh", "Multiple retinal hamartomas")}${chk("t_ct", "Multiple cortical tubers / radial migration lines")}${chk("t_sen", "≥ 2 subependymal nodules")}${chk("t_sega", "SEGA")}${chk("t_cr", "Cardiac rhabdomyoma")}${chk("t_lam", "Lymphangioleiomyomatosis")}${chk("t_aml", "≥ 2 angiomyolipomas")}</div><p><b>TSC minor features</b></p><div class="checks">${chk("m_cf", "Confetti skin lesions")}${chk("m_dp", "≥ 3 dental enamel pits")}${chk("m_io", "≥ 2 intraoral fibromas")}${chk("m_ra", "Retinal achromic patch")}${chk("m_rc", "Multiple renal cysts")}${chk("m_nr", "Non-renal hamartomas")}${chk("m_sb", "Sclerotic bone lesions")}${chk("tscv", "TSC1/TSC2 pathogenic variant")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => parseFloat(g(k).value), out = U.$(".out", el), L = [];
      const age = n("age"), cal = n("cal");
      const nf = (cal >= 6 ? 1 : 0) + ["frk", "nf", "og", "lis", "bone", "nfv"].filter(c).length;
      const majK = ["t_hm", "t_af", "t_ug", "t_sh", "t_rh", "t_ct", "t_sen", "t_sega", "t_cr", "t_lam", "t_aml"], minK = ["m_cf", "m_dp", "m_io", "m_ra", "m_rc", "m_nr", "m_sb"];
      const maj = majK.filter(c).length, min = minK.filter(c).length;
      L.push("<b>NF1 features: " + nf + "</b> — " + (nf >= 2 ? "<b>NF1 criteria met</b> (≥ 2)." : nf === 1 ? "1 feature — not yet diagnostic; keep monitoring; genetic testing if suspected (separates Legius syndrome)." : "none."));
      if (!isNaN(cal) && cal >= 6 && nf < 2) L.push("Multiple café-au-lait spots alone: suspect and monitor for NF1 even without other features.");
      if (nf >= 2 || (!isNaN(cal) && cal >= 6)) {
        if (!isNaN(age) && age < 8) L.push("Optic glioma surveillance: vision/eye check every 6–12 months until age 8, then yearly.");
        else L.push("Yearly review including vision; MRI only for neurological signs or visual change.");
        L.push("Also: blood pressure, spine (scoliosis), learning, new painful or enlarging lumps.");
      }
      const lamAmlOnly = maj === 2 && c("t_lam") && c("t_aml") && min === 0;
      let t;
      if (c("tscv")) t = "<b>Definite TSC</b> (pathogenic variant).";
      else if (lamAmlOnly) t = "LAM + angiomyolipomas alone do <b>not</b> make a definite diagnosis — look for other features.";
      else if (maj >= 2 || (maj === 1 && min >= 2)) t = "<b>Definite TSC</b> (" + maj + " major, " + min + " minor).";
      else if (maj === 1 || min >= 2) t = "<b>Possible TSC</b> (" + maj + " major, " + min + " minor) — imaging, fundoscopy, genetic testing.";
      else t = maj + min ? "Too few features for TSC." : "";
      if (t) L.push("TSC: " + t);
      if (c("tscv") || maj >= 1 || min >= 2) {
        L.push("TSC work-up: baseline awake + asleep EEG; brain MRI (≥ every 3 y); renal imaging (every 3 y in school-age children, 1–2 y in adults); echo if rhabdomyoma; fundoscopy" + (!isNaN(age) && age >= 18 ? "; women ≥ 18: yearly breathlessness screen, HRCT every 5–10 y" : "") + ".");
        if (!isNaN(age) && age < 2) L.push("Infant: watch for infantile spasms — vigabatrin; urgent neurology.");
      }
      L.push("Genetic counselling: 50% risk to children of an affected parent.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  oidose(el, U) {
    el.innerHTML = `<h4>Osteogenesis imperfecta — bisphosphonate doses and fracture assessment (Merck 2025–26)</h4><div class="row"><label>Weight (kg)<input type="number" data-k="wt" min="1" max="150" step="0.1"></label><label>Age (months)<input type="number" data-k="age" min="0" max="600" step="1"></label></div><p><b>Features supporting OI</b></p><div class="checks">${chk("bs", "Blue or grey sclerae")}${chk("fh", "Family history of fractures or OI")}${chk("di", "Dentinogenesis imperfecta")}${chk("hl", "Hearing loss")}${chk("hm", "Joint hypermobility, bowing or short stature")}</div><p><b>Fractures highly suggestive of abuse</b></p><div class="checks">${chk("cml", "Classic metaphyseal (bucket-handle) lesion")}${chk("rib", "Posterior or first rib fracture")}${chk("sk", "Multiple or depressed skull fractures after 'minor' trauma")}${chk("oth", "Scapular, sternal or spinous process fracture")}${chk("bru", "Unexplained bruising or story that does not fit")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => parseFloat(g(k).value), out = U.$(".out", el), L = [];
      const wt = n("wt"), age = n("age");
      const oi = ["bs", "fh", "di", "hl", "hm"].filter(c).length, ab = ["cml", "rib", "sk", "oth", "bru"].filter(c).length;
      if (!isNaN(age) && age < 24) L.push("<b>Age < 24 months: skeletal survey</b> if any possibility of physical abuse.");
      if (ab) L.push("<b>" + ab + " abuse-pattern feature(s)</b> — start the child-protection pathway now, whatever the OI features. No single fracture is pathognomonic.");
      if (oi) L.push(oi + " feature(s) supporting OI — genetic testing (COL1A1/COL1A2) or fibroblast procollagen studies; audiology." + (ab ? " OI and abuse can coexist — assess both." : ""));
      if (!ab && !oi) L.push("Tick features. Also consider rickets, congenital syphilis and Menkes disease as causes of multiple fractures.");
      if (!isNaN(wt) && wt > 0) {
        L.push("Pamidronate 0.5–3 mg/kg IV daily × 3 days = <b>" + (wt * 0.5).toFixed(1) + "–" + (wt * 3).toFixed(1) + " mg/day</b>, every 4–6 months.");
        L.push("Zoledronic acid 0.0125–0.025 mg/kg IV = <b>" + (wt * 0.0125).toFixed(2) + "–" + (wt * 0.025).toFixed(2) + " mg</b>, every 3–6 months.");
        L.push("Alendronate 1 mg/kg orally daily = <b>" + Math.min(wt, 20).toFixed(1) + " mg/day</b>" + (wt > 20 ? " (capped at 20 mg)" : "") + ". (NEML 70 mg tablet is an adult weekly strength.)");
        L.push("Check vitamin D and give if deficient. Teriparatide is for adults only.");
      } else L.push("Enter weight for bisphosphonate doses (specialist prescribing).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
