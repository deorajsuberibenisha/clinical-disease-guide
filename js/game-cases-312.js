/* Clinical Quest cases, set 312 (18 Dec 2026): Consultant set 312: TSC/NF1, Turner/Klinefelter, bladder pain syndrome, ME/CFS, PKU.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources.
   Points a chapter marks NOT VERIFIED are left out. Patient names are left out. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {

  };

  /* ===================== 1. TSC: infantile spasms and white patches ===================== */
  add({
    id: "tsc-infant-spasms-ashleaf", chapter: "neurocutaneous-syndromes", chapterTitle: "Neurofibromatosis and Tuberous Sclerosis Complex",
    title: "Clusters of jerks and pale patches", teaser: "A 6-month-old has clusters of sudden jerks on waking, and her mother noticed pale oval patches on her back. A heart tumour was seen on an antenatal scan. The consultant recognises infantile spasms in tuberous sclerosis, arranges the same-day EEG and a drug not on the NEML, and plans lifelong surveillance — then meets a child with café-au-lait spots and failing vision.", specialty: "Paediatric Neurology / Genetics", hue: 300, level: 3, diff: 5, band: 6,
    badge: "Spasms Are an Emergency", diagnosis: "Tuberous sclerosis complex presenting with infantile spasms",
    patient: "Girl, 6 months, 7.2 kg", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Temp: "36.8 °C", Pulse: "128", HC: "normal", Development: "lost social smile" }, start: 70, target: 135,
    decay: { grace: 130, every: 12, drop: 2, why: "Uncontrolled infantile spasms damage development every day." },
    objectives: [
      { t: "Recognise infantile spasms and TSC", stages: [3] },
      { t: "Act urgently on the spasms", stages: [4, 5] },
      { t: "Plan multi-organ surveillance and counselling", stages: [6, 7] },
      { t: "Recognise NF1 and its dangers", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "no-eeg", t: "No EEG in an infant with TSC." },
      { id: "angiofibroma-acne", t: "Treating angiofibromas as acne." },
      { id: "no-nf1-eyes", t: "No eye checks in a young NF1 child." },
      { id: "plexiform-ignored", t: "Ignoring a painful, growing plexiform tumour." }
    ],
    intro: "<p>A <b>6-month-old girl</b> has <b>clusters of sudden jerks</b> — head drops and arms flung out — mostly on waking, for 2 weeks. She has <b>stopped smiling</b>. Her mother noticed <b>pale oval patches on her back</b>. An <b>antenatal scan showed a heart tumour</b>.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "The jerks", a: "<b>Clusters of brief flexion jerks on waking, 10–20 in a row.</b>", k: "key", min: 1, why: "Clustered spasms on waking are infantile spasms.", sec: "presentation" },
        { t: "Development", a: "<b>Lost her social smile; less interested in toys.</b>", k: "key", min: 1, why: "Regression with spasms is urgent.", sec: "presentation" },
        { t: "Antenatal heart finding", a: "<b>Cardiac rhabdomyoma on scan.</b>", k: "key", min: 1, why: "Cardiac rhabdomyoma on a scan suggests TSC.", sec: "populations" },
        { t: "Family history", a: "Father has 'acne' that never cleared and a fingernail lump.", k: "ok", min: 1, why: "Angiofibromas and ungual fibromas suggest a parent with TSC.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Skin with a Wood lamp", a: "<b>Five ash-leaf macules on the trunk.</b>", k: "key", min: 1, why: "Ash-leaf macules are present in over 90% of infants with TSC.", sec: "presentation" },
        { t: "Heart and fundi", a: "Soft murmur; retinal hamartoma on fundoscopy.", k: "ok", min: 1, why: "Rhabdomyoma and retinal hamartoma are TSC features.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Same-day awake and asleep EEG", tier: 3, tat: 60, a: "<b>Hypsarrhythmia.</b>", k: "key", why: "Hypsarrhythmia confirms infantile spasms.", sec: "invest" },
        { t: "Brain MRI", tier: 3, tat: 120, a: "Cortical tubers and subependymal nodules.", k: "key", why: "Brain lesions confirm TSC and set a baseline.", sec: "invest" },
        { t: "Echocardiogram and renal ultrasound", tier: 3, tat: 120, a: "Two rhabdomyomas, no obstruction; kidneys normal.", k: "key", why: "TSC affects heart and kidneys.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "glance",
        teach: "TSC: ash-leaf macules, facial angiofibromas, shagreen patch, ungual fibromas; infantile spasms, autism, intellectual disability; cardiac rhabdomyoma, renal angiomyolipoma, LAM. Definite: 2 major features or 1 major + 2 minor, or a TSC1/TSC2 variant.",
        options: [
          { t: "Tuberous sclerosis complex with infantile spasms", ok: true, why: "Ash-leaf macules, rhabdomyoma, tubers and hypsarrhythmia.", ref: "Merck 2026" },
          { t: "Benign infant myoclonus", ok: false, harm: 20, why: "Regression and hypsarrhythmia mean infantile spasms." },
          { t: "Vitiligo and colic", ok: false, harm: 20, why: "Ash-leaf macules with spasms point to TSC." },
          { t: "Neurofibromatosis type 1", ok: false, harm: 10, why: "NF1 has café-au-lait spots, not pale patches." }
        ] },
      { type: "choose", tag: "Urgency", q: "How fast must the spasms be addressed?", sec: "scenarios",
        teach: "Infant clusters of jerks with ash-leaf spots: same-day EEG; vigabatrin; neurology. No EEG in an infant with TSC misses spasms. Infantile spasms need urgent paediatric neurology referral.",
        options: [
          { t: "Same day: EEG and paediatric neurology", ok: true, why: "Each day of uncontrolled spasms harms development.", ref: "Merck 2026" },
          { t: "Routine clinic in 2 months", ok: false, harm: 25, pit: "no-eeg", why: "A 2-month delay harms development while spasms continue." },
          { t: "Watch and see if it stops", ok: false, harm: 25, pit: "no-eeg", why: "Spasms rarely stop on their own." },
          { t: "Treat as colic", ok: false, harm: 20, why: "These clustered jerks are seizures, not colic." }
        ] },
      { type: "choose", tag: "Drug", q: "Which drug is first choice for infantile spasms in TSC? (Not on the NEML.)", sec: "drugs",
        teach: "Vigabatrin is the drug of choice for infantile spasms in TSC — not on the NEML, so urgent arrangement via referral is needed. mTOR inhibitors (everolimus) treat TSC-related focal seizures, SEGA and angiomyolipoma.",
        options: [
          { t: "Vigabatrin, arranged urgently through referral", ok: true, why: "Vigabatrin is first choice for spasms in TSC.", ref: "Merck 2026" },
          { t: "Paracetamol for discomfort", ok: false, harm: 20, why: "This does not treat seizures." },
          { t: "Everolimus as the first spasm treatment", ok: false, harm: 10, why: "mTOR inhibitors are for other TSC lesions and focal seizures." },
          { t: "No drug: physiotherapy", ok: false, harm: 20, why: "Spasms need antiseizure treatment." }
        ] },
      { type: "choose", tag: "Surveillance", multi: true, q: "What lifelong surveillance does TSC need? Select all that apply.", sec: "followup",
        teach: "TSC: brain MRI at least every 3 years (sooner if headache, skill loss, new seizures); renal imaging every 3 years in children, every 1–2 years for life in adults; echo until rhabdomyomas regress; women ≥18 yearly LAM screen; neuropsychological assessment.",
        options: [
          { t: "Brain MRI at least every 3 years", ok: true, why: "SEGA and hydrocephalus can develop.", ref: "Merck 2026" },
          { t: "Kidney imaging for angiomyolipomas", ok: true, why: "Renal lesions can bleed or cause hypertension." },
          { t: "Developmental and behavioural assessment", ok: true, why: "Autism and intellectual disability are common." },
          { t: "No follow-up once seizures stop", ok: false, harm: 20, why: "TSC lesions grow at different ages." }
        ] },
      { type: "choose", tag: "Family", q: "Her father has lifelong 'acne' on the face and a fingernail lump.", sec: "pearls",
        teach: "Treating angiofibromas as acne misses TSC and its seizures and kidney disease. TSC is autosomal dominant — 50% risk to each child of an affected parent; genetic counselling.",
        options: [
          { t: "Likely angiofibromas and an ungual fibroma: assess him for TSC and offer genetic counselling", ok: true, why: "He may have TSC; each child has a 50% risk.", ref: "Merck 2026" },
          { t: "It is acne: unrelated", ok: false, harm: 15, pit: "angiofibroma-acne", why: "Angiofibromas do not respond to acne treatment." },
          { t: "Only the baby needs care", ok: false, harm: 10, why: "The father may need kidney and other surveillance." },
          { t: "Recurrence risk is nil", ok: false, harm: 15, why: "Autosomal dominant: 50% per child if a parent is affected." }
        ] },
      { type: "choose", tag: "NF1 eyes", q: "A different child, 4, has 8 café-au-lait spots over 5 mm and axillary freckling. What surveillance matters most now?", sec: "followup",
        teach: "NF1: ≥2 criteria (≥6 café-au-lait macules >5 mm before puberty, freckling, neurofibromas, optic glioma, Lisch nodules, bone lesion, variant). Optic glioma (usually by 5) — eye/vision checks every 6–12 months until age 8, then yearly. Also BP and learning.",
        options: [
          { t: "Vision checks every 6–12 months until age 8 for optic glioma; BP; school support", ok: true, why: "Optic gliomas are often silent in young children.", ref: "Merck 2026" },
          { t: "No checks unless she complains", ok: false, harm: 20, pit: "no-nf1-eyes", why: "Young children rarely report visual loss." },
          { t: "Brain MRI every year for all", ok: false, harm: 10, why: "MRI only for signs or if vision cannot be tested." },
          { t: "Laser all café-au-lait spots", ok: false, harm: 10, why: "Café-au-lait spots are harmless and need no laser." }
        ] },
      { type: "choose", tag: "Plexiform", q: "An adult with NF1 has a plexiform neurofibroma that is now painful and enlarging fast.", sec: "scenarios",
        teach: "Painful, enlarging plexiform neurofibroma: urgent imaging — plexiform tumours are the usual precursor of malignant peripheral nerve sheath tumour (MPNST).",
        options: [
          { t: "Urgent imaging for malignant change (MPNST)", ok: true, why: "Pain and rapid growth are red flags for MPNST.", ref: "Merck 2026" },
          { t: "Reassure: neurofibromas are benign", ok: false, harm: 25, pit: "plexiform-ignored", why: "A plexiform tumour can turn malignant." },
          { t: "Analgesia and review in a year", ok: false, harm: 25, pit: "plexiform-ignored", why: "A year's delay could miss malignant change." },
          { t: "Steroid injection", ok: false, harm: 15, why: "Not a treatment; diagnosis first." }
        ] }
    ],
    debrief: "<ul><li>Clustered jerks on waking + regression + ash-leaf macules + antenatal rhabdomyoma = TSC with infantile spasms.</li><li>Same-day EEG (hypsarrhythmia) and neurology; vigabatrin (not NEML — arrange urgently).</li><li>Surveillance: brain MRI ≥3-yearly, kidneys, heart, development, LAM in women.</li><li>Parent with 'acne' that never clears may have angiofibromas — TSC is autosomal dominant (50%).</li><li>NF1: vision checks 6–12-monthly to age 8 (optic glioma), BP, learning. Painful growing plexiform tumour → urgent imaging for MPNST.</li></ul>"
  });

  /* ===================== 2. Turner syndrome: the short girl nobody plotted ===================== */
  add({
    id: "turner-short-girl-11-coarct", chapter: "sex-chromosome-disorders", chapterTitle: "Sex Chromosome Disorders: Turner and Klinefelter Syndromes",
    title: "The shortest girl in class", teaser: "An 11-year-old girl is far shorter than her parents' range; nobody had plotted her height. She has a low hairline and her arm blood pressure is high. The consultant finds the chromosome, the heart lesion and the hidden Y material — and later meets a tall boy whose small testes were never examined.", specialty: "Paediatric Endocrinology / Genetics", hue: 330, level: 3, diff: 5, band: 6,
    badge: "Plot Every Height", diagnosis: "Turner syndrome (45,X/46,XY mosaic) with coarctation of the aorta",
    patient: "Girl, 11 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Height: "−3.2 SD", "BP right arm": "138/88", "Femoral pulses": "weak, delayed", Weight: "34 kg" }, start: 75, target: 136,
    decay: { grace: 131, every: 15, drop: 2, why: "The growth window narrows and the coarctation strains the heart." },
    objectives: [
      { t: "Recognise Turner syndrome from growth and signs", stages: [3, 4] },
      { t: "Find the associated heart and gonadal risks", stages: [5, 6] },
      { t: "Plan growth, puberty and surveillance", stages: [7, 8] },
      { t: "Recognise Klinefelter and protect fertility", stages: [9] }
    ],
    pitfalls: [
      { id: "no-plot", t: "Not plotting height." },
      { id: "coarct-missed", t: "Missing coarctation." },
      { id: "y-ignored", t: "Ignoring Y material." },
      { id: "trt-before-fertility", t: "Starting testosterone before fertility counselling." }
    ],
    intro: "<p>An <b>11-year-old girl</b> from Punakha is <b>the shortest in her class</b> and far below her parents' height range. Nobody had plotted her height. She has <b>normal intelligence</b> but struggles with maths. A school nurse found her <b>blood pressure high</b>.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Growth history", a: "<b>Always small; falling further behind since age 5.</b>", k: "key", min: 1, why: "Turner short stature is usually evident by about age 5.", sec: "presentation" },
        { t: "Newborn features", a: "<b>Puffy hands and feet at birth.</b>", k: "key", min: 1, why: "Neonatal lymphoedema is a Turner clue.", sec: "presentation" },
        { t: "Hearing, ear infections, thyroid symptoms", a: "Recurrent ear infections; mild hearing loss.", k: "ok", min: 1, why: "Hearing loss is common in Turner.", sec: "presentation" },
        { t: "Bowel symptoms, diet", a: "Normal diet; no diarrhoea.", k: "ok", min: 1, why: "Coeliac disease and undernutrition cause short stature.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Dysmorphic features", a: "<b>Webbed neck, low posterior hairline, broad chest with wide-spaced nipples, short 4th metacarpals.</b>", k: "key", min: 1, why: "Classic Turner features.", sec: "presentation" },
        { t: "Arm and leg BP, femoral pulses", a: "<b>Right arm 138/88; femoral pulses weak and delayed.</b>", k: "key", min: 1, why: "Arm–leg BP difference with weak femorals means coarctation.", sec: "pearls" },
        { t: "Height plotted on a chart", a: "<b>−3.2 SD, well below mid-parental range.</b>", k: "key", min: 1, why: "Plotting shows how far she has fallen.", sec: "pearls" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Karyotype (referral laboratory)", tier: 3, tat: 120, a: "<b>45,X/46,XY mosaic.</b>", k: "key", why: "Confirms Turner and reveals Y material.", sec: "invest" },
        { t: "Echocardiogram and ECG", tier: 3, tat: 120, a: "<b>Coarctation with a bicuspid aortic valve.</b>", k: "key", why: "Heart lesions are common and dangerous.", sec: "invest" },
        { t: "Renal ultrasound, TFT, coeliac antibodies, audiogram", tier: 2, tat: 120, a: "Horseshoe kidney; TSH mildly raised; coeliac negative; mild hearing loss.", k: "key", why: "Turner surveillance at diagnosis.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "glance",
        teach: "Turner: newborn puffy hands/feet, short stature, webbed neck, broad chest, absent puberty, coarctation/bicuspid valve. Confirm by karyotype. Not plotting height finds Turner only at puberty — growth window lost.",
        options: [
          { t: "Turner syndrome (mosaic with Y material)", ok: true, why: "Short stature, Turner features and the karyotype.", ref: "Merck 2025" },
          { t: "Familial short stature", ok: false, harm: 20, pit: "no-plot", why: "She is far below her parents' range." },
          { t: "Growth hormone deficiency only", ok: false, harm: 10, why: "The karyotype shows Turner." },
          { t: "Noonan syndrome", ok: false, harm: 10, why: "Noonan has a normal karyotype." }
        ] },
      { type: "choose", tag: "Plotting", q: "How could this have been caught earlier?", sec: "pearls",
        teach: "Measure height at every child visit and plot it — short stature in a girl is often the only early clue. Not plotting height loses the growth window.",
        options: [
          { t: "Plotting height at every visit would have shown her falling away from age 5", ok: true, why: "Short stature is often the only early sign.", ref: "Merck 2025" },
          { t: "Nothing: Turner is only found at puberty", ok: false, harm: 15, pit: "no-plot", why: "Growth charts reveal it years earlier." },
          { t: "Only genetic screening of all girls", ok: false, harm: 5, why: "Growth plotting is the practical tool." },
          { t: "Waiting for puberty is fine", ok: false, harm: 15, pit: "no-plot", why: "The growth window would be lost." }
        ] },
      { type: "choose", tag: "Heart", q: "Arm BP high, weak femoral pulses, coarctation on echo.", sec: "manage",
        teach: "Coarctation repaired surgically; bicuspid valve and aortic dilatation monitored. Compare arm/leg BP and femoral pulses — missing coarctation leads to hypertension and heart failure. Aortic dilatation and dissection risk in Turner.",
        options: [
          { t: "Refer for coarctation repair; lifelong aortic monitoring", ok: true, why: "Coarctation needs surgery; the aorta stays at risk.", ref: "Merck 2025" },
          { t: "Essential hypertension: amlodipine only", ok: false, harm: 20, pit: "coarct-missed", why: "Coarctation needs repair, not just tablets." },
          { t: "Ignore: children's BP varies", ok: false, harm: 25, pit: "coarct-missed", why: "Weak femorals confirm a real lesion." },
          { t: "Exercise restriction only", ok: false, harm: 15, why: "The coarctation needs repair, not just restriction." }
        ] },
      { type: "choose", tag: "Y material", q: "The karyotype shows 45,X/46,XY. What does that mean?", sec: "scenarios",
        teach: "Turner with Y material: gonadoblastoma risk — discuss prophylactic gonadectomy (often recommended though debated). Look for Y material in gonadal dysgenesis.",
        options: [
          { t: "Gonadoblastoma risk: discuss prophylactic gonadectomy", ok: true, why: "Streak gonads with Y material can become malignant.", ref: "Merck 2025" },
          { t: "Irrelevant to her care", ok: false, harm: 25, pit: "y-ignored", why: "The gonadoblastoma risk with Y material is real." },
          { t: "She is really a boy", ok: false, harm: 20, why: "She is a girl with mosaic Turner; this is about gonadal risk." },
          { t: "Repeat karyotype in 10 years", ok: false, harm: 15, pit: "y-ignored", why: "The risk needs addressing now." }
        ] },
      { type: "choose", tag: "Growth and puberty", q: "What treatment for height and puberty?", sec: "manage",
        teach: "Growth hormone to increase height (not on NEML); oestrogen to start puberty typically at 12–13 years, then oestrogen/progestin to maintain secondary sex characteristics and bone density. NEML has conjugated oestrogen, ethinyloestradiol and medroxyprogesterone.",
        options: [
          { t: "Growth hormone (referral) now; low-dose oestrogen at 12–13, later with a progestin", ok: true, why: "Height first, then puberty induction at the usual age.", ref: "Merck 2025" },
          { t: "Full-dose combined pill now", ok: false, harm: 20, why: "Early high-dose oestrogen fuses growth plates." },
          { t: "No treatment: nothing helps", ok: false, harm: 15, why: "Growth hormone and oestrogen help." },
          { t: "Testosterone", ok: false, harm: 25, why: "Wrong hormone for a girl with Turner." }
        ] },
      { type: "choose", tag: "Surveillance", multi: true, q: "Which ongoing checks? Select all that apply.", sec: "invest",
        teach: "Turner surveillance: echo/MRI for aortic dilatation; BP and lipids; TFT yearly; coeliac antibodies; glucose yearly from 10; audiogram every 3–5 years; eyes; scoliosis; renal follow-up if anomaly.",
        options: [
          { t: "Yearly thyroid function (her TSH is already raised)", ok: true, why: "Thyroiditis is common in Turner.", ref: "Merck 2025" },
          { t: "Hearing tests every 3–5 years", ok: true, why: "Hearing loss is common in Turner syndrome." },
          { t: "Aortic imaging and BP", ok: true, why: "Aortic dilatation and dissection risk persist." },
          { t: "Stop surveillance after coarctation repair", ok: false, harm: 20, why: "Many risks continue for life." }
        ] },
      { type: "choose", tag: "Klinefelter", q: "A different boy, 15, is tall with gynaecomastia and reading difficulty; his small firm testes had never been examined. LH/FSH high, testosterone low.", sec: "scenarios",
        teach: "Tall boy, small firm testes, gynaecomastia, reading difficulty: LH/FSH/testosterone, karyotype (47,XXY). Fertility counselling early after puberty starts — sperm retrieval success falls with age and after testosterone is begun. Speech therapy.",
        options: [
          { t: "Karyotype for Klinefelter; fertility counselling before testosterone; speech and reading support", ok: true, why: "Sperm retrieval is best before testosterone and with youth.", ref: "Merck 2025" },
          { t: "Start testosterone today", ok: false, harm: 20, pit: "trt-before-fertility", why: "Counsel about fertility first." },
          { t: "Pubertal gynaecomastia: reassure without examining the testes", ok: false, harm: 20, why: "Small firm testes point to Klinefelter." },
          { t: "Marfan syndrome", ok: false, harm: 10, why: "High LH/FSH and small testes point to Klinefelter." }
        ] }
    ],
    debrief: "<ul><li>Plot height at every visit — a short girl falling away from age 5 may have Turner. Confirm by karyotype.</li><li>Compare arm and leg BP and feel femoral pulses: coarctation/bicuspid valve; lifelong aortic monitoring.</li><li>Y material (45,X/46,XY) → gonadoblastoma risk → discuss gonadectomy.</li><li>Growth hormone (referral); low-dose oestrogen at 12–13 then progestin; surveillance of thyroid, hearing, kidneys, glucose, coeliac, spine.</li><li>Tall boy with small firm testes and gynaecomastia: karyotype (Klinefelter); fertility counselling before testosterone.</li></ul>"
  });

  /* ===================== 3. Bladder pain syndrome: six 'UTIs', no positive culture ===================== */
  add({
    id: "ic-six-utis-negative-cultures", chapter: "interstitial-cystitis", chapterTitle: "Interstitial Cystitis / Bladder Pain Syndrome",
    title: "Six 'UTIs' and not one positive culture", teaser: "A 38-year-old teacher has had six courses of antibiotics this year for 'UTI'. Her pain builds as her bladder fills and eases after she passes urine; coffee and oranges make it worse. No culture was ever sent. The consultant stops the antibiotic cycle, makes a positive diagnosis, and climbs the treatment ladder in the right order.", specialty: "Urology / Pelvic Pain", hue: 40, level: 3, diff: 5, band: 6,
    badge: "Culture Before Antibiotics", diagnosis: "Interstitial cystitis / bladder pain syndrome",
    patient: "Woman, 38 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Temp: "36.7 °C", Pulse: "76", Frequency: "30 voids/day", Pain: "7/10" }, start: 75, target: 74,
    decay: { grace: 69, every: 15, drop: 2, why: "Each needless antibiotic course and delay worsens pain and resistance." },
    objectives: [
      { t: "Stop the antibiotic cycle and exclude mimics", stages: [3, 4] },
      { t: "Make the diagnosis and measure it", stages: [5, 6] },
      { t: "Start the right first-line treatment", stages: [7, 8] },
      { t: "Escalate safely and recognise red flags", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "antibiotics-no-culture", t: "Repeated antibiotics without cultures." },
      { id: "kegel", t: "Kegel exercises for bladder pain." },
      { id: "no-biopsy-ulcer", t: "Not biopsying a Hunner-like lesion." },
      { id: "pentosan-early-stop", t: "Stopping pentosan at 4 weeks." }
    ],
    intro: "<p>A <b>38-year-old teacher</b> has had <b>six antibiotic courses this year for 'UTI'</b>. <b>No urine culture was ever sent</b>. Her lower abdominal pain <b>builds as her bladder fills and eases after voiding</b>; she passes urine 30 times a day. Coffee, oranges and stress make it worse.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain and voiding", a: "<b>Pain worse as the bladder fills, relieved by voiding; frequency 30/day, urgency.</b>", k: "key", min: 1, why: "This pattern is typical of bladder pain syndrome.", sec: "presentation" },
        { t: "Triggers", a: "<b>Coffee, citrus, tomatoes, spicy food, menses and stress.</b>", k: "key", min: 1, why: "Typical flare triggers.", sec: "presentation" },
        { t: "Antibiotic response", a: "<b>No lasting benefit from any course.</b>", k: "key", min: 1, why: "Failure of antibiotics suggests no infection.", sec: "scenarios" },
        { t: "Haematuria, smoking, discharge, fever", a: "None; non-smoker.", k: "ok", min: 1, why: "Haematuria and smoking raise cancer concern; discharge suggests PID.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Abdomen and pelvis", a: "<b>Suprapubic tenderness; tender pelvic floor muscles</b>; no cervical motion tenderness.", k: "key", min: 1, why: "Pelvic floor tenderness guides physiotherapy; no PID signs.", sec: "presentation" },
        { t: "Renal angles", a: "Not tender.", k: "ok", min: 1, why: "No upper tract infection.", sec: "ddx" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Urinalysis and urine culture", tier: 2, tat: 60, a: "<b>No growth; no blood.</b>", k: "key", why: "Excludes infection and haematuria.", sec: "invest" },
        { t: "Baseline symptom score (IC Symptom Index or 0–10 scale)", tier: 1, tat: 5, a: "Score 16; pain 7/10.", k: "key", why: "A baseline lets you judge response.", sec: "invest" },
        { t: "Another empirical antibiotic course", tier: 1, tat: 5, a: "—", k: "harm", why: "More antibiotics without culture breed resistance and delay diagnosis.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Antibiotics", q: "Should she get a seventh antibiotic course?", sec: "pearls",
        teach: "Repeated antibiotics without cultures cause resistance and a missed diagnosis — culture first. Woman with 6 'UTIs', all cultures negative, pain relieved by voiding: stop empirical antibiotics; diagnose IC/BPS.",
        options: [
          { t: "No: culture first; with negative cultures, stop empirical antibiotics", ok: true, why: "Antibiotics have failed and cultures are negative.", ref: "Merck 2026" },
          { t: "Yes: a stronger antibiotic", ok: false, harm: 20, pit: "antibiotics-no-culture", why: "There is no infection to treat." },
          { t: "Long-term prophylactic antibiotics", ok: false, harm: 20, pit: "antibiotics-no-culture", why: "Breeds resistance without benefit." },
          { t: "Antifungal instead", ok: false, harm: 10, why: "No evidence of fungal infection." }
        ] },
      { type: "choose", tag: "Mimics", q: "Which conditions must be excluded before diagnosing bladder pain syndrome?", sec: "ddx",
        teach: "Exclude UTI (urinalysis + culture), PID, chronic prostatitis (men), diverticulitis; bladder cancer if haematuria/smoker/older; stones; endometriosis. Cystoscopy if the diagnosis is unclear.",
        options: [
          { t: "UTI, PID, diverticulitis, stones, and bladder cancer if there is haematuria", ok: true, why: "These mimic bladder pain and need different treatment.", ref: "Merck 2026" },
          { t: "None: the history is enough", ok: false, harm: 10, why: "Mimics such as infection and cancer must be excluded." },
          { t: "Only pregnancy", ok: false, harm: 10, why: "The differential is broader." },
          { t: "Irritable bowel only", ok: false, harm: 10, why: "Urinary and pelvic causes come first." }
        ] },
      { type: "choose", tag: "Diagnosis", q: "Negative culture, typical pattern, mimics excluded. Diagnosis?", sec: "glance",
        teach: "Interstitial cystitis/bladder pain syndrome: suprapubic pain worse with filling, eased by voiding; frequency, urgency; triggers. Cystoscopy only if unclear. Most improve with treatment; cure is rare.",
        options: [
          { t: "Interstitial cystitis / bladder pain syndrome", ok: true, why: "Typical pain pattern with negative cultures and no mimic.", ref: "Merck 2026" },
          { t: "Resistant UTI", ok: false, harm: 15, pit: "antibiotics-no-culture", why: "Repeated cultures are negative, so this is not a UTI." },
          { t: "Overactive bladder", ok: false, harm: 10, why: "OAB has urgency without pain." },
          { t: "Psychological symptoms", ok: false, harm: 15, why: "This is a recognised bladder disorder." }
        ] },
      { type: "choose", tag: "Cystoscopy", q: "Does she need cystoscopy now?", sec: "conflicts",
        teach: "Routine cystoscopy is not needed in uncomplicated cases; consider if the diagnosis is unclear, there is haematuria, or no response. Biopsy any Hunner ulcer to exclude cancer.",
        options: [
          { t: "Not routinely: her case is uncomplicated; cystoscopy if unclear, haematuria or no response", ok: true, why: "Avoids an unnecessary procedure.", ref: "Merck 2026" },
          { t: "Cystoscopy with hydrodistention for everyone first", ok: false, harm: 10, why: "Procedures come later in the ladder." },
          { t: "Never cystoscope bladder pain", ok: false, harm: 10, why: "Cystoscopy is needed when unclear or with haematuria." },
          { t: "CT urogram for all", ok: false, harm: 10, why: "A CT urogram is not routinely needed here." }
        ] },
      { type: "choose", tag: "Step 1", multi: true, q: "What is first-line for everyone? Select all that apply.", sec: "manage",
        teach: "Step 1: education; avoid triggers (tobacco, alcohol, high-potassium foods, spicy food); stress management; manual physical therapy (massage, trigger-point release) if the pelvic floor is tender — no Kegel strengthening.",
        options: [
          { t: "Education about the condition", ok: true, why: "Understanding improves coping and adherence.", ref: "Merck 2026" },
          { t: "Avoid coffee, citrus, tomatoes and spicy food", ok: true, why: "Common triggers worsen flares." },
          { t: "Pelvic floor relaxation and manual therapy", ok: true, why: "Her pelvic floor is tender." },
          { t: "Kegel strengthening exercises", ok: false, harm: 15, pit: "kegel", why: "Strengthening a tight pelvic floor worsens pain." }
        ] },
      { type: "choose", tag: "Oral drug", q: "Step 1 helps partly. Which oral medicine is available on the NEML?", sec: "drugs",
        teach: "Oral options: amitriptyline (better than placebo; sedation and nausea limit use), pentosan (2–4 months to work; eye checks), cimetidine (not NEML) or hydroxyzine 25 mg (NEML), NSAIDs. None superior.",
        options: [
          { t: "Amitriptyline (NEML) at night, or hydroxyzine (NEML)", ok: true, why: "Both are available; amitriptyline has placebo-controlled benefit.", ref: "Merck 2026" },
          { t: "Long-term antibiotics", ok: false, harm: 20, pit: "antibiotics-no-culture", why: "There is no infection, so antibiotics only breed resistance." },
          { t: "Opioids", ok: false, harm: 15, why: "Not a recommended treatment." },
          { t: "Oxybutynin alone", ok: false, harm: 5, why: "Not among the listed treatments." }
        ] },
      { type: "choose", tag: "Hunner", q: "Later, cystoscopy for persisting symptoms shows a red ulcerated area.", sec: "scenarios",
        teach: "Cystoscopy shows a red ulcerated area: biopsy to exclude cancer; Hunner ulcer can be resected. Not biopsying a Hunner-like lesion can miss bladder cancer.",
        options: [
          { t: "Biopsy to exclude cancer; a confirmed Hunner ulcer can be resected", ok: true, why: "Carcinoma in situ can look like a Hunner ulcer.", ref: "Merck 2026" },
          { t: "It is a Hunner ulcer: no biopsy needed", ok: false, harm: 20, pit: "no-biopsy-ulcer", why: "Carcinoma in situ must be excluded by biopsy." },
          { t: "Instil DMSO without biopsy", ok: false, harm: 15, pit: "no-biopsy-ulcer", why: "Biopsy comes first, before any instillation." },
          { t: "Cystectomy now", ok: false, harm: 25, why: "Major surgery is the last resort." }
        ] },
      { type: "choose", tag: "Pentosan", q: "Another patient started pentosan 4 weeks ago, sees no benefit and wants to stop; another on it for 3 years has blurred near vision.", sec: "followup",
        teach: "Pentosan takes 2–4 months to work — explain the timeline. Periodic retinal examination: pentosan can cause maculopathy; blurred near vision → ophthalmology.",
        options: [
          { t: "Continue to 2–4 months before judging; refer the blurred-vision patient to ophthalmology for maculopathy", ok: true, why: "Pentosan is slow and can damage the macula.", ref: "Merck 2026" },
          { t: "Stop at 4 weeks: it has failed", ok: false, harm: 15, pit: "pentosan-early-stop", why: "Pentosan takes 2–4 months to work." },
          { t: "Blurred vision is unrelated", ok: false, harm: 20, why: "Pentosan maculopathy must be checked." },
          { t: "Double the pentosan dose", ok: false, harm: 15, why: "Timing, not dose, is the issue." }
        ] }
    ],
    debrief: "<ul><li>Pain worse with filling and relieved by voiding, frequency, urgency, food triggers, negative cultures = bladder pain syndrome. Culture before any antibiotic; stop the empirical cycle.</li><li>Exclude UTI, PID, diverticulitis, stones, cancer (haematuria); cystoscopy only if unclear or haematuria.</li><li>Baseline symptom score. Step 1: education, triggers, stress, pelvic floor relaxation — no Kegels.</li><li>Oral: amitriptyline or hydroxyzine (NEML); pentosan takes 2–4 months and needs eye checks.</li><li>Biopsy any Hunner-like lesion. Instillations, procedures, then surgery only as a last resort.</li></ul>"
  });

  /* ===================== 4. ME/CFS: the student who crashes after effort ===================== */
  add({
    id: "mecfs-student-crash-after-exams", chapter: "me-cfs", chapterTitle: "ME/CFS — Chronic Fatigue Syndrome",
    title: "She crashes two days after effort", teaser: "A 19-year-old college student has been exhausted for four months since glandular fever. After exams or a long walk she collapses into bed for days — two days later. Her family says she should exercise more; a doctor started a graded running plan and she got worse. The consultant excludes the treatable mimics, names the illness, and teaches energy management.", specialty: "General Medicine", hue: 180, level: 3, diff: 5, band: 6,
    badge: "Don't Push Through", diagnosis: "ME/CFS after infectious mononucleosis",
    patient: "Woman, 19 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { "Lying BP/pulse": "112/70, 72", "Standing BP/pulse": "108/72, 112", Temp: "36.8 °C", Weight: "stable" }, start: 75, target: 133,
    decay: { grace: 128, every: 15, drop: 2, why: "Repeated push-and-crash cycles deepen disability." },
    objectives: [
      { t: "Recognise ME/CFS and its core feature", stages: [3, 4] },
      { t: "Exclude treatable causes", stages: [5, 6] },
      { t: "Teach energy management, not graded exercise", stages: [7, 8] },
      { t: "Treat symptoms safely and keep reassessing", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "get", t: "Prescribing graded exercise therapy." },
      { id: "all-mind", t: "Calling it 'all in the mind'." },
      { id: "no-tests", t: "Labelling too early without tests." },
      { id: "full-dose", t: "Full-dose drugs." }
    ],
    intro: "<p>A <b>19-year-old student</b> has been <b>exhausted for 4 months since glandular fever</b>. After exams or a long walk she <b>collapses into bed for days, starting a day or two later</b>. Sleep does not refresh her, and she <b>cannot concentrate</b>. A doctor prescribed a <b>graded running programme</b>; she got much worse.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Response to effort", a: "<b>Delayed crash 1–2 days after physical or mental effort, lasting days.</b>", k: "key", min: 1, why: "Post-exertional malaise is the key feature of ME/CFS.", sec: "glance" },
        { t: "Sleep and cognition", a: "<b>Unrefreshing sleep; word-finding difficulty, poor memory.</b>", k: "key", min: 1, why: "Two of the four NICE core symptoms.", sec: "presentation" },
        { t: "Mood", a: "Frustrated, but still enjoys things on good days.", k: "key", min: 1, why: "Depression can coexist; post-exertional malaise is not a depression feature.", sec: "ddx" },
        { t: "Dizziness on standing, snoring, alcohol, drugs", a: "<b>Dizzy on standing</b>; no snoring; no alcohol or sedatives.", k: "ok", min: 1, why: "Orthostatic intolerance is common; excludes other causes.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Lying and standing BP and pulse", a: "<b>Pulse rises from 72 to 112 on standing.</b>", k: "key", min: 1, why: "Shows orthostatic intolerance.", sec: "presentation" },
        { t: "Nodes, thyroid, pallor, weakness", a: "Normal.", k: "ok", min: 1, why: "Examination is usually normal in ME/CFS.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Urine dip, FBC, ferritin, U&E, LFT, TFT, ESR/CRP, calcium, phosphate, HbA1c, coeliac, CK", tier: 2, tat: 120, a: "<b>All normal.</b>", k: "key", why: "The NICE panel excludes other causes.", sec: "invest" },
        { t: "TB, HIV and hepatitis tests by risk", tier: 2, tat: 120, a: "Negative.", k: "ok", why: "In Bhutan, rule out chronic infections before labelling.", sec: "glance" },
        { t: "A test to confirm ME/CFS", tier: 3, tat: 120, a: "No such test exists.", k: "low", why: "No test confirms ME/CFS.", sec: "invest" }
      ] },
      { type: "choose", tag: "Key feature", q: "What is the defining feature here?", sec: "glance",
        teach: "Post-exertional malaise: symptoms get worse after physical, mental or emotional effort, often a day or two later, and recovery takes days or longer. NICE: all four — fatigue worse with activity, PEM, unrefreshing sleep, cognitive difficulty.",
        options: [
          { t: "Post-exertional malaise: delayed, disproportionate, prolonged worsening after effort", ok: true, why: "This is the core feature of ME/CFS.", ref: "NICE NG206" },
          { t: "Laziness", ok: false, harm: 25, pit: "all-mind", why: "ME/CFS is a real illness, not laziness." },
          { t: "Deconditioning that exercise will fix", ok: false, harm: 20, pit: "get", why: "NICE rejects the deconditioning model." },
          { t: "Simple depression", ok: false, harm: 15, why: "PEM is not a feature of depression." }
        ] },
      { type: "choose", tag: "Diagnosis", q: "All four NICE symptoms for 4 months; NICE tests normal. Diagnosis?", sec: "overview",
        teach: "NICE: suspect at 6 weeks (adults) with all 4 symptoms; diagnose when they persist 3 months without another explanation. IOM/Merck: >6 months. Believe and explain; give written information.",
        options: [
          { t: "ME/CFS: explain it is real and give written information", ok: true, why: "All 4 symptoms beyond 3 months with normal tests.", ref: "NICE NG206" },
          { t: "Wait for 2 years before naming it", ok: false, harm: 10, why: "NICE allows diagnosis at 3 months." },
          { t: "'All in the mind'", ok: false, harm: 25, pit: "all-mind", why: "Destroys trust and causes harm." },
          { t: "Chronic EBV: antivirals", ok: false, harm: 15, why: "No antiviral cures ME/CFS." }
        ] },
      { type: "choose", tag: "Tests", q: "Why were the NICE tests needed before naming it?", sec: "pearls",
        teach: "Labelling too early without tests misses anaemia, thyroid disease, coeliac, diabetes, myositis, cancer. In Bhutan also rule out anaemia, hypothyroidism, TB, HIV, hepatitis, depression and alcohol. Normal results support, but do not make, the diagnosis.",
        options: [
          { t: "To exclude treatable causes such as anaemia, hypothyroidism, coeliac disease and chronic infection", ok: true, why: "These mimic ME/CFS and are treatable.", ref: "NICE NG206" },
          { t: "Tests confirm ME/CFS", ok: false, harm: 10, why: "No test confirms ME/CFS; tests exclude other causes." },
          { t: "Not needed after glandular fever", ok: false, harm: 20, pit: "no-tests", why: "Other causes could be missed." },
          { t: "Only to satisfy the family", ok: false, harm: 10, why: "They exclude real diseases." }
        ] },
      { type: "choose", tag: "Depression", q: "Her mother asks whether this is depression.", sec: "scenarios",
        teach: "Fatigue with low mood: treat depression; consider both diagnoses — they can coexist. Post-exertional malaise is not a feature of depression.",
        options: [
          { t: "Screen for depression and treat it if present; the two can coexist", ok: true, why: "Both can be present and both are treatable.", ref: "NICE NG206" },
          { t: "Yes, it is only depression", ok: false, harm: 15, why: "PEM is not a depression feature." },
          { t: "Mood is irrelevant", ok: false, harm: 10, why: "Depression may coexist and needs treatment." },
          { t: "Psychiatry instead of any other care", ok: false, harm: 15, pit: "all-mind", why: "ME/CFS needs its own care plan." }
        ] },
      { type: "choose", tag: "Running plan", q: "What about the graded running programme?", sec: "conflicts",
        teach: "NICE: do not offer graded exercise therapy or a generalised exercise programme. Physical activity only with an ME/CFS-experienced physiotherapist, starting below the current limit. Do not 'push through'.",
        options: [
          { t: "Stop it: graded exercise therapy is not recommended and worsened her", ok: true, why: "Pushing beyond limits triggers post-exertional crashes.", ref: "NICE NG206" },
          { t: "Push harder through the crashes", ok: false, harm: 25, pit: "get", why: "Pushing through worsens ME/CFS." },
          { t: "Increase by 10% weekly regardless of symptoms", ok: false, harm: 20, pit: "get", why: "This is graded exercise therapy." },
          { t: "Complete bed rest for months", ok: false, harm: 10, why: "Activity is planned within the energy envelope." }
        ] },
      { type: "choose", tag: "Energy", multi: true, q: "What does energy management include? Select all that apply.", sec: "manage",
        teach: "Find the energy envelope; plan activity and rest; avoid boom-and-bust; rest periods are part of all management. Flexible school/work adjustments. CBT may help coping, not curative.",
        options: [
          { t: "Plan activity within her energy envelope, with rest periods", ok: true, why: "Staying within limits prevents crashes.", ref: "NICE NG206" },
          { t: "Avoid doing extra on good days (boom-and-bust)", ok: true, why: "Overdoing it on good days causes crashes." },
          { t: "Flexible college adjustments and a letter", ok: true, why: "Reduces exertion while she studies." },
          { t: "CBT as a cure", ok: false, harm: 10, why: "CBT may support coping but does not cure." }
        ] },
      { type: "choose", tag: "Medicines", q: "She has poor sleep and muscle pain. How are medicines used?", sec: "drugs",
        teach: "No medicine or supplement cures ME/CFS. Treat symptoms (sleep, pain, mood) starting at lower doses than usual and increasing slowly — people with ME/CFS are often intolerant of medicines. Amitriptyline (low dose at night) and gabapentin are on the NEML. Orthostatic drugs only with expert input.",
        options: [
          { t: "Low-dose amitriptyline at night, started lower than usual and increased slowly", ok: true, why: "Symptom relief with care for drug intolerance.", ref: "NICE NG206" },
          { t: "Full standard doses straight away", ok: false, harm: 15, pit: "full-dose", why: "Drug intolerance is common." },
          { t: "A supplement that cures ME/CFS", ok: false, harm: 15, why: "No supplement or medicine cures ME/CFS." },
          { t: "Start fludrocortisone without expert advice", ok: false, harm: 15, why: "Orthostatic drugs need expert input." }
        ] },
      { type: "choose", tag: "New symptom", q: "A year later she develops weight loss and night sweats.", sec: "followup",
        teach: "Review at least yearly. New or changing symptoms need fresh assessment — do not assume everything is ME/CFS.",
        options: [
          { t: "Reassess fully: weight loss and night sweats are not ME/CFS", ok: true, why: "New symptoms may be new disease.", ref: "NICE NG206" },
          { t: "Part of her ME/CFS", ok: false, harm: 25, why: "This could miss TB, lymphoma or another disease." },
          { t: "Increase rest only", ok: false, harm: 20, why: "New symptoms need investigation." },
          { t: "Start graded exercise", ok: false, harm: 20, pit: "get", why: "Graded exercise is wrong and harmful in ME/CFS." }
        ] }
    ],
    debrief: "<ul><li>Post-exertional malaise — delayed, disproportionate, prolonged worsening after effort — is the core of ME/CFS, with unrefreshing sleep, cognitive difficulty and fatigue.</li><li>Do the NICE tests (plus TB/HIV/hepatitis by risk in Bhutan) before naming it; diagnose at 3 months; believe and explain.</li><li>Stop graded exercise therapy; teach energy management within the envelope; no boom-and-bust; school adjustments.</li><li>Treat symptoms at low doses; no cure from drugs or supplements; screen for coexisting depression.</li><li>Reassess new symptoms — not everything is ME/CFS.</li></ul>"
  });

  /* ===================== 5. PKU: the fair-haired boy with seizures and a musty smell ===================== */
  add({
    id: "pku-3y-musty-seizures", chapter: "phenylketonuria", chapterTitle: "Phenylketonuria (PKU)",
    title: "Fair hair, seizures and a musty smell", teaser: "A 3-year-old boy has developmental delay, seizures, very fair hair compared with his family, an eczema-like rash and a musty smell. There is no newborn metabolic screening programme in Bhutan. The consultant finds a treatable cause late, sets honest expectations, checks the rarer variant that diet cannot fix, and protects the next pregnancy.", specialty: "Paediatrics / Metabolic Medicine", hue: 100, level: 3, diff: 5, band: 6,
    badge: "Smell the Clue", diagnosis: "Classic phenylketonuria, late-diagnosed",
    patient: "Boy, 3 years, 13 kg", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Temp: "36.7 °C", Pulse: "104", HC: "−2 SD", Development: "single words only" }, start: 75, target: 134,
    decay: { grace: 129, every: 15, drop: 2, why: "Each month of high phenylalanine adds to brain injury." },
    objectives: [
      { t: "Recognise PKU without newborn screening", stages: [3] },
      { t: "Confirm and exclude BH4 deficiency", stages: [4, 5] },
      { t: "Start diet and set honest expectations", stages: [6, 7] },
      { t: "Protect future pregnancies", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "skip-biopterin", t: "Skipping biopterin testing." },
      { id: "aspartame", t: "Diet drinks with aspartame." },
      { id: "maternal-pku", t: "Stopping diet and becoming pregnant." },
      { id: "normal-baby", t: "Assuming a normal newborn excludes PKU." }
    ],
    intro: "<p>A <b>3-year-old boy</b> has <b>developmental delay</b> (single words only), <b>seizures</b> for a year, <b>hyperactivity</b>, an <b>eczema-like rash</b> and <b>very fair hair and skin</b> compared with his family. His mother notices a <b>musty smell</b>. He looked normal at birth. Bhutan has no newborn metabolic screening programme.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Birth and early months", a: "<b>Normal at birth; delay noticed from about 9 months.</b>", k: "key", min: 1, why: "PKU babies look normal at birth; signs develop over months.", sec: "presentation" },
        { t: "Odour and pigment", a: "<b>Musty 'mousy' smell; much fairer than his siblings.</b>", k: "key", min: 1, why: "Phenylacetic acid smell and reduced pigment are PKU clues.", sec: "presentation" },
        { t: "Family", a: "<b>Parents are first cousins</b>; a previous child died with seizures.", k: "key", min: 1, why: "PKU is autosomal recessive.", sec: "overview" },
        { t: "Newborn screening", a: "None done.", k: "ok", min: 1, why: "No national newborn metabolic screening exists in Bhutan.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Skin, hair, head", a: "<b>Fair hair, eczematous rash, small head.</b>", k: "key", min: 1, why: "Typical of untreated PKU.", sec: "presentation" },
        { t: "Neurology and behaviour", a: "Hyperactive; unsteady gait.", k: "ok", min: 1, why: "Behaviour and gait problems occur.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Plasma phenylalanine and tyrosine (referral lab)", tier: 3, tat: 120, a: "<b>Phenylalanine 24 mg/dL; tyrosine low.</b>", k: "key", why: "Very high Phe with low tyrosine confirms PKU.", sec: "invest" },
        { t: "Urine/blood biopterin and neopterin profile", tier: 3, tat: 120, a: "Normal — not BH4 deficiency.", k: "key", why: "BH4 defects need different treatment.", sec: "invest" },
        { t: "EEG", tier: 3, tat: 120, a: "Epileptiform discharges.", k: "ok", why: "Documents seizure activity.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Suspect", q: "What should this picture make you test for?", sec: "glance",
        teach: "Think of PKU in any child with unexplained developmental delay, seizures, fair hair and a musty smell — send plasma amino acids through the referral laboratory. Babies look normal at birth; assuming a normal newborn excludes PKU is a mistake.",
        options: [
          { t: "PKU: plasma phenylalanine", ok: true, why: "Delay, seizures, fair hair and musty smell fit PKU.", ref: "Merck 2024" },
          { t: "Cerebral palsy", ok: false, harm: 20, why: "CP does not cause fair hair or a musty smell." },
          { t: "He was normal at birth, so not metabolic", ok: false, harm: 20, pit: "normal-baby", why: "PKU babies look normal at birth." },
          { t: "Autism only", ok: false, harm: 15, why: "Phe must be checked first." }
        ] },
      { type: "choose", tag: "Diagnosis", q: "Phenylalanine 24 mg/dL, tyrosine low. Diagnosis?", sec: "overview",
        teach: "Classic PKU often >20 mg/dL (1.2 mmol/L); no or very low enzyme activity. Treatment needed above 6 mg/dL. Autosomal recessive.",
        options: [
          { t: "Classic phenylketonuria", ok: true, why: "Phe above 20 mg/dL with low tyrosine.", ref: "Merck 2024" },
          { t: "Mild hyperphenylalaninaemia: monitor only", ok: false, harm: 20, why: "24 mg/dL is classic PKU needing treatment." },
          { t: "Congenital hypothyroidism", ok: false, harm: 10, why: "The high phenylalanine confirms PKU, not hypothyroidism." },
          { t: "Normal result", ok: false, harm: 25, why: "A phenylalanine of 24 mg/dL is very high." }
        ] },
      { type: "choose", tag: "Biopterin", q: "Why test biopterins at every new diagnosis?", sec: "pearls",
        teach: "BH4 deficiency (1–2%): neurotransmitter deficiency — diet alone does not prevent damage; needs tetrahydrobiopterin, levodopa/carbidopa and 5-hydroxytryptophan. Skipping biopterin testing misses it.",
        options: [
          { t: "To detect BH4 deficiency, which needs neurotransmitter replacement, not diet alone", ok: true, why: "BH4 defects damage the brain despite diet.", ref: "Merck 2024" },
          { t: "Not needed in classic PKU", ok: false, harm: 20, pit: "skip-biopterin", why: "You cannot know it is classic without testing." },
          { t: "Only if diet fails for years", ok: false, harm: 15, pit: "skip-biopterin", why: "Biopterins should be tested at diagnosis, not years later." },
          { t: "To measure diet adherence", ok: false, harm: 5, why: "Phe levels measure adherence." }
        ] },
      { type: "choose", tag: "Diet", multi: true, q: "What does the PKU diet involve? Select all that apply.", sec: "manage",
        teach: "Lifelong phenylalanine-restricted diet: limit natural protein (meat, eggs, dairy, nuts, tofu — about 4% Phe); phenylalanine-free amino-acid formula as main protein; measured natural protein for growth; avoid aspartame; metabolic dietitian; target Phe 2–6 mg/dL.",
        options: [
          { t: "Phenylalanine-free amino-acid formula as the main protein", ok: true, why: "Provides protein without phenylalanine.", ref: "Merck 2024" },
          { t: "Limit meat, eggs, dairy and nuts", ok: true, why: "Natural protein is about 4% phenylalanine." },
          { t: "Avoid aspartame (diet drinks)", ok: true, why: "Aspartame adds phenylalanine." },
          { t: "Stop all protein completely", ok: false, harm: 20, why: "Measured natural protein is needed for growth." }
        ] },
      { type: "choose", tag: "Expectations", q: "The parents ask if he will catch up fully.", sec: "populations",
        teach: "Late-diagnosed children: treatment after 2–3 years mainly controls hyperactivity and seizures; established intellectual disability does not reverse. Treated from the first days: excellent prognosis.",
        options: [
          { t: "Diet will help behaviour and seizures, but existing delay may not fully reverse", ok: true, why: "Honest expectations for late diagnosis.", ref: "Merck 2024" },
          { t: "He will become completely normal", ok: false, harm: 15, why: "False reassurance after late diagnosis." },
          { t: "Diet is pointless now", ok: false, harm: 20, why: "It still controls seizures and behaviour." },
          { t: "Only medicines help", ok: false, harm: 10, why: "Diet is the core treatment." }
        ] },
      { type: "choose", tag: "Sibling", q: "The mother is pregnant again. What about the new baby?", sec: "populations",
        teach: "Autosomal recessive: 25% recurrence risk each pregnancy when both parents are carriers. Screen the newborn at 24–48 h with a blood spot or plasma Phe; prenatal diagnosis possible when variants are known. Start diet in the first days if affected.",
        options: [
          { t: "25% risk: test the baby's phenylalanine at 24–48 hours and start diet in the first days if affected", ok: true, why: "Early diet gives an excellent prognosis.", ref: "Merck 2024" },
          { t: "Wait to see if the baby develops delay", ok: false, harm: 25, pit: "normal-baby", why: "Damage occurs before signs appear." },
          { t: "No risk: lightning doesn't strike twice", ok: false, harm: 20, why: "Each pregnancy carries 25% risk." },
          { t: "Test at 1 year", ok: false, harm: 20, why: "Too late to prevent damage." }
        ] },
      { type: "choose", tag: "Maternal PKU", q: "A different young woman with PKU stopped her diet as a teenager and now wants a baby.", sec: "populations",
        teach: "Women with PKU planning pregnancy: resume strict diet before conception; high maternal Phe causes microcephaly, low birth weight, heart defects, developmental deficit and miscarriage. Phe monitoring.",
        options: [
          { t: "Resume strict diet before conception, with phenylalanine monitoring", ok: true, why: "High maternal Phe harms the fetus.", ref: "Merck 2024" },
          { t: "Start diet once pregnant", ok: false, harm: 20, pit: "maternal-pku", why: "Damage begins early; control before conception." },
          { t: "Diet does not matter in adults", ok: false, harm: 25, pit: "maternal-pku", why: "Maternal PKU syndrome harms the baby." },
          { t: "Diet drinks to control weight in pregnancy", ok: false, harm: 15, pit: "aspartame", why: "Aspartame adds phenylalanine." }
        ] }
    ],
    debrief: "<ul><li>Without newborn screening, think PKU in a child with delay, seizures, fair hair, eczema and a musty smell; PKU babies look normal at birth.</li><li>Plasma Phe (classic often >20 mg/dL) with tyrosine; biopterin profile at every diagnosis to find BH4 deficiency.</li><li>Lifelong Phe-restricted diet with Phe-free formula, measured natural protein, no aspartame; target 2–6 mg/dL; metabolic dietitian.</li><li>Late diagnosis: diet controls seizures and behaviour but delay may not reverse.</li><li>Siblings: 25% risk — test at 24–48 h. Women with PKU: strict diet before conception.</li></ul>"
  });
})();
