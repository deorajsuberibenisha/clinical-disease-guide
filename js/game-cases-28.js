/* Clinical Quest cases, set 28 (17 Dec 2026): District-MO band (band 3, diff 3) —
   first seizure from neurocysticercosis, first-episode psychosis with agitation, major trauma,
   hypothermia with frostbite, acute angle-closure glaucoma.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Seizure: neurocysticercosis and status ===================== */
  add({
    id: "seizure-tsirang-pigs", chapter: "epilepsy-adult", chapterTitle: "Seizures, Epilepsy & Status Epilepticus — Adults",
    title: "He shook for two minutes", teaser: "A farmer who keeps pigs had his first convulsion last night. Today he seizes again in the emergency room — and doesn't stop.", specialty: "Neurology", hue: 270, level: 3, diff: 3, band: 3,
    badge: "Five-Minute Rule", diagnosis: "Seizures due to neurocysticercosis, with an episode of status epilepticus",
    patient: "Man, 34 years, 60 kg", setting: "Tsirang district hospital",
    vitals: { Pulse: "104", BP: "138/86", SpO2: "95%", Glucose: "5.4" }, start: 50, target: 85,
    decay: { grace: 80, every: 10, drop: 6, why: "The seizure ran on and became harder to stop." },
    objectives: [
      { t: "Tell a seizure from its mimics", stages: [3] },
      { t: "Treat status epilepticus in the right order and doses", stages: [4, 5] },
      { t: "Treat neurocysticercosis and choose a long-term drug", stages: [7, 8] },
      { t: "Give safety and first-aid advice", stages: [9] }
    ],
    pitfalls: [
      { id: "wait-status", t: "Waiting beyond 5 minutes to treat." },
      { id: "third-benzo", t: "More than two benzodiazepine doses." },
      { id: "spoon", t: "Putting things in the mouth." },
      { id: "dose-error", t: "Dose errors." },
      { id: "valproate-women", t: "Valproate for women who could become pregnant." }
    ],
    intro: "<p>A 34-year-old farmer had his <b>first generalised convulsion</b> last night. In the emergency room he has another, which is <b>still going at 5 minutes</b>.</p>",
    stages: [
      { type: "history", q: "Ask his wife (who saw last night's event).", items: [
        { t: "What happened exactly?", a: "<b>Cried out, stiffened, shook all limbs for 2 minutes, bit the side of his tongue, slept for an hour.</b>", k: "key", why: "Classic generalised tonic-clonic seizure.", sec: "presentation" },
        { t: "Pigs, pork, tapeworm segments?", a: "<b>Keeps pigs; eats pork.</b>", k: "key", why: "Neurocysticercosis is a leading cause of adult-onset epilepsy in South Asia.", sec: "overview" },
        { t: "Alcohol — when was the last drink?", a: "None for a week.", k: "key", why: "Withdrawal seizures occur 6–48 hours after the last drink.", sec: "overview" },
        { t: "Head injury, fever, headache, isoniazid?", a: "None.", k: "ok", why: "Other provoked causes.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Airway and breathing during the seizure", a: "<b>Jaw clenched, SpO₂ 92%, secretions.</b>", k: "key", why: "ABC and oxygen first.", sec: "manage" },
        { t: "Tongue", a: "Lateral tongue bite.", k: "key", why: "Lateral bite is specific for seizure.", sec: "presentation" },
        { t: "Neurology after recovery", a: "No focal deficit; fundi normal.", k: "key", why: "Check eyes before antiparasitic treatment.", sec: "manage" },
        { t: "Neck stiffness, rash", a: "None.", k: "ok", why: "Meningitis.", sec: "overview" }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "Bedside glucose", tier: 1, tat: 2, a: "<b>5.4 mmol/L.</b>", k: "key", why: "Check glucose first in every seizure.", sec: "manage" },
        { t: "Sodium, calcium, magnesium, creatinine", tier: 2, tat: 60, a: "Normal.", k: "key", why: "Metabolic causes.", sec: "overview" },
        { t: "CT head (refer)", tier: 3, tat: 1440, a: "<b>Several small calcified lesions and one ring-enhancing cyst.</b>", k: "key", why: "Neurocysticercosis.", sec: "overview" },
        { t: "EEG before any treatment", tier: 3, tat: 2880, a: "Not available; delay.", k: "harm", why: "Status is treated now, not after an EEG.", sec: "manage" }
      ] },
      { type: "choose", tag: "Seizure?", q: "Eyes open, stiffening then rhythmic jerking 2 minutes, lateral tongue bite, sleepy after. Seizure, faint or psychogenic?", sec: "presentation",
        teach: "Epileptic seizure: 1–2 min, eyes open, stiffening then rhythmic jerking, lateral tongue bite, confused afterwards. Syncope: seconds, quick recovery, pale. Psychogenic: long, waxing, eyes closed, side-to-side head shaking.",
        options: [
          { t: "Epileptic generalised tonic-clonic seizure", ok: true, why: "Lateral bite and post-ictal sleep are typical.", ref: "ILAE; NICE NG217" },
          { t: "Faint", ok: false, why: "Fainting lasts seconds with quick recovery." },
          { t: "Psychogenic non-epileptic seizure", ok: false, why: "Eyes open, lateral bite, post-ictal confusion." },
          { t: "Drunkenness", ok: false, why: "No alcohol for a week, so not withdrawal." }
        ] },
      { type: "choose", tag: "Five minutes", q: "The seizure has lasted 5 minutes. What now?", sec: "manage", heal: 15,
        teach: "A seizure lasting 5 minutes, or repeated seizures without recovery, is status epilepticus: treat now. 0–5 min: ABC, oxygen, glucose, IV access. 5 min: diazepam 10 mg IV (or midazolam 10 mg IM/buccal, or diazepam 10–20 mg rectally); repeat once after 5–10 minutes.",
        options: [
          { t: "Status: oxygen, then diazepam 10 mg IV (or midazolam 10 mg buccal/IM)", ok: true, why: "Benzodiazepines work best early; delay makes seizures drug-resistant.", ref: "Bhutan STG §7.7; Glauser 2016" },
          { t: "Wait to 30 minutes, the old definition", ok: false, harm: 25, pit: "wait-status", why: "Status is treated at 5 minutes." },
          { t: "Put a spoon between his teeth", ok: false, harm: 15, pit: "spoon", why: "Nothing in the mouth — causes injury." },
          { t: "Diazepam 100 mg IV", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — recheck the dose arithmetic." }
        ] },
      { type: "choose", tag: "Second line", scene: "<p>After two doses of diazepam (20 minutes), he is still seizing.</p>", q: "What next? He weighs 60 kg.", sec: "manage",
        teach: "About 20 min: levetiracetam 60 mg/kg IV (max 4.5 g) over 10–15 min (60 kg → 3.6 g), or phenytoin 20 mg/kg IV (1,200 mg) in saline at up to 50 mg/min with ECG. 40 min: the other second-line drug or phenobarbital 20 mg/kg; then ICU.",
        options: [
          { t: "Levetiracetam 3.6 g IV (60 mg/kg) over 10–15 minutes, or phenytoin 1,200 mg (20 mg/kg) with ECG", ok: true, why: "A different mechanism is needed after benzodiazepines fail.", ref: "Glauser 2016 (AES); ESETT" },
          { t: "A third and fourth diazepam dose", ok: false, harm: 20, pit: "third-benzo", why: "More than two doses add respiratory depression without benefit." },
          { t: "Phenytoin 12,000 mg", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — recheck the dose arithmetic." },
          { t: "Phenytoin in 5% dextrose fast push", ok: false, harm: 20, why: "Phenytoin precipitates in dextrose; max 50 mg/min with ECG." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do seizures become harder to stop the longer they last?", sec: "patho",
        teach: "During prolonged seizures GABA-A receptors are internalised and glutamate receptors increase — so benzodiazepines lose effect, and a second-line drug with a different mechanism is needed.",
        options: [
          { t: "GABA receptors are withdrawn from the neuron surface, so benzodiazepines lose their target", ok: true, why: "Explains the five-minute rule.", ref: "Chapter pathophysiology" },
          { t: "The patient becomes tolerant to oxygen", ok: false, why: "Receptor change is the mechanism." },
          { t: "Glucose runs out in the brain only", ok: false, why: "Receptor trafficking explains it." },
          { t: "The drugs are broken down faster", ok: false, why: "The target changes, not the drug." }
        ] },
      { type: "choose", tag: "Cause", q: "CT: calcified lesions and one ring-enhancing cyst in a pig farmer. Diagnosis and treatment?", sec: "manage",
        teach: "Neurocysticercosis: anti-seizure medicine for all with seizures. Viable cysts (1–2): albendazole 15 mg/kg/day (max 1,200 mg) for 10–14 days with dexamethasone or prednisolone; check the eyes first. Calcified only: no antiparasitic.",
        options: [
          { t: "Neurocysticercosis: anti-seizure drug + albendazole 900 mg/day (15 mg/kg) with a steroid, after fundoscopy", ok: true, why: "Steroid blunts the reaction as the cyst dies.", ref: "Chapter; IDSA 2017" },
          { t: "Albendazole without steroid or eye check", ok: false, harm: 15, why: "Inflammation as cysts die can worsen seizures or vision." },
          { t: "Albendazole 9,000 mg/day", ok: false, harm: 30, pit: "dose-error", why: "Tenfold; the maximum is 1,200 mg a day." },
          { t: "No anti-seizure medicine", ok: false, harm: 15, why: "A structural cause makes recurrence likely." }
        ] },
      { type: "choose", tag: "Long-term", q: "Which long-term anti-seizure drug for him (a man, focal-origin lesion)?", sec: "manage",
        teach: "Focal: lamotrigine or levetiracetam (alternatives carbamazepine, phenobarbital). Generalised: valproate in men; lamotrigine or levetiracetam in women who could become pregnant. One drug, low dose, slow increase; wait 6 weeks before switching.",
        options: [
          { t: "Levetiracetam or lamotrigine, one drug, start low and titrate", ok: true, why: "First choice for focal-origin seizures.", ref: "NICE NG217; Bhutan STG" },
          { t: "Two drugs at once from the start", ok: false, harm: 10, why: "Start one drug at a time." },
          { t: "Valproate for his sister of 20 with the same problem", ok: false, harm: 15, pit: "valproate-women", why: "Avoid valproate in women who could become pregnant." },
          { t: "Change drug every week", ok: false, why: "Wait at least 6 weeks at a reasonable dose." }
        ] },
      { type: "choose", tag: "Safety", q: "What advice before discharge?", sec: "manage",
        teach: "No driving, no swimming alone, no heights or fire until reviewed. Family first aid: time it, move from danger, cushion head, nothing in the mouth, don't hold down, recovery position after; help if over 5 minutes. Pork hygiene.",
        options: [
          { t: "No driving, swimming alone, heights or fire; first aid for the family; pork and hand hygiene", ok: true, why: "Prevents injury and reinfection.", ref: "Chapter first aid; Bhutan STG" },
          { t: "Hold him down and put a cloth in his mouth during seizures", ok: false, harm: 15, pit: "spoon", why: "Holding down and gagging cause injuries." },
          { t: "He can drive tomorrow", ok: false, harm: 15, why: "Seizures at the wheel kill." },
          { t: "Stop tablets once seizure-free for a month", ok: false, harm: 15, why: "STG: continue at least 3 seizure-free years." }
        ] }
    ],
    debrief: `<ul><li><b>Five-minute rule:</b> glucose → diazepam 10 mg IV / midazolam 10 mg buccal (max twice) → levetiracetam 60 mg/kg or phenytoin 20 mg/kg → ICU.</li>
      <li><b>Pregnant/postpartum:</b> magnesium sulfate. <b>Alcohol:</b> thiamine first; withdrawal seizures don't need long-term drugs.</li>
      <li><b>Neurocysticercosis:</b> anti-seizure drug + albendazole 15 mg/kg with steroid after fundoscopy (not for calcified only).</li>
      <li><b>Long-term:</b> focal → lamotrigine/levetiracetam; no valproate in women who could conceive.</li>
      <li><b>First aid:</b> nothing in the mouth; no driving.</li></ul>`
  });

  /* ===================== 2. First-episode psychosis with agitation ===================== */
  add({
    id: "psychosis-trashigang", chapter: "psychosis-adult", chapterTitle: "Psychosis & the Agitated Patient",
    title: "He hears voices", teaser: "A young man brought in by his family: two months of suspicion and talking to himself, and tonight he is shouting and threatening. Exclude the physical, calm the room, treat the mind.", specialty: "Psychiatry", hue: 240, level: 3, diff: 3, band: 3,
    badge: "Physical Before Psychiatric", diagnosis: "First-episode psychosis (cannabis-associated) with acute agitation",
    patient: "Man, 22 years", setting: "Trashigang hospital emergency",
    vitals: { Pulse: "108", BP: "132/84", Temp: "36.8 °C", Glucose: "5.6" }, start: 50, target: 85,
    objectives: [
      { t: "Exclude delirium and physical causes", stages: [3, 4] },
      { t: "De-escalate and use medicines safely", stages: [5, 6] },
      { t: "Start and continue antipsychotic treatment", stages: [7, 9] },
      { t: "Treat dystonia and plan follow-up", stages: [10] }
    ],
    pitfalls: [
      { id: "miss-organic", t: "Labelling a medical illness as psychosis." },
      { id: "restrain-first", t: "Restraint or injection before de-escalation." },
      { id: "haloperidol-alcohol", t: "Haloperidol in alcohol withdrawal." },
      { id: "stop-early", t: "Stopping treatment too early." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 22-year-old is brought by his family after <b>2 months of poor sleep, suspiciousness and talking to himself</b>. Tonight he is <b>shouting that neighbours are poisoning him</b>.</p>",
    stages: [
      { type: "history", q: "Ask his family (and him, calmly).", items: [
        { t: "Onset, course, fever, confusion?", a: "<b>Gradual over 2 months; no fever; knows where he is.</b>", k: "key", why: "Clear consciousness argues against delirium.", sec: "ddx" },
        { t: "Cannabis, alcohol, other drugs — when last?", a: "<b>Daily cannabis; alcohol occasionally, last a week ago.</b>", k: "key", why: "Cannabis triggers psychosis; recent alcohol stop risks withdrawal.", sec: "patho" },
        { t: "Medicines (steroids, anti-TB), head injury, seizures?", a: "None.", k: "key", why: "Secondary causes.", sec: "overview" },
        { t: "Thoughts of harming himself or others? Weapons?", a: "<b>Says he will 'deal with' the neighbours; no weapon.</b>", k: "key", why: "Risk assessment.", sec: "presentation" },
        { t: "Family beliefs about the cause", a: "They have consulted a lama.", k: "ok", why: "Work with traditional healers without delaying treatment.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Orientation, attention", a: "<b>Oriented, attentive.</b>", k: "key", why: "Delirium is fluctuating and inattentive.", sec: "ddx" },
        { t: "Mental state", a: "<b>Persecutory delusions; second-person voices; laughing to himself.</b>", k: "key", why: "Core psychotic symptoms.", sec: "presentation" },
        { t: "Tremor, sweating, fever, neck stiffness, focal signs", a: "None.", k: "key", why: "Alcohol withdrawal, encephalitis.", sec: "ddx" },
        { t: "Physical examination", a: "Normal.", k: "ok", why: "Required in every case.", sec: "presentation" }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "Glucose, FBC, U&E, LFT, thyroid", tier: 2, tat: 60, a: "Normal.", k: "key", why: "Physical causes.", sec: "invest" },
        { t: "HIV and syphilis", tier: 1, tat: 20, a: "Negative.", k: "key", why: "Treatable organic causes.", sec: "invest" },
        { t: "Urine drug screen", tier: 2, tat: 60, a: "Cannabis positive.", k: "ok", why: "Supports substance contribution.", sec: "invest" },
        { t: "Weight, BP, glucose, lipids baseline", tier: 2, tat: 60, a: "Recorded.", k: "ok", why: "Antipsychotic metabolic monitoring.", sec: "invest" }
      ] },
      { type: "choose", tag: "Exclude", q: "What must you exclude before calling this primary psychosis?", sec: "glance",
        teach: "Exclude delirium, intoxication or withdrawal, head injury, infection, hypoglycaemia, medicines (steroids, anti-TB drugs). Delirium: confused, fluctuating, inattentive — find the medical cause.",
        options: [
          { t: "Delirium, intoxication/withdrawal, infection, head injury, hypoglycaemia and medicines", ok: true, why: "Psychosis can be a sign of physical illness.", ref: "Bhutan STG §10.2.7" },
          { t: "Nothing — psychiatric history is enough", ok: false, harm: 20, pit: "miss-organic", why: "Organic causes kill if missed." },
          { t: "Only spirit possession", ok: false, harm: 15, pit: "miss-organic", why: "Respect beliefs but exclude medical causes." },
          { t: "Only depression", ok: false, why: "Psychotic features dominate." }
        ] },
      { type: "choose", tag: "Diagnose", q: "Clear consciousness, 2 months of delusions and voices, cannabis use, normal tests. What is it?", sec: "overview",
        teach: "First-episode psychosis: delusions, hallucinations, disorganisation; cannabis is a trigger. Schizophrenia needs symptoms ≥1 month with functional decline over 6 months. Refer every first episode (STG).",
        options: [
          { t: "First-episode psychosis, probably cannabis-associated", ok: true, why: "Psychotic symptoms with clear sensorium and normal tests.", ref: "Bhutan STG; NICE CG178" },
          { t: "Delirium", ok: false, why: "He is oriented and attentive." },
          { t: "Alcohol withdrawal delirium", ok: false, why: "No tremor, sweating or fever; a week since alcohol." },
          { t: "Normal behaviour for his age", ok: false, harm: 15, why: "Delusions and hallucinations are not normal." }
        ] },
      { type: "choose", tag: "Calm", q: "He is pacing and shouting. What first?", sec: "manage",
        teach: "Safety (distance, exit, enough staff, police if weapon). De-escalation: calm, empathetic, clear limits, listen, avoid arguing and prolonged eye contact, reduce stimulation. Then oral medicine first.",
        options: [
          { t: "Safe space and exit, enough staff, calm de-escalation, then offer oral medicine", ok: true, why: "Most agitation settles without force.", ref: "Bhutan STG §10.3; NICE NG10" },
          { t: "Restrain him immediately and inject", ok: false, harm: 20, pit: "restrain-first", why: "De-escalation and oral first." },
          { t: "Argue with him about the delusion", ok: false, harm: 10, why: "Arguing escalates agitation." },
          { t: "Leave him alone in a locked room", ok: false, harm: 15, why: "A locked room is unsafe and unmonitored." }
        ] },
      { type: "choose", tag: "Medicine", q: "He accepts medicine. What is the oral choice; and if he had refused and was dangerous?", sec: "manage",
        teach: "Oral first: diazepam 10 mg, or risperidone 2 mg if psychotic, 8-hourly as needed. IM if needed: haloperidol 5–10 mg IM (repeat after 1 hour, max 3 doses a day) ± promethazine 25–50 mg IM. Alcohol dependence: no haloperidol — use diazepam. Monitor pulse, BP, breathing, temperature, consciousness after any injection.",
        options: [
          { t: "Oral risperidone 2 mg; if refusing and dangerous, haloperidol 5–10 mg IM ± promethazine 25–50 mg, then monitor", ok: true, why: "Least restrictive effective option, with monitoring.", ref: "Bhutan STG §10.3" },
          { t: "Haloperidol 50 mg IM", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — recheck the dose arithmetic." },
          { t: "Haloperidol for a patient in alcohol withdrawal", ok: false, harm: 20, pit: "haloperidol-alcohol", why: "Use diazepam in alcohol dependence." },
          { t: "Inject and leave without observation", ok: false, harm: 20, why: "Monitor vital signs after every injection." }
        ] },
      { type: "choose", tag: "Treat", q: "Ongoing treatment?", sec: "manage", heal: 15,
        teach: "Risperidone first choice: 2 mg at night for 1 week, then 3–4 mg (range 2–8 mg/day; STG 2–6 mg/day, max 12). Adequate trial 6–8 weeks. Psychoeducation; stop cannabis; refer every first episode.",
        options: [
          { t: "Risperidone 2 mg at night, increase to 3–4 mg; psychoeducation, stop cannabis, refer to psychiatry", ok: true, why: "Early treatment improves long-term outcome.", ref: "Bhutan STG; ICMR STW" },
          { t: "Diazepam long term only", ok: false, harm: 15, why: "Does not treat psychosis; dependence." },
          { t: "Two antipsychotics together", ok: false, harm: 10, why: "One drug, adequate trial." },
          { t: "Change drug after 3 days", ok: false, why: "Adequate trial is 6–8 weeks." }
        ] },
      { type: "choose", tag: "Why?", q: "How do antipsychotics work, and why do they cause stiffness?", sec: "patho",
        teach: "Psychosis: excess dopamine signalling in mesolimbic pathways. Antipsychotics block D2 receptors — treating positive symptoms but causing extrapyramidal side effects and raised prolactin.",
        options: [
          { t: "They block dopamine D2 receptors — in the limbic system (benefit) and basal ganglia (stiffness)", ok: true, why: "Explains both effect and EPS.", ref: "Standard teaching" },
          { t: "They sedate the brain only", ok: false, why: "D2 blockade is the mechanism." },
          { t: "They increase dopamine", ok: false, why: "They block dopamine, not increase it." },
          { t: "Stiffness is part of the illness", ok: false, why: "It is a drug side effect." }
        ] },
      { type: "choose", tag: "Duration", q: "His family asks how long he must take tablets.", sec: "manage",
        teach: "Same dose 6 months, then lowest effective dose. First episode: at least 1 year (STG) to about 2 years (India STW); 2–3 episodes: at least 5 years; repeated: indefinitely.",
        options: [
          { t: "At least 1 year after a first episode (longer if relapses), with regular follow-up", ok: true, why: "Stopping early causes relapse.", ref: "Bhutan STG; ICMR STW" },
          { t: "Stop when the voices go", ok: false, harm: 15, pit: "stop-early", why: "Relapse is common after early stopping." },
          { t: "One month", ok: false, harm: 15, pit: "stop-early", why: "One month is far too short." },
          { t: "Lifelong for everyone from day one", ok: false, why: "Depends on number of episodes." }
        ] },
      { type: "choose", tag: "Side effect", scene: "<p><b>Day 3</b>: his neck twists to one side and his eyes roll upward; he is frightened.</p>", q: "What is it and what do you give?", sec: "drugs",
        teach: "Acute dystonia (can involve the larynx): promethazine 25 mg IM (or an anticholinergic); trihexyphenidyl 2 mg if EPS persists. Neuroleptic malignant syndrome: fever, rigidity, confusion — emergency.",
        options: [
          { t: "Acute dystonia: promethazine 25 mg IM, then consider trihexyphenidyl and dose review", ok: true, why: "Rapid relief; laryngeal dystonia can threaten the airway.", ref: "Chapter drug table; ICMR STW" },
          { t: "More risperidone for agitation", ok: false, harm: 20, why: "More antipsychotic worsens dystonia." },
          { t: "Conversion disorder; ignore", ok: false, harm: 15, why: "It is an antipsychotic drug reaction." },
          { t: "Promethazine 250 mg IM", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — recheck the dose arithmetic." }
        ] }
    ],
    debrief: `<ul><li><b>Exclude first:</b> delirium, intoxication/withdrawal, infection, head injury, hypoglycaemia, medicines.</li>
      <li><b>Agitation:</b> safety → de-escalation → oral (risperidone 2 mg / diazepam 10 mg) → IM haloperidol 5–10 mg ± promethazine; monitor.</li>
      <li><b>No haloperidol</b> in alcohol dependence — use diazepam.</li>
      <li><b>Risperidone</b> 2 → 3–4 mg; trial 6–8 weeks; at least 1 year after a first episode; refer.</li>
      <li><b>Dystonia:</b> promethazine 25 mg IM; watch for NMS.</li></ul>`
  });

  /* ===================== 3. Major trauma ===================== */
  add({
    id: "trauma-dochula-truck", chapter: "trauma-adult", chapterTitle: "Major Trauma — Adults",
    title: "Off the road at Dochula", teaser: "A pick-up truck left the mountain road. He is pale, confused, HR 128, BP 86/50, one side of his chest quiet. Find what kills first.", specialty: "Emergency", hue: 15, level: 3, diff: 3, band: 3,
    badge: "xABCDE", diagnosis: "Haemorrhagic shock from massive haemothorax and pelvic fracture",
    patient: "Man, 28 years, 70 kg", setting: "District hospital emergency",
    vitals: { BP: "86/50", Pulse: "128", RR: "28", SpO2: "92%", GCS: "14" }, start: 50, target: 55,
    decay: { grace: 50, every: 10, drop: 7, why: "Bleeding continued while life-saving steps were delayed." },
    objectives: [
      { t: "Run the primary survey in order", stages: [3, 4] },
      { t: "Stop bleeding: TXA, binder, blood, permissive hypotension", stages: [5, 6, 7] },
      { t: "Treat chest injuries and transfer", stages: [8, 9] },
      { t: "Keep warm and give pain relief", stages: [10] }
    ],
    pitfalls: [
      { id: "saline-flood", t: "Large volumes of saline." },
      { id: "late-txa", t: "Delaying or skipping tranexamic acid." },
      { id: "xray-first", t: "X-ray before decompression in an unstable patient." },
      { id: "cold", t: "Letting the patient get cold." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 28-year-old is brought in <b>50 minutes</b> after his pick-up truck <b>went off the road</b>. He is pale and confused.</p>",
    stages: [
      { type: "history", q: "Ask the ambulance crew (MIST).", items: [
        { t: "Mechanism", a: "<b>Rolled down a slope; unrestrained.</b>", k: "key", why: "High-energy mechanism.", sec: "overview" },
        { t: "Injuries seen", a: "<b>Right chest and pelvic pain.</b>", k: "key", why: "Chest and pelvis hide large bleeds.", sec: "patho" },
        { t: "Time of injury", a: "<b>50 minutes ago.</b>", k: "key", why: "TXA within 3 hours.", sec: "manage" },
        { t: "Anticoagulants, medical events before the crash?", a: "None known.", k: "ok", why: "Reverse anticoagulants; consider medical causes.", sec: "ddx" }
      ] },
      { type: "exam", q: "Primary survey.", items: [
        { t: "x: catastrophic external bleeding", a: "None.", k: "key", why: "First check.", sec: "presentation" },
        { t: "A + C-spine", a: "<b>Talking; collar on.</b>", k: "key", why: "Airway patent; spine protected.", sec: "presentation" },
        { t: "B: chest", a: "<b>Right chest dull, absent breath sounds; trachea central; neck veins flat.</b>", k: "key", why: "Massive haemothorax (flat veins, dull).", sec: "presentation" },
        { t: "C: pulse, CRT, pelvis, femurs", a: "<b>HR 128, CRT 4 s, pelvis tender, femurs intact.</b>", k: "key", why: "Shock; pelvic fracture.", sec: "presentation" },
        { t: "D/E: GCS, pupils, glucose, log-roll", a: "GCS 14, pupils equal, glucose 6.8; no back wounds.", k: "ok", why: "Disability and exposure.", sec: "presentation" }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "Group and crossmatch, Hb, coagulation, lactate", tier: 2, tat: 30, a: "Hb 10.2 (will fall); lactate 4.6.", k: "key", why: "A normal first Hb does not exclude bleeding.", sec: "invest" },
        { t: "eFAST", tier: 1, tat: 5, a: "<b>Large right haemothorax; no abdominal free fluid; no pericardial fluid.</b>", k: "key", why: "Finds blood in chest, abdomen, pericardium.", sec: "invest" },
        { t: "Pelvic and chest X-ray in resus", tier: 2, tat: 15, a: "Open-book pelvic fracture.", k: "ok", why: "Do not delay treatment for X-rays.", sec: "invest" },
        { t: "Whole-body CT before stabilising", tier: 3, tat: 180, a: "Not available; delays care.", k: "harm", why: "Stabilise and transfer.", sec: "invest" }
      ] },
      { type: "choose", tag: "Order", q: "What is the order of the primary survey?", sec: "glance",
        teach: "xABCDE: exsanguination (pressure, tourniquet, binder) → airway + C-spine → breathing (tension, open wound, flail, haemothorax) → circulation → disability → exposure. STG: primary survey within 5 minutes.",
        options: [
          { t: "x (catastrophic bleeding) → Airway/C-spine → Breathing → Circulation → Disability → Exposure", ok: true, why: "This order treats what kills first.", ref: "ATLS 11; Bhutan STG §1.5" },
          { t: "Head-to-toe secondary survey first", ok: false, harm: 20, why: "Secondary survey comes after stabilisation." },
          { t: "CT first", ok: false, harm: 20, why: "Unstable patients are treated first." },
          { t: "History first, then examine", ok: false, harm: 15, why: "Primary survey within 5 minutes." }
        ] },
      { type: "choose", tag: "Shock", q: "Pale, HR 128, BP 86/50, confused. How much blood lost?", sec: "staging",
        teach: "Class III: 30–40% blood loss — HR raised, BP normal or falling, confused. Bleeding hides in five places: floor, chest, abdomen, pelvis, long bones.",
        options: [
          { t: "Class III (30–40%) — from chest and pelvis", ok: true, why: "Falling BP with confusion.", ref: "ATLS blood-loss classes" },
          { t: "Class I — under 15%", ok: false, harm: 15, why: "BP and mental state are abnormal." },
          { t: "He's drunk, not shocked", ok: false, harm: 20, why: "Do not blame alcohol for confusion." },
          { t: "Neurogenic shock", ok: false, why: "Tachycardic, pale — haemorrhagic." }
        ] },
      { type: "choose", tag: "Circulation", multi: true, q: "Treat his circulation. Select all.", sec: "manage", heal: 20,
        teach: "Two 14–16 G cannulas; TXA 1 g over 10 min within 3 hours, then 1 g over 8 h; pelvic binder over the greater trochanters; blood early (red cells:plasma 1:1 to 1:2); restrict fluids — systolic 80–90 mmHg until bleeding controlled.",
        options: [
          { t: "Tranexamic acid 1 g IV over 10 minutes, then 1 g over 8 hours", ok: true, why: "Within 3 hours it reduces bleeding death.", ref: "CRASH-2; European guideline" },
          { t: "Pelvic binder at the level of the greater trochanters", ok: true, why: "Closes the open-book pelvis and reduces bleeding." },
          { t: "O-negative then group-specific blood with plasma; target systolic 80–90", ok: true, why: "Blood, not saline, restores oxygen and clotting." },
          { t: "4 litres of saline to normalise BP", ok: false, harm: 20, pit: "saline-flood", why: "Dilutes clotting factors and worsens bleeding." }
        ] },
      { type: "choose", tag: "TXA dose", q: "A nurse draws up tranexamic acid. Check the dose.", sec: "drugs",
        teach: "TXA 1 g IV over 10 minutes, then 1 g over 8 hours; not after 3 hours unless proven hyperfibrinolysis.",
        options: [
          { t: "1 g over 10 minutes now, then 1 g over 8 hours", ok: true, why: "This is the correct CRASH-2 regimen.", ref: "CRASH-2" },
          { t: "10 g bolus", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — recheck the dose arithmetic." },
          { t: "Start it tomorrow if still bleeding", ok: false, harm: 20, pit: "late-txa", why: "Benefit is within 3 hours; later may harm." },
          { t: "100 mg once", ok: false, harm: 20, pit: "dose-error", why: "That is one-tenth of the dose." }
        ] },
      { type: "choose", tag: "Chest", q: "Dull right chest, absent breath sounds, flat neck veins, shock. What do you do?", sec: "manage",
        teach: "Massive haemothorax: large-bore chest drain, blood; surgeon for thoracotomy if drainage is large (around 1.5 L immediately) or continuing. Tension pneumothorax: decompress before imaging if unstable.",
        options: [
          { t: "Large-bore chest drain and blood; call surgeon if ~1.5 L drains or it keeps bleeding", ok: true, why: "Drains blood and monitors ongoing loss.", ref: "Bhutan STG §1.5.2; ATLS" },
          { t: "Wait for the chest X-ray", ok: false, harm: 20, pit: "xray-first", why: "eFAST and clinical signs are enough." },
          { t: "Needle in the 2nd space for tension", ok: false, harm: 10, why: "Flat neck veins and dullness mean blood, not air." },
          { t: "Small-bore drain", ok: false, harm: 10, why: "Blood needs a large-bore drain." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does saline make trauma bleeding worse?", sec: "patho",
        teach: "Lethal triad: hypothermia, acidosis, coagulopathy. Saline dilutes clotting factors and platelets, cools the patient, and raises BP enough to dislodge clots.",
        options: [
          { t: "It dilutes clotting factors, cools the patient and pushes off fragile clots", ok: true, why: "Explains permissive hypotension and blood first.", ref: "European guideline 2023" },
          { t: "Saline is infected", ok: false, why: "Dilution and cooling are the problem." },
          { t: "Saline causes high sodium only", ok: false, why: "Coagulopathy is the problem." },
          { t: "It is too thick", ok: false, why: "Saline dilutes; it is not thick." }
        ] },
      { type: "choose", tag: "Transfer", q: "900 mL drained; BP 94/60 on blood. Next?", sec: "manage",
        teach: "Stabilise and transfer with a doctor to the regional/national referral hospital for surgery and embolisation planning; tertiary survey within 24 h.",
        options: [
          { t: "Transfer with a doctor, blood and binder in place, to a referral hospital for surgery/embolisation", ok: true, why: "Definitive bleeding control.", ref: "Chapter typical patient; NICE NG39" },
          { t: "Admit to the ward and observe", ok: false, harm: 20, why: "Needs definitive surgery." },
          { t: "Send by taxi with family", ok: false, harm: 25, why: "Needs a doctor and monitoring." },
          { t: "Remove the binder for comfort", ok: false, harm: 20, why: "Removing the binder restarts bleeding." }
        ] },
      { type: "choose", tag: "Warm and pain", q: "During transfer, what else?", sec: "manage",
        teach: "Keep warm: warmed fluids, blankets, a warm room — cold patients bleed more. Pain relief: titrated IV morphine or fentanyl, or ketamine (keeps BP up); it does not mask signs.",
        options: [
          { t: "Warmed fluids and blankets; titrated morphine or ketamine for pain", ok: true, why: "Cold worsens coagulopathy; pain relief is humane and safe.", ref: "European guideline; chapter" },
          { t: "No pain relief to keep abdominal signs", ok: false, harm: 10, why: "Analgesia does not mask signs." },
          { t: "Leave him uncovered for monitoring", ok: false, harm: 15, pit: "cold", why: "Hypothermia worsens bleeding." },
          { t: "Morphine 100 mg IV", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — recheck the dose arithmetic." }
        ] }
    ],
    debrief: `<ul><li><b>xABCDE</b> within 5 minutes; bleeding hides in floor, chest, abdomen, pelvis, femurs.</li>
      <li><b>Haemorrhage:</b> two large cannulas, <b>TXA 1 g over 10 min (≤3 h) then 1 g over 8 h</b>, pelvic binder at trochanters, blood:plasma early, systolic 80–90.</li>
      <li><b>No saline flood</b> — lethal triad (cold, acid, coagulopathy).</li>
      <li><b>Chest:</b> massive haemothorax → large drain; tension → decompress before imaging.</li>
      <li><b>Warm, analgesia, transfer</b> with a doctor; tertiary survey in 24 h.</li></ul>`
  });

  /* ===================== 4. Hypothermia and frostbite ===================== */
  add({
    id: "hypothermia-laya-herder", chapter: "hypothermia-frostbite", chapterTitle: "Hypothermia & Frostbite",
    title: "Found after the snowstorm", teaser: "A yak herder from Laya is found at dawn, mumbling and no longer shivering, toes white and hard. Gentle hands — the cold heart is irritable.", specialty: "Emergency", hue: 205, level: 3, diff: 3, band: 3,
    badge: "Gentle and Horizontal", diagnosis: "Moderate hypothermia (29 °C) with deep frostbite of the toes",
    patient: "Man, 58 years, 60 kg", setting: "Gasa hospital",
    vitals: { Temp: "29 °C (rectal)", Pulse: "42", BP: "88/52", RR: "10" }, start: 50, target: 25,
    decay: { grace: 20, every: 5, drop: 6, why: "Core temperature kept falling while rewarming waited." },
    objectives: [
      { t: "Measure and stage hypothermia", stages: [3] },
      { t: "Handle safely and rewarm correctly", stages: [4, 5] },
      { t: "Manage arrest and avoid drugs for bradycardia", stages: [6, 7] },
      { t: "Treat frostbite and find contributing causes", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "rough", t: "Rough handling or sitting up." },
      { id: "limbs-first", t: "Warming limbs before the core." },
      { id: "atropine", t: "Drugs for expected bradycardia." },
      { id: "rub", t: "Rubbing or dry heat for frostbite." },
      { id: "refreeze", t: "Thawing when refreezing is likely." }
    ],
    intro: "<p>A 58-year-old <b>yak herder</b> is found at dawn after a snowstorm, <b>mumbling and not shivering</b>. His toes are white and hard.</p>",
    stages: [
      { type: "history", q: "Ask those who found him.", items: [
        { t: "How long outside, wet clothing?", a: "<b>All night; clothes soaked.</b>", k: "key", why: "Wet and wind accelerate heat loss.", sec: "patho" },
        { t: "Alcohol, falls, medical problems?", a: "<b>Had been drinking ara; may have fallen.</b>", k: "key", why: "Alcohol and occult trauma contribute.", sec: "ddx" },
        { t: "Diabetes, thyroid problems?", a: "Unknown.", k: "ok", why: "Hypoglycaemia and hypothyroidism.", sec: "ddx" },
        { t: "Long walk to the hospital?", a: "Carried 2 hours.", k: "ok", why: "Refreezing risk on the way.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine gently.", items: [
        { t: "Core temperature (rectal, low-reading thermometer)", a: "<b>29 °C.</b>", k: "key", why: "Oral readings are unreliable.", sec: "glance" },
        { t: "Consciousness, shivering", a: "<b>Responds to voice; not shivering.</b>", k: "key", why: "Shivering stops below 32 °C.", sec: "overview" },
        { t: "Toes", a: "<b>White, hard, numb.</b>", k: "key", why: "Frozen tissue.", sec: "presentation" },
        { t: "Head, limbs for trauma", a: "Bruise on forehead.", k: "ok", why: "Occult trauma.", sec: "ddx" }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "Glucose", tier: 1, tat: 2, a: "<b>3.1 mmol/L.</b>", k: "key", why: "Hypoglycaemia is common and contributory.", sec: "invest" },
        { t: "ECG", tier: 1, tat: 5, a: "<b>Slow AF, J (Osborn) waves, long QT.</b>", k: "key", why: "Typical hypothermia changes.", sec: "presentation" },
        { t: "Potassium, creatinine, ABG, CK", tier: 2, tat: 60, a: "K 4.2; CK raised.", k: "ok", why: "Electrolytes and rhabdomyolysis.", sec: "invest" },
        { t: "TSH, alcohol level", tier: 2, tat: 1440, a: "Pending.", k: "ok", why: "Failure to rewarm suggests hypothyroidism.", sec: "invest" }
      ] },
      { type: "choose", tag: "Stage", q: "29 °C, responds to voice, not shivering. Stage?", sec: "overview",
        teach: "Staging (WMS/revised Swiss): 32–35 mild (alert, shivering); 28–32 moderate (responds to voice, shivering stops); 24–28 severe; under 24 profound.",
        options: [
          { t: "Moderate hypothermia (28–32 °C)", ok: true, why: "Responds to voice and shivering has stopped.", ref: "Merck/WMS 2019" },
          { t: "Mild", ok: false, why: "Mild is 32–35 with shivering." },
          { t: "Severe", ok: false, why: "Severe hypothermia is 24–28 °C." },
          { t: "Not hypothermic", ok: false, harm: 20, why: "Hypothermia is a core temperature ≤35 °C." }
        ] },
      { type: "choose", tag: "Handle", q: "How do you move and handle him?", sec: "manage",
        teach: "Remove wet clothes, dry, insulate (including head), shelter; keep horizontal; move gently — rough handling and sitting up cause afterdrop and VF.",
        options: [
          { t: "Keep horizontal, handle gently, cut off wet clothes, dry and insulate including the head", ok: true, why: "The cold heart fibrillates easily.", ref: "WMS 2019; chapter" },
          { t: "Sit him up and walk him around to warm up", ok: false, harm: 25, pit: "rough", why: "Sitting or walking can trigger VF." },
          { t: "Rub his limbs vigorously", ok: false, harm: 20, pit: "limbs-first", why: "Sends cold blood to the core." },
          { t: "Leave wet clothes on until warm", ok: false, harm: 15, why: "Wet clothes keep cooling him." }
        ] },
      { type: "choose", tag: "Rewarm", q: "How do you rewarm him?", sec: "manage", heal: 15,
        teach: "Under 32 °C or unstable: active rewarming — forced air/heat to the thorax (not limbs first), warmed humidified oxygen, warm 0.9% saline 500 mL–2 L heated to 40–42 °C. Under 28 °C: core rewarming. Correct glucose.",
        options: [
          { t: "Active rewarming: forced air/heat to the chest, warm saline at 40–42 °C, warmed oxygen, correct glucose", ok: true, why: "Core first avoids afterdrop.", ref: "Merck/WMS 2019" },
          { t: "Hot water bottles on arms and legs", ok: false, harm: 20, pit: "limbs-first", why: "Peripheral vasodilation causes afterdrop and shock." },
          { t: "Passive rewarming only", ok: false, harm: 10, why: "Passive is for mild with shivering." },
          { t: "Room-temperature saline 4 L", ok: false, harm: 15, why: "Cold fluid cools him further." }
        ] },
      { type: "choose", tag: "Bradycardia", q: "Pulse 42, BP 88/52. Atropine or pacing?", sec: "manage",
        teach: "Bradycardia and hypotension are expected — treat with rewarming, not drugs.",
        options: [
          { t: "No — bradycardia and low BP are expected; rewarm", ok: true, why: "Drugs don't work and may cause arrhythmias in the cold heart.", ref: "Merck/WMS 2019" },
          { t: "Atropine 0.5 mg repeatedly", ok: false, harm: 15, pit: "atropine", why: "Ineffective; rewarm instead." },
          { t: "Adrenaline infusion", ok: false, harm: 20, pit: "atropine", why: "Risks VF in the cold heart." },
          { t: "Transcutaneous pacing", ok: false, harm: 15, pit: "atropine", why: "Pacing is not indicated; rewarm." }
        ] },
      { type: "choose", tag: "Arrest", scene: "<p>Variant: if he went into <b>VF at 27 °C</b>…</p>", q: "What would you do?", sec: "manage",
        teach: "Hypothermic arrest: CPR; one shock at maximum energy; defer further shocks and ALS drugs until over 30 °C; continue until 32 °C unless lethal injuries. 'Not dead until warm and dead.' K over 12 suggests futility.",
        options: [
          { t: "CPR, one shock, defer more shocks and drugs until over 30 °C, keep rewarming", ok: true, why: "Cold hearts don't respond to drugs; prolonged CPR can succeed.", ref: "Merck/WMS 2019; ERC" },
          { t: "Standard ALS with adrenaline every 3 minutes", ok: false, harm: 15, pit: "atropine", why: "Drugs accumulate and are ineffective below 30 °C." },
          { t: "Stop after 20 minutes", ok: false, harm: 25, why: "Continue until at least 32 °C." },
          { t: "Shock every 2 minutes repeatedly", ok: false, harm: 10, why: "Give one shock, then defer until warmer." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does the core temperature sometimes fall further after rescue ('afterdrop')?", sec: "patho",
        teach: "Cold blood from the limbs returns to the core when he is moved roughly or the limbs are warmed first; heat loss continues until he is insulated — hence gentle handling and thorax-first rewarming.",
        options: [
          { t: "Cold peripheral blood returns to the core when limbs are warmed or moved", ok: true, why: "Explains gentle handling and chest-first warming.", ref: "WMS 2019" },
          { t: "The thermometer becomes inaccurate", ok: false, why: "It is a real fall in core temperature." },
          { t: "Warm fluids cool the body", ok: false, why: "Cold returning blood is the cause." },
          { t: "Shivering resumes", ok: false, why: "Shivering produces heat, not loss." }
        ] },
      { type: "choose", tag: "Frostbite", q: "His toes are white and hard. How do you treat them, now he is warm and safe in hospital?", sec: "manage",
        teach: "Treat hypothermia first; remove jewellery; immerse in circulating 37–39 °C water for 15–30 min; no dry heat or rubbing; if refreezing is likely, keep frozen and thaw at destination. Ibuprofen, morphine for rewarming pain, tetanus prophylaxis; leave haemorrhagic blisters; delay surgery until demarcation.",
        options: [
          { t: "Rewarm in 37–39 °C water for 15–30 minutes; ibuprofen, morphine, tetanus; delay surgery until demarcation", ok: true, why: "Rapid controlled thawing limits tissue loss.", ref: "Merck/WMS frostbite" },
          { t: "Rub with snow", ok: false, harm: 20, pit: "rub", why: "Rubbing damages frozen tissue." },
          { t: "Warm by the fire", ok: false, harm: 20, pit: "rub", why: "Numb frozen tissue burns easily." },
          { t: "Amputate today", ok: false, harm: 20, why: "Wait for demarcation (weeks)." }
        ] },
      { type: "choose", tag: "On the trail", scene: "<p>A trekker with frozen fingers must still walk 6 hours to the road.</p>", q: "Thaw now?", sec: "manage",
        teach: "If refreezing is likely (long walk out), keep frozen, pad and protect; thaw at the destination. Thaw–refreeze causes far worse injury.",
        options: [
          { t: "No — keep frozen, pad and protect, thaw at the destination", ok: true, why: "Thaw–refreeze cycles destroy tissue.", ref: "WMS frostbite" },
          { t: "Thaw in a stream now", ok: false, harm: 20, pit: "refreeze", why: "Will refreeze on the walk." },
          { t: "Rub hands together hard", ok: false, harm: 15, pit: "rub", why: "Rubbing damages frozen tissue." },
          { t: "Warm over a stove", ok: false, harm: 20, pit: "rub", why: "Stove heat burns and risks refreezing." }
        ] }
    ],
    debrief: `<ul><li><b>Stage by core temperature/consciousness:</b> mild 32–35 shivering; moderate 28–32 no shivering; severe 24–28.</li>
      <li><b>Handle gently, horizontal;</b> remove wet clothes, insulate.</li>
      <li><b>Under 32 °C:</b> active rewarming to the chest, warm saline 40–42 °C; glucose.</li>
      <li><b>Bradycardia expected</b> — rewarm, no drugs. Arrest: one shock, defer drugs until over 30 °C.</li>
      <li><b>Frostbite:</b> 37–39 °C water 15–30 min; no rubbing or fire; don't thaw if refreezing is likely.</li></ul>`
  });

  /* ===================== 5. Acute angle-closure glaucoma ===================== */
  add({
    id: "redeye-glaucoma-trashigang", chapter: "redeye-adult", chapterTitle: "Red Eye: Conjunctivitis, Keratitis & Acute Glaucoma — Adults",
    title: "Haloes and vomiting", teaser: "Sudden severe eye pain after an evening in a dim room, blurred vision and vomiting. Not every red eye is conjunctivitis.", specialty: "Ophthalmology", hue: 0, level: 3, diff: 3, band: 3,
    badge: "Check the Vision", diagnosis: "Acute angle-closure glaucoma (left eye)",
    patient: "Woman, 58 years", setting: "Trashigang hospital OPD",
    vitals: { Pulse: "92", BP: "150/90", Temp: "36.8 °C" }, start: 50, target: 30,
    decay: { grace: 25, every: 5, drop: 6, why: "High eye pressure damaged the optic nerve while treatment waited." },
    objectives: [
      { t: "Separate dangerous red eyes from conjunctivitis", stages: [3, 4] },
      { t: "Lower the eye pressure with the right drugs", stages: [5] },
      { t: "Refer for laser and protect the other eye", stages: [7] },
      { t: "Manage conjunctivitis and chemical injury", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "steroid", t: "Steroid drops without a slit lamp." },
      { id: "miss-glaucoma", t: "Treating acute glaucoma as conjunctivitis or migraine." },
      { id: "dilate", t: "Dilating drops in angle closure." },
      { id: "late-irrigate", t: "Delaying irrigation of a chemical injury." }
    ],
    intro: "<p>A 58-year-old had <b>sudden severe left eye pain</b> with blurred vision and <b>haloes around lights</b> after an evening in a dim room, then <b>vomited</b>.</p>",
    stages: [
      { type: "history", q: "Take a history.", items: [
        { t: "Pain or grittiness? Vision?", a: "<b>Severe aching pain; vision blurred.</b>", k: "key", why: "Pain and reduced vision mean something serious.", sec: "presentation" },
        { t: "Haloes, headache, vomiting?", a: "<b>Haloes, headache, vomiting.</b>", k: "key", why: "Classic angle closure.", sec: "overview" },
        { t: "Discharge, itch, recent cold?", a: "No discharge.", k: "key", why: "Conjunctivitis has discharge and normal vision.", sec: "overview" },
        { t: "Asthma, sulfa allergy, kidney disease?", a: "Mild asthma.", k: "key", why: "Timolol is avoided in asthma; acetazolamide in sulfa allergy.", sec: "manage" },
        { t: "Contact lenses, trauma?", a: "None.", k: "ok", why: "Keratitis risk.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Visual acuity (each eye, pinhole)", a: "<b>Left counting fingers; right 6/9.</b>", k: "key", why: "Visual acuity in every red eye.", sec: "presentation" },
        { t: "Cornea and redness pattern", a: "<b>Hazy cornea; redness around the cornea.</b>", k: "key", why: "Ciliary flush and corneal oedema.", sec: "patho" },
        { t: "Pupil", a: "<b>Fixed, mid-dilated left pupil.</b>", k: "key", why: "Angle closure.", sec: "overview" },
        { t: "Gentle palpation of the eyes", a: "<b>Left eye hard compared with right.</b>", k: "key", why: "Raised pressure.", sec: "presentation" }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "Tonometry (eye unit)", tier: 3, tat: 120, a: "IOP 62 mmHg (later).", k: "ok", why: "Confirms pressure.", sec: "invest" },
        { t: "Fluorescein staining", tier: 1, tat: 5, a: "No ulcer.", k: "key", why: "Excludes corneal ulcer.", sec: "invest" },
        { t: "CT head for headache", tier: 3, tat: 240, a: "Delay; not needed.", k: "harm", why: "The eye findings explain it.", sec: "ddx" },
        { t: "Creatinine", tier: 2, tat: 60, a: "Normal.", k: "ok", why: "Kidney function before acetazolamide.", sec: "manage" }
      ] },
      { type: "choose", tag: "Danger signs", q: "Which red-eye features mean refer today?", sec: "presentation",
        teach: "Refer today: reduced vision; moderate or severe pain, photophobia; corneal opacity or staining; abnormal pupil, hard eye; chemical or penetrating injury; contact lens wearer with pain.",
        options: [
          { t: "Reduced vision, real pain, photophobia, corneal haze or spot, abnormal pupil, hard eye", ok: true, why: "These separate serious disease from conjunctivitis.", ref: "Bhutan STG ch. 15; chapter" },
          { t: "Any discharge", ok: false, why: "Discharge with normal vision is usually conjunctivitis." },
          { t: "Redness alone", ok: false, why: "Most red eyes are benign." },
          { t: "Itching", ok: false, why: "Itching suggests allergy." }
        ] },
      { type: "choose", tag: "Diagnose", q: "Severe pain, haloes, vomiting, hazy cornea, fixed mid-dilated pupil, hard eye. Diagnosis?", sec: "overview",
        teach: "Acute angle-closure glaucoma: severe pain, haloes, headache, vomiting, hazy cornea, fixed mid-dilated pupil, hard eye — emergency. Older women; dim light dilates the pupil and closes the angle.",
        options: [
          { t: "Acute angle-closure glaucoma", ok: true, why: "All the classic features are present.", ref: "Community Eye Health J." },
          { t: "Migraine", ok: false, harm: 20, pit: "miss-glaucoma", why: "Migraine has a normal eye and normal pressure." },
          { t: "Bacterial conjunctivitis", ok: false, harm: 20, pit: "miss-glaucoma", why: "Vision and pupil are normal in conjunctivitis." },
          { t: "Gastroenteritis", ok: false, harm: 15, pit: "miss-glaucoma", why: "Vomiting is from the eye pressure." }
        ] },
      { type: "choose", tag: "Treat", q: "She has mild asthma. What drugs?", sec: "manage", heal: 15,
        teach: "Acetazolamide 500 mg IV or orally (avoid in sulfa allergy, severe kidney disease), timolol 0.5% one drop (not in asthma), pilocarpine 2% once pressure begins to fall, analgesia, antiemetic, lie flat; immediate referral for laser iridotomy (both eyes).",
        options: [
          { t: "Acetazolamide 500 mg, pilocarpine 2% once pressure starts falling, analgesia, antiemetic — no timolol (asthma)", ok: true, why: "Lowers pressure safely in an asthmatic.", ref: "Chapter; Community Eye Health J." },
          { t: "Timolol drops despite asthma", ok: false, harm: 20, why: "Beta-blocker drops can cause bronchospasm." },
          { t: "Atropine drops to relieve pain", ok: false, harm: 25, pit: "dilate", why: "Dilating the pupil worsens angle closure." },
          { t: "Acetazolamide 5,000 mg", ok: false, harm: 30, why: "Tenfold: the dose is 500 mg." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does a dim room trigger an attack?", sec: "patho",
        teach: "In dim light the pupil dilates; in a narrow angle the iris bunches up and blocks aqueous outflow → pressure rises to 50–80 mmHg → optic nerve damage within hours.",
        options: [
          { t: "The dilated pupil crowds the narrow angle, blocking aqueous outflow", ok: true, why: "Explains pilocarpine (constricts) and avoiding dilating drops.", ref: "Chapter pathophysiology" },
          { t: "Darkness causes infection", ok: false, why: "It is a mechanical angle block." },
          { t: "Eye strain from reading", ok: false, why: "Pupil dilation is the trigger." },
          { t: "Low blood sugar", ok: false, why: "The cause is mechanical, not metabolic." }
        ] },
      { type: "choose", tag: "Refer", q: "Pressure is falling. What next?", sec: "manage",
        teach: "Immediate referral for laser iridotomy — the other eye too (it shares the narrow angle).",
        options: [
          { t: "Immediate referral to the eye unit for laser iridotomy in both eyes", ok: true, why: "Laser prevents recurrence; the other eye is at risk.", ref: "Chapter; Community Eye Health J." },
          { t: "Discharge on drops alone", ok: false, harm: 20, why: "Attacks recur without laser." },
          { t: "Laser only the affected eye", ok: false, harm: 10, why: "The other eye shares the anatomy." },
          { t: "Review in 3 months", ok: false, harm: 20, why: "Optic nerve damage within hours." }
        ] },
      { type: "choose", tag: "Conjunctivitis", scene: "<p><b>Next patient:</b> both eyes sticky in the morning, purulent discharge, vision 6/6, no pain.</p>", q: "Treatment?", sec: "manage",
        teach: "Bacterial conjunctivitis: clean lids; chloramphenicol drops 2–3-hourly for 2 days then 4 times daily, ointment at night, 5–7 days (STG). Never steroid drops without a slit lamp.",
        options: [
          { t: "Chloramphenicol drops 2–3-hourly for 2 days then QDS, ointment at night, 5–7 days", ok: true, why: "Treats bacterial conjunctivitis.", ref: "Bhutan STG ch. 15" },
          { t: "Steroid drops for redness", ok: false, harm: 20, pit: "steroid", why: "Steroids worsen herpes and fungal infections." },
          { t: "Oral ciprofloxacin", ok: false, harm: 5, why: "Topical treatment is enough." },
          { t: "Pad the eye", ok: false, harm: 10, why: "Padding the eye traps infection." }
        ] },
      { type: "choose", tag: "Chemical", scene: "<p><b>A farmer</b> splashed lime (chuna) into his eye 5 minutes ago.</p>", q: "What first?", sec: "manage",
        teach: "Chemical injury: irrigate with saline or clean water for at least 30 minutes immediately, then refer.",
        options: [
          { t: "Irrigate immediately with water or saline for at least 30 minutes, then refer", ok: true, why: "Alkali burns penetrate quickly; dilution saves sight.", ref: "Chapter; Bhutan STG" },
          { t: "Refer first, irrigate at the eye unit", ok: false, harm: 25, pit: "late-irrigate", why: "Every minute of delay deepens the burn." },
          { t: "Neutralise with vinegar", ok: false, harm: 20, why: "Neutralising causes heat injury." },
          { t: "Steroid drops", ok: false, harm: 15, pit: "steroid", why: "Irrigate first; no steroid without a slit lamp." }
        ] }
    ],
    debrief: `<ul><li><b>Every red eye:</b> visual acuity. Refer today: reduced vision, pain, photophobia, corneal spot, abnormal pupil, hard eye, chemical injury.</li>
      <li><b>Angle closure:</b> pain, haloes, vomiting, hazy cornea, fixed mid-dilated pupil, hard eye.</li>
      <li><b>Treat:</b> acetazolamide 500 mg, timolol 0.5% (not in asthma), pilocarpine 2% once pressure falls; laser both eyes.</li>
      <li><b>Never</b> dilating drops in angle closure; never steroid drops without a slit lamp.</li>
      <li><b>Conjunctivitis:</b> chloramphenicol. <b>Chemical:</b> irrigate 30 min first.</li></ul>`
  });
})();
