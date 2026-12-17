/* Clinical Quest cases, set 49 (17 Dec 2026): referral hospital cases (band 4) —
   obstetric DIC, dapsone methaemoglobinaemia, malignant hyperthermia,
   acute mesenteric ischaemia, toxic epidermal necrolysis.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Obstetric DIC ===================== */
  add({
    id: "dic-abruption-gelephu", chapter: "dic-adult", chapterTitle: "Disseminated Intravascular Coagulation (DIC)",
    title: "Blood that won't clot", teaser: "After a severe abruption, blood oozes from every cannula site and the uterus keeps bleeding. Blood in a glass tube is still liquid at 20 minutes. Treat the cause — and replace what she's consumed.", specialty: "Haematology", hue: 355, level: 4, diff: 4, band: 4,
    badge: "Treat the Cause, Replace if Bleeding", diagnosis: "Acute obstetric DIC after placental abruption",
    patient: "Woman, 32 years, 60 kg", setting: "Regional referral hospital, Gelephu",
    vitals: { Pulse: "128", BP: "84/52", RR: "26", SpO2: "95%" }, start: 40, target: 80,
    objectives: [
      { t: "Recognise DIC at the bedside", stages: [3] },
      { t: "Treat the cause and replace by weight", stages: [4, 5] },
      { t: "Know when not to transfuse", stages: [7] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Blood product dose errors." },
      { id: "ignore-cause", t: "Giving products without treating the cause." },
      { id: "tests-only", t: "Transfusing for abnormal tests alone." }
    ],
    intro: "<p>A 32-year-old (60 kg) delivered a stillborn baby after a <b>severe abruption</b>. Now blood <b>oozes from cannula sites</b> and her <b>uterus keeps bleeding</b>.</p>",
    stages: [
      { type: "history", q: "Ask the team.", items: [
        { t: "Blood loss so far", a: "<b>About 2 litres.</b>", k: "key", why: "Severity.", sec: "manage" },
        { t: "Uterotonics given", a: "Oxytocin 10 units only.", k: "key", why: "Treat the PPH cause.", sec: "manage" },
        { t: "Pre-eclampsia", a: "BP was 150/100 before.", k: "ok", why: "Linked cause.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Oozing sites", a: "<b>Cannula and injection sites bleeding; bruises.</b>", k: "key", why: "Classic DIC sign.", sec: "presentation" },
        { t: "Uterus", a: "<b>Boggy, bleeding.</b>", k: "key", why: "Atony plus coagulopathy.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "20-minute whole blood clotting test", tier: 1, tat: 20, a: "<b>Not clotted at 20 minutes.</b>", k: "key", why: "Bedside coagulopathy.", sec: "glance" },
        { t: "Platelets, PT, APTT, fibrinogen", tier: 2, tat: 60, a: "<b>Platelets 48; fibrinogen 0.8 g/L; PT prolonged.</b>", k: "key", why: "Confirms DIC.", sec: "glance" },
        { t: "Crossmatch", tier: 2, tat: 45, a: "Sent.", k: "ok", why: "Products.", sec: "manage" }
      ] },
      { type: "choose", tag: "Recognise", q: "Oozing from sites, uncontrolled uterine bleeding, unclotted 20-minute test, low platelets and fibrinogen.", sec: "glance",
        teach: "DIC is always secondary — widespread clotting consumes platelets and factors, so the patient clots and bleeds. Obstetric causes: abruption, PPH, retained products, AFE, HELLP. Bedside: 20-minute whole blood clotting test.",
        options: [
          { t: "Acute DIC secondary to abruption", ok: true, why: "Consumptive coagulopathy with an obvious cause.", ref: "ISTH; chapter" },
          { t: "Haemophilia", ok: false, harm: 15, why: "New bleeding with an obstetric trigger." },
          { t: "Atony alone", ok: false, harm: 20, why: "Oozing sites show coagulopathy." },
          { t: "ITP", ok: false, harm: 15, why: "Fibrinogen and PT are abnormal too." }
        ] },
      { type: "choose", tag: "Cause", q: "First priority?", sec: "manage", heal: 15,
        teach: "Treat the cause: obstetric — uterotonics, evacuate retained products, control PPH surgically; restore volume. Tranexamic acid in obstetric and trauma haemorrhage.",
        options: [
          { t: "Uterotonics and surgical control of PPH, tranexamic acid 1 g, restore volume with blood", ok: true, why: "DIC stops when the cause is treated.", ref: "Chapter" },
          { t: "Products only, ignore the uterus", ok: false, harm: 25, pit: "ignore-cause", why: "Bleeding continues without source control." },
          { t: "Heparin", ok: false, harm: 30, why: "Heparin is for thrombosis-predominant DIC, not bleeding." },
          { t: "Prothrombin complex concentrate", ok: false, harm: 15, why: "PCC is not recommended in DIC." }
        ] },
      { type: "choose", tag: "Replace", q: "Bleeding, platelets 48, fibrinogen 0.8, PT long; 60 kg.", sec: "manage",
        teach: "Replace if bleeding: platelets if < 50 with bleeding; FFP about 15 mL/kg (60 kg → 900 mL) for prolonged PT/APTT; cryoprecipitate for low fibrinogen (each unit 150–300 mg).",
        options: [
          { t: "Platelets, FFP 900 mL (15 mL/kg), and cryoprecipitate for fibrinogen 0.8", ok: true, why: "Replaces consumed products in a bleeding patient.", ref: "Bhutan blood guideline; chapter" },
          { t: "FFP 9,000 mL", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 15 mL/kg is 900 mL." },
          { t: "Red cells only", ok: false, harm: 20, why: "Clotting factors and fibrinogen are needed." },
          { t: "Vitamin K only", ok: false, harm: 20, why: "Too slow; consumption needs replacement." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does she clot and bleed at once?", sec: "patho",
        teach: "Tissue factor (placenta) → thrombin and fibrin everywhere; fibrinolysis activated; platelets and factors consumed → bleeding; microthrombi → organ failure; fragments → haemolysis.",
        options: [
          { t: "Placental tissue factor triggers clotting everywhere, using up platelets and factors", ok: true, why: "Explains replacement plus cause control.", ref: "Chapter" },
          { t: "She was born with low factors", ok: false, why: "It is acquired consumption." },
          { t: "Blood thinners", ok: false, why: "It is consumption, not drugs." },
          { t: "Too much fluid only", ok: false, why: "Consumption is the mechanism." }
        ] },
      { type: "choose", tag: "Restraint", scene: "<p><b>A septic patient on the ward</b>: platelets 40, PT prolonged, fibrinogen 1.4 — no bleeding, no procedure planned.</p>", q: "Transfuse?", sec: "manage",
        teach: "Do not transfuse for abnormal tests alone in a non-bleeding patient (platelets only if < 10–20 or falling fast); treat sepsis; VTE prophylaxis in non-bleeding acute DIC; no routine tranexamic acid in sepsis DIC.",
        options: [
          { t: "No products — treat the sepsis, repeat tests, VTE prophylaxis if not bleeding", ok: true, why: "Products are for bleeding or procedures.", ref: "Bhutan blood guideline; chapter" },
          { t: "Platelets and FFP to correct the numbers", ok: false, harm: 20, pit: "tests-only", why: "Don't treat numbers in a non-bleeding patient." },
          { t: "Tranexamic acid", ok: false, harm: 15, why: "Not routinely in sepsis DIC." },
          { t: "Ignore — repeat in a week", ok: false, harm: 15, why: "Trends matter; repeat soon." }
        ] }
    ],
    debrief: `<ul><li><b>DIC is secondary</b> — oozing sites, unclotted 20-minute test, low platelets/fibrinogen, long PT.</li>
      <li><b>Treat the cause</b> (deliver, uterotonics, surgery, antibiotics, antivenom).</li>
      <li><b>Replace if bleeding:</b> platelets &lt; 50, FFP 15 mL/kg, cryoprecipitate for low fibrinogen; TXA in obstetric/trauma bleeding.</li>
      <li><b>No products</b> for abnormal tests alone; no PCC.</li></ul>`
  });

  /* ===================== 2. Methaemoglobinaemia ===================== */
  add({
    id: "methb-dapsone", chapter: "methaemoglobinaemia", chapterTitle: "Methaemoglobinaemia",
    title: "Blue despite oxygen", teaser: "A woman on dapsone is grey-blue and breathless. On 15 L of oxygen her saturation stays at 85%. Her blood looks like chocolate. The antidote is blue too.", specialty: "Toxicology", hue: 225, level: 4, diff: 4, band: 4,
    badge: "Chocolate Blood", diagnosis: "Dapsone-induced methaemoglobinaemia",
    patient: "Woman, 40 years, 50 kg", setting: "Regional referral hospital, Mongar",
    vitals: { SpO2: "85% (15 L O₂)", Pulse: "112", RR: "26", BP: "124/78" }, start: 45, target: 79,
    objectives: [
      { t: "Recognise methaemoglobinaemia", stages: [3] },
      { t: "Stop the cause and give methylene blue safely", stages: [4] },
      { t: "Handle G6PD deficiency", stages: [6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Methylene blue dose errors." },
      { id: "more-o2-only", t: "Relying on oxygen alone." },
      { id: "mb-g6pd", t: "Methylene blue in G6PD deficiency." }
    ],
    intro: "<p>A 40-year-old (50 kg) started <b>dapsone</b> 3 weeks ago for dermatitis herpetiformis. She is <b>grey-blue and breathless</b>; SpO₂ stays at 85% on high-flow oxygen.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Medicines", a: "<b>Dapsone 100 mg daily for 3 weeks.</b>", k: "key", why: "Classic cause.", sec: "glance" },
        { t: "Other exposures", a: "No nitrites, dyes or anaesthetic sprays.", k: "ok", why: "Other causes.", sec: "glance" },
        { t: "G6PD status", a: "<b>Unknown.</b>", k: "key", why: "Decides methylene blue safety.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Colour", a: "<b>Blue-grey lips and nails; chest clear.</b>", k: "key", why: "Cyanosis without lung disease.", sec: "glance" },
        { t: "Mental state", a: "Anxious, headache.", k: "ok", why: "Symptomatic.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Blood appearance", tier: 1, tat: 1, a: "<b>Chocolate-brown, doesn't redden in air.</b>", k: "key", why: "Classic sign.", sec: "glance" },
        { t: "Blood gas co-oximetry", tier: 2, tat: 15, a: "<b>MetHb 32%; PaO₂ 280 mmHg.</b>", k: "key", why: "Normal PaO₂ with low SpO₂ — saturation gap.", sec: "glance" },
        { t: "G6PD screen", tier: 2, tat: 60, a: "Normal.", k: "key", why: "Safe for methylene blue.", sec: "manage" }
      ] },
      { type: "choose", tag: "Recognise", q: "Cyanosis unresponsive to oxygen, chocolate blood, high PaO₂, on dapsone.", sec: "glance",
        teach: "Cyanosis that doesn't improve with oxygen in someone on dapsone or exposed to nitrites, anilines or local anaesthetic sprays = methaemoglobinaemia. Haem iron oxidised Fe²⁺ → Fe³⁺ — can't carry oxygen.",
        options: [
          { t: "Dapsone-induced methaemoglobinaemia", ok: true, why: "Saturation gap and chocolate blood.", ref: "Merck; Alsaleh 2026" },
          { t: "Pulmonary embolism", ok: false, harm: 15, why: "Her PaO₂ is high, so not PE." },
          { t: "Pneumonia", ok: false, harm: 15, why: "Her chest is clear on examination." },
          { t: "Faulty oximeter", ok: false, harm: 15, why: "Chocolate blood confirms it." }
        ] },
      { type: "choose", tag: "Treat", q: "MetHb 32%, symptomatic, G6PD normal, 50 kg.", sec: "manage", heal: 15,
        teach: "Stop the cause; high-flow oxygen; treat if symptomatic or > 20–30%: methylene blue 1–2 mg/kg IV over 5–30 min, max 100 mg (50 kg → 50–100 mg). Check G6PD first when possible.",
        options: [
          { t: "Stop dapsone, oxygen, methylene blue 50–100 mg IV (1–2 mg/kg) over 5–30 minutes", ok: true, why: "Reduces Fe³⁺ back to Fe²⁺.", ref: "Merck; Alsaleh 2026" },
          { t: "Methylene blue 1,000 mg", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — max 100 mg." },
          { t: "More oxygen only", ok: false, harm: 20, pit: "more-o2-only", why: "Oxygen can't fix oxidised haemoglobin." },
          { t: "Continue dapsone", ok: false, harm: 20, why: "Stop the cause — dapsone." }
        ] },
      { type: "choose", tag: "Why?", q: "Why doesn't oxygen help?", sec: "patho",
        teach: "Haem iron oxidised from Fe²⁺ to Fe³⁺ cannot carry oxygen; extra inspired oxygen raises PaO₂ but does not restore functional haemoglobin.",
        options: [
          { t: "Oxidised (ferric) haemoglobin can't carry oxygen, however much you give", ok: true, why: "Explains the saturation gap.", ref: "Alsaleh 2026" },
          { t: "Lung damage", ok: false, why: "Her PaO₂ of 280 rules out lung failure." },
          { t: "Heart shunt", ok: false, why: "It is a haemoglobin problem." },
          { t: "Low haemoglobin", ok: false, why: "Abnormal haemoglobin, not low." }
        ] },
      { type: "choose", tag: "G6PD", scene: "<p><b>Another patient</b> with methaemoglobinaemia from a nitrite is known to have G6PD deficiency.</p>", q: "Treatment?", sec: "manage",
        teach: "G6PD deficiency or methylene blue unavailable: ascorbic acid; refractory: transfusion, exchange transfusion, haemodialysis, hyperbaric oxygen. Methylene blue was not found in NEML 2025 — confirm stock.",
        options: [
          { t: "Avoid methylene blue; give ascorbic acid; exchange transfusion if refractory", ok: true, why: "Methylene blue needs G6PD to work and can cause haemolysis.", ref: "Alsaleh 2026; Merck" },
          { t: "Methylene blue anyway", ok: false, harm: 25, pit: "mb-g6pd", why: "Ineffective and risks haemolysis." },
          { t: "Oxygen alone indefinitely", ok: false, harm: 15, pit: "more-o2-only", why: "Treat if symptomatic, not oxygen alone." },
          { t: "Dapsone", ok: false, harm: 25, why: "A cause of methaemoglobinaemia." }
        ] }
    ],
    debrief: `<ul><li><b>Cyanosis not fixed by oxygen</b> + dapsone/nitrite/aniline/anaesthetic spray = methaemoglobinaemia; chocolate blood; saturation gap.</li>
      <li><b>Stop the cause,</b> oxygen; treat if symptomatic or &gt; 20–30%.</li>
      <li><b>Methylene blue</b> 1–2 mg/kg over 5–30 min (max 100 mg); check G6PD.</li>
      <li><b>G6PD deficiency:</b> ascorbic acid; exchange transfusion if refractory.</li></ul>`
  });

  /* ===================== 3. Malignant hyperthermia ===================== */
  add({
    id: "malignant-hyperthermia-or", chapter: "malignant-hyperthermia", chapterTitle: "Malignant hyperthermia",
    title: "Jaw like a vice", teaser: "After suxamethonium the young man's jaw won't open. Twenty minutes into sevoflurane his end-tidal CO₂ is climbing and his heart rate is 140. Stop the gas. Find the dantrolene.", specialty: "Anaesthesia", hue: 15, level: 4, diff: 4, band: 4,
    badge: "Stop, Dantrolene, Cool", diagnosis: "Malignant hyperthermia",
    patient: "Man, 22 years, 70 kg", setting: "Operating theatre, JDWNRH",
    vitals: { HR: "140", EtCO2: "72 mmHg", Temp: "38.9 °C (rising)", SpO2: "93%" }, start: 40, target: 29,
    objectives: [
      { t: "Recognise malignant hyperthermia", stages: [3] },
      { t: "Stop triggers and give dantrolene", stages: [4] },
      { t: "Treat complications and counsel family", stages: [6] }
    ],
    pitfalls: [
      { id: "continue-volatile", t: "Continuing volatile anaesthetic." },
      { id: "dose-error", t: "Dantrolene dose errors." },
      { id: "verapamil-mh", t: "Verapamil or diltiazem with dantrolene." }
    ],
    intro: "<p>A 22-year-old (70 kg) for appendicectomy had <b>jaw rigidity after suxamethonium</b>. Twenty minutes into sevoflurane, <b>end-tidal CO₂ is rising</b> despite increased ventilation.</p>",
    stages: [
      { type: "history", q: "Ask (pre-op notes, family).", items: [
        { t: "Family anaesthetic problems", a: "<b>An uncle 'nearly died under anaesthesia'.</b>", k: "key", why: "Inherited susceptibility.", sec: "populations" },
        { t: "Drugs given", a: "<b>Suxamethonium, sevoflurane.</b>", k: "key", why: "Triggers.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Muscles", a: "<b>Masseter rigidity, generalised stiffness.</b>", k: "key", why: "Often the first sign.", sec: "glance" },
        { t: "Temperature trend", a: "<b>Up 1.5 °C in 15 minutes.</b>", k: "key", why: "Hyperthermia (late).", sec: "glance" },
        { t: "Soda lime canister", a: "Hot.", k: "ok", why: "CO₂ production.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Blood gas, K⁺", tier: 2, tat: 10, a: "<b>pH 7.12, PaCO₂ 78; K 6.6.</b>", k: "key", why: "Mixed acidosis, hyperkalaemia.", sec: "manage" },
        { t: "CK, clotting", tier: 2, tat: 60, a: "CK 9,000; clotting deranged.", k: "ok", why: "Rhabdomyolysis; DIC risk.", sec: "manage" }
      ] },
      { type: "choose", tag: "Recognise", q: "Jaw rigidity, rising EtCO₂, tachycardia, rising temperature under volatile anaesthesia.", sec: "glance",
        teach: "Malignant hyperthermia: triggered by suxamethonium and volatile agents — jaw rigidity, rising EtCO₂, tachycardia, hyperthermia. DIC is the usual cause of death.",
        options: [
          { t: "Malignant hyperthermia", ok: true, why: "Classic triggered syndrome.", ref: "Merck" },
          { t: "Light anaesthesia — turn up the sevoflurane", ok: false, harm: 30, pit: "continue-volatile", why: "More volatile adds more trigger." },
          { t: "Sepsis from appendicitis", ok: false, harm: 15, why: "Rigidity and EtCO₂ rise point to MH." },
          { t: "Equipment fault", ok: false, harm: 15, why: "The clinical picture is MH." }
        ] },
      { type: "choose", tag: "Act", q: "70 kg. Orders?", sec: "manage", heal: 15,
        teach: "Stop triggers (volatile off, change to IV anaesthesia), 100% oxygen, hyperventilate; dantrolene 2.5 mg/kg IV (70 kg → 175 mg), repeat every 5 min until settling; cool rapidly; treat hyperkalaemia (calcium gluconate, insulin–glucose); bicarbonate for acidosis.",
        options: [
          { t: "Stop sevoflurane, 100% O₂ hyperventilation, dantrolene 175 mg IV repeated, cool, treat K⁺ 6.6", ok: true, why: "Dantrolene stops muscle calcium release.", ref: "Merck" },
          { t: "Dantrolene 1,750 mg", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 2.5 mg/kg is 175 mg." },
          { t: "Continue sevoflurane and give paracetamol", ok: false, harm: 30, pit: "continue-volatile", why: "The trigger continues unchecked." },
          { t: "Verapamil for tachycardia", ok: false, harm: 25, pit: "verapamil-mh", why: "Verapamil is avoided in MH (Merck)." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does MH cause heat and CO₂?", sec: "patho",
        teach: "Inherited receptor defect → uncontrolled calcium release in skeletal muscle on exposure to triggers → sustained contraction, hypermetabolism (CO₂, heat), rhabdomyolysis, hyperkalaemia.",
        options: [
          { t: "Uncontrolled calcium release in muscle drives runaway metabolism", ok: true, why: "This explains why dantrolene works.", ref: "Merck" },
          { t: "Infection", ok: false, why: "It is muscle calcium release." },
          { t: "Brain thermostat failure", ok: false, why: "The heat comes from muscle." },
          { t: "Drug allergy", ok: false, why: "Inherited receptor defect." }
        ] },
      { type: "choose", tag: "After", q: "Settled. Arrhythmia and family?", sec: "manage",
        teach: "Arrhythmia: amiodarone; avoid verapamil/diltiazem. Monitor for recrudescence, DIC, rhabdomyolysis. Families: inherited — counsel, record, refer for testing; avoid triggers in relatives.",
        options: [
          { t: "Amiodarone if arrhythmia, ICU monitoring for DIC and rhabdomyolysis, alert card and family counselling", ok: true, why: "Prevents death now and in relatives.", ref: "Merck; chapter" },
          { t: "Diltiazem for rate control", ok: false, harm: 25, pit: "verapamil-mh", why: "Diltiazem is avoided in MH (Merck)." },
          { t: "Discharge same day", ok: false, harm: 20, why: "Recrudescence and DIC risk." },
          { t: "No family advice", ok: false, harm: 15, why: "Relatives may be susceptible." }
        ] }
    ],
    debrief: `<ul><li><b>Triggers:</b> suxamethonium, volatiles. Signs: jaw rigidity, ↑ EtCO₂, tachycardia, hyperthermia (late).</li>
      <li><b>Stop triggers,</b> 100% O₂, dantrolene 2.5 mg/kg repeated, cool, treat K⁺.</li>
      <li><b>Avoid verapamil/diltiazem;</b> amiodarone for arrhythmia.</li>
      <li><b>DIC</b> is the usual cause of death; counsel the family. Know where your dantrolene is.</li></ul>`
  });

  /* ===================== 4. Mesenteric ischaemia ===================== */
  add({
    id: "sma-embolus-af", chapter: "mesenteric-ischaemia", chapterTitle: "Mesenteric Ischaemia and Ischaemic Colitis",
    title: "Pain out of proportion", teaser: "A 72-year-old with AF stopped her warfarin months ago. She's writhing with central abdominal pain, but her belly is soft. The bowel has about six hours.", specialty: "Surgery", hue: 280, level: 4, diff: 4, band: 4,
    badge: "Soft Belly, Severe Pain", diagnosis: "Acute mesenteric ischaemia (SMA embolus)",
    patient: "Woman, 72 years", setting: "Regional referral hospital, Gelephu",
    vitals: { Pulse: "112 irregular", BP: "138/84", Temp: "37.0 °C", RR: "22" }, start: 40, target: 79,
    objectives: [
      { t: "Suspect mesenteric ischaemia", stages: [3] },
      { t: "Resuscitate and image or operate", stages: [4] },
      { t: "Long-term prevention", stages: [6] }
    ],
    pitfalls: [
      { id: "false-reassure", t: "Reassured by a soft abdomen or normal lactate." },
      { id: "delay-cta", t: "Delaying imaging or surgery." }
    ],
    intro: "<p>A 72-year-old with <b>rheumatic AF</b>, who stopped warfarin months ago, has <b>sudden severe central abdominal pain</b> for 2 hours and has vomited.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Onset", a: "<b>Sudden, severe.</b>", k: "key", why: "Embolic.", sec: "glance" },
        { t: "Anticoagulation", a: "<b>Stopped warfarin 4 months ago.</b>", k: "key", why: "Embolus risk.", sec: "overview" },
        { t: "Pain after meals before", a: "No.", k: "ok", why: "Thrombosis vs embolus.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Abdomen", a: "<b>Soft, mild tenderness, writhing.</b>", k: "key", why: "Pain out of proportion.", sec: "glance" },
        { t: "Pulse", a: "Irregularly irregular.", k: "key", why: "AF.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Lactate", tier: 2, tat: 15, a: "1.9 mmol/L.", k: "ok", why: "Normal lactate doesn't exclude it.", sec: "glance" },
        { t: "CT angiography", tier: 3, tat: 60, a: "<b>SMA occlusion.</b>", k: "key", why: "Diagnosis.", sec: "glance" }
      ] },
      { type: "choose", tag: "Suspect", q: "AF off anticoagulation, sudden severe pain, soft abdomen, normal lactate.", sec: "glance",
        teach: "Age > 50 with AF/heart disease + sudden severe abdominal pain, soft abdomen, little tenderness = suspect mesenteric ischaemia. Normal lactate/X-ray does not exclude it. Necrosis can begin 6 h after onset.",
        options: [
          { t: "Acute mesenteric ischaemia — probable SMA embolus", ok: true, why: "Pain out of proportion with AF.", ref: "Chapter" },
          { t: "Gastritis — antacid", ok: false, harm: 25, pit: "false-reassure", why: "Pain out of proportion is a red flag." },
          { t: "Normal lactate — excluded", ok: false, harm: 25, pit: "false-reassure", why: "Normal lactate doesn't exclude." },
          { t: "Constipation", ok: false, harm: 20, why: "Sudden severe pain doesn't fit." }
        ] },
      { type: "choose", tag: "Act", q: "Orders?", sec: "manage", heal: 15,
        teach: "Resuscitate with IV fluids; broad-spectrum antibiotics (ceftriaxone + metronidazole); peritonitis → straight to theatre; otherwise CT angiography; embolectomy, revascularisation, resection; second look if viability uncertain.",
        options: [
          { t: "IV fluids, ceftriaxone + metronidazole, urgent CT angiography and surgical/IR team for embolectomy", ok: true, why: "Mortality is low before infarction.", ref: "Chapter" },
          { t: "Observe overnight", ok: false, harm: 30, pit: "delay-cta", why: "Necrosis begins within 6 h." },
          { t: "Wait for lactate to rise", ok: false, harm: 25, pit: "false-reassure", why: "Rising lactate means dead bowel." },
          { t: "Discharge with analgesia", ok: false, harm: 30, pit: "delay-cta", why: "Discharge is a fatal delay." }
        ] },
      { type: "choose", tag: "Why?", q: "Why is the belly soft early?", sec: "patho",
        teach: "Early ischaemia affects the mucosa (pain from ischaemia) before the full wall dies and the peritoneum is irritated — signs appear only after infarction.",
        options: [
          { t: "The bowel lining is ischaemic before the outer wall dies and irritates the peritoneum", ok: true, why: "Explains pain out of proportion.", ref: "Chapter" },
          { t: "She is exaggerating", ok: false, harm: 15, why: "The pain is real ischaemia." },
          { t: "Morphine masked it", ok: false, why: "This is the natural course." },
          { t: "No bowel involvement", ok: false, why: "CT angiography shows SMA occlusion." }
        ] },
      { type: "choose", tag: "Prevent", q: "After embolectomy?", sec: "manage",
        teach: "Long-term anticoagulation after embolus (AF) or venous thrombosis; antiplatelet after arterial thrombosis/stenting.",
        options: [
          { t: "Long-term anticoagulation for AF", ok: true, why: "This prevents further emboli.", ref: "Chapter" },
          { t: "No anticoagulation", ok: false, harm: 25, why: "Recurrence is high without it." },
          { t: "Aspirin alone for AF", ok: false, harm: 15, why: "AF needs anticoagulation, not aspirin." },
          { t: "Stop AF medicines", ok: false, harm: 15, why: "Rate control should continue." }
        ] }
    ],
    debrief: `<ul><li><b>Suspect:</b> &gt; 50, AF/heart disease, sudden severe pain, soft abdomen — pain out of proportion.</li>
      <li><b>Normal lactate/X-ray</b> doesn't exclude; necrosis from 6 h.</li>
      <li><b>Fluids, antibiotics, CT angiography;</b> peritonitis → theatre.</li>
      <li><b>Long-term anticoagulation</b> after embolus.</li></ul>`
  });

  /* ===================== 5. TEN ===================== */
  add({
    id: "ten-allopurinol", chapter: "sjs-adult", chapterTitle: "Stevens–Johnson Syndrome & Toxic Epidermal Necrolysis — Adults",
    title: "Skin that slides off", teaser: "Three weeks after starting allopurinol, a man has sore eyes, a burning mouth and dusky blisters. The skin wrinkles and slides under your thumb. Stop the drug today.", specialty: "Dermatology", hue: 330, level: 4, diff: 4, band: 4,
    badge: "Stop Every Suspect", diagnosis: "Toxic epidermal necrolysis (allopurinol)",
    patient: "Man, 58 years, 65 kg", setting: "JDWNRH, Thimphu",
    vitals: { Temp: "38.8 °C", Pulse: "116", BP: "108/68", RR: "22" }, start: 40, target: 79,
    objectives: [
      { t: "Recognise SJS/TEN and the culprit", stages: [3] },
      { t: "Stop the drug and give supportive care", stages: [4, 5] },
      { t: "Specialist therapy", stages: [7] }
    ],
    pitfalls: [
      { id: "continue-drug", t: "Continuing a suspect drug." },
      { id: "burn-formula", t: "Using burn fluid formulas blindly." },
      { id: "prophylactic-abx", t: "Routine prophylactic antibiotics." }
    ],
    intro: "<p>A 58-year-old (65 kg) started <b>allopurinol 3 weeks ago</b> for gout. He has fever, <b>sore eyes, painful mouth</b>, and <b>dusky spots that blister</b> over his trunk.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "New drugs in last 8 weeks", a: "<b>Allopurinol 300 mg started 3 weeks ago.</b>", k: "key", why: "Classic culprit (SATAN).", sec: "glance" },
        { t: "Swallowing, urine", a: "Painful swallowing; burning urine.", k: "key", why: "Mucosal sites.", sec: "glance" },
        { t: "Kidney function", a: "CKD stage 3.", k: "ok", why: "Raises allopurinol risk.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Skin", a: "<b>Dusky targets, blisters; skin shears with pressure (Nikolsky); ~35% detached.</b>", k: "key", why: "TEN > 30%.", sec: "glance" },
        { t: "Mucosa", a: "<b>Oral erosions, conjunctivitis, genital ulcers.</b>", k: "key", why: "≥ 2 mucosal sites.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "SCORTEN bloods (urea, glucose, bicarbonate)", tier: 2, tat: 60, a: "Urea 14; bicarbonate 18.", k: "key", why: "Prognosis.", sec: "glance" },
        { t: "Cultures", tier: 2, tat: 2880, a: "Taken from skin.", k: "ok", why: "Monitor for sepsis.", sec: "manage" }
      ] },
      { type: "choose", tag: "Recognise", q: "New allopurinol, fever, two mucosal sites, 35% detachment.", sec: "glance",
        teach: "SJS < 10% BSA, overlap 10–30%, TEN > 30%. Almost always a drug started in the previous 8 weeks. STG SATAN: Sulfonamides, Allopurinol, Tetracyclines/thioacetazone, Antiepileptics, NSAIDs/nevirapine.",
        options: [
          { t: "Toxic epidermal necrolysis caused by allopurinol", ok: true, why: "Over 30% detachment, mucosal involvement, new culprit drug.", ref: "Bhutan STG §16.3.2" },
          { t: "Chickenpox", ok: false, harm: 15, why: "Sheet-like detachment and mucosal ulcers." },
          { t: "Gout flare rash", ok: false, harm: 25, pit: "continue-drug", why: "This is drug-induced necrolysis." },
          { t: "Burns", ok: false, why: "There is no burn history." }
        ] },
      { type: "choose", tag: "Stop", q: "First actions?", sec: "manage", heal: 15,
        teach: "Stop every suspect drug today; record name, dose, start date; refer early to ICU/burns/dermatology; single warm room, barrier nursing; leave detached skin as a dressing; non-adherent dressings; daily ophthalmology.",
        options: [
          { t: "Stop allopurinol today, record it, warm single room, barrier nursing, non-adherent dressings, daily eye review", ok: true, why: "Stopping early lowers mortality.", ref: "Bhutan STG; chapter" },
          { t: "Continue allopurinol at lower dose", ok: false, harm: 30, pit: "continue-drug", why: "Every suspect drug must stop." },
          { t: "Peel off loose skin", ok: false, harm: 15, why: "Leave detached epidermis as dressing." },
          { t: "Adhesive dressings", ok: false, harm: 15, why: "Adhesives strip more skin off." }
        ] },
      { type: "choose", tag: "Support", q: "Fluids and antibiotics?", sec: "manage",
        teach: "Fluids by urine output (50–80 mL/h); don't use burn formulas blindly — needs often less than burns; no routine prophylactic antibiotics — culture and treat suspected sepsis; early enteral nutrition; VTE prophylaxis; analgesia.",
        options: [
          { t: "Fluids titrated to urine 50–80 mL/h, no prophylactic antibiotics, early enteral feeding, analgesia, VTE prophylaxis", ok: true, why: "Supportive care is the cornerstone.", ref: "Chapter" },
          { t: "Parkland burn formula for 35%", ok: false, harm: 15, pit: "burn-formula", why: "Needs are often less than burns." },
          { t: "Prophylactic broad-spectrum antibiotics", ok: false, harm: 15, pit: "prophylactic-abx", why: "No routine antibiotic prophylaxis." },
          { t: "Nil by mouth for a week", ok: false, harm: 15, why: "Early enteral feeding is advised." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does the skin peel in sheets?", sec: "patho",
        teach: "Drug-triggered cytotoxic T cells cause widespread keratinocyte death; the epidermis separates from the dermis.",
        options: [
          { t: "An immune reaction kills epidermal cells so the epidermis detaches", ok: true, why: "This explains burn-like care.", ref: "Chapter" },
          { t: "Infection", ok: false, why: "Immune-mediated necrosis." },
          { t: "Dry skin", ok: false, harm: 10, why: "This is necrolysis, not dry skin." },
          { t: "Heat", ok: false, why: "It is a drug reaction, not heat." }
        ] },
      { type: "choose", tag: "Specialist", q: "Dermatology asks about immunomodulation.", sec: "manage",
        teach: "Specialist decision, ideally early: ciclosporin 3 mg/kg/day (65 kg → about 195 mg/day) for 10 days then taper; etanercept where available. No therapy clearly beats supportive care. Lifelong avoidance of the culprit; allergy card.",
        options: [
          { t: "Consider ciclosporin about 195 mg/day (3 mg/kg) for 10 days with specialists; allergy card for allopurinol", ok: true, why: "Most reported regimen; avoid re-exposure.", ref: "Chapter" },
          { t: "Ciclosporin 1,950 mg/day", ok: false, harm: 30, why: "A tenfold error — 3 mg/kg." },
          { t: "Restart allopurinol later", ok: false, harm: 30, pit: "continue-drug", why: "Re-exposure can be fatal." },
          { t: "No allergy documentation", ok: false, harm: 15, why: "Record to prevent re-exposure." }
        ] }
    ],
    debrief: `<ul><li><b>SJS &lt; 10%, overlap 10–30%, TEN &gt; 30%;</b> drug in last 8 weeks — SATAN.</li>
      <li><b>Stop every suspect drug today;</b> refer early; warm room, barrier nursing; daily eye review.</li>
      <li><b>Fluids by urine output</b> (not burn formulas); no prophylactic antibiotics; early feeding.</li>
      <li><b>Ciclosporin 3 mg/kg/day</b> is a specialist option; lifelong avoidance.</li></ul>`
  });
})();
