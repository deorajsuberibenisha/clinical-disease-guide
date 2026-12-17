/* Clinical Quest cases, set 218 (17 Dec 2026, session f75a768b): CONSULTANT band 6 — rare, deadly, time-critical.
   HLH, anti-NMDAR encephalitis, suspected Ebola in a returning traveller, a Nipah cluster, bubonic plague turning pneumonic.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references;
   points the chapter marks EXPERT OPINION or LOCAL ADAPTATION are labelled so in the source label. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. HLH ===================== */
  add({
    id: "hlh-fever-spleen-ferritin", chapter: "haemophagocytic-lymphohistiocytosis", chapterTitle: "Haemophagocytic Lymphohistiocytosis (HLH)",
    title: "The fever antibiotics can't touch", teaser: "A 26-year-old woman has had fever above 39 °C for 10 days despite two antibiotic courses. Her spleen is large, her counts are falling, and her ferritin is 12,000. This is not sepsis — and waiting for every test kills.", specialty: "Haematology", hue: 350, level: 3, diff: 5, band: 6,
    badge: "Five of Eight", diagnosis: "Secondary HLH triggered by EBV",
    patient: "Woman, 26", setting: "Medical ward, JDWNRH",
    vitals: { T: "39.8 °C", HR: "118", BP: "98/60", RR: "22" }, start: 55, target: 126,
    decay: { grace: 126, every: 4, drop: 3, why: "The cytokine storm progresses to organ failure every hour untreated." },
    objectives: [
      { t: "Suspect HLH", stages: [3] },
      { t: "Count criteria; don't wait", stages: [4, 5] },
      { t: "Treat and find the trigger", stages: [6, 7, 8] }
    ],
    pitfalls: [
      { id: "more-abx", t: "Escalating antibiotics only." },
      { id: "wait-tests", t: "Waiting for specialised tests." }
    ],
    intro: "<p>A 26-year-old woman has had <b>fever > 39 °C for 10 days</b> despite ceftriaxone, then meropenem. Cultures are negative.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, illness before", a: "<b>Sore throat and swollen neck nodes 3 weeks ago.</b>", k: "key", min: 1, why: "EBV is a common HLH trigger.", sec: "overview" },
        { t: "Joint pain, rash, family history", a: "Faint rash; no joint symptoms; no family history.", k: "ok", min: 1, why: "Rheumatic disease and family history matter.", sec: "overview" },
        { t: "Confusion, bleeding", a: "Mild confusion today; gum bleeding.", k: "ok", min: 1, why: "Neurological signs and bleeding occur in HLH.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Abdomen", a: "<b>Spleen 5 cm below the costal margin; liver enlarged.</b>", k: "key", min: 1, why: "Splenomegaly > 3 cm is a criterion.", sec: "glance" },
        { t: "Nodes, skin", a: "Small neck nodes; mild jaundice.", k: "ok", min: 1, why: "Nodes, jaundice and rash are features.", sec: "presentation" }
      ] },
      { type: "tests", q: "Quick first tests.", items: [
        { t: "FBC", tier: 1, tat: 30, a: "<b>Hb 7.8 g/dL; ANC 0.9; platelets 42.</b>", k: "key", why: "Cytopenias in ≥ 2 lines.", sec: "invest" },
        { t: "Ferritin, triglycerides, fibrinogen", tier: 2, tat: 120, a: "<b>Ferritin 12,000 ng/mL; TG 3.4 mmol/L; fibrinogen 1.1 g/L.</b>", k: "key", why: "Quick first tests for HLH.", sec: "invest" }
      ] },
      { type: "choose", tag: "Suspect", q: "What is going on?", sec: "glance",
        teach: "Persistent high fever, splenomegaly, falling counts in ≥ 2 lines, ferritin > 500, high triglycerides or low fibrinogen = suspect HLH. Sepsis: source found, responds to antibiotics.",
        options: [
          { t: "Suspected HLH", ok: true, why: "Fever, spleen, cytopenias, very high ferritin, high TG, low fibrinogen.", ref: "HLH chapter [1] (Merck)" },
          { t: "Resistant sepsis — add colistin", ok: false, harm: 25, pit: "more-abx", why: "No source and no antibiotic response." },
          { t: "Typhoid", ok: false, harm: 15, why: "Ferritin 12,000 with low fibrinogen points to HLH." },
          { t: "Viral fever — wait", ok: false, harm: 25, why: "She is deteriorating with cytopenias." }
        ] },
      { type: "choose", tag: "Criteria", multi: true, q: "Which HLH-2004 criteria does she meet? Select all.", sec: "invest",
        teach: "HLH-2004: fever; splenomegaly; cytopenias in ≥ 2 lines (e.g. Hb < 9 g/dL, platelets < 100 ×10⁹/L); hypertriglyceridaemia (> 2.0 mmol/L) and/or hypofibrinogenaemia (< 1.5 g/L); ferritin > 500; haemophagocytosis; low NK activity; sCD25 > 2400. ≥ 5 of 8 establishes HLH.",
        options: [
          { t: "Fever > 38.5 °C for > 7 days", ok: true, why: "Ten days of fever above 38.5 °C.", ref: "HLH chapter (Merck)" },
          { t: "Splenomegaly", ok: true, why: "Spleen 5 cm below the margin." },
          { t: "Cytopenias in ≥ 2 lines", ok: true, why: "Hb 7.8 and platelets 42 are both low." },
          { t: "High triglycerides / low fibrinogen", ok: true, why: "TG 3.4 mmol/L; fibrinogen 1.1 g/L." },
          { t: "Ferritin > 500 ng/mL", ok: true, why: "Ferritin is 12,000 ng/mL, far above 500." }
        ] },
      { type: "choose", tag: "Don't wait", q: "NK activity and sCD25 must go abroad. Now what?", sec: "glance",
        teach: "NK-cell activity, soluble CD25 and gene tests need a specialised laboratory. Do not wait for every test — a deteriorating patient needs urgent haematology.",
        options: [
          { t: "She meets 5 of 8 — urgent haematology now; don't wait for NK/sCD25", ok: true, why: "Five criteria establish HLH.", ref: "HLH chapter; Bhutan note" },
          { t: "Wait 3 weeks for sCD25", ok: false, harm: 30, pit: "wait-tests", why: "Do not wait for every test." },
          { t: "Wait for bone marrow haemophagocytosis", ok: false, harm: 25, pit: "wait-tests", why: "Five criteria are already met." },
          { t: "Discharge on oral antibiotics", ok: false, harm: 35, why: "She is critically ill and needs admission." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment?", sec: "manage",
        teach: "Urgent haematology; ICU support as needed; etoposide + dexamethasone (HLH-2004 based); early anakinra in secondary HLH may avoid chemotherapy in some. Specialist protocols only.",
        options: [
          { t: "Haematology-led etoposide + dexamethasone (specialist protocol); ICU support as needed", ok: true, why: "HLH-2004-based treatment.", ref: "HLH chapter (Merck)" },
          { t: "More broad-spectrum antibiotics only", ok: false, harm: 30, pit: "more-abx", why: "HLH needs immunosuppression." },
          { t: "Paracetamol and observe", ok: false, harm: 30, why: "Untreated HLH is usually fatal." },
          { t: "Guess an etoposide dose yourself", ok: false, harm: 25, why: "Specialist protocols only." }
        ] },
      { type: "choose", tag: "Trigger", multi: true, q: "Trigger search — select all.", sec: "invest",
        teach: "Trigger search: EBV/CMV PCR, imaging for lymphoma, ANA. Treat the trigger.",
        options: [
          { t: "EBV and CMV PCR", ok: true, why: "Infection is a common trigger.", ref: "HLH chapter" },
          { t: "Imaging for lymphoma", ok: true, why: "Lymphoma is an important HLH trigger." },
          { t: "ANA for lupus", ok: true, why: "Immune disease triggers HLH." },
          { t: "Stop investigating once HLH is named", ok: false, harm: 20, why: "Treating the trigger is essential." }
        ] },
      { type: "choose", tag: "Infant", scene: "<p>A <b>4-month-old</b> with HLH; parents are first cousins and a previous baby died of 'fever'.</p>", q: "Think?", sec: "overview",
        teach: "Familial HLH: gene defects (PRF1, UNC13D…), usually infants; distinguished only by family history or genetic testing; stem cell transplant for familial or refractory HLH.",
        options: [
          { t: "Possible familial HLH — genetic testing; transplant pathway", ok: true, why: "Infant, consanguinity, sibling death.", ref: "HLH chapter (Merck)" },
          { t: "Certainly EBV", ok: false, harm: 15, why: "Family history suggests familial HLH." },
          { t: "Antibiotics only", ok: false, harm: 30, pit: "more-abx", why: "HLH needs specialist treatment." },
          { t: "No need to test siblings or counsel", ok: false, harm: 15, why: "Familial HLH has family implications." }
        ] }
    ],
    debrief: `<ul><li><b>Fever + spleen + cytopenias + ferritin &gt; 500 + high TG / low fibrinogen</b> → HLH.</li>
      <li><b>≥ 5 of 8</b> criteria; don't wait for NK/sCD25.</li>
      <li><b>Etoposide + dexamethasone</b> via haematology; find the trigger.</li>
      <li><b>Infant + family history</b> → familial HLH, transplant.</li></ul>`
  });

  /* ===================== 2. Anti-NMDAR encephalitis ===================== */
  add({
    id: "nmdar-psychosis-seizures-teratoma", chapter: "autoimmune-encephalitis", chapterTitle: "Autoimmune encephalitis (anti-NMDAR, LGI1 and others)",
    title: "Psychosis that wasn't", teaser: "A 22-year-old student was admitted to psychiatry with new psychosis. Now she has seizures, lip-smacking movements and swinging blood pressure. Exclude HSV, send antibodies to India — and don't wait for them.", specialty: "Neurology", hue: 270, level: 3, diff: 5, band: 6,
    badge: "Don't Wait for India", diagnosis: "Anti-NMDAR encephalitis with ovarian teratoma",
    patient: "Woman, 22", setting: "Medical ICU, JDWNRH",
    vitals: { T: "37.9 °C", HR: "136", BP: "168/100", RR: "20" }, start: 50, target: 125,
    decay: { grace: 125, every: 4, drop: 3, why: "Delayed immunotherapy worsens outcome in autoimmune encephalitis." },
    objectives: [
      { t: "Suspect autoimmune encephalitis", stages: [3] },
      { t: "Exclude HSV; test properly", stages: [4, 5] },
      { t: "Treat early and find the tumour", stages: [6, 7, 8] }
    ],
    pitfalls: [
      { id: "psych", t: "Labelling primary psychosis." },
      { id: "wait-ab", t: "Waiting for antibody results." }
    ],
    intro: "<p>A 22-year-old student, admitted with <b>new psychosis 2 weeks ago</b>, now has <b>seizures</b> and <b>lip-smacking movements</b>.</p>",
    stages: [
      { type: "history", q: "Ask the family.", hint: "Each step takes about 1 minute.", items: [
        { t: "Course", a: "<b>Flu-like illness, then paranoia, insomnia, then seizures over 3 weeks.</b>", k: "key", min: 1, why: "< 3 months of psychiatric change with seizures.", sec: "glance" },
        { t: "Past psychiatric history, drugs", a: "None; no drugs.", k: "ok", min: 1, why: "New psychosis with seizures is not primary psychosis.", sec: "ddx" },
        { t: "Recent encephalitis (HSV or JE)", a: "None known.", k: "ok", min: 1, why: "Post-HSV or JE can trigger anti-NMDAR.", sec: "populations" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Movements, autonomic", a: "<b>Orofacial dyskinesia; HR 136, BP swinging 90–170 systolic.</b>", k: "key", min: 1, why: "Dyskinesia and autonomic instability suggest anti-NMDAR.", sec: "overview" },
        { t: "Consciousness", a: "GCS 11.", k: "ok", min: 1, why: "Coma may follow.", sec: "overview" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "CSF", tier: 2, tat: 120, a: "<b>Lymphocytes 40; protein mildly raised; HSV PCR sent.</b>", k: "key", why: "CSF cells support encephalitis; HSV PCR is essential.", sec: "invest" },
        { t: "MRI, EEG", tier: 3, tat: 1440, a: "MRI normal; EEG extreme delta brush.", k: "ok", why: "Delta brush suggests NMDAR.", sec: "invest" }
      ] },
      { type: "choose", tag: "Suspect", q: "Most likely?", sec: "ddx",
        teach: "Primary psychosis: no autonomic instability, dyskinesia, seizures, CSF/MRI change. Anti-NMDAR: psychosis, seizures, dyskinesia, autonomic instability, coma; teratoma.",
        options: [
          { t: "Autoimmune (likely anti-NMDAR) encephalitis", ok: true, why: "Psychosis + seizures + dyskinesia + autonomic instability + CSF cells.", ref: "Autoimmune encephalitis chapter [1][3]" },
          { t: "Primary psychosis — more antipsychotic", ok: false, harm: 30, pit: "psych", why: "Seizures, dyskinesia and CSF cells exclude primary psychosis." },
          { t: "Drug intoxication", ok: false, harm: 15, why: "No drugs; CSF is abnormal." },
          { t: "Malingering", ok: false, harm: 30, why: "Autonomic instability is objective." }
        ] },
      { type: "choose", tag: "HSV", q: "HSV PCR is pending. Meanwhile?", sec: "glance",
        teach: "First exclude HSV (CSF PCR, aciclovir meanwhile).",
        options: [
          { t: "IV aciclovir until HSV PCR is negative", ok: true, why: "HSV is treatable and must be covered first.", ref: "Autoimmune encephalitis chapter [1]" },
          { t: "Steroids alone before HSV is covered", ok: false, harm: 25, why: "Cover HSV first with aciclovir." },
          { t: "Nothing until PCR returns", ok: false, harm: 25, why: "Start aciclovir meanwhile." },
          { t: "Antipsychotic only", ok: false, harm: 25, pit: "psych", why: "This is encephalitis, not primary psychosis." }
        ] },
      { type: "choose", tag: "Antibodies", q: "How do you send antibodies?", sec: "invest",
        teach: "Antibodies in serum AND CSF. Antibody panels go to India — send CSF and serum together and do not delay steroids/IVIG for results.",
        options: [
          { t: "Send serum and CSF together to India; don't delay treatment", ok: true, why: "Both samples improve yield; results take time.", ref: "Autoimmune encephalitis chapter [2][3]; Bhutan note" },
          { t: "Serum only", ok: false, harm: 15, why: "Send serum AND CSF for better yield." },
          { t: "Wait for results before any treatment", ok: false, harm: 30, pit: "wait-ab", why: "Don't delay immunotherapy." },
          { t: "Don't send — too expensive", ok: false, harm: 20, why: "Antibodies confirm the type." }
        ] },
      { type: "choose", tag: "Treat", q: "HSV PCR negative. Treatment?", sec: "manage",
        teach: "Start immunotherapy once possible AE and HSV excluded: IV methylprednisolone plus IVIG or plasma exchange; seizure control; ICU for autonomic instability/coma.",
        options: [
          { t: "IV methylprednisolone plus IVIG (or plasma exchange); seizure control; ICU care", ok: true, why: "Early first-line immunotherapy.", ref: "Autoimmune encephalitis chapter [1][3]" },
          { t: "Wait for antibodies from India", ok: false, harm: 30, pit: "wait-ab", why: "Treat early; outcomes worsen with delay." },
          { t: "Haloperidol only", ok: false, harm: 30, pit: "psych", why: "Immunotherapy is the treatment." },
          { t: "Rituximab first", ok: false, harm: 15, why: "Rituximab is second-line." }
        ] },
      { type: "choose", tag: "Tumour", q: "Tumour search?", sec: "invest",
        teach: "Tumour search: pelvic imaging for teratoma (NMDAR), chest CT; remove tumour.",
        options: [
          { t: "Pelvic ultrasound/MRI for ovarian teratoma; remove it if found", ok: true, why: "Teratoma drives anti-NMDAR; removal helps.", ref: "Autoimmune encephalitis chapter [1]" },
          { t: "No tumour search in young women", ok: false, harm: 25, why: "Teratoma is classic in young women." },
          { t: "Brain biopsy", ok: false, harm: 20, why: "Pelvic imaging comes first, not biopsy." },
          { t: "Leave a found teratoma", ok: false, harm: 25, why: "Remove the tumour to help recovery." }
        ] },
      { type: "choose", tag: "No response", scene: "<p>Teratoma removed; after 2 weeks of first-line therapy she is <b>no better</b>.</p>", q: "Next?", sec: "manage",
        teach: "Second-line (rituximab, cyclophosphamide) if no response.",
        options: [
          { t: "Second-line immunotherapy: rituximab or cyclophosphamide", ok: true, why: "Escalate when first-line fails.", ref: "Autoimmune encephalitis chapter" },
          { t: "Stop all treatment", ok: false, harm: 30, why: "Escalate treatment; don't stop it." },
          { t: "Transfer to psychiatry", ok: false, harm: 25, pit: "psych", why: "This is autoimmune disease." },
          { t: "Repeat aciclovir course only", ok: false, harm: 20, why: "HSV has already been excluded." }
        ] }
    ],
    debrief: `<ul><li><b>New psychosis + seizures + dyskinesia + autonomic swings</b> → anti-NMDAR.</li>
      <li><b>Aciclovir until HSV excluded.</b></li>
      <li><b>Serum + CSF to India;</b> start methylprednisolone + IVIG/PLEX without waiting.</li>
      <li><b>Look for teratoma;</b> rituximab/cyclophosphamide if no response.</li></ul>`
  });

  /* ===================== 3. Suspected Ebola ===================== */
  add({
    id: "ebola-engineer-drc-day9", chapter: "ebola-vhf", chapterTitle: "Ebola and viral haemorrhagic fever — preparedness and first response",
    title: "Fever nine days after Congo", teaser: "A 40-year-old engineer returned 9 days ago from an Ebola outbreak area in DR Congo. Now fever, vomiting, diarrhoea, and oozing from a cannula site. The first minutes decide who else gets infected.", specialty: "Infectious disease", hue: 15, level: 3, diff: 5, band: 6,
    badge: "Isolate, Notify, Test Malaria", diagnosis: "Suspected Ebola virus disease (confirmed Zaire)",
    patient: "Man, 40, 60 kg", setting: "Emergency room, Paro",
    vitals: { T: "39.4 °C", HR: "124", BP: "92/58", RR: "24" }, start: 50, target: 25,
    decay: { grace: 25, every: 4, drop: 3, why: "Fluid loss and exposure of staff grow every minute." },
    objectives: [
      { t: "Suspect VHF", stages: [3] },
      { t: "Isolate and notify", stages: [4, 5] },
      { t: "Supportive and specific care", stages: [6, 7, 8] }
    ],
    pitfalls: [
      { id: "exposure", t: "Exposing staff." },
      { id: "miss-malaria", t: "Not testing malaria." },
      { id: "wrong-drug", t: "Wrong Ebola drug or dose." }
    ],
    intro: "<p>A 40-year-old engineer, <b>back 9 days from an Ebola outbreak area in DR Congo</b>, has <b>fever, vomiting and diarrhoea</b>.</p>",
    stages: [
      { type: "history", q: "Ask (from the doorway).", hint: "Each step takes about 1 minute.", items: [
        { t: "Exposure", a: "<b>Visited a clinic with Ebola patients; attended a funeral.</b>", k: "key", min: 1, why: "Contact with a case or a body within 21 days.", sec: "glance" },
        { t: "Malaria prophylaxis", a: "Stopped it early.", k: "ok", min: 1, why: "Malaria is the most common cause of fever after Africa.", sec: "ddx" }
      ] },
      { type: "exam", q: "Minimal exam in PPE.", hint: "Each step takes about 1 minute.", items: [
        { t: "Bleeding, perfusion", a: "<b>Oozing at cannula site; petechiae; cool peripheries.</b>", k: "key", min: 1, why: "Bleeding and shock in VHF.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests via public health.", items: [
        { t: "Malaria RDT (in isolation)", tier: 1, tat: 20, a: "<b>Negative.</b>", k: "key", why: "Always test for malaria too.", sec: "ddx" },
        { t: "Ebola RT-PCR via RCDC", tier: 3, tat: 1440, a: "Positive — Zaire ebolavirus.", k: "ok", why: "RT-PCR arranged with public health.", sec: "glance" }
      ] },
      { type: "choose", tag: "Suspect", q: "Assessment?", sec: "glance",
        teach: "Suspect: fever (or unexplained bleeding) and travel to an outbreak area, or contact with a case, a body, or bats/bush meat within 21 days. Incubation 2–21 days.",
        options: [
          { t: "Suspected viral haemorrhagic fever (Ebola)", ok: true, why: "Fever, bleeding, contact with cases and a funeral within 21 days.", ref: "Ebola chapter [2][4]" },
          { t: "Gastroenteritis — admit to the general ward", ok: false, harm: 35, pit: "exposure", why: "Exposure history makes VHF suspected." },
          { t: "Dengue — discharge with fluids", ok: false, harm: 30, pit: "exposure", why: "Ebola must be excluded with isolation." },
          { t: "Too late — beyond incubation", ok: false, harm: 25, why: "Incubation is up to 21 days; he is at day 9." }
        ] },
      { type: "choose", tag: "Isolate", multi: true, q: "First minutes — select all.", sec: "manage",
        teach: "Single room with own toilet, door closed, minimal staff, log of everyone entering; full PPE with trained observer for donning/doffing; no invasive procedures unless essential; notify RCDC immediately; contact listing (21 days).",
        options: [
          { t: "Single room with own toilet, door closed, minimal staff, entry log", ok: true, why: "This limits exposure of staff and patients.", ref: "Ebola chapter [2][3]" },
          { t: "Full PPE with a trained observer for donning and doffing", ok: true, why: "Doffing is a key infection risk." },
          { t: "Notify RCDC immediately and begin contact listing", ok: true, why: "Public health response and 21-day follow-up." },
          { t: "Insert a central line and arterial line now", ok: false, harm: 25, pit: "exposure", why: "No invasive procedures unless essential." }
        ] },
      { type: "choose", tag: "Contacts", q: "How long are contacts followed?", sec: "manage",
        teach: "Follow contacts 21 days. Not infectious before symptoms.",
        options: [
          { t: "21 days from last exposure", ok: true, why: "Matches the maximum incubation.", ref: "Ebola chapter [3][4]" },
          { t: "7 days", ok: false, harm: 25, why: "Incubation is up to 21 days." },
          { t: "Quarantine everyone who flew with him for 3 months", ok: false, harm: 15, why: "Not infectious before symptoms; follow contacts 21 days." },
          { t: "No contact follow-up", ok: false, harm: 30, why: "Contact tracing controls spread." }
        ] },
      { type: "choose", tag: "Support", q: "Supportive care?", sec: "manage",
        teach: "Oral or IV fluids and electrolytes; correct low Na, K, Ca; treat shock; blood products as needed; analgesia, antipyretic, antiemetic; treat malaria if positive.",
        options: [
          { t: "IV fluids, correct Na/K/Ca, treat shock, blood products, antiemetic", ok: true, why: "Intensive supportive care saves lives.", ref: "Ebola chapter [2][3]; STG 2024" },
          { t: "Restrict fluids", ok: false, harm: 30, why: "Severe GI losses need replacement." },
          { t: "Comfort care only", ok: false, harm: 30, why: "Intensive support improves survival." },
          { t: "Aspirin for fever", ok: false, harm: 25, why: "He is bleeding; aspirate worsens that." }
        ] },
      { type: "choose", tag: "Specific", q: "Confirmed Zaire Ebola, 60 kg. Via WHO, which specific drug?", sec: "manage",
        teach: "Confirmed Zaire Ebola: mAb114 (ansuvimab) 50 mg/kg single IV infusion over 60 min, or REGN-EB3 150 mg/kg single IV over 2–4 h. Not remdesivir, not ZMapp. Not available in Bhutan — via WHO.",
        options: [
          { t: "mAb114 50 mg/kg × 60 kg = 3000 mg single IV infusion, via WHO", ok: true, why: "50 × 60 = 3000 mg as one infusion.", ref: "Ebola chapter [1]; Bhutan note" },
          { t: "mAb114 500 mg/kg", ok: false, harm: 35, pit: "wrong-drug", why: "Tenfold error: the dose is 50 mg/kg." },
          { t: "Remdesivir", ok: false, harm: 20, pit: "wrong-drug", why: "Remdesivir is not recommended for Ebola." },
          { t: "ZMapp", ok: false, harm: 20, pit: "wrong-drug", why: "ZMapp is not recommended for Ebola." }
        ] },
      { type: "choose", tag: "Survivor", scene: "<p>He survives. At discharge he asks about his wife.</p>", q: "Advice?", sec: "manage",
        teach: "Virus can persist in eye, brain, testes; RNA in semen for a year or more. Survivors and partners: abstain or use condoms until semen tests are negative. Watch for uveitis.",
        options: [
          { t: "Abstain or use condoms until semen tests are negative; watch for eye symptoms", ok: true, why: "Ebola virus persists in semen.", ref: "Ebola chapter [2]" },
          { t: "Safe once fever has gone", ok: false, harm: 25, why: "Semen can carry virus > 1 year." },
          { t: "Condoms for 1 week", ok: false, harm: 20, why: "Until semen tests are negative." },
          { t: "No follow-up", ok: false, harm: 20, why: "Survivors need follow-up for uveitis and more." }
        ] }
    ],
    debrief: `<ul><li><b>Fever + outbreak exposure ≤ 21 days</b> → suspect VHF.</li>
      <li><b>Isolate, full PPE with observer, notify RCDC;</b> always test malaria.</li>
      <li><b>Intensive supportive care;</b> confirmed Zaire: mAb114 50 mg/kg (60 kg = 3000 mg) via WHO.</li>
      <li><b>Contacts 21 days;</b> semen testing before unprotected sex.</li></ul>`
  });

  /* ===================== 4. Nipah cluster ===================== */
  add({
    id: "nipah-date-sap-wife-fever", chapter: "nipah-virus", chapterTitle: "Nipah Virus Infection",
    title: "Date palm sap and a fevered wife", teaser: "A 45-year-old trader from Samtse returned from Bangladesh, where he drank raw date palm sap. Now fever, confusion and a seizure. His wife, who nursed him, has a fever too. Think cluster.", specialty: "Infectious disease", hue: 100, level: 3, diff: 5, band: 6,
    badge: "Think Cluster", diagnosis: "Suspected Nipah virus encephalitis with person-to-person spread",
    patient: "Man, 45", setting: "Regional hospital, Gelephu",
    vitals: { T: "39.6 °C", HR: "118", BP: "132/84", SpO2: "92%" }, start: 50, target: 126,
    decay: { grace: 126, every: 4, drop: 3, why: "Encephalitis progresses to coma in 24–48 h and contacts are exposed." },
    objectives: [
      { t: "Suspect Nipah", stages: [3] },
      { t: "Isolate, notify, cover treatables", stages: [4, 5] },
      { t: "Contacts, care and prevention", stages: [6, 7, 8] }
    ],
    pitfalls: [
      { id: "no-ppe", t: "No isolation or PPE." },
      { id: "untreated", t: "Missing treatable causes." }
    ],
    intro: "<p>A 45-year-old trader <b>returned from Bangladesh 8 days ago</b>; now <b>fever, confusion and a seizure</b>. His <b>wife who nursed him</b> has a fever.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Exposures", a: "<b>Drank raw date palm sap in Bangladesh.</b>", k: "key", min: 1, why: "Raw sap soiled by bats is a main route.", sec: "overview" },
        { t: "Contacts unwell", a: "<b>Wife febrile; she nursed him at home.</b>", k: "key", min: 1, why: "Person-to-person spread to carers.", sec: "overview" },
        { t: "Pigs, bats", a: "No pigs; bats near the sap trees.", k: "ok", min: 1, why: "Bats are the reservoir.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine in PPE.", hint: "Each step takes about 1 minute.", items: [
        { t: "Neurology, chest", a: "<b>GCS 12; crackles; SpO₂ 92%.</b>", k: "key", min: 1, why: "Encephalitis and respiratory illness.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Malaria RDT, scrub typhus test, CSF if safe", tier: 2, tat: 120, a: "<b>Malaria negative; scrub negative; CSF lymphocytic.</b>", k: "key", why: "Look for treatable causes.", sec: "manage" }
      ] },
      { type: "choose", tag: "Suspect", q: "Most concerning?", sec: "presentation",
        teach: "Suspect Nipah: fever with encephalitis or severe respiratory illness plus outbreak area, raw date palm sap, sick pigs or bats, or a similar patient. Deaths 40–75%.",
        options: [
          { t: "Suspected Nipah — encephalitis, raw sap, Bangladesh, febrile carer", ok: true, why: "Classic exposure and a secondary case.", ref: "Nipah chapter (WHO; CDC)" },
          { t: "Simple febrile seizure", ok: false, harm: 25, why: "He is an adult with encephalitis." },
          { t: "Alcohol withdrawal", ok: false, harm: 20, why: "Fever, CSF cells and a febrile contact." },
          { t: "Japanese encephalitis only — no isolation", ok: false, harm: 30, pit: "no-ppe", why: "A febrile carer means person-to-person spread." }
        ] },
      { type: "choose", tag: "Isolate", multi: true, q: "Immediately — select all.", sec: "manage",
        teach: "Single room; standard, contact and droplet precautions; N95 for aerosol-generating procedures; notify RCDC at once.",
        options: [
          { t: "Single room with standard, contact and droplet precautions", ok: true, why: "Limits spread to staff and family.", ref: "Nipah chapter (WHO)" },
          { t: "N95, gown, gloves and eye protection for aerosol procedures", ok: true, why: "Airborne precautions for aerosols." },
          { t: "Notify RCDC at once", ok: true, why: "RCDC leads the public health response." },
          { t: "Let the family stay at the bedside without PPE", ok: false, harm: 30, pit: "no-ppe", why: "Carers are infected through close contact." }
        ] },
      { type: "choose", tag: "Treatables", q: "While awaiting Nipah testing?", sec: "manage",
        teach: "Treat for treatable causes while waiting: empirical antibiotics for meningitis, antimalarial if positive, doxycycline for scrub typhus, aciclovir for HSV.",
        options: [
          { t: "Empirical meningitis antibiotics, aciclovir, and doxycycline cover", ok: true, why: "Treatable causes must not be missed.", ref: "Nipah chapter" },
          { t: "Nothing — Nipah has no treatment", ok: false, harm: 30, pit: "untreated", why: "Cover treatable causes meanwhile." },
          { t: "Ribavirin as proven cure", ok: false, harm: 20, why: "Ribavirin efficacy is unclear." },
          { t: "Steroids only", ok: false, harm: 20, pit: "untreated", why: "Cover treatable infections first." }
        ] },
      { type: "choose", tag: "Supportive", q: "GCS falls to 8, SpO₂ 85%.", sec: "manage",
        teach: "ICU: airway protection, ventilation for ARDS or coma, seizure control, fluid balance; paracetamol for fever. No approved antiviral.",
        options: [
          { t: "ICU: secure airway (N95 for intubation), ventilate, control seizures, manage fluids", ok: true, why: "Supportive care is the treatment.", ref: "Nipah chapter (WHO; CDC)" },
          { t: "Remdesivir as standard care", ok: false, harm: 20, why: "Only in trials or under expert guidance." },
          { t: "Transfer by shared bus", ok: false, harm: 30, pit: "no-ppe", why: "Infection control during transfer." },
          { t: "Withhold airway support", ok: false, harm: 30, why: "Coma needs airway protection." }
        ] },
      { type: "choose", tag: "Contacts", q: "Contact management?", sec: "manage",
        teach: "List household, carers and health workers; monitor for fever during incubation (up to 14 days, longer in some guidance). Safe burial with PPE.",
        options: [
          { t: "List household, carers and staff; monitor for fever for at least 14 days; isolate the wife", ok: true, why: "Contacts may develop disease.", ref: "Nipah chapter" },
          { t: "Monitor contacts 2 days", ok: false, harm: 25, why: "Incubation is up to 14 days or longer." },
          { t: "Only health workers need follow-up", ok: false, harm: 20, why: "Household carers are at high risk." },
          { t: "No contact tracing", ok: false, harm: 30, why: "Contact tracing controls the cluster." }
        ] },
      { type: "choose", tag: "Prevent", q: "Community advice?", sec: "manage",
        teach: "Cover date palm sap collection sites; boil fresh sap before drinking; wash and peel fruit; throw away fruit with bat bites; gloves when handling sick animals or caring for patients.",
        options: [
          { t: "Boil sap, cover collection sites, discard bat-bitten fruit, protect carers", ok: true, why: "Blocks bat-to-human and human-to-human spread.", ref: "Nipah chapter (WHO)" },
          { t: "Kill all bats", ok: false, harm: 15, why: "Prevention targets exposure routes." },
          { t: "Raw sap is safe if fresh", ok: false, harm: 25, why: "Fresh sap must be boiled first." },
          { t: "Vaccinate everyone", ok: false, harm: 15, why: "There is no approved Nipah vaccine." }
        ] }
    ],
    debrief: `<ul><li><b>Encephalitis + raw date palm sap / Bangladesh / febrile carer</b> → suspect Nipah.</li>
      <li><b>Isolate:</b> standard + contact + droplet; N95 for aerosols; notify RCDC.</li>
      <li><b>Cover treatables;</b> ICU support; no approved antiviral.</li>
      <li><b>Contacts ≥ 14 days;</b> boil sap.</li></ul>`
  });

  /* ===================== 5. Plague ===================== */
  add({
    id: "plague-bubo-madagascar-cough", chapter: "plague", chapterTitle: "Plague (Yersinia pestis) and Other Yersinia Infections",
    title: "A bubo, then a cough", teaser: "A 28-year-old researcher, 60 kg, returned from rural Madagascar 4 days ago: fever 40 °C and an exquisitely tender groin swelling. On day 2 she starts coughing pink, frothy sputum. Aspirate, don't incise — and treat within hours.", specialty: "Infectious disease", hue: 25, level: 3, diff: 5, band: 6,
    badge: "Aspirate, Don't Incise", diagnosis: "Bubonic plague with secondary pneumonic plague",
    patient: "Woman, 28, 60 kg", setting: "Emergency room, JDWNRH",
    vitals: { T: "40.1 °C", HR: "128", BP: "94/60", RR: "24" }, start: 50, target: 65,
    decay: { grace: 65, every: 4, drop: 3, why: "Septicaemic and pneumonic plague kill within a day without antibiotics." },
    objectives: [
      { t: "Recognise plague", stages: [3] },
      { t: "Diagnose safely and treat fast", stages: [4, 5] },
      { t: "Pneumonic spread and contacts", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "incise", t: "Incising the bubo." },
      { id: "gent-dose", t: "Gentamicin dose error." },
      { id: "no-isolation", t: "No respiratory isolation for pneumonic plague." }
    ],
    intro: "<p>A 28-year-old researcher <b>back from rural Madagascar</b> has <b>fever 40 °C</b> and a <b>very tender groin swelling</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Exposure", a: "<b>Village with dead rats; flea bites on her legs.</b>", k: "key", min: 1, why: "Rodent and flea contact, Madagascar.", sec: "overview" },
        { t: "Onset", a: "Abrupt fever and chills 2 days ago, then the swelling.", k: "ok", min: 1, why: "Bubo appears after fever.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Groin", a: "<b>Extremely tender, firm femoral node with surrounding oedema; red smooth skin.</b>", k: "key", min: 1, why: "The bubo.", sec: "presentation" },
        { t: "Skin, legs", a: "No eschar.", k: "ok", min: 1, why: "Eschar suggests scrub typhus or anthrax.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests (warn the lab).", items: [
        { t: "Needle aspirate of bubo, blood cultures", tier: 2, tat: 60, a: "<b>Gram-negative bacilli with bipolar 'safety-pin' staining.</b>", k: "key", why: "Aspirate for stain and culture.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Diagnosis?", sec: "presentation",
        teach: "Bubonic plague: 2–5 days after flea bite or rodent contact, abrupt fever 39.5–41 °C, then a very tender firm oedematous node (groin/femoral commonest). Bipolar safety-pin staining.",
        options: [
          { t: "Bubonic plague", ok: true, why: "Fever, tender bubo, rodent/flea exposure, safety-pin bacilli.", ref: "Plague chapter [1]" },
          { t: "Scrub typhus", ok: false, harm: 15, why: "No eschar; safety-pin bacilli on aspirate." },
          { t: "Simple groin abscess", ok: false, harm: 25, pit: "incise", why: "This is a bubo, not an abscess." },
          { t: "Inguinal hernia", ok: false, harm: 15, why: "Fever and exquisite tenderness point to plague." }
        ] },
      { type: "choose", tag: "Bubo", q: "The surgeon offers to incise the node.", sec: "glance",
        teach: "Needle-aspirate the bubo (do not incise) for stain and culture; warn the lab and notify public health.",
        options: [
          { t: "Needle aspirate only; do not incise; warn the lab and notify public health", ok: true, why: "Incision is avoided; the lab needs warning.", ref: "Plague chapter [1]" },
          { t: "Incise and drain", ok: false, harm: 30, pit: "incise", why: "Do not incise the bubo; aspirate it." },
          { t: "Excise the node", ok: false, harm: 30, pit: "incise", why: "Aspirate with a needle; don't operate." },
          { t: "Send aspirate without warning the lab", ok: false, harm: 20, why: "Warn the lab before sending plague samples." }
        ] },
      { type: "choose", tag: "Treat", q: "60 kg, normal renal function. Antibiotic?", sec: "manage",
        teach: "Gentamicin 5 mg/kg IM/IV once daily (or streptomycin 1 g twice daily) for 10 days or until 3 days after fever settles; alternative doxycycline 200 mg load then 100 mg every 12 h for 14 days. Within 24 h.",
        options: [
          { t: "Gentamicin 5 mg/kg × 60 kg = 300 mg IV once daily, started now", ok: true, why: "5 × 60 = 300 mg once daily.", ref: "Plague chapter [1]" },
          { t: "Gentamicin 3000 mg", ok: false, harm: 40, pit: "gent-dose", why: "Tenfold error: the dose is 300 mg." },
          { t: "Amoxicillin", ok: false, harm: 25, why: "Amoxicillin is not a plague regimen." },
          { t: "Wait for culture before antibiotics", ok: false, harm: 30, why: "Start antibiotics immediately, within hours." }
        ] },
      { type: "choose", tag: "Pneumonic", scene: "<p>Day 2: <b>cough with pink, frothy sputum</b>; CXR spreading shadows.</p>", q: "Action?", sec: "manage",
        teach: "Secondary pneumonic plague spreads person to person. Pneumonic: strict respiratory isolation and droplet precautions; bubonic: routine precautions. Sepsis care.",
        options: [
          { t: "Strict respiratory isolation and droplet precautions; continue gentamicin; sepsis care", ok: true, why: "Pneumonic plague is contagious.", ref: "Plague chapter [1]" },
          { t: "Routine precautions only", ok: false, harm: 30, pit: "no-isolation", why: "Pneumonic plague needs respiratory isolation." },
          { t: "Move her to an open ward", ok: false, harm: 35, pit: "no-isolation", why: "Pneumonic plague spreads by droplets." },
          { t: "Stop antibiotics — it's a new viral pneumonia", ok: false, harm: 30, why: "This is secondary pneumonic plague." }
        ] },
      { type: "choose", tag: "Contacts", q: "Contacts of pneumonic plague?", sec: "manage",
        teach: "Close contacts of pneumonic plague: temperature every 4 h for 6 days and 7 days of prophylaxis — doxycycline 100 mg every 12 h or ciprofloxacin 500 mg every 12 h.",
        options: [
          { t: "Temperature every 4 h for 6 days; doxycycline 100 mg every 12 h for 7 days", ok: true, why: "Prophylaxis for close contacts.", ref: "Plague chapter [1]" },
          { t: "Doxycycline 1 g every 12 h", ok: false, harm: 35, why: "Tenfold error: the dose is 100 mg." },
          { t: "No prophylaxis", ok: false, harm: 30, why: "Contacts need 7 days of prophylaxis." },
          { t: "Prophylaxis for 1 day", ok: false, harm: 20, why: "Prophylaxis lasts seven days." }
        ] }
    ],
    debrief: `<ul><li><b>Fever + exquisitely tender bubo + rodent/flea exposure</b> → plague.</li>
      <li><b>Aspirate, never incise;</b> warn lab; notify.</li>
      <li><b>Gentamicin 5 mg/kg</b> (60 kg = 300 mg) once daily.</li>
      <li><b>Pneumonic:</b> respiratory isolation; contacts doxycycline 100 mg q12h × 7 days.</li></ul>`
  });
})();
