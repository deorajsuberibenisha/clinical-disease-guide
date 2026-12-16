/* Clinical Quest cases, set 7 (16 Dec 2026): ruptured ectopic pregnancy, extradural haematoma, postpartum pulmonary embolism, alcohol-related acute pancreatitis.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {
    blob: { src: "images/ectopic-blob.png", cap: "Transvaginal scan: the adnexa", by: "Mikael Häggström", lic: "CC0", page: "https://commons.wikimedia.org/wiki/File:Blob_sign_of_ectopic_pregnancy_(hy).png" },
    edh: { src: "images/epidural-ct.jpg", cap: "His CT head", by: "James Heilman, MD", lic: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:EpiduralHematoma.jpg" },
    dvtleg: { src: "images/dvt-leg.jpg", cap: "Her legs", by: "James Heilman, MD", lic: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Deep_vein_thrombosis_of_the_right_leg.jpg" },
    ctpa: { src: "images/pe-ctpa.jpg", cap: "Her CT pulmonary angiogram", by: "Rvahudson", lic: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:CTA_Chest_With_Massive_Pulmonary_Embolism_and_Complete_Occlusion.jpg" },
    pancct: { src: "images/pancreatitis-ct.jpg", cap: "CT abdomen", by: "Hellerhoff", lic: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Akute_exsudative_Pankreatitis_-_CT_axial.jpg" },
    cullen: { src: "images/cullen-sign.jpg", cap: "Bruising around the navel", by: "Herbert L. Fred, MD and Hendrik A. van Dijk", lic: "CC BY 2.0", page: "https://commons.wikimedia.org/wiki/File:Cullen%27s_sign.jpg" }
  };

  /* ===================== 25. Ruptured ectopic pregnancy ===================== */
  add({
    id: "ectopic-rupture", chapter: "ectopic-preg", chapterTitle: "Ectopic Pregnancy",
    title: "She fainted at work", teaser: "A young woman collapses. Her period is late, and her abdomen is swelling.", specialty: "Obstetrics", hue: 340, level: 2, diff: 4, band: 5,
    badge: "Tube Rescuer", diagnosis: "Ruptured tubal ectopic pregnancy with haemorrhagic shock",
    patient: "Woman, 27 years", setting: "District hospital, Wangdue",
    vitals: { Pulse: "124", BP: "80/50", Weight: "55 kg" }, start: 40, target: 40,
    decay: { grace: 35, every: 5, drop: 6, why: "She kept bleeding into her abdomen while theatre waited." },
    intro: "<p>A 27-year-old woman <b>fainted at work</b>. She is pale and sweaty, and her abdomen hurts.</p>",
    stages: [
      { type: "exam", q: "Examine her quickly.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pulse, BP, skin", a: "<b>Pulse 124, BP 80/50</b>, pale, cold and clammy.", k: "key", min: 1, why: "Pulse over 100 and low BP: shock.", sec: "presentation" },
        { t: "Abdomen", a: "<b>Distended and tender</b> with guarding.", k: "key", min: 1, why: "Haemoperitoneum.", sec: "presentation" },
        { t: "Shoulder-tip pain?", a: "Yes, her right shoulder hurts.", k: "ok", min: 1, why: "Blood irritating the diaphragm.", sec: "presentation" },
        { t: "Vaginal bleeding", a: "A little dark bleeding.", k: "ok", min: 1, why: "Common, but often slight.", sec: "presentation" },
        { t: "Conjunctival pallor", a: "Pale.", k: "ok", min: 1, why: "Supports blood loss.", sec: "presentation" },
        { t: "Reflexes", a: "Normal.", k: "low", why: "Not relevant." }
      ] },
      { type: "history", q: "Ask her and her colleague.", hint: "Each question takes about 1 minute.", items: [
        { t: "When was her last period?", a: "<b>Seven weeks ago.</b>", k: "key", min: 1, why: "A missed period with pain and collapse.", sec: "presentation" },
        { t: "Any previous ectopic, tubal surgery or infertility?", a: "None.", k: "ok", min: 1, why: "About a third of women have no risk factor.", sec: "overview" },
        { t: "Diarrhoea or urinary symptoms?", a: "Some loose stool this morning.", k: "ok", min: 1, why: "Ectopic can mimic gastroenteritis or UTI.", sec: "presentation" },
        { t: "Her blood group, if known", a: "She does not know.", k: "ok", min: 1, why: "Crossmatch is needed.", sec: "invest" },
        { t: "Her hobbies", a: "Archery.", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "What can you do now?", items: [
        { t: "Urine pregnancy test", tier: 1, tat: 3, a: "<b>Positive.</b>", k: "key", why: "In every woman of reproductive age with pain, bleeding or collapse.", sec: "invest" },
        { t: "Haemoglobin, blood group and Rh, crossmatch", tier: 2, tat: 30, a: "Hb 7.8 g/dL; O RhD-positive; crossmatch sent.", k: "key", why: "Blood is coming.", sec: "invest" },
        { t: "Bedside ultrasound", tier: 2, tat: 10, a: "<b>Empty uterus, large free fluid</b>, a mass beside the right ovary.", img: IMG.blob, k: "ok", why: "Free fluid supports rupture; it must not delay theatre.", sec: "invest" },
        { t: "Serum hCG twice, 48 hours apart", tier: 2, tat: 2880, a: "Not useful now.", k: "low", why: "That is for a stable pregnancy of unknown location." },
        { t: "Serum progesterone", tier: 3, tat: 1440, a: "Not helpful.", k: "low", why: "Progesterone does not help." }
      ] },
      { type: "choose", tag: "Resuscitate", multi: true, q: "She is in shock with a positive pregnancy test. Select everything you do now.", sec: "manage", heal: 20, options: [
        { t: "Call for help; two large-bore cannulas", ok: true, why: "Ruptured or unstable ectopic." },
        { t: "IV fluid 20 mL/kg (1,100 mL for 55 kg), then blood", ok: true, why: "STG: fluid 20 mL/kg then whole blood." },
        { t: "Crossmatch and analgesia", ok: true, why: "Part of the resuscitation." },
        { t: "Straight to theatre", ok: true, why: "Surgery stops the bleeding." },
        { t: "Wait for a formal transvaginal scan before theatre", ok: false, harm: 25, why: "Unstable: theatre now." },
        { t: "Methotrexate", ok: false, harm: 30, why: "Only for stable, unruptured ectopics." }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "overview", options: [
        { t: "Ruptured ectopic pregnancy with haemorrhagic shock", ok: true, why: "Collapse, positive test, distended abdomen, free fluid." },
        { t: "Miscarriage", ok: false, why: "That shows an intrauterine sac or products; it does not fill the abdomen with blood." },
        { t: "Gastroenteritis", ok: false, harm: 20, why: "A dangerous mimic; the test is positive." },
        { t: "Ovarian torsion", ok: false, why: "Does not cause haemoperitoneum and shock." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "How does a tubal ectopic end in shock?", sec: "patho", options: [
        { t: "A damaged tube delays the embryo, it implants in the tube wall, grows and ruptures, bleeding into the peritoneum", ok: true, why: "Rupture → haemoperitoneum → shock." },
        { t: "The uterus ruptures", ok: false, why: "The tube ruptures." },
        { t: "An infection of the tube", ok: false, why: "Not the mechanism of shock." },
        { t: "The placenta separates early", ok: false, why: "That is abruption, later in pregnancy." }
      ] },
      { type: "choose", tag: "Surgery", q: "Which operation, given she is unstable?", sec: "manage", heal: 15, options: [
        { t: "Laparotomy and salpingectomy", ok: true, why: "Laparotomy if unstable; laparoscopy if stable and skills allow." },
        { t: "Laparoscopic salpingotomy", ok: false, why: "Salpingotomy is for women with other fertility risk factors, and laparoscopy suits the stable patient." },
        { t: "Dilatation and curettage", ok: false, harm: 25, why: "The pregnancy is not in the uterus." },
        { t: "Hysterectomy", ok: false, harm: 25, why: "Not indicated." }
      ] },
      { type: "choose", tag: "Anti-D", q: "She is 7 weeks pregnant. Is anti-D needed if she were RhD-negative?", sec: "manage", options: [
        { t: "No: none up to 11+6 weeks", ok: true, why: "From 12+0 weeks, at least 250 IU for RhD-negative women having surgery or medical treatment." },
        { t: "Yes, 1,500 IU", ok: false, why: "Not before 12 weeks." },
        { t: "Yes, always", ok: false, why: "Not at 7 weeks." },
        { t: "Only if she has twins", ok: false, why: "Not the rule." }
      ] },
      { type: "choose", tag: "A different patient", img: IMG.blob, scene: "<p><b>A different patient</b>: stable, mild pain, positive test. The scan shows an empty uterus and nothing in the adnexa: a pregnancy of unknown location.</p>", q: "What next?", sec: "invest", options: [
        { t: "Serum hCG twice, 48 hours apart, treating her as a possible ectopic until the location is known", ok: true, why: "Rise over 63%: probable intrauterine; fall over 50%: failing; in between: review within 24 hours." },
        { t: "Reassure and discharge: nothing seen", ok: false, harm: 20, why: "An ectopic is still possible." },
        { t: "Methotrexate now", ok: false, harm: 15, why: "Only when the diagnosis is definite and a viable intrauterine pregnancy is excluded." },
        { t: "Serum progesterone", ok: false, why: "It does not help." }
      ] },
      { type: "choose", tag: "Choosing treatment", scene: "<p>Later her scan shows a 38 mm adnexal mass with a heartbeat. hCG 6,200 IU/L. She is stable.</p>", q: "Which treatment?", sec: "manage", options: [
        { t: "Surgery", ok: true, why: "Mass 35 mm or more, heartbeat seen and hCG 5,000 or more all point to surgery." },
        { t: "Expectant management", ok: false, harm: 20, why: "Only when stable, pain-free, with a small mass and low hCG." },
        { t: "Methotrexate", ok: false, harm: 15, why: "Unsuitable with a heartbeat, a large mass or high hCG." },
        { t: "Repeat scan in 2 weeks", ok: false, harm: 20, why: "Risk of rupture." }
      ] },
      { type: "choose", tag: "Discharge", multi: true, q: "Before she goes home after salpingectomy? Select all that apply.", sec: "manage", options: [
        { t: "Urine pregnancy test at 3 weeks", ok: true, why: "Follow-up after salpingectomy." },
        { t: "Written warning signs and a 24-hour contact", ok: true, why: "Written information." },
        { t: "Self-refer early in her next pregnancy", ok: true, why: "Risk of a repeat ectopic." },
        { t: "Offer support for grief and anxiety", ok: true, why: "A recognised complication." },
        { t: "She can never become pregnant again", ok: false, why: "Fertility is reduced, not lost." }
      ] }
    ],
    debrief: `<ul><li><b>Pregnancy test in every woman</b> of reproductive age with pain, bleeding or collapse. A third have no risk factor; it can mimic gastroenteritis.</li>
      <li><b>Unstable:</b> two large lines, 20 mL/kg fluid then blood, crossmatch, straight to theatre (laparotomy and salpingectomy).</li>
      <li><b>Stable:</b> transvaginal scan; PUL → hCG twice 48 h apart.</li>
      <li><b>Surgery</b> for significant pain, mass 35 mm or more, heartbeat, hCG 5,000 or more, or no follow-up.</li>
      <li><b>Anti-D</b> none up to 11+6 weeks.</li></ul>`
  });

  /* ===================== 26. Extradural haematoma ===================== */
  add({
    id: "head-edh", chapter: "headinjury-adult", chapterTitle: "Head Injury — Adults",
    title: "He was talking in the ambulance", teaser: "A motorcyclist was knocked out, woke up, chatted, and is now slipping away.", specialty: "Trauma", hue: 270, level: 3, diff: 4, band: 5,
    badge: "Lucid Interval", diagnosis: "Right extradural haematoma with early herniation",
    patient: "Man, 26 years, motorcyclist without a helmet", setting: "District hospital near Wangdue",
    vitals: { GCS: "11", Pulse: "64", BP: "168/94", Weight: "70 kg" }, start: 45, target: 20,
    decay: { grace: 15, every: 5, drop: 6, why: "The haematoma kept expanding while he waited." },
    intro: "<p>A 26-year-old motorcyclist without a helmet crashed <b>2 hours ago</b>. He was knocked out briefly, then talked normally in the ambulance. Now he is drowsy.</p>",
    stages: [
      { type: "exam", q: "Primary survey and neuro check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Airway and cervical spine", a: "Airway open; snoring at times. Collar on.", k: "key", min: 1, why: "ABCDE with cervical spine protection.", sec: "presentation" },
        { t: "GCS with components", a: "<b>GCS 11: E3 V3 M5.</b>", k: "key", min: 1, why: "Moderate injury (9–12).", sec: "staging" },
        { t: "Pupils", a: "<b>Right pupil dilating</b>, sluggish.", k: "key", min: 1, why: "A herniation sign.", sec: "presentation" },
        { t: "Scalp", a: "<b>Boggy right temporal swelling.</b>", k: "key", min: 1, why: "Temporal impact: middle meningeal artery.", sec: "overview" },
        { t: "SpO₂, BP, pulse", a: "SpO₂ 93%; BP 168/94; pulse 64.", k: "key", min: 1, why: "High BP with a slow pulse: Cushing's response.", sec: "presentation" },
        { t: "Chest and abdomen", a: "No other injuries found.", k: "ok", min: 1, why: "Look for other bleeding.", sec: "presentation" },
        { t: "Ears and nose", a: "No CSF leak.", k: "ok", min: 1, why: "Basal skull fracture signs.", sec: "overview" }
      ] },
      { type: "tests", q: "What can you check here?", items: [
        { t: "Glucose", tier: 1, tat: 2, a: "6.4 mmol/L.", k: "key", why: "Glucose in every patient.", sec: "ddx" },
        { t: "FBC, clotting, group and save", tier: 2, tat: 45, a: "Normal; group sent.", k: "ok", why: "For theatre.", sec: "invest" },
        { t: "Blood alcohol", tier: 2, tat: 60, a: "Mildly raised.", k: "low", why: "Context only: never explains low GCS on its own." },
        { t: "Skull X-ray", tier: 1, tat: 30, a: "Not done.", k: "low", why: "Not recommended in place of CT." }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the most likely diagnosis?", sec: "overview", options: [
        { t: "Extradural haematoma: temporal impact, lucid interval, then falling GCS with a pupil on the same side", ok: true, why: "The classic pattern." },
        { t: "Alcohol intoxication", ok: false, harm: 25, why: "Alcohol is never the explanation for low GCS." },
        { t: "Concussion", ok: false, harm: 20, why: "Concussion does not cause a dilating pupil." },
        { t: "Chronic subdural haematoma", ok: false, why: "That develops weeks later in older adults." }
      ] },
      { type: "choose", tag: "Secondary injury", multi: true, q: "Prevent secondary brain injury. Select all that apply.", sec: "manage", heal: 15, options: [
        { t: "Oxygen to SpO₂ 94–98%", ok: true, why: "SpO₂ under 90% roughly doubles mortality." },
        { t: "Keep systolic BP at least 110 (age 15–49) with 0.9% saline", ok: true, why: "Avoid hypotonic and glucose fluids." },
        { t: "Head up 30°, neck neutral, collar not too tight", ok: true, why: "Helps venous drainage." },
        { t: "Tranexamic acid 1 g IV over 10 minutes, then 1 g over 8 hours", ok: true, why: "Within 3 hours, GCS 9–15 (CRASH-3)." },
        { t: "Dexamethasone for brain swelling", ok: false, harm: 25, why: "No steroids: CRASH showed increased mortality." },
        { t: "5% dextrose as maintenance fluid", ok: false, harm: 15, why: "Avoid hypotonic and glucose fluids." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why do hypoxia and low BP matter so much?", sec: "patho", options: [
        { t: "The primary injury cannot be undone, but hypoxia, hypotension and delay cause secondary injury that can be prevented", ok: true, why: "A single episode of SBP under 90 or SpO₂ under 90% roughly doubles mortality." },
        { t: "They cause the haematoma", ok: false, why: "The artery tear causes it." },
        { t: "They do not matter once he reaches hospital", ok: false, why: "They matter most then." },
        { t: "They only affect the kidneys", ok: false, why: "The brain is most at risk." }
      ] },
      { type: "choose", tag: "Herniation", q: "His right pupil is dilating with a slow pulse and high BP. What now?", sec: "manage", heal: 15, options: [
        { t: "3% saline 250 mL over 10–20 minutes (or mannitol 0.5–1 g/kg), and urgent neurosurgery", ok: true, why: "Herniation signs." },
        { t: "Lower his BP with labetalol", ok: false, harm: 20, why: "High BP with a slow pulse is Cushing's response, a herniation sign: treat the herniation." },
        { t: "Sustained hyperventilation for hours", ok: false, harm: 10, why: "Only briefly for herniation; aim for normal CO₂." },
        { t: "Observe and repeat GCS in 4 hours", ok: false, harm: 30, why: "He is herniating." }
      ] },
      { type: "choose", tag: "Calculation", q: "If you choose mannitol 20% at 0.5–1 g/kg, what is the range for 70 kg?", sec: "drugs", options: [
        { t: "35–70 g, over 15–20 minutes (avoid if hypotensive; catheter)", ok: true, why: "0.5 × 70 = 35 g; 1 × 70 = 70 g." },
        { t: "350–700 g", ok: false, harm: 25, why: "Ten times the dose." },
        { t: "3.5–7 g", ok: false, harm: 10, why: "A tenth of the dose." },
        { t: "70 g every hour", ok: false, harm: 20, why: "Not a repeated hourly dose." }
      ] },
      { type: "choose", tag: "Transfer", scene: "<p>CT and neurosurgery are at the national referral hospital, hours away by mountain road. During preparation his GCS falls to 8.</p>", vitals: { GCS: "8" }, q: "Before transfer?", sec: "staging", heal: 10, options: [
        { t: "Secure the airway (intubate, GCS 8 or less), oxygen, IV access, BP support, collar, glucose check, written GCS chart, and go", ok: true, why: "Early, well-prepared transfer is essential." },
        { t: "Transfer without the airway secured to save time", ok: false, harm: 25, why: "GCS 8 or less: secure the airway first." },
        { t: "Wait overnight for the morning flight", ok: false, harm: 30, why: "He needs surgery now." },
        { t: "Sedate him with diazepam for the trip, without an airway", ok: false, harm: 25, why: "Avoid sedatives; GCS 8 or less needs a secured airway first." }
      ] },
      { type: "choose", tag: "CT", img: IMG.edh, q: "The CT on arrival shows this. What is it?", sec: "overview", options: [
        { t: "A bright, lens-shaped (biconvex) extradural collection: emergency surgery", ok: true, why: "Extradural haematoma." },
        { t: "A crescent-shaped chronic subdural", ok: false, why: "Subdurals are crescent-shaped, not lens-shaped." },
        { t: "Normal CT", ok: false, harm: 20, why: "There is a large collection." },
        { t: "Diffuse axonal injury", ok: false, why: "That shows little on CT." }
      ] },
      { type: "choose", tag: "Seizures", q: "Severe TBI. What about seizure prophylaxis?", sec: "drugs", options: [
        { t: "Levetiracetam load 20 mg/kg (max 3 g) IV, then 500–1,000 mg twice daily for 7 days", ok: true, why: "Reduces early seizures in severe TBI." },
        { t: "Lifelong phenytoin", ok: false, why: "Prophylaxis is for 7 days." },
        { t: "Diazepam infusion", ok: false, harm: 10, why: "Not prophylaxis." },
        { t: "Never treat seizures in head injury", ok: false, harm: 20, why: "Seizures cause secondary injury." }
      ] },
      { type: "choose", tag: "A different patient", scene: "<p><b>A different patient</b>, 72, on warfarin, bumped her head. GCS 15, no symptoms.</p>", q: "What does she need?", sec: "manage", options: [
        { t: "CT within 8 hours even if well; reverse warfarin (vitamin K and prothrombin complex or FFP) if bleeding", ok: true, why: "Anticoagulated patients (NICE)." },
        { t: "Home: GCS 15", ok: false, harm: 20, why: "Anticoagulants and age 65+ are CT criteria." },
        { t: "Double her warfarin", ok: false, harm: 25, why: "No." },
        { t: "Skull X-ray only", ok: false, harm: 10, why: "Not in place of CT." }
      ] }
    ],
    debrief: `<ul><li><b>Lucid interval + temporal injury + falling GCS + same-side pupil</b> = extradural haematoma.</li>
      <li><b>Prevent secondary injury:</b> SpO₂ 94–98%, SBP 100 or more (110 if 15–49 or over 70), head up 30°, normal CO₂, glucose 6–10.</li>
      <li><b>Tranexamic acid 1 g</b> within 3 h (GCS 9–15). <b>No steroids.</b></li>
      <li><b>Herniation:</b> 3% saline 250 mL or mannitol 0.5–1 g/kg; urgent neurosurgery. Intubate if GCS 8 or less before transfer.</li>
      <li><b>Alcohol never explains low GCS.</b> Anticoagulated: CT within 8 h.</li></ul>`
  });

  /* ===================== 27. Postpartum pulmonary embolism ===================== */
  add({
    id: "pe-postpartum", chapter: "vte-adult", chapterTitle: "DVT & Pulmonary Embolism — Adults",
    title: "Two weeks after the caesarean", teaser: "A new mother is suddenly breathless. One calf is swollen.", specialty: "Medicine", hue: 200, level: 2, diff: 3, band: 4,
    badge: "Clot Hunter", diagnosis: "Pulmonary embolism with left leg DVT, 2 weeks after caesarean section",
    patient: "Woman, 34 years, breastfeeding", setting: "Regional hospital, Phuentsholing",
    vitals: { Pulse: "118", SpO2: "90%", BP: "112/70", Weight: "60 kg" }, start: 60, target: 90,
    decay: { grace: 85, every: 10, drop: 5, why: "The clot load grew while anticoagulation waited." },
    intro: "<p>A 34-year-old woman had a caesarean section <b>2 weeks ago</b>. This morning she became <b>suddenly breathless</b>.</p>",
    stages: [
      { type: "history", q: "Take her history.", items: [
        { t: "How did the breathlessness start? Chest pain? Blood?", a: "<b>Sudden</b>; sharp pain on breathing in; no blood.", k: "key", why: "Sudden breathlessness and pleuritic pain.", sec: "presentation" },
        { t: "Any leg pain or swelling?", a: "<b>Left calf swollen and painful</b> for 3 days.", k: "key", why: "DVT.", sec: "presentation" },
        { t: "Previous clots? Surgery? Pills?", a: "Caesarean 2 weeks ago; no previous clots.", k: "key", why: "Postpartum and recent surgery are risk factors.", sec: "overview" },
        { t: "Fever or cough with sputum?", a: "No.", k: "ok", why: "Pneumonia is a mimic.", sec: "ddx" },
        { t: "Is she breastfeeding?", a: "Yes.", k: "key", why: "Changes the choice of anticoagulant.", sec: "presentation" },
        { t: "Any bleeding problems or heavy lochia?", a: "No.", k: "ok", why: "Bleeding risk before anticoagulation.", sec: "invest" },
        { t: "Baby's name", a: "Sonam.", k: "low", why: "Not relevant." }
      ] },
      { type: "exam", q: "Examine her.", items: [
        { t: "Legs", a: "<b>Left calf swollen, warm, pitting oedema.</b>", img: IMG.dvtleg, k: "key", why: "Clinical DVT.", sec: "presentation" },
        { t: "Pulse, SpO₂, RR, BP", a: "Pulse 118, SpO₂ 90%, RR 28, BP 112/70.", k: "key", why: "Tachycardia and hypoxia; BP normal: not high-risk PE.", sec: "presentation" },
        { t: "Chest", a: "Clear.", k: "ok", why: "No consolidation or pneumothorax.", sec: "ddx" },
        { t: "Heart", a: "Tachycardic, no murmur.", k: "ok", why: "Baseline.", sec: "presentation" },
        { t: "Wound", a: "Healing well.", k: "ok", why: "Excludes wound sepsis.", sec: "ddx" },
        { t: "Thyroid", a: "Normal.", k: "low", why: "Not relevant." }
      ] },
      { type: "choose", tag: "Wells", q: "Her Wells score for PE is over 4. What does that mean?", sec: "invest", options: [
        { t: "PE likely: CTPA immediately; if imaging will take more than 4 hours, start interim anticoagulation now", ok: true, why: "NICE two-level Wells." },
        { t: "PE unlikely: D-dimer first", ok: false, harm: 10, why: "D-dimer is for Wells 4 or less." },
        { t: "Wait for a D-dimer before deciding anything", ok: false, harm: 15, why: "Likely PE goes straight to imaging." },
        { t: "Treat as pneumonia", ok: false, harm: 20, why: "No fever or consolidation." }
      ] },
      { type: "choose", tag: "Interim", q: "CTPA will take several hours. She weighs 60 kg. What do you start?", sec: "manage", heal: 15, options: [
        { t: "Enoxaparin 1 mg/kg SC 12-hourly: 60 mg", ok: true, why: "Interim therapeutic anticoagulation; a drug that can be continued." },
        { t: "Enoxaparin 40 mg once daily", ok: false, harm: 15, why: "That is a prophylactic dose." },
        { t: "Nothing until the scan", ok: false, harm: 20, why: "Start interim anticoagulation if results take over 4 hours." },
        { t: "Alteplase", ok: false, harm: 30, why: "Thrombolysis is for haemodynamically unstable PE." }
      ] },
      { type: "tests", q: "Choose your investigations.", items: [
        { t: "CT pulmonary angiogram", tier: 3, tat: 240, a: "<b>Filling defects in both pulmonary arteries.</b>", img: IMG.ctpa, k: "key", why: "Wells over 4: CTPA.", sec: "invest" },
        { t: "ECG", tier: 1, tat: 5, a: "Sinus tachycardia.", k: "key", why: "Tachycardia, RV strain; excludes ACS.", sec: "invest" },
        { t: "Creatinine, FBC and clotting", tier: 2, tat: 45, a: "Normal.", k: "key", why: "Before anticoagulation.", sec: "invest" },
        { t: "Chest X-ray", tier: 1, tat: 30, a: "Clear.", k: "ok", why: "To exclude other causes.", sec: "invest" },
        { t: "Echo", tier: 2, tat: 60, a: "No RV dilatation.", k: "ok", why: "RV strain; useful where CTPA is unavailable.", sec: "invest" },
        { t: "Leg ultrasound", tier: 2, tat: 30, a: "Left femoral vein thrombus.", k: "ok", why: "With echo where CTPA is unavailable.", sec: "invest" },
        { t: "Troponin", tier: 2, tat: 60, a: "Normal.", k: "ok", why: "Risk assessment.", sec: "invest" },
        { t: "D-dimer", tier: 2, tat: 60, a: "Raised.", k: "low", why: "Wells over 4 goes straight to imaging." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why did she form a clot?", sec: "patho", options: [
        { t: "Virchow's triad: stasis, endothelial injury and hypercoagulability (postpartum, after surgery)", ok: true, why: "A leg vein thrombus embolised to the lungs." },
        { t: "A heart valve infection", ok: false, why: "No." },
        { t: "Breastfeeding causes clots", ok: false, why: "No." },
        { t: "Low platelets", ok: false, why: "Not the mechanism." }
      ] },
      { type: "choose", tag: "Thrombolysis?", q: "PE confirmed; BP 112/70, no RV dilatation. Thrombolyse?", sec: "manage", options: [
        { t: "No: stable PE is not thrombolysed; rescue only if it deteriorates", ok: true, why: "Even with RV dysfunction, stable PE does not get thrombolysis." },
        { t: "Yes, alteplase 100 mg now", ok: false, harm: 25, why: "Bleeding risk without benefit in stable PE." },
        { t: "IVC filter", ok: false, harm: 10, why: "Only if anticoagulation is contraindicated or PE recurs despite it." },
        { t: "Stop anticoagulation", ok: false, harm: 30, why: "No." }
      ] },
      { type: "choose", tag: "Breastfeeding", q: "Which long-term anticoagulant suits a breastfeeding mother?", sec: "presentation", options: [
        { t: "LMWH, or warfarin overlapped with LMWH for at least 5 days until INR 2 or more twice", ok: true, why: "Breastfeeding-compatible anticoagulation." },
        { t: "Apixaban", ok: false, why: "The chapter's breastfeeding choice is LMWH or warfarin." },
        { t: "Aspirin alone", ok: false, harm: 20, why: "Not treatment for PE." },
        { t: "Stop breastfeeding and use nothing", ok: false, harm: 25, why: "She needs anticoagulation." }
      ] },
      { type: "choose", tag: "Duration", q: "How long?", sec: "presentation", options: [
        { t: "At least 3 months and until 6 weeks postpartum", ok: true, why: "Provoked VTE." },
        { t: "2 weeks", ok: false, harm: 15, why: "Too short." },
        { t: "Lifelong", ok: false, why: "Provoked VTE usually stops once the cause has gone." },
        { t: "Until the calf swelling settles", ok: false, harm: 10, why: "Duration is fixed by the guideline." }
      ] },
      { type: "choose", tag: "A different patient", scene: "<p><b>A different patient</b>, 58, with cancer: confirmed PE, now BP 80/50 for 15 minutes despite fluid, RV dilated on echo.</p>", vitals: { BP: "80/50" }, q: "What now?", sec: "manage", options: [
        { t: "High-risk PE: unfractionated heparin (80 units/kg bolus, then 18 units/kg/h) and systemic thrombolysis with alteplase 100 mg over 2 hours", ok: true, why: "Haemodynamically unstable PE." },
        { t: "Oral apixaban and review tomorrow", ok: false, harm: 30, why: "He is in shock." },
        { t: "Furosemide", ok: false, harm: 20, why: "Not a treatment for PE." },
        { t: "Wait for a CTPA report", ok: false, harm: 20, why: "Already confirmed; act now." }
      ] }
    ],
    debrief: `<ul><li><b>Two-level Wells:</b> unlikely → D-dimer; likely → imaging (CTPA; leg ultrasound + echo where unavailable).</li>
      <li><b>Interim anticoagulation</b> if results take more than 4 h: enoxaparin 1 mg/kg 12-hourly.</li>
      <li><b>Treatment:</b> apixaban 10 mg BD × 7 days then 5 mg BD; or LMWH + warfarin until INR 2 or more twice. Breastfeeding: LMWH or warfarin.</li>
      <li><b>Stable PE: no thrombolysis.</b> Unstable: UFH + alteplase 100 mg over 2 h.</li>
      <li><b>Duration:</b> review at 3 months; postpartum at least 3 months and 6 weeks after delivery.</li></ul>`
  });

  /* ===================== 28. Alcohol-related acute pancreatitis ===================== */
  add({
    id: "pancreatitis-ara", chapter: "pancreatitis-adult", chapterTitle: "Acute Pancreatitis — Adults",
    title: "The morning after the festival", teaser: "Pain boring through to his back and vomiting since dawn.", specialty: "Surgery", hue: 40, level: 2, diff: 3, band: 4,
    badge: "Fluid Wise", diagnosis: "Acute alcohol-related pancreatitis, predicted mild (BISAP 1)",
    patient: "Man, 42 years", setting: "District hospital, Trongsa",
    vitals: { Pulse: "112", BP: "118/76", Temp: "37.9 °C", SpO2: "95%", Weight: "60 kg" }, start: 70, target: 100,
    intro: "<p>A 42-year-old man comes the morning after a festival with <b>severe upper abdominal pain going through to his back</b> and repeated vomiting.</p>",
    stages: [
      { type: "history", q: "Take his history.", items: [
        { t: "Describe the pain", a: "<b>Constant, boring through to the back</b>; easier sitting forward.", k: "key", why: "Typical pancreatic pain.", sec: "presentation" },
        { t: "Alcohol", a: "<b>Drinks ara daily</b>; heavy drinking at the festival.", k: "key", why: "The leading cause in Bhutanese men.", sec: "overview" },
        { t: "Previous attacks or gallstones?", a: "None known.", k: "ok", why: "Recurrent attacks lead to chronic pancreatitis.", sec: "overview" },
        { t: "Medicines", a: "None.", k: "ok", why: "Azathioprine, valproate, thiazides and steroids can cause it.", sec: "overview" },
        { t: "Chest pain or sweating?", a: "No.", k: "ok", why: "Inferior MI is a mimic.", sec: "ddx" },
        { t: "Last drink", a: "Last night.", k: "key", why: "Watch for alcohol withdrawal.", sec: "manage" },
        { t: "Favourite archery team", a: "The village team.", k: "low", why: "Not relevant." }
      ] },
      { type: "exam", q: "Examine him.", items: [
        { t: "Abdomen", a: "<b>Epigastric tenderness and guarding</b>; not rigid.", k: "key", why: "Less rigid than a perforation.", sec: "presentation" },
        { t: "Pulse, BP, temperature, SpO₂, urine", a: "Pulse 112, BP 118/76, 37.9 °C, SpO₂ 95%; dry mouth.", k: "key", why: "Tachycardia and dryness: hypovolaemic.", sec: "presentation" },
        { t: "Flanks and navel", a: "No bruising.", img: IMG.cullen, k: "ok", why: "Grey Turner and Cullen signs are rare, late signs of severe disease.", sec: "presentation" },
        { t: "Eyes for jaundice", a: "Not jaundiced.", k: "ok", why: "Jaundice suggests a duct stone; think of cholangitis.", sec: "presentation" },
        { t: "Confusion, tremor", a: "Alert, slight tremor.", k: "ok", why: "Confusion is a warning sign; tremor suggests withdrawal.", sec: "presentation" },
        { t: "Knee reflexes", a: "Normal.", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Choose your investigations.", items: [
        { t: "Lipase", tier: 2, tat: 60, a: "<b>9 times the upper limit.</b>", k: "key", why: "Over 3 times normal supports the diagnosis.", sec: "invest" },
        { t: "Ultrasound of gallbladder and ducts", tier: 2, tat: 30, a: "<b>No gallstones</b>; bulky pancreas.", k: "key", why: "Every patient, in the first 24 hours.", sec: "invest" },
        { t: "Urea, creatinine, electrolytes", tier: 2, tat: 45, a: "Normal.", k: "key", why: "Organ failure and BISAP.", sec: "invest" },
        { t: "Liver tests", tier: 2, tat: 60, a: "ALT 48.", k: "key", why: "ALT over about 150 suggests gallstones.", sec: "invest" },
        { t: "Calcium, triglycerides, glucose", tier: 2, tat: 60, a: "Normal.", k: "key", why: "Other causes.", sec: "invest" },
        { t: "ECG", tier: 1, tat: 5, a: "Sinus tachycardia.", k: "key", why: "Inferior MI mimic.", sec: "invest" },
        { t: "FBC and CRP", tier: 2, tat: 60, a: "White cells 14; CRP 40.", k: "ok", why: "CRP over 150 at 48 hours predicts severe disease.", sec: "invest" },
        { t: "Chest X-ray", tier: 1, tat: 30, a: "No effusion.", k: "ok", why: "Pleural effusion counts in BISAP.", sec: "invest" },
        { t: "CT with contrast today", tier: 3, tat: 240, a: "Not needed.", img: IMG.pancct, k: "low", why: "Early CT does not change management and underestimates necrosis." }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Is this acute pancreatitis?", sec: "glance", options: [
        { t: "Yes: typical pain plus lipase over 3 times normal (2 of 3 criteria); alcohol-related, as there are no stones", ok: true, why: "Two of three criteria." },
        { t: "No: a CT is required for diagnosis", ok: false, why: "Two of three; imaging is only one." },
        { t: "Yes, and severe, because lipase is 9 times normal", ok: false, why: "The lipase level does not predict severity." },
        { t: "Perforated ulcer", ok: false, why: "Lipase very high, abdomen not rigid." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "What happens inside the pancreas?", sec: "patho", options: [
        { t: "Trypsinogen activates inside acinar cells, the pancreas digests itself, and inflammation drives fluid into the retroperitoneum", ok: true, why: "Third-space losses and a systemic inflammatory response." },
        { t: "A bacterial infection from the start", ok: false, why: "Infection comes later, if at all." },
        { t: "Insulin deficiency", ok: false, why: "Not the mechanism." },
        { t: "A stomach ulcer eroding into it", ok: false, why: "Not the mechanism." }
      ] },
      { type: "choose", tag: "Fluids", q: "He is tachycardic and dry. He weighs 60 kg. Which fluid plan?", sec: "manage", heal: 15, options: [
        { t: "Ringer's lactate 10 mL/kg (600 mL) over 2 hours, then 1.5 mL/kg/hour (90 mL/h), reassessing at 3, 12, 24, 48 and 72 hours", ok: true, why: "Moderate fluids (WATERFALL)." },
        { t: "Aggressive fluids: 20 mL/kg bolus then 3 mL/kg/hour", ok: false, harm: 15, why: "More fluid overload with no benefit in WATERFALL." },
        { t: "No IV fluid", ok: false, harm: 20, why: "He is hypovolaemic." },
        { t: "5% dextrose at 50 mL/hour", ok: false, harm: 10, why: "Ringer's lactate is the fluid." }
      ] },
      { type: "choose", tag: "Supportive care", multi: true, q: "What else? Select all that apply.", sec: "manage", heal: 10, options: [
        { t: "Paracetamol regularly plus morphine titrated (opioids are safe)", ok: true, why: "Analgesia." },
        { t: "Thiamine 100 mg three times daily (IV if vomiting), before glucose; watch for withdrawal", ok: true, why: "Alcohol use." },
        { t: "Low-fat oral diet as soon as pain and vomiting allow, usually within 24–48 hours", ok: true, why: "Early feeding beats fasting; no need to wait for lipase to fall." },
        { t: "Enoxaparin 40 mg SC daily", ok: true, why: "Thromboprophylaxis unless bleeding." },
        { t: "Prophylactic meropenem", ok: false, harm: 15, why: "No prophylactic antibiotics." },
        { t: "Nil by mouth until lipase is normal", ok: false, harm: 10, why: "Early feeding." }
      ] },
      { type: "choose", tag: "Severity", q: "BISAP is 1 and there is no organ failure. Where should he be treated?", sec: "staging", options: [
        { t: "The ward here, with daily organ failure checks; refer if organ failure, BISAP 3 or more, or not improving at 48 hours", ok: true, why: "Likely mild." },
        { t: "ICU now", ok: false, why: "No organ failure." },
        { t: "Home today", ok: false, harm: 15, why: "He needs IV fluids and observation." },
        { t: "Theatre for necrosectomy", ok: false, harm: 30, why: "No." }
      ] },
      { type: "choose", tag: "Day 10", scene: "<p><b>A different patient</b> with severe pancreatitis: on day 10, new fever, rising CRP and deterioration. CT shows <b>gas in a necrotic collection</b>.</p>", img: IMG.pancct, q: "What is right?", sec: "manage", options: [
        { t: "Infected necrosis: meropenem (or piptazo), then step-up drainage; necrosectomy only if needed, ideally after about 4 weeks", ok: true, why: "Step-up approach." },
        { t: "Immediate open necrosectomy", ok: false, harm: 20, why: "Antibiotics and drainage first; necrosectomy after walling off." },
        { t: "Paracetamol only", ok: false, harm: 25, why: "Infected necrosis needs antibiotics." },
        { t: "This is normal; ignore", ok: false, harm: 30, why: "Later deaths come from infected necrosis." }
      ] },
      { type: "choose", tag: "Gallstones", q: "<b>Another patient</b> had mild gallstone pancreatitis that has settled. When should the gallbladder come out?", sec: "manage", options: [
        { t: "During the same admission", ok: true, why: "Reduces recurrent biliary events from about 1 in 6 to 1 in 20 (PONCHO)." },
        { t: "In 6 months", ok: false, harm: 10, why: "Recurrences in the meantime." },
        { t: "Never", ok: false, harm: 10, why: "Recurrence risk." },
        { t: "Only after a second attack", ok: false, harm: 10, why: "Same admission." }
      ] },
      { type: "choose", tag: "Prevention", q: "Before discharge, what matters most for him?", sec: "complications", options: [
        { t: "A brief alcohol intervention and referral to alcohol services: continued drinking makes recurrence very likely", ok: true, why: "Every admission is a chance." },
        { t: "Lifelong antibiotics", ok: false, why: "No." },
        { t: "A routine CT every month", ok: false, why: "No." },
        { t: "Avoid all fat forever", ok: false, why: "The cause is alcohol." }
      ] }
    ],
    debrief: `<ul><li><b>Diagnosis: 2 of 3</b> — typical pain, lipase over 3 × normal, imaging. The lipase level does not predict severity.</li>
      <li><b>Ultrasound everyone</b> for gallstones; check calcium, triglycerides, ALT.</li>
      <li><b>Moderate fluids:</b> Ringer's lactate 10 mL/kg if dry, then 1.5 mL/kg/h; reassess often.</li>
      <li><b>Feed early</b>; opioids are safe; thiamine; enoxaparin. <b>No prophylactic antibiotics.</b></li>
      <li><b>Refer</b> for organ failure, BISAP 3 or more, or no improvement at 48 h. Gallstones: cholecystectomy in the same admission.</li></ul>`
  });
})();
