/* Clinical Quest cases, set 308 (18 Dec 2026): Consultant set 308: hantavirus, tularaemia, EoE, narcolepsy, osteonecrosis.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources.
   Points a chapter marks NOT VERIFIED are left out. Patient names are left out. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {

  };

  /* ===================== 1. Fever, low platelets, kidney injury: hantavirus is the last thought, not the first ===================== */
  add({
    id: "hanta-grainstore-aki-platelets", chapter: "hantavirus", chapterTitle: "Hantavirus infection (HFRS and HPS)",
    title: "The grain store and the kidneys", teaser: "A 40-year-old farmer cleared a rat-infested grain store, then developed fever, back pain, platelets of 40 and rising creatinine. Hantavirus fits — but in Bhutan the treatable look-alikes come first, the fluids can drown him, and the polyuric phase still kills after the worst seems over.", specialty: "Infectious Diseases / Nephrology", hue: 25, level: 3, diff: 5, band: 6,
    badge: "Treat the Look-alikes First", diagnosis: "Haemorrhagic fever with renal syndrome (hantavirus), confirmed by serology",
    patient: "Man, 40 years, 60 kg", setting: "Regional referral hospital, Gelephu",
    vitals: { Temp: "39.6 °C", BP: "96/60", Pulse: "88", Urine: "300 mL/day" }, start: 60, target: 136,
    decay: { grace: 131, every: 12, drop: 3, why: "Leak, kidney failure and bleeding progress by the hour." },
    objectives: [
      { t: "Recognise HFRS and cover the treatable look-alikes", stages: [3, 4] },
      { t: "Manage fluids, kidneys and shock safely", stages: [5, 6, 7] },
      { t: "Use ribavirin correctly and know its limits", stages: [8, 9] },
      { t: "Survive the polyuric phase and prevent spread", stages: [10, 11] }
    ],
    pitfalls: [
      { id: "no-doxy", t: "Missing leptospirosis or scrub typhus." },
      { id: "fluid-flood", t: "Aggressive fluid boluses in shock." },
      { id: "polyuria-relax", t: "Relaxing in the polyuric phase." },
      { id: "ribavirin-hps", t: "Ribavirin for HPS." }
    ],
    intro: "<p>A <b>40-year-old farmer</b> spent a day <b>clearing a rat-infested grain store</b> 2 weeks ago. For 5 days he has had <b>high fever, backache and abdominal pain</b>. Today <b>platelets are 40 × 10⁹/L</b>, <b>creatinine is rising</b> and his urine shows <b>protein 3+ and blood</b>.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Exposure", a: "<b>Swept dry rat droppings in a closed grain store</b>; also worked in wet paddy fields.", k: "key", min: 1, why: "Rodent excreta dust is the route; mud and water exposure points to leptospirosis.", sec: "overview" },
        { t: "Timeline of symptoms", a: "Sudden high fever, headache, backache, nausea; flushed face.", k: "key", min: 1, why: "Typical HFRS febrile phase.", sec: "presentation" },
        { t: "Eschar, red eyes, jaundice", a: "No eschar found by him; eyes red; no jaundice.", k: "key", min: 1, why: "Clues to scrub typhus and leptospirosis.", sec: "ddx" },
        { t: "Breathing and bleeding", a: "No breathlessness; a nosebleed yesterday.", k: "ok", min: 1, why: "Bleeding and lung leak signal severity.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Circulation and fluid status", a: "<b>BP 96/60; JVP not raised; chest clear.</b>", k: "key", min: 1, why: "Hypotensive phase; fluids must be careful.", sec: "presentation" },
        { t: "Skin, eschar search", a: "Petechiae on the chest; no eschar after a full skin search.", k: "key", min: 1, why: "Petechiae reflect low platelets; a careful eschar search is needed.", sec: "ddx" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "CBC, creatinine, electrolytes, urine", tier: 2, tat: 60, a: "<b>Platelets 40; Hct rising; creatinine 380 µmol/L; K 5.4; proteinuria, haematuria.</b>", k: "key", why: "Thrombocytopenia, haemoconcentration and AKI.", sec: "invest" },
        { t: "Malaria RDT, dengue NS1/IgM, scrub typhus and leptospira tests", tier: 2, tat: 60, a: "Malaria and dengue negative; scrub and leptospira pending.", k: "key", why: "The treatable look-alikes must be tested.", sec: "invest" },
        { t: "Hantavirus IgM/PCR via the Royal Centre for Disease Control", tier: 3, tat: 120, a: "<b>Hantavirus IgM positive (later).</b>", k: "key", why: "Definitive diagnosis needs a reference lab.", sec: "invest" },
        { t: "Viral culture", tier: 3, tat: 120, a: "Not done.", k: "harm", why: "Viral culture needs biosafety level 3 and is not routine.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the working diagnosis?", sec: "glance",
        teach: "Fever + low platelets + AKI with proteinuria and haematuria after rodent exposure = think HFRS. In Bhutan, leptospirosis, scrub typhus, dengue and malaria are far more likely — treat those while hantavirus serology is sent.",
        options: [
          { t: "Possible HFRS, but treat leptospirosis/scrub typhus until excluded", ok: true, why: "Hantavirus fits, but treatable look-alikes are commoner here.", ref: "Chapter" },
          { t: "Hantavirus certain: no other cover", ok: false, harm: 20, pit: "no-doxy", why: "Leptospirosis and scrub typhus could be missed." },
          { t: "Severe dengue", ok: false, harm: 10, why: "Dengue tests are negative and kidney injury is prominent." },
          { t: "Urinary tract infection", ok: false, harm: 15, why: "This does not explain platelets and the exposure." }
        ] },
      { type: "choose", tag: "Empirical", q: "What antimicrobial now, while tests are pending?", sec: "manage",
        teach: "Until other causes are excluded, give empirical doxycycline 100 mg BD — it covers leptospirosis and scrub typhus (Bhutan STG, NEML).",
        options: [
          { t: "Doxycycline 100 mg twice daily", ok: true, why: "Covers the commoner treatable look-alikes.", ref: "Bhutan STG" },
          { t: "Nothing: it is viral", ok: false, harm: 20, pit: "no-doxy", why: "Leptospirosis and scrub typhus would go untreated." },
          { t: "Doxycycline 1000 mg twice daily", ok: false, harm: 25, why: "This is a tenfold overdose." },
          { t: "Steroids", ok: false, harm: 15, why: "Steroids showed no benefit." }
        ] },
      { type: "choose", tag: "Fluids", q: "BP 90/58. How do you manage fluids?", sec: "manage",
        teach: "Capillary leak means over-filling causes pulmonary oedema: small balanced boluses, close monitoring, early vasopressors for shock rather than large volumes. HDU care.",
        options: [
          { t: "Small boluses with close monitoring; early vasopressor if shock persists", ok: true, why: "Leak turns large volumes into pulmonary oedema.", ref: "Chapter" },
          { t: "3 L fast to fill him up", ok: false, harm: 25, pit: "fluid-flood", why: "Large boluses cause pulmonary oedema." },
          { t: "Restrict all fluids", ok: false, harm: 20, why: "Hypotension still needs careful volume." },
          { t: "Furosemide to make urine", ok: false, harm: 15, why: "Diuretics worsen hypotension in the leak phase." }
        ] },
      { type: "choose", tag: "Kidney", multi: true, q: "Day 7: oliguric, K 6.4, breathless. Which mean dialysis? Select all that apply.", sec: "manage",
        teach: "Dialysis for fluid overload, hyperkalaemia, acidosis and uraemia. The oliguric phase carries the highest risk of death.",
        options: [
          { t: "Fluid overload with breathlessness", ok: true, why: "Overload is a dialysis indication.", ref: "Merck 2026" },
          { t: "Refractory hyperkalaemia", ok: true, why: "Hyperkalaemia is a dialysis indication." },
          { t: "Severe acidosis or uraemia", ok: true, why: "Both are dialysis indications." },
          { t: "Proteinuria 3+ alone", ok: false, harm: 10, why: "Proteinuria alone is not a dialysis indication." }
        ] },
      { type: "choose", tag: "Avoid", q: "He asks for diclofenac for the backache.", sec: "drugs",
        teach: "Avoid NSAIDs (kidney, bleeding) and routine steroids (no benefit). Use paracetamol.",
        options: [
          { t: "No NSAIDs: paracetamol instead", ok: true, why: "NSAIDs harm the kidneys and worsen bleeding.", ref: "Di Maria 2026" },
          { t: "Diclofenac injection", ok: false, harm: 20, why: "NSAIDs worsen AKI and bleeding." },
          { t: "Ibuprofen", ok: false, harm: 20, why: "Another NSAID with the same harms." },
          { t: "Prednisolone for pain", ok: false, harm: 15, why: "Steroids showed no benefit." }
        ] },
      { type: "choose", tag: "Ribavirin", q: "Ribavirin is not on the NEML. If obtained early, what is the Huggins loading dose for 60 kg?", sec: "drugs",
        teach: "IV ribavirin early in HFRS: loading 33 mg/kg, then 16 mg/kg every 6 h for 4 days, then 8 mg/kg every 8 h for 3 days. 33 × 60 = 1980 mg. Benefit only if started early; none for Puumala; teratogenic; causes haemolysis.",
        options: [
          { t: "1980 mg IV (33 mg/kg × 60 kg), then 960 mg every 6 h for 4 days", ok: true, why: "33 × 60 = 1980; 16 × 60 = 960.", ref: "Di Maria 2026" },
          { t: "19 800 mg IV", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "198 mg IV", ok: false, harm: 20, why: "This is a tenfold underdose." },
          { t: "Oral ribavirin 200 mg once", ok: false, harm: 15, why: "The regimen is IV and weight-based." }
        ] },
      { type: "choose", tag: "Haemolysis", q: "On ribavirin his Hb falls by 3 g/dL.", sec: "scenarios",
        teach: "Ribavirin causes haemolytic anaemia: reduce or stop; transfuse if needed. Ribavirin is ineffective in HPS and contraindicated in pregnancy.",
        options: [
          { t: "Ribavirin haemolysis: reduce or stop, transfuse if needed", ok: true, why: "Haemolysis is a known ribavirin effect.", ref: "Chapter" },
          { t: "Double the dose", ok: false, harm: 25, why: "A higher dose worsens ribavirin haemolysis." },
          { t: "Ignore it", ok: false, harm: 20, why: "A 3 g/dL fall needs action." },
          { t: "Switch to ribavirin for HPS-type cover", ok: false, harm: 15, pit: "ribavirin-hps", why: "Ribavirin does not help HPS." }
        ] },
      { type: "choose", tag: "Polyuria", q: "Day 12: he feels better; urine 6 L/day.", sec: "pearls",
        teach: "The polyuric phase can kill through volume and electrolyte loss: strict input/output, replace losses, check K, Na and Mg twice daily.",
        options: [
          { t: "Polyuric phase: strict input/output, replace losses, check K, Na and Mg twice daily", ok: true, why: "Deaths occur from volume and electrolyte loss.", ref: "Merck 2026" },
          { t: "He is better: discharge", ok: false, harm: 25, pit: "polyuria-relax", why: "The polyuric phase still kills." },
          { t: "Restrict fluids to stop the polyuria", ok: false, harm: 25, pit: "polyuria-relax", why: "This causes severe volume depletion." },
          { t: "Daily electrolytes only", ok: false, harm: 15, why: "Twice-daily checks are needed." }
        ] },
      { type: "choose", tag: "Prevention", q: "His brother will clean the store tomorrow.", sec: "pearls",
        teach: "Sweeping dry rodent droppings creates infectious aerosol: wet with bleach, then wipe, with gloves and mask. Notify surveillance and look for others exposed.",
        options: [
          { t: "Do not sweep dry: wet with bleach, wipe up with gloves and mask; notify surveillance", ok: true, why: "Dry sweeping aerosolises the virus.", ref: "Chapter" },
          { t: "Sweep quickly with the door open", ok: false, harm: 20, why: "Dry sweeping still creates aerosol." },
          { t: "Isolate the patient from family", ok: false, harm: 10, why: "Person-to-person spread occurs only with Andes virus." },
          { t: "Vaccinate the brother", ok: false, harm: 10, why: "No vaccine is available outside China and Korea." }
        ] }
    ],
    debrief: "<ul><li>Fever + platelets low + AKI with proteinuria/haematuria after rodent dust = HFRS — but treat leptospirosis/scrub typhus with doxycycline while serology goes via RCDC.</li><li>Leak: small boluses, early vasopressor; no NSAIDs or steroids; dialysis for overload, K, acidosis, uraemia.</li><li>Ribavirin (not NEML) only early in HFRS: 33 mg/kg load (60 kg = 1980 mg), then 16 mg/kg 6-hourly; haemolysis; not for HPS; not in pregnancy.</li><li>Polyuric phase kills: strict I/O, electrolytes twice daily.</li><li>Wet-clean droppings with bleach; notify.</li></ul>"
  });

  /* ===================== 2. Tularaemia in a returning hunter: warn the lab, pick the right drug ===================== */
  add({
    id: "tular-hunter-hare-ulcer-node", chapter: "tularaemia", chapterTitle: "Tularaemia (rabbit fever)",
    title: "The hare skinned in Kazakhstan", teaser: "A 46-year-old engineer returned from a hunting trip in Central Asia with fever, a hand ulcer and a painful node in his armpit. It looks like scrub typhus or plague — but the history says rabbit fever. Beta-lactams will fail, the laboratory is at risk, and a growing node on day 10 is not treatment failure.", specialty: "Infectious Diseases", hue: 95, level: 3, diff: 5, band: 6,
    badge: "Warn the Lab", diagnosis: "Ulceroglandular tularaemia (Francisella tularensis, holarctica)",
    patient: "Man, 46 years, 70 kg", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Temp: "39.8 °C", Pulse: "92", BP: "124/78", SpO2: "98%" }, start: 70, target: 136,
    decay: { grace: 131, every: 15, drop: 2, why: "Untreated tularaemia can spread to the bloodstream and lungs." },
    objectives: [
      { t: "Recognise tularaemia from exposure and pattern", stages: [3, 4] },
      { t: "Protect the laboratory and confirm the diagnosis", stages: [5, 6] },
      { t: "Choose the right antibiotic, dose and duration", stages: [7, 8] },
      { t: "Handle suppuration, relapse and exposures", stages: [9, 10, 11] }
    ],
    pitfalls: [
      { id: "no-lab-warning", t: "Not warning the laboratory." },
      { id: "beta-lactam", t: "Treating with beta-lactams." },
      { id: "suppuration-failure", t: "Calling node suppuration a treatment failure." },
      { id: "isolation", t: "Isolating the patient." }
    ],
    intro: "<p>A <b>46-year-old engineer</b> returned 4 days ago from a <b>hunting trip in Kazakhstan</b>, where he <b>skinned hares</b>. He now has <b>fever of 39.8 °C</b>, an <b>ulcer on his right index finger</b> and a <b>large, tender node in the right armpit</b>. A clinic started amoxicillin–clavulanate 2 days ago without improvement.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Exposure", a: "<b>Skinned hares with a cut finger; drank stream water; tick bites.</b>", k: "key", min: 1, why: "Handling hares and ticks are classic routes.", sec: "overview" },
        { t: "Onset", a: "<b>Sudden fever, chills, headache and drenching sweats 3 days after the hunt</b>; a papule became an ulcer.", k: "key", min: 1, why: "Incubation 1–10 days; papule then ulcer then nodes.", sec: "presentation" },
        { t: "Cough, breathlessness, eye or throat symptoms", a: "None.", k: "key", min: 1, why: "Pneumonic, oculoglandular and oropharyngeal forms change management.", sec: "presentation" },
        { t: "Cat scratch, fleas, dead rodents", a: "None.", k: "ok", min: 1, why: "Points away from cat-scratch disease and plague.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Finger and node", a: "<b>Punched-out ulcer on the finger; 4 cm tender axillary node.</b>", k: "key", min: 1, why: "Ulcer plus regional node is ulceroglandular tularaemia.", sec: "presentation" },
        { t: "Chest, spleen, skin", a: "Chest clear; spleen tip palpable; no eschar elsewhere.", k: "key", min: 1, why: "No pneumonic or typhoidal signs.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Warn the lab: request marked 'suspected tularaemia'", tier: 1, tat: 5, a: "Lab alerted; samples handled in a safety cabinet.", k: "key", why: "The organism infects laboratory staff.", sec: "invest" },
        { t: "Ulcer swab and node aspirate PCR; paired serology", tier: 3, tat: 120, a: "<b>PCR positive for F. tularensis</b>; serology rises 4-fold at 2 weeks.", k: "key", why: "PCR is rapid; paired serology confirms.", sec: "invest" },
        { t: "Blood culture, CBC, chest X-ray", tier: 2, tat: 60, a: "Cultures negative; neutrophilia; chest X-ray clear.", k: "key", why: "Baseline; cultures are often negative.", sec: "invest" },
        { t: "Scrub typhus and malaria tests", tier: 2, tat: 60, a: "Negative.", k: "ok", why: "Local look-alikes are excluded.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the most likely diagnosis?", sec: "glance",
        teach: "Sudden fever with a hand ulcer and big tender regional nodes after skinning a hare or a tick bite = ulceroglandular tularaemia, the commonest form. The Eurasian (holarctica) type occurs in Central Asia. No cases are recorded from Bhutan — this is a traveller's diagnosis.",
        options: [
          { t: "Ulceroglandular tularaemia", ok: true, why: "Hare skinning, a finger ulcer and an axillary node fit exactly.", ref: "Merck 2026" },
          { t: "Scrub typhus", ok: false, harm: 10, why: "No eschar and negative test; the exposure fits tularaemia." },
          { t: "Staphylococcal adenitis", ok: false, harm: 15, why: "No pus and no response to amoxicillin–clavulanate." },
          { t: "Cat-scratch disease", ok: false, harm: 10, why: "There was no cat exposure to suggest cat-scratch disease." }
        ] },
      { type: "choose", tag: "Failed drug", q: "Why did amoxicillin–clavulanate fail?", sec: "pearls",
        teach: "Treating with beta-lactams fails: F. tularensis is not covered. Use an aminoglycoside, a fluoroquinolone or a tetracycline.",
        options: [
          { t: "Beta-lactams do not cover Francisella", ok: true, why: "Aminoglycosides, quinolones or tetracyclines are needed.", ref: "Merck 2026" },
          { t: "The dose was too low: double it", ok: false, harm: 20, pit: "beta-lactam", why: "Beta-lactams do not work at any dose." },
          { t: "Switch to ceftriaxone", ok: false, harm: 20, pit: "beta-lactam", why: "Ceftriaxone is also a beta-lactam." },
          { t: "It is viral", ok: false, harm: 15, why: "This is a bacterial infection." }
        ] },
      { type: "choose", tag: "Lab", q: "Why must the lab be told before samples arrive?", sec: "invest",
        teach: "The organism is extremely infectious (10–50 organisms) and infects lab staff; culture needs BSL-3 and special media. Write 'suspected tularaemia' on the request. Samples go via the Royal Centre for Disease Control.",
        options: [
          { t: "Lab-acquired infection is a real risk; cultures need special handling", ok: true, why: "10–50 organisms can infect a staff member.", ref: "Merck 2026" },
          { t: "Not needed: routine handling is fine", ok: false, harm: 25, pit: "no-lab-warning", why: "Laboratory staff could be infected by 10–50 organisms." },
          { t: "Only if the culture grows", ok: false, harm: 20, pit: "no-lab-warning", why: "By then staff may already be exposed." },
          { t: "Send no samples at all", ok: false, harm: 10, why: "PCR and serology are needed for diagnosis." }
        ] },
      { type: "choose", tag: "Isolation", q: "The ward wants him in a single isolation room.", sec: "manage",
        teach: "Tularaemia does not spread person to person: standard precautions only — no isolation needed.",
        options: [
          { t: "Standard precautions only: no person-to-person spread", ok: true, why: "Isolation adds nothing and uses scarce rooms.", ref: "Merck 2026" },
          { t: "Strict airborne isolation", ok: false, harm: 10, pit: "isolation", why: "There is no person-to-person spread." },
          { t: "Prophylaxis for all ward contacts", ok: false, harm: 10, why: "Contacts are not at risk." },
          { t: "Quarantine his family", ok: false, harm: 10, pit: "isolation", why: "Family contact does not transmit it." }
        ] },
      { type: "choose", tag: "Drug", q: "He is mild–moderate, eating, no pneumonia. What treatment?", sec: "manage",
        teach: "Mild–moderate (ulceroglandular, glandular): ciprofloxacin 500 mg orally every 12 h for 10–14 days, or doxycycline 100 mg every 12 h for 14–21 days (bacteriostatic — more relapse with short courses). Severe: gentamicin 1.7 mg/kg every 8 h for 7–10 days.",
        options: [
          { t: "Ciprofloxacin 500 mg orally every 12 h for 10–14 days", ok: true, why: "Oral quinolone treats mild–moderate disease.", ref: "Merck 2026" },
          { t: "Doxycycline for 5 days", ok: false, harm: 20, why: "Short bacteriostatic courses relapse; 14–21 days is needed." },
          { t: "Ciprofloxacin 5000 mg every 12 h", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "Amoxicillin for 14 days", ok: false, harm: 20, pit: "beta-lactam", why: "Beta-lactams do not cover Francisella." }
        ] },
      { type: "choose", tag: "Severe dose", q: "If he became severe (typhoidal or pneumonic) at 70 kg, what gentamicin dose?", sec: "drugs",
        teach: "Gentamicin 1.7 mg/kg IV/IM every 8 h for 7–10 days (Merck), or 5 mg/kg/day in 2 doses (Di Spirito). 1.7 × 70 = 119 mg. Check creatinine and levels; hearing check.",
        options: [
          { t: "About 120 mg every 8 h (1.7 × 70 = 119), with levels and creatinine", ok: true, why: "1.7 mg/kg × 70 kg = 119 mg.", ref: "Merck 2026" },
          { t: "1190 mg every 8 h", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "12 mg every 8 h", ok: false, harm: 20, why: "This is a tenfold underdose." },
          { t: "Gentamicin orally", ok: false, harm: 20, why: "Gentamicin is not absorbed orally; it is IV/IM." }
        ] },
      { type: "choose", tag: "Day 10", q: "Day 10 of ciprofloxacin: fever gone, but the node is larger and fluctuant.", sec: "manage",
        teach: "Suppuration can occur despite effective antibiotics — drain fluctuant nodes; this is not treatment failure.",
        options: [
          { t: "Drain the node and continue ciprofloxacin: this is not failure", ok: true, why: "Suppuration occurs despite effective treatment.", ref: "Merck 2026" },
          { t: "Treatment failure: switch drugs", ok: false, harm: 15, pit: "suppuration-failure", why: "Fever has gone; the antibiotic is working." },
          { t: "Add a beta-lactam", ok: false, harm: 15, pit: "beta-lactam", why: "Beta-lactams do not help." },
          { t: "Excise the node urgently under GA", ok: false, harm: 10, why: "Simple drainage is enough." }
        ] },
      { type: "choose", tag: "Relapse", q: "A different patient relapses after doxycycline.", sec: "manage",
        teach: "Relapse occurs with all regimens, more after short or bacteriostatic courses — re-treat with an aminoglycoside.",
        options: [
          { t: "Re-treat with gentamicin", ok: true, why: "An aminoglycoside is used for relapse.", ref: "Merck 2026" },
          { t: "Repeat a short doxycycline course", ok: false, harm: 15, why: "Bacteriostatic short courses relapse." },
          { t: "Amoxicillin", ok: false, harm: 20, pit: "beta-lactam", why: "Beta-lactams do not cover Francisella." },
          { t: "No treatment needed", ok: false, harm: 20, why: "A relapse needs a full aminoglycoside course." }
        ] },
      { type: "choose", tag: "Lab accident", q: "A lab technician broke a plate growing the organism before the warning reached them.", sec: "populations",
        teach: "Laboratory exposure: doxycycline 100 mg or ciprofloxacin 500 mg twice daily for 14 days, started within 24 h.",
        options: [
          { t: "Doxycycline or ciprofloxacin twice daily for 14 days, started within 24 h", ok: true, why: "Post-exposure prophylaxis prevents infection.", ref: "Merck 2026" },
          { t: "Wait for symptoms", ok: false, harm: 20, why: "Prophylaxis should start within 24 hours." },
          { t: "Amoxicillin prophylaxis", ok: false, harm: 20, pit: "beta-lactam", why: "Beta-lactams do not cover Francisella." },
          { t: "Single dose of ciprofloxacin", ok: false, harm: 15, why: "Post-exposure prophylaxis is a 14-day course." }
        ] }
    ],
    debrief: "<ul><li>Fever + hand ulcer + big tender regional node after skinning hares or tick bites = ulceroglandular tularaemia (a traveller's diagnosis in Bhutan).</li><li>Warn the lab; PCR of ulcer/node, paired serology; samples via RCDC.</li><li>Beta-lactams fail. Mild: ciprofloxacin 500 mg 12-hourly 10–14 d or doxycycline 14–21 d. Severe: gentamicin 1.7 mg/kg 8-hourly (70 kg ≈ 120 mg) 7–10 d.</li><li>Standard precautions only. Suppurating node on effective therapy → drain, not failure. Relapse → aminoglycoside.</li><li>Lab exposure: doxycycline or ciprofloxacin × 14 d within 24 h.</li></ul>"
  });

  /* ===================== 3. EoE: the third food bolus, and a normal-looking oesophagus ===================== */
  add({
    id: "eoe-meat-stuck-young-man", chapter: "eosinophilic-oesophagitis", chapterTitle: "Eosinophilic Oesophagitis (EoE)",
    title: "Meat stuck for the third time", teaser: "A 22-year-old man with asthma arrives drooling, beef stuck for four hours — his third food bolus in two years. Each time the bolus was pushed down and he was sent home on reflux tablets. The consultant clears the airway risk, takes the biopsies nobody took, and finds a way to give swallowed steroids without a formulation on the NEML.", specialty: "Gastroenterology", hue: 330, level: 3, diff: 5, band: 6,
    badge: "Biopsy the Normal Oesophagus", diagnosis: "Eosinophilic oesophagitis presenting with recurrent food bolus impaction",
    patient: "Man, 22 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Pulse: "98", SpO2: "98%", BP: "128/80", Temp: "36.8 °C" }, start: 65, target: 135,
    decay: { grace: 130, every: 12, drop: 2, why: "A complete obstruction risks aspiration and perforation." },
    objectives: [
      { t: "Handle the impaction urgently and safely", stages: [3] },
      { t: "Make the diagnosis with biopsies", stages: [4, 5] },
      { t: "Choose induction therapy with NEML limits", stages: [6, 7] },
      { t: "Confirm remission and manage strictures", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "no-biopsy", t: "Not biopsying a normal-looking oesophagus." },
      { id: "inhale-steroid", t: "Inhaling the fluticasone instead of swallowing." },
      { id: "symptoms-only", t: "Treating only by symptoms." },
      { id: "aggressive-dilation", t: "Aggressive single-step dilation." }
    ],
    intro: "<p>A <b>22-year-old man</b> with <b>asthma and eczema</b> has had <b>beef stuck for 4 hours</b>. He is <b>drooling and cannot swallow saliva</b>. This is his <b>third food bolus</b> in 2 years; each time it was pushed down at endoscopy and he was discharged on omeprazole, without biopsies.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Can he swallow saliva?", a: "<b>No — drooling, spitting into a cup.</b>", k: "key", min: 1, why: "Inability to swallow saliva means urgent endoscopy.", sec: "manage" },
        { t: "Eating habits", a: "<b>Eats slowly, chews long, drinks water with every bite, avoids meat and bread.</b>", k: "key", min: 1, why: "These adaptive behaviours are typical of EoE.", sec: "presentation" },
        { t: "Atopy", a: "Asthma, eczema, hay fever.", k: "key", min: 1, why: "Atopy is common in EoE.", sec: "overview" },
        { t: "Weight loss, liquids dysphagia", a: "No weight loss; liquids fine.", k: "ok", min: 1, why: "Liquid dysphagia suggests achalasia; weight loss suggests cancer.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Airway and breathing", a: "<b>Protecting his airway; no stridor; chest clear.</b>", k: "key", min: 1, why: "Aspiration risk shapes the urgency.", sec: "manage" },
        { t: "Neck and chest for perforation", a: "No crepitus; no chest pain.", k: "key", min: 1, why: "Perforation is a complication.", sec: "complications" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Urgent upper endoscopy", tier: 3, tat: 60, a: "<b>Bolus removed. Rings, linear furrows and white exudates.</b>", k: "key", why: "Removes the bolus and shows EoE features.", sec: "invest" },
        { t: "Biopsies: proximal/mid and distal, separate pots", tier: 3, tat: 120, a: "<b>40 eosinophils per high-power field in both.</b>", k: "key", why: "≥15 eos/hpf is diagnostic.", sec: "invest" },
        { t: "Skin-prick allergy panel to guide diet", tier: 3, tat: 120, a: "Multiple positives.", k: "low", why: "Allergy tests add little: EoE is not IgE-mediated.", sec: "invest" },
        { t: "Barium swallow before endoscopy", tier: 2, tat: 60, a: "Delays endoscopy.", k: "harm", why: "Contrast before urgent endoscopy delays bolus removal and risks aspiration.", sec: "manage" }
      ] },
      { type: "choose", tag: "Bolus", q: "He cannot swallow saliva. What now?", sec: "manage",
        teach: "Food bolus impaction with inability to swallow saliva: urgent endoscopic removal; biopsy to confirm EoE.",
        options: [
          { t: "Urgent endoscopy to remove the bolus, with biopsies", ok: true, why: "Complete obstruction risks aspiration and perforation.", ref: "Merck 2026" },
          { t: "Fizzy drink and wait overnight", ok: false, harm: 25, why: "He cannot swallow saliva; delay risks aspiration." },
          { t: "Barium swallow first", ok: false, harm: 20, why: "Contrast delays treatment and risks aspiration." },
          { t: "Send home on omeprazole", ok: false, harm: 30, why: "An impacted bolus needs removal." }
        ] },
      { type: "choose", tag: "Biopsy", q: "Why was the diagnosis missed twice?", sec: "pearls",
        teach: "Not biopsying a normal-looking oesophagus misses EoE. Adults with a first food impaction should be biopsied. Biopsies from proximal/mid and distal oesophagus in separate pots.",
        options: [
          { t: "No biopsies were taken at the earlier endoscopies", ok: true, why: "EoE needs histology; the oesophagus can look normal.", ref: "Merck 2026" },
          { t: "EoE cannot be diagnosed at endoscopy", ok: false, harm: 10, why: "Biopsies at endoscopy are diagnostic." },
          { t: "Biopsies are unsafe after a bolus", ok: false, harm: 15, pit: "no-biopsy", why: "Biopsy at the time is recommended." },
          { t: "Only a barium swallow can show it", ok: false, harm: 10, why: "Histology is the diagnosis." }
        ] },
      { type: "choose", tag: "Diagnosis", q: "Biopsies show 40 eos/hpf in both levels. Diagnosis?", sec: "glance",
        teach: "EoE: ≥15 eosinophils per high-power field with oesophageal symptoms. GERD causes mainly distal eosinophils and responds to PPI.",
        options: [
          { t: "Eosinophilic oesophagitis", ok: true, why: "≥15 eos/hpf at both levels with dysphagia and impaction.", ref: "Merck 2026" },
          { t: "Simple reflux", ok: false, harm: 15, why: "Eosinophils at both levels and rings point to EoE." },
          { t: "Achalasia", ok: false, harm: 10, why: "Liquids are fine; histology shows EoE." },
          { t: "Oesophageal cancer", ok: false, harm: 10, why: "Young, no weight loss, histology shows eosinophils." }
        ] },
      { type: "choose", tag: "Induction", multi: true, q: "Which are valid induction options? Select all that apply.", sec: "manage",
        teach: "Induction (choose with the patient): PPI (omeprazole, NEML) for 8 weeks; swallowed topical steroid — budesonide 1–2 mg slurry after breakfast and dinner, or a fluticasone inhaler puffed into the mouth and swallowed, ≥8 weeks; elimination diet (6-food) with dietitian.",
        options: [
          { t: "Omeprazole for 8 weeks then re-biopsy", ok: true, why: "PPI is a first-line option and on the NEML.", ref: "Merck 2026" },
          { t: "Swallowed topical steroid for at least 8 weeks", ok: true, why: "Swallowed steroids treat oesophageal inflammation." },
          { t: "6-food elimination diet with a dietitian", ok: true, why: "Milk, eggs, nuts, wheat, soy and seafood removal works." },
          { t: "Diet guided by skin-prick tests alone", ok: false, harm: 10, why: "EoE is not IgE-mediated; tests mislead." }
        ] },
      { type: "choose", tag: "Steroid", q: "Swallowed budesonide is not on the NEML. He has a fluticasone inhaler for asthma.", sec: "glance",
        teach: "Puff a fluticasone or budesonide inhaler into the mouth and swallow — not inhaled, no spacer; nothing to eat or drink for 30 minutes. Watch for oesophageal candidiasis.",
        options: [
          { t: "Puff into the mouth and swallow (no spacer), nothing by mouth for 30 minutes", ok: true, why: "Swallowing coats the oesophagus.", ref: "Merck 2026" },
          { t: "Inhale it deeply with a spacer", ok: false, harm: 20, pit: "inhale-steroid", why: "Inhaled steroid does not reach the oesophagus." },
          { t: "Swallow it, then drink tea immediately", ok: false, harm: 10, why: "Drinking washes it away; wait 30 minutes." },
          { t: "Oral prednisolone long-term instead", ok: false, harm: 15, why: "Topical steroids are preferred." }
        ] },
      { type: "choose", tag: "Remission", q: "After 8 weeks he swallows well and wants to skip the repeat endoscopy.", sec: "followup",
        teach: "Repeat endoscopy with biopsies after 8–12 weeks of any new therapy to confirm histological remission. Treating only by symptoms allows silent fibrosis.",
        options: [
          { t: "Repeat endoscopy with biopsies at 8–12 weeks to confirm remission", ok: true, why: "Symptoms do not track inflammation reliably.", ref: "Merck 2026" },
          { t: "Symptoms are gone: no more tests", ok: false, harm: 20, pit: "symptoms-only", why: "Silent inflammation causes strictures." },
          { t: "Stop all treatment now", ok: false, harm: 15, why: "Effective therapy is often continued long term." },
          { t: "Barium swallow instead", ok: false, harm: 10, why: "Histology confirms remission." }
        ] },
      { type: "choose", tag: "Stricture", q: "A different patient has a narrow-calibre oesophagus with recurrent impaction despite treatment.", sec: "manage",
        teach: "Strictures: careful progressive balloon or bougie dilation, combined with continued anti-inflammatory therapy. Chest pain after dilation is common; perforation risk.",
        options: [
          { t: "Serial gradual dilation plus continued anti-inflammatory therapy", ok: true, why: "Gradual dilation limits perforation.", ref: "Merck 2026" },
          { t: "One large-diameter dilation to finish it", ok: false, harm: 25, pit: "aggressive-dilation", why: "Aggressive single-step dilation risks perforation." },
          { t: "Stop steroids once dilated", ok: false, harm: 15, why: "Inflammation must still be controlled." },
          { t: "Oesophagectomy", ok: false, harm: 30, why: "Grossly excessive for EoE strictures." }
        ] }
    ],
    debrief: "<ul><li>Young atopic man with food impaction = think EoE. Can't swallow saliva → urgent endoscopy, remove bolus, biopsy.</li><li>Biopsy even a normal-looking oesophagus: proximal/mid and distal, separate pots; ≥15 eos/hpf.</li><li>Induction: omeprazole 8 wk, swallowed steroid (inhaler puffed into mouth and swallowed — not inhaled; nothing by mouth 30 min), or 6-food diet. Skin tests don't guide diet.</li><li>Re-biopsy at 8–12 weeks; don't treat by symptoms alone.</li><li>Strictures: gradual dilation plus ongoing therapy.</li></ul>"
  });

  /* ===================== 4. Narcolepsy: the 'seizures' when she laughs ===================== */
  add({
    id: "narco-knees-buckle-laughing", chapter: "narcolepsy", chapterTitle: "Narcolepsy and Excessive Daytime Sleepiness",
    title: "Her knees buckle when she laughs", teaser: "A 19-year-old student falls asleep in lectures and on the bus, and her knees buckle when she laughs. She was started on sodium valproate for 'atonic seizures' and told she is lazy. The consultant recognises cataplexy, excludes the common causes of sleepiness, and plans tests that need referral abroad — and the driving and contraception conversations.", specialty: "Neurology / Sleep Medicine", hue: 260, level: 3, diff: 5, band: 6,
    badge: "Awake When She Falls", diagnosis: "Narcolepsy type 1 (with cataplexy)",
    patient: "Woman, 19 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { BP: "112/70", Pulse: "72", BMI: "22", Epworth: "19/24" }, start: 75, target: 74,
    decay: { grace: 69, every: 15, drop: 2, why: "Each month undiagnosed risks a crash and academic failure." },
    objectives: [
      { t: "Recognise cataplexy and narcolepsy", stages: [3, 4] },
      { t: "Exclude common causes and confirm properly", stages: [5, 6] },
      { t: "Treat with behaviour and available drugs", stages: [7, 8] },
      { t: "Address driving and contraception safety", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "epilepsy-label", t: "Labelling cataplexy as epilepsy or conversion." },
      { id: "no-psg", t: "Skipping overnight PSG before MSLT." },
      { id: "pill-modafinil", t: "Modafinil with the pill." },
      { id: "no-driving", t: "No driving advice." }
    ],
    intro: "<p>A <b>19-year-old student</b> falls asleep in lectures, on the bus and once <b>while eating</b>. For a year her <b>knees buckle when she laughs</b>; she sinks to the floor but <b>hears everything</b>. A clinic started <b>sodium valproate for atonic seizures</b>. Her teachers call her lazy. She plans to learn to drive.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "The attacks", a: "<b>Triggered by laughing or anger; knees buckle, jaw sags; fully aware; seconds long.</b>", k: "key", min: 1, why: "Emotion-triggered weakness with preserved awareness is cataplexy.", sec: "presentation" },
        { t: "Daytime sleepiness", a: "<b>Irresistible sleep daily for 18 months; short naps refresh her.</b>", k: "key", min: 1, why: "Daily EDS with refreshing naps is typical.", sec: "presentation" },
        { t: "Night sleep, snoring, hours", a: "8 hours; no snoring; vivid dreams; <b>sleep paralysis on waking</b>.", k: "key", min: 1, why: "Excludes insufficient sleep and OSA; REM intrusion features.", sec: "presentation" },
        { t: "Mood, drugs, alcohol", a: "Low mood from failing exams; no drugs.", k: "ok", min: 1, why: "Depression and drugs cause sleepiness.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Neurological examination", a: "Normal.", k: "key", min: 1, why: "Neurological signs would prompt brain imaging.", sec: "invest" },
        { t: "Thyroid, pallor, BMI", a: "Normal.", k: "ok", min: 1, why: "Medical causes of sleepiness.", sec: "ddx" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "TSH, FBC, glucose, renal, liver, calcium", tier: 2, tat: 60, a: "Normal.", k: "key", why: "Excludes medical causes.", sec: "invest" },
        { t: "Sleep diary for 2 weeks", tier: 1, tat: 10, a: "Regular 8-hour nights; daily daytime sleep episodes.", k: "key", why: "Excludes insufficient sleep before testing.", sec: "invest" },
        { t: "EEG", tier: 3, tat: 120, a: "Normal.", k: "ok", why: "Supports that the attacks are not seizures.", sec: "ddx" },
        { t: "MSLT alone, without overnight PSG", tier: 3, tat: 120, a: "Invalid.", k: "harm", why: "Overnight PSG must come first to exclude apnoea and validate the MSLT.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Attacks", q: "What are the knee-buckling attacks?", sec: "scenarios",
        teach: "Cataplexy: sudden weakness triggered by laughter, anger or fear — buckling knees, sagging jaw — with consciousness kept. Atonic seizures lack the emotional trigger and preserved awareness. Cataplexy = narcolepsy type 1.",
        options: [
          { t: "Cataplexy — narcolepsy type 1", ok: true, why: "Emotion-triggered weakness with full awareness.", ref: "Merck 2026" },
          { t: "Atonic seizures: continue valproate", ok: false, harm: 20, pit: "epilepsy-label", why: "Awareness and an emotional trigger point to cataplexy." },
          { t: "Functional (conversion) attacks", ok: false, harm: 20, pit: "epilepsy-label", why: "The pattern is classic cataplexy." },
          { t: "Syncope", ok: false, harm: 10, why: "There is no loss of consciousness." }
        ] },
      { type: "choose", tag: "Valproate", q: "What about the sodium valproate?", sec: "pearls",
        teach: "Labelling cataplexy as epilepsy means wrong drugs and no help. Valproate is also a major teratogen in a young woman.",
        options: [
          { t: "Taper and stop it: the diagnosis was wrong, and it is teratogenic", ok: true, why: "Wrong drug, plus pregnancy risk.", ref: "Epilepsy chapter (valproate in women)" },
          { t: "Increase the dose", ok: false, harm: 20, pit: "epilepsy-label", why: "The attacks are not seizures." },
          { t: "Add a second antiseizure drug", ok: false, harm: 20, pit: "epilepsy-label", why: "The attacks are cataplexy, not seizures, so more antiseizure drugs cannot help." },
          { t: "Keep it 'just in case'", ok: false, harm: 15, why: "Unneeded valproate harms a young woman." }
        ] },
      { type: "choose", tag: "Confirm", q: "How is narcolepsy confirmed? (Requires referral abroad.)", sec: "invest",
        teach: "Overnight polysomnography (excludes apnoea), then next-day MSLT: mean sleep latency ≤8 min and sleep-onset REM in ≥2 naps (or 1 nap plus overnight). Sleep diary 1–2 weeks first.",
        options: [
          { t: "Overnight polysomnography then next-day MSLT, after a sleep diary", ok: true, why: "PSG first validates the MSLT.", ref: "Merck 2026" },
          { t: "MSLT alone", ok: false, harm: 15, pit: "no-psg", why: "Overnight PSG must come first to exclude apnoea and validate the MSLT." },
          { t: "Brain MRI", ok: false, harm: 10, why: "Only if neurological signs are present." },
          { t: "Clinical diagnosis; no referral ever", ok: false, harm: 10, why: "Confirmation guides lifelong treatment." }
        ] },
      { type: "choose", tag: "Other causes", multi: true, q: "Before narcolepsy, which must be excluded in any sleepy patient? Select all that apply.", sec: "ddx",
        teach: "Exclude sleep deprivation/shift work, obstructive sleep apnoea, depression, sedating drugs/alcohol/cannabis, hypothyroidism, anaemia, metabolic disease and brain lesions.",
        options: [
          { t: "Insufficient sleep or shift work", ok: true, why: "The commonest cause of sleepiness.", ref: "Merck 2026" },
          { t: "Obstructive sleep apnoea", ok: true, why: "Snoring and apnoeas cause EDS." },
          { t: "Depression, sedating drugs or alcohol", ok: true, why: "All cause daytime sleepiness." },
          { t: "Migraine", ok: false, harm: 5, why: "Migraine is not a listed cause of daily sleepiness." }
        ] },
      { type: "choose", tag: "Behaviour", q: "What does everyone with narcolepsy need?", sec: "manage",
        teach: "Enough regular night sleep; short scheduled naps (<30 min, same time daily, usually afternoon); avoid cataplexy triggers where possible; school/work adjustments.",
        options: [
          { t: "Regular night sleep, short scheduled naps, school adjustments", ok: true, why: "Behavioural measures help everyone.", ref: "Merck 2026" },
          { t: "Avoid all naps", ok: false, harm: 10, why: "Short planned naps refresh." },
          { t: "Two-hour afternoon sleeps", ok: false, harm: 5, why: "Naps should be under 30 minutes." },
          { t: "Caffeine all night to study", ok: false, harm: 10, why: "Night sleep must be protected." }
        ] },
      { type: "choose", tag: "Drug", q: "Type 1 with frequent cataplexy. Modafinil, pitolisant and oxybate are not on the NEML.", sec: "drugs",
        teach: "Type 1: oxybate or pitolisant for cataplexy; add modafinil for persisting EDS. NEML has fluoxetine and venlafaxine (specialist), older second-line cataplexy options used if first-line fails or is unobtainable.",
        options: [
          { t: "Aim for pitolisant or oxybate (import); meanwhile venlafaxine or fluoxetine (NEML) for cataplexy as second line", ok: true, why: "First-line is unobtainable locally; NEML antidepressants are the fallback.", ref: "Merck 2026" },
          { t: "Increase valproate", ok: false, harm: 20, pit: "epilepsy-label", why: "Valproate does not treat cataplexy." },
          { t: "Methylphenidate first-line", ok: false, harm: 10, why: "Stimulants are third–fourth line." },
          { t: "No treatment: she will grow out of it", ok: false, harm: 15, why: "Narcolepsy is lifelong; she will not grow out of it." }
        ] },
      { type: "choose", tag: "Driving", q: "She plans to learn to drive next month.", sec: "pearls",
        teach: "Drivers have the highest injury risk. Advise not to drive until sleepiness is controlled; discuss at every visit.",
        options: [
          { t: "Advise no driving until sleepiness is controlled; revisit each visit", ok: true, why: "Sleep attacks at the wheel cause crashes.", ref: "Merck 2026" },
          { t: "Driving is fine if she drinks coffee", ok: false, harm: 25, pit: "no-driving", why: "Coffee does not prevent sleep attacks." },
          { t: "Say nothing about driving", ok: false, harm: 20, pit: "no-driving", why: "Without advice, sleep attacks at the wheel cause crashes." },
          { t: "Drive only at night", ok: false, harm: 20, pit: "no-driving", why: "Night driving is even riskier for a sleepy driver." }
        ] },
      { type: "choose", tag: "Contraception", q: "Later she obtains modafinil and is on the combined pill.", sec: "populations",
        teach: "Modafinil and pitolisant reduce oral contraceptive efficacy — use another method; modafinil is avoided in pregnancy.",
        options: [
          { t: "Switch to another contraceptive method; avoid pregnancy on modafinil", ok: true, why: "Modafinil makes the pill unreliable.", ref: "Merck 2026" },
          { t: "Continue the pill as before", ok: false, harm: 25, pit: "pill-modafinil", why: "Contraceptive failure risk." },
          { t: "Double the pill dose", ok: false, harm: 15, why: "Doubling the pill is not reliable; use a different method." },
          { t: "Stop contraception", ok: false, harm: 20, why: "Modafinil is avoided in pregnancy." }
        ] }
    ],
    debrief: "<ul><li>Daily irresistible sleepiness + knees buckling with laughter, fully aware = cataplexy = narcolepsy type 1 — not atonic seizures.</li><li>Stop wrongly prescribed valproate (teratogen).</li><li>Exclude short sleep, OSA, depression, drugs, medical causes. Sleep diary → overnight PSG → MSLT (abroad): MSL ≤8 min, ≥2 SOREMPs.</li><li>Regular sleep, short scheduled naps; pitolisant/oxybate (import) ± modafinil; NEML venlafaxine/fluoxetine second line for cataplexy.</li><li>No driving until controlled. Modafinil/pitolisant reduce the pill's efficacy.</li></ul>"
  });

  /* ===================== 5. Osteonecrosis: a normal X-ray and a hidden steroid history ===================== */
  add({
    id: "avn-steroid-groin-normal-xray", chapter: "osteonecrosis", chapterTitle: "Osteonecrosis (Avascular Necrosis)",
    title: "Groin pain, normal X-ray, 'pain pills'", teaser: "A 35-year-old man has a limp and right groin pain; his hip X-ray is normal and he has been told it is a muscle strain. Asked directly, he has been buying 'pain pills' from a pharmacy for a year — they are prednisolone. The consultant finds the window before the femoral head collapses, and looks at the other hip.", specialty: "Orthopaedics", hue: 180, level: 3, diff: 5, band: 6,
    badge: "Image Both Hips", diagnosis: "Bilateral femoral head osteonecrosis (pre-collapse) from unprescribed glucocorticoids",
    patient: "Man, 35 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { BP: "142/90", Pulse: "80", BMI: "29", Temp: "36.7 °C" }, start: 75, target: 134,
    decay: { grace: 129, every: 15, drop: 2, why: "Large weight-bearing infarcts collapse if untreated." },
    objectives: [
      { t: "Find the cause and see past a normal X-ray", stages: [3, 4] },
      { t: "Image both hips and stage", stages: [5, 6] },
      { t: "Choose joint-saving or replacement surgery correctly", stages: [7, 8] },
      { t: "Remove the cause and handle variants", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "normal-xray", t: "Accepting a normal X-ray." },
      { id: "one-hip", t: "Imaging only the painful hip." },
      { id: "no-exposure", t: "Not asking about steroids and alcohol." },
      { id: "cd-after-collapse", t: "Core decompression after collapse." }
    ],
    intro: "<p>A <b>35-year-old man</b> has had <b>right groin pain and a limp</b> for 3 months, worse on walking. His <b>hip X-ray is normal</b> and he was told it is a <b>muscle strain</b>. He looks round-faced. He takes <b>'pain pills' from a pharmacy</b> for back ache.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "What are the 'pain pills'?", a: "<b>Prednisolone 20–30 mg daily for about a year, bought without prescription.</b>", k: "key", min: 1, why: "Unprescribed steroids are a common, hidden cause.", sec: "glance" },
        { t: "Alcohol", a: "<b>About 4 drinks a day</b> for years.", k: "key", min: 1, why: "Heavy alcohol is the other leading nontraumatic cause.", sec: "populations" },
        { t: "Pain pattern", a: "<b>Dull groin ache into the thigh and buttock, worse weight bearing</b>; left hip fine.", k: "key", min: 1, why: "Typical hip osteonecrosis.", sec: "presentation" },
        { t: "Fever, trauma, sickle cell, HIV", a: "None known.", k: "ok", min: 1, why: "Infection and other risk factors.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Right hip", a: "<b>Painful reduced internal rotation; antalgic gait.</b>", k: "key", min: 1, why: "Hip pathology, not muscle strain.", sec: "presentation" },
        { t: "Cushingoid features, BP", a: "Moon face, striae; BP 142/90.", k: "ok", min: 1, why: "Supports chronic steroid exposure.", sec: "populations" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "MRI of both hips", tier: 3, tat: 120, a: "<b>Osteonecrosis of both femoral heads, no collapse; right lesion medium-large, left small.</b>", k: "key", why: "MRI is most sensitive; disease is bilateral in about 60%.", sec: "invest" },
        { t: "CBC, CRP", tier: 2, tat: 60, a: "Normal.", k: "key", why: "Excludes infection.", sec: "ddx" },
        { t: "HIV, lipids, liver tests, Hb electrophoresis", tier: 2, tat: 60, a: "Normal; mild fatty liver.", k: "ok", why: "Looks for other causes.", sec: "invest" },
        { t: "Repeat plain X-ray only in 6 months", tier: 2, tat: 30, a: "—", k: "harm", why: "Waiting for X-ray change lets the head collapse.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Normal X-ray", q: "The X-ray was normal. Why order an MRI?", sec: "invest",
        teach: "X-ray may be normal for months. MRI of both hips if the X-ray is normal and suspicion is high (risk factor + typical pain).",
        options: [
          { t: "X-ray is normal early; MRI detects pre-collapse osteonecrosis", ok: true, why: "Early diagnosis keeps joint-saving options open.", ref: "Merck 2026" },
          { t: "Not needed: normal X-ray excludes it", ok: false, harm: 25, pit: "normal-xray", why: "Early disease is invisible on X-ray." },
          { t: "Bone scan first", ok: false, harm: 10, why: "Bone scan only if MRI is unavailable." },
          { t: "Physiotherapy for strain", ok: false, harm: 20, pit: "normal-xray", why: "This is osteonecrosis, not a muscle strain." }
        ] },
      { type: "choose", tag: "Cause", q: "What caused this?", sec: "populations",
        teach: "Glucocorticoids (>20 mg/day for weeks–months, or >2000 mg cumulative) and heavy alcohol (>400 mL ethanol/week for >6 months) are the leading nontraumatic causes. Take an exposure history.",
        options: [
          { t: "Unprescribed prednisolone plus heavy alcohol", ok: true, why: "~25 mg/day for a year is about 9000 mg cumulative.", ref: "Merck 2026" },
          { t: "Idiopathic: no cause", ok: false, harm: 15, pit: "no-exposure", why: "Clear exposures were found." },
          { t: "Muscle strain", ok: false, harm: 20, why: "MRI shows osteonecrosis of both femoral heads." },
          { t: "Sickle cell disease", ok: false, harm: 10, why: "Not supported by history." }
        ] },
      { type: "choose", tag: "Both hips", q: "Why image the painless left hip?", sec: "pearls",
        teach: "Nontraumatic hip osteonecrosis is bilateral in about 60%. Imaging only the painful hip misses it.",
        options: [
          { t: "Nontraumatic disease is bilateral in about 60%", ok: true, why: "The left hip already shows a small lesion.", ref: "Merck 2026" },
          { t: "No need: it is painless", ok: false, harm: 20, pit: "one-hip", why: "Asymptomatic lesions can still collapse." },
          { t: "Only if the right hip needs surgery", ok: false, harm: 15, pit: "one-hip", why: "Both hips need assessment now." },
          { t: "To compare normal anatomy", ok: false, harm: 5, why: "It is to find bilateral disease." }
        ] },
      { type: "choose", tag: "Steroids", q: "How do you stop the prednisolone after a year of use?", sec: "manage",
        teach: "Remove or reduce the cause: lowest effective steroid dose, stop alcohol. After long use, the steroid must be tapered — abrupt stopping risks adrenal crisis.",
        options: [
          { t: "Taper gradually under supervision (adrenal suppression), and stop alcohol", ok: true, why: "Removes the cause without an adrenal crisis.", ref: "Adrenal insufficiency chapter" },
          { t: "Stop prednisolone today", ok: false, harm: 25, why: "Abrupt stopping after a year risks adrenal crisis." },
          { t: "Continue: he needs it for back pain", ok: false, harm: 20, pit: "no-exposure", why: "Continuing steroids keeps the cause of osteonecrosis going." },
          { t: "Switch to dexamethasone", ok: false, harm: 20, why: "Another steroid continues the harm." }
        ] },
      { type: "choose", tag: "Right hip", q: "Right hip: symptomatic, medium-large, no collapse.", sec: "manage",
        teach: "Before collapse, symptomatic or medium-to-large lesions: core decompression (± bone graft or marrow cells); protected weight bearing 4–6 weeks; satisfactory results in about 65%. Referral procedure. About 80% of large weight-bearing infarcts collapse untreated.",
        options: [
          { t: "Refer for core decompression (± graft) with protected weight bearing", ok: true, why: "Joint-saving surgery works best before collapse.", ref: "Merck 2026" },
          { t: "Total hip replacement now", ok: false, harm: 15, why: "Joint-saving surgery comes first before collapse." },
          { t: "Crutches alone and wait", ok: false, harm: 15, why: "Non-weight bearing alone has not improved outcome." },
          { t: "Bisphosphonate as the main treatment", ok: false, harm: 10, why: "Drug therapy is not routine." }
        ] },
      { type: "choose", tag: "Collapse", q: "Two years later the right head has collapsed with arthritis.", sec: "manage",
        teach: "After collapse/arthritis: total hip arthroplasty — most reliable pain relief (~95% satisfaction). Core decompression usually fails after collapse.",
        options: [
          { t: "Total hip replacement referral", ok: true, why: "Replacement reliably relieves pain after collapse.", ref: "Merck 2026" },
          { t: "Core decompression now", ok: false, harm: 20, pit: "cd-after-collapse", why: "It usually fails after collapse." },
          { t: "Steroid injection into the hip", ok: false, harm: 20, why: "Steroids caused the disease." },
          { t: "Bed rest", ok: false, harm: 15, why: "Keep walking; refer for arthroplasty." }
        ] },
      { type: "choose", tag: "Left hip", q: "What about the small, painless left lesion?", sec: "followup",
        teach: "Small, asymptomatic, non-weight-bearing lesions may heal without treatment. Repeat X-ray every few months; MRI if symptoms change. Review steroid and alcohol exposure at each visit.",
        options: [
          { t: "Observe with periodic X-rays, MRI if symptoms; keep off steroids and alcohol", ok: true, why: "Small asymptomatic lesions may heal.", ref: "Merck 2026" },
          { t: "Core decompression immediately", ok: false, harm: 10, why: "Small asymptomatic lesions can be observed." },
          { t: "Ignore it", ok: false, harm: 15, why: "A small lesion still needs follow-up imaging." },
          { t: "Prophylactic hip replacement", ok: false, harm: 25, why: "Replacing a painless, uncollapsed hip is grossly premature." }
        ] },
      { type: "choose", tag: "SONK", q: "A 70-year-old woman has sudden medial knee pain without trauma.", sec: "scenarios",
        teach: "SONK (insufficiency fracture) in older adults usually heals: analgesia, crutches, progressive weight bearing, physiotherapy.",
        options: [
          { t: "Think SONK: analgesia, crutches, staged weight bearing", ok: true, why: "SONK usually heals without surgery.", ref: "Merck 2026" },
          { t: "Knee replacement now", ok: false, harm: 20, why: "SONK usually heals without surgery." },
          { t: "Core decompression", ok: false, harm: 15, why: "Not the treatment for SONK." },
          { t: "Steroid injection", ok: false, harm: 15, why: "A steroid injection is not indicated for SONK." }
        ] }
    ],
    debrief: "<ul><li>Groin/buttock ache worse on weight bearing + risk factor = osteonecrosis until proven otherwise; X-ray is normal for months.</li><li>Ask directly about steroids (including pharmacy-bought) and alcohol.</li><li>MRI both hips — bilateral in about 60%.</li><li>Taper steroids (adrenal suppression), stop alcohol.</li><li>Pre-collapse symptomatic/large: core decompression ± graft. After collapse: total hip replacement. Small painless lesions: observe.</li><li>Older adult with sudden medial knee pain: SONK, usually heals.</li></ul>"
  });
})();
