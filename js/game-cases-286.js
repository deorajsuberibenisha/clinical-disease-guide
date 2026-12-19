/* Clinical Quest cases, set 286 (19 Dec 2026, session f75a768b): CONSULTANT band 6 — infants, joints and jaws.
   A 2-year-old who bangs his head at bedtime (interruptible = benign; stiffening and tongue bite = epilepsy), cradle
   cap and a glazed nappy rash sparing the folds (and severe adult seborrhoeic dermatitis — test HIV), a football ankle
   sprain (Ottawa rules, POLICE) and a contaminated wound, a jaw that suddenly won't open past 25 mm in a long-standing
   clicker (and a hot TMJ with fever), and a teething baby on a benzocaine gel and amber necklace. Every finding,
   threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Rhythmic movement ===================== */
  add({
    id: "headbang-2y-bedtime-interruptible-vs-epilepsy", chapter: "rhythmic-movement-disorder", chapterTitle: "Head banging and body rocking at bedtime",
    title: "He bangs his head every night", teaser: "A 2-year-old boy bangs his forehead into the pillow for 15 minutes as he falls asleep and rocks on hands and knees after night wakings. He stops when his mother calls his name. His grandmother fears spirits or brain damage. Development is normal.", specialty: "Paediatrics", hue: 250, level: 3, diff: 5, band: 6,
    badge: "Can Be Interrupted", diagnosis: "Benign sleep-related rhythmic movements",
    patient: "Boy, 2", setting: "Paediatric OPD, district hospital",
    vitals: { Development: "normal", Snoring: "none", Injury: "none", Stops: "when called" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Needless fear or tests; a real seizure disorder could be missed." },
    objectives: [
      { t: "Benign or not", stages: [3, 4] },
      { t: "Manage", stages: [5, 6] },
      { t: "Red flags", stages: [7] }
    ],
    pitfalls: [
      { id: "over", t: "Over-investigation or drugs." },
      { id: "miss", t: "Missing epilepsy or OSA." }
    ],
    intro: "<p><b>Head banging and rocking at sleep onset</b>, stops when called; normal development.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Timing, duration, interruptibility, stiffening, incontinence, snoring, daytime behaviour", a: "<b>At sleep onset and after wakings; 15 minutes; stops when called; no stiffening, incontinence or tongue biting; no snoring; plays and talks normally by day.</b>", k: "key", min: 1, why: "Interruptible at sleep onset = benign; epilepsy cannot be stopped; OSA snoring.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Development, forehead, tonsils, neurology", a: "<b>Normal development and neurology; no forehead bruising; normal tonsils.</b>", k: "key", min: 1, why: "Check development, injury, OSA signs.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Video of an episode", tier: 1, tat: 60, a: "<b>Rhythmic forehead banging, stops when named.</b>", k: "key", why: "None if typical; video helps; EEG only if atypical.", sec: "invest" }
      ] },
      { type: "choose", tag: "Benign?", q: "Diagnosis?", sec: "glance",
        teach: "Rhythmic movements: ~60% at 9 months, 6% at 5 years; usually resolve; at sleep onset or after waking; child can be interrupted. Disorder only with injury or sleep/daytime impairment.",
        options: [
          { t: "Benign sleep-related rhythmic movements", ok: true, why: "Interruptible, at sleep onset, normal development.", ref: "Rhythmic movement chapter (review)" },
          { t: "Nocturnal epilepsy", ok: false, harm: 15, pit: "over", why: "Seizures can't be interrupted; no stiffening or incontinence." },
          { t: "Autism stereotypies", ok: false, harm: 10, why: "Stereotypies are mainly awake; development normal." },
          { t: "Spirit possession", ok: false, harm: 10, why: "Rhythmic movements are common and benign." }
        ] },
      { type: "choose", tag: "Why", q: "Why do children do it?", sec: "patho",
        teach: "Possibly self-soothing vestibular stimulation.",
        options: [
          { t: "Probably self-soothing rhythmic stimulation to fall asleep", ok: true, why: "The chapter's explanation.", ref: "Rhythmic movement chapter (expert opinion)" },
          { t: "Brain damage", ok: false, harm: 10, why: "It's common and benign, not brain damage." },
          { t: "Anger at parents", ok: false, harm: 10, why: "It is a self-soothing behaviour." },
          { t: "Hunger", ok: false, harm: 10, why: "That is not the mechanism involved." }
        ] },
      { type: "choose", tag: "Manage", multi: true, q: "Management — select all.", sec: "manage",
        teach: "Reassure (common, usually outgrown); regular bedtime routine; safety for injury (pad cot); treat sleep apnoea if present; explain to grandmother.",
        options: [
          { t: "Reassure the family it is common and usually outgrown", ok: true, why: "The chapter's main message.", ref: "Rhythmic movement chapter (review; Bhutan note)" },
          { t: "Regular bedtime routine", ok: true, why: "This is listed management in the chapter.", ref: "Rhythmic movement chapter (expert opinion)" },
          { t: "Pad the cot for safety", ok: true, why: "Padding the cot prevents injury.", ref: "Rhythmic movement chapter (expert opinion)" },
          { t: "Restrain him in bed", ok: false, harm: 20, why: "Not advised; safety padding instead." }
        ] },
      { type: "choose", tag: "Drugs", q: "Grandmother asks for a sedative.", sec: "drugs",
        teach: "Drugs rarely needed; specialist only.",
        options: [
          { t: "No — drugs are rarely needed and specialist only", ok: true, why: "The chapter's medicine position.", ref: "Rhythmic movement chapter (expert opinion)" },
          { t: "Promethazine nightly", ok: false, harm: 25, pit: "over", why: "Sedatives aren't used for this." },
          { t: "Sodium valproate", ok: false, harm: 25, pit: "over", why: "This is not epilepsy, so no valproate." },
          { t: "Diazepam", ok: false, harm: 25, pit: "over", why: "That treatment is not indicated here." }
        ] },
      { type: "choose", tag: "Red flags", q: "Which features would change your view?", sec: "ddx",
        teach: "Nocturnal epilepsy: stiffening, incontinence, tongue bite, cannot be stopped; sleep apnoea: snoring; neurodevelopmental disability: more persistent, daytime stereotypies. Atypical → video, EEG/polysomnography.",
        options: [
          { t: "Stiffening, incontinence, tongue biting or inability to interrupt — consider epilepsy (EEG)", ok: true, why: "These features suggest seizures.", ref: "Rhythmic movement chapter (review)" },
          { t: "Stopping when called", ok: false, harm: 10, why: "Stopping when called is reassuring." },
          { t: "Starting at sleep onset", ok: false, harm: 10, why: "Typical of benign movements." },
          { t: "Age 2", ok: false, harm: 10, why: "This is common at this age." }
        ] }
    ],
    debrief: `<ul><li>Rhythmic movements (head banging, rolling, rocking): <b>~60% at 9 months, 6% at 5 years</b>; usually resolve.</li>
      <li>At sleep onset, <b>can be interrupted</b>; disorder only with injury or impairment.</li>
      <li>Reassure, bedtime routine, pad the cot, treat OSA; drugs rarely, specialist only.</li>
      <li>Epilepsy: stiffening, incontinence, tongue bite, <b>can't be stopped</b> → EEG.</li></ul>`
  });

  /* ===================== 2. Seb/napkin dermatitis ===================== */
  add({
    id: "napkin-glazed-spares-folds-zinc-vs-hiv", chapter: "seb-napkin-dermatitis", chapterTitle: "Seborrhoeic and napkin dermatitis — all ages",
    title: "Cradle cap and a sore nappy area", teaser: "A 3-month-old has greasy yellow scales on the scalp and a moist, glazed, sore red rash on the buttocks and thighs that spares the skin folds. Cloth napkins are changed twice a day and covered with plastic pants. His 32-year-old father has severe, spreading seborrhoeic dermatitis that hasn't responded to treatment.", specialty: "Paediatrics / Dermatology", hue: 40, level: 3, diff: 5, band: 6,
    badge: "Spares the Folds", diagnosis: "Infantile seborrhoeic dermatitis and irritant napkin dermatitis (father: test for HIV)",
    patient: "Infant, 3 months (and father, 32)", setting: "Child clinic, district hospital",
    vitals: { Scalp: "greasy scales", Napkin: "glazed, folds spared", Satellites: "none", Father: "severe seb derm" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Wet occlusion continues the rash; HIV goes undiagnosed." },
    objectives: [
      { t: "Diagnose", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Adult red flag", stages: [7] }
    ],
    pitfalls: [
      { id: "steroid", t: "Wrong treatment." },
      { id: "miss", t: "Missing HIV or candida." }
    ],
    intro: "<p><b>Cradle cap</b> and a <b>glazed napkin rash sparing the folds</b>; infrequent changes, plastic pants.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Nappy changes, plastic pants, diarrhoea, itch, family atopy", a: "<b>Cloth napkins changed twice daily, plastic pants over them; no diarrhoea; baby not itchy; no family eczema.</b>", k: "key", min: 1, why: "Infrequent changes, plastic pants cause irritant dermatitis.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Scalp, napkin area, folds, satellites, palms/soles", a: "<b>Greasy adherent scales on vertex and fontanelle; glazed erythema on buttocks and thighs sparing folds; no satellite papules; palms and soles clear.</b>", k: "key", min: 1, why: "Folds spared = irritant; folds + satellites = candida.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "None needed", tier: 1, tat: 10, a: "<b>Clinical diagnosis.</b>", k: "key", why: "Diagnosis is clinical.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "Infantile seb derm: greasy adherent scales on vertex and fontanelle (cradle cap); Malassezia, not excess sebum. Napkin dermatitis: moist, glazed, sore redness of thighs, genitals, buttocks sparing folds. Candida: folds and satellites.",
        options: [
          { t: "Infantile seborrhoeic dermatitis and irritant napkin dermatitis", ok: true, why: "Cradle cap plus glazed rash sparing folds.", ref: "Seb/napkin chapter [1][2]" },
          { t: "Candida napkin rash", ok: false, harm: 10, why: "Candida involves folds with satellites." },
          { t: "Atopic eczema", ok: false, harm: 10, why: "Atopic eczema is itchy and spares the napkin area." },
          { t: "Scabies", ok: false, harm: 10, why: "There are no palm or sole papules." }
        ] },
      { type: "choose", tag: "Why", q: "Why does the napkin rash spare the folds?", sec: "patho",
        teach: "Wet occluded skin; urine and faecal enzymes damage barrier; irritant redness on convex surfaces (in contact with the nappy); > 3 days or satellite spots → candida overgrowth involving folds.",
        options: [
          { t: "Urine and stool irritate the convex skin in contact with the wet nappy", ok: true, why: "This is the mechanism the chapter gives.", ref: "Seb/napkin chapter [2]" },
          { t: "Folds are immune to irritation", ok: false, harm: 10, why: "They're just not in contact." },
          { t: "Excess sebum", ok: false, harm: 10, why: "Not the napkin mechanism." },
          { t: "A virus", ok: false, harm: 10, why: "It is irritant contact, not a virus." }
        ] },
      { type: "choose", tag: "Napkin", multi: true, q: "Napkin care — select all.", sec: "manage",
        teach: "Change nappies frequently including at night; wash cloth napkins thoroughly; wash skin and emollient at every change; nappy-free time a few hours/day; zinc barrier cream; miconazole 2% few days; no plastic pants over wet napkins (STG).",
        options: [
          { t: "Change often, including at night; stop plastic pants", ok: true, why: "This removes the wet occlusion.", ref: "Seb/napkin chapter [2] (STG)" },
          { t: "Wash and apply emollient at each change; nappy-free time", ok: true, why: "This is the listed napkin care.", ref: "Seb/napkin chapter [2]" },
          { t: "Zinc barrier cream", ok: true, why: "A zinc barrier prevents recurrence.", ref: "Seb/napkin chapter [2]" },
          { t: "Potent steroid cream under the nappy", ok: false, harm: 25, pit: "steroid", why: "Occlusion amplifies potent steroids; only mild short courses." }
        ] },
      { type: "choose", tag: "Cradle cap", q: "Cradle cap treatment?", sec: "drugs",
        teach: "Oil massage and daily mild shampoo; miconazole 2% if persistent; do not pick off scales; avoid strong shampoos.",
        options: [
          { t: "Oil massage and daily mild shampoo; miconazole 2% if persistent; don't pick scales", ok: true, why: "The chapter's infant plan.", ref: "Seb/napkin chapter [1]" },
          { t: "Pick off the scales", ok: false, harm: 15, why: "The advice is not to pick off scales." },
          { t: "Adult ketoconazole shampoo daily", ok: false, harm: 10, why: "Strong shampoos are avoided in infants." },
          { t: "Oral antifungal", ok: false, harm: 20, why: "An oral antifungal is not needed." }
        ] },
      { type: "choose", tag: "Father", q: "The father's severe, resistant seborrhoeic dermatitis?", sec: "populations",
        teach: "Severe or resistant adult seb derm can be a sign of HIV — consider HIV testing. Adult: miconazole + hydrocortisone face/folds; ketoconazole shampoo; associations HIV, Parkinson disease.",
        options: [
          { t: "Offer an HIV test — severe resistant seb derm can signal HIV", ok: true, why: "The chapter's adult red flag.", ref: "Seb/napkin chapter [3]" },
          { t: "Stronger steroid only", ok: false, harm: 20, pit: "miss", why: "Look for HIV before escalating steroids." },
          { t: "Reassure — dandruff", ok: false, harm: 20, pit: "miss", why: "Severe resistant disease needs HIV testing." },
          { t: "Oral antibiotics", ok: false, harm: 15, why: "Seborrhoeic dermatitis is not bacterial." }
        ] }
    ],
    debrief: `<ul><li>Seb derm: <b>Malassezia</b>; infants — cradle cap (oil, mild shampoo, miconazole; don't pick); adults — miconazole + hydrocortisone, ketoconazole shampoo.</li>
      <li>Napkin dermatitis: glazed redness <b>sparing folds</b>; folds + satellites = candida.</li>
      <li>Frequent changes (night too), no plastic pants, wash + emollient, nappy-free time, zinc barrier.</li>
      <li><b>Severe/resistant adult seb derm → HIV test</b>.</li></ul>`
  });

  /* ===================== 3. Sprain ===================== */
  add({
    id: "sprain-footballer-ottawa-police-wound", chapter: "sprain-adult", chapterTitle: "Sprains, Strains & Soft-Tissue Injuries",
    title: "A twisted ankle on the football pitch", teaser: "A 22-year-old twisted his ankle playing football in Thimphu. There is swelling over the lateral ligament, no bony tenderness, and he walked 4 steps. He wants an X-ray. His teammate has a deep, soil-contaminated cut on his shin from a fall 20 hours ago.", specialty: "Emergency / Orthopaedics", hue: 120, level: 3, diff: 5, band: 6,
    badge: "Ottawa Negative", diagnosis: "Lateral ankle sprain (teammate: contaminated wound — leave open, tetanus)",
    patient: "Man, 22 (and teammate)", setting: "Emergency department, JDWNRH",
    vitals: { "Bony tenderness": "none", "Weight-bearing": "4 steps", Swelling: "lateral", Teammate: "dirty 20-h wound" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Unneeded X-rays; poor rehab causes instability; a dirty wound closed becomes infected." },
    objectives: [
      { t: "X-ray or not", stages: [3, 4] },
      { t: "Treat the sprain", stages: [5, 6] },
      { t: "Wound", stages: [7] }
    ],
    pitfalls: [
      { id: "xray", t: "Ignoring Ottawa rules." },
      { id: "wound", t: "Wrong wound care." }
    ],
    intro: "<p>Inversion ankle injury, <b>no bony tenderness</b>, <b>walked 4 steps</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mechanism, weight-bearing, previous sprains", a: "<b>Inversion injury; walked 4 steps immediately and in ED; first sprain.</b>", k: "key", min: 1, why: "Mechanism and ability to bear weight.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine (Ottawa).", hint: "Each step takes about 1 minute.", items: [
        { t: "Malleoli posterior edges, navicular, 5th metatarsal base, stability, Thompson, squeeze", a: "<b>No bony tenderness at malleoli, navicular or 5th metatarsal; lateral ligament swelling; stable; Thompson normal; squeeze test negative.</b>", k: "key", min: 1, why: "Ottawa rules; exclude Achilles rupture and syndesmotic injury.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "X-ray?", tier: 1, tat: 10, a: "<b>Not indicated — Ottawa negative.</b>", k: "key", why: "X-ray per Ottawa rules.", sec: "invest" }
      ] },
      { type: "choose", tag: "X-ray", q: "Does he need an X-ray?", sec: "glance",
        teach: "Ottawa ankle/foot rules: X-ray if bony tenderness at malleoli/navicular/5th metatarsal or unable to bear weight 4 steps. Children: growth plate tenderness needs X-ray.",
        options: [
          { t: "No — Ottawa negative (no bony tenderness, walked 4 steps)", ok: true, why: "Ottawa rules exclude a fracture.", ref: "Sprain chapter" },
          { t: "Yes — all ankle injuries", ok: false, harm: 10, pit: "xray", why: "Ottawa rules avoid unneeded X-rays." },
          { t: "CT scan", ok: false, harm: 15, pit: "xray", why: "That treatment is not indicated here." },
          { t: "MRI", ok: false, harm: 15, pit: "xray", why: "That treatment is not indicated here." }
        ] },
      { type: "choose", tag: "Grade", q: "Stretch without laxity — grade and recovery?", sec: "patho",
        teach: "Grade I: stretch, no laxity, 1–2 weeks. II: partial tear, some laxity, 3–6 weeks. III: complete tear, unstable, 6–12 weeks. Inversion → anterior talofibular ligament tear; recurrent instability if poorly rehabilitated.",
        options: [
          { t: "Grade I — recovery in about 1–2 weeks", ok: true, why: "Stretch without laxity is grade I.", ref: "Sprain chapter [1]" },
          { t: "Grade III — surgery", ok: false, harm: 15, why: "There is no joint instability." },
          { t: "Grade II — 6 months off", ok: false, harm: 10, why: "Grade II takes 3–6 weeks; his is grade I." },
          { t: "A fracture", ok: false, harm: 10, why: "The Ottawa rules are negative." }
        ] },
      { type: "choose", tag: "POLICE", multi: true, q: "Treatment — select all.", sec: "manage",
        teach: "POLICE 48–72 h (Protect, Optimal Loading, Ice, Compression, Elevation); analgesia; brace/elastic support; early mobilisation; physiotherapy (balance).",
        options: [
          { t: "POLICE for 48–72 hours", ok: true, why: "The chapter's sprain care.", ref: "Sprain chapter" },
          { t: "Brace or elastic support with early mobilisation", ok: true, why: "This is listed management in the chapter.", ref: "Sprain chapter" },
          { t: "Balance physiotherapy to prevent recurrence", ok: true, why: "Poor rehab causes instability.", ref: "Sprain chapter" },
          { t: "Plaster cast for 6 weeks", ok: false, harm: 15, why: "Early mobilisation is advised." }
        ] },
      { type: "choose", tag: "Analgesia", q: "Painkillers?", sec: "drugs",
        teach: "Ibuprofen 400 mg TDS short course; paracetamol 1 g QDS.",
        options: [
          { t: "Paracetamol 1 g four times daily and/or ibuprofen 400 mg three times daily, short course", ok: true, why: "This is the chapter's analgesia.", ref: "Sprain chapter" },
          { t: "Ibuprofen 4,000 mg three times daily", ok: false, harm: 30, why: "This is tenfold the 400 mg dose." },
          { t: "Opioids for weeks", ok: false, harm: 20, why: "Simple analgesia suffices." },
          { t: "Steroid injection into the ligament", ok: false, harm: 20, why: "Injection is not part of sprain care." }
        ] },
      { type: "choose", tag: "Wound", q: "The teammate's deep soil-contaminated wound, 20 hours old?", sec: "populations",
        teach: "Wounds: irrigate with saline, remove debris, explore; close if clean and under 12–24 h (face 24 h); leave contaminated wounds open; tetanus toxoid 0.5 mL IM; co-amoxiclav 625 mg TDS for bites/contaminated; refer tendon/nerve injury.",
        options: [
          { t: "Irrigate, debride, explore, leave open; tetanus toxoid 0.5 mL IM; co-amoxiclav 625 mg TDS", ok: true, why: "Contaminated wounds are left open with tetanus and antibiotics.", ref: "Sprain chapter (STG 13.3)" },
          { t: "Suture it closed now", ok: false, harm: 25, pit: "wound", why: "Contaminated wounds are left open." },
          { t: "No tetanus", ok: false, harm: 25, pit: "wound", why: "Tetanus toxoid for wounds." },
          { t: "Tetanus 5 mL", ok: false, harm: 25, pit: "wound", why: "This is tenfold the 0.5 mL dose." }
        ] }
    ],
    debrief: `<ul><li><b>Ottawa rules</b>: X-ray only with bony tenderness or inability to walk 4 steps; children — physis tenderness needs X-ray.</li>
      <li>Grades I (1–2 wk), II (3–6 wk), III (6–12 wk, may need surgery).</li>
      <li><b>POLICE</b> 48–72 h, brace, early mobilisation, balance physio; paracetamol 1 g QDS / ibuprofen 400 mg TDS.</li>
      <li>Wounds: irrigate, explore; close clean &lt; 12–24 h; <b>leave contaminated open</b>; tetanus 0.5 mL; co-amoxiclav.</li></ul>`
  });

  /* ===================== 4. TMJ ===================== */
  add({
    id: "tmj-clicker-locked-25mm-vs-septic", chapter: "tmj-joint-disorders", chapterTitle: "TMJ Joint Disorders — Clicking, Locking, Arthritis and Ankylosis",
    title: "My jaw stopped clicking and won't open", teaser: "A 26-year-old woman has had a painless jaw click for years. This morning she woke unable to open her mouth more than 25 mm; the click has gone and her jaw deviates to the right on opening. Another patient has a hot, swollen, painful TMJ with fever.", specialty: "Oral and maxillofacial", hue: 330, level: 3, diff: 5, band: 6,
    badge: "Click Then Lock", diagnosis: "Disc displacement without reduction (closed lock) (second patient: septic TMJ arthritis)",
    patient: "Woman, 26 (and another patient)", setting: "Maxillofacial OPD, JDWNRH",
    vitals: { Opening: "25 mm", Click: "gone", Deviation: "to right", "Second patient": "fever, hot joint" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "The lock persists without treatment; septic arthritis destroys the joint." },
    objectives: [
      { t: "Diagnose", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Septic joint", stages: [7] }
    ],
    pitfalls: [
      { id: "force", t: "Wrong treatment." },
      { id: "septic", t: "Missing septic arthritis." }
    ],
    intro: "<p>A long-standing clicker who woke with <b>no click, opening 25 mm</b>, jaw deviating to the right.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Click history, onset, pain, bite, trauma, fever, other joints", a: "<b>Painless click for years; sudden lock on waking; mild right joint pain; bite slightly altered; no trauma, fever or other joint symptoms.</b>", k: "key", min: 1, why: "Sudden reduced opening on waking in a long-standing clicker.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Opening (mm), deviation, click, joint tenderness, muscles", a: "<b>Opening 25 mm (normal 45–50); deviates to the right; no click; mild right joint tenderness; muscles non-tender.</b>", k: "key", min: 1, why: "No click, ≤ 30 mm, deflects to affected side.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Imaging if failing conservative care", tier: 2, tat: 240, a: "<b>Not needed initially.</b>", k: "key", why: "Clinical diagnosis initially.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "Disc displacement with reduction: click on opening and closing (~1 in 3 people), treat only if painful. Without reduction: no click, opening ≤ 30 mm (normal 45–50), deflects to affected side.",
        options: [
          { t: "Right disc displacement without reduction (closed lock)", ok: true, why: "Click gone, opening 25 mm, deviation to the affected side.", ref: "TMJ chapter [1]" },
          { t: "Disc displacement with reduction", ok: false, harm: 10, why: "That clicks; hers stopped clicking." },
          { t: "TMJ dislocation", ok: false, harm: 10, why: "Dislocation leaves the mouth stuck open." },
          { t: "Ankylosis", ok: false, harm: 10, why: "Ankylosis is painless fixed restriction after trauma/infection." }
        ] },
      { type: "choose", tag: "Mechanism", q: "Why did the click stop?", sec: "patho",
        teach: "Disc slips forward; if condyle recaptures it on opening there is a click; if not, the disc blocks translation — no click, limited opening.",
        options: [
          { t: "The displaced disc is no longer recaptured, so it blocks opening", ok: true, why: "This is the mechanism the chapter gives.", ref: "TMJ chapter [1]" },
          { t: "The joint has healed", ok: false, harm: 10, why: "Loss of click with lock means non-reduction." },
          { t: "Fracture", ok: false, harm: 10, why: "There was no trauma to cause fracture." },
          { t: "Muscle spasm only", ok: false, harm: 10, why: "Joint signs, muscles non-tender." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Treatment — select all.", sec: "manage",
        teach: "Disc without reduction: NSAIDs; appliance if disc not deformed; stretching; surgery if conservative fails. STG: reassure, heat, splint, physiotherapy, amitriptyline 25 mg at night.",
        options: [
          { t: "NSAID — ibuprofen 400 mg 6-hourly", ok: true, why: "This is the listed analgesia.", ref: "TMJ chapter [1]" },
          { t: "Appliance (splint) and jaw stretching exercises", ok: true, why: "Listed conservative care.", ref: "TMJ chapter [1]" },
          { t: "Heat and reassurance; arthroscopic or open surgery only if conservative care fails", ok: true, why: "STG primary care and escalation.", ref: "TMJ chapter [1][5]" },
          { t: "Forced opening under sedation as the only treatment", ok: false, harm: 20, pit: "force", why: "Conservative care comes first." }
        ] },
      { type: "choose", tag: "Dose", q: "Ibuprofen dosing?", sec: "drugs",
        teach: "Ibuprofen 400 mg 6-hourly for pain. Amitriptyline 25 mg at night (STG). Prednisolone short course for capsulitis.",
        options: [
          { t: "400 mg 6-hourly", ok: true, why: "This is the chapter's ibuprofen dose.", ref: "TMJ chapter [1]" },
          { t: "4,000 mg 6-hourly", ok: false, harm: 30, why: "This is tenfold the 400 mg dose." },
          { t: "Amitriptyline 250 mg at night", ok: false, harm: 30, why: "Tenfold the STG 25 mg dose." },
          { t: "Opioids long term", ok: false, harm: 20, why: "That treatment is not indicated here." }
        ] },
      { type: "choose", tag: "Septic", q: "The hot, swollen, painful TMJ with fever?", sec: "populations",
        teach: "Septic arthritis: inflamed painful limited joint ± fever — urgent aspirate, IV broad-spectrum antibiotics until culture (vancomycin IV for MRSA), drain; then passive opening exercises.",
        options: [
          { t: "Septic arthritis — urgent aspiration and IV broad-spectrum antibiotics, drain", ok: true, why: "The chapter's septic TMJ plan.", ref: "TMJ chapter [2]" },
          { t: "Splint and NSAID", ok: false, harm: 30, pit: "septic", why: "Septic joint needs urgent aspiration and IV antibiotics." },
          { t: "Steroid injection", ok: false, harm: 30, pit: "septic", why: "Steroid injection is dangerous in infection." },
          { t: "Review in a week", ok: false, harm: 30, pit: "septic", why: "Septic arthritis is urgent, not routine." }
        ] }
    ],
    debrief: `<ul><li>Click with reduction (~1 in 3) — treat only if painful.</li>
      <li><b>Closed lock</b>: click gone, opening ≤ 30 mm (normal 45–50), <b>deviates to the affected side</b>.</li>
      <li>NSAID (ibuprofen 400 mg 6-hourly), splint, stretching, heat; STG amitriptyline 25 mg nocte; surgery if conservative fails.</li>
      <li><b>Hot joint + fever = septic arthritis</b> — aspirate, IV antibiotics, drain.</li></ul>`
  });

  /* ===================== 5. Teething ===================== */
  add({
    id: "teething-7m-benzocaine-amber-fever-39", chapter: "tooth-development-anomalies", chapterTitle: "Teething and Tooth Development — Delayed, Missing, Misshapen or Discoloured Teeth",
    title: "Teething — or something else?", teaser: "A 7-month-old (8 kg) is drooling, fussy, chewing everything, with red gums. His mother uses a benzocaine teething gel and an amber necklace. Tonight he has a temperature of 39 °C and is off feeds; grandmother says 'it's just teething'.", specialty: "Paediatrics", hue: 180, level: 3, diff: 5, band: 6,
    badge: "Fever Is Not Teething", diagnosis: "Teething — but fever ≥ 38 °C needs another cause looked for",
    patient: "Infant, 7 months (8 kg)", setting: "BHU",
    vitals: { Temp: "39 °C", Gums: "red, lower incisor erupting", Feeding: "reduced", Hydration: "adequate" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Attributing fever to teething delays treatment of infection." },
    objectives: [
      { t: "Teething facts", stages: [3, 4] },
      { t: "Safe care", stages: [5, 6] },
      { t: "Anomalies", stages: [7] }
    ],
    pitfalls: [
      { id: "fever", t: "Blaming fever on teething." },
      { id: "unsafe", t: "Unsafe remedies or dose." }
    ],
    intro: "<p>Drooling and red gums at 7 months — but <b>39 °C</b> tonight; <b>benzocaine gel and amber necklace</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Teething signs, fever, feeding, cough, diarrhoea, urine, remedies", a: "<b>Drooling, chewing, fussy for a week; fever 39 °C since evening; feeding less; no cough or diarrhoea; benzocaine gel and amber necklace.</b>", k: "key", min: 1, why: "Teething causes a mild temperature rise, not fever ≥ 38 °C.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Gums, ears, throat, chest, urine, rash, colour", a: "<b>Lower central incisor erupting; red right eardrum bulging; chest clear; no rash; pink lips.</b>", k: "key", min: 1, why: "Look for another cause of fever.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Urine dipstick", tier: 1, tat: 15, a: "<b>Negative.</b>", k: "key", why: "Exclude UTI in febrile infants.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Fever", q: "Is the 39 °C due to teething?", sec: "glance",
        teach: "Teething: drooling, fussiness, red gums, chewing; mild temperature rise but not fever ≥ 38 °C — look for infection. Fever, diarrhoea or unusual illness → examine for another cause.",
        options: [
          { t: "No — fever ≥ 38 °C isn't teething; he has otitis media", ok: true, why: "Teething doesn't cause true fever; another cause was found.", ref: "Teething chapter [1]" },
          { t: "Yes — teething causes high fever", ok: false, harm: 25, pit: "fever", why: "Teething causes only a mild rise." },
          { t: "Yes — no need to examine", ok: false, harm: 25, pit: "fever", why: "Always look for another cause." },
          { t: "Due to the amber necklace", ok: false, harm: 10, why: "An infection is the cause of fever." }
        ] },
      { type: "choose", tag: "Timetable", q: "When do teeth usually come?", sec: "patho",
        teach: "First tooth 5–10 months (lower central incisors); 20 milk teeth by ~2½ years; permanent from ~6 years; mixed dentition 6–11. Times vary greatly.",
        options: [
          { t: "First tooth 5–10 months; 20 milk teeth by about 2½ years; permanent from about 6", ok: true, why: "This is the chapter's eruption timetable.", ref: "Teething chapter [1][2]" },
          { t: "First tooth at 2 years", ok: false, harm: 10, why: "The first tooth is usually at 5–10 months." },
          { t: "32 milk teeth", ok: false, harm: 10, why: "20 milk teeth; 32 permanent." },
          { t: "Permanent teeth at 1 year", ok: false, harm: 10, why: "Permanent teeth come from about 6 years." }
        ] },
      { type: "choose", tag: "Remedies", multi: true, q: "Safe teething care — select all.", sec: "manage",
        teach: "Cold/hard teether, gum massage; paracetamol/ibuprofen by weight; avoid teething gels (benzocaine → methaemoglobinaemia) and amber/teething necklaces; brush with a smear of fluoride toothpaste from the first tooth.",
        options: [
          { t: "Cold silicone teether and gum massage", ok: true, why: "These are listed safe measures.", ref: "Teething chapter [1][4]" },
          { t: "Stop the benzocaine gel — risk of methaemoglobinaemia", ok: true, why: "Gels are unsafe and no more effective.", ref: "Teething chapter [1][4] (STG)" },
          { t: "Remove the amber necklace", ok: true, why: "Necklaces are advised against.", ref: "Teething chapter [1][4]" },
          { t: "Rub whisky on the gums", ok: false, harm: 20, pit: "unsafe", why: "Alcohol on the gums is an unsafe remedy." }
        ] },
      { type: "choose", tag: "Paracetamol", q: "Paracetamol for 8 kg?", sec: "drugs",
        teach: "STG: syrup paracetamol 125 mg/5 mL as needed, weight-based. STANDARD (not in chapter): 15 mg/kg per dose → 8 kg ≈ 120 mg ≈ 5 mL of 125 mg/5 mL, up to 4 times daily.",
        options: [
          { t: "About 120 mg (≈ 5 mL of 125 mg/5 mL) per dose, up to 4 times daily", ok: true, why: "STG syrup; weight-based dose STANDARD (not in chapter): 15 mg/kg × 8 kg." },
          { t: "50 mL per dose", ok: false, harm: 30, pit: "unsafe", why: "Tenfold — liver toxicity." },
          { t: "Adult 500 mg tablet", ok: false, harm: 25, pit: "unsafe", why: "Far above his weight-based dose." },
          { t: "Aspirin", ok: false, harm: 25, pit: "unsafe", why: "Aspirin is not used in children." }
        ] },
      { type: "choose", tag: "Anomaly", scene: "<p>His <b>3-year-old cousin</b> has grey-brown bands across the teeth; his mother took an antibiotic in pregnancy. Another child has notched incisors.</p>", q: "Think of?", sec: "populations",
        teach: "Grey/brown bands — tetracycline; white flecks to brown mottling — fluorosis; notched (Hutchinson) incisors, mulberry molars — congenital syphilis; delayed teeth — hypothyroidism, syndromes.",
        options: [
          { t: "Tetracycline staining; notched incisors suggest congenital syphilis", ok: true, why: "The chapter's anomaly patterns.", ref: "Teething chapter [3]" },
          { t: "Normal variation", ok: false, harm: 15, why: "These are specific anomalies." },
          { t: "Fluorosis for both", ok: false, harm: 10, why: "Fluorosis is flecks/mottling." },
          { t: "Poor brushing", ok: false, harm: 10, why: "Intrinsic anomalies, not plaque." }
        ] }
    ],
    debrief: `<ul><li>First tooth 5–10 months; 20 milk teeth by ~2½ years; permanent from ~6.</li>
      <li>Teething: drooling, fussiness, red gums, chewing; <b>fever ≥ 38 °C is not teething — look for infection</b>.</li>
      <li>Cold teether, gum massage, paracetamol by weight; <b>no benzocaine gels (methaemoglobinaemia), no amber necklaces</b>.</li>
      <li>Anomalies: tetracycline bands, fluorosis, Hutchinson incisors (syphilis), delayed teeth (hypothyroidism).</li></ul>`
  });
})();
