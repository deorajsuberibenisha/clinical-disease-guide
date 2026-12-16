/* Clinical Quest cases, set 3 (16 Dec 2026): severe falciparum malaria, enteric fever with perforation, meningococcal meningitis, acute ischaemic stroke.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {
    rings: { src: "images/pf-rings.jpg", cap: "Thin film: P. falciparum ring forms", by: "Lukas.S / Wikimedia Commons", lic: "Public domain", page: "https://commons.wikimedia.org/wiki/File:Plasmodium_falciparum_02.jpg" },
    rose: { src: "images/typhoid-rose-spots.jpg", cap: "Rose spots on the abdomen", by: "CDC Public Health Image Library (PHIL 2215)", lic: "Public domain", page: "https://commons.wikimedia.org/wiki/File:Salmonella_typhi_typhoid_fever_PHIL_2215_lores.jpg" },
    widal: { src: "images/widal-slide.jpg", cap: "Widal slide test", by: "Sujith", lic: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Widal_Test_Slide.jpg" },
    ileum: { src: "images/typhoid-ileum-ulcer.jpg", cap: "Typhoid ulceration with perforation of the ileum (historical drawing)", by: "Thomas Godart (Wellcome Collection)", lic: "CC BY 4.0", page: "https://commons.wikimedia.org/wiki/File:Typhoid_ulceration_of_the_lower_portion_of_the_ileum_Wellcome_L0061611.jpg" },
    freeair: { src: "images/ugib-free-air.jpg", cap: "Erect chest X-ray", by: "Cerevisae", lic: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Chest_X-ray_showing_presence_of_free_air_under_left_diaphragm.png" },
    menrash: { src: "images/meningococcal-rash.jpg", cap: "The spots on his legs", by: "A. I. Hlei, A. V. Shkurba", lic: "Public domain", page: "https://commons.wikimedia.org/wiki/File:%D0%A2%D0%B8%D0%BF%D0%BE%D0%B2%D0%B8%D0%B9_%D0%B2%D0%B8%D1%81%D0%B8%D0%BF_%D0%BD%D0%B0_%D0%BA%D0%B8%D1%81%D1%82%D1%96_%D0%BF%D1%80%D0%B8_%D0%BC%D0%B5%D0%BD%D1%96%D0%BD%D0%B3%D0%BE%D0%BA%D0%BE%D0%BA%D1%86%D0%B5%D0%BC%D1%96%D1%97.jpg" },
    kernig: { src: "images/kernig-sign.jpg", cap: "Kernig's sign (historical photograph)", by: "R. G. Wiener, Harlem Hospital", lic: "Public domain", page: "https://commons.wikimedia.org/wiki/File:Kernig%27s_sign_cerebrospinal_meningitis.jpg" },
    gram: { src: "images/nmen-csf-gram.jpg", cap: "CSF Gram stain", by: "Microman12345", lic: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Neisseria_meningitidis_CSF_Gram_1000.jpg" },
    hsv: { src: "images/hsv-encephalitis-mri.jpg", cap: "Her MRI", by: "Laughlin Dawes", lic: "CC BY 3.0", page: "https://commons.wikimedia.org/wiki/File:Hsv_encephalitis.jpg" },
    fast: { src: "images/stroke-fast.svg", cap: "Act FAST (public education graphic)", by: "US Centers for Disease Control and Prevention", lic: "Public domain", page: "https://commons.wikimedia.org/wiki/File:Act_FAST.svg" },
    densemca: { src: "images/stroke-dense-mca.jpg", cap: "Non-contrast CT brain", by: "Cerevisae", lic: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Right_dense_MCA_sign_as_seen_on_CT_brain.jpg" },
    af: { src: "images/stroke-af-ecg.jpg", cap: "Her ECG", by: "Ewingdo", lic: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:ECG_Atrial_Fibrillation_90_bpm.jpg" },
    ich: { src: "images/stroke-ich.jpg", cap: "His CT brain", by: "Glitzy queen00 (English Wikipedia)", lic: "Public domain", page: "https://commons.wikimedia.org/wiki/File:Intracerebral_hemorrage_(CT_scan).jpg" }
  };

  /* ===================== 9. Severe falciparum malaria ===================== */
  add({
    id: "malaria-severe", chapter: "malaria-adult", chapterTitle: "Malaria — Adults",
    title: "Fever after Assam", teaser: "A worker back from a building site has fever, dark urine, and now he will not wake properly.", specialty: "Infection", hue: 95, level: 2, diff: 3, band: 3,
    badge: "Parasite Hunter", diagnosis: "Severe imported P. falciparum malaria (impaired consciousness, hypoglycaemia, acute kidney injury)",
    patient: "Man, 34 years, construction worker", setting: "District hospital, Sarpang",
    vitals: { Temp: "39.4 °C", Pulse: "120", BP: "108/70", Weight: "60 kg" }, start: 55, target: 95,
    decay: { grace: 90, every: 15, drop: 5, why: "Severe falciparum malaria progressed while artesunate was delayed." },
    intro: "<p>A 34-year-old construction worker is carried in by his co-workers. He has had <b>fever for five days</b>. Since this morning he has been confused and hard to wake.</p>",
    stages: [
      { type: "history", q: "Take a history from his co-workers.", items: [
        { t: "Has he travelled recently?", a: "He came back <b>two weeks ago from a building site in Assam</b>.", k: "key", why: "Most cases in Bhutan are now imported, mainly from India. Always ask about travel.", sec: "overview" },
        { t: "What is the fever like?", a: "Fever with <b>chills and shaking</b> for five days, with headache and vomiting.", k: "key", why: "The classic tertian pattern is often absent early in falciparum.", sec: "presentation" },
        { t: "Any fits?", a: "He <b>had a fit</b> an hour ago.", k: "key", why: "Convulsions and impaired consciousness are severe features.", sec: "presentation" },
        { t: "What colour is his urine?", a: "<b>Dark, like cola</b>, and not much of it.", k: "key", why: "Dark (\"coffee-coloured\") urine and kidney injury are severe features.", sec: "presentation" },
        { t: "Has he taken any treatment?", a: "Only paracetamol from a shop.", k: "ok", why: "Records what he has already taken; no antimalarial so far.", sec: "manage" },
        { t: "Any rash, or any wound or scab on the skin?", a: "None noticed.", k: "ok", why: "Looks for dengue and the eschar of scrub typhus.", sec: "ddx" },
        { t: "Has he had malaria before?", a: "Not that they know.", k: "ok", why: "Non-immune people (all Bhutanese now) can turn severe quickly.", sec: "overview" },
        { t: "Does he smoke?", a: "Yes, a few cigarettes a day.", k: "low", why: "Not relevant to the next hour." }
      ] },
      { type: "exam", q: "Examine him.", items: [
        { t: "Level of consciousness (GCS)", a: "<b>GCS 10</b>: opens eyes to voice, confused words, localises pain.", k: "key", why: "Impaired consciousness (GCS under 11) is a severe feature.", sec: "presentation" },
        { t: "Pallor and jaundice", a: "Pale, with <b>yellow eyes</b>.", k: "key", why: "Anaemia from haemolysis; jaundice is a possible severe feature.", sec: "presentation" },
        { t: "Breathing and oxygen saturation", a: "RR 24, SpO₂ 95% on air, chest clear.", k: "key", why: "Respiratory distress and pulmonary oedema (SpO₂ under 92%) are severe features; fluids must be cautious.", sec: "manage" },
        { t: "Neck stiffness", a: "No neck stiffness.", k: "key", why: "Meningitis is on the differential. In cerebral malaria the CSF is normal.", sec: "ddx" },
        { t: "Abdomen", a: "Spleen tip just palpable; liver edge tender.", k: "ok", why: "Splenomegaly is common.", sec: "presentation" },
        { t: "Skin for eschar or rash", a: "No eschar, no rash.", k: "ok", why: "Scrub typhus and dengue are the main mimics.", sec: "ddx" },
        { t: "Fundoscopy", a: "Difficult in a restless patient.", k: "low", why: "Will not change the next hour." }
      ] },
      { type: "tests", q: "Choose your investigations.", items: [
        { t: "Malaria RDT", tier: 1, tat: 15, a: "<b>Positive for P. falciparum</b> (HRP2 line).", k: "key", why: "Rapid diagnosis in emergencies. Every RDT-positive also gets microscopy.", sec: "invest" },
        { t: "Thick and thin blood film", tier: 2, tat: 60, a: "<b>Ring forms of P. falciparum, 6% parasitaemia</b>.", img: IMG.rings, k: "key", why: "Species and density, and the baseline for follow-up smears.", sec: "invest" },
        { t: "Bedside glucose", tier: 1, tat: 2, a: "<b>36 mg/dL</b>.", k: "key", why: "Hypoglycaemia (under 40 mg/dL) is a severe feature and can itself cause coma and fits.", sec: "invest" },
        { t: "CBC", tier: 1, tat: 30, a: "Hb 8.4 g/dL, platelets 40,000.", k: "key", why: "Severe anaemia is Hb under 7. Low platelets are common and do not alone mean severe.", sec: "invest" },
        { t: "Creatinine, bilirubin, electrolytes", tier: 2, tat: 60, a: "<b>Creatinine 3.4 mg/dL</b>, bilirubin 4.2 mg/dL.", k: "key", why: "Kidney injury (creatinine over 3 mg/dL) is a severe feature.", sec: "invest" },
        { t: "Blood gas and lactate", tier: 2, tat: 15, a: "Bicarbonate 17 mmol/L, lactate 3.", k: "ok", why: "Acidosis (bicarbonate under 15, lactate 5 or more) would be another severe feature.", sec: "invest" },
        { t: "Blood culture", tier: 2, tat: 2880, a: "No growth at 48 hours.", k: "ok", why: "A positive malaria test does not exclude bacteraemia in severe illness.", sec: "ddx" },
        { t: "Dengue NS1", tier: 1, tat: 20, a: "Negative.", k: "ok", why: "Same season, common mimic.", sec: "ddx" },
        { t: "CT head", tier: 3, tat: 120, a: "Normal.", k: "low", why: "Does not change management here, and the transfer delays artesunate." },
        { t: "Widal test", tier: 1, tat: 60, a: "O 1:80.", k: "low", why: "Not useful in this patient; the diagnosis is already made." }
      ] },
      { type: "choose", tag: "Differential diagnosis", multi: true, q: "Before the film is back, which conditions belong on the differential for fever with confusion in this man? Select all that apply.", sec: "ddx", options: [
        { t: "Cerebral (severe) falciparum malaria", ok: true, why: "Travel to an endemic area, fever, coma." },
        { t: "Bacterial meningitis or encephalitis", ok: true, why: "Neck stiffness and CSF changes favour it; in cerebral malaria the CSF is normal." },
        { t: "Scrub typhus", ok: true, why: "Look for an eschar; treat with doxycycline." },
        { t: "Leptospirosis", ok: true, why: "Jaundice with kidney injury is typical." },
        { t: "Migraine", ok: false, why: "Does not cause fever, jaundice and coma." },
        { t: "Acute appendicitis", ok: false, why: "Nothing in the story or examination points to it." }
      ] },
      { type: "choose", tag: "Severity", multi: true, q: "Which of his findings make this severe malaria? Select all that apply.", sec: "presentation", options: [
        { t: "GCS 10", ok: true, why: "Impaired consciousness (GCS under 11)." },
        { t: "Glucose 36 mg/dL", ok: true, why: "Hypoglycaemia (under 40 mg/dL)." },
        { t: "Creatinine 3.4 mg/dL with dark urine", ok: true, why: "Acute kidney injury (creatinine over 3 mg/dL)." },
        { t: "Platelets 40,000", ok: false, why: "Thrombocytopenia is common in both species and does not alone mean severe." },
        { t: "Hb 8.4 g/dL", ok: false, why: "Severe anaemia is Hb under 7 g/dL." },
        { t: "Palpable spleen", ok: false, why: "Common, but not a severity criterion." }
      ] },
      { type: "choose", tag: "First minutes", q: "Glucose is 36 mg/dL. What comes first?", sec: "manage", heal: 8, options: [
        { t: "Correct the hypoglycaemia with IV dextrose now, then a glucose-containing infusion, and recheck glucose 4-hourly", ok: true, why: "Low glucose can cause coma and fits on its own. Quinine and pregnancy raise the risk further." },
        { t: "Wait for the film result before giving anything", ok: false, harm: 20, why: "Hypoglycaemia is treated now; the RDT already confirms falciparum." },
        { t: "Insulin, because he is stressed", ok: false, harm: 30, why: "His glucose is dangerously low." },
        { t: "Mannitol for brain swelling", ok: false, harm: 15, why: "No steroids, mannitol or heparin in cerebral malaria." }
      ] },
      { type: "choose", tag: "Antimalarial", q: "Which antimalarial do you give?", sec: "manage", heal: 15, options: [
        { t: "Artesunate 2.4 mg/kg IV at 0, 12 and 24 hours, then every 24 hours", ok: true, why: "Artesunate lowers mortality by about a third compared with quinine (SEAQUAMAT). Give it for at least 24 hours, then a full AL course." },
        { t: "Oral artemether–lumefantrine now", ok: false, harm: 25, why: "Oral treatment is for uncomplicated malaria. He has GCS 10 and severe features." },
        { t: "Chloroquine", ok: false, harm: 30, why: "Chloroquine is for P. vivax, not falciparum." },
        { t: "Quinine as first choice", ok: false, why: "Quinine is the fallback only if artesunate is unavailable; it causes hypoglycaemia and hypotension." }
      ] },
      { type: "choose", tag: "Calculation", q: "He weighs 60 kg. What is each artesunate dose?", sec: "manage", options: [
        { t: "144 mg", ok: true, why: "2.4 mg/kg × 60 kg = 144 mg." },
        { t: "240 mg", ok: false, harm: 10, why: "That is 4 mg/kg: too much." },
        { t: "72 mg", ok: false, harm: 10, why: "That is 1.2 mg/kg: half the dose." },
        { t: "192 mg", ok: false, harm: 10, why: "3.2 mg/kg is the IM artemether loading dose, not artesunate." }
      ] },
      { type: "choose", tag: "Preparation", q: "How is IV artesunate prepared?", sec: "manage", options: [
        { t: "Reconstitute the powder with 1 mL of 5% bicarbonate, dilute with 5 mL saline or D5, give as a slow IV bolus at 3–4 mL/min; prepare fresh each time", ok: true, why: "The Bhutan 2024 protocol. For IM use, dilute with 2 mL instead." },
        { t: "Dissolve in water and give over 24 hours as an infusion", ok: false, why: "It is given as a slow bolus, prepared fresh." },
        { t: "Prepare a day's doses in advance and refrigerate", ok: false, why: "Prepare fresh each time." },
        { t: "Give the powder orally", ok: false, harm: 10, why: "He cannot swallow safely, and IV is required in severe malaria." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "His parasitaemia is 6%. Why is he so sick?", sec: "patho", options: [
        { t: "Falciparum-infected red cells stick to small-vessel walls (sequestration) in the brain and kidneys, so the film underestimates the total load", ok: true, why: "Sequestration causes coma, acidosis and kidney injury." },
        { t: "Hypnozoites in the liver release toxins", ok: false, why: "Hypnozoites belong to P. vivax and cause relapses, not coma." },
        { t: "The parasites infect only old red cells", ok: false, why: "Falciparum infects red cells of all ages." },
        { t: "He is allergic to the parasite", ok: false, why: "Not the mechanism." }
      ] },
      { type: "choose", tag: "Supportive care", multi: true, q: "Which supportive measures are right? Select all that apply.", sec: "manage", options: [
        { t: "Recovery position and airway protection", ok: true, why: "He is unconscious." },
        { t: "Cautious IV fluids, reassessed often", ok: true, why: "Pulmonary oedema develops easily." },
        { t: "Urinary catheter and fluid balance", ok: true, why: "He is oliguric with kidney injury." },
        { t: "Vital signs and glucose every 2–4 hours", ok: true, why: "Hypoglycaemia recurs." },
        { t: "Dexamethasone for cerebral malaria", ok: false, harm: 15, why: "No steroids in cerebral malaria." },
        { t: "Heparin for the low platelets", ok: false, harm: 20, why: "No heparin. Treat bleeding with fresh blood products and vitamin K." },
        { t: "Fast fluid boluses of several litres", ok: false, harm: 15, why: "Fluid overload causes pulmonary oedema." }
      ] },
      { type: "choose", tag: "Complication", scene: "<p><b>Two hours later</b> he has another generalised fit.</p>", q: "What do you do?", sec: "manage", heal: 5, options: [
        { t: "IV or rectal diazepam (or lorazepam or midazolam), and check his glucose", ok: true, why: "Treat the fit and exclude recurrent hypoglycaemia." },
        { t: "Give a loading dose of quinine", ok: false, harm: 15, why: "He is already on artesunate; quinine adds hypoglycaemia risk." },
        { t: "Stop the artesunate", ok: false, harm: 25, why: "The fit is part of severe malaria; treatment must continue." },
        { t: "Mannitol", ok: false, harm: 10, why: "Not used in cerebral malaria." }
      ] },
      { type: "choose", tag: "Switching", scene: "<p><b>Day 2.</b> He is awake, eating and passing more urine. He has had three artesunate doses.</p>", vitals: { Temp: "37.8 °C", Pulse: "92" }, q: "What next?", sec: "manage", options: [
        { t: "Complete a full 3-day course of oral artemether–lumefantrine with fatty food or milk", ok: true, why: "Parenteral treatment for at least 24 hours, then a full AL course." },
        { t: "Stop: he is better and the smear is clearing", ok: false, harm: 20, why: "Stopping early risks recrudescence." },
        { t: "Switch to chloroquine", ok: false, harm: 15, why: "Chloroquine does not treat falciparum." },
        { t: "Primaquine for 7 days as the only treatment", ok: false, harm: 15, why: "Primaquine does not cure blood-stage falciparum." }
      ] },
      { type: "choose", tag: "Programme", multi: true, q: "Bhutan is in the elimination phase. What else must happen? Select all that apply.", sec: "manage", options: [
        { t: "Notify the VDCP immediately", ok: true, why: "Every case is notified." },
        { t: "Follow-up smears on days 1, 2 and 28", ok: true, why: "The Pf follow-up schedule (day 0, 1, 2, 28)." },
        { t: "Send a dried blood spot to RCDC", ok: true, why: "Confirms species and resistance markers." },
        { t: "Case and focus investigation, including his co-workers", ok: true, why: "Each case is a chance for malaria to come back." },
        { t: "No notification needed because the case is imported", ok: false, why: "Imported cases are the main risk of reintroduction." }
      ] },
      { type: "choose", tag: "Follow-up", scene: "<p><b>Two weeks after discharge</b> he returns tired and pale.</p>", q: "What should you think of?", sec: "drugs", options: [
        { t: "Delayed haemolysis after artesunate (1–3 weeks later): check his Hb", ok: true, why: "A known effect of artesunate." },
        { t: "Vivax relapse from hypnozoites", ok: false, why: "He had falciparum, which has no hypnozoites." },
        { t: "Nothing: tiredness is normal", ok: false, why: "Pallor needs an Hb." },
        { t: "Chloroquine resistance", ok: false, why: "He did not receive chloroquine." }
      ] }
    ],
    debrief: `<ul><li><b>Fever from an endemic area = malaria test within 1 hour.</b> Every RDT-positive also gets microscopy.</li>
      <li><b>Severe = any one:</b> GCS under 11, more than 2 fits, glucose under 40, Hb under 7, creatinine over 3, acidosis, SpO₂ under 92%, shock, bleeding, parasitaemia over 10%.</li>
      <li><b>Artesunate 2.4 mg/kg</b> IV/IM at 0, 12, 24 h then daily, at least 24 h, then a full AL course. PHC: one IM dose and refer.</li>
      <li><b>No steroids, mannitol or heparin;</b> cautious fluids; glucose 4-hourly.</li>
      <li><b>Notify VDCP,</b> smears day 1, 2, 28, and check Hb for delayed haemolysis 1–3 weeks later.</li></ul>`
  });

  /* ===================== 10. Enteric fever ===================== */
  add({
    id: "typhoid-perf", chapter: "enteric-adult", chapterTitle: "Enteric (Typhoid) Fever — Adults",
    title: "The roadside meal", teaser: "Six days of rising fever in a student. Then, in week two, her abdomen changes.", specialty: "Infection", hue: 30, level: 1, diff: 2, band: 2,
    badge: "Culture First", diagnosis: "Enteric fever (S. Typhi), complicated by ileal perforation in week 2",
    patient: "Woman, 24 years, college student", setting: "District hospital, Gelephu",
    vitals: { Temp: "39.6 °C", Pulse: "88", BP: "112/72", Weight: "52 kg" }, start: 80, target: 60,
    intro: "<p>A 24-year-old student has had <b>fever for six days</b>, rising each day, with headache, poor appetite and a vague tummy ache.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "How has the fever behaved?", a: "Higher every day, now <b>about 39–40 °C</b>.", k: "key", why: "A step-ladder fever for more than 3 days without a focus.", sec: "presentation" },
        { t: "What has she eaten and drunk recently?", a: "She <b>ate at a roadside stall</b> about two weeks before the fever.", k: "key", why: "Faecal–oral spread; incubation is 10–14 days (range 6–30).", sec: "overview" },
        { t: "Bowels and abdomen", a: "Vague abdominal pain; <b>constipated</b>.", k: "key", why: "Constipation is typical in adults; diarrhoea is commoner in children.", sec: "presentation" },
        { t: "Has she taken any antibiotics?", a: "<b>None yet.</b>", k: "key", why: "Blood culture is best in week 1 and before antibiotics.", sec: "invest" },
        { t: "Could she be pregnant?", a: "No; her period finished last week.", k: "ok", why: "Pregnancy is a reason to admit.", sec: "staging" },
        { t: "Farm or field work, insect bites?", a: "No field work.", k: "ok", why: "Scrub typhus is the main mimic.", sec: "ddx" },
        { t: "Travel outside Bhutan?", a: "None.", k: "ok", why: "Travel to India, Nepal or Bangladesh raises the chance of drug resistance.", sec: "overview" },
        { t: "Family history of heart disease?", a: "Her grandfather had a heart attack.", k: "low", why: "Not relevant." }
      ] },
      { type: "exam", q: "Examine her.", items: [
        { t: "Temperature and pulse", a: "39.6 °C with a <b>pulse of only 88</b>.", k: "key", why: "Relative bradycardia: slower than expected for the fever (not always present).", sec: "presentation" },
        { t: "Abdomen", a: "Tender liver edge. Soft, no guarding, bowel sounds present.", k: "key", why: "Tender hepatomegaly in week 2, and a baseline for later abdominal checks.", sec: "presentation" },
        { t: "Skin of the chest and abdomen", a: "Two faint pink macules that blanch.", img: IMG.rose, k: "ok", why: "Rose spots occur in a minority and are hard to see on dark skin.", sec: "presentation" },
        { t: "Tongue", a: "Coated.", k: "ok", why: "A classic but non-specific sign.", sec: "presentation" },
        { t: "Search for an eschar", a: "None in the armpits, groin or waistband.", k: "ok", why: "Scrub typhus mimics typhoid.", sec: "ddx" },
        { t: "Mental state", a: "Alert and oriented.", k: "ok", why: "Confusion or delirium (the typhoid state) would make it severe.", sec: "staging" },
        { t: "Thyroid", a: "Normal.", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Choose your investigations.", items: [
        { t: "Blood culture (10–15 mL), before antibiotics", tier: 2, tat: 2880, a: "<b>Salmonella Typhi</b> at 48 hours: resistant to ciprofloxacin, sensitive to azithromycin and ceftriaxone.", k: "key", why: "Confirms the diagnosis and gives sensitivities. Positive in about 40–80%.", sec: "invest" },
        { t: "Malaria RDT", tier: 1, tat: 15, a: "Negative.", k: "key", why: "Common mimic in the south.", sec: "invest" },
        { t: "Dengue NS1", tier: 1, tat: 20, a: "Negative.", k: "key", why: "Common mimic in the south.", sec: "invest" },
        { t: "CBC", tier: 1, tat: 30, a: "White cells 4.2 × 10⁹/L (low-normal), Hb 11.6, platelets 140,000.", k: "key", why: "Normal or low white cells are typical. A high count suggests perforation or another diagnosis.", sec: "invest" },
        { t: "Scrub typhus IgM", tier: 2, tat: 60, a: "Negative.", k: "ok", why: "Essential in the south.", sec: "invest" },
        { t: "LFT, creatinine, electrolytes", tier: 2, tat: 60, a: "ALT 88 U/L; creatinine normal.", k: "ok", why: "A mild transaminase rise is common.", sec: "invest" },
        { t: "Widal test", tier: 1, tat: 60, a: "O 1:160, H 1:160.", img: IMG.widal, k: "low", why: "False positives and false negatives are common. A single titre should not decide treatment.", sec: "invest" },
        { t: "Typhidot rapid test", tier: 1, tat: 30, a: "IgM positive.", k: "low", why: "Modest accuracy; not recommended for diagnosis alone.", sec: "invest" },
        { t: "Stool culture", tier: 2, tat: 2880, a: "No growth.", k: "low", why: "Positive from week 2; more useful for carriers." }
      ] },
      { type: "choose", tag: "Differential diagnosis", multi: true, q: "Which conditions must you consider for fever over 3 days with no focus in southern Bhutan? Select all that apply.", sec: "ddx", options: [
        { t: "Scrub typhus", ok: true, why: "Eschar, lymph nodes, field work." },
        { t: "Dengue", ok: true, why: "Falling platelets, rising haematocrit." },
        { t: "Malaria", ok: true, why: "Travel, rigors, anaemia." },
        { t: "Leptospirosis", ok: true, why: "Floodwater, calf pain, jaundice, kidney injury." },
        { t: "Acute appendicitis needing surgery now", ok: false, why: "Her abdomen is soft with no guarding." },
        { t: "Common cold", ok: false, why: "Six days of rising fever without coryza is not a cold." }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Before the culture is back, what is your working diagnosis?", sec: "glance", options: [
        { t: "Probable enteric fever: treat now, after taking the blood culture", ok: true, why: "Rising fever, roadside food, constipation, relative bradycardia, low-normal white cells, negative RDTs." },
        { t: "Confirmed typhoid, because the Widal is positive", ok: false, why: "Widal alone cannot diagnose or exclude typhoid." },
        { t: "Viral fever: no antibiotics", ok: false, harm: 10, why: "Untreated typhoid has a mortality of 10–30%." },
        { t: "Typhoid ruled out, because there is no diarrhoea", ok: false, why: "Constipation is typical in adults." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why do gentamicin and first-generation cephalosporins fail in typhoid, even when the laboratory says they work?", sec: "patho", options: [
        { t: "S. Typhi lives inside macrophages, and these drugs do not reach it there", ok: true, why: "Drugs that penetrate cells well (azithromycin, fluoroquinolones) work." },
        { t: "The bacteria are viruses", ok: false, why: "Salmonella is a bacterium." },
        { t: "They are destroyed by stomach acid", ok: false, why: "The problem is that they do not reach bacteria inside cells." },
        { t: "They cause bleeding", ok: false, why: "Not the reason." }
      ] },
      { type: "choose", tag: "Treatment", q: "She can eat and has no warning signs. Which antibiotic?", sec: "manage", heal: 10, options: [
        { t: "Azithromycin 1 g on day 1, then 500 mg once daily to complete 7 days", ok: true, why: "WHO AWaRe first line for uncomplicated enteric fever. If unavailable: cefixime 200–400 mg twice daily for 14 days." },
        { t: "Ciprofloxacin 500 mg twice daily, started without a culture result", ok: false, harm: 10, why: "Neighbouring countries report fluoroquinolone non-susceptibility in 87–98% of isolates. Use only for proven sensitive isolates." },
        { t: "IV ceftriaxone and admission", ok: false, why: "Ceftriaxone is for severe disease; she can take oral medicine." },
        { t: "Gentamicin", ok: false, harm: 10, why: "It does not penetrate cells and fails in patients." }
      ] },
      { type: "choose", tag: "Supportive care", multi: true, q: "What else does she need? Select all that apply.", sec: "manage", options: [
        { t: "Paracetamol for fever", ok: true, why: "1 g 6-hourly, maximum 4 g a day." },
        { t: "Oral fluids and a light diet", ok: true, why: "Supportive care." },
        { t: "Advice to return at once with severe abdominal pain or black stools", ok: true, why: "Perforation and bleeding happen in weeks 2–3." },
        { t: "Ibuprofen for fever", ok: false, harm: 10, why: "Avoid NSAIDs: they add to the bleeding risk." },
        { t: "Dexamethasone for every patient", ok: false, harm: 10, why: "Only for severe disease with delirium or shock, as a specialist decision." }
      ] },
      { type: "choose", tag: "Patience", scene: "<p><b>Review at 48 hours.</b> Her temperature is still 39 °C, but she feels a little better and is eating. The culture has grown S. Typhi, sensitive to azithromycin.</p>", q: "What do you do?", sec: "manage", options: [
        { t: "Continue azithromycin: the fever takes 3–5 days to settle on the right drug", ok: true, why: "Do not switch on day 2. Reassess if she worsens, develops abdominal signs, or is not improving by day 5." },
        { t: "Switch to ciprofloxacin", ok: false, harm: 10, why: "Her isolate is resistant to ciprofloxacin." },
        { t: "Add meropenem", ok: false, why: "Meropenem is for XDR typhoid by culture; hers is sensitive." },
        { t: "Stop antibiotics: they are not working", ok: false, harm: 15, why: "Slow defervescence is expected." }
      ] },
      { type: "choose", tag: "Danger", img: IMG.freeair, scene: "<p><b>Day 12 of illness.</b> She returns with sudden severe abdominal pain. Her abdomen is distended and rigid, with absent bowel sounds. Pulse 124, BP 100/64. The erect chest X-ray is shown.</p>", vitals: { Pulse: "124", BP: "100/64" }, q: "What has happened?", sec: "complications", options: [
        { t: "Ileal perforation, with free air under the diaphragm", ok: true, why: "Perforation (1–3%) happens in weeks 2–3 when Peyer's patches necrose." },
        { t: "Constipation", ok: false, harm: 15, why: "Rigidity, absent bowel sounds and free air mean perforation." },
        { t: "Drug side effect", ok: false, harm: 10, why: "Free air is a surgical emergency." },
        { t: "Relapse of the fever", ok: false, why: "Relapse comes 2–3 weeks after recovery, with fever, not peritonitis." }
      ] },
      { type: "choose", tag: "Perforation", multi: true, img: IMG.ileum, q: "How do you manage the perforation? Select all that apply.", sec: "manage", heal: 15, options: [
        { t: "Nil by mouth and IV fluids", ok: true, why: "Resuscitation." },
        { t: "IV ceftriaxone plus metronidazole", ok: true, why: "Ceftriaxone 2 g daily and metronidazole 500 mg 8-hourly." },
        { t: "Early surgery (simple closure or resection)", ok: true, why: "Delay raises mortality sharply." },
        { t: "Observe for 24 hours on oral azithromycin", ok: false, harm: 25, why: "Perforation needs surgery now." },
        { t: "Tranexamic acid", ok: false, why: "Not part of perforation management." }
      ] },
      { type: "choose", tag: "Carriers", q: "Who most typically becomes a chronic gallbladder carrier of S. Typhi?", sec: "overview", options: [
        { t: "Older women with gallstones", ok: true, why: "Carriage is 1–5%. Carriers who handle food need prolonged therapy, and cholecystectomy if they have gallstones." },
        { t: "Children under five", ok: false, why: "Children have the highest incidence of disease, not of chronic carriage." },
        { t: "Anyone who had a positive Widal", ok: false, why: "Carriage is defined by stool cultures positive for over 12 months." },
        { t: "People vaccinated against typhoid", ok: false, why: "Not a risk factor." }
      ] }
    ],
    debrief: `<ul><li><b>Blood culture before antibiotics,</b> best in week 1. Widal alone cannot diagnose or exclude typhoid.</li>
      <li><b>Azithromycin 1 g, then 500 mg daily to complete 7 days</b> for uncomplicated disease; ceftriaxone 2 g IV for severe. Ciprofloxacin only for sensitive isolates.</li>
      <li><b>Be patient:</b> fever settles over 3–5 days. Do not switch on day 2.</li>
      <li><b>Weeks 2–3:</b> sudden abdominal pain or melaena = perforation or bleeding. Nil by mouth, ceftriaxone + metronidazole, early surgery.</li>
      <li><b>No NSAIDs.</b> Relapse in 5–10%; carriers (often older women with gallstones) need stool cultures.</li></ul>`
  });

  /* ===================== 11. Meningococcal meningitis ===================== */
  add({
    id: "meningitis-monk", chapter: "meningitis-adult", chapterTitle: "Meningitis & Encephalitis — Adults",
    title: "Spots on the legs", teaser: "A young monk with fever, a terrible headache and a rash that does not fade.", specialty: "Neurology", hue: 280, level: 3, diff: 3, band: 4,
    badge: "Golden Hour", diagnosis: "Meningococcal meningitis with early septicaemia",
    patient: "Man, 22 years, monk", setting: "Emergency department, regional referral hospital",
    vitals: { Temp: "39.6 °C", Pulse: "118", BP: "104/66", GCS: "13" }, start: 50, target: 85,
    decay: { grace: 80, every: 10, drop: 6, why: "Every hour of delay in antibiotics raises the risk of death." },
    intro: "<p>A 22-year-old monk is brought from his monastery. Since yesterday he has had <b>fever and a severe headache</b>, has vomited three times, and is now drowsy and irritable.</p>",
    stages: [
      { type: "history", q: "Take a quick history from the monks with him.", items: [
        { t: "How fast did this start?", a: "Fever and headache since yesterday; worse over the last few hours.", k: "key", why: "Bacterial meningitis kills within hours. A thunderclap onset without fever would suggest subarachnoid haemorrhage.", sec: "ddx" },
        { t: "Has anyone noticed a rash?", a: "<b>Spots on his legs</b> this morning.", k: "key", why: "A petechial or purpuric rash suggests meningococcal septicaemia.", sec: "presentation" },
        { t: "Where does he sleep, and with whom?", a: "<b>A shared room with six other monks.</b>", k: "key", why: "Crowded living raises meningococcal risk, and these are his close contacts.", sec: "overview" },
        { t: "Any illness, medicines, alcohol, or immune problem?", a: "None. He is healthy.", k: "key", why: "Over 50, pregnancy, diabetes, alcohol or immunosuppression would add Listeria cover.", sec: "manage" },
        { t: "Any drug allergies?", a: "None known.", k: "ok", why: "Matters before ceftriaxone.", sec: "drugs" },
        { t: "Recent ear or sinus infection?", a: "No.", k: "ok", why: "Points to pneumococcus.", sec: "overview" },
        { t: "Travel to a malaria area?", a: "No travel.", k: "ok", why: "Cerebral malaria is a differential.", sec: "ddx" },
        { t: "What did he eat yesterday?", a: "Rice and vegetables with the other monks.", k: "low", why: "Not relevant." }
      ] },
      { type: "exam", q: "Examine him quickly.", hint: "Each step takes about 1 minute.", items: [
        { t: "Level of consciousness", a: "<b>GCS 13</b>: confused, opens eyes to voice.", k: "key", min: 1, why: "A reduced GCS is an indication for CT before LP. Check GCS hourly.", sec: "presentation" },
        { t: "Neck stiffness and Kernig's sign", a: "<b>Marked neck stiffness</b>; Kernig's sign positive.", img: IMG.kernig, k: "key", min: 1, why: "Specific but insensitive: a negative test does not exclude meningitis.", sec: "presentation" },
        { t: "The rash: glass test", a: "<b>Non-blanching purple spots</b> on both legs.", img: IMG.menrash, k: "key", min: 1, why: "Meningococcal septicaemia: treat immediately, even before blood tests.", sec: "presentation" },
        { t: "Pulse, BP and perfusion", a: "Pulse 118, BP 104/66, cool hands.", k: "key", min: 1, why: "Borderline perfusion needs fluids.", sec: "manage" },
        { t: "Pupils, focal signs and fundi", a: "Pupils equal and reactive; no focal deficit; no papilloedema.", k: "key", min: 1, why: "Unequal pupils or focal signs suggest raised pressure or another lesion.", sec: "presentation" },
        { t: "Search for an eschar", a: "None.", k: "ok", min: 1, why: "Scrub typhus causes meningoencephalitis in Bhutan.", sec: "presentation" },
        { t: "Full joint examination", a: "No swollen joints.", k: "low", why: "Not a priority now." }
      ] },
      { type: "choose", tag: "First minutes", q: "What do you do now, and in what order?", sec: "manage", heal: 20, options: [
        { t: "Blood cultures, then dexamethasone 10 mg IV, then ceftriaxone 2 g IV, within minutes. CT and LP follow.", ok: true, why: "Never delay antibiotics for the scan or LP. Dexamethasone goes with or just before the first antibiotic." },
        { t: "CT head first, then LP, then antibiotics according to the CSF", ok: false, harm: 30, why: "Every hour of delay raises the risk of death. Treat first, scan after." },
        { t: "LP now, before anything else", ok: false, harm: 25, why: "His GCS is reduced, so CT must come before the LP; and antibiotics must not wait." },
        { t: "Ceftriaxone now; dexamethasone once the CSF confirms bacteria", ok: false, harm: 10, why: "Dexamethasone works only if given with or before the first antibiotic dose." }
      ] },
      { type: "choose", tag: "Antibiotic cover", q: "Does he need ampicillin as well?", sec: "manage", options: [
        { t: "No: ampicillin is added for Listeria in those over 50, pregnant, diabetic, alcohol-dependent or immunosuppressed", ok: true, why: "He is 22 and healthy. Ceftriaxone 2 g IV 12-hourly is enough." },
        { t: "Yes: every patient needs ampicillin", ok: false, why: "Only the Listeria risk groups." },
        { t: "Yes, and gentamicin too", ok: false, why: "Gentamicin barely enters the CSF." },
        { t: "Replace ceftriaxone with ampicillin", ok: false, harm: 10, why: "Ceftriaxone is the first-line empirical drug." }
      ] },
      { type: "choose", tag: "Fluids", q: "BP 104/66 with cool hands. What about fluids?", sec: "manage", heal: 5, options: [
        { t: "Give fluids to keep normal BP and perfusion, then normal maintenance", ok: true, why: "Restrict only for low sodium with SIADH." },
        { t: "Restrict fluids to two-thirds to prevent brain swelling", ok: false, harm: 15, why: "Routine restriction is wrong; it worsens perfusion." },
        { t: "No fluids until the CT is done", ok: false, harm: 10, why: "Perfusion comes first." },
        { t: "Albumin only", ok: false, why: "Crystalloid is used." }
      ] },
      { type: "tests", q: "Antibiotics are running. Choose your investigations.", items: [
        { t: "CT head (indicated by the reduced GCS)", tier: 3, tat: 45, a: "No mass, no hydrocephalus, no herniation.", k: "key", why: "CT before LP if GCS is low or falling, with new seizures, papilloedema, focal deficit, immunocompromise or known CNS disease.", sec: "invest" },
        { t: "Lumbar puncture after the CT", tier: 2, tat: 60, a: "<b>Turbid CSF</b>, opening pressure raised, <b>white cells 2,400/µL, mostly neutrophils</b>, protein 2.1 g/L, CSF:blood glucose 0.2.", k: "key", why: "Cells, protein, glucose, Gram stain and culture. Antibiotics given before the LP leave these changes for a day or two.", sec: "invest" },
        { t: "CSF Gram stain", tier: 2, tat: 60, a: "<b>Gram-negative diplococci</b> inside neutrophils.", img: IMG.gram, k: "key", why: "Positive in about 60–80% before antibiotics.", sec: "invest" },
        { t: "Glucose, CBC, CRP, creatinine, electrolytes, clotting", tier: 2, tat: 45, a: "Sodium 132; platelets 110,000; INR 1.2.", k: "key", why: "Severity, SIADH, and whether an LP is safe.", sec: "invest" },
        { t: "Malaria RDT, dengue NS1/IgM, scrub typhus IgM, HIV test", tier: 1, tat: 20, a: "All negative.", k: "ok", why: "The STG work-up for treatable mimics.", sec: "invest" },
        { t: "Throat swab and skin lesion scraping", tier: 2, tat: 1440, a: "Sent.", k: "ok", why: "Meningococcus.", sec: "invest" },
        { t: "MRI brain", tier: 3, tat: 1440, a: "Not needed.", k: "low", why: "Used for encephalitis; it would delay care here." },
        { t: "Lipid profile", tier: 2, tat: 240, a: "Normal.", k: "low", why: "Not relevant." }
      ] },
      { type: "choose", tag: "Reading the CSF", q: "What does his CSF show?", sec: "invest", options: [
        { t: "Bacterial meningitis", ok: true, why: "Turbid, hundreds to thousands of neutrophils, protein over 1 g/L, CSF:blood glucose under 0.4." },
        { t: "Viral meningitis", ok: false, why: "Viral: clear, lymphocytes, normal glucose." },
        { t: "TB meningitis", ok: false, why: "TB: lymphocytes, very high protein, subacute course." },
        { t: "Normal CSF", ok: false, why: "Normal: under 5 cells, protein under 0.45, ratio over 0.6." }
      ] },
      { type: "choose", tag: "Organism", q: "Gram-negative diplococci, a non-blanching rash, crowded living. Which organism?", sec: "overview", options: [
        { t: "Neisseria meningitidis", ok: true, why: "Young adults in crowded living, with a purpuric rash. It can kill in hours from septicaemia." },
        { t: "Streptococcus pneumoniae", ok: false, why: "Gram-positive; commonest in adults overall, after otitis, sinusitis or pneumonia." },
        { t: "Listeria monocytogenes", ok: false, why: "Gram-positive, in over-50s and the immunosuppressed." },
        { t: "Cryptococcus", ok: false, why: "Advanced HIV, slow headache; India ink or antigen." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why is dexamethasone given with the first antibiotic dose?", sec: "patho", options: [
        { t: "Dying bacteria release cell-wall products that trigger a surge of inflammation; dexamethasone dampens it, reducing deafness and death in pneumococcal meningitis", ok: true, why: "Much of the damage comes from the body's own inflammatory response." },
        { t: "It kills bacteria", ok: false, why: "It has no antibacterial effect." },
        { t: "It treats the rash", ok: false, why: "Not its purpose." },
        { t: "It prevents fluid overload", ok: false, why: "Not its purpose." }
      ] },
      { type: "choose", tag: "Danger", scene: "<p><b>Three hours later</b> the nurse calls. His GCS has fallen to 9, BP is 168/52 and pulse 54.</p>", vitals: { GCS: "9", BP: "168/52", Pulse: "54" }, q: "What is happening, and what do you do?", sec: "complications", heal: 10, options: [
        { t: "Cushing response, meaning impending herniation: head up 30°, mannitol 0.5–1 g/kg IV, and ICU", ok: true, why: "Rising BP with a slow pulse and falling GCS. ICU care for GCS 8 or less." },
        { t: "His BP is high: give IV labetalol to lower it", ok: false, harm: 20, why: "The BP rise is part of the Cushing response to raised intracranial pressure: treat the pressure." },
        { t: "Repeat the LP to relieve the pressure", ok: false, harm: 30, why: "An LP with raised pressure risks herniation." },
        { t: "Atropine for the slow pulse", ok: false, harm: 10, why: "The slow pulse is from raised intracranial pressure." }
      ] },
      { type: "choose", tag: "Once the organism is known", scene: "<p>He improves in the ICU. CSF culture confirms N. meningitidis, sensitive to ceftriaxone.</p>", vitals: { GCS: "15", BP: "118/72", Pulse: "88" }, q: "What about the treatment now?", sec: "manage", options: [
        { t: "Ceftriaxone for 5–7 days; stop dexamethasone now that a non-pneumococcal cause is confirmed", ok: true, why: "UK practice: dexamethasone continues only for pneumococcal or unknown causes." },
        { t: "Ceftriaxone for 21 days", ok: false, why: "21 days is for Listeria." },
        { t: "Switch to oral amoxicillin today", ok: false, harm: 10, why: "Not the regimen for meningococcal meningitis." },
        { t: "Continue dexamethasone for 4 weeks", ok: false, why: "The full course is 4 days, and it is stopped once a non-pneumococcal cause is confirmed." }
      ] },
      { type: "choose", tag: "Public health", multi: true, q: "What must happen for the monastery? Select all that apply.", sec: "manage", options: [
        { t: "Notify the DPHO/CMO", ok: true, why: "Suspected meningococcal disease is notifiable." },
        { t: "Ciprofloxacin 500 mg once for the six monks who share his room", ok: true, why: "Household and close contacts. Rifampicin or ceftriaxone 250 mg IM are alternatives." },
        { t: "Prophylaxis for staff who did mouth-to-mouth or intubation without a mask", ok: true, why: "They are close contacts too." },
        { t: "Ciprofloxacin for every monk in the district", ok: false, why: "Prophylaxis is for close contacts." },
        { t: "He needs ciprofloxacin too", ok: false, why: "The patient needs it only if treated with penicillin alone; he received ceftriaxone." }
      ] },
      { type: "choose", tag: "A different patient", img: IMG.hsv, scene: "<p><b>A different patient.</b> A 30-year-old woman has two days of fever, odd behaviour, hallucinations and difficulty finding words. Her MRI is shown.</p>", q: "What must you add to ceftriaxone?", sec: "manage", options: [
        { t: "Aciclovir 10 mg/kg IV 8-hourly", ok: true, why: "Behaviour change and temporal-lobe changes mean HSV encephalitis; untreated it kills about 70%." },
        { t: "Ampicillin", ok: false, why: "Listeria cover, not HSV." },
        { t: "Nothing: viral meningitis is benign", ok: false, harm: 25, why: "HSV encephalitis is not benign." },
        { t: "Fluconazole", ok: false, why: "Not the treatment for HSV." }
      ] },
      { type: "choose", tag: "Before discharge", q: "Which follow-up must he have?", sec: "complications", options: [
        { t: "A hearing test before discharge or within 4 weeks", ok: true, why: "Hearing loss affects up to a third after pneumococcal meningitis; early cochlear referral matters." },
        { t: "A repeat LP before discharge", ok: false, why: "Not needed in an uncomplicated recovery." },
        { t: "Lifelong antibiotics", ok: false, why: "Not indicated." },
        { t: "No follow-up needed", ok: false, why: "Deafness can be missed." }
      ] }
    ],
    debrief: `<ul><li><b>First hour:</b> blood cultures, dexamethasone 10 mg IV, ceftriaxone 2 g IV 12-hourly. Add ampicillin if over 50, pregnant, diabetic, alcohol-dependent or immunosuppressed.</li>
      <li><b>Never delay antibiotics</b> for CT or LP. CT first only with low or falling GCS, seizure, papilloedema, focal deficit, immunocompromise or CNS disease.</li>
      <li><b>CSF:</b> bacterial = turbid, neutrophils, protein over 1, glucose ratio under 0.4.</li>
      <li><b>Encephalitis features</b> (behaviour change, focal signs): add aciclovir 10 mg/kg 8-hourly; think of scrub typhus.</li>
      <li><b>Notify;</b> ciprofloxacin 500 mg once for close contacts; hearing test within 4 weeks.</li></ul>`
  });

  /* ===================== 12. Acute ischaemic stroke ===================== */
  add({
    id: "stroke-af", chapter: "stroke-adult", chapterTitle: "Stroke & TIA — Adults",
    title: "She cannot speak", teaser: "Seventy minutes ago she was normal. Now her words are gone and her arm will not move.", specialty: "Neurology", hue: 200, level: 3, diff: 4, band: 5,
    badge: "Brain Saver", diagnosis: "Acute left MCA ischaemic stroke from atrial fibrillation, thrombolysed within 4.5 hours",
    patient: "Woman, 64 years, untreated hypertension", setting: "Regional referral hospital with CT",
    vitals: { Pulse: "104 irregular", BP: "196/104", Weight: "60 kg" }, start: 60, target: 50,
    decay: { grace: 45, every: 10, drop: 6, why: "Time is brain: the penumbra was lost while treatment waited." },
    intro: "<p>A 64-year-old woman is rushed in by her family. At lunch she <b>suddenly could not speak</b> and her right arm went weak.</p>",
    stages: [
      { type: "history", q: "Take a quick history from the family.", hint: "Each question takes about 1 minute. The clock is running.", items: [
        { t: "When was she last seen normal?", a: "<b>70 minutes ago</b>, at lunch.", k: "key", min: 1, why: "Note the time last seen normal: it decides thrombolysis (within 4.5 hours).", sec: "glance" },
        { t: "Did it come on suddenly?", a: "Yes, all at once.", k: "key", min: 1, why: "Sudden onset fits a vascular cause. Gradual onset over days suggests a tumour, subdural or infection.", sec: "presentation" },
        { t: "Is she on blood thinners or any medicines?", a: "<b>No medicines.</b> She was told she had high BP but never took treatment.", k: "key", min: 1, why: "Anticoagulants change the pathway; hypertension is the biggest risk factor.", sec: "overview" },
        { t: "Any recent bleeding, surgery, head injury or previous stroke?", a: "None.", k: "key", min: 1, why: "These are thrombolysis contraindications.", sec: "manage" },
        { t: "Any headache or vomiting?", a: "No.", k: "ok", min: 1, why: "Headache, vomiting and falling consciousness are commoner in haemorrhage.", sec: "presentation" },
        { t: "Did she have a fit?", a: "No.", k: "ok", min: 1, why: "Post-seizure (Todd's) paresis is a mimic.", sec: "ddx" },
        { t: "Is she diabetic, on insulin or tablets?", a: "No.", k: "ok", min: 1, why: "Hypoglycaemia is a mimic.", sec: "ddx" },
        { t: "How many children does she have?", a: "Four.", k: "low", why: "Not relevant now." }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Face, arm and speech", a: "<b>Right facial droop, right arm weaker than leg, cannot speak</b> but follows some commands.", img: IMG.fast, k: "key", min: 1, why: "Face and arm weaker than leg with aphasia fits a left (dominant) MCA stroke.", sec: "presentation" },
        { t: "GCS and pupils", a: "GCS 14 (no words); pupils equal; eyes deviated to the left.", k: "key", min: 1, why: "Gaze deviates towards the lesion. Falling GCS or unequal pupils suggest haemorrhage or herniation.", sec: "presentation" },
        { t: "Pulse", a: "<b>Irregularly irregular</b>, 104.", k: "key", min: 1, why: "Atrial fibrillation: the classic source of cardioembolism.", sec: "overview" },
        { t: "Blood pressure", a: "<b>196/104</b>.", k: "key", min: 1, why: "Must be under 185/110 before thrombolysis.", sec: "manage" },
        { t: "NIHSS score", a: "<b>12</b>.", k: "ok", min: 2, why: "Measures severity. NIHSS 6 or more with cortical signs suggests a large-vessel occlusion.", sec: "staging" },
        { t: "Oxygen saturation", a: "97% on air.", k: "ok", min: 1, why: "Oxygen only if SpO₂ is 94% or less.", sec: "glance" },
        { t: "Fundoscopy", a: "Not done.", k: "low", why: "It delays the CT." }
      ] },
      { type: "tests", q: "Choose your investigations. Every minute counts.", items: [
        { t: "Bedside glucose", tier: 1, tat: 2, a: "<b>6.1 mmol/L</b>.", k: "key", why: "Hypoglycaemia mimics stroke; check in every suspected stroke.", sec: "invest" },
        { t: "Non-contrast CT brain", tier: 2, tat: 25, a: "<b>No haemorrhage.</b> Hyperdense middle cerebral artery; no extensive early infarction.", img: IMG.densemca, k: "key", why: "No CT, no antithrombotic. Only imaging separates clot from bleed.", sec: "invest" },
        { t: "ECG", tier: 1, tat: 5, a: "<b>Atrial fibrillation</b>, rate about 100.", img: IMG.af, k: "key", why: "Finds the source; paroxysmal AF may need 24–72 hours of monitoring.", sec: "invest" },
        { t: "FBC, creatinine, electrolytes, INR", tier: 2, tat: 45, a: "Platelets 230,000; INR 1.0; creatinine 0.9 mg/dL.", k: "ok", why: "Do not delay thrombolysis for these unless she is on anticoagulants or a bleeding disorder is suspected.", sec: "invest" },
        { t: "CT angiography", tier: 3, tat: 40, a: "Not available at this hospital.", k: "low", why: "Selects thrombectomy where it exists; do not wait for it." },
        { t: "Lipids and HbA1c", tier: 2, tat: 1440, a: "LDL 152 mg/dL; HbA1c 5.6%.", k: "low", why: "For secondary prevention within 24–48 hours, not now." },
        { t: "MRI with diffusion", tier: 3, tat: 240, a: "Not available today.", k: "low", why: "For uncertain diagnoses, not for an obvious stroke in the window." },
        { t: "Carotid Doppler", tier: 2, tat: 1440, a: "Booked.", k: "low", why: "For later, not before thrombolysis." }
      ] },
      { type: "choose", tag: "Mimics", multi: true, q: "Which stroke mimics have you now excluded or made unlikely? Select all that apply.", sec: "ddx", options: [
        { t: "Hypoglycaemia", ok: true, why: "Glucose 6.1 mmol/L." },
        { t: "Post-seizure (Todd's) paresis", ok: true, why: "No seizure." },
        { t: "Subdural haematoma or brain tumour", ok: true, why: "Sudden onset and a CT with no mass or blood." },
        { t: "Bell's palsy", ok: true, why: "Bell's has no limb weakness and involves the forehead." },
        { t: "Ischaemic stroke", ok: false, why: "That is the diagnosis, not a mimic." }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "overview", options: [
        { t: "Acute left MCA ischaemic stroke, probably cardioembolic from atrial fibrillation", ok: true, why: "Aphasia with right face and arm weakness, a hyperdense MCA, AF, no haemorrhage." },
        { t: "Left intracerebral haemorrhage", ok: false, harm: 10, why: "The CT shows no blood." },
        { t: "Right MCA stroke", ok: false, why: "Aphasia and right-sided weakness mean the left (dominant) hemisphere." },
        { t: "Transient ischaemic attack", ok: false, why: "Her deficit persists with a dense artery on CT." }
      ] },
      { type: "choose", tag: "Decision", q: "She is still well within 4.5 hours of the time she was last seen normal. Is she a candidate for thrombolysis?", sec: "manage", options: [
        { t: "Yes: disabling deficit, within 4.5 hours, no haemorrhage or extensive early infarction, no contraindication, once BP is under 185/110", ok: true, why: "Every 15 minutes faster improves the chance of independent recovery." },
        { t: "No: she is too old", ok: false, harm: 20, why: "Age 64 is no bar." },
        { t: "Give aspirin 300 mg instead", ok: false, harm: 20, why: "Aspirin is for patients not thrombolysed. She qualifies for lysis." },
        { t: "Wait for an MRI first", ok: false, harm: 20, why: "Benefit falls steadily with delay." }
      ] },
      { type: "choose", tag: "Blood pressure", q: "BP 196/104. What do you do before thrombolysis?", sec: "manage", heal: 5, options: [
        { t: "Labetalol 10–20 mg IV, repeated once if needed, to bring BP under 185/110", ok: true, why: "Then keep it under 180/105 for 24 hours after lysis." },
        { t: "Bring BP quickly down to 120/80", ok: false, harm: 20, why: "Low BP enlarges the infarct." },
        { t: "Leave it: treat only if over 220/120", ok: false, harm: 15, why: "That threshold is for patients who are not thrombolysed." },
        { t: "Give the tenecteplase first and treat the BP afterwards", ok: false, harm: 15, why: "BP must be under 185/110 before thrombolysis." }
      ] },
      { type: "choose", tag: "Dose", q: "BP is now 178/100. She weighs 60 kg. What is the tenecteplase dose?", sec: "manage", heal: 20, options: [
        { t: "15 mg as a single IV bolus over 5 seconds (0.25 mg/kg)", ok: true, why: "0.25 mg/kg × 60 kg = 15 mg; maximum 25 mg." },
        { t: "25 mg, because that is the stroke dose", ok: false, harm: 15, why: "25 mg is the maximum, not the dose. Work it out by weight." },
        { t: "The MI weight-band dose (30–50 mg)", ok: false, harm: 35, why: "Never use the MI table in stroke: it doubles the dose and the bleeding risk." },
        { t: "0.9 mg/kg tenecteplase", ok: false, harm: 30, why: "0.9 mg/kg is the alteplase dose." }
      ] },
      { type: "choose", tag: "After thrombolysis", multi: true, q: "Which orders are right for the next 24 hours? Select all that apply.", sec: "manage", options: [
        { t: "BP under 180/105", ok: true, why: "For 24 hours after lysis." },
        { t: "Close neurological and BP observations", ok: true, why: "To catch haemorrhagic transformation early." },
        { t: "No antiplatelets or anticoagulants for 24 hours; repeat CT before starting them", ok: true, why: "The Bhutan protocol and AHA/ASA." },
        { t: "Swallow screen before any food, drink or tablet", ok: true, why: "Prevents aspiration pneumonia." },
        { t: "Aspirin 300 mg now", ok: false, harm: 20, why: "Not within 24 hours of lysis." },
        { t: "Heparin infusion for the AF", ok: false, harm: 25, why: "No anticoagulants for 24 hours after lysis." },
        { t: "Oxygen for everyone", ok: false, why: "Only if SpO₂ is 94% or less." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why does every minute matter?", sec: "patho", options: [
        { t: "Around the dead core is the penumbra: stunned but salvageable tissue that thrombolysis can rescue for a few hours", ok: true, why: "Benefit falls steadily with delay and is lost after about 4.5 hours." },
        { t: "The clot grows into a tumour", ok: false, why: "Not the mechanism." },
        { t: "The CT becomes unreadable after an hour", ok: false, why: "Not the reason." },
        { t: "Thrombolytic drugs expire", ok: false, why: "Not the reason." }
      ] },
      { type: "choose", tag: "Secondary prevention", scene: "<p><b>Day 5.</b> Her speech is improving. Repeat CT shows no bleeding. Creatinine 0.9 mg/dL.</p>", q: "Which anticoagulant dose for her AF, once it is safe to start?", sec: "manage", options: [
        { t: "Apixaban 5 mg twice daily", ok: true, why: "The reduced dose (2.5 mg) needs 2 of: age 80 or over, weight 60 kg or less, creatinine 1.5 or more. She meets only one (weight 60 kg)." },
        { t: "Apixaban 2.5 mg twice daily", ok: false, harm: 10, why: "She meets only one of the three criteria." },
        { t: "Aspirin alone", ok: false, harm: 10, why: "AF needs anticoagulation." },
        { t: "Warfarin is required", ok: false, why: "Warfarin is reserved for mechanical valves or rheumatic mitral stenosis." }
      ] },
      { type: "choose", tag: "Prevent the next one", multi: true, q: "What else before discharge? Select all that apply.", sec: "manage", options: [
        { t: "BP target under 130/80", ok: true, why: "Hypertension causes about half of all strokes." },
        { t: "High-intensity statin (atorvastatin 40–80 mg)", ok: true, why: "Secondary prevention." },
        { t: "Physiotherapy, occupational and speech therapy, and depression screening", ok: true, why: "Rehabilitation from the first days; about 1 in 3 develop post-stroke depression." },
        { t: "Aspirin plus clopidogrel for 21 days on top of apixaban", ok: false, harm: 10, why: "Dual antiplatelets are for minor non-cardioembolic stroke or TIA, not with an anticoagulant for AF." },
        { t: "Routine urinary catheter", ok: false, why: "Avoid routine catheters." }
      ] },
      { type: "choose", tag: "A different patient", img: IMG.ich, scene: "<p><b>A different patient.</b> A 58-year-old man with sudden right weakness, headache and vomiting; BP 210/115. His CT is shown.</p>", q: "What do you do?", sec: "manage", options: [
        { t: "Intracerebral haemorrhage: lower SBP smoothly to about 140 with IV labetalol, avoiding drops below 130; no thrombolysis or aspirin; neurosurgical opinion", ok: true, why: "The ICH pathway (INTERACT3 bundle; AHA/ASA 2022)." },
        { t: "Tenecteplase 0.25 mg/kg", ok: false, harm: 40, why: "Thrombolysis into a haemorrhage worsens it." },
        { t: "Aspirin 300 mg", ok: false, harm: 30, why: "Never give antiplatelets to a haemorrhage." },
        { t: "Leave BP alone unless over 220/120", ok: false, harm: 15, why: "In ICH, SBP 150–220 is lowered to about 140." }
      ] }
    ],
    debrief: `<ul><li><b>BE-FAST and the clock:</b> note the time last seen normal; check glucose; CT first.</li>
      <li><b>No CT, no antithrombotic.</b> Only imaging separates infarct from haemorrhage.</li>
      <li><b>Ischaemic, under 4.5 h:</b> BP under 185/110 (labetalol), then tenecteplase 0.25 mg/kg (max 25 mg). Never the MI dose.</li>
      <li><b>After lysis:</b> BP under 180/105, no antithrombotics for 24 h, repeat CT, swallow screen.</li>
      <li><b>Prevention:</b> apixaban for AF (5 mg BD unless 2 dose-reduction criteria), statin, BP under 130/80, rehab.</li></ul>`
  });
})();
