/* New-disease batch N-18 calculators (4 Dec 2026, side session of local_93502731). File: js/calcs-n18.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  /* gumcheck: Merck Periodontitis + Gingivitis (Apr 2024) — pocket >4 mm, red flags, antibiotic indications; Bhutan STG §17.1 */
  gumcheck(el, U) {
    el.innerHTML = `<h4>Gum disease: type, red flags and antibiotic need (Merck 2024, STG 2024)</h4><div class="row"><label>Deepest pocket mm (if probed)<input type="number" data-k="pk" placeholder="e.g. 6"></label></div><div class="checks" style="margin-top:8px">${chk("bl", "Gums bleed on brushing / red, swollen")}${chk("mob", "Loose or drifting teeth, receding gums")}${chk("nec", "Painful ulcerated / necrotic gum papillae")}${chk("sys", "Fever, bruising, pallor or recurrent infections")}${chk("neck", "Swelling of floor of mouth, jaw or neck, trismus, drooling")}${chk("abs", "Localised painful swelling with pus at one tooth")}${chk("smk", "Smoker")}${chk("dm", "Diabetes")}${chk("hiv", "Known HIV / immunosuppressed")}${chk("drg", "On ciclosporin or nifedipine")}${chk("preg", "Pregnant")}${chk("sc", "Scaling done ≥3 weeks ago and pockets still deep")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, pk = U.num(g("pk")), out = U.$(".out", el);
      const L = [];
      if (c("neck")) L.push("<b>Deep neck infection / Ludwig angina possible — protect the airway, IV antibiotics, urgent ENT/surgery.</b>");
      if (c("nec")) L.push("<b>Necrotizing gum disease</b>: HIV test and FBC; scaling, chlorhexidine, metronidazole 250 mg tds 14 days; watch for noma.");
      if (c("sys")) L.push("Systemic features: FBC urgently (leukaemia, neutropenia).");
      const perio = (pk > 4) || c("mob");
      if (perio) L.push("<b>Periodontitis</b>" + (pk > 4 ? ` (pocket ${pk} mm &gt; 4 mm)` : "") + ": refer for scaling and root planing; re-evaluate pockets at 3 weeks.");
      else if (c("bl")) L.push("<b>Gingivitis</b> (reversible): brushing twice daily, flossing, professional cleaning; antibiotics NOT needed.");
      if (c("abs")) L.push("Periodontal/dental abscess: drainage by dentist; amoxicillin if infected (STG 250–500 mg 8-hourly 5 days).");
      if (perio && c("sc") && pk > 4) L.push("Deep pockets persisting after scaling: amoxicillin 500 mg tds 10 days and/or local doxycycline/minocycline; consider surgery.");
      if (c("smk") || c("dm")) L.push("Risk factors to fix: " + [c("smk") ? "stop smoking" : "", c("dm") ? "improve glucose control" : ""].filter(Boolean).join(", ") + ".");
      if (c("hiv") && !c("nec")) L.push("Immunosuppressed: lower threshold for dental review; necrotizing disease can progress fast.");
      if (c("drg")) L.push("Drug-induced overgrowth: consider stopping/switching the drug; cleaning at least every 3 months.");
      if (c("preg")) L.push("Pregnancy: hormonal gingivitis common — hygiene and dental care are safe and important.");
      if (!L.length) L.push("Tick findings or enter a pocket depth.");
      L.push("Routine cleaning every 6–12 months (every 2 weeks–3 months with systemic disease).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* ctdcheck: 2016 ACR/EULAR Sjögren classification score (Merck Oct 2026) + SSc red flags and baseline screen (Merck SSc Apr 2026) */
  ctdcheck(el, U) {
    el.innerHTML = `<h4>Sjögren classification score (2016 ACR/EULAR) and systemic sclerosis red flags (Merck 2026)</h4><p class="muted">Sjögren items apply only if there is ≥1 symptom of dry eyes or mouth.</p><div class="checks" style="margin-top:8px">${chk("dry", "Dry eyes &gt;3 months or dry mouth &gt;3 months (symptom)")}${chk("bx", "Lip biopsy focus score ≥1 (3 points)")}${chk("ro", "Anti-SSA/Ro positive (3 points)")}${chk("oss", "Ocular staining score ≥5 (1 point)")}${chk("sch", "Schirmer ≤5 mm in 5 min (1 point)")}${chk("sal", "Unstimulated saliva ≤0.1 mL/min (1 point)")}${chk("exc", "Exclusion present: head-neck radiation, active hepatitis C, advanced HIV, sarcoidosis, amyloidosis, GVHD, IgG4 disease")}</div><h4 style="margin-top:10px">Systemic sclerosis features</h4><div class="checks">${chk("ray", "Raynaud")}${chk("skin", "Skin thickening of fingers of both hands")}${chk("prox", "Skin thickening above elbows/knees or on trunk")}${chk("ulc", "Fingertip ulcers or pitting scars")}${chk("bp", "New severe hypertension / headache / falling platelets or haemolysis")}${chk("cr", "Rising creatinine")}${chk("dys", "Breathless on exertion / dry crackles")}${chk("steroid", "On or planned prednisolone ≥15 mg/day")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el);
      const L = [];
      const sc = (c("bx") ? 3 : 0) + (c("ro") ? 3 : 0) + (c("oss") ? 1 : 0) + (c("sch") ? 1 : 0) + (c("sal") ? 1 : 0);
      if (c("dry") || sc > 0) {
        if (!c("dry")) L.push(`Sjögren score ${sc}/9 — but criteria need ≥1 dryness symptom.`);
        else if (c("exc")) L.push(`Sjögren score ${sc}/9 — <b>exclusion present</b>: criteria not applicable; treat/clarify the other condition.`);
        else L.push(`Sjögren score <b>${sc}/9</b>: ${sc >= 4 ? "<b>meets classification (≥4)</b> — sicca care, dental care, screen extraglandular disease (purpura, neuropathy, RTA, lymphoma)." : "below 4 — does not meet classification; consider missing tests (anti-Ro, Schirmer, biopsy) or other causes (drugs)."}`);
      }
      const crisis = c("bp") || (c("cr") && (c("skin") || c("prox")));
      if (crisis) L.push("<b>Possible scleroderma renal crisis — start ACE inhibitor now, check smear/platelets/creatinine, urgent referral.</b>");
      if (c("skin") || c("prox") || c("ulc")) {
        L.push((c("prox") ? "Pattern: <b>diffuse cutaneous SSc</b> (higher ILD and renal crisis risk; anti-Scl-70/RNA pol III)." : "Pattern: <b>limited cutaneous SSc</b> likely (anticentromere; watch for pulmonary hypertension).") + " Check ANA and SSc antibodies.");
        L.push("Baseline even without symptoms: PFT, HRCT chest, echocardiogram; then echo + PFT every 1–2 years.");
      } else if (c("ray")) L.push("Raynaud alone: look for puffy fingers, ulcers, nail-fold capillary changes and ANA before calling it primary.");
      if (c("dys")) L.push("Breathlessness: HRCT + PFT (ILD) and echo (pulmonary hypertension).");
      if (c("steroid") && (c("skin") || c("prox"))) L.push("<b>Avoid high-dose corticosteroids in SSc</b> — risk factor for renal crisis.");
      if (c("ulc")) L.push("Digital ulcers: keep warm, nifedipine 30–120 mg/day, treat infection; PDE5 inhibitor/bosentan if severe.");
      if (!L.length) L.push("Tick findings to see the Sjögren score and SSc guidance.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* fibrocheck: Merck Fibromyalgia (Oct 2026: pain ≥4/5 regions ≥3 months + WPI and SSS thresholds; exclude inflammation). Threshold numbers (ACR 2016: WPI ≥7 & SSS ≥5, or WPI 4–6 & SSS ≥9) are from the ACR paper, not in the text read — flagged in output. */
  fibrocheck(el, U) {
    const R = [["jl", "L jaw", 1], ["jr", "R jaw", 2], ["sl", "L shoulder girdle", 1], ["sr", "R shoulder girdle", 2], ["ual", "L upper arm", 1], ["uar", "R upper arm", 2], ["lal", "L lower arm", 1], ["lar", "R lower arm", 2], ["hl", "L hip/buttock", 3], ["hr", "R hip/buttock", 4], ["ull", "L upper leg", 3], ["ulr", "R upper leg", 4], ["lll", "L lower leg", 3], ["llr", "R lower leg", 4], ["nk", "Neck", 5], ["ub", "Upper back", 5], ["lb", "Lower back", 5], ["ch", "Chest", 5], ["ab", "Abdomen", 5]];
    const s3 = (k, t) => sel(k, t, [["0", "0 none"], ["1", "1 mild"], ["2", "2 moderate"], ["3", "3 severe"]]);
    el.innerHTML = `<h4>Fibromyalgia: widespread pain index (WPI) + symptom severity (SSS)</h4><p class="muted">Tick areas painful in the past week (19 areas).</p><div class="checks">${R.map(([k, t]) => chk(k, t)).join("")}</div><div class="row" style="margin-top:8px">${s3("fat", "Fatigue")}${s3("wak", "Waking unrefreshed")}${s3("cog", "Cognitive symptoms")}</div><div class="checks">${chk("hd", "Headaches (past 6 months)")}${chk("abd", "Lower abdominal pain/cramps (6 months)")}${chk("dep", "Depression (6 months)")}${chk("m3", "Symptoms present ≥3 months")}${chk("red", "Swollen/red/warm joints, weakness, raised ESR/CRP or CK, weight loss")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, v = k => +g(k).value || 0, out = U.$(".out", el);
      const on = R.filter(([k]) => c(k)), wpi = on.length;
      const regs = new Set(on.map(x => x[2])).size;
      const sss = v("fat") + v("wak") + v("cog") + (c("hd") ? 1 : 0) + (c("abd") ? 1 : 0) + (c("dep") ? 1 : 0);
      const meet = ((wpi >= 7 && sss >= 5) || (wpi >= 4 && wpi <= 6 && sss >= 9)) && regs >= 4 && c("m3");
      const L = [`WPI <b>${wpi}/19</b>; SSS <b>${sss}/12</b>; painful regions <b>${regs}/5</b> (L upper, R upper, L lower, R lower, axial).`];
      if (meet) L.push("<b>Meets fibromyalgia criteria</b> (WPI ≥7 + SSS ≥5, or WPI 4–6 + SSS ≥9; ≥4/5 regions; ≥3 months) — thresholds from ACR 2016, not in the text read.");
      else L.push("Criteria not met" + (!c("m3") ? " (needs ≥3 months)" : "") + (regs < 4 ? " (needs pain in ≥4 of 5 regions)" : "") + " — the diagnosis is still clinical; reassess later.");
      if (c("red")) L.push("<b>Red flags present — look for another disease</b> (inflammatory arthritis, PMR, myositis, thyroid, malignancy); fibromyalgia does not cause these.");
      if (meet && !c("red")) L.push("Plan: explain, graded aerobic exercise, daily stretching, sleep (screen OSA), CBT/stress management; consider amitriptyline 10–50 mg at night or duloxetine. No opioids; NSAIDs ineffective.");
      if (c("dep")) L.push("Screen for depression and suicide risk; treat mood disorder.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* tremorcheck: Merck Tremor (Nov 2026) — classification by circumstance, PD vs ET table, red flags, tests, first-line treatment */
  tremorcheck(el, U) {
    el.innerHTML = `<h4>Tremor: likely type, red flags and next step (Merck 2026)</h4><div class="row"><label>Age years<input type="number" data-k="age" placeholder="e.g. 55"></label>${sel("when", "Tremor is worst", [["", "— choose —"], ["rest", "At rest (hands in lap)"], ["post", "Holding a posture / during action"], ["int", "Near the end of reaching (finger–nose)"], ["var", "Variable, changes, stops with distraction"]])}</div><div class="checks" style="margin-top:8px">${chk("bil", "Both sides equally")}${chk("fam", "Family history of tremor")}${chk("alc", "Better after alcohol")}${chk("rig", "Rigidity, slowness or shuffling gait")}${chk("atx", "Ataxia, dysarthria, nystagmus")}${chk("abr", "Abrupt onset / rapid worsening")}${chk("foc", "Other neurological deficit (weakness, cranial nerve, confusion)")}${chk("tach", "Tachycardia, sweating, agitation")}${chk("drug", "Drugs: salbutamol, theophylline, steroids, valproate, lithium, SSRI, thyroxine, amiodarone; or high caffeine")}${chk("wd", "Stopped alcohol/benzodiazepines in last 1–3 days")}${chk("liv", "Liver disease, behaviour change, young")}${chk("ast", "Asthma or bradycardia")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, age = U.num(g("age")), w = g("when").value, out = U.$(".out", el);
      const L = [];
      const red = c("abr") || c("foc") || c("tach") || (age > 0 && age < 50 && !c("fam"));
      if (red) L.push("<b>Red flag present</b>" + (c("abr") || c("foc") ? " — CT/MRI brain" : "") + "; bloods: TSH/T4, glucose, calcium/PTH, urea, ammonia" + (age > 0 && age < 50 ? "; ceruloplasmin + urine copper (Wilson)" : "") + ".");
      if (c("wd") || (c("tach") && c("wd"))) L.push("<b>Alcohol/sedative withdrawal</b> likely — treat withdrawal (see Alcohol page).");
      if (c("tach") && !c("wd")) L.push("Tachycardia + tremor: check thyroid (hyperthyroidism), glucose, stimulant use.");
      if (w === "rest" || (c("rig") && w !== "int")) L.push("<b>Parkinsonian tremor</b> likely" + (c("drug") ? " (exclude drug-induced parkinsonism — dopamine blockers)" : "") + " — levodopa-carbidopa is the treatment of choice.");
      else if (w === "int" || c("atx")) L.push("<b>Cerebellar (intention) tremor</b> — MRI brain (stroke, MS, tumour, alcohol); physiotherapy, limb weighting.");
      else if (w === "var") L.push("<b>Functional tremor</b> possible — test entrainment and distractibility; positive explanation, retraining, CBT.");
      else if (w === "post") {
        if (c("drug")) L.push("<b>Enhanced physiologic / drug-induced</b> tremor likely — reduce or stop the drug/caffeine, recheck.");
        else if (c("fam") || c("alc") || c("bil")) L.push("<b>Essential tremor</b> likely" + (c("fam") ? " (family history)" : "") + (c("alc") ? " (alcohol-responsive)" : "") + ".");
        else L.push("Postural tremor: physiologic vs essential — check TSH, glucose, drugs, anxiety, sleep.");
        if (!c("drug")) L.push(c("ast") ? "Treatment if disabling: primidone (avoid propranolol — asthma/bradycardia); then topiramate or gabapentin." : "Treatment if disabling: propranolol or primidone; then topiramate or gabapentin. Alcohol not advised.");
      }
      if (c("liv") && age > 0 && age < 50) L.push("Young + liver/behaviour change: <b>Wilson disease</b> — ceruloplasmin, 24-h urine copper, slit lamp (KF rings).");
      if (!L.length) L.push("Choose when the tremor is worst and tick findings.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* neckinfcheck: Merck Submandibular space infection, Retropharyngeal and Parapharyngeal abscess (Jun 2026); Bhutan STG tonsillitis 'refer' */
  neckinfcheck(el, U) {
    el.innerHTML = `<h4>Deep neck infection: airway, likely space and next step (Merck 2026)</h4><div class="row"><label>Age years<input type="number" data-k="age" placeholder="e.g. 35"></label><label>Weight kg<input type="number" data-k="wt" placeholder="for child dose"></label></div><div class="checks" style="margin-top:8px">${chk("str", "Stridor / noisy breathing / respiratory distress")}${chk("dro", "Drooling or cannot swallow saliva")}${chk("muf", "Muffled voice or tongue pushed up")}${chk("flr", "Hard swelling of floor of mouth / under chin (both sides)")}${chk("tth", "Recent bad lower molar or extraction")}${chk("tri", "Trismus (cannot open mouth)")}${chk("tor", "Neck stiffness / torticollis")}${chk("fb", "Swallowed foreign body or recent instrumentation")}${chk("jaw", "Swelling at angle of jaw, tonsil pushed medially")}${chk("cp", "Chest pain or bleeding from mouth/ear, neuro signs")}${chk("dm", "Diabetes / immunocompromised")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, age = U.num(g("age")), wt = U.num(g("wt")), out = U.$(".out", el);
      const L = [];
      const air = c("str") || c("dro") || c("muf");
      if (air) L.push("<b>AIRWAY THREAT — keep sitting up, oxygen, call anaesthesia + ENT now; awake fibreoptic intubation or tracheostomy in OT. Do not lie flat for CT.</b>");
      if (c("cp")) L.push("<b>Complication suspected</b> (mediastinitis, carotid erosion, Lemierre) — emergency surgical team, CT neck/chest when airway safe.");
      let sp = "";
      if (c("flr") || (c("tth") && c("muf"))) sp = "<b>Ludwig angina</b> (submandibular space cellulitis) — can obstruct within hours; incision and drainage, treat the tooth.";
      else if ((c("tor") && age > 0 && age < 5) || c("fb")) sp = "<b>Retropharyngeal abscess</b> likely — lateral neck x-ray / CT; drain if airway compromise, &gt;3 cm, no response, immunocompromised.";
      else if (c("jaw") || c("tri") || c("tor")) sp = "<b>Parapharyngeal (or peritonsillar) abscess</b> — contrast CT; usually needs drainage.";
      if (sp) L.push(sp);
      if (air || sp || c("cp")) {
        let ab = "IV antibiotics now: ceftriaxone + metronidazole, or high-dose benzylpenicillin + metronidazole (clindamycin / ampicillin–sulbactam alternatives).";
        if (age > 0 && age < 12 && wt > 0) ab += ` Child ceftriaxone 50–75 mg/kg once daily ≈ <b>${Math.round(Math.min(wt * 50, 2000))}–${Math.round(Math.min(wt * 75, 2000))} mg</b> IV daily (max 2 g/day).`;
        L.push(ab);
        L.push("Bhutan STG: suspected deep neck infection needs surgery — REFER urgently (start antibiotics and escort with airway-capable staff).");
        L.push("Total course 10–14 days (IV until improving, then oral, per culture).");
      }
      if (c("dm")) L.push("Diabetes/immunocompromise: higher risk — check glucose, lower threshold for drainage.");
      if (!L.length) L.push("Tick findings. Fever + neck swelling + trismus/drooling/torticollis = treat as deep neck infection.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
