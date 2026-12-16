/* Clinical Quest cases, set 19 (17 Dec 2026): Student-year (band 1) OPD cases, fifth set —
   panic disorder, migraine, allergic rhinitis in a child, antenatal booking after pre-eclampsia.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Panic disorder ===================== */
  add({
    id: "panic-bus", chapter: "anxiety-adult", chapterTitle: "Anxiety and panic — adults",
    title: "Third visit to the emergency room", teaser: "A young civil servant keeps coming in with a racing heart and numb hands, sure she is having a heart attack.", specialty: "Psychiatry", hue: 170, level: 1, diff: 1, band: 1,
    badge: "Name the Alarm", diagnosis: "Panic disorder with early agoraphobic avoidance",
    patient: "Woman, 29 years, civil servant", setting: "Thimphu OPD, after three ER visits",
    vitals: { BP: "118/74", Pulse: "92", SpO2: "99%" }, start: 60, target: 30,
    objectives: [
      { t: "Exclude physical causes once, then name panic disorder", stages: [2, 3] },
      { t: "Explain the panic cycle and treat with psychological care first", stages: [4, 5] },
      { t: "Use an SSRI safely; avoid long-term benzodiazepines", stages: [6, 7] },
      { t: "Never assume panic in a patient with cardiac risk", stages: [8] }
    ],
    pitfalls: [
      { id: "repeat-tests", t: "Repeating tests at every visit: it reinforces the fear." },
      { id: "benzo", t: "Long-term benzodiazepines for panic disorder." },
      { id: "propranolol-asthma", t: "Propranolol in someone with asthma." },
      { id: "assume-panic", t: "Labelling chest pain as panic in an older person with cardiac risk." }
    ],
    intro: "<p>A 29-year-old civil servant has been to the emergency room <b>three times in two months</b> with sudden palpitations, chest tightness and numb hands, each time sure it was a heart attack. Her ECGs were normal.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "How do attacks start and how long do they last?", a: "<b>Out of the blue; peak within minutes; gone in 20 minutes.</b>", k: "key", why: "Unexpected surges peaking within minutes are panic attacks.", sec: "overview" },
        { t: "What happens between attacks?", a: "<b>Worries about the next one; has stopped taking the bus.</b>", k: "key", why: "Fear of further attacks and avoidance turn attacks into panic disorder.", sec: "overview" },
        { t: "Caffeine, alcohol, cannabis, other substances?", a: "Five cups of strong coffee a day.", k: "key", why: "Caffeine and substance use cause or worsen anxiety; ask every patient.", sec: "ddx" },
        { t: "Weight loss, heat intolerance, tremor?", a: "No.", k: "key", why: "These suggest hyperthyroidism.", sec: "ddx" },
        { t: "Low mood, loss of interest, thoughts of self-harm?", a: "Some low mood; no thoughts of self-harm.", k: "ok", why: "Depression often coexists; screen and ask.", sec: "complications" },
        { t: "Asthma?", a: "Yes, mild asthma.", k: "ok", why: "Matters for drug choice: propranolol is avoided in asthma.", sec: "manage" },
        { t: "Her office floor number", a: "—", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Do the minimum, once.", items: [
        { t: "ECG (review the previous ones)", tier: 1, tat: 10, a: "<b>Normal sinus rhythm, as before.</b>", k: "key", why: "Palpitations and chest tightness need an ECG — once.", sec: "invest" },
        { t: "Blood glucose", tier: 1, tat: 5, a: "Normal.", k: "key", why: "Hypoglycaemia can mimic panic.", sec: "invest" },
        { t: "TSH", tier: 2, tat: 60, a: "Normal.", k: "ok", why: "Excludes hyperthyroidism.", sec: "invest" },
        { t: "Coronary angiogram", tier: 3, tat: 1440, a: "—", k: "low", why: "Not indicated: young, no risk factors, normal ECGs; repeated tests feed the fear." }
      ] },
      { type: "choose", tag: "Diagnose", q: "Recurrent unexpected attacks peaking within minutes, fear of the next, avoiding the bus, normal tests. What is it?", sec: "overview",
        teach: "Panic disorder: recurrent unexpected surges of intense fear peaking within minutes, then worry about further attacks and avoidance. One attack alone is not panic disorder.",
        options: [
          { t: "Panic disorder with early agoraphobic avoidance", ok: true, why: "Recurrent attacks plus persistent worry and avoidance.", ref: "Bhutan STG 2024 §10.2.3; NICE CG113" },
          { t: "Heart disease: refer for an angiogram", ok: false, harm: 10, pit: "repeat-tests", why: "Young, no risk factors, repeatedly normal ECGs: more tests reinforce fear." },
          { t: "Generalised anxiety disorder", ok: false, why: "GAD is constant worry about many things for 6 months, not discrete attacks." },
          { t: "Nothing wrong: tell her it is all in her head", ok: false, harm: 10, why: "The symptoms are real and treatable; dismissal drives more ER visits." }
        ] },
      { type: "choose", tag: "Results", q: "How do you handle the normal results?", sec: "invest",
        teach: "Do the minimum needed to exclude physical causes, once, and explain the results — repeated tests reinforce fear.",
        options: [
          { t: "Explain clearly that her heart is healthy, then name the problem: panic attacks are real but not dangerous", ok: true, why: "Clear explanation ends the cycle of tests and reassurance.", ref: "NICE CG113" },
          { t: "Repeat the ECG at every attack", ok: false, harm: 10, pit: "repeat-tests", why: "Repeated tests suggest doctors suspect something and feed the fear." },
          { t: "Order an echo, Holter and CT 'just to be sure'", ok: false, harm: 10, pit: "repeat-tests", why: "Unnecessary tests reinforce health anxiety." },
          { t: "Say nothing about the diagnosis", ok: false, why: "Naming the problem is the first step of treatment." }
        ] },
      { type: "choose", tag: "The cycle", q: "Why do her hands go numb and her chest tighten?", sec: "patho",
        teach: "The anxiety cycle: a trigger fires the threat system (adrenaline, fast heart, fast breathing); over-breathing lowers carbon dioxide, causing tingling, light-headedness and chest tightness, which are read as danger and feed more fear. Avoidance brings short relief but keeps the fear going.",
        options: [
          { t: "Adrenaline and over-breathing lower CO₂, causing tingling and chest tightness, which she reads as danger — and the fear fuels more symptoms", ok: true, why: "Understanding the sensations is how CBT breaks the cycle.", ref: "Chapter pathophysiology" },
          { t: "Her heart is failing during attacks", ok: false, why: "Her ECGs are normal; the symptoms come from the alarm response." },
          { t: "Low oxygen causes it", ok: false, why: "SpO₂ is normal; low CO₂ from over-breathing causes the tingling." },
          { t: "Avoiding the bus is a good long-term solution", ok: false, why: "Avoidance keeps the fear going." }
        ] },
      { type: "choose", tag: "First treatment", multi: true, q: "What does everyone with panic disorder get? Select all.", sec: "manage", heal: 10,
        teach: "Psychoeducation; slow breathing (in for about 4 seconds, out for about 6) and muscle relaxation; reduce caffeine; stop alcohol used to calm nerves; exercise and regular sleep; gradually face feared situations. CBT where available.",
        options: [
          { t: "Psychoeducation: the symptoms are the body's alarm system, real but not dangerous", ok: true, why: "The STG and NICE start with education for everyone.", ref: "Bhutan STG 2024 §10.2.3; NICE CG113" },
          { t: "Slow breathing practice and progressive muscle relaxation", ok: true, why: "Calms the alarm response and over-breathing." },
          { t: "Cut down the strong coffee", ok: true, why: "Caffeine triggers and worsens anxiety." },
          { t: "Gradually return to taking the bus", ok: true, why: "Facing feared situations ends avoidance." },
          { t: "Avoid buses and crowds for good", ok: false, why: "Avoidance maintains panic disorder." }
        ] },
      { type: "choose", tag: "Medicine", scene: "<p><b>Six weeks later</b> attacks are fewer but still weekly, and she would like a medicine as well.</p>", q: "Which medicine?", sec: "manage", heal: 10,
        teach: "Fluoxetine (NEML) 20 mg each morning after food; in panic some start at 10 mg to avoid a jittery first week. Under 30: warn about a small early rise in suicidal thinking, see within 1 week and weekly for the first month. Do not stop suddenly.",
        options: [
          { t: "Fluoxetine (starting low, 10–20 mg each morning), review within 1 week, weekly for the first month as she is under 30", ok: true, why: "An SSRI is the drug choice; under-30s need early review for suicidal thinking.", ref: "Bhutan STG 2024 §10.2.3; NICE CG113" },
          { t: "Diazepam 5 mg three times daily for months", ok: false, harm: 15, pit: "benzo", why: "Benzodiazepines are not for panic disorder or long-term use; dependence follows." },
          { t: "Propranolol 40 mg twice daily", ok: false, harm: 15, pit: "propranolol-asthma", why: "She has asthma, and propranolol is not a treatment for panic disorder." },
          { t: "An antipsychotic at night", ok: false, harm: 10, why: "Antipsychotics are not used for anxiety in primary care." }
        ] },
      { type: "choose", tag: "In an attack", scene: "<p>She arrives in the ER mid-attack: shaking, breathing fast, terrified, SpO₂ 99%, glucose normal.</p>", q: "What do you do?", sec: "manage",
        teach: "Acute panic attack: calm, quiet space; check vital signs and glucose; explain what is happening; coach slow breathing; avoid injections and benzodiazepines where possible; do not admit; give written information and follow-up.",
        options: [
          { t: "Quiet room, explain, coach slow breathing, no injection, send home with written information and follow-up", ok: true, why: "Supports her while reinforcing that the attack is not dangerous.", ref: "NICE CG113" },
          { t: "IV diazepam and admit overnight", ok: false, harm: 10, pit: "benzo", why: "Injections, benzodiazepines and admission reinforce the idea that attacks are dangerous." },
          { t: "Full cardiac work-up again", ok: false, harm: 10, pit: "repeat-tests", why: "Tests were done and normal; repeating them feeds the fear." },
          { t: "Paper bag rebreathing for 30 minutes", ok: false, why: "Coached slow breathing is advised, not prolonged rebreathing." }
        ] },
      { type: "choose", tag: "Not panic", scene: "<p><b>A 58-year-old smoker with diabetes</b> says he is 'just anxious'. He has crushing chest pain for 30 minutes and is sweating.</p>", q: "What first?", sec: "ddx",
        teach: "Never assume panic in a patient with cardiac risk: older age, risk factors, exertional or crushing pain mean acute coronary syndrome until proved otherwise.",
        options: [
          { t: "Treat as possible acute coronary syndrome: ECG now and the chest pain pathway", ok: true, why: "Age, smoking, diabetes and crushing pain are cardiac until proved otherwise.", ref: "Chapter differential diagnosis" },
          { t: "Breathing exercises and reassurance", ok: false, harm: 30, pit: "assume-panic", why: "Missing a heart attack can be fatal." },
          { t: "Diazepam and home", ok: false, harm: 30, pit: "assume-panic", why: "Sedating a possible MI and sending him home is dangerous." },
          { t: "Fluoxetine and review in 4 weeks", ok: false, harm: 25, pit: "assume-panic", why: "Fluoxetine takes weeks; a possible heart attack needs an ECG now." }
        ] }
    ],
    debrief: `<ul><li><b>Panic disorder:</b> recurrent unexpected attacks peaking within minutes, then fear of more and avoidance.</li>
      <li><b>Exclude physical causes once</b> (ECG, glucose, TSH as needed) and explain — repeated tests feed fear.</li>
      <li><b>Everyone:</b> psychoeducation, slow breathing, less caffeine, face feared situations; CBT where available.</li>
      <li><b>SSRI:</b> fluoxetine (start low in panic); under 30 review weekly at first. <b>No long-term benzodiazepines.</b> No propranolol in asthma.</li>
      <li><b>Cardiac risk + chest pain:</b> never assume panic.</li></ul>`
  });

  /* ===================== 2. Migraine ===================== */
  add({
    id: "migraine-teacher", chapter: "headache-adult", chapterTitle: "Headache and migraine — adults",
    title: "The dark room", teaser: "A teacher's throbbing headaches have crept from twice to six times a month. She takes paracetamol on 12 days.", specialty: "Neurology", hue: 265, level: 1, diff: 1, band: 1,
    badge: "Treat Early", diagnosis: "Migraine without aura, at risk of medication overuse",
    patient: "Woman, 29 years, teacher", setting: "Mongar regional hospital OPD",
    vitals: { BP: "116/72", Pulse: "72" }, start: 60, target: 20,
    objectives: [
      { t: "Screen for red flags and diagnose migraine clinically, without a scan", stages: [2, 3] },
      { t: "Treat attacks early with an NSAID plus an anti-emetic", stages: [4] },
      { t: "Prevent medication overuse and start prevention", stages: [5, 6] },
      { t: "Recognise thunderclap headache and giant cell arteritis", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "scan-reassure", t: "Scanning a typical migraine for reassurance." },
      { id: "opioid-migraine", t: "Opioids or ergotamine for migraine." },
      { id: "overuse", t: "Painkillers on 15 or more days a month: medication overuse headache." },
      { id: "miss-thunderclap", t: "Sending home a thunderclap headache without a CT." }
    ],
    intro: "<p>A 29-year-old teacher has had <b>one-sided throbbing headaches with nausea</b> since her teens. They have gone from twice to <b>six days a month</b>. She lies in a dark room and takes paracetamol on about 12 days a month.</p>",
    stages: [
      { type: "history", q: "Take a headache history.", items: [
        { t: "Sudden onset reaching maximum within 5 minutes? Fever? Weakness or confusion?", a: "<b>None — gradual, familiar headaches.</b>", k: "key", why: "Red flags (thunderclap, fever, deficit) mean a secondary cause.", sec: "ddx" },
        { t: "Where, what quality, how long, what with it?", a: "<b>One side, throbbing, 6–24 hours, nausea, light and sound bother her.</b>", k: "key", why: "Classic migraine features.", sec: "overview" },
        { t: "Flashing lights or zigzags beforehand?", a: "No.", k: "key", why: "Aura changes the label (and oestrogen contraception choice).", sec: "presentation" },
        { t: "Painkillers: which, on how many days a month?", a: "<b>Paracetamol about 12 days a month.</b>", k: "key", why: "Simple analgesics on 15+ days a month for 3 months cause medication overuse headache.", sec: "staging" },
        { t: "Triggers: missed meals, sleep, stress, periods?", a: "Worse before periods and after poor sleep.", k: "ok", why: "Identifying triggers helps; a diary for 8 weeks is advised.", sec: "patho" },
        { t: "Mood?", a: "Stressed but not low.", k: "ok", why: "Depression is linked to headache, and some preventives are toxic in overdose.", sec: "manage" },
        { t: "Her favourite textbook", a: "—", k: "low", why: "Not relevant." }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Blood pressure", a: "116/72.", k: "key", why: "Hypertension is a secondary cause to exclude.", sec: "invest" },
        { t: "Fundi (papilloedema?)", a: "<b>Normal discs.</b>", k: "key", why: "Papilloedema suggests raised intracranial pressure.", sec: "presentation" },
        { t: "Neurological examination", a: "Normal.", k: "key", why: "A new deficit is a red flag.", sec: "presentation" },
        { t: "Neck stiffness", a: "None.", k: "ok", why: "Meningitis or SAH sign.", sec: "ddx" },
        { t: "Ankle reflexes", a: "Normal.", k: "low", why: "Already covered by the neurological exam; adds nothing." }
      ] },
      { type: "choose", tag: "Diagnose", q: "One-sided throbbing headache 6–24 hours, nausea, light sensitivity, normal examination. What is it?", sec: "overview",
        teach: "Migraine: moderate–severe pulsating headache lasting 4–72 hours, worsened by activity, with light/sound sensitivity or nausea. Tension-type is a mild, pressing band not worsened by activity.",
        options: [
          { t: "Migraine without aura", ok: true, why: "Classic features, long history, normal examination.", ref: "NICE CG150; ICHD-3" },
          { t: "Tension-type headache", ok: false, why: "Tension-type is a bilateral pressing band without nausea or light sensitivity." },
          { t: "Cluster headache", ok: false, why: "Cluster is 15–180 minutes around one eye with a red watery eye, and the patient is restless." },
          { t: "Brain tumour", ok: false, harm: 10, why: "A long, stable pattern with a normal examination and no red flags is not a tumour picture." }
        ] },
      { type: "choose", tag: "Scan?", q: "She asks for a CT scan to be sure.", sec: "invest",
        teach: "Primary headaches are diagnosed clinically. Do not image for reassurance alone; image for red flags or atypical aura.",
        options: [
          { t: "No scan: with no red flags and a normal examination, migraine is a clinical diagnosis; explain why", ok: true, why: "Imaging adds nothing here and can find incidental findings that worry.", ref: "NICE CG150" },
          { t: "CT head to reassure her", ok: false, harm: 5, pit: "scan-reassure", why: "Imaging for reassurance alone is not recommended." },
          { t: "MRI and lumbar puncture", ok: false, harm: 10, pit: "scan-reassure", why: "No red flags to justify invasive tests." },
          { t: "EEG", ok: false, why: "EEG has no role in migraine diagnosis." }
        ] },
      { type: "choose", tag: "Attack", q: "How should she treat an attack?", sec: "manage", heal: 15,
        teach: "Treat early: ibuprofen 400 mg (STG first line), aspirin 900 mg or paracetamol 1 g, plus an anti-emetic even without nausea (metoclopramide 10 mg). A triptan can be added if available (not on NEML). No opioids or ergots.",
        options: [
          { t: "At the start of the headache: ibuprofen 400 mg plus metoclopramide 10 mg", ok: true, why: "The STG regimen; early treatment works best.", ref: "Bhutan STG 2024 §7.3; NICE CG150" },
          { t: "Tramadol when the pain is severe", ok: false, harm: 15, pit: "opioid-migraine", why: "No opioids for migraine: they worsen nausea and cause overuse headache." },
          { t: "Ergotamine–caffeine tablets", ok: false, harm: 10, pit: "opioid-migraine", why: "On the NEML, but NICE advises against ergots for migraine." },
          { t: "Wait until the pain is unbearable, then take paracetamol", ok: false, harm: 5, why: "Late treatment works poorly; treat early." }
        ] },
      { type: "choose", tag: "Overuse", q: "She takes paracetamol 12 days a month and is tempted to take more. What do you advise?", sec: "staging",
        teach: "Medication overuse headache: simple analgesics on 15 or more days a month (or triptans, opioids, ergots, combinations on 10 or more) for 3 months. A diary for 8 weeks helps track it.",
        options: [
          { t: "Keep acute medicines under 15 days a month (simple analgesics), keep a headache diary, and consider prevention", ok: true, why: "She is near the overuse threshold; prevention reduces attack days.", ref: "NICE CG150" },
          { t: "Take paracetamol every day to stop headaches starting", ok: false, harm: 15, pit: "overuse", why: "Daily analgesics cause medication overuse headache." },
          { t: "Add codeine for extra effect", ok: false, harm: 15, pit: "opioid-migraine", why: "Opioids overuse at 10 days a month and worsen migraine." },
          { t: "There is no limit on paracetamol for headache", ok: false, harm: 10, pit: "overuse", why: "Frequent use makes headaches more frequent." }
        ] },
      { type: "choose", tag: "Prevention", q: "Six disabling days a month. Which preventive suits her (mild asthma as a child, now none; no depression; may want pregnancy in 2 years)?", sec: "manage",
        teach: "Prevention when attacks are frequent or disabling: propranolol or amitriptyline (both NEML); topiramate (not NEML, not in pregnancy, only with highly effective contraception). Review 3–6 months after starting.",
        options: [
          { t: "Amitriptyline at night, starting low, review in 3–6 months", ok: true, why: "NEML preventive; reasonable given past asthma, with no depression or overdose concern.", ref: "Bhutan STG 2024 §7.3; NICE CG150" },
          { t: "Topiramate without contraception advice", ok: false, harm: 15, why: "Topiramate harms the fetus; it needs a pregnancy prevention programme." },
          { t: "Gabapentin", ok: false, harm: 5, why: "NICE advises gabapentin should not be offered." },
          { t: "Daily codeine", ok: false, harm: 20, pit: "opioid-migraine", why: "Opioids are never migraine prevention." }
        ] },
      { type: "choose", tag: "Thunderclap", scene: "<p><b>A 45-year-old</b> had the worst headache of his life, maximal within a minute, while lifting; neck pain; vomited once.</p>", q: "What now?", sec: "ddx",
        teach: "Thunderclap headache (maximum within 5 minutes) is subarachnoid haemorrhage until proved otherwise: urgent CT (the Ottawa SAH rule helps decide).",
        options: [
          { t: "Possible subarachnoid haemorrhage: urgent CT head and refer", ok: true, why: "Thunderclap onset is a top red flag.", ref: "NICE CG150; Ottawa SAH rule" },
          { t: "Migraine: ibuprofen and home", ok: false, harm: 30, pit: "miss-thunderclap", why: "A missed SAH can rebleed and kill." },
          { t: "Tension headache from lifting", ok: false, harm: 25, pit: "miss-thunderclap", why: "Sudden maximal headache is never assumed benign." },
          { t: "Tramadol and review tomorrow", ok: false, harm: 25, pit: "miss-thunderclap", why: "A possible subarachnoid haemorrhage needs a CT today, not tomorrow." }
        ] },
      { type: "choose", tag: "Over 50", scene: "<p><b>A 72-year-old woman</b> has a new headache over the temple for 2 weeks, pain in the jaw when chewing, and blurred vision in one eye this morning.</p>", q: "What is urgent?", sec: "ddx",
        teach: "Over 50, temporal tenderness, jaw claudication and visual symptoms suggest giant cell arteritis: urgent ESR/CRP and steroids to prevent blindness.",
        options: [
          { t: "Giant cell arteritis: urgent ESR/CRP and same-day steroids with specialist referral", ok: true, why: "Visual symptoms threaten permanent blindness.", ref: "NICE CG150; Bhutan STG 2024 §7.2" },
          { t: "Migraine: start propranolol", ok: false, harm: 20, why: "New headache over 50 with jaw claudication is not migraine." },
          { t: "Dental pain: refer to a dentist", ok: false, harm: 20, why: "Jaw pain on chewing here is claudication from arteritis." },
          { t: "Paracetamol and review in a month", ok: false, harm: 25, why: "Untreated giant cell arteritis can cause permanent blindness within days." }
        ] }
    ],
    debrief: `<ul><li><b>Red flags:</b> thunderclap, fever, new deficit, confusion, head injury, cough/posture trigger, jaw claudication, red eye.</li>
      <li><b>Migraine</b> is clinical — no scan for reassurance.</li>
      <li><b>Attack:</b> early ibuprofen 400 mg (or aspirin 900 mg / paracetamol 1 g) + metoclopramide 10 mg. No opioids or ergots.</li>
      <li><b>Overuse:</b> simple analgesics ≥15 days/month (others ≥10) → MOH. Diary for 8 weeks.</li>
      <li><b>Prevention:</b> propranolol (not in asthma) or amitriptyline; topiramate only with highly effective contraception.</li></ul>`
  });

  /* ===================== 3. Allergic rhinitis in a child ===================== */
  add({
    id: "rhinitis-dechen", chapter: "allergic-rhinitis", chapterTitle: "Allergic Rhinitis",
    title: "Sneezing every morning", teaser: "A 9-year-old sneezes each morning, rubs her nose and breathes through her mouth at night. Her mother wants 'the allergy injection'.", specialty: "ENT", hue: 120, level: 1, diff: 1, band: 1,
    badge: "Spray Daily", diagnosis: "Persistent moderate allergic rhinitis with probable asthma",
    patient: "Girl, 9 years, 28 kg", setting: "Thimphu paediatric OPD",
    vitals: { Temp: "36.7 °C", SpO2: "99%" }, start: 60, target: 20,
    objectives: [
      { t: "Recognise and classify allergic rhinitis", stages: [2] },
      { t: "Choose a daily steroid spray at the child dose, with avoidance and saline", stages: [3, 4, 5] },
      { t: "Avoid decongestant overuse and depot steroid injections", stages: [6] },
      { t: "Look for asthma and recognise red flags of a one-sided nose", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "depot-steroid", t: "Depot steroid 'allergy injection' (triamcinolone)." },
      { id: "decongestant-weeks", t: "Decongestant drops for weeks: rebound blockage." },
      { id: "dose-child", t: "Using adult doses in a child." },
      { id: "one-sided", t: "Calling a one-sided bloody nose 'allergy'." }
    ],
    intro: "<p>Dechen, 9, <b>sneezes every morning</b>, rubs her nose and breathes through her mouth at night. It is worse when the blankets are shaken out. She also <b>wheezes after running</b>.</p>",
    stages: [
      { type: "history", q: "Ask Dechen and her mother.", items: [
        { t: "Sneezing, runny, blocked or itchy nose — how many days a week, for how long?", a: "<b>Most days for months; blocked at night.</b>", k: "key", why: "Over 4 days a week and over 4 weeks makes it persistent.", sec: "glance" },
        { t: "Effect on sleep, school, play?", a: "<b>Snores, tired at school.</b>", k: "key", why: "Effects on sleep or school make it moderate–severe.", sec: "glance" },
        { t: "Triggers: dust, damp, stove smoke, pets?", a: "Dusty blankets, a bukhari, damp winter room.", k: "key", why: "House dust mite, mould and stove smoke are common Bhutan triggers.", sec: "glance" },
        { t: "Wheeze, night cough, eczema?", a: "Wheeze after running; eczema as a baby.", k: "key", why: "Rhinitis travels with asthma and eczema.", sec: "glance" },
        { t: "One-sided blockage, nosebleeds, smelly discharge?", a: "None; both sides.", k: "ok", why: "One-sided symptoms suggest a foreign body, polyp or tumour.", sec: "presentation" },
        { t: "Her favourite cartoon", a: "—", k: "low", why: "Not relevant." }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Nose with a light", a: "<b>Pale, swollen inferior turbinates; clear discharge.</b>", k: "key", why: "Typical allergic appearance.", sec: "presentation" },
        { t: "Face", a: "Transverse nasal crease, dark circles under the eyes.", k: "ok", why: "'Allergic salute' and 'allergic shiners'.", sec: "presentation" },
        { t: "Chest", a: "Clear today.", k: "ok", why: "Wheeze may be absent between episodes.", sec: "invest" },
        { t: "Peak flow before and after salbutamol", a: "Rises 15%.", k: "key", why: "Supports probable asthma.", sec: "invest" },
        { t: "Abdominal palpation", a: "Normal.", k: "low", why: "Not relevant to rhinitis." }
      ] },
      { type: "choose", tag: "Classify", q: "Most days for months, sleep and school affected, pale swollen turbinates. What is it?", sec: "glance",
        teach: "Allergic rhinitis: two or more of sneezing, clear runny nose, blocked nose, itchy nose for over an hour on most days. Intermittent (under 4 days a week or under 4 weeks) or persistent; mild or moderate–severe (affects sleep, daily life, school or work, or troublesome).",
        options: [
          { t: "Persistent, moderate–severe allergic rhinitis", ok: true, why: "Symptoms most days for months and disturbed sleep and school.", ref: "Merck; Rhinitis 2020" },
          { t: "Mild intermittent allergic rhinitis", ok: false, why: "Most days for months, affecting sleep, is persistent and moderate–severe." },
          { t: "Common cold", ok: false, why: "A cold lasts 7–10 days with sore throat and fever." },
          { t: "Sinusitis: antibiotics", ok: false, harm: 15, why: "No facial pain or purulent discharge; antibiotics would not help." }
        ] },
      { type: "choose", tag: "Main treatment", q: "Which is the most effective single drug for her?", sec: "manage", heal: 15,
        teach: "Persistent or moderate–severe: a daily fluticasone nasal spray (the most effective single drug), children 2–11 years 1 spray each nostril once daily; add cetirizine for itch, sneezing or eye symptoms.",
        options: [
          { t: "Fluticasone furoate spray, 1 spray each nostril once daily, every day", ok: true, why: "Steroid sprays calm both early and late phases, so they work best for blockage.", ref: "Merck; Rhinitis 2020; DailyMed label" },
          { t: "Fluticasone 2 sprays each nostril twice daily", ok: false, harm: 15, pit: "dose-child", why: "The 2–11 year dose is 1 spray each nostril once daily." },
          { t: "Cetirizine alone when she sneezes", ok: false, why: "As-needed antihistamine suits mild intermittent rhinitis, not persistent blockage." },
          { t: "Antibiotic nose drops", ok: false, harm: 10, why: "There is no infection; antibiotics do not treat allergy." }
        ] },
      { type: "choose", tag: "Why spray?", q: "Why does the steroid spray beat the antihistamine for blockage?", sec: "patho",
        teach: "Re-exposure makes mast cells release histamine (early phase: itch, sneezing, discharge); 4–8 hours later eosinophils cause blockage and ongoing inflammation (late phase). Antihistamines block the early phase; steroid sprays calm both.",
        options: [
          { t: "Antihistamines block only the early histamine phase; the steroid also calms the late eosinophil phase that blocks the nose", ok: true, why: "That is why steroid sprays help blockage most.", ref: "Chapter pathophysiology" },
          { t: "The spray kills the allergen", ok: false, why: "It calms the inflammation; it does not destroy allergens." },
          { t: "Antihistamines cause blockage", ok: false, why: "They simply do not treat the late phase well." },
          { t: "The spray works instantly", ok: false, why: "It needs daily use for days to work fully." }
        ] },
      { type: "choose", tag: "At home", multi: true, q: "Which home measures help? Select all.", sec: "manage",
        teach: "Saline rinses once or twice daily; encase mattress and pillows, wash bedding weekly in hot water, remove soft toys and carpets, damp-dust, ventilate and reduce damp; keep pets out of the bedroom; avoid tobacco and stove smoke.",
        options: [
          { t: "Saline nose rinses once or twice daily", ok: true, why: "Clears allergens and mucus.", ref: "Merck" },
          { t: "Wash bedding weekly in hot water and damp-dust rather than shaking blankets", ok: true, why: "Hot washing and damp-dusting reduce house dust mite." },
          { t: "Reduce stove smoke and damp in her room", ok: true, why: "Smoke and mould are triggers." },
          { t: "Keep the windows sealed all winter", ok: false, why: "Ventilation reduces damp and mould." }
        ] },
      { type: "choose", tag: "Injection?", q: "Her mother asks for the 'allergy injection' a neighbour had, and decongestant drops to use every night.", sec: "glance",
        teach: "Never depot steroid injections (triamcinolone) — risks outweigh benefit. Decongestant drops (oxymetazoline) for 3–5 days at most; longer causes rebound blockage.",
        options: [
          { t: "No depot steroid injection; decongestant drops only for 3–5 days at the start, if at all", ok: true, why: "Avoids steroid side effects and rebound blockage.", ref: "Rhinitis 2020; Merck" },
          { t: "Give the triamcinolone injection", ok: false, harm: 20, pit: "depot-steroid", why: "Depot steroids carry risks that outweigh benefit." },
          { t: "Oxymetazoline every night for months", ok: false, harm: 15, pit: "decongestant-weeks", why: "Causes rebound blockage (rhinitis medicamentosa)." },
          { t: "Oral prednisolone for a month", ok: false, harm: 15, why: "Long oral steroid courses are not for rhinitis." }
        ] },
      { type: "choose", tag: "Chest", q: "She wheezes after running and peak flow rose 15% after salbutamol. What else?", sec: "invest",
        teach: "Check every patient with rhinitis for asthma; treating the nose well often makes asthma easier to control.",
        options: [
          { t: "Assess and treat probable asthma (inhaled steroid-based plan) alongside the rhinitis", ok: true, why: "Rhinitis and asthma are one airway; both need treatment.", ref: "Merck; GINA" },
          { t: "Ignore the wheeze: it is from the nose", ok: false, harm: 20, why: "Exercise wheeze with reversibility suggests asthma." },
          { t: "Stop her running", ok: false, harm: 10, why: "Treat the asthma; activity is important." },
          { t: "Antibiotics for the chest", ok: false, harm: 10, why: "There is no chest infection; the wheeze suggests asthma." }
        ] },
      { type: "choose", tag: "One side", scene: "<p><b>A 4-year-old boy</b> has a smelly discharge from one nostril for 2 weeks.</p>", q: "What do you suspect?", sec: "presentation",
        teach: "One-sided blockage, bleeding, blood-stained or smelly discharge, or a one-sided mass is not simple allergy: examine and refer (foreign body in a child; polyp or tumour in an adult).",
        options: [
          { t: "A foreign body in the nose: examine and remove or refer", ok: true, why: "One-sided smelly discharge in a child is a foreign body until proved otherwise.", ref: "Chapter red flags" },
          { t: "Allergic rhinitis: fluticasone", ok: false, harm: 20, pit: "one-sided", why: "Allergy affects both sides." },
          { t: "Common cold", ok: false, harm: 10, pit: "one-sided", why: "A cold is bilateral and short." },
          { t: "Decongestant drops for 2 weeks", ok: false, harm: 20, pit: "one-sided", why: "Misses the foreign body and causes rebound." }
        ] }
    ],
    debrief: `<ul><li><b>Recognise:</b> sneeze, clear runny, blocked, itchy nose most days; pale swollen turbinates.</li>
      <li><b>Persistent or moderate–severe:</b> daily fluticasone spray (2–11 y: 1 spray each nostril once daily) ± cetirizine; saline rinses; dust-mite and smoke avoidance.</li>
      <li><b>Mild intermittent:</b> cetirizine as needed.</li>
      <li><b>Never</b> depot steroid injections; decongestant drops 3–5 days at most.</li>
      <li><b>Check for asthma.</b> One-sided, bloody or smelly → foreign body, polyp or tumour.</li></ul>`
  });

  /* ===================== 4. Antenatal booking after pre-eclampsia ===================== */
  add({
    id: "anc-booking", chapter: "antenatal-care", chapterTitle: "Antenatal Care — Routine Visits and Checks",
    title: "Booking at ten weeks", teaser: "A young mother books early. Her first baby came at 34 weeks after pre-eclampsia. What can stop it happening again?", specialty: "Obstetrics", hue: 320, level: 1, diff: 1, band: 1,
    badge: "Aspirin at Twelve", diagnosis: "Antenatal booking, high risk of pre-eclampsia",
    patient: "Woman, 24 years, G2P1, 10 weeks", setting: "District hospital ANC clinic, Samdrup Jongkhar",
    vitals: { BP: "112/70", Weight: "54 kg" }, start: 60, target: 48,
    objectives: [
      { t: "Date the pregnancy and plan the visit schedule", stages: [2, 3] },
      { t: "Prescribe folic acid, iron and aspirin correctly", stages: [4, 5] },
      { t: "Know what every visit checks and which danger signs to teach", stages: [6, 7] },
      { t: "Act on raised BP after 20 weeks", stages: [8] }
    ],
    pitfalls: [
      { id: "no-aspirin", t: "Missing aspirin for a woman with previous pre-eclampsia." },
      { id: "aspirin-late", t: "Starting aspirin after 16 weeks or stopping too early." },
      { id: "folate-dose", t: "Wrong folic acid dose for a woman with a previous neural tube defect." },
      { id: "bp-wait", t: "Rechecking a new BP of 140/90 after 20 weeks in a month." }
    ],
    intro: "<p>A 24-year-old in her second pregnancy books at <b>10 weeks</b>. Her first baby was born at <b>34 weeks after pre-eclampsia</b>. Her last period started on <b>1 October 2026</b>; cycles are regular, 28 days.</p>",
    stages: [
      { type: "history", q: "Take the booking history.", items: [
        { t: "Previous pregnancy details", a: "<b>Pre-eclampsia, baby delivered at 34 weeks.</b>", k: "key", why: "A previous hypertensive pregnancy is a major pre-eclampsia risk factor.", sec: "presentation" },
        { t: "Medical history: high BP, diabetes, kidney disease?", a: "None.", k: "key", why: "Other risk factors for pre-eclampsia and complications.", sec: "overview" },
        { t: "Previous baby with a neural tube defect?", a: "No.", k: "key", why: "Decides the folic acid dose.", sec: "manage" },
        { t: "Mood, support at home, violence?", a: "Good support.", k: "ok", why: "Mental health and social factors are part of booking.", sec: "overview" },
        { t: "Medicines?", a: "None.", k: "ok", why: "Some medicines need changing in pregnancy.", sec: "overview" },
        { t: "Her baby's name", a: "Pema.", k: "low", why: "Friendly, but not clinically relevant." }
      ] },
      { type: "tests", q: "Choose booking tests.", items: [
        { t: "Haemoglobin, blood group and Rh", tier: 1, tat: 30, a: "Hb 11.8 g/dL; B Rh-positive.", k: "key", why: "Anaemia and Rh status at booking.", sec: "invest" },
        { t: "Syphilis, HIV and hepatitis B screens", tier: 1, tat: 30, a: "All negative.", k: "key", why: "Treatable infections that harm the baby.", sec: "invest" },
        { t: "Urine dipstick", tier: 1, tat: 3, a: "No protein, no glucose.", k: "key", why: "Baseline protein and infection check.", sec: "overview" },
        { t: "Dating ultrasound", tier: 2, tat: 30, a: "Single live fetus, 10 weeks, matches dates.", k: "key", why: "First-trimester scan is the most accurate dating.", sec: "patho" },
        { t: "CT abdomen", tier: 3, tat: 120, a: "—", k: "low", why: "Radiation without indication in pregnancy." }
      ] },
      { type: "choose", tag: "Dates", q: "LMP 1 October 2026, 28-day cycles, scan agrees. What is her EDD?", sec: "patho",
        teach: "EDD = LMP + 280 days (adjusted for cycle length minus 28). First-trimester ultrasound is most accurate; redate only from the first scan.",
        options: [
          { t: "8 July 2027 (LMP + 280 days)", ok: true, why: "1 Oct 2026 + 280 days = 8 Jul 2027 (Naegele: + 9 months + 7 days).", ref: "Merck 2026" },
          { t: "1 July 2027", ok: false, why: "That adds 9 months only, forgetting the 7 days." },
          { t: "8 August 2027", ok: false, why: "That adds 10 months instead of 9 months and 7 days." },
          { t: "Cannot be known until delivery", ok: false, why: "LMP and an early scan give a reliable EDD." }
        ] },
      { type: "choose", tag: "Schedule", q: "How often should she be seen?", sec: "glance",
        teach: "First visit 6–8 weeks; about 4-weekly to 28 weeks, 2-weekly from 28 to 36, weekly from 36 (Merck). Bhutan's MCH booklet sets the national contact schedule.",
        options: [
          { t: "About every 4 weeks to 28 weeks, every 2 weeks to 36, then weekly", ok: true, why: "The schedule in the chapter; more often if problems arise.", ref: "Merck 2026; NICE NG201" },
          { t: "Only once more at 36 weeks", ok: false, harm: 15, why: "Too few visits to catch pre-eclampsia, which she is at high risk of." },
          { t: "Every week from now", ok: false, why: "Not needed for routine care." },
          { t: "Only when she has a problem", ok: false, harm: 15, why: "Pre-eclampsia is often silent; routine BP checks find it." }
        ] },
      { type: "choose", tag: "Prevent", q: "What does the Bhutan STG give her to lower the risk of pre-eclampsia?", sec: "manage", heal: 15,
        teach: "Aspirin 150 mg daily from 12–16 weeks to 36 weeks for women with one major or two moderate pre-eclampsia risk factors (STG). Previous pre-eclampsia is a major factor.",
        options: [
          { t: "Aspirin 150 mg each night from 12 weeks to 36 weeks", ok: true, why: "Previous pre-eclampsia is a major risk factor; aspirin lowers recurrence.", ref: "Bhutan STG 2024 (HDP)" },
          { t: "Nothing: it may not happen again", ok: false, harm: 20, pit: "no-aspirin", why: "Recurrence is common; aspirin reduces it." },
          { t: "Aspirin from 28 weeks only", ok: false, harm: 10, pit: "aspirin-late", why: "It must start by 12–16 weeks to work." },
          { t: "Aspirin 1.5 g daily", ok: false, harm: 25, why: "Tenfold the 150 mg dose: a dangerous bleeding risk." }
        ] },
      { type: "choose", tag: "Supplements", q: "Which supplements?", sec: "manage", heal: 10,
        teach: "Folic acid 0.4–0.8 mg daily (4 mg from 3 months before to 12 weeks after a previous NTD); iron daily (about 27 mg elemental as prophylaxis; alternate days if GI upset).",
        options: [
          { t: "Folic acid 0.4–0.8 mg daily and daily iron (iron–folic acid tablet)", ok: true, why: "Standard supplements; no previous NTD so the low folic acid dose.", ref: "Merck 2026; NEML 2025" },
          { t: "Folic acid 4 mg daily for the whole pregnancy", ok: false, pit: "folate-dose", why: "4 mg is for a previous NTD, from before conception to 12 weeks." },
          { t: "No supplements: her Hb is fine", ok: false, harm: 10, why: "Folic acid and iron are for every pregnancy." },
          { t: "Vitamin A in high doses", ok: false, harm: 15, why: "High-dose vitamin A can harm the fetus." }
        ] },
      { type: "choose", tag: "Every visit", multi: true, q: "What is checked at every visit? Select all.", sec: "overview",
        teach: "Every visit: BP (validated device), weight, urine dipstick, fetal heart, danger-symptom questions; symphysis–fundal height after 24 weeks.",
        options: [
          { t: "Blood pressure with a validated device", ok: true, why: "Finds pre-eclampsia early.", ref: "NICE NG201" },
          { t: "Urine dipstick for protein", ok: true, why: "Proteinuria with raised BP suggests pre-eclampsia." },
          { t: "Weight and fetal heart", ok: true, why: "Tracks growth and wellbeing." },
          { t: "Ask about danger symptoms", ok: true, why: "Headache, visual change, bleeding, reduced movements." },
          { t: "An ultrasound at every visit", ok: false, why: "Routine scans at every visit are not part of standard care." }
        ] },
      { type: "choose", tag: "Danger signs", q: "Which warning signs must she come in for at once?", sec: "presentation",
        teach: "Teach: bleeding, leaking fluid, persistent contractions, fever, urinary symptoms; reduced fetal movements; severe headache, visual change, swelling of face or hands, breathlessness, faintness; severe persistent pain, one-sided calf swelling.",
        options: [
          { t: "Severe headache, visual change, face or hand swelling, bleeding, leaking fluid, reduced fetal movements", ok: true, why: "These signal pre-eclampsia, abruption, preterm labour or fetal distress.", ref: "Merck 2026" },
          { t: "Mild morning nausea in early pregnancy", ok: false, why: "Common and usually harmless in the first trimester." },
          { t: "Occasional Braxton Hicks tightenings", ok: false, why: "Irregular painless tightenings are normal; persistent contractions are not." },
          { t: "Feeling hungrier", ok: false, why: "Increased appetite is normal in pregnancy." }
        ] },
      { type: "choose", tag: "30 weeks", scene: "<p>At <b>30 weeks</b> her BP is <b>146/94</b> on two readings; urine protein 1+. She feels well.</p>", vitals: { BP: "146/94" }, q: "What now?", sec: "ddx",
        teach: "A first BP of 140/90 or more after 20 weeks needs same-day (or within 24 hours) referral for pre-eclampsia assessment.",
        options: [
          { t: "Same-day referral for pre-eclampsia assessment", ok: true, why: "New hypertension with proteinuria after 20 weeks suggests pre-eclampsia.", ref: "NICE NG201" },
          { t: "Recheck in 4 weeks", ok: false, harm: 25, pit: "bp-wait", why: "Pre-eclampsia can progress to eclampsia within days." },
          { t: "Stop aspirin and send home", ok: false, harm: 20, pit: "bp-wait", why: "She needs assessment today." },
          { t: "Reduce salt and recheck next visit", ok: false, harm: 20, pit: "bp-wait", why: "This is not managed by diet." }
        ] }
    ],
    debrief: `<ul><li><b>EDD</b> = LMP + 280 days; first-trimester scan most accurate.</li>
      <li><b>Visits:</b> booking 6–8 weeks; 4-weekly to 28, 2-weekly to 36, then weekly.</li>
      <li><b>Every visit:</b> BP, weight, urine, fetal heart, danger signs; fundal height after 24 weeks.</li>
      <li><b>Supplements:</b> folic acid 0.4–0.8 mg (4 mg after a previous NTD), iron. <b>Aspirin 150 mg</b> nightly 12–16 → 36 weeks if pre-eclampsia risk.</li>
      <li><b>BP ≥140/90 after 20 weeks:</b> same-day referral.</li></ul>`
  });
})();
