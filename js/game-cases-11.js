/* Clinical Quest cases, set 11 (16 Dec 2026): bacterial meningitis in an infant, severe falciparum malaria in a child, secondary pneumothorax turning to tension, pertussis in a young infant.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {
    rash: { src: "images/meningococcal-rash.jpg", cap: "Non-blanching rash (another patient)", by: "A. I. Hlei, A. V. Shkurba", lic: "Public domain", page: "https://commons.wikimedia.org/wiki/File:%D0%A2%D0%B8%D0%BF%D0%BE%D0%B2%D0%B8%D0%B9_%D0%B2%D0%B8%D1%81%D0%B8%D0%BF_%D0%BD%D0%B0_%D0%BA%D0%B8%D1%81%D1%82%D1%96_%D0%BF%D1%80%D0%B8_%D0%BC%D0%B5%D0%BD%D1%96%D0%BD%D0%B3%D0%BE%D0%BA%D0%BE%D0%BA%D1%86%D0%B5%D0%BC%D1%96%D1%97.jpg" },
    pf: { src: "images/pf-rings.jpg", cap: "His thin film", by: "Lukas.S / Wikimedia Commons", lic: "Public domain", page: "https://commons.wikimedia.org/wiki/File:Plasmodium_falciparum_02.jpg" },
    ptx: { src: "images/ptx-signs.jpg", cap: "Chest X-ray (similar case)", by: "Karthik Easvur", lic: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:X-ray_of_pneumothorax_signs.jpg" }
  };

  /* ===================== 41. Bacterial meningitis in an infant ===================== */
  add({
    id: "meningitis-infant", chapter: "meningitis-child", chapterTitle: "Meningitis & Encephalitis — Children & Neonates",
    title: "She screams when picked up", teaser: "An 11-month-old with fever cries harder when her mother lifts her. Her neck is not stiff.", specialty: "Paediatrics", hue: 280, level: 2, diff: 3, band: 4,
    badge: "Fontanelle Reader", diagnosis: "Probable bacterial meningitis in an infant (pneumococcal on culture)",
    patient: "Girl, 11 months, 10 kg", setting: "District hospital, Wangdue",
    vitals: { Temp: "39.6 °C", Pulse: "168", Weight: "10 kg" }, start: 55, target: 75,
    decay: { grace: 70, every: 10, drop: 6, why: "Treatment was delayed." },
    intro: "<p>An 11-month-old girl has had fever for a day and has vomited four times. Her mother says <b>she cries more when she is picked up</b>.</p>",
    stages: [
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Fontanelle", a: "<b>Full and tense.</b>", k: "key", min: 1, why: "Infants bulge the fontanelle instead of stiffening the neck.", sec: "patho" },
        { t: "Neck", a: "Supple.", k: "key", min: 1, why: "Neck stiffness is absent in many infants: it does not rule out meningitis.", sec: "presentation" },
        { t: "Conscious level and handling", a: "<b>Drowsy but rousable; screams when handled.</b>", k: "key", min: 1, why: "Paradoxical irritability.", sec: "presentation" },
        { t: "Skin: any rash, perfusion", a: "No rash; capillary refill 2 seconds.", img: IMG.rash, k: "key", min: 1, why: "Purpura or shock would change the order of things (and delay the LP).", sec: "presentation" },
        { t: "Pupils, tone, posture, pulse and BP", a: "Equal pupils; normal posture; no slow pulse with high BP.", k: "key", min: 1, why: "No signs of raised pressure.", sec: "invest" },
        { t: "Ears and chest", a: "Normal.", k: "ok", min: 1, why: "Look for a focus.", sec: "ddx" },
        { t: "Height", a: "Normal for age.", k: "low", why: "Not relevant now." }
      ] },
      { type: "choose", tag: "First hour", multi: true, q: "Select everything to do now.", sec: "manage", heal: 20, options: [
        { t: "Blood culture and bedside glucose", ok: true, why: "Before antibiotics, never delaying them." },
        { t: "Ceftriaxone 100 mg/kg (1 g) IV now", ok: true, why: "Over 3 months: 100 mg/kg once daily, max 4 g." },
        { t: "Dexamethasone 0.15 mg/kg (1.5 mg) IV with or before the first antibiotic", ok: true, why: "Over 3 months; 6-hourly for 4 days." },
        { t: "Wait for the lumbar puncture before any antibiotic", ok: false, harm: 25, why: "Give the first dose without waiting." },
        { t: "Restrict fluids to two-thirds", ok: false, harm: 10, why: "Full maintenance unless low sodium or raised pressure." }
      ] },
      { type: "tests", q: "Choose your tests.", items: [
        { t: "Glucose", tier: 1, tat: 2, a: "4.6 mmol/L.", k: "key", why: "Treat below 3 mmol/L.", sec: "manage" },
        { t: "CBC, CRP, electrolytes, creatinine, clotting, platelets", tier: 2, tat: 60, a: "White cells 22; CRP 140; Na 136; platelets 240,000; clotting normal.", k: "key", why: "Severity, SIADH, safe LP.", sec: "invest" },
        { t: "Lumbar puncture (no contraindications)", tier: 2, tat: 60, a: "<b>Cloudy; white cells 1,800 (neutrophils), protein 1.6 g/L, glucose ratio 0.2; organisms on Gram stain.</b>", k: "key", why: "Bacterial picture.", sec: "invest" },
        { t: "Urine culture", tier: 2, tat: 2880, a: "Sterile.", k: "ok", why: "Part of the infant fever work-up.", sec: "invest" },
        { t: "Malaria RDT", tier: 1, tat: 15, a: "Negative.", k: "ok", why: "Mimic in endemic areas.", sec: "invest" },
        { t: "CT head before LP", tier: 3, tat: 120, a: "—", k: "low", why: "Only for focal signs or raised pressure." }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What does the CSF show?", sec: "invest", options: [
        { t: "Bacterial meningitis: neutrophils, high protein, glucose ratio under 0.4", ok: true, why: "Culture will name the organism." },
        { t: "Viral meningitis", ok: false, harm: 20, why: "Viral: lymphocytes, normal glucose." },
        { t: "TB meningitis", ok: false, why: "TB: lymphocytes, weeks of illness." },
        { t: "A normal CSF", ok: false, harm: 20, why: "Over 3 months normal is under 5 cells." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why was her neck not stiff?", sec: "patho", options: [
        { t: "The open fontanelle and sutures let the skull expand, so meningeal signs are often missing under about 18 months", ok: true, why: "The fontanelle bulges instead." },
        { t: "She does not have meningitis", ok: false, harm: 15, why: "The CSF says she does." },
        { t: "Paracetamol hides neck stiffness", ok: false, why: "No." },
        { t: "Pneumococcus never causes neck stiffness", ok: false, why: "No." }
      ] },
      { type: "choose", tag: "Seizure", scene: "<p><b>Hour 3.</b> She has a generalised seizure lasting 6 minutes. IV line in place.</p>", q: "What now?", sec: "manage", heal: 10, options: [
        { t: "Diazepam 0.3 mg/kg (3 mg) IV; check glucose", ok: true, why: "Or 0.5 mg/kg rectally, or buccal midazolam 0.3 mg/kg." },
        { t: "Diazepam 30 mg IV", ok: false, harm: 30, why: "Ten times the dose." },
        { t: "Do an LP now", ok: false, harm: 15, why: "Not within 30 minutes of a seizure or while convulsing." },
        { t: "Wait 30 minutes", ok: false, harm: 20, why: "Treat it." }
      ] },
      { type: "choose", tag: "Duration", q: "Culture grows pneumococcus. How long is treatment?", sec: "manage", options: [
        { t: "10–14 days", ok: true, why: "Pneumococcus." },
        { t: "5–7 days", ok: false, harm: 10, why: "That is meningococcus." },
        { t: "3 days", ok: false, harm: 20, why: "Too short." },
        { t: "12 months", ok: false, why: "That is TB meningitis." }
      ] },
      { type: "choose", tag: "Follow-up", q: "What must happen after she recovers?", sec: "complications", options: [
        { t: "Formal hearing test within 4 weeks, plus development and seizure follow-up", ok: true, why: "Hearing loss is common after pneumococcal meningitis; profound loss needs urgent cochlear implant referral." },
        { t: "Nothing if she looks well", ok: false, harm: 10, why: "Up to a third of survivors have lasting problems." },
        { t: "Hearing test at school age", ok: false, harm: 10, why: "Ossification can make implants impossible: test within 4 weeks." },
        { t: "A repeat LP at 6 months", ok: false, why: "No." }
      ] },
      { type: "choose", tag: "Young infant", scene: "<p><b>A different baby</b>: 6 weeks old, fever, poor feeding, bulging fontanelle.</p>", q: "What antibiotics?", sec: "manage", options: [
        { t: "Cefotaxime 50 mg/kg 6-hourly + ampicillin 50 mg/kg 6-hourly", ok: true, why: "1–3 months: cover Listeria and GBS." },
        { t: "Ceftriaxone alone", ok: false, harm: 15, why: "Misses Listeria; under 3 months add ampicillin." },
        { t: "Oral amoxicillin", ok: false, harm: 25, why: "No." },
        { t: "Ceftriaxone + dexamethasone, as for older infants", ok: false, harm: 10, why: "Dexamethasone is for over 3 months." }
      ] },
      { type: "choose", tag: "Contacts", scene: "<p><b>Another child</b> has meningococcal meningitis. Her 6-year-old brother shares her bed.</p>", q: "What does the brother need?", sec: "manage", options: [
        { t: "Single-dose ciprofloxacin 250 mg (5–11 years), and notify the DPHO/CMO", ok: true, why: "Or rifampicin 10 mg/kg 12-hourly for 2 days." },
        { t: "Nothing unless he gets fever", ok: false, harm: 15, why: "Contact prophylaxis." },
        { t: "Ceftriaxone for 7 days", ok: false, why: "Prophylaxis is a single dose." },
        { t: "Dexamethasone", ok: false, why: "No." }
      ] }
    ],
    debrief: `<ul><li><b>Infants:</b> fever, irritability when handled, bulging fontanelle; the neck is often soft.</li>
      <li><b>Antibiotic first</b>, LP when safe. Over 3 months: ceftriaxone 100 mg/kg (max 4 g) + dexamethasone 0.15 mg/kg 6-hourly × 4 days.</li>
      <li><b>1–3 months:</b> cefotaxime + ampicillin. Neonates: no dexamethasone.</li>
      <li><b>Delay the LP</b> for raised pressure, shock, purpura, seizure in the last 30 minutes, low platelets.</li>
      <li><b>Full maintenance fluids.</b> Hearing test within 4 weeks. Prophylaxis for close contacts of meningococcal disease.</li></ul>`
  });

  /* ===================== 42. Severe falciparum malaria in a child ===================== */
  add({
    id: "malaria-boy", chapter: "malaria-child", chapterTitle: "Malaria — Children",
    title: "Back from the border, too weak to sit", teaser: "A 4-year-old back from India has fever, two fits today, and cannot sit up.", specialty: "Paediatrics", hue: 30, level: 3, diff: 3, band: 3,
    badge: "Ring Spotter", diagnosis: "Severe falciparum malaria (prostration, convulsions, hypoglycaemia, severe anaemia, acidotic breathing)",
    patient: "Boy, 4 years, 14 kg", setting: "District hospital, Sarpang",
    vitals: { Temp: "39.8 °C", Pulse: "156", RR: "48", Weight: "14 kg" }, start: 50, target: 45,
    decay: { grace: 40, every: 10, drop: 6, why: "Treatment of severe malaria was delayed." },
    intro: "<p>A 4-year-old boy came back from visiting relatives in India a week ago. He has had fever for 3 days, <b>had two fits today</b>, and now <b>cannot sit up</b>.</p>",
    stages: [
      { type: "history", q: "Ask his father.", hint: "Each question takes about 1 minute.", items: [
        { t: "Where has he been?", a: "<b>Two weeks in India</b>, near the border.", k: "key", min: 1, why: "Always ask where the child has been.", sec: "glance" },
        { t: "How many fits in 24 hours?", a: "<b>Two today</b>; one yesterday.", k: "key", min: 1, why: "More than 2 in 24 hours is severe malaria.", sec: "presentation" },
        { t: "Can he sit or drink?", a: "<b>Cannot sit unsupported</b>; refuses drinks.", k: "key", min: 1, why: "Prostration is a severe feature.", sec: "presentation" },
        { t: "Urine colour and amount?", a: "Less urine; not dark.", k: "ok", min: 1, why: "Dark urine or oliguria are severe features.", sec: "presentation" },
        { t: "Cough or diarrhoea?", a: "Loose stools twice.", k: "ok", min: 1, why: "May mislead towards gastroenteritis.", sec: "presentation" },
        { t: "Favourite food", a: "Momos.", k: "low", why: "Not relevant." }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Breathing", a: "<b>Deep, fast breathing</b>; chest clear; SpO₂ 95%.", k: "key", min: 1, why: "Acidotic breathing, not pneumonia.", sec: "patho" },
        { t: "Pallor", a: "<b>Very pale.</b>", k: "key", min: 1, why: "Severe anaemia.", sec: "presentation" },
        { t: "Conscious level", a: "Drowsy; localises pain.", k: "key", min: 1, why: "Impaired consciousness.", sec: "presentation" },
        { t: "Spleen", a: "Palpable.", k: "ok", min: 1, why: "Repeated or chronic infection.", sec: "presentation" },
        { t: "Neck and fontanelle", a: "Neck supple.", k: "ok", min: 1, why: "Meningitis cannot be told from cerebral malaria clinically.", sec: "ddx" },
        { t: "Teeth", a: "Normal.", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Choose your tests.", items: [
        { t: "Malaria RDT and thick and thin film", tier: 1, tat: 30, a: "<b>RDT P. falciparum positive; film: many small rings.</b>", img: IMG.pf, k: "key", why: "Within 1 hour.", sec: "invest" },
        { t: "Glucose", tier: 1, tat: 2, a: "<b>45 mg/dL.</b>", k: "key", why: "Under 54 mg/dL in a child under 5 = severe.", sec: "invest" },
        { t: "Hb", tier: 1, tat: 15, a: "<b>5.8 g/dL.</b>", k: "key", why: "Under 7 = severe anaemia (Bhutan).", sec: "invest" },
        { t: "Blood culture", tier: 2, tat: 2880, a: "Pending.", k: "ok", why: "Bacteraemia is common in children with severe malaria.", sec: "invest" },
        { t: "Creatinine, bilirubin, blood gas", tier: 2, tat: 60, a: "Bicarbonate 12; creatinine normal.", k: "ok", why: "Acidosis.", sec: "invest" },
        { t: "G6PD test", tier: 1, tat: 15, a: "Normal.", k: "ok", why: "Before 7-day primaquine (vivax).", sec: "invest" },
        { t: "Wait 24 hours and repeat the film", tier: 1, tat: 120, a: "—", k: "low", why: "He needs treatment now." }
      ] },
      { type: "choose", tag: "Classify", q: "What is this?", sec: "presentation", options: [
        { t: "Severe falciparum malaria", ok: true, why: "Prostration, more than 2 convulsions, hypoglycaemia, Hb under 7, acidotic breathing: any one is enough." },
        { t: "Uncomplicated falciparum malaria: oral AL", ok: false, harm: 30, why: "He has several severe features." },
        { t: "Pneumonia with febrile seizures", ok: false, harm: 20, why: "Deep breathing with a clear chest is acidosis." },
        { t: "Vivax malaria", ok: false, harm: 10, why: "Falciparum on RDT and film." }
      ] },
      { type: "choose", tag: "Glucose", q: "Glucose is 45 mg/dL. What now?", sec: "manage", heal: 10, options: [
        { t: "10% dextrose 2–5 mL/kg (28–70 mL) IV, then glucose-containing maintenance; recheck 4-hourly", ok: true, why: "Hypoglycaemia under 54 mg/dL under 5 years." },
        { t: "50% dextrose 50 mL", ok: false, harm: 20, why: "Not the child regimen." },
        { t: "Recheck in 4 hours", ok: false, harm: 20, why: "Treat now." },
        { t: "Oral sugar water while he is drowsy", ok: false, harm: 10, why: "Only if there is no IV, by NG." }
      ] },
      { type: "choose", tag: "Antimalarial", q: "He weighs 14 kg. Which treatment?", sec: "manage", heal: 20, options: [
        { t: "Artesunate 3 mg/kg (42 mg) IV or IM at 0, 12 and 24 hours, then daily; then a full AL course", ok: true, why: "3.0 mg/kg under 20 kg." },
        { t: "Artesunate 2.4 mg/kg", ok: false, harm: 10, why: "That is for 20 kg or more." },
        { t: "Oral artemether–lumefantrine only", ok: false, harm: 25, why: "Severe malaria needs injections first." },
        { t: "Chloroquine", ok: false, harm: 25, why: "For vivax." }
      ] },
      { type: "choose", tag: "Blood", q: "Hb 5.8 with deep breathing. What blood?", sec: "manage", heal: 10, options: [
        { t: "Screened packed cells 10 mL/kg (140 mL) or whole blood 20 mL/kg (280 mL)", ok: true, why: "Hb under 7 with distress, or under 5." },
        { t: "No transfusion: iron syrup", ok: false, harm: 20, why: "Severe anaemia kills young children." },
        { t: "Packed cells 40 mL/kg", ok: false, harm: 20, why: "Overload." },
        { t: "Platelets", ok: false, why: "Not indicated." }
      ] },
      { type: "choose", tag: "Fluids", q: "He is not in shock. What fluid plan?", sec: "manage", options: [
        { t: "Maintenance only; no boluses", ok: true, why: "FEAST: boluses harmed febrile children without shock." },
        { t: "20 mL/kg bolus to treat the acidosis", ok: false, harm: 20, why: "Avoid boluses without shock." },
        { t: "Double maintenance", ok: false, harm: 15, why: "Overload." },
        { t: "No fluids at all", ok: false, harm: 10, why: "Maintenance with glucose." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why is his breathing deep?", sec: "patho", options: [
        { t: "Metabolic acidosis from anaemia and sequestration: treat malaria, give glucose and blood", ok: true, why: "Respiratory distress in malaria is usually acidotic." },
        { t: "Pneumonia", ok: false, why: "The chest is clear." },
        { t: "Anxiety", ok: false, why: "No." },
        { t: "Fluid overload", ok: false, why: "No." }
      ] },
      { type: "choose", tag: "Extra cover", q: "Should he also get an antibiotic?", sec: "manage", options: [
        { t: "Yes: ceftriaxone, since bacterial infection cannot be excluded in a drowsy child", ok: true, why: "Especially in coma or shock." },
        { t: "Never with malaria", ok: false, harm: 15, why: "Bacteraemia is common." },
        { t: "Only after the culture is positive", ok: false, harm: 10, why: "Cover now." },
        { t: "Oral amoxicillin", ok: false, why: "He is drowsy." }
      ] },
      { type: "choose", tag: "Programme", multi: true, q: "Programme actions? Select all that apply.", sec: "manage", options: [
        { t: "Notify VDCP", ok: true, why: "Programme requirement." },
        { t: "Directly observed doses", ok: true, why: "DOT for every dose." },
        { t: "Follow-up smears (Pf day 0, 1, 2, 28)", ok: true, why: "Programme schedule." },
        { t: "Dried blood spot to RCDC", ok: true, why: "Programme requirement." },
        { t: "Discharge after the first injection", ok: false, why: "Admit; at least 24 hours of injections." }
      ] }
    ],
    debrief: `<ul><li><b>Ask where the child has been;</b> test every unexplained fever from a malaria area.</li>
      <li><b>Severe malaria:</b> prostration, more than 2 fits in 24 h, coma, deep breathing, Hb under 7, glucose under 54 mg/dL (under 5 years), jaundice, shock.</li>
      <li><b>Artesunate</b> 3 mg/kg (under 20 kg) or 2.4 mg/kg (20 kg or more) at 0, 12, 24 h, then daily; then a full AL course.</li>
      <li><b>Glucose</b> 10% 2–5 mL/kg; <b>blood</b> 10 mL/kg packed cells; <b>maintenance fluids only</b>; ceftriaxone if sepsis possible.</li>
      <li>Admit 3 days, DOT, follow-up smears, notify VDCP.</li></ul>`
  });

  /* ===================== 43. Secondary pneumothorax turning to tension ===================== */
  add({
    id: "ptx-copd", chapter: "pneumothorax-adult", chapterTitle: "Pneumothorax — adults",
    title: "A thin rim of air", teaser: "A 63-year-old with old TB and COPD is suddenly breathless. The X-ray rim is small; he is not.", specialty: "Respiratory", hue: 195, level: 2, diff: 4, band: 4,
    badge: "Needle Ready", diagnosis: "Secondary spontaneous pneumothorax (COPD, old TB) progressing to tension",
    patient: "Man, 63 years, smoker, old TB and COPD", setting: "Regional referral hospital, Mongar",
    vitals: { SpO2: "86%", Pulse: "112", BP: "128/80", RR: "30" }, start: 55, target: 35,
    decay: { grace: 30, every: 10, drop: 6, why: "A high-risk pneumothorax went undrained." },
    intro: "<p>A 63-year-old man with old TB and COPD felt a sudden sharp pain in his left chest an hour ago and is now <b>breathless at rest</b>.</p>",
    stages: [
      { type: "exam", q: "Examine him.", items: [
        { t: "Left chest", a: "<b>Reduced movement, hyper-resonant, quiet breath sounds.</b>", k: "key", why: "Pneumothorax signs.", sec: "presentation" },
        { t: "Trachea and neck veins", a: "Central; neck veins not raised.", k: "key", why: "No tension (yet).", sec: "presentation" },
        { t: "Saturation, BP, pulse", a: "<b>SpO₂ 86%</b>, BP 128/80, pulse 112.", k: "key", why: "Significant hypoxia = high-risk.", sec: "staging" },
        { t: "Calves", a: "Normal.", k: "ok", why: "PE is a mimic.", sec: "ddx" },
        { t: "Fingers", a: "Nicotine-stained.", k: "low", why: "Already known." }
      ] },
      { type: "tests", q: "Choose your tests.", items: [
        { t: "Erect PA chest X-ray", tier: 1, tat: 20, a: "<b>Left pleural line, 1.5 cm rim at the hilum; no lung markings beyond it.</b>", img: IMG.ptx, k: "key", why: "Visceral pleural line with no markings beyond.", sec: "invest" },
        { t: "Blood gas", tier: 2, tat: 15, a: "PaCO₂ raised.", k: "key", why: "SSP or low saturation; care with oxygen and opioids.", sec: "invest" },
        { t: "ECG", tier: 1, tat: 5, a: "Sinus tachycardia.", k: "ok", why: "ACS is a mimic.", sec: "ddx" },
        { t: "CT chest", tier: 3, tat: 120, a: "—", k: "low", why: "Only if the film is unclear or bullae could mimic air." }
      ] },
      { type: "choose", tag: "Risk group", q: "How do you classify him?", sec: "staging", options: [
        { t: "High-risk secondary pneumothorax: chest drain and admission", ok: true, why: "Underlying lung disease, age 50 or over with smoking, significant hypoxia." },
        { t: "Small pneumothorax: send home", ok: false, harm: 30, why: "Size matters less than reserve." },
        { t: "Conservative care whatever the size", ok: false, harm: 20, why: "That is for minimally symptomatic primary pneumothorax." },
        { t: "Tension pneumothorax", ok: false, why: "Not yet: BP normal, trachea central." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why is a 1.5 cm rim so dangerous for him?", sec: "patho", options: [
        { t: "With no lung reserve, even a small pneumothorax causes hypoxia", ok: true, why: "Reserve matters more than size." },
        { t: "Small ones always become tension", ok: false, why: "No." },
        { t: "The rim is measured wrongly", ok: false, why: "No." },
        { t: "It isn't dangerous", ok: false, harm: 15, why: "SpO₂ 86%." }
      ] },
      { type: "choose", tag: "Tension", scene: "<p><b>While the drain set is being opened</b>, he becomes agitated and grey. BP 78/50, trachea pushed to the right, neck veins full, SpO₂ 74%.</p>", vitals: { BP: "78/50", SpO2: "74%" }, q: "What now?", sec: "manage", heal: 25, options: [
        { t: "Needle decompression on the left now, no X-ray (4th–5th space just in front of the mid-axillary line, or 2nd space mid-clavicular line), then a chest drain", ok: true, why: "Tension is a clinical diagnosis." },
        { t: "Repeat chest X-ray first", ok: false, harm: 30, why: "No X-ray first." },
        { t: "Needle on the right, where the trachea points", ok: false, harm: 30, why: "Decompress the affected side." },
        { t: "Fluid bolus and wait", ok: false, harm: 25, why: "Relieve the tension." }
      ] },
      { type: "choose", tag: "Drain", q: "The drain is in. How do you manage it?", sec: "manage", options: [
        { t: "Small-bore drain to an underwater seal; never clamp a drain that is still bubbling", ok: true, why: "Suction has no proven benefit for air leak." },
        { t: "Clamp it overnight while bubbling", ok: false, harm: 25, why: "Can bring back tension." },
        { t: "Put it on high suction routinely", ok: false, why: "No proven benefit." },
        { t: "Remove it once he feels better", ok: false, harm: 10, why: "Only when the leak stops and the lung is up." }
      ] },
      { type: "choose", tag: "Pain", q: "He has pleuritic pain and a raised CO₂. What analgesia?", sec: "drugs", options: [
        { t: "Paracetamol 1 g 6-hourly; morphine only titrated with care", ok: true, why: "Care with morphine in SSP with hypercapnia." },
        { t: "Morphine 15 mg IM 4-hourly", ok: false, harm: 20, why: "Hypercapnia." },
        { t: "No analgesia", ok: false, harm: 5, why: "Pain stops him breathing deeply." },
        { t: "Diazepam", ok: false, harm: 15, why: "No." }
      ] },
      { type: "choose", tag: "Day 7", scene: "<p><b>Day 7.</b> The drain is still bubbling; the lung is not fully up.</p>", q: "What now?", sec: "manage", options: [
        { t: "Seek surgical advice; blood patch or endobronchial valves if surgery is not possible", ok: true, why: "Air leak beyond 5–7 days." },
        { t: "Pull the drain", ok: false, harm: 20, why: "The leak continues." },
        { t: "Clamp and see", ok: false, harm: 25, why: "Never clamp a bubbling drain." },
        { t: "Keep waiting for a month", ok: false, harm: 10, why: "Get surgical advice now." }
      ] },
      { type: "choose", tag: "Recurrence", q: "He decompensated badly. What about the next one?", sec: "manage", options: [
        { t: "Chemical pleurodesis can be considered even after this first episode", ok: true, why: "For someone such as severe COPD who decompensated badly." },
        { t: "Nothing: recurrence is rare", ok: false, why: "About 1 in 5 recur." },
        { t: "Lifelong drain", ok: false, harm: 10, why: "No." },
        { t: "Start inhaled steroids to prevent it", ok: false, why: "No." }
      ] },
      { type: "choose", tag: "A different patient", scene: "<p><b>A different patient</b>: a tall 22-year-old student, mild pain, SpO₂ 97%, 3 cm rim, no lung disease. He can come back at once if worse.</p>", q: "Best plan?", sec: "manage", options: [
        { t: "Conservative care, regardless of size", ok: true, why: "Primary, minimal symptoms; 94% re-expand by 8 weeks." },
        { t: "Chest drain because the rim is over 2 cm", ok: false, harm: 10, why: "BTS 2023 moved away from size-based decisions." },
        { t: "Needle decompression", ok: false, harm: 20, why: "No tension." },
        { t: "Pleurodesis now", ok: false, why: "Not for a first primary episode." }
      ] }
    ],
    debrief: `<ul><li><b>Reserve, not size:</b> high-risk = compromise, hypoxia, bilateral, lung disease, 50 or over and smoker, haemopneumothorax → chest drain and admit.</li>
      <li><b>Tension</b> (low BP, deviated trachea, falling saturation): decompress the affected side without X-ray, then drain.</li>
      <li><b>Never clamp</b> a bubbling drain; air leak beyond 5–7 days → surgical advice.</li>
      <li><b>Primary, minimal symptoms:</b> conservative whatever the size.</li>
      <li>Careful opioids in hypercapnia; consider pleurodesis after a bad first secondary episode.</li></ul>`
  });

  /* ===================== 44. Pertussis in a young infant ===================== */
  add({
    id: "pertussis-baby", chapter: "pertussis", chapterTitle: "Pertussis (Whooping Cough)",
    title: "Blue during feeds", teaser: "A 3-month-old has blue spells while coughing. Her older brother has coughed for three weeks.", specialty: "Paediatrics", hue: 175, level: 2, diff: 3, band: 3,
    badge: "Whoop Hunter", diagnosis: "Pertussis in a young infant with apnoea and cyanosis",
    patient: "Girl, 3 months, 5 kg", setting: "District hospital, Trongsa",
    vitals: { SpO2: "93%", RR: "44", Weight: "5 kg" }, start: 60, target: 15,
    decay: { grace: 12, every: 10, drop: 5, why: "Apnoeas went unmonitored." },
    intro: "<p>A 3-month-old has a runny nose and coughing spells. <b>Twice she went blue during a feed.</b> She has had one vaccine dose.</p>",
    stages: [
      { type: "history", q: "Ask her mother.", items: [
        { t: "Anyone at home coughing?", a: "<b>Her 12-year-old brother: 3 weeks of coughing fits, vomits after them.</b>", k: "key", why: "Older children with a long cough give it to babies.", sec: "overview" },
        { t: "What happens in a spell?", a: "<b>She stops breathing and goes blue</b>; no whoop.", k: "key", why: "Babies under 6 months may never whoop: apnoea and cyanosis are the signs.", sec: "presentation" },
        { t: "Vaccines?", a: "<b>One pentavalent dose</b> at 6 weeks; the second is overdue.", k: "key", why: "Young infants die before their DTP doses work.", sec: "overview" },
        { t: "Feeding?", a: "Feeds poorly; gags.", k: "ok", why: "Admission criterion.", sec: "staging" },
        { t: "Fever?", a: "No.", k: "ok", why: "Little or no fever.", sec: "presentation" },
        { t: "Siblings' school grades", a: "Good.", k: "low", why: "Not relevant." }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is it?", sec: "glance", options: [
        { t: "Pertussis until proven otherwise", ok: true, why: "Apnoea with any cough in an infant counts as suspected pertussis." },
        { t: "Bronchiolitis", ok: false, harm: 10, why: "Wheeze, crackles, steady fast breathing, no paroxysms." },
        { t: "A common cold", ok: false, harm: 20, why: "Blue spells are never a cold." },
        { t: "Reflux", ok: false, harm: 15, why: "The contact history says pertussis." }
      ] },
      { type: "choose", tag: "Where", q: "Where should she be cared for?", sec: "staging", heal: 10, options: [
        { t: "Admit, with pulse oximetry and apnoea monitoring", ok: true, why: "Every infant under 6 months, and any apnoea or cyanosis." },
        { t: "Home with review in 2 days", ok: false, harm: 30, why: "Apnoea kills young infants." },
        { t: "Home with cough syrup", ok: false, harm: 30, why: "No." },
        { t: "Admit only if the test is positive", ok: false, harm: 20, why: "Do not wait for tests." }
      ] },
      { type: "choose", tag: "Antibiotic", q: "She weighs 5 kg. Which antibiotic?", sec: "manage", heal: 10, options: [
        { t: "Azithromycin 10 mg/kg (50 mg) once daily for 5 days", ok: true, why: "First choice at 1–5 months." },
        { t: "Co-trimoxazole for 14 days", ok: false, why: "Allowed from 2 months only when a macrolide cannot be used." },
        { t: "Amoxicillin", ok: false, harm: 10, why: "Not a pertussis regimen." },
        { t: "Azithromycin 500 mg", ok: false, harm: 25, why: "Adult dose." }
      ] },
      { type: "choose", tag: "Supply", q: "NEML 2025 has no oral azithromycin. What do you do?", sec: "manage", options: [
        { t: "Ask the hospital pharmacy or VPDP for azithromycin suspension, or give IV azithromycin as an inpatient", ok: true, why: "The guide's local adaptation." },
        { t: "Give nothing", ok: false, harm: 15, why: "Treat." },
        { t: "Crush an adult 500 mg tablet and give it all", ok: false, harm: 25, why: "Ten times the dose." },
        { t: "Erythromycin syrup", ok: false, why: "Not on NEML, and erythromycin is not preferred in young infants." }
      ] },
      { type: "choose", tag: "Supportive care", multi: true, q: "Select the right supportive care.", sec: "manage", options: [
        { t: "Oxygen for hypoxia; gentle suction", ok: true, why: "Supportive." },
        { t: "Small frequent or NG feeds", ok: true, why: "Feeding trouble." },
        { t: "A calm, quiet room", ok: true, why: "Handling triggers paroxysms." },
        { t: "Cough syrup and salbutamol", ok: false, harm: 10, why: "No cough medicines, steroids or salbutamol." },
        { t: "Steroids", ok: false, harm: 10, why: "Not effective." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why does the cough go on after the bacteria are gone?", sec: "patho", options: [
        { t: "Toxins damaged the ciliated airway lining, which takes weeks to heal", ok: true, why: "Antibiotics shorten infectiousness, not an established cough." },
        { t: "The antibiotic failed", ok: false, why: "No." },
        { t: "Asthma", ok: false, why: "No." },
        { t: "She is reinfected daily", ok: false, why: "No." }
      ] },
      { type: "choose", tag: "Tests", q: "What about tests?", sec: "invest", options: [
        { t: "Start treatment now; send blood to RCDC and a CBC (high lymphocytes support it)", ok: true, why: "Do not wait for any test." },
        { t: "Wait for the result before treating", ok: false, harm: 20, why: "Never wait." },
        { t: "Chest CT", ok: false, why: "Chest X-ray only if pneumonia is suspected." },
        { t: "Lumbar puncture", ok: false, why: "Not indicated." }
      ] },
      { type: "choose", tag: "Household", q: "What about her brother and the family?", sec: "manage", options: [
        { t: "Same antibiotic course for every household member by age and weight; notify NEWARS today; check everyone's vaccines", ok: true, why: "Same regimens for treatment and prophylaxis." },
        { t: "Only the brother, because he coughs", ok: false, harm: 10, why: "All household contacts." },
        { t: "No one: his cough is nearly over", ok: false, harm: 15, why: "He is the source." },
        { t: "Vaccinate the brother only", ok: false, why: "Antibiotic too." }
      ] },
      { type: "choose", tag: "School", q: "When can the brother go back to school?", sec: "manage", options: [
        { t: "After 5 days of antibiotics", ok: true, why: "Droplet precautions until 5 days are done." },
        { t: "Tomorrow", ok: false, harm: 10, why: "Still infectious." },
        { t: "When the cough stops", ok: false, why: "The cough can last weeks after he is no longer infectious." },
        { t: "After 6 weeks", ok: false, why: "5 days." }
      ] },
      { type: "choose", tag: "Newborn", scene: "<p><b>A different baby</b>, 2 weeks old, is a household contact.</p>", q: "Which antibiotic is safe?", sec: "drugs", options: [
        { t: "Azithromycin 10 mg/kg once daily for 5 days", ok: true, why: "The only safe choice under 1 month." },
        { t: "Co-trimoxazole", ok: false, harm: 20, why: "Contraindicated under 2 months." },
        { t: "Erythromycin as first choice", ok: false, harm: 10, why: "Pyloric stenosis risk." },
        { t: "Clarithromycin", ok: false, why: "Not recommended under 1 month." }
      ] }
    ],
    debrief: `<ul><li><b>Young babies may not whoop:</b> apnoea, cyanosis and feeding trouble with any cough = suspected pertussis.</li>
      <li><b>Admit</b> every infant under 6 months; apnoea monitoring, oxygen, careful feeds; no cough medicines, steroids or salbutamol.</li>
      <li><b>Azithromycin</b> 10 mg/kg daily × 5 days (the only safe choice under 1 month). No co-trimoxazole under 2 months.</li>
      <li><b>Household:</b> same course for all; notify NEWARS; isolate 5 days; complete DTP vaccines.</li></ul>`
  });
})();
