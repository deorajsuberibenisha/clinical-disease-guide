/* Clinical Quest cases, set 214 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   moderate–severe acne, head lice, hidradenitis suppurativa, telogen effluvium, generalised itch without rash.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Acne ===================== */
  add({
    id: "acne-student-nodules-steroid-cream", chapter: "acne-rosacea", chapterTitle: "Acne and rosacea — adolescents and adults",
    title: "Spots and a steroid cream", teaser: "A 17-year-old has 40 inflamed spots and 3 nodules on his face and back, and he is using a steroid cream from a shop. It's hurting his confidence. A 12-week plan, never an antibiotic alone.", specialty: "Dermatology", hue: 10, level: 3, diff: 2, band: 3,
    badge: "Never Antibiotic Alone", diagnosis: "Moderate–severe acne vulgaris",
    patient: "Boy, 17", setting: "District hospital skin OPD, Phuentsholing",
    vitals: { T: "36.6 °C", HR: "74", BP: "116/72", RR: "14" }, start: 60, target: 145,
    objectives: [
      { t: "Grade acne", stages: [3] },
      { t: "Treat correctly", stages: [4] },
      { t: "Avoid steroids; rosacea", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "steroid", t: "Steroid creams on acne or rosacea." },
      { id: "abx-alone", t: "Oral antibiotic alone." }
    ],
    intro: "<p>A 17-year-old has <b>spots on his face and back</b> for 3 years; he bought a <b>steroid cream</b> from a shop.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Creams, mood", a: "<b>Using a steroid cream for 2 months; avoids friends.</b>", k: "key", why: "Steroid creams worsen acne; acne has psychological impact.", sec: "ddx" },
        { t: "Fever, ulcerating lesions", a: "None.", k: "ok", why: "Sudden ulcerating acne with fever = acne fulminans (same-day referral).", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Count lesions", a: "<b>About 40 inflamed papules/pustules; 3 nodules; early scars.</b>", k: "key", why: "≥ 35 inflammatory lesions or ≥ 3 nodules = moderate–severe.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Investigations", tier: 1, tat: 5, a: "<b>None needed — clinical diagnosis.</b>", k: "key", why: "Diagnosis is clinical.", sec: "invest" }
      ] },
      { type: "choose", tag: "Grade", q: "Severity?", sec: "glance",
        teach: "NICE: mild–moderate = comedones, up to 34 inflammatory lesions, up to 2 nodules; moderate–severe = ≥ 35 inflammatory lesions or ≥ 3 nodules.",
        options: [
          { t: "Moderate–severe acne", ok: true, why: "40 inflammatory lesions and 3 nodules.", ref: "Acne chapter [3] (NICE)" },
          { t: "Mild acne", ok: false, harm: 15, why: "Over 35 lesions and 3 nodules is moderate–severe." },
          { t: "Rosacea", ok: false, harm: 15, why: "Rosacea has no comedones and is usually 30–50 years." },
          { t: "Folliculitis", ok: false, harm: 10, why: "Facial comedones and nodules are acne." }
        ] },
      { type: "choose", tag: "Treat", q: "Plan?", sec: "manage", heal: 15,
        teach: "12-week course: adapalene + BPO (or azelaic acid) plus oral doxycycline (or lymecycline) once daily. STG: doxycycline 100 mg once daily for 4–6 months with topical therapy. Never an antibiotic alone; antibiotics no longer than 6 months.",
        options: [
          { t: "Stop steroid cream; topical BPO + adapalene/clindamycin plus doxycycline 100 mg daily; review at 12 weeks", ok: true, why: "Combination therapy for moderate–severe acne.", ref: "Acne chapter [1][3]; STG" },
          { t: "Doxycycline alone for a year", ok: false, harm: 25, pit: "abx-alone", why: "Never an antibiotic alone; no longer than 6 months." },
          { t: "Continue the steroid cream", ok: false, harm: 30, pit: "steroid", why: "Steroid creams make acne worse." },
          { t: "Doxycycline 1 g daily", ok: false, harm: 35, why: "Tenfold error: 100 mg once daily." }
        ] },
      { type: "choose", tag: "Refer", q: "Scarring and nodules persist after a full course with oral antibiotic.", sec: "manage",
        teach: "Refer: nodulo-cystic acne, scarring, failure of a course with oral antibiotic (moderate–severe), psychological distress. Isotretinoin is specialist only (pregnancy test, FBC, LFT, glucose, lipids first).",
        options: [
          { t: "Refer to dermatology (isotretinoin is specialist only)", ok: true, why: "Failure of oral antibiotic course with scarring.", ref: "Acne chapter [3][5]" },
          { t: "Second year of doxycycline", ok: false, harm: 20, pit: "abx-alone", why: "Antibiotics no longer than 6 months." },
          { t: "Start isotretinoin yourself", ok: false, harm: 25, why: "Isotretinoin is specialist with baseline tests." },
          { t: "Steroid injection into every spot", ok: false, harm: 20, pit: "steroid", why: "Not the plan; refer to dermatology instead." }
        ] },
      { type: "choose", tag: "Rosacea", scene: "<p>His <b>45-year-old aunt</b> has central facial redness, telangiectasia and pustules, worse with ara and spicy food.</p>", q: "Treatment?", sec: "glance",
        teach: "Rosacea: avoid sun, alcohol, heat, spicy food; sunscreen; mild cleanser; metronidazole 1% cream twice daily; doxycycline for papules/pustules or eye involvement. Never steroid creams.",
        options: [
          { t: "Avoid triggers, sunscreen, metronidazole 1% cream twice daily ± doxycycline", ok: true, why: "Standard rosacea treatment.", ref: "Acne chapter [2][5]" },
          { t: "Hydrocortisone cream", ok: false, harm: 30, pit: "steroid", why: "Steroid creams worsen rosacea." },
          { t: "Benzoyl peroxide scrub", ok: false, harm: 15, why: "Avoid irritating products in rosacea." },
          { t: "More ara to relax", ok: false, harm: 20, why: "Alcohol triggers rosacea." }
        ] }
    ],
    debrief: `<ul><li><b>Grade:</b> ≥ 35 inflammatory or ≥ 3 nodules = moderate–severe.</li>
      <li><b>Topical combination + doxycycline 100 mg;</b> never antibiotic alone; ≤ 6 months.</li>
      <li><b>No steroid creams</b> on acne or rosacea.</li>
      <li><b>Rosacea:</b> triggers, sunscreen, metronidazole cream.</li></ul>`
  });

  /* ===================== 2. Head lice ===================== */
  add({
    id: "lice-boarding-school-pema", chapter: "pediculosis", chapterTitle: "Lice (Pediculosis)",
    title: "Scratching in the dormitory", teaser: "Pema, 8, a boarding-school girl, has scratched her head for three weeks; several classmates too. Crusted sores behind her ears. Find a live louse — and remember day 9.", specialty: "Dermatology", hue: 70, level: 3, diff: 1, band: 3,
    badge: "Day 9 Matters", diagnosis: "Head lice with secondary impetigo",
    patient: "Girl, 8", setting: "District hospital OPD, Trashiyangtse",
    vitals: { T: "36.7 °C", HR: "92", RR: "20", SpO2: "99%" }, start: 60, target: 145,
    objectives: [
      { t: "Confirm active infestation", stages: [3] },
      { t: "Treat properly", stages: [4] },
      { t: "Contacts, school and other lice", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "one-dose", t: "No second treatment." },
      { id: "exclude", t: "Sending the child home from school." }
    ],
    intro: "<p>Pema, 8, has been <b>scratching her head for 3 weeks</b>; several dormitory mates have the same.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Contacts", a: "<b>Shares a dormitory; classmates itching.</b>", k: "key", why: "Head-to-head contact spreads lice.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Scalp, neck", a: "<b>Scratch marks and two crusted sores behind the ears; tender occipital nodes.</b>", k: "key", why: "Secondary impetigo is a lice complication.", sec: "presentation" }
      ] },
      { type: "tests", q: "Test.", items: [
        { t: "Wet combing with conditioner", tier: 1, tat: 10, a: "<b>Three live lice.</b>", k: "key", why: "A live louse confirms active infestation.", sec: "glance" },
        { t: "Nits 1 cm from scalp", tier: 1, tat: 5, a: "Some nits far from scalp.", k: "ok", why: "Nits alone > 6 mm from scalp don't prove active infestation.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "glance",
        teach: "Find a live louse by wet combing with a fine-tooth comb. Nits alone (especially > 6 mm from scalp) do not prove active infestation.",
        options: [
          { t: "Active head lice with secondary impetigo", ok: true, why: "Live lice on wet combing plus crusted sores.", ref: "Lice chapter (Merck; CDC)" },
          { t: "Dandruff", ok: false, harm: 15, why: "Live lice were found, so it is not dandruff." },
          { t: "Scabies", ok: false, harm: 15, why: "Lice were seen in the hair." },
          { t: "Tinea capitis", ok: false, harm: 10, why: "No scaly patch or broken hairs." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment?", sec: "manage", heal: 15,
        teach: "Permethrin 5% (NEML) to dry hair and scalp, rinse with warm water; repeat on day 9 (most products don't kill eggs); wet combing every 3–4 days for 2 weeks; treat impetigo.",
        options: [
          { t: "Permethrin to scalp, repeat on day 9; wet comb every 3–4 days; treat impetigo", ok: true, why: "The day-9 dose kills lice hatched after the first.", ref: "Lice chapter (CDC)" },
          { t: "One permethrin application only", ok: false, harm: 25, pit: "one-dose", why: "Most products don't kill eggs; repeat on day 9." },
          { t: "Shave the head", ok: false, harm: 15, why: "Pediculicide and combing are the treatment." },
          { t: "Kerosene on the hair", ok: false, harm: 35, why: "Not a treatment; use a pediculicide." }
        ] },
      { type: "choose", tag: "School", q: "The warden wants her sent home.", sec: "glance",
        teach: "Check all household/close contacts; treat only those with live lice. No need to send the child home early; return after treatment starts.",
        options: [
          { t: "She can stay in class once treatment starts; check dormitory mates and treat those with live lice", ok: true, why: "Exclusion isn't needed; treat contacts with live lice.", ref: "Lice chapter (CDC)" },
          { t: "Send her home for 2 weeks", ok: false, harm: 20, pit: "exclude", why: "No need to exclude once treatment starts." },
          { t: "Treat the whole school without checking", ok: false, harm: 15, why: "Treat only those with live lice." },
          { t: "Ignore classmates", ok: false, harm: 20, why: "Untreated contacts cause reinfestation." }
        ] },
      { type: "choose", tag: "Pubic", scene: "<p>A <b>25-year-old man</b> has <b>groin itch with tiny crab-like lice</b> at the hair base.</p>", q: "Plan?", sec: "manage",
        teach: "Pubic lice: pediculicide; treat partners from the last month; test for HIV, syphilis, chlamydia and gonorrhoea; wash bedding hot; never pediculicide in eyes.",
        options: [
          { t: "Permethrin; treat partners from the last month; STI tests (HIV, syphilis, chlamydia, gonorrhoea)", ok: true, why: "Pubic lice are a marker of other STIs.", ref: "Lice chapter (CDC 2021)" },
          { t: "Permethrin only, no STI tests", ok: false, harm: 20, why: "Pubic lice need tests for other STIs." },
          { t: "Permethrin to the eyelashes", ok: false, harm: 30, why: "Never put pediculicide in the eyes; use petroleum jelly." },
          { t: "Antibiotics", ok: false, harm: 15, why: "Lice need a pediculicide." }
        ] }
    ],
    debrief: `<ul><li><b>Live louse</b> confirms; nits alone don't.</li>
      <li><b>Permethrin, repeat day 9;</b> wet comb every 3–4 days.</li>
      <li><b>Treat contacts with live lice;</b> no school exclusion.</li>
      <li><b>Pubic lice:</b> partners and STI tests.</li></ul>`
  });

  /* ===================== 3. Hidradenitis suppurativa ===================== */
  add({
    id: "hs-five-drainages-armpits", chapter: "hidradenitis-suppurativa", chapterTitle: "Hidradenitis Suppurativa (Recurrent Armpit and Groin Boils)",
    title: "Fifth drainage in two years", teaser: "A 24-year-old woman (BMI 32, smoker) has had boils in both armpits and groin drained five times in two years. Now there are draining tunnels and scars. These aren't simple boils.", specialty: "Dermatology", hue: 290, level: 3, diff: 2, band: 3,
    badge: "Not Simple Boils", diagnosis: "Hidradenitis suppurativa, Hurley II",
    patient: "Woman, 24, BMI 32", setting: "District hospital surgical OPD, Paro",
    vitals: { T: "37.0 °C", HR: "82", BP: "122/78", RR: "14" }, start: 60, target: 145,
    objectives: [
      { t: "Recognise HS and stage it", stages: [3] },
      { t: "Treat beyond incision", stages: [4] },
      { t: "Escalation and mimics", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "repeat-id", t: "Endless incision and drainage only." },
      { id: "miss-scc", t: "Missing a non-healing ulcer." }
    ],
    intro: "<p>A 24-year-old woman has had <b>painful lumps in both armpits and groin drained five times in two years</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Recurrence, sites", a: "<b>Recurrent painful nodules in armpits and groin; smoker; BMI 32.</b>", k: "key", why: "≥ 2 recurrences in 6 months in typical folds = HS.", sec: "glance" },
        { t: "Bowel symptoms, back pain", a: "None.", k: "ok", why: "HS associates with Crohn disease and spondyloarthritis.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Folds", a: "<b>Two draining tunnels and rope-like scars in both axillae; double-headed comedones.</b>", k: "key", why: "Tunnels and scars = Hurley II.", sec: "overview" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Diagnosis", tier: 1, tat: 5, a: "<b>Clinical; culture of tunnels often negative.</b>", k: "key", why: "Diagnosis is clinical.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "overview",
        teach: "HS: nodules, abscesses, tunnels in armpits, groin, under breasts, perianal; recurring ≥ 2 times in 6 months. Hurley I no tunnels; II recurrent with tunnels/scarring; III diffuse interconnected.",
        options: [
          { t: "Hidradenitis suppurativa, Hurley II", ok: true, why: "Recurrent fold abscesses with tunnels and scarring.", ref: "HS chapter [1][2]" },
          { t: "Recurrent simple boils", ok: false, harm: 20, pit: "repeat-id", why: "Simple boils cure after drainage and don't tunnel." },
          { t: "Hurley III", ok: false, harm: 10, why: "Not diffuse interconnected disease." },
          { t: "Pilonidal disease", ok: false, harm: 15, why: "Pilonidal is the natal cleft only." }
        ] },
      { type: "choose", tag: "Treat", q: "Plan?", sec: "manage", heal: 15,
        teach: "All: stop smoking, weight loss, loose clothing, analgesia, psychological support. Hurley II: 2–3 months of doxycycline, then clindamycin + rifampicin if partial; consider combined pill/spironolactone; deroof tunnels.",
        options: [
          { t: "Stop smoking, weight plan, loose clothing; doxycycline 2–3 months; deroof tunnels", ok: true, why: "Lifestyle plus antibiotic course and deroofing.", ref: "HS chapter [1][2]" },
          { t: "Incise and drain again only", ok: false, harm: 25, pit: "repeat-id", why: "Drainage alone doesn't treat HS." },
          { t: "Single 5-day antibiotic course", ok: false, harm: 20, why: "HS needs a 2–3 month course." },
          { t: "Tell her it's poor hygiene", ok: false, harm: 25, why: "HS is a chronic inflammatory disease, not hygiene." }
        ] },
      { type: "choose", tag: "Partial", q: "Partial response at 3 months.", sec: "manage",
        teach: "Then clindamycin + rifampicin; hormonal options; biologics and surgery at referral (biologics not available locally — refer Hurley III).",
        options: [
          { t: "Clindamycin + rifampicin course; consider combined pill; surgical opinion", ok: true, why: "Next step after partial doxycycline response.", ref: "HS chapter" },
          { t: "Stop all treatment", ok: false, harm: 25, why: "Escalate treatment rather than stopping it." },
          { t: "Doxycycline for life", ok: false, harm: 15, why: "Escalate to clindamycin + rifampicin." },
          { t: "Oral steroids long term", ok: false, harm: 20, why: "Long-term oral steroids are not the escalation plan." }
        ] },
      { type: "choose", tag: "Ulcer", scene: "<p>A <b>60-year-old with 30 years of buttock HS</b> has a <b>non-healing ulcer</b>.</p>", q: "Think?", sec: "ddx",
        teach: "Squamous cell carcinoma: non-healing ulcer in long-standing buttock disease — biopsy.",
        options: [
          { t: "Possible squamous cell carcinoma — biopsy", ok: true, why: "Non-healing ulcer in long-standing buttock HS.", ref: "HS chapter [1]" },
          { t: "More antibiotics", ok: false, harm: 30, pit: "miss-scc", why: "A non-healing ulcer needs biopsy." },
          { t: "Dressings for a year", ok: false, harm: 30, pit: "miss-scc", why: "Exclude cancer with a biopsy first." },
          { t: "Incise and drain", ok: false, harm: 25, pit: "miss-scc", why: "This ulcer needs biopsy, not drainage." }
        ] }
    ],
    debrief: `<ul><li><b>Recurrent fold abscesses</b> → think HS after the second episode.</li>
      <li><b>Hurley staging</b> guides treatment.</li>
      <li><b>Stop smoking, weight loss;</b> doxycycline 2–3 months → clindamycin + rifampicin.</li>
      <li><b>Non-healing buttock ulcer</b> → biopsy for SCC.</li></ul>`
  });

  /* ===================== 4. Hair loss ===================== */
  add({
    id: "hair-loss-four-months-postpartum", chapter: "hair-loss", chapterTitle: "Hair Loss (Alopecia)",
    title: "Handfuls on the pillow", teaser: "A 29-year-old delivered four months ago and now finds handfuls of hair on her pillow. Scalp normal, pull test positive. Diffuse or patchy, scarring or not — the history gives the answer.", specialty: "Dermatology", hue: 35, level: 3, diff: 1, band: 3,
    badge: "Timing Tells", diagnosis: "Telogen effluvium (postpartum)",
    patient: "Woman, 29", setting: "District hospital OPD, Bumthang",
    vitals: { HR: "78", BP: "112/72", T: "36.6 °C", RR: "14" }, start: 60, target: 145,
    objectives: [
      { t: "Classify hair loss", stages: [3] },
      { t: "Treat telogen effluvium", stages: [4] },
      { t: "Patchy loss in children and adults", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "topical-tinea", t: "Topical treatment alone for tinea capitis." },
      { id: "overtreat", t: "Unneeded treatment for effluvium." }
    ],
    intro: "<p>A 29-year-old who <b>delivered 4 months ago</b> finds <b>handfuls of hair on her pillow</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Timing, triggers", a: "<b>Started 3 months after delivery; no new drugs.</b>", k: "key", why: "Shedding 3–4 months after childbirth = telogen effluvium.", sec: "overview" },
        { t: "Thyroid symptoms, diet, periods", a: "Tired; breastfeeding.", k: "ok", why: "Check iron and thyroid.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Scalp, pull test", a: "<b>Diffuse thinning; normal scalp; pull test 8 hairs.</b>", k: "key", why: "> 4–6 hairs per pull = active shedding.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Hb, ferritin, TSH", tier: 2, tat: 1440, a: "<b>Ferritin low; TSH normal.</b>", k: "key", why: "Treat iron deficiency or thyroid triggers.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Type?", sec: "overview",
        teach: "Diffuse: pattern loss; telogen effluvium 3–4 months after illness, delivery, surgery or stress; drugs; thyroid; iron. Patchy: areata, tinea, traction, trichotillomania.",
        options: [
          { t: "Telogen effluvium after childbirth", ok: true, why: "Diffuse shedding 3–4 months after delivery, normal scalp.", ref: "Hair loss chapter [1]" },
          { t: "Alopecia areata", ok: false, harm: 15, why: "Areata is patchy with exclamation-mark hairs." },
          { t: "Scarring alopecia", ok: false, harm: 15, why: "The scalp is normal, without scarring." },
          { t: "Female pattern loss", ok: false, harm: 10, why: "Sudden shedding after delivery fits telogen effluvium." }
        ] },
      { type: "choose", tag: "Treat", q: "Plan?", sec: "manage", heal: 15,
        teach: "Telogen effluvium: remove/treat trigger (iron, thyroid, drug); reassure — regrowth over months.",
        options: [
          { t: "Reassure — regrowth over months; treat iron deficiency", ok: true, why: "Effluvium resolves once the trigger settles.", ref: "Hair loss chapter [1]" },
          { t: "Finasteride", ok: false, harm: 35, pit: "overtreat", why: "Never finasteride in women who could be pregnant." },
          { t: "Clobetasol to the scalp", ok: false, harm: 20, pit: "overtreat", why: "Steroids are for areata, not effluvium." },
          { t: "Stop breastfeeding", ok: false, harm: 20, why: "Not needed; reassure and treat iron." }
        ] },
      { type: "choose", tag: "Child", scene: "<p>A <b>7-year-old</b> has a <b>scaly patch with broken hairs</b>; KOH positive.</p>", q: "Treatment?", sec: "manage",
        teach: "Children: patchy scaly loss = tinea capitis until proven otherwise; needs oral antifungal (griseofulvin, NEML) — topical alone does not cure.",
        options: [
          { t: "Oral griseofulvin (tinea capitis)", ok: true, why: "Tinea capitis needs an oral antifungal.", ref: "Hair loss chapter [3]; STG" },
          { t: "Topical clotrimazole alone", ok: false, harm: 25, pit: "topical-tinea", why: "Topical alone does not cure tinea capitis." },
          { t: "Steroid cream", ok: false, harm: 25, why: "Steroids don't treat fungal infection." },
          { t: "Shave and wait", ok: false, harm: 20, pit: "topical-tinea", why: "Tinea capitis needs oral griseofulvin." }
        ] },
      { type: "choose", tag: "Patch", scene: "<p>A <b>30-year-old man</b> has a <b>smooth round bald patch</b> with exclamation-mark hairs and nail pits.</p>", q: "Treatment?", sec: "manage",
        teach: "Alopecia areata: intralesional triamcinolone 2.5–5 mg/mL (dilute the 40 mg/mL vial), 0.1–3 mL every 4–8 weeks; or clobetasol 0.05% twice daily ~4 weeks.",
        options: [
          { t: "Intralesional triamcinolone diluted to 2.5–5 mg/mL every 4–8 weeks", ok: true, why: "Steroid treats small areata patches in adults.", ref: "Hair loss chapter [2]" },
          { t: "Undiluted triamcinolone 40 mg/mL injected widely", ok: false, harm: 30, why: "The vial must be diluted to 2.5–5 mg/mL." },
          { t: "Griseofulvin", ok: false, harm: 20, why: "Areata is autoimmune, not fungal." },
          { t: "Minoxidil only", ok: false, harm: 10, why: "Steroid is the areata treatment." }
        ] }
    ],
    debrief: `<ul><li><b>Diffuse vs patchy; scarring vs not.</b></li>
      <li><b>Telogen effluvium:</b> 3–4 months after trigger — reassure, treat iron/thyroid.</li>
      <li><b>Child scaly patch:</b> tinea capitis → oral griseofulvin.</li>
      <li><b>Areata:</b> diluted intralesional triamcinolone.</li></ul>`
  });

  /* ===================== 5. Generalised itch ===================== */
  add({
    id: "itch-no-rash-weight-loss", chapter: "generalised-pruritus", chapterTitle: "Generalised Itch (Pruritus) Without Obvious Rash",
    title: "Itch with only scratch marks", teaser: "A 38-year-old man itches all over, especially at night, for two months. There's no rash — only scratch marks — and he has lost weight and sweats at night. Look beyond the skin.", specialty: "General medicine", hue: 60, level: 3, diff: 3, band: 3,
    badge: "Look Beyond the Skin", diagnosis: "Generalised pruritus with B symptoms — suspected lymphoma",
    patient: "Man, 38", setting: "District hospital medical OPD, Dagana",
    vitals: { T: "37.6 °C", HR: "92", BP: "118/74", RR: "16" }, start: 55, target: 145,
    objectives: [
      { t: "Exclude skin causes", stages: [3] },
      { t: "Screen for systemic causes", stages: [4] },
      { t: "Symptom relief and the elderly", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "miss-systemic", t: "Missing a systemic cause." },
      { id: "sedate-elderly", t: "Full-dose sedating antihistamine in elderly." }
    ],
    intro: "<p>A 38-year-old man has <b>itched all over for 2 months</b>, worse at night. Nobody at home itches.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Red flags", a: "<b>Lost 6 kg; night sweats; low-grade fevers.</b>", k: "key", why: "Weight loss and night sweats are red flags.", sec: "glance" },
        { t: "Family itch, new drugs, bathing", a: "No family itch; no new drugs.", k: "ok", why: "Family itch suggests scabies; drugs cause itch.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Skin", a: "<b>Only scratch marks; no burrows or rash.</b>", k: "key", why: "Only scratch marks suggests a systemic cause.", sec: "presentation" },
        { t: "Nodes, liver, spleen, jaundice", a: "Firm 3 cm nodes in the neck and axilla; no jaundice.", k: "ok", why: "Nodes with sweats suggest lymphoma.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "LFT, kidney, TSH, CBC/ferritin, glucose", tier: 2, tat: 1440, a: "<b>Normal liver, kidney, thyroid and glucose; ESR high.</b>", k: "key", why: "No rash → check liver, kidney, thyroid, CBC/ferritin, glucose.", sec: "glance" }
      ] },
      { type: "choose", tag: "Cause", q: "Most likely?", sec: "presentation",
        teach: "Weight loss, sweats, nodes + itch without rash → think lymphoma. Night itch with family affected → scabies.",
        options: [
          { t: "Systemic itch — suspected lymphoma; needs node biopsy", ok: true, why: "Itch without rash plus B symptoms and nodes.", ref: "Pruritus chapter (Merck)" },
          { t: "Scabies — permethrin for the family", ok: false, harm: 25, pit: "miss-systemic", why: "No burrows and no family itch." },
          { t: "Dry skin — emollients only", ok: false, harm: 30, pit: "miss-systemic", why: "Red flags need investigation." },
          { t: "Anxiety", ok: false, harm: 30, pit: "miss-systemic", why: "Weight loss and nodes are objective red flags." }
        ] },
      { type: "choose", tag: "Plan", q: "Next?", sec: "manage", heal: 15,
        teach: "Treat the cause; skin care (lukewarm short baths, mild soap, emollient, cotton); cetirizine by day; avoid topical benzocaine/diphenhydramine creams.",
        options: [
          { t: "Excision node biopsy/referral; emollient, lukewarm baths, cetirizine by day", ok: true, why: "Find the cause while relieving symptoms.", ref: "Pruritus chapter" },
          { t: "Diphenhydramine cream all over", ok: false, harm: 20, why: "Topical antihistamine creams sensitise." },
          { t: "Prednisolone to stop the itch", ok: false, harm: 25, why: "Steroids before a node diagnosis can mask lymphoma." },
          { t: "Hot baths to relieve itch", ok: false, harm: 15, why: "Use lukewarm short baths." }
        ] },
      { type: "choose", tag: "Elderly", scene: "<p>An <b>80-year-old</b> has <b>itchy dry legs in winter</b>; no rash otherwise; bloods normal.</p>", q: "Treatment?", sec: "manage",
        teach: "Legs, winter, older person → xerosis/asteatotic eczema. Emollient after bathing, lukewarm baths. Night: hydroxyzine — sedating; low dose in older adults (falls).",
        options: [
          { t: "Emollient (white soft paraffin) after short lukewarm baths; low-dose hydroxyzine at night only if needed", ok: true, why: "Xerosis responds to skin care; sedation risks falls.", ref: "Pruritus chapter (Merck)" },
          { t: "Hydroxyzine full dose three times daily", ok: false, harm: 30, pit: "sedate-elderly", why: "Sedation and falls in the elderly." },
          { t: "Potent steroid to both legs for months", ok: false, harm: 20, why: "Steroid ointment < 2 weeks for inflamed skin only." },
          { t: "Daily hot baths with strong soap", ok: false, harm: 20, why: "Hot baths and strong soap worsen dry skin." }
        ] },
      { type: "choose", tag: "Bath itch", scene: "<p>A man itches <b>after every bath</b>; Hb 18.5, spleen palpable.</p>", q: "Think?", sec: "presentation",
        teach: "Itch after bathing → polycythaemia vera; treat PV, cholestyramine.",
        options: [
          { t: "Polycythaemia vera — haematology work-up", ok: true, why: "Aquagenic itch with high Hb and spleen.", ref: "Pruritus chapter" },
          { t: "Soap allergy", ok: false, harm: 20, why: "High Hb and spleen point to PV." },
          { t: "Scabies", ok: false, harm: 20, why: "Bath-related itch with high Hb is PV." },
          { t: "Emollient and discharge", ok: false, harm: 25, pit: "miss-systemic", why: "High Hb with spleen needs work-up." }
        ] }
    ],
    debrief: `<ul><li><b>Itch, only scratch marks</b> → check liver, kidney, thyroid, CBC/ferritin, glucose.</li>
      <li><b>Weight loss, sweats, nodes</b> → lymphoma.</li>
      <li><b>Skin care, cetirizine by day;</b> low-dose hydroxyzine at night in elderly.</li>
      <li><b>Itch after bathing</b> → PV.</li></ul>`
  });
})();
