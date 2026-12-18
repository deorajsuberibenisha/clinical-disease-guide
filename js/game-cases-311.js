/* Clinical Quest cases, set 311 (18 Dec 2026): Consultant set 311: Marfan/EDS, syringomyelia, gastroparesis, mycetoma, hypogonadism.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources.
   Points a chapter marks NOT VERIFIED are left out. Patient names are left out. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {

  };

  /* ===================== 1. Marfan: the tall archer with a dislocated lens ===================== */
  add({
    id: "marfan-tall-teen-lens-aorta", chapter: "marfan-ehlers-danlos", chapterTitle: "Marfan Syndrome and Ehlers-Danlos Syndromes",
    title: "Tall, short-sighted, and a father who died young", teaser: "A 16-year-old basketball player is very tall, very short-sighted and has a dislocated lens. His father died suddenly at 38. He wants to join the national weightlifting squad. The consultant images the aorta, makes the diagnosis by the rules, chooses an NEML drug, and has the sport and family conversations — then meets a young woman whose bruises tell a more dangerous story.", specialty: "Cardiology / Genetics", hue: 215, level: 3, diff: 5, band: 6,
    badge: "Image the Aorta", diagnosis: "Marfan syndrome with aortic root dilation (Z-score 3.1)",
    patient: "Boy, 16 years, 188 cm", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { BP: "118/64", Pulse: "72", "Arm span": "198 cm", SpO2: "99%" }, start: 75, target: 135,
    decay: { grace: 130, every: 15, drop: 2, why: "Unprotected aortic root dilation progresses toward dissection." },
    objectives: [
      { t: "Recognise Marfan and image the aorta", stages: [3] },
      { t: "Protect the aorta with medicine and lifestyle", stages: [4, 5] },
      { t: "Know surgical and pregnancy thresholds", stages: [6, 7] },
      { t: "Recognise dissection and vascular EDS", stages: [8, 9, 10] }
    ],
    pitfalls: [
      { id: "no-echo", t: "Not imaging the aorta in a tall teen with lens dislocation." },
      { id: "chest-msk", t: "Chest pain in Marfan treated as musculoskeletal." },
      { id: "heavy-lift", t: "Allowing heavy weightlifting with aortic dilation." },
      { id: "hypermobile-eds", t: "Calling every hypermobile person EDS." }
    ],
    intro: "<p>A <b>16-year-old</b>, 188 cm, plays basketball and wants to join the <b>weightlifting squad</b>. He is <b>very short-sighted</b> and an eye doctor found a <b>dislocated lens</b>. His <b>father died suddenly at 38</b>.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Family history", a: "<b>Father died suddenly at 38 ('heart burst'); an aunt is very tall with eye surgery.</b>", k: "key", min: 1, why: "Sudden death in a relative suggests aortic dissection; Marfan is autosomal dominant.", sec: "overview" },
        { t: "Eyes", a: "<b>High myopia; lens dislocated upward.</b>", k: "key", min: 1, why: "Ectopia lentis is a major Ghent criterion.", sec: "presentation" },
        { t: "Chest pain, pneumothorax, back pain", a: "One spontaneous pneumothorax at 14.", k: "key", min: 1, why: "Pneumothorax is a Marfan feature.", sec: "presentation" },
        { t: "Bruising, skin fragility", a: "None.", k: "ok", min: 1, why: "Would suggest vascular EDS.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Skeleton", a: "<b>Arm span > height; thumb and wrist signs positive; pectus excavatum; scoliosis; flat feet.</b>", k: "key", min: 1, why: "These add to the Ghent systemic score.", sec: "presentation" },
        { t: "Heart", a: "<b>Soft early diastolic murmur; mid-systolic click.</b>", k: "key", min: 1, why: "Aortic regurgitation and mitral prolapse.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Echocardiography with aortic root Z-score", tier: 3, tat: 120, a: "<b>Aortic root 4.0 cm, Z-score 3.1; mild AR; MVP.</b>", k: "key", why: "Root dilation is the main threat.", sec: "invest" },
        { t: "Slit-lamp examination", tier: 2, tat: 60, a: "Confirms upward ectopia lentis.", k: "key", why: "Confirms a major criterion.", sec: "invest" },
        { t: "Urine homocystine", tier: 2, tat: 60, a: "Negative.", k: "ok", why: "Homocystinuria mimics the habitus.", sec: "ddx" },
        { t: "FBN1 genetic test (referral)", tier: 3, tat: 120, a: "Pathogenic FBN1 variant.", k: "ok", why: "Positive in most with Marfan.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Does he meet the revised Ghent criteria?", sec: "invest",
        teach: "Revised Ghent (any one): aortic root dilation (Z ≥2) plus FBN1 variant, ectopia lentis, or systemic score ≥7; FBN1 variant plus ectopia lentis; family history plus ectopia lentis, root dilation, or systemic score ≥7. Not imaging the aorta in a tall teen with lens dislocation misses root dilation.",
        options: [
          { t: "Yes: aortic root Z ≥2 with ectopia lentis — Marfan syndrome", ok: true, why: "Root dilation plus ectopia lentis meets Ghent.", ref: "Merck 2026" },
          { t: "Just a tall, short-sighted boy", ok: false, harm: 25, pit: "no-echo", why: "Lens dislocation and root dilation define Marfan." },
          { t: "Homocystinuria", ok: false, harm: 10, why: "Urine homocystine is negative." },
          { t: "Hypermobile EDS", ok: false, harm: 10, why: "EDS does not cause ectopia lentis." }
        ] },
      { type: "choose", tag: "Medicine", q: "Which medicine to slow root dilation (NEML)?", sec: "manage",
        teach: "Beta-blocker (propranolol, atenolol) and/or ARB (losartan, irbesartan) at maximum tolerated dose for all adults; in children once the root is abnormal (Z ≥2). NEML: losartan 25/50 mg, propranolol 40 mg, bisoprolol; atenolol and irbesartan not listed.",
        options: [
          { t: "Losartan and/or propranolol (NEML), titrated to the maximum tolerated dose", ok: true, why: "Both slow root dilation; his Z-score is abnormal.", ref: "Merck 2026" },
          { t: "No medicine until the root reaches 5 cm", ok: false, harm: 20, why: "Treatment starts once Z ≥2." },
          { t: "Atenolol (not on NEML) only", ok: false, harm: 5, why: "Use available NEML options." },
          { t: "Aspirin", ok: false, harm: 10, why: "Not a root-protecting drug." }
        ] },
      { type: "choose", tag: "Sport", q: "He wants to join the weightlifting squad.", sec: "manage",
        teach: "Avoid peak-intensity exertion, heavy weightlifting (Valsalva) and collision/contact sports, especially with aortic dilation; shared decisions. Athletes with Marfan features need echo before contact or heavy-lift sport.",
        options: [
          { t: "Advise against heavy weightlifting and contact sport; find a safer activity together", ok: true, why: "Valsalva and peak exertion stress the dilated root.", ref: "Merck 2026" },
          { t: "Allow it: he is young and fit", ok: false, harm: 25, pit: "heavy-lift", why: "Heavy lifting stresses the aortic root." },
          { t: "Ban all exercise", ok: false, harm: 10, why: "Moderate activity is encouraged." },
          { t: "Allow it if he takes losartan", ok: false, harm: 20, pit: "heavy-lift", why: "Medicine does not make heavy lifting safe." }
        ] },
      { type: "choose", tag: "Surgery", q: "When is prophylactic aortic root replacement recommended in adults?", sec: "manage",
        teach: "Prophylactic aortic root replacement when diameter >5.0 cm (>4.5 cm with high-risk features, e.g. family history of dissection, rapid growth); PEARS external support is an option. Aortic surgery requires referral abroad.",
        options: [
          { t: "Above 5.0 cm, or above 4.5 cm with high-risk features such as his father's death", ok: true, why: "These are the adult thresholds.", ref: "Merck 2026" },
          { t: "Only after dissection", ok: false, harm: 25, why: "Prophylactic surgery prevents dissection." },
          { t: "At 3.5 cm", ok: false, harm: 10, why: "3.5 cm is too early for adult prophylactic surgery." },
          { t: "Never in Marfan", ok: false, harm: 20, why: "Root surgery is life-saving." }
        ] },
      { type: "choose", tag: "Family", multi: true, q: "What does his family need? Select all that apply.", sec: "followup",
        teach: "Genetic counselling; screen first-degree relatives; yearly echo, eye and skeletal review. Pregnancy in Marfan: counsel before conception; consider pre-pregnancy root repair; caesarean if >4.5 cm.",
        options: [
          { t: "Genetic counselling", ok: true, why: "Autosomal dominant: each child has a 50% chance.", ref: "Merck 2026" },
          { t: "Echo for siblings and the tall aunt", ok: true, why: "First-degree relatives need screening." },
          { t: "Yearly echo, eye and skeletal review for him", ok: true, why: "Root size guides treatment and surgery." },
          { t: "No follow-up once on medicine", ok: false, harm: 20, why: "The root can still enlarge." }
        ] },
      { type: "choose", tag: "Chest pain", q: "Two years later he has sudden tearing chest and back pain.", sec: "pearls",
        teach: "A tall young person with sudden tearing chest or back pain must be treated as aortic dissection until proven otherwise. Chest pain in Marfan treated as musculoskeletal misses dissection — urgent imaging.",
        options: [
          { t: "Treat as aortic dissection: urgent imaging and cardiothoracic referral", ok: true, why: "Dissection is the main cause of death in Marfan.", ref: "Merck 2026" },
          { t: "Muscle strain from sport: NSAID", ok: false, harm: 30, pit: "chest-msk", why: "This misses a lethal dissection." },
          { t: "Pneumothorax only", ok: false, harm: 15, why: "Tearing pain to the back means dissection until proven otherwise." },
          { t: "Review tomorrow", ok: false, harm: 30, pit: "chest-msk", why: "Dissection needs immediate imaging." }
        ] },
      { type: "choose", tag: "Vascular EDS", q: "A different patient: 24-year-old woman with thin translucent skin, easy bruising, and sudden severe abdominal pain.", sec: "scenarios",
        teach: "Young adult with bruising, thin skin and sudden abdominal pain: vascular EDS (COL3A1) — arterial or bowel rupture; urgent imaging and surgery with meticulous haemostasis. Life expectancy ~50 years.",
        options: [
          { t: "Suspect vascular EDS rupture: urgent imaging and surgery with meticulous haemostasis", ok: true, why: "Arterial or bowel rupture is life-threatening.", ref: "Merck 2026" },
          { t: "Gastritis: antacid", ok: false, harm: 25, why: "An arterial or bowel rupture would be missed." },
          { t: "Hypermobile EDS: physiotherapy", ok: false, harm: 20, pit: "hypermobile-eds", why: "Bruising and thin skin point to the vascular type." },
          { t: "Routine surgery without special planning", ok: false, harm: 20, why: "Tissues tear and bleed catastrophically." }
        ] },
      { type: "choose", tag: "Hypermobility", q: "A 19-year-old dancer is very flexible (Beighton 5) with no skin fragility or other features and asks if she has EDS.", sec: "pearls",
        teach: "Hypermobility is common in the general population — hypermobility alone is not EDS; use criteria. Calling every hypermobile person EDS causes over-diagnosis.",
        options: [
          { t: "Hypermobility alone is common and not EDS; assess against criteria", ok: true, why: "Over-diagnosis causes needless worry.", ref: "Merck 2026" },
          { t: "Yes: she has EDS", ok: false, harm: 15, pit: "hypermobile-eds", why: "Hypermobility alone is not EDS." },
          { t: "Vascular imaging every year", ok: false, harm: 10, why: "Not indicated without vascular features." },
          { t: "Stop dancing", ok: false, harm: 10, why: "There is no evidence that dancing harms simple hypermobility." }
        ] }
    ],
    debrief: "<ul><li>Tall teen + ectopia lentis + family sudden death → echo with aortic root Z-score; revised Ghent (root Z ≥2 + ectopia lentis = Marfan).</li><li>Losartan and/or propranolol (NEML) at maximum tolerated dose once Z ≥2.</li><li>No heavy weightlifting, peak exertion or contact sport with a dilated root.</li><li>Root replacement >5.0 cm (>4.5 cm with high-risk features); genetic counselling, screen relatives, yearly review; pre-pregnancy planning.</li><li>Tearing chest/back pain = dissection until proven otherwise. Bruising, thin skin and sudden abdominal pain = vascular EDS. Hypermobility alone is not EDS.</li></ul>"
  });

  /* ===================== 2. Syringomyelia: the cook who does not feel burns ===================== */
  add({
    id: "syrinx-cook-painless-burns", chapter: "syringomyelia-chiari", chapterTitle: "Syringomyelia and Chiari Malformation",
    title: "Burns he never felt", teaser: "A 25-year-old hotel cook has painless burns on both hands, wasting of the small hand muscles, and a headache when he coughs. A clinic called it carpal tunnel and leprosy was considered. The consultant tests the right sensations, scans the right length of spine, and sets honest expectations for surgery.", specialty: "Neurology / Neurosurgery", hue: 250, level: 3, diff: 5, band: 6,
    badge: "Test Pin and Cold", diagnosis: "Cervical syringomyelia with Chiari I malformation",
    patient: "Man, 25 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { BP: "120/76", Pulse: "70", Temp: "36.6 °C", Grip: "weak both hands" }, start: 75, target: 134,
    decay: { grace: 129, every: 15, drop: 2, why: "An expanding syrinx causes deficits that rarely recover." },
    objectives: [
      { t: "Recognise dissociated sensory loss", stages: [3, 4] },
      { t: "Image correctly and identify the cause", stages: [5] },
      { t: "Plan surgery and protect numb skin", stages: [6, 7] },
      { t: "Handle incidental Chiari and post-traumatic syrinx", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "touch-only", t: "Testing only light touch." },
      { id: "neck-mri", t: "MRI of the neck only." },
      { id: "carpal-label", t: "Calling hand wasting 'carpal tunnel'." },
      { id: "operate-incidental", t: "Operating on every incidental Chiari." }
    ],
    intro: "<p>A <b>25-year-old hotel cook</b> has <b>burns on both hands he did not feel</b>, <b>weak, wasted hand muscles</b>, and an <b>occipital headache when he coughs</b>. A clinic diagnosed <b>carpal tunnel syndrome</b>; leprosy was also considered.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Burns and cuts", a: "<b>Repeated painless burns from pots and the stove.</b>", k: "key", min: 1, why: "Painless burns are often the first sign of pain/temperature loss.", sec: "presentation" },
        { t: "Headache pattern", a: "<b>Back-of-head headache on coughing, sneezing or straining.</b>", k: "key", min: 1, why: "Typical Chiari headache.", sec: "presentation" },
        { t: "Skin patches, numb nerves", a: "No skin patches; no family leprosy contact.", k: "key", min: 1, why: "Leprosy causes patches and thickened nerves.", sec: "ddx" },
        { t: "Leg stiffness, swallowing", a: "Slight leg stiffness; swallowing normal.", k: "ok", min: 1, why: "Spastic legs come later; bulbar signs suggest syringobulbia.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pin and cold vs touch and vibration", a: "<b>Cape-like loss of pain and temperature over shoulders, arms and upper back; touch, vibration and position normal.</b>", k: "key", min: 1, why: "Dissociated sensory loss is the hallmark of a central cord syrinx.", sec: "presentation" },
        { t: "Hands and reflexes", a: "<b>Wasting and fasciculation of small hand muscles; arm reflexes reduced.</b>", k: "key", min: 1, why: "Anterior horn damage causes lower motor neurone signs.", sec: "presentation" },
        { t: "Legs and nerves", a: "Brisk knee reflexes; no thickened nerves.", k: "ok", min: 1, why: "Upper motor neurone signs in legs; no leprosy signs.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "MRI of the whole spinal cord and brain with gadolinium", tier: 3, tat: 120, a: "<b>Syrinx C3–T4; cerebellar tonsils 9 mm below the foramen magnum; no tumour.</b>", k: "key", why: "Shows the syrinx, Chiari descent and excludes tumour.", sec: "invest" },
        { t: "Nerve conduction for carpal tunnel", tier: 3, tat: 120, a: "Normal median sensory conduction.", k: "low", why: "Entrapment does not explain a cape distribution.", sec: "ddx" },
        { t: "MRI of the neck only, without contrast", tier: 3, tat: 120, a: "—", k: "harm", why: "Misses Chiari, tumour or a lower syrinx.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Sensation", q: "Why was the diagnosis missed?", sec: "pearls",
        teach: "Testing only light touch misses dissociated loss — test pin and temperature. A syrinx starts centrally, cutting crossing spinothalamic fibres (pain/temperature) while dorsal columns are spared: cape-like loss.",
        options: [
          { t: "Only light touch was tested; pain and temperature loss in a cape was missed", ok: true, why: "Dissociated loss needs pin and cold testing.", ref: "Merck 2025" },
          { t: "It cannot be found clinically", ok: false, harm: 10, why: "Pin and temperature testing reveals it." },
          { t: "Vibration testing is the key", ok: false, harm: 10, pit: "touch-only", why: "Vibration is spared in a syrinx." },
          { t: "Nothing was missed: it is carpal tunnel", ok: false, harm: 20, pit: "carpal-label", why: "Cape sensory loss is not a nerve territory." }
        ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "overview",
        teach: "Syringomyelia: fluid cavity in the cord, usually cervical; ≥ half with craniocervical anomalies (Chiari). Chiari I: tonsils ≥ about 5 mm below the foramen magnum; cough headache.",
        options: [
          { t: "Cervical syringomyelia with Chiari I malformation", ok: true, why: "Cape loss, hand wasting, cough headache, syrinx and tonsillar descent.", ref: "Merck 2025" },
          { t: "Leprosy neuropathy", ok: false, harm: 15, why: "No patches or thick nerves; cape distribution." },
          { t: "Motor neurone disease", ok: false, harm: 15, why: "Motor neurone disease has no sensory loss, but he has a cape of loss." },
          { t: "Bilateral carpal tunnel", ok: false, harm: 20, pit: "carpal-label", why: "Nerve conduction is normal and the pattern is central." }
        ] },
      { type: "choose", tag: "Imaging", q: "Why scan the whole cord and brain with contrast?", sec: "invest",
        teach: "MRI of the entire spinal cord and brain with gadolinium shows the cavity, Chiari descent, hydrocephalus and any tumour (~1/3 of cord tumours develop a syrinx). Neck-only MRI misses these.",
        options: [
          { t: "To find Chiari, hydrocephalus, a tumour or a lower syrinx", ok: true, why: "The cause determines treatment.", ref: "Merck 2025" },
          { t: "Neck MRI is enough", ok: false, harm: 15, pit: "neck-mri", why: "The cause may lie above or below." },
          { t: "Contrast is never needed", ok: false, harm: 10, why: "Gadolinium shows tumours." },
          { t: "CT is equivalent", ok: false, harm: 10, why: "MRI is required; CT does not show the cord cavity well." }
        ] },
      { type: "choose", tag: "Surgery", q: "What treatment, and what can he expect?", sec: "manage",
        teach: "Posterior fossa (foramen magnum) decompression ± duraplasty — the only useful treatment for symptomatic syrinx/Chiari; stops progression in most but rarely reverses severe deficits; some need repeat surgery. Neurosurgery at the national referral hospital.",
        options: [
          { t: "Neurosurgical decompression to halt progression; existing deficits may not recover", ok: true, why: "Honest expectations: it halts more than it reverses.", ref: "Merck 2025" },
          { t: "Surgery will restore full hand strength", ok: false, harm: 15, why: "Severe deficits rarely reverse." },
          { t: "Medicines will shrink the syrinx", ok: false, harm: 15, why: "No medicine shrinks a syrinx." },
          { t: "Carpal tunnel release", ok: false, harm: 20, pit: "carpal-label", why: "Carpal tunnel release is the wrong operation for a syrinx." }
        ] },
      { type: "choose", tag: "Skin", multi: true, q: "What else does he need as a cook? Select all that apply.", sec: "manage",
        teach: "Protect numb skin: check hands for burns and cuts, care with hot water and stoves. Neuropathic pain: gabapentin or amitriptyline. Follow up with examination and repeat MRI.",
        options: [
          { t: "Daily checks of hands for burns and cuts", ok: true, why: "He cannot feel burns or cuts, so he must look for them.", ref: "Chapter" },
          { t: "Protective gloves and care with hot pots and stoves", ok: true, why: "Prevents burns he will not feel." },
          { t: "Follow-up examination and repeat MRI", ok: true, why: "Syrinx recurrence is possible after surgery." },
          { t: "Test water temperature with his hands", ok: false, harm: 15, why: "He cannot feel temperature." }
        ] },
      { type: "choose", tag: "Incidental", q: "A different patient has an incidental Chiari I on MRI and no symptoms.", sec: "scenarios",
        teach: "Incidental Chiari I, no symptoms: explain; check-ups and repeat imaging; no surgery. Operating on every incidental Chiari leads to unneeded surgery.",
        options: [
          { t: "Explain; observe with check-ups and repeat imaging", ok: true, why: "Asymptomatic Chiari does not need surgery.", ref: "NINDS" },
          { t: "Decompress now", ok: false, harm: 20, pit: "operate-incidental", why: "Decompressing an asymptomatic Chiari is unneeded surgery." },
          { t: "Ignore and never review", ok: false, harm: 10, why: "Check-ups and repeat imaging are advised." },
          { t: "Start steroids", ok: false, harm: 10, why: "Steroids have no role in Chiari malformation." }
        ] },
      { type: "choose", tag: "After injury", q: "A paraplegic man 5 years after spinal injury now has numbness rising into his arms.", sec: "scenarios",
        teach: "After spinal cord injury: new pain or rising sensory level → post-traumatic syrinx — MRI.",
        options: [
          { t: "Suspect a post-traumatic syrinx: MRI", ok: true, why: "A rising level after injury suggests a syrinx.", ref: "Merck 2025" },
          { t: "Expected after paraplegia", ok: false, harm: 20, why: "New ascending deficit is not expected." },
          { t: "Carpal tunnel", ok: false, harm: 15, pit: "carpal-label", why: "The pattern is ascending, not a nerve territory." },
          { t: "Increase analgesia only", ok: false, harm: 15, why: "A rising sensory level needs MRI to find the cause." }
        ] }
    ],
    debrief: "<ul><li>Painless burns + wasted hands + cape-like pain/temperature loss with touch/vibration spared = central cord syrinx. Test pin and cold, not just touch.</li><li>Cough headache = Chiari. MRI whole cord + brain with gadolinium (Chiari, tumour, hydrocephalus).</li><li>Decompression halts progression in most but rarely reverses severe deficits.</li><li>Protect numb skin: gloves, daily checks, no testing water with the hands; follow-up MRI.</li><li>Incidental asymptomatic Chiari: observe. New rising level after cord injury: post-traumatic syrinx.</li></ul>"
  });

  /* ===================== 3. Vomiting: gastroparesis, cyclic vomiting — and the hot showers ===================== */
  add({
    id: "gastroparesis-t1dm-swinging-glucose", chapter: "gastroparesis", chapterTitle: "Gastroparesis and Cyclic Vomiting",
    title: "Vomiting yesterday's dinner", teaser: "A 32-year-old with type 1 diabetes for 20 years vomits food eaten hours earlier, feels full after a few mouthfuls, and has hypos after his pre-meal insulin. Gastric emptying scans are not available in Bhutan. The consultant excludes the dangerous causes, makes an honest provisional diagnosis, uses metoclopramide safely — and then meets a young man whose vomiting stops in a hot shower.", specialty: "Gastroenterology / Endocrinology", hue: 90, level: 3, diff: 5, band: 6,
    badge: "Endoscopy First", diagnosis: "Diabetic gastroparesis (provisional, after normal endoscopy)",
    patient: "Man, 32 years, 52 kg", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { BP: "104/68 (lying), 86/58 (standing)", Pulse: "98", Glucose: "3.4–18 mmol/L", Weight: "−6 kg" }, start: 70, target: 134,
    decay: { grace: 129, every: 15, drop: 2, why: "Vomiting, weight loss and erratic glucose worsen daily." },
    objectives: [
      { t: "Exclude dangerous causes before labelling gastroparesis", stages: [3, 4] },
      { t: "Treat with diet, glucose timing and safe prokinetics", stages: [5, 6, 7] },
      { t: "Recognise cannabinoid hyperemesis and CVS", stages: [8, 9] },
      { t: "Avoid long-term metoclopramide harm", stages: [10] }
    ],
    pitfalls: [
      { id: "no-endoscopy", t: "Diagnosing gastroparesis without endoscopy." },
      { id: "metoclo-years", t: "Metoclopramide for years." },
      { id: "no-cannabis", t: "Not asking about cannabis." },
      { id: "dka-missed", t: "Missing DKA in a vomiting type 1 diabetic." }
    ],
    intro: "<p>A <b>32-year-old with type 1 diabetes for 20 years</b> has <b>6 months of nausea and vomiting</b> of <b>food eaten hours earlier</b>, early fullness and bloating. He has had <b>hypos 1–2 hours after pre-meal insulin</b> and high sugars later. He has lost 6 kg.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Vomitus and pattern", a: "<b>Partly digested food from hours earlier; daily, worse after meals.</b>", k: "key", min: 1, why: "Typical of gastroparesis.", sec: "presentation" },
        { t: "Glucose pattern", a: "<b>Hypo soon after insulin, then high later.</b>", k: "key", min: 1, why: "Food arrives late, mismatching insulin.", sec: "populations" },
        { t: "Alarm features: bleeding, dysphagia, anaemia", a: "None.", k: "key", min: 1, why: "Alarm features demand endoscopy for ulcer or cancer.", sec: "ddx" },
        { t: "Opioids, cannabis, other complications", a: "No opioids or cannabis; neuropathy and retinopathy.", k: "ok", min: 1, why: "Drugs slow emptying; other complications support autonomic neuropathy.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Hydration and abdomen", a: "<b>Dry; succussion splash; no distension or visible peristalsis.</b>", k: "key", min: 1, why: "Succussion splash means retained gastric content.", sec: "presentation" },
        { t: "Diabetes complications", a: "Peripheral neuropathy; postural BP drop; retinopathy.", k: "ok", min: 1, why: "Autonomic neuropathy goes with gastroparesis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Capillary ketones, glucose, electrolytes, creatinine, calcium, TSH, FBC", tier: 2, tat: 30, a: "<b>Ketones negative</b>; K 3.2; creatinine mildly raised; calcium, TSH normal.", k: "key", why: "Excludes DKA and metabolic causes; vomiting causes low potassium.", sec: "invest" },
        { t: "Upper GI endoscopy", tier: 3, tat: 120, a: "<b>Retained food; no obstruction, ulcer or tumour.</b>", k: "key", why: "Endoscopy is mandatory to exclude obstruction.", sec: "invest" },
        { t: "Gastric emptying scintigraphy", tier: 3, tat: 120, a: "Not available in Bhutan.", k: "low", why: "Needed for a firm diagnosis but requires referral.", sec: "glance" }
      ] },
      { type: "choose", tag: "First", q: "He vomits with a glucose of 18. What must be excluded first?", sec: "scenarios",
        teach: "Type 1 diabetic with vomiting and swinging glucose: check ketones (DKA first); then gastroparesis work-up. Also exclude pregnancy (in women), drugs, uraemia, hypercalcaemia.",
        options: [
          { t: "DKA: check ketones before anything else", ok: true, why: "DKA is an emergency that also causes vomiting.", ref: "Chapter" },
          { t: "Assume gastroparesis", ok: false, harm: 20, pit: "dka-missed", why: "DKA must be excluded first." },
          { t: "Give metoclopramide and send home", ok: false, harm: 20, pit: "dka-missed", why: "Sending him home could miss diabetic ketoacidosis." },
          { t: "Stop his insulin because he is not eating", ok: false, harm: 30, why: "Stopping insulin in type 1 diabetes causes DKA." }
        ] },
      { type: "choose", tag: "Diagnosis", q: "Endoscopy shows retained food and no obstruction; no scintigraphy in Bhutan.", sec: "conflicts",
        teach: "Gastroparesis needs endoscopy (no obstruction) plus an abnormal gastric emptying test (UEG). In Bhutan, diagnose provisionally after normal endoscopy, say so honestly in the notes, and refer if severe. Diagnosing without endoscopy misses obstruction or cancer.",
        options: [
          { t: "Provisional diabetic gastroparesis, documented as such; refer for emptying study if severe", ok: true, why: "Honest provisional diagnosis after endoscopy.", ref: "UEG 2021" },
          { t: "Firm diagnosis without any tests", ok: false, harm: 20, pit: "no-endoscopy", why: "Endoscopy is mandatory to exclude obstruction or cancer." },
          { t: "Gastric cancer", ok: false, harm: 10, why: "Endoscopy shows no tumour." },
          { t: "Psychological vomiting", ok: false, harm: 15, why: "Retained food and neuropathy point to gastroparesis." }
        ] },
      { type: "choose", tag: "Diet and insulin", multi: true, q: "What are the first-line measures? Select all that apply.", sec: "manage",
        teach: "Small frequent meals; small-particle (soft, minced) diet (RCT benefit in diabetic gastroparesis); low fat and low fibre; liquids if solids fail. Improve glucose control; review insulin timing (food arrives late). Correct potassium.",
        options: [
          { t: "Small frequent soft, small-particle, low-fat, low-fibre meals", ok: true, why: "Small-particle diet reduced symptoms in an RCT.", ref: "UEG 2021" },
          { t: "Adjust insulin timing to when food actually empties", ok: true, why: "Prevents early hypos and late highs." },
          { t: "Correct potassium and fluids", ok: true, why: "Vomiting caused hypokalaemia and dehydration." },
          { t: "Three large high-fibre meals", ok: false, harm: 15, why: "Large fibrous meals worsen retention." }
        ] },
      { type: "choose", tag: "Prokinetic", q: "Which prokinetic, and how long?", sec: "drugs",
        teach: "Metoclopramide (NEML 10 mg) — lowest effective dose, review before 12 weeks (black box beyond 12 weeks: tardive dyskinesia). Erythromycin (motilin agonist) loses effect with time. Domperidone not on NEML (QTc).",
        options: [
          { t: "Metoclopramide 10 mg at the lowest effective dose, reviewed before 12 weeks", ok: true, why: "Effective, available, with a time limit for safety.", ref: "UEG 2021" },
          { t: "Metoclopramide 100 mg", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "Metoclopramide indefinitely", ok: false, harm: 20, pit: "metoclo-years", why: "Long use risks permanent tardive dyskinesia." },
          { t: "Erythromycin long term as the main drug", ok: false, harm: 10, why: "It loses effect and drives resistance." }
        ] },
      { type: "choose", tag: "Nutrition", q: "Despite treatment he keeps losing weight and vomiting.", sec: "manage",
        teach: "Nutrition: dietitian; enteral (jejunal) or parenteral nutrition if severe weight loss or intractable vomiting. Specialist options (pyloric treatments, gastric stimulation) have limited evidence.",
        options: [
          { t: "Dietitian and jejunal feeding referral for severe weight loss", ok: true, why: "Jejunal feeding bypasses the stomach.", ref: "UEG 2021" },
          { t: "Nasogastric feeding into the stomach", ok: false, harm: 10, why: "The stomach does not empty." },
          { t: "Accept weight loss", ok: false, harm: 20, why: "Malnutrition is dangerous." },
          { t: "Increase metoclopramide beyond 12 weeks", ok: false, harm: 20, pit: "metoclo-years", why: "Risks tardive dyskinesia." }
        ] },
      { type: "choose", tag: "Hot showers", q: "A different man, 24, has monthly vomiting attacks, well in between, relieved by long hot showers.", sec: "scenarios",
        teach: "Cannabinoid hyperemesis: cyclic vomiting in chronic cannabis users; relieved by hot baths; resolves only after stopping cannabis. Ask every patient with cyclic vomiting about cannabis.",
        options: [
          { t: "Ask about cannabis: hot-shower relief suggests cannabinoid hyperemesis; stopping is the cure", ok: true, why: "Only stopping cannabis cures it.", ref: "Merck 2026" },
          { t: "Gastroparesis: metoclopramide long term", ok: false, harm: 15, why: "Attacks with well periods are not gastroparesis." },
          { t: "Repeated admissions with antiemetics only", ok: false, harm: 20, pit: "no-cannabis", why: "Missing the cause means repeated admissions." },
          { t: "Psychiatric referral only", ok: false, harm: 10, why: "The cause is cannabis, and stopping it is the cure." }
        ] },
      { type: "choose", tag: "CVS", q: "A child has her fourth admission this year with stereotyped vomiting attacks; no cannabis. What prevents attacks?", sec: "manage",
        teach: "Moderate–severe CVS (≥4 attacks a year, attacks >2 days, admissions): amitriptyline prophylaxis (ECG at baseline and during titration); abortive ondansetron at onset; attack: IV fluids with dextrose, antiemetic, sedation.",
        options: [
          { t: "Amitriptyline prophylaxis with ECG monitoring, plus an ondansetron rescue plan", ok: true, why: "Moderate–severe CVS warrants prophylaxis.", ref: "ANMS 2019" },
          { t: "Amitriptyline without an ECG", ok: false, harm: 20, why: "ECG is needed at baseline and during titration." },
          { t: "No prevention: treat each attack", ok: false, harm: 15, why: "Four admissions a year is moderate–severe." },
          { t: "Daily metoclopramide for years", ok: false, harm: 20, pit: "metoclo-years", why: "Years of metoclopramide risk permanent tardive dyskinesia." }
        ] },
      { type: "choose", tag: "Lip-smacking", q: "Months later, our diabetic patient (still on metoclopramide for 6 months) develops lip-smacking movements.", sec: "scenarios",
        teach: "On metoclopramide for 6 months, new lip-smacking: tardive dyskinesia — stop metoclopramide, neurology. Can be permanent; review by 12 weeks to prevent.",
        options: [
          { t: "Tardive dyskinesia: stop metoclopramide and refer to neurology", ok: true, why: "Long metoclopramide use causes tardive dyskinesia.", ref: "UEG 2021" },
          { t: "Increase the dose", ok: false, harm: 25, pit: "metoclo-years", why: "This worsens tardive dyskinesia." },
          { t: "A habit: ignore it", ok: false, harm: 20, why: "Tardive dyskinesia can become permanent if the drug continues." },
          { t: "Add another dopamine blocker", ok: false, harm: 20, why: "This worsens the movement disorder." }
        ] }
    ],
    debrief: "<ul><li>Vomiting in type 1 diabetes: ketones first (DKA). Exclude pregnancy, drugs, uraemia, calcium.</li><li>Endoscopy is mandatory; gastroparesis needs an abnormal emptying test — in Bhutan document a provisional diagnosis honestly.</li><li>Small frequent small-particle meals, insulin timing, potassium; metoclopramide 10 mg lowest dose, review before 12 weeks; jejunal feeding if severe.</li><li>Vomiting attacks relieved by hot showers → cannabis; stopping cures it. Moderate–severe CVS: amitriptyline with ECG + ondansetron rescue.</li><li>Lip-smacking on long metoclopramide = tardive dyskinesia: stop it.</li></ul>"
  });

  /* ===================== 4. Mycetoma: the 'tumour' on a farmer's foot ===================== */
  add({
    id: "mycetoma-farmer-foot-grains", chapter: "mycetoma-sporotrichosis", chapterTitle: "Mycetoma (Madura Foot) & Sporotrichosis",
    title: "A painless foot with black grains", teaser: "A 38-year-old farmer who works barefoot has a slowly swelling, painless right foot with many weeping holes. A surgeon wants to excise the 'tumour'. The consultant looks at what is coming out of the holes, separates fungus from bacteria, and commits him to a year of treatment — then meets a gardener with nodules marching up her arm.", specialty: "Infectious Diseases / Dermatology", hue: 70, level: 3, diff: 5, band: 6,
    badge: "Look at the Grains", diagnosis: "Eumycetoma (Madurella) of the right foot",
    patient: "Man, 38 years", setting: "National referral hospital, Thimphu (JDWNRH), referred from Sarpang",
    vitals: { Temp: "36.9 °C", Pulse: "78", BP: "124/80", Foot: "swollen, 7 sinuses" }, start: 75, target: 134,
    decay: { grace: 129, every: 15, drop: 2, why: "Mycetoma invades fascia and bone over time." },
    objectives: [
      { t: "Recognise mycetoma and avoid blind excision", stages: [3, 4] },
      { t: "Separate fungal from bacterial mycetoma", stages: [5] },
      { t: "Commit to a long, safe treatment course", stages: [6, 7] },
      { t: "Recognise and treat sporotrichosis", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "excise-tumour", t: "Calling mycetoma a 'tumour' and excising without diagnosis." },
      { id: "short-course", t: "Short courses." },
      { id: "antibiotics-eumycetoma", t: "Treating eumycetoma with antibiotics alone." },
      { id: "azole-pregnancy", t: "Itraconazole in pregnancy." }
    ],
    intro: "<p>A <b>38-year-old farmer</b> who works <b>barefoot</b> in the fields has a <b>painless swelling of the right foot</b> for 3 years. It now has <b>several holes discharging pus with small black granules</b>. A surgeon has offered to excise the 'tumour'.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Injury and occupation", a: "<b>Thorn prick 4 years ago; works barefoot; spent years farming near the Indian border.</b>", k: "key", min: 1, why: "Implantation through minor injury; India is in the mycetoma belt.", sec: "overview" },
        { t: "Pain and discharge", a: "<b>Painless; discharge with black grains.</b>", k: "key", min: 1, why: "Painless swelling, sinuses and grains are the triad.", sec: "presentation" },
        { t: "Fever", a: "Occasional, with redness.", k: "ok", min: 1, why: "Secondary bacterial infection is common.", sec: "complications" },
        { t: "Pregnancy (household), liver disease", a: "No liver disease.", k: "ok", min: 1, why: "Relevant before itraconazole.", sec: "invest" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Foot", a: "<b>Firm painless swelling; 7 sinuses; black grains in the discharge.</b>", k: "key", min: 1, why: "Black grains usually mean fungal (Madurella).", sec: "presentation" },
        { t: "Nodes and other limbs", a: "No nodes; no lymphangitic nodules.", k: "ok", min: 1, why: "Mycetoma spreads locally, not along lymphatics.", sec: "overview" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Grain examination: KOH, Gram, Ziehl-Neelsen", tier: 2, tat: 60, a: "<b>Fungal hyphae in black grains.</b>", k: "key", why: "Stains separate fungal from bacterial grains.", sec: "invest" },
        { t: "Deep biopsy and culture (or FNA)", tier: 3, tat: 120, a: "<b>Madurella mycetomatis.</b>", k: "key", why: "Definitive identification.", sec: "invest" },
        { t: "Foot X-ray", tier: 2, tat: 30, a: "Early bone erosion of the metatarsals.", k: "key", why: "Shows bone involvement.", sec: "invest" },
        { t: "LFTs", tier: 2, tat: 60, a: "Normal.", k: "ok", why: "Baseline before itraconazole.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is this?", sec: "glance",
        teach: "Mycetoma: painless swelling, multiple sinuses, discharge with grains, after thorn injury, usually the foot. Actinomycetoma (bacteria) needs antibiotics; eumycetoma (fungi) needs antifungal plus surgery.",
        options: [
          { t: "Mycetoma (Madura foot)", ok: true, why: "Painless swelling, sinuses and grains after a thorn injury.", ref: "WHO 2022" },
          { t: "Soft-tissue tumour: excise", ok: false, harm: 25, pit: "excise-tumour", why: "Excision without diagnosis spreads disease and misses treatment." },
          { t: "Bacterial osteomyelitis", ok: false, harm: 10, why: "Painless with grains; no fever." },
          { t: "Kaposi sarcoma", ok: false, harm: 10, why: "No sinuses or grains in Kaposi sarcoma." }
        ] },
      { type: "choose", tag: "Excision", q: "The surgeon wants to excise it today.", sec: "pearls",
        teach: "Calling mycetoma a 'tumour' and excising without diagnosis gives wrong treatment and spread. Grains, biopsy and culture first. In eumycetoma, surgery follows about 6 months of itraconazole.",
        options: [
          { t: "Not yet: identify the organism first; surgery comes after antifungal treatment", ok: true, why: "Blind excision spreads disease.", ref: "Hoekstra 2026" },
          { t: "Excise widely now", ok: false, harm: 25, pit: "excise-tumour", why: "Wrong without a diagnosis." },
          { t: "Amputate now", ok: false, harm: 30, why: "Amputation is only for advanced disease." },
          { t: "Drain the sinuses only", ok: false, harm: 15, why: "This does not treat the infection." }
        ] },
      { type: "choose", tag: "Fungus or bacteria", q: "Black grains with hyphae. Why does this matter?", sec: "presentation",
        teach: "Black grains — usually fungal (Madurella); red — Actinomadura pelletieri; white/yellow — several organisms. Treating eumycetoma with antibiotics alone leaves the fungus untouched.",
        options: [
          { t: "Fungal (eumycetoma) needs antifungal plus surgery, not antibiotics", ok: true, why: "Treatment differs completely.", ref: "Hoekstra 2026" },
          { t: "Treat with co-trimoxazole", ok: false, harm: 20, pit: "antibiotics-eumycetoma", why: "Antibiotics do not kill fungi." },
          { t: "Colour does not matter", ok: false, harm: 10, why: "Colour guides the organism." },
          { t: "Antituberculous treatment", ok: false, harm: 15, why: "This is mycetoma, not tuberculosis." }
        ] },
      { type: "choose", tag: "Regimen", q: "What is the treatment for eumycetoma? (Itraconazole is not on the NEML.)", sec: "manage",
        teach: "Eumycetoma: itraconazole about 6 months, then surgical excision, then ≥6 more months (Hoekstra); Merck: at least 12 months in total. Monitor liver tests; avoid in pregnancy. Referral needed.",
        options: [
          { t: "Itraconazole (arranged via referral) about 6 months, then surgery, then 6+ more months, with LFTs", ok: true, why: "Combined long antifungal and surgery is needed.", ref: "Hoekstra 2026" },
          { t: "Itraconazole for 2 weeks", ok: false, harm: 25, pit: "short-course", why: "Two weeks is far too short; mycetoma relapses after short courses." },
          { t: "Fluconazole for a month", ok: false, harm: 20, pit: "short-course", why: "Short and less effective." },
          { t: "Surgery alone", ok: false, harm: 15, why: "Surgery without antifungal relapses." }
        ] },
      { type: "choose", tag: "Adherence", q: "At 2 months he feels better and wants to stop.", sec: "scenarios",
        teach: "Mycetoma patient stopped tablets after 2 months, lesion back: restart; explain long course; adherence support. Short or interrupted courses relapse.",
        options: [
          { t: "Explain why months to a year are needed; adherence support", ok: true, why: "Stopping early causes relapse.", ref: "Chapter" },
          { t: "Stop: he is better", ok: false, harm: 25, pit: "short-course", why: "Relapse follows short courses." },
          { t: "Switch to antibiotics", ok: false, harm: 20, pit: "antibiotics-eumycetoma", why: "A fungal mycetoma needs antifungal treatment, not antibiotics." },
          { t: "Reduce to weekly doses", ok: false, harm: 15, why: "Weekly under-dosing fails and invites relapse." }
        ] },
      { type: "choose", tag: "Sporotrichosis", q: "A different patient: a gardener has nodules spreading up her arm from a thorn-prick ulcer on her hand; no fever.", sec: "scenarios",
        teach: "Sporotrichosis: papule/nodule at a scratch that ulcerates, then nodules along lymphatics; no fever. Culture of tissue. Lymphocutaneous: itraconazole 200 mg once daily until 2–4 weeks after healing, usually 3–6 months. Fluconazole 400–800 mg only if others not tolerated. Culture also excludes NTM and Nocardia.",
        options: [
          { t: "Sporotrichosis: culture, then itraconazole 200 mg daily until 2–4 weeks after healing (3–6 months)", ok: true, why: "Lymphatic spread after a thorn prick is classic.", ref: "IDSA 2007" },
          { t: "Cellulitis: 5 days of antibiotics", ok: false, harm: 15, why: "Nodular lymphatic spread without fever is not cellulitis." },
          { t: "Itraconazole 2000 mg daily", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "Excise each nodule", ok: false, harm: 15, why: "Antifungal treatment is needed." }
        ] },
      { type: "choose", tag: "Pregnancy", q: "She is 14 weeks pregnant.", sec: "populations",
        teach: "Pregnancy: avoid itraconazole/azoles; local heat (hyperthermia) for skin disease; amphotericin B if severe.",
        options: [
          { t: "Avoid azoles; local heat for skin disease; amphotericin B only if severe", ok: true, why: "Azoles carry fetal risk, so safer options are used in pregnancy.", ref: "IDSA 2007" },
          { t: "Itraconazole as usual", ok: false, harm: 25, pit: "azole-pregnancy", why: "Azoles are avoided in pregnancy." },
          { t: "Fluconazole high dose", ok: false, harm: 25, pit: "azole-pregnancy", why: "Fluconazole is also an azole and is avoided in pregnancy." },
          { t: "No treatment ever", ok: false, harm: 10, why: "Local heat is a safe option." }
        ] }
    ],
    debrief: "<ul><li>Painless foot swelling + sinuses + grains after thorn injury = mycetoma (India is in the belt). Never excise as a 'tumour' before diagnosis.</li><li>Grain stains, FNA/biopsy and culture; X-ray for bone. Black grains = usually fungal.</li><li>Eumycetoma: itraconazole ~6 months → surgery → ≥6 more months (≥12 total), LFTs. Actinomycetoma: co-trimoxazole-based combinations. Short courses relapse.</li><li>Nodules up the arm after a thorn = sporotrichosis: culture; itraconazole 200 mg daily until 2–4 weeks after healing.</li><li>Pregnancy: no azoles — local heat; amphotericin if severe.</li></ul>"
  });

  /* ===================== 5. Low testosterone: confirm, classify — and never block fertility ===================== */
  add({
    id: "hypogon-gym-wants-baby", chapter: "male-hypogonadism", chapterTitle: "Male hypogonadism (low testosterone)",
    title: "Tired, low libido — and trying for a baby", teaser: "A 30-year-old man has low libido and tiredness. A clinic measured testosterone once, at 4 pm after a flu, and wants to start injections. He and his wife have been trying for a baby for a year. The consultant confirms the result properly, classifies it, finds the cause — and keeps testosterone away from a man who wants children.", specialty: "Endocrinology / Andrology", hue: 190, level: 3, diff: 5, band: 6,
    badge: "Ask About Fertility First", diagnosis: "Secondary hypogonadism from a prolactinoma",
    patient: "Man, 30 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { BP: "126/80", Pulse: "72", BMI: "26", Fields: "mild bitemporal loss" }, start: 75, target: 136,
    decay: { grace: 131, every: 15, drop: 2, why: "A growing pituitary tumour threatens vision and fertility." },
    objectives: [
      { t: "Confirm low testosterone properly", stages: [3] },
      { t: "Classify the hypogonadism", stages: [5, 7] },
      { t: "Protect fertility and treat the cause", stages: [4, 6] },
      { t: "Manage testosterone safely when it is used", stages: [8] }
    ],
    pitfalls: [
      { id: "one-sample", t: "Diagnosing on one afternoon sample." },
      { id: "no-lh", t: "Not measuring LH/FSH." },
      { id: "trt-fertility", t: "Testosterone for a man trying to conceive." },
      { id: "hct-ignored", t: "Ignoring haematocrit on testosterone." }
    ],
    intro: "<p>A <b>30-year-old man</b> has <b>low libido, fewer morning erections and tiredness</b>. A clinic found <b>testosterone 6 nmol/L</b> on a sample taken at <b>4 pm, a week after flu</b>, and offered injections. He and his wife have been <b>trying for a baby for a year</b>. He has had <b>headaches</b>.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Fertility plans", a: "<b>Trying to conceive for a year.</b>", k: "key", min: 1, why: "Testosterone would stop sperm production.", sec: "glance" },
        { t: "Headache, vision, galactorrhoea", a: "<b>Headaches; bumps into door frames; occasional milky nipple discharge.</b>", k: "key", min: 1, why: "Suggests a pituitary tumour and high prolactin.", sec: "presentation" },
        { t: "Drugs, anabolic steroids, alcohol, opioids", a: "None; no gym steroids.", k: "key", min: 1, why: "Common reversible causes.", sec: "overview" },
        { t: "Sense of smell, puberty", a: "Normal smell; normal puberty.", k: "ok", min: 1, why: "Anosmia suggests Kallmann.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Visual fields", a: "<b>Mild bitemporal field loss.</b>", k: "key", min: 1, why: "Suggests a pituitary mass pressing on the chiasm.", sec: "presentation" },
        { t: "Testes, body hair, breasts", a: "Testes soft, normal size; slight gynaecomastia.", k: "ok", min: 1, why: "Small firm testes would suggest Klinefelter.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Repeat morning (before 10 am) total testosterone, ≥4 weeks after illness", tier: 2, tat: 60, a: "<b>7.2 nmol/L, and 6.9 on a second morning.</b>", k: "key", why: "Two low morning samples confirm deficiency.", sec: "invest" },
        { t: "LH, FSH", tier: 2, tat: 60, a: "<b>Low-normal LH and FSH.</b>", k: "key", why: "Low/normal gonadotropins mean secondary hypogonadism.", sec: "invest" },
        { t: "Prolactin, ferritin, TSH/FT4, cortisol", tier: 2, tat: 60, a: "<b>Prolactin 180 ng/mL</b>; ferritin normal; TSH, cortisol normal.", k: "key", why: "Looks for prolactinoma, haemochromatosis and other pituitary loss.", sec: "invest" },
        { t: "Pituitary MRI", tier: 3, tat: 120, a: "<b>1.4 cm pituitary macroadenoma.</b>", k: "key", why: "Indicated with high prolactin, low testosterone and field loss.", sec: "invest" },
        { t: "Semen analysis", tier: 2, tat: 60, a: "Low sperm count.", k: "ok", why: "Fertility is a concern.", sec: "invest" }
      ] },
      { type: "choose", tag: "One result", q: "The clinic's single 4 pm result after flu — is that enough?", sec: "scenarios",
        teach: "Diagnose only with symptoms + low morning (before 10 am) total testosterone on two occasions (<10.4 nmol/L), at least 4 weeks after acute illness. A 4 pm sample after flu: repeat a morning sample 4+ weeks later.",
        options: [
          { t: "No: repeat two morning samples at least 4 weeks after the illness", ok: true, why: "Testosterone peaks in the morning and falls with illness.", ref: "Merck" },
          { t: "Yes: start testosterone now", ok: false, harm: 25, pit: "one-sample", why: "One afternoon post-illness sample over-diagnoses." },
          { t: "Repeat in the afternoon", ok: false, harm: 10, pit: "one-sample", why: "Samples must be in the morning." },
          { t: "Free testosterone analogue assay only", ok: false, harm: 10, why: "Analogue free assays are often inaccurate." }
        ] },
      { type: "choose", tag: "Fertility", q: "Why must he not receive testosterone?", sec: "glance",
        teach: "Never give testosterone to a man who wants children — exogenous testosterone suppresses LH and FSH, so sperm production stops. Fertility wanted in secondary hypogonadism: hCG ± FSH, adjusted on semen analysis.",
        options: [
          { t: "Testosterone suppresses LH/FSH and stops sperm production", ok: true, why: "It would make him infertile.", ref: "Merck" },
          { t: "Testosterone improves fertility", ok: false, harm: 30, pit: "trt-fertility", why: "Exogenous testosterone causes azoospermia." },
          { t: "Testosterone is fine at low dose", ok: false, harm: 25, pit: "trt-fertility", why: "Any exogenous testosterone suppresses sperm." },
          { t: "Only an issue over age 40", ok: false, harm: 20, pit: "trt-fertility", why: "Testosterone suppresses sperm production at any age." }
        ] },
      { type: "choose", tag: "Classify", q: "Low testosterone with low-normal LH/FSH. What next?", sec: "invest",
        teach: "High LH/FSH = primary (testes); low/normal = secondary (pituitary) → prolactin, iron studies, other pituitary tests, ± MRI (secondary + age <60 without cause, testosterone <6.94 nmol/L, prolactin >20 ng/mL, headache/visual symptoms). Not measuring LH/FSH misses pituitary tumours.",
        options: [
          { t: "Secondary hypogonadism: prolactin, iron studies, other pituitary hormones and MRI", ok: true, why: "Low/normal LH with high prolactin and field loss points to the pituitary.", ref: "Merck" },
          { t: "Primary: karyotype", ok: false, harm: 10, why: "LH and FSH are not high, so this is not primary failure." },
          { t: "No classification needed", ok: false, harm: 20, pit: "no-lh", why: "A pituitary tumour would be missed." },
          { t: "Treat as ageing", ok: false, harm: 15, why: "He is 30 with a cause to find." }
        ] },
      { type: "choose", tag: "Cause", q: "Prolactin 180 ng/mL and a 1.4 cm adenoma with field loss.", sec: "manage",
        teach: "Low T, low LH, high prolactin with headaches: pituitary MRI — prolactinoma likely. Treat reversible causes: treat hyperprolactinaemia (see pituitary disorders). Endocrinology follow-up for other hormones.",
        options: [
          { t: "Prolactinoma: endocrinology to treat the prolactin, with visual-field follow-up", ok: true, why: "Treating the prolactinoma restores the axis.", ref: "Merck" },
          { t: "Testosterone injections only", ok: false, harm: 25, pit: "trt-fertility", why: "Ignores the tumour and blocks fertility." },
          { t: "Ignore the prolactin", ok: false, harm: 25, why: "The tumour threatens vision." },
          { t: "Metoclopramide for headaches", ok: false, harm: 15, why: "Metoclopramide raises prolactin." }
        ] },
      { type: "choose", tag: "Klinefelter", q: "A different man, 20: tall, small firm testes, gynaecomastia, high LH and FSH.", sec: "scenarios",
        teach: "Tall, small firm testes, gynaecomastia, high FSH/LH: Klinefelter (47,XXY), the commonest genetic cause of primary hypogonadism — karyotype; testosterone replacement; fertility counselling (microsurgical sperm retrieval + ICSI at specialist centres).",
        options: [
          { t: "Klinefelter: karyotype, fertility counselling, then testosterone if no fertility wish", ok: true, why: "Primary hypogonadism with typical features.", ref: "Merck" },
          { t: "Prolactinoma", ok: false, harm: 10, why: "High LH/FSH means primary testicular failure." },
          { t: "hCG to boost his own testes", ok: false, harm: 10, why: "In primary failure the testes cannot respond." },
          { t: "Reassure: normal variant", ok: false, harm: 20, why: "Klinefelter has health and fertility implications." }
        ] },
      { type: "choose", tag: "On TRT", q: "A man on testosterone replacement (no fertility wish) now has haematocrit 56%.", sec: "manage",
        teach: "On testosterone: monitor haematocrit, PSA (≥40 y), testosterone at 3, 6, 12 months, then 6-monthly. Hct ≥54% → hold/reduce dose, venesection, consider switching to gel. Ignoring haematocrit risks thrombosis.",
        options: [
          { t: "Hold or reduce the dose, venesect, consider switching to gel", ok: true, why: "Haematocrit ≥54% risks thrombosis.", ref: "Merck" },
          { t: "Continue the same dose", ok: false, harm: 25, pit: "hct-ignored", why: "Erythrocytosis risks thrombosis." },
          { t: "Increase the dose", ok: false, harm: 25, pit: "hct-ignored", why: "A higher dose worsens erythrocytosis and thrombosis risk." },
          { t: "Stop checking blood counts", ok: false, harm: 20, pit: "hct-ignored", why: "Haematocrit monitoring is required on testosterone." }
        ] }
    ],
    debrief: "<ul><li>Confirm with two morning (before 10 am) total testosterone samples, ≥4 weeks after illness, plus symptoms.</li><li>Ask about fertility first: exogenous testosterone stops sperm production — use hCG ± FSH in secondary hypogonadism.</li><li>Always measure LH/FSH: high = primary (karyotype — Klinefelter); low/normal = secondary → prolactin, ferritin, pituitary hormones, MRI.</li><li>Prolactinoma with field loss: endocrinology; treat the cause.</li><li>On testosterone: haematocrit, PSA, levels; Hct ≥54% → reduce/hold, venesect.</li></ul>"
  });
})();
