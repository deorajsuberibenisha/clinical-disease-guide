/* Clinical Quest cases, set 268 (19 Dec 2026, session f75a768b): CONSULTANT band 6 — skin 6.
   Perioral dermatitis from a steroid "fairness" cream, granuloma annulare treated as ringworm (and a numb ring that is
   leprosy), lichen simplex chronicus of the ankle, discoid eczema mistaken for tinea, and a dark nail band with
   Hutchinson sign. Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points
   not in it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Perioral dermatitis ===================== */
  add({
    id: "perioral-fairness-cream-clobetasol-rebound", chapter: "perioral-dermatitis", chapterTitle: "Perioral dermatitis",
    title: "The cream that made her face worse", teaser: "A 27-year-old woman has burning red bumps and pustules around her mouth and nose for 4 months. She uses a 'fairness' cream from across the border that contains clobetasol with an antifungal and antibiotic. Each time she stops it, the rash flares, so she applies more.", specialty: "Dermatology", hue: 0, level: 3, diff: 5, band: 6,
    badge: "Zero Therapy", diagnosis: "Steroid-induced perioral dermatitis",
    patient: "Woman, 27", setting: "Skin OPD, JDWNRH",
    vitals: { Lesions: "1–2 mm papules, pustules", "Lip border": "spared", Comedones: "none", Pregnant: "no" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Continued steroid deepens dependence and skin damage." },
    objectives: [
      { t: "Recognise and trigger", stages: [3, 4] },
      { t: "Withdraw and treat", stages: [5, 6] },
      { t: "Children and pregnancy", stages: [7] }
    ],
    pitfalls: [
      { id: "steroid", t: "Continuing or adding steroid." },
      { id: "dose", t: "Drug dose error." }
    ],
    intro: "<p>Burning papules and pustules round the mouth that <b>spare the lip border</b>, after a <b>clobetasol fairness cream</b>.</p>",
    stages: [
      { type: "history", q: "Ask about every product.", hint: "Each step takes about 1 minute.", items: [
        { t: "Creams, inhalers, nasal sprays, toothpaste, moisturisers", a: "<b>Mixed fairness cream (clobetasol + antifungal + antibiotic) daily for 6 months; fluoride toothpaste; heavy night cream; no inhaler or nasal spray; burning more than itch.</b>", k: "key", min: 1, why: "Ask about every product on the face, especially steroids.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Distribution, lip border, comedones, eyes", a: "<b>Red papules and pustules at nasolabial folds, around mouth and nose; clear rim along the lip border; a few periocular papules; no comedones.</b>", k: "key", min: 1, why: "Lip-border sparing, periocular papules, no comedones.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Clinical diagnosis", tier: 1, tat: 10, a: "<b>Clinical: perioral dermatitis.</b>", k: "key", why: "The pattern and trigger make the diagnosis.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "ddx",
        teach: "Perioral dermatitis: papulopustular from nasolabial folds, sparing the lip border; main trigger steroids. Acne: comedones. Rosacea: older, flushing, central face. Lip-licking: includes lip border.",
        options: [
          { t: "Perioral dermatitis triggered by the steroid cream", ok: true, why: "Lip-border sparing papulopustules after a steroid.", ref: "Perioral dermatitis chapter (Merck)" },
          { t: "Acne", ok: false, harm: 10, why: "There are no comedones, so not acne." },
          { t: "Rosacea", ok: false, harm: 10, why: "She is young, without flushing, and it's perioral." },
          { t: "Fungal infection needing more antifungal", ok: false, harm: 15, pit: "steroid", why: "The mixed cream is the trigger." }
        ] },
      { type: "choose", tag: "Flare", q: "Why does it flare when she stops?", sec: "patho",
        teach: "Steroid suppresses then rebounds → dependence. Expect rebound flare on stopping.",
        options: [
          { t: "Steroid suppresses then rebounds — a dependence cycle; warn her to expect a flare", ok: true, why: "The chapter describes this rebound.", ref: "Perioral dermatitis chapter (Merck; DermNet)" },
          { t: "The cream is curing it", ok: false, harm: 20, pit: "steroid", why: "The steroid cream is causing it." },
          { t: "She needs a stronger steroid", ok: false, harm: 25, pit: "steroid", why: "Steroids are the trigger." },
          { t: "It's an allergy to water", ok: false, harm: 10, why: "Not a real mechanism here." }
        ] },
      { type: "choose", tag: "Withdraw", multi: true, q: "Plan — select all.", sec: "manage",
        teach: "Zero therapy: stop all face creams, wash with water only; non-fluoride toothpaste. Potent steroid used for months: switch to hydrocortisone 1% for 1–2 weeks then stop. Moderate–severe: doxycycline 50–100 mg BD 4 weeks then taper.",
        options: [
          { t: "Stop all face creams; water only; non-fluoride toothpaste", ok: true, why: "Zero therapy is the foundation.", ref: "Perioral dermatitis chapter (Merck)" },
          { t: "Step down via hydrocortisone 1% for 1–2 weeks then stop (months of potent steroid)", ok: true, why: "Listed taper after long potent use.", ref: "Perioral dermatitis chapter (DermNet)" },
          { t: "Doxycycline 50–100 mg twice daily for 4 weeks then taper", ok: true, why: "Listed for moderate–severe disease.", ref: "Perioral dermatitis chapter (Merck)" },
          { t: "Switch to betamethasone cream", ok: false, harm: 25, pit: "steroid", why: "Another potent steroid perpetuates it." }
        ] },
      { type: "choose", tag: "Dose", q: "Doxycycline dose?", sec: "drugs",
        teach: "Doxycycline 50–100 mg BD × 4 weeks, taper. Mild: topical metronidazole 0.75% or erythromycin 2% BD. Tacrolimus 0.1% steroid-sparing (NEML).",
        options: [
          { t: "50–100 mg twice daily for 4 weeks, then taper", ok: true, why: "The chapter's dose and duration.", ref: "Perioral dermatitis chapter (Merck)" },
          { t: "1,000 mg twice daily", ok: false, harm: 30, pit: "dose", why: "This is tenfold the 100 mg dose." },
          { t: "100 mg once only", ok: false, harm: 15, pit: "dose", why: "A 4-week course is needed." },
          { t: "Doxycycline for 2 years", ok: false, harm: 15, pit: "dose", why: "The course is 4 weeks, then taper." }
        ] },
      { type: "choose", tag: "Special", q: "A 5-year-old with perioral dermatitis after steroid inhaler via mask?", sec: "populations",
        teach: "Children: often after steroid for eczema or inhaled steroid via mask. Children < 8 y and pregnancy: topical therapy, oral erythromycin if needed (250 mg QID adult).",
        options: [
          { t: "Topical therapy; oral erythromycin if needed — no doxycycline under 8", ok: true, why: "The chapter's rule for children and pregnancy.", ref: "Perioral dermatitis chapter (expert opinion)" },
          { t: "Doxycycline 100 mg BD", ok: false, harm: 25, pit: "dose", why: "Avoid doxycycline under 8 years." },
          { t: "Stop his asthma inhaler abruptly", ok: false, harm: 25, why: "Wipe the face after the mask; don't stop asthma treatment. STANDARD (not in chapter)." },
          { t: "Potent steroid cream", ok: false, harm: 25, pit: "steroid", why: "Steroids are the trigger." }
        ] }
    ],
    debrief: `<ul><li>Papulopustules from nasolabial folds <b>sparing the lip border</b>, no comedones.</li>
      <li>Trigger: steroids (fairness/mixed creams, inhaler masks, sprays), fluoride, heavy emollients.</li>
      <li><b>Zero therapy</b>; taper via hydrocortisone if long potent use; expect a rebound.</li>
      <li>Doxycycline 50–100 mg BD 4 weeks; children &lt; 8 and pregnancy: topical/erythromycin.</li></ul>`
  });

  /* ===================== 2. Granuloma annulare ===================== */
  add({
    id: "ga-10y-ring-clotrimazole-vs-leprosy", chapter: "granuloma-annulare", chapterTitle: "Granuloma Annulare",
    title: "A ring that antifungals won't clear", teaser: "A 10-year-old girl has a ring of smooth bumps on the back of her hand, treated for 2 months with clotrimazole without change. No scale, no itch. Her uncle, 40, has a dry ring-shaped patch on his forearm that he can't feel.", specialty: "Dermatology", hue: 30, level: 3, diff: 5, band: 6,
    badge: "No Scale No Itch", diagnosis: "Granuloma annulare (uncle: tuberculoid leprosy)",
    patient: "Girl, 10 (and uncle, 40)", setting: "Skin OPD, district hospital",
    vitals: { Scale: "none", Itch: "none", Scraping: "KOH negative", Sensation: "normal (girl)" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Missed leprosy damages nerves; needless antifungals waste time." },
    objectives: [
      { t: "Not ringworm", stages: [3, 4] },
      { t: "Treat or reassure", stages: [5, 6] },
      { t: "The numb ring", stages: [7] }
    ],
    pitfalls: [
      { id: "tinea", t: "More antifungals." },
      { id: "leprosy", t: "Missing leprosy." }
    ],
    intro: "<p>A ring of <b>smooth bumps without scale or itch</b> after 2 months of clotrimazole.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Duration, itch, response, numbness, diabetes/thyroid family", a: "<b>4 months; no itch; no change with clotrimazole; no numbness; mother has hypothyroidism.</b>", k: "key", min: 1, why: "No itch, no antifungal response; numbness would suggest leprosy.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Ring edge, scale, colour, sensation, nerves", a: "<b>Ring of smooth skin-coloured papules with normal centre; no scale; sensation normal; no thickened nerves.</b>", k: "key", min: 1, why: "No scale; check sensation and nerves.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "KOH scraping; biopsy only if unsure", tier: 1, tat: 30, a: "<b>KOH negative.</b>", k: "key", why: "Fungal scraping negative; biopsy if unsure.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "GA: papules/plaques expanding into a ring around normal skin; backs of hands, fingers, feet; no scale, usually no itch. Tinea: scaly itchy edge, KOH positive.",
        options: [
          { t: "Granuloma annulare — no scale, no itch, KOH negative", ok: true, why: "The chapter's key distinction from tinea.", ref: "GA chapter [1]" },
          { t: "Resistant tinea", ok: false, harm: 20, pit: "tinea", why: "No scale and KOH negative." },
          { t: "Erythema migrans", ok: false, harm: 10, why: "No tick bite or expanding red ring." },
          { t: "Psoriasis", ok: false, harm: 10, why: "There is no silvery psoriatic scale." }
        ] },
      { type: "choose", tag: "Antifungal", q: "Continue antifungals?", sec: "manage",
        teach: "Commonly treated as ringworm for months. No scale and no response to antifungals suggests GA.",
        options: [
          { t: "No — stop; it isn't fungal", ok: true, why: "Antifungals don't treat GA.", ref: "GA chapter (Bhutan note)" },
          { t: "Switch to oral terbinafine", ok: false, harm: 20, pit: "tinea", why: "Granuloma annulare is not a fungal infection." },
          { t: "Add a steroid–antifungal mix", ok: false, harm: 15, pit: "tinea", why: "Mixed creams are inappropriate." },
          { t: "Double the clotrimazole", ok: false, harm: 15, pit: "tinea", why: "Granuloma annulare is not a fungal infection." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment for her?", sec: "manage",
        teach: "Often no treatment — spontaneous resolution common. Children: reassure; avoid potent steroids on thin skin long term. Bothersome localised: clobetasol, intralesional steroid, tacrolimus, cryotherapy.",
        options: [
          { t: "Reassure — it usually fades without treatment", ok: true, why: "Spontaneous resolution is common.", ref: "GA chapter [1][2]" },
          { t: "Potent steroid for months on a child's hand", ok: false, harm: 15, why: "Avoid long potent steroid on thin skin in children." },
          { t: "Hydroxychloroquine", ok: false, harm: 15, why: "Systemic drugs are for widespread disease." },
          { t: "Surgical excision", ok: false, harm: 15, why: "Excision is not a listed treatment." }
        ] },
      { type: "choose", tag: "Associations", multi: true, q: "Facts about GA — select all.", sec: "patho",
        teach: "Self-limited, may take years; children and young adults; women; sometimes diabetes or thyroid disease; may look hypopigmented in dark skin. Widespread: hydroxychloroquine (NEML 200 mg), dapsone (specialist).",
        options: [
          { t: "Self-limited but may take years", ok: true, why: "The chapter's natural history.", ref: "GA chapter [1]" },
          { t: "Sometimes associated with diabetes or thyroid disease", ok: true, why: "These are the listed associations.", ref: "GA chapter [2]" },
          { t: "Widespread disease may need specialist systemic drugs", ok: true, why: "Hydroxychloroquine, dapsone etc. are specialist.", ref: "GA chapter [1]" },
          { t: "It's contagious like ringworm", ok: false, harm: 10, why: "Granuloma annulare is not infectious." }
        ] },
      { type: "choose", tag: "Uncle", q: "Her uncle's ring patch he can't feel?", sec: "populations",
        teach: "Leprosy (tuberculoid): anaesthetic patch, thickened nerves — important in Bhutan. Ring lesion with numbness → leprosy work-up, not GA.",
        options: [
          { t: "Leprosy work-up — anaesthetic ring patch", ok: true, why: "Numbness points to leprosy, not GA.", ref: "GA chapter (scenario)" },
          { t: "Granuloma annulare like his niece", ok: false, harm: 25, pit: "leprosy", why: "Granuloma annulare lesions are not numb." },
          { t: "Antifungal cream", ok: false, harm: 20, pit: "leprosy", why: "Antifungal cream misses the leprosy." },
          { t: "Reassure", ok: false, harm: 25, pit: "leprosy", why: "Leprosy needs multidrug treatment." }
        ] }
    ],
    debrief: `<ul><li>Ring of smooth papules, <b>no scale, no itch</b>, KOH negative = granuloma annulare.</li>
      <li>Stop antifungals; usually reassure — fades (may take years).</li>
      <li>Bothersome: clobetasol, intralesional steroid, tacrolimus; widespread: specialist systemic drugs.</li>
      <li><b>Ring with numbness → leprosy work-up.</b></li></ul>`
  });

  /* ===================== 3. LSC ===================== */
  add({
    id: "lsc-ankle-leathery-stress-occlusion", chapter: "lichen-simplex-chronicus", chapterTitle: "Lichen Simplex Chronicus (Neurodermatitis)",
    title: "A leathery itchy patch on the ankle", teaser: "A 42-year-old shopkeeper has a thick, dark, leathery itchy plaque on her outer ankle for a year. She scratches it at night without realising. Business worries keep her awake. She has tried antifungal creams.", specialty: "Dermatology", hue: 60, level: 3, diff: 5, band: 6,
    badge: "Break the Cycle", diagnosis: "Lichen simplex chronicus",
    patient: "Woman, 42", setting: "Skin OPD, regional referral hospital",
    vitals: { Plaque: "6 cm, lichenified", Pigment: "hyperpigmented", Scale: "fine", "Mid-back": "spared" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Each night of scratching thickens the plaque." },
    objectives: [
      { t: "Recognise the cycle", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Mimics", stages: [7] }
    ],
    pitfalls: [
      { id: "tinea", t: "Antifungals without proof." },
      { id: "cycle", t: "Ignoring the itch–scratch cycle." }
    ],
    intro: "<p>A <b>thick leathery dark plaque</b> on the ankle, scratched in sleep; stressed.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Itch pattern, scratching in sleep, stress, atopy, shoes, mood", a: "<b>Intense itch worse with stress and at night; scratches in sleep; childhood eczema; tight shoe strap over the area; anxious, poor sleep.</b>", k: "key", min: 1, why: "Atopy, stress, local triggers like shoes; itch–scratch cycle.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Plaque, skin lines, sites, mouth, nails", a: "<b>Dry scaly hyperpigmented plaque with exaggerated skin lines on outer ankle; reachable sites only; no violaceous papules or oral lacy lines; nails normal.</b>", k: "key", min: 1, why: "Lichenified plaque at reachable sites; exclude lichen planus and psoriasis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "KOH scraping; biopsy if lichen planus suspected", tier: 1, tat: 30, a: "<b>KOH negative.</b>", k: "key", why: "Tinea: annular, scraping positive.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "LSC: chronic dermatitis from repeated scratching; thick, dark, leathery plaque with exaggerated skin lines; reachable sites (ankle, shin, wrist, neck, genitals). Secondary process, not primary disease.",
        options: [
          { t: "Lichen simplex chronicus", ok: true, why: "Lichenified plaque at a reachable site with scratching.", ref: "LSC chapter (Merck)" },
          { t: "Tinea", ok: false, harm: 15, pit: "tinea", why: "KOH negative, not annular." },
          { t: "Hypertrophic lichen planus", ok: false, harm: 10, why: "No violaceous papules or oral lines." },
          { t: "Psoriasis", ok: false, harm: 10, why: "No silvery scale or nail changes." }
        ] },
      { type: "choose", tag: "Cycle", q: "Explain the condition.", sec: "patho",
        teach: "Itch–scratch cycle: initial itch → scratching → lichenification → thick skin itches more → more scratching.",
        options: [
          { t: "An itch–scratch cycle — scratching thickens skin, which itches more", ok: true, why: "The chapter's core mechanism.", ref: "LSC chapter (Merck)" },
          { t: "A fungal infection", ok: false, harm: 15, pit: "tinea", why: "The KOH scraping is negative." },
          { t: "Contagious", ok: false, harm: 10, why: "Lichen simplex is not infectious." },
          { t: "Skin cancer", ok: false, harm: 15, why: "A benign inflammatory process." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Treatment — select all.", sec: "manage",
        teach: "Clobetasol 0.05% ointment under occlusion overnight for thick plaques (NEML RRH; limit duration); emollient (white soft paraffin); salicylic acid for scale; cetirizine or sedating antihistamine at night; cotton gloves at night; habit reversal, stress management; treat triggers (shoes).",
        options: [
          { t: "Clobetasol 0.05% ointment under occlusion overnight (limited duration)", ok: true, why: "Listed for thick plaques.", ref: "LSC chapter (Merck)" },
          { t: "Emollient; cotton gloves at night; antihistamine at night", ok: true, why: "Listed itch-breaking measures.", ref: "LSC chapter (Merck; MedlinePlus)" },
          { t: "Habit reversal, stress management; loosen the shoe strap", ok: true, why: "Treat triggers and behaviour.", ref: "LSC chapter (Merck)" },
          { t: "More antifungal cream", ok: false, harm: 15, pit: "tinea", why: "Lichen simplex is not a fungal condition." }
        ] },
      { type: "choose", tag: "Resistant", q: "A small resistant plaque persists.", sec: "drugs",
        teach: "Small resistant plaques: intralesional triamcinolone (NEML 40 mg/mL). Topical capsaicin. Treat anxiety/depression.",
        options: [
          { t: "Intralesional triamcinolone (NEML 40 mg/mL)", ok: true, why: "Listed for small resistant plaques.", ref: "LSC chapter (Merck; MedlinePlus)" },
          { t: "Triamcinolone 400 mg/mL", ok: false, harm: 30, why: "Tenfold the NEML concentration." },
          { t: "Oral steroids for months", ok: false, harm: 20, why: "Not listed; harmful long term." },
          { t: "Surgical excision", ok: false, harm: 15, why: "Excision is not a listed treatment." }
        ] },
      { type: "choose", tag: "Genital", q: "A man has scrotal LSC with back pain and leg numbness.", sec: "populations",
        teach: "Genital LSC — itch signal from sacral radiculopathy possible. Treat any trigger (radiculopathy).",
        options: [
          { t: "Consider sacral radiculopathy as the itch trigger — assess the spine", ok: true, why: "The chapter links genital LSC to radiculopathy.", ref: "LSC chapter (Merck)" },
          { t: "Only an STI", ok: false, harm: 15, pit: "cycle", why: "Consider the neurological trigger." },
          { t: "Ignore the back pain", ok: false, harm: 15, pit: "cycle", why: "The radiculopathy may drive the itch." },
          { t: "Circumcision", ok: false, harm: 15, why: "Not relevant to scrotal LSC." }
        ] }
    ],
    debrief: `<ul><li>Thick leathery plaque at <b>reachable sites</b>; itch–scratch cycle; secondary process.</li>
      <li>Triggers: atopy, stress, shoes; genital LSC → think sacral radiculopathy.</li>
      <li>Clobetasol ointment under occlusion, emollient, gloves, night antihistamine, habit reversal.</li>
      <li>Resistant: intralesional triamcinolone (40 mg/mL); mimic lichen planus → biopsy.</li></ul>`
  });

  /* ===================== 4. Nummular eczema ===================== */
  add({
    id: "discoid-60-coins-legs-mixed-cream", chapter: "nummular-dermatitis", chapterTitle: "Nummular (Discoid) Eczema",
    title: "Coin-shaped patches 'ringworm'", teaser: "A 60-year-old man has several round, red, very itchy, oozing patches 3–5 cm on his shins and forearms for 3 months. He has used a steroid–antifungal–antibiotic mix cream from a pharmacy and bathes in hot water with strong soap daily.", specialty: "Dermatology", hue: 10, level: 3, diff: 5, band: 6,
    badge: "Coins Not Rings", diagnosis: "Nummular (discoid) eczema",
    patient: "Man, 60", setting: "Skin OPD, district hospital",
    vitals: { Plaques: "6, coin-shaped", "Central clearing": "none", Ooze: "yes", Crust: "some yellow" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Scratching and hot soapy baths keep it active; infection may supervene." },
    objectives: [
      { t: "Not tinea", stages: [3, 4] },
      { t: "Skin care and steroid", stages: [5, 6] },
      { t: "Infection and resistance", stages: [7] }
    ],
    pitfalls: [
      { id: "tinea", t: "Treating as tinea." },
      { id: "soap", t: "Ignoring hot water and soap." }
    ],
    intro: "<p>Coin-shaped <b>itchy oozing plaques</b> without central clearing; hot soapy baths.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Itch, ooze, bathing, soaps, atopy, products", a: "<b>Intensely itchy, oozing at times; daily hot baths with strong soap; dry skin; hay fever as a young man; mix cream for 6 weeks.</b>", k: "key", min: 1, why: "Dry skin, irritants, atopy; previous products.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Shape, edge, centre, crusts, distribution", a: "<b>Six coin-shaped red scaly plaques on shins and forearms; no central clearing or advancing edge; some ooze and yellow crust on one.</b>", k: "key", min: 1, why: "Coin-shaped, no central clearing; check for infection.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "KOH scraping", tier: 1, tat: 30, a: "<b>KOH negative.</b>", k: "key", why: "Scrape if unsure; discoid eczema is often treated as tinea.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "Nummular eczema: round, red, scaly, very itchy coin-shaped plaques 2–10 cm on extensor limbs, buttocks, trunk; middle-aged/older; no central clearing; scraping negative. Tinea: annular, advancing scale, central clearing.",
        options: [
          { t: "Nummular (discoid) eczema", ok: true, why: "Coin-shaped itchy plaques without central clearing.", ref: "Nummular chapter (Merck)" },
          { t: "Tinea corporis", ok: false, harm: 15, pit: "tinea", why: "No central clearing; KOH negative." },
          { t: "Psoriasis", ok: false, harm: 10, why: "No sharp border or silvery scale." },
          { t: "Impetigo", ok: false, harm: 10, why: "Impetigo starts with honey crusts." }
        ] },
      { type: "choose", tag: "Skin care", multi: true, q: "Skin care — select all.", sec: "manage",
        teach: "Lukewarm short baths, no soap (gentle cleanser), bath oil, emollient on damp skin, loose cotton clothing. White soft paraffin (NEML).",
        options: [
          { t: "Lukewarm short baths; stop strong soap — use a gentle cleanser", ok: true, why: "This is the chapter's listed skin care.", ref: "Nummular chapter (MedlinePlus)" },
          { t: "Emollient (white soft paraffin) on damp skin", ok: true, why: "This is the listed emollient care.", ref: "Nummular chapter" },
          { t: "Loose cotton clothing", ok: true, why: "This is the listed clothing advice.", ref: "Nummular chapter (MedlinePlus)" },
          { t: "Continue hot water and strong soap", ok: false, harm: 20, pit: "soap", why: "Irritants and dryness drive it." }
        ] },
      { type: "choose", tag: "Steroid", q: "Topical steroid?", sec: "drugs",
        teach: "Topical steroid — start mild, step up to moderate or potent (betamethasone dipropionate 0.05%, NEML) if needed. Wet wraps for flares. Itch: cetirizine.",
        options: [
          { t: "A proper topical steroid stepped up to betamethasone if needed — not the mix cream", ok: true, why: "The chapter's stepped steroid approach.", ref: "Nummular chapter (MedlinePlus; Merck)" },
          { t: "Antifungal only", ok: false, harm: 15, pit: "tinea", why: "Discoid eczema isn't fungal." },
          { t: "No steroid ever", ok: false, harm: 15, why: "Topical steroid is the main treatment." },
          { t: "Continue the mixed cream", ok: false, harm: 15, pit: "tinea", why: "Mixed creams are inappropriate." }
        ] },
      { type: "choose", tag: "Infection", q: "The yellow crusted plaque?", sec: "manage",
        teach: "Infection: cloxacillin (NEML) or topical antibiotic.",
        options: [
          { t: "Treat infection with cloxacillin or a topical antibiotic", ok: true, why: "The chapter's infection treatment.", ref: "Nummular chapter" },
          { t: "Ignore yellow crusts", ok: false, harm: 15, why: "Secondary infection needs treatment." },
          { t: "Antifungal for the crust", ok: false, harm: 15, pit: "tinea", why: "Yellow crust is bacterial." },
          { t: "Oral steroids", ok: false, harm: 20, why: "Oral steroids are not for infected eczema." }
        ] },
      { type: "choose", tag: "Resistant", q: "Widespread and resistant after 3 months?", sec: "populations",
        teach: "Resistant/widespread: wet wraps, narrow-band UVB; dupilumab for atopic; rarely systemic immunosuppressants; dermatology.",
        options: [
          { t: "Wet wraps and dermatology referral for phototherapy", ok: true, why: "Listed for resistant disease.", ref: "Nummular chapter (Merck)" },
          { t: "Long-term oral steroids at the health centre", ok: false, harm: 20, why: "Not the chapter's approach." },
          { t: "Antifungal tablets", ok: false, harm: 15, pit: "tinea", why: "Discoid eczema is not a fungal disease." },
          { t: "Give up", ok: false, harm: 10, why: "Further options such as phototherapy exist." }
        ] }
    ],
    debrief: `<ul><li>Coin-shaped itchy plaques, <b>no central clearing</b>, KOH negative = discoid eczema — not tinea.</li>
      <li>Lukewarm baths, no soap, emollient on damp skin, cotton clothing.</li>
      <li>Stepped topical steroid (betamethasone); avoid mixed creams; cetirizine for itch.</li>
      <li>Infection: cloxacillin; resistant: wet wraps, phototherapy.</li></ul>`
  });

  /* ===================== 5. Nail melanoma ===================== */
  add({
    id: "nail-thumb-dark-band-hutchinson-biopsy", chapter: "nail-disorders", chapterTitle: "Nail disorders (what nail changes mean)",
    title: "A widening dark band on one thumbnail", teaser: "A 52-year-old man has a dark band on his right thumbnail that has widened to 4 mm over a year. The pigment extends onto the skin of the nail fold. He was told it's a bruise. His wife has spoon-shaped nails and heavy periods.", specialty: "Dermatology", hue: 270, level: 3, diff: 5, band: 6,
    badge: "Hutchinson Sign", diagnosis: "Suspected subungual melanoma (wife: koilonychia — iron deficiency)",
    patient: "Man, 52 (and wife)", setting: "Skin OPD, JDWNRH",
    vitals: { Band: "4 mm, widening", Nails: "single thumb", "Nail fold": "pigmented", Trauma: "none recalled" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Melanoma thickens and spreads with delay." },
    objectives: [
      { t: "Melanoma rules", stages: [3, 4] },
      { t: "Act", stages: [5, 6] },
      { t: "Other nail signs", stages: [7] }
    ],
    pitfalls: [
      { id: "bruise", t: "Calling it a bruise." },
      { id: "ethnic", t: "Assuming all bands are ethnic." }
    ],
    intro: "<p>A <b>single widening 4 mm dark band</b> on the thumb with pigment on the nail fold.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, change, trauma, drugs, number of nails", a: "<b>Noticed a year ago, widening; no trauma; no new drugs; only the right thumb.</b>", k: "key", min: 1, why: "New onset in middle age, single digit, widening, no trauma.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine all 20 nails.", hint: "Each step takes about 1 minute.", items: [
        { t: "Band width, colour, fold pigment, other nails", a: "<b>4 mm irregular brown-black band on right thumb; pigment on the proximal nail fold (Hutchinson sign); other nails normal.</b>", k: "key", min: 1, why: "Examine all 20 nails; single-nail change → local cause.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Nail matrix biopsy", tier: 3, tat: 240, a: "<b>Subungual melanoma in situ.</b>", k: "key", why: "Melanoma rules met → biopsy.", sec: "manage" }
      ] },
      { type: "choose", tag: "Rules", multi: true, q: "Melanoma warning features present — select all.", sec: "glance",
        teach: "Dark nail band with Hutchinson sign, width > 3 mm, single thumb/big toe, or new onset in middle age needs biopsy. Multiple narrow bands are common ethnic variants in dark skin.",
        options: [
          { t: "Hutchinson sign (pigment on the fold)", ok: true, why: "This is a listed melanoma rule.", ref: "Nail chapter (Merck)" },
          { t: "Width > 3 mm", ok: true, why: "This is a listed melanoma rule.", ref: "Nail chapter (Merck)" },
          { t: "Single thumb, new in middle age", ok: true, why: "These are listed melanoma rules.", ref: "Nail chapter (Merck)" },
          { t: "Being male", ok: false, harm: 10, why: "Male sex is not a listed rule." }
        ] },
      { type: "choose", tag: "Bruise?", q: "A bruise?", sec: "ddx",
        teach: "Longitudinal melanonychia: ethnic, naevus, drug, melanoma. Multiple narrow bands are common in dark skin (ethnic). A bruise grows out with the nail.",
        options: [
          { t: "No — a widening single band with Hutchinson sign needs biopsy", ok: true, why: "Meets the melanoma rules.", ref: "Nail chapter (Merck)" },
          { t: "Yes — reassure", ok: false, harm: 30, pit: "bruise", why: "No trauma; band widening for a year." },
          { t: "Ethnic band — common here", ok: false, harm: 25, pit: "ethnic", why: "Ethnic bands are multiple and narrow." },
          { t: "Fungal", ok: false, harm: 15, why: "Fungus doesn't cause Hutchinson sign." }
        ] },
      { type: "choose", tag: "Act", q: "Biopsy confirms melanoma in situ.", sec: "manage",
        teach: "Biopsy for melanoma; refer to melanoma care. STANDARD (not in chapter): surgical excision with specialist margins.",
        options: [
          { t: "Refer to surgery/oncology for definitive excision", ok: true, why: "STANDARD (not in chapter): melanoma needs specialist surgery." },
          { t: "Topical antifungal", ok: false, harm: 25, pit: "bruise", why: "An antifungal is the wrong treatment." },
          { t: "Review in a year", ok: false, harm: 30, pit: "bruise", why: "Melanoma progresses with delay." },
          { t: "Remove the nail plate only and stop", ok: false, harm: 20, why: "Needs definitive specialist management." }
        ] },
      { type: "choose", tag: "Growth", q: "Why does a bruise differ over time?", sec: "patho",
        teach: "Fingernails grow ~3 mm/month (replace in ~6 months). A Beau line's distance from the cuticle dates the illness.",
        options: [
          { t: "Nails grow ~3 mm/month, so a bruise grows out; a melanoma band persists from the matrix", ok: true, why: "The chapter's nail growth rate.", ref: "Nail chapter (expert opinion)" },
          { t: "Nails never grow", ok: false, harm: 10, why: "Fingernails grow about 3 mm/month." },
          { t: "Bruises widen over a year", ok: false, harm: 15, pit: "bruise", why: "Bruises grow out with the nail." },
          { t: "Toenails grow faster than fingernails", ok: false, harm: 10, why: "Toenails grow slower than fingernails." }
        ] },
      { type: "choose", tag: "Wife", q: "His wife's spoon-shaped nails and heavy periods?", sec: "populations",
        teach: "Koilonychia → iron deficiency. Lindsay nails → CKD. Pitting → psoriasis. Thick toenail → fungus — KOH before treatment (STG).",
        options: [
          { t: "Koilonychia — check for iron deficiency (FBC, ferritin)", ok: true, why: "Spoon nails point to iron deficiency.", ref: "Nail chapter (Merck)" },
          { t: "Psoriasis", ok: false, harm: 10, why: "Psoriasis gives pits and oil spots." },
          { t: "Fungal infection", ok: false, harm: 10, why: "Spoon shape isn't fungal." },
          { t: "Chronic kidney disease", ok: false, harm: 10, why: "CKD gives half-and-half nails." }
        ] }
    ],
    debrief: `<ul><li>Dark band: <b>Hutchinson sign, &gt; 3 mm, single thumb/big toe, new in middle age → biopsy</b>.</li>
      <li>Multiple narrow bands in dark skin are usually ethnic; a bruise grows out (~3 mm/month).</li>
      <li>Koilonychia = iron; Lindsay = CKD; pits = psoriasis; Beau lines = past illness.</li>
      <li>Thick toenail: KOH before antifungals (STG).</li></ul>`
  });
})();
