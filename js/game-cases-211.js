/* Clinical Quest cases, set 211 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   Achilles tendon rupture, children's buckle/physeal fractures, avulsed tooth, cavernous sinus thrombosis, carotid dissection.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Achilles rupture ===================== */
  add({
    id: "achilles-archer-kicked-heel", chapter: "achilles-tendon-rupture", chapterTitle: "Achilles tendon rupture",
    title: "Kicked in the heel at archery", teaser: "A 45-year-old archer felt someone kick his heel while dancing after a match — nobody was there. He can still walk, flat-footed. Squeeze the calf.", specialty: "Orthopaedics", hue: 20, level: 3, diff: 2, band: 3,
    badge: "Squeeze the Calf", diagnosis: "Acute Achilles tendon rupture",
    patient: "Man, 45", setting: "District hospital emergency, Punakha",
    vitals: { HR: "84", BP: "132/82", T: "36.7 °C", RR: "14" }, start: 55, target: 145,
    objectives: [
      { t: "Diagnose clinically", stages: [3] },
      { t: "Splint correctly", stages: [4] },
      { t: "Definitive care and risk drugs", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "missed", t: "Calling it a sprain because he can walk." },
      { id: "cipro", t: "Ignoring fluoroquinolone risk." }
    ],
    intro: "<p>A 45-year-old archer felt a <b>pop, as if kicked in the heel</b>, while dancing after a match. He walks in, <b>flat-footed</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Mechanism", a: "<b>Sudden pop at push-off; felt kicked.</b>", k: "key", why: "A pop or kick sensation in the heel is typical.", sec: "presentation" },
        { t: "Drugs", a: "<b>Took ciprofloxacin last week; had a steroid injection near the heel last year.</b>", k: "key", why: "Fluoroquinolones and glucocorticoids raise rupture risk.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Thompson test (prone, squeeze calf)", a: "<b>No plantar flexion on the right.</b>", k: "key", why: "Thompson test is 96% sensitive.", sec: "glance" },
        { t: "Gap, tiptoe", a: "Palpable gap 4 cm above heel; can't tiptoe.", k: "ok", why: "Gap palpation and Matles test support the diagnosis.", sec: "presentation" },
        { t: "Bony tenderness", a: "None.", k: "ok", why: "Bony tenderness suggests ankle fracture.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Imaging needed?", tier: 1, tat: 5, a: "<b>Clinical diagnosis is clear.</b>", k: "key", why: "Thompson, Matles and gap make the diagnosis.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "glance",
        teach: "Thompson test (prone, squeeze calf — no plantar flexion = rupture; 96% sensitive) plus Matles test and gap palpation. Patients can often still walk.",
        options: [
          { t: "Acute Achilles tendon rupture", ok: true, why: "Pop, positive Thompson, palpable gap, can't tiptoe.", ref: "Achilles chapter (Merck)" },
          { t: "Ankle sprain — he can walk", ok: false, harm: 30, pit: "missed", why: "Walking doesn't exclude rupture." },
          { t: "Calf muscle tear", ok: false, harm: 15, why: "Calf tears have a normal Thompson test." },
          { t: "DVT", ok: false, harm: 15, why: "There was a clear injury with a gap." }
        ] },
      { type: "choose", tag: "Splint", q: "Initial management?", sec: "manage", heal: 15,
        teach: "Below-knee backslab in full plantar flexion, crutches, non-weight-bearing; orthopaedic referral. Analgesia: paracetamol 1 g QDS, short ibuprofen.",
        options: [
          { t: "Backslab in full plantar flexion, crutches, non-weight-bearing, orthopaedic referral", ok: true, why: "Plantar flexion brings the tendon ends together.", ref: "Achilles chapter (Merck)" },
          { t: "Backslab at 90° (neutral)", ok: false, harm: 25, why: "The splint must be in full plantar flexion." },
          { t: "Crepe bandage and walk on it", ok: false, harm: 30, pit: "missed", why: "Non-weight-bearing in plantar flexion is needed." },
          { t: "Steroid injection for pain", ok: false, harm: 30, why: "Steroids are a rupture risk factor." }
        ] },
      { type: "choose", tag: "Definitive", q: "Orthopaedics discuss options.", sec: "manage",
        teach: "Non-operative: equinus cast/boot with heel wedges, progressively to neutral over ~8–10 weeks, early protected weight-bearing and rehab. Surgery: younger athletes, late presentation, large gap. VTE prophylaxis (enoxaparin 40 mg) if risk factors.",
        options: [
          { t: "Boot with heel wedges to neutral over 8–10 weeks, rehab; surgery considered for large gap or late", ok: true, why: "Non-operative functional treatment is an accepted option.", ref: "Achilles chapter" },
          { t: "Plaster for 1 week then normal walking", ok: false, harm: 25, why: "Wedges are removed progressively over 8–10 weeks." },
          { t: "Enoxaparin 400 mg daily", ok: false, harm: 35, why: "Tenfold error: prophylaxis is 40 mg daily." },
          { t: "No follow-up", ok: false, harm: 25, why: "Needs a rehabilitation timeline." }
        ] },
      { type: "choose", tag: "Prevent", scene: "<p>His <b>70-year-old father on prednisolone</b> has a UTI.</p>", q: "Antibiotic thought?", sec: "drugs",
        teach: "Fluoroquinolones (ciprofloxacin, levofloxacin) and glucocorticoids increase rupture; avoid ciprofloxacin where alternatives exist; counsel older patients and those on steroids.",
        options: [
          { t: "Choose a non-quinolone if possible; if ciprofloxacin is needed, warn about tendon pain", ok: true, why: "Older age plus steroids plus quinolone raises tendon rupture risk.", ref: "Achilles chapter (Merck); Bhutan note" },
          { t: "Ciprofloxacin without a word", ok: false, harm: 25, pit: "cipro", why: "Counsel about tendon rupture risk." },
          { t: "Stop prednisolone abruptly", ok: false, harm: 30, why: "Stopping steroids abruptly is not the answer." },
          { t: "Levofloxacin instead — no tendon risk", ok: false, harm: 25, pit: "cipro", why: "Levofloxacin carries the same risk." }
        ] }
    ],
    debrief: `<ul><li><b>Pop + can still walk</b> — do the Thompson test.</li>
      <li><b>Backslab in full plantar flexion,</b> non-weight-bearing, orthopaedics.</li>
      <li><b>Boot with wedges over 8–10 weeks</b> or surgery.</li>
      <li><b>Quinolones and steroids</b> raise risk.</li></ul>`
  });

  /* ===================== 2. Children's fractures ===================== */
  add({
    id: "child-wrist-buckle-terrace", chapter: "fractures-child", chapterTitle: "Common fractures in children",
    title: "Fell off the terrace wall", teaser: "A 7-year-old (20 kg) fell from a terrace wall onto an outstretched hand. The X-ray shows a bulge in the distal radius cortex — no break. Not every fracture needs a cast.", specialty: "Orthopaedics", hue: 45, level: 3, diff: 2, band: 3,
    badge: "Buckle: No Cast", diagnosis: "Buckle (torus) fracture of the distal radius",
    patient: "Boy, 7, 20 kg", setting: "District hospital emergency, Wangdue",
    vitals: { HR: "108", BP: "100/64", T: "36.7 °C", RR: "22" }, start: 55, target: 145,
    objectives: [
      { t: "Analgesia and splint first", stages: [3] },
      { t: "Recognise the buckle fracture", stages: [4] },
      { t: "Physeal and toddler patterns", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Paediatric analgesia dose errors." },
      { id: "miss-physis", t: "Discharging physeal tenderness as normal." }
    ],
    intro: "<p>A 7-year-old boy (20 kg) <b>fell from a terrace wall onto his outstretched right hand</b>. His wrist hurts.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Mechanism and witness", a: "<b>Fell from a 1 m wall while playing; seen by his sister.</b>", k: "key", why: "Check the story fits the injury.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Palpate bone and growth plates", a: "<b>Tender over distal radius metaphysis; growth plate not tender.</b>", k: "key", why: "Palpate along the bone and over growth plates.", sec: "presentation" },
        { t: "Deformity, neurovascular", a: "No deformity; hand pink, sensation normal.", k: "ok", why: "Deformity suggests a complete fracture.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Wrist X-ray (after splint)", tier: 2, tat: 60, a: "<b>Cortex bulges on the distal radius; no break.</b>", k: "key", why: "A bulging cortex without a break = buckle.", sec: "overview" }
      ] },
      { type: "choose", tag: "Analgesia", q: "First, before X-ray (20 kg)?", sec: "manage", heal: 15,
        teach: "Analgesia early: ibuprofen 10 mg/kg + paracetamol 15 mg/kg; splint before X-ray; elevate. 20 kg → ibuprofen 200 mg, paracetamol 300 mg.",
        options: [
          { t: "Ibuprofen 200 mg + paracetamol 300 mg; splint and elevate before X-ray", ok: true, why: "10 mg/kg × 20 = 200 mg; 15 mg/kg × 20 = 300 mg.", ref: "Fractures child chapter" },
          { t: "Paracetamol 3,000 mg", ok: false, harm: 40, pit: "dose-error", why: "Tenfold error: 15 mg/kg × 20 kg = 300 mg." },
          { t: "No analgesia until the X-ray", ok: false, harm: 20, why: "Give analgesia early and splint first." },
          { t: "IM injection for pain", ok: false, harm: 15, why: "Oral ibuprofen and paracetamol are first line." }
        ] },
      { type: "choose", tag: "Diagnose", q: "Treatment of the X-ray finding?", sec: "manage",
        teach: "Buckle (torus): cortex bulges, no break — stable; removable splint ~3 weeks; no cast; no follow-up needed.",
        options: [
          { t: "Buckle fracture — removable splint about 3 weeks; no cast; no follow-up", ok: true, why: "Buckle fractures are stable.", ref: "Fractures child chapter (Merck)" },
          { t: "Above-elbow plaster 6 weeks", ok: false, harm: 20, why: "Buckle fractures are not casted." },
          { t: "Manipulation under sedation", ok: false, harm: 25, why: "No displacement to reduce." },
          { t: "No splint — just a sprain", ok: false, harm: 15, why: "A removable splint for comfort ~3 weeks." }
        ] },
      { type: "choose", tag: "Growth plate", scene: "<p>A <b>12-year-old</b> has <b>tenderness over the distal radius growth plate</b> but a <b>normal X-ray</b>.</p>", q: "Plan?", sec: "overview",
        teach: "Growth plate is the weakest part: tenderness over it with a normal X-ray = Salter–Harris I until proven otherwise — splint and re-examine in days; III–V → orthopaedics.",
        options: [
          { t: "Treat as Salter–Harris I — splint and re-examine in a few days", ok: true, why: "Physeal tenderness with normal X-ray = SH I until proven otherwise.", ref: "Fractures child chapter (Merck)" },
          { t: "Normal X-ray — discharge without splint", ok: false, harm: 30, pit: "miss-physis", why: "SH I can have a normal X-ray." },
          { t: "Physiotherapy only", ok: false, harm: 20, pit: "miss-physis", why: "Splint and re-examine within days instead." },
          { t: "Plaster 12 weeks", ok: false, harm: 15, why: "Children heal fast; splint and re-examine." }
        ] },
      { type: "choose", tag: "Toddler", scene: "<p>A <b>2-year-old refuses to walk</b> after a twist while running; X-ray shows an <b>undisplaced spiral distal tibia fracture</b>. The story fits.</p>", q: "Plan?", sec: "overview",
        teach: "Toddler's fracture: undisplaced spiral distal tibia, age 9 months–3 years; cast/boot 3–4 weeks. Always ask: does the story fit? (safeguarding).",
        options: [
          { t: "Toddler's fracture — cast or boot 3–4 weeks; story fits, document", ok: true, why: "Classic toddler's fracture with a consistent story.", ref: "Fractures child chapter" },
          { t: "Open surgery", ok: false, harm: 25, why: "Undisplaced toddler's fractures need a cast/boot only." },
          { t: "Send home with no immobilisation", ok: false, harm: 20, why: "A cast or boot for 3–4 weeks is needed." },
          { t: "Ignore the history entirely", ok: false, harm: 15, why: "Always check the story fits the injury." }
        ] }
    ],
    debrief: `<ul><li><b>Analgesia + splint before X-ray:</b> ibuprofen 10 mg/kg + paracetamol 15 mg/kg.</li>
      <li><b>Buckle:</b> removable splint, no cast.</li>
      <li><b>Physeal tenderness, normal X-ray</b> = SH I until proven otherwise.</li>
      <li><b>Toddler spiral tibia:</b> cast 3–4 weeks; does the story fit?</li></ul>`
  });

  /* ===================== 3. Avulsed tooth ===================== */
  add({
    id: "tooth-knocked-out-football", chapter: "dental-trauma", chapterTitle: "Dental trauma — knocked-out and broken teeth, jaw fracture and dislocation",
    title: "Tooth out at football", teaser: "A 15-year-old took an elbow to the mouth at football; his front tooth is in his friend's hand, dirty. The clock is running — 30 to 60 minutes.", specialty: "Dental", hue: 195, level: 3, diff: 2, band: 3,
    badge: "Hold the Crown", diagnosis: "Avulsed permanent upper incisor",
    patient: "Boy, 15", setting: "District hospital emergency, Gelephu",
    vitals: { HR: "96", BP: "118/72", T: "36.7 °C", RR: "16" }, start: 45, target: 145,
    objectives: [
      { t: "Check other injuries", stages: [3] },
      { t: "Replant correctly", stages: [4] },
      { t: "Baby teeth and jaw problems", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "scrub", t: "Scrubbing or drying the root." },
      { id: "baby-replant", t: "Replanting a baby tooth." }
    ],
    intro: "<p>A 15-year-old was hit in the mouth at football <b>15 minutes ago</b>. His <b>upper front tooth is out</b>; a friend holds it, dirty.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Head injury, neck pain", a: "<b>No loss of consciousness; no neck pain.</b>", k: "key", why: "Check airway and head injury first.", sec: "presentation" },
        { t: "Tetanus status", a: "Booster at school 2 years ago.", k: "ok", why: "Tetanus status is part of assessment.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Mouth, bite, other teeth", a: "<b>Empty bleeding socket UR1; bite normal; no step.</b>", k: "key", why: "Look for missing teeth, bite, step deformity.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Count the teeth", tier: 1, tat: 5, a: "<b>All teeth accounted for.</b>", k: "key", why: "A missing tooth may have been inhaled — chest X-ray.", sec: "invest" }
      ] },
      { type: "choose", tag: "Assess", q: "Priority?", sec: "presentation",
        teach: "Check airway and head injury first; a tooth not found may have been inhaled (chest X-ray) or swallowed.",
        options: [
          { t: "Airway and head injury fine — this is a permanent tooth avulsion: replant now", ok: true, why: "Success depends on time; replant within 30–60 minutes.", ref: "Dental trauma chapter [2]" },
          { t: "Send to dentist next week", ok: false, harm: 35, why: "After 1 hour retention falls and the root resorbs." },
          { t: "Throw the tooth away", ok: false, harm: 35, why: "Permanent teeth should be replanted." },
          { t: "Chest X-ray first though the tooth is found", ok: false, harm: 15, why: "X-ray only if a tooth is missing." }
        ] },
      { type: "choose", tag: "Replant", q: "How?", sec: "manage", heal: 15,
        teach: "Hold by the crown only; if dirty rinse in cold water or saline up to 10 seconds — don't scrub; replant gently; bite on gauze; urgent dentist for splinting. If not possible: store in milk, saline, saliva (cheek).",
        options: [
          { t: "Hold by crown, rinse in saline ≤ 10 s, replant gently, bite on gauze, urgent dentist", ok: true, why: "Keeps the root's ligament cells alive.", ref: "Dental trauma chapter [1][2]" },
          { t: "Scrub the root clean with a brush", ok: false, harm: 35, pit: "scrub", why: "Scrubbing kills the periodontal ligament cells." },
          { t: "Wrap it in dry tissue to take to the dentist", ok: false, harm: 30, pit: "scrub", why: "Drying kills the root cells; store in milk or saliva." },
          { t: "Hold it by the root to rinse", ok: false, harm: 25, pit: "scrub", why: "Hold by the crown only, never the root." }
        ] },
      { type: "choose", tag: "Baby tooth", scene: "<p>A <b>4-year-old</b> fell; a <b>front baby tooth</b> is knocked out.</p>", q: "Replant?", sec: "glance",
        teach: "Do not replant a primary tooth — it can damage the permanent tooth.",
        options: [
          { t: "No — don't replant a baby tooth; analgesia and dental review", ok: true, why: "Replanting can damage the permanent tooth bud.", ref: "Dental trauma chapter [2]" },
          { t: "Yes, replant within 30 minutes", ok: false, harm: 30, pit: "baby-replant", why: "Primary teeth are not replanted." },
          { t: "Store in milk for replant tomorrow", ok: false, harm: 25, pit: "baby-replant", why: "Primary teeth are not replanted." },
          { t: "Ignore — no review needed", ok: false, harm: 10, why: "Check for other injuries and safeguarding." }
        ] },
      { type: "choose", tag: "Jaw", scene: "<p>A man <b>yawned and now cannot close his mouth</b>; no trauma.</p>", q: "Action?", sec: "manage",
        teach: "Jaw dislocation: thumbs wrapped in gauze on lower molars, press down and back while lifting the chin; sedation rarely needed; reduce early.",
        options: [
          { t: "Reduce: gauze-wrapped thumbs on lower molars, press down and back, lift chin", ok: true, why: "Early manual reduction usually works without sedation.", ref: "Dental trauma chapter [3]" },
          { t: "Refer to India for surgery", ok: false, harm: 25, why: "Manual reduction is done early locally." },
          { t: "Wait for it to go back by itself", ok: false, harm: 20, why: "Reduce early; waiting makes it harder." },
          { t: "Push upward on the chin forcefully", ok: false, harm: 25, why: "Press down and back on the molars first." }
        ] }
    ],
    debrief: `<ul><li><b>Airway and head injury first;</b> chest X-ray if a tooth is missing.</li>
      <li><b>Permanent tooth:</b> hold crown, rinse ≤ 10 s, replant, dentist within 30–60 min.</li>
      <li><b>Never scrub or dry;</b> store in milk, saline or saliva.</li>
      <li><b>Never replant a baby tooth.</b></li></ul>`
  });

  /* ===================== 4. Cavernous sinus thrombosis ===================== */
  add({
    id: "cst-nose-boil-bulging-eye", chapter: "cavernous-sinus-thrombosis", chapterTitle: "Cavernous Sinus Thrombosis",
    title: "Squeezed a nose boil", teaser: "A 32-year-old squeezed a boil on his nose four days ago. Now: high fever, a swollen bulging right eye and he can't look outwards. The left eye is starting to swell.", specialty: "Infectious disease", hue: 5, level: 3, diff: 3, band: 3,
    badge: "Both Eyes Now", diagnosis: "Septic cavernous sinus thrombosis",
    patient: "Man, 32", setting: "District hospital emergency, Tsirang",
    vitals: { T: "39.6 °C", HR: "122", BP: "104/66", RR: "22" }, start: 40, target: 145,
    objectives: [
      { t: "Recognise CST", stages: [3] },
      { t: "Antibiotics at the right dose", stages: [4] },
      { t: "Anticoagulate and source control", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Ceftriaxone dose errors." },
      { id: "orbital-only", t: "Treating as simple periorbital cellulitis." }
    ],
    intro: "<p>A 32-year-old <b>squeezed a boil on his nose</b> 4 days ago. He now has <b>high fever, headache and a swollen, bulging right eye</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Source", a: "<b>Nasal boil squeezed; no dental pain.</b>", k: "key", why: "Nasal furuncle, sinusitis and teeth are sources.", sec: "overview" },
        { t: "Confusion, double vision", a: "Double vision looking right.", k: "ok", why: "Diplopia from cranial nerve palsies.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Eyes", a: "<b>Right proptosis, chemosis; can't abduct right eye; left lid starting to swell.</b>", k: "key", why: "6th nerve palsy and spread to the other eye = CST.", sec: "glance" },
        { t: "Forehead sensation, pupils", a: "Numb right forehead; pupils equal.", k: "ok", why: "V1 involvement sits in the sinus wall.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Blood cultures", tier: 2, tat: 2880, a: "<b>Taken before antibiotics.</b>", k: "key", why: "Blood cultures, then antibiotics.", sec: "manage" },
        { t: "CT venogram / MRV", tier: 3, tat: 240, a: "Filling defect in both cavernous sinuses.", k: "ok", why: "Urgent imaging confirms.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "glance",
        teach: "Fever + swollen, bulging eye + eye-movement palsy, the other eye starting, or confusion = cavernous sinus thrombosis until proved otherwise. S. aureus in 70%.",
        options: [
          { t: "Septic cavernous sinus thrombosis", ok: true, why: "Fever, proptosis, 6th nerve palsy, spread to the other eye.", ref: "CST chapter (Merck)" },
          { t: "Periorbital cellulitis — oral antibiotics", ok: false, harm: 30, pit: "orbital-only", why: "Ophthalmoplegia and bilateral signs mean CST." },
          { t: "Allergic eye swelling", ok: false, harm: 30, why: "High fever and nerve palsy are not allergy." },
          { t: "Thyroid eye disease", ok: false, harm: 20, why: "Acute febrile illness after a boil is infection." }
        ] },
      { type: "choose", tag: "Antibiotics", q: "Antibiotics (adult)?", sec: "manage", heal: 15,
        teach: "Ceftriaxone 2 g IV 12-hourly (STG meningitis dose) + cloxacillin 2 g IV 4–6-hourly, or vancomycin where MRSA is common; + metronidazole if dental source.",
        options: [
          { t: "Ceftriaxone 2 g IV 12-hourly + cloxacillin 2 g IV 4–6-hourly", ok: true, why: "Covers S. aureus at CNS doses.", ref: "CST chapter; STG meningitis dose" },
          { t: "Ceftriaxone 20 g IV", ok: false, harm: 40, pit: "dose-error", why: "Tenfold error: 2 g 12-hourly." },
          { t: "Oral cloxacillin 500 mg", ok: false, harm: 35, pit: "orbital-only", why: "CST needs IV CNS-dose antibiotics." },
          { t: "Wait for culture results", ok: false, harm: 35, why: "Start antibiotics after cultures immediately." }
        ] },
      { type: "choose", tag: "Anticoagulate", q: "Anticoagulation?", sec: "manage",
        teach: "Anticoagulation: unfractionated heparin or enoxaparin if no contraindication — reduces morbidity and mortality (Merck; AHA 2024).",
        options: [
          { t: "Start heparin/enoxaparin if no contraindication", ok: true, why: "Anticoagulation reduces morbidity and mortality.", ref: "CST chapter (Merck; AHA 2024)" },
          { t: "Never anticoagulate infected clots", ok: false, harm: 25, why: "Anticoagulation is recommended without contraindication." },
          { t: "Aspirin only", ok: false, harm: 20, why: "Heparin or enoxaparin is used." },
          { t: "Warfarin loading alone today", ok: false, harm: 20, why: "Start with heparin or enoxaparin." }
        ] },
      { type: "choose", tag: "Source", q: "At 24 hours: no better; sphenoid sinusitis on scan.", sec: "manage",
        teach: "Source control: sphenoid sinus drainage if no response in 24 h; drain dental abscess. ICU for reduced consciousness. Mortality 10–15%.",
        options: [
          { t: "Urgent ENT drainage of the sphenoid sinus at the referral centre", ok: true, why: "No response in 24 h → drain the source.", ref: "CST chapter (Merck)" },
          { t: "Just continue and wait a week", ok: false, harm: 30, why: "Drain the source if no response at 24 h." },
          { t: "Stop antibiotics", ok: false, harm: 35, why: "IV antibiotics must continue alongside drainage." },
          { t: "Steroids alone", ok: false, harm: 25, why: "Dexamethasone is specialist adjunct only." }
        ] }
    ],
    debrief: `<ul><li><b>Fever + proptosis + eye-movement palsy + other eye</b> = CST.</li>
      <li><b>Cultures, then ceftriaxone 2 g 12-hourly + cloxacillin 2 g 4–6-hourly.</b></li>
      <li><b>Anticoagulate</b> if no contraindication.</li>
      <li><b>Drain the source</b> if no response at 24 h.</li></ul>`
  });

  /* ===================== 5. Carotid dissection ===================== */
  add({
    id: "dissection-neck-massage-horner", chapter: "cervical-artery-dissection", chapterTitle: "Cervical artery (carotid/vertebral) dissection",
    title: "Neck pain after massage", teaser: "A 36-year-old woman had a vigorous traditional neck massage. Now: left neck and eye pain, a droopy left eyelid and small pupil. Brain CT alone isn't enough.", specialty: "Neurology", hue: 250, level: 3, diff: 3, band: 3,
    badge: "Image the Neck", diagnosis: "Left internal carotid artery dissection with Horner syndrome",
    patient: "Woman, 36", setting: "District hospital emergency, Trongsa",
    vitals: { BP: "136/84", HR: "84", T: "36.7 °C", RR: "16" }, start: 50, target: 145,
    objectives: [
      { t: "Recognise dissection", stages: [3] },
      { t: "Image and treat", stages: [4] },
      { t: "Duration and stroke", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "migraine", t: "Calling it migraine." },
      { id: "ct-only", t: "Brain CT without neck vessels." }
    ],
    intro: "<p>A 36-year-old woman had a <b>vigorous traditional neck massage</b> 2 days ago. She has <b>left neck and eye pain</b> and her <b>left eyelid droops</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pain and trigger", a: "<b>New left neck/frontal pain since the massage.</b>", k: "key", why: "New unilateral head/neck pain is a warning sign.", sec: "glance" },
        { t: "Visual loss, weakness", a: "Brief blurring left eye yesterday.", k: "ok", why: "Amaurosis fugax suggests carotid disease.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Eyes", a: "<b>Left ptosis and small pupil (Horner).</b>", k: "key", why: "Horner + neck pain = think carotid dissection.", sec: "presentation" },
        { t: "Neurology", a: "No weakness or speech problem.", k: "ok", why: "Check for hemispheric stroke.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "CTA neck and head", tier: 3, tat: 480, a: "<b>Tapered narrowing of the left ICA — dissection.</b>", k: "key", why: "Neck vessel imaging, not just brain CT.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Most likely?", sec: "presentation",
        teach: "Carotid dissection: periorbital/frontal/anterior neck pain, Horner, amaurosis fugax, hemispheric stroke. Pain may mimic migraine or cluster headache. ~1/5 of strokes in the young.",
        options: [
          { t: "Left carotid artery dissection with Horner syndrome", ok: true, why: "New neck pain, Horner and amaurosis after neck manipulation.", ref: "Dissection chapter [3]" },
          { t: "Migraine", ok: false, harm: 30, pit: "migraine", why: "Horner and amaurosis are not migraine." },
          { t: "Mechanical neck strain", ok: false, harm: 25, why: "Neurological signs rule out simple neck pain." },
          { t: "Cluster headache", ok: false, harm: 20, why: "New Horner after neck trauma needs vessel imaging." }
        ] },
      { type: "choose", tag: "Image + treat", q: "Management?", sec: "manage", heal: 15,
        teach: "Young adult with stroke or Horner plus neck pain: neck vessel imaging (CTA at JDWNRH), not just brain CT. Antiplatelet (aspirin) or anticoagulant — similar outcomes. Highest stroke risk first 2 weeks.",
        options: [
          { t: "CTA neck at JDWNRH; start aspirin (or anticoagulation) — similar outcomes", ok: true, why: "Antithrombotic treatment lowers stroke risk early.", ref: "Dissection chapter [1]; Bhutan note" },
          { t: "Brain CT only and discharge", ok: false, harm: 35, pit: "ct-only", why: "Neck vessel imaging is needed." },
          { t: "Further neck massage", ok: false, harm: 35, why: "Neck manipulation is the likely trigger." },
          { t: "Triptan for the headache", ok: false, harm: 30, pit: "migraine", why: "This is a dissection, not migraine." }
        ] },
      { type: "choose", tag: "Duration", q: "How long and then?", sec: "manage",
        teach: "Duration ~3–6 months, then reimage. Recurrence ~4%; higher with connective tissue disease/FMD.",
        options: [
          { t: "3–6 months of treatment, then reimage", ok: true, why: "Reimaging guides stopping.", ref: "Dissection chapter" },
          { t: "Lifelong warfarin for everyone", ok: false, harm: 20, why: "Usually 3–6 months, then reimage." },
          { t: "Stop after 3 days", ok: false, harm: 25, why: "Stroke risk is highest in the first 2 weeks." },
          { t: "No follow-up imaging", ok: false, harm: 15, why: "Reimage after 3–6 months." }
        ] },
      { type: "choose", tag: "Stroke", scene: "<p>A <b>30-year-old man</b> arrives within 2 hours with <b>right weakness and aphasia</b> and <b>left neck pain</b> after a road accident.</p>", q: "Approach?", sec: "manage",
        teach: "Acute stroke pathway as usual (including thrombolysis assessment); image the neck vessels too.",
        options: [
          { t: "Acute stroke pathway as usual plus neck vessel imaging", ok: true, why: "Dissection stroke follows the standard stroke pathway.", ref: "Dissection chapter [1]" },
          { t: "Skip the stroke pathway because it's a dissection", ok: false, harm: 35, why: "Use the stroke pathway as usual." },
          { t: "Brain CT only", ok: false, harm: 30, pit: "ct-only", why: "Image the neck vessels too." },
          { t: "Neck massage for the pain", ok: false, harm: 35, why: "Never manipulate a suspected dissection." }
        ] }
    ],
    debrief: `<ul><li><b>New unilateral neck/head pain + Horner</b> → carotid dissection.</li>
      <li><b>Image the neck</b> (CTA), not just the brain.</li>
      <li><b>Aspirin or anticoagulant</b> — similar outcomes; 3–6 months then reimage.</li>
      <li><b>Stroke:</b> usual pathway.</li></ul>`
  });
})();
