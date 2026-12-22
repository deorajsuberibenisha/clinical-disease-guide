/* Clinical Quest cases, set 401 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — NCD clinics (batch 2,
   set 1). A diabetes clinic with U-40/U-100 syringe mix-ups and unexamined feet, a hypertension clinic diagnosing on
   one reading and giving sublingual nifedipine, CKD that nobody finds because nobody tests the urine, a COPD service
   with no spirometry and ICS–LABA first, and a cervical screening programme that loses screen-positive women. Every
   finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Diabetes clinic ===================== */
  add({
    id: "hod-dm-clinic-u40-syringe-feet-whole-targets", chapter: "dm-adult", chapterTitle: "Diabetes Mellitus — Adults",
    title: "Hypoglycaemia from the wrong syringe", teaser: "Your NCD clinic sees 900 people with diabetes. In one month, three were admitted with severe hypoglycaemia; two had drawn U-40 vial insulin with U-100 pen syringes or the reverse. Feet are rarely examined, an 80-year-old with CKD is on glibenclamide, and doctors chase HbA1c while ignoring BP and statins.", specialty: "Medicine / Endocrinology / Leadership", hue: 60, level: 3, diff: 5, band: 7,
    badge: "Which Insulin, Which Syringe?", diagnosis: "Diabetes clinic safety and quality gaps",
    patient: "A diabetes clinic of 900 patients", setting: "Regional referral hospital NCD clinic",
    vitals: { "Severe hypos": "3 this month", "Syringe mix-ups": "2", "Feet examined": "rarely", "Statins from 40": "few" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Each clinic day without safety checks risks another hypoglycaemic admission or missed ulcer." },
    objectives: [
      { t: "Insulin safety", stages: [3, 4] },
      { t: "Safe drug choices", stages: [5] },
      { t: "Whole-person targets and annual checks", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "syringe", t: "Mismatched insulin strength and syringe." },
      { id: "hba1c", t: "Treating HbA1c alone." }
    ],
    intro: "<p><b>Hypoglycaemia from syringe mix-ups</b>, unexamined feet and HbA1c-only care.</p>",
    stages: [
      { type: "history", q: "Review the admissions.", hint: "Each step takes about 1 minute.", items: [
        { t: "What insulin and syringe did each patient use?", a: "<b>One drew U-100 pen insulin to '10' on a U-40 syringe; another drew U-40 vial insulin with a U-100 syringe.</b>", k: "key", min: 1, why: "Mismatched syringes give 2.5 times or 0.4 times the intended dose.", sec: "pearls" },
        { t: "Drug charts of older patients", a: "<b>An 80-year-old with eGFR 35 on glibenclamide had prolonged hypoglycaemia.</b>", k: "key", min: 1, why: "Glibenclamide in older people with CKD causes prolonged hypoglycaemia.", sec: "pearls" }
      ] },
      { type: "exam", q: "Sit in clinic.", hint: "Each step takes about 1 minute.", items: [
        { t: "Watch consultations", a: "<b>Shoes stay on; injection sites not looked at; BP sometimes not measured.</b>", k: "key", min: 1, why: "Feet, injection sites and BP need checking at every visit.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Annual review completion", tier: 1, tat: 60, a: "<b>Urine ACR 20%, eye exam 15%, monofilament 10%, statin in over-40s 30%.</b>", k: "key", why: "Annual checks find complications early.", sec: "glance" }
      ] },
      { type: "choose", tag: "Syringes", q: "Why do the syringe mix-ups matter?", sec: "pearls",
        teach: "All NEML insulins are 40 units/mL (U-40): use U-40 syringes. U-40 insulin drawn to '10' on a U-100 syringe gives 4 units; U-100 pen insulin drawn to '10' on a U-40 syringe gives 25 units (2.5 times).",
        options: [
          { t: "U-100 insulin drawn to '10' on a U-40 syringe gives 25 units — 2.5 times the dose — and the reverse under-doses", ok: true, why: "Strength and syringe must match or the dose is badly wrong.", ref: "Bhutan Diabetes Protocol 2023" },
          { t: "All insulin syringes are interchangeable", ok: false, harm: 20, pit: "syringe", why: "Syringes are calibrated for one strength." },
          { t: "Only the units on the vial matter", ok: false, harm: 15, pit: "syringe", why: "The syringe calibration decides the dose drawn." },
          { t: "Pens and vials are the same strength in Bhutan", ok: false, harm: 15, pit: "syringe", why: "NEML vials are U-40; many pens are U-100." }
        ] },
      { type: "choose", tag: "Insulin safety", multi: true, q: "Insulin safety rules — select all.", sec: "pearls",
        teach: "Ask 'which insulin and which syringe?' at every visit. Look at injection sites (lipohypertrophy). Never stop basal insulin when not eating — reduce mealtime insulin.",
        options: [
          { t: "Ask 'which insulin and which syringe?' and check them at every visit", ok: true, why: "Mix-ups are a real cause of severe hypoglycaemia.", ref: "dm-adult chapter (pearls)" },
          { t: "Look at injection sites for lipohypertrophy", ok: true, why: "It explains many unexplained glucose swings.", ref: "dm-adult chapter (pearls)" },
          { t: "Teach: never stop basal insulin when not eating; reduce mealtime doses", ok: true, why: "Stopping basal insulin causes DKA.", ref: "dm-adult chapter (mistakes)" },
          { t: "Tell patients to stop all insulin when unwell", ok: false, harm: 20, why: "Stopping all insulin when unwell causes DKA." }
        ] },
      { type: "choose", tag: "Older CKD", q: "The 80-year-old with eGFR 35 on glibenclamide?", sec: "pearls",
        teach: "Glibenclamide in older people with CKD causes prolonged hypoglycaemia — use glipizide or gliclazide at low dose, or a DPP-4 inhibitor. Metformin by eGFR; SGLT2 inhibitor if eGFR ≥20.",
        options: [
          { t: "Stop glibenclamide; use low-dose glipizide or gliclazide or a DPP-4 inhibitor, adjusting metformin by eGFR", ok: true, why: "Safer agents avoid prolonged hypoglycaemia.", ref: "dm-adult chapter" },
          { t: "Increase glibenclamide for better control", ok: false, harm: 20, why: "This worsens prolonged hypoglycaemia." },
          { t: "Add a second sulfonylurea", ok: false, harm: 20, why: "Doubles the hypoglycaemia risk." },
          { t: "Stop all diabetes treatment", ok: false, harm: 15, why: "He still needs safe glucose control." }
        ] },
      { type: "choose", tag: "Targets", q: "What should every visit address?", sec: "glance",
        teach: "Targets: HbA1c under 7%; BP under 130/80; statin from 40 years. Treating HbA1c alone and ignoring BP, statin and smoking misses cardiovascular benefit.",
        options: [
          { t: "HbA1c under 7%, BP under 130/80, statin from 40, smoking, and feet at every visit", ok: true, why: "Cardiovascular risk kills more people with diabetes than glucose itself.", ref: "Bhutan Diabetes Protocol; ADA" },
          { t: "HbA1c only", ok: false, harm: 15, pit: "hba1c", why: "Ignoring BP, statins and smoking misses the biggest benefits." },
          { t: "HbA1c under 5%", ok: false, harm: 15, why: "Over-tight targets cause hypoglycaemia." },
          { t: "Statins only after a heart attack", ok: false, harm: 15, pit: "hba1c", why: "Statin from 40 years in diabetes." }
        ] },
      { type: "choose", tag: "Annual", q: "Annual review standard?", sec: "glance",
        teach: "Every year: HbA1c 2–4 times, urine ACR and eGFR, eye exam, foot exam with monofilament, lipids, BP every visit. Baseline chest X-ray for TB (Bhutan protocol).",
        options: [
          { t: "Yearly urine ACR and eGFR, eye exam, monofilament foot exam and lipids, with HbA1c 2–4 times", ok: true, why: "These find kidney, eye and foot complications early.", ref: "Bhutan Diabetes Protocol 2023" },
          { t: "Only when the patient has symptoms", ok: false, harm: 15, pit: "hba1c", why: "Complications are silent until late." },
          { t: "Eye exam every 10 years", ok: false, harm: 10, why: "Yearly eye examination is the standard." },
          { t: "Feet only if the patient reports an ulcer", ok: false, harm: 15, why: "Ulcers are found, not reported." }
        ] }
    ],
    debrief: `<ul><li>NEML insulin is <b>U-40</b>: match the syringe; ask <b>'which insulin, which syringe?'</b> every visit (U-100 on a U-40 syringe = 2.5× dose).</li>
      <li>Never stop basal insulin when not eating; check injection sites.</li>
      <li>No glibenclamide in older CKD — glipizide/gliclazide low dose or DPP-4 inhibitor.</li>
      <li>Targets: HbA1c <7%, <b>BP <130/80, statin from 40</b>; yearly ACR/eGFR, eyes, monofilament, lipids; feet every visit.</li></ul>`
  });

  /* ===================== 2. Hypertension clinic ===================== */
  add({
    id: "hod-htn-clinic-one-reading-sublingual-nifedipine", chapter: "htn-adult", chapterTitle: "Hypertension — Adults",
    title: "Sublingual nifedipine for a number", teaser: "Your hypertension audit shows diagnoses made on a single clinic reading, BP measured while patients talk, a man with BP 200/120 and no symptoms given sublingual nifedipine in the emergency room who then had a stroke, and two patients on both an ACE inhibitor and an ARB. Control rates are 30%.", specialty: "Medicine / Leadership", hue: 0, level: 3, diff: 5, band: 7,
    badge: "Measure Properly or Not at All", diagnosis: "Hypertension service failures (measurement, diagnosis, urgency, drug choice)",
    patient: "A hypertension service", setting: "District hospital NCD clinic and ED",
    vitals: { "Single-reading diagnosis": "common", "Sublingual nifedipine": "1 stroke", "ACEi + ARB": "2", Control: "30%" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Poor technique and unsafe urgency treatment cause over-treatment, strokes and uncontrolled BP." },
    objectives: [
      { t: "Measure and diagnose", stages: [3] },
      { t: "Treat by protocol", stages: [4, 5] },
      { t: "Urgency versus emergency", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "measure", t: "Poor measurement or diagnosis on one reading." },
      { id: "fast", t: "Dropping BP too fast or sublingual nifedipine." }
    ],
    intro: "<p><b>A hypertension audit</b>: single-reading diagnoses, sublingual nifedipine, ACEi plus ARB.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "How was hypertension diagnosed?", a: "<b>One reading in most; second-visit confirmation in a few.</b>", k: "key", min: 1, why: "Diagnosis needs two visits unless BP is 160/100 or more.", sec: "glance" },
        { t: "The stroke after sublingual nifedipine", a: "<b>BP 200/120, no symptoms, normal exam; nifedipine capsule bitten; BP fell to 110/70; stroke 2 hours later.</b>", k: "key", min: 1, why: "Uncontrolled falls in BP cause stroke; asymptomatic high BP is not an emergency.", sec: "scenarios" }
      ] },
      { type: "exam", q: "Watch BP measurement.", hint: "Each step takes about 1 minute.", items: [
        { t: "Technique at the triage desk", a: "<b>Measured straight after walking in, talking, arm hanging, one cuff size for all.</b>", k: "key", min: 1, why: "Most 'uncontrolled' clinic BP is partly technique.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Drug regimens", tier: 1, tat: 60, a: "<b>Many on one drug at full dose; 2 on ACE inhibitor plus ARB.</b>", k: "key", why: "Two drugs at low dose beat one at full dose; never combine RAS blockers.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Measure", q: "Measurement and diagnosis standard?", sec: "glance",
        teach: "Seated 5 minutes, back supported, arm at heart level, right cuff, no talking; average two readings; confirm on a second visit at least a week apart. Diagnose at 140/90 on two visits (one visit if 160/100+). Bhutan treats from 130/80 in stroke, diabetes, CKD, coronary disease or age 65+.",
        options: [
          { t: "Seated 5 minutes, supported arm at heart level, right cuff, no talking, two readings averaged, confirmed at a second visit", ok: true, why: "Proper technique avoids over-diagnosis and lifelong unnecessary drugs.", ref: "Bhutan HTN Protocol v3.5 2025" },
          { t: "One reading on arrival is enough", ok: false, harm: 15, pit: "measure", why: "This is the over-diagnosis found in the audit." },
          { t: "Measure while the patient talks to save time", ok: false, harm: 10, pit: "measure", why: "Talking raises BP and gives false readings." },
          { t: "One small cuff for everyone", ok: false, harm: 10, pit: "measure", why: "Wrong cuff size gives wrong readings." }
        ] },
      { type: "choose", tag: "Protocol", q: "First-line drug pathway under the Bhutan protocol?", sec: "glance",
        teach: "Hydrochlorothiazide 25 mg once daily first → add losartan 25 mg after 1 month → doctor individualises (e.g. amlodipine). Target 120–130/70–80 within 3 months. Salt under 5 g/day (salted butter tea, pickles, dried fish).",
        options: [
          { t: "Hydrochlorothiazide 25 mg daily, add losartan 25 mg after a month, then individualise (e.g. amlodipine), with salt under 5 g/day", ok: true, why: "This is the national protocol (v3.5, 2025).", ref: "Bhutan HTN Protocol v3.5" },
          { t: "Hydrochlorothiazide 250 mg daily", ok: false, harm: 20, why: "That is tenfold the 25 mg hydrochlorothiazide dose." },
          { t: "Full-dose single drug for years before adding another", ok: false, harm: 10, why: "Two drugs at low dose beat one at full dose." },
          { t: "Tablets only, no salt advice", ok: false, harm: 10, why: "Salt reduction (suja) is part of control." }
        ] },
      { type: "choose", tag: "RAS", q: "The two patients on an ACE inhibitor and an ARB?", sec: "pearls",
        teach: "ACE inhibitor + ARB together: AKI, hyperkalaemia, no extra benefit — one RAS blocker only. ACEi/ARB in a woman planning pregnancy: fetal kidney damage — use a CCB or labetalol.",
        options: [
          { t: "Stop one — use a single RAS blocker only; check potassium and creatinine", ok: true, why: "Dual blockade causes AKI and hyperkalaemia without benefit.", ref: "htn-adult chapter" },
          { t: "Continue both for extra protection", ok: false, harm: 20, why: "There is no extra benefit and real harm." },
          { t: "Add spironolactone too", ok: false, harm: 20, why: "Worsens hyperkalaemia risk." },
          { t: "Switch both to higher doses", ok: false, harm: 20, why: "Higher doses of both only increase harm." }
        ] },
      { type: "choose", tag: "Urgency", q: "BP 200/120, no symptoms, normal exam. Your ED rule?", sec: "scenarios",
        teach: "Not an emergency: rest and recheck; check fundi, urine and creatinine; start or intensify oral drugs; review in 1–3 days. Never give sublingual nifedipine. Organ damage, not the number, makes an emergency.",
        options: [
          { t: "Rest and recheck, check fundi, urine and creatinine, start or adjust oral drugs, review in 1–3 days — never sublingual nifedipine", ok: true, why: "Rapid falls cause stroke; asymptomatic high BP is lowered over days.", ref: "Bhutan HTN Protocol; htn-adult chapter" },
          { t: "Sublingual nifedipine to bring it down now", ok: false, harm: 25, pit: "fast", why: "This caused the stroke in the audit." },
          { t: "IV labetalol to normal BP within an hour", ok: false, harm: 20, pit: "fast", why: "Lowering to normal in the ED causes brain and kidney ischaemia." },
          { t: "Send home with no change", ok: false, harm: 15, why: "Treatment should be started or intensified with early review." }
        ] },
      { type: "choose", tag: "Emergency", multi: true, q: "Hypertensive emergency rules — select all.", sec: "scenarios",
        teach: "BP 210/130 with headache, vomiting, confusion, papilloedema: hypertensive encephalopathy — admit, IV labetalol, lower MAP by up to 25% in the first hour; exclude stroke with CT. Red flags: chest pain, breathlessness, limb weakness, visual loss, pregnancy.",
        options: [
          { t: "Emergency = high BP with organ damage (encephalopathy, papilloedema, chest pain, weakness, visual loss)", ok: true, why: "Organ damage, not the number, defines an emergency.", ref: "htn-adult chapter (pearls)" },
          { t: "Admit and use IV labetalol, lowering MAP by no more than 25% in the first hour", ok: true, why: "Controlled lowering protects the brain and kidneys.", ref: "htn-adult chapter" },
          { t: "CT to exclude stroke in encephalopathy", ok: true, why: "Stroke changes BP management.", ref: "htn-adult chapter" },
          { t: "Aim for 120/80 within the first hour", ok: false, harm: 20, pit: "fast", why: "Too fast causes ischaemia." }
        ] }
    ],
    debrief: `<ul><li>Measure properly (seated 5 min, arm supported, right cuff, no talking); <b>confirm on a second visit</b> (one visit if ≥160/100).</li>
      <li>Bhutan v3.5: <b>HCTZ 25 mg → add losartan 25 mg</b> → individualise; target 120–130/70–80; salt <5 g/day.</li>
      <li><b>One RAS blocker only</b>; no ACEi/ARB if planning pregnancy.</li>
      <li>200/120 without symptoms = not an emergency; <b>never sublingual nifedipine</b>; emergency: MAP ↓ ≤25% in hour 1.</li></ul>`
  });

  /* ===================== 3. CKD detection ===================== */
  add({
    id: "hod-ckd-acr-never-tested-acei-30pct-pillars", chapter: "ckd-adult", chapterTitle: "Chronic Kidney Disease — Adults",
    title: "Nobody tests the urine", teaser: "Your new dialysis unit is full of people whose CKD was found only at end stage. An audit of 200 diabetes and hypertension patients shows urine ACR tested in 12, ACE inhibitors stopped for a 15% creatinine rise, diclofenac prescribed for joint pain, metformin continued at eGFR 22, and erythropoietin used to push Hb to 13.", specialty: "Nephrology / Leadership", hue: 220, level: 3, diff: 5, band: 7,
    badge: "Always Test the Urine", diagnosis: "Late CKD detection and unsafe CKD care",
    patient: "A hospital's CKD detection and care pathway", setting: "Regional referral hospital",
    vitals: { "ACR tested": "12 of 200", "ACEi stopped for small rise": "common", Diclofenac: "prescribed", "Metformin at eGFR 22": "yes" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Undetected CKD progresses silently to dialysis and heart disease." },
    objectives: [
      { t: "Find CKD early", stages: [3] },
      { t: "The four pillars", stages: [4, 5] },
      { t: "Avoid harm and refer", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "noacr", t: "Not testing urine albumin." },
      { id: "stopace", t: "Stopping protective drugs for an expected creatinine rise." }
    ],
    intro: "<p><b>CKD found only at end stage</b>: no urine tests, ACE inhibitors stopped, diclofenac, metformin at low eGFR.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Testing in diabetes and hypertension", a: "<b>eGFR sometimes; urine ACR rarely; no repeat to confirm.</b>", k: "key", min: 1, why: "eGFR alone misses albuminuric CKD.", sec: "pearls" },
        { t: "Why were ACE inhibitors stopped?", a: "<b>Creatinine rose 10–20% after starting.</b>", k: "key", min: 1, why: "A rise up to 30% is expected and protective.", sec: "pearls" }
      ] },
      { type: "exam", q: "Check prescriptions.", hint: "Each step takes about 1 minute.", items: [
        { t: "High-risk drugs", a: "<b>Diclofenac and aceclofenac common; metformin at eGFR 22; ESA targeting Hb 13.</b>", k: "key", min: 1, why: "These cause AKI, lactic acidosis and cardiovascular events.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "eGFR at first nephrology contact", tier: 1, tat: 60, a: "<b>Median eGFR 9.</b>", k: "key", why: "Patients arrive far too late for slowing treatment.", sec: "glance" }
      ] },
      { type: "choose", tag: "Find", q: "How should CKD be found?", sec: "glance",
        teach: "CKD: abnormal structure or function for more than 3 months — eGFR under 60, or ACR ≥3 mg/mmol. Key tests: eGFR (CKD-EPI 2021) and first-morning urine ACR; repeat to confirm. At-risk: diabetes, hypertension, heart disease, NSAIDs or herbal remedies, family history.",
        options: [
          { t: "Yearly eGFR and urine ACR in everyone at risk, confirmed after 3 months", ok: true, why: "Both tests are cheap and find CKD when treatment helps most.", ref: "KDIGO 2024" },
          { t: "eGFR alone", ok: false, harm: 15, pit: "noacr", why: "eGFR alone misses albuminuric CKD." },
          { t: "Only when symptoms appear", ok: false, harm: 20, pit: "noacr", why: "CKD is silent until late." },
          { t: "Diagnose CKD from one abnormal eGFR during illness", ok: false, harm: 10, why: "That mislabels AKI; repeat after 3 months." }
        ] },
      { type: "choose", tag: "Pillars", multi: true, q: "The four pillars that slow CKD — select all.", sec: "glance",
        teach: "BP control (SBP under 120 if tolerated); ACE inhibitor or ARB at max dose if albuminuric; SGLT2 inhibitor if eGFR ≥20; statin if aged 50 or over.",
        options: [
          { t: "ACE inhibitor or ARB at maximum dose if albuminuric", ok: true, why: "RAS blockade slows albuminuric CKD.", ref: "KDIGO 2024" },
          { t: "SGLT2 inhibitor if eGFR is 20 or more", ok: true, why: "It slows CKD and protects the heart.", ref: "KDIGO 2024" },
          { t: "Statin if aged 50 or over, and BP control", ok: true, why: "People with CKD more often die of heart disease than need dialysis.", ref: "KDIGO 2024" },
          { t: "ACE inhibitor plus ARB together", ok: false, harm: 20, why: "Never combine: hyperkalaemia and AKI." }
        ] },
      { type: "choose", tag: "Creatinine", q: "Creatinine rises 15% after starting an ACE inhibitor. What do you teach?", sec: "pearls",
        teach: "A creatinine rise of up to 30% after starting an ACE inhibitor, ARB or SGLT2 inhibitor is expected — it means the drug is lowering glomerular pressure. Do not stop it. Accept up to 30% within 4 weeks.",
        options: [
          { t: "Expected and protective — continue; recheck, and only reassess if the rise exceeds 30%", ok: true, why: "Stopping loses long-term protection.", ref: "KDIGO; ckd-adult chapter" },
          { t: "Stop the ACE inhibitor at once", ok: false, harm: 20, pit: "stopace", why: "This is the error found in the audit." },
          { t: "Switch to diclofenac for BP", ok: false, harm: 20, why: "NSAIDs harm the kidneys and are not antihypertensives." },
          { t: "Add an ARB to compensate", ok: false, harm: 20, why: "Dual RAS blockade is harmful." }
        ] },
      { type: "choose", tag: "Harm", multi: true, q: "Drug safety in CKD — select all.", sec: "pearls",
        teach: "No diclofenac/aceclofenac for joint pain (AKI on CKD) — paracetamol, topical NSAIDs with care, physiotherapy. Metformin not below eGFR 30. ESA: aim no higher than 11.5 g/dL (TREAT, CHOIR); iron first.",
        options: [
          { t: "Avoid diclofenac and aceclofenac; use paracetamol and physiotherapy", ok: true, why: "NSAIDs cause acute kidney injury on top of CKD.", ref: "ckd-adult chapter" },
          { t: "Stop metformin below eGFR 30", ok: true, why: "Metformin below eGFR 30 risks lactic acidosis.", ref: "ckd-adult chapter" },
          { t: "Iron first; ESA to no higher than Hb 11.5 g/dL", ok: true, why: "Normalising Hb with ESA increased strokes.", ref: "TREAT; CHOIR" },
          { t: "Push Hb to 13 with erythropoietin", ok: false, harm: 20, why: "Increases stroke and cardiovascular events." }
        ] },
      { type: "choose", tag: "Refer", q: "When to refer to nephrology and plan access?", sec: "glance",
        teach: "Refer: eGFR under 30, ACR ≥30 mg/mmol, rapid decline (over 25% a year), haematuria with proteinuria, resistant hypertension, uncertain cause. Plan fistulas at eGFR 15–20; protect dominant-arm veins in G4–G5.",
        options: [
          { t: "eGFR under 30, ACR 30 mg/mmol or more, rapid decline or uncertain cause; plan fistula at eGFR 15–20 and protect arm veins", ok: true, why: "Early referral and access planning avoid crash dialysis.", ref: "KDIGO; ckd-adult chapter" },
          { t: "Refer only when dialysis is needed", ok: false, harm: 20, why: "That is why patients arrive at eGFR 9." },
          { t: "Cannulate the non-dominant arm freely in G4–G5", ok: false, harm: 15, why: "That destroys future fistula veins." },
          { t: "Never refer older patients", ok: false, harm: 15, why: "Age alone is not a reason to withhold specialist care." }
        ] }
    ],
    debrief: `<ul><li>Find CKD: <b>eGFR + urine ACR</b> yearly in at-risk people; confirm after 3 months.</li>
      <li>Four pillars: <b>BP, max-dose ACEi/ARB if albuminuric, SGLT2i if eGFR ≥20, statin ≥50</b>; never ACEi + ARB.</li>
      <li>Creatinine rise <b>up to 30% is expected</b> — don't stop.</li>
      <li>No NSAIDs; metformin stop <30; iron then ESA to ≤11.5; refer eGFR <30/ACR ≥30; fistula at 15–20.</li></ul>`
  });

  /* ===================== 4. COPD service ===================== */
  add({
    id: "hod-copd-service-spirometry-lama-first-88-92", chapter: "copd-adult", chapterTitle: "COPD — Adults",
    title: "COPD without spirometry", teaser: "Your COPD clinic has 300 patients. Only 40 had spirometry; many are women who never smoked but cook over wood fires. Most were started on fluticasone–salmeterol as their first inhaler, nobody checks technique, the ED gives 15 L/min oxygen to every breathless patient, and steroid courses last 2–3 weeks.", specialty: "Respiratory / Leadership", hue: 170, level: 3, diff: 5, band: 7,
    badge: "No Spirometry, No Label", diagnosis: "COPD service gaps (diagnosis, inhaler choice, technique, oxygen, steroids)",
    patient: "A COPD clinic of 300 patients", setting: "Regional referral hospital",
    vitals: { Spirometry: "40 of 300", "ICS–LABA first": "most", "Technique checked": "rarely", "ED oxygen": "15 L/min for all" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Mislabelled patients, wrong inhalers and uncontrolled oxygen cause harm every day." },
    objectives: [
      { t: "Diagnose properly", stages: [3] },
      { t: "Stable treatment", stages: [4, 5] },
      { t: "Exacerbations", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "label", t: "Labelling COPD without spirometry." },
      { id: "oxygen", t: "Uncontrolled oxygen or long steroid courses." }
    ],
    intro: "<p><b>A COPD clinic</b> without spirometry, ICS–LABA first, uncontrolled oxygen in the ED.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Who has COPD here?", a: "<b>Many non-smoking women from wood-fire kitchens; several with past TB; few spirometry results.</b>", k: "key", min: 1, why: "Biomass smoke causes COPD; TB, asthma and heart failure mimic it.", sec: "pearls" },
        { t: "ED oxygen practice", a: "<b>15 L/min to all; two drowsy CO₂-retaining patients this month.</b>", k: "key", min: 1, why: "High-flow oxygen causes CO₂ narcosis in retainers.", sec: "scenarios" }
      ] },
      { type: "exam", q: "Watch patients use inhalers.", hint: "Each step takes about 1 minute.", items: [
        { t: "Inhaler technique", a: "<b>8 of 10 cannot use their inhaler correctly.</b>", k: "key", min: 1, why: "Inhaler technique fails in most patients; watch them use it.", sec: "pearls" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Spirometry for a sample of 'COPD' patients", tier: 2, tat: 60, a: "<b>Post-bronchodilator FEV₁/FVC under 0.70 in 60%; asthma pattern in 20%; normal in 20%.</b>", k: "key", why: "Many labelled patients don't have COPD.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "How must COPD be diagnosed?", sec: "glance",
        teach: "Suspect: age over 40 with breathlessness, chronic cough or sputum, and tobacco or biomass smoke. Confirm: spirometry, post-bronchodilator FEV₁/FVC under 0.70. No spirometry, no COPD label — many have asthma, TB or heart failure. GeneXpert for TB.",
        options: [
          { t: "Spirometry with post-bronchodilator FEV₁/FVC under 0.70, and Xpert to exclude TB where suspected", ok: true, why: "Spirometry confirms COPD and avoids mislabelling asthma, TB or heart failure.", ref: "GOLD; copd-adult chapter" },
          { t: "Symptoms alone are enough", ok: false, harm: 15, pit: "label", why: "Many 'COPD' patients have other diseases." },
          { t: "Only smokers get COPD", ok: false, harm: 15, pit: "label", why: "Wood smoke causes COPD in women and non-smokers." },
          { t: "Chest X-ray alone confirms COPD", ok: false, harm: 10, pit: "label", why: "X-ray does not diagnose COPD." }
        ] },
      { type: "choose", tag: "First inhaler", q: "First inhaler for stable COPD?", sec: "glance",
        teach: "Stable: quit smoke + vaccines + rehabilitation. Tiotropium (group A); LABA + LAMA (B, E); add ICS (fluticasone–salmeterol) only if exacerbations and eosinophils ≥300. ICS–LABA as the first COPD inhaler is a mistake.",
        options: [
          { t: "A long-acting antimuscarinic (tiotropium), adding LABA for more symptoms; ICS only with exacerbations and eosinophils ≥300", ok: true, why: "LAMA first; ICS adds pneumonia risk without benefit when eosinophils are low.", ref: "GOLD 2025" },
          { t: "Fluticasone–salmeterol for everyone first", ok: false, harm: 15, why: "ICS–LABA as first COPD inhaler is a mistake." },
          { t: "Oral theophylline only", ok: false, harm: 10, why: "Inhaled long-acting bronchodilators are first line." },
          { t: "Salbutamol tablets", ok: false, harm: 10, why: "Inhaled therapy is preferred." }
        ] },
      { type: "choose", tag: "Beyond inhalers", multi: true, q: "Stable care standards — select all.", sec: "glance",
        teach: "Quit smoke (tobacco and biomass), vaccines, rehabilitation; watch inhaler technique; ask every breathless woman about her kitchen.",
        options: [
          { t: "Check inhaler technique at every visit", ok: true, why: "Most patients use inhalers wrongly.", ref: "copd-adult chapter (pearls)" },
          { t: "Smoking and kitchen-smoke reduction for every patient", ok: true, why: "Stopping the smoke changes the course of COPD.", ref: "copd-adult chapter" },
          { t: "Vaccines and pulmonary rehabilitation", ok: true, why: "They reduce exacerbations and improve function.", ref: "GOLD" },
          { t: "Stop cardioselective beta-blockers in all COPD", ok: false, harm: 10, why: "Cardioselective beta-blockers are safe and needed for heart disease." }
        ] },
      { type: "choose", tag: "Oxygen", q: "Oxygen policy in the ED for COPD exacerbations?", sec: "pearls",
        teach: "Target SpO₂ 88–92%, not 100%. Drowsy patient on 15 L/min with SpO₂ 99%: possible CO₂ narcosis — reduce to a controlled target, ABG, NIV if acidotic (pH under 7.35); don't stop oxygen abruptly.",
        options: [
          { t: "Controlled oxygen to SpO₂ 88–92%, ABG, and NIV if pH under 7.35", ok: true, why: "Uncontrolled oxygen causes CO₂ retention and narcosis.", ref: "GOLD; copd-adult chapter" },
          { t: "15 L/min to everyone", ok: false, harm: 20, pit: "oxygen", why: "This caused the drowsy CO₂ retainers." },
          { t: "Stop oxygen abruptly if drowsy", ok: false, harm: 20, pit: "oxygen", why: "Abrupt withdrawal causes dangerous hypoxia." },
          { t: "Target SpO₂ 100%", ok: false, harm: 15, pit: "oxygen", why: "88–92% is the target in COPD." }
        ] },
      { type: "choose", tag: "Steroids", q: "Exacerbation treatment?", sec: "glance",
        teach: "Exacerbation: salbutamol ± ipratropium, prednisolone 40 mg × 5 days, antibiotic if purulent sputum, O₂ to 88–92%. Long steroid courses: 5 days is enough.",
        options: [
          { t: "Bronchodilators, prednisolone 40 mg for 5 days, antibiotics if sputum is purulent, controlled oxygen", ok: true, why: "Five days of steroid is enough; longer adds harm.", ref: "GOLD; REDUCE trial" },
          { t: "Prednisolone for 3 weeks", ok: false, harm: 15, pit: "oxygen", why: "Longer courses add side effects without benefit." },
          { t: "Prednisolone 400 mg", ok: false, harm: 20, why: "That is tenfold the 40 mg prednisolone dose." },
          { t: "Antibiotics for every exacerbation regardless of sputum", ok: false, harm: 10, why: "Antibiotics if purulent sputum." }
        ] }
    ],
    debrief: `<ul><li><b>No spirometry, no COPD label</b> (FEV₁/FVC <0.70 post-bronchodilator); exclude TB, asthma, heart failure. Ask about kitchen smoke.</li>
      <li>Stable: <b>LAMA (tiotropium) first</b>, add LABA; ICS only with exacerbations and eosinophils ≥300. Check technique every visit.</li>
      <li>Exacerbation: <b>O₂ 88–92%</b>, ABG, NIV if pH <7.35; prednisolone 40 mg × <b>5 days</b>; antibiotic if purulent.</li>
      <li>Quit smoke, vaccines, rehabilitation.</li></ul>`
  });

  /* ===================== 5. Cervical screening ===================== */
  add({
    id: "hod-cervical-screening-hpv-selfsample-lost-positives", chapter: "cervical-cancer-adult", chapterTitle: "Cervical Cancer & Screening — Women",
    title: "Screen-positive and never seen again", teaser: "Your dzongkhag's HPV-DNA screening found 140 women positive last year, but only 60 were treated; the rest never came back for a second visit. Many women refuse a speculum examination. A 44-year-old with postcoital bleeding was given antibiotics twice without being examined and now has invasive cancer.", specialty: "Gynaecology / Public health / Leadership", hue: 330, level: 3, diff: 5, band: 7,
    badge: "Screen and Treat the Same Day", diagnosis: "Cervical screening programme losing screen-positive women",
    patient: "A dzongkhag cervical screening programme", setting: "District hospital and BHUs",
    vitals: { "HPV-positive": "140", Treated: "60", "Speculum refusals": "common", "Missed cancer": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Screen-positive women who are not treated can progress to cancer." },
    objectives: [
      { t: "Who and how to screen", stages: [3, 4] },
      { t: "Don't lose positives", stages: [5] },
      { t: "Symptoms and prevention", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "lost", t: "Losing screen-positive women to follow-up." },
      { id: "nolook", t: "Treating abnormal bleeding without examining." }
    ],
    intro: "<p><b>A screening programme</b> that loses most HPV-positive women and misses a cancer.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Why were positives lost?", a: "<b>Results took 6 weeks; women had to return for VIA and a separate visit for treatment; many lived far away.</b>", k: "key", min: 1, why: "Each extra visit loses women.", sec: "pearls" },
        { t: "The woman with postcoital bleeding", a: "<b>Two courses of antibiotics, no speculum examination, cancer found 8 months later.</b>", k: "key", min: 1, why: "Postcoital bleeding needs a speculum examination.", sec: "pearls" }
      ] },
      { type: "exam", q: "Visit a screening clinic.", hint: "Each step takes about 1 minute.", items: [
        { t: "Facilities and options", a: "<b>No self-sampling kits; thermal ablation device unused in a cupboard; no female examiner on some days.</b>", k: "key", min: 1, why: "Self-sampling and same-visit treatment raise coverage and completion.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Coverage by age", tier: 1, tat: 60, a: "<b>35% of eligible women screened in 5 years.</b>", k: "key", why: "WHO 90-70-90 targets 70% screened.", sec: "glance" }
      ] },
      { type: "choose", tag: "Who", q: "Who should be screened, and how often?", sec: "glance",
        teach: "HPV-DNA from 30 (25 with HIV), every 5–10 years. WHO 90-70-90: 90% vaccinated, 70% screened, 90% treated.",
        options: [
          { t: "HPV-DNA from age 30 (25 with HIV), every 5–10 years", ok: true, why: "This is the national approach toward elimination.", ref: "Bhutan cervical screening guideline; WHO" },
          { t: "Pap smears every year from 18", ok: false, harm: 10, why: "HPV-DNA from 30 is the national approach." },
          { t: "Only women with symptoms", ok: false, harm: 15, why: "Screening finds pre-cancer before symptoms." },
          { t: "Once in a lifetime at 60", ok: false, harm: 15, why: "Too late and too infrequent." }
        ] },
      { type: "choose", tag: "Refusal", q: "Many women decline speculum examination. What do you offer?", sec: "scenarios",
        teach: "Woman declines speculum exam: offer HPV self-sampling.",
        options: [
          { t: "HPV self-sampling", ok: true, why: "Self-sampling removes a major barrier and raises coverage.", ref: "Bhutan cervical screening guideline" },
          { t: "Skip screening for them", ok: false, harm: 15, why: "Women who refuse a speculum remain at risk." },
          { t: "Insist on speculum examination or nothing", ok: false, harm: 10, why: "Self-sampling is an accepted alternative." },
          { t: "Screen their daughters instead", ok: false, harm: 10, why: "Each woman needs her own screening." }
        ] },
      { type: "choose", tag: "Same visit", q: "How do you stop losing HPV-positive women?", sec: "pearls",
        teach: "Losing screen-positive women lets cancer develop — screen-and-treat at the same visit. Treat pre-cancer with thermal ablation or LEEP; VIA/colposcopy triage.",
        options: [
          { t: "Screen-and-treat: rapid result, triage and thermal ablation at the same visit where possible", ok: true, why: "Fewer visits mean fewer women lost.", ref: "WHO; Bhutan cervical screening guideline" },
          { t: "Send letters and wait", ok: false, harm: 15, pit: "lost", why: "This is how 80 women were lost." },
          { t: "Repeat HPV test in 5 years", ok: false, harm: 20, pit: "lost", why: "Positives need triage and treatment, not waiting." },
          { t: "Refer every positive to Thimphu for colposcopy", ok: false, harm: 10, pit: "lost", why: "Distant referral loses women; treat locally where possible." }
        ] },
      { type: "choose", tag: "Symptoms", q: "Rule for postcoital, intermenstrual or postmenopausal bleeding?", sec: "glance",
        teach: "Post-coital, intermenstrual or postmenopausal bleeding → speculum examination and referral. Treating post-coital bleeding without a speculum misses cancer.",
        options: [
          { t: "Always do a speculum examination and refer if the cervix looks abnormal", ok: true, why: "Looking is how cancer is found.", ref: "cervical-cancer-adult chapter" },
          { t: "Treat with antibiotics first", ok: false, harm: 20, pit: "nolook", why: "This delayed the cancer diagnosis by 8 months." },
          { t: "Reassure — it's hormonal", ok: false, harm: 20, pit: "nolook", why: "Abnormal bleeding needs examination." },
          { t: "Wait for the next screening round", ok: false, harm: 20, pit: "nolook", why: "Symptoms need assessment now, not screening." }
        ] },
      { type: "choose", tag: "Prevent", multi: true, q: "Programme actions — select all.", sec: "glance",
        teach: "HPV vaccine for girls and boys 9–14 years. HPV-DNA including self-sampling with VIA/colposcopy triage and thermal ablation or LEEP. Radiotherapy at JDWNRH or abroad.",
        options: [
          { t: "HPV vaccination for girls and boys aged 9–14", ok: true, why: "Vaccination prevents most cervical cancer.", ref: "Bhutan EPI; WHO" },
          { t: "Self-sampling kits at every BHU and the thermal ablation device in use", ok: true, why: "These raise coverage and same-day treatment.", ref: "Bhutan cervical screening guideline" },
          { t: "A tracking register for every positive result", ok: true, why: "Tracking prevents loss to follow-up.", ref: "cervical-cancer-adult chapter" },
          { t: "Vaccinate only girls over 25", ok: false, harm: 10, why: "The target is 9–14, before exposure." }
        ] }
    ],
    debrief: `<ul><li>HPV-DNA from <b>30 (25 with HIV)</b>, every 5–10 years; offer <b>self-sampling</b> if speculum declined.</li>
      <li><b>Screen-and-treat at the same visit</b> (thermal ablation/LEEP); track every positive.</li>
      <li>Postcoital, intermenstrual or postmenopausal bleeding → <b>always a speculum examination</b>.</li>
      <li>HPV vaccine for girls and boys 9–14; WHO 90-70-90.</li></ul>`
  });
})();
