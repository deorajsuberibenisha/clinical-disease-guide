/* Clinical Quest cases, set 250 (18 Dec 2026, session f75a768b): CONSULTANT band 6 — nerves 2.
   Neuralgic amyotrophy mistaken for frozen shoulder, ataxia from phenytoin toxicity (thiamine first), glossopharyngeal
   neuralgia with syncope, meralgia paresthetica from a tight kira belt in pregnancy, foot drop after weight loss and
   squatting (leprosy and L5 excluded). Every finding, threshold and dose is taken from the named chapter
   (js/pages/<chapter>.js); points not in it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Neuralgic amyotrophy ===================== */
  add({
    id: "na-shoulder-pain-then-winging-not-frozen", chapter: "brachial-plexopathy", chapterTitle: "Brachial and lumbosacral plexopathy (incl. neuralgic amyotrophy / Parsonage-Turner)",
    title: "Terrible shoulder pain, then a winged scapula", teaser: "A 34-year-old teacher woke 3 weeks ago with excruciating right shoulder pain (9/10) that kept her awake for a week. As the pain faded, she found she couldn't lift her arm, and her shoulder blade sticks out. She was told 'frozen shoulder' and booked for a steroid injection.", specialty: "Neurology", hue: 240, level: 3, diff: 5, band: 6,
    badge: "Pain Then Weakness", diagnosis: "Neuralgic amyotrophy (Parsonage–Turner syndrome)",
    patient: "Woman, 34", setting: "Neurology OPD, JDWNRH",
    vitals: { "Pain now": "3/10", "Pain at onset": "9/10", Glucose: "5.0", Temp: "36.7" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Diagnosis is often delayed a median 11 weeks; rehabilitation starts late." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Investigate and treat", stages: [5, 6] },
      { t: "Other plexopathies", stages: [7] }
    ],
    pitfalls: [
      { id: "frozen", t: "Labelling it frozen shoulder." },
      { id: "steroid", t: "Promising steroids will cure it." }
    ],
    intro: "<p>A 34-year-old with <b>sudden severe shoulder pain</b> followed by <b>weakness and scapular winging</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, pain severity, weakness timing, recent illness, family", a: "<b>Woke with 9/10 pain over shoulder and above the collarbone; weakness noticed after 5 days as pain eased; flu-like illness 2 weeks before; no neck pain; no family history.</b>", k: "key", min: 1, why: "NA: severe shoulder pain → winging and weakness within 3–10 days.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Passive range, scapula, power, reflexes, hand 'O', Horner", a: "<b>Full passive shoulder movement; winging of the scapula (serratus anterior); weak abduction and external rotation; reduced biceps reflex; cannot make an 'O' with thumb and index; no Horner.</b>", k: "key", min: 1, why: "Full passive range argues against frozen shoulder; anterior interosseous involvement; no Horner argues against Pancoast.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "EMG/NCS; glucose; chest X-ray", tier: 3, tat: 120, a: "<b>EMG: patchy denervation in long thoracic, suprascapular and anterior interosseous territories; glucose normal; CXR clear.</b>", k: "key", why: "EMG/NCS maps plexus vs root; MRI for all except typical NA.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Most likely?", sec: "ddx",
        teach: "NA: sudden severe shoulder pain (NRS ≥ 7), then weakness, reduced reflexes, winging, weak abduction/external rotation; anterior interosseous (can't make 'O'). Frozen shoulder: passive range limited, no wasting. ~1/1000/year; diagnosis delayed median 11 weeks.",
        options: [
          { t: "Neuralgic amyotrophy", ok: true, why: "Classic pain-then-weakness with patchy nerve involvement.", ref: "Plexopathy chapter [1] [2]" },
          { t: "Frozen shoulder", ok: false, harm: 20, pit: "frozen", why: "Passive range is full; there is weakness and winging." },
          { t: "C5 radiculopathy", ok: false, harm: 10, why: "Deficits cross root boundaries; no neck pain." },
          { t: "Pancoast tumour", ok: false, harm: 10, why: "No Horner, clear CXR, sudden onset." }
        ] },
      { type: "choose", tag: "Imaging", q: "Does she need plexus MRI?", sec: "invest",
        teach: "MRI/CT plexus and spine for all except typical NA. Glucose; chest X-ray.",
        options: [
          { t: "Not routinely — typical NA; image if atypical or not improving", ok: true, why: "The chapter exempts typical NA.", ref: "Plexopathy chapter [1]" },
          { t: "MRI of every shoulder pain", ok: false, harm: 10, why: "Typical NA doesn't need it." },
          { t: "Shoulder arthroscopy", ok: false, harm: 25, why: "This is a nerve, not a joint, problem." },
          { t: "Nothing; it's psychological", ok: false, harm: 20, why: "EMG shows real denervation." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Plan — select all.", sec: "manage",
        teach: "NA: analgesia (gabapentin, amitriptyline); steroid unproven (prednisolone — no proven benefit). Rehabilitation: physio + OT, scapular motor relearning.",
        options: [
          { t: "Neuropathic analgesia (gabapentin or amitriptyline)", ok: true, why: "These are the chapter's listed analgesics.", ref: "Plexopathy chapter" },
          { t: "Physiotherapy and OT with scapular motor relearning", ok: true, why: "The chapter's rehabilitation.", ref: "Plexopathy chapter [3]" },
          { t: "Explain steroids have no proven benefit", ok: true, why: "Prednisolone: no proven benefit.", ref: "Plexopathy chapter [1]" },
          { t: "Shoulder joint steroid injection as cure", ok: false, harm: 20, pit: "frozen", why: "It's a nerve disorder, not the joint." }
        ] },
      { type: "choose", tag: "Steroid", q: "She asks for prednisolone to 'reverse' it.", sec: "drugs",
        teach: "Prednisolone — NA: no proven benefit. Hereditary NA: median onset ~28 y, recurrent. Also phrenic, recurrent laryngeal involvement.",
        options: [
          { t: "Explain no proven benefit; focus on analgesia and rehab", ok: true, why: "This matches the chapter's evidence statement.", ref: "Plexopathy chapter [1]" },
          { t: "Prednisolone guarantees recovery", ok: false, harm: 20, pit: "steroid", why: "Steroid benefit in NA is unproven." },
          { t: "IV methylprednisolone for a month", ok: false, harm: 25, pit: "steroid", why: "High-dose IV steroids are unproven and risky." },
          { t: "Steroids prevent all recurrences", ok: false, harm: 15, pit: "steroid", why: "There is no evidence that steroids prevent recurrence." }
        ] },
      { type: "choose", tag: "Other", scene: "<p>A <b>58-year-old woman</b> treated for <b>breast cancer</b> has progressive painful arm weakness; another <b>diabetic man</b> has thigh pain and wasting.</p>", q: "Think?", sec: "ddx",
        teach: "Metastatic cancer (breast/lung — brachial), radiation fibrosis after breast radiotherapy; diabetes — lumbosacral (amyotrophy); anticoagulant haematoma — lumbosacral. MRI/CT plexus.",
        options: [
          { t: "Metastatic or radiation brachial plexopathy; diabetic lumbosacral amyotrophy — image the plexus", ok: true, why: "The chapter's cause list.", ref: "Plexopathy chapter [1]" },
          { t: "Both neuralgic amyotrophy — no imaging", ok: false, harm: 20, why: "Image all except typical NA." },
          { t: "Frozen shoulder and arthritis", ok: false, harm: 15, pit: "frozen", why: "Progressive neurological deficit." },
          { t: "Reassure both", ok: false, harm: 20, why: "Cancer and diabetes need specific care." }
        ] }
    ],
    debrief: `<ul><li><b>Sudden severe shoulder pain → weakness and winging in 3–10 days</b> = neuralgic amyotrophy.</li>
      <li>Full passive range ≠ frozen shoulder; EMG maps it; MRI unless typical.</li>
      <li>Gabapentin/amitriptyline, physio + OT; <b>steroids unproven</b>.</li>
      <li>Cancer, radiation, diabetes, haematoma → image the plexus.</li></ul>`
  });

  /* ===================== 2. Ataxia ===================== */
  add({
    id: "ataxia-epileptic-phenytoin-alcohol-thiamine", chapter: "hereditary-ataxias", chapterTitle: "Hereditary ataxias (Friedreich, spinocerebellar) and the ataxic patient",
    title: "Staggering on epilepsy tablets", teaser: "A 42-year-old man with epilepsy, on phenytoin for years, has become unsteady over 2 weeks: wide-based gait, slurred speech, jerky eyes. He also drinks ara. His brother wonders about 'the family ataxia'. Two reversible causes need checking before any gene test.", specialty: "Neurology", hue: 265, level: 3, diff: 5, band: 6,
    badge: "Thiamine, Then Level", diagnosis: "Phenytoin toxicity ataxia in a drinker (thiamine first)",
    patient: "Man, 42", setting: "Medical ward, district hospital",
    vitals: { GCS: "15", BP: "128/80", Glucose: "5.6", Gait: "wide-based" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Untreated Wernicke and drug toxicity cause permanent damage." },
    objectives: [
      { t: "Reversible first", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Hereditary ataxia", stages: [7] }
    ],
    pitfalls: [
      { id: "thiamine", t: "Not giving thiamine first in a drinker." },
      { id: "gene", t: "Jumping to genetics before reversible causes." }
    ],
    intro: "<p>A 42-year-old on <b>phenytoin</b> who drinks <b>ara</b>, with <b>2 weeks of ataxia, slurred speech and nystagmus</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, drugs and doses, alcohol, vomiting, family, weight", a: "<b>Unsteady over 2 weeks; phenytoin dose doubled by a private clinic a month ago after a seizure; 3 bottles of ara a week; no vomiting or headache; father 'walked badly' in old age; weight stable.</b>", k: "key", min: 1, why: "Phenytoin toxicity is common and reversible; alcohol is the commonest cause; sudden onset with vomiting suggests stroke.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Gait, speech, eyes, limbs, reflexes, confusion", a: "<b>Wide-based gait, dysarthria, gaze-evoked nystagmus, bilateral dysmetria; reflexes present; mildly confused about the date.</b>", k: "key", min: 1, why: "Cerebellar signs; confusion in a drinker raises Wernicke.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Phenytoin level, TSH, B12, glucose; CT/MRI if focal", tier: 2, tat: 120, a: "<b>Phenytoin level well above the therapeutic range; TSH, B12 normal; CT brain normal.</b>", k: "key", why: "Drug levels (phenytoin, lithium), TSH, B12; MRI brain.", sec: "invest" }
      ] },
      { type: "choose", tag: "First", q: "First drug before results?", sec: "drugs",
        teach: "Give thiamine first to any adult with new ataxia and alcohol use. Reversible: thiamine, vitamin E, hypothyroid, coeliac, drugs (phenytoin, lithium).",
        options: [
          { t: "Thiamine", ok: true, why: "Thiamine first in any adult with new ataxia and alcohol use.", ref: "Ataxia chapter (Bhutan note)" },
          { t: "Glucose before thiamine with no thiamine", ok: false, harm: 25, pit: "thiamine", why: "Thiamine first. STANDARD (not in chapter) for the glucose sequence." },
          { t: "Increase phenytoin", ok: false, harm: 30, why: "Toxicity is the likely cause." },
          { t: "Nothing until genetic tests", ok: false, harm: 25, pit: "gene", why: "Treat reversible causes before genetic testing." }
        ] },
      { type: "choose", tag: "Cause", q: "Phenytoin level high. Most likely cause of ataxia?", sec: "ddx",
        teach: "Phenytoin toxicity is a common, reversible cause — check the level. Commonest cause overall: alcoholic cerebellar degeneration. Sudden onset, vomiting, headache: cerebellar stroke.",
        options: [
          { t: "Phenytoin toxicity (dose doubled), alcohol contributing", ok: true, why: "High level after a dose increase.", ref: "Ataxia chapter [1]" },
          { t: "SCA3 — order genetics", ok: false, harm: 20, pit: "gene", why: "A reversible cause is proven." },
          { t: "Cerebellar stroke", ok: false, harm: 10, why: "Gradual, no vomiting/headache, CT normal." },
          { t: "Friedreich ataxia", ok: false, harm: 10, why: "Onset ~10 y; reflexes would be lost." }
        ] },
      { type: "choose", tag: "Manage", multi: true, q: "Plan — select all.", sec: "manage",
        teach: "Treat reversible causes: stop alcohol/toxic drugs, thiamine. Rehab ≥ 3 days/week, balance + endurance training; gait aids.",
        options: [
          { t: "Withhold/reduce phenytoin and recheck the level", ok: true, why: "The chapter says stop toxic drugs.", ref: "Ataxia chapter [1]" },
          { t: "Continue thiamine; alcohol cessation support", ok: true, why: "The chapter says treat reversible causes.", ref: "Ataxia chapter [1]" },
          { t: "Fall precautions and balance rehabilitation", ok: true, why: "The chapter lists rehab and gait aids.", ref: "Ataxia chapter [2]" },
          { t: "Add a second sedating antiepileptic", ok: false, harm: 20, why: "A second sedating drug adds toxicity." }
        ] },
      { type: "choose", tag: "Seizure plan", q: "How should epilepsy be handled while phenytoin is held?", sec: "drugs",
        teach: "Phenytoin / lithium can cause ataxia — check levels. STANDARD (not in chapter): hold until the level falls, then restart at a lower dose with neurology advice; seizure safety advice.",
        options: [
          { t: "Hold until the level falls, then restart at a lower dose with seizure safety advice", ok: true, why: "STANDARD (not in chapter): balance toxicity and seizure risk." },
          { t: "Stop all antiepileptics permanently", ok: false, harm: 25, why: "He still has epilepsy and needs treatment." },
          { t: "Double the dose again", ok: false, harm: 30, why: "Doubling again worsens toxicity." },
          { t: "Add lithium", ok: false, harm: 20, why: "Lithium also causes ataxia and isn't an antiepileptic." }
        ] },
      { type: "choose", tag: "FRDA", scene: "<p>A <b>12-year-old</b> has clumsy walking, <b>lost reflexes</b>, <b>up-going toes</b>, high arches and scoliosis.</p>", q: "Think and monitor?", sec: "populations",
        teach: "Friedreich: teen ataxia + lost reflexes + up-going toes + cardiomyopathy. Onset ~10 y. FRDA care: ECG + echo and HbA1c at least yearly. Genetic tests abroad. Omaveloxolone where available.",
        options: [
          { t: "Friedreich ataxia — ECG, echo and HbA1c at least yearly; genetic test abroad", ok: true, why: "The chapter's FRDA monitoring.", ref: "Ataxia chapter [1] [2]" },
          { t: "Cerebral palsy", ok: false, harm: 15, why: "Progressive, areflexic with up-going toes." },
          { t: "No heart checks needed", ok: false, harm: 25, why: "Cardiomyopathy is a major risk." },
          { t: "Phenytoin level", ok: false, harm: 10, why: "The child isn't on phenytoin." }
        ] }
    ],
    debrief: `<ul><li>Adult ataxia + alcohol → <b>thiamine first</b>.</li>
      <li><b>Check phenytoin/lithium levels</b> — common reversible cause; also TSH, B12, vitamin E, coeliac.</li>
      <li>Reversible before genetic.</li>
      <li>Friedreich: areflexia + up-going toes; ECG, echo, HbA1c yearly.</li></ul>`
  });

  /* ===================== 3. Glossopharyngeal neuralgia ===================== */
  add({
    id: "gpn-swallow-pain-faints-examine-throat", chapter: "glossopharyngeal-neuralgia", chapterTitle: "Glossopharyngeal neuralgia",
    title: "Faints when he swallows", teaser: "A 56-year-old man has stabbing left throat-to-ear pain lasting seconds whenever he swallows or yawns. Twice he has fainted during an attack. A dentist pulled two teeth; nothing changed. Before calling it neuralgia, something must be excluded.", specialty: "Neurology / ENT", hue: 300, level: 3, diff: 5, band: 6,
    badge: "Look Behind the Tongue", diagnosis: "Glossopharyngeal neuralgia with vagal syncope",
    patient: "Man, 56", setting: "Neurology OPD, JDWNRH",
    vitals: { HR: "68", BP: "130/82", ECG: "sinus", Weight: "stable" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Attacks can cause asystole; a hidden tongue-base cancer may be the cause." },
    objectives: [
      { t: "Recognise and exclude cancer", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Syncope", stages: [7] }
    ],
    pitfalls: [
      { id: "cancer", t: "Calling it neuralgia without examining the throat." },
      { id: "syncope", t: "Ignoring syncope with attacks." }
    ],
    intro: "<p>A 56-year-old with <b>seconds-long stabbing throat-to-ear pain on swallowing</b> and <b>syncope</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain site, triggers, duration, syncope, weight, smoking, doma", a: "<b>Stabbing left tonsil/tongue-base pain shooting to the ear, seconds to a minute; triggered by swallowing, talking, yawning; fainted twice mid-attack; no weight loss; ex-smoker, chewed doma for years; pain-free between attacks.</b>", k: "key", min: 1, why: "Typical triggers and distribution; syncope from vagal connections; doma and smoking raise cancer risk.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mouth, tonsils, tongue base (palpate), neck, cranial nerves", a: "<b>Mouth, tonsils and palpable tongue base normal; no neck nodes; cranial nerves normal.</b>", k: "key", min: 1, why: "Examine the throat fully before calling it neuralgia; normal neuro exam.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ENT endoscopy; MRI brain and neck; CT for styloid; Holter", tier: 3, tat: 120, a: "<b>Endoscopy normal; MRI: PICA loop contacting the left IX/X root entry zone, no tumour; normal styloid; Holter: 5-second sinus arrest during an attack.</b>", k: "key", why: "MRI to exclude tumour; CT for long styloid; ECG/Holter if syncope.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "ddx",
        teach: "Unilateral stabbing pain in tonsil/tongue base → ear, seconds to 2 min, triggered by swallowing, coughing, talking, yawning. Danger: vagal bradycardia/asystole with syncope. Causes: vascular compression (PICA 70%), Eagle, tumour. Lidocaine to throat abolishes pain.",
        options: [
          { t: "Glossopharyngeal neuralgia from PICA compression, with vagal syncope", ok: true, why: "Classic triggers, PICA on MRI, sinus arrest.", ref: "GPN chapter [1] [2]" },
          { t: "Trigeminal neuralgia", ok: false, harm: 10, why: "Pain is in the throat and ear, not V distribution." },
          { t: "Dental abscess", ok: false, harm: 15, why: "Extractions changed nothing." },
          { t: "Peritonsillar abscess", ok: false, harm: 10, why: "No fever or trismus, so not quinsy." }
        ] },
      { type: "choose", tag: "Cancer", q: "Why was ENT endoscopy essential?", sec: "ddx",
        teach: "Oropharyngeal and tongue-base cancer can mimic it — examine the throat fully (and refer for endoscopy) before calling it neuralgia. Constant pain, mass, weight loss → cancer.",
        options: [
          { t: "Tongue-base/oropharyngeal cancer can mimic it", ok: true, why: "The chapter's Bhutan warning.", ref: "GPN chapter (Bhutan note)" },
          { t: "It wasn't — neuralgia is obvious", ok: false, harm: 20, pit: "cancer", why: "Cancer mimics must be excluded." },
          { t: "To find a foreign body", ok: false, harm: 10, why: "The main concern is a hidden cancer." },
          { t: "To give lidocaine only", ok: false, harm: 10, why: "The main concern is a hidden cancer." }
        ] },
      { type: "choose", tag: "Drugs", multi: true, q: "Medical treatment — select all.", sec: "drugs",
        teach: "First line: carbamazepine or gabapentin; alternatives oxcarbazepine, lamotrigine, pregabalin, phenytoin, amitriptyline. Bridge: glossopharyngeal nerve block; topical lignocaine gel. Carbamazepine and amitriptyline on the essential list.",
        options: [
          { t: "Carbamazepine (first line, NEML)", ok: true, why: "First line as for trigeminal neuralgia.", ref: "GPN chapter [1]" },
          { t: "Topical lignocaine gel as a bridge", ok: true, why: "Diagnostic and temporary relief.", ref: "GPN chapter [1]" },
          { t: "Gabapentin as an alternative first line", ok: true, why: "Listed first-line alternative.", ref: "GPN chapter [1]" },
          { t: "Opioids as first line", ok: false, harm: 15, why: "Not listed; anticonvulsants are first line." }
        ] },
      { type: "choose", tag: "Refractory", q: "Drugs fail after adequate trials. Next?", sec: "manage",
        teach: "Refractory: MVD — 86.7% pain-free immediately, 83.3% at ≥ 2 years. Eagle syndrome: styloidectomy.",
        options: [
          { t: "Microvascular decompression (~83% pain-free at ≥ 2 years)", ok: true, why: "The chapter's refractory option.", ref: "GPN chapter [2]" },
          { t: "Extract more teeth", ok: false, harm: 25, why: "Teeth aren't the cause of this pain." },
          { t: "Styloidectomy", ok: false, harm: 15, why: "The styloid is normal on CT." },
          { t: "Tonsillectomy", ok: false, harm: 15, why: "Tonsillectomy is not the treatment." }
        ] },
      { type: "choose", tag: "Syncope", q: "5-second sinus arrest during attacks. Action?", sec: "manage",
        teach: "Danger: vagal bradycardia/asystole with syncope. Syncope: cardiology; pacemaker in select cases. ECG/Holter if syncope.",
        options: [
          { t: "Cardiology review — pacemaker in selected cases; driving and safety advice", ok: true, why: "Asystole needs cardiology.", ref: "GPN chapter [2]" },
          { t: "Ignore — fainting is from pain", ok: false, harm: 25, pit: "syncope", why: "Vagal asystole can be fatal." },
          { t: "Atropine tablets daily", ok: false, harm: 15, why: "Not listed; cardiology decides." },
          { t: "Beta-blocker", ok: false, harm: 25, pit: "syncope", why: "A beta-blocker worsens bradycardia." }
        ] }
    ],
    debrief: `<ul><li>Stabbing tonsil/tongue-base → ear pain triggered by swallowing = GPN.</li>
      <li><b>Examine the throat and scope</b> — tongue-base cancer mimics it.</li>
      <li>Carbamazepine or gabapentin; lignocaine bridge; MVD if refractory.</li>
      <li><b>Syncope = vagal asystole</b> → cardiology, pacing in some.</li></ul>`
  });

  /* ===================== 4. Meralgia paresthetica ===================== */
  add({
    id: "meralgia-pregnant-kira-belt-burning-thigh", chapter: "meralgia-paresthetica", chapterTitle: "Meralgia paresthetica (lateral femoral cutaneous nerve entrapment)",
    title: "Burning outer thigh in pregnancy", teaser: "A 28-year-old woman, 30 weeks pregnant, has burning and numbness over her outer right thigh, worse when standing and with her kira belt tied. A colleague suspects a 'slipped disc' and requests a lumbar MRI. Her knee jerk and power are normal.", specialty: "Neurology", hue: 145, level: 3, diff: 5, band: 6,
    badge: "Loosen the Belt", diagnosis: "Meralgia paresthetica (pregnancy, tight kira belt)",
    patient: "Woman, 28, 30 weeks pregnant", setting: "Antenatal clinic, district hospital",
    vitals: { BP: "112/70", Glucose: "5.2", "Knee jerk": "normal", Power: "normal" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Misdiagnosis as disc disease leads to needless tests and drugs." },
    objectives: [
      { t: "Diagnose and treat", stages: [3, 4] },
      { t: "When to image", stages: [5, 6] },
      { t: "Refractory cases", stages: [7] }
    ],
    pitfalls: [
      { id: "disc", t: "Calling it lumbar disc disease." },
      { id: "preg", t: "Unsafe drugs in pregnancy." }
    ],
    intro: "<p>A <b>30-weeks-pregnant</b> woman with <b>burning outer-thigh numbness</b>, worse standing and with a <b>tight kira belt</b>; normal power and reflexes.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Distribution, posture, clothing, back pain, weakness", a: "<b>Burning/numb patch on the outer front of the right thigh; worse standing and walking, better sitting with belt loosened; tight kira belt; no back pain; no leg weakness or bladder change.</b>", k: "key", min: 1, why: "Tight kira belts and pregnancy compress the nerve; no weakness or back-pain pattern.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Sensation, power, reflexes, Tinel medial to ASIS, pelvic compression", a: "<b>Reduced sensation anterolateral thigh only; hip flexion and quadriceps normal; knee jerk normal; Tinel positive medial to the ASIS; positive pelvic compression test.</b>", k: "key", min: 1, why: "Purely sensory LFCN area; positive bedside tests.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Glucose/HbA1c (clinical diagnosis)", tier: 1, tat: 15, a: "<b>Glucose normal.</b>", k: "key", why: "Diagnosis is clinical; check glucose (diabetes raises risk).", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Disc or nerve?", sec: "ddx",
        teach: "Meralgia: burning/numb outer thigh; no weakness, reflexes normal. Often misdiagnosed as lumbar radiculopathy/disc. L2–L3 radiculopathy: weak hip flexion/quads, knee jerk change. Femoral neuropathy: quadriceps weakness.",
        options: [
          { t: "Meralgia paresthetica — purely sensory, normal power and reflexes", ok: true, why: "The LFCN is purely sensory.", ref: "Meralgia chapter [1]" },
          { t: "L3 disc — lumbar MRI now", ok: false, harm: 15, pit: "disc", why: "No weakness or reflex change; often misdiagnosed as disc." },
          { t: "Femoral neuropathy", ok: false, harm: 10, why: "Her quadriceps are normal." },
          { t: "Hip disease", ok: false, harm: 10, why: "No groin pain on movement." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "First-line — select all.", sec: "manage",
        teach: "Loose clothing/belts, weight loss, avoid aggravating activity, ice. Most patients settle with reassurance and loosening. NSAID short course 7–10 days; physiotherapy. STANDARD (not in chapter): avoid NSAIDs in the third trimester.",
        options: [
          { t: "Loosen the kira belt; avoid prolonged standing", ok: true, why: "Loosening removes nerve compression.", ref: "Meralgia chapter [1]; Bhutan note" },
          { t: "Reassure — usually settles, often after delivery", ok: true, why: "Most settle with reassurance and loosening.", ref: "Meralgia chapter (Bhutan note)" },
          { t: "Ice packs", ok: true, why: "Listed conservative measure.", ref: "Meralgia chapter [1]" },
          { t: "NSAID course at 30 weeks", ok: false, harm: 20, pit: "preg", why: "STANDARD (not in chapter): NSAIDs are avoided in the third trimester." }
        ] },
      { type: "choose", tag: "MRI?", q: "Is the lumbar MRI needed?", sec: "invest",
        teach: "Diagnosis is clinical. Imaging of spine/pelvis if atypical. Pelvic/retroperitoneal mass: red flags, progression.",
        options: [
          { t: "No — clinical diagnosis; image only if atypical or progressive", ok: true, why: "This is the chapter's imaging approach.", ref: "Meralgia chapter [1]" },
          { t: "Yes — always", ok: false, harm: 15, pit: "disc", why: "Meralgia diagnosis is clinical." },
          { t: "CT abdomen in pregnancy", ok: false, harm: 25, why: "Radiation without indication." },
          { t: "Nerve conduction before any advice", ok: false, harm: 10, why: "Often unrecordable; clinical diagnosis." }
        ] },
      { type: "choose", tag: "Red flag", scene: "<p>Another patient has outer-thigh numbness that is <b>spreading over months</b>, with <b>weight loss</b> and new <b>quadriceps weakness</b>.</p>", q: "Action?", sec: "ddx",
        teach: "Pelvic/retroperitoneal mass: red flags, progression. Femoral neuropathy: quadriceps weakness. Imaging of spine/pelvis if atypical.",
        options: [
          { t: "Atypical — image the pelvis and spine for a mass", ok: true, why: "Progression, weight loss and weakness are red flags.", ref: "Meralgia chapter" },
          { t: "Still meralgia — loosen belt", ok: false, harm: 25, why: "Weakness and progression are not meralgia." },
          { t: "Steroid injection at the ASIS", ok: false, harm: 20, why: "Red flags need imaging first." },
          { t: "Reassure and review in a year", ok: false, harm: 25, why: "A pelvic or retroperitoneal mass may be growing." }
        ] },
      { type: "choose", tag: "Diabetes", scene: "<p>A <b>diabetic man</b> has bilateral outer-thigh burning for 6 months despite loose clothing and weight loss.</p>", q: "Next?", sec: "manage",
        teach: "~43/100,000; 247/100,000 in diabetes; up to 20% bilateral. Neuropathic agents if persistent: gabapentin, amitriptyline. US-guided steroid + local anaesthetic injection; repeat may be needed. Refractory: decompression, pulsed RF, neurectomy. Diabetic amyotrophy: pain + weakness.",
        options: [
          { t: "Gabapentin or amitriptyline; then US-guided steroid–anaesthetic injection (JDWNRH)", ok: true, why: "This is the chapter's treatment step-up.", ref: "Meralgia chapter [1]" },
          { t: "Neurectomy first", ok: false, harm: 20, why: "Surgery is for refractory cases after injection." },
          { t: "It must be diabetic amyotrophy", ok: false, harm: 10, why: "Amyotrophy has weakness; this is sensory." },
          { t: "Nothing helps", ok: false, harm: 15, why: "Several treatment options exist." }
        ] }
    ],
    debrief: `<ul><li><b>Burning outer thigh, normal power and reflexes</b> = meralgia, not disc.</li>
      <li>Ask about <b>kira/gho belts, loads, pregnancy</b>; Tinel medial to ASIS.</li>
      <li>Loosen, ice, reassure; NSAID short course (not in late pregnancy).</li>
      <li>Persistent: gabapentin/amitriptyline → US-guided injection → surgery.</li></ul>`
  });

  /* ===================== 5. Foot drop ===================== */
  add({
    id: "footdrop-squatting-farmer-weightloss-leprosy", chapter: "radial-peroneal-nerve-palsy", chapterTitle: "Foot Drop & Wrist Drop (Peroneal and Radial Nerve Palsy)",
    title: "Slapping foot after planting season", teaser: "A 50-year-old farmer has lost weight over the winter and spent the rice-planting season squatting for hours. Now his left foot slaps and his toes catch on the steps. A colleague requests a lumbar MRI. Feel the nerves first.", specialty: "Neurology", hue: 85, level: 3, diff: 5, band: 6,
    badge: "Fibular Neck", diagnosis: "Common peroneal nerve compression palsy (squatting, weight loss)",
    patient: "Man, 50", setting: "Medical OPD, district hospital",
    vitals: { Weight: "52 kg (was 60)", BP: "118/74", Glucose: "5.8", "Ankle dorsiflexion": "2/5" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Contractures and falls set in; the cause of weight loss is still unknown." },
    objectives: [
      { t: "Localise", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Wrist drop", stages: [7] }
    ],
    pitfalls: [
      { id: "l5", t: "Confusing with L5 radiculopathy." },
      { id: "leprosy", t: "Forgetting leprosy." }
    ],
    intro: "<p>A 50-year-old farmer with <b>weight loss</b> and <b>long squatting</b>, now <b>left foot drop</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, squatting, leg crossing, back pain, weight loss, numb patches", a: "<b>Foot drop after weeks of squatting to plant rice; 8 kg weight loss over winter with cough; no back pain; numb top of foot; no pale numb skin patches.</b>", k: "key", min: 1, why: "Prolonged squatting and weight loss predispose; no back pain; consider leprosy.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Dorsiflexion, eversion, inversion, hip abduction, sensation, nerves", a: "<b>Weak dorsiflexion and eversion; inversion and hip abduction normal; numb dorsum of foot and first web; peroneal nerve at fibular neck not thickened; no skin patches.</b>", k: "key", min: 1, why: "L5 would weaken inversion and hip abduction; feel for thickened nerves (leprosy).", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Glucose, CXR, sputum TB test, nerve conduction if available", tier: 2, tat: 120, a: "<b>Glucose normal; CXR right upper-zone shadowing; sputum GeneXpert positive (TB). NCS: conduction block at the fibular neck.</b>", k: "key", why: "Weight loss (TB, cancer, alcohol) predisposes; NCS localises.", sec: "invest" }
      ] },
      { type: "choose", tag: "Localise", q: "Peroneal nerve or L5 root?", sec: "ddx",
        teach: "Foot drop: weak dorsiflexion + eversion; numb top of foot. L5: weak hip abduction (gluteus medius) and inversion; back pain. Site: fibular neck.",
        options: [
          { t: "Common peroneal nerve at the fibular neck — inversion and hip abduction spared", ok: true, why: "An L5 lesion would weaken both.", ref: "Foot drop chapter (Merck)" },
          { t: "L5 radiculopathy — lumbar MRI", ok: false, harm: 15, pit: "l5", why: "Inversion and hip abduction are normal." },
          { t: "Stroke", ok: false, harm: 10, why: "Isolated peripheral pattern." },
          { t: "Leprosy neuritis", ok: false, harm: 10, pit: "leprosy", why: "No thickened nerve or skin patches — but always check." }
        ] },
      { type: "choose", tag: "Manage", multi: true, q: "Plan — select all.", sec: "manage",
        teach: "Remove the cause: stop leg crossing and long squatting; pad the knee. Ankle-foot brace for foot drop. Physiotherapy: passive range to prevent contracture. Treat underlying disease: nutrition, TB.",
        options: [
          { t: "Stop long squatting and leg crossing; pad the knee", ok: true, why: "The first step is to remove the pressure.", ref: "Foot drop chapter (Merck; MedlinePlus)" },
          { t: "Ankle-foot brace", ok: true, why: "Keeps function, prevents contracture.", ref: "Foot drop chapter" },
          { t: "Treat TB and support nutrition", ok: true, why: "Treat the underlying cause of weight loss.", ref: "Foot drop chapter" },
          { t: "Immediate nerve exploration surgery", ok: false, harm: 20, why: "Surgery only for fixed compression, progression or no recovery." }
        ] },
      { type: "choose", tag: "Refer", q: "When to refer to surgery/neurology?", sec: "manage",
        teach: "Refer: no recovery by 6–8 weeks, fracture-related, or progressive. Compression myelin injury recovers in weeks; axonal loss takes months, may be partial. Tendon transfer for permanent palsy.",
        options: [
          { t: "If no recovery by 6–8 weeks, fracture-related, or progressive", ok: true, why: "The chapter's referral rule.", ref: "Foot drop chapter" },
          { t: "Refer only after 2 years", ok: false, harm: 15, why: "Refer if no recovery by 6–8 weeks." },
          { t: "Never refer", ok: false, harm: 15, why: "Some palsies do need surgery." },
          { t: "Refer today for tendon transfer", ok: false, harm: 15, why: "Only for permanent palsy." }
        ] },
      { type: "choose", tag: "Pain", q: "Burning foot pain. Which order is the error?", sec: "drugs",
        teach: "Pain: gabapentin, amitriptyline or carbamazepine; short NSAID (ibuprofen). Leprosy reaction: prednisolone per leprosy programme. STANDARD (not in chapter): rifampicin in TB treatment lowers levels of several drugs, including carbamazepine.",
        options: [
          { t: "Long-term daily ibuprofen for months", ok: true, why: "NSAID only short term. STANDARD (not in chapter) for long-term risks." },
          { t: "Gabapentin for neuropathic pain", ok: false, harm: 10, why: "Gabapentin is a listed option." },
          { t: "Amitriptyline at night", ok: false, harm: 10, why: "Amitriptyline is a listed option." },
          { t: "Short course of ibuprofen", ok: false, harm: 10, why: "A short NSAID course is listed." }
        ] },
      { type: "choose", tag: "Wrist drop", scene: "<p>A man woke after a night of heavy drinking, <b>arm hung over a chair</b>; now he <b>can't lift his wrist or fingers</b>; triceps normal.</p>", q: "Diagnosis and splint?", sec: "populations",
        teach: "Radial palsy at the spiral groove: arm over chair in deep sleep/intoxication; weak wrist and finger extension; numb back of thumb web. C7 mimic: weak triceps. Wrist extension splint (with finger support).",
        options: [
          { t: "Radial nerve palsy ('Saturday night') — wrist extension splint with finger support; expect recovery in weeks", ok: true, why: "Triceps spared; compression at the spiral groove.", ref: "Foot drop chapter (Merck; MedlinePlus)" },
          { t: "C7 radiculopathy", ok: false, harm: 10, why: "In C7 radiculopathy triceps would be weak." },
          { t: "Stroke — thrombolysis", ok: false, harm: 25, why: "Isolated peripheral pattern after compression." },
          { t: "No splint — let the wrist hang", ok: false, harm: 15, why: "Splint prevents contracture." }
        ] }
    ],
    debrief: `<ul><li>Foot drop with <b>spared inversion and hip abduction</b> = peroneal nerve, not L5.</li>
      <li>Squatting, leg crossing, <b>weight loss</b> (find TB/cancer/alcohol); always consider leprosy.</li>
      <li>Remove pressure, AFO, physio; refer if no recovery by 6–8 weeks.</li>
      <li>Arm over chair → radial palsy; wrist splint.</li></ul>`
  });
})();
