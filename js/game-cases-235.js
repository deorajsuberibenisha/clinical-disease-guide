/* Clinical Quest cases, set 235 (18 Dec 2026, session f75a768b): CONSULTANT band 6 — dermatology emergencies and traps.
   Erythroderma after stopping steroids in psoriasis, pyoderma gangrenosum made worse by debridement, Sweet syndrome
   mistaken for cellulitis, epidermolysis bullosa in a newborn, discoid/cutaneous lupus with hydroxychloroquine dosing.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Erythroderma ===================== */
  add({
    id: "erythroderma-psoriasis-steroid-stop", chapter: "erythroderma", chapterTitle: "Erythroderma (Red Man Syndrome of the Skin)",
    title: "Red from head to toe, shivering", teaser: "A 52-year-old man with psoriasis stopped the prednisolone a private clinic gave him two weeks ago. Now 90% of his skin is red and scaling, he's shivering at 35.6 °C, and his ankles are swelling. Warmth, fluids, emollient — and no more systemic steroids.", specialty: "Dermatology", hue: 5, level: 3, diff: 5, band: 6,
    badge: "Keep Him Warm", diagnosis: "Erythrodermic psoriasis after steroid withdrawal",
    patient: "Man, 52", setting: "Medical ward, Gelephu",
    vitals: { T: "35.6 °C", HR: "112", BP: "104/66", Albumin: "26 g/L" }, start: 50, target: 125,
    decay: { grace: 125, every: 4, drop: 4, why: "Hypothermia, fluid loss and sepsis can kill an erythrodermic patient." },
    objectives: [
      { t: "Recognise and stabilise", stages: [3, 4] },
      { t: "Skin care and cause", stages: [5, 6] },
      { t: "Avoid harm", stages: [7] }
    ],
    pitfalls: [
      { id: "steroid", t: "Restarting systemic steroids in psoriasis." },
      { id: "abx-all", t: "Routine antibiotics without infection." }
    ],
    intro: "<p>A 52-year-old with <b>psoriasis</b> is <b>red over 90% of his skin</b>, <b>hypothermic</b> and oedematous after stopping prednisolone.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Drugs in past 2 months, psoriasis course", a: "<b>Prednisolone from a private clinic for a month, stopped abruptly 2 weeks ago; no other new drugs.</b>", k: "key", min: 1, why: "Psoriasis flares to erythroderma after stopping systemic steroids; check new drugs too.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Skin extent, nails, temperature, oedema", a: "<b>Erythema and scaling over 90%; pitted nails; T 35.6; ankle oedema; no pustules; no lymphadenopathy.</b>", k: "key", min: 1, why: "Psoriatic nails point to the cause; hypothermia and oedema are dangers.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC/eosinophils, film, albumin, electrolytes, cultures", tier: 2, tat: 120, a: "<b>Albumin 26; Na 132; no Sézary cells; eosinophils normal; cultures negative.</b>", k: "key", why: "Low albumin and electrolytes from skin loss; film for Sézary cells.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Diagnosis?", sec: "glance",
        teach: "Erythroderma: erythema covering > 70% (Merck) or 90% (DermNet). Causes: eczema, psoriasis (especially after stopping systemic steroids), drugs, PRP, lymphoma; ~30% idiopathic.",
        options: [
          { t: "Erythrodermic psoriasis after steroid withdrawal", ok: true, why: "Psoriatic nails and abrupt steroid withdrawal.", ref: "Erythroderma chapter [2][3] (Merck; DermNet)" },
          { t: "Sunburn", ok: false, harm: 15, why: "Generalised scaling with hypothermia is not sunburn." },
          { t: "Cellulitis", ok: false, harm: 20, why: "Erythroderma is whole-body, not a single area." },
          { t: "Sézary syndrome", ok: false, harm: 10, why: "No Sézary cells or lymphadenopathy." }
        ] },
      { type: "choose", tag: "Stabilise", multi: true, q: "First actions — select all.", sec: "manage",
        teach: "Admit; warm room; monitor temperature, fluid balance, weight, urine output; IV or oral fluids, correct electrolytes; high-protein nutrition.",
        options: [
          { t: "Warm room and monitor temperature", ok: true, why: "Heat loss through inflamed skin causes hypothermia.", ref: "Erythroderma chapter (Merck; DermNet)" },
          { t: "Fluids, electrolytes, urine output", ok: true, why: "Fluid and protein loss cause dehydration and low sodium." },
          { t: "High-protein nutrition", ok: true, why: "Albumin 26 from protein loss through the skin." },
          { t: "Cold sponging for comfort", ok: false, harm: 20, why: "Cold sponging worsens hypothermia." }
        ] },
      { type: "choose", tag: "Skin", q: "Skin care?", sec: "manage",
        teach: "Bland emollient (white soft paraffin) liberally; wet wraps; oatmeal baths; mild topical steroid such as 1–2.5% hydrocortisone ointment.",
        options: [
          { t: "White soft paraffin liberally, wet wraps, mild hydrocortisone 1–2.5% ointment", ok: true, why: "Restores barrier with low absorption risk.", ref: "Erythroderma chapter (Merck; DermNet)" },
          { t: "Clobetasol over the whole body", ok: false, harm: 20, why: "Potent steroid over 90% of skin causes systemic absorption." },
          { t: "Dry the skin with alcohol wipes", ok: false, harm: 20, why: "Damages the barrier further." },
          { t: "No emollient", ok: false, harm: 20, why: "Emollient is the cornerstone." }
        ] },
      { type: "choose", tag: "Specific", q: "Specific treatment for erythrodermic psoriasis?", sec: "drugs",
        teach: "Psoriatic: avoid systemic steroids; acitretin or methotrexate via dermatology. Systemic steroids can worsen psoriatic or infective causes.",
        options: [
          { t: "Dermatology for methotrexate or acitretin; avoid systemic steroids", ok: true, why: "Steroid withdrawal triggered this; steroids worsen psoriasis rebound.", ref: "Erythroderma chapter (DermNet)" },
          { t: "Restart high-dose prednisolone", ok: false, harm: 30, pit: "steroid", why: "Systemic steroids worsen psoriatic erythroderma on withdrawal." },
          { t: "Antihistamine only", ok: false, harm: 15, why: "Erythroderma needs specific therapy." },
          { t: "Phototherapy at home", ok: false, harm: 15, why: "Not the listed treatment for erythroderma." }
        ] },
      { type: "choose", tag: "Antibiotics", q: "Antibiotics?", sec: "manage",
        teach: "Antibiotics (e.g. cloxacillin) only for proven or clinical infection. Itch: sedating antihistamine at night may help.",
        options: [
          { t: "Only if infection is proven or clinically evident (e.g. cloxacillin)", ok: true, why: "Avoids unnecessary antibiotics and drug reactions.", ref: "Erythroderma chapter (Merck; DermNet)" },
          { t: "Broad-spectrum antibiotics for everyone", ok: false, harm: 15, pit: "abx-all", why: "Only for infection; drugs can worsen erythroderma." },
          { t: "Never give antibiotics", ok: false, harm: 15, why: "Treat infection when present." },
          { t: "Co-trimoxazole prophylaxis", ok: false, harm: 15, pit: "abx-all", why: "Not indicated; drugs are a cause." }
        ] }
    ],
    debrief: `<ul><li><b>Erythema &gt; 70–90%</b> = erythroderma; psoriasis often after <b>stopping systemic steroids</b>.</li>
      <li><b>Warmth, fluids, electrolytes, protein;</b> stop recent drugs.</li>
      <li><b>White soft paraffin, wet wraps,</b> mild hydrocortisone.</li>
      <li><b>No systemic steroids</b> in psoriatic erythroderma; antibiotics only for infection.</li></ul>`
  });

  /* ===================== 2. Pyoderma gangrenosum ===================== */
  add({
    id: "pg-colitis-ulcer-worse-after-incision", chapter: "pyoderma-gangrenosum", chapterTitle: "Pyoderma Gangrenosum",
    title: "The ulcer that grew after surgery", teaser: "A 58-year-old woman, 60 kg, with ulcerative colitis had a 'boil' on her leg incised. Now it's a 7 cm ulcer with a purple, undermined edge — twice the size since debridement. Stop cutting.", specialty: "Dermatology", hue: 320, level: 3, diff: 5, band: 6,
    badge: "Stop Debriding", diagnosis: "Pyoderma gangrenosum with pathergy",
    patient: "Woman, 58, 60 kg", setting: "Surgical ward, JDWNRH",
    vitals: { T: "37.9 °C", HR: "96", CRP: "84 mg/L", Hb: "10.6 g/dL" }, start: 55, target: 8,
    decay: { grace: 8, every: 5, drop: 3, why: "Every debridement enlarges the ulcer." },
    objectives: [
      { t: "Recognise PG", stages: [3] },
      { t: "Stop harm and treat", stages: [4, 5] },
      { t: "Escalate", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "debride", t: "More debridement." },
      { id: "dose", t: "Immunosuppressant dose error." }
    ],
    intro: "<p>A 58-year-old with <b>ulcerative colitis</b> has a leg ulcer that <b>doubled after incision</b>; purple undermined edge.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Start, surgery, bowels", a: "<b>Began as a painful 'boil'; incised and debrided twice — doubled each time; colitis flaring; antibiotics didn't help.</b>", k: "key", min: 1, why: "Pathergy (worsening after trauma) and IBD are PG clues.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Ulcer edge, base", a: "<b>7 cm ulcer; necrotic base; raised dusky-violet undermined border; very painful.</b>", k: "key", min: 1, why: "Violaceous undermined border is characteristic.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Biopsy from edge, culture, FBC", tier: 3, tat: 1440, a: "<b>Neutrophilic infiltrate; cultures negative; no vasculitis or malignancy.</b>", k: "key", why: "PG is a diagnosis of exclusion: exclude infection, vasculitis, cancer.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Recognise", q: "Diagnosis?", sec: "glance",
        teach: "Rapidly enlarging ulcer, necrotic base, raised violaceous undermined border; associations (IBD, RA, cancers, blood disorders) in ~50%; pathergy in ~30%; diagnosis clinical and of exclusion.",
        options: [
          { t: "Pyoderma gangrenosum", ok: true, why: "Pathergy, violaceous undermined edge, IBD, negative cultures.", ref: "PG chapter [1]" },
          { t: "Infected ulcer — more debridement", ok: false, harm: 30, pit: "debride", why: "Cultures negative; debridement worsens PG." },
          { t: "Venous ulcer", ok: false, harm: 15, why: "Rapid growth and violaceous edge are not venous." },
          { t: "Buruli ulcer", ok: false, harm: 15, why: "Pathergy and IBD point to PG." }
        ] },
      { type: "choose", tag: "Stop harm", q: "Surgical plan?", sec: "manage",
        teach: "No surgical debridement. Wound care: moisture-retaining dressings (dry) or absorptive (exudative); avoid wet-to-dry.",
        options: [
          { t: "No debridement; moist non-adherent dressings", ok: true, why: "Debridement triggers pathergy.", ref: "PG chapter [1]" },
          { t: "Wide excision and skin graft", ok: false, harm: 30, pit: "debride", why: "Surgery enlarges the ulcer." },
          { t: "Wet-to-dry dressings", ok: false, harm: 20, why: "Wet-to-dry dressings are avoided." },
          { t: "Daily sharp debridement", ok: false, harm: 30, pit: "debride", why: "Sharp debridement triggers pathergy." }
        ] },
      { type: "choose", tag: "Severe", q: "Large, rapidly progressing. Systemic treatment?", sec: "drugs",
        teach: "Severe: prednisolone 60–80 mg once daily. Small/early: clobetasol 0.05% or tacrolimus 0.1%.",
        options: [
          { t: "Prednisolone 60–80 mg once daily plus potent topical steroid to the edge", ok: true, why: "Severe PG needs systemic steroid.", ref: "PG chapter [1]" },
          { t: "Prednisolone 6–8 mg", ok: false, harm: 25, pit: "dose", why: "Tenfold under-dose: 60–80 mg." },
          { t: "Antibiotics only", ok: false, harm: 20, why: "PG is not an infective ulcer." },
          { t: "Topical steroid alone for a 7 cm rapidly growing ulcer", ok: false, harm: 15, why: "Topicals are for small early lesions." }
        ] },
      { type: "choose", tag: "Sparing", q: "Steroid-sparing (60 kg)?", sec: "drugs",
        teach: "Rapidly progressive or steroid-sparing: ciclosporin 3 mg/kg/day; azathioprine, methotrexate, mycophenolate. 60 kg → 180 mg/day.",
        options: [
          { t: "Ciclosporin 180 mg/day (3 mg/kg/day)", ok: true, why: "3 mg/kg × 60 kg = 180 mg/day.", ref: "PG chapter [1]" },
          { t: "Ciclosporin 1800 mg/day", ok: false, harm: 35, pit: "dose", why: "Tenfold over-dose: nephrotoxic." },
          { t: "Ciclosporin 18 mg/day", ok: false, harm: 20, pit: "dose", why: "Tenfold under-dose: ineffective." },
          { t: "No steroid-sparing agent ever", ok: false, harm: 15, why: "Sparing agents reduce steroid harm." }
        ] },
      { type: "choose", tag: "IBD", multi: true, q: "Refractory, with colitis — select all.", sec: "manage",
        teach: "IBD-associated or refractory: TNF inhibitors (infliximab, adalimumab). Bullous PG: monitor FBC for a blood disorder.",
        options: [
          { t: "Treat the colitis with gastroenterology", ok: true, why: "PG often tracks IBD activity.", ref: "PG chapter [1]" },
          { t: "TNF inhibitor if refractory", ok: true, why: "Listed for IBD-associated or refractory PG." },
          { t: "Pain relief", ok: true, why: "PG ulcers are very painful." },
          { t: "Debride once steroids start", ok: false, harm: 25, pit: "debride", why: "No surgical debridement in PG." }
        ] }
    ],
    debrief: `<ul><li><b>Ulcer worse after surgery + violaceous undermined edge + IBD</b> → PG.</li>
      <li><b>No debridement;</b> moist dressings.</li>
      <li><b>Prednisolone 60–80 mg;</b> ciclosporin 3 mg/kg/day (60 kg = 180 mg).</li>
      <li><b>TNF inhibitors</b> for IBD-associated/refractory.</li></ul>`
  });

  /* ===================== 3. Sweet syndrome ===================== */
  add({
    id: "sweet-plaques-fever-not-cellulitis", chapter: "sweet-syndrome", chapterTitle: "Sweet Syndrome (Acute Febrile Neutrophilic Dermatosis)",
    title: "Cellulitis that won't respond", teaser: "A 45-year-old woman, 60 kg, has fever and painful red-violet plaques on her neck and hands a week after a sore throat. Two courses of antibiotics have done nothing. CRP high, neutrophils high. Biopsy — and check the blood count for a hidden leukaemia.", specialty: "Dermatology", hue: 335, level: 3, diff: 5, band: 6,
    badge: "Biopsy the 'Cellulitis'", diagnosis: "Classical Sweet syndrome",
    patient: "Woman, 45, 60 kg", setting: "Medical OPD, JDWNRH",
    vitals: { T: "38.7 °C", HR: "104", CRP: "112 mg/L", Neutrophils: "14 ×10⁹/L" }, start: 55, target: 8,
    decay: { grace: 8, every: 5, drop: 3, why: "Repeated antibiotics delay treatment and may miss an underlying cancer." },
    objectives: [
      { t: "Recognise Sweet syndrome", stages: [3] },
      { t: "Confirm and treat", stages: [4, 5] },
      { t: "Look for the cause", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "abx", t: "More antibiotics." },
      { id: "dose", t: "Steroid dose error." }
    ],
    intro: "<p>A 45-year-old with <b>fever</b> and <b>painful red plaques</b> on neck and hands, not responding to antibiotics.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Trigger, drugs, bowels, bruising", a: "<b>Sore throat a week before; no new drugs (no G-CSF); no bowel symptoms; no bruising or weight loss.</b>", k: "key", min: 1, why: "Infection trigger points to classical Sweet; ask about drugs and cancer clues.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Lesions", a: "<b>Tender oedematous red-violet plaques on neck, face and backs of hands; some look blistered.</b>", k: "key", min: 1, why: "Typical sites and pseudovesicular look.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Skin biopsy, FBC with film, ESR/CRP", tier: 3, tat: 1440, a: "<b>Dense dermal neutrophilic infiltrate; neutrophilia; film normal, no blasts.</b>", k: "key", why: "Biopsy confirms; film screens for leukaemia.", sec: "invest" }
      ] },
      { type: "choose", tag: "Recognise", q: "Diagnosis?", sec: "presentation",
        teach: "Major (both): abrupt painful red plaques/nodules; neutrophilic dermal infiltrate. Minor (≥ 2): fever > 38 °C; associated condition or drug; excellent response to steroids; raised ESR/CRP/neutrophilia. Cellulitis: single area, responds to antibiotics.",
        options: [
          { t: "Sweet syndrome (classical, post-infectious)", ok: true, why: "Both major criteria plus fever, trigger and raised CRP/neutrophils.", ref: "Sweet chapter [1]" },
          { t: "Cellulitis — third antibiotic course", ok: false, harm: 25, pit: "abx", why: "Multiple sites, no response to antibiotics." },
          { t: "Erythema multiforme", ok: false, harm: 15, why: "There are no target lesions." },
          { t: "Pyoderma gangrenosum", ok: false, harm: 15, why: "No ulcer with undermined edge." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment (60 kg)?", sec: "drugs",
        teach: "Prednisolone 0.5–1.5 mg/kg once daily tapered over 3 weeks. 60 kg → 30–90 mg/day.",
        options: [
          { t: "Prednisolone 30–90 mg/day (0.5–1.5 mg/kg), taper over 3 weeks", ok: true, why: "0.5–1.5 mg/kg × 60 kg = 30–90 mg.", ref: "Sweet chapter [1]" },
          { t: "Prednisolone 300–900 mg/day", ok: false, harm: 35, pit: "dose", why: "Tenfold over-dose: dangerous toxicity." },
          { t: "Prednisolone 3 mg/day", ok: false, harm: 20, pit: "dose", why: "Tenfold under-dose: ineffective." },
          { t: "More antibiotics", ok: false, harm: 25, pit: "abx", why: "Sweet syndrome is not an infection." }
        ] },
      { type: "choose", tag: "Alternatives", multi: true, q: "If steroids are unsuitable — select all listed options.", sec: "drugs",
        teach: "Alternatives: colchicine 0.5 mg three times daily or potassium iodide 300 mg three times daily. Refractory: dapsone, indometacin, clofazimine, ciclosporin.",
        options: [
          { t: "Colchicine 0.5 mg three times daily", ok: true, why: "Listed first-line alternative.", ref: "Sweet chapter [1]" },
          { t: "Potassium iodide 300 mg three times daily", ok: true, why: "Listed first-line alternative." },
          { t: "Dapsone for refractory disease (NEML)", ok: true, why: "Listed for refractory cases; on NEML." },
          { t: "Colchicine 5 mg three times daily", ok: false, harm: 30, pit: "dose", why: "Tenfold error: the dose is 0.5 mg." }
        ] },
      { type: "choose", tag: "Cancer", q: "Why check the blood count carefully?", sec: "overview",
        teach: "Cancer-associated (~20%): AML, myelodysplastic syndromes; rash may precede the cancer. VEXAS: older men with relapsing Sweet, cytopenias, macrocytosis.",
        options: [
          { t: "~20% have an underlying cancer (AML, MDS); the rash may precede it", ok: true, why: "FBC and film screen for haematological malignancy.", ref: "Sweet chapter [1]" },
          { t: "Only to check for infection", ok: false, harm: 15, why: "Cancer association matters." },
          { t: "Not needed after a sore throat", ok: false, harm: 20, why: "Screen anyway; recheck if relapses." },
          { t: "Bone marrow in every patient", ok: false, harm: 10, why: "FBC and film come before any marrow." }
        ] },
      { type: "choose", tag: "VEXAS", scene: "<p>A <b>68-year-old man</b> has relapsing Sweet syndrome, <b>macrocytosis and cytopenias</b>.</p>", q: "Consider?", sec: "populations",
        teach: "Older men with relapses and cytopenias: VEXAS.",
        options: [
          { t: "VEXAS syndrome (and MDS) — haematology referral", ok: true, why: "Older man, relapsing Sweet, cytopenias, macrocytosis.", ref: "Sweet chapter [1]" },
          { t: "B12 deficiency only", ok: false, harm: 15, why: "Relapsing Sweet with cytopenias suggests VEXAS/MDS." },
          { t: "Drug allergy", ok: false, harm: 15, why: "The pattern fits VEXAS better." },
          { t: "Reassure", ok: false, harm: 25, why: "Needs haematology work-up." }
        ] }
    ],
    debrief: `<ul><li><b>Fever + painful red plaques not responding to antibiotics</b> → biopsy for Sweet syndrome.</li>
      <li><b>Prednisolone 0.5–1.5 mg/kg</b> (60 kg = 30–90 mg), taper over 3 weeks.</li>
      <li><b>Colchicine 0.5 mg TDS / KI</b>; dapsone if refractory.</li>
      <li><b>~20% cancer</b> (AML/MDS); older man + cytopenias → VEXAS.</li></ul>`
  });

  /* ===================== 4. EB ===================== */
  add({
    id: "eb-newborn-raw-skin-tape", chapter: "epidermolysis-bullosa", chapterTitle: "Epidermolysis Bullosa (EB)",
    title: "Newborn skin that peels off", teaser: "A day-old baby has raw, absent skin on both shins and blisters wherever the nurses have handled him. Tape from the cannula has torn off a strip of skin. The baby has a hoarse cry. Every touch now matters.", specialty: "Neonatology / dermatology", hue: 190, level: 3, diff: 5, band: 6,
    badge: "No Tape, No Friction", diagnosis: "Inherited epidermolysis bullosa (severe type suspected)",
    patient: "Boy, 1 day", setting: "NICU, JDWNRH",
    vitals: { HR: "158", T: "36.4 °C", RR: "52", Weight: "3.0 kg" }, start: 50, target: 8,
    decay: { grace: 8, every: 4, drop: 4, why: "Each friction injury adds wounds, pain and infection risk." },
    objectives: [
      { t: "Suspect EB", stages: [3] },
      { t: "Protect the skin", stages: [4, 5] },
      { t: "Nutrition and family", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "tape", t: "Adhesive tape or friction." },
      { id: "abuse", t: "Labelling it non-accidental injury." }
    ],
    intro: "<p>A newborn with <b>raw absent skin</b> on the shins and <b>blisters wherever handled</b>; <b>hoarse cry</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Birth, family, feeding", a: "<b>Raw shins at birth; new blisters after handling and cannula tape; parents are cousins; feeding poorly with mouth blisters.</b>", k: "key", min: 1, why: "Blisters after minimal friction from birth suggest inherited EB.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Skin, mouth, cry, nails", a: "<b>Areas of absent skin; tense blisters at friction sites; oral erosions; hoarse cry; nails dystrophic.</b>", k: "key", min: 1, why: "Hoarse cry suggests junctional EB with airway involvement — poor prognosis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Skin biopsy with immunofluorescence / genetics (referral)", tier: 3, tat: 1440, a: "<b>Sent for typing.</b>", k: "key", why: "Biopsy or genetics defines the type.", sec: "glance" }
      ] },
      { type: "choose", tag: "Suspect", q: "Most likely?", sec: "glance",
        teach: "A newborn or infant with blisters or raw skin after minimal friction = inherited EB. Simplex ~80%; junctional (hoarse cry, stridor — severe forms fatal by age 2); dystrophic (scarring, milia, pseudosyndactyly).",
        options: [
          { t: "Inherited epidermolysis bullosa", ok: true, why: "Blisters from minimal friction since birth.", ref: "EB chapter [1] (Merck)" },
          { t: "Non-accidental injury", ok: false, harm: 25, pit: "abuse", why: "Blisters from birth at friction sites fit EB." },
          { t: "Staphylococcal scalded skin", ok: false, harm: 15, why: "Present from birth with friction pattern." },
          { t: "Burns from the incubator", ok: false, harm: 15, why: "Blisters occur wherever handled." }
        ] },
      { type: "choose", tag: "Handling", multi: true, q: "Protect the skin — select all.", sec: "manage",
        teach: "Gentle handling, soft clothing, padding/sheepskin, cool environment; minimally adherent dressings; petroleum-jelly bandages; no adhesive tape.",
        options: [
          { t: "No adhesive tape — secure lines with non-adhesive wraps", ok: true, why: "Adhesive tape strips EB skin.", ref: "EB chapter [1][2] (Merck; DermNet)" },
          { t: "Non-adherent or petroleum-jelly dressings", ok: true, why: "Lubricated dressings prevent new wounds." },
          { t: "Gentle handling with padding and soft clothing", ok: true, why: "Gentle handling and padding prevent new blisters." },
          { t: "Rub blisters dry with gauze", ok: false, harm: 25, pit: "tape", why: "Friction creates new blisters." }
        ] },
      { type: "choose", tag: "Blisters", q: "Tense blisters?", sec: "manage",
        teach: "Blisters: lanced and dressed by a trained professional. White soft paraffin (NEML) to lubricate dressings. STANDARD (not in chapter): leave the blister roof as a natural dressing.",
        options: [
          { t: "Lance with a sterile needle (trained staff), leave roof, dress non-adherently", ok: true, why: "Prevents blister spread while protecting the wound.", ref: "EB chapter (Merck; DermNet)" },
          { t: "Leave tense blisters to enlarge", ok: false, harm: 15, why: "Blisters spread if not lanced." },
          { t: "De-roof all blisters", ok: false, harm: 20, why: "Removing the roof leaves raw skin." },
          { t: "Strong adhesive dressing", ok: false, harm: 25, pit: "tape", why: "Adhesives strip the skin." }
        ] },
      { type: "choose", tag: "Feeding", q: "Mouth blisters, poor feeding.", sec: "populations",
        teach: "Mouth blisters, feeding difficulty, failure to thrive; nutrition: soft diet, stool softeners; pain relief — adequate analgesia.",
        options: [
          { t: "Soft teat/cup feeding, analgesia (paracetamol), nutrition support", ok: true, why: "Feeding and pain control are central.", ref: "EB chapter (Merck; DermNet)" },
          { t: "Routine nasogastric tube taped to the face", ok: false, harm: 20, pit: "tape", why: "Tape and friction damage the face." },
          { t: "Stop feeds until blisters heal", ok: false, harm: 25, why: "Stopping feeds causes failure to thrive." },
          { t: "No analgesia", ok: false, harm: 20, why: "EB wounds are very painful." }
        ] },
      { type: "choose", tag: "Family", q: "Parents ask about future pregnancies.", sec: "overview",
        teach: "Genetic counselling and prenatal testing discussion. Junctional: recessive; severe forms fatal by age 2.",
        options: [
          { t: "Genetic counselling, including prenatal testing options", ok: true, why: "Recessive EB has 25% recurrence risk per pregnancy (STANDARD genetics).", ref: "EB chapter (Merck)" },
          { t: "No recurrence risk", ok: false, harm: 20, why: "Inherited condition with recurrence risk." },
          { t: "Avoid discussing", ok: false, harm: 15, why: "Counselling is recommended." },
          { t: "Recurrence is certain", ok: false, harm: 15, why: "Risk depends on inheritance type." }
        ] }
    ],
    debrief: `<ul><li><b>Newborn blisters/raw skin after minimal friction</b> → inherited EB.</li>
      <li><b>No tape, no friction;</b> non-adherent/petroleum-jelly dressings.</li>
      <li><b>Lance blisters</b> (trained staff); analgesia; feeding support.</li>
      <li><b>Hoarse cry</b> = junctional (poor prognosis); genetic counselling.</li></ul>`
  });

  /* ===================== 5. Cutaneous lupus ===================== */
  add({
    id: "dle-scalp-scarring-hcq-dose", chapter: "cutaneous-lupus", chapterTitle: "Cutaneous Lupus Erythematosus (incl. Discoid Lupus)",
    title: "Scarring bald patches and dark-rimmed scars", teaser: "A 34-year-old farmer, 60 kg, has scaly plaques on her scalp, ears and cheeks leaving bald scars with pale centres and dark rims. She works all day in the sun and smokes. Screen for SLE, protect from the sun, and dose hydroxychloroquine by weight.", specialty: "Dermatology", hue: 285, level: 3, diff: 5, band: 6,
    badge: "Sun, Smoke, Screen", diagnosis: "Discoid lupus erythematosus",
    patient: "Woman, 34, 60 kg", setting: "Dermatology OPD, JDWNRH",
    vitals: { BP: "122/78", Urine: "no protein", ANA: "weak positive", HR: "76" }, start: 55, target: 8,
    decay: { grace: 8, every: 5, drop: 3, why: "Untreated discoid lupus leaves permanent scarring hair loss." },
    objectives: [
      { t: "Recognise and screen", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Other forms", stages: [7] }
    ],
    pitfalls: [
      { id: "dose", t: "Hydroxychloroquine dose error." },
      { id: "no-sle", t: "No SLE screen." }
    ],
    intro: "<p>A 34-year-old with <b>scaly scarring plaques</b> on scalp, ears and cheeks; <b>sun-exposed work</b>; smoker.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Sun, smoking, joints, mouth ulcers", a: "<b>Outdoor farming all day; smokes; worse in summer; no joint pain, mouth ulcers or fevers.</b>", k: "key", min: 1, why: "Sun and smoking trigger cutaneous lupus; ask about SLE symptoms.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Scalp, ears, face", a: "<b>Red scaly plaques with follicular plugs; scarring alopecia; healed lesions with pale centre and dark rim.</b>", k: "key", min: 1, why: "Classic discoid lesions with scarring and dyspigmentation.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "SLE screen: FBC, urine, creatinine, ANA, dsDNA, complement", tier: 2, tat: 1440, a: "<b>FBC normal; urine clear; ANA weak positive; dsDNA negative.</b>", k: "key", why: "Every patient needs an SLE screen.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Diagnosis?", sec: "glance",
        teach: "Scaly, scarring plaques on scalp, ears or face = discoid lupus; 1–2% of localised DLE progress to SLE. SCLE: ring-shaped sun-provoked rash, no scarring. ACLE: butterfly rash = SLE flare.",
        options: [
          { t: "Discoid lupus erythematosus", ok: true, why: "Scarring scaly plaques with follicular plugging and alopecia.", ref: "Cutaneous lupus chapter [1] (DermNet)" },
          { t: "Psoriasis", ok: false, harm: 15, why: "Psoriasis doesn't cause scarring alopecia." },
          { t: "Tinea capitis", ok: false, harm: 15, why: "Scarring plaques on face and ears fit DLE." },
          { t: "Acute cutaneous lupus", ok: false, harm: 15, why: "ACLE is a butterfly rash without scarring." }
        ] },
      { type: "choose", tag: "Screen", q: "Why screen for SLE?", sec: "overview",
        teach: "Every patient needs an SLE screen. Up to 75% with SLE develop skin signs; first sign in 25%.",
        options: [
          { t: "Skin disease may be the first sign of SLE; screen everyone", ok: true, why: "Skin is the first sign in 25% of SLE.", ref: "Cutaneous lupus chapter (DermNet)" },
          { t: "Only if joints hurt", ok: false, harm: 20, pit: "no-sle", why: "Screen every patient for SLE." },
          { t: "Not needed for discoid lupus", ok: false, harm: 20, pit: "no-sle", why: "Every patient needs an SLE screen." },
          { t: "Kidney biopsy for all", ok: false, harm: 15, why: "Urine and blood screen first." }
        ] },
      { type: "choose", tag: "Foundation", multi: true, q: "Foundation of treatment — select all.", sec: "manage",
        teach: "Sun: SPF 50+ broad-spectrum sunscreen, UPF 50+ clothing, hat; stop smoking; vitamin D; potent topical or intralesional steroid for discoid plaques.",
        options: [
          { t: "SPF 50+ sunscreen, protective clothing, hat", ok: true, why: "Sun protection is the foundation.", ref: "Cutaneous lupus chapter [1] (DermNet)" },
          { t: "Stop smoking", ok: true, why: "Smoking is a listed trigger for cutaneous lupus." },
          { t: "Potent topical or intralesional steroid to plaques", ok: true, why: "Local treatment for discoid plaques." },
          { t: "Sunbathing to 'dry out' lesions", ok: false, harm: 25, why: "Sun exposure triggers lupus." }
        ] },
      { type: "choose", tag: "HCQ", q: "Widespread disease. Hydroxychloroquine dose (60 kg)?", sec: "drugs",
        teach: "Hydroxychloroquine 5 mg/kg actual body weight once daily, maximum 400 mg/day; baseline eye examination. 60 kg → 300 mg/day.",
        options: [
          { t: "300 mg once daily (5 mg/kg), baseline eye exam", ok: true, why: "5 mg/kg × 60 kg = 300 mg, under the 400 mg max.", ref: "Cutaneous lupus chapter [2] (Merck)" },
          { t: "3000 mg daily", ok: false, harm: 35, pit: "dose", why: "Tenfold over-dose: retinal and cardiac toxicity." },
          { t: "30 mg daily", ok: false, harm: 20, pit: "dose", why: "Tenfold under-dose: ineffective." },
          { t: "600 mg daily without eye check", ok: false, harm: 25, pit: "dose", why: "Above the 400 mg max and no eye exam." }
        ] },
      { type: "choose", tag: "SCLE", scene: "<p>A 50-year-old on a new antihypertensive develops <b>ring-shaped scaly plaques on her upper trunk after sun</b>; no scarring.</p>", q: "Next step?", sec: "presentation",
        teach: "SCLE: ring-shaped or psoriasis-like sun-triggered plaques; ~50% mild SLE; 20–40% drug-induced. Drug-induced SCLE: stop the suspect medicine.",
        options: [
          { t: "Subacute cutaneous lupus — review and stop the suspect drug; SLE screen", ok: true, why: "20–40% of SCLE is drug-induced.", ref: "Cutaneous lupus chapter (DermNet)" },
          { t: "Tinea corporis — antifungal", ok: false, harm: 15, why: "Sun-triggered annular plaques with new drug fit SCLE." },
          { t: "Continue the drug", ok: false, harm: 20, why: "Stop the suspect medicine." },
          { t: "Discoid lupus", ok: false, harm: 10, why: "SCLE heals without scarring." }
        ] }
    ],
    debrief: `<ul><li><b>Scaly scarring plaques on scalp/ears/face</b> = DLE; ring-shaped sun rash = SCLE.</li>
      <li><b>SLE screen</b> for everyone.</li>
      <li><b>Sun protection, stop smoking,</b> topical/intralesional steroid.</li>
      <li><b>HCQ 5 mg/kg, max 400 mg</b> (60 kg = 300 mg) + baseline eye exam; stop drugs in SCLE.</li></ul>`
  });
})();
