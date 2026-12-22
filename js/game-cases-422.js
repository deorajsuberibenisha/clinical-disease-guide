/* Clinical Quest cases, set 422 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — respiratory services
   (batch 4, set 2). An asthma clinic prescribing salbutamol alone and aminophylline, an old-TB bronchiectasis clinic
   with 5-day antibiotics and no cultures, a flu season where oseltamivir waits for tests, a haemoptysis pathway that
   lies patients bleeding side up, and sleepy drivers with untreated sleep apnoea. Every finding, threshold and dose
   is taken from the named chapter (js/pages/<chapter>.js); the STG's aminophylline and oseltamivir's absence from
   the NEML are flagged. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Asthma ===================== */
  add({
    id: "hod-asthma-adult-no-saba-only-ics-formoterol-steroid-1h", chapter: "asthma-adult", chapterTitle: "Asthma — Adults",
    title: "Salbutamol only", teaser: "Your asthma clinic gives most adults a salbutamol inhaler alone. A 28-year-old who used it ten times a day died at home in an attack. In the ED, steroids are delayed, IV aminophylline is routine, a distressed asthmatic was sedated with diazepam, and antibiotics are given for every flare.", specialty: "Respiratory / Leadership", hue: 190, level: 3, diff: 5, band: 7,
    badge: "Never SABA Alone", diagnosis: "Adult asthma care failures",
    patient: "An adult asthma service", setting: "Regional referral hospital",
    vitals: { "SABA-only": "most", "Asthma death": "1", "Routine aminophylline": "yes", "Sedated asthmatic": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "SABA-only treatment raises severe attacks and deaths." },
    objectives: [
      { t: "Long-term control", stages: [3, 4] },
      { t: "Acute attack", stages: [5, 6] },
      { t: "Avoid harms", stages: [7] }
    ],
    pitfalls: [
      { id: "saba", t: "Reliever alone or ignoring technique." },
      { id: "acute", t: "Delayed steroids, sedation or routine aminophylline." }
    ],
    intro: "<p><b>An asthma death</b> on salbutamol alone; aminophylline and sedation in the ED.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The death", a: "<b>Salbutamol only; using it 10 times a day; no preventer or action plan.</b>", k: "key", min: 1, why: "A reliever alone leaves inflammation untreated and raises the risk of death.", sec: "pearls" },
        { t: "The sedated patient", a: "<b>Agitated in an attack; diazepam given; respiratory arrest.</b>", k: "key", min: 1, why: "Sedation plus silent chest means respiratory arrest.", sec: "pearls" }
      ] },
      { type: "exam", q: "Clinic check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Technique", a: "<b>Most patients can't use their inhaler; no spacers; no action plans.</b>", k: "key", min: 1, why: "Check technique every visit; give every patient a written plan.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Reliever use", tier: 1, tat: 60, a: "<b>Many using salbutamol several times a week.</b>", k: "key", why: "More than twice a week means uncontrolled.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Control", q: "Long-term treatment standard?", sec: "glance",
        teach: "GINA 2026: never SABA-only; even mild asthma uses as-needed low-dose ICS–formoterol (or ICS whenever salbutamol is taken). Step 3: SMART; Step 4: medium-dose SMART; Step 5: refer. Reliever use more than twice a week = uncontrolled.",
        options: [
          { t: "ICS-containing treatment for everyone — as-needed ICS–formoterol at steps 1–2, maintenance-and-reliever at steps 3–4", ok: true, why: "Treats the inflammation that causes severe attacks.", ref: "GINA 2026; asthma-adult chapter" },
          { t: "Salbutamol alone for mild asthma", ok: false, harm: 20, pit: "saba", why: "SABA-only raises severe attacks and death." },
          { t: "Step up without checking technique", ok: false, harm: 10, pit: "saba", why: "Poor technique is the commonest cause of poor control." },
          { t: "Oral salbutamol tablets", ok: false, harm: 10, pit: "saba", why: "Inhaled ICS-based therapy is first line." }
        ] },
      { type: "choose", tag: "Review", multi: true, q: "At every review — select all.", sec: "glance",
        teach: "Check technique every visit (spacer fixes much); written action plan; ask reliever frequency; check adherence before stepping up.",
        options: [
          { t: "Watch inhaler technique and offer a spacer", ok: true, why: "Most patients use inhalers wrongly.", ref: "asthma-adult chapter" },
          { t: "Ask how often the reliever is used", ok: true, why: "More than twice a week means uncontrolled.", ref: "asthma-adult chapter" },
          { t: "Give a written action plan", ok: true, why: "Patients act early in attacks.", ref: "asthma-adult chapter" },
          { t: "Routine chest X-ray at every visit", ok: false, harm: 5, why: "Unnecessary radiation and false reassurance." }
        ] },
      { type: "choose", tag: "Acute", q: "Acute severe asthma in the ED.", sec: "glance",
        teach: "Salbutamol 4–10 puffs via spacer every 20 min, oxygen to SpO₂ 93–95%, prednisolone 40–50 mg within the first hour; add ipratropium; IV magnesium if not responding. STG uses IV hydrocortisone and aminophylline for life-threatening attacks; GINA does not recommend routine aminophylline — flag.",
        options: [
          { t: "Salbutamol by spacer every 20 minutes, oxygen to 93–95%, prednisolone 40–50 mg within the hour, ipratropium, and IV magnesium if not improving", ok: true, why: "Early steroids prevent relapse and admission.", ref: "GINA 2026; asthma-adult chapter" },
          { t: "Routine IV aminophylline as the STG suggests", ok: false, harm: 15, pit: "acute", why: "More toxicity with no benefit over standard care." },
          { t: "Prednisolone 400–500 mg", ok: false, harm: 25, pit: "acute", why: "That is tenfold the 40–50 mg dose." },
          { t: "Steroids only after three nebulisers", ok: false, harm: 15, pit: "acute", why: "Delay prolongs the attack." }
        ] },
      { type: "choose", tag: "Danger", q: "Drowsy, silent chest, bradycardia.", sec: "glance",
        teach: "Life-threatening: drowsy, silent chest, cyanosis, bradycardia. ICU: repeated bronchodilators, IV magnesium, IV steroid; ventilate early if exhausted — don't sedate outside ICU. Not improving: recheck diagnosis (pneumothorax, anaphylaxis, heart failure).",
        options: [
          { t: "Life-threatening asthma — ICU, IV magnesium and early ventilation, never sedation outside ICU", ok: true, why: "A silent chest is a pre-arrest sign.", ref: "asthma-adult chapter" },
          { t: "Diazepam for agitation", ok: false, harm: 25, pit: "acute", why: "Sedation plus silent chest causes arrest." },
          { t: "Silent chest means improvement", ok: false, harm: 25, pit: "acute", why: "It means too little air movement." },
          { t: "Wait and reassess in an hour", ok: false, harm: 20, pit: "acute", why: "Respiratory arrest may come first." }
        ] },
      { type: "choose", tag: "Antibiotics", q: "Antibiotics and X-rays in flares?", sec: "pearls",
        teach: "Antibiotics only for likely bacterial infection (flares usually viral). X-ray only for doubt or non-response (pneumothorax).",
        options: [
          { t: "Antibiotics only for likely bacterial infection; X-ray only if diagnosis is in doubt or not responding", ok: true, why: "Most asthma flares are viral.", ref: "asthma-adult chapter" },
          { t: "Antibiotics for every flare", ok: false, harm: 10, pit: "saba", why: "Pointless exposure; flares are usually viral." },
          { t: "Never X-ray even with one-sided chest pain", ok: false, harm: 15, pit: "acute", why: "Pneumothorax must be excluded." },
          { t: "Routine X-ray for every flare", ok: false, harm: 5, why: "Routine X-rays give unnecessary radiation." }
        ] }
    ],
    debrief: `<ul><li><b>Never SABA-only</b> — ICS–formoterol as needed (steps 1–2), SMART (3–4); refer at 5.</li>
      <li>Technique, spacer, reliever frequency, written plan every visit.</li>
      <li>Attack: salbutamol every 20 min, O₂ 93–95%, <b>prednisolone 40–50 mg within 1 h</b>, ipratropium, IV magnesium; no routine aminophylline (STG differs — flagged).</li>
      <li>Silent chest/drowsy → ICU; <b>never sedate</b>.</li></ul>`
  });

  /* ===================== 2. Bronchiectasis ===================== */
  add({
    id: "hod-bronchiectasis-post-tb-culture-14d-xpert-clearance", chapter: "bronchiectasis-adult", chapterTitle: "Bronchiectasis — adults",
    title: "Five days for a cup of sputum", teaser: "Your chest clinic sees many 'cured' TB patients who cough a cup of sputum every morning. Flares get 5 days of amoxicillin without a sputum culture; a man with new fever and weight loss was called a 'bronchiectasis flare' — it was TB relapse; azithromycin was started long-term without an NTM culture; and nobody teaches airway clearance.", specialty: "Respiratory / TB / Leadership", hue: 170, level: 3, diff: 5, band: 7,
    badge: "Culture Every Flare", diagnosis: "Bronchiectasis care failures",
    patient: "A post-TB chest clinic", setting: "Regional referral hospital",
    vitals: { "Culture before antibiotics": "rarely", "Flare course": "5 days", "TB relapse missed": "1", "Airway clearance taught": "never" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Short courses relapse and missed TB spreads." },
    objectives: [
      { t: "Diagnose and exclude TB", stages: [3, 4] },
      { t: "Daily care and flares", stages: [5, 6] },
      { t: "Frequent exacerbators", stages: [7] }
    ],
    pitfalls: [
      { id: "tb", t: "Missing TB or NTM." },
      { id: "flare", t: "Short courses, no culture or no airway clearance." }
    ],
    intro: "<p><b>A post-TB chest clinic</b> with short courses, no cultures and a missed TB relapse.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The missed relapse", a: "<b>Old TB; new fever, weight loss; called a flare; Xpert never sent.</b>", k: "key", min: 1, why: "Sputum AFB/Xpert before calling it a flare.", sec: "scenarios" },
        { t: "Flare treatment", a: "<b>5 days of amoxicillin without sputum culture.</b>", k: "key", min: 1, why: "Culture first; 14 days unless mild.", sec: "pearls" }
      ] },
      { type: "exam", q: "Clinic check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Daily care", a: "<b>No physiotherapy or postural drainage teaching; patients still near wood smoke.</b>", k: "key", min: 1, why: "Airway clearance is the cheapest, most effective daily treatment.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Long-term azithromycin", tier: 1, tat: 60, a: "<b>Started without NTM culture in several patients.</b>", k: "key", why: "Risks macrolide-resistant NTM.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Confirming bronchiectasis?", sec: "glance",
        teach: "Suspect: cough with sputum most days, repeated chest infections, haemoptysis, coarse crackles — especially after TB, measles, severe pneumonia. CXR then thin-section CT when stable. STG: refer all new cases for diagnosis.",
        options: [
          { t: "Chest X-ray then thin-section CT when stable, referring new cases as the STG asks", ok: true, why: "CT confirms the diagnosis.", ref: "STG §3.7; BTS" },
          { t: "Label all old-TB coughs as bronchiectasis without imaging", ok: false, harm: 10, pit: "tb", why: "TB relapse and NTM are missed." },
          { t: "Spirometry alone", ok: false, harm: 5, why: "Doesn't confirm bronchiectasis." },
          { t: "Bronchoscopy for everyone", ok: false, harm: 5, why: "CT is the diagnostic test." }
        ] },
      { type: "choose", tag: "TB", q: "Old TB, new fever and weight loss.", sec: "scenarios",
        teach: "Sputum AFB/GeneXpert and culture before calling it a flare. Old TB cavity and bronchiectatic lung look alike on X-ray. Calling every flare bronchiectasis misses TB relapse or NTM.",
        options: [
          { t: "Sputum Xpert, AFB and mycobacterial culture before treating as a flare", ok: true, why: "TB relapse and NTM look like bronchiectasis.", ref: "bronchiectasis-adult chapter" },
          { t: "Amoxicillin for 5 days", ok: false, harm: 20, pit: "tb", why: "Short amoxicillin missed the TB relapse." },
          { t: "Restart TB treatment without testing", ok: false, harm: 15, pit: "tb", why: "Prove TB before restarting treatment." },
          { t: "X-ray alone decides", ok: false, harm: 15, pit: "tb", why: "Old cavities and bronchiectasis look alike." }
        ] },
      { type: "choose", tag: "Daily", multi: true, q: "Daily care — select all.", sec: "glance",
        teach: "Airway clearance taught by physio (or postural drainage twice a day), exercise, stop smoking, vaccines. STG: postural drainage twice daily.",
        options: [
          { t: "Airway clearance or postural drainage twice a day, taught and checked", ok: true, why: "The cheapest, most effective daily treatment.", ref: "STG §3.7; BTS" },
          { t: "Exercise, no smoke and vaccines", ok: true, why: "These measures reduce flares.", ref: "bronchiectasis-adult chapter" },
          { t: "Check technique at every visit", ok: true, why: "Clearance only works if done well.", ref: "bronchiectasis-adult chapter" },
          { t: "Rest and avoid exercise", ok: false, harm: 10, pit: "flare", why: "Exercise helps clearance." }
        ] },
      { type: "choose", tag: "Flare", q: "More and greener sputum for 4 days, SpO₂ 95%.", sec: "glance",
        teach: "Sputum culture, then amoxicillin (or last effective) for 14 days unless mild; always 14 days for Pseudomonas. First Pseudomonas, worse: ciprofloxacin 500–750 mg BD for 2 weeks and repeat culture. STG: amoxicillin 500 mg TDS or co-trimoxazole 7–10 days.",
        options: [
          { t: "Sputum culture first, then amoxicillin for 14 days (ciprofloxacin 500–750 mg twice daily for 2 weeks if Pseudomonas)", ok: true, why: "Short courses relapse; culture guides later choices.", ref: "BTS; bronchiectasis-adult chapter" },
          { t: "5 days without culture", ok: false, harm: 15, pit: "flare", why: "Relapse and blind future choices." },
          { t: "Ciprofloxacin 5,000 mg twice daily", ok: false, harm: 25, pit: "flare", why: "That is tenfold the dose." },
          { t: "Antibiotics only if hospitalised", ok: false, harm: 10, pit: "flare", why: "Flares need prompt treatment." }
        ] },
      { type: "choose", tag: "Frequent", q: "Four admissions this year despite good physiotherapy.", sec: "scenarios",
        teach: "Refer: long-term macrolide (after a negative NTM culture) or inhaled antibiotic if chronic Pseudomonas. 200 mL fresh blood: emergency — airway, oxygen, IV, TXA, refer for embolisation.",
        options: [
          { t: "Refer for long-term macrolide after a negative NTM culture, or inhaled antibiotics for chronic Pseudomonas", ok: true, why: "Prevents macrolide-resistant NTM.", ref: "bronchiectasis-adult chapter" },
          { t: "Azithromycin without NTM culture", ok: false, harm: 15, pit: "tb", why: "Risks macrolide-resistant NTM." },
          { t: "Nothing more can be done", ok: false, harm: 10, pit: "flare", why: "Prophylaxis reduces exacerbations." },
          { t: "Continuous oral steroids", ok: false, harm: 15, why: "Not a treatment for bronchiectasis." }
        ] }
    ],
    debrief: `<ul><li>CXR then CT; refer new cases; <b>Xpert/AFB/culture before calling it a flare</b> in old TB.</li>
      <li>Daily airway clearance (postural drainage twice daily), exercise, no smoke, vaccines.</li>
      <li>Flare: <b>sputum culture first, then 14 days</b>; Pseudomonas → ciprofloxacin 500–750 mg BD × 2 weeks.</li>
      <li>Frequent flares: macrolide only after a negative NTM culture.</li></ul>`
  });

  /* ===================== 3. Influenza ===================== */
  add({
    id: "hod-influenza-season-oseltamivir-empirical-vaccine-groups", chapter: "influenza", chapterTitle: "Influenza (Seasonal Flu)",
    title: "Waiting for the flu test", teaser: "In a flu season, your hospital's pregnant women and elderly patients with severe illness waited days for test results before oseltamivir — and many were refused it after 48 hours. Two died. Health workers aren't vaccinated, rapid antigen negatives were taken as excluding flu, and a febrile child was given aspirin.", specialty: "Infectious diseases / Public health / Leadership", hue: 200, level: 3, diff: 5, band: 7,
    badge: "Treat Flu Without Waiting", diagnosis: "Influenza season failures",
    patient: "A hospital's flu season response", setting: "Regional referral hospital",
    vitals: { "Oseltamivir delayed for tests": "routine", "Refused after 48 h": "yes", Deaths: "2", "Staff vaccinated": "20%" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Every day of delay in severe flu raises deaths." },
    objectives: [
      { t: "Treat early", stages: [3, 4] },
      { t: "Test properly", stages: [5] },
      { t: "Prevent", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "wait", t: "Waiting for tests or withholding after 48 hours." },
      { id: "prev", t: "Missing vaccination or unsafe drugs." }
    ],
    intro: "<p><b>A flu season</b> where oseltamivir waited for tests and was refused after 48 hours.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The deaths", a: "<b>Pregnant woman day 3 and admitted 70-year-old day 5; oseltamivir withheld pending tests and 'after 48 hours'.</b>", k: "key", min: 1, why: "Treat high-risk and hospitalised patients empirically, even after 48 h.", sec: "glance" },
        { t: "The febrile child", a: "<b>Given aspirin at home.</b>", k: "key", min: 1, why: "Aspirin in children risks Reye syndrome.", sec: "pearls" }
      ] },
      { type: "exam", q: "Check supply.", hint: "Each step takes about 1 minute.", items: [
        { t: "Oseltamivir", a: "<b>Not on NEML; supplied through the programme and referral hospitals.</b>", k: "key", min: 1, why: "Plan supply for severe cases.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Vaccination coverage", tier: 1, tat: 60, a: "<b>Low coverage in health workers and pregnant women.</b>", k: "key", why: "EPI gives seasonal vaccine to these groups.", sec: "glance" }
      ] },
      { type: "choose", tag: "Treat", q: "Pregnant woman with flu symptoms on day 3.", sec: "scenarios",
        teach: "Hospitalised, seriously ill or high risk: start oseltamivir 75 mg twice daily × 5 days as soon as flu is suspected — don't wait for a test or withhold after 48 h. High risk: under 5, 65+, pregnancy, chronic disease, immunosuppression.",
        options: [
          { t: "Oseltamivir 75 mg twice daily for 5 days now, without waiting for a test", ok: true, why: "Pregnancy is high risk; benefit continues beyond 48 hours.", ref: "CDC; influenza chapter" },
          { t: "Wait for PCR", ok: false, harm: 20, pit: "wait", why: "Delay in high-risk patients costs lives." },
          { t: "Too late after 48 hours", ok: false, harm: 20, pit: "wait", why: "Benefit persists in high-risk and admitted patients." },
          { t: "Oseltamivir 750 mg twice daily", ok: false, harm: 25, pit: "wait", why: "That is tenfold the 75 mg dose." }
        ] },
      { type: "choose", tag: "Admitted", multi: true, q: "Hospital policy — select all.", sec: "glance",
        teach: "Treat hospitalised patients even after 48 h. Fever returns on day 6 with productive cough: secondary bacterial pneumonia — X-ray, antibiotics. Paracetamol, not aspirin, for children.",
        options: [
          { t: "Oseltamivir for every admitted patient with suspected flu, whatever the day of illness", ok: true, why: "Benefit is seen even after 48 hours.", ref: "CDC" },
          { t: "Returning fever with productive cough: X-ray and antibiotics for secondary pneumonia", ok: true, why: "Bacterial pneumonia follows flu.", ref: "influenza chapter" },
          { t: "Paracetamol, never aspirin, for febrile children", ok: true, why: "Aspirin causes Reye syndrome.", ref: "influenza chapter" },
          { t: "Aspirin for children's fever", ok: false, harm: 20, pit: "prev", why: "Aspirin in children risks Reye syndrome." }
        ] },
      { type: "choose", tag: "Test", q: "Rapid antigen negative, typical illness during an outbreak.", sec: "scenarios",
        teach: "RT-PCR or rapid molecular; rapid antigen misses cases — a negative doesn't exclude flu; treat if high risk.",
        options: [
          { t: "A negative rapid antigen doesn't exclude flu — treat if high risk and use PCR where available", ok: true, why: "Antigen tests miss many cases.", ref: "Merck; influenza chapter" },
          { t: "Negative antigen excludes flu", ok: false, harm: 15, pit: "wait", why: "Antigen tests miss many flu cases." },
          { t: "Repeat antigen daily before treating", ok: false, harm: 15, pit: "wait", why: "Repeating antigen tests delays treatment." },
          { t: "Antibiotics instead", ok: false, harm: 10, why: "Flu is viral; antibiotics don't help." }
        ] },
      { type: "choose", tag: "Vaccine", q: "Who gets the seasonal vaccine in Bhutan?", sec: "glance",
        teach: "EPI: pregnant women, health workers, chronic heart, lung, liver, kidney disease, cancer, active TB, diabetes on treatment, HIV, 65+, children 6–23 months (under 9: two doses 4 weeks apart first season).",
        options: [
          { t: "Pregnant women, health workers, people with chronic disease or HIV, those 65+, and children 6–23 months (two doses in their first season)", ok: true, why: "These groups are at highest risk.", ref: "Bhutan EPI" },
          { t: "Only the elderly", ok: false, harm: 10, pit: "prev", why: "Misses pregnant women and health workers." },
          { t: "Health workers don't need it", ok: false, harm: 15, pit: "prev", why: "They protect patients and themselves." },
          { t: "One dose for all children in their first season", ok: false, harm: 5, pit: "prev", why: "Under 9 needs two doses the first season." }
        ] },
      { type: "choose", tag: "Supply", q: "Oseltamivir isn't on the NEML.", sec: "glance",
        teach: "Supply for severe cases through the programme or referral hospitals; no STG section.",
        options: [
          { t: "Pre-position oseltamivir for severe and high-risk cases through the programme before the season, and flag the NEML gap", ok: true, why: "Delays in supply cost lives in severe flu.", ref: "influenza chapter" },
          { t: "Treat no one since it isn't listed", ok: false, harm: 20, pit: "wait", why: "Severe flu cases still need it." },
          { t: "Give it to every cough", ok: false, harm: 10, why: "Reserve for high-risk and severe illness." },
          { t: "Wait to order until deaths occur", ok: false, harm: 20, pit: "wait", why: "Ordering after deaths is too late." }
        ] }
    ],
    debrief: `<ul><li>High-risk/admitted: <b>oseltamivir 75 mg BD × 5 days at once</b> — no waiting for tests, even after 48 h.</li>
      <li>Negative rapid antigen doesn't exclude flu; returning fever → bacterial pneumonia.</li>
      <li>EPI vaccine: pregnant women, health workers, chronic disease, 65+, children 6–23 months.</li>
      <li>Paracetamol not aspirin in children; pre-position oseltamivir (not on NEML — flagged).</li></ul>`
  });

  /* ===================== 4. Haemoptysis ===================== */
  add({
    id: "hod-haemoptysis-side-down-xpert-ct-aspergilloma", chapter: "haemoptysis-adult", chapterTitle: "Haemoptysis (Coughing Blood): Approach",
    title: "Bleeding side up", teaser: "A man with massive haemoptysis from an old TB cavity was laid bleeding side up during transfer and drowned in blood. Your review also finds blood-streaked sputum in TB contacts called bronchitis, TB drugs restarted for bleeding from an aspergilloma, and a heavy smoker with a normal X-ray never investigated — he had a central lung cancer.", specialty: "Respiratory / Emergency / Leadership", hue: 0, level: 3, diff: 5, band: 7,
    badge: "Bleeding Lung Lowest", diagnosis: "Haemoptysis care failures",
    patient: "A hospital's haemoptysis pathway", setting: "District and referral hospitals",
    vitals: { "Bleeding side up": "1 death", "TB contacts not tested": "common", "TB drugs for aspergilloma": "1", "Missed cancer": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Massive haemoptysis kills by drowning the good lung." },
    objectives: [
      { t: "Is it lung, and how much?", stages: [3] },
      { t: "Massive bleeding", stages: [4, 5] },
      { t: "Find the cause", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "massive", t: "Wrong position or no airway plan." },
      { id: "cause", t: "Missing TB, aspergilloma or cancer." }
    ],
    intro: "<p><b>A massive haemoptysis death</b> with the bleeding side up during transfer.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The transfer death", a: "<b>Old right TB cavity; massive bleed; laid on his left side; no suction in the ambulance.</b>", k: "key", min: 1, why: "Bleeding side down protects the good lung.", sec: "pearls" },
        { t: "The aspergilloma", a: "<b>Repeated small bleeds after TB cure; TB drugs restarted without proof.</b>", k: "key", min: 1, why: "Think aspergilloma or bronchiectasis — CT, serology.", sec: "scenarios" }
      ] },
      { type: "exam", q: "Ambulance check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Equipment", a: "<b>No portable suction; no airway kit.</b>", k: "key", min: 1, why: "Escort with suction and airway kit.", sec: "scenarios" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Causes in Bhutan", tier: 1, tat: 60, a: "<b>TB, old cavities, bronchiectasis, pneumonia/abscess, cancer, mitral stenosis, PE.</b>", k: "key", why: "Shapes investigation.", sec: "glance" }
      ] },
      { type: "choose", tag: "Source", q: "Is it from the lung, and how much?", sec: "glance",
        teach: "Frothy, bright red, with cough = lung; dark, coffee-ground with vomiting = stomach; nosebleed trickling back = pseudo-haemoptysis. Streaks / cupfuls / massive (over 200 mL in 24 h, or any amount with breathing difficulty or low BP). Examine nose and mouth.",
        options: [
          { t: "Frothy bright red with cough is lung; examine nose and mouth; massive means over 200 mL a day or any amount with breathlessness or low BP", ok: true, why: "Source and amount decide urgency.", ref: "Merck; haemoptysis-adult chapter" },
          { t: "Coffee-ground vomit is haemoptysis", ok: false, harm: 10, pit: "cause", why: "That is upper GI bleeding." },
          { t: "Massive only if over 1 litre", ok: false, harm: 15, pit: "massive", why: "Any amount causing breathing difficulty is massive." },
          { t: "Skip the nose examination", ok: false, harm: 5, pit: "cause", why: "Nosebleeds cause pseudo-haemoptysis." }
        ] },
      { type: "choose", tag: "Massive", q: "Massive bleeding at a district hospital.", sec: "glance",
        teach: "Bleeding side down, oxygen, suction, IV access, cross-match, reverse anticoagulants, tranexamic acid, urgent referral; escort with suction and airway kit. Lying bleeding side up floods the good lung. Embolisation not routinely available — may need referral abroad after stabilisation.",
        options: [
          { t: "Bleeding side down, oxygen, suction, IV tranexamic acid, cross-match and transfer with suction and airway kit", ok: true, why: "Protects the good lung from drowning.", ref: "haemoptysis-adult chapter" },
          { t: "Lie the bleeding side up", ok: false, harm: 25, pit: "massive", why: "Blood floods the good lung." },
          { t: "Transfer without suction", ok: false, harm: 20, pit: "massive", why: "Airway can't be cleared en route." },
          { t: "Sit flat on the back", ok: false, harm: 15, pit: "massive", why: "Doesn't protect the good lung." }
        ] },
      { type: "choose", tag: "Small bleeds", multi: true, q: "Non-massive haemoptysis — select all.", sec: "glance",
        teach: "Treat the cause; nebulised tranexamic acid 500 mg TDS stopped bleeding faster in a trial. Every patient with cough and haemoptysis is presumptive TB — sputum Xpert. CXR, FBC, platelets, clotting.",
        options: [
          { t: "Sputum Xpert for every patient with cough and haemoptysis", ok: true, why: "Each such patient is presumptive TB.", ref: "Bhutan TB guideline" },
          { t: "Chest X-ray, FBC, platelets and clotting", ok: true, why: "These are the first-line tests.", ref: "haemoptysis-adult chapter" },
          { t: "Nebulised tranexamic acid 500 mg three times daily while treating the cause", ok: true, why: "Stopped bleeding faster in a trial.", ref: "haemoptysis-adult chapter" },
          { t: "Blood-streaked sputum in a TB contact is just bronchitis", ok: false, harm: 15, pit: "cause", why: "Calling it bronchitis misses TB." }
        ] },
      { type: "choose", tag: "After TB", q: "Repeated small bleeds after TB cure.", sec: "scenarios",
        teach: "Think aspergilloma or bronchiectasis — CT, Aspergillus serology; don't restart TB drugs without proof of TB.",
        options: [
          { t: "CT and Aspergillus serology; restart TB drugs only with proof of TB", ok: true, why: "Aspergillomas in old cavities bleed.", ref: "haemoptysis-adult chapter" },
          { t: "Restart TB treatment", ok: false, harm: 15, pit: "cause", why: "Restarting TB drugs treats the wrong diagnosis." },
          { t: "Reassure — old TB scars", ok: false, harm: 15, pit: "cause", why: "Aspergilloma can bleed massively." },
          { t: "Antibiotics only", ok: false, harm: 10, pit: "cause", why: "Antibiotics alone miss an aspergilloma." }
        ] },
      { type: "choose", tag: "Smoker", q: "Smoker of 50, Xpert negative, weight loss, normal X-ray.", sec: "scenarios",
        teach: "CT and bronchoscopy for cancer; normal X-ray doesn't exclude central cancer. Bleeding with haematuria and kidney failure: pulmonary–renal syndrome — urgent referral.",
        options: [
          { t: "CT and bronchoscopy for possible cancer despite the normal X-ray", ok: true, why: "Central cancers can hide on X-ray.", ref: "haemoptysis-adult chapter" },
          { t: "Normal X-ray — no further tests", ok: false, harm: 20, pit: "cause", why: "Stopping at a normal X-ray misses central cancer." },
          { t: "Treat as TB without proof", ok: false, harm: 15, pit: "cause", why: "Xpert is negative; investigate for cancer." },
          { t: "Review in a year", ok: false, harm: 20, pit: "cause", why: "Waiting lets the cancer progress." }
        ] }
    ],
    debrief: `<ul><li>Frothy red with cough = lung; check nose and mouth; massive = >200 mL/day or any amount with distress.</li>
      <li>Massive: <b>bleeding side down</b>, O₂, suction, IV TXA, blood, transfer with suction.</li>
      <li>Every cough + haemoptysis → <b>Xpert</b>; nebulised TXA 500 mg TDS for small bleeds.</li>
      <li>After TB: think aspergilloma (CT, serology); smoker with normal X-ray → CT and bronchoscopy.</li></ul>`
  });

  /* ===================== 5. OSA ===================== */
  add({
    id: "hod-osa-drivers-stop-bang-oximetry-cpap-ohs", chapter: "osa-adult", chapterTitle: "Obstructive Sleep Apnoea — Adults",
    title: "The sleepy bus driver", teaser: "A bus driver fell asleep at the wheel on a mountain road; he had years of loud snoring and witnessed apnoeas. Your clinics use the Epworth score alone, gave a snorer diazepam for 'insomnia', missed obesity hypoventilation in a woman with SpO₂ 90% and oedema, and CPAP users give up because of dry noses.", specialty: "Respiratory / Occupational health / Leadership", hue: 240, level: 3, diff: 5, band: 7,
    badge: "Stop Driving Until Treated", diagnosis: "Sleep apnoea service failures",
    patient: "A sleep apnoea service", setting: "JDWNRH",
    vitals: { "Driver crash": "1", "Epworth only": "routine", "Sedatives for snorers": "yes", "OHS missed": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Untreated OSA causes crashes and respiratory failure." },
    objectives: [
      { t: "Suspect and assess", stages: [3, 4] },
      { t: "Confirm and treat", stages: [5, 6] },
      { t: "Driving and OHS", stages: [7] }
    ],
    pitfalls: [
      { id: "assess", t: "Epworth alone or sedatives in snorers." },
      { id: "danger", t: "Missing OHS or letting sleepy drivers drive." }
    ],
    intro: "<p><b>A sleepy driver crash</b> and an OSA service relying on Epworth alone.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The driver", a: "<b>Loud snoring, witnessed apnoeas, sleepy at the wheel; never referred.</b>", k: "key", min: 1, why: "Sleepy drivers stop driving until treated.", sec: "scenarios" },
        { t: "The diazepam", a: "<b>Snorer with unrefreshing sleep given diazepam for insomnia.</b>", k: "key", min: 1, why: "Sedatives worsen apnoea — ask about snoring.", sec: "pearls" }
      ] },
      { type: "exam", q: "Clinic check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Assessment", a: "<b>Epworth score alone decides referral.</b>", k: "key", min: 1, why: "Epworth alone misses non-sleepy OSA.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Access", tier: 1, tat: 60, a: "<b>Sleep studies and CPAP limited; overnight oximetry available.</b>", k: "key", why: "Oximetry can support diagnosis.", sec: "glance" }
      ] },
      { type: "choose", tag: "Suspect", q: "When to suspect OSA?", sec: "glance",
        teach: "≥2 of: snoring, witnessed apnoeas, unrefreshing sleep, waking headache, sleepiness, nocturia, choking, fragmented sleep, poor memory. Epworth ± STOP-Bang; never Epworth alone.",
        options: [
          { t: "Two or more features such as snoring, witnessed apnoeas, unrefreshing sleep or morning headache — assessed with STOP-Bang and Epworth together", ok: true, why: "Epworth alone misses non-sleepy OSA.", ref: "NICE NG202" },
          { t: "Epworth score alone", ok: false, harm: 10, pit: "assess", why: "Epworth alone misses non-sleepy OSA." },
          { t: "Only if obese", ok: false, harm: 10, pit: "assess", why: "OSA occurs at any weight." },
          { t: "Snoring is harmless", ok: false, harm: 10, pit: "assess", why: "Snoring is a key feature of OSA." }
        ] },
      { type: "choose", tag: "Insomnia", q: "A snorer asks for sleeping tablets.", sec: "pearls",
        teach: "Sedatives for 'insomnia' in a snorer worsen apnoea — ask about snoring/apnoeas.",
        options: [
          { t: "Ask about snoring and apnoeas and assess for OSA — no sedatives", ok: true, why: "Hypnotic sedatives worsen apnoea.", ref: "osa-adult chapter" },
          { t: "Diazepam at night", ok: false, harm: 20, pit: "assess", why: "Diazepam worsens sleep apnoea." },
          { t: "Zolpidem", ok: false, harm: 15, pit: "assess", why: "Hypnotic sedatives worsen apnoea." },
          { t: "Alcohol before bed", ok: false, harm: 15, pit: "assess", why: "Alcohol worsens airway collapse." }
        ] },
      { type: "choose", tag: "Confirm", q: "Confirming and grading OSA?", sec: "glance",
        teach: "Home respiratory polygraphy; overnight oximetry if unavailable (interpret with care at altitude). AHI: mild 5–<15, moderate 15–<30, severe ≥30.",
        options: [
          { t: "Home polygraphy, or overnight oximetry where unavailable (interpreted carefully at altitude), graded by AHI", ok: true, why: "Confirms and grades severity.", ref: "osa-adult chapter" },
          { t: "Diagnose by symptoms alone", ok: false, harm: 5, pit: "assess", why: "A study confirms and grades it." },
          { t: "Oximetry at altitude read like sea level", ok: false, harm: 10, pit: "assess", why: "Baseline night saturation is lower at altitude." },
          { t: "CT neck", ok: false, harm: 5, why: "Not a diagnostic test for OSA." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Treatment — select all.", sec: "glance",
        teach: "Lifestyle for all; CPAP for moderate–severe and symptomatic mild; splint if CPAP not tolerated. CPAP abandoned due to dry nose: heated humidification, mask change, treat rhinitis.",
        options: [
          { t: "Weight loss, alcohol reduction and sleep position for all", ok: true, why: "Lifestyle helps every patient.", ref: "osa-adult chapter" },
          { t: "CPAP for moderate–severe or symptomatic mild OSA", ok: true, why: "CPAP relieves symptoms and risk.", ref: "NICE NG202" },
          { t: "Dry nose on CPAP: heated humidification, mask change, treat rhinitis", ok: true, why: "These fixes keep patients on CPAP.", ref: "osa-adult chapter" },
          { t: "Abandon CPAP at the first discomfort", ok: false, harm: 10, pit: "danger", why: "Most problems are fixable." }
        ] },
      { type: "choose", tag: "Danger", q: "Bus driver falling asleep; obese woman with SpO₂ 90% and oedema.", sec: "scenarios",
        teach: "Bus driver: stop driving until treated; rapid referral. Obese, SpO₂ 90% on air, oedema, morning headache: suspect OHS — blood gas, urgent referral.",
        options: [
          { t: "Stop the driver driving until treated with rapid referral; blood gas and urgent referral for the woman with suspected obesity hypoventilation", ok: true, why: "Prevents crashes and hypercapnic failure.", ref: "osa-adult chapter" },
          { t: "Let him keep driving with coffee", ok: false, harm: 25, pit: "danger", why: "Sleepy driving risks fatal crashes." },
          { t: "SpO₂ 90% is fine for her weight", ok: false, harm: 20, pit: "danger", why: "Suggests hypercapnic failure." },
          { t: "Routine referral for both in 6 months", ok: false, harm: 20, pit: "danger", why: "Both situations need urgent action." }
        ] }
    ],
    debrief: `<ul><li>≥2 features (snoring, apnoeas, unrefreshing sleep, headache); <b>STOP-Bang + Epworth</b>, not Epworth alone.</li>
      <li>No sedatives for snorers.</li>
      <li>Polygraphy or overnight oximetry (careful at altitude); AHI 5/15/30.</li>
      <li>Lifestyle; CPAP for moderate–severe; <b>sleepy drivers stop driving</b>; SpO₂ 90% + oedema in obesity → blood gas (OHS).</li></ul>`
  });
})();
