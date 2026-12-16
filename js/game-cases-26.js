/* Clinical Quest cases, set 26 (17 Dec 2026): second Senior-Resident-band (band 5, diff 5) set —
   sickle cell acute chest syndrome, acute transfusion reaction, Kawasaki disease,
   hypotensive shock in a child, cryptococcal meningitis in advanced HIV.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Sickle cell disease: acute chest syndrome ===================== */
  add({
    id: "sickle-chest-phuentsholing", chapter: "sickle-cell-disease", chapterTitle: "Sickle Cell Disease",
    title: "Bone pain, then breathless", teaser: "A boy with sickle cell disease admitted for a pain crisis is now feverish, breathless and hypoxic on day 2.", specialty: "Haematology", hue: 355, level: 5, diff: 5, band: 5,
    badge: "Watch the Chest", diagnosis: "Sickle cell anaemia: vaso-occlusive crisis complicated by acute chest syndrome",
    patient: "Boy, 10 years, 28 kg, family from central India", setting: "Phuentsholing hospital, children's ward",
    vitals: { Temp: "38.7 °C", RR: "36", SpO2: "89%", Pulse: "128" }, start: 45, target: 145,
    decay: { grace: 140, every: 10, drop: 6, why: "Hypoxia and sickling spread while treatment waited." },
    objectives: [
      { t: "Treat the pain crisis well and safely", stages: [3] },
      { t: "Recognise acute chest syndrome and treat it fully", stages: [4, 5, 6] },
      { t: "Recognise other emergencies: stroke, sequestration, aplastic crisis", stages: [8, 9] },
      { t: "Plan prevention", stages: [10] }
    ],
    pitfalls: [
      { id: "under-analgesia", t: "Under-treating sickle pain." },
      { id: "miss-acs", t: "Treating acute chest syndrome as simple pneumonia or anxiety." },
      { id: "overtransfuse", t: "Over-transfusing sequestration." },
      { id: "miss-stroke", t: "Missing a sickle stroke." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 10-year-old (28 kg) with known <b>sickle cell anaemia</b> was admitted yesterday with severe pain in his back and legs. Today he has <b>fever, chest pain and breathlessness</b>; SpO₂ 89%.</p>",
    stages: [
      { type: "history", q: "Ask the boy and his mother.", items: [
        { t: "Pain relief so far?", a: "<b>Paracetamol only; pain still 8/10, breathing shallow.</b>", k: "key", why: "Poor analgesia causes splinting and chest syndrome.", sec: "manage" },
        { t: "Chest pain, cough, when did it start?", a: "<b>Right chest pain and cough since this morning.</b>", k: "key", why: "ACS: fever, chest pain, infiltrate, hypoxaemia.", sec: "overview" },
        { t: "Previous crises, transfusions, hydroxyurea, penicillin?", a: "Two crises a year; no hydroxyurea; stopped penicillin at 5.", k: "key", why: "Hydroxyurea prevents crises and ACS.", sec: "manage" },
        { t: "Weakness, speech change, headache?", a: "None.", k: "key", why: "Stroke is a sickle emergency in children.", sec: "presentation" },
        { t: "Fluids he has been given?", a: "IV fluids at double maintenance since admission.", k: "ok", why: "Normal hydration only; excess fluid can worsen lungs.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Chest", a: "<b>Right basal dullness, bronchial breathing, RR 36.</b>", k: "key", why: "New consolidation.", sec: "presentation" },
        { t: "Spleen, liver", a: "Spleen not palpable; liver 2 cm.", k: "key", why: "Sequestration excluded; spleen fibrosed by this age.", sec: "presentation" },
        { t: "Neurology", a: "Normal.", k: "key", why: "No stroke signs.", sec: "presentation" },
        { t: "Pallor, jaundice", a: "Pale, mild jaundice.", k: "ok", why: "Chronic haemolysis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "Chest X-ray", tier: 2, tat: 30, a: "<b>New right lower lobe infiltrate.</b>", k: "key", why: "Defines acute chest syndrome.", sec: "invest" },
        { t: "FBC and reticulocytes", tier: 2, tat: 60, a: "<b>Hb 6.4 (baseline 8.2); retics 12%; platelets 210.</b>", k: "key", why: "Hb fall guides transfusion; retics exclude aplastic crisis.", sec: "invest" },
        { t: "Blood culture, metabolic panel, crossmatch", tier: 2, tat: 60, a: "Sent; creatinine normal.", k: "key", why: "Fever needs cultures; blood may be needed.", sec: "invest" },
        { t: "Malaria test", tier: 1, tat: 20, a: "Negative.", k: "ok", why: "Fever with haemolysis in endemic areas.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Pain", q: "His pain is 8/10 on paracetamol. What analgesia?", sec: "manage",
        teach: "Pain crisis: rapid, generous analgesia — usually opioids; NSAIDs reduce opioid need (caution in kidney disease); pethidine with caution; normal hydration; oxygen only if hypoxic. Morphine 0.1 mg/kg IV (NHLBI 2014) → 28 kg ≈ 2.8 mg, titrated.",
        options: [
          { t: "Morphine IV titrated (about 0.1 mg/kg ≈ 2.8 mg) with paracetamol and ibuprofen; normal hydration", ok: true, why: "Good pain control allows deep breathing and reduces splinting.", ref: "Merck SCD 2026; NHLBI 2014" },
          { t: "Continue paracetamol alone", ok: false, harm: 15, pit: "under-analgesia", why: "Uncontrolled pain causes shallow breathing and chest syndrome." },
          { t: "Morphine 28 mg IV", ok: false, harm: 30, pit: "dose-error", why: "Tenfold: 0.1 mg/kg is about 2.8 mg." },
          { t: "Pain is exaggerated; reassure", ok: false, harm: 20, pit: "under-analgesia", why: "Sickle pain is real ischaemic pain." }
        ] },
      { type: "choose", tag: "Recognise", q: "Fever, chest pain, new infiltrate, SpO₂ 89% in sickle cell disease. What is it?", sec: "overview",
        teach: "Acute chest syndrome: fever, chest pain, new infiltrate, hypoxaemia; the leading cause of death in SCD; commonest in childhood; often follows a pain crisis.",
        options: [
          { t: "Acute chest syndrome", ok: true, why: "All four features in a sickle patient — a leading cause of death.", ref: "Merck SCD 2026" },
          { t: "Simple community pneumonia; oral amoxicillin", ok: false, harm: 20, pit: "miss-acs", why: "ACS can progress to respiratory failure within hours." },
          { t: "Anxiety from pain", ok: false, harm: 20, pit: "miss-acs", why: "Hypoxia and infiltrate are objective." },
          { t: "Pulmonary oedema only", ok: false, why: "Fever, chest pain and lobar infiltrate point to ACS." }
        ] },
      { type: "choose", tag: "Treat ACS", multi: true, q: "Treat the acute chest syndrome. Select all.", sec: "manage", heal: 20,
        teach: "ACS: broad-spectrum antibiotics (ceftriaxone + azithromycin for atypical cover), oxygen, analgesia, incentive breathing; transfusion early; exchange transfusion if severe; avoid fluid overload.",
        options: [
          { t: "Ceftriaxone plus azithromycin", ok: true, why: "Covers bacterial and atypical infection.", ref: "Merck SCD 2026; NHLBI 2014" },
          { t: "Oxygen to SpO₂ in the normal range, analgesia, incentive breathing", ok: true, why: "Hypoxia drives further sickling." },
          { t: "Early transfusion (simple now; exchange if severe or worsening)", ok: true, why: "Reduces HbS and improves oxygen delivery." },
          { t: "Keep IV fluids at double maintenance", ok: false, harm: 15, why: "Excess fluid worsens lung oedema; keep normal hydration." }
        ] },
      { type: "choose", tag: "Transfuse", q: "Hb 6.4 (baseline 8.2). How much red cell?", sec: "manage",
        teach: "Child red cells 10–15 mL/kg (transfusion chapter): 28 kg → about 280–420 mL; aim near baseline — do not transfuse above Hb 10 g/dL in SCD (NHLBI 2014; hyperviscosity). Exchange transfusion for severe or worsening ACS.",
        options: [
          { t: "Red cells 10 mL/kg (about 280 mL), aiming near his baseline, not above about 10 g/dL", ok: true, why: "Raises oxygen-carrying capacity without hyperviscosity.", ref: "Transfusion chapter; NHLBI 2014" },
          { t: "Red cells 30 mL/kg to Hb 13", ok: false, harm: 20, why: "A high Hb with HbS causes hyperviscosity and more sickling." },
          { t: "No transfusion until Hb under 4", ok: false, harm: 15, why: "Early transfusion is part of ACS treatment." },
          { t: "Red cells 100 mL/kg", ok: false, harm: 30, pit: "dose-error", why: "Tenfold: a dangerous volume overload." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does hypoxia make sickling worse?", sec: "patho",
        teach: "HbS (valine for glutamic acid at β6) polymerises when deoxygenated, distorting red cells into rigid sickles that stick to endothelium and block small vessels — more hypoxia, more sickling: a vicious circle.",
        options: [
          { t: "Deoxygenated HbS polymerises, so hypoxia makes more sickled cells, which block more lung vessels", ok: true, why: "Explains why oxygen and transfusion break the cycle.", ref: "Merck SCD 2026" },
          { t: "Hypoxia destroys the spleen", ok: false, why: "Splenic infarction is a separate process." },
          { t: "Low oxygen causes iron deficiency", ok: false, why: "Iron is not the mechanism." },
          { t: "Oxygen itself causes sickling", ok: false, why: "Deoxygenation causes polymerisation." }
        ] },
      { type: "choose", tag: "Stroke", scene: "<p><b>His 6-year-old sister</b> with SCD suddenly cannot move her right arm and her speech is slurred.</p>", q: "What now?", sec: "manage",
        teach: "Stroke in SCD (especially children): urgent exchange transfusion; yearly transcranial Doppler from 2–16 years; high-risk children get chronic transfusion to keep HbS under 30%.",
        options: [
          { t: "Sickle stroke: urgent imaging and exchange transfusion", ok: true, why: "Lowering HbS limits infarction.", ref: "Merck SCD 2026" },
          { t: "Thrombolysis as for adult stroke", ok: false, harm: 20, pit: "miss-stroke", why: "Sickle stroke is treated by exchange transfusion." },
          { t: "Observe overnight", ok: false, harm: 25, pit: "miss-stroke", why: "Every hour of delay enlarges the stroke." },
          { t: "Aspirin and discharge", ok: false, harm: 25, pit: "miss-stroke", why: "Exchange transfusion is needed." }
        ] },
      { type: "choose", tag: "Sequestration", scene: "<p><b>A 2-year-old</b> with SCD: pale, shocked, spleen 6 cm (was not palpable), Hb 4.2 (baseline 7.8), retics 15%.</p>", q: "What is it and how do you transfuse?", sec: "manage",
        teach: "Splenic sequestration: Hb fall ≥2 g/dL with an enlarging spleen and shock in a child whose spleen is not yet fibrosed. Transfuse with care — sequestered blood can return and cause hyperviscosity. Aplastic crisis: retics under 1% — simple transfusion.",
        options: [
          { t: "Splenic sequestration: transfuse carefully in small amounts, watching Hb as the spleen releases blood", ok: true, why: "Sequestered cells return to circulation.", ref: "Merck SCD 2026" },
          { t: "Aplastic crisis", ok: false, why: "Retics are high (15%); aplastic crisis has retics under 1%." },
          { t: "Transfuse to Hb 12 quickly", ok: false, harm: 20, pit: "overtransfuse", why: "Returned blood causes hyperviscosity." },
          { t: "Splenectomy today", ok: false, harm: 15, why: "Resuscitate first; surgery is considered later." }
        ] },
      { type: "choose", tag: "Prevent", q: "Before discharge, what long-term plan?", sec: "manage",
        teach: "Folic acid 1 mg daily; hydroxyurea for all children (not on the NEML — refer); penicillin from birth to at least 5 years; pneumococcal, Hib, meningococcal, influenza vaccines; yearly TCD 2–16 years.",
        options: [
          { t: "Hydroxyurea (via referral), folic acid 1 mg daily, vaccines, yearly transcranial Doppler", ok: true, why: "Hydroxyurea prevents crises and ACS.", ref: "Merck SCD 2026" },
          { t: "Iron tablets for anaemia", ok: false, harm: 10, why: "Anaemia is haemolytic; iron overload is a risk." },
          { t: "No follow-up needed", ok: false, harm: 15, why: "Chronic disease with preventable complications." },
          { t: "Restrict fluids at home", ok: false, harm: 10, why: "Normal hydration is advised." }
        ] }
    ],
    debrief: `<ul><li><b>Pain crisis:</b> rapid, generous analgesia (opioid + NSAID if kidneys fine); normal hydration.</li>
      <li><b>ACS</b> = fever + chest pain + infiltrate + hypoxaemia: ceftriaxone + azithromycin, oxygen, analgesia, early transfusion; exchange if severe.</li>
      <li><b>Transfuse</b> 10–15 mL/kg; don't push Hb above ~10 (hyperviscosity).</li>
      <li><b>Stroke:</b> exchange transfusion. <b>Sequestration:</b> careful small transfusions. <b>Aplastic:</b> retics under 1%.</li>
      <li><b>Prevent:</b> hydroxyurea, folic acid, penicillin to 5 y, vaccines, TCD 2–16 y.</li></ul>`
  });

  /* ===================== 2. Acute transfusion reaction ===================== */
  add({
    id: "transfusion-wrong-bed", chapter: "transfusion-adult", chapterTitle: "Blood Transfusion & Transfusion Reactions",
    title: "Fifteen minutes into the unit", teaser: "A woman after a PPH starts shaking with back pain and falling BP minutes into her second unit. Which reaction — and what now?", specialty: "Medicine", hue: 0, level: 5, diff: 5, band: 5,
    badge: "Stop, Check, Report", diagnosis: "Acute haemolytic transfusion reaction (ABO-incompatible unit given to the wrong patient)",
    patient: "Woman, 34 years, 55 kg, after postpartum haemorrhage", setting: "Regional referral hospital, postnatal ward",
    vitals: { Temp: "39.0 °C", BP: "84/48", Pulse: "132", RR: "26", SpO2: "95%" }, start: 45, target: 145,
    decay: { grace: 140, every: 10, drop: 6, why: "Incompatible blood kept running and haemolysis worsened." },
    objectives: [
      { t: "Stop the transfusion and start the reaction routine", stages: [3] },
      { t: "Identify the reaction type correctly", stages: [4, 5] },
      { t: "Treat shock, AKI and DIC, and report", stages: [6, 7] },
      { t: "Recognise TACO, TRALI and anaphylaxis", stages: [9, 10, 11] }
    ],
    pitfalls: [
      { id: "continue", t: "Slowing or continuing a unit during a severe reaction." },
      { id: "no-check", t: "Not repeating the identity check." },
      { id: "diuretic-trali", t: "Furosemide in TRALI." },
      { id: "restart-anaph", t: "Restarting after anaphylaxis." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 34-year-old after <b>postpartum haemorrhage</b> is 15 minutes into her second red cell unit. She is <b>shivering, has back pain</b>, and her BP has fallen from 110/70 to <b>84/48</b>.</p>",
    stages: [
      { type: "history", q: "Ask and check quickly.", items: [
        { t: "When did symptoms start relative to the unit?", a: "<b>About 10 minutes after starting.</b>", k: "key", why: "Severe reactions usually start early.", sec: "presentation" },
        { t: "Back or loin pain, chest tightness, sense of doom?", a: "<b>Severe low back pain.</b>", k: "key", why: "Classic for acute haemolysis.", sec: "presentation" },
        { t: "Itch, lip swelling, wheeze?", a: "None.", k: "key", why: "Points away from anaphylaxis.", sec: "presentation" },
        { t: "Heart disease, fluid given so far?", a: "No heart disease; 2 L given.", k: "ok", why: "TACO risk.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine and check the unit.", items: [
        { t: "Bedside identity check of bag versus patient wristband", a: "<b>Unit labelled for another patient in the next bed (group A); she is group O.</b>", k: "key", why: "ABO incompatibility is the commonest cause of fatal reactions.", sec: "manage" },
        { t: "Urine", a: "<b>Dark red-brown urine in the catheter bag.</b>", k: "key", why: "Haemoglobinuria from intravascular haemolysis.", sec: "presentation" },
        { t: "Chest, JVP", a: "Clear; JVP not raised.", k: "key", why: "Not TACO.", sec: "ddx" },
        { t: "Skin, oozing", a: "Oozing from cannula sites.", k: "ok", why: "Early DIC.", sec: "presentation" }
      ] },
      { type: "tests", q: "Choose tests after the reaction.", items: [
        { t: "Return bag and giving set; clotted and EDTA samples (repeat group, DAT, Hb, bilirubin, LDH)", tier: 2, tat: 60, a: "<b>DAT positive; LDH and bilirubin rising; Hb falling.</b>", k: "key", why: "Confirms haemolysis and incompatibility.", sec: "invest" },
        { t: "Coagulation, creatinine, potassium", tier: 2, tat: 60, a: "INR 1.8, fibrinogen 1.0; creatinine rising; K 5.6.", k: "key", why: "DIC and AKI.", sec: "invest" },
        { t: "Urine for haemoglobin", tier: 1, tat: 10, a: "Positive.", k: "ok", why: "Haemoglobinuria.", sec: "invest" },
        { t: "Cultures of patient and bag", tier: 2, tat: 1440, a: "Sent.", k: "ok", why: "Excludes bacterial contamination.", sec: "invest" }
      ] },
      { type: "choose", tag: "First", q: "What first?", sec: "presentation", heal: 15,
        teach: "Any severe reaction: stop the transfusion, keep the line open with normal saline (new giving set), check identity, treat, notify the blood bank and report.",
        options: [
          { t: "Stop the transfusion, keep IV access with normal saline via a new set, repeat the identity check, call for help", ok: true, why: "Every millilitre of incompatible blood worsens haemolysis.", ref: "BSH 2016 guideline; chapter" },
          { t: "Slow the transfusion and give paracetamol", ok: false, harm: 25, pit: "continue", why: "Slowing is only for mild febrile or allergic reactions." },
          { t: "Finish the unit, then reassess", ok: false, harm: 30, pit: "continue", why: "Continuing incompatible blood can be fatal." },
          { t: "Give chlorphenamine and continue", ok: false, harm: 25, pit: "continue", why: "Antihistamine is for mild allergy only." }
        ] },
      { type: "choose", tag: "Which reaction?", q: "Fever, rigors, back pain, shock, dark urine, wrong unit, DAT positive. Which reaction?", sec: "presentation",
        teach: "Acute haemolytic: fever, rigors, back pain, hypotension, dark urine — from ABO-incompatible red cells. Febrile non-haemolytic: fever under 1.5 °C rise, stable. Bacterial contamination: high fever and shock soon after start.",
        options: [
          { t: "Acute haemolytic transfusion reaction", ok: true, why: "Wrong unit, haemoglobinuria, positive DAT.", ref: "Chapter reaction table" },
          { t: "Febrile non-haemolytic reaction", ok: false, harm: 20, pit: "continue", why: "She is shocked with haemoglobinuria." },
          { t: "Mild allergic reaction", ok: false, harm: 20, pit: "continue", why: "No rash; shock and haemolysis." },
          { t: "TACO", ok: false, why: "Chest is clear and BP is low." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does ABO-incompatible blood cause shock, dark urine and kidney injury?", sec: "patho",
        teach: "ABO-incompatible red cells → complement-mediated intravascular haemolysis → fever, back pain, shock, haemoglobinuria, DIC, AKI.",
        options: [
          { t: "Her anti-A antibodies fix complement and destroy the donor cells inside vessels, releasing haemoglobin and triggering DIC", ok: true, why: "Intravascular haemolysis explains every feature.", ref: "Chapter pathophysiology" },
          { t: "The blood was too cold", ok: false, why: "Cold blood causes hypothermia, not haemolysis." },
          { t: "Bacterial toxins", ok: false, why: "That is contamination; the unit was the wrong group." },
          { t: "Fluid overload", ok: false, why: "Fluid overload is TACO, not this." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Treat her. Select all.", sec: "manage",
        teach: "Acute haemolytic: stop, saline, check identity, DIC/AKI care (fluids to keep urine output up, watch potassium), treat bleeding with components, notify blood bank. Check the other patient — they may have received this patient's unit.",
        options: [
          { t: "IV saline to restore BP and keep urine flowing; monitor urine output, potassium and creatinine", ok: true, why: "Protects kidneys from haemoglobin injury.", ref: "BSH 2016" },
          { t: "Treat DIC with components guided by tests (cryoprecipitate for fibrinogen under 1.5)", ok: true, why: "Fibrinogen 1.0 needs replacing.", ref: "Chapter component table" },
          { t: "Check the patient in the next bed — her unit may have been swapped", ok: true, why: "A wrong-blood error often has two victims." },
          { t: "Restart the same unit once BP improves", ok: false, harm: 30, pit: "continue", why: "Never restart incompatible blood." }
        ] },
      { type: "choose", tag: "Report", q: "What else must happen?", sec: "manage",
        teach: "Notify the blood bank immediately, return the bag and set, complete an incident report (haemovigilance), and review the bedside checking process: name, ID, group, unit number, expiry, bag intact.",
        options: [
          { t: "Notify the blood bank, return the bag, file a haemovigilance incident report, review the bedside check", ok: true, why: "Wrong-blood errors are preventable system failures.", ref: "Chapter safe transfusion" },
          { t: "Discard the bag quietly", ok: false, harm: 20, pit: "no-check", why: "The bag is evidence and needed for testing." },
          { t: "Blame the nurse and say nothing to the family", ok: false, harm: 15, why: "Open disclosure and system review." },
          { t: "Nothing more once she is stable", ok: false, harm: 15, pit: "no-check", why: "Without review the error can recur." }
        ] },
      { type: "choose", tag: "Prevent", q: "Which single step prevents this error?", sec: "manage",
        teach: "Correct sample labelling at the bedside; bedside check of name, ID, group, unit number, expiry and bag integrity against the patient's wristband before every unit; observations before, at 15 min, then hourly; complete within 4 hours.",
        options: [
          { t: "Bedside identity check of the unit against the patient's wristband before every unit", ok: true, why: "Catches wrong-patient units before they run.", ref: "BSH 2016; chapter" },
          { t: "Check the bag in the nurses' station only", ok: false, harm: 10, pit: "no-check", why: "The check must be at the bedside." },
          { t: "Ask the patient her blood group", ok: false, harm: 10, why: "Patients often do not know or are confused." },
          { t: "Premedicate everyone with antihistamine", ok: false, why: "Does not prevent ABO incompatibility." }
        ] },
      { type: "choose", tag: "TACO", scene: "<p><b>Another patient</b>, 75 years with heart failure, on his second unit: breathless, BP 180/100, crackles, raised JVP.</p>", vitals: { BP: "180/100", SpO2: "88%" }, q: "Which reaction and what action?", sec: "presentation",
        teach: "TACO: breathlessness, high BP, crackles → stop, sit up, oxygen, furosemide 20–40 mg IV; next units slower with furosemide.",
        options: [
          { t: "TACO: stop, sit up, oxygen, furosemide 40 mg IV", ok: true, why: "Volume overload with high BP and raised JVP.", ref: "Chapter reaction table" },
          { t: "TRALI: no diuretic", ok: false, why: "High BP and raised JVP point to overload." },
          { t: "Furosemide 400 mg IV", ok: false, harm: 25, pit: "dose-error", why: "Tenfold: the dose is 20–40 mg IV." },
          { t: "Speed up the transfusion", ok: false, harm: 25, why: "Speeding up worsens the overload." }
        ] },
      { type: "choose", tag: "TRALI", scene: "<p><b>A young man</b> 2 hours after FFP: severe hypoxia, bilateral infiltrates, BP 86/50, JVP low.</p>", vitals: { SpO2: "82%", BP: "86/50" }, q: "Which reaction and what action?", sec: "presentation",
        teach: "TRALI: hypoxia, bilateral infiltrates within 6 h, low BP → stop, oxygen/ventilation, no diuretic.",
        options: [
          { t: "TRALI: stop, oxygen or ventilation, support BP — no diuretic", ok: true, why: "Leaky lungs with low BP; furosemide worsens shock.", ref: "Chapter reaction table" },
          { t: "Furosemide 40 mg for pulmonary oedema", ok: false, harm: 25, pit: "diuretic-trali", why: "TRALI is not overload; diuretics worsen hypotension." },
          { t: "Continue FFP", ok: false, harm: 25, pit: "continue", why: "Stop the product immediately." },
          { t: "Antihistamine only", ok: false, harm: 20, why: "Hypoxic respiratory failure needs oxygen support." }
        ] },
      { type: "choose", tag: "Anaphylaxis", scene: "<p><b>Minutes into platelets</b>, a patient develops stridor, wheeze and BP 70/40.</p>", q: "What now?", sec: "presentation",
        teach: "Anaphylaxis: stop, adrenaline 0.5 mg IM (1 mg/mL), never restart that product.",
        options: [
          { t: "Stop, adrenaline 0.5 mg IM, airway support, fluids; never restart", ok: true, why: "Adrenaline is the life-saving drug in anaphylaxis.", ref: "Chapter; RCUK 2021" },
          { t: "Adrenaline 5 mg IM", ok: false, harm: 30, pit: "dose-error", why: "Tenfold: the dose is 0.5 mg IM." },
          { t: "Antihistamine and restart slowly", ok: false, harm: 25, pit: "restart-anaph", why: "Never restart after anaphylaxis." },
          { t: "Hydrocortisone alone", ok: false, harm: 20, why: "Steroids act too slowly; adrenaline first." }
        ] }
    ],
    debrief: `<ul><li><b>Severe reaction:</b> stop, saline via new set, identity check, treat, notify blood bank, report.</li>
      <li><b>Acute haemolytic:</b> fever, rigors, back pain, shock, dark urine — ABO error; treat AKI and DIC; check the other patient.</li>
      <li><b>TACO:</b> high BP, crackles → sit up, furosemide 20–40 mg. <b>TRALI:</b> hypoxia, low BP within 6 h → no diuretic.</li>
      <li><b>Anaphylaxis:</b> adrenaline 0.5 mg IM, never restart. Mild allergy/febrile → slow, treat, observe.</li>
      <li><b>Prevention:</b> bedside labelling and bedside check before every unit.</li></ul>`
  });

  /* ===================== 3. Kawasaki disease ===================== */
  add({
    id: "kawasaki-thimphu", chapter: "kawasaki-child", chapterTitle: "Kawasaki Disease",
    title: "Six days of fever and red eyes", teaser: "A 2-year-old with fever, red eyes, cracked lips, rash and swollen hands. Antibiotics haven't helped. The heart is at stake.", specialty: "Paediatrics", hue: 330, level: 5, diff: 5, band: 5,
    badge: "Save the Coronaries", diagnosis: "Complete Kawasaki disease, high risk for IVIG resistance",
    patient: "Boy, 2 years, 12 kg", setting: "JDWNRH paediatrics, Thimphu",
    vitals: { Temp: "39.5 °C", Pulse: "150", RR: "30", BP: "92/58" }, start: 45, target: 145,
    decay: { grace: 140, every: 10, drop: 5, why: "Coronary inflammation progressed while IVIG waited." },
    objectives: [
      { t: "Make the diagnosis from the principal features", stages: [3] },
      { t: "Exclude the local mimics", stages: [4] },
      { t: "Give IVIG and aspirin at the right doses, with steroid for high risk", stages: [5, 6, 7] },
      { t: "Manage IVIG resistance and follow the coronaries", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "late-ivig", t: "Waiting for all features or for day 10 before IVIG." },
      { id: "ibuprofen", t: "Ibuprofen with aspirin." },
      { id: "miss-mimic", t: "Missing measles, scrub typhus or dengue." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 2-year-old (12 kg) has had <b>fever for 6 days</b> despite two antibiotics. He has <b>red eyes, red cracked lips, a rash and swollen hands</b>, and is extremely irritable.</p>",
    stages: [
      { type: "history", q: "Ask his parents.", items: [
        { t: "Fever duration and response to antibiotics", a: "<b>6 days; no response to amoxicillin or cefixime.</b>", k: "key", why: "Fever 5+ days is required.", sec: "presentation" },
        { t: "Eye discharge?", a: "<b>Red eyes, no discharge.</b>", k: "key", why: "Non-exudative conjunctivitis with limbal sparing.", sec: "presentation" },
        { t: "Cough, runny nose, measles contacts?", a: "No cough or coryza; measles vaccinated.", k: "key", why: "Measles is a key mimic.", sec: "ddx" },
        { t: "Insect bites, black scab, fields?", a: "None.", k: "key", why: "Scrub typhus mimic.", sec: "ddx" },
        { t: "Drugs before the rash?", a: "Rash started before antibiotics.", k: "ok", why: "Drug reaction/SJS mimic.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine the five principal features.", items: [
        { t: "Eyes", a: "<b>Bilateral bulbar injection, limbal sparing.</b>", k: "key", why: "Principal feature 1.", sec: "presentation" },
        { t: "Mouth", a: "<b>Red cracked lips, strawberry tongue.</b>", k: "key", why: "Principal feature 2.", sec: "presentation" },
        { t: "Skin, perineum", a: "<b>Polymorphous rash; perineal redness.</b>", k: "key", why: "Principal feature 3.", sec: "presentation" },
        { t: "Hands, feet", a: "<b>Red palms, firm swelling.</b>", k: "key", why: "Principal feature 4.", sec: "presentation" },
        { t: "Neck nodes, BCG scar", a: "Single 1 cm node; BCG scar red.", k: "ok", why: "Node under 1.5 cm doesn't count; red BCG scar supports.", sec: "presentation" }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "FBC, CRP, ESR, sodium, albumin, ALT/AST", tier: 2, tat: 60, a: "<b>CRP 120; Na 132; AST 110; neutrophils 82%; platelets 380.</b>", k: "key", why: "Inflammation and Kobayashi score items.", sec: "invest" },
        { t: "Echocardiogram (coronary z-scores)", tier: 2, tat: 120, a: "<b>LAD z-score 2.2 (dilation only); LV function normal.</b>", k: "key", why: "Baseline coronary class.", sec: "invest" },
        { t: "Dengue NS1, platelets, scrub typhus test", tier: 2, tat: 120, a: "Negative; platelets normal.", k: "key", why: "Local mimics.", sec: "ddx" },
        { t: "Urine", tier: 1, tat: 20, a: "Sterile pyuria.", k: "ok", why: "Supportive clue.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Fever 6 days plus eyes, mouth, rash and hand changes. What is it?", sec: "presentation",
        teach: "Complete KD: fever 5+ days + 4 of 5 principal features (conjunctival injection, oral changes, polymorphous rash, extremity changes, cervical node ≥1.5 cm). Incomplete KD: fever 5+ days + 2–3 features → CRP/ESR, lab criteria, echo.",
        options: [
          { t: "Complete Kawasaki disease", ok: true, why: "Fever over 5 days with 4 of 5 principal features.", ref: "AHA 2017 (McCrindle)" },
          { t: "Incomplete KD", ok: false, why: "He has 4 features — complete KD." },
          { t: "Viral exanthem; continue antibiotics", ok: false, harm: 20, pit: "late-ivig", why: "Untreated KD gives aneurysms in about 25%." },
          { t: "Scarlet fever", ok: false, why: "No response to antibiotics; conjunctivitis present." }
        ] },
      { type: "choose", tag: "Mimics", q: "Which local mimics have you excluded, and how?", sec: "ddx",
        teach: "Measles (cough, coryza, Koplik spots, rash face down); scrub typhus (eschar, doxycycline-responsive); dengue (low platelets, leucopenia); adenovirus (exudative conjunctivitis); SJS (drug, blistering); toxic shock; MIS-C.",
        options: [
          { t: "Measles (no cough or coryza), scrub typhus (no eschar, test negative), dengue (normal platelets, NS1 negative)", ok: true, why: "These are Bhutan's main KD mimics.", ref: "Chapter differential" },
          { t: "None — treat as KD without checking", ok: false, harm: 15, pit: "miss-mimic", why: "Missing scrub typhus or dengue is dangerous." },
          { t: "Only measles", ok: false, harm: 10, pit: "miss-mimic", why: "Scrub typhus and dengue are common locally." },
          { t: "Mimics don't matter if CRP is high", ok: false, harm: 10, pit: "miss-mimic", why: "Many infectious mimics raise CRP too." }
        ] },
      { type: "choose", tag: "IVIG", q: "He weighs 12 kg. What IVIG dose?", sec: "manage", heal: 15,
        teach: "IVIG 2 g/kg as a single infusion over 10–12 h, within 10 days of fever onset: 12 kg × 2 g = 24 g.",
        options: [
          { t: "IVIG 24 g (2 g/kg) over 10–12 hours", ok: true, why: "Timely IVIG cuts aneurysm risk from about 25% to about 4%.", ref: "AHA 2017" },
          { t: "IVIG 2.4 g", ok: false, harm: 25, pit: "dose-error", why: "One-tenth dose: 2 g/kg is 24 g." },
          { t: "IVIG 240 g", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — recheck the per-kg arithmetic." },
          { t: "Wait until day 10", ok: false, harm: 25, pit: "late-ivig", why: "Give as soon as diagnosed, within 10 days." }
        ] },
      { type: "choose", tag: "Aspirin", q: "What aspirin dose?", sec: "manage",
        teach: "Aspirin 30–50 mg/kg/day in 4 doses until afebrile 48–72 h (12 kg → 360–600 mg/day), then 3–5 mg/kg once daily until 4–6 weeks (stop if echo normal). Avoid ibuprofen while on antiplatelet aspirin.",
        options: [
          { t: "360–600 mg/day in 4 doses (30–50 mg/kg/day), then 36–60 mg once daily; no ibuprofen", ok: true, why: "Moderate dose while febrile, then antiplatelet dose.", ref: "AHA 2017" },
          { t: "3,600–6,000 mg/day", ok: false, harm: 30, pit: "dose-error", why: "Tenfold: salicylate toxicity." },
          { t: "Add ibuprofen for fever", ok: false, harm: 15, pit: "ibuprofen", why: "Ibuprofen blocks aspirin's antiplatelet effect." },
          { t: "No aspirin in children ever", ok: false, harm: 10, why: "Kawasaki disease is a specific indication." }
        ] },
      { type: "choose", tag: "High risk", q: "Na 132, AST 110, neutrophils 82%, CRP 120, day 6: Kobayashi about 6. What else?", sec: "manage",
        teach: "High risk (Kobayashi 4–5+, infants under 6 months, shock, MAS, aneurysm at diagnosis): add prednisolone 2 mg/kg/day (IV methylprednisolone 1.6 mg/kg/day initially) until CRP normal, then taper over 15 days (RAISE). 12 kg → prednisolone 24 mg/day.",
        options: [
          { t: "Add prednisolone 2 mg/kg/day (24 mg/day) until CRP normalises, then taper over 15 days", ok: true, why: "RAISE showed fewer coronary abnormalities in high-risk children.", ref: "Kobayashi 2012 (RAISE)" },
          { t: "No steroid; IVIG alone", ok: false, harm: 10, why: "High-risk children benefit from adjunctive steroid." },
          { t: "Prednisolone 240 mg/day", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — recheck the per-kg arithmetic." },
          { t: "Infliximab first line", ok: false, harm: 10, why: "Reserved for resistance (specialist)." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do coronary aneurysms form?", sec: "patho",
        teach: "Neutrophilic necrotising arteritis in the first 2 weeks damages the coronary wall → aneurysm; later luminal myofibroblast proliferation → stenosis; thrombosis in large aneurysms → MI or sudden death, even years later.",
        options: [
          { t: "Necrotising arteritis destroys the coronary wall in the first 2 weeks, so it balloons", ok: true, why: "Explains why IVIG within 10 days matters.", ref: "AHA 2017" },
          { t: "Bacterial infection of the heart", ok: false, why: "KD is a vasculitis, not infection." },
          { t: "High blood pressure", ok: false, why: "Vasculitis damages the wall." },
          { t: "Congenital weakness", ok: false, why: "This is an acquired vascular injury." }
        ] },
      { type: "choose", tag: "Resistance", scene: "<p><b>40 hours after IVIG</b> he is still febrile at 39.2 °C.</p>", q: "What now?", sec: "manage",
        teach: "IVIG resistance: fever 36 h+ after the end of IVIG → second IVIG 2 g/kg, or pulse methylprednisolone 20–30 mg/kg × 1–3 days, or prolonged prednisolone taper; infliximab 5 mg/kg (specialist).",
        options: [
          { t: "IVIG resistance: second IVIG 2 g/kg (or pulse methylprednisolone) with cardiology", ok: true, why: "Persistent fever means ongoing vasculitis.", ref: "AHA 2017" },
          { t: "Wait another week", ok: false, harm: 20, pit: "late-ivig", why: "Ongoing inflammation damages coronaries." },
          { t: "Switch antibiotics", ok: false, harm: 10, why: "KD is a vasculitis, not bacterial." },
          { t: "Stop aspirin", ok: false, harm: 10, why: "Aspirin continues through resistance." }
        ] },
      { type: "choose", tag: "Follow-up", q: "What follow-up?", sec: "manage",
        teach: "Echo at diagnosis, 2 weeks and 6 weeks; low-dose aspirin until 4–6 weeks (stop if echo normal); large/giant aneurysm: aspirin + warfarin (INR 2–3) or LMWH. Live vaccines are delayed after IVIG (about 11 months for measles).",
        options: [
          { t: "Echo at 2 and 6 weeks; low-dose aspirin to 6 weeks if normal; delay live vaccines after IVIG", ok: true, why: "Aneurysms are most likely in the subacute phase.", ref: "AHA 2017" },
          { t: "No echo if fever settles", ok: false, harm: 15, why: "Aneurysms develop in days 11–25." },
          { t: "Lifelong aspirin for everyone", ok: false, why: "Only with persistent aneurysms." },
          { t: "Give measles vaccine next week", ok: false, harm: 5, why: "IVIG antibodies block live vaccines for months." }
        ] }
    ],
    debrief: `<ul><li><b>Complete KD:</b> fever 5+ days + 4 of 5 (eyes, mouth, rash, extremities, node ≥1.5 cm). Incomplete: labs + echo.</li>
      <li><b>Exclude</b> measles, scrub typhus, dengue, SJS, toxic shock, MIS-C.</li>
      <li><b>IVIG 2 g/kg</b> over 10–12 h within 10 days + aspirin 30–50 mg/kg/day → 3–5 mg/kg/day; no ibuprofen.</li>
      <li><b>High risk</b> (Kobayashi ≥4–5, under 6 months, shock, aneurysm): prednisolone 2 mg/kg/day.</li>
      <li><b>Resistance</b> (fever 36 h after IVIG): second IVIG or pulse steroid. Echo at 2 and 6 weeks.</li></ul>`
  });

  /* ===================== 4. Hypotensive shock in a child ===================== */
  add({
    id: "shock-child-samtse", chapter: "shock-child", chapterTitle: "Shock — Children",
    title: "Cold hands in Samtse", teaser: "A lethargic 3-year-old with diarrhoea: cold hands, refill 5 seconds, BP below the line. Every bolus must be measured — and re-measured.", specialty: "Paediatrics", hue: 200, level: 5, diff: 5, band: 5,
    badge: "Bolus and Reassess", diagnosis: "Hypotensive hypovolaemic shock progressing to septic shock",
    patient: "Girl, 3 years, 14 kg", setting: "Samtse hospital emergency",
    vitals: { BP: "72/40", Pulse: "170", RR: "40", SpO2: "95%", Temp: "38.4 °C" }, start: 45, target: 145,
    decay: { grace: 140, every: 10, drop: 7, why: "Shock deepened toward arrest while boluses were delayed." },
    objectives: [
      { t: "Recognise shock and its stage", stages: [3, 4] },
      { t: "Give the right fluid bolus, glucose and reassessment", stages: [5, 6] },
      { t: "Know when to stop fluids and start adrenaline", stages: [7, 8] },
      { t: "Adapt to malnutrition, cardiogenic and anaphylactic shock", stages: [10, 11] }
    ],
    pitfalls: [
      { id: "wait-bp", t: "Waiting for hypotension to diagnose shock." },
      { id: "dextrose-bolus", t: "Dextrose-containing fluid as a bolus." },
      { id: "overload", t: "Fluids beyond the limit or with liver enlargement." },
      { id: "sam-bolus", t: "Rapid boluses in severe malnutrition." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 3-year-old (14 kg) has had <b>profuse watery diarrhoea and vomiting for 2 days</b>. She is <b>lethargic</b>, with <b>cold hands</b>.</p>",
    stages: [
      { type: "history", q: "Ask her mother.", items: [
        { t: "Stool frequency, blood, cholera in the area?", a: "<b>Watery stools 15 times a day; several neighbours ill.</b>", k: "key", why: "Hypovolaemic shock from diarrhoea or cholera.", sec: "overview" },
        { t: "Urine output", a: "<b>None for 12 hours.</b>", k: "key", why: "Poor perfusion.", sec: "presentation" },
        { t: "Weight loss, chronic illness, feeding?", a: "Well-nourished before.", k: "key", why: "Severe malnutrition changes the fluid regimen.", sec: "manage" },
        { t: "Heart disease, rash, stings or new drugs?", a: "None.", k: "ok", why: "Cardiogenic and anaphylactic shock.", sec: "overview" }
      ] },
      { type: "exam", q: "Do the IMNCI circulation check.", items: [
        { t: "Hands, capillary refill (thumb, 3 s press)", a: "<b>Cold hands; CRT 5 seconds.</b>", k: "key", why: "CRT over 3 s = shock.", sec: "presentation" },
        { t: "Pulse", a: "<b>Radial weak and fast, 170.</b>", k: "key", why: "Over 160 above 2 years = shock.", sec: "presentation" },
        { t: "Liver size, lung crackles (baseline)", a: "<b>Liver 1 cm; chest clear.</b>", k: "key", why: "Baseline before fluids to detect overload.", sec: "presentation" },
        { t: "AVPU, eyes, skin pinch", a: "Responds to voice; sunken eyes; slow skin pinch.", k: "ok", why: "Dehydration and consciousness.", sec: "presentation" },
        { t: "Visible wasting, oedema of both feet", a: "None.", k: "ok", why: "Excludes severe acute malnutrition.", sec: "manage" }
      ] },
      { type: "tests", q: "Choose bedside tests.", items: [
        { t: "Glucose", tier: 1, tat: 3, a: "<b>2.6 mmol/L.</b>", k: "key", why: "Check glucose in every child in shock.", sec: "invest" },
        { t: "Hb, electrolytes, creatinine, blood culture, lactate", tier: 2, tat: 60, a: "Hb 11.8; Na 132; K 3.1; lactate 5.2.", k: "key", why: "Guides fluids and electrolytes.", sec: "invest" },
        { t: "Malaria test, stool for cholera", tier: 1, tat: 20, a: "Malaria negative; cholera RDT positive.", k: "ok", why: "Southern district; outbreak.", sec: "invest" },
        { t: "Delay fluids until results arrive", tier: 1, tat: 60, a: "Child deteriorates.", k: "harm", why: "Fluids start immediately.", sec: "manage" }
      ] },
      { type: "choose", tag: "Recognise", q: "Cold hands, CRT 5 s, pulse 170 weak, BP 72/40. Shock?", sec: "presentation",
        teach: "Shock: cold clammy skin + CRT over 3 s + fast weak pulse (over 180 in infants and toddlers, over 160 above 2 years). BP is not needed to diagnose shock.",
        options: [
          { t: "Yes — shock from cold hands, CRT 5 s and a fast weak pulse", ok: true, why: "These signs diagnose shock before BP falls.", ref: "Bhutan Hospital IMNCI 2024 §3.5" },
          { t: "No — BP is acceptable for a child", ok: false, harm: 25, pit: "wait-bp", why: "Hypotension is a late sign; arrest is near." },
          { t: "Only dehydration; oral fluids", ok: false, harm: 25, pit: "wait-bp", why: "She is shocked and lethargic." },
          { t: "Fever alone causes these signs", ok: false, harm: 15, why: "Fever does not cause cold hands and CRT 5 s." }
        ] },
      { type: "choose", tag: "Stage", q: "Is she in compensated or hypotensive shock?", sec: "overview",
        teach: "Hypotension threshold 1–10 years: 70 + 2 × age = 70 + 6 = 76 mmHg. BP 72 is below → hypotensive shock — treat at once; bolus over 5–10 minutes.",
        options: [
          { t: "Hypotensive: systolic 72 is below 76 (70 + 2 × 3)", ok: true, why: "Below-the-line BP means decompensation.", ref: "Chapter hypotension table" },
          { t: "Compensated: BP over 70", ok: false, harm: 15, why: "The threshold for age 3 is 76, not 70." },
          { t: "Normal: BP over 60", ok: false, harm: 20, why: "60 mmHg is the line for term neonates." },
          { t: "Cannot tell without a lactate", ok: false, why: "Clinical signs and BP stage it." }
        ] },
      { type: "choose", tag: "Bolus", q: "She weighs 14 kg. What fluid and how fast?", sec: "manage", heal: 20,
        teach: "Ringer's lactate or normal saline 10–20 mL/kg: over 5–10 min if hypotensive. 20 mL/kg × 14 kg = 280 mL. Oxygen, IV/IO access, glucose at the same time. No dextrose-containing fluid as bolus.",
        options: [
          { t: "Ringer's lactate 280 mL (20 mL/kg) over 5–10 minutes, then reassess", ok: true, why: "Fast bolus for hypotensive shock without malnutrition.", ref: "Bhutan IMNCI 2024" },
          { t: "5% dextrose 280 mL as the bolus", ok: false, harm: 20, pit: "dextrose-bolus", why: "Never use dextrose fluids for boluses." },
          { t: "Ringer's lactate 2,800 mL", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — recheck the per-kg arithmetic." },
          { t: "Ringer's lactate 280 mL over 60 minutes", ok: false, harm: 15, why: "Too slow for hypotensive shock." }
        ] },
      { type: "choose", tag: "Glucose", q: "Glucose 2.6 mmol/L. What dose?", sec: "manage",
        teach: "10% dextrose 5 mL/kg if glucose under 3 mmol/L (54 mg/dL): 14 kg → 70 mL — given as a separate correction, never as the bolus fluid.",
        options: [
          { t: "10% dextrose 70 mL (5 mL/kg), separate from the bolus", ok: true, why: "Corrects hypoglycaemia that worsens brain injury.", ref: "Chapter; Surviving Sepsis 2020" },
          { t: "10% dextrose 700 mL", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — recheck the per-kg arithmetic." },
          { t: "50% dextrose 70 mL", ok: false, harm: 25, why: "Hypertonic; damages veins." },
          { t: "Ignore; it will correct with fluids", ok: false, harm: 15, why: "Hypoglycaemia needs treatment." }
        ] },
      { type: "choose", tag: "Reassess", scene: "<p><b>After 40 mL/kg</b> (two boluses): still CRT 4 s, pulse 160, BP 74/40; liver now 3 cm, fine crackles at bases. No PICU here.</p>", vitals: { BP: "74/40", Pulse: "160" }, q: "Another bolus?", sec: "manage",
        teach: "Up to 40 mL/kg without PICU, 40–60 mL/kg with PICU; stop if the liver enlarges or crackles appear. Reassess before, during and after each bolus.",
        options: [
          { t: "No more boluses: she has reached 40 mL/kg and shows overload (liver 3 cm, crackles)", ok: true, why: "More fluid would cause pulmonary oedema.", ref: "Bhutan IMNCI; Surviving Sepsis 2020" },
          { t: "Give a third and fourth bolus", ok: false, harm: 25, pit: "overload", why: "Liver enlargement and crackles mean stop." },
          { t: "Give 20 mL/kg over 5 minutes again", ok: false, harm: 25, pit: "overload", why: "Overload signs are already present." },
          { t: "Stop all treatment", ok: false, harm: 25, why: "She is still shocked; she needs a vasoactive drug." }
        ] },
      { type: "choose", tag: "Adrenaline", q: "Still shocked after 40 mL/kg. What next?", sec: "manage",
        teach: "Adrenaline infusion 0.05–0.1 µg/kg/min peripherally or by IO rather than waiting for a central line (or noradrenaline in warm shock); contact PICU. Recipe: 0.3 mg/kg in 50 mL: 1 mL/h = 0.1 µg/kg/min (14 kg → 4.2 mg in 50 mL). Septic: ceftriaxone 80–100 mg/kg within 1 hour.",
        options: [
          { t: "Adrenaline 0.05–0.1 µg/kg/min peripherally or IO (4.2 mg in 50 mL, 0.5–1 mL/h), ceftriaxone, call JDWNRH PICU", ok: true, why: "Fluid-refractory shock needs a vasoactive drug now.", ref: "Surviving Sepsis 2020; chapter" },
          { t: "Wait for a central line before adrenaline", ok: false, harm: 20, why: "Peripheral or IO adrenaline is safe to start." },
          { t: "Adrenaline 1 µg/kg/min", ok: false, harm: 25, pit: "dose-error", why: "That is tenfold the start dose." },
          { t: "Dopamine in a dextrose bolus", ok: false, harm: 20, pit: "dextrose-bolus", why: "Not the recommended agent; never bolus dextrose." }
        ] },
      { type: "choose", tag: "Why?", q: "Why did her BP stay normal until late?", sec: "patho",
        teach: "Children have a small stroke volume, so cardiac output depends on heart rate. Strong vasoconstriction keeps BP normal until a large part of the circulating volume is lost — then the child decompensates suddenly: hypotension → bradycardia → arrest.",
        options: [
          { t: "Tachycardia and vasoconstriction maintain BP until large volume loss, then BP falls suddenly", ok: true, why: "Why perfusion signs matter more than BP.", ref: "Chapter pathophysiology" },
          { t: "Children have higher BP than adults", ok: false, why: "Children have lower BP than adults." },
          { t: "Diarrhoea raises BP", ok: false, why: "Fluid loss lowers BP, not raises it." },
          { t: "The cuff was too small", ok: false, why: "Compensatory physiology explains it." }
        ] },
      { type: "choose", tag: "Malnutrition", scene: "<p><b>Next day</b>: a 2-year-old with severe acute malnutrition (visible wasting) in shock from diarrhoea.</p>", q: "How do you give fluid?", sec: "manage",
        teach: "SAM shock: half-strength saline with 5% glucose or Ringer's lactate with 5% glucose, 15 mL/kg over 1 hour; check every 10 minutes; stop if pulse rises by 15 or breathing by 5. If no improvement after 15 mL/kg, treat as septic shock.",
        options: [
          { t: "15 mL/kg over 1 hour (Ringer's lactate with 5% glucose), checking every 10 minutes", ok: true, why: "The malnourished heart fails with rapid fluids.", ref: "Bhutan IMNCI Chart 7" },
          { t: "20 mL/kg over 5–10 minutes", ok: false, harm: 25, pit: "sam-bolus", why: "Rapid boluses cause pulmonary oedema in SAM." },
          { t: "No fluids at all", ok: false, harm: 20, why: "Shock still needs careful fluid." },
          { t: "150 mL/kg over 1 hour", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — recheck the per-kg arithmetic." }
        ] },
      { type: "choose", tag: "Other shock", scene: "<p><b>A 4-year-old</b> with a known heart murmur: shocked, liver 5 cm, crackles, gallop rhythm.</p>", q: "How do you treat?", sec: "manage",
        teach: "Cardiogenic shock: small boluses of 5–10 mL/kg over 10–20 minutes with close monitoring; early inotrope; treat SVT. Anaphylaxis: adrenaline 0.01 mg/kg IM of 1 mg/mL (max 0.5 mg) — the EM booklet's '0.1 mg/kg of 1:10,000' is an error.",
        options: [
          { t: "Cardiogenic: cautious 5–10 mL/kg over 10–20 minutes, early inotrope, PICU", ok: true, why: "Fluids worsen a failing heart.", ref: "Chapter; EM booklet 2018" },
          { t: "20 mL/kg boluses up to 60 mL/kg", ok: false, harm: 25, pit: "overload", why: "Big liver and crackles: fluid overload." },
          { t: "Furosemide alone", ok: false, harm: 15, why: "Shocked: needs inotrope support." },
          { t: "IM adrenaline 0.1 mg/kg", ok: false, harm: 25, pit: "dose-error", why: "Booklet misprint: anaphylaxis dose is 0.01 mg/kg." }
        ] }
    ],
    debrief: `<ul><li><b>Shock</b> = cold hands + CRT over 3 s + fast weak pulse; BP is late (1–10 y: 70 + 2 × age).</li>
      <li><b>Bolus:</b> RL/NS 10–20 mL/kg — 5–10 min if hypotensive; reassess liver and lungs each time; no dextrose bolus.</li>
      <li><b>Glucose:</b> 10% dextrose 5 mL/kg if under 3 mmol/L.</li>
      <li><b>Limit</b> 40 mL/kg (60 with PICU) or stop at overload → adrenaline 0.05–0.1 µg/kg/min peripheral/IO.</li>
      <li><b>SAM:</b> 15 mL/kg over 1 h. <b>Cardiogenic:</b> 5–10 mL/kg slowly. <b>Anaphylaxis:</b> 0.01 mg/kg IM.</li></ul>`
  });

  /* ===================== 5. Cryptococcal meningitis ===================== */
  add({
    id: "crypto-headache-hiv", chapter: "cryptococcosis", chapterTitle: "Cryptococcosis (Cryptococcal Meningitis)",
    title: "Three weeks of headache", teaser: "A man newly diagnosed with HIV has weeks of headache and blurred vision, little fever and no neck stiffness. The pressure is the killer.", specialty: "Infectious disease", hue: 280, level: 5, diff: 5, band: 5,
    badge: "Drain the Pressure", diagnosis: "Cryptococcal meningitis with raised intracranial pressure in advanced HIV",
    patient: "Man, 38 years, 60 kg, CD4 42", setting: "JDWNRH medical ward",
    vitals: { Temp: "37.8 °C", Pulse: "92", BP: "124/80", GCS: "14" }, start: 45, target: 145,
    decay: { grace: 140, every: 10, drop: 6, why: "Intracranial pressure rose while treatment waited." },
    objectives: [
      { t: "Suspect cryptococcal meningitis and test correctly", stages: [3, 4] },
      { t: "Give induction therapy at the right doses", stages: [5, 6] },
      { t: "Treat raised pressure with repeated LPs", stages: [7] },
      { t: "Time ART correctly and plan consolidation", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "no-op", t: "Doing the LP without measuring opening pressure." },
      { id: "early-art", t: "Starting ART in the first weeks of cryptococcal meningitis." },
      { id: "no-lp", t: "Not repeating LPs for raised pressure." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 38-year-old (60 kg) diagnosed with <b>HIV last week (CD4 42)</b> has had <b>three weeks of worsening headache</b>, and now blurred vision and confusion. He has mild fever and <b>no neck stiffness</b>.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "Headache course", a: "<b>Gradually worse over 3 weeks; vomiting in the mornings.</b>", k: "key", why: "Subacute course with raised pressure.", sec: "presentation" },
        { t: "Vision", a: "<b>Blurred, doubling when looking sideways.</b>", k: "key", why: "Raised pressure; sixth nerve palsy.", sec: "presentation" },
        { t: "TB contacts, cough, weight loss?", a: "Weight loss; no cough.", k: "key", why: "TB meningitis is the main differential.", sec: "ddx" },
        { t: "On ART yet?", a: "Due to start next week.", k: "key", why: "ART timing matters.", sec: "manage" },
        { t: "Skin lesions?", a: "Small umbilicated papules on face.", k: "ok", why: "Skin cryptococcosis can resemble molluscum.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Fundi", a: "<b>Bilateral papilloedema.</b>", k: "key", why: "Raised intracranial pressure.", sec: "presentation" },
        { t: "Cranial nerves", a: "<b>Left sixth nerve palsy.</b>", k: "key", why: "False localising sign of raised pressure.", sec: "presentation" },
        { t: "Neck, limbs", a: "No neck stiffness; no focal limb signs.", k: "key", why: "Meningism is uncommon; no focal signs.", sec: "presentation" },
        { t: "Mouth", a: "Oral thrush.", k: "ok", why: "Advanced immunosuppression.", sec: "presentation" }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "Serum CrAg lateral flow", tier: 1, tat: 20, a: "<b>Positive.</b>", k: "key", why: "Over 99% sensitive and specific.", sec: "invest" },
        { t: "CT head (confusion) then LP with opening pressure", tier: 2, tat: 90, a: "<b>CT normal; opening pressure 38 cm H₂O; CSF CrAg positive, India ink positive, lymphocytes 20, glucose low.</b>", k: "key", why: "Always measure opening pressure.", sec: "invest" },
        { t: "Creatinine, potassium, FBC", tier: 2, tat: 60, a: "Creatinine 0.9; K 3.8; Hb 10.8.", k: "key", why: "Baseline before amphotericin.", sec: "drugs" },
        { t: "CSF Xpert, blood cultures", tier: 2, tat: 120, a: "Xpert negative.", k: "ok", why: "TB meningitis and disseminated disease.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Suspect", q: "CD4 42, weeks of headache, papilloedema, sixth nerve palsy, little fever. What do you suspect?", sec: "presentation",
        teach: "Cryptococcal meningitis: advanced HIV (CD4 under 100); weeks of headache, confusion, blurred vision; fever and neck stiffness often mild. Every person with HIV and low CD4 who has headache needs a CrAg test and LP with opening pressure.",
        options: [
          { t: "Cryptococcal meningitis with raised intracranial pressure", ok: true, why: "Classic subacute picture in advanced HIV.", ref: "Merck 2025; WHO 2022" },
          { t: "Tension headache from stress", ok: false, harm: 25, why: "Papilloedema and nerve palsy in advanced HIV." },
          { t: "Bacterial meningitis", ok: false, why: "Three-week course, lymphocytic CSF." },
          { t: "Migraine", ok: false, harm: 20, why: "Red flags: papilloedema, palsy, CD4 42." }
        ] },
      { type: "choose", tag: "Test", q: "How should the LP be done?", sec: "invest",
        teach: "LP with opening pressure — always measure (41% had over 25 cm H₂O in AMBITION). CT before LP if focal signs or reduced consciousness. CSF CrAg, India ink, culture (gold standard).",
        options: [
          { t: "LP lying on his side with a manometer, measuring opening pressure first", ok: true, why: "Opening pressure guides therapeutic drainage.", ref: "AMBITION 2022; Merck" },
          { t: "LP sitting up without a manometer", ok: false, harm: 15, pit: "no-op", why: "Opening pressure cannot be read sitting or without a manometer." },
          { t: "No LP — serum CrAg is enough", ok: false, harm: 15, pit: "no-lp", why: "LP diagnoses meningitis and treats pressure." },
          { t: "Wait two weeks for culture before treatment", ok: false, harm: 20, why: "CrAg allows immediate treatment." }
        ] },
      { type: "choose", tag: "Induction", q: "He weighs 60 kg. What induction regimen?", sec: "manage", heal: 15,
        teach: "Liposomal amphotericin B 10 mg/kg once on day 1 (60 kg → 600 mg, in 1 L 5% dextrose over 2 h, 1 L saline before) + flucytosine 100 mg/kg/day (6 g/day) + fluconazole 1,200 mg/day for 14 days (AMBITION; WHO 2022). Flucytosine is not on NEML — without it, amphotericin + high-dose fluconazole and refer.",
        options: [
          { t: "Liposomal amphotericin 600 mg once + flucytosine 6 g/day + fluconazole 1,200 mg/day for 14 days", ok: true, why: "WHO-preferred single-dose regimen (AMBITION).", ref: "WHO 2022; Jarvis 2022 (AMBITION)" },
          { t: "Liposomal amphotericin 60 mg once", ok: false, harm: 25, pit: "dose-error", why: "One-tenth dose: 10 mg/kg is 600 mg." },
          { t: "Fluconazole 200 mg daily alone", ok: false, harm: 25, why: "Maintenance dose; inadequate induction." },
          { t: "Liposomal amphotericin 6,000 mg", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — recheck the per-kg arithmetic." }
        ] },
      { type: "choose", tag: "Monitoring", q: "What must you monitor with amphotericin?", sec: "drugs",
        teach: "Amphotericin toxicity: low potassium, kidney injury, anaemia; flucytosine marrow toxicity. Give 1 L normal saline before amphotericin; check potassium and creatinine.",
        options: [
          { t: "Potassium, creatinine and Hb; 1 L saline before the dose; flucytosine blood counts", ok: true, why: "Prevents and detects toxicity early.", ref: "AMBITION; chapter drug table" },
          { t: "Nothing; single dose is harmless", ok: false, harm: 15, why: "Hypokalaemia and AKI still occur." },
          { t: "Liver tests only", ok: false, harm: 10, why: "Kidney and potassium are the main risks." },
          { t: "Restrict fluids to protect the brain", ok: false, harm: 15, why: "Pre-hydration protects the kidneys." }
        ] },
      { type: "choose", tag: "Pressure", q: "Opening pressure was 38 cm H₂O. What now?", sec: "manage",
        teach: "Raised pressure: daily therapeutic LPs until opening pressure under 20 cm H₂O (AMBITION). Pressure, not the fungus alone, causes blindness and death. WHO 2022 advises against adjunctive steroids, mannitol and acetazolamide for this.",
        options: [
          { t: "Drain CSF to under 20 cm H₂O now and repeat LPs daily until pressure stays under 20", ok: true, why: "Therapeutic LPs prevent blindness and death.", ref: "AMBITION 2022" },
          { t: "Mannitol and acetazolamide instead of LPs", ok: false, harm: 20, pit: "no-lp", why: "Repeated LPs are the treatment." },
          { t: "One LP is enough", ok: false, harm: 20, pit: "no-lp", why: "Pressure re-accumulates within a day." },
          { t: "Steroids to reduce pressure", ok: false, harm: 15, why: "WHO 2022 advises against routine adjunctive steroids." }
        ] },
      { type: "choose", tag: "Why?", q: "Why is pressure so high in cryptococcal meningitis?", sec: "patho",
        teach: "Inhaled yeast spreads to the meninges when T-cell immunity fails; the polysaccharide capsule blocks CSF outflow at the arachnoid villi → raised pressure → headache, blindness, coma.",
        options: [
          { t: "The fungal capsule blocks CSF absorption, so pressure builds", ok: true, why: "Explains why drainage helps.", ref: "Merck 2025" },
          { t: "The brain abscesses", ok: false, why: "CT is normal — no abscess." },
          { t: "Hydrocephalus from TB", ok: false, why: "Xpert negative; CrAg positive." },
          { t: "High blood pressure", ok: false, why: "His systemic BP is normal." }
        ] },
      { type: "choose", tag: "ART", q: "When should ART start?", sec: "manage",
        teach: "ART at 4–6 weeks after starting antifungal treatment (AMBITION) — not earlier (early ART raised mortality in cryptococcal meningitis).",
        options: [
          { t: "4–6 weeks after starting antifungal treatment", ok: true, why: "Early ART in cryptococcal meningitis raises mortality.", ref: "AMBITION; WHO 2022" },
          { t: "Today, as planned", ok: false, harm: 20, pit: "early-art", why: "Too early in cryptococcal meningitis." },
          { t: "Within 7 days, as in other OIs", ok: false, harm: 15, pit: "early-art", why: "Cryptococcal meningitis is the exception." },
          { t: "Never — he is too sick", ok: false, harm: 20, why: "ART is essential long term." }
        ] },
      { type: "choose", tag: "After induction", q: "What follows induction?", sec: "manage",
        teach: "Consolidation: fluconazole 800 mg/day for 8 weeks; maintenance fluconazole 200 mg/day until CD4 over 100 on ART. Relapse comes from poor fluconazole adherence. 10-week mortality 24.8% even with the best regimen.",
        options: [
          { t: "Fluconazole 800 mg/day for 8 weeks, then 200 mg/day until CD4 over 100 on ART", ok: true, why: "Consolidation and maintenance prevent relapse.", ref: "AMBITION; Merck" },
          { t: "Stop antifungals after 2 weeks", ok: false, harm: 20, why: "Stopping at 2 weeks makes relapse likely." },
          { t: "Fluconazole 8,000 mg/day", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — recheck the per-kg arithmetic." },
          { t: "Lifelong amphotericin", ok: false, harm: 15, why: "Toxic; fluconazole is maintenance." }
        ] }
    ],
    debrief: `<ul><li><b>HIV, CD4 under 100, headache</b> → serum CrAg and LP with opening pressure.</li>
      <li><b>Induction:</b> liposomal amphotericin 10 mg/kg once + flucytosine 100 mg/kg/day + fluconazole 1,200 mg/day × 14 days (no flucytosine: amphotericin + high-dose fluconazole, refer).</li>
      <li><b>Pressure:</b> daily LPs until under 20 cm H₂O — not mannitol or steroids.</li>
      <li><b>Toxicity:</b> potassium, creatinine, Hb; 1 L saline first.</li>
      <li><b>ART at 4–6 weeks.</b> Fluconazole 800 mg × 8 weeks → 200 mg until CD4 over 100.</li></ul>`
  });
})();
