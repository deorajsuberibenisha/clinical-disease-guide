/* Clinical Quest cases, set 232 (18 Dec 2026, session f75a768b): CONSULTANT band 6 — paediatric referral puzzles.
   Tetralogy spell and VSD heart failure, oligoarticular JIA with silent uveitis, PFAPA vs endless antibiotics,
   GSD I hypoglycaemia, choledochal cyst. Every finding, threshold and dose is taken from the named chapter
   (js/pages/<chapter>.js) and its references; points the chapter marks STANDARD / EXPERT OPINION are labelled. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. CHD — tet spell ===================== */
  add({
    id: "chd-tet-spell-8kg-squat", chapter: "chd-child", chapterTitle: "Congenital Heart Disease: Recognition & Referral",
    title: "Blue, screaming, then limp", teaser: "An 8-kg, 10-month-old with a known murmur becomes deeply blue and limp after a long crying bout. SpO₂ 58%. The murmur has gone quiet. This is a tet spell — and the drug doses are small enough to get wrong by ten.", specialty: "Paediatric cardiology", hue: 210, level: 3, diff: 5, band: 6,
    badge: "Knees to Chest", diagnosis: "Tetralogy of Fallot with hypercyanotic spell",
    patient: "Boy, 10 months, 8 kg", setting: "Paediatric emergency, Mongar",
    vitals: { HR: "176", SpO2: "58%", RR: "60", CRT: "3 s" }, start: 45, target: 10,
    decay: { grace: 10, every: 3, drop: 5, why: "A prolonged tet spell causes hypoxic brain injury and death." },
    objectives: [
      { t: "Recognise the spell", stages: [3] },
      { t: "Abort it", stages: [4, 5] },
      { t: "Prevent and refer", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "dose", t: "Morphine or furosemide dose error." },
      { id: "diuretic", t: "Treating as heart failure." }
    ],
    intro: "<p>A 10-month-old (8 kg) with a murmur is <b>deeply cyanosed and limp</b> after crying; SpO₂ <b>58%</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Episode, murmur, previous spells", a: "<b>Cried for 20 min after waking, went blue then floppy; murmur since birth; brief blue spells before; never had echo.</b>", k: "key", min: 1, why: "Crying-triggered cyanosis in a child with a murmur is a tet spell.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Colour, murmur, liver, chest", a: "<b>Deep cyanosis; murmur now soft; liver normal; chest clear.</b>", k: "key", min: 1, why: "A quieter murmur during the spell means less flow across the RV outflow.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Glucose, SpO₂ trend", tier: 1, tat: 5, a: "<b>Glucose 4.6; SpO₂ 58%.</b>", k: "key", why: "Exclude hypoglycaemia; track the response.", sec: "manage" }
      ] },
      { type: "choose", tag: "Recognise", q: "What is happening?", sec: "overview",
        teach: "Tetralogy of Fallot: cyanosis, 'tet spells'. Right-to-left shunt → cyanosis. Older: squatting.",
        options: [
          { t: "Hypercyanotic (tet) spell in tetralogy of Fallot", ok: true, why: "Crying-triggered cyanosis with a softening murmur is classic.", ref: "CHD chapter [1]" },
          { t: "Heart failure from VSD", ok: false, harm: 20, pit: "diuretic", why: "Heart failure gives tachypnoea and a big liver, not sudden cyanosis." },
          { t: "Pneumonia", ok: false, harm: 15, why: "No fever; chest is clear." },
          { t: "Breath-holding attack", ok: false, harm: 20, why: "Breath-holding recovers in seconds; this is sustained cyanosis." }
        ] },
      { type: "choose", tag: "Position", q: "First action?", sec: "manage",
        teach: "Tet spell: knee-chest position, oxygen, morphine 0.1 mg/kg, fluids, propranolol (specialist). STANDARD (not in chapter): diuretics and adrenaline worsen a spell.",
        options: [
          { t: "Knee-chest position, calm the child, oxygen", ok: true, why: "Knee-chest raises systemic resistance and pushes blood to the lungs.", ref: "CHD chapter" },
          { t: "Lie flat and give furosemide", ok: false, harm: 25, pit: "diuretic", why: "Diuretics reduce preload and worsen the spell." },
          { t: "Leave crying until it settles", ok: false, harm: 25, why: "Ongoing crying drives the spell." },
          { t: "Adrenaline bolus", ok: false, harm: 25, why: "Increases infundibular spasm and worsens cyanosis." }
        ] },
      { type: "choose", tag: "Morphine", q: "Still blue. Morphine dose (8 kg)?", sec: "drugs",
        teach: "Morphine 0.1 mg/kg for tet spell. 8 kg → 0.8 mg.",
        options: [
          { t: "Morphine 0.8 mg (0.1 mg/kg), plus fluid bolus", ok: true, why: "0.1 mg/kg × 8 kg = 0.8 mg.", ref: "CHD chapter" },
          { t: "Morphine 8 mg", ok: false, harm: 35, pit: "dose", why: "Tenfold over-dose: risk of apnoea." },
          { t: "Morphine 0.08 mg", ok: false, harm: 20, pit: "dose", why: "Tenfold under-dose: 0.8 mg." },
          { t: "Diazepam instead", ok: false, harm: 20, why: "Morphine is the listed drug." }
        ] },
      { type: "choose", tag: "After", multi: true, q: "Spell resolved. Next — select all.", sec: "manage",
        teach: "Echo at JDWNRH; surgery abroad via referral; propranolol (specialist); immunise fully; dental care; endocarditis prophylaxis for cyanotic lesions.",
        options: [
          { t: "Urgent echo and cardiology referral for surgery", ok: true, why: "Spells signal the need for early repair.", ref: "CHD chapter; Bhutan note" },
          { t: "Propranolol via the specialist", ok: true, why: "Propranolol reduces further spells until surgery." },
          { t: "Full immunisation and dental care", ok: true, why: "Listed for all children with CHD." },
          { t: "Furosemide at discharge", ok: false, harm: 20, pit: "diuretic", why: "Diuretics provoke spells in tetralogy." }
        ] },
      { type: "choose", tag: "VSD", scene: "<p>Another baby, <b>2 months, 3.5 kg</b>: fast breathing, sweats with feeds, pansystolic murmur, liver 3 cm.</p>", q: "Treatment?", sec: "drugs",
        teach: "Heart failure: furosemide 1 mg/kg 12-hourly, spironolactone, calorie-dense feeds; refer for echo. 3.5 kg → 3.5 mg 12-hourly.",
        options: [
          { t: "Furosemide 3.5 mg 12-hourly (1 mg/kg), calorie-dense/NG feeds, echo referral", ok: true, why: "Large VSD with heart failure; 1 mg/kg × 3.5 kg = 3.5 mg.", ref: "CHD chapter" },
          { t: "Furosemide 35 mg 12-hourly", ok: false, harm: 35, pit: "dose", why: "Tenfold over-dose: dehydration and electrolyte loss." },
          { t: "Knee-chest position and morphine", ok: false, harm: 20, why: "This is heart failure, not a tet spell." },
          { t: "Dilute feeds to reduce volume", ok: false, harm: 20, why: "Needs calorie-dense feeds." }
        ] }
    ],
    debrief: `<ul><li><b>Crying → deep cyanosis, softer murmur</b> = tet spell.</li>
      <li><b>Knee-chest, oxygen, morphine 0.1 mg/kg</b> (8 kg = 0.8 mg), fluids; no diuretics.</li>
      <li><b>Echo and surgery referral;</b> propranolol (specialist).</li>
      <li><b>VSD heart failure:</b> furosemide 1 mg/kg 12-hourly, dense feeds.</li></ul>`
  });

  /* ===================== 2. JIA ===================== */
  add({
    id: "jia-oligo-knee-ana-uveitis", chapter: "jia-child", chapterTitle: "Juvenile Idiopathic Arthritis (JIA)",
    title: "A painless swollen knee and quiet eyes", teaser: "A 3-year-old girl from Paro has had a swollen right knee for 2 months and limps in the mornings. No fever, normal blood count, ANA positive. The knee is the obvious problem; the eyes are the dangerous one.", specialty: "Paediatric rheumatology", hue: 300, level: 3, diff: 5, band: 6,
    badge: "Check the Eyes", diagnosis: "Oligoarticular JIA, ANA-positive",
    patient: "Girl, 3", setting: "Paediatric OPD, JDWNRH",
    vitals: { T: "36.8 °C", HR: "104", ESR: "28 mm/h", WBC: "8.1 ×10⁹/L" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Silent uveitis can cause blindness; joint damage affects growth." },
    objectives: [
      { t: "Diagnose and exclude mimics", stages: [3] },
      { t: "Treat the joint", stages: [4, 5] },
      { t: "Protect the eyes and spot MAS", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "no-slit", t: "No slit-lamp screening." },
      { id: "steroid-oral", t: "Long-term oral steroids." }
    ],
    intro: "<p>A 3-year-old with a <b>swollen right knee for 2 months</b>, <b>morning limp</b>, no fever, <b>ANA positive</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Duration, stiffness, fever, night pain", a: "<b>2 months; stiff and limping in mornings; no fever; no night bone pain; no bruising.</b>", k: "key", min: 1, why: "> 6 weeks with morning stiffness; no red flags for leukaemia or infection.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Joints, eyes, growth", a: "<b>Warm effusion right knee, not red; other joints normal; eyes look quiet; right leg slightly longer.</b>", k: "key", min: 1, why: "Single joint (oligo); leg-length difference; eyes can look normal with uveitis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC, film, ESR, ANA", tier: 2, tat: 120, a: "<b>Normal counts and film; ESR 28; ANA positive.</b>", k: "key", why: "Normal film argues against leukaemia; ANA raises uveitis risk.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Most likely?", sec: "ddx",
        teach: "JIA: arthritis before 16, > 6 weeks, no other cause. Oligoarticular (≤ 4 joints): young girls, knees/ankles, ANA+ in up to 75%, uveitis ~20%. Exclude septic arthritis, leukaemia, rheumatic fever, TB.",
        options: [
          { t: "Oligoarticular JIA", ok: true, why: "Young girl, single knee > 6 weeks, ANA positive, normal counts.", ref: "JIA chapter [1]" },
          { t: "Septic arthritis — wash out today", ok: false, harm: 20, why: "No fever, 2 months, not red: not septic." },
          { t: "Leukaemia", ok: false, harm: 15, why: "No night pain, normal counts and film." },
          { t: "Rheumatic fever", ok: false, harm: 15, why: "Not migratory; no sore throat or carditis." }
        ] },
      { type: "choose", tag: "Joint", q: "Treat the knee?", sec: "manage",
        teach: "Intra-articular steroid injections to avoid systemic steroids; NSAIDs for symptoms (don't change course); methotrexate for extended oligo, polyarticular, psoriatic.",
        options: [
          { t: "Intra-articular steroid injection plus an NSAID for symptoms", ok: true, why: "Joint injection avoids systemic steroids.", ref: "JIA chapter [1]" },
          { t: "Oral prednisolone for months", ok: false, harm: 25, pit: "steroid-oral", why: "Systemic steroids harm growth and bone." },
          { t: "NSAID alone forever — it cures JIA", ok: false, harm: 15, why: "NSAIDs don't change the disease course." },
          { t: "Antibiotics for 6 weeks", ok: false, harm: 20, why: "The arthritis is not infective." }
        ] },
      { type: "choose", tag: "MTX", q: "Six months later 5 joints are involved.", sec: "drugs",
        teach: "Methotrexate for extended oligo/polyarticular: commonly 10–15 mg/m² once weekly with folic acid (DOSE STANDARD); monitor FBC, AST/ALT, albumin.",
        options: [
          { t: "Methotrexate 10–15 mg/m² ONCE WEEKLY with folic acid; monitor FBC and LFTs", ok: true, why: "Methotrexate is the first DMARD; weekly, never daily.", ref: "JIA chapter [1] (dose STANDARD)" },
          { t: "Methotrexate daily", ok: false, harm: 35, why: "Daily dosing is a fatal error." },
          { t: "Methotrexate without blood monitoring", ok: false, harm: 20, why: "FBC and liver tests are required." },
          { t: "Biologic first-line locally", ok: false, harm: 10, why: "Biologics are for refractory disease and not on NEML." }
        ] },
      { type: "choose", tag: "Eyes", q: "Eyes look normal. Slit lamp?", sec: "populations",
        teach: "Slit-lamp screening every 3–4 months, especially oligoarticular ANA-positive; uveitis is silent.",
        options: [
          { t: "Urgent slit-lamp exam, then every 3–4 months", ok: true, why: "ANA-positive oligo JIA has high silent uveitis risk.", ref: "JIA chapter [1][2]" },
          { t: "Only if eyes become red", ok: false, harm: 30, pit: "no-slit", why: "Uveitis is painless and silent until damage." },
          { t: "Yearly check is enough", ok: false, harm: 20, pit: "no-slit", why: "Screening is every 3–4 months." },
          { t: "Not needed in young children", ok: false, harm: 25, pit: "no-slit", why: "Young ANA+ girls are the highest-risk group." }
        ] },
      { type: "choose", tag: "MAS", multi: true, scene: "<p>A <b>7-year-old with systemic JIA</b> has persistent fever; platelets and ESR are <b>falling</b>, ferritin <b>rising</b>.</p>", q: "Recognise — select all.", sec: "presentation",
        teach: "MAS: persistent fever, falling blood counts and ESR, rising ferritin, liver dysfunction, bleeding — emergency (MAS LABS STANDARD). Occurs in 7–10% of systemic JIA.",
        options: [
          { t: "Macrophage activation syndrome — emergency", ok: true, why: "Falling counts and ESR with rising ferritin.", ref: "JIA chapter [1]" },
          { t: "Check liver function and clotting", ok: true, why: "Liver dysfunction and bleeding are MAS features." },
          { t: "Urgent paediatric rheumatology/ICU input", ok: true, why: "MAS is life-threatening; act now." },
          { t: "Falling ESR means improvement", ok: false, harm: 25, why: "A falling ESR with fever is a MAS warning sign." }
        ] }
    ],
    debrief: `<ul><li><b>Young girl, single knee &gt; 6 weeks, ANA+</b> → oligoarticular JIA.</li>
      <li><b>Joint injection</b> + NSAID; <b>methotrexate weekly</b> if extended.</li>
      <li><b>Slit lamp every 3–4 months</b> — uveitis is silent.</li>
      <li><b>MAS:</b> fever, falling counts and ESR, rising ferritin.</li></ul>`
  });

  /* ===================== 3. PFAPA ===================== */
  add({
    id: "pfapa-fever-calendar-ulcers", chapter: "periodic-fever-child", chapterTitle: "Periodic fever in children (PFAPA)",
    title: "Tonsillitis every 4 weeks, like clockwork", teaser: "A 4-year-old, 16 kg, has had eleven courses of antibiotics for 'tonsillitis' this year. His mother's calendar shows fever every 26–28 days, lasting 4 days, with mouth ulcers and neck nodes. Between attacks he's perfectly well.", specialty: "Paediatrics", hue: 40, level: 3, diff: 5, band: 6,
    badge: "Keep a Calendar", diagnosis: "PFAPA syndrome",
    patient: "Boy, 4, 16 kg", setting: "Paediatric OPD, Paro",
    vitals: { T: "39.4 °C", HR: "128", CRP: "68 mg/L", Neutrophils: "5.2 ×10⁹/L" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Repeated antibiotics expose the child to harm without benefit." },
    objectives: [
      { t: "Recognise the pattern", stages: [3] },
      { t: "Exclude neutropenia", stages: [4] },
      { t: "Treat", stages: [5, 6, 7] }
    ],
    pitfalls: [
      { id: "abx", t: "More antibiotics." },
      { id: "no-fbc", t: "Not excluding cyclic neutropenia." }
    ],
    intro: "<p>A 4-year-old with <b>fever every 26–28 days</b>, <b>pharyngitis, aphthous ulcers, nodes</b>; well between.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Fever calendar, between attacks", a: "<b>Fever every 26–28 days for 4 days; sore throat, mouth ulcers, neck lumps; completely well and growing between.</b>", k: "key", min: 1, why: "Regular cycles with throat, ulcers and nodes and wellness between fit PFAPA.", sec: "glance" },
        { t: "Family history, rash, joints", a: "None.", k: "ok", min: 1, why: "Hereditary periodic fevers have family history, serositis, rash.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Throat, mouth, nodes", a: "<b>Exudative pharyngitis; aphthous ulcers; tender cervical nodes; growth normal.</b>", k: "key", min: 1, why: "Classic triad findings in an attack.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC (serial), CRP in and between attacks", tier: 2, tat: 120, a: "<b>Neutrophils normal in and between attacks; CRP high only during attacks.</b>", k: "key", why: "Excludes cyclic neutropenia; CRP pattern fits PFAPA.", sec: "invest" }
      ] },
      { type: "choose", tag: "Recognise", q: "Diagnosis?", sec: "glance",
        teach: "PFAPA: onset 2–5 years; fevers 3–6 days every 21–28 days with pharyngitis, aphthous ulcers, adenopathy; well between; normal growth; no neutropenia.",
        options: [
          { t: "PFAPA", ok: true, why: "Regular fevers with pharyngitis, ulcers, nodes; well between.", ref: "PFAPA chapter [1] (Merck)" },
          { t: "Recurrent streptococcal tonsillitis", ok: false, harm: 20, pit: "abx", why: "Clockwork regularity and wellness between fit PFAPA." },
          { t: "Immunodeficiency", ok: false, harm: 15, why: "Normal growth and regular pattern argue against." },
          { t: "Lymphoma", ok: false, harm: 15, why: "No symptoms between attacks." }
        ] },
      { type: "choose", tag: "Exclude", q: "Key exclusion?", sec: "ddx",
        teach: "Exclude cyclic neutropenia (neutropenia every 21 days) — serial FBC.",
        options: [
          { t: "Cyclic neutropenia — serial FBC including during attacks", ok: true, why: "Cyclic neutropenia mimics PFAPA every 21 days.", ref: "PFAPA chapter (Merck)" },
          { t: "No tests needed", ok: false, harm: 20, pit: "no-fbc", why: "Cyclic neutropenia must be excluded." },
          { t: "Tonsil biopsy", ok: false, harm: 20, why: "Tonsil biopsy is not a diagnostic test." },
          { t: "Bone marrow first", ok: false, harm: 15, why: "Serial FBC comes before any marrow test." }
        ] },
      { type: "choose", tag: "Attack", q: "Treat an attack (16 kg)?", sec: "drugs",
        teach: "Prednisolone single dose at onset of attack: 1–2 mg/kg once (EXPERT OPINION). Antibiotics not needed. 16 kg → 16–32 mg once.",
        options: [
          { t: "Single prednisolone dose 16–32 mg (1–2 mg/kg) at onset", ok: true, why: "One dose aborts the attack; 1–2 mg/kg × 16 kg.", ref: "PFAPA chapter (Merck; dose EXPERT OPINION)" },
          { t: "Prednisolone 160 mg", ok: false, harm: 30, why: "Tenfold over-dose: 16–32 mg." },
          { t: "Amoxicillin for 10 days", ok: false, harm: 20, pit: "abx", why: "Antibiotics don't help PFAPA." },
          { t: "Prednisolone daily for a month", ok: false, harm: 20, why: "A single dose is enough per attack." }
        ] },
      { type: "choose", tag: "Counsel", multi: true, q: "Tell the family — select all.", sec: "manage",
        teach: "Colchicine or cimetidine prophylaxis; tonsillectomy rarely; fever calendar.",
        options: [
          { t: "Keep the fever calendar", ok: true, why: "The calendar makes and confirms the diagnosis.", ref: "PFAPA chapter; Bhutan note" },
          { t: "Colchicine or cimetidine prophylaxis if attacks are frequent", ok: true, why: "Listed prophylactic options." },
          { t: "Antibiotics are not needed for attacks", ok: true, why: "PFAPA is not an infection." },
          { t: "Tonsillectomy for everyone", ok: false, harm: 15, why: "Tonsillectomy is used rarely." }
        ] },
      { type: "choose", tag: "Growth", q: "If weight loss and night sweats appeared between attacks?", sec: "ddx",
        teach: "JIA, IBD, lymphoma: symptoms between attacks.",
        options: [
          { t: "Reconsider: investigate for lymphoma, IBD or JIA", ok: true, why: "PFAPA children are well between attacks.", ref: "PFAPA chapter (Merck)" },
          { t: "Still PFAPA — more steroids", ok: false, harm: 25, why: "Symptoms between attacks break the PFAPA pattern." },
          { t: "Ignore", ok: false, harm: 25, why: "Red flags need investigation." },
          { t: "Antibiotics", ok: false, harm: 15, why: "Not the response to red flags." }
        ] }
    ],
    debrief: `<ul><li><b>Clockwork fevers + pharyngitis/ulcers/nodes, well between</b> → PFAPA.</li>
      <li><b>Exclude cyclic neutropenia</b> with serial FBC.</li>
      <li><b>One prednisolone dose</b> 1–2 mg/kg (expert opinion); no antibiotics.</li>
      <li><b>Symptoms between attacks</b> → think lymphoma, IBD, JIA.</li></ul>`
  });

  /* ===================== 4. GSD I ===================== */
  add({
    id: "gsd1-infant-fits-big-liver", chapter: "glycogen-storage-disease", chapterTitle: "Glycogen Storage Diseases",
    title: "Fits when night feeds stop", teaser: "A 4-month-old, 6 kg, has had three early-morning fits since night feeds were stopped. Glucose 1.4, lactate 7, a liver to the umbilicus and a doll-like face. Find the type and feed him safely.", specialty: "Paediatric metabolic", hue: 75, level: 3, diff: 5, band: 6,
    badge: "Feed Through the Night", diagnosis: "Glycogen storage disease type I (von Gierke)",
    patient: "Boy, 4 months, 6 kg", setting: "Paediatric ward, JDWNRH",
    vitals: { Glucose: "1.4 mmol/L", Lactate: "7 mmol/L", HR: "150", RR: "48" }, start: 50, target: 65,
    decay: { grace: 65, every: 4, drop: 4, why: "Recurrent hypoglycaemia damages the developing brain." },
    objectives: [
      { t: "Recognise GSD I", stages: [3] },
      { t: "Acute and dietary treatment", stages: [4, 5] },
      { t: "Long-term care", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "fast", t: "Allowing long fasts." },
      { id: "fructose", t: "Fructose or galactose feeds." }
    ],
    intro: "<p>A 4-month-old with <b>early-morning fits</b>, <b>glucose 1.4</b>, <b>lactate 7</b> and a <b>huge liver</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Timing, feeds, nosebleeds", a: "<b>Fits before morning feeds since night feeds stopped; nosebleeds; parents are cousins.</b>", k: "key", min: 1, why: "Fasting hypoglycaemia at 3–4 months when night feeds stop; recessive inheritance.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Liver, face, limbs, heart", a: "<b>Liver to umbilicus; kidneys palpable; round face; thin limbs; heart normal; tone normal.</b>", k: "key", min: 1, why: "Liver and kidney enlargement fit GSD I; normal heart and tone argue against Pompe.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Glucose, lactate, uric acid, triglycerides, FBC", tier: 2, tat: 60, a: "<b>Glucose 1.4; lactate 7; uric acid and triglycerides high; neutrophils normal.</b>", k: "key", why: "Lactic acidosis, high urate and lipids fit GSD I; normal neutrophils argue against Ib.", sec: "glance" }
      ] },
      { type: "choose", tag: "Type", q: "Which GSD?", sec: "glance",
        teach: "GSD I (von Gierke): severe hypoglycaemia, lactic acidosis, hepatomegaly, high uric acid and triglycerides; Ib neutropenia. Pompe: cardiomyopathy, hypotonia, macroglossia. McArdle: exercise cramps.",
        options: [
          { t: "GSD type I (von Gierke)", ok: true, why: "Hypoglycaemia, lactic acidosis, big liver and kidneys, high urate and lipids.", ref: "GSD chapter [1][2] (Merck; MedlinePlus)" },
          { t: "Pompe disease", ok: false, harm: 15, why: "Pompe causes cardiomyopathy and floppiness." },
          { t: "McArdle disease", ok: false, harm: 15, why: "McArdle is a muscle disease with exercise cramps." },
          { t: "Epilepsy — start phenobarbitone", ok: false, harm: 25, why: "The fits are hypoglycaemic, not epileptic." }
        ] },
      { type: "choose", tag: "Acute", q: "Glucose 1.4 now.", sec: "manage",
        teach: "Correct hypoglycaemia; then continuous/regular feeding — night feeds.",
        options: [
          { t: "IV dextrose now, then continuous glucose supply (no long fasts)", ok: true, why: "Correct hypoglycaemia and stop further fasting.", ref: "GSD chapter (Merck)" },
          { t: "Glucagon repeatedly", ok: false, harm: 20, why: "GSD I cannot release glucose from glycogen." },
          { t: "Wait for morning feed", ok: false, harm: 30, pit: "fast", why: "Ongoing hypoglycaemia damages the brain." },
          { t: "Anticonvulsants only", ok: false, harm: 25, why: "Treat the low glucose itself." }
        ] },
      { type: "choose", tag: "Diet", multi: true, q: "Long-term diet — select all.", sec: "manage",
        teach: "GSD I: uncooked cornstarch 1.5–2.5 g/kg every 4–6 h (older infants/children) or lactose-free formula with maltodextrin; night feeds; restrict fructose and galactose.",
        options: [
          { t: "Frequent feeds including night feeds (lactose-free formula with maltodextrin)", ok: true, why: "Prevents fasting hypoglycaemia.", ref: "GSD chapter [1] (Merck)" },
          { t: "Restrict fructose and galactose", ok: true, why: "These sugars worsen lactic acidosis in GSD I." },
          { t: "Uncooked cornstarch as he grows", ok: true, why: "Slow-release glucose every 4–6 hours." },
          { t: "Fruit juice at night", ok: false, harm: 20, pit: "fructose", why: "Fructose must be restricted." }
        ] },
      { type: "choose", tag: "Cornstarch", q: "At 2 years, 10 kg — cornstarch dose?", sec: "drugs",
        teach: "Uncooked cornstarch 1.5–2.5 g/kg every 4–6 h. 10 kg → 15–25 g per dose.",
        options: [
          { t: "15–25 g every 4–6 hours", ok: true, why: "1.5–2.5 g/kg × 10 kg = 15–25 g.", ref: "GSD chapter (Merck)" },
          { t: "150–250 g every 4–6 hours", ok: false, harm: 25, why: "Tenfold over-dose: 15–25 g." },
          { t: "1.5–2.5 g every 4–6 hours", ok: false, harm: 25, why: "Tenfold under-dose: hypoglycaemia." },
          { t: "Once at bedtime only", ok: false, harm: 20, pit: "fast", why: "It is needed every 4–6 hours." }
        ] },
      { type: "choose", tag: "Complications", q: "Uric acid 9 mg/dL, lactate high.", sec: "drugs",
        teach: "Lactic acidosis: bicarbonate 0.25–0.5 mmol/kg 4 times a day; allopurinol to keep uric acid below 6.4 mg/dL (both on NEML).",
        options: [
          { t: "Allopurinol (uric acid < 6.4) and bicarbonate for acidosis", ok: true, why: "Listed treatments; both on the NEML.", ref: "GSD chapter (Merck); Bhutan note" },
          { t: "High-fructose diet for energy", ok: false, harm: 25, pit: "fructose", why: "Fructose worsens lactic acidosis." },
          { t: "Ignore uric acid", ok: false, harm: 15, why: "Gout and kidney stones result." },
          { t: "Stop night feeds to reduce weight", ok: false, harm: 30, pit: "fast", why: "Night feeds prevent hypoglycaemia." }
        ] }
    ],
    debrief: `<ul><li><b>Fasting hypoglycaemia at 3–4 months + big liver + lactic acidosis</b> → GSD I.</li>
      <li><b>No long fasts;</b> night feeds, lactose-free maltodextrin formula, then cornstarch 1.5–2.5 g/kg every 4–6 h.</li>
      <li><b>Restrict fructose and galactose.</b></li>
      <li><b>Allopurinol</b> (urate &lt; 6.4) and <b>bicarbonate</b>.</li></ul>`
  });

  /* ===================== 5. Choledochal cyst ===================== */
  add({
    id: "choledochal-girl-pain-jaundice-mass", chapter: "choledochal-cyst", chapterTitle: "Choledochal Cyst",
    title: "Pain, jaundice, and a mass", teaser: "A 6-year-old girl has recurrent upper abdominal pain, intermittent jaundice and a right upper quadrant mass. Ultrasound shows a dilated common bile duct. Excision — not drainage — prevents cancer decades later.", specialty: "Paediatric surgery", hue: 55, level: 3, diff: 5, band: 6,
    badge: "Excise, Don't Drain", diagnosis: "Choledochal cyst (Todani I)",
    patient: "Girl, 6", setting: "Surgical ward, JDWNRH",
    vitals: { T: "38.6 °C", HR: "122", Bilirubin: "4.2 mg/dL", Amylase: "normal" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Cholangitis and pancreatitis recur until the cyst is excised." },
    objectives: [
      { t: "Recognise", stages: [3] },
      { t: "Image and treat acute illness", stages: [4, 5] },
      { t: "Definitive surgery", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "drain", t: "Internal drainage instead of excision." },
      { id: "atresia", t: "Confusing with biliary atresia." }
    ],
    intro: "<p>A 6-year-old girl with <b>recurrent pain, jaundice</b> and a <b>RUQ mass</b>; now febrile.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain, jaundice, stools, fever", a: "<b>Recurrent upper abdominal pain for a year; jaundice comes and goes; now fever and rigors; stools normal colour.</b>", k: "key", min: 1, why: "Pain, jaundice and mass with fever suggests cholangitis in a choledochal cyst.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Abdomen, sclera", a: "<b>Jaundiced; tender cystic RUQ mass.</b>", k: "key", min: 1, why: "Classic triad present (only in a minority).", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Ultrasound, then MRCP; LFT, blood culture", tier: 3, tat: 120, a: "<b>Fusiform dilatation of extrahepatic bile duct (Todani I); bilirubin 4.2; culture pending.</b>", k: "key", why: "Ultrasound then MRCP defines the anatomy.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Diagnosis?", sec: "glance",
        teach: "Recurrent pain, jaundice or pancreatitis with dilated CBD → MRCP for choledochal cyst. Females ~4:1; East Asian descent; triad in ~15% overall; children have two of three in 82%. Todani I commonest (73%).",
        options: [
          { t: "Choledochal cyst (Todani I) with cholangitis", ok: true, why: "Pain, jaundice, mass, dilated extrahepatic duct.", ref: "Choledochal cyst chapter [1][2] (Iglesias 2024; BJS Open 2026)" },
          { t: "Biliary atresia", ok: false, harm: 20, pit: "atresia", why: "Atresia is an infant disease with pale stools and no cyst." },
          { t: "Hydatid cyst of liver", ok: false, harm: 15, why: "The cyst is the bile duct itself." },
          { t: "Hepatitis A", ok: false, harm: 15, why: "Doesn't explain the cystic duct." }
        ] },
      { type: "choose", tag: "Acute", q: "Febrile now. First?", sec: "manage",
        teach: "Treat cholangitis/pancreatitis first; antibiotics for cholangitis.",
        options: [
          { t: "Treat the cholangitis first: antibiotics, fluids, analgesia", ok: true, why: "Settle the acute infection before definitive surgery.", ref: "Choledochal cyst chapter" },
          { t: "Emergency excision tonight while septic", ok: false, harm: 20, why: "Treat the cholangitis first." },
          { t: "Discharge on paracetamol", ok: false, harm: 25, why: "Cholangitis can cause sepsis." },
          { t: "Percutaneous aspiration of the cyst", ok: false, harm: 20, why: "Aspiration is not the treatment." }
        ] },
      { type: "choose", tag: "Surgery", q: "Definitive operation?", sec: "manage",
        teach: "Complete cyst excision with Roux-en-Y hepaticojejunostomy is standard because malignancy risk persists; hepaticoduodenostomy alternative (evidence inconclusive).",
        options: [
          { t: "Complete excision with Roux-en-Y hepaticojejunostomy", ok: true, why: "Removes the cancer-prone duct and restores drainage.", ref: "Choledochal cyst chapter [2][3]" },
          { t: "Cystoduodenostomy (internal drainage)", ok: false, harm: 25, pit: "drain", why: "Leaves the cyst wall, which can become malignant." },
          { t: "Cholecystectomy only", ok: false, harm: 20, why: "Cholecystectomy leaves the cyst." },
          { t: "Observe lifelong", ok: false, harm: 20, why: "Cancer risk and recurrent cholangitis." }
        ] },
      { type: "choose", tag: "Why", multi: true, q: "Why excise — select all.", sec: "patho",
        teach: "Bile stasis, pancreatic juice reflux → cholangitis, pancreatitis, stones; long-term biliary cancer (cholangiocarcinoma, gallbladder cancer); invasive cancer 6% in a Scandinavian adult cohort.",
        options: [
          { t: "Prevents cholangiocarcinoma and gallbladder cancer", ok: true, why: "Malignancy risk persists while the cyst remains.", ref: "Choledochal cyst chapter (BJS Open 2026)" },
          { t: "Prevents recurrent cholangitis and pancreatitis", ok: true, why: "Stasis and reflux cause recurrent attacks." },
          { t: "Prevents stones", ok: true, why: "Bile stasis causes stones." },
          { t: "Surgery is cosmetic", ok: false, harm: 15, why: "It prevents cancer and infection." }
        ] },
      { type: "choose", tag: "Infant", scene: "<p>A <b>6-week-old</b> has jaundice, <b>pale stools</b> and dark urine; ultrasound shows <b>no cyst</b>.</p>", q: "Think of?", sec: "populations",
        teach: "Infants: distinguish choledochal cyst from biliary atresia (pale stools, no cyst).",
        options: [
          { t: "Biliary atresia — urgent paediatric surgical referral", ok: true, why: "Pale stools, no cyst, infant: atresia.", ref: "Choledochal cyst chapter" },
          { t: "Physiological jaundice", ok: false, harm: 30, pit: "atresia", why: "Pale stools at 6 weeks are never physiological." },
          { t: "Breast-milk jaundice — continue", ok: false, harm: 25, pit: "atresia", why: "Pale stools and dark urine mean obstruction." },
          { t: "Choledochal cyst", ok: false, harm: 15, why: "No cyst is seen on ultrasound." }
        ] }
    ],
    debrief: `<ul><li><b>Pain + jaundice ± mass + dilated CBD</b> → MRCP for choledochal cyst.</li>
      <li><b>Treat cholangitis first.</b></li>
      <li><b>Complete excision + Roux-en-Y hepaticojejunostomy</b> — not drainage (cancer risk).</li>
      <li><b>Infant, pale stools, no cyst</b> → biliary atresia.</li></ul>`
  });
})();
