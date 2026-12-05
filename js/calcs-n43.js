/* New-disease batch N-43 calculators (5 Dec 2026, session f75a768b). File: js/calcs-n43.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  iihplan(el, U) {
    el.innerHTML = `<h4>IIH — work-up and treatment step (Merck 2025; UK consensus 2018)</h4><div class="row"><label>Weight (kg)<input type="number" data-k="wt" min="20" max="300" step="0.1"></label><label>Height (cm)<input type="number" data-k="ht" min="100" max="220" step="1"></label><label>LP opening pressure (cm CSF)<input type="number" data-k="op" min="0" max="80" step="0.5"></label><label>Analgesic days per month<input type="number" data-k="ad" min="0" max="31" step="1"></label></div><div class="checks">${chk("pap", "Papilloedema present")}${chk("img", "MRI/CT brain normal")}${chk("ven", "Venography done and normal (no sinus thrombosis)")}${chk("csf", "CSF cells, protein, glucose normal")}${chk("vis", "Visual fields or acuity getting worse")}${chk("drug", "Takes tetracycline, vitamin A, recent steroid stop or growth hormone")}${chk("opi", "Uses opioids, triptans or combination analgesics")}${chk("preg", "Pregnant or planning pregnancy")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => parseFloat(g(k).value), out = U.$(".out", el), L = [];
      const wt = n("wt"), ht = n("ht"), op = n("op"), ad = n("ad");
      if (c("vis")) L.push("<b>Vision getting worse = surgical emergency</b> — same-day neurosurgery/neuro-ophthalmology: CSF shunt or optic nerve sheath fenestration; lumbar drain as a bridge. Do not use steroids.");
      if (!c("img") || !c("ven")) L.push("Before LP: MRI brain within 24 h (urgent CT if MRI unavailable) <b>plus</b> CT/MR venography — exclude mass and venous sinus thrombosis.");
      else if (isNaN(op)) L.push("Imaging normal — next: LP in lateral decubitus, relaxed with legs extended; measure opening pressure; send CSF.");
      else if (op > 25 && c("csf")) L.push("Opening pressure " + op + " cm CSF with normal CSF → consistent with IIH" + (c("pap") ? " (papilloedema present)." : " — without papilloedema, diagnose only with strict additional features."));
      else if (op > 25) L.push("Pressure raised — check CSF results; abnormal CSF suggests chronic meningitis, not IIH.");
      else L.push("Opening pressure not above 25 cm CSF — IIH less likely; reconsider (single reading; check technique).");
      if (c("drug")) L.push("Stop or review causative drugs (tetracyclines, vitamin A, growth hormone; steroid withdrawal).");
      if (!isNaN(wt) && !isNaN(ht) && ht > 0) {
        const bmi = wt / Math.pow(ht / 100, 2);
        L.push("BMI " + bmi.toFixed(1) + (bmi > 30 ? " — counsel about weight loss now (the only disease-modifying therapy); refer to weight management. 15% loss ≈ " + (wt * 0.15).toFixed(1) + " kg (amount needed for remission in one cohort)." : "."));
      }
      if (c("preg")) L.push("Pregnancy: discuss acetazolamide risk–benefit (rodent teratogenicity); topiramate only on specialist advice; keep monitoring fields.");
      else L.push("Drug: acetazolamide 250–500 mg twice daily, titrate (most tolerate ~1 g/day); or topiramate 25 mg rising weekly to 50 mg twice daily (warn: reduces hormonal contraception).");
      if (c("opi") && ad > 10) L.push("Probable medication-overuse headache (opioid/triptan/combination > 10 days/month) — wean; avoid opioids.");
      else if (!c("opi") && ad > 15) L.push("Probable medication-overuse headache (simple analgesics > 15 days/month) — stop or wean within a month.");
      else if (c("opi")) L.push("Avoid opioids for IIH headache.");
      L.push("Every review: acuity, pupils, formal visual fields, dilated fundi, BMI, headache diary.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  plasmic(el, U) {
    el.innerHTML = `<h4>PLASMIC score — likelihood of severe ADAMTS13 deficiency (ISTH 2020 table; Merck 2026)</h4><div class="checks">${chk("plt", "Platelets < 30 × 10⁹/L")}${chk("hae", "Haemolysis: reticulocytes > 2.5%, OR undetectable haptoglobin, OR indirect bilirubin > 2 mg/dL (34 µmol/L)")}${chk("ca", "NO active cancer")}${chk("tx", "NO solid-organ or stem-cell transplant")}${chk("mcv", "MCV < 90 fL")}${chk("inr", "INR < 1.5")}${chk("cr", "Creatinine < 2.0 mg/dL (< 177 µmol/L)")}</div><div class="row">${sel("ctx", "Clinical picture", [["none", "—"], ["diar", "Child/adult after bloody diarrhoea with AKI"], ["preg", "Pregnant or postpartum"], ["drug", "On quinine, ciclosporin, tacrolimus, mitomycin or gemcitabine"]])}${sel("adam", "ADAMTS13 activity", [["u", "Not yet available"], ["lo", "< 10%"], ["eq", "10–20%"], ["hi", "> 20%"]])}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const s = ["plt", "hae", "ca", "tx", "mcv", "inr", "cr"].filter(c).length, ctx = g("ctx").value, ad = g("adam").value;
      L.push("<b>PLASMIC " + s + "/7</b> — " + (s >= 6 ? "high: 62–82% probability of ADAMTS13 < 10%." : s === 5 ? "intermediate: 5–24%." : "low: 0–4%."));
      if (ad === "u") {
        if (s >= 6) L.push("Treat as TTP now: draw plasma for ADAMTS13 <b>before</b> any plasma/blood product, start daily plasma exchange + glucocorticoids; consider caplacizumab if result expected within 72 h; haematology.");
        else if (s === 5) L.push("Intermediate — urgent haematology discussion; send ADAMTS13; treat if the clinical picture fits (do not wait).");
        else L.push("TTP unlikely — look for DIC, sepsis, malignant hypertension, cancer, autoimmune disease, drugs; send ADAMTS13 if still suspected.");
      } else if (ad === "lo") L.push("ADAMTS13 < 10% → TTP confirmed: continue plasma exchange + steroids, add rituximab; caplacizumab may continue. If no inhibitor/antibody → consider congenital TTP (genetic testing; FFP or recombinant ADAMTS13).");
      else if (ad === "eq") L.push("ADAMTS13 10–20% (equivocal) — clinical judgement whether to continue TTP treatment; haematology.");
      else L.push("ADAMTS13 > 20% → not TTP: stop caplacizumab; look for other thrombotic microangiopathy causes.");
      if (ctx === "diar") L.push("Post-diarrhoeal picture with AKI → STEC-HUS likely: stool Shiga toxin/O157, supportive care and dialysis as needed; no antibiotics, no plasma exchange.");
      if (ctx === "preg") L.push("Pregnancy: TTP can mimic severe pre-eclampsia/HELLP — obstetrics + haematology together; ADAMTS13 essential.");
      if (ctx === "drug") L.push("Possible drug-induced TMA — stop the drug; plasma exchange, steroids and rituximab do not help.");
      L.push("Score applies only when thrombotic microangiopathy is suspected (schistocytes, Coombs-negative haemolysis, low platelets).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  narcoplan(el, U) {
    el.innerHTML = `<h4>Narcolepsy — MSLT interpretation and treatment step (Merck 2026)</h4><div class="row"><label>MSLT mean sleep latency (min)<input type="number" data-k="msl" min="0" max="20" step="0.1"></label><label>Naps with sleep-onset REM (of 5)<input type="number" data-k="sorem" min="0" max="5" step="1"></label>${sel("noc", "SOREM on overnight PSG", [["0", "No"], ["1", "Yes"]])}</div><div class="checks">${chk("eds", "Daily excessive sleepiness for months")}${chk("cat", "Cataplexy (emotion-triggered weakness, awake)")}${chk("osa", "PSG shows sleep apnoea or other abnormality")}${chk("short", "Sleeps too little / shift work / sedating drugs")}${chk("oc", "Uses oral contraceptive pill")}${chk("preg", "Pregnant or planning pregnancy")}${chk("drive", "Drives or operates machinery")}${chk("ckd", "End-stage kidney disease")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => parseFloat(g(k).value), out = U.$(".out", el), L = [];
      const msl = n("msl"), so = n("sorem"), noc = g("noc").value === "1";
      if (c("short")) L.push("Fix insufficient sleep, shift pattern or sedating drugs first — common causes of sleepiness to exclude.");
      if (c("osa")) L.push("PSG abnormal (e.g. sleep apnoea) — treat that first; MSLT criteria need an otherwise normal PSG.");
      let dx = false;
      if (!isNaN(msl) && !isNaN(so)) {
        dx = msl <= 8 && (so >= 2 || (so >= 1 && noc)) && !c("osa");
        L.push(dx ? "<b>MSLT criteria met</b> (MSL " + msl + " min ≤ 8; SOREM " + so + (noc ? " + nocturnal" : "") + ") → <b>narcolepsy type " + (c("cat") ? "1" : "2") + "</b>." : "MSLT criteria not met (need MSL ≤ 8 min and SOREM in ≥ 2 naps, or 1 + nocturnal) — consider other hypersomnias.");
      } else L.push(c("eds") ? "Daily EDS: overnight PSG then MSLT next day." + (c("cat") ? " Cataplexy strongly suggests type 1." : "") : "Enter MSLT results or tick symptoms.");
      if (dx || (c("eds") && c("cat"))) {
        L.push("All: regular night sleep; scheduled naps < 30 min (e.g. afternoon); avoid cataplexy triggers.");
        if (c("cat")) L.push("Cataplexy: pitolisant or oxybate; add modafinil if sleepiness persists. Antidepressants (venlafaxine, fluoxetine, clomipramine) only if these fail.");
        else L.push("EDS: modafinil (or armodafinil) first → solriamfetol second" + (c("ckd") ? " (NOT in end-stage kidney disease)" : "") + "; pitolisant is an alternative.");
        if (c("ckd")) L.push("ESKD: avoid solriamfetol and pitolisant.");
        if (c("oc")) L.push("Modafinil and pitolisant reduce oral contraceptive efficacy — use another method (solriamfetol has no interaction).");
        if (c("preg")) L.push("Avoid modafinil in pregnancy (fetal anomalies) — specialist plan.");
      }
      if (c("drive")) L.push("<b>Driving:</b> advise not to drive until sleepiness is controlled; document the advice.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  mdsplan(el, U) {
    el.innerHTML = `<h4>MDS — work-up and treatment pointer (Merck 2026; IPSS-R category from haematology report)</h4><div class="row"><label>Hb (g/dL)<input type="number" data-k="hb" min="2" max="20" step="0.1"></label><label>MCV (fL)<input type="number" data-k="mcv" min="50" max="140" step="1"></label><label>Ferritin (ng/mL)<input type="number" data-k="fer" min="0" max="20000" step="1"></label>${sel("risk", "IPSS-R risk group (if known)", [["u", "Not yet known"], ["lo", "Very low / low / intermediate"], ["hi", "Intermediate-2 / high / very high"]])}</div><div class="checks">${chk("excl", "B12, folate, copper, drugs, autoimmune causes excluded")}${chk("marrow", "Marrow + cytogenetics confirm MDS")}${chk("sym", "Symptomatic cytopenia")}${chk("tdep", "Transfusion-dependent")}${chk("epo", "Serum EPO low")}${chk("rs", "Ring sideroblasts")}${chk("q5", "Isolated del(5q)")}${chk("hypo", "Hypocellular (hypoplastic) marrow")}${chk("fit", "Younger and fit for transplant")}${chk("tx", "Prior chemotherapy or radiotherapy")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => parseFloat(g(k).value), out = U.$(".out", el), L = [], risk = g("risk").value;
      const mcv = n("mcv"), fer = n("fer");
      if (!c("excl")) L.push("First exclude B12 and folate deficiency, copper deficiency, zinc excess, medication effects, autoimmune disease, aplastic anaemia and PNH." + (!isNaN(mcv) && mcv > 100 ? " (Macrocytosis present.)" : ""));
      else if (!c("marrow")) L.push("Reversible causes excluded → bone marrow aspirate/trephine with cytogenetics and mutation testing." + (c("tx") ? " Prior chemo/radiotherapy raises suspicion of therapy-related MDS." : ""));
      if (c("marrow")) {
        if (!c("sym") && !c("tdep")) L.push("Asymptomatic: treatment is generally reserved for symptomatic patients — monitor counts.");
        if (risk === "u") L.push("Ask haematology for the IPSS-R risk group (cytogenetics, blast %, Hb, platelets, neutrophils) — it decides treatment.");
        if (risk !== "hi") {
          if (c("q5")) L.push("del(5q): lenalidomide reduces transfusion needs.");
          if (c("epo") && !c("tdep")) L.push("ESA (erythropoietin) — helps 15–20%, best when not transfusion-dependent and EPO is low.");
          if (c("rs")) L.push("Ring sideroblasts: luspatercept after ESA failure (or ESA-naive if transfusion-needing).");
          if (c("hypo")) L.push("Hypoplastic MDS: ciclosporin ± ATG.");
          if (c("tdep")) L.push("Transfusion-dependent: red cells/platelets as needed; luspatercept or imetelstat options in lower-risk disease.");
        }
        if (risk === "hi") L.push("Higher risk: azacitidine (≥ 4–6 cycles) or decitabine (IV, or oral with cedazuridine)" + (c("fit") ? "; refer for <b>allogeneic stem cell transplant</b> (only cure)." : "."));
        else if (c("fit") && risk === "u") L.push("Fit patient: transplant is considered for higher-risk disease.");
      }
      if (!isNaN(fer)) L.push(fer > 1000 ? "Ferritin " + fer + " > 1000 ng/mL" + (risk === "lo" ? " in lower-risk MDS → consider iron chelation." : " → iron overload; chelation is suggested in lower-risk MDS.") : "Ferritin " + fer + " ng/mL — below the chelation threshold (1000).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  nmchild(el, U) {
    el.innerHTML = `<h4>Weak or floppy child — DMD vs SMA pointer (Merck 2025–2026)</h4><div class="row"><label>Age (years)<input type="number" data-k="age" min="0" max="20" step="0.1"></label>${sel("sex", "Sex", [["m", "Boy"], ["f", "Girl"]])}${sel("ck", "CK", [["u", "Not measured"], ["n", "Normal"], ["s", "Slightly raised"], ["m", "Markedly raised (DMD: up to 100×)"]])}${sel("refl", "Tendon reflexes", [["u", "Not checked"], ["abs", "Absent / very reduced"], ["nl", "Present / normal"], ["brisk", "Brisk"]])}</div><div class="checks">${chk("gow", "Climbs up legs to stand / trouble with stairs, running")}${chk("calf", "Large firm calves")}${chk("fasc", "Tongue fasciculations")}${chk("feed", "Poor suck / swallowing problems")}${chk("resp", "Breathing difficulty, weak cough or recurrent chest infections")}${chk("fh", "Family history (maternal uncles/brothers)")}${chk("plat", "Motor skills no longer improving or declining")}${chk("dmd", "DMD confirmed genetically")}${chk("echo", "ECG + echo already done")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => parseFloat(g(k).value), out = U.$(".out", el), L = [];
      const age = n("age"), ck = g("ck").value, refl = g("refl").value, boy = g("sex").value === "m";
      if (c("resp") || c("feed")) L.push("<b>Safety first:</b> assess airway, swallow and breathing — aspiration and respiratory failure are the main killers; consider admission.");
      if (!c("dmd")) {
        if (refl === "brisk") L.push("Brisk reflexes suggest a central (upper motor neuron) cause, e.g. cerebral palsy — not DMD/SMA.");
        if (ck === "m" && boy) L.push("Markedly raised CK in a boy → likely dystrophinopathy (DMD up to 100×): dystrophin MLPA, then sequencing; biopsy only if genetics negative.");
        else if (ck === "m") L.push("High CK in a girl → consider other muscular dystrophies, myositis, or a manifesting DMD carrier — specialist genetics.");
        if ((refl === "abs" || c("fasc")) && ck !== "m") L.push("Areflexia/tongue fasciculations with normal or slightly raised CK → <b>SMA</b>: SMN1 genetic test (detects ~95%); EMG shows denervation." + (!isNaN(age) && age < 0.5 ? " Onset < 6 months suggests type 1 — urgent referral for disease-modifying therapy." : ""));
        if (ck === "u") L.push("Measure CK first.");
        if (c("gow") && c("calf") && boy && ck === "u") L.push("Gowers-type rising + calf hypertrophy in a boy strongly suggests DMD.");
      } else {
        L.push(c("echo") ? "Cardiac baseline done — repeat per cardiology." : "<b>ECG + echocardiogram now</b> (at diagnosis or by age 6) — cardiomyopathy is usually silent.");
        if (!isNaN(age) && age > 4 && c("plat")) L.push("Start <b>daily</b> prednisolone or deflazacort (not alternate-day); monitor weight, cushingoid change, fractures, cataracts (deflazacort).");
        else if (!isNaN(age) && age <= 4) L.push("Steroids usually start after age 4 when motor skills plateau or decline.");
        else L.push("Steroids are indicated when motor skills plateau or decline (age > 4).");
        L.push("Physiotherapy, night ankle–foot orthoses, avoid obesity; spine, lung and heart surveillance; genetic counselling for mother and sisters.");
      }
      if (c("fh")) L.push("Family history: carrier testing for female relatives; prenatal diagnosis available.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
