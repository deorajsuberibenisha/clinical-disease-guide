/* Clinical Quest cases, set 267 (19 Dec 2026, session f75a768b): CONSULTANT band 6 — eye and skin 5.
   Dry eye with a dry mouth (Sjögren) by the bukhari, one-sided blepharitis with lash loss (carcinoma), a gelatinous
   "pterygium" (OSSN), a farmer's chilblains treated with fire, and pityriasis rosea in early pregnancy vs syphilis.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are
   labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Dry eye ===================== */
  add({
    id: "dryeye-56-bukhari-dry-mouth-sjogren", chapter: "dry-eye", chapterTitle: "Dry Eye Disease",
    title: "Gritty eyes by the bukhari — and a dry mouth", teaser: "A 56-year-old woman has gritty, burning eyes for months, worse by the wood stove in winter. She also has a dry mouth and joint pains. She has been using antihistamine eye drops and takes an antihistamine tablet nightly for sleep.", specialty: "Ophthalmology / Rheumatology", hue: 190, level: 3, diff: 5, band: 6,
    badge: "Dry Eyes Dry Mouth", diagnosis: "Aqueous-deficient dry eye with probable Sjögren disease",
    patient: "Woman, 56", setting: "Eye OPD, regional referral hospital",
    vitals: { Vision: "6/9 both", Fluorescein: "interpalpebral staining", Mouth: "dry", Joints: "MCP pain" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Severe dry eye raises corneal infection risk." },
    objectives: [
      { t: "Type and cause", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "When to refer", stages: [7] }
    ],
    pitfalls: [
      { id: "drug", t: "Ignoring drying medicines." },
      { id: "refer", t: "Missing red flags." }
    ],
    intro: "<p>Gritty burning eyes, <b>worse by the stove</b>, with a <b>dry mouth and joint pains</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Symptoms, environment, dry mouth, joints, drugs, pain, vision", a: "<b>Gritty burning eyes, worse by the bukhari and in wind, better on rainy days; dry mouth, needs water to swallow bread; MCP pain; antihistamine tablets nightly; no pain or vision loss.</b>", k: "key", min: 1, why: "Environment, drugs, systemic clues; pain or vision loss is urgent.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Lids, lid closure, fluorescein, cornea, acuity", a: "<b>Lid margins normal; good lid closure; fine interpalpebral fluorescein staining; no ulcer; acuity 6/9.</b>", k: "key", min: 1, why: "Clinical diagnosis with fluorescein staining; check lids and closure.", sec: "invest" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Refer for Sjögren work-up (ANA, anti-Ro/La); RA screen", tier: 3, tat: 240, a: "<b>ANA positive, anti-Ro positive — Sjögren disease.</b>", k: "key", why: "Dry mouth + dry eyes → think Sjögren.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Type", q: "Which type and likely cause?", sec: "glance",
        teach: "Aqueous-deficient: postmenopausal, Sjögren, RA, SLE. Evaporative (commoner): meibomian dysfunction, blepharitis. Dry mouth + dry eyes → Sjögren.",
        options: [
          { t: "Aqueous-deficient dry eye — dry mouth and joints suggest Sjögren", ok: true, why: "Dry eyes with dry mouth point to Sjögren.", ref: "Dry eye chapter [1]" },
          { t: "Evaporative from blepharitis", ok: false, harm: 10, why: "Her lid margins are normal." },
          { t: "Allergic conjunctivitis", ok: false, harm: 10, why: "Grittiness, not itch, and no seasonality." },
          { t: "Glaucoma", ok: false, harm: 15, why: "No pain, photophobia or vision loss." }
        ] },
      { type: "choose", tag: "Drugs", q: "Her medicines?", sec: "drugs",
        teach: "Drugs: isotretinoin, anticholinergics incl. antihistamines, sedatives, diuretics, beta-blockers, oral contraceptives. Review drugs.",
        options: [
          { t: "Stop the antihistamine tablets and drops — they dry the eyes", ok: true, why: "Antihistamines are listed drying drugs.", ref: "Dry eye chapter [1]" },
          { t: "Add more antihistamine", ok: false, harm: 20, pit: "drug", why: "Antihistamines worsen dryness." },
          { t: "Add a diuretic for swelling", ok: false, harm: 15, pit: "drug", why: "Diuretics are listed drying drugs." },
          { t: "Drugs are irrelevant", ok: false, harm: 15, pit: "drug", why: "Review drugs is a listed step." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Treatment — select all.", sec: "manage",
        teach: "Artificial tears frequently (carboxymethylcellulose 1%, NEML) 4–6 times daily; lubricant ointment at bedtime; hydrate, humidify, avoid drafts and smoke; stop smoking.",
        options: [
          { t: "Carboxymethylcellulose 1% drops 4–6 times daily", ok: true, why: "Artificial tears on the NEML.", ref: "Dry eye chapter [1][3]" },
          { t: "Lubricant ointment at bedtime", ok: true, why: "Ointment at night is listed.", ref: "Dry eye chapter [1]" },
          { t: "Humidify, avoid sitting close to the stove smoke and drafts", ok: true, why: "Environmental measures are listed.", ref: "Dry eye chapter [1]" },
          { t: "Steroid drops long term", ok: false, harm: 20, why: "Not listed; specialist drops only if refractory." }
        ] },
      { type: "choose", tag: "Rheumatology", q: "Positive anti-Ro?", sec: "manage",
        teach: "Dry eye with possible Sjögren: lubricant drops, refer (Sjögren/CTD). Severely dry eyes are a risk for corneal infection (STG).",
        options: [
          { t: "Rheumatology for Sjögren; continue lubricants; ophthalmology if refractory", ok: true, why: "Sjögren needs specialist care.", ref: "Dry eye chapter [1]" },
          { t: "Antibiotic drops", ok: false, harm: 15, why: "There is no infection to treat." },
          { t: "Nothing further", ok: false, harm: 15, why: "Sjögren is systemic and needs follow-up." },
          { t: "Punctal plugs at a health post", ok: false, harm: 10, why: "Specialist option for refractory dry eye." }
        ] },
      { type: "choose", tag: "Refer", q: "Which symptom means urgent eye referral?", sec: "populations",
        teach: "Refer: pain, reduced vision, corneal ulcer, severe or unresponsive dryness. Keratitis/uveitis/glaucoma: pain, photophobia, reduced vision — urgent.",
        options: [
          { t: "Pain, photophobia or reduced vision", ok: true, why: "These suggest keratitis, uveitis or glaucoma.", ref: "Dry eye chapter [1]" },
          { t: "Mild grittiness in the evening", ok: false, harm: 10, pit: "refer", why: "Typical dry eye, not urgent." },
          { t: "Better on rainy days", ok: false, harm: 10, pit: "refer", why: "This is typical of dry eye." },
          { t: "Watering in wind", ok: false, harm: 10, pit: "refer", why: "Reflex watering is typical." }
        ] }
    ],
    debrief: `<ul><li>Evaporative (meibomian) is commoner; aqueous-deficient with <b>dry mouth → Sjögren</b>.</li>
      <li>Review drying drugs (antihistamines, anticholinergics, diuretics, isotretinoin).</li>
      <li>CMC 1% drops 4–6×/day, night ointment, humidity, avoid smoke.</li>
      <li><b>Pain, reduced vision, ulcer → urgent referral.</b></li></ul>`
  });

  /* ===================== 2. Blepharitis ===================== */
  add({
    id: "bleph-one-lid-lash-loss-sebaceous", chapter: "blepharitis", chapterTitle: "Blepharitis",
    title: "'Blepharitis' in one eyelid only", teaser: "A 68-year-old woman has had a thickened, red right upper lid margin with lash loss for 8 months. She has used antibiotic ointment three times without improvement. Her left lid is normal.", specialty: "Ophthalmology", hue: 20, level: 3, diff: 5, band: 6,
    badge: "One Lid Biopsy", diagnosis: "Unilateral chronic 'blepharitis' — suspected sebaceous carcinoma",
    patient: "Woman, 68", setting: "Eye OPD, JDWNRH",
    vitals: { Side: "right only", Lashes: "lost", "Lid margin": "thickened", Nodes: "preauricular palpable" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Sebaceous carcinoma spreads while treated as blepharitis." },
    objectives: [
      { t: "Red flag", stages: [3, 4] },
      { t: "Ordinary blepharitis care", stages: [5, 6] },
      { t: "Refractory cases", stages: [7] }
    ],
    pitfalls: [
      { id: "miss", t: "Missing unilateral red flags." },
      { id: "dose", t: "Dose error." }
    ],
    intro: "<p><b>One-sided</b> thickened lid margin with <b>lash loss</b> for 8 months.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Side, duration, response, styes, rosacea, scalp scale", a: "<b>Right only; 8 months; no response to three ointment courses; recurrent 'styes' in the same spot; no rosacea or dandruff.</b>", k: "key", min: 1, why: "Unilateral, persistent, recurrent styes in one spot are worrying.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Lid margins, lashes, glands, collarettes, nodes", a: "<b>Right upper lid thickened, yellowish, lash loss; left normal; no collarettes; palpable right preauricular node.</b>", k: "key", min: 1, why: "Lash loss, thickening and nodes on one side are red flags.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Biopsy of the lid", tier: 3, tat: 240, a: "<b>Sebaceous gland carcinoma.</b>", k: "key", why: "Unilateral, lash loss, persistent — biopsy.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Red flag", q: "What's worrying?", sec: "ddx",
        teach: "Eyelid carcinoma (sebaceous, BCC): unilateral, lash loss, persistent — biopsy. Red flag: one-sided, lash loss.",
        options: [
          { t: "Unilateral, persistent with lash loss — biopsy for carcinoma", ok: true, why: "The chapter's red flags for eyelid carcinoma.", ref: "Blepharitis chapter (Merck)" },
          { t: "More antibiotic ointment", ok: false, harm: 25, pit: "miss", why: "Three courses failed; biopsy is needed." },
          { t: "Demodex", ok: false, harm: 10, why: "No collarettes; unilateral lash loss." },
          { t: "Contact dermatitis", ok: false, harm: 10, why: "No new product and lid skin isn't eczematous." }
        ] },
      { type: "choose", tag: "Refer", q: "Biopsy: sebaceous carcinoma.", sec: "manage",
        teach: "Eyelid carcinoma — biopsy and specialist care. STANDARD (not in chapter): oculoplastic and oncology management.",
        options: [
          { t: "Oculoplastic and oncology referral", ok: true, why: "STANDARD (not in chapter): malignancy needs specialist excision and staging." },
          { t: "Warm compresses", ok: false, harm: 25, pit: "miss", why: "A carcinoma needs surgery." },
          { t: "Steroid ointment", ok: false, harm: 20, pit: "miss", why: "Steroid ointment treats nothing here." },
          { t: "Review in a year", ok: false, harm: 25, pit: "miss", why: "Cancer spreads with delay." }
        ] },
      { type: "choose", tag: "Ordinary", multi: true, q: "Her sister has bilateral itchy red crusted lid margins. Daily care — select all.", sec: "manage",
        teach: "Warm compresses 5–10 min once or twice daily, then lid massage; lid scrubs twice daily with 2–3 drops of baby shampoo in ½ cup warm water. Unresponsive after weeks: antibiotic ointment at night 2–4 weeks.",
        options: [
          { t: "Warm compresses 5–10 minutes, then lid massage", ok: true, why: "Warm compresses melt meibum.", ref: "Blepharitis chapter (Merck)" },
          { t: "Lid scrubs twice daily: 2–3 drops baby shampoo in ½ cup warm water", ok: true, why: "The chapter's scrub recipe.", ref: "Blepharitis chapter (Merck)" },
          { t: "Antibiotic ointment at night for 2–4 weeks if unresponsive", ok: true, why: "Listed next step (bacitracin on NEML).", ref: "Blepharitis chapter (Merck; NEML)" },
          { t: "Undiluted shampoo directly in the eye", ok: false, harm: 15, why: "Dilute in warm water on a cotton bud." }
        ] },
      { type: "choose", tag: "Chronic", q: "What should she know about chronic blepharitis?", sec: "glance",
        teach: "Commonest chronic cause: meibomian gland dysfunction. Many patients have it long term; daily lid care. Treat scalp seborrhoea and rosacea.",
        options: [
          { t: "Usually chronic — daily lid care controls it; treat scalp seborrhoea or rosacea", ok: true, why: "Long-term control is the aim.", ref: "Blepharitis chapter (Merck)" },
          { t: "One antibiotic course cures it forever", ok: false, harm: 15, why: "Chronic blepharitis recurs without lid care." },
          { t: "It's contagious", ok: false, harm: 10, why: "Not a contagious condition." },
          { t: "Surgery is first-line", ok: false, harm: 15, why: "Lid hygiene is first-line." }
        ] },
      { type: "choose", tag: "Refractory", q: "Refractory meibomian disease with rosacea — oral option?", sec: "drugs",
        teach: "Refractory MGD/rosacea: oral doxycycline 50–100 mg daily 6–12 weeks, or azithromycin 500 mg day 1 then 250 mg × 4.",
        options: [
          { t: "Doxycycline 50–100 mg daily for 6–12 weeks", ok: true, why: "The chapter's refractory dose.", ref: "Blepharitis chapter (Merck)" },
          { t: "Doxycycline 1,000 mg daily", ok: false, harm: 30, pit: "dose", why: "This is tenfold the 100 mg dose." },
          { t: "Doxycycline in a 6-year-old", ok: false, harm: 20, pit: "dose", why: "STANDARD (not in chapter): avoid tetracyclines in young children." },
          { t: "Oral steroids", ok: false, harm: 15, why: "Not listed for blepharitis." }
        ] }
    ],
    debrief: `<ul><li><b>Unilateral, persistent, lash loss → biopsy</b> (sebaceous carcinoma, BCC).</li>
      <li>Daily: warm compresses 5–10 min + baby-shampoo lid scrubs (2–3 drops in ½ cup).</li>
      <li>Unresponsive: antibiotic ointment at night 2–4 weeks (NEML bacitracin).</li>
      <li>Refractory MGD/rosacea: doxycycline 50–100 mg daily 6–12 weeks.</li></ul>`
  });

  /* ===================== 3. Pterygium ===================== */
  add({
    id: "pterygium-farmer-gelatinous-temporal-ossn", chapter: "pterygium", chapterTitle: "Pterygium and pinguecula",
    title: "A 'pterygium' that grew fast", teaser: "A 45-year-old farmer has a white gelatinous growth with feeder vessels on the temporal side of his eye that has grown fast over 4 months. His other eye has a classic nasal pterygium 2 mm onto the cornea. He works long hours in sun and wind.", specialty: "Ophthalmology", hue: 50, level: 3, diff: 5, band: 6,
    badge: "Atypical Growth Biopsy", diagnosis: "Suspected ocular surface squamous neoplasia (other eye: pterygium)",
    patient: "Man, 45", setting: "Eye OPD, JDWNRH",
    vitals: { Lesion: "gelatinous, white, feeder vessels", Site: "temporal", Growth: "rapid", Vision: "6/6" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "OSSN grows and can invade the eye." },
    objectives: [
      { t: "Typical vs atypical", stages: [3, 4] },
      { t: "Pterygium care", stages: [5, 6] },
      { t: "Surgery", stages: [7] }
    ],
    pitfalls: [
      { id: "atypical", t: "Calling an atypical lesion pterygium." },
      { id: "steroid", t: "Prolonged steroid drops without pressure checks." }
    ],
    intro: "<p>A fast-growing <b>gelatinous white temporal</b> lesion; the other eye has a typical nasal pterygium.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Growth speed, sun exposure, HIV risk, symptoms", a: "<b>Temporal lesion grew over 4 months; years of sun and wind; HIV status unknown; nasal lesion in other eye for years, gritty.</b>", k: "key", min: 1, why: "Rapid growth, atypical site, HIV are OSSN clues.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Shape, colour, vessels, position, extent onto cornea, acuity", a: "<b>Right: gelatinous white temporal lesion with feeder vessels. Left: fleshy nasal triangle 2 mm onto cornea. Acuity 6/6 both.</b>", k: "key", min: 1, why: "Note extent, vascularity, thickness, position; both eyes.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "HIV test; biopsy/excision of the atypical lesion", tier: 3, tat: 240, a: "<b>HIV negative. Excision biopsy: conjunctival intraepithelial neoplasia.</b>", k: "key", why: "Atypical lesions need tissue diagnosis; HIV is a risk.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Atypical", q: "Why is the right eye not a pterygium?", sec: "ddx",
        teach: "OSSN: gelatinous, leukoplakic (white), papillary, feeder vessels, any clock position, rapid growth, HIV. Pterygium: 3 or 9 o'clock, mostly nasal, fleshy triangle.",
        options: [
          { t: "Gelatinous, white, feeder vessels, temporal, rapid growth — suspect OSSN", ok: true, why: "These are the chapter's OSSN red flags.", ref: "Pterygium chapter (expert opinion)" },
          { t: "It's a typical pterygium", ok: false, harm: 25, pit: "atypical", why: "Several atypical features." },
          { t: "Pinguecula", ok: false, harm: 10, why: "A pinguecula is a yellow nodule, not gelatinous." },
          { t: "Pseudopterygium", ok: false, harm: 10, why: "No previous injury, burn or ulcer." }
        ] },
      { type: "choose", tag: "Differences", q: "Pterygium vs pinguecula?", sec: "glance",
        teach: "Pinguecula: raised yellow-white nodule; doesn't cross onto cornea; vision unaffected. Pterygium: fleshy vascular triangle onto cornea; astigmatism; blocks vision near pupil.",
        options: [
          { t: "A pterygium grows onto the cornea; a pinguecula doesn't", ok: true, why: "The chapter's key difference.", ref: "Pterygium chapter (Merck)" },
          { t: "Pinguecula always needs surgery", ok: false, harm: 10, why: "Pinguecula excision is rarely needed." },
          { t: "Pterygium is never sun-related", ok: false, harm: 10, why: "Chronic UV exposure is the cause." },
          { t: "They are the same thing", ok: false, harm: 10, why: "They differ in corneal growth." }
        ] },
      { type: "choose", tag: "Care", multi: true, q: "Left-eye pterygium (2 mm, not near pupil) — select all.", sec: "manage",
        teach: "UV-blocking wrap-around sunglasses, wide-brimmed hat, avoid wind and dust (STG). Artificial tears; short course (1–2 weeks) of mild steroid drops (prednisolone acetate 1%, NEML) for inflamed episodes — check eye pressure if longer.",
        options: [
          { t: "UV-blocking wrap-around sunglasses and a hat", ok: true, why: "The STG's protection advice.", ref: "Pterygium chapter (Bhutan STG)" },
          { t: "Lubricant drops for irritation", ok: true, why: "Artificial tears for symptoms.", ref: "Pterygium chapter (Merck)" },
          { t: "Short 1–2-week steroid drops only for inflamed flares", ok: true, why: "Short courses; check pressure if longer.", ref: "Pterygium chapter (Merck)" },
          { t: "Steroid drops continuously for a year", ok: false, harm: 20, pit: "steroid", why: "Prolonged steroids raise eye pressure." }
        ] },
      { type: "choose", tag: "Refer", q: "When should a pterygium go for surgery?", sec: "manage",
        teach: "Refer if it reaches or threatens the visual axis, causes astigmatism or reduced vision, restricts eye movement, is recurrent and growing, or is atypical.",
        options: [
          { t: "If it threatens the visual axis, causes astigmatism/reduced vision, restricts movement, recurs or is atypical", ok: true, why: "The chapter's surgical indications.", ref: "Pterygium chapter (Merck)" },
          { t: "Every pterygium at diagnosis", ok: false, harm: 15, why: "Many are managed conservatively." },
          { t: "Never", ok: false, harm: 10, why: "Surgery helps when indicated." },
          { t: "Only for cosmetic reasons", ok: false, harm: 10, why: "Vision threat is the main indication." }
        ] },
      { type: "choose", tag: "Surgery", q: "Best operation and follow-up?", sec: "populations",
        teach: "Excision with conjunctival autograft (lowest recurrence); adjuncts (mitomycin C, 5-FU, anti-VEGF) specialist only (scleral melt risk). Post-op drops, sun protection, recurrence mostly within 6–12 months.",
        options: [
          { t: "Excision with conjunctival autograft; sun protection; watch for recurrence over 6–12 months", ok: true, why: "The chapter's lowest-recurrence approach.", ref: "Pterygium chapter (Merck)" },
          { t: "Bare excision without graft", ok: false, harm: 10, why: "Autograft has lower recurrence." },
          { t: "Mitomycin C drops at home", ok: false, harm: 25, why: "Specialist intra-operative only — scleral melt risk." },
          { t: "No follow-up needed", ok: false, harm: 10, why: "Recurrence occurs within 6–12 months." }
        ] }
    ],
    debrief: `<ul><li>Pterygium: fleshy triangle at 3/9 o'clock (nasal) onto cornea; pinguecula stays off.</li>
      <li><b>Gelatinous, white, feeder vessels, atypical site, rapid growth → OSSN — biopsy</b>; check HIV.</li>
      <li>UV sunglasses, hat, lubricants; short steroid courses only for flares.</li>
      <li>Surgery if visual axis/astigmatism/recurrence: excision + conjunctival autograft.</li></ul>`
  });

  /* ===================== 4. Chilblains ===================== */
  add({
    id: "chilblains-farmer-toes-fire-nifedipine", chapter: "chilblains", chapterTitle: "Chilblains (Pernio) & Non-Freezing Cold Injury",
    title: "Burning purple toes every winter", teaser: "A 38-year-old woman farmer gets itchy, burning red-purple swellings on her toes every winter after working in wet fields. She warms her feet directly by the fire and smokes. This year two blisters have ulcerated. Her mother, 62, has new persistent purple fingertip lesions that scar.", specialty: "Dermatology", hue: 300, level: 3, diff: 5, band: 6,
    badge: "Warm and Dry", diagnosis: "Recurrent chilblains (mother: possible chilblain lupus)",
    patient: "Woman, 38 (and mother, 62)", setting: "Skin OPD, district hospital",
    vitals: { Lesions: "toes, blanchable purple", Ulcers: "2 small", Pulses: "present", Smoking: "yes" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Rapid heating and smoking worsen ulcers; lupus may be missed." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Look for lupus", stages: [7] }
    ],
    pitfalls: [
      { id: "heat", t: "Rapid heating by fire or hot water." },
      { id: "dose", t: "Nifedipine dose error." }
    ],
    intro: "<p>Winter <b>itchy burning purple toes</b> after wet fieldwork, warmed by the fire.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Timing, exposure, warming habits, smoking, Raynaud, lupus symptoms", a: "<b>Lesions appear hours after wet cold and last 1–3 weeks; warms feet at the fire; smokes 10/day; no Raynaud colour changes, rash, joint pain or mouth ulcers.</b>", k: "key", min: 1, why: "Damp non-freezing cold; > 24 h; risks: women, smokers, farmers; lupus clues.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Lesions, blisters, pulses, other sites", a: "<b>Blanchable red-purple swellings on several toes; two small ulcers, clean; foot pulses normal; ears spared.</b>", k: "key", min: 1, why: "Blanchable red-purple swelling; severe: blisters, ulcers.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "None for typical young patient; consider lupus/blood tests if older or persistent", tier: 1, tat: 10, a: "<b>Typical seasonal chilblains — no tests needed for her.</b>", k: "key", why: "Older or persistent → lupus and blood disorders.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "Chilblains: tender itchy acral swellings after damp non-freezing cold; localised vasculitis; resolve in 1–3 weeks; late winter/spring. Frostbite: freezing exposure, hard white tissue.",
        options: [
          { t: "Chilblains (pernio)", ok: true, why: "Damp cold, acral purple swellings lasting > 24 h.", ref: "Chilblains chapter (DermNet; Merck)" },
          { t: "Frostbite", ok: false, harm: 10, why: "Frostbite needs freezing and hard white tissue." },
          { t: "Cellulitis", ok: false, harm: 10, why: "Multiple symmetrical toes after cold, no fever." },
          { t: "Gout", ok: false, harm: 10, why: "Several toes, seasonal, cold-related." }
        ] },
      { type: "choose", tag: "Warming", q: "Warming her feet at the fire?", sec: "manage",
        teach: "Do not rub or rapidly heat with fire or hot water. Keep warm and dry: gloves, socks, warm dry rooms, dry footwear; exercise.",
        options: [
          { t: "Stop — don't rub or rapidly heat by fire or hot water; keep feet warm and dry", ok: true, why: "The chapter warns against rapid heating.", ref: "Chilblains chapter" },
          { t: "Fine — heat helps", ok: false, harm: 20, pit: "heat", why: "Rapid heating worsens chilblains." },
          { t: "Soak in very hot water", ok: false, harm: 25, pit: "heat", why: "Risks burns on numb skin." },
          { t: "Rub with snow", ok: false, harm: 20, why: "Don't rub; snow worsens cold injury." }
        ] },
      { type: "choose", tag: "Plan", multi: true, q: "Plan — select all.", sec: "manage",
        teach: "Warm, dry socks and footwear; stop smoking; topical steroid for itch (betamethasone valerate 0.1% BD or NEML betamethasone dipropionate sparingly); ulcers: clean dressings, watch for infection.",
        options: [
          { t: "Dry warm socks, waterproof footwear, warm dry sleeping area", ok: true, why: "Keeping warm and dry is the core.", ref: "Chilblains chapter (Bhutan note)" },
          { t: "Stop smoking", ok: true, why: "Smoking is a listed vasoconstrictor.", ref: "Chilblains chapter" },
          { t: "Topical steroid for itch; clean dressings for the ulcers", ok: true, why: "Listed symptom and ulcer care.", ref: "Chilblains chapter" },
          { t: "Oral antibiotics for all chilblains", ok: false, harm: 15, why: "Only if ulcers become infected." }
        ] },
      { type: "choose", tag: "Nifedipine", q: "Severe recurrent chilblains with ulcers — drug?", sec: "drugs",
        teach: "Severe or recurrent: nifedipine 20–60 mg daily during the cold season (DermNet); NEML 20 mg SR (DH); headache, flushing, low BP. Pentoxifylline or tadalafil alternatives.",
        options: [
          { t: "Nifedipine SR 20–60 mg daily for the cold season", ok: true, why: "This is the chapter's stated dose.", ref: "Chilblains chapter (DermNet; NEML)" },
          { t: "Nifedipine 200–600 mg daily", ok: false, harm: 30, pit: "dose", why: "Tenfold — dangerous hypotension." },
          { t: "Sublingual nifedipine crushed", ok: false, harm: 20, pit: "dose", why: "SR tablets; rapid release causes hypotension." },
          { t: "Beta-blocker", ok: false, harm: 15, why: "Beta-blockers cause vasoconstriction." }
        ] },
      { type: "choose", tag: "Lupus", q: "Her mother, 62, has persistent scarring fingertip lesions.", sec: "populations",
        teach: "Chilblain lupus: chilblains with lupus — persistent, scarring. Older patient or persistent → lupus and blood disorders.",
        options: [
          { t: "Check for lupus and blood disorders — possible chilblain lupus", ok: true, why: "Older, persistent and scarring needs work-up.", ref: "Chilblains chapter" },
          { t: "Reassure — same as her daughter", ok: false, harm: 20, why: "Persistent scarring in an older patient needs tests." },
          { t: "Amputation", ok: false, harm: 25, why: "There is no indication for that." },
          { t: "Treat with heat only", ok: false, harm: 15, why: "This picture needs investigation." }
        ] }
    ],
    debrief: `<ul><li>Damp non-freezing cold → itchy purple acral swellings lasting &gt; 24 h, resolve 1–3 weeks.</li>
      <li><b>Warm and dry; never rub or heat rapidly by fire or hot water</b>; stop smoking.</li>
      <li>Itch: topical steroid; severe/recurrent: nifedipine SR 20–60 mg daily in winter.</li>
      <li>Older or persistent/scarring → lupus and blood tests.</li></ul>`
  });

  /* ===================== 5. Pityriasis rosea ===================== */
  add({
    id: "pr-pregnant-12wk-herald-palms-rpr", chapter: "pityriasis-rosea", chapterTitle: "Pityriasis Rosea",
    title: "A Christmas-tree rash at 12 weeks pregnant", teaser: "A 24-year-old woman, 12 weeks pregnant, had a single oval pink scaly patch on her chest 10 days ago, now followed by many small oval patches across her back. She is itchy. A friend says it's ringworm and she should apply antifungal cream.", specialty: "Dermatology / Obstetrics", hue: 350, level: 3, diff: 5, band: 6,
    badge: "Herald Then Tree", diagnosis: "Pityriasis rosea in early pregnancy",
    patient: "Woman, 24, 12 weeks pregnant", setting: "Skin OPD, JDWNRH",
    vitals: { Herald: "4 cm, collarette", Distribution: "along ribs", Palms: "spared", Nodes: "none" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Missed syphilis harms the fetus; PR in early pregnancy needs obstetric awareness." },
    objectives: [
      { t: "Recognise and exclude syphilis", stages: [3, 4] },
      { t: "Treat itch", stages: [5, 6] },
      { t: "Pregnancy", stages: [7] }
    ],
    pitfalls: [
      { id: "syph", t: "Missing secondary syphilis." },
      { id: "tinea", t: "Treating as tinea." }
    ],
    intro: "<p>A <b>herald patch</b> then many oval patches along skin lines at <b>12 weeks pregnant</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Herald patch, prodrome, new drugs, sexual history, sores", a: "<b>Single patch 10 days ago, then many smaller; flu-like illness before; no new medicines; one partner; no genital or mouth sores.</b>", k: "key", min: 1, why: "Prodrome is common; new drugs and syphilis must be considered.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Herald patch, distribution, palms/soles, mouth, nodes", a: "<b>4 cm salmon oval patch with collarette scale; many 1 cm ovals along the ribs ('Christmas tree'); palms, soles, face spared; no nodes or mouth sores.</b>", k: "key", min: 1, why: "Palms, soles, nodes and mouth sores raise concern for syphilis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "RPR/VDRL (pregnancy screening); KOH if unsure", tier: 2, tat: 60, a: "<b>RPR negative; KOH negative.</b>", k: "key", why: "Exclude syphilis and tinea.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "Herald patch 2–10 cm, then many small ovals within 7–14 days along skin lines ('Christmas tree'). Probably HHV-6/7. Fades in ~5–10 weeks.",
        options: [
          { t: "Pityriasis rosea", ok: true, why: "Herald patch followed by oval patches along skin lines.", ref: "PR chapter (Merck)" },
          { t: "Tinea corporis", ok: false, harm: 15, pit: "tinea", why: "Tinea has an advancing edge, fewer patches, KOH positive." },
          { t: "Guttate psoriasis", ok: false, harm: 10, why: "Guttate follows strep throat with thicker scale." },
          { t: "Pityriasis versicolor", ok: false, harm: 10, why: "Versicolor has fine scale and colour change." }
        ] },
      { type: "choose", tag: "Syphilis", multi: true, q: "When must syphilis be tested? Select all.", sec: "ddx",
        teach: "Syphilis test if palms or soles involved or no herald patch (Merck). Secondary syphilis: palms and soles, lymph nodes, mouth sores — RPR/VDRL.",
        options: [
          { t: "Palms or soles involved", ok: true, why: "A listed syphilis trigger.", ref: "PR chapter (Merck)" },
          { t: "No herald patch", ok: true, why: "A listed syphilis trigger.", ref: "PR chapter (Merck)" },
          { t: "Lymph nodes or mouth sores", ok: true, why: "These suggest secondary syphilis.", ref: "PR chapter (Merck)" },
          { t: "Only if she asks", ok: false, harm: 20, pit: "syph", why: "Clinical triggers decide testing." }
        ] },
      { type: "choose", tag: "Antifungal", q: "Friend's antifungal cream?", sec: "manage",
        teach: "Reassure: harmless, not very contagious, fades on its own. Itch: emollients, mild-to-moderate topical steroid, oral antihistamine (cetirizine).",
        options: [
          { t: "Not needed — it isn't ringworm; reassure", ok: true, why: "KOH is negative; PR is self-limited.", ref: "PR chapter (Merck)" },
          { t: "Use antifungal for 6 weeks", ok: false, harm: 15, pit: "tinea", why: "Antifungals don't treat PR." },
          { t: "Oral griseofulvin", ok: false, harm: 25, pit: "tinea", why: "Wrong diagnosis, and unsafe in pregnancy (STANDARD (not in chapter))." },
          { t: "Isolate her from family", ok: false, harm: 10, why: "PR is not very contagious." }
        ] },
      { type: "choose", tag: "Itch", q: "Itch relief?", sec: "drugs",
        teach: "Emollients, mild-to-moderate topical steroid, oral antihistamine (cetirizine). Sunlight or narrowband UVB may hasten resolution. STG: cetirizine or chlorphenamine.",
        options: [
          { t: "Emollients, mild-to-moderate topical steroid, cetirizine if needed", ok: true, why: "The chapter's itch measures.", ref: "PR chapter (Merck; DermNet; STG)" },
          { t: "Potent oral steroids", ok: false, harm: 20, why: "Not needed for a self-limited rash." },
          { t: "Antibiotics", ok: false, harm: 15, why: "Pityriasis rosea is not bacterial." },
          { t: "Nothing helps itch", ok: false, harm: 10, why: "Emollients and antihistamines help." }
        ] },
      { type: "choose", tag: "Pregnancy", q: "Why tell her obstetrician?", sec: "populations",
        teach: "In the first 15 weeks, PR is linked to miscarriage and preterm birth (Merck).",
        options: [
          { t: "PR in the first 15 weeks is linked to miscarriage and preterm birth — inform antenatal care", ok: true, why: "The chapter's pregnancy warning.", ref: "PR chapter (Merck)" },
          { t: "It has no relevance", ok: false, harm: 20, why: "Early-pregnancy PR is linked to loss." },
          { t: "She must terminate the pregnancy", ok: false, harm: 30, why: "No such advice; inform and monitor." },
          { t: "It causes birth defects in all", ok: false, harm: 15, why: "Not stated; linked to miscarriage and preterm birth." }
        ] }
    ],
    debrief: `<ul><li><b>Herald patch → oval patches along skin lines in 7–14 days</b>; fades in 5–10 weeks.</li>
      <li><b>Test for syphilis</b> if palms/soles, no herald patch, nodes or mouth sores.</li>
      <li>Reassure; emollients, mild steroid, cetirizine; not tinea.</li>
      <li>First 15 weeks of pregnancy: linked to miscarriage and preterm birth — inform antenatal care.</li></ul>`
  });
})();
