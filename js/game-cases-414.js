/* Clinical Quest cases, set 414 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — chronic and neglected
   conditions (batch 3, set 4). A district that stopped looking for leprosy, a monastic-school scabies outbreak
   treated one boy at a time, a kala-azar case lost to months of antimalarials, a gout clinic that never titrates
   allopurinol, and a thyroid clinic that starts full-dose thyroxine in cardiac patients and gives no carbimazole
   warnings. Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Leprosy ===================== */
  add({
    id: "hod-leprosy-cluster-sensation-mdt-reaction-contacts", chapter: "leprosy", chapterTitle: "Leprosy (Hansen disease) — all ages",
    title: "Eliminated, so not looked for", teaser: "Bhutan was certified as having eliminated leprosy as a public-health problem in 1997, and your district stopped looking. Now a farmer with claw hands and painless burns is diagnosed after years of 'fungal infection' creams, his wife and son have pale numb patches, and a patient on MDT with a type 1 reaction had MDT stopped.", specialty: "Dermatology / Public health / Leadership", hue: 30, level: 3, diff: 5, band: 7,
    badge: "Test Sensation in Every Patch", diagnosis: "Late leprosy detection and mismanaged reaction",
    patient: "A district's leprosy surveillance", setting: "District hospital and BHUs",
    vitals: { "Years misdiagnosed": "several", "Disability at diagnosis": "claw hands", "Household cases": "2", "MDT stopped in reaction": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Each missed year adds permanent nerve damage and transmission." },
    objectives: [
      { t: "Suspect and examine", stages: [3, 4] },
      { t: "Classify and treat", stages: [5, 6] },
      { t: "Reactions", stages: [7] }
    ],
    pitfalls: [
      { id: "miss", t: "Not testing sensation or assuming elimination." },
      { id: "mdt", t: "Stopping MDT or skipping contacts." }
    ],
    intro: "<p><b>Leprosy found late</b> after years of fungal creams, with household cases and an MDT stopped in a reaction.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The farmer", a: "<b>Pale patches treated with antifungal cream for years; never tested for sensation; now claw fingers and painless burns.</b>", k: "key", min: 1, why: "Not testing sensation misses leprosy for years.", sec: "pearls" },
        { t: "The reaction", a: "<b>Painful swelling of patches and sudden foot drop on MDT; MDT stopped.</b>", k: "key", min: 1, why: "Continue MDT and treat the reaction with steroids.", sec: "scenarios" }
      ] },
      { type: "exam", q: "BHU visit.", hint: "Each step takes about 1 minute.", items: [
        { t: "Skin assessments", a: "<b>No cotton-wisp testing; nerves not palpated.</b>", k: "key", min: 1, why: "Light touch in patches and palpating ulnar and peroneal nerves find leprosy.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Recent cases", tier: 1, tat: 60, a: "<b>Clusters with disability at diagnosis — late detection.</b>", k: "key", why: "Elimination doesn't mean no cases.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Suspect", q: "What should every BHU do with a pale patch?", sec: "glance",
        teach: "Suspect: pale or red patch, plaque or shiny nodules with reduced sensation; tender thick nerves; weakness; painless ulcers. Light touch (cotton wisp) and pin in the patch; feel ulnar and common peroneal nerves; test small hand muscles, wrist and foot drop.",
        options: [
          { t: "Test light touch with a cotton wisp in every hypopigmented patch and feel the ulnar and peroneal nerves", ok: true, why: "Numb patches and thick nerves identify leprosy early.", ref: "STG; leprosy chapter" },
          { t: "Antifungal cream for all pale patches", ok: false, harm: 15, pit: "miss", why: "Leprosy is missed for years." },
          { t: "Leprosy is eliminated — don't consider it", ok: false, harm: 20, pit: "miss", why: "Late detection and disability." },
          { t: "Only consider leprosy with deformity", ok: false, harm: 20, pit: "miss", why: "Too late; damage is permanent." }
        ] },
      { type: "choose", tag: "Classify", q: "Classification and diagnosis?", sec: "glance",
        teach: "PB: up to 5 lesions, smear negative. MB: 6 or more lesions, nerve involvement or positive smear. STG: refer suspected cases for slit-skin smear (ear lobe, forehead, two active patches).",
        options: [
          { t: "PB up to 5 lesions and smear negative; MB 6 or more, nerve involvement or positive smear — refer for slit-skin smear", ok: true, why: "Classification decides MDT length.", ref: "WHO; STG" },
          { t: "Classify by patient age", ok: false, harm: 10, pit: "miss", why: "Classification is by lesions, nerves and smear." },
          { t: "Biopsy every patch before thinking leprosy", ok: false, harm: 10, pit: "miss", why: "Clinical signs and smear come first." },
          { t: "No classification needed", ok: false, harm: 10, pit: "mdt", why: "PB and MB need different durations." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Treatment and contacts — select all.", sec: "glance",
        teach: "MDT blister packs: PB 6 months, MB 12 months — rifampicin monthly (supervised) + daily dapsone and clofazimine. Trace household and community contacts. Treatment cures infection but doesn't reverse nerve damage; self-care for neuropathic hands and feet.",
        options: [
          { t: "MDT blister packs — PB 6 months, MB 12 months — with supervised monthly rifampicin", ok: true, why: "MDT blister packs cure the infection.", ref: "WHO; leprosy chapter" },
          { t: "Examine all household and community contacts", ok: true, why: "Finds the wife and son early.", ref: "STG" },
          { t: "Teach self-care for numb hands and feet", ok: true, why: "Prevents burns and ulcers.", ref: "leprosy chapter" },
          { t: "Treat only the farmer", ok: false, harm: 15, pit: "mdt", why: "Contacts remain undiagnosed." }
        ] },
      { type: "choose", tag: "Family", q: "The farmer's wife has 3 pale patches she cannot feel.", sec: "scenarios",
        teach: "Farmer with 3 pale patches, can't feel cotton wool: probable PB leprosy — refer for smear; MDT 6 months; examine family.",
        options: [
          { t: "Probable paucibacillary leprosy — refer for smear and start MDT for 6 months", ok: true, why: "Early treatment prevents disability.", ref: "leprosy chapter" },
          { t: "Antifungal cream", ok: false, harm: 15, pit: "miss", why: "Antifungal cream misses leprosy." },
          { t: "Wait to see if they spread", ok: false, harm: 15, pit: "miss", why: "Nerve damage accumulates." },
          { t: "12 months MB treatment without classification", ok: false, harm: 5, pit: "mdt", why: "Classify before choosing MDT length." }
        ] },
      { type: "choose", tag: "Reaction", q: "Painful swollen patches and sudden foot drop on MDT.", sec: "scenarios",
        teach: "Type 1 reaction: continue MDT, steroids, urgent referral. Stopping MDT during a reaction: infection persists.",
        options: [
          { t: "Type 1 reaction — continue MDT, start steroids and refer urgently", ok: true, why: "Steroids save the nerve; MDT continues.", ref: "WHO; leprosy chapter" },
          { t: "Stop MDT", ok: false, harm: 20, pit: "mdt", why: "Stopping MDT lets infection persist." },
          { t: "Antibiotics for cellulitis", ok: false, harm: 15, pit: "miss", why: "Treating as cellulitis misses the reaction." },
          { t: "Wait and review in a month", ok: false, harm: 20, pit: "mdt", why: "Nerve damage becomes permanent." }
        ] }
    ],
    debrief: `<ul><li><b>Cotton-wisp test in every pale patch</b>; feel ulnar and peroneal nerves; elimination ≠ no cases.</li>
      <li>PB ≤5 lesions, smear negative; MB ≥6, nerve or smear positive; refer for slit-skin smear.</li>
      <li>MDT: PB 6 months, MB 12 months; supervised rifampicin; <b>examine all contacts</b>; self-care.</li>
      <li>Type 1 reaction: <b>continue MDT</b>, steroids, urgent referral.</li></ul>`
  });

  /* ===================== 2. Scabies ===================== */
  add({
    id: "hod-scabies-monastery-same-night-day8-neck-toes", chapter: "scabies-adult", chapterTitle: "Scabies — Adults & Children",
    title: "One monk at a time", teaser: "A monastic school with 120 boys has had itching for three months. The BHU treats each boy who complains with permethrin on the itchy areas only, no second dose, steroid cream for the worst, and nobody treats the teachers or cooks. One boy now has thick crusts with little itch.", specialty: "Dermatology / Public health / Leadership", hue: 25, level: 3, diff: 5, band: 7,
    badge: "Whole Household, Same Night", diagnosis: "Scabies outbreak control failure",
    patient: "A monastic school outbreak", setting: "Monastic school and BHU",
    vitals: { "Boys itching": "most", "Mass treatment": "none", "Second dose": "never", "Crusted case": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Each untreated contact re-infests the rest." },
    objectives: [
      { t: "Diagnose and treat properly", stages: [3, 4] },
      { t: "Mass treatment", stages: [5] },
      { t: "Crusted scabies and after", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "partial", t: "Partial treatment of people or skin." },
      { id: "steroid", t: "Steroids alone or missing crusted scabies." }
    ],
    intro: "<p><b>A monastic-school scabies outbreak</b> treated one boy at a time.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "How was it treated?", a: "<b>Permethrin to itchy areas of boys who complained; no repeat; staff untreated.</b>", k: "key", min: 1, why: "Most failures are a missed contact or second dose.", sec: "glance" },
        { t: "The boy with crusts", a: "<b>Thick crusts on hands, little itch; on steroid cream for weeks.</b>", k: "key", min: 1, why: "Steroid alone lets mites multiply; may become crusted.", sec: "pearls" }
      ] },
      { type: "exam", q: "Visit the school.", hint: "Each step takes about 1 minute.", items: [
        { t: "Living conditions", a: "<b>Shared bedding in winter; 120 boys plus 15 staff.</b>", k: "key", min: 1, why: "Outbreaks are common in crowded monastic schools in winter.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Supplies", tier: 1, tat: 60, a: "<b>Permethrin at PHC; ivermectin not on NEML.</b>", k: "key", why: "Plan quantities and referral.", sec: "glance" }
      ] },
      { type: "choose", tag: "Treat", q: "How should permethrin be applied?", sec: "glance",
        teach: "Permethrin 5% neck to toes (whole body in infants and elderly), overnight, repeat on day 8. Babies under 2 months: sulphur 5–6% daily 3 nights. Only itchy areas: mites survive elsewhere.",
        options: [
          { t: "Permethrin 5% from neck to toes overnight, repeated on day 8", ok: true, why: "Covers all mites and kills newly hatched ones.", ref: "STG §16.1.4.1" },
          { t: "Only on itchy areas", ok: false, harm: 15, pit: "partial", why: "Mites elsewhere on the body survive." },
          { t: "One application only", ok: false, harm: 15, pit: "partial", why: "Without a second dose, eggs hatch." },
          { t: "Steroid cream", ok: false, harm: 15, pit: "steroid", why: "Steroid alone lets mites multiply." }
        ] },
      { type: "choose", tag: "Who", q: "Who gets treated?", sec: "glance",
        teach: "All household and close contacts, same night, even without itch. Wash clothes and bedding.",
        options: [
          { t: "Everyone — all boys, teachers and cooks — on the same night, with bedding and clothes washed", ok: true, why: "Untreated contacts re-infest the group.", ref: "STG" },
          { t: "Only boys who itch", ok: false, harm: 20, pit: "partial", why: "Re-infestation from untreated contacts." },
          { t: "Treat over several weeks, a dormitory at a time", ok: false, harm: 15, pit: "partial", why: "Treated boys are re-infested." },
          { t: "Staff don't need treatment", ok: false, harm: 15, pit: "partial", why: "Staff are close contacts too." }
        ] },
      { type: "choose", tag: "Mass plan", multi: true, q: "Mass treatment plan — select all.", sec: "scenarios",
        teach: "Plan quantities; supply from PHC; partial treatment fails. Re-infestation at 6 weeks: re-treat everyone. Itch 2–4 weeks after cure: cetirizine and emollients.",
        options: [
          { t: "Calculate enough permethrin for 135 people twice", ok: true, why: "Partial mass treatment fails.", ref: "scabies-adult chapter" },
          { t: "Book day 8 for the second application for everyone", ok: true, why: "The day 8 dose kills hatched eggs.", ref: "scabies-adult chapter" },
          { t: "Warn that itch lasts 2–4 weeks; cetirizine and emollients", ok: true, why: "Avoids needless re-treatment.", ref: "scabies-adult chapter" },
          { t: "Treat only until supplies run out", ok: false, harm: 15, pit: "partial", why: "Partial mass treatment fails." }
        ] },
      { type: "choose", tag: "Crusted", q: "Thick crusts with little itch.", sec: "glance",
        teach: "Crusted scabies: permethrin + oral ivermectin; isolate; refer. Ivermectin not on NEML.",
        options: [
          { t: "Crusted scabies — isolate, permethrin, and refer for oral ivermectin", ok: true, why: "Crusted scabies is highly infectious.", ref: "scabies-adult chapter" },
          { t: "More steroid cream", ok: false, harm: 20, pit: "steroid", why: "Steroid alone lets mites multiply." },
          { t: "Treat as eczema", ok: false, harm: 15, pit: "steroid", why: "Calling it eczema misses crusted scabies." },
          { t: "Leave in the dormitory", ok: false, harm: 15, pit: "partial", why: "Left in the dormitory, it keeps spreading." }
        ] },
      { type: "choose", tag: "After", q: "Itching 2 weeks later, no new burrows.", sec: "scenarios",
        teach: "Normal post-scabies itch if no new burrows; antihistamine, emollient. Itching again at 6 weeks: re-infestation from untreated contact — re-treat everyone.",
        options: [
          { t: "Normal post-scabies itch — antihistamine and emollient", ok: true, why: "Itch persists 2–4 weeks after cure.", ref: "scabies-adult chapter" },
          { t: "Re-treat everyone at once", ok: false, harm: 5, why: "Not needed without new burrows." },
          { t: "Steroid cream", ok: false, harm: 10, pit: "steroid", why: "Not needed and masks re-infestation." },
          { t: "Declare treatment failure", ok: false, harm: 10, why: "Post-scabies itch is expected." }
        ] }
    ],
    debrief: `<ul><li>Permethrin 5% <b>neck to toes, overnight, repeat day 8</b>.</li>
      <li><b>Everyone, same night</b> — boys, teachers, cooks; wash bedding.</li>
      <li>Plan quantities; expect 2–4 weeks of itch.</li>
      <li>Crusted: isolate, permethrin, refer for ivermectin; no steroid alone.</li></ul>`
  });

  /* ===================== 3. Kala-azar ===================== */
  add({
    id: "hod-kala-azar-rk39-lamb-10mgkg-pregnancy-notify", chapter: "kala-azar", chapterTitle: "Kala-azar (visceral leishmaniasis) — all ages",
    title: "Months of antimalarials", teaser: "A 30 kg boy with fever for 3 months and a 6 cm spleen received four courses of antimalarials and two of antibiotics before anyone tested rK39. It was positive. Your review also finds a young woman started on miltefosine without a pregnancy test, no HIV tests, and the case not notified.", specialty: "Infectious diseases / Public health / Leadership", hue: 60, level: 3, diff: 5, band: 7,
    badge: "Fever, Spleen, rK39", diagnosis: "Delayed kala-azar diagnosis and unsafe treatment",
    patient: "A hospital's approach to prolonged fever with splenomegaly", setting: "Regional referral hospital",
    vitals: { "Antimalarial courses": "4", "Time to rK39": "3 months", "Miltefosine without pregnancy test": "1", "Notified": "no" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Kala-azar is fatal without treatment and curable with one infusion." },
    objectives: [
      { t: "Suspect and test", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Programme duties", stages: [7] }
    ],
    pitfalls: [
      { id: "miss", t: "Repeated antimalarials or wrong use of rK39." },
      { id: "drug", t: "Miltefosine in possible pregnancy or no HIV test." }
    ],
    intro: "<p><b>Kala-azar missed</b> for 3 months of antimalarials; miltefosine without a pregnancy test.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The boy", a: "<b>Fever 3 months, spleen 6 cm, pancytopenia, malaria negative; four antimalarial courses.</b>", k: "key", min: 1, why: "Think kala-azar: fever over 2 weeks, big spleen, malaria and TB excluded.", sec: "glance" },
        { t: "The young woman", a: "<b>rK39 positive; miltefosine started; pregnancy test never done.</b>", k: "key", min: 1, why: "Miltefosine is teratogenic.", sec: "pearls" }
      ] },
      { type: "exam", q: "Lab check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Tests available", a: "<b>rK39 available at all hospital levels; ELISA/PCR at RCDC.</b>", k: "key", min: 1, why: "The test exists; it wasn't used.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "National cases", tier: 1, tat: 60, a: "<b>54 cases in 14 districts, 1994–2022.</b>", k: "key", why: "Rare, so easily missed.", sec: "glance" }
      ] },
      { type: "choose", tag: "Suspect", q: "Fever 3 weeks, spleen 6 cm, pancytopenia, malaria negative.", sec: "scenarios",
        teach: "Suspect: fever for weeks, weight loss, large spleen, pallor, darkening skin. rK39 test; HIV test; refer if positive. Repeated antimalarials for splenomegaly with fever lose months.",
        options: [
          { t: "rK39 test and HIV test; refer if positive", ok: true, why: "Early testing avoids months lost.", ref: "kala-azar chapter" },
          { t: "Another antimalarial course", ok: false, harm: 20, pit: "miss", why: "More antimalarials mean months lost." },
          { t: "Broad antibiotics for a month", ok: false, harm: 15, pit: "miss", why: "Months of antibiotics delay diagnosis." },
          { t: "Reassure and review in 3 months", ok: false, harm: 20, pit: "miss", why: "Kala-azar is fatal untreated." }
        ] },
      { type: "choose", tag: "rK39", q: "Using rK39 correctly?", sec: "pearls",
        teach: "rK39 stays positive for years — don't use for relapse; use parasitology (LD bodies in marrow or spleen). Hypopigmented macules a year after cure: PKDL — refer.",
        options: [
          { t: "Use rK39 for first diagnosis; use parasitology for suspected relapse", ok: true, why: "rK39 stays positive for years.", ref: "kala-azar chapter" },
          { t: "Diagnose relapse by rK39", ok: false, harm: 15, pit: "miss", why: "It stays positive after cure." },
          { t: "rK39 negative excludes everything", ok: false, harm: 10, pit: "miss", why: "Use marrow or ELISA/PCR if suspicion remains." },
          { t: "Ignore skin macules after cure", ok: false, harm: 10, pit: "miss", why: "Post-cure macules may be PKDL." }
        ] },
      { type: "choose", tag: "Treat", q: "rK39 positive, 30 kg, not pregnant.", sec: "glance",
        teach: "Liposomal amphotericin B single dose 10 mg/kg — 30 kg = 300 mg — first option in the Indian subcontinent; miltefosine or combinations as alternatives. LAmB on NEML (50 mg vial) for tertiary hospitals.",
        options: [
          { t: "Liposomal amphotericin B 300 mg (10 mg/kg) as a single infusion", ok: true, why: "One infusion cures most patients.", ref: "WHO; kala-azar chapter" },
          { t: "3,000 mg", ok: false, harm: 25, pit: "drug", why: "That is tenfold the 300 mg LAmB dose." },
          { t: "30 mg", ok: false, harm: 20, pit: "drug", why: "One-tenth of the dose — treatment fails." },
          { t: "Antimalarials", ok: false, harm: 20, pit: "miss", why: "Antimalarials don't treat kala-azar." }
        ] },
      { type: "choose", tag: "Women", multi: true, q: "Safety — select all.", sec: "pearls",
        teach: "Miltefosine in a woman who may be pregnant: teratogenic — pregnancy test; contraception. Pregnancy positive: LAmB, not miltefosine. HIV testing for everyone: different regimen and relapse risk.",
        options: [
          { t: "Pregnancy test before miltefosine, with contraception", ok: true, why: "Miltefosine is teratogenic.", ref: "kala-azar chapter" },
          { t: "Pregnant women get liposomal amphotericin B, not miltefosine", ok: true, why: "Safe effective alternative.", ref: "kala-azar chapter" },
          { t: "HIV test for every patient", ok: true, why: "Changes regimen and relapse risk.", ref: "kala-azar chapter" },
          { t: "Miltefosine without a pregnancy test", ok: false, harm: 25, pit: "drug", why: "This was the error in the audit." }
        ] },
      { type: "choose", tag: "Report", q: "Programme duty?", sec: "glance",
        teach: "Notifiable; regional elimination programme; spray and bed nets for the household. Refer suspected cases to JDWNRH or RRH. National leishmaniasis guideline 2023.",
        options: [
          { t: "Notify, and arrange household spraying and bed nets as part of elimination", ok: true, why: "Vector control prevents further cases.", ref: "kala-azar chapter" },
          { t: "No need to notify a rare disease", ok: false, harm: 15, pit: "miss", why: "Notification drives elimination." },
          { t: "Treat the patient only", ok: false, harm: 10, why: "Household vector control is part of control." },
          { t: "Notify only if the patient dies", ok: false, harm: 15, pit: "miss", why: "Every kala-azar case must be notified." }
        ] }
    ],
    debrief: `<ul><li>Fever >2 weeks + big spleen, malaria/TB excluded → <b>rK39</b> + HIV test.</li>
      <li>rK39 stays positive — parasitology for relapse.</li>
      <li><b>LAmB 10 mg/kg single dose</b> (30 kg = 300 mg).</li>
      <li>Pregnancy test before miltefosine; LAmB in pregnancy; notify; spray and nets.</li></ul>`
  });

  /* ===================== 4. Gout ===================== */
  add({
    id: "hod-gout-clinic-allopurinol-titrate-6-continue-flare", chapter: "gout-adult", chapterTitle: "Gout — Adults",
    title: "Stuck on 100 mg", teaser: "Your medical OPD's gout patients keep returning with flares. Allopurinol is started at 300 mg during flares, stopped during the next flare, and never titrated beyond 100–300 mg; urate is rarely rechecked; nobody gives flare prophylaxis; and many patients are on hydrochlorothiazide and drinking ara.", specialty: "Rheumatology / Medicine / Leadership", hue: 15, level: 3, diff: 5, band: 7,
    badge: "Urate Under Six", diagnosis: "Gout management failures",
    patient: "A medical OPD's gout care", setting: "District hospital",
    vitals: { "Allopurinol stopped in flares": "common", "Titrated to target": "rarely", "Urate rechecked": "rarely", "Prophylaxis": "none" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Untreated hyperuricaemia causes repeated flares, tophi and erosions." },
    objectives: [
      { t: "Treat flares", stages: [3] },
      { t: "Urate-lowering therapy", stages: [4, 5] },
      { t: "Triggers", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "stop", t: "Stopping or starting allopurinol wrongly." },
      { id: "target", t: "Not treating to target or no prophylaxis." }
    ],
    intro: "<p><b>A gout clinic</b> stuck on low-dose allopurinol and stopping it in flares.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Allopurinol practice", a: "<b>Started at 300 mg during flares; stopped at the next flare; never increased.</b>", k: "key", min: 1, why: "Start low, continue through flares, and titrate to target.", sec: "pearls" },
        { t: "Triggers", a: "<b>Many on hydrochlorothiazide; drinking ara and beer.</b>", k: "key", min: 1, why: "Avoid trigger drugs; alcohol is a common trigger.", sec: "glance" }
      ] },
      { type: "exam", q: "Clinic check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Patients", a: "<b>Several with tophi and recurrent flares on allopurinol 100 mg.</b>", k: "key", min: 1, why: "Never titrating beyond 100–300 mg leaves flares persisting.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Urate levels on treatment", tier: 1, tat: 60, a: "<b>Rarely measured; most above 6 mg/dL when checked.</b>", k: "key", why: "Treat to urate under 6 mg/dL.", sec: "glance" }
      ] },
      { type: "choose", tag: "Flare", q: "Acute flare treatment?", sec: "glance",
        teach: "Ibuprofen 400–800 mg three times daily, or prednisolone 30–40 mg daily for 5 days; ice and rest. Colchicine not on NEML. Flare on allopurinol: continue allopurinol.",
        options: [
          { t: "Ibuprofen 400–800 mg three times daily or prednisolone 30–40 mg for 5 days, continuing any allopurinol", ok: true, why: "Treats the flare without rebound.", ref: "gout-adult chapter" },
          { t: "Stop allopurinol during the flare", ok: false, harm: 15, pit: "stop", why: "Stopping allopurinol causes rebound flares." },
          { t: "Prednisolone 300–400 mg", ok: false, harm: 25, why: "Tenfold the 30–40 mg dose." },
          { t: "Start allopurinol 300 mg now", ok: false, harm: 15, pit: "stop", why: "High starting dose causes hypersensitivity and flares." }
        ] },
      { type: "choose", tag: "Start", q: "Who needs allopurinol, and how is it started?", sec: "glance",
        teach: "Allopurinol if 2+ flares a year, tophi, erosions, urate stones. Start 100 mg daily (50 mg in CKD); increase every 2–4 weeks to urate under 6 mg/dL. Prophylaxis: low-dose NSAID or prednisolone 3–6 months when starting.",
        options: [
          { t: "Two or more flares a year, tophi, erosions or stones: start 100 mg (50 mg in CKD) with 3–6 months of NSAID or prednisolone prophylaxis", ok: true, why: "Start low with cover to avoid flares and hypersensitivity.", ref: "gout-adult chapter" },
          { t: "300 mg for everyone after one flare", ok: false, harm: 15, pit: "stop", why: "Hypersensitivity and flares." },
          { t: "No prophylaxis", ok: false, harm: 10, pit: "target", why: "Flares are common when starting." },
          { t: "Only after tophi appear", ok: false, harm: 10, pit: "target", why: "Recurrent flares already justify it." }
        ] },
      { type: "choose", tag: "Titrate", q: "Urate 8.2 mg/dL on allopurinol 300 mg.", sec: "scenarios",
        teach: "Increase in 100 mg steps every 2–4 weeks (max 900 mg) to urate under 6 mg/dL.",
        options: [
          { t: "Increase by 100 mg every 2–4 weeks, up to 900 mg, until urate is under 6 mg/dL", ok: true, why: "Treating to target stops flares.", ref: "gout-adult chapter" },
          { t: "Stay at 300 mg", ok: false, harm: 15, pit: "target", why: "Staying at 300 mg leaves persistent flares." },
          { t: "Jump to 900 mg", ok: false, harm: 15, pit: "stop", why: "Titrate allopurinol in 100 mg steps." },
          { t: "Stop — it isn't working", ok: false, harm: 15, pit: "stop", why: "Allopurinol needs a higher dose, not stopping." }
        ] },
      { type: "choose", tag: "Triggers", multi: true, q: "Lifestyle and triggers — select all.", sec: "glance",
        teach: "STG: rest, pain relief, plenty of water, healthy weight, avoid trigger drugs such as hydrochlorothiazide. Alcohol (ara, beer) is a common trigger.",
        options: [
          { t: "Review hydrochlorothiazide and switch where possible", ok: true, why: "Thiazide diuretics raise urate.", ref: "STG §13.8" },
          { t: "Reduce alcohol, including ara and beer", ok: true, why: "Alcohol is a common gout trigger.", ref: "gout-adult chapter" },
          { t: "Plenty of water and a healthy weight", ok: true, why: "Water and weight loss lower flare risk.", ref: "STG §13.8" },
          { t: "Diet alone instead of allopurinol for tophaceous gout", ok: false, harm: 15, pit: "target", why: "Tophi need urate-lowering drugs." }
        ] },
      { type: "choose", tag: "System", q: "Clinic system fix?", sec: "glance",
        teach: "Treat to target; urate rechecks every 2–4 weeks during titration; continue allopurinol through flares; allopurinol 100 mg on NEML (NRH/RRH/DH).",
        options: [
          { t: "A treat-to-target protocol with urate checks every 2–4 weeks during titration and a 'never stop in a flare' rule", ok: true, why: "Structure ends the cycle of flares.", ref: "gout-adult chapter" },
          { t: "Annual urate check only", ok: false, harm: 10, pit: "target", why: "Annual checks are too slow for titration." },
          { t: "Prescribe allopurinol only during flares", ok: false, harm: 15, pit: "stop", why: "Flare-only allopurinol causes rebound flares." },
          { t: "Refer all gout to Thimphu", ok: false, harm: 5, why: "District hospitals can manage gout with allopurinol." }
        ] }
    ],
    debrief: `<ul><li>Flare: <b>ibuprofen 400–800 mg TDS or prednisolone 30–40 mg × 5 days</b>; <b>continue allopurinol</b>.</li>
      <li>Allopurinol if ≥2 flares/year, tophi, erosions, stones: <b>start 100 mg</b> (50 in CKD) with 3–6 months' prophylaxis.</li>
      <li>Increase 100 mg every 2–4 weeks (max 900) to <b>urate <6 mg/dL</b>.</li>
      <li>Stop thiazides where possible; reduce ara/beer; water; weight.</li></ul>`
  });

  /* ===================== 5. Thyroid ===================== */
  add({
    id: "hod-thyroid-clinic-25mcg-elderly-agranulocytosis-pregnancy", chapter: "thyroid-adult", chapterTitle: "Thyroid Disease: Hypothyroidism & Hyperthyroidism — Adults",
    title: "No warning about the sore throat", teaser: "A woman on carbimazole developed sore throat and fever, kept taking it, and died of neutropenic sepsis — she had never been warned. Your thyroid clinic also starts 100 µg thyroxine in elderly cardiac patients (one had an MI), rechecks TSH after 2 weeks, keeps pregnant women on pre-pregnancy doses, and never checks TSH in new AF.", specialty: "Endocrinology / Leadership", hue: 300, level: 3, diff: 5, band: 7,
    badge: "Sore Throat on Carbimazole", diagnosis: "Thyroid clinic safety failures",
    patient: "A thyroid clinic", setting: "Regional referral hospital",
    vitals: { "Agranulocytosis death": "1", "Full-dose thyroxine in elderly cardiac": "1 MI", "TSH at 2 weeks": "routine", "Pregnancy dose increase": "none" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Thyroid drugs are safe only with the right doses and warnings." },
    objectives: [
      { t: "Hypothyroidism", stages: [3, 4] },
      { t: "Graves' and carbimazole safety", stages: [5, 6] },
      { t: "Pregnancy and AF", stages: [7] }
    ],
    pitfalls: [
      { id: "dose", t: "Wrong thyroxine dose or timing." },
      { id: "warn", t: "No agranulocytosis advice or missed pregnancy changes." }
    ],
    intro: "<p><b>A thyroid clinic</b> with a carbimazole agranulocytosis death and full-dose thyroxine in cardiac patients.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The carbimazole death", a: "<b>Sore throat and fever for 4 days; continued carbimazole; neutrophils 0.1; died of sepsis.</b>", k: "key", min: 1, why: "Every patient must be told: sore throat or fever → stop and get a blood count.", sec: "glance" },
        { t: "The MI", a: "<b>78-year-old with angina started on 100 µg thyroxine.</b>", k: "key", min: 1, why: "Start 25 µg in those 60+ or with heart disease.", sec: "pearls" }
      ] },
      { type: "exam", q: "Clinic check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Practice", a: "<b>TSH rechecked at 2 weeks; iron taken with thyroxine; no TSH in new AF.</b>", k: "key", min: 1, why: "Wait 6–8 weeks; separate iron by 4 hours; check TSH in AF.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "NEML", tier: 1, tat: 60, a: "<b>Thyroxine 25 and 50 µg, carbimazole 5 mg, propranolol 40 mg; no PTU.</b>", k: "key", why: "Shapes regimens and pregnancy plans.", sec: "glance" }
      ] },
      { type: "choose", tag: "Thyroxine", q: "Starting thyroxine in a 60 kg 45-year-old versus a 78-year-old with angina?", sec: "glance",
        teach: "Thyroxine 1.6 µg/kg/day — 60 kg ≈ 100 µg; 25 µg if 60+ or heart disease. Recheck TSH at 6–8 weeks (not before 6). Hydrocortisone before thyroxine if adrenal or pituitary failure possible.",
        options: [
          { t: "About 100 µg (1.6 µg/kg) for the 45-year-old; 25 µg for the 78-year-old with angina; TSH at 6–8 weeks", ok: true, why: "Full doses in elderly cardiac patients cause angina, AF and MI.", ref: "thyroid-adult chapter" },
          { t: "100 µg for both", ok: false, harm: 20, pit: "dose", why: "Full-dose thyroxine caused the MI." },
          { t: "1,000 µg for the 45-year-old", ok: false, harm: 25, pit: "dose", why: "That is tenfold the 100 µg dose." },
          { t: "Recheck TSH at 2 weeks and adjust", ok: false, harm: 10, pit: "dose", why: "Thyroxine takes 6 weeks to settle." }
        ] },
      { type: "choose", tag: "Absorption", multi: true, q: "Thyroxine practicalities — select all.", sec: "scenarios",
        teach: "Iron or calcium: separate from thyroxine by 4 hours. Amiodarone and lithium: TFTs every 6 months. Check TSH in anaemia, high cholesterol, infertility, new AF, weight loss.",
        options: [
          { t: "Separate iron or calcium from thyroxine by 4 hours", ok: true, why: "Iron and calcium block absorption.", ref: "thyroid-adult chapter" },
          { t: "TFTs every 6 months on amiodarone or lithium", ok: true, why: "Both cause thyroid disease.", ref: "thyroid-adult chapter" },
          { t: "Hydrocortisone before thyroxine if adrenal or pituitary failure is possible", ok: true, why: "Hydrocortisone first prevents adrenal crisis.", ref: "thyroid-adult chapter" },
          { t: "Take thyroxine with iron tablets", ok: false, harm: 10, pit: "dose", why: "Iron with thyroxine causes poor absorption." }
        ] },
      { type: "choose", tag: "Graves", q: "Graves' disease treatment?", sec: "glance",
        teach: "Carbimazole 20–40 mg daily, then 5–15 mg for 12–18 months; propranolol for symptoms. STG lists 15–60 mg. Carbimazole for thyroiditis: no benefit — confirm cause; beta-blocker only.",
        options: [
          { t: "Carbimazole 20–40 mg daily then 5–15 mg for 12–18 months, propranolol for symptoms, after confirming Graves' (not thyroiditis)", ok: true, why: "Treats the cause; thyroiditis needs only a beta-blocker.", ref: "thyroid-adult chapter" },
          { t: "Carbimazole for thyroiditis", ok: false, harm: 15, pit: "warn", why: "No benefit; causes hypothyroidism." },
          { t: "Carbimazole 200–400 mg", ok: false, harm: 25, pit: "warn", why: "That is tenfold the 20–40 mg dose." },
          { t: "Propranolol alone for Graves' long term", ok: false, harm: 10, why: "Controls symptoms but not the disease." }
        ] },
      { type: "choose", tag: "Warning", q: "What must every carbimazole patient be told?", sec: "glance",
        teach: "Sore throat or fever → stop and get a blood count (agranulocytosis). No agranulocytosis advice: fatal neutropenic sepsis — written and verbal advice.",
        options: [
          { t: "Sore throat, mouth ulcers or fever: stop carbimazole and get a blood count the same day — written and verbal", ok: true, why: "Agranulocytosis can kill within days.", ref: "MHRA; thyroid-adult chapter" },
          { t: "No warning needed — it's rare", ok: false, harm: 25, pit: "warn", why: "No warning led to the death." },
          { t: "Continue through sore throats", ok: false, harm: 25, pit: "warn", why: "Fatal neutropenic sepsis." },
          { t: "Verbal warning only at the first visit", ok: false, harm: 10, pit: "warn", why: "Written and verbal, repeated." }
        ] },
      { type: "choose", tag: "Pregnancy/AF", multi: true, q: "Pregnancy and AF — select all.", sec: "glance",
        teach: "Pregnancy: increase thyroxine by 25–30% at once at confirmation; avoid carbimazole in first trimester. Not increasing: miscarriage, impaired fetal brain. New AF: check TSH; anticoagulate by CHA₂DS₂-VASc. New goitre deserves investigation (salt iodisation).",
        options: [
          { t: "Increase thyroxine by 25–30% as soon as pregnancy is confirmed", ok: true, why: "Prevents miscarriage and impaired fetal brain development.", ref: "thyroid-adult chapter" },
          { t: "Avoid carbimazole in the first trimester", ok: true, why: "Carbimazole carries first-trimester teratogenic risk.", ref: "thyroid-adult chapter" },
          { t: "Check TSH in every new AF", ok: true, why: "Thyrotoxicosis is a reversible cause.", ref: "thyroid-adult chapter" },
          { t: "Keep the pre-pregnancy thyroxine dose", ok: false, harm: 20, pit: "warn", why: "Risks miscarriage and fetal brain impairment." }
        ] }
    ],
    debrief: `<ul><li>Thyroxine <b>1.6 µg/kg</b> (60 kg ≈ 100 µg); <b>25 µg if 60+ or cardiac</b>; TSH at 6–8 weeks; iron 4 h apart.</li>
      <li>Graves': carbimazole 20–40 mg then 5–15 mg × 12–18 months; not for thyroiditis.</li>
      <li><b>Every carbimazole patient: sore throat or fever → stop, blood count</b> (written + verbal).</li>
      <li>Pregnancy: thyroxine ↑25–30% at once; no carbimazole first trimester. TSH in new AF.</li></ul>`
  });
})();
