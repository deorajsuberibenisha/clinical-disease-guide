/* Clinical Quest cases, set 62 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   rash approach, Bell's palsy, Fournier gangrene, acute paronychia, acute bacterial sinusitis.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Rash approach ===================== */
  add({
    id: "rash-glass-test-child", chapter: "rash-approach", chapterTitle: "Approach to rash — all ages",
    title: "Spots that don't fade", teaser: "A feverish 4-year-old has a few dark red spots on her legs. Her mother thinks it's an insect bite rash. Press a glass on them before you agree.", specialty: "Paediatrics", hue: 340, level: 3, diff: 3, band: 3,
    badge: "Press the Glass", diagnosis: "Fever with non-blanching rash — suspected meningococcal disease",
    patient: "Girl, 4 years, 16 kg", setting: "District hospital emergency, Trongsa",
    vitals: { Temp: "39.4 °C", HR: "158", CRT: "4 s", BP: "86/50" }, start: 35, target: 145,
    objectives: [
      { t: "Ask 'is the patient ill?' and test blanching", stages: [3] },
      { t: "Treat suspected meningococcal disease at once", stages: [4] },
      { t: "Manage a benign itchy rash correctly", stages: [6] }
    ],
    pitfalls: [
      { id: "reassure", t: "Calling purpura a bite rash." },
      { id: "delay-abx", t: "Delaying antibiotics for tests." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 4-year-old has <b>fever since morning</b>, is drowsy, and has a <b>few dark red spots on her legs</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Onset", a: "<b>Fever this morning; spots appeared in the last 2 hours and are increasing.</b>", k: "key", why: "Rapidly spreading rash with fever.", sec: "glance" },
        { t: "New drugs", a: "None.", k: "ok", why: "Drug rashes.", sec: "presentation" },
        { t: "Vaccines", a: "Up to date.", k: "ok", why: "Measles risk.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Glass test", a: "<b>Spots do not fade under the glass.</b>", k: "key", why: "Non-blanching = petechiae/purpura.", sec: "glance" },
        { t: "Perfusion", a: "<b>CRT 4 s, cold hands, HR 158.</b>", k: "key", why: "Shock.", sec: "glance" },
        { t: "Neck", a: "Mildly stiff.", k: "ok", why: "Meningitis.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests (don't delay treatment).", items: [
        { t: "Blood culture, FBC, glucose", tier: 2, tat: 60, a: "<b>Taken while starting treatment.</b>", k: "key", why: "Never delay antibiotics for tests.", sec: "manage" }
      ] },
      { type: "choose", tag: "Recognise", q: "Fever, drowsy, non-blanching spots, CRT 4 s.", sec: "glance",
        teach: "First: is the patient ill? (fever, shock, altered consciousness, mucosal involvement, rapidly spreading rash). Non-blanching petechiae or purpura with fever = meningococcal disease until proven otherwise.",
        options: [
          { t: "Meningococcal disease until proven otherwise", ok: true, why: "Fever plus non-blanching spots and shock.", ref: "NICE NG240" },
          { t: "Insect bites — reassure", ok: false, harm: 35, pit: "reassure", why: "Non-blanching spots with fever are an emergency." },
          { t: "Viral rash", ok: false, harm: 30, pit: "reassure", why: "Shock and purpura are not viral rash." },
          { t: "Allergic urticaria", ok: false, harm: 25, why: "Urticaria blanches; this doesn't." }
        ] },
      { type: "choose", tag: "Act", q: "Now?", sec: "manage", heal: 20,
        teach: "Ceftriaxone or benzylpenicillin for suspected meningococcal disease, immediately; oxygen; fluid bolus 10 mL/kg for shock (16 kg → 160 mL), reassess; notify.",
        options: [
          { t: "IV/IO ceftriaxone now, oxygen, 0.9% saline 160 mL (10 mL/kg) and reassess, notify, refer", ok: true, why: "Antibiotics within minutes save lives.", ref: "NICE NG240" },
          { t: "Wait for the blood count first", ok: false, harm: 35, pit: "delay-abx", why: "Treat before any results come back." },
          { t: "Saline 1,600 mL bolus", ok: false, harm: 35, pit: "dose-error", why: "Tenfold — 10 mL/kg is 160 mL." },
          { t: "Antihistamine and observe", ok: false, harm: 35, pit: "reassure", why: "This is sepsis, not allergy." }
        ] },
      { type: "choose", tag: "Why?", q: "Why don't the spots blanch?", sec: "patho",
        teach: "Blanching erythema is dilated vessels; pressing empties them. Petechiae and purpura are blood outside the vessels — pressure can't push it away.",
        options: [
          { t: "Blood has leaked out of the vessels into the skin", ok: true, why: "Explains why glass pressure doesn't clear it.", ref: "Chapter" },
          { t: "The vessels are dilated", ok: false, why: "Dilated vessels blanch under pressure." },
          { t: "Pigment change", ok: false, why: "It is blood outside vessels." },
          { t: "Fungal infection", ok: false, why: "Leaked blood, not fungus." }
        ] },
      { type: "choose", tag: "Another patient", scene: "<p><b>A well 25-year-old</b> has itchy raised wheals that come and go over 2 days; no fever, no lip swelling.</p>", q: "Treatment?", sec: "manage",
        teach: "Itch: emollients; non-sedating antihistamine such as cetirizine 10 mg (NEML) for urticaria. Refer for diagnostic uncertainty, blistering, severe disease.",
        options: [
          { t: "Cetirizine 10 mg daily and emollients; return if lip swelling or breathing trouble", ok: true, why: "First-line for simple urticaria.", ref: "Bhutan STG" },
          { t: "Cetirizine 100 mg daily", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — the dose is 10 mg." },
          { t: "IM adrenaline", ok: false, harm: 15, why: "IM adrenaline is only for anaphylaxis." },
          { t: "IV ceftriaxone", ok: false, harm: 15, why: "There are no signs of infection." }
        ] }
    ],
    debrief: `<ul><li><b>Is the patient ill?</b> Fever, shock, confusion, mucosa, skin pain, rapid spread.</li>
      <li><b>Glass test:</b> non-blanching + fever = meningococcal until proven otherwise.</li>
      <li><b>Ceftriaxone or benzylpenicillin immediately;</b> 10 mL/kg bolus for shock.</li>
      <li><b>Urticaria:</b> cetirizine 10 mg, emollients.</li></ul>`
  });

  /* ===================== 2. Bell's palsy ===================== */
  add({
    id: "bells-farmer-haa", chapter: "bells-palsy-adult", chapterTitle: "Bell's palsy",
    title: "Water spilling from his mouth", teaser: "A farmer woke with water spilling from one side of his mouth and can't close that eye. He's sure it's a stroke. One test — his forehead — tells you otherwise, and the clock for steroids is already running.", specialty: "Neurology", hue: 260, level: 3, diff: 2, band: 3,
    badge: "Check the Forehead", diagnosis: "Bell's palsy (right)",
    patient: "Man, 34, farmer", setting: "District hospital OPD, Haa",
    vitals: { BP: "126/80", HR: "76", Glucose: "5.8 mmol/L", Temp: "36.8 °C" }, start: 55, target: 145,
    objectives: [
      { t: "Tell Bell's palsy from stroke", stages: [3] },
      { t: "Steroid within 72 hours and eye care", stages: [4] },
      { t: "Avoid antiviral alone; know red flags", stages: [6] }
    ],
    pitfalls: [
      { id: "stroke-miss", t: "Missing a stroke." },
      { id: "no-eye", t: "No eye protection." },
      { id: "antiviral-alone", t: "Antiviral alone." }
    ],
    intro: "<p>A 34-year-old woke with his <b>right eye watering</b> and <b>water spilling from the right side of his mouth</b>. Next day he cannot raise his right eyebrow or close the right eye.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Onset", a: "<b>Overnight; worse by day 2.</b>", k: "key", why: "Worst within 72 hours.", sec: "glance" },
        { t: "Limb weakness, speech", a: "None.", k: "key", why: "Other neurological signs point elsewhere.", sec: "glance" },
        { t: "Ear pain or rash", a: "Mild ache behind the ear; no rash.", k: "ok", why: "Rash = Ramsay Hunt.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Forehead", a: "<b>Cannot wrinkle the right forehead.</b>", k: "key", why: "Forehead involved = lower motor neurone.", sec: "presentation" },
        { t: "Eye closure", a: "<b>Incomplete; eyeball rolls up (Bell's phenomenon).</b>", k: "key", why: "Eye at risk.", sec: "presentation" },
        { t: "Ear canal", a: "No vesicles.", k: "ok", why: "Excludes Ramsay Hunt.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Glucose", tier: 1, tat: 2, a: "5.8 mmol/L.", k: "ok", why: "Diabetes affects steroid use.", sec: "manage" },
        { t: "CT head", tier: 3, tat: 240, a: "Not needed.", k: "low", why: "Isolated LMN palsy with forehead involved.", sec: "glance" },
        { t: "Neuro exam of limbs", tier: 1, tat: 5, a: "<b>Normal.</b>", k: "key", why: "No other signs.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Whole right face weak including forehead, no other signs.", sec: "glance",
        teach: "Bell's palsy: the whole half of the face weak, forehead included, worst within 72 hours, no other neurological signs. A stroke spares the forehead.",
        options: [
          { t: "Bell's palsy", ok: true, why: "Forehead involved, isolated, acute.", ref: "AAO-HNSF 2013" },
          { t: "Stroke — forehead weak too", ok: false, harm: 15, pit: "stroke-miss", why: "Stroke spares the forehead." },
          { t: "Ramsay Hunt syndrome", ok: false, harm: 10, why: "There are no vesicles in the ear." },
          { t: "Functional weakness", ok: false, harm: 15, why: "There are clear lower motor neurone signs." }
        ] },
      { type: "choose", tag: "Treat", q: "Day 2 (within 72 h). Plan?", sec: "manage", heal: 15,
        teach: "Prednisolone 50 mg daily for 10 days, or 60 mg daily for 5 days then reduce by 10 mg a day — within 72 hours, age 16+. In Sullivan's trial 83% recovered by 3 months with prednisolone vs 64% without. Eye: lubricant drops by day, ointment and taping the lid at night.",
        options: [
          { t: "Prednisolone 50 mg daily for 10 days; lubricant drops by day, ointment and taping at night; sunglasses", ok: true, why: "Steroid and eye care change the outcome.", ref: "AAO-HNSF; Sullivan 2007" },
          { t: "Prednisolone 500 mg daily", ok: false, harm: 35, why: "A tenfold error — 50 mg daily." },
          { t: "Steroid but no eye care", ok: false, harm: 20, pit: "no-eye", why: "The open eye can ulcerate." },
          { t: "Wait to see if it improves", ok: false, harm: 20, why: "Steroid benefit is within 72 hours." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does a virus paralyse the face?", sec: "patho",
        teach: "Viral inflammation swells the facial nerve inside its narrow bony canal → compression and ischaemia. The nerve also carries taste, tears and the stapedius — so altered taste and loud sounds.",
        options: [
          { t: "The swollen nerve is squeezed inside its narrow bony canal", ok: true, why: "Explains why steroids help.", ref: "Chapter" },
          { t: "A small brain bleed", ok: false, why: "The nerve, not the brain." },
          { t: "Muscle infection", ok: false, why: "It is nerve compression, not muscle." },
          { t: "Cold wind on the face", ok: false, why: "Viral nerve inflammation." }
        ] },
      { type: "choose", tag: "Extras", q: "He asks for an antiviral. Which is right?", sec: "manage",
        teach: "Never give an antiviral alone. Adding one is an option (trials showed no added benefit). Review: new or worsening neurological signs, eye symptoms, or incomplete recovery at 3 months.",
        options: [
          { t: "No antiviral alone; optional add-on only with the steroid; return for eye pain or new signs; review at 3 months", ok: true, why: "Matches trial evidence and safety netting.", ref: "AAO-HNSF" },
          { t: "Aciclovir alone, no steroid", ok: false, harm: 25, pit: "antiviral-alone", why: "Never an antiviral alone." },
          { t: "No follow-up needed", ok: false, harm: 15, why: "Review incomplete recovery at 3 months." },
          { t: "Ignore eye redness", ok: false, harm: 20, pit: "no-eye", why: "Eye redness needs same-day eye review." }
        ] }
    ],
    debrief: `<ul><li><b>Forehead involved</b> = Bell's palsy (LMN); stroke spares it.</li>
      <li><b>Prednisolone 50 mg × 10 days</b> within 72 h (age 16+).</li>
      <li><b>Eye care:</b> drops by day, ointment and tape at night.</li>
      <li><b>Never antiviral alone;</b> review at 3 months.</li></ul>`
  });

  /* ===================== 3. Fournier gangrene ===================== */
  add({
    id: "fournier-diabetic-scrotum", chapter: "necfasc-fournier", chapterTitle: "Necrotising Fasciitis and Fournier Gangrene",
    title: "Crackling under the skin", teaser: "Three days after a perianal abscess was drained, a diabetic man has a swollen, dusky scrotum that crackles when you press it. He's hypotensive. The scan can wait; the surgeon can't.", specialty: "Surgery", hue: 0, level: 3, diff: 4, band: 3,
    badge: "Exploration Is the Test", diagnosis: "Fournier gangrene with septic shock",
    patient: "Man, 58, poorly controlled diabetes", setting: "District hospital, Mongar",
    vitals: { Temp: "39.0 °C", HR: "120", BP: "90/60", Glucose: "21 mmol/L" }, start: 30, target: 145,
    objectives: [
      { t: "Recognise necrotising infection", stages: [3] },
      { t: "Resuscitate, broad antibiotics, surgeon today", stages: [4] },
      { t: "Plan repeated debridement", stages: [6] }
    ],
    pitfalls: [
      { id: "wait-ct", t: "Waiting for CT." },
      { id: "single-abx", t: "Single narrow antibiotic." },
      { id: "too-little", t: "Too little surgery." }
    ],
    intro: "<p>A 58-year-old with <b>poorly controlled diabetes</b> had a <b>perianal abscess drained 3 days ago</b>. Now: severe scrotal pain, swollen dusky scrotum.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pain", a: "<b>Severe — far worse than it looks.</b>", k: "key", why: "Pain out of proportion.", sec: "glance" },
        { t: "Recent procedure", a: "<b>Perianal abscess drained 3 days ago.</b>", k: "key", why: "Typical source.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Scrotum and perineum", a: "<b>Dusky, swollen, crepitus, foul smell.</b>", k: "key", why: "Crepitus = gas in tissue.", sec: "glance" },
        { t: "Perfusion", a: "<b>BP 90/60, HR 120, confused.</b>", k: "key", why: "Septic shock.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Lactate, cultures, glucose", tier: 2, tat: 30, a: "<b>Lactate 4.6; glucose 21.</b>", k: "key", why: "Shock severity.", sec: "manage" },
        { t: "CT pelvis", tier: 3, tat: 240, a: "Don't wait.", k: "low", why: "Exploration is the test.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Dusky crepitant scrotum, pain out of proportion, shock.", sec: "glance",
        teach: "NSTI: severe pain out of proportion, rapid spread, dusky skin, bullae, crepitus, fever, confusion, low BP. Fournier = NSTI of the perineum and genitals. About 1 in 4 die even with treatment.",
        options: [
          { t: "Fournier gangrene with septic shock", ok: true, why: "Crepitus, dusky skin and shock after a perianal source.", ref: "Merck" },
          { t: "Cellulitis — oral antibiotics", ok: false, harm: 35, why: "Crepitus and shock = NSTI." },
          { t: "Epididymo-orchitis", ok: false, harm: 25, why: "Crepitus and dusky skin = necrotising infection." },
          { t: "Scrotal oedema from diabetes", ok: false, harm: 30, why: "This is a surgical emergency." }
        ] },
      { type: "choose", tag: "Act", q: "Now?", sec: "manage", heal: 20,
        teach: "Resuscitate: ABC, oxygen, two large IV lines, crystalloid boluses, lactate, urine output. Antibiotics at once, two or more drugs: e.g. vancomycin + ceftriaxone + metronidazole (NEML), add clindamycin if available for toxin (not on NEML). Surgeon today — don't wait for CT or scores.",
        options: [
          { t: "Fluids, oxygen, catheter; IV vancomycin + ceftriaxone + metronidazole; call the surgeon for theatre today", ok: true, why: "Resuscitate, cover broadly, debride now.", ref: "Merck; IDSA" },
          { t: "CT first, then decide", ok: false, harm: 30, pit: "wait-ct", why: "Delay is the main cause of death." },
          { t: "Oral cloxacillin alone", ok: false, harm: 30, pit: "single-abx", why: "Needs broad multi-drug IV cover." },
          { t: "Incise and drain a small area and observe", ok: false, harm: 30, pit: "too-little", why: "Too little surgery is the commonest error." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does the skin underplay the disease?", sec: "patho",
        teach: "Bacteria spread along the fascia; toxins block neutrophils and trigger microthrombi; small vessels occlude → fat, fascia and skin infarct; dead tissue feeds anaerobes → gas.",
        options: [
          { t: "Infection races along the fascia and clots small vessels before the skin changes", ok: true, why: "Explains pain beyond the redness.", ref: "Merck" },
          { t: "It is only skin deep", ok: false, why: "It spreads along the fascia, deep." },
          { t: "Allergy", ok: false, why: "It is toxin-driven necrosis." },
          { t: "Diabetes alone", ok: false, why: "Diabetes is a risk, not the cause." }
        ] },
      { type: "choose", tag: "Theatre", q: "After first debridement?", sec: "manage",
        teach: "Extend until fascia no longer separates from skin by finger; remove all dead tissue. Planned return to theatre every 1–2 days until no necrosis; NPWT between; ICU, glucose control, nutrition, tetanus prophylaxis.",
        options: [
          { t: "Planned return every 1–2 days until no dead tissue; ICU, glucose control, nutrition", ok: true, why: "Repeat debridement until clean.", ref: "Merck" },
          { t: "One operation is enough", ok: false, harm: 25, pit: "too-little", why: "Return to theatre every 1–2 days." },
          { t: "Stop antibiotics after theatre", ok: false, harm: 20, why: "Continue, narrowed by cultures." },
          { t: "Ignore glucose", ok: false, harm: 15, why: "Glucose control aids recovery." }
        ] }
    ],
    debrief: `<ul><li><b>Pain out of proportion,</b> dusky skin, crepitus, shock = NSTI.</li>
      <li><b>Surgeon today</b> — exploration is the test; don't wait for CT.</li>
      <li><b>Broad IV cover</b> (e.g. vancomycin + ceftriaxone + metronidazole) + toxin blocker.</li>
      <li><b>Return to theatre</b> every 1–2 days; too little surgery kills.</li></ul>`
  });

  /* ===================== 4. Acute paronychia ===================== */
  add({
    id: "paronychia-hostel-cook", chapter: "paronychia", chapterTitle: "Paronychia and Ingrown Toenail",
    title: "Throbbing finger after a hangnail", teaser: "A hostel cook pulled a hangnail three days ago; now the nail fold is red, tense and there's a yellow line of pus. No scalpel cut is needed — just the right angle.", specialty: "Surgery", hue: 45, level: 3, diff: 2, band: 3,
    badge: "Lift the Fold", diagnosis: "Acute paronychia with pus",
    patient: "Sonam, 24, hostel cook", setting: "District hospital OPD, Lobesa",
    vitals: { Temp: "37.2 °C", HR: "80", BP: "118/76", Pain: "6/10" }, start: 60, target: 145,
    objectives: [
      { t: "Recognise acute paronychia and its mimics", stages: [3] },
      { t: "Drain by lifting the fold", stages: [4] },
      { t: "Manage chronic paronychia", stages: [6] }
    ],
    pitfalls: [
      { id: "incise-herpes", t: "Incising herpetic whitlow." },
      { id: "abx-only", t: "Antibiotics without drainage." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>Sonam, 24, a hostel cook, has a <b>throbbing right middle finger for 3 days</b> after pulling a hangnail.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Cause", a: "<b>Pulled a hangnail.</b>", k: "key", why: "Breaks the cuticle seal.", sec: "patho" },
        { t: "Diabetes", a: "No.", k: "ok", why: "Changes antibiotic need.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Nail fold", a: "<b>Red, tense, yellow pus line along the nail.</b>", k: "key", why: "Pus to drain.", sec: "presentation" },
        { t: "Pulp and finger movement", a: "<b>Pulp soft; moves freely.</b>", k: "key", why: "Excludes felon and flexor tenosynovitis.", sec: "glance" },
        { t: "Vesicles", a: "None.", k: "key", why: "Vesicles = herpetic whitlow — never incise.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Pus culture (at drainage)", tier: 2, tat: 2880, a: "<b>Sent at drainage.</b>", k: "key", why: "Guides treatment if it fails.", sec: "manage" },
        { t: "X-ray finger", tier: 2, tat: 30, a: "Not needed.", k: "low", why: "No bone signs.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Red tense fold with pus, soft pulp, no vesicles.", sec: "glance",
        teach: "Acute paronychia: hours to days; red, hot, throbbing fold, pus (S. aureus, strep). Mimics: felon (pulp swelling), flexor tenosynovitis (bent finger painful to stretch), herpetic whitlow (vesicles — never incise).",
        options: [
          { t: "Acute paronychia with pus", ok: true, why: "Typical fold infection with pus.", ref: "Merck" },
          { t: "Herpetic whitlow — incise", ok: false, harm: 20, pit: "incise-herpes", why: "No vesicles; and never incise herpes." },
          { t: "Felon", ok: false, harm: 10, why: "The pulp is soft, so not a felon." },
          { t: "Flexor tenosynovitis", ok: false, harm: 10, why: "The finger moves freely and painlessly." }
        ] },
      { type: "choose", tag: "Drain", q: "How?", sec: "manage", heal: 15,
        teach: "Ring block with plain lidocaine; slide a No. 11 blade, elevator or forceps flat along the nail under the fold to lift it — no skin incision; culture; gauze wick 24–48 h; then soaks. Antibiotic (cloxacillin 500 mg 6-hourly or cefalexin 500 mg 6-hourly, 5–7 days) if cellulitis beyond the fold or diabetes.",
        options: [
          { t: "Ring block; lift the fold with a blade flat along the nail; wick 24–48 h; soaks; antibiotics only if cellulitis spreads", ok: true, why: "Drainage cures it without an incision.", ref: "Merck" },
          { t: "Oral antibiotics only", ok: false, harm: 15, pit: "abx-only", why: "Pus needs drainage, not just antibiotics." },
          { t: "Deep incision through the pulp", ok: false, harm: 20, why: "No skin incision is needed." },
          { t: "Cloxacillin 5 g 6-hourly", ok: false, harm: 30, pit: "dose-error", why: "Tenfold — 500 mg 6-hourly." }
        ] },
      { type: "choose", tag: "Why?", q: "Why did a hangnail cause this?", sec: "patho",
        teach: "The cuticle seals the gap between fold and nail; a hangnail, biting or trauma breaks the seal; bacteria enter → pus within days. Chronic: water and irritants.",
        options: [
          { t: "Breaking the cuticle seal lets bacteria under the fold", ok: true, why: "Explains prevention advice.", ref: "Chapter" },
          { t: "Fungal infection always", ok: false, why: "Acute paronychia is bacterial." },
          { t: "Poor circulation", ok: false, why: "A broken seal lets bacteria in." },
          { t: "Vitamin deficiency", ok: false, why: "It is a broken cuticle seal." }
        ] },
      { type: "choose", tag: "Chronic", scene: "<p><b>Another cook</b>: several swollen fingertip folds for 2 months, cuticles gone, no pus, ridged nails; hands in water all day.</p>", q: "Plan?", sec: "manage",
        teach: "Chronic paronychia: avoid water and irritants (rubber over cotton gloves), dry hands, emollient; don't cut cuticles; topical steroid (betamethasone 0.05% twice daily 2–4 weeks) or tacrolimus; miconazole 2% if Candida likely (STG). Takes weeks to months.",
        options: [
          { t: "Gloves for wet work, dry hands, topical steroid ± miconazole; expect weeks to months", ok: true, why: "Treats the irritant dermatitis.", ref: "Merck; Bhutan STG" },
          { t: "Drain all fingers", ok: false, harm: 15, why: "No pus — chronic is irritant." },
          { t: "Oral cloxacillin for 2 weeks", ok: false, harm: 10, why: "Chronic paronychia is not bacterial." },
          { t: "Cut back the cuticles", ok: false, harm: 10, why: "Don't cut or push back cuticles." }
        ] }
    ],
    debrief: `<ul><li><b>Acute:</b> red throbbing fold with pus; check pulp, movement, vesicles.</li>
      <li><b>Drain by lifting the fold</b> — no skin incision; wick 24–48 h.</li>
      <li><b>Antibiotics</b> only if spreading or diabetes (cloxacillin 500 mg 6-hourly).</li>
      <li><b>Chronic:</b> keep dry, gloves, topical steroid ± miconazole.</li></ul>`
  });

  /* ===================== 5. Acute bacterial sinusitis ===================== */
  add({
    id: "sinusitis-double-sickening", chapter: "rhinosinusitis-adult", chapterTitle: "Sinusitis (Rhinosinusitis) — Acute and Chronic",
    title: "Better, then worse", teaser: "A teacher had a cold 12 days ago, felt better on day 5, but now has fever, cheek pain and green discharge. Most sinusitis needs no antibiotic — this pattern is the exception.", specialty: "ENT", hue: 170, level: 3, diff: 2, band: 3,
    badge: "Double Sickening", diagnosis: "Acute bacterial rhinosinusitis",
    patient: "Woman, 34, teacher", setting: "District hospital OPD, Paro",
    vitals: { Temp: "38.6 °C", HR: "92", BP: "118/74", SpO2: "99%" }, start: 60, target: 145,
    objectives: [
      { t: "Recognise when sinusitis is bacterial", stages: [3] },
      { t: "Choose the antibiotic and self-care", stages: [4] },
      { t: "Spot orbital red flags", stages: [6] }
    ],
    pitfalls: [
      { id: "abx-all", t: "Antibiotics for every cold." },
      { id: "decongest-long", t: "Long decongestant use." },
      { id: "orbital-miss", t: "Missing orbital spread." }
    ],
    intro: "<p>A 34-year-old had a <b>cold 12 days ago</b>, felt <b>better on day 5</b>, but now has <b>fever 38.6 °C, left cheek pain and thick green discharge</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Course", a: "<b>Improved, then worsened.</b>", k: "key", why: "Double sickening.", sec: "glance" },
        { t: "Eye swelling, double vision", a: "None.", k: "key", why: "Orbital red flags.", sec: "glance" },
        { t: "Penicillin allergy", a: "None.", k: "ok", why: "Antibiotic choice.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Face", a: "<b>Left maxillary tenderness.</b>", k: "key", why: "Maxillary sinusitis.", sec: "presentation" },
        { t: "Eyes", a: "Normal movements and vision.", k: "ok", why: "No orbital spread.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Sinus X-ray", tier: 2, tat: 30, a: "Not needed.", k: "low", why: "Clinical diagnosis.", sec: "invest" },
        { t: "Temperature trend", tier: 1, tat: 1, a: "<b>38.6 °C.</b>", k: "key", why: "Fever with worsening.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Better by day 5, now worse with fever and cheek pain on day 12.", sec: "glance",
        teach: "Antibiotic when: ≥ 10 days without improvement, severe (fever ≥ 39 °C, severe pain) for 3–4 days, or worsening after initial improvement (double sickening). Most are viral.",
        options: [
          { t: "Acute bacterial sinusitis (double sickening)", ok: true, why: "Worsening after improvement.", ref: "Merck; IDSA" },
          { t: "Viral cold — no treatment", ok: false, harm: 15, why: "Double sickening suggests bacterial." },
          { t: "Dental abscess only", ok: false, harm: 10, why: "Follows a cold with discharge." },
          { t: "Migraine", ok: false, harm: 15, why: "Fever and purulent discharge." }
        ] },
      { type: "choose", tag: "Treat", q: "Plan?", sec: "manage", heal: 15,
        teach: "Co-amoxiclav 875/125 mg twice daily (Merck) or 500/125 mg three times daily (NICE) for 5 days; paracetamol or ibuprofen; saline irrigation, steam; oxymetazoline at most 3–5 days. Penicillin allergy: doxycycline 200 mg day 1 then 100 mg daily.",
        options: [
          { t: "Co-amoxiclav 500/125 mg three times daily for 5 days; analgesia; saline; decongestant ≤ 3–5 days", ok: true, why: "Covers likely bacteria; avoids rebound.", ref: "NICE NG79; Merck" },
          { t: "Oxymetazoline for 3 weeks", ok: false, harm: 15, pit: "decongest-long", why: "Rebound congestion after 3–5 days." },
          { t: "Co-amoxiclav 5,000 mg three times daily", ok: false, harm: 30, why: "A tenfold error — 500/125 mg." },
          { t: "Antibiotics for her whole family's colds", ok: false, harm: 15, pit: "abx-all", why: "Most colds and sinusitis are viral." }
        ] },
      { type: "choose", tag: "Why?", q: "How does a cold become sinusitis?", sec: "patho",
        teach: "Viral URI swells the mucosa and blocks the sinus ostium; oxygen is absorbed (negative pressure, pain); transudate fills the sinus — a medium for bacteria.",
        options: [
          { t: "Swollen mucosa blocks drainage and trapped fluid gets infected", ok: true, why: "Explains double sickening.", ref: "Chapter" },
          { t: "Bacteria from the start", ok: false, why: "It is usually viral first." },
          { t: "Allergy only", ok: false, why: "Blocked ostium after a cold." },
          { t: "Cold air", ok: false, why: "It is blocked sinus drainage." }
        ] },
      { type: "choose", tag: "Red flag", scene: "<p><b>Day 3 of treatment:</b> her left eyelids are swollen and red, and she sees double looking left.</p>", q: "Now?", sec: "glance",
        teach: "Eye swelling, proptosis, double vision, reduced vision, severe frontal headache, meningism or focal signs → hospital (orbital or intracranial spread).",
        options: [
          { t: "Orbital spread — admit for IV antibiotics, urgent ENT and eye review", ok: true, why: "Orbital complications threaten sight.", ref: "NICE NG79; Merck" },
          { t: "Continue oral antibiotic and review in a week", ok: false, harm: 30, pit: "orbital-miss", why: "Diplopia means orbital spread." },
          { t: "Antihistamine for allergy", ok: false, harm: 25, pit: "orbital-miss", why: "This is infection spreading." },
          { t: "Warm compress only", ok: false, harm: 25, why: "Orbital spread needs admission." }
        ] }
    ],
    debrief: `<ul><li><b>Antibiotic only when:</b> ≥ 10 days no improvement, severe 3–4 days, or double sickening.</li>
      <li><b>Co-amoxiclav</b> 5 days; doxycycline if allergic.</li>
      <li><b>Decongestant ≤ 3–5 days;</b> saline, analgesia.</li>
      <li><b>Eye swelling, diplopia, severe headache</b> → hospital.</li></ul>`
  });
})();
