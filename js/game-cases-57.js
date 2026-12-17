/* Clinical Quest cases, set 57 (17 Dec 2026, session f75a768b): District MO newborn-surgery cases (band 3) —
   Hirschsprung disease, anorectal malformation, diaphragmatic hernia, oesophageal atresia, gastroschisis.
   Stabilise-and-refer decisions at a district hospital. Every finding, threshold and dose is taken from the named chapter. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Hirschsprung disease ===================== */
  add({
    id: "hirschsprung-3day-boy", chapter: "hirschsprung-child", chapterTitle: "Hirschsprung disease — neonates and children",
    title: "No meconium by day three", teaser: "A 3-day-old boy hasn't passed meconium, his belly is tense and he's vomiting green. Your finger in his rectum releases an explosive gush. That gush is a diagnosis — and a warning.", specialty: "Paediatric surgery", hue: 30, level: 3, diff: 3, band: 3,
    badge: "Green Vomit Is Surgical", diagnosis: "Hirschsprung disease presenting as neonatal obstruction",
    patient: "Baby boy, 3 days, term, 3.1 kg", setting: "District hospital, Trashiyangtse",
    vitals: { HR: "162", RR: "50", Temp: "37.2 °C", "Abdominal girth": "38 cm" }, start: 45, target: 145,
    objectives: [
      { t: "Recognise Hirschsprung disease", stages: [3] },
      { t: "Decompress, keep nil by mouth and refer", stages: [4] },
      { t: "Recognise and treat enterocolitis", stages: [6] }
    ],
    pitfalls: [
      { id: "feed", t: "Continuing feeds with bilious vomiting." },
      { id: "laxative", t: "Calling it constipation." },
      { id: "miss-haec", t: "Missing enterocolitis." }
    ],
    intro: "<p>A 3-day-old term boy has <b>not passed meconium</b>, has a <b>tense swollen belly</b> and has started to <b>vomit green</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Meconium", a: "<b>None since birth.</b>", k: "key", why: "No meconium by 24 h in a term baby.", sec: "glance" },
        { t: "Vomit colour", a: "<b>Green (bilious).</b>", k: "key", why: "Bilious vomiting is surgical.", sec: "glance" },
        { t: "Family history", a: "Uncle had 'bowel surgery as a baby'.", k: "ok", why: "Familial in some.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Abdomen", a: "<b>Tense, distended.</b>", k: "key", why: "Functional obstruction.", sec: "presentation" },
        { t: "Rectal exam", a: "<b>Explosive gush of foul gas and stool; belly softens.</b>", k: "key", why: "Classic sign.", sec: "glance" },
        { t: "Anus position", a: "Normal.", k: "key", why: "Excludes anorectal malformation.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Abdominal X-ray", tier: 2, tat: 30, a: "<b>Dilated bowel loops.</b>", k: "key", why: "Distal obstruction.", sec: "presentation" },
        { t: "Rectal suction biopsy", tier: 3, tat: 4320, a: "At referral centre.", k: "ok", why: "Absent ganglion cells confirm.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "No meconium, distension, bilious vomiting, explosive rectal gush.", sec: "glance",
        teach: "Classic triad: no meconium by 24 hours in a term baby, a swollen abdomen and bilious vomiting; a finger or rectal tube releases an explosive gush. Diagnosis: rectal biopsy (no ganglion cells, calretinin negative).",
        options: [
          { t: "Suspected Hirschsprung disease — functional distal obstruction", ok: true, why: "Classic triad and explosive gush.", ref: "Merck" },
          { t: "Simple constipation — glycerin and feed", ok: false, harm: 25, pit: "laxative", why: "Bilious vomiting is never simple constipation." },
          { t: "Gastroenteritis", ok: false, harm: 20, why: "No meconium at all; obstruction." },
          { t: "Normal — some babies pass meconium late", ok: false, harm: 25, why: "No meconium by 24 h is abnormal." }
        ] },
      { type: "choose", tag: "Manage", q: "Now?", sec: "manage", heal: 15,
        teach: "ABC; nil by mouth; nasogastric tube; IV fluids; refer (Bhutan STG). Saline rectal washouts with a soft tube 1–3 times a day decompress the bowel in about 75%. Stoma if washouts fail, enterocolitis persists or perforation. Pull-through at a specialist centre.",
        options: [
          { t: "Nil by mouth, NG tube, IV fluids, saline rectal washouts, refer to paediatric surgeon", ok: true, why: "Decompress and refer for biopsy and surgery.", ref: "Bhutan STG; Merck" },
          { t: "Continue breastfeeding and observe", ok: false, harm: 30, pit: "feed", why: "Bilious vomiting — nil by mouth and NG tube." },
          { t: "Lactulose and discharge", ok: false, harm: 30, pit: "laxative", why: "This is a surgical condition." },
          { t: "Tap water enema 200 mL", ok: false, harm: 20, why: "Use small saline washouts with a soft tube." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does the bowel obstruct when nothing is blocking it?", sec: "patho",
        teach: "No ganglion cells in the distal bowel: the segment stays contracted with no peristalsis and the internal sphincter doesn't relax; stool and gas build up and the normal bowel above dilates.",
        options: [
          { t: "The last segment has no nerve cells and cannot relax", ok: true, why: "Functional obstruction explains the gush.", ref: "Merck" },
          { t: "A meconium plug always", ok: false, why: "Plugs are a mimic; this is aganglionosis." },
          { t: "A twisted bowel", ok: false, why: "That's volvulus — different." },
          { t: "Narrow anus", ok: false, why: "The anus is normal in this baby." }
        ] },
      { type: "choose", tag: "Week 3", scene: "<p><b>Three weeks later</b> (awaiting surgery): explosive foul diarrhoea, distension, fever 38.6 °C, lethargic.</p>", q: "Now?", sec: "manage",
        teach: "Hirschsprung-associated enterocolitis: explosive, foul diarrhoea, distension, fever, lethargy → admit, IV fluids, IV broad-spectrum antibiotics, washouts 2–3 times a day; stoma if it does not settle.",
        options: [
          { t: "Enterocolitis: admit, IV fluids, IV broad-spectrum antibiotics, washouts 2–3 times a day, urgent surgical contact", ok: true, why: "Enterocolitis kills if missed.", ref: "Merck" },
          { t: "Gastroenteritis — ORS at home", ok: false, harm: 30, pit: "miss-haec", why: "In Hirschsprung this is enterocolitis." },
          { t: "Stop washouts until the diarrhoea settles", ok: false, harm: 30, pit: "miss-haec", why: "Enterocolitis needs washouts 2–3 times a day." },
          { t: "Oral antibiotics and review in a week", ok: false, harm: 20, why: "Needs admission and IV treatment." }
        ] }
    ],
    debrief: `<ul><li><b>No meconium by 24 h + distension + bilious vomiting</b> — think Hirschsprung; explosive gush on rectal exam.</li>
      <li><b>NBM, NG tube, IV fluids, saline washouts,</b> refer; biopsy confirms.</li>
      <li><b>Enterocolitis:</b> foul explosive diarrhoea, fever, distension → admit, IV antibiotics, washouts.</li>
      <li><b>Pull-through</b> at a specialist centre.</li></ul>`
  });

  /* ===================== 2. Anorectal malformation ===================== */
  add({
    id: "arm-newborn-no-anus", chapter: "anorectal-child", chapterTitle: "Anorectal malformations (imperforate anus) — neonates and children",
    title: "No anal opening", teaser: "At the newborn check there is no anus. The family wants an operation today. The right answer is to wait 16–24 hours — and to look somewhere unexpected.", specialty: "Paediatric surgery", hue: 300, level: 3, diff: 3, band: 3,
    badge: "Wait, Look, Then Decide", diagnosis: "Anorectal malformation (boy, probable rectourinary fistula)",
    patient: "Baby boy, 2 hours old, term, 3 kg", setting: "District hospital, Bumthang",
    vitals: { HR: "140", RR: "46", Temp: "36.8 °C", SpO2: "97%" }, start: 55, target: 145,
    objectives: [
      { t: "Recognise the malformation and its first care", stages: [3] },
      { t: "Wait 16–24 hours and look for a fistula", stages: [4] },
      { t: "Screen for associated anomalies", stages: [6] }
    ],
    pitfalls: [
      { id: "feed", t: "Feeding before a decision." },
      { id: "early-decision", t: "Deciding before 16–24 hours." },
      { id: "no-screen", t: "Missing associated anomalies." }
    ],
    intro: "<p>At the newborn check of a term boy there is <b>no anal opening</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Antenatal scan", a: "Not done.", k: "ok", why: "Associated anomalies unknown.", sec: "presentation" },
        { t: "Meconium anywhere", a: "<b>None yet.</b>", k: "key", why: "Fistula signs appear later.", sec: "patho" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Perineum", a: "<b>No anus; no perineal fistula; flat bottom.</b>", k: "key", why: "Flat bottom suggests a high defect.", sec: "glance" },
        { t: "Pass a tube into the stomach", a: "<b>Passes easily.</b>", k: "key", why: "Excludes oesophageal atresia.", sec: "glance" },
        { t: "Spine, limbs, heart", a: "Normal on exam.", k: "ok", why: "VACTERL.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Urine inspection every few hours", tier: 1, tat: 5, a: "<b>At 20 hours: flecks of meconium in the urine.</b>", k: "key", why: "Rectourinary fistula.", sec: "presentation" },
        { t: "Renal ultrasound", tier: 2, tat: 30, a: "Arranged.", k: "key", why: "GU defects in about 50%.", sec: "glance" }
      ] },
      { type: "choose", tag: "First care", q: "No anus at 2 hours.", sec: "manage",
        teach: "Nasogastric tube, IV fluids and antibiotics, nil by mouth; the STG advises an NG tube and referral to the nearest higher centre. Check for associated anomalies that threaten life now (heart, oesophageal atresia, urinary obstruction).",
        options: [
          { t: "NG tube, IV fluids and antibiotics, nil by mouth; contact paediatric surgeon at JDWNRH", ok: true, why: "Prevents vomiting and aspiration.", ref: "Bhutan STG; Merck" },
          { t: "Feed normally while waiting", ok: false, harm: 25, pit: "feed", why: "Nil by mouth with an NG tube." },
          { t: "Make an opening with a needle", ok: false, harm: 35, why: "Never — surgical repair only." },
          { t: "Discharge and review at 1 week", ok: false, harm: 35, why: "Intestinal obstruction will follow." }
        ] },
      { type: "choose", tag: "Wait", q: "Family wants surgery now. Why wait 16–24 hours?", sec: "patho", heal: 15,
        teach: "Meconium needs 16–24 hours to appear through a fistula: only when the abdomen distends is pressure high enough to push meconium through a perineal or urinary fistula. Deciding earlier risks the wrong operation.",
        options: [
          { t: "Meconium needs 16–24 h to show a fistula, which decides the operation", ok: true, why: "Avoids the wrong first operation.", ref: "Merck" },
          { t: "It doesn't matter when", ok: false, harm: 20, pit: "early-decision", why: "Early decisions miss fistulas." },
          { t: "Operate now for the family", ok: false, harm: 25, pit: "early-decision", why: "Wait 16–24 h for clinical clues." },
          { t: "Wait for a week", ok: false, harm: 20, why: "Wait 16–24 hours, not a week." }
        ] },
      { type: "choose", tag: "20 hours", q: "Meconium in urine, flat bottom. Operation?", sec: "manage",
        teach: "Perineal fistula → anoplasty without colostomy. Urinary fistula, flat bottom, rectum more than 1 cm from skin on prone X-ray → divided colostomy first (descending, separate stomas), later PSARP.",
        options: [
          { t: "Divided descending colostomy first (urinary fistula), PSARP later — at the surgical centre", ok: true, why: "Urinary fistula needs diversion first.", ref: "Merck" },
          { t: "Simple anoplasty now", ok: false, harm: 25, why: "Anoplasty is only for a perineal fistula." },
          { t: "Loop transverse colostomy", ok: false, harm: 15, why: "Divided descending colostomy is preferred." },
          { t: "No surgery", ok: false, harm: 30, why: "He has no outlet for stool." }
        ] },
      { type: "choose", tag: "Screen", q: "What else must be checked?", sec: "glance",
        teach: "Renal and pelvic ultrasound (GU defects in about 50%), spine and sacrum, heart (echo), oesophagus (pass a tube) — VACTERL.",
        options: [
          { t: "Renal ultrasound, spine and sacrum, echo, and confirm the oesophagus is patent", ok: true, why: "Half have other anomalies.", ref: "Merck" },
          { t: "Nothing — the anus is the only problem", ok: false, harm: 20, pit: "no-screen", why: "Associated anomalies are common." },
          { t: "Only a chest X-ray", ok: false, harm: 15, pit: "no-screen", why: "Kidneys, spine and heart are needed." },
          { t: "Chromosome test before any care", ok: false, harm: 10, why: "Clinical screening first." }
        ] }
    ],
    debrief: `<ul><li><b>No anus:</b> NG tube, IV fluids and antibiotics, NBM; refer.</li>
      <li><b>Wait 16–24 h</b> and inspect perineum and urine for meconium.</li>
      <li><b>Perineal fistula → anoplasty;</b> urinary fistula/flat bottom → divided colostomy, PSARP later.</li>
      <li><b>Screen:</b> kidneys (~50%), spine, heart, oesophagus.</li></ul>`
  });

  /* ===================== 3. Congenital diaphragmatic hernia ===================== */
  add({
    id: "cdh-blue-at-birth", chapter: "cdh-child", chapterTitle: "Congenital diaphragmatic hernia — neonates",
    title: "Heart sounds on the right", teaser: "A term baby turns blue and breathless in the first minutes. Bag-and-mask isn't helping; it's making him worse. His abdomen is flat and the heart sounds are on the wrong side.", specialty: "Neonatology", hue: 210, level: 3, diff: 4, band: 3,
    badge: "No Bag-and-Mask", diagnosis: "Left congenital diaphragmatic hernia",
    patient: "Baby boy, term, 3 kg, minutes old", setting: "District hospital labour room, Gelephu",
    vitals: { HR: "100", SpO2: "62%", RR: "gasping", Temp: "36.6 °C" }, start: 30, target: 145,
    objectives: [
      { t: "Recognise CDH at birth", stages: [3] },
      { t: "Intubate, decompress the stomach and ventilate gently", stages: [4] },
      { t: "Accept modest saturations and support circulation", stages: [6] }
    ],
    pitfalls: [
      { id: "bag-mask", t: "Continuing bag-and-mask." },
      { id: "high-pressure", t: "High ventilation pressures." },
      { id: "dose-error", t: "Fluid errors." }
    ],
    intro: "<p>A term baby becomes <b>blue and breathless in the first minutes</b>. Bag-and-mask is not helping; he is getting worse.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Antenatal scan", a: "None.", k: "ok", why: "Most are found antenatally where scans are done.", sec: "presentation" },
        { t: "Response to bag-mask", a: "<b>Worse with each breath.</b>", k: "key", why: "Air is filling bowel in the chest.", sec: "patho" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Abdomen", a: "<b>Flat (scaphoid).</b>", k: "key", why: "Gut is in the chest.", sec: "glance" },
        { t: "Heart sounds", a: "<b>Loudest on the right.</b>", k: "key", why: "Mediastinal shift.", sec: "glance" },
        { t: "Left chest", a: "<b>No breath sounds; bowel sounds heard.</b>", k: "key", why: "Left CDH.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Chest X-ray (after stabilisation)", tier: 2, tat: 30, a: "<b>Bowel loops in the left chest; tube tip in chest.</b>", k: "key", why: "Confirms.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Blue from birth, scaphoid abdomen, heart on the right, no left breath sounds.", sec: "glance",
        teach: "CDH: breathing difficulty from birth, scaphoid abdomen, heart sounds displaced to the right, bowel sounds and absent breath sounds on one side. Small lungs and high pulmonary pressure.",
        options: [
          { t: "Left congenital diaphragmatic hernia", ok: true, why: "These are the classic signs of CDH.", ref: "Merck; CDH EURO" },
          { t: "Pneumothorax — needle the left chest", ok: false, harm: 30, why: "Bowel sounds in the chest and a flat abdomen mean CDH." },
          { t: "Cyanotic heart disease", ok: false, harm: 15, why: "Scaphoid abdomen and bowel sounds in chest." },
          { t: "Birth asphyxia only", ok: false, harm: 15, why: "The signs point to CDH, not asphyxia." }
        ] },
      { type: "choose", tag: "Act", q: "Do at once?", sec: "manage", heal: 20,
        teach: "Stop bag-and-mask (it blows air into the gut in the chest); intubate immediately; oro/nasogastric tube on suction; peak pressure ideally ≤ 25 cmH₂O; start below FiO₂ 1.0; no routine surfactant.",
        options: [
          { t: "Stop bag-mask, intubate, large NG/OG tube on suction, gentle ventilation (peak ≤ 25 cmH₂O)", ok: true, why: "Keeps gut deflated and protects small lungs.", ref: "CDH EURO 2015" },
          { t: "Keep bagging harder", ok: false, harm: 35, pit: "bag-mask", why: "Bagging inflates bowel in the chest." },
          { t: "Ventilate at peak 40 cmH₂O", ok: false, harm: 25, pit: "high-pressure", why: "Damages hypoplastic lungs; ≤ 25." },
          { t: "Give surfactant routinely", ok: false, harm: 10, why: "Surfactant is not given routinely." }
        ] },
      { type: "choose", tag: "Why?", q: "Why is the baby so hard to oxygenate?", sec: "patho",
        teach: "Gut in the chest compresses the developing lungs: both lungs are hypoplastic with abnormal vessels → pulmonary hypertension. Bag-mask fills the gut in the chest with air.",
        options: [
          { t: "Both lungs are small with abnormal vessels and high pulmonary pressure", ok: true, why: "Explains gentle ventilation and accepted targets.", ref: "Chapter" },
          { t: "Only the left lung is affected", ok: false, why: "Both lungs are hypoplastic." },
          { t: "Blocked airway", ok: false, why: "Lung hypoplasia and pulmonary hypertension." },
          { t: "Low haemoglobin", ok: false, why: "Her lungs, not her blood, are the problem." }
        ] },
      { type: "choose", tag: "Targets", q: "Intubated. Preductal SpO₂ 86%, mean BP low, poor perfusion. 3 kg.", sec: "manage",
        teach: "Targets: preductal SpO₂ 80–95%, postductal above 70%; PaCO₂ 50–70 mmHg acceptable. Hypotension/poor perfusion: 0.9% saline 10–20 mL/kg (30–60 mL), up to twice; then inotropes; hydrocortisone if they fail. Surgery is not an emergency — after stabilisation, at a specialist centre.",
        options: [
          { t: "Accept preductal 86%; saline 30–60 mL (10–20 mL/kg) for poor perfusion; arrange NICU/surgical transfer", ok: true, why: "Targets are modest; surgery waits for stability.", ref: "CDH EURO 2015" },
          { t: "Raise pressures to get SpO₂ 100%", ok: false, harm: 25, pit: "high-pressure", why: "Accept 80–95%; avoid lung injury." },
          { t: "Saline 600 mL", ok: false, harm: 35, pit: "dose-error", why: "Tenfold+ — 10–20 mL/kg is 30–60 mL." },
          { t: "Emergency surgery tonight", ok: false, harm: 20, why: "Repair after stabilisation." }
        ] }
    ],
    debrief: `<ul><li><b>CDH:</b> blue from birth, scaphoid abdomen, heart on right, absent breath sounds one side.</li>
      <li><b>No bag-mask;</b> intubate; NG/OG on suction; peak ≤ 25 cmH₂O.</li>
      <li><b>Accept</b> preductal SpO₂ 80–95%, PaCO₂ 50–70.</li>
      <li><b>Saline 10–20 mL/kg</b> for poor perfusion; surgery after stabilisation.</li></ul>`
  });

  /* ===================== 4. Oesophageal atresia ===================== */
  add({
    id: "ea-bubbles-baby", chapter: "oesophageal-atresia-child", chapterTitle: "Oesophageal atresia and tracheo-oesophageal fistula — neonates",
    title: "Blowing bubbles", teaser: "A term baby born after polyhydramnios keeps blowing frothy bubbles and has choked twice at the breast. One firm tube tells you the answer — if you use the right kind.", specialty: "Paediatric surgery", hue: 180, level: 3, diff: 3, band: 3,
    badge: "Pass a Firm Tube", diagnosis: "Oesophageal atresia with distal tracheo-oesophageal fistula",
    patient: "Baby girl, term, 2.9 kg, 6 hours old", setting: "District hospital, Samtse",
    vitals: { HR: "152", RR: "58", SpO2: "91%", Temp: "36.7 °C" }, start: 45, target: 145,
    objectives: [
      { t: "Recognise oesophageal atresia and confirm with a tube", stages: [3] },
      { t: "Protect the lungs before and during transfer", stages: [4] },
      { t: "Screen for VACTERL", stages: [6] }
    ],
    pitfalls: [
      { id: "feed", t: "Trying another feed." },
      { id: "soft-tube", t: "Using a soft tube that coils falsely." },
      { id: "no-suction", t: "No pouch suction during transfer." }
    ],
    intro: "<p>A term baby born after <b>polyhydramnios</b> keeps <b>blowing frothy bubbles</b> and had <b>two choking spells</b> with breastfeeding.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pregnancy", a: "<b>Polyhydramnios on scan.</b>", k: "key", why: "Fetus could not swallow.", sec: "glance" },
        { t: "Feeds", a: "<b>Choking, coughing, turning blue.</b>", k: "key", why: "Overflow into the larynx.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Mouth", a: "<b>Frothy saliva.</b>", k: "key", why: "Saliva can't go down.", sec: "glance" },
        { t: "Abdomen", a: "<b>Distended.</b>", k: "key", why: "Distal fistula fills the stomach with air.", sec: "glance" },
        { t: "Anus, limbs, spine", a: "Normal.", k: "ok", why: "VACTERL.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Firm radio-opaque tube + X-ray", tier: 2, tat: 30, a: "<b>Tube stops at 10 cm, coiled in the upper pouch; gas in the stomach.</b>", k: "key", why: "EA with distal fistula.", sec: "glance" },
        { t: "Echo (referral)", tier: 3, tat: 1440, a: "Arranged.", k: "ok", why: "Heart defects with VACTERL.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Bubbles, choking, firm tube coiled in the upper pouch, gas in stomach.", sec: "glance",
        teach: "A firm radio-opaque tube cannot be passed into the stomach; X-ray shows it coiled in the upper pouch. Gas in the stomach means a distal fistula (commonest type).",
        options: [
          { t: "Oesophageal atresia with distal tracheo-oesophageal fistula", ok: true, why: "Coiled tube plus gastric gas.", ref: "Merck" },
          { t: "Normal mucus — try feeding again", ok: false, harm: 30, pit: "feed", why: "Every feed is aspirated into the lungs." },
          { t: "Pneumonia only", ok: false, harm: 15, why: "Aspiration is secondary to atresia." },
          { t: "Use a soft feeding tube to recheck", ok: false, harm: 15, pit: "soft-tube", why: "Soft tubes coil and mislead; use a firm tube." }
        ] },
      { type: "choose", tag: "Protect", q: "Before transfer to JDWNRH?", sec: "manage", heal: 15,
        teach: "Keep warm; nil by mouth; IV fluids; continuous suction of the upper pouch with a tube in the pouch; head up; avoid bag-mask if possible; treat aspiration pneumonia; transfer.",
        options: [
          { t: "Nil by mouth, warm, continuous upper-pouch suction, head up, IV fluids, treat aspiration, transfer", ok: true, why: "Keeps saliva out of the lungs.", ref: "Bhutan STG; Merck" },
          { t: "Small spoon feeds during the journey", ok: false, harm: 30, pit: "feed", why: "She must stay nil by mouth." },
          { t: "Transfer flat without suction", ok: false, harm: 25, pit: "no-suction", why: "Saliva will be aspirated." },
          { t: "Repeated bag-mask ventilation", ok: false, harm: 15, why: "Inflates stomach via the fistula." }
        ] },
      { type: "choose", tag: "Why?", q: "Why is her abdomen distended?", sec: "patho",
        teach: "With a distal fistula, air passes from the trachea into the stomach; acid can reflux into the lungs.",
        options: [
          { t: "Air flows from the trachea into the stomach through the fistula", ok: true, why: "Explains distension and aspiration risk.", ref: "Merck" },
          { t: "Bowel obstruction", ok: false, why: "Air through the fistula, not obstruction." },
          { t: "Swallowed milk", ok: false, why: "She can't swallow into the stomach." },
          { t: "Ascites", ok: false, why: "Air through the fistula, not fluid." }
        ] },
      { type: "choose", tag: "Screen", q: "What else to look for?", sec: "glance",
        teach: "VACTERL (about 20%) and CHARGE: echocardiogram, renal ultrasound, check the anus, spine and limbs.",
        options: [
          { t: "Echo, renal ultrasound, anus, spine and limbs (VACTERL)", ok: true, why: "About 20% have associated anomalies.", ref: "Merck" },
          { t: "No further checks", ok: false, harm: 20, why: "Associated anomalies are common." },
          { t: "Only a hearing test", ok: false, harm: 10, why: "Heart, kidneys, anus first." },
          { t: "Brain MRI only", ok: false, harm: 10, why: "The VACTERL screen comes first." }
        ] }
    ],
    debrief: `<ul><li><b>Polyhydramnios + frothy saliva + choking</b> → oesophageal atresia.</li>
      <li><b>Firm radio-opaque tube</b> coils in the pouch; gastric gas = distal fistula.</li>
      <li><b>NBM, warm, continuous pouch suction, head up,</b> IV fluids; transfer.</li>
      <li><b>Screen VACTERL:</b> echo, kidneys, anus, spine, limbs.</li></ul>`
  });

  /* ===================== 5. Gastroschisis ===================== */
  add({
    id: "gastroschisis-teen-mother", chapter: "abdominal-wall-child", chapterTitle: "Abdominal wall defects — gastroschisis, omphalocele and umbilical hernia",
    title: "Bowel outside the belly", teaser: "A teenage mother with no antenatal scan delivers a baby with red, swollen loops of bowel outside the abdomen beside the cord. The next few minutes decide whether that bowel survives the journey.", specialty: "Paediatric surgery", hue: 0, level: 3, diff: 3, band: 3,
    badge: "Wrap, Warm, Fluids, Refer", diagnosis: "Gastroschisis",
    patient: "Baby boy, 37 weeks, 2.4 kg, minutes old", setting: "District hospital, Dagana",
    vitals: { HR: "158", RR: "50", Temp: "36.2 °C", SpO2: "96%" }, start: 40, target: 145,
    objectives: [
      { t: "Tell gastroschisis from omphalocele", stages: [3] },
      { t: "Cover, warm, decompress, fluids, antibiotics", stages: [4] },
      { t: "Protect bowel blood supply on transfer", stages: [6] }
    ],
    pitfalls: [
      { id: "dry-bowel", t: "Leaving bowel exposed or dry." },
      { id: "push-back", t: "Pushing bowel back in." },
      { id: "low-fluids", t: "Too little fluid." }
    ],
    intro: "<p>A teenage first-time mother delivers with <b>no antenatal scan</b>. The baby has <b>red, swollen loops of bowel outside the abdomen, to the right of the cord</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Antenatal care", a: "<b>No scan — nobody planned delivery at a surgical centre.</b>", k: "key", why: "Over 90% are seen on scan and delivered where surgeons are.", sec: "glance" },
        { t: "Maternal age", a: "17.", k: "ok", why: "Recorded; it doesn't change first care.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Defect", a: "<b>Uncovered swollen bowel beside a normal cord, right side; no sac.</b>", k: "key", why: "Gastroschisis.", sec: "presentation" },
        { t: "Bowel colour", a: "<b>Pink, no dusky segments.</b>", k: "key", why: "Check blood supply often.", sec: "manage" },
        { t: "Temperature", a: "<b>36.2 °C and falling.</b>", k: "key", why: "Heat loss from exposed bowel.", sec: "patho" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Glucose", tier: 1, tat: 2, a: "<b>52 mg/dL.</b>", k: "key", why: "Baseline.", sec: "manage" },
        { t: "Abdominal ultrasound", tier: 2, tat: 30, a: "Not needed now.", k: "low", why: "Don't delay cover and transfer.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Uncovered bowel right of a normal cord, no sac.", sec: "glance",
        teach: "Gastroschisis: uncovered, swollen bowel through a hole beside a normal cord (usually right). Omphalocele: organs in a thin sac at the cord base, often with other anomalies.",
        options: [
          { t: "Gastroschisis", ok: true, why: "No sac, beside a normal cord.", ref: "Merck" },
          { t: "Omphalocele", ok: false, harm: 5, why: "Omphalocele has a sac at the cord base." },
          { t: "Umbilical hernia", ok: false, harm: 10, why: "Skin-covered; not exposed bowel." },
          { t: "Cord prolapse", ok: false, harm: 10, why: "This is bowel, not the cord." }
        ] },
      { type: "choose", tag: "Now", q: "2.4 kg. First minutes?", sec: "manage", heal: 15,
        teach: "Cover the bowel with a sterile, moist, non-adherent dressing and plastic wrap (or bowel bag); radiant warmer, hat; NG tube; IV fluids — losses often 1.5–2 times normal maintenance; IV ampicillin + gentamicin; watch bowel colour, perfusion and urine; refer to NICU + paediatric surgery.",
        options: [
          { t: "Moist sterile cover + plastic wrap, warmer and hat, NG tube, IV fluids at 1.5–2× maintenance, ampicillin + gentamicin, refer", ok: true, why: "Stops heat, water loss and infection.", ref: "Bhutan STG; Merck" },
          { t: "Leave the bowel open to air", ok: false, harm: 30, pit: "dry-bowel", why: "Rapid heat and water loss." },
          { t: "Push the bowel back in and bandage", ok: false, harm: 35, pit: "push-back", why: "Ischaemia; reduction is surgical." },
          { t: "Standard maintenance fluids only", ok: false, harm: 15, pit: "low-fluids", why: "Losses need 1.5–2 times maintenance." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do these babies get cold and dry so fast?", sec: "patho",
        teach: "Exposed bowel is a large wet surface: water and heat are lost fast — dehydration and hypothermia; infection; bowel swelling.",
        options: [
          { t: "Exposed wet bowel loses heat and water rapidly", ok: true, why: "Explains wrapping and extra fluids.", ref: "Chapter" },
          { t: "Small babies always get cold", ok: false, why: "The exposed bowel is the main loss." },
          { t: "Infection only", ok: false, why: "Heat and water loss first." },
          { t: "Anaemia", ok: false, why: "The exposed bowel surface is the cause." }
        ] },
      { type: "choose", tag: "Transfer", q: "During transfer the bowel turns dusky.", sec: "manage",
        teach: "Support the bowel so the mesentery doesn't kink; side-lying is common; look at the bowel often — a dusky segment may need the defect enlarged by the surgeon.",
        options: [
          { t: "Reposition baby and bowel so the mesentery isn't kinked; call the surgeon urgently", ok: true, why: "Kinking at a small defect causes ischaemia.", ref: "Chapter" },
          { t: "Tighten the wrap", ok: false, harm: 25, why: "Squeezing worsens ischaemia." },
          { t: "Ignore — colour changes are normal", ok: false, harm: 25, why: "Dusky bowel is ischaemic." },
          { t: "Push the bowel back", ok: false, harm: 30, pit: "push-back", why: "Never reduce bowel yourself." }
        ] }
    ],
    debrief: `<ul><li><b>Gastroschisis:</b> uncovered bowel beside a normal cord; omphalocele has a sac.</li>
      <li><b>Moist sterile cover + plastic wrap,</b> warmth, NG tube.</li>
      <li><b>IV fluids 1.5–2× maintenance,</b> ampicillin + gentamicin.</li>
      <li><b>Support the bowel</b>, watch colour; refer to NICU + surgery.</li></ul>`
  });
})();
