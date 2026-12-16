/* Clinical Quest cases, set 21 (17 Dec 2026): first Intern-band (band 2, diff 2) set —
   croup, acute gout, ureteric colic, acute cholecystitis, epistaxis on warfarin.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Croup ===================== */
  add({
    id: "croup-midnight", chapter: "croup-child", chapterTitle: "Croup",
    title: "A bark at midnight", teaser: "A toddler wakes barking like a seal, with noisy breathing even at rest. The intern is alone in the ER.", specialty: "Paediatrics", hue: 195, level: 2, diff: 2, band: 2,
    badge: "Calm on the Lap", diagnosis: "Moderate croup (Westley 4–5)",
    patient: "Boy, 2 years, 12 kg", setting: "JDWNRH emergency, night shift",
    vitals: { RR: "40", SpO2: "95%", Temp: "37.9 °C", Pulse: "140" }, start: 65, target: 20,
    objectives: [
      { t: "Keep the child calm and recognise moderate croup", stages: [2, 3] },
      { t: "Give dexamethasone at the right weight-based dose", stages: [4] },
      { t: "Use nebulised adrenaline for stridor at rest, with the dose cap, and observe", stages: [5, 6] },
      { t: "Avoid useless treatments and spot epiglottitis", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "throat-exam", t: "Examining the throat or upsetting a child with stridor." },
      { id: "dose-error", t: "Weight-based dose errors (tenfold, or no cap)." },
      { id: "early-discharge", t: "Sending home soon after nebulised adrenaline." },
      { id: "miss-epiglottitis", t: "Treating a drooling, toxic child sitting forward as croup." }
    ],
    intro: "<p>A 2-year-old (12 kg) had a cold for 2 days and woke at midnight with a <b>barking cough</b> and <b>noisy breathing even at rest</b>. His mother is frightened.</p>",
    stages: [
      { type: "history", q: "Ask quickly and calmly.", items: [
        { t: "Sudden choking while eating or playing?", a: "<b>No: a cold first, then the bark tonight.</b>", k: "key", why: "A sudden choking episode suggests a foreign body.", sec: "ddx" },
        { t: "Drooling, unable to swallow, very ill-looking?", a: "<b>No; he is drinking.</b>", k: "key", why: "Drooling and toxicity point to epiglottitis.", sec: "ddx" },
        { t: "Vaccines (Hib)?", a: "Complete.", k: "key", why: "Unvaccinated children are at risk of epiglottitis.", sec: "ddx" },
        { t: "Allergy, rash, new food?", a: "None.", k: "ok", why: "Anaphylaxis can cause stridor.", sec: "ddx" },
        { t: "Previous croup?", a: "Once last winter.", k: "ok", why: "Croup recurs in some children.", sec: "overview" },
        { t: "His favourite song", a: "—", k: "low", why: "Not relevant." }
      ] },
      { type: "exam", q: "Look without upsetting him (he stays on his mother's lap).", items: [
        { t: "Stridor at rest, recession, colour, alertness", a: "<b>Inspiratory stridor at rest, moderate chest recession, alert, pink.</b>", k: "key", why: "Stridor at rest with moderate recession is moderate croup.", sec: "presentation" },
        { t: "SpO₂ on air", a: "<b>95%.</b>", k: "key", why: "SpO₂ under 92% is a severe sign.", sec: "presentation" },
        { t: "Temperature", a: "37.9 °C.", k: "ok", why: "Low-grade fever fits croup; high fever and toxicity suggest tracheitis.", sec: "presentation" },
        { t: "Look in the throat with a tongue depressor", a: "<b>He screams; the stridor worsens.</b>", k: "harm", why: "Do not examine the throat: distress can worsen obstruction.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Cold, then barking cough, hoarse cry, stridor at rest, moderate recession, alert, SpO₂ 95%. What is it?", sec: "presentation",
        teach: "Croup: viral swelling below the vocal cords (subglottis, the narrowest part in children), peak age 1–2 years, worse at night. Stridor at rest with recession but alert and pink = moderate (Westley 4–5).",
        options: [
          { t: "Moderate croup", ok: true, why: "Typical bark and stridor at rest with moderate recession, not yet tiring or hypoxic.", ref: "Westley score; Bhutan EM booklet 2018" },
          { t: "Epiglottitis", ok: false, why: "No drooling or toxicity, and he has a bark; epiglottitis has none." },
          { t: "Asthma", ok: false, why: "Stridor is inspiratory upper-airway noise; asthma wheeze is expiratory." },
          { t: "Mild croup: home now", ok: false, harm: 15, why: "Stridor at rest is not mild." }
        ] },
      { type: "choose", tag: "Calm", q: "What is the first thing to do?", sec: "glance",
        teach: "Keep the child calm on the parent's lap; do not examine the throat; give oxygen without distressing him if SpO₂ falls.",
        options: [
          { t: "Keep him on his mother's lap, calm and upright; no throat examination", ok: true, why: "Crying increases airflow turbulence and obstruction.", ref: "Bhutan EM booklet 2018" },
          { t: "Lay him flat for examination", ok: false, harm: 10, why: "Lying flat and separation distress him and can worsen the airway." },
          { t: "Insert an IV line straight away", ok: false, harm: 10, why: "Painful procedures can precipitate obstruction; give oral dexamethasone instead." },
          { t: "Inspect the throat with a spatula", ok: false, harm: 15, pit: "throat-exam", why: "Never examine the throat of a child with stridor." }
        ] },
      { type: "choose", tag: "Steroid", q: "He weighs 12 kg. Which dexamethasone dose?", sec: "manage", heal: 15,
        teach: "Dexamethasone 0.15 mg/kg orally once for all croup, up to 0.6 mg/kg (max 12 mg) if severe. For 12 kg: 0.15 × 12 = 1.8 mg; 0.6 × 12 = 7.2 mg. One dose shortens croup and prevents admissions.",
        options: [
          { t: "Dexamethasone 1.8–7 mg orally once (0.15–0.6 mg/kg)", ok: true, why: "Weight-based single oral dose for moderate croup.", ref: "Bjornson 2004; Bhutan EM booklet" },
          { t: "Dexamethasone 72 mg", ok: false, harm: 25, pit: "dose-error", why: "Tenfold the 0.6 mg/kg dose and far above the 12 mg maximum." },
          { t: "No steroid: croup is viral", ok: false, harm: 15, why: "Steroid reduces airway swelling whatever the cause." },
          { t: "Amoxicillin", ok: false, harm: 10, why: "Croup is viral; antibiotics do not help." }
        ] },
      { type: "choose", tag: "Stridor at rest", q: "Stridor at rest persists. What next, and how much?", sec: "manage", heal: 15,
        teach: "Stridor at rest: nebulised adrenaline 1:1000, 0.5 mL/kg (maximum 5 mL), with oxygen; may repeat every 20 minutes up to 3 doses. For 12 kg: 0.5 × 12 = 6 mL, capped at 5 mL.",
        options: [
          { t: "Nebulised adrenaline 1:1000, 5 mL (0.5 mL/kg is 6 mL, capped at 5 mL), with oxygen", ok: true, why: "Adrenaline shrinks the swelling within minutes; the 5 mL cap applies.", ref: "Bhutan EM booklet 2018" },
          { t: "Nebulised adrenaline 6 mL", ok: false, harm: 10, pit: "dose-error", why: "The maximum is 5 mL, whatever the weight." },
          { t: "IV adrenaline 1:1000 0.5 mL/kg", ok: false, harm: 30, pit: "dose-error", why: "This dose is for nebulising; IV would be catastrophic." },
          { t: "Steam inhalation", ok: false, harm: 10, why: "Humidified air has no benefit." }
        ] },
      { type: "choose", tag: "After adrenaline", scene: "<p>Twenty minutes after adrenaline the stridor at rest has gone and he is sleepy and pink.</p>", vitals: { RR: "30", SpO2: "97%" }, q: "Can he go home now?", sec: "glance",
        teach: "Adrenaline wears off within hours and stridor can return. Observe at least 3 hours after adrenaline (Bhutan); admit if stridor at rest persists or age under 12 months.",
        options: [
          { t: "No: observe at least 3 hours after adrenaline; discharge only if stridor at rest does not return", ok: true, why: "The effect of adrenaline wears off; the steroid takes hours to act.", ref: "Bhutan EM booklet 2018" },
          { t: "Yes, he is better now", ok: false, harm: 20, pit: "early-discharge", why: "Stridor can rebound when adrenaline wears off." },
          { t: "Admit to ICU at once", ok: false, why: "He has responded; observation in the ER is enough for now." },
          { t: "Give a second adrenaline nebuliser routinely", ok: false, harm: 5, why: "Repeat only if stridor at rest returns." }
        ] },
      { type: "choose", tag: "Not useful", multi: true, q: "Which are NOT useful in croup? Select all that are not useful.", sec: "manage",
        teach: "No antibiotics; no steam or humidified air (no benefit). Most children go home after dexamethasone.",
        options: [
          { t: "Antibiotics", ok: true, why: "Croup is viral (usually parainfluenza).", ref: "Chapter management" },
          { t: "Steam or humidified air", ok: true, why: "Trials show no benefit from humidified air." },
          { t: "Cough syrup", ok: true, why: "It does not treat airway swelling." },
          { t: "Dexamethasone", ok: false, harm: 10, why: "Dexamethasone is the one treatment every child with croup should get." }
        ] },
      { type: "choose", tag: "Different child", scene: "<p><b>A 4-year-old, unvaccinated</b>, sits forward drooling, looks toxic, temperature 39.8 °C, soft stridor, no bark.</p>", q: "What now?", sec: "ddx",
        teach: "Epiglottitis: toxic, drooling, sitting forward, no bark, often Hib-unvaccinated. Keep calm and upright, do not examine the throat, call the senior and anaesthetist for airway control.",
        options: [
          { t: "Suspected epiglottitis: keep him upright and calm, no throat examination, call the anaesthetist and senior now", ok: true, why: "Complete obstruction can occur suddenly; the airway needs experts.", ref: "Chapter differential diagnosis" },
          { t: "Treat as croup with oral dexamethasone and observe", ok: false, harm: 25, pit: "miss-epiglottitis", why: "This is not croup; delay risks total obstruction." },
          { t: "Lateral neck X-ray first", ok: false, harm: 20, pit: "miss-epiglottitis", why: "Moving him for imaging risks obstruction." },
          { t: "Examine the throat to confirm", ok: false, harm: 30, pit: "throat-exam", why: "Can provoke complete airway obstruction." }
        ] }
    ],
    debrief: `<ul><li><b>Croup:</b> bark, hoarse voice, inspiratory stridor after a cold; age 1–2; worse at night.</li>
      <li><b>Calm on the parent's lap;</b> never examine the throat.</li>
      <li><b>Dexamethasone</b> 0.15 mg/kg once (0.6 mg/kg, max 12 mg, if severe) — for all.</li>
      <li><b>Stridor at rest:</b> nebulised adrenaline 1:1000 0.5 mL/kg, <b>max 5 mL</b>; observe ≥3 h.</li>
      <li>No antibiotics, no steam. <b>Drooling, toxic, no bark</b> = epiglottitis → airway experts.</li></ul>`
  });

  /* ===================== 2. Acute gout ===================== */
  add({
    id: "gout-celebration", chapter: "gout-adult", chapterTitle: "Gout — Adults",
    title: "After the celebration", teaser: "A man wakes at 3 am with a big toe too painful for the bedsheet. He takes a water tablet for BP.", specialty: "Medicine", hue: 20, level: 2, diff: 2, band: 2,
    badge: "Treat to Target", diagnosis: "Acute gout (podagra) on a thiazide",
    patient: "Man, 48 years, civil servant", setting: "Thimphu ER, early morning",
    vitals: { Temp: "37.6 °C", BP: "146/92", Pulse: "92" }, start: 65, target: 75,
    objectives: [
      { t: "Diagnose acute gout and keep septic arthritis in mind", stages: [2, 8] },
      { t: "Treat the flare quickly with an NSAID or prednisolone", stages: [3] },
      { t: "Remove triggers: switch the thiazide, reduce alcohol", stages: [4, 5] },
      { t: "Start allopurinol correctly when indicated and treat to target", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "urate-normal", t: "Ruling out gout because the urate is normal during a flare." },
      { id: "stop-allopurinol", t: "Stopping allopurinol during a flare, or never increasing the dose." },
      { id: "no-prophylaxis", t: "Starting allopurinol without flare prophylaxis." },
      { id: "miss-septic", t: "Calling a hot joint with fever and no gout history 'gout' without aspiration." }
    ],
    intro: "<p>A 48-year-old man woke at 3 am with an <b>exquisitely painful, red, swollen big toe</b> after a celebration with meat and ara. He takes <b>hydrochlorothiazide</b> for BP.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "Previous attacks?", a: "<b>One similar attack last year.</b>", k: "key", why: "Frequency decides on allopurinol (2+ flares a year).", sec: "manage" },
        { t: "Medicines?", a: "<b>Hydrochlorothiazide 25 mg daily.</b>", k: "key", why: "Thiazides raise urate; the STG says avoid them in gout.", sec: "overview" },
        { t: "Alcohol, meat, sugary drinks?", a: "Ara and beer at weekends; meat often.", k: "key", why: "Alcohol, red meat and offal raise urate.", sec: "overview" },
        { t: "Fever, rigors, skin wound, injections into the joint?", a: "Mild warmth only; no wound.", k: "key", why: "Septic arthritis must be excluded.", sec: "presentation" },
        { t: "Kidney disease, stomach ulcer?", a: "None.", k: "ok", why: "Decides between NSAID and steroid, and the allopurinol start dose.", sec: "manage" },
        { t: "His favourite festival dish", a: "—", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "Serum urate", tier: 2, tat: 60, a: "<b>6.4 mg/dL.</b>", k: "key", why: "Often normal during a flare; recheck 2–4 weeks later.", sec: "invest" },
        { t: "Creatinine", tier: 2, tat: 60, a: "Normal (eGFR 88).", k: "key", why: "Guides NSAID use and allopurinol dose.", sec: "invest" },
        { t: "Glucose and lipids", tier: 2, tat: 60, a: "Fasting glucose 108; LDL raised.", k: "ok", why: "Gout travels with metabolic syndrome and cardiovascular risk.", sec: "invest" },
        { t: "Joint aspirate for crystals (if feasible)", tier: 2, tat: 60, a: "Needle-shaped negatively birefringent crystals.", k: "ok", why: "Confirms gout where aspiration is possible.", sec: "invest" },
        { t: "MRI of the foot", tier: 3, tat: 1440, a: "—", k: "low", why: "Not needed for a typical flare." }
      ] },
      { type: "choose", tag: "Diagnose", q: "Sudden night-time red hot big toe after alcohol and meat, on a thiazide; urate 6.4. What is it?", sec: "presentation",
        teach: "Gout: sudden, very painful, red, hot swollen joint, often the big toe at night. Urate may be normal during a flare — recheck 2–4 weeks later.",
        options: [
          { t: "Acute gout (podagra)", ok: true, why: "Classic joint, nocturnal onset, alcohol and a thiazide; crystals confirm it.", ref: "ACR 2020; Bhutan STG 2024 §13.8" },
          { t: "Not gout: urate is under 6.8", ok: false, harm: 10, pit: "urate-normal", why: "Urate often falls during a flare; a normal level does not exclude gout." },
          { t: "Cellulitis: IV antibiotics", ok: false, harm: 10, why: "The joint is the focus, with crystals; no spreading skin infection." },
          { t: "Rheumatoid arthritis", ok: false, why: "RA is symmetrical small-joint polyarthritis, not a single hot big toe." }
        ] },
      { type: "choose", tag: "Flare", q: "How do you treat the flare?", sec: "manage", heal: 15,
        teach: "Start within 24 hours: ibuprofen 400–800 mg three times daily for 3–5 days, or prednisolone 30–40 mg daily for 5 days if an NSAID is unsuitable; ice and rest. Colchicine is not on the NEML.",
        options: [
          { t: "Ibuprofen 800 mg three times daily for 3–5 days, ice and rest", ok: true, why: "Early NSAID settles the neutrophil inflammation; his kidneys and stomach allow it.", ref: "Bhutan STG 2024 §13.8; ACR 2020" },
          { t: "Start allopurinol 300 mg today to cure the flare", ok: false, harm: 10, why: "Allopurinol does not treat a flare; starting at high dose during one can worsen it." },
          { t: "Ibuprofen 8,000 mg three times daily", ok: false, harm: 25, why: "Tenfold the maximum dose." },
          { t: "Antibiotics", ok: false, harm: 10, why: "There is no infection to treat here." }
        ] },
      { type: "choose", tag: "BP drug", q: "What about the hydrochlorothiazide?", sec: "manage",
        teach: "Switch thiazides to losartan or amlodipine where possible; the STG says avoid trigger drugs such as hydrochlorothiazide in gout.",
        options: [
          { t: "Switch hydrochlorothiazide to losartan (or amlodipine)", ok: true, why: "Thiazides raise urate; losartan lowers it slightly.", ref: "Bhutan STG 2024 §13.8; HTN protocol" },
          { t: "Double the thiazide for better BP", ok: false, harm: 15, why: "More thiazide raises urate further." },
          { t: "Stop all BP treatment", ok: false, harm: 15, why: "His BP still needs treatment." },
          { t: "Add a second thiazide-like diuretic", ok: false, harm: 15, why: "It also raises urate, like the thiazide." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does lowering urate below 6 mg/dL matter?", sec: "patho",
        teach: "Above about 6.8 mg/dL monosodium urate crystals form and trigger intense neutrophil inflammation. Repeated flares cause tophi, erosions, chronic arthritis and stones. Lowering urate below 6 mg/dL dissolves crystals over months.",
        options: [
          { t: "Crystals form above about 6.8 mg/dL; keeping urate under 6 dissolves them over months and stops flares", ok: true, why: "The physiological basis of treat-to-target.", ref: "Chapter pathophysiology; ACR 2020" },
          { t: "Urate under 6 cures arthritis immediately", ok: false, why: "Crystals dissolve over months; flares can occur early on." },
          { t: "Urate causes infection", ok: false, why: "Crystals cause sterile inflammation." },
          { t: "Only alcohol matters, not urate", ok: false, why: "Alcohol matters because it raises urate." }
        ] },
      { type: "choose", tag: "Allopurinol", scene: "<p><b>A month later</b>: a third flare this year. Urate now 8.2 mg/dL, eGFR 88.</p>", q: "What now?", sec: "manage", heal: 10,
        teach: "Allopurinol for 2 or more flares a year, tophi, erosions or urate stones: start 100 mg daily (50 mg if eGFR under 30), increase every 2–4 weeks to urate under 6 mg/dL (under 5 with tophi); lifelong; continue during flares. Stop if a rash appears.",
        options: [
          { t: "Allopurinol 100 mg daily, increasing every 2–4 weeks to urate under 6, lifelong; stop if a rash appears", ok: true, why: "Two or more flares a year: start low, go slow, treat to target.", ref: "ACR 2020; Bhutan STG 2024 §13.8" },
          { t: "Allopurinol 100 mg forever without checking urate", ok: false, harm: 10, pit: "stop-allopurinol", why: "Most patients need dose increases to reach target." },
          { t: "Only treat flares as they come", ok: false, harm: 10, why: "Three flares a year needs urate-lowering therapy." },
          { t: "Allopurinol 900 mg from day one", ok: false, harm: 15, why: "Start low and titrate; high starting doses increase flares and side effects." }
        ] },
      { type: "choose", tag: "Prophylaxis", q: "What else when starting allopurinol, and what if he flares on it?", sec: "manage",
        teach: "Give prophylaxis for 3–6 months (low-dose NSAID or prednisolone 5–10 mg) because falling urate can trigger flares; continue allopurinol through flares.",
        options: [
          { t: "Low-dose NSAID or prednisolone 5–10 mg for 3–6 months, and keep allopurinol going through any flare", ok: true, why: "Prevents early flares and keeps the target on track.", ref: "Bhutan STG 2024 §13.8; ACR 2020" },
          { t: "Stop allopurinol whenever a flare happens", ok: false, harm: 10, pit: "stop-allopurinol", why: "Stopping and restarting causes more flares." },
          { t: "No prophylaxis needed", ok: false, harm: 10, pit: "no-prophylaxis", why: "Flares are common in the first months of urate lowering." },
          { t: "Colchicine 1 mg daily from the pharmacy", ok: false, why: "Colchicine is not on the NEML; the chapter uses low-dose NSAID or prednisolone." }
        ] },
      { type: "choose", tag: "Hot knee", scene: "<p><b>A 55-year-old with diabetes</b> and no history of gout has a hot, swollen knee and fever 38.9 °C.</p>", q: "What first?", sec: "ddx",
        teach: "Fever with a hot joint and no gout history is septic arthritis until proven otherwise. Aspirate before antibiotics if possible.",
        options: [
          { t: "Treat as septic arthritis until proved otherwise: aspirate before antibiotics, then IV antibiotics and orthopaedic referral", ok: true, why: "A septic joint is destroyed within days.", ref: "Chapter presentation" },
          { t: "Gout: ibuprofen and home", ok: false, harm: 25, pit: "miss-septic", why: "Missing septic arthritis destroys the joint and can cause sepsis." },
          { t: "Intra-articular steroid now", ok: false, harm: 25, pit: "miss-septic", why: "Steroid into an infected joint worsens infection." },
          { t: "Allopurinol", ok: false, harm: 20, pit: "miss-septic", why: "Allopurinol does nothing for an acute hot joint." }
        ] }
    ],
    debrief: `<ul><li><b>Gout:</b> sudden red hot joint, often big toe at night; urate may be normal in a flare.</li>
      <li><b>Flare:</b> ibuprofen 400–800 mg TDS or prednisolone 30–40 mg × 5 days, within 24 h.</li>
      <li><b>Triggers:</b> switch thiazide to losartan/amlodipine; less alcohol, meat, sugary drinks.</li>
      <li><b>Allopurinol</b> (2+ flares/yr, tophi, erosions, stones): 100 mg (50 if eGFR under 30), titrate to urate under 6; lifelong; continue in flares; prophylaxis 3–6 months.</li>
      <li><b>Fever + hot joint, no gout history:</b> septic until proved otherwise — aspirate.</li></ul>`
  });

  /* ===================== 3. Ureteric colic ===================== */
  add({
    id: "colic-gelephu", chapter: "stones-adult", chapterTitle: "Kidney Stones & Renal Colic — Adults",
    title: "He cannot keep still", teaser: "Loin-to-groin pain so bad a young man is pacing the ER. Most stones pass — but which ones kill?", specialty: "Surgery", hue: 50, level: 2, diff: 2, band: 2,
    badge: "Size Decides", diagnosis: "Right ureteric colic from a 6 mm distal stone",
    patient: "Man, 34 years, driver", setting: "Gelephu regional hospital ER",
    vitals: { Temp: "36.9 °C", BP: "142/88", Pulse: "104" }, start: 65, target: 80,
    objectives: [
      { t: "Diagnose renal colic and exclude dangerous mimics", stages: [2, 8] },
      { t: "Control pain quickly with an NSAID", stages: [3] },
      { t: "Decide by stone size: watch, tamsulosin or refer", stages: [4, 5] },
      { t: "Recognise an infected obstructed kidney as an emergency", stages: [6] },
      { t: "Give prevention advice", stages: [7] }
    ],
    pitfalls: [
      { id: "miss-infected", t: "Treating fever with an obstructed kidney as simple colic." },
      { id: "miss-aaa", t: "Calling a first 'renal colic' in an older man with shock a stone." },
      { id: "opioid-first", t: "Opioid instead of an NSAID as first-line colic analgesia." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 34-year-old driver has had <b>colicky right loin-to-groin pain for 6 hours</b>. He cannot keep still and has vomited once.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "Fever, rigors?", a: "<b>None.</b>", k: "key", why: "Fever with obstruction is an emergency.", sec: "presentation" },
        { t: "Pain pattern and radiation", a: "<b>Waves of pain from the right loin to the groin and testis.</b>", k: "key", why: "Classic ureteric colic.", sec: "presentation" },
        { t: "Fluid intake, hot job, previous stones, gout?", a: "Drinks little on long hot drives.", k: "key", why: "Dehydration and heat are risk factors.", sec: "overview" },
        { t: "Kidney disease, single kidney, NSAID allergy?", a: "None.", k: "key", why: "A solitary kidney with obstruction is an emergency; NSAIDs need normal kidneys.", sec: "presentation" },
        { t: "Testicular swelling or trauma?", a: "None.", k: "ok", why: "Torsion can mimic colic.", sec: "ddx" },
        { t: "His truck's model", a: "—", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "Urine dipstick", tier: 1, tat: 3, a: "<b>Blood 3+, no nitrite.</b>", k: "key", why: "Haematuria supports a stone; nitrite suggests infection.", sec: "invest" },
        { t: "Creatinine, FBC, CRP", tier: 2, tat: 60, a: "Creatinine normal; WBC 9; CRP 6.", k: "key", why: "Kidney function and infection markers.", sec: "invest" },
        { t: "Ultrasound KUB", tier: 2, tat: 30, a: "<b>Mild right hydronephrosis; 6 mm distal ureteric stone.</b>", k: "key", why: "Shows obstruction and stone; CT KUB is the gold standard where available.", sec: "invest" },
        { t: "Calcium and urate", tier: 2, tat: 60, a: "Normal.", k: "ok", why: "Metabolic causes of stones.", sec: "invest" },
        { t: "Contrast CT abdomen", tier: 3, tat: 120, a: "—", k: "low", why: "Non-contrast CT KUB is the stone test, not contrast CT." }
      ] },
      { type: "choose", tag: "Diagnose", q: "Loin-to-groin colic, restless, haematuria, mild hydronephrosis, 6 mm distal stone, no fever. What is it?", sec: "presentation",
        teach: "Renal colic: sudden severe loin pain radiating to groin, testis or labia, restless, nausea, haematuria. Most stones pass; the danger is infection behind a blocked ureter.",
        options: [
          { t: "Right ureteric colic from a 6 mm distal stone, not infected", ok: true, why: "Classic picture with imaging confirmation and no signs of infection.", ref: "EAU 2024" },
          { t: "Pyelonephritis", ok: false, why: "No fever or nitrite; colic and a stone are seen." },
          { t: "Appendicitis", ok: false, why: "Colicky loin-to-groin pain with haematuria and a ureteric stone." },
          { t: "Biliary colic", ok: false, why: "Biliary pain is right upper quadrant, not loin to groin." }
        ] },
      { type: "choose", tag: "Pain", q: "What analgesia first?", sec: "manage", heal: 15,
        teach: "Diclofenac 75 mg IM (or ibuprofen 400–600 mg), paracetamol 1 g, morphine only if needed; antiemetic.",
        options: [
          { t: "Diclofenac 75 mg IM plus paracetamol 1 g and an antiemetic", ok: true, why: "NSAIDs relieve ureteric spasm and pressure; first line.", ref: "EAU 2024; Bhutan STG 2024 §6.4" },
          { t: "Morphine first for everyone", ok: false, harm: 5, pit: "opioid-first", why: "NSAIDs work better first; opioids if needed." },
          { t: "Diclofenac 750 mg IM", ok: false, harm: 25, pit: "dose-error", why: "Tenfold the 75 mg diclofenac dose." },
          { t: "Antibiotics only", ok: false, harm: 10, why: "No infection; pain control is the priority." }
        ] },
      { type: "choose", tag: "Size", q: "The stone is 6 mm and distal. What plan?", sec: "manage",
        teach: "Under 5 mm: watchful waiting, fluids, analgesia. 5–10 mm distal: tamsulosin 0.4 mg daily up to 4 weeks. Over 10 mm, failure to pass or recurrent pain: urology.",
        options: [
          { t: "Tamsulosin 0.4 mg daily for up to 4 weeks, analgesia, fluids, review", ok: true, why: "Medical expulsive therapy helps distal 5–10 mm stones pass.", ref: "Hollingsworth 2016; EAU 2024" },
          { t: "Immediate ureteroscopy", ok: false, why: "A 6 mm distal stone usually passes with tamsulosin; surgery is for over 10 mm or failure." },
          { t: "Nothing: all stones pass", ok: false, harm: 5, why: "Tamsulosin improves passage for 5–10 mm distal stones." },
          { t: "Tamsulosin 4 mg daily", ok: false, harm: 20, pit: "dose-error", why: "Tenfold the 0.4 mg tamsulosin dose." }
        ] },
      { type: "choose", tag: "Why colic?", q: "Why does the pain come in waves?", sec: "patho",
        teach: "A stone moving into the ureter causes ureteric spasm and rising pressure behind the block — colic. Most sterile stones pass in days to weeks; infected obstruction leads to pyonephrosis and urosepsis.",
        options: [
          { t: "The ureter spasms against the stone and pressure builds behind it", ok: true, why: "Peristalsis against an obstruction gives colicky waves.", ref: "Chapter pathophysiology" },
          { t: "The stone cuts the kidney", ok: false, why: "The pain comes from spasm and pressure." },
          { t: "Infection always causes it", ok: false, why: "Most renal colic is sterile obstruction." },
          { t: "It is muscle strain from driving", ok: false, why: "Loin-to-groin colic with hydronephrosis is a stone." }
        ] },
      { type: "choose", tag: "Fever", scene: "<p><b>Another patient</b>: right colic with fever 39 °C, rigors, BP 96/60, and hydronephrosis with a 7 mm stone.</p>", vitals: { Temp: "39.0 °C", BP: "96/60" }, q: "What now?", sec: "manage",
        teach: "Fever plus obstruction is an emergency: cultures, IV ceftriaxone, sepsis resuscitation and urgent drainage (stent or nephrostomy).",
        options: [
          { t: "Cultures, IV ceftriaxone 2 g, fluids, and urgent drainage (stent or nephrostomy)", ok: true, why: "Pus behind a blocked ureter can kill within hours; antibiotics alone are not enough.", ref: "EAU 2024; Bhutan STG 2024 §6.4" },
          { t: "Tamsulosin and home", ok: false, harm: 30, pit: "miss-infected", why: "An infected obstructed kidney needs drainage now." },
          { t: "Oral antibiotics and review in a week", ok: false, harm: 25, pit: "miss-infected", why: "He is septic and needs IV treatment and drainage." },
          { t: "Wait for the stone to pass", ok: false, harm: 25, pit: "miss-infected", why: "Urosepsis can be fatal within hours." }
        ] },
      { type: "choose", tag: "Prevent", multi: true, q: "What prevention advice? Select all.", sec: "manage",
        teach: "2.5–3 L fluid daily, less salt and animal protein, normal calcium intake; treat gout. About half recur within 10 years.",
        options: [
          { t: "Drink 2.5–3 L a day, more on hot drives", ok: true, why: "Dilute urine prevents crystal formation.", ref: "EAU 2024" },
          { t: "Less salt and animal protein", ok: true, why: "Both increase stone risk." },
          { t: "Keep normal calcium intake", ok: true, why: "Low calcium diets increase oxalate stones." },
          { t: "Stop all dairy completely", ok: false, why: "Calcium restriction raises oxalate absorption and stone risk." }
        ] },
      { type: "choose", tag: "Mimic", scene: "<p><b>A 68-year-old smoker</b> with no stone history has sudden left loin pain, BP 84/50, pulse 124, and a pulsatile abdominal mass.</p>", q: "What must you think?", sec: "ddx",
        teach: "Ruptured aortic aneurysm mimics renal colic: over 60, shock, pulsatile mass. Call the surgeon immediately.",
        options: [
          { t: "Ruptured abdominal aortic aneurysm: call the surgeon, cross-match, permissive resuscitation", ok: true, why: "A first 'colic' over 60 with shock is an aneurysm until proved otherwise.", ref: "Chapter differential diagnosis" },
          { t: "Renal colic: diclofenac", ok: false, harm: 30, pit: "miss-aaa", why: "Missing a ruptured aneurysm is fatal." },
          { t: "Ultrasound tomorrow", ok: false, harm: 30, pit: "miss-aaa", why: "He is in shock now; there is no time for delay." },
          { t: "Tamsulosin", ok: false, harm: 30, pit: "miss-aaa", why: "This is not a stone; it is a vascular emergency." }
        ] }
    ],
    debrief: `<ul><li><b>Colic:</b> loin-to-groin waves, restless, haematuria. Image with ultrasound (CT KUB gold standard).</li>
      <li><b>Pain:</b> diclofenac 75 mg IM or ibuprofen; paracetamol; opioid if needed.</li>
      <li><b>Size decides:</b> under 5 mm watch; 5–10 mm distal tamsulosin 0.4 mg up to 4 weeks; over 10 mm → urology.</li>
      <li><b>Fever + obstruction:</b> cultures, IV ceftriaxone, urgent drainage.</li>
      <li><b>Over 60 + shock:</b> think ruptured AAA. Prevent: 2.5–3 L fluid, less salt and animal protein.</li></ul>`
  });

  /* ===================== 4. Acute cholecystitis ===================== */
  add({
    id: "cholecystitis-fried-meat", chapter: "gallstones-adult", chapterTitle: "Gallstones, Cholecystitis & Cholangitis — Adults",
    title: "Eighteen hours of pain", teaser: "Right upper pain since a fried-meat dinner, now with fever. Colic, cholecystitis, or something worse?", specialty: "Surgery", hue: 60, level: 2, diff: 2, band: 2,
    badge: "Three Dangers", diagnosis: "Acute calculous cholecystitis (Tokyo grade I–II)",
    patient: "Woman, 46 years, mother of three", setting: "JDWNRH surgical admissions",
    vitals: { Temp: "38.4 °C", Pulse: "102", BP: "128/80" }, start: 65, target: 75,
    objectives: [
      { t: "Tell biliary colic, cholecystitis and cholangitis apart", stages: [2, 6, 7] },
      { t: "Start the right supportive care and antibiotics", stages: [3] },
      { t: "Plan early laparoscopic cholecystectomy", stages: [4] },
      { t: "Know why cholangitis needs drainage, and leave silent stones alone", stages: [5, 8] }
    ],
    pitfalls: [
      { id: "miss-cholangitis", t: "Missing cholangitis: fever plus jaundice needs drainage, not antibiotics alone." },
      { id: "late-surgery", t: "Routinely waiting 6–12 weeks for cholecystectomy." },
      { id: "silent-surgery", t: "Operating on silent gallstones." },
      { id: "colic-antibiotic", t: "Antibiotics for simple biliary colic." }
    ],
    intro: "<p>A 46-year-old woman, overweight with three children, has had <b>right upper abdominal pain for 18 hours</b> after a meal of fried meat, with vomiting and fever.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "How long has the pain lasted, and is it constant?", a: "<b>Constant for 18 hours.</b>", k: "key", why: "Pain over 6 hours with fever suggests cholecystitis rather than colic.", sec: "glance" },
        { t: "Yellow eyes, dark urine, pale stools?", a: "<b>No.</b>", k: "key", why: "Jaundice with fever and pain means cholangitis.", sec: "glance" },
        { t: "Confusion, faintness, low urine?", a: "None.", k: "key", why: "Signs of sepsis or Reynolds' pentad.", sec: "presentation" },
        { t: "Previous attacks after fatty meals?", a: "Short attacks twice this year.", k: "ok", why: "Previous biliary colic.", sec: "overview" },
        { t: "Pregnancy possible?", a: "No; sterilised.", k: "ok", why: "Pregnancy affects imaging and drug choice.", sec: "overview" },
        { t: "Her children's school", a: "—", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "Murphy's sign", tier: 1, tat: 2, a: "<b>Positive.</b>", k: "key", why: "Pain stops inspiration as the inflamed gallbladder meets the hand.", sec: "presentation" },
        { t: "FBC and CRP", tier: 2, tat: 60, a: "<b>WBC 14 × 10⁹/L; CRP 96.</b>", k: "key", why: "Raised white cells and CRP support cholecystitis.", sec: "invest" },
        { t: "Liver tests and bilirubin", tier: 2, tat: 60, a: "Bilirubin normal; ALP mildly raised.", k: "key", why: "Abnormal liver tests raise the possibility of a duct stone.", sec: "invest" },
        { t: "Abdominal ultrasound", tier: 2, tat: 30, a: "<b>Stones, thick-walled gallbladder, sonographic Murphy's; duct not dilated.</b>", k: "key", why: "Confirms cholecystitis and checks the duct.", sec: "invest" },
        { t: "Lipase", tier: 2, tat: 60, a: "Normal.", k: "ok", why: "Gallstones can cause pancreatitis.", sec: "invest" },
        { t: "ERCP", tier: 3, tat: 1440, a: "—", k: "low", why: "ERCP is for duct stones or cholangitis, not for cholecystitis with a normal duct." }
      ] },
      { type: "choose", tag: "Diagnose", q: "Pain 18 hours, fever, Murphy's positive, WBC 14, thick-walled gallbladder with stones, no jaundice. What is it?", sec: "glance",
        teach: "Biliary colic: constant pain 30 minutes to a few hours, no fever. Cholecystitis: pain over 6 hours, fever, Murphy's sign, raised white cells, thick-walled gallbladder. Cholangitis: fever + jaundice + right upper pain (Charcot).",
        options: [
          { t: "Acute calculous cholecystitis", ok: true, why: "Prolonged pain, fever, Murphy's sign, raised WBC and ultrasound findings.", ref: "Tokyo 2018" },
          { t: "Biliary colic", ok: false, why: "Colic lasts hours without fever or raised WBC." },
          { t: "Cholangitis", ok: false, why: "No jaundice and the duct is not dilated." },
          { t: "Peptic ulcer", ok: false, why: "Ultrasound shows an inflamed gallbladder." }
        ] },
      { type: "choose", tag: "Initial care", q: "What do you start?", sec: "manage", heal: 15,
        teach: "Nil by mouth initially; IV fluids (Ringer's lactate); analgesia (diclofenac, paracetamol, morphine); antiemetic; ceftriaxone 2 g IV daily (add metronidazole in grade III, elderly or previous biliary procedures). STG alternative: ampicillin 1 g IV 6-hourly.",
        options: [
          { t: "Nil by mouth, IV Ringer's lactate, analgesia, antiemetic, ceftriaxone 2 g IV daily", ok: true, why: "Supportive care plus antibiotics for cholecystitis.", ref: "Tokyo 2018; WHO AWaRe; Bhutan STG 2024 §4.1.9" },
          { t: "Oral fluids and paracetamol, home", ok: false, harm: 20, why: "Febrile cholecystitis needs admission, IV treatment and surgery." },
          { t: "Ceftriaxone 20 g IV", ok: false, harm: 25, why: "Tenfold the 2 g ceftriaxone dose." },
          { t: "Urgent ERCP", ok: false, harm: 5, why: "The duct is normal; ERCP is not needed." }
        ] },
      { type: "choose", tag: "Surgery", q: "When should her gallbladder come out?", sec: "manage",
        teach: "Early laparoscopic cholecystectomy (grade I and fit grade II), ideally within 72 hours of admission and within 7–10 days of onset; it shortens stay and reduces readmission compared with waiting 6–12 weeks. Unfit or not improving: percutaneous cholecystostomy.",
        options: [
          { t: "Early laparoscopic cholecystectomy, ideally within 72 hours of admission", ok: true, why: "Early surgery shortens stay and prevents readmission.", ref: "Tokyo 2018; Gutt 2013" },
          { t: "Antibiotics now, surgery in 3 months as routine", ok: false, harm: 10, pit: "late-surgery", why: "Delayed surgery leads to more readmissions." },
          { t: "Never operate: antibiotics cure it", ok: false, harm: 10, why: "Stones remain and attacks recur." },
          { t: "Open surgery tonight for everyone", ok: false, why: "Laparoscopic surgery within 72 hours, not emergency open surgery, for grade I–II." }
        ] },
      { type: "choose", tag: "Why drain?", q: "Why does cholangitis need drainage, not just antibiotics?", sec: "patho",
        teach: "In cholangitis, raised pressure in an obstructed duct pushes bacteria and toxins straight into the blood — so patients can deteriorate within hours, and drainage, not antibiotics alone, is the treatment.",
        options: [
          { t: "High pressure in a blocked duct pushes bacteria into the blood; only relieving the block stops it", ok: true, why: "Source control is essential.", ref: "Chapter pathophysiology; Tokyo 2018" },
          { t: "Antibiotics cannot reach the liver", ok: false, why: "They reach it, but the pressure keeps seeding the blood." },
          { t: "Drainage is only for comfort", ok: false, why: "Drainage is life-saving source control." },
          { t: "The gallbladder must come out first", ok: false, why: "The duct is drained first; the gallbladder later." }
        ] },
      { type: "choose", tag: "Cholangitis", scene: "<p><b>Another patient</b>, 70, has fever with rigors, yellow eyes, right upper pain, confusion and BP 84/52; ultrasound shows a dilated bile duct.</p>", vitals: { BP: "84/52", Temp: "39.4 °C" }, q: "What now?", sec: "glance",
        teach: "Cholangitis with confusion and shock (Reynolds): septic emergency. Resuscitate, blood cultures, antibiotics within the hour (ceftriaxone + metronidazole), urgent biliary drainage (ERCP) as soon as stable — refer to the national referral hospital.",
        options: [
          { t: "Sepsis resuscitation, cultures, ceftriaxone + metronidazole within the hour, urgent ERCP drainage", ok: true, why: "Severe (grade III) cholangitis needs urgent drainage.", ref: "Tokyo 2018" },
          { t: "Antibiotics alone and observe for a week", ok: false, harm: 30, pit: "miss-cholangitis", why: "Without drainage, severe cholangitis kills." },
          { t: "Elective cholecystectomy next month", ok: false, harm: 30, pit: "miss-cholangitis", why: "He is in septic shock now." },
          { t: "Diclofenac and home", ok: false, harm: 30, pit: "miss-cholangitis", why: "This is a septic emergency." }
        ] },
      { type: "choose", tag: "Colic", scene: "<p><b>A 38-year-old</b> had 2 hours of right upper pain after a fatty meal; now pain-free, no fever, normal tests; ultrasound shows stones.</p>", q: "What is right?", sec: "manage",
        teach: "Biliary colic: diclofenac (or paracetamol, then morphine if needed); discharge when pain-free with normal observations; refer for elective laparoscopic cholecystectomy; smaller low-fat meals until then.",
        options: [
          { t: "Analgesia, discharge when pain-free, refer for elective laparoscopic cholecystectomy", ok: true, why: "Symptomatic stones need surgery, but not urgently.", ref: "NICE; Bhutan STG 2024 §4.1.9" },
          { t: "IV antibiotics for a week", ok: false, harm: 10, pit: "colic-antibiotic", why: "Colic is obstruction without infection." },
          { t: "Emergency surgery tonight", ok: false, why: "Biliary colic is managed electively." },
          { t: "Nothing: stones are harmless", ok: false, harm: 5, why: "Symptomatic stones tend to recur and complicate." }
        ] },
      { type: "choose", tag: "Silent", scene: "<p><b>A 50-year-old</b> had an ultrasound for another reason that showed small gallstones. She has never had pain.</p>", q: "What do you advise?", sec: "manage",
        teach: "Asymptomatic stones: no surgery, except selected cases (porcelain gallbladder, polyp 10 mm or more, very large stones, haemolytic disease).",
        options: [
          { t: "No surgery; explain the symptoms to watch for", ok: true, why: "Silent stones are mostly harmless.", ref: "Chapter management A" },
          { t: "Cholecystectomy now", ok: false, harm: 10, pit: "silent-surgery", why: "Surgical risk outweighs benefit for silent stones." },
          { t: "Antibiotics", ok: false, harm: 10, why: "There is no infection to treat here." },
          { t: "ERCP", ok: false, harm: 15, why: "Invasive and not indicated." }
        ] }
    ],
    debrief: `<ul><li><b>Colic:</b> pain hours, no fever → analgesia, elective lap chole.</li>
      <li><b>Cholecystitis:</b> pain over 6 h, fever, Murphy's, WBC up, thick wall → NBM, IV fluids, ceftriaxone 2 g (STG ampicillin), <b>early lap chole within 72 h</b>.</li>
      <li><b>Cholangitis:</b> fever + jaundice + RUQ pain (± confusion, shock) → resuscitate, antibiotics within the hour, <b>drain the duct (ERCP)</b>.</li>
      <li><b>Silent stones:</b> leave alone.</li></ul>`
  });

  /* ===================== 5. Epistaxis on warfarin ===================== */
  add({
    id: "epistaxis-warfarin", chapter: "epistaxis-adult", chapterTitle: "Epistaxis (Nosebleed) — Adults",
    title: "Forty minutes of bleeding", teaser: "An older man on warfarin has bled from the nose for 40 minutes, swallowing blood. BP 178/96.", specialty: "ENT", hue: 5, level: 2, diff: 2, band: 2,
    badge: "Ten Minutes by the Clock", diagnosis: "Anterior epistaxis in an anticoagulated man",
    patient: "Man, 68 years, on warfarin for AF", setting: "District hospital ER, Mongar",
    vitals: { BP: "178/96", Pulse: "96", SpO2: "97%" }, start: 65, target: 75,
    objectives: [
      { t: "Assess circulation and give correct first aid", stages: [2, 3] },
      { t: "Find and treat the bleeding point, packing appropriately", stages: [4, 5] },
      { t: "Handle BP and the anticoagulant sensibly", stages: [6] },
      { t: "Recognise posterior bleeds and red flags for tumour", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "bridge-pressure", t: "Pressing on the bony bridge or tilting the head back." },
      { id: "bp-crash", t: "Rushing to drop the BP with strong drugs before first aid and calming." },
      { id: "non-resorbable", t: "Non-resorbable packing on an anticoagulated patient without need, or leaving packs too long." },
      { id: "miss-tumour", t: "Ignoring recurrent one-sided bleeding with blockage and neck nodes." }
    ],
    intro: "<p>A 68-year-old man on <b>warfarin for atrial fibrillation</b> has been bleeding from the right nostril for <b>40 minutes</b>, with blood running down his throat.</p>",
    stages: [
      { type: "history", q: "Assess quickly.", items: [
        { t: "Faint, dizzy, chest pain?", a: "<b>Slightly dizzy; no chest pain.</b>", k: "key", why: "Shock needs resuscitation before anything else.", sec: "presentation" },
        { t: "Blood thinners and other drugs?", a: "<b>Warfarin; also takes ibuprofen for knee pain.</b>", k: "key", why: "Anticoagulants and NSAIDs increase bleeding; document them.", sec: "presentation" },
        { t: "Which side, how often before?", a: "Right side; two small bleeds last month.", k: "key", why: "Recurrent one-sided bleeds may need endoscopy.", sec: "presentation" },
        { t: "Liver disease, bleeding elsewhere, dengue symptoms?", a: "None.", k: "ok", why: "Coagulopathy and low platelets.", sec: "presentation" },
        { t: "Nasal blockage, facial pain, neck lumps?", a: "None.", k: "ok", why: "Tumour red flags.", sec: "ddx" },
        { t: "His grandchildren's names", a: "—", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "Pulse, BP, postural check", tier: 1, tat: 2, a: "Pulse 96, BP 178/96, no postural drop.", k: "key", why: "Shock needs resuscitation first.", sec: "presentation" },
        { t: "Hb, INR, group and save", tier: 2, tat: 60, a: "<b>Hb 12.6 g/dL; INR 3.4.</b>", k: "key", why: "Warfarin effect and blood loss.", sec: "invest" },
        { t: "Platelets", tier: 1, tat: 30, a: "Normal.", k: "ok", why: "Low platelets cause bleeding.", sec: "invest" },
        { t: "CT sinuses", tier: 3, tat: 120, a: "—", k: "low", why: "Only for suspected tumour or planned embolisation." }
      ] },
      { type: "choose", tag: "First aid", q: "What is the correct first aid?", sec: "glance",
        teach: "Sit up, lean forward, spit out blood; pinch the soft lower part of the nose firmly and continuously for 10 minutes by the clock (STG); not the bony bridge; no nose-blowing.",
        options: [
          { t: "Sit up, lean forward, spit out blood, pinch the soft part of the nose firmly for 10 minutes by the clock", ok: true, why: "Most bleeds come from Little's area and stop with continuous pressure.", ref: "Bhutan STG 2024 §14.5; AAO-HNS 2020" },
          { t: "Tilt the head back and pinch the bony bridge", ok: false, harm: 15, pit: "bridge-pressure", why: "Head back sends blood down the throat; bony pressure does not compress Little's area." },
          { t: "Lie flat with the head back", ok: false, harm: 15, why: "Blood is swallowed or aspirated and vomited." },
          { t: "Blow the nose hard to clear clots, then wait", ok: false, harm: 5, why: "Gentle clot clearance only before inspection; no forceful blowing." }
        ] },
      { type: "choose", tag: "Anterior or posterior?", q: "Why does the site matter?", sec: "overview",
        teach: "About 90% of nosebleeds come from Little's area (anterior septum) and stop with first aid. Posterior bleeds (about 1 in 10) come from sphenopalatine branches, run down the throat, often affect older people with hypertension or anticoagulants, and often need ENT.",
        options: [
          { t: "Anterior (Little's area) bleeds usually stop with pressure or cautery; posterior bleeds run down the throat and often need ENT", ok: true, why: "The site predicts treatment and urgency.", ref: "AAO-HNS 2020" },
          { t: "All nosebleeds come from the back", ok: false, why: "About 90% come from Little's area at the front." },
          { t: "Site does not matter", ok: false, why: "Posterior bleeds need different treatment." },
          { t: "Posterior bleeds are minor", ok: false, why: "They are often heavy and dangerous." }
        ] },
      { type: "choose", tag: "Still bleeding", scene: "<p>After 10 minutes of pressure it still oozes. With a headlight you see a bleeding vessel on the right anterior septum.</p>", q: "What next?", sec: "manage", heal: 15,
        teach: "Clear clots, cotton soaked in oxymetazoline 0.05% with lignocaine 4% for 5–10 minutes, then cauterise a visible point with silver nitrate (one side of the septum only). If no site is seen or bleeding continues, pack; on anticoagulants or antiplatelets use resorbable packing.",
        options: [
          { t: "Oxymetazoline–lignocaine pledget, then silver nitrate cautery to the bleeding point only; resorbable pack if it continues", ok: true, why: "Targets the visible vessel; resorbable packs suit anticoagulated patients.", ref: "AAO-HNS 2020; Bhutan STG 2024 §14.5" },
          { t: "Cauterise both sides of the septum", ok: false, harm: 15, why: "Bilateral cautery risks septal perforation." },
          { t: "Vaseline gauze pack left for 2 weeks", ok: false, harm: 15, pit: "non-resorbable", why: "Non-resorbable packs come out within 2–3 days (STG)." },
          { t: "Tranexamic acid IV for everyone", ok: false, harm: 5, why: "Systemic use is only for specific bleeding disorders or severe bleeding per specialist." }
        ] },
      { type: "choose", tag: "Packing", q: "If a non-resorbable Vaseline gauze pack is used, what goes with it (STG)?", sec: "manage",
        teach: "Explain the pack and removal plan; remove non-resorbable packs within 2–3 days; antibiotics while the pack is in (STG).",
        options: [
          { t: "Remove within 2–3 days, antibiotics while it is in, and explain the plan", ok: true, why: "Prevents sinusitis, toxic shock and pressure damage.", ref: "Bhutan STG 2024 §14.5" },
          { t: "Leave it until it falls out", ok: false, harm: 15, pit: "non-resorbable", why: "Long packs cause infection and pressure necrosis." },
          { t: "No follow-up plan needed", ok: false, harm: 10, why: "A removal plan is essential." },
          { t: "Pack the other nostril too, routinely", ok: false, why: "Only the bleeding side unless needed." }
        ] },
      { type: "choose", tag: "BP and warfarin", q: "BP is 178/96 and INR 3.4. What do you do about them?", sec: "manage",
        teach: "Treat pain and anxiety first; persistently high BP is treated and followed up (STG). Document anticoagulants and check INR; stop NSAIDs. Decisions about warfarin are made with the treating physician, weighing stroke risk.",
        options: [
          { t: "Control bleeding and calm him first; recheck BP and treat if it stays high; stop ibuprofen; discuss the high INR and warfarin with the physician", ok: true, why: "BP often falls once pain and fear settle; warfarin has stroke-protection value.", ref: "Bhutan STG 2024 §14.5; AAO-HNS 2020" },
          { t: "Sublingual nifedipine to drop the BP fast", ok: false, harm: 20, pit: "bp-crash", why: "Rapid BP lowering is dangerous and not needed first." },
          { t: "Stop warfarin permanently", ok: false, harm: 15, why: "He has AF; permanent withdrawal raises stroke risk without discussion." },
          { t: "Ignore the BP completely", ok: false, harm: 5, why: "Persistent hypertension needs treatment and follow-up." }
        ] },
      { type: "choose", tag: "Posterior", scene: "<p>Later, blood keeps pouring down his throat from both sides despite an anterior pack; pulse 118.</p>", vitals: { Pulse: "118", BP: "112/70" }, q: "What now?", sec: "manage",
        teach: "Posterior bleeding: IV access, bloods, fluids or blood; posterior pack or balloon catheter (Foley in an emergency) under ENT guidance; admit, monitor oxygen and rhythm; ENT for endoscopic cautery, sphenopalatine ligation or embolisation.",
        options: [
          { t: "Resuscitate (IV access, fluids, cross-match), call ENT, posterior pack or balloon, admit with monitoring", ok: true, why: "A heavy posterior bleed in an anticoagulated man is dangerous.", ref: "AAO-HNS 2020" },
          { t: "Another 10 minutes of pinching", ok: false, harm: 20, why: "Pinching does not compress a posterior source." },
          { t: "Send home with a bowl", ok: false, harm: 30, why: "He is becoming shocked and needs resuscitation." },
          { t: "Silver nitrate blindly at the back of the nose", ok: false, harm: 15, why: "Posterior bleeds need ENT, not blind cautery." }
        ] },
      { type: "choose", tag: "Red flag", scene: "<p><b>A 50-year-old</b> has had repeated bleeding from the left nostril, left nasal blockage and a hard left neck node.</p>", q: "What must you consider?", sec: "ddx",
        teach: "Unilateral blockage, recurrent one-sided bleeding, facial swelling and neck nodes suggest a nasopharyngeal or sinonasal tumour: ENT endoscopy.",
        options: [
          { t: "Possible nasopharyngeal or sinonasal tumour: refer for ENT endoscopy", ok: true, why: "One-sided recurrent bleeding with blockage and a node is a tumour red flag.", ref: "AAO-HNS 2020" },
          { t: "Dry air: petroleum jelly only", ok: false, harm: 20, pit: "miss-tumour", why: "Misses a possible cancer." },
          { t: "Repeat cautery each time", ok: false, harm: 15, pit: "miss-tumour", why: "Treats the symptom, not the cause." },
          { t: "Allergic rhinitis: steroid spray", ok: false, harm: 15, pit: "miss-tumour", why: "Allergy is bilateral and does not cause neck nodes." }
        ] }
    ],
    debrief: `<ul><li><b>First aid:</b> sit up, lean forward, pinch soft nose 10 min by the clock; no head back.</li>
      <li><b>Look:</b> clear clots, oxymetazoline–lignocaine pledget, cauterise the visible point (one side only).</li>
      <li><b>Pack</b> if needed — resorbable on anticoagulants; non-resorbable out in 2–3 days with antibiotics (STG).</li>
      <li><b>BP:</b> calm and control bleeding first; treat persistent hypertension. Discuss warfarin with the physician; stop NSAIDs.</li>
      <li><b>Posterior bleed</b> → resuscitate, ENT, posterior pack/balloon. <b>One-sided + blockage + node</b> → endoscopy.</li></ul>`
  });
})();
