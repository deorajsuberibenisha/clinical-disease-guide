/* Calculators for batch N-123 (16 Dec 2026): epipreg, asthpreg, vtepreg, hapreg, heartpreg.
   Sources as named on each page: Merck Seizure disorders in pregnancy (Sept 2023: uncontrolled seizures more harmful than drugs; lowest dose,
   fewest drugs; malformations 6–8% vs 2–3%; folic acid 4 mg daily ideally before conception; neonatal vitamin K; levels change postpartum;
   caesarean if repeated seizures in labour); RCOG GTG 68 via search (change valproate before conception with specialist; seizures in labour
   terminated quickly, benzodiazepines). Merck Asthma in pregnancy (inhaled bronchodilators and corticosteroids first line; budesonide preferred;
   methylprednisolone 60 mg IV 6-hourly 24–48 h then oral prednisone; IV steroid in labour if recent systemic steroids). Merck Thromboembolic
   disorders in pregnancy (risk highest postpartum, 6 weeks; D-dimer only useful if negative; Doppler for DVT, CT for PE; LMWH treatment, no
   warfarin; previous VTE/thrombophilia → prophylactic LMWH e.g. enoxaparin 40 mg daily from diagnosis to 6 weeks postpartum). Headache in
   pregnancy reviews via search (CVT, PRES/pre-eclampsia, PDPH, stroke, apoplexy; red flags; CT if severe not explained by pre-eclampsia).
   Merck Heart disease in pregnancy (cardiac output +30–50%; mitral stenosis especially dangerous; high-risk conditions where pregnancy is
   inadvisable — pulmonary hypertension, Eisenmenger, uncorrected coarctation, Marfan with dilated root; ACEi/ARB contraindicated; epidural in
   labour; endocarditis prophylaxis same as non-pregnant). Weight-band LMWH doses and mWHO classes are expert (not read). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    epipreg(el, U) {
      el.innerHTML = `<h4>Epilepsy and pregnancy plan</h4>
<div class="row">${sel("st", "Stage", [["plan", "Planning pregnancy"], ["preg", "Pregnant"], ["lab", "In labour"], ["post", "Postpartum"]])}${sel("d", "Main antiseizure drug", [["none", "None"], ["valp", "Sodium valproate"], ["cbz", "Carbamazepine"], ["phe", "Phenytoin"], ["pb", "Phenobarbital"], ["ltg", "Lamotrigine"], ["lev", "Levetiracetam"]])}${num("wk", "Weeks of pregnancy", "e.g. 30")}</div>
<div class="checks">${chk("sz", "Seizure in the last 12 months")}${chk("two", "On 2 or more antiseizure drugs")}${chk("fit", "Fitting now")}${chk("bp", "BP ≥ 140/90 or proteinuria (after 20 weeks)")}${chk("stop", "Has stopped her medicine because of pregnancy")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const st = v("st"), d = v("d"), wk = parseFloat(v("wk"));
        if (v("wk") !== "" && !(wk >= 0 && wk <= 44)) { out.innerHTML = ul(["Check weeks (0–44)."]); return; }
        if (g("fit")) {
          if (g("bp") || wk >= 20) L.push("<b>Fitting after 20 weeks: treat as eclampsia until proven otherwise</b> — magnesium sulfate, BP control, deliver (see preeclampsia-preg) (expert).");
          L.push("<b>Stop the seizure quickly</b> — IV diazepam or lorazepam (benzodiazepines) to avoid maternal and fetal hypoxia (RCOG via summary); left lateral tilt, oxygen (expert).");
        }
        if (g("stop")) L.push("<b>Restart her medicine now</b> — uncontrolled seizures are more harmful to mother and baby than the drugs (Merck); never stop abruptly (expert).");
        L.push("Folic acid daily — Merck 4 mg (UK practice 5 mg), ideally from before conception (Merck; UK dose expert).");
        if (d === "valp") L.push(st === "plan" ? "<b>Valproate</b>: specialist switch before conception (RCOG via summary) — highest malformation and developmental risk." : "<b>Valproate in pregnancy</b>: do not stop abruptly; urgent specialist review; detailed anomaly scan (RCOG via summary; scan expert).");
        if (["cbz", "phe", "pb"].includes(d)) L.push("Enzyme-inducing drug: neonatal vitamin K at birth (Merck); reduces pill effectiveness — use IUD/injectable for contraception (Merck; method expert).");
        if (["ltg", "lev"].includes(d)) L.push("Levels fall in pregnancy (especially lamotrigine) — check clinically/levels and adjust (Merck: doses may need increasing; drug expert).");
        if (g("two")) L.push("Polytherapy — aim for fewest drugs at lowest effective dose (Merck).");
        L.push("Malformation risk ~6–8% vs 2–3% background (Merck) — offer anomaly scan at 18–20 weeks (expert).");
        if (g("sz")) L.push("Seizures in last year: plan delivery in hospital, avoid sleep deprivation; never bathe alone (expert).");
        if (st === "lab") L.push("Labour: continue usual doses; vaginal delivery usual; caesarean if repeated seizures (Merck).");
        if (st === "post") L.push("Postpartum: levels change rapidly — reduce any dose increased in pregnancy, watch for toxicity; breastfeeding generally encouraged (Merck; breastfeeding expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    asthpreg(el, U) {
      el.innerHTML = `<h4>Asthma in pregnancy</h4>
<div class="row">${sel("st", "Situation", [["ctrl", "Routine review"], ["acute", "Acute attack"], ["lab", "Labour / delivery"]])}${num("pef", "PEF % of best/predicted", "e.g. 45")}${num("sat", "SpO₂ (%)", "e.g. 94")}</div>
<div class="checks">${chk("sym", "Symptoms > 2 days/week or night waking")}${chk("stop", "Stopped inhalers because pregnant")}${chk("ster", "Oral/IV steroids in the last few months")}${chk("talk", "Cannot complete sentences / exhausted")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, st = U.$("[data-k=st]", el).value, L = [];
        const pef = v("pef"), sat = v("sat");
        if (!isNaN(pef) && !(pef >= 5 && pef <= 150)) { out.innerHTML = ul(["Check PEF % (5–150)."]); return; }
        if (!isNaN(sat) && !(sat >= 50 && sat <= 100)) { out.innerHTML = ul(["Check SpO₂ (50–100)."]); return; }
        if (g("stop")) L.push("<b>Restart inhalers</b> — poorly controlled asthma raises risk of growth restriction, prematurity, pre-eclampsia and maternal death (Merck).");
        if (st === "ctrl") {
          L.push(g("sym") ? "Not controlled — step up: inhaled corticosteroid (budesonide preferred) with salbutamol (Merck); check technique and triggers." : "Controlled — continue usual treatment; pregnancy does not usually change asthma treatment (Merck).");
          L.push("Teach peak-flow monitoring and trigger avoidance (Merck).");
        }
        if (st === "acute") {
          const sev = g("talk") || pef < 33 || sat < 92 ? "life-threatening" : pef < 50 ? "severe" : "moderate";
          L.push(`Attack: <b>${sev}</b> (PEF/SpO₂ thresholds expert).`);
          L.push("Oxygen to keep SpO₂ 94–98% (expert); nebulised salbutamol ± ipratropium (expert); steroid — methylprednisolone 60 mg IV 6-hourly 24–48 h then oral prednisolone taper (Merck), or prednisolone 40 mg oral if able (expert).");
          if (sev !== "moderate") L.push("Severe: senior help, IV magnesium sulfate 2 g over 20 min, fetal monitoring after viability, ICU if life-threatening (expert).");
        }
        if (st === "lab" || g("ster")) L.push(g("ster") ? "<b>Recent systemic steroids: IV hydrocortisone in labour and for 24 h after delivery</b> (adrenal crisis prevention) (Merck; drug expert)." : "Labour: continue inhalers; attacks in labour are uncommon (expert).");
        if (st === "lab") L.push("Avoid carboprost (bronchospasm) for PPH in asthma — use oxytocin, misoprostol (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    vtepreg(el, U) {
      el.innerHTML = `<h4>VTE in pregnancy: prophylaxis and suspected clot</h4>
<div class="row">${sel("st", "Question", [["pro", "Does she need prophylaxis?"], ["dvt", "Suspected DVT"], ["pe", "Suspected PE"]])}${num("wt", "Booking weight (kg)", "e.g. 62")}${sel("t", "Timing", [["ante", "Antenatal"], ["post", "Postpartum (≤ 6 weeks)"]])}</div>
<div class="checks">${chk("prev", "Previous VTE")}${chk("thr", "Known thrombophilia / antiphospholipid")}${chk("cs", "Caesarean (esp. emergency)")}${chk("obese", "BMI ≥ 30")}${chk("age", "Age > 35")}${chk("immob", "Immobile / admitted / dehydrated (hyperemesis)")}${chk("pph", "PPH / preeclampsia / infection")}${chk("valve", "Mechanical heart valve")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], st = v("st"), wt = parseFloat(v("wt")), post = v("t") === "post";
        if (v("wt") !== "" && !(wt >= 30 && wt <= 250)) { out.innerHTML = ul(["Check weight (30–250 kg)."]); return; }
        const pro = isNaN(wt) ? "enoxaparin 40 mg daily" : wt < 50 ? "enoxaparin 20 mg daily" : wt <= 90 ? "enoxaparin 40 mg daily" : wt <= 130 ? "enoxaparin 60 mg daily" : "enoxaparin 80 mg daily";
        if (g("valve")) L.push("<b>Mechanical valve</b>: therapeutic anticoagulation plan with cardiology — warfarin embryopathy vs valve thrombosis on LMWH (Merck heart; specialist).");
        if (st === "pro") {
          const minor = ["cs", "obese", "age", "immob", "pph"].filter(g).length;
          if (g("prev") || g("thr")) L.push(`<b>High risk</b> (previous VTE/thrombophilia): prophylactic LMWH from diagnosis of pregnancy until 6 weeks postpartum — ${pro} (Merck; weight bands expert).`);
          else if (minor >= 2 || (post && g("cs"))) L.push(`Risk factors (${minor}): prophylactic LMWH — ${pro}; ${post ? "for 10 days–6 weeks postpartum" : "while risk persists"} (expert).`);
          else L.push("Low risk: mobilise, hydrate; reassess at admission, delivery and postpartum (expert). Risk is highest postpartum (Merck).");
          L.push("Warfarin is avoided in pregnancy (crosses placenta) — safe in breastfeeding postpartum (Merck; breastfeeding expert).");
        }
        if (st === "dvt") L.push("Suspected DVT: compression <b>Doppler ultrasound</b>; D-dimer only helps if negative (Merck). Calf swelling/tenderness can be normal in pregnancy (Merck). If scan delayed, start treatment-dose LMWH (expert).");
        if (st === "pe") L.push("Suspected PE: <b>CT pulmonary angiography</b> (less radiation than V/Q, equally sensitive) (Merck); CXR and leg Doppler first if leg signs (expert). Start LMWH while waiting (expert). Massive PE: thrombolysis indications as non-pregnant (Merck).");
        if (st !== "pro") L.push(`Treatment: LMWH (does not cross placenta) — enoxaparin 1 mg/kg twice daily${isNaN(wt) ? "" : ` ≈ ${Math.round(wt)} mg BD`} for the rest of pregnancy and ≥ 6 weeks postpartum (Merck; dose/duration expert).`);
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    hapreg(el, U) {
      el.innerHTML = `<h4>Headache in pregnancy or postpartum: red flags</h4>
<div class="row">${num("wk", "Weeks pregnant (0 if postpartum)", "e.g. 34")}${num("sbp", "Systolic BP", "e.g. 150")}${num("dbp", "Diastolic BP", "e.g. 100")}</div>
<div class="checks">${chk("post", "Postpartum (within 6 weeks)")}${chk("thun", "Thunderclap (worst ever, peak < 1 min)")}${chk("vis", "Visual disturbance / epigastric pain")}${chk("neuro", "Seizure, weakness, confusion, papilloedema")}${chk("pos", "Worse on sitting/standing, after epidural/spinal")}${chk("fever", "Fever / neck stiffness")}${chk("new", "New headache, no previous history")}${chk("mig", "Known migraine, typical attack")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const wk = v("wk"), s = v("sbp"), d = v("dbp");
        if (!isNaN(s) && !(s >= 60 && s <= 260)) { out.innerHTML = ul(["Check systolic BP."]); return; }
        const htn = s >= 140 || d >= 90, late = wk >= 20 || g("post");
        if (htn && late) L.push(`<b>BP ${s || "?"}/${d || "?"} with headache after 20 weeks/postpartum — pre-eclampsia until proven otherwise</b>: urine protein, platelets, LFT, creatinine; antihypertensive if ≥ 160/110; magnesium sulfate if severe features (review via summary; see preeclampsia-preg; thresholds expert).`);
        if (g("thun")) L.push("<b>Thunderclap</b>: urgent CT head — subarachnoid haemorrhage, RCVS, apoplexy (review via summary; see sah-adult).");
        if (g("neuro") || g("vis")) L.push("Neurological/visual signs: eclampsia/PRES, <b>cerebral venous thrombosis</b> (headache in 80–90%), stroke — urgent imaging (MRI/MRV or CT venogram) (review via summary; see cerebral-venous-thrombosis).");
        if (g("pos")) L.push("Postural after neuraxial anaesthesia: <b>post-dural puncture headache</b> — fluids, analgesia, caffeine; epidural blood patch if severe (expert; see post-dural-puncture-headache).");
        if (g("fever")) L.push("Fever/neck stiffness: meningitis — blood cultures, antibiotics, LP if safe (expert).");
        const red = (htn && late) || g("thun") || g("neuro") || g("vis") || g("fever") || g("new");
        if (red && !g("thun") && !(htn && late)) L.push("Red flag present — severe headache not explained by pre-eclampsia needs non-contrast CT head (Toronto teaching via summary; CT is safe in pregnancy with shielding — expert).");
        if (!red && g("mig")) L.push("Typical migraine/tension headache: rest, hydration, regular meals; paracetamol; metoclopramide for nausea; avoid NSAIDs after 20 weeks, avoid ergots (non-drug first — review; drugs expert).");
        if (!red && !g("mig") && !g("pos")) L.push("No red flags: likely primary headache — check BP at every visit; return if headache changes (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    heartpreg(el, U) {
      el.innerHTML = `<h4>Heart disease in pregnancy: risk and plan</h4>
<div class="row">${sel("l", "Main lesion", [["ms", "Mitral stenosis (rheumatic)"], ["mr", "Mitral/aortic regurgitation"], ["as", "Aortic stenosis"], ["mech", "Mechanical valve"], ["ppcm", "Previous peripartum cardiomyopathy"], ["lvd", "LV dysfunction (EF < 30%)"], ["ph", "Pulmonary hypertension / Eisenmenger"], ["marfan", "Marfan / aortic dilatation"], ["asd", "Repaired simple defect (ASD/VSD/PDA)"]])}${sel("ny", "NYHA class", [["1", "I — no symptoms"], ["2", "II — symptoms on moderate effort"], ["3", "III — on mild effort"], ["4", "IV — at rest"]])}</div>
<div class="checks">${chk("af", "Atrial fibrillation / palpitations")}${chk("acei", "On ACE inhibitor / ARB")}${chk("pe", "Breathless lying flat / crackles")}${chk("lab", "In labour")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], l = v("l"), ny = +v("ny");
        const vhigh = ["ph", "marfan"].includes(l) || (l === "lvd") || (l === "ppcm");
        if (vhigh) L.push("<b>Very high risk</b> — Merck lists pulmonary hypertension, Eisenmenger, uncorrected coarctation, dilated aortic root among conditions where pregnancy is inadvisable; previous peripartum cardiomyopathy with residual dysfunction carries high recurrence risk (Merck; class expert). Specialist cardiac-obstetric care; discuss continuation.");
        else if (l === "ms" || l === "as" || l === "mech" || ny >= 3) L.push("<b>High risk</b> — refer to cardiology-obstetric team at JDWNRH; deliver in referral hospital (expert/local).");
        else L.push("Lower risk — antenatal cardiology review once, echo, deliver in hospital (expert).");
        if (l === "ms") L.push("Mitral stenosis: rising heart rate and blood volume cause sudden pulmonary oedema — beta-blocker (metoprolol/bisoprolol) for rate control, diuretic if congested; balloon valvotomy if severe and symptomatic (Merck; valvotomy expert).");
        if (l === "mech") L.push("Mechanical valve: anticoagulation plan with cardiology (warfarin embryopathy vs valve thrombosis on LMWH) (Merck; see warfarin-inr-management).");
        if (g("acei")) L.push("<b>Stop ACE inhibitor/ARB</b> — fetal renal damage (Merck); switch to hydralazine/nitrate or beta-blocker (expert).");
        if (g("af")) L.push("AF: rate control with beta-blocker or digoxin; anticoagulate with LMWH (Merck; anticoagulation expert).");
        if (g("pe")) L.push("<b>Pulmonary oedema</b>: sit up, oxygen, IV furosemide (Merck: loop diuretics); urgent senior help.");
        if (ny >= 2) L.push(`NYHA ${ny}: reduce activity, treat anaemia and infection, monthly review (expert).`);
        if (g("lab")) L.push("Labour: early epidural (avoid tachycardia), left lateral, shorten second stage with assisted delivery, careful fluids; avoid ergometrine — oxytocin slow infusion (Merck: conduction anaesthesia; rest expert).");
        L.push("Endocarditis prophylaxis: same indications as non-pregnant (Merck). Postpartum: highest-risk period for failure — monitor 24–72 h (Merck; duration expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
