/* Clinical Quest cases, set 215 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   normal pressure hydrocephalus, functional seizures, MS relapse, falls in an older man, B12 paraesthesia.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. NPH ===================== */
  add({
    id: "nph-magnetic-gait-urgency", chapter: "normal-pressure-hydrocephalus", chapterTitle: "Normal pressure hydrocephalus (NPH)",
    title: "Feet stuck to the floor", teaser: "A 78-year-old man shuffles with his feet 'stuck' to the floor, has fallen twice, is slower in thought and now has urinary urgency. Levodopa did nothing. A treatable cause of falls and slowing.", specialty: "Neurology", hue: 200, level: 3, diff: 3, band: 3,
    badge: "Wet, Wobbly, Wacky", diagnosis: "Idiopathic normal pressure hydrocephalus",
    patient: "Man, 78", setting: "District hospital medical OPD, Trashigang",
    vitals: { BP: "136/80", HR: "74", T: "36.6 °C", RR: "14" }, start: 55, target: 145,
    objectives: [
      { t: "Recognise the triad", stages: [3] },
      { t: "Image and tap test", stages: [4] },
      { t: "Avoid harm; shunt complications", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "anticholinergic", t: "Anticholinergics for urgency." },
      { id: "label-pd", t: "Labelling as Parkinson disease." }
    ],
    intro: "<p>A 78-year-old man has <b>fallen twice</b>; he <b>shuffles with feet stuck to the floor</b>. A trial of levodopa did nothing.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Gait, thinking, bladder", a: "<b>Small shuffling steps; apathetic and slow; urinary urgency and some incontinence.</b>", k: "key", why: "Gait, cognition and urinary symptoms are the triad.", sec: "glance" },
        { t: "Recent fall on anticoagulant, tremor", a: "No anticoagulant; no rest tremor.", k: "ok", why: "These suggest subdural or Parkinson disease.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Gait", a: "<b>Wide-based magnetic gait; unstable turning.</b>", k: "key", why: "Magnetic gait is typical of NPH.", sec: "presentation" },
        { t: "Legs, sensory level", a: "No spasticity or level.", k: "ok", why: "Spastic legs suggest cervical myelopathy.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "CT head", tier: 3, tat: 480, a: "<b>Evans index 0.36; tight high convexity; wide Sylvian fissures (DESH).</b>", k: "key", why: "Evans ≥ 0.3 + DESH supports NPH.", sec: "glance" },
        { t: "Timed walk", tier: 1, tat: 10, a: "TUG 24 s.", k: "ok", why: "Timed walk before and after the tap.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Most likely?", sec: "glance",
        teach: "NPH triad: gait (94–100%), cognition (78–98%), urinary (60–92%). Consider NPH in any older person with falls and Parkinson-like walking who does not respond to levodopa.",
        options: [
          { t: "Idiopathic normal pressure hydrocephalus", ok: true, why: "Triad, no levodopa response, Evans 0.36 with DESH.", ref: "NPH chapter [1][2]; Bhutan note" },
          { t: "Parkinson disease", ok: false, harm: 20, pit: "label-pd", why: "No tremor and no levodopa response." },
          { t: "Alzheimer disease", ok: false, harm: 15, why: "Gait came first; imaging shows DESH, not atrophy alone." },
          { t: "Normal ageing", ok: false, harm: 25, why: "NPH is progressive and treatable." }
        ] },
      { type: "choose", tag: "Tap", q: "Next step?", sec: "invest", heal: 15,
        teach: "LP: normal pressure (≤ 200 mmH₂O); remove 30–50 mL; reassess gait within 24 h and up to a week. Tap and shunting at JDWNRH neurosurgery.",
        options: [
          { t: "Refer to JDWNRH for a tap test: remove 30–50 mL CSF, retest gait", ok: true, why: "Gait improvement after the tap predicts shunt benefit.", ref: "NPH chapter [1][2]" },
          { t: "Increase levodopa", ok: false, harm: 20, pit: "label-pd", why: "No response already; this is NPH." },
          { t: "Acetazolamide", ok: false, harm: 15, why: "Acetazolamide is not established for NPH." },
          { t: "Remove 300–500 mL CSF", ok: false, harm: 35, why: "Tenfold error: the tap removes 30–50 mL." }
        ] },
      { type: "choose", tag: "Urgency", q: "The family asks for a tablet for his urgency.", sec: "drugs",
        teach: "Manage urgency cautiously — anticholinergics worsen cognition. No effective drug for NPH. Physiotherapy, falls prevention, continence care.",
        options: [
          { t: "Continence care and timed voiding; avoid anticholinergics; falls prevention", ok: true, why: "Anticholinergics worsen cognition.", ref: "NPH chapter" },
          { t: "Oxybutynin three times daily", ok: false, harm: 25, pit: "anticholinergic", why: "Anticholinergics worsen cognition." },
          { t: "Catheterise permanently", ok: false, harm: 20, why: "Continence care comes first, not a permanent catheter." },
          { t: "Diazepam for anxiety about falls", ok: false, harm: 25, why: "Sedatives add to his fall risk." }
        ] },
      { type: "choose", tag: "After shunt", scene: "<p>After a VP shunt his walking improved; 2 months later he has a <b>headache and new confusion</b>.</p>", q: "Think?", sec: "scenarios",
        teach: "Headache after shunt with new confusion → CT: subdural from over-drainage.",
        options: [
          { t: "CT head — possible subdural from over-drainage", ok: true, why: "Over-drainage can cause subdural haematoma.", ref: "NPH chapter [2]" },
          { t: "Paracetamol and wait", ok: false, harm: 30, why: "New confusion after shunt needs CT." },
          { t: "Start antidepressant", ok: false, harm: 25, why: "Exclude a subdural haematoma first with CT." },
          { t: "Remove more CSF by LP", ok: false, harm: 30, why: "Over-drainage is the suspected problem." }
        ] }
    ],
    debrief: `<ul><li><b>Gait + cognition + urinary</b> in an older person → NPH.</li>
      <li><b>No levodopa response</b> → think NPH.</li>
      <li><b>CT: Evans ≥ 0.3 + DESH;</b> tap 30–50 mL → shunt.</li>
      <li><b>Avoid anticholinergics;</b> post-shunt headache → CT for subdural.</li></ul>`
  });

  /* ===================== 2. Functional seizures ===================== */
  add({
    id: "fnd-seizures-eyes-closed", chapter: "functional-neurological-disorder", chapterTitle: "Functional Neurological Disorder",
    title: "Long seizures, eyes shut", teaser: "A 19-year-old student has 'seizures' lasting 15 minutes with eyes tightly closed and side-to-side head movements; she talks normally straight after. Three antiepileptics haven't helped. Real, common, treatable — and not epilepsy.", specialty: "Neurology", hue: 260, level: 3, diff: 3, band: 3,
    badge: "Real, Not Faked", diagnosis: "Functional (dissociative) seizures",
    patient: "Woman, 19", setting: "District hospital emergency, Thimphu",
    vitals: { HR: "96", BP: "118/74", SpO2: "99%", T: "36.7 °C" }, start: 50, target: 145,
    objectives: [
      { t: "Recognise functional seizures", stages: [3] },
      { t: "Explain and treat", stages: [4] },
      { t: "Avoid harm; functional weakness", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "aed", t: "More antiepileptics or rescue drugs." },
      { id: "faking", t: "Telling her she is faking." }
    ],
    intro: "<p>A 19-year-old student is brought in having a <b>'seizure' for 15 minutes</b>, <b>eyes tightly closed</b>, head moving side to side.</p>",
    stages: [
      { type: "history", q: "Ask (after).", items: [
        { t: "After the attack", a: "<b>Talks normally straight after; no confusion; no tongue bite or injury.</b>", k: "key", why: "No confusion after, long duration and eyes closed suggest functional seizures.", sec: "presentation" },
        { t: "Stress, mood", a: "Exam pressure; low mood; past trauma.", k: "ok", why: "Adverse events and depression are risk factors.", sec: "overview" },
        { t: "Drugs tried", a: "Three antiepileptics; no change.", k: "ok", why: "Antiepileptics don't help functional seizures.", sec: "drugs" }
      ] },
      { type: "exam", q: "Examine during an attack.", items: [
        { t: "Eye opening", a: "<b>Resists eye opening.</b>", k: "key", why: "Resisted eye opening is a positive sign.", sec: "glance" },
        { t: "SpO₂, colour", a: "Pink, SpO₂ 99%.", k: "ok", why: "Remains well oxygenated.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Glucose, ECG", tier: 1, tat: 10, a: "<b>Normal.</b>", k: "key", why: "Exclude hypoglycaemia and cardiac causes.", sec: "overview" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Most likely?", sec: "presentation",
        teach: "Functional (dissociative) seizures: long, eyes closed, side-to-side head movements, no confusion after (STG). Not faked, not intentional.",
        options: [
          { t: "Functional (dissociative) seizures", ok: true, why: "Long, eyes closed, resisted eye opening, no confusion after.", ref: "FND chapter; STG Table 7.2" },
          { t: "Status epilepticus — IV diazepam", ok: false, harm: 30, pit: "aed", why: "Positive functional signs; rescue drugs only if epilepsy coexists." },
          { t: "She is pretending", ok: false, harm: 30, pit: "faking", why: "FND is not faked or intentional." },
          { t: "Hypoglycaemia", ok: false, harm: 15, why: "Glucose is normal, so not hypoglycaemia." }
        ] },
      { type: "choose", tag: "Explain", q: "Plan?", sec: "manage", heal: 15,
        teach: "Name it (FND), say it is real, common and potentially reversible; show the positive signs; avoid 'nothing wrong'. Psychotherapy/CBT; treat depression (fluoxetine). Stop unneeded antiepileptics once diagnosis is secure.",
        options: [
          { t: "Name FND, explain it is real and treatable; CBT; treat low mood; plan to withdraw antiepileptics with neurology", ok: true, why: "Explanation and therapy are the treatment.", ref: "FND chapter (Merck)" },
          { t: "Tell her nothing is wrong", ok: false, harm: 25, pit: "faking", why: "Avoid 'nothing wrong'; it is a real disorder." },
          { t: "Add a fourth antiepileptic", ok: false, harm: 25, pit: "aed", why: "Antiepileptics don't treat functional seizures." },
          { t: "Admit for repeated CT scans", ok: false, harm: 15, why: "Stop unnecessary tests once diagnosis is secure." }
        ] },
      { type: "choose", tag: "Family", q: "What should the family do in an attack?", sec: "manage",
        teach: "Dissociative seizures: protect, do not restrain, do not give rescue drugs unless epilepsy is also present.",
        options: [
          { t: "Protect from injury, don't restrain, no rescue drugs, stay calm", ok: true, why: "Safe first aid without unnecessary drugs.", ref: "FND chapter" },
          { t: "Give rectal diazepam each time", ok: false, harm: 30, pit: "aed", why: "No rescue drugs unless epilepsy is present." },
          { t: "Hold her down", ok: false, harm: 25, why: "Do not restrain her during an attack." },
          { t: "Pour water on her face", ok: false, harm: 20, why: "Protect her from injury and stay calm." }
        ] },
      { type: "choose", tag: "Weakness", scene: "<p>A <b>24-year-old</b> has a weak left leg; <b>Hoover sign positive</b>; normal reflexes and MRI.</p>", q: "Plan?", sec: "manage",
        teach: "Functional weakness: Hoover sign; physiotherapy for weakness, gait and movement; explain.",
        options: [
          { t: "Explain functional weakness, show Hoover sign; physiotherapy", ok: true, why: "Physiotherapy helps functional weakness.", ref: "FND chapter (Merck)" },
          { t: "Bed rest", ok: false, harm: 20, why: "Deconditioning maintains FND." },
          { t: "Steroids for MS", ok: false, harm: 20, why: "Positive Hoover sign, normal MRI." },
          { t: "Discharge with 'nothing wrong'", ok: false, harm: 25, pit: "faking", why: "Name the diagnosis; it is real." }
        ] }
    ],
    debrief: `<ul><li><b>Long, eyes closed, side-to-side, no confusion after</b> → functional seizures.</li>
      <li><b>Positive signs:</b> resisted eye opening, Hoover.</li>
      <li><b>Name it, real and treatable;</b> CBT, physio; treat mood.</li>
      <li><b>No rescue drugs</b> unless epilepsy coexists.</li></ul>`
  });

  /* ===================== 3. MS relapse ===================== */
  add({
    id: "ms-relapse-numb-legs-uti", chapter: "ms-adult", chapterTitle: "Multiple Sclerosis",
    title: "Numb legs again", teaser: "A 32-year-old woman with known MS has had numb, weak legs rising to the waist for 5 days and a band round her chest. First exclude infection — then decide whether to give steroids.", specialty: "Neurology", hue: 220, level: 3, diff: 3, band: 3,
    badge: "Exclude Infection First", diagnosis: "Disabling MS relapse (spinal cord)",
    patient: "Woman, 32", setting: "District hospital medical ward, Paro",
    vitals: { T: "36.8 °C", HR: "80", BP: "118/74", RR: "14" }, start: 50, target: 145,
    objectives: [
      { t: "Confirm a true relapse", stages: [3] },
      { t: "Treat at the right dose", stages: [4] },
      { t: "Symptom care and what not to suspect", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Methylprednisolone dose errors." },
      { id: "pseudo", t: "Treating an infection-driven pseudo-relapse with steroids." }
    ],
    intro: "<p>A 32-year-old with <b>relapsing–remitting MS</b>, stable for a year, has <b>numbness and weakness rising from the feet</b> for 5 days.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Timing, stability, infection", a: "<b>5 days; stable for 12 months; no fever or urinary symptoms.</b>", k: "key", why: "Relapse: > 24 h, after ≥ 1 month stable, no infection.", sec: "manage" },
        { t: "Function", a: "Can't walk to the toilet without help.", k: "ok", why: "Treat only if it affects usual activities.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Neurology", a: "<b>Sensory level T8; mild leg weakness; brisk reflexes.</b>", k: "key", why: "Spinal cord relapse.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Urine dipstick, temperature, CRP", tier: 1, tat: 30, a: "<b>Normal.</b>", k: "key", why: "Exclude infection before calling it a relapse.", sec: "manage" }
      ] },
      { type: "choose", tag: "Relapse?", q: "Is this a relapse?", sec: "glance",
        teach: "Relapse: new/worse symptoms > 24 h after ≥ 1 month stable, no infection, not > 3 months.",
        options: [
          { t: "Yes — disabling spinal cord relapse", ok: true, why: "New symptoms 5 days after a year stable, no infection.", ref: "MS chapter [1] (NICE)" },
          { t: "Pseudo-relapse from infection", ok: false, harm: 15, pit: "pseudo", why: "Infection has been excluded." },
          { t: "Progressive MS", ok: false, harm: 15, why: "Progressive MS worsens over months–years." },
          { t: "Functional disorder", ok: false, harm: 20, why: "Sensory level and brisk reflexes are objective." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment?", sec: "manage", heal: 15,
        teach: "Methylprednisolone 0.5 g orally daily × 5 days, or 1 g IV daily × 3–5 days, within 14 days. No lower doses. In Bhutan methylprednisolone is 500 mg injection — IV 1 g daily = 2 vials. Warn about insomnia, mood, glucose.",
        options: [
          { t: "IV methylprednisolone 1 g (2 × 500 mg vials) daily for 3–5 days; warn about glucose, mood, sleep", ok: true, why: "1 g = 2 vials of 500 mg; within 14 days.", ref: "MS chapter [1]; Bhutan note" },
          { t: "Methylprednisolone 100 mg IV", ok: false, harm: 35, pit: "dose-error", why: "Tenfold error; no lower doses." },
          { t: "Methylprednisolone 10 g IV", ok: false, harm: 40, pit: "dose-error", why: "Tenfold error: 1 g daily." },
          { t: "No treatment though disabling", ok: false, harm: 25, why: "Disabling relapses are treated." }
        ] },
      { type: "choose", tag: "Symptoms", q: "After the relapse she has stiff legs and fatigue.", sec: "manage",
        teach: "Spasticity: treat triggers (pressure sores, bladder/bowel, infection, pain); baclofen first-line; physiotherapy. Fatigue: look for other causes; exercise; no B12 injections for fatigue. Neurologist for DMT.",
        options: [
          { t: "Baclofen and physiotherapy; check triggers; exercise for fatigue; neurologist for DMT", ok: true, why: "Symptom care plus long-term disease control.", ref: "MS chapter [1]" },
          { t: "B12 injections for fatigue", ok: false, harm: 15, why: "No B12 injections for MS fatigue." },
          { t: "Long-term oral steroids", ok: false, harm: 25, why: "Steroids are only for disabling relapses." },
          { t: "Bed rest", ok: false, harm: 15, why: "Exercise, not bed rest, helps MS fatigue." }
        ] },
      { type: "choose", tag: "Tingling", scene: "<p>A <b>25-year-old</b> worried about MS has <b>vague tingling and tiredness</b>; neurological exam normal.</p>", q: "Plan?", sec: "glance",
        teach: "Do not suspect MS from fatigue, depression, dizziness or vague tingling alone. Suspect: painful monocular vision loss, diplopia, ascending numbness/weakness, Lhermitte's.",
        options: [
          { t: "These alone don't suggest MS — look for other causes and reassure", ok: true, why: "Vague tingling or fatigue alone is not an MS pointer.", ref: "MS chapter [1]" },
          { t: "MRI brain and spine urgently", ok: false, harm: 15, why: "No MS features to suspect." },
          { t: "Start steroids", ok: false, harm: 30, why: "There is no relapse and no MS diagnosis." },
          { t: "Refer for DMT", ok: false, harm: 25, why: "There is no diagnosis of MS to treat." }
        ] }
    ],
    debrief: `<ul><li><b>Relapse:</b> > 24 h, after ≥ 1 month stable, infection excluded.</li>
      <li><b>Disabling:</b> methylprednisolone 1 g IV (2 × 500 mg) × 3–5 days or 0.5 g oral × 5 days.</li>
      <li><b>Spasticity:</b> baclofen, physio; no B12 for fatigue.</li>
      <li><b>Vague tingling alone</b> doesn't suggest MS.</li></ul>`
  });

  /* ===================== 4. Falls in an older man ===================== */
  add({
    id: "falls-80-sleeping-tablet", chapter: "older-people-health", chapterTitle: "Health of Older People — Assessment, Falls and Medicines",
    title: "Two falls in three months", teaser: "An 80-year-old man has fallen twice in three months. He takes amlodipine, a sleeping tablet and an antihistamine. Lying 140/80, standing 112/70. Ask about falls at every visit — and look at the medicines.", specialty: "Geriatrics", hue: 30, level: 3, diff: 2, band: 3,
    badge: "Check the Medicines", diagnosis: "Falls from orthostatic hypotension and sedating drugs",
    patient: "Man, 80", setting: "District hospital NCD clinic, Haa",
    vitals: { BP: "140/80 lying", HR: "72", T: "36.6 °C", RR: "14" }, start: 55, target: 145,
    objectives: [
      { t: "Find fall causes", stages: [3] },
      { t: "Reduce medicines", stages: [4] },
      { t: "Exercise, home and bones", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "add-sedative", t: "Adding sedatives." },
      { id: "ignore-falls", t: "Ignoring falls as ageing." }
    ],
    intro: "<p>An 80-year-old man has <b>fallen twice in 3 months</b>, both times getting up at night.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Medicines", a: "<b>Amlodipine, a nightly sleeping tablet and an antihistamine.</b>", k: "key", why: "Psychoactive drugs and antihypertensives raise fall risk.", sec: "drugs" },
        { t: "Before the fall", a: "Dizzy on standing; no palpitations or blackout.", k: "ok", why: "Ask about dizziness, palpitations, syncope.", sec: "presentation" },
        { t: "Home", a: "Steep stairs; outdoor toilet; dim light.", k: "ok", why: "Home hazards matter.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Lying and standing BP", a: "<b>140/80 lying; 112/70 at 3 min standing.</b>", k: "key", why: "Lying/standing BP at 1 and 3 min.", sec: "glance" },
        { t: "Timed Up and Go", a: "TUG 18 s.", k: "ok", why: "> 12 s = high fall risk.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Glucose, vision, ECG", tier: 1, tat: 30, a: "<b>Glucose normal; cataract in one eye; ECG sinus.</b>", k: "key", why: "Look for hypoglycaemia, poor vision, arrhythmia.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Cause", q: "Main causes?", sec: "scenarios",
        teach: "Orthostatic hypotension and sedating drugs; risk rises with each drug, psychoactive drugs worst.",
        options: [
          { t: "Orthostatic hypotension and sedating drugs (plus cataract, home hazards)", ok: true, why: "28 mmHg systolic drop, TUG 18 s, sedatives.", ref: "Older people chapter [2]" },
          { t: "Normal ageing", ok: false, harm: 25, pit: "ignore-falls", why: "Falls are the leading cause of injury death ≥ 65; find causes." },
          { t: "Epilepsy", ok: false, harm: 15, why: "No seizure features in his history." },
          { t: "Stroke", ok: false, harm: 15, why: "No focal neurological signs on examination." }
        ] },
      { type: "choose", tag: "Medicines", q: "Medicine plan?", sec: "manage", heal: 15,
        teach: "Review and reduce medicines, especially psychoactive drugs; stop/reduce sedatives; review the antihypertensive.",
        options: [
          { t: "Taper the sleeping tablet, stop the antihistamine, review/reduce amlodipine", ok: true, why: "Removes the main drug causes of falls.", ref: "Older people chapter [2]" },
          { t: "Add diazepam for better sleep", ok: false, harm: 35, pit: "add-sedative", why: "Psychoactive drugs carry the highest fall risk." },
          { t: "Add a stronger antihistamine", ok: false, harm: 30, pit: "add-sedative", why: "Sedating drugs raise fall risk." },
          { t: "Change nothing", ok: false, harm: 25, why: "Medicines are the main modifiable cause." }
        ] },
      { type: "choose", tag: "Prevent", q: "Other measures?", sec: "manage",
        teach: "Physiotherapy/exercise for ≥ 2 falls or abnormal gait (≥ 4 months; tai chi); home hazards: lighting, night lights, rails, remove rugs; bone health; teach safe falling; involve carers.",
        options: [
          { t: "Strength and balance exercise ≥ 4 months, night light and rails, bone health, cataract referral, involve family", ok: true, why: "Multifactorial prevention keeps him independent.", ref: "Older people chapter [1][2]" },
          { t: "Keep him in bed to avoid falls", ok: false, harm: 25, why: "Immobility worsens weakness." },
          { t: "Exercise for 1 week only", ok: false, harm: 15, why: "Exercise should continue for at least 4 months." },
          { t: "Nothing for the cataract", ok: false, harm: 15, why: "Poor vision is a fall cause." }
        ] },
      { type: "choose", tag: "Assess", scene: "<p>His <b>78-year-old wife</b> has trouble cooking and managing money, and is low in mood.</p>", q: "Approach?", sec: "overview",
        teach: "Comprehensive assessment: ADLs/IADLs, vision, hearing, continence, gait, memory, mood, nutrition, medicines, social support; shared plan with carers.",
        options: [
          { t: "Comprehensive assessment: function, memory and mood screen, medicines, support; plan with family", ok: true, why: "A structured assessment finds treatable problems.", ref: "Older people chapter [1]" },
          { t: "Just old age", ok: false, harm: 20, why: "IADL decline and low mood need assessment." },
          { t: "Start a sleeping tablet", ok: false, harm: 25, pit: "add-sedative", why: "Sedatives raise fall risk." },
          { t: "Admit to hospital permanently", ok: false, harm: 20, why: "Make a shared plan; most live with family." }
        ] }
    ],
    debrief: `<ul><li><b>Ask about falls every visit;</b> TUG &gt; 12 s = high risk.</li>
      <li><b>Lying/standing BP</b> at 1 and 3 min.</li>
      <li><b>Reduce psychoactive drugs</b> and review antihypertensives.</li>
      <li><b>Exercise ≥ 4 months,</b> home hazards, bones, vision.</li></ul>`
  });

  /* ===================== 5. B12 paraesthesia ===================== */
  add({
    id: "tingling-monk-metformin-b12", chapter: "numbness-paraesthesia", chapterTitle: "Numbness and tingling (paraesthesia) in adults",
    title: "Tingling hands and feet", teaser: "A 58-year-old vegetarian monk on metformin for 8 years has tingling in his feet and hands and is unsteady in the dark. The pattern localises — and one cause is easy to fix.", specialty: "Neurology", hue: 180, level: 3, diff: 2, band: 3,
    badge: "Pattern Localises", diagnosis: "Vitamin B12 deficiency neuropathy",
    patient: "Man, 58, monk", setting: "District hospital medical OPD, Punakha",
    vitals: { HR: "84", BP: "126/78", T: "36.6 °C", RR: "14" }, start: 60, target: 145,
    objectives: [
      { t: "Localise the lesion", stages: [3] },
      { t: "Treat the cause", stages: [4] },
      { t: "Emergencies by pattern", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "miss-cauda", t: "Missing saddle numbness." },
      { id: "no-b12", t: "Not checking B12 on metformin/vegetarian diet." }
    ],
    intro: "<p>A 58-year-old <b>vegetarian monk</b> on <b>metformin for 8 years</b> has <b>tingling in both feet and hands</b> for 6 months.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Diet, drugs", a: "<b>Strict vegetarian; metformin 8 years; no isoniazid or alcohol.</b>", k: "key", why: "Vegetarian diet and metformin cause B12 deficiency.", sec: "overview" },
        { t: "Bladder, saddle, onset", a: "Gradual; bladder normal; no saddle numbness.", k: "ok", why: "Saddle numbness = cauda equina.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Map sensation", a: "<b>Stocking-glove loss; reduced vibration; Romberg positive.</b>", k: "key", why: "Stocking-glove = polyneuropathy; ataxia fits B12.", sec: "glance" },
        { t: "Nerves, skin", a: "No thickened nerves or patches.", k: "ok", why: "Look for leprosy.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Glucose, B12, TSH, FBC", tier: 2, tat: 1440, a: "<b>B12 low; macrocytic anaemia; HbA1c 7.0%.</b>", k: "key", why: "Glucose, B12 and TSH are the core tests.", sec: "glance" }
      ] },
      { type: "choose", tag: "Localise", q: "Pattern and cause?", sec: "glance",
        teach: "Part of one limb = nerve/root; hemibody = brain; level on trunk = cord; stocking-glove = polyneuropathy; saddle = cauda equina. B12 deficiency: vegetarian, metformin, anaemia, ataxia.",
        options: [
          { t: "Stocking-glove polyneuropathy from B12 deficiency", ok: true, why: "Vegetarian, metformin, low B12, ataxia, macrocytosis.", ref: "Numbness chapter (Merck); Bhutan note" },
          { t: "Stroke", ok: false, harm: 15, why: "Stroke gives one side of face and body." },
          { t: "Carpal tunnel", ok: false, harm: 10, why: "Feet are involved too, so not carpal tunnel." },
          { t: "Diabetic neuropathy only — ignore B12", ok: false, harm: 25, pit: "no-b12", why: "B12 is low and treatable." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment?", sec: "manage", heal: 15,
        teach: "Treat cause: vitamin B12 replacement; glucose control; foot care for sensory loss. Neurological recovery is slow.",
        options: [
          { t: "B12 replacement, keep metformin with B12 monitoring, foot care", ok: true, why: "B12 replacement treats the cause.", ref: "Numbness chapter" },
          { t: "Stop metformin, no B12", ok: false, harm: 25, pit: "no-b12", why: "Replace B12; metformin can continue with monitoring." },
          { t: "Gabapentin only", ok: false, harm: 20, pit: "no-b12", why: "Treat the cause, not just symptoms." },
          { t: "Folic acid alone", ok: false, harm: 25, pit: "no-b12", why: "B12 deficiency needs B12." }
        ] },
      { type: "choose", tag: "Level", scene: "<p>A <b>45-year-old</b> has <b>numbness below the umbilicus on both sides</b>, weak legs and back pain.</p>", q: "Plan?", sec: "manage",
        teach: "Level on trunk = cord — urgent MRI and surgery.",
        options: [
          { t: "Cord lesion — urgent MRI and surgical referral", ok: true, why: "A sensory level means spinal cord compression risk.", ref: "Numbness chapter (Merck)" },
          { t: "Peripheral neuropathy — B12", ok: false, harm: 30, why: "A level localises to the cord." },
          { t: "Physiotherapy", ok: false, harm: 30, why: "A sensory level needs urgent MRI." },
          { t: "Review next month", ok: false, harm: 35, why: "Cord compression is an emergency." }
        ] },
      { type: "choose", tag: "Saddle", scene: "<p>A man with sciatica now has <b>numbness around the anus and genitals</b> and can't pass urine.</p>", q: "Plan?", sec: "manage",
        teach: "Saddle area = cauda equina/conus: urgent MRI and surgery.",
        options: [
          { t: "Cauda equina — urgent MRI and surgery", ok: true, why: "Saddle numbness with retention is an emergency.", ref: "Numbness chapter" },
          { t: "Catheter and analgesia, review in a week", ok: false, harm: 35, pit: "miss-cauda", why: "Cauda equina needs urgent surgery." },
          { t: "Bed rest for sciatica", ok: false, harm: 35, pit: "miss-cauda", why: "Saddle numbness is a red flag." },
          { t: "Gabapentin", ok: false, harm: 30, pit: "miss-cauda", why: "Saddle numbness needs urgent MRI and surgery." }
        ] }
    ],
    debrief: `<ul><li><b>Pattern localises:</b> limb part = nerve, hemibody = brain, level = cord, glove = neuropathy, saddle = cauda.</li>
      <li><b>Vegetarian + metformin</b> → check B12.</li>
      <li><b>Glucose, B12, TSH</b> for all.</li>
      <li><b>Level or saddle</b> → urgent MRI.</li></ul>`
  });
})();
