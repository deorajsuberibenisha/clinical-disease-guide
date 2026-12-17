/* Clinical Quest cases, set 47 (17 Dec 2026): district hospital cases (band 3) —
   paediatric septic shock without ICU, haemorrhagic shock, supracondylar fracture,
   neonatal tetanus, preterm respiratory distress.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Paediatric sepsis, no ICU ===================== */
  add({
    id: "sepsis-child-noicu", chapter: "sepsis-child", chapterTitle: "Sepsis & Septic Shock — Children",
    title: "Cold hands, normal pressure", teaser: "A feverish 3-year-old is drowsy with cold hands and a slow capillary refill, but her blood pressure is normal. There's no ICU for 200 km. Should you pour in fluid? The evidence says: not yet.", specialty: "Paediatrics", hue: 15, level: 3, diff: 3, band: 3,
    badge: "Fluids by Setting", diagnosis: "Paediatric sepsis with compensated shock",
    patient: "Girl, 3 years, 15 kg", setting: "District hospital, Samtse",
    vitals: { HR: "168", BP: "92/58", CRT: "4 s", Temp: "39.6 °C" }, start: 40, target: 21,
    objectives: [
      { t: "Recognise sepsis and give antibiotics in an hour", stages: [3, 4] },
      { t: "Choose fluids by blood pressure and setting", stages: [5] },
      { t: "Escalate when hypotensive", stages: [7] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Dose errors." },
      { id: "feast-bolus", t: "Bolusing a non-hypotensive child with no ICU." },
      { id: "delay-abx", t: "Delaying antibiotics." }
    ],
    intro: "<p>A 3-year-old (15 kg) has had <b>fever for 2 days</b>; today she is <b>drowsy</b> with cold hands. The nearest PICU is in Thimphu.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Urine, feeding, drowsiness", a: "<b>Little urine since morning; drowsy.</b>", k: "key", why: "Organ dysfunction.", sec: "glance" },
        { t: "Rash, cough, diarrhoea", a: "Cough 2 days.", k: "ok", why: "Source.", sec: "glance" },
        { t: "Malnutrition, anaemia", a: "Neither.", k: "key", why: "Changes bolus speed.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Perfusion", a: "<b>CRT 4 s, cold mottled hands, fast weak pulse; BP 92/58.</b>", k: "key", why: "Shock without hypotension.", sec: "glance" },
        { t: "Chest", a: "Crackles right base; RR 44; SpO₂ 91%.", k: "key", why: "Pneumonia source; oxygen.", sec: "glance" },
        { t: "Liver, neck, purpura", a: "Liver 1 cm; no purpura; neck supple.", k: "ok", why: "Baseline; meningococcus.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Glucose", tier: 1, tat: 2, a: "<b>48 mg/dL.</b>", k: "key", why: "Treat under 54 mg/dL.", sec: "manage" },
        { t: "Blood culture, lactate", tier: 2, tat: 30, a: "Lactate 3.8.", k: "ok", why: "Don't delay antibiotics.", sec: "manage" },
        { t: "Malaria RDT", tier: 1, tat: 15, a: "Negative.", k: "ok", why: "Southern district.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Fever, drowsy, CRT 4 s, cold hands, little urine, BP normal for age.", sec: "glance",
        teach: "Children compensate until late, then crash. Fever + lethargy, fast breathing, fast weak pulse, CRT > 3 s, cold or mottled skin, poor urine = sepsis with shock; BP falls last.",
        options: [
          { t: "Sepsis with compensated shock — treat now", ok: true, why: "Perfusion signs define shock before BP falls.", ref: "Bhutan IMNCI 2024; SSC 2026" },
          { t: "Simple febrile illness — paracetamol", ok: false, harm: 25, pit: "delay-abx", why: "Drowsiness and CRT 4 s mean shock." },
          { t: "Not shock until BP falls", ok: false, harm: 25, why: "Hypotension is a late, pre-arrest sign." },
          { t: "Dehydration from fever", ok: false, harm: 15, why: "Sepsis explains the picture." }
        ] },
      { type: "choose", tag: "First hour", q: "15 kg, glucose 48 mg/dL. Orders?", sec: "manage", heal: 15,
        teach: "Oxygen to SpO₂ ≥ 94% during resuscitation; IV or IO; glucose < 54 mg/dL → 10% dextrose 5 mL/kg (15 kg → 75 mL); cultures; ceftriaxone 80–100 mg/kg (1.2–1.5 g) within 1 hour in shock.",
        options: [
          { t: "Oxygen, IV access, 75 mL 10% dextrose, cultures, ceftriaxone 1.5 g IV within the hour", ok: true, why: "Every dose checked against 15 kg.", ref: "Bhutan IMNCI 2024" },
          { t: "Ceftriaxone 15 g", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — max 100 mg/kg (1.5 g)." },
          { t: "750 mL 10% dextrose", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 5 mL/kg is 75 mL." },
          { t: "Antibiotics after the culture result", ok: false, harm: 25, pit: "delay-abx", why: "Antibiotics within 1 hour in shock." }
        ] },
      { type: "choose", tag: "Fluids", q: "Not hypotensive, no ICU available. Fluid?", sec: "manage",
        teach: "Poor perfusion without hypotension and no ICU: no boluses; maintenance fluids (SSC 2026 strong; FEAST). Hypotensive shock or PICU available: 10–20 mL/kg over 5–20 min, reassess, up to 40 mL/kg without PICU. Stop if liver enlarges or crackles appear.",
        options: [
          { t: "No bolus — maintenance fluids with close monitoring; bolus only if she becomes hypotensive", ok: true, why: "FEAST: boluses raised mortality without ICU.", ref: "SSC 2026; FEAST" },
          { t: "60 mL/kg fast now", ok: false, harm: 25, pit: "feast-bolus", why: "Harmful without ICU in compensated shock." },
          { t: "20 mL/kg bolus anyway", ok: false, harm: 15, pit: "feast-bolus", why: "Not hypotensive and no ICU — avoid boluses." },
          { t: "No fluids at all", ok: false, harm: 15, why: "She still needs maintenance fluid." }
        ] },
      { type: "choose", tag: "Why?", q: "Why might boluses harm children like her?", sec: "patho",
        teach: "FEAST (3,141 African children with severe febrile illness and poor perfusion, no hypotension, no ICU): fluid boluses increased 48-hour mortality (10.6% vs 7.3%) — hence fluids by setting.",
        options: [
          { t: "In FEAST, boluses raised 48-hour mortality in children like her where there was no ICU", ok: true, why: "Explains fluids by setting.", ref: "FEAST; SSC 2026" },
          { t: "Saline is toxic", ok: false, why: "The issue is bolus volume without ICU." },
          { t: "Children don't need fluid", ok: false, harm: 10, why: "Maintenance fluid is still given." },
          { t: "Fluids cause infection", ok: false, why: "The bolus itself raised mortality in FEAST." }
        ] },
      { type: "choose", tag: "Hypotension", scene: "<p><b>Two hours later</b>: BP 68/40, HR 178, CRT 5 s; liver 1 cm, chest unchanged.</p>", vitals: { BP: "68/40", HR: "178" }, q: "Now?", sec: "manage",
        teach: "Hypotensive shock: Ringer's or NS 10–20 mL/kg (150–300 mL) over 5–10 min, reassess after each; up to 40 mL/kg without PICU; then adrenaline or noradrenaline 0.05–0.3 µg/kg/min peripheral or IO; arrange transfer.",
        options: [
          { t: "Bolus 150–300 mL (10–20 mL/kg), reassess liver and chest each time; adrenaline infusion if still shocked after 40 mL/kg", ok: true, why: "Hypotension changes the decision.", ref: "Bhutan IMNCI; SSC 2026" },
          { t: "Still no bolus", ok: false, harm: 25, why: "Hypotensive shock needs boluses." },
          { t: "3 L bolus", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 10–20 mL/kg." },
          { t: "Wait for a central line before inotropes", ok: false, harm: 20, why: "Peripheral or IO is acceptable." }
        ] }
    ],
    debrief: `<ul><li><b>Shock before hypotension:</b> CRT &gt; 3 s, cold mottled skin, fast weak pulse, drowsy, poor urine.</li>
      <li><b>First hour:</b> oxygen, IV/IO, glucose (10% dextrose 5 mL/kg if &lt; 54 mg/dL), ceftriaxone 80–100 mg/kg.</li>
      <li><b>Fluids by setting:</b> no boluses if not hypotensive and no ICU (FEAST); hypotensive → 10–20 mL/kg up to 40.</li>
      <li><b>Persistent shock:</b> adrenaline 0.05–0.3 µg/kg/min peripheral/IO.</li></ul>`
  });

  /* ===================== 2. Haemorrhagic shock ===================== */
  add({
    id: "haemorrhagic-shock-wangdue", chapter: "shock-adult", chapterTitle: "Shock — Adults",
    title: "Shock index 1.5", teaser: "A motorbike rider from near Wangdue is pale with a pulse of 128 and a tender belly. Two litres of saline won't fix a hole. Blood, tranexamic acid and theatre will.", specialty: "Emergency", hue: 355, level: 3, diff: 3, band: 3,
    badge: "Blood, Not Saline", diagnosis: "Haemorrhagic shock (class III) from intra-abdominal bleeding",
    patient: "Man, 45 years, 70 kg", setting: "District hospital, Wangdue",
    vitals: { Pulse: "128", BP: "86/60", RR: "26", SpO2: "95%" }, start: 40, target: 48,
    objectives: [
      { t: "Recognise and classify shock", stages: [3] },
      { t: "Tranexamic acid, blood, limited crystalloid", stages: [4] },
      { t: "Source control and other shock types", stages: [5, 7] }
    ],
    pitfalls: [
      { id: "saline-flood", t: "Large volumes of crystalloid in bleeding." },
      { id: "late-txa", t: "Tranexamic acid late or wrong dose." },
      { id: "wrong-type", t: "Treating the wrong shock type." }
    ],
    intro: "<p>A 45-year-old (70 kg) was thrown from his <b>motorbike</b> 40 minutes ago. He is pale and sweaty with a tender abdomen.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Time of injury", a: "<b>40 minutes ago.</b>", k: "key", why: "TXA within 3 hours.", sec: "manage" },
        { t: "Anticoagulants, medical history", a: "None.", k: "ok", why: "Bleeding risk.", sec: "manage" },
        { t: "Where does it hurt?", a: "Left upper abdomen and shoulder tip.", k: "ok", why: "Splenic injury.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Perfusion", a: "<b>Cold, pale, thready pulse; confused.</b>", k: "key", why: "Hypovolaemic shock.", sec: "glance" },
        { t: "Neck veins, chest", a: "<b>Flat neck veins; clear equal breath sounds.</b>", k: "key", why: "Not obstructive or cardiogenic.", sec: "glance" },
        { t: "Pelvis, long bones", a: "Stable pelvis; no limb fractures.", k: "ok", why: "Other bleeding sites.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FAST scan", tier: 1, tat: 5, a: "<b>Free fluid around the spleen.</b>", k: "key", why: "Abdominal bleeding.", sec: "glance" },
        { t: "Crossmatch, Hb, lactate", tier: 2, tat: 30, a: "Hb 9.8; lactate 5.", k: "key", why: "Blood products.", sec: "manage" }
      ] },
      { type: "choose", tag: "Classify", q: "Pulse 128, BP 86/60, flat veins, clear chest, FAST positive.", sec: "glance",
        teach: "Shock index (HR ÷ SBP) > 0.7 abnormal; 128 ÷ 86 ≈ 1.5. Hypovolaemic: cold, pale, flat veins, clear lungs. Cardiogenic: raised JVP, crackles. Obstructive: raised JVP; absent breath sounds one side.",
        options: [
          { t: "Haemorrhagic (hypovolaemic) shock, about class III — shock index 1.5", ok: true, why: "Flat veins, clear chest, FAST positive.", ref: "Chapter" },
          { t: "Cardiogenic shock", ok: false, harm: 20, pit: "wrong-type", why: "Neck veins flat, lungs clear." },
          { t: "Tension pneumothorax", ok: false, harm: 15, pit: "wrong-type", why: "Breath sounds are equal on both sides." },
          { t: "Anxiety after a fall", ok: false, harm: 25, why: "Shock index 1.5 is real shock." }
        ] },
      { type: "choose", tag: "Resuscitate", q: "Orders?", sec: "manage", heal: 15,
        teach: "Oxygen, two large-bore cannulas; tranexamic acid 1 g IV over 10 min then 1 g over 8 hours, within 3 hours of injury; group O blood early, then balanced red cells : plasma : platelets; limit crystalloid.",
        options: [
          { t: "Oxygen, two large cannulas, tranexamic acid 1 g over 10 minutes then 1 g over 8 hours, group O blood, limit crystalloid", ok: true, why: "Replaces blood and reduces bleeding.", ref: "Chapter; Bhutan EM booklet" },
          { t: "4 L saline then reassess", ok: false, harm: 25, pit: "saline-flood", why: "Dilutes clotting; blood, not saline." },
          { t: "Tranexamic acid 10 g", ok: false, harm: 30, pit: "late-txa", why: "A tenfold error — 1 g then 1 g." },
          { t: "Noradrenaline first", ok: false, harm: 20, pit: "wrong-type", why: "Replace volume and stop bleeding first." }
        ] },
      { type: "choose", tag: "Source", q: "After two units, pulse 120, BP 90/60, FAST still positive.", sec: "manage",
        teach: "Haemorrhagic shock not responding: theatre for source control; continue balanced transfusion.",
        options: [
          { t: "Theatre now for laparotomy with ongoing balanced transfusion", ok: true, why: "Only surgery stops this bleeding.", ref: "Chapter" },
          { t: "CT and observe overnight", ok: false, harm: 25, why: "Unstable patients go to theatre." },
          { t: "More saline", ok: false, harm: 20, pit: "saline-flood", why: "Blood and surgery needed." },
          { t: "Discharge when BP 90", ok: false, harm: 30, why: "He is still bleeding internally." }
        ] },
      { type: "choose", tag: "Why?", q: "Why limit saline in bleeding?", sec: "patho",
        teach: "Large crystalloid volumes dilute clotting factors and platelets, cool the patient and raise pressure, dislodging clots — worsening bleeding (lethal triad).",
        options: [
          { t: "Saline dilutes clotting factors, cools the patient and pushes off clots", ok: true, why: "Explains blood-first resuscitation.", ref: "Chapter" },
          { t: "Saline causes infection", ok: false, why: "Dilution and hypothermia." },
          { t: "It doesn't matter", ok: false, harm: 10, why: "Over-dilution worsens bleeding." },
          { t: "Saline is expensive", ok: false, why: "It is physiology, not cost." }
        ] },
      { type: "choose", tag: "Other types", scene: "<p><b>Another crash victim</b>: neck injury, BP 80/50, pulse 52, warm dry skin, legs not moving.</p>", q: "Think?", sec: "manage",
        teach: "Neurogenic shock (cervical/high thoracic cord injury): warm, dry, slow pulse; spinal precautions, fluids, then noradrenaline; atropine for symptomatic bradycardia; always look for bleeding as well.",
        options: [
          { t: "Neurogenic shock — spinal precautions, fluids then noradrenaline, atropine for bradycardia, still look for bleeding", ok: true, why: "Warm skin with slow pulse after cord injury.", ref: "Chapter" },
          { t: "Haemorrhagic — massive transfusion only", ok: false, harm: 15, pit: "wrong-type", why: "Slow pulse and warm skin suggest neurogenic." },
          { t: "Sit him up", ok: false, harm: 20, why: "He needs spinal precautions." },
          { t: "Ignore — BP will recover", ok: false, harm: 25, why: "Neurogenic shock needs treatment." }
        ] }
    ],
    debrief: `<ul><li><b>Shock index</b> HR ÷ SBP &gt; 0.7 is abnormal.</li>
      <li><b>Hypovolaemic:</b> cold, pale, flat veins, clear lungs. Cardiogenic: raised JVP, crackles. Obstructive: raised JVP, one-sided signs.</li>
      <li><b>Bleeding:</b> TXA 1 g over 10 min + 1 g over 8 h within 3 h; group O blood; limit crystalloid; theatre.</li>
      <li><b>Neurogenic:</b> warm, slow pulse — fluids, noradrenaline, atropine; look for bleeding too.</li></ul>`
  });

  /* ===================== 3. Supracondylar fracture ===================== */
  add({
    id: "supracondylar-haa", chapter: "supracondylar-child", chapterTitle: "Supracondylar Fracture of the Humerus (Children)",
    title: "Can't make an OK sign", teaser: "A 6-year-old fell from a tree in Haa. His elbow is swollen and he can't make an 'OK' with his thumb and finger. The pulse is there — check it again, and again.", specialty: "Orthopaedics", hue: 220, level: 3, diff: 3, band: 3,
    badge: "Pulse, Nerves, Splint", diagnosis: "Gartland III supracondylar fracture with anterior interosseous nerve palsy",
    patient: "Boy, 6 years, 20 kg", setting: "District hospital, Haa",
    vitals: { HR: "112", Temp: "36.8 °C" }, start: 50, target: 49,
    objectives: [
      { t: "Neurovascular examination and grading", stages: [3] },
      { t: "Splint safely and refer for pinning", stages: [4] },
      { t: "White pulseless hand and compartment syndrome", stages: [6] }
    ],
    pitfalls: [
      { id: "tight-bandage", t: "Tight circumferential bandage or full flexion." },
      { id: "dose-error", t: "Dose errors." },
      { id: "miss-ischaemia", t: "Missing ischaemia or compartment syndrome." }
    ],
    intro: "<p>A 6-year-old (20 kg) <b>fell from a tree</b> onto his outstretched hand. His elbow is grossly swollen.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Mechanism", a: "<b>Fall on outstretched hand.</b>", k: "key", why: "Extension-type fracture.", sec: "patho" },
        { t: "Numbness, finger movement", a: "Can't pinch.", k: "key", why: "Nerve injury.", sec: "glance" },
        { t: "Pain level", a: "Severe.", k: "ok", why: "Analgesia.", sec: "drugs" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Radial pulse, perfusion", a: "<b>Radial pulse present; hand pink.</b>", k: "key", why: "Vascular status.", sec: "glance" },
        { t: "Nerves: OK sign, radial, ulnar", a: "<b>Cannot make an OK sign; radial and ulnar intact.</b>", k: "key", why: "AIN palsy.", sec: "glance" },
        { t: "Passive finger stretch", a: "Not painful.", k: "ok", why: "Compartment syndrome.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Elbow X-ray", tier: 2, tat: 30, a: "<b>Completely displaced supracondylar fracture.</b>", k: "key", why: "Gartland III.", sec: "glance" }
      ] },
      { type: "choose", tag: "Grade", q: "Completely displaced fracture, pulse present, AIN palsy.", sec: "glance",
        teach: "Gartland I undisplaced (cast 3 weeks); II angulated, posterior cortex intact (reduction ± pins); III completely displaced (urgent pinning); IV multidirectional. Check radial pulse, perfusion, AIN (OK sign), radial and ulnar nerves.",
        options: [
          { t: "Gartland III with anterior interosseous nerve palsy — urgent closed reduction and pinning", ok: true, why: "Completely displaced fracture.", ref: "Chapter" },
          { t: "Type I — cast 3 weeks", ok: false, harm: 20, why: "It's completely displaced." },
          { t: "Sprain", ok: false, harm: 25, why: "The X-ray shows a fracture." },
          { t: "Ignore the nerve finding", ok: false, harm: 15, why: "Document nerves before and after." }
        ] },
      { type: "choose", tag: "Splint", q: "Before transfer for pinning?", sec: "manage", heal: 15,
        teach: "Analgesia (paracetamol 15 mg/kg = 300 mg; morphine 0.1 mg/kg = 2 mg for severe pain), backslab in 20–30° flexion, elevate, no tight circumferential bandage; check circulation.",
        options: [
          { t: "Morphine 2 mg IV, backslab at 20–30° flexion, elevate, repeat neurovascular checks, refer for pinning", ok: true, why: "Safe splinting protects the artery.", ref: "Chapter" },
          { t: "Tight bandage in full flexion", ok: false, harm: 25, pit: "tight-bandage", why: "It compromises the circulation." },
          { t: "Morphine 20 mg", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 0.1 mg/kg is 2 mg." },
          { t: "Pull it straight and plaster at the bedside", ok: false, harm: 20, why: "Reduction needs anaesthesia and pinning." }
        ] },
      { type: "choose", tag: "Why?", q: "Why is the brachial artery at risk?", sec: "patho",
        teach: "Extension fracture: proximal fragment spike injures the brachial artery and median nerve → ischaemia, compartment syndrome → Volkmann contracture.",
        options: [
          { t: "The sharp proximal fragment spears forward into the artery and median nerve", ok: true, why: "Explains neurovascular checks.", ref: "Chapter" },
          { t: "The artery is behind the bone", ok: false, why: "It's in front, near the spike." },
          { t: "Swelling only", ok: false, why: "There is direct injury too." },
          { t: "It isn't", ok: false, harm: 10, why: "Arterial injury is a classic risk." }
        ] },
      { type: "choose", tag: "Ischaemia", scene: "<p><b>Another child</b> has a white, cold hand with no radial pulse after a supracondylar fracture.</p>", q: "Now?", sec: "manage",
        teach: "White pulseless hand: emergency reduction; vascular exploration if not restored. Watch for compartment syndrome — pain on passive finger stretch. Post-op neurovascular checks hourly for 24 h.",
        options: [
          { t: "Emergency reduction now; vascular exploration if perfusion isn't restored", ok: true, why: "Restores blood flow to the hand.", ref: "Chapter" },
          { t: "Splint and review tomorrow", ok: false, harm: 30, pit: "miss-ischaemia", why: "Limb ischaemia can't wait." },
          { t: "Elevate high and observe", ok: false, harm: 25, pit: "miss-ischaemia", why: "The fracture needs reduction now." },
          { t: "Analgesia only", ok: false, harm: 25, pit: "miss-ischaemia", why: "Risk of Volkmann contracture." }
        ] }
    ],
    debrief: `<ul><li><b>Check</b> radial pulse, perfusion, AIN (OK sign), radial and ulnar nerves — before and after.</li>
      <li><b>Gartland:</b> I cast 3 weeks; II reduction ± pins; III urgent pinning.</li>
      <li><b>Splint</b> at 20–30° flexion, elevate, no tight bandage.</li>
      <li><b>White pulseless hand</b> → emergency reduction; watch for compartment syndrome.</li></ul>`
  });

  /* ===================== 4. Neonatal tetanus ===================== */
  add({
    id: "neonatal-tetanus", chapter: "tetanus-child", chapterTitle: "Tetanus — Neonates & Children",
    title: "Stopped sucking on day eight", teaser: "A baby born at home sucked well for a week. Now he can't feed, his body stiffens and he spasms at every touch. His mother never had a tetanus vaccine.", specialty: "Neonatology", hue: 40, level: 3, diff: 3, band: 3,
    badge: "Dark, Quiet, Immunoglobulin", diagnosis: "Neonatal tetanus",
    patient: "Baby boy, day 8, 3 kg", setting: "District hospital",
    vitals: { HR: "158", RR: "48", Temp: "37.8 °C", SpO2: "94%" }, start: 40, target: 21,
    objectives: [
      { t: "Recognise neonatal tetanus", stages: [3] },
      { t: "Immunoglobulin, metronidazole, spasm control", stages: [4] },
      { t: "Nursing, notification and prevention", stages: [5, 7] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Dose errors in a 3 kg baby." },
      { id: "excise-cord", t: "Excising or debriding the umbilical stump." },
      { id: "no-notify", t: "No notification or maternal vaccination." }
    ],
    intro: "<p>A baby born <b>at home</b>, who sucked and cried normally, is brought on <b>day 8</b>: he <b>cannot suck</b>, is stiff and has spasms when touched.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Mother's Td vaccination", a: "<b>Never vaccinated.</b>", k: "key", why: "No maternal antibodies.", sec: "overview" },
        { t: "Cord care", a: "<b>Cut with a household blade; dressed with ash.</b>", k: "key", why: "Entry point.", sec: "overview" },
        { t: "Sucked normally first days?", a: "Yes.", k: "key", why: "Classic history.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Tone, spasms", a: "<b>Rigid, clenched jaw, spasms to touch and sound.</b>", k: "key", why: "Tetanus.", sec: "glance" },
        { t: "Umbilicus", a: "Dirty, moist stump.", k: "ok", why: "Omphalitis.", sec: "manage" },
        { t: "Fontanelle, consciousness", a: "Flat fontanelle; alert between spasms.", k: "ok", why: "Distinguish from meningitis.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Glucose", tier: 1, tat: 2, a: "62 mg/dL.", k: "key", why: "Hypoglycaemia risk.", sec: "manage" },
        { t: "Blood culture", tier: 2, tat: 2880, a: "Taken.", k: "ok", why: "Coexisting sepsis.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Home birth, unvaccinated mother, normal sucking then rigidity and spasms on day 8.", sec: "glance",
        teach: "Neonatal tetanus: sucked and cried normally, then 3–28 days after birth irritability, cannot suck, rigidity, spasms. Baby alert between spasms (unlike meningitis).",
        options: [
          { t: "Neonatal tetanus", ok: true, why: "Classic history and signs.", ref: "MSF; chapter" },
          { t: "Neonatal meningitis only", ok: false, harm: 15, why: "Alert between spasms, flat fontanelle." },
          { t: "Hypoglycaemic seizures", ok: false, harm: 10, why: "His glucose is normal here." },
          { t: "Colic", ok: false, harm: 25, why: "Rigidity and spasms are not colic." }
        ] },
      { type: "choose", tag: "Treat", q: "3 kg baby. Orders?", sec: "manage", heal: 15,
        teach: "TIG 500 IU IM single dose in 2 sites (every age); metronidazole 15 mg/kg (45 mg) then 7.5 mg/kg (22.5 mg) 12-hourly for 7 days; diazepam 0.1–0.3 mg/kg (0.3–0.9 mg) slow IV every 1–4 h only while breathing rate is safe; bag-mask ready.",
        options: [
          { t: "TIG 500 IU IM in two sites, metronidazole 45 mg then 22.5 mg 12-hourly, diazepam 0.3–0.9 mg slow IV as needed, bag-mask ready", ok: true, why: "Every dose checked against 3 kg.", ref: "MSF; NEML 2025" },
          { t: "Diazepam 9 mg", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 0.3 mg/kg is 0.9 mg." },
          { t: "Metronidazole 450 mg", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 15 mg/kg is 45 mg." },
          { t: "Excise the umbilical stump", ok: false, harm: 20, pit: "excise-cord", why: "Do not excise or debride the cord." }
        ] },
      { type: "choose", tag: "Nursing", q: "Ward care?", sec: "manage",
        teach: "Dark quiet room; blindfold; minimal gentle handling after sedation; suction; NG expressed breast milk every 3 h (hypoglycaemia risk); turn every 3–4 h; count diazepam infusion in fluids.",
        options: [
          { t: "Dark quiet room, blindfold, gentle handling after sedation, NG expressed breast milk every 3 hours, suction ready", ok: true, why: "Reduces spasms and keeps him fed.", ref: "MSF; chapter" },
          { t: "Bright ward for close observation", ok: false, harm: 15, why: "Light and noise trigger spasms." },
          { t: "Bottle-feed by mouth", ok: false, harm: 20, why: "He can't suck — aspiration risk." },
          { t: "Frequent examinations", ok: false, harm: 15, why: "Handling triggers spasms." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does tetanus cause spasms?", sec: "patho",
        teach: "Tetanospasmin blocks inhibitory neurotransmitter release in the spinal cord → unopposed muscle contraction and spasms triggered by stimuli.",
        options: [
          { t: "The toxin blocks inhibitory nerve signals, so muscles contract unopposed", ok: true, why: "This explains the spasm triggers.", ref: "Chapter" },
          { t: "Brain infection", ok: false, why: "Toxin acts on inhibitory neurons." },
          { t: "Low calcium", ok: false, why: "Low calcium is not it; it is the toxin." },
          { t: "Muscle infection", ok: false, why: "The disease is toxin-mediated." }
        ] },
      { type: "choose", tag: "Prevent", q: "Before discharge?", sec: "manage",
        teach: "Every case is a public-health event: notify; check mother's Td and village birth practices; vaccinate the child after recovery (disease gives no immunity); start mother's Td course.",
        options: [
          { t: "Notify, vaccinate the baby after recovery, start the mother's Td course, review village birth practices", ok: true, why: "Tetanus gives no immunity; prevent the next case.", ref: "Bhutan EPI manual" },
          { t: "No vaccine — he's now immune", ok: false, harm: 20, pit: "no-notify", why: "Disease doesn't give immunity." },
          { t: "No notification needed", ok: false, harm: 20, pit: "no-notify", why: "Bhutan maintains elimination — notify." },
          { t: "Vaccinate only the baby", ok: false, harm: 10, pit: "no-notify", why: "The mother needs a Td course too." }
        ] }
    ],
    debrief: `<ul><li><b>Neonatal tetanus:</b> normal sucking then, day 3–28, can't suck, rigidity, spasms; unvaccinated mother.</li>
      <li><b>TIG 500 IU IM</b> (2 sites); metronidazole 15 then 7.5 mg/kg 12-hourly; diazepam 0.1–0.3 mg/kg.</li>
      <li><b>Dark quiet room,</b> NG breast milk every 3 h, suction; don't excise the cord.</li>
      <li><b>Notify;</b> vaccinate baby after recovery and start the mother's Td.</li></ul>`
  });

  /* ===================== 5. Preterm RDS ===================== */
  add({
    id: "rds-karma-31wk", chapter: "rds-child", chapterTitle: "Respiratory Distress in the Newborn",
    title: "Grunting at one hour", teaser: "Karma was born at 31 weeks before his mother could get steroids. At one hour he's grunting and pulling in his chest, SpO₂ 86%. Bubble CPAP is your best tool.", specialty: "Neonatology", hue: 185, level: 3, diff: 3, band: 3,
    badge: "Bubble CPAP Six", diagnosis: "Respiratory distress syndrome (surfactant deficiency)",
    patient: "Baby boy, 1 hour, 31 weeks, 1.4 kg", setting: "District hospital SNCU",
    vitals: { RR: "74", SpO2: "86% (air)", HR: "162", Temp: "36.2 °C" }, start: 40, target: 20,
    objectives: [
      { t: "Recognise RDS", stages: [3] },
      { t: "CPAP, oxygen targets, antibiotics by weight", stages: [4] },
      { t: "Know CPAP failure and surfactant", stages: [6] }
    ],
    pitfalls: [
      { id: "high-o2", t: "Running 100% oxygen to a preterm baby." },
      { id: "dose-error", t: "Dose errors." },
      { id: "bag-freeflow", t: "Free-flow oxygen through a self-inflating bag." }
    ],
    intro: "<p>Karma, born at <b>31 weeks</b> (1.4 kg) to a mother who arrived <b>too late for steroids</b>, is grunting with marked subcostal indrawing at 1 hour.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Antenatal steroids", a: "<b>None.</b>", k: "key", why: "RDS risk.", sec: "overview" },
        { t: "Membrane rupture, maternal fever", a: "Ruptured 6 hours; no fever.", k: "key", why: "Infection risk.", sec: "manage" },
        { t: "Mode of birth", a: "Vaginal.", k: "ok", why: "TTN vs RDS.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Breathing", a: "<b>RR 74, grunting, flaring, subcostal indrawing.</b>", k: "key", why: "Respiratory distress.", sec: "glance" },
        { t: "Temperature", a: "36.2 °C.", k: "key", why: "Warmth.", sec: "manage" },
        { t: "Air entry", a: "Equal.", k: "ok", why: "Pneumothorax.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "SpO₂", tier: 1, tat: 1, a: "<b>86% in air.</b>", k: "key", why: "Oxygen need.", sec: "glance" },
        { t: "Glucose", tier: 1, tat: 2, a: "52 mg/dL.", k: "ok", why: "Treat under 45.", sec: "manage" },
        { t: "Blood culture", tier: 2, tat: 2880, a: "Taken.", k: "ok", why: "Before antibiotics.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "31 weeks, no steroids, grunting from birth.", sec: "glance",
        teach: "RDS: preterm (especially < 32 weeks), no antenatal steroids, male; distress from birth, worse over 24–48 h, improves after 48–72 h. TTN: term/late preterm, elective caesarean, little oxygen need.",
        options: [
          { t: "Respiratory distress syndrome (surfactant deficiency)", ok: true, why: "Preterm, no steroids, distress from birth.", ref: "Chapter" },
          { t: "Transient tachypnoea", ok: false, why: "TTN is term/late preterm after caesarean." },
          { t: "Normal for preterm", ok: false, harm: 25, why: "Grunting and SpO₂ 86% need treatment." },
          { t: "Asthma", ok: false, harm: 15, why: "Asthma is not a newborn diagnosis." }
        ] },
      { type: "choose", tag: "Support", q: "1.4 kg. Orders?", sec: "manage", heal: 15,
        teach: "Warmth 36.5–37.5 °C; bubble CPAP 6 cmH₂O (WHO strong for preterm RDS); titrate oxygen to SpO₂ 90–94%; ampicillin 50 mg/kg (70 mg) + gentamicin 4 mg/kg (5.6 mg) if any infection risk, stop at 36–48 h if well and cultures negative; glucose; IV fluids if RR 70+.",
        options: [
          { t: "Warmer, bubble CPAP 6 cmH₂O, oxygen to SpO₂ 90–94%, ampicillin 70 mg + gentamicin 5.6 mg, IV fluids", ok: true, why: "Every dose checked against 1.4 kg.", ref: "WHO; Bhutan IMNCI; European 2022" },
          { t: "100% oxygen by head box to SpO₂ 100%", ok: false, harm: 25, pit: "high-o2", why: "Causes retinopathy — target 90–94%." },
          { t: "Gentamicin 56 mg", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 4 mg/kg is 5.6 mg." },
          { t: "Free-flow oxygen through the self-inflating bag", ok: false, harm: 20, pit: "bag-freeflow", why: "It doesn't flow unless squeezed." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do preterm lungs collapse?", sec: "patho",
        teach: "Surfactant lowers alveolar surface tension; preterm babies lack it, so alveoli collapse at end-expiration. CPAP keeps them open; steroids speed surfactant production.",
        options: [
          { t: "Without surfactant, alveoli collapse at the end of each breath — CPAP holds them open", ok: true, why: "Explains CPAP and steroids.", ref: "Chapter" },
          { t: "Infection only", ok: false, why: "The cause is surfactant deficiency." },
          { t: "Weak muscles", ok: false, why: "Surface tension is the problem." },
          { t: "Fluid in lungs", ok: false, why: "Lung fluid describes TTN, not RDS." }
        ] },
      { type: "choose", tag: "Escalate", scene: "<p><b>At 6 hours</b> on CPAP 6 cmH₂O, he needs FiO₂ 0.45 to keep SpO₂ 90%.</p>", q: "Now?", sec: "manage",
        teach: "Surfactant if FiO₂ > 0.30 on CPAP ≥ 6 cmH₂O (European 2022) at a unit that can give it (poractant 200 mg/kg; LISA preferred). CPAP failure: FiO₂ > 0.40–0.60, apnoea, pH < 7.20–7.25 with rising CO₂, exhaustion → NICU.",
        options: [
          { t: "Needs surfactant — arrange urgent NICU transfer on CPAP", ok: true, why: "FiO₂ above 0.30 on CPAP 6.", ref: "European 2022" },
          { t: "Increase FiO₂ to 1.0 and keep him here", ok: false, harm: 20, pit: "high-o2", why: "Needs surfactant, not just oxygen." },
          { t: "Stop CPAP", ok: false, harm: 25, why: "The alveoli will collapse again." },
          { t: "Wait 48 hours", ok: false, harm: 20, why: "CPAP failure needs escalation." }
        ] }
    ],
    debrief: `<ul><li><b>RDS:</b> preterm, no steroids; distress from birth.</li>
      <li><b>Bubble CPAP 6 cmH₂O;</b> SpO₂ 90–94% in preterm; never 100% oxygen.</li>
      <li><b>Ampicillin 50 + gentamicin 4 mg/kg</b> if risk; stop at 36–48 h if well.</li>
      <li><b>Surfactant</b> if FiO₂ &gt; 0.30 on CPAP ≥ 6 — NICU.</li></ul>`
  });
})();
