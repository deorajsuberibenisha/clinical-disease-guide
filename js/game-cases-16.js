/* Clinical Quest cases, set 16 (17 Dec 2026): Student-year (band 1) OPD cases, second set —
   scabies cluster, acute otitis media in a toddler, acute low back pain, alcohol brief intervention.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Scabies cluster ===================== */
  add({
    id: "scabies-nunnery", chapter: "scabies-adult", chapterTitle: "Scabies — Adults & Children",
    title: "The whole room is scratching", teaser: "A young nun has itched for three weeks, worst at night. Five others in her room are scratching too.", specialty: "Dermatology", hue: 30, level: 1, diff: 1, band: 1,
    badge: "Same Night, Everyone", diagnosis: "Scabies with an institutional cluster",
    patient: "Woman, 26 years, nun", setting: "District hospital OPD, Punakha",
    vitals: { Temp: "36.8 °C", Pulse: "76" }, start: 60, target: 20,
    objectives: [
      { t: "Diagnose scabies from the history and the typical sites", stages: [2] },
      { t: "Apply permethrin correctly: neck to toes, overnight, repeated after a week", stages: [3] },
      { t: "Treat every contact on the same night and handle an outbreak", stages: [4, 5] },
      { t: "Expect itch after cure; choose sulphur for young babies; recognise crusted scabies", stages: [6, 7, 8] }
    ],
    pitfalls: [
      { id: "index-only", t: "Treating only the person who itches: untreated contacts re-infest her." },
      { id: "one-dose", t: "A single application without the repeat after 7 days." },
      { id: "retreat-itch", t: "Re-treating again and again because the itch lasts 2–4 weeks after cure." },
      { id: "steroid-scabies", t: "Calling it eczema and giving a steroid cream alone." }
    ],
    intro: "<p>A 26-year-old nun has had an <b>intensely itchy rash for 3 weeks</b>, worst at night. She cannot sleep.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "Is the itch worse at night?", a: "<b>Yes, much worse at night.</b>", k: "key", why: "Night itch is one of the two history features in the IACS 2020 criteria.", sec: "presentation" },
        { t: "Does anyone else she lives with itch?", a: "<b>Five other nuns in her room are scratching.</b>", k: "key", why: "An itching close contact is the second history feature, and the clue to a cluster.", sec: "presentation" },
        { t: "Any treatment so far, and how was it used?", a: "A cream on the itchy spots only, once.", k: "key", why: "Most 'failures' are cream applied only to spots, once, or a missed contact.", sec: "presentation" },
        { t: "Personal or family history of eczema or asthma?", a: "None.", k: "ok", why: "Atopic eczema affects flexures and is not shared with roommates.", sec: "ddx" },
        { t: "Is she pregnant or breastfeeding?", a: "No.", k: "ok", why: "Permethrin is safe in pregnancy; ivermectin is not used then.", sec: "drugs" },
        { t: "Her favourite prayer", a: "—", k: "low", why: "Not relevant to the diagnosis or treatment." }
      ] },
      { type: "exam", q: "Examine the skin.", items: [
        { t: "Finger webs and wrists", a: "<b>Papules, excoriations and short grey wavy lines (burrows).</b>", k: "key", why: "Burrows in a typical site make the diagnosis clinical under IACS 2020.", sec: "presentation" },
        { t: "Waist, umbilicus, buttocks", a: "<b>Papules around the waist.</b>", k: "key", why: "Typical distribution: finger webs, wrists, elbows, axillae, waist, buttocks, genitals.", sec: "overview" },
        { t: "Look for infected, crusted sores", a: "Two honey-crusted sores on one hand.", k: "key", why: "Secondary impetigo is common and must be treated too.", sec: "manage" },
        { t: "Thick grey-yellow crusts on hands, feet, scalp?", a: "None.", k: "ok", why: "Thick crusts with little itch mean crusted scabies, which is highly contagious.", sec: "presentation" },
        { t: "Blood pressure", a: "118/76.", k: "low", why: "Not part of a scabies assessment." }
      ] },
      { type: "choose", tag: "Diagnose", q: "Night itch, itching roommates, burrows in finger webs and papules at the waist. What is it?", sec: "overview",
        teach: "IACS 2020: burrows, or typical lesions in a typical distribution with both history features (itch and an itching contact), make a clinical diagnosis. Scraping or dermoscopy confirms it but is not needed.",
        options: [
          { t: "Scabies — clinical diagnosis, with a cluster in her room", ok: true, why: "Burrows plus typical sites and two history features meet the IACS 2020 clinical criteria.", ref: "IACS 2020 criteria" },
          { t: "Atopic eczema: steroid cream", ok: false, harm: 15, pit: "steroid-scabies", why: "Eczema is in flexures and is not shared; a steroid alone lets the mites spread." },
          { t: "Insect bites: calamine and reassurance", ok: false, harm: 10, why: "Bites are on exposed skin in clusters; burrows and itching contacts mean scabies." },
          { t: "Psoriasis", ok: false, why: "Psoriasis gives well-defined plaques, not burrows, and roommates do not catch it." }
        ] },
      { type: "choose", tag: "Treat", q: "How should she use permethrin 5%?", sec: "manage", heal: 15,
        teach: "Permethrin 5% on cool, dry skin from the neck to the toes, including finger webs, under the nails, genitals and soles; leave 8–12 hours (overnight), wash off, re-apply to the hands if washed. Repeat after 7 days. Two correct applications cure over 90%.",
        options: [
          { t: "Neck to toes including finger webs, under nails, genitals and soles; leave overnight; repeat after 7 days", ok: true, why: "This is the STG method; the repeat kills mites that hatch from eggs after the first dose.", ref: "Bhutan STG 2024 §16.1.4.1" },
          { t: "Only on the itchy spots, once", ok: false, harm: 15, pit: "one-dose", why: "Mites live in skin that does not itch yet, and one dose misses those that hatch later." },
          { t: "Whole body once, no repeat", ok: false, harm: 10, pit: "one-dose", why: "Without the repeat at 7 days, newly hatched mites survive and the rash returns." },
          { t: "Apply for 30 minutes then wash off", ok: false, harm: 10, why: "Permethrin needs 8–12 hours on the skin to kill the mites." }
        ] },
      { type: "choose", tag: "Contacts", multi: true, q: "What else must happen? Select all.", sec: "manage",
        teach: "Treat all household and close contacts on the same night, with or without itch. Next morning wash clothes, sheets and towels used in the past 3 days in hot water and dry them in the sun, or seal them in a bag for 72 hours. In institutions: line-list, treat everyone (residents and staff) twice 7 days apart, look for crusted cases, inform the district health office.",
        options: [
          { t: "Treat everyone in the nunnery, residents and staff, on the same night and again 7 days later", ok: true, why: "Contacts are infectious before they itch; treating all at once stops ping-pong re-infestation.", ref: "Bhutan STG 2024 §16.1.4.1; WHO 2023" },
          { t: "Wash clothes, sheets and towels from the past 3 days in hot water and sun-dry, or seal in a bag for 72 hours", ok: true, why: "This removes the few mites that survive off the skin." },
          { t: "Line-list cases, look for crusted scabies and inform the district health office", ok: true, why: "The chapter's outbreak steps for schools, monasteries and nunneries." },
          { t: "Treat the impetigo as well", ok: true, why: "Infected sores need their own treatment, as in Skin infections." },
          { t: "Treat only the nuns who are itching", ok: false, harm: 15, pit: "index-only", why: "People who do not itch yet still carry mites and will re-infest the others." }
        ] },
      { type: "choose", tag: "Why everyone?", q: "A senior nun asks why nuns without any itch must use the cream.", sec: "patho",
        teach: "Itch is an allergic reaction that begins 3–6 weeks after the first infestation (1–3 days on re-infestation). People are infectious before they itch, so treating only the itchy ones leaves carriers behind.",
        options: [
          { t: "Itch is an allergy that starts 3–6 weeks after the mites arrive, so people spread scabies before they itch", ok: true, why: "That delay is why the whole group is treated on the same night.", ref: "Chapter pathophysiology" },
          { t: "The cream works better in groups", ok: false, why: "The cream works the same; the issue is hidden carriers who do not itch yet." },
          { t: "Mites live mostly in bedding", ok: false, why: "Spread is mainly skin to skin; bedding only rarely." },
          { t: "There is no reason; treating the itchy ones is enough", ok: false, harm: 10, pit: "index-only", why: "Leaving carriers untreated is the commonest cause of failure." }
        ] },
      { type: "choose", tag: "Two weeks later", scene: "<p><b>Two weeks later</b> she used both applications correctly, as did everyone. No new spots, but she still itches at night.</p>", q: "What now?", sec: "glance",
        teach: "Itch lasts 2–4 weeks after successful treatment. Give cetirizine or another antihistamine for 1–2 weeks and emollients; a mild steroid for persistent nodules. Re-treat only if new burrows appear.",
        options: [
          { t: "Explain that itch lasts 2–4 weeks after cure; cetirizine and emollients", ok: true, why: "The dead mites still trigger the allergy for a few weeks; no new lesions means cure.", ref: "Bhutan STG 2024 §16.1.4.1" },
          { t: "Repeat permethrin every week until the itch stops", ok: false, harm: 10, pit: "retreat-itch", why: "Itch after cure is expected; repeated permethrin irritates the skin without benefit." },
          { t: "Start oral steroids", ok: false, harm: 10, why: "Not needed: an antihistamine and emollient settle post-scabies itch." },
          { t: "Treatment failed: refer to a dermatologist", ok: false, why: "No new spots after two correct applications means the treatment worked." }
        ] },
      { type: "choose", tag: "A baby", scene: "<p><b>A 6-week-old baby</b> in a family with scabies has papules and pustules on the palms and soles.</p>", q: "What treatment?", sec: "manage",
        teach: "Permethrin is used from 2 months of age. Under 2 months use sulphur ointment (5–6% in infants) daily for 3 nights; in babies treat the scalp and face too.",
        options: [
          { t: "Sulphur ointment 5–6% daily for 3 nights, including scalp and face, with the whole family treated", ok: true, why: "Under 2 months sulphur is the STG choice; infants need the head treated too.", ref: "Bhutan STG 2024 §16.1.4.1" },
          { t: "Oral ivermectin", ok: false, harm: 20, why: "Ivermectin is only for 15 kg and over, and never for a young infant." },
          { t: "Sulphur 10% for the baby", ok: false, harm: 5, why: "10% is the adult strength; babies use 5–6%." },
          { t: "No treatment until 2 months old", ok: false, harm: 10, why: "The baby needs treatment now, with sulphur." }
        ] },
      { type: "choose", tag: "Crusted", scene: "<p><b>An elderly bed-bound man</b> in the same village has thick grey-yellow crusts on his hands and feet, with little itch. The health worker who washes him has started itching.</p>", q: "What is right?", sec: "manage",
        teach: "Crusted scabies (elderly, immunosuppressed, disabled) carries thousands to millions of mites. Admit and isolate, gloves and gowns, soften and remove crusts, permethrin daily plus oral ivermectin on a schedule, treat all contacts and staff, and check for HIV.",
        options: [
          { t: "Crusted scabies: admit, isolate, permethrin plus oral ivermectin through the specialist, check for HIV, treat contacts and staff", ok: true, why: "Massive mite load: it needs isolation and combined treatment, not a single cream.", ref: "Chapter management C" },
          { t: "Permethrin once at home", ok: false, harm: 15, pit: "one-dose", why: "One application cannot clear crusted scabies and the family stays at risk." },
          { t: "Psoriasis: steroid ointment", ok: false, harm: 15, pit: "steroid-scabies", why: "Scrapings would be full of mites; steroids make crusted scabies worse." },
          { t: "Nothing: he does not itch", ok: false, harm: 15, why: "Little itch is typical of crusted scabies, which is the most contagious form." }
        ] }
    ],
    debrief: `<ul><li><b>Suspect:</b> night itch + others itching + papules or burrows in finger webs, wrists, waist, genitals.</li>
      <li><b>Permethrin 5%</b> neck to toes (head too in babies and the elderly), overnight, <b>repeat after 7 days</b>.</li>
      <li><b>Everyone on the same night</b>, itch or not; wash or bag bedding for 72 hours. Outbreaks: line-list, treat all twice, inform the district.</li>
      <li><b>Under 2 months:</b> sulphur 5–6% × 3 nights. <b>Itch lasts 2–4 weeks</b> after cure: cetirizine, emollients.</li>
      <li><b>Crusted scabies:</b> isolate, permethrin + ivermectin, check HIV.</li></ul>`
  });

  /* ===================== 2. Acute otitis media in a toddler ===================== */
  add({
    id: "aom-toddler", chapter: "otitis-child", chapterTitle: "Otitis Media and Otitis Externa — Children",
    title: "Pulling at both ears", teaser: "A 14-month-old with a cold now screams all night and tugs at both ears. Antibiotic, or wait?", specialty: "Paediatrics", hue: 200, level: 1, diff: 1, band: 1,
    badge: "Bulging Drum", diagnosis: "Bilateral acute otitis media in a child under 2",
    patient: "Boy, 14 months, 10 kg", setting: "Samtse district hospital OPD",
    vitals: { Temp: "38.9 °C", Pulse: "138", Weight: "10 kg" }, start: 60, target: 20,
    objectives: [
      { t: "Diagnose otitis media from a bulging drum, not a red one", stages: [2] },
      { t: "Decide who needs an antibiotic now and who can wait", stages: [3, 7] },
      { t: "Calculate amoxicillin and paracetamol doses for 10 kg", stages: [4, 5] },
      { t: "Manage a discharging ear and recognise mastoiditis", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "red-drum", t: "Diagnosing otitis on a red drum in a crying child." },
      { id: "dose-error", t: "A tenfold amoxicillin dose error." },
      { id: "decongestant", t: "Decongestants or antihistamines for otitis media: no benefit." },
      { id: "miss-mastoid", t: "Missing swelling behind the ear (mastoiditis)." }
    ],
    intro: "<p>A 14-month-old boy (10 kg) has had a <b>cold for 3 days</b>. Since last night he has a fever, cries, and <b>pulls at both ears</b>.</p>",
    stages: [
      { type: "history", q: "Ask his mother.", items: [
        { t: "Fever, ear pulling, poor sleep?", a: "<b>Fever since last night; pulling at both ears and crying all night.</b>", k: "key", why: "Acute ear pain or fever is the first half of the diagnosis.", sec: "presentation" },
        { t: "Discharge from either ear?", a: "No.", k: "key", why: "New discharge means perforation and always needs an antibiotic.", sec: "overview" },
        { t: "Vomiting, drowsiness, fits, stiff neck?", a: "<b>None.</b>", k: "key", why: "These are danger signs of meningitis or intracranial spread.", sec: "presentation" },
        { t: "Smoke in the home, bottle-fed lying down?", a: "Wood stove in the kitchen.", k: "ok", why: "Smoke exposure, including wood smoke, raises the risk of otitis.", sec: "patho" },
        { t: "Vaccines including pneumococcal (PCV)?", a: "Up to date.", k: "ok", why: "PCV is in Bhutan's schedule and reduces severe disease.", sec: "glance" },
        { t: "When did he start walking?", a: "At 12 months.", k: "low", why: "Not relevant to the ear infection." }
      ] },
      { type: "exam", q: "Examine him.", items: [
        { t: "Both drums with an otoscope (pinna back and down)", a: "<b>Both drums red and bulging, landmarks lost.</b>", k: "key", why: "A bulging drum is the key sign; a red drum alone in a crying child is not enough.", sec: "presentation" },
        { t: "Skin behind both ears", a: "<b>Normal: no swelling, redness or tenderness.</b>", k: "key", why: "Swelling behind the ear with the pinna pushed forward is mastoiditis.", sec: "presentation" },
        { t: "Neck, fontanelle, alertness", a: "Neck soft, alert, consolable.", k: "key", why: "Excludes signs of meningitis.", sec: "ddx" },
        { t: "Throat and gums", a: "Mildly red throat; no swollen gums.", k: "ok", why: "Teething and tonsillitis are mimics with normal drums.", sec: "ddx" },
        { t: "Knee reflexes", a: "Normal.", k: "low", why: "Not part of an ear assessment." }
      ] },
      { type: "choose", tag: "Diagnose", q: "Fever, ear pulling and both drums bulging. What is it?", sec: "overview",
        teach: "Acute otitis media = acute ear pain or fever plus a bulging drum (or new discharge). Bacteria from the nose (pneumococcus, H. influenzae, Moraxella) reach a blocked middle ear after a cold.",
        options: [
          { t: "Bilateral acute otitis media", ok: true, why: "Acute symptoms plus bilateral bulging drums meet the diagnosis.", ref: "AAP 2013; Bhutan STG 2024 §14.3" },
          { t: "Teething", ok: false, harm: 10, why: "Teething does not cause fever over 38.5 °C or bulging drums." },
          { t: "Otitis externa", ok: false, why: "Otitis externa is a swollen, tender canal in older children and swimmers." },
          { t: "Glue ear", ok: false, why: "Glue ear has no pain or fever; the drum is dull, not bulging." }
        ] },
      { type: "choose", tag: "Antibiotic?", q: "Should he have an antibiotic now?", sec: "manage",
        teach: "Antibiotic now if under 6 months, discharge, severe (pain over 48 hours, fever 39 °C or more, looks unwell), or under 2 years with both ears affected. Otherwise watchful waiting for 48–72 hours with a back-up prescription is reasonable.",
        options: [
          { t: "Yes: under 2 years with both ears affected", ok: true, why: "This group benefits most from antibiotics in the trials behind AAP and NICE.", ref: "AAP 2013; NICE NG91" },
          { t: "No: all otitis is viral", ok: false, harm: 10, why: "Most AOM is bacterial after a cold; children under 2 with both ears benefit from antibiotics." },
          { t: "Wait 2 weeks and see", ok: false, harm: 10, why: "Watchful waiting is 48–72 hours, and not for this group." },
          { t: "Only if the drum perforates", ok: false, why: "Discharge is one indication, but under 2 with both ears is already enough." }
        ] },
      { type: "choose", tag: "Dose", q: "He weighs 10 kg. Which amoxicillin course?", sec: "manage", heal: 15,
        teach: "Amoxicillin 40–45 mg/kg twice daily (max 1 g a dose): 10 days under 2 years, 7 days at 2–5 years. For 10 kg: 45 × 10 = 450 mg twice daily. (Bhutan STG alternative: 15 mg/kg three times daily.)",
        options: [
          { t: "Amoxicillin 450 mg twice daily for 10 days (45 mg/kg × 10 kg)", ok: true, why: "High-dose amoxicillin twice daily for 10 days under age 2.", ref: "AAP 2013; WHO AWaRe 2022" },
          { t: "Amoxicillin 4.5 g twice daily", ok: false, harm: 25, pit: "dose-error", why: "Tenfold the dose: 45 mg/kg × 10 kg is 450 mg, and the maximum is 1 g per dose." },
          { t: "Amoxicillin 450 mg twice daily for 3 days", ok: false, harm: 5, why: "Under 2 years the course is 10 days." },
          { t: "Ciprofloxacin syrup", ok: false, harm: 10, why: "Not a first-line drug for otitis media in children; amoxicillin is." }
        ] },
      { type: "choose", tag: "Pain", q: "What else does he need?", sec: "manage",
        teach: "Pain relief for every child: paracetamol 15 mg/kg 6-hourly or ibuprofen 10 mg/kg 8-hourly. Saline nose drops (STG). No decongestants or antihistamines. Review in 2–3 days if not better.",
        options: [
          { t: "Paracetamol 150 mg 6-hourly (15 mg/kg), saline nose drops, review in 2–3 days if not better", ok: true, why: "Pain control matters most to the child; 15 × 10 = 150 mg.", ref: "Bhutan STG 2024 §14.3" },
          { t: "Decongestant and antihistamine syrup", ok: false, harm: 10, pit: "decongestant", why: "They do not help otitis media and cause side effects in toddlers." },
          { t: "Paracetamol 1.5 g 6-hourly", ok: false, harm: 25, pit: "dose-error", why: "Tenfold the dose: 15 mg/kg × 10 kg is 150 mg." },
          { t: "Warm oil drops in the ear", ok: false, harm: 5, why: "Nothing should be put in the ear; a drum may be perforated." }
        ] },
      { type: "choose", tag: "Why children?", q: "Why do toddlers get ear infections so often?", sec: "patho",
        teach: "A child's Eustachian tube is shorter and more horizontal, adenoids are big, and colds are frequent. The tube blocks, fluid collects in the middle ear and nasal bacteria grow in it.",
        options: [
          { t: "Their Eustachian tube is short and horizontal, so a cold blocks it and middle-ear fluid becomes infected", ok: true, why: "The chapter's pathway: blocked tube, fluid, then bacteria.", ref: "Chapter pathophysiology" },
          { t: "Water gets into their ears when bathing", ok: false, why: "That is otitis externa; otitis media comes from the nose through the tube." },
          { t: "They have weak ear drums", ok: false, why: "The drum is not the cause; tube anatomy is." },
          { t: "Earwax causes it", ok: false, why: "Wax does not cause middle-ear infection." }
        ] },
      { type: "choose", tag: "A different child", scene: "<p><b>A 4-year-old</b> has had pain in one ear since this morning, temperature 37.9 °C, eating and playing. One drum bulges.</p>", q: "What is reasonable?", sec: "manage",
        teach: "Mild, one ear, age 2 or over: pain relief and watchful waiting for 48–72 hours, with review or a back-up prescription if not better. Most AOM settles in 2–3 days.",
        options: [
          { t: "Paracetamol or ibuprofen and watchful waiting 48–72 hours, with a back-up amoxicillin prescription", ok: true, why: "Non-severe, one ear, over 2: most settle without antibiotics.", ref: "AAP 2013; NICE NG91" },
          { t: "IV ceftriaxone", ok: false, harm: 15, why: "Ceftriaxone is for treatment failure or mastoiditis, not mild otitis." },
          { t: "No pain relief: it hides the fever", ok: false, harm: 10, why: "Pain relief is for every child and is the main treatment." },
          { t: "Refer to ENT today", ok: false, why: "Mild one-sided otitis is managed in the OPD." }
        ] },
      { type: "choose", tag: "Discharge", scene: "<p><b>A 6-year-old</b> has pus running from one ear for 3 days; the pain eased when it started.</p>", q: "What advice and treatment?", sec: "manage",
        teach: "A discharging ear needs an antibiotic and dry mopping with a twist of clean cotton 3 times a day, nothing else in the ear, and no water in it. Discharge over 2 weeks is chronic suppurative otitis media: ENT and a hearing test.",
        options: [
          { t: "Amoxicillin, dry-mop 3 times a day with a twist of cotton, keep water out, review; ENT and hearing test if it lasts over 2 weeks", ok: true, why: "Perforation with pus: antibiotic plus drying; persistent discharge means CSOM.", ref: "Bhutan STG 2024 §14.3" },
          { t: "Pour mustard oil into the ear", ok: false, harm: 15, why: "Nothing goes into a perforated ear except quinolone drops if available." },
          { t: "Swimming to wash it out", ok: false, harm: 10, why: "Water must be kept out of a discharging ear." },
          { t: "Pain relief only", ok: false, harm: 10, why: "Discharge is an indication for an antibiotic." }
        ] },
      { type: "choose", tag: "Red flag", scene: "<p><b>A 3-year-old</b> with otitis for a week now has a red, tender swelling behind the ear, which sticks out, and fever 39.5 °C.</p>", q: "What now?", sec: "manage",
        teach: "Swelling, redness or tenderness behind the ear with the pinna pushed forward is mastoiditis: IV ceftriaxone 50–100 mg/kg/day and urgent ENT referral; CT if suspected.",
        options: [
          { t: "Mastoiditis: IV ceftriaxone and urgent ENT referral", ok: true, why: "A danger sign in the chapter; it may need surgery for an abscess.", ref: "Bhutan STG 2024 §14.3" },
          { t: "Oral amoxicillin and review in a week", ok: false, harm: 20, pit: "miss-mastoid", why: "Mastoiditis needs IV antibiotics and ENT; it can spread to the brain." },
          { t: "Warm compress and paracetamol", ok: false, harm: 20, pit: "miss-mastoid", why: "This misses a dangerous infection of the mastoid bone." },
          { t: "Mumps: isolate and send home", ok: false, harm: 15, pit: "miss-mastoid", why: "A swelling behind the ear, pinna pushed forward, after a week of otitis is mastoiditis." }
        ] }
    ],
    debrief: `<ul><li><b>Diagnose</b> on a bulging drum (or new discharge) with acute pain or fever — not a red drum alone.</li>
      <li><b>Pain relief for all:</b> paracetamol 15 mg/kg or ibuprofen 10 mg/kg; no decongestants or antihistamines.</li>
      <li><b>Antibiotic now</b> if under 6 months, discharge, severe, or under 2 with both ears: amoxicillin 40–45 mg/kg twice daily (10 days under 2). Otherwise wait 48–72 h with a back-up.</li>
      <li><b>Discharging ear:</b> dry-mop 3 times a day, nothing in, no water; over 2 weeks = CSOM → ENT.</li>
      <li><b>Mastoiditis:</b> swelling behind the ear → IV ceftriaxone, urgent ENT.</li></ul>`
  });

  /* ===================== 3. Acute low back pain ===================== */
  add({
    id: "back-rice-sacks", chapter: "lbp-adult", chapterTitle: "Low Back Pain & Sciatica — Adults",
    title: "After lifting the rice sacks", teaser: "A farmer's back seized up after harvest. He wants an X-ray and an injection. What does he really need?", specialty: "Medicine", hue: 25, level: 1, diff: 1, band: 1,
    badge: "Keep Moving", diagnosis: "Non-specific (mechanical) low back pain",
    patient: "Man, 38 years, farmer", setting: "Wangdue district hospital OPD",
    vitals: { Temp: "36.7 °C", Pulse: "80", BP: "124/80" }, start: 60, target: 20,
    objectives: [
      { t: "Screen for red flags and recognise non-specific back pain", stages: [2] },
      { t: "Avoid routine imaging and explain why", stages: [3] },
      { t: "Treat with reassurance, activity and a short NSAID course", stages: [4, 5] },
      { t: "Catch cauda equina and spinal TB; know when sciatica needs referral", stages: [6, 7, 8] }
    ],
    pitfalls: [
      { id: "bed-rest", t: "Prescribing bed rest: it slows recovery." },
      { id: "routine-imaging", t: "Routine X-ray or MRI for non-specific back pain." },
      { id: "opioid-long", t: "Long-term opioids or gabapentinoids for back pain." },
      { id: "miss-cauda", t: "Sending home saddle numbness or new urinary retention." }
    ],
    intro: "<p>A 38-year-old farmer developed <b>low back pain after lifting rice sacks 4 days ago</b>. It hurts to bend. He asks for an X-ray and an injection.</p>",
    stages: [
      { type: "history", q: "Ask about the red flags.", items: [
        { t: "Numbness between the legs, trouble passing urine or stool?", a: "<b>None.</b>", k: "key", why: "Saddle numbness and new bladder or bowel problems mean cauda equina, an emergency.", sec: "presentation" },
        { t: "Pain or numbness going below the knee? Leg weakness?", a: "<b>No leg symptoms.</b>", k: "key", why: "Leg pain below the knee suggests sciatica; weakness needs referral.", sec: "presentation" },
        { t: "Fever, weight loss, night pain, cancer, TB contact?", a: "<b>None.</b>", k: "key", why: "These point to infection (including spinal TB) or cancer.", sec: "glance" },
        { t: "Fall or injury, steroid use?", a: "No; just lifting.", k: "key", why: "Trauma or osteoporosis raises the chance of fracture.", sec: "glance" },
        { t: "Morning stiffness that eases with activity, at a young age?", a: "No.", k: "ok", why: "Suggests axial spondyloarthritis.", sec: "ddx" },
        { t: "How many cows he owns", a: "Four.", k: "low", why: "Not relevant to the diagnosis." }
      ] },
      { type: "exam", q: "Examine his back and legs.", items: [
        { t: "Spine and back muscles", a: "<b>Tender, tight muscles beside the lower spine; no midline step or gibbus.</b>", k: "key", why: "Muscle tenderness fits mechanical pain; a gibbus suggests spinal TB.", sec: "presentation" },
        { t: "Straight-leg raise both sides", a: "<b>Negative.</b>", k: "key", why: "A positive test suggests nerve root irritation (sciatica).", sec: "presentation" },
        { t: "Power, reflexes and sensation in both legs", a: "<b>Normal.</b>", k: "key", why: "A neurological deficit changes management and urgency.", sec: "presentation" },
        { t: "Abdomen and renal angles", a: "Soft; no renal-angle tenderness.", k: "ok", why: "Kidney stones and pyelonephritis can present as back pain.", sec: "ddx" },
        { t: "Pupils", a: "Normal.", k: "low", why: "Not part of a back pain assessment." }
      ] },
      { type: "choose", tag: "Diagnose", q: "Lifting trigger, no red flags, normal neurology. What is it?", sec: "overview",
        teach: "Over 90% of back pain is non-specific (muscles, ligaments, facet joints, discs). The job is to catch the 1–2% with serious causes and keep everyone else moving.",
        options: [
          { t: "Non-specific mechanical low back pain", ok: true, why: "Mechanical trigger, no red flags and normal neurology make this the diagnosis.", ref: "NICE NG59" },
          { t: "Slipped disc needing surgery", ok: false, harm: 10, why: "No leg pain, normal straight-leg raise and normal neurology: no sciatica." },
          { t: "Spinal TB", ok: false, why: "No fever, weight loss, gibbus or weeks of pain." },
          { t: "Kidney stone", ok: false, why: "No colicky loin pain, urinary symptoms or renal-angle tenderness." }
        ] },
      { type: "choose", tag: "X-ray?", q: "He asks for an X-ray. What do you say?", sec: "invest",
        teach: "No imaging for non-specific back pain. Disc bulges and degeneration are common in people without pain, so scans mislead, cause worry and do not change treatment. Image only with red flags.",
        options: [
          { t: "No X-ray: it would not change treatment, and 'abnormal' findings are common in people without pain", ok: true, why: "Imaging is for red flags only; routine scans lead to worry and over-treatment.", ref: "NICE NG59; Lancet 2018" },
          { t: "MRI of the spine today", ok: false, harm: 10, pit: "routine-imaging", why: "MRI is for cauda equina, cancer, infection or surgical sciatica, not simple back pain." },
          { t: "X-ray to reassure him", ok: false, harm: 5, pit: "routine-imaging", why: "X-rays find age changes that frighten patients and add radiation without benefit." },
          { t: "CT scan", ok: false, harm: 10, pit: "routine-imaging", why: "CT adds radiation and does not help non-specific pain." }
        ] },
      { type: "choose", tag: "Treat", q: "What is the treatment plan?", sec: "manage", heal: 15,
        teach: "Reassure (back pain is common and usually improves), stay active and return to work early with adjustments, ibuprofen 400 mg three times daily for up to 1–2 weeks (PPI if over 65), heat and exercise. No bed rest, no long-term opioids, no gabapentinoids.",
        options: [
          { t: "Reassure, stay active, ibuprofen 400 mg three times daily for up to 1–2 weeks, simple exercises", ok: true, why: "Movement and reassurance drive recovery; a short NSAID course eases the pain.", ref: "NICE NG59; Bhutan STG 2024 §13.11" },
          { t: "Strict bed rest for 2 weeks", ok: false, harm: 15, pit: "bed-rest", why: "Bed rest slows recovery and increases disability." },
          { t: "Tramadol for 3 months", ok: false, harm: 15, pit: "opioid-long", why: "Tramadol is short term only, if NSAIDs are unsuitable; long-term opioids harm." },
          { t: "Pregabalin", ok: false, harm: 10, pit: "opioid-long", why: "Gabapentinoids do not help back pain and cause dizziness and dependence." }
        ] },
      { type: "choose", tag: "Why move?", q: "He fears that moving will damage his back.", sec: "patho",
        teach: "Fear and inactivity worsen pain and disability; movement, reassurance and graded activity drive recovery. Fear, low mood and job dissatisfaction predict chronic pain.",
        options: [
          { t: "Hurt does not mean harm: fear and inactivity make pain last longer, while gradual activity speeds recovery", ok: true, why: "Addressing fear prevents chronic disabling pain.", ref: "Chapter pathophysiology; Lancet 2018" },
          { t: "He is right: avoid all lifting for a year", ok: false, harm: 10, pit: "bed-rest", why: "Long avoidance builds fear and disability." },
          { t: "Use a back brace day and night", ok: false, why: "Bracing is not part of the plan; activity and exercise are what speed recovery." },
          { t: "The pain is imaginary", ok: false, why: "The pain is real; the message is that moving is safe." }
        ] },
      { type: "choose", tag: "Emergency", scene: "<p><b>A 45-year-old woman</b> with back pain and pain down both legs now has <b>numbness between her legs</b> and has not passed urine since morning.</p>", q: "What now?", sec: "presentation",
        teach: "Saddle numbness, new urinary retention or incontinence, bowel dysfunction or bilateral sciatica mean cauda equina syndrome: an emergency needing urgent MRI and surgical referral the same day.",
        options: [
          { t: "Cauda equina syndrome: urgent same-day referral for MRI and surgery", ok: true, why: "Delay risks permanent bladder, bowel and leg damage.", ref: "NICE NG59; Bhutan STG 2024 §13.12" },
          { t: "Ibuprofen and review in a week", ok: false, harm: 25, pit: "miss-cauda", why: "Cauda equina needs decompression within hours, not a week." },
          { t: "Catheterise and send home", ok: false, harm: 20, pit: "miss-cauda", why: "Retention here is a sign of nerve compression needing emergency surgery." },
          { t: "Physiotherapy", ok: false, harm: 20, pit: "miss-cauda", why: "This is a surgical emergency." }
        ] },
      { type: "choose", tag: "A different patient", scene: "<p><b>A 30-year-old man</b>: 2 months of back pain, evening fevers, 6 kg weight loss and a small hump in the lower thoracic spine.</p>", q: "What do you suspect and do?", sec: "ddx",
        teach: "Weeks of pain with fever, weight loss and a gibbus suggest spinal TB, which remains important in Bhutan. With red flags: FBC, ESR/CRP, X-ray, TB work-up, and MRI where available.",
        options: [
          { t: "Spinal TB: FBC, ESR/CRP, spine X-ray and a TB work-up, and refer", ok: true, why: "Red flags change everything: this needs tests and treatment, not reassurance.", ref: "Bhutan STG 2024 §13.11" },
          { t: "Mechanical pain: ibuprofen and exercise", ok: false, harm: 20, why: "Fever, weight loss and a gibbus are red flags." },
          { t: "Bed rest and review in 3 months", ok: false, harm: 15, pit: "bed-rest", why: "Untreated spinal TB can collapse vertebrae and paralyse." },
          { t: "Tramadol and send home", ok: false, harm: 15, why: "Painkillers alone miss a treatable infection." }
        ] },
      { type: "choose", tag: "Sciatica", scene: "<p><b>A 40-year-old</b> has had pain from the buttock down to the foot for 3 weeks; straight-leg raise positive; power, reflexes and bladder normal.</p>", q: "What is right?", sec: "manage",
        teach: "Most sciatica settles in 6–12 weeks with the same conservative care. Refer if pain is severe beyond 6 weeks or there is any motor deficit; epidural or surgery for selected patients.",
        options: [
          { t: "Conservative care as for back pain; refer if severe after 6 weeks or any weakness develops", ok: true, why: "Most disc prolapses settle on their own in weeks.", ref: "NICE NG59" },
          { t: "Urgent surgery now", ok: false, harm: 10, why: "No deficit and only 3 weeks: surgery is for selected patients after 6 weeks." },
          { t: "Strict bed rest", ok: false, harm: 10, pit: "bed-rest", why: "Activity helps sciatica too." },
          { t: "Long-term pregabalin", ok: false, harm: 10, pit: "opioid-long", why: "Gabapentinoids are avoided in the chapter." }
        ] }
    ],
    debrief: `<ul><li><b>Over 90% non-specific:</b> screen red flags — cauda equina, progressive weakness, cancer, fever/TB, trauma.</li>
      <li><b>No imaging</b> without red flags: abnormal scans are common in people without pain.</li>
      <li><b>Treat:</b> reassure, stay active, ibuprofen 400 mg TDS up to 1–2 weeks, exercise. <b>Avoid</b> bed rest, long-term opioids, gabapentinoids.</li>
      <li><b>Cauda equina</b> (saddle numbness, retention) = same-day emergency. <b>Spinal TB</b>: weeks of pain, fever, weight loss, gibbus.</li>
      <li><b>Sciatica:</b> most settle in 6–12 weeks; refer if severe after 6 weeks or weak.</li></ul>`
  });

  /* ===================== 4. Alcohol: screening and brief intervention ===================== */
  add({
    id: "ara-brief", chapter: "alcohol-adult", chapterTitle: "Alcohol Use Disorder and Withdrawal",
    title: "Just three cups of ara", teaser: "A civil servant comes for stomach pain and high BP. Nobody has ever asked him how much he drinks.", specialty: "Psychiatry", hue: 280, level: 1, diff: 1, band: 1,
    badge: "Kind Question", diagnosis: "Harmful alcohol use (AUDIT 17), with gastritis and raised BP",
    patient: "Man, 44 years, civil servant", setting: "District hospital OPD, Trashigang",
    vitals: { BP: "148/94", Pulse: "88" }, start: 60, target: 78,
    objectives: [
      { t: "Screen every adult: ask what, how much, how often, and use AUDIT", stages: [2] },
      { t: "Give a brief intervention with personal feedback (5As), or 5Rs if not ready", stages: [3, 4] },
      { t: "Know why sudden stopping is dangerous and who needs admission for detox", stages: [5, 6] },
      { t: "Give thiamine before glucose and treat a withdrawal fit correctly", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "no-ask", t: "Treating the stomach pain and BP without ever asking about alcohol." },
      { id: "shame", t: "Lecturing or shaming instead of a respectful brief intervention." },
      { id: "home-detox", t: "Home detox for someone with past withdrawal fits or no sober supporter." },
      { id: "glucose-first", t: "Giving glucose before thiamine to a malnourished drinker." }
    ],
    intro: "<p>A 44-year-old civil servant comes with <b>burning upper abdominal pain</b>. His BP is 148/94. He says he drinks 'just three cups of ara' in the evening.</p>",
    stages: [
      { type: "history", q: "Ask about his drinking, kindly and in detail.", items: [
        { t: "What does he drink, how much, how often?", a: "<b>Home-distilled ara, three cups every evening</b>, more at weekends.", k: "key", why: "Ara can be 30–50% alcohol: one cup may hold several standard drinks of 10 g.", sec: "overview" },
        { t: "Morning drinking, shakes relieved by alcohol, past withdrawal fits?", a: "<b>No morning drinking, no shakes, no fits.</b>", k: "key", why: "These features of dependence decide whether stopping is safe at home.", sec: "presentation" },
        { t: "Injuries, problems at work or home, mood, thoughts of self-harm?", a: "Wife complains; one fall last month; mood fine, no suicidal thoughts.", k: "key", why: "Harms already present make this harmful use; suicidal thoughts are a danger sign.", sec: "presentation" },
        { t: "AUDIT questionnaire", a: "<b>Score 17.</b>", k: "key", why: "AUDIT grades the pattern: under 8 low risk, 8–15 hazardous, 16–19 harmful, 20+ possible dependence.", sec: "staging" },
        { t: "Tobacco?", a: "Doma without tobacco.", k: "ok", why: "Other substance use is asked at the same time.", sec: "presentation" },
        { t: "His favourite archery team", a: "—", k: "low", why: "Friendly, but it does not help assess his drinking." }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "LFT with GGT", tier: 2, tat: 60, a: "<b>GGT raised (3 times normal); ALT mildly raised.</b>", k: "key", why: "Raised GGT gives personal feedback for the brief intervention and screens for liver injury.", sec: "invest" },
        { t: "FBC (MCV, platelets)", tier: 2, tat: 60, a: "MCV 102 fL; platelets normal.", k: "key", why: "A high MCV is a marker of heavy drinking.", sec: "invest" },
        { t: "Blood glucose", tier: 1, tat: 5, a: "Normal.", k: "ok", why: "Hypoglycaemia is common in heavy drinkers.", sec: "invest" },
        { t: "CT head", tier: 3, tat: 120, a: "—", k: "low", why: "Only for head injury, a first fit, focal signs or unexplained confusion." }
      ] },
      { type: "choose", tag: "Classify", q: "AUDIT 17, harms present (fall, family conflict, raised GGT), no features of dependence. What is it?", sec: "overview",
        teach: "AUDIT under 8 low risk; 8–15 hazardous (risk of harm, simple advice); 16–19 harmful (harm already present, brief counselling and monitoring); 20 or more possible dependence (assessment, detox, relapse prevention).",
        options: [
          { t: "Harmful use (AUDIT 16–19): harm already present", ok: true, why: "Score 17 with physical and social harm and no dependence features.", ref: "AUDIT; Bhutan STG 2024 §10.2.2" },
          { t: "Low-risk drinking: three cups is normal", ok: false, harm: 10, pit: "no-ask", why: "Ara is strong; his AUDIT is 17 and harm is already present." },
          { t: "Alcohol dependence needing admission", ok: false, why: "No morning drinking, shakes, withdrawal or loss of control; AUDIT is under 20." },
          { t: "Only gastritis: give omeprazole and send him home", ok: false, harm: 10, pit: "no-ask", why: "Treating the symptom and ignoring the alcohol misses the cause." }
        ] },
      { type: "choose", tag: "Brief intervention", q: "He seems open to change. What do you do in the next 5–10 minutes?", sec: "manage", heal: 15,
        teach: "Brief intervention (5–10 minutes) cuts drinking. 5As for those ready: Ask, Advise, Assess readiness, Assist (plan, goals, coping), Arrange follow-up. Give personal feedback (liver tests, BP, injuries), clear advice, a menu of options, respect autonomy and involve family if he agrees.",
        options: [
          { t: "5As: feed back his GGT, BP and fall, advise clearly, agree a goal and plan, involve his wife if he agrees, and arrange follow-up", ok: true, why: "Personal feedback with respect is what makes a brief intervention work.", ref: "Bhutan STG 2024 Table 10.3; WHO mhGAP" },
          { t: "Tell him he is an alcoholic and will die if he does not stop", ok: false, harm: 10, pit: "shame", why: "Shaming makes people defensive and less likely to change or return." },
          { t: "Start disulfiram today", ok: false, harm: 10, why: "Disulfiram is for motivated, abstinent patients with a supervising family member, not as a first step." },
          { t: "Say nothing; it is his private business", ok: false, harm: 10, pit: "no-ask", why: "Alcohol-related disease is a leading cause of death in Bhutan; a kind question can change that." }
        ] },
      { type: "choose", tag: "Not ready", scene: "<p><b>Another patient</b> says ara is part of every family gathering and he is not ready to cut down.</p>", q: "What approach fits?", sec: "manage",
        teach: "For people not ready to change, use the 5Rs: Relevance, Risks, Rewards, Roadblocks, Repetition — and raise it again at every visit. Advice must respect the place of alcohol in hospitality and ceremony.",
        options: [
          { t: "5Rs: explore relevance, risks, rewards and roadblocks, and repeat at each visit, respecting the cultural setting", ok: true, why: "Motivation builds over repeated, respectful conversations.", ref: "Bhutan STG 2024 Table 10.3" },
          { t: "Refuse to treat his BP until he stops", ok: false, harm: 15, pit: "shame", why: "Withholding care pushes him away and his BP stays untreated." },
          { t: "Give up: he will never change", ok: false, harm: 5, why: "Readiness changes; repetition is one of the 5Rs." },
          { t: "Admit him for detox against his wishes", ok: false, harm: 10, why: "He has no dependence features, and care must respect autonomy." }
        ] },
      { type: "choose", tag: "Pathophysiology", q: "Why can stopping suddenly be dangerous for a dependent drinker?", sec: "patho",
        teach: "Chronic alcohol boosts GABA and blocks glutamate (NMDA). The brain adapts with fewer GABA effects and more glutamate receptors. Stopping suddenly leaves excitation unopposed: tremor, sweats, fits, hallucinations and delirium tremens. Long-acting benzodiazepines replace the GABA effect and are tapered.",
        options: [
          { t: "The brain has adapted to alcohol's calming effect; without it, excitation runs unopposed and causes fits and delirium tremens", ok: true, why: "That is why a benzodiazepine replaces alcohol and is tapered over about a week.", ref: "Chapter pathophysiology" },
          { t: "Alcohol is a vitamin the body needs", ok: false, why: "Alcohol is not a nutrient; the danger comes from brain adaptation." },
          { t: "It is not dangerous; just stop", ok: false, harm: 10, why: "Untreated delirium tremens can kill up to 5%." },
          { t: "The liver fails when alcohol stops", ok: false, why: "Stopping helps the liver; the danger is in the brain." }
        ] },
      { type: "choose", tag: "Detox", scene: "<p><b>A 50-year-old</b> drinks a bottle of ara daily, shakes every morning until he drinks, and <b>had a fit last time he stopped</b>. He wants to stop. He lives alone.</p>", q: "Where and how?", sec: "manage",
        teach: "Outpatient detox only if withdrawal is mild, there are no past fits or DTs, a sober supporter is at home and review is every 2–3 days. Otherwise admit. STG diazepam: 15 mg TDS × 2 days, 10 mg TDS × 2, 5 mg TDS × 2, 5 mg at night × 2, plus thiamine.",
        options: [
          { t: "Admit for detox: STG diazepam taper with thiamine", ok: true, why: "A past withdrawal fit and no sober supporter rule out home detox.", ref: "Bhutan STG 2024 §10.2.2" },
          { t: "Stop today at home alone and come back in a week", ok: false, harm: 25, pit: "home-detox", why: "He risks fits and delirium tremens alone at home." },
          { t: "Home detox with a week of diazepam to take as he likes", ok: false, harm: 20, pit: "home-detox", why: "Past fits and no supporter: admission is needed, with supervised dosing." },
          { t: "Phenytoin to prevent fits", ok: false, harm: 10, why: "Phenytoin is avoided in alcohol withdrawal; diazepam prevents and treats the fits." }
        ] },
      { type: "choose", tag: "Thiamine", scene: "<p><b>A thin heavy drinker</b> is brought in confused and unsteady, with jerky eye movements. Glucose 62 mg/dL.</p>", q: "What first?", sec: "manage",
        teach: "Confusion, ataxia and eye-movement palsy suggest Wernicke's encephalopathy. Give thiamine before glucose (suspected Wernicke's: 500 mg IV 8-hourly for 3–5 days); glucose without thiamine can tip him into permanent Korsakoff amnesia.",
        options: [
          { t: "High-dose IV thiamine now, then glucose straight after", ok: true, why: "Thiamine before glucose protects the brain; both are needed quickly.", ref: "Bhutan STG 2024 §10.2.2; NICE CG100" },
          { t: "IV glucose first, thiamine tomorrow", ok: false, harm: 25, pit: "glucose-first", why: "Glucose without thiamine can precipitate or worsen Wernicke's encephalopathy." },
          { t: "Haloperidol to calm him", ok: false, harm: 15, why: "Haloperidol alone lowers the seizure threshold and treats nothing here." },
          { t: "Let him sleep it off", ok: false, harm: 20, why: "Wernicke's is an emergency and can become permanent." }
        ] },
      { type: "choose", tag: "Withdrawal fit", scene: "<p><b>On day 2 of admission</b> a drinker has a generalised fit lasting 2 minutes; no head injury, glucose normal.</p>", q: "What is right?", sec: "manage",
        teach: "A withdrawal seizure is treated with diazepam; no long-term antiepileptic is needed if it is purely withdrawal-related. Avoid phenytoin. CT head for head injury, a first fit with focal signs, or unexplained confusion.",
        options: [
          { t: "Diazepam, continue the withdrawal regimen, no long-term antiepileptic", ok: true, why: "Withdrawal fits respond to benzodiazepines, not to phenytoin.", ref: "Bhutan STG 2024 §10.2.2" },
          { t: "Phenytoin loading and lifelong antiepileptic", ok: false, harm: 15, why: "Phenytoin does not work for withdrawal fits and is avoided." },
          { t: "Give him alcohol to stop the fits", ok: false, harm: 15, why: "Alcohol is not a treatment; diazepam is." },
          { t: "Stop the diazepam: it caused the fit", ok: false, harm: 20, why: "The fit came from withdrawal; stopping diazepam makes it worse." }
        ] }
    ],
    debrief: `<ul><li><b>Ask every adult</b> what, how much, how often; AUDIT (8–15 hazardous, 16–19 harmful, 20+ dependence). Ara can be 30–50% alcohol.</li>
      <li><b>Brief intervention</b> 5–10 min: 5As with personal feedback (GGT, BP, injuries); 5Rs if not ready. Respect, no shaming.</li>
      <li><b>Detox at home</b> only if mild, no past fits or DTs, sober supporter, review every 2–3 days; else admit. STG diazepam 15→10→5 mg TDS→5 mg at night, 2 days each.</li>
      <li><b>Thiamine before glucose</b>; Wernicke's: 500 mg IV 8-hourly. Withdrawal fit: diazepam, no phenytoin.</li>
      <li>Follow up with PEMA, family and AA.</li></ul>`
  });
})();
