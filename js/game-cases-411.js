/* Clinical Quest cases, set 411 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — acute medicine
   (batch 3, set 1). A medical unit that causes AKI with its own prescriptions and flushes oliguric patients, a DKA
   pathway that starts insulin before potassium, a GI-bleed service that transfuses to Hb 10 and gives tranexamic
   acid, a liver ward that never taps ascites and under-doses spironolactone, and an anaphylaxis response that
   starts with antihistamines. Every finding, threshold and dose is taken from the named chapter
   (js/pages/<chapter>.js); the STG's low spironolactone dose is flagged. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. AKI ===================== */
  add({
    id: "hod-aki-unit-nephrotoxins-bladder-k-insulin-u40", chapter: "aki-adult", chapterTitle: "Acute Kidney Injury — Adults",
    title: "Flushing the kidneys", teaser: "Your medical unit's AKI review: gentamicin, diclofenac and ACE inhibitors continued in patients with rising creatinine; oliguric patients given litres of fluid 'to flush the kidneys' and developing pulmonary oedema; a man with AKI whose bladder held 1.5 L; hyperkalaemia treated with calcium alone; and a patient transferred with K⁺ 7.2 who arrested in the ambulance.", specialty: "Medicine / Nephrology / Leadership", hue: 210, level: 3, diff: 5, band: 7,
    badge: "Feel the Bladder", diagnosis: "Hospital AKI prevention and management failures",
    patient: "A medical unit's AKI care", setting: "Regional referral hospital",
    vitals: { "Nephrotoxins continued": "common", "Fluid-overloaded oliguria": "3", "Missed retention": "1", "Untreated K⁺ on transfer": "1 arrest" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "AKI is often caused or worsened by what we do in hospital." },
    objectives: [
      { t: "Detect and find the cause", stages: [3, 4] },
      { t: "Hyperkalaemia", stages: [5, 6] },
      { t: "Drugs and discharge", stages: [7] }
    ],
    pitfalls: [
      { id: "cause", t: "Missing retention, nephrotoxins or overload." },
      { id: "k", t: "Incomplete hyperkalaemia treatment or unsafe transfer." }
    ],
    intro: "<p><b>An AKI unit</b> continuing nephrotoxins, flushing oliguric kidneys and transferring untreated hyperkalaemia.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The ambulance arrest", a: "<b>K⁺ 7.2 with peaked T waves; calcium given; no insulin–glucose; transferred unmonitored; arrested en route.</b>", k: "key", min: 1, why: "Calcium wears off in an hour; stabilise and lower K⁺ before transfer.", sec: "pearls" },
        { t: "The man with 1.5 L in his bladder", a: "<b>Creatinine tripled; bladder never felt; catheter on day 2.</b>", k: "key", min: 1, why: "Retention is the easiest AKI to cure.", sec: "pearls" }
      ] },
      { type: "exam", q: "Ward round.", hint: "Each step takes about 1 minute.", items: [
        { t: "Drug charts", a: "<b>Gentamicin, diclofenac and enalapril still charted in AKI patients.</b>", k: "key", min: 1, why: "Stop nephrotoxins; daily drug review with the pharmacist.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Fluid balance in oliguria", tier: 1, tat: 60, a: "<b>Median +4 L by day 2; three with pulmonary oedema.</b>", k: "key", why: "Positive balance increases mortality.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Detect", q: "How should AKI be detected and assessed?", sec: "glance",
        teach: "Creatinine up ≥26.5 µmol/L (0.3 mg/dL) in 48 h, or ≥1.5× baseline in 7 days, or urine under 0.5 mL/kg/h for 6 h. Find a baseline. Potassium, gas, urine dipstick before catheter, bladder scan, ultrasound within 24 h if obstruction possible. Feel the bladder in every man.",
        options: [
          { t: "Compare creatinine with a baseline, dipstick before catheterising, feel the bladder or scan it, and ultrasound within 24 hours if obstruction is possible", ok: true, why: "Finds the cause — and retention is the easiest to cure.", ref: "KDIGO; aki-adult chapter" },
          { t: "A creatinine of 150 always means AKI", ok: false, harm: 10, pit: "cause", why: "It may be stable CKD — compare with baseline." },
          { t: "Catheterise before dipstick", ok: false, harm: 5, pit: "cause", why: "The catheter adds blood to the sample." },
          { t: "Skip the bladder exam", ok: false, harm: 15, pit: "cause", why: "Retention was missed this way." }
        ] },
      { type: "choose", tag: "Fluids", q: "Fluid policy in oliguric AKI?", sec: "pearls",
        teach: "Fluids if hypovolaemic, then reassess. Giving litres to 'flush the kidneys' causes pulmonary oedema; positive balance increases mortality. Furosemide only for overload. Heart failure: 250 mL and reassess.",
        options: [
          { t: "Boluses only if dry, reassessing after each; furosemide only for overload", ok: true, why: "Overload increases mortality.", ref: "aki-adult chapter" },
          { t: "Litres of fluid to flush the kidneys", ok: false, harm: 20, pit: "cause", why: "Caused the pulmonary oedema." },
          { t: "Furosemide to make urine", ok: false, harm: 15, pit: "cause", why: "Non-oliguria is a marker, not something furosemide creates." },
          { t: "No fluids even if dry", ok: false, harm: 15, why: "Hypovolaemia needs fluid." }
        ] },
      { type: "choose", tag: "Potassium", q: "K⁺ 7.0 with ECG changes. Treatment?", sec: "glance",
        teach: "Calcium gluconate 30 mL IV (UKKA) for ECG changes; insulin 10 units + glucose 25 g. Bhutan soluble insulin is 40 units/mL: 10 units = 0.25 mL. Calcium works in minutes, wears off in an hour — must also lower K⁺. Calcium and bicarbonate not through the same line. Calcium polystyrene sulfonate is the only NEML binder.",
        options: [
          { t: "Calcium gluconate 30 mL IV, then soluble insulin 10 units (0.25 mL of U-40) with glucose 25 g", ok: true, why: "Calcium protects the heart; insulin moves potassium into cells.", ref: "UKKA; aki-adult chapter" },
          { t: "Calcium alone", ok: false, harm: 20, pit: "k", why: "Wears off in an hour and the danger returns." },
          { t: "10 units drawn as 1 mL of U-40 insulin", ok: false, harm: 25, pit: "k", why: "1 mL of U-40 is 40 units — four times the dose." },
          { t: "Calcium and bicarbonate through the same line", ok: false, harm: 15, pit: "k", why: "Calcium and bicarbonate precipitate together." }
        ] },
      { type: "choose", tag: "Transfer", q: "Transferring a hyperkalaemic patient?", sec: "pearls",
        teach: "Stabilise first; insulin–glucose before departure; send monitoring. Refer: refractory K⁺, acidosis or overload, stage 3, GN, no improvement 48–72 h.",
        options: [
          { t: "Stabilise first, give insulin–glucose before departure, and send with cardiac monitoring", ok: true, why: "Prevents arrest in the ambulance.", ref: "aki-adult chapter" },
          { t: "Transfer at once without treatment", ok: false, harm: 25, pit: "k", why: "This caused the ambulance arrest." },
          { t: "Calcium only, unmonitored", ok: false, harm: 20, pit: "k", why: "Calcium wears off en route." },
          { t: "Wait for a repeat sample before treating a real ECG change", ok: false, harm: 15, pit: "k", why: "A real ECG change must be acted on now." }
        ] },
      { type: "choose", tag: "Drugs", multi: true, q: "Drug management — select all.", sec: "pearls",
        teach: "Stop nephrotoxins (gentamicin, NSAIDs, ACEi). Don't dose by eGFR when creatinine is unstable — assume low GFR. Diabetes: stop metformin and SGLT2i; reduce sulfonylureas and insulin. Write a restart plan for RAS blockers and SGLT2i at discharge. Leptospirosis: febrile farmer, AKI, jaundice, low K⁺.",
        options: [
          { t: "Stop gentamicin, NSAIDs and ACE inhibitors, with a daily pharmacist drug review", ok: true, why: "Continuing them causes ongoing injury.", ref: "aki-adult chapter" },
          { t: "Assume GFR is low while creatinine is rising, instead of dosing by eGFR", ok: true, why: "eGFR is invalid when creatinine isn't stable.", ref: "aki-adult chapter" },
          { t: "Write a restart plan for RAS blockers and SGLT2 inhibitors in the discharge letter", ok: true, why: "Restores long-term heart and kidney protection.", ref: "aki-adult chapter" },
          { t: "Continue the ACE inhibitor because they were on it", ok: false, harm: 15, pit: "cause", why: "Continuing it causes ongoing kidney injury." }
        ] }
    ],
    debrief: `<ul><li>Compare with baseline; dipstick before catheter; <b>feel the bladder</b>; ultrasound within 24 h if obstruction possible.</li>
      <li>Fluids only if dry, reassess; no "flushing".</li>
      <li>K⁺ with ECG changes: <b>calcium gluconate 30 mL + insulin 10 units (0.25 mL U-40) + glucose 25 g</b>; calcium alone wears off.</li>
      <li>Stabilise before transfer; stop nephrotoxins; restart plan at discharge.</li></ul>`
  });

  /* ===================== 2. DKA ===================== */
  add({
    id: "hod-dka-protocol-k-before-insulin-dextrose-basal", chapter: "dka-adult", chapterTitle: "Diabetic Ketoacidosis (DKA) and HHS — Adults",
    title: "Insulin before the potassium came back", teaser: "Your DKA audit: insulin started before potassium results (one arrest from K⁺ 2.4), insulin drips stopped when glucose reached normal and ketoacidosis returned, IV insulin stopped without basal insulin, routine bicarbonate, and a woman on empagliflozin with glucose 180 mg/dL and vomiting sent home — euglycaemic DKA.", specialty: "Medicine / Endocrinology / Leadership", hue: 60, level: 3, diff: 5, band: 7,
    badge: "Potassium Before Insulin", diagnosis: "DKA protocol failures",
    patient: "A hospital DKA pathway", setting: "Regional referral hospital",
    vitals: { "Insulin before K⁺": "routine", "Hypokalaemic arrest": "1", "Rebound DKA": "3", "Euglycaemic DKA missed": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "People die of low potassium, delayed fluids and missed triggers in DKA." },
    objectives: [
      { t: "Diagnose", stages: [3] },
      { t: "Fluids, potassium, insulin", stages: [4, 5] },
      { t: "Resolution and prevention", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "k", t: "Insulin before potassium or routine bicarbonate." },
      { id: "stop", t: "Stopping insulin early or missing euglycaemic DKA." }
    ],
    intro: "<p><b>A DKA pathway</b> that starts insulin blind and stops it too early.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The arrest", a: "<b>Insulin 0.1 unit/kg/h started at once; K⁺ returned 2.9 an hour later; fell to 2.4; VF.</b>", k: "key", min: 1, why: "Insulin before knowing potassium causes fatal hypokalaemia.", sec: "pearls" },
        { t: "The rebounds", a: "<b>Drips stopped at glucose 150; no dextrose; no basal insulin; DKA returned within hours.</b>", k: "key", min: 1, why: "Add dextrose and keep insulin; basal 1–2 h before stopping.", sec: "pearls" }
      ] },
      { type: "exam", q: "Check the protocol.", hint: "Each step takes about 1 minute.", items: [
        { t: "Current chart", a: "<b>No potassium step; bicarbonate for pH 7.15; urine ketones used to judge improvement.</b>", k: "key", min: 1, why: "Urine strips can mislead as patients improve; follow blood ketones or bicarbonate.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Triggers found", tier: 1, tat: 60, a: "<b>Missed insulin, infection (including TB), new diabetes, alcohol.</b>", k: "key", why: "Finding the trigger prevents recurrence.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis of DKA?", sec: "glance",
        teach: "D: glucose ≥200 mg/dL or known diabetes. K: blood ketones ≥3.0 or urine 2+. A: pH under 7.3 and/or bicarbonate under 18. Euglycaemic DKA in SGLT2 users — check ketones in every unwell SGLT2i user.",
        options: [
          { t: "Glucose 200 or known diabetes, ketones 3.0 mmol/L or urine 2+, and pH under 7.3 or bicarbonate under 18 — checking ketones in any unwell SGLT2i user", ok: true, why: "Catches euglycaemic DKA too.", ref: "JBDS; dka-adult chapter" },
          { t: "Glucose over 400 is required", ok: false, harm: 15, pit: "stop", why: "A high glucose cut-off misses euglycaemic DKA." },
          { t: "Normal glucose rules DKA out", ok: false, harm: 20, pit: "stop", why: "This missed the SGLT2 case." },
          { t: "Urine ketones alone confirm DKA", ok: false, harm: 10, why: "All three components are needed." }
        ] },
      { type: "choose", tag: "Potassium", q: "70 kg man, DKA, K⁺ 3.2. Order of treatment?", sec: "glance",
        teach: "Fluids first: saline or RL 500–1000 mL/h for 2–4 h. Potassium before insulin: under 3.5 → KCl 10 mmol/h and delay insulin; 3.5–5.0 → 20–30 mmol per litre; ≥5.0 none yet. Insulin 0.1 unit/kg/h (70 kg = 7 units/h).",
        options: [
          { t: "Fluids, KCl 10 mmol/h and delay insulin until K⁺ is 3.5 or more, then insulin 7 units/hour (0.1 unit/kg/h)", ok: true, why: "Insulin drives potassium into cells; starting it at 3.2 causes arrest.", ref: "dka-adult chapter" },
          { t: "Insulin 7 units/hour now", ok: false, harm: 25, pit: "k", why: "Insulin now at K⁺ 3.2 causes fatal hypokalaemia." },
          { t: "Insulin 70 units/hour", ok: false, harm: 25, pit: "k", why: "Tenfold the 7 units/hour dose." },
          { t: "Insulin bolus 20 units IV", ok: false, harm: 20, pit: "k", why: "Not in the protocol; risks hypokalaemia." }
        ] },
      { type: "choose", tag: "Glucose falls", q: "Glucose falls to 220 mg/dL; ketones still 2.5.", sec: "glance",
        teach: "At glucose under 250: add 5–10% dextrose and reduce to 0.05 unit/kg/h — never stop the drip early. Routine bicarbonate only if pH under 7.0.",
        options: [
          { t: "Add 5–10% dextrose and reduce insulin to 0.05 unit/kg/h — keep the drip running", ok: true, why: "Insulin clears ketones; dextrose prevents hypoglycaemia.", ref: "dka-adult chapter" },
          { t: "Stop insulin — glucose is nearly normal", ok: false, harm: 20, pit: "stop", why: "Stopping insulin causes rebound ketoacidosis." },
          { t: "Give bicarbonate for pH 7.15", ok: false, harm: 15, pit: "k", why: "Only if pH under 7.0; causes hypokalaemia." },
          { t: "Switch to oral tablets", ok: false, harm: 20, pit: "stop", why: "Ketoacidosis isn't resolved." }
        ] },
      { type: "choose", tag: "Resolved", multi: true, q: "Resolution and handover — select all.", sec: "glance",
        teach: "Resolved: ketones under 0.6, pH ≥7.3 (or bicarbonate ≥18). Basal insulin 1–2 h before stopping drip. Ketones cleared but not eating: IV insulin with dextrose. Hyperchloraemic acidosis day 2: switch to RL.",
        options: [
          { t: "Resolution = ketones under 0.6 and pH 7.3 or bicarbonate 18", ok: true, why: "Glucose alone doesn't show resolution.", ref: "dka-adult chapter" },
          { t: "Start basal insulin 1–2 hours before stopping the drip", ok: true, why: "Prevents DKA returning within hours.", ref: "dka-adult chapter" },
          { t: "Follow blood ketones or bicarbonate, not urine strips", ok: true, why: "Urine strips can show less ketone as patients improve.", ref: "dka-adult chapter" },
          { t: "Stop the drip and start basal insulin the next morning", ok: false, harm: 20, pit: "stop", why: "DKA returns within hours." }
        ] },
      { type: "choose", tag: "Prevent", q: "Recurrent DKA in a young man?", sec: "scenarios",
        teach: "Ask about cost, supply, insulin storage, depression, eating disorder, alcohol — most recurrence is insulin omission. Sick-day teaching for patient and family. Bhutan U-40 vials: match syringes.",
        options: [
          { t: "Explore supply, storage, cost, mood and alcohol, and give sick-day teaching to him and his family", ok: true, why: "Most recurrence is insulin omission.", ref: "dka-adult chapter" },
          { t: "Discharge without teaching", ok: false, harm: 15, pit: "stop", why: "Without teaching, DKA recurs." },
          { t: "Blame non-compliance and move on", ok: false, harm: 15, why: "The reasons behind omission need addressing." },
          { t: "Stop insulin when unwell to avoid hypos", ok: false, harm: 25, why: "Stopping insulin when unwell causes DKA." }
        ] }
    ],
    debrief: `<ul><li>D + K + A; <b>check ketones in unwell SGLT2i users</b> (euglycaemic DKA).</li>
      <li>Fluids first; <b>K⁺ <3.5 → KCl 10 mmol/h and delay insulin</b>; insulin 0.1 unit/kg/h (70 kg = 7 units/h).</li>
      <li>Glucose <250: add dextrose, insulin 0.05 unit/kg/h — never stop early; bicarbonate only if pH <7.0.</li>
      <li>Resolved: ketones <0.6, pH ≥7.3; <b>basal 1–2 h before stopping</b>; sick-day teaching.</li></ul>`
  });

  /* ===================== 3. Upper GI bleed ===================== */
  add({
    id: "hod-ugib-restrictive-ppi-varices-octreotide-ceftriaxone", chapter: "ugib-adult", chapterTitle: "Upper GI Bleeding — Adults",
    title: "Transfused to Hb 10", teaser: "Your GI-bleed audit: patients routinely transfused to Hb 10, tranexamic acid given 'just in case', cirrhotic variceal bleeds given PPI only — no octreotide or antibiotics — endoscopy delayed for days, and gastric ulcers not biopsied. A woman with a bleeding ulcer had aspirin stopped indefinitely after a stent.", specialty: "Gastroenterology / Leadership", hue: 0, level: 3, diff: 5, band: 7,
    badge: "Hb Seven, Not Ten", diagnosis: "Upper GI bleeding pathway failures",
    patient: "A hospital's upper GI bleed pathway", setting: "Regional referral hospital",
    vitals: { "Transfusion target": "Hb 10", "TXA routine": "yes", "Varices: octreotide/antibiotics": "rarely", "Endoscopy": "days" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Over-transfusion and missed variceal treatment cause rebleeding and death." },
    objectives: [
      { t: "Resuscitate correctly", stages: [3, 4] },
      { t: "Two pathways", stages: [5] },
      { t: "Endoscopy and after", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "transfuse", t: "Over-transfusion or tranexamic acid." },
      { id: "varix", t: "Missing variceal treatment or delayed endoscopy." }
    ],
    intro: "<p><b>A GI-bleed service</b> transfusing to Hb 10, giving TXA and missing variceal treatment.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The variceal rebleed", a: "<b>Alcoholic cirrhosis; transfused to Hb 11; PPI only; rebled on day 2; died of sepsis.</b>", k: "key", min: 1, why: "Over-transfusion raises portal pressure; antibiotics are part of treatment.", sec: "glance" },
        { t: "Tranexamic acid use", a: "<b>Given to most GI bleeds.</b>", k: "key", min: 1, why: "HALT-IT: no benefit, more clots.", sec: "glance" }
      ] },
      { type: "exam", q: "Endoscopy unit.", hint: "Each step takes about 1 minute.", items: [
        { t: "Waiting times", a: "<b>Median 3 days to endoscopy; gastric ulcers not biopsied.</b>", k: "key", min: 1, why: "Endoscopy within 24 h (12 h for varices); biopsy every gastric ulcer.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Glasgow-Blatchford use", tier: 1, tat: 60, a: "<b>Not used; everyone admitted.</b>", k: "key", why: "Score 0–1 can have outpatient endoscopy.", sec: "glance" }
      ] },
      { type: "choose", tag: "Resuscitate", q: "Resuscitation standard?", sec: "glance",
        teach: "Two large cannulas (14–16 G), crystalloid, group and cross-match. Transfuse to Hb ≥7 (≥8 with heart disease); target 7–9; do not over-transfuse. First Hb can be normal. Glasgow-Blatchford: 0–1 outpatient possible.",
        options: [
          { t: "Two large cannulas, crystalloid, cross-match, transfuse to Hb 7 (8 with heart disease), and score with Glasgow-Blatchford", ok: true, why: "Restrictive transfusion lowers rebleeding and death.", ref: "STG §4.1.5; NICE" },
          { t: "Transfuse to Hb 10", ok: false, harm: 20, pit: "transfuse", why: "Raises portal pressure and rebleeding." },
          { t: "Trust a normal first Hb", ok: false, harm: 15, why: "Hb falls as blood dilutes." },
          { t: "Admit everyone regardless of score", ok: false, harm: 5, why: "Score 0–1 can be managed as outpatients." }
        ] },
      { type: "choose", tag: "Drugs", q: "Drug standard for all patients?", sec: "glance",
        teach: "Omeprazole 80 mg IV (STG), then 40 mg IV twice daily until endoscopy. Don't give tranexamic acid (HALT-IT); don't use IV ranitidine if PPI available.",
        options: [
          { t: "Omeprazole 80 mg IV then 40 mg twice daily until endoscopy; no tranexamic acid", ok: true, why: "PPI helps; TXA adds clots without benefit.", ref: "STG; HALT-IT" },
          { t: "Tranexamic acid just in case", ok: false, harm: 15, pit: "transfuse", why: "Tranexamic acid gives no benefit and more clots." },
          { t: "Omeprazole 800 mg IV", ok: false, harm: 25, why: "That is tenfold the 80 mg omeprazole dose." },
          { t: "IV ranitidine when PPI is available", ok: false, harm: 10, why: "A PPI is preferred over IV ranitidine." }
        ] },
      { type: "choose", tag: "Varices", multi: true, q: "Cirrhosis with suspected varices — select all.", sec: "glance",
        teach: "Add octreotide (50–100 µg bolus then 25–50 µg/h) or terlipressin and ceftriaxone 1 g daily; restrictive transfusion essential; endoscopy within 12 h. District hospital without endoscopy: stabilise and transfer for banding; balloon tamponade by trained staff only.",
        options: [
          { t: "Octreotide 50–100 µg bolus then 25–50 µg/h (or terlipressin)", ok: true, why: "Octreotide lowers portal pressure.", ref: "STG §4.1.5" },
          { t: "Ceftriaxone 1 g daily", ok: true, why: "In cirrhosis, antibiotics are part of bleeding treatment.", ref: "STG §4.1.5" },
          { t: "Endoscopy for banding within 12 hours", ok: true, why: "Banding stops variceal bleeding.", ref: "ugib-adult chapter" },
          { t: "PPI alone for a variceal bleed", ok: false, harm: 20, pit: "varix", why: "Misses octreotide and antibiotics." }
        ] },
      { type: "choose", tag: "Endoscopy", q: "Endoscopy timing and biopsy?", sec: "glance",
        teach: "Within 24 h after resuscitation; within 12 h for varices; refer if unavailable. Every gastric ulcer is a possible cancer until biopsied. Test and eradicate H. pylori (two-thirds infected).",
        options: [
          { t: "Within 24 hours (12 for varices), biopsy every gastric ulcer, and test for H. pylori", ok: true, why: "Early therapy and cancer detection.", ref: "ugib-adult chapter" },
          { t: "Elective endoscopy next week", ok: false, harm: 20, pit: "varix", why: "Too late for active bleeding." },
          { t: "No biopsy of gastric ulcers", ok: false, harm: 15, pit: "varix", why: "Skipping biopsy misses stomach cancer." },
          { t: "No H. pylori testing", ok: false, harm: 10, why: "Eradication prevents recurrence." }
        ] },
      { type: "choose", tag: "Aspirin", q: "Bleeding ulcer 2 months after a coronary stent.", sec: "scenarios",
        teach: "Endoscopic therapy and PPI; keep aspirin; discuss clopidogrel with cardiology; restart quickly. Stopping aspirin indefinitely is a mistake.",
        options: [
          { t: "Endoscopic therapy and PPI, keep aspirin, and discuss clopidogrel with cardiology", ok: true, why: "Stent thrombosis is a greater risk than rebleeding.", ref: "ugib-adult chapter" },
          { t: "Stop aspirin and clopidogrel indefinitely", ok: false, harm: 25, pit: "transfuse", why: "Risks fatal stent thrombosis." },
          { t: "Restart antiplatelets in 3 months", ok: false, harm: 20, why: "Antiplatelets should restart quickly." },
          { t: "Switch to warfarin", ok: false, harm: 20, why: "There is no indication for warfarin." }
        ] }
    ],
    debrief: `<ul><li>Two cannulas, cross-match; <b>transfuse to Hb 7 (8 cardiac)</b>, not 10; Glasgow-Blatchford.</li>
      <li>Omeprazole 80 mg IV then 40 mg BD; <b>no tranexamic acid</b>.</li>
      <li>Varices: <b>octreotide + ceftriaxone 1 g</b>, restrictive transfusion, banding within 12 h.</li>
      <li>Endoscopy within 24 h; biopsy gastric ulcers; H. pylori; keep aspirin after stents.</li></ul>`
  });

  /* ===================== 4. Cirrhosis ===================== */
  add({
    id: "hod-cirrhosis-ward-tap-ascites-spiro-400-no-protein-restrict", chapter: "cirrhosis-adult", chapterTitle: "Liver Cirrhosis & Alcohol-related Liver Disease — Adults",
    title: "Nobody taps the ascites", teaser: "Alcohol-related liver disease is the leading cause of death in your hospital. Your liver ward never does diagnostic taps (two patients died of missed SBP), spironolactone stays at 50–100 mg while ascites persists, confused patients get diazepam, protein is restricted in encephalopathy, and FFP is given before every tap.", specialty: "Hepatology / Leadership", hue: 40, level: 3, diff: 5, band: 7,
    badge: "Tap Every Ascites", diagnosis: "Cirrhosis ward care failures",
    patient: "A liver ward", setting: "JDWNRH",
    vitals: { "Diagnostic taps": "none", "Missed SBP": "2 deaths", "Spironolactone dose": "50–100 mg", "Protein restriction": "routine" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Missed SBP and wrong treatment kill cirrhotic patients." },
    objectives: [
      { t: "Ascites and SBP", stages: [3, 4] },
      { t: "Encephalopathy", stages: [5] },
      { t: "Long-term care", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "tap", t: "No diagnostic tap or under-dosed diuretics." },
      { id: "harm", t: "Sedation, protein restriction or needless FFP." }
    ],
    intro: "<p><b>A liver ward</b> that never taps ascites, under-doses diuretics and restricts protein.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The SBP deaths", a: "<b>Admitted with ascites and mild confusion; no tap; died with SBP found at autopsy.</b>", k: "key", min: 1, why: "SBP is often silent and kills when missed.", sec: "pearls" },
        { t: "Diuretic doses", a: "<b>Spironolactone 50–100 mg for weeks; persistent ascites.</b>", k: "key", min: 1, why: "Under-dosing; titrate to 400 mg with furosemide 160 mg.", sec: "pearls" }
      ] },
      { type: "exam", q: "Ward round.", hint: "Each step takes about 1 minute.", items: [
        { t: "Confused patients", a: "<b>Diazepam for agitation; low-protein diet; FFP before taps.</b>", k: "key", min: 1, why: "Sedation deepens coma; protein restriction harms; INR doesn't predict tap bleeding.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Screening", tier: 1, tat: 60, a: "<b>HBsAg and anti-HCV checked in 30%; no 6-monthly ultrasound.</b>", k: "key", why: "Screen every patient; HCC surveillance every 6 months.", sec: "glance" }
      ] },
      { type: "choose", tag: "Tap", q: "Who gets a diagnostic paracentesis?", sec: "pearls",
        teach: "Tap every patient with ascites who is admitted — SBP is often silent. Fever, abdominal pain, confusion: SBP. FFP to correct INR before a tap: no benefit — INR doesn't predict bleeding.",
        options: [
          { t: "Every admitted patient with ascites, without FFP first", ok: true, why: "SBP is silent; INR doesn't predict tap bleeding.", ref: "EASL; cirrhosis-adult chapter" },
          { t: "Only if febrile", ok: false, harm: 20, pit: "tap", why: "SBP is often silent, without fever." },
          { t: "FFP before every tap", ok: false, harm: 10, pit: "harm", why: "No benefit; volume overload." },
          { t: "Never tap — risk of bleeding", ok: false, harm: 20, pit: "tap", why: "Missed SBP kills; tapping is safe." }
        ] },
      { type: "choose", tag: "Diuretics", q: "Persistent ascites on spironolactone 100 mg.", sec: "glance",
        teach: "Salt under 5 g/day, spironolactone 100 mg ± furosemide 40 mg, titrated up to 400/160. Albumin after a large tap. STG prints spironolactone 70–100 mg — below the effective range; guide follows NEMF 2022 (100–400 mg) — flagged.",
        options: [
          { t: "Titrate spironolactone towards 400 mg with furosemide up to 160 mg, salt under 5 g/day — and flag the STG's low printed dose", ok: true, why: "The effective range is 100–400 mg.", ref: "NEMF 2022; cirrhosis-adult chapter" },
          { t: "Stay at 50–100 mg", ok: false, harm: 15, pit: "tap", why: "Under-dosing leaves ascites." },
          { t: "Spironolactone 4,000 mg", ok: false, harm: 25, pit: "tap", why: "Tenfold the 400 mg maximum." },
          { t: "Large taps without albumin", ok: false, harm: 15, why: "Albumin after large taps prevents circulatory dysfunction." }
        ] },
      { type: "choose", tag: "Confusion", q: "A confused cirrhotic patient.", sec: "scenarios",
        teach: "Find the trigger (bleeding, infection, constipation, sedatives, low K⁺); lactulose to 2–3 soft stools; check glucose, Na, K; tap ascites; rectal exam for melaena; CT head if fall (subdural); review sedatives. Avoid benzodiazepines unless in withdrawal. Thiamine before glucose.",
        options: [
          { t: "Find the trigger (infection, bleeding, constipation, sedatives, low K⁺), tap the ascites, give lactulose to 2–3 soft stools, and avoid benzodiazepines", ok: true, why: "Encephalopathy has a trigger in almost every case.", ref: "cirrhosis-adult chapter" },
          { t: "Diazepam for agitation", ok: false, harm: 20, pit: "harm", why: "Diazepam deepens hepatic coma." },
          { t: "Lactulose alone", ok: false, harm: 15, pit: "harm", why: "Lactulose alone leaves the trigger missed." },
          { t: "Glucose before thiamine in a drinker", ok: false, harm: 20, pit: "harm", why: "Glucose first precipitates Wernicke's." }
        ] },
      { type: "choose", tag: "Nutrition", multi: true, q: "For every patient — select all.", sec: "glance",
        teach: "Complete abstinence, thiamine, good nutrition (don't restrict protein; 1.2–1.5 g/kg/day; late-evening snack), carvedilol if portal hypertension, HBV vaccine or treatment, ultrasound every 6 months. NSAIDs: avoid; paracetamol up to 2 g/day. Na 122: correct no more than 8 mmol/L in 24 h.",
        options: [
          { t: "Protein 1.2–1.5 g/kg/day with a late-evening snack — no protein restriction", ok: true, why: "Restriction causes sarcopenia and worse outcomes.", ref: "cirrhosis-adult chapter" },
          { t: "Ultrasound every 6 months for liver cancer, and HBsAg/anti-HCV in everyone", ok: true, why: "Finds cancer early and treatable viral causes.", ref: "cirrhosis-adult chapter" },
          { t: "Paracetamol up to 2 g/day, never NSAIDs", ok: true, why: "NSAIDs cause AKI, bleeding and diuretic resistance.", ref: "cirrhosis-adult chapter" },
          { t: "Low-protein diet in encephalopathy", ok: false, harm: 15, pit: "harm", why: "Harmful — causes sarcopenia." }
        ] },
      { type: "choose", tag: "Alcohol", q: "A patient keeps drinking.", sec: "scenarios",
        teach: "Non-judgemental brief intervention every visit; involve family; psychiatry/de-addiction; baclofen; do not withhold care. Abstinence even after decompensation improves survival.",
        options: [
          { t: "Non-judgemental brief intervention at every visit, family involvement and de-addiction referral, without withholding care", ok: true, why: "Abstinence saves the most lives, even after decompensation.", ref: "cirrhosis-adult chapter" },
          { t: "Refuse further admissions", ok: false, harm: 20, why: "Withholding care is wrong and harmful." },
          { t: "Lecture and discharge", ok: false, harm: 15, why: "Judgement drives patients away." },
          { t: "Abstinence doesn't matter once decompensated", ok: false, harm: 15, why: "It still improves survival." }
        ] }
    ],
    debrief: `<ul><li><b>Tap every admitted ascites</b> — SBP is silent; no FFP first.</li>
      <li>Spironolactone <b>100 → 400 mg</b> ± furosemide 40 → 160 mg; salt <5 g; albumin after large taps (STG "70–100 mg" flagged).</li>
      <li>Encephalopathy: find the trigger, lactulose, <b>no benzodiazepines</b>; thiamine before glucose.</li>
      <li>No protein restriction; paracetamol ≤2 g; HCC ultrasound 6-monthly; abstinence support every visit.</li></ul>`
  });

  /* ===================== 5. Anaphylaxis ===================== */
  add({
    id: "hod-anaphylaxis-im-thigh-05mg-flat-observe-6h", chapter: "anaphylaxis-adult", chapterTitle: "Anaphylaxis — Adults",
    title: "Chlorpheniramine first", teaser: "Your anaphylaxis review: a woman reacting to IV ceftriaxone got chlorpheniramine and hydrocortisone, then adrenaline 20 minutes later; another got 1 mg of undiluted adrenaline IV and had VT; a man was sat up and collapsed; adrenaline was given into the deltoid subcutaneously; and patients were sent home after an hour. No antivenom infusion had adrenaline drawn up.", specialty: "Emergency / Leadership", hue: 340, level: 3, diff: 5, band: 7,
    badge: "Thigh, Not Arm", diagnosis: "Anaphylaxis response failures",
    patient: "A hospital's anaphylaxis response", setting: "Regional referral hospital",
    vitals: { "Antihistamine first": "routine", "1 mg IV adrenaline": "1 VT", "Sat up": "1 collapse", "Discharged at 1 h": "common" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Anaphylaxis kills within minutes if adrenaline is delayed." },
    objectives: [
      { t: "Adrenaline right", stages: [3, 4] },
      { t: "Position and support", stages: [5] },
      { t: "Refractory and observation", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "adr", t: "Delayed, wrong-route or wrong-dose adrenaline." },
      { id: "after", t: "Wrong position or early discharge." }
    ],
    intro: "<p><b>Anaphylaxis treated with antihistamines first</b>, IV undiluted adrenaline and early discharge.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The ceftriaxone reaction", a: "<b>Wheeze, hypotension, urticaria; chlorpheniramine and hydrocortisone; adrenaline at 20 minutes.</b>", k: "key", min: 1, why: "Antihistamines and steroids never replace adrenaline.", sec: "pearls" },
        { t: "The VT", a: "<b>1 mL of 1 mg/mL adrenaline given IV push.</b>", k: "key", min: 1, why: "1 mg/mL adrenaline IV causes arrhythmia and stroke.", sec: "pearls" }
      ] },
      { type: "exam", q: "Check emergency trays.", hint: "Each step takes about 1 minute.", items: [
        { t: "Readiness", a: "<b>Adrenaline in a locked cupboard; none drawn up at antivenom or vaccine sessions.</b>", k: "key", min: 1, why: "Every tray, vaccination session and antivenom infusion needs one drawn up.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Common triggers", tier: 1, tat: 60, a: "<b>Antivenom, rabies immunoglobulin, ceftriaxone, penicillins, NSAIDs, contrast, bee stings.</b>", k: "key", why: "Shows where to be ready.", sec: "glance" }
      ] },
      { type: "choose", tag: "Adrenaline", q: "First drug, dose and route?", sec: "glance",
        teach: "Adrenaline 1 mg/mL 0.5 mL (0.5 mg) IM into the anterolateral thigh; repeat every 5 minutes. STG §1.4.18: 0.5 mL of 1:1000 IM. Antihistamine/steroid first delays adrenaline. Not subcutaneous or deltoid.",
        options: [
          { t: "Adrenaline 0.5 mL of 1 mg/mL (0.5 mg) IM into the anterolateral thigh, repeated every 5 minutes", ok: true, why: "Early IM adrenaline almost always works.", ref: "STG §1.4.18; RCUK" },
          { t: "Chlorpheniramine and hydrocortisone first", ok: false, harm: 20, pit: "adr", why: "Antihistamines first delay adrenaline." },
          { t: "1 mg/mL adrenaline 1 mL IV push", ok: false, harm: 25, pit: "adr", why: "Undiluted IV adrenaline causes arrhythmia and stroke." },
          { t: "Subcutaneous into the deltoid", ok: false, harm: 15, pit: "adr", why: "Subcutaneous deltoid injection absorbs slowly." }
        ] },
      { type: "choose", tag: "Dose check", q: "A nurse draws up 5 mL of 1 mg/mL adrenaline for IM use.", sec: "glance",
        teach: "IM dose is 0.5 mL of 1 mg/mL = 0.5 mg. 5 mL = 5 mg — tenfold.",
        options: [
          { t: "Stop — the IM dose is 0.5 mL (0.5 mg); 5 mL is tenfold", ok: true, why: "Tenfold adrenaline causes arrhythmia, stroke and death.", ref: "STG §1.4.18" },
          { t: "Give it — more is better in anaphylaxis", ok: false, harm: 25, pit: "adr", why: "5 mL is a tenfold adrenaline overdose." },
          { t: "Give half of it", ok: false, harm: 25, pit: "adr", why: "2.5 mg is still five times the dose." },
          { t: "Give it IV instead", ok: false, harm: 25, pit: "adr", why: "Undiluted IV adrenaline is dangerous." }
        ] },
      { type: "choose", tag: "Position", multi: true, q: "Position and support — select all.", sec: "glance",
        teach: "Lie flat, legs raised; sit only if breathless; never stand up. High-flow oxygen; 500–1000 mL crystalloid; salbutamol for wheeze. Sitting a hypotensive patient up: empty-heart arrest.",
        options: [
          { t: "Lie flat with legs raised (sit only if breathless); never stand up", ok: true, why: "Prevents empty-heart arrest.", ref: "anaphylaxis-adult chapter" },
          { t: "High-flow oxygen and a 500–1000 mL crystalloid bolus", ok: true, why: "Supports oxygenation and circulation.", ref: "anaphylaxis-adult chapter" },
          { t: "Salbutamol for wheeze", ok: true, why: "Treats bronchospasm alongside adrenaline.", ref: "anaphylaxis-adult chapter" },
          { t: "Sit a hypotensive patient up", ok: false, harm: 25, pit: "after", why: "This caused the collapse." }
        ] },
      { type: "choose", tag: "Refractory", q: "No better after two IM doses; patient on bisoprolol.", sec: "scenarios",
        teach: "No better after 2 IM doses: adrenaline infusion and expert help. On bisoprolol: glucagon, infusion — beta-blockade blunts adrenaline. Reaction during antivenom: stop, IM adrenaline; restart slowly once settled if still needed.",
        options: [
          { t: "Expert help, an adrenaline infusion, and glucagon because of the beta-blocker", ok: true, why: "Beta-blockade blunts adrenaline.", ref: "anaphylaxis-adult chapter" },
          { t: "More antihistamine", ok: false, harm: 20, pit: "adr", why: "Antihistamines don't treat shock." },
          { t: "Undiluted 1 mg IV bolus", ok: false, harm: 25, pit: "adr", why: "IV only as a dilute infusion or in arrest." },
          { t: "Wait and see", ok: false, harm: 25, pit: "adr", why: "Refractory anaphylaxis can kill quickly." }
        ] },
      { type: "choose", tag: "Observe", q: "A patient wants to go home 1 hour after recovering.", sec: "scenarios",
        teach: "Observe 6–12 hours (biphasic recurrence up to 5%); refer to allergy; written plan. Skin rash only after bee sting: antihistamine, observe 1–2 h; adrenaline at first ABC sign.",
        options: [
          { t: "Explain the biphasic risk, observe at least 6 hours, refer to allergy and give a written plan", ok: true, why: "Recurrence occurs in up to 5%.", ref: "anaphylaxis-adult chapter" },
          { t: "Discharge at 1 hour", ok: false, harm: 20, pit: "after", why: "Biphasic reactions occur." },
          { t: "Discharge with antihistamines only", ok: false, harm: 15, pit: "after", why: "No plan or allergy referral." },
          { t: "Observe overnight only if the rash returns", ok: false, harm: 15, pit: "after", why: "Observation is needed regardless." }
        ] }
    ],
    debrief: `<ul><li><b>Adrenaline 0.5 mL of 1 mg/mL (0.5 mg) IM anterolateral thigh</b>, repeat every 5 min — before antihistamines or steroids.</li>
      <li>Never 1 mg/mL IV push; 5 mL is a tenfold error.</li>
      <li>Lie flat, legs up; oxygen; 500–1000 mL fluid; salbutamol. Refractory: infusion; glucagon if on beta-blocker.</li>
      <li>Observe 6–12 h; allergy referral; adrenaline drawn up at every antivenom and vaccine session.</li></ul>`
  });
})();
