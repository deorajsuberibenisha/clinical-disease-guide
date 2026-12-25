/* Clinical Quest cases, set 8 (16 Dec 2026): severe pneumonia in an infant, complicated severe acute malnutrition, category III dog bite, Guillain–Barré syndrome.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {
    rml: { src: "images/pneumonia-child-rml.png", cap: "Her chest X-ray", by: "James Heilman, MD", lic: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:RtPneuKidMark.png" },
    effusion: { src: "images/pneumonia-child-effusion.png", cap: "Her repeat chest X-ray", by: "Diawara Zerouali, Elmdaghri, Abid (BMC Pediatr 2017)", lic: "CC BY 4.0", page: "https://commons.wikimedia.org/wiki/File:Pneumonia_and_pleural_effusions_on_the_lower_left_lung_(2.5_y.o._child).png" },
    muac: { src: "images/muac-uganda.jpg", cap: "Measuring MUAC", by: "USAID in Africa", lic: "Public domain", page: "https://commons.wikimedia.org/wiki/File:Uganda_Nutrition_(26941720597).jpg" },
    kwash: { src: "images/kwashiorkor.jpg", cap: "Another child: oedematous malnutrition", by: "CDC", lic: "Public domain", page: "https://commons.wikimedia.org/wiki/File:Kwashiorkor_6180.jpg" },
    dog: { src: "images/rabid-dog.jpg", cap: "A dog with furious rabies", by: "CDC Public Health Image Library", lic: "Public domain", page: "https://commons.wikimedia.org/wiki/File:Rabid_dog.jpg" }
  };

  /* ===================== 29. Severe pneumonia in an infant ===================== */
  add({
    id: "pneumonia-infant", chapter: "pneumonia-child", chapterTitle: "Pneumonia — Children",
    title: "She stopped breastfeeding", teaser: "A 10-month-old with cough and fever is breathing fast and will not feed.", specialty: "Paediatrics", hue: 170, level: 2, diff: 2, band: 3,
    badge: "Breath Counter", diagnosis: "Severe pneumonia (unable to breastfeed, SpO₂ 86%), later complicated by empyema",
    patient: "Girl, 10 months", setting: "District hospital",
    vitals: { Temp: "39.2 °C", RR: "64", SpO2: "86%", Weight: "8 kg" }, start: 55, target: 60,
    decay: { grace: 55, every: 10, drop: 6, why: "Her hypoxaemia went untreated." },
    intro: "<p>A 10-month-old girl has had <b>cough and fever for 3 days</b>. Since this morning she will not breastfeed.</p>",
    stages: [
      { type: "exam", q: "Examine her calm and undressed.", items: [
        { t: "Count the breathing rate for a full minute", a: "<b>64 per minute.</b>", k: "key", why: "Fast breathing is 50 or more at 2–11 months.", sec: "presentation" },
        { t: "Look at the lower chest", a: "<b>Lower chest indrawing</b>, nasal flaring.", k: "key", why: "Increased work of breathing.", sec: "presentation" },
        { t: "Pulse oximetry", a: "<b>SpO₂ 86%</b>.", k: "key", why: "In every child with suspected pneumonia; under 90% = severe.", sec: "invest" },
        { t: "Danger signs: drinking, vomiting, convulsions, lethargy", a: "<b>Unable to breastfeed</b>; drowsy but rousable.", k: "key", why: "Any danger sign means severe pneumonia.", sec: "staging" },
        { t: "Listen for stridor and wheeze", a: "No stridor; crackles on the right.", k: "ok", why: "Stridor in a calm child is a danger sign.", sec: "presentation" },
        { t: "Liver, heart, murmur", a: "Normal.", k: "ok", why: "Heart failure is a mimic.", sec: "ddx" },
        { t: "Head circumference", a: "Normal.", k: "low", why: "Not relevant now." }
      ] },
      { type: "choose", tag: "Classify", q: "How do you classify her?", sec: "staging", options: [
        { t: "Severe pneumonia: danger sign (unable to breastfeed) and SpO₂ under 90%", ok: true, why: "Admit; oxygen; IV/IM antibiotics." },
        { t: "Non-severe pneumonia: home on amoxicillin", ok: false, harm: 30, why: "She has a danger sign and hypoxaemia." },
        { t: "Cough or cold: no antibiotic", ok: false, harm: 30, why: "She has fast breathing and indrawing." },
        { t: "Wait for a chest X-ray to classify", ok: false, harm: 15, why: "Pneumonia in a child is diagnosed at the bedside." }
      ] },
      { type: "choose", tag: "First hour", multi: true, q: "What do you do now? Select all that apply.", sec: "manage", heal: 20, options: [
        { t: "Oxygen by nasal prongs, keeping SpO₂ above 90% (ideally 92% or more)", ok: true, why: "Give oxygen when SpO₂ is below 90%." },
        { t: "Ampicillin 50 mg/kg IV 6-hourly (400 mg) plus gentamicin 7.5 mg/kg once daily (60 mg)", ok: true, why: "Severe pneumonia: at least 5 days." },
        { t: "Paracetamol 15 mg/kg (120 mg) for fever", ok: true, why: "6–8-hourly." },
        { t: "Small frequent feeds or NG feeds if she tires; IV fluids only if unable to drink", ok: true, why: "Continue breastfeeding where possible." },
        { t: "Cough syrup with codeine", ok: false, harm: 15, why: "Avoid cough remedies with codeine, atropine or alcohol." },
        { t: "Oral amoxicillin at home", ok: false, harm: 25, why: "She needs admission." }
      ] },
      { type: "history", q: "Now ask her mother.", items: [
        { t: "Vaccination record", a: "<b>Missed the last pneumococcal and Hib doses.</b>", k: "key", why: "Hib and pneumococcal disease are vaccine-preventable.", sec: "overview" },
        { t: "Breastfed? Smoke at home?", a: "Breastfed; they cook on a wood fire indoors.", k: "ok", why: "Indoor smoke is a risk factor.", sec: "overview" },
        { t: "Anyone with a long cough at home?", a: "No.", k: "ok", why: "Think TB if not improving.", sec: "ddx" },
        { t: "Sudden choking episode?", a: "No.", k: "ok", why: "Foreign body is a mimic.", sec: "ddx" },
        { t: "Born early? Birth weight?", a: "Term, 3 kg.", k: "ok", why: "Prematurity is a risk factor.", sec: "overview" },
        { t: "Favourite toy", a: "A cloth yak.", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Which tests?", items: [
        { t: "Blood culture before antibiotics", tier: 2, tat: 2880, a: "S. pneumoniae.", k: "key", why: "Severe pneumonia before antibiotics.", sec: "invest" },
        { t: "Chest X-ray", tier: 1, tat: 30, a: "<b>Right-sided consolidation.</b>", img: IMG.rml, k: "key", why: "Severe disease.", sec: "invest" },
        { t: "Full blood count", tier: 1, tat: 30, a: "White cells 19.", k: "ok", why: "Severe or hospitalised children.", sec: "invest" },
        { t: "Malaria test", tier: 1, tat: 15, a: "Negative.", k: "ok", why: "Where endemic.", sec: "ddx" },
        { t: "Viral swab", tier: 3, tat: 1440, a: "Not available.", k: "low", why: "Not needed to start treatment." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why does chest indrawing appear so readily in infants?", sec: "patho", options: [
        { t: "A compliant chest wall sucks in when stiff, filled lungs make breathing hard", ok: true, why: "Indrawing is a reliable sign of increased work." },
        { t: "Weak abdominal muscles", ok: false, why: "Not the mechanism." },
        { t: "Fever alone", ok: false, why: "No." },
        { t: "It is normal in all infants", ok: false, why: "Not with pneumonia." }
      ] },
      { type: "choose", tag: "48 hours", scene: "<p><b>48 hours later</b> she still has high fever and is breathing harder. The repeat X-ray shows this.</p>", img: IMG.effusion, vitals: { Temp: "39.6 °C", RR: "70" }, q: "What do you think, and do?", sec: "manage", heal: 10, options: [
        { t: "Effusion/empyema, possibly staphylococcal: drain it, and switch to cloxacillin 50 mg/kg 6-hourly plus gentamicin (about 3 weeks)", ok: true, why: "Not improving at 48 h: think staph, empyema, TB, HIV, foreign body." },
        { t: "Keep the same antibiotics and wait a week", ok: false, harm: 20, why: "Reassess at 48 hours." },
        { t: "Add salbutamol", ok: false, harm: 5, why: "Only for wheeze." },
        { t: "Discharge on oral amoxicillin", ok: false, harm: 30, why: "She is worsening." }
      ] },
      { type: "choose", tag: "Non-responder", multi: true, q: "Which other causes of a non-responding pneumonia should you check? Select all that apply.", sec: "manage", options: [
        { t: "Tuberculosis", ok: true, why: "Xpert on gastric aspirate; contact history." },
        { t: "HIV", ok: true, why: "HIV test in severe or non-responding pneumonia." },
        { t: "Inhaled foreign body", ok: true, why: "Sudden choking, one-sided signs." },
        { t: "Teething", ok: false, why: "Not a cause." }
      ] },
      { type: "choose", tag: "A different child", scene: "<p><b>A different child</b>, 18 months: cough and fever 3 days, RR 52, mild lower chest indrawing, drinking well, alert, SpO₂ 95%.</p>", q: "What is right?", sec: "manage", options: [
        { t: "Non-severe pneumonia: oral amoxicillin 40 mg/kg per dose twice daily for 5 days at home; review after 3 days or at once if worse", ok: true, why: "WHO dose; chest indrawing needs 5 days, not 3. Bhutan IMNCI 2025 also treats at home for 5 days (25 mg/kg twice daily). The STG 2024 uses 15 mg/kg 8-hourly and refers for chest indrawing." },
        { t: "Admit for IV ampicillin and gentamicin", ok: false, why: "No danger signs and SpO₂ normal." },
        { t: "No antibiotic: just a cold", ok: false, harm: 20, why: "Fast breathing at 1–5 years is 40 or more: pneumonia." },
        { t: "Chest X-ray and bloods before deciding", ok: false, why: "Do not over-investigate an alert, well child." }
      ] },
      { type: "choose", tag: "Prevention", q: "Before discharge, what prevents the next one?", sec: "overview", options: [
        { t: "Catch up her Hib and pneumococcal vaccines; reduce indoor smoke; continue breastfeeding", ok: true, why: "Vaccination, breastfeeding and clean air." },
        { t: "Monthly antibiotics", ok: false, harm: 10, why: "No." },
        { t: "Stop breastfeeding", ok: false, harm: 15, why: "Breastfeeding protects." },
        { t: "Nothing can prevent pneumonia", ok: false, why: "Much of it is preventable." }
      ] }
    ],
    debrief: `<ul><li><b>Count the rate for a full minute:</b> 60 or more under 2 months, 50 or more at 2–11 months, 40 or more at 1–5 years; look for indrawing.</li>
      <li><b>Severe</b> = danger sign, stridor when calm, or SpO₂ under 90% → admit, oxygen, ampicillin 50 mg/kg 6-hourly + gentamicin 7.5 mg/kg daily for at least 5 days.</li>
      <li><b>Non-severe:</b> amoxicillin 40 mg/kg/dose BD for 5 days (always 5 with chest indrawing); review at 3 days.</li>
      <li><b>No better at 48 h:</b> staph, empyema, TB, HIV, foreign body. Staph: cloxacillin + gentamicin.</li>
      <li><b>Prevent:</b> Hib and pneumococcal vaccines, breastfeeding, less indoor smoke.</li></ul>`
  });

  /* ===================== 30. Complicated severe acute malnutrition ===================== */
  add({
    id: "sam-gasa", chapter: "sam-child", chapterTitle: "Severe Acute Malnutrition — Children",
    title: "Cold, small and sleepy", teaser: "A toddler from a remote village with 10 days of diarrhoea refuses food.", specialty: "Paediatrics", hue: 90, level: 3, diff: 4, band: 5,
    badge: "Ten Steps", diagnosis: "Complicated severe acute malnutrition (marasmus) with hypothermia, hypoglycaemia and probable infection",
    patient: "Girl, 16 months", setting: "District hospital",
    vitals: { Temp: "34.8 °C", Weight: "6.2 kg", MUAC: "108 mm" }, start: 45, target: 45,
    decay: { grace: 40, every: 10, drop: 6, why: "Hypoglycaemia and cold went untreated." },
    intro: "<p>A 16-month-old girl from a remote village in Gasa is carried in. She has had <b>diarrhoea for 10 days</b>. She is very thin and sleepy.</p>",
    stages: [
      { type: "exam", q: "Assess her.", hint: "Each step takes about 1 minute.", items: [
        { t: "MUAC and weight", a: "<b>MUAC 108 mm</b>, weight 6.2 kg.", img: IMG.muac, k: "key", min: 1, why: "MUAC under 115 mm (6–59 months) = SAM.", sec: "presentation" },
        { t: "Press both feet for 3 seconds", a: "<b>No oedema.</b>", k: "key", min: 1, why: "Oedema of both feet is also SAM.", sec: "presentation" },
        { t: "Axillary temperature", a: "<b>34.8 °C.</b>", k: "key", min: 1, why: "Axillary temperature under 35 °C is hypothermia.", sec: "presentation" },
        { t: "Conscious level", a: "<b>Lethargic.</b>", k: "key", min: 1, why: "A danger sign.", sec: "presentation" },
        { t: "Hands, pulse", a: "Hands cool; pulse fast but strong; capillary refill 2 seconds.", k: "key", min: 1, why: "Cold hands with a weak fast pulse would mean shock.", sec: "presentation" },
        { t: "Eyes", a: "No Bitot's spots, cornea clear.", k: "ok", min: 1, why: "Vitamin A deficiency signs.", sec: "presentation" },
        { t: "Chest and ears", a: "Fast breathing, crackles at the left base.", k: "ok", min: 1, why: "Infection often without fever.", sec: "presentation" }
      ] },
      { type: "tests", q: "Choose your tests.", items: [
        { t: "Glucose", tier: 1, tat: 2, a: "<b>2.6 mmol/L.</b>", k: "key", why: "Always; under 3 is hypoglycaemia.", sec: "invest" },
        { t: "Haemoglobin", tier: 1, tat: 15, a: "8.4 g/dL.", k: "ok", why: "Severe anaemia changes management.", sec: "invest" },
        { t: "Urine dipstick and culture", tier: 1, tat: 10, a: "Negative.", k: "ok", why: "Infection source.", sec: "invest" },
        { t: "HIV test", tier: 1, tat: 20, a: "Negative.", k: "ok", why: "Underlying cause.", sec: "invest" },
        { t: "Chest X-ray", tier: 1, tat: 30, a: "Left lower consolidation.", k: "ok", why: "Infection; TB.", sec: "invest" },
        { t: "Appetite test with RUTF", tier: 1, tat: 30, a: "<b>Refuses it.</b>", k: "key", why: "Fails the appetite test: inpatient care.", sec: "presentation" },
        { t: "Serum sodium to guide fluids", tier: 2, tat: 60, a: "131.", k: "low", why: "Interpret sodium cautiously in SAM." }
      ] },
      { type: "choose", tag: "Classify", q: "What is this?", sec: "overview", options: [
        { t: "Complicated SAM (marasmus): danger sign, failed appetite test, hypothermia, hypoglycaemia", ok: true, why: "Needs inpatient care." },
        { t: "Moderate acute malnutrition", ok: false, harm: 15, why: "That is MUAC 115–124 mm." },
        { t: "Uncomplicated SAM for RUTF at home", ok: false, harm: 25, why: "She is lethargic and refuses RUTF." },
        { t: "Kwashiorkor", ok: false, why: "No oedema." }
      ] },
      { type: "choose", tag: "First minutes", multi: true, q: "Steps 1 and 2. Select all that apply.", sec: "manage", heal: 20, options: [
        { t: "50 mL of 10% glucose (or sucrose) orally or by NG tube now", ok: true, why: "Treat hypoglycaemia (IV 5 mL/kg 10% dextrose if unconscious)." },
        { t: "Skin-to-skin with her mother, blankets, warm room", ok: true, why: "Treat hypothermia." },
        { t: "Start F-75 feeds every 2 hours, day and night", ok: true, why: "Prevents hypoglycaemia." },
        { t: "Leave her undressed on the trolley while you write notes", ok: false, harm: 10, why: "Keep her warm: skin-to-skin, blankets, a warm room." },
        { t: "Wait until morning to feed", ok: false, harm: 25, why: "Feed 2-hourly day and night." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why can normal treatment harm her?", sec: "patho", options: [
        { t: "Reductive adaptation: a slow metabolism, weak heart and small liver capacity; cells lose potassium and gain sodium. Too much fluid, sodium, protein or early iron harms", ok: true, why: "Stabilise slowly." },
        { t: "She is allergic to milk", ok: false, why: "No." },
        { t: "Her kidneys work too well", ok: false, why: "No." },
        { t: "Normal treatment is fine", ok: false, harm: 10, why: "It can cause heart failure and refeeding syndrome." }
      ] },
      { type: "choose", tag: "Antibiotics", q: "She weighs 6.2 kg. Which antibiotics?", sec: "manage", heal: 10, options: [
        { t: "Ampicillin 50 mg/kg (310 mg) 6-hourly for 2 days then oral amoxicillin, plus gentamicin 7.5 mg/kg (46.5 mg) once daily for 7 days", ok: true, why: "Complicated SAM: antibiotics for all." },
        { t: "Amoxicillin 25–40 mg/kg 12-hourly at home", ok: false, harm: 15, why: "That is for uncomplicated SAM." },
        { t: "No antibiotics without fever", ok: false, harm: 20, why: "Infection is often without fever in SAM." },
        { t: "Gentamicin 75 mg", ok: false, harm: 20, why: "The dose is 7.5 mg/kg: 46.5 mg." }
      ] },
      { type: "choose", tag: "Dehydration", q: "She has diarrhoea and is dehydrated but not in shock. Which fluid?", sec: "manage", options: [
        { t: "ReSoMal 5 mL/kg (31 mL) every 30 minutes for 2 hours, then 5–10 mL/kg/hour", ok: true, why: "ReSoMal, not standard ORS; IV only for shock." },
        { t: "Standard ORS freely", ok: false, harm: 15, why: "Use ReSoMal, not standard ORS." },
        { t: "IV Ringer's lactate 20 mL/kg", ok: false, harm: 20, why: "IV only for shock, and then 15 mL/kg over 1 hour." },
        { t: "No fluids: feeds are enough", ok: false, harm: 15, why: "She is dehydrated." }
      ] },
      { type: "choose", tag: "Feeding", q: "How much F-75 per day?", sec: "drugs", options: [
        { t: "130 mL/kg/day: about 800 mL, in 12 feeds of about 67 mL every 2 hours", ok: true, why: "100 mL/kg/day if severe oedema." },
        { t: "F-100 at 200 mL/kg/day from day 1", ok: false, harm: 20, why: "Too much too fast: refeeding syndrome." },
        { t: "30 mL/kg/day", ok: false, harm: 15, why: "Not enough." },
        { t: "Full family meals", ok: false, harm: 15, why: "Cautious feeding first." }
      ] },
      { type: "choose", tag: "Micronutrients", q: "Her mother asks for iron syrup because she looks pale (Hb 8.4). What do you say?", sec: "manage", options: [
        { t: "Not yet: iron only once she is gaining weight. Folic acid, zinc and copper now; vitamin A only if indicated", ok: true, why: "Early iron feeds infection." },
        { t: "Start iron today", ok: false, harm: 15, why: "No iron in stabilisation." },
        { t: "Transfuse now", ok: false, harm: 15, why: "Only for Hb under 4, or under 6 with distress." },
        { t: "High-dose vitamin A for every child", ok: false, why: "Only with eye signs, measles or no dose in the past month." }
      ] },
      { type: "choose", tag: "Shock?", scene: "<p><b>A different child</b> with SAM arrives with cold hands, a weak fast pulse and lethargy: shock.</p>", q: "Which fluid?", sec: "manage", options: [
        { t: "15 mL/kg IV over 1 hour (Ringer's lactate with 5% dextrose), watching breathing and liver; blood 10 mL/kg over 3 hours if no improvement", ok: true, why: "SAM shock protocol." },
        { t: "20 mL/kg bolus over 10 minutes, repeated", ok: false, harm: 25, why: "Heart failure risk." },
        { t: "ReSoMal by mouth only", ok: false, harm: 20, why: "Shock needs IV fluid." },
        { t: "Furosemide", ok: false, harm: 20, why: "Not for shock." }
      ] },
      { type: "choose", tag: "Underlying cause", multi: true, q: "Which underlying causes should you look for? Select all that apply.", sec: "ddx", options: [
        { t: "Tuberculosis", ok: true, why: "Contact, chronic cough, no weight gain." },
        { t: "HIV", ok: true, why: "Thrush, recurrent infection." },
        { t: "Congenital heart disease", ok: true, why: "Murmur, breathless feeding." },
        { t: "Neglect or food insecurity", ok: true, why: "Social history." },
        { t: "Too much breast milk", ok: false, why: "No." }
      ] },
      { type: "choose", tag: "Rehabilitation", img: IMG.kwash, scene: "<p><b>Day 6.</b> She is warm, smiling and hungry. Her appetite has returned.</p>", q: "What next?", sec: "manage", options: [
        { t: "Move to F-100 or RUTF for catch-up growth (aim over 10 g/kg/day), add iron, play and stimulation, plan follow-up", ok: true, why: "Rehabilitation phase." },
        { t: "Stay on F-75 for 6 weeks", ok: false, why: "F-75 is for stabilisation." },
        { t: "Discharge with no follow-up", ok: false, harm: 15, why: "Follow-up is step 10." },
        { t: "Stop feeding now that she is better", ok: false, harm: 20, why: "Catch-up growth is needed." }
      ] }
    ],
    debrief: `<ul><li><b>SAM:</b> MUAC under 115 mm, weight-for-height under −3 SD, or oedema of both feet. Complicated → admit.</li>
      <li><b>Day 1:</b> glucose (50 mL 10%), warmth, antibiotics for all, ReSoMal (not ORS), F-75 130 mL/kg/day 2-hourly day and night.</li>
      <li><b>Shock:</b> 15 mL/kg over 1 hour only; watch breathing and liver.</li>
      <li><b>No iron</b> until gaining weight. Vitamin A only if indicated.</li>
      <li><b>Catch-up:</b> F-100 or RUTF, over 10 g/kg/day; treat the cause (TB, HIV, heart disease, neglect).</li></ul>`
  });

  /* ===================== 31. Category III dog bite ===================== */
  add({
    id: "rabies-bite", chapter: "rabies-adult", chapterTitle: "Dog Bites and Rabies Prevention — Adults & Children",
    title: "Bitten on the way to school", teaser: "A stray dog bit a girl's cheek and hand three hours ago.", specialty: "Infection", hue: 30, level: 1, diff: 1, band: 2,
    badge: "Rabies Shield", diagnosis: "Category III dog-bite exposure at high-risk sites",
    patient: "Girl, 7 years", setting: "Hospital, Gelephu",
    vitals: { Weight: "22 kg" }, start: 85, target: 30,
    intro: "<p>A 7-year-old girl is brought <b>3 hours after a stray dog bit her cheek and hand</b> on her way to school.</p>",
    stages: [
      { type: "history", q: "Ask about the bite.", items: [
        { t: "What animal, and where is it now?", a: "<b>A stray dog</b>; it ran off.", k: "key", why: "An animal that disappeared is high risk.", img: IMG.dog, sec: "presentation" },
        { t: "Was it provoked?", a: "<b>No</b>, it attacked as she walked past.", k: "key", why: "Unprovoked attack is high risk.", sec: "presentation" },
        { t: "Through clothes or bare skin?", a: "Bare skin.", k: "ok", why: "Affects the exposure category.", sec: "presentation" },
        { t: "Any rabies vaccine before?", a: "None.", k: "key", why: "Previously vaccinated people need a shorter schedule and no immunoglobulin.", sec: "manage" },
        { t: "Tetanus vaccines", a: "Up to date for age.", k: "ok", why: "Tetanus status.", sec: "manage" },
        { t: "Has anyone applied anything to the wound?", a: "Her grandmother put chilli and turmeric on it.", k: "ok", why: "No chilli, herbs, oil, salt or turmeric.", sec: "manage" },
        { t: "Her school grade", a: "Class 2.", k: "low", why: "Not relevant." }
      ] },
      { type: "exam", q: "Examine the wounds.", items: [
        { t: "Cheek", a: "<b>Two punctures through the skin, bleeding.</b>", k: "key", why: "Face: rich in nerves, close to the brain.", sec: "presentation" },
        { t: "Hand", a: "<b>One bleeding puncture</b> on the back of the hand.", k: "key", why: "Hands are high risk.", sec: "presentation" },
        { t: "Tendons, joints and bone of the hand", a: "Intact.", k: "ok", why: "Hand bites can involve deep structures.", sec: "presentation" },
        { t: "Other wounds", a: "None.", k: "ok", why: "Count every wound for immunoglobulin.", sec: "manage" },
        { t: "Height", a: "120 cm.", k: "low", why: "Not relevant." }
      ] },
      { type: "choose", tag: "Category", q: "Which WHO category?", sec: "overview", options: [
        { t: "Category III: bites that break the skin, at high-risk sites", ok: true, why: "Wound care + vaccine + rabies immunoglobulin." },
        { t: "Category II", ok: false, harm: 25, why: "Category II is nibbling or scratches without bleeding." },
        { t: "Category I", ok: false, harm: 30, why: "Licks on intact skin only." },
        { t: "Cannot say until the dog is watched for 10 days", ok: false, harm: 25, why: "Never delay PEP to watch the dog." }
      ] },
      { type: "choose", tag: "Wound care", q: "First step?", sec: "manage", heal: 15, options: [
        { t: "Wash and flush every wound with soap and running water for about 15 minutes, then povidone-iodine", ok: true, why: "Washing removes virus." },
        { t: "Suture the cheek straight away", ok: false, harm: 20, why: "No primary suturing; if a face wound must be closed, infiltrate immunoglobulin first and close loosely hours later." },
        { t: "Leave the chilli and turmeric on", ok: false, harm: 10, why: "Remove; clean the wound." },
        { t: "Wipe with a dry cloth", ok: false, harm: 10, why: "15 minutes of soap and water." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why must the immunoglobulin go into the wound?", sec: "patho", options: [
        { t: "Once the virus enters a nerve, antibody cannot reach it; immunoglobulin neutralises it in the wound before that", ok: true, why: "And bites near the head travel fastest." },
        { t: "Because IM injections hurt", ok: false, why: "No." },
        { t: "To stop bleeding", ok: false, why: "No." },
        { t: "It kills bacteria", ok: false, why: "It neutralises rabies virus." }
      ] },
      { type: "choose", tag: "Immunoglobulin", q: "ERIG is 40 IU/kg (max 3,000 IU); 300 IU/mL. She weighs 22 kg. How much?", sec: "drugs", heal: 10, options: [
        { t: "880 IU, about 2.9 mL, infiltrated into and around all three wounds (diluted with saline if needed)", ok: true, why: "1 mL per 7.5 kg." },
        { t: "3,000 IU for every child", ok: false, harm: 15, why: "Weight-based: 40 IU/kg." },
        { t: "88 IU", ok: false, harm: 20, why: "A tenth of the dose." },
        { t: "880 IU into the buttock", ok: false, harm: 15, why: "Infiltrate into the wounds; never the buttock." }
      ] },
      { type: "choose", tag: "Vaccine", q: "Which vaccine schedule?", sec: "manage", heal: 10, options: [
        { t: "0.1 mL intradermal at 2 sites on days 0, 3 and 7: the same dose at every age", ok: true, why: "Free and stocked to PHC level." },
        { t: "Half the adult dose because she is a child", ok: false, harm: 20, why: "Same dose for all ages and weights." },
        { t: "Wait to see if the dog is found", ok: false, harm: 25, why: "No waiting." },
        { t: "One dose only", ok: false, harm: 20, why: "Days 0, 3 and 7." }
      ] },
      { type: "choose", tag: "Antibiotic and tetanus", q: "She has deep punctures on the face and hand. Anything else?", sec: "manage", options: [
        { t: "Co-amoxiclav 15 mg/kg 8-hourly for 3–5 days; tetanus status is up to date", ok: true, why: "Prophylaxis for deep punctures and hand or face bites." },
        { t: "No antibiotic ever for dog bites", ok: false, harm: 10, why: "High-risk wounds need prophylaxis." },
        { t: "IV meropenem", ok: false, why: "Not needed." },
        { t: "Skin-test before ERIG", ok: false, why: "No skin test; keep IM adrenaline ready." }
      ] },
      { type: "choose", tag: "Notify", q: "What else must happen?", sec: "glance", options: [
        { t: "Notify the exposure to a probable rabid animal through NEWARS", ok: true, why: "Notified at once." },
        { t: "Nothing", ok: false, why: "Notifiable." },
        { t: "Wait for the dog to be tested before vaccinating", ok: false, harm: 20, why: "Never delay PEP." },
        { t: "Repeat the vaccine monthly", ok: false, why: "Days 0, 3, 7." }
      ] },
      { type: "choose", tag: "Missed dose", scene: "<p>She misses day 3 and comes on day 5.</p>", q: "What now?", sec: "manage", options: [
        { t: "Give the missed dose now and continue the schedule; do not restart", ok: true, why: "A missed dose: continue." },
        { t: "Restart from day 0", ok: false, why: "Do not restart." },
        { t: "Give double dose", ok: false, why: "Not the rule." },
        { t: "Stop: it is too late", ok: false, harm: 25, why: "Complete PEP." }
      ] },
      { type: "choose", tag: "Other exposures", multi: true, q: "Which statements are correct? Select all that apply.", sec: "overview", options: [
        { t: "A rat bite needs no rabies PEP", ok: true, why: "Rats, mice and squirrels have not been shown to transmit rabies." },
        { t: "A scratch without bleeding 2 months ago still gets PEP (vaccine)", ok: true, why: "Late presenters still get full PEP: the incubation can be very long." },
        { t: "Someone fully vaccinated before needs 1 site ID on days 0 and 3, no immunoglobulin", ok: true, why: "Previously vaccinated." },
        { t: "Pregnancy is a reason to withhold vaccine", ok: false, harm: 20, why: "Pregnancy and infancy are not contraindications." }
      ] }
    ],
    debrief: `<ul><li><b>Wash every wound</b> 15 minutes with soap and running water, then povidone-iodine. No chilli, herbs or turmeric. No primary suturing.</li>
      <li><b>Category III</b> (bite through skin, saliva on mucosa): vaccine + immunoglobulin.</li>
      <li><b>Vaccine:</b> 0.1 mL ID at 2 sites, days 0, 3, 7 — same dose at every age. Missed dose: continue.</li>
      <li><b>ERIG 40 IU/kg</b> (max 3,000) into and around every wound, by day 7.</li>
      <li><b>Never wait</b> to watch the dog. Notify via NEWARS.</li></ul>`
  });

  /* ===================== 32. Guillain–Barré syndrome ===================== */
  add({
    id: "gbs-farmer", chapter: "gbs-adult", chapterTitle: "Guillain–Barré Syndrome",
    title: "His legs gave way", teaser: "Two weeks after diarrhoea, a farmer's legs are failing, and he can only count to 12 in one breath.", specialty: "Neurology", hue: 250, level: 3, diff: 3, band: 4,
    badge: "Nerve Watch", diagnosis: "Guillain–Barré syndrome with threatened respiratory failure",
    patient: "Man, 34 years, farmer", setting: "District hospital, Dagana",
    vitals: { Pulse: "104", BP: "150/90", Weight: "60 kg" }, start: 65, target: 90,
    decay: { grace: 80, every: 20, drop: 5, why: "His breathing weakened while referral waited." },
    intro: "<p>A 34-year-old farmer had diarrhoea 2 weeks ago. For <b>4 days his legs have become weak</b>, and now he cannot stand.</p>",
    stages: [
      { type: "history", q: "Take his history.", items: [
        { t: "How did the weakness start and spread?", a: "<b>Both legs</b>, rising over 4 days; now the hands are clumsy.", k: "key", why: "Bilateral, rapidly progressive weakness.", sec: "presentation" },
        { t: "Any recent infection?", a: "<b>Diarrhoea 2 weeks ago.</b>", k: "key", why: "Infection 1–6 weeks before (Campylobacter).", sec: "overview" },
        { t: "Breathing or swallowing problems?", a: "Breathless when talking; choking on water.", k: "key", why: "Respiratory and bulbar weakness: ICU.", sec: "manage" },
        { t: "Bladder or bowel problems?", a: "None.", k: "key", why: "Early bladder dysfunction casts doubt: think of the cord.", sec: "presentation" },
        { t: "Tingling or back pain?", a: "Tingling feet and back pain.", k: "ok", why: "Can come before weakness.", sec: "presentation" },
        { t: "Pesticide use or snakebite?", a: "No.", k: "ok", why: "Organophosphate and neurotoxic snakebite are mimics.", sec: "ddx" },
        { t: "Fever at onset?", a: "No.", k: "ok", why: "Fever at onset casts doubt.", sec: "presentation" },
        { t: "His crops", a: "Cardamom.", k: "low", why: "Not relevant." }
      ] },
      { type: "exam", q: "Examine him.", items: [
        { t: "Power", a: "<b>Legs 2/5, arms 4/5</b>, symmetrical.", k: "key", why: "Marked asymmetry would cast doubt.", sec: "presentation" },
        { t: "Reflexes", a: "<b>Absent</b> in all limbs.", k: "key", why: "Reduced or absent reflexes in weak limbs.", sec: "presentation" },
        { t: "Single-breath count", a: "<b>Counts to 12.</b>", k: "key", why: "Count to 15 in one breath is the bedside threshold.", sec: "glance" },
        { t: "Face and swallowing", a: "Mild bilateral facial weakness; weak cough.", k: "key", why: "Cranial nerve and bulbar involvement.", sec: "presentation" },
        { t: "Sensory level on the trunk", a: "None.", k: "ok", why: "A sensory level suggests the spinal cord.", sec: "ddx" },
        { t: "Plantar responses", a: "Flexor.", k: "ok", why: "Extensor plantars cast doubt.", sec: "presentation" },
        { t: "Pulse and BP", a: "Pulse 104, BP 150/90, swinging.", k: "ok", why: "Autonomic instability.", sec: "presentation" }
      ] },
      { type: "tests", q: "Choose your investigations.", items: [
        { t: "Potassium", tier: 2, tat: 45, a: "4.1.", k: "key", why: "Hypokalaemic paralysis is a mimic.", sec: "invest" },
        { t: "Vital capacity (spirometer), SpO₂, blood gas", tier: 2, tat: 15, a: "<b>VC 1.0 L</b>; SpO₂ 95%; PaCO₂ normal.", k: "key", why: "Under 15–20 mL/kg or under 1 L → ICU.", sec: "invest" },
        { t: "ECG and continuous monitoring", tier: 1, tat: 5, a: "Sinus tachycardia.", k: "key", why: "Arrhythmia from autonomic involvement.", sec: "invest" },
        { t: "Glucose, CBC, creatinine, liver tests, CK", tier: 2, tat: 60, a: "Normal.", k: "ok", why: "Baseline and mimics.", sec: "invest" },
        { t: "Lumbar puncture", tier: 2, tat: 120, a: "Protein 0.9 g/L, cells 2/µL.", k: "ok", why: "Raised protein with normal cells; may be normal in the first week.", sec: "invest" },
        { t: "Nerve conduction studies", tier: 3, tat: 2880, a: "At JDWNRH: demyelinating.", k: "ok", why: "May be normal early.", sec: "invest" },
        { t: "CT head", tier: 3, tat: 120, a: "Normal.", k: "low", why: "The problem is peripheral nerves." }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is it?", sec: "overview", options: [
        { t: "Guillain–Barré syndrome with threatened respiratory failure", ok: true, why: "Post-infectious, ascending, areflexic, bulbar, single-breath count 12, VC 1 L." },
        { t: "Spinal cord compression", ok: false, why: "No sensory level or bladder problems; reflexes absent, not brisk." },
        { t: "Hypokalaemic paralysis", ok: false, why: "Potassium normal." },
        { t: "Stroke", ok: false, why: "Bilateral and areflexic." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "How did diarrhoea lead to paralysis?", sec: "patho", options: [
        { t: "Molecular mimicry: antibodies against the infection cross-react with nerve gangliosides, causing demyelination or axonal damage", ok: true, why: "Campylobacter is a classic trigger." },
        { t: "Dehydration damaged the nerves", ok: false, why: "No." },
        { t: "The bacteria invaded the spinal cord", ok: false, why: "No." },
        { t: "A toxin from the food", ok: false, why: "That is botulism, which descends with dilated pupils." }
      ] },
      { type: "choose", tag: "Where?", q: "Where should he be?", sec: "manage", heal: 15, options: [
        { t: "Refer now to the ICU at JDWNRH, before breathing fails; monitor VC and swallowing every few hours on the way", ok: true, why: "Count under 15, VC under 1 L, bulbar weakness, rapid progression." },
        { t: "General ward and review in the morning", ok: false, harm: 30, why: "About 1 in 5 need a ventilator in the first week." },
        { t: "Home with physiotherapy", ok: false, harm: 35, why: "Threatened respiratory failure." },
        { t: "Wait for nerve conduction results first", ok: false, harm: 20, why: "Refer early." }
      ] },
      { type: "choose", tag: "Immunotherapy", q: "He cannot walk 10 m and is within 2 weeks of onset. He weighs 60 kg. What treatment?", sec: "manage", heal: 10, options: [
        { t: "IVIg 0.4 g/kg daily for 5 days (24 g a day, 120 g in total), or plasma exchange 200–250 mL/kg over 5 sessions", ok: true, why: "IVIg within 2 weeks; plasma exchange within 4 weeks." },
        { t: "IV methylprednisolone", ok: false, harm: 15, why: "Steroids do not help; oral steroids worsen outcome." },
        { t: "Plasma exchange followed by IVIg", ok: false, harm: 10, why: "Do not combine." },
        { t: "IVIg 4 g/kg daily", ok: false, harm: 25, why: "Ten times the dose." }
      ] },
      { type: "choose", tag: "Supportive care", multi: true, q: "Supportive care in hospital. Select all that apply.", sec: "manage", options: [
        { t: "Intubate early, before exhaustion", ok: true, why: "Early intubation." },
        { t: "Cardiac monitoring; treat BP swings cautiously", ok: true, why: "Autonomic instability." },
        { t: "DVT prophylaxis (enoxaparin), pressure-area, eye, bladder and bowel care", ok: true, why: "Bed-bound." },
        { t: "Treat neuropathic pain; talk to him, as paralysed patients are fully aware", ok: true, why: "Communication." },
        { t: "Avoid physiotherapy until fully recovered", ok: false, why: "Early physiotherapy and rehabilitation." }
      ] },
      { type: "choose", tag: "Red flags", multi: true, q: "Which features would make you doubt GBS? Select all that apply.", sec: "presentation", options: [
        { t: "A sensory level on the trunk", ok: true, why: "Spinal cord." },
        { t: "Bladder dysfunction at onset", ok: true, why: "Spinal cord." },
        { t: "CSF cells over 50/µL", ok: true, why: "Infection or other causes." },
        { t: "Brisk reflexes and extensor plantars", ok: true, why: "Upper motor neurone." },
        { t: "Absent reflexes", ok: false, why: "Typical of GBS." }
      ] },
      { type: "choose", tag: "A child", scene: "<p><b>A different patient</b>: an 8-year-old with acute flaccid weakness of both legs.</p>", q: "What must happen the same day, besides clinical care?", sec: "glance", options: [
        { t: "Report as acute flaccid paralysis (AFP) and send 2 stool samples at least 24 hours apart within 14 days", ok: true, why: "Polio surveillance for every child under 15." },
        { t: "Nothing: GBS is not notifiable", ok: false, why: "In children it is reported as AFP." },
        { t: "Give oral polio vaccine and send home", ok: false, harm: 25, why: "No." },
        { t: "One blood sample is enough", ok: false, why: "Two stool samples." }
      ] },
      { type: "choose", tag: "Outlook", q: "His wife asks whether he will walk again.", sec: "overview", options: [
        { t: "About 80% walk independently at 6 months; recovery takes time, with rehabilitation", ok: true, why: "Mortality 3–10%; relapse 2–5%." },
        { t: "He will never walk again", ok: false, why: "Most recover." },
        { t: "He will be fine in a week", ok: false, why: "Plateau and recovery take weeks to months." },
        { t: "It will keep getting worse for years", ok: false, why: "Monophasic: nadir usually within 2 weeks." }
      ] }
    ],
    debrief: `<ul><li><b>GBS:</b> bilateral, rapidly progressive weakness with absent reflexes, often 1–6 weeks after diarrhoea or a respiratory infection.</li>
      <li><b>Breathing:</b> single-breath count under 15, VC under 15–20 mL/kg or 1 L, bulbar weakness → ICU. Refer early.</li>
      <li><b>Cannot walk 10 m:</b> IVIg 0.4 g/kg/day × 5 (within 2 weeks) or plasma exchange (within 4 weeks). No steroids; do not combine.</li>
      <li><b>Support:</b> early intubation, cardiac monitoring, DVT prophylaxis, pain, communication, rehab.</li>
      <li><b>Children:</b> report AFP with 2 stool samples.</li></ul>`
  });
})();
