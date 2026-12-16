/* Clinical Quest cases, set 14 (16 Dec 2026): high-altitude illness, testicular torsion, puerperal sepsis.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources.
   Points a chapter marks NOT VERIFIED are left out. Patient names are left out. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {
    helicopter: {src: "images/altitude-helicopter.jpg",cap: "Helicopter evacuation: descent, by any means, is the definitive treatment",by: "valcker from Paris",lic: "CC BY 2.0",page: "https://commons.wikimedia.org/wiki/File:Helicopter_evac_in_Himalaya_evacuation_of_an_old_man_suffering_altitude_sickness._(12192425724).jpg"},
    torsion: {src: "images/torsion-us.jpg",cap: "Colour Doppler of a twisted testis: no flow (in a classic story, theatre does not wait for a scan)",by: "Chee-Wai Mak and Wen-Sheng Tzeng (Sonography, InTech 2012)",lic: "CC BY 3.0",page: "https://commons.wikimedia.org/wiki/File:Scrotal_ultrasonography_of_testicular_torsion.jpg"}
  };

  /* ===================== 1. High-altitude illness: second night at Laya ===================== */
  add({
    id: "altitude-laya", chapter: "altitude-adult", chapterTitle: "High-Altitude Illness — AMS, HACE and HAPE",
    title: "Second night at Laya", teaser: "A lowland teacher, breathless at rest at 3,800 m, with a cough that is turning pink.", specialty: "Wilderness", hue: 210, level: 3, diff: 4, band: 5,
    badge: "Summit Survivor", diagnosis: "High-altitude pulmonary oedema (HAPE) progressing to high-altitude cerebral oedema (HACE)",
    patient: "Woman, 29 years, teacher from Samtse", setting: "Laya BHU, about 3,800 m · night, oxygen cylinder available",
    vitals: { Pulse: "122", RR: "32", SpO2: "70%", Temp: "37.8 °C" }, start: 45, target: 25,
    decay: { grace: 20, every: 10, drop: 6, why: "Every hour high up, the lungs and brain swelled further." },
    objectives: [
      { t: "Recognise HAPE and HACE, and separate them from their mimics", stages: [3, 4, 8, 13] },
      { t: "Treat HAPE: descend, oxygen, warmth, nifedipine; no diuretics", stages: [5, 6, 7] },
      { t: "Treat HACE: descend with escort and dexamethasone", stages: [8, 9] },
      { t: "Manage simple AMS and know how far to descend", stages: [10, 11] },
      { t: "Prevent altitude illness on the next ascent", stages: [12] }
    ],
    pitfalls: [
      { id: "push-on", t: "Continuing ascent with symptoms: HACE or HAPE." },
      { id: "alone", t: "Sending an ataxic patient down alone: falls and getting lost." },
      { id: "wait-drugs", t: "Waiting for drugs to work instead of descending." },
      { id: "pneumonia", t: "Calling HAPE 'pneumonia' and staying high: death. HAPE improves dramatically with descent." },
      { id: "diuretic", t: "Giving a diuretic for HAPE: not recommended." }
    ],
    intro: "<p>A 29-year-old teacher from Samtse, newly posted to Laya, reached the village yesterday after a three-day walk from Gasa. Her colleagues bring her to the BHU at night: she is <b>breathless sitting still</b> and has a cough.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "How did she come up, and how long has she been here?", a: "Three days' walk from Gasa; this is her <b>second night at Laya</b>. She lives at low altitude in Samtse.", k: "key", why: "HAPE usually starts 2–4 days after ascent, often on the second night; lowlanders ascending quickly are at risk.", sec: "overview" },
        { t: "Breathless at rest? What is she coughing up?", a: "Breathless even lying still. Dry cough this afternoon, now <b>frothy and pinkish</b>.", k: "key", why: "Breathlessness at rest and a cough becoming frothy are HAPE features and danger signs.", sec: "presentation" },
        { t: "Headache, vomiting, confusion?", a: "A headache since yesterday; vomited once. Her friends think she is a little slow.", k: "key", why: "Headache with nausea is AMS; any confusion raises the possibility of HACE.", sec: "presentation" },
        { t: "Any altitude illness before?", a: "Never been this high.", k: "ok", why: "A previous episode raises the risk of recurrence.", sec: "overview" },
        { t: "Alcohol or sleeping tablets?", a: "None.", k: "ok", why: "Both worsen altitude illness.", sec: "ddx" },
        { t: "Is anyone else in her room unwell? Is there a stove in a closed room?", a: "She sleeps alone; the room has a wood stove and the window is open.", k: "ok", why: "Several people ill near a stove in a closed hut suggests carbon monoxide poisoning.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine her.", items: [
        { t: "Chest", a: "<b>Crackles</b> at both bases, worse on the right. RR 32.", k: "key", why: "Crackles with breathlessness at rest fit HAPE.", sec: "presentation" },
        { t: "Heel-to-toe walk (with support)", a: "She manages a straight line tonight, slowly.", k: "key", why: "Tandem walking is the key bedside test for HACE: ataxia means HACE.", sec: "presentation" },
        { t: "Compare her SpO₂ with her healthy colleague's", a: "Hers 70%; her colleague's 88%.", k: "key", why: "A value far below companions is a warning; typical healthy values near 4,000 m are about 85–90%.", sec: "invest" },
        { t: "Temperature and pulse", a: "37.8 °C, pulse 122.", k: "ok", why: "Low-grade fever and tachycardia occur in HAPE; they do not mean pneumonia.", sec: "presentation" },
        { t: "Ankles for oedema", a: "None.", k: "low", why: "Not useful here." }
      ] },
      { type: "tests", q: "At a BHU the tests are few. Choose.", items: [
        { t: "Repeat pulse oximetry on oxygen", tier: 1, tat: 1, a: "Rises to 91% on 6 L/min by mask.", k: "key", why: "Oxygen to SpO₂ over 90% can be life-saving on its own in a health centre.", sec: "manage" },
        { t: "Blood glucose", tier: 1, tat: 2, a: "6.2 mmol/L.", k: "ok", why: "Excludes hypoglycaemia as a cause of slowness.", sec: "ddx" },
        { t: "Chest X-ray", tier: 2, tat: 1440, a: "Only after descent: patchy right-sided oedema.", k: "low", why: "Not available here and not needed for the diagnosis, which is clinical." }
      ] },
      { type: "choose", tag: "Differential diagnosis", multi: true, q: "What else could cause this at altitude? Select all that apply.", sec: "ddx",
        teach: "Altitude illness has mimics: pneumonia, carbon monoxide from stoves in closed huts, dehydration or exhaustion, hypoglycaemia, alcohol or sedatives, and migraine, stroke or bleeding.", options: [
        { t: "Pneumonia", ok: true, why: "Fever and focal signs; but HAPE improves rapidly with descent." },
        { t: "Carbon monoxide poisoning", ok: true, why: "Stoves in closed tents or huts; several people ill." },
        { t: "Dehydration or exhaustion", ok: true, why: "Improves with fluids and rest." },
        { t: "Hypoglycaemia", ok: true, why: "Check glucose." },
        { t: "Alcohol or sedatives", ok: true, why: "History; they worsen AMS." },
        { t: "Gout", ok: false, why: "Not a cause of breathlessness or confusion." }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the most likely diagnosis?", sec: "overview", heal: 5,
        teach: "HAPE: 2–4 days after ascent, often the second night: breathless at rest, dry then frothy cough, crackles, low SpO₂, low-grade fever.", options: [
        { t: "High-altitude pulmonary oedema (HAPE)", ok: true, why: "Second night, breathless at rest, frothy cough, crackles, SpO₂ far below her colleague's.", ref: "WMS 2024; Bhutan STG 2024 §1.8" },
        { t: "Pneumonia: antibiotics and stay at Laya", ok: false, harm: 20, pit: "pneumonia", why: "Staying high with HAPE kills; it improves dramatically with descent." },
        { t: "Simple acute mountain sickness", ok: false, harm: 10, why: "AMS does not cause breathlessness at rest and crackles." },
        { t: "Asthma", ok: false, harm: 5, why: "No wheeze or history; this is lung oedema." }
      ] },
      { type: "choose", tag: "Treatment", multi: true, q: "What do you do? Select all that apply.", sec: "manage", heal: 15,
        teach: "HAPE: descend, minimise exertion (carry), oxygen to SpO₂ over 90%, keep warm. Nifedipine if descent or oxygen is delayed. Diuretics are not recommended.", options: [
        { t: "Oxygen to SpO₂ over 90%", ok: true, why: "Can be life-saving on its own.", ref: "WMS 2024" },
        { t: "Plan descent of 300–1,000 m as soon as safely possible; carry her, no walking uphill or exertion", ok: true, why: "Descent is the definitive treatment; exertion worsens HAPE." },
        { t: "Keep her warm", ok: true, why: "Cold raises pulmonary pressure further." },
        { t: "Nifedipine, because descent tonight is delayed", ok: true, why: "It lowers the pulmonary artery pressure that drives the leak." },
        { t: "Furosemide for the lung water", ok: false, harm: 15, pit: "diuretic", why: "Diuretics are not recommended in HAPE." },
        { t: "Rest tonight and continue the trek to Lunana tomorrow", ok: false, harm: 25, pit: "push-on", why: "Never go higher with symptoms." }
      ] },
      { type: "choose", tag: "Drug dose", q: "Which nifedipine regimen?", sec: "drugs",
        teach: "HAPE: nifedipine 20 mg 8-hourly (STG) or 30 mg modified-release 12-hourly (WMS), when descent or oxygen is delayed.", options: [
        { t: "Nifedipine 20 mg every 8 hours (or 30 mg modified-release every 12 hours)", ok: true, why: "The STG and WMS regimens.", ref: "Bhutan STG 2024 §1.8; WMS 2024" },
        { t: "Nifedipine 200 mg every 8 hours", ok: false, harm: 15, why: "A tenfold overdose: severe hypotension." },
        { t: "Nifedipine 20 mg once a week", ok: false, why: "Far too infrequent." },
        { t: "Acetazolamide 125 mg instead", ok: false, why: "That is the AMS prevention dose; HAPE needs oxygen, descent and nifedipine." }
      ] },
      { type: "choose", tag: "No way down tonight", scene: "<p>It is snowing hard and dark; the path is too dangerous to descend until morning.</p>",
        q: "What do you do?", sec: "scenarios",
        teach: "When descent is impossible: oxygen, dexamethasone or nifedipine as indicated, a portable hyperbaric bag, and descent at first light; call the Royal Bhutan Helicopter Service where available.", options: [
        { t: "Oxygen, nifedipine, a hyperbaric bag if you have one, request helicopter evacuation, and descend at first light", ok: true, why: "These bridge her to descent.", ref: "WMS 2024; chapter hard situations" },
        { t: "Send her down alone with a torch", ok: false, harm: 20, pit: "alone", why: "Never send a sick patient down alone, least of all at night in snow." },
        { t: "Wait for the drugs to work and decide in two days", ok: false, harm: 15, pit: "wait-drugs", why: "Descend at the first safe moment; drugs are a bridge." },
        { t: "Stop the oxygen to save the cylinder for the morning", ok: false, harm: 20, why: "Oxygen is life-saving now." }
      ] },
      { type: "choose", tag: "Getting worse", scene: "<p><b>2 a.m.</b> She is confused and drowsy, and <b>cannot walk heel-to-toe</b>: she lurches to the side.</p>",
        vitals: { SpO2: "86%" }, q: "What has happened, and what do you add?", sec: "manage", heal: 10,
        teach: "Ataxia or confusion with altitude illness is HACE: an emergency. Immediate descent with an escort (carry if ataxic), oxygen, dexamethasone 8 mg, then 4 mg 6-hourly. HAPE with HACE: add dexamethasone.", options: [
        { t: "HACE has developed: add dexamethasone and get her down, carried, with an escort, as soon as it is possible", ok: true, why: "Ataxia is the giveaway; HACE kills within hours.", ref: "Bhutan STG 2024 §1.8; WMS 2024" },
        { t: "She is just tired: let her sleep", ok: false, harm: 20, why: "Untreated HACE progresses to coma and death within hours." },
        { t: "A sleeping tablet so she rests", ok: false, harm: 20, why: "Sedatives worsen altitude illness and mask HACE." },
        { t: "Let her walk down by herself so she keeps moving", ok: false, harm: 20, pit: "alone", why: "An ataxic patient falls and gets lost: carry her, with an escort." }
      ] },
      { type: "choose", tag: "Drug dose", q: "What dexamethasone regimen for HACE in an adult?", sec: "drugs",
        teach: "HACE: dexamethasone 8 mg PO, IV or IM, then 4 mg every 6 hours. AMS (moderate–severe): 4 mg every 6 hours. Child 0.15 mg/kg, max 4 mg.", options: [
        { t: "8 mg (PO, IV or IM), then 4 mg every 6 hours", ok: true, why: "The STG and WMS regimen.", ref: "Bhutan STG 2024 §1.8; WMS 2024" },
        { t: "0.8 mg once", ok: false, harm: 10, why: "A tenfold underdose." },
        { t: "80 mg IV", ok: false, harm: 10, why: "A tenfold overdose." },
        { t: "4 mg once daily", ok: false, why: "HACE needs 8 mg, then 4 mg every 6 hours." }
      ] },
      { type: "choose", tag: "Her colleague", scene: "<p>Her colleague, who also arrived yesterday, has a <b>headache, nausea and poor sleep</b>. He walks heel-to-toe normally; SpO₂ 88%; chest clear.</p>",
        q: "What do you advise?", sec: "manage",
        teach: "AMS: stop ascending, rest, fluids, paracetamol or ibuprofen, no alcohol or sleeping tablets; acetazolamide 250 mg twice daily speeds recovery. Descend if not better in 24 hours; re-ascend only when well, more slowly.", options: [
        { t: "AMS: stop ascending, rest, paracetamol, fluids, acetazolamide 250 mg twice daily; no alcohol or sleeping tablets; descend if not better in 24 hours", ok: true, why: "Most AMS resolves in 1–3 days with rest.", ref: "Bhutan STG 2024 §1.8" },
        { t: "Push on to Lunana tomorrow: it will pass", ok: false, harm: 15, pit: "push-on", why: "Never go higher with symptoms." },
        { t: "A sleeping tablet for the poor sleep", ok: false, harm: 10, why: "Sleeping tablets worsen altitude illness." },
        { t: "Acetazolamide 2,500 mg twice daily", ok: false, harm: 10, why: "A tenfold overdose: the treatment dose is 250 mg twice daily." }
      ] },
      { type: "choose", tag: "Descent", q: "How far down should someone with severe altitude illness go?", sec: "glance", img: IMG.helicopter,
        teach: "Descend 300–1,000 m, as soon as safely possible, by any means: on foot carried, by horse, or by helicopter.", options: [
        { t: "300–1,000 m, as soon as safely possible", ok: true, why: "Descent reverses the hypoxia.", ref: "Chapter at a glance" },
        { t: "50 m is enough", ok: false, why: "Too little to change the oxygen pressure." },
        { t: "Only to the next village at the same height", ok: false, harm: 10, why: "It must be a real descent." },
        { t: "Descent is not needed if drugs are given", ok: false, harm: 15, pit: "wait-drugs", why: "Drugs are a bridge; descent is the treatment." }
      ] },
      { type: "choose", tag: "Prevention", multi: true, q: "She will return to Laya after recovery. How should she go up? Select all that apply.", sec: "manage",
        teach: "Above 3,000 m: raise sleeping altitude by no more than 500 m a day, with a rest day every 3–4 days. Acetazolamide 125 mg twice daily from the day before ascent for higher-risk trips. Previous HAPE: nifedipine 30 mg MR twice daily from the day before ascent.", options: [
        { t: "Above 3,000 m, sleep no more than 500 m higher each night, with a rest day every 3–4 days", ok: true, why: "Slow ascent allows acclimatisation.", ref: "WMS 2024" },
        { t: "Nifedipine 30 mg modified-release twice daily from the day before ascent", ok: true, why: "She has had HAPE: that is the prevention regimen." },
        { t: "Know the danger signs and walk heel-to-toe each evening if she has symptoms", ok: true, why: "If she cannot, she goes down." },
        { t: "Fitness training means she will not get ill again", ok: false, why: "Fitness does not protect." },
        { t: "A few drinks to help her sleep the first night", ok: false, harm: 5, why: "Avoid alcohol in the first days at altitude." }
      ] },
      { type: "choose", tag: "Mimic", scene: "<p>Another night: a family of four in a closed hut with a stove all have <b>headache and vomiting</b>.</p>",
        q: "What must you think of first?", sec: "ddx",
        teach: "Several people ill together near a stove in a closed tent or hut suggests carbon monoxide poisoning, a mimic of altitude illness.", options: [
        { t: "Carbon monoxide poisoning: get them into fresh air and give oxygen", ok: true, why: "A shared source makes CO likely.", ref: "Chapter differential diagnosis" },
        { t: "Four simultaneous cases of AMS", ok: false, harm: 10, why: "Possible, but missing CO leaves them breathing it." },
        { t: "Food poisoning", ok: false, why: "Consider it, but the stove in a closed hut comes first." },
        { t: "Migraine runs in the family", ok: false, why: "Not with a shared, sudden onset." }
      ] }
    ],
    debrief: `<ul><li><b>Never go higher with symptoms</b>; descend 300–1,000 m for any severe illness.</li>
      <li><b>HAPE</b> (2–4 days, often the second night): breathless at rest, frothy cough, crackles, SpO₂ far below companions. Descend, carry, oxygen to over 90%, warm; nifedipine 20 mg 8-hourly or 30 mg MR 12-hourly if descent is delayed. No diuretics.</li>
      <li><b>HACE</b>: ataxia on heel-to-toe walking, confusion. Descend with an escort (carry), oxygen, dexamethasone 8 mg then 4 mg 6-hourly.</li>
      <li><b>AMS</b>: rest, analgesia, acetazolamide 250 mg BD; no alcohol or sleeping tablets.</li>
      <li><b>Prevent</b>: above 3,000 m sleep ≤500 m higher a night, rest day every 3–4 days; acetazolamide 125 mg BD; previous HAPE → nifedipine 30 mg MR BD. Think of carbon monoxide.</li></ul>`
  });

  /* ===================== 2. Testicular torsion: woke at 5 a.m. ===================== */
  add({
    id: "torsion-dawn", chapter: "testicular-torsion", chapterTitle: "Testicular Torsion",
    title: "Woke at five with pain", teaser: "A 14-year-old with sudden scrotal pain and vomiting. The clock is the enemy.", specialty: "Surgery", hue: 45, level: 2, diff: 2, band: 2,
    badge: "Six-Hour Rule", diagnosis: "Left testicular torsion (TWIST 7)",
    patient: "Boy, 14 years, 45 kg", setting: "District hospital, Lhuentse · surgeon at the regional referral hospital, 3 hours away",
    vitals: { Pulse: "104", Temp: "37.6 °C" }, start: 70, target: 20,
    decay: { grace: 15, every: 30, drop: 8, why: "The twisted cord kept strangling the testis: salvage falls from 80–100% at 6–8 hours to near zero at 12." },
    objectives: [
      { t: "Recognise torsion from the story and examination; do not be misled by fever", stages: [2, 3, 10] },
      { t: "Use the TWIST score to send boys to theatre without waiting for a scan", stages: [2, 3] },
      { t: "Know the time window and attempt manual detorsion when surgery is far", stages: [5, 6, 7] },
      { t: "Fix both testes, even after a successful detorsion", stages: [8, 9] },
      { t: "Tell torsion from its mimics, and examine the scrotum in abdominal pain", stages: [4, 11, 12] }
    ],
    pitfalls: [
      { id: "wait-scan", t: "Waiting for a morning ultrasound: the testis dies." },
      { id: "fever", t: "Excluding torsion because of fever or urinary symptoms: they can occur in torsion." },
      { id: "no-fix", t: "Sending a boy home after successful detorsion: he still needs surgery to fix both testes." },
      { id: "no-scrotum", t: "Not examining the scrotum in a boy with abdominal pain: torsion missed." }
    ],
    intro: "<p>A 14-year-old boy is brought in by his father at 8 a.m. He <b>woke at 5 a.m. with sudden severe pain in the left side of his scrotum</b> and has vomited twice. He is embarrassed and says his 'stomach' hurts.</p>",
    stages: [
      { type: "history", q: "Take a short, private history.", items: [
        { t: "Exactly when did the pain start, and how fast?", a: "Suddenly, at 5 a.m.: it woke him. Three hours ago.", k: "key", why: "Sudden severe pain; the time from onset is the most important number in torsion.", sec: "presentation" },
        { t: "Nausea or vomiting?", a: "Vomited twice.", k: "key", why: "Nausea and vomiting are common in torsion and score 1 on TWIST.", sec: "presentation" },
        { t: "Burning urine, discharge, fever? Is he sexually active?", a: "Feels a little hot; no burning, no discharge; not sexually active.", k: "key", why: "Epididymo-orchitis is gradual with dysuria; but fever or frequency do not exclude torsion.", sec: "ddx" },
        { t: "Any injury?", a: "No.", k: "ok", why: "Trauma is a mimic.", sec: "ddx" },
        { t: "School performance", a: "Good.", k: "low", why: "Not relevant." }
      ] },
      { type: "exam", q: "Examine him, with a chaperone.", items: [
        { t: "Look at and feel both testes", a: "Left testis <b>hard, swollen, tender, high-riding and lying horizontally</b>. Right normal.", k: "key", why: "A hard, swollen, high, horizontal testis is classic torsion; hard and swelling each score 2 on TWIST.", sec: "presentation" },
        { t: "Cremasteric reflex", a: "<b>Absent</b> on the left.", k: "key", why: "Usually absent in torsion; present in most epididymo-orchitis.", sec: "presentation" },
        { t: "Groins", a: "No hernia.", k: "ok", why: "An incarcerated inguinal hernia is a mimic.", sec: "ddx" },
        { t: "Abdomen", a: "Soft; mild lower abdominal tenderness on the left.", k: "ok", why: "Scrotal pain is often felt in the lower abdomen.", sec: "ddx" },
        { t: "Throat", a: "Normal.", k: "low", why: "Not relevant." }
      ] },
      { type: "choose", tag: "TWIST score", q: "Calculate his TWIST score (hard testis 2, swelling 2, nausea/vomiting 1, high-riding 1, absent cremasteric reflex 1).", sec: "staging",
        teach: "TWIST: hard testis 2, swelling 2, nausea or vomiting 1, high-riding testis 1, absent cremasteric reflex 1. Score 5 or more: theatre without a scan. 3–4: urgent Doppler. A low score does not make a classic story safe.", options: [
        { t: "7", ok: true, why: "2 + 2 + 1 + 1 + 1 = 7.", ref: "Mohammed 2025 (TWIST)" },
        { t: "5", ok: false, why: "You missed two points: he has every feature." },
        { t: "3", ok: false, harm: 5, why: "A low count could wrongly send him for a scan first." },
        { t: "10", ok: false, why: "The maximum TWIST score is 7." }
      ] },
      { type: "choose", tag: "Decision", img: IMG.torsion, q: "TWIST 7 at 3 hours. What do you do?", sec: "manage", heal: 15,
        teach: "Suspected torsion goes to the surgeon now. TWIST 5 or more: urgent exploration without imaging. Colour Doppler only if the picture is equivocal.", options: [
        { t: "Urgent surgical exploration now, without waiting for a scan", ok: true, why: "TWIST 5 or more; time decides the outcome.", ref: "Merck 2025; Mohammed 2025" },
        { t: "Doppler ultrasound in the morning, then decide", ok: false, harm: 20, pit: "wait-scan", why: "Waiting for a morning scan lets the testis die." },
        { t: "Antibiotics for epididymo-orchitis", ok: false, harm: 20, pit: "fever", why: "The picture is torsion; mild fever does not exclude it." },
        { t: "Analgesia and review in 6 hours", ok: false, harm: 20, why: "Salvage falls to near zero at 12 hours." }
      ] },
      { type: "choose", tag: "Differential diagnosis", multi: true, q: "Which conditions can mimic torsion? Select all that apply.", sec: "ddx",
        teach: "Mimics: epididymo-orchitis (gradual, dysuria, reflex present), torsion of the appendix testis (upper-pole tenderness), incarcerated hernia, trauma, and appendicitis (referred pain).", options: [
        { t: "Epididymo-orchitis", ok: true, why: "Gradual, with dysuria and fever; the reflex is present." },
        { t: "Torsion of the appendix testis", ok: true, why: "Localised upper-pole tenderness in a child." },
        { t: "Incarcerated inguinal hernia", ok: true, why: "A groin lump with bowel obstruction." },
        { t: "Appendicitis", ok: true, why: "Referred pain: examine the scrotum in every boy with abdominal pain." },
        { t: "Trauma", ok: true, why: "The history tells you." },
        { t: "Tonsillitis", ok: false, why: "Not a cause of scrotal pain." }
      ] },
      { type: "choose", tag: "The clock", q: "Why does every hour matter so much?", sec: "glance",
        teach: "Testicular salvage falls from 80–100% at 6–8 hours to near zero at 12 hours.", options: [
        { t: "Salvage is 80–100% within 6–8 hours and near zero at 12 hours", ok: true, why: "The cord twist blocks the veins, then the arteries.", ref: "Merck 2025" },
        { t: "The testis survives for 48 hours", ok: false, harm: 10, why: "Far too long: near zero by 12 hours." },
        { t: "Time does not matter if the pain eases", ok: false, harm: 10, why: "Pain can ease as the testis dies." },
        { t: "Only the size of the testis matters", ok: false, why: "Time from onset matters most." }
      ] },
      { type: "choose", tag: "Far from theatre", q: "The surgeon is 3 hours away. What do you do while transfer is arranged?", sec: "manage",
        teach: "If surgery is hours away, a trained doctor can attempt manual detorsion ('open the book') with analgesia while transfer is arranged; give analgesia and an antiemetic. The boy still needs surgery.", options: [
        { t: "Analgesia and an antiemetic, attempt manual detorsion ('open the book'), and transfer urgently", ok: true, why: "Detorsion can restore blood flow while you travel.", ref: "Merck 2025; chapter Bhutan note" },
        { t: "Nothing: the surgeon will see him when he arrives", ok: false, harm: 10, why: "Three hours of travel uses up the salvage window; try detorsion." },
        { t: "Ice packs and wait for the pain to settle", ok: false, harm: 15, why: "Waiting kills the testis." },
        { t: "Aspirate the scrotum with a needle", ok: false, harm: 10, why: "There is no fluid to drain; the cord is twisted." }
      ] },
      { type: "choose", tag: "Detorsion", q: "Which way do you rotate his LEFT testis, standing at his feet?", sec: "manage",
        teach: "Manual detorsion rotates outward: 'stand at the foot and open the book'. The left testis turns clockwise viewed from the front; it may need more than one turn.", options: [
        { t: "Outward, like opening a book: clockwise as you look at him from the front", ok: true, why: "Most torsions twist inward, so untwist outward.", ref: "Merck 2025" },
        { t: "Inward, anticlockwise as you look from the front", ok: false, harm: 10, why: "That tightens the twist." },
        { t: "Upward towards the groin", ok: false, why: "Detorsion is a rotation, not a push." },
        { t: "One turn only, never more", ok: false, why: "It may need more than one turn." }
      ] },
      { type: "choose", tag: "After detorsion", scene: "<p>After one and a half outward turns his pain eases dramatically and the testis drops lower.</p>",
        vitals: { Pulse: "88" }, q: "What now?", sec: "scenarios", heal: 10,
        teach: "Successful detorsion still needs surgery to fix both testes, or the torsion can recur.", options: [
        { t: "Still transfer: he needs surgery to fix both testes", ok: true, why: "Detorsion buys time; fixation prevents recurrence.", ref: "Merck 2025" },
        { t: "Discharge: the problem is solved", ok: false, harm: 20, pit: "no-fix", why: "It can twist again; both testes must be fixed." },
        { t: "Review in clinic in a month", ok: false, harm: 15, pit: "no-fix", why: "He needs surgery, not a clinic visit." },
        { t: "Scrotal support and painkillers only", ok: false, harm: 15, pit: "no-fix", why: "Support does not prevent torsion." }
      ] },
      { type: "choose", tag: "Surgery", q: "At operation the left testis is pink after untwisting. What does the surgeon do?", sec: "manage",
        teach: "Surgery: detorse and fix both testes. The bell-clapper deformity is usually on both sides.", options: [
        { t: "Fix both testes", ok: true, why: "Fixation of the other testis prevents torsion on that side too.", ref: "Merck 2025" },
        { t: "Fix only the left testis", ok: false, harm: 10, why: "The right can twist later." },
        { t: "Remove the left testis anyway", ok: false, harm: 10, why: "It is viable: keep it and fix it." },
        { t: "No fixation needed once it is pink", ok: false, harm: 10, pit: "no-fix", why: "Without fixation it can twist again." }
      ] },
      { type: "choose", tag: "Trap", q: "A colleague says, 'He has a temperature of 37.6, so it's probably infection.' What do you answer?", sec: "invest",
        teach: "Fever or urinary frequency may be present in torsion and do not exclude it; rely on the story, the reflex and TWIST.", options: [
        { t: "Fever does not exclude torsion; the sudden onset, absent reflex and TWIST 7 mean torsion", ok: true, why: "Merck warns against excluding torsion because of fever or dysuria.", ref: "Merck 2025" },
        { t: "Agreed: start antibiotics and watch", ok: false, harm: 20, pit: "fever", why: "A dead testis is the price of that mistake." },
        { t: "Check the white count first", ok: false, harm: 10, why: "Blood tests do not decide torsion and cost time." },
        { t: "Fever means mumps", ok: false, why: "Nothing here suggests mumps; the picture is torsion." }
      ] },
      { type: "choose", tag: "Second boy", scene: "<p>A 17-year-old has had <b>left scrotal pain for 2 days</b>, gradually worse, with fever and burning urine. The cremasteric reflex is present.</p>",
        q: "What is most likely, and what do you do?", sec: "scenarios",
        teach: "Gradual pain with dysuria, fever and a present reflex suggests epididymo-orchitis, but arrange a Doppler if there is any doubt.", options: [
        { t: "Epididymo-orchitis is likely, but arrange a Doppler if there is any doubt", ok: true, why: "Gradual onset, dysuria and a present reflex point away from torsion.", ref: "Chapter hard situations" },
        { t: "Theatre now: every scrotal pain is torsion", ok: false, why: "His story and reflex point to infection; scan if in doubt." },
        { t: "Reassure; no treatment", ok: false, harm: 10, why: "He needs assessment and treatment." },
        { t: "Manual detorsion", ok: false, harm: 10, why: "Not for a gradual, infective picture." }
      ] },
      { type: "choose", tag: "Third boy", scene: "<p>A 12-year-old has <b>lower abdominal pain and vomiting</b>. He does not mention his scrotum.</p>",
        q: "What must your examination include?", sec: "ddx",
        teach: "Torsion often presents as abdominal pain in shy boys: examine the scrotum in every boy with abdominal pain.", options: [
        { t: "The scrotum and testes, as well as the abdomen", ok: true, why: "Referred pain from torsion is easily missed.", ref: "Chapter pearls" },
        { t: "The abdomen only: he did not complain of the scrotum", ok: false, harm: 15, pit: "no-scrotum", why: "Boys often hide scrotal pain." },
        { t: "An abdominal X-ray first", ok: false, harm: 5, why: "Examine first." },
        { t: "Only his throat and ears", ok: false, why: "Not the source of lower abdominal pain." }
      ] }
    ],
    debrief: `<ul><li><b>Sudden scrotal pain in a boy goes to the surgeon now.</b> Salvage: 80–100% at 6–8 h, near zero at 12 h.</li>
      <li><b>TWIST</b> (hard 2, swelling 2, vomiting 1, high-riding 1, absent cremasteric reflex 1): 5 or more → theatre without a scan; Doppler only if equivocal.</li>
      <li><b>Fever or dysuria do not exclude torsion.</b></li>
      <li><b>Surgeon far away:</b> analgesia, antiemetic, manual detorsion 'open the book' (left testis clockwise viewed from the front), transfer.</li>
      <li><b>Always fix both testes</b>, even after successful detorsion.</li>
      <li><b>Examine the scrotum</b> in every boy with abdominal pain.</li></ul>`
  });

  /* ===================== 3. Puerperal sepsis: day six ===================== */
  add({
    id: "puerperal-day6", chapter: "puerperal-preg", chapterTitle: "Puerperal (Maternal) Sepsis",
    title: "Day six after the birth", teaser: "Fever, a fast pulse and foul lochia, six days after a long labour.", specialty: "Obstetrics", hue: 340, level: 3, diff: 3, band: 3,
    badge: "Mother Guardian", diagnosis: "Puerperal sepsis (endometritis with retained products) and septic shock",
    patient: "Woman, 26 years, 55 kg, day 6 after a prolonged labour", setting: "District hospital, Zhemgang",
    vitals: { Pulse: "124", BP: "88/56", RR: "26", Temp: "39.2 °C" }, start: 45, target: 55,
    decay: { grace: 50, every: 10, drop: 6, why: "Sepsis advanced while antibiotics and fluids waited." },
    objectives: [
      { t: "Recognise puerperal sepsis and the red flags of septic shock", stages: [3, 4] },
      { t: "Give IV ampicillin, gentamicin (only with normal urine output) and metronidazole at the right doses", stages: [5, 6, 7] },
      { t: "Control the source: evacuate retained products after antibiotics start", stages: [8] },
      { t: "Know when to escalate and when to stop antibiotics", stages: [10, 11, 12] },
      { t: "Prevent puerperal sepsis with the right prophylaxis", stages: [13] }
    ],
    pitfalls: [
      { id: "normal-fever", t: "Treating fever as 'normal after delivery': late sepsis. Examine fully and score NEWS." },
      { id: "evac-first", t: "Evacuating before antibiotics: bacteraemia. Antibiotics first." },
      { id: "genta-oliguria", t: "Gentamicin with low urine output: kidney damage." },
      { id: "routine-abx", t: "Routine antibiotics after every birth: resistance without benefit." }
    ],
    intro: "<p>A 26-year-old woman is carried in by her family <b>six days after a prolonged labour</b> at the district hospital, during which the placenta was removed by hand. She has had fever and lower abdominal pain for two days. Her baby is with her.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "How was the labour and the birth?", a: "Labour lasted two days; the waters broke a day before. The placenta was <b>removed by hand</b>.", k: "key", why: "Prolonged labour, prolonged rupture of membranes and manual removal of the placenta are risk factors.", sec: "overview" },
        { t: "What is the vaginal loss like?", a: "<b>Foul-smelling</b> and heavier again over the past two days.", k: "key", why: "Foul lochia points to a genital-tract source; heavier bleeding suggests retained products.", sec: "presentation" },
        { t: "Where is the pain, and how bad?", a: "Lower abdomen, constant, moderate.", k: "key", why: "Severe pain out of proportion would suggest group A streptococcus or necrotising infection.", sec: "presentation" },
        { t: "Breast pain, burning urine, cough, calf pain?", a: "None.", k: "ok", why: "Other causes of fever after birth: mastitis, UTI, pneumonia, thrombophlebitis.", sec: "ddx" },
        { t: "Is she breastfeeding?", a: "Yes.", k: "ok", why: "She can continue breastfeeding during treatment.", sec: "manage" },
        { t: "Plans for family size", a: "Two children are enough.", k: "low", why: "Contraception matters at the postnatal visit, not now." }
      ] },
      { type: "exam", q: "Examine her.", items: [
        { t: "Full vital signs and NEWS", a: "T 39.2 °C, pulse 124, BP 88/56, RR 26, SpO₂ 95%, alert. NEWS high.", k: "key", why: "Women within 6 weeks of birth are a high-risk sepsis group: screen with NEWS. Pulse over 120, SBP under 90 and RR over 25 are red flags.", sec: "presentation" },
        { t: "Uterus", a: "<b>Bulky and tender</b>; higher than expected for day 6.", k: "key", why: "A tender, bulky uterus with delayed involution suggests endometritis with retained products.", sec: "presentation" },
        { t: "Lochia on the pad", a: "Foul, offensive, moderately heavy.", k: "key", why: "Confirms a genital-tract source.", sec: "presentation" },
        { t: "Breasts, calves, perineum, chest", a: "All normal.", k: "ok", why: "Excludes other sources and DVT.", sec: "presentation" },
        { t: "Thyroid", a: "Normal.", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Choose your investigations. None of them may delay the antibiotics.", items: [
        { t: "Blood culture (taken before antibiotics, without delaying them)", tier: 2, tat: 5, a: "Taken. Result in 2 days.", k: "key", why: "Blood culture first if it does not delay treatment.", sec: "invest" },
        { t: "Pelvic ultrasound", tier: 2, tat: 30, a: "<b>Retained products</b> in the uterine cavity; no collection.", k: "key", why: "Finds retained products and pelvic abscess: the source you must remove.", sec: "invest" },
        { t: "Hb, CBC, CRP, creatinine, LFT, lactate", tier: 2, tat: 45, a: "Hb 8.9, WBC 19,000, creatinine 1.1 mg/dL, lactate 3.4.", k: "ok", why: "Severity, kidney function for gentamicin, and anaemia.", sec: "invest" },
        { t: "Urine routine and culture, high vaginal swab", tier: 2, tat: 60, a: "Urine clear; swab sent.", k: "ok", why: "Looks for UTI and the organism.", sec: "invest" },
        { t: "Wait for the culture result before starting antibiotics", tier: 2, tat: 120, a: "Two hours lost; her BP falls further.", k: "harm", harm: 15, why: "Never delay antibiotics in sepsis for results.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "overview", heal: 5,
        teach: "Puerperal sepsis: infection of the genital tract between rupture of membranes or labour and day 42, with pelvic pain, fever, foul discharge or delayed involution.", options: [
        { t: "Puerperal sepsis (endometritis with retained products) with septic shock", ok: true, why: "Fever, foul lochia, a bulky tender uterus, retained products, and shock.", ref: "Bhutan STG 2024 §11.7" },
        { t: "Normal fever after delivery: paracetamol and home", ok: false, harm: 25, pit: "normal-fever", why: "Fever with a fast pulse and low BP is sepsis until proven otherwise." },
        { t: "Mastitis", ok: false, why: "Her breasts are normal." },
        { t: "Urinary tract infection", ok: false, why: "Urine is clear and the lochia is foul." }
      ] },
      { type: "choose", tag: "Red flags", multi: true, q: "Which of her findings are red flags for septic shock? Select all that apply.", sec: "presentation",
        teach: "Red flags: pulse over 120, systolic BP under 90, RR over 25, confusion. Severe pain out of proportion suggests group A streptococcus; diarrhoea, vomiting, fever and rash suggest toxic shock.", options: [
        { t: "Pulse 124", ok: true, why: "Over 120." },
        { t: "Systolic BP 88", ok: true, why: "Under 90." },
        { t: "Respiratory rate 26", ok: true, why: "Over 25." },
        { t: "Breastfeeding", ok: false, why: "Not a red flag; she should continue." },
        { t: "Age 26", ok: false, why: "Not a red flag." }
      ] },
      { type: "choose", tag: "First hour", multi: true, q: "What do you do in the first hour? Select all that apply.", sec: "manage", heal: 20,
        teach: "Treat early: cultures first if no delay, IV ampicillin + gentamicin + metronidazole, fluid boluses, a catheter for urine output; septic shock that does not respond needs noradrenaline and ICU.", options: [
        { t: "IV fluid boluses", ok: true, why: "She is in septic shock.", ref: "Bhutan sepsis quick guide 2025" },
        { t: "IV ampicillin + gentamicin + metronidazole now", ok: true, why: "The Bhutan first-line regimen." },
        { t: "Foley catheter and hourly urine output", ok: true, why: "Gentamicin is given only if urine output is normal." },
        { t: "Noradrenaline and ICU if the BP does not respond to fluid", ok: true, why: "Septic shock management." },
        { t: "Evacuate the retained products first, antibiotics afterwards", ok: false, harm: 15, pit: "evac-first", why: "Evacuating before antibiotics causes bacteraemia." },
        { t: "Oral amoxicillin and observe", ok: false, harm: 20, why: "She needs IV antibiotics in hospital." }
      ] },
      { type: "choose", tag: "Drug dose", q: "Which antibiotic doses for this 55 kg woman (urine output normal so far)?", sec: "drugs",
        teach: "Hospital care: ampicillin 1–2 g IV 6-hourly + gentamicin 5 mg/kg/day (only if urine output is normal) + metronidazole 500 mg IV 8-hourly.", options: [
        { t: "Ampicillin 2 g IV 6-hourly + gentamicin 5 mg/kg/day (275 mg a day) + metronidazole 500 mg IV 8-hourly", ok: true, why: "The Midwifery Standards regimen at a district hospital.", ref: "Bhutan Midwifery Standards 2018; STG 2024" },
        { t: "Ampicillin 200 mg IV 6-hourly with the same others", ok: false, harm: 10, why: "A tenfold underdose." },
        { t: "Metronidazole 50 mg IV 8-hourly with the same others", ok: false, harm: 10, why: "A tenfold underdose." },
        { t: "Gentamicin 50 mg/kg/day", ok: false, harm: 20, why: "A tenfold overdose: kidney and ear damage." }
      ] },
      { type: "choose", tag: "Kidneys", scene: "<p>After 2 hours her catheter has drained only <b>20 mL</b>.</p>",
        q: "What about the gentamicin?", sec: "scenarios",
        teach: "Give gentamicin only if urine output is normal. With low urine output: no gentamicin, more fluid, catheter monitoring, and senior advice on an alternative.", options: [
        { t: "Hold the gentamicin, give more fluid, and ask a senior about an alternative", ok: true, why: "Gentamicin with low urine output damages the kidneys.", ref: "Bhutan Midwifery Standards 2018" },
        { t: "Double the gentamicin dose", ok: false, harm: 20, pit: "genta-oliguria", why: "Higher levels with poor clearance are toxic." },
        { t: "Continue the full gentamicin dose", ok: false, harm: 15, pit: "genta-oliguria", why: "The rule is no gentamicin with low urine output." },
        { t: "Stop all antibiotics", ok: false, harm: 20, why: "Only gentamicin is held; the others continue." }
      ] },
      { type: "choose", tag: "Source", q: "The ultrasound shows retained products. When are they removed?", sec: "manage", heal: 10,
        teach: "Remove retained placental fragments by gentle evacuation after antibiotics have started; drain any pelvic abscess.", options: [
        { t: "Gentle evacuation once the antibiotics have started", ok: true, why: "Retained tissue keeps the infection going.", ref: "Bhutan STG 2024 §11.7" },
        { t: "Never: antibiotics alone will clear it", ok: false, harm: 10, why: "Retained tissue keeps infection going until removed." },
        { t: "Immediately, before any antibiotic", ok: false, harm: 15, pit: "evac-first", why: "Causes bacteraemia." },
        { t: "Hysterectomy straight away", ok: false, harm: 10, why: "Gentle evacuation is the first step." }
      ] },
      { type: "choose", tag: "Baby", q: "She asks whether she must stop breastfeeding.", sec: "manage",
        teach: "Continue breastfeeding during treatment for puerperal sepsis.", options: [
        { t: "No: continue breastfeeding", ok: true, why: "The chapter advises continuing breastfeeding.", ref: "Chapter management" },
        { t: "Yes, stop for the whole course", ok: false, why: "Not needed." },
        { t: "Yes, and give the baby formula for six weeks", ok: false, why: "Breastfeeding continues." },
        { t: "Only from the left breast", ok: false, why: "There is no breast infection; feed from both." }
      ] },
      { type: "choose", tag: "48 hours", scene: "<p><b>48 hours later</b> she still has fever of 38.9 °C despite the antibiotics and the evacuation.</p>",
        q: "What do you do?", sec: "scenarios",
        teach: "No improvement after 48 hours: refer; look for a pelvic abscess, retained tissue, septic pelvic thrombophlebitis or another source; broaden antibiotics by culture.", options: [
        { t: "Refer; look for an abscess, retained tissue, thrombophlebitis or another source; adjust antibiotics by culture", ok: true, why: "Persisting fever means an uncontrolled source or a resistant organism.", ref: "Bhutan Midwifery Standards 2018" },
        { t: "Continue the same treatment for another week", ok: false, harm: 15, why: "Not better at 48 hours means escalate." },
        { t: "Stop the antibiotics: they are not working", ok: false, harm: 15, why: "She still has sepsis; escalate, do not stop." },
        { t: "Discharge on oral antibiotics", ok: false, harm: 20, why: "She is still febrile and septic." }
      ] },
      { type: "choose", tag: "Stopping", q: "Another woman with endometritis has been afebrile for 48 hours on IV antibiotics. What next?", sec: "manage",
        teach: "Stop IV antibiotics once she has been afebrile for 48 hours; there is no benefit from continuing oral antibiotics.", options: [
        { t: "Stop the IV antibiotics; no oral course is needed", ok: true, why: "The Bhutan standard.", ref: "Bhutan Midwifery Standards 2018" },
        { t: "Switch to two weeks of oral antibiotics", ok: false, why: "No benefit from continuing oral antibiotics." },
        { t: "Continue IV for 14 days", ok: false, why: "Not needed after 48 hours afebrile." },
        { t: "Add a third IV antibiotic", ok: false, why: "She is improving." }
      ] },
      { type: "choose", tag: "Danger", scene: "<p>Another mother, day 3: <b>severe pain out of proportion</b> to the findings, spreading quickly, with falling BP.</p>",
        q: "What do you suspect?", sec: "presentation",
        teach: "Severe pain out of proportion in puerperal sepsis suggests group A streptococcus or a necrotising infection: urgent senior help, IV antibiotics, ICU.", options: [
        { t: "Group A streptococcus or necrotising infection: urgent senior help, IV antibiotics, ICU", ok: true, why: "These kill quickly.", ref: "Chapter red flags" },
        { t: "After-pains: paracetamol", ok: false, harm: 20, why: "Pain out of proportion with falling BP is a red flag." },
        { t: "Constipation", ok: false, harm: 15, why: "Not with shock." },
        { t: "Anxiety", ok: false, harm: 15, why: "Never with shock." }
      ] },
      { type: "choose", tag: "Prevention", multi: true, q: "Which births need antibiotic prophylaxis (WHO)? Select all that apply.", sec: "manage",
        teach: "Give prophylaxis for caesarean section (before skin incision), manual removal of the placenta, third- or fourth-degree tears, PPROM and GBS colonisation. Do not give it routinely for uncomplicated vaginal birth, episiotomy or operative vaginal birth.", options: [
        { t: "Caesarean section, before the skin incision", ok: true, why: "A single dose of a first-generation cephalosporin or penicillin.", ref: "WHO 2015" },
        { t: "Manual removal of the placenta", ok: true, why: "As in this patient." },
        { t: "Third- or fourth-degree perineal tear", ok: true, why: "WHO indication." },
        { t: "Uncomplicated vaginal birth", ok: false, pit: "routine-abx", why: "Routine antibiotics cause resistance without benefit." },
        { t: "Episiotomy", ok: false, pit: "routine-abx", why: "Not a WHO indication." }
      ] }
    ],
    debrief: `<ul><li><b>Fever after birth is never 'normal':</b> examine fully and score NEWS. Red flags: pulse over 120, SBP under 90, RR over 25, confusion; pain out of proportion → group A strep.</li>
      <li><b>IV ampicillin 1–2 g 6-hourly + gentamicin 5 mg/kg/day (only with normal urine output) + metronidazole 500 mg 8-hourly</b>; cultures first if no delay; fluids; catheter; noradrenaline and ICU for shock.</li>
      <li><b>Evacuate retained products after antibiotics start.</b></li>
      <li><b>Not better in 48 h</b> → refer; abscess, retained tissue, thrombophlebitis, resistance. <b>Afebrile 48 h</b> → stop IV; no oral course.</li>
      <li><b>Continue breastfeeding.</b> Prophylaxis for caesarean, manual removal of placenta, 3rd/4th-degree tears; not for every birth.</li></ul>`
  });
})();
