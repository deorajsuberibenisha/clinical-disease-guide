/* Clinical Quest cases, set 419 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — neurology, development
   and metabolic programmes (batch 3, set 9). A neurology clinic that gives albendazole without steroids or a fundus
   check, a child-development service that labels before testing hearing, a highland district using rock salt, an
   NCD clinic using Western BMI cut-offs, and an ED that waits 30 minutes to treat status epilepticus. Every finding,
   threshold and dose is taken from the named chapter (js/pages/<chapter>.js). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Neurocysticercosis ===================== */
  add({
    id: "hod-ncc-clinic-steroid-first-fundi-icp-calcified", chapter: "neurocysticercosis", chapterTitle: "Neurocysticercosis & Taeniasis — all ages",
    title: "Albendazole into a swollen brain", teaser: "Your neurology clinic review: a man with headache, vomiting and papilloedema was started on albendazole and herniated; albendazole is given without steroids and seizures worsen; patients with only calcified lesions get albendazole; nobody looks at the fundi; a 3 cm ring lesion with shift was called NCC — it was a tuberculoma; and families are never stool-tested.", specialty: "Neurology / Infectious diseases / Leadership", hue: 250, level: 3, diff: 5, band: 7,
    badge: "Steroid Before Albendazole", diagnosis: "Neurocysticercosis management failures",
    patient: "A neurology clinic", setting: "JDWNRH",
    vitals: { "Albendazole with raised ICP": "1 herniation", "Steroid cover": "rarely", "Calcified treated": "routine", "Fundoscopy": "never" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Treating cysts carelessly causes brain swelling and blindness." },
    objectives: [
      { t: "Before treating", stages: [3, 4] },
      { t: "Treat by cyst stage", stages: [5, 6] },
      { t: "Family and seizures", stages: [7] }
    ],
    pitfalls: [
      { id: "icp", t: "Albendazole with raised ICP, no steroid or no fundoscopy." },
      { id: "label", t: "Treating calcified lesions or labelling every ring lesion NCC." }
    ],
    intro: "<p><b>A neurocysticercosis clinic</b> giving albendazole into raised pressure without steroids.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The herniation", a: "<b>Headache, vomiting, papilloedema; albendazole started before CT; deteriorated on day 2.</b>", k: "key", min: 1, why: "Never start albendazole with raised ICP.", sec: "pearls" },
        { t: "The tuberculoma", a: "<b>3 cm ring lesion with midline shift labelled NCC.</b>", k: "key", min: 1, why: "Over 2 cm with shift suggests tuberculoma, abscess or tumour.", sec: "scenarios" }
      ] },
      { type: "exam", q: "Clinic check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Assessment", a: "<b>No fundoscopy; steroids not co-prescribed; calcified-only patients on albendazole.</b>", k: "key", min: 1, why: "Look at the fundi; steroid first; calcified lesions need no antiparasitic.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Imaging and drugs", tier: 1, tat: 60, a: "<b>CT at JDWNRH and RRHs; MRI at JDWNRH; albendazole and niclosamide on NEML; no praziquantel.</b>", k: "key", why: "Shapes the plan.", sec: "glance" }
      ] },
      { type: "choose", tag: "Before", multi: true, q: "Before albendazole — select all.", sec: "glance",
        teach: "Exclude raised ICP; examine fundi (eye cysts); think TB and strongyloides if long steroids planned. Headache, vomiting, papilloedema: no albendazole — urgent CT and neurosurgery. CT shows calcifications; MRI shows living cysts.",
        options: [
          { t: "Exclude raised ICP; headache, vomiting or papilloedema means CT and neurosurgery first", ok: true, why: "Albendazole with raised ICP causes herniation.", ref: "IDSA; neurocysticercosis chapter" },
          { t: "Examine the fundi for eye cysts", ok: true, why: "Treating an eye cyst can blind.", ref: "neurocysticercosis chapter" },
          { t: "Think of TB and strongyloides if long steroids are planned", ok: true, why: "Steroids can unmask both.", ref: "neurocysticercosis chapter" },
          { t: "Start albendazole before the CT", ok: false, harm: 25, pit: "icp", why: "Starting before CT caused the herniation." }
        ] },
      { type: "choose", tag: "Ring", q: "Ring lesion 3 cm with midline shift.", sec: "scenarios",
        teach: "Lesion over 2 cm with midline shift: think tuberculoma, abscess or tumour — refer. Single ring lesion under 2 cm, no shift, no TB features: treat as SEL; repeat CT at 3–6 months.",
        options: [
          { t: "Think tuberculoma, abscess or tumour and refer", ok: true, why: "Large lesions with shift are rarely NCC.", ref: "neurocysticercosis chapter" },
          { t: "Albendazole as NCC", ok: false, harm: 20, pit: "label", why: "Calling it NCC missed the tuberculoma." },
          { t: "Steroids alone and discharge", ok: false, harm: 20, pit: "label", why: "Steroids alone miss the real cause." },
          { t: "Repeat CT in a year", ok: false, harm: 20, pit: "label", why: "Too late for TB or abscess." }
        ] },
      { type: "choose", tag: "Living cysts", q: "Living cysts, 40 kg, no raised ICP.", sec: "glance",
        teach: "Albendazole 15 mg/kg/day (max 1,200 mg) in 2 doses with food for 10–14 days — 40 kg = 600 mg/day (300 mg twice daily) — with corticosteroid started first. More seizures and headache on albendazole: expected inflammation — continue steroid, check ICP, CT if worse.",
        options: [
          { t: "Steroid first, then albendazole 300 mg twice daily (15 mg/kg/day) with food for 10–14 days", ok: true, why: "Steroids blunt the inflammation that dying cysts cause.", ref: "IDSA; neurocysticercosis chapter" },
          { t: "Albendazole without a steroid", ok: false, harm: 20, pit: "icp", why: "More seizures and oedema." },
          { t: "Albendazole 6,000 mg a day", ok: false, harm: 25, pit: "icp", why: "Tenfold the 600 mg daily dose." },
          { t: "Praziquantel from the NEML", ok: false, harm: 10, why: "Praziquantel is not on the NEML." }
        ] },
      { type: "choose", tag: "Calcified", q: "Many calcifications only; seizures controlled.", sec: "scenarios",
        teach: "Calcified only: no antiparasitic — antiseizure medicine only; continue AEDs at least 2 years.",
        options: [
          { t: "No albendazole — antiseizure medicine for at least 2 years", ok: true, why: "Calcified cysts are dead; antiparasitics add nothing.", ref: "WHO; neurocysticercosis chapter" },
          { t: "Albendazole anyway", ok: false, harm: 15, pit: "label", why: "Albendazole gives no benefit for calcified cysts." },
          { t: "Stop antiseizure drugs at 3 months", ok: false, harm: 15, pit: "label", why: "Stopping at 3 months lets seizures recur." },
          { t: "Surgery for calcifications", ok: false, harm: 15, pit: "label", why: "Surgery for calcifications is not indicated." }
        ] },
      { type: "choose", tag: "Family", q: "What about the family?", sec: "pearls",
        teach: "Forgetting the family: ongoing egg exposure — stool test and treat carriers (niclosamide). Hand and food hygiene; cook meat thoroughly. Vegetarians can get cysticercosis from eggs.",
        options: [
          { t: "Stool-test the household, treat tapeworm carriers with niclosamide, and teach hand hygiene and thorough cooking", ok: true, why: "A carrier at home keeps spreading eggs.", ref: "STG §8.4.4" },
          { t: "Only the patient matters", ok: false, harm: 15, pit: "label", why: "Ignoring the family allows ongoing egg exposure." },
          { t: "Vegetarian families are safe", ok: false, harm: 10, why: "Eggs spread by hands, food and water." },
          { t: "Albendazole for every family member's brain", ok: false, harm: 10, why: "Stool testing and carrier treatment is the approach." }
        ] }
    ],
    debrief: `<ul><li>Before albendazole: <b>exclude raised ICP</b> (CT, neurosurgery if papilloedema) and <b>look at the fundi</b>.</li>
      <li>Ring >2 cm with shift → tuberculoma/abscess/tumour.</li>
      <li>Living cysts: <b>steroid first</b>, albendazole 15 mg/kg/day (max 1,200 mg) × 10–14 days (40 kg = 300 mg BD).</li>
      <li>Calcified only: no antiparasitic, AEDs ≥2 years; stool-test the family.</li></ul>`
  });

  /* ===================== 2. ADHD/autism ===================== */
  add({
    id: "hod-child-development-hearing-first-regression-no-sedatives", chapter: "adhd-autism-child", chapterTitle: "ADHD & Autism — Children",
    title: "Labelled before the hearing test", teaser: "Your child development clinic labelled a 3-year-old 'autistic' for speech delay; he was later found to be deaf. A toddler who lost words was given a routine 6-month appointment; children are diagnosed with ADHD from a teacher's rating scale alone; and a family was given promethazine to 'calm him'. Parents' worries are often dismissed.", specialty: "Developmental paediatrics / Leadership", hue: 190, level: 3, diff: 5, band: 7,
    badge: "Hearing Test First", diagnosis: "Neurodevelopmental assessment failures",
    patient: "A child development clinic", setting: "JDWNRH",
    vitals: { "Deaf child labelled autistic": "1", "Regression waited": "6 months", "Rating-scale diagnosis": "common", "Sedatives given": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Wrong labels and late referral cost children their development." },
    objectives: [
      { t: "Assess properly", stages: [3, 4] },
      { t: "Red flags", stages: [5] },
      { t: "Support", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "label", t: "Labelling without hearing test or multi-setting information." },
      { id: "support", t: "Dismissing parents, delayed regression referral or sedatives." }
    ],
    intro: "<p><b>A deaf child labelled autistic</b> and a regression left for 6 months.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The deaf child", a: "<b>Speech delay; poor response to name; labelled autism; hearing never tested.</b>", k: "key", min: 1, why: "Missing hearing loss gives the wrong diagnosis.", sec: "pearls" },
        { t: "The regression", a: "<b>Toddler lost words he had; routine appointment in 6 months.</b>", k: "key", min: 1, why: "Loss of skills is a red flag for urgent referral.", sec: "glance" }
      ] },
      { type: "exam", q: "Clinic check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Diagnostic process", a: "<b>ADHD diagnosed from one teacher questionnaire.</b>", k: "key", min: 1, why: "Diagnosis needs a specialist and more than one setting.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Medicines available", tier: 1, tat: 60, a: "<b>No methylphenidate or atomoxetine on NEML; risperidone listed.</b>", k: "key", why: "Behavioural approaches are central.", sec: "glance" }
      ] },
      { type: "choose", tag: "First steps", multi: true, q: "First steps — select all.", sec: "glance",
        teach: "Hearing and vision test, development check; parent training, school adjustments; medicine only via specialist. Diagnosis needs a specialist and information from more than one setting; support starts before diagnosis.",
        options: [
          { t: "Hearing and vision tests before any label", ok: true, why: "Deafness can mimic autism.", ref: "adhd-autism-child chapter" },
          { t: "Information from home and school, with specialist assessment", ok: true, why: "A rating scale alone gives wrong labels.", ref: "NICE; adhd-autism-child chapter" },
          { t: "Start parent training and school adjustments before diagnosis", ok: true, why: "Support shouldn't wait for a label.", ref: "adhd-autism-child chapter" },
          { t: "Diagnose ADHD from one teacher questionnaire", ok: false, harm: 15, pit: "label", why: "A single scale gives wrong labels." }
        ] },
      { type: "choose", tag: "Criteria", q: "What defines ADHD and autism?", sec: "glance",
        teach: "ADHD: inattention, hyperactivity, impulsivity in ≥2 settings with at least moderate impairment. Autism: social communication differences + restricted, repetitive behaviours. Teacher says ADHD, parents disagree: gather both settings; specialist.",
        options: [
          { t: "ADHD: symptoms in two or more settings with real impairment; autism: social communication differences plus restricted, repetitive behaviours", ok: true, why: "Clear criteria prevent mislabelling.", ref: "adhd-autism-child chapter" },
          { t: "ADHD if the teacher complains", ok: false, harm: 15, pit: "label", why: "One setting isn't enough." },
          { t: "Autism if speech is delayed", ok: false, harm: 15, pit: "label", why: "Speech delay has many causes, including deafness." },
          { t: "Any energetic boy has ADHD", ok: false, harm: 10, pit: "label", why: "Impairment in several settings is needed." }
        ] },
      { type: "choose", tag: "Regression", q: "A toddler has lost words he had.", sec: "scenarios",
        teach: "Regression — refer urgently.",
        options: [
          { t: "Urgent referral — loss of skills is a red flag", ok: true, why: "Regression can signal serious neurological disease.", ref: "adhd-autism-child chapter" },
          { t: "Routine appointment in 6 months", ok: false, harm: 20, pit: "support", why: "Delays an urgent assessment." },
          { t: "Reassure — boys talk late", ok: false, harm: 20, pit: "support", why: "Losing words is not late talking." },
          { t: "Speech therapy only", ok: false, harm: 15, pit: "support", why: "Needs urgent medical assessment." }
        ] },
      { type: "choose", tag: "Calm", q: "A family wants 'a tablet to calm him'.", sec: "scenarios",
        teach: "Explain behavioural approaches first; no sedatives. Medicine only via specialist.",
        options: [
          { t: "Explain behavioural approaches and parent training first; no sedatives; specialist decides on medicine", ok: true, why: "Sedatives don't treat ADHD or autism and cause harm.", ref: "adhd-autism-child chapter" },
          { t: "Promethazine at night", ok: false, harm: 15, pit: "support", why: "Sedation without benefit." },
          { t: "Risperidone from the GP clinic", ok: false, harm: 15, pit: "support", why: "Risperidone is for specialists only." },
          { t: "Diazepam", ok: false, harm: 20, pit: "support", why: "Dangerous and inappropriate." }
        ] },
      { type: "choose", tag: "Parents", q: "Parents are worried about their 2-year-old's eye contact and play.", sec: "pearls",
        teach: "Dismissing parents' worries causes late diagnosis — take concerns seriously. Families often first notice speech delay — check hearing.",
        options: [
          { t: "Take the concern seriously: hearing test, development check and referral", ok: true, why: "Parents are often right; early support helps.", ref: "adhd-autism-child chapter" },
          { t: "Reassure and review at school age", ok: false, harm: 15, pit: "support", why: "Waiting until school age means late diagnosis." },
          { t: "Tell them they're over-anxious", ok: false, harm: 15, pit: "support", why: "Dismissing parents delays diagnosis." },
          { t: "Label autism today", ok: false, harm: 10, pit: "label", why: "Assess properly before labelling." }
        ] }
    ],
    debrief: `<ul><li><b>Hearing and vision first</b>; development check; information from home and school; specialist diagnosis.</li>
      <li>ADHD: ≥2 settings with impairment; autism: social communication + restricted repetitive behaviours.</li>
      <li><b>Regression → urgent referral</b>.</li>
      <li>Behavioural support before diagnosis; no sedatives; take parents seriously.</li></ul>`
  });

  /* ===================== 3. Iodine ===================== */
  add({
    id: "hod-idd-rock-salt-pregnancy-220-tsh-elderly-nodular", chapter: "iodine-deficiency-disorders", chapterTitle: "Iodine deficiency disorders (IDD)",
    title: "Rock salt in the valley", teaser: "In a highland gewog, a school survey finds several children with goitres. Herder families buy cheap raw rock salt. A pregnant woman with a goitre had no thyroid test; spot urinary iodine is being used to diagnose individual patients; and an older woman with a nodular goitre given iodine became thyrotoxic.", specialty: "Public health / Endocrinology / Leadership", hue: 100, level: 3, diff: 5, band: 7,
    badge: "Ask About Rock Salt", diagnosis: "Pockets of iodine deficiency",
    patient: "A highland gewog's iodine status", setting: "Highland gewog",
    vitals: { "Goitres in school": "several", "Rock salt use": "common", "Pregnant goitre untested": "1", "Iodine-induced hyperthyroidism": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Iodine deficiency in pregnancy harms fetal brain development." },
    objectives: [
      { t: "Find the pocket", stages: [3, 4] },
      { t: "Individuals", stages: [5, 6] },
      { t: "Pregnancy", stages: [7] }
    ],
    pitfalls: [
      { id: "assume", t: "Assuming salt iodisation reached everyone." },
      { id: "test", t: "Spot urinary iodine for individuals or iodine without caution." }
    ],
    intro: "<p><b>Goitres in a highland school</b> where families use raw rock salt.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Household salt", a: "<b>Herder families buy raw rock or crystal salt, not packaged iodised salt.</b>", k: "key", min: 1, why: "Pockets remain despite universal salt iodisation.", sec: "pearls" },
        { t: "The thyrotoxic woman", a: "<b>Older woman, nodular goitre, given iodine tablets; palpitations and weight loss.</b>", k: "key", min: 1, why: "Watch for iodine-induced hyperthyroidism.", sec: "scenarios" }
      ] },
      { type: "exam", q: "School visit.", hint: "Each step takes about 1 minute.", items: [
        { t: "Children", a: "<b>Several visible goitres; one child slow at school.</b>", k: "key", min: 1, why: "Goitre is the sign of deficiency.", sec: "glance" }
      ] },
      { type: "tests", q: "Survey.", items: [
        { t: "Median urinary iodine of schoolchildren", tier: 2, tat: 60, a: "<b>Median below 100 µg/L.</b>", k: "key", why: "Population status: 100–199 µg/L is adequate.", sec: "glance" }
      ] },
      { type: "choose", tag: "Population", q: "How is population iodine status judged?", sec: "glance",
        teach: "Median urinary iodine 100–199 µg/L (150–249 in pregnancy). Spot urinary iodine for one patient: highly variable — use TSH.",
        options: [
          { t: "Median urinary iodine of the population (adequate 100–199 µg/L; 150–249 in pregnancy)", ok: true, why: "Medians describe populations reliably.", ref: "WHO; iodine-deficiency-disorders chapter" },
          { t: "Spot urine iodine for each patient", ok: false, harm: 10, pit: "test", why: "Highly variable in individuals." },
          { t: "Count goitres only", ok: false, harm: 5, why: "Urinary iodine medians are the standard." },
          { t: "Assume adequacy because of national iodisation", ok: false, harm: 15, pit: "assume", why: "Pockets of deficiency remain." }
        ] },
      { type: "choose", tag: "Salt", q: "Programme response?", sec: "glance",
        teach: "Check families use packaged iodised salt, not raw rock or crystal salt; household salt and urinary iodine monitoring continues. Iodised salt gives the adult 150 µg/day.",
        options: [
          { t: "Ask about rock salt, promote packaged iodised salt, and test household salt", ok: true, why: "Restores iodine intake for the community.", ref: "iodine-deficiency-disorders chapter" },
          { t: "Iodine tablets for everyone, including older adults with goitres", ok: false, harm: 15, pit: "test", why: "Risks iodine-induced hyperthyroidism." },
          { t: "Nothing — iodisation solved IDD", ok: false, harm: 15, pit: "assume", why: "Pockets of deficiency remain." },
          { t: "Surgery for every goitre", ok: false, harm: 10, why: "Prevention and treatment come first." }
        ] },
      { type: "choose", tag: "Child", q: "A herder's child with goitre.", sec: "scenarios",
        teach: "TSH, iodised salt, iodide supplement.",
        options: [
          { t: "TSH, iodised salt for the family and an iodide supplement", ok: true, why: "Treats the child and the household.", ref: "iodine-deficiency-disorders chapter" },
          { t: "Spot urine iodine to decide", ok: false, harm: 10, pit: "test", why: "Unreliable in individuals; use TSH." },
          { t: "Thyroidectomy", ok: false, harm: 15, why: "Surgery is not first line." },
          { t: "Reassure", ok: false, harm: 15, pit: "assume", why: "Deficiency harms development." }
        ] },
      { type: "choose", tag: "Elderly", q: "Older adult with a nodular goitre.", sec: "scenarios",
        teach: "Older adult, nodular goitre, given iodine: watch for iodine-induced hyperthyroidism.",
        options: [
          { t: "TSH first and caution with iodine, watching for hyperthyroidism", ok: true, why: "Autonomous nodules can turn thyrotoxic with iodine.", ref: "iodine-deficiency-disorders chapter" },
          { t: "High-dose iodine tablets", ok: false, harm: 20, pit: "test", why: "High-dose iodine caused hyperthyroidism." },
          { t: "No tests needed", ok: false, harm: 10, pit: "test", why: "A TSH result guides management." },
          { t: "Carbimazole for every goitre", ok: false, harm: 15, why: "Only for proven thyrotoxicosis." }
        ] },
      { type: "choose", tag: "Pregnancy", q: "Pregnant woman with a goitre.", sec: "glance",
        teach: "Need: adult 150 µg/day; pregnancy 220; breastfeeding 290. Pregnant woman with goitre: TSH, iodine supplement, ANC. Ignoring pregnancy needs: fetal brain harm.",
        options: [
          { t: "TSH, an iodine supplement to meet 220 µg/day, and ANC follow-up", ok: true, why: "Protects fetal brain development.", ref: "Merck; iodine-deficiency-disorders chapter" },
          { t: "Adult intake is enough", ok: false, harm: 15, pit: "assume", why: "Pregnancy needs 220 µg/day." },
          { t: "Wait until after delivery", ok: false, harm: 20, pit: "assume", why: "Waiting risks fetal brain harm." },
          { t: "2,200 µg a day", ok: false, harm: 20, pit: "test", why: "That is tenfold the 220 µg need." }
        ] }
    ],
    debrief: `<ul><li>Population: median urinary iodine 100–199 µg/L (150–249 pregnancy); individuals: <b>TSH</b>.</li>
      <li><b>Ask about rock salt</b>; promote packaged iodised salt — pockets remain.</li>
      <li>Child with goitre: TSH, iodised salt, iodide; older nodular goitre: caution (iodine-induced hyperthyroidism).</li>
      <li>Pregnancy needs <b>220 µg/day</b> (breastfeeding 290).</li></ul>`
  });

  /* ===================== 4. Obesity adult ===================== */
  add({
    id: "hod-ncd-obesity-asian-bmi-waist-screen-5-10pct", chapter: "obesity-adult", chapterTitle: "Obesity & Overweight",
    title: "BMI 29 called 'normal enough'", teaser: "Your NCD clinic uses a BMI of 30 for obesity, so a man with BMI 29, waist 102 cm and fasting glucose never checked was told he was fine — he presented a year later with diabetes. Waist is never measured, sleep apnoea and fatty liver are not screened, and patients who regain weight are told they failed.", specialty: "NCD / Public health / Leadership", hue: 50, level: 3, diff: 5, band: 7,
    badge: "Asian Cut-Offs and Waist", diagnosis: "Obesity recognition and management failures",
    patient: "An NCD clinic", setting: "District hospital",
    vitals: { "BMI cut-off used": "30", "Waist measured": "never", "Glucose screen BMI >24.9": "rarely", "Regain called failure": "common" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Under-recognition lets diabetes and heart disease develop." },
    objectives: [
      { t: "Measure", stages: [3] },
      { t: "Screen", stages: [4, 5] },
      { t: "Plan", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "cut", t: "Western BMI cut-offs or no waist." },
      { id: "plan", t: "No screening, unrealistic goals or blame." }
    ],
    intro: "<p><b>An NCD clinic</b> using BMI 30 and never measuring waist.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The missed diabetes", a: "<b>BMI 29, waist 102 cm; told fine; no fasting glucose; diabetes a year later.</b>", k: "key", min: 1, why: "Asian cut-offs: 27.5+ obese; screen glucose for BMI over 24.9.", sec: "glance" },
        { t: "Regain", a: "<b>Patients who regain weight told they failed; many stop attending.</b>", k: "key", min: 1, why: "Regain is normal; restart and review barriers.", sec: "scenarios" }
      ] },
      { type: "exam", q: "Clinic check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Measurements", a: "<b>Weight and height only; no tape measure.</b>", k: "key", min: 1, why: "Waist adds risk information.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Trends", tier: 1, tat: 60, a: "<b>Overweight and obesity rising fast in towns.</b>", k: "key", why: "A growing NCD driver.", sec: "glance" }
      ] },
      { type: "choose", tag: "Measure", q: "Thresholds for Bhutanese adults?", sec: "glance",
        teach: "BMI (Asian): 23+ overweight, 27.5+ obese; waist men 90+, women 80+ cm. Using BMI 30 for Asians: under-recognition.",
        options: [
          { t: "Asian BMI cut-offs (23 overweight, 27.5 obese) plus waist (men 90 cm, women 80 cm)", ok: true, why: "Asians develop metabolic disease at lower BMI.", ref: "WHO Asia-Pacific; obesity-adult chapter" },
          { t: "BMI 30 for obesity", ok: false, harm: 15, pit: "cut", why: "Under-recognition in Asians." },
          { t: "Weight alone", ok: false, harm: 10, pit: "cut", why: "Ignores height and fat distribution." },
          { t: "Waist cut-off 120 cm", ok: false, harm: 10, pit: "cut", why: "Far above the risk threshold." }
        ] },
      { type: "choose", tag: "Screen", multi: true, q: "Screen — select all.", sec: "glance",
        teach: "Screen BP, glucose, lipids, ALT, sleep apnoea, joints, mood. NCD guideline 2024: fasting glucose for BMI over 24.9 at any age.",
        options: [
          { t: "Fasting glucose for BMI over 24.9 at any age", ok: true, why: "Glucose screening finds diabetes early.", ref: "Bhutan NCD screening guideline 2024" },
          { t: "BP, lipids and ALT (fatty liver)", ok: true, why: "These are common comorbidities.", ref: "obesity-adult chapter" },
          { t: "Sleep apnoea, joints and mood", ok: true, why: "Often missed and treatable.", ref: "obesity-adult chapter" },
          { t: "Screen only if BMI over 35", ok: false, harm: 15, pit: "plan", why: "Screening only above BMI 35 misses most comorbidity." }
        ] },
      { type: "choose", tag: "Goal", q: "Weight-loss goal?", sec: "glance",
        teach: "Goal: 5–10% weight loss. Diet + 150–300 min/week activity; medicines/surgery for selected. GLP-1 agonists and orlistat not on NEML.",
        options: [
          { t: "5–10% weight loss with diet and 150–300 minutes of activity a week", ok: true, why: "Modest loss brings real health benefit.", ref: "obesity-adult chapter" },
          { t: "Reach BMI 22 within 3 months", ok: false, harm: 10, pit: "plan", why: "Unrealistic; sets up failure." },
          { t: "15 minutes of activity a week", ok: false, harm: 10, pit: "plan", why: "That is tenfold too little activity." },
          { t: "GLP-1 agonist for everyone", ok: false, harm: 10, why: "Not on NEML; selected patients only." }
        ] },
      { type: "choose", tag: "Regain", q: "A patient regains weight.", sec: "scenarios",
        teach: "Weight regain is normal; restart, review barriers.",
        options: [
          { t: "Normalise regain, review barriers and restart the plan", ok: true, why: "Normalising regain keeps patients engaged.", ref: "obesity-adult chapter" },
          { t: "Tell him he failed", ok: false, harm: 15, pit: "plan", why: "Blame drives disengagement." },
          { t: "Discharge from clinic", ok: false, harm: 15, pit: "plan", why: "Discharging him abandons care." },
          { t: "Crash diet", ok: false, harm: 10, pit: "plan", why: "Crash diets are unsustainable." }
        ] },
      { type: "choose", tag: "Medicines", q: "A patient with BMI 36 and diabetes asks about weight-loss drugs.", sec: "glance",
        teach: "Medicines or surgery for selected patients; GLP-1 agonists and orlistat are not on the NEML 2025. Diet and 150–300 minutes a week of activity remain the base; NCD screening guideline 2024 pairs BMI and waist with health education.",
        options: [
          { t: "Explain that GLP-1 agonists and orlistat are not on the NEML, keep diet and activity as the base, and refer selected patients to a specialist", ok: true, why: "Sets honest expectations and keeps the effective core plan.", ref: "obesity-adult chapter" },
          { t: "Prescribe an unlisted GLP-1 agonist from the district store", ok: false, harm: 10, pit: "plan", why: "It is not on the NEML and needs specialist selection." },
          { t: "Tell him drugs are the only option at his BMI", ok: false, harm: 10, pit: "plan", why: "Diet and activity remain the foundation." },
          { t: "Advise a crash diet before surgery referral", ok: false, harm: 10, pit: "plan", why: "Crash diets are unsustainable and unsafe." }
        ] }
    ],
    debrief: `<ul><li><b>Asian BMI</b>: 23 overweight, 27.5 obese; <b>waist</b> men 90, women 80 cm.</li>
      <li>Fasting glucose for BMI >24.9; BP, lipids, ALT, sleep apnoea, joints, mood.</li>
      <li>Goal 5–10% loss; 150–300 min/week activity.</li>
      <li>Regain is normal — restart, don't blame.</li></ul>`
  });

  /* ===================== 5. Status epilepticus ===================== */
  add({
    id: "hod-status-epilepticus-5min-two-benzos-lev-eclampsia", chapter: "epilepsy-adult", chapterTitle: "Seizures, Epilepsy & Status Epilepticus — Adults",
    title: "Waiting 30 minutes", teaser: "Your ED status epilepticus audit: treatment started at a median of 30 minutes; a man got four diazepam doses and stopped breathing; phenytoin was run in dextrose and fast, causing hypotension; a woman fitting at 34 weeks got only diazepam; alcohol withdrawal seizures were given phenytoin; and a young woman was started on valproate without counselling.", specialty: "Neurology / Emergency / Leadership", hue: 270, level: 3, diff: 5, band: 7,
    badge: "Treat at Five Minutes", diagnosis: "Status epilepticus and epilepsy care failures",
    patient: "An ED's seizure care", setting: "Regional referral hospital",
    vitals: { "Time to treatment": "30 min", "Four benzodiazepines": "1 arrest", "Phenytoin in dextrose": "yes", "Eclampsia given diazepam only": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "The longer status runs, the harder it is to stop." },
    objectives: [
      { t: "Status in order", stages: [3, 4] },
      { t: "Special causes", stages: [5, 6] },
      { t: "Long-term choices", stages: [7] }
    ],
    pitfalls: [
      { id: "status", t: "Late treatment, too many benzodiazepines or unsafe phenytoin." },
      { id: "cause", t: "Missing eclampsia, glucose or alcohol, or valproate without counselling." }
    ],
    intro: "<p><b>Status epilepticus</b> treated at 30 minutes with four benzodiazepines.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The respiratory arrest", a: "<b>Treatment at 25 minutes; four diazepam doses; apnoea.</b>", k: "key", min: 1, why: "Treat at 5 minutes; two doses, then change class.", sec: "pearls" },
        { t: "The 34-week woman", a: "<b>Fitting; diazepam only; no magnesium.</b>", k: "key", min: 1, why: "Eclampsia needs magnesium sulfate.", sec: "glance" }
      ] },
      { type: "exam", q: "Resus check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Phenytoin preparation", a: "<b>Phenytoin in 5% dextrose, run over 5 minutes; hypotension.</b>", k: "key", min: 1, why: "Saline, ≤50 mg/min, ECG.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Causes", tier: 1, tat: 60, a: "<b>Neurocysticercosis, alcohol withdrawal, head injury, stroke, tuberculoma, eclampsia, low glucose or sodium.</b>", k: "key", why: "Bhutan's causes shape the work-up.", sec: "glance" }
      ] },
      { type: "choose", tag: "Status", q: "60 kg man seizing for 5 minutes.", sec: "glance",
        teach: "Status = seizure ≥5 min or repeated without recovery. Glucose → diazepam 10 mg IV or midazolam 10 mg IM/buccal (once more at most) → levetiracetam 60 mg/kg (60 kg = 3,600 mg) or phenytoin 20 mg/kg (1,200 mg) → ICU.",
        options: [
          { t: "Glucose, diazepam 10 mg IV (one repeat at most), then levetiracetam 3,600 mg (60 mg/kg) or phenytoin 1,200 mg (20 mg/kg), then ICU", ok: true, why: "Early treatment in order stops status.", ref: "STG §7.7; NICE" },
          { t: "Wait 30 minutes to see if it stops", ok: false, harm: 20, pit: "status", why: "Seizure becomes drug-resistant." },
          { t: "Third and fourth diazepam doses", ok: false, harm: 25, pit: "status", why: "More doses risk respiratory arrest." },
          { t: "Diazepam 100 mg", ok: false, harm: 25, pit: "status", why: "That is tenfold the 10 mg dose." }
        ] },
      { type: "choose", tag: "Phenytoin", q: "Giving phenytoin safely?", sec: "pearls",
        teach: "Phenytoin in dextrose or given fast: precipitation, arrhythmia, hypotension — saline, ≤50 mg/min, ECG monitoring.",
        options: [
          { t: "In saline, no faster than 50 mg/min, with ECG monitoring", ok: true, why: "Prevents precipitation, arrhythmia and hypotension.", ref: "epilepsy-adult chapter" },
          { t: "In dextrose over 5 minutes", ok: false, harm: 20, pit: "status", why: "Precipitation and hypotension." },
          { t: "IV push without monitoring", ok: false, harm: 20, pit: "status", why: "Unmonitored IV push causes arrhythmia." },
          { t: "Prefer phenytoin for liver disease and warfarin users", ok: false, harm: 10, why: "Levetiracetam is preferred there." }
        ] },
      { type: "choose", tag: "Causes", multi: true, q: "Special causes — select all.", sec: "glance",
        teach: "Check glucose in every seizure. Eclampsia after 20 weeks: magnesium sulfate, not benzodiazepines alone. Alcohol withdrawal seizures: benzodiazepines, thiamine — phenytoin ineffective. Ask about pork and tapeworm in new adult-onset seizure.",
        options: [
          { t: "Glucose in every seizure", ok: true, why: "Hypoglycaemia is treatable.", ref: "epilepsy-adult chapter" },
          { t: "Fitting after 20 weeks: magnesium sulfate for eclampsia", ok: true, why: "Benzodiazepines alone don't treat eclampsia.", ref: "epilepsy-adult chapter" },
          { t: "Alcohol withdrawal seizures: benzodiazepines and thiamine, not phenytoin", ok: true, why: "Phenytoin is ineffective there.", ref: "epilepsy-adult chapter" },
          { t: "Phenytoin for alcohol withdrawal seizures", ok: false, harm: 15, pit: "cause", why: "Phenytoin is ineffective for withdrawal seizures." }
        ] },
      { type: "choose", tag: "Diagnosis", q: "A first single seizure in a 35-year-old.", sec: "glance",
        teach: "Epilepsy: two unprovoked seizures >24 h apart, or one with high recurrence risk (ILAE). STG: don't treat a single seizure but investigate (especially over 30). Calling syncope or PNES epilepsy: years of drugs, stigma — witness history, ECG, video. Ask about pork/tapeworm (NCC).",
        options: [
          { t: "Investigate (glucose, sodium, ECG, imaging, ask about pork and tapeworm) but usually don't start treatment after one seizure", ok: true, why: "Avoids wrong labels and finds causes like NCC.", ref: "ILAE; STG §7.7" },
          { t: "Label epilepsy and start lifelong drugs", ok: false, harm: 15, pit: "cause", why: "Years of drugs and stigma if wrong." },
          { t: "No investigation", ok: false, harm: 15, pit: "cause", why: "Skipping investigation misses causes." },
          { t: "Assume syncope without ECG", ok: false, harm: 10, pit: "cause", why: "ECG and witness history are needed." }
        ] },
      { type: "choose", tag: "Drug choice", q: "Generalised epilepsy in a 22-year-old woman.", sec: "glance",
        teach: "Generalised: valproate (men), levetiracetam or lamotrigine (women who could become pregnant). Valproate for a young woman without counselling: birth defects. TB: prefer levetiracetam (rifampicin interactions). One drug at a time; ≥6 weeks before changing; 3 seizure-free years before slow taper; never stop abruptly.",
        options: [
          { t: "Levetiracetam or lamotrigine, one drug at a time, with counselling and a slow taper only after 3 seizure-free years", ok: true, why: "Avoids valproate's birth defects.", ref: "NICE; STG §7.7" },
          { t: "Valproate without counselling", ok: false, harm: 20, pit: "cause", why: "Birth defects and developmental harm." },
          { t: "Two drugs from the start", ok: false, harm: 10, why: "Start one drug at a time." },
          { t: "Stop abruptly when seizure-free for a year", ok: false, harm: 15, pit: "status", why: "Withdrawal seizures and status." }
        ] }
    ],
    debrief: `<ul><li><b>Treat at 5 minutes</b>: glucose → diazepam 10 mg IV (one repeat) → levetiracetam 60 mg/kg or phenytoin 20 mg/kg → ICU.</li>
      <li>Phenytoin in <b>saline, ≤50 mg/min, ECG</b>.</li>
      <li>Eclampsia → magnesium; alcohol withdrawal → benzodiazepines + thiamine; ask about pork (NCC).</li>
      <li>Women: levetiracetam/lamotrigine not valproate; one drug; taper after 3 seizure-free years.</li></ul>`
  });
})();
