/* Clinical Quest cases, set 205 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   childhood acute leukaemia, myeloma, severe aplastic anaemia, warm AIHA, polycythaemia vera.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Childhood acute leukaemia ===================== */
  add({
    id: "leukaemia-girl-leg-pain-petechiae", chapter: "leukaemia-lymphoma", chapterTitle: "Leukaemia & Lymphoma — all ages",
    title: "Leg pain and bruises", teaser: "A 5-year-old girl from Tsirang has three weeks of pallor, fever, leg pain and bruises. Her liver and spleen are big and there are petechiae on her legs. A same-day blood film — and no steroids yet.", specialty: "Paediatric haematology", hue: 355, level: 3, diff: 3, band: 3,
    badge: "Film Today", diagnosis: "Suspected acute lymphoblastic leukaemia with febrile neutropenia",
    patient: "Girl, 5", setting: "District hospital paediatric ward, Tsirang",
    vitals: { T: "38.6 °C", HR: "136", RR: "28", BP: "92/58" }, start: 45, target: 145,
    objectives: [
      { t: "Recognise possible leukaemia", stages: [3] },
      { t: "Treat febrile neutropenia fast", stages: [4] },
      { t: "Safe care before referral", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "steroid-early", t: "Steroids before diagnosis." },
      { id: "late-abx", t: "Delaying antibiotics in neutropenic fever." }
    ],
    intro: "<p>A 5-year-old girl has <b>3 weeks of pallor, fever, leg pain and bruising</b>. Today her fever is 38.6 °C.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Bone pain, limp", a: "<b>Leg pain at night; limping.</b>", k: "key", why: "Bone pain or limp is a leukaemia feature in children.", sec: "presentation" },
        { t: "Bleeding", a: "Nose bleeds; bruises.", k: "ok", why: "Low platelets cause bleeding.", sec: "presentation" },
        { t: "Fever source, contacts", a: "No clear source.", k: "ok", why: "Infections like kala-azar and TB are differentials.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Abdomen", a: "<b>Liver and spleen palpable.</b>", k: "key", why: "Organomegaly from infiltration.", sec: "presentation" },
        { t: "Skin", a: "<b>Petechiae on legs; pale.</b>", k: "key", why: "Unexplained petechiae + hepatosplenomegaly need immediate specialist assessment.", sec: "glance" },
        { t: "Nodes", a: "Small cervical nodes.", k: "ok", why: "Nodes support infiltration.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC and film today", tier: 2, tat: 60, a: "<b>Hb 6.8; platelets 18; neutrophils 0.3; blasts on film.</b>", k: "key", why: "Same-day FBC and film is the key test.", sec: "glance" },
        { t: "Blood culture", tier: 2, tat: 2880, a: "Taken before antibiotics.", k: "ok", why: "Cultures, then antibiotics within 1 hour.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Most likely?", sec: "glance",
        teach: "Pallor, fever, infections, bruising, petechiae, bone pain, big liver/spleen, nodes = suspect acute leukaemia. ALL is the commonest childhood cancer. Leukaemia is the commonest cancer in Bhutanese children.",
        options: [
          { t: "Suspected acute leukaemia (likely ALL) with febrile neutropenia", ok: true, why: "Blasts with marrow failure and organomegaly in a child.", ref: "Leukaemia chapter [1][2]" },
          { t: "Immune thrombocytopenia", ok: false, harm: 25, why: "ITP has isolated low platelets in a well child." },
          { t: "Growing pains", ok: false, harm: 30, why: "Growing pains don't cause blasts or petechiae." },
          { t: "Aplastic anaemia", ok: false, harm: 15, why: "Aplastic anaemia has no organomegaly or blasts." }
        ] },
      { type: "choose", tag: "Fever", q: "Neutrophils 0.3 and fever. Now?", sec: "manage", heal: 15,
        teach: "Neutropenic fever: cultures, then broad-spectrum IV antibiotics within 1 hour (e.g. piperacillin–tazobactam). Avoid IM injections, aspirin and NSAIDs (low platelets).",
        options: [
          { t: "Cultures then IV broad-spectrum antibiotics within 1 hour; no IM injections or NSAIDs", ok: true, why: "Neutropenic sepsis kills fast; IM injections bleed.", ref: "Leukaemia chapter" },
          { t: "Oral amoxicillin and review tomorrow", ok: false, harm: 35, pit: "late-abx", why: "Neutropenic fever needs IV antibiotics within 1 hour." },
          { t: "IM ceftriaxone", ok: false, harm: 25, why: "Avoid IM injections with low platelets." },
          { t: "Ibuprofen for the fever", ok: false, harm: 25, why: "NSAIDs are avoided with low platelets." }
        ] },
      { type: "choose", tag: "Steroid?", q: "A colleague suggests prednisolone for her bone pain. Your view?", sec: "manage",
        teach: "Avoid steroids before diagnosis — they can mask leukaemia/lymphoma on marrow or biopsy.",
        options: [
          { t: "No steroids before the marrow diagnosis — they can mask leukaemia", ok: true, why: "Steroids can make the diagnosis impossible.", ref: "Leukaemia chapter" },
          { t: "Prednisolone 2 mg/kg now", ok: false, harm: 35, pit: "steroid-early", why: "Steroids before diagnosis mask leukaemia." },
          { t: "Dexamethasone IV", ok: false, harm: 35, pit: "steroid-early", why: "Same problem: masks the diagnosis." },
          { t: "Steroid as an antipyretic", ok: false, harm: 30, pit: "steroid-early", why: "Never use steroids for fever here." }
        ] },
      { type: "choose", tag: "Refer", q: "Referral and support?", sec: "manage",
        teach: "Immediate referral to JDWNRH paediatric team (bone marrow, flow cytometry, chemotherapy). Transfuse platelets/red cells as needed. Childhood ALL is often curable with full treatment.",
        options: [
          { t: "Immediate transfer to JDWNRH paediatrics with transfusion support and antibiotics running", ok: true, why: "Diagnosis and chemotherapy start at JDWNRH.", ref: "Leukaemia chapter; Bhutan note" },
          { t: "Outpatient referral in a month", ok: false, harm: 35, why: "Acute leukaemia with sepsis needs immediate care." },
          { t: "Tell parents nothing can be done", ok: false, harm: 30, why: "Childhood ALL is often curable." },
          { t: "Keep here for chemotherapy", ok: false, harm: 25, why: "Chemotherapy starts at JDWNRH." }
        ] }
    ],
    debrief: `<ul><li><b>Pallor, fever, bruises, bone pain, hepatosplenomegaly</b> → same-day FBC and film.</li>
      <li><b>Neutropenic fever:</b> IV antibiotics within 1 hour; no IM, no NSAIDs.</li>
      <li><b>No steroids before diagnosis.</b></li>
      <li>Immediate JDWNRH referral; ALL is often curable.</li></ul>`
  });

  /* ===================== 2. Myeloma ===================== */
  add({
    id: "myeloma-back-pain-thirst", chapter: "myeloma-adult", chapterTitle: "Multiple Myeloma",
    title: "Back pain, thirst and kidneys", teaser: "A 67-year-old man from Bumthang has had back pain for three months; now he is tired and thirsty. Hb 86, ESR 110, calcium high, creatinine 210. Think CRAB — and put away the diclofenac.", specialty: "Haematology", hue: 270, level: 3, diff: 3, band: 3,
    badge: "Think CRAB", diagnosis: "Suspected multiple myeloma with hypercalcaemia and AKI",
    patient: "Man, 67", setting: "District hospital medical ward, Bumthang",
    vitals: { HR: "98", BP: "128/76", T: "36.8 °C", RR: "16" }, start: 50, target: 145,
    objectives: [
      { t: "Recognise CRAB", stages: [3] },
      { t: "Treat calcium and kidneys first", stages: [4] },
      { t: "Cord compression and referral", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "nsaid", t: "NSAIDs in myeloma kidneys." },
      { id: "dose-error", t: "Dexamethasone dose errors." }
    ],
    intro: "<p>A 67-year-old has had <b>back pain for 3 months</b>, takes <b>diclofenac</b>, and is now <b>tired and very thirsty</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Thirst, constipation, confusion", a: "<b>Thirsty, passing lots of urine, constipated.</b>", k: "key", why: "Symptoms of hypercalcaemia.", sec: "presentation" },
        { t: "Infections", a: "Two chest infections this year.", k: "ok", why: "Recurrent infections suggest low normal antibodies.", sec: "presentation" },
        { t: "Leg weakness, bladder", a: "None.", k: "ok", why: "Cord compression is an emergency in myeloma.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Spine", a: "<b>Tender mid-thoracic spine; legs normal.</b>", k: "key", why: "Bone pain from lytic lesions; check neurology.", sec: "presentation" },
        { t: "Hydration", a: "Dry.", k: "ok", why: "Hypercalcaemia dehydrates.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC/film, ESR, Ca, creatinine", tier: 2, tat: 120, a: "<b>Hb 86 with rouleaux; ESR 110; Ca high; creatinine 210.</b>", k: "key", why: "CRAB: calcium, renal, anaemia, bone.", sec: "glance" },
        { t: "SPEP + serum free light chains", tier: 3, tat: 10080, a: "Sent to referral lab.", k: "ok", why: "Detects the monoclonal protein.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Suspected diagnosis?", sec: "glance",
        teach: "Myeloma: think of it when an older person has Calcium high, Renal failure, Anaemia or Bone pain — CRAB — or recurrent infections. Rouleaux on film, high ESR.",
        options: [
          { t: "Suspected myeloma with CRAB features", ok: true, why: "High calcium, renal failure, anaemia, bone pain, rouleaux.", ref: "Myeloma chapter [3]" },
          { t: "Osteoporotic back pain", ok: false, harm: 25, why: "Osteoporosis has no anaemia or high ESR." },
          { t: "Primary hyperparathyroidism", ok: false, harm: 15, why: "Anaemia, rouleaux and renal failure point to myeloma." },
          { t: "Mechanical back pain", ok: false, harm: 25, why: "CRAB features are not mechanical." }
        ] },
      { type: "choose", tag: "First", q: "Immediate management?", sec: "manage", heal: 15,
        teach: "Hypercalcaemia: IV 0.9% saline rehydration, then bisphosphonate where available; stop calcium/vitamin D/thiazides. AKI: fluids, stop NSAIDs and nephrotoxins, avoid IV contrast. Pain: paracetamol and opioids; avoid NSAIDs.",
        options: [
          { t: "IV 0.9% saline, stop diclofenac, paracetamol ± opioid, avoid contrast; urgent haematology", ok: true, why: "Treats calcium and protects kidneys.", ref: "Myeloma chapter [1]" },
          { t: "Continue diclofenac for pain", ok: false, harm: 30, pit: "nsaid", why: "NSAIDs worsen myeloma kidney injury." },
          { t: "Furosemide before fluids", ok: false, harm: 25, why: "He is dry; rehydrate first." },
          { t: "Contrast CT spine now", ok: false, harm: 20, why: "Avoid IV contrast with AKI." }
        ] },
      { type: "choose", tag: "Cord", scene: "<p>Next day his <b>legs are weak</b> and he has a <b>sensory level at T8</b>.</p>", q: "Now?", sec: "manage",
        teach: "Cord compression: dexamethasone 16 mg, MRI, radiotherapy/surgery — urgent transfer.",
        options: [
          { t: "Dexamethasone 16 mg now; urgent MRI and transfer for radiotherapy/surgery", ok: true, why: "Early steroid, MRI and decompression protect cord function.", ref: "Myeloma chapter" },
          { t: "Dexamethasone 1.6 mg", ok: false, harm: 35, pit: "dose-error", why: "Tenfold error: the cord-compression dose is 16 mg." },
          { t: "Physiotherapy and wait", ok: false, harm: 35, why: "Cord compression is an emergency." },
          { t: "More analgesia only", ok: false, harm: 30, why: "Weakness needs urgent decompression." }
        ] },
      { type: "choose", tag: "Prevent", q: "Long-term supportive care?", sec: "manage",
        teach: "Bisphosphonate for all after dental check (jaw osteonecrosis); influenza and pneumococcal vaccines; aciclovir prophylaxis with proteasome inhibitors; avoid NSAIDs.",
        options: [
          { t: "Dental check then bisphosphonate; vaccines; aciclovir with bortezomib; no NSAIDs", ok: true, why: "Prevents fractures, infection and shingles.", ref: "Myeloma chapter [1][3]" },
          { t: "Bisphosphonate without dental check", ok: false, harm: 15, why: "Check teeth first (jaw osteonecrosis)." },
          { t: "Long-term diclofenac for bone pain", ok: false, harm: 25, pit: "nsaid", why: "NSAIDs harm kidneys in myeloma." },
          { t: "No vaccines", ok: false, harm: 15, why: "Infection risk is high, so influenza and pneumococcal vaccines are given." }
        ] }
    ],
    debrief: `<ul><li><b>CRAB:</b> calcium, renal, anaemia, bone pain — think myeloma.</li>
      <li><b>IV saline, stop NSAIDs,</b> avoid contrast.</li>
      <li><b>Cord compression:</b> dexamethasone 16 mg, MRI, transfer.</li>
      <li>Bisphosphonate after dental check; vaccines; aciclovir.</li></ul>`
  });

  /* ===================== 3. Severe aplastic anaemia ===================== */
  add({
    id: "aplastic-student-gum-bleeding", chapter: "pancytopenia-aplastic", chapterTitle: "Pancytopenia & Aplastic Anaemia",
    title: "Gum bleeding before exams", teaser: "A 19-year-old student has bruises, bleeding gums and a fever. No spleen, liver or nodes. Everything in the blood count is low. Antibiotics within the hour — and platelets by the right trigger.", specialty: "Haematology", hue: 0, level: 3, diff: 3, band: 3,
    badge: "No Spleen, Empty Marrow", diagnosis: "Suspected severe aplastic anaemia",
    patient: "Woman, 19", setting: "District hospital emergency, Dagana",
    vitals: { T: "38.4 °C", HR: "122", BP: "104/64", RR: "20" }, start: 45, target: 145,
    objectives: [
      { t: "Work up pancytopenia", stages: [3] },
      { t: "Protect against infection and bleeding", stages: [4, 5] },
      { t: "Plan definitive care", stages: [6] }
    ],
    pitfalls: [
      { id: "im-nsaid", t: "IM injections or NSAIDs." },
      { id: "late-abx", t: "Late antibiotics." }
    ],
    intro: "<p>A 19-year-old student has <b>bruises, gum bleeding and fever</b> for a week. She looks pale.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Drugs, toxins", a: "No chloramphenicol, carbamazepine or co-trimoxazole.", k: "ok", why: "Drugs and toxins cause marrow failure.", sec: "overview" },
        { t: "Diet, travel, fever pattern", a: "<b>Normal diet; no kala-azar area travel.</b>", k: "key", why: "B12/folate deficiency and kala-azar are common Bhutan causes.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Spleen, liver, nodes", a: "<b>None palpable.</b>", k: "key", why: "A big spleen points away from aplastic anaemia.", sec: "presentation" },
        { t: "Mouth, skin", a: "Gum bleeding; petechiae.", k: "ok", why: "Thrombocytopenia signs.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC, film, reticulocytes", tier: 2, tat: 60, a: "<b>Hb 62 g/L; neutrophils 0.3; platelets 8; reticulocytes very low; no blasts.</b>", k: "key", why: "Severe pancytopenia with low retics and no blasts.", sec: "glance" },
        { t: "B12/folate, HIV, hepatitis", tier: 2, tat: 1440, a: "Normal.", k: "ok", why: "Exclude treatable causes.", sec: "glance" },
        { t: "Bone marrow biopsy", tier: 3, tat: 10080, a: "At referral centre.", k: "ok", why: "Essential to diagnose AA and exclude leukaemia/MDS.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Most likely?", sec: "ddx",
        teach: "Pancytopenia is a finding. No spleen, liver or nodes + very low retics + normal B12/folate + no blasts → suspected severe aplastic anaemia. Marrow biopsy confirms.",
        options: [
          { t: "Suspected severe aplastic anaemia — marrow to confirm", ok: true, why: "Empty-looking count with no organomegaly or blasts.", ref: "Pancytopenia chapter [1]" },
          { t: "Kala-azar", ok: false, harm: 15, why: "Kala-azar has a huge spleen." },
          { t: "Megaloblastic anaemia", ok: false, harm: 15, why: "B12 and folate are normal, against megaloblastic anaemia." },
          { t: "ITP", ok: false, harm: 20, why: "ITP affects platelets only." }
        ] },
      { type: "choose", tag: "Fever", q: "Neutrophils 0.3 with fever?", sec: "manage", heal: 15,
        teach: "Fever with neutrophils < 0.5: blood cultures, broad-spectrum IV antibiotics within 1 hour (e.g. piperacillin–tazobactam). No IM injections, aspirin or NSAIDs.",
        options: [
          { t: "Cultures, then IV piperacillin–tazobactam within 1 hour", ok: true, why: "Neutropenic sepsis needs antibiotics fast.", ref: "Pancytopenia chapter" },
          { t: "Paracetamol and observe", ok: false, harm: 35, pit: "late-abx", why: "Neutropenic fever needs IV antibiotics within 1 hour." },
          { t: "IM gentamicin", ok: false, harm: 25, pit: "im-nsaid", why: "No IM injections with platelets 8." },
          { t: "Ibuprofen", ok: false, harm: 25, pit: "im-nsaid", why: "NSAIDs worsen bleeding with platelets of 8." }
        ] },
      { type: "choose", tag: "Platelets", q: "Platelets 8, febrile, gum bleeding. Transfuse?", sec: "manage",
        teach: "Platelets: prophylactic if < 10 ×10⁹/L, < 20 with fever/sepsis, < 50 with bleeding. Tranexamic acid for mucosal bleeding. Use blood products carefully — repeated transfusions cause antibodies; avoid family donors if transplant possible.",
        options: [
          { t: "Yes — below 10, febrile and bleeding; tranexamic acid for gums", ok: true, why: "She meets every trigger: under 10, febrile and bleeding.", ref: "Pancytopenia chapter [2]" },
          { t: "No — only below 1", ok: false, harm: 30, why: "The triggers are < 10, < 20 with fever, < 50 with bleeding." },
          { t: "Transfuse daily forever regardless of count", ok: false, harm: 15, why: "Use blood carefully; repeated units cause antibodies." },
          { t: "Use her brother's platelets first", ok: false, harm: 15, why: "Family donors are avoided if transplant is possible." }
        ] },
      { type: "choose", tag: "Definitive", q: "Definitive treatment for a 19-year-old?", sec: "manage",
        teach: "Under 40 with a matched sibling: haematopoietic cell transplant; otherwise immunosuppression (ATG + cyclosporine ± eltrombopag). Transplant needs referral abroad; cyclosporine is on the NEML.",
        options: [
          { t: "HLA-type siblings; transplant if matched (abroad), otherwise ATG + cyclosporine", ok: true, why: "Under 40 with a match → transplant.", ref: "Pancytopenia chapter [1]; Bhutan note" },
          { t: "Steroids alone", ok: false, harm: 20, why: "Not a treatment for aplastic anaemia." },
          { t: "Transfusions only for life", ok: false, harm: 20, why: "Definitive therapy exists." },
          { t: "Iron tablets", ok: false, harm: 15, why: "Iron does not fix an empty marrow." }
        ] }
    ],
    debrief: `<ul><li><b>Pancytopenia + no spleen + low retics + no blasts</b> → aplastic anaemia; marrow confirms.</li>
      <li><b>Neutropenic fever:</b> IV antibiotics within 1 hour.</li>
      <li><b>Platelets:</b> < 10, < 20 with fever, < 50 with bleeding.</li>
      <li>&lt; 40 with sibling match → transplant; else ATG + cyclosporine.</li></ul>`
  });

  /* ===================== 4. Warm AIHA ===================== */
  add({
    id: "aiha-sle-yellow-eyes", chapter: "haemolytic-anaemia", chapterTitle: "Haemolytic Anaemia: Autoimmune and Hereditary Spherocytosis",
    title: "Yellow eyes and tired", teaser: "A 34-year-old woman with lupus has two weeks of fatigue and yellow eyes. Hb 6.2, reticulocytes 12%, spherocytes on the film. The Coombs test separates immune from inherited.", specialty: "Haematology", hue: 45, level: 3, diff: 3, band: 3,
    badge: "Coombs Decides", diagnosis: "Warm autoimmune haemolytic anaemia (SLE-associated)",
    patient: "Woman, 34, 55 kg", setting: "District hospital medical ward, Trashigang",
    vitals: { HR: "112", BP: "108/68", T: "37.2 °C", RR: "20" }, start: 50, target: 145,
    objectives: [
      { t: "Prove haemolysis", stages: [3] },
      { t: "Treat warm AIHA", stages: [4] },
      { t: "Transfusion and local causes", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "withhold", t: "Withholding transfusion in life-threatening anaemia." },
      { id: "dose-error", t: "Prednisolone dose errors." }
    ],
    intro: "<p>A 34-year-old woman with <b>SLE</b> has <b>2 weeks of fatigue and yellow eyes</b>. Her urine is dark.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Drugs, malaria travel, primaquine/dapsone", a: "<b>None.</b>", k: "key", why: "In Bhutan, exclude malaria and G6PD oxidant exposure first.", sec: "glance" },
        { t: "Family history of anaemia/jaundice", a: "None.", k: "ok", why: "HS has a family history.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Jaundice, spleen", a: "<b>Jaundiced; spleen tip palpable.</b>", k: "key", why: "Extravascular haemolysis gives jaundice and splenomegaly.", sec: "patho" },
        { t: "Breathlessness at rest", a: "Mild.", k: "ok", why: "Decompensation guides transfusion.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Hb, retics, LDH, bilirubin, haptoglobin", tier: 2, tat: 120, a: "<b>Hb 6.2 g/dL; retics 12%; LDH high; indirect bilirubin high.</b>", k: "key", why: "These prove haemolysis.", sec: "glance" },
        { t: "Film and DAT", tier: 3, tat: 240, a: "Spherocytes; DAT IgG positive.", k: "ok", why: "Positive DAT = immune.", sec: "glance" },
        { t: "Malaria test", tier: 1, tat: 20, a: "Negative.", k: "ok", why: "Exclude malaria first in endemic districts.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "glance",
        teach: "Anaemia + jaundice + dark urine; high retics, LDH and indirect bilirubin = haemolysis. Spherocytes + DAT positive = AIHA; DAT negative + spherocytes + family history = HS. SLE is a cause of warm AIHA.",
        options: [
          { t: "Warm AIHA secondary to SLE", ok: true, why: "Haemolysis with spherocytes and DAT IgG positive in SLE.", ref: "Haemolytic anaemia chapter [1][2]" },
          { t: "Hereditary spherocytosis", ok: false, harm: 15, why: "HS is DAT-negative with a family history." },
          { t: "Hepatitis", ok: false, harm: 20, why: "Hepatitis has conjugated bilirubin and no reticulocytosis." },
          { t: "Iron deficiency", ok: false, harm: 20, why: "Iron deficiency doesn't raise bilirubin and LDH." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment (55 kg)?", sec: "manage", heal: 15,
        teach: "Warm AIHA: prednisolone 1 mg/kg/day (55 kg → 55 mg), slow taper by Hb and retics; folic acid; VTE prophylaxis. Relapse → rituximab, others.",
        options: [
          { t: "Prednisolone 55 mg/day (1 mg/kg), folic acid, VTE prophylaxis", ok: true, why: "Dose arithmetic: 1 mg/kg × 55 kg = 55 mg daily.", ref: "Haemolytic anaemia chapter [2]" },
          { t: "Prednisolone 550 mg/day", ok: false, harm: 40, pit: "dose-error", why: "Tenfold error: the correct dose is 55 mg daily." },
          { t: "Iron tablets", ok: false, harm: 20, why: "Haemolysis is not iron deficiency." },
          { t: "Stop all treatment and wait", ok: false, harm: 25, why: "Warm AIHA needs steroids." }
        ] },
      { type: "choose", tag: "Transfuse?", scene: "<p>Her Hb falls to 4.8 with <b>chest pain and breathlessness</b>. The lab can't find a fully 'compatible' unit.</p>", q: "Transfuse?", sec: "manage",
        teach: "Transfusion for severe/symptomatic anaemia — never withhold it in life-threatening AIHA because no 'compatible' unit is found.",
        options: [
          { t: "Yes — transfuse the best-matched unit slowly; don't wait for a fully compatible one", ok: true, why: "Withholding blood in life-threatening AIHA kills.", ref: "Haemolytic anaemia chapter [2]" },
          { t: "Wait until a fully compatible unit is found", ok: false, harm: 40, pit: "withhold", why: "Never withhold in life-threatening AIHA." },
          { t: "Give iron infusion instead", ok: false, harm: 30, why: "Iron doesn't help acute haemolysis." },
          { t: "Increase steroids only", ok: false, harm: 30, pit: "withhold", why: "Steroids take days; she needs blood now." }
        ] },
      { type: "choose", tag: "Cold", scene: "<p>Another patient after <b>mycoplasma pneumonia</b> has blue fingers in the cold and haemolysis.</p>", q: "Advice?", sec: "manage",
        teach: "Cold agglutinin disease: keep warm (warm IV fluids/blood), treat mycoplasma/EBV/lymphoma.",
        options: [
          { t: "Keep warm, warm IV fluids/blood, treat the mycoplasma", ok: true, why: "Cold triggers agglutination.", ref: "Haemolytic anaemia chapter [2]" },
          { t: "Ice packs for fever", ok: false, harm: 30, why: "Cold worsens cold agglutinin haemolysis." },
          { t: "Prednisolone 1 mg/kg as warm AIHA", ok: false, harm: 15, why: "Cold disease is managed by warmth and cause." },
          { t: "Cold IV fluids", ok: false, harm: 30, why: "Fluids and blood must be warmed." }
        ] }
    ],
    debrief: `<ul><li><b>High retics, LDH, indirect bilirubin</b> = haemolysis; DAT separates immune from HS.</li>
      <li><b>Warm AIHA:</b> prednisolone 1 mg/kg (55 kg → 55 mg) + folic acid.</li>
      <li><b>Never withhold blood</b> in life-threatening AIHA.</li>
      <li><b>Cold disease:</b> keep warm.</li></ul>`
  });

  /* ===================== 5. Polycythaemia vera ===================== */
  add({
    id: "pv-itch-after-bath", chapter: "mpn-polycythaemia", chapterTitle: "High Haemoglobin and Platelets — Polycythaemia Vera, Secondary Erythrocytosis, Essential Thrombocythaemia",
    title: "Itch after a hot bath", teaser: "A 58-year-old non-smoker from a low-lying district has Hb 18.2, high white cells and platelets, a palpable spleen and itching after bathing. Not altitude, not smoking. Venesection to the right target.", specialty: "Haematology", hue: 350, level: 3, diff: 2, band: 3,
    badge: "Hct Under 45", diagnosis: "Polycythaemia vera",
    patient: "Man, 58", setting: "District hospital medical OPD, Sarpang",
    vitals: { HR: "78", BP: "148/92", SpO2: "98%", T: "36.8 °C" }, start: 55, target: 145,
    objectives: [
      { t: "Separate PV from secondary causes", stages: [3] },
      { t: "Venesection and aspirin", stages: [4] },
      { t: "Avoid iron and judge altitude", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "iron", t: "Giving iron in PV." },
      { id: "venesect-secondary", t: "Normalising Hct in secondary erythrocytosis." }
    ],
    intro: "<p>A 58-year-old <b>non-smoker from a low-lying district</b> has <b>headaches</b> and <b>itching after hot baths</b>. Routine blood count: <b>Hb 18.2 g/dL</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Smoking, altitude, snoring, testosterone", a: "<b>None; lives at low altitude.</b>", k: "key", why: "Most high haemoglobins are secondary — exclude causes.", sec: "ddx" },
        { t: "Itch after bath, red painful hands", a: "Itch after hot baths.", k: "ok", why: "Aquagenic pruritus can be the first PV symptom.", sec: "presentation" },
        { t: "Clots", a: "None.", k: "ok", why: "Prior thrombosis changes risk.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Spleen", a: "<b>Spleen tip palpable.</b>", k: "key", why: "Splenomegaly suggests PV over secondary causes.", sec: "presentation" },
        { t: "Face", a: "Plethoric.", k: "ok", why: "Typical of PV.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC, SpO₂", tier: 1, tat: 60, a: "<b>Hb 18.2; WBC 13; platelets 620; SpO₂ 98%.</b>", k: "key", why: "Raised all three lines with normal oxygen suggests PV.", sec: "glance" },
        { t: "JAK2, EPO", tier: 3, tat: 10080, a: "Sent.", k: "ok", why: "JAK2 in ~95%; EPO low/normal in PV.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Likely?", sec: "glance",
        teach: "PV: Hb > 16.5 (men) with high WBC/platelets, splenomegaly, aquagenic itch, unusual clots. Secondary: smoking, COPD/OSA, altitude, drugs, tumours.",
        options: [
          { t: "Likely polycythaemia vera — JAK2 and EPO to confirm", ok: true, why: "All three lines up, spleen, itch, normal SpO₂, no secondary cause.", ref: "MPN chapter [1]" },
          { t: "High-altitude erythrocytosis", ok: false, harm: 15, why: "He lives at low altitude." },
          { t: "Smoker's polycythaemia", ok: false, harm: 15, why: "He doesn't smoke, so smoker's polycythaemia is unlikely." },
          { t: "Dehydration only", ok: false, harm: 15, why: "Dehydration doesn't raise WBC/platelets or enlarge spleen." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment?", sec: "manage", heal: 15,
        teach: "Venesection to Hct < 45% (start 300–450 mL weekly/twice weekly; smaller volumes in older/cardiac patients); low-dose aspirin 81–100 mg daily; cytoreduction if > 60 y or prior clot; control CV risk.",
        options: [
          { t: "Venesection to Hct < 45%; aspirin 81–100 mg daily; control BP; haematology referral", ok: true, why: "Venesection and aspirin lower the clot risk.", ref: "ELN; Merck" },
          { t: "Aspirin 1,000 mg daily", ok: false, harm: 35, why: "Tenfold error: 81–100 mg daily." },
          { t: "No treatment until a clot occurs", ok: false, harm: 30, why: "Treatment prevents thrombosis." },
          { t: "Venesect 2 L at once", ok: false, harm: 30, why: "Start 300–450 mL per session." }
        ] },
      { type: "choose", tag: "Iron", q: "After venesection his ferritin is low. Iron tablets?", sec: "manage",
        teach: "Do not give iron unless severe symptomatic deficiency — it raises Hct.",
        options: [
          { t: "No — iron raises the Hct; only for severe symptomatic deficiency", ok: true, why: "Iron fuels red cell production in PV.", ref: "ELN" },
          { t: "Yes, iron for 3 months", ok: false, harm: 25, pit: "iron", why: "Iron raises Hct and clot risk." },
          { t: "IV iron infusion", ok: false, harm: 30, pit: "iron", why: "IV iron raises the Hct even faster than tablets." },
          { t: "Stop venesection permanently", ok: false, harm: 20, why: "Keeping Hct below 45% remains the goal." }
        ] },
      { type: "choose", tag: "Altitude", scene: "<p>A <b>yak herder living at 4000 m</b> has Hb 18.5; platelets, WBC and spleen normal; SpO₂ 88%.</p>", q: "Plan?", sec: "manage",
        teach: "Many live above 2500 m; mild erythrocytosis is usually physiological. Secondary: treat the cause; venesection only to relieve hyperviscosity symptoms — the high Hct may be compensatory (do not normalise).",
        options: [
          { t: "Likely secondary (altitude/hypoxia) — look for lung disease; venesect only for hyperviscosity symptoms", ok: true, why: "The high Hct may be compensatory.", ref: "MPN chapter [2]; Bhutan note" },
          { t: "Venesect to Hct < 45% as PV", ok: false, harm: 25, pit: "venesect-secondary", why: "Don't normalise compensatory Hct." },
          { t: "Start hydroxycarbamide", ok: false, harm: 30, why: "Cytoreduction is for PV, not altitude." },
          { t: "Aspirin 1 g daily", ok: false, harm: 30, why: "Wrong dose and not indicated." }
        ] }
    ],
    debrief: `<ul><li><b>Exclude secondary causes</b>: smoking, hypoxia, altitude, drugs, tumours.</li>
      <li><b>PV:</b> venesection to Hct < 45%; aspirin 81–100 mg.</li>
      <li><b>No iron</b> unless severe symptomatic deficiency.</li>
      <li><b>Altitude:</b> don't normalise a compensatory Hct.</li></ul>`
  });
})();
