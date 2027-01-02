/* Clinical Quest cases, set 42 (17 Dec 2026): district hospital cases (band 3) —
   sigmoid volvulus, DKA in a child, hip fracture, lithium toxicity, digoxin toxicity.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Sigmoid volvulus ===================== */
  add({
    id: "volvulus-bumthang", chapter: "acute-abdomen-adult", chapterTitle: "Acute Abdomen: Bowel Obstruction & Perforation — Adults",
    title: "A belly like a drum", teaser: "An old Bumthang farmer is hugely distended, hasn't passed wind for two days, and has had milder attacks before. The X-ray shows a giant inverted U. Drip, suck — and untwist.", specialty: "Surgery", hue: 35, level: 3, diff: 3, band: 3,
    badge: "Drip, Suck, Decompress", diagnosis: "Sigmoid volvulus",
    patient: "Man, 68 years, 60 kg", setting: "District hospital, Bumthang",
    vitals: { Pulse: "104", BP: "118/74", Temp: "37.2 °C", RR: "22" }, start: 50, target: 80,
    objectives: [
      { t: "Recognise obstruction and its cause", stages: [3] },
      { t: "Drip and suck, analgesia, potassium", stages: [4] },
      { t: "Decompress, and know when to operate now", stages: [5, 7] }
    ],
    pitfalls: [
      { id: "no-ng", t: "No NG tube or fluid replacement." },
      { id: "miss-strangulation", t: "Missing strangulation or perforation." },
      { id: "laxative-obstruction", t: "Laxatives or enemas in complete obstruction." }
    ],
    intro: "<p>A 68-year-old farmer has had <b>increasing distension for 2 days</b>, has <b>not passed stool or wind</b>, and vomited once today. He has had milder episodes that settled.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Previous attacks, constipation", a: "<b>Several milder attacks; lifelong constipation.</b>", k: "key", why: "Classic for sigmoid volvulus.", sec: "glance" },
        { t: "Pain type", a: "Colicky, not constant.", k: "key", why: "Constant pain suggests strangulation.", sec: "glance" },
        { t: "Previous surgery, hernia", a: "None.", k: "ok", why: "Adhesions, hernia.", sec: "glance" },
        { t: "Weight loss, blood in stool", a: "None.", k: "ok", why: "Colorectal cancer.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Abdomen", a: "<b>Hugely distended, tympanitic, mild tenderness; no guarding.</b>", k: "key", why: "No peritonitis.", sec: "glance" },
        { t: "Hernial orifices", a: "Normal.", k: "key", why: "Always check.", sec: "glance" },
        { t: "Rectal exam", a: "Empty rectum.", k: "ok", why: "Large bowel obstruction.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Abdominal X-ray", tier: 2, tat: 30, a: "<b>Large inverted-U loop rising from the pelvis.</b>", k: "key", why: "Classic volvulus film.", sec: "glance" },
        { t: "Electrolytes, lactate", tier: 2, tat: 60, a: "K 3.1; lactate 1.6.", k: "key", why: "Low K perpetuates ileus; lactate for strangulation.", sec: "manage" },
        { t: "Erect chest X-ray", tier: 2, tat: 30, a: "No free gas.", k: "ok", why: "Perforation.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Older highlander, gross distension, little vomiting, previous attacks, inverted-U loop.", sec: "glance",
        teach: "Obstruction: colicky pain, vomiting, distension, no stool or flatus. Sigmoid volvulus is common in the Himalayan 'volvulus belt' with high-fibre diets and chronic constipation; closed-loop — can strangulate.",
        options: [
          { t: "Sigmoid volvulus (large bowel obstruction)", ok: true, why: "Classic history and film.", ref: "Chapter" },
          { t: "Constipation — give laxatives", ok: false, harm: 20, pit: "laxative-obstruction", why: "Complete obstruction, not constipation." },
          { t: "Gastroenteritis", ok: false, harm: 15, why: "No flatus and huge distension." },
          { t: "Perforated ulcer", ok: false, why: "There's no free gas or rigidity." }
        ] },
      { type: "choose", tag: "First hour", q: "Orders for 60 kg?", sec: "manage", heal: 15,
        teach: "Nil by mouth; NG tube on free drainage; two cannulae; Ringer's lactate; catheter, urine ≥ 0.5 mL/kg/h (30 mL/h); paracetamol 1 g IV + morphine 2.5–5 mg titrated with ondansetron; correct potassium once passing urine. Analgesia doesn't hide signs.",
        options: [
          { t: "NBM, NG tube, IV Ringer's, catheter (urine ≥ 30 mL/h), analgesia, potassium replacement once passing urine", ok: true, why: "Drip and suck stabilises and fixes ileus.", ref: "Bhutan STG; chapter" },
          { t: "Oral laxative and enema", ok: false, harm: 25, pit: "laxative-obstruction", why: "Dangerous in complete obstruction." },
          { t: "No NG — he only vomited once", ok: false, harm: 15, pit: "no-ng", why: "Decompress the stomach with an NG tube." },
          { t: "Morphine 50 mg", ok: false, harm: 30, why: "A tenfold error — 2.5–5 mg titrated." }
        ] },
      { type: "choose", tag: "Untwist", q: "No peritonitis. Definitive plan?", sec: "manage",
        teach: "Sigmoid volvulus without peritonitis: endoscopic (sigmoidoscopic) decompression with a flatus tube, then planned sigmoid resection in the same admission — recurrence is common.",
        options: [
          { t: "Sigmoidoscopic decompression with a flatus tube, then planned sigmoid resection this admission", ok: true, why: "Untwists now; resection prevents recurrence.", ref: "Chapter" },
          { t: "Decompress and discharge", ok: false, harm: 15, why: "Recurrence is common — plan resection." },
          { t: "Observe 72 hours", ok: false, harm: 20, pit: "miss-strangulation", why: "Closed loop can strangulate." },
          { t: "Antibiotics only", ok: false, harm: 20, why: "This is a mechanical problem." }
        ] },
      { type: "choose", tag: "Why?", q: "Why is volvulus more dangerous than simple obstruction?", sec: "patho",
        teach: "Closed-loop obstruction (blocked at both ends): can strangulate within hours; caecum > 12 cm risks perforation.",
        options: [
          { t: "A closed loop twists its own blood supply and can strangulate within hours", ok: true, why: "This explains the urgency.", ref: "Chapter" },
          { t: "It isn't", ok: false, harm: 10, why: "Closed loops strangulate." },
          { t: "Infection only", ok: false, why: "Ischaemia is the real danger." },
          { t: "Because of vomiting", ok: false, why: "Blood supply is the issue." }
        ] },
      { type: "choose", tag: "Danger", scene: "<p><b>Six hours later</b>: constant pain, fever, pulse 128, guarding; lactate 4.2.</p>", vitals: { Pulse: "128", Temp: "38.6 °C" }, q: "What now?", sec: "manage",
        teach: "Operate now: peritonitis, strangulation (constant pain, fever, tachycardia, rising lactate), closed loop, irreducible hernia, perforation. Antibiotics: ceftriaxone 2 g + metronidazole 500 mg 8-hourly.",
        options: [
          { t: "Strangulation: resuscitate, ceftriaxone + metronidazole, emergency laparotomy", ok: true, why: "Dead bowel must come out.", ref: "Chapter" },
          { t: "Try another flatus tube", ok: false, harm: 25, pit: "miss-strangulation", why: "Peritonitis means surgery." },
          { t: "More morphine and observe", ok: false, harm: 25, pit: "miss-strangulation", why: "Delay in strangulation kills." },
          { t: "Gastrografin study", ok: false, harm: 20, pit: "miss-strangulation", why: "Peritonitis means operate now." }
        ] }
    ],
    debrief: `<ul><li><b>Obstruction:</b> colic, vomiting, distension, no flatus. Sigmoid volvulus: old highlander, constipation, inverted-U loop.</li>
      <li><b>Drip and suck:</b> NBM, NG, IV fluids, catheter, analgesia, potassium.</li>
      <li><b>Volvulus:</b> sigmoidoscopic decompression + planned resection.</li>
      <li><b>Operate now:</b> peritonitis, strangulation (constant pain, fever, tachycardia, lactate), perforation.</li></ul>`
  });

  /* ===================== 2. DKA in a child ===================== */
  add({
    id: "dka-child-district", chapter: "dm-child", chapterTitle: "Diabetes — Children & Adolescents",
    title: "Not gastroenteritis", teaser: "A 9-year-old is vomiting and breathing deep and fast. He's been drinking a lot and wetting the bed again. The fluids and insulin you give now decide whether his brain swells.", specialty: "Paediatrics", hue: 270, level: 3, diff: 3, band: 3,
    badge: "No Insulin Bolus", diagnosis: "Diabetic ketoacidosis (new type 1 diabetes)",
    patient: "Boy, 9 years, 25 kg", setting: "District hospital",
    vitals: { HR: "128", RR: "34, deep", BP: "104/66", CRT: "3 s" }, start: 45, target: 53,
    objectives: [
      { t: "Think of diabetes", stages: [3] },
      { t: "Fluids and insulin by ISPAD", stages: [4, 5] },
      { t: "Recognise cerebral oedema", stages: [7] }
    ],
    pitfalls: [
      { id: "insulin-bolus", t: "Insulin bolus or insulin before fluids." },
      { id: "bicarb", t: "Bicarbonate." },
      { id: "dose-error", t: "Dose errors." },
      { id: "miss-oedema", t: "Missing cerebral oedema." }
    ],
    intro: "<p>A 9-year-old (25 kg) has been <b>vomiting since yesterday</b> and is breathing deep and fast. For 3 weeks he has been <b>drinking a lot</b> and has started <b>wetting the bed</b> again.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Thirst, urine, bedwetting, weight loss", a: "<b>Yes to all.</b>", k: "key", why: "Classic new diabetes.", sec: "glance" },
        { t: "Headache, drowsiness", a: "None.", k: "key", why: "Cerebral oedema baseline.", sec: "manage" },
        { t: "Diarrhoea", a: "None.", k: "ok", why: "Gastroenteritis mimic.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Breathing", a: "<b>Deep sighing (Kussmaul); acetone smell.</b>", k: "key", why: "Acidosis.", sec: "glance" },
        { t: "Hydration", a: "<b>Dry; CRT 3 s; not shocked.</b>", k: "key", why: "Guides bolus.", sec: "manage" },
        { t: "GCS", a: "15.", k: "key", why: "Neuro baseline.", sec: "manage" },
        { t: "Weight", a: "25 kg.", k: "ok", why: "Dose calculations.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Glucose", tier: 1, tat: 2, a: "<b>486 mg/dL (27 mmol/L).</b>", k: "key", why: "Diabetes.", sec: "glance" },
        { t: "Venous gas, ketones", tier: 2, tat: 20, a: "<b>pH 7.12; HCO₃ 8; ketones 5.2.</b>", k: "key", why: "Moderate DKA: pH 7.10–7.19, bicarbonate 5–10. Severe is pH under 7.1 or bicarbonate under 5.", sec: "manage" },
        { t: "Potassium", tier: 2, tat: 30, a: "K 4.6.", k: "key", why: "Before potassium and insulin.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Thirst, bedwetting, vomiting, deep breathing, glucose 486, pH 7.12.", sec: "glance",
        teach: "Suspect diabetes in any child with thirst, frequent urine, new bedwetting, weight loss; vomiting with fast breathing is DKA, often misread as gastroenteritis or pneumonia.",
        options: [
          { t: "Diabetic ketoacidosis — new type 1 diabetes", ok: true, why: "Hyperglycaemia, acidosis and ketones.", ref: "ISPAD 2022; chapter" },
          { t: "Gastroenteritis", ok: false, harm: 20, why: "Classic misreading of DKA." },
          { t: "Pneumonia", ok: false, harm: 15, why: "Deep breathing is acidotic." },
          { t: "Appendicitis", ok: false, harm: 15, why: "Glucose and ketones explain it." }
        ] },
      { type: "choose", tag: "Fluids", q: "Not shocked, 25 kg. First fluid?", sec: "manage", heal: 15,
        teach: "Bolus: 10 mL/kg 0.9% saline over 30 min (25 kg → 250 mL); 20 mL/kg fast only for shock. Then deficit (5–10%) over 48 h plus maintenance; KCl 40 mmol/L once K < 5.5 and passing urine.",
        options: [
          { t: "250 mL 0.9% saline (10 mL/kg) over 30 minutes, then deficit over 48 h plus maintenance with potassium", ok: true, why: "Slow correction protects the brain.", ref: "ISPAD 2022" },
          { t: "2,500 mL bolus", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 250 mL." },
          { t: "Correct the deficit in 6 hours", ok: false, harm: 25, why: "Rapid fluids raise cerebral oedema risk." },
          { t: "Oral fluids only", ok: false, harm: 20, why: "He's vomiting and acidotic." }
        ] },
      { type: "choose", tag: "Insulin", q: "Insulin?", sec: "manage",
        teach: "Soluble insulin 0.05–0.1 unit/kg/h (25 kg → 1.25–2.5 units/h), starting 1–2 h after fluids begin; no bolus. If K < 3, give potassium first. Add glucose when glucose < 250–300 mg/dL; continue insulin until acidosis resolves. No bicarbonate.",
        options: [
          { t: "Insulin infusion 0.05–0.1 unit/kg/h (1.25–2.5 units/h) starting 1–2 h after fluids; no bolus", ok: true, why: "Gradual correction; no bolus.", ref: "ISPAD 2022" },
          { t: "Insulin bolus 0.1 unit/kg then infusion", ok: false, harm: 20, pit: "insulin-bolus", why: "No insulin bolus in children." },
          { t: "25 units/h", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 2.5 units/h max." },
          { t: "Bicarbonate for pH 7.12", ok: false, harm: 20, pit: "bicarb", why: "Raises cerebral oedema risk." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does DKA cause deep breathing?", sec: "patho",
        teach: "Insulin deficiency → fat breakdown → ketoacids → metabolic acidosis → respiratory compensation (Kussmaul).",
        options: [
          { t: "Without insulin, fat breaks into ketoacids; he blows off CO₂ to compensate", ok: true, why: "Explains Kussmaul breathing.", ref: "Chapter" },
          { t: "Pneumonia", ok: false, why: "Acidosis drives breathing." },
          { t: "Anxiety", ok: false, why: "The cause is metabolic acidosis." },
          { t: "High glucose irritates the lungs", ok: false, why: "Ketoacidosis is the cause." }
        ] },
      { type: "choose", tag: "Brain", scene: "<p><b>Six hours in</b>: headache, irritable, HR falls to 64, BP rises to 132/86.</p>", vitals: { HR: "64", BP: "132/86" }, q: "What now?", sec: "manage",
        teach: "Cerebral oedema (4–12 h into treatment): headache, vomiting, falling HR, rising BP, irritability, drowsiness. Raise head, reduce fluids by a third, mannitol 0.5–1 g/kg (25 kg → 12.5–25 g) or 3% saline 2.5–5 mL/kg; call PICU; image after treatment starts.",
        options: [
          { t: "Head up, cut fluids by a third, mannitol 12.5–25 g IV (0.5–1 g/kg) now, call PICU", ok: true, why: "Treat cerebral oedema before imaging.", ref: "ISPAD 2022" },
          { t: "CT first, then decide", ok: false, harm: 25, pit: "miss-oedema", why: "Treat cerebral oedema before imaging." },
          { t: "Paracetamol for headache", ok: false, harm: 25, pit: "miss-oedema", why: "Falling HR and rising BP = oedema." },
          { t: "Increase fluids", ok: false, harm: 25, pit: "miss-oedema", why: "More fluid worsens cerebral oedema." }
        ] }
    ],
    debrief: `<ul><li><b>Think diabetes:</b> thirst, bedwetting, weight loss; vomiting + fast breathing = DKA.</li>
      <li><b>Fluids:</b> 10 mL/kg bolus (20 if shocked); deficit over 48 h; potassium 40 mmol/L.</li>
      <li><b>Insulin</b> 0.05–0.1 unit/kg/h after 1–2 h; no bolus; no bicarbonate.</li>
      <li><b>Cerebral oedema:</b> headache, falling HR, rising BP → head up, cut fluids, mannitol 0.5–1 g/kg.</li></ul>`
  });

  /* ===================== 3. Hip fracture ===================== */
  add({
    id: "hipfx-punakha", chapter: "hipfx-adult", chapterTitle: "Hip Fracture in Older Adults",
    title: "Short and turned out", teaser: "An 82-year-old fell at home and can't stand. Her leg is short and rotated outward. Block the pain, protect her mind, and get her to theatre within 36 hours.", specialty: "Orthopaedics", hue: 210, level: 3, diff: 3, band: 3,
    badge: "Block, Then Transfer", diagnosis: "Displaced intracapsular hip fracture",
    patient: "Woman, 82 years, 50 kg", setting: "District hospital, Punakha",
    vitals: { Pulse: "96", BP: "142/80", SpO2: "95%", Temp: "36.6 °C" }, start: 55, target: 47,
    objectives: [
      { t: "Recognise the fracture", stages: [3] },
      { t: "Analgesia and block with safe doses", stages: [4] },
      { t: "Surgery timing, delirium and prevention", stages: [5, 7] }
    ],
    pitfalls: [
      { id: "no-block", t: "Inadequate analgesia." },
      { id: "dose-error", t: "Local anaesthetic dose errors." },
      { id: "delay-surgery", t: "Delaying surgery or bed rest." }
    ],
    intro: "<p>An 82-year-old (50 kg) <b>fell at home</b> and cannot stand. Her right leg is <b>short and externally rotated</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Why did she fall?", a: "<b>Tripped on a rug; no blackout.</b>", k: "key", why: "Falls assessment.", sec: "manage" },
        { t: "Medicines, anticoagulants", a: "Amlodipine; sleeping tablet.", k: "key", why: "Falls risk; surgery planning.", sec: "manage" },
        { t: "Baseline cognition, mobility", a: "Walks with a stick; mild memory loss.", k: "ok", why: "Delirium risk.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Leg", a: "<b>Short, externally rotated; pain on movement.</b>", k: "key", why: "Hip fracture.", sec: "glance" },
        { t: "Distal pulses, sensation", a: "Normal.", k: "ok", why: "Neurovascular.", sec: "manage" },
        { t: "Skin pressure areas", a: "Intact.", k: "ok", why: "Pressure care.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Hip X-ray", tier: 2, tat: 30, a: "<b>Displaced intracapsular fracture.</b>", k: "key", why: "Type decides operation.", sec: "glance" },
        { t: "Hb, creatinine, ECG", tier: 2, tat: 60, a: "Hb 11.2; creatinine normal.", k: "ok", why: "Pre-op.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Short externally rotated leg, displaced intracapsular on X-ray.", sec: "glance",
        teach: "Hip fracture: short, externally rotated leg; X-ray (repeat/CT if occult). Intracapsular displaced → hemiarthroplasty; extracapsular → dynamic hip screw.",
        options: [
          { t: "Displaced intracapsular hip fracture — hemiarthroplasty", ok: true, why: "Head blood supply at risk (AVN).", ref: "Chapter" },
          { t: "Soft-tissue bruise", ok: false, harm: 20, why: "Leg position and X-ray show a fracture." },
          { t: "Pelvic fracture only", ok: false, why: "The X-ray shows a femoral neck fracture." },
          { t: "Treat with traction for 6 weeks", ok: false, harm: 20, pit: "delay-surgery", why: "Surgery is the standard of care." }
        ] },
      { type: "choose", tag: "Pain", q: "Analgesia for 50 kg?", sec: "manage", heal: 15,
        teach: "Paracetamol 15 mg/kg = 750 mg 6-hourly (50 kg and frail: at most 3 g a day) + fascia iliaca block with bupivacaine (up to 2 mg/kg → 100 mg max); cautious opioid.",
        options: [
          { t: "Paracetamol 750 mg 6-hourly plus fascia iliaca block with bupivacaine up to 100 mg (2 mg/kg)", ok: true, why: "Effective pain relief with less opioid and delirium.", ref: "Chapter" },
          { t: "Bupivacaine 1,000 mg", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — cardiotoxic." },
          { t: "No analgesia until surgery", ok: false, harm: 20, pit: "no-block", why: "Untreated pain causes delirium." },
          { t: "Large doses of morphine only", ok: false, harm: 15, why: "Delirium and respiratory risk." }
        ] },
      { type: "choose", tag: "Surgery", q: "Plan?", sec: "manage",
        teach: "Surgery within 36 h (at JDWNRH or regional referral hospitals); district hospitals stabilise, block, transfer. Post-op full weight-bearing, mobilise day 1.",
        options: [
          { t: "Transfer for hemiarthroplasty within 36 hours; IV fluids, pressure care", ok: true, why: "Early surgery lowers mortality.", ref: "Chapter Bhutan note" },
          { t: "Bed rest for 6 weeks", ok: false, harm: 25, pit: "delay-surgery", why: "Bed rest brings pneumonia, clots and sores." },
          { t: "Wait a week for swelling to settle", ok: false, harm: 20, pit: "delay-surgery", why: "Surgery should be within 36 h." },
          { t: "Operate only if no dementia", ok: false, harm: 15, why: "Operate anyway — best pain relief." }
        ] },
      { type: "choose", tag: "Why?", q: "Why are intracapsular fractures replaced rather than fixed?", sec: "patho",
        teach: "Intracapsular → blood supply to the femoral head at risk (AVN); immobility → delirium, pneumonia, VTE, pressure sores.",
        options: [
          { t: "The femoral head's blood supply is torn, so the head may die (AVN)", ok: true, why: "Replacement avoids failed fixation.", ref: "Chapter" },
          { t: "Screws are unavailable", ok: false, why: "Blood supply is the issue." },
          { t: "Older bone heals faster", ok: false, why: "Older bone doesn't heal faster." },
          { t: "Cosmetic reasons", ok: false, why: "Blood supply biology decides." }
        ] },
      { type: "choose", tag: "After", q: "After surgery?", sec: "manage",
        teach: "Full weight-bearing, mobilise day 1, VTE prophylaxis (enoxaparin 40 mg daily), delirium prevention, nutrition; bone protection (alendronate 70 mg weekly once vitamin D/calcium replete) and falls review.",
        options: [
          { t: "Mobilise day 1, enoxaparin 40 mg daily, delirium care, vitamin D then alendronate, falls review", ok: true, why: "Prevents complications and the next fracture.", ref: "Chapter" },
          { t: "Bed rest 2 weeks", ok: false, harm: 20, pit: "delay-surgery", why: "Mobilise on day 1 after surgery." },
          { t: "Restart sleeping tablet", ok: false, harm: 15, why: "Sleeping tablets add falls risk." },
          { t: "Enoxaparin 400 mg", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — enoxaparin is 40 mg." }
        ] }
    ],
    debrief: `<ul><li><b>Short, externally rotated leg</b> after a fall = hip fracture until proven otherwise.</li>
      <li><b>Analgesia:</b> paracetamol + fascia iliaca block (bupivacaine ≤ 2 mg/kg, never above 150 mg).</li>
      <li><b>Surgery within 36 h</b> (transfer); operate even with dementia.</li>
      <li><b>After:</b> mobilise day 1, VTE prophylaxis, delirium care, bone protection, falls review.</li></ul>`
  });

  /* ===================== 4. Lithium toxicity ===================== */
  add({
    id: "lithium-enalapril", chapter: "lithium-toxicity", chapterTitle: "Lithium toxicity",
    title: "Shaky and unsteady", teaser: "A woman on lithium for bipolar disorder started a new blood-pressure tablet last month. Now she has a coarse tremor, is vomiting and staggering.", specialty: "Toxicology", hue: 170, level: 3, diff: 3, band: 3,
    badge: "Stop, Hydrate, Dialyse", diagnosis: "Chronic lithium toxicity (ACE inhibitor interaction)",
    patient: "Woman, 52 years", setting: "District hospital",
    vitals: { Pulse: "88", BP: "116/70", Temp: "36.9 °C", GCS: "14" }, start: 50, target: 80,
    objectives: [
      { t: "Recognise lithium toxicity and its trigger", stages: [3] },
      { t: "Stop, hydrate and refer for levels", stages: [4] },
      { t: "Know dialysis criteria", stages: [6] }
    ],
    pitfalls: [
      { id: "charcoal-li", t: "Activated charcoal for lithium." },
      { id: "continue-li", t: "Continuing lithium or the interacting drug." },
      { id: "miss-dialysis", t: "Missing dialysis criteria." }
    ],
    intro: "<p>A 52-year-old on <b>lithium</b> for bipolar disorder was started on <b>enalapril</b> a month ago. Now she has a <b>coarse tremor</b>, vomiting and is unsteady.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "New medicines", a: "<b>Enalapril; ibuprofen for back pain.</b>", k: "key", why: "Raise lithium levels.", sec: "glance" },
        { t: "Vomiting, diarrhoea, thirst, urine", a: "Vomiting 3 days; passing lots of urine.", k: "key", why: "Dehydration; DI.", sec: "glance" },
        { t: "Overdose?", a: "No.", k: "ok", why: "Chronic vs acute.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Neuro", a: "<b>Coarse tremor, ataxia, drowsy.</b>", k: "key", why: "Neurotoxicity.", sec: "glance" },
        { t: "Hydration", a: "Dry.", k: "key", why: "Hydrate.", sec: "manage" },
        { t: "Thyroid", a: "Small goitre.", k: "ok", why: "Lithium side effect.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Lithium level (JDWNRH)", tier: 3, tat: 480, a: "<b>2.8 mmol/L.</b>", k: "key", why: "Confirms; repeat 6-hourly.", sec: "glance" },
        { t: "Creatinine, sodium", tier: 2, tat: 60, a: "<b>Creatinine 160; Na 147.</b>", k: "key", why: "Kidney function decides dialysis.", sec: "glance" },
        { t: "ECG", tier: 1, tat: 10, a: "Normal.", k: "ok", why: "Dysrhythmia.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Coarse tremor, ataxia, drowsiness, vomiting, after enalapril and ibuprofen.", sec: "glance",
        teach: "Lithium toxicity: GI upset, coarse tremor, ataxia, drowsiness, seizures, DI. Triggers: drugs (ACE inhibitors, NSAIDs, diuretics) and kidney impairment.",
        options: [
          { t: "Chronic lithium toxicity from enalapril and ibuprofen", ok: true, why: "Both reduce lithium excretion.", ref: "Merck; chapter" },
          { t: "Gastroenteritis", ok: false, harm: 15, why: "Coarse tremor and ataxia." },
          { t: "Stroke", ok: false, why: "Symmetric toxic features." },
          { t: "Mania", ok: false, harm: 10, why: "Neurotoxicity, not mania." }
        ] },
      { type: "choose", tag: "Act", q: "What now?", sec: "manage", heal: 15,
        teach: "Stop lithium (and the interacting drugs); IV saline; level 6-hourly; diazepam for seizures. Charcoal doesn't bind lithium.",
        options: [
          { t: "Stop lithium, enalapril and ibuprofen; IV 0.9% saline; repeat levels; refer to JDWNRH", ok: true, why: "This restores lithium excretion.", ref: "Merck; chapter" },
          { t: "Activated charcoal", ok: false, harm: 15, pit: "charcoal-li", why: "Charcoal doesn't bind lithium." },
          { t: "Continue lithium at half dose", ok: false, harm: 20, pit: "continue-li", why: "Stop the drug completely." },
          { t: "Furosemide to flush it out", ok: false, harm: 20, why: "Diuretics raise lithium levels." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do ACE inhibitors and NSAIDs raise lithium?", sec: "patho",
        teach: "Lithium is cleared by the kidney like sodium; drugs that cut kidney perfusion or increase sodium reabsorption raise lithium levels.",
        options: [
          { t: "They reduce kidney clearance, so lithium accumulates", ok: true, why: "Explains interaction checks.", ref: "Chapter" },
          { t: "They contain lithium", ok: false, why: "Kidney clearance of lithium falls." },
          { t: "Liver metabolism", ok: false, why: "Lithium is renally cleared." },
          { t: "No interaction", ok: false, harm: 10, why: "This is a classic interaction." }
        ] },
      { type: "choose", tag: "Dialysis", scene: "<p><b>Another patient</b>: lithium 4.5, creatinine 200, confused.</p>", q: "What now?", sec: "manage",
        teach: "EXTRIP: dialysis recommended with kidney impairment and Li > 4.0, decreased consciousness, seizures or dysrhythmia; suggested if Li > 5.0.",
        options: [
          { t: "Haemodialysis — urgent transfer", ok: true, why: "Kidney impairment with Li > 4 and confusion.", ref: "EXTRIP; chapter" },
          { t: "Fluids only", ok: false, harm: 25, pit: "miss-dialysis", why: "She meets dialysis criteria." },
          { t: "Charcoal", ok: false, harm: 20, pit: "charcoal-li", why: "Charcoal is useless for lithium." },
          { t: "Observe", ok: false, harm: 25, pit: "miss-dialysis", why: "Permanent brain damage risk." }
        ] }
    ],
    debrief: `<ul><li><b>Lithium toxicity:</b> GI upset, coarse tremor, ataxia, drowsiness, seizures.</li>
      <li><b>Triggers:</b> ACE inhibitors, NSAIDs, diuretics, dehydration, kidney impairment.</li>
      <li><b>Stop lithium,</b> IV saline, levels 6-hourly; no charcoal.</li>
      <li><b>Dialysis</b> (EXTRIP): kidney impairment + Li &gt; 4, reduced consciousness, seizures, dysrhythmia; Li &gt; 5.</li></ul>`
  });

  /* ===================== 5. Digoxin toxicity ===================== */
  add({
    id: "digoxin-elderly", chapter: "digoxin-toxicity", chapterTitle: "Digoxin toxicity",
    title: "Yellow vision", teaser: "An elderly man with atrial fibrillation has been vomiting and says everything looks yellow. His pulse is 40. He's on digoxin and a water tablet.", specialty: "Medicine", hue: 55, level: 3, diff: 3, band: 3,
    badge: "Check K, Mg, Creatinine", diagnosis: "Chronic digoxin toxicity",
    patient: "Man, 78 years, 52 kg", setting: "District hospital",
    vitals: { Pulse: "40", BP: "98/60", RR: "18", SpO2: "95%" }, start: 50, target: 80,
    objectives: [
      { t: "Recognise digoxin toxicity", stages: [3] },
      { t: "Stop, correct electrolytes, treat bradycardia", stages: [4] },
      { t: "Know when Fab is needed", stages: [6] }
    ],
    pitfalls: [
      { id: "continue-dig", t: "Continuing digoxin." },
      { id: "ignore-k", t: "Ignoring potassium and magnesium." },
      { id: "miss-fab", t: "Missing life-threatening toxicity." }
    ],
    intro: "<p>A 78-year-old (52 kg) with AF on <b>digoxin and furosemide</b> has been <b>vomiting</b> and confused for 3 days. He says everything looks <b>yellow</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Medicines", a: "<b>Digoxin, furosemide; recent diarrhoea.</b>", k: "key", why: "Low K and kidney injury precipitate toxicity.", sec: "glance" },
        { t: "Vision", a: "<b>Yellow tinge.</b>", k: "key", why: "Classic chronic toxicity.", sec: "glance" },
        { t: "Overdose?", a: "No.", k: "ok", why: "Chronic vs acute.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Pulse", a: "<b>40, regular.</b>", k: "key", why: "Block with AF.", sec: "glance" },
        { t: "Hydration", a: "Dry.", k: "key", why: "Pre-renal injury.", sec: "glance" },
        { t: "Mental state", a: "Confused.", k: "ok", why: "Chronic toxicity.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ECG", tier: 1, tat: 5, a: "<b>AF with slow regular response (complete block).</b>", k: "key", why: "Regularised AF = toxicity.", sec: "glance" },
        { t: "K, Mg, creatinine", tier: 2, tat: 60, a: "<b>K 3.0; Mg 0.6; creatinine 190.</b>", k: "key", why: "Correct K and Mg.", sec: "glance" },
        { t: "Digoxin level (≥ 6 h post-dose)", tier: 3, tat: 480, a: "Sent to JDWNRH.", k: "ok", why: "Timing matters.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Vomiting, confusion, yellow vision, AF with complete block, low K, high creatinine.", sec: "glance",
        teach: "Narrow therapeutic window; toxicity with renal dysfunction, low K or Mg. Chronic: GI upset, confusion, yellow vision, any arrhythmia.",
        options: [
          { t: "Chronic digoxin toxicity precipitated by low K, low Mg and kidney injury", ok: true, why: "All the usual triggers are present.", ref: "Merck" },
          { t: "Stroke", ok: false, why: "Visual and GI toxic features." },
          { t: "Gastroenteritis only", ok: false, harm: 15, why: "Block and yellow vision point to digoxin." },
          { t: "Normal AF", ok: false, harm: 15, why: "A rate of 40 with block isn't normal." }
        ] },
      { type: "choose", tag: "Act", q: "What now?", sec: "manage", heal: 15,
        teach: "Stop digoxin; correct K and Mg (magnesium sulfate); atropine for bradycardia while waiting; Fab for life-threatening toxicity. Stop furosemide; fluids for AKI.",
        options: [
          { t: "Stop digoxin and furosemide, replace potassium and magnesium, IV fluids, atropine if symptomatic, monitor", ok: true, why: "Removes drug and corrects triggers.", ref: "Merck; chapter" },
          { t: "Continue digoxin for AF", ok: false, harm: 25, pit: "continue-dig", why: "Stop the drug completely." },
          { t: "More furosemide", ok: false, harm: 20, pit: "ignore-k", why: "More diuretic worsens low K and AKI." },
          { t: "Ignore K of 3.0", ok: false, harm: 20, pit: "ignore-k", why: "Low potassium worsens toxicity." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does low potassium worsen digoxin toxicity?", sec: "patho",
        teach: "Digoxin binds the Na/K-ATPase at the potassium site; low K increases binding and toxicity; kidney failure reduces clearance.",
        options: [
          { t: "Digoxin and potassium compete for the same pump site; low K lets more digoxin bind", ok: true, why: "This explains replacing potassium.", ref: "Merck" },
          { t: "It doesn't", ok: false, harm: 10, why: "Low potassium worsens toxicity." },
          { t: "K speeds absorption", ok: false, why: "It's competition for pump binding." },
          { t: "Liver metabolism", ok: false, why: "Kidney clearance and pump binding matter." }
        ] },
      { type: "choose", tag: "Fab", scene: "<p><b>Another patient</b>: acute digoxin overdose, VT, K 6.1.</p>", q: "What now?", sec: "manage",
        teach: "Fab for VT/VF, asystole, symptomatic high-grade block, or K > 5 in acute overdose (consensus); 1–2 vials, repeat. Availability limited — check JDWNRH pharmacy. Calcium for hyperkalaemia is not banned.",
        options: [
          { t: "Digoxin Fab urgently (via JDWNRH); treat hyperkalaemia conventionally", ok: true, why: "Life-threatening toxicity.", ref: "Merck; chapter" },
          { t: "Wait for a level", ok: false, harm: 25, pit: "miss-fab", why: "Treat now; don't wait for a level." },
          { t: "Potassium supplement", ok: false, harm: 25, why: "She is already hyperkalaemic." },
          { t: "More digoxin", ok: false, harm: 30, why: "More digoxin is obviously harmful." }
        ] }
    ],
    debrief: `<ul><li><b>Digoxin toxicity:</b> GI upset, confusion, yellow vision, any arrhythmia (regularised AF, block).</li>
      <li><b>Triggers:</b> renal impairment, low K or Mg, diuretics.</li>
      <li><b>Stop digoxin,</b> correct K and Mg, atropine for bradycardia.</li>
      <li><b>Fab</b> for VT/VF, asystole, symptomatic high-grade block, K &gt; 5 in acute overdose.</li></ul>`
  });
})();
