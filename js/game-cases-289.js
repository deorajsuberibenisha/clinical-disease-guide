/* Clinical Quest cases, set 289 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — outbreak command.
   The first band-7 cases. A boarding-school food-poisoning cluster (case definition without the exposure, single-peak
   epi curve, NEWARS event report, first 5 samples), a cholera treatment unit after a flood (Plan C 100 mL/kg, no
   vasopressors, no contact prophylaxis, CFR <1%), one confirmed measles case in a school (one case = outbreak,
   vitamin A two doses, contacts within 72 h, isolate 4 days after rash), a village diphtheria cluster (DAT through
   VPDP, contact swabs and benzathine by age, 10-day watch, vaccinated staff) and a dengue surge in Phuentsholing
   (dengue ward and daily CBC clinic, no platelets for a number, no NSAIDs or IM injections). Every finding,
   threshold and dose is taken from the named chapter (js/pages/<chapter>.js). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Food-borne cluster ===================== */
  add({
    id: "hod-school-lunch-14-epicurve-point-source", chapter: "outbreak-notifiable", chapterTitle: "Outbreaks and Notifiable Diseases (NEWARS)",
    title: "Fourteen students after one lunch", teaser: "As head of the district hospital's medical department, you get a call at 7 pm: 14 students at a boarding school have vomiting and diarrhoea, all starting 4–8 hours after the same lunch. The principal wants to keep it quiet before the tshechu, and the cook has already thrown away the leftovers.", specialty: "Public health / Leadership", hue: 120, level: 3, diff: 5, band: 7,
    badge: "Keep the Exposure Out", diagnosis: "Point-source food-borne outbreak at a boarding school",
    patient: "14 students and a school kitchen", setting: "District hospital and boarding school",
    vitals: { Cases: "14", Onset: "4–8 h after lunch", Severe: "2 dehydrated", Reported: "not yet" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Each hour without reporting and control lets more students eat contaminated food and lets evidence disappear." },
    objectives: [
      { t: "Report and verify", stages: [3, 4] },
      { t: "Investigate properly", stages: [5, 6] },
      { t: "Control and close", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "hide", t: "Delaying or hiding the report." },
      { id: "bias", t: "Putting the suspected exposure into the case definition." },
      { id: "wait", t: "Waiting for the full investigation before acting." }
    ],
    intro: "<p><b>Fourteen students with vomiting and diarrhoea 4–8 hours after one lunch.</b> You lead the response.</p>",
    stages: [
      { type: "history", q: "Gather information.", hint: "Each step takes about 1 minute.", items: [
        { t: "Ask the school nurse: onset times, symptoms, who ate what", a: "<b>All ill 4–8 h after Thursday lunch; vomiting more than diarrhoea; students who skipped lunch are well.</b>", k: "key", min: 1, why: "Time, place and person data build the first picture of the outbreak.", sec: "invest" },
        { t: "Ask the ward: how sick are the admitted students?", a: "<b>Two with some dehydration on IV fluids; none in shock.</b>", k: "key", min: 1, why: "Treating cases comes alongside the investigation.", sec: "manage" },
        { t: "Ask the principal what the tshechu programme is", a: "Masked dances on Saturday.", k: "low", min: 1, why: "The event matters for crowd control later, but not for the first decisions.", sec: "populations" }
      ] },
      { type: "exam", q: "Walk round.", hint: "Each step takes about 1 minute.", items: [
        { t: "Visit the kitchen: storage, food handlers, water", a: "<b>Rice cooked in the morning and left at room temperature until lunch; one cook with infected cuts on her hand.</b>", k: "key", min: 1, why: "Kitchen findings suggest a source and guide control measures.", sec: "invest" }
      ] },
      { type: "tests", q: "Samples and data.", items: [
        { t: "Stool samples from the first 5 suspected cases to RCDC in cold chain, with the case form", tier: 2, tat: 60, a: "<b>Sent.</b>", k: "key", why: "In a large outbreak the first five suspected cases are enough to identify the pathogen.", sec: "glance" },
        { t: "Epidemic curve from the line list", tier: 1, tat: 30, a: "<b>One sharp peak 4–8 hours after lunch.</b>", k: "key", why: "A single sharp peak points to one common exposure at one time.", sec: "invest" },
        { t: "Stool culture from every student in the school", tier: 2, tat: 60, a: "Hundreds of samples; the lab is overwhelmed.", k: "low", why: "Testing everyone wastes lab capacity; the first few cases are what is needed.", sec: "conflicts" }
      ] },
      { type: "choose", tag: "Report", q: "The principal asks you to wait until after the tshechu. What do you do?", sec: "manage",
        teach: "Report immediately via NEWARS (immediate or event platform) and inform the district health officer. Event reporting covers any outbreak. Verification is RCDC's job.",
        options: [
          { t: "Submit a NEWARS event report now and inform the district health officer", ok: true, why: "Immediate reporting starts the official response and protects other students and festival-goers.", ref: "NEWARS guideline; outbreak-notifiable chapter" },
          { t: "Wait until after the tshechu to avoid panic", ok: false, harm: 20, pit: "hide", why: "Delay lets the outbreak spread and breaks the reporting rules." },
          { t: "Report only if a student dies", ok: false, harm: 25, pit: "hide", why: "Reporting is meant to prevent deaths, not count them." },
          { t: "Tell the school to handle it", ok: false, harm: 15, pit: "hide", why: "Outbreak investigation is the health system's responsibility." }
        ] },
      { type: "choose", tag: "Outbreak?", q: "Is this an outbreak?", sec: "overview",
        teach: "An outbreak is more cases than expected in an area or group over a period, usually with a common cause. Establish that an outbreak exists and verify the diagnosis (clinical, lab; exclude lab error).",
        options: [
          { t: "Yes — far more cases than expected, in one group, over a short time, with a likely common cause", ok: true, why: "Fourteen cases after one meal in one school is clearly above expected.", ref: "CDC Principles of Epidemiology, Lesson 6" },
          { t: "No — it is only a cluster because nobody has died", ok: false, harm: 10, why: "An outbreak is defined by more cases than expected, not by deaths." },
          { t: "Only if the lab confirms one organism", ok: false, harm: 10, pit: "wait", why: "Control measures start on suspicion; lab confirmation comes alongside." },
          { t: "Only if 50 students are ill", ok: false, harm: 10, why: "There is no fixed number; it is cases compared with what is expected." }
        ] },
      { type: "choose", tag: "Definition", q: "Which working case definition is best?", sec: "pearls",
        teach: "A case definition uses clinical criteria plus time, place and person, and never includes the exposure being studied — putting the exposure in biases the analysis.",
        options: [
          { t: "A student or staff member at the school with vomiting or diarrhoea starting from Thursday noon to Friday noon", ok: true, why: "Clinical features plus time, place and person, with no mention of the suspected meal.", ref: "CDC Lesson 6; outbreak-notifiable chapter" },
          { t: "A student who ate the Thursday rice and then had vomiting", ok: false, harm: 15, pit: "bias", why: "Including the exposure makes it impossible to test whether the rice was the cause." },
          { t: "Anyone in the district with a stomach ache this month", ok: false, harm: 10, why: "Too broad; it lacks the time and place that make the definition useful." },
          { t: "Only lab-confirmed cases", ok: false, harm: 10, why: "A confirmed-only definition misses most cases early in an investigation." }
        ] },
      { type: "choose", tag: "Curve", q: "What does the epi curve tell you?", sec: "presentation",
        teach: "Typical scenario: students ill 4–8 hours after the same lunch; the epi curve shows a single sharp peak — point-source food poisoning; stop serving the suspect food.",
        options: [
          { t: "A single sharp peak: a point source — one meal, one time", ok: true, why: "Everyone exposed at once falls ill within one incubation period.", ref: "outbreak-notifiable chapter (typical scenario)" },
          { t: "Person-to-person spread over weeks", ok: false, harm: 10, why: "Propagated spread gives several waves, not one sharp peak." },
          { t: "A continuous source like a water tank", ok: false, harm: 10, why: "A continuing source gives a plateau of cases over time." },
          { t: "The curve shape tells you nothing", ok: false, harm: 10, why: "The shape of the curve is one of the most useful clues." }
        ] },
      { type: "choose", tag: "Control", multi: true, q: "Control measures now — select all.", sec: "manage",
        teach: "Control measures start as soon as the source or route is suspected; steps overlap. Break the chain: safe water and food, isolate cases as needed, active case search in facilities and community.",
        options: [
          { t: "Stop serving the suspect food and keep any remaining food for testing", ok: true, why: "Removing the source stops new cases; samples support the investigation.", ref: "outbreak-notifiable chapter" },
          { t: "Take the cook with infected cuts off food handling until assessed", ok: true, why: "Infected hand lesions are a recognised source of food contamination.", ref: "outbreak-notifiable chapter (break the chain)" },
          { t: "Active case search in the school and nearby clinics", ok: true, why: "Finding all cases shows the true size of the outbreak.", ref: "NEWARS guideline" },
          { t: "Give every student ciprofloxacin as prophylaxis", ok: false, harm: 20, why: "Mass antibiotics are not part of food-poisoning control and drive resistance." }
        ] },
      { type: "choose", tag: "Close", q: "Cases have stopped. How do you close the outbreak?", sec: "followup",
        teach: "Continue surveillance to show control; final report to authorities; communicate findings. Weekly zero reporting continues even with no cases — silence is not zero.",
        options: [
          { t: "Continue surveillance, write a final report, share findings with the school and keep weekly zero reporting", ok: true, why: "Surveillance shows control; the report prevents repeats; zero reports keep the system honest.", ref: "CDC Lesson 6; NEWARS guideline" },
          { t: "Stop reporting now that there are no cases", ok: false, harm: 15, why: "Weekly zero reporting is required; silent areas look safe when they may not be." },
          { t: "Close the school permanently", ok: false, harm: 15, why: "That is disproportionate; fixing kitchen practice is the solution." },
          { t: "Blame and dismiss the cook publicly", ok: false, harm: 15, why: "Blame discourages reporting; system fixes and training work better." }
        ] }
    ],
    debrief: `<ul><li>Report at once through <b>NEWARS</b> (event platform); weekly zero reports — silence is not zero.</li>
      <li>Verify, then a <b>case definition</b> of clinical + time, place, person — <b>never the exposure</b>.</li>
      <li>Line list, epi curve: <b>single sharp peak = point source</b>. First 5 samples to RCDC in cold chain.</li>
      <li>Control on suspicion; active case search; final report and feedback.</li></ul>`
  });

  /* ===================== 2. Cholera unit ===================== */
  add({
    id: "hod-cholera-flood-samtse-ctu-cfr", chapter: "cholera", chapterTitle: "Cholera",
    title: "Rice-water stools after the flood", teaser: "After floods in Samtse, 23 adults and children arrive in two days with sudden profuse watery diarrhoea. A rapid test is positive in three. You are asked to run a cholera treatment area. A junior doctor has started dopamine on a shocked man, and families want antibiotics for every relative.", specialty: "Infectious diseases / Leadership", hue: 180, level: 3, diff: 5, band: 7,
    badge: "Plan C at Scale", diagnosis: "Cholera outbreak after flooding",
    patient: "23 patients (one 50 kg man in shock)", setting: "District hospital, Samtse",
    vitals: { Cases: "23 in 2 days", RDT: "3 positive", Shock: "1 adult", Deaths: "0" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Adults can lose over 1 litre an hour; slow rehydration kills within hours." },
    objectives: [
      { t: "Resuscitate correctly", stages: [3, 4] },
      { t: "Confirm and report", stages: [5] },
      { t: "Run the unit and the response", stages: [6, 7, 8] }
    ],
    pitfalls: [
      { id: "slow", t: "Slow drips, pressors or colloids instead of rapid crystalloid." },
      { id: "abx", t: "Relying on antibiotics or giving prophylaxis to contacts." }
    ],
    intro: "<p><b>A cholera outbreak after a flood</b>; you organise the treatment area.</p>",
    stages: [
      { type: "history", q: "Get the picture.", hint: "Each step takes about 1 minute.", items: [
        { t: "Stool type, onset, vomiting, where patients live", a: "<b>Sudden painless rice-water stools; vomiting; all from two flooded villages sharing a damaged pipe.</b>", k: "key", min: 1, why: "Rice-water stools in a cluster after flooding strongly suggest cholera.", sec: "presentation" },
        { t: "How are the shocked patients being treated?", a: "<b>One 50 kg man in shock on a slow saline drip and dopamine.</b>", k: "key", min: 1, why: "Slow drips and pressors are the commonest fatal mistakes.", sec: "pearls" }
      ] },
      { type: "exam", q: "Walk round the ward.", hint: "Each step takes about 1 minute.", items: [
        { t: "Assess dehydration across patients", a: "<b>1 severe (shocked), 9 some dehydration, 13 no dehydration.</b>", k: "key", min: 1, why: "Sorting by dehydration decides Plan C, ORS or maintenance.", sec: "flows" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Stool culture and serogrouping to confirm the RDTs", tier: 2, tat: 60, a: "<b>Sent; Vibrio cholerae O1 grown 2 days later.</b>", k: "key", why: "RDTs detect outbreaks early but have suboptimal specificity; culture confirms.", sec: "invest" },
        { t: "Electrolytes in the shocked man", tier: 2, tat: 60, a: "<b>Potassium 2.9; acidosis.</b>", k: "key", why: "Cholera causes low potassium and acidosis.", sec: "presentation" },
        { t: "Wait for culture before treating anyone", tier: 2, tat: 120, a: "Two days lost.", k: "harm", harm: 15, why: "Rehydration starts at once; results are not needed to treat.", sec: "invest" }
      ] },
      { type: "choose", tag: "Plan C", q: "How do you rehydrate the 50 kg shocked man?", sec: "manage",
        teach: "Severe dehydration: rapid IV Ringer's lactate 100 mL/kg: 30 mL/kg then 70 mL/kg; child ≥1 year and adult: 30 minutes + 2½ hours (IMNCI Plan C). 50 kg × 30 = 1,500 mL in 30 min; 50 kg × 70 = 3,500 mL over 2½ h. ORS as soon as able to drink.",
        options: [
          { t: "Ringer's lactate 1,500 mL over 30 minutes, then 3,500 mL over 2½ hours, then ORS", ok: true, why: "100 mL/kg in two phases restores circulating volume fast enough to save life.", ref: "Bhutan IMNCI 2024 Plan C; WHO" },
          { t: "Continue the slow saline drip and dopamine", ok: false, harm: 25, pit: "slow", why: "Pressors do not replace lost water and salt; slow drips in shock kill within hours." },
          { t: "Albumin and plasma expanders", ok: false, harm: 20, pit: "slow", why: "Plasma or expanders are not substitutes for water and salt." },
          { t: "Ringer's lactate 500 mL over 24 hours", ok: false, harm: 25, pit: "slow", why: "A tenfold under-replacement; he loses more than that in an hour." }
        ] },
      { type: "choose", tag: "Antibiotic", q: "Which antibiotic, and for whom?", sec: "drugs",
        teach: "Single dose by susceptibility: doxycycline 300 mg once (≥12 years, including pregnancy); azithromycin 1 g once; ciprofloxacin 1 g once. Children: doxycycline 2–4 mg/kg once; zinc 10–20 mg daily for 10–14 days. No antibiotic prophylaxis for contacts.",
        options: [
          { t: "Doxycycline 300 mg once for adults with suspected cholera (children 2–4 mg/kg once, plus zinc); none for contacts", ok: true, why: "A single dose shortens illness and shedding; contact prophylaxis is not recommended.", ref: "Merck 2024; WHO" },
          { t: "Doxycycline 100 mg daily for every relative for a week", ok: false, harm: 20, pit: "abx", why: "Contact prophylaxis is not recommended and drives resistance." },
          { t: "Antibiotics instead of IV fluids for the shocked man", ok: false, harm: 25, pit: "abx", why: "Rehydration, not the antibiotic, saves the life." },
          { t: "Doxycycline 3,000 mg once", ok: false, harm: 20, why: "That is a tenfold overdose." }
        ] },
      { type: "choose", tag: "Report", q: "What reporting and confirmation steps?", sec: "followup",
        teach: "Report suspected cholera at once (notifiable). RDT for early detection, culture to confirm. Report case numbers to the district.",
        options: [
          { t: "Notify through NEWARS now, send stool for culture, and report daily case and death numbers to the district", ok: true, why: "Early reporting brings support and lets the response track the epidemic.", ref: "cholera chapter; NEWARS" },
          { t: "Report only after culture confirmation", ok: false, harm: 15, why: "Suspected cholera is reported at once." },
          { t: "Treat quietly to avoid alarm", ok: false, harm: 20, why: "Hiding cholera lets it spread." },
          { t: "Report once the outbreak is over", ok: false, harm: 15, why: "Reporting late is useless for control." }
        ] },
      { type: "choose", tag: "Unit", multi: true, q: "How do you run the treatment area? Select all.", sec: "manage",
        teach: "Some dehydration: ORS about 75 mL/kg over 4 hours, then replace losses stool-for-stool; reassess pulse, skin turgor and urine after each phase. Potassium 10–15 mmol/L in IV fluid. Severe malnutrition uses its own protocol.",
        options: [
          { t: "Triage by dehydration: Plan C for severe, ORS ~75 mL/kg over 4 h for some, ORS after each stool for none", ok: true, why: "Matching treatment to dehydration uses staff and fluids well.", ref: "Merck; IMNCI" },
          { t: "Measure and replace ongoing losses stool-for-stool, reassessing after each phase", ok: true, why: "Not replacing losses causes re-dehydration.", ref: "cholera chapter (pearls)" },
          { t: "Use the malnutrition fluid protocol for children with SAM", ok: true, why: "Plan C volumes are for children without severe malnutrition.", ref: "cholera chapter (populations)" },
          { t: "Give every patient IV fluids, including those with no dehydration", ok: false, harm: 15, why: "Most patients only need ORS; IV for all wastes resources and risks overload." }
        ] },
      { type: "choose", tag: "Target", q: "How will you judge the unit's performance?", sec: "glance",
        teach: "Untreated cholera kills more than half of severe cases; with timely rehydration about 1% die. Target case fatality under 1% in treatment centres (WHO).",
        options: [
          { t: "Case fatality rate under 1%", ok: true, why: "With timely rehydration, deaths should be below 1%; higher means the system is failing.", ref: "WHO cholera fact sheet 2026" },
          { t: "Number of antibiotics given", ok: false, harm: 10, pit: "abx", why: "Antibiotic counts do not measure lives saved." },
          { t: "Zero deaths or the unit has failed", ok: false, harm: 8, why: "The benchmark is below 1%, not an impossible zero." },
          { t: "Case fatality under 20%", ok: false, harm: 15, why: "Twenty percent would be a disaster; the target is under 1%." }
        ] },
      { type: "choose", tag: "Prevent", q: "What community measures and vaccine plan?", sec: "glance",
        teach: "WASH measures; teach ORS, safe water and handwashing. Oral cholera vaccine is not in Bhutan's routine schedule; WHO allocates it for outbreaks and high-risk areas.",
        options: [
          { t: "Repair and chlorinate the water supply, teach ORS and handwashing, and request oral cholera vaccine through WHO channels if advised", ok: true, why: "Safe water stops transmission; OCV is allocated by WHO for outbreaks.", ref: "WHO; cholera chapter (Bhutan note)" },
          { t: "Mass antibiotics for both villages", ok: false, harm: 20, pit: "abx", why: "Mass prophylaxis is not recommended." },
          { t: "Give OCV from routine EPI stock", ok: false, harm: 10, why: "OCV is not in Bhutan's routine schedule." },
          { t: "Advise people to stop drinking water", ok: false, harm: 20, why: "Withholding fluid causes dehydration; safe water is the answer." }
        ] }
    ],
    debrief: `<ul><li>Rehydration saves the life: <b>Plan C Ringer's lactate 100 mL/kg</b> (adult: 30 mL/kg in 30 min + 70 mL/kg in 2½ h); ORS ~75 mL/kg over 4 h for some dehydration.</li>
      <li><b>No vasopressors, plasma or expanders</b> instead of water and salt; replace losses stool-for-stool.</li>
      <li>Doxycycline 300 mg once (≥12 y, pregnancy); <b>no contact prophylaxis</b>.</li>
      <li>Notify; RDT then culture; target <b>CFR <1%</b>; WASH; OCV via WHO.</li></ul>`
  });

  /* ===================== 3. Measles in a school ===================== */
  add({
    id: "hod-measles-one-case-gelephu-school-72h", chapter: "measles-child", chapterTitle: "Measles, Mumps & Rubella",
    title: "One measles IgM in a country that eliminated it", teaser: "A 9-year-old unvaccinated boy who recently returned from India has measles confirmed by IgM. He attended school in Gelephu for 3 days with the rash. Two teachers are pregnant. The school asks whether one case really matters.", specialty: "Paediatrics / Public health", hue: 0, level: 3, diff: 5, band: 7,
    badge: "One Case Is an Outbreak", diagnosis: "Laboratory-confirmed measles in an elimination setting (outbreak response)",
    patient: "Boy, 9 (and a school of 600)", setting: "Gelephu: hospital and primary school",
    vitals: { Confirmed: "1 (IgM)", School: "600 students", Pregnant: "2 teachers", Vaccine: "case unvaccinated" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Measles spreads fast; the 72-hour window for vaccinating contacts closes." },
    objectives: [
      { t: "Treat and isolate the case", stages: [3, 4] },
      { t: "Declare and report", stages: [5] },
      { t: "Protect contacts", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "single", t: "Treating a single case as not important." },
      { id: "vita", t: "Missing or under-dosing vitamin A." }
    ],
    intro: "<p><b>One laboratory-confirmed measles case</b> who attended school while infectious.</p>",
    stages: [
      { type: "history", q: "Gather information.", hint: "Each step takes about 1 minute.", items: [
        { t: "Illness timeline, travel, vaccination", a: "<b>Fever, cough and red eyes 4 days before the rash; returned from India 12 days before; never vaccinated.</b>", k: "key", min: 1, why: "Imported measles in an unvaccinated child; the prodrome dates the infectious period.", sec: "presentation" },
        { t: "School contacts and vaccination records", a: "<b>Class of 38; school records show 8 children with fewer than 2 MR doses; two teachers pregnant (10 and 30 weeks).</b>", k: "key", min: 1, why: "Unvaccinated contacts and pregnant women are the priorities.", sec: "populations" }
      ] },
      { type: "exam", q: "Examine the boy.", hint: "Each step takes about 1 minute.", items: [
        { t: "Chest, hydration, eyes, mouth, nutrition", a: "<b>Rash fading to brown; mild cough, chest clear; eating; eyes mildly red, cornea clear; weight on the 25th centile.</b>", k: "key", min: 1, why: "Look for pneumonia, diarrhoea, eye signs and malnutrition (complicated measles).", sec: "presentation" }
      ] },
      { type: "tests", q: "Surveillance samples.", items: [
        { t: "Throat or urine sample for PCR via the surveillance programme", tier: 3, tat: 60, a: "<b>Sent to RCDC for genotyping.</b>", k: "key", why: "PCR and genotyping trace the importation source.", sec: "invest" },
        { t: "Blood culture", tier: 2, tat: 60, a: "Not needed.", k: "low", why: "Measles is viral; blood culture adds nothing here.", sec: "invest" }
      ] },
      { type: "choose", tag: "Vitamin A", q: "What vitamin A does he need?", sec: "conflicts",
        teach: "Every child with measles gets vitamin A. WHO: two doses (day 1 and 2), a third if eye signs; STG gives once — this guide follows WHO. Over 12 months: 200,000 IU per dose.",
        options: [
          { t: "Vitamin A 200,000 IU today and again tomorrow", ok: true, why: "Two doses reduce blindness and death; 200,000 IU is the dose over 12 months.", ref: "WHO pocket book 2013" },
          { t: "No vitamin A because he is well nourished", ok: false, harm: 20, pit: "vita", why: "Every child with measles gets vitamin A, whatever their nutrition." },
          { t: "Vitamin A 20,000 IU once", ok: false, harm: 15, pit: "vita", why: "That is a tenfold underdose." },
          { t: "Vitamin A 2,000,000 IU once", ok: false, harm: 25, pit: "vita", why: "That is a tenfold overdose and toxic." }
        ] },
      { type: "choose", tag: "Isolate", q: "How long does he stay away from school?", sec: "scenarios",
        teach: "Suspected case in a school: notify, isolate until 4 days after rash onset, check vaccination, vaccinate contacts.",
        options: [
          { t: "Until 4 days after the rash started", ok: true, why: "Measles is infectious until about 4 days after the rash appears.", ref: "measles-child chapter (scenario)" },
          { t: "No isolation — the rash is fading", ok: false, harm: 15, why: "Isolation is timed from rash onset, not appearance." },
          { t: "Three months", ok: false, harm: 10, why: "Far longer than the infectious period." },
          { t: "Only until the fever settles", ok: false, harm: 10, why: "Fever is not the measure; 4 days after rash onset is." }
        ] },
      { type: "choose", tag: "Declare", q: "The school asks if one case matters. What do you say and do?", sec: "glance",
        teach: "Bhutan eliminated measles (verified 2017). A single lab-confirmed measles or rubella case counts as an outbreak. Notify the district health officer the same day; case investigation within 48 h; contact tracing (household, school, facility).",
        options: [
          { t: "Yes: in an elimination country one confirmed case is an outbreak — notify today, investigate within 48 h and trace contacts", ok: true, why: "One imported case can restart transmission in a partly vaccinated school.", ref: "VPD surveillance guideline; NEWARS" },
          { t: "No — wait until there are five cases", ok: false, harm: 20, pit: "single", why: "Waiting lets measles spread; one confirmed case is an outbreak." },
          { t: "Close every school in the dzongkhag", ok: false, harm: 10, why: "Disproportionate; targeted contact management is the response." },
          { t: "Notify next month in the routine report", ok: false, harm: 20, pit: "single", why: "Measles is immediately notifiable, the same day." }
        ] },
      { type: "choose", tag: "Contacts", multi: true, q: "Protect contacts — select all.", sec: "glance",
        teach: "MR/MMR 2 doses; contacts within 72 h. Rubella in the first 16 weeks risks congenital rubella syndrome — test exposed pregnant women and follow up outcomes. Review vaccination coverage gaps.",
        options: [
          { t: "MR vaccine within 72 hours to unvaccinated or under-vaccinated contacts", ok: true, why: "Vaccine within 72 hours of exposure can prevent measles.", ref: "WHO; measles-child chapter" },
          { t: "Check and test the two pregnant teachers and follow their pregnancies", ok: true, why: "Pregnant contacts need assessment; rubella outbreaks require outcome follow-up.", ref: "measles-child chapter; NEWARS" },
          { t: "Active case search in the school and health facilities", ok: true, why: "Finding further cases early limits spread.", ref: "NEWARS guideline" },
          { t: "Give MR vaccine to the pregnant teachers", ok: false, harm: 20, why: "Live vaccines are not given in pregnancy." }
        ] },
      { type: "choose", tag: "Testing", q: "Ten more fever-and-rash cases appear. Do you sample all of them?", sec: "conflicts",
        teach: "Do not test every case in a big outbreak: the first ~5 suspected cases, then 5–10 every 2–3 months (measles/rubella).",
        options: [
          { t: "Sample the first 5 suspected cases; later, 5–10 every 2–3 months; manage the rest as epidemiologically linked", ok: true, why: "This confirms the outbreak without overloading the lab.", ref: "VPD surveillance guideline" },
          { t: "Sample every case for the whole outbreak", ok: false, harm: 8, why: "Testing everyone in a big outbreak wastes lab capacity." },
          { t: "Sample none — clinical diagnosis is enough from the start", ok: false, harm: 10, why: "The first cases must be confirmed." },
          { t: "Only test cases who die", ok: false, harm: 15, why: "Early confirmation guides the response." }
        ] }
    ],
    debrief: `<ul><li>Bhutan eliminated measles (2017): <b>one lab-confirmed case = outbreak</b>; notify the same day; investigate within 48 h.</li>
      <li><b>Vitamin A 200,000 IU day 1 and 2</b> (>12 months; WHO); treat pneumonia, diarrhoea, eyes.</li>
      <li>Isolate until <b>4 days after rash</b>; MR to contacts <b>within 72 h</b>; no live vaccine in pregnancy.</li>
      <li>First 5 suspected cases sampled, then 5–10 every 2–3 months.</li></ul>`
  });

  /* ===================== 4. Diphtheria cluster ===================== */
  add({
    id: "hod-diphtheria-village-dat-vpdp-contacts", chapter: "diphtheria", chapterTitle: "Diphtheria",
    title: "A grey membrane and two more sore throats", teaser: "A 6-year-old unvaccinated girl from a remote village has a thick voice, a bull neck and a grey membrane that bleeds when touched. Her 4-year-old brother and a 9-year-old cousin now have sore throats. As the hospital's head of department, you must organise antitoxin, contacts and staff.", specialty: "Paediatrics / Public health", hue: 210, level: 3, diff: 5, band: 7,
    badge: "Horse Serum Before Culture", diagnosis: "Diphtheria cluster in an under-vaccinated village",
    patient: "Girl, 6 (index case), and household contacts", setting: "District hospital and village",
    vitals: { Index: "bull neck, stridor-free", Contacts: "2 with sore throat", DAT: "not on NEML", Staff: "vaccination unknown" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Toxin binds to heart and nerves within days; contacts become cases." },
    objectives: [
      { t: "Treat the index case", stages: [3, 4] },
      { t: "Manage contacts", stages: [5, 6] },
      { t: "Protect staff and the community", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "waitdat", t: "Waiting for culture before antitoxin." },
      { id: "contacts", t: "Wrong contact management." }
    ],
    intro: "<p><b>Suspected diphtheria with two symptomatic contacts</b>; antitoxin is not on the NEML.</p>",
    stages: [
      { type: "history", q: "Gather information.", hint: "Each step takes about 1 minute.", items: [
        { t: "Duration, vaccination, household", a: "<b>Sore throat 3 days; never vaccinated; 7 people in the house; cousins visit daily.</b>", k: "key", min: 1, why: "Disease of 3 days or more with extensive membrane guides the antitoxin dose; household size defines contacts.", sec: "presentation" },
        { t: "Ward staff vaccination records", a: "<b>Two of the five nurses have no documented diphtheria vaccination.</b>", k: "key", min: 1, why: "Only staff with documented vaccination should care for the patient.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine the index case.", hint: "Each step takes about 1 minute.", items: [
        { t: "Airway, membrane, neck, heart", a: "<b>Membrane over both tonsils and uvula; bull neck; no stridor yet; pulse 130, irregular beats.</b>", k: "key", min: 1, why: "Airway threat and early myocarditis must be found now.", sec: "presentation" },
        { t: "Peel off the membrane to see underneath", a: "Bleeding.", k: "harm", harm: 10, min: 1, why: "Pulling off the membrane causes bleeding and airway risk; swab beside it.", sec: "pearls" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Nasal and throat swabs for culture and toxigenicity", tier: 3, tat: 60, a: "<b>Sent to RCDC.</b>", k: "key", why: "Swabs confirm the diagnosis but must not delay treatment.", sec: "invest" },
        { t: "ECG", tier: 2, tat: 30, a: "<b>First-degree heart block.</b>", k: "key", why: "ECG at baseline and repeatedly detects toxin myocarditis.", sec: "invest" }
      ] },
      { type: "choose", tag: "Antitoxin", q: "What about diphtheria antitoxin (DAT)?", sec: "staging",
        teach: "DAT on clinical suspicion: 10,000 units (short tonsillar), 40,000–60,000 (pharyngeal), 100,000–150,000 (extensive, 3+ days, bull neck). IV for serious disease. Horse serum — test as the leaflet directs, adrenaline ready. DAT is not on the NEML: call VPDP and the DHO at once.",
        options: [
          { t: "Call VPDP and the DHO now for DAT 100,000–150,000 units IV, without waiting for culture", ok: true, why: "Extensive disease of 3 days with bull neck needs the top dose, sourced through VPDP on suspicion.", ref: "Bhutan VPD guideline 2018; WHO" },
          { t: "Wait for the culture result before requesting antitoxin", ok: false, harm: 25, pit: "waitdat", why: "Toxin binds to heart and nerves within days; DAT is given on suspicion." },
          { t: "DAT 10,000 units", ok: false, harm: 15, why: "That dose is for short tonsillar disease, not extensive disease with bull neck." },
          { t: "No antitoxin because it is not on the NEML", ok: false, harm: 25, pit: "waitdat", why: "Not being on the NEML means sourcing it through VPDP, not skipping it." }
        ] },
      { type: "choose", tag: "Antibiotic", q: "Which antibiotic for the index case?", sec: "manage",
        teach: "Antibiotic for 14 days — IV until swallowing is easy, then oral: benzylpenicillin IV or erythromycin. Children's doses are not stated in sources read (weight-based, check the formulary).",
        options: [
          { t: "IV benzylpenicillin (weight-based from the paediatric formulary), then oral to complete 14 days", ok: true, why: "Penicillin or erythromycin for 14 days, IV first while swallowing is hard.", ref: "Bhutan VPD guideline; WHO" },
          { t: "Antibiotic alone, no antitoxin", ok: false, harm: 20, pit: "waitdat", why: "Antibiotics do not neutralise circulating toxin." },
          { t: "Five days of oral amoxicillin", ok: false, harm: 15, why: "Too short and not the recommended treatment." },
          { t: "No antibiotic until culture returns", ok: false, harm: 15, why: "Treatment starts without waiting for results." }
        ] },
      { type: "choose", tag: "Sick contacts", q: "The 4-year-old brother has a sore throat and a thin membrane. What now?", sec: "populations",
        teach: "Monitor contacts for 10 days from last contact; start antitoxin at the first sign of illness. A toxigenic positive swab: treat as a case.",
        options: [
          { t: "Treat him as a case: isolate, swab, antitoxin and antibiotics", ok: true, why: "A contact who develops illness with a membrane gets antitoxin at once.", ref: "WHO; Bhutan VPD guideline" },
          { t: "Give only benzathine prophylaxis", ok: false, harm: 20, pit: "contacts", why: "He is symptomatic with a membrane; prophylaxis is for well contacts." },
          { t: "Wait for his swab result", ok: false, harm: 20, pit: "waitdat", why: "Antitoxin is given at the first sign of illness." },
          { t: "Send him home with lozenges", ok: false, harm: 25, why: "Missing diphtheria in a contact can be fatal." }
        ] },
      { type: "choose", tag: "Well contacts", q: "Prophylaxis for well household contacts?", sec: "populations",
        teach: "Swab every close contact first. Benzathine penicillin IM once: 600,000 units under 7 years; 1,200,000 units 7 years and over; or oral erythromycin 7–10 days (40 mg/kg/day children, 1 g/day adults). Monitor 10 days. Antitoxin is not prophylaxis.",
        options: [
          { t: "Swab all, then benzathine penicillin 600,000 units under 7 years and 1.2 million units 7 and over; watch 10 days; update vaccines", ok: true, why: "This is the national contact protocol.", ref: "Bhutan VPD guideline 2018" },
          { t: "Antitoxin for every contact", ok: false, harm: 20, pit: "contacts", why: "Antitoxin is not used as prophylaxis." },
          { t: "Benzathine penicillin 12 million units for adults", ok: false, harm: 25, pit: "contacts", why: "Tenfold the 1.2 million unit dose." },
          { t: "No action for contacts who are well", ok: false, harm: 20, pit: "contacts", why: "Well contacts can carry and develop disease." }
        ] },
      { type: "choose", tag: "Staff", q: "Two nurses lack vaccination records. What do you do?", sec: "manage",
        teach: "Isolate: droplet precautions for respiratory disease; use staff with documented vaccination. Exposed health workers are contacts.",
        options: [
          { t: "Assign vaccinated staff to the patient, use droplet precautions, and offer Td and contact management to exposed unvaccinated staff", ok: true, why: "Protects staff and stops hospital spread.", ref: "WHO; diphtheria chapter" },
          { t: "Let anyone on duty nurse her", ok: false, harm: 15, why: "Unvaccinated staff are at risk and can spread it." },
          { t: "Close the hospital", ok: false, harm: 10, why: "Disproportionate; isolation and vaccinated staff suffice." },
          { t: "Give the nurses antitoxin", ok: false, harm: 15, why: "Antitoxin is not prophylaxis." }
        ] },
      { type: "choose", tag: "Community", q: "What community response?", sec: "followup",
        teach: "Report immediately through NEWARS; case investigation; active case search in household, neighbourhood, school and workplace within 48 hours of confirmation; check community vaccination coverage. Vaccinate during convalescence (disease does not reliably give immunity).",
        options: [
          { t: "NEWARS report, active case search within 48 hours, check village coverage, catch-up vaccination, and vaccinate the girl when she recovers", ok: true, why: "These steps find cases, close immunity gaps and protect survivors.", ref: "Bhutan VPD guideline" },
          { t: "No vaccine for the girl — she is now immune", ok: false, harm: 15, why: "Diphtheria disease does not reliably give immunity." },
          { t: "Report next week", ok: false, harm: 15, why: "Diphtheria is immediately notifiable." },
          { t: "Discharge as soon as the throat clears", ok: false, harm: 15, why: "Myocarditis and neuritis come later; follow ECG and neurology." }
        ] }
    ],
    debrief: `<ul><li>Suspected diphtheria = emergency: isolate, notify, swab, <b>DAT on suspicion</b> via VPDP (not on NEML): 10,000 → <b>100,000–150,000 units</b> for extensive 3+ day disease.</li>
      <li>Penicillin or erythromycin <b>14 days</b>; airway and ECG; never peel the membrane.</li>
      <li>Contacts: swab, <b>benzathine 600,000 U <7 y, 1.2 MU ≥7 y</b>, watch 10 days, vaccinate. DAT is not prophylaxis.</li>
      <li>Vaccinated staff; vaccinate the patient on recovery; active case search within 48 h.</li></ul>`
  });

  /* ===================== 5. Dengue surge ===================== */
  add({
    id: "hod-dengue-phuentsholing-surge-ward-platelets", chapter: "dengue-adult", chapterTitle: "Dengue — Adults & Pregnancy",
    title: "The blood bank has run out of platelets", teaser: "It is August in Phuentsholing. The hospital has 120 dengue admissions this week. The blood bank says platelets have run out because doctors order them for every count under 20,000. Two patients were sent home on day 4 'because the fever went' and came back in shock.", specialty: "Medicine / Leadership", hue: 300, level: 3, diff: 5, band: 7,
    badge: "Defervescence Is Danger", diagnosis: "Dengue outbreak with unsafe practices (platelet overuse, early discharge)",
    patient: "A hospital in a dengue surge", setting: "Referral hospital, Phuentsholing",
    vitals: { Admissions: "120 this week", Platelets: "stock out", Shock: "2 re-admitted", Deaths: "0 so far" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Every day of unsafe practice risks deaths in the critical phase and wastes blood." },
    objectives: [
      { t: "Fix the clinical practice", stages: [3, 4, 5] },
      { t: "Organise the surge", stages: [6] },
      { t: "Report and prevent", stages: [7] }
    ],
    pitfalls: [
      { id: "platelets", t: "Platelets for a low count without bleeding." },
      { id: "discharge", t: "Sending patients home when the fever settles." }
    ],
    intro: "<p><b>A dengue surge with a platelet stock-out and shock after early discharge.</b></p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Review the two shocked readmissions", a: "<b>Both discharged on day 4 when afebrile; haematocrit rising and platelets falling at discharge; no warning-sign advice given.</b>", k: "key", min: 1, why: "Defervescence is the start of the critical phase, not recovery.", sec: "pearls" },
        { t: "Audit 30 platelet orders", a: "<b>27 of 30 for counts under 20,000 with no bleeding.</b>", k: "key", min: 1, why: "Most platelet use is for a number alone, which does not help.", sec: "conflicts" }
      ] },
      { type: "exam", q: "Walk the wards.", hint: "Each step takes about 1 minute.", items: [
        { t: "Drug charts and monitoring", a: "<b>Several on diclofenac and IM injections; fluid rates jumping from 6 to 20 mL/kg/h; no input–output charts.</b>", k: "key", min: 1, why: "NSAIDs, IM injections and big fluid jumps cause bleeding and pulmonary oedema.", sec: "manage" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Confirmed cases by place and week", tier: 1, tat: 60, a: "<b>85 NS1/IgM-confirmed this week, clustered in two wards of the town.</b>", k: "key", why: "Five or more confirmed cases in a cluster within 7 days in an endemic area is an outbreak.", sec: "overview" }
      ] },
      { type: "choose", tag: "Platelets", q: "New platelet policy?", sec: "manage",
        teach: "Transfuse platelets (1 unit per 10 kg) only for significant bleeding, or before emergency surgery. A low count alone is not an indication; prophylactic platelets did not reduce bleeding (Lye 2017). The Bhutan guideline allows considering below 10,000/mm³.",
        options: [
          { t: "Platelets only for significant bleeding or before emergency procedures; consider only under 10,000 with high bleeding risk", ok: true, why: "Prophylactic platelets for counts alone give no benefit, cause reactions and waste blood.", ref: "Lye, Lancet 2017; Bhutan dengue guideline 2020" },
          { t: "Keep transfusing for any count under 20,000", ok: false, harm: 20, pit: "platelets", why: "This is what emptied the blood bank without preventing bleeding." },
          { t: "Give papaya-leaf extract to raise platelets", ok: false, harm: 15, why: "Papaya leaf has no proven benefit." },
          { t: "Give steroids to raise the count", ok: false, harm: 15, why: "Steroids have no proven benefit in dengue." }
        ] },
      { type: "choose", tag: "Discharge", q: "Discharge rule?", sec: "manage",
        teach: "Discharge (all required): no fever for 48 hours; clinical improvement; rising platelet count; stable haematocrit without IV fluids. Daily review until past the critical phase.",
        options: [
          { t: "No fever for 48 hours, clinical improvement, rising platelets and stable haematocrit off IV fluids — all required", ok: true, why: "These criteria show the patient is past the critical phase.", ref: "Bhutan dengue guideline 2020" },
          { t: "Discharge as soon as the fever settles", ok: false, harm: 25, pit: "discharge", why: "The leak starts as the fever settles; this is how shock develops at home." },
          { t: "Discharge when the platelet count is over 20,000", ok: false, harm: 15, pit: "discharge", why: "A single count does not show recovery." },
          { t: "Keep everyone 3 weeks", ok: false, harm: 10, why: "Unnecessary; the criteria decide." }
        ] },
      { type: "choose", tag: "Drugs and fluids", multi: true, q: "Ward rules to issue — select all.", sec: "manage",
        teach: "Paracetamol only (max 4 g/day); no NSAIDs, aspirin or IM injections. B2 fluids 5–7 → 3–5 → 2–3 mL/kg/h by haematocrit; change step by step, never jump; stop by 48 h of the critical phase.",
        options: [
          { t: "Paracetamol only, maximum 4 g/day; no NSAIDs, aspirin or IM injections", ok: true, why: "NSAIDs and IM injections cause bleeding and haematomas.", ref: "Bhutan dengue guideline 2020" },
          { t: "Stepwise fluid ladder guided by haematocrit, never jumping rates, stopping by 48 hours", ok: true, why: "Large jumps or fluid beyond 48 hours cause pulmonary oedema.", ref: "Bhutan dengue guideline; WHO 2009" },
          { t: "Strict input–output charts and haematocrit before and after each rate change", ok: true, why: "Monitoring guides the least fluid needed.", ref: "Bhutan dengue guideline (Annexures)" },
          { t: "Diclofenac for severe body aches", ok: false, harm: 15, why: "NSAIDs are banned in dengue." }
        ] },
      { type: "choose", tag: "Surge", q: "How do you organise the hospital?", sec: "manage",
        teach: "Phuentsholing and southern hospitals in season: dengue ward, daily CBC clinic, triage by phase and warning signs, monitoring charts. Admit special populations (B1) and warning signs (B2); Group A home with daily CBC.",
        options: [
          { t: "Open a dengue ward and a daily CBC clinic; triage by group (A home with daily CBC, B1/B2 admit, C emergency)", ok: true, why: "Grouping uses beds for those at risk while Group A patients are reviewed daily.", ref: "Bhutan dengue guideline 2020" },
          { t: "Admit every febrile patient", ok: false, harm: 10, why: "Group A patients can go home with daily review; admitting all overwhelms the hospital." },
          { t: "Send all dengue patients to Thimphu", ok: false, harm: 15, why: "District and southern hospitals manage most Group B and C patients." },
          { t: "Stop daily CBCs to save reagents", ok: false, harm: 20, pit: "discharge", why: "Daily CBC is how the critical phase is detected." }
        ] },
      { type: "choose", tag: "Report", q: "Reporting and prevention?", sec: "followup",
        teach: "Notify suspected and confirmed cases through NEWARS and VDCP immediately; send RDT-positive samples to RCDC. Prevention: remove breeding sites weekly; repellent; nets for daytime sleep; protect febrile patients from bites.",
        options: [
          { t: "Report through NEWARS and VDCP, send samples to RCDC, and work with the town on weekly removal of breeding sites", ok: true, why: "Reporting and vector control are what end the outbreak.", ref: "Bhutan dengue guideline 2020" },
          { t: "Fogging alone; no reporting needed", ok: false, harm: 15, why: "Dengue is immediately notifiable; source reduction matters." },
          { t: "Advise night-time nets only", ok: false, harm: 10, why: "Aedes bites by day; daytime protection is needed." },
          { t: "Vaccinate all adults with Qdenga", ok: false, harm: 10, why: "TAK-003 is not part of Bhutan's programme and is recommended for ages 6–16 in high-transmission settings." }
        ] }
    ],
    debrief: `<ul><li><b>Defervescence is the danger time</b>; discharge only after 48 h afebrile, improving, rising platelets, stable haematocrit off fluids.</li>
      <li><b>Platelets for bleeding</b> (1 unit/10 kg), not a number; consider only <10,000 (Bhutan guideline).</li>
      <li>Paracetamol only (max 4 g); no NSAIDs, aspirin, IM injections, steroids, papaya leaf.</li>
      <li>Dengue ward, daily CBC clinic, group-based triage; outbreak = 5+ confirmed in 7 days; notify NEWARS/VDCP.</li></ul>`
  });
})();
