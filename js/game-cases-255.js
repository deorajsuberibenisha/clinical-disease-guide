/* Clinical Quest cases, set 255 (18 Dec 2026, session f75a768b): CONSULTANT band 6 — gut 3.
   Paraoesophageal hernia volvulus (retching without vomiting), a diabetic phytobezoar mimicking tumour, overflow
   faecal incontinence in a nursing-home man, STI proctitis after receptive anal sex, and cyclic vomiting where
   bilious vomiting is the red flag. Every finding, threshold and dose is taken from the named chapter
   (js/pages/<chapter>.js); points not in it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Hiatus hernia ===================== */
  add({
    id: "hh-para-retching-no-vomit-volvulus", chapter: "hiatus-hernia", chapterTitle: "Hiatus hernia",
    title: "Retching but nothing comes up", teaser: "A 76-year-old woman with a 'large hiatus hernia' on an old endoscopy has sudden severe chest and upper abdominal pain. She is retching repeatedly but cannot vomit, and a nasogastric tube won't pass. The night doctor has given omeprazole and wants to review in the morning.", specialty: "Surgery / Gastroenterology", hue: 30, level: 3, diff: 5, band: 6,
    badge: "Retch, No Vomit", diagnosis: "Incarcerated paraoesophageal hernia with gastric volvulus",
    patient: "Woman, 76", setting: "Emergency department, JDWNRH",
    vitals: { HR: "118", BP: "102/64", Temp: "37.4", Hb: "9.6" }, start: 55, target: 35,
    decay: { grace: 35, every: 5, drop: 3, why: "A strangulating stomach perforates within hours." },
    objectives: [
      { t: "Recognise the emergency", stages: [3, 4] },
      { t: "Sliding vs paraoesophageal", stages: [5, 6] },
      { t: "Incidental and anaemia", stages: [7] }
    ],
    pitfalls: [
      { id: "ppi", t: "Treating volvulus as reflux." },
      { id: "cardiac", t: "Forgetting angina in chest pain." }
    ],
    intro: "<p>A 76-year-old with a known <b>large hiatus hernia</b>: <b>severe pain, retching without vomiting</b>, NG tube won't pass.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, retching, exertion, past endoscopy, anaemia", a: "<b>Sudden pain after a meal; retching, nothing comes up; not exertional; old endoscopy: large paraoesophageal hernia; known iron-deficiency anaemia.</b>", k: "key", min: 1, why: "Retching without vomiting with severe pain = volvulus; exertional pain suggests angina.", sec: "scenarios" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Haemodynamics, chest, abdomen, NG", a: "<b>Tachycardic, cool; epigastric tenderness; bowel sounds in the left chest; NG tube can't be advanced.</b>", k: "key", min: 1, why: "Stomach in the chest; failed NG passage.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ECG, troponin; CXR; CT; lactate", tier: 2, tat: 30, a: "<b>ECG sinus tachycardia, no ischaemia; CXR: retrocardiac air-fluid level; CT: intrathoracic stomach with organoaxial volvulus; lactate 3.8.</b>", k: "key", why: "Exclude cardiac cause; imaging confirms. STANDARD (not in chapter) for CT and lactate.", sec: "invest" }
      ] },
      { type: "choose", tag: "Emergency", q: "Diagnosis and action?", sec: "scenarios",
        teach: "Retching without vomiting, severe pain = volvulus — surgeon. Paraoesophageal hernias may incarcerate and strangulate. Acute pain → surgeon.",
        options: [
          { t: "Paraoesophageal hernia volvulus — urgent surgical review now", ok: true, why: "The chapter's hard-situation rule.", ref: "Hiatus hernia chapter (Merck)" },
          { t: "Reflux — omeprazole and review tomorrow", ok: false, harm: 30, pit: "ppi", why: "Strangulation can't wait." },
          { t: "Gastroenteritis", ok: false, harm: 20, why: "She can't vomit; stomach in the chest." },
          { t: "Push the NG tube harder", ok: false, harm: 20, why: "Forcing may perforate. STANDARD (not in chapter)." }
        ] },
      { type: "choose", tag: "Chest pain", q: "Why was the ECG needed?", sec: "ddx",
        teach: "Differential: angina (exertional), achalasia (dysphagia), oesophageal cancer (weight loss). Hiatus hernia can cause chest pain.",
        options: [
          { t: "Angina can mimic hernia chest pain and must be excluded", ok: true, why: "Angina is listed in the differential.", ref: "Hiatus hernia chapter" },
          { t: "ECG isn't needed", ok: false, harm: 20, pit: "cardiac", why: "Chest pain in a 76-year-old." },
          { t: "ECG diagnoses volvulus", ok: false, harm: 10, why: "Imaging, not the ECG, shows volvulus." },
          { t: "To check potassium only", ok: false, harm: 10, why: "It excludes cardiac ischaemia." }
        ] },
      { type: "choose", tag: "Types", q: "Sliding vs paraoesophageal?", sec: "glance",
        teach: "Sliding: GOJ above diaphragm; reflux; common. Paraoesophageal: GOJ normal; stomach beside oesophagus; can strangulate. Mixed: both.",
        options: [
          { t: "Sliding: GOJ above the diaphragm, reflux. Paraoesophageal: GOJ normal, stomach beside it, can strangulate", ok: true, why: "The chapter's distinction.", ref: "Hiatus hernia chapter (Merck)" },
          { t: "Sliding hernias strangulate most", ok: false, harm: 15, why: "Paraoesophageal ones strangulate." },
          { t: "They're the same", ok: false, harm: 10, why: "The two types differ in strangulation risk." },
          { t: "Paraoesophageal always asymptomatic", ok: false, harm: 15, why: "Paraoesophageal hernias can incarcerate." }
        ] },
      { type: "choose", tag: "Surgery", multi: true, q: "Who needs surgery — select all.", sec: "manage",
        teach: "Asymptomatic sliding: no treatment. GERD: PPI (omeprazole). Surgery for sliding hernia with GERD (refractory) or any symptomatic paraoesophageal hernia. Manometry before surgery.",
        options: [
          { t: "Any symptomatic paraoesophageal hernia", ok: true, why: "Surgery for symptomatic paraoesophageal hernia.", ref: "Hiatus hernia chapter (Merck)" },
          { t: "Acute volvulus — emergency", ok: true, why: "Volvulus goes to the surgeon.", ref: "Hiatus hernia chapter" },
          { t: "Manometry before elective surgery", ok: true, why: "Manometry is listed before surgery.", ref: "Hiatus hernia chapter (Merck)" },
          { t: "Every incidental small sliding hernia", ok: false, harm: 20, why: "Asymptomatic sliding needs no treatment." }
        ] },
      { type: "choose", tag: "Incidental", scene: "<p>A <b>45-year-old</b> with no symptoms has a <b>small sliding hernia</b> on endoscopy. Another, <b>80</b>, has a large hernia and <b>iron-deficiency anaemia</b>.</p>", q: "Right approach?", sec: "populations",
        teach: "Incidental small hernia: reassure. Anaemia: endoscopy; large paraoesophageal hernias commoner in older adults; Cameron ulcers cause anaemia (expert opinion).",
        options: [
          { t: "Reassure the first; endoscopy for the second (Cameron ulcers)", ok: true, why: "Incidental = reassure; anaemia = endoscopy.", ref: "Hiatus hernia chapter" },
          { t: "Surgery for both", ok: false, harm: 20, why: "An incidental small hernia needs no surgery." },
          { t: "Ignore the anaemia", ok: false, harm: 20, why: "Iron-deficiency anaemia needs endoscopy." },
          { t: "Omeprazole for life for the first", ok: false, harm: 10, why: "Asymptomatic needs no treatment." }
        ] }
    ],
    debrief: `<ul><li>Sliding = common, reflux; <b>paraoesophageal can strangulate</b>.</li>
      <li><b>Retching without vomiting + severe pain = volvulus → surgeon now</b>.</li>
      <li>Asymptomatic sliding: none; GERD: omeprazole; surgery for symptomatic paraoesophageal.</li>
      <li>Incidental: reassure. Anaemia: endoscopy.</li></ul>`
  });

  /* ===================== 2. Bezoar ===================== */
  add({
    id: "bezoar-diabetic-satiety-ct-mass-cola", chapter: "bezoar", chapterTitle: "Bezoars",
    title: "A gastric 'mass' in a diabetic", teaser: "A 60-year-old with 20 years of diabetes has early satiety and vomiting. CT shows a large gastric 'mass' and a doctor has told the family it is cancer. He loves unripe guava skins and seeds.", specialty: "Gastroenterology", hue: 90, level: 3, diff: 5, band: 6,
    badge: "Cola Before Knife", diagnosis: "Phytobezoar with diabetic gastroparesis",
    patient: "Man, 60, 64 kg", setting: "Gastroenterology OPD, JDWNRH",
    vitals: { HbA1c: "10.2%", Weight: "-4 kg", "Abdominal mass": "epigastric", Hb: "12.8" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "A mislabelled cancer causes needless distress and surgery." },
    objectives: [
      { t: "Confirm", stages: [3, 4] },
      { t: "Dissolve and remove", stages: [5, 6] },
      { t: "Prevent and special types", stages: [7] }
    ],
    pitfalls: [
      { id: "cancer", t: "Calling a bezoar cancer without endoscopy." },
      { id: "surgery", t: "Surgery before dissolution or endoscopy." }
    ],
    intro: "<p>A 60-year-old diabetic with <b>early satiety</b> and a <b>gastric 'mass' on CT</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Diet, diabetes, surgery, medicines, symptoms", a: "<b>Eats unripe fruit skins and seeds daily; poorly controlled diabetes with neuropathy; no gastric surgery; no sucralfate or antacid gels; early fullness, vomiting, 4 kg weight loss.</b>", k: "key", min: 1, why: "High-fibre food + gastroparesis is typical; pharmacobezoar from sucralfate excluded.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Abdomen, succussion splash, nodes", a: "<b>Mobile epigastric mass; no succussion splash; no nodes.</b>", k: "key", min: 1, why: "Upper abdominal mass; no outlet obstruction signs.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Endoscopy", tier: 3, tat: 60, a: "<b>Large phytobezoar filling the fundus; small ulcer beside it; no tumour.</b>", k: "key", why: "Endoscopy confirms; imaging mass can mimic tumour.", sec: "invest" }
      ] },
      { type: "choose", tag: "Cancer?", q: "The family was told cancer. Your view?", sec: "ddx",
        teach: "Imaging (X-ray, ultrasound, CT) may show a mottled mass that can mimic tumour — endoscopy confirms. Gastric outlet obstruction from ulcer: ulcer history, succussion splash.",
        options: [
          { t: "Endoscopy shows a phytobezoar, not cancer — correct the label", ok: true, why: "Imaging masses can mimic tumour.", ref: "Bezoar chapter [1]" },
          { t: "Gastric cancer — refer for gastrectomy", ok: false, harm: 30, pit: "cancer", why: "Endoscopy shows a bezoar." },
          { t: "Gastric outlet obstruction from ulcer", ok: false, harm: 10, why: "No succussion splash; bezoar seen." },
          { t: "Lymphoma", ok: false, harm: 10, why: "Endoscopy shows no tumour." }
        ] },
      { type: "choose", tag: "Type", q: "Which type and why?", sec: "glance",
        teach: "Phytobezoar (plant fibre, commonest): after gastric surgery; delayed emptying (diabetes, opioids, cannabis). Trichobezoar: hair chewing. Pharmacobezoar: sucralfate, aluminium hydroxide. Lactobezoar: milk-fed infants.",
        options: [
          { t: "Phytobezoar — fibre plus diabetic gastroparesis", ok: true, why: "Plant fibre with delayed emptying.", ref: "Bezoar chapter [1]" },
          { t: "Trichobezoar", ok: false, harm: 10, why: "There is no history of hair chewing." },
          { t: "Pharmacobezoar", ok: false, harm: 10, why: "No sucralfate or antacid gels." },
          { t: "Lactobezoar", ok: false, harm: 10, why: "That's in milk-fed infants." }
        ] },
      { type: "choose", tag: "Dissolve", multi: true, q: "First treatment — select all.", sec: "drugs",
        teach: "Mild symptoms: chemical dissolution with cola (or cellulase), orally or by NG tube; sodium bicarbonate via NG option. Prokinetic adjunct: metoclopramide or erythromycin (NEML). Improve glucose control.",
        options: [
          { t: "Cola dissolution, orally or by NG tube", ok: true, why: "Cola is the first-line dissolution method.", ref: "Bezoar chapter [1]" },
          { t: "Metoclopramide as prokinetic", ok: true, why: "Metoclopramide is a listed adjunct (NEML).", ref: "Bezoar chapter [1]" },
          { t: "Improve glucose control", ok: true, why: "Part of the typical-patient plan.", ref: "Bezoar chapter [1]" },
          { t: "Immediate laparotomy", ok: false, harm: 25, pit: "surgery", why: "Surgery only if other measures fail." }
        ] },
      { type: "choose", tag: "Persist", q: "After 1 week of cola the bezoar persists; symptoms moderate.", sec: "manage",
        teach: "Fail to dissolve or large with moderate–severe symptoms: endoscopic fragmentation and removal. Surgery: failure of the above, complications, or intestinal bezoars.",
        options: [
          { t: "Endoscopic fragmentation and removal", ok: true, why: "Next step after failed dissolution.", ref: "Bezoar chapter [1]" },
          { t: "Surgery now", ok: false, harm: 20, pit: "surgery", why: "Endoscopic removal comes before surgery." },
          { t: "Stop all treatment", ok: false, harm: 15, why: "It persists with symptoms." },
          { t: "Metoclopramide 100 mg", ok: false, harm: 30, why: "Tenfold the usual 10 mg dose. STANDARD (not in chapter) for the usual dose." }
        ] },
      { type: "choose", tag: "Prevent", scene: "<p>Also: a <b>15-year-old girl</b> with patchy hair loss and an epigastric mass.</p>", q: "Which statement is right?", sec: "populations",
        teach: "Prevent recurrence: chew well, limit very fibrous foods, treat gastroparesis; address hair chewing. Teenage girl with patchy hair loss and epigastric mass: trichobezoar — endoscopy, surgery, mental health.",
        options: [
          { t: "Him: chew well, limit fibrous foods, treat gastroparesis. Her: trichobezoar — endoscopy, surgery, mental-health support", ok: true, why: "The chapter's prevention and trichobezoar plan.", ref: "Bezoar chapter [1][2]" },
          { t: "Her: cola alone cures hair balls", ok: false, harm: 15, why: "Trichobezoars need removal and mental-health care." },
          { t: "Him: more unripe fruit skins", ok: false, harm: 15, why: "Fibrous food caused the bezoar." },
          { t: "Ignore her hair loss", ok: false, harm: 20, why: "Trichotillomania needs assessment." }
        ] }
    ],
    debrief: `<ul><li>Imaging 'mass' in a diabetic with fibre intake → <b>endoscopy</b>; bezoars mimic tumour.</li>
      <li>Cola dissolution + metoclopramide; endoscopic fragmentation if it persists; surgery last.</li>
      <li>Prevent: chew well, limit fibre, treat gastroparesis.</li>
      <li>Teen girl, hair loss + mass = trichobezoar → surgery + mental health.</li></ul>`
  });

  /* ===================== 3. Faecal incontinence ===================== */
  add({
    id: "fi-nursing-home-liquid-leak-impaction", chapter: "faecal-incontinence", chapterTitle: "Faecal (Bowel) Incontinence",
    title: "Liquid stool leaking — so give loperamide?", teaser: "An 80-year-old man in a care home leaks liquid stool several times a day. Staff gave loperamide for a week; he is worse and his abdomen is bloated. He is on codeine for arthritis.", specialty: "Geriatrics", hue: 50, level: 3, diff: 5, band: 6,
    badge: "Overflow, Not Diarrhoea", diagnosis: "Faecal impaction with overflow incontinence",
    patient: "Man, 80", setting: "Geriatric OPD, district hospital",
    vitals: { Abdomen: "distended", Temp: "36.8", "Rectal exam": "hard stool", Confusion: "mild, new" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Impaction worsens with antidiarrhoeals and opioids." },
    objectives: [
      { t: "Find the cause", stages: [3, 4] },
      { t: "Treat and programme", stages: [5, 6] },
      { t: "Childbirth injury", stages: [7] }
    ],
    pitfalls: [
      { id: "loperamide", t: "Loperamide for overflow." },
      { id: "pr", t: "Not doing a rectal examination." }
    ],
    intro: "<p>An 80-year-old with <b>liquid stool leakage</b>, worse on loperamide, on <b>codeine</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pattern, bowel habit, medicines, diet, fluids, neurology", a: "<b>Passive soiling of liquid stool; before that, hard stools every 5 days; codeine daily; poor fluid and fibre intake; no new weakness.</b>", k: "key", min: 1, why: "Ask bowel habit, medicines, diet; people rarely volunteer it.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Abdomen, rectal exam, sphincter, perianal sensation", a: "<b>Distended, palpable stool; rectum packed with hard stool; sphincter tone reduced; perianal sensation intact; no mass.</b>", k: "key", min: 1, why: "Rectal exam finds impaction; sphincter, sensation, mass.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Clinical evaluation with rectal exam; electrolytes", tier: 1, tat: 30, a: "<b>Impaction confirmed clinically; sodium 133, potassium 3.4.</b>", k: "key", why: "Diagnosis is clinical with rectal exam.", sec: "invest" }
      ] },
      { type: "choose", tag: "Cause", q: "Cause of leakage?", sec: "ddx",
        teach: "Overflow from impaction: hard stool on rectal exam. Common causes: impaction with overflow, diarrhoea, childbirth injury, nerve disease, dementia. Infective diarrhoea: acute, fever. Rectal cancer: mass, bleeding, weight loss.",
        options: [
          { t: "Faecal impaction with overflow", ok: true, why: "Hard stool on rectal exam.", ref: "Faecal incontinence chapter [1]" },
          { t: "Infective diarrhoea", ok: false, harm: 15, why: "No fever, and the rectum is packed." },
          { t: "Rectal cancer", ok: false, harm: 10, why: "No mass was felt on rectal exam." },
          { t: "Normal ageing", ok: false, harm: 15, pit: "pr", why: "A treatable cause is present." }
        ] },
      { type: "choose", tag: "Loperamide", q: "Continue loperamide?", sec: "drugs",
        teach: "Treat the cause: clear impaction. Loperamide is for stools that remain frequent after treating the cause (low-residue diet + loperamide). Loperamide not on NEML.",
        options: [
          { t: "Stop — it worsens impaction; clear the rectum first", ok: true, why: "Loperamide is for persistent frequent stools, not overflow.", ref: "Faecal incontinence chapter [1]" },
          { t: "Double the loperamide", ok: false, harm: 30, pit: "loperamide", why: "More loperamide worsens the impaction." },
          { t: "Add codeine for more constipation", ok: false, harm: 30, why: "Opioids worsen impaction." },
          { t: "Continue for another week", ok: false, harm: 25, pit: "loperamide", why: "He is getting worse on loperamide." }
        ] },
      { type: "choose", tag: "Clear", q: "Clear the impaction how?", sec: "manage",
        teach: "Clear the impaction with an enema. Glycerin or bisacodyl suppository or phosphate enema to empty the rectum. Glycerin 4 g suppository on NEML.",
        options: [
          { t: "Enema / glycerin suppository to clear the rectum", ok: true, why: "The chapter's first step.", ref: "Faecal incontinence chapter [1][2]" },
          { t: "Colostomy", ok: false, harm: 30, why: "Colostomy is a last resort only." },
          { t: "Loperamide and pads", ok: false, harm: 25, pit: "loperamide", why: "This treats nothing and worsens impaction." },
          { t: "Glycerin 40 g suppository", ok: false, harm: 20, why: "Tenfold the 4 g suppository size." }
        ] },
      { type: "choose", tag: "Programme", multi: true, q: "Bowel programme — select all.", sec: "manage",
        teach: "Fluid and fibre (~30 g/day), toilet after meals, stimulant such as coffee; suppository at set times. Pads and skin care meanwhile. STANDARD (not in chapter): review constipating drugs such as codeine. Lactulose listed (constipation).",
        options: [
          { t: "Toilet after meals; fluids; fibre about 30 g/day", ok: true, why: "These are the bowel programme basics.", ref: "Faecal incontinence chapter [1][2]" },
          { t: "Review codeine; lactulose if needed", ok: true, why: "Opioids constipate. STANDARD (not in chapter) for drug review." },
          { t: "Pads and skin care meanwhile", ok: true, why: "Pads and skin care are listed meanwhile.", ref: "Faecal incontinence chapter [2]" },
          { t: "Restrict fluids to reduce leaking", ok: false, harm: 20, why: "Fluids are part of the programme." }
        ] },
      { type: "choose", tag: "Childbirth", scene: "<p>A <b>38-year-old woman</b> has urgency incontinence since a difficult forceps delivery 3 years ago; no one asked.</p>", q: "Approach?", sec: "populations",
        teach: "Ask directly — people rarely volunteer it. Sphincter injury after difficult deliveries often missed. Endoanal ultrasound, manometry where available. Pelvic floor exercises; biofeedback before surgery (64–89% respond); sphincter repair.",
        options: [
          { t: "Suspect sphincter injury: endoanal ultrasound; pelvic floor exercises and biofeedback; sphincter repair if needed", ok: true, why: "The chapter's obstetric pathway.", ref: "Faecal incontinence chapter [1]" },
          { t: "Colostomy first", ok: false, harm: 25, why: "Colostomy is the last resort." },
          { t: "Nothing helps", ok: false, harm: 20, why: "Biofeedback helps 64–89% of patients." },
          { t: "Loperamide 40 mg", ok: false, harm: 25, why: "Excessive; treat the cause." }
        ] }
    ],
    debrief: `<ul><li>Ask directly; <b>rectal exam</b> for every patient.</li>
      <li>Liquid leakage in a constipated older person = <b>overflow</b> — no loperamide; clear with enema.</li>
      <li>Bowel programme: fluids, fibre ~30 g, toilet after meals, set-time suppository.</li>
      <li>After difficult delivery: sphincter injury; pelvic floor, biofeedback (64–89%), repair.</li></ul>`
  });

  /* ===================== 4. Proctitis ===================== */
  add({
    id: "proctitis-receptive-anal-pus-ceftriaxone", chapter: "proctitis", chapterTitle: "Proctitis",
    title: "Rectal pain, pus and a constant urge", teaser: "A 28-year-old man has 5 days of rectal pain, mucus and blood with a constant urge to open his bowels. He had receptive anal sex 10 days ago. A clinic gave him haemorrhoid cream. Proctoscopy shows inflamed mucosa with pus.", specialty: "Sexual health / Gastroenterology", hue: 340, level: 3, diff: 5, band: 6,
    badge: "Tenesmus Plus Pus", diagnosis: "Sexually transmitted proctitis (gonorrhoea/chlamydia)",
    patient: "Man, 28", setting: "STI clinic, JDWNRH",
    vitals: { Temp: "37.6", Proctoscopy: "pus, friable", "HIV test": "pending", RPR: "pending" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Untreated STI proctitis spreads to partners and raises HIV risk." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Treat and trace", stages: [5, 6] },
      { t: "Other causes", stages: [7] }
    ],
    pitfalls: [
      { id: "haem", t: "Calling it haemorrhoids." },
      { id: "dose", t: "Wrong ceftriaxone dose or route." }
    ],
    intro: "<p>A 28-year-old with <b>rectal pain, pus, blood and tenesmus</b> after receptive anal sex.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Sexual history, partners, symptoms, antibiotics, HIV", a: "<b>Receptive anal sex with 2 male partners in a month, no condoms; tenesmus, mucus, blood; no recent antibiotics; never HIV tested.</b>", k: "key", min: 1, why: "STI proctitis more common after receptive anal intercourse; antibiotics suggest C. difficile.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Perianal, proctoscopy, nodes, rash", a: "<b>No fissure or haemorrhoids; proctoscopy: inflamed friable mucosa with pus, no vesicles; no rash.</b>", k: "key", min: 1, why: "Inflamed mucosa with pus; vesicles would suggest herpes.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Swabs for gonorrhoea and chlamydia; syphilis serology; HIV; stool tests", tier: 2, tat: 120, a: "<b>Gram stain: intracellular Gram-negative diplococci; chlamydia NAAT positive; RPR negative; HIV negative.</b>", k: "key", why: "Proctoscopy with swabs, stool tests and syphilis serology; HIV.", sec: "invest" }
      ] },
      { type: "choose", tag: "Haemorrhoids?", q: "Haemorrhoids?", sec: "ddx",
        teach: "Proctitis: tenesmus, bleeding, mucus or pus. Haemorrhoids: bright blood on paper, no tenesmus or mucosal inflammation. Fissure: sharp pain on defecation, posterior midline tear.",
        options: [
          { t: "No — tenesmus, pus and inflamed mucosa mean proctitis", ok: true, why: "Haemorrhoids lack tenesmus and inflammation.", ref: "Proctitis chapter [1][2]" },
          { t: "Yes — continue haemorrhoid cream", ok: false, harm: 25, pit: "haem", why: "Inflamed mucosa with pus." },
          { t: "Anal fissure", ok: false, harm: 10, why: "There is no posterior midline tear." },
          { t: "Rectal cancer", ok: false, harm: 10, why: "Acute inflammatory picture after sex." }
        ] },
      { type: "choose", tag: "Cause", q: "Severe pain and pus. Cause group?", sec: "glance",
        teach: "Severe pain: think gonorrhoea, herpes, CMV or mpox. STI proctitis (gonorrhoea, chlamydia incl. LGV, herpes, syphilis, mpox) more common after receptive anal intercourse. Herpes: small discrete ulcers and vesicles.",
        options: [
          { t: "Sexually transmitted — gonorrhoea and chlamydia", ok: true, why: "Diplococci and positive NAAT.", ref: "Proctitis chapter [1]" },
          { t: "C. difficile", ok: false, harm: 10, why: "He had no recent antibiotics." },
          { t: "Radiation proctitis", ok: false, harm: 10, why: "He has had no pelvic radiotherapy." },
          { t: "Herpes", ok: false, harm: 10, why: "There are no vesicles or ulcers." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment?", sec: "drugs",
        teach: "Likely STI (anal-receptive): ceftriaxone 500 mg IM once + doxycycline 100 mg orally twice daily × 7 days; treat partners. Blood, ulcers or tenesmus with a positive chlamydia test: LGV, so doxycycline for 21 days. Both NEML.",
        options: [
          { t: "Ceftriaxone 500 mg IM once + doxycycline 100 mg twice daily for 7 days; 21 days if the chlamydia test is positive, because he bleeds (LGV)", ok: true, why: "The older 250 mg is too little for today's gonorrhoea.", ref: "CDC STI guideline 2021; Proctitis chapter [1]" },
          { t: "Ceftriaxone 5,000 mg IM once", ok: false, harm: 25, pit: "dose", why: "This is tenfold the 500 mg dose." },
          { t: "Doxycycline alone", ok: false, harm: 20, why: "Gonorrhoea needs ceftriaxone." },
          { t: "Ceftriaxone 500 mg orally", ok: false, harm: 25, pit: "dose", why: "Ceftriaxone is given IM, not orally." }
        ] },
      { type: "choose", tag: "Trace", multi: true, q: "Also — select all.", sec: "manage",
        teach: "Treat sexual partners and offer HIV and syphilis testing as in the STI page.",
        options: [
          { t: "Treat both partners", ok: true, why: "Partner treatment is listed.", ref: "Proctitis chapter [1] (Bhutan note)" },
          { t: "HIV and syphilis testing (repeat per window period)", ok: true, why: "Offer HIV and syphilis testing. STANDARD (not in chapter) for repeat testing." },
          { t: "Condom advice; abstain until treated", ok: true, why: "STANDARD (not in chapter): standard STI prevention advice." },
          { t: "Tell no one and don't test partners", ok: false, harm: 20, why: "Sexual partners need treatment." }
        ] },
      { type: "choose", tag: "Other", scene: "<p>A <b>55-year-old woman</b> treated with pelvic radiotherapy for cervical cancer has rectal bleeding.</p>", q: "Treatment?", sec: "populations",
        teach: "Radiation proctitis (bleeding): hydrocortisone foam or enema; sucralfate retention enema 2 g in 20 mL twice daily; refer for argon plasma coagulation or hyperbaric oxygen if persistent. Hydrocortisone rectal foam not on NEML. C. difficile: oral vancomycin or fidaxomicin 10 days.",
        options: [
          { t: "Sucralfate retention enema 2 g in 20 mL twice daily or steroid enema; refer if persistent", ok: true, why: "The chapter's radiation-proctitis plan.", ref: "Proctitis chapter [1]" },
          { t: "Ceftriaxone and doxycycline", ok: false, harm: 15, why: "Radiation proctitis is not an STI." },
          { t: "Sucralfate 20 g enema", ok: false, harm: 20, why: "This is tenfold the 2 g dose." },
          { t: "Ignore bleeding", ok: false, harm: 20, why: "Needs treatment and referral if persistent." }
        ] }
    ],
    debrief: `<ul><li><b>Tenesmus + mucus/pus + inflamed mucosa = proctitis</b>, not haemorrhoids.</li>
      <li>After receptive anal sex: swabs, syphilis, HIV; <b>ceftriaxone 500 mg IM + doxycycline 100 mg bd × 7 d (21 d if LGV)</b>.</li>
      <li>Treat partners.</li>
      <li>Radiation proctitis: sucralfate enema 2 g bd, steroid enema; C. difficile: oral vancomycin.</li></ul>`
  });

  /* ===================== 5. Cyclic vomiting ===================== */
  add({
    id: "cvs-girl-8-morning-episodes-bile-flag", chapter: "cyclical-vomiting", chapterTitle: "Cyclic vomiting syndrome",
    title: "Vomiting attacks every month — and today it's green", teaser: "An 8-year-old girl (24 kg) has had 6 identical early-morning vomiting attacks over a year, each lasting 2 days, and is completely well between them. Her mother has migraine. Today she is vomiting green fluid with a tender abdomen. The family blames spirits.", specialty: "Paediatrics", hue: 140, level: 3, diff: 5, band: 6,
    badge: "Green Is Never Cyclic", diagnosis: "Cyclic vomiting syndrome — today's bilious episode is a red flag (malrotation excluded)",
    patient: "Girl, 8, 24 kg", setting: "Paediatric ward, regional referral hospital",
    vitals: { HR: "128", "Cap refill": "3 s", Glucose: "4.2", Vomit: "green" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Bilious vomiting may be volvulus — bowel dies in hours." },
    objectives: [
      { t: "Pattern and red flags", stages: [3, 4] },
      { t: "Treat the episode", stages: [5, 6] },
      { t: "Prevent", stages: [7] }
    ],
    pitfalls: [
      { id: "bile", t: "Calling bilious vomiting cyclic vomiting." },
      { id: "dose", t: "Antiemetic dose error." }
    ],
    intro: "<p>An 8-year-old with <b>stereotyped monthly vomiting episodes</b>, well between, migraine family — today <b>bilious</b> with a tender abdomen.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pattern, triggers, between episodes, headache, fasting, bile", a: "<b>Each episode starts early morning with pallor and nausea, then 6–8 vomits/hour for 2 days; triggered by excitement and poor sleep; well between; no headaches or ataxia; never with fasting; today vomit is green — first time.</b>", k: "key", min: 1, why: "Stereotyped episodes, well between, triggers; bilious vomiting is a red flag.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Hydration, abdomen, neurology, fundi", a: "<b>Dry, cap refill 3 s; abdomen mildly tender, not distended; neurology normal; no papilloedema.</b>", k: "key", min: 1, why: "Abdominal signs and neurological signs are red flags.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Glucose, electrolytes; urgent upper GI contrast study", tier: 2, tat: 60, a: "<b>Glucose 4.2; Na 134, K 3.3, bicarbonate 18. Upper GI contrast: normal duodenojejunal flexure position — no malrotation.</b>", k: "key", why: "Bilious vomiting → urgent contrast study; electrolytes.", sec: "invest" }
      ] },
      { type: "choose", tag: "Red flag", q: "Green vomit today. What first?", sec: "ddx",
        teach: "Red flags: bilious vomiting, abdominal tenderness, haematemesis, neurological signs, fasting/illness triggers. Malrotation with intermittent volvulus: bilious vomiting — urgent contrast study. Targeted tests by red flags, not shotgun testing.",
        options: [
          { t: "Urgent upper GI contrast study to exclude malrotation/volvulus", ok: true, why: "The chapter's bilious-vomiting rule.", ref: "Cyclic vomiting chapter (NASPGHAN)" },
          { t: "Just another cyclic episode", ok: false, harm: 30, pit: "bile", why: "Bilious vomit is a red flag." },
          { t: "Shotgun testing of everything", ok: false, harm: 10, why: "Targeted testing by red flags." },
          { t: "Send home with ondansetron", ok: false, harm: 25, pit: "bile", why: "Volvulus must be excluded." }
        ] },
      { type: "choose", tag: "Pattern", q: "Contrast normal. The pattern fits?", sec: "glance",
        teach: "≥ 2 episodes of intense nausea/vomiting in 6 months; stereotyped; separated by weeks–months with return to baseline; not attributable to another condition. Migraine history common. Brain tumour: morning headache, ataxia, papilloedema. Metabolic: fasting/illness trigger, hypoglycaemia.",
        options: [
          { t: "Cyclic vomiting syndrome — stereotyped, well between, migraine family", ok: true, why: "Meets the listed features after evaluation.", ref: "Cyclic vomiting chapter" },
          { t: "Brain tumour", ok: false, harm: 10, why: "No headache, ataxia or papilloedema." },
          { t: "Urea cycle disorder", ok: false, harm: 10, why: "Not fasting-triggered; glucose normal." },
          { t: "Spirits — no medical cause", ok: false, harm: 15, why: "A diary helps recognise CVS." }
        ] },
      { type: "choose", tag: "Fluids", q: "Dehydrated, K 3.3. Fluids?", sec: "manage",
        teach: "IV fluids with dextrose (e.g. 10% dextrose + saline), correct electrolytes; sedation (e.g. midazolam/lorazepam) if severe (expert opinion). Quiet dark room, sleep.",
        options: [
          { t: "IV fluids with dextrose plus saline; correct potassium; quiet dark room", ok: true, why: "The chapter's episode care.", ref: "Cyclic vomiting chapter (expert opinion)" },
          { t: "Plain water by mouth only", ok: false, harm: 20, why: "She's vomiting and dehydrated." },
          { t: "Fluids without dextrose", ok: false, harm: 10, why: "Dextrose is part of the regimen." },
          { t: "No fluids", ok: false, harm: 25, why: "Cap refill 3 s shows dehydration." }
        ] },
      { type: "choose", tag: "Antiemetic", multi: true, q: "Ondansetron for 24 kg — select all correct.", sec: "drugs",
        teach: "Ondansetron 0.15 mg/kg (max 8 mg) per episode; early in the prodrome. NEML.",
        options: [
          { t: "0.15 mg/kg × 24 kg = 3.6 mg", ok: true, why: "0.15 × 24 = 3.6 mg, below the 8 mg max.", ref: "Cyclic vomiting chapter" },
          { t: "Give early in the prodrome next time", ok: true, why: "Early treatment works best.", ref: "Cyclic vomiting chapter (expert opinion)" },
          { t: "Never exceed 8 mg per dose", ok: true, why: "8 mg is the listed maximum.", ref: "Cyclic vomiting chapter" },
          { t: "36 mg", ok: false, harm: 30, pit: "dose", why: "This is tenfold the 3.6 mg dose." }
        ] },
      { type: "choose", tag: "Prevent", q: "6 episodes a year, each 2 days, with admissions. Prevention?", sec: "populations",
        teach: "Lifestyle: regular sleep and meals, avoid triggers. Drugs if ≥ every 4–6 weeks, > 2 days, or admissions: cyproheptadine (< 5 y), amitriptyline (≥ 5 y; ECG first), propranolol second line (avoid in asthma). Amitriptyline titrate to 1–1.5 mg/kg at night.",
        options: [
          { t: "Regular sleep and meals; amitriptyline at night (≥ 5 y) after an ECG", ok: true, why: "Admissions qualify; she's 8.", ref: "Cyclic vomiting chapter (NASPGHAN)" },
          { t: "Cyproheptadine as first choice at 8 years", ok: false, harm: 10, why: "Cyproheptadine is for under 5." },
          { t: "Amitriptyline without ECG", ok: false, harm: 20, why: "An ECG (QTc) is needed first." },
          { t: "Propranolol in a child with asthma", ok: false, harm: 25, why: "Avoid propranolol in asthma." }
        ] }
    ],
    debrief: `<ul><li>Stereotyped episodes, well between, migraine family = CVS — <b>after targeted exclusion</b>.</li>
      <li><b>Bilious vomiting → urgent contrast study (malrotation)</b>.</li>
      <li>Episode: dextrose-saline, electrolytes, dark room; ondansetron 0.15 mg/kg (max 8 mg).</li>
      <li>Prevent if frequent/long/admissions: amitriptyline ≥ 5 y (ECG), cyproheptadine &lt; 5 y.</li></ul>`
  });
})();
