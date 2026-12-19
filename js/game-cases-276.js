/* Clinical Quest cases, set 276 (19 Dec 2026, session f75a768b): CONSULTANT band 6 — travel, theatre and everyday
   symptoms. Bus sickness on the Thimphu–Trashigang road (and an older man whose "motion sickness" is a stroke), jet lag
   after a flight east from the USA in a student on insulin, PONV prophylaxis for a high-risk woman, night cramps
   from a diuretic in someone asking for quinine, and milk intolerance that is really new bowel disease in a
   60-year-old. Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not
   in it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Motion sickness ===================== */
  add({
    id: "motion-bus-trashigang-child-vs-old-stroke", chapter: "motion-sickness", chapterTitle: "Motion Sickness — Travel Sickness",
    title: "The long bus to Trashigang", teaser: "A mother is taking her 7-year-old daughter on the two-day bus journey from Thimphu to Trashigang. The girl vomits on every trip. The mother wants a medicine. On the same bus, a 68-year-old man who never had travel sickness suddenly gets dizzy and vomits, with slurred speech and a severe headache.", specialty: "Primary care / Travel medicine", hue: 160, level: 3, diff: 5, band: 6,
    badge: "Sensory Conflict", diagnosis: "Motion sickness (older man: suspected stroke)",
    patient: "Girl, 7 (and man, 68)", setting: "BHU before travel / roadside",
    vitals: { Girl: "well", "Man: speech": "slurred", "Man: headache": "severe", "Man: first episode": "yes" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "A stroke treated as travel sickness loses precious time." },
    objectives: [
      { t: "Prevent motion sickness", stages: [3, 4] },
      { t: "Medicine safely", stages: [5, 6] },
      { t: "Red flags", stages: [7] }
    ],
    pitfalls: [
      { id: "drug", t: "Unsafe antihistamine use." },
      { id: "stroke", t: "Missing a stroke." }
    ],
    intro: "<p>A 7-year-old who vomits on every bus trip; an older man with a <b>first-ever episode, headache and slurred speech</b>.</p>",
    stages: [
      { type: "history", q: "Ask (girl).", hint: "Each step takes about 1 minute.", items: [
        { t: "Pattern, triggers, reading, food, migraine", a: "<b>Vomits on winding roads; reads comics in the back seat; eats a big meal before; no migraine; fine once the bus stops.</b>", k: "key", min: 1, why: "Reading, rear seat, big meals worsen motion sickness; settles when motion stops.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine (girl).", hint: "Each step takes about 1 minute.", items: [
        { t: "Neuro, ears, weight", a: "<b>Normal neurological and ear examination; weight 22 kg.</b>", k: "key", min: 1, why: "Normal exam fits motion sickness; weight guides dosing.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests (girl).", items: [
        { t: "None needed", tier: 1, tat: 5, a: "<b>Clinical diagnosis.</b>", k: "key", why: "Motion sickness is a clinical diagnosis.", sec: "invest" }
      ] },
      { type: "choose", tag: "Why", q: "Explain motion sickness.", sec: "patho",
        teach: "Sensory conflict: inner ear senses motion, eyes or body sense something different → brain mismatch → vomiting centre. People without working inner ears don't get it. Children 2–12 and women most susceptible.",
        options: [
          { t: "The inner ear senses movement the eyes don't — a sensory mismatch", ok: true, why: "The chapter's sensory-conflict mechanism.", ref: "Motion sickness chapter (Merck)" },
          { t: "A stomach infection", ok: false, harm: 10, why: "It settles when motion stops." },
          { t: "A brain disease", ok: false, harm: 10, why: "It's a normal response to motion." },
          { t: "Weak character", ok: false, harm: 10, why: "Almost everyone gets it in rough conditions." }
        ] },
      { type: "choose", tag: "Prevent", multi: true, q: "Non-drug prevention — select all.", sec: "manage",
        teach: "Front seat; look at the horizon/road; no reading or phones; fresh air, avoid smoke; light bland food, no heavy meals; stop and get fresh air at first nausea; adaptation with repeated exposure.",
        options: [
          { t: "Front seat, looking at the road ahead", ok: true, why: "Listed seating and gaze advice.", ref: "Motion sickness chapter (Merck)" },
          { t: "No comics or phones; open the window", ok: true, why: "Listed eye and air advice.", ref: "Motion sickness chapter (Merck)" },
          { t: "Light bland snacks, not a big meal", ok: true, why: "This is the listed food advice.", ref: "Motion sickness chapter (Merck)" },
          { t: "Sit at the back and read to distract her", ok: false, harm: 15, why: "Reading and rear seats worsen symptoms." }
        ] },
      { type: "choose", tag: "Medicine", q: "Promethazine — how?", sec: "drugs",
        teach: "Promethazine (NEML): 1 h before departure, then twice daily; sedating; not under 2 years (respiratory depression); weight-based 2–12 years; not for drivers. Cinnarizine also NEML. Once vomiting, oral drugs work less well.",
        options: [
          { t: "Weight-based dose 1 hour before departure, then twice daily", ok: true, why: "The chapter's timing and weight-based rule for 2–12 years.", ref: "Motion sickness chapter (Merck)" },
          { t: "Give it only after she starts vomiting", ok: false, harm: 15, pit: "drug", why: "Take it before symptoms; oral drugs work less once vomiting." },
          { t: "An adult dose regardless of weight", ok: false, harm: 25, pit: "drug", why: "Dosing is weight-based in children." },
          { t: "Give it to her baby brother, aged 1, too", ok: false, harm: 30, pit: "drug", why: "Not under 2 years — respiratory depression." }
        ] },
      { type: "choose", tag: "Driver", q: "The bus driver also gets queasy — promethazine?", sec: "populations",
        teach: "Promethazine is sedating; not for drivers. Driving itself reduces motion sickness.",
        options: [
          { t: "No — sedating antihistamines are not for drivers", ok: true, why: "The chapter warns against use in drivers.", ref: "Motion sickness chapter" },
          { t: "Yes, a double dose", ok: false, harm: 30, pit: "drug", why: "Sedation endangers passengers." },
          { t: "Yes with alcohol", ok: false, harm: 30, pit: "drug", why: "Dangerous sedative combination." },
          { t: "Cinnarizine and keep driving", ok: false, harm: 25, pit: "drug", why: "Also a sedating antihistamine." }
        ] },
      { type: "choose", tag: "Red flag", q: "The 68-year-old man?", sec: "ddx",
        teach: "Red flag: older person, first-ever episode, headache, weakness, speech or vision change → think stroke or bleed. Motion sickness has no pain, focal weakness, speech or vision disturbance.",
        options: [
          { t: "Think stroke or bleed — emergency transfer", ok: true, why: "First episode at 68 with headache and slurred speech.", ref: "Motion sickness chapter" },
          { t: "Promethazine and keep travelling", ok: false, harm: 30, pit: "stroke", why: "Promethazine would miss a stroke." },
          { t: "Fresh air and rest", ok: false, harm: 30, pit: "stroke", why: "Rest delays emergency stroke care." },
          { t: "Ondansetron and observe", ok: false, harm: 25, pit: "stroke", why: "Treats the symptom, not the stroke." }
        ] }
    ],
    debrief: `<ul><li>Motion sickness = <b>sensory conflict</b>; children 2–12 and women most; worse with migraine, pregnancy.</li>
      <li>Front seat, look ahead, no reading, fresh air, light food, breaks.</li>
      <li>Promethazine/cinnarizine 1 h before; weight-based 2–12 y; <b>not under 2, not for drivers</b>.</li>
      <li><b>Older, first-ever, headache, weakness, speech/vision change → stroke or bleed.</b></li></ul>`
  });

  /* ===================== 2. Jet lag ===================== */
  add({
    id: "jetlag-student-east-insulin-light", chapter: "jet-lag", chapterTitle: "Jet lag",
    title: "Home from America, awake all night", teaser: "A 23-year-old student with type 1 diabetes has flown home to Bhutan from the USA (crossing about 11 time zones eastward). For 4 days she can't sleep at night, is sleepy in the day, and has taken long afternoon naps. She is unsure when to take her long-acting insulin. A friend gave her alcohol to help her sleep.", specialty: "Primary care / Travel medicine", hue: 220, level: 3, diff: 5, band: 6,
    badge: "Light Is the Clock", diagnosis: "Jet lag after eastward travel",
    patient: "Woman, 23", setting: "OPD, JDWNRH",
    vitals: { "Time zones": "~11, eastward", Fever: "none", Glucose: "variable", Mood: "irritable" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Poor sleep habits prolong jet lag; insulin timing errors risk hypoglycaemia." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Reset the clock", stages: [5, 6] },
      { t: "Medicines", stages: [7] }
    ],
    pitfalls: [
      { id: "habits", t: "Habits that prolong jet lag." },
      { id: "insulin", t: "Unsafe insulin advice." }
    ],
    intro: "<p>Night insomnia and day sleepiness after flying <b>east across ~11 time zones</b>; long naps; on insulin.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Direction, zones, sleep, naps, alcohol, medicines, fever", a: "<b>Eastward, about 11 zones; awake at night, sleepy by day; 3-hour afternoon naps; alcohol at night; basal insulin timing unclear; no fever.</b>", k: "key", min: 1, why: "Direction, zones, sleep pattern; fixed-time medicines like insulin; alcohol.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "General, temperature, glucose", a: "<b>Well; afebrile; glucose 4.2–14 mmol/L over days.</b>", k: "key", min: 1, why: "Exclude fever (traveller's infection).", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Clinical diagnosis", tier: 1, tat: 5, a: "<b>Jet lag.</b>", k: "key", why: "Jet lag is a clinical diagnosis.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Why is it so bad?", sec: "glance",
        teach: "Jet lag follows travel across > 2 time zones; eastward worse than westward. The clock shifts only about 1–1.5 hours per day; light is the strongest synchroniser.",
        options: [
          { t: "Eastward travel across many zones; the clock shifts only 1–1.5 h per day", ok: true, why: "The chapter's mechanism and direction rule.", ref: "Jet lag chapter (Merck)" },
          { t: "Westward is always worse", ok: false, harm: 10, why: "Eastward travel is worse." },
          { t: "It's malaria", ok: false, harm: 10, why: "There's no fever to suggest malaria." },
          { t: "It's altitude illness", ok: false, harm: 10, why: "No headache from altitude arrival." }
        ] },
      { type: "choose", tag: "Reset", multi: true, q: "Reset the clock — select all.", sec: "manage",
        teach: "On arrival: adopt local times, alarm to avoid oversleeping, outdoor daylight, no long daytime naps; morning light after eastward flights. Limit caffeine and alcohol.",
        options: [
          { t: "Live on local time at once; alarm to avoid oversleeping", ok: true, why: "This is the listed arrival advice.", ref: "Jet lag chapter (NHS)" },
          { t: "Morning outdoor daylight (after an eastward flight)", ok: true, why: "Light is the strongest synchroniser.", ref: "Jet lag chapter (Merck)" },
          { t: "No long daytime naps; no alcohol to sleep", ok: true, why: "These are listed habits to avoid.", ref: "Jet lag chapter (NHS)" },
          { t: "Evening bright light after flying east", ok: false, harm: 10, pit: "habits", why: "Evening light is for westward flights." }
        ] },
      { type: "choose", tag: "Next trip", q: "She flies back east to Australia next year for a 3-day conference. Advice?", sec: "manage",
        teach: "Before travel: shift bed and wake times towards the destination (earlier for east, later for west) for a few days. In flight: water, walk, sleep if night at destination; limit caffeine and alcohol. Short trips (2–3 days): consider staying on home time.",
        options: [
          { t: "For a 2–3 day trip consider staying on home time; otherwise shift bedtime earlier for a few days before flying east", ok: true, why: "The chapter's pre-travel and short-trip advice.", ref: "Jet lag chapter (Merck; NHS)" },
          { t: "Shift bedtime later before flying east", ok: false, harm: 10, pit: "habits", why: "Going east, bedtime shifts earlier." },
          { t: "Drink alcohol on the flight to sleep", ok: false, harm: 15, pit: "habits", why: "Alcohol should be limited in flight." },
          { t: "Stay awake the whole flight regardless of time", ok: false, harm: 10, pit: "habits", why: "Sleep if it is night at the destination." }
        ] },
      { type: "choose", tag: "Insulin", q: "Her basal insulin?", sec: "drugs",
        teach: "Medicines with fixed timing (insulin, contraceptive pill, anticonvulsants, immunosuppressants): adjust timing with the team.",
        options: [
          { t: "Plan the timing change with her diabetes team, monitoring glucose", ok: true, why: "The chapter advises adjusting insulin with the team.", ref: "Jet lag chapter (expert opinion)" },
          { t: "Stop insulin until she adjusts", ok: false, harm: 30, pit: "insulin", why: "Type 1 diabetes needs basal insulin — DKA risk." },
          { t: "Double the dose to cover the gap", ok: false, harm: 30, pit: "insulin", why: "Doubling insulin risks hypoglycaemia." },
          { t: "Take it whenever she wakes", ok: false, harm: 15, pit: "insulin", why: "Needs a planned schedule." }
        ] },
      { type: "choose", tag: "Melatonin", q: "Melatonin or sleeping tablets?", sec: "populations",
        teach: "Melatonin 0.5–5 mg at local bedtime 2–5 nights (Merck may help; NHS not recommended). Short-acting hypnotic 1–3 nights if severe (dependence risk). Insomnia > 2–3 weeks → insomnia disorder.",
        options: [
          { t: "Optional melatonin at local bedtime for a few nights; hypnotic only 1–3 nights if severe", ok: true, why: "The chapter's cautious medicine options.", ref: "Jet lag chapter (Merck; NHS)" },
          { t: "Zolpidem nightly for 3 months", ok: false, harm: 20, pit: "habits", why: "Short-term only — dependence risk." },
          { t: "Alcohol nightly", ok: false, harm: 20, pit: "habits", why: "Alcohol worsens sleep quality." },
          { t: "Melatonin 50 mg", ok: false, harm: 20, why: "Tenfold the 5 mg upper dose." }
        ] }
    ],
    debrief: `<ul><li>Jet lag: &gt; 2 time zones; <b>east worse than west</b>; clock shifts ~1–1.5 h/day.</li>
      <li>Local time at once, <b>morning light after flying east</b> (evening after west), no long naps, limit alcohol/caffeine.</li>
      <li>Fixed-time medicines (insulin, pill, anticonvulsants): plan with the team.</li>
      <li>Melatonin 0.5–5 mg optional; hypnotic 1–3 nights only.</li></ul>`
  });

  /* ===================== 3. PONV ===================== */
  add({
    id: "ponv-woman-nonsmoker-history-apfel4", chapter: "ponv", chapterTitle: "Postoperative nausea and vomiting (PONV)",
    title: "She vomited for a day after her last operation", teaser: "A 34-year-old non-smoking woman is booked for laparoscopic gallbladder surgery. After a previous operation she vomited for a day, and she gets car sick. She will need opioids afterwards. She has been told to fast from midnight including water.", specialty: "Anaesthesia", hue: 250, level: 3, diff: 5, band: 6,
    badge: "Apfel Four", diagnosis: "High PONV risk (Apfel 4)",
    patient: "Woman, 34", setting: "Pre-anaesthetic clinic, JDWNRH",
    vitals: { Apfel: "4/4", Surgery: "laparoscopic cholecystectomy", Diabetes: "no", ECG: "QTc normal" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Untreated PONV delays recovery and discharge." },
    objectives: [
      { t: "Score risk", stages: [3, 4] },
      { t: "Prophylaxis", stages: [5, 6] },
      { t: "Rescue", stages: [7] }
    ],
    pitfalls: [
      { id: "single", t: "Inadequate prophylaxis." },
      { id: "rescue", t: "Wrong rescue or dose." }
    ],
    intro: "<p>Female, non-smoker, previous PONV and motion sickness, postoperative opioids: <b>Apfel 4</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Sex, smoking, previous PONV/motion sickness, opioids, diabetes, QT drugs", a: "<b>Female; non-smoker; vomited after previous surgery; car sick; opioids planned; not diabetic; no QT-prolonging drugs.</b>", k: "key", min: 1, why: "Apfel factors: female, non-smoker, history PONV/motion sickness, postoperative opioids.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Airway, general", a: "<b>Unremarkable.</b>", k: "key", min: 1, why: "Score risk at the pre-op visit; plan anaesthesia.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ECG (QT before ondansetron)", tier: 1, tat: 15, a: "<b>QTc 420 ms.</b>", k: "key", why: "Ondansetron can prolong QT.", sec: "drugs" }
      ] },
      { type: "choose", tag: "Score", q: "Her Apfel score?", sec: "glance",
        teach: "Apfel 0–4: female, non-smoker, history of PONV/motion sickness, postoperative opioids. High risk → 2+ drugs.",
        options: [
          { t: "4 — high risk", ok: true, why: "All four Apfel factors are present.", ref: "PONV chapter (Apfel)" },
          { t: "1", ok: false, harm: 15, pit: "single", why: "She has all four factors." },
          { t: "0", ok: false, harm: 20, pit: "single", why: "She has all four factors." },
          { t: "2", ok: false, harm: 10, pit: "single", why: "She has all four factors." }
        ] },
      { type: "choose", tag: "Fasting", q: "Fasting from midnight including water?", sec: "manage",
        teach: "Allow clear fluids until 2 hours before (NICE). Long fasting still common.",
        options: [
          { t: "No — clear fluids allowed until 2 hours before surgery", ok: true, why: "The chapter's NICE fasting advice.", ref: "PONV chapter (NICE)" },
          { t: "Nothing for 24 hours", ok: false, harm: 15, why: "Prolonged fasting is unnecessary." },
          { t: "Solid food until 30 minutes before", ok: false, harm: 20, why: "Solid food so late is unsafe for anaesthesia." },
          { t: "Fasting doesn't matter", ok: false, harm: 15, why: "Fasting rules prevent aspiration." }
        ] },
      { type: "choose", tag: "Prophylaxis", multi: true, q: "Prophylaxis plan — select all.", sec: "drugs",
        teach: "High risk: 2+ drugs. Dexamethasone 4–8 mg at induction + ondansetron 4 mg at end. Reduce baseline risk: regional, TIVA, opioid-sparing; reduce nitrous and volatiles. Ondansetron: QT; dexamethasone: glucose.",
        options: [
          { t: "Dexamethasone 4–8 mg at induction", ok: true, why: "The chapter's first prophylactic agent and dose.", ref: "PONV chapter (expert opinion)" },
          { t: "Ondansetron 4 mg at the end of surgery", ok: true, why: "The chapter's second agent and dose.", ref: "PONV chapter (expert opinion)" },
          { t: "Opioid-sparing analgesia, TIVA, avoid nitrous", ok: true, why: "Reduce baseline risk (consensus).", ref: "PONV chapter (consensus)" },
          { t: "Ondansetron 40 mg", ok: false, harm: 30, pit: "rescue", why: "Tenfold the 4 mg dose — QT risk." }
        ] },
      { type: "choose", tag: "Rescue", q: "She vomits in recovery despite prophylaxis.", sec: "manage",
        teach: "Rescue with a different class: metoclopramide or promethazine if ondansetron given. Check other causes: hypotension, hypoglycaemia, pain, ileus.",
        options: [
          { t: "A different class — metoclopramide or promethazine — and check BP, glucose, pain", ok: true, why: "Rescue with another class; exclude other causes.", ref: "PONV chapter" },
          { t: "Repeat ondansetron straight away", ok: false, harm: 15, pit: "rescue", why: "Use a different class for rescue." },
          { t: "More opioid", ok: false, harm: 20, pit: "rescue", why: "More opioid worsens PONV." },
          { t: "Ignore it", ok: false, harm: 15, why: "Treat and look for causes." }
        ] },
      { type: "choose", tag: "Young", q: "Using metoclopramide in a 16-year-old — the caution?", sec: "populations",
        teach: "Metoclopramide: dystonia in the young. Children: tonsillectomy and strabismus surgery are high risk.",
        options: [
          { t: "Risk of dystonia in young people", ok: true, why: "The chapter's metoclopramide caution.", ref: "PONV chapter" },
          { t: "QT prolongation is the main issue", ok: false, harm: 10, why: "That's ondansetron's caution." },
          { t: "High blood glucose", ok: false, harm: 10, why: "That's dexamethasone's caution." },
          { t: "None", ok: false, harm: 10, why: "Dystonia is a known risk." }
        ] }
    ],
    debrief: `<ul><li><b>Apfel</b>: female, non-smoker, prior PONV/motion sickness, post-op opioids (0–4).</li>
      <li>High risk: 2+ drugs — dexamethasone 4–8 mg at induction + ondansetron 4 mg at end; reduce opioids, nitrous, volatiles.</li>
      <li>Rescue with a <b>different class</b> (metoclopramide, promethazine); check BP, glucose, pain, ileus.</li>
      <li>Clear fluids until 2 h before; ondansetron QT, dexamethasone glucose, metoclopramide dystonia.</li></ul>`
  });

  /* ===================== 4. Night cramps ===================== */
  add({
    id: "cramps-diuretic-quinine-request-stretch", chapter: "nocturnal-leg-cramps", chapterTitle: "Night-time leg cramps",
    title: "She wants quinine for her cramps", teaser: "A 70-year-old woman wakes most nights with sudden painful hardening of her calf, relieved by standing and stretching. She started a diuretic for blood pressure 2 months ago. A friend says malaria tablets (quinine) fix cramps.", specialty: "Primary care", hue: 100, level: 3, diff: 5, band: 6,
    badge: "Stretch Not Quinine", diagnosis: "Nocturnal leg cramps, drug-related (diuretic, low potassium/magnesium)",
    patient: "Woman, 70", setting: "OPD, district hospital",
    vitals: { Calf: "normal, no swelling", Pulses: "present", K: "3.2 mmol/L", Mg: "low" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Unsafe treatment or missed mimics cause harm." },
    objectives: [
      { t: "Cramps or mimic", stages: [3, 4] },
      { t: "Cause and prevention", stages: [5, 6] },
      { t: "Medicines", stages: [7] }
    ],
    pitfalls: [
      { id: "quinine", t: "Quinine or unnecessary drugs." },
      { id: "mimic", t: "Missing DVT/claudication/RLS." }
    ],
    intro: "<p>Night calf cramps relieved by stretching, started after a <b>diuretic</b>; asks for <b>quinine</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pattern, relief, urge to move, walking pain, swelling, medicines", a: "<b>Sudden hard painful calf at night, seconds to minutes, relieved by standing; no urge to move legs; no pain on walking; no swelling; started bendroflumethiazide 2 months ago; no alcohol.</b>", k: "key", min: 1, why: "Hard painful muscle relieved by stretch; check medicines; exclude RLS and claudication.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pulses, calves, reflexes, wasting", a: "<b>Pulses present; calves soft, not swollen or tender; reflexes normal; no wasting or fasciculations.</b>", k: "key", min: 1, why: "Pulses, calves, reflexes, wasting, fasciculations.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Electrolytes (Na, K, Ca, Mg)", tier: 1, tat: 120, a: "<b>K 3.2 mmol/L, Mg low; Na and Ca normal.</b>", k: "key", why: "Check electrolytes when on diuretics.", sec: "invest" }
      ] },
      { type: "choose", tag: "Cramp or mimic", q: "Diagnosis?", sec: "ddx",
        teach: "Cramps: sudden painful hard muscle, relieved by stretching. RLS: urge to move, no hard muscle. Claudication: pain walking, relieved by rest, weak pulses. DVT: swollen tender calf.",
        options: [
          { t: "Nocturnal leg cramps linked to the diuretic and low K/Mg", ok: true, why: "Hard muscle relieved by stretching, after a diuretic.", ref: "Cramps chapter (Merck)" },
          { t: "Restless legs", ok: false, harm: 10, pit: "mimic", why: "No urge to move; the muscle hardens." },
          { t: "Claudication", ok: false, harm: 10, pit: "mimic", why: "Pulses present; no walking pain." },
          { t: "DVT", ok: false, harm: 10, pit: "mimic", why: "Calf isn't swollen or tender." }
        ] },
      { type: "choose", tag: "During", q: "What to do during a cramp?", sec: "patho",
        teach: "During cramp: pull toes upward, stand on the leg, massage — stretch inhibits motor neurons.",
        options: [
          { t: "Pull the toes up, stand on the leg, massage", ok: true, why: "Stretching inhibits the motor neurons.", ref: "Cramps chapter (Merck)" },
          { t: "Point the toes harder", ok: false, harm: 10, why: "Plantar flexion shortens the muscle further." },
          { t: "Take a quinine tablet", ok: false, harm: 25, pit: "quinine", why: "Quinine should not be used for cramps." },
          { t: "Apply a tight bandage", ok: false, harm: 10, why: "Not listed; stretching works." }
        ] },
      { type: "choose", tag: "Prevent", multi: true, q: "Prevention — select all.", sec: "manage",
        teach: "Calf stretches before bed and 3 times daily; fluids after exercise; loose bedclothes; stop or change causative medicines; correct electrolytes.",
        options: [
          { t: "Calf stretches before bed and 3 times daily", ok: true, why: "The chapter's prevention routine.", ref: "Cramps chapter (Merck)" },
          { t: "Review the diuretic with her BP plan", ok: true, why: "Stop or change causative medicines.", ref: "Cramps chapter" },
          { t: "Correct the low potassium and magnesium", ok: true, why: "Correct electrolyte deficits.", ref: "Cramps chapter" },
          { t: "Tight tucked-in bedclothes", ok: false, harm: 10, why: "Loose bedclothes are advised." }
        ] },
      { type: "choose", tag: "Quinine", q: "Her request for quinine?", sec: "drugs",
        teach: "Avoid quinine (NEML for malaria — not for cramps). No routine medicines. Magnesium/calcium only if deficient. Diazepam not recommended.",
        options: [
          { t: "No — quinine shouldn't be used for cramps; it's for malaria", ok: true, why: "The chapter says avoid quinine.", ref: "Cramps chapter (Merck; Bhutan note)" },
          { t: "Yes, quinine nightly", ok: false, harm: 25, pit: "quinine", why: "Quinine is not for cramps." },
          { t: "Diazepam at night", ok: false, harm: 20, pit: "quinine", why: "Diazepam is not recommended." },
          { t: "Magnesium for everyone with cramps", ok: false, harm: 10, why: "Only if deficient — she is, so correct it." }
        ] },
      { type: "choose", tag: "Others", q: "Which conditions also cause cramps?", sec: "populations",
        teach: "Pregnancy, cirrhosis, CKD, diabetes, hypothyroidism, neuropathy; dehydration, dialysis; statins, salbutamol. Older adults: cramps increase with age.",
        options: [
          { t: "Pregnancy, cirrhosis, kidney disease, diabetes, hypothyroidism", ok: true, why: "The chapter's disease list.", ref: "Cramps chapter (expert opinion)" },
          { t: "Asthma only", ok: false, harm: 10, why: "Salbutamol can, but many diseases do." },
          { t: "Only young athletes get cramps", ok: false, harm: 10, why: "Cramps increase with age." },
          { t: "Cramps never have a cause", ok: false, harm: 10, why: "Medicines and diseases cause many." }
        ] }
    ],
    debrief: `<ul><li>Night cramps: sudden hard painful calf, <b>relieved by stretching</b>.</li>
      <li>Exclude restless legs, claudication, DVT; check medicines (diuretics) and electrolytes.</li>
      <li>Stretch before bed and 3×/day, loose bedclothes, change the drug, correct K/Mg.</li>
      <li><b>No quinine</b>, no diazepam; supplements only if deficient.</li></ul>`
  });

  /* ===================== 5. Lactose intolerance vs red flags ===================== */
  add({
    id: "lactose-60-new-milk-symptoms-blood-weight", chapter: "lactose-intolerance", chapterTitle: "Lactose intolerance",
    title: "Suddenly milk tea upsets him", teaser: "A 60-year-old man has enjoyed suja (butter tea) all his life. Over 3 months, milk now gives him bloating and loose stools. He has lost 5 kg and noticed blood in his stool twice. A friend said it's lactose intolerance — just stop milk. His 25-year-old niece gets wind and loose stools only after a large glass of milk.", specialty: "Gastroenterology", hue: 40, level: 3, diff: 5, band: 6,
    badge: "New at Sixty Look Deeper", diagnosis: "Red-flag bowel symptoms (colorectal cancer/IBD) — not simple lactose intolerance; niece: primary lactose intolerance",
    patient: "Man, 60 (and niece, 25)", setting: "Medical OPD, JDWNRH",
    vitals: { Weight: "-5 kg", Blood: "in stool", Age: "60", Hb: "10.2" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "A cancer progresses while blamed on milk." },
    objectives: [
      { t: "Red flags first", stages: [3, 4] },
      { t: "Investigate", stages: [5, 6] },
      { t: "True lactose intolerance", stages: [7] }
    ],
    pitfalls: [
      { id: "milk", t: "Blaming milk despite red flags." },
      { id: "allergy", t: "Confusing with allergy." }
    ],
    intro: "<p><b>New</b> dairy-related symptoms at 60 with <b>weight loss and rectal bleeding</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, dairy link, blood, weight, other foods, recent diarrhoea", a: "<b>New over 3 months; symptoms also with other foods; blood twice; 5 kg weight loss; no recent gastroenteritis; no family coeliac disease.</b>", k: "key", min: 1, why: "Blood, weight loss, age > 50 are red flags; new symptoms in older adults → exclude other disease.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pallor, abdomen, rectal exam", a: "<b>Pale; mild left iliac fossa tenderness; rectal exam: blood on glove, no mass.</b>", k: "key", min: 1, why: "Pallor and rectal blood need investigation.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC, ferritin, CRP; colonoscopy", tier: 3, tat: 240, a: "<b>Iron-deficiency anaemia (Hb 10.2); colonoscopy: sigmoid carcinoma.</b>", k: "key", why: "Red flags need colonoscopy.", sec: "invest" }
      ] },
      { type: "choose", tag: "Red flags", q: "Is this lactose intolerance?", sec: "glance",
        teach: "IBD, cancer: blood, weight loss, age > 50 (NHS red flags). Older adults: new symptoms → exclude other disease. Primary intolerance is often recognised early in life.",
        options: [
          { t: "No — blood, weight loss and age over 50 are red flags", ok: true, why: "The chapter's NHS red flags.", ref: "Lactose chapter (NHS)" },
          { t: "Yes — stop milk", ok: false, harm: 30, pit: "milk", why: "Stopping milk misses bowel cancer." },
          { t: "Cow's milk allergy", ok: false, harm: 15, pit: "allergy", why: "Allergy causes rash, wheeze, anaphylaxis — mostly infants." },
          { t: "IBS", ok: false, harm: 20, pit: "milk", why: "Red flags exclude a simple IBS label." }
        ] },
      { type: "choose", tag: "Investigate", q: "Next?", sec: "invest",
        teach: "Exclude other disease: IBD, cancer, coeliac (secondary deficiency), giardiasis.",
        options: [
          { t: "Urgent colonoscopy and bloods", ok: true, why: "Red flags need colonoscopy.", ref: "Lactose chapter (NHS red flags)" },
          { t: "Lactose-free milk trial for 6 months", ok: false, harm: 30, pit: "milk", why: "A long milk trial delays diagnosis." },
          { t: "Lactase drops", ok: false, harm: 25, pit: "milk", why: "Treats the wrong problem." },
          { t: "Probiotics only", ok: false, harm: 25, pit: "milk", why: "Probiotics alone miss the cancer." }
        ] },
      { type: "choose", tag: "Secondary", multi: true, q: "Causes of secondary lactase deficiency — select all.", sec: "ddx",
        teach: "Secondary: after mucosal damage — coeliac, tropical sprue, gastroenteritis (giardiasis); recovers as the bowel heals.",
        options: [
          { t: "Coeliac disease", ok: true, why: "Mucosal damage causes secondary deficiency.", ref: "Lactose chapter (Merck)" },
          { t: "Gastroenteritis, including giardiasis", ok: true, why: "Post-infectious secondary deficiency.", ref: "Lactose chapter" },
          { t: "Tropical sprue", ok: true, why: "A listed cause of mucosal damage.", ref: "Lactose chapter (Merck)" },
          { t: "Eating cheese", ok: false, harm: 10, why: "Cheese doesn't cause lactase deficiency." }
        ] },
      { type: "choose", tag: "Mechanism", q: "Why does lactose cause symptoms in true intolerance?", sec: "patho",
        teach: "Undigested lactose draws water into the bowel (osmotic diarrhoea); colonic bacteria ferment it to hydrogen, CO2 and methane — gas, bloating, pain. Usually needs > 250–375 mL milk.",
        options: [
          { t: "Undigested lactose draws water in and is fermented to gas", ok: true, why: "The chapter's osmotic and fermentation mechanism.", ref: "Lactose chapter (Merck)" },
          { t: "An immune allergy", ok: false, harm: 15, pit: "allergy", why: "It's an enzyme deficiency, not allergy." },
          { t: "Bowel bleeding", ok: false, harm: 10, why: "Lactose intolerance doesn't cause bleeding." },
          { t: "Liver failure", ok: false, harm: 10, why: "Liver failure is not related here." }
        ] },
      { type: "choose", tag: "Niece", q: "The 25-year-old niece with symptoms only after a large glass of milk?", sec: "populations",
        teach: "Lactase deficiency is the usual adult state; symptoms usually need > 250–375 mL milk. Reduce to tolerated amount, spread through the day, with meals; curd/yoghurt and aged cheese (datshi) usually tolerated; lactose-free milk or lactase; maintain calcium and vitamin D.",
        options: [
          { t: "Primary lactose intolerance — smaller portions with meals; curd and aged cheese are usually fine; keep calcium up", ok: true, why: "The chapter's management of primary intolerance.", ref: "Lactose chapter (Merck; expert opinion)" },
          { t: "Avoid all dairy forever including curd", ok: false, harm: 15, why: "Curd and aged cheese are usually tolerated." },
          { t: "Adrenaline pen", ok: false, harm: 20, pit: "allergy", why: "Lactose intolerance is not an allergy." },
          { t: "Urgent colonoscopy", ok: false, harm: 10, why: "Young, no red flags, clear milk link." }
        ] }
    ],
    debrief: `<ul><li>Lactase deficiency is the usual adult state; symptoms usually need &gt; 250–375 mL milk.</li>
      <li><b>New symptoms at &gt; 50, blood, weight loss → exclude cancer/IBD</b> — don't just stop milk.</li>
      <li>Secondary: coeliac, gastroenteritis/giardia, sprue — recovers.</li>
      <li>Not an allergy; smaller portions, curd and aged cheese, lactose-free milk; keep calcium and vitamin D.</li></ul>`
  });
})();
