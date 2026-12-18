/* Clinical Quest cases, set 245 (18 Dec 2026, session f75a768b): CONSULTANT band 6 — easily dismissed conditions.
   POTS labelled anxiety (check iron first), erythromelalgia revealing polycythaemia, medullary sponge kidney in a stone
   former, oral submucous fibrosis from doma, iodine deficiency in a pregnant woman from a remote valley. Every finding,
   threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. POTS ===================== */
  add({
    id: "pots-student-faint-standing-ferritin", chapter: "pots", chapterTitle: "Postural orthostatic tachycardia syndrome (POTS)",
    title: "Dizzy every time she stands", teaser: "A 17-year-old student has 6 months of light-headedness, palpitations and brain fog on standing since a viral illness; better lying down. She was told it's exam anxiety. Any BHU with a BP machine and a watch can do the test that settles this.", specialty: "Cardiology", hue: 340, level: 3, diff: 5, band: 6,
    badge: "Stand Test", diagnosis: "Postural orthostatic tachycardia syndrome (post-viral), with iron deficiency to exclude first",
    patient: "Girl, 17", setting: "Medical OPD, regional referral hospital",
    vitals: { "HR lying": "72", "HR standing 10 min": "118", "BP standing": "112/74", Hb: "pending" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Months of disability and missed school while the label is 'anxiety'." },
    objectives: [
      { t: "Make the diagnosis", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Drugs safely", stages: [7] }
    ],
    pitfalls: [
      { id: "anxiety", t: "Labelling POTS as anxiety without a stand test." },
      { id: "anaemia", t: "Missing anaemia or dehydration as the cause." }
    ],
    intro: "<p>A 17-year-old with <b>orthostatic light-headedness and palpitations</b> since a viral illness, labelled <b>anxiety</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Symptoms on standing, onset, periods, fluids, drugs", a: "<b>Light-headed, palpitations, tremor and blurred vision on standing, better lying; fatigue and brain fog; began after a viral illness. Heavy periods; drinks under 1 L/day; no medicines.</b>", k: "key", min: 1, why: "Typical POTS symptoms, often post-viral; heavy periods and low fluids are mimics to correct.", sec: "presentation" },
        { t: "Abrupt palpitations, fainting, joints", a: "Palpitations build gradually; never blacks out; hypermobile joints.", k: "ok", min: 1, why: "SVT is abrupt on/off; hypermobility is a common comorbidity (~25%).", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Active stand test: supine 5–10 min then HR/BP at 1, 3, 5, 8, 10 min", a: "<b>Lying HR 72, BP 110/70. Standing HR rises to 118 by 8 minutes; BP 112/74 (no drop). Leg acrocyanosis.</b>", k: "key", min: 1, why: "HR rise ≥ 40 at 12–19 y within 10 min without orthostatic hypotension.", sec: "invest" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Hb, ferritin, electrolytes, renal, TSH, morning cortisol, ECG", tier: 2, tat: 60, a: "<b>Hb 11.6, ferritin 9 (low); TSH, cortisol, electrolytes normal; ECG sinus rhythm, normal intervals.</b>", k: "key", why: "Exclude anaemia, dehydration, thyroid, adrenal; iron deficiency is common in young Bhutanese women.", sec: "invest" }
      ] },
      { type: "choose", tag: "Criteria", q: "Does she meet POTS criteria?", sec: "glance",
        teach: "HR rise ≥ 30 (≥ 40 at 12–19 y) within 10 min standing; no orthostatic hypotension; ≥ 3 months. Orthostatic hypotension: BP drop ≥ 20/10. IST: resting ≥ 100 or 24-h mean > 90. 77% were told they had a psychiatric problem before diagnosis.",
        options: [
          { t: "Yes — rise of 46 at age 17 (≥ 40 needed), no BP drop, 6 months", ok: true, why: "Meets the adolescent criteria.", ref: "POTS chapter [1]" },
          { t: "No — rise needs to be ≥ 60", ok: false, harm: 10, why: "Threshold is 30 (40 at 12–19 y)." },
          { t: "Orthostatic hypotension", ok: false, harm: 10, why: "Her BP did not drop by 20/10 or more." },
          { t: "Anxiety — refer to psychiatry only", ok: false, harm: 20, pit: "anxiety", why: "The stand test shows POTS; 77% are wrongly told psychiatric." }
        ] },
      { type: "choose", tag: "Mimic", q: "Ferritin 9. What first?", sec: "manage",
        teach: "Exclude anaemia, dehydration, thyroid, drugs, adrenal. Check Hb and ferritin first: iron deficiency anaemia is common in young Bhutanese women and mimics POTS.",
        options: [
          { t: "Treat iron deficiency and address heavy periods, then reassess", ok: true, why: "Iron deficiency mimics and worsens POTS.", ref: "POTS chapter (Bhutan note)" },
          { t: "Ignore ferritin; start propranolol", ok: false, harm: 20, pit: "anaemia", why: "Correct reversible mimics first." },
          { t: "Blood transfusion", ok: false, harm: 15, why: "Hb 11.6 doesn't need transfusion." },
          { t: "Pacemaker", ok: false, harm: 25, why: "No bradyarrhythmia; inappropriate." }
        ] },
      { type: "choose", tag: "Non-drug", multi: true, q: "Non-drug treatment — select all.", sec: "manage",
        teach: "Stop aggravating drugs. Water 3 L/day, salt 2 tsp/day, waist-high compression. Recumbent aerobic exercise; may feel worse for a month.",
        options: [
          { t: "Water 3 L/day and salt 2 teaspoons/day", ok: true, why: "Water and salt expand blood volume.", ref: "POTS chapter [1]" },
          { t: "Waist-high compression", ok: true, why: "Compression reduces venous pooling in the legs.", ref: "POTS chapter [1]" },
          { t: "Recumbent aerobic exercise; warn it may feel worse for a month", ok: true, why: "The chapter's exercise advice.", ref: "POTS chapter [1]" },
          { t: "Strict bed rest", ok: false, harm: 15, why: "Deconditioning worsens POTS." }
        ] },
      { type: "choose", tag: "Drug", q: "Still HR 120 on standing after 3 months of measures. Option?", sec: "drugs",
        teach: "High HR: propranolol 10–20 mg up to 4×/day (watch asthma, bradycardia); ivabradine 5 mg bd if β-blocker unsuitable. Low BP: midodrine 5 mg at 8 am, noon, 4 pm (supine hypertension).",
        options: [
          { t: "Low-dose propranolol 10–20 mg up to four times daily (check for asthma)", ok: true, why: "Low-dose propranolol is for a high heart rate.", ref: "POTS chapter [1]" },
          { t: "Propranolol 200 mg four times daily", ok: false, harm: 30, why: "Tenfold above the low-dose range — bradycardia, hypotension." },
          { t: "Midodrine at bedtime", ok: false, harm: 20, why: "Midodrine is daytime only — supine hypertension." },
          { t: "Propranolol despite asthma", ok: false, harm: 20, why: "Asthma is a caution; use ivabradine instead." }
        ] },
      { type: "choose", tag: "Comorbid", q: "She also has migraine and hypermobile joints. Interpretation?", sec: "populations",
        teach: "Comorbidities: migraine ~40%, hypermobile EDS/HSD ~25%, ME/CFS 21%, autoimmune 16%, mast cell activation 9%. Often post-viral or autoimmune.",
        options: [
          { t: "Common POTS comorbidities — manage together", ok: true, why: "Migraine and hypermobility are frequent comorbidities.", ref: "POTS chapter [1]" },
          { t: "They exclude POTS", ok: false, harm: 10, why: "They are common alongside POTS." },
          { t: "Proves it is psychiatric", ok: false, harm: 20, pit: "anxiety", why: "They are recognised physical comorbidities." },
          { t: "Needs joint surgery", ok: false, harm: 10, why: "Joint surgery is not indicated." }
        ] }
    ],
    debrief: `<ul><li><b>Active stand test</b>: HR rise ≥ 30 (≥ 40 at 12–19 y) in 10 min, no OH, ≥ 3 months.</li>
      <li><b>Check Hb and ferritin first</b> — iron deficiency mimics POTS.</li>
      <li>Water 3 L, salt 2 tsp, compression, recumbent exercise.</li>
      <li>Propranolol 10–20 mg up to qds; midodrine daytime only.</li></ul>`
  });

  /* ===================== 2. Erythromelalgia ===================== */
  add({
    id: "em-bukhari-burning-feet-hb185", chapter: "erythromelalgia", chapterTitle: "Erythromelalgia",
    title: "Burning red feet by the bukhari", teaser: "A 60-year-old man's feet burn and turn red every evening by the bukhari and after walking. He soaks them in ice water for hours. His Hb is 18.5 g/dL. The feet are pointing at the bone marrow.", specialty: "Haematology", hue: 5, level: 3, diff: 5, band: 6,
    badge: "Count the Cells", diagnosis: "Secondary erythromelalgia from polycythaemia vera",
    patient: "Man, 60", setting: "Medical OPD, Bumthang",
    vitals: { Hb: "18.5 g/dL", Platelets: "620 ×10⁹/L", BP: "142/88", "Feet": "red, hot" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Untreated polycythaemia vera carries thrombosis risk." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Find and treat the cause", stages: [5, 6] },
      { t: "Primary form", stages: [7] }
    ],
    pitfalls: [
      { id: "ice", t: "Encouraging prolonged ice-water soaking." },
      { id: "nifedipine", t: "Missing a causative drug." }
    ],
    intro: "<p>A 60-year-old with <b>burning red feet with warmth and walking</b>, relieved by <b>ice water</b>, <b>Hb 18.5</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Triggers, relief, duration, drugs, itch after bathing", a: "<b>Burning, heat and redness of both feet with warmth (bukhari) and walking; minutes to hours; relieved by cooling and elevation. Started nifedipine for BP a year ago. Itch after hot baths.</b>", k: "key", min: 1, why: "Warmth/exercise triggers and cooling relief; nifedipine is a causative drug; aquagenic itch suggests PV. STANDARD (not in chapter) for itch.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Feet, skin, spleen", a: "<b>Feet warm and red; skin, hair and nails normal; some maceration from soaking; spleen tip palpable.</b>", k: "key", min: 1, why: "No trophic changes; maceration from ice water; splenomegaly suggests MPN.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Repeat FBC; haematology referral", tier: 2, tat: 60, a: "<b>Hb 18.5, platelets 620 on repeat; haematology confirms polycythaemia vera.</b>", k: "key", why: "FBC repeatedly: polycythaemia vera, thrombocythaemia.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "ddx",
        teach: "Erythromelalgia: paroxysmal small-artery vasodilation; warmth (29–32 °C) or exercise triggers; cooling relieves. Secondary: myeloproliferative (PV, thrombocythaemia), diabetes, gout, drugs (nifedipine, bromocriptine). CRPS: after injury, trophic changes. Neuropathy: constant numbness.",
        options: [
          { t: "Secondary erythromelalgia from polycythaemia vera", ok: true, why: "Typical attacks with raised Hb and platelets.", ref: "Erythromelalgia chapter [1]" },
          { t: "Peripheral neuropathy", ok: false, harm: 10, why: "Neuropathy is constant and not heat-triggered." },
          { t: "Cellulitis", ok: false, harm: 15, why: "Bilateral, paroxysmal, no fever." },
          { t: "Complex regional pain syndrome", ok: false, harm: 10, why: "No injury or trophic changes." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Treatment — select all.", sec: "drugs",
        teach: "Secondary: treat the cause; aspirin when due to a myeloproliferative disorder (low-dose aspirin often relieves MPN-related erythromelalgia). Stop causative drugs (nifedipine, bromocriptine). Avoid warmth; rest, elevate, cool. Advise against prolonged ice-water soaking.",
        options: [
          { t: "Low-dose aspirin 75 mg (MPN-related)", ok: true, why: "Aspirin often relieves MPN erythromelalgia.", ref: "Erythromelalgia chapter [1]" },
          { t: "Stop nifedipine; choose another antihypertensive", ok: true, why: "Nifedipine is a causative drug.", ref: "Erythromelalgia chapter [1]" },
          { t: "Haematology for PV treatment", ok: true, why: "Haematology treats the underlying cause.", ref: "Erythromelalgia chapter [1]" },
          { t: "Soak in ice water for hours", ok: false, harm: 20, pit: "ice", why: "Prolonged ice-water soaking damages skin." }
        ] },
      { type: "choose", tag: "Aspirin", q: "Which aspirin order is the error?", sec: "drugs",
        teach: "Aspirin 75 mg EC tablet on NEML. Low-dose aspirin for MPN-related erythromelalgia.",
        options: [
          { t: "Aspirin 750 mg daily", ok: true, why: "Tenfold the low dose; low-dose is the chapter choice. Bleeding risk is STANDARD (not in chapter)." },
          { t: "Aspirin 75 mg EC daily", ok: false, harm: 10, why: "That is the NEML low-dose tablet." },
          { t: "Take with food", ok: false, harm: 10, why: "Taking aspirin with food is reasonable." },
          { t: "Continue with haematology follow-up", ok: false, harm: 10, why: "Haematology follow-up is correct, not an error." }
        ] },
      { type: "choose", tag: "Cooling", q: "How should he cool his feet?", sec: "manage",
        teach: "Avoid warmth; rest, elevate, cool the limb. Advise against prolonged ice-water soaking, which damages skin.",
        options: [
          { t: "Avoid the bukhari, elevate, brief cooling — no prolonged ice soaking", ok: true, why: "This is the chapter's cooling advice.", ref: "Erythromelalgia chapter (Bhutan note)" },
          { t: "Ice-water soaking all evening", ok: false, harm: 20, pit: "ice", why: "Prolonged ice-water soaking damages skin." },
          { t: "Warm socks by the fire", ok: false, harm: 15, why: "Warmth by the fire triggers attacks." },
          { t: "Walk more to toughen the feet", ok: false, harm: 10, why: "Exercise triggers attacks." }
        ] },
      { type: "choose", tag: "Primary", scene: "<p>A <b>10-year-old</b> has had burning red feet since early childhood; FBC normal; father similar.</p>", q: "Think and treat?", sec: "populations",
        teach: "Children with lifelong symptoms: hereditary SCN9A form. Primary: topical lidocaine, amitriptyline–ketamine, capsaicin or menthol; oral mexiletine or carbamazepine. Both forms: gabapentin, venlafaxine or sertraline may help.",
        options: [
          { t: "Hereditary SCN9A primary erythromelalgia — topical lidocaine, carbamazepine or gabapentin", ok: true, why: "Lifelong familial symptoms with normal FBC.", ref: "Erythromelalgia chapter [1]" },
          { t: "Aspirin as for PV", ok: false, harm: 10, why: "Aspirin is for MPN-related disease." },
          { t: "Psychological — no treatment", ok: false, harm: 15, why: "This is a recognised channelopathy." },
          { t: "Fabry disease without checking", ok: false, harm: 10, why: "Fabry has angiokeratomas and kidney disease." }
        ] }
    ],
    debrief: `<ul><li><b>Burning, red, hot feet with warmth/exercise</b>, relieved by cooling = erythromelalgia.</li>
      <li><b>FBC repeatedly</b> — PV, thrombocythaemia.</li>
      <li>MPN: <b>aspirin 75 mg</b>; stop nifedipine; no prolonged ice soaking.</li>
      <li>Lifelong in a child → SCN9A; lidocaine, carbamazepine, gabapentin.</li></ul>`
  });

  /* ===================== 3. Medullary sponge kidney ===================== */
  add({
    id: "msk-stones-nephrocalcinosis-ct", chapter: "medullary-sponge-kidney", chapterTitle: "Medullary Sponge Kidney",
    title: "The fourth kidney stone", teaser: "A 36-year-old woman has her fourth episode of renal colic in three years plus two UTIs. The CT report mentions 'bilateral medullary nephrocalcinosis'. Nobody has given the condition a name. Ultrasound reports were normal.", specialty: "Nephrology", hue: 200, level: 3, diff: 5, band: 6,
    badge: "Read the CT Report", diagnosis: "Medullary sponge kidney with recurrent stones and UTI",
    patient: "Woman, 36", setting: "Nephrology clinic, JDWNRH",
    vitals: { Creatinine: "72 µmol/L", BP: "118/74", "Urine calcium": "high", "Urine citrate": "low" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Each stone episode risks obstruction and infection." },
    objectives: [
      { t: "Name it", stages: [3, 4] },
      { t: "Prevent stones", stages: [5, 6] },
      { t: "Reassure", stages: [7] }
    ],
    pitfalls: [
      { id: "dose", t: "Thiazide or citrate dose error." },
      { id: "calcium", t: "Calcium restriction." }
    ],
    intro: "<p>A 36-year-old with <b>recurrent stones and UTIs</b> and a CT showing <b>bilateral medullary nephrocalcinosis</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Stones, UTIs, haematuria, fluids, diet", a: "<b>Four colic episodes in 3 years, two UTIs, occasional visible haematuria. Drinks about 1 L/day; salty diet; avoids milk 'to stop stones'.</b>", k: "key", min: 1, why: "Stones, UTI and haematuria are the presentations; low fluid, salt and calcium avoidance worsen stones.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "BP, loin, general", a: "<b>BP 118/74; no loin tenderness now; well.</b>", k: "key", min: 1, why: "Usually normal between episodes.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Review CT; 24-h urine calcium and citrate; venous bicarbonate", tier: 3, tat: 120, a: "<b>CT: clusters of small medullary calcifications in both kidneys. High urine calcium, low citrate. Bicarbonate normal.</b>", k: "key", why: "CT confirms; ultrasound is not helpful; normal bicarbonate argues against overt distal RTA.", sec: "invest" }
      ] },
      { type: "choose", tag: "Name", q: "Diagnosis?", sec: "ddx",
        teach: "Recurrent stones, haematuria or UTI with medullary nephrocalcinosis = medullary sponge kidney; CT confirms; ultrasound not helpful. Primary distal RTA: overt acidosis, nephrocalcinosis.",
        options: [
          { t: "Medullary sponge kidney", ok: true, why: "Recurrent stones plus medullary nephrocalcinosis on CT.", ref: "MSK chapter (Merck)" },
          { t: "Primary distal RTA", ok: false, harm: 10, why: "Bicarbonate is normal — no overt acidosis." },
          { t: "ADPKD", ok: false, harm: 10, why: "ADPKD has large cortical cysts, not medullary calcification." },
          { t: "Normal kidneys — ultrasound was normal", ok: false, harm: 15, why: "Ultrasound is not helpful; CT shows MSK." }
        ] },
      { type: "choose", tag: "Prevent", multi: true, q: "Stone prevention — select all.", sec: "manage",
        teach: "Stones: high fluid intake; hydrochlorothiazide 25 mg once daily and potassium citrate 30 mEq once daily may reduce stone formation. Diet: low sodium, normal calcium, normal protein.",
        options: [
          { t: "High fluid intake", ok: true, why: "High fluid intake is listed first for stones.", ref: "MSK chapter (Merck)" },
          { t: "Low sodium, normal calcium, normal protein diet", ok: true, why: "This is the chapter's stone-prevention diet.", ref: "MSK chapter (Merck)" },
          { t: "Hydrochlorothiazide 25 mg once daily", ok: true, why: "Reduces hypercalciuria; on NEML.", ref: "MSK chapter (Merck)" },
          { t: "Stop all milk and calcium", ok: false, harm: 15, pit: "calcium", why: "Normal calcium intake is advised." }
        ] },
      { type: "choose", tag: "Citrate", q: "Low urine citrate. Dose and supply?", sec: "drugs",
        teach: "Potassium citrate 30 mEq orally once daily (Merck, 1 source). Potassium citrate was not found on the NEML — needs special procurement.",
        options: [
          { t: "Potassium citrate 30 mEq once daily (not on NEML — special procurement)", ok: true, why: "The chapter's dose; flag supply.", ref: "MSK chapter (Merck)" },
          { t: "Potassium citrate 300 mEq once daily", ok: false, harm: 30, pit: "dose", why: "Tenfold overdose — dangerous hyperkalaemia." },
          { t: "Potassium chloride instead", ok: false, harm: 15, why: "Chloride doesn't raise urine citrate. STANDARD (not in chapter)." },
          { t: "No treatment for low citrate", ok: false, harm: 10, why: "Citrate may reduce stones." }
        ] },
      { type: "choose", tag: "UTI", q: "She develops fever and loin pain.", sec: "manage",
        teach: "UTI: treat each infection. Obstructing stones: urology as for any stone. Stasis causes urinary infections.",
        options: [
          { t: "Treat the infection and image for an obstructing stone; urology if obstructed", ok: true, why: "Infected obstruction is an emergency.", ref: "MSK chapter (Merck)" },
          { t: "Increase thiazide", ok: false, harm: 15, why: "Fever with loin pain needs infection treatment and imaging." },
          { t: "Wait for it to pass", ok: false, harm: 25, why: "Infected obstruction can cause sepsis." },
          { t: "Stop fluids", ok: false, harm: 15, why: "Stopping fluids is not appropriate." }
        ] },
      { type: "choose", tag: "Outlook", q: "She asks if she'll need dialysis.", sec: "glance",
        teach: "Prognosis: benign; excellent long term. Most asymptomatic, never diagnosed. No treatment if no symptoms.",
        options: [
          { t: "Outlook is excellent; treatment is for stones and infections", ok: true, why: "Medullary sponge kidney is benign long term.", ref: "MSK chapter (Merck)" },
          { t: "Dialysis within 5 years", ok: false, harm: 15, why: "Long-term prognosis is excellent." },
          { t: "She needs a transplant", ok: false, harm: 15, why: "Kidney function is normal." },
          { t: "Her children will all have kidney failure", ok: false, harm: 10, why: "Cause unknown; benign course." }
        ] }
    ],
    debrief: `<ul><li><b>Recurrent stones/UTI + medullary nephrocalcinosis</b> = MSK; CT confirms, ultrasound unhelpful.</li>
      <li>Fluids; low salt, normal calcium and protein.</li>
      <li><b>HCTZ 25 mg daily; potassium citrate 30 mEq daily</b> (not on NEML).</li>
      <li>Treat each UTI; outlook excellent.</li></ul>`
  });

  /* ===================== 4. Oral submucous fibrosis ===================== */
  add({
    id: "osmf-young-doma-cant-open-red-patch", chapter: "oral-submucous-fibrosis", chapterTitle: "Oral Submucous Fibrosis (OSMF) — Doma/Areca Nut Mouth Scarring",
    title: "Can't open his mouth wide", teaser: "A 28-year-old taxi driver who has chewed doma since age 12 can't eat chillies any more and can open his mouth only two fingers wide. His cheeks feel like leather. There's a red velvety patch on his left cheek.", specialty: "Oral medicine", hue: 355, level: 3, diff: 5, band: 6,
    badge: "Quit Doma, Biopsy Red", diagnosis: "Oral submucous fibrosis (stage S4a) with erythroplakia",
    patient: "Man, 28", setting: "Dental and oral medicine, JDWNRH",
    vitals: { "Mouth opening": "22 mm", Hb: "11.4", Weight: "60 kg", Doma: "16 years" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "A red patch in OSMF may already be cancer." },
    objectives: [
      { t: "Stage and look", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Surveillance", stages: [7] }
    ],
    pitfalls: [
      { id: "nobiopsy", t: "Not biopsying a red or white patch." },
      { id: "chew", t: "Allowing continued areca use." }
    ],
    intro: "<p>A 28-year-old doma chewer with <b>burning with chillies</b>, <b>22 mm mouth opening</b>, leathery cheeks and a <b>red patch</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Areca forms, tobacco, symptoms, diet", a: "<b>Doma daily since 12, sometimes with tobacco; burning with chillies; dry mouth; can't whistle or blow out cheeks.</b>", k: "key", min: 1, why: "Areca in any form is the cause; tobacco worsens; symptoms show moderate disease.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mucosa, bands, uvula, opening, patches", a: "<b>Blanched leathery buccal mucosa with palpable vertical bands both cheeks and soft palate; shrunken uvula; interincisal opening 22 mm; 1 cm red velvety patch left buccal mucosa.</b>", k: "key", min: 1, why: "Bands beyond buccal mucosa (S3), opening 15–25 mm (M3); red patch = S4a.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Biopsy the red patch; Hb, ferritin, B12", tier: 3, tat: 120, a: "<b>Biopsy: severe dysplasia (erythroplakia), no invasion. Hb 11.4, low ferritin and B12.</b>", k: "key", why: "Biopsy any white/red patch or ulcer — 2–9% become cancer; correct deficiencies.", sec: "invest" }
      ] },
      { type: "choose", tag: "Stage", q: "Staging?", sec: "glance",
        teach: "S1 stomatitis/blanching; S2 palpable bands buccal/oropharynx; S3 bands in other parts; S4a with leukoplakia/erythroplakia; S4b with cancer. M1 ≥ 35 mm; M2 25–35; M3 15–25; M4 < 15.",
        options: [
          { t: "S4a (erythroplakia), M3 (opening 22 mm)", ok: true, why: "Red patch with dysplasia = S4a; 15–25 mm = M3.", ref: "OSMF chapter (More 2012)" },
          { t: "S1, M1", ok: false, harm: 15, why: "Bands and 22 mm opening are advanced." },
          { t: "S4b — cancer", ok: false, harm: 10, why: "Biopsy shows dysplasia without invasion." },
          { t: "Scleroderma", ok: false, harm: 10, why: "No skin changes or Raynaud." }
        ] },
      { type: "choose", tag: "Cause", q: "Most important single treatment?", sec: "manage",
        teach: "Stop areca nut in every form, and tobacco and alcohol — the only measure that addresses the cause. Avoid chillies during symptoms.",
        options: [
          { t: "Stop doma (areca in every form), tobacco and alcohol", ok: true, why: "The only measure that addresses the cause.", ref: "OSMF chapter [1] [2]" },
          { t: "Switch to gutkha or pan masala", ok: false, harm: 25, pit: "chew", why: "All forms of areca cause OSMF." },
          { t: "Chew less lime only", ok: false, harm: 20, pit: "chew", why: "The areca nut itself must stop." },
          { t: "Antibiotics", ok: false, harm: 10, why: "Oral submucous fibrosis is not an infection." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Other treatment — select all.", sec: "drugs",
        teach: "Daily mouth-opening physiotherapy. Correct iron, folate, B12. Dentist/oral medicine: intralesional steroid ± hyaluronidase; oral pentoxifylline 400 mg three times daily (small RCT). Advanced M3–M4: surgical release, then physiotherapy.",
        options: [
          { t: "Daily mouth-opening stretching exercises", ok: true, why: "Daily stretching is the listed physiotherapy.", ref: "OSMF chapter [1] [2]" },
          { t: "Correct iron and B12", ok: true, why: "Iron and B12 deficiency worsen OSMF.", ref: "OSMF chapter [1] [2]" },
          { t: "Pentoxifylline 400 mg three times daily (small RCT)", ok: true, why: "The chapter's evidence-based oral option.", ref: "OSMF chapter [1]" },
          { t: "Pentoxifylline 4,000 mg three times daily", ok: false, harm: 30, why: "That is a tenfold overdose." }
        ] },
      { type: "choose", tag: "Dysplasia", q: "Severe dysplasia in the red patch. Next?", sec: "manage",
        teach: "OSMF is an oral potentially malignant disorder with one of the highest transformation rates; 2–9% become cancer. Biopsy any white/red patch; lifelong surveillance; dentist–physician joint care.",
        options: [
          { t: "Oral/maxillofacial surgery referral for the dysplastic patch; lifelong surveillance", ok: true, why: "Severe dysplasia needs specialist management.", ref: "OSMF chapter [1]" },
          { t: "Steroid injection into the red patch", ok: false, harm: 20, pit: "nobiopsy", why: "Dysplasia needs surgical care, not steroid." },
          { t: "Review in 5 years", ok: false, harm: 25, why: "Severe dysplasia can progress to cancer." },
          { t: "Reassure — OSMF is benign", ok: false, harm: 25, why: "It is potentially malignant." }
        ] },
      { type: "choose", tag: "Advanced", q: "If opening falls below 15 mm (M4)?", sec: "manage",
        teach: "Advanced (M3–M4): surgical release with flap/graft, coronoidectomy, then long-term physiotherapy.",
        options: [
          { t: "Surgical release with flap or graft, then long-term physiotherapy", ok: true, why: "The chapter's advanced-stage plan.", ref: "OSMF chapter [1]" },
          { t: "Forceful mouth opening under sedation once", ok: false, harm: 20, why: "Surgery with long-term physiotherapy is the plan." },
          { t: "Nothing can be done", ok: false, harm: 15, why: "Surgical release helps advanced disease." },
          { t: "Stop stretching exercises", ok: false, harm: 15, why: "Long-term physiotherapy is needed." }
        ] }
    ],
    debrief: `<ul><li><b>Doma + burning with chillies + bands + reduced opening</b> = OSMF; stage S and M.</li>
      <li><b>Biopsy any red or white patch</b> — 2–9% become cancer.</li>
      <li><b>Quit areca in every form</b>; stretching; iron/B12; pentoxifylline 400 mg tds.</li>
      <li>M3–M4: surgical release; lifelong surveillance.</li></ul>`
  });

  /* ===================== 5. Iodine deficiency ===================== */
  add({
    id: "idd-pregnant-valley-goitre-rock-salt", chapter: "iodine-deficiency-disorders", chapterTitle: "Iodine deficiency disorders (IDD)",
    title: "Goitre in pregnancy from a remote valley", teaser: "A 24-year-old woman, 10 weeks pregnant, from a remote high valley has a visible goitre. Her family uses uniodised rock salt traded across the border. Her mother has a large goitre. The baby's brain is at stake.", specialty: "Endocrinology", hue: 170, level: 3, diff: 5, band: 6,
    badge: "Iodise the Salt", diagnosis: "Iodine deficiency goitre in pregnancy",
    patient: "Woman, 24, 10 weeks pregnant", setting: "District hospital ANC, Gasa",
    vitals: { TSH: "6.8 mU/L", "Free T4": "low-normal", Goitre: "grade 2", Weight: "50 kg" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Fetal brain growth depends on maternal iodine now." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Treat the mother", stages: [5, 6] },
      { t: "Community", stages: [7] }
    ],
    pitfalls: [
      { id: "excess", t: "Excess iodine in nodular goitre." },
      { id: "dose", t: "Iodine dose error." }
    ],
    intro: "<p>A 10-weeks-pregnant woman from a remote valley with a <b>visible goitre</b>, using <b>uniodised rock salt</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Salt source, family goitre, symptoms, pregnancy history", a: "<b>Family uses uniodised rock salt; mother and aunt have goitres; mild tiredness and cold intolerance; one previous miscarriage.</b>", k: "key", min: 1, why: "Remote, high altitude, uniodised salt; miscarriage is a fetal effect of deficiency.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Goitre grading, nodules, eyes", a: "<b>Diffuse goitre visible with the neck in normal position (grade 2); no discrete nodule; no eye signs.</b>", k: "key", min: 1, why: "Grade 2 = visible with neck normal; no Graves eye signs.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "TSH, free T4, anti-TPO, household salt test", tier: 2, tat: 60, a: "<b>TSH 6.8, free T4 low-normal, anti-TPO negative; salt test: no iodine.</b>", k: "key", why: "Anti-TPO negative argues against Hashimoto; salt test confirms the source.", sec: "invest" }
      ] },
      { type: "choose", tag: "Cause", q: "Diagnosis?", sec: "ddx",
        teach: "People far from the sea and at high altitude are at risk. With low intake, TSH drives hypertrophy — colloid goitre. Hashimoto: anti-TPO positive. Graves: low TSH, eye signs.",
        options: [
          { t: "Iodine deficiency goitre with mild hypothyroidism", ok: true, why: "Uniodised salt, high TSH, anti-TPO negative.", ref: "IDD chapter (Merck)" },
          { t: "Hashimoto thyroiditis", ok: false, harm: 10, why: "Anti-TPO is negative, against Hashimoto." },
          { t: "Graves disease", ok: false, harm: 10, why: "TSH is high, not low as in Graves." },
          { t: "Thyroid cancer", ok: false, harm: 10, why: "The goitre is diffuse with no nodule." }
        ] },
      { type: "choose", tag: "Need", q: "How much iodine does she need daily in pregnancy?", sec: "populations",
        teach: "Iodised salt gives the adult need of 150 µg/day; pregnancy needs 220 and breastfeeding 290 µg/day. Pregnancy/lactation without iodised salt: 225–375 µg iodine daily.",
        options: [
          { t: "About 220 µg/day; supplement 225–375 µg daily as she has no iodised salt", ok: true, why: "The chapter's pregnancy figures.", ref: "IDD chapter (Merck)" },
          { t: "150 µg/day like any adult", ok: false, harm: 15, why: "Pregnancy needs 220 µg a day, not 150." },
          { t: "2,200 µg/day", ok: false, harm: 25, pit: "dose", why: "Tenfold excess. Fetal thyroid harm from excess is STANDARD (not in chapter)." },
          { t: "None until delivery", ok: false, harm: 30, why: "Fetal brain needs iodine now." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Plan — select all.", sec: "drugs",
        teach: "Pregnancy/lactation (no iodised salt): 225–375 µg iodine daily. Adult: levothyroxine for hypothyroidism. Monitor TSH until normal. Potassium iodide/iodate tablets or iodine-containing prenatal vitamins.",
        options: [
          { t: "Iodine 225–375 µg daily (prenatal vitamin or potassium iodide)", ok: true, why: "The chapter's pregnancy dose.", ref: "IDD chapter (Merck)" },
          { t: "Levothyroxine for her hypothyroidism, with TSH monitoring", ok: true, why: "Levothyroxine for hypothyroidism; monitor TSH.", ref: "IDD chapter (Merck)" },
          { t: "Switch the household to iodised salt", ok: true, why: "Iodised salt prevents IDD.", ref: "IDD chapter (Merck)" },
          { t: "Seaweed supplements in large amounts", ok: false, harm: 20, pit: "excess", why: "Excess iodine can harm, especially with nodular goitre." }
        ] },
      { type: "choose", tag: "Mother", scene: "<p>Her <b>55-year-old mother</b> has a <b>large nodular goitre</b> and is booked for a CT with contrast.</p>", q: "Caution?", sec: "drugs",
        teach: "Avoid excess iodine (contrast, amiodarone, seaweed supplements) in people with nodular goitre — may cause hyperthyroidism. Nodular goitre/cancer: ultrasound, FNA.",
        options: [
          { t: "Excess iodine (contrast) can trigger hyperthyroidism in nodular goitre — warn and monitor", ok: true, why: "The chapter's caution for nodular goitre.", ref: "IDD chapter (Merck)" },
          { t: "Give high-dose iodine before contrast", ok: false, harm: 25, pit: "excess", why: "Extra iodine adds to the iodine load." },
          { t: "Contrast is always safe", ok: false, harm: 15, pit: "excess", why: "It can cause hyperthyroidism here." },
          { t: "Start amiodarone", ok: false, harm: 20, pit: "excess", why: "Amiodarone is iodine-rich." }
        ] },
      { type: "choose", tag: "Community", q: "Village action?", sec: "populations",
        teach: "Population: universal salt iodisation; iodised oil in severe areas. Bhutan was historically severely deficient; universal salt iodisation since the 1980s brought IDD under control; household salt monitoring continues.",
        options: [
          { t: "Report to public health; promote iodised salt; check household salt in the valley", ok: true, why: "Universal salt iodisation is the population fix.", ref: "IDD chapter (Bhutan note; WHO)" },
          { t: "Treat only this woman", ok: false, harm: 15, why: "The whole valley uses the same salt." },
          { t: "Advise rock salt is healthier", ok: false, harm: 20, why: "Uniodised rock salt causes IDD." },
          { t: "Thyroidectomy for all goitres", ok: false, harm: 20, why: "Iodine, not surgery, is the fix." }
        ] }
    ],
    debrief: `<ul><li>Remote, high altitude, <b>uniodised rock salt</b> → IDD; goitre, miscarriage, fetal brain risk.</li>
      <li><b>Pregnancy needs 220 µg/day</b>; without iodised salt give 225–375 µg daily; levothyroxine if hypothyroid.</li>
      <li>Avoid excess iodine (contrast, amiodarone, seaweed) in nodular goitre.</li>
      <li>Public health: iodised salt, household testing.</li></ul>`
  });
})();
