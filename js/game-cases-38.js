/* Clinical Quest cases, set 38 (17 Dec 2026): Grade-1 BHU cases, ninth set (band 2, diff 2) —
   unexplained oral thrush in an adult, candida nappy rash, the crying baby,
   blocked ear with wax, Bartholin abscess.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Oral thrush in an adult ===================== */
  add({
    id: "oral-thrush-adult-hiv", chapter: "oral-candidiasis", chapterTitle: "Oral Candidiasis (Thrush)",
    title: "White patches that wipe off", teaser: "A 32-year-old driver has sore white patches in his mouth. He takes no antibiotics, no steroids, wears no dentures. So why does he have thrush?", specialty: "Primary care", hue: 190, level: 2, diff: 2, band: 2,
    badge: "Ask Why It's There", diagnosis: "Oral candidiasis without obvious cause (HIV to be excluded)",
    patient: "Man, 32 years", setting: "Grade 1 BHU",
    vitals: { Temp: "37.2 °C", Pulse: "84", Weight: "−4 kg in 3 months" }, start: 55, target: 40,
    objectives: [
      { t: "Recognise oral thrush", stages: [3] },
      { t: "Treat by Bhutan STG", stages: [4] },
      { t: "Look for the cause", stages: [5, 7] }
    ],
    pitfalls: [
      { id: "no-cause", t: "Treating thrush without asking why." },
      { id: "dose-error", t: "Dose errors." },
      { id: "miss-oesoph", t: "Missing oesophageal candidiasis." }
    ],
    intro: "<p>A 32-year-old long-distance driver has <b>sore white patches in his mouth</b> for 2 weeks. No antibiotics, no inhalers, no dentures. He has lost 4 kg.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Antibiotics, steroids, inhalers, dentures?", a: "<b>None.</b>", k: "key", why: "No local cause found.", sec: "patho" },
        { t: "Weight loss, fever, diarrhoea", a: "<b>Lost 4 kg; night sweats.</b>", k: "key", why: "Systemic illness.", sec: "glance" },
        { t: "Pain on swallowing, chest pain?", a: "No.", k: "key", why: "Oesophageal candidiasis.", sec: "presentation" },
        { t: "Thirst, frequent urination", a: "No.", k: "ok", why: "Diabetes.", sec: "patho" },
        { t: "Sexual and injection risk", a: "Several partners; condoms rarely.", k: "ok", why: "HIV risk.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Mouth — scrape the patches", a: "<b>Creamy plaques wipe off leaving a red, bleeding base.</b>", k: "key", why: "Pseudomembranous candidiasis.", sec: "overview" },
        { t: "Lateral tongue", a: "No vertical white ridges.", k: "ok", why: "Hairy leukoplakia (advanced HIV).", sec: "ddx" },
        { t: "Lymph nodes", a: "Small nodes in neck and axillae.", k: "ok", why: "HIV clue.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "HIV rapid test (with consent)", tier: 1, tat: 20, a: "<b>Reactive — confirm by national algorithm.</b>", k: "key", why: "Thrush without cause → test HIV.", sec: "glance" },
        { t: "Blood glucose", tier: 1, tat: 2, a: "5.4 mmol/L.", k: "key", why: "Exclude diabetes.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Creamy plaques that wipe off leaving a red base.", sec: "overview",
        teach: "Pseudomembranous candidiasis: white curd-like plaques that scrape off leaving a raw or bleeding base. Leukoplakia and hairy leukoplakia do not wipe off.",
        options: [
          { t: "Oral candidiasis (pseudomembranous)", ok: true, why: "Wipes off with a raw base.", ref: "Bhutan STG 17.4.1; Merck" },
          { t: "Leukoplakia", ok: false, why: "Leukoplakia doesn't wipe off." },
          { t: "Lichen planus", ok: false, why: "Lacy striae, bilateral, don't wipe off." },
          { t: "Milk residue", ok: false, why: "He's an adult; base bleeds." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment for mild-moderate thrush?", sec: "manage", heal: 15,
        teach: "STG: nystatin 100,000 IU/mL 6-hourly for 7–14 days, held in the mouth before swallowing. Severe or immunocompromised: fluconazole 150 mg daily or itraconazole 100–200 mg daily for 7 days.",
        options: [
          { t: "Nystatin suspension 6-hourly for 7–14 days (fluconazole 150 mg daily × 7 days if severe or immunocompromised)", ok: true, why: "This is the Bhutan STG regimen.", ref: "Bhutan STG 17.4.1" },
          { t: "Fluconazole 1,500 mg daily", ok: false, harm: 25, pit: "dose-error", why: "A tenfold error — 150 mg." },
          { t: "Amoxicillin", ok: false, harm: 15, why: "Antibiotics cause thrush, not cure it." },
          { t: "Steroid mouthwash", ok: false, harm: 15, why: "Steroids make candida worse." }
        ] },
      { type: "choose", tag: "Why?", q: "Why look for a cause here?", sec: "glance",
        teach: "Thrush in an adult without an obvious cause → test for HIV and diabetes.",
        options: [
          { t: "Thrush in an adult with no local cause suggests HIV or diabetes", ok: true, why: "Finds treatable serious disease.", ref: "Merck; chapter" },
          { t: "No need — just treat", ok: false, harm: 15, pit: "no-cause", why: "Just treating misses HIV or diabetes." },
          { t: "Probably poor brushing", ok: false, harm: 10, pit: "no-cause", why: "Doesn't explain weight loss." },
          { t: "It's from spicy food", ok: false, harm: 5, why: "Spicy food is not a cause of candida." }
        ] },
      { type: "choose", tag: "Mechanism", q: "Why does candida overgrow?", sec: "patho",
        teach: "Candida is a normal commensal; overgrowth when local defences fall (dry mouth, dentures, antibiotics, steroids) or systemic immunity falls (HIV, diabetes, cancer treatment).",
        options: [
          { t: "A normal mouth yeast overgrows when local or immune defences fall", ok: true, why: "Guides the search for a cause.", ref: "Chapter" },
          { t: "Caught from food", ok: false, why: "Candida is a normal mouth commensal." },
          { t: "Spread by kissing only", ok: false, why: "It's overgrowth of his own flora." },
          { t: "Too much vitamin C", ok: false, why: "Vitamin C is not a cause." }
        ] },
      { type: "choose", tag: "Swallow", scene: "<p><b>Two weeks later</b> he has pain behind the breastbone on swallowing.</p>", q: "What now?", sec: "presentation",
        teach: "Pain on swallowing or retrosternal pain suggests oesophageal candidiasis — immunocompromise; systemic antifungal and referral.",
        options: [
          { t: "Suspect oesophageal candidiasis: systemic fluconazole and refer to the ART/medical team", ok: true, why: "Needs systemic treatment and HIV care.", ref: "Chapter" },
          { t: "More nystatin", ok: false, harm: 15, pit: "miss-oesoph", why: "Topical doesn't reach the oesophagus." },
          { t: "Antacids", ok: false, harm: 15, pit: "miss-oesoph", why: "Misses oesophageal candida." },
          { t: "Reassure", ok: false, harm: 15, pit: "miss-oesoph", why: "Odynophagia is significant." }
        ] }
    ],
    debrief: `<ul><li><b>Thrush:</b> white plaques that wipe off with a red base.</li>
      <li><b>STG:</b> nystatin 100,000 IU/mL 6-hourly 7–14 days; severe/immunocompromised fluconazole 150 mg × 7 days.</li>
      <li><b>No obvious cause in an adult</b> → test HIV and glucose.</li>
      <li><b>Pain on swallowing</b> → oesophageal candida → systemic treatment, refer.</li></ul>`
  });

  /* ===================== 2. Candida nappy rash ===================== */
  add({
    id: "nappy-rash-candida", chapter: "nappy-rash", chapterTitle: "Nappy Rash (Napkin Dermatitis)",
    title: "Red in the creases", teaser: "A 7-month-old's nappy rash has spread into the skin folds with little red spots at the edge, after a course of antibiotics. Grandmother has been using a strong cream.", specialty: "Dermatology", hue: 340, level: 2, diff: 2, band: 2,
    badge: "Satellites Mean Yeast", diagnosis: "Candida nappy dermatitis",
    patient: "Boy, 7 months", setting: "Grade 1 BHU",
    vitals: { Temp: "36.8 °C", Weight: "On centile" }, start: 60, target: 22,
    objectives: [
      { t: "Tell irritant from candida", stages: [3] },
      { t: "Treat and prevent", stages: [4, 5] },
      { t: "Avoid strong steroids", stages: [7] }
    ],
    pitfalls: [
      { id: "strong-steroid", t: "Strong steroid on nappy skin." },
      { id: "no-dry", t: "Treating without fixing wetness." }
    ],
    intro: "<p>A 7-month-old's nappy rash has lasted 10 days and <b>spread into the skin folds</b> with little red spots at the edge. He finished amoxicillin last week.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Nappy type and changes, overnight?", a: "<b>Disposable nappy kept on all night.</b>", k: "key", why: "Prolonged wetness.", sec: "overview" },
        { t: "Antibiotics, diarrhoea", a: "<b>Amoxicillin last week; loose stools.</b>", k: "key", why: "Candida triggers.", sec: "overview" },
        { t: "Creams used", a: "<b>Grandmother's 'strong' steroid cream.</b>", k: "key", why: "Strong steroids harm nappy skin.", sec: "manage" },
        { t: "Fever, feeding", a: "Well; feeding well.", k: "ok", why: "Systemic illness.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Nappy area", a: "<b>Beefy red, folds involved, satellite papules and pustules.</b>", k: "key", why: "Candida pattern.", sec: "presentation" },
        { t: "Mouth", a: "<b>White plaques on the tongue.</b>", k: "key", why: "Oral thrush too.", sec: "presentation" },
        { t: "Scalp, skin elsewhere", a: "Normal.", k: "ok", why: "Seborrhoeic, psoriasis.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests?", items: [
        { t: "Clinical diagnosis", tier: 1, tat: 1, a: "<b>Typical candida pattern.</b>", k: "key", why: "No test needed.", sec: "presentation" },
        { t: "Skin swab culture", tier: 2, tat: 2880, a: "Not needed.", k: "low", why: "Only if atypical or unresponsive.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Which?", q: "Folds involved, satellite spots, after antibiotics.", sec: "presentation",
        teach: "Irritant: shiny red convex surfaces, folds spared. Candida: folds involved, beefy red, scaly edge, satellite papules/pustules, often after antibiotics; oral thrush too.",
        options: [
          { t: "Candida nappy rash", ok: true, why: "Folds + satellites + antibiotics + oral thrush.", ref: "Bhutan STG §16.2.3; Bonifaz" },
          { t: "Irritant only", ok: false, why: "Irritant spares the folds." },
          { t: "Impetigo", ok: false, why: "No honey crusts or blisters." },
          { t: "Psoriasis", ok: false, why: "Satellites and thrush point to candida." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment?", sec: "manage", heal: 15,
        teach: "Miconazole 2% cream twice daily until clear (NEML); antifungal first, barrier later; nystatin suspension for mouth; check mother's nipples if breastfeeding. Change often, nappy-free time, no nappy overnight, wash with water, pat dry.",
        options: [
          { t: "Miconazole 2% cream twice daily, nystatin for the mouth, frequent changes and nappy-free time", ok: true, why: "Treats yeast and removes the wet trigger.", ref: "Bhutan STG §16.2.3" },
          { t: "Keep the strong steroid", ok: false, harm: 30, pit: "strong-steroid", why: "Strong steroids thin nappy skin." },
          { t: "Talc and keep nappy on overnight", ok: false, harm: 25, pit: "no-dry", why: "Prolonged wetness drives the rash." },
          { t: "Oral antibiotics", ok: false, harm: 25, why: "Antibiotics helped cause this rash." }
        ] },
      { type: "choose", tag: "Care", q: "Hygiene advice?", sec: "manage",
        teach: "Lukewarm water at every change; pat dry; avoid soaps, perfumed wipes and talc; barrier (zinc or petroleum jelly) once candida treated; cloth napkins washed thoroughly; avoid plastic pants.",
        options: [
          { t: "Water to clean, pat dry, avoid perfumed wipes and talc, barrier cream later, no plastic pants", ok: true, why: "Keeps skin dry and unirritated.", ref: "STG; chapter" },
          { t: "Scrub with soap", ok: false, harm: 20, why: "Soap further irritates the skin." },
          { t: "Plastic pants over cloth", ok: false, harm: 20, pit: "no-dry", why: "Plastic pants trap wetness." },
          { t: "Change twice a day", ok: false, harm: 20, pit: "no-dry", why: "Change often, day and night." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does a wet nappy cause a rash?", sec: "patho",
        teach: "Wet occluded skin softens; friction; urine and stool enzymes irritate, skin pH rises → irritant dermatitis; candida overgrows (commonest complication).",
        options: [
          { t: "Wet, occluded skin softens and stool enzymes irritate it; yeast then overgrows", ok: true, why: "This explains keeping the skin dry.", ref: "Chapter" },
          { t: "Allergy to the baby's skin", ok: false, why: "Wetness and enzymes cause it." },
          { t: "Teething", ok: false, why: "Teething is not a proven cause." },
          { t: "Hot food in mother's diet", ok: false, why: "Mother's diet is not the cause." }
        ] },
      { type: "choose", tag: "Steroid", q: "Grandmother asks to keep using her strong cream. What do you say?", sec: "manage",
        teach: "Only mild hydrocortisone 1%, only a few days, only if very inflamed. Never strong steroids under a nappy.",
        options: [
          { t: "No strong steroids on nappy skin; mild hydrocortisone 1% only for a few days if very inflamed", ok: true, why: "The nappy increases absorption and side effects.", ref: "Bonifaz; chapter" },
          { t: "Strong steroid twice daily", ok: false, harm: 30, pit: "strong-steroid", why: "Skin atrophy and absorption risk." },
          { t: "Steroid mixed with antifungal for weeks", ok: false, harm: 25, pit: "strong-steroid", why: "Prolonged steroid use harms the skin." },
          { t: "Any cream is fine", ok: false, harm: 20, why: "Strong steroids are harmful here." }
        ] }
    ],
    debrief: `<ul><li><b>Irritant:</b> convex surfaces, folds spared. <b>Candida:</b> folds, satellites, after antibiotics.</li>
      <li><b>Treat:</b> miconazole 2% twice daily; nystatin for mouth; barrier later.</li>
      <li><b>Dry:</b> frequent changes, nappy-free time, no nappy overnight, water not soap.</li>
      <li><b>No strong steroids;</b> hydrocortisone 1% briefly only.</li></ul>`
  });

  /* ===================== 3. The crying baby ===================== */
  add({
    id: "colic-6-weeks", chapter: "infant-colic", chapterTitle: "Infant Colic — The Crying Baby",
    title: "Every evening, screaming", teaser: "A 6-week-old screams for three hours every evening. The parents are exhausted and want 'gas drops'. Undress the baby — then reassure, or find what's wrong.", specialty: "Paediatrics", hue: 50, level: 2, diff: 2, band: 2,
    badge: "Never Shake", diagnosis: "Infant colic (after red flags excluded)",
    patient: "Boy, 6 weeks, 4.9 kg", setting: "Grade 1 BHU",
    vitals: { Temp: "36.9 °C", HR: "140", Weight: "Gaining well" }, start: 60, target: 28,
    objectives: [
      { t: "Exclude red flags with a full exam", stages: [3] },
      { t: "Reassure and give real help", stages: [4] },
      { t: "Protect the baby and parents", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "simethicone", t: "Simethicone for colic." },
      { id: "miss-redflag", t: "Missing a serious cause." },
      { id: "honey-infant", t: "Honey for an infant." }
    ],
    intro: "<p>A 6-week-old (4.9 kg) has <b>screamed for about 3 hours every evening</b> for 3 weeks. Between bouts he feeds and grows well. His parents are exhausted.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Vomiting (green, bloody, projectile), blood in stool", a: "<b>None.</b>", k: "key", why: "Red flags.", sec: "glance" },
        { t: "Fever, breathing, lethargy", a: "None.", k: "key", why: "Sepsis/meningitis.", sec: "ddx" },
        { t: "Feeding and growth", a: "<b>Breastfed; gaining well.</b>", k: "key", why: "Colic requires good growth.", sec: "overview" },
        { t: "How are the parents coping?", a: "<b>Mother tearful, not sleeping.</b>", k: "key", why: "Postnatal depression; shaking risk.", sec: "manage" }
      ] },
      { type: "exam", q: "Undress fully and examine.", items: [
        { t: "Fingers, toes, penis", a: "<b>No hair tourniquet.</b>", k: "key", why: "Hidden cause of crying.", sec: "ddx" },
        { t: "Ears, eyes, fontanelle", a: "Normal; fontanelle flat.", k: "key", why: "Otitis, corneal abrasion, raised ICP.", sec: "ddx" },
        { t: "Skin for bruises", a: "None.", k: "key", why: "Non-accidental injury.", sec: "ddx" },
        { t: "Hernial orifices, abdomen", a: "Normal.", k: "ok", why: "Incarcerated hernia.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests?", items: [
        { t: "Weight on growth chart", tier: 1, tat: 3, a: "<b>Following the 50th centile.</b>", k: "key", why: "Good growth supports colic.", sec: "presentation" },
        { t: "Urine dipstick", tier: 1, tat: 5, a: "Normal.", k: "ok", why: "UTI in a crying baby.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Evening crying 3 h/day, healthy, growing, normal full exam.", sec: "overview",
        teach: "Colic: frequent prolonged crying in a healthy, well-growing baby; starts in first month, peaks ~6 weeks, ends by 3–4 months. Up to about 3 h/day at 6 weeks is within normal range. Red flags must be excluded first.",
        options: [
          { t: "Infant colic — a healthy baby with normal peak crying", ok: true, why: "Full exam and growth are normal.", ref: "Merck; Ellwood 2020" },
          { t: "Intussusception", ok: false, why: "No bilious vomiting or blood." },
          { t: "Cow's milk allergy", ok: false, why: "No eczema, vomiting or blood." },
          { t: "Meningitis", ok: false, why: "Afebrile, flat fontanelle, alert." }
        ] },
      { type: "choose", tag: "Help", q: "What do you advise?", sec: "manage", heal: 15,
        teach: "Reassure (healthy, not their fault, ends by 3–4 months). Holding, rocking, swaddling, pacifier, white noise; continue breastfeeding; burp during feeds; L. reuteri may help breastfed babies. Simethicone: no benefit. No honey under 1 year.",
        options: [
          { t: "Reassure, soothing techniques, continue breastfeeding; no simethicone", ok: true, why: "Evidence supports soothing, not gas drops.", ref: "Ellwood 2020; Merck" },
          { t: "Simethicone drops", ok: false, harm: 10, pit: "simethicone", why: "No benefit in a systematic review." },
          { t: "Honey on the dummy", ok: false, harm: 25, pit: "honey-infant", why: "Honey under 1 year risks botulism." },
          { t: "Switch to formula", ok: false, harm: 15, why: "Breastfeeding should continue." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does crying peak at 6 weeks?", sec: "patho",
        teach: "Normal developmental peak in crying; immature self-soothing and sleep regulation; possible gut microbiota factors; swallowed air from crying.",
        options: [
          { t: "Normal developmental crying peak with immature self-soothing", ok: true, why: "Explains why it resolves.", ref: "Chapter" },
          { t: "Proven gut disease", ok: false, why: "Colic has no proven gut cause." },
          { t: "Bad parenting", ok: false, harm: 5, why: "Colic is not the parents' fault." },
          { t: "Evil eye", ok: false, why: "A normal developmental pattern." }
        ] },
      { type: "choose", tag: "Safety", q: "The father admits he feels angry when the baby screams.", sec: "manage",
        teach: "Safe to put the baby down safely and step away for a few minutes; never shake; share care; screen for postnatal depression.",
        options: [
          { t: "It's safe to put the baby down and walk away for a few minutes; never shake; share care; screen mother for depression", ok: true, why: "Prevents abusive head trauma.", ref: "Merck; chapter" },
          { t: "Tell him to be patient", ok: false, harm: 15, why: "Needs a concrete safety plan." },
          { t: "Admit the baby", ok: false, why: "Support and a plan suffice." },
          { t: "Ignore it", ok: false, harm: 20, why: "Ignoring it risks a shaking injury." }
        ] },
      { type: "choose", tag: "Flag", scene: "<p><b>Another 5-week-old</b>: inconsolable crying, green vomiting, distended abdomen.</p>", q: "What now?", sec: "glance",
        teach: "Red flags: green, bloody or projectile vomiting; blood in stool; fever/low temp; breathing difficulty; lethargy; poor weight gain; bruising. Bilious vomiting + distension → obstruction — emergency.",
        options: [
          { t: "Possible intestinal obstruction: nil by mouth, urgent referral", ok: true, why: "Green vomit is a surgical emergency.", ref: "Merck; chapter" },
          { t: "Colic — reassure", ok: false, harm: 30, pit: "miss-redflag", why: "Green vomiting is a red flag." },
          { t: "Gripe water", ok: false, harm: 25, pit: "miss-redflag", why: "Gripe water delays surgery." },
          { t: "Review in a week", ok: false, harm: 30, pit: "miss-redflag", why: "Bowel obstruction can kill within hours." }
        ] }
    ],
    debrief: `<ul><li><b>Colic:</b> healthy, growing baby; peaks ~6 weeks; ends by 3–4 months.</li>
      <li><b>Undress fully:</b> hair tourniquet, ears, eyes, fontanelle, hernia, bruises.</li>
      <li><b>Help:</b> reassurance, soothing; no simethicone; no honey &lt; 1 year.</li>
      <li><b>Safety:</b> safe to step away; never shake; screen for postnatal depression.</li>
      <li><b>Red flags</b> (green vomit, blood, fever, poor growth) → refer.</li></ul>`
  });

  /* ===================== 4. Earwax ===================== */
  add({
    id: "earwax-cotton-bud", chapter: "earwax-impaction", chapterTitle: "Earwax (cerumen) impaction",
    title: "One ear blocked", teaser: "A teacher's right ear has felt blocked and muffled since she cleaned it with a cotton bud. Before you syringe — ask whether you may.", specialty: "ENT", hue: 30, level: 2, diff: 2, band: 2,
    badge: "Soften First", diagnosis: "Cerumen impaction",
    patient: "Woman, 45 years", setting: "Grade 1 BHU",
    vitals: { Temp: "36.7 °C" }, start: 60, target: 21,
    objectives: [
      { t: "Diagnose wax impaction", stages: [3] },
      { t: "Soften, then remove safely", stages: [4, 5] },
      { t: "Know when not to irrigate", stages: [7] }
    ],
    pitfalls: [
      { id: "irrigate-unsafe", t: "Irrigating with a perforation or infection." },
      { id: "candles", t: "Ear candles or cotton buds." }
    ],
    intro: "<p>A 45-year-old teacher's <b>right ear has felt blocked and muffled</b> for 1 week since she cleaned it with a cotton bud.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Previous perforation, ear surgery, grommets?", a: "<b>None.</b>", k: "key", why: "Contraindications to irrigation.", sec: "presentation" },
        { t: "Discharge, pain", a: "<b>None.</b>", k: "key", why: "Infection contraindicates irrigation.", sec: "presentation" },
        { t: "Cotton bud use", a: "<b>Daily.</b>", k: "key", why: "Pushes wax in.", sec: "overview" },
        { t: "Dizziness, tinnitus", a: "Mild tinnitus.", k: "ok", why: "Wax symptoms.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Otoscopy right", a: "<b>Wax fills the canal; drum not seen.</b>", k: "key", why: "Impaction.", sec: "presentation" },
        { t: "Tragus tenderness", a: "None.", k: "ok", why: "Otitis externa.", sec: "ddx" },
        { t: "Left ear", a: "Normal.", k: "ok", why: "Comparison.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests?", items: [
        { t: "Otoscopy is enough", tier: 1, tat: 2, a: "<b>Diagnosis made.</b>", k: "key", why: "No other test needed.", sec: "invest" },
        { t: "Audiogram first", tier: 3, tat: 1440, a: "Only if hearing loss persists after removal.", k: "low", why: "Not before removal.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Blocked muffled ear after cotton bud, canal full of wax.", sec: "presentation",
        teach: "Cerumen impaction is the commonest cause of external ear obstruction; hearing loss, tinnitus, fullness; cotton buds push wax deeper.",
        options: [
          { t: "Earwax impaction", ok: true, why: "Wax fills the canal after cotton bud use.", ref: "Merck; NHS" },
          { t: "Otitis externa", ok: false, why: "There is no pain or discharge." },
          { t: "Sudden sensorineural hearing loss", ok: false, why: "The canal is blocked by wax." },
          { t: "Foreign body", ok: false, why: "Wax is seen, not an object." }
        ] },
      { type: "choose", tag: "First", q: "What do you do first?", sec: "manage", heal: 15,
        teach: "Soften: olive/almond oil 2–3 drops, ear up for 5–10 min, 3–4 times daily for 3–5 days; many clear in ~2 weeks. Still blocked after 5 days → irrigation (body-temperature water) or removal. No ear candles.",
        options: [
          { t: "Olive oil drops 3–4 times daily for 3–5 days, then irrigate if still blocked; stop cotton buds", ok: true, why: "Softened wax clears or irrigates easily.", ref: "NHS; Merck" },
          { t: "Dig it out with a hairpin", ok: false, harm: 25, why: "Injures the canal and drum." },
          { t: "Ear candle", ok: false, harm: 20, pit: "candles", why: "Ear candles are ineffective and burn." },
          { t: "Antibiotic drops", ok: false, harm: 15, why: "There's no infection to treat." }
        ] },
      { type: "choose", tag: "Irrigate", q: "Day 6, still blocked. How do you irrigate?", sec: "manage",
        teach: "Irrigate with body-temperature water (electronic irrigator); stop if pain, dizziness or bleeding; refer to ENT if failed or drum not seen.",
        options: [
          { t: "Body-temperature water, gentle stream; stop for pain, dizziness or bleeding", ok: true, why: "Cold water causes vertigo; force injures the drum.", ref: "NHS; chapter" },
          { t: "Cold water at high pressure", ok: false, harm: 25, why: "This causes vertigo and drum injury." },
          { t: "Continue despite pain", ok: false, harm: 25, why: "Stop at once if it is painful." },
          { t: "Use a cotton bud after", ok: false, harm: 15, pit: "candles", why: "A cotton bud pushes wax back in." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do cotton buds cause impaction?", sec: "patho",
        teach: "Wax traps dirt and migrates outward with skin; pushing wax inward or obstructing migration causes impaction.",
        options: [
          { t: "Wax normally moves outward on its own; buds push it deep", ok: true, why: "Explains advice to stop using them.", ref: "NHS; chapter" },
          { t: "Buds produce wax", ok: false, why: "Cotton buds push wax inward." },
          { t: "Wax is dirt that must be cleaned", ok: false, why: "Earwax is protective, not dirt." },
          { t: "They don't", ok: false, why: "They commonly cause impaction." }
        ] },
      { type: "choose", tag: "Don't", scene: "<p><b>Another man</b> with blocked ear has had a perforated drum and ear discharge before.</p>", q: "Irrigate?", sec: "manage",
        teach: "Never irrigate with perforation or infection; no drops with perforation; refer to ENT for microsuction.",
        options: [
          { t: "No irrigation or drops — refer to ENT for microsuction", ok: true, why: "Water through a perforation causes infection.", ref: "NHS; Merck" },
          { t: "Irrigate gently", ok: false, harm: 30, pit: "irrigate-unsafe", why: "Contraindicated with perforation." },
          { t: "Olive oil drops", ok: false, harm: 20, pit: "irrigate-unsafe", why: "No drops with perforation." },
          { t: "Hydrogen peroxide", ok: false, harm: 25, pit: "irrigate-unsafe", why: "Peroxide irritates the middle ear." }
        ] }
    ],
    debrief: `<ul><li><b>Wax:</b> blocked, muffled ear; cotton buds push it deep.</li>
      <li><b>Soften</b> with oil 3–5 days; many clear.</li>
      <li><b>Irrigate</b> with body-temperature water; stop for pain, dizziness, bleeding.</li>
      <li><b>Never irrigate</b> with perforation or infection → ENT microsuction. No ear candles.</li></ul>`
  });

  /* ===================== 5. Bartholin abscess ===================== */
  add({
    id: "bartholin-abscess", chapter: "bartholin-cyst", chapterTitle: "Bartholin Gland Cyst and Abscess",
    title: "Can't sit down", teaser: "A 26-year-old has a hot, tender, swollen lump at the lower edge of the vaginal opening and can barely walk. Drain it — but in a way that stops it coming back.", specialty: "Gynaecology", hue: 310, level: 2, diff: 2, band: 2,
    badge: "A Lasting Opening", diagnosis: "Bartholin gland abscess",
    patient: "Woman, 26 years", setting: "Grade 1 BHU",
    vitals: { Temp: "37.6 °C", Pulse: "92", BP: "118/76" }, start: 55, target: 20,
    objectives: [
      { t: "Recognise a Bartholin abscess", stages: [3] },
      { t: "Manage pain and refer for proper drainage", stages: [4] },
      { t: "Know when to biopsy", stages: [6] }
    ],
    pitfalls: [
      { id: "abx-only", t: "Antibiotics alone for an abscess." },
      { id: "miss-cancer", t: "Not biopsying a suspicious mass." }
    ],
    intro: "<p>A 26-year-old has a <b>painful swelling at the lower left vaginal opening</b> for 3 days. She <b>can't sit or walk comfortably</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pain, onset", a: "<b>Severe, over 3 days.</b>", k: "key", why: "Abscess.", sec: "presentation" },
        { t: "Previous lump there", a: "A painless lump for months.", k: "key", why: "Cyst became infected.", sec: "patho" },
        { t: "Fever", a: "Mild.", k: "ok", why: "Systemic signs.", sec: "manage" },
        { t: "Diabetes, immunosuppression", a: "None.", k: "ok", why: "Admit if present.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Vulva", a: "<b>Hot, red, tender fluctuant swelling at 4 o'clock, lower labium.</b>", k: "key", why: "Bartholin site.", sec: "presentation" },
        { t: "Surrounding skin", a: "<b>Mild surrounding redness.</b>", k: "key", why: "Cellulitis → antibiotics.", sec: "manage" },
        { t: "Groin", a: "No hernia.", k: "ok", why: "Canal of Nuck mimic.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Clinical diagnosis", tier: 1, tat: 1, a: "<b>Examination suffices.</b>", k: "key", why: "Diagnosis is clinical.", sec: "invest" },
        { t: "Culture pus at drainage", tier: 2, tat: 2880, a: "Mixed bacteria.", k: "ok", why: "MRSA increasingly common.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Tender, fluctuant swelling at 4–8 o'clock of the vaginal opening.", sec: "presentation",
        teach: "Bartholin glands at 4 and 8 o'clock; blocked duct → cyst; infection → abscess (severe pain, red tender swelling, sometimes fever).",
        options: [
          { t: "Bartholin abscess", ok: true, why: "Site and acute painful swelling.", ref: "Merck" },
          { t: "Hair follicle abscess", ok: false, why: "That's higher, in hair-bearing skin." },
          { t: "Genital herpes", ok: false, why: "Herpes causes ulcers, not a swelling." },
          { t: "Hernia", ok: false, why: "Not in the upper labium; no cough impulse." }
        ] },
      { type: "choose", tag: "Manage", q: "What now?", sec: "manage", heal: 15,
        teach: "Abscess: analgesia; incision and drainage on the vestibular side with Word catheter (4–6 weeks) or marsupialization — lasting opening lowers recurrence; done at district hospitals. Antibiotics only if cellulitis, fever, recurrent or MRSA risk.",
        options: [
          { t: "Analgesia, antibiotic for the surrounding cellulitis, refer for drainage with Word catheter or marsupialization", ok: true, why: "A lasting opening prevents recurrence.", ref: "Merck; chapter Bhutan note" },
          { t: "Antibiotics alone", ok: false, harm: 25, pit: "abx-only", why: "Pus needs drainage, not just antibiotics." },
          { t: "Simple stab and discharge", ok: false, harm: 20, why: "Simple lancing often recurs." },
          { t: "Excise the gland now", ok: false, harm: 25, why: "Excision is for recurrent cases or cancer." }
        ] },
      { type: "choose", tag: "Why?", q: "How does a cyst form?", sec: "patho",
        teach: "Duct opening blocked → mucus builds up → cyst; infection → abscess; a lasting opening lowers recurrence.",
        options: [
          { t: "The duct blocks, mucus builds up; infection turns it into an abscess", ok: true, why: "Explains why a lasting opening helps.", ref: "Merck" },
          { t: "STI always", ok: false, why: "Mixed bacteria; rarely gonorrhoea." },
          { t: "Tumour", ok: false, why: "Bartholin cancer is rare." },
          { t: "Poor hygiene", ok: false, why: "Duct blockage is the cause." }
        ] },
      { type: "choose", tag: "Biopsy", scene: "<p><b>A 55-year-old postmenopausal woman</b> has a hard, fixed lump at the same site.</p>", q: "What now?", sec: "ddx",
        teach: "Biopsy: solid, fixed or non-healing mass; consider at age ≥ 40 or after menopause — Bartholin carcinoma is rare.",
        options: [
          { t: "Refer for biopsy — hard fixed mass after menopause", ok: true, why: "Excludes Bartholin carcinoma.", ref: "Merck" },
          { t: "Warm sitz baths", ok: false, harm: 30, pit: "miss-cancer", why: "Suspicious masses need biopsy." },
          { t: "Antibiotics", ok: false, harm: 30, pit: "miss-cancer", why: "A hard fixed mass is not an abscess." },
          { t: "Observe 1 year", ok: false, harm: 30, pit: "miss-cancer", why: "Waiting delays a cancer diagnosis." }
        ] }
    ],
    debrief: `<ul><li><b>Bartholin glands</b> at 4 and 8 o'clock; blocked duct → cyst; infected → abscess.</li>
      <li><b>Abscess:</b> analgesia; drainage with Word catheter or marsupialization (district hospital).</li>
      <li><b>Antibiotics</b> only for cellulitis, fever, recurrence, MRSA risk.</li>
      <li><b>Biopsy</b> a solid/fixed mass, especially ≥ 40 or postmenopausal.</li></ul>`
  });
})();
