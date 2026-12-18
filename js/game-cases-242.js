/* Clinical Quest cases, set 242 (18 Dec 2026, session f75a768b): CONSULTANT band 6 — skin judgement 2.
   Dermatitis herpetiformis (G6PD before dapsone), erythema multiforme vs SJS, linear morphoea of the face in a child,
   photodermatoses at altitude, lichen planus and the doma chewer's mouth. Every finding, threshold and dose is taken from
   the named chapter (js/pages/<chapter>.js); points not in it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Dermatitis herpetiformis ===================== */
  add({
    id: "dh-elbows-itch-g6pd-dapsone", chapter: "dermatitis-herpetiformis", chapterTitle: "Dermatitis Herpetiformis",
    title: "Elbows, knees, buttocks — and burning itch", teaser: "A 35-year-old man has months of intensely itchy, scratched papules on both elbows, knees and buttocks, not helped by antihistamines or scabies cream. He eats wheat bread daily. Biopsy beside a lesion shows granular IgA.", specialty: "Dermatology", hue: 35, level: 3, diff: 5, band: 6,
    badge: "G6PD First", diagnosis: "Dermatitis herpetiformis (skin coeliac disease)",
    patient: "Man, 35", setting: "Dermatology clinic, JDWNRH",
    vitals: { Weight: "58 kg", Hb: "12.8", "tTG IgA": "positive", G6PD: "pending" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Itch is unbearable, and dapsone without G6PD testing risks haemolysis." },
    objectives: [
      { t: "Diagnose", stages: [3, 4] },
      { t: "Treat safely", stages: [5, 6] },
      { t: "Cure", stages: [7] }
    ],
    pitfalls: [
      { id: "g6pd", t: "Starting dapsone without a G6PD test." },
      { id: "scabies", t: "Repeated scabies treatment." }
    ],
    intro: "<p>A 35-year-old with <b>symmetric, intensely itchy papules on elbows, knees, buttocks</b>, unhelped by antihistamines or scabicide.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Itch, distribution, family itch, gut, diet", a: "<b>Burning itch for months on elbows, knees, buttocks, scalp; family not itchy; mild bloating only; eats wheat bread and noodles daily.</b>", k: "key", min: 1, why: "Symmetric extensor itch with few gut symptoms; family not itchy argues against scabies.", sec: "presentation" },
        { t: "Iodine, medicines", a: "Uses iodine gargles for sore throat.", k: "ok", min: 1, why: "Iodides worsen dermatitis herpetiformis.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Distribution, lesions, finger webs", a: "<b>Grouped excoriated papules and a few small vesicles on extensor elbows, knees, sacrum, buttocks; no burrows in finger webs.</b>", k: "key", min: 1, why: "Often only excoriations because vesicles rupture; no burrows.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Perilesional biopsy with immunofluorescence, coeliac serology, G6PD", tier: 3, tat: 120, a: "<b>Granular IgA in dermal papillae; tTG IgA positive; G6PD normal.</b>", k: "key", why: "Granular IgA confirms; G6PD before dapsone.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "ddx",
        teach: "DH: skin manifestation of coeliac disease; perilesional biopsy shows granular IgA. Linear IgA disease: linear (not granular). Bullous pemphigoid: older, large tense bullae. Scabies: burrows, family itchy.",
        options: [
          { t: "Dermatitis herpetiformis — granular IgA, coeliac serology positive", ok: true, why: "Granular IgA and positive tTG confirm DH.", ref: "DH chapter [1]" },
          { t: "Scabies — treat again", ok: false, harm: 15, pit: "scabies", why: "No burrows and family not itchy." },
          { t: "Linear IgA disease", ok: false, harm: 10, why: "Linear IgA is linear, not granular." },
          { t: "Bullous pemphigoid", ok: false, harm: 10, why: "Pemphigoid has large tense bullae in the elderly." }
        ] },
      { type: "choose", tag: "Dapsone", q: "G6PD normal. Quick relief?", sec: "drugs",
        teach: "Dapsone: adults 50 mg once daily; children 0.5 mg/kg; relief within 2–3 days; raise weekly up to 300 mg/day if needed; most need 50–150 mg/day. Dapsone 50 mg on NEML.",
        options: [
          { t: "Dapsone 50 mg once daily", ok: true, why: "Adult starting dose; relief in 2–3 days.", ref: "DH chapter [1]" },
          { t: "Dapsone 500 mg daily", ok: false, harm: 30, why: "Tenfold overdose; maximum is 300 mg/day." },
          { t: "Dapsone 5 mg daily", ok: false, harm: 15, why: "Tenfold under-dose of 50 mg." },
          { t: "Antihistamines only", ok: false, harm: 10, why: "They didn't help; dapsone gives relief." }
        ] },
      { type: "choose", tag: "Monitor", multi: true, q: "Dapsone monitoring — select all.", sec: "drugs",
        teach: "Monitor for haemolysis (highest risk after 1 month, worse in G6PD deficiency), methaemoglobinaemia, hepatitis, agranulocytosis, dapsone hypersensitivity syndrome, motor neuropathy. G6PD deficiency: test first.",
        options: [
          { t: "Haemolysis — highest risk after 1 month", ok: true, why: "A listed dapsone adverse effect.", ref: "DH chapter [1]" },
          { t: "Methaemoglobinaemia", ok: true, why: "A listed dapsone adverse effect.", ref: "DH chapter [1]" },
          { t: "Agranulocytosis and hepatitis", ok: true, why: "Both are listed dapsone adverse effects.", ref: "DH chapter [1]" },
          { t: "No monitoring needed if G6PD normal", ok: false, harm: 20, pit: "g6pd", why: "Haemolysis and agranulocytosis still occur." }
        ] },
      { type: "choose", tag: "Child", scene: "<p>His <b>9-year-old son, 26 kg</b>, has the same rash and positive serology; G6PD normal.</p>", q: "Dapsone dose?", sec: "populations",
        teach: "Children: dapsone 0.5 mg/kg/day. 0.5 × 26 = 13 mg/day.",
        options: [
          { t: "0.5 mg/kg × 26 kg = 13 mg daily", ok: true, why: "Correct paediatric arithmetic.", ref: "DH chapter [1]" },
          { t: "130 mg daily", ok: false, harm: 30, why: "That is a tenfold overdose." },
          { t: "Adult 50 mg daily", ok: false, harm: 20, why: "About four times his weight-based dose." },
          { t: "1.3 mg daily", ok: false, harm: 15, why: "That is a tenfold under-dose." }
        ] },
      { type: "choose", tag: "Cure", q: "Definitive treatment?", sec: "manage",
        teach: "Strict lifelong gluten-free diet — definitive; slow to work. Wheat, barley, rye contain gluten; rice, maize, buckwheat and potatoes are naturally gluten-free (buckwheat products may be mixed with wheat). Avoid iodides.",
        options: [
          { t: "Strict lifelong gluten-free diet (rice, maize, potatoes; check buckwheat products); stop iodine gargles", ok: true, why: "Diet is definitive; iodides worsen DH.", ref: "DH chapter [1] (Bhutan note)" },
          { t: "Dapsone alone for life, diet unnecessary", ok: false, harm: 15, why: "Diet is the definitive treatment." },
          { t: "Gluten-free for 2 weeks", ok: false, harm: 15, why: "The gluten-free diet is lifelong." },
          { t: "Swap wheat for barley", ok: false, harm: 15, why: "Barley also contains gluten." }
        ] }
    ],
    debrief: `<ul><li><b>Symmetric itchy extensor papules</b> + granular IgA = DH (skin coeliac).</li>
      <li><b>G6PD first</b>; dapsone 50 mg daily (child 0.5 mg/kg → 26 kg = 13 mg).</li>
      <li>Monitor haemolysis, MetHb, hepatitis, agranulocytosis.</li>
      <li><b>Lifelong gluten-free diet</b>; avoid iodides.</li></ul>`
  });

  /* ===================== 2. Erythema multiforme ===================== */
  add({
    id: "em-cold-sore-targets-not-sjs", chapter: "erythema-multiforme", chapterTitle: "Erythema Multiforme",
    title: "Targets after a cold sore", teaser: "A 24-year-old woman has fixed target lesions on her hands and forearms and a few mouth sores, a week after a cold sore. This is her fourth episode in a year. The ward wants to stop her antiepileptic and call it SJS.", specialty: "Dermatology", hue: 330, level: 3, diff: 5, band: 6,
    badge: "Target or Trunk?", diagnosis: "Recurrent HSV-associated erythema multiforme (major)",
    patient: "Woman, 24", setting: "Dermatology ward, JDWNRH",
    vitals: { Temp: "37.4", HR: "84", BP: "116/72", "Mouth intake": "reduced" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Mislabelling EM as SJS or the reverse both cause harm." },
    objectives: [
      { t: "Distinguish from SJS", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Prevent recurrence", stages: [7] }
    ],
    pitfalls: [
      { id: "sjs", t: "Missing SJS — purpuric macules and blisters on trunk and face." },
      { id: "dose", t: "Aciclovir dose error." }
    ],
    intro: "<p>A 24-year-old with <b>fixed target lesions on the limbs</b> and <b>mouth sores</b> a week after a <b>cold sore</b>; fourth episode.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Cold sore, previous episodes, drugs, cough", a: "<b>Cold sore 7 days ago; three similar episodes this year each after cold sores, each settling in about 4 weeks. On levetiracetam for 3 years, unchanged. No cough.</b>", k: "key", min: 1, why: "Recurrent after HSV, long-standing drug unchanged; no Mycoplasma clue.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Lesion morphology, distribution, mucosa, eyes, skin detachment", a: "<b>Fixed target lesions — dark centre, pale ring, red halo — on hands, forearms, knees. A few oral erosions. Trunk and face clear; no blisters or detachment; eyes normal.</b>", k: "key", min: 1, why: "Acral targets with mucosa = EM major; trunk spared, no detachment argues against SJS.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Clinical; HSV swab of a recent cold sore if present", tier: 2, tat: 60, a: "<b>No active cold sore to swab. Diagnosis is clinical.</b>", k: "key", why: "EM is a clinical diagnosis.", sec: "invest" }
      ] },
      { type: "choose", tag: "EM or SJS", q: "Which?", sec: "ddx",
        teach: "Fixed target lesions on the limbs, often after a cold sore = EM; HSV commonest. Widespread purpuric macules and blisters on trunk and face suggest SJS. EM is a separate entity from SJS. Mucosal involvement = EM major.",
        options: [
          { t: "Erythema multiforme major — HSV-associated", ok: true, why: "Acral targets after HSV with oral lesions.", ref: "EM chapter (Merck; DermNet)" },
          { t: "Stevens-Johnson syndrome from levetiracetam", ok: false, harm: 15, why: "No truncal purpuric macules or blisters; drug unchanged for 3 years." },
          { t: "Urticaria", ok: false, harm: 10, why: "Urticaria moves within 24 h; these are fixed." },
          { t: "Fixed drug eruption", ok: false, harm: 10, why: "FDE recurs at the same site with a drug." }
        ] },
      { type: "choose", tag: "Danger", multi: true, q: "Which features would make you think SJS/TEN instead? Select all.", sec: "ddx",
        teach: "Widespread purpuric macules, blisters, trunk/face (Merck). The key safety task is to tell EM from SJS — blistering on the trunk needs urgent referral.",
        options: [
          { t: "Widespread purpuric macules on the trunk", ok: true, why: "Truncal purpuric macules suggest SJS.", ref: "EM chapter (Merck)" },
          { t: "Blisters and skin detachment on trunk or face", ok: true, why: "Blistering on the trunk suggests SJS/TEN.", ref: "EM chapter (Merck; Bhutan note)" },
          { t: "A recently started drug", ok: true, why: "Drugs are the usual SJS cause. STANDARD (not in chapter)." },
          { t: "Classic acral targets after a cold sore", ok: false, harm: 15, pit: "sjs", why: "That is the classic EM pattern." }
        ] },
      { type: "choose", tag: "Now", q: "Treatment of this episode?", sec: "manage",
        teach: "Remove or treat the cause; symptomatic care; mouth care and fluids if oral lesions. Severe mucosal disease or eye involvement → specialist. Resolves in ~4 weeks.",
        options: [
          { t: "Symptomatic care, mouth care and fluids; continue levetiracetam", ok: true, why: "EM is self-limited; the drug isn't the cause.", ref: "EM chapter (Merck)" },
          { t: "Stop levetiracetam abruptly", ok: false, harm: 25, why: "Abrupt antiepileptic withdrawal risks seizures; HSV is the cause." },
          { t: "IV immunoglobulin", ok: false, harm: 15, why: "IVIG is not needed for EM." },
          { t: "Burns-unit transfer", ok: false, harm: 10, why: "There is no skin detachment." }
        ] },
      { type: "choose", tag: "Prevent", q: "Fourth HSV-associated episode. Prevention?", sec: "drugs",
        teach: "Recurrent HSV-associated: aciclovir 400 mg every 12 h, famciclovir 250 mg every 12 h or valaciclovir 500 mg every 12 h for 6 months. Check local oral aciclovir availability (NEML lists eye ointment).",
        options: [
          { t: "Aciclovir 400 mg every 12 hours for 6 months", ok: true, why: "The chapter's suppressive regimen.", ref: "EM chapter (Merck)" },
          { t: "Aciclovir 4000 mg every 12 hours", ok: false, harm: 30, pit: "dose", why: "Tenfold overdose — renal toxicity risk." },
          { t: "Aciclovir 400 mg every 12 hours for 5 days", ok: false, harm: 15, why: "Suppression is for 6 months." },
          { t: "Aciclovir eye ointment to the skin", ok: false, harm: 10, why: "Eye ointment doesn't suppress HSV systemically." }
        ] },
      { type: "choose", tag: "Child", scene: "<p>A <b>9-year-old with a chest infection</b> develops target lesions.</p>", q: "Likely trigger?", sec: "populations",
        teach: "Children with chest infection: Mycoplasma. Remove or treat the cause (treat Mycoplasma).",
        options: [
          { t: "Mycoplasma — treat the infection", ok: true, why: "Mycoplasma triggers EM in children with chest infection.", ref: "EM chapter (Merck)" },
          { t: "HSV — start aciclovir only", ok: false, harm: 10, why: "The clue is chest infection, pointing to Mycoplasma." },
          { t: "Vaccine — never vaccinate again", ok: false, harm: 15, why: "The chest infection is the likely trigger." },
          { t: "SJS — burns unit", ok: false, harm: 10, why: "Targets without detachment are EM." }
        ] }
    ],
    debrief: `<ul><li><b>Fixed acral targets after a cold sore</b> = EM; mucosa = major.</li>
      <li><b>Truncal purpuric macules/blisters</b> → think SJS, urgent referral.</li>
      <li>Supportive care; don't stop a long-standing drug wrongly.</li>
      <li><b>Recurrent:</b> aciclovir 400 mg 12-hourly × 6 months. Child with chest infection → Mycoplasma.</li></ul>`
  });

  /* ===================== 3. Morphoea ===================== */
  add({
    id: "morphoea-girl-forehead-band-mtx", chapter: "morphoea", chapterTitle: "Morphoea (Localised Scleroderma)",
    title: "A band down the forehead", teaser: "A 7-year-old girl has a firm, shiny band running from her scalp down her forehead, with hair loss along it and a lilac edge that is spreading. Her mother was told it's a 'birthmark that will fade'. The edge says otherwise.", specialty: "Dermatology", hue: 290, level: 3, diff: 5, band: 6,
    badge: "Active Edge", diagnosis: "Linear morphoea of the face (en coup de sabre), active",
    patient: "Girl, 7", setting: "Paediatric dermatology, JDWNRH",
    vitals: { Weight: "22 kg", BP: "98/62", Raynaud: "no", Seizures: "none" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Active linear morphoea of the face can damage fat, bone and rarely brain." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Treat severity", stages: [5, 6] },
      { t: "Long term", stages: [7] }
    ],
    pitfalls: [
      { id: "wait", t: "Watching an active facial linear morphoea." },
      { id: "ssc", t: "Labelling it systemic sclerosis." }
    ],
    intro: "<p>A 7-year-old with a <b>firm shiny forehead band</b>, <b>hair loss</b>, and a <b>spreading lilac edge</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, spread, Raynaud, swallowing, seizures, headache", a: "<b>Started 8 months ago as a pink patch, now a band 6 cm long and spreading. No Raynaud, no swallowing trouble, no seizures or headaches.</b>", k: "key", min: 1, why: "No Raynaud or organ picture distinguishes morphoea from systemic sclerosis; ask about brain involvement.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Band, edge, face symmetry, eyes, fingers", a: "<b>Linear indurated ivory band from frontal scalp to eyebrow with lilac edge and scarring hair loss; slight forehead dent. No facial asymmetry; fingers normal.</b>", k: "key", min: 1, why: "Lilac edge = active; dent suggests deep involvement.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Clinical diagnosis; baseline bloods before methotrexate", tier: 2, tat: 60, a: "<b>FBC, LFT, renal function normal.</b>", k: "key", why: "Baseline bloods before systemic therapy. STANDARD (not in chapter).", sec: "invest" }
      ] },
      { type: "choose", tag: "Type", q: "Subtype?", sec: "glance",
        teach: "Craniofacial linear (en coup de sabre): band on forehead/scalp; may involve fat, bone, rarely brain. Linear commonest in children. Parry-Romberg: hemifacial atrophy. Morphoea does not affect internal organs like systemic sclerosis.",
        options: [
          { t: "Linear morphoea, craniofacial (en coup de sabre), active", ok: true, why: "Forehead band with lilac edge in a child.", ref: "Morphoea chapter (DermNet)" },
          { t: "Systemic sclerosis", ok: false, harm: 20, pit: "ssc", why: "No Raynaud or organ fibrosis." },
          { t: "Birthmark that will fade", ok: false, harm: 25, pit: "wait", why: "It appeared at 6 and is spreading." },
          { t: "Plaque morphoea", ok: false, harm: 10, why: "Plaque type is oval patches, commoner in adults." }
        ] },
      { type: "choose", tag: "Severity", q: "Paediatric linear on the face. Treatment level?", sec: "manage",
        teach: "Severe (deep, paediatric linear, face): methotrexate ± systemic corticosteroid (oral or IV pulses), or mycophenolate ± corticosteroid; usually for at least 2–4 years. Methotrexate dose by specialist. A child with a linear band on a limb or the face needs early specialist referral.",
        options: [
          { t: "Severe — specialist methotrexate ± systemic corticosteroid, for at least 2–4 years", ok: true, why: "Paediatric facial linear morphoea is severe.", ref: "Morphoea chapter (DermNet)" },
          { t: "Topical steroid only and review in a year", ok: false, harm: 25, pit: "wait", why: "Topicals are for mild superficial disease." },
          { t: "Methotrexate for 3 months only", ok: false, harm: 15, why: "Treatment usually lasts at least 2–4 years." },
          { t: "Cosmetic surgery now", ok: false, harm: 20, why: "Treat active disease first." }
        ] },
      { type: "choose", tag: "MTX", multi: true, q: "Methotrexate safety — select all.", sec: "drugs",
        teach: "Methotrexate dose by specialist; years of treatment. NEML lists methotrexate 2.5 mg. STANDARD (not in chapter): methotrexate for skin disease is given ONCE WEEKLY with folic acid; daily dosing has caused deaths.",
        options: [
          { t: "Methotrexate is given once weekly, never daily", ok: true, why: "STANDARD (not in chapter): daily dosing has caused fatal toxicity." },
          { t: "Specialist sets the dose", ok: true, why: "The chapter states dose by specialist.", ref: "Morphoea chapter (DermNet)" },
          { t: "Blood monitoring during treatment", ok: true, why: "STANDARD (not in chapter): marrow and liver monitoring." },
          { t: "Take the 2.5 mg tablets every day", ok: false, harm: 30, why: "Daily methotrexate is a fatal error." }
        ] },
      { type: "choose", tag: "Mild", scene: "<p>Her <b>mother, 38</b>, has <b>two small superficial oval plaques</b> on her trunk.</p>", q: "Treatment?", sec: "manage",
        teach: "Mild (limited, superficial): topical corticosteroid, tacrolimus ointment, calcipotriol, imiquimod; phototherapy where available. NEML: tacrolimus 0.1%.",
        options: [
          { t: "Topical corticosteroid or tacrolimus 0.1% ointment", ok: true, why: "Mild plaque morphoea is treated topically.", ref: "Morphoea chapter (DermNet)" },
          { t: "Methotrexate", ok: false, harm: 15, why: "Systemic therapy is for severe disease." },
          { t: "Surgery", ok: false, harm: 15, why: "Topical treatment comes first." },
          { t: "No treatment ever", ok: false, harm: 10, why: "Topicals help symptoms and activity." }
        ] },
      { type: "choose", tag: "Course", q: "Counsel the family on course.", sec: "manage",
        teach: "Inactive in 3–5 years; may relapse. Physiotherapy for joints with care during active disease. Moisturise and treat itch.",
        options: [
          { t: "Usually inactive in 3–5 years but may relapse; long follow-up", ok: true, why: "Matches the chapter's course.", ref: "Morphoea chapter (DermNet)" },
          { t: "It will spread to her lungs and kidneys", ok: false, harm: 15, pit: "ssc", why: "Morphoea doesn't affect internal organs." },
          { t: "Cured once the edge fades — stop follow-up", ok: false, harm: 15, why: "Relapse can occur after years." },
          { t: "It is contagious", ok: false, harm: 10, why: "Morphoea is not infectious." }
        ] }
    ],
    debrief: `<ul><li><b>Firm shiny band with lilac edge</b>, no Raynaud/organs = morphoea, not SSc.</li>
      <li><b>Paediatric linear / face / deep</b> = severe → methotrexate ± steroids for 2–4 years.</li>
      <li>Methotrexate <b>weekly</b> (STANDARD).</li>
      <li>Mild plaques: topical steroid/tacrolimus. Inactive 3–5 years; may relapse.</li></ul>`
  });

  /* ===================== 4. Photodermatoses ===================== */
  add({
    id: "photo-herder-spring-ple-vs-drug", chapter: "photodermatoses", chapterTitle: "Sun-induced rashes (photodermatoses and photosensitivity)",
    title: "Spring rash on the yak herder", teaser: "A 32-year-old woman returns from the high pastures with an itchy papular rash on her face, V of neck and forearms, sparing under the chin and behind the ears. It happens every spring and fades by summer. Her neighbour's rash is different.", specialty: "Dermatology", hue: 45, level: 3, diff: 5, band: 6,
    badge: "Shade Lines", diagnosis: "Polymorphous light eruption",
    patient: "Woman, 32", setting: "District hospital OPD, Gasa",
    vitals: { Temp: "36.8", BP: "112/70", "Joint pain": "none", "Mouth ulcers": "none" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Missed lupus, porphyria or pellagra can cause serious harm." },
    objectives: [
      { t: "Name the pattern", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Drug photosensitivity", stages: [7] }
    ],
    pitfalls: [
      { id: "lupus", t: "Missing lupus or porphyria." },
      { id: "dose", t: "Antihistamine dose error." }
    ],
    intro: "<p>A 32-year-old herder with an <b>itchy spring rash on sun-exposed skin</b>, sparing shaded areas.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Timing after sun, season, drugs, systemic", a: "<b>Rash a few hours after strong sun, lasts days; every spring, improves by summer. No new medicines or creams. No joint pain, mouth ulcers, hair loss, dark urine or diarrhoea.</b>", k: "key", min: 1, why: "Hours after sun, spring, improving with repeated exposure = PLE; systemic clues screen for lupus, porphyria, pellagra.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Distribution, lesions, shaded sites", a: "<b>Itchy papules and small plaques on face, V of neck, backs of hands and forearms; sparing under chin, behind ears, under watch strap.</b>", k: "key", min: 1, why: "Sharp edges at clothing and sparing of shaded areas = photosensitivity.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ANA/ENA if lupus features; clinical otherwise", tier: 2, tat: 60, a: "<b>Not needed now — no lupus features. Clinical diagnosis.</b>", k: "key", why: "Systemic clues guide testing for lupus and porphyria.", sec: "invest" }
      ] },
      { type: "choose", tag: "Type", q: "Which photodermatosis?", sec: "ddx",
        teach: "PLE: 30 min to hours (sometimes days); itchy papules, vesicles, plaques; spring/early summer; improves with repeated exposure. Solar urticaria: minutes, wheals fading within hours. Phototoxic: exaggerated sunburn. Photoallergic: eczema 1–3 days, may spread.",
        options: [
          { t: "Polymorphous light eruption", ok: true, why: "Hours after sun, spring, improves with exposure.", ref: "Photodermatoses chapter (Merck)" },
          { t: "Solar urticaria", ok: false, harm: 10, why: "Solar urticaria is wheals within minutes." },
          { t: "Phototoxic drug reaction", ok: false, harm: 10, why: "She has no new drug or cream." },
          { t: "Pellagra", ok: false, harm: 10, why: "No diarrhoea, confusion or Casal necklace." }
        ] },
      { type: "choose", tag: "Do not miss", multi: true, q: "Which systemic clues would point elsewhere? Select all.", sec: "ddx",
        teach: "Lupus: joint pain, mouth ulcers, alopecia. Porphyria cutanea tarda: blisters and fragility on hands, dark urine. Pellagra: diarrhoea and confusion (Casal necklace). Children with severe sunburn after little exposure, freckling, early skin cancers → XP.",
        options: [
          { t: "Joint pain, mouth ulcers, alopecia — lupus", ok: true, why: "These are the listed lupus clues.", ref: "Photodermatoses chapter (Merck)" },
          { t: "Hand blisters, skin fragility, dark urine — porphyria", ok: true, why: "These are the listed porphyria clues.", ref: "Photodermatoses chapter (Merck)" },
          { t: "Diarrhoea and confusion — pellagra", ok: true, why: "These are the listed pellagra clues.", ref: "Photodermatoses chapter (Merck)" },
          { t: "Improvement over the summer", ok: false, harm: 10, pit: "lupus", why: "That is typical of PLE, not a red flag." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment?", sec: "drugs",
        teach: "All: shade 10 am–4 pm; hat, long sleeves, sunglasses; broad-spectrum SPF ≥ 30 reapplied every 2 h (EXPERT OPINION). PLE: moderate-potency topical steroid for flares; cetirizine 10 mg daily for itch; severe → narrowband UVB hardening in early spring.",
        options: [
          { t: "Sun protection with SPF ≥ 30, moderate topical steroid for flares, cetirizine 10 mg daily", ok: true, why: "This is the chapter plan for PLE.", ref: "Photodermatoses chapter (Merck; EXPERT OPINION)" },
          { t: "Cetirizine 100 mg daily", ok: false, harm: 25, pit: "dose", why: "Tenfold overdose of 10 mg." },
          { t: "Potent steroid on the face for months", ok: false, harm: 15, why: "Short courses only on the face." },
          { t: "More sun to toughen the skin at noon", ok: false, harm: 15, why: "Hardening is controlled phototherapy, not noon sun." }
        ] },
      { type: "choose", tag: "Altitude", q: "Why does altitude matter here?", sec: "populations",
        teach: "UV radiation is intense at Bhutan's altitudes and with snow reflection, so sunburn and sun-related rashes are common among farmers, herders, trekkers. Window glass lets UVA pass.",
        options: [
          { t: "UV is more intense at altitude and with snow reflection", ok: true, why: "The chapter's Bhutan note.", ref: "Photodermatoses chapter (Bhutan note)" },
          { t: "Cold causes the rash", ok: false, harm: 10, why: "The rash is driven by UV light." },
          { t: "Yak contact causes it", ok: false, harm: 10, why: "Distribution follows sun exposure." },
          { t: "Window glass blocks all UV", ok: false, harm: 10, why: "UVA passes through glass." }
        ] },
      { type: "choose", tag: "Drug", scene: "<p>Her <b>neighbour</b> started a new tablet last week and now has <b>exaggerated sunburn</b> sharply limited to exposed skin, appearing hours after sun.</p>", q: "Management?", sec: "manage",
        teach: "Phototoxic: drug absorbs UV → free radicals (anyone, dose-related); exaggerated sunburn on exposed skin only. Stop the agent, cool compresses, topical steroid. Stop or change a photosensitising drug when possible.",
        options: [
          { t: "Phototoxic reaction — stop or change the drug, cool compresses, topical steroid", ok: true, why: "The chapter's phototoxic plan.", ref: "Photodermatoses chapter (Merck)" },
          { t: "Continue the drug and use more sunscreen only", ok: false, harm: 15, why: "Stop or change the drug when possible." },
          { t: "Treat as PLE with hardening", ok: false, harm: 10, why: "This is drug-induced phototoxicity." },
          { t: "Antibiotic for cellulitis", ok: false, harm: 10, why: "Sharp sun-limited edges mean photosensitivity." }
        ] }
    ],
    debrief: `<ul><li><b>Sun-exposed, sharp edges, shaded sparing</b> = photosensitivity.</li>
      <li><b>PLE:</b> hours, spring, improves; solar urticaria minutes; phototoxic = drug sunburn.</li>
      <li>Screen lupus, porphyria, pellagra.</li>
      <li>SPF ≥ 30, shade; topical steroid; cetirizine 10 mg. Altitude and snow intensify UV.</li></ul>`
  });

  /* ===================== 5. Lichen planus ===================== */
  add({
    id: "lp-thiazide-wrists-doma-mouth", chapter: "lichen-planus", chapterTitle: "Lichen Planus",
    title: "Purple wrists and a white mouth", teaser: "A 45-year-old man has very itchy purple bumps on both wrists and shins for two months and white lacy lines in his mouth. He started a thiazide four months ago. He chews doma daily, and one white patch on his gum does not look lacy.", specialty: "Dermatology", hue: 265, level: 3, diff: 5, band: 6,
    badge: "Biopsy the Odd Patch", diagnosis: "Lichen planus (possible lichenoid drug eruption) with a suspicious oral patch",
    patient: "Man, 45", setting: "Dermatology clinic, JDWNRH",
    vitals: { BP: "136/86", Weight: "70 kg", ALT: "pending", "HCV/HBV": "pending" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "A missed oral cancer in a doma chewer is lethal." },
    objectives: [
      { t: "Recognise and screen", stages: [3, 4] },
      { t: "Treat the skin", stages: [5, 6] },
      { t: "Oral safety", stages: [7] }
    ],
    pitfalls: [
      { id: "label", t: "Labelling a fixed white or red patch in a doma chewer as lichen planus." },
      { id: "lido", t: "Lidocaine overdose for oral pain." }
    ],
    intro: "<p>A 45-year-old with <b>itchy violaceous papules</b>, <b>lacy oral lines</b>, a new <b>thiazide</b>, and a <b>non-lacy gum patch</b> from <b>doma</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Itch, sites, drugs, doma, liver risk", a: "<b>Very itchy wrists and shins 2 months; hydrochlorothiazide started 4 months ago; chews doma daily for 20 years; had a transfusion in 2005.</b>", k: "key", min: 1, why: "Thiazides trigger lichenoid eruptions; hepatitis C is associated; doma raises oral cancer risk.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Skin, mouth, genitals, nails, scalp", a: "<b>Flat-topped shiny violaceous polygonal papules on flexor wrists and shins with Koebner lines. Wickham striae both buccal mucosae. A 1.5 cm fixed white patch on the lower gum where he holds the quid, not lacy.</b>", k: "key", min: 1, why: "Classic LP, plus a fixed patch at the quid site that needs biopsy.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "HCV, HBV, LFT; biopsy of the gum patch", tier: 3, tat: 120, a: "<b>HCV antibody positive, ALT 68; HBV negative. Gum biopsy: dysplasia (leukoplakia), not lichen planus.</b>", k: "key", why: "Check HCV/HBV and liver; biopsy a fixed patch in a doma user.", sec: "invest" }
      ] },
      { type: "choose", tag: "Screen", multi: true, q: "Select all that are correct.", sec: "ddx",
        teach: "Check drug history (beta-blockers, NSAIDs, ACE inhibitors, thiazides, antimalarials); hepatitis B/C and liver tests. Doma chewers with white or red oral patches need biopsy to exclude oral cancer — do not label them lichen planus. Candidiasis wipes off.",
        options: [
          { t: "The thiazide may be a trigger — discuss changing it", ok: true, why: "Thiazides are listed triggers.", ref: "Lichen planus chapter [1]" },
          { t: "HCV positive — refer for hepatitis C care", ok: true, why: "LP is associated with hepatitis C.", ref: "Lichen planus chapter [1]" },
          { t: "Biopsy the fixed gum patch — he chews doma", ok: true, why: "Fixed patches in doma users need biopsy.", ref: "Lichen planus chapter (Bhutan note)" },
          { t: "All the white patches are lichen planus", ok: false, harm: 30, pit: "label", why: "The gum patch is dysplasia." }
        ] },
      { type: "choose", tag: "Skin", q: "Limb lesions. First-line?", sec: "drugs",
        teach: "Localised skin: high-potency topical steroid (clobetasol, betamethasone) for limbs; low-potency for face, groin, axillae; limit courses. Stop suspected trigger drugs (clearing takes weeks–months). Itch: cetirizine.",
        options: [
          { t: "High-potency topical steroid (clobetasol or betamethasone) for limbs; antihistamine for itch", ok: true, why: "First-line for limb lesions.", ref: "Lichen planus chapter [1]" },
          { t: "Clobetasol on the face for months", ok: false, harm: 15, why: "Low-potency for face; limit courses." },
          { t: "Antifungal cream", ok: false, harm: 10, why: "Lichen planus is not fungal." },
          { t: "Antibiotics", ok: false, harm: 10, why: "LP is T-cell mediated, not infection." }
        ] },
      { type: "choose", tag: "Severe", scene: "<p>Weeks later his LP becomes <b>generalised and severe</b>.</p>", q: "Systemic option?", sec: "drugs",
        teach: "Generalised/severe: prednisolone ~20 mg/day for 2–6 weeks then taper (rebound possible; no long-term use); acitretin; narrowband UVB. Thick plaques: intralesional triamcinolone 5–10 mg/mL every 4 weeks.",
        options: [
          { t: "Prednisolone about 20 mg/day for 2–6 weeks, then taper", ok: true, why: "The chapter's short systemic course.", ref: "Lichen planus chapter [1]" },
          { t: "Prednisolone 200 mg/day", ok: false, harm: 30, why: "That is a tenfold overdose." },
          { t: "Prednisolone 20 mg/day indefinitely", ok: false, harm: 20, why: "The chapter says no long-term use." },
          { t: "Intralesional triamcinolone 50 mg/mL", ok: false, harm: 20, why: "Tenfold above the 5–10 mg/mL range; atrophy risk." }
        ] },
      { type: "choose", tag: "Mouth pain", q: "Erosive oral LP pain. Lidocaine gel limit?", sec: "drugs",
        teach: "Oral: topical steroid in adhesive base, tacrolimus 0.1% ointment; lignocaine gel / viscous lidocaine for painful erosions — adult maximum 200 mg per dose, 4 times daily.",
        options: [
          { t: "Adult maximum 200 mg lidocaine per dose, up to 4 times daily", ok: true, why: "This is the chapter dose limit.", ref: "Lichen planus chapter [1]" },
          { t: "2,000 mg per dose", ok: false, harm: 30, pit: "lido", why: "Tenfold overdose — seizures and arrhythmia." },
          { t: "As often as he likes", ok: false, harm: 25, pit: "lido", why: "Unlimited use risks lidocaine toxicity." },
          { t: "Swallow the gel to numb the stomach", ok: false, harm: 15, why: "Swallowing increases systemic absorption." }
        ] },
      { type: "choose", tag: "Leukoplakia", q: "The gum biopsy shows dysplasia. Next?", sec: "scenarios",
        teach: "Oral: leukoplakia/carcinoma — fixed patch/ulcer in tobacco or doma user — biopsy. Doma chewers with white or red patches need biopsy to exclude oral cancer.",
        options: [
          { t: "Refer to oral/maxillofacial surgery and help him stop doma", ok: true, why: "Dysplasia is premalignant and needs specialist care.", ref: "Lichen planus chapter (Bhutan note)" },
          { t: "Treat as lichen planus with steroid paste", ok: false, harm: 25, pit: "label", why: "Dysplasia is not lichen planus." },
          { t: "Antifungal mouthwash", ok: false, harm: 15, why: "This is dysplasia, not candidiasis." },
          { t: "Review in 5 years", ok: false, harm: 25, why: "Premalignant lesions need prompt specialist care." }
        ] }
    ],
    debrief: `<ul><li><b>Flat violaceous itchy papules + Wickham striae</b> = LP.</li>
      <li>Check drugs (thiazides), <b>HCV/HBV</b>, LFT.</li>
      <li><b>Doma chewer's fixed white/red patch</b> → biopsy, never assume LP.</li>
      <li>Potent topical steroid limbs; prednisolone ~20 mg 2–6 weeks for severe; lidocaine ≤ 200 mg/dose.</li></ul>`
  });
})();
