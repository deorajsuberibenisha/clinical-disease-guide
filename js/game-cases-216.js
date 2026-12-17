/* Clinical Quest cases, set 216 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   childhood obesity, possible autism, spastic diplegic cerebral palsy, goitre with a nodule, sudden sensorineural hearing loss.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Childhood obesity ===================== */
  add({
    id: "obesity-boy-milk-tea-noodles", chapter: "obesity-child", chapterTitle: "Overweight and obesity in children and adolescents",
    title: "Sweet tea and instant noodles", teaser: "An 11-year-old Thimphu boy, tall for his age, has BMI-for-age above +2 SD, dark velvety neck skin and snores. He's teased at school. Talk about health, not weight — and treat the whole family.", specialty: "Paediatrics", hue: 40, level: 3, diff: 2, band: 3,
    badge: "Health, Not Shame", diagnosis: "Childhood obesity with insulin resistance",
    patient: "Boy, 11", setting: "District hospital paediatric OPD, Thimphu",
    vitals: { BP: "118/74", HR: "88", T: "36.6 °C", RR: "18" }, start: 60, target: 145,
    objectives: [
      { t: "Classify by WHO charts", stages: [3] },
      { t: "Family-based plan", stages: [4] },
      { t: "Red flags and targets", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "shame", t: "Shaming language." },
      { id: "miss-secondary", t: "Missing a secondary cause with slow height growth." }
    ],
    intro: "<p>An 11-year-old boy is brought because he is <b>teased about his weight</b>. He drinks <b>sugared milk tea</b> and eats <b>instant noodles</b> after school.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Diet, screens, sleep", a: "<b>Sweet milk tea 4 cups/day; packaged snacks; 4 h of phone daily; snores.</b>", k: "key", why: "Drinks, snacks, screens and sleep are the targets.", sec: "presentation" },
        { t: "Mood, bullying", a: "Teased at school; sad.", k: "ok", why: "Ask about bullying and mood.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Plot weight, height, BMI", a: "<b>Height on 75th centile and rising; BMI-for-age > +2 SD.</b>", k: "key", why: "5–19 y: BMI-for-age > +2 SD = obesity; tall for age suggests simple obesity.", sec: "glance" },
        { t: "Skin, BP, hips", a: "Acanthosis nigricans on the neck; BP normal for age; hips normal.", k: "ok", why: "Acanthosis = insulin resistance.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests (≥ 10 y).", items: [
        { t: "Fasting glucose/HbA1c, lipids, ALT", tier: 2, tat: 1440, a: "<b>HbA1c 5.9%; ALT mildly raised.</b>", k: "key", why: "Labs from 10 years to screen comorbidities.", sec: "glance" }
      ] },
      { type: "choose", tag: "Classify", q: "Classification?", sec: "glance",
        teach: "WHO: 5–19 y BMI-for-age > +1 SD overweight, > +2 SD obesity; under 5 weight-for-height > +2 SD overweight, > +3 SD obesity. Endocrine causes only if height growth slows.",
        options: [
          { t: "Simple obesity (BMI-for-age > +2 SD) with insulin resistance", ok: true, why: "Tall, normal development, acanthosis.", ref: "Child obesity chapter [1][2] (WHO)" },
          { t: "Overweight only", ok: false, harm: 10, why: "BMI-for-age above +2 SD is obesity, not overweight." },
          { t: "Hypothyroidism", ok: false, harm: 15, pit: "miss-secondary", why: "He is tall and growing; endocrine causes slow height." },
          { t: "Cushing syndrome", ok: false, harm: 15, why: "Cushing gives short stature and hypertension." }
        ] },
      { type: "choose", tag: "Plan", q: "Plan?", sec: "manage", heal: 15,
        teach: "Family-based lifestyle: water instead of sweet drinks and sugared milk tea; regular meals, smaller rice portions, fewer packaged snacks; ≥ 60 min activity; screens < 2 h; sleep. Respectful, health-focused language with parent and child together.",
        options: [
          { t: "Whole-family plan: water not sweet tea, smaller rice portions, 60 min activity, screens < 2 h; health-focused talk", ok: true, why: "Family-based lifestyle change is the core of care.", ref: "Child obesity chapter (AAP 2023 via Merck)" },
          { t: "Tell him he is fat and lazy", ok: false, harm: 30, pit: "shame", why: "Respectful, health-focused language, no shaming." },
          { t: "Starve him to 800 kcal/day", ok: false, harm: 30, why: "Growing children need slower gain, not starvation." },
          { t: "Start semaglutide yourself", ok: false, harm: 25, why: "GLP-1 drugs are specialist decisions." }
        ] },
      { type: "choose", tag: "Target", q: "What's the goal for this growing 11-year-old?", sec: "manage",
        teach: "Growing children: weight maintenance or slower gain while height increases. Severe obesity or failure of lifestyle ≥ 12 y: paediatric referral.",
        options: [
          { t: "Slower weight gain while height increases; review regularly", ok: true, why: "He grows into his weight.", ref: "Child obesity chapter" },
          { t: "Lose 15 kg in 2 months", ok: false, harm: 25, why: "Rapid loss isn't the target in growing children." },
          { t: "No follow-up needed", ok: false, harm: 20, why: "Weigh and measure at every visit." },
          { t: "Bariatric surgery now", ok: false, harm: 30, why: "Specialist decision for severe obesity only." }
        ] },
      { type: "choose", tag: "Red flag", scene: "<p>A <b>9-year-old girl</b> with obesity is <b>short and her height growth has slowed</b>; BP high; purple striae.</p>", q: "Think?", sec: "presentation",
        teach: "Red flags for secondary cause: short stature or slowing height, developmental delay, hypertension + short stature (Cushing), early severe obesity with hyperphagia.",
        options: [
          { t: "Secondary cause (Cushing/steroid use) — ask about steroids, refer", ok: true, why: "Short, hypertensive, striae = Cushing pattern.", ref: "Child obesity chapter (Merck)" },
          { t: "Simple obesity — lifestyle only", ok: false, harm: 25, pit: "miss-secondary", why: "Slowing height is a red flag." },
          { t: "Reassure", ok: false, harm: 25, pit: "miss-secondary", why: "Hypertension + short stature needs work-up." },
          { t: "Growth hormone", ok: false, harm: 20, why: "Find the underlying cause first." }
        ] }
    ],
    debrief: `<ul><li><b>WHO:</b> 5–19 y BMI-for-age &gt; +2 SD = obesity.</li>
      <li><b>Tall and growing</b> = simple obesity; slow height = look for a cause.</li>
      <li><b>Family plan:</b> water not sweet tea, portions, activity, screens, sleep.</li>
      <li><b>No shaming;</b> slower gain as height grows.</li></ul>`
  });

  /* ===================== 2. Possible autism ===================== */
  add({
    id: "autism-mongar-no-words-hearing", chapter: "adhd-autism-child", chapterTitle: "ADHD & Autism — Children",
    title: "No words at two and a half", teaser: "A 2½-year-old boy from Mongar says no words, doesn't respond to his name, lines up his toys and flaps his hands. His hearing has never been checked. Start support before any diagnosis.", specialty: "Paediatrics", hue: 190, level: 3, diff: 2, band: 3,
    badge: "Check Hearing First", diagnosis: "Possible autism spectrum disorder",
    patient: "Boy, 2½", setting: "District hospital paediatric OPD, Mongar",
    vitals: { HR: "110", RR: "26", T: "36.7 °C", SpO2: "99%" }, start: 60, target: 145,
    objectives: [
      { t: "Recognise autism features", stages: [3] },
      { t: "First steps and referral", stages: [4] },
      { t: "Medicines and regression", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "no-hearing", t: "Not testing hearing." },
      { id: "wait", t: "'Wait and see'." }
    ],
    intro: "<p>A 2½-year-old boy <b>says no words</b> and <b>doesn't respond to his name</b>. His parents think he may be deaf.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Play, social", a: "<b>Lines up toys; flaps hands; doesn't point or share interest; little pretend play.</b>", k: "key", why: "Social communication differences + repetitive behaviours = autism features.", sec: "overview" },
        { t: "Lost skills?", a: "Never had words; no loss of skills.", k: "ok", why: "Loss of skills is a red flag needing urgent referral.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Eye contact, growth, skin", a: "<b>Little eye contact; growth and skin normal.</b>", k: "key", why: "Examine growth, neurology and skin.", sec: "invest" }
      ] },
      { type: "tests", q: "Test.", items: [
        { t: "Hearing test", tier: 2, tat: 1440, a: "<b>Not done yet — needed.</b>", k: "key", why: "Hearing loss causes speech delay; test hearing first.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Recognise", q: "Most likely?", sec: "overview",
        teach: "Autism: delayed/absent speech, reduced eye contact, not responding to name, not pointing, little pretend play; repetitive movements, insistence on sameness. Often noticed 18–36 months.",
        options: [
          { t: "Possible autism — needs hearing test and developmental assessment", ok: true, why: "Social communication plus repetitive behaviours.", ref: "ADHD/autism chapter [2] (NICE CG128)" },
          { t: "Definitely deaf", ok: false, harm: 15, pit: "no-hearing", why: "Lining up toys and hand-flapping suggest autism; test hearing." },
          { t: "Normal — boys talk late", ok: false, harm: 25, pit: "wait", why: "No words at 2½ needs assessment." },
          { t: "ADHD", ok: false, harm: 15, why: "Social communication and repetitive features fit autism." }
        ] },
      { type: "choose", tag: "Steps", q: "Plan?", sec: "manage", heal: 15,
        teach: "Hearing and vision test, developmental assessment; refer to child development/autism team at JDWNRH; early communication support and parent coaching start before diagnosis.",
        options: [
          { t: "Hearing test, developmental assessment, refer to JDWNRH team; start communication support and parent coaching now", ok: true, why: "Support starts before diagnosis.", ref: "ADHD/autism chapter [1][2]; Bhutan note" },
          { t: "Review in a year", ok: false, harm: 25, pit: "wait", why: "Early support matters; don't wait a year." },
          { t: "Refer without a hearing test", ok: false, harm: 15, pit: "no-hearing", why: "Check hearing first before referral." },
          { t: "Tell parents it's their fault", ok: false, harm: 30, why: "Autism is neurodevelopmental with strong genetic contribution." }
        ] },
      { type: "choose", tag: "Medicine", q: "Parents ask for a medicine to make him talk.", sec: "manage",
        teach: "No medicine treats core autism; manage sleep, anxiety, epilepsy, constipation. Risperidone only via specialist for severe irritability, with weight and metabolic monitoring.",
        options: [
          { t: "No medicine treats core autism; therapy and support; treat sleep or constipation if present", ok: true, why: "Communication support is the treatment.", ref: "ADHD/autism chapter" },
          { t: "Start risperidone", ok: false, harm: 25, why: "Risperidone only via specialist for severe aggression." },
          { t: "Vitamin injections", ok: false, harm: 15, why: "No medicine treats core autism." },
          { t: "Methylphenidate", ok: false, harm: 25, why: "Not for core autism; specialist only." }
        ] },
      { type: "choose", tag: "Regression", scene: "<p>A <b>2-year-old girl</b> who had 10 words has <b>lost them all</b> and stopped using her hands purposefully.</p>", q: "Plan?", sec: "glance",
        teach: "Loss of skills (language, social, motor) — urgent referral (metabolic, Rett, epilepsy, autism).",
        options: [
          { t: "Urgent referral — regression is a red flag", ok: true, why: "Loss of skills is always urgent.", ref: "ADHD/autism chapter [2]; developmental delay chapter" },
          { t: "Wait and see", ok: false, harm: 30, pit: "wait", why: "Regression needs urgent referral." },
          { t: "Speech therapy only", ok: false, harm: 20, why: "Regression needs urgent work-up." },
          { t: "Reassure", ok: false, harm: 30, pit: "wait", why: "Loss of skills is never normal." }
        ] }
    ],
    debrief: `<ul><li><b>Social communication + repetitive behaviours</b> → possible autism.</li>
      <li><b>Test hearing first;</b> refer for assessment.</li>
      <li><b>Support starts before diagnosis;</b> no medicine for core autism.</li>
      <li><b>Regression</b> → urgent referral.</li></ul>`
  });

  /* ===================== 3. Cerebral palsy ===================== */
  add({
    id: "cp-preterm-stiff-legs-toes", chapter: "devdelay-child", chapterTitle: "Developmental Delay & Cerebral Palsy",
    title: "Not walking at 18 months", teaser: "An 18-month-old born at 30 weeks after neonatal sepsis isn't walking, has stiff legs with brisk reflexes and walks on tiptoe with support. Diagnose early, start therapy and check hearing and vision.", specialty: "Paediatrics", hue: 150, level: 3, diff: 2, band: 3,
    badge: "Corrected Age Counts", diagnosis: "Spastic diplegic cerebral palsy",
    patient: "Boy, 18 months (corrected 15 months)", setting: "District hospital paediatric OPD, Gelephu",
    vitals: { HR: "112", RR: "28", T: "36.8 °C", Wt: "9 kg" }, start: 60, target: 145,
    objectives: [
      { t: "Recognise CP", stages: [3] },
      { t: "Therapy and spasticity dose", stages: [4] },
      { t: "Screening and regression", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "baclofen-dose", t: "Baclofen dose error." },
      { id: "miss-regression", t: "Treating regression as CP." }
    ],
    intro: "<p>An 18-month-old <b>born at 30 weeks</b> after <b>neonatal sepsis</b> is <b>not walking</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Birth, neonatal course", a: "<b>30 weeks; neonatal sepsis; 6 weeks in NICU.</b>", k: "key", why: "Prematurity and neonatal infection cause CP.", sec: "patho" },
        { t: "Skills lost?", a: "No lost skills; slow motor progress.", k: "ok", why: "CP is non-progressive; regression is urgent.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Tone, reflexes", a: "<b>Stiff legs, brisk reflexes, toe-walking with support; arms nearly normal.</b>", k: "key", why: "Spastic legs > arms = diplegia.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Hearing and vision", tier: 2, tat: 1440, a: "<b>To be done for all.</b>", k: "key", why: "Hearing (OAE/BERA) and vision for all.", sec: "invest" },
        { t: "TSH", tier: 2, tat: 1440, a: "Normal.", k: "ok", why: "Exclude hypothyroidism.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Most likely?", sec: "overview",
        teach: "CP: permanent non-progressive motor disorder from early brain injury (prenatal to 2 years). Use corrected age until 2 years.",
        options: [
          { t: "Spastic diplegic cerebral palsy", ok: true, why: "Preterm, spastic legs, brisk reflexes, toe-walking.", ref: "Developmental delay chapter [1]" },
          { t: "Normal for a preterm baby", ok: false, harm: 20, why: "Spasticity and brisk reflexes are abnormal at any corrected age." },
          { t: "Duchenne dystrophy", ok: false, harm: 15, why: "Duchenne causes hypotonia and weakness, not spasticity." },
          { t: "Neglect", ok: false, harm: 20, why: "Neurological signs point to CP." }
        ] },
      { type: "choose", tag: "Spasticity", q: "He weighs 9 kg. Plan?", sec: "drugs", heal: 15,
        teach: "CP: physiotherapy, OT, orthoses, positioning; baclofen child 2.5–5 mg TDS, titrate (max 40–60 mg/day); hip surveillance, nutrition.",
        options: [
          { t: "Physiotherapy, orthoses, home programme; baclofen 2.5 mg TDS, titrate", ok: true, why: "Therapy plus low starting baclofen.", ref: "Developmental delay chapter" },
          { t: "Baclofen 25 mg TDS", ok: false, harm: 35, pit: "baclofen-dose", why: "Tenfold error: start 2.5–5 mg TDS." },
          { t: "Baclofen alone, no physiotherapy", ok: false, harm: 20, why: "Physiotherapy is the core of CP care." },
          { t: "Wait for him to grow out of it", ok: false, harm: 25, why: "CP is permanent; early intervention helps." }
        ] },
      { type: "choose", tag: "Far away", q: "The family lives 2 days' walk from a physiotherapist.", sec: "scenarios",
        teach: "Teach home programme, community-based rehabilitation, video follow-up; disability certification and support.",
        options: [
          { t: "Teach a parent home programme; link to community-based rehabilitation; video follow-up", ok: true, why: "Parent-delivered therapy works far from services.", ref: "Developmental delay chapter" },
          { t: "No therapy possible", ok: false, harm: 25, why: "Home programmes deliver therapy." },
          { t: "Admit for a year", ok: false, harm: 15, why: "Home programmes are preferred." },
          { t: "Baclofen at higher dose instead", ok: false, harm: 25, pit: "baclofen-dose", why: "Medicine doesn't replace therapy." }
        ] },
      { type: "choose", tag: "Regression", scene: "<p>A <b>3-year-old</b> who walked at 13 months is now <b>losing walking and speech</b> with seizures.</p>", q: "Plan?", sec: "overview",
        teach: "Regression = loss of skills — always urgent (metabolic, Rett, epilepsy, autism). CP is non-progressive. Metabolic screen if regression.",
        options: [
          { t: "Urgent referral; metabolic screen — not CP", ok: true, why: "Regression is never CP; it is always urgent.", ref: "Developmental delay chapter" },
          { t: "Diagnose CP", ok: false, harm: 30, pit: "miss-regression", why: "CP is non-progressive, so this isn't CP." },
          { t: "Physiotherapy only", ok: false, harm: 25, pit: "miss-regression", why: "Regression needs urgent work-up." },
          { t: "Review in 6 months", ok: false, harm: 30, pit: "miss-regression", why: "Loss of skills is urgent." }
        ] }
    ],
    debrief: `<ul><li><b>CP:</b> non-progressive motor disorder; corrected age until 2.</li>
      <li><b>Therapy first;</b> baclofen 2.5–5 mg TDS, titrate.</li>
      <li><b>Hearing and vision</b> for all.</li>
      <li><b>Regression</b> is never CP — urgent.</li></ul>`
  });

  /* ===================== 4. Goitre and nodule ===================== */
  add({
    id: "goitre-nodule-hoarse-farmer", chapter: "goitre", chapterTitle: "Goitre and Thyroid Nodules",
    title: "A lump that moves on swallowing", teaser: "A 55-year-old woman from Zhemgang has a long-standing neck swelling. One part has grown hard over 3 months and her voice is hoarse. TSH first — then decide who needs a needle.", specialty: "General surgery", hue: 120, level: 3, diff: 3, band: 3,
    badge: "TSH First", diagnosis: "Multinodular goitre with a suspicious dominant nodule",
    patient: "Woman, 55", setting: "District hospital surgical OPD, Zhemgang",
    vitals: { HR: "78", BP: "128/80", T: "36.6 °C", RR: "16" }, start: 55, target: 145,
    objectives: [
      { t: "Confirm thyroid origin", stages: [3] },
      { t: "Work up the nodule", stages: [4] },
      { t: "Iodine and benign nodules", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "miss-ca", t: "Ignoring red flags." },
      { id: "thyroxine-old", t: "Thyroxine suppression in older nodular goitre." }
    ],
    intro: "<p>A 55-year-old woman has had a <b>neck swelling for years</b>; one part has <b>grown hard over 3 months</b> and her <b>voice is hoarse</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Change, voice, breathing", a: "<b>Rapid growth of one lump; hoarse 6 weeks; no stridor.</b>", k: "key", why: "Rapid growth and hoarseness are red flags.", sec: "glance" },
        { t: "Thyroid symptoms", a: "None.", k: "ok", why: "Hyper/hypothyroid symptoms point to toxic or Hashimoto.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Neck", a: "<b>Nodular goitre moving on swallowing; stony-hard 3 cm right nodule; firm right neck node.</b>", k: "key", why: "Hard fixed nodule with nodes = cancer signs.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "TSH", tier: 2, tat: 1440, a: "<b>Normal.</b>", k: "key", why: "TSH first: normal/high → ultrasound.", sec: "glance" },
        { t: "Ultrasound", tier: 3, tat: 2880, a: "Hypoechoic, irregular, microcalcifications — TI-RADS 5.", k: "ok", why: "Suspicious features guide FNA.", sec: "invest" }
      ] },
      { type: "choose", tag: "Assess", q: "Assessment?", sec: "glance",
        teach: "Red flags: hard fixed nodule, hoarseness, nodes, rapid growth, childhood neck radiation, stridor. Cancer signs: stony hard, fixed, cervical nodes, vocal cord palsy.",
        options: [
          { t: "Multinodular goitre with a suspicious nodule — possible cancer", ok: true, why: "Hard, growing nodule, hoarseness, node.", ref: "Goitre chapter [2]" },
          { t: "Simple goitre — reassure", ok: false, harm: 30, pit: "miss-ca", why: "Multiple red flags point to possible cancer." },
          { t: "Thyroglossal cyst", ok: false, harm: 15, why: "That's midline and moves with tongue protrusion." },
          { t: "Subacute thyroiditis", ok: false, harm: 15, why: "No pain, fever or tenderness." }
        ] },
      { type: "choose", tag: "Work-up", q: "Next?", sec: "invest", heal: 15,
        teach: "TSH normal → ultrasound; FNA for TI-RADS 5 nodule > 1 cm or TI-RADS 4 > 1.5 cm; not < 1 cm or pure cysts. Malignant/suspicious → surgery.",
        options: [
          { t: "FNA of the TI-RADS 5 3-cm nodule; refer for surgery; laryngoscopy for voice", ok: true, why: "TI-RADS 5 > 1 cm needs FNA.", ref: "Goitre chapter [2]" },
          { t: "Radioiodine scan", ok: false, harm: 15, why: "A radioiodine scan is only if TSH is low." },
          { t: "Repeat ultrasound in a year", ok: false, harm: 30, pit: "miss-ca", why: "Red flags need FNA now, not in a year." },
          { t: "Levothyroxine suppression", ok: false, harm: 25, pit: "thyroxine-old", why: "Avoid in older nodular goitre; FNA first." }
        ] },
      { type: "choose", tag: "Iodine", scene: "<p>A <b>14-year-old girl</b> from a remote village has a <b>soft smooth goitre</b>; normal TSH; family uses unpackaged salt.</p>", q: "Plan?", sec: "manage",
        teach: "Iodine deficiency: iodised salt; iodised oil in severe areas; stop goitrogens. Simple goitre: puberty, pregnancy. Keep promoting iodised salt.",
        options: [
          { t: "Iodised salt for the family; review", ok: true, why: "Iodine deficiency is the commonest goitre cause.", ref: "Goitre chapter [1][3]; Bhutan note" },
          { t: "Thyroidectomy", ok: false, harm: 30, why: "Soft simple goitre needs iodine." },
          { t: "Carbimazole", ok: false, harm: 25, why: "She is euthyroid; no antithyroid drug needed." },
          { t: "FNA", ok: false, harm: 15, why: "There is no nodule to sample with a needle." }
        ] },
      { type: "choose", tag: "Benign", scene: "<p>A <b>60-year-old</b> has a <b>1.2 cm smooth nodule</b>, TI-RADS 3, normal TSH, no symptoms.</p>", q: "Plan?", sec: "manage",
        teach: "Benign nodule, no symptoms: periodic examination, repeat ultrasound if growth. FNA thresholds not met.",
        options: [
          { t: "Periodic examination; repeat ultrasound if it grows", ok: true, why: "Below FNA thresholds and asymptomatic.", ref: "Goitre chapter [2]" },
          { t: "Thyroidectomy", ok: false, harm: 25, why: "Benign small nodule needs no surgery." },
          { t: "Levothyroxine suppression", ok: false, harm: 20, pit: "thyroxine-old", why: "Avoid in older nodular goitre." },
          { t: "Radioiodine", ok: false, harm: 20, why: "Radioiodine is for toxic nodules." }
        ] }
    ],
    debrief: `<ul><li><b>TSH first:</b> low → scan; normal/high → ultrasound.</li>
      <li><b>FNA:</b> TI-RADS 5 &gt; 1 cm or TI-RADS 4 &gt; 1.5 cm.</li>
      <li><b>Red flags:</b> hard, fixed, hoarse, nodes, rapid growth.</li>
      <li><b>Iodised salt</b> for endemic goitre; no suppression in older nodular goitre.</li></ul>`
  });

  /* ===================== 5. Sudden SNHL ===================== */
  add({
    id: "sudden-deafness-woke-right-ear", chapter: "hearing-loss", chapterTitle: "Hearing Loss (incl. sudden sensorineural loss)",
    title: "Woke up muffled", teaser: "A 48-year-old man from Paro, 70 kg, woke 2 days ago with muffled hearing and ringing in his right ear. Canal and drum are normal; Weber lateralises left. This is an emergency — the clock matters.", specialty: "ENT", hue: 230, level: 3, diff: 3, band: 3,
    badge: "Weber Goes to the Good Ear", diagnosis: "Sudden sensorineural hearing loss",
    patient: "Man, 48, 70 kg", setting: "District hospital ENT OPD, Paro",
    vitals: { BP: "128/80", HR: "76", T: "36.6 °C", RR: "14" }, start: 55, target: 145,
    objectives: [
      { t: "Localise with tuning forks", stages: [3] },
      { t: "Urgent referral and steroid", stages: [4] },
      { t: "Stroke signs and wax", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "delay", t: "Delaying referral." },
      { id: "pred-dose", t: "Prednisolone dose error." }
    ],
    intro: "<p>A 48-year-old man <b>woke 2 days ago</b> with <b>muffled hearing and ringing in his right ear</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Onset, other symptoms", a: "<b>Sudden on waking; fullness; no pain or discharge.</b>", k: "key", why: "Sudden loss ≤ 3 days is an emergency.", sec: "glance" },
        { t: "Face, balance", a: "No facial droop, numbness or ataxia.", k: "ok", why: "Facial signs or ataxia → stroke pathway.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Otoscopy", a: "<b>Canal and drum normal.</b>", k: "key", why: "Look for wax, infection, perforation first.", sec: "glance" },
        { t: "Tuning fork 512 Hz", a: "Weber lateralises left; Rinne positive on the right.", k: "ok", why: "Weber to the better ear = sensorineural.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Audiometry", tier: 3, tat: 1440, a: "<b>Needed urgently via ENT.</b>", k: "key", why: "Pure-tone audiometry confirms SNHL.", sec: "invest" }
      ] },
      { type: "choose", tag: "Localise", q: "Type of loss?", sec: "presentation",
        teach: "Sensorineural: Weber lateralises to the better ear, Rinne positive. Conductive: Weber to the affected ear, Rinne negative.",
        options: [
          { t: "Right sudden sensorineural hearing loss", ok: true, why: "Normal drum, Weber to the left (better) ear.", ref: "Hearing loss chapter" },
          { t: "Right conductive loss", ok: false, harm: 15, why: "Conductive loss sends Weber to the affected ear." },
          { t: "Wax", ok: false, harm: 15, why: "The canal is clear, so not wax." },
          { t: "Otitis media", ok: false, harm: 15, why: "The drum is normal, so not otitis media." }
        ] },
      { type: "choose", tag: "Act", q: "Plan? (70 kg)", sec: "manage", heal: 15,
        teach: "Sudden ≤ 3 days, within 30 days, no external/middle-ear cause → ENT or ED within 24 h. Oral prednisolone commonly 1 mg/kg/day (max ~60 mg) for 7–14 days if early: 70 kg × 1 = 70 → capped at 60 mg.",
        options: [
          { t: "ENT within 24 h; prednisolone 60 mg daily (1 mg/kg capped at 60) for 7–14 days if no contraindication", ok: true, why: "70 kg × 1 mg/kg = 70 mg, capped at 60 mg.", ref: "Hearing loss chapter [1]" },
          { t: "Review in 2 weeks", ok: false, harm: 30, pit: "delay", why: "Early treatment improves recovery; refer within 24 h." },
          { t: "Prednisolone 600 mg daily", ok: false, harm: 35, pit: "pred-dose", why: "Tenfold error: max ~60 mg." },
          { t: "Ear syringing", ok: false, harm: 20, why: "No wax; no manual syringing." }
        ] },
      { type: "choose", tag: "Stroke", scene: "<p>Another man has <b>sudden left deafness with vertigo, ataxia and facial numbness</b>.</p>", q: "Plan?", sec: "ddx",
        teach: "Facial droop or numbness → immediately/stroke pathway (AICA territory).",
        options: [
          { t: "Stroke pathway immediately", ok: true, why: "Deafness with ataxia and facial numbness = AICA stroke.", ref: "Hearing loss chapter [1]" },
          { t: "Prednisolone and ENT in 24 h", ok: false, harm: 30, pit: "delay", why: "Neurological signs mean stroke." },
          { t: "Betahistine for vertigo", ok: false, harm: 25, why: "Exclude stroke first; don't just treat vertigo." },
          { t: "Reassure", ok: false, harm: 35, pit: "delay", why: "This is a stroke emergency." }
        ] },
      { type: "choose", tag: "Wax", scene: "<p>A <b>70-year-old</b> has gradual hearing loss; <b>both canals blocked with wax</b>.</p>", q: "Plan?", sec: "manage",
        teach: "Wax: softeners, then electronic irrigation or manual removal by trained staff; no manual syringing; no cotton buds.",
        options: [
          { t: "Wax softeners, then irrigation or removal by trained staff", ok: true, why: "This is the safe way to remove wax.", ref: "Hearing loss chapter [1]" },
          { t: "Cotton buds daily", ok: false, harm: 20, why: "No cotton buds; they push wax deeper." },
          { t: "Manual metal syringe", ok: false, harm: 20, why: "No manual syringing; use trained irrigation." },
          { t: "Prednisolone", ok: false, harm: 20, why: "Wax needs removal, not steroids." }
        ] }
    ],
    debrief: `<ul><li><b>Sudden loss ≤ 3 days</b> = emergency → ENT within 24 h.</li>
      <li><b>Weber to the better ear</b> = sensorineural.</li>
      <li><b>Prednisolone 1 mg/kg</b> (max ~60 mg): 70 kg → 60 mg.</li>
      <li><b>Facial signs/ataxia</b> → stroke pathway; wax → softeners, no syringing.</li></ul>`
  });
})();
