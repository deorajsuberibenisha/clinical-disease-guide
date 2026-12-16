/* Clinical Quest cases, set 12 (16 Dec 2026): diphtheria, spinal injury, miscarriage, bowel obstruction.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources.
   Points a chapter marks NOT VERIFIED are left out. Patient names are left out. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {
    membrane: {src: "images/diphtheria-membrane.jpg",cap: "Dirty grey-white membrane spreading beyond the tonsils",by: "Dileepunnikri",lic: "CC BY-SA 3.0",page: "https://commons.wikimedia.org/wiki/File:Dirty_white_pseudomembrane_classically_seen_in_diphtheria_2013-07-06_11-07.jpg"},
    bullNeck: {src: "images/diphtheria-bull-neck.jpg",cap: "Bull neck: massive swelling from nodes and soft-tissue oedema",by: "CDC",lic: "Public domain",page: "https://commons.wikimedia.org/wiki/File:Diphtheria_bull_neck.5325_lores.jpg"},
    collar: {src: "images/cervical-collar.jpeg",cap: "Semi-rigid collar fitted while the head is held in line",by: "US Department of Defense (via DPLA)",lic: "Public domain",page: "https://commons.wikimedia.org/wiki/File:While_on_duty_at_the_station_hospital,_Hospital_Corpsman_Joshua_Alvarez_immobilizes_an_injured_sailor%27s_head_and_neck_with_a_cervical_collar_-_DPLA_-_04103bbf38d9a432185ee024605fff3e.jpeg"},
    molar: {src: "images/molar-us.jpg",cap: "Ultrasound: 'snowstorm' of a complete molar pregnancy",by: "Mikael Häggström",lic: "CC0",page: "https://commons.wikimedia.org/wiki/File:Molar_pregnancy.jpg"},
    sbo: {src: "images/sbo-upright-xray.jpg",cap: "Erect X-ray: dilated small-bowel loops with air-fluid levels",by: "James Heilman, MD",lic: "CC BY-SA 3.0",page: "https://commons.wikimedia.org/wiki/File:Upright_X-ray_demonstrating_small_bowel_obstruction.jpg"}
  };

  /* ===================== 1. Diphtheria: a grey membrane that bleeds ===================== */
  add({
    id: "diphtheria-membrane", chapter: "diphtheria", chapterTitle: "Diphtheria",
    title: "A membrane that bleeds", teaser: "Three days of sore throat in a young man who was never vaccinated. His neck is swelling.", specialty: "Infection", hue: 30, level: 3, diff: 3, band: 4,
    badge: "Membrane Watch", diagnosis: "Respiratory diphtheria, extensive (bull neck), with myocarditis",
    patient: "Man, 19 years, 60 kg, never vaccinated", setting: "District hospital, remote eastern dzongkhag",
    vitals: { Pulse: "108", BP: "110/70", Temp: "37.9 °C", SpO2: "96%" }, start: 55, target: 35,
    decay: { grace: 30, every: 15, drop: 5, why: "Toxin kept entering the blood and binding to heart and nerves while treatment waited." },
    objectives: [
      { t: "Tell a diphtheria membrane from streptococcal exudate", stages: [4] },
      { t: "Act on suspicion: isolate, notify, protect the airway and get antitoxin", stages: [5, 6, 7] },
      { t: "Choose the antitoxin dose by extent and the antibiotic for 14 days", stages: [6, 8] },
      { t: "Recognise myocarditis and palatal palsy at their expected times", stages: [9, 12] },
      { t: "Protect the contacts and clear the patient", stages: [10, 11, 13] }
    ],
    pitfalls: [
      { id: "wait-lab", t: "Waiting for culture before antitoxin: toxin binds to heart and nerves within days." },
      { id: "peel", t: "Pulling off the membrane: it bleeds and threatens the airway. Swab beside or beneath it." },
      { id: "dat-low", t: "Too little antitoxin for extensive disease: bull neck after 3 days needs 100,000–150,000 units." },
      { id: "dat-contacts", t: "Giving antitoxin to contacts as prophylaxis: it is not used for that." },
      { id: "no-vaccine", t: "Forgetting the vaccine after recovery: the infection does not reliably give immunity." }
    ],
    intro: "<p>A 19-year-old man from a remote village comes with a <b>sore throat for three days</b>. His voice has become thick and his neck looks swollen. His mother says he never had his childhood vaccines.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "How long has the throat been sore, and how is his voice?", a: "Three days. His voice is now thick and muffled.", k: "key", why: "Sore throat with hoarseness or voice change suggests laryngeal involvement; the duration sets the antitoxin dose (3 days or more = the top band).", sec: "presentation" },
        { t: "Was he vaccinated as a child?", a: "Never. No DTP or pentavalent doses.", k: "key", why: "Diphtheria is rare in Bhutan because of high DTP coverage; an unvaccinated patient with a membrane is a suspected case.", sec: "glance" },
        { t: "Any noisy breathing or difficulty breathing?", a: "Noisy breathing when he lies flat.", k: "key", why: "Stridor means the larynx is involved: airway obstruction is the early killer.", sec: "presentation" },
        { t: "Anyone else in the village ill with a sore throat?", a: "A cousin had a bad throat last week.", k: "ok", why: "Spread is by respiratory droplets; it points to a cluster and to contacts who need swabs and prophylaxis.", sec: "overview" },
        { t: "Fluid coming out of the nose when he drinks?", a: "No.", k: "ok", why: "Nasal regurgitation from palatal palsy is a late sign, usually in week 3.", sec: "complications" },
        { t: "Travel history over the past year", a: "He has not left the village.", k: "low", why: "Not needed: the infection is local, and it does not change today's treatment." }
      ] },
      { type: "exam", q: "Examine him.", items: [
        { t: "Look in the throat with a good light", a: "A <b>dirty grey-white membrane</b> covers both tonsils and spreads onto the uvula and soft palate.", img: IMG.membrane, k: "key", why: "A membrane that spreads beyond the tonsils onto the pillars, palate or uvula is typical of diphtheria.", sec: "presentation" },
        { t: "Neck", a: "Massive swelling of the front of the neck: <b>bull neck</b>. Tender nodes.", img: IMG.bullNeck, k: "key", why: "Bull neck means extensive, severe disease: the top antitoxin band and a high risk of airway obstruction and myocarditis.", sec: "presentation" },
        { t: "Airway: stridor, work of breathing, SpO₂", a: "Soft inspiratory stridor at rest; SpO₂ 96%.", k: "key", why: "Stridor at rest calls for an airway plan now: early intubation or tracheostomy if it worsens.", sec: "manage" },
        { t: "Pulse and heart sounds", a: "Pulse 108, regular. No murmur.", k: "ok", why: "A baseline before the toxin reaches the heart: watch for block and arrhythmia.", sec: "complications" },
        { t: "Lift the membrane with a spatula to see underneath", a: "It does not come away and <b>bleeds heavily</b>. He coughs and his stridor worsens.", k: "harm", harm: 10, why: "Never pull off the membrane: it bleeds and threatens the airway. Swab beside or beneath it instead.", sec: "pearls" }
      ] },
      { type: "tests", q: "Choose your investigations. None of them may delay treatment.", items: [
        { t: "Nasal and pharyngeal swabs (and from beneath the membrane edge) for culture and toxigenicity", tier: 3, tat: 2880, a: "Sent to the referral laboratory. Result in 2 days: toxigenic <i>C. diphtheriae</i>.", k: "key", why: "Take swabs at first contact, before antibiotics if that causes no delay. They confirm the case; they never hold back treatment.", sec: "invest" },
        { t: "ECG at baseline", tier: 2, tat: 10, a: "Sinus tachycardia 108. No block.", k: "key", why: "A baseline, then repeated ECGs: the toxin causes conduction block and arrhythmia.", sec: "invest" },
        { t: "Full blood count", tier: 2, tat: 60, a: "White cells 14,000.", k: "ok", why: "Part of the STG work-up.", sec: "invest" },
        { t: "Wait for the culture result before any treatment", tier: 3, tat: 120, a: "Two hours lost while toxin keeps binding.", k: "harm", harm: 15, why: "Never wait for results before giving antitoxin or antibiotics.", sec: "invest" },
        { t: "Chest X-ray", tier: 2, tat: 30, a: "Normal lungs.", k: "low", why: "It does not change management here." }
      ] },
      { type: "choose", tag: "Differential diagnosis", multi: true, q: "Which conditions can look like this? Select all that apply.", sec: "ddx",
        teach: "A sore throat with a white coating has several causes. The diphtheria membrane is adherent, spreads beyond the tonsils and bleeds when lifted; streptococcal exudate stays on the tonsils and wipes off.", options: [
        { t: "Streptococcal tonsillitis", ok: true, why: "Its exudate stays on the tonsils and wipes off without bleeding." },
        { t: "Infectious mononucleosis", ok: true, why: "Exudate with generalised nodes, splenomegaly and atypical lymphocytes." },
        { t: "Peritonsillar abscess", ok: true, why: "A one-sided bulge with trismus and a deviated uvula." },
        { t: "Vincent angina or candidiasis", ok: true, why: "Foul-smelling ulcers, or white plaques that scrape off." },
        { t: "Croup or epiglottitis", ok: true, why: "They cause stridor too, but without a pharyngeal membrane." },
        { t: "Appendicitis", ok: false, why: "Appendicitis does not cause a throat membrane or stridor." }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is your working diagnosis, and what does it mean today?", sec: "glance", heal: 5,
        teach: "A single suspected case of diphtheria is a public health emergency: notify immediately and treat without waiting for the laboratory.", options: [
        { t: "Suspected respiratory diphtheria, extensive: treat now and notify immediately", ok: true, why: "An adherent grey membrane spreading beyond the tonsils, bleeding when touched, with bull neck, stridor and no vaccination.", ref: "Bhutan VPD surveillance guideline 2018" },
        { t: "Streptococcal tonsillitis: oral amoxicillin and home", ok: false, harm: 15, why: "Strep exudate stays on the tonsils and wipes off. Sending this patient home loses the antitoxin window and spreads the disease." },
        { t: "Possible diphtheria: wait for the culture before acting", ok: false, harm: 15, pit: "wait-lab", why: "Antitoxin neutralises only toxin still circulating; toxin fixed to heart and nerves cannot be undone. Act on suspicion." },
        { t: "Peritonsillar abscess: drain it", ok: false, harm: 10, why: "There is no one-sided bulge or trismus, and cutting into this membrane causes bleeding." }
      ] },
      { type: "choose", tag: "First actions", multi: true, q: "What do you do in the first hour? Select all that apply.", sec: "manage", heal: 10,
        teach: "Isolate with droplet precautions and vaccinated staff, secure the airway, swab, notify through NEWARS and call the Vaccine Preventable Disease Programme for antitoxin while you stabilise the patient.", options: [
        { t: "Isolate with droplet precautions, using staff with documented vaccination", ok: true, why: "Droplet spread; vaccinated staff are protected.", ref: "WHO 2018 surveillance standard" },
        { t: "Notify immediately through NEWARS and call the VPDP and district health officer for antitoxin", ok: true, why: "DAT is not on the NEML 2025: it must be sourced through the programme while you treat.", ref: "Bhutan VPD guideline 2018; NEML 2025" },
        { t: "Airway plan now: senior help, ready for early intubation or tracheostomy", ok: true, why: "Stridor at rest. Airway obstruction is the early cause of death." },
        { t: "Nasal and throat swabs now, then antibiotics without delay", ok: true, why: "Swabs before antibiotics if that causes no delay." },
        { t: "Remove the membrane to open the airway", ok: false, harm: 10, pit: "peel", why: "Pulling it off causes bleeding and airway risk. Only obstructing membrane is removed, with care, by the airway team." },
        { t: "Wait for the swab result before calling the programme", ok: false, harm: 10, pit: "wait-lab", why: "Antitoxin is given on suspicion; sourcing it takes time." }
      ] },
      { type: "choose", tag: "Antitoxin", q: "The antitoxin arrives. What dose does he need?", sec: "staging",
        teach: "Antitoxin dose by extent: short tonsillar disease 10,000 units; pharyngeal disease 40,000–60,000 units; extensive disease of 3 days or more (for example bull neck) 100,000–150,000 units. Give at least part of a severe dose IV.", options: [
        { t: "100,000–150,000 units, at least part of it IV", ok: true, why: "Extensive disease of 3 days with bull neck is the top band. Serious disease needs the IV route.", ref: "Bhutan VPD guideline 2018" },
        { t: "10,000 units IM", ok: false, harm: 15, pit: "dat-low", why: "That is for short tonsillar disease. It leaves toxin free to reach the heart and nerves." },
        { t: "40,000–60,000 units", ok: false, harm: 10, pit: "dat-low", why: "That is the band for pharyngeal disease, not extensive disease with bull neck." },
        { t: "None: the antibiotic is enough", ok: false, harm: 20, why: "Antibiotics stop further toxin production but do not neutralise toxin already in the blood." }
      ] },
      { type: "choose", tag: "Antitoxin safety", q: "The antitoxin is made from horse serum. How do you give it safely?", sec: "staging",
        teach: "DAT is equine serum: test for hypersensitivity exactly as the product leaflet directs and have adrenaline ready before you start.", options: [
        { t: "Test for hypersensitivity as the product leaflet directs, with adrenaline drawn up and ready", ok: true, why: "Horse serum can cause anaphylaxis; preparation lets you give the life-saving dose safely.", ref: "Bhutan VPD guideline 2018" },
        { t: "Skip the test: there is no time", ok: false, harm: 10, why: "Anaphylaxis to horse serum is a real risk; the leaflet's test and ready adrenaline take minutes." },
        { t: "Give it only if the culture is positive", ok: false, harm: 10, pit: "wait-lab", why: "It is given on suspicion; waiting lets the toxin bind." },
        { t: "Give the same dose to every household contact as well", ok: false, pit: "dat-contacts", why: "Antitoxin is not used as prophylaxis for contacts. They get swabs, an antibiotic and vaccine." }
      ] },
      { type: "choose", tag: "Antibiotic", q: "Which antibiotic regimen do you start for this 60 kg adult?", sec: "manage",
        teach: "Adults: erythromycin 500 mg every 6 hours, or benzylpenicillin 600–1,200 mg IV every 6 hours until swallowing is easy, then oral, to complete 14 days. Antibiotics stop toxin production and spread; they do not reverse lesions already formed.", options: [
        { t: "Benzylpenicillin 600–1,200 mg IV every 6 hours, then oral when he can swallow, 14 days in total (or erythromycin 500 mg every 6 hours)", ok: true, why: "He cannot swallow well, so start IV; complete 14 days.", ref: "Bhutan STG 2024 §8.1.5; VPD guideline 2018" },
        { t: "Erythromycin 500 mg every 6 hours for 5 days", ok: false, harm: 5, why: "The course is 14 days." },
        { t: "Oral amoxicillin for 5 days", ok: false, harm: 10, why: "The guidance uses penicillin or erythromycin for 14 days." },
        { t: "A single dose of azithromycin", ok: false, harm: 5, why: "The VPD guideline's azithromycin text is garbled and not usable; follow the erythromycin or penicillin regimen." }
      ] },
      { type: "choose", tag: "Heart", scene: "<p><b>Day 3.</b> His throat looks better, but his pulse is <b>44</b> and he feels faint. The ECG shows <b>complete heart block</b>.</p>",
        vitals: { Pulse: "44", BP: "86/54" }, q: "What has happened, and what do you do?", sec: "complications",
        teach: "The toxin damages the heart (myocarditis): arrhythmias, heart block and heart failure, often fatal if early. Monitor the ECG; pacing for conduction block.", options: [
        { t: "Diphtheritic myocarditis: continuous ECG monitoring, bed rest and temporary pacing for the block", ok: true, why: "Conduction block is a toxin effect on the heart; pacing treats it.", ref: "Bhutan VPD guideline 2018; CDC" },
        { t: "A vagal faint: sit him up and discharge, as the throat is better", ok: false, harm: 20, why: "Myocarditis and neuritis come after the throat improves. Discharging when the throat clears is a classic error." },
        { t: "Observe; diphtheria does not affect the heart", ok: false, harm: 15, why: "Myocarditis is one of the two ways the toxin kills." },
        { t: "Stop the antibiotic: it caused the block", ok: false, harm: 10, why: "The block is a toxin effect; stopping the antibiotic allows more toxin production." }
      ] },
      { type: "choose", tag: "Contacts", multi: true, q: "What do his household contacts need? Select all that apply.", sec: "populations",
        teach: "Close contacts: swab everyone first, give benzathine penicillin once (or erythromycin for 7–10 days), watch for 10 days from the last contact, and update vaccines. Antitoxin is not prophylaxis.", options: [
        { t: "Nasal and throat swabs from every close contact before prophylaxis", ok: true, why: "Finds carriers and cases.", ref: "WHO 2018" },
        { t: "Benzathine penicillin IM once, or oral erythromycin for 7–10 days", ok: true, why: "Prophylaxis for close contacts." },
        { t: "Watch them for 10 days from the last contact, and start treatment at the first sign of illness", ok: true, why: "The incubation period is 2–6 days (range 1–10)." },
        { t: "Update their vaccines", ok: true, why: "Under 6 years one DTP-containing dose if none in 5 years; over 6 years Td; unvaccinated contacts a full course." },
        { t: "Antitoxin for every contact", ok: false, pit: "dat-contacts", why: "Antitoxin is not used as prophylaxis for contacts." },
        { t: "Nothing unless they become ill", ok: false, harm: 10, why: "Carriers spread it silently; contacts need swabs, prophylaxis and vaccines now." }
      ] },
      { type: "choose", tag: "Drug dose", q: "His 5-year-old sister is a close contact. What benzathine penicillin dose does she get?", sec: "populations",
        teach: "Benzathine penicillin for contacts: 600,000 units IM once under 7 years; 1,200,000 units from 7 years.", options: [
        { t: "600,000 units IM once", ok: true, why: "Under 7 years: 600,000 units.", ref: "Bhutan VPD guideline 2018" },
        { t: "1,200,000 units IM once", ok: false, harm: 5, why: "1,200,000 units is for contacts aged 7 and over." },
        { t: "6,000,000 units IM once", ok: false, harm: 15, why: "A tenfold error." },
        { t: "Diphtheria antitoxin 10,000 units", ok: false, pit: "dat-contacts", why: "Antitoxin is not prophylaxis for contacts." }
      ] },
      { type: "choose", tag: "Nerves", scene: "<p><b>Week 3.</b> The block has resolved. Now his voice is nasal and <b>fluid comes out of his nose</b> when he drinks.</p>",
        q: "What is this?", sec: "complications",
        teach: "Diphtheritic neuritis: palatal paralysis most often in week 3; eye, limb and diaphragm weakness after week 5; it usually recovers completely.", options: [
        { t: "Palatal palsy from the toxin, at the expected time: feed with care and monitor breathing and swallowing", ok: true, why: "Week 3 is the typical time for palatal paralysis.", ref: "CDC; Bhutan VPD guideline 2018" },
        { t: "A new throat infection: restart antibiotics", ok: false, why: "Nasal regurgitation in week 3 is a nerve effect of the toxin, not new infection." },
        { t: "Functional: reassure and discharge without follow-up", ok: false, harm: 10, why: "Later limb and diaphragm weakness can follow after week 5: keep following him." },
        { t: "Permanent damage: arrange a feeding tube for life", ok: false, why: "The neuritis usually recovers completely." }
      ] },
      { type: "choose", tag: "Clearance", q: "Before he goes home, what else must happen?", sec: "manage",
        teach: "Clear the patient with two negative cultures 24 hours apart, the first 24 hours after antibiotics end, and vaccinate during convalescence: the infection does not reliably give immunity.", options: [
        { t: "Two negative cultures 24 hours apart (the first 24 hours after antibiotics end), and start diphtheria toxoid (Td) vaccination", ok: true, why: "Clearance rules out carriage; vaccination is needed because disease does not reliably protect.", ref: "WHO 2018; CDC" },
        { t: "No vaccine needed: he is now immune", ok: false, pit: "no-vaccine", why: "The infection does not reliably give immunity." },
        { t: "One negative culture on the last day of antibiotics", ok: false, why: "Clearance needs two negative cultures 24 hours apart, the first 24 hours after antibiotics end." },
        { t: "Discharge without ECG or nerve follow-up", ok: false, harm: 5, why: "Follow the ECG and neurology for at least 6–8 weeks." }
      ] }
    ],
    debrief: `<ul><li><b>Adherent grey membrane spreading beyond the tonsils, bleeding when touched</b> = suspected diphtheria. Strep exudate wipes off.</li>
      <li><b>One suspected case is an emergency:</b> isolate, notify through NEWARS, call the VPDP for antitoxin, and secure the airway.</li>
      <li><b>Antitoxin on suspicion, by extent:</b> 10,000 / 40,000–60,000 / 100,000–150,000 units; part IV in severe disease; hypersensitivity test and adrenaline ready.</li>
      <li><b>Antibiotic for 14 days:</b> erythromycin 500 mg 6-hourly or benzylpenicillin 600–1,200 mg IV 6-hourly then oral (adults).</li>
      <li><b>Toxin effects come later:</b> myocarditis and block early or in weeks; palatal palsy in week 3.</li>
      <li><b>Contacts:</b> swab, benzathine penicillin (600,000 units under 7; 1,200,000 from 7) or erythromycin, 10-day watch, vaccines. Vaccinate the patient too.</li>
      <li><b>Note:</b> the WHO 2024 clinical guideline was not read for the chapter; its advice may differ.</li></ul>`
  });

  /* ===================== 2. Spinal injury: fall from a tree ===================== */
  add({
    id: "spine-fodder-fall", chapter: "spinal-injury-adult", chapterTitle: "Spinal injury — adults",
    title: "Fell from the fodder tree", teaser: "A 4-metre fall, tingling hands, and a blood pressure that will not come up.", specialty: "Trauma", hue: 200, level: 3, diff: 3, band: 3,
    badge: "Spine Keeper", diagnosis: "Cervical spinal cord injury with neurogenic shock",
    patient: "Man, 42 years, farmer", setting: "District hospital, Trashigang · brought by relatives on a door",
    vitals: { Pulse: "54", BP: "84/50", SpO2: "95%", RR: "22" }, start: 50, target: 50,
    decay: { grace: 45, every: 15, drop: 5, why: "Low blood pressure and movement kept adding secondary injury to the cord." },
    objectives: [
      { t: "Use the Canadian C-spine rule to decide who needs immobilisation and imaging", stages: [3, 11, 12] },
      { t: "Exclude bleeding before calling hypotension neurogenic, then treat it to a MAP target", stages: [4, 5, 6] },
      { t: "Immobilise, move and transport the spine safely", stages: [7] },
      { t: "Give the right analgesia and avoid unproven neuroprotective drugs", stages: [8, 9] },
      { t: "Prevent secondary injury and arrange urgent spinal surgery", stages: [10, 13] }
    ],
    pitfalls: [
      { id: "neuro-early", t: "Calling hypotension 'neurogenic' too early: a hypotensive trauma patient is bleeding until proven otherwise." },
      { id: "board", t: "Hours on a hard board: pressure ulcers. Use a scoop or vacuum mattress and keep board time short." },
      { id: "steroid", t: "Routine high-dose methylprednisolone: no clear benefit; infection and bleeding." },
      { id: "collar-all", t: "Collaring and imaging every neck pain: use the Canadian C-spine rule." }
    ],
    intro: "<p>Relatives carry in a 42-year-old man on a wooden door. He <b>fell about 4 metres from a tree</b> while cutting fodder and landed on his head and shoulders. He is awake, complains of neck pain and says his <b>hands are tingling</b>. A nurse is already holding his head still.</p>",
    stages: [
      { type: "history", q: "Ask quickly while a nurse keeps manual in-line stabilisation.", hint: "Each question takes about 1 minute.", items: [
        { t: "How did he fall, from what height, and how did he land?", a: "About 4 metres from a tree, onto his head and shoulders.", k: "key", min: 1, why: "A fall from more than 1 metre or 5 steps, or an axial load, is a high-risk mechanism for a neck injury.", sec: "overview" },
        { t: "Numbness, tingling or weakness in the arms or legs?", a: "Tingling in both hands; his legs feel heavy and weak.", k: "key", min: 1, why: "Limb paraesthesia is a high-risk factor in the Canadian C-spine rule and points to cord injury.", sec: "presentation" },
        { t: "Pain anywhere else: chest, belly, pelvis, limbs?", a: "Only the neck.", k: "key", min: 1, why: "Distracting injuries and hidden bleeding change the picture: you must exclude haemorrhage before blaming the spine for low BP.", sec: "presentation" },
        { t: "Any alcohol or drugs today?", a: "None.", k: "ok", min: 1, why: "Alcohol, drugs and confusion make the clinical rule unreliable.", sec: "presentation" },
        { t: "When did he last eat?", a: "At breakfast.", k: "low", min: 1, why: "Useful later for anaesthesia, but it does not change the next steps." }
      ] },
      { type: "exam", q: "Examine him with the head held in line.", hint: "Each step takes about 1 minute.", items: [
        { t: "Neck: midline tenderness or a step", a: "Midline tenderness at C5–C6.", k: "key", min: 1, why: "Midline tenderness means the low-risk route of the rule is closed: immobilise and image.", sec: "presentation" },
        { t: "Breathing pattern", a: "<b>Diaphragmatic breathing</b>: the belly rises, the chest barely moves. RR 22.", k: "key", min: 1, why: "Diaphragmatic breathing suggests a high cervical injury: watch for respiratory failure.", sec: "presentation" },
        { t: "Motor power and sensory level in hands and feet", a: "Weak hand grip and finger extension; legs weak (can just lift against gravity). Sensation reduced below the nipples.", k: "key", min: 1, why: "Weakness and a sensory level confirm a cord injury.", sec: "presentation" },
        { t: "Perianal sensation and anal tone, priapism", a: "Perianal sensation present; anal tone reduced. No priapism.", k: "key", min: 1, why: "Sacral sparing tells you whether the injury is complete; it guides prognosis and the spinal surgeon.", sec: "staging" },
        { t: "Look for bleeding: chest, abdomen, pelvis, long bones, external", a: "Chest clear, abdomen soft and non-tender, pelvis stable, no external bleeding. Peripheries warm.", k: "key", min: 1, why: "Low BP with a slow pulse and warm peripheries suggests neurogenic shock, but only after bleeding is looked for and excluded.", sec: "patho" },
        { t: "Sit him up to examine his back", a: "He cries out; the tingling spreads to his arms.", k: "harm", harm: 15, why: "Never sit up a suspected spinal injury. Examine the back with a log roll, with one person controlling the head.", sec: "manage" }
      ] },
      { type: "tests", q: "Choose your investigations. Stabilise the spine before sending for any imaging.", items: [
        { t: "Cervical spine X-rays: lateral including C7–T1, AP and open-mouth peg view", tier: 2, tat: 30, a: "Lateral film down to T1: anterior slip of C5 on C6.", img: IMG.collar, k: "key", why: "Where CT is not available, take these three views while arranging transfer.", sec: "invest" },
        { t: "CT cervical spine", tier: 3, tat: 360, a: "Done at the referral hospital: C5–C6 fracture-dislocation.", k: "ok", why: "CT is the imaging of choice in adults when the rule indicates imaging; here it means transfer.", sec: "invest" },
        { t: "Haemoglobin and cross-match", tier: 2, tat: 30, a: "Hb 13.8 g/dL.", k: "ok", why: "Supports the conclusion that he is not bleeding, and prepares for surgery.", sec: "ddx" },
        { t: "Take the collar off and ask him to turn his head 45°", tier: 1, tat: 1, a: "Pain and new tingling down both arms.", k: "harm", harm: 15, why: "The rotation test is only for low-risk patients. He has a dangerous mechanism and paraesthesia: keep the neck immobilised.", sec: "presentation" },
        { t: "MRI spine now", tier: 3, tat: 720, a: "Not available here.", k: "low", why: "MRI comes after CT for neurological signs, at the referral centre; it does not change the next hour." }
      ] },
      { type: "choose", tag: "Clinical rule", q: "Does he need immobilisation and imaging under the Canadian C-spine rule?", sec: "presentation",
        teach: "Canadian C-spine rule (alert, stable adults): any high-risk factor — age 65 or over, a dangerous mechanism, or limb paraesthesia — means immobilise and image.", options: [
        { t: "Yes: a dangerous mechanism (fall over 1 metre) and limb paraesthesia are high-risk factors", ok: true, why: "Either high-risk factor alone is enough.", ref: "Stiell 2003; NICE NG41" },
        { t: "No: he is under 65 and awake", ok: false, harm: 15, why: "Age is only one of three high-risk factors; the mechanism and paraesthesia still mandate immobilisation." },
        { t: "Only if he cannot rotate his neck 45°", ok: false, harm: 10, why: "The rotation test is used only when there is no high-risk factor and a low-risk factor is present." },
        { t: "Only if the X-ray is abnormal", ok: false, harm: 10, why: "Immobilise first, then image; never move the neck to get a film." }
      ] },
      { type: "choose", tag: "Circulation", q: "BP 84/50, pulse 54, warm peripheries. How do you think about this?", sec: "patho", heal: 5,
        teach: "Neurogenic shock (low BP with a slow pulse) follows loss of sympathetic tone, but a hypotensive trauma patient must be assumed to be bleeding until proven otherwise. Hypovolaemic shock gives a fast pulse.", options: [
        { t: "Exclude and treat bleeding first; with a slow pulse, warm skin and no bleeding source, treat as neurogenic shock", ok: true, why: "You have looked for bleeding (chest, abdomen, pelvis, limbs, Hb) and found none; the slow pulse fits neurogenic shock.", ref: "Bhutan STG 2024 §13.4" },
        { t: "Neurogenic shock: start noradrenaline without looking for bleeding", ok: false, harm: 15, pit: "neuro-early", why: "Calling hypotension neurogenic too early misses bleeding." },
        { t: "Hypovolaemic shock: transfuse four units now", ok: false, harm: 10, why: "Hypovolaemia gives a fast pulse and cold peripheries; his pulse is slow and there is no bleeding source." },
        { t: "Permissive hypotension: leave the BP low", ok: false, harm: 15, why: "Low blood pressure adds secondary ischaemic injury to the cord." }
      ] },
      { type: "choose", tag: "Blood pressure", q: "Fluids are running. What blood pressure do you aim for, and how?", sec: "manage", heal: 10,
        teach: "In acute cord injury: fluids, then noradrenaline, to keep the MAP at least 75–80 mmHg, not actively above 90–95, for 3–7 days.", options: [
        { t: "Fluids, then noradrenaline to keep the MAP at least 75–80 mmHg (not actively above 90–95) for 3–7 days", ok: true, why: "Keeping the cord perfused limits secondary injury.", ref: "AO Spine 2024 (Kwon); NEML 2025 noradrenaline" },
        { t: "A MAP of 65 mmHg, as in sepsis", ok: false, harm: 10, why: "The cord needs a higher perfusion pressure: MAP at least 75–80." },
        { t: "A MAP above 110 mmHg", ok: false, harm: 5, why: "Do not push the MAP actively above 90–95." },
        { t: "Fluids only, as many litres as needed", ok: false, harm: 5, why: "Once fluid is given, neurogenic shock needs a vasopressor; large volumes alone overload the lungs." }
      ] },
      { type: "choose", tag: "Bradycardia", scene: "<p>During the log roll his pulse drops to <b>38</b> and he feels faint.</p>", vitals: { Pulse: "38" },
        q: "What do you give?", sec: "manage", heal: 5,
        teach: "Symptomatic bradycardia in cord injury is treated with atropine.", options: [
        { t: "Atropine IV", ok: true, why: "Atropine treats symptomatic bradycardia in neurogenic shock.", ref: "NEML 2025; chapter management" },
        { t: "Metoprolol", ok: false, harm: 20, why: "A beta-blocker would slow the heart further." },
        { t: "Morphine", ok: false, harm: 5, why: "Morphine treats pain, not bradycardia, and can lower the BP." },
        { t: "Nothing: bradycardia is normal after spinal injury", ok: false, harm: 10, why: "Symptomatic bradycardia needs treatment." }
      ] },
      { type: "choose", tag: "Immobilisation", multi: true, q: "How do you immobilise and move him for a six-hour transfer? Select all that apply.", sec: "manage", img: IMG.collar,
        teach: "Manual in-line stabilisation, then a semi-rigid collar (not if it compromises the airway or in a fixed deformity), a scoop stretcher, head blocks and tape, ideally a vacuum mattress. Log roll with enough people. The longboard is only for extrication.", options: [
        { t: "Manual in-line stabilisation, then a semi-rigid collar, checking the airway after fitting", ok: true, why: "The collar adds to, not replaces, in-line stabilisation.", ref: "NICE NG41" },
        { t: "Log roll with enough people, one controlling the head", ok: true, why: "Moves the spine as one unit.", ref: "Bhutan STG 2024 §13.4" },
        { t: "Scoop stretcher and head blocks with tape, ideally a vacuum mattress, for transport", ok: true, why: "NICE advises a scoop or vacuum mattress for transport." },
        { t: "Keep him strapped to a hard board for the whole six-hour journey", ok: false, harm: 10, pit: "board", why: "Hours on a hard board cause pressure ulcers. Use a scoop or vacuum mattress; if only a board exists, keep time short and pad pressure points." },
        { t: "A soft pillow under his head for comfort", ok: false, harm: 10, why: "It flexes the neck; keep the head in line with head blocks." }
      ] },
      { type: "choose", tag: "Pain", q: "He is in severe pain. What do you give?", sec: "manage",
        teach: "IV morphine, titrated, is first line in spinal injury; ketamine in analgesic doses is second line.", options: [
        { t: "IV morphine in small titrated doses (ketamine in analgesic doses second line)", ok: true, why: "First-line analgesia in spinal injury.", ref: "NICE NG41" },
        { t: "Nothing, so the neurological examination stays reliable", ok: false, harm: 5, why: "Pain relief is part of care; titrated morphine does not prevent repeat examination." },
        { t: "Medicines now to prevent chronic neuropathic pain later", ok: false, why: "Do not use medicines in the acute stage to try to prevent chronic neuropathic pain." },
        { t: "Morphine 20 mg IV as one bolus", ok: false, harm: 10, why: "A large bolus risks respiratory depression and hypotension in a patient already breathing with his diaphragm." }
      ] },
      { type: "choose", tag: "Steroids", q: "A colleague suggests high-dose methylprednisolone for the cord. What do you say?", sec: "conflicts",
        teach: "NICE: do not use methylprednisolone, nimodipine or naloxone for neuroprotection. AO Spine 2017 allows a 24-hour infusion started within 8 hours as an option; this guide leaves that decision to the spinal surgeon.", options: [
        { t: "Not routinely: NICE advises against it; only a spinal surgeon may consider it, and only within 8 hours", ok: true, why: "No clear benefit, with infection and bleeding risks.", ref: "NICE NG41; AO Spine 2017" },
        { t: "Yes: give it to every cord injury", ok: false, harm: 10, pit: "steroid", why: "Routine high-dose steroids have no clear benefit and cause harm." },
        { t: "Give nimodipine instead", ok: false, harm: 5, why: "NICE also advises against nimodipine for neuroprotection." },
        { t: "Give a 48-hour course", ok: false, harm: 10, pit: "steroid", why: "Even AO Spine rejects the 48-hour regimen." }
      ] },
      { type: "choose", tag: "Ongoing care", multi: true, q: "Before transfer, what else do you do? Select all that apply.", sec: "manage",
        teach: "Contact the spinal surgeon immediately for any cord injury. Catheterise, protect pressure areas, and plan MRI after CT for the neurology.", options: [
        { t: "Phone the spinal surgeon at JDWNRH now", ok: true, why: "Contact the spinal surgeon immediately for any cord injury.", ref: "NICE NG41" },
        { t: "Urinary catheter", ok: true, why: "Retention is expected with a cord injury." },
        { t: "Pressure-area care and regular turns by log roll", ok: true, why: "Pressure ulcers start within hours." },
        { t: "Ask for MRI after CT at the referral centre", ok: true, why: "MRI after CT for any neurological abnormality that could be from the cord." },
        { t: "Wait for the morning to call the surgeon", ok: false, harm: 10, why: "Delay worsens the outcome; call now." }
      ] },
      { type: "choose", tag: "Second patient", scene: "<p>Next: a 28-year-old after a <b>minor rear-end crash</b>. She walked in, has no midline tenderness, no tingling, and can rotate her neck 45° to each side.</p>",
        q: "Does she need a collar or imaging?", sec: "presentation",
        teach: "No high-risk factor, a low-risk factor present, and active rotation of 45° each way: no imaging and no immobilisation.", options: [
        { t: "No imaging and no collar", ok: true, why: "She passes the Canadian C-spine rule.", ref: "Stiell 2003; NICE NG41" },
        { t: "Collar and X-rays, to be safe", ok: false, pit: "collar-all", why: "Collaring every neck pain causes discomfort, airway problems and unnecessary X-rays." },
        { t: "CT of the whole spine", ok: false, why: "Not indicated: she is low risk and rotates fully." },
        { t: "Admit for observation in a collar", ok: false, pit: "collar-all", why: "Not needed when the rule is passed." }
      ] },
      { type: "choose", tag: "Third patient", scene: "<p>Then a <b>70-year-old</b> who fell from standing and has neck pain, but no tingling.</p>",
        q: "What do you do?", sec: "populations",
        teach: "Age 65 or over is a high-risk factor on its own: immobilise and image (CT), even after a minor fall.", options: [
        { t: "Immobilise and arrange CT: age 65 or over is high risk", ok: true, why: "Older spines fracture after minor falls.", ref: "NICE NG41" },
        { t: "Test neck rotation and send home if she can turn", ok: false, harm: 10, why: "The rotation test does not apply to high-risk patients." },
        { t: "Reassure: a fall from standing is minor", ok: false, harm: 10, why: "Age makes it high risk." },
        { t: "Soft collar and painkillers at home", ok: false, harm: 10, why: "She needs imaging first." }
      ] },
      { type: "choose", tag: "Principle", q: "Why do oxygen, blood pressure and careful handling matter so much after the fall?", sec: "patho",
        teach: "Primary injury happens at impact. Secondary injury follows over hours to days from swelling, ischaemia, low blood pressure and hypoxia, and that part is avoidable.", options: [
        { t: "They prevent secondary injury: swelling, ischaemia, hypotension and hypoxia damage the cord over hours to days", ok: true, why: "The damage done at impact cannot be undone; the secondary injury can be prevented.", ref: "Bhutan STG 2024 §13.4" },
        { t: "They reverse the primary injury", ok: false, why: "The primary injury at impact cannot be reversed." },
        { t: "They only matter for pain relief", ok: false, why: "They protect the cord itself." },
        { t: "They do not matter once the collar is on", ok: false, harm: 5, why: "A collar does not protect against hypotension or hypoxia." }
      ] }
    ],
    debrief: `<ul><li><b>Canadian C-spine rule:</b> age 65 or over, a dangerous mechanism or limb paraesthesia means immobilise and image. Low risk with 45° rotation each way means no collar and no imaging.</li>
      <li><b>Hypotension in trauma is bleeding until proven otherwise.</b> Neurogenic shock: slow pulse, warm skin. Fluids, then noradrenaline to MAP 75–80 or more (not actively above 90–95) for 3–7 days; atropine for symptomatic bradycardia.</li>
      <li><b>Move the spine as one:</b> in-line stabilisation, collar, log roll, scoop or vacuum mattress; minimal board time.</li>
      <li><b>IV morphine titrated;</b> no routine methylprednisolone, nimodipine or naloxone.</li>
      <li><b>Call the spinal surgeon now;</b> catheter, pressure care, MRI after CT. Prevent secondary injury.</li></ul>`
  });

  /* ===================== 3. Miscarriage: tissue in the os ===================== */
  add({
    id: "miscarriage-haa", chapter: "miscarriage-preg", chapterTitle: "Miscarriage & Molar Pregnancy",
    title: "Bleeding at ten weeks", teaser: "Heavy bleeding with clots, a fast pulse, and something in the cervix.", specialty: "Obstetrics", hue: 330, level: 2, diff: 3, band: 3,
    badge: "Steady Hands", diagnosis: "Incomplete miscarriage with cervical shock",
    patient: "Woman, 30 years, 10 weeks pregnant", setting: "District hospital, Haa",
    vitals: { Pulse: "110", BP: "92/60", Temp: "37.0 °C" }, start: 45, target: 50,
    decay: { grace: 45, every: 10, drop: 5, why: "She kept bleeding while the products stayed in the cervix." },
    objectives: [
      { t: "Resuscitate a woman in cervical shock and clear the os", stages: [3] },
      { t: "Classify miscarriage and choose the right misoprostol dose", stages: [4, 5] },
      { t: "Know when anti-D is and is not needed", stages: [6] },
      { t: "Treat septic miscarriage without delaying evacuation", stages: [8] },
      { t: "Avoid diagnosing miscarriage on one early scan, and manage a mole and an empty uterus safely", stages: [9, 10, 11, 12] }
    ],
    pitfalls: [
      { id: "one-scan", t: "Diagnosing miscarriage on one early scan: it can end a viable pregnancy." },
      { id: "ectopic", t: "Forgetting ectopic pregnancy when the uterus is empty: rupture." },
      { id: "sepsis-delay", t: "Delaying evacuation in septic miscarriage: septic shock." },
      { id: "mole-medical", t: "Medical treatment for a mole: incomplete evacuation. Use suction." },
      { id: "blame", t: "Blaming the woman: most miscarriages are chromosomal. Guilt harms follow-up." }
    ],
    intro: "<p>A 30-year-old woman, <b>10 weeks pregnant</b>, is brought from her village near Haa with <b>heavy vaginal bleeding and clots</b> since the morning. She is pale and anxious.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", hint: "Each question takes about 1 minute: she is still bleeding.", items: [
        { t: "How heavy is the bleeding? Has any tissue come out?", a: "Soaking pads every half hour, with large clots. Some 'flesh-like' pieces came out.", k: "key", min: 1, why: "Heavy bleeding and passed tissue suggest an inevitable or incomplete miscarriage.", sec: "presentation" },
        { t: "Pain?", a: "Cramping lower abdominal pain, like strong period pain.", k: "key", min: 1, why: "Cramping with bleeding fits miscarriage; pain out of proportion suggests ectopic.", sec: "presentation" },
        { t: "Fever, smelly discharge, or anything done to end the pregnancy?", a: "No fever, no smell, nothing done.", k: "key", min: 1, why: "These point to septic miscarriage, which needs IV antibiotics before evacuation.", sec: "presentation" },
        { t: "Has a scan shown the pregnancy inside the womb?", a: "Yes, at 7 weeks at the district hospital.", k: "key", min: 1, why: "A previous scan confirming an intrauterine pregnancy makes ectopic pregnancy much less likely.", sec: "presentation" },
        { t: "How many weeks? Any earlier pregnancies?", a: "10 weeks by dates. One healthy child.", k: "ok", min: 1, why: "Gestation guides the options and the anti-D question.", sec: "manage" },
        { t: "Which contraception did she use before?", a: "Condoms.", k: "low", min: 1, why: "Relevant later for counselling, not now." }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pulse, BP, temperature", a: "Pulse 110, BP 92/60, 37.0 °C.", k: "key", min: 1, why: "Tachycardia and low BP: she is shocked.", sec: "presentation" },
        { t: "Speculum examination", a: "<b>The os is open, with products of conception sitting in it.</b> Active bleeding.", k: "key", min: 1, why: "Products in the os cause 'cervical shock'; removing them is part of resuscitation.", sec: "presentation" },
        { t: "Abdomen and uterine size", a: "Soft. Uterus about 10 weeks' size, not larger than dates.", k: "key", min: 1, why: "A uterus much larger than dates with heavy bleeding suggests a molar pregnancy.", sec: "presentation" },
        { t: "Breast examination", a: "Normal.", k: "low", min: 1, why: "Not relevant to the bleeding." }
      ] },
      { type: "tests", q: "Send what you need. Resuscitation does not wait.", items: [
        { t: "Haemoglobin", tier: 2, tat: 20, a: "Hb 9.4 g/dL.", k: "key", why: "Measures blood loss and guides transfusion.", sec: "invest" },
        { t: "ABO and Rh group, and cross-match", tier: 2, tat: 30, a: "O <b>Rh negative</b>. Two units cross-matched.", k: "key", why: "Cross-match for heavy bleeding; the Rh group decides the anti-D question.", sec: "invest" },
        { t: "Urine pregnancy test", tier: 1, tat: 5, a: "Positive.", k: "ok", why: "Confirms pregnancy; also used 3 weeks after treatment.", sec: "invest" },
        { t: "Ultrasound for retained products", tier: 2, tat: 20, a: "Mixed material in the cavity; no fetal heartbeat.", k: "ok", why: "Shows retained products once she is stable.", sec: "invest" },
        { t: "Serum hCG level", tier: 3, tat: 1440, a: "High, result tomorrow.", k: "low", why: "Useful for molar follow-up, not for an incomplete miscarriage with tissue in the os." }
      ] },
      { type: "choose", tag: "Resuscitation", multi: true, q: "She is shocked with products in the os. What do you do now? Select all that apply.", sec: "manage", heal: 20,
        teach: "Heavy bleeding or shock: two large IV lines, fluid and a cross-match; remove products from the os with sponge forceps; give oxytocin IM or misoprostol; arrange urgent evacuation (MVA).", options: [
        { t: "Remove the products from the os with sponge forceps", ok: true, why: "Products in the os cause cervical shock; removing them often settles the pulse and the bleeding.", ref: "Bhutan STG 2024 §11.2" },
        { t: "Two large IV lines, fluid, and blood ready", ok: true, why: "She is shocked." },
        { t: "A uterotonic: oxytocin IM or misoprostol", ok: true, why: "Contracts the uterus and reduces the bleeding." },
        { t: "Urgent evacuation by manual vacuum aspiration", ok: true, why: "Heavy bleeding needs the uterus emptied." },
        { t: "Wait for the scan before doing anything", ok: false, harm: 15, why: "She is shocked and bleeding. Resuscitate and clear the os first; scan later." },
        { t: "Mifepristone 200 mg", ok: false, harm: 5, why: "Mifepristone is never used for incomplete miscarriage, and it works over days." }
      ] },
      { type: "choose", tag: "Classification", q: "Which type of miscarriage is this?", sec: "overview",
        teach: "Classify by the os, tissue passed and the scan: threatened (os closed, viable), inevitable (cervix opening), incomplete (os open, heavy bleeding, tissue partly passed), complete (tissue passed, empty uterus), missed (non-viable, os closed), septic (fever, pain).", options: [
        { t: "Incomplete miscarriage", ok: true, why: "Os open, heavy bleeding, tissue partly passed, retained products on scan.", ref: "Bhutan STG 2024 Table 11.1" },
        { t: "Threatened miscarriage", ok: false, harm: 10, why: "In threatened miscarriage the os is closed and the pregnancy viable." },
        { t: "Complete miscarriage", ok: false, harm: 10, why: "The uterus is not empty: products are still in the os and cavity." },
        { t: "Missed miscarriage", ok: false, why: "Missed miscarriage has a closed os with little bleeding." }
      ] },
      { type: "choose", tag: "Drug dose", q: "If medical management is chosen for an incomplete miscarriage, what do you give? (NEML has 25 µg and 100 µg tablets.)", sec: "manage",
        teach: "Incomplete miscarriage: misoprostol 600 µg once (800 µg acceptable); never mifepristone. Missed miscarriage: mifepristone 200 mg then misoprostol 800 µg 48 hours later, or misoprostol alone.", options: [
        { t: "Misoprostol 600 µg once: six 100 µg tablets", ok: true, why: "The incomplete-miscarriage dose, made from NEML 100 µg tablets.", ref: "NICE NG126; NEML 2025" },
        { t: "Mifepristone 200 mg, then misoprostol 800 µg after 48 hours", ok: false, harm: 5, why: "That is the missed-miscarriage regimen. Do not use mifepristone for incomplete miscarriage." },
        { t: "Misoprostol 60 µg", ok: false, harm: 10, why: "A tenfold error: it will not empty the uterus." },
        { t: "Twenty-four 25 µg tablets", ok: false, why: "Correct in total but impractical; use 100 µg tablets, or refer for MVA." }
      ] },
      { type: "choose", tag: "Anti-D", q: "She is Rh negative and 10 weeks pregnant. Does she need anti-D?", sec: "manage",
        teach: "Anti-D only from 12+0 weeks, with medical or surgical management (at least 250 IU).", options: [
        { t: "No: anti-D is given only from 12+0 weeks with medical or surgical management", ok: true, why: "At 10 weeks it is not indicated.", ref: "NICE NG126" },
        { t: "Yes, always, for every Rh-negative miscarriage", ok: false, why: "NICE limits it to 12+0 weeks or more with medical or surgical management." },
        { t: "Yes, 25 IU", ok: false, why: "Not indicated at 10 weeks; when it is, the dose is at least 250 IU." },
        { t: "Only if the father is Rh positive and she is over 20 weeks", ok: false, why: "The rule is 12+0 weeks with medical or surgical management." }
      ] },
      { type: "choose", tag: "Counselling", multi: true, q: "After the MVA she is stable. What do you tell her? Select all that apply.", sec: "followup",
        teach: "About 1 in 5 recognised pregnancies end in miscarriage, mostly from chromosomal problems, not anything the woman did. Kind words matter as much as the treatment.", options: [
        { t: "It was most likely a chromosomal problem, not caused by anything she did", ok: true, why: "Chromosomal abnormalities are the main cause.", ref: "Bhutan STG 2024 §11.2" },
        { t: "Come back for bleeding, fever or foul discharge", ok: true, why: "Watch for bleeding and infection." },
        { t: "Contraception and planning the next pregnancy, with early booking and a scan", ok: true, why: "Part of follow-up after every miscarriage." },
        { t: "Emotional support is available; grief is normal", ok: true, why: "Grief and depression are recognised complications." },
        { t: "It happened because she carried water from the river", ok: false, pit: "blame", why: "Blaming the woman causes guilt and poor follow-up." }
      ] },
      { type: "choose", tag: "Septic miscarriage", scene: "<p>Next patient: 8 weeks pregnant, <b>39.0 °C</b>, pulse 120, foul-smelling discharge and lower abdominal tenderness. She admits something was done to end the pregnancy.</p>",
        vitals: { Pulse: "120", Temp: "39.0 °C" }, q: "How do you manage her?", sec: "manage",
        teach: "Septic miscarriage: admit, resuscitate, IV ampicillin + metronidazole (add gentamicin if severe), then evacuation as soon as possible. Treat as sepsis.", options: [
        { t: "Admit, resuscitate, IV ampicillin + metronidazole (gentamicin if severe), then evacuate as soon as possible", ok: true, why: "Antibiotics first, then prompt evacuation of the infected tissue.", ref: "Bhutan STG 2024 §11.2" },
        { t: "IV antibiotics for a week, then evacuate", ok: false, harm: 15, pit: "sepsis-delay", why: "Delaying evacuation leads to septic shock." },
        { t: "Oral antibiotics and review at the OPD", ok: false, harm: 15, why: "She is septic: admit and give IV antibiotics." },
        { t: "Evacuate first, antibiotics afterwards if fever persists", ok: false, harm: 10, why: "Start IV antibiotics before evacuation." }
      ] },
      { type: "choose", tag: "Scan rules", scene: "<p>A woman with light spotting has a transvaginal scan: <b>crown–rump length 5 mm, no heartbeat</b>.</p>",
        q: "What do you tell her?", sec: "invest",
        teach: "Never diagnose miscarriage on one early scan: CRL under 7 mm with no heartbeat, or MSD under 25 mm with no fetal pole, means rescan at least 7 days later.", options: [
        { t: "It is too early to say: rescan in at least 7 days", ok: true, why: "CRL under 7 mm without a heartbeat is not yet diagnostic.", ref: "NICE NG126" },
        { t: "Missed miscarriage: evacuate today", ok: false, harm: 20, pit: "one-scan", why: "This could end a viable pregnancy." },
        { t: "Missed miscarriage: misoprostol today", ok: false, harm: 20, pit: "one-scan", why: "One early scan is not enough to diagnose miscarriage." },
        { t: "By her dates a heartbeat should be visible, so it has failed", ok: false, harm: 10, why: "Do not use dates from the last period alone to decide whether a heartbeat should be seen." }
      ] },
      { type: "choose", tag: "Molar pregnancy", scene: "<p>Another woman: heavy bleeding, severe vomiting, uterus much <b>larger than dates</b>. The scan shows a 'snowstorm'.</p>",
        img: IMG.molar, q: "How is she treated?", sec: "manage",
        teach: "Molar pregnancy is treated by suction evacuation, not medical treatment; send the tissue for histology.", options: [
        { t: "Refer for suction evacuation", ok: true, why: "Suction evacuation empties a mole.", ref: "Bhutan STG 2024 §11.4" },
        { t: "Misoprostol to expel it", ok: false, harm: 10, pit: "mole-medical", why: "Medical treatment risks incomplete evacuation." },
        { t: "Expectant management for 14 days", ok: false, harm: 10, why: "A mole is not managed expectantly." },
        { t: "Hysterectomy straight away", ok: false, why: "Suction evacuation is the treatment." }
      ] },
      { type: "choose", tag: "Follow-up", q: "After evacuation of a complete mole, how is she followed?", sec: "manage",
        teach: "Serum hCG weekly until 3 consecutive normal results, then monthly for 3 months (complete mole) or 1 month (partial). Avoid pregnancy until follow-up ends. Rising or plateauing hCG means gestational trophoblastic neoplasia.", options: [
        { t: "hCG weekly until 3 normal results, then monthly for 3 months; refer if hCG rises or plateaus", ok: true, why: "This detects gestational trophoblastic neoplasia, which needs chemotherapy.", ref: "Bhutan STG 2024 §11.4" },
        { t: "One hCG at 6 weeks", ok: false, harm: 10, why: "A single test misses persistent trophoblastic disease." },
        { t: "No follow-up once the scan is clear", ok: false, harm: 15, why: "Persistent trophoblastic disease is found only by hCG follow-up." },
        { t: "Try for another pregnancy straight away", ok: false, why: "Avoid pregnancy until follow-up is complete; it would confuse the hCG." }
      ] },
      { type: "choose", tag: "Empty uterus", scene: "<p>Last: a positive pregnancy test, bleeding and pain, an <b>empty uterus</b> on scan, and <b>no earlier scan</b>.</p>",
        q: "What do you call this?", sec: "ddx",
        teach: "An empty uterus without a previous scan confirming an intrauterine pregnancy is a pregnancy of unknown location: think ectopic until proved otherwise.", options: [
        { t: "Pregnancy of unknown location: follow the ectopic pathway until proved otherwise", ok: true, why: "Ectopic must be excluded.", ref: "NICE NG126" },
        { t: "Complete miscarriage: reassure and discharge", ok: false, harm: 20, pit: "ectopic", why: "Without a previous intrauterine scan, an empty uterus may be an ectopic: rupture risk." },
        { t: "Threatened miscarriage: bed rest", ok: false, harm: 15, pit: "ectopic", why: "There is no intrauterine pregnancy to threaten." },
        { t: "Misoprostol to complete it", ok: false, harm: 15, pit: "ectopic", why: "Treating a possible ectopic as miscarriage risks rupture." }
      ] }
    ],
    debrief: `<ul><li><b>Shocked with products in the os:</b> remove them with sponge forceps, two IV lines, uterotonic, urgent MVA.</li>
      <li><b>Incomplete miscarriage:</b> expectant, misoprostol 600 µg once (six 100 µg NEML tablets) or MVA; no mifepristone. Urine pregnancy test at 3 weeks.</li>
      <li><b>Anti-D</b> only from 12+0 weeks with medical or surgical management.</li>
      <li><b>Septic:</b> IV ampicillin + metronidazole (± gentamicin), then prompt evacuation.</li>
      <li><b>One early scan is not enough:</b> CRL under 7 mm without heartbeat → rescan in 7 days or more.</li>
      <li><b>Mole:</b> suction evacuation; hCG weekly to 3 normal, then monthly. <b>Empty uterus, no earlier scan:</b> think ectopic.</li>
      <li><b>It is not her fault.</b> Explain chromosomal causes.</li></ul>`
  });

  /* ===================== 4. Bowel obstruction: an old scar ===================== */
  add({
    id: "sbo-old-scar", chapter: "bowel-obstruction-adult", chapterTitle: "Bowel Obstruction — Adults",
    title: "An old scar, a new pain", teaser: "Colicky pain, green vomit and no wind, ten years after a laparotomy.", specialty: "Surgery", hue: 25, level: 2, diff: 3, band: 4,
    badge: "Drip and Suck", diagnosis: "Adhesive small-bowel obstruction, progressing to strangulation",
    patient: "Man, 62 years, laparotomy 10 years ago", setting: "District hospital with a surgeon, Mongar",
    vitals: { Pulse: "96", BP: "118/76", Temp: "37.2 °C" }, start: 60, target: 75,
    decay: { grace: 70, every: 20, drop: 4, why: "Fluid and potassium kept pouring into the blocked bowel while care waited." },
    objectives: [
      { t: "Recognise small-bowel obstruction and its common causes", stages: [3, 4, 13] },
      { t: "Start 'drip and suck' correctly, including potassium and the right antiemetic", stages: [5] },
      { t: "Use the 72-hour non-operative trial with water-soluble contrast for adhesive SBO", stages: [6, 7] },
      { t: "Recognise strangulation and act: antibiotics and surgery now", stages: [8, 9, 10] },
      { t: "Know which obstructions need theatre now: hernia, volvulus, virgin abdomen", stages: [11, 12] }
    ],
    pitfalls: [
      { id: "groins", t: "Not examining the groins: a strangulated hernia is missed." },
      { id: "days", t: "Waiting days on drip and suck: gangrene and death. Limit the trial to 72 hours and review often." },
      { id: "wbc", t: "Trusting a normal white count: examination is only about 48% sensitive for strangulation. Follow trends and lactate." },
      { id: "prokinetic", t: "Metoclopramide in mechanical obstruction: a pro-kinetic pushing against a block." }
    ],
    intro: "<p>A 62-year-old man has had <b>colicky central abdominal pain since last night</b>, with repeated green vomiting. He had an operation on his abdomen ten years ago.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "Describe the pain.", a: "Cramping waves around the navel, every few minutes, easing in between.", k: "key", why: "Early colicky periumbilical pain is typical of small-bowel obstruction.", sec: "presentation" },
        { t: "What does the vomit look like?", a: "Green, many times since midnight.", k: "key", why: "Early bilious vomiting suggests a small-bowel level.", sec: "presentation" },
        { t: "When did he last pass stool or wind?", a: "Nothing since yesterday evening.", k: "key", why: "Absolute constipation suggests complete obstruction.", sec: "presentation" },
        { t: "Any previous operations?", a: "Laparotomy for a perforated ulcer ten years ago.", k: "key", why: "Adhesions after surgery are the commonest cause of small-bowel obstruction.", sec: "overview" },
        { t: "Weight loss or change in bowel habit?", a: "No.", k: "ok", why: "These would raise concern about a tumour, especially in the colon.", sec: "overview" },
        { t: "Alcohol intake", a: "Occasional ara at festivals.", k: "low", why: "Relevant to pancreatitis, not the main problem here." }
      ] },
      { type: "exam", q: "Examine him.", items: [
        { t: "Abdomen: look, feel, listen", a: "Distended, with an old midline scar. High-pitched tinkling bowel sounds. Soft, mildly tender, no guarding.", k: "key", why: "Distension and high-pitched rushes fit mechanical obstruction; no guarding argues against peritonitis for now.", sec: "presentation" },
        { t: "Groins and hernial orifices", a: "No lump in either groin; orifices clear.", k: "key", why: "Always examine the groins: an obstructed hernia needs theatre now.", sec: "pearls" },
        { t: "Pulse, BP, temperature", a: "Pulse 96, BP 118/76, 37.2 °C.", k: "key", why: "Fever, tachycardia and shock are features of strangulation; record the baseline to follow the trend.", sec: "presentation" },
        { t: "Rectal examination", a: "Empty rectum, no mass.", k: "ok", why: "An empty rectum fits obstruction; a mass suggests a tumour.", sec: "presentation" },
        { t: "Feel the thyroid", a: "Normal.", k: "low", why: "Not relevant here." }
      ] },
      { type: "tests", q: "Choose your investigations.", items: [
        { t: "Erect and supine abdominal X-ray", tier: 2, tat: 30, a: "Dilated central small-bowel loops with <b>multiple air-fluid levels</b>; little gas in the colon.", img: IMG.sbo, k: "key", why: "Dilated loops with air-fluid levels confirm mechanical small-bowel obstruction.", sec: "invest" },
        { t: "Urea, creatinine, electrolytes", tier: 2, tat: 45, a: "Potassium <b>3.1 mmol/L</b>; creatinine slightly raised.", k: "key", why: "Vomiting and third-space losses cause dehydration, low potassium and AKI.", sec: "invest" },
        { t: "Lactate and blood gas", tier: 2, tat: 15, a: "Lactate 1.4 mmol/L; no acidosis.", k: "key", why: "A raised lactate and acidosis suggest strangulation, though they may be absent early. Record the baseline.", sec: "invest" },
        { t: "Full blood count", tier: 2, tat: 30, a: "WBC 10,000.", k: "ok", why: "A high count suggests strangulation, but a normal one does not exclude it.", sec: "invest" },
        { t: "Erect chest X-ray", tier: 2, tat: 30, a: "No free gas under the diaphragm.", k: "ok", why: "Excludes perforation.", sec: "invest" },
        { t: "CT abdomen with water-soluble contrast", tier: 3, tat: 600, a: "At the referral hospital tomorrow.", k: "low", why: "CT is preferred if available (about 90% accurate for strangulation), but here it means a long transfer; X-ray and close review are used." }
      ] },
      { type: "choose", tag: "Differential diagnosis", multi: true, q: "Which other conditions should you consider? Select all that apply.", sec: "ddx",
        teach: "Mimics of mechanical obstruction: paralytic ileus, colonic pseudo-obstruction, mesenteric ischaemia, pancreatitis and perforated ulcer. Each has its own clue.", options: [
        { t: "Paralytic ileus", ok: true, why: "After surgery, low potassium, opioids or sepsis; no colic and a quiet abdomen." },
        { t: "Mesenteric ischaemia", ok: true, why: "Pain out of proportion to the signs, often with AF." },
        { t: "Acute pancreatitis", ok: true, why: "Epigastric pain to the back; check lipase." },
        { t: "Perforated ulcer", ok: true, why: "Sudden pain, rigid abdomen, free gas." },
        { t: "Colonic pseudo-obstruction", ok: true, why: "Elderly, bedbound, a very dilated colon without a block." },
        { t: "Tension headache", ok: false, why: "Not a cause of abdominal pain, vomiting and distension." }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the most likely diagnosis?", sec: "overview", heal: 5,
        teach: "The commonest causes of bowel obstruction are adhesions, hernias and tumours. Previous surgery with clear groins points to adhesions.", options: [
        { t: "Adhesive small-bowel obstruction, no signs of strangulation yet", ok: true, why: "Previous laparotomy, colic, bilious vomiting, air-fluid levels, clear groins, normal lactate.", ref: "Merck 2026; Bologna 2017" },
        { t: "Large-bowel obstruction from colon cancer", ok: false, why: "Large-bowel obstruction is slower, with late vomiting; here vomiting is early and the colon is empty of gas." },
        { t: "Paralytic ileus", ok: false, harm: 5, why: "Ileus has no colic and a quiet abdomen; he has colic and tinkling sounds." },
        { t: "Perforated ulcer", ok: false, why: "No sudden onset, no rigidity, no free gas." }
      ] },
      { type: "choose", tag: "Drip and suck", multi: true, q: "What do you start now? Select all that apply.", sec: "manage", heal: 15,
        teach: "'Drip and suck' for everyone: nil by mouth, IV saline or Ringer's, NG tube on free drainage, urinary catheter with hourly output, potassium by results, IV opioid and an antiemetic. Avoid metoclopramide in mechanical obstruction.", options: [
        { t: "Nil by mouth, IV 0.9% saline or Ringer's lactate", ok: true, why: "Restores the volume lost into the bowel and by vomiting.", ref: "Merck 2026" },
        { t: "Nasogastric tube on free drainage with regular aspiration", ok: true, why: "Decompresses the bowel and prevents aspiration." },
        { t: "Urinary catheter and hourly urine output", ok: true, why: "Guides fluid replacement." },
        { t: "IV potassium chloride in the fluids for K 3.1", ok: true, why: "Replace potassium by results; low K keeps the bowel sluggish and causes arrhythmia." },
        { t: "IV morphine titrated, and ondansetron 4 mg IV", ok: true, why: "An IV opioid is fine and does not mask signs." },
        { t: "Metoclopramide for the vomiting", ok: false, harm: 5, pit: "prokinetic", why: "A pro-kinetic pushes against a mechanical block." },
        { t: "Oral laxatives to clear the blockage", ok: false, harm: 10, why: "He is nil by mouth; laxatives cannot pass a mechanical block." }
      ] },
      { type: "choose", tag: "Plan", q: "Adhesive SBO with no danger signs. What is the plan?", sec: "manage",
        teach: "Adhesive SBO without strangulation or peritonitis: a non-operative trial for up to 72 hours, ideally with water-soluble contrast (50–150 mL orally or by NG). No resolution at 72 hours, or any worsening, means surgery.", options: [
        { t: "Non-operative trial for up to 72 hours with water-soluble contrast 50–150 mL, reviewing often", ok: true, why: "About 85% of partial SBO settles without surgery.", ref: "Bologna 2017" },
        { t: "Drip and suck for 7 days before considering surgery", ok: false, harm: 15, pit: "days", why: "The trial is 72 hours at most, sooner if worsening." },
        { t: "Discharge with analgesia", ok: false, harm: 20, why: "He has obstruction: admit under a surgeon." },
        { t: "Immediate laparotomy", ok: false, why: "Reasonable only with danger signs, a hernia or no previous surgery; adhesive SBO without them gets a trial first." }
      ] },
      { type: "choose", tag: "Contrast", q: "What finding after the contrast predicts that the obstruction will settle without surgery?", sec: "conflicts",
        teach: "Contrast reaching the colon on X-ray within 24 hours predicts resolution of adhesive SBO.", options: [
        { t: "Contrast in the colon on X-ray within 24 hours", ok: true, why: "It shows the block is incomplete.", ref: "Bologna 2013, 2017" },
        { t: "Contrast still in the stomach at 6 hours", ok: false, why: "This does not predict resolution." },
        { t: "Pain easing after morphine", ok: false, why: "Analgesia eases pain whatever the course." },
        { t: "A normal white count", ok: false, pit: "wbc", why: "A normal count does not predict resolution or exclude strangulation." }
      ] },
      { type: "choose", tag: "Deterioration", scene: "<p><b>18 hours later.</b> The pain is now <b>constant</b>. He is tender with guarding over the centre of the abdomen. Temperature <b>38.6 °C</b>, pulse <b>120</b>, BP 100/64. Lactate <b>4.2</b>.</p>",
        vitals: { Pulse: "120", BP: "100/64", Temp: "38.6 °C" }, q: "What is happening, and what do you do?", sec: "manage", heal: 10,
        teach: "Strangulation (about 25% of SBO; gangrene within 6 hours): constant pain, tenderness, fever, tachycardia, shock, raised lactate and acidosis. Resuscitate, give antibiotics and operate now.", options: [
        { t: "Strangulation: resuscitate, IV antibiotics and laparotomy now", ok: true, why: "Constant pain, peritonism, fever, tachycardia and a lactate of 4.2.", ref: "Merck 2026" },
        { t: "Continue the trial: it has not reached 72 hours", ok: false, harm: 25, pit: "days", why: "The 72-hour limit applies only without danger signs; strangulation means surgery now." },
        { t: "Add more morphine and review tomorrow", ok: false, harm: 20, why: "Gangrene can occur within 6 hours." },
        { t: "Repeat the contrast study", ok: false, harm: 15, why: "Strangulation needs surgery, not more imaging." }
      ] },
      { type: "choose", tag: "Antibiotics", q: "Which antibiotics do you give before theatre?", sec: "drugs",
        teach: "When ischaemia or strangulation is suspected: ceftriaxone 1–2 g IV daily plus metronidazole 500 mg IV 8-hourly.", options: [
        { t: "Ceftriaxone 1–2 g IV daily plus metronidazole 500 mg IV 8-hourly", ok: true, why: "Covers gut organisms including anaerobes.", ref: "Merck 2026; NEML 2025" },
        { t: "Ceftriaxone alone", ok: false, harm: 5, why: "Anaerobes need metronidazole." },
        { t: "Metronidazole 50 mg IV 8-hourly with ceftriaxone", ok: false, harm: 10, why: "A tenfold error: the dose is 500 mg." },
        { t: "Oral amoxicillin", ok: false, harm: 10, why: "He is nil by mouth with strangulation: IV antibiotics." }
      ] },
      { type: "choose", tag: "Strangulation", q: "His white count was normal yesterday. What does that tell you about strangulation?", sec: "presentation",
        teach: "Examination is only about 48% sensitive for strangulation, and the white count and lactate may be normal early. Watch the trends: pain, pulse, temperature, lactate.", options: [
        { t: "Very little: examination and blood tests can miss early strangulation, so follow the trend", ok: true, why: "A normal count never excludes strangulation.", ref: "Bologna 2017" },
        { t: "It excludes strangulation", ok: false, pit: "wbc", why: "Trusting a normal count misses strangulation." },
        { t: "It means the obstruction is partial", ok: false, why: "The white count does not tell you that." },
        { t: "It means antibiotics are never needed", ok: false, why: "Antibiotics are given when ischaemia is suspected, whatever the count." }
      ] },
      { type: "choose", tag: "Second patient", scene: "<p>A man of 70 with vomiting and a <b>tender, irreducible lump in the groin</b>.</p>",
        q: "What do you do?", sec: "scenarios",
        teach: "An obstructed or strangulated hernia needs surgery now.", options: [
        { t: "Strangulated hernia: resuscitate and take him to theatre", ok: true, why: "Obstructed hernias need surgery now, not a trial.", ref: "Merck 2026" },
        { t: "Drip and suck for 72 hours", ok: false, harm: 20, pit: "groins", why: "The 72-hour trial is only for adhesions without danger signs." },
        { t: "Push the lump back hard and send him home", ok: false, harm: 15, why: "A tender, irreducible lump may contain dying bowel." },
        { t: "Ultrasound next week", ok: false, harm: 20, why: "Strangulation causes gangrene within hours." }
      ] },
      { type: "choose", tag: "Third patient", scene: "<p>An elderly man from a village with <b>massive abdominal distension</b>. The X-ray shows a large 'coffee-bean' loop.</p>",
        q: "How do you manage this?", sec: "manage",
        teach: "Sigmoid volvulus: decompress with a sigmoidoscope or rectal tube if there is no gangrene, then plan elective resection, because without it recurrence is almost certain.", options: [
        { t: "Sigmoid volvulus: decompress with a sigmoidoscope or rectal tube if no gangrene, then elective resection", ok: true, why: "Decompression relieves it; resection prevents recurrence.", ref: "Merck 2026" },
        { t: "Decompress and discharge with no further plan", ok: false, harm: 10, why: "Without resection, recurrence is almost certain." },
        { t: "Water-soluble contrast trial for 72 hours", ok: false, harm: 10, why: "That trial is for adhesive small-bowel obstruction." },
        { t: "Laxatives and enemas at home", ok: false, harm: 15, why: "A twisted colon can become gangrenous." }
      ] },
      { type: "choose", tag: "Principle", q: "A woman has small-bowel obstruction but has never had surgery and has no hernia. What does this suggest?", sec: "overview",
        teach: "SBO with no previous surgery and no hernia suggests a tumour or other lesion; complete SBO in a 'virgin abdomen' is an indication for surgery.", options: [
        { t: "A tumour or other lesion: complete SBO in a virgin abdomen needs surgery", ok: true, why: "Without adhesions or a hernia, there is another cause to find.", ref: "Merck 2026" },
        { t: "Adhesions from childhood: give a 72-hour trial", ok: false, why: "Without previous surgery, adhesions are unlikely." },
        { t: "Gastroenteritis", ok: false, why: "Gastroenteritis gives diarrhoea without distension." },
        { t: "It is always paralytic ileus", ok: false, why: "Ileus follows surgery, low potassium, opioids or sepsis." }
      ] }
    ],
    debrief: `<ul><li><b>Adhesions, hernias, tumours</b> cause most obstruction. Always examine the groins.</li>
      <li><b>Drip and suck:</b> nil by mouth, IV saline or Ringer's, NG on free drainage, catheter, potassium by results, IV opioid, ondansetron; avoid metoclopramide.</li>
      <li><b>Adhesive SBO, no danger signs:</b> non-operative trial up to 72 h with water-soluble contrast 50–150 mL; contrast in the colon by 24 h predicts resolution.</li>
      <li><b>Strangulation</b> (constant pain, tenderness, fever, tachycardia, high lactate): ceftriaxone 1–2 g + metronidazole 500 mg IV 8-hourly and surgery now. A normal white count does not exclude it.</li>
      <li><b>Theatre now:</b> strangulated hernia, peritonitis, virgin-abdomen complete SBO. <b>Sigmoid volvulus:</b> decompress, then resect electively.</li></ul>`
  });
})();
