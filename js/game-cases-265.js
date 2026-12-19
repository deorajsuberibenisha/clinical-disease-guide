/* Clinical Quest cases, set 265 (19 Dec 2026, session f75a768b): CONSULTANT band 6 — children, miscellaneous.
   An innocent murmur heard during fever (and a newborn murmur that isn't), a sacral dimple with a hair tuft, a club
   foot whose family stopped the brace, a cleft baby losing weight, and labial adhesions that must never be forced.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are
   labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Innocent murmur ===================== */
  add({
    id: "murmur-4y-fever-stills-vs-newborn", chapter: "innocent-murmur", chapterTitle: "Heart murmurs in children (innocent or not?)",
    title: "A murmur heard during a fever", teaser: "A 4-year-old girl with fever from a cold has a soft musical systolic murmur at the lower left sternal edge. The parents are terrified; a relative says she must stop playing and take antibiotics before dental visits. A neighbour's 3-day-old baby also has a murmur.", specialty: "Paediatrics / Cardiology", hue: 0, level: 3, diff: 5, band: 6,
    badge: "Seven S Murmur", diagnosis: "Innocent (Still's) murmur — the newborn needs echo",
    patient: "Girl, 4 (and newborn)", setting: "Paediatric OPD, district hospital",
    vitals: { Temp: "38.4", SpO2: "99%", "Femoral pulses": "normal", Growth: "50th centile" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Missed pathology in a newborn can be dangerous; needless restriction harms the child." },
    objectives: [
      { t: "Innocent or not", stages: [3, 4] },
      { t: "Explain and record", stages: [5, 6] },
      { t: "Newborns", stages: [7] }
    ],
    pitfalls: [
      { id: "overcall", t: "Treating an innocent murmur as disease." },
      { id: "newborn", t: "Reassuring a newborn murmur without echo." }
    ],
    intro: "<p>A soft musical systolic murmur in a <b>febrile 4-year-old</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Feeding, sweating, weight gain, breathlessness, cyanosis, syncope, family", a: "<b>Eats well, active, no sweating with feeds as a baby, no breathlessness, cyanosis or fainting; no family heart disease.</b>", k: "key", min: 1, why: "These history points separate innocent from pathological murmurs.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Murmur features in different positions, S2, clicks, femorals, SpO2, liver", a: "<b>Grade 2 musical 'twanging' systolic murmur at LLSB, softer on sitting; normal split S2; no click; femorals normal; SpO₂ 99%; no liver enlargement.</b>", k: "key", min: 1, why: "Examine supine, left lateral, sitting; S2, clicks, femorals, SpO₂.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "None routinely; re-examine when afebrile", tier: 1, tat: 10, a: "<b>Re-examined 1 week later, afebrile: murmur softer, same character.</b>", k: "key", why: "No ECG/CXR (misleading); re-examine when well.", sec: "manage" }
      ] },
      { type: "choose", tag: "Type", q: "Innocent or pathological?", sec: "glance",
        teach: "Seven S's: soft, systolic, small area, short, single, sweet, sensitive to position. Still's: systolic grade 1–2, musical twanging, LLSB to apex, 3–6 y, most common. Louder with fever, anaemia.",
        options: [
          { t: "Innocent Still's murmur — meets the seven S's, louder with fever", ok: true, why: "Soft, systolic, musical, position-sensitive at age 4.", ref: "Murmur chapter (AAFP)" },
          { t: "VSD", ok: false, harm: 15, pit: "overcall", why: "A VSD is harsh and holosystolic." },
          { t: "PDA", ok: false, harm: 10, why: "PDA is a continuous machinery murmur." },
          { t: "Rheumatic heart disease", ok: false, harm: 15, pit: "overcall", why: "Not a diastolic or holosystolic murmur." }
        ] },
      { type: "choose", tag: "Red flags", multi: true, q: "Which would mean referral for echo? Select all.", sec: "ddx",
        teach: "Refer for diastolic/holosystolic, grade ≥ 3, harsh, abnormal S2, click, symptoms (feeding, sweating, poor growth, cyanosis, syncope). Newborns: echo/refer. Down syndrome: echo regardless.",
        options: [
          { t: "Diastolic or holosystolic murmur, or grade ≥ 3", ok: true, why: "These are listed referral features.", ref: "Murmur chapter (AAFP)" },
          { t: "Harsh murmur, ejection click or fixed split S2", ok: true, why: "These suggest structural disease.", ref: "Murmur chapter" },
          { t: "Poor growth, sweating with feeds, cyanosis or syncope", ok: true, why: "Symptoms make a murmur pathological until proven otherwise.", ref: "Murmur chapter (AAFP)" },
          { t: "Murmur softer when sitting", ok: false, harm: 10, why: "Position sensitivity suggests an innocent murmur." }
        ] },
      { type: "choose", tag: "Explain", q: "The relative's advice about play and antibiotics?", sec: "manage",
        teach: "Innocent: explain clearly — normal heart, no restrictions, no antibiotic prophylaxis; write it in the health record to prevent repeated referrals.",
        options: [
          { t: "Normal heart: no restrictions, no antibiotic prophylaxis; record it in her health book", ok: true, why: "The chapter's innocent-murmur advice.", ref: "Murmur chapter (expert opinion)" },
          { t: "Stop sports", ok: false, harm: 20, pit: "overcall", why: "Innocent murmurs need no restriction." },
          { t: "Amoxicillin before dental visits", ok: false, harm: 20, pit: "overcall", why: "No prophylaxis for an innocent murmur." },
          { t: "Yearly echo for life", ok: false, harm: 15, pit: "overcall", why: "Innocent murmurs disappear by adulthood." }
        ] },
      { type: "choose", tag: "Tests", q: "Should you do an ECG and chest X-ray?", sec: "invest",
        teach: "No ECG/CXR — misleading. Echo and paediatric cardiology if pathological. Echo at JDWNRH/regional hospitals; cardiology camps.",
        options: [
          { t: "No — ECG and CXR are misleading; echo only if features are pathological", ok: true, why: "The chapter advises against ECG/CXR screening.", ref: "Murmur chapter" },
          { t: "Yes, both, always", ok: false, harm: 15, pit: "overcall", why: "They mislead more than help." },
          { t: "Cardiac MRI", ok: false, harm: 15, pit: "overcall", why: "Cardiac MRI is not indicated here." },
          { t: "Blood cultures", ok: false, harm: 10, why: "No signs of endocarditis." }
        ] },
      { type: "choose", tag: "Newborn", q: "The 3-day-old with a soft murmur?", sec: "populations",
        teach: "Newborns: higher pathology rate — echo/refer. Always check newborns. Down syndrome: echo regardless (AV septal defect).",
        options: [
          { t: "Echo/refer — newborn murmurs have a higher rate of pathology", ok: true, why: "The chapter's newborn rule.", ref: "Murmur chapter (AAFP)" },
          { t: "Reassure — the seven S's apply", ok: false, harm: 25, pit: "newborn", why: "Newborns need echo regardless." },
          { t: "Review at age 5", ok: false, harm: 25, pit: "newborn", why: "Too late for a duct-dependent lesion." },
          { t: "ECG only", ok: false, harm: 15, pit: "newborn", why: "Echocardiography is the right test." }
        ] }
    ],
    debrief: `<ul><li>Innocent murmurs in 20–80% of children; <b>seven S's</b>; louder with fever — re-examine when well.</li>
      <li>Refer: diastolic/holosystolic, grade ≥ 3, harsh, click, abnormal S2, symptoms.</li>
      <li>Innocent: no restrictions, <b>no antibiotic prophylaxis</b>, record it; no ECG/CXR.</li>
      <li><b>Newborns and Down syndrome: echo.</b></li></ul>`
  });

  /* ===================== 2. Sacral dimple ===================== */
  add({
    id: "dimple-newborn-hair-tuft-high-mri", chapter: "sacral-dimple", chapterTitle: "Sacral dimple in a baby",
    title: "A dimple with a tuft of hair", teaser: "A newborn has a 7 mm sacral dimple 3.5 cm above the anus with a tuft of hair. Its base can't be seen. A twin brother has a 3 mm dimple right at the anus with a visible base.", specialty: "Neonatology / Neurosurgery", hue: 280, level: 3, diff: 5, band: 6,
    badge: "Hair Tuft MRI", diagnosis: "Atypical sacral dimple — suspected occult spinal dysraphism (twin: simple dimple)",
    patient: "Newborn twins", setting: "Postnatal ward, JDWNRH",
    vitals: { Size: "7 mm", "From anus": "3.5 cm", Base: "not seen", Marker: "hair tuft" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "A missed dermal sinus or tethered cord can cause meningitis or disability." },
    objectives: [
      { t: "Simple vs atypical", stages: [3, 4] },
      { t: "Image correctly", stages: [5, 6] },
      { t: "Discharging pit", stages: [7] }
    ],
    pitfalls: [
      { id: "reassure", t: "Reassuring an atypical dimple." },
      { id: "overscan", t: "Scanning a simple dimple." }
    ],
    intro: "<p>A <b>7 mm high dimple with a hair tuft</b>, base not visible.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pregnancy, folic acid, family history, discharge", a: "<b>No folic acid in early pregnancy; no family history of spina bifida; no discharge from the dimple.</b>", k: "key", min: 1, why: "Context for dysraphism; discharge suggests a sinus.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Size, position, base, markers, legs, feet, anus, urine stream", a: "<b>7 mm midline dimple 3.5 cm above anus, base not seen, hair tuft; legs move well; feet normal; anus normal; good urine stream.</b>", k: "key", min: 1, why: "Examine size, position, base, markers, legs, feet, anus, urine stream.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "MRI spine (skin marker)", tier: 3, tat: 240, a: "<b>MRI: low-lying conus with a thickened filum — tethered cord.</b>", k: "key", why: "Skin markers or neurological signs → MRI.", sec: "invest" }
      ] },
      { type: "choose", tag: "Classify", q: "Simple or atypical?", sec: "glance",
        teach: "Simple: midline, ≤ 5 mm, ≤ 2.5 cm from anus, base visible, no skin markers — no imaging. Atypical: > 5 mm, > 2.5 cm, base not seen, off midline, markers.",
        options: [
          { t: "Atypical — > 5 mm, > 2.5 cm from anus, base not seen, hair tuft", ok: true, why: "Meets several atypical criteria.", ref: "Sacral dimple chapter (WA)" },
          { t: "Simple — reassure", ok: false, harm: 25, pit: "reassure", why: "Size, height, base and hair all make it atypical." },
          { t: "Normal variant needing no thought", ok: false, harm: 20, pit: "reassure", why: "Hair tufts can mark dysraphism." },
          { t: "Pilonidal sinus", ok: false, harm: 10, why: "In a newborn, think dysraphism." }
        ] },
      { type: "choose", tag: "Imaging", q: "Which imaging?", sec: "invest",
        teach: "Atypical → spinal ultrasound then MRI if abnormal; skin markers or neurological signs → MRI. After ~3 months, ultrasound limited — MRI.",
        options: [
          { t: "MRI, because a skin marker (hair tuft) is present", ok: true, why: "Skin markers go straight to MRI.", ref: "Sacral dimple chapter (WA)" },
          { t: "No imaging", ok: false, harm: 25, pit: "reassure", why: "Atypical dimples need imaging." },
          { t: "Plain X-ray only", ok: false, harm: 15, why: "Ultrasound or MRI image the cord." },
          { t: "Wait until he walks", ok: false, harm: 20, pit: "reassure", why: "Early diagnosis prevents disability." }
        ] },
      { type: "choose", tag: "Result", q: "MRI shows a tethered cord.", sec: "manage",
        teach: "Atypical: ultrasound/MRI; neurosurgery if abnormal. Tethered cord: weak legs, club foot.",
        options: [
          { t: "Refer to neurosurgery", ok: true, why: "Abnormal imaging goes to neurosurgery.", ref: "Sacral dimple chapter" },
          { t: "Reassure — legs move", ok: false, harm: 20, pit: "reassure", why: "Tethering can cause later deficits." },
          { t: "Repeat MRI in 10 years", ok: false, harm: 20, why: "Refer to neurosurgery now, not later." },
          { t: "Antibiotics", ok: false, harm: 10, why: "There is no infection to treat." }
        ] },
      { type: "choose", tag: "Twin", multi: true, q: "Twin: 3 mm midline dimple at the anus, base visible, no markers. True statements — select all.", sec: "populations",
        teach: "Simple dimple needs no imaging; reassure. 3 mm midline dimple at anus: reassure. Check for dimples during newborn examination.",
        options: [
          { t: "It's a simple dimple", ok: true, why: "It meets every simple criterion.", ref: "Sacral dimple chapter (WA)" },
          { t: "No imaging is needed", ok: true, why: "Simple dimples need no scan.", ref: "Sacral dimple chapter (WA)" },
          { t: "Reassure the parents", ok: true, why: "The chapter's scenario: 3 mm at anus → reassure.", ref: "Sacral dimple chapter" },
          { t: "MRI because his twin is abnormal", ok: false, harm: 15, pit: "overscan", why: "Classify each dimple on its own features." }
        ] },
      { type: "choose", tag: "Discharge", q: "A dimple begins discharging fluid.", sec: "ddx",
        teach: "Discharging pit: dermal sinus — meningitis risk; urgent.",
        options: [
          { t: "Dermal sinus — urgent imaging and neurosurgery (meningitis risk)", ok: true, why: "A discharging pit is urgent.", ref: "Sacral dimple chapter" },
          { t: "Probe it to see where it goes", ok: false, harm: 25, why: "Probing risks introducing infection." },
          { t: "Topical antibiotic and review", ok: false, harm: 20, why: "Needs urgent imaging, not cream." },
          { t: "Ignore", ok: false, harm: 25, why: "A dermal sinus carries meningitis risk." }
        ] }
    ],
    debrief: `<ul><li><b>Simple</b> (midline, ≤ 5 mm, ≤ 2.5 cm from anus, base seen, no marker) → reassure, no scan.</li>
      <li>Atypical → ultrasound then MRI; <b>skin marker or neuro signs → MRI</b>; &gt; 3 months → MRI.</li>
      <li>Abnormal → neurosurgery.</li>
      <li><b>Discharging pit = dermal sinus — urgent</b> (meningitis risk).</li></ul>`
  });

  /* ===================== 3. Club foot ===================== */
  add({
    id: "clubfoot-tsirang-brace-stopped-relapse", chapter: "clubfoot-child", chapterTitle: "Club Foot & Developmental Dysplasia of the Hip",
    title: "The foot is turning in again", teaser: "A 2-year-old from Tsirang was treated for club foot with casts and a tenotomy as a baby. The family stopped the boots-and-bar brace at 8 months because of the long journey. Now the foot is turning in again and he walks on its outer edge.", specialty: "Orthopaedics", hue: 40, level: 3, diff: 5, band: 6,
    badge: "Brace Till Four", diagnosis: "Relapsed idiopathic club foot after brace non-adherence",
    patient: "Boy, 2", setting: "Orthopaedic OPD, regional referral hospital",
    vitals: { Foot: "adducted, varus", Equinus: "mild", Hips: "stable", Spine: "normal" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Relapse becomes harder to correct the longer it lasts." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Ponseti again", stages: [5, 6] },
      { t: "Newborn and hip", stages: [7] }
    ],
    pitfalls: [
      { id: "brace", t: "Not addressing brace adherence." },
      { id: "surgery", t: "Extensive surgery before recasting." }
    ],
    intro: "<p>Club foot relapse after the family <b>stopped the brace</b> at 8 months.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Previous treatment, brace use, barriers, walking", a: "<b>6 casts and tenotomy in infancy; brace stopped at 8 months — long trip, child cried, parents thought it was cured; walking on the outer edge for 4 months.</b>", k: "key", min: 1, why: "Brace non-adherence is the main relapse cause.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Foot correctability, spine, hips", a: "<b>Forefoot adducted, heel in varus, mild equinus, partly correctable; spine normal; hips stable.</b>", k: "key", min: 1, why: "Check correctability, spine and hips (associated conditions).", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Clinical (Pirani score)", tier: 1, tat: 10, a: "<b>Pirani 3.</b>", k: "key", why: "Club foot is a clinical diagnosis; Pirani 0–6 guides casts.", sec: "invest" }
      ] },
      { type: "choose", tag: "Why", q: "Why did it relapse?", sec: "glance",
        teach: "Ponseti: weekly casts → tenotomy → boots and bar 23 h/day for 3 months, then nights until age 4. Family stops the brace → relapse risk very high.",
        options: [
          { t: "The brace was stopped early — relapse risk is very high without it", ok: true, why: "The chapter links stopping the brace to relapse.", ref: "Club foot chapter" },
          { t: "The tenotomy failed", ok: false, harm: 10, why: "The brace phase is the usual failure." },
          { t: "It's a new condition", ok: false, harm: 10, why: "This is relapse of the same deformity." },
          { t: "Casts are always ineffective", ok: false, harm: 15, why: "Ponseti works well with brace adherence." }
        ] },
      { type: "choose", tag: "Brace", q: "How long should the brace have been worn?", sec: "manage",
        teach: "Boots and bar 23 h/day for 3 months and nights until age 4.",
        options: [
          { t: "23 hours a day for 3 months, then at night until age 4", ok: true, why: "The chapter's brace schedule.", ref: "Club foot chapter" },
          { t: "Until walking", ok: false, harm: 15, pit: "brace", why: "The brace continues at night until age 4." },
          { t: "1 hour a day for a month", ok: false, harm: 15, pit: "brace", why: "That is far too little brace time." },
          { t: "Not needed after tenotomy", ok: false, harm: 20, pit: "brace", why: "The brace prevents relapse." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Plan now — select all.", sec: "manage",
        teach: "Relapse — recasting; tibialis anterior transfer if dynamic supination later. Ponseti works up to several years of age (more casts). Counselling, follow-up. Families need support for weekly visits and brace adherence.",
        options: [
          { t: "Recasting (Ponseti) — works up to several years of age", ok: true, why: "Relapse is treated with recasting.", ref: "Club foot chapter" },
          { t: "Counselling and support for travel and brace adherence", ok: true, why: "The chapter stresses family support.", ref: "Club foot chapter (Bhutan note)" },
          { t: "Tibialis anterior transfer later if dynamic supination persists", ok: true, why: "This is the listed later option.", ref: "Club foot chapter" },
          { t: "Extensive release surgery first", ok: false, harm: 20, pit: "surgery", why: "Ponseti recasting comes first." }
        ] },
      { type: "choose", tag: "Untreated", q: "Why push treatment?", sec: "patho",
        teach: "Untreated → walking on the side of the foot, disability. Gentle serial stretching remodels ligaments.",
        options: [
          { t: "Untreated club foot leads to walking on the side of the foot and disability", ok: true, why: "The chapter's untreated outcome.", ref: "Club foot chapter" },
          { t: "It corrects itself", ok: false, harm: 20, why: "Rigid club foot doesn't self-correct." },
          { t: "Only cosmetic", ok: false, harm: 15, why: "Untreated, it causes real disability." },
          { t: "Shoes will fix it", ok: false, harm: 15, why: "Not without casting and bracing." }
        ] },
      { type: "choose", tag: "Newborn", scene: "<p>A <b>breech first-born girl</b> has a foot that turns in but <b>corrects fully</b> with gentle pressure.</p>", q: "Plan?", sec: "populations",
        teach: "Positional talipes: fully correctable passively. DDH risk: breech, female, family history, first-born. Ortolani/Barlow at birth and 6–8 weeks; hip ultrasound at 4–6 weeks if risk. Pavlik harness < 6 months.",
        options: [
          { t: "Positional talipes; but she has DDH risks — hip ultrasound at 4–6 weeks", ok: true, why: "Correctable foot; breech + female + first-born are DDH risks.", ref: "Club foot chapter" },
          { t: "Ponseti casting now", ok: false, harm: 15, why: "Fully correctable feet aren't club foot." },
          { t: "Ignore the hips", ok: false, harm: 20, why: "Breech, female, first-born need hip screening." },
          { t: "Spica cast at birth", ok: false, harm: 20, why: "Pavlik harness under 6 months if DDH found." }
        ] }
    ],
    debrief: `<ul><li>Club foot: rigid, not passively correctable; <b>Ponseti</b> casts → tenotomy → brace.</li>
      <li><b>Brace 23 h/day for 3 months, then nights until age 4</b> — stopping it risks relapse.</li>
      <li>Relapse: recast (works up to several years); support families with travel.</li>
      <li>DDH: breech, female, first-born, family history → hip ultrasound; Pavlik &lt; 6 months.</li></ul>`
  });

  /* ===================== 4. Cleft ===================== */
  add({
    id: "cleft-samtse-newborn-weight-loss-bottle", chapter: "cleft-child", chapterTitle: "Cleft Lip & Cleft Palate",
    title: "A cleft baby losing weight", teaser: "A 3-week-old from Samtse with a complete left cleft lip and palate has lost weight. Milk comes out of his nose, feeds take an hour, and he is being given sugar water by spoon. Nobody has examined his heart or hearing.", specialty: "Paediatrics / Plastic surgery", hue: 20, level: 3, diff: 5, band: 6,
    badge: "Feed Upright Weigh Weekly", diagnosis: "Cleft lip and palate with feeding failure",
    patient: "Boy, 3 weeks, 2.8 kg (birth 3.1 kg)", setting: "Paediatric ward, regional referral hospital",
    vitals: { Weight: "2.8 kg (birth 3.1)", Feeds: "60 min", Nasal: "regurgitation", Hydration: "mild dehydration" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Feeding failure in cleft babies causes malnutrition and death if missed." },
    objectives: [
      { t: "Feeding first", stages: [3, 4] },
      { t: "Team and timing", stages: [5, 6] },
      { t: "Airway and post-op", stages: [7] }
    ],
    pitfalls: [
      { id: "feed", t: "Inadequate feeding plan." },
      { id: "dose", t: "Paracetamol dose error." }
    ],
    intro: "<p>A 3-week-old with cleft lip and palate <b>below birth weight</b>, nasal regurgitation, given sugar water.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Feeding method, duration, nasal milk, urine, maternal factors", a: "<b>Tries breastfeeding, can't seal; 60-minute feeds; milk from nose; sugar water by spoon; 4 wet nappies a day; mother on no anticonvulsants, no folic acid in pregnancy.</b>", k: "key", min: 1, why: "Poor suck, long feeds, nasal milk, poor weight gain.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Palate (look and feel), jaw, airway, heart, other anomalies", a: "<b>Complete left cleft lip and palate; jaw normal size; airway clear; no murmur; no other anomalies.</b>", k: "key", min: 1, why: "Full newborn exam; check jaw/airway (Pierre Robin) and heart.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Weight, hearing screen; Hb before surgery", tier: 2, tat: 60, a: "<b>Weight 2.8 kg; hearing screen referred for repeat; Hb 13.</b>", k: "key", why: "Hearing screen; Hb before surgery; weigh weekly.", sec: "invest" }
      ] },
      { type: "choose", tag: "Feeding", multi: true, q: "Feeding plan — select all.", sec: "manage",
        teach: "Feeding: expressed breast milk via squeezable cleft bottle, cup or spoon; upright; frequent burping; target normal weight gain; weigh weekly.",
        options: [
          { t: "Expressed breast milk via a squeezable bottle or cup", ok: true, why: "The chapter's cleft feeding method.", ref: "Cleft chapter" },
          { t: "Feed upright with frequent burping", ok: true, why: "Upright feeding reduces nasal regurgitation.", ref: "Cleft chapter" },
          { t: "Weigh weekly with a weight-gain target", ok: true, why: "Weekly weighing catches feeding failure.", ref: "Cleft chapter" },
          { t: "Continue sugar water", ok: false, harm: 25, pit: "feed", why: "Sugar water has no nutrition for growth." }
        ] },
      { type: "choose", tag: "Why urgent", q: "Why is feeding the priority?", sec: "glance",
        teach: "Feeding problems in the first weeks cause malnutrition and death if missed. Register cleft babies early.",
        options: [
          { t: "Missed feeding problems cause malnutrition and death in the first weeks", ok: true, why: "The chapter's key warning.", ref: "Cleft chapter" },
          { t: "Surgery fixes feeding immediately at birth", ok: false, harm: 15, why: "Lip repair is at 3–6 months." },
          { t: "Feeding is a cosmetic concern", ok: false, harm: 20, pit: "feed", why: "Feeding failure is life-threatening." },
          { t: "He'll learn to suck", ok: false, harm: 20, pit: "feed", why: "A complete cleft prevents an effective seal." }
        ] },
      { type: "choose", tag: "Timing", q: "Surgery timing?", sec: "manage",
        teach: "Lip 3–6 months; palate 9–12 months; alveolar bone graft 8–11 years; revisions as needed. Late repair still helps.",
        options: [
          { t: "Lip at 3–6 months, palate at 9–12 months", ok: true, why: "The chapter's surgical timing.", ref: "Cleft chapter" },
          { t: "Both at 5 years", ok: false, harm: 20, why: "Too late for speech development." },
          { t: "Palate in the first week", ok: false, harm: 15, why: "Palate repair is at 9–12 months." },
          { t: "No surgery needed", ok: false, harm: 20, why: "Repair allows speech, eating and appearance." }
        ] },
      { type: "choose", tag: "Team", q: "Who else is needed long term?", sec: "populations",
        teach: "Team: surgery, ENT/hearing (grommets for glue ear), speech therapy from 2–3 years, dental/orthodontic, genetics, psychosocial support.",
        options: [
          { t: "ENT/hearing, speech therapy, dental/orthodontics, genetics and psychosocial support", ok: true, why: "The chapter's cleft team.", ref: "Cleft chapter" },
          { t: "Only the surgeon", ok: false, harm: 15, why: "Hearing, speech and dental care matter." },
          { t: "Hearing doesn't matter", ok: false, harm: 15, why: "Glue ear is common; grommets may be needed." },
          { t: "Speech therapy from birth only", ok: false, harm: 10, why: "Speech therapy starts at 2–3 years." }
        ] },
      { type: "choose", tag: "Post-op", q: "After lip repair at 4 months (6 kg), paracetamol dose?", sec: "drugs",
        teach: "Paracetamol 15 mg/kg for post-op pain. Pierre Robin: small jaw, airway obstruction — prone, nasopharyngeal airway, urgent referral. Folic acid 5 mg pre-conception next pregnancy.",
        options: [
          { t: "15 mg/kg × 6 kg = 90 mg per dose", ok: true, why: "The chapter's paracetamol dose, worked for 6 kg.", ref: "Cleft chapter" },
          { t: "900 mg per dose", ok: false, harm: 30, pit: "dose", why: "Tenfold overdose — liver failure risk." },
          { t: "15 mg total", ok: false, harm: 15, pit: "dose", why: "That is 2.5 mg/kg, far too little." },
          { t: "No analgesia — babies don't feel pain", ok: false, harm: 20, why: "Post-op pain must be treated." }
        ] }
    ],
    debrief: `<ul><li>Examine every newborn palate; <b>feeding failure kills if missed</b>.</li>
      <li>Expressed breast milk via squeezable bottle/cup, upright, burp, <b>weigh weekly</b>.</li>
      <li>Lip 3–6 months; palate 9–12 months; team: ENT/hearing, speech, dental, genetics.</li>
      <li>Paracetamol 15 mg/kg post-op; Pierre Robin airway: prone, NPA, urgent.</li></ul>`
  });

  /* ===================== 5. Labial adhesions ===================== */
  add({
    id: "labial-2y-uti-forced-apart-oestrogen", chapter: "labial-adhesions", chapterTitle: "Labial adhesions in girls",
    title: "'Her private parts are closed'", teaser: "A 2-year-old girl has a urinary infection. Her grandmother noticed the labia look joined and wants them pulled apart today. A relative fears it means abuse.", specialty: "Paediatrics", hue: 320, level: 3, diff: 5, band: 6,
    badge: "Never Force Apart", diagnosis: "Labial adhesions with UTI",
    patient: "Girl, 2", setting: "Paediatric OPD, district hospital",
    vitals: { Temp: "38.2", "Urine dip": "nitrites +", Fusion: "thin translucent line", Opening: "small anterior" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Untreated UTI and forced separation both cause harm." },
    objectives: [
      { t: "Recognise and reassure", stages: [3, 4] },
      { t: "Treat if symptomatic", stages: [5, 6] },
      { t: "Prevent recurrence", stages: [7] }
    ],
    pitfalls: [
      { id: "force", t: "Forcing the labia apart." },
      { id: "overtreat", t: "Treating asymptomatic adhesions." }
    ],
    intro: "<p>A 2-year-old with <b>UTI and fused labia minora</b>; family wants them pulled apart.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Urine stream, dribbling, nappy rash, soaps, injuries, behaviour", a: "<b>Dribbles after passing urine; nappy rash and scented soaps; no injury or behaviour change; consistent story from both parents.</b>", k: "key", min: 1, why: "Dribbling, UTI, irritation; consider abuse only if inconsistent or scarring.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine (frog-leg, gentle labial traction).", hint: "Each step takes about 1 minute.", items: [
        { t: "Fusion line, opening, skin, injury", a: "<b>Thin translucent midline line joining the labia minora; small anterior opening; no white thin skin; no bruising or scarring.</b>", k: "key", min: 1, why: "Translucent line; look for lichen sclerosus, infection and trauma.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Urine culture", tier: 2, tat: 120, a: "<b>E. coli UTI.</b>", k: "key", why: "Treat UTI; STG says look for labial adhesion in girls with UTI.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis — and is it abuse?", sec: "ddx",
        teach: "Labial adhesions: thin pale line, 3 months–6 years, low oestrogen + irritation. Sexual abuse injury: scarring, inconsistent story. Lichen sclerosus: white, thin skin.",
        options: [
          { t: "Labial adhesions — common, harmless; no features of abuse", ok: true, why: "A translucent line, consistent story, no scarring.", ref: "Labial adhesions chapter (Better Health)" },
          { t: "Definitely abuse", ok: false, harm: 20, why: "No scarring or inconsistent story." },
          { t: "Imperforate hymen", ok: false, harm: 10, why: "That's a bulging membrane in an older girl." },
          { t: "Ambiguous genitalia", ok: false, harm: 10, why: "There is no clitoromegaly here." }
        ] },
      { type: "choose", tag: "Force", q: "Grandmother wants them pulled apart today.", sec: "glance",
        teach: "No force — never. Retention or failed treatment: referral for separation under anaesthesia/analgesia.",
        options: [
          { t: "Never force them apart — explain why", ok: true, why: "Forcing is painful, traumatic and causes re-fusion.", ref: "Labial adhesions chapter" },
          { t: "Pull apart in clinic", ok: false, harm: 30, pit: "force", why: "The chapter says never force." },
          { t: "Teach grandmother to pull daily", ok: false, harm: 30, pit: "force", why: "Forcing causes pain and scarring." },
          { t: "Cut with scissors", ok: false, harm: 30, pit: "force", why: "Never; specialist separation only if needed." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "She is symptomatic (UTI, dribbling). Plan — select all.", sec: "manage",
        teach: "Symptomatic: oestrogen cream with a cotton bud along the line, gentle traction, 1–2× daily for 2–8 weeks (~80% success). Treat UTI. Oestrogen cream not on NEML. Breast budding/vulval pigment resolve after stopping.",
        options: [
          { t: "Treat the UTI", ok: true, why: "The urinary infection needs treatment.", ref: "Labial adhesions chapter" },
          { t: "Oestrogen cream along the line once or twice daily for 2–8 weeks (~80% success)", ok: true, why: "The chapter's treatment for symptomatic girls.", ref: "Labial adhesions chapter (Better Health)" },
          { t: "Warn of temporary breast budding or pigment that resolves on stopping", ok: true, why: "Listed reversible side effects.", ref: "Labial adhesions chapter (Better Health)" },
          { t: "Oral oestrogen tablets", ok: false, harm: 20, why: "Topical cream only; NEML tablets aren't for this." }
        ] },
      { type: "choose", tag: "Asymptomatic", q: "Her cousin, 3, has adhesions but no symptoms.", sec: "populations",
        teach: "Asymptomatic: reassure, no treatment. Most resolve by puberty.",
        options: [
          { t: "Reassure — no treatment; most resolve by puberty", ok: true, why: "Asymptomatic adhesions need no treatment.", ref: "Labial adhesions chapter (Better Health)" },
          { t: "Oestrogen cream anyway", ok: false, harm: 15, pit: "overtreat", why: "Treat only symptomatic girls." },
          { t: "Surgery", ok: false, harm: 20, pit: "overtreat", why: "Not for asymptomatic adhesions." },
          { t: "Force apart gently", ok: false, harm: 30, pit: "force", why: "The labia must never be forced apart." }
        ] },
      { type: "choose", tag: "Recurrence", q: "After separation, how to prevent re-fusion?", sec: "drugs",
        teach: "After separation: petroleum jelly/bland barrier nightly for several months. Recurrence common. Avoid irritants (soaps). Betamethasone 0.05% if lichen sclerosus or oestrogen failure (specialist).",
        options: [
          { t: "Petroleum jelly or zinc barrier nightly for several months; avoid scented soaps", ok: true, why: "Barrier cream prevents re-fusion.", ref: "Labial adhesions chapter (expert opinion)" },
          { t: "Nothing — it never recurs", ok: false, harm: 15, why: "Recurrence after separation is common." },
          { t: "Daily antiseptic soap scrubs", ok: false, harm: 15, why: "Irritation promotes re-fusion." },
          { t: "Potent steroid cream for all", ok: false, harm: 15, why: "Only for lichen sclerosus or failure (specialist)." }
        ] }
    ],
    debrief: `<ul><li>Thin translucent fusion line, 3 months–6 years; harmless; look for it in girls with UTI (STG).</li>
      <li><b>Never force apart.</b></li>
      <li>Asymptomatic → reassure; symptomatic → oestrogen cream 1–2×/day 2–8 weeks (not on NEML).</li>
      <li>After separation: barrier cream nightly; recurrence common.</li></ul>`
  });
})();
