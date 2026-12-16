/* Calculators for batch N-125 (16 Dec 2026): hbvpreg, obesepreg, feverpreg, akipreg, pdphplan.
   Sources as named on each page: WHO 2020 PMTCT of hepatitis B via search (tenofovir disoproxil from 28 weeks until at least birth if HBV DNA ≥
   200,000 IU/mL, or HBeAg-positive where DNA unavailable; three-dose infant vaccination with timely birth dose; HBIG where available).
   RCOG GTG 72 via local NHS summaries + FIGO table (folic acid 5 mg, vitamin D, GDM screening, aspirin with other risk factors, VTE risk, BMI
   ≥ 40 referral/resource planning). Merck Infectious disease in pregnancy (screen and treat symptoms promptly; listeriosis — penicillins;
   antimicrobials only if indicated and safe) + expert sepsis criteria. Reviews of pregnancy-related AKI via search (hyperemesis early;
   haemorrhage, sepsis, pre-eclampsia/HELLP, AFLP, TMA; treatment by cause — delivery for pre-eclampsia/HELLP/AFLP, plasma exchange for TMA;
   one study threshold creatinine > 107 µmol/L) + Merck Renal insufficiency in pregnancy. ICHD-3 7.2.1 post-dural puncture headache via search
   (within 5 days, postural within 15 min, resolves within 2 weeks or after blood patch; risk factors female, 31–50, previous PDPH, needle
   size; 16–18 G epidural needle puncture → PDPH 50–80%; epidural blood patch most effective, 55–75%; conservative often inadequate). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    hbvpreg(el, U) {
      el.innerHTML = `<h4>Hepatitis B in pregnancy: mother and baby</h4>
<div class="row">${num("wk", "Weeks of gestation", "e.g. 26")}${num("dna", "HBV DNA (IU/mL), if known", "e.g. 500000")}${sel("eag", "HBeAg", [["unk", "Not done"], ["pos", "Positive"], ["neg", "Negative"]])}</div>
<div class="checks">${chk("alt", "ALT raised / cirrhosis signs")}${chk("ontx", "Already on tenofovir")}${chk("hiv", "HIV co-infection")}${chk("born", "Baby already born")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], wk = parseFloat(v("wk")), dna = parseFloat(v("dna"));
        if (v("wk") !== "" && !(wk >= 4 && wk <= 44)) { out.innerHTML = ul(["Check weeks (4–44)."]); return; }
        if (v("dna") !== "" && !(dna >= 0)) { out.innerHTML = ul(["Check HBV DNA."]); return; }
        const hi = dna >= 200000 || (isNaN(dna) && v("eag") === "pos");
        if (g("ontx") || g("alt")) L.push(g("ontx") ? "Already on tenofovir — continue through pregnancy and breastfeeding (WHO via summary: TDF safe)." : "<b>Active liver disease</b> — she needs tenofovir for her own health now; specialist review (expert; see hepatitis-adult).");
        else if (hi) L.push(`<b>High transmission risk</b> (${isNaN(dna) ? "HBeAg positive" : "HBV DNA ≥ 200,000 IU/mL"}) — <b>tenofovir disoproxil 300 mg daily from 28 weeks until at least birth</b> (WHO 2020 via summary)${!isNaN(wk) && wk < 28 ? `; start in ${Math.ceil(28 - wk)} weeks` : ""}.`);
        else if (isNaN(dna) && v("eag") === "unk") L.push("Check HBV DNA (or HBeAg if DNA unavailable) by 24–28 weeks to decide on tenofovir (WHO via summary; timing expert).");
        else L.push("Low viral load / HBeAg negative — tenofovir prophylaxis not needed for transmission; infant vaccination is the key (WHO via summary).");
        if (g("hiv")) L.push("HIV co-infection: tenofovir-containing ART covers both (expert).");
        L.push("<b>Baby</b>: hepatitis B vaccine birth dose within 24 hours (ideally first hours) + HBIG where available, then complete the 3-dose schedule (WHO via summary; timing expert/Bhutan EPI).");
        L.push("Test baby for HBsAg and anti-HBs at 9–12 months (expert). Breastfeeding is allowed (expert).");
        if (g("born")) L.push("Already born: give vaccine now if not given; HBIG is most effective within 12 h (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    obesepreg(el, U) {
      el.innerHTML = `<h4>Obesity in pregnancy: care checklist</h4>
<div class="row">${num("wt", "Booking weight (kg)", "e.g. 92")}${num("ht", "Height (cm)", "e.g. 155")}${num("wk", "Weeks of gestation", "e.g. 10")}</div>
<div class="checks">${chk("htn", "Chronic hypertension / previous pre-eclampsia")}${chk("first", "First pregnancy")}${chk("age", "Age ≥ 40")}${chk("gdm", "Previous GDM / family history of diabetes")}${chk("vte", "Previous VTE / other VTE risks")}${chk("cs", "Previous caesarean")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], wt = v("wt"), ht = v("ht"), wk = v("wk");
        if (isNaN(wt) || isNaN(ht)) { out.innerHTML = ul(["Enter weight and height."]); return; }
        if (!(wt >= 30 && wt <= 300) || !(ht >= 120 && ht <= 210)) { out.innerHTML = ul(["Check weight (30–300 kg) and height (120–210 cm)."]); return; }
        const bmi = wt / Math.pow(ht / 100, 2), b = Math.round(bmi * 10) / 10;
        if (bmi < 30) { out.innerHTML = ul([`BMI ${b} — not obese; routine care (Asian cut-off ≥ 27.5 also raises risk — expert).`]); return; }
        L.push(`BMI <b>${b}</b> (${bmi >= 40 ? "class III" : bmi >= 35 ? "class II" : "class I"} obesity).`);
        L.push("Folic acid <b>5 mg</b> daily (first 12 weeks) and vitamin D daily (RCOG via summary).");
        L.push("Screen for gestational diabetes early and at 24–28 weeks (FIGO via summary; see dm-pregnancy).");
        const mod = [g("first"), g("age"), true].filter(Boolean).length;
        if (g("htn") || mod >= 2) L.push("Aspirin 150 mg at night from 12 weeks to 36 weeks — obesity plus other pre-eclampsia risk factors (FIGO via summary; dose/timing expert).");
        L.push(`VTE risk assessment at booking, admission and delivery — obesity is a VTE risk factor (RCOG via summary)${g("vte") || bmi >= 40 ? "; <b>consider prophylactic LMWH</b> (dose by weight — see vte-pregnancy)" : ""}.`);
        if (bmi >= 35) L.push("Larger BP cuff; serial growth scans (fundal height unreliable) (expert).");
        if (bmi >= 40) L.push("<b>BMI ≥ 40</b>: refer for consultant-led care and antenatal anaesthetic review; plan delivery in a hospital with suitable equipment (beds, theatre table) (RCOG/FIGO via summary).");
        if (g("cs")) L.push("Previous caesarean + obesity: lower VBAC success — counsel (expert).");
        L.push("Advise: weight gain limited (e.g. 5–9 kg), healthy diet, activity; do not try to lose weight in pregnancy (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    feverpreg(el, U) {
      el.innerHTML = `<h4>Fever in pregnancy or after birth: triage</h4>
<div class="row">${num("wk", "Weeks of gestation (0 if postpartum)", "e.g. 30")}${num("t", "Temperature (°C)", "e.g. 38.6")}${num("hr", "Pulse", "e.g. 118")}${num("rr", "Resp rate", "e.g. 22")}${num("sbp", "Systolic BP", "e.g. 95")}</div>
<div class="checks">${chk("conf", "Confused / drowsy")}${chk("urine", "Dysuria / loin pain")}${chk("cough", "Cough / breathless")}${chk("liq", "Offensive liquor / ruptured membranes / tender uterus")}${chk("lochia", "Offensive lochia / perineal or wound pain (postpartum)")}${chk("breast", "Painful red breast")}${chk("diar", "Diarrhoea / ate unpasteurised dairy")}${chk("travel", "Malaria area / rash / eschar")}${chk("calf", "Swollen leg")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const wk = v("wk"), t = v("t"), hr = v("hr"), rr = v("rr"), sbp = v("sbp");
        if (isNaN(t)) { out.innerHTML = ul(["Enter temperature."]); return; }
        if (!(t >= 33 && t <= 43)) { out.innerHTML = ul(["Check temperature (33–43 °C)."]); return; }
        let s = 0; if (t >= 38 || t < 36) s++; if (hr > 100) s++; if (rr >= 22) s++; if (sbp <= 90) s += 2; if (g("conf")) s += 2;
        if (s >= 3) L.push("<b>Possible maternal sepsis</b> — 'sepsis six' within 1 hour: oxygen, blood cultures, lactate, IV broad-spectrum antibiotics, IV fluids, urine output; senior help (expert; see sepsis-adult, puerperal-preg).");
        else if (s >= 1) L.push("Fever with abnormal observations — repeat observations hourly, look for source, low threshold for antibiotics (expert).");
        if (g("liq") && wk > 0) L.push("<b>Chorioamnionitis</b> — IV ampicillin + gentamicin, expedite delivery (expert).");
        if (g("lochia")) L.push("Endometritis / wound or perineal infection — IV ampicillin + gentamicin + metronidazole, or ceftriaxone + metronidazole (expert; see puerperal-preg).");
        if (g("urine")) L.push("Pyelonephritis — urine culture, IV ceftriaxone (see uti-preg).");
        if (g("cough")) L.push("Pneumonia / influenza / COVID — CXR with shield, oseltamivir if influenza (expert).");
        if (g("breast")) L.push("Mastitis — continue breastfeeding, cloxacillin/cefalexin (see mastitis-preg).");
        if (g("diar")) L.push("<b>Listeriosis</b> — blood cultures; IV ampicillin (penicillins) (Merck; see listeriosis).");
        if (g("travel")) L.push("Malaria test, dengue/scrub typhus serology (see malaria-pregnancy) (expert).");
        if (g("calf")) L.push("Septic thrombophlebitis / DVT — Doppler (see vte-pregnancy).");
        L.push("Paracetamol for fever (high fever early in pregnancy is linked to neural tube defects); fetal heart/CTG after viability (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    akipreg(el, U) {
      el.innerHTML = `<h4>Kidney injury in pregnancy: cause and plan</h4>
<div class="row">${num("wk", "Weeks (0 if postpartum)", "e.g. 34")}${num("cr", "Creatinine (µmol/L)", "e.g. 140")}${num("uo", "Urine output (mL/kg/h, last 6 h)", "e.g. 0.3")}${num("k", "Potassium (mmol/L)", "e.g. 5.8")}</div>
<div class="checks">${chk("bp", "BP ≥ 140/90 / proteinuria")}${chk("hellp", "Low platelets, raised ALT/LDH")}${chk("bleed", "Haemorrhage (APH/PPH)")}${chk("sep", "Sepsis / septic abortion")}${chk("vom", "Hyperemesis / dehydration")}${chk("aflp", "Jaundice, hypoglycaemia, vomiting late pregnancy")}${chk("tma", "Schistocytes, very low platelets, neuro signs")}${chk("nsaid", "NSAIDs / gentamicin given")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], cr = v("cr"), uo = v("uo"), k = v("k"), wk = v("wk");
        if (isNaN(cr)) { out.innerHTML = ul(["Enter creatinine."]); return; }
        if (!(cr >= 20 && cr <= 2000)) { out.innerHTML = ul(["Check creatinine (20–2000 µmol/L)."]); return; }
        L.push(cr > 90 ? `Creatinine ${cr} µmol/L is <b>high for pregnancy</b> (normal pregnancy values are lower — upper ~ 80–90) (expert); one study used > 107 µmol/L to define AKI (review).` : `Creatinine ${cr} µmol/L — within pregnancy range; trend matters (expert).`);
        if (uo < 0.5) L.push("Oliguria (< 0.5 mL/kg/h) — catheter, hourly output (expert).");
        if (k >= 6) L.push("<b>Potassium ≥ 6</b> — ECG, calcium gluconate, insulin–glucose (see aki-adult).");
        if (g("bleed")) L.push("Haemorrhage — restore volume and blood; most common overall cause with sepsis (review).");
        if (g("sep")) L.push("Sepsis/septic abortion — antibiotics, source control (evacuation) (review; expert).");
        if (g("vom")) L.push("Hyperemesis — IV fluids, thiamine before dextrose (review: commonest first-trimester cause; thiamine expert; see hyperemesis-preg).");
        if (g("bp") || g("hellp")) L.push("<b>Pre-eclampsia/HELLP</b> — control BP, magnesium (reduce dose if oliguric), <b>delivery</b> (review).");
        if (g("aflp")) L.push("<b>Acute fatty liver of pregnancy</b> — glucose, INR; prompt delivery (review).");
        if (g("tma")) L.push("<b>Thrombotic microangiopathy (TTP/aHUS)</b> — plasma exchange; specialist (review; see ttp-hus).");
        if (g("nsaid")) L.push("Stop nephrotoxins (NSAIDs, aminoglycosides) (expert).");
        L.push("Fluids carefully (pre-eclampsia → pulmonary oedema); urinalysis, ultrasound of kidneys; dialysis indications as non-pregnant (expert; Merck renal). Maternal and fetal mortality can be high (review).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    pdphplan(el, U) {
      el.innerHTML = `<h4>Post-dural puncture headache</h4>
<div class="row">${num("d", "Days since spinal/epidural/LP", "e.g. 2")}${sel("n", "Needle", [["spin", "Fine spinal needle (25–27 G)"], ["lp", "Diagnostic LP needle (20–22 G cutting)"], ["epi", "Accidental dural puncture, epidural (16–18 G)"]])}</div>
<div class="checks">${chk("pos", "Worse within 15 min of sitting/standing, better lying")}${chk("severe", "Cannot sit up / care for baby")}${chk("nonpos", "Headache NOT positional or changing character")}${chk("neuro", "Seizure, focal signs, drowsiness")}${chk("fever", "Fever, neck stiffness")}${chk("bp", "BP ≥ 140/90")}${chk("hear", "Hearing change / diplopia")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], d = parseFloat(v("d"));
        if (v("d") !== "" && !(d >= 0 && d <= 60)) { out.innerHTML = ul(["Check days (0–60)."]); return; }
        if (g("neuro") || g("nonpos") || g("fever") || g("bp")) L.push("<b>Not typical PDPH</b> — exclude pre-eclampsia, cerebral venous thrombosis, subdural haematoma, meningitis: BP, examination, imaging (ICHD-3: not better explained by another diagnosis; work-up expert; see headache-pregnancy).");
        if (g("pos") && (isNaN(d) || d <= 5)) L.push("Fits <b>PDPH</b> (ICHD-3: postural, within 5 days of dural puncture).");
        else if (g("pos") && d > 5) L.push("Postural but > 5 days after puncture — still consider PDPH but look for other causes (ICHD-3).");
        if (v("n") === "epi") L.push("Large-needle (16–18 G) dural puncture: PDPH in 50–80% (review) — anaesthetist review early.");
        L.push("Conservative: lie flat for comfort, fluids, paracetamol ± NSAID, caffeine (e.g. 300 mg orally) — often inadequate alone (review; drugs expert).");
        if (g("severe") || g("hear")) L.push("<b>Epidural blood patch</b> — most effective treatment (55–75% per review; often after 24–48 h) — anaesthetist (review; timing expert).");
        L.push("Usually resolves within 2 weeks (ICHD-3). Return urgently if headache changes, stops being postural, or seizures occur (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
