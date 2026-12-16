/* Clinical Quest cases, set 17 (17 Dec 2026): Student-year (band 1) OPD cases, third set —
   steroid-modified tinea, atopic eczema in a child, dental caries, typical reflux.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Steroid-modified tinea ===================== */
  add({
    id: "tinea-shop-cream", chapter: "fungal-skin", chapterTitle: "Fungal skin infections — tinea, pityriasis versicolor and candida",
    title: "The cream from the shop", teaser: "Itchy rings on the waist and groin have spread for 3 months despite a cream from the pharmacy counter.", specialty: "Dermatology", hue: 40, level: 1, diff: 1, band: 1,
    badge: "Edge Hunter", diagnosis: "Extensive steroid-modified tinea corporis and cruris",
    patient: "Man, 28 years, driver", setting: "District hospital OPD, Phuentsholing",
    vitals: { Temp: "36.8 °C" }, start: 60, target: 76,
    objectives: [
      { t: "Recognise tinea made worse by a steroid–antifungal cream", stages: [2, 3] },
      { t: "Choose oral griseofulvin plus topical treatment for extensive disease, with a liver test first", stages: [4, 5] },
      { t: "Give the hygiene advice that stops spread and recurrence", stages: [6] },
      { t: "Handle tinea capitis, a numb pale patch and candida in a diabetic", stages: [7, 8, 9] }
    ],
    pitfalls: [
      { id: "combo-cream", t: "Steroid–antifungal combination creams: they make tinea spread." },
      { id: "stop-early", t: "Stopping treatment as soon as it looks clear, instead of 1 more week." },
      { id: "topical-capitis", t: "Treating tinea capitis with cream alone." },
      { id: "miss-leprosy", t: "Calling a numb pale patch fungal and missing leprosy." }
    ],
    intro: "<p>A 28-year-old driver has <b>itchy, spreading rings on the waist and groin</b>. For 3 months he has used a cream from a shop that 'stops the itch at once'.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "What cream exactly?", a: "<b>A tube with a steroid plus an antifungal.</b>", k: "key", why: "Steroid combinations calm the itch while the fungus spreads ('tinea incognito').", sec: "patho" },
        { t: "Shared towels, combs, clothes; hot sweaty work?", a: "Long hot drives; shares a towel with his brother.", k: "key", why: "Contact with shared items, warmth and sweat drive spread.", sec: "patho" },
        { t: "Diabetes, steroids by mouth, HIV risk?", a: "None known.", k: "key", why: "Extensive or recurrent fungal infection warrants a glucose and HIV check.", sec: "invest" },
        { t: "Liver disease or heavy alcohol?", a: "No.", k: "ok", why: "Griseofulvin needs a baseline liver test.", sec: "drugs" },
        { t: "Does his partner plan a pregnancy?", a: "Not this year.", k: "ok", why: "Men on griseofulvin should avoid fathering a child for 6 months.", sec: "drugs" },
        { t: "His favourite road", a: "—", k: "low", why: "Not relevant to the diagnosis or treatment." }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "Skin scraping for a KOH mount", tier: 2, tat: 30, a: "<b>Fungal hyphae seen.</b>", k: "key", why: "KOH shows hyphae and confirms a dermatophyte.", sec: "invest" },
        { t: "Liver function tests", tier: 2, tat: 60, a: "Normal.", k: "key", why: "A baseline liver test is required before griseofulvin.", sec: "invest" },
        { t: "Blood glucose", tier: 1, tat: 5, a: "Normal.", k: "ok", why: "Extensive fungal infection prompts a glucose check.", sec: "invest" },
        { t: "Skin biopsy", tier: 3, tat: 2880, a: "—", k: "low", why: "Not needed when a KOH mount shows hyphae." }
      ] },
      { type: "choose", tag: "Diagnose", q: "Annular plaques with active scaly edges on waist and groin, hyphae on KOH, 3 months of steroid cream. What is it?", sec: "overview",
        teach: "Tinea: itchy ring with central clearing and a scaly active edge. Steroid creams reduce itch but let the fungus spread, giving extensive, atypical 'tinea incognito'.",
        options: [
          { t: "Extensive, steroid-modified tinea corporis and cruris", ok: true, why: "Typical rings, KOH hyphae and a steroid cream history make this the diagnosis.", ref: "Bhutan STG 2024 §16.1.1; Merck" },
          { t: "Psoriasis", ok: false, why: "Psoriasis has thick silvery scale and pitted nails, and KOH shows no hyphae." },
          { t: "Nummular eczema: stronger steroid", ok: false, harm: 15, pit: "combo-cream", why: "Coin eczema lacks central clearing; more steroid would spread the fungus further." },
          { t: "Pityriasis rosea", ok: false, why: "Rosea starts with a herald patch on the trunk; KOH is negative." }
        ] },
      { type: "choose", tag: "The cream", q: "What about the shop cream?", sec: "glance",
        teach: "Over-the-counter steroid–antifungal combination creams make tinea spread. Stop them.",
        options: [
          { t: "Stop it: the steroid suppresses the skin's defence and lets the fungus spread", ok: true, why: "The chapter's first rule for tinea is to avoid steroid combination creams.", ref: "Bhutan STG 2024 §16.1.1" },
          { t: "Continue it alongside the new treatment", ok: false, harm: 10, pit: "combo-cream", why: "The steroid keeps feeding the spread even with an antifungal added." },
          { t: "Switch to a stronger steroid combination", ok: false, harm: 15, pit: "combo-cream", why: "A stronger steroid makes tinea incognito worse." },
          { t: "Use it only at night", ok: false, harm: 5, pit: "combo-cream", why: "Any steroid on tinea helps the fungus spread." }
        ] },
      { type: "choose", tag: "Treat", q: "How do you treat extensive steroid-modified tinea in an adult?", sec: "manage", heal: 15,
        teach: "Bhutan STG Table 16.1: extensive or steroid-modified tinea corporis — griseofulvin 750–1,000 mg a day for 4 weeks (adults) plus topical miconazole 2% twice daily over and beyond the edge, continued until clear and 1 more week. Baseline liver test first.",
        options: [
          { t: "Griseofulvin 750–1,000 mg a day for 4 weeks plus miconazole 2% twice daily beyond the edge, until clear + 1 week", ok: true, why: "Extensive and steroid-modified disease needs oral plus topical treatment (STG).", ref: "Bhutan STG 2024 Table 16.1" },
          { t: "Miconazole cream alone on the rings for 1 week", ok: false, harm: 10, pit: "stop-early", why: "Cream alone is for a single untreated lesion; one week is far too short." },
          { t: "Griseofulvin 7,500 mg a day", ok: false, harm: 25, why: "Tenfold the adult dose of 750–1,000 mg a day." },
          { t: "A course of oral antibiotics", ok: false, harm: 10, why: "Antibiotics do not treat a fungus." }
        ] },
      { type: "choose", tag: "Counsel", multi: true, q: "What must he know about griseofulvin? Select all.", sec: "drugs",
        teach: "Griseofulvin: take with fatty food; not in pregnancy; men should avoid fathering a child for 6 months; it reduces the effect of hormonal contraception.",
        options: [
          { t: "Take it with fatty food", ok: true, why: "Absorption is better with a fatty meal, as the chapter advises.", ref: "NEML 2025; FDA label" },
          { t: "Avoid fathering a child for 6 months", ok: true, why: "The chapter's caution for men taking griseofulvin." },
          { t: "It reduces the effect of hormonal contraception", ok: true, why: "A partner on the pill needs another method meanwhile." },
          { t: "Stop as soon as the itch stops", ok: false, harm: 10, pit: "stop-early", why: "Continue until clear and 1 more week, or the infection returns." }
        ] },
      { type: "choose", tag: "Hygiene", multi: true, q: "Which advice helps? Select all.", sec: "manage",
        teach: "Wash and change clothes daily, do not share towels, combs or slippers, keep skin and toe webs dry, and apply the cream over and beyond the edge.",
        options: [
          { t: "Wash and change clothes daily; dry skin folds well", ok: true, why: "Warmth and sweat help the fungus grow.", ref: "Chapter typical patient" },
          { t: "Do not share towels, combs or slippers; his brother's itch needs checking", ok: true, why: "Tinea spreads by contact with people and shared items." },
          { t: "Apply the cream over and beyond the edge", ok: true, why: "The active fungus is at the spreading edge." },
          { t: "Wear tight synthetic underwear to keep the cream in", ok: false, why: "Tight synthetic clothing traps sweat and helps the fungus." }
        ] },
      { type: "choose", tag: "A child", scene: "<p><b>A 7-year-old</b> has a patch of hair loss with scale and broken hairs on the scalp.</p>", q: "How is tinea capitis treated?", sec: "manage",
        teach: "Tinea capitis always needs oral treatment: griseofulvin by body weight for 6–8 weeks, plus selenium sulfide or ketoconazole shampoo twice weekly to reduce spread. A kerion (boggy swelling) may need a short oral steroid.",
        options: [
          { t: "Oral griseofulvin by weight for 6–8 weeks plus an antifungal shampoo twice weekly", ok: true, why: "Cream cannot reach fungus inside the hair shaft.", ref: "Bhutan STG 2024 Table 16.1; Merck" },
          { t: "Miconazole cream for 2 weeks", ok: false, harm: 10, pit: "topical-capitis", why: "Topical treatment alone fails in the scalp; oral treatment is always needed." },
          { t: "Shave the head and do nothing else", ok: false, harm: 10, pit: "topical-capitis", why: "Shaving does not kill the fungus." },
          { t: "Steroid cream", ok: false, harm: 15, pit: "combo-cream", why: "Steroid makes tinea spread." }
        ] },
      { type: "choose", tag: "Pale patch", scene: "<p><b>A 30-year-old</b> has a pale patch on the arm with no scale. A cotton wisp is <b>not felt</b> on the patch.</p>", q: "What must you think of?", sec: "ddx",
        teach: "Pale patches: pityriasis versicolor has fine scale on rubbing; vitiligo is chalk-white without scale; a patch with reduced sensation means leprosy until proved otherwise.",
        options: [
          { t: "Leprosy: refer for assessment", ok: true, why: "Reduced sensation in a pale patch is the chapter's clue to leprosy.", ref: "Chapter differential diagnosis" },
          { t: "Pityriasis versicolor: miconazole", ok: false, harm: 15, pit: "miss-leprosy", why: "Versicolor has scale and normal sensation." },
          { t: "Vitiligo: reassure", ok: false, harm: 15, pit: "miss-leprosy", why: "Vitiligo does not cause numbness." },
          { t: "Tinea: griseofulvin", ok: false, harm: 10, pit: "miss-leprosy", why: "No scale or active edge, and numbness is not fungal." }
        ] },
      { type: "choose", tag: "Candida", scene: "<p><b>An overweight 55-year-old</b> has red, moist groin folds with satellite pustules, and it keeps coming back.</p>", q: "What do you do?", sec: "manage",
        teach: "Candida needs predisposing factors: obesity, diabetes, antibiotics, wet skin, dentures, immunosuppression. Remove them, miconazole 2% twice daily, and check glucose (and HIV if recurrent).",
        options: [
          { t: "Miconazole 2% twice daily, keep the folds dry, and check blood glucose", ok: true, why: "Recurrent candida often reveals undiagnosed diabetes.", ref: "Bhutan STG 2024 §16.1.1" },
          { t: "Steroid cream", ok: false, harm: 10, why: "Steroids worsen candida as they worsen tinea." },
          { t: "Griseofulvin", ok: false, harm: 5, why: "Griseofulvin treats dermatophytes, not Candida." },
          { t: "Antibiotic tablets", ok: false, harm: 10, why: "Antibiotics predispose to candida." }
        ] }
    ],
    debrief: `<ul><li><b>Tinea:</b> ring with active scaly edge; KOH shows hyphae.</li>
      <li><b>Never steroid combination creams</b> — they spread tinea.</li>
      <li><b>Single lesion:</b> miconazole 2% BD beyond the edge until clear + 1 week. <b>Extensive/steroid-modified, feet, nails:</b> griseofulvin (adults 750–1,000 mg/day 4 weeks; nails 3 months) + topical; LFT first.</li>
      <li><b>Tinea capitis:</b> always oral, 6–8 weeks, plus shampoo. <b>Numb pale patch:</b> leprosy. <b>Recurrent candida:</b> check glucose.</li></ul>`
  });

  /* ===================== 2. Atopic eczema in a child ===================== */
  add({
    id: "eczema-knees", chapter: "eczema", chapterTitle: "Eczema (atopic and contact dermatitis) — all ages",
    title: "Scratching all night", teaser: "A 3-year-old scratches the backs of her knees until they bleed. She is scrubbed with soap every day.", specialty: "Dermatology", hue: 330, level: 1, diff: 1, band: 1,
    badge: "Barrier Builder", diagnosis: "Moderate atopic eczema",
    patient: "Girl, 3 years, 14 kg", setting: "PHC OPD, Paro",
    vitals: { Temp: "36.7 °C", Weight: "14 kg" }, start: 60, target: 20,
    objectives: [
      { t: "Diagnose atopic eczema in a child", stages: [2] },
      { t: "Repair the barrier: no soap, generous emollients every day", stages: [3, 5] },
      { t: "Use the right steroid strength for site and age, for a set time", stages: [4] },
      { t: "Manage weeping eczema, eczema herpeticum and contact dermatitis", stages: [6, 7, 8] }
    ],
    pitfalls: [
      { id: "soap", t: "Continuing soap and bubble baths that strip the skin barrier." },
      { id: "potent-face", t: "Potent steroids on a child's face, or under 12 months without specialist advice." },
      { id: "steroid-fear", t: "Withholding steroids out of fear, leaving the child scratching." },
      { id: "miss-herpeticum", t: "Missing eczema herpeticum (punched-out erosions, fever)." }
    ],
    intro: "<p>A 3-year-old girl has <b>itchy, dry, red patches behind the knees and in the elbow creases</b>. She wakes at night scratching.</p>",
    stages: [
      { type: "history", q: "Ask her mother.", items: [
        { t: "When did it start, and where?", a: "<b>Cheeks as a baby; now the creases.</b>", k: "key", why: "Onset under 2 and flexural dermatitis are diagnostic criteria.", sec: "glance" },
        { t: "Asthma, hay fever or eczema in the family?", a: "<b>Her father has asthma.</b>", k: "key", why: "Atopy in a first-degree relative counts as a criterion under 4 years.", sec: "glance" },
        { t: "How is she washed?", a: "<b>Scrubbed with soap every day.</b>", k: "key", why: "Soap strips the damaged barrier; children should avoid it.", sec: "manage" },
        { t: "Sleep and daily life?", a: "Wakes 3 times a night; mother exhausted.", k: "ok", why: "Sleep loss and impact on carers are part of severity.", sec: "complications" },
        { t: "Do others at home itch?", a: "No.", k: "ok", why: "Family itch would suggest scabies.", sec: "ddx" },
        { t: "Her favourite colour", a: "Pink.", k: "low", why: "Not relevant to the diagnosis." }
      ] },
      { type: "exam", q: "Examine her skin.", items: [
        { t: "Flexures", a: "<b>Dry, red, thickened plaques with scratch marks behind both knees and in the elbow creases.</b>", k: "key", why: "Flexural eczema with excoriation and local thickening: moderate severity.", sec: "presentation" },
        { t: "Look for weeping, crusts, pustules or punched-out erosions", a: "<b>None.</b>", k: "key", why: "These suggest infection or eczema herpeticum.", sec: "presentation" },
        { t: "Finger webs", a: "Clear; no burrows.", k: "ok", why: "Excludes scabies.", sec: "ddx" },
        { t: "Face", a: "Mild dryness on the cheeks.", k: "ok", why: "The face needs only a mild steroid.", sec: "manage" },
        { t: "Pulse oximetry", a: "98%.", k: "low", why: "Not part of an eczema assessment." }
      ] },
      { type: "choose", tag: "Diagnose", q: "Itchy skin, flexural rash, onset as a baby, dry skin, father with asthma. What is it?", sec: "glance",
        teach: "Atopic eczema in a child: itchy skin plus 3 or more of flexural dermatitis, previous flexural dermatitis, dry skin in the past year, asthma or rhinitis (or atopic first-degree relative under 4 years), onset under 2 years.",
        options: [
          { t: "Atopic eczema, moderate severity", ok: true, why: "Itch plus four criteria; frequent itch, redness, excoriation and thickening make it moderate.", ref: "NICE CG57" },
          { t: "Scabies", ok: false, why: "No burrows and no family itch." },
          { t: "Tinea", ok: false, why: "No ring with an active scaly edge; symmetrical flexural rash." },
          { t: "Psoriasis", ok: false, why: "No well-demarcated silvery plaques or nail pits." }
        ] },
      { type: "choose", tag: "Skin care", q: "What is the foundation of treatment?", sec: "manage", heal: 10,
        teach: "Emollients every day on the whole body, even when clear, in large amounts (250–500 g a week in children); use them as a soap substitute. Bathe at bedtime, pat dry, moisturise immediately. No soap in children.",
        options: [
          { t: "Stop soap; petroleum jelly or emollient on the whole body 2–3 times a day, about 250–500 g a week, even when clear", ok: true, why: "Repairing the barrier is the base of every step of eczema care.", ref: "NICE CG57; Bhutan STG 2024 §16.2.1" },
          { t: "Antiseptic soap twice a day to kill germs", ok: false, harm: 10, pit: "soap", why: "Soap and antiseptics dry and damage the barrier." },
          { t: "Emollient only on red patches, a small tube a month", ok: false, harm: 5, why: "Emollients go on the whole body in large amounts." },
          { t: "Stop bathing completely", ok: false, why: "Daily bedtime bathing with emollient afterwards is advised." }
        ] },
      { type: "choose", tag: "Steroid", q: "Which steroid for the flare?", sec: "manage", heal: 10,
        teach: "Potency by severity and site: moderate (triamcinolone 0.1%) once or twice daily on active body patches, review at 2 weeks; mild (hydrocortisone 1%) on the face. No potent steroid under 12 months, no very potent in children, without specialist advice. Continue about 48 hours after the flare settles.",
        options: [
          { t: "Triamcinolone 0.1% on the active body patches once or twice daily for up to 2 weeks; hydrocortisone 1% on the face; review in 2 weeks", ok: true, why: "Moderate potency for moderate eczema on the body; mild on the face (STG and NICE).", ref: "Bhutan STG 2024 §16.2.1; NICE CG57" },
          { t: "Clobetasol 0.05% on face and body", ok: false, harm: 15, pit: "potent-face", why: "A very potent steroid in a child, and on the face, needs specialist advice." },
          { t: "No steroid ever: they thin the skin", ok: false, harm: 10, pit: "steroid-fear", why: "Used correctly for short periods they are safe; untreated eczema harms sleep and skin." },
          { t: "Oral prednisolone for a month", ok: false, harm: 15, why: "Systemic steroids are not a treatment for childhood eczema in primary care." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do emollients and steroids work together?", sec: "patho",
        teach: "The itch–scratch cycle: a barrier defect lets irritants in, causing inflammation and itch; scratching damages the barrier further. Emollients repair the barrier; steroids calm inflammation.",
        options: [
          { t: "Emollients repair the leaky skin barrier and steroids calm the inflammation, breaking the itch–scratch cycle", ok: true, why: "Treatment works on both sides of the cycle.", ref: "Chapter pathophysiology; Merck" },
          { t: "Steroids kill the eczema germ", ok: false, why: "Eczema is inflammation with a barrier defect, not an infection." },
          { t: "Emollients only make the skin smell nice", ok: false, why: "They are the main treatment." },
          { t: "Eczema is caused by dirt, so cleaning cures it", ok: false, harm: 5, pit: "soap", why: "Eczema is not dirt; over-washing with soap worsens the barrier." }
        ] },
      { type: "choose", tag: "Weeping", scene: "<p><b>Another child</b> has wet, weeping eczema on both hands.</p>", q: "What does the Bhutan STG use to dry it?", sec: "manage",
        teach: "Dilute potassium permanganate soaks (pale pink, almost transparent) three times a day, or saline, then the steroid; avoid the eyes. Check for infection.",
        options: [
          { t: "Dilute pale-pink potassium permanganate soaks three times a day, then the steroid", ok: true, why: "The STG method to dry weeping eczema.", ref: "Bhutan STG 2024 §16.2.1" },
          { t: "Dark purple permanganate solution", ok: false, harm: 15, why: "Strong solutions burn and stain; it must be pale pink, almost transparent." },
          { t: "Keep the hands dry and unwashed", ok: false, why: "Soaks clean and dry weeping skin." },
          { t: "Petroleum jelly only on weeping skin", ok: false, why: "Weeping skin needs drying soaks first." }
        ] },
      { type: "choose", tag: "Danger", scene: "<p><b>A 2-year-old with eczema</b>: over 2 days the face became painful with clustered blisters and punched-out 2 mm erosions; fever 38.6 °C.</p>", q: "What now?", sec: "presentation",
        teach: "Rapidly worsening, painful eczema with clustered blisters and punched-out erosions and fever is eczema herpeticum: systemic aciclovir and same-day referral (ophthalmology if near the eye).",
        options: [
          { t: "Eczema herpeticum: systemic aciclovir and same-day referral", ok: true, why: "Herpes simplex spreading on eczema can be dangerous.", ref: "NICE CG57" },
          { t: "Stronger steroid", ok: false, harm: 20, pit: "miss-herpeticum", why: "Steroid alone lets herpes spread." },
          { t: "Emollient and review in 2 weeks", ok: false, harm: 20, pit: "miss-herpeticum", why: "This is an emergency needing antivirals today." },
          { t: "Impetigo: mupirocin", ok: false, harm: 15, pit: "miss-herpeticum", why: "Punched-out erosions with fever point to herpes." }
        ] },
      { type: "choose", tag: "Contact", scene: "<p><b>A 40-year-old construction worker</b> has dry, cracked, itchy hands that improve on holidays. He handles wet cement.</p>", q: "What is right?", sec: "manage",
        teach: "Contact dermatitis: identify and avoid the irritant or allergen (cement is a common one), protect the skin, mid-potency steroid (triamcinolone 0.1%), emollients; patch testing at JDWNRH if allergy is suspected.",
        options: [
          { t: "Contact dermatitis: gloves and avoidance of wet cement, emollients, triamcinolone 0.1%; patch test at JDWNRH if allergy is suspected", ok: true, why: "Avoiding the cause is the cure; steroid calms the flare.", ref: "Merck; Bhutan STG 2024 §16.2.1" },
          { t: "Griseofulvin", ok: false, why: "Not fungal: it improves away from work." },
          { t: "Wash hands often with strong soap", ok: false, harm: 10, pit: "soap", why: "Soap is another irritant." },
          { t: "Antibiotics", ok: false, why: "No infection is described." }
        ] }
    ],
    debrief: `<ul><li><b>Emollients every day</b>, whole body, large amounts; no soap in children.</li>
      <li><b>Steroid by site:</b> hydrocortisone 1% face/folds; triamcinolone 0.1% body for up to 2 weeks; review at 2 weeks. No potent steroid under 12 months without advice.</li>
      <li><b>Weeping:</b> pale-pink permanganate soaks TDS. <b>Infection:</b> antibiotics.</li>
      <li><b>Eczema herpeticum</b> (punched-out erosions, fever): aciclovir, same-day referral.</li>
      <li><b>Contact dermatitis:</b> avoid the cause; patch test at JDWNRH.</li></ul>`
  });

  /* ===================== 3. Dental caries ===================== */
  add({
    id: "caries-sweet-tea", chapter: "dental-caries", chapterTitle: "Dental Caries (Tooth Decay)",
    title: "It hurts with sweet tea", teaser: "A young monk winces when he drinks sweet tea. He wants an antibiotic for his tooth.", specialty: "Dental", hue: 190, level: 1, diff: 1, band: 1,
    badge: "Sugar Clock", diagnosis: "Dentine caries in a lower molar",
    patient: "Man, 22 years, monk", setting: "BHU dental unit, Wangdue",
    vitals: { Temp: "36.6 °C" }, start: 60, target: 20,
    objectives: [
      { t: "Recognise dentine caries and know it needs a filling, not antibiotics", stages: [2, 3] },
      { t: "Explain how sugar and acid cause decay, and prevent it", stages: [4, 5] },
      { t: "Prevent bottle caries in toddlers", stages: [6] },
      { t: "Spot spreading infection and pulpitis; know who needs endocarditis prophylaxis", stages: [7, 8, 9] }
    ],
    pitfalls: [
      { id: "antibiotic-caries", t: "Antibiotics for decay without spreading infection." },
      { id: "bedtime-bottle", t: "Milk, juice or sweet tea in a bedtime bottle." },
      { id: "no-refer", t: "Giving antibiotics for an infected tooth without referral for dental treatment." },
      { id: "prophylaxis-all", t: "Endocarditis prophylaxis for everyone, or for prosthetic joints." }
    ],
    intro: "<p>A 22-year-old monk has had <b>pain in a lower back tooth when he drinks sweet tea or cold water</b> for a month. The pain stops within seconds.</p>",
    stages: [
      { type: "history", q: "Ask focused questions.", items: [
        { t: "Does the pain come only with cold, hot or sweet, and settle quickly?", a: "<b>Yes, a few seconds, then it settles.</b>", k: "key", why: "Brief pain with stimuli suggests dentine caries; spontaneous lingering pain means the pulp is involved.", sec: "presentation" },
        { t: "Swelling, fever, foul taste, trouble opening the mouth?", a: "<b>None.</b>", k: "key", why: "These STG warning signs mean spreading infection.", sec: "presentation" },
        { t: "How often does he have sugar or sweet tea?", a: "<b>Sweet milk tea 6–8 times a day.</b>", k: "key", why: "Frequent sugar keeps the tooth surface acidic most of the day.", sec: "patho" },
        { t: "Brushing: how often, with what?", a: "Once in the morning, no fluoride paste.", k: "key", why: "Low fluoride and no night brushing raise risk.", sec: "manage" },
        { t: "Heart valve disease or a valve operation?", a: "No.", k: "ok", why: "Some heart conditions need prophylaxis before gum-manipulating dental work.", sec: "manage" },
        { t: "His monastery's founding year", a: "—", k: "low", why: "Not relevant to the toothache." }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Teeth with a mirror and explorer", a: "<b>Brown-black cavity on the chewing surface of a lower molar.</b>", k: "key", why: "A cavity in a stimulus-sensitive tooth means dentine caries.", sec: "invest" },
        { t: "Gums and cheek for swelling", a: "No swelling or sinus.", k: "key", why: "Swelling suggests abscess.", sec: "presentation" },
        { t: "Tap the tooth", a: "Not tender.", k: "ok", why: "Tenderness to tapping suggests apical spread.", sec: "presentation" },
        { t: "Dental radiograph if available", a: "Decay into dentine, not reaching the pulp.", k: "ok", why: "Radiographs are the most important test for depth and hidden lesions.", sec: "invest" },
        { t: "Blood tests", a: "—", k: "low", why: "No blood tests are needed for caries." }
      ] },
      { type: "choose", tag: "Diagnose", q: "Brief pain with sweet and cold, a brown cavity, no swelling. What is it?", sec: "presentation",
        teach: "Enamel caries is painless (white then brown spot). Dentine caries hurts with hot, cold or sweet. Intense, spontaneous or lingering pain means the pulp is involved (pulpitis).",
        options: [
          { t: "Dentine caries without pulp involvement", ok: true, why: "Brief stimulus pain with a cavity, no lingering pain and no swelling.", ref: "Merck 2026" },
          { t: "Irreversible pulpitis", ok: false, why: "Pulpitis gives intense, spontaneous or lingering pain." },
          { t: "Dental abscess", ok: false, why: "No swelling, tenderness or fever." },
          { t: "Maxillary sinusitis", ok: false, why: "Sinusitis makes several upper back teeth ache; this is one lower molar." }
        ] },
      { type: "choose", tag: "Treat", q: "He asks for an antibiotic. What does the tooth need?", sec: "manage", heal: 15,
        teach: "Dentine caries: remove the decay and fill. Antibiotics do not treat caries — only spreading infection. Paracetamol or ibuprofen for pain meanwhile.",
        options: [
          { t: "Refer to the dentist to remove the decay and fill it; paracetamol for pain; no antibiotic", ok: true, why: "Only a filling stops the decay; antibiotics cannot reach or remove it.", ref: "Merck 2026; Bhutan STG 2024 ch. 17" },
          { t: "Amoxicillin for 5 days", ok: false, harm: 10, pit: "antibiotic-caries", why: "Antibiotics do not treat caries and drive resistance." },
          { t: "Extract the tooth at once", ok: false, harm: 10, why: "A dentine cavity can be filled and the tooth kept." },
          { t: "Clove oil and wait", ok: false, harm: 5, why: "The cavity keeps growing until it is filled." }
        ] },
      { type: "choose", tag: "Why?", q: "How does sweet tea rot teeth?", sec: "patho",
        teach: "Plaque bacteria (mainly S. mutans) ferment sugar to acid; below pH 5.5 enamel dissolves. Each sugar exposure starts an acid attack, so frequency matters more than amount. Plaque re-forms within 24 hours.",
        options: [
          { t: "Plaque bacteria turn sugar into acid; below pH 5.5 enamel dissolves, and each sweet drink starts a new acid attack", ok: true, why: "So frequent sugar between meals is the main dietary driver.", ref: "Merck 2026" },
          { t: "Sugar dissolves the tooth directly", ok: false, why: "Bacterial acid from sugar dissolves enamel, not the sugar itself." },
          { t: "Hot tea cracks the enamel", ok: false, why: "The cause is bacterial acid." },
          { t: "Only the total amount of sugar matters", ok: false, why: "Frequency of exposure matters most." }
        ] },
      { type: "choose", tag: "Prevent", multi: true, q: "Which advice prevents new decay? Select all.", sec: "manage",
        teach: "Fluoride toothpaste twice daily including at night (pea-size over 3 years, a smear under 3), soft brush changed every 3 months, floss, cut sugar and acidic drinks between meals, sealants, 6-monthly checks.",
        options: [
          { t: "Fluoride toothpaste twice daily, including at night, for 2–3 minutes", ok: true, why: "Fluoride remineralises early lesions.", ref: "Bhutan STG 2024 ch. 17; Merck" },
          { t: "Fewer sweet teas between meals", ok: true, why: "Fewer acid attacks per day." },
          { t: "Floss daily and a dental check every 6 months", ok: true, why: "Cleans between teeth and catches lesions early." },
          { t: "Change to a hard brush and scrub harder", ok: false, why: "A soft brush is advised; hard scrubbing wears enamel and gums." }
        ] },
      { type: "choose", tag: "Toddler", scene: "<p><b>A 2-year-old</b> has rapidly decaying upper front teeth. She sleeps with a bottle of sweet milk.</p>", q: "What advice?", sec: "presentation",
        teach: "Severe early childhood caries comes from bedtime bottles of milk, formula or juice. Only water in bedtime bottles; a smear of fluoride toothpaste under 3 years; refer to the dentist.",
        options: [
          { t: "Water only in bedtime bottles, a smear of fluoride toothpaste twice daily, and refer to the dentist", ok: true, why: "Stops the overnight sugar bath that causes bottle caries.", ref: "Merck 2026; Bhutan STG 2024" },
          { t: "Sweet tea instead of milk", ok: false, harm: 10, pit: "bedtime-bottle", why: "Any sugary drink at night causes decay." },
          { t: "Baby teeth fall out anyway: ignore", ok: false, harm: 10, why: "Early loss lets neighbours drift and blocks permanent teeth." },
          { t: "A pea-size blob of adult toothpaste", ok: false, why: "Under 3 years use a smear, to reduce fluorosis from swallowing." }
        ] },
      { type: "choose", tag: "Swelling", scene: "<p><b>A 35-year-old</b> with a decayed molar has facial swelling, fever 38.4 °C and a foul taste.</p>", q: "What now?", sec: "manage",
        teach: "STG warning signs of spread: swelling, fever, headache, unable to chew, foul taste, facial swelling. Give amoxicillin 250–500 mg 8-hourly for 5 days, analgesia, warm salt-water rinses, cold compress — and refer: the tooth still needs treatment.",
        options: [
          { t: "Amoxicillin 250–500 mg 8-hourly for 5 days, paracetamol, salt-water rinses, and refer to the dentist", ok: true, why: "Spreading infection needs antibiotics plus definitive dental treatment.", ref: "Bhutan STG 2024 §17.1" },
          { t: "Amoxicillin alone, no referral", ok: false, harm: 15, pit: "no-refer", why: "The source remains; infection returns without dental treatment." },
          { t: "Painkillers only", ok: false, harm: 15, why: "Fever and swelling mean spreading infection." },
          { t: "Hot compress on the face", ok: false, why: "The STG advises a cold compress for swelling." }
        ] },
      { type: "choose", tag: "Lingering pain", scene: "<p><b>A 40-year-old</b> has intense pain in a decayed tooth that wakes him and lasts for minutes after cold.</p>", q: "What does this mean?", sec: "manage",
        teach: "Intense, spontaneous or lingering pain means the pulp is involved. Reversible pulpitis: filling. Irreversible pulpitis or necrosis: root canal treatment and crown, or extraction.",
        options: [
          { t: "Pulpitis: refer for root canal treatment or extraction; analgesia meanwhile", ok: true, why: "Pulp involvement needs endodontic treatment, not just a filling.", ref: "Merck 2026" },
          { t: "Amoxicillin cures pulpitis", ok: false, harm: 10, pit: "antibiotic-caries", why: "Antibiotics do not relieve pulpitis." },
          { t: "Fluoride toothpaste will reverse it", ok: false, why: "Fluoride reverses only early enamel lesions." },
          { t: "Sinusitis", ok: false, why: "One decayed tooth with lingering pain is pulpitis." }
        ] },
      { type: "choose", tag: "Heart", scene: "<p><b>A 50-year-old with a prosthetic mitral valve</b> needs a gum-manipulating extraction. A second patient has a hip replacement.</p>", q: "Who needs endocarditis prophylaxis?", sec: "manage",
        teach: "Prophylaxis only for prosthetic valves or repair material, previous endocarditis, specific congenital heart disease, or valvulopathy after heart transplant: one dose of amoxicillin (usually 2 g adult) 30–60 minutes before. Prosthetic joints: not routinely. Clindamycin is no longer recommended.",
        options: [
          { t: "Only the valve patient: one dose of amoxicillin 2 g 30–60 minutes before", ok: true, why: "A prosthetic valve is a listed indication; prosthetic joints are not.", ref: "Merck 2026 (AHA)" },
          { t: "Both patients, 5 days of amoxicillin", ok: false, harm: 10, pit: "prophylaxis-all", why: "Prosthetic joints do not need routine prophylaxis, and it is a single dose." },
          { t: "Neither", ok: false, harm: 15, why: "A prosthetic valve is a clear indication." },
          { t: "Clindamycin for the valve patient", ok: false, harm: 5, why: "Clindamycin is no longer recommended for this." }
        ] }
    ],
    debrief: `<ul><li><b>Enamel caries:</b> painless; remineralise with fluoride. <b>Dentine caries:</b> brief pain with cold/sweet → fill. <b>Pulpitis:</b> lingering pain → root canal or extraction.</li>
      <li><b>Antibiotics do not treat caries</b>; for spreading infection: amoxicillin 250–500 mg 8-hourly × 5 days + refer.</li>
      <li><b>Prevent:</b> fluoride paste twice daily incl. night (smear under 3, pea-size over 3), less sugar between meals, water only in bedtime bottles, 6-monthly checks.</li>
      <li><b>Endocarditis prophylaxis</b> only for prosthetic valves and listed heart conditions.</li></ul>`
  });

  /* ===================== 4. Typical reflux ===================== */
  add({
    id: "gerd-late-dinner", chapter: "gerd-adult", chapterTitle: "Gastro-oesophageal Reflux Disease — Adults",
    title: "Burning after late dinners", teaser: "An office worker has a burning chest when he lies down after dinner. Heart, or stomach?", specialty: "Medicine", hue: 15, level: 1, diff: 1, band: 1,
    badge: "Step Down", diagnosis: "Typical gastro-oesophageal reflux disease",
    patient: "Man, 35 years, office worker", setting: "Thimphu OPD",
    vitals: { BP: "122/78", Pulse: "74", BMI: "27" }, start: 60, target: 20,
    objectives: [
      { t: "Diagnose typical reflux clinically, after excluding the heart when needed", stages: [2] },
      { t: "Treat with omeprazole before breakfast for 8 weeks plus lifestyle, then step down", stages: [3, 4, 6] },
      { t: "Know that ranitidine is withdrawn and famotidine replaces it", stages: [5] },
      { t: "Recognise alarm features and cardiac chest pain", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "ranitidine", t: "Prescribing ranitidine, withdrawn worldwide in 2020." },
      { id: "ppi-forever", t: "Leaving everyone on full-dose PPI for life without stepping down." },
      { id: "miss-alarm", t: "Treating dysphagia and weight loss as simple reflux." },
      { id: "miss-heart", t: "Calling exertional chest pain 'gas' without an ECG." }
    ],
    intro: "<p>A 35-year-old office worker has <b>burning behind the breastbone after late dinners and when lying down</b>, with a sour taste, for 2 months.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "Difficulty swallowing, weight loss, vomiting, black stools?", a: "<b>None.</b>", k: "key", why: "Alarm features need endoscopy.", sec: "presentation" },
        { t: "Is the pain brought on by exertion? Smoker, diabetes, family history?", a: "<b>Never on exertion</b>; non-smoker.", k: "key", why: "Exertional chest pain with risk factors needs a heart check first.", sec: "ddx" },
        { t: "Meals, alcohol, timing of dinner?", a: "<b>Large dinner at 10 pm, then bed</b>; ara at weekends.", k: "key", why: "Large late meals and alcohol are common triggers.", sec: "overview" },
        { t: "Medicines?", a: "None.", k: "ok", why: "Calcium-channel blockers and nitrates can worsen reflux.", sec: "overview" },
        { t: "Night cough or hoarseness?", a: "Occasional cough at night.", k: "ok", why: "Atypical reflux symptoms.", sec: "presentation" },
        { t: "His favourite film", a: "—", k: "low", why: "Not relevant to the diagnosis." }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "12-lead ECG", tier: 1, tat: 10, a: "<b>Normal.</b>", k: "key", why: "Chest discomfort: a quick ECG is reasonable before calling it reflux.", sec: "invest" },
        { t: "Upper GI endoscopy", tier: 3, tat: 1440, a: "—", k: "low", why: "Not needed for typical symptoms without alarm features." },
        { t: "Barium swallow", tier: 3, tat: 1440, a: "—", k: "low", why: "Not part of the work-up for typical reflux." }
      ] },
      { type: "choose", tag: "Diagnose", q: "Heartburn after late meals and lying down, regurgitation, no alarm features, normal ECG. What is it?", sec: "glance",
        teach: "Typical reflux (heartburn, regurgitation, worse lying down or after meals) needs no tests: treat. Chest pain needs a heart check first; alarm features need endoscopy.",
        options: [
          { t: "Typical gastro-oesophageal reflux disease", ok: true, why: "Classic triggers and symptoms, no alarm features, heart considered.", ref: "ACG 2022" },
          { t: "Angina", ok: false, why: "Not exertional, no risk factors, normal ECG." },
          { t: "Oesophageal cancer", ok: false, why: "No dysphagia or weight loss; he is 35." },
          { t: "Peptic ulcer needing endoscopy now", ok: false, why: "Epigastric pain is the ulcer clue; endoscopy is for alarm features or PPI failure." }
        ] },
      { type: "choose", tag: "Treat", q: "What do you prescribe?", sec: "manage", heal: 15,
        teach: "Omeprazole 20 mg 30–60 minutes before breakfast for 8 weeks plus lifestyle; increase to twice daily if only partly better; then step down to the lowest dose, on-demand use, or famotidine 20 mg at night.",
        options: [
          { t: "Omeprazole 20 mg 30–60 minutes before breakfast for 8 weeks, with lifestyle changes", ok: true, why: "Standard first-line treatment for typical reflux.", ref: "ACG 2022" },
          { t: "Omeprazole 20 mg at bedtime after dinner", ok: false, harm: 5, why: "It is taken before breakfast, as the chapter directs, for best acid control." },
          { t: "Antibiotics", ok: false, harm: 10, why: "Reflux is not an infection." },
          { t: "Endoscopy before any treatment", ok: false, why: "Typical reflux without alarm features is treated first." }
        ] },
      { type: "choose", tag: "Lifestyle", multi: true, q: "Which lifestyle changes help? Select all.", sec: "manage",
        teach: "Weight loss, no meals within 3 hours of bed, raise the head of the bed, reduce alcohol and smoking, identify triggers.",
        options: [
          { t: "Earlier, lighter dinner — nothing within 3 hours of bed", ok: true, why: "A full stomach when lying down drives reflux.", ref: "ACG 2022" },
          { t: "Raise the head of the bed", ok: true, why: "Gravity keeps acid in the stomach at night." },
          { t: "Lose some weight and cut alcohol", ok: true, why: "Obesity and alcohol relax the sphincter and raise pressure." },
          { t: "Lie flat straight after meals to rest the stomach", ok: false, why: "Lying down after meals worsens reflux." }
        ] },
      { type: "choose", tag: "Old guideline", q: "The STG lists ranitidine 150 mg twice daily. Can you use it?", sec: "glance",
        teach: "Ranitidine was withdrawn worldwide in 2020 and replaced by famotidine on the NEML (famotidine 20 mg twice daily or 40 mg at night).",
        options: [
          { t: "No: ranitidine was withdrawn in 2020; use famotidine if an H2 blocker is wanted", ok: true, why: "The chapter flags the STG entry as outdated.", ref: "Bhutan STG 2024 §4.1.1; NEML 2025" },
          { t: "Yes, the STG is always current", ok: false, harm: 10, pit: "ranitidine", why: "Ranitidine is no longer available or recommended." },
          { t: "Use ranitidine at double dose", ok: false, harm: 10, pit: "ranitidine", why: "Ranitidine was withdrawn worldwide in 2020, at any dose." },
          { t: "H2 blockers no longer exist", ok: false, why: "Famotidine is on the NEML." }
        ] },
      { type: "choose", tag: "8 weeks later", scene: "<p><b>Eight weeks later</b> his symptoms have gone. He eats earlier and has lost 3 kg.</p>", q: "What now?", sec: "manage",
        teach: "After 8 weeks, step down to the lowest effective dose, on-demand use, or famotidine at night. Long-term PPI is for grade C/D oesophagitis or Barrett's.",
        options: [
          { t: "Step down: lowest dose or on-demand omeprazole, or famotidine at night; antacid for occasional symptoms", ok: true, why: "Use the least medicine that keeps him well.", ref: "ACG 2022" },
          { t: "Continue omeprazole 20 mg daily for life", ok: false, harm: 5, pit: "ppi-forever", why: "Long-term PPI is for severe oesophagitis or Barrett's, not mild typical reflux." },
          { t: "Double the omeprazole", ok: false, why: "He is well; doubling is for partial response." },
          { t: "Refer for surgery", ok: false, why: "He has responded completely." }
        ] },
      { type: "choose", tag: "Alarm", scene: "<p><b>A 64-year-old woman</b> has new heartburn, food sticking in her chest and 5 kg weight loss in 3 months.</p>", q: "What now?", sec: "presentation",
        teach: "Alarm features — dysphagia, weight loss, anaemia, GI bleeding, persistent vomiting, new symptoms over 60 (lower threshold in Bhutan because of gastric cancer) — need endoscopy.",
        options: [
          { t: "Refer for urgent endoscopy", ok: true, why: "Dysphagia and weight loss over 60 may be cancer.", ref: "ACG 2022; chapter alarm features" },
          { t: "Omeprazole for 8 weeks and review", ok: false, harm: 20, pit: "miss-alarm", why: "A PPI can mask a cancer and delay diagnosis." },
          { t: "Antacid and reassurance", ok: false, harm: 20, pit: "miss-alarm", why: "Alarm features are never simple reflux until proved." },
          { t: "Famotidine", ok: false, harm: 15, pit: "miss-alarm", why: "Acid suppression can mask a cancer; endoscopy comes first." }
        ] },
      { type: "choose", tag: "Heart first", scene: "<p><b>A 55-year-old smoker with diabetes</b> says his 'acidity' comes when he climbs the hill to work and settles with rest.</p>", q: "What first?", sec: "ddx",
        teach: "Exertional chest discomfort with risk factors is angina until proved otherwise: ECG first.",
        options: [
          { t: "ECG and assess for angina before any reflux treatment", ok: true, why: "Exertional pain relieved by rest is the angina pattern.", ref: "Chapter differential diagnosis" },
          { t: "Omeprazole and review in 8 weeks", ok: false, harm: 20, pit: "miss-heart", why: "Missing angina can be fatal." },
          { t: "Antacid before walking", ok: false, harm: 20, pit: "miss-heart", why: "This is the cardiac pattern, not reflux." },
          { t: "Endoscopy", ok: false, harm: 10, pit: "miss-heart", why: "Exertional pain with risk factors needs the heart checked first." }
        ] }
    ],
    debrief: `<ul><li><b>Typical reflux:</b> heartburn and regurgitation, worse lying down or after meals — no tests needed.</li>
      <li><b>Treat:</b> omeprazole 20 mg 30–60 min before breakfast × 8 weeks + lifestyle (no food 3 h before bed, raise bed head, weight, alcohol); then step down.</li>
      <li><b>Ranitidine is withdrawn:</b> famotidine replaces it.</li>
      <li><b>Endoscopy</b> for dysphagia, weight loss, bleeding, anaemia, vomiting, new symptoms over 60. <b>Exertional chest pain:</b> ECG first.</li></ul>`
  });
})();
