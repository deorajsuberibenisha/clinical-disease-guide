/* Clinical Quest cases, set 409 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — infection services
   (batch 2, set 9). A medical OPD that never counts respiratory rates and stops pneumonia antibiotics at day 3, a
   UTI pathway built on amoxicillin despite 70% resistance, a malaria-elimination district that treats without a
   test and forgets primaquine, an ANC programme that misses the hepatitis B birth dose, and typhoid diagnosed on a
   Widal test. Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); where the
   STG differs from local resistance data, the difference is flagged. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Adult pneumonia ===================== */
  add({
    id: "hod-cap-curb65-spo2-5-days-6wk-xray", chapter: "pneumonia-adult", chapterTitle: "Pneumonia — Adults",
    title: "The guessed respiratory rate", teaser: "Your medical admissions audit: respiratory rates are recorded as '20' in 90% of notes, saturations aren't checked, an 80-year-old with confusion but no cough was sent home with 'UTI' and died of pneumonia, antibiotics are stopped on day 3 when fever settles, levofloxacin is used for chronic coughs, and no smoker over 50 gets a 6-week follow-up X-ray.", specialty: "Medicine / Leadership", hue: 195, level: 3, diff: 5, band: 7,
    badge: "Count the Rate Yourself", diagnosis: "Community-acquired pneumonia care failures",
    patient: "A medical department's CAP care", setting: "Regional referral hospital",
    vitals: { "RR recorded as 20": "90%", "SpO₂ checked": "rarely", "Stopped at day 3": "common", "6-week X-ray": "never" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Guessed severity sends sick patients home and misses hypoxia." },
    objectives: [
      { t: "Severity at the bedside", stages: [3, 4] },
      { t: "Treat right", stages: [5, 6] },
      { t: "Follow-up", stages: [7] }
    ],
    pitfalls: [
      { id: "severity", t: "Guessed RR, no oximetry, or missed atypical presentation." },
      { id: "abx", t: "Wrong antibiotic, duration or masking TB." }
    ],
    intro: "<p><b>A CAP audit</b>: guessed respiratory rates, no saturations, early stopping and no follow-up films.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The 80-year-old sent home", a: "<b>Newly confused, no cough or fever; dipstick positive; sent home with 'UTI'; died of pneumonia.</b>", k: "key", min: 1, why: "In the elderly, confusion is the pneumonia.", sec: "pearls" },
        { t: "Chronic cough prescriptions", a: "<b>Levofloxacin for 6-week coughs without TB testing.</b>", k: "key", min: 1, why: "Fluoroquinolones mask TB and breed resistance.", sec: "pearls" }
      ] },
      { type: "exam", q: "Watch triage.", hint: "Each step takes about 1 minute.", items: [
        { t: "Observations", a: "<b>RR written without counting; oximeter in a drawer.</b>", k: "key", min: 1, why: "RR is the most reproducible severity sign and the most guessed.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Antibiotic duration", tier: 1, tat: 60, a: "<b>Median 3 days; relapses common.</b>", k: "key", why: "At least 5 days, afebrile 48–72 h and stable.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Severity", q: "How should severity be assessed?", sec: "glance",
        teach: "CURB-65: confusion, urea >7, RR ≥30, BP <90/≤60, age ≥65. 0–1 home, 2 consider hospital, 3+ severe. Count RR yourself; SpO₂ on everyone (<92% a red flag). In the elderly, confusion is the pneumonia.",
        options: [
          { t: "Count the RR, check SpO₂ in everyone, and score CURB-65 (0–1 home, 2 consider admission, 3+ severe)", ok: true, why: "Measured signs decide who needs hospital.", ref: "BTS; pneumonia-adult chapter" },
          { t: "Write RR 20 if the patient looks well", ok: false, harm: 15, pit: "severity", why: "Guessed RR misclassifies severity." },
          { t: "No cough and fever means no pneumonia in the elderly", ok: false, harm: 20, pit: "severity", why: "Confusion may be the only sign." },
          { t: "Oximetry only if cyanosed", ok: false, harm: 15, pit: "severity", why: "Hypoxaemia is often silent." }
        ] },
      { type: "choose", tag: "Outpatient", q: "Healthy adult, CURB-65 0. Antibiotic?", sec: "glance",
        teach: "Amoxicillin 1 g three times daily, or doxycycline 100 mg BD (ATS/IDSA). STG: amoxicillin 500 mg TID or co-trimoxazole 960 mg BD for 7 days. Doxycycline not in pregnancy or children under 8.",
        options: [
          { t: "Amoxicillin 1 g three times daily (or doxycycline 100 mg twice daily if not pregnant)", ok: true, why: "Covers pneumococcus; doxycycline adds atypical cover.", ref: "ATS/IDSA 2019; pneumonia-adult chapter" },
          { t: "Amoxicillin 10 g three times daily", ok: false, harm: 25, pit: "abx", why: "That is tenfold the 1 g amoxicillin dose." },
          { t: "Levofloxacin first line", ok: false, harm: 15, pit: "abx", why: "Wastes a key drug and masks TB." },
          { t: "Doxycycline for a pregnant woman", ok: false, harm: 20, pit: "abx", why: "Tooth and bone damage in the fetus." }
        ] },
      { type: "choose", tag: "Inpatient", multi: true, q: "Inpatient rules — select all.", sec: "glance",
        teach: "Comorbid/inpatient: co-amoxiclav or cephalosporin + macrolide/doxycycline. Severe: ceftriaxone + macrolide (macrolides improve outcomes). Duration at least 5 days, stop when afebrile 48–72 h and stable. Avoid over-hydration (ADH). No routine steroids.",
        options: [
          { t: "Severe CAP: ceftriaxone plus a macrolide", ok: true, why: "Macrolides improve outcomes in severe CAP.", ref: "ATS/IDSA 2019" },
          { t: "At least 5 days, stopping when afebrile 48–72 hours and stable", ok: true, why: "Stopping at day 3 causes relapse.", ref: "pneumonia-adult chapter" },
          { t: "Aim for euvolaemia — pneumonia raises ADH", ok: true, why: "Over-hydration causes oedema and hyponatraemia.", ref: "pneumonia-adult chapter" },
          { t: "Routine steroids for severe CAP", ok: false, harm: 15, pit: "abx", why: "No clear benefit; harm in influenza." }
        ] },
      { type: "choose", tag: "Non-response", q: "Not improving at 72 hours?", sec: "scenarios",
        teach: "Is the diagnosis right, is the organism resistant/atypical, complication (effusion, empyema, abscess), underlying cause (cancer, obstruction, TB)? Re-examine, repeat CXR/CT, re-culture. Effusion pH under 7.2, pus or loculation → drain. Non-resolving = TB until proven otherwise in South Asia.",
        options: [
          { t: "Re-examine, repeat the X-ray, tap any effusion (drain if pus or pH under 7.2), and test for TB", ok: true, why: "Non-response means a complication or different diagnosis.", ref: "pneumonia-adult chapter" },
          { t: "Add levofloxacin without investigation", ok: false, harm: 15, pit: "abx", why: "Masks TB and misses empyema." },
          { t: "Continue the same for 2 weeks", ok: false, harm: 15, why: "Delays the real diagnosis." },
          { t: "Ignore a large effusion", ok: false, harm: 20, why: "Undrained empyema causes sepsis and trapped lung." }
        ] },
      { type: "choose", tag: "Follow-up", q: "A smoker aged 58 recovers from pneumonia.", sec: "glance",
        teach: "In the smoker over 50, confirm radiographic clearing at 6 weeks to exclude cancer — book before discharge. Recurrent same-lobe pneumonia: obstructing lesion — CT and bronchoscopy.",
        options: [
          { t: "Book a chest X-ray at 6 weeks before discharge", ok: true, why: "Excludes an underlying lung cancer.", ref: "pneumonia-adult chapter" },
          { t: "No follow-up if he feels well", ok: false, harm: 15, why: "Skipping the film misses lung cancer." },
          { t: "CT for everyone with pneumonia", ok: false, harm: 5, why: "Not needed routinely; the 6-week film is the standard." },
          { t: "Follow-up only for recurrent pneumonia", ok: false, harm: 10, why: "Smokers over 50 need the 6-week film after the first." }
        ] }
    ],
    debrief: `<ul><li><b>Count RR yourself</b>, SpO₂ in everyone; CURB-65; confusion may be the only sign in the elderly.</li>
      <li>Outpatient: amoxicillin 1 g TDS or doxycycline 100 mg BD (not in pregnancy/under 8); no levofloxacin for chronic cough (TB).</li>
      <li>Severe: ceftriaxone + macrolide; <b>≥5 days</b>; euvolaemia; no routine steroids.</li>
      <li>Non-response: effusion, TB, obstruction. <b>6-week X-ray in smokers over 50</b>.</li></ul>`
  });

  /* ===================== 2. UTI pathway ===================== */
  add({
    id: "hod-uti-pathway-nitrofurantoin-first-no-asb-resistance", chapter: "uti-adult", chapterTitle: "Urinary Tract Infection & Pyelonephritis — Adults",
    title: "Amoxicillin for a resistant bug", teaser: "Your UTI audit: most cystitis is treated with amoxicillin although JDWNRH studies show about 70% of E. coli resist it; ciprofloxacin is used for simple cystitis; smelly urine in nursing-home residents and catheterised patients is treated; a man with urosepsis died with an obstructed kidney nobody scanned; and nitrofurantoin was given for pyelonephritis.", specialty: "Medicine / Microbiology / Leadership", hue: 55, level: 3, diff: 5, band: 7,
    badge: "Nitrofurantoin for the Bladder", diagnosis: "UTI prescribing and pathway failures",
    patient: "A hospital's UTI care", setting: "JDWNRH and district hospitals",
    vitals: { "Amoxicillin for cystitis": "most", "E. coli amoxicillin resistance": "~70%", "Asymptomatic bacteriuria treated": "common", "Missed obstruction": "1 death" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Failing antibiotics and missed obstruction drive resistance and deaths." },
    objectives: [
      { t: "Put patients in the right box", stages: [3] },
      { t: "Match drug to box and resistance", stages: [4, 5] },
      { t: "Urosepsis and special groups", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "box", t: "Treating bacteriuria or the wrong box." },
      { id: "drug", t: "Drugs that fail or misuse key drugs." }
    ],
    intro: "<p><b>A UTI pathway</b> built on amoxicillin despite 70% resistance, treating bacteria without symptoms.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The urosepsis death", a: "<b>Man with fever, low BP and a stone history; antibiotics given; no ultrasound; obstructed infected kidney found at autopsy.</b>", k: "key", min: 1, why: "Antibiotics can't clear pus under pressure; ultrasound early.", sec: "scenarios" },
        { t: "Prescribing pattern", a: "<b>Amoxicillin for most cystitis; ciprofloxacin for some; nitrofurantoin once for pyelonephritis.</b>", k: "key", min: 1, why: "Nitrofurantoin for the bladder, never for the kidney.", sec: "pearls" }
      ] },
      { type: "exam", q: "Ward round.", hint: "Each step takes about 1 minute.", items: [
        { t: "Who is on antibiotics?", a: "<b>Elderly and catheterised patients with cloudy or smelly urine but no symptoms.</b>", k: "key", min: 1, why: "Asymptomatic bacteriuria should not be treated.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Local E. coli resistance (JDWNRH)", tier: 1, tat: 60, a: "<b>Amoxicillin ~70%; third-generation cephalosporins ~16%; nitrofurantoin and gentamicin ~3–10%.</b>", k: "key", why: "Local data should drive first-line choices.", sec: "glance" }
      ] },
      { type: "choose", tag: "Box", q: "How are patients sorted?", sec: "glance",
        teach: "Cystitis (no fever); pyelonephritis (fever, rigors, flank pain); urosepsis (low BP, fast breathing, confusion); asymptomatic bacteriuria (don't treat except pregnancy or before urology procedures). Smelly or cloudy urine alone is not a UTI. A man with UTI needs a culture and a reason.",
        options: [
          { t: "Cystitis, pyelonephritis, urosepsis or bacteria without symptoms — and treat bacteriuria only in pregnancy or before urology procedures", ok: true, why: "The right box decides the right drug and avoids needless antibiotics.", ref: "uti-adult chapter" },
          { t: "Treat cloudy, smelly urine in older people", ok: false, harm: 15, pit: "box", why: "Not a UTI; causes C. difficile and resistance." },
          { t: "Treat bacteriuria in every catheterised patient", ok: false, harm: 15, pit: "box", why: "Bacteriuria is universal with catheters." },
          { t: "Treat men like women with 3 days and no culture", ok: false, harm: 10, pit: "box", why: "A man needs a culture and a reason." }
        ] },
      { type: "choose", tag: "Cystitis", q: "Simple cystitis in a woman. First line?", sec: "glance",
        teach: "Nitrofurantoin 100 mg MR twice daily, 5 days. STG gives amoxicillin or co-trimoxazole for 3 days; JDWNRH data show amoxicillin fails for most E. coli — this guide uses nitrofurantoin first and flags the difference. Not at eGFR under 45 or at term. Ciprofloxacin wastes a key drug.",
        options: [
          { t: "Nitrofurantoin 100 mg MR twice daily for 5 days, and flag the STG's amoxicillin choice against local resistance data", ok: true, why: "Low local resistance; the inconsistency is raised openly.", ref: "JDWNRH studies 2015–2024; uti-adult chapter" },
          { t: "Amoxicillin for 3 days", ok: false, harm: 15, pit: "drug", why: "Fails in most patients and drives resistance." },
          { t: "Ciprofloxacin for 7 days", ok: false, harm: 15, pit: "drug", why: "Wastes a key drug; tendon and nerve harm." },
          { t: "Nitrofurantoin 1,000 mg twice daily", ok: false, harm: 25, pit: "drug", why: "That is tenfold the 100 mg nitrofurantoin dose." }
        ] },
      { type: "choose", tag: "Pyelonephritis", q: "Pyelonephritis — plan?", sec: "glance",
        teach: "Culture first; one IV dose of ceftriaxone, then oral by culture for 7–10 days. Gentamicin kept in plan (check creatinine; single dose if unsure). Never nitrofurantoin for the kidney.",
        options: [
          { t: "Culture, one IV ceftriaxone dose, then oral by culture for 7–10 days (gentamicin with creatinine check where needed)", ok: true, why: "Covers the kidney with drugs that work locally.", ref: "uti-adult chapter" },
          { t: "Nitrofurantoin", ok: false, harm: 20, pit: "drug", why: "Doesn't reach the kidney." },
          { t: "Gentamicin daily without checking creatinine", ok: false, harm: 15, pit: "drug", why: "Unchecked gentamicin risks AKI and deafness." },
          { t: "No culture", ok: false, harm: 10, why: "Culture guides the oral switch." }
        ] },
      { type: "choose", tag: "Urosepsis", q: "Urosepsis with a stone history?", sec: "glance",
        teach: "Antibiotics within 1 hour, fluids, ultrasound to find obstruction. Infected obstructed kidney needs drainage.",
        options: [
          { t: "Antibiotics within an hour, fluids and an early ultrasound; drain an obstructed kidney", ok: true, why: "Missing obstruction causes death despite antibiotics.", ref: "uti-adult chapter" },
          { t: "Antibiotics alone and wait", ok: false, harm: 25, pit: "drug", why: "Antibiotics alone led to the death." },
          { t: "Ultrasound next week", ok: false, harm: 20, why: "Obstruction must be found early." },
          { t: "Oral antibiotics at home", ok: false, harm: 20, why: "Urosepsis needs admission and IV treatment." }
        ] },
      { type: "choose", tag: "Special", multi: true, q: "Special groups — select all.", sec: "scenarios",
        teach: "Pregnancy: screen and treat even without symptoms; nitrofurantoin (not at term) or cefalexin 7 days; pyelonephritis = admission. Diabetes: culture, 7 days, emphysematous pyelonephritis if very ill. Recurrent sterile pyuria: urine AFB and Xpert (GU TB). Warfarin: INR with co-trimoxazole, cipro, cefixime.",
        options: [
          { t: "Pregnancy: treat bacteriuria; nitrofurantoin (not at term) or cefalexin for 7 days", ok: true, why: "Prevents pyelonephritis and preterm birth.", ref: "uti-adult chapter" },
          { t: "Recurrent sterile pyuria: urine AFB and GeneXpert", ok: true, why: "Genitourinary TB is not rare in Bhutan.", ref: "uti-adult chapter" },
          { t: "Warfarin users on co-trimoxazole or ciprofloxacin: check INR", ok: true, why: "These interactions raise the INR.", ref: "uti-adult chapter" },
          { t: "Nitrofurantoin at term", ok: false, harm: 20, pit: "drug", why: "Causes neonatal haemolysis." }
        ] }
    ],
    debrief: `<ul><li>Right box: cystitis / pyelonephritis / urosepsis / <b>bacteriuria (don't treat except pregnancy, pre-urology)</b>.</li>
      <li>Cystitis: <b>nitrofurantoin 100 mg MR BD × 5 days</b> — amoxicillin fails ~70% (STG differs — flagged); no cipro.</li>
      <li>Pyelonephritis: culture, IV ceftriaxone, oral by culture 7–10 days; <b>never nitrofurantoin</b>.</li>
      <li>Urosepsis: antibiotics within 1 h + <b>early ultrasound</b>. Sterile pyuria → TB.</li></ul>`
  });

  /* ===================== 3. Malaria elimination ===================== */
  add({
    id: "hod-malaria-elimination-test-first-primaquine-dot-notify", chapter: "malaria-adult", chapterTitle: "Malaria — Adults",
    title: "Treated without a test", teaser: "Sarpang is Bhutan's last malaria focus. Your review: two fevers were treated with chloroquine without a test, a P. vivax patient got chloroquine but no primaquine and relapsed, a woman's dark urine on primaquine was missed, a patient with severe falciparum got oral tablets, and one case wasn't notified for a week. Nobody asks febrile patients where they've been.", specialty: "Public health / Medicine / Leadership", hue: 90, level: 3, diff: 5, band: 7,
    badge: "Where Have You Been?", diagnosis: "Malaria-elimination case management failures",
    patient: "A dzongkhag's malaria case management", setting: "Sarpang, southern Bhutan",
    vitals: { "Treated without test": "2", "Vivax without primaquine": "1 relapse", "Severe on oral drugs": "1", "Late notification": "1 week" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Each mismanaged case risks deaths and malaria returning to Bhutan." },
    objectives: [
      { t: "Suspect and confirm", stages: [3] },
      { t: "Treat by species", stages: [4, 5] },
      { t: "Severe malaria and programme rules", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "test", t: "Treating without a test or not asking travel." },
      { id: "pq", t: "Primaquine errors or oral drugs in severe malaria." }
    ],
    intro: "<p><b>Malaria treated without tests</b>, vivax without primaquine, severe cases on tablets.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The vivax relapse", a: "<b>Chloroquine 3 days; primaquine never given; relapsed after 2 months.</b>", k: "key", min: 1, why: "Primaquine clears liver hypnozoites and prevents relapse.", sec: "pearls" },
        { t: "The severe case", a: "<b>Falciparum, confused, jaundiced; given oral artemether–lumefantrine.</b>", k: "key", min: 1, why: "Oral treatment in severe malaria causes death.", sec: "pearls" }
      ] },
      { type: "exam", q: "Check BHUs.", hint: "Each step takes about 1 minute.", items: [
        { t: "Fever assessment", a: "<b>Travel history not asked; RDTs present but some fevers treated empirically.</b>", k: "key", min: 1, why: "Ask every febrile patient where they've been; confirm before treating.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Case profile", tier: 1, tat: 60, a: "<b>45% imported; 56% falciparum; transmission below 1,700 m, April–September.</b>", k: "key", why: "Shows where vigilance is needed.", sec: "glance" }
      ] },
      { type: "choose", tag: "Confirm", q: "Fever in Sarpang. Standard?", sec: "glance",
        teach: "Fever (>37.5 °C) without other cause in a resident of or traveller from a malaria area. Thick and thin film or RDT within 1 hour; every RDT-positive gets microscopy; negative but unwell → repeat in 12–24 h. Falling platelets with fever: test for dengue and malaria.",
        options: [
          { t: "Ask where they've been in the last month, and confirm with RDT or film within an hour before treating", ok: true, why: "Confirmation avoids missed diagnoses and keeps elimination data accurate.", ref: "National Malaria Guideline 6th ed 2024" },
          { t: "Treat fever with chloroquine empirically", ok: false, harm: 20, pit: "test", why: "Misses other causes and loses elimination data." },
          { t: "Negative RDT ends the work-up even if very unwell", ok: false, harm: 15, pit: "test", why: "Repeat film in 12–24 hours." },
          { t: "Test for malaria only if they travelled abroad", ok: false, harm: 15, pit: "test", why: "Southern Bhutan below 1,700 m still has foci." }
        ] },
      { type: "choose", tag: "Vivax", q: "P. vivax in a 60 kg man, G6PD normal.", sec: "glance",
        teach: "Chloroquine 3 days (10, 10, 5 mg/kg base) = 600, 600, 300 mg; primaquine 0.5 mg/kg daily for 7 days (6th edition: was 14) = 30 mg daily, with DOT. Primaquine not in pregnancy or G6PD deficiency.",
        options: [
          { t: "Chloroquine 600, 600, 300 mg base over 3 days, then primaquine 30 mg daily for 7 days by DOT", ok: true, why: "Chloroquine clears blood stages; primaquine prevents relapse.", ref: "National Malaria Guideline 6th ed 2024" },
          { t: "Chloroquine only", ok: false, harm: 20, pit: "pq", why: "Relapse and onward transmission." },
          { t: "Primaquine 300 mg daily", ok: false, harm: 25, pit: "pq", why: "That is tenfold the 30 mg primaquine dose." },
          { t: "Primaquine for 14 days as in the old guideline", ok: false, harm: 5, pit: "pq", why: "The 6th edition uses 7 days at 0.5 mg/kg." }
        ] },
      { type: "choose", tag: "Falciparum", multi: true, q: "Falciparum and primaquine safety — select all.", sec: "glance",
        teach: "Pf: AL 4 tablets at 0, 8, 24, 36, 48, 60 h + single primaquine 0.5 mg/kg day 0. Mixed: AL + 7-day primaquine. Dark urine on primaquine: stop, Hb, creatinine; transfuse if under 7. Vomits within 1 hour: repeat dose. Admit all confirmed cases 3 days.",
        options: [
          { t: "Artemether–lumefantrine 4 tablets at 0, 8, 24, 36, 48 and 60 hours plus single-dose primaquine", ok: true, why: "Full ACT course plus gametocyte clearance.", ref: "National Malaria Guideline 6th ed" },
          { t: "Dark urine on primaquine: stop it and check Hb and creatinine", ok: true, why: "Dark urine signals G6PD-related haemolysis.", ref: "malaria-adult chapter" },
          { t: "Repeat a dose vomited within an hour", ok: true, why: "Repeating ensures full treatment.", ref: "malaria-adult chapter" },
          { t: "Primaquine in pregnancy", ok: false, harm: 20, pit: "pq", why: "Causes haemolysis in the fetus." }
        ] },
      { type: "choose", tag: "Severe", q: "Severe falciparum in a 50 kg woman.", sec: "glance",
        teach: "Artesunate 2.4 mg/kg IV/IM (50 kg = 120 mg) at 0, 12, 24 h then daily, at least 24 h, then full AL. PHC: one IM dose and refer. IV quinine bolus or walking patient: fatal hypotension. Post-artesunate haemolysis: Hb day 7, 14, 28.",
        options: [
          { t: "Artesunate 120 mg (2.4 mg/kg) IV/IM at 0, 12 and 24 hours then daily, then a full AL course; Hb on days 7, 14 and 28", ok: true, why: "Parenteral artesunate saves lives in severe malaria.", ref: "WHO; National Malaria Guideline" },
          { t: "Oral AL", ok: false, harm: 25, pit: "pq", why: "Oral treatment in severe malaria causes death." },
          { t: "Artesunate 1,200 mg", ok: false, harm: 25, pit: "pq", why: "That is tenfold the 120 mg artesunate dose." },
          { t: "IV quinine bolus", ok: false, harm: 20, why: "Fatal hypotension; quinine must be infused." }
        ] },
      { type: "choose", tag: "Programme", q: "Programme rules?", sec: "glance",
        teach: "Admit all confirmed cases for 3 days; DOT for primaquine; follow-up smears; same-day notification; case investigation by VDCP. Recrudescence within 28 days: DHA–piperaquine; report.",
        options: [
          { t: "Admit 3 days, DOT primaquine, follow-up smears, notify the same day and support VDCP case investigation", ok: true, why: "Prevents reintroduction of malaria.", ref: "National Malaria Guideline 6th ed" },
          { t: "Notify at month end", ok: false, harm: 20, pit: "test", why: "A missed focus risks reintroduction." },
          { t: "Treat as outpatients", ok: false, harm: 15, why: "Admission ensures completion and observation." },
          { t: "No follow-up smears", ok: false, harm: 10, why: "Misses treatment failure." }
        ] }
    ],
    debrief: `<ul><li>Ask <b>"Where have you been?"</b>; RDT/film within 1 h <b>before treating</b>; negative but unwell → repeat.</li>
      <li>Vivax: chloroquine 10/10/5 mg/kg (60 kg = 600/600/300) + <b>primaquine 0.5 mg/kg × 7 days</b> (30 mg) DOT; G6PD, not pregnant.</li>
      <li>Falciparum: AL 6 doses + single primaquine; dark urine → stop PQ.</li>
      <li>Severe: <b>artesunate 2.4 mg/kg</b> (50 kg = 120 mg) 0/12/24 h, then AL. Admit 3 days; notify same day.</li></ul>`
  });

  /* ===================== 4. Hepatitis B in pregnancy ===================== */
  add({
    id: "hod-hbv-pregnancy-dna-28wk-tenofovir-birth-dose", chapter: "hepatitis-b-pregnancy", chapterTitle: "Hepatitis B in pregnancy",
    title: "The birth dose at day 3", teaser: "Your PMTCT review of hepatitis B: babies of HBsAg-positive mothers born at night got their vaccine on day 2–3; HBV DNA samples were sent at 36 weeks, too late for tenofovir; HBeAg was never used when DNA was unavailable; mothers were told to stop breastfeeding; and one stopped tenofovir postpartum and had a hepatitis flare.", specialty: "Obstetrics / Public health / Leadership", hue: 45, level: 3, diff: 5, band: 7,
    badge: "Birth Dose in the First Hours", diagnosis: "Hepatitis B mother-to-child transmission gaps",
    patient: "A hepatitis B PMTCT programme", setting: "Regional referral hospital",
    vitals: { "Birth dose delayed": "night births", "DNA sent at 36 weeks": "common", "Told not to breastfeed": "yes", "Postpartum flare": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Each delayed birth dose or missed tenofovir course risks a baby's chronic infection." },
    objectives: [
      { t: "Screen and risk-stratify", stages: [3, 4] },
      { t: "Protect the baby", stages: [5, 6] },
      { t: "After birth", stages: [7] }
    ],
    pitfalls: [
      { id: "late", t: "Late DNA testing or delayed birth dose." },
      { id: "advice", t: "Wrong breastfeeding or postpartum advice." }
    ],
    intro: "<p><b>Hepatitis B PMTCT gaps</b>: late birth doses, late DNA tests, wrong breastfeeding advice.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Why were birth doses late?", a: "<b>Vaccine given only during day clinics; night births waited 2–3 days.</b>", k: "key", min: 1, why: "A delayed birth dose allows transmission.", sec: "pearls" },
        { t: "DNA testing timing", a: "<b>Samples sent at 36 weeks; results after birth.</b>", k: "key", min: 1, why: "Send early so results are back by 28 weeks.", sec: "glance" }
      ] },
      { type: "exam", q: "Labour ward check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Vaccine storage", a: "<b>HepB vaccine kept in the EPI room, locked at night.</b>", k: "key", min: 1, why: "The vaccine must be available for every birth.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Screening coverage", tier: 1, tat: 60, a: "<b>HBsAg tested in 95%; DNA or HBeAg in 30% of positives.</b>", k: "key", why: "Risk stratification is the gap.", sec: "glance" }
      ] },
      { type: "choose", tag: "Screen", q: "Screening standard?", sec: "glance",
        teach: "HBsAg for all; HBV DNA (or HBeAg if DNA unavailable). DNA at the national lab — send early so results are back by 28 weeks. HBsAg+ at 34 weeks, no DNA: HBeAg; tenofovir if positive.",
        options: [
          { t: "HBsAg for all, and HBV DNA (or HBeAg) sent early so results are back by 28 weeks", ok: true, why: "Decides who needs tenofovir in time.", ref: "WHO 2020; hepatitis-b-pregnancy chapter" },
          { t: "Send DNA at 36 weeks", ok: false, harm: 15, pit: "late", why: "Too late for tenofovir from 28 weeks." },
          { t: "Without DNA, do nothing", ok: false, harm: 15, pit: "late", why: "Use HBeAg if DNA is unavailable." },
          { t: "Screen only high-risk women", ok: false, harm: 15, why: "HBsAg screening is for all women." }
        ] },
      { type: "choose", tag: "Tenofovir", q: "Who gets tenofovir?", sec: "glance",
        teach: "Mothers with HBV DNA ≥200,000 IU/mL (or HBeAg positive if DNA unavailable) take tenofovir from 28 weeks until at least birth (WHO 2020).",
        options: [
          { t: "HBV DNA 200,000 IU/mL or more (or HBeAg positive), from 28 weeks until at least birth", ok: true, why: "Lowers viral load and transmission.", ref: "WHO 2020" },
          { t: "All HBsAg-positive mothers from conception for life", ok: false, harm: 10, why: "Threshold-based; not all need it." },
          { t: "DNA 20,000 IU/mL", ok: false, harm: 10, why: "The threshold is 200,000 IU/mL." },
          { t: "Start at delivery", ok: false, harm: 15, pit: "late", why: "Too late to lower viral load." }
        ] },
      { type: "choose", tag: "Birth dose", q: "Birth dose standard?", sec: "glance",
        teach: "All infants get hepatitis B vaccine with a timely birth dose — within 24 hours, ideally first hours; HBIG where available. Home birth baby 3 days old: vaccine now.",
        options: [
          { t: "Vaccine within the first hours (under 24 h) for every baby, day or night, plus HBIG where available", ok: true, why: "Timely birth dose prevents most transmission.", ref: "WHO; Bhutan EPI" },
          { t: "Wait for the day clinic", ok: false, harm: 20, pit: "late", why: "Night births waited 2–3 days." },
          { t: "Home-born baby at 3 days: wait for 6-week vaccines", ok: false, harm: 20, pit: "late", why: "A late baby still gets the vaccine now." },
          { t: "Only babies of positive mothers", ok: false, harm: 10, why: "All infants get the birth dose." }
        ] },
      { type: "choose", tag: "Labour ward", multi: true, q: "System fixes — select all.", sec: "pearls",
        teach: "Delayed birth dose: transmission — first hours. Breastfeeding: continue. Mother stops tenofovir postpartum: ALT monitoring for flare.",
        options: [
          { t: "Keep hepatitis B vaccine on the labour ward cold chain, available 24 hours", ok: true, why: "Night births get the dose on time.", ref: "hepatitis-b-pregnancy chapter" },
          { t: "Encourage breastfeeding", ok: true, why: "Stopping breastfeeding is unnecessary.", ref: "WHO; hepatitis-b-pregnancy chapter" },
          { t: "ALT monitoring if tenofovir is stopped after birth", ok: true, why: "Flares can follow stopping.", ref: "hepatitis-b-pregnancy chapter" },
          { t: "Advise formula for HBsAg-positive mothers", ok: false, harm: 15, pit: "advice", why: "Breastfeeding is safe with vaccination." }
        ] },
      { type: "choose", tag: "Flare", q: "A mother stops tenofovir postpartum and becomes jaundiced.", sec: "scenarios",
        teach: "Mother stops tenofovir postpartum: ALT monitoring for flare (expert opinion).",
        options: [
          { t: "Check ALT and liver function, refer to hepatology, and plan monitoring for anyone stopping tenofovir", ok: true, why: "Stopping can cause hepatitis flares.", ref: "hepatitis-b-pregnancy chapter (expert opinion)" },
          { t: "Reassure — it's postpartum", ok: false, harm: 20, pit: "advice", why: "Jaundice may be a hepatitis flare." },
          { t: "Stop breastfeeding", ok: false, harm: 10, pit: "advice", why: "Not the issue; assess the liver." },
          { t: "No follow-up after delivery", ok: false, harm: 15, pit: "advice", why: "Without follow-up, flares are missed." }
        ] }
    ],
    debrief: `<ul><li>HBsAg for all; <b>DNA (or HBeAg) back by 28 weeks</b>.</li>
      <li><b>Tenofovir from 28 weeks</b> if DNA ≥200,000 IU/mL or HBeAg+.</li>
      <li><b>Birth dose within the first hours</b>, day or night; HBIG where available; vaccine on the labour ward.</li>
      <li>Breastfeed; ALT monitoring if tenofovir stops.</li></ul>`
  });

  /* ===================== 5. Typhoid ===================== */
  add({
    id: "hod-typhoid-culture-azithro-patience-perforation", chapter: "enteric-adult", chapterTitle: "Enteric (Typhoid) Fever — Adults",
    title: "Typhoid on a Widal test", teaser: "Your medical OPD diagnoses 'typhoid' on Widal tests weekly; a man treated for typhoid had scrub typhus; ciprofloxacin is first line despite 87–98% fluoroquinolone non-susceptibility in neighbouring countries; antibiotics are switched on day 2 when fever persists; and a woman in week 3 of typhoid was given diclofenac for fever and perforated.", specialty: "Medicine / Leadership", hue: 70, level: 3, diff: 5, band: 7,
    badge: "Not on a Widal Test", diagnosis: "Typhoid over-diagnosis and mismanagement",
    patient: "A medical OPD's typhoid care", setting: "District hospital, southern Bhutan",
    vitals: { "Widal-only diagnosis": "weekly", "Missed scrub typhus": "1", "Cipro first line": "yes", "NSAID perforation": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Wrong diagnoses and failing drugs cost lives and breed resistance." },
    objectives: [
      { t: "Diagnose properly", stages: [3, 4] },
      { t: "Treat with drugs that work", stages: [5, 6] },
      { t: "Watch for perforation", stages: [7] }
    ],
    pitfalls: [
      { id: "widal", t: "Widal diagnosis or missing co-infections." },
      { id: "drug", t: "Cipro without sensitivity, early switching or NSAIDs." }
    ],
    intro: "<p><b>Typhoid diagnosed on Widal</b>, treated with ciprofloxacin and NSAIDs.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The man who had scrub typhus", a: "<b>Widal positive; ciprofloxacin; worsened; eschar found on day 6.</b>", k: "key", min: 1, why: "Widal misleads; test for scrub typhus, malaria and dengue in the south.", sec: "pearls" },
        { t: "The perforation", a: "<b>Week 3; diclofenac for fever; sudden abdominal pain and distension.</b>", k: "key", min: 1, why: "NSAIDs raise bleeding and perforation risk.", sec: "pearls" }
      ] },
      { type: "exam", q: "Check the lab.", hint: "Each step takes about 1 minute.", items: [
        { t: "Tests ordered", a: "<b>Widal in nearly every fever; blood cultures rare.</b>", k: "key", min: 1, why: "Blood culture before antibiotics is the test.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Resistance", tier: 1, tat: 60, a: "<b>No Bhutanese S. Typhi data; neighbours report 87–98% fluoroquinolone non-susceptibility.</b>", k: "key", why: "Shapes first-line choice.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnostic standard?", sec: "glance",
        teach: "Blood culture before antibiotics (best in week 1). Widal alone cannot diagnose or exclude typhoid. Co-infection (malaria, scrub, dengue): test for all in the south. High WCC suggests perforation or another diagnosis.",
        options: [
          { t: "Blood culture before antibiotics, with malaria, scrub typhus and dengue tests in the south", ok: true, why: "Widal misleads; co-infections overlap.", ref: "enteric-adult chapter" },
          { t: "Widal titre decides", ok: false, harm: 15, pit: "widal", why: "Over-treats and misses other fevers." },
          { t: "Treat all fevers over 3 days as typhoid", ok: false, harm: 15, pit: "widal", why: "Misses malaria, dengue and scrub typhus." },
          { t: "Culture after 3 days of antibiotics", ok: false, harm: 10, pit: "widal", why: "Antibiotics sterilise the culture." }
        ] },
      { type: "choose", tag: "Drug", q: "Uncomplicated typhoid. First line?", sec: "glance",
        teach: "Azithromycin 1 g day 1, then 500 mg daily, 7 days. Ciprofloxacin only if sensitive. STG's antibiotic line is missing; the Bhutan Clinical Reference records ciprofloxacin — this guide uses azithromycin first given regional resistance (flagged). ECG before azithromycin/cipro if long QT.",
        options: [
          { t: "Azithromycin 1 g on day 1 then 500 mg daily for 7 days; ciprofloxacin only for proven sensitive isolates — flagging the difference from the reference app", ok: true, why: "Fluoroquinolone resistance is high in South Asia.", ref: "enteric-adult chapter" },
          { t: "Ciprofloxacin without sensitivity", ok: false, harm: 15, pit: "drug", why: "High failure rates in South Asia." },
          { t: "Azithromycin 10 g on day 1", ok: false, harm: 25, pit: "drug", why: "That is tenfold the 1 g azithromycin dose." },
          { t: "Amoxicillin", ok: false, harm: 10, why: "Not a recommended first-line choice here." }
        ] },
      { type: "choose", tag: "Severe", q: "Severe typhoid?", sec: "glance",
        teach: "Ceftriaxone 2 g IV daily; switch to oral when better; 10–14 days total.",
        options: [
          { t: "Ceftriaxone 2 g IV daily, switching to oral when better, 10–14 days in total", ok: true, why: "Effective against resistant strains.", ref: "enteric-adult chapter" },
          { t: "Oral ciprofloxacin at home", ok: false, harm: 20, pit: "drug", why: "Severe typhoid needs IV treatment and resistance-proof drugs." },
          { t: "Ceftriaxone for 3 days only", ok: false, harm: 15, pit: "drug", why: "Treatment runs 10–14 days in total." },
          { t: "Ceftriaxone 20 g", ok: false, harm: 25, pit: "drug", why: "That is tenfold the 2 g ceftriaxone dose." }
        ] },
      { type: "choose", tag: "Patience", q: "Fever still present on day 2 of azithromycin; patient stable.", sec: "glance",
        teach: "Fever takes 3–5 days to settle on the right drug — don't switch on day 2. Wait 5 days if stable.",
        options: [
          { t: "Continue — fever takes 3–5 days to fall on the right drug", ok: true, why: "A slow fall is expected, not failure.", ref: "enteric-adult chapter" },
          { t: "Switch to ciprofloxacin", ok: false, harm: 15, pit: "drug", why: "Switching causes confusion and resistance." },
          { t: "Add a third antibiotic", ok: false, harm: 15, pit: "drug", why: "A third antibiotic is unnecessary." },
          { t: "Add diclofenac for fever", ok: false, harm: 20, pit: "drug", why: "NSAIDs raise perforation risk." }
        ] },
      { type: "choose", tag: "Perforation", multi: true, q: "Weeks 2–3 safety — select all.", sec: "glance",
        teach: "Sudden abdominal pain, distension or melaena in week 2–3: perforation or bleeding — surgeon now. Examine abdomen daily in weeks 2–3. Paracetamol, not NSAIDs. Gallstones: consider cholecystectomy (carriage).",
        options: [
          { t: "Examine the abdomen every day in weeks 2–3", ok: true, why: "Catches perforation early.", ref: "enteric-adult chapter" },
          { t: "Sudden pain, distension or melaena: surgeon now", ok: true, why: "Perforation and bleeding need early surgery.", ref: "enteric-adult chapter" },
          { t: "Paracetamol for fever, not NSAIDs", ok: true, why: "NSAIDs raise bleeding and perforation risk.", ref: "enteric-adult chapter" },
          { t: "Diclofenac for fever", ok: false, harm: 20, pit: "drug", why: "This preceded the perforation." }
        ] }
    ],
    debrief: `<ul><li><b>Blood culture before antibiotics</b>; Widal can't diagnose or exclude; test for malaria, scrub, dengue in the south.</li>
      <li>Uncomplicated: <b>azithromycin 1 g then 500 mg × 7 days</b>; cipro only if sensitive (reference app differs — flagged).</li>
      <li>Severe: ceftriaxone 2 g daily, 10–14 days total. <b>Don't switch on day 2.</b></li>
      <li>Weeks 2–3: daily abdominal exam; paracetamol not NSAIDs; perforation → surgeon.</li></ul>`
  });
})();
