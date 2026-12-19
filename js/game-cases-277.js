/* Clinical Quest cases, set 277 (19 Dec 2026, session f75a768b): CONSULTANT band 6 — skin and mouth 3.
   Winter "crazy-paving" shins after dotsho baths (with a hypothyroid clue), a mason's cement hand dermatitis, a child
   with night-time anal itch (pinworm) and an adult with a scaly perianal patch, lip and tongue swelling on an ACE
   inhibitor, and a painless palatal lump in a 45-year-old woman (pleomorphic adenoma vs torus).
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are
   labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Asteatotic eczema ===================== */
  add({
    id: "asteatotic-72-dotsho-crazy-paving-thyroid", chapter: "asteatotic-eczema", chapterTitle: "Asteatotic eczema (dry skin eczema, winter itch)",
    title: "Itchy cracked shins every winter", teaser: "A 72-year-old woman in Bumthang has itchy, stinging, cracked skin on both shins every winter. She sits by the bukhari all day and enjoys hot-stone (dotsho) baths with strong soap. This year she also feels cold all the time, has gained weight and is constipated.", specialty: "Dermatology / Medicine", hue: 30, level: 3, diff: 5, band: 6,
    badge: "Crazy Paving", diagnosis: "Asteatotic eczema (with hypothyroidism)",
    patient: "Woman, 72", setting: "OPD, district hospital",
    vitals: { Shins: "crazy-paving fissures", Infection: "none", Pulse: "56", TSH: "to check" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Continuing hot soapy baths and heat worsens cracking and itch." },
    objectives: [
      { t: "Recognise and look for causes", stages: [3, 4] },
      { t: "Skin care", stages: [5, 6] },
      { t: "Steroid and infection", stages: [7] }
    ],
    pitfalls: [
      { id: "soap", t: "Ignoring bathing and heat." },
      { id: "miss", t: "Missing a systemic cause." }
    ],
    intro: "<p>Winter <b>crazy-paving cracks on the shins</b> after hot baths and bukhari heat; cold intolerance and weight gain.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Bathing, soap, heat, season, drugs, thyroid symptoms", a: "<b>Daily dotsho baths with strong soap; sits by the bukhari; worse every winter; on a diuretic; cold intolerance, weight gain, constipation this year.</b>", k: "key", min: 1, why: "Bathing, soap, heater, season; drugs (diuretics), thyroid symptoms.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Skin pattern, infection, veins, thyroid signs", a: "<b>Dry diamond-shaped plates with red fissures on both shins; no pus; no varicose veins or haemosiderin; dry coarse hair, slow-relaxing reflexes.</b>", k: "key", min: 1, why: "Crazy paving; exclude infection and venous changes; thyroid signs.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "TSH, free T4", tier: 2, tat: 240, a: "<b>TSH 18 mU/L, free T4 low — hypothyroidism.</b>", k: "key", why: "Hypothyroidism is a listed cause.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "Asteatotic eczema: dermatitis from dry skin; crazy-paving cracks on the shins, mainly older people; winter; low humidity, heaters, hot baths and soap; also hypothyroidism.",
        options: [
          { t: "Asteatotic eczema, with hypothyroidism contributing", ok: true, why: "Crazy-paving shins in winter with thyroid features.", ref: "Asteatotic eczema chapter (DermNet)" },
          { t: "Stasis dermatitis", ok: false, harm: 10, why: "No varicose veins, oedema or haemosiderin." },
          { t: "Ichthyosis vulgaris", ok: false, harm: 10, why: "Not lifelong; winter pattern." },
          { t: "Scabies", ok: false, harm: 10, why: "No burrows or family itch." }
        ] },
      { type: "choose", tag: "Mechanism", q: "Why do the shins crack?", sec: "patho",
        teach: "Ageing skin with less sebum + low humidity + hot water/soap → water loss from stratum corneum → cracks → inflammation.",
        options: [
          { t: "Ageing skin with less oil plus dry air, heat and soap loses water and cracks", ok: true, why: "This is the chapter's mechanism.", ref: "Asteatotic eczema chapter (DermNet)" },
          { t: "A fungal infection", ok: false, harm: 10, why: "It is dryness, not fungus." },
          { t: "Poor circulation", ok: false, harm: 10, why: "There are no venous signs on the legs." },
          { t: "An allergy to cold", ok: false, harm: 10, why: "Dry air and soap are the drivers." }
        ] },
      { type: "choose", tag: "Care", multi: true, q: "Skin care — select all.", sec: "manage",
        teach: "Short lukewarm baths, no soap; emollient as soap substitute; thick emollient (white soft paraffin) 2–3 times daily; avoid direct heat; humidify room.",
        options: [
          { t: "Short lukewarm baths instead of hot-stone baths; no soap", ok: true, why: "Hot water and soap strip skin oils.", ref: "Asteatotic eczema chapter (DermNet)" },
          { t: "White soft paraffin 2–3 times daily", ok: true, why: "Thick emollient is the mainstay.", ref: "Asteatotic eczema chapter (DermNet; Bhutan STG)" },
          { t: "Sit further from the bukhari; humidify the room", ok: true, why: "Avoid direct heat and dry air.", ref: "Asteatotic eczema chapter (expert opinion)" },
          { t: "Scrub the scales off with soap twice daily", ok: false, harm: 20, pit: "soap", why: "Soap and scrubbing worsen dryness." }
        ] },
      { type: "choose", tag: "Thyroid", q: "The hypothyroidism?", sec: "populations",
        teach: "Causes include hypothyroidism; treat the underlying cause. STANDARD (not in chapter): levothyroxine, started low in older people.",
        options: [
          { t: "Treat it — levothyroxine, starting low in an older person", ok: true, why: "STANDARD (not in chapter): start low and titrate in the elderly." },
          { t: "Ignore — skin care is enough", ok: false, harm: 20, pit: "miss", why: "Hypothyroidism worsens dry skin and needs treatment." },
          { t: "Steroid tablets", ok: false, harm: 20, why: "Not a treatment for hypothyroidism." },
          { t: "Full-dose levothyroxine at once", ok: false, harm: 15, why: "Start low in older patients." }
        ] },
      { type: "choose", tag: "Inflamed", q: "Red inflamed plaques — and one with pus?", sec: "drugs",
        teach: "Red/inflamed: hydrocortisone 1% or moderate steroid ointment (betamethasone/triamcinolone 0.1%) 1–2 weeks; localised infection mupirocin; spreading infection cloxacillin.",
        options: [
          { t: "Moderate steroid ointment for 1–2 weeks; mupirocin for the infected patch", ok: true, why: "The chapter's steroid and infection plan.", ref: "Asteatotic eczema chapter (Bhutan STG)" },
          { t: "Potent steroid for 6 months", ok: false, harm: 20, why: "The steroid course is 1–2 weeks." },
          { t: "No treatment for infection", ok: false, harm: 15, why: "Infection needs treatment." },
          { t: "Antifungal cream", ok: false, harm: 10, why: "Asteatotic eczema isn't fungal." }
        ] }
    ],
    debrief: `<ul><li>Asteatotic eczema: <b>crazy-paving shins</b> in older people in winter.</li>
      <li>Causes: heat, hot baths, soap, low humidity; drugs (diuretics); <b>hypothyroidism</b>.</li>
      <li>Short lukewarm baths, no soap, white soft paraffin 2–3×/day, avoid direct heat.</li>
      <li>Inflamed: moderate steroid 1–2 weeks; mupirocin/cloxacillin for infection.</li></ul>`
  });

  /* ===================== 2. Hand dermatitis ===================== */
  add({
    id: "hands-mason-cement-chromium-gloves", chapter: "hand-foot-dermatitis", chapterTitle: "Hand & Foot Dermatitis (Pompholyx / Dyshidrotic Eczema)",
    title: "The mason's cracked hands", teaser: "A 38-year-old mason has 6 months of itchy, cracked, scaly hands with tiny blisters along the sides of his fingers. It improves on holidays and flares at work mixing cement by hand. He has been applying a mixed steroid–antifungal cream.", specialty: "Dermatology / Occupational", hue: 40, level: 3, diff: 5, band: 6,
    badge: "Gloves and Paraffin", diagnosis: "Allergic/irritant contact hand dermatitis (cement — chromium) with dyshidrotic vesicles",
    patient: "Man, 38", setting: "Skin OPD, regional referral hospital",
    vitals: { Vesicles: "finger sides", Cracks: "palms", Edge: "no annular scale", Infection: "none" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Continued exposure keeps the dermatitis active and threatens his work." },
    objectives: [
      { t: "Diagnose", stages: [3, 4] },
      { t: "Protect and treat", stages: [5, 6] },
      { t: "Severe disease", stages: [7] }
    ],
    pitfalls: [
      { id: "tinea", t: "Treating as fungal / mixed creams." },
      { id: "protect", t: "No protection." }
    ],
    intro: "<p>Itchy cracked hands with <b>finger-side vesicles</b>, flaring with <b>cement work</b>, better on holiday.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Work exposures, gloves, holidays, atopy, feet", a: "<b>Mixes cement by hand without gloves; better on holidays; childhood eczema; feet unaffected; washes hands with detergent.</b>", k: "key", min: 1, why: "Wet work, cement (chromium), detergents, atopy; improvement away from work.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Vesicles, scale, edge, nails, feet, web spaces", a: "<b>Deep itchy vesicles on finger sides; scaling and fissures on palms; no annular advancing edge; no nail pitting; no burrows; feet clear.</b>", k: "key", min: 1, why: "Rule out tinea (annular edge), psoriasis, scabies.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "KOH scraping; patch testing (dermatology)", tier: 2, tat: 240, a: "<b>KOH negative; patch test positive to potassium dichromate (chromium).</b>", k: "key", why: "Exclude tinea; allergic contact to chromium in cement.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "Hand dermatitis: irritant (water, detergents — commonest), allergic (nickel, chromium in cement, cobalt, rubber), atopic; visible vesicles define dyshidrotic dermatitis. Rule out tinea, palmoplantar psoriasis, scabies.",
        options: [
          { t: "Contact hand dermatitis from cement (chromium) with dyshidrotic vesicles", ok: true, why: "Work-related, chromium-positive, vesicular.", ref: "Hand dermatitis chapter (Merck; MedlinePlus)" },
          { t: "Tinea manuum", ok: false, harm: 15, pit: "tinea", why: "KOH negative, no annular edge." },
          { t: "Palmoplantar psoriasis", ok: false, harm: 10, why: "No nail pitting; work pattern." },
          { t: "Scabies", ok: false, harm: 10, why: "No burrows; no family itch." }
        ] },
      { type: "choose", tag: "Why blisters", q: "Why do blisters stay intact on palms?", sec: "patho",
        teach: "Spongiosis — fluid between keratinocytes; thick palm/sole skin keeps vesicles intact → visible blisters. Dyshidrotic: not related to sweating.",
        options: [
          { t: "Eczema fluid collects in the skin and the thick palm skin keeps it in as blisters", ok: true, why: "The chapter's spongiosis mechanism.", ref: "Hand dermatitis chapter" },
          { t: "Blocked sweat glands", ok: false, harm: 10, why: "Dyshidrotic eczema isn't related to sweating." },
          { t: "Fungal spores", ok: false, harm: 10, pit: "tinea", why: "The KOH scraping is negative." },
          { t: "Burns from cement heat", ok: false, harm: 10, why: "It's eczema, not a cement burn." }
        ] },
      { type: "choose", tag: "Protect", multi: true, q: "Protection and treatment — select all.", sec: "manage",
        teach: "Gloves (cotton liners under rubber) for wet work; avoid detergents; soap substitute; white soft paraffin after every wash and at night; potent steroid (betamethasone dipropionate 0.05%) for hands; cetirizine for itch.",
        options: [
          { t: "Cotton-lined rubber gloves for cement and wet work", ok: true, why: "Avoiding the allergen is essential.", ref: "Hand dermatitis chapter (Merck; MedlinePlus)" },
          { t: "Soap substitute; white soft paraffin after every wash and at night", ok: true, why: "This is the listed barrier care.", ref: "Hand dermatitis chapter" },
          { t: "Potent steroid — betamethasone dipropionate 0.05% — short course", ok: true, why: "Potent steroid suits thick hand skin.", ref: "Hand dermatitis chapter (Merck)" },
          { t: "Continue the mixed steroid–antifungal cream", ok: false, harm: 15, pit: "tinea", why: "Not fungal; use a proper steroid." }
        ] },
      { type: "choose", tag: "Itch", q: "Night itch keeps him awake.", sec: "drugs",
        teach: "Antihistamine (cetirizine, or a sedating one at night) for itch. Infection: cloxacillin.",
        options: [
          { t: "Cetirizine, or a sedating antihistamine at night", ok: true, why: "The chapter's itch treatment.", ref: "Hand dermatitis chapter (Merck; MedlinePlus)" },
          { t: "Oral prednisolone for months", ok: false, harm: 20, why: "Only a short course for a severe flare." },
          { t: "Cloxacillin for itch", ok: false, harm: 10, why: "Antibiotics are for infection." },
          { t: "Nothing helps itch", ok: false, harm: 10, why: "Antihistamines do help the itch." }
        ] },
      { type: "choose", tag: "Severe", scene: "<p>A <b>woman</b> has recurrent large painful palm and sole blisters (pompholyx) despite potent steroid.</p>", q: "Next?", sec: "populations",
        teach: "Very potent (clobetasol 0.05%) short course for severe pompholyx; short prednisolone for severe flare; large blisters drained with sterile needle leaving the roof; recurrent severe → dermatology (NB-UVB, PUVA, ciclosporin, mycophenolate, methotrexate).",
        options: [
          { t: "Short clobetasol course, drain large blisters leaving the roof, refer to dermatology if recurrent", ok: true, why: "The chapter's severe pompholyx plan.", ref: "Hand dermatitis chapter (Merck)" },
          { t: "De-roof all the blisters", ok: false, harm: 15, why: "Leave the roof when draining." },
          { t: "Long-term oral prednisolone", ok: false, harm: 20, why: "Short courses only; dermatology for recurrent disease." },
          { t: "Antifungal tablets", ok: false, harm: 15, pit: "tinea", why: "Pompholyx is not a fungal disease." }
        ] }
    ],
    debrief: `<ul><li>Hand dermatitis: irritant (commonest), allergic (<b>chromium in cement</b>, nickel, rubber), atopic; vesicles = dyshidrotic.</li>
      <li>Rule out tinea, psoriasis, scabies; patch test.</li>
      <li><b>Gloves</b> (cotton liners), soap substitute, paraffin after every wash; potent steroid; cetirizine.</li>
      <li>Severe pompholyx: clobetasol short, drain leaving roof, dermatology (UVB, immunosuppressants).</li></ul>`
  });

  /* ===================== 3. Pruritus ani ===================== */
  add({
    id: "pruritusani-child-night-pinworm-household", chapter: "pruritus-ani", chapterTitle: "Pruritus Ani (Anal Itching)",
    title: "Itchy bottom at night", teaser: "A 6-year-old girl scratches her bottom at night and sleeps poorly. Her 4-year-old brother has started too. Her grandfather, 66, has had anal itch for a year with a scaly patch he treats with strong steroid cream.", specialty: "Primary care", hue: 80, level: 3, diff: 5, band: 6,
    badge: "Treat the Household", diagnosis: "Pinworm infestation (grandfather: perianal scaly patch — biopsy for Bowen/Paget)",
    patient: "Girl, 6 (and grandfather, 66)", setting: "BHU",
    vitals: { Itch: "nocturnal", Siblings: "affected", Grandfather: "scaly patch 1 year", Fever: "none" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Untreated household reinfects; a perianal cancer is missed." },
    objectives: [
      { t: "Children", stages: [3, 4] },
      { t: "Care and medicine", stages: [5, 6] },
      { t: "Red flags", stages: [7] }
    ],
    pitfalls: [
      { id: "partial", t: "Treating only one person." },
      { id: "redflag", t: "Missing a red flag." }
    ],
    intro: "<p><b>Night-time anal itch</b> in two siblings; grandfather with a <b>scaly perianal patch</b> for a year.</p>",
    stages: [
      { type: "history", q: "Ask (girl).", hint: "Each step takes about 1 minute.", items: [
        { t: "Timing, siblings, hygiene, bowel habit", a: "<b>Itch mostly at night; brother also scratching; normal stools; no bleeding.</b>", k: "key", min: 1, why: "Night itch in a child = pinworms.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine (girl).", hint: "Each step takes about 1 minute.", items: [
        { t: "Perianal skin", a: "<b>Mild excoriation; no rash, fissure or discharge.</b>", k: "key", min: 1, why: "Look for excoriation, candida, fissure, fistula.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests (girl).", items: [
        { t: "Morning tape test", tier: 1, tat: 60, a: "<b>Pinworm eggs seen.</b>", k: "key", why: "Tape test confirms pinworms.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "Children: pinworms — night itch, tape test, albendazole for household. Worm infestations common in Bhutanese children.",
        options: [
          { t: "Pinworm (threadworm) infestation", ok: true, why: "Night itch, affected sibling, eggs on tape.", ref: "Pruritus ani chapter (Merck)" },
          { t: "Candida", ok: false, harm: 10, why: "No red moist rash with satellites." },
          { t: "Poor hygiene only", ok: false, harm: 10, why: "The eggs on tape confirm pinworm." },
          { t: "Haemorrhoids", ok: false, harm: 10, why: "No bleeding or lump; a child." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment?", sec: "drugs",
        teach: "Albendazole (NEML 400 mg) for the whole household.",
        options: [
          { t: "Albendazole 400 mg for the whole household", ok: true, why: "Treat everyone to prevent reinfection.", ref: "Pruritus ani chapter (Bhutan note; NEML)" },
          { t: "Albendazole for the girl only", ok: false, harm: 15, pit: "partial", why: "Household members reinfect her." },
          { t: "Albendazole 4,000 mg", ok: false, harm: 30, why: "This is tenfold the 400 mg dose." },
          { t: "Hydrocortisone cream only", ok: false, harm: 15, pit: "partial", why: "Hydrocortisone doesn't kill the worms." }
        ] },
      { type: "choose", tag: "Care", multi: true, q: "General anal-itch care — select all.", sec: "manage",
        teach: "Clean with water-moistened cotton, no soap or wipes, pat dry; loose cotton underwear; cornstarch; stop suspect foods 2–3 weeks; hydrocortisone 1% up to 4×/day < 1 week; zinc oxide barrier; fibre.",
        options: [
          { t: "Water-moistened cotton after stool, no soap or wipes, pat dry", ok: true, why: "The chapter's cleaning advice.", ref: "Pruritus ani chapter (Merck; MedlinePlus)" },
          { t: "Loose cotton underwear; plain cornstarch", ok: true, why: "These keep the perianal area dry.", ref: "Pruritus ani chapter (Merck)" },
          { t: "Hydrocortisone 1% up to 4 times daily for under 1 week", ok: true, why: "Only short-term steroid is advised.", ref: "Pruritus ani chapter (Merck)" },
          { t: "Scented wet wipes several times a day", ok: false, harm: 15, why: "Wipes and scents irritate." }
        ] },
      { type: "choose", tag: "Steroid", q: "Why not long-term strong steroid?", sec: "patho",
        teach: "Avoid long-term steroids; chronic itch → topical sensitisation, thickened skin. Itch–scratch cycle.",
        options: [
          { t: "It thins and sensitises perianal skin and can mask disease", ok: true, why: "The chapter warns against long-term steroids.", ref: "Pruritus ani chapter" },
          { t: "It's harmless forever", ok: false, harm: 15, why: "Long-term use causes harm." },
          { t: "Steroids cure pinworm", ok: false, harm: 10, why: "Steroids don't kill pinworms." },
          { t: "Steroid is never used", ok: false, harm: 10, why: "Short courses are acceptable." }
        ] },
      { type: "choose", tag: "Grandfather", q: "The grandfather's scaly patch for a year?", sec: "populations",
        teach: "Red flags: fistula, bloody diarrhoea, prolapsing piles, soiling, thickened or scaly skin. Scaly or crusted patch → psoriasis, Bowen, Paget — biopsy.",
        options: [
          { t: "Red flag — biopsy (Bowen or Paget disease, psoriasis)", ok: true, why: "A persistent scaly patch needs biopsy.", ref: "Pruritus ani chapter (Merck)" },
          { t: "Stronger steroid", ok: false, harm: 25, pit: "redflag", why: "Stronger steroid masks a possible cancer." },
          { t: "Albendazole", ok: false, harm: 15, pit: "redflag", why: "Pinworm isn't the cause of a scaly patch." },
          { t: "Reassure", ok: false, harm: 25, pit: "redflag", why: "A persistent scaly patch needs biopsy." }
        ] }
    ],
    debrief: `<ul><li>Most anal itch: hygiene, wipes/soap, moisture, piles, foods.</li>
      <li><b>Child night itch = pinworms</b> — albendazole 400 mg for the whole household.</li>
      <li>Water cleaning, pat dry, cotton, cornstarch; hydrocortisone 1% &lt; 1 week; no long-term steroid.</li>
      <li><b>Red flags</b>: fistula, bloody diarrhoea, prolapse, soiling, thickened/scaly skin → biopsy.</li></ul>`
  });

  /* ===================== 4. Lip angioedema ===================== */
  add({
    id: "lip-ace-inhibitor-tongue-no-itch", chapter: "lip-disorders", chapterTitle: "Lip Disorders — Swelling, Ulcers and Cheilitis",
    title: "A swollen lip with no itch", teaser: "A 58-year-old man woke with his lower lip and the side of his tongue swollen. No itch, no hives. He has taken enalapril for 2 years. His voice is now a bit hoarse. His wife says it happened once before, milder.", specialty: "Emergency medicine", hue: 350, level: 3, diff: 5, band: 6,
    badge: "Bradykinin Not Histamine", diagnosis: "ACE inhibitor angioedema",
    patient: "Man, 58", setting: "Emergency department, JDWNRH",
    vitals: { SpO2: "97%", Voice: "hoarse", Stridor: "none yet", Urticaria: "none" }, start: 55, target: 20,
    decay: { grace: 20, every: 5, drop: 3, why: "Tongue and throat swelling can obstruct the airway." },
    objectives: [
      { t: "Airway and cause", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Other lip problems", stages: [7] }
    ],
    pitfalls: [
      { id: "airway", t: "Underestimating the airway." },
      { id: "acei", t: "Continuing the ACE inhibitor." }
    ],
    intro: "<p>Lip and tongue swelling, <b>no itch or hives</b>, hoarse voice, on <b>enalapril</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Drugs, itch, hives, foods, family history, breathing", a: "<b>Enalapril 2 years; no itch or hives; no new food; no family history of swelling; mild hoarseness, no breathlessness.</b>", k: "key", min: 1, why: "ACE inhibitor, no itch/urticaria = bradykinin angioedema.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Lips, tongue, floor of mouth, voice, stridor, skin", a: "<b>Asymmetric lower-lip and lateral tongue swelling; floor of mouth soft; hoarse voice; no stridor or drooling; no urticaria.</b>", k: "key", min: 1, why: "Tongue/throat involvement, voice change, stridor = airway risk.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Airway assessment (anaesthesia/ENT)", tier: 1, tat: 15, a: "<b>Laryngeal oedema mild; airway currently patent.</b>", k: "key", why: "Voice change means the airway needs urgent assessment.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "Lip + tongue swelling on ACE inhibitor, no itch = drug angioedema (bradykinin-mediated). Itchy swelling + hives after food = allergy (histamine). Recurrent with family history, no urticaria = hereditary angioedema.",
        options: [
          { t: "ACE inhibitor (bradykinin) angioedema", ok: true, why: "No itch or hives, on enalapril.", ref: "Lip chapter [1]" },
          { t: "Food allergy", ok: false, harm: 15, why: "Allergy is itchy with hives." },
          { t: "Hereditary angioedema", ok: false, harm: 10, why: "No family history; the ACE inhibitor explains it." },
          { t: "Cheilitis granulomatosa", ok: false, harm: 10, why: "That's persistent firm swelling." }
        ] },
      { type: "choose", tag: "Airway", q: "Priority?", sec: "manage",
        teach: "Airway: if tongue/throat involved, stridor or voice change → emergency.",
        options: [
          { t: "Treat as an airway emergency — senior airway help, close monitoring", ok: true, why: "Voice change with tongue swelling is an emergency.", ref: "Lip chapter [1]" },
          { t: "Antihistamine and discharge", ok: false, harm: 30, pit: "airway", why: "Airway risk and antihistamines don't treat bradykinin swelling well." },
          { t: "Wait in the waiting room", ok: false, harm: 30, pit: "airway", why: "The airway can close without warning." },
          { t: "Review tomorrow in OPD", ok: false, harm: 30, pit: "airway", why: "Waiting until tomorrow is a dangerous delay." }
        ] },
      { type: "choose", tag: "Cause", multi: true, q: "Long-term plan — select all.", sec: "drugs",
        teach: "Remove cause (stop ACE inhibitor); CCBs can also cause lip swelling. STANDARD (not in chapter): never rechallenge ACE inhibitors; record as an allergy.",
        options: [
          { t: "Stop enalapril permanently", ok: true, why: "Stopping the drug removes the cause.", ref: "Lip chapter [1]" },
          { t: "Record it so ACE inhibitors are never restarted", ok: true, why: "STANDARD (not in chapter): rechallenge risks fatal angioedema." },
          { t: "Choose a new BP drug with his prescriber", ok: true, why: "BP still needs treatment.", ref: "Lip chapter" },
          { t: "Switch to another ACE inhibitor (ramipril)", ok: false, harm: 30, pit: "acei", why: "Same drug class carries the same risk." }
        ] },
      { type: "choose", tag: "Previous", q: "Why did it happen after 2 years of use?", sec: "patho",
        teach: "Bradykinin-mediated with ACE inhibitors and hereditary angioedema; not histamine.",
        options: [
          { t: "ACE inhibitors raise bradykinin, and angioedema can occur at any time during use", ok: true, why: "Bradykinin mechanism explains late onset.", ref: "Lip chapter" },
          { t: "Only happens in the first week", ok: false, harm: 15, pit: "acei", why: "It can occur at any time." },
          { t: "It's a histamine allergy", ok: false, harm: 15, why: "Bradykinin, not histamine." },
          { t: "Coincidence", ok: false, harm: 15, pit: "acei", why: "The ACE inhibitor is the cause." }
        ] },
      { type: "choose", tag: "Cheilitis", scene: "<p>A <b>denture-wearer, 70</b>, has red crusted painful fissures at both mouth corners; Hb low.</p>", q: "Plan?", sec: "populations",
        teach: "Angular cheilitis: dentures, candida, iron/B deficiency; reline dentures/restore height; clotrimazole or mupirocin; iron or vitamin B if deficient. Actinic cheilitis (sun, men > 50) — premalignant; non-healing ulcer > 2 weeks → biopsy.",
        options: [
          { t: "Reline the dentures, clotrimazole (or mupirocin), and correct iron deficiency", ok: true, why: "The chapter's angular cheilitis plan.", ref: "Lip chapter [2]" },
          { t: "Steroid cream alone", ok: false, harm: 10, why: "Treat infection and the denture fold." },
          { t: "Biopsy at once", ok: false, harm: 10, why: "Classic angular cheilitis; treat first." },
          { t: "Ignore the anaemia", ok: false, harm: 15, why: "Iron deficiency contributes." }
        ] }
    ],
    debrief: `<ul><li>Lip swelling: allergy (itchy, hives — histamine) vs <b>ACE inhibitor/HAE (no itch — bradykinin)</b>.</li>
      <li><b>Tongue/throat involvement, voice change, stridor → airway emergency.</b></li>
      <li>Stop the ACE inhibitor for good; don't switch within the class.</li>
      <li>Angular cheilitis: dentures, candida, iron/B; actinic cheilitis premalignant; ulcer &gt; 2 weeks → biopsy.</li></ul>`
  });

  /* ===================== 5. Oral growths ===================== */
  add({
    id: "oralgrowth-palate-lump-woman-adenoma", chapter: "oral-growths", chapterTitle: "Oral Growths — Lumps, Cysts and Patches in the Mouth",
    title: "A painless lump on the palate", teaser: "A 45-year-old woman noticed a soft, painless lump on one side of her hard palate, slowly growing over a year. Her dentist mentioned 'a bony growth that's normal'. Her husband has a hard smooth bony bump exactly in the midline of his palate that has been there for decades.", specialty: "Oral surgery", hue: 300, level: 3, diff: 5, band: 6,
    badge: "Off Midline Soft", diagnosis: "Pleomorphic adenoma of a minor salivary gland (husband: torus palatinus)",
    patient: "Woman, 45 (and husband)", setting: "Dental / maxillofacial OPD, JDWNRH",
    vitals: { Lump: "soft, lateral palate, 1.5 cm", Ulcer: "none", Nodes: "none", Husband: "hard midline bony" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Pleomorphic adenomas can become malignant if left." },
    objectives: [
      { t: "Tell lumps apart", stages: [3, 4] },
      { t: "Act", stages: [5, 6] },
      { t: "Premalignant patches", stages: [7] }
    ],
    pitfalls: [
      { id: "leave", t: "Leaving a lump that needs removal." },
      { id: "over", t: "Removing a harmless torus." }
    ],
    intro: "<p>A <b>soft lateral palatal lump</b> growing over a year; husband has a <b>hard midline bony</b> bump.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Duration, growth, pain, habits, weight, swallowing", a: "<b>Slow growth over a year; painless; non-smoker, no doma; no weight loss or dysphagia.</b>", k: "key", min: 1, why: "Growth, habits and red flags (weight loss, dysphagia).", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Site, consistency, surface, nodes", a: "<b>1.5 cm soft, mobile, smooth lump on the lateral hard palate; intact mucosa; no neck nodes. Husband: hard bony midline palatal swelling.</b>", k: "key", min: 1, why: "Soft movable lateral palate (adenoma) vs hard bony midline (torus).", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Biopsy / imaging", tier: 3, tat: 240, a: "<b>Pleomorphic adenoma.</b>", k: "key", why: "Biopsy anything not resolving — cancer can't be excluded by looking.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Her lump?", sec: "glance",
        teach: "Pleomorphic adenoma: soft, movable, painless; palate; women > 40; complete excision (can become malignant). Torus palatinus: hard bony midline palate; leave alone unless traumatised or denture needed.",
        options: [
          { t: "Pleomorphic adenoma of a palatal salivary gland", ok: true, why: "Soft, mobile, lateral palate in a woman over 40.", ref: "Oral growths chapter [1]" },
          { t: "Torus palatinus", ok: false, harm: 20, pit: "leave", why: "Tori are hard, bony and midline." },
          { t: "Mucocele", ok: false, harm: 10, why: "Mucoceles are bluish on the inner lower lip." },
          { t: "Irritation fibroma", ok: false, harm: 10, why: "Fibromas sit at bite lines or denture edges." }
        ] },
      { type: "choose", tag: "Act", q: "Plan?", sec: "manage",
        teach: "Pleomorphic adenoma: complete excision (can become malignant). Biopsy anything not resolved in a few weeks or of unknown duration.",
        options: [
          { t: "Complete surgical excision", ok: true, why: "It can become malignant if left.", ref: "Oral growths chapter [1]" },
          { t: "Leave it — it's a normal bony growth", ok: false, harm: 25, pit: "leave", why: "It's soft and not a torus." },
          { t: "Partial shave", ok: false, harm: 20, why: "Excision must be complete." },
          { t: "Antifungal", ok: false, harm: 15, why: "This palatal lump is not candida." }
        ] },
      { type: "choose", tag: "Torus", q: "The husband's torus?", sec: "ddx",
        teach: "Tori: leave alone unless traumatised or a denture is needed.",
        options: [
          { t: "Leave it unless traumatised or a denture is needed", ok: true, why: "Tori are harmless bony overgrowths.", ref: "Oral growths chapter [1]" },
          { t: "Excise urgently", ok: false, harm: 20, pit: "over", why: "Excising a torus is unnecessary surgery." },
          { t: "Biopsy", ok: false, harm: 15, pit: "over", why: "Classic torus needs no biopsy." },
          { t: "Radiotherapy", ok: false, harm: 30, pit: "over", why: "Radiotherapy is grossly inappropriate." }
        ] },
      { type: "choose", tag: "Red flags", multi: true, q: "Oral growth red flags — select all.", sec: "patho",
        teach: "Weight loss, neck mass, persistent sore throat, dysphagia; rapid growth, friable or non-homogeneous lesion; tobacco/betel/alcohol. Erythroplakia more ominous than leukoplakia.",
        options: [
          { t: "Neck mass, weight loss, dysphagia", ok: true, why: "Listed systemic red flags.", ref: "Oral growths chapter [1][2]" },
          { t: "Rapid growth or friable, non-homogeneous lesion", ok: true, why: "These are listed local red flags.", ref: "Oral growths chapter [1]" },
          { t: "Tobacco, betel (doma) or alcohol use", ok: true, why: "These are listed risk habits.", ref: "Oral growths chapter (STG 17.6)" },
          { t: "Hard bony midline palate lump for decades", ok: false, harm: 10, pit: "over", why: "That describes a harmless torus." }
        ] },
      { type: "choose", tag: "OSMF", scene: "<p>A <b>doma chewer, 40</b>, has blanched stiff mucosa, burning with chilli and can only open his mouth two fingers wide.</p>", q: "Diagnosis and plan?", sec: "populations",
        teach: "OSMF: blanched stiff mucosa, burning with spicy food, reduced mouth opening; quit habit; mouth-opening physiotherapy; refer. Premalignant — regular review.",
        options: [
          { t: "Oral submucous fibrosis — quit doma, mouth-opening physiotherapy, refer", ok: true, why: "This is the chapter's OSMF plan.", ref: "Oral growths chapter [2]" },
          { t: "Candida — nystatin only", ok: false, harm: 15, why: "Blanched stiff mucosa isn't candida." },
          { t: "Vitamin tablets instead of quitting", ok: false, harm: 20, why: "Vitamins are not a substitute; quit the habit." },
          { t: "Reassure", ok: false, harm: 20, why: "Oral submucous fibrosis is premalignant." }
        ] }
    ],
    debrief: `<ul><li>Torus: hard, bony, midline — leave. <b>Pleomorphic adenoma: soft, mobile, palate, women &gt; 40 — complete excision.</b></li>
      <li>Fibroma (bite line), mucocele (bluish lower lip), papilloma (cauliflower).</li>
      <li>Biopsy anything persistent or of unknown duration.</li>
      <li>Red flags: neck mass, weight loss, dysphagia, rapid/friable lesion, tobacco/doma/alcohol; OSMF: quit, physio, refer.</li></ul>`
  });
})();
