/* Clinical Quest cases, set 15 (17 Dec 2026): the first Student-year (band 1) OPD cases —
   newly found hypertension, uncomplicated cystitis, strep throat in a child, newly diagnosed type 2 diabetes.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Newly found hypertension ===================== */
  add({
    id: "htn-suja", chapter: "htn-adult", chapterTitle: "Hypertension — Adults",
    title: "She feels perfectly well", teaser: "A screening camp found 158/98 in a cheerful 55-year-old farmer who drinks salted butter tea all day.", specialty: "Medicine", hue: 350, level: 1, diff: 1, band: 1,
    badge: "Silent Killer Spotter", diagnosis: "Grade 1 essential hypertension, confirmed on two visits",
    patient: "Woman, 55 years, farmer", setting: "BHU-linked OPD, Bumthang district hospital",
    vitals: { BP: "158/98", Pulse: "78, regular" }, start: 60, target: 20,
    objectives: [
      { t: "Diagnose hypertension correctly: measured properly, 140/90 or more on two visits", stages: [2, 3] },
      { t: "Order the Bhutan baseline tests for organ damage and total risk", stages: [4] },
      { t: "Start the Bhutan protocol: lifestyle plus hydrochlorothiazide 25 mg, then add losartan 25 mg", stages: [5, 6, 7] },
      { t: "Know why two drug classes beat one doubled drug", stages: [8] },
      { t: "Handle severe BP without organ damage safely, and spot who needs referral", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "small-cuff", t: "Using a small cuff on a big arm: it falsely raises BP by 10 mmHg or more." },
      { id: "one-reading", t: "Labelling hypertension on one reading below 160/100." },
      { id: "sl-nifedipine", t: "Sublingual or immediate-release nifedipine to drop a high reading fast: it can cause stroke." },
      { id: "double-ras", t: "Combining two RAS blockers (ACE inhibitor + ARB)." },
      { id: "no-workup", t: "Starting tablets without checking glucose, lipids, kidneys, urine, ECG and fundus." }
    ],
    intro: "<p>A 55-year-old farmer had <b>158/98</b> at a village screening camp last week. She has <b>no symptoms at all</b> and asks why she should take tablets when she feels well.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "Salt: butter tea, pickles, dried fish?", a: "<b>Six to eight cups of salted suja a day</b>; pickles with every meal.", k: "key", why: "High salt is near-universal in Bhutan (99% in STEPS 2014) and is the first thing to change.", sec: "overview" },
        { t: "Alcohol and tobacco (smoked or chewed)?", a: "Ara at festivals; chews doma without tobacco.", k: "key", why: "Alcohol raises BP; tobacco multiplies overall risk. Both get a brief intervention.", sec: "manage" },
        { t: "Painkillers, steroids or other medicines?", a: "<b>None</b>; no NSAIDs.", k: "key", why: "NSAIDs, steroids and decongestants are reversible causes of high BP.", sec: "overview" },
        { t: "Chest pain, breathlessness, weakness, visual change?", a: "None.", k: "key", why: "Symptoms of organ damage change the urgency.", sec: "presentation" },
        { t: "Family history?", a: "Her father died of a stroke at 60.", k: "ok", why: "Raises her overall risk.", sec: "overview" },
        { t: "Headaches or nosebleeds?", a: "No.", k: "ok", why: "Headache and nosebleeds are not reliable signs of high BP; most people have none.", sec: "presentation" },
        { t: "Which village festival she likes best", a: "Jakar tshechu.", k: "low", why: "Friendly, but it does not help the diagnosis." }
      ] },
      { type: "exam", q: "Measure and examine.", items: [
        { t: "Seat her 5 minutes, back supported, arm at heart level; choose the cuff", a: "<b>Her arm is broad: you switch to the large cuff.</b>", k: "key", why: "A small cuff falsely raises BP, often by 10 mmHg or more; the bladder should cover 80% of the arm.", sec: "presentation" },
        { t: "Two readings 1 minute apart, both arms", a: "<b>156/96 and 154/96</b> (right arm higher; use it).", k: "key", why: "Average the readings; use the higher arm.", sec: "presentation" },
        { t: "BMI and waist", a: "BMI 27; waist 88 cm.", k: "key", why: "Asian cut-offs: BMI under 23, waist under 80 cm in women.", sec: "manage" },
        { t: "Pulse rhythm, heart, oedema", a: "Regular; no heave; no oedema.", k: "ok", why: "Looks for AF and heart damage.", sec: "presentation" },
        { t: "Fundoscopy", a: "Mild arteriolar narrowing.", k: "ok", why: "Eye damage is part of the organ assessment.", sec: "invest" },
        { t: "Reflexes in the toes", a: "Normal.", k: "low", why: "Not part of a hypertension assessment." }
      ] },
      { type: "choose", tag: "Confirm", q: "Camp reading 158/98 a week ago; today 156/96 and 154/96, measured properly. What is her diagnosis?", sec: "overview",
        teach: "Hypertension is diagnosed on properly measured readings of 140/90 or more on two visits at least a week apart (one visit only if 160/100 or more). Symptoms are not needed: the damage is silent.",
        options: [
          { t: "Grade 1 hypertension (140–159 / 90–99), confirmed on two visits", ok: true, why: "Two properly measured visits a week apart, both 140/90 or more, confirm it; this is grade 1 by ISH 2020 / WHO.", ref: "Bhutan HTN Protocol v3.5 (2025)" },
          { t: "Not hypertension: she has no symptoms", ok: false, harm: 20, pit: "one-reading", why: "Most people with hypertension feel well; it is found by measuring, not by symptoms." },
          { t: "White-coat hypertension: no follow-up needed", ok: false, harm: 10, why: "White-coat hypertension needs home BP under 135/85 to prove it, and even then a yearly recheck." },
          { t: "Hypertensive emergency", ok: false, harm: 15, why: "An emergency needs acute organ damage; she has none, and her BP is grade 1." }
        ] },
      { type: "choose", tag: "Pathophysiology", q: "She asks: 'If I feel fine, what is the harm?'", sec: "patho",
        teach: "Every 10 mmHg fall in systolic BP cuts stroke by about a quarter and heart failure by about a quarter. The damage to brain, heart, kidneys and eyes builds silently.",
        options: [
          { t: "High pressure silently damages the arteries of the brain, heart, kidneys and eyes; lowering systolic BP by 10 mmHg cuts stroke by about a quarter", ok: true, why: "That is the reason to treat a symptom-free person for life.", ref: "Bhutan HTN Protocol v3.5; meta-analysis in chapter" },
          { t: "No harm until she gets headaches", ok: false, harm: 10, why: "Headache is unreliable; strokes often come without warning." },
          { t: "Only the kidneys are affected", ok: false, why: "Brain, heart, kidneys and eyes are all damaged." },
          { t: "It only matters after 70", ok: false, why: "The damage is cumulative from whenever BP is high." }
        ] },
      { type: "choose", tag: "Work-up", multi: true, q: "Bhutan protocol: which baseline tests within a month of starting treatment? Select all.", sec: "invest",
        teach: "Look for organ damage and total cardiovascular risk: fasting and post-meal glucose, lipids, kidney function with potassium, urine (with albumin), ECG and fundoscopy. Secondary-cause tests are only for suspicious patients.",
        options: [
          { t: "Fasting and post-prandial glucose", ok: true, why: "Diabetes changes the target and drug choice.", ref: "Bhutan HTN Protocol v3.5" },
          { t: "Lipid profile", ok: true, why: "Total risk and the statin decision." },
          { t: "Creatinine, sodium, potassium; LFT", ok: true, why: "Kidney damage and a baseline before a thiazide and an ARB." },
          { t: "Urine routine and albumin", ok: true, why: "Albuminuria strongly predicts heart and kidney events." },
          { t: "12-lead ECG and fundoscopy", ok: true, why: "Heart and eye damage; repeated yearly." },
          { t: "Aldosterone:renin ratio and renal CT angiography for everyone", ok: false, harm: 5, pit: "no-workup", why: "Secondary-cause tests are for the young, the sudden, the severe or the resistant, not routine." }
        ] },
      { type: "choose", tag: "First step", q: "What do you start?", sec: "manage", heal: 15,
        teach: "Bhutan Hypertension Protocol v3.5 (2025): lifestyle advice plus hydrochlorothiazide 25 mg once daily; add losartan 25 mg after a month if not at target; then a doctor at a higher centre individualises (for example amlodipine).",
        options: [
          { t: "Lifestyle advice plus hydrochlorothiazide 25 mg once daily", ok: true, why: "Step 1 of the national protocol; available down to PHC level.", ref: "Bhutan HTN Protocol v3.5 (2025)" },
          { t: "Nifedipine 10 mg under the tongue to bring it down today", ok: false, harm: 25, pit: "sl-nifedipine", why: "Never immediate-release nifedipine for rapid lowering: a sudden fall can cause stroke." },
          { t: "Losartan plus enalapril together", ok: false, harm: 20, pit: "double-ras", why: "Two RAS blockers together are avoided: more kidney injury and high potassium, no benefit." },
          { t: "Atenolol for everyone first", ok: false, harm: 5, why: "Beta-blockers are for compelling indications (MI, angina, heart failure, AF), not first line." }
        ] },
      { type: "choose", tag: "Lifestyle", q: "What exactly is the salt target?", sec: "manage",
        teach: "Salt under 5 g a day is about one level teaspoon in all her food. In Bhutan the big sources are suja, ezay, pickles, dried fish and instant noodles; this alone lowers systolic BP by 5–6 mmHg.",
        options: [
          { t: "Under 5 g a day — about one level teaspoon in all food, with less salt in suja and fewer pickles and dried fish", ok: true, why: "Expected fall about 5–6 mmHg systolic; salt-sensitive South Asians benefit most.", ref: "Bhutan HTN Protocol v3.5; WHO" },
          { t: "Stop all salt completely", ok: false, why: "Unrealistic and unnecessary; the target is under 5 g a day." },
          { t: "Salt does not matter if she takes tablets", ok: false, harm: 10, why: "Lifestyle is for everyone at every visit; salt blunts the drugs." },
          { t: "Switch to sea salt", ok: false, why: "Sea salt is still sodium chloride; the target is total salt under 5 g a day." }
        ] },
      { type: "choose", tag: "Review at 1 month", scene: "<p><b>One month later</b>: 142/90 on hydrochlorothiazide 25 mg. Tests: glucose normal, creatinine and potassium normal, urine clear, ECG normal.</p>", vitals: { BP: "142/90" }, q: "Target is 120–130/70–80. What next?", sec: "manage", heal: 10,
        teach: "Not at target after a month: add the second drug class (losartan 25 mg) rather than doubling the thiazide. Check potassium and creatinine after starting an ARB. Reach target within 3 months.",
        options: [
          { t: "Add losartan 25 mg once daily; recheck potassium and creatinine; review monthly", ok: true, why: "Step 2 of the protocol; an ARB blocks the hormone arm of BP control.", ref: "Bhutan HTN Protocol v3.5 (2025)" },
          { t: "Double hydrochlorothiazide to 50 mg", ok: false, harm: 5, why: "Adding a second class works better than doubling one drug, with fewer side effects (low potassium, gout, glucose)." },
          { t: "Stop the tablet: 142/90 is fine", ok: false, harm: 15, why: "Above the 120–130/70–80 target; she needs step 2." },
          { t: "Refer her to Thimphu straight away", ok: false, why: "Step 3 (individualising at a higher centre) comes only if two drugs fail." }
        ] },
      { type: "choose", tag: "Pathophysiology", q: "Why do two drug classes work better than doubling one?", sec: "patho",
        teach: "BP = cardiac output × resistance. Thiazides remove salt and water (kidney arm), ACE inhibitors and ARBs block angiotensin (hormone arm), calcium-channel blockers relax arterioles (resistance arm). Blocking two arms beats pushing one harder.",
        options: [
          { t: "Each class blocks a different arm — thiazide the salt-and-water arm, ARB the angiotensin arm — so together they add up, while the body compensates against one drug pushed harder", ok: true, why: "The chapter's bedside summary of the pathophysiology flowchart.", ref: "Chapter pathophysiology" },
          { t: "Two tablets have a stronger placebo effect", ok: false, why: "No: the effect is pharmacological." },
          { t: "Doubling a dose is dangerous for all drugs", ok: false, why: "Not true in general; it is simply less effective here." },
          { t: "Losartan cures the cause of hypertension", ok: false, why: "Primary hypertension is controlled, not cured." }
        ] },
      { type: "choose", tag: "A different patient", scene: "<p><b>A different patient</b>: 62-year-old man, no symptoms, <b>186/114</b> after resting. No headache, chest pain, breathlessness, weakness, confusion or visual loss.</p>", q: "What is right?", sec: "staging",
        teach: "Severe BP (180/110 or more) without acute organ damage is not an emergency: rest and recheck, start or intensify oral drugs and lower over 24–48 hours. The Bhutan protocol refers any BP of 180/110 or more urgently. Never use sublingual nifedipine or IV drugs here.",
        options: [
          { t: "Rest 30 minutes and recheck; if still 180/110 or more, refer urgently per the Bhutan protocol, with oral treatment lowering BP over 24–48 hours — no IV drugs, no sublingual nifedipine", ok: true, why: "Severe hypertension without organ damage: controlled oral lowering; falling too fast risks stroke.", ref: "Bhutan HTN Protocol v3.5; chapter staging table" },
          { t: "Nifedipine 10 mg sublingually now", ok: false, harm: 25, pit: "sl-nifedipine", why: "A sudden fall can cause stroke, blindness or kidney injury." },
          { t: "IV labetalol in the OPD", ok: false, harm: 20, why: "IV drugs are for emergencies with acute organ damage, in HDU or ICU." },
          { t: "Reassure and review in 6 months", ok: false, harm: 20, why: "180/110 or more needs action and early review." }
        ] },
      { type: "choose", tag: "Refer", scene: "<p><b>Another patient</b>: a 26-year-old student with 168/104 on two visits and a low potassium.</p>", q: "What does this suggest?", sec: "ddx",
        teach: "Hypertension under 30, sudden, severe or resistant, or with low potassium, suggests a secondary cause (kidney disease, primary aldosteronism, renovascular disease and others) — refer to a physician.",
        options: [
          { t: "Possible secondary hypertension: refer to a physician (Bhutan protocol refers hypertension under 30)", ok: true, why: "Young onset with low potassium points to causes such as primary aldosteronism or kidney disease.", ref: "Bhutan HTN Protocol v3.5" },
          { t: "Essential hypertension: start hydrochlorothiazide and review in a year", ok: false, harm: 10, why: "A thiazide would lower potassium further and miss a curable cause." },
          { t: "Anxiety: no tests", ok: false, harm: 10, why: "Two visits and low potassium are not anxiety." },
          { t: "Start two RAS blockers", ok: false, harm: 15, pit: "double-ras", why: "Never combine two RAS blockers." }
        ] }
    ],
    debrief: `<ul><li><b>Measure properly:</b> seated 5 min, right cuff, two readings; confirm on a second visit a week later (one visit if 160/100 or more).</li>
      <li><b>Diagnose</b> at 140/90 (130/80 with stroke, diabetes, CKD, coronary disease or age 65+).</li>
      <li><b>Bhutan protocol v3.5:</b> lifestyle + hydrochlorothiazide 25 mg → add losartan 25 mg → individualise at a higher centre. Target 120–130/70–80 within 3 months.</li>
      <li><b>Baseline:</b> glucose, lipids, RFT, LFT, urine, ECG, fundus within a month; yearly ECG, fundus, urine albumin.</li>
      <li><b>Salt under 5 g/day</b> (watch suja, pickles, dried fish). Never sublingual nifedipine; never two RAS blockers.</li></ul>`
  });

  /* ===================== 2. Uncomplicated cystitis ===================== */
  add({
    id: "cystitis-teacher", chapter: "uti-adult", chapterTitle: "Urinary Tract Infection & Pyelonephritis — Adults",
    title: "Burning, again and again", teaser: "Two days of burning and frequency in a young teacher. The question is not whether to treat, but with what.", specialty: "Infection", hue: 45, level: 1, diff: 1, band: 1,
    badge: "Right Box", diagnosis: "Uncomplicated cystitis in a non-pregnant woman",
    patient: "Woman, 29 years, teacher", setting: "District hospital OPD, Paro",
    vitals: { Temp: "36.9 °C", Pulse: "82" }, start: 60, target: 20,
    objectives: [
      { t: "Sort the patient into the right box: cystitis, pyelonephritis, urosepsis or bacteria without symptoms", stages: [2, 5, 6] },
      { t: "Choose nitrofurantoin for cystitis because of local amoxicillin resistance", stages: [3] },
      { t: "Know why nitrofurantoin never treats a kidney infection", stages: [4, 5] },
      { t: "Not treat bacteria without symptoms; treat every UTI in a man as complicated", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "amox", t: "Giving amoxicillin blindly: about 70% of urinary E. coli in Thimphu resist it." },
      { id: "nitro-kidney", t: "Treating pyelonephritis with nitrofurantoin, which never reaches the kidney tissue." },
      { id: "asb", t: "Treating smelly urine or a positive dipstick in an old person with a catheter and no symptoms." },
      { id: "quinolone", t: "Using ciprofloxacin for simple cystitis." }
    ],
    intro: "<p>A 29-year-old teacher has had <b>burning when passing urine and going every hour</b> for two days, with lower abdominal discomfort.</p>",
    stages: [
      { type: "history", q: "Ask the questions that sort her into a box.", items: [
        { t: "Fever, rigors, back or flank pain, vomiting?", a: "<b>None.</b>", k: "key", why: "Cystitis does not cause fever; fever or flank pain means pyelonephritis.", sec: "presentation" },
        { t: "Vaginal discharge or itch?", a: "<b>No.</b>", k: "key", why: "Discharge makes UTI less likely and points to vaginitis or an STI.", sec: "presentation" },
        { t: "Could she be pregnant? Last period?", a: "Period 2 weeks ago.", k: "key", why: "Pregnancy changes the drug and the duration.", sec: "invest" },
        { t: "Previous UTIs, diabetes, stones, recent catheter?", a: "First episode; none of these.", k: "key", why: "Any of these would make it complicated.", sec: "overview" },
        { t: "Blood in the urine?", a: "A little pink once.", k: "ok", why: "Haemorrhagic cystitis is common and settles with treatment.", sec: "presentation" },
        { t: "Her favourite subject to teach", a: "English.", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Choose bedside tests.", items: [
        { t: "Urine dipstick", tier: 1, tat: 3, a: "<b>Leucocytes 2+, nitrite positive.</b>", k: "key", why: "Nitrite positive is specific; both negative make UTI unlikely in a woman under 65.", sec: "invest" },
        { t: "Urine pregnancy test", tier: 1, tat: 5, a: "<b>Negative.</b>", k: "key", why: "Essential in women of reproductive age.", sec: "invest" },
        { t: "Urine microscopy", tier: 2, tat: 30, a: "White cells over 10/mm³.", k: "ok", why: "Supports the diagnosis.", sec: "invest" },
        { t: "Urine culture for a first uncomplicated episode", tier: 2, tat: 2880, a: "—", k: "low", why: "Culture is not needed for a first uncomplicated cystitis; it is essential in complicated UTI." },
        { t: "Kidney ultrasound", tier: 2, tat: 120, a: "—", k: "low", why: "Only for sepsis, obstruction, recurrence, men or no improvement." }
      ] },
      { type: "choose", tag: "Which box?", q: "Classify her infection.", sec: "overview",
        teach: "Uncomplicated cystitis = a non-pregnant woman with a normal urinary tract and no fever. Two or more of burning, frequency and urgency without discharge make UTI over 90% likely.",
        options: [
          { t: "Uncomplicated cystitis", ok: true, why: "Non-pregnant, no fever or flank pain, normal tract, first episode.", ref: "IDSA/ESCMID 2011; NICE NG109" },
          { t: "Pyelonephritis", ok: false, harm: 10, why: "Pyelonephritis brings fever, rigors or flank pain; she has none of them." },
          { t: "Complicated UTI", ok: false, why: "Complicated means men, pregnancy, diabetes, stones, catheters, kidney disease or immunosuppression." },
          { t: "Vaginitis", ok: false, why: "No discharge or itch; she has frequency and urgency." }
        ] },
      { type: "choose", tag: "Antibiotic", q: "Her eGFR is normal. Which treatment?", sec: "manage", heal: 15,
        teach: "Three JDWNRH studies show about 70% of urinary E. coli resist amoxicillin, while nitrofurantoin and gentamicin still work. So: nitrofurantoin 100 mg MR twice daily for 5 days, paracetamol, drink to thirst.",
        options: [
          { t: "Nitrofurantoin 100 mg MR twice daily for 5 days, paracetamol, about 2 L of fluid a day", ok: true, why: "First choice for cystitis with eGFR 45 or more; low local resistance.", ref: "JDWNRH resistance studies; NICE NG109; WHO AWaRe 2022" },
          { t: "Amoxicillin 500 mg 8-hourly for 3 days", ok: false, harm: 10, pit: "amox", why: "About 70% of local E. coli resist it; use it only when culture shows sensitivity." },
          { t: "Ciprofloxacin 500 mg twice daily", ok: false, harm: 10, pit: "quinolone", why: "Not for simple cystitis; keep it for pyelonephritis or prostatitis when sensitive." },
          { t: "IV ceftriaxone daily for a week", ok: false, harm: 15, why: "Gross overtreatment of a bladder infection; drives resistance." }
        ] },
      { type: "choose", tag: "Pharmacology", q: "Why is nitrofurantoin good for her but useless for a kidney infection?", sec: "patho",
        teach: "Nitrofurantoin concentrates in urine but never reaches useful levels in kidney tissue or blood. Beta-lactams, fluoroquinolones and aminoglycosides reach the kidney.",
        options: [
          { t: "It concentrates in bladder urine but never reaches useful levels in kidney tissue or blood", ok: true, why: "Excellent for cystitis, useless for pyelonephritis.", ref: "Chapter pathophysiology" },
          { t: "Kidney bacteria are different species", ok: false, why: "E. coli causes most of both." },
          { t: "It is too weak an antibiotic", ok: false, why: "It is potent where it is concentrated: in urine." },
          { t: "It damages the kidney", ok: false, why: "The issue is where it reaches, not toxicity." }
        ] },
      { type: "choose", tag: "A different patient", scene: "<p><b>A different woman</b>, 34: fever 39 °C, rigors, right flank pain and renal-angle tenderness. She is drinking and can take tablets; not pregnant.</p>", q: "What is right?", sec: "manage",
        teach: "Pyelonephritis: culture first, then one IV dose (ceftriaxone 1–2 g or gentamicin 5 mg/kg if kidneys are normal and not pregnant) to cover the gap, then oral treatment by culture for 7–10 days.",
        options: [
          { t: "Urine (and blood) culture; ceftriaxone 1–2 g IV once; then oral cefixime 400 mg daily or cefalexin by culture, 10 days in total", ok: true, why: "Covers the gap until culture returns, because oral co-trimoxazole and quinolone resistance is high.", ref: "NICE NG111; WHO AWaRe 2022" },
          { t: "Nitrofurantoin for 5 days", ok: false, harm: 20, pit: "nitro-kidney", why: "Nitrofurantoin does not reach kidney tissue." },
          { t: "No culture; amoxicillin", ok: false, harm: 15, pit: "amox", why: "Culture first; amoxicillin is resisted by most E. coli." },
          { t: "Paracetamol and fluids only", ok: false, harm: 20, why: "Kidney infection needs antibiotics." }
        ] },
      { type: "choose", tag: "Don't treat", scene: "<p><b>An 80-year-old man</b> with a long-term catheter: urine cloudy and smelly, dipstick positive. No fever, no flank pain, no new confusion.</p>", q: "What do you do?", sec: "manage",
        teach: "Bacteria without symptoms are not treated, except in pregnancy and before urological surgery. Do not dipstick people over 65 or with catheters: bacteriuria is common and misleading.",
        options: [
          { t: "No antibiotic: this is catheter bacteriuria without symptoms; review whether the catheter is needed", ok: true, why: "Treat catheter UTI only with fever, rigors, flank pain or delirium with no other cause.", ref: "IDSA 2019 asymptomatic bacteriuria" },
          { t: "Ciprofloxacin for 7 days", ok: false, harm: 15, pit: "asb", why: "Treating bacteriuria without symptoms causes harm and resistance without benefit." },
          { t: "Change the catheter every day", ok: false, why: "Daily changes do not help; a catheter is replaced only for a symptomatic infection or if not needed." },
          { t: "Admit for IV antibiotics", ok: false, harm: 15, pit: "asb", why: "He is well with no symptoms of infection, so admission and antibiotics only cause harm." }
        ] },
      { type: "choose", tag: "Men", scene: "<p><b>A 45-year-old man</b> has burning and frequency, no fever, no perineal pain.</p>", q: "How is he managed?", sec: "manage",
        teach: "Every UTI in a man is complicated: culture first, nitrofurantoin for 7 days if there is no fever, and look for a cause such as prostate enlargement or stricture.",
        options: [
          { t: "Culture first, then nitrofurantoin 100 mg MR twice daily for 7 days, and look for a cause", ok: true, why: "Men always count as complicated.", ref: "Chapter management B" },
          { t: "Nitrofurantoin for 3 days with no culture", ok: false, harm: 5, why: "Men need culture and 7 days." },
          { t: "Reassure: men do not get UTIs", ok: false, harm: 10, why: "They do, and it is always complicated." },
          { t: "Amoxicillin for 3 days", ok: false, harm: 10, pit: "amox", why: "High resistance; and men need culture." }
        ] },
      { type: "choose", tag: "Safety net", q: "What do you tell the teacher before she leaves?", sec: "manage",
        teach: "Symptoms should improve within 48–72 hours. Fever or back pain means the infection may have climbed to the kidney: come back the same day.",
        options: [
          { t: "Symptoms should improve within 48–72 hours; return at once if fever or back pain appear", ok: true, why: "Escalate to pyelonephritis treatment if it climbs.", ref: "NICE NG109" },
          { t: "Come back only if it lasts a month", ok: false, harm: 10, why: "Too late if pyelonephritis develops." },
          { t: "Stop the tablets when the burning stops", ok: false, why: "Burning often settles in 2–3 days; finish the 5-day course to clear the infection." },
          { t: "Drink as little as possible", ok: false, why: "Drink to thirst, about 2 L a day." }
        ] }
    ],
    debrief: `<ul><li><b>Sort the box:</b> cystitis (no fever), pyelonephritis (fever, flank pain), urosepsis (low BP, fast breathing, confusion), bacteriuria without symptoms.</li>
      <li><b>Cystitis in women:</b> nitrofurantoin 100 mg MR twice daily × 5 days (amoxicillin fails in about 70%). At a BHU without nitrofurantoin: STG co-trimoxazole or amoxicillin with clear return advice.</li>
      <li><b>Pyelonephritis:</b> culture, one IV dose of ceftriaxone (or gentamicin), then oral by culture 7–10 days. Never nitrofurantoin.</li>
      <li><b>Men:</b> always complicated — culture and 7 days. <b>Catheters and the elderly:</b> treat symptoms, not dipsticks.</li></ul>`
  });

  /* ===================== 3. Strep throat in a child ===================== */
  add({
    id: "strep-throat-girl", chapter: "tonsillopharyngitis", chapterTitle: "Sore Throat — Tonsillitis and Pharyngitis (Strep Throat)",
    title: "Pus on the tonsils, no cough", teaser: "A 9-year-old with fever and a painful throat. Most sore throats are viral — is this one?", specialty: "Paediatrics", hue: 10, level: 1, diff: 1, band: 1,
    badge: "Heart Protector", diagnosis: "Probable group A streptococcal tonsillopharyngitis",
    patient: "Girl, 9 years, 26 kg", setting: "PHC OPD, Mongar district",
    vitals: { Temp: "38.8 °C", Pulse: "112", Weight: "26 kg" }, start: 60, target: 20,
    objectives: [
      { t: "Tell strep throat from a viral sore throat at the bedside", stages: [2, 7] },
      { t: "Treat strep with amoxicillin for the full course to prevent rheumatic fever", stages: [3, 4] },
      { t: "Use single IM benzathine penicillin when a full course is unlikely", stages: [6] },
      { t: "Recognise mononucleosis and peritonsillar abscess", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "antibiotic-viral", t: "Giving antibiotics for a viral sore throat with cough and runny nose." },
      { id: "short-course", t: "Stopping strep treatment early, when the throat feels better: rheumatic fever is not prevented." },
      { id: "dose-error", t: "A tenfold amoxicillin dose error in a child." },
      { id: "miss-abscess", t: "Sending home a patient with trismus and a deviated uvula." }
    ],
    intro: "<p>A 9-year-old girl has had a <b>sore throat and fever</b> since yesterday. It hurts to swallow, and she has a headache and a stomach ache.</p>",
    stages: [
      { type: "history", q: "Ask her and her mother.", items: [
        { t: "Cough, runny nose, hoarse voice?", a: "<b>No cough, no runny nose.</b>", k: "key", why: "Cough and coryza point to a virus; their absence counts towards strep.", sec: "glance" },
        { t: "Drooling, difficulty opening the mouth, noisy breathing?", a: "<b>None.</b>", k: "key", why: "Trismus, drooling or stridor are referral red flags.", sec: "glance" },
        { t: "Vaccinations complete?", a: "Yes, all on the card.", k: "key", why: "Diphtheria still occurs in the region.", sec: "ddx" },
        { t: "Rheumatic fever or heart disease in the family or before?", a: "Her uncle has rheumatic heart disease.", k: "ok", why: "RHD remains a problem in Bhutan; treating strep fully matters.", sec: "glance" },
        { t: "Can she swallow fluids?", a: "Slowly, yes.", k: "ok", why: "Young children refuse food; check she can drink.", sec: "presentation" },
        { t: "Favourite cartoon", a: "—", k: "low", why: "Not relevant." }
      ] },
      { type: "exam", q: "Examine her throat and neck.", items: [
        { t: "Tonsils", a: "<b>Red, swollen, with white exudate that wipes off without bleeding.</b>", k: "key", why: "Exudate counts towards strep; an adherent grey membrane that bleeds would mean diphtheria.", sec: "ddx" },
        { t: "Neck nodes", a: "<b>Tender anterior cervical nodes.</b>", k: "key", why: "Anterior nodes favour strep; posterior or generalised nodes suggest mononucleosis.", sec: "presentation" },
        { t: "Uvula and soft palate", a: "Uvula central; no bulge.", k: "key", why: "A one-sided bulge with the uvula pushed aside is a peritonsillar abscess.", sec: "ddx" },
        { t: "Temperature", a: "38.8 °C.", k: "key", why: "Fever counts towards strep.", sec: "invest" },
        { t: "Spleen and skin", a: "No spleen; no rash.", k: "ok", why: "Big spleen = mononucleosis; sandpaper rash = scarlet fever.", sec: "overview" },
        { t: "Knee reflexes", a: "Normal.", k: "low", why: "Not relevant." }
      ] },
      { type: "choose", tag: "Viral or strep?", q: "Fever, exudate, tender anterior nodes, no cough, age 9. What is likely?", sec: "invest",
        teach: "About 70% of sore throats are viral. Fever, tonsillar exudate, tender anterior nodes and no cough (modified Centor), especially at 5–15 years, make group A strep likely. With 3–4 features, test or treat; rapid tests and cultures are rarely available in Bhutan, so decisions are usually clinical.",
        options: [
          { t: "Probable group A strep: all four Centor features at the peak age", ok: true, why: "Centor 3–4: test or treat empirically.", ref: "Merck Manual 2026" },
          { t: "Viral sore throat", ok: false, harm: 10, why: "No cough or coryza, with exudate and tender nodes: strep is likely." },
          { t: "Diphtheria", ok: false, why: "The exudate wipes off without bleeding and she is fully vaccinated." },
          { t: "Glandular fever", ok: false, why: "No posterior nodes, no spleen." }
        ] },
      { type: "choose", tag: "Treat", q: "She weighs 26 kg. Which treatment?", sec: "manage", heal: 15,
        teach: "Bhutan STG: amoxicillin 15 mg/kg three times daily (adult 500 mg) for 7–10 days; Merck gives penicillin V for 10 days. The full course matters because it prevents acute rheumatic fever.",
        options: [
          { t: "Amoxicillin 15 mg/kg (390 mg) three times daily for 10 days, plus paracetamol", ok: true, why: "STG drug and dose; finish the course.", ref: "Bhutan STG 2024 §14.8; Merck 2026" },
          { t: "Amoxicillin 3.9 g three times daily", ok: false, harm: 25, pit: "dose-error", why: "Tenfold the dose: 15 mg/kg × 26 kg is 390 mg." },
          { t: "No antibiotic: strep settles on its own in 7 days", ok: false, harm: 15, why: "It does settle, but antibiotics prevent rheumatic fever." },
          { t: "Azithromycin as first choice", ok: false, why: "Macrolides are for penicillin allergy." }
        ] },
      { type: "choose", tag: "Why finish?", q: "On day 3 she feels well. Her mother wants to stop. Why continue?", sec: "patho",
        teach: "Group A strep can trigger cross-reactive immune responses that cause acute rheumatic fever 2–4 weeks later. The full course prevents it — the reason strep throat matters in a country with rheumatic heart disease.",
        options: [
          { t: "The full course prevents acute rheumatic fever, which follows strep throat 2–4 weeks later and damages heart valves", ok: true, why: "The throat settles in about a week either way; the course is for the heart.", ref: "Merck 2026; Bhutan STG" },
          { t: "To stop her catching a cold", ok: false, why: "Antibiotics do not prevent viral infections." },
          { t: "There is no reason: stop when better", ok: false, harm: 15, pit: "short-course", why: "Stopping early fails to prevent rheumatic fever." },
          { t: "Amoxicillin builds immunity", ok: false, why: "Antibiotics do not build immunity; the course is given to prevent rheumatic fever." }
        ] },
      { type: "choose", tag: "Comfort", multi: true, q: "Select the right supportive care.", sec: "manage",
        teach: "Everyone with a sore throat gets fluids, rest, paracetamol or ibuprofen, and warm salt-water gargles (1 teaspoon in a glass of warm water, 2–3 times a day).",
        options: [
          { t: "Paracetamol or ibuprofen", ok: true, why: "Paracetamol or ibuprofen ease pain and fever for every sore throat.", ref: "Bhutan STG 2024 §14.7" },
          { t: "Warm salt-water gargle: 1 teaspoon in a glass of warm water, 2–3 times a day", ok: true, why: "This is the Bhutan STG advice and soothes the throat safely." },
          { t: "Plenty of fluids and rest", ok: true, why: "Fluids and rest are supportive care for every sore throat, viral or strep." },
          { t: "Antibiotics for all her brothers and sisters too", ok: false, why: "The antibiotic is for the child with strep; the chapter suggests culture only when infection spreads in a household." }
        ] },
      { type: "choose", tag: "Remote family", scene: "<p><b>Another child</b>, 22 kg, with strep throat lives two days' walk away. The family says they cannot manage tablets three times a day for 10 days.</p>", q: "What do you offer?", sec: "manage",
        teach: "If adherence is doubtful, a single IM dose of benzathine penicillin replaces the oral course: 600,000 units for 27 kg or less, 1.2 million units above.",
        options: [
          { t: "Benzathine penicillin 600,000 units IM once (27 kg or less)", ok: true, why: "One injection completes treatment.", ref: "Merck 2026" },
          { t: "Benzathine penicillin 1.2 million units", ok: false, harm: 5, why: "That is the dose above 27 kg." },
          { t: "Amoxicillin for 3 days only", ok: false, harm: 10, pit: "short-course", why: "Too short to prevent rheumatic fever." },
          { t: "No treatment", ok: false, harm: 15, why: "Untreated strep risks rheumatic fever and abscess; one injection solves the adherence problem." }
        ] },
      { type: "choose", tag: "An adult", scene: "<p><b>A 30-year-old</b> has a sore throat with cough, runny nose and a red throat, no exudate, temperature 37.6 °C.</p>", q: "What do you give?", sec: "scenarios",
        teach: "Cough, runny nose and hoarseness mean a virus. Give gargles and analgesia, no antibiotic, and review in 2–3 days if not better.",
        options: [
          { t: "Salt-water gargles, paracetamol or ibuprofen, no antibiotic; review in 2–3 days if not better", ok: true, why: "Viral sore throat (STG 14.7).", ref: "Bhutan STG 2024 §14.7" },
          { t: "Amoxicillin to be safe", ok: false, harm: 10, pit: "antibiotic-viral", why: "Antibiotics do not help viral throats and cause side effects and resistance." },
          { t: "Ciprofloxacin", ok: false, harm: 10, pit: "antibiotic-viral", why: "No antibiotic is indicated." },
          { t: "A steroid injection", ok: false, why: "A steroid is not routine; an optional single dose is only discussed for severe pain." }
        ] },
      { type: "choose", tag: "Rash", scene: "<p><b>A 16-year-old</b> given amoxicillin for a sore throat now has a widespread rash, posterior neck nodes, a big spleen and a week of tiredness.</p>", q: "What is it?", sec: "ddx",
        teach: "Posterior or generalised nodes, a big spleen and fatigue over a week suggest infectious mononucleosis; amoxicillin commonly causes a rash in it.",
        options: [
          { t: "Infectious mononucleosis (glandular fever) with an amoxicillin rash", ok: true, why: "Check CBC/monospot; avoid amoxicillin.", ref: "Merck 2026" },
          { t: "Scarlet fever: double the amoxicillin", ok: false, harm: 10, why: "The picture is mononucleosis; more amoxicillin worsens the rash." },
          { t: "Measles", ok: false, why: "Measles brings cough, conjunctivitis and a rash after days of fever, not a big spleen after amoxicillin." },
          { t: "Diphtheria", ok: false, why: "Diphtheria shows a grey adherent membrane that bleeds; he has none." }
        ] },
      { type: "choose", tag: "Red flag", scene: "<p><b>A 25-year-old</b>: a week of sore throat, now cannot open his mouth properly, muffled 'hot potato' voice, uvula pushed to the left.</p>", q: "What now?", sec: "ddx",
        teach: "Trismus, a hot potato voice and a uvula pushed aside mean a peritonsillar abscess: refer for drainage. Drooling, stridor or neck swelling mean a deep neck infection or epiglottitis.",
        options: [
          { t: "Peritonsillar abscess: refer urgently for drainage", ok: true, why: "Trismus, a hot potato voice and a pushed uvula define it; the STG says refer.", ref: "Bhutan STG 2024 §14.8" },
          { t: "Viral throat: gargles", ok: false, harm: 20, pit: "miss-abscess", why: "Trismus and a deviated uvula are never viral pharyngitis." },
          { t: "Amoxicillin and review in 10 days", ok: false, harm: 15, pit: "miss-abscess", why: "A peritonsillar abscess needs referral now, not a 10-day wait." },
          { t: "Throat swab and send home", ok: false, harm: 15, pit: "miss-abscess", why: "Sending him home delays drainage of an abscess that can block the airway." }
        ] }
    ],
    debrief: `<ul><li><b>Most sore throats are viral</b> (cough, runny nose, hoarseness): gargles, paracetamol or ibuprofen, no antibiotic.</li>
      <li><b>Strep clues:</b> fever, exudate, tender anterior nodes, no cough, age 5–15.</li>
      <li><b>Treat strep fully:</b> amoxicillin 15 mg/kg TDS (adult 500 mg) for 7–10 days (Bhutan STG), or one IM benzathine penicillin (600,000 U if 27 kg or less) — to prevent rheumatic fever.</li>
      <li><b>Refer:</b> trismus, drooling, stridor, one-sided bulge, neck swelling, grey membrane, recurrent tonsillitis.</li>
      <li><b>Amoxicillin rash + big spleen</b> = mononucleosis.</li></ul>`
  });

  /* ===================== 4. Newly diagnosed type 2 diabetes ===================== */
  add({
    id: "t2dm-camp", chapter: "dm-adult", chapterTitle: "Diabetes Mellitus — Adults",
    title: "A number from the screening camp", teaser: "Fasting glucose 158 at a camp, in a 51-year-old teacher who feels fine. What now, and for life?", specialty: "Medicine", hue: 260, level: 1, diff: 1, band: 1,
    badge: "Steady Sugar", diagnosis: "Type 2 diabetes mellitus, newly diagnosed",
    patient: "Woman, 51 years, schoolteacher", setting: "District hospital NCD clinic, Gelephu",
    vitals: { BP: "128/78", BMI: "27" }, start: 60, target: 80,
    objectives: [
      { t: "Confirm diabetes with a second abnormal test and decide the type", stages: [2] },
      { t: "Start lifestyle plus metformin, building up the dose", stages: [3] },
      { t: "Set the targets and protect the heart with a statin", stages: [4, 5] },
      { t: "Plan the yearly checks of eyes, kidneys and feet", stages: [6] },
      { t: "Recognise insulin deficiency, treat hypoglycaemia, and adjust metformin to kidney function", stages: [8, 9, 10] }
    ],
    pitfalls: [
      { id: "one-test", t: "Diagnosing diabetes on one glucometer reading without symptoms." },
      { id: "su-first", t: "Starting a high-dose sulfonylurea first: hypoglycaemia and weight gain." },
      { id: "miss-insulin", t: "Giving tablets to a lean person losing weight with ketones: insulin deficiency is missed." },
      { id: "metformin-ckd", t: "Keeping full-dose metformin when eGFR falls below 45 (or any metformin below 30)." }
    ],
    intro: "<p>A 51-year-old teacher had a <b>fasting glucose of 158 mg/dL</b> at a screening camp. She feels well and comes to 'see if it is true'.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "Weight loss, thirst, passing a lot of urine?", a: "<b>No weight loss</b>; perhaps a little thirsty.", k: "key", why: "Weight loss or ketones would suggest insulin deficiency and need insulin.", sec: "overview" },
        { t: "Family history of diabetes?", a: "<b>Her mother had diabetes.</b>", k: "key", why: "Family history supports type 2.", sec: "overview" },
        { t: "Tobacco (including doma with tobacco) and alcohol?", a: "No tobacco; alcohol rarely.", k: "key", why: "Brief interventions at every visit.", sec: "manage" },
        { t: "Cough for more than two weeks, night sweats?", a: "No.", k: "ok", why: "TB is more common in people with diabetes.", sec: "invest" },
        { t: "Medicines such as steroids?", a: "None.", k: "ok", why: "Steroids can cause diabetes.", sec: "overview" },
        { t: "Her children's ages", a: "17 and 20.", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Choose your tests.", items: [
        { t: "HbA1c", tier: 2, tat: 60, a: "<b>7.9%.</b>", k: "key", why: "6.5% or more is diabetes; a second abnormal result confirms the camp test.", sec: "invest" },
        { t: "Urine routine (ketones, protein)", tier: 1, tat: 5, a: "<b>No ketones</b>; no protein.", k: "key", why: "Ketones would suggest insulin deficiency.", sec: "invest" },
        { t: "Creatinine with eGFR; urine albumin:creatinine ratio", tier: 2, tat: 60, a: "eGFR 88; ACR normal.", k: "key", why: "Kidney disease and metformin dosing.", sec: "invest" },
        { t: "Lipid profile and ECG", tier: 2, tat: 60, a: "LDL 142 mg/dL; ECG normal.", k: "key", why: "Cardiovascular risk and a baseline.", sec: "invest" },
        { t: "Chest X-ray (Bhutan protocol)", tier: 2, tat: 60, a: "Clear.", k: "ok", why: "The Bhutan protocol asks for a baseline chest X-ray to look for TB.", sec: "invest" },
        { t: "GAD antibodies and C-peptide", tier: 3, tat: 2880, a: "—", k: "low", why: "Only when the type is unclear." }
      ] },
      { type: "choose", tag: "Diagnose", q: "Fasting 158 at the camp, HbA1c 7.9% now, no weight loss, no ketones, BMI 27, mother diabetic. What is it?", sec: "invest",
        teach: "Diabetes: fasting glucose 126 or more, 2-hour 200 or more, HbA1c 6.5% or more, or random 200 or more with symptoms — confirmed by a second test unless clearly symptomatic. Middle age, adiposity, family history and no sign of insulin deficiency point to type 2.",
        options: [
          { t: "Type 2 diabetes, confirmed by two abnormal results", ok: true, why: "Two abnormal tests; the clinical picture fits type 2.", ref: "ADA Standards 2026; Bhutan DM Protocol v3.0" },
          { t: "Prediabetes", ok: false, harm: 10, why: "Prediabetes is HbA1c 5.7–6.4% or fasting 100–125." },
          { t: "Type 1 diabetes: start insulin for life", ok: false, harm: 10, pit: "miss-insulin", why: "No weight loss, no ketones, overweight, slow onset: type 2." },
          { t: "Diabetes is not proven: one camp test is not enough", ok: false, pit: "one-test", why: "It is proven now: the HbA1c is a second abnormal test." }
        ] },
      { type: "choose", tag: "First treatment", q: "What do you start?", sec: "manage", heal: 15,
        teach: "Step 1: lifestyle plus metformin 500 mg once or twice daily with meals, building to 1,000 mg twice daily (Bhutan protocol: 500 mg twice daily at every level). Consider two drugs if HbA1c is 8.5% or more; insulin if over 10% or glucose 300 or more with symptoms.",
        options: [
          { t: "Food, activity and weight advice plus metformin 500 mg with meals, building up to 1,000 mg twice daily", ok: true, why: "First line at every level of care in Bhutan.", ref: "Bhutan DM Protocol v3.0; ADA 2026" },
          { t: "Glipizide 20 mg daily", ok: false, harm: 15, pit: "su-first", why: "A high-dose sulfonylurea first brings hypoglycaemia and weight gain." },
          { t: "Insulin now", ok: false, harm: 5, why: "HbA1c is under 10% with no catabolic symptoms: tablets first." },
          { t: "Diet only; recheck in a year", ok: false, harm: 10, why: "Lifestyle plus metformin from diagnosis; review HbA1c at 3 months." }
        ] },
      { type: "choose", tag: "Targets", q: "Which targets for most adults?", sec: "glance",
        teach: "Most adults: HbA1c under 7%, fasting 80–130 mg/dL, 2 hours after meals under 180 (Bhutan 140–180), BP under 130/80, and a statin from 40.",
        options: [
          { t: "HbA1c under 7%, fasting 80–130, BP under 130/80", ok: true, why: "Standard targets for most adults; individualise in the frail.", ref: "ADA 2026; Bhutan DM Protocol" },
          { t: "HbA1c under 5%", ok: false, harm: 10, why: "Over-tight control causes hypoglycaemia." },
          { t: "Fasting glucose under 200 is fine", ok: false, harm: 10, why: "Fasting 200 is far above the 80–130 mg/dL target and causes complications." },
          { t: "Only treat symptoms", ok: false, why: "Complications come silently." }
        ] },
      { type: "choose", tag: "Heart", q: "She is 51 with LDL 142. What about a statin?", sec: "drugs",
        teach: "All people with diabetes aged 40–75 get a statin: atorvastatin 10–20 mg, or 40–80 mg with established cardiovascular disease.",
        options: [
          { t: "Atorvastatin 10–20 mg daily", ok: true, why: "Diabetes aged 40–75: statin.", ref: "ADA 2026" },
          { t: "No statin unless she has a heart attack", ok: false, harm: 10, why: "Diabetes is already high risk." },
          { t: "Atorvastatin 80 mg", ok: false, why: "80 mg is for established cardiovascular disease." },
          { t: "Aspirin instead of a statin", ok: false, why: "Aspirin is not a substitute: the chapter gives a statin to everyone with diabetes aged 40–75." }
        ] },
      { type: "choose", tag: "Every year", multi: true, q: "Which checks are part of every year? Select all.", sec: "glance",
        teach: "Every year: urine albumin:creatinine ratio and eGFR, eye examination, foot examination with a monofilament, lipids. BP at every visit; HbA1c 2–4 times a year.",
        options: [
          { t: "Urine albumin:creatinine ratio and eGFR", ok: true, why: "ACR and eGFR pick up diabetic kidney disease early and guide drug doses.", ref: "ADA 2026" },
          { t: "Dilated eye examination", ok: true, why: "Retinopathy is often present at diagnosis in type 2." },
          { t: "Foot examination with a 10 g monofilament and pulses", ok: true, why: "Neuropathy and vascular risk." },
          { t: "Lipid profile", ok: true, why: "Lipids decide the statin dose that lowers her cardiovascular risk." },
          { t: "Yearly CT of the abdomen", ok: false, why: "An abdominal CT is not part of diabetes care and adds radiation and cost." }
        ] },
      { type: "choose", tag: "Pathophysiology", q: "Why does type 2 diabetes usually need more treatment over the years?", sec: "overview",
        teach: "Type 2 diabetes is insulin resistance plus progressive beta-cell failure, so many people eventually need add-on drugs or insulin — that does not make it type 1.",
        options: [
          { t: "Insulin resistance plus progressive beta-cell failure: insulin output keeps falling", ok: true, why: "Hence the treatment ladder and eventual insulin.", ref: "ADA 2026" },
          { t: "Metformin stops working because of resistance like antibiotics", ok: false, why: "No: the disease progresses." },
          { t: "Because it turns into type 1", ok: false, why: "Needing insulin does not make it type 1." },
          { t: "Only because patients eat sugar", ok: false, why: "Progression happens even with good habits." }
        ] },
      { type: "choose", tag: "A different patient", scene: "<p><b>A lean 34-year-old man</b> lost 8 kg in two months, is thirsty, glucose 340 mg/dL, urine ketones 2+.</p>", q: "What is right?", sec: "manage",
        teach: "Weight loss and ketones mean insulin deficiency (type 1, LADA, or severe glucotoxicity): start insulin, and check for DKA. Bhutan's NEML insulins are 40 units/mL — use U-40 syringes.",
        options: [
          { t: "Insulin deficiency: start insulin (U-40 syringes) and check for DKA", ok: true, why: "Catabolic features need insulin, not tablets.", ref: "ADA 2026; Bhutan DM Protocol" },
          { t: "Metformin 500 mg and review in 3 months", ok: false, harm: 20, pit: "miss-insulin", why: "Tablets alone miss insulin deficiency; DKA can follow." },
          { t: "Glipizide", ok: false, harm: 15, pit: "miss-insulin", why: "Sulfonylureas are avoided in LADA and cannot replace missing insulin." },
          { t: "Diet only", ok: false, harm: 20, why: "He is losing weight with ketones: he lacks insulin, and diet cannot replace it." }
        ] },
      { type: "choose", tag: "Low sugar", scene: "<p><b>A man on glipizide</b> feels shaky and sweaty; finger-prick glucose <b>58 mg/dL</b>; he is awake and can swallow.</p>", q: "What first?", sec: "glance",
        teach: "Hypoglycaemia under 70 mg/dL, able to swallow: 15–20 g fast-acting glucose (3–4 teaspoons of sugar in water), recheck in 15 minutes, repeat up to 3 times, then a starchy snack. After a sulfonylurea or long-acting insulin, admit and continue 10% glucose: it can recur for 24–72 hours.",
        options: [
          { t: "15–20 g glucose by mouth, recheck in 15 minutes, then admit: on a sulfonylurea the low sugar can come back for 24–72 hours", ok: true, why: "He can swallow, so oral glucose first; glipizide keeps acting, so he needs admission and 10% glucose.", ref: "JBDS 2023; ADA 2026" },
          { t: "15–20 g glucose by mouth, then send him home once he feels better", ok: false, harm: 15, why: "After a sulfonylurea, hypoglycaemia can recur for 24–72 hours: admit." },
          { t: "Insulin", ok: false, harm: 30, why: "Insulin would drop the glucose further." },
          { t: "Wait an hour and recheck", ok: false, harm: 20, why: "Glucose 58 with symptoms needs sugar now; waiting risks a fall in consciousness." },
          { t: "Double the glipizide", ok: false, harm: 25, why: "Glipizide caused the low sugar; more would deepen it." }
        ] },
      { type: "choose", tag: "Kidneys", scene: "<p><b>Years later</b> her eGFR is 38 mL/min. She takes metformin 1,000 mg twice daily.</p>", q: "What do you do with metformin?", sec: "drugs",
        teach: "Metformin: eGFR 30–44, maximum 1 g a day; under 30, stop. Check B12 on long-term metformin.",
        options: [
          { t: "Reduce to a maximum of 1 g a day (eGFR 30–44)", ok: true, why: "Dose limit for eGFR 30–44.", ref: "ADA 2026; KDIGO 2022" },
          { t: "Keep 2 g a day", ok: false, harm: 15, pit: "metformin-ckd", why: "Above the limit for eGFR 30–44." },
          { t: "Stop metformin and give nothing", ok: false, harm: 5, why: "Stopping is for eGFR under 30; she can still take up to 1 g." },
          { t: "Increase to 2,550 mg", ok: false, harm: 20, pit: "metformin-ckd", why: "The opposite of what the kidneys need." }
        ] }
    ],
    debrief: `<ul><li><b>Diagnose:</b> fasting 126+, 2-h 200+, HbA1c 6.5%+, or random 200+ with symptoms; confirm with a second test.</li>
      <li><b>Type 2:</b> lifestyle + metformin 500 mg building to 1,000 mg twice daily. Insulin for weight loss, ketones, HbA1c over 10% or glucose 300+ with symptoms (U-40 syringes in Bhutan).</li>
      <li><b>Targets:</b> HbA1c under 7%, fasting 80–130, BP under 130/80, statin from 40.</li>
      <li><b>Yearly:</b> ACR and eGFR, eyes, feet (monofilament), lipids; baseline chest X-ray for TB (Bhutan).</li>
      <li><b>Hypoglycaemia:</b> 15–20 g glucose. <b>Metformin:</b> max 1 g if eGFR 30–44; stop under 30.</li></ul>`
  });
})();
