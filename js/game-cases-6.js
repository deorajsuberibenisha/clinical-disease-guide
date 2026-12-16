/* Clinical Quest cases, set 6 (16 Dec 2026): acute appendicitis, convulsive status epilepticus in a child, bronchiolitis, major burn.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {
    mcb: { src: "images/mcburney.jpg", cap: "McBurney's point", by: "Steven Fruitsmaak", lic: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:McBurney%27s_point.jpg" },
    appus: { src: "images/appx-us.png", cap: "Her ultrasound (right iliac fossa)", by: "Borbély Márton", lic: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Appendicitis_ultrasound.png" },
    lith: { src: "images/appx-lith-ct.png", cap: "Appendicolith on CT", by: "James Heilman, MD", lic: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:AppendicolithPlainCT.png" },
    rsv: { src: "images/rsv-em.jpg", cap: "Respiratory syncytial virus (electron micrograph)", by: "CDC", lic: "Public domain", page: "https://commons.wikimedia.org/wiki/File:Respiratory_syncytial_virus_01.jpg" },
    nines: { src: "images/rule-of-nines.svg", cap: "Rule of nines", by: "Rocuronium Bromide", lic: "CC0", page: "https://commons.wikimedia.org/wiki/File:Wallace_Rule_of_Nines.svg" },
    deepburn: { src: "images/burn-deep-partial.png", cap: "Pale, mottled areas that do not blanch", by: "Baedr-9439", lic: "CC0", page: "https://commons.wikimedia.org/wiki/File:Deep-partial-thickness-burn.png" }
  };

  /* ===================== 21. Acute appendicitis ===================== */
  add({
    id: "appendix-woman", chapter: "appendicitis-adult", chapterTitle: "Acute Appendicitis — Adults",
    title: "The pain moved", teaser: "Pain round the navel last night, now low on the right. She lives six hours from the hospital.", specialty: "Surgery", hue: 120, level: 1, diff: 2, band: 2,
    badge: "Sharp Surgeon", diagnosis: "Acute uncomplicated appendicitis",
    patient: "Woman, 26 years", setting: "District hospital with a surgeon and ultrasound",
    vitals: { Temp: "37.8 °C", Pulse: "96", BP: "118/74", Weight: "58 kg" }, start: 80, target: 95,
    intro: "<p>A 26-year-old woman has had <b>pain around her navel since last night</b>. This morning it moved to the lower right side of her abdomen. She walked in bent over.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "Where did the pain start and where is it now?", a: "<b>Round the navel, now in the right lower abdomen</b>; worse when she coughs or the car hit bumps.", k: "key", why: "Migration from visceral to parietal pain is one of the most useful symptoms.", sec: "presentation" },
        { t: "Appetite, nausea, vomiting? Which came first?", a: "<b>No appetite</b>; vomited once, after the pain began.", k: "key", why: "Vomiting before pain suggests gastroenteritis.", sec: "presentation" },
        { t: "Last period, and could she be pregnant?", a: "Period two weeks ago; she is sexually active.", k: "key", why: "Every woman of reproductive age needs an hCG: ectopic pregnancy is the dangerous mimic.", sec: "ddx" },
        { t: "Urinary symptoms?", a: "None.", k: "ok", why: "UTI and ureteric colic are mimics.", sec: "ddx" },
        { t: "Vaginal discharge or bleeding?", a: "None.", k: "ok", why: "Pelvic inflammatory disease and ectopic pregnancy.", sec: "ddx" },
        { t: "Weeks of symptoms, weight loss, TB contact?", a: "No; this started last night.", k: "ok", why: "Ileocaecal TB is common in Bhutan.", sec: "ddx" },
        { t: "Where does she live?", a: "<b>Six hours away by road</b>, in a village without a health centre nearby.", k: "key", why: "Poor access to follow-up changes the treatment choice.", sec: "manage" },
        { t: "Favourite colour", a: "Blue.", k: "low", why: "Not relevant." }
      ] },
      { type: "exam", q: "Examine her.", items: [
        { t: "Abdomen: tenderness and rebound", a: "<b>Tender with rebound at McBurney's point</b>; no generalised rigidity.", img: IMG.mcb, k: "key", why: "One-third of the way from the right ASIS to the umbilicus.", sec: "presentation" },
        { t: "Rovsing's sign", a: "<b>Positive</b>: pressing on the left hurts on the right.", k: "key", why: "Stretches the inflamed right peritoneum.", sec: "presentation" },
        { t: "Temperature and pulse", a: "37.8 °C, pulse 96.", k: "key", why: "Low-grade fever; high fever or tachycardia with hypotension suggests perforation or sepsis.", sec: "presentation" },
        { t: "Right iliac fossa mass?", a: "None.", k: "ok", why: "A mass suggests a phlegmon after several days.", sec: "overview" },
        { t: "Psoas and obturator signs", a: "Negative.", k: "ok", why: "Suggest retrocaecal or pelvic positions.", sec: "presentation" },
        { t: "Cervical motion tenderness", a: "None.", k: "ok", why: "Suggests pelvic inflammatory disease.", sec: "ddx" },
        { t: "Thyroid", a: "Normal.", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Choose your investigations.", items: [
        { t: "Urine hCG", tier: 1, tat: 5, a: "<b>Negative.</b>", k: "key", why: "Excludes ectopic pregnancy and guides imaging.", sec: "invest" },
        { t: "Full blood count", tier: 1, tat: 30, a: "<b>White cells 13.5, neutrophils 82%</b>.", k: "key", why: "Feeds the scores; a normal count does not exclude appendicitis.", sec: "invest" },
        { t: "CRP", tier: 2, tat: 60, a: "35 mg/L.", k: "key", why: "Part of the AIR score; very high values with a long history suggest perforation.", sec: "invest" },
        { t: "Urine routine", tier: 1, tat: 15, a: "A few pus cells; nitrite negative.", k: "key", why: "Mild pyuria is common with pelvic appendicitis.", sec: "invest" },
        { t: "Ultrasound (graded compression)", tier: 2, tat: 30, a: "<b>Non-compressible 9 mm appendix</b> with inflamed surrounding fat; no appendicolith, no collection.", img: IMG.appus, k: "key", why: "First imaging. Over 6 mm and non-compressible supports appendicitis.", sec: "invest" },
        { t: "Blood group and save", tier: 2, tat: 45, a: "O positive.", k: "ok", why: "For theatre.", sec: "invest" },
        { t: "CT abdomen", tier: 3, tat: 240, a: "Not needed.", k: "low", why: "For unclear cases; the ultrasound answers it." },
        { t: "Erect chest X-ray", tier: 1, tat: 30, a: "No free gas.", k: "low", why: "Free gas suggests a perforated ulcer, rarely the appendix." }
      ] },
      { type: "choose", tag: "Differential diagnosis", multi: true, q: "Which conditions must you consider in a young woman with right iliac fossa pain? Select all that apply.", sec: "ddx", options: [
        { t: "Ectopic pregnancy", ok: true, why: "hCG in every woman of reproductive age." },
        { t: "Ovarian cyst rupture or torsion", ok: true, why: "Sudden onset; pelvic ultrasound." },
        { t: "Pelvic inflammatory disease", ok: true, why: "Bilateral pain, discharge, cervical motion tenderness." },
        { t: "Ureteric colic", ok: true, why: "Loin-to-groin colic, haematuria." },
        { t: "Mesenteric adenitis", ok: true, why: "Recent viral illness; enlarged nodes, normal appendix." },
        { t: "Gout", ok: false, why: "Not a cause of abdominal pain." }
      ] },
      { type: "choose", tag: "Score", q: "Before imaging, her AIR score is 8. What does that mean?", sec: "staging", options: [
        { t: "Intermediate probability: admit, nil by mouth, analgesia, repeat examination and bloods, ultrasound (CT if still unclear)", ok: true, why: "AIR 5–8 is intermediate." },
        { t: "Low: discharge", ok: false, harm: 20, why: "Low is AIR 0–4." },
        { t: "The diagnosis is certain", ok: false, why: "Scores tell you how much more information you need." },
        { t: "Scores are useless", ok: false, why: "Used consistently and repeated, they improve accuracy." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why did her pain start at the navel and move to the right?", sec: "patho", options: [
        { t: "Stretching of the blocked appendix gives dull central visceral pain; when the inflamed serosa touches the parietal peritoneum, pain localises to the right iliac fossa", ok: true, why: "Visceral then parietal irritation." },
        { t: "The appendix moves inside the abdomen", ok: false, why: "The pain moves, not the appendix." },
        { t: "She has two diseases", ok: false, why: "One process, two kinds of pain." },
        { t: "Referred pain from the kidney", ok: false, why: "No urinary features." }
      ] },
      { type: "choose", tag: "Analgesia", q: "She is in a lot of pain. The junior asks whether analgesia will hide the signs.", sec: "manage", heal: 5, options: [
        { t: "Give analgesia early (paracetamol 1 g; morphine 2.5–5 mg IV titrated with ondansetron): it does not mask the signs or delay diagnosis", ok: true, why: "Analgesia does not mask the signs or delay diagnosis." },
        { t: "No analgesia until the surgeon has seen her", ok: false, harm: 10, why: "Withholding pain relief is unnecessary." },
        { t: "Ibuprofen only, and send her home", ok: false, harm: 25, why: "She has probable appendicitis." },
        { t: "Morphine 20 mg IV at once", ok: false, harm: 20, why: "Titrate 2.5–5 mg." }
      ] },
      { type: "choose", tag: "Antibiotics", q: "Which antibiotics once the diagnosis is likely?", sec: "manage", heal: 5, options: [
        { t: "Ceftriaxone 2 g IV + metronidazole 500 mg IV", ok: true, why: "WHO AWaRe. If only STG drugs: ampicillin 1 g + metronidazole 500 mg." },
        { t: "Oral amoxicillin alone", ok: false, harm: 10, why: "No anaerobic cover; IV for a nil-by-mouth patient." },
        { t: "No antibiotics before surgery", ok: false, why: "One pre-operative dose is part of care." },
        { t: "Meropenem", ok: false, why: "Reserve; not first line." }
      ] },
      { type: "choose", tag: "Decision", q: "Ultrasound confirms uncomplicated appendicitis. She lives six hours away. What is best for her?", sec: "manage", heal: 10, options: [
        { t: "Appendicectomy (laparoscopic where available), ideally within 24 hours", ok: true, why: "Antibiotics alone suit patients with reliable access to return; about 3 in 10 need surgery within a year." },
        { t: "Antibiotics alone and send her home today", ok: false, harm: 15, why: "Poor access to follow-up; antibiotic-only treatment needs admission and reliable return." },
        { t: "Watch for a week", ok: false, harm: 20, why: "Gangrene usually follows after 24–72 hours." },
        { t: "Refer for colonoscopy", ok: false, why: "Tumour work-up is for adults over 40." }
      ] },
      { type: "choose", tag: "After surgery", q: "At surgery the appendix is inflamed but not perforated. Antibiotics afterwards?", sec: "manage", options: [
        { t: "None: uncomplicated appendicitis needs no post-operative antibiotics", ok: true, why: "Eat when ready; home in 1–2 days." },
        { t: "IV antibiotics for 7 days", ok: false, why: "Not needed in uncomplicated disease." },
        { t: "About 4 days", ok: false, why: "That is for complicated (perforated) disease after source control." },
        { t: "Lifelong antibiotics", ok: false, why: "No." }
      ] },
      { type: "choose", tag: "A different patient", img: IMG.lith, scene: "<p><b>A different patient.</b> A 52-year-old man has had right lower pain for 5 days. There is a tender mass in the right iliac fossa. CT shows a phlegmon without an abscess.</p>", q: "What is right?", multi: true, sec: "manage", options: [
        { t: "Non-operative care first: IV antibiotics, fluids, analgesia; operate if not improving", ok: true, why: "A phlegmon without abscess is usually treated without immediate surgery." },
        { t: "Exclude a tumour: he is over 40 (CT, then colonoscopy after recovery)", ok: true, why: "An underlying tumour must be excluded in adults over 40." },
        { t: "Drain any abscess over about 3 cm, if one forms", ok: true, why: "Percutaneous drainage plus antibiotics." },
        { t: "Immediate laparotomy for everyone with a mass", ok: false, harm: 10, why: "Phlegmon is usually managed non-operatively." }
      ] },
      { type: "choose", tag: "Danger signs", multi: true, q: "Which signs mean complicated appendicitis? Select all that apply.", sec: "presentation", options: [
        { t: "Pain for more than 48 hours, high fever, rigors", ok: true, why: "Escalate now." },
        { t: "Generalised tenderness, guarding or rigidity", ok: true, why: "Peritonitis." },
        { t: "Sudden relief of pain followed by worsening", ok: true, why: "Perforation." },
        { t: "Tachycardia, hypotension, confusion, low urine output", ok: true, why: "Sepsis." },
        { t: "Pain on coughing alone", ok: false, why: "Common in uncomplicated appendicitis (peritoneal irritation)." }
      ] }
    ],
    debrief: `<ul><li><b>Migration, anorexia, low-grade fever, McBurney tenderness</b>; vomiting after the pain.</li>
      <li><b>hCG in every woman</b> of reproductive age; ectopic pregnancy is the dangerous mimic.</li>
      <li><b>Score</b> (AIR 5–8 intermediate: admit, observe, ultrasound); <b>ultrasound first</b>, CT if unclear.</li>
      <li><b>Analgesia early;</b> ceftriaxone 2 g + metronidazole 500 mg IV; appendicectomy within 24 h.</li>
      <li><b>Uncomplicated:</b> no post-op antibiotics. Phlegmon: non-operative; over 40: exclude tumour.</li></ul>`
  });

  /* ===================== 22. Convulsive status epilepticus in a child ===================== */
  add({
    id: "status-child", chapter: "statusep-child", chapterTitle: "Status Epilepticus in Children",
    title: "Still fitting", teaser: "A feverish 3-year-old has been fitting for 8 minutes. You cannot find a vein.", specialty: "Paediatrics", hue: 300, level: 2, diff: 4, band: 5,
    badge: "Seizure Stopper", diagnosis: "Convulsive status epilepticus with fever (febrile status; meningitis to be excluded)",
    patient: "Child, 3 years", setting: "District hospital emergency room",
    vitals: { Temp: "39.5 °C", SpO2: "88%", Weight: "14 kg" }, start: 50, target: 30,
    decay: { grace: 25, every: 5, drop: 6, why: "The seizure went on: neuronal injury begins after about 30 minutes." },
    intro: "<p>A 3-year-old with fever is carried in, <b>fitting for 8 minutes</b> already. His mother is terrified.</p>",
    stages: [
      { type: "exam", q: "Assess him quickly.", hint: "Each step takes about 1 minute.", items: [
        { t: "Airway, breathing, SpO₂", a: "Snoring breaths; <b>SpO₂ 88%</b>.", k: "key", min: 1, why: "ABC and oxygen come first.", sec: "manage" },
        { t: "The seizure", a: "<b>Generalised jerking</b> of all limbs; unresponsive.", k: "key", min: 1, why: "Convulsive status. Rigors and dystonia are conscious mimics.", sec: "ddx" },
        { t: "IV access", a: "<b>No vein found</b> after two attempts.", k: "key", min: 1, why: "Buccal, intranasal or IM midazolam; IO for the second line.", sec: "manage" },
        { t: "Temperature and skin", a: "39.5 °C; no rash.", k: "ok", min: 1, why: "Fever: febrile status or CNS infection.", sec: "overview" },
        { t: "Pupils", a: "Equal.", k: "ok", min: 1, why: "Baseline.", sec: "presentation" },
        { t: "Ear examination", a: "Not now.", k: "low", why: "It can wait until he stops fitting." }
      ] },
      { type: "tests", q: "What can you check now?", items: [
        { t: "Bedside glucose", tier: 1, tat: 2, a: "<b>5.2 mmol/L</b>.", k: "key", why: "Check glucose in every seizing child; give 10% dextrose 2–5 mL/kg if low.", sec: "manage" },
        { t: "Sodium, calcium, magnesium, blood gas", tier: 2, tat: 30, a: "Na 136, Ca and Mg normal.", k: "ok", why: "Metabolic causes.", sec: "invest" },
        { t: "Malaria test", tier: 1, tat: 15, a: "Negative.", k: "ok", why: "Cerebral malaria is a cause.", sec: "invest" },
        { t: "CT head now", tier: 3, tat: 60, a: "Not possible while fitting.", k: "low", why: "CT and LP when stable." },
        { t: "Lumbar puncture now", tier: 2, tat: 60, a: "Not safe while fitting.", k: "low", why: "LP when stable." }
      ] },
      { type: "choose", tag: "First line", q: "Glucose is normal and there is no IV. He weighs 14 kg. What do you give?", sec: "manage", heal: 15, min: 10, options: [
        { t: "Buccal midazolam 0.3 mg/kg: 4.2 mg", ok: true, why: "Maximum 10 mg. Give oxygen too." },
        { t: "Wait until the seizure has lasted 30 minutes", ok: false, harm: 30, why: "Treat at 5 minutes." },
        { t: "Buccal midazolam 14 mg", ok: false, harm: 25, why: "1 mg/kg, over the 10 mg maximum." },
        { t: "IV phenytoin first", ok: false, harm: 10, why: "There is no IV, and benzodiazepines come first." }
      ] },
      { type: "choose", tag: "Ten minutes", scene: "<p><b>Ten minutes after the midazolam</b> he is still fitting.</p>", q: "What now?", sec: "manage", heal: 10, min: 5, options: [
        { t: "Repeat the benzodiazepine once", ok: true, why: "Repeat once after 5–10 minutes." },
        { t: "Give nothing more; wait", ok: false, harm: 25, why: "The seizure must be stopped." },
        { t: "Paracetamol only", ok: false, harm: 20, why: "Treats fever, not status." },
        { t: "Start thiopental now", ok: false, why: "RSI is for 40 minutes, after second-line drugs." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why do benzodiazepines work less the longer a seizure lasts?", sec: "patho", options: [
        { t: "GABA receptors are internalised, so benzodiazepines lose their target", ok: true, why: "Hence time-based escalation." },
        { t: "The drug is broken down by fever", ok: false, why: "Not the mechanism." },
        { t: "Children are resistant to benzodiazepines", ok: false, why: "Not true." },
        { t: "The brain becomes immune", ok: false, why: "Not the mechanism." }
      ] },
      { type: "choose", tag: "Twenty minutes", scene: "<p><b>Twenty minutes.</b> Still fitting after two benzodiazepine doses. An IO needle is in.</p>", q: "What next?", sec: "manage", heal: 15, options: [
        { t: "A second-line drug: levetiracetam 40–60 mg/kg (60 mg/kg = 840 mg) over 5–15 min, or phenytoin 20 mg/kg (280 mg) in saline over 20 min with ECG, or phenobarbital 20 mg/kg", ok: true, why: "ESETT/ConSEPT/EcLiPSE: equally effective; levetiracetam is safest." },
        { t: "A third benzodiazepine dose", ok: false, harm: 25, why: "A third dose risks apnoea: move to second line." },
        { t: "Phenytoin diluted in 5% dextrose", ok: false, harm: 15, why: "Phenytoin precipitates in dextrose: saline only." },
        { t: "Phenytoin 20 mg/kg as a fast push", ok: false, harm: 20, why: "Over 20 minutes with ECG monitoring." }
      ] },
      { type: "choose", tag: "Causes", multi: true, q: "Which causes must you think of in a child in status? Select all that apply.", sec: "overview", options: [
        { t: "Febrile status (a prolonged febrile seizure)", ok: true, why: "Fever." },
        { t: "Meningitis, encephalitis, cerebral malaria", ok: true, why: "Infection." },
        { t: "Hypoglycaemia, hyponatraemia, hypocalcaemia", ok: true, why: "Metabolic." },
        { t: "Isoniazid, organophosphates, tricyclics", ok: true, why: "Toxic." },
        { t: "Missed antiepileptic doses", ok: true, why: "Epilepsy." },
        { t: "Teething", ok: false, why: "Not a cause of status." }
      ] },
      { type: "choose", tag: "After the seizure", scene: "<p>The seizure stops after levetiracetam. He is drowsy but breathing well. SpO₂ 97% on oxygen.</p>", vitals: { SpO2: "97%" }, q: "He still has fever. What next?", sec: "manage", heal: 5, options: [
        { t: "Once stable, LP and ceftriaxone if meningitis is suspected (aciclovir if encephalitis possible); look for the cause", ok: true, why: "Antibiotics/aciclovir if CNS infection is possible." },
        { t: "Send home: it was just a febrile fit", ok: false, harm: 25, why: "Status needs a cause found; meningitis must be excluded." },
        { t: "LP immediately while he is still post-ictal and unstable", ok: false, harm: 10, why: "LP when stable." },
        { t: "Start lifelong valproate", ok: false, why: "Find the cause first." }
      ] },
      { type: "choose", tag: "A different child", scene: "<p><b>A different child</b> in status. His father is on TB treatment, and a strip of tablets is missing.</p>", q: "What specific treatment?", sec: "manage", options: [
        { t: "Pyridoxine for isoniazid toxicity, plus the usual status drugs", ok: true, why: "Think of isoniazid toxicity (pyridoxine)." },
        { t: "Naloxone", ok: false, why: "That is for opioids." },
        { t: "Atropine", ok: false, why: "That is for organophosphates." },
        { t: "Rifampicin level and wait", ok: false, harm: 20, why: "Treat now." }
      ] },
      { type: "choose", tag: "Refractory", q: "If he had still been fitting at 40 minutes, what then?", sec: "manage", options: [
        { t: "Another second-line agent, then rapid sequence intubation with thiopental or ketamine, midazolam infusion, PICU and EEG", ok: true, why: "Refractory status." },
        { t: "A fourth benzodiazepine", ok: false, harm: 20, why: "No more than 2 benzodiazepine doses." },
        { t: "Oral carbamazepine", ok: false, why: "Not for status." },
        { t: "Stop all drugs and observe", ok: false, harm: 30, why: "Brain injury continues." }
      ] },
      { type: "choose", tag: "Going home", multi: true, q: "Before discharge? Select all that apply.", sec: "glance", options: [
        { t: "A rescue medication plan for home", ok: true, why: "Follow-up." },
        { t: "Neurology follow-up", ok: true, why: "Follow-up." },
        { t: "Find the cause", ok: true, why: "Follow-up." },
        { t: "No follow-up once he is well", ok: false, why: "Neurology follow-up and finding the cause are both needed." }
      ] }
    ],
    debrief: `<ul><li><b>0–5 min:</b> ABC, oxygen, glucose (10% dextrose 2–5 mL/kg if low), access.</li>
      <li><b>5 min:</b> buccal midazolam 0.3 mg/kg (max 10 mg) or IM/IV 0.2 mg/kg; diazepam 0.3 mg/kg IV or 0.5 mg/kg PR. <b>Repeat once.</b></li>
      <li><b>20 min:</b> levetiracetam 40–60 mg/kg, or phenytoin 20 mg/kg <b>in saline</b> over 20 min (ECG), or phenobarbital 20 mg/kg. No third benzodiazepine.</li>
      <li><b>40 min:</b> RSI (thiopental/ketamine), PICU, EEG.</li>
      <li><b>Find the cause:</b> infection (LP when stable), metabolic, isoniazid (pyridoxine).</li></ul>`
  });

  /* ===================== 23. Bronchiolitis ===================== */
  add({
    id: "bronchiolitis-baby", chapter: "bronchiolitis-child", chapterTitle: "Bronchiolitis — Infants",
    title: "Half her feeds", teaser: "A 4-month-old with a cold now breathes fast and will not finish her feeds.", specialty: "Paediatrics", hue: 190, level: 1, diff: 2, band: 2,
    badge: "Gentle Hands", diagnosis: "Bronchiolitis needing admission (hypoxia and poor feeding)",
    patient: "Girl, 4 months", setting: "District hospital, Punakha",
    vitals: { Temp: "37.8 °C", RR: "62", SpO2: "89%", Weight: "6 kg" }, start: 70, target: 30,
    intro: "<p>A 4-month-old girl has had a <b>cold for two days</b>. Now she coughs, breathes fast and takes only half her usual feeds.</p>",
    stages: [
      { type: "history", q: "Ask her mother.", items: [
        { t: "How did it start?", a: "<b>Runny nose first</b>, then cough over the last day.", k: "key", why: "The typical start of bronchiolitis.", sec: "presentation" },
        { t: "How is she feeding? Wet nappies?", a: "<b>About half her usual feeds</b>; fewer wet nappies.", k: "key", why: "Feeding under 50–75% is a reason to admit.", sec: "glance" },
        { t: "Any pauses in breathing?", a: "None noticed.", k: "key", why: "Apnoea is a reason to admit, especially in young or preterm infants.", sec: "glance" },
        { t: "Was she born early? Any heart or lung problems?", a: "Born at term; healthy.", k: "key", why: "Under 3 months, born before 32 weeks, heart or lung disease raise the risk.", sec: "glance" },
        { t: "Bouts of coughing with a whoop or vomiting?", a: "No.", k: "ok", why: "Pertussis is a mimic.", sec: "ddx" },
        { t: "Others ill at home?", a: "Her brother has a cold.", k: "ok", why: "Viral spread.", sec: "overview" },
        { t: "Has she had her BCG?", a: "Yes.", k: "low", why: "Not relevant to today." }
      ] },
      { type: "exam", q: "Examine her.", items: [
        { t: "Work of breathing", a: "<b>RR 62, subcostal indrawing</b>, nasal flaring.", k: "key", why: "Increasing distress.", sec: "presentation" },
        { t: "Chest", a: "<b>Widespread fine crackles and wheeze</b> on both sides.", k: "key", why: "Typical; focal signs suggest pneumonia.", sec: "presentation" },
        { t: "Hydration", a: "Mildly dry mouth; capillary refill 2 seconds.", k: "key", why: "Poor feeding leads to dehydration.", sec: "presentation" },
        { t: "Heart and liver", a: "No murmur; liver not enlarged.", k: "ok", why: "Heart failure from congenital heart disease is a mimic.", sec: "ddx" },
        { t: "General look", a: "Alert; not toxic.", k: "ok", why: "A toxic infant suggests sepsis or pneumonia.", sec: "ddx" },
        { t: "Hips", a: "Normal.", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Choose your investigations.", items: [
        { t: "Pulse oximetry", tier: 1, tat: 1, a: "<b>SpO₂ 89%</b> in air.", k: "key", why: "The key measurement. Under 90% needs oxygen.", sec: "invest" },
        { t: "Chest X-ray", tier: 2, tat: 30, a: "Hyperinflation, patchy collapse.", k: "low", why: "Usually none: only if severe, atypical or considering ICU." },
        { t: "Blood tests", tier: 2, tat: 60, a: "Normal.", k: "low", why: "Usually none." },
        { t: "Viral swab", tier: 3, tat: 1440, a: "RSV positive.", img: IMG.rsv, k: "low", why: "Not needed routinely." },
        { t: "Blood gas", tier: 2, tat: 15, a: "Normal CO₂.", k: "low", why: "Only when exhaustion is suspected." }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "overview", options: [
        { t: "Bronchiolitis (most often RSV)", ok: true, why: "Classic age, cold then cough, widespread crackles and wheeze, mild fever." },
        { t: "Asthma", ok: false, why: "Usually over 12 months, recurrent, responds to salbutamol." },
        { t: "Pneumonia", ok: false, why: "High fever, focal signs, toxic look." },
        { t: "Inhaled foreign body", ok: false, why: "Sudden onset, one-sided signs." }
      ] },
      { type: "choose", tag: "Admit?", q: "Does she need admission?", sec: "glance", options: [
        { t: "Yes: SpO₂ under 90% and feeding at half normal", ok: true, why: "Either alone is a reason to admit." },
        { t: "No: home with salbutamol syrup", ok: false, harm: 20, why: "She is hypoxic, and salbutamol does not help." },
        { t: "No: home with antibiotics", ok: false, harm: 20, why: "Antibiotics do not treat bronchiolitis." },
        { t: "Only if she has an apnoea", ok: false, harm: 10, why: "Low SpO₂ and poor feeding are enough." }
      ] },
      { type: "choose", tag: "Treatment", multi: true, q: "What does she need? Select all that apply.", sec: "manage", heal: 20, options: [
        { t: "Nasal cannula oxygen, aiming for SpO₂ 90–94%", ok: true, why: "SpO₂ under 90%." },
        { t: "Saline drops and gentle nasal suction before feeds", ok: true, why: "Avoid deep suction." },
        { t: "NG feeds, as intake is under 50–75%", ok: true, why: "IV isotonic fluid only if NG feeds are not tolerated." },
        { t: "Head slightly up and minimal handling", ok: true, why: "Position." },
        { t: "Salbutamol nebuliser", ok: false, harm: 10, why: "Not recommended routinely: no response in bronchiolitis." },
        { t: "Oral steroids", ok: false, harm: 10, why: "Not recommended." },
        { t: "Chest physiotherapy", ok: false, harm: 5, why: "Not recommended." }
      ] },
      { type: "choose", tag: "Parents' request", q: "Her father asks for antibiotics \"to be safe\". What do you say?", sec: "drugs", options: [
        { t: "Not needed: it is viral. Antibiotics only for proven or strongly suspected bacterial infection", ok: true, why: "There is no effective drug treatment for routine bronchiolitis." },
        { t: "Give amoxicillin to keep him happy", ok: false, harm: 10, why: "Unnecessary antibiotics cause harm and resistance." },
        { t: "Give ceftriaxone to prevent pneumonia", ok: false, harm: 10, why: "Secondary bacterial pneumonia is uncommon." },
        { t: "Give antivirals", ok: false, why: "Not recommended." }
      ] },
      { type: "choose", tag: "Pathophysiology", img: IMG.rsv, q: "Why is she hypoxic?", sec: "patho", options: [
        { t: "Infected bronchiolar cells die and slough; mucus and oedema block tiny airways, causing air trapping and patchy collapse", ok: true, why: "Small airways, big trouble." },
        { t: "The virus attacks the heart", ok: false, why: "Not the mechanism." },
        { t: "Bronchospasm that salbutamol reverses", ok: false, why: "That is why salbutamol does not work." },
        { t: "Her lungs have filled with blood", ok: false, why: "No." }
      ] },
      { type: "choose", tag: "Altitude", q: "Her cousin is admitted in Thimphu (about 2,300 m) with SpO₂ 91%. How do you judge oxygen need there?", sec: "glance", options: [
        { t: "Healthy infants' SpO₂ is a little lower at altitude: judge oxygen need alongside work of breathing", ok: true, why: "The JDWNRH handbook threshold is under 90%." },
        { t: "Always give oxygen above 2,000 m", ok: false, why: "Judge with work of breathing." },
        { t: "Target 100%", ok: false, why: "Aim 90–94%." },
        { t: "Ignore SpO₂ at altitude", ok: false, harm: 10, why: "It remains the key measurement." }
      ] },
      { type: "choose", tag: "Day 3", scene: "<p><b>Day 3</b> (the peak). She has two apnoeas, is tiring, and SpO₂ is 88% despite oxygen. A gas shows rising CO₂.</p>", vitals: { SpO2: "88%", RR: "72" }, q: "What now?", sec: "staging", heal: 15, options: [
        { t: "HDU/PICU for CPAP or high-flow nasal oxygen", ok: true, why: "Exhaustion, recurrent apnoea, SpO₂ under 92% despite oxygen, rising CO₂." },
        { t: "Try salbutamol and adrenaline nebulisers", ok: false, harm: 15, why: "Not recommended, and they delay support." },
        { t: "Increase the nasal cannula only and recheck tomorrow", ok: false, harm: 25, why: "She is failing oxygen therapy." },
        { t: "Hypertonic saline", ok: false, harm: 10, why: "Not recommended." }
      ] },
      { type: "choose", tag: "Discharge", multi: true, scene: "<p><b>Day 7.</b> She is much better.</p>", vitals: { SpO2: "95%", RR: "40" }, q: "Which criteria must be met before she goes home? Select all that apply.", sec: "manage", options: [
        { t: "Feeding at least 50–75% of normal", ok: true, why: "Discharge criterion." },
        { t: "SpO₂ 90% or more in air for 4 hours, including asleep", ok: true, why: "Discharge criterion." },
        { t: "No significant distress", ok: true, why: "Discharge criterion." },
        { t: "The cough must have gone completely", ok: false, why: "Cough can last up to 4 weeks." }
      ] }
    ],
    debrief: `<ul><li><b>Bronchiolitis:</b> under 12 months, cold then cough, fast breathing, widespread crackles ± wheeze.</li>
      <li><b>Admit if</b> apnoea, SpO₂ under 90%, feeding under 50–75%, severe distress.</li>
      <li><b>Treat:</b> oxygen to 90–94%, nasal suction, NG feeds, minimal handling. CPAP or high-flow if failing.</li>
      <li><b>No routine</b> salbutamol, adrenaline, steroids, antibiotics, hypertonic saline or chest physiotherapy.</li>
      <li><b>Discharge:</b> feeding 50–75% or more, SpO₂ 90% or more in air for 4 h, no distress; review in 24–48 h.</li></ul>`
  });

  /* ===================== 24. Major burn ===================== */
  add({
    id: "burn-bukhari", chapter: "burns-adult", chapterTitle: "Burns — Adults",
    title: "She fell against the bukhari", teaser: "Blisters and white patches over her arm and chest, two hours ago.", specialty: "Surgery", hue: 25, level: 2, diff: 3, band: 3,
    badge: "Parkland Pro", diagnosis: "Major partial- and full-thickness burn, about 27% TBSA",
    patient: "Woman, 42 years", setting: "District hospital, winter",
    vitals: { Pulse: "112", BP: "112/72", Weight: "55 kg" }, start: 65, target: 30,
    decay: { grace: 25, every: 15, drop: 5, why: "Fluid resuscitation was delayed and burn shock developed." },
    intro: "<p>A 42-year-old woman <b>fell against a bukhari (wood stove) two hours ago</b>. Her right arm and the front of her chest and abdomen are burned.</p>",
    stages: [
      { type: "exam", q: "Assess her: ABCDE and the burn.", items: [
        { t: "Airway: face, nose, mouth, voice", a: "No facial burns, no soot, normal voice.", k: "key", why: "Facial burns, soot, hoarse voice or stridor mean early airway assessment.", sec: "presentation" },
        { t: "Burn area (rule of nines)", a: "<b>Whole right arm and the front of the trunk.</b>", img: IMG.nines, k: "key", why: "Count only partial and full thickness.", sec: "presentation" },
        { t: "Burn depth", a: "<b>Blisters, with pale mottled patches that do not blanch</b>, and some white waxy areas.", img: IMG.deepburn, k: "key", why: "Partial and full thickness.", sec: "overview" },
        { t: "Is any burn circumferential?", a: "No.", k: "key", why: "Circumferential burns of limbs or chest may need escharotomy.", sec: "manage" },
        { t: "Other injuries from the fall", a: "None found.", k: "ok", why: "Primary survey.", sec: "ddx" },
        { t: "Pulse and BP", a: "Pulse 112, BP 112/72.", k: "ok", why: "Baseline.", sec: "presentation" },
        { t: "Teeth", a: "Normal.", k: "low", why: "Not relevant." }
      ] },
      { type: "history", q: "Quick questions.", items: [
        { t: "Exactly when did it happen?", a: "<b>Two hours ago.</b>", k: "key", why: "Parkland fluids are timed from the burn, not from arrival.", sec: "manage" },
        { t: "Was the burn cooled?", a: "<b>No.</b> Her family put toothpaste on it.", k: "key", why: "Cooling still helps up to 3 hours after the burn.", sec: "glance" },
        { t: "Her weight", a: "<b>55 kg.</b>", k: "key", why: "Fluids and analgesia go by weight.", sec: "manage" },
        { t: "Was she in a smoky closed room?", a: "No; an open kitchen.", k: "ok", why: "Enclosed-space fires mean inhalation and carbon monoxide.", sec: "presentation" },
        { t: "Tetanus vaccination?", a: "Not for many years.", k: "ok", why: "Tetanus prophylaxis is needed.", sec: "manage" },
        { t: "Did she faint or fit before she fell?", a: "No, she slipped.", k: "ok", why: "A seizure or intoxication can cause the burn.", sec: "ddx" },
        { t: "Her children's names", a: "Pema and Tashi.", k: "low", why: "Not relevant now." }
      ] },
      { type: "choose", tag: "First aid", q: "It is two hours since the burn and it was not cooled. What now?", sec: "manage", heal: 5, options: [
        { t: "Cool with running water for 20 minutes, remove jewellery, cover with cling film, keep her warm", ok: true, why: "Cooling helps up to 3 hours after the burn. Never ice." },
        { t: "Apply ice packs", ok: false, harm: 15, why: "Never ice." },
        { t: "Too late to cool: just dress it", ok: false, why: "Cooling still helps within 3 hours." },
        { t: "Leave the toothpaste on", ok: false, harm: 5, why: "Clean the wound." }
      ] },
      { type: "choose", tag: "Size", q: "What is her TBSA?", sec: "presentation", options: [
        { t: "About 27% (arm 9% + front of trunk 18%)", ok: true, why: "Rule of nines; count only partial and full thickness." },
        { t: "About 18%", ok: false, harm: 10, why: "The arm adds 9%." },
        { t: "About 36%", ok: false, harm: 10, why: "Only the front of the trunk is burned (18%)." },
        { t: "About 9%", ok: false, harm: 15, why: "The trunk is burned too." }
      ] },
      { type: "choose", tag: "Parkland", q: "Parkland: 4 mL × kg × %TBSA of Ringer's lactate in 24 hours. For 55 kg and 27%?", sec: "manage", options: [
        { t: "5,940 mL in 24 hours; half (2,970 mL) by 8 hours after the burn", ok: true, why: "4 × 55 × 27 = 5,940." },
        { t: "2,970 mL in 24 hours", ok: false, harm: 20, why: "That is only the first half." },
        { t: "11,880 mL in 24 hours", ok: false, harm: 20, why: "Double the Parkland volume." },
        { t: "1,485 mL in 24 hours", ok: false, harm: 25, why: "A quarter of the requirement." }
      ] },
      { type: "choose", tag: "Rate", q: "Two hours have already passed. What rate for the next 6 hours?", sec: "manage", heal: 15, options: [
        { t: "About 495 mL/hour (2,970 mL over the remaining 6 hours), adjusted to urine output", ok: true, why: "Timed from the burn: the first half is due by 8 hours." },
        { t: "About 370 mL/hour (2,970 mL over 8 hours from now)", ok: false, harm: 10, why: "The clock started at the burn, 2 hours ago." },
        { t: "About 250 mL/hour (5,940 mL over 24 hours, evenly)", ok: false, harm: 15, why: "Half must go in the first 8 hours." },
        { t: "Oral fluids only", ok: false, harm: 25, why: "15% TBSA or more needs IV Ringer's lactate." }
      ] },
      { type: "choose", tag: "Monitoring", q: "How do you know the fluid is right?", sec: "manage", options: [
        { t: "Catheter; titrate to urine output 0.5 mL/kg/hour (about 27 mL/hour for her)", ok: true, why: "Parkland is a starting point, not a fixed order." },
        { t: "Give the formula volume whatever happens", ok: false, harm: 10, why: "Titrate to urine." },
        { t: "Aim for urine 3 mL/kg/hour", ok: false, harm: 10, why: "Over-resuscitation causes oedema and compartment syndromes." },
        { t: "Watch the blood pressure only", ok: false, why: "Urine output is the target." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why does a 27% burn cause shock?", sec: "patho", options: [
        { t: "Burned skin releases mediators; capillaries leak everywhere and fluid shifts out of the circulation in the first 24 hours", ok: true, why: "Burns over about 15–20% TBSA." },
        { t: "Blood is lost through the burn", ok: false, why: "The loss is plasma leak, not bleeding." },
        { t: "The heart is burned", ok: false, why: "No." },
        { t: "Pain alone", ok: false, why: "Not the mechanism." }
      ] },
      { type: "choose", tag: "Pain", q: "She is in severe pain. What analgesia?", sec: "manage", heal: 5, options: [
        { t: "Morphine 0.1 mg/kg IV (about 5.5 mg) titrated, plus paracetamol 1 g", ok: true, why: "Avoid NSAIDs in major burns (kidneys)." },
        { t: "Diclofenac IM", ok: false, harm: 15, why: "Avoid NSAIDs in major burns." },
        { t: "Morphine 30 mg IV", ok: false, harm: 25, why: "Far above 0.1 mg/kg; titrate." },
        { t: "No analgesia, so you can assess depth", ok: false, harm: 10, why: "Pain relief is essential." }
      ] },
      { type: "choose", tag: "Wound and drugs", multi: true, q: "Which of these are right? Select all that apply.", sec: "manage", options: [
        { t: "Silver sulfadiazine for the deep burns", ok: true, why: "1% cream daily for deep burns." },
        { t: "Tetanus prophylaxis", ok: true, why: "Not vaccinated for many years." },
        { t: "Refer to a burns unit", ok: true, why: "Over 15% TBSA and full thickness meet STG referral criteria." },
        { t: "Routine systemic antibiotics to prevent infection", ok: false, why: "Treat infection when it appears (WHO, ISBI)." },
        { t: "Elevate the burned arm", ok: true, why: "Elevate limbs." }
      ] },
      { type: "choose", tag: "Urine", scene: "<p><b>Four hours later</b> her urine output is 10 mL/hour and her pulse is 124.</p>", vitals: { Pulse: "124" }, q: "What do you do?", sec: "manage", heal: 10, options: [
        { t: "Increase the Ringer's lactate rate and recheck hourly", ok: true, why: "Below 0.5 mL/kg/hour means under-resuscitation (burn shock, AKI)." },
        { t: "Give furosemide", ok: false, harm: 20, why: "She is dry; diuretics worsen it." },
        { t: "Stop the fluids", ok: false, harm: 25, why: "She is under-resuscitated." },
        { t: "Ignore it", ok: false, harm: 20, why: "Burn shock and AKI follow." }
      ] },
      { type: "choose", tag: "A different patient", scene: "<p><b>A different patient</b> was pulled from a burning house. He has a hoarse voice, soot in his mouth, and singed nasal hair. SpO₂ reads 99%.</p>", q: "What is the priority?", sec: "manage", options: [
        { t: "100% oxygen (carbon monoxide: pulse oximetry is falsely normal) and early intubation by an experienced person before swelling closes the airway", ok: true, why: "Inhalation injury; swelling worsens over hours." },
        { t: "His SpO₂ is 99%, so the airway is fine", ok: false, harm: 30, why: "Pulse oximetry is falsely normal in carbon monoxide poisoning." },
        { t: "Wait for stridor before calling anaesthesia", ok: false, harm: 30, why: "By then the airway may be impossible." },
        { t: "Fluids first, airway later", ok: false, harm: 20, why: "Airway first." }
      ] }
    ],
    debrief: `<ul><li><b>Cool</b> with running water 20 min (up to 3 h after); never ice; cling film; keep warm.</li>
      <li><b>Airway:</b> facial burns, soot, hoarse voice, enclosed fire → 100% O₂ and early intubation; SpO₂ is falsely normal with CO.</li>
      <li><b>Size</b> by rule of nines (partial + full thickness only).</li>
      <li><b>Parkland</b> (15% or more): 4 mL × kg × %TBSA Ringer's lactate, half by 8 h <b>from the burn</b>; titrate to urine 0.5 mL/kg/h.</li>
      <li><b>Morphine 0.1 mg/kg</b>, no NSAIDs; silver sulfadiazine for deep burns; tetanus; no routine antibiotics; refer over 15%.</li></ul>`
  });
})();
