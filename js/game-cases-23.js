/* Clinical Quest cases, set 23 (17 Dec 2026): first Resident-band (band 4, diff 4) set —
   decompensated alcohol-related cirrhosis with SBP, diabetic kidney disease, diabetic foot osteomyelitis,
   subacute endocarditis on rheumatic mitral disease, amoebic liver abscess.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Decompensated cirrhosis with SBP ===================== */
  add({
    id: "cirrhosis-sbp-ara", chapter: "cirrhosis-adult", chapterTitle: "Liver Cirrhosis & Alcohol-related Liver Disease — Adults",
    title: "Twenty years of ara", teaser: "A farmer with a tense belly, yellow eyes and a flap. Bhutan's leading killer — and the tap comes before everything.", specialty: "Medicine", hue: 40, level: 4, diff: 4, band: 4,
    badge: "Tap Before Anything", diagnosis: "Decompensated alcohol-related cirrhosis (Child-Pugh C) with SBP and hepatic encephalopathy",
    patient: "Man, 48 years, 60 kg, farmer", setting: "Mongar regional referral hospital, medical ward",
    vitals: { BP: "98/60", Pulse: "102", Temp: "37.8 °C", SpO2: "96%" }, start: 50, target: 90,
    decay: { grace: 95, every: 15, drop: 5, why: "Untreated SBP progressed towards kidney failure and deeper encephalopathy." },
    objectives: [
      { t: "Recognise decompensated cirrhosis and tap the ascites first", stages: [3, 4] },
      { t: "Treat SBP with antibiotic and albumin at the right dose, and pause diuretics", stages: [5, 6] },
      { t: "Treat encephalopathy by its trigger and lactulose", stages: [7] },
      { t: "Manage a variceal bleed correctly", stages: [9] },
      { t: "Plan ascites, prophylaxis and the lifelong basics", stages: [10, 11, 12] }
    ],
    pitfalls: [
      { id: "no-tap", t: "Delaying the diagnostic tap or giving FFP/platelets first." },
      { id: "no-albumin", t: "Antibiotics for SBP without albumin." },
      { id: "liberal-transfusion", t: "Transfusing a variceal bleed to a high Hb or correcting INR with FFP." },
      { id: "protein-restrict", t: "Restricting protein in cirrhosis." },
      { id: "harmful-drug", t: "NSAIDs, benzodiazepines or opioids in decompensated cirrhosis." },
      { id: "dose-error", t: "Albumin, terlipressin or diuretic dose errors." }
    ],
    intro: "<p>A 48-year-old farmer who has drunk <b>ara every day for 20 years</b> comes with a <b>tense, swollen abdomen</b>, yellow eyes and mild confusion. His wife says he has been sleeping all day and awake at night.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "Alcohol: how much, last drink?", a: "<b>About 1 litre of ara daily; last drink 2 days ago.</b>", k: "key", why: "Cause, and the timing of withdrawal.", sec: "overview" },
        { t: "Vomiting blood, black stools?", a: "<b>No.</b>", k: "key", why: "GI bleeding is a common trigger of encephalopathy.", sec: "presentation" },
        { t: "Fever, abdominal pain?", a: "<b>Mild fever and a dull ache over the swelling.</b>", k: "key", why: "Fever and pain with ascites mean SBP until the tap proves otherwise.", sec: "presentation" },
        { t: "Constipation, sedatives, painkillers?", a: "No stool for 3 days; took diclofenac for back pain.", k: "key", why: "Constipation is an encephalopathy trigger; NSAIDs cause AKI and bleeding.", sec: "manage" },
        { t: "Hepatitis B or C tests ever?", a: "Never tested.", k: "ok", why: "Everyone with liver disease needs HBsAg and anti-HCV.", sec: "invest" },
        { t: "Urine output", a: "Less than usual.", k: "ok", why: "Falling urine output warns of AKI or hepatorenal syndrome.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Jaundice, spider naevi, palmar erythema, flap", a: "<b>Jaundiced; 8 spider naevi; palmar erythema; asterixis present.</b>", k: "key", why: "Stigmata of chronic liver disease; the flap means encephalopathy.", sec: "presentation" },
        { t: "Abdomen", a: "<b>Tense ascites, shifting dullness, mild diffuse tenderness, spleen tip palpable.</b>", k: "key", why: "Ascites with tenderness; splenomegaly means portal hypertension.", sec: "presentation" },
        { t: "Mental state", a: "Disoriented to time, drowsy but rousable.", k: "key", why: "West Haven grade 2 encephalopathy.", sec: "presentation" },
        { t: "Rectal examination", a: "Hard stool; no melaena.", k: "ok", why: "Constipation trigger; excludes hidden bleeding.", sec: "manage" }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "LFT, INR, creatinine, sodium, potassium, glucose, FBC", tier: 2, tat: 60, a: "<b>Bilirubin 4.1 mg/dL, albumin 2.6 g/dL, INR 1.9, Na 129, creatinine 1.3, K 3.4, platelets 78.</b>", k: "key", why: "Child-Pugh and MELD-Na; kidney and electrolyte triggers.", sec: "invest" },
        { t: "Diagnostic paracentesis: cell count, albumin, protein, culture in blood-culture bottles", tier: 2, tat: 60, a: "<b>Neutrophils 400/mm³; SAAG 1.6; protein 1.1 g/dL.</b>", k: "key", why: "Neutrophils ≥250 = SBP; SAAG ≥1.1 = portal hypertension.", sec: "invest" },
        { t: "Ultrasound with Doppler", tier: 2, tat: 30, a: "Shrunken nodular liver, splenomegaly, ascites, patent portal vein, no mass.", k: "ok", why: "Confirms cirrhosis, excludes portal vein thrombosis and mass.", sec: "invest" },
        { t: "HBsAg, anti-HCV", tier: 2, tat: 60, a: "Negative.", k: "ok", why: "Treatable viral causes.", sec: "invest" },
        { t: "FFP and platelets before the tap", tier: 2, tat: 30, a: "—", k: "harm", why: "Not recommended: paracentesis is safe despite high INR and low platelets.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Jaundice, ascites, flap, bilirubin 4.1, albumin 2.6, INR 1.9, Na 129. What is the picture?", sec: "staging",
        teach: "Decompensated cirrhosis = ascites, variceal bleeding, encephalopathy or jaundice; median survival about 2 years. Bilirubin 4.1, albumin 2.6, INR 1.9, moderate ascites and grade 2 encephalopathy = Child-Pugh C (11); MELD-Na about 25.",
        options: [
          { t: "Decompensated alcohol-related cirrhosis, Child-Pugh C, with grade 2 encephalopathy", ok: true, why: "Ascites, jaundice and encephalopathy with poor synthetic function.", ref: "EASL 2018; Baveno VII" },
          { t: "Compensated cirrhosis", ok: false, why: "Ascites, jaundice and encephalopathy are decompensating events." },
          { t: "Acute viral hepatitis", ok: false, why: "Long drinking history, stigmata, splenomegaly and a nodular liver." },
          { t: "Heart failure with ascites", ok: false, why: "SAAG is high but protein is low (under 2.5), pointing to cirrhosis rather than heart failure." }
        ] },
      { type: "choose", tag: "Tap first", q: "Why tap before anything else, and is the INR of 1.9 a problem?", sec: "invest",
        teach: "Diagnostic paracentesis for every new ascites, every admission, any fever, pain, encephalopathy or AKI. Safe in almost every patient: serious bleeding about 1 in 1,000; no FFP or platelets beforehand (avoid only in evident DIC or hyperfibrinolysis).",
        options: [
          { t: "Tap now without FFP: SBP is often silent and explains his confusion; the INR does not predict bleeding here", ok: true, why: "The tap is safe and changes management immediately.", ref: "EASL 2018; AASLD 2021" },
          { t: "Correct INR with FFP first", ok: false, harm: 15, pit: "no-tap", why: "Not recommended and delays diagnosis." },
          { t: "Treat empirically and skip the tap", ok: false, harm: 10, pit: "no-tap", why: "The tap confirms SBP and guides treatment duration." },
          { t: "Wait for platelets to rise above 100", ok: false, harm: 15, pit: "no-tap", why: "Platelets will not rise; low counts do not prevent the tap." }
        ] },
      { type: "choose", tag: "SBP", q: "Ascitic neutrophils 400/mm³. He weighs 60 kg. What treatment?", sec: "manage", heal: 20,
        teach: "SBP (neutrophils ≥250): ceftriaxone 1–2 g IV daily for 5–7 days, plus albumin 1.5 g/kg within 6 hours and 1 g/kg on day 3 — this prevents kidney failure and death. 60 kg: 90 g, then 60 g on day 3.",
        options: [
          { t: "Ceftriaxone 2 g IV daily for 5–7 days, albumin 90 g (1.5 g/kg) within 6 hours and 60 g (1 g/kg) on day 3", ok: true, why: "Antibiotic plus albumin reduces hepatorenal syndrome and death.", ref: "EASL 2018; Sort 1999" },
          { t: "Ceftriaxone alone", ok: false, harm: 15, pit: "no-albumin", why: "Without albumin, kidney failure and death are more likely." },
          { t: "Albumin 900 g", ok: false, harm: 20, pit: "dose-error", why: "Tenfold: 1.5 g/kg × 60 kg is 90 g." },
          { t: "Oral norfloxacin only", ok: false, harm: 15, why: "Norfloxacin is for prophylaxis after recovery, not treatment." }
        ] },
      { type: "choose", tag: "Diuretics", q: "He was on spironolactone and furosemide; creatinine 1.3 and BP 98/60. What now?", sec: "manage",
        teach: "In SBP stop diuretics if AKI and stop beta-blockers if hypotensive. Stop NSAIDs. Restart diuretics after recovery.",
        options: [
          { t: "Hold diuretics for now, stop diclofenac, watch creatinine and urine output", ok: true, why: "Protects the kidneys during infection.", ref: "EASL 2018" },
          { t: "Double the diuretics to shift the ascites", ok: false, harm: 15, why: "Diuretics in SBP with borderline kidneys precipitate AKI." },
          { t: "Continue diclofenac for the back pain", ok: false, harm: 15, pit: "harmful-drug", why: "NSAIDs cause AKI and bleeding in cirrhosis; paracetamol up to 2 g/day is safest." },
          { t: "Give IV furosemide 80 mg", ok: false, harm: 15, why: "Worsens volume depletion and kidney injury." }
        ] },
      { type: "choose", tag: "Encephalopathy", q: "How do you treat the confusion?", sec: "manage", heal: 10,
        teach: "Find and treat the trigger (90%): GI bleeding, infection (tap), constipation, dehydration, low K or Na, sedatives, alcohol withdrawal, AKI, hypoglycaemia. Lactulose 25–30 mL every 1–2 hours until stools pass, then titrate to 2–3 soft stools a day. Avoid benzodiazepines where possible.",
        options: [
          { t: "Treat SBP and constipation, correct potassium, lactulose to 2–3 soft stools a day, no sedatives", ok: true, why: "Encephalopathy resolves when the trigger is treated.", ref: "EASL/AASLD HE guidance" },
          { t: "Diazepam to calm him", ok: false, harm: 20, pit: "harmful-drug", why: "Benzodiazepines deepen encephalopathy (unless treating withdrawal, cautiously)." },
          { t: "Restrict protein to 20 g a day", ok: false, harm: 10, pit: "protein-restrict", why: "Do not restrict protein: 1.2–1.5 g/kg/day." },
          { t: "Lactulose alone, no search for a cause", ok: false, harm: 5, why: "A trigger is found in 90%." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does a scarred liver cause ascites and low sodium?", sec: "patho",
        teach: "Scar raises portal resistance; splanchnic vessels dilate (nitric oxide). The body senses an under-filled circulation, so renin, aldosterone and ADH rise: sodium and water retention (ascites) and dilutional hyponatraemia; at the extreme, kidney vasoconstriction (hepatorenal syndrome).",
        options: [
          { t: "Portal hypertension and splanchnic vasodilation make the circulation under-filled, so the kidneys retain salt and water", ok: true, why: "Explains ascites, low sodium, and why diuretics and albumin are used carefully.", ref: "EASL 2018; Baveno VII" },
          { t: "The liver leaks fluid because of infection", ok: false, why: "Infection complicates ascites but does not cause it." },
          { t: "He drinks too much water", ok: false, why: "Hyponatraemia is from ADH excess in an under-filled circulation." },
          { t: "Heart failure from alcohol", ok: false, why: "The SAAG and liver findings point to portal hypertension." }
        ] },
      { type: "choose", tag: "Bleed", scene: "<p><b>Day 4</b>: he vomits a large amount of fresh blood. BP 86/50, pulse 124, Hb 6.8.</p>", vitals: { BP: "86/50", Pulse: "124" }, q: "What is your plan for the first hour?", sec: "manage", heal: 15,
        teach: "Two large-bore cannulas; protect the airway; restrictive transfusion to Hb 7–8 (over-transfusion raises portal pressure); vasoactive drug before endoscopy (terlipressin 2 mg IV 4-hourly or octreotide 50 µg bolus then 50 µg/h for 2–5 days); ceftriaxone 1 g daily up to 7 days; IV omeprazole 80 mg until endoscopy; lactulose; endoscopy within 12 hours for banding. No FFP to correct INR.",
        options: [
          { t: "Cannulas, airway, transfuse to Hb 7–8, terlipressin 2 mg IV (or octreotide), ceftriaxone, IV omeprazole, endoscopic banding within 12 hours", ok: true, why: "The Baveno VII bundle lowers re-bleeding and death.", ref: "Baveno VII; Bhutan STG §4.1.5" },
          { t: "Transfuse to Hb 12 and give FFP for the INR", ok: false, harm: 20, pit: "liberal-transfusion", why: "Over-transfusion raises portal pressure; FFP is not used to correct INR." },
          { t: "Terlipressin 20 mg IV", ok: false, harm: 25, pit: "dose-error", why: "Tenfold the 2 mg terlipressin dose." },
          { t: "Wait for endoscopy before any drug", ok: false, harm: 20, why: "Vasoactive drugs start immediately, before endoscopy." }
        ] },
      { type: "choose", tag: "Tense ascites", scene: "<p>After recovery the ascites is tense again; 8 litres are drained in one session.</p>", q: "What goes with the large-volume tap?", sec: "manage",
        teach: "Large-volume paracentesis can remove all fluid in one session, followed by albumin 6–8 g per litre removed when more than 5 L. 8 L: 48–64 g. Then diuretics.",
        options: [
          { t: "Albumin 48–64 g (6–8 g per litre for 8 L), then restart diuretics", ok: true, why: "Prevents post-paracentesis circulatory dysfunction.", ref: "EASL 2018" },
          { t: "No albumin needed", ok: false, harm: 15, pit: "no-albumin", why: "Over 5 L removed needs albumin." },
          { t: "Albumin 480–640 g", ok: false, harm: 20, pit: "dose-error", why: "Tenfold: 6–8 g per litre × 8 L is 48–64 g." },
          { t: "Drain only 1 litre a day for 8 days", ok: false, why: "All fluid can be removed in one session with albumin." }
        ] },
      { type: "choose", tag: "Diuretics", q: "What diuretic plan when restarting (Na 131, K 4.2, creatinine normal)?", sec: "drugs",
        teach: "Salt under 5 g/day; spironolactone 100 mg, adding furosemide 40 mg for recurrent ascites; increase every 3–7 days to a maximum of 400 mg + 160 mg; weight loss up to 0.5 kg/day (1 kg with leg oedema). Fluid restriction only if Na under 125. (The STG prints spironolactone 70–100 mg, below the effective range; the chapter follows NEMF 2022.)",
        options: [
          { t: "Salt under 5 g/day, spironolactone 100 mg + furosemide 40 mg, step up every 3–7 days to max 400/160, aim ≤0.5 kg/day loss", ok: true, why: "The standard ratio and titration.", ref: "EASL 2018; NEMF 2022" },
          { t: "Fluid restriction to 1 L for everyone with ascites", ok: false, why: "Only if sodium is under 125." },
          { t: "Furosemide 160 mg alone", ok: false, harm: 10, why: "Spironolactone is the base diuretic; loop alone causes hypokalaemia and AKI." },
          { t: "Spironolactone 1,000 mg", ok: false, harm: 20, pit: "dose-error", why: "Above the 400 mg maximum." }
        ] },
      { type: "choose", tag: "For life", multi: true, q: "What does he need at discharge? Select all.", sec: "manage",
        teach: "Complete abstinence (can recompensate); norfloxacin 400 mg daily lifelong after SBP; carvedilol or propranolol plus repeat banding every 2–4 weeks after a variceal bleed; nutrition 1.2–1.5 g protein/kg, late snack; thiamine; vaccines; ultrasound ± AFP every 6 months.",
        options: [
          { t: "Complete abstinence with support, and thiamine", ok: true, why: "The single most effective treatment.", ref: "EASL 2018" },
          { t: "Norfloxacin 400 mg daily lifelong (secondary SBP prophylaxis)", ok: true, why: "Prevents recurrent SBP after the first episode." },
          { t: "Carvedilol or propranolol plus repeat banding until varices are eradicated; 6-monthly ultrasound", ok: true, why: "Secondary prophylaxis of bleeding and cancer surveillance." },
          { t: "Low-protein diet", ok: false, harm: 10, pit: "protein-restrict", why: "Protein restriction worsens sarcopenia and survival." }
        ] }
    ],
    debrief: `<ul><li><b>Tap every admission</b> — no FFP/platelets first. Neutrophils ≥250 = SBP.</li>
      <li><b>SBP:</b> ceftriaxone + <b>albumin 1.5 g/kg (day 1) and 1 g/kg (day 3)</b>; hold diuretics if AKI; stop NSAIDs.</li>
      <li><b>Encephalopathy:</b> find the trigger; lactulose to 2–3 stools; no sedatives; do not restrict protein.</li>
      <li><b>Variceal bleed:</b> Hb 7–8, terlipressin 2 mg or octreotide, ceftriaxone 1 g, banding within 12 h, no FFP.</li>
      <li><b>LVP:</b> albumin 6–8 g/L if over 5 L. Spironolactone 100 + furosemide 40 → 400/160.</li>
      <li><b>For life:</b> abstinence, norfloxacin after SBP, beta-blocker + banding, 6-monthly ultrasound.</li></ul>`
  });

  /* ===================== 2. Diabetic kidney disease ===================== */
  add({
    id: "ckd-diabetic-g3a", chapter: "ckd-adult", chapterTitle: "Chronic Kidney Disease — Adults",
    title: "The silent numbers", teaser: "Twelve years of diabetes, eGFR 48, ACR 45. No symptoms — but four drug classes can change his future.", specialty: "Nephrology", hue: 230, level: 4, diff: 4, band: 4,
    badge: "Protect the Glomerulus", diagnosis: "Diabetic kidney disease, CKD G3a A3",
    patient: "Man, 58 years, type 2 diabetes and hypertension", setting: "JDWNRH medical OPD",
    vitals: { BP: "148/90", Pulse: "78", BMI: "29" }, start: 55, target: 75,
    objectives: [
      { t: "Confirm and stage CKD by GFR and albuminuria", stages: [2, 3] },
      { t: "Start RAS blockade correctly and know what creatinine rise to accept", stages: [4, 5] },
      { t: "Add an SGLT2 inhibitor and adjust metformin by eGFR", stages: [6, 7] },
      { t: "Protect the heart and kidneys, and handle potassium", stages: [8, 9, 10] }
    ],
    pitfalls: [
      { id: "stop-acei-early", t: "Stopping the ACE inhibitor for a small creatinine rise or mild hyperkalaemia." },
      { id: "double-ras", t: "Combining an ACE inhibitor and an ARB." },
      { id: "metformin", t: "Wrong metformin dose for the eGFR." },
      { id: "nsaid", t: "NSAIDs in CKD." }
    ],
    intro: "<p>A 58-year-old with <b>type 2 diabetes for 12 years</b>, hypertension and retinopathy has <b>eGFR 48</b> and <b>ACR 45 mg/mmol</b> on two tests 3 months apart. He feels well. He takes metformin 1 g twice daily, amlodipine 5 mg and diclofenac for knee pain.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "Painkillers and remedies?", a: "<b>Diclofenac most days; a herbal kidney tonic.</b>", k: "key", why: "NSAIDs and untested herbal remedies damage kidneys.", sec: "manage" },
        { t: "Blood in urine, frothy urine, rapid swelling?", a: "None.", k: "key", why: "Haematuria or rapid decline would suggest another cause.", sec: "ddx" },
        { t: "Retinopathy, duration of diabetes", a: "<b>Laser treatment for retinopathy 2 years ago.</b>", k: "key", why: "Shared microvascular disease supports diabetic kidney disease.", sec: "ddx" },
        { t: "Smoking, doma with tobacco?", a: "Doma with tobacco daily.", k: "ok", why: "Tobacco in all forms should stop.", sec: "manage" },
        { t: "Salt: suja, ezay?", a: "Suja several times a day.", k: "ok", why: "Salt under 5 g/day.", sec: "manage" },
        { t: "Heart disease, chest pain", a: "None.", k: "ok", why: "Cardiovascular disease is the main killer in CKD.", sec: "glance" }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "Urinalysis for blood and casts", tier: 1, tat: 5, a: "No blood; protein 2+.", k: "key", why: "No haematuria supports diabetic kidney disease.", sec: "invest" },
        { t: "Potassium, bicarbonate, Hb, calcium, phosphate", tier: 2, tat: 60, a: "K 4.8, HCO₃ 22, Hb 12.9, Ca and PO₄ normal.", k: "key", why: "Baseline for RAS blockade and CKD complications.", sec: "invest" },
        { t: "Kidney ultrasound", tier: 2, tat: 30, a: "Both kidneys 10.5 cm, no obstruction.", k: "ok", why: "Size and obstruction; small kidneys suggest chronicity.", sec: "invest" },
        { t: "HbA1c and lipids", tier: 2, tat: 60, a: "HbA1c 8.2%; LDL 3.6 mmol/L.", k: "ok", why: "Glycaemic and cardiovascular risk.", sec: "invest" },
        { t: "Kidney biopsy", tier: 3, tat: 1440, a: "—", k: "low", why: "Only for atypical features (haematuria, rapid fall, no retinopathy)." }
      ] },
      { type: "choose", tag: "Stage", q: "eGFR 48 and ACR 45 mg/mmol on two occasions 3 months apart. How do you stage it?", sec: "staging",
        teach: "CKD = abnormal structure or function for over 3 months: eGFR under 60 or ACR ≥3 mg/mmol. Stage by cause, GFR (G3a = 45–59) and albuminuria (A3 = over 30 mg/mmol). G3a A3 = very high risk; review 3 times a year. (The Bhutan STG defines CKD by eGFR only; KDIGO includes albuminuria.)",
        options: [
          { t: "Diabetic kidney disease, G3a A3 — very high risk", ok: true, why: "eGFR 45–59 and ACR over 30 mg/mmol, with retinopathy and no haematuria.", ref: "KDIGO 2024" },
          { t: "G3b A2", ok: false, why: "eGFR 48 is G3a; ACR 45 mg/mmol is A3." },
          { t: "Not CKD: eGFR is above 30", ok: false, harm: 10, why: "CKD is eGFR under 60 or albuminuria for 3 months." },
          { t: "Acute kidney injury", ok: false, why: "Two results 3 months apart and retinopathy mean chronic disease." }
        ] },
      { type: "choose", tag: "Mechanism", q: "Why do RAS blockers and SGLT2 inhibitors slow progression even when BP is normal?", sec: "patho",
        teach: "They lower glomerular pressure: RAS blockers dilate the efferent arteriole; SGLT2 inhibitors restore tubuloglomerular feedback and constrict the afferent. Both cause a small, expected early dip in eGFR.",
        options: [
          { t: "They lower pressure inside the glomerulus (efferent dilation, afferent constriction), reducing hyperfiltration damage", ok: true, why: "This is why a small early eGFR dip is expected.", ref: "KDIGO 2024" },
          { t: "They lower blood sugar", ok: false, why: "The kidney benefit is haemodynamic, independent of glucose." },
          { t: "They kill bacteria in the kidney", ok: false, why: "This is not an infection; no bacteria involved." },
          { t: "They increase eGFR permanently", ok: false, why: "They cause a small dip, then slow the decline." }
        ] },
      { type: "choose", tag: "RAS blocker", q: "Start enalapril. How do you dose and monitor it?", sec: "manage",
        teach: "ACE inhibitor or ARB (never both) at the highest tolerated dose for diabetes with A2–A3. Check creatinine and K at 2–4 weeks; continue unless creatinine rises by more than 30% within 4 weeks; continue even when eGFR falls below 30.",
        options: [
          { t: "Enalapril 5 mg, titrate to the maximum tolerated (up to 40 mg/day); check creatinine and K at 2–4 weeks; accept up to a 30% rise", ok: true, why: "Maximum tolerated dose gives the most kidney protection.", ref: "KDIGO 2024" },
          { t: "Enalapril plus losartan for double protection", ok: false, harm: 15, pit: "double-ras", why: "Never combine an ACE inhibitor and an ARB." },
          { t: "Low dose only, to protect the kidneys", ok: false, harm: 5, why: "The highest tolerated dose is recommended." },
          { t: "Avoid ACE inhibitors once eGFR is under 60", ok: false, harm: 10, why: "They are most useful exactly here." }
        ] },
      { type: "choose", tag: "Creatinine rise", scene: "<p><b>At 3 weeks</b>: creatinine has risen 18% (eGFR 41); K 5.2.</p>", q: "What do you do?", sec: "manage",
        teach: "An early eGFR dip is expected. Continue unless creatinine rises by more than 30% within 4 weeks. Manage hyperkalaemia before stopping the RAS blocker.",
        options: [
          { t: "Continue enalapril: an 18% rise is expected and acceptable; recheck", ok: true, why: "An 18% rise is under the 30% threshold.", ref: "KDIGO 2024 PP 3.6.4" },
          { t: "Stop enalapril at once", ok: false, harm: 15, pit: "stop-acei-early", why: "Loses kidney protection for an expected haemodynamic dip." },
          { t: "Halve all medicines", ok: false, harm: 5, why: "No reason to reduce other treatment." },
          { t: "Refer for dialysis", ok: false, harm: 10, why: "eGFR 41 is far from kidney failure." }
        ] },
      { type: "choose", tag: "SGLT2", q: "What else slows his CKD?", sec: "manage",
        teach: "Dapagliflozin 10 mg once daily for type 2 diabetes with eGFR ≥20 (and any CKD with eGFR ≥20 and ACR ≥20 mg/mmol); continue below 20 until dialysis; withhold on sick days.",
        options: [
          { t: "Dapagliflozin 10 mg once daily, with sick-day rules (hold when vomiting or dehydrated)", ok: true, why: "Reduces kidney failure, heart failure and death.", ref: "KDIGO 2024; DAPA-CKD 2020" },
          { t: "Dapagliflozin 100 mg daily", ok: false, harm: 20, why: "Tenfold the 10 mg dapagliflozin dose." },
          { t: "Not with eGFR under 60", ok: false, harm: 10, why: "SGLT2 inhibitors start at eGFR ≥20." },
          { t: "Only if HbA1c is high", ok: false, why: "The kidney benefit is independent of glucose." }
        ] },
      { type: "choose", tag: "Metformin", q: "He takes metformin 1 g twice daily. eGFR is now 41. What dose?", sec: "drugs",
        teach: "Metformin: full dose at eGFR ≥45; maximum 1 g/day at 30–44; stop under 30.",
        options: [
          { t: "Reduce to a maximum of 1 g a day", ok: true, why: "At eGFR 30–44 the maximum is 1 g/day.", ref: "KDIGO 2024" },
          { t: "Continue 2 g a day", ok: false, harm: 15, pit: "metformin", why: "2 g a day is too much for eGFR 41." },
          { t: "Stop metformin", ok: false, harm: 5, pit: "metformin", why: "Metformin is stopped only under eGFR 30." },
          { t: "Increase to 3 g", ok: false, harm: 20, pit: "metformin", why: "Risk of lactic acidosis at this eGFR." }
        ] },
      { type: "choose", tag: "Protect", multi: true, q: "Which other measures? Select all.", sec: "manage",
        teach: "BP target SBP under 120 when tolerated; atorvastatin for adults 50+ with eGFR under 60; salt under 5 g/day; stop tobacco; avoid NSAIDs and untested herbal remedies (paracetamol for pain).",
        options: [
          { t: "Atorvastatin", ok: true, why: "Recommended for 50+ with eGFR under 60.", ref: "KDIGO 2024" },
          { t: "Stop diclofenac and the herbal tonic; paracetamol for knee pain", ok: true, why: "NSAIDs and herbal remedies harm kidneys." },
          { t: "Aim for systolic BP under 120 if tolerated; salt under 5 g/day; stop doma tobacco", ok: true, why: "Lifestyle and BP slow progression." },
          { t: "Continue diclofenac at a lower dose", ok: false, harm: 10, pit: "nsaid", why: "Avoid NSAIDs entirely in CKD." }
        ] },
      { type: "choose", tag: "Potassium", scene: "<p><b>Three months later</b>: K 5.8 on two tests; eGFR 40; ECG normal.</p>", q: "What first?", sec: "manage",
        teach: "Persistent K over 5.5: diet review (avoid juice, coconut water, KCl salt substitutes), loop diuretic, correct acidosis, potassium binder (polystyrene) — keep the RAS blocker if possible.",
        options: [
          { t: "Diet review (no salt substitute, fruit juice or coconut water), add a loop diuretic, check bicarbonate; keep enalapril", ok: true, why: "Manage potassium before giving up kidney protection.", ref: "KDIGO 2024 PP 3.6.3" },
          { t: "Stop enalapril and dapagliflozin", ok: false, harm: 15, pit: "stop-acei-early", why: "Loses kidney protection; other steps come first." },
          { t: "Add spironolactone", ok: false, harm: 15, why: "Raises potassium further." },
          { t: "Ignore it", ok: false, harm: 10, why: "Persistent hyperkalaemia needs action." }
        ] },
      { type: "choose", tag: "Refer", q: "When should he be referred to a nephrologist?", sec: "staging",
        teach: "Refer: eGFR under 30, ACR ≥30 mg/mmol, rapid decline (over 25% with category change or over 15 mL/min a year), 5-year kidney failure risk ≥3–5%, haematuria with proteinuria, resistant hypertension, uncertain cause.",
        options: [
          { t: "Now: ACR is ≥30 mg/mmol; and again for eGFR under 30 or rapid decline", ok: true, why: "A3 albuminuria is a referral criterion.", ref: "KDIGO 2024" },
          { t: "Only when he needs dialysis", ok: false, harm: 10, why: "Late referral loses time for planning and protection." },
          { t: "Never: diabetes clinic can manage everything", ok: false, why: "A3 meets referral criteria." },
          { t: "Only if he develops symptoms", ok: false, why: "CKD is silent until late." }
        ] }
    ],
    debrief: `<ul><li><b>Stage:</b> cause + G (eGFR) + A (ACR), confirmed over 3 months. G3a A3 = very high risk.</li>
      <li><b>ACE inhibitor/ARB</b> at max tolerated dose (never both); accept up to 30% creatinine rise.</li>
      <li><b>Dapagliflozin 10 mg</b> if eGFR ≥20; sick-day rules.</li>
      <li><b>Metformin:</b> full ≥45; max 1 g at 30–44; stop under 30.</li>
      <li><b>Statin, SBP under 120 if tolerated, salt under 5 g, no NSAIDs/herbals, no tobacco.</b></li>
      <li><b>K over 5.5:</b> diet, loop diuretic, bicarbonate, binder — keep the RAS blocker.</li></ul>`
  });

  /* ===================== 3. Diabetic foot osteomyelitis ===================== */
  add({
    id: "diabetic-foot-bone", chapter: "diabeticfoot-adult", chapterTitle: "Diabetic Foot: Ulcers & Infection",
    title: "The probe touches bone", teaser: "A painless, smelly ulcer under the big toe. The probe clicks on bone. Save the foot.", specialty: "Surgery", hue: 100, level: 4, diff: 4, band: 4,
    badge: "Probe to Bone", diagnosis: "Moderate diabetic foot infection with osteomyelitis",
    patient: "Man, 60 years, diabetes for 15 years", setting: "Gelephu regional hospital surgical ward",
    vitals: { Temp: "37.6 °C", Pulse: "94", BP: "136/82", Glucose: "16 mmol/L" }, start: 55, target: 80,
    decay: { grace: 85, every: 15, drop: 4, why: "Infection spread through the foot while treatment waited." },
    objectives: [
      { t: "Assess neuropathy, ischaemia and depth", stages: [3] },
      { t: "Grade the infection and recognise osteomyelitis", stages: [4] },
      { t: "Debride, off-load and give the right antibiotic for the right duration", stages: [5, 6] },
      { t: "Recognise ischaemia, severe infection and Charcot foot", stages: [8, 9, 10] }
    ],
    pitfalls: [
      { id: "short-course", t: "A short antibiotic course for osteomyelitis." },
      { id: "no-offload", t: "Letting him walk on the ulcer." },
      { id: "miss-ischaemia", t: "Missing absent pulses." },
      { id: "antibiotic-uninfected", t: "Antibiotics for a clean uninfected ulcer." }
    ],
    intro: "<p>A 60-year-old with diabetes for 15 years has a <b>smelly ulcer under the big toe</b> for 3 weeks. It does not hurt. He has been walking on it to work.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "Pain, numbness, burning feet?", a: "<b>Numb feet for years; ulcer painless.</b>", k: "key", why: "Neuropathy allows painless injury.", sec: "overview" },
        { t: "Pain on walking or at night in bed?", a: "No.", k: "key", why: "Claudication or rest pain suggests ischaemia.", sec: "ddx" },
        { t: "Fever, rigors, vomiting?", a: "Mild fever.", k: "key", why: "Systemic signs decide severe infection.", sec: "presentation" },
        { t: "Smoking, glucose control, footwear", a: "Smokes; HbA1c unknown; tight shoes.", k: "ok", why: "Modifiable risk factors.", sec: "manage" },
        { t: "Tetanus vaccination", a: "Not for 15 years.", k: "ok", why: "Wounds need tetanus status checked.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine the foot.", items: [
        { t: "Ulcer: size, depth, probe-to-bone", a: "<b>2 cm ulcer under the first metatarsal head; probe touches bone; pus.</b>", k: "key", why: "Probe-to-bone strongly suggests osteomyelitis.", sec: "presentation" },
        { t: "Surrounding redness, crepitus, gangrene", a: "<b>Redness 3 cm around; no crepitus or gangrene.</b>", k: "key", why: "Redness over 2 cm or deeper tissue = moderate infection.", sec: "staging" },
        { t: "Foot pulses and capillary refill", a: "<b>Dorsalis pedis and posterior tibial pulses present.</b>", k: "key", why: "Absent pulses mean ischaemia and vascular referral.", sec: "presentation" },
        { t: "Monofilament", a: "Cannot feel at 6 of 10 sites.", k: "ok", why: "Confirms neuropathy.", sec: "presentation" }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "X-ray foot", tier: 2, tat: 30, a: "<b>Erosion of the first metatarsal head.</b>", k: "key", why: "Supports osteomyelitis.", sec: "invest" },
        { t: "Deep tissue or bone culture (after debridement)", tier: 2, tat: 60, a: "Sent.", k: "key", why: "Deep samples guide antibiotics; superficial swabs mislead.", sec: "invest" },
        { t: "FBC, CRP/ESR, creatinine, HbA1c", tier: 2, tat: 60, a: "WBC 13; CRP 85; ESR 78; HbA1c 10.4%.", k: "ok", why: "Inflammation, kidney function for dosing, glucose control.", sec: "invest" },
        { t: "ABPI or Doppler", tier: 2, tat: 30, a: "ABPI 1.0.", k: "ok", why: "Assesses blood supply.", sec: "invest" },
        { t: "Superficial swab only", tier: 1, tat: 60, a: "Mixed growth.", k: "low", why: "Surface swabs grow colonisers, not the pathogen." }
      ] },
      { type: "choose", tag: "Assess", q: "What is the main mechanism of this ulcer?", sec: "patho",
        teach: "Neuropathy + deformity + trauma → ulcer; poor blood supply delays healing; infection → osteomyelitis → gangrene → amputation. Pressure areas: metatarsal heads, toes, heel.",
        options: [
          { t: "Neuropathy let him walk on an unfelt pressure point; infection then spread to bone", ok: true, why: "Pulses are present, so this is neuropathic with infection.", ref: "IWGDF/IDSA" },
          { t: "Ischaemia", ok: false, why: "Pulses are present and ABPI 1.0." },
          { t: "Gout", ok: false, why: "An ulcer probing to bone is infection, not crystals." },
          { t: "Burn", ok: false, why: "There is no history of a burn." }
        ] },
      { type: "choose", tag: "Grade", q: "How do you grade the infection?", sec: "staging",
        teach: "IWGDF: mild = superficial, redness up to 2 cm; moderate = redness over 2 cm or deeper (bone, joint, abscess) without systemic signs; severe = systemic signs (SIRS/sepsis). Probe-to-bone with X-ray erosion = osteomyelitis.",
        options: [
          { t: "Moderate infection with osteomyelitis", ok: true, why: "Redness 3 cm and bone involvement without sepsis.", ref: "IWGDF/IDSA 2023" },
          { t: "Mild: oral cefalexin at home", ok: false, harm: 15, why: "Bone involvement is not mild." },
          { t: "Severe: immediate amputation", ok: false, harm: 15, why: "No sepsis; limb-saving treatment first." },
          { t: "Uninfected ulcer", ok: false, harm: 10, why: "Pus, redness and bone involvement mean infection." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Which treatments? Select all.", sec: "manage", heal: 15,
        teach: "Admit; debride dead tissue and callus, drain any abscess; off-load (no weight-bearing, total-contact cast, crutches); antibiotics by grade (moderate: co-amoxiclav 1.2 g IV 8-hourly, or ceftriaxone 2 g + metronidazole); insulin for glucose; moist dressings; tetanus.",
        options: [
          { t: "Surgical debridement of dead tissue and callus", ok: true, why: "Removes infected tissue and allows healing.", ref: "IWGDF/IDSA" },
          { t: "Off-loading: no weight-bearing, crutches or a total-contact cast", ok: true, why: "Walking on it prevents healing." },
          { t: "Co-amoxiclav 1.2 g IV 8-hourly, insulin, tetanus booster", ok: true, why: "Covers the usual organisms; glucose control aids healing." },
          { t: "Let him keep walking to work in better shoes", ok: false, harm: 15, pit: "no-offload", why: "Pressure keeps the ulcer open." }
        ] },
      { type: "choose", tag: "Duration", q: "How long are antibiotics needed for osteomyelitis?", sec: "manage",
        teach: "Osteomyelitis: about 6 weeks of antibiotics (less if infected bone is fully resected); guided by deep cultures.",
        options: [
          { t: "About 6 weeks, adjusted to deep culture results", ok: true, why: "Bone infection needs prolonged treatment.", ref: "IWGDF/IDSA 2023" },
          { t: "5 days", ok: false, harm: 15, pit: "short-course", why: "Osteomyelitis relapses with short courses." },
          { t: "Until the redness fades", ok: false, harm: 10, pit: "short-course", why: "Bone infection persists after skin settles." },
          { t: "No antibiotics after debridement", ok: false, harm: 15, pit: "short-course", why: "Residual infected bone needs antibiotics." }
        ] },
      { type: "choose", tag: "Prevent", q: "What prevents the next ulcer?", sec: "manage",
        teach: "Daily foot inspection, proper footwear, annual foot screening, stop smoking, glucose control; early care for any wound.",
        options: [
          { t: "Daily foot inspection, protective footwear, stop smoking, better glucose control, annual foot screening", ok: true, why: "Most amputations start with a small preventable ulcer.", ref: "NICE NG19; Bhutan diabetes protocol" },
          { t: "Walk barefoot to toughen the feet", ok: false, harm: 10, why: "Barefoot walking causes more injuries in neuropathy." },
          { t: "Soak feet in hot water daily", ok: false, harm: 10, why: "Numb feet burn easily in hot water." },
          { t: "Nothing until the next ulcer", ok: false, harm: 5, why: "Prevention saves limbs; do not wait." }
        ] },
      { type: "choose", tag: "Ischaemia", scene: "<p><b>Another patient</b>: a black toe tip, cold foot, no foot pulses, rest pain at night.</p>", q: "What is essential?", sec: "glance",
        teach: "Absent pulses → vascular referral; ischaemia delays healing and changes surgical plans.",
        options: [
          { t: "Urgent vascular assessment (Doppler/ABPI) and referral before major surgery", ok: true, why: "Revascularisation may save the limb.", ref: "IWGDF" },
          { t: "Debride widely at the bedside", ok: false, harm: 15, pit: "miss-ischaemia", why: "Ischaemic tissue will not heal; plan with vascular input." },
          { t: "Oral antibiotics and review in a month", ok: false, harm: 20, pit: "miss-ischaemia", why: "Critical ischaemia needs urgent referral." },
          { t: "Compression bandage", ok: false, harm: 20, pit: "miss-ischaemia", why: "Compression worsens ischaemia." }
        ] },
      { type: "choose", tag: "Severe", scene: "<p><b>Another patient</b>: spreading redness to the ankle, gas crepitus, fever 39.4 °C, pulse 124, BP 88/54.</p>", vitals: { BP: "88/54", Pulse: "124" }, q: "What now?", sec: "manage",
        teach: "Severe infection (systemic signs, crepitus): sepsis resuscitation, broad IV antibiotics (piperacillin–tazobactam 4.5 g 8-hourly), urgent surgical drainage or amputation.",
        options: [
          { t: "Sepsis care, piperacillin–tazobactam 4.5 g IV 8-hourly, urgent surgery", ok: true, why: "Gas and sepsis need source control now.", ref: "IWGDF/IDSA" },
          { t: "Oral cefalexin", ok: false, harm: 30, why: "Hopelessly inadequate for limb- and life-threatening infection." },
          { t: "Dressings and observe", ok: false, harm: 30, why: "Gas gangrene spreads within hours." },
          { t: "Piperacillin–tazobactam 45 g", ok: false, harm: 25, why: "Tenfold the 4.5 g pip-taz dose." }
        ] },
      { type: "choose", tag: "Charcot", scene: "<p><b>A 55-year-old</b> with neuropathy has a hot, red, swollen midfoot without an ulcer; pulses present; X-ray shows fragmentation.</p>", q: "What is it?", sec: "ddx",
        teach: "Charcot foot: hot swollen foot without ulcer, X-ray changes — immobilise (off-load) to prevent collapse.",
        options: [
          { t: "Charcot neuroarthropathy: immobilise and off-load urgently", ok: true, why: "Early off-loading prevents rocker-bottom deformity.", ref: "Chapter differential diagnosis" },
          { t: "Cellulitis: antibiotics only", ok: false, harm: 10, why: "No portal of entry; X-ray fragmentation." },
          { t: "Gout: ibuprofen and walk", ok: false, harm: 15, why: "Walking destroys the Charcot foot." },
          { t: "Amputation", ok: false, harm: 20, why: "Charcot is treated by off-loading." }
        ] }
    ],
    debrief: `<ul><li><b>Assess:</b> monofilament, pulses, depth, probe-to-bone, X-ray, deep culture.</li>
      <li><b>IWGDF grade:</b> mild / moderate (over 2 cm or deep) / severe (systemic).</li>
      <li><b>Treat:</b> debride, off-load, antibiotics by grade (moderate: co-amoxiclav 1.2 g IV), insulin; osteomyelitis ~6 weeks.</li>
      <li><b>Absent pulses</b> → vascular referral. <b>Severe/gas</b> → pip-taz 4.5 g + surgery.</li>
      <li><b>Charcot:</b> hot swollen foot, no ulcer → immobilise. Prevention: daily inspection, footwear.</li></ul>`
  });

  /* ===================== 4. Subacute endocarditis ===================== */
  add({
    id: "endocarditis-zhemgang", chapter: "endocarditis-adult", chapterTitle: "Infective Endocarditis",
    title: "Five weeks of evening fever", teaser: "A young farmer with a known rheumatic murmur has fevers, weight loss and splinters under his nails.", specialty: "Cardiology", hue: 350, level: 4, diff: 4, band: 4,
    badge: "Three Sets First", diagnosis: "Subacute viridans streptococcal endocarditis on rheumatic mitral regurgitation",
    patient: "Man, 32 years, 60 kg, farmer", setting: "JDWNRH medical ward",
    vitals: { Temp: "38.4 °C", Pulse: "98", BP: "116/70" }, start: 55, target: 150,
    objectives: [
      { t: "Suspect endocarditis and take cultures correctly before antibiotics", stages: [3, 4] },
      { t: "Apply the Duke criteria", stages: [5] },
      { t: "Choose organism-directed treatment with correct doses and duration", stages: [6, 7] },
      { t: "Recognise surgical indications, staphylococcal IE and embolic stroke", stages: [8, 9, 10] }
    ],
    pitfalls: [
      { id: "antibiotic-first", t: "Antibiotics before blood cultures in a stable patient." },
      { id: "short-course", t: "A short course of antibiotics." },
      { id: "miss-surgery", t: "Missing heart failure as an urgent surgical indication." },
      { id: "anticoag-stroke", t: "Anticoagulating after a cerebral embolus." },
      { id: "dose-error", t: "Gentamicin or penicillin dose errors." }
    ],
    intro: "<p>A 32-year-old farmer with known <b>rheumatic mitral regurgitation</b> has had <b>5 weeks of evening fever</b>, weight loss and joint aches. A pharmacy gave him nothing; no antibiotics so far.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "Dental work, skin infections, injections?", a: "<b>Tooth extraction 7 weeks ago.</b>", k: "key", why: "Viridans streptococci from the mouth are typical in subacute IE.", sec: "overview" },
        { t: "Antibiotics recently?", a: "<b>None.</b>", k: "key", why: "Recent antibiotics cause culture-negative IE.", sec: "invest" },
        { t: "Breathlessness, orthopnoea?", a: "Mild breathlessness on hills.", k: "key", why: "Heart failure from valve destruction is a surgical indication.", sec: "presentation" },
        { t: "Weakness, speech problems, cold limb, blood in urine?", a: "Dark urine once.", k: "key", why: "Embolic and immunological features.", sec: "presentation" },
        { t: "Livestock, raw milk?", a: "Cattle; boils milk.", k: "ok", why: "Brucella causes culture-negative IE in livestock areas.", sec: "ddx" },
        { t: "Cough, night sweats, TB contact?", a: "No cough.", k: "ok", why: "TB is a key differential of prolonged fever.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Heart", a: "<b>Loud pansystolic murmur at the apex, louder than recorded last year.</b>", k: "key", why: "A changed murmur suggests valve infection.", sec: "presentation" },
        { t: "Hands and eyes", a: "<b>Splinter haemorrhages; tender pulp nodules (Osler); conjunctival haemorrhage.</b>", k: "key", why: "Embolic and immunological signs.", sec: "presentation" },
        { t: "Abdomen", a: "Spleen palpable 3 cm.", k: "ok", why: "Splenomegaly is common in subacute IE.", sec: "presentation" },
        { t: "Neurology", a: "Normal.", k: "ok", why: "Baseline for embolic stroke.", sec: "presentation" }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "Three blood culture sets from separate sites over an hour, before antibiotics", tier: 2, tat: 120, a: "<b>Streptococcus mitis (viridans) in 3 of 3 sets; penicillin MIC 0.06.</b>", k: "key", why: "Typical organism in ≥2 sets is a major criterion.", sec: "invest" },
        { t: "Transthoracic echo", tier: 2, tat: 60, a: "<b>8 mm vegetation on the mitral valve; moderate-severe MR; no abscess.</b>", k: "key", why: "A vegetation is a major imaging criterion.", sec: "invest" },
        { t: "FBC, CRP, creatinine, urinalysis", tier: 2, tat: 60, a: "Hb 9.8; CRP 92; creatinine 1.1; microscopic haematuria.", k: "ok", why: "Anaemia, inflammation, glomerulonephritis; gentamicin dosing.", sec: "invest" },
        { t: "ECG", tier: 1, tat: 5, a: "Sinus rhythm, normal PR.", k: "ok", why: "New heart block suggests an aortic root abscess.", sec: "invest" },
        { t: "Single blood culture after starting antibiotics", tier: 1, tat: 60, a: "—", k: "harm", why: "Antibiotics first sterilise cultures; one set is not enough.", sec: "invest" }
      ] },
      { type: "choose", tag: "Suspect", q: "Why is this endocarditis until proven otherwise?", sec: "glance",
        teach: "Suspect IE in fever without a clear source, especially with a murmur, known valve disease, prosthetic valve, or embolic events. Rheumatic valve disease is the main background in Bhutan.",
        options: [
          { t: "Prolonged fever with a rheumatic valve, a changed murmur, splinters, Osler nodes, splenomegaly and haematuria", ok: true, why: "This is classic subacute endocarditis.", ref: "ESC 2023; Merck" },
          { t: "Acute rheumatic fever", ok: false, why: "He is 32 with embolic and immunological signs; ARF is younger with migratory arthritis." },
          { t: "Typhoid", ok: false, why: "Valve disease with embolic signs points to IE." },
          { t: "Viral fever", ok: false, why: "Five weeks of fever with valve signs is not viral." }
        ] },
      { type: "choose", tag: "Cultures", q: "He is stable. When do antibiotics start?", sec: "invest",
        teach: "At least 2, ideally 3, blood culture sets from separate venepunctures (8–10 mL per bottle) before antibiotics. Stable: wait for the organism where possible. Seriously ill: after cultures, start empirical vancomycin + ceftriaxone.",
        options: [
          { t: "After 3 separate culture sets; in a stable patient wait for the organism where possible", ok: true, why: "Identifying the organism decides drug and duration.", ref: "Merck; ESC 2023" },
          { t: "Start ceftriaxone now, cultures later", ok: false, harm: 15, pit: "antibiotic-first", why: "Antibiotics before cultures cause culture-negative IE." },
          { t: "One culture set is enough", ok: false, harm: 10, why: "At least 2, ideally 3, sets are needed." },
          { t: "No cultures: treat empirically for 2 weeks", ok: false, harm: 15, pit: "antibiotic-first", why: "Wrong drug and duration risk relapse." }
        ] },
      { type: "choose", tag: "Duke", q: "Streptococcus mitis in 3 of 3 sets and a mitral vegetation. What do Duke criteria say?", sec: "staging",
        teach: "2023 Duke-ISCVID: definite = 2 major, or 1 major + 3 minor, or 5 minor. Major: typical organism in ≥2 sets; vegetation on echo. Minor: predisposition, fever ≥38, vascular, immunological phenomena.",
        options: [
          { t: "Definite IE: two major criteria (microbiology and imaging)", ok: true, why: "Plus several minor criteria.", ref: "Fowler 2023 Duke-ISCVID" },
          { t: "Possible IE only", ok: false, why: "Two major criteria make it definite." },
          { t: "Rejected because he has no prosthetic valve", ok: false, why: "Native valves are commonly infected." },
          { t: "Needs a TOE before any diagnosis", ok: false, why: "TTE already shows a vegetation." }
        ] },
      { type: "choose", tag: "Regimen", q: "Penicillin-sensitive viridans streptococcus (MIC 0.06), native valve. Which regimen?", sec: "manage", heal: 15,
        teach: "Native valve, penicillin-sensitive streptococci (MIC ≤0.1): benzylpenicillin 12–18 MU/day IV (2–3 MU 4-hourly) for 4 weeks, or ceftriaxone 2 g daily for 4 weeks; or penicillin + gentamicin 3 mg/kg once daily for 2 weeks (uncomplicated).",
        options: [
          { t: "Benzylpenicillin 3 MU IV 4-hourly (18 MU/day) for 4 weeks, or ceftriaxone 2 g daily for 4 weeks", ok: true, why: "Standard AHA regimen for sensitive streptococci on a native valve.", ref: "AHA 2015 via Merck" },
          { t: "Benzylpenicillin for 7 days", ok: false, harm: 20, pit: "short-course", why: "Native valve IE needs 4 weeks." },
          { t: "Oral amoxicillin at home from day 1", ok: false, harm: 15, pit: "short-course", why: "Starts with weeks of IV therapy; oral step-down only after at least 10 days IV in selected patients." },
          { t: "Benzylpenicillin 30 MU IV 4-hourly", ok: false, harm: 25, pit: "dose-error", why: "Tenfold: 2–3 MU 4-hourly." }
        ] },
      { type: "choose", tag: "Gentamicin", q: "If a short 2-week penicillin + gentamicin regimen is chosen, what gentamicin dose for 60 kg?", sec: "drugs",
        teach: "Gentamicin 3 mg/kg once daily for streptococci: 60 kg × 3 = 180 mg once daily for 2 weeks; adjust for kidney function; watch kidney and hearing.",
        options: [
          { t: "180 mg once daily (3 mg/kg), with kidney monitoring", ok: true, why: "3 mg/kg × 60 kg = 180 mg once daily.", ref: "AHA 2015 via Merck" },
          { t: "1,800 mg once daily", ok: false, harm: 30, pit: "dose-error", why: "Tenfold: 3 mg/kg × 60 kg is 180 mg." },
          { t: "18 mg once daily", ok: false, harm: 10, pit: "dose-error", why: "A tenth of the dose; ineffective." },
          { t: "Gentamicin for 6 weeks", ok: false, harm: 15, why: "Prolonged gentamicin damages kidneys and ears." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does a rheumatic valve get infected after a tooth extraction?", sec: "patho",
        teach: "Damaged endothelium (scarred valve, jet lesion) collects a platelet–fibrin clot; bacteraemia (teeth, skin, lines) seeds it → vegetation → valve destruction, emboli, immune-complex glomerulonephritis.",
        options: [
          { t: "Bacteria from the mouth seed a platelet–fibrin clot on the scarred valve, forming a vegetation", ok: true, why: "Explains valve damage, emboli and immune signs.", ref: "Merck" },
          { t: "The extraction directly cut the valve", ok: false, why: "Bacteraemia, not injury, seeds the valve." },
          { t: "Rheumatic fever came back", ok: false, why: "Blood cultures show a bacterial infection." },
          { t: "A virus infects the valve", ok: false, why: "Streptococcus mitis is a bacterium." }
        ] },
      { type: "choose", tag: "Surgery", scene: "<p><b>Day 9</b>: suddenly breathless, frothy sputum, SpO₂ 86%, crackles to mid-zones; echo shows a ruptured mitral chord.</p>", vitals: { SpO2: "86%", RR: "34" }, q: "What now?", sec: "manage",
        teach: "Refer urgently for surgery: heart failure (pulmonary oedema, cardiogenic shock — emergency); uncontrolled infection (abscess, new heart block, persistent bacteraemia); vegetation over 10 mm with an embolic event.",
        options: [
          { t: "Treat pulmonary oedema and refer urgently for valve surgery", ok: true, why: "Heart failure from valve destruction is the commonest emergency surgical indication.", ref: "ESC 2023" },
          { t: "Change antibiotic and wait", ok: false, harm: 25, pit: "miss-surgery", why: "Antibiotics cannot repair a ruptured chord." },
          { t: "Finish 4 weeks of antibiotics, then think about surgery", ok: false, harm: 25, pit: "miss-surgery", why: "Delay in heart failure is fatal." },
          { t: "IV fluids for low oxygen", ok: false, harm: 25, why: "Fluids worsen pulmonary oedema." }
        ] },
      { type: "choose", tag: "Staph", scene: "<p><b>Another patient</b>: a dialysis patient with a tunnelled line, fever for 4 days, MSSA in 2 of 2 blood cultures, tricuspid vegetation.</p>", q: "What treatment?", sec: "manage",
        teach: "S. aureus is fast and destructive. MSSA native valve: cloxacillin 2 g IV 4-hourly for 6 weeks (or cefazolin 2 g 8-hourly). Remove or change infected lines (biofilm).",
        options: [
          { t: "Cloxacillin 2 g IV 4-hourly for 6 weeks and remove the infected line", ok: true, why: "Biofilm on lines resists antibiotics; MSSA needs prolonged anti-staph therapy.", ref: "AHA 2015 via Merck" },
          { t: "Ceftriaxone 2 g daily for 2 weeks, keep the line", ok: false, harm: 20, why: "Line remains a source; duration too short." },
          { t: "Oral cloxacillin at home", ok: false, harm: 20, pit: "short-course", why: "Staphylococcal IE needs IV treatment." },
          { t: "Vancomycin for MSSA as first choice", ok: false, harm: 5, why: "Anti-staph penicillin is better for MSSA; vancomycin for allergy or MRSA." }
        ] },
      { type: "choose", tag: "Stroke", scene: "<p><b>A patient with IE</b> develops sudden right arm weakness; CT shows an embolic infarct without bleeding. A colleague suggests heparin.</p>", q: "What is right?", sec: "manage",
        teach: "Withhold anticoagulation if there are cerebral emboli (risk of bleeding into the infarct). After a major stroke or brain haemorrhage, surgery is usually delayed about a month.",
        options: [
          { t: "Do not start anticoagulation; continue antibiotics; seek cardiac surgical and neurology advice", ok: true, why: "Septic emboli can bleed into the brain.", ref: "Merck; ESC 2023" },
          { t: "Start full-dose heparin", ok: false, harm: 25, pit: "anticoag-stroke", why: "High risk of haemorrhagic transformation." },
          { t: "Thrombolysis", ok: false, harm: 30, pit: "anticoag-stroke", why: "Contraindicated in septic emboli." },
          { t: "Stop antibiotics", ok: false, harm: 20, why: "Infection control continues." }
        ] }
    ],
    debrief: `<ul><li><b>Suspect IE:</b> fever + murmur/valve disease/prosthesis/emboli. Rheumatic valves in Bhutan.</li>
      <li><b>2–3 culture sets before antibiotics;</b> stable → wait for the organism. TTE, then TOE if needed.</li>
      <li><b>Duke definite:</b> 2 major, 1 major + 3 minor, or 5 minor.</li>
      <li><b>Sensitive strep, native valve:</b> benzylpenicillin 12–18 MU/day or ceftriaxone 2 g × 4 weeks; gentamicin 3 mg/kg × 2 weeks option.</li>
      <li><b>MSSA:</b> cloxacillin 2 g 4-hourly × 6 weeks; remove lines.</li>
      <li><b>Surgery:</b> heart failure, uncontrolled infection, large vegetation + emboli. <b>No anticoagulation</b> after cerebral emboli.</li></ul>`
  });

  /* ===================== 5. Amoebic liver abscess ===================== */
  add({
    id: "liver-abscess-ara", chapter: "liverabscess-adult", chapterTitle: "Liver Abscess (Amoebic & Pyogenic)",
    title: "A tender liver and a raised diaphragm", teaser: "Two weeks of fever and right upper pain in a young drinker. Amoebic or pyogenic — and when must you drain?", specialty: "Medicine", hue: 25, level: 4, diff: 4, band: 4,
    badge: "Anchovy Sauce", diagnosis: "Amoebic liver abscess (single, right lobe, 7 cm)",
    patient: "Man, 34 years, drinks ara daily", setting: "Samdrup Jongkhar hospital, medical ward",
    vitals: { Temp: "38.9 °C", Pulse: "106", BP: "118/74" }, start: 55, target: 50,
    objectives: [
      { t: "Diagnose liver abscess and tell amoebic from pyogenic", stages: [3, 4] },
      { t: "Treat amoebic abscess with metronidazole and a luminal agent", stages: [5] },
      { t: "Know when to aspirate and what to do when unsure", stages: [6, 7] },
      { t: "Treat pyogenic abscess correctly and spot dangerous rupture", stages: [8, 9, 10] }
    ],
    pitfalls: [
      { id: "no-luminal", t: "Forgetting the luminal agent after amoebic treatment." },
      { id: "short-pyogenic", t: "Short antibiotic courses for pyogenic abscess." },
      { id: "miss-rupture", t: "Missing left-lobe or impending rupture." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 34-year-old who drinks <b>ara daily</b> has had <b>2 weeks of fever and right upper abdominal pain</b> that goes to his right shoulder. He has lost weight.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "Diarrhoea or blood in stool recently?", a: "<b>Loose stools with mucus a month ago.</b>", k: "key", why: "Amoebic colitis can precede an amoebic abscess.", sec: "overview" },
        { t: "Diabetes, gallstones, biliary procedures, cancer?", a: "<b>None.</b>", k: "key", why: "Pyogenic abscess is linked to diabetes and biliary disease in older people.", sec: "overview" },
        { t: "Cough, chest pain, breathlessness?", a: "Pain on deep breathing.", k: "key", why: "Diaphragm irritation or pleural rupture.", sec: "complications" },
        { t: "Jaundice, dark urine?", a: "No.", k: "ok", why: "Jaundice is uncommon in liver abscess; common in cholangitis.", sec: "ddx" },
        { t: "Dog contact", a: "Village dogs.", k: "ok", why: "Hydatid cyst is a differential.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Abdomen", a: "<b>Tender enlarged liver; intercostal tenderness over the right lower ribs.</b>", k: "key", why: "Classic signs of liver abscess.", sec: "presentation" },
        { t: "Chest", a: "Reduced breath sounds at the right base.", k: "ok", why: "Raised diaphragm or reactive effusion.", sec: "presentation" },
        { t: "Murphy's sign", a: "Negative.", k: "ok", why: "Helps exclude cholecystitis.", sec: "ddx" },
        { t: "Heart sounds and rub", a: "Normal, no rub.", k: "ok", why: "Pericardial rupture is a danger with left-lobe abscess.", sec: "complications" }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "Ultrasound abdomen", tier: 2, tat: 30, a: "<b>Single 7 cm hypoechoic abscess in the right lobe; gallbladder and ducts normal.</b>", k: "key", why: "Confirms abscess; excludes biliary cause.", sec: "invest" },
        { t: "Chest X-ray", tier: 2, tat: 30, a: "Raised right hemidiaphragm, small effusion.", k: "key", why: "Classic finding.", sec: "invest" },
        { t: "FBC, CRP, LFT, glucose/HbA1c", tier: 2, tat: 60, a: "WBC 16; CRP 140; ALP raised; HbA1c 5.4%.", k: "ok", why: "Inflammation; diabetes points to pyogenic.", sec: "invest" },
        { t: "Blood cultures", tier: 2, tat: 120, a: "No growth.", k: "ok", why: "Negative in amoebic; often positive (Klebsiella) in pyogenic.", sec: "invest" },
        { t: "Amoebic serology/antigen", tier: 2, tat: 120, a: "Positive.", k: "ok", why: "Supports amoebic abscess.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Young drinker, prior dysentery, single right-lobe 7 cm abscess, sterile blood cultures, positive serology. Which type?", sec: "overview",
        teach: "Amoebic: young man, alcohol, endemic area; usually single, right lobe; blood cultures negative; aspirate 'anchovy sauce'; serology positive. Pyogenic: older, diabetes, biliary disease; often multiple; cultures positive.",
        options: [
          { t: "Amoebic liver abscess", ok: true, why: "Typical patient, single right-lobe lesion, sterile cultures, positive serology.", ref: "CDC DPDx; WHO AWaRe" },
          { t: "Pyogenic abscess from the biliary tree", ok: false, why: "Ducts normal, cultures negative, no diabetes." },
          { t: "Hepatocellular carcinoma", ok: false, why: "Fever, tenderness and a hypoechoic cavity indicate abscess." },
          { t: "Hydatid cyst", ok: false, why: "No daughter cysts; acute febrile illness." }
        ] },
      { type: "choose", tag: "Why?", q: "How does the amoeba reach the liver?", sec: "patho",
        teach: "Amoebae from the colon travel via the portal vein to the liver (bacteria via biliary tree, portal vein or blood) → liver necrosis → cavity → can rupture into pleura, pericardium, peritoneum.",
        options: [
          { t: "From the colon through the portal vein, causing liquefactive necrosis", ok: true, why: "Explains the preceding dysentery and right-lobe predominance.", ref: "Chapter pathophysiology" },
          { t: "Through the skin", ok: false, why: "Entamoeba is ingested in contaminated food or water." },
          { t: "Up the bile duct from gallstones", ok: false, why: "That is a pyogenic route." },
          { t: "Through the lungs", ok: false, why: "Lung involvement is from rupture, not entry." }
        ] },
      { type: "choose", tag: "Treat", q: "What treatment?", sec: "manage", heal: 15,
        teach: "Amoebic: metronidazole 750 mg 8-hourly (child 10–15 mg/kg) for 7–10 days, then a luminal agent (paromomycin or diloxanide) to clear the gut — not on the NEML, so check availability; relapse is more likely without one.",
        options: [
          { t: "Metronidazole 750 mg 8-hourly for 7–10 days, then a luminal agent", ok: true, why: "Metronidazole treats tissue amoebae; the luminal agent clears gut cysts.", ref: "CDC DPDx; Bhutan STG 8.2.1" },
          { t: "Metronidazole alone, no follow-on", ok: false, harm: 5, pit: "no-luminal", why: "Gut cysts persist and cause relapse." },
          { t: "Metronidazole 7.5 g 8-hourly", ok: false, harm: 25, pit: "dose-error", why: "Tenfold the 750 mg metronidazole dose." },
          { t: "Surgery to remove the abscess", ok: false, harm: 15, why: "Most amoebic abscesses resolve with drugs." }
        ] },
      { type: "choose", tag: "Aspirate?", q: "When does an amoebic abscess need aspiration?", sec: "manage",
        teach: "Aspiration for large abscesses, left-lobe abscess, impending rupture, or no response after a few days of treatment.",
        options: [
          { t: "Large size, left lobe, impending rupture, or no response after 3–5 days of metronidazole", ok: true, why: "These carry a risk of rupture or treatment failure.", ref: "Chapter management" },
          { t: "Always, before any drug", ok: false, harm: 5, why: "Most respond to metronidazole alone." },
          { t: "Never", ok: false, harm: 15, pit: "miss-rupture", why: "Some abscesses rupture without drainage." },
          { t: "Only after rupture", ok: false, harm: 20, pit: "miss-rupture", why: "Drain before rupture, not after it." }
        ] },
      { type: "choose", tag: "Unsure", q: "If you cannot tell amoebic from pyogenic, what do you give?", sec: "manage",
        teach: "Unsure: treat as pyogenic (ceftriaxone + metronidazole covers amoeba too).",
        options: [
          { t: "Treat as pyogenic: ceftriaxone + metronidazole, which also covers amoeba", ok: true, why: "Covers both until results are known.", ref: "WHO AWaRe" },
          { t: "Metronidazole alone", ok: false, harm: 10, why: "Misses bacterial abscess." },
          { t: "Ceftriaxone alone", ok: false, harm: 10, why: "Ceftriaxone alone misses an amoebic abscess." },
          { t: "Wait for serology before any treatment", ok: false, harm: 15, why: "He is febrile and toxic; treat now." }
        ] },
      { type: "choose", tag: "Pyogenic", scene: "<p><b>A 66-year-old with diabetes</b> has fever and rigors; ultrasound shows multiple abscesses up to 6 cm; blood cultures grow Klebsiella.</p>", q: "What treatment?", sec: "manage",
        teach: "Pyogenic: ceftriaxone 2 g daily + metronidazole 500 mg 8-hourly for at least 4 weeks; percutaneous drainage for abscesses over 5 cm; surgery for rupture or failed drainage; treat any biliary cause.",
        options: [
          { t: "Ceftriaxone 2 g + metronidazole 500 mg 8-hourly for at least 4 weeks, drain the 6 cm abscess, look for a biliary cause", ok: true, why: "Pyogenic abscesses need drainage over 5 cm and long courses.", ref: "WHO AWaRe" },
          { t: "Ceftriaxone for 5 days", ok: false, harm: 20, pit: "short-pyogenic", why: "At least 4 weeks are needed." },
          { t: "Metronidazole 750 mg alone", ok: false, harm: 15, why: "Klebsiella needs ceftriaxone." },
          { t: "Antibiotics only, never drain", ok: false, harm: 15, why: "Abscesses over 5 cm need drainage." }
        ] },
      { type: "choose", tag: "Danger", scene: "<p><b>A patient with a left-lobe abscess</b> develops sudden chest pain, breathlessness, low BP and muffled heart sounds.</p>", vitals: { BP: "84/56" }, q: "What is happening?", sec: "complications",
        teach: "Left-lobe abscess can rupture into the pericardium; rupture into pleura or peritoneum also occurs. Urgent drainage and surgical help.",
        options: [
          { t: "Rupture into the pericardium (tamponade): urgent pericardial drainage and surgical help", ok: true, why: "Left-lobe abscesses lie next to the pericardium.", ref: "Chapter danger box" },
          { t: "Anxiety", ok: false, harm: 25, pit: "miss-rupture", why: "Hypotension with muffled heart sounds is tamponade." },
          { t: "Pneumonia: oral antibiotics", ok: false, harm: 25, pit: "miss-rupture", why: "Misses a fatal complication." },
          { t: "Increase metronidazole only", ok: false, harm: 25, pit: "miss-rupture", why: "Rupture needs urgent drainage." }
        ] },
      { type: "choose", tag: "Mimic", scene: "<p><b>A 50-year-old woman</b> with fever has jaundice, right upper pain and a dilated bile duct with stones.</p>", q: "What is this more likely to be?", sec: "ddx",
        teach: "Cholecystitis or cholangitis: gallstones, Murphy's sign, jaundice — different management (biliary drainage).",
        options: [
          { t: "Cholangitis: biliary drainage plus antibiotics", ok: true, why: "Jaundice with a dilated duct and stones.", ref: "Chapter differential diagnosis" },
          { t: "Amoebic abscess", ok: false, why: "Jaundice and a dilated duct point to the biliary tree." },
          { t: "Hydatid cyst", ok: false, why: "No cyst is seen on ultrasound." },
          { t: "Hepatitis E", ok: false, why: "Dilated duct with stones means obstruction." }
        ] }
    ],
    debrief: `<ul><li><b>Suspect:</b> fever + RUQ pain + tender liver; ultrasound; CXR raised right diaphragm.</li>
      <li><b>Amoebic:</b> young, alcohol, single right lobe, sterile cultures → metronidazole 750 mg 8-hourly 7–10 days + luminal agent.</li>
      <li><b>Aspirate:</b> large, left lobe, impending rupture, no response.</li>
      <li><b>Pyogenic:</b> older, diabetes, biliary → ceftriaxone 2 g + metronidazole ≥4 weeks; drain over 5 cm.</li>
      <li><b>Unsure:</b> treat as pyogenic. Left lobe → pericardial rupture risk.</li></ul>`
  });
})();
