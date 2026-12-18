/* Clinical Quest cases, set 256 (18 Dec 2026, session f75a768b): CONSULTANT band 6 — prevention and miscellany.
   Statin intensity after MI vs primary prevention, central obesity on Asian cut-offs, Zika in a pregnant traveller
   (dengue first, no NSAIDs), pre-travel advice for a pilgrim, a urethral stricture where the catheter will not pass.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are
   labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Lipids ===================== */
  add({
    id: "lipids-post-mi-atorva-10-should-be-80", chapter: "lipids-adult", chapterTitle: "Dyslipidaemia & Cardiovascular Risk — Adults",
    title: "Atorvastatin 10 after a heart attack", teaser: "A 58-year-old man had an MI 2 months ago. He was discharged on atorvastatin 10 mg because 'his cholesterol was only slightly high'. He smokes, drinks butter tea all day, and his brother died of a heart attack at 44.", specialty: "Cardiology / NCD", hue: 0, level: 3, diff: 5, band: 6,
    badge: "Eighty After MI", diagnosis: "Secondary prevention after MI on an inadequate statin dose",
    patient: "Man, 58", setting: "NCD clinic, JDWNRH",
    vitals: { BP: "146/90", LDL: "3.4 mmol/L", TG: "2.8", ALT: "normal" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Under-treated secondary prevention means more MIs and strokes." },
    objectives: [
      { t: "Dose by indication", stages: [3, 4] },
      { t: "Secondary causes and lifestyle", stages: [5, 6] },
      { t: "Special groups", stages: [7] }
    ],
    pitfalls: [
      { id: "dose", t: "Dosing statin by cholesterol level, not risk." },
      { id: "preg", t: "Statins in pregnancy." }
    ],
    intro: "<p>A 58-year-old <b>2 months after MI</b> on <b>atorvastatin 10 mg</b>; smoker; brother died of MI at 44.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Event, smoking, diet, alcohol, family, muscle symptoms", a: "<b>Anterior MI 2 months ago; 15 cigarettes/day; butter tea and pork fat daily; alcohol 3 drinks/day; brother died of MI at 44; no muscle aches.</b>", k: "key", min: 1, why: "Secondary prevention; lifestyle; early family CVD raises FH suspicion.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "BP, xanthelasma, tendon xanthomas, arcus, weight", a: "<b>BP 146/90; xanthelasma; Achilles tendon thickening; corneal arcus; BMI 27.</b>", k: "key", min: 1, why: "Tendon xanthomas suggest FH.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Lipids, HbA1c, creatinine, ALT, TSH, urine protein", tier: 2, tat: 60, a: "<b>LDL 3.4 on atorvastatin 10 (pre-treatment 5.3); TG 2.8; HbA1c 5.9; creatinine, ALT, TSH normal; urine protein negative.</b>", k: "key", why: "Lipid profile; secondary causes (TSH, HbA1c, renal); ALT. CK only if muscle symptoms.", sec: "invest" }
      ] },
      { type: "choose", tag: "Dose", q: "Correct statin after MI?", sec: "drugs",
        teach: "Secondary prevention: atorvastatin 80 mg (40 mg if frail) for all after MI, stroke, PAD. Benefit is proportional to LDL fall; who benefits is decided by total risk.",
        options: [
          { t: "Atorvastatin 80 mg — for all after MI", ok: true, why: "The chapter's secondary-prevention dose.", ref: "Lipids chapter" },
          { t: "Keep 10 mg — cholesterol was only slightly high", ok: false, harm: 25, pit: "dose", why: "Statin dose follows risk, not the cholesterol level." },
          { t: "Stop statin — LDL is 3.4", ok: false, harm: 30, pit: "dose", why: "All post-MI patients need high-intensity statin." },
          { t: "Atorvastatin 800 mg", ok: false, harm: 30, why: "This is tenfold the 80 mg dose." }
        ] },
      { type: "choose", tag: "FH", q: "Pre-treatment LDL 5.3, tendon xanthomas, brother died at 44.", sec: "ddx",
        teach: "Familial hypercholesterolaemia (LDL over 4.9 or family history of early CVD): high-intensity statin, family screening. Tendon xanthomas (FH); corneal arcus under 45.",
        options: [
          { t: "Probable familial hypercholesterolaemia — high-intensity statin and screen his family", ok: true, why: "LDL > 4.9, xanthomas, early family CVD.", ref: "Lipids chapter" },
          { t: "Diet only", ok: false, harm: 25, pit: "dose", why: "FH needs high-intensity statin." },
          { t: "Family screening unnecessary", ok: false, harm: 20, why: "FH needs family screening." },
          { t: "Hypothyroidism", ok: false, harm: 10, why: "TSH is normal, excluding hypothyroidism." }
        ] },
      { type: "choose", tag: "Lifestyle", multi: true, q: "Also — select all.", sec: "manage",
        teach: "Lifestyle for everyone: no smoking, less salt and fat, activity, alcohol limits. High-fat, high-salt diets (butter tea, pork fat) are common. Check lipids and ALT after 3 months.",
        options: [
          { t: "Stop smoking", ok: true, why: "Lifestyle change is for everyone.", ref: "Lipids chapter" },
          { t: "Less salt and fat (butter tea, pork fat); limit alcohol", ok: true, why: "Listed lifestyle changes.", ref: "Lipids chapter (Bhutan note)" },
          { t: "Recheck lipids and ALT after 3 months", ok: true, why: "The chapter's monitoring.", ref: "Lipids chapter" },
          { t: "Routine CK every month", ok: false, harm: 10, why: "CK only if muscle symptoms." }
        ] },
      { type: "choose", tag: "Primary", scene: "<p>His <b>56-year-old</b> hypertensive smoker friend has a <b>WHO risk of 20–30%</b>, no CVD.</p>", q: "Statin dose?", sec: "populations",
        teach: "Primary prevention: WHO risk over 30%: 40 mg; 20–30%: 10–20 mg (Bhutan PEN). Diabetes 40+: atorvastatin 20–40 mg.",
        options: [
          { t: "Atorvastatin 10–20 mg, smoking cessation, BP control", ok: true, why: "PEN dose for 20–30% risk.", ref: "Lipids chapter (Bhutan PEN)" },
          { t: "80 mg like after MI", ok: false, harm: 15, why: "80 mg is for secondary prevention." },
          { t: "No statin", ok: false, harm: 20, why: "20–30% risk needs a statin." },
          { t: "Fenofibrate only", ok: false, harm: 15, why: "Fenofibrate is for very high triglycerides." }
        ] },
      { type: "choose", tag: "Special", q: "Which special-group rule is correct?", sec: "populations",
        teach: "Pregnancy and breastfeeding: stop statins. Over 75: continue if already taking; start by risk and frailty. CKD: statins benefit. Triglycerides over 10 mmol/L: pancreatitis risk — low-fat diet, stop alcohol, control diabetes; fenofibrate.",
        options: [
          { t: "Stop statins in pregnancy and breastfeeding; TG > 10 mmol/L means pancreatitis risk", ok: true, why: "Both statements are chapter rules.", ref: "Lipids chapter" },
          { t: "Continue statins in pregnancy", ok: false, harm: 25, pit: "preg", why: "Statins are stopped in pregnancy." },
          { t: "Stop all statins at 75", ok: false, harm: 15, why: "Continue if already taking." },
          { t: "Statins harm CKD", ok: false, harm: 15, why: "Statins benefit people with CKD." }
        ] }
    ],
    debrief: `<ul><li><b>After MI, stroke, PAD: atorvastatin 80 mg</b> (40 if frail) — dose by risk, not level.</li>
      <li>Primary: WHO risk &gt; 30% → 40 mg; 20–30% → 10–20 mg (PEN).</li>
      <li>FH (LDL &gt; 4.9, xanthomas, early family CVD): high-intensity statin + family screening.</li>
      <li>Stop in pregnancy; TG &gt; 10 = pancreatitis risk.</li></ul>`
  });

  /* ===================== 2. Obesity ===================== */
  add({
    id: "obesity-office-bmi-31-waist-96-asian", chapter: "obesity-adult", chapterTitle: "Obesity & Overweight",
    title: "BMI 26 — 'just a bit chubby'?", teaser: "A 45-year-old office worker in Thimphu has a BMI of 31 and waist of 96 cm; BP 142/90. Her colleague, BMI 26 and waist 92 cm, was told 'just overweight by WHO — no action'. Both want weight-loss injections.", specialty: "NCD / Internal medicine", hue: 45, level: 3, diff: 5, band: 6,
    badge: "Asian Cut-offs", diagnosis: "Obesity with central adiposity and hypertension (and colleague obese by Asian cut-offs)",
    patient: "Woman, 45, 82 kg, 162 cm", setting: "NCD clinic, JDWNRH",
    vitals: { BMI: "31", Waist: "96 cm", BP: "142/90", HbA1c: "pending" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Metabolic risk accumulates while obesity is under-labelled." },
    objectives: [
      { t: "Measure and classify", stages: [3, 4] },
      { t: "Plan", stages: [5, 6] },
      { t: "Medicines and surgery", stages: [7] }
    ],
    pitfalls: [
      { id: "cutoff", t: "Using WHO cut-offs for Asian patients." },
      { id: "drug", t: "Drugs before lifestyle or off-label routes." }
    ],
    intro: "<p>A 45-year-old with <b>BMI 31, waist 96 cm, BP 142/90</b>; a colleague with <b>BMI 26</b> told 'no action'.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Diet, activity, sleep, mood, medicines, periods", a: "<b>Large rice portions, butter tea, fried snacks, sugary drinks; desk job, no exercise; snores; mood fine; no steroids or antipsychotics; regular periods.</b>", k: "key", min: 1, why: "Diet, activity, sleep, mood, medicines (steroids, antipsychotics, insulin).", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "BMI, waist, BP, acanthosis, Cushing/thyroid signs", a: "<b>BMI 31, waist 96 cm, BP 142/90; mild acanthosis; no striae or proximal weakness; no goitre.</b>", k: "key", min: 1, why: "BMI, waist, BP, acanthosis; exclude Cushing and hypothyroidism.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Fasting glucose/HbA1c, lipids, ALT, creatinine", tier: 2, tat: 60, a: "<b>HbA1c 6.1 (prediabetes); TG high, HDL low; ALT mildly raised; creatinine normal.</b>", k: "key", why: "Fasting glucose/HbA1c, lipids, ALT, creatinine; TSH if symptoms.", sec: "invest" }
      ] },
      { type: "choose", tag: "Classify", q: "Classify both women (Asian action points).", sec: "glance",
        teach: "Asian action points: overweight/increased risk 23–27.4; obese/high risk 27.5+. Waist: men 90+, women 80+ cm. WHO: overweight 25–29.9, obese 30+.",
        options: [
          { t: "Both obese by Asian action points", ok: false, harm: 10, why: "BMI 26 sits in the Asian 23–27.4 band: overweight/increased risk, not obese." },
          { t: "Her: obese (≥ 27.5). Colleague: overweight/increased risk (23–27.4) with central adiposity — both need action", ok: true, why: "Asian action points with waist ≥ 80 cm in women.", ref: "Obesity chapter [1]" },
          { t: "Colleague needs no action — WHO overweight", ok: false, harm: 20, pit: "cutoff", why: "Asian cut-offs and waist 92 cm mean increased risk." },
          { t: "Both normal", ok: false, harm: 25, pit: "cutoff", why: "Both exceed the Asian normal range." }
        ] },
      { type: "choose", tag: "Screen", multi: true, q: "Screen for complications — select all.", sec: "invest",
        teach: "Screen BP, glucose, lipids, ALT, sleep apnoea, joints, mood. NCD guideline screens fasting glucose for BMI over 24.9 at any age.",
        options: [
          { t: "Glucose and lipids", ok: true, why: "This is on the chapter's screening list.", ref: "Obesity chapter" },
          { t: "Sleep apnoea (she snores)", ok: true, why: "Sleep apnoea is on the screening list.", ref: "Obesity chapter" },
          { t: "ALT for fatty liver; mood; joints", ok: true, why: "This is on the chapter's screening list.", ref: "Obesity chapter" },
          { t: "Whole-body CT", ok: false, harm: 15, why: "Whole-body CT is not part of screening." }
        ] },
      { type: "choose", tag: "Goal", q: "Weight-loss goal and plan for her (82 kg)?", sec: "manage",
        teach: "Goal 5–10% weight loss (target 4–8 kg for 82 kg). 500–600 kcal/day deficit; plate method (half vegetables, quarter rice, quarter protein). Activity 150–300 min/week; resistance twice weekly. Food diary; treat BP.",
        options: [
          { t: "Lose 4–8 kg (5–10%): 500–600 kcal deficit, plate method, 150–300 min/week activity; treat BP", ok: true, why: "5–10% of 82 kg is 4.1–8.2 kg.", ref: "Obesity chapter" },
          { t: "Lose 40 kg in 3 months", ok: false, harm: 20, why: "Unsafe; the goal is 5–10% weight loss." },
          { t: "Crash diet of 500 kcal/day total", ok: false, harm: 20, why: "The plan is a 500–600 kcal deficit, not total intake." },
          { t: "Exercise 10 min/week", ok: false, harm: 10, why: "The target is 150–300 min/week." }
        ] },
      { type: "choose", tag: "Metformin", q: "HbA1c 6.1 (prediabetes). Medicine?", sec: "drugs",
        teach: "Medicines (specialist): GLP-1 agonists (not on NEML); metformin for prediabetes 500 mg–1 g BD.",
        options: [
          { t: "Metformin 500 mg twice daily, titrating up to 1 g BD, with lifestyle", ok: true, why: "Metformin for prediabetes; listed dose.", ref: "Obesity chapter" },
          { t: "Metformin 5 g twice daily", ok: false, harm: 30, why: "Five- to tenfold above the 1 g BD maximum." },
          { t: "GLP-1 injection from a private seller", ok: false, harm: 20, pit: "drug", why: "Specialist only; not on NEML." },
          { t: "No treatment for prediabetes", ok: false, harm: 10, why: "Metformin is listed for prediabetes." }
        ] },
      { type: "choose", tag: "Surgery", q: "Who is considered for bariatric surgery?", sec: "populations",
        teach: "Bariatric surgery for BMI 40+ (35+ with complications) — referral abroad. Children: BMI-for-age centiles, family-based change.",
        options: [
          { t: "BMI 40+ or 35+ with complications — referral abroad", ok: true, why: "This is the chapter's surgery threshold.", ref: "Obesity chapter" },
          { t: "BMI 31 without trying lifestyle", ok: false, harm: 20, pit: "drug", why: "BMI 31 is below the surgery threshold." },
          { t: "Everyone with BMI over 25", ok: false, harm: 20, why: "BMI 25 is far below the threshold." },
          { t: "Children with adult BMI values", ok: false, harm: 15, why: "Children use BMI-for-age centiles." }
        ] }
    ],
    debrief: `<ul><li><b>Asian cut-offs: overweight 23–27.4, obese 27.5+</b>; waist men 90+, women 80+.</li>
      <li>Screen BP, glucose, lipids, ALT, sleep apnoea, joints, mood.</li>
      <li>Goal 5–10%: 500–600 kcal deficit, plate method, 150–300 min/week.</li>
      <li>Metformin for prediabetes; GLP-1 specialist; surgery BMI 40+ (35+ with complications).</li></ul>`
  });

  /* ===================== 3. Zika ===================== */
  add({
    id: "zika-pregnant-returned-rash-red-eyes", chapter: "zika", chapterTitle: "Zika Virus Disease",
    title: "Rash and red eyes in a pregnant traveller", teaser: "A 27-year-old woman, 14 weeks pregnant, returned 6 days ago from a Zika-affected area. She has a rash, red non-purulent eyes, joint pains and a mild fever. Her mother has brought ibuprofen.", specialty: "Infectious disease / Obstetrics", hue: 290, level: 3, diff: 5, band: 6,
    badge: "Dengue Before NSAID", diagnosis: "Probable Zika in pregnancy",
    patient: "Woman, 27, 14 weeks pregnant", setting: "Medical OPD, JDWNRH",
    vitals: { Temp: "37.9", Platelets: "normal", Eyes: "non-purulent conjunctivitis", Fetus: "alive" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Missed Zika in pregnancy means missed fetal surveillance." },
    objectives: [
      { t: "Recognise and test", stages: [3, 4] },
      { t: "Treat safely in pregnancy", stages: [5, 6] },
      { t: "Prevent", stages: [7] }
    ],
    pitfalls: [
      { id: "nsaid", t: "NSAIDs before dengue is excluded." },
      { id: "fetal", t: "No fetal follow-up." }
    ],
    intro: "<p>A 14-week pregnant traveller with <b>rash, conjunctivitis, arthralgia, mild fever</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Travel, mosquito bites, partner, vaccines, cough", a: "<b>Returned 6 days ago; many mosquito bites; husband also travelled; MR-vaccinated; no cough or coryza.</b>", k: "key", min: 1, why: "Aedes exposure; sexual transmission; measles/rubella differential.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Rash, eyes, joints, bleeding, warning signs", a: "<b>Maculopapular rash, non-purulent conjunctivitis, small-joint arthralgia; no bleeding, no abdominal pain.</b>", k: "key", min: 1, why: "Zika features; dengue warning signs absent.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC/platelets; dengue test; Zika NAAT serum and urine (reference lab)", tier: 3, tat: 240, a: "<b>Platelets normal; dengue NS1 negative; Zika NAAT positive in serum and urine.</b>", k: "key", why: "NAAT serum ≤ 1 week, urine ≤ 14 days; exclude dengue.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Most likely?", sec: "ddx",
        teach: "Rash + red eyes + joint pain + mild fever after Aedes exposure may be Zika. Dengue: higher fever, low platelets, warning signs. Chikungunya: severe joint pain. Measles/rubella: cough, coryza; vaccine history.",
        options: [
          { t: "Zika virus disease", ok: true, why: "Typical features; NAAT positive.", ref: "Zika chapter (CDC)" },
          { t: "Dengue", ok: false, harm: 10, why: "Platelets normal; NS1 negative." },
          { t: "Measles", ok: false, harm: 10, why: "No cough or coryza; vaccinated." },
          { t: "Chikungunya", ok: false, harm: 10, why: "Her joint pain is mild, not severe." }
        ] },
      { type: "choose", tag: "Test", q: "Which testing window is right?", sec: "invest",
        teach: "NAAT serum ≤ 1 week, urine ≤ 14 days (CDC). Incubation 3–14 days. Zika testing needs a reference laboratory.",
        options: [
          { t: "NAAT on serum within 1 week and urine within 14 days", ok: true, why: "These are the CDC testing windows.", ref: "Zika chapter (CDC)" },
          { t: "Urine NAAT is useless", ok: false, harm: 10, why: "Urine is useful to 14 days." },
          { t: "Test only after 3 months", ok: false, harm: 15, why: "NAAT testing is time-limited." },
          { t: "No test needed in pregnancy", ok: false, harm: 25, pit: "fetal", why: "Pregnancy is exactly when testing matters." }
        ] },
      { type: "choose", tag: "Analgesia", q: "Her mother brought ibuprofen.", sec: "drugs",
        teach: "Rest, fluids, paracetamol for fever and pain (WHO). No NSAIDs or aspirin until dengue excluded (CDC). STANDARD (not in chapter): NSAIDs are also generally avoided in pregnancy.",
        options: [
          { t: "Paracetamol, rest and fluids — no ibuprofen", ok: true, why: "Paracetamol is the chapter's analgesic.", ref: "Zika chapter (WHO; CDC)" },
          { t: "Ibuprofen 400 mg three times daily", ok: false, harm: 25, pit: "nsaid", why: "Avoid NSAIDs until dengue excluded; pregnancy." },
          { t: "Aspirin", ok: false, harm: 25, pit: "nsaid", why: "Avoid aspirin until dengue excluded." },
          { t: "Paracetamol 10 g/day", ok: false, harm: 30, why: "Tenfold overdose. STANDARD (not in chapter) for maximum dose." }
        ] },
      { type: "choose", tag: "Fetus", multi: true, q: "Pregnancy plan — select all.", sec: "populations",
        teach: "Pregnancy: testing and serial fetal ultrasound; specialist counselling. Congenital Zika syndrome affects 5–15% of infected pregnancies. Complications: congenital syndrome, GBS.",
        options: [
          { t: "Serial fetal ultrasound", ok: true, why: "The chapter's fetal follow-up.", ref: "Zika chapter" },
          { t: "Specialist counselling (congenital syndrome 5–15%)", ok: true, why: "Listed risk and counselling.", ref: "Zika chapter (CDC)" },
          { t: "Warn about ascending weakness (GBS)", ok: true, why: "GBS is a listed complication.", ref: "Zika chapter (WHO)" },
          { t: "Reassure — no fetal risk", ok: false, harm: 25, pit: "fetal", why: "5–15% congenital syndrome." }
        ] },
      { type: "choose", tag: "Prevent", q: "Her sister and husband plan pregnancy after the same trip.", sec: "manage",
        teach: "Prevent bites; condoms or abstinence — men 3 months, women 2 months before trying to conceive (CDC). Aedes in Bhutan's southern districts could spread Zika.",
        options: [
          { t: "Men wait 3 months, women 2 months before trying to conceive; condoms; bite prevention", ok: true, why: "These are the CDC waiting times.", ref: "Zika chapter (CDC)" },
          { t: "No waiting needed", ok: false, harm: 20, why: "Sexual transmission occurs." },
          { t: "Men wait 3 days", ok: false, harm: 20, why: "The wait for men is 3 months." },
          { t: "Only women need to wait", ok: false, harm: 15, why: "Men wait longer (3 months)." }
        ] }
    ],
    debrief: `<ul><li>Rash + non-purulent conjunctivitis + arthralgia + mild fever after Aedes = Zika.</li>
      <li>NAAT serum ≤ 1 week, urine ≤ 14 days; <b>exclude dengue</b>.</li>
      <li><b>Paracetamol; no NSAIDs/aspirin</b> until dengue excluded.</li>
      <li>Pregnancy: serial fetal ultrasound (CZS 5–15%). Wait to conceive: men 3 months, women 2.</li></ul>`
  });

  /* ===================== 4. Travel ===================== */
  add({
    id: "travel-pilgrim-diabetic-dog-bite-plan", chapter: "travel-medicine", chapterTitle: "Before travel: health advice",
    title: "Pilgrimage in 5 weeks", teaser: "A 62-year-old man with type 2 diabetes and heart disease will travel by road to pilgrimage sites in India in 5 weeks, staying in rural guesthouses with stray dogs around. He asks for 'a tablet for diarrhoea' to take every day.", specialty: "Travel medicine / Primary care", hue: 210, level: 3, diff: 5, band: 6,
    badge: "Plan Before Pilgrimage", diagnosis: "Pre-travel consultation for an older traveller with chronic illness",
    patient: "Man, 62", setting: "General OPD, JDWNRH",
    vitals: { HbA1c: "7.4%", BP: "134/82", Departure: "5 weeks", Vaccines: "routine incomplete" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Vaccine courses need weeks before travel." },
    objectives: [
      { t: "Vaccines and timing", stages: [3, 4] },
      { t: "Food, water and diarrhoea", stages: [5, 6] },
      { t: "Return fever", stages: [7] }
    ],
    pitfalls: [
      { id: "loperamide", t: "Loperamide with fever or blood." },
      { id: "fever", t: "Ignoring fever after return." }
    ],
    intro: "<p>A 62-year-old diabetic with heart disease going on a <b>rural road pilgrimage in 5 weeks</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Itinerary, activities, vaccines, chronic illness, medicines", a: "<b>4 weeks by road, rural guesthouses, stray dogs; tetanus booster 15 years ago; diabetes on metformin and insulin; angina stable; no vaccination card.</b>", k: "key", min: 1, why: "Itinerary, activities, health status; ideally 4–6 weeks before travel (expert).", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "BP, feet, cardiovascular review", a: "<b>BP 134/82; feet intact; stable angina.</b>", k: "key", min: 1, why: "Older travellers: cardiovascular risk.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "HbA1c; review vaccination record", tier: 1, tat: 30, a: "<b>HbA1c 7.4%; no record of hepatitis A, typhoid or rabies vaccine.</b>", k: "key", why: "Vaccination card; plan by record.", sec: "invest" }
      ] },
      { type: "choose", tag: "Vaccines", multi: true, q: "Vaccines — select all.", sec: "manage",
        teach: "Update routine vaccines; add hepatitis A, typhoid, rabies, JE by destination and activity. Rabies pre-exposure for rural/animal risk. Typhoid, hepatitis A, rabies vaccines may need private purchase.",
        options: [
          { t: "Update routine vaccines (e.g. tetanus)", ok: true, why: "Routine vaccines are updated first.", ref: "Travel chapter (Merck)" },
          { t: "Hepatitis A and typhoid", ok: true, why: "These are added by destination.", ref: "Travel chapter (Merck)" },
          { t: "Rabies pre-exposure (rural, stray dogs)", ok: true, why: "Rural stays with dogs mean animal risk.", ref: "Travel chapter (Merck)" },
          { t: "Live vaccines regardless of immune status", ok: false, harm: 15, why: "No live vaccines if immunosuppressed (expert)." }
        ] },
      { type: "choose", tag: "Timing", q: "Why does 5 weeks matter?", sec: "glance",
        teach: "Visit 4–6 weeks before travel (expert opinion): itinerary, activities, health status.",
        options: [
          { t: "4–6 weeks allows vaccine courses to be completed before departure", ok: true, why: "The chapter's visit timing.", ref: "Travel chapter (expert opinion)" },
          { t: "Timing doesn't matter", ok: false, harm: 15, why: "Vaccine courses need time." },
          { t: "Come back the day before", ok: false, harm: 15, why: "That is too late for vaccine courses." },
          { t: "Vaccines must be after travel", ok: false, harm: 20, why: "Protection is needed during travel." }
        ] },
      { type: "choose", tag: "Diarrhoea", q: "He wants a daily diarrhoea tablet.", sec: "drugs",
        teach: "Safe food and water (boiled/bottled); ORS; loperamide only without fever or blood. Azithromycin as standby (expert opinion).",
        options: [
          { t: "No daily tablet — safe food/water, ORS, loperamide only if no fever or blood", ok: true, why: "The chapter's diarrhoea advice.", ref: "Travel chapter (Merck)" },
          { t: "Daily loperamide throughout", ok: false, harm: 20, pit: "loperamide", why: "Loperamide is for symptoms without fever/blood." },
          { t: "Loperamide for bloody diarrhoea with fever", ok: false, harm: 25, pit: "loperamide", why: "Loperamide is not for fever or blood." },
          { t: "Drink tap water freely", ok: false, harm: 15, why: "Water should be boiled or bottled." }
        ] },
      { type: "choose", tag: "Chronic", multi: true, q: "Chronic illness plan — select all.", sec: "populations",
        teach: "Chronic illness plan; risks include exacerbation of chronic illness; older travellers: cardiovascular risk. Injury prevention: seatbelts. STANDARD (not in chapter): carry medicines in hand luggage with sick-day rules.",
        options: [
          { t: "Enough medicines and a sick-day plan for insulin", ok: true, why: "Chronic illness plan. STANDARD (not in chapter) for sick-day detail." },
          { t: "Seatbelts on long road journeys", ok: true, why: "Injury prevention is listed.", ref: "Travel chapter" },
          { t: "Angina plan (GTN, when to seek help)", ok: true, why: "Older traveller cardiovascular risk.", ref: "Travel chapter (Merck)" },
          { t: "Stop insulin while travelling", ok: false, harm: 30, why: "Dangerous hyperglycaemia." }
        ] },
      { type: "choose", tag: "Return", q: "He returns with fever 10 days later.", sec: "ddx",
        teach: "Return: fever → test. Infections are a main travel risk.",
        options: [
          { t: "Fever after travel → test (e.g. malaria, typhoid, dengue)", ok: true, why: "The chapter's return rule. STANDARD (not in chapter) for the specific tests." },
          { t: "Viral — wait a week", ok: false, harm: 25, pit: "fever", why: "Returned-traveller fever needs testing." },
          { t: "Antibiotics without tests", ok: false, harm: 20, why: "Test before giving antibiotics." },
          { t: "Ignore — he had vaccines", ok: false, harm: 20, pit: "fever", why: "Vaccines don't cover everything." }
        ] }
    ],
    debrief: `<ul><li>Visit 4–6 weeks before; routine + hepatitis A, typhoid, <b>rabies pre-exposure for rural/animal risk</b>.</li>
      <li>Safe food/water, ORS; <b>loperamide only without fever or blood</b>; no daily tablets.</li>
      <li>Chronic illness plan; seatbelts; older traveller CV risk.</li>
      <li>Fever on return → test.</li></ul>`
  });

  /* ===================== 5. Urethral stricture ===================== */
  add({
    id: "stricture-retention-catheter-wont-pass", chapter: "urethral-stricture", chapterTitle: "Urethral stricture — adults",
    title: "The catheter won't pass", teaser: "A 35-year-old man with a weak spraying stream for 2 years and past urethral discharge now cannot pass urine at all. His bladder is palpable to the umbilicus. A nurse tried three times with a 16 Fr catheter and there is blood at the meatus.", specialty: "Urology", hue: 195, level: 3, diff: 5, band: 6,
    badge: "Stop, Go Suprapubic", diagnosis: "Urethral stricture (post-gonococcal) with acute retention",
    patient: "Man, 35", setting: "Emergency department, regional referral hospital",
    vitals: { Bladder: "to umbilicus", Pain: "severe", Meatus: "blood", Temp: "37.2" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Forcing the catheter creates false passages; retention hurts the kidneys." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Drain safely", stages: [5, 6] },
      { t: "Follow-up", stages: [7] }
    ],
    pitfalls: [
      { id: "force", t: "Forcing a urethral catheter." },
      { id: "bph", t: "Assuming BPH in a young man." }
    ],
    intro: "<p>A 35-year-old with <b>acute retention</b>, 2 years of <b>spraying stream</b>, past discharge; <b>catheter failed ×3</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Stream, past STI, trauma, catheters, UTIs", a: "<b>Weak spraying stream improving on straining; urethral discharge 5 years ago treated at a shop; no straddle injury; no prior catheter; 2 UTIs last year.</b>", k: "key", min: 1, why: "Poor stream improving with straining, spraying; gonorrhoea is a cause; recurrent UTI.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Bladder, meatus, penis, prostate", a: "<b>Tender bladder to umbilicus; blood at meatus; no meatal stenosis; no periurethral abscess; prostate small.</b>", k: "key", min: 1, why: "Palpable bladder; difficult catheterisation; small prostate argues against BPH.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Urine routine and culture; creatinine; STI screen", tier: 2, tat: 60, a: "<b>Urine: pyuria; creatinine normal; gonorrhoea/chlamydia negative now.</b>", k: "key", why: "Urine culture; STI screen.", sec: "invest" }
      ] },
      { type: "choose", tag: "Cause", q: "Why retention in a 35-year-old?", sec: "ddx",
        teach: "Suspect stricture: poor stream improving on straining, spraying, hesitancy, recurrent UTI — especially under 60. Causes: trauma (commonest), gonorrhoea, lichen sclerosus. BPH: older man, enlarged prostate.",
        options: [
          { t: "Urethral stricture (likely post-gonococcal)", ok: true, why: "Young man, spraying stream, past discharge.", ref: "Urethral stricture chapter [1][2]" },
          { t: "BPH", ok: false, harm: 15, pit: "bph", why: "He is young with a small prostate." },
          { t: "Bladder stone only", ok: false, harm: 10, why: "The history fits a stricture." },
          { t: "Neurogenic bladder", ok: false, harm: 10, why: "No diabetes or spinal disease." }
        ] },
      { type: "choose", tag: "Catheter", q: "Three failed attempts, blood at meatus. Next?", sec: "manage",
        teach: "Do not force a urethral catheter — if retention and a catheter won't pass, suprapubic drainage by trained staff and urgent surgical referral (common practice / expert opinion). One gentle attempt with a small catheter only.",
        options: [
          { t: "Stop urethral attempts; suprapubic catheter by trained staff; urgent surgeon", ok: true, why: "The chapter's retention rule.", ref: "Urethral stricture chapter (expert opinion)" },
          { t: "Try a stiffer catheter with force", ok: false, harm: 30, pit: "force", why: "Forcing causes false passages." },
          { t: "Send home to try later", ok: false, harm: 30, why: "Retention needs drainage now." },
          { t: "Metal sound dilation by the nurse", ok: false, harm: 25, pit: "force", why: "Specialist procedure; don't force." }
        ] },
      { type: "choose", tag: "Infection", multi: true, q: "After drainage — select all.", sec: "drugs",
        teach: "Treat UTI and STI. Antibiotics for UTI per culture. Ultrasound KUB with post-void residual (hydronephrosis, stones).",
        options: [
          { t: "Antibiotics for UTI per culture", ok: true, why: "The chapter says treat UTI.", ref: "Urethral stricture chapter [1]" },
          { t: "Ultrasound KUB for hydronephrosis and stones", ok: true, why: "Ultrasound KUB is a listed investigation.", ref: "Urethral stricture chapter [1]" },
          { t: "Treat any STI and partners", ok: true, why: "The chapter says treat STI.", ref: "Urethral stricture chapter [1]" },
          { t: "No follow-up after the catheter", ok: false, harm: 20, why: "Symptomatic strictures need surgical management." }
        ] },
      { type: "choose", tag: "Confirm", q: "How to define the stricture?", sec: "invest",
        teach: "Confirm with retrograde urethrography or cystoscopy; ultrasound with PVR. Symptomatic: refer to surgeon — dilatation, urethrotomy, self-catheterisation or urethroplasty.",
        options: [
          { t: "Retrograde urethrography or cystoscopy, then surgical repair options", ok: true, why: "The chapter's confirmation tests.", ref: "Urethral stricture chapter [1][2]" },
          { t: "PSA", ok: false, harm: 10, why: "Doesn't define a stricture." },
          { t: "No imaging", ok: false, harm: 15, why: "Imaging is needed to plan repair." },
          { t: "CT head", ok: false, harm: 10, why: "CT head is irrelevant here." }
        ] },
      { type: "choose", tag: "Follow", q: "Which is correct follow-up?", sec: "populations",
        teach: "Asymptomatic strictures: clinical follow-up. Symptomatic: surgeon. Complications: retention, bladder stones, recurrent UTI, hydronephrosis. Risk groups: pelvic fracture/straddle injury, past gonorrhoea, long-term catheter users.",
        options: [
          { t: "Surgical management for symptomatic stricture; watch for stones, UTI, hydronephrosis", ok: true, why: "The STG's complications and referral.", ref: "Urethral stricture chapter [1]" },
          { t: "Strictures always resolve", ok: false, harm: 15, why: "Scar contracts; recurrence common. STANDARD (not in chapter)." },
          { t: "Long-term indwelling catheter as cure", ok: false, harm: 15, why: "Catheters themselves cause strictures." },
          { t: "Antibiotics alone cure strictures", ok: false, harm: 15, why: "Scar tissue needs surgery." }
        ] }
    ],
    debrief: `<ul><li>Young man, <b>spraying stream improving on straining</b>, past gonorrhoea = stricture, not BPH.</li>
      <li><b>Never force a catheter</b>: one gentle small attempt, then suprapubic + urgent surgeon.</li>
      <li>Treat UTI/STI; US KUB; urethrography or cystoscopy.</li>
      <li>Symptomatic → surgery (dilatation, urethrotomy, urethroplasty).</li></ul>`
  });
})();
