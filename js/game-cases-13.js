/* Clinical Quest cases, set 13 (16 Dec 2026): aortic dissection, mushroom poisoning, drowning, subarachnoid haemorrhage.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources.
   Points a chapter marks NOT VERIFIED are left out. Patient names are left out. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {
    dissectionCt: {src: "images/htn-dissection-ct.png",cap: "CT angiogram: an intimal flap divides the aorta into true and false lumens",by: "James Heilman, MD",lic: "CC BY-SA 3.0",page: "https://commons.wikimedia.org/wiki/File:DissectionCT.png"},
    amanita: {src: "images/amanita-phalloides.jpg",cap: "Death cap (Amanita phalloides): appearance varies; never use a picture to decide a mushroom is safe",by: "George Chernilevsky",lic: "Public domain",page: "https://commons.wikimedia.org/wiki/File:Amanita_phalloides_2011_G1.jpg"},
    drowning: {src: "images/drowning-chain.jpg",cap: "Drowning chain of survival: prevention and safe rescue come before CPR",by: "David Szpilman",lic: "CC BY-SA 4.0",page: "https://commons.wikimedia.org/wiki/File:Drowning_chain_of_survival_2014.jpg"}
  };

  /* ===================== 1. Aortic dissection: tearing pain between the shoulders ===================== */
  add({
    id: "dissection-tear", chapter: "aortic-aneurysm-dissection", chapterTitle: "Aortic Aneurysm and Aortic Dissection",
    title: "Between the shoulder blades", teaser: "Sudden tearing pain in a man with high blood pressure, and the two arms disagree.", specialty: "Cardiology", hue: 0, level: 3, diff: 4, band: 5,
    badge: "Tear Detector", diagnosis: "Acute Stanford type B aortic dissection",
    patient: "Man, 58 years, hypertensive", setting: "Regional referral hospital emergency room, with CT",
    vitals: { Pulse: "104", "BP right": "170/90", SpO2: "97%" }, start: 55, target: 80,
    decay: { grace: 75, every: 15, drop: 5, why: "Shear stress on the torn aorta kept rising while the pressure and heart rate stayed high." },
    objectives: [
      { t: "Recognise aortic dissection from the history and examination", stages: [3, 4] },
      { t: "Never thrombolyse a possible dissection: check pulses, arms, murmur and mediastinum", stages: [4] },
      { t: "Control heart rate and BP to target, beta-blocker first", stages: [6, 7, 8] },
      { t: "Know type A versus type B and when type B needs intervention", stages: [5, 10, 11] },
      { t: "Manage a ruptured aneurysm with permissive hypotension, and refer elective AAAs on time", stages: [12, 13] }
    ],
    pitfalls: [
      { id: "lysis", t: "Thrombolysis for 'MI' with a pulse deficit: fatal in dissection." },
      { id: "vasodilator-first", t: "Nitroprusside before a beta-blocker: reflex tachycardia raises shear stress." },
      { id: "fluids-rupture", t: "Aggressive fluids in a ruptured aneurysm: more bleeding." },
      { id: "renal-colic", t: "Calling it renal colic in an older smoker: a leaking AAA is missed." }
    ],
    intro: "<p>A 58-year-old man with long-standing high blood pressure arrives grey and sweating. An hour ago, lifting a sack of rice, he felt a <b>sudden, tearing pain between his shoulder blades</b>.</p>",
    stages: [
      { type: "history", q: "Take a fast, focused history.", hint: "Each question takes about 1 minute.", items: [
        { t: "Describe the pain: how did it start and where is it?", a: "Sudden, the worst at the very start, tearing, between the shoulder blades. It has moved lower down the back.", k: "key", min: 1, why: "Abrupt, excruciating tearing chest or interscapular pain that migrates is the classic dissection story.", sec: "presentation" },
        { t: "Any fainting, weakness, numbness or difficulty speaking?", a: "No.", k: "key", min: 1, why: "Syncope occurs in up to 20%; stroke and paraplegia are signs of malperfusion.", sec: "presentation" },
        { t: "Is his blood pressure treated?", a: "Diagnosed years ago; he stopped his tablets last year.", k: "key", min: 1, why: "Hypertension is present in more than two-thirds of dissections.", sec: "overview" },
        { t: "Any family history of Marfan syndrome or early aortic disease?", a: "No.", k: "ok", min: 1, why: "Marfan and Ehlers-Danlos cause dissection at 20–40 years.", sec: "populations" },
        { t: "Diet and exercise habits", a: "Salty food, little exercise.", k: "low", min: 1, why: "Useful later for prevention, not now." }
      ] },
      { type: "exam", q: "Examine him quickly.", hint: "Each step takes about 1 minute.", items: [
        { t: "Blood pressure in both arms", a: "<b>Right 170/90, left 125/80.</b>", k: "key", min: 1, why: "An arm BP difference of more than 30 mmHg is a sign of dissection.", sec: "presentation" },
        { t: "Pulses: radial, femoral, both sides", a: "Left radial pulse weaker than the right. Femoral pulses present.", k: "key", min: 1, why: "A pulse deficit occurs in 20–30% of dissections.", sec: "presentation" },
        { t: "Heart sounds: a new murmur?", a: "No diastolic murmur.", k: "key", min: 1, why: "An aortic regurgitation murmur suggests the ascending aorta (type A) is involved.", sec: "presentation" },
        { t: "Legs: power and sensation", a: "Normal.", k: "ok", min: 1, why: "Leg weakness would mean spinal malperfusion.", sec: "complications" },
        { t: "Abdomen", a: "Soft, non-tender, no pulsatile mass.", k: "ok", min: 1, why: "Looks for gut ischaemia and an abdominal aneurysm.", sec: "presentation" }
      ] },
      { type: "tests", q: "Choose your investigations.", items: [
        { t: "ECG", tier: 1, tat: 5, a: "Sinus tachycardia, left ventricular hypertrophy. No ST elevation.", k: "key", why: "Look for MI: dissection can itself cause an inferior MI if it reaches the right coronary artery.", sec: "invest" },
        { t: "Chest X-ray", tier: 2, tat: 20, a: "<b>Widened mediastinum</b>; small left pleural effusion.", k: "key", why: "A wide mediastinum and a left effusion support dissection.", sec: "invest" },
        { t: "CT angiogram of the aorta", tier: 3, tat: 60, a: "Intimal flap starting <b>beyond the left subclavian artery</b>; the ascending aorta is normal.", img: IMG.dissectionCt, k: "key", why: "CT angiography is the first-line test for dissection.", sec: "invest" },
        { t: "FBC, group and cross-match 4–6 units, renal function, lactate", tier: 2, tat: 45, a: "Hb 13.6; creatinine normal; lactate 1.6. Blood cross-matched.", k: "ok", why: "Cross-match 4–6 units if surgery is likely; lactate and LDH for gut involvement.", sec: "invest" },
        { t: "Troponin", tier: 2, tat: 60, a: "Normal.", k: "ok", why: "Part of the chest-pain work-up; a raised troponin would not exclude dissection.", sec: "invest" },
        { t: "Exercise stress test", tier: 2, tat: 30, a: "Stopped: severe pain and rising BP.", k: "harm", harm: 20, why: "Exercising a torn aorta raises shear stress and can cause rupture." }
      ] },
      { type: "choose", tag: "Differential diagnosis", multi: true, q: "Which other diagnoses must you consider? Select all that apply.", sec: "ddx",
        teach: "Tearing chest or back pain has several mimics; each has its own clue. The most dangerous confusion is with acute coronary syndrome, because thrombolysis is fatal in dissection.", options: [
        { t: "Acute coronary syndrome", ok: true, why: "ECG and troponin; but dissection can cause an inferior MI." },
        { t: "Pulmonary embolism", ok: true, why: "Hypoxia and a DVT." },
        { t: "Pericarditis", ok: true, why: "Positional pain and a rub." },
        { t: "Perforated ulcer or pancreatitis", ok: true, why: "Peritonism, free air, lipase." },
        { t: "Mechanical back pain", ok: true, why: "No shock, and the patient moves freely." },
        { t: "Migraine", ok: false, why: "Migraine does not cause tearing chest or back pain." }
      ] },
      { type: "choose", tag: "Safety check", q: "A colleague says, 'Chest pain and a high BP: let's thrombolyse in case it's an MI.' What do you check first?", sec: "ddx",
        teach: "Before any thrombolysis for chest pain, check the pulses, the BP in both arms, an aortic regurgitation murmur and the mediastinum. Dissection can mimic, and even cause, an MI.", options: [
        { t: "Pulses, BP in both arms, an aortic regurgitation murmur and the mediastinum; here they point to dissection, so no thrombolysis", ok: true, why: "Thrombolysis for 'MI' with a pulse deficit is fatal in dissection.", ref: "Merck 2024 (aortic dissection)" },
        { t: "Nothing: thrombolysis is safe if the ECG is unclear", ok: false, harm: 30, pit: "lysis", why: "Thrombolysing a dissection causes fatal bleeding." },
        { t: "Only the troponin", ok: false, harm: 15, pit: "lysis", why: "A normal or raised troponin does not separate MI from dissection." },
        { t: "Give half-dose tenecteplase to be safe", ok: false, harm: 30, pit: "lysis", why: "Any fibrinolytic is dangerous in dissection." }
      ] },
      { type: "choose", tag: "Diagnosis", q: "The CT shows a flap beginning beyond the left subclavian artery. What is it?", sec: "overview", heal: 5,
        teach: "Stanford A involves the ascending aorta and needs surgery. Stanford B involves only the descending aorta (beyond the left subclavian) and is usually treated medically.", options: [
        { t: "Stanford type B aortic dissection", ok: true, why: "Descending aorta only, beyond the left subclavian artery.", ref: "Merck 2024" },
        { t: "Stanford type A aortic dissection", ok: false, harm: 10, why: "Type A involves the ascending aorta, which is normal here." },
        { t: "Abdominal aortic aneurysm", ok: false, why: "An AAA is a dilated aorta of 3 cm or more, usually infrarenal, not an intimal flap." },
        { t: "Acute coronary syndrome", ok: false, harm: 15, why: "The CT shows a dissection flap; the ECG has no ST elevation." }
      ] },
      { type: "choose", tag: "Targets", q: "What heart rate and blood pressure do you aim for?", sec: "manage",
        teach: "In acute dissection aim for a heart rate of 60–80 and a systolic BP of 120 or less: the lowest that keeps brain, heart and kidneys perfused.", options: [
        { t: "Heart rate 60–80/min and systolic BP 120 mmHg or less", ok: true, why: "Lowering the rate and pressure reduces shear stress on the torn wall.", ref: "Merck 2024" },
        { t: "Systolic BP under 160 mmHg", ok: false, harm: 10, why: "Too high: the target is 120 or less." },
        { t: "MAP 65 mmHg, as in sepsis", ok: false, why: "The dissection targets are heart rate 60–80 and SBP 120 or less, while keeping organs perfused." },
        { t: "No target: just relieve the pain", ok: false, harm: 15, why: "Rate and pressure control is the core of medical treatment." }
      ] },
      { type: "choose", tag: "Drug order", q: "Which drug strategy is right?", sec: "manage", heal: 15,
        teach: "IV beta-blocker first. If the SBP is still above 110, add nitroprusside. Never a vasodilator without beta-blockade: the reflex tachycardia worsens shear stress. Verapamil or diltiazem if a beta-blocker is not tolerated.", options: [
        { t: "IV beta-blocker first; add nitroprusside only if the SBP stays above 110 after beta-blockade", ok: true, why: "The beta-blocker lowers the rate and the force of ejection before any vasodilator is added.", ref: "Merck 2024" },
        { t: "Nitroprusside first to bring the BP down fast", ok: false, harm: 20, pit: "vasodilator-first", why: "A vasodilator alone causes reflex tachycardia and raises shear stress." },
        { t: "Diltiazem first for everyone", ok: false, why: "Verapamil or diltiazem is the alternative when a beta-blocker is not tolerated." },
        { t: "Sublingual nifedipine", ok: false, harm: 10, why: "A vasodilator without beta-blockade causes reflex tachycardia." }
      ] },
      { type: "choose", tag: "Scene", scene: "<p>Overnight, a new doctor has started nitroprusside alone. His heart rate is now <b>110</b> and the pain is worse.</p>",
        vitals: { Pulse: "110" }, q: "What do you do?", sec: "scenarios",
        teach: "Dissection with a fast heart rate on nitroprusside alone: stop or hold the vasodilator and start the IV beta-blocker first.", options: [
        { t: "Hold the nitroprusside and start the IV beta-blocker first", ok: true, why: "Beta-blockade must come before any vasodilator.", ref: "Merck 2024" },
        { t: "Increase the nitroprusside", ok: false, harm: 20, pit: "vasodilator-first", why: "More vasodilator, more reflex tachycardia, more shear stress." },
        { t: "Give a fluid bolus for the tachycardia", ok: false, harm: 10, why: "The tachycardia is a reflex to the vasodilator, not hypovolaemia." },
        { t: "Stop everything and observe", ok: false, harm: 10, why: "He still needs rate and pressure control." }
      ] },
      { type: "choose", tag: "Supportive care", multi: true, q: "What else does he need? Select all that apply.", sec: "manage",
        teach: "Acute dissection: ICU, an arterial line, a urinary catheter, IV opioid for pain, intubation if unstable, cross-matched blood, and early surgical and cardiothoracic advice.", options: [
        { t: "ICU care with an arterial line", ok: true, why: "Continuous BP to titrate the drugs." },
        { t: "Urinary catheter", ok: true, why: "Urine output shows kidney perfusion." },
        { t: "IV opioid for the pain", ok: true, why: "Pain drives the heart rate and BP up." },
        { t: "Early call to the cardiothoracic or vascular surgeon", ok: true, why: "Aortic surgery or endovascular repair may need referral, even abroad: arrange it early." },
        { t: "Aspirin and heparin as for ACS", ok: false, harm: 20, why: "Antithrombotics are dangerous in a bleeding, torn aorta." }
      ] },
      { type: "choose", tag: "Type B care", multi: true, q: "Type B is usually treated medically. When would he need endovascular repair? Select all that apply.", sec: "manage",
        teach: "Type A → urgent surgery (mortality about 20%). Type B → medical; endovascular repair for malperfusion, persistent pain or hypertension, expansion, extension or rupture.", options: [
        { t: "Malperfusion of a branch (gut, kidney, spine, limb)", ok: true, why: "An indication for endovascular repair.", ref: "Merck 2024" },
        { t: "Persistent pain or hypertension despite treatment", ok: true, why: "An indication for endovascular repair." },
        { t: "Expansion, extension or rupture", ok: true, why: "An indication for endovascular repair." },
        { t: "Age over 55", ok: false, why: "Age alone is not an indication." },
        { t: "Every type B dissection", ok: false, why: "Uncomplicated type B is treated medically." }
      ] },
      { type: "choose", tag: "Complication", scene: "<p><b>Day 2.</b> He suddenly cannot move his legs.</p>",
        q: "What has happened?", sec: "scenarios",
        teach: "Sudden leg weakness in dissection is spinal malperfusion: call the surgical or endovascular team urgently.", options: [
        { t: "Spinal malperfusion: urgent surgical or endovascular team", ok: true, why: "The dissection has cut off the spinal blood supply.", ref: "Merck 2024" },
        { t: "A stroke: thrombolyse", ok: false, harm: 30, pit: "lysis", why: "Never thrombolyse a dissection." },
        { t: "Anxiety: reassure", ok: false, harm: 15, why: "Sudden paraplegia is never anxiety." },
        { t: "A side effect of the beta-blocker", ok: false, harm: 10, why: "Beta-blockers do not cause paraplegia; malperfusion does." }
      ] },
      { type: "choose", tag: "Second patient", scene: "<p>Next: a 72-year-old smoker with sudden <b>back pain</b>, BP <b>80/50</b>, pulse 124, and a <b>pulsatile abdominal mass</b>.</p>",
        vitals: { Pulse: "124", "BP right": "80/50" }, q: "What do you do?", sec: "manage",
        teach: "Ruptured AAA: large-bore access, cross-match, call the vascular team, restrict fluids (permissive hypotension) during transfer, and leave within 30 minutes of acceptance.", options: [
        { t: "Ruptured AAA: large-bore access, cross-match, call the vascular team, restrict fluids and leave within 30 minutes of acceptance", ok: true, why: "Permissive hypotension limits bleeding until the aorta is clamped.", ref: "NICE NG156" },
        { t: "Three litres of saline to bring the BP to normal", ok: false, harm: 20, pit: "fluids-rupture", why: "Aggressive fluids increase bleeding from the rupture." },
        { t: "Renal colic: diclofenac and observe", ok: false, harm: 25, pit: "renal-colic", why: "Shock with a pulsatile mass in an older smoker is a ruptured AAA until proven otherwise." },
        { t: "CT tomorrow morning", ok: false, harm: 20, why: "Rupture kills within hours." }
      ] },
      { type: "choose", tag: "Elective AAA", q: "A 66-year-old man has an incidental, painless 5.8 cm AAA on ultrasound. What do you do?", sec: "manage",
        teach: "Asymptomatic AAA: refer 3.0–5.4 cm within 12 weeks, 5.5 cm or more within 2 weeks. Repair if symptomatic, 5.5 cm or more, or over 4.0 cm and grown more than 1 cm in a year. Stop smoking and treat BP.", options: [
        { t: "Refer to the vascular service within 2 weeks; stop smoking and control BP", ok: true, why: "5.5 cm or more meets the repair threshold.", ref: "NICE NG156" },
        { t: "Repeat the ultrasound in a year", ok: false, harm: 10, why: "At 5.8 cm the rupture risk is high: refer within 2 weeks." },
        { t: "Refer within 12 weeks", ok: false, why: "12 weeks is for 3.0–5.4 cm aneurysms." },
        { t: "No action while painless", ok: false, harm: 15, why: "Size, not pain, drives the decision; rupture is often the first symptom." }
      ] },
      { type: "choose", tag: "Principle", q: "Why must the beta-blocker come before the vasodilator?", sec: "pearls",
        teach: "A vasodilator alone triggers reflex tachycardia, which raises the shear stress that drives the tear.", options: [
        { t: "A vasodilator alone causes reflex tachycardia, which raises shear stress on the torn aorta", ok: true, why: "Beta-blockade blunts that reflex first.", ref: "Merck 2024" },
        { t: "Beta-blockers dissolve the false lumen", ok: false, why: "They reduce the force on the wall; they do not dissolve anything." },
        { t: "The order does not matter", ok: false, pit: "vasodilator-first", why: "Nitroprusside before a beta-blocker raises shear stress." },
        { t: "Vasodilators are never used in dissection", ok: false, why: "Nitroprusside is added after beta-blockade if the SBP stays above 110." }
      ] }
    ],
    debrief: `<ul><li><b>Tearing pain, maximal at onset, migrating</b>; arm BP difference over 30 mmHg, pulse deficit, AR murmur, wide mediastinum → CT angiogram.</li>
      <li><b>Never thrombolyse</b> chest pain until pulses, both-arm BPs, a murmur and the mediastinum are checked: dissection can cause an inferior MI.</li>
      <li><b>Targets:</b> HR 60–80, SBP 120 or less. <b>IV beta-blocker first</b>; nitroprusside only after beta-blockade if SBP stays above 110; verapamil or diltiazem if beta-blockers are not tolerated.</li>
      <li><b>Type A</b> → surgery. <b>Type B</b> → medical; endovascular repair for malperfusion, persistent pain or hypertension, expansion, extension or rupture.</li>
      <li><b>Ruptured AAA:</b> permissive hypotension, cross-match, vascular team, leave within 30 minutes. Elective AAA 5.5 cm or more: refer within 2 weeks.</li>
      <li><b>Note:</b> the chapter could not confirm IV labetalol on the NEML (the SAH chapter lists it): check local stock.</li></ul>`
  });

  /* ===================== 2. Mushroom poisoning: the monsoon curry ===================== */
  add({
    id: "mushroom-curry", chapter: "mushroom-poisoning", chapterTitle: "Mushroom Poisoning",
    title: "The shamu curry", teaser: "Vomiting began ten hours after a wild mushroom dinner. By tomorrow she will feel better.", specialty: "Toxicology", hue: 90, level: 3, diff: 3, band: 3,
    badge: "Spore Sleuth", diagnosis: "Amatoxin mushroom poisoning with a family cluster",
    patient: "Woman, 40 years, 60 kg", setting: "District hospital, Zhemgang · monsoon",
    vitals: { Pulse: "112", BP: "96/62", Temp: "36.8 °C" }, start: 60, target: 90,
    decay: { grace: 85, every: 20, drop: 4, why: "Dehydration and falling glucose went uncorrected while the liver injury progressed." },
    objectives: [
      { t: "Use the onset time to separate benign from dangerous mushroom poisoning", stages: [3, 4] },
      { t: "Treat suspected amatoxin: fluids, glucose, NAC by the 21-hour regimen, liver tests, early referral", stages: [5, 6] },
      { t: "Trace everyone who shared the meal", stages: [7] },
      { t: "Recognise the day 2–3 false recovery", stages: [8, 9] },
      { t: "Treat muscarinic mushroom poisoning with atropine at the right dose", stages: [10, 11, 12] }
    ],
    pitfalls: [
      { id: "false-recovery", t: "Discharging when the vomiting stops: the amatoxin 'false recovery' comes before liver failure." },
      { id: "glucose", t: "Missing hypoglycaemia: coma and death. Check glucose every few hours." },
      { id: "folk", t: "Trusting folk tests (silver spoon, peeling): they are unreliable." },
      { id: "index-only", t: "Treating only the index patient: others from the meal deteriorate." }
    ],
    intro: "<p>A 40-year-old woman is brought in with <b>severe vomiting and watery diarrhoea</b>. Yesterday evening the family cooked a curry of wild mushrooms (shamu) that her husband picked in the forest.</p>",
    stages: [
      { type: "history", q: "Take a focused history. One question matters most.", items: [
        { t: "When did they eat, and when did the symptoms start?", a: "Dinner at 8 pm. Vomiting began about <b>10 hours later</b>, at 6 am.", k: "key", why: "Onset 6 hours or more after eating means serious poisoning: think amatoxin. Onset within 2 hours is usually benign.", sec: "glance" },
        { t: "Who else ate the curry?", a: "Her husband and their two children. The children are vomiting too.", k: "key", why: "Family clusters occur: find, assess and observe everyone who shared the meal.", sec: "manage" },
        { t: "What are the symptoms?", a: "Profuse watery diarrhoea, vomiting, cramping pain. No drooling or sweating.", k: "key", why: "Amatoxin phase 1 (6–24 h): severe watery diarrhoea, vomiting, dehydration, hypoglycaemia.", sec: "presentation" },
        { t: "Are any mushrooms or leftovers kept?", a: "Some uncooked ones are in a basket at home.", k: "ok", why: "Keep remnants for identification by a botanist or mycologist.", sec: "invest" },
        { t: "Did they test the mushrooms first?", a: "Her husband put a silver spoon in the pot; it did not turn black, so they thought they were safe.", k: "ok", why: "Folk tests are unreliable: no home test separates edible from poisonous mushrooms.", sec: "overview" },
        { t: "Does she drink alcohol?", a: "Rarely.", k: "low", why: "It does not change the plan." }
      ] },
      { type: "exam", q: "Examine her.", items: [
        { t: "Hydration, pulse and BP", a: "Dry mouth, cool hands. Pulse 112, BP 96/62.", k: "key", why: "Dehydration from the gut phase needs IV fluids.", sec: "presentation" },
        { t: "Muscarinic signs: pupils, sweating, drooling, wheeze, pulse", a: "Normal pupils, no sweating or drooling, chest clear.", k: "key", why: "Muscarinic poisoning starts early with sweating, salivation, small pupils and a slow pulse; it is absent here.", sec: "presentation" },
        { t: "Skin and eyes for jaundice; any bleeding", a: "No jaundice, no bleeding yet.", k: "ok", why: "Jaundice and bleeding mark phase 3 (day 3–5).", sec: "presentation" },
        { t: "Abdomen", a: "Mild diffuse tenderness, no guarding.", k: "ok", why: "Consistent with gastroenteritis-like phase 1.", sec: "presentation" },
        { t: "Visual fields", a: "Normal.", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Choose your investigations.", items: [
        { t: "Bedside blood glucose", tier: 1, tat: 2, a: "<b>Low.</b>", k: "key", why: "Hypoglycaemia occurs with amatoxin; check glucose repeatedly.", sec: "invest" },
        { t: "LFT (ALT/AST, bilirubin) and INR", tier: 2, tat: 60, a: "ALT 85 U/L (mildly raised); INR 1.1.", k: "key", why: "Liver injury peaks on day 2–4: take a baseline and repeat 12–24-hourly.", sec: "invest" },
        { t: "Kidney function and electrolytes", tier: 2, tat: 60, a: "Urea raised; potassium low-normal.", k: "key", why: "Dehydration and nephrotoxic species injure the kidneys.", sec: "invest" },
        { t: "Full blood count", tier: 2, tat: 30, a: "Haemoconcentrated.", k: "ok", why: "Part of the STG work-up.", sec: "invest" },
        { t: "CK", tier: 2, tat: 60, a: "Normal.", k: "low", why: "Useful for the myotoxic species (24–72 h), not this picture." }
      ] },
      { type: "choose", tag: "Risk", img: IMG.amanita, q: "What does the 10-hour gap between eating and vomiting tell you?", sec: "patho", heal: 5,
        teach: "Treat by syndrome and onset time, not by guessing the species. Onset within 2 hours is usually benign; 6 hours or more means serious poisoning, amatoxin until proven otherwise (6–12 h, up to 24–36 h).", options: [
        { t: "Serious poisoning: treat as amatoxin until proven otherwise and admit", ok: true, why: "Late onset (6 hours or more) predicts the deadly amatoxin course.", ref: "Bhutan STG 2024 §1.4.13; Merck 2026" },
        { t: "A simple gut irritant: oral fluids and home", ok: false, harm: 20, why: "Gut irritants start within 2 hours and settle in 24 hours. Late onset is the danger sign." },
        { t: "It depends on the species, so wait for a mycologist", ok: false, harm: 10, why: "Species identification is hard even for experts; act on the onset time." },
        { t: "Hallucinogenic mushrooms", ok: false, why: "Psilocybin acts within 15–30 minutes with hallucinations." }
      ] },
      { type: "choose", tag: "Charcoal", q: "Do you give activated charcoal now?", sec: "manage",
        teach: "Activated charcoal is given within 1 hour of ingestion, if the airway is safe.", options: [
        { t: "No: it is now 10 hours after eating; charcoal is for within 1 hour", ok: true, why: "Too late to help.", ref: "Bhutan STG 2024 §1.4.13" },
        { t: "Yes, repeated doses every 4 hours whatever the time", ok: false, why: "This guide uses a single dose within 1 hour (Merck mentions repeated doses for amatoxin, but the STG plan is used)." },
        { t: "Yes, and induce vomiting too", ok: false, harm: 10, why: "She is vomiting and dehydrated already; inducing more vomiting adds harm." },
        { t: "Only if the mushroom is identified", ok: false, why: "Charcoal depends on the timing, not the species." }
      ] },
      { type: "choose", tag: "Treatment", multi: true, q: "What do you start? Select all that apply.", sec: "manage", heal: 15,
        teach: "Late onset or rising ALT/INR: admit and treat as amatoxin. IV fluids, repeated glucose, acetylcysteine by the 21-hour regimen, LFT and INR every 12–24 hours, and early referral to an ICU or liver unit (transplant is the definitive option).", options: [
        { t: "IV fluids for the dehydration", ok: true, why: "Treat the gut-phase losses.", ref: "Bhutan STG 2024 §1.4.13" },
        { t: "IV glucose now, and glucose checks every few hours", ok: true, why: "Hypoglycaemia causes coma and death." },
        { t: "Acetylcysteine by the 21-hour regimen", ok: true, why: "The STG plan for amatoxin; NAC is on the NEML and safe." },
        { t: "LFT and INR every 12–24 hours", ok: true, why: "Liver injury peaks on day 2–4." },
        { t: "Call the ICU or liver unit early", ok: true, why: "Transplant is the definitive option in liver failure." },
        { t: "Atropine", ok: false, harm: 5, why: "Atropine is for muscarinic signs, which she does not have." },
        { t: "Plan discharge once the vomiting stops", ok: false, harm: 15, pit: "false-recovery", why: "Day 2–3 'recovery' comes before liver failure." }
      ] },
      { type: "choose", tag: "Drug dose", q: "She weighs 60 kg. What is the 21-hour acetylcysteine regimen?", sec: "drugs",
        teach: "Acetylcysteine (STG, the paracetamol regimen): 150 mg/kg over 1 hour, then 50 mg/kg over 4 hours, then 100 mg/kg over 16 hours.", options: [
        { t: "9 g over 1 h, then 3 g over 4 h, then 6 g over 16 h", ok: true, why: "150, 50 and 100 mg/kg × 60 kg.", ref: "Bhutan STG 2024" },
        { t: "900 mg over 1 h, then 300 mg over 4 h, then 600 mg over 16 h", ok: false, harm: 10, why: "A tenfold error." },
        { t: "6 g over 1 h, then 3 g over 4 h, then 9 g over 16 h", ok: false, harm: 5, why: "The first and last bags are swapped: 150 mg/kg first, 100 mg/kg last." },
        { t: "A single 600 mg tablet daily", ok: false, harm: 10, why: "That is not the IV 21-hour regimen." }
      ] },
      { type: "choose", tag: "Cluster", multi: true, q: "What about the rest of the family? Select all that apply.", sec: "manage",
        teach: "Find, assess and observe everyone who shared the meal, and keep the remnants for identification.", options: [
        { t: "Bring in the husband and both children now for assessment, glucose and liver tests", ok: true, why: "Others from the meal deteriorate if missed.", ref: "Bhutan STG 2024" },
        { t: "Keep the remaining mushrooms for identification", ok: true, why: "A botanist or mycologist may identify the species." },
        { t: "Only treat whoever is worst", ok: false, harm: 10, pit: "index-only", why: "Everyone who ate is at risk, whatever they feel now." },
        { t: "Tell the husband the silver-spoon test proves the rest are safe to eat", ok: false, harm: 10, pit: "folk", why: "Folk tests are unreliable." }
      ] },
      { type: "choose", tag: "Day 2", scene: "<p><b>Day 2.</b> She feels much better: the vomiting has stopped and she wants to go home. ALT is now <b>1,800 U/L</b> and INR <b>1.8</b>.</p>",
        vitals: { Pulse: "92", BP: "110/70" }, q: "What do you do?", sec: "presentation",
        teach: "Amatoxin phase 2 (day 2–3): apparent improvement while the transaminases rise. Phase 3 (day 3–5): jaundice, bleeding, confusion, low urine.", options: [
        { t: "This is the false recovery: do not discharge; continue NAC and transfer to an ICU or liver unit", ok: true, why: "Rising ALT and INR while she feels better is the amatoxin trap.", ref: "Merck 2026; Toxins 2026" },
        { t: "She is better: discharge with follow-up next week", ok: false, harm: 25, pit: "false-recovery", why: "Liver failure follows within days." },
        { t: "Stop the NAC now that the vomiting has stopped", ok: false, harm: 10, why: "The liver injury is getting worse, not better." },
        { t: "Repeat the tests in a week", ok: false, harm: 15, why: "LFT and INR every 12–24 hours until falling." }
      ] },
      { type: "choose", tag: "Outcome", q: "If she develops liver failure, what is the definitive treatment?", sec: "manage",
        teach: "Supportive care and NAC buy time; liver transplant is the definitive option for amatoxin liver failure.", options: [
        { t: "Liver transplantation, at a liver unit", ok: true, why: "The definitive option.", ref: "Merck 2026" },
        { t: "High-dose penicillin cures it", ok: false, why: "Merck lists penicillin, NAC and silibinin as unproved antidotes." },
        { t: "Activated charcoal on day 3", ok: false, why: "Charcoal works only within 1 hour of ingestion." },
        { t: "Nothing helps; stop all care", ok: false, harm: 10, why: "Supportive care and referral save lives." }
      ] },
      { type: "choose", tag: "Second patient", scene: "<p>A farmer is brought in <b>30 minutes</b> after eating mushrooms: drooling, sweating, tearful, <b>small pupils</b>, wheezy, pulse <b>44</b>.</p>",
        vitals: { Pulse: "44" }, q: "What do you give?", sec: "manage",
        teach: "Muscarinic mushroom poisoning (onset within 2 hours): atropine 0.5–1 mg IV in adults (child 0.02 mg/kg), repeated until secretions dry.", options: [
        { t: "Atropine 0.5–1 mg IV, repeated until secretions dry", ok: true, why: "Reverses the muscarinic effects.", ref: "Bhutan STG 2024 §1.4.13" },
        { t: "Acetylcysteine by the 21-hour regimen", ok: false, why: "Early muscarinic signs need atropine; NAC is for amatoxin." },
        { t: "Atropine 10 mg IV", ok: false, harm: 10, why: "A tenfold overdose: give 0.5–1 mg and repeat as needed." },
        { t: "Salbutamol alone for the wheeze", ok: false, harm: 5, why: "The bronchorrhoea and slow pulse need atropine." }
      ] },
      { type: "choose", tag: "Drug dose", q: "His 15 kg child has the same signs. What atropine dose?", sec: "drugs",
        teach: "Child atropine for muscarinic poisoning: 0.02 mg/kg IV, repeat as needed.", options: [
        { t: "0.3 mg IV (0.02 mg/kg), repeated as needed", ok: true, why: "0.02 × 15 = 0.3 mg.", ref: "Bhutan STG 2024" },
        { t: "3 mg IV", ok: false, harm: 15, why: "A tenfold overdose." },
        { t: "1 mg IV, the adult dose", ok: false, harm: 5, why: "Children are dosed by weight." },
        { t: "0.03 mg IV", ok: false, harm: 5, why: "A tenfold underdose." }
      ] },
      { type: "choose", tag: "Mimic", q: "How do you tell muscarinic mushroom poisoning from organophosphate poisoning?", sec: "ddx",
        teach: "Organophosphates cause muscarinic plus nicotinic signs (fasciculation) and a low cholinesterase; muscarinic mushrooms do not cause fasciculation.", options: [
        { t: "Organophosphates add nicotinic signs (fasciculation) and a low cholinesterase", ok: true, why: "The nicotinic features point to organophosphate.", ref: "Chapter differential diagnosis" },
        { t: "Mushroom poisoning never causes a slow pulse", ok: false, why: "Muscarinic mushrooms do cause bradycardia." },
        { t: "They cannot be told apart", ok: false, why: "History, fasciculation and cholinesterase separate them." },
        { t: "Organophosphates cause large pupils", ok: false, why: "Both give small pupils." }
      ] },
      { type: "choose", tag: "Prevention", q: "What do you teach the family before discharge?", sec: "followup",
        teach: "No home test separates edible and poisonous mushrooms. Eat only species known locally to be safe, and never feed unknown mushrooms to children.", options: [
        { t: "No home test (silver spoon, peeling) is reliable: eat only species known locally to be safe; never give unknown mushrooms to children", ok: true, why: "Folk tests failed this family.", ref: "Merck 2026; chapter follow-up" },
        { t: "Boil wild mushrooms well and they are safe", ok: false, harm: 10, why: "Cooking does not make poisonous species safe." },
        { t: "If the silver spoon stays bright, they are safe", ok: false, harm: 10, pit: "folk", why: "The silver-spoon test is unreliable." },
        { t: "Only mushrooms that animals eat are safe", ok: false, harm: 10, pit: "folk", why: "A folk belief, not a test." }
      ] }
    ],
    debrief: `<ul><li><b>Onset time is the key question:</b> within 2 h usually benign; 6 h or more = amatoxin until proven otherwise.</li>
      <li><b>Charcoal</b> only within 1 hour. IV fluids, <b>glucose repeatedly</b>, LFT and INR 12–24-hourly.</li>
      <li><b>Acetylcysteine 21-hour regimen:</b> 150 mg/kg over 1 h, 50 mg/kg over 4 h, 100 mg/kg over 16 h (60 kg: 9 g, 3 g, 6 g). Refer early; transplant is definitive.</li>
      <li><b>Day 2–3 false recovery:</b> feeling better while ALT climbs. Do not discharge.</li>
      <li><b>Muscarinic</b> (drooling, sweating, small pupils, slow pulse within 2 h): atropine 0.5–1 mg IV, child 0.02 mg/kg, repeat until dry.</li>
      <li><b>Trace the whole meal</b>; keep the remnants; folk tests are unreliable.</li></ul>`
  });

  /* ===================== 3. Drowning: the irrigation channel ===================== */
  add({
    id: "drowning-channel", chapter: "drowning", chapterTitle: "Drowning",
    title: "Pulled from the channel", teaser: "A toddler lifted out of an irrigation channel, blue and not breathing.", specialty: "Paediatrics", hue: 195, level: 3, diff: 3, band: 3,
    badge: "Rescue Breath", diagnosis: "Drowning with hypoxaemia and mild hypothermia (survived after rescue breaths)",
    patient: "Boy, 3 years, 14 kg", setting: "District hospital beside paddy fields, Punakha",
    vitals: { Pulse: "60", RR: "0", SpO2: "—", Temp: "?" }, start: 40, target: 25,
    decay: { grace: 20, every: 5, drop: 6, why: "Every minute without oxygen added to the hypoxic injury." },
    objectives: [
      { t: "Start resuscitation with rescue breaths, never by draining water", stages: [0] },
      { t: "Treat hypoxaemia and hypothermia, and avoid routine antibiotics and steroids", stages: [4] },
      { t: "Give the right adrenaline dose and keep going on a cold child", stages: [5, 6] },
      { t: "Observe every survivor for 4–6 hours and look for the cause", stages: [7, 8, 9] },
      { t: "Teach prevention", stages: [10] }
    ],
    pitfalls: [
      { id: "compress-only", t: "Compressions-only CPR: the problem is lack of oxygen. Breaths first." },
      { id: "thrusts", t: "Abdominal thrusts to empty water: delays breathing and causes vomiting." },
      { id: "home-now", t: "Sending a survivor home at once: lung injury can start late. Observe 4–6 hours." },
      { id: "steroid-abx", t: "Routine steroids or antibiotics: no benefit." },
      { id: "cold-stop", t: "Stopping CPR on a cold child: some survive. Warm first." }
    ],
    intro: "<p>His uncle runs in carrying a <b>3-year-old boy</b> who fell into an irrigation channel. He was under the water for a few minutes. He is <b>blue, limp and not breathing</b>; you feel a slow pulse at about 60.</p>",
    stages: [
      { type: "choose", tag: "First minute", q: "What do you do first?", sec: "manage", heal: 30, min: 1,
        teach: "Drowning is a hypoxic injury: the heart stops after breathing stops. Open the airway and give rescue breaths first (with oxygen), then compressions if needed. Never try to drain water or use abdominal thrusts.", options: [
        { t: "Open the airway and give rescue breaths with a bag-valve-mask and oxygen; start compressions if the pulse is lost", ok: true, why: "Restoring oxygen reverses the cause.", ref: "AHA/AAP 2024; Merck 2026" },
        { t: "Chest compressions only", ok: false, harm: 20, pit: "compress-only", why: "The problem is lack of oxygen: breaths first." },
        { t: "Hold him upside down and press on his belly to drain the water", ok: false, harm: 20, pit: "thrusts", why: "Delays breathing and causes vomiting; water does not need to be drained." },
        { t: "Send for a chest X-ray first", ok: false, harm: 25, why: "He is apnoeic: he needs breaths now." }
      ] },
      { type: "history", q: "After a few breaths he gasps and starts to breathe. His SpO₂ is 84%. Ask the uncle.", items: [
        { t: "How long was he under the water?", a: "About three minutes before we saw him.", k: "key", why: "The length of submersion and hypoxia drives the prognosis.", sec: "complications" },
        { t: "Did he dive or hit his head?", a: "No, he slipped in from the edge.", k: "key", why: "Cervical spine precautions are needed only after diving or injury.", sec: "manage" },
        { t: "Any seizures or illness before?", a: "None. He is usually well.", k: "key", why: "Look for the cause: seizure, arrhythmia, hypoglycaemia; in a small child also neglect or abuse.", sec: "ddx" },
        { t: "What did you do when you pulled him out?", a: "I held him upside down and pressed his belly to get the water out.", k: "ok", why: "A common mistake: draining water delays breathing and causes vomiting.", sec: "pearls" },
        { t: "Who was watching him?", a: "His sister, aged 8, went to fetch the cows.", k: "ok", why: "Seconds without supervision are enough; relevant to prevention.", sec: "populations" },
        { t: "Is he fully vaccinated?", a: "Yes.", k: "low", why: "Does not change the next hour." }
      ] },
      { type: "exam", q: "Examine him.", items: [
        { t: "Breathing and chest", a: "RR 40, grunting, <b>crackles</b> at both bases.", k: "key", why: "Crackles and tachypnoea mean aspiration and alveolar collapse: he needs oxygen and possibly CPAP.", sec: "presentation" },
        { t: "Core temperature", a: "<b>34.8 °C.</b> Cold, wet clothes.", k: "key", why: "Hypothermia changes resuscitation and prognosis: dry and warm him.", sec: "invest" },
        { t: "Conscious level", a: "Responds to voice, drowsy.", k: "key", why: "An abnormal mental state means admission and close watch for hypoxic brain injury.", sec: "presentation" },
        { t: "Skin: bruises or other injuries", a: "None.", k: "ok", why: "In small children consider neglect or abuse when the story does not fit.", sec: "ddx" },
        { t: "Measure his head circumference", a: "Normal.", k: "low", why: "Not useful now." }
      ] },
      { type: "tests", q: "Choose your investigations.", items: [
        { t: "Continuous SpO₂", tier: 1, tat: 1, a: "84% on air, 93% on 10 L mask oxygen.", k: "key", why: "Guides oxygen and the decision for CPAP or PEEP.", sec: "invest" },
        { t: "Blood glucose", tier: 1, tat: 2, a: "4.8 mmol/L.", k: "key", why: "Check glucose in all: hypoglycaemia can cause or follow drowning.", sec: "invest" },
        { t: "Chest X-ray", tier: 2, tat: 30, a: "Patchy bilateral shadowing.", k: "ok", why: "Shows aspiration or pulmonary oedema; may be normal early.", sec: "invest" },
        { t: "ECG", tier: 1, tat: 5, a: "Sinus tachycardia; QTc normal.", k: "ok", why: "Looks for arrhythmia and a long QT as a cause.", sec: "invest" },
        { t: "CT head and cervical spine", tier: 3, tat: 360, a: "Not done.", k: "low", why: "Needed for diving, trauma or persisting reduced consciousness; not on arrival here." }
      ] },
      { type: "choose", tag: "Hospital care", multi: true, q: "What does he need now? Select all that apply.", sec: "manage", heal: 15,
        teach: "In hospital: oxygen to normal saturation, CPAP/NIV or intubation with PEEP for persistent hypoxaemia, warming, glucose correction. Cervical precautions only after diving or injury. No routine antibiotics or steroids.", options: [
        { t: "Oxygen to normal saturation; CPAP if hypoxaemia persists", ok: true, why: "Hypoxia is the injury; PEEP re-opens collapsed alveoli.", ref: "Merck 2026" },
        { t: "Remove wet clothes, dry and warm him", ok: true, why: "He is hypothermic at 34.8 °C." },
        { t: "Check glucose and correct it if low", ok: true, why: "Check glucose in all." },
        { t: "Admit and monitor closely", ok: true, why: "He has symptoms, low SpO₂ and an abnormal chest and mental state." },
        { t: "Routine IV antibiotics", ok: false, pit: "steroid-abx", why: "Only for grossly contaminated water or proven pneumonia." },
        { t: "IV hydrocortisone for the lungs", ok: false, harm: 5, pit: "steroid-abx", why: "Glucocorticoids are not recommended." },
        { t: "A cervical collar", ok: false, why: "Cervical precautions only after diving or injury." }
      ] },
      { type: "choose", tag: "Drug dose", q: "If he had lost his pulse, what adrenaline dose would he have needed (14 kg)?", sec: "drugs",
        teach: "Adrenaline in arrest: child 0.01 mg/kg IV or IO; adult 1 mg every 3–5 minutes.", options: [
        { t: "0.14 mg IV or IO (0.01 mg/kg), every 3–5 minutes", ok: true, why: "0.01 × 14 = 0.14 mg.", ref: "PALS (chapter drug table)" },
        { t: "1.4 mg IV", ok: false, harm: 15, why: "A tenfold overdose." },
        { t: "1 mg IV, the adult dose", ok: false, harm: 10, why: "Children are dosed by weight." },
        { t: "0.014 mg IV", ok: false, harm: 10, why: "A tenfold underdose." }
      ] },
      { type: "choose", tag: "Cold water", scene: "<p>Another day: a child is pulled from an <b>icy river after 30 minutes</b>, pulseless and very cold.</p>",
        q: "What do you do?", sec: "scenarios",
        teach: "Resuscitate vigorously after cold-water submersion, especially in children: continue CPR while warming and transferring; do not declare death until warm (ECMO where reachable).", options: [
        { t: "Start CPR, warm, transfer; do not declare death until he is warm", ok: true, why: "Survival after cold-water submersion of over an hour is reported.", ref: "Merck 2026" },
        { t: "Declare death: 30 minutes under water is hopeless", ok: false, harm: 20, pit: "cold-stop", why: "Cold may protect the brain, mostly in small children." },
        { t: "Five minutes of CPR, then stop", ok: false, harm: 15, pit: "cold-stop", why: "Keep resuscitating until warm." },
        { t: "Warm him first, start CPR later", ok: false, harm: 15, why: "CPR and warming go together." }
      ] },
      { type: "choose", tag: "Sibling", scene: "<p>His 8-year-old sister also slipped in but climbed out. She is <b>completely well</b>: normal breathing, chest, SpO₂ 99%, alert.</p>",
        q: "Can she go home now?", sec: "manage",
        teach: "Observe every survivor, even if well, for 4–6 hours; discharge only if breathing, chest, oxygenation and mental state are normal. Lung symptoms can start late.", options: [
        { t: "Observe her for 4–6 hours, then discharge if breathing, chest, SpO₂ and mental state stay normal", ok: true, why: "Pulmonary symptoms can start late.", ref: "Merck 2026" },
        { t: "Yes, she looks well", ok: false, harm: 10, pit: "home-now", why: "Late lung injury is the reason for observation." },
        { t: "Admit for 3 days with antibiotics", ok: false, pit: "steroid-abx", why: "Not needed for a well child; no routine antibiotics." },
        { t: "Chest X-ray, and home if normal", ok: false, why: "The X-ray may be normal early; observation is what counts." }
      ] },
      { type: "choose", tag: "The cause", scene: "<p>A strong 19-year-old swimmer drowned in a calm pool and was rescued. There was no alcohol, no seizure and no injury.</p>",
        q: "What do you look for?", sec: "ddx",
        teach: "Always ask why someone drowned: seizure, arrhythmia (long QT, Brugada), hypoglycaemia, alcohol, or injury from diving. A strong swimmer with no other cause needs an ECG for the QTc.", options: [
        { t: "An arrhythmia: ECG for a long QT or Brugada, and a family history of sudden death", ok: true, why: "Arrhythmogenic disease is a risk group for drowning.", ref: "Merck 2026" },
        { t: "Nothing: drowning has no cause beyond the water", ok: false, why: "Missing the cause risks another event." },
        { t: "Fresh-water electrolyte poisoning", ok: false, why: "Fresh and salt water behave alike in practice." },
        { t: "Allergy to chlorine", ok: false, why: "Not a recognised cause of drowning." }
      ] },
      { type: "choose", tag: "Diving", scene: "<p>A young man dived into a <b>shallow river</b> and now has neck pain and tingling arms.</p>",
        q: "What do you do?", sec: "scenarios",
        teach: "Diving injuries need spinal immobilisation and CT of the cervical spine.", options: [
        { t: "Spinal immobilisation and CT of the cervical spine", ok: true, why: "Diving into shallow water causes neck injuries.", ref: "Merck 2026" },
        { t: "Sit him up to drain water from his lungs", ok: false, harm: 15, why: "Moving the neck risks the cord, and water does not need draining." },
        { t: "Abdominal thrusts", ok: false, harm: 10, pit: "thrusts", why: "Never used in drowning." },
        { t: "Discharge if he is breathing well", ok: false, harm: 15, why: "Neck pain and tingling after diving mean a possible cord injury." }
      ] },
      { type: "choose", tag: "Prevention", multi: true, q: "What do you teach the family? Select all that apply.", sec: "manage", img: IMG.drowning,
        teach: "Prevention comes before CPR: barriers around water, supervision, swimming skills, life jackets, no alcohol near water, and CPR training for families.", options: [
        { t: "Barriers or covers around channels, tanks and buckets", ok: true, why: "Small children drown in buckets, tanks and channels.", ref: "Pediatrics 2021 (via Merck)" },
        { t: "Constant adult supervision of small children near water", ok: true, why: "Seconds without supervision are enough." },
        { t: "Swimming lessons and life jackets for older children", ok: true, why: "Swimming skills and flotation prevent drowning." },
        { t: "CPR training, starting with rescue breaths", ok: true, why: "Bystanders start the chain of survival." },
        { t: "An older sibling is enough to watch a toddler near water", ok: false, why: "That is exactly what happened here; an adult must supervise." }
      ] }
    ],
    debrief: `<ul><li><b>Drowning is hypoxia:</b> rescue breaths first, then compressions. No abdominal thrusts, no draining water. Rescue safely: reach, throw, row.</li>
      <li><b>In hospital:</b> oxygen, CPAP/PEEP for persistent hypoxaemia, warm, check glucose. No routine antibiotics or steroids. Cervical precautions only after diving or trauma.</li>
      <li><b>Adrenaline in arrest:</b> child 0.01 mg/kg (14 kg = 0.14 mg). Keep resuscitating a cold child until warm.</li>
      <li><b>Observe every survivor 4–6 hours</b>, even if well. Look for the cause (seizure, long QT, hypoglycaemia, alcohol, injury, neglect).</li>
      <li><b>Prevent:</b> barriers, supervision, swimming skills, life jackets, no alcohol near water.</li></ul>`
  });

  /* ===================== 4. Subarachnoid haemorrhage: the worst headache ===================== */
  add({
    id: "sah-thunderclap", chapter: "sah-adult", chapterTitle: "Subarachnoid Haemorrhage",
    title: "Like being hit on the head", teaser: "A sudden explosive headache while lifting a sack, then vomiting and a faint.", specialty: "Neurology", hue: 270, level: 3, diff: 4, band: 5,
    badge: "Thunderclap", diagnosis: "Aneurysmal subarachnoid haemorrhage",
    patient: "Woman, 48 years, untreated hypertension", setting: "JDWNRH emergency department, Thimphu",
    vitals: { Pulse: "88", BP: "190/104", GCS: "15" }, start: 60, target: 85,
    decay: { grace: 80, every: 20, drop: 5, why: "Every hour with an unsecured aneurysm carried the risk of a fatal rebleed." },
    objectives: [
      { t: "Recognise a thunderclap headache and apply the Ottawa SAH Rule", stages: [3, 4] },
      { t: "Image correctly: CT first, LP only by the timing rules", stages: [11, 12] },
      { t: "Start nimodipine, analgesia and urgent neurosurgical referral for every confirmed SAH", stages: [5, 6, 7] },
      { t: "Prevent and recognise complications: rebleed, hydrocephalus, delayed ischaemia, low sodium", stages: [8, 9, 10] },
      { t: "Plan recovery and secondary prevention", stages: [13] }
    ],
    pitfalls: [
      { id: "migraine", t: "Labelling a first thunderclap headache as migraine: missed SAH and a fatal rebleed." },
      { id: "lp-early", t: "An LP too early: a false negative. Wait 12 hours after onset." },
      { id: "grade-delay", t: "Delaying referral for grading: rebleeding is most likely in the first 24 hours." },
      { id: "opioid-record", t: "Not recording opioid doses: pupils and consciousness are then misread." }
    ],
    intro: "<p>A 48-year-old woman with untreated high blood pressure was lifting a sack of rice when she felt a <b>sudden, explosive headache</b>, 'like being hit on the back of the head'. She vomited and <b>briefly fainted</b>. Two hours later she is in your emergency department.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "How fast did the headache reach its worst?", a: "Instantly. The worst headache of her life.", k: "key", why: "Thunderclap headache peaks within 1–5 minutes, often 'the worst ever'.", sec: "presentation" },
        { t: "Did she lose consciousness? Did anyone see it?", a: "Yes, her husband saw her faint for a few seconds.", k: "key", why: "Witnessed loss of consciousness is an Ottawa SAH Rule item.", sec: "presentation" },
        { t: "Vomiting, neck pain, light hurting her eyes?", a: "Vomited twice; her neck hurts; light bothers her.", k: "key", why: "Vomiting, neck pain and photophobia support SAH.", sec: "presentation" },
        { t: "Has she had headaches like this before?", a: "Never. She sometimes gets mild tension headaches.", k: "ok", why: "A first thunderclap needs investigation even in people with headaches.", sec: "ddx" },
        { t: "Does she take blood thinners?", a: "No.", k: "ok", why: "Clotting matters for bleeding and procedures.", sec: "invest" },
        { t: "What does she eat?", a: "Rice, chillies, butter tea.", k: "low", why: "Not relevant now." }
      ] },
      { type: "exam", q: "Examine her.", items: [
        { t: "GCS and pupils", a: "GCS 15. Pupils equal and reactive. No third-nerve palsy.", k: "key", why: "Record a baseline before opioids, which affect pupils and consciousness; a third-nerve palsy suggests a posterior communicating aneurysm.", sec: "presentation" },
        { t: "Neck flexion", a: "<b>Neck stiff:</b> she cannot touch chin to chest.", k: "key", why: "Limited neck flexion is an Ottawa SAH Rule item.", sec: "presentation" },
        { t: "Limbs: power, sensation, speech", a: "No focal deficit.", k: "key", why: "A focal deficit suggests intracerebral haemorrhage or stroke; the Ottawa rule applies to patients without deficits.", sec: "ddx" },
        { t: "Temperature", a: "36.9 °C.", k: "ok", why: "Fever with a gradual headache suggests meningitis.", sec: "ddx" },
        { t: "Fundoscopy for retinal photography", a: "Hard to see without dilating.", k: "low", why: "Do not dilate the pupils: you need them to monitor her." }
      ] },
      { type: "tests", q: "Choose your investigations.", items: [
        { t: "Urgent non-contrast CT head", tier: 3, tat: 30, a: "<b>Blood in the basal cisterns</b> (white on CT).", k: "key", why: "Non-contrast CT is the most sensitive test early.", sec: "invest" },
        { t: "CT angiography", tier: 3, tat: 60, a: "A 7 mm aneurysm of the anterior communicating artery.", k: "key", why: "Confirmed SAH → CT angiography without delay to find the aneurysm.", sec: "invest" },
        { t: "Sodium, glucose, clotting, CBC, ECG, group and save", tier: 2, tat: 45, a: "Sodium 139; normal clotting; ECG sinus rhythm.", k: "ok", why: "A baseline for later hyponatraemia and for procedures.", sec: "invest" },
        { t: "Lumbar puncture before the CT", tier: 2, tat: 30, a: "Bloody tap, impossible to interpret, two hours after onset.", k: "harm", harm: 10, why: "CT comes first; an LP is only considered after a negative late CT, at least 12 hours after onset.", sec: "invest" },
        { t: "EEG", tier: 3, tat: 240, a: "Not done.", k: "low", why: "Not needed without seizures." }
      ] },
      { type: "choose", tag: "Ottawa rule", q: "Before the CT, does the Ottawa SAH Rule say she must be investigated?", sec: "presentation",
        teach: "Ottawa SAH Rule (alert adults, headache peaking within 1 hour, no deficit): investigate if age 40 or over, neck pain or stiffness, witnessed loss of consciousness, onset during exertion, instantly peaking pain, or limited neck flexion. It is 100% sensitive, 15% specific.", options: [
        { t: "Yes: she is over 40, fainted in front of a witness, it started on exertion, peaked instantly, and her neck is stiff", ok: true, why: "Any one positive item means investigate; she has five.", ref: "Perry 2013 (JAMA)" },
        { t: "No: GCS 15 means it is not serious", ok: false, harm: 15, why: "Many patients with SAH are alert; that is who the rule is for." },
        { t: "Only if the pain lasts more than 24 hours", ok: false, harm: 15, why: "Rebleeding is most likely in the first 24 hours: investigate now." },
        { t: "The rule does not apply to women", ok: false, why: "It applies to alert adults with headache peaking within an hour." }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Blood in the basal cisterns and an aneurysm on CT angiography. What is it?", sec: "glance", heal: 5,
        teach: "Aneurysmal SAH is bleeding around the brain, usually from a ruptured berry aneurysm: a neurosurgical emergency.", options: [
        { t: "Aneurysmal subarachnoid haemorrhage", ok: true, why: "Thunderclap headache, CT blood in the cisterns, aneurysm on CTA.", ref: "NICE NG228" },
        { t: "Migraine with vomiting", ok: false, harm: 20, pit: "migraine", why: "A first thunderclap is never assumed to be migraine." },
        { t: "Bacterial meningitis", ok: false, harm: 10, why: "No fever, sudden onset, blood on CT." },
        { t: "Hypertensive headache", ok: false, harm: 15, why: "The CT shows subarachnoid blood." }
      ] },
      { type: "choose", tag: "Immediate care", multi: true, q: "What do you do now? Select all that apply.", sec: "manage", heal: 15,
        teach: "Effective pain relief including opioids (record the doses), antiemetic, bed rest and laxatives, cautious lowering of very high BP until the aneurysm is secured, nimodipine, and urgent discussion and transfer to neurosurgery for every confirmed SAH.", options: [
        { t: "Analgesia including an opioid, with every dose recorded", ok: true, why: "Opioids affect pupils and consciousness, so the record is part of monitoring.", ref: "NICE NG228" },
        { t: "An antiemetic, bed rest and a laxative to avoid straining", ok: true, why: "Straining raises pressure on the aneurysm." },
        { t: "Start nimodipine", ok: true, why: "Reduces delayed cerebral ischaemia." },
        { t: "Call the JDWNRH neurosurgeon now; plan transfer, including abroad, early", ok: true, why: "All confirmed SAH are referred; coiling is limited in Bhutan." },
        { t: "Lower the very high BP cautiously, with specialist advice, until the aneurysm is secured", ok: true, why: "The specialist sets the target; avoid sudden drops." },
        { t: "Wait for a severity grade before deciding about referral", ok: false, harm: 15, pit: "grade-delay", why: "Do not use severity scores alone to decide transfer: refer all confirmed SAH." },
        { t: "Aspirin for the headache", ok: false, harm: 15, why: "An antiplatelet drug in fresh bleeding with an unsecured aneurysm." }
      ] },
      { type: "choose", tag: "Drug dose", q: "Which nimodipine regimen? (NEML has 30 mg tablets.)", sec: "drugs",
        teach: "Nimodipine by mouth or NG tube: 60 mg every 4 hours for 21 days (two 30 mg tablets); reduce if the BP falls. IV only in specialist settings.", options: [
        { t: "60 mg (two 30 mg tablets) by mouth or NG every 4 hours for 21 days; reduce if BP falls", ok: true, why: "The standard enteral regimen.", ref: "NICE NG228 (enteral); chapter drug table" },
        { t: "60 mg once daily for 21 days", ok: false, harm: 10, why: "Too infrequent: every 4 hours." },
        { t: "600 mg every 4 hours", ok: false, harm: 20, why: "A tenfold overdose: severe hypotension." },
        { t: "An IV bolus in the emergency room", ok: false, harm: 10, why: "IV nimodipine is only for specialist settings." }
      ] },
      { type: "choose", tag: "The aneurysm", q: "How and when should the aneurysm be secured?", sec: "conflicts",
        teach: "The neuroradiologist and neurosurgeon decide together: endovascular coiling first, clipping if coiling is unsuitable, at the earliest opportunity.", options: [
        { t: "Coiling, or clipping if coiling is unsuitable, at the earliest opportunity", ok: true, why: "Early securing prevents a rebleed.", ref: "NICE NG228" },
        { t: "Wait two weeks for the brain to settle", ok: false, harm: 15, why: "Delay allows rebleeding, most likely in the first 24 hours." },
        { t: "Medical treatment alone; aneurysms heal", ok: false, harm: 20, why: "A ruptured aneurysm must be secured." },
        { t: "Clipping is always first choice", ok: false, why: "Coiling is first; clipping when coiling is unsuitable." }
      ] },
      { type: "choose", tag: "Ward care", multi: true, q: "While she waits for transfer, what else? Select all that apply.", sec: "manage",
        teach: "Keep a normal blood volume and check sodium; VTE prevention with mechanical methods first; repeat non-contrast CT first for any deterioration.", options: [
        { t: "Keep her euvolaemic and check sodium regularly", ok: true, why: "Hyponatraemia and low volume both worsen delayed ischaemia.", ref: "NICE NG228" },
        { t: "Mechanical VTE prevention (drugs only per specialist after the aneurysm is secured)", ok: true, why: "Bleeding risk before securing." },
        { t: "Regular neurological observations", ok: true, why: "Early detection of rebleed or hydrocephalus." },
        { t: "Restrict fluids to keep her 'dry'", ok: false, harm: 10, why: "Keep a normal blood volume." },
        { t: "Full-dose enoxaparin from day 1", ok: false, harm: 15, why: "Anticoagulation before the aneurysm is secured risks a rebleed." }
      ] },
      { type: "choose", tag: "Day 2", scene: "<p><b>Day 2.</b> Her GCS falls suddenly from 15 to 10.</p>",
        vitals: { GCS: "10" }, q: "What is your first step?", sec: "manage",
        teach: "Any deterioration: repeat non-contrast CT first, looking for rebleed, hydrocephalus or ischaemia. Acute hydrocephalus is treated by CSF drainage.", options: [
        { t: "Repeat non-contrast CT now, and call the neurosurgeon (rebleed or hydrocephalus; hydrocephalus → CSF drainage)", ok: true, why: "The CT separates the causes and guides treatment.", ref: "NICE NG228" },
        { t: "Give more morphine: she is in pain", ok: false, harm: 15, why: "A falling GCS is a new event, not pain." },
        { t: "Lumbar puncture", ok: false, harm: 20, why: "An LP with possible raised pressure is dangerous; CT first." },
        { t: "Observe until morning", ok: false, harm: 20, why: "Rebleed and hydrocephalus need action now." }
      ] },
      { type: "choose", tag: "Day 7", scene: "<p><b>Day 7.</b> She is confused and drowsy again.</p>",
        q: "What are you thinking of?", sec: "scenarios",
        teach: "Confusion and drowsiness around day 7: delayed cerebral ischaemia (vasospasm, days 4–14), hyponatraemia or hydrocephalus. Check CT, sodium and fluids.", options: [
        { t: "Delayed cerebral ischaemia, hyponatraemia or hydrocephalus: CT, sodium and fluid balance", ok: true, why: "These three are the usual causes at this stage.", ref: "NICE NG228" },
        { t: "Normal recovery: discharge", ok: false, harm: 15, why: "New confusion is a complication until proven otherwise." },
        { t: "Stop the nimodipine", ok: false, harm: 10, why: "Nimodipine protects against delayed ischaemia." },
        { t: "Alcohol withdrawal", ok: false, why: "No history to suggest it; look for the SAH complications first." }
      ] },
      { type: "choose", tag: "Second patient", scene: "<p>A man with a thunderclap headache had a CT <b>3 hours after onset</b>, reported by a radiologist as <b>normal</b>.</p>",
        q: "Does he need a lumbar puncture?", sec: "invest",
        teach: "A radiologist-reported negative CT within 6 hours of onset usually ends the search for SAH: no routine LP; think of other causes.", options: [
        { t: "Not routinely: a negative CT within 6 hours ends the search; consider other causes", ok: true, why: "Early CT is highly sensitive.", ref: "NICE NG228" },
        { t: "Yes, an LP now", ok: false, pit: "lp-early", why: "Not routinely needed; and an early LP gives false negatives." },
        { t: "Repeat the CT every 6 hours for 2 days", ok: false, why: "Not needed after a negative early CT." },
        { t: "Start nimodipine anyway", ok: false, why: "There is no confirmed SAH." }
      ] },
      { type: "choose", tag: "Third patient", scene: "<p>A woman's CT, done <b>8 hours after onset</b>, is negative.</p>",
        q: "What next?", sec: "invest",
        teach: "Negative CT after 6 hours: consider an LP at least 12 hours after onset; xanthochromia on spectrophotometry confirms SAH.", options: [
        { t: "Lumbar puncture at least 12 hours after onset, looking for xanthochromia", ok: true, why: "By 12 hours the breakdown pigment is detectable.", ref: "NICE NG228" },
        { t: "LP straight away at 8 hours", ok: false, pit: "lp-early", why: "Too early: false negative." },
        { t: "Discharge: the CT is normal", ok: false, harm: 15, why: "After 6 hours a negative CT does not exclude SAH." },
        { t: "MRI only", ok: false, why: "The next step is an LP at 12 hours or more." }
      ] },
      { type: "choose", tag: "Recovery", multi: true, q: "What does she need when she goes home? Select all that apply.", sec: "followup",
        teach: "After SAH: a written follow-up plan, rehabilitation (cognition, mood, fatigue, return to work), follow-up imaging, lifelong BP control and no smoking.", options: [
        { t: "A written follow-up plan", ok: true, why: "NICE asks for it in writing.", ref: "NICE NG228" },
        { t: "Rehabilitation for memory, mood, fatigue and return to work", ok: true, why: "Many survivors have cognitive and mood problems." },
        { t: "Lifelong blood pressure control and no smoking", ok: true, why: "Both are risk factors." },
        { t: "Follow-up imaging as advised", ok: true, why: "To check the repair and other aneurysms." },
        { t: "No follow-up needed once the aneurysm is coiled", ok: false, why: "Recovery and imaging need follow-up." }
      ] }
    ],
    debrief: `<ul><li><b>Thunderclap headache</b> (peaks within 1–5 minutes): Ottawa SAH Rule — age 40+, neck pain/stiffness, witnessed LOC, exertion, instant peak, limited flexion → investigate.</li>
      <li><b>Urgent non-contrast CT.</b> Negative within 6 h (radiologist-reported) → no routine LP. Later → LP at 12 h or more for xanthochromia.</li>
      <li><b>Confirmed SAH:</b> CTA, opioid analgesia (record doses), antiemetic, laxative, cautious BP lowering, <b>nimodipine 60 mg 4-hourly for 21 days</b>, euvolaemia and sodium checks.</li>
      <li><b>Refer every confirmed SAH</b> to neurosurgery now; coil (or clip) early. Do not wait for a grade.</li>
      <li><b>Deterioration → CT first</b> (rebleed, hydrocephalus, ischaemia). Day 4–14 confusion: delayed ischaemia, low sodium, hydrocephalus.</li></ul>`
  });
})();
