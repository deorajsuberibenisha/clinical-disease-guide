/* Clinical Quest cases, set 430 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — ENT, eye and skin
   (batch 4, set 10). Nosebleeds with heads tilted back and warfarin stopped, lime-splashed eyes examined before
   washing, eczema with tiny emollient tubes and potent steroids on faces, ringworm spread by steroid–antifungal
   creams, and sudden deafness called 'wax'. Every finding, threshold and dose is taken from the named chapter
   (js/pages/<chapter>.js); the STG's abrasion patching, routine pack antibiotics, unreadable griseofulvin paediatric
   dose and absent terbinafine are flagged. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Epistaxis ===================== */
  add({
    id: "hod-epistaxis-lean-forward-10min-cautery-pack-posterior", chapter: "epistaxis-adult", chapterTitle: "Epistaxis (Nosebleed) — Adults",
    title: "Heads tilted back", teaser: "In your ED's winter nosebleed season, staff tilt patients' heads back and pinch the bony bridge. A 78-year-old on warfarin bled down his throat despite an anterior pack for hours before anyone recognised a posterior bleed; warfarin is stopped for minor bleeds; and a junior cauterised both sides of a septum, causing a perforation.", specialty: "ENT / Emergency / Leadership", hue: 0, level: 3, diff: 5, band: 7,
    badge: "Lean Forward, Ten Minutes", diagnosis: "Epistaxis care failures",
    patient: "An emergency department", setting: "Regional referral hospital",
    vitals: { "Head tilted back": "routine", "Posterior bleed missed": "1", "Warfarin stopped for minor bleeds": "yes", "Septal perforation": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Posterior bleeds in older patients cause major blood loss." },
    objectives: [
      { t: "First aid and assessment", stages: [3, 4] },
      { t: "Cautery and packing", stages: [5, 6] },
      { t: "Posterior and anticoagulated", stages: [7] }
    ],
    pitfalls: [
      { id: "aid", t: "Wrong first aid or position." },
      { id: "esc", t: "Unsafe cautery, missed posterior bleed or stopping warfarin." }
    ],
    intro: "<p><b>Heads tilted back</b> and a posterior bleed missed for hours.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The posterior bleed", a: "<b>78, warfarin; bleeding down the throat despite anterior pack.</b>", k: "key", min: 1, why: "Posterior bleed: posterior pack or balloon, admit, ENT.", sec: "scenarios" },
        { t: "The perforation", a: "<b>Both sides of the septum cauterised together.</b>", k: "key", min: 1, why: "One side at a time.", sec: "pearls" }
      ] },
      { type: "exam", q: "First aid check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Technique", a: "<b>Head back; bony bridge pinched; checked every minute.</b>", k: "key", min: 1, why: "Lean forward, pinch soft nose, 10 minutes by the clock.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Supplies", tier: 1, tat: 60, a: "<b>Oxymetazoline, lignocaine 4%, petroleum jelly, mupirocin listed; silver nitrate not.</b>", k: "key", why: "Plan cautery alternatives.", sec: "drugs" }
      ] },
      { type: "choose", tag: "First aid", q: "Active anterior nosebleed.", sec: "glance",
        teach: "Sit up, lean forward, spit out blood, pinch the soft lower nose firmly for 10 minutes (STG; ≥5 min AAO-HNS). Tilting back hides bleeding and risks aspiration. Fainting: lie flat, legs up, continue pressure on the side.",
        options: [
          { t: "Sit up, lean forward and pinch the soft lower nose firmly for 10 minutes by the clock", ok: true, why: "Compresses Little's area and lets a clot form.", ref: "STG §14.5" },
          { t: "Tilt the head back", ok: false, harm: 15, pit: "aid", why: "Blood swallowed or aspirated." },
          { t: "Pinch the bony bridge", ok: false, harm: 10, pit: "aid", why: "Doesn't compress Little's area." },
          { t: "Pinch for 1 minute and check", ok: false, harm: 10, pit: "aid", why: "Releasing early stops clot forming." }
        ] },
      { type: "choose", tag: "Assess", multi: true, q: "Assessment — select all.", sec: "glance",
        teach: "Pulse, BP, blood loss, blood thinners, liver disease, bleeding elsewhere; anterior or posterior? Look in the throat.",
        options: [
          { t: "Pulse, BP and estimated blood loss", ok: true, why: "These detect hypovolaemic shock.", ref: "epistaxis-adult chapter" },
          { t: "Ask about anticoagulants, liver disease and bleeding elsewhere", ok: true, why: "Identifies bleeding risk.", ref: "AAO-HNS 2020" },
          { t: "Look in the throat for posterior bleeding", ok: true, why: "Anterior packs can't reach posterior bleeds.", ref: "epistaxis-adult chapter" },
          { t: "Skip BP in a nosebleed", ok: false, harm: 10, pit: "aid", why: "The STG asks for a BP reading." }
        ] },
      { type: "choose", tag: "Cautery", q: "Visible vessel on Little's area.", sec: "glance",
        teach: "Clear clots, good light; oxymetazoline or adrenaline-soaked cotton; lignocaine 4%; cauterise a visible vessel — one side at a time. No silver nitrate: pressure with vasoconstrictor cotton, then pack. Topical TXA not routine (NoPAC).",
        options: [
          { t: "Clear clots, apply oxymetazoline and lignocaine on cotton, then cauterise the vessel on one side only", ok: true, why: "Stops bleeding without perforation.", ref: "AAO-HNS 2020" },
          { t: "Cauterise both sides", ok: false, harm: 15, pit: "esc", why: "Bilateral cautery perforates the septum." },
          { t: "Topical tranexamic acid routinely", ok: false, harm: 5, pit: "esc", why: "NoPAC: no better than placebo." },
          { t: "Lignocaine 40% topical", ok: false, harm: 20, pit: "esc", why: "That is tenfold the 4% strength." }
        ] },
      { type: "choose", tag: "Pack", q: "Still bleeding after cautery.", sec: "glance",
        teach: "Anterior pack (Vaseline gauze, STG); resorbable pack if on blood thinners or bleeding disorder; STG gives antibiotics while pack is in and removes it within 2–3 days (evidence for routine antibiotics weak — flag; not needed for resorbable packs).",
        options: [
          { t: "Anterior Vaseline gauze pack (resorbable if anticoagulated), removed within 2–3 days, with antibiotics for non-resorbable packs per the STG (flag the weak evidence)", ok: true, why: "Controls anterior bleeding safely.", ref: "STG §14.5; AAO-HNS 2020" },
          { t: "Leave a pack in for 2 weeks", ok: false, harm: 15, pit: "esc", why: "Infection and toxic shock risk." },
          { t: "Discharge without packing", ok: false, harm: 15, pit: "esc", why: "Without packing, bleeding continues." },
          { t: "Antibiotics required for resorbable packs", ok: false, harm: 5, pit: "esc", why: "Not needed for resorbable packs." }
        ] },
      { type: "choose", tag: "Warfarin", q: "Posterior bleed; another on warfarin with a minor bleed; INR 6 with ongoing bleeding.", sec: "scenarios",
        teach: "Posterior: posterior pack or balloon, admit, ENT. Minor bleed on warfarin: local treatment first — don't stop warfarin (stroke risk). INR 6 with ongoing bleeding: pack, vitamin K, discuss reversal.",
        options: [
          { t: "Posterior pack or balloon with admission and ENT; local treatment without stopping warfarin for minor bleeds; pack and vitamin K with reversal discussion at INR 6", ok: true, why: "Matches treatment to bleeding and stroke risk.", ref: "AAO-HNS 2020" },
          { t: "Stop warfarin for every nosebleed", ok: false, harm: 15, pit: "esc", why: "Stopping warfarin risks stroke." },
          { t: "Re-pack the front repeatedly for posterior bleeding", ok: false, harm: 20, pit: "esc", why: "Anterior packs can't reach it." },
          { t: "Ignore INR 6 with ongoing bleeding", ok: false, harm: 20, pit: "esc", why: "Life-threatening bleeding." }
        ] }
    ],
    debrief: `<ul><li><b>Lean forward, pinch soft nose 10 minutes</b> by the clock.</li>
      <li>Assess pulse, BP, thinners; look in the throat.</li>
      <li>Vasoconstrictor + lignocaine; cauterise one side; Vaseline or resorbable pack (STG antibiotics — evidence weak, flagged).</li>
      <li>Posterior → balloon, admit, ENT; don't stop warfarin for minor bleeds.</li></ul>`
  });

  /* ===================== 2. Eye injury ===================== */
  add({
    id: "hod-eye-chemical-irrigate-15min-ph-open-globe-shield", chapter: "eye-injury", chapterTitle: "Eye injuries",
    title: "Vision checked before washing", teaser: "A farmer splashed with lime waited 20 minutes in your ED while staff checked visual acuity and found the ophthalmology form; the cornea was badly burned. Your review also finds a welder's 'abrasion' that was an intraocular foreign body, a child with a dart injury whose lids were forced open, every abrasion patched, and ibuprofen given for hyphaema.", specialty: "Ophthalmology / Emergency / Leadership", hue: 190, level: 3, diff: 5, band: 7,
    badge: "Irrigate Before Anything", diagnosis: "Eye injury care failures",
    patient: "An emergency department", setting: "Regional referral hospital",
    vitals: { "Irrigation delayed": "20 min", "IOFB missed": "1", "Open globe pressed": "1", "NSAID for hyphaema": "yes" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Minutes of delay cost sight in chemical and open-globe injuries." },
    objectives: [
      { t: "Chemical", stages: [3] },
      { t: "Open globe and foreign bodies", stages: [4, 5] },
      { t: "Abrasion and hyphaema", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "chem", t: "Delayed or inadequate irrigation." },
      { id: "globe", t: "Missing open globe or IOFB, or harmful treatment." }
    ],
    intro: "<p><b>A lime-burned eye</b> examined before washing.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The lime burn", a: "<b>Visual acuity and forms first; irrigation after 20 minutes.</b>", k: "key", min: 1, why: "Wash first — minutes of extra damage.", sec: "pearls" },
        { t: "The welder", a: "<b>Gritty eye, no goggles; treated as abrasion.</b>", k: "key", min: 1, why: "Suspect IOFB: shield, X-ray/CT, refer.", sec: "scenarios" }
      ] },
      { type: "exam", q: "ED check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Dart injury", a: "<b>Lids forced open; peaked pupil.</b>", k: "key", min: 1, why: "Pressing a ruptured eye extrudes contents — shield.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Common causes", tier: 1, tat: 60, a: "<b>Farm work, wood, stone carving, grinding, arrows and darts, lime and fertiliser, battery acid.</b>", k: "key", why: "Shapes prevention and readiness.", sec: "glance" }
      ] },
      { type: "choose", tag: "Chemical", q: "Lime splashed into the eye.", sec: "glance",
        teach: "Irrigate immediately — tap water, saline or Ringer's lactate — at least 15 minutes and until pH 7.0–7.5; sweep the fornices; lignocaine 4% drops help; no pad.",
        options: [
          { t: "Irrigate immediately with any clean fluid for at least 15 minutes until pH is 7.0–7.5, sweeping the fornices", ok: true, why: "Alkali keeps burning until washed out.", ref: "STG; AJGP 2022" },
          { t: "Check visual acuity first", ok: false, harm: 20, pit: "chem", why: "Delay adds minutes of extra damage." },
          { t: "Irrigate for 1–2 minutes", ok: false, harm: 20, pit: "chem", why: "Brief washing is inadequate for alkali." },
          { t: "Pad the eye", ok: false, harm: 10, pit: "chem", why: "Don't pad chemical injuries." }
        ] },
      { type: "choose", tag: "Open globe", q: "Child hit by a dart; peaked pupil.", sec: "scenarios",
        teach: "Open globe: shield, no pressure, no ointment, nil by mouth, anti-emetic (metoclopramide), antibiotic (ciprofloxacin; STG drug unreadable — flag), tetanus, same-day ophthalmology.",
        options: [
          { t: "Rigid shield without pressure, nil by mouth, anti-emetic, antibiotic, tetanus and same-day ophthalmology", ok: true, why: "Prevents extrusion and endophthalmitis.", ref: "STG; AJGP 2022" },
          { t: "Force the lids open to examine", ok: false, harm: 25, pit: "globe", why: "Forcing lids extrudes eye contents." },
          { t: "Chloramphenicol ointment into the eye", ok: false, harm: 15, pit: "globe", why: "No ointment in an open globe." },
          { t: "Eye pad with pressure", ok: false, harm: 20, pit: "globe", why: "Pressure extrudes contents." }
        ] },
      { type: "choose", tag: "IOFB", q: "Metal grinder with a gritty eye.", sec: "scenarios",
        teach: "Suspect intraocular foreign body: shield, X-ray/CT, refer — do not treat as simple abrasion (endophthalmitis).",
        options: [
          { t: "Suspect an intraocular foreign body — shield, X-ray or CT and refer", ok: true, why: "Retained metal causes endophthalmitis.", ref: "AJGP 2022" },
          { t: "Treat as abrasion", ok: false, harm: 20, pit: "globe", why: "Missed retained foreign body." },
          { t: "Reassure without imaging", ok: false, harm: 20, pit: "globe", why: "Retained metal risks endophthalmitis." },
          { t: "MRI first", ok: false, harm: 20, pit: "globe", why: "Metal fragments can move in MRI." }
        ] },
      { type: "choose", tag: "Abrasion", q: "Twig scratch, linear fluorescein defect, vision normal.", sec: "scenarios",
        teach: "Anaesthetic drop, remove FB, fluorescein, evert upper lid; chloramphenicol ointment; no pad (Cochrane: patching doesn't help, may slow healing; STG patches 24 h — flag); review in 1–3 days.",
        options: [
          { t: "Evert the lid, chloramphenicol ointment and no pad, with review in 1–3 days (flag the STG's patching)", ok: true, why: "Patching gives no benefit.", ref: "Cochrane 2016" },
          { t: "Pad every abrasion for 24 hours", ok: false, harm: 5, pit: "globe", why: "Patching may slow healing." },
          { t: "Give anaesthetic drops to take home", ok: false, harm: 15, pit: "globe", why: "Repeated use damages the cornea." },
          { t: "Skip lid eversion", ok: false, harm: 10, pit: "globe", why: "Misses a retained foreign body." }
        ] },
      { type: "choose", tag: "Hyphaema", q: "Football to the eye, half the anterior chamber filled with blood.", sec: "glance",
        teach: "Head up, shield, paracetamol only — no aspirin or NSAIDs (rebleeding) — cycloplegic and refer.",
        options: [
          { t: "Head up, shield, paracetamol only and referral", ok: true, why: "Avoiding NSAIDs prevents rebleeding.", ref: "STG" },
          { t: "Ibuprofen for pain", ok: false, harm: 15, pit: "globe", why: "Ibuprofen causes rebleeding." },
          { t: "Aspirin", ok: false, harm: 15, pit: "globe", why: "Aspirin causes rebleeding too." },
          { t: "Lie flat", ok: false, harm: 10, pit: "globe", why: "Head up lets blood settle." }
        ] }
    ],
    debrief: `<ul><li>Chemical: <b>irrigate first, ≥15 min, to pH 7.0–7.5</b>; no pad.</li>
      <li>Open globe: shield, no pressure or ointment, NBM, anti-emetic, antibiotic, tetanus, same-day referral.</li>
      <li>Grinding injury → suspect IOFB → X-ray/CT.</li>
      <li>Abrasion: ointment, <b>no pad</b> (STG patches — flagged); hyphaema: paracetamol only.</li></ul>`
  });

  /* ===================== 3. Eczema ===================== */
  add({
    id: "hod-eczema-emollient-250-500g-steroid-by-site-herpeticum", chapter: "eczema", chapterTitle: "Eczema (atopic and contact dermatitis) — all ages",
    title: "A 30 g tube for the whole body", teaser: "Children with eczema in your clinic get a 30 g emollient tube a month and are washed with soap. Clobetasol is prescribed for a toddler's face; parents scared of steroids under-treat flares; and a child whose eczema suddenly became painful with punched-out erosions and fever was given antibiotics alone — it was eczema herpeticum.", specialty: "Dermatology / Paediatrics / Leadership", hue: 20, level: 3, diff: 5, band: 7,
    badge: "Emollients Every Day", diagnosis: "Eczema care failures",
    patient: "A paediatric and dermatology OPD", setting: "Regional referral hospital",
    vitals: { "Emollient per month": "30 g", "Soap use": "routine", "Potent steroid on face": "yes", "Eczema herpeticum missed": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Under-treated eczema and missed herpes cause harm." },
    objectives: [
      { t: "Diagnose and emollients", stages: [3, 4] },
      { t: "Flares", stages: [5, 6] },
      { t: "Danger and contact", stages: [7] }
    ],
    pitfalls: [
      { id: "base", t: "Too little emollient or soap." },
      { id: "steroid", t: "Wrong potency, steroid phobia or missed herpes." }
    ],
    intro: "<p><b>A 30 g tube a month</b> and clobetasol on a toddler's face.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The herpeticum", a: "<b>Sudden painful punched-out erosions, fever; antibiotics only.</b>", k: "key", min: 1, why: "Eczema herpeticum: systemic aciclovir, same-day referral.", sec: "glance" },
        { t: "Face steroid", a: "<b>Clobetasol on a toddler's face.</b>", k: "key", min: 1, why: "Mild potency on the face.", sec: "pearls" }
      ] },
      { type: "exam", q: "Clinic check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Emollients", a: "<b>30 g a month; soap washing.</b>", k: "key", min: 1, why: "250–500 g a week in children; no soap.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "NEML", tier: 1, tat: 60, a: "<b>Hydrocortisone 1%, triamcinolone 0.1%, betamethasone, clobetasol, KMnO₄, cetirizine.</b>", k: "key", why: "A full potency ladder is available.", sec: "drugs" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Itchy child — diagnostic criteria.", sec: "glance",
        teach: "Itchy skin plus 3 or more: flexural dermatitis (cheeks/extensors ≤18 months), previous flexural dermatitis, dry skin in past year, asthma/rhinitis (or atopic relative under 4), onset under 2.",
        options: [
          { t: "Itch plus 3 or more of flexural dermatitis, past flexural dermatitis, dry skin, personal or family atopy, or onset under 2", ok: true, why: "UK working party criteria.", ref: "NICE CG57" },
          { t: "Any rash is eczema", ok: false, harm: 5, pit: "base", why: "Diagnosis needs itch plus criteria." },
          { t: "Skin biopsy for all", ok: false, harm: 5, pit: "base", why: "Eczema is a clinical diagnosis." },
          { t: "Patch test every child first", ok: false, harm: 5, pit: "base", why: "Patch testing is for contact dermatitis." }
        ] },
      { type: "choose", tag: "Emollients", multi: true, q: "Daily care — select all.", sec: "glance",
        teach: "Emollients for the whole body, every day, even when clear — 250–500 g a week in children; no soap; leave-on emollient as soap substitute; no bath additives.",
        options: [
          { t: "Emollient for the whole body every day, even when clear", ok: true, why: "Repairs the skin barrier.", ref: "NICE CG57" },
          { t: "250–500 g a week for a child", ok: true, why: "Small tubes are not enough.", ref: "NICE CG57" },
          { t: "Leave-on emollient instead of soap", ok: true, why: "Soap strips the skin barrier.", ref: "eczema chapter" },
          { t: "Emollient only during flares", ok: false, harm: 10, pit: "base", why: "Daily use prevents flares." }
        ] },
      { type: "choose", tag: "Potency", q: "Flare on a child's face and on the trunk.", sec: "glance",
        teach: "Mild (hydrocortisone 1%) for face and folds; moderate (triamcinolone 0.1%) for body, twice daily; review at 2 weeks. Explain steroid benefits outweigh harms. Weeping: KMnO₄ or saline soaks TDS until dry.",
        options: [
          { t: "Hydrocortisone 1% for the face and triamcinolone 0.1% for the trunk, with review at 2 weeks and reassurance about steroid safety", ok: true, why: "Potency matched to site; tackles steroid phobia.", ref: "STG; NICE CG57" },
          { t: "Clobetasol on the face", ok: false, harm: 15, pit: "steroid", why: "Atrophy and rosacea-like eruption." },
          { t: "Avoid steroids — they thin the skin", ok: false, harm: 10, pit: "steroid", why: "Under-treatment and sleep loss." },
          { t: "Hydrocortisone 10% on the face", ok: false, harm: 15, pit: "steroid", why: "That is tenfold the 1% strength." }
        ] },
      { type: "choose", tag: "Frequent", q: "Toddler flaring every 2 weeks.", sec: "scenarios",
        teach: "Check adherence and emollient amount; consider weekend steroid therapy (2 consecutive days a week on problem areas; review 3–6 months). Antihistamines only for sleep and severe itch.",
        options: [
          { t: "Check adherence and emollient quantity, then consider weekend steroid therapy on problem areas with review", ok: true, why: "This reduces frequent flares.", ref: "NICE CG57" },
          { t: "Daily potent steroid indefinitely", ok: false, harm: 15, pit: "steroid", why: "Daily potent steroid causes atrophy." },
          { t: "Antihistamines alone", ok: false, harm: 10, pit: "steroid", why: "Antihistamines are not primary treatment." },
          { t: "Bath additives", ok: false, harm: 5, pit: "base", why: "No benefit shown in BATHE." }
        ] },
      { type: "choose", tag: "Danger", q: "Painful punched-out erosions and fever; another woman's face swelled after hair dye.", sec: "glance",
        teach: "Eczema herpeticum: systemic aciclovir, same-day referral (can blind or kill). Hair dye: allergic contact dermatitis — soaks, steroid, oral steroid if severe; avoid dye; patch test later at JDWNRH.",
        options: [
          { t: "Systemic aciclovir and same-day referral for eczema herpeticum; soaks, steroids and later patch testing for the hair-dye reaction", ok: true, why: "Herpes can blind or kill; contact allergy needs avoidance.", ref: "NICE CG57; STG" },
          { t: "Antibiotics alone for the erosions", ok: false, harm: 20, pit: "steroid", why: "Antibiotics alone miss herpes." },
          { t: "Potent steroid on herpetic eczema", ok: false, harm: 20, pit: "steroid", why: "Potent steroid spreads herpes." },
          { t: "Keep using the hair dye", ok: false, harm: 10, pit: "steroid", why: "Continued dye keeps the allergy going." }
        ] }
    ],
    debrief: `<ul><li>Itch + ≥3 criteria.</li>
      <li><b>Emollients every day, 250–500 g/week in children</b>; no soap.</li>
      <li>Mild steroid for face, moderate (triamcinolone) for body; review 2 weeks; weekend therapy for frequent flares.</li>
      <li><b>Punched-out erosions → aciclovir, same day</b>; contact dermatitis → avoid, patch test.</li></ul>`
  });

  /* ===================== 4. Fungal skin ===================== */
  add({
    id: "hod-tinea-no-steroid-combo-koh-miconazole-griseo-capitis", chapter: "fungal-skin", chapterTitle: "Fungal skin infections — tinea, pityriasis versicolor and candida",
    title: "Ringworm everywhere", teaser: "Ringworm spreads across trunks and groins in your district because pharmacies sell steroid–antifungal combination creams. A child's scalp ringworm with a boggy swelling was treated with cream alone; patients stop antifungals when the itch stops; and griseofulvin was given to a pregnant woman without asking.", specialty: "Dermatology / Leadership", hue: 70, level: 3, diff: 5, band: 7,
    badge: "No Steroid on Ringworm", diagnosis: "Fungal skin care failures",
    patient: "A district dermatology service", setting: "District hospital",
    vitals: { "Steroid combo creams": "widespread", "Kerion on cream": "1", "Early stopping": "common", "Griseofulvin in pregnancy": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Steroid creams spread tinea and cause resistance." },
    objectives: [
      { t: "Recognise and confirm", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Special cases", stages: [7] }
    ],
    pitfalls: [
      { id: "steroid", t: "Steroid creams or stopping early." },
      { id: "oral", t: "Topical for scalp/nails or unsafe oral drugs." }
    ],
    intro: "<p><b>Steroid–antifungal creams</b> spreading ringworm.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The kerion", a: "<b>6-year-old, scaly bald patch, boggy swelling; cream only.</b>", k: "key", min: 1, why: "Kerion: oral griseofulvin 6–8 weeks + short steroid.", sec: "scenarios" },
        { t: "Pregnancy", a: "<b>Griseofulvin without asking about pregnancy.</b>", k: "key", min: 1, why: "Not in pregnancy; men avoid fathering for 6 months.", sec: "drugs" }
      ] },
      { type: "exam", q: "Pharmacy check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Creams", a: "<b>Steroid–antifungal combinations sold widely.</b>", k: "key", min: 1, why: "They make tinea spread.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "NEML", tier: 1, tat: 60, a: "<b>Griseofulvin 250 mg, fluconazole, miconazole 2%, nystatin; no terbinafine or itraconazole.</b>", k: "key", why: "Shapes oral choices.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Ring-shaped scaly plaque with central clearing.", sec: "glance",
        teach: "Tinea: ring-shaped red plaque, central clearing, scaly edge. Confirm with skin scraping or nail clipping for KOH mount.",
        options: [
          { t: "Tinea — confirm with a KOH scraping where doubt exists", ok: true, why: "KOH shows hyphae and spores.", ref: "fungal-skin chapter" },
          { t: "Eczema — give a steroid", ok: false, harm: 15, pit: "steroid", why: "Steroid combinations spread tinea." },
          { t: "Steroid–antifungal combination", ok: false, harm: 15, pit: "steroid", why: "Combinations cause spread and resistance." },
          { t: "Antibiotic cream", ok: false, harm: 10, pit: "steroid", why: "Tinea is fungal, not bacterial." }
        ] },
      { type: "choose", tag: "Standards", multi: true, q: "Department standards — select all.", sec: "pearls",
        teach: "Plain antifungal; continue until clear + 1 week; oral treatment for scalp ringworm (topical doesn't reach hair).",
        options: [
          { t: "Plain antifungal, never steroid combinations", ok: true, why: "Steroid combinations spread tinea.", ref: "fungal-skin chapter" },
          { t: "Continue until clear plus 1 more week", ok: true, why: "Stopping when itch stops relapses.", ref: "fungal-skin chapter" },
          { t: "Oral treatment for scalp ringworm", ok: true, why: "Creams don't reach the hair.", ref: "Merck" },
          { t: "Stop when itching stops", ok: false, harm: 10, pit: "steroid", why: "Stopping early causes relapse." }
        ] },
      { type: "choose", tag: "Topical", q: "Single tinea corporis lesion.", sec: "glance",
        teach: "Miconazole 2% twice daily over and beyond the edge, until clear + 1 week.",
        options: [
          { t: "Miconazole 2% twice daily over and beyond the edge until clear, then 1 more week", ok: true, why: "This clears single lesions.", ref: "STG" },
          { t: "Miconazole 20%", ok: false, harm: 15, pit: "steroid", why: "That is tenfold the 2% strength." },
          { t: "Apply only to the centre", ok: false, harm: 10, pit: "steroid", why: "Tinea spreads at the edge." },
          { t: "Oral drug for a single small lesion", ok: false, harm: 5, pit: "oral", why: "Topical treatment suffices here." }
        ] },
      { type: "choose", tag: "Oral", q: "Extensive tinea corporis in an adult man.", sec: "glance",
        teach: "STG: griseofulvin 750–1,000 mg/day for 4 weeks with fatty food; baseline liver test; not in pregnancy; men avoid fathering for 6 months; reduces contraceptive effect. Fluconazole alternative. Terbinafine not on NEML (flag).",
        options: [
          { t: "Griseofulvin 750–1,000 mg daily with fatty food for 4 weeks, baseline liver test, and advice not to father a child for 6 months", ok: true, why: "STG regimen with safety advice.", ref: "STG" },
          { t: "Griseofulvin 7,500 mg daily", ok: false, harm: 25, pit: "oral", why: "That is tenfold the dose." },
          { t: "Griseofulvin without pregnancy questions in women", ok: false, harm: 20, pit: "oral", why: "Griseofulvin is teratogenic." },
          { t: "Steroid cream instead", ok: false, harm: 15, pit: "steroid", why: "Steroid cream spreads tinea." }
        ] },
      { type: "choose", tag: "Special", q: "Kerion in a 6-year-old; versicolor in a teenager; groin candida in a diabetic.", sec: "scenarios",
        teach: "Kerion: griseofulvin by weight 6–8 weeks (paediatric mg/kg unreadable in STG copy — flag) + short steroid; shampoo for family. Versicolor: miconazole or shampoo body wash; fluconazole if extensive. Candida intertrigo: miconazole, keep dry, control glucose.",
        options: [
          { t: "Weight-based griseofulvin for 6–8 weeks for the kerion (flag the unreadable STG dose), topical or shampoo for versicolor, and miconazole with glucose control for the candida", ok: true, why: "Each condition gets the right treatment.", ref: "STG; Merck" },
          { t: "Incise the kerion", ok: false, harm: 15, pit: "oral", why: "It's fungal; drainage harms." },
          { t: "Cream alone for kerion", ok: false, harm: 15, pit: "oral", why: "Cream doesn't reach the hair shaft." },
          { t: "Ignore glucose in candida", ok: false, harm: 10, pit: "oral", why: "Hyperglycaemia drives candida." }
        ] }
    ],
    debrief: `<ul><li>Tinea: ring with scaly edge; KOH to confirm.</li>
      <li><b>No steroid–antifungal combinations</b>; miconazole 2% beyond the edge until clear + 1 week.</li>
      <li>Oral for extensive, scalp, nails: <b>griseofulvin 750–1,000 mg/day</b> with fatty food, LFT, not in pregnancy (terbinafine not on NEML — flagged).</li>
      <li>Kerion → oral griseofulvin 6–8 weeks; candida → dry folds, control glucose.</li></ul>`
  });

  /* ===================== 5. Hearing loss ===================== */
  add({
    id: "hod-sudden-snhl-24h-ent-otoscopy-tuning-fork-stroke", chapter: "hearing-loss", chapterTitle: "Hearing Loss (incl. sudden sensorineural loss)",
    title: "'Blocked ear' for two weeks", teaser: "A 45-year-old woke deaf in one ear; your OPD called it wax and gave drops; at 2 weeks the window for steroids had passed. Your audit also finds manual syringing perforating a drum, a patient with sudden deafness and unsteady gait who had a cerebellar stroke, unilateral loss never referred for MRI, and a TB patient on injectables going deaf unnoticed.", specialty: "ENT / Leadership", hue: 170, level: 3, diff: 5, band: 7,
    badge: "Deaf Overnight, ENT Today", diagnosis: "Hearing loss care failures",
    patient: "An ENT and medical OPD", setting: "Regional referral hospital",
    vitals: { "Sudden SNHL called wax": "1", "Syringing perforation": "1", "Stroke missed": "1", "TB ototoxicity monitoring": "none" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Sudden deafness has a short treatment window." },
    objectives: [
      { t: "Look and test", stages: [3, 4] },
      { t: "Sudden loss", stages: [5, 6] },
      { t: "Referral and ototoxicity", stages: [7] }
    ],
    pitfalls: [
      { id: "miss", t: "Calling sudden loss wax or missing stroke." },
      { id: "harm", t: "Unsafe wax removal or missed ototoxicity." }
    ],
    intro: "<p><b>Sudden deafness called wax</b> until the steroid window passed.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The missed window", a: "<b>Woke deaf; wax drops; seen again at 2 weeks.</b>", k: "key", min: 1, why: "Sudden loss within 3 days: ENT within 24 h.", sec: "glance" },
        { t: "The stroke", a: "<b>Sudden deafness, vertigo, unsteady gait.</b>", k: "key", min: 1, why: "Stroke until proven otherwise.", sec: "scenarios" }
      ] },
      { type: "exam", q: "Clinic check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Wax removal", a: "<b>Manual syringing; perforation.</b>", k: "key", min: 1, why: "Softeners, electronic irrigation or trained manual removal.", sec: "conflicts" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Causes locally", tier: 1, tat: 60, a: "<b>CSOM common; TB injectables ototoxic; audiology at JDWNRH and RRHs.</b>", k: "key", why: "Shapes prevention and referral.", sec: "glance" }
      ] },
      { type: "choose", tag: "Look", q: "First step in hearing loss.", sec: "glance",
        teach: "Look in the ear: wax, otitis externa, otitis media, perforation, foreign body. Tuning fork + look at the drum before calling it wax.",
        options: [
          { t: "Otoscopy and tuning forks before labelling it wax", ok: true, why: "Separates conductive from sensorineural loss.", ref: "NICE NG98" },
          { t: "Wax drops without looking", ok: false, harm: 15, pit: "miss", why: "Drops without looking lose the window." },
          { t: "Manual syringing for all", ok: false, harm: 15, pit: "harm", why: "Manual syringing injures the drum." },
          { t: "Antibiotics for any deafness", ok: false, harm: 10, pit: "miss", why: "Most loss is not infective." }
        ] },
      { type: "choose", tag: "Sudden", q: "Woke deaf in one ear yesterday, normal drum.", sec: "glance",
        teach: "Sudden: ≤3 days onset, within 30 days, no external/middle-ear cause → ENT or ED within 24 h. Start prednisolone if ENT delayed (after excluding middle-ear cause).",
        options: [
          { t: "Same-day ENT referral (within 24 hours), starting prednisolone if ENT is delayed after excluding a middle-ear cause", ok: true, why: "Early treatment improves recovery.", ref: "NICE NG98" },
          { t: "Review in 2 weeks", ok: false, harm: 20, pit: "miss", why: "Waiting 2 weeks loses the window." },
          { t: "Wax drops", ok: false, harm: 15, pit: "miss", why: "Wax drops treat the wrong diagnosis." },
          { t: "Refer within 24 days", ok: false, harm: 20, pit: "miss", why: "Far beyond the 24-hour target." }
        ] },
      { type: "choose", tag: "Stroke", q: "Sudden deafness, vertigo and unsteady gait; another has facial droop.", sec: "scenarios",
        teach: "Sudden deafness + vertigo + unsteady gait: stroke until proven otherwise. Facial droop or numbness: immediately / stroke pathway.",
        options: [
          { t: "Treat as stroke until proven otherwise — stroke pathway immediately", ok: true, why: "Posterior circulation stroke can cause deafness.", ref: "NICE NG98" },
          { t: "Vestibular sedative and home", ok: false, harm: 25, pit: "miss", why: "Sending home misses a stroke." },
          { t: "Routine ENT in 2 weeks", ok: false, harm: 20, pit: "miss", why: "Stroke needs immediate care." },
          { t: "Wax removal first", ok: false, harm: 20, pit: "miss", why: "Wax removal delays stroke care." }
        ] },
      { type: "choose", tag: "Refer", multi: true, q: "Specialist referral — select all.", sec: "glance",
        teach: "Unilateral/asymmetric loss (MRI pathway — tumour), pulsatile or one-sided tinnitus, recurrent vertigo, persistent discharge, abnormal drum. Rapid worsening 4–90 days or sudden loss over 30 days ago: within 2 weeks. Diabetic with non-settling ear pain/discharge: necrotising otitis externa risk — ENT within 24 h.",
        options: [
          { t: "Unilateral or asymmetric loss, or one-sided tinnitus, for the MRI pathway", ok: true, why: "Excludes acoustic neuroma.", ref: "NICE NG98" },
          { t: "Persistent discharge or abnormal drum", ok: true, why: "May be CSOM or cholesteatoma.", ref: "hearing-loss chapter" },
          { t: "Diabetic with non-settling ear pain and discharge within 24 hours", ok: true, why: "Necrotising otitis externa risk.", ref: "NICE NG98" },
          { t: "Ignore unilateral loss", ok: false, harm: 15, pit: "miss", why: "Ignoring it misses a tumour." }
        ] },
      { type: "choose", tag: "Ototoxic", q: "Hearing loss on TB injectables.", sec: "scenarios",
        teach: "Stop/replace the drug with specialist; audiology. Ask about ototoxic drugs (gentamicin, streptomycin/amikacin).",
        options: [
          { t: "Stop or replace the injectable with specialist advice and arrange audiology", ok: true, why: "Ototoxicity is permanent if continued.", ref: "hearing-loss chapter" },
          { t: "Continue — TB comes first", ok: false, harm: 20, pit: "harm", why: "Continuing risks permanent deafness." },
          { t: "Stop all TB treatment", ok: false, harm: 20, pit: "harm", why: "TB must still be treated." },
          { t: "Double the dose to finish faster", ok: false, harm: 25, pit: "harm", why: "A higher dose worsens ototoxicity." }
        ] }
    ],
    debrief: `<ul><li><b>Otoscopy + tuning forks</b> before calling it wax; no manual syringing.</li>
      <li>Sudden loss ≤3 days → <b>ENT within 24 h</b>; prednisolone if ENT delayed.</li>
      <li>Deafness + vertigo + ataxia → stroke pathway.</li>
      <li>Unilateral loss → MRI pathway; TB injectable ototoxicity → specialist, audiology.</li></ul>`
  });
})();
