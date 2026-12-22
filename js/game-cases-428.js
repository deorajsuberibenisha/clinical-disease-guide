/* Clinical Quest cases, set 428 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — renal, urology and
   endocrine emergencies (batch 4, set 8). Chronic retention missed until kidney failure, haematuria treated with
   repeated antibiotics, dialysis patients starting on emergency catheters, sulfonylurea hypos discharged, and adrenal
   crises waiting for cortisol results. Every finding, threshold and dose is taken from the named chapter
   (js/pages/<chapter>.js); the STG's 25% dextrose, absent glucagon, oral hydrocortisone and fludrocortisone are
   flagged. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. BPH ===================== */
  add({
    id: "hod-bph-pvr-creatinine-tamsulosin-catheter-twoc-no-force", chapter: "bph-adult", chapterTitle: "Benign Prostatic Hyperplasia & Urinary Retention — Men",
    title: "Dribbling into kidney failure", teaser: "A 72-year-old with 'overflow dribbling' was treated for years in your OPD without a residual volume or creatinine; he presented with creatinine 600 and a 1.5 L bladder. Your audit also finds a junior forcing a catheter and creating a false passage, retention patients sent home without tamsulosin or a trial without catheter, and a hard nodular prostate not referred.", specialty: "Urology / Leadership", hue: 210, level: 3, diff: 5, band: 7,
    badge: "Measure the Residual", diagnosis: "Prostate and retention care failures",
    patient: "A surgical OPD and emergency", setting: "Regional referral hospital",
    vitals: { "Residual measured": "rarely", "Missed chronic retention": "1", "False passage": "1", "TWOC planned": "rarely" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Missed chronic retention destroys kidneys." },
    objectives: [
      { t: "Assess", stages: [3, 4] },
      { t: "Treat", stages: [5] },
      { t: "Retention", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "assess", t: "Missing residual, creatinine or cancer." },
      { id: "ret", t: "Forcing catheters or no retention plan." }
    ],
    intro: "<p><b>Years of dribbling</b> ending in creatinine 600.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The kidney failure", a: "<b>Overflow dribbling; no residual or creatinine; 1.5 L bladder.</b>", k: "key", min: 1, why: "Measure residual and creatinine — chronic retention causes kidney failure.", sec: "pearls" },
        { t: "False passage", a: "<b>Catheter forced against resistance.</b>", k: "key", min: 1, why: "Don't force — suprapubic by trained staff; refer.", sec: "scenarios" }
      ] },
      { type: "exam", q: "Clinic check.", hint: "Each step takes about 1 minute.", items: [
        { t: "DRE", a: "<b>Hard nodular prostate noted, not referred.</b>", k: "key", min: 1, why: "Refer hard nodular prostate.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Drugs", tier: 1, tat: 60, a: "<b>Tamsulosin and finasteride on NEML (NRH/RRH/DH).</b>", k: "key", why: "Treatment is available.", sec: "glance" }
      ] },
      { type: "choose", tag: "Assess", multi: true, q: "Assessment — select all.", sec: "glance",
        teach: "IPSS score, DRE, urine dipstick, creatinine, post-void residual (ultrasound).",
        options: [
          { t: "IPSS score and digital rectal examination", ok: true, why: "Severity and prostate assessment.", ref: "EAU/AUA" },
          { t: "Creatinine and urine dipstick", ok: true, why: "Kidney damage and infection.", ref: "bph-adult chapter" },
          { t: "Post-void residual by ultrasound", ok: true, why: "Detects chronic retention.", ref: "bph-adult chapter" },
          { t: "Treat symptoms without any tests for years", ok: false, harm: 20, pit: "assess", why: "Misses chronic retention." }
        ] },
      { type: "choose", tag: "Refer", q: "Who to refer?", sec: "glance",
        teach: "Refer: residual over 250 mL (STG), retention, haematuria, raised creatinine, hard nodular prostate.",
        options: [
          { t: "Residual over 250 mL, retention, haematuria, raised creatinine or a hard nodular prostate", ok: true, why: "Complications and possible cancer.", ref: "STG §6.8" },
          { t: "Residual over 2,500 mL", ok: false, harm: 20, pit: "assess", why: "That is tenfold the 250 mL threshold." },
          { t: "Never refer a nodular prostate", ok: false, harm: 20, pit: "assess", why: "A hard nodule may be cancer." },
          { t: "Only after kidney failure", ok: false, harm: 20, pit: "assess", why: "Waiting for kidney failure is too late." }
        ] },
      { type: "choose", tag: "Treat", q: "Bothersome symptoms, residual 80 mL, normal creatinine.", sec: "glance",
        teach: "Lifestyle (avoid fluids before bed); tamsulosin 0.4 mg daily (postural dizziness); add finasteride 5 mg for large prostates (halves PSA). Primary care may start tamsulosin after basic checks (STG says continue if surgeon prescribed — local adaptation).",
        options: [
          { t: "Lifestyle advice and tamsulosin 0.4 mg daily, adding finasteride 5 mg if the prostate is large", ok: true, why: "Relieves symptoms and shrinks large prostates.", ref: "EAU/AUA" },
          { t: "Tamsulosin 4 mg daily", ok: false, harm: 25, pit: "ret", why: "That is tenfold the 0.4 mg dose." },
          { t: "Drink more fluid at bedtime", ok: false, harm: 5, pit: "ret", why: "Bedtime fluid worsens nocturia." },
          { t: "Ignore that finasteride halves PSA", ok: false, harm: 10, pit: "assess", why: "PSA must be doubled to interpret." }
        ] },
      { type: "choose", tag: "Retention", q: "Acute retention.", sec: "glance",
        teach: "Catheterise, then tamsulosin and trial without catheter; refer (STG).",
        options: [
          { t: "Catheterise, start tamsulosin and plan a trial without catheter with referral", ok: true, why: "Many void again after TWOC.", ref: "STG §6.8" },
          { t: "Send home with catheter and no plan", ok: false, harm: 10, pit: "ret", why: "No route back to voiding." },
          { t: "Diuretic to push urine through", ok: false, harm: 15, pit: "ret", why: "Diuretics worsen acute retention." },
          { t: "Wait for spontaneous voiding", ok: false, harm: 20, pit: "ret", why: "Waiting is painful and damaging." }
        ] },
      { type: "choose", tag: "Can't pass", q: "Cannot pass a catheter.", sec: "scenarios",
        teach: "Do not force; suprapubic puncture by trained staff; refer.",
        options: [
          { t: "Don't force — suprapubic puncture by trained staff and refer", ok: true, why: "Forcing creates false passages.", ref: "bph-adult chapter" },
          { t: "Force a larger catheter", ok: false, harm: 20, pit: "ret", why: "Forcing creates a false passage." },
          { t: "Keep trying repeatedly", ok: false, harm: 15, pit: "ret", why: "Repeated attempts cause urethral trauma." },
          { t: "Send home to return tomorrow", ok: false, harm: 20, pit: "ret", why: "Retention needs relief now." }
        ] }
    ],
    debrief: `<ul><li>IPSS, DRE, dipstick, <b>creatinine and post-void residual</b>.</li>
      <li>Refer: residual &gt;250 mL, retention, haematuria, raised creatinine, hard nodular prostate.</li>
      <li><b>Tamsulosin 0.4 mg</b> ± finasteride 5 mg (halves PSA).</li>
      <li>Retention: catheter, tamsulosin, TWOC; <b>never force</b> — suprapubic.</li></ul>`
  });

  /* ===================== 2. Haematuria ===================== */
  add({
    id: "hod-haematuria-visible-45-cystoscopy-ct-warfarin-still", chapter: "haematuria-adult", chapterTitle: "Haematuria in adults (blood in urine)",
    title: "Antibiotics for blood in the urine", teaser: "A 62-year-old smoker with painless red urine got three courses of antibiotics in your OPD without a culture; he had bladder cancer. A man on warfarin with haematuria was told it was 'the warfarin'; dipstick-only positives sent young women for CT; and a patient with haematuria, protein and high BP was never referred to nephrology.", specialty: "Urology / Nephrology / Leadership", hue: 0, level: 3, diff: 5, band: 7,
    badge: "Haematuria Means Cystoscopy", diagnosis: "Haematuria care failures",
    patient: "A medical and surgical OPD", setting: "Regional referral hospital",
    vitals: { "Antibiotics without culture": "routine", "Missed bladder cancer": "1", "Warfarin blamed": "1", "Dipstick-only CTs": "several" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Delayed cystoscopy lets cancers progress." },
    objectives: [
      { t: "Confirm and stratify", stages: [3, 4] },
      { t: "Investigate", stages: [5, 6] },
      { t: "Glomerular causes", stages: [7] }
    ],
    pitfalls: [
      { id: "miss", t: "Blaming infection or warfarin." },
      { id: "test", t: "Dipstick-only or wrong investigation." }
    ],
    intro: "<p><b>Three courses of antibiotics</b> for a bladder cancer.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The cancer", a: "<b>62, smoker, painless red urine; antibiotics ×3, no culture.</b>", k: "key", min: 1, why: "Visible haematuria at 45+: cystoscopy and CT urography.", sec: "scenarios" },
        { t: "The warfarin", a: "<b>Haematuria blamed on warfarin.</b>", k: "key", min: 1, why: "Still evaluate — warfarin unmasks lesions.", sec: "pearls" }
      ] },
      { type: "exam", q: "Testing check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Dipstick", a: "<b>Dipstick positives sent straight to CT.</b>", k: "key", min: 1, why: "Confirm by microscopy (≥3 RBC/HPF).", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Access", tier: 1, tat: 60, a: "<b>Cystoscopy and CT urography at JDWNRH and RRHs; ultrasound widely available.</b>", k: "key", why: "Plan referral routes.", sec: "glance" }
      ] },
      { type: "choose", tag: "Confirm", q: "Dipstick 1+ blood in a 28-year-old woman.", sec: "glance",
        teach: "Microhaematuria = ≥3 RBC/HPF on microscopy. Low risk (young, non-smoker, 5 RBC/HPF): repeat within 6 months. UTI: repeat after treatment.",
        options: [
          { t: "Confirm with microscopy (3 or more RBC per high-power field); if low risk, repeat within 6 months", ok: true, why: "Dipstick gives false positives.", ref: "AUA 2025" },
          { t: "CT urography now", ok: false, harm: 10, pit: "test", why: "Unconfirmed and low risk." },
          { t: "Cystoscopy for all dipstick positives", ok: false, harm: 10, pit: "test", why: "Confirm and risk-stratify first." },
          { t: "Threshold of 30 RBC/HPF", ok: false, harm: 15, pit: "test", why: "That is tenfold the 3 RBC/HPF threshold." }
        ] },
      { type: "choose", tag: "Risk", q: "Risk tiers.", sec: "glance",
        teach: "High (e.g. ≥60, smoker) → cystoscopy + CT urography; intermediate → cystoscopy + ultrasound; low → repeat urinalysis. Visible haematuria ≥45 → suspected cancer referral. Tobacco including chewed and doma are relevant.",
        options: [
          { t: "High risk gets cystoscopy and CT urography, intermediate cystoscopy and ultrasound, low risk repeat urinalysis; visible haematuria at 45+ is urgent", ok: true, why: "Matches investigation to cancer risk.", ref: "AUA 2025; NICE NG12" },
          { t: "Same investigation for everyone", ok: false, harm: 10, pit: "test", why: "Over- and under-investigates." },
          { t: "Ignore chewed tobacco", ok: false, harm: 10, pit: "miss", why: "Tobacco raises bladder cancer risk." },
          { t: "Visible haematuria needs urgent referral only after 75", ok: false, harm: 15, pit: "miss", why: "The urgent threshold is age 45." }
        ] },
      { type: "choose", tag: "Visible", q: "62-year-old smoker, painless red urine once.", sec: "scenarios",
        teach: "Cystoscopy + CT urography; urgent referral. Repeated antibiotics without culture miss cancer.",
        options: [
          { t: "Urgent referral for cystoscopy and CT urography", ok: true, why: "High-risk visible haematuria.", ref: "NICE NG12" },
          { t: "Another antibiotic course", ok: false, harm: 20, pit: "miss", why: "This approach misses bladder cancer." },
          { t: "Watch and wait — it was once", ok: false, harm: 20, pit: "miss", why: "A single episode still needs work-up." },
          { t: "Ultrasound alone", ok: false, harm: 15, pit: "test", why: "Ultrasound alone misses bladder tumours." }
        ] },
      { type: "choose", tag: "Standards", multi: true, q: "Department standards — select all.", sec: "pearls",
        teach: "Culture before antibiotics and repeat urinalysis after UTI; evaluate haematuria on warfarin; microscopy not dipstick only.",
        options: [
          { t: "Culture before antibiotics and repeat urinalysis after treatment", ok: true, why: "Unresolved haematuria needs work-up.", ref: "haematuria-adult chapter" },
          { t: "Evaluate haematuria even on warfarin", ok: true, why: "Warfarin unmasks underlying lesions.", ref: "haematuria-adult chapter" },
          { t: "Confirm by microscopy", ok: true, why: "Dipstick gives false positives.", ref: "haematuria-adult chapter" },
          { t: "Blame warfarin and stop investigating", ok: false, harm: 20, pit: "miss", why: "This approach misses bladder cancer." }
        ] },
      { type: "choose", tag: "Renal", q: "Haematuria with proteinuria and high BP.", sec: "scenarios",
        teach: "Glomerular — nephrology. Look for protein and casts.",
        options: [
          { t: "Glomerular cause likely — refer to nephrology", ok: true, why: "Protein, casts and hypertension suggest glomerular disease.", ref: "haematuria-adult chapter" },
          { t: "Cystoscopy only", ok: false, harm: 10, pit: "test", why: "Misses glomerular disease." },
          { t: "Antibiotics", ok: false, harm: 10, pit: "miss", why: "Glomerular disease is not an infection." },
          { t: "Reassure", ok: false, harm: 15, pit: "miss", why: "Kidney disease progresses." }
        ] }
    ],
    debrief: `<ul><li>Confirm by <b>microscopy ≥3 RBC/HPF</b>; risk-stratify (AUA).</li>
      <li><b>Visible haematuria ≥45 → urgent cystoscopy + CT urography</b>.</li>
      <li>Culture before antibiotics; don't blame warfarin; ask about chewed tobacco.</li>
      <li>Protein, casts, high BP → nephrology.</li></ul>`
  });

  /* ===================== 3. Dialysis ===================== */
  add({
    id: "hod-dialysis-early-referral-fistula-protect-arm-urgent-k", chapter: "dialysis-adult", chapterTitle: "Dialysis — Indications, Access and Complications",
    title: "Everyone starts on a catheter", teaser: "Most patients in your dialysis unit start haemodialysis through an emergency neck catheter after presenting late with uraemia. A new fistula clotted after a nurse took blood from that arm; a PD patient's cloudy bag was ignored for 2 days; a patient who missed sessions arrived with K 7.2; and line infections are treated with oral antibiotics.", specialty: "Nephrology / Leadership", hue: 220, level: 3, diff: 5, band: 7,
    badge: "Fistula Before Failure", diagnosis: "Dialysis service failures",
    patient: "A haemodialysis and PD unit", setting: "JDWNRH",
    vitals: { "Catheter starts": "most", "Fistula clotted": "1", "PD peritonitis delayed": "1", "Line sepsis on oral antibiotics": "yes" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Late referral and access failures worsen survival." },
    objectives: [
      { t: "When to dialyse", stages: [3, 4] },
      { t: "Access", stages: [5] },
      { t: "Complications", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "plan", t: "Late referral or wrong indications." },
      { id: "comp", t: "Mismanaging access, infection or hyperkalaemia." }
    ],
    intro: "<p><b>Emergency catheter starts</b> and a clotted fistula.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Late starts", a: "<b>CKD never referred until uraemic.</b>", k: "key", min: 1, why: "Late referral means emergency catheter start, worse survival.", sec: "pearls" },
        { t: "The fistula", a: "<b>Blood taken from the fistula arm; thrombosed.</b>", k: "key", min: 1, why: "Protect the fistula arm.", sec: "pearls" }
      ] },
      { type: "exam", q: "Unit check.", hint: "Each step takes about 1 minute.", items: [
        { t: "PD", a: "<b>Cloudy bag ignored for 2 days.</b>", k: "key", min: 1, why: "Culture and treat the same day.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Resources", tier: 1, tat: 60, a: "<b>HD at NRH and few RRHs; EPO, iron sucrose, binders, calcitriol on NEML; transplant abroad.</b>", k: "key", why: "Plan access and referral early.", sec: "glance" }
      ] },
      { type: "choose", tag: "Urgent", multi: true, q: "Urgent dialysis indications — select all.", sec: "glance",
        teach: "Refractory fluid overload, hyperkalaemia, metabolic acidosis, uraemic pericarditis or encephalopathy, some poisonings. Planned CKD: GFR about 5–10.",
        options: [
          { t: "Refractory hyperkalaemia or fluid overload", ok: true, why: "Life-threatening and uncontrolled.", ref: "dialysis-adult chapter" },
          { t: "Uraemic pericarditis or encephalopathy", ok: true, why: "These are uraemic emergencies.", ref: "dialysis-adult chapter" },
          { t: "Refractory metabolic acidosis or some poisonings", ok: true, why: "Dialysis corrects these problems.", ref: "dialysis-adult chapter" },
          { t: "Creatinine rising alone without symptoms at GFR 25", ok: false, harm: 10, pit: "plan", why: "Creatinine alone is not an indication." }
        ] },
      { type: "choose", tag: "Referral", q: "CKD planning.", sec: "glance",
        teach: "Refer early in CKD; fistula ≥6 months before need; start at GFR 5–10 or uncontrolled complications. HD vs PD similar 5-year survival — choose by availability and home support.",
        options: [
          { t: "Refer CKD early and create a fistula at least 6 months before dialysis is needed; choose HD or PD by support and availability", ok: true, why: "Avoids emergency catheter starts.", ref: "dialysis-adult chapter" },
          { t: "Refer only when uraemic", ok: false, harm: 20, pit: "plan", why: "Emergency catheter, worse survival." },
          { t: "Start dialysis at GFR 50", ok: false, harm: 10, pit: "plan", why: "Far too early; tenfold the 5." },
          { t: "Fistula 6 days before need", ok: false, harm: 15, pit: "plan", why: "Fistulas take months to mature." }
        ] },
      { type: "choose", tag: "Access", q: "Fistula arm care.", sec: "pearls",
        teach: "Protect the fistula arm — no bloods or BP cuffs. Lost thrill: thrombosis — urgent vascular/nephrology review.",
        options: [
          { t: "No bloods, cannulas or BP cuffs on the fistula arm; urgent review if the thrill is lost", ok: true, why: "Prevents and catches thrombosis.", ref: "dialysis-adult chapter" },
          { t: "Use the fistula arm for routine bloods", ok: false, harm: 20, pit: "comp", why: "Needling the arm causes access thrombosis." },
          { t: "Lost thrill can wait for the next session", ok: false, harm: 15, pit: "comp", why: "Delay lets the clot become permanent." },
          { t: "BP cuff on the fistula arm", ok: false, harm: 15, pit: "comp", why: "Compression clots the fistula." }
        ] },
      { type: "choose", tag: "Infection", q: "Fever and rigors on dialysis; cloudy PD bag.", sec: "scenarios",
        teach: "HD fever and rigors: blood cultures (line and peripheral), IV antibiotics, consider line removal. Cloudy PD bag: culture and treat same day.",
        options: [
          { t: "Line and peripheral blood cultures, IV antibiotics and consider line removal; culture and treat the cloudy PD bag the same day", ok: true, why: "Line sepsis and peritonitis progress fast.", ref: "dialysis-adult chapter" },
          { t: "Oral antibiotics for line sepsis", ok: false, harm: 20, pit: "comp", why: "Inadequate for bacteraemia." },
          { t: "Ignore a cloudy bag for 2 days", ok: false, harm: 20, pit: "comp", why: "Untreated, peritonitis progresses." },
          { t: "Paracetamol only", ok: false, harm: 20, pit: "comp", why: "Paracetamol alone misses sepsis." }
        ] },
      { type: "choose", tag: "Potassium", q: "Missed sessions, K 7.2, ECG changes.", sec: "scenarios",
        teach: "Calcium gluconate, insulin–glucose, urgent dialysis.",
        options: [
          { t: "Calcium gluconate, insulin with glucose, and urgent dialysis", ok: true, why: "Stabilises the heart and removes potassium.", ref: "dialysis-adult chapter" },
          { t: "Recheck in 6 hours", ok: false, harm: 25, pit: "comp", why: "K 7.2 with ECG changes risks arrest." },
          { t: "Insulin alone without glucose", ok: false, harm: 20, pit: "comp", why: "Insulin without glucose causes hypoglycaemia." },
          { t: "Wait for the next scheduled session", ok: false, harm: 25, pit: "comp", why: "This needs dialysis now, not later." }
        ] }
    ],
    debrief: `<ul><li>Urgent: refractory K, overload, acidosis, uraemic pericarditis/encephalopathy, poisonings.</li>
      <li><b>Refer CKD early; fistula ≥6 months before need</b>.</li>
      <li>Protect the fistula arm; lost thrill → urgent review.</li>
      <li>HD fever → cultures, IV antibiotics, line removal; cloudy PD bag → same day; K 7.2 + ECG → calcium, insulin–glucose, dialysis.</li></ul>`
  });

  /* ===================== 4. Hypoglycaemia ===================== */
  add({
    id: "hod-hypo-15g-recheck-10pct-dextrose-sulfonylurea-admit", chapter: "hypo-adult", chapterTitle: "Hypoglycaemia — Adults",
    title: "Recovered, discharged, found unconscious", teaser: "An elderly man on glibenclamide was treated for hypoglycaemia in your ED, woke up, and was sent home; he was found unconscious the next morning. A 'stroke' patient was thrombolysed — his glucose was 1.8. Your ED uses 25% dextrose that inflames veins, and recurrent hypos at home are never reviewed.", specialty: "Endocrinology / Emergency / Leadership", hue: 45, level: 3, diff: 5, band: 7,
    badge: "Fifteen Grams, Fifteen Minutes", diagnosis: "Hypoglycaemia care failures",
    patient: "An emergency department", setting: "Regional referral hospital",
    vitals: { "Sulfonylurea hypo discharged": "1", "Glucose not checked in 'stroke'": "1", "25% dextrose": "routine", "Recurrent hypo reviews": "none" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Sulfonylurea hypos recur hours later." },
    objectives: [
      { t: "Recognise", stages: [3] },
      { t: "Treat", stages: [4, 5] },
      { t: "After the hypo", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "treat", t: "Wrong treatment or missed glucose check." },
      { id: "after", t: "Early discharge or no cause found." }
    ],
    intro: "<p><b>A sulfonylurea hypo discharged</b> and found unconscious the next day.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The recurrence", a: "<b>Glibenclamide; woke after dextrose; sent home.</b>", k: "key", min: 1, why: "Sulfonylurea hypos recur — admit.", sec: "pearls" },
        { t: "The 'stroke'", a: "<b>Hemiparesis; glucose 1.8 not checked.</b>", k: "key", min: 1, why: "Glucose first in every 'stroke'.", sec: "pearls" }
      ] },
      { type: "exam", q: "ED check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Dextrose", a: "<b>25% dextrose used; phlebitis.</b>", k: "key", min: 1, why: "10–20% preferred internationally.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "NEML", tier: 1, tat: 60, a: "<b>Glucagon not on NEML.</b>", k: "key", why: "Plan sugar by NG if no IV.", sec: "glance" }
      ] },
      { type: "choose", tag: "Define", q: "Thresholds and causes.", sec: "glance",
        teach: "Under 4 mmol/L in diabetes = hypoglycaemia; under 3 clinically important. Without diabetes: alcohol, sepsis, liver failure, malaria, drugs. Check glucose before treating 'stroke'.",
        options: [
          { t: "Under 4 mmol/L is hypoglycaemia (under 3 clinically important); in non-diabetics think alcohol, sepsis, liver failure, malaria and drugs", ok: true, why: "Finds the cause and severity.", ref: "hypo-adult chapter" },
          { t: "Only under 1 mmol/L matters", ok: false, harm: 15, pit: "treat", why: "Harm starts well above 1 mmol/L." },
          { t: "Skip glucose in suspected stroke", ok: false, harm: 25, pit: "treat", why: "Skipping glucose misses a reversible cause." },
          { t: "Under 40 mmol/L is hypoglycaemia", ok: false, harm: 10, pit: "treat", why: "Tenfold the 4 mmol/L threshold." }
        ] },
      { type: "choose", tag: "Conscious", q: "Conscious, glucose 3.1.", sec: "glance",
        teach: "15–20 g fast sugar; recheck in 15 min; then starch.",
        options: [
          { t: "15–20 g of fast sugar, recheck in 15 minutes, then a starchy snack", ok: true, why: "Raises glucose and prevents a rebound fall.", ref: "hypo-adult chapter" },
          { t: "150–200 g of sugar", ok: false, harm: 10, pit: "treat", why: "Tenfold the dose; rebound hyperglycaemia." },
          { t: "Starch alone first", ok: false, harm: 10, pit: "treat", why: "Starch alone acts too slowly." },
          { t: "No recheck", ok: false, harm: 10, pit: "treat", why: "Without a recheck glucose may stay low." }
        ] },
      { type: "choose", tag: "Unconscious", q: "Unconscious, glucose 1.8.", sec: "glance",
        teach: "10% dextrose 150–200 mL IV (or 20% 75–100 mL); STG 25% — flag. No IV: glucagon 1 mg IM if available (not on NEML — flag), or sugar by NG. Thiamine 100 mg IV in alcohol or malnutrition.",
        options: [
          { t: "10% dextrose 150–200 mL IV (or 20% 75–100 mL), thiamine if alcohol or malnutrition (flag the STG's 25%)", ok: true, why: "Less vein damage and rebound.", ref: "hypo-adult chapter" },
          { t: "10% dextrose 1,500–2,000 mL fast", ok: false, harm: 20, pit: "treat", why: "That is tenfold the volume." },
          { t: "Oral sugar while unconscious", ok: false, harm: 25, pit: "treat", why: "Oral sugar when unconscious risks aspiration." },
          { t: "Glucagon 10 mg IM", ok: false, harm: 20, pit: "treat", why: "That is tenfold the 1 mg dose." }
        ] },
      { type: "choose", tag: "Sulfonylurea", q: "Glibenclamide hypo, now awake.", sec: "pearls",
        teach: "Sulfonylurea hypos recur — admit, infusion; recurrence risk 24–72 h. Refuses: explain and document capacity. Refractory: octreotide 50 µg SC 12-hourly.",
        options: [
          { t: "Admit with a dextrose infusion and monitoring for 24–72 hours, using octreotide 50 µg if refractory", ok: true, why: "Sulfonylurea hypos recur for days.", ref: "hypo-adult chapter" },
          { t: "Discharge once awake", ok: false, harm: 25, pit: "after", why: "Hypos recur hours later at home." },
          { t: "Octreotide 500 µg", ok: false, harm: 20, pit: "after", why: "That is tenfold the 50 µg dose." },
          { t: "Restart glibenclamide tonight", ok: false, harm: 20, pit: "after", why: "Restarting it causes further hypos." }
        ] },
      { type: "choose", tag: "Review", multi: true, q: "Recurrent hypos at home — review — select all.", sec: "scenarios",
        teach: "Review doses, meals, alcohol, kidney function, injection sites.",
        options: [
          { t: "Doses and meal timing", ok: true, why: "Dose–meal mismatch causes hypos.", ref: "hypo-adult chapter" },
          { t: "Alcohol and kidney function", ok: true, why: "Both prolong hypoglycaemia.", ref: "hypo-adult chapter" },
          { t: "Insulin injection sites", ok: true, why: "Lipohypertrophy causes erratic absorption.", ref: "hypo-adult chapter" },
          { t: "Increase the sulfonylurea", ok: false, harm: 20, pit: "after", why: "More sulfonylurea worsens hypoglycaemia." }
        ] }
    ],
    debrief: `<ul><li>&lt;4 mmol/L (&lt;3 important); glucose first in every 'stroke'.</li>
      <li>Conscious: <b>15–20 g sugar, recheck 15 min</b>, then starch.</li>
      <li>Unconscious: <b>10% dextrose 150–200 mL</b> (STG 25% — flagged); glucagon not on NEML.</li>
      <li><b>Sulfonylurea hypo → admit</b> 24–72 h; review doses, alcohol, kidneys, injection sites.</li></ul>`
  });

  /* ===================== 5. Adrenal insufficiency ===================== */
  add({
    id: "hod-adrenal-crisis-hydrocortisone-100-first-sick-day-rules", chapter: "adrenal-insufficiency", chapterTitle: "Adrenal Insufficiency & Adrenal Crisis",
    title: "Waiting for the cortisol result", teaser: "A woman who had stopped long-term prednisolone presented in shock with vomiting and sodium 124; your team sent a cortisol and waited for the result before giving hydrocortisone — she arrested. Your audit also finds Addison's patients with no sick-day rules, thyroxine started before steroids, and a patient on rifampicin whose replacement dose wasn't increased.", specialty: "Endocrinology / Emergency / Leadership", hue: 35, level: 3, diff: 5, band: 7,
    badge: "Double the Dose When Sick", diagnosis: "Adrenal crisis care failures",
    patient: "A medical service", setting: "Regional referral hospital",
    vitals: { "Hydrocortisone delayed": "1 arrest", "Sick-day rules taught": "none", "Thyroxine before steroid": "1", "Rifampicin dose adjusted": "no" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Adrenal crisis kills quickly but is easily treated." },
    objectives: [
      { t: "Recognise and treat crisis", stages: [3, 4] },
      { t: "Replacement", stages: [5] },
      { t: "Sick days and interactions", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "crisis", t: "Delaying hydrocortisone." },
      { id: "long", t: "Wrong replacement, no sick-day rules or interactions." }
    ],
    intro: "<p><b>Hydrocortisone delayed</b> for a cortisol result.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The arrest", a: "<b>Stopped long-term prednisolone; shock, vomiting, Na 124; waited for cortisol.</b>", k: "key", min: 1, why: "Give hydrocortisone first, test later.", sec: "glance" },
        { t: "Thyroxine", a: "<b>Started before steroid in hypopituitarism.</b>", k: "key", min: 1, why: "Thyroxine first precipitates crisis.", sec: "pearls" }
      ] },
      { type: "exam", q: "Clinic check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Education", a: "<b>No sick-day rules or emergency injection.</b>", k: "key", min: 1, why: "Double if over 38 °C, triple if over 39 °C; injection if vomiting.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "NEML", tier: 1, tat: 60, a: "<b>IV hydrocortisone, prednisolone, dexamethasone; no oral hydrocortisone or fludrocortisone.</b>", k: "key", why: "Shapes replacement choices.", sec: "glance" }
      ] },
      { type: "choose", tag: "Suspect", q: "Unexplained shock with vomiting and low sodium.", sec: "glance",
        teach: "Suspect: unexplained shock, vomiting, abdominal pain, fever, low Na, high K, low glucose (children), dark creases. Commonest cause: stopping long-term steroids; adrenal TB here. Shock with unknown steroid history: give hydrocortisone if any doubt.",
        options: [
          { t: "Suspect adrenal crisis — ask about stopped steroids and TB, and give hydrocortisone if in any doubt", ok: true, why: "Short-term hydrocortisone is harmless; delay kills.", ref: "Endocrine Society 2016" },
          { t: "Wait for cortisol results", ok: false, harm: 25, pit: "crisis", why: "Patients die while waiting for results." },
          { t: "Fluids only", ok: false, harm: 20, pit: "crisis", why: "Crisis needs hydrocortisone, not just fluids." },
          { t: "Ignore stopped steroids", ok: false, harm: 20, pit: "crisis", why: "Stopping steroids is the commonest cause." }
        ] },
      { type: "choose", tag: "Crisis", q: "Adult in adrenal crisis.", sec: "glance",
        teach: "Hydrocortisone 100 mg IV/IM now (child 50 mg/m²), then 200 mg/24 h; 1 L 0.9% saline in the first hour (child 20 mL/kg boluses); glucose if low.",
        options: [
          { t: "Hydrocortisone 100 mg IV now, then 200 mg over 24 hours, with 1 litre of saline in the first hour", ok: true, why: "This rapidly reverses the crisis.", ref: "Endocrine Society 2016" },
          { t: "Hydrocortisone 1,000 mg", ok: false, harm: 20, pit: "crisis", why: "That is tenfold the 100 mg dose." },
          { t: "Dexamethasone maintenance", ok: false, harm: 10, pit: "long", why: "Hard to titrate; Cushingoid." },
          { t: "Saline restricted", ok: false, harm: 20, pit: "crisis", why: "Volume depletion needs saline." }
        ] },
      { type: "choose", tag: "Replacement", q: "Adult Addison's maintenance in Bhutan.", sec: "glance",
        teach: "Hydrocortisone 15–25 mg/day in 2–3 doses, or prednisolone 3–5 mg/day (accepted in adults; no oral hydrocortisone on NEML — flag); fludrocortisone 50–100 µg if aldosterone deficient (not on NEML — liberal salt; obtain via referral). Children: source hydrocortisone via paediatric endocrinology; avoid prednisolone.",
        options: [
          { t: "Prednisolone 3–5 mg daily, liberal salt and fludrocortisone sourced through referral (flag both NEML gaps)", ok: true, why: "Workable adult replacement locally.", ref: "Endocrine Society 2016" },
          { t: "Prednisolone 30–50 mg daily long-term", ok: false, harm: 20, pit: "long", why: "That is tenfold the replacement dose." },
          { t: "Dexamethasone for maintenance", ok: false, harm: 10, pit: "long", why: "Cushingoid, hard to titrate." },
          { t: "Prednisolone for children", ok: false, harm: 10, pit: "long", why: "Children need hydrocortisone." }
        ] },
      { type: "choose", tag: "Sick day", multi: true, q: "Patient education — select all.", sec: "glance",
        teach: "Double dose if over 38 °C, triple if over 39 °C; injection if vomiting; never stop long-term steroids abruptly — taper.",
        options: [
          { t: "Double the dose above 38 °C, triple above 39 °C", ok: true, why: "Stress needs more cortisol.", ref: "Endocrine Society 2016" },
          { t: "Emergency hydrocortisone injection if vomiting", ok: true, why: "Tablets won't be absorbed.", ref: "adrenal-insufficiency chapter" },
          { t: "Never stop long-term steroids abruptly", ok: true, why: "Abrupt stopping causes crisis.", ref: "adrenal-insufficiency chapter" },
          { t: "Halve the dose when unwell", ok: false, harm: 20, pit: "long", why: "This precipitates adrenal crisis." }
        ] },
      { type: "choose", tag: "Interactions", q: "On rifampicin; another needs thyroxine for hypopituitarism.", sec: "scenarios",
        teach: "Rifampicin speeds cortisol breakdown — higher replacement dose. Steroid before thyroxine.",
        options: [
          { t: "Increase the replacement dose on rifampicin, and start steroid before thyroxine", ok: true, why: "Prevents under-replacement and crisis.", ref: "adrenal-insufficiency chapter" },
          { t: "Thyroxine first", ok: false, harm: 20, pit: "long", why: "This precipitates adrenal crisis." },
          { t: "Same dose on rifampicin", ok: false, harm: 15, pit: "long", why: "Rifampicin increases cortisol clearance." },
          { t: "Stop rifampicin", ok: false, harm: 15, pit: "long", why: "TB treatment must continue." }
        ] }
    ],
    debrief: `<ul><li>Suspect in unexplained shock, vomiting, low Na; stopped steroids, adrenal TB.</li>
      <li><b>Hydrocortisone 100 mg first</b>, then 200 mg/24 h; 1 L saline in the first hour — test later.</li>
      <li>Adults: prednisolone 3–5 mg/day (no oral hydrocortisone or fludrocortisone on NEML — flagged).</li>
      <li><b>Sick-day rules</b>; higher dose on rifampicin; steroid before thyroxine.</li></ul>`
  });
})();
