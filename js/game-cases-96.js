/* Clinical Quest cases, set 96 (17 Dec 2026, session 4df039a6): DISTRICT MEDICAL OFFICER band 3, set C.
   An older woman with rib fractures, a drowsy toddler with low glucose, a teenager with acute dystonia after haloperidol,
   acute rheumatic fever in a boy, and a pregnant woman who stopped her epilepsy tablets.
   Every threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Rib fractures in an older woman ===================== */
  add({
    id: "ribfx-elderly-bumthang", chapter: "rib-fractures", chapterTitle: "Rib fractures and flail chest",
    title: "She slipped on the ice", teaser: "A 75-year-old slipped on an icy path and has three broken ribs. She wants to go home. Her SpO₂ is 93%. What kills older people with rib fractures?", specialty: "Emergency medicine", hue: 210, level: 2, diff: 3, band: 3,
    badge: "Breathe, Cough, Admit", diagnosis: "Multiple rib fractures in an older adult",
    patient: "Woman, 75 years, 50 kg", setting: "District hospital, Bumthang",
    vitals: { Pulse: "96", BP: "138/80", RR: "22", SpO2: "93%" }, start: 55, target: 40,
    decay: { grace: 35, every: 5, drop: 3, why: "Shallow, painful breathing leads to pneumonia." },
    objectives: [
      { t: "Admit, give enough analgesia and never strap", stages: [3, 4, 5] },
      { t: "Use nerve blocks safely and get her breathing deeply", stages: [6, 7, 8] },
      { t: "Recognise flail chest, abuse in children and hidden organ injury", stages: [9, 10, 11] }
    ],
    pitfalls: [
      { id: "send-home", t: "Sending an older patient with rib fractures home." },
      { id: "strap", t: "Strapping the chest." },
      { id: "underdose", t: "Under-dosing analgesia so she cannot cough." },
      { id: "dose-error", t: "A tenfold dose error." }
    ],
    intro: "<p>A <b>75-year-old woman (50 kg)</b> slipped on an icy path and fell against a stone step. She has <b>pain on breathing</b> and wants to go home.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mechanism and where it hurts", a: "Fell on her right side; pain on breathing and coughing.", k: "key", min: 1, why: "Pain on breathing after a fall suggests rib fractures.", sec: "presentation" },
        { t: "Lung or heart disease, anticoagulants, kidney disease", a: "Mild COPD; no blood thinners; kidneys normal.", k: "key", min: 1, why: "COPD lowers reserve; anticoagulants raise haemothorax risk.", sec: "populations" },
        { t: "Who is at home", a: "Lives with her grandson.", k: "ok", min: 1, why: "Support at home matters but does not change the need to admit.", sec: "populations" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Chest wall", a: "<b>Point tenderness over right ribs 6–8</b>; no paradoxical movement.", k: "key", min: 1, why: "Paradoxical movement would mean a flail segment.", sec: "presentation" },
        { t: "Breath sounds and SpO₂", a: "Equal breath sounds; <b>SpO₂ 93%</b>; shallow breathing.", k: "key", min: 1, why: "Reduced breath sounds would suggest pneumothorax or haemothorax.", sec: "presentation" },
        { t: "Abdomen", a: "Soft, not tender.", k: "ok", min: 1, why: "Lower rib fractures can injure the liver, spleen or kidney.", sec: "overview" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Chest X-ray", tier: 2, tat: 30, a: "<b>Fractures of right ribs 6–8</b>; no pneumothorax or haemothorax.", k: "key", why: "The X-ray looks for pneumothorax and haemothorax; it misses many rib fractures.", sec: "invest" },
        { t: "eFAST", tier: 2, tat: 10, a: "No pneumothorax or free fluid.", k: "ok", why: "Ultrasound finds pneumothorax, haemothorax and abdominal fluid.", sec: "invest" }
      ] },
      { type: "choose", tag: "Admit?", q: "She asks to go home. What do you advise?", sec: "glance",
        teach: "Older adults with multiple rib fractures have up to 20% mortality, mostly from pneumonia: admit them. Low reserve (COPD, heart failure) also means admission.",
        options: [
          { t: "Admit: older adults with multiple rib fractures have up to 20% mortality", ok: true, why: "Pneumonia after rib fractures kills older patients; admission allows analgesia and physiotherapy.", ref: "Merck" },
          { t: "Home with paracetamol", ok: false, harm: 25, pit: "send-home", why: "Sending an older patient home risks death from pneumonia." },
          { t: "Home if her grandson can watch her", ok: false, harm: 20, pit: "send-home", why: "Age, three fractures, COPD and SpO₂ 93% mean admission." },
          { t: "Refer for surgery", ok: false, harm: 10, why: "Simple rib fractures are treated with analgesia and physiotherapy." }
        ] },
      { type: "choose", tag: "Analgesia", q: "Which analgesia plan?", sec: "drugs",
        teach: "Regular multimodal analgesia: paracetamol 1 g four times daily, plus ibuprofen 400 mg three times daily if no contraindication (avoid in kidney disease or the older frail), plus tramadol 50–100 mg 6-hourly or morphine 2.5–5 mg titrated. Enough to cough and breathe deeply.",
        options: [
          { t: "Regular paracetamol 1 g QDS plus titrated morphine 2.5–5 mg (or tramadol), avoiding ibuprofen as she is frail", ok: true, why: "Regular multimodal analgesia lets her cough; ibuprofen is avoided in the frail elderly.", ref: "Chapter (expert opinion)" },
          { t: "Paracetamol only when needed", ok: false, harm: 20, pit: "underdose", why: "Under-dosing leaves her unable to cough." },
          { t: "Morphine 25–50 mg", ok: false, harm: 30, pit: "dose-error", why: "That is ten times the titrated dose and would stop her breathing." },
          { t: "No analgesia, so pain shows if she worsens", ok: false, harm: 25, pit: "underdose", why: "Pain stops deep breathing and coughing, causing pneumonia." }
        ] },
      { type: "choose", tag: "Strapping", q: "Her grandson asks you to strap her chest tightly.", sec: "pearls",
        teach: "Never strap the chest: it stops deep breathing and causes pneumonia.",
        options: [
          { t: "No strapping: it causes pneumonia", ok: true, why: "Strapping restricts breathing and coughing.", ref: "Merck" },
          { t: "Strap it tightly for comfort", ok: false, harm: 20, pit: "strap", why: "Strapping causes pneumonia." },
          { t: "Strap it at night only", ok: false, harm: 15, pit: "strap", why: "Strapping is never used, day or night." },
          { t: "Bind with a cloth belt", ok: false, harm: 15, pit: "strap", why: "Any binding restricts breathing." }
        ] },
      { type: "choose", tag: "Block", q: "Next day she still cannot cough despite regular analgesia.", sec: "manage",
        teach: "If the patient cannot cough despite analgesia, use an intercostal nerve block with bupivacaine, or an epidural.",
        options: [
          { t: "Intercostal nerve block with bupivacaine", ok: true, why: "A block gives strong local relief so she can cough.", ref: "Merck" },
          { t: "Accept that she cannot cough", ok: false, harm: 20, why: "An ineffective cough leads to pneumonia." },
          { t: "Double the morphine every hour", ok: false, harm: 25, why: "Escalating morphine risks respiratory depression; a block is safer." },
          { t: "Strap the chest after all", ok: false, harm: 20, pit: "strap", why: "Strapping causes pneumonia." }
        ] },
      { type: "choose", tag: "Max dose", q: "Bupivacaine maximum is 2 mg/kg. She weighs 50 kg.", sec: "drugs",
        teach: "Bupivacaine 0.25–0.5%, 3–5 mL per level, maximum 2 mg/kg and never above 150 mg, all levels together (50 kg = 100 mg).",
        options: [
          { t: "100 mg in total", ok: true, why: "2 mg/kg × 50 kg = 100 mg.", ref: "Chapter (expert opinion)" },
          { t: "1,000 mg", ok: false, harm: 35, pit: "dose-error", why: "That is ten times the maximum and can cause fatal toxicity." },
          { t: "10 mg", ok: false, harm: 10, why: "That is a tenth of the maximum and too little for three levels." },
          { t: "No maximum", ok: false, harm: 30, why: "Local anaesthetics are toxic above the maximum dose." }
        ] },
      { type: "choose", tag: "Physio", multi: true, q: "What else helps her lungs? Select all that apply.", sec: "manage",
        teach: "Deep breathing, incentive spirometry, coughing with a pillow splint, and early mobilisation.",
        options: [
          { t: "Deep breathing and incentive spirometry", ok: true, why: "Deep breaths keep the lung bases open.", ref: "Merck" },
          { t: "Cough while hugging a pillow", ok: true, why: "A pillow splint makes coughing less painful." },
          { t: "Early mobilisation", ok: true, why: "Moving helps breathing and prevents pneumonia." },
          { t: "Strict bed rest lying flat", ok: false, harm: 15, why: "Lying flat and still worsens breathing." }
        ] },
      { type: "choose", tag: "Flail", q: "A motorcyclist has a segment of chest wall moving inwards as he breathes in.", sec: "scenarios",
        teach: "Flail chest (2 or more fractures in 2 or more adjacent ribs, with paradoxical movement): oxygen, strong analgesia and ventilatory support in ICU; surgical fixation in selected cases.",
        options: [
          { t: "Flail chest: oxygen, strong analgesia, and ICU for ventilatory support", ok: true, why: "A flail segment with lung contusion needs ventilatory support.", ref: "Merck" },
          { t: "Strap the flail segment", ok: false, harm: 25, pit: "strap", why: "Strapping is never used, even for a flail segment." },
          { t: "Home with analgesia", ok: false, harm: 35, why: "Flail chest is life-threatening." },
          { t: "Paracetamol and observe on the ward", ok: false, harm: 25, why: "He needs strong analgesia and ICU." }
        ] },
      { type: "choose", tag: "Child", q: "A 2-year-old has rib fractures and no clear history of injury.", sec: "populations",
        teach: "Children's ribs are flexible: rib fractures imply high energy or abuse. Consider abuse when there is no clear mechanism.",
        options: [
          { t: "Consider abuse: rib fractures without a clear mechanism need safeguarding", ok: true, why: "Flexible ribs break only with great force.", ref: "Chapter; child abuse chapter" },
          { t: "Children's ribs break easily: reassure", ok: false, harm: 25, why: "Children's ribs are flexible and break only with high energy." },
          { t: "Strap the chest and send home", ok: false, harm: 25, why: "Strapping is wrong, and safeguarding is needed." },
          { t: "Rickets for certain", ok: false, harm: 10, why: "Bone disease is checked, but abuse must be considered." }
        ] },
      { type: "choose", tag: "Lower ribs", q: "A man has fractures of left ribs 10 and 11 and a pulse of 118.", sec: "overview",
        teach: "Lower rib fractures (9–12) can injure the liver, spleen or kidney; first and second rib fractures mean high energy with vascular or plexus injury.",
        options: [
          { t: "Look for splenic and kidney injury: eFAST, urine for blood, and resuscitate", ok: true, why: "Left lower rib fractures with tachycardia suggest a splenic bleed.", ref: "Chapter (expert opinion)" },
          { t: "Analgesia only", ok: false, harm: 25, why: "Tachycardia with lower rib fractures may be internal bleeding." },
          { t: "Strap and discharge", ok: false, harm: 30, why: "He may be bleeding internally." },
          { t: "A brachial plexus injury", ok: false, harm: 10, why: "That goes with first and second rib fractures." }
        ] }
    ],
    debrief: "<ul><li>Check for pneumothorax, haemothorax, flail and abdominal injury.</li><li>Older adults with multiple fractures: admit (up to 20% mortality).</li><li>Regular paracetamol 1 g QDS ± ibuprofen (not in the frail) ± titrated morphine; intercostal block with bupivacaine (max 2 mg/kg, never above 150 mg, all levels together).</li><li>Never strap; deep breathing, spirometry, pillow cough, mobilise.</li><li>Flail: oxygen, analgesia, ICU. Children: think abuse. Lower ribs: liver, spleen, kidney.</li></ul>"
  });

  /* ===================== 2. Hypoglycaemia in a toddler ===================== */
  add({
    id: "hypo-toddler-vomiting", chapter: "hypo-child", chapterTitle: "Hypoglycaemia — Children & Newborns",
    title: "Two days without food", teaser: "A 2-year-old has vomited for two days and eaten nothing. Now he is drowsy and hard to wake. The glucometer reads 2.2. What dextrose, how much, and what next?", specialty: "Paediatrics", hue: 45, level: 2, diff: 3, band: 3,
    badge: "Ten Percent Only", diagnosis: "Ketotic hypoglycaemia from a fasting illness",
    patient: "Boy, 2 years, 11 kg", setting: "District hospital emergency room",
    vitals: { Pulse: "138", RR: "28", Temp: "37.6 °C", Weight: "11 kg" }, start: 50, target: 12,
    decay: { grace: 7, every: 3, drop: 4, why: "Low glucose injures the brain with every minute." },
    objectives: [
      { t: "Recognise hypoglycaemia and correct it with the right dextrose", stages: [3, 4, 5] },
      { t: "Treat without IV access and manage newborns", stages: [6, 7, 8] },
      { t: "Investigate recurrence and treat diabetic hypoglycaemia", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "fifty-percent", t: "50% dextrose in children." },
      { id: "no-infusion", t: "A bolus without a follow-on glucose infusion." },
      { id: "dose-error", t: "A tenfold dose error." }
    ],
    intro: "<p>A <b>2-year-old boy (11 kg)</b> has vomited for <b>2 days and eaten nothing</b>. He is now <b>drowsy and hard to wake</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Food and fluid over 2 days", a: "<b>Nothing kept down for 2 days.</b>", k: "key", min: 1, why: "Fasting with illness quickly causes hypoglycaemia in children.", sec: "overview" },
        { t: "Diabetes, medicines at home", a: "No diabetes; no medicines in reach.", k: "ok", min: 1, why: "Insulin, alcohol or salicylates can cause hypoglycaemia.", sec: "overview" },
        { t: "Travel to malaria areas", a: "None.", k: "ok", min: 1, why: "Severe malaria causes hypoglycaemia.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Alertness and colour", a: "<b>Drowsy, pale, sweaty.</b>", k: "key", min: 1, why: "Drowsiness and sweating are features of hypoglycaemia.", sec: "presentation" },
        { t: "Fontanelle, neck, rash", a: "No neck stiffness, no rash.", k: "ok", min: 1, why: "Sepsis or meningitis can coexist and must be treated too.", sec: "ddx" }
      ] },
      { type: "tests", q: "Bedside tests.", items: [
        { t: "Capillary glucose", tier: 1, tat: 2, a: "<b>2.2 mmol/L.</b>", k: "key", why: "Check glucose in every drowsy child.", sec: "invest" },
        { t: "Urine or blood ketones", tier: 1, tat: 5, a: "<b>High.</b>", k: "ok", why: "High ketones fit fasting (ketotic) hypoglycaemia.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Threshold", q: "Glucose 2.2 mmol/L in a 2-year-old. Is this hypoglycaemia?", sec: "glance",
        teach: "Hypoglycaemia in children: under 3 mmol/L (54 mg/dL) (WHO ETAT uses under 2.5; under 3 in SAM); in newborns, under 2.6 mmol/L is a common local threshold.",
        options: [
          { t: "Yes: under 3 mmol/L in a child, with drowsiness", ok: true, why: "2.2 is below the child threshold, and he is symptomatic.", ref: "Chapter" },
          { t: "No: hypoglycaemia is under 1 mmol/L", ok: false, harm: 30, why: "The child threshold is under 3 mmol/L." },
          { t: "Only if he has diabetes", ok: false, harm: 25, why: "Fasting illness causes hypoglycaemia in children without diabetes." },
          { t: "Recheck in an hour before treating", ok: false, harm: 30, why: "A drowsy child with glucose 2.2 needs treatment now." }
        ] },
      { type: "choose", tag: "IV dextrose", q: "IV access is in. What do you give?", sec: "manage",
        teach: "Child with IV access: 10% dextrose 2–5 mL/kg over 2–3 minutes (11 kg = 22–55 mL). Never 50% dextrose in children: it damages veins and is hyperosmolar.",
        options: [
          { t: "10% dextrose 2–5 mL/kg (22–55 mL) over 2–3 minutes", ok: true, why: "10% dextrose at 2–5 mL/kg is the child regimen.", ref: "Chapter; Bhutan EM booklet" },
          { t: "50% dextrose 50 mL", ok: false, harm: 25, pit: "fifty-percent", why: "50% dextrose damages veins and is not the child regimen." },
          { t: "10% dextrose 220–550 mL", ok: false, harm: 30, pit: "dose-error", why: "That is ten times the dose." },
          { t: "Oral sugar while drowsy", ok: false, harm: 20, why: "A drowsy child cannot swallow safely; use IV." }
        ] },
      { type: "choose", tag: "After the bolus", q: "He wakes. What next?", sec: "manage",
        teach: "After the bolus: maintenance fluid with 5–10% dextrose, recheck glucose in 15 minutes, and oral feeds when able. A bolus without a follow-on infusion causes rebound hypoglycaemia.",
        options: [
          { t: "Maintenance fluid with 5–10% dextrose, recheck in 15 minutes, feed when able", ok: true, why: "Continuous glucose prevents rebound hypoglycaemia.", ref: "Chapter" },
          { t: "Stop all fluids now he is awake", ok: false, harm: 20, pit: "no-infusion", why: "Without ongoing glucose he will become hypoglycaemic again." },
          { t: "Plain 0.9% saline maintenance", ok: false, harm: 15, pit: "no-infusion", why: "Maintenance must contain glucose." },
          { t: "Discharge home", ok: false, harm: 25, why: "He still cannot keep food down and needs IV glucose." }
        ] },
      { type: "choose", tag: "No IV", q: "A different child at a BHU: drowsy, glucose 2.0, and no IV can be placed.", sec: "manage",
        teach: "No IV: sugar solution 5 mL/kg by NG tube (20 g sugar in 200 mL water), or sugar under the tongue; intraosseous access if needed.",
        options: [
          { t: "Sugar solution 5 mL/kg by NG tube (20 g in 200 mL), or sugar under the tongue", ok: true, why: "NG sugar solution works when IV access fails.", ref: "Chapter; Bhutan EM booklet" },
          { t: "Wait for the ambulance before giving anything", ok: false, harm: 30, why: "Low glucose injures the brain; treat now." },
          { t: "Give sugar water by mouth to the drowsy child", ok: false, harm: 20, why: "A drowsy child may aspirate; use an NG tube or under the tongue." },
          { t: "50% dextrose by mouth", ok: false, harm: 15, pit: "fifty-percent", why: "Use sugar solution by NG tube." }
        ] },
      { type: "choose", tag: "Newborn", q: "A 6-hour-old infant of a diabetic mother is well, not trembling, and sucks strongly; a routine check shows glucose 2.2 mmol/L.", sec: "manage",
        teach: "Well newborn (under 2.6 mmol/L): breastfeed or give 10 mL/kg expressed milk, and buccal 40% glucose gel 0.5 mL/kg. If it persists, or at once if the baby is jittery, floppy, fitting or not feeding: 10% dextrose 2 mL/kg IV, then an infusion of 60–90 mL/kg/day.",
        options: [
          { t: "Breastfeed (or 10 mL/kg expressed milk) and buccal 40% glucose gel 0.5 mL/kg; IV 10% dextrose 2 mL/kg if it persists", ok: true, why: "Feeding and gel are first-line in a well baby; a jittery baby needs IV dextrose at once.", ref: "Chapter" },
          { t: "50% dextrose IV", ok: false, harm: 30, pit: "fifty-percent", why: "50% dextrose is dangerous in newborns." },
          { t: "Ignore it: the baby looks well", ok: false, harm: 20, why: "A glucose of 2.2 needs treatment even in a baby who looks well." },
          { t: "Stop breastfeeding", ok: false, harm: 20, why: "Feeding is part of treatment." }
        ] },
      { type: "choose", tag: "High needs", q: "A newborn needs a glucose infusion rate over 8 mg/kg/min to stay normal.", sec: "scenarios",
        teach: "A newborn needing a glucose infusion rate over 8 mg/kg/min probably has hyperinsulinism: refer and take a critical sample.",
        options: [
          { t: "Likely hyperinsulinism: take a critical sample and refer", ok: true, why: "High glucose needs suggest excess insulin.", ref: "Chapter" },
          { t: "Stop the infusion", ok: false, harm: 30, why: "The baby needs the glucose." },
          { t: "Normal for newborns", ok: false, harm: 20, why: "Needing more than 8 mg/kg/min is abnormal." },
          { t: "Give insulin", ok: false, harm: 35, why: "Insulin would make the hypoglycaemia worse." }
        ] },
      { type: "choose", tag: "Recurrent", q: "A toddler has had three fasting hypoglycaemic episodes this year.", sec: "invest",
        teach: "In unexplained or recurrent hypoglycaemia, take a 'critical sample' during the episode (glucose, insulin, C-peptide, cortisol, growth hormone, ketones, lactate, ammonia, urine organic acids) and arrange endocrine or metabolic review.",
        options: [
          { t: "Take a critical sample during the next episode and refer for endocrine review", ok: true, why: "The sample taken during hypoglycaemia reveals the cause.", ref: "Chapter" },
          { t: "Nothing: it is normal in toddlers", ok: false, harm: 15, why: "Recurrent episodes need investigation." },
          { t: "Take bloods next week when he is well", ok: false, harm: 10, why: "The sample must be taken during the episode." },
          { t: "Start insulin", ok: false, harm: 35, why: "Insulin causes hypoglycaemia." }
        ] },
      { type: "choose", tag: "Diabetes", q: "A 9-year-old (24 kg) with type 1 diabetes is unconscious with low glucose, and IV access is difficult.", sec: "manage",
        teach: "Type 1 diabetes: 0.3 g/kg fast sugar if awake; if severe, glucagon 0.5 mg IM under 25 kg (1 mg if 25 kg or more), or IV dextrose. Glucagon is not on the NEML.",
        options: [
          { t: "Glucagon 0.5 mg IM (under 25 kg), or 10% dextrose IV", ok: true, why: "Glucagon works IM when a vein is difficult.", ref: "Chapter" },
          { t: "Glucagon 5 mg IM", ok: false, harm: 25, pit: "dose-error", why: "That is ten times the dose." },
          { t: "More insulin", ok: false, harm: 35, why: "Insulin worsens hypoglycaemia." },
          { t: "Oral sweets while unconscious", ok: false, harm: 25, why: "An unconscious child cannot swallow." }
        ] }
    ],
    debrief: "<ul><li>Hypoglycaemia: under 3 mmol/L in children; under 2.6 in newborns.</li><li>IV: 10% dextrose 2–5 mL/kg (newborn 2 mL/kg); never 50%. Then glucose-containing maintenance; recheck in 15 min.</li><li>No IV: sugar solution 5 mL/kg by NG (20 g in 200 mL).</li><li>Newborn: feed, 40% gel 0.5 mL/kg; GIR over 8 = hyperinsulinism.</li><li>Recurrent: critical sample. Type 1 diabetes: glucagon 0.5 mg (under 25 kg) or 1 mg IM.</li></ul>"
  });

  /* ===================== 3. Acute dystonia and antipsychotic toxicity ===================== */
  add({
    id: "dystonia-haloperidol-teen", chapter: "antipsychotic-overdose", chapterTitle: "Antipsychotic overdose and acute reactions",
    title: "Neck twisted, eyes rolled up", teaser: "A 17-year-old given haloperidol yesterday now has his neck twisted to one side and his eyes rolled upwards. His family says he is 'putting it on'.", specialty: "Emergency medicine", hue: 280, level: 2, diff: 3, band: 3,
    badge: "Not Hysteria", diagnosis: "Acute dystonia after haloperidol",
    patient: "Boy, 17 years", setting: "District hospital emergency room",
    vitals: { Pulse: "96", BP: "122/76", Temp: "36.9 °C", GCS: "15" }, start: 55, target: 20,
    decay: { grace: 15, every: 5, drop: 3, why: "Untreated dystonia is distressing and can affect breathing and swallowing." },
    objectives: [
      { t: "Recognise and treat acute dystonia with what Bhutan stocks", stages: [3, 4, 5] },
      { t: "Manage antipsychotic overdose: airway, BP and the ECG", stages: [6, 7, 8] },
      { t: "Recognise neuroleptic malignant syndrome and its mimics", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "hysteria", t: "Calling dystonia 'hysteria'." },
      { id: "more-haloperidol", t: "More haloperidol for 'agitation' in NMS or dystonia." }
    ],
    intro: "<p>A <b>17-year-old</b> was given <b>haloperidol yesterday</b> for agitation. Today his <b>neck is twisted to one side and his eyes keep rolling up</b>. His family thinks he is putting it on.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Medicines in the last days", a: "<b>Haloperidol yesterday.</b>", k: "key", min: 1, why: "Dystonia often follows within days of starting an antipsychotic.", sec: "presentation" },
        { t: "Fever, confusion, stiffness all over", a: "None.", k: "key", min: 1, why: "Fever, rigidity and confusion would suggest neuroleptic malignant syndrome.", sec: "presentation" },
        { t: "Antidepressants or other drugs", a: "None.", k: "ok", min: 1, why: "SSRIs raise the possibility of serotonin syndrome.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Neck and eyes", a: "<b>Torticollis; oculogyric crisis</b>; alert and distressed.", k: "key", min: 1, why: "Torticollis and oculogyric crisis are classic dystonia.", sec: "presentation" },
        { t: "Temperature and muscle tone", a: "Normal temperature; no generalised rigidity.", k: "ok", min: 1, why: "These argue against NMS.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ECG", tier: 1, tat: 10, a: "Normal QTc and QRS.", k: "key", why: "Always do an ECG with antipsychotics: QT and QRS.", sec: "invest" },
        { t: "CK", tier: 2, tat: 60, a: "Normal.", k: "ok", why: "A high CK suggests NMS.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is this?", sec: "pearls",
        teach: "Acute dystonia (torticollis, oculogyric crisis, tongue protrusion) often follows within days of starting an antipsychotic. Calling it 'hysteria' leaves it untreated.",
        options: [
          { t: "Acute dystonia from haloperidol", ok: true, why: "Torticollis and oculogyric crisis a day after haloperidol are dystonia.", ref: "Merck" },
          { t: "Hysteria: he is putting it on", ok: false, harm: 25, pit: "hysteria", why: "Calling dystonia hysteria leaves it untreated." },
          { t: "Tetanus", ok: false, harm: 15, why: "Tetanus causes trismus after a wound; there is a clear drug cause here." },
          { t: "Neuroleptic malignant syndrome", ok: false, harm: 10, why: "No fever, rigidity or confusion." }
        ] },
      { type: "choose", tag: "Treat", q: "Diphenhydramine and benztropine are not on Bhutan's NEML. What do you give?", sec: "manage",
        teach: "Dystonia is treated with an anticholinergic. In Bhutan, use promethazine IM or IV, or trihexyphenidyl.",
        options: [
          { t: "Promethazine IV or IM (or trihexyphenidyl)", ok: true, why: "An anticholinergic relieves dystonia; promethazine is stocked in Bhutan.", ref: "Chapter (local adaptation); Merck" },
          { t: "More haloperidol to calm him", ok: false, harm: 30, pit: "more-haloperidol", why: "More haloperidol worsens dystonia." },
          { t: "Reassurance only", ok: false, harm: 20, pit: "hysteria", why: "Dystonia needs an anticholinergic." },
          { t: "Metoclopramide for the eye rolling", ok: false, harm: 25, why: "Metoclopramide itself causes dystonia." }
        ] },
      { type: "choose", tag: "Who is at risk?", q: "Which drugs commonly cause dystonia in children and young adults?", sec: "populations",
        teach: "Metoclopramide and antipsychotics cause dystonia in children and young adults.",
        options: [
          { t: "Metoclopramide and antipsychotics", ok: true, why: "Both block dopamine and cause dystonia in the young.", ref: "Chapter (expert opinion)" },
          { t: "Paracetamol", ok: false, harm: 5, why: "Paracetamol does not cause dystonia." },
          { t: "Amoxicillin", ok: false, harm: 5, why: "Amoxicillin does not cause dystonia." },
          { t: "Only street drugs", ok: false, harm: 10, why: "Prescribed metoclopramide and antipsychotics are common causes." }
        ] },
      { type: "choose", tag: "Overdose", q: "A different patient took an olanzapine overdose. GCS 8.", sec: "scenarios",
        teach: "Olanzapine overdose causes CNS depression: protect the airway and give supportive care; ECG and glucose in coma.",
        options: [
          { t: "Protect the airway, supportive care, ECG and glucose", ok: true, why: "GCS 8 needs airway protection; olanzapine toxicity is managed supportively.", ref: "Merck" },
          { t: "Induce vomiting", ok: false, harm: 25, why: "Vomiting with GCS 8 risks aspiration." },
          { t: "Send to the psychiatric ward", ok: false, harm: 25, why: "A comatose patient needs medical care and airway protection." },
          { t: "Give flumazenil", ok: false, harm: 15, why: "Flumazenil reverses benzodiazepines, not antipsychotics." }
        ] },
      { type: "choose", tag: "Low BP", q: "Her BP is 78/44 despite IV fluids.", sec: "manage",
        teach: "Antipsychotic hypotension: IV fluids first, then noradrenaline for refractory hypotension.",
        options: [
          { t: "Noradrenaline for hypotension that persists after fluids", ok: true, why: "Refractory hypotension needs a vasopressor.", ref: "Merck" },
          { t: "More fluid indefinitely", ok: false, harm: 20, why: "Fluid alone has failed; overload follows." },
          { t: "Stop all treatment", ok: false, harm: 30, why: "Refractory hypotension needs treatment." },
          { t: "More olanzapine", ok: false, harm: 35, why: "The drug is the cause of her hypotension." }
        ] },
      { type: "choose", tag: "ECG", q: "Another overdose patient develops torsades de pointes; another has a broad QRS.", sec: "manage",
        teach: "Torsades: magnesium sulphate. Broad QRS or ventricular arrhythmia: sodium bicarbonate (alkalinisation).",
        options: [
          { t: "Magnesium sulphate for torsades; sodium bicarbonate for a broad QRS", ok: true, why: "Each arrhythmia has its specific treatment.", ref: "Merck; chapter" },
          { t: "Haloperidol for both", ok: false, harm: 30, pit: "more-haloperidol", why: "Antipsychotics cause these arrhythmias." },
          { t: "Calcium gluconate for both", ok: false, harm: 15, why: "Calcium is not the treatment for these." },
          { t: "Observe without treatment", ok: false, harm: 30, why: "Torsades and broad-QRS arrhythmias can be fatal." }
        ] },
      { type: "choose", tag: "NMS", q: "A patient on haloperidol has fever, generalised rigidity, confusion and CK 20,000.", sec: "scenarios",
        teach: "Neuroleptic malignant syndrome: stop the drug, cool, IV fluids, benzodiazepines, and ICU. More haloperidol for 'agitation' makes it worse.",
        options: [
          { t: "Stop the antipsychotic, cool, IV fluids, benzodiazepines and ICU", ok: true, why: "NMS is a medical emergency treated by stopping the cause and supporting.", ref: "Chapter (expert opinion)" },
          { t: "More haloperidol for the agitation", ok: false, harm: 35, pit: "more-haloperidol", why: "More antipsychotic worsens NMS." },
          { t: "Paracetamol and home", ok: false, harm: 35, why: "NMS is life-threatening and needs ICU care." },
          { t: "Antibiotics only", ok: false, harm: 20, why: "This is drug-induced, not just infection." }
        ] },
      { type: "choose", tag: "Mimic", q: "A woman on an SSRI is agitated with clonus and fever.", sec: "ddx",
        teach: "Serotonin syndrome: clonus with SSRI use. Other mimics: tetanus (trismus, wound), anticholinergic toxidrome (dry, hot).",
        options: [
          { t: "Think serotonin syndrome: clonus with an SSRI", ok: true, why: "Clonus and SSRI use point to serotonin syndrome.", ref: "Chapter (expert opinion)" },
          { t: "Acute dystonia", ok: false, harm: 10, why: "Dystonia does not cause clonus and fever." },
          { t: "NMS for certain", ok: false, harm: 10, why: "Clonus with an SSRI favours serotonin syndrome." },
          { t: "Conversion disorder", ok: false, harm: 15, why: "That is a diagnosis of exclusion." }
        ] }
    ],
    debrief: "<ul><li>Dystonia (torticollis, oculogyric crisis) within days of an antipsychotic or metoclopramide; never 'hysteria'.</li><li>Treat with an anticholinergic: promethazine IV/IM or trihexyphenidyl in Bhutan.</li><li>Overdose: airway, ECG, glucose; fluids then noradrenaline; magnesium for torsades; bicarbonate for broad QRS.</li><li>NMS (fever, rigidity, confusion, high CK): stop, cool, fluids, benzodiazepines, ICU.</li><li>Serotonin syndrome: clonus + SSRI.</li></ul>"
  });

  /* ===================== 4. Acute rheumatic fever ===================== */
  add({
    id: "arf-mongar-boy", chapter: "rhd-child", chapterTitle: "Acute Rheumatic Fever & RHD — Children",
    title: "Joints that move", teaser: "A 10-year-old has fever and painful knees, then ankles, three weeks after a sore throat. A new murmur. The treatment today matters less than the injection every four weeks for years.", specialty: "Paediatrics", hue: 0, level: 2, diff: 3, band: 3,
    badge: "Every Four Weeks", diagnosis: "Acute rheumatic fever with carditis",
    patient: "Boy, 10 years, 27 kg", setting: "District hospital, Mongar",
    vitals: { Temp: "38.6 °C", Pulse: "128", BP: "104/64", Weight: "27 kg" }, start: 60, target: 76,
    decay: { grace: 70, every: 5, drop: 3, why: "Untreated carditis worsens." },
    objectives: [
      { t: "Diagnose ARF with the Jones criteria and treat the acute illness", stages: [3, 4, 5, 6] },
      { t: "Give secondary prophylaxis for the right duration and keep him on it", stages: [7, 8, 9] },
      { t: "Recognise chorea and prevent rheumatic fever", stages: [10, 11] }
    ],
    pitfalls: [
      { id: "no-echo", t: "No echocardiogram, so silent carditis is missed." },
      { id: "stop-early", t: "Stopping prophylaxis early." },
      { id: "no-film", t: "Steroids without a blood film." },
      { id: "dose-error", t: "A tenfold dose error." }
    ],
    intro: "<p>A <b>10-year-old boy (27 kg)</b> has <b>fever and painful, swollen knees, then ankles</b>, moving from joint to joint. He had a <b>sore throat 3 weeks ago</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Sore throat or skin infection recently", a: "<b>Sore throat 3 weeks ago, untreated.</b>", k: "key", min: 1, why: "ARF follows group A strep infection by 2–4 weeks.", sec: "overview" },
        { t: "Pattern of joint pain", a: "<b>Knees first, then ankles; moves joint to joint.</b>", k: "key", min: 1, why: "Migrating large-joint arthritis is typical.", sec: "presentation" },
        { t: "Jerky movements or clumsiness", a: "None.", k: "ok", min: 1, why: "Sydenham chorea is a major criterion.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Heart", a: "<b>New apical pansystolic murmur</b>; pulse 128, more than the fever explains.", k: "key", min: 1, why: "A new mitral regurgitation murmur means carditis.", sec: "presentation" },
        { t: "Joints", a: "Hot, swollen right ankle; left knee settling.", k: "key", min: 1, why: "Arthritis is a major criterion.", sec: "presentation" },
        { t: "Skin", a: "No rash or nodules.", k: "ok", min: 1, why: "Erythema marginatum and nodules are major criteria.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ASO titre", tier: 2, tat: 60, a: "<b>Raised.</b>", k: "key", why: "Evidence of preceding strep infection is required.", sec: "invest" },
        { t: "ESR and CRP", tier: 2, tat: 60, a: "ESR 80.", k: "ok", why: "Raised inflammatory markers are minor criteria.", sec: "invest" },
        { t: "Echocardiogram", tier: 3, tat: 60, a: "<b>Mitral regurgitation with valvulitis.</b>", k: "key", why: "Echo every suspected case: it finds carditis and sets the prophylaxis length.", sec: "invest" }
      ] },
      { type: "choose", tag: "Jones", q: "Raised ASO, migrating arthritis and carditis. Does he have ARF?", sec: "presentation",
        teach: "Revised Jones criteria (moderate/high-risk populations, as in Bhutan): evidence of strep plus 2 major, or 1 major plus 2 minor. Major: carditis, arthritis, chorea, erythema marginatum, nodules. Chorea alone is enough.",
        options: [
          { t: "Yes: evidence of strep plus 2 major criteria (carditis and arthritis)", ok: true, why: "He meets the Jones criteria for an initial attack.", ref: "AHA 2015; Bhutan STG 2024 §2.4" },
          { t: "No: arthritis cannot count", ok: false, harm: 15, why: "Arthritis is a major criterion." },
          { t: "Septic arthritis", ok: false, harm: 15, why: "Septic arthritis is one hot joint that does not migrate." },
          { t: "Juvenile idiopathic arthritis", ok: false, harm: 10, why: "JIA is persistent and does not migrate." }
        ] },
      { type: "choose", tag: "Eradicate", q: "Which antibiotic to eradicate strep?", sec: "manage",
        teach: "Benzathine penicillin G IM once: 6 lakh units under 30 kg, 12 lakh units at 30 kg or more. This is also the first prophylactic dose.",
        options: [
          { t: "Benzathine penicillin 6 lakh units IM (he is under 30 kg)", ok: true, why: "Under 30 kg the dose is 6 lakh units.", ref: "Bhutan STG 2024 §2.4" },
          { t: "12 lakh units", ok: false, harm: 10, why: "12 lakh is for 30 kg and over." },
          { t: "60 lakh units", ok: false, harm: 30, pit: "dose-error", why: "That is ten times the dose." },
          { t: "No antibiotic: the throat has healed", ok: false, harm: 20, why: "Strep must be eradicated, and this is the first prophylactic dose." }
        ] },
      { type: "choose", tag: "Inflammation", q: "Mild carditis and arthritis. Which anti-inflammatory?", sec: "manage",
        teach: "Arthritis or mild carditis: aspirin (STG 60 mg/kg/day in divided doses; 27 kg = about 1,600 mg a day), stopping if tinnitus, headache or fast breathing. Paracetamol does not work for ARF. Arthritis responds within 24–48 hours; if not, rethink the diagnosis.",
        options: [
          { t: "Aspirin 60 mg/kg/day divided (about 1,600 mg a day), watching for salicylism", ok: true, why: "Aspirin controls ARF arthritis and mild carditis.", ref: "Bhutan STG 2024 §2.4" },
          { t: "Paracetamol", ok: false, harm: 10, why: "Paracetamol does not work for ARF symptoms." },
          { t: "Aspirin 16,000 mg a day", ok: false, harm: 30, pit: "dose-error", why: "That is ten times the dose." },
          { t: "No treatment needed", ok: false, harm: 15, why: "Arthritis and carditis need anti-inflammatory treatment." }
        ] },
      { type: "choose", tag: "Steroids?", q: "Another child has moderate–severe carditis; prednisolone is planned.", sec: "pearls",
        teach: "Moderate–severe carditis: oral prednisolone instead of aspirin. Do a blood film first, because steroids can mask leukaemia.",
        options: [
          { t: "Do a blood film first to exclude leukaemia", ok: true, why: "Steroids without a film can mask leukaemia.", ref: "Chapter" },
          { t: "Start prednisolone now; a film is not needed", ok: false, harm: 20, pit: "no-film", why: "Steroids can mask leukaemia; do a film first." },
          { t: "Aspirin is enough for severe carditis", ok: false, harm: 15, why: "Moderate–severe carditis needs prednisolone." },
          { t: "No anti-inflammatory", ok: false, harm: 15, why: "Carditis needs treatment." }
        ] },
      { type: "choose", tag: "How long?", q: "How long does he need benzathine penicillin?", sec: "manage",
        teach: "Benzathine every 4 weeks. ARF with carditis (mild or healed): until age 25 or 10 years after the last attack, whichever is longer. Without carditis: 5 years or until 21. Moderate–severe RHD: at least until 40.",
        options: [
          { t: "Every 4 weeks until age 25 (or 10 years after the last attack, whichever is longer)", ok: true, why: "Carditis means prophylaxis until at least 25.", ref: "Bhutan STG 2024 §2.4" },
          { t: "One injection only", ok: false, harm: 25, pit: "stop-early", why: "Recurrences cause more valve damage." },
          { t: "Until the joints settle", ok: false, harm: 25, pit: "stop-early", why: "Stopping early risks recurrence and RHD." },
          { t: "Every 6 months", ok: false, harm: 20, why: "Benzathine is given every 4 weeks." }
        ] },
      { type: "choose", tag: "Adherence", q: "Six months later he is missing injections because they hurt.", sec: "scenarios",
        teach: "Painful injections causing defaulting: dilute benzathine with lidocaine, warm the vial to room temperature, distraction, family support, reminders and home visits.",
        options: [
          { t: "Lidocaine-diluted benzathine, warm vial, distraction, family support and reminders", ok: true, why: "Making injections less painful keeps him on prophylaxis.", ref: "WHO 2024; chapter" },
          { t: "Stop prophylaxis since he dislikes it", ok: false, harm: 25, pit: "stop-early", why: "Stopping early leads to recurrence and RHD." },
          { t: "Switch to oral penicillin as a first choice", ok: false, harm: 10, why: "Oral penicillin is less effective; keep injections if possible." },
          { t: "Scold him", ok: false, harm: 10, why: "Support and pain relief work better." }
        ] },
      { type: "choose", tag: "Allergy", q: "A different child had anaphylaxis to penicillin.", sec: "scenarios",
        teach: "Anaphylaxis history: erythromycin, never benzathine. A past mild rash: an oral penicillin test dose, then benzathine.",
        options: [
          { t: "Erythromycin; never benzathine", ok: true, why: "A child with anaphylaxis must not receive penicillin.", ref: "WHO 2024" },
          { t: "Benzathine with a test dose", ok: false, harm: 35, why: "Anaphylaxis means no penicillin." },
          { t: "No prophylaxis", ok: false, harm: 20, why: "A macrolide gives prophylaxis." },
          { t: "Oral amoxicillin instead", ok: false, harm: 30, why: "Amoxicillin is a penicillin." }
        ] },
      { type: "choose", tag: "Chorea", q: "A 12-year-old girl has jerky movements and clumsiness. ASO is normal.", sec: "scenarios",
        teach: "Chorea alone is enough for ARF once other causes (drugs, Wilson's, SLE, hyperthyroidism) are excluded; it may appear months after the throat infection, so ASO can be normal. Full prophylaxis is still needed.",
        options: [
          { t: "Still ARF once other causes are excluded: full prophylaxis", ok: true, why: "Chorea alone is enough, and it appears late.", ref: "Merck; chapter" },
          { t: "Not ARF because the ASO is normal", ok: false, harm: 20, why: "Chorea can appear months later when ASO has fallen." },
          { t: "Behavioural problem: no treatment", ok: false, harm: 20, why: "Ignoring chorea misses ARF." },
          { t: "Haloperidol only", ok: false, harm: 15, why: "She needs prophylaxis; disabling chorea is treated with specialist advice." }
        ] },
      { type: "choose", tag: "Prevent", q: "How is rheumatic fever prevented in a community like Bhutan's?", sec: "glance",
        teach: "Treat sore throats suspected to be streptococcal in children with penicillin; Bhutan counts as a moderate/high-risk setting.",
        options: [
          { t: "Treat suspected strep sore throats in children with penicillin", ok: true, why: "Treating strep throat prevents ARF.", ref: "WHO 2024; chapter" },
          { t: "Never treat sore throats", ok: false, harm: 15, why: "In a high-risk setting, strep throats are treated." },
          { t: "Steroids for every sore throat", ok: false, harm: 15, why: "Steroids do not prevent ARF." },
          { t: "Aspirin for every sore throat", ok: false, harm: 15, why: "Aspirin does not prevent ARF." }
        ] }
    ],
    debrief: "<ul><li>Jones (high-risk): strep evidence + 2 major, or 1 major + 2 minor; chorea alone is enough. Echo every case.</li><li>Benzathine once: 6 lakh units under 30 kg, 12 lakh at 30 kg+ (also the first prophylaxis dose).</li><li>Aspirin 60 mg/kg/day (STG); paracetamol does not work; prednisolone for moderate–severe carditis after a blood film.</li><li>Prophylaxis every 4 weeks: with carditis until 25 or 10 years; severe RHD to 40.</li><li>Lidocaine-diluted injections; anaphylaxis → erythromycin. Treat strep throats.</li></ul>"
  });

  /* ===================== 5. Epilepsy in pregnancy ===================== */
  add({
    id: "epilepsy-anc-stopped", chapter: "epilepsy-pregnancy", chapterTitle: "Epilepsy in pregnancy",
    title: "Her relatives said stop", teaser: "A woman with epilepsy stopped her carbamazepine when she found she was pregnant, on her relatives' advice. She has had two fits since. Which is more dangerous: the tablets or the fits?", specialty: "Obstetrics", hue: 300, level: 2, diff: 3, band: 3,
    badge: "Seizure Control First", diagnosis: "Epilepsy in pregnancy with treatment stopped",
    patient: "Woman, 26 years, 10 weeks pregnant", setting: "District hospital antenatal clinic",
    vitals: { Pulse: "84", BP: "112/72", Gestation: "10 weeks", Fits: "2 in 2 weeks" }, start: 55, target: 14,
    decay: { grace: 9, every: 4, drop: 3, why: "Each fit risks injury and status epilepticus." },
    objectives: [
      { t: "Restart effective treatment and give folic acid", stages: [2, 3] },
      { t: "Plan antenatal care and tell epilepsy from eclampsia", stages: [4, 5, 6, 7] },
      { t: "Care for the newborn and plan after birth", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "stop-drugs", t: "Advising a pregnant woman to stop her antiseizure drugs." },
      { id: "late-fit-epilepsy", t: "Calling a late-pregnancy fit 'epilepsy' without checking BP." },
      { id: "stop-valproate", t: "Stopping valproate abruptly in pregnancy." }
    ],
    intro: "<p>A <b>26-year-old woman with epilepsy</b>, <b>10 weeks pregnant</b>, stopped her carbamazepine 2 weeks ago when relatives said it would harm the baby. She has had <b>two fits</b> since.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Medicine, dose and when she stopped", a: "<b>Carbamazepine, stopped 2 weeks ago.</b>", k: "key", min: 1, why: "Stopping antiseizure drugs causes fits and status.", sec: "presentation" },
        { t: "Seizures since stopping", a: "<b>Two generalised fits.</b>", k: "key", min: 1, why: "Seizure control is the top priority.", sec: "glance" },
        { t: "Folic acid", a: "Not taking any.", k: "key", min: 1, why: "High-dose folic acid is recommended with antiseizure drugs.", sec: "manage" },
        { t: "Sleep", a: "Poor sleep with nausea.", k: "ok", min: 1, why: "Poor sleep lowers the seizure threshold.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "BP and urine protein", a: "BP 112/72; urine protein negative.", k: "key", min: 1, why: "Later in pregnancy, fits with high BP mean eclampsia.", sec: "invest" },
        { t: "Injuries from the fits", a: "Bitten tongue; no other injury.", k: "ok", min: 1, why: "Fits cause injuries to mother and fetus.", sec: "glance" }
      ] },
      { type: "choose", tag: "Restart?", q: "What do you advise about carbamazepine?", sec: "glance",
        teach: "Uncontrolled seizures are more harmful than antiseizure drugs: seizure control is the top priority. Restart effective treatment at the lowest effective dose with the fewest drugs; never stop abruptly.",
        options: [
          { t: "Restart carbamazepine at the lowest effective dose; fits are more dangerous than the tablets", ok: true, why: "Uncontrolled seizures harm mother and baby more than the drug.", ref: "Merck" },
          { t: "Stay off all drugs for the baby's sake", ok: false, harm: 30, pit: "stop-drugs", why: "Stopping risks status epilepticus and death." },
          { t: "Add three more antiseizure drugs", ok: false, harm: 20, why: "Use the fewest drugs at the lowest dose." },
          { t: "Wait until after delivery", ok: false, harm: 25, pit: "stop-drugs", why: "Fits now endanger mother and fetus." }
        ] },
      { type: "choose", tag: "Folic acid", q: "Which folic acid dose?", sec: "manage",
        teach: "Folic acid 4–5 mg daily, ideally from before conception.",
        options: [
          { t: "Folic acid 4–5 mg daily", ok: true, why: "High-dose folic acid is recommended with antiseizure drugs.", ref: "Merck; UK guidance" },
          { t: "None needed", ok: false, harm: 15, why: "Folic acid is recommended in epilepsy." },
          { t: "40–50 mg daily", ok: false, harm: 15, why: "That is ten times the dose." },
          { t: "Only after 20 weeks", ok: false, harm: 10, why: "Folic acid starts as early as possible." }
        ] },
      { type: "choose", tag: "Valproate", q: "A different woman on valproate is 12 weeks pregnant.", sec: "scenarios",
        teach: "Valproate carries the highest malformation risk and should be switched before conception with a specialist. In pregnancy, do not stop it abruptly: specialist plan and an anomaly scan.",
        options: [
          { t: "Do not stop it abruptly; specialist plan and an anomaly scan", ok: true, why: "Stopping abruptly causes seizures; a specialist plans any change.", ref: "RCOG" },
          { t: "Stop valproate today", ok: false, harm: 25, pit: "stop-valproate", why: "Abrupt stopping risks status epilepticus." },
          { t: "Double the valproate", ok: false, harm: 20, why: "Use the lowest effective dose." },
          { t: "Terminate the pregnancy", ok: false, harm: 20, why: "The plan is specialist review, not termination." }
        ] },
      { type: "choose", tag: "Scan", q: "When is the anomaly scan?", sec: "presentation",
        teach: "Anomaly scan at 18–20 weeks; growth scans if there is concern about growth restriction. Malformation risk is 6–8% compared with 2–3%.",
        options: [
          { t: "At 18–20 weeks", ok: true, why: "The detailed anomaly scan is done at 18–20 weeks.", ref: "Chapter" },
          { t: "Not needed", ok: false, harm: 15, why: "Antiseizure drugs raise malformation risk." },
          { t: "Only at 38 weeks", ok: false, harm: 10, why: "Anomalies are looked for at 18–20 weeks." },
          { t: "Every week", ok: false, harm: 5, why: "One anomaly scan at 18–20 weeks, plus growth scans if needed." }
        ] },
      { type: "choose", tag: "Late fit", q: "At 36 weeks she has a fit. BP 150/100, urine protein 2+.", sec: "ddx",
        teach: "A fit after 20 weeks with high BP is eclampsia until proven otherwise: magnesium sulphate. Calling a late fit 'epilepsy' misses eclampsia.",
        options: [
          { t: "Eclampsia: magnesium sulphate", ok: true, why: "A fit with BP 150/100 and proteinuria at 36 weeks is eclampsia.", ref: "Chapter" },
          { t: "Just her epilepsy: increase carbamazepine", ok: false, harm: 30, pit: "late-fit-epilepsy", why: "A late fit with high BP is eclampsia until proven otherwise." },
          { t: "Diazepam and send home", ok: false, harm: 30, why: "Eclampsia needs magnesium and delivery planning." },
          { t: "Observe", ok: false, harm: 30, why: "Eclampsia is an emergency." }
        ] },
      { type: "choose", tag: "Labour", q: "A woman with epilepsy fits during labour; BP is normal.", sec: "manage",
        teach: "Seizure in labour: diazepam or lorazepam IV.",
        options: [
          { t: "Diazepam or lorazepam IV", ok: true, why: "A benzodiazepine stops the seizure.", ref: "RCOG" },
          { t: "Wait for it to stop on its own", ok: false, harm: 25, why: "A seizure in labour endangers mother and baby." },
          { t: "Magnesium only", ok: false, harm: 10, why: "BP is normal; a benzodiazepine treats an epileptic seizure." },
          { t: "Stop her antiseizure drugs", ok: false, harm: 25, pit: "stop-drugs", why: "Stopping makes fits more likely." }
        ] },
      { type: "choose", tag: "Newborn", q: "She delivers. She takes carbamazepine, an enzyme inducer. What does the baby need?", sec: "manage",
        teach: "Enzyme inducers (carbamazepine, phenytoin) raise the risk of neonatal bleeding: give the newborn vitamin K.",
        options: [
          { t: "Vitamin K for the newborn", ok: true, why: "Enzyme inducers raise the risk of vitamin K deficiency bleeding.", ref: "Merck" },
          { t: "No vitamin K needed", ok: false, harm: 20, why: "Enzyme-inducing drugs make vitamin K more important." },
          { t: "Stop breastfeeding", ok: false, harm: 15, why: "Breastfeeding is generally encouraged." },
          { t: "Carbamazepine for the baby", ok: false, harm: 25, why: "The baby needs vitamin K, not antiseizure drugs." }
        ] },
      { type: "choose", tag: "After birth", multi: true, q: "Plan after birth. Select all that apply.", sec: "populations",
        teach: "Breastfeeding is generally encouraged. Enzyme inducers cause contraceptive failure, so use an IUD or injectable. Review the dose after birth to avoid toxicity.",
        options: [
          { t: "Encourage breastfeeding", ok: true, why: "Breastfeeding is generally encouraged on antiseizure drugs.", ref: "Chapter" },
          { t: "Contraception: an IUD or injectable (not the pill) with carbamazepine", ok: true, why: "Enzyme inducers make the pill fail." },
          { t: "Review the dose after birth", ok: true, why: "Not reducing the dose postpartum causes toxicity." },
          { t: "The combined pill is fine with carbamazepine", ok: false, harm: 15, why: "Enzyme inducers cause contraceptive failure." }
        ] }
    ],
    debrief: "<ul><li>Seizure control first: restart the effective drug, lowest dose, fewest drugs; never stop abruptly.</li><li>Folic acid 4–5 mg daily; anomaly scan at 18–20 weeks; valproate needs a specialist plan.</li><li>A fit after 20 weeks with high BP = eclampsia: magnesium. Fit in labour: diazepam or lorazepam IV.</li><li>Newborn vitamin K with enzyme inducers; breastfeeding encouraged; IUD or injectable; review dose after birth.</li></ul>"
  });
})();
