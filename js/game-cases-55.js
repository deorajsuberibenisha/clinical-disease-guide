/* Clinical Quest cases, set 55 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   hypertension, heart failure, stroke, fainting and chest pain in children.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Hypertension in an adolescent ===================== */
  add({
    id: "htn-teen-thimphu-school", chapter: "htn-child", chapterTitle: "Hypertension — Children & Adolescents",
    title: "The school screening number", teaser: "A heavy 14-year-old girl had a high blood pressure at school screening. Today it is 144/94 — again. In a teenager it is usually her weight, but the cuff, the cause and the choice of drug all matter.", specialty: "Paediatrics", hue: 0, level: 3, diff: 3, band: 3,
    badge: "Right Cuff, Right Cause", diagnosis: "Stage 2 hypertension in an obese adolescent",
    patient: "Girl, 14 years, 78 kg", setting: "District hospital paediatric OPD, Punakha",
    vitals: { BP: "144/94", Pulse: "88", BMI: "31", Urine: "No protein" }, start: 55, target: 145,
    objectives: [
      { t: "Measure correctly and stage by AAP 2017", stages: [3] },
      { t: "Lifestyle plus a suitable first drug", stages: [4] },
      { t: "Lower severe hypertension safely", stages: [6] }
    ],
    pitfalls: [
      { id: "wrong-cuff", t: "Wrong cuff size." },
      { id: "acei-girl", t: "ACE inhibitor in a girl without counselling." },
      { id: "fast-fall", t: "Lowering severe BP too fast." }
    ],
    intro: "<p>A 14-year-old (78 kg) had a raised BP at school screening. Today, with a <b>large cuff</b> on the right arm, seated: <b>144/94</b>. It was 146/92 and 142/94 on two earlier visits.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Diet, activity, screen time", a: "<b>Packet noodles and chips daily; 5 hours of screens; little exercise.</b>", k: "key", why: "Lifestyle targets.", sec: "manage" },
        { t: "Snoring", a: "<b>Loud snoring.</b>", k: "key", why: "Sleep apnoea in obesity.", sec: "manage" },
        { t: "Headaches, vision, kidney history, drugs", a: "None.", k: "key", why: "Symptoms and secondary causes.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Cuff size", a: "<b>Bladder ≥ 40% of arm circumference, 80–100% of length.</b>", k: "key", why: "A small cuff falsely raises BP.", sec: "glance" },
        { t: "Femoral pulses, leg BP", a: "Normal; no delay.", k: "key", why: "Excludes coarctation.", sec: "glance" },
        { t: "Fundi", a: "Normal.", k: "ok", why: "Organ damage.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Urine, creatinine, electrolytes", tier: 2, tat: 60, a: "<b>Normal.</b>", k: "key", why: "Kidney cause.", sec: "glance" },
        { t: "Lipids, glucose", tier: 2, tat: 60, a: "Borderline lipids.", k: "ok", why: "Obesity-related risk.", sec: "manage" },
        { t: "Echo", tier: 3, tat: 1440, a: "No LV hypertrophy.", k: "ok", why: "Organ damage.", sec: "manage" }
      ] },
      { type: "choose", tag: "Stage", q: "14 years, 144/94 on 3 visits, correct cuff.", sec: "glance",
        teach: "AAP 2017: at 13 and over, hypertension is ≥ 130/80; stage 2 is ≥ 140/90 (or ≥ 95th + 12 mmHg under 13). Confirm with the right cuff on the right arm, seated. In teenagers obesity-related primary hypertension is commonest.",
        options: [
          { t: "Stage 2 hypertension (≥ 140/90 at age 13+), likely obesity-related primary", ok: true, why: "Three visits, correct cuff, no secondary clue.", ref: "AAP 2017" },
          { t: "Normal for her size", ok: false, harm: 20, why: "≥ 140/90 is stage 2 at any adolescent size." },
          { t: "White-coat — ignore", ok: false, harm: 15, why: "Confirmed on three visits." },
          { t: "Recheck with a small cuff", ok: false, harm: 10, pit: "wrong-cuff", why: "A small cuff overestimates BP." }
        ] },
      { type: "choose", tag: "Treat", q: "Plan?", sec: "manage", heal: 15,
        teach: "Lifestyle for all: less salt, DASH-style diet, 60 minutes of activity, screens under 2 h, treat sleep apnoea. Drugs if stage 2 without a modifiable cause, symptoms, organ damage, CKD or diabetes: amlodipine, ACE inhibitor/ARB or thiazide. ACE inhibitors and ARBs harm the fetus — in girls of child-bearing potential prefer amlodipine (≥ 6 y: 2.5 mg once daily). Target < 130/80.",
        options: [
          { t: "Lifestyle plan + amlodipine 2.5 mg daily; sleep study referral; target < 130/80", ok: true, why: "Stage 2 needs a drug; amlodipine suits a teenage girl.", ref: "AAP 2017; chapter" },
          { t: "Enalapril without pregnancy counselling", ok: false, harm: 15, pit: "acei-girl", why: "ACE inhibitors harm the fetus." },
          { t: "Amlodipine 25 mg daily", ok: false, harm: 30, why: "A tenfold error — start 2.5 mg." },
          { t: "Lifestyle only, review in a year", ok: false, harm: 15, why: "Stage 2 merits drug treatment." }
        ] },
      { type: "choose", tag: "Why?", q: "Why look harder for a cause in a younger child?", sec: "patho",
        teach: "The younger the child and the higher the pressure, the more likely a kidney, heart or hormone cause (renal scarring, glomerulonephritis, renovascular disease, coarctation).",
        options: [
          { t: "Young children with high BP more often have kidney, heart or hormone causes", ok: true, why: "Teenagers more often have primary hypertension.", ref: "AAP 2017" },
          { t: "Young children don't get secondary causes", ok: false, why: "The opposite is true in young children." },
          { t: "BP tables don't apply to young children", ok: false, why: "Percentiles are used under 13." },
          { t: "Obesity is the only cause", ok: false, why: "Secondary causes matter in the young." }
        ] },
      { type: "choose", tag: "Emergency", scene: "<p><b>Another teenager</b> arrives with BP 190/120, severe headache, vomiting and a seizure.</p>", q: "How fast to lower it?", sec: "manage",
        teach: "Encephalopathy, seizures or heart failure: IV labetalol (0.2–1 mg/kg, max 40 mg) or hydralazine (0.1–0.2 mg/kg); reduce BP by no more than 25% of the planned fall in the first 8 hours, then to target over 12–24 h — a faster fall causes blindness, stroke or kidney injury.",
        options: [
          { t: "IV labetalol or hydralazine; lower by ≤ 25% of the planned fall in 8 h; HDU/PICU monitoring", ok: true, why: "Slow controlled fall protects the brain.", ref: "AAP 2017" },
          { t: "Bring BP to normal within an hour", ok: false, harm: 30, pit: "fast-fall", why: "Too fast a fall causes blindness or stroke." },
          { t: "IV labetalol 400 mg bolus", ok: false, harm: 30, why: "A tenfold error — 0.2–1 mg/kg, max 40 mg." },
          { t: "Oral amlodipine and review tomorrow", ok: false, harm: 25, why: "Emergency needs IV treatment and monitoring." }
        ] }
    ],
    debrief: `<ul><li><b>Measure right:</b> correct cuff, right arm, seated; confirm on 3 visits.</li>
      <li><b>AAP 2017:</b> ≥ 13 y: ≥ 130/80 is hypertension; ≥ 140/90 is stage 2.</li>
      <li><b>Lifestyle for all;</b> drugs for stage 2: amlodipine preferred in girls (ACEi/ARB harm the fetus).</li>
      <li><b>Emergency:</b> IV labetalol/hydralazine; ≤ 25% of planned fall in 8 h.</li></ul>`
  });

  /* ===================== 2. Heart failure in an infant ===================== */
  add({
    id: "hf-infant-sweaty-feeds", chapter: "hf-child", chapterTitle: "Heart Failure — Children",
    title: "Sweats when she feeds", teaser: "A 6-week-old feeds for only a few minutes, sweats on her forehead and has barely gained weight. Her breathing is fast and her liver is low. In babies, heart failure looks like a feeding problem.", specialty: "Paediatrics", hue: 350, level: 3, diff: 3, band: 3,
    badge: "Feeding Trouble Is Heart Trouble", diagnosis: "Heart failure in infancy (probable left-to-right shunt)",
    patient: "Baby girl, 6 weeks, 4 kg", setting: "District hospital, Tsirang",
    vitals: { HR: "176", RR: "68", SpO2: "95%", Temp: "36.8 °C" }, start: 45, target: 145,
    objectives: [
      { t: "Recognise heart failure in an infant", stages: [3] },
      { t: "Stabilise with oxygen, feeds and a weight-based diuretic", stages: [4] },
      { t: "Refer for echo; leave specialist drugs to specialists", stages: [6] }
    ],
    pitfalls: [
      { id: "call-feeding", t: "Calling it a feeding problem." },
      { id: "dose-error", t: "Diuretic dose errors." },
      { id: "start-digoxin", t: "Starting digoxin or ACE inhibitor without a specialist." }
    ],
    intro: "<p>A 6-week-old (4 kg; birth weight 3.4 kg) <b>tires after a few minutes of feeding</b>, <b>sweats on her forehead</b> during feeds and has gained little weight.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Feeding", a: "<b>Short feeds, stops breathless, sweats.</b>", k: "key", why: "Feeding is the infant's exercise test.", sec: "glance" },
        { t: "Weight gain", a: "<b>0.6 kg in 6 weeks.</b>", k: "key", why: "Poor weight gain.", sec: "glance" },
        { t: "Cough, fever", a: "None.", k: "ok", why: "Pneumonia mimic.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Breathing", a: "<b>RR 68, mild recession.</b>", k: "key", why: "Tachypnoea.", sec: "glance" },
        { t: "Liver", a: "<b>3 cm below the costal margin.</b>", k: "key", why: "Hepatomegaly = venous congestion.", sec: "glance" },
        { t: "Heart", a: "<b>Loud pansystolic murmur at the left sternal edge.</b>", k: "key", why: "Probable VSD.", sec: "patho" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Chest X-ray", tier: 2, tat: 30, a: "<b>Cardiomegaly, plethoric lungs.</b>", k: "key", why: "Shunt.", sec: "invest" },
        { t: "Hb, glucose", tier: 1, tat: 10, a: "Hb 11; glucose 4.8.", k: "ok", why: "Anaemia, hypoglycaemia.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Sweaty short feeds, poor gain, RR 68, liver 3 cm, murmur.", sec: "glance",
        teach: "In a baby heart failure looks like feeding trouble: poor feeding, sweating with feeds, poor weight gain, tachypnoea and a large liver. The cause is usually congenital heart disease (left-to-right shunts: VSD, PDA, AVSD).",
        options: [
          { t: "Heart failure, most likely from congenital heart disease (shunt)", ok: true, why: "Classic infant picture with murmur and liver.", ref: "Bhutan STG; chapter" },
          { t: "Feeding problem — change formula", ok: false, harm: 25, pit: "call-feeding", why: "Sweating, tachypnoea and a big liver mean heart failure." },
          { t: "Bronchiolitis", ok: false, harm: 15, why: "No coryza; murmur and liver point to the heart." },
          { t: "Normal — babies breathe fast", ok: false, harm: 25, why: "RR 68 with poor growth is not normal." }
        ] },
      { type: "choose", tag: "Stabilise", q: "4 kg. Orders?", sec: "manage", heal: 15,
        teach: "Propped up, oxygen to keep SpO₂ ≥ 92%, small frequent feeds or NG feeds if tiring, treat hypoglycaemia; hydrochlorothiazide 1–2 mg/kg per dose once or twice daily (Bhutan STG; Harriet Lane caps the total near 2 mg/kg/day) — 4 kg → 4–8 mg per dose, about 8 mg a day in total; refer for echo.",
        options: [
          { t: "Propped up, oxygen to SpO₂ ≥ 92%, NG feeds if tiring, hydrochlorothiazide 4–8 mg once or twice daily, refer", ok: true, why: "STG first-line stabilisation.", ref: "Bhutan STG" },
          { t: "Hydrochlorothiazide 40 mg twice daily", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 1–2 mg/kg is 4–8 mg." },
          { t: "Stop feeds to rest the heart", ok: false, harm: 25, why: "Continue feeds, NG if needed." },
          { t: "IV fluid bolus 20 mL/kg", ok: false, harm: 25, why: "A fluid bolus worsens congestion." }
        ] },
      { type: "choose", tag: "Why?", q: "How does a VSD cause heart failure?", sec: "patho",
        teach: "In infants, left-to-right shunts (VSD, PDA, AVSD) flood the lungs with blood and cause volume overload of the heart; the heart works harder than it can sustain.",
        options: [
          { t: "Blood shunts left to right, flooding the lungs and overloading the heart", ok: true, why: "Explains tachypnoea, sweating and the big liver.", ref: "Chapter" },
          { t: "Blood flows right to left, making her blue", ok: false, why: "A VSD shunts left to right; she is pink." },
          { t: "Breast milk is too heavy", ok: false, why: "The cause is the shunt, not the milk." },
          { t: "Infection damages the heart", ok: false, why: "Shunt physiology explains it, not infection." }
        ] },
      { type: "choose", tag: "Specialist", q: "A relative asks you to 'start digoxin like the last baby'.", sec: "manage",
        teach: "Do not start digoxin, ACE inhibitors or beta-blockers in a child without specialist input: powerful, weight-sensitive, dangerous in wrong doses. Stabilise (ABC, oxygen, diuretic) and refer for echo and definitive care (close the shunt).",
        options: [
          { t: "Not without a specialist — stabilise and refer for echo and definitive care", ok: true, why: "Specialist-initiated drugs only.", ref: "Chapter" },
          { t: "Start digoxin now", ok: false, harm: 25, pit: "start-digoxin", why: "Dangerous without specialist dosing." },
          { t: "Start captopril and carvedilol", ok: false, harm: 25, pit: "start-digoxin", why: "Specialist-initiated drugs." },
          { t: "No referral — manage at district", ok: false, harm: 20, why: "Needs echo and definitive care." }
        ] }
    ],
    debrief: `<ul><li><b>Infant heart failure:</b> poor feeding, sweating, poor gain, tachypnoea, big liver.</li>
      <li><b>Stabilise:</b> propped up, O₂ ≥ 92%, NG feeds, hydrochlorothiazide 1–2 mg/kg OD/BD (STG).</li>
      <li><b>No digoxin, ACEi or β-blocker</b> without a specialist.</li>
      <li><b>Refer</b> for echo; treat the cause.</li></ul>`
  });

  /* ===================== 3. Stroke in a child ===================== */
  add({
    id: "stroke-child-varicella", chapter: "stroke-child", chapterTitle: "Stroke — Children & Neonates",
    title: "Sudden weakness at six", teaser: "A 6-year-old suddenly can't lift his right arm or speak clearly. He had chickenpox three months ago. Nobody expects a stroke in a child — so it's diagnosed late.", specialty: "Paediatrics", hue: 260, level: 3, diff: 3, band: 3,
    badge: "Children Have Strokes Too", diagnosis: "Arterial ischaemic stroke (probable post-varicella arteriopathy)",
    patient: "Boy, 6 years, 20 kg", setting: "District hospital, Samdrup Jongkhar",
    vitals: { HR: "104", BP: "104/66", SpO2: "97%", Glucose: "5.6 mmol/L" }, start: 45, target: 145,
    objectives: [
      { t: "Recognise stroke and exclude mimics", stages: [3] },
      { t: "Neuroprotection and urgent imaging/referral", stages: [4] },
      { t: "Aspirin by weight after haemorrhage is excluded", stages: [6] }
    ],
    pitfalls: [
      { id: "call-todd", t: "Calling it Todd's paresis without a seizure." },
      { id: "lower-bp", t: "Lowering BP acutely." },
      { id: "dose-error", t: "Aspirin dose errors." }
    ],
    intro: "<p>A 6-year-old (20 kg) was playing when he <b>suddenly could not lift his right arm</b> and his speech became slurred, 2 hours ago. <b>Chickenpox 3 months ago.</b></p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Time last seen well", a: "<b>2 hours ago.</b>", k: "key", why: "Timing matters for treatment.", sec: "manage" },
        { t: "Seizure before the weakness", a: "<b>No.</b>", k: "key", why: "Todd's paresis follows seizures.", sec: "presentation" },
        { t: "Recent infection", a: "<b>Chickenpox 3 months ago.</b>", k: "key", why: "Post-varicella arteriopathy.", sec: "patho" },
        { t: "Heart disease, sickle cell", a: "None.", k: "ok", why: "Other causes.", sec: "patho" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Neurology", a: "<b>Right arm and face weakness; expressive dysphasia.</b>", k: "key", why: "Left hemisphere deficit.", sec: "presentation" },
        { t: "Consciousness, temperature", a: "Alert; afebrile.", k: "ok", why: "Encephalitis mimic.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Glucose", tier: 1, tat: 2, a: "<b>5.6 mmol/L.</b>", k: "key", why: "Hypoglycaemia is a mimic.", sec: "manage" },
        { t: "CT head (referral)", tier: 3, tat: 180, a: "<b>No haemorrhage.</b>", k: "key", why: "Exclude bleeding before aspirin.", sec: "manage" }
      ] },
      { type: "choose", tag: "Recognise", q: "Sudden persisting right weakness and dysphasia; no seizure; glucose normal.", sec: "glance",
        teach: "A child with sudden weakness, speech loss or a focal seizure with persisting weakness needs urgent brain imaging, like an adult. Mimics (migraine, Todd's paresis, Bell's palsy, encephalitis, hypoglycaemia) are common, but a persisting focal deficit always needs imaging.",
        options: [
          { t: "Suspected arterial ischaemic stroke — urgent imaging", ok: true, why: "Persisting focal deficit in a child.", ref: "AHA/ASA 2026" },
          { t: "Todd's paresis — observe", ok: false, harm: 25, pit: "call-todd", why: "There was no seizure before the weakness." },
          { t: "Bell's palsy", ok: false, harm: 20, why: "Arm weakness and dysphasia are not Bell's palsy." },
          { t: "Functional weakness", ok: false, harm: 25, why: "Persisting deficit needs imaging." }
        ] },
      { type: "choose", tag: "First steps", q: "While arranging imaging and transfer?", sec: "manage", heal: 15,
        teach: "ABC, glucose, treat seizures, keep temperature normal, oxygen if SpO₂ < 94%, isotonic fluids, maintain normal BP for age (do not lower acutely); note time last seen well; contact paediatric neurology / JDWNRH.",
        options: [
          { t: "ABC, normal glucose and temperature, isotonic fluids, don't lower BP, urgent transfer to JDWNRH", ok: true, why: "Protects the threatened brain.", ref: "AHA/ASA 2026; chapter" },
          { t: "Lower BP to protect the brain", ok: false, harm: 20, pit: "lower-bp", why: "Keep normal BP for age; lowering harms." },
          { t: "Hypotonic fluids", ok: false, harm: 15, why: "Use isotonic fluids in stroke." },
          { t: "Send home to see if it improves", ok: false, harm: 30, why: "He needs urgent imaging, not home." }
        ] },
      { type: "choose", tag: "Why?", q: "Why did chickenpox matter?", sec: "patho",
        teach: "In children, atherosclerosis plays almost no role; causes are arteriopathy (often post-varicella), heart disease, blood disorders, dissection. A cause is found in most children if looked for.",
        options: [
          { t: "Post-varicella arteriopathy can narrow a brain artery months later", ok: true, why: "Explains looking for a cause.", ref: "AHA/ASA 2026" },
          { t: "Atherosclerosis from chickenpox", ok: false, why: "Atherosclerosis plays almost no role in children." },
          { t: "Chickenpox doesn't relate", ok: false, why: "It is a recognised cause." },
          { t: "Viral brain infection now", ok: false, why: "He is afebrile and alert." }
        ] },
      { type: "choose", tag: "Aspirin", q: "CT: no haemorrhage. 20 kg. Antithrombotic?", sec: "manage",
        teach: "Aspirin 3–5 mg/kg/day once haemorrhage is excluded (RCPCH: 5 mg/kg acutely, max 300 mg, then 1 mg/kg/day, usually ≥ 2 years). 20 kg → 100 mg acutely, then 20 mg daily. Avoid aspirin with active varicella or influenza (Reye's); thrombolysis only in specialist centres.",
        options: [
          { t: "Aspirin 100 mg (5 mg/kg) now, then about 20 mg daily; specialist follow-up", ok: true, why: "Weight-based after haemorrhage excluded.", ref: "RCPCH; AHA/ASA 2026" },
          { t: "Aspirin 1,000 mg", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — 5 mg/kg is 100 mg." },
          { t: "Aspirin before the CT", ok: false, harm: 25, why: "Exclude haemorrhage first." },
          { t: "Alteplase at the district hospital", ok: false, harm: 30, why: "Specialist paediatric centres only." }
        ] }
    ],
    debrief: `<ul><li><b>Children have strokes:</b> sudden weakness/speech loss → urgent imaging.</li>
      <li><b>Neuroprotect:</b> glucose, temperature, isotonic fluids; don't lower BP.</li>
      <li><b>Aspirin 5 mg/kg</b> (max 300) after haemorrhage excluded, then 1 mg/kg/day; avoid with active varicella/flu.</li>
      <li><b>Causes:</b> arteriopathy (post-varicella), heart disease, sickle cell, dissection.</li></ul>`
  });

  /* ===================== 4. Syncope in a child ===================== */
  add({
    id: "syncope-assembly-girl", chapter: "syncope-child", chapterTitle: "Fainting (syncope) in children and adolescents",
    title: "Fainted at morning assembly", teaser: "A 14-year-old fainted during a long school assembly, after skipping breakfast. She felt hot and dizzy first. One test is for every child who faints — and one story is not like hers.", specialty: "Paediatrics", hue: 210, level: 3, diff: 3, band: 3,
    badge: "Every Fainting Child Gets an ECG", diagnosis: "Vasovagal syncope",
    patient: "Girl, 14 years", setting: "District hospital emergency, Wangdue",
    vitals: { HR: "78", BP: "108/68", Glucose: "5.0 mmol/L", Hb: "10.8 g/dL" }, start: 55, target: 145,
    objectives: [
      { t: "Recognise reflex syncope", stages: [3] },
      { t: "ECG, Hb, and simple advice", stages: [4] },
      { t: "Spot red-flag syncope", stages: [6] }
    ],
    pitfalls: [
      { id: "no-ecg", t: "No ECG." },
      { id: "miss-red-flag", t: "Missing exercise syncope." },
      { id: "antiepileptic", t: "Treating a faint as epilepsy." }
    ],
    intro: "<p>A 14-year-old <b>fainted during a long morning assembly</b>. She had skipped breakfast. She felt hot, sweaty and dizzy before falling, and woke within a minute.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Prodrome", a: "<b>Hot, sweaty, vision greying, then down.</b>", k: "key", why: "Typical of a reflex faint.", sec: "presentation" },
        { t: "During exercise? Palpitations? Family sudden death?", a: "<b>No; no; no.</b>", k: "key", why: "Red flags for cardiac syncope.", sec: "glance" },
        { t: "Periods", a: "<b>Heavy.</b>", k: "key", why: "Anaemia contributes.", sec: "glance" },
        { t: "Jerks, tongue bite, confusion", a: "A few jerks; no confusion.", k: "ok", why: "Brief jerks are common in faints.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Heart", a: "Normal; no murmur.", k: "key", why: "Structural heart disease.", sec: "glance" },
        { t: "Lying and standing BP", a: "No significant drop.", k: "ok", why: "Orthostatic hypotension.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "12-lead ECG", tier: 1, tat: 10, a: "<b>Normal; QTc normal.</b>", k: "key", why: "ECG for every child at least once.", sec: "glance" },
        { t: "Hb", tier: 1, tat: 10, a: "<b>10.8 g/dL.</b>", k: "key", why: "Heavy periods.", sec: "manage" },
        { t: "EEG", tier: 3, tat: 1440, a: "Not indicated.", k: "low", why: "A faint is not epilepsy.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Standing, no breakfast, prodrome, quick recovery, normal ECG.", sec: "glance",
        teach: "About 15% of children faint before the end of adolescence; most is vasovagal or orthostatic. ECG in every child at least once. Red flags: syncope during exercise, lying down, without prodrome, with palpitations or chest pain, family history of sudden death.",
        options: [
          { t: "Vasovagal (reflex) syncope, with anaemia contributing", ok: true, why: "Trigger, prodrome, recovery, normal ECG.", ref: "RCH" },
          { t: "Epileptic seizure — start valproate", ok: false, harm: 25, pit: "antiepileptic", why: "Brief jerks occur in faints." },
          { t: "Cardiac syncope", ok: false, harm: 5, why: "No red flags; ECG normal." },
          { t: "Hypoglycaemia", ok: false, why: "Her glucose was normal at 5.0." }
        ] },
      { type: "choose", tag: "Advice", q: "Plan?", sec: "manage", heal: 15,
        teach: "Reflex syncope: explain; fluids 1.5–2 L/day, salt, regular meals; recognise warning signs — sit or lie, legs up; counter-pressure (cross legs, clench). Anaemia: treat the cause and give iron.",
        options: [
          { t: "Explain; fluids 1.5–2 L/day, salt, breakfast; lie down at warning signs; counter-pressure; iron and review periods", ok: true, why: "This prevents further faints.", ref: "RCH; chapter" },
          { t: "Ban her from school assemblies for ever", ok: false, harm: 5, why: "Advice and fluids are enough." },
          { t: "Admit for 3 days", ok: false, harm: 10, why: "Reflex syncope with normal ECG needs no admission." },
          { t: "No ECG needed next time either", ok: false, harm: 15, pit: "no-ecg", why: "Every child who faints gets an ECG." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does a vasovagal faint happen?", sec: "patho",
        teach: "Trigger + pooling of blood in the legs → reflex bradycardia and vasodilatation → brief cerebral hypoperfusion; recovery when flat.",
        options: [
          { t: "Blood pools in the legs, a reflex slows the heart and widens vessels, and the brain briefly lacks blood", ok: true, why: "Explains lying flat and fluids.", ref: "Chapter" },
          { t: "Brain electrical discharge", ok: false, why: "That describes a seizure, not a faint." },
          { t: "Heart rhythm disease", ok: false, why: "It is a reflex, not an arrhythmia." },
          { t: "Low oxygen in the room", ok: false, why: "The room air is fine; it's a reflex." }
        ] },
      { type: "choose", tag: "Another child", scene: "<p><b>A 13-year-old boy</b> collapsed suddenly while running at football, with no warning. His uncle died suddenly at 30.</p>", q: "Plan?", sec: "manage",
        teach: "Red flags: syncope during exercise, without prodrome, family history of sudden death → ECG, cardiology review; no competitive sport and no swimming alone until review.",
        options: [
          { t: "ECG, urgent cardiology referral; no competitive sport or swimming alone until reviewed", ok: true, why: "Exercise syncope with family sudden death is a red flag.", ref: "RCH" },
          { t: "Vasovagal — fluids and salt", ok: false, harm: 30, pit: "miss-red-flag", why: "Exercise syncope is cardiac until proven otherwise." },
          { t: "Back to football tomorrow", ok: false, harm: 30, pit: "miss-red-flag", why: "There is a risk of sudden death." },
          { t: "Reassure; ECG not needed", ok: false, harm: 25, pit: "no-ecg", why: "ECG for every faint, especially this one." }
        ] }
    ],
    debrief: `<ul><li><b>Most faints</b> are vasovagal or orthostatic; ECG for every child at least once.</li>
      <li><b>Red flags:</b> during exercise, lying down, no prodrome, palpitations/chest pain, family sudden death.</li>
      <li><b>Advice:</b> fluids 1.5–2 L, salt, meals, lie down, counter-pressure; check Hb in girls with heavy periods.</li>
      <li><b>Red flags</b> → cardiology; no sport or swimming alone until reviewed.</li></ul>`
  });

  /* ===================== 5. Chest pain in a child ===================== */
  add({
    id: "chest-pain-load-boy", chapter: "chest-pain-child", chapterTitle: "Chest pain in children",
    title: "Is it his heart?", teaser: "A 13-year-old who carries firewood every evening has a sore chest. His mother is terrified it's his heart. Cardiac causes are about 1% — but you have to know which 1%.", specialty: "Paediatrics", hue: 30, level: 3, diff: 3, band: 3,
    badge: "Name the Benign Cause", diagnosis: "Costochondritis (chest-wall pain)",
    patient: "Boy, 13 years, 40 kg", setting: "District hospital OPD, Trongsa",
    vitals: { HR: "84", RR: "16", SpO2: "99%", BP: "108/68" }, start: 55, target: 145,
    objectives: [
      { t: "Recognise chest-wall pain and screen for red flags", stages: [3] },
      { t: "Analgesia by weight and clear reassurance", stages: [4] },
      { t: "Recognise a cardiac red-flag story", stages: [6] }
    ],
    pitfalls: [
      { id: "over-investigate", t: "Over-investigating benign pain." },
      { id: "dose-error", t: "Ibuprofen dose errors." },
      { id: "miss-exertional", t: "Missing exertional pain with syncope." }
    ],
    intro: "<p>A 13-year-old (40 kg) has had <b>left chest pain for a week</b>. He carries firewood daily. His mother fears his heart.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Character", a: "<b>Sharp, worse on twisting and pressing.</b>", k: "key", why: "Musculoskeletal pattern.", sec: "presentation" },
        { t: "With exercise? Fainting? Palpitations?", a: "<b>No; no; no.</b>", k: "key", why: "Cardiac red flags absent.", sec: "glance" },
        { t: "Recent viral illness", a: "None.", k: "key", why: "Myopericarditis.", sec: "presentation" },
        { t: "Family history", a: "No sudden deaths.", k: "ok", why: "Inherited heart disease.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Chest wall", a: "<b>Tender over the 3rd–4th left costochondral junctions; reproduces the pain.</b>", k: "key", why: "Costochondritis.", sec: "presentation" },
        { t: "Heart and lungs", a: "Normal.", k: "key", why: "No signs of distress.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ECG", tier: 1, tat: 10, a: "<b>Normal.</b>", k: "key", why: "Available at all districts; reassures.", sec: "glance" },
        { t: "Troponin and echo", tier: 3, tat: 1440, a: "Not indicated.", k: "low", why: "Only with risk factors.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Reproducible chest-wall tenderness, no red flags.", sec: "glance",
        teach: "Cardiac causes account for as few as 1% of children with chest pain. Commonest: musculoskeletal/costochondritis, precordial catch, respiratory infection or asthma, reflux, anxiety. Investigate only with risk factors (exertion, syncope).",
        options: [
          { t: "Costochondritis (chest-wall pain) — no cardiac red flags", ok: true, why: "Reproducible tenderness with no red flags.", ref: "RCH" },
          { t: "Angina — refer to cardiology", ok: false, harm: 15, pit: "over-investigate", why: "No exertional pain or risk factors." },
          { t: "Pericarditis", ok: false, harm: 5, why: "No viral illness; ECG normal." },
          { t: "Anxiety only", ok: false, why: "Tenderness reproduces the pain." }
        ] },
      { type: "choose", tag: "Treat", q: "40 kg. Plan?", sec: "manage", heal: 15,
        teach: "Simple analgesia: ibuprofen 10 mg/kg 8-hourly (40 kg → 400 mg) or paracetamol 15 mg/kg; reassure clearly and name the benign cause.",
        options: [
          { t: "Ibuprofen 400 mg 8-hourly with food; name the benign cause; return if red flags", ok: true, why: "Analgesia plus clear reassurance.", ref: "RCH" },
          { t: "Ibuprofen 4 g 8-hourly", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 400 mg." },
          { t: "Echo, troponin and Holter for reassurance", ok: false, harm: 10, pit: "over-investigate", why: "Investigate only with risk factors." },
          { t: "Stop all physical activity for a year", ok: false, harm: 10, why: "Benign pain needs reassurance, not rest." }
        ] },
      { type: "choose", tag: "Why?", q: "Why is 'precordial catch' harmless?", sec: "patho",
        teach: "Precordial catch: sudden sharp left-sided pain at rest, worse on breathing in, lasting seconds to minutes, with no signs — benign.",
        options: [
          { t: "Brief sharp pain at rest with no signs — a benign chest-wall phenomenon", ok: true, why: "Naming it reassures the family.", ref: "Chapter" },
          { t: "It is early heart disease", ok: false, why: "Precordial catch is benign." },
          { t: "It needs an echo", ok: false, why: "With no signs, reassure instead." },
          { t: "It is lung collapse", ok: false, why: "It is benign chest-wall pain." }
        ] },
      { type: "choose", tag: "Another child", scene: "<p><b>A 12-year-old</b> gets chest pain while running and fainted once during a race.</p>", q: "Plan?", sec: "manage",
        teach: "Red flags: exertional pain, syncope, palpitations, abnormal signs — ECG and referral to paediatrics/cardiology; no competitive sport meanwhile.",
        options: [
          { t: "ECG and urgent paediatric/cardiology referral; no competitive sport meanwhile", ok: true, why: "Exertional pain plus syncope is a red flag.", ref: "RCH" },
          { t: "Costochondritis — ibuprofen", ok: false, harm: 30, pit: "miss-exertional", why: "Exertional pain with syncope suggests a cardiac cause." },
          { t: "Reassure and continue racing", ok: false, harm: 30, pit: "miss-exertional", why: "Risk of sudden cardiac death." },
          { t: "Omeprazole for reflux", ok: false, harm: 20, pit: "miss-exertional", why: "Red flags need cardiac assessment." }
        ] }
    ],
    debrief: `<ul><li><b>~1% cardiac;</b> commonest: chest wall, precordial catch, respiratory, reflux, anxiety.</li>
      <li><b>Red flags:</b> exertional pain, syncope, palpitations, abnormal signs, family history.</li>
      <li><b>Ibuprofen 10 mg/kg 8-hourly</b> or paracetamol 15 mg/kg; name the benign cause.</li>
      <li><b>Red flags</b> → ECG and cardiology.</li></ul>`
  });
})();
