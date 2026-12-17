/* Clinical Quest cases, set 45 (17 Dec 2026): district hospital cases (band 3) —
   compartment syndrome, febrile neutropenia, isoniazid poisoning,
   local anaesthetic toxicity, metastatic spinal cord compression.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Compartment syndrome ===================== */
  add({
    id: "compartment-tibia", chapter: "compartment-adult", chapterTitle: "Compartment Syndrome",
    title: "More morphine, please", teaser: "A young man with a broken tibia in a backslab keeps asking for more morphine. He screams when you move his toes. His foot pulse is fine — and that's no comfort at all.", specialty: "Orthopaedics", hue: 10, level: 3, diff: 3, band: 3,
    badge: "Pain Out of Proportion", diagnosis: "Acute compartment syndrome of the leg",
    patient: "Man, 28 years", setting: "District hospital",
    vitals: { Pulse: "108", BP: "124/70", Temp: "37.1 °C" }, start: 50, target: 34,
    objectives: [
      { t: "Recognise early compartment syndrome", stages: [3] },
      { t: "Release constrictions, position the limb", stages: [4] },
      { t: "Fasciotomy and rhabdomyolysis", stages: [5, 7] }
    ],
    pitfalls: [
      { id: "wait-pulseless", t: "Waiting for pallor or pulselessness." },
      { id: "elevate-high", t: "Elevating the limb high." },
      { id: "more-opioid", t: "Masking rising pain with more opioid." }
    ],
    intro: "<p>A 28-year-old with a <b>tibial shaft fracture</b> in a backslab after a road crash has <b>escalating pain</b> 6 hours after admission despite morphine.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pain pattern", a: "<b>Worse and worse; more than the fracture should cause.</b>", k: "key", why: "Pain out of proportion.", sec: "glance" },
        { t: "Analgesia need", a: "<b>Three extra morphine doses.</b>", k: "key", why: "Rising need is a warning.", sec: "drugs" },
        { t: "Numbness", a: "Tingling between first and second toes.", k: "ok", why: "Deep peroneal nerve.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Passive toe stretch", a: "<b>Screams on passive toe extension.</b>", k: "key", why: "Early sign.", sec: "glance" },
        { t: "Calf", a: "<b>Tense, woody.</b>", k: "key", why: "Raised pressure.", sec: "glance" },
        { t: "Foot pulses", a: "Present.", k: "ok", why: "Pulses persist until late.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Compartment pressure (if available)", tier: 2, tat: 15, a: "<b>48 mmHg; diastolic 70 (ΔP 22).</b>", k: "key", why: "ΔP < 30 supports diagnosis.", sec: "glance" },
        { t: "CK, creatinine, potassium", tier: 2, tat: 60, a: "CK 6,200.", k: "ok", why: "Rhabdomyolysis.", sec: "manage" }
      ] },
      { type: "choose", tag: "Recognise", q: "Escalating pain, pain on passive stretch, tense calf, pulses present.", sec: "glance",
        teach: "Early: pain out of proportion, pain on passive stretch. Late: pallor, pulselessness, paralysis — too late. Tibia is the commonest site.",
        options: [
          { t: "Acute compartment syndrome — the pulse doesn't exclude it", ok: true, why: "Early signs present; pulses persist until late.", ref: "Chapter" },
          { t: "Normal fracture pain — more morphine", ok: false, harm: 25, pit: "more-opioid", why: "Rising need is a warning." },
          { t: "Wait until the foot is pale", ok: false, harm: 30, pit: "wait-pulseless", why: "Pallor and pulselessness come too late." },
          { t: "DVT", ok: false, harm: 15, why: "Pain on passive stretch with tense calf." }
        ] },
      { type: "choose", tag: "First", q: "Immediate actions?", sec: "manage", heal: 15,
        teach: "Remove all constrictions to skin (split cast and dressings); limb at heart level (not elevated); oxygen; maintain normal BP.",
        options: [
          { t: "Split backslab and dressings to skin, limb at heart level, oxygen, maintain BP, call surgeon", ok: true, why: "Lowers pressure while surgery is arranged.", ref: "Chapter" },
          { t: "Elevate the leg high on pillows", ok: false, harm: 20, pit: "elevate-high", why: "High elevation reduces perfusion." },
          { t: "Tighter backslab", ok: false, harm: 25, why: "Increases compartment pressure." },
          { t: "Ice and wait", ok: false, harm: 20, pit: "wait-pulseless", why: "Delay causes muscle necrosis." }
        ] },
      { type: "choose", tag: "Definitive", q: "Pain persists after splitting the backslab.", sec: "manage",
        teach: "Emergency fasciotomy (leg: two-incision four-compartment) ideally within 6 h; wounds open; delayed closure or graft.",
        options: [
          { t: "Emergency four-compartment fasciotomy, ideally within 6 hours", ok: true, why: "Fasciotomy saves muscle and nerve.", ref: "Chapter" },
          { t: "Observe overnight", ok: false, harm: 30, pit: "wait-pulseless", why: "Muscle necrosis begins within 4–6 h." },
          { t: "Single small incision", ok: false, harm: 15, why: "All four compartments need release." },
          { t: "Steroids", ok: false, harm: 15, why: "Steroids are not a treatment here." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do pulses persist?", sec: "patho",
        teach: "Compartment pressure rises → venous outflow and capillary perfusion fail long before arterial pressure is exceeded → muscle and nerve necrosis within 4–6 h.",
        options: [
          { t: "Capillary flow fails at pressures well below arterial pressure", ok: true, why: "So a palpable pulse misleads.", ref: "Chapter" },
          { t: "The artery is not involved", ok: false, why: "Capillary perfusion fails first." },
          { t: "Pulses are always lost", ok: false, harm: 10, why: "Loss of pulses is a late sign." },
          { t: "Swelling protects the artery", ok: false, why: "Capillary failure is key." }
        ] },
      { type: "choose", tag: "After", q: "After fasciotomy CK is 6,200 and urine is dark.", sec: "manage",
        teach: "Rhabdomyolysis: Ringer's lactate by urine output; monitor potassium and kidneys.",
        options: [
          { t: "IV Ringer's lactate to a good urine output, monitor potassium and creatinine", ok: true, why: "Protects kidneys from myoglobin.", ref: "Chapter" },
          { t: "Restrict fluids", ok: false, harm: 20, why: "Restricting fluid risks kidney injury." },
          { t: "Furosemide alone", ok: false, harm: 15, why: "Fluids come first in rhabdomyolysis." },
          { t: "Ignore — common after surgery", ok: false, harm: 20, why: "Hyperkalaemia and AKI risk." }
        ] }
    ],
    debrief: `<ul><li><b>Early:</b> pain out of proportion, pain on passive stretch, rising analgesia need.</li>
      <li><b>Pulses persist</b> — pallor, pulselessness, paralysis are too late.</li>
      <li><b>Split cast to skin;</b> limb at heart level.</li>
      <li><b>Fasciotomy</b> ideally within 6 h; manage rhabdomyolysis.</li></ul>`
  });

  /* ===================== 2. Febrile neutropenia ===================== */
  add({
    id: "neutropenic-fever", chapter: "febrile-neutropenia", chapterTitle: "Febrile neutropenia (neutropenic sepsis)",
    title: "Fever ten days after chemo", teaser: "A woman home in her district after chemotherapy at JDWNRH has a fever of 38.6 °C. She looks quite well. The lab says the blood count will take two hours. Don't wait.", specialty: "Oncology", hue: 320, level: 3, diff: 3, band: 3,
    badge: "Door to Needle 60", diagnosis: "Febrile neutropenia",
    patient: "Woman, 48 years", setting: "District hospital",
    vitals: { Temp: "38.6 °C", Pulse: "106", BP: "112/70", RR: "20" }, start: 45, target: 136,
    objectives: [
      { t: "Treat as neutropenic sepsis", stages: [3] },
      { t: "Antibiotic within one hour", stages: [4] },
      { t: "Risk-assess and handle persistent fever", stages: [6] }
    ],
    pitfalls: [
      { id: "wait-fbc", t: "Waiting for the blood count before antibiotics." },
      { id: "change-abx", t: "Changing antibiotics for fever alone." }
    ],
    intro: "<p>A 48-year-old had <b>chemotherapy for breast cancer 10 days ago</b> at JDWNRH. Today she has a <b>fever of 38.6 °C</b>. She looks reasonably well.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "When was chemotherapy?", a: "<b>10 days ago.</b>", k: "key", why: "Within 6 weeks = neutropenic sepsis until proved otherwise.", sec: "glance" },
        { t: "Source symptoms", a: "Sore mouth; no cough or urinary symptoms.", k: "ok", why: "Source.", sec: "glance" },
        { t: "Central line", a: "None.", k: "ok", why: "Line infection.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Perfusion", a: "<b>Warm; CRT 2 s; BP 112/70.</b>", k: "key", why: "Shock adds gentamicin and fluids.", sec: "manage" },
        { t: "Mouth, skin", a: "Mucositis.", k: "ok", why: "Source.", sec: "glance" },
        { t: "Chest", a: "Clear.", k: "ok", why: "Source.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Blood cultures (≥ 2 sets)", tier: 2, tat: 2880, a: "Taken.", k: "key", why: "Before antibiotics but don't delay them.", sec: "manage" },
        { t: "FBC", tier: 2, tat: 120, a: "<b>Neutrophils 0.3 × 10⁹/L (later).</b>", k: "key", why: "Confirms; don't wait for it.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Fever 10 days after chemo, looks well.", sec: "glance",
        teach: "Chemotherapy in last 6 weeks + fever > 38 °C or septic look = neutropenic sepsis until proved otherwise. Neutropenia ≤ 0.5 × 10⁹/L.",
        options: [
          { t: "Neutropenic sepsis until proved otherwise — treat now", ok: true, why: "Looking well doesn't exclude it.", ref: "NICE CG151" },
          { t: "Viral fever — paracetamol and home", ok: false, harm: 30, pit: "wait-fbc", why: "Neutropenic sepsis can kill within hours." },
          { t: "Wait for the blood count", ok: false, harm: 25, pit: "wait-fbc", why: "Antibiotics within 1 hour regardless." },
          { t: "Refer to JDWNRH by bus tomorrow", ok: false, harm: 25, why: "Treat here first, then refer." }
        ] },
      { type: "choose", tag: "Antibiotic", q: "Which antibiotic, and when?", sec: "manage", heal: 15,
        teach: "Piperacillin-tazobactam 4.5 g IV within 1 hour (NICE) — alone as first drug. Shock: fluids, add gentamicin; vancomycin for line/MRSA/skin infection. Non-severe penicillin allergy: meropenem.",
        options: [
          { t: "Piperacillin-tazobactam 4.5 g IV within 1 hour, after cultures, without waiting for the count", ok: true, why: "Door-to-needle under 60 minutes.", ref: "NICE CG151" },
          { t: "Oral amoxicillin", ok: false, harm: 25, why: "IV broad-spectrum needed." },
          { t: "Wait for FBC then decide", ok: false, harm: 25, pit: "wait-fbc", why: "Delay raises mortality sharply." },
          { t: "Piperacillin-tazobactam 45 g", ok: false, harm: 30, why: "A tenfold error — the dose is 4.5 g." }
        ] },
      { type: "choose", tag: "Why?", q: "Why can't she 'look septic' early?", sec: "patho",
        teach: "Without neutrophils there is little inflammation — few local signs, no pus; fever may be the only sign before sudden collapse.",
        options: [
          { t: "Without neutrophils, inflammation and local signs are blunted — fever may be the only clue", ok: true, why: "Explains treating on fever alone.", ref: "Chapter" },
          { t: "Chemotherapy cures infections", ok: false, why: "Chemotherapy suppresses defences." },
          { t: "She isn't infected", ok: false, harm: 10, why: "Infection is presumed until excluded." },
          { t: "Fever is a drug reaction", ok: false, why: "Assume infection, not a drug reaction." }
        ] },
      { type: "choose", tag: "Day 3", scene: "<p><b>Day 3</b>: still febrile at 38.2 °C, stable, cultures negative.</p>", q: "Change antibiotics?", sec: "manage",
        teach: "Don't change antibiotics for persistent fever alone if stable (NICE). Deteriorating or positive culture → escalate. Fever after 4–7 days → think fungus. MASCC ≥ 21 → oral step-down option.",
        options: [
          { t: "No — continue if stable; escalate only if deteriorating or culture positive; think fungus after day 4–7", ok: true, why: "Avoids unnecessary escalation.", ref: "NICE; Merck" },
          { t: "Switch to meropenem + vancomycin for fever alone", ok: false, harm: 15, pit: "change-abx", why: "Not for stable persistent fever." },
          { t: "Stop all antibiotics", ok: false, harm: 25, why: "Still neutropenic and febrile." },
          { t: "Add steroids", ok: false, harm: 15, why: "Steroids have no role here." }
        ] }
    ],
    debrief: `<ul><li><b>Chemo in 6 weeks + fever</b> = neutropenic sepsis until proved otherwise.</li>
      <li><b>Piperacillin-tazobactam 4.5 g IV within 1 hour</b> — don't wait for the count.</li>
      <li><b>Shock:</b> fluids, add gentamicin.</li>
      <li><b>Stable persistent fever:</b> don't change; fungus after day 4–7; MASCC for step-down.</li></ul>`
  });

  /* ===================== 3. Isoniazid poisoning ===================== */
  add({
    id: "isoniazid-teen", chapter: "isoniazid-poisoning", chapterTitle: "Isoniazid (INH) poisoning",
    title: "Fitting after the TB tablets", teaser: "A teenager swallowed a strip of her mother's TB tablets. She's fitting and diazepam isn't working. The antidote is a vitamin — in gram doses.", specialty: "Toxicology", hue: 150, level: 3, diff: 3, band: 3,
    badge: "Gram for Gram", diagnosis: "Isoniazid poisoning",
    patient: "Girl, 15 years, 45 kg", setting: "District hospital",
    vitals: { Pulse: "130", RR: "28, deep", SpO2: "92%", GCS: "seizing" }, start: 40, target: 35,
    objectives: [
      { t: "Recognise the INH triad", stages: [3] },
      { t: "Pyridoxine plus benzodiazepine", stages: [4] },
      { t: "Correct acidosis and prevent", stages: [6] }
    ],
    pitfalls: [
      { id: "no-pyridoxine", t: "Benzodiazepines alone without pyridoxine." },
      { id: "dose-error", t: "Pyridoxine dose errors." }
    ],
    intro: "<p>A 15-year-old (45 kg) swallowed <b>a strip of her mother's isoniazid</b> an hour ago. She is <b>fitting</b> and has had diazepam twice without effect.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "What and how much", a: "<b>About 10 × 300 mg isoniazid (3 g).</b>", k: "key", why: "Pyridoxine gram for gram.", sec: "glance" },
        { t: "Who has TB at home?", a: "Mother on treatment.", k: "ok", why: "Source; contact screening.", sec: "glance" },
        { t: "Intent", a: "After a quarrel.", k: "key", why: "Self-harm care.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Seizure", a: "<b>Generalised, recurrent.</b>", k: "key", why: "Refractory to benzodiazepines.", sec: "glance" },
        { t: "Breathing", a: "<b>Deep, rapid.</b>", k: "key", why: "Metabolic acidosis.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Venous gas", tier: 2, tat: 15, a: "<b>pH 6.95; lactate 12.</b>", k: "key", why: "Severe acidosis.", sec: "glance" },
        { t: "Glucose", tier: 1, tat: 2, a: "7.0 mmol/L.", k: "key", why: "Exclude hypoglycaemia.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Refractory seizures, coma, acidosis after TB tablets.", sec: "glance",
        teach: "INH triad: seizures, coma, acidosis (Merck). Benzodiazepines alone often fail.",
        options: [
          { t: "Isoniazid poisoning — seizures refractory without pyridoxine", ok: true, why: "This is the classic INH triad.", ref: "Merck" },
          { t: "Epilepsy", ok: false, harm: 20, pit: "no-pyridoxine", why: "Overdose explains seizures." },
          { t: "Hypoglycaemia", ok: false, why: "Her glucose is normal on testing." },
          { t: "Meningitis", ok: false, harm: 15, why: "The ingestion explains it." }
        ] },
      { type: "choose", tag: "Antidote", q: "She took about 3 g. Dose?", sec: "manage", heal: 15,
        teach: "Pyridoxine IV gram for gram (3 g), or 5 g if amount unknown (child 70 mg/kg up to 5 g), with a benzodiazepine. IV pyridoxine rarely stocked — crushed tablets via NG is a fallback.",
        options: [
          { t: "Pyridoxine 3 g IV (gram for gram) with diazepam; crushed tablets by NG if IV unavailable", ok: true, why: "Restores GABA and stops seizures.", ref: "Merck; chapter" },
          { t: "Pyridoxine 30 mg", ok: false, harm: 30, pit: "dose-error", why: "A hundredfold under-dose — gram for gram." },
          { t: "Third diazepam dose only", ok: false, harm: 25, pit: "no-pyridoxine", why: "Benzodiazepines fail without pyridoxine." },
          { t: "Phenytoin", ok: false, harm: 20, pit: "no-pyridoxine", why: "Ineffective in INH seizures." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does INH cause seizures?", sec: "patho",
        teach: "INH depletes pyridoxine (vitamin B6), needed to make GABA; low GABA → seizures that resist benzodiazepines (which need GABA to work).",
        options: [
          { t: "It depletes vitamin B6, so the brain can't make GABA", ok: true, why: "Explains pyridoxine as antidote.", ref: "Merck" },
          { t: "It stimulates the heart", ok: false, why: "The mechanism is GABA depletion." },
          { t: "It lowers glucose", ok: false, why: "Glucose is unaffected; GABA falls." },
          { t: "Allergy", ok: false, why: "Pharmacological toxicity." }
        ] },
      { type: "choose", tag: "Acidosis", q: "Seizures stop; pH 6.95. Next?", sec: "manage",
        teach: "Sodium bicarbonate for acidosis; activated charcoal if early and airway safe; observe ≥ 6 h; keep TB drugs locked from children; mental health assessment.",
        options: [
          { t: "Sodium bicarbonate for acidosis, observe at least 6 hours, mental health assessment, safe storage advice", ok: true, why: "This completes safe care.", ref: "Merck; chapter" },
          { t: "Discharge when seizures stop", ok: false, harm: 25, why: "Observe for at least 6 hours." },
          { t: "Give more isoniazid later", ok: false, harm: 25, why: "More isoniazid is obviously harmful." },
          { t: "Ignore the acidosis", ok: false, harm: 20, why: "pH 6.95 is life-threatening." }
        ] }
    ],
    debrief: `<ul><li><b>INH triad:</b> seizures, coma, acidosis.</li>
      <li><b>Pyridoxine</b> IV gram for gram, or 5 g if unknown (child 70 mg/kg up to 5 g) + benzodiazepine.</li>
      <li><b>Bicarbonate</b> for acidosis; observe ≥ 6 h.</li>
      <li><b>Lock away TB drugs;</b> self-harm care.</li></ul>`
  });

  /* ===================== 4. Local anaesthetic toxicity ===================== */
  add({
    id: "last-lignocaine", chapter: "local-anaesthetic-toxicity", chapterTitle: "Local anaesthetic safe doses and toxicity (LAST)",
    title: "Tingling lips", teaser: "You're suturing a long laceration. You've used a lot of lignocaine. The patient says his lips are tingling — then his eyes roll back. Count the milligrams before, not after.", specialty: "Emergency", hue: 180, level: 3, diff: 3, band: 3,
    badge: "Lipid Rescue", diagnosis: "Local anaesthetic systemic toxicity",
    patient: "Man, 60 kg", setting: "District hospital",
    vitals: { Pulse: "54", BP: "86/50", SpO2: "93%" }, start: 45, target: 16,
    objectives: [
      { t: "Calculate a safe dose", stages: [3] },
      { t: "Recognise and treat LAST", stages: [4] },
      { t: "Lipid emulsion doses", stages: [6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Dose errors." },
      { id: "continue-inject", t: "Continuing to inject." },
      { id: "stop-cpr", t: "Stopping CPR early." }
    ],
    intro: "<p>You plan to repair a <b>long scalp laceration</b> on a 60 kg man with <b>1% lignocaine (plain)</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Weight", a: "<b>60 kg.</b>", k: "key", why: "Maximum dose by weight.", sec: "glance" },
        { t: "Heart disease, other local anaesthetic today", a: "None.", k: "ok", why: "Cumulative dose.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Wound", a: "<b>12 cm scalp laceration.</b>", k: "key", why: "Large volume needed.", sec: "glance" },
        { t: "Baseline vitals", a: "Normal.", k: "ok", why: "Baseline.", sec: "glance" }
      ] },
      { type: "tests", q: "Before injecting.", items: [
        { t: "Calculate the maximum mL", tier: 1, tat: 1, a: "<b>3 mg/kg × 60 = 180 mg = 18 mL of 1%.</b>", k: "key", why: "Calculate before injecting.", sec: "glance" },
        { t: "Locate the lipid pack", tier: 1, tat: 1, a: "In the resus room.", k: "ok", why: "Be ready.", sec: "manage" }
      ] },
      { type: "choose", tag: "Max dose", q: "Maximum plain 1% lignocaine for 60 kg?", sec: "glance",
        teach: "Lignocaine plain 3 mg/kg (max 200 mg); with adrenaline 7 mg/kg; bupivacaine 2 mg/kg. 1% = 10 mg/mL.",
        options: [
          { t: "180 mg = 18 mL of 1% (3 mg/kg)", ok: true, why: "Correct weight-based maximum.", ref: "Chapter; NEML" },
          { t: "180 mL of 1%", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — the maximum is 18 mL." },
          { t: "As much as needed", ok: false, harm: 25, pit: "dose-error", why: "Always calculate the maximum." },
          { t: "7 mg/kg plain", ok: false, harm: 20, pit: "dose-error", why: "7 mg/kg is with adrenaline." }
        ] },
      { type: "choose", tag: "LAST", scene: "<p>Midway, he says his <b>lips are tingling</b>, becomes agitated and has a seizure; pulse 54, BP 86/50.</p>", vitals: { Pulse: "54", BP: "86/50" }, q: "What now?", sec: "manage", heal: 15,
        teach: "Stop injecting; call for help, arrest trolley and lipid pack; 100% oxygen, airway; IV access; small incremental benzodiazepine for seizures; consider lipid; treat hypotension and arrhythmia.",
        options: [
          { t: "Stop injecting, call for help and lipid, 100% oxygen, IV access, midazolam 1–2 mg increments, give lipid", ok: true, why: "Follows the AAGBI LAST protocol.", ref: "AAGBI" },
          { t: "Finish the suture quickly", ok: false, harm: 25, pit: "continue-inject", why: "Stop injecting immediately." },
          { t: "Inject more to calm him", ok: false, harm: 35, pit: "continue-inject", why: "More drug worsens toxicity." },
          { t: "Midazolam 20 mg bolus", ok: false, harm: 25, why: "Give benzodiazepine in small increments." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do tingling lips come before collapse?", sec: "patho",
        teach: "Sodium channel blockade affects the brain first (perioral tingling, agitation, seizures) then the heart (bradycardia, arrhythmia, collapse); bupivacaine most cardiotoxic.",
        options: [
          { t: "Sodium channel block affects the brain at lower levels and the heart at higher levels", ok: true, why: "Warning signs give time to act.", ref: "AAGBI; chapter" },
          { t: "Allergy", ok: false, why: "This is toxicity, not allergy." },
          { t: "Anxiety", ok: false, harm: 10, why: "Tingling lips are an early toxicity sign." },
          { t: "Adrenaline effect", ok: false, why: "The cause is sodium channel block." }
        ] },
      { type: "choose", tag: "Lipid", q: "Lipid 20% doses for 60 kg?", sec: "drugs",
        teach: "Lipid 20%: 1.5 mL/kg over 1 min (60 kg → 90 mL), then 15 mL/kg/h (900 mL/h); max 12 mL/kg (720 mL). Arrest: continuous CPR — recovery may take > 1 h.",
        options: [
          { t: "90 mL bolus over 1 minute, then 900 mL/h, maximum 720 mL; continue CPR for > 1 hour if arrested", ok: true, why: "Weight-based AAGBI doses.", ref: "AAGBI" },
          { t: "900 mL bolus", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — bolus is 1.5 mL/kg." },
          { t: "Stop CPR after 10 minutes", ok: false, harm: 30, pit: "stop-cpr", why: "Recovery may take over an hour." },
          { t: "Propofol instead of lipid", ok: false, harm: 20, why: "Propofol isn't lipid rescue." }
        ] }
    ],
    debrief: `<ul><li><b>Calculate before injecting:</b> lignocaine 3 mg/kg (max 200 mg), with adrenaline 7 mg/kg, bupivacaine 2 mg/kg; 1% = 10 mg/mL.</li>
      <li><b>LAST:</b> tingling lips, agitation, seizures, arrhythmia, collapse.</li>
      <li><b>Stop,</b> help, oxygen, benzodiazepine increments, lipid.</li>
      <li><b>Lipid 20%:</b> 1.5 mL/kg, then 15 mL/kg/h, max 12 mL/kg; long CPR.</li></ul>`
  });

  /* ===================== 5. Metastatic cord compression ===================== */
  add({
    id: "mscc-paro", chapter: "cord-compression-adult", chapterTitle: "Spinal Cord Compression (non-TB) — Adults",
    title: "Heavy legs, old cancer", teaser: "A woman treated for breast cancer three years ago has a month of night-time back pain and, for two days, heavy legs. Whether she walks again depends on what you do today.", specialty: "Oncology", hue: 300, level: 3, diff: 3, band: 3,
    badge: "Walk In, Walk Out", diagnosis: "Metastatic spinal cord compression",
    patient: "Woman, 52 years", setting: "District hospital, Paro",
    vitals: { Pulse: "84", BP: "132/80", Temp: "36.8 °C" }, start: 50, target: 19,
    objectives: [
      { t: "Recognise MSCC red flags", stages: [3] },
      { t: "Dexamethasone, immobilise, MRI", stages: [4] },
      { t: "Know other causes", stages: [6] }
    ],
    pitfalls: [
      { id: "delay-mscc", t: "Delaying steroids or imaging." },
      { id: "dose-error", t: "Dose errors." },
      { id: "miss-abscess", t: "Missing epidural abscess or cauda equina." }
    ],
    intro: "<p>A 52-year-old treated for <b>breast cancer 3 years ago</b> has <b>4 weeks of thoracic back pain waking her at night</b>; for 2 days her <b>legs feel heavy</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pain features", a: "<b>Night pain, worse on coughing.</b>", k: "key", why: "Red flags.", sec: "glance" },
        { t: "Bladder, bowel", a: "Slight hesitancy.", k: "key", why: "Autonomic involvement.", sec: "glance" },
        { t: "Fever", a: "None.", k: "ok", why: "Epidural abscess.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Power", a: "<b>4/5 in both legs.</b>", k: "key", why: "Still walking — best prognosis.", sec: "glance" },
        { t: "Sensory level", a: "<b>T8.</b>", k: "key", why: "Cord level.", sec: "glance" },
        { t: "Spine", a: "Tender T8.", k: "ok", why: "Level.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "MRI whole spine (JDWNRH)", tier: 3, tat: 1440, a: "<b>T8 metastasis compressing the cord.</b>", k: "key", why: "Within 24 h.", sec: "manage" },
        { t: "Glucose", tier: 1, tat: 2, a: "5.8 mmol/L.", k: "ok", why: "Before steroids.", sec: "manage" }
      ] },
      { type: "choose", tag: "Recognise", q: "Old cancer, night back pain, bilateral leg weakness, sensory level.", sec: "glance",
        teach: "Treat back pain with neurological symptoms in a cancer patient as an oncological emergency; walking outcome depends on walking at diagnosis.",
        options: [
          { t: "Suspected metastatic spinal cord compression — oncological emergency", ok: true, why: "These are classic MSCC red flags.", ref: "NICE NG234" },
          { t: "Mechanical back pain — physio", ok: false, harm: 30, pit: "delay-mscc", why: "Neurological signs plus cancer history." },
          { t: "Anxiety", ok: false, harm: 25, pit: "delay-mscc", why: "Sensory level is objective." },
          { t: "Review in 2 weeks", ok: false, harm: 30, pit: "delay-mscc", why: "She may become paraplegic." }
        ] },
      { type: "choose", tag: "Act", q: "Immediate management?", sec: "manage", heal: 15,
        teach: "Dexamethasone 16 mg now, then 16 mg daily; monitor glucose; PPI; lie flat if unstable; analgesia; MRI whole spine within 24 h; surgery or radiotherapy within 24 h. Don't wait for transfer before starting steroids.",
        options: [
          { t: "Dexamethasone 16 mg now with omeprazole and glucose monitoring, lie flat, analgesia, urgent MRI and oncology referral", ok: true, why: "Fast action preserves walking.", ref: "NICE NG234" },
          { t: "Dexamethasone 160 mg", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — the dose is 16 mg." },
          { t: "Wait for MRI before steroids", ok: false, harm: 20, pit: "delay-mscc", why: "Start steroids now; don't wait." },
          { t: "Encourage walking", ok: false, harm: 15, why: "Immobilise her if the spine is unstable." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does walking status at diagnosis matter?", sec: "patho",
        teach: "Compression → cord ischaemia and oedema; established paralysis rarely recovers — so treat before walking is lost.",
        options: [
          { t: "Once the cord is infarcted, function rarely returns", ok: true, why: "This explains the urgency.", ref: "Chapter" },
          { t: "It doesn't", ok: false, harm: 10, why: "It's the strongest predictor." },
          { t: "Steroids cure cancer", ok: false, why: "Steroids reduce cord oedema only." },
          { t: "Walking strengthens the spine", ok: false, why: "Cord damage is the issue." }
        ] },
      { type: "choose", tag: "Mimics", scene: "<p><b>Another patient</b>: diabetic, fever, severe back pain, new leg weakness.</p>", q: "Think?", sec: "manage",
        teach: "Fever + back pain: epidural abscess — blood cultures, MRI, IV antibiotics, neurosurgery; also TB (Pott's). Saddle numbness + retention: cauda equina — emergency MRI and decompression.",
        options: [
          { t: "Spinal epidural abscess (or TB): cultures, IV anti-staphylococcal antibiotics, urgent MRI and neurosurgery", ok: true, why: "Fever + back pain + deficit.", ref: "Chapter" },
          { t: "Muscle strain", ok: false, harm: 25, pit: "miss-abscess", why: "Fever and weakness are red flags." },
          { t: "Paracetamol and home", ok: false, harm: 30, pit: "miss-abscess", why: "Sending her home risks paralysis." },
          { t: "Dexamethasone only", ok: false, harm: 20, pit: "miss-abscess", why: "Abscess needs antibiotics and drainage." }
        ] }
    ],
    debrief: `<ul><li><b>Cancer + back pain + neurology</b> = oncological emergency.</li>
      <li><b>Dexamethasone 16 mg now</b>, then daily; PPI, glucose; lie flat if unstable.</li>
      <li><b>MRI whole spine within 24 h</b>; surgery or radiotherapy within 24 h.</li>
      <li><b>Mimics:</b> fever → epidural abscess/TB; saddle numbness → cauda equina.</li></ul>`
  });
})();
