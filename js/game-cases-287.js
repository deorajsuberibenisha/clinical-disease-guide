/* Clinical Quest cases, set 287 (22 Dec 2026, session fac334e4): the last uncovered chapters, part 1.
   A student with a streptococcal throat (FeverPAIN, 10 days not 5), a 4-year-old with a septic hip (Kocher,
   cloxacillin 50 mg/kg + ceftriaxone, washout), a diabetic woman with a septic knee (aspirate first, crystals can
   coexist, cloxacillin 2 g 6-hourly), an Rh-negative woman bleeding at 30 weeks (anti-D within 72 h, Kleihauer, NEML
   gap) and a 1.1 kg preterm baby with a significant PDA (paracetamol 15 mg/kg, no ibuprofen on NEML). Every finding,
   threshold and dose is taken from the named chapter (js/pages/<chapter>.js). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Strep throat ===================== */
  add({
    id: "strep-kanglung-student-feverpain4-ten-days", chapter: "urti-adult", chapterTitle: "Sore Throat, Tonsillitis and Sinusitis — Adults",
    title: "Pus on both tonsils before exams", teaser: "A 19-year-old college student in Kanglung has had a very sore throat and a fever of 38.6 °C for 2 days. She has no cough. Her friend took 'a strong antibiotic' for 3 days and she wants the same, because exams start next week.", specialty: "General practice / ENT", hue: 10, level: 1, diff: 1, band: 1,
    badge: "Ten Days, Not Three", diagnosis: "Streptococcal tonsillitis (FeverPAIN 4, Centor 4)",
    patient: "Woman, 19", setting: "College health centre, Kanglung",
    vitals: { Temp: "38.6 °C", HR: "98", Cough: "none", Swallowing: "painful but manages saliva" }, start: 60, target: 15,
    decay: { grace: 10, every: 5, drop: 3, why: "Untreated strep throat risks quinsy and rheumatic fever; wrong antibiotics add harm without benefit." },
    objectives: [
      { t: "Score the throat and rule out red flags", stages: [3, 4] },
      { t: "Treat correctly", stages: [5, 6] },
      { t: "Safety-net", stages: [7] }
    ],
    pitfalls: [
      { id: "short", t: "A short or wrong antibiotic course for a strep throat." },
      { id: "redflag", t: "Missing quinsy or epiglottitis red flags." }
    ],
    intro: "<p><b>Sore throat and fever for 2 days, no cough</b>, in a college student who wants a quick antibiotic before exams.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Duration, fever, cough or runny nose", a: "<b>2 days; fever since yesterday; no cough, no runny nose.</b> She came on day 2.", k: "key", min: 1, why: "Cough and coryza point to a virus; fever, purulence, attending within 3 days and no cough add FeverPAIN points.", sec: "presentation" },
        { t: "Can she swallow saliva? Voice change? Can she open her mouth?", a: "<b>Swallows saliva; normal voice; opens her mouth fully.</b>", k: "key", min: 1, why: "Drooling, a muffled voice or trismus would mean quinsy, epiglottitis or deep neck infection.", sec: "presentation" },
        { t: "Allergies, rheumatic fever, tonsillitis this year", a: "<b>No drug allergy; no rheumatic fever; first episode this year.</b>", k: "key", min: 1, why: "Penicillin allergy changes the drug; rheumatic fever history lowers the threshold; recurrent episodes count toward tonsillectomy referral.", sec: "presentation" },
        { t: "Ask about her favourite food", a: "Momos.", k: "low", min: 1, why: "Pleasant, but it does not change the diagnosis or treatment.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Tonsils, uvula and neck nodes", a: "<b>Both tonsils swollen with white exudate; uvula central; tender, enlarged anterior neck nodes; no posterior nodes.</b>", k: "key", min: 1, why: "Exudate and tender anterior nodes suggest streptococcus; a deviated uvula would suggest quinsy.", sec: "presentation" },
        { t: "Spleen and posterior nodes", a: "<b>No splenomegaly; no posterior cervical nodes.</b>", k: "key", min: 1, why: "Posterior nodes, fatigue and a big spleen suggest glandular fever, where amoxicillin causes a rash.", sec: "ddx" },
        { t: "Push the tongue down hard and swab the back of the throat repeatedly", a: "She gags and vomits.", k: "harm", harm: 5, min: 1, why: "Rough examination adds nothing here; in a drooling, stridulous patient it can cause airway obstruction.", sec: "pearls" }
      ] },
      { type: "tests", q: "Any tests?", items: [
        { t: "No test needed — clinical score", tier: 1, tat: 0, a: "<b>FeverPAIN 4 (fever, purulence, attended within 3 days, no cough); Centor 4.</b>", k: "key", why: "Most sore throats need no test; the score picks those who benefit from an antibiotic.", sec: "invest" },
        { t: "Sinus X-ray", tier: 2, tat: 60, a: "Normal.", k: "low", why: "Sinus X-rays are not useful; this is a throat problem anyway.", sec: "invest" }
      ] },
      { type: "choose", tag: "Score", q: "What do the scores tell you?", sec: "staging",
        teach: "FeverPAIN 0–1 or Centor 0–2: no antibiotic. FeverPAIN 4–5 or Centor 3–4: consider an antibiotic. Streptococcus causes only 5–15% of adult sore throats, so the score matters.",
        options: [
          { t: "FeverPAIN 4 and Centor 4: streptococcal tonsillitis is likely; an antibiotic is worthwhile", ok: true, why: "A score this high identifies the minority whose throat is bacterial and who benefit from treatment.", ref: "NICE NG84; urti-adult chapter" },
          { t: "All sore throats are viral, so no antibiotic", ok: false, harm: 10, why: "Most are viral, but a high score like this points to strep, which antibiotics treat and stop from causing rheumatic fever." },
          { t: "Any sore throat with fever needs an antibiotic", ok: false, harm: 8, why: "Fever alone is not enough; this habit is the main source of antibiotic waste and resistance." },
          { t: "This is glandular fever", ok: false, harm: 8, why: "There are no posterior nodes, fatigue or splenomegaly; the picture fits strep." }
        ] },
      { type: "choose", tag: "Red flags", q: "Which finding would make you refer her today instead?", sec: "presentation",
        teach: "Refer or admit: drooling, unable to swallow saliva, stridor or sitting forward (epiglottitis — no spatula); trismus, one-sided swelling or a 'hot-potato' voice (quinsy); neck swelling or stiffness (deep neck infection); a grey membrane (diphtheria).",
        options: [
          { t: "Trismus, a muffled 'hot-potato' voice and the uvula pushed to one side", ok: true, why: "These signs mean a peritonsillar abscess, which needs drainage and IV antibiotics, not tablets at home.", ref: "urti-adult chapter (red flags)" },
          { t: "Tender anterior neck nodes", ok: false, harm: 8, pit: "redflag", why: "Tender anterior nodes are part of the strep picture, not a reason for referral." },
          { t: "Fever of 38.6 °C", ok: false, harm: 8, pit: "redflag", why: "Fever is expected in strep throat and is one of the score items, not a red flag on its own." },
          { t: "Exudate on both tonsils", ok: false, harm: 8, pit: "redflag", why: "Bilateral exudate is typical tonsillitis; it is one-sided swelling that suggests quinsy." }
        ] },
      { type: "choose", tag: "Antibiotic", q: "Which antibiotic plan?", sec: "manage",
        teach: "Likely strep: amoxicillin 500 mg TDS (or 1 g BD) for 10 days, or benzathine penicillin 1.2 million units IM once. Penicillin allergy: azithromycin 500 mg daily for 5 days. Short courses fail to clear the organism and risk relapse and rheumatic fever (STG: 7–10 days).",
        options: [
          { t: "Amoxicillin 500 mg three times daily for 10 days (or benzathine penicillin 1.2 MU IM once)", ok: true, why: "A full 10 days of penicillin clears group A strep and prevents rheumatic fever, which Bhutan still sees.", ref: "IDSA 2012; WHO AWaRe; STG 2024 §14.7–14.8" },
          { t: "Amoxicillin 500 mg three times daily for 3 days, like her friend", ok: false, harm: 15, pit: "short", why: "Three days does not eradicate strep; relapse and rheumatic fever are the risks of short courses." },
          { t: "Ciprofloxacin 500 mg twice daily for 5 days", ok: false, harm: 15, pit: "short", why: "Ciprofloxacin is a poor choice for strep and adds resistance and tendon risk; penicillin is the drug." },
          { t: "Benzathine penicillin 12 MU IM", ok: false, harm: 20, pit: "short", why: "That is a tenfold overdose; the single dose is 1.2 million units." }
        ] },
      { type: "choose", tag: "Support", multi: true, q: "What else do you advise? Select all that apply.", sec: "manage",
        teach: "Everyone: paracetamol 1 g 6-hourly or ibuprofen 400 mg 8-hourly; salt-water gargles (1 teaspoon in a glass of warm water) 2–3 times a day; plenty of fluids.",
        options: [
          { t: "Paracetamol 1 g 6-hourly or ibuprofen 400 mg 8-hourly for pain and fever", ok: true, why: "Good pain relief is the core of sore-throat care, alongside the antibiotic.", ref: "urti-adult chapter; STG" },
          { t: "Warm salt-water gargles 2–3 times a day and plenty of fluids", ok: true, why: "These simple measures ease pain and help her keep drinking.", ref: "STG 2024" },
          { t: "Finish all 10 days even when she feels better on day 3", ok: true, why: "She will feel well before the organism is cleared; stopping early is how relapse happens.", ref: "urti-adult chapter (follow-up)" },
          { t: "Paracetamol 1 g every 2 hours to keep the fever down", ok: false, harm: 20, why: "That would exceed the safe daily maximum and risk liver injury; 6-hourly is correct." }
        ] },
      { type: "choose", tag: "Safety-net", q: "When must she come back at once?", sec: "followup",
        teach: "Come back at once if unable to swallow saliva, unable to open the mouth, voice muffled; swelling around the eye, double vision, severe headache or neck stiffness; not better in 3–5 days.",
        options: [
          { t: "If she cannot swallow saliva or open her mouth, her voice becomes muffled, or she is not better in 3–5 days", ok: true, why: "These are the signs of quinsy or deep infection, and the time by which a strep throat should be improving.", ref: "urti-adult chapter (advice)" },
          { t: "Only if the fever lasts more than 3 weeks", ok: false, harm: 10, why: "Three weeks is far too long to wait; complications develop within days." },
          { t: "No need to return; antibiotics always work", ok: false, harm: 10, why: "A safety-net is essential because quinsy can still develop." },
          { t: "Return in 10 days for a repeat throat swab", ok: false, harm: 8, why: "A test of cure is not needed in someone who has recovered." }
        ] }
    ],
    debrief: `<ul><li><b>FeverPAIN</b>: Fever, Purulence, Attend rapidly (≤3 days), Inflamed tonsils, No cough. 0–1 no antibiotic; 4–5 consider one.</li>
      <li>Strep throat: <b>amoxicillin 500 mg TDS × 10 days</b> or benzathine penicillin <b>1.2 MU</b> IM once; allergy azithromycin 500 mg × 5 days.</li>
      <li>Red flags: drooling, trismus, hot-potato voice, stridor, one-sided swelling, grey membrane.</li>
      <li>Glandular fever (posterior nodes, spleen): amoxicillin causes a rash.</li></ul>`
  });

  /* ===================== 2. Septic hip, child ===================== */
  add({
    id: "septic-hip-dagana-4y-kocher4-washout", chapter: "bonejoint-child", chapterTitle: "Osteomyelitis & Septic Arthritis — Children",
    title: "He won't stand up", teaser: "A 4-year-old boy (16 kg) in Dagana has had a fever for 2 days and will not stand. He cries when his nappy is changed. His grandmother says he fell off a step last week and wants him taken to a bonesetter.", specialty: "Paediatrics / Orthopaedics", hue: 20, level: 3, diff: 3, band: 3,
    badge: "Kocher Four of Four", diagnosis: "Septic arthritis of the right hip",
    patient: "Boy, 4 years, 16 kg", setting: "District hospital, Dagana",
    vitals: { Temp: "38.9 °C", HR: "142", Weight: "16 kg", Hip: "held flexed" }, start: 55, target: 75,
    decay: { grace: 70, every: 5, drop: 4, why: "A septic hip destroys cartilage and the femoral head blood supply within days." },
    objectives: [
      { t: "Recognise the septic hip", stages: [3, 4] },
      { t: "Right antibiotic, right dose", stages: [5, 6] },
      { t: "Drain and follow up", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "synov", t: "Calling a septic hip transient synovitis." },
      { id: "dose", t: "A dose or drug error in the antibiotics." },
      { id: "nodrain", t: "Antibiotics without drainage." }
    ],
    intro: "<p><b>Fever and refusal to bear weight for 2 days</b> in a 4-year-old; the hip is held flexed.</p>",
    stages: [
      { type: "history", q: "History.", hint: "Each step takes about 1 minute.", items: [
        { t: "Fever, weight-bearing, recent illness, trauma", a: "<b>Fever 2 days; stopped walking yesterday; minor fall a week ago, walked normally after; no recent cold.</b>", k: "key", min: 1, why: "Fever plus refusal to use a limb is bone or joint infection until proven otherwise.", sec: "presentation" },
        { t: "Vaccines, sickle cell, contacts with TB", a: "<b>Fully vaccinated; no sickle cell; no TB contact.</b>", k: "key", min: 1, why: "Organisms vary with vaccination, sickle cell (Salmonella) and TB exposure.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Hip position and movement", a: "<b>Right hip held flexed, abducted and externally rotated; screams with any passive movement.</b>", k: "key", min: 1, why: "This position maximises joint volume and is typical of a septic hip.", sec: "presentation" },
        { t: "Femur and tibia for point tenderness; spleen; skin", a: "<b>No bony point tenderness; no bruising; no spleen; no rash.</b>", k: "key", min: 1, why: "Point bone tenderness suggests osteomyelitis; bruising raises trauma or NAI.", sec: "ddx" },
        { t: "Have him walk up and down the corridor", a: "He collapses crying.", k: "harm", harm: 5, min: 1, why: "He cannot bear weight; forcing it causes pain and adds nothing.", sec: "presentation" }
      ] },
      { type: "tests", q: "Investigations.", items: [
        { t: "FBC, CRP, ESR", tier: 2, tat: 60, a: "<b>WBC 16,000; CRP 120; ESR 60.</b>", k: "key", why: "WBC over 12,000 and ESR over 40 are Kocher criteria; CRP helps follow progress.", sec: "invest" },
        { t: "Blood culture (before antibiotics)", tier: 2, tat: 30, a: "<b>Taken; result in 48 h.</b>", k: "key", why: "Blood cultures before antibiotics identify the organism in many children.", sec: "invest" },
        { t: "Hip ultrasound", tier: 2, tat: 30, a: "<b>Large right hip effusion.</b>", k: "key", why: "Ultrasound shows the effusion and guides aspiration.", sec: "invest" },
        { t: "Hip X-ray", tier: 2, tat: 30, a: "Normal bones.", k: "ok", why: "X-ray is normal early but rules out fracture; periosteal reaction comes after 10–14 days.", sec: "invest" }
      ] },
      { type: "choose", tag: "Kocher", q: "How many Kocher criteria does he have?", sec: "staging",
        teach: "Kocher criteria: non-weight-bearing, fever over 38.5 °C, ESR over 40, WBC over 12,000. More criteria = higher probability of septic arthritis rather than transient synovitis.",
        options: [
          { t: "4 of 4: non-weight-bearing, fever 38.9 °C, ESR 60, WBC 16,000", ok: true, why: "All four are present, so septic arthritis is very likely.", ref: "Kocher 1999 (JBJS)" },
          { t: "2 of 4: only fever and WBC count", ok: false, harm: 10, pit: "synov", why: "Refusal to bear weight and an ESR of 60 also count." },
          { t: "Kocher only applies to adults", ok: false, harm: 10, pit: "synov", why: "The Kocher criteria were designed for children's hips." },
          { t: "0 — the fall explains it", ok: false, harm: 15, pit: "synov", why: "A minor fall a week ago does not explain fever, raised markers and a hot effusion." }
        ] },
      { type: "choose", tag: "Diagnosis", q: "What is the most likely diagnosis?", sec: "ddx",
        teach: "Transient synovitis: a well child, low fever, recent viral illness, normal CRP. Septic arthritis: fever, ill, raised markers, effusion. Also consider fracture or NAI, leukaemia or Ewing (night pain, cytopenias), TB (slow).",
        options: [
          { t: "Septic arthritis of the hip", ok: true, why: "Fever, refusal to move, raised inflammatory markers and an effusion fit septic arthritis.", ref: "bonejoint-child chapter" },
          { t: "Transient synovitis — rest and ibuprofen", ok: false, harm: 25, pit: "synov", why: "He is febrile with CRP 120; calling this transient synovitis risks joint destruction." },
          { t: "Hip dislocation from the fall — send to the bonesetter", ok: false, harm: 25, why: "Manipulation would delay drainage of an infected joint." },
          { t: "Leukaemia", ok: false, harm: 10, why: "There are no cytopenias or night pain; infection fits better, though leukaemia stays on the list." }
        ] },
      { type: "choose", tag: "Antibiotics", q: "After cultures and aspiration, which IV antibiotics for this 16 kg 4-year-old?", sec: "drugs",
        teach: "Cloxacillin 50 mg/kg (max 2 g) 6-hourly: 16 kg × 50 = 800 mg 6-hourly. Under 5: add ceftriaxone 50–100 mg/kg daily for Kingella: 800–1,600 mg once daily. The Bhutan Sepsis Guide 2025 doses are higher than STG ampicillin 500 mg and are followed here.",
        options: [
          { t: "Cloxacillin 800 mg IV 6-hourly plus ceftriaxone 800–1,600 mg IV once daily", ok: true, why: "50 mg/kg cloxacillin covers S. aureus; ceftriaxone covers Kingella in under-5s.", ref: "Bhutan Sepsis Guide 2025; ESPID 2017" },
          { t: "Cloxacillin 8 g IV 6-hourly", ok: false, harm: 25, pit: "dose", why: "That is a tenfold error (500 mg/kg); the dose is 50 mg/kg, maximum 2 g." },
          { t: "Ampicillin 500 mg IV 6-hourly alone", ok: false, harm: 15, pit: "dose", why: "This lower STG dose and narrow cover are what the chapter warns leads to treatment failure." },
          { t: "Oral amoxicillin 250 mg three times daily at home", ok: false, harm: 25, pit: "dose", why: "A septic hip needs high-dose IV therapy and drainage, not low-dose oral treatment." }
        ] },
      { type: "choose", tag: "Timing", q: "When should the antibiotics start?", sec: "invest",
        teach: "Take blood cultures (and a joint aspirate if it can be done promptly) before antibiotics; if no ultrasound or orthopaedics, aspirate a knee if trained, start antibiotics and refer the hip urgently.",
        options: [
          { t: "Straight after blood cultures and the ultrasound-guided aspirate — no delay beyond that", ok: true, why: "Cultures first give the organism; treatment then starts at once.", ref: "bonejoint-child chapter" },
          { t: "Wait 48 hours for the culture result", ok: false, harm: 20, why: "Waiting lets the joint be destroyed; treatment starts empirically." },
          { t: "Give antibiotics before any cultures, then don't bother culturing", ok: false, harm: 10, why: "Without cultures, treatment cannot be narrowed or adjusted." },
          { t: "Only if the X-ray shows bone changes", ok: false, harm: 15, why: "X-ray changes take 10–14 days; waiting for them is far too late." }
        ] },
      { type: "choose", tag: "Drain", q: "The orthopaedic surgeon is 2 hours away at the referral hospital. What now?", sec: "manage",
        teach: "Septic arthritis needs urgent washout (arthrotomy or arthroscopy), especially the hip. Fever persisting after 72 h means an undrained abscess — image and drain.",
        options: [
          { t: "Start IV antibiotics and refer urgently for hip washout today", ok: true, why: "Antibiotics alone do not clear pus from a hip; drainage saves the joint.", ref: "bonejoint-child chapter" },
          { t: "Treat with IV antibiotics for a week and see", ok: false, harm: 20, pit: "nodrain", why: "An undrained septic hip is destroyed while you wait." },
          { t: "Apply skin traction and wait", ok: false, harm: 20, pit: "nodrain", why: "Traction does nothing for pus in the joint." },
          { t: "Inject a steroid into the hip for pain", ok: false, harm: 25, pit: "nodrain", why: "A steroid into an infected joint worsens the infection." }
        ] },
      { type: "choose", tag: "Follow-up", q: "After washout he is afebrile and the CRP is falling on day 3. Next?", sec: "manage",
        teach: "Switch to oral (cefalexin 25 mg/kg 6-hourly or co-amoxiclav) when afebrile and CRP falling, usually after 2–4 days. Total: septic arthritis 2–3 weeks. CRP weekly; review limb length and function at 6–12 months (avascular necrosis, growth arrest).",
        options: [
          { t: "Oral cefalexin 400 mg 6-hourly to complete 2–3 weeks; weekly CRP; review at 6–12 months", ok: true, why: "25 mg/kg × 16 kg = 400 mg; early oral switch is safe once improving, and late follow-up catches growth problems.", ref: "ESPID 2017; bonejoint-child chapter" },
          { t: "Stop antibiotics now that he is better", ok: false, harm: 15, why: "Treatment continues for 2–3 weeks in total; stopping at day 3 risks relapse." },
          { t: "Continue IV for 6 weeks", ok: false, harm: 8, why: "Prolonged IV therapy adds line risks without benefit once improving." },
          { t: "Cefalexin 4 g 6-hourly", ok: false, harm: 20, why: "That is a tenfold overdose; 25 mg/kg is 400 mg." }
        ] }
    ],
    debrief: `<ul><li><b>Kocher</b>: non-weight-bearing, fever >38.5 °C, ESR >40, WBC >12,000.</li>
      <li>Cloxacillin <b>50 mg/kg 6-hourly (max 2 g)</b> → 800 mg for 16 kg; under 5 add ceftriaxone 50–100 mg/kg (Kingella).</li>
      <li>Septic hip = <b>urgent washout</b>; persisting fever at 72 h = undrained pus.</li>
      <li>Oral step-down when afebrile and CRP falling (2–4 days); total 2–3 weeks; review at 6–12 months.</li></ul>`
  });

  /* ===================== 3. Septic knee, adult ===================== */
  add({
    id: "septic-knee-samtse-diabetic-aspirate-first", chapter: "bonejoint-adult", chapterTitle: "Osteomyelitis & Septic Arthritis — Adults",
    title: "A hot knee and a sugar of 18", teaser: "A 62-year-old woman with diabetes in Samtse has had a hot, swollen, painful right knee for 2 days and a temperature of 38.4 °C. She had gout in her toe last year and asks for 'the gout injection'.", specialty: "Medicine / Orthopaedics", hue: 30, level: 3, diff: 3, band: 3,
    badge: "Aspirate Before You Treat", diagnosis: "Septic arthritis of the knee (Staphylococcus aureus) in diabetes",
    patient: "Woman, 62", setting: "District hospital, Samtse",
    vitals: { Temp: "38.4 °C", HR: "104", BP: "128/76", Glucose: "18 mmol/L" }, start: 55, target: 75,
    decay: { grace: 70, every: 5, drop: 4, why: "Septic arthritis destroys cartilage within days and kills up to 1 in 10 adults." },
    objectives: [
      { t: "Aspirate and recognise infection", stages: [3] },
      { t: "Treat and drain", stages: [4, 5] },
      { t: "Complete the course", stages: [6] }
    ],
    pitfalls: [
      { id: "gout", t: "Calling it gout and missing infection." },
      { id: "under", t: "Under-dosing or the wrong route." }
    ],
    intro: "<p><b>A hot swollen knee with fever</b> in a woman with diabetes and past gout.</p>",
    stages: [
      { type: "history", q: "History.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, trauma, injections, other joints", a: "<b>2 days; no injury; no joint injection; only this knee.</b>", k: "key", min: 1, why: "A single acute hot joint is septic until aspiration says otherwise.", sec: "presentation" },
        { t: "Diabetes control, skin breaks, recent infections", a: "<b>Poorly controlled diabetes; scratched leg ulcer last week.</b>", k: "key", min: 1, why: "Diabetes and a skin breach raise the risk of S. aureus infection.", sec: "overview" },
        { t: "Anticoagulants, diarrhoea, urethritis", a: "<b>None.</b>", k: "key", min: 1, why: "These point toward haemarthrosis or reactive arthritis.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Knee", a: "<b>Hot, red, tense effusion; movement very painful and restricted.</b>", k: "key", min: 1, why: "Painful restricted movement distinguishes a septic joint from cellulitis or bursitis, where movement is preserved.", sec: "presentation" },
        { t: "Sepsis screen: mental state, RR, BP", a: "<b>Alert, RR 20, BP 128/76.</b>", k: "key", min: 1, why: "qSOFA 2+ or lactate over 2 would mean the sepsis bundle and HDU.", sec: "staging" }
      ] },
      { type: "tests", q: "Investigations.", items: [
        { t: "Joint aspiration: Gram stain, culture, crystals, cell count", tier: 2, tat: 60, a: "<b>Cloudy fluid; Gram-positive cocci in clusters; no crystals seen.</b>", k: "key", why: "Aspiration before antibiotics is the key test; it gives the organism and looks for crystals.", sec: "invest" },
        { t: "Blood cultures ×2", tier: 2, tat: 30, a: "<b>Taken.</b>", k: "key", why: "Blood cultures before antibiotics identify bacteraemia.", sec: "invest" },
        { t: "FBC, CRP, creatinine, glucose", tier: 2, tat: 60, a: "<b>WBC 15,000; CRP 180; creatinine 90 µmol/L; glucose 18.</b>", k: "key", why: "These set the baseline, check the kidneys and show the glucose to control.", sec: "invest" },
        { t: "Serum uric acid to decide if it is gout", tier: 2, tat: 60, a: "7.2 mg/dL.", k: "low", why: "A uric acid level does not distinguish gout from infection; crystals and culture do.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What does the aspirate show?", sec: "glance",
        teach: "A hot swollen joint is septic until aspiration says otherwise. Crystals do not exclude infection: gout and septic arthritis can coexist — if septic, treat the infection too.",
        options: [
          { t: "Septic arthritis — Gram-positive cocci in a cloudy aspirate", ok: true, why: "Organisms on Gram stain confirm infection, most likely S. aureus.", ref: "BSR 2006; bonejoint-adult chapter" },
          { t: "Acute gout, because she had gout before", ok: false, harm: 25, pit: "gout", why: "Past gout does not explain organisms on Gram stain; treating it as gout lets the joint be destroyed." },
          { t: "Reactive arthritis", ok: false, harm: 10, why: "There was no preceding diarrhoea or urethritis, and organisms are seen." },
          { t: "Haemarthrosis", ok: false, harm: 10, why: "The fluid is cloudy, not bloody, and she has no anticoagulant or trauma." }
        ] },
      { type: "choose", tag: "Antibiotic", q: "Which empiric antibiotic?", sec: "drugs",
        teach: "Empiric: cloxacillin 2 g IV 6-hourly or cefazolin 2 g IV 8-hourly (Bhutan Sepsis Guide 2025); ceftriaxone 2 g daily for gonococcal or gram-negative risk; vancomycin 15–20 mg/kg 12-hourly for MRSA. STG 13.5 doses are lower.",
        options: [
          { t: "Cloxacillin 2 g IV 6-hourly (or cefazolin 2 g IV 8-hourly)", ok: true, why: "Full-dose anti-staphylococcal treatment matches the Gram stain and the Sepsis Guide.", ref: "Bhutan Sepsis Guide 2025" },
          { t: "Cloxacillin 500 mg orally 6-hourly", ok: false, harm: 20, pit: "under", why: "A septic joint needs high-dose IV therapy; under-dosing is a common cause of failure." },
          { t: "Cloxacillin 20 g IV 6-hourly", ok: false, harm: 25, pit: "under", why: "That is a tenfold overdose." },
          { t: "Colchicine and a steroid injection into the knee", ok: false, harm: 25, pit: "gout", why: "A steroid injection into an infected joint is dangerous." }
        ] },
      { type: "choose", tag: "Drain", multi: true, q: "What else is needed? Select all that apply.", sec: "manage",
        teach: "Drainage: arthroscopic or open washout, or daily needle aspiration. Control glucose. Early physiotherapy once settling.",
        options: [
          { t: "Joint washout (or repeated daily aspiration if washout is not possible)", ok: true, why: "Removing pus protects cartilage; antibiotics alone are not enough.", ref: "bonejoint-adult chapter" },
          { t: "Control the blood glucose", ok: true, why: "Hyperglycaemia impairs infection control in diabetes.", ref: "bonejoint-adult chapter (typical patient)" },
          { t: "Early physiotherapy once the infection is settling", ok: true, why: "Early movement reduces stiffness and loss of function.", ref: "bonejoint-adult chapter (follow-up)" },
          { t: "Keep the knee immobilised in plaster for 6 weeks", ok: false, harm: 15, why: "Prolonged immobilisation causes stiffness; early movement is advised." }
        ] },
      { type: "choose", tag: "Duration", q: "She improves. How long is the antibiotic course?", sec: "manage",
        teach: "IV for about 2 weeks (or until improving), then oral (high-dose cefalexin 1 g 6-hourly, clindamycin, co-trimoxazole or ciprofloxacin + rifampicin by culture) to complete 4–6 weeks. CRP weekly; review at the end and 3 months later.",
        options: [
          { t: "About 2 weeks IV, then oral (e.g. cefalexin 1 g 6-hourly) to complete 4–6 weeks; weekly CRP", ok: true, why: "This duration clears joint infection and reduces relapse.", ref: "bonejoint-adult chapter" },
          { t: "5 days in total", ok: false, harm: 20, pit: "under", why: "Five days is far too short for septic arthritis and risks chronic infection." },
          { t: "Stop when the fever settles", ok: false, harm: 15, pit: "under", why: "Fever settles long before the infection is cleared." },
          { t: "Oral cefalexin 250 mg 6-hourly for 6 weeks from the start", ok: false, harm: 20, pit: "under", why: "Low-dose oral therapy from day one is inadequate for a septic joint." }
        ] }
    ],
    debrief: `<ul><li><b>Aspirate before antibiotics</b> (unless shocked): Gram stain, culture, crystals, cell count. Crystals can coexist with infection.</li>
      <li>Cloxacillin <b>2 g IV 6-hourly</b> or cefazolin 2 g IV 8-hourly (Sepsis Guide 2025); ceftriaxone if gonococcal or gram-negative risk.</li>
      <li>Washout or daily aspiration; glucose control; early physiotherapy.</li>
      <li>About 2 weeks IV then oral to complete <b>4–6 weeks</b>; osteomyelitis 6 weeks or more.</li></ul>`
  });

  /* ===================== 4. Anti-D ===================== */
  add({
    id: "antid-30wk-bleed-rhneg-72h-kleihauer", chapter: "rhiso-preg", chapterTitle: "Rh Isoimmunisation & Haemolytic Disease of the Newborn",
    title: "Rh negative and bleeding at 30 weeks", teaser: "A 25-year-old in her second pregnancy has had fresh vaginal bleeding at 30 weeks. She is O Rh-negative. Her first baby's group is unknown, and no anti-D was given after that birth at home. The bleeding has settled and the baby is moving.", specialty: "Obstetrics", hue: 340, level: 3, diff: 3, band: 3,
    badge: "Within Seventy-Two Hours", diagnosis: "Sensitising event (antepartum haemorrhage) in an Rh-negative, non-sensitised woman",
    patient: "Woman, 25, G2P1, 30 weeks", setting: "District hospital maternity ward",
    vitals: { BP: "112/70", HR: "86", Bleeding: "settled", FHR: "142" }, start: 55, target: 73,
    decay: { grace: 68, every: 5, drop: 4, why: "Anti-D works best within 72 hours; each delay raises the risk of sensitisation that harms this and future babies." },
    objectives: [
      { t: "Check antibody status", stages: [3] },
      { t: "Give anti-D correctly", stages: [4, 5] },
      { t: "Plan the rest of pregnancy and delivery", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "noantid", t: "Missing or delaying anti-D." },
      { id: "dose", t: "Wrong anti-D dose or route." }
    ],
    intro: "<p><b>An Rh-negative woman with bleeding at 30 weeks</b>; no anti-D was given in her first pregnancy.</p>",
    stages: [
      { type: "history", q: "History.", hint: "Each step takes about 1 minute.", items: [
        { t: "Bleeding, pain, trauma, fetal movements", a: "<b>Fresh bleeding this morning, now settled; no pain; no trauma; baby moving well.</b>", k: "key", min: 1, why: "APH and trauma are sensitising events; pain suggests abruption.", sec: "overview" },
        { t: "First pregnancy: anti-D given? Miscarriages or terminations?", a: "<b>Home birth 3 years ago; no anti-D; no miscarriage or termination.</b>", k: "key", min: 1, why: "Missed anti-D in a past pregnancy may already have sensitised her.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Abdomen, fundal height, fetal heart", a: "<b>Soft, non-tender uterus; fundus 30 cm; FHR 142.</b>", k: "key", min: 1, why: "A soft uterus argues against abruption; a normal heart rate is reassuring.", sec: "presentation" },
        { t: "Digital vaginal examination", a: "Bleeding restarts.", k: "harm", harm: 10, min: 1, why: "Never do a digital vaginal examination in APH until placenta praevia is excluded on ultrasound.", sec: "overview" }
      ] },
      { type: "tests", q: "Investigations.", items: [
        { t: "Group and antibody screen", tier: 2, tat: 60, a: "<b>O Rh-negative; antibody screen negative.</b>", k: "key", why: "A negative screen means she is not yet sensitised, so anti-D will still protect her.", sec: "invest" },
        { t: "Kleihauer test", tier: 3, tat: 60, a: "<b>Small fetomaternal haemorrhage.</b>", k: "key", why: "After 20 weeks, Kleihauer measures the bleed so the anti-D dose is enough.", sec: "invest" },
        { t: "Ultrasound for placental site", tier: 2, tat: 30, a: "<b>Posterior fundal placenta; no praevia.</b>", k: "key", why: "Excludes placenta praevia as the cause.", sec: "invest" }
      ] },
      { type: "choose", tag: "Status", q: "What does the negative antibody screen mean?", sec: "flows",
        teach: "Rh-negative woman: antibodies absent → anti-D after events, at 28 weeks and after delivery of an Rh-positive baby. Antibodies present → fetal medicine with titres and MCA Doppler.",
        options: [
          { t: "She is not sensitised, so anti-D now will prevent sensitisation", ok: true, why: "Anti-D only works before the mother makes her own antibodies; she has none yet.", ref: "BCSH 2014" },
          { t: "She is immune and needs nothing", ok: false, harm: 20, pit: "noantid", why: "A negative screen means no protection yet; without anti-D she may become sensitised now." },
          { t: "She must be sensitised because no anti-D was given last time", ok: false, harm: 10, why: "Sensitisation is confirmed by antibodies, and her screen is negative." },
          { t: "Antibody screens are only useful after delivery", ok: false, harm: 10, why: "Screening at booking and 28 weeks guides the whole pregnancy." }
        ] },
      { type: "choose", tag: "Anti-D", q: "What anti-D do you give?", sec: "drugs",
        teach: "Sensitising event after 20 weeks: anti-D 500 IU (UK, with Kleihauer) or 1,500 IU (300 µg) IM within 72 h; some benefit up to 10 days. Give the routine 28-week dose if not already given.",
        options: [
          { t: "Anti-D 500 IU IM (or 1,500 IU) within 72 hours, with a Kleihauer to check it is enough", ok: true, why: "This dose covers a post-20-week sensitising event; the Kleihauer shows if more is needed.", ref: "BCSH 2014; WHO/US 1,500 IU" },
          { t: "Anti-D 50 IU IM", ok: false, harm: 20, pit: "dose", why: "That is a tenfold underdose and will not prevent sensitisation." },
          { t: "Anti-D only after delivery", ok: false, harm: 20, pit: "noantid", why: "An APH is a sensitising event now; waiting until delivery misses the 72-hour window." },
          { t: "Anti-D IV push in the delivery room next month", ok: false, harm: 15, pit: "dose", why: "Timing matters: it must be within 72 hours of the event." }
        ] },
      { type: "choose", tag: "Supply", q: "The ward has no anti-D. What do you do?", sec: "glance",
        teach: "Anti-D is not on the NEML 2025: confirm supply with the blood bank early in pregnancy. If unavailable, contact the blood bank or JDWNRH urgently; it can be given up to 10 days if delayed.",
        options: [
          { t: "Call the blood bank and JDWNRH now to arrange anti-D within 72 hours (up to 10 days if delayed)", ok: true, why: "Anti-D is off the NEML, so supply has to be arranged actively; late is better than never.", ref: "rhiso-preg chapter (Bhutan note)" },
          { t: "Skip it — it isn't on the essential list", ok: false, harm: 25, pit: "noantid", why: "Not being on the NEML does not make it unnecessary; sensitisation harms this baby and the next." },
          { t: "Give IV immunoglobulin from the children's ward instead", ok: false, harm: 15, why: "IVIG is not a substitute for anti-D prophylaxis." },
          { t: "Give a blood transfusion of Rh-positive blood", ok: false, harm: 25, why: "Rh-positive blood would sensitise her." }
        ] },
      { type: "choose", tag: "Pregnancy plan", q: "Plan for the rest of this pregnancy?", sec: "manage",
        teach: "Group and antibody screen at booking and 28 weeks; repeat anti-D for any new sensitising event (APH, trauma, ECV, IUD); routine antenatal prophylaxis if not given.",
        options: [
          { t: "Anti-D again for any new bleed or trauma; antibody screen before each dose; delivery plan with the blood bank", ok: true, why: "Each new event can cause a fetomaternal bleed and needs its own anti-D.", ref: "rhiso-preg chapter" },
          { t: "One dose now protects her for life", ok: false, harm: 15, why: "Anti-D is passive and wears off; each event needs another dose." },
          { t: "Plan elective delivery at 30 weeks now", ok: false, harm: 20, why: "There is no indication for preterm delivery in a non-sensitised woman with a settled bleed." },
          { t: "Stop antenatal visits; nothing more to do", ok: false, harm: 15, why: "She still needs monitoring and delivery planning." }
        ] },
      { type: "choose", tag: "Delivery", q: "At delivery, what happens?", sec: "invest",
        teach: "Cord blood: baby's group, Hb, bilirubin, DAT. Rh-positive baby → anti-D to the mother within 72 h. Sensitised pregnancies: fetal medicine, titres, MCA Doppler, delivery at 34–37 weeks; newborn phototherapy, IVIG or exchange.",
        options: [
          { t: "Cord blood for the baby's group and DAT; anti-D to her within 72 h if the baby is Rh-positive", ok: true, why: "Delivery is the biggest sensitising event; anti-D after an Rh-positive birth protects future pregnancies.", ref: "BCSH 2014" },
          { t: "No anti-D at delivery because she had it at 30 weeks", ok: false, harm: 20, pit: "noantid", why: "The 30-week dose does not cover delivery." },
          { t: "Anti-D only if the baby is Rh-negative", ok: false, harm: 20, pit: "noantid", why: "That is the wrong way round: anti-D is needed when the baby is Rh-positive." },
          { t: "Exchange transfusion for every baby of an Rh-negative mother", ok: false, harm: 15, why: "Exchange is only for severe haemolysis, not routine." }
        ] }
    ],
    debrief: `<ul><li>Sensitising events: delivery, miscarriage, ectopic, termination, <b>APH</b>, trauma, ECV, amniocentesis, IUD.</li>
      <li>Non-sensitised: anti-D <b>within 72 h</b> (some benefit to 10 days); after 20 weeks 500 IU + Kleihauer or 1,500 IU.</li>
      <li>Anti-D is <b>not on NEML 2025</b>: arrange supply with the blood bank early.</li>
      <li>Sensitised: titres, MCA Doppler, fetal medicine; IUT is abroad; newborn cord DAT, bilirubin.</li></ul>`
  });

  /* ===================== 5. Preterm PDA ===================== */
  add({
    id: "pda-1100g-28wk-day5-paracetamol", chapter: "septal-child", chapterTitle: "PDA, ASD & PFO: Recognition and Management",
    title: "Bounding pulses on day 5", teaser: "A 28-week baby weighing 1.1 kg is on CPAP in the NICU on day 5. Her oxygen need is rising, her pulses are bounding and she has a new murmur. The nurse asks if ibuprofen should be ordered from India.", specialty: "Neonatology / Cardiology", hue: 200, level: 3, diff: 4, band: 4,
    badge: "Close the Duct Gently", diagnosis: "Haemodynamically significant patent ductus arteriosus in a preterm infant",
    patient: "Baby girl, 28 weeks, 1.1 kg, day 5", setting: "NICU, referral hospital",
    vitals: { SpO2: "90% on FiO2 0.40", HR: "168", BP: "48/22", Pulses: "bounding" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "A large duct floods the lungs and steals blood from the gut and kidneys." },
    objectives: [
      { t: "Recognise a significant PDA", stages: [3] },
      { t: "Treat it safely", stages: [4, 5, 6] },
      { t: "Plan if it fails", stages: [7] }
    ],
    pitfalls: [
      { id: "dose", t: "A dose error in a 1.1 kg baby." },
      { id: "nsaid", t: "Ibuprofen when the baby has NEC or AKI." }
    ],
    intro: "<p><b>A 28-week, 1.1 kg baby on CPAP</b> with bounding pulses and a rising oxygen need on day 5.</p>",
    stages: [
      { type: "history", q: "Review the chart.", hint: "Each step takes about 1 minute.", items: [
        { t: "Ventilation trend, feeds, urine output", a: "<b>FiO2 up from 0.25 to 0.40 over 24 h; feeds tolerated; urine 2.5 mL/kg/h.</b>", k: "key", min: 1, why: "Worsening ventilation and feed intolerance are signs of a significant duct; urine output guides drug choice.", sec: "presentation" },
        { t: "Abdominal distension, bloody stools, creatinine", a: "<b>Soft abdomen; no blood in stools; creatinine normal.</b>", k: "key", min: 1, why: "NEC or AKI would rule out ibuprofen.", sec: "pearls" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pulses, precordium, murmur, pulse pressure", a: "<b>Bounding pulses, active precordium, systolic murmur at the left sternal edge, wide pulse pressure (48/22).</b>", k: "key", min: 1, why: "These are the classic signs of a significant preterm PDA on days 3–7.", sec: "presentation" }
      ] },
      { type: "tests", q: "Investigations.", items: [
        { t: "Echocardiogram", tier: 3, tat: 60, a: "<b>2 mm duct with left-to-right flow; enlarged left atrium.</b>", k: "key", why: "Echo shows duct size, shunt direction and LA:Ao ratio.", sec: "invest" },
        { t: "Chest X-ray", tier: 2, tat: 30, a: "Increased lung markings.", k: "ok", why: "Supports pulmonary overcirculation but is not diagnostic.", sec: "invest" },
        { t: "Cardiac catheterisation", tier: 3, tat: 120, a: "Not available.", k: "harm", harm: 10, why: "An invasive test is not needed; echo is enough.", sec: "invest" }
      ] },
      { type: "choose", tag: "Significant?", q: "Is this duct significant?", sec: "presentation",
        teach: "Preterm PDA, not significant: conservative (most close). Significant (bounding pulses, rising support, LA enlargement, left-to-right flow): treat medically.",
        options: [
          { t: "Yes — haemodynamically significant: clinical signs plus left-to-right flow and LA enlargement", ok: true, why: "Rising oxygen need with bounding pulses and echo overload means it needs treatment.", ref: "septal-child chapter" },
          { t: "No — all preterm ducts close by themselves", ok: false, harm: 15, why: "Small ducts often close, but this one is causing harm." },
          { t: "Close it surgically today as first line", ok: false, harm: 15, why: "Medical treatment comes first; surgery is for failed courses in ventilated babies." },
          { t: "It is a VSD", ok: false, harm: 10, why: "Echo shows a duct, not a ventricular septal defect." }
        ] },
      { type: "choose", tag: "Drug", q: "Which drug? IV and oral ibuprofen are not on the NEML.", sec: "conflicts",
        teach: "Preterm PDA first drug: ibuprofen has more evidence; paracetamol has fewer renal and GI effects. Bhutan uses oral paracetamol (ibuprofen not on NEML). Avoid ibuprofen with NEC or AKI.",
        options: [
          { t: "Paracetamol", ok: true, why: "It is available, effective and has fewer renal and gut side effects.", ref: "septal-child chapter (LOCAL ADAPTATION)" },
          { t: "Wait several days for ibuprofen from India", ok: false, harm: 15, why: "Waiting for an unavailable drug delays treatment while paracetamol works." },
          { t: "Indomethacin with a diuretic boost", ok: false, harm: 10, pit: "nsaid", why: "Not on the plan here; paracetamol is the local choice." },
          { t: "Digoxin to close the duct", ok: false, harm: 15, why: "Digoxin does not close a duct." }
        ] },
      { type: "choose", tag: "Dose", q: "What paracetamol dose for 1.1 kg?", sec: "drugs",
        teach: "Paracetamol 15 mg/kg 6-hourly for 3–7 days: 1.1 kg × 15 = 16.5 mg 6-hourly.",
        options: [
          { t: "16.5 mg 6-hourly for 3–7 days", ok: true, why: "15 mg/kg × 1.1 kg = 16.5 mg, given 6-hourly.", ref: "septal-child chapter (drugs)" },
          { t: "165 mg 6-hourly", ok: false, harm: 25, pit: "dose", why: "That is a tenfold overdose and could cause liver failure." },
          { t: "1.65 mg 6-hourly", ok: false, harm: 15, pit: "dose", why: "That is a tenfold underdose and will not close the duct." },
          { t: "16.5 mg once a day", ok: false, harm: 10, pit: "dose", why: "Once daily is too infrequent; it is given every 6 hours." }
        ] },
      { type: "choose", tag: "Support", q: "What fluid plan while treating?", sec: "presentation",
        teach: "Typical patient: paracetamol 16.5 mg 6-hourly for 3–7 days, fluid 130–150 mL/kg/day, repeat echo. Furosemide 1 mg/kg for heart failure.",
        options: [
          { t: "Fluid 130–150 mL/kg/day (143–165 mL/day) and a repeat echo after the course", ok: true, why: "Avoiding excess fluid helps the duct close; echo confirms closure.", ref: "septal-child chapter (typical patient)" },
          { t: "Increase fluids to 250 mL/kg/day", ok: false, harm: 20, why: "Excess fluid worsens pulmonary overcirculation." },
          { t: "Stop all fluids", ok: false, harm: 25, why: "A 1.1 kg baby becomes dehydrated and hypoglycaemic quickly." },
          { t: "Furosemide 10 mg/kg", ok: false, harm: 20, pit: "dose", why: "Tenfold the 1 mg/kg dose." }
        ] },
      { type: "choose", tag: "If it fails", q: "After two courses the duct is still large and she is ventilator-dependent. Next?", sec: "manage",
        teach: "Second course if needed; surgical or catheter closure if failed and ventilator-dependent. Pulmonary hypertension with reversed shunt: do not close (specialist).",
        options: [
          { t: "Refer for surgical or catheter closure", ok: true, why: "Failed medical treatment in a ventilator-dependent baby is the indication for closure.", ref: "septal-child chapter" },
          { t: "Keep repeating paracetamol for months", ok: false, harm: 15, why: "Further courses after failure only delay definitive closure." },
          { t: "Start prostaglandin E1", ok: false, harm: 25, why: "Prostaglandin keeps a duct open, the opposite of what is needed." },
          { t: "Close it even if the shunt has reversed", ok: false, harm: 20, why: "With reversed shunting from pulmonary hypertension the duct must not be closed." }
        ] }
    ],
    debrief: `<ul><li>Significant preterm PDA (days 3–7): bounding pulses, active precordium, wide pulse pressure, rising support.</li>
      <li>Bhutan: <b>oral paracetamol 15 mg/kg 6-hourly × 3–7 days</b> (1.1 kg → 16.5 mg); ibuprofen not on NEML and avoided with NEC/AKI.</li>
      <li>Fluid 130–150 mL/kg/day; repeat echo; second course; closure if failed and ventilator-dependent.</li>
      <li>Never close with reversed shunt (pulmonary hypertension).</li></ul>`
  });
})();
