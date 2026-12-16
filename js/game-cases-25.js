/* Clinical Quest cases, set 25 (17 Dec 2026): first Senior-Resident-band (band 5, diff 5) set —
   acute liver failure in late pregnancy, myasthenic crisis, postpartum thyroid storm,
   postpartum cerebral venous thrombosis, Japanese encephalitis in a child.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Acute liver failure in pregnancy ===================== */
  add({
    id: "alf-pregnant-hev", chapter: "acute-liver-failure-adult", chapterTitle: "Acute & Acute-on-Chronic Liver Failure",
    title: "Drowsy at thirty-two weeks", teaser: "Jaundiced after a village hepatitis outbreak, now drowsy, INR 2.4, glucose 2.8. Two lives, hours to act.", specialty: "Medicine", hue: 45, level: 5, diff: 5, band: 5,
    badge: "Glucose, Brain, Transfer", diagnosis: "Acute liver failure from hepatitis E in the third trimester",
    patient: "Woman, 26 years, 32 weeks pregnant", setting: "Sarpang hospital, emergency",
    vitals: { BP: "96/58", Pulse: "118", RR: "24", Temp: "37.6 °C", GCS: "13" }, start: 45, target: 145,
    decay: { grace: 140, every: 10, drop: 6, why: "Hypoglycaemia and cerebral oedema progressed while care was delayed." },
    objectives: [
      { t: "Define acute liver failure and separate it from cirrhosis", stages: [3] },
      { t: "Correct glucose and start the first-hour bundle", stages: [4, 5] },
      { t: "Avoid FFP, lactulose and sedatives; protect the brain", stages: [6, 7] },
      { t: "Consider pregnancy causes and transfer early", stages: [8, 9] },
      { t: "Recognise raised ICP and infection as she deteriorates", stages: [10, 11] }
    ],
    pitfalls: [
      { id: "ffp-inr", t: "FFP just to correct the INR." },
      { id: "sedate", t: "Sedatives for agitation in ALF." },
      { id: "lactulose-alf", t: "Lactulose in acute liver failure." },
      { id: "late-transfer", t: "Delaying transfer to ICU." },
      { id: "miss-hypo", t: "Missing hypoglycaemia masked by encephalopathy." }
    ],
    intro: "<p>A 26-year-old at <b>32 weeks</b> has had <b>1 week of jaundice</b> after a hepatitis outbreak in her village. Today she is <b>drowsy and confused</b>. INR 2.4, glucose 2.8 mmol/L.</p>",
    stages: [
      { type: "history", q: "Ask her family quickly.", items: [
        { t: "Previous liver disease, alcohol, ascites?", a: "<b>None; never drank.</b>", k: "key", why: "ALF requires no pre-existing liver disease; otherwise think ACLF.", sec: "overview" },
        { t: "Medicines: paracetamol, herbal remedies, anti-TB drugs?", a: "Paracetamol 2–3 tablets a day for a week; no herbs.", k: "key", why: "Paracetamol and drugs are causes; level needed.", sec: "invest" },
        { t: "Headache, high BP, abdominal pain, vomiting?", a: "Vomiting; no headache.", k: "key", why: "AFLP and HELLP are pregnancy-specific causes.", sec: "overview" },
        { t: "Fetal movements?", a: "Reduced since yesterday.", k: "ok", why: "Fetal wellbeing needs obstetric assessment.", sec: "manage" },
        { t: "Bleeding?", a: "None.", k: "ok", why: "Bleeding is uncommon despite high INR.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Mental state, flap", a: "<b>Drowsy, disoriented, asterixis (grade 2).</b>", k: "key", why: "Encephalopathy defines ALF.", sec: "presentation" },
        { t: "Abdomen", a: "<b>Jaundiced; liver not enlarged; no ascites; uterus 32 weeks.</b>", k: "key", why: "No ascites or stigmata argues against cirrhosis.", sec: "ddx" },
        { t: "BP, urine", a: "BP 96/58; no proteinuria.", k: "key", why: "Low BP like warm sepsis; no pre-eclampsia features.", sec: "presentation" },
        { t: "Pupils, pulse pattern", a: "Equal, reactive; pulse 118.", k: "ok", why: "Bradycardia with hypertension and pupil changes signal cerebral oedema.", sec: "presentation" }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "Glucose (repeat often), INR, bilirubin, ALT, creatinine, electrolytes, phosphate, lactate", tier: 2, tat: 60, a: "<b>Glucose 2.8; INR 2.4; bilirubin 14 mg/dL; ALT 2,600; creatinine 1.4; lactate 3.8.</b>", k: "key", why: "Severity and organ failures.", sec: "invest" },
        { t: "Viral serology (HEV IgM, HAV IgM, HBsAg, anti-HBc IgM), paracetamol level", tier: 2, tat: 120, a: "<b>IgM anti-HEV positive; paracetamol undetectable.</b>", k: "key", why: "Finds the cause.", sec: "invest" },
        { t: "Platelets, uric acid, blood film, ultrasound with Doppler", tier: 2, tat: 60, a: "Platelets 140; no haemolysis; liver normal size, patent veins.", k: "ok", why: "HELLP, AFLP and Budd–Chiari.", sec: "invest" },
        { t: "Cultures and chest X-ray", tier: 2, tat: 60, a: "Sent; X-ray clear.", k: "ok", why: "Infection is common and often silent.", sec: "invest" }
      ] },
      { type: "choose", tag: "Define", q: "Jaundice for 1 week, encephalopathy, INR 2.4, no prior liver disease. What is this?", sec: "overview",
        teach: "Acute liver failure: new liver injury under 26 weeks, encephalopathy + INR ≥1.5, no pre-existing liver disease. ACLF is decompensation of known cirrhosis — a different disease. Hepatitis E in late pregnancy can be fulminant.",
        options: [
          { t: "Acute liver failure from hepatitis E in late pregnancy", ok: true, why: "Encephalopathy, INR over 1.5, no chronic liver disease, IgM anti-HEV.", ref: "Merck ALF 2025" },
          { t: "Acute-on-chronic liver failure", ok: false, why: "No known cirrhosis, ascites or stigmata." },
          { t: "Severe acute hepatitis without liver failure", ok: false, why: "Encephalopathy makes it liver failure." },
          { t: "Pre-eclampsia", ok: false, why: "Normal BP and no proteinuria." }
        ] },
      { type: "choose", tag: "First minutes", q: "Glucose is 2.8. What first?", sec: "manage", heal: 15,
        teach: "Glucose: 10% dextrose infusion; check frequently (encephalopathy masks hypoglycaemia).",
        options: [
          { t: "10% dextrose infusion with glucose checks every 1–2 hours", ok: true, why: "The failing liver cannot make glucose; drowsiness hides hypoglycaemia.", ref: "Merck ALF 2025" },
          { t: "One bolus of 50% dextrose and move on", ok: false, harm: 15, pit: "miss-hypo", why: "Hypoglycaemia recurs; a continuous infusion is needed." },
          { t: "Wait for the lab glucose", ok: false, harm: 15, pit: "miss-hypo", why: "Treat hypoglycaemia now, not later." },
          { t: "Normal saline only", ok: false, harm: 15, pit: "miss-hypo", why: "No glucose to correct hypoglycaemia." }
        ] },
      { type: "choose", tag: "Bundle", multi: true, q: "What else in the first hour? Select all.", sec: "manage", heal: 10,
        teach: "First hour: acetylcysteine (for paracetamol and other causes), cultures and antibiotics at any infection sign, head up 30°, IV fluids (noradrenaline if hypotension persists), PPI/H2 blocker, vitamin K once, call ICU/liver team.",
        options: [
          { t: "Acetylcysteine infusion", ok: true, why: "Used for paracetamol and non-paracetamol ALF.", ref: "Merck ALF 2025" },
          { t: "Head up 30°, IV fluids for low BP, PPI, vitamin K once", ok: true, why: "Protects the brain, circulation and gut." },
          { t: "Call ICU and obstetrics and arrange early transfer", ok: true, why: "Deterioration in ALF is fast." },
          { t: "Admit to a general ward and review tomorrow", ok: false, harm: 20, pit: "late-transfer", why: "ALF needs ICU-level care now." }
        ] },
      { type: "choose", tag: "Do not", q: "The INR is 2.4 and she is agitated. A colleague suggests FFP, lactulose and diazepam. What is right?", sec: "manage",
        teach: "Do not give FFP just to correct INR (only for bleeding or procedures); do not give lactulose in ALF; do not sedate. INR is a prognostic marker.",
        options: [
          { t: "None of these: FFP only if bleeding or for a procedure, no lactulose in ALF, no sedatives", ok: true, why: "Each can harm: FFP hides the INR trend, lactulose distends the bowel, sedatives worsen encephalopathy.", ref: "Merck ALF 2025" },
          { t: "FFP to bring INR under 1.5", ok: false, harm: 15, pit: "ffp-inr", why: "No bleeding; INR is a prognostic marker." },
          { t: "Lactulose as in cirrhosis", ok: false, harm: 10, pit: "lactulose-alf", why: "Lactulose is for cirrhosis/ACLF, not ALF." },
          { t: "Diazepam for agitation", ok: false, harm: 20, pit: "sedate", why: "Sedatives deepen encephalopathy." }
        ] },
      { type: "choose", tag: "Why?", q: "Why are hypoglycaemia, encephalopathy and infection so common?", sec: "patho",
        teach: "Massive hepatocyte loss → ammonia ↑, glucose ↓, clotting factors ↓, immune paralysis → encephalopathy and cerebral oedema, AKI (up to 70%), shock, sepsis.",
        options: [
          { t: "Massive liver cell loss stops glucose output, ammonia clearance, clotting factor synthesis and immune defence", ok: true, why: "Each organ failure follows from lost liver function.", ref: "Merck ALF 2025" },
          { t: "Hepatitis E virus infects the brain", ok: false, why: "Encephalopathy is from ammonia and cerebral oedema." },
          { t: "Pregnancy hormones cause low glucose", ok: false, why: "Liver failure is the cause." },
          { t: "Dehydration only", ok: false, why: "Multi-organ failure from liver loss." }
        ] },
      { type: "choose", tag: "Pregnancy", q: "What pregnancy-specific steps?", sec: "manage",
        teach: "Check for AFLP and HELLP (delivery treats them); hepatitis E: obstetric ICU, avoid early induction; obstetric and ICU teams together.",
        options: [
          { t: "Exclude AFLP/HELLP (delivery treats those); for hepatitis E, obstetric ICU care without early induction", ok: true, why: "Cause decides whether delivery helps.", ref: "Merck ALF 2025; hepatitis chapter" },
          { t: "Immediate caesarean section for all ALF in pregnancy", ok: false, harm: 15, why: "Delivery treats AFLP/HELLP, not hepatitis E; early induction is avoided." },
          { t: "Ignore the pregnancy until she recovers", ok: false, harm: 10, why: "Fetal monitoring and obstetric input are needed." },
          { t: "Magnesium for seizure prevention", ok: false, harm: 5, why: "There is no pre-eclampsia here." }
        ] },
      { type: "choose", tag: "Transfer", q: "Where should she be managed?", sec: "manage",
        teach: "ICU at, or in contact with, a transplant-capable centre; transfer early. Liver transplantation requires referral abroad — discuss early.",
        options: [
          { t: "Early transfer to ICU (JDWNRH) with liver and obstetric teams; discuss transplant referral early", ok: true, why: "Transplant is the definitive treatment for non-recovery.", ref: "Merck ALF 2025" },
          { t: "Keep her until she reaches grade 4 coma", ok: false, harm: 25, pit: "late-transfer", why: "Transfer becomes unsafe as coma deepens." },
          { t: "Discharge once glucose is normal", ok: false, harm: 30, why: "Liver failure continues after glucose is fixed." },
          { t: "Transfer only after delivery", ok: false, harm: 15, pit: "late-transfer", why: "Waiting delays life-saving care." }
        ] },
      { type: "choose", tag: "Raised ICP", scene: "<p><b>Six hours later</b>: deeper coma, BP 168/96, pulse 54, sluggish right pupil.</p>", vitals: { BP: "168/96", Pulse: "54", GCS: "7" }, q: "What is happening and what do you do?", sec: "manage",
        teach: "Cerebral oedema: deepening coma, bradycardia with hypertension, pupil changes. Head up 30°, early intubation for grade 3–4, mannitol 0.5–1 g/kg (not with AKI), avoid sedatives except for intubation, renal replacement for high ammonia.",
        options: [
          { t: "Cerebral oedema: intubate, head up 30°, mannitol 0.5–1 g/kg (watch kidneys), urgent ICU", ok: true, why: "Cushing response and pupil change signal herniation risk.", ref: "Merck ALF 2025" },
          { t: "Lower BP with IV labetalol", ok: false, harm: 25, why: "High BP maintains brain perfusion against raised ICP." },
          { t: "Give lactulose enemas", ok: false, harm: 15, pit: "lactulose-alf", why: "Does not treat cerebral oedema in ALF." },
          { t: "Mannitol 5–10 g/kg", ok: false, harm: 25, why: "Tenfold: the dose is 0.5–1 g/kg." }
        ] },
      { type: "choose", tag: "Infection", scene: "<p><b>Day 2</b>: new fever 38.6 °C, BP falling, creatinine rising.</p>", vitals: { Temp: "38.6 °C", BP: "88/50" }, q: "What now?", sec: "manage",
        teach: "Infection: antibiotics/antifungals at the first sign (fever, worsening haemodynamics, mental state or kidneys). Noradrenaline if hypotension persists after fluids; creatinine (not urea) for kidney function.",
        options: [
          { t: "Cultures and broad-spectrum antibiotics now; fluids then noradrenaline; monitor creatinine", ok: true, why: "Immune paralysis makes sepsis common and lethal in ALF.", ref: "Merck ALF 2025" },
          { t: "Wait for culture results", ok: false, harm: 20, why: "Treat infection at the first sign." },
          { t: "Paracetamol only", ok: false, harm: 20, why: "Paracetamol alone misses sepsis." },
          { t: "Stop dextrose to save fluid", ok: false, harm: 20, pit: "miss-hypo", why: "Hypoglycaemia returns without dextrose." }
        ] }
    ],
    debrief: `<ul><li><b>ALF:</b> under 26 weeks, encephalopathy + INR ≥1.5, no prior liver disease (ACLF is different).</li>
      <li><b>First hour:</b> 10% dextrose + frequent glucose, acetylcysteine, cultures/antibiotics at any sign, head up 30°, fluids ± noradrenaline, PPI, vitamin K once, ICU.</li>
      <li><b>Do not:</b> FFP for INR alone, lactulose in ALF, sedatives.</li>
      <li><b>Pregnancy:</b> AFLP/HELLP → delivery; hepatitis E → obstetric ICU, no early induction.</li>
      <li><b>Cerebral oedema:</b> coma, bradycardia + hypertension, pupils → intubate, mannitol 0.5–1 g/kg. Transfer early.</li></ul>`
  });

  /* ===================== 2. Myasthenic crisis ===================== */
  add({
    id: "myasthenia-choking-tea", chapter: "myasthenia-adult", chapterTitle: "Myasthenia Gravis",
    title: "She chokes on her tea", teaser: "Drooping eyelids by evening, now choking and breathless with a chest infection. The danger is silent respiratory failure.", specialty: "Neurology", hue: 260, level: 5, diff: 5, band: 5,
    badge: "Count to Twenty", diagnosis: "Generalised myasthenia gravis with impending myasthenic crisis (infection-triggered)",
    patient: "Woman, 28 years", setting: "Trashigang hospital, then JDWNRH",
    vitals: { RR: "28", SpO2: "95%", Pulse: "112", Temp: "38.2 °C" }, start: 45, target: 70,
    decay: { grace: 75, every: 10, drop: 7, why: "Breathing muscles weakened further while the airway plan waited." },
    objectives: [
      { t: "Recognise fatigable weakness and bulbar danger", stages: [3] },
      { t: "Assess breathing correctly — not by oxygen saturation", stages: [4] },
      { t: "Treat the crisis: ICU, IVIg or PLEX, early ventilation", stages: [5, 6] },
      { t: "Avoid drugs that worsen MG and handle steroids safely", stages: [7, 8] },
      { t: "Plan long-term treatment and thymus imaging", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "trust-spo2", t: "Waiting for low oxygen before ventilating." },
      { id: "bad-drug", t: "Aminoglycosides, macrolides, fluoroquinolones, magnesium or beta-blockers in MG." },
      { id: "high-steroid", t: "High-dose steroids at once without crisis cover." },
      { id: "miss-mimic", t: "Missing snake envenoming, botulism or organophosphate poisoning." }
    ],
    intro: "<p>A 28-year-old has had <b>drooping eyelids and double vision by evening for 2 months</b>. Now she <b>chokes on tea</b>, her voice is nasal, and she has a cough and fever. She is breathless lying flat.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "Does weakness worsen with use and improve with rest?", a: "<b>Yes: fine in the morning, worse by evening.</b>", k: "key", why: "Fatigability is the hallmark of MG.", sec: "presentation" },
        { t: "Breathless lying flat, weak cough?", a: "<b>Yes, since yesterday.</b>", k: "key", why: "Impending crisis.", sec: "presentation" },
        { t: "Snake bite, pesticide exposure, home-canned food?", a: "None.", k: "key", why: "Krait/cobra envenoming, organophosphates and botulism mimic MG.", sec: "ddx" },
        { t: "New medicines?", a: "A pharmacy gave azithromycin yesterday.", k: "key", why: "Macrolides can worsen MG.", sec: "drugs" },
        { t: "Numbness, tingling?", a: "None.", k: "ok", why: "Sensation is normal in MG.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Eyes: sustained upgaze for 60 seconds", a: "<b>Ptosis worsens after 60 seconds.</b>", k: "key", why: "Fatigable ptosis.", sec: "presentation" },
        { t: "Bulbar and neck flexors", a: "<b>Nasal speech; weak neck flexion; pooled saliva.</b>", k: "key", why: "Bulbar weakness threatens the airway.", sec: "presentation" },
        { t: "Reflexes and sensation", a: "Normal.", k: "key", why: "Normal reflexes argue against GBS.", sec: "ddx" },
        { t: "Chest", a: "Right basal crackles.", k: "ok", why: "Infection is a crisis trigger.", sec: "presentation" }
      ] },
      { type: "tests", q: "Bedside breathing tests and investigations.", items: [
        { t: "Count to 20 in one breath; vital capacity", tier: 1, tat: 3, a: "<b>Reaches 9; VC 1.1 L and falling.</b>", k: "key", why: "Bedside measures of respiratory muscle strength.", sec: "invest" },
        { t: "Swallowing assessment", tier: 1, tat: 5, a: "Coughs on sips of water.", k: "key", why: "Unsafe swallow → nil by mouth.", sec: "manage" },
        { t: "Ice-pack test on the ptosis", tier: 1, tat: 3, a: "Ptosis improves.", k: "ok", why: "Supports MG at the bedside.", sec: "invest" },
        { t: "AChR antibodies, TFTs, CT chest (later)", tier: 3, tat: 1440, a: "AChR antibodies positive (later).", k: "ok", why: "Confirms diagnosis; thymoma screen.", sec: "invest" },
        { t: "Rely on SpO₂ and ABG to decide ventilation", tier: 1, tat: 10, a: "SpO₂ 95%; PaCO₂ normal.", k: "harm", why: "Gases are late signs in neuromuscular failure.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Fatigable ptosis, bulbar weakness, normal reflexes and sensation, worse with infection. What is it?", sec: "presentation",
        teach: "MG: autoimmune attack on the neuromuscular junction (usually AChR antibodies); weakness worsens with use and improves with rest; eyes first; danger from bulbar and breathing muscles. Triggers: infection, surgery, pregnancy, stopping treatment, new drugs.",
        options: [
          { t: "Generalised myasthenia gravis with impending crisis, triggered by infection and azithromycin", ok: true, why: "Fatigable weakness with bulbar and respiratory involvement.", ref: "Sanders 2016 international consensus" },
          { t: "Guillain–Barré syndrome", ok: false, why: "Reflexes are normal; GBS is areflexic." },
          { t: "Brainstem stroke", ok: false, why: "Two-month fluctuating course; no sudden onset." },
          { t: "Anxiety", ok: false, harm: 15, why: "Objective fatigable weakness and falling VC." }
        ] },
      { type: "choose", tag: "Breathing", q: "SpO₂ is 95%. Is her breathing safe?", sec: "invest",
        teach: "Breathing: count to 20 in one breath, vital capacity, swallowing; blood gases are a late sign. Intubate or start NIV early for failing breathing — do not wait for low oxygen.",
        options: [
          { t: "No: count of 9 and falling VC mean respiratory muscle failure; oxygen falls late", ok: true, why: "Neuromuscular failure is silent until sudden collapse.", ref: "Sanders 2016" },
          { t: "Yes: SpO₂ 95% is fine", ok: false, harm: 25, pit: "trust-spo2", why: "Saturation stays normal until arrest." },
          { t: "Wait for PaCO₂ to rise", ok: false, harm: 25, pit: "trust-spo2", why: "A rising CO₂ is a pre-arrest sign." },
          { t: "Give high-flow oxygen and observe", ok: false, harm: 15, pit: "trust-spo2", why: "Oxygen hides hypoventilation." }
        ] },
      { type: "choose", tag: "Crisis", q: "What is the crisis plan?", sec: "manage", heal: 20,
        teach: "Admit with ICU access; monitor breathing and swallowing several times daily; nil by mouth if swallowing unsafe; IVIg or plasma exchange (PLEX faster; not in sepsis; IVIg not in renal failure or hypercoagulable states); intubate or NIV early; treat infection; review drugs. Pyridostigmine often paused when ventilated (secretions).",
        options: [
          { t: "ICU, nil by mouth, early NIV or intubation, IVIg or PLEX, treat the pneumonia, stop azithromycin", ok: true, why: "Rapid immunotherapy and airway protection save lives in crisis.", ref: "Sanders 2016; Narayanaswami 2021" },
          { t: "Increase neostigmine and send to the ward", ok: false, harm: 20, why: "Cholinesterase inhibitors do not stop a crisis and increase secretions." },
          { t: "Oral feeding to keep strength up", ok: false, harm: 15, why: "Unsafe swallow risks aspiration." },
          { t: "Observe overnight on the ward", ok: false, harm: 25, why: "Respiratory failure can come within hours." }
        ] },
      { type: "choose", tag: "Antibiotic", q: "Which antibiotic for her pneumonia?", sec: "drugs",
        teach: "Drugs that can worsen MG: aminoglycosides (gentamicin), fluoroquinolones, macrolides (azithromycin), IV magnesium, beta-blockers, quinine/chloroquine, neuromuscular blockers, checkpoint inhibitors.",
        options: [
          { t: "A beta-lactam such as ceftriaxone or co-amoxiclav; avoid macrolides, quinolones and aminoglycosides", ok: true, why: "Treats pneumonia without worsening neuromuscular transmission.", ref: "Chapter drug-safety list" },
          { t: "Continue azithromycin", ok: false, harm: 15, pit: "bad-drug", why: "Macrolides can precipitate crisis." },
          { t: "Add gentamicin", ok: false, harm: 20, pit: "bad-drug", why: "Aminoglycosides block neuromuscular transmission." },
          { t: "Levofloxacin", ok: false, harm: 15, pit: "bad-drug", why: "Fluoroquinolones worsen MG." }
        ] },
      { type: "choose", tag: "Steroids", q: "When starting prednisolone in generalised MG, what must you know?", sec: "manage",
        teach: "Prednisolone if goals not met on pyridostigmine: start low and increase slowly in generalised MG (risk of early worsening); in crisis steroids may first worsen weakness — give with IVIg/PLEX cover and ICU access; taper once goals are met.",
        options: [
          { t: "Steroids can first worsen weakness: start low and increase slowly, or start under IVIg/PLEX cover in ICU", ok: true, why: "Early steroid-induced worsening can tip into crisis.", ref: "Sanders 2016" },
          { t: "High-dose prednisolone on the ward without monitoring", ok: false, harm: 20, pit: "high-steroid", why: "Risks steroid-induced crisis." },
          { t: "Steroids are never used in MG", ok: false, why: "Prednisolone is the main immunotherapy." },
          { t: "Stop steroids as soon as she improves", ok: false, why: "Taper once goals are met; low dose may continue." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does her weakness worsen with repeated use?", sec: "patho",
        teach: "Antibodies to AChR (or MuSK/LRP4) reduce working receptors; with repeated firing less acetylcholine is released, and with fewer receptors transmission fails — fatigable weakness.",
        options: [
          { t: "Antibodies reduce acetylcholine receptors, so repeated nerve firing fails to trigger the muscle", ok: true, why: "Explains fatigability and the ice-pack and drug effects.", ref: "Sanders 2016" },
          { t: "The nerves are damaged", ok: false, why: "Sensation and reflexes are normal." },
          { t: "The muscles are inflamed", ok: false, why: "The problem is at the junction." },
          { t: "Low potassium", ok: false, why: "MG is antibody-mediated, not electrolytes." }
        ] },
      { type: "choose", tag: "Thymus", q: "After recovery, what investigation and surgery should be considered?", sec: "manage",
        teach: "CT chest for thymoma in all patients (remove all thymomas). Non-thymomatous AChR-positive generalised MG aged 18–50: consider early thymectomy when stable.",
        options: [
          { t: "CT chest for thymoma; thymectomy (she is 28 with AChR-positive generalised MG) when stable", ok: true, why: "Thymectomy improves outcomes in this group.", ref: "Narayanaswami 2021" },
          { t: "No imaging needed", ok: false, harm: 10, why: "All patients need thymoma screening." },
          { t: "Thymectomy during the crisis", ok: false, harm: 15, why: "Thymectomy is done when stable." },
          { t: "Only for patients over 60", ok: false, why: "Benefit is shown for 18–50." }
        ] },
      { type: "choose", tag: "Eclampsia", scene: "<p><b>Two years later</b> she is pregnant with severe pre-eclampsia, and a resident prepares IV magnesium sulfate.</p>", q: "What is right?", sec: "drugs",
        teach: "Magnesium sulfate is not recommended for eclampsia in MG — it can precipitate crisis. Use an alternative anticonvulsant with specialist advice; methotrexate and mycophenolate are contraindicated in pregnancy.",
        options: [
          { t: "Avoid magnesium sulfate; use an alternative anticonvulsant with neurology and obstetric advice", ok: true, why: "Magnesium blocks neuromuscular transmission.", ref: "Sanders 2016" },
          { t: "Give the standard magnesium regimen", ok: false, harm: 25, pit: "bad-drug", why: "Can cause respiratory failure in MG." },
          { t: "Double the magnesium dose", ok: false, harm: 30, pit: "bad-drug", why: "Even more dangerous in MG." },
          { t: "Start methotrexate", ok: false, harm: 20, why: "Contraindicated in pregnancy." }
        ] },
      { type: "choose", tag: "Mimic", scene: "<p><b>A farmer</b> wakes at 4 am with ptosis, difficulty swallowing and abdominal pain after sleeping on the floor; no visible bite.</p>", q: "What must you think of?", sec: "ddx",
        teach: "Botulism and snake envenoming (krait, cobra) cause acute descending paralysis with ptosis; organophosphate poisoning causes secretions and miosis.",
        options: [
          { t: "Krait envenoming: give antivenom and prepare to ventilate", ok: true, why: "Night-time floor sleeping, abdominal pain, ptosis — a classic krait bite with no visible mark.", ref: "Chapter differential; snakebite protocol" },
          { t: "New MG: pyridostigmine and home", ok: false, harm: 25, pit: "miss-mimic", why: "Missing envenoming is fatal." },
          { t: "Anxiety", ok: false, harm: 25, pit: "miss-mimic", why: "This is objective paralysis." },
          { t: "Stroke", ok: false, harm: 15, pit: "miss-mimic", why: "Bilateral ptosis and bulbar palsy after night exposure." }
        ] }
    ],
    debrief: `<ul><li><b>MG:</b> fatigable ptosis, diplopia, bulbar weakness; normal sensation and reflexes.</li>
      <li><b>Breathing:</b> count to 20, VC, swallow — SpO₂ and gases are late. Ventilate early.</li>
      <li><b>Crisis:</b> ICU, nil by mouth, IVIg or PLEX, treat trigger, stop culprit drugs.</li>
      <li><b>Avoid:</b> aminoglycosides, macrolides, quinolones, IV magnesium, beta-blockers.</li>
      <li><b>Steroids</b> start low/slow (early worsening). CT for thymoma; thymectomy 18–50 AChR+.</li>
      <li><b>Mimics:</b> krait/cobra, botulism, organophosphates, GBS.</li></ul>`
  });

  /* ===================== 3. Thyroid storm ===================== */
  add({
    id: "thyroid-storm-postpartum", chapter: "thyroid-adult", chapterTitle: "Thyroid Disease: Hypothyroidism & Hyperthyroidism — Adults",
    title: "Racing heart after delivery", teaser: "Ten days after birth: fever 39.8, heart rate 160, agitated and vomiting. She stopped her carbimazole in pregnancy.", specialty: "Endocrinology", hue: 15, level: 5, diff: 5, band: 5,
    badge: "Block, Cool, Steroid", diagnosis: "Thyroid storm (Graves' disease) triggered by delivery, infection and stopped carbimazole",
    patient: "Woman, 30 years, 10 days postpartum", setting: "Paro hospital, then ICU",
    vitals: { Temp: "39.8 °C", Pulse: "160 (AF)", BP: "150/60", RR: "28", SpO2: "94%" }, start: 45, target: 145,
    decay: { grace: 140, every: 10, drop: 6, why: "Uncontrolled thyrotoxicosis strained the heart and brain while treatment waited." },
    objectives: [
      { t: "Recognise thyroid storm and score it", stages: [3, 4] },
      { t: "Give the storm bundle in the right order and doses", stages: [5, 6] },
      { t: "Cool safely and treat the trigger", stages: [7, 8] },
      { t: "Handle agranulocytosis and myxoedema coma", stages: [10, 11] }
    ],
    pitfalls: [
      { id: "aspirin", t: "Aspirin for fever in thyroid storm." },
      { id: "iodine-first", t: "Iodine before the thionamide." },
      { id: "miss-agranulocytosis", t: "Ignoring sore throat and fever on carbimazole." },
      { id: "thyroxine-first", t: "Thyroxine before hydrocortisone in myxoedema coma." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 30-year-old, <b>10 days after delivery</b>, has <b>fever 39.8 °C</b>, a racing irregular heart, agitation, vomiting and diarrhoea. She had Graves' disease and <b>stopped carbimazole</b> when she became pregnant.</p>",
    stages: [
      { type: "history", q: "Ask quickly.", items: [
        { t: "Thyroid history and medicines", a: "<b>Graves' disease; stopped carbimazole 9 months ago.</b>", k: "key", why: "Stopped treatment is a storm trigger.", sec: "presentation" },
        { t: "Infection: cough, urine, breast, wound?", a: "<b>Painful red right breast.</b>", k: "key", why: "Infection and delivery trigger storm.", sec: "presentation" },
        { t: "Asthma?", a: "No.", k: "key", why: "Propranolol is avoided in asthma.", sec: "drugs" },
        { t: "Breathlessness, ankle swelling?", a: "Breathless lying flat.", k: "ok", why: "Heart failure is a storm feature.", sec: "presentation" },
        { t: "Breastfeeding?", a: "Yes.", k: "ok", why: "Affects drug choice and counselling later.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Mental state", a: "<b>Agitated, disoriented.</b>", k: "key", why: "CNS dysfunction scores heavily.", sec: "presentation" },
        { t: "Heart and lungs", a: "<b>AF 160, basal crackles, raised JVP.</b>", k: "key", why: "AF and heart failure.", sec: "presentation" },
        { t: "Neck and eyes", a: "Diffuse goitre with bruit; lid retraction.", k: "key", why: "Graves' disease.", sec: "presentation" },
        { t: "Skin, breast", a: "Jaundice mild; tender red breast segment.", k: "ok", why: "Jaundice and an infective trigger.", sec: "presentation" }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "TSH, free T4", tier: 2, tat: 120, a: "<b>TSH under 0.01; free T4 four times normal.</b>", k: "key", why: "Confirms thyrotoxicosis (do not wait for it to treat).", sec: "invest" },
        { t: "ECG", tier: 1, tat: 5, a: "AF 160.", k: "key", why: "Rhythm and rate.", sec: "invest" },
        { t: "FBC, LFT, glucose, electrolytes, cultures", tier: 2, tat: 60, a: "WBC 15; bilirubin 2.4; glucose 7.8.", k: "ok", why: "Infection, liver, baseline before thionamide.", sec: "invest" },
        { t: "Breast ultrasound", tier: 2, tat: 30, a: "Mastitis, no abscess.", k: "ok", why: "Source of infection.", sec: "invest" }
      ] },
      { type: "choose", tag: "Recognise", q: "Fever, AF 160, heart failure, delirium, vomiting, jaundice after delivery in untreated Graves'. What is it?", sec: "presentation",
        teach: "Thyroid storm: fever, agitation or delirium, heart rate over 140, AF, heart failure, vomiting, jaundice, often after infection, surgery or delivery. Burch–Wartofsky 45+ = storm → HDU/ICU.",
        options: [
          { t: "Thyroid storm", ok: true, why: "Decompensated thyrotoxicosis with multi-organ involvement and clear triggers.", ref: "Burch & Wartofsky 1993; ATA 2016" },
          { t: "Puerperal sepsis only", ok: false, why: "Mastitis is the trigger; AF 160, goitre and suppressed TSH mean storm." },
          { t: "Postpartum thyroiditis", ok: false, why: "Known Graves' with a bruit and storm features." },
          { t: "Panic attack", ok: false, harm: 20, why: "Fever, AF, heart failure." }
        ] },
      { type: "choose", tag: "Score", q: "Temp 39.8 (25), HR 160 (25), AF (10), moderate HF (10), delirium (20), jaundice (20), trigger (10). Burch–Wartofsky?", sec: "staging",
        teach: "Burch–Wartofsky: 45 or more = thyroid storm; 25–44 impending; under 25 unlikely.",
        options: [
          { t: "About 120: thyroid storm (45 or more)", ok: true, why: "Far above the storm threshold.", ref: "Burch & Wartofsky 1993" },
          { t: "30: impending only", ok: false, why: "The items add up to well over 45." },
          { t: "Under 25: unlikely", ok: false, harm: 10, why: "This is clearly thyroid storm." },
          { t: "Scores do not matter", ok: false, why: "The score supports the decision to go to ICU." }
        ] },
      { type: "choose", tag: "Bundle", q: "What treatment, in what order?", sec: "manage", heal: 20,
        teach: "HDU/ICU; propranolol 60–80 mg orally every 4 hours; carbimazole 20–30 mg every 6 hours (PTU if available); hydrocortisone 100 mg IV every 8 hours; iodine 1 hour after the thionamide where available; fluids, cooling, paracetamol; treat the trigger.",
        options: [
          { t: "Propranolol 60–80 mg 4-hourly, carbimazole 20–30 mg 6-hourly, hydrocortisone 100 mg IV 8-hourly, then iodine 1 hour after the thionamide", ok: true, why: "Blocks hormone effects, synthesis and conversion in the right sequence.", ref: "ATA 2016; chapter" },
          { t: "Iodine first, then carbimazole tomorrow", ok: false, harm: 20, pit: "iodine-first", why: "Iodine before a thionamide fuels more hormone synthesis." },
          { t: "Propranolol 600–800 mg 4-hourly", ok: false, harm: 25, pit: "dose-error", why: "A tenfold propranolol dose error." },
          { t: "Carbimazole 5 mg daily only", ok: false, harm: 15, why: "Far too little for storm." }
        ] },
      { type: "choose", tag: "Why?", q: "Why are hydrocortisone and propranolol both used?", sec: "patho",
        teach: "T4 is converted to active T3 in tissues; T3 sets heart rate and heat production. Beta-blockade controls adrenergic effects (and high-dose propranolol reduces conversion); hydrocortisone reduces T4→T3 conversion and covers relative adrenal insufficiency.",
        options: [
          { t: "Propranolol blocks adrenergic effects; hydrocortisone reduces T4-to-T3 conversion and covers adrenal reserve", ok: true, why: "Each drug hits a different step.", ref: "ATA 2016" },
          { t: "Both stop the thyroid making hormone", ok: false, why: "That is the thionamide's role." },
          { t: "Hydrocortisone treats the infection", ok: false, why: "Steroids do not treat infection." },
          { t: "Propranolol cures Graves'", ok: false, why: "It controls symptoms only." }
        ] },
      { type: "choose", tag: "Fever", q: "How do you treat the fever?", sec: "manage",
        teach: "Cooling and paracetamol 1 g 6-hourly — not aspirin (displaces thyroid hormone from binding proteins).",
        options: [
          { t: "Paracetamol 1 g 6-hourly and active cooling; no aspirin", ok: true, why: "Aspirin raises free hormone levels.", ref: "Chapter drug table" },
          { t: "Aspirin", ok: false, harm: 15, pit: "aspirin", why: "Displaces T4 from binding proteins." },
          { t: "No treatment for fever", ok: false, harm: 10, why: "Hyperthermia worsens storm." },
          { t: "Paracetamol 10 g", ok: false, harm: 30, pit: "dose-error", why: "Tenfold and badly hepatotoxic." }
        ] },
      { type: "choose", tag: "Trigger", q: "What about the breast infection and fluids?", sec: "manage",
        teach: "Treat the trigger (infection, delivery, missed tablets); IV fluids for losses from fever, vomiting and diarrhoea — carefully with heart failure.",
        options: [
          { t: "Antibiotics for mastitis, careful IV fluids guided by heart failure signs", ok: true, why: "Removing the trigger helps settle storm.", ref: "ATA 2016" },
          { t: "Ignore the breast until the storm settles", ok: false, harm: 15, why: "Ongoing infection drives the storm." },
          { t: "Large rapid fluid boluses", ok: false, harm: 15, why: "She has heart failure already." },
          { t: "Stop breastfeeding as the main treatment", ok: false, why: "Stopping feeds does not treat storm." }
        ] },
      { type: "choose", tag: "Breastfeeding", q: "She asks whether she can breastfeed on carbimazole later.", sec: "manage",
        teach: "Carbimazole at maintenance doses is compatible with breastfeeding (ATA 2017) — take after a feed; avoid carbimazole in the first trimester of pregnancy (PTU then). (Applies after the storm, once well.)",
        options: [
          { t: "Yes, at maintenance doses, ideally after a feed; discuss contraception and future pregnancy planning", ok: true, why: "Low milk transfer at usual doses.", ref: "ATA 2017 pregnancy/postpartum" },
          { t: "Never breastfeed on carbimazole", ok: false, why: "Maintenance doses are compatible." },
          { t: "Stop carbimazole to breastfeed", ok: false, harm: 20, why: "Stopping caused this storm." },
          { t: "Switch to iodine permanently", ok: false, harm: 10, why: "Iodine is only a short-term storm adjunct." }
        ] },
      { type: "choose", tag: "Agranulocytosis", scene: "<p><b>Three weeks later</b> on carbimazole she phones with a sore throat and fever 38.8 °C.</p>", q: "What do you advise?", sec: "drugs",
        teach: "Carbimazole: sore throat or fever → stop and get a blood count (agranulocytosis). Neutrophils under 0.5 → refer immediately.",
        options: [
          { t: "Stop carbimazole and come now for an urgent blood count", ok: true, why: "Agranulocytosis can cause overwhelming sepsis.", ref: "ATA 2016; chapter" },
          { t: "Gargle and continue", ok: false, harm: 25, pit: "miss-agranulocytosis", why: "Could be life-threatening neutropenia." },
          { t: "Amoxicillin over the phone", ok: false, harm: 20, pit: "miss-agranulocytosis", why: "Antibiotics alone miss neutropenia." },
          { t: "Double carbimazole", ok: false, harm: 25, pit: "miss-agranulocytosis", why: "Doubling the drug is dangerous." }
        ] },
      { type: "choose", tag: "Myxoedema", scene: "<p><b>A 76-year-old</b> with untreated hypothyroidism is found drowsy in winter: temperature 33.8 °C, pulse 44, Na 122, glucose 3.2.</p>", vitals: { Temp: "33.8 °C", Pulse: "44" }, q: "What is the order of treatment?", sec: "manage",
        teach: "Myxoedema coma: ICU; warm slowly; support breathing; correct glucose and sodium; treat infection. Hydrocortisone 100 mg IV 8-hourly before thyroxine; IV thyroxine not on NEML — levothyroxine 200–400 µg by NG tube as a loading dose, then 50–100 µg daily (lower in heart disease).",
        options: [
          { t: "ICU, slow warming, glucose, hydrocortisone 100 mg IV first, then levothyroxine 200–400 µg by NG loading", ok: true, why: "Thyroxine before steroid can precipitate adrenal crisis.", ref: "ATA 2014 hypothyroidism; chapter" },
          { t: "Thyroxine first, steroid if needed", ok: false, harm: 20, pit: "thyroxine-first", why: "Thyroxine first risks adrenal crisis." },
          { t: "Rapid active rewarming with hot blankets", ok: false, harm: 15, why: "Warm slowly to avoid vasodilatory collapse." },
          { t: "Levothyroxine 25 µg daily only", ok: false, harm: 15, why: "That dose is too slow for coma." }
        ] }
    ],
    debrief: `<ul><li><b>Storm:</b> fever, HR over 140, AF, heart failure, delirium, GI/jaundice after a trigger; Burch–Wartofsky ≥45 → ICU.</li>
      <li><b>Bundle:</b> propranolol 60–80 mg 4-hourly, carbimazole 20–30 mg 6-hourly (PTU if available), hydrocortisone 100 mg IV 8-hourly, <b>iodine 1 h after thionamide</b>.</li>
      <li><b>Paracetamol and cooling — not aspirin.</b> Treat the trigger.</li>
      <li><b>Carbimazole + sore throat/fever</b> → stop, urgent FBC.</li>
      <li><b>Myxoedema coma:</b> hydrocortisone before thyroxine; NG levothyroxine 200–400 µg load; warm slowly.</li></ul>`
  });

  /* ===================== 4. Postpartum cerebral venous thrombosis ===================== */
  add({
    id: "cvt-postpartum", chapter: "cerebral-venous-thrombosis", chapterTitle: "Cerebral venous thrombosis (adult)",
    title: "Headache, then a seizure", teaser: "Ten days after delivery: a worsening headache, then a fit. Eclampsia — or a clot in the brain's veins?", specialty: "Neurology", hue: 240, level: 5, diff: 5, band: 5,
    badge: "Anticoagulate Through Blood", diagnosis: "Cerebral venous sinus thrombosis with haemorrhagic venous infarct",
    patient: "Woman, 25 years, 60 kg, 10 days postpartum", setting: "JDWNRH emergency",
    vitals: { BP: "128/80", Pulse: "96", Temp: "37.2 °C", GCS: "14" }, start: 45, target: 85,
    decay: { grace: 90, every: 10, drop: 6, why: "Venous congestion and oedema worsened while anticoagulation waited." },
    objectives: [
      { t: "Think of CVT in a postpartum headache with seizure, alongside eclampsia", stages: [3] },
      { t: "Choose the right imaging", stages: [4] },
      { t: "Anticoagulate even with haemorrhagic infarct, and control seizures", stages: [5, 6, 7] },
      { t: "Manage deterioration and long-term anticoagulation", stages: [8, 9, 10] }
    ],
    pitfalls: [
      { id: "withhold-lmwh", t: "Withholding anticoagulation because of haemorrhage on CT." },
      { id: "ct-only", t: "Stopping at a normal plain CT." },
      { id: "oestrogen", t: "Restarting oestrogen contraception." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 25-year-old, <b>10 days after delivery</b>, has had a <b>worsening headache for 4 days</b>, now with blurred vision, and had a <b>generalised seizure</b> at home.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "Headache pattern: sudden or progressive? Worse lying down?", a: "<b>Progressive over 4 days, worse in the morning and lying down.</b>", k: "key", why: "Raised ICP pattern; thunderclap suggests SAH.", sec: "presentation" },
        { t: "BP and urine protein in pregnancy?", a: "<b>Normal BP throughout; no protein.</b>", k: "key", why: "Eclampsia/PRES is the main differential.", sec: "ddx" },
        { t: "Weakness, speech problems?", a: "Right hand clumsy since this morning.", k: "key", why: "Focal deficit from venous infarct.", sec: "presentation" },
        { t: "Ear or sinus infection, contraceptive pill, clots in family?", a: "None; planning the combined pill.", k: "ok", why: "Infection, OCP and thrombophilia are causes.", sec: "invest" },
        { t: "Fever, neck stiffness?", a: "No.", k: "ok", why: "Meningitis and abscess differentials.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Fundi", a: "<b>Bilateral papilloedema.</b>", k: "key", why: "Raised ICP from blocked CSF absorption.", sec: "presentation" },
        { t: "Neurology", a: "<b>Mild right arm weakness; mild word-finding difficulty.</b>", k: "key", why: "Left cortical venous involvement.", sec: "presentation" },
        { t: "BP, urine dipstick", a: "128/80; no protein.", k: "key", why: "Argues against eclampsia.", sec: "ddx" },
        { t: "Ears and sinuses", a: "Normal.", k: "ok", why: "Septic CVT source.", sec: "invest" }
      ] },
      { type: "tests", q: "Choose imaging and tests.", items: [
        { t: "CT head plus CT venogram", tier: 2, tat: 60, a: "<b>Hyperdense left transverse sinus (cord sign); empty delta sign; small left temporal haemorrhagic venous infarct.</b>", k: "key", why: "CT venogram detects about 91–95%.", sec: "invest" },
        { t: "FBC/platelets, coagulation", tier: 2, tat: 60, a: "Platelets 280; normal coagulation.", k: "key", why: "VITT/HIT and baseline before heparin.", sec: "invest" },
        { t: "Thrombophilia screen", tier: 3, tat: 1440, a: "Later.", k: "low", why: "Done later, not in the acute phase." },
        { t: "Plain CT only and stop", tier: 2, tat: 30, a: "Subtle findings missed.", k: "harm", why: "Plain CT can miss CVT; venography is needed.", sec: "invest" }
      ] },
      { type: "choose", tag: "Think", q: "Postpartum, progressive headache, papilloedema, seizure, focal signs, normal BP. What is likely?", sec: "glance",
        teach: "CVT: young women (3:1) — pregnancy, puerperium, OCP; infection, thrombophilia. Headache 70–90%, seizures 30–40%, papilloedema 30–60%, focal deficits. Postpartum headache with seizure — think CVT as well as eclampsia.",
        options: [
          { t: "Cerebral venous thrombosis", ok: true, why: "Puerperium, raised ICP features, seizure and focal deficit with normal BP.", ref: "Ranjan 2023; Luo 2023" },
          { t: "Eclampsia", ok: false, why: "Normal BP and no proteinuria throughout." },
          { t: "Migraine", ok: false, harm: 15, why: "Papilloedema, seizure and focal signs are red flags." },
          { t: "Postdural puncture headache", ok: false, why: "No spinal; positional relief absent; focal signs." }
        ] },
      { type: "choose", tag: "Image", q: "Which imaging confirms it?", sec: "invest",
        teach: "CT (hyperdense sinus/cord sign) + CT venogram (empty delta), or MRI + MRV with susceptibility sequences (most sensitive).",
        options: [
          { t: "CT with CT venogram (or MRI with MRV)", ok: true, why: "Venous imaging is required.", ref: "Luo 2023" },
          { t: "Plain CT only", ok: false, harm: 15, pit: "ct-only", why: "Plain CT misses many cases." },
          { t: "Lumbar puncture first", ok: false, harm: 20, why: "Dangerous with papilloedema and a mass lesion before imaging." },
          { t: "EEG", ok: false, why: "An EEG does not show the clot." }
        ] },
      { type: "choose", tag: "Anticoagulate", q: "CT shows a small haemorrhagic venous infarct. Anticoagulate?", sec: "manage", heal: 20,
        teach: "Enoxaparin (or unfractionated heparin) at full treatment dose, including with haemorrhagic infarct — the bleed is caused by venous congestion, and clearing the clot relieves it. Full dose enoxaparin is 1 mg/kg twice daily: 60 kg → 60 mg twice daily.",
        options: [
          { t: "Yes: enoxaparin 60 mg (1 mg/kg) twice daily now, despite the haemorrhagic infarct", ok: true, why: "The haemorrhage is venous; anticoagulation treats its cause.", ref: "Luo 2023; Ranjan 2023" },
          { t: "No anticoagulation because of the bleed", ok: false, harm: 25, pit: "withhold-lmwh", why: "Withholding lets the thrombosis and haemorrhage progress." },
          { t: "Prophylactic enoxaparin 40 mg once daily", ok: false, harm: 15, why: "Treatment dose is needed." },
          { t: "Enoxaparin 600 mg twice daily", ok: false, harm: 30, pit: "dose-error", why: "A tenfold enoxaparin error." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does a venous clot cause papilloedema and a haemorrhagic infarct?", sec: "patho",
        teach: "Sinus thrombosis blocks CSF absorption (raised ICP, papilloedema); cortical vein thrombosis causes venous congestion → oedema, haemorrhagic infarction and seizures.",
        options: [
          { t: "Blocked sinuses stop CSF absorption, and congested cortical veins leak and bleed", ok: true, why: "Explains both the ICP and the bleed.", ref: "Ranjan 2023" },
          { t: "An artery ruptured", ok: false, why: "This is venous congestion, not arterial rupture." },
          { t: "High BP from eclampsia", ok: false, why: "Her BP is normal throughout." },
          { t: "Infection in the brain", ok: false, why: "No fever; venogram shows thrombosis." }
        ] },
      { type: "choose", tag: "Seizures", q: "She had one seizure. What antiseizure drug?", sec: "manage",
        teach: "Seizures in CVT: levetiracetam.",
        options: [
          { t: "Levetiracetam", ok: true, why: "Effective, few interactions, compatible with breastfeeding.", ref: "Ranjan 2023" },
          { t: "Magnesium sulfate as for eclampsia", ok: false, harm: 10, why: "This is CVT, not eclampsia." },
          { t: "No treatment", ok: false, harm: 10, why: "Seizures with a cortical lesion recur." },
          { t: "Sedate with repeated diazepam", ok: false, harm: 15, why: "Masks neurological deterioration." }
        ] },
      { type: "choose", tag: "Deteriorating", scene: "<p><b>Day 2</b> on enoxaparin: GCS falls to 9, new left pupil dilation; CT shows the infarct swelling with midline shift.</p>", vitals: { GCS: "9" }, q: "What now?", sec: "manage",
        teach: "Deterioration despite anticoagulation: endovascular therapy; herniation — decompressive craniectomy.",
        options: [
          { t: "Urgent neurosurgery: decompressive craniectomy for herniation (endovascular therapy if available)", ok: true, why: "Craniectomy can be life-saving in CVT herniation.", ref: "Luo 2023; Ranjan 2023" },
          { t: "Stop anticoagulation and wait", ok: false, harm: 25, why: "Herniation needs surgery, not withdrawal of treatment." },
          { t: "Increase enoxaparin dose", ok: false, harm: 20, why: "Mass effect needs decompression." },
          { t: "Lumbar puncture to lower pressure", ok: false, harm: 30, why: "LP with midline shift causes herniation." }
        ] },
      { type: "choose", tag: "Long term", q: "After recovery, what long-term plan?", sec: "manage",
        teach: "Warfarin or dabigatran for 3–12 months (warfarin realistic in Bhutan where INR monitoring exists); stop oestrogen contraception; thrombophilia testing later.",
        options: [
          { t: "Warfarin (or dabigatran) for 3–12 months; no oestrogen contraception; thrombophilia testing later", ok: true, why: "Prevents recurrence; oestrogen raises clot risk.", ref: "Luo 2023; Ranjan 2023" },
          { t: "Stop anticoagulation at discharge", ok: false, harm: 15, why: "Anticoagulation needs 3–12 months." },
          { t: "Start the combined pill as planned", ok: false, harm: 20, pit: "oestrogen", why: "Oestrogen is contraindicated after CVT." },
          { t: "Lifelong aspirin only", ok: false, harm: 10, why: "Anticoagulation is the treatment." }
        ] },
      { type: "choose", tag: "Contraception", q: "Which contraception is suitable now?", sec: "manage",
        teach: "Stop oestrogen contraception after CVT; non-oestrogen methods (copper IUD, progestogen-only methods per MEC) are options.",
        options: [
          { t: "Copper IUD or a progestogen-only method — no oestrogen", ok: true, why: "Avoids oestrogen-related thrombosis.", ref: "Chapter; WHO MEC" },
          { t: "Combined pill", ok: false, harm: 20, pit: "oestrogen", why: "Oestrogen after CVT risks recurrence." },
          { t: "Combined vaginal ring", ok: false, harm: 20, pit: "oestrogen", why: "The ring still contains oestrogen." },
          { t: "No contraception needed while breastfeeding", ok: false, harm: 5, why: "Fertility can return; she needs a method." }
        ] }
    ],
    debrief: `<ul><li><b>Postpartum headache + seizure:</b> think CVT as well as eclampsia.</li>
      <li><b>Features:</b> progressive headache, papilloedema, seizures, focal deficits.</li>
      <li><b>Image:</b> CT + CT venogram or MRI + MRV — plain CT is not enough.</li>
      <li><b>Full-dose LMWH even with haemorrhagic infarct</b> (enoxaparin 1 mg/kg BD); levetiracetam for seizures.</li>
      <li><b>Deterioration:</b> endovascular therapy or craniectomy. Then warfarin/dabigatran 3–12 months; no oestrogen.</li></ul>`
  });

  /* ===================== 5. Japanese encephalitis ===================== */
  add({
    id: "je-child-sarpang", chapter: "japanese-encephalitis", chapterTitle: "Japanese Encephalitis",
    title: "Fever, then a fit, in the monsoon", teaser: "A 6-year-old from a pig-keeping village: fever, vomiting, then seizures and coma. No antiviral — but plenty to get right.", specialty: "Paediatrics", hue: 130, level: 5, diff: 5, band: 5,
    badge: "Treat the Treatable", diagnosis: "Japanese encephalitis (acute encephalitis syndrome)",
    patient: "Boy, 6 years, 20 kg", setting: "Sarpang hospital emergency, August",
    vitals: { Temp: "39.6 °C", Pulse: "140", RR: "30", SpO2: "93%", GCS: "8" }, start: 45, target: 145,
    decay: { grace: 140, every: 10, drop: 6, why: "Seizures and raised pressure went uncontrolled." },
    objectives: [
      { t: "Secure the airway and stop the seizure", stages: [3, 4] },
      { t: "Cover treatable mimics while waiting for tests", stages: [5, 6] },
      { t: "Manage raised ICP and sodium", stages: [7] },
      { t: "Diagnose JE correctly and prevent it", stages: [8, 9, 10] }
    ],
    pitfalls: [
      { id: "no-cover", t: "Withholding ceftriaxone, malaria testing or aciclovir while the cause is unknown." },
      { id: "hypotonic", t: "Hypotonic fluids in encephalitis." },
      { id: "airway", t: "Leaving a comatose child on his back without airway protection." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 6-year-old (20 kg) from a rice-growing, pig-keeping village had <b>fever, headache and vomiting for 3 days</b>. Today he became confused, had a <b>seizure</b> that is still going, and is unresponsive.</p>",
    stages: [
      { type: "history", q: "Ask his parents quickly.", items: [
        { t: "How long has the seizure lasted?", a: "<b>About 10 minutes.</b>", k: "key", why: "Over 5 minutes needs treatment now.", sec: "manage" },
        { t: "Pigs near the house, paddy fields, mosquito nets?", a: "<b>Neighbours keep pigs; no net.</b>", k: "key", why: "Culex from pigs and wading birds spread JE.", sec: "overview" },
        { t: "Travel to malaria areas, insect bites with black scab?", a: "Lives near the border; no eschar noticed.", k: "key", why: "Cerebral malaria and scrub typhus are treatable mimics.", sec: "ddx" },
        { t: "Bat exposure, others ill?", a: "No.", k: "ok", why: "Nipah clusters.", sec: "ddx" },
        { t: "JE vaccine?", a: "Not given.", k: "ok", why: "JE vaccine is not in Bhutan's routine schedule.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Airway, breathing", a: "<b>Snoring, pooled secretions, SpO₂ 93%.</b>", k: "key", why: "A comatose child cannot protect the airway.", sec: "manage" },
        { t: "Neurology", a: "<b>GCS 8; right-sided twitching; mask-like face.</b>", k: "key", why: "Encephalitis with focal and parkinsonian features.", sec: "presentation" },
        { t: "Skin, eschar, rash", a: "No eschar, no rash.", k: "ok", why: "Scrub typhus and meningococcal disease.", sec: "ddx" },
        { t: "Pupils, BP, pulse pattern", a: "Equal; BP 110/70.", k: "ok", why: "Signs of raised ICP.", sec: "manage" }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "Glucose, sodium, CBC", tier: 1, tat: 30, a: "<b>Glucose 5.8; Na 129; WBC 14.</b>", k: "key", why: "Hyponatraemia is common in JE; glucose excludes hypoglycaemia.", sec: "invest" },
        { t: "Malaria RDT and blood culture", tier: 1, tat: 20, a: "<b>RDT negative.</b>", k: "key", why: "Rule out treatable causes.", sec: "invest" },
        { t: "CSF (once stable, no contraindication): cells, protein, glucose, JE IgM", tier: 2, tat: 120, a: "<b>Lymphocytes 85/mm³, protein raised, glucose normal; CSF JE IgM positive.</b>", k: "key", why: "CSF IgM-capture ELISA is the preferred test.", sec: "invest" },
        { t: "CT head", tier: 2, tat: 60, a: "Thalamic hypodensities.", k: "ok", why: "Rules out other causes.", sec: "invest" }
      ] },
      { type: "choose", tag: "Airway", q: "What first?", sec: "manage",
        teach: "Airway, breathing, circulation; nurse coma patients on the side; protect from aspiration; oxygen.",
        options: [
          { t: "Suction, recovery position or airway adjunct, oxygen; call anaesthesia for airway protection", ok: true, why: "GCS 8 with secretions risks aspiration and hypoxia.", ref: "Bhutan STG §8.5.4" },
          { t: "CT scan first", ok: false, harm: 20, pit: "airway", why: "The airway comes before imaging." },
          { t: "Lumbar puncture now", ok: false, harm: 25, why: "LP is unsafe while seizing and comatose." },
          { t: "Lie him flat on his back", ok: false, harm: 15, pit: "airway", why: "Lying supine risks aspiration." }
        ] },
      { type: "choose", tag: "Seizure", q: "He has seized for 10 minutes. He weighs 20 kg. What now?", sec: "manage", heal: 15,
        teach: "Treat seizures early (STG; status epilepticus pathway): buccal or IV/IO benzodiazepine, e.g. midazolam 0.3 mg/kg buccal (20 kg → 6 mg), then second-line if continuing.",
        options: [
          { t: "Midazolam 6 mg buccal (0.3 mg/kg), then follow the status pathway if it continues", ok: true, why: "Stops a prolonged seizure that worsens brain injury.", ref: "Status epilepticus pathway; Bhutan STG" },
          { t: "Midazolam 60 mg", ok: false, harm: 30, pit: "dose-error", why: "Tenfold: 0.3 mg/kg × 20 kg is 6 mg." },
          { t: "Wait to see if it stops", ok: false, harm: 20, why: "Over 5 minutes needs treatment." },
          { t: "Paracetamol only", ok: false, harm: 20, why: "Paracetamol does not stop seizures." }
        ] },
      { type: "choose", tag: "Cover", multi: true, q: "While the cause is unknown, what do you give? Select all.", sec: "ddx",
        teach: "While bacterial meningitis is not excluded, give ceftriaxone; malaria test (treat if positive); aciclovir if HSV encephalitis is possible; doxycycline if scrub typhus is suspected.",
        options: [
          { t: "Ceftriaxone until bacterial meningitis is excluded", ok: true, why: "A treatable cause must be covered.", ref: "Chapter differential; Bhutan STG" },
          { t: "Aciclovir if HSV encephalitis is possible", ok: true, why: "HSV is treatable; give if unsure." },
          { t: "Malaria test (and treat if positive)", ok: true, why: "Cerebral malaria is treatable." },
          { t: "Nothing until the CSF result", ok: false, harm: 20, pit: "no-cover", why: "Delay in treatable causes is fatal." }
        ] },
      { type: "choose", tag: "Antiviral?", q: "The family asks for a medicine to kill the JE virus.", sec: "manage",
        teach: "No antiviral for JE — supportive care: airway, seizures, raised ICP, fluids, sodium; antibiotics for secondary infection; refer to ICU.",
        options: [
          { t: "There is no antiviral; intensive supportive care gives the best chance", ok: true, why: "Honest, evidence-based counselling.", ref: "WHO; Bhutan STG" },
          { t: "Aciclovir cures JE", ok: false, harm: 10, why: "Aciclovir is for HSV, not JE." },
          { t: "Steroids cure JE", ok: false, harm: 10, why: "Steroids have no proven benefit in JE." },
          { t: "Antibiotics kill the virus", ok: false, harm: 10, why: "Antibiotics do not act on viruses." }
        ] },
      { type: "choose", tag: "ICP and sodium", q: "Na 129. What fluids?", sec: "manage",
        teach: "Raised ICP: treat early; avoid hypotonic fluids; check sodium (hyponatraemia is common).",
        options: [
          { t: "Isotonic fluids (no hypotonic), head up, monitor sodium closely; treat raised ICP early", ok: true, why: "Hypotonic fluids worsen cerebral oedema and hyponatraemia.", ref: "Bhutan STG; CDC" },
          { t: "Dextrose 5% maintenance", ok: false, harm: 20, pit: "hypotonic", why: "Hypotonic: worsens brain swelling." },
          { t: "Restrict all fluids", ok: false, harm: 10, why: "Hypotension reduces brain perfusion." },
          { t: "Large boluses of fluid", ok: false, harm: 15, why: "Boluses worsen cerebral oedema." }
        ] },
      { type: "choose", tag: "Diagnose", q: "Lymphocytic CSF, raised protein, CSF JE IgM positive, thalamic changes. What is it?", sec: "invest",
        teach: "JE: lymphocytic pleocytosis, raised protein; JE IgM-capture ELISA in CSF preferred (may be negative early — repeat); PRNT confirms and separates from dengue cross-reaction.",
        options: [
          { t: "Japanese encephalitis", ok: true, why: "CSF IgM with typical exposure, season and imaging.", ref: "CDC Yellow Book 2026" },
          { t: "Bacterial meningitis", ok: false, why: "Lymphocytic CSF with normal glucose." },
          { t: "Cerebral malaria", ok: false, why: "The malaria RDT is negative." },
          { t: "Dengue encephalopathy", ok: false, why: "No shock or low platelets; PRNT can separate cross-reaction." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do only a few infected people get encephalitis, and humans not spread it?", sec: "patho",
        teach: "Culex bite → mostly silent viraemia; about 1 in 250 the virus enters the brain. Humans are dead-end hosts: viraemia is too low to infect mosquitoes; pigs and wading birds amplify.",
        options: [
          { t: "Most infections stay silent; in about 1 in 250 the virus enters the brain; human viraemia is too low to infect mosquitoes", ok: true, why: "Explains outbreak control by targeting pigs and mosquitoes.", ref: "WHO; CDC" },
          { t: "It spreads person to person by coughing", ok: false, why: "Humans are dead-end hosts." },
          { t: "Everyone infected gets encephalitis", ok: false, why: "Only about 1 in 250 infections." },
          { t: "It is spread by eating pork", ok: false, why: "Culex mosquitoes transmit it." }
        ] },
      { type: "choose", tag: "Prevent", q: "What prevents JE in his village?", sec: "glance",
        teach: "Bed nets, repellents, coils; piggeries away from homes; vaccine (not in Bhutan's routine schedule).",
        options: [
          { t: "Bed nets, repellents, piggeries away from homes, and vaccination where available", ok: true, why: "Breaks the pig–mosquito–human cycle.", ref: "Bhutan STG; WHO" },
          { t: "Antibiotics for the village", ok: false, harm: 10, why: "JE is viral; antibiotics do nothing." },
          { t: "Kill all pigs immediately", ok: false, why: "Moving piggeries and nets are the measures." },
          { t: "Boil drinking water", ok: false, why: "JE is mosquito-borne, not waterborne." }
        ] }
    ],
    debrief: `<ul><li><b>AES in a monsoon child from a pig/paddy area</b> = JE until proven otherwise.</li>
      <li><b>ABC first,</b> side position; stop seizures (midazolam 0.3 mg/kg buccal → status pathway).</li>
      <li><b>Cover treatable mimics:</b> ceftriaxone, aciclovir if unsure, malaria test, scrub typhus.</li>
      <li><b>No antiviral;</b> isotonic fluids, watch sodium, treat raised ICP; ICU.</li>
      <li><b>CSF JE IgM</b> preferred; PRNT confirms. Prevent: nets, repellents, piggeries away, vaccine.</li></ul>`
  });
})();
