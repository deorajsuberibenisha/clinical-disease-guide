/* Clinical Quest cases, set 221 (17 Dec 2026, session f75a768b): CONSULTANT band 6 — the immunocompromised host.
   Transplant fever with rising creatinine, life after splenectomy, TB-IRIS, SCID with BCG-osis, rhino-orbital mucormycosis.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references;
   points the chapter marks EXPERT OPINION or LOCAL ADAPTATION are labelled so in the source label. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Kidney transplant ===================== */
  add({
    id: "transplant-fever-creatinine-21", chapter: "kidney-transplant-adult", chapterTitle: "Kidney Transplant Follow-up — Adults",
    title: "Creatinine 2.1, up from 1.2", teaser: "A 38-year-old woman had a living-donor kidney transplant in India 8 months ago. She has a fever and her creatinine has risen from 1.2 to 2.1 mg/dL. Last week she was given clarithromycin. Same-day attention.", specialty: "Nephrology", hue: 210, level: 3, diff: 5, band: 6,
    badge: "Never Stop It for Minor Illness", diagnosis: "Rising graft creatinine — tacrolimus toxicity vs rejection vs infection",
    patient: "Woman, 38, kidney transplant", setting: "Gelephu regional hospital",
    vitals: { T: "38.2 °C", HR: "98", BP: "158/96", RR: "18" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Each day of untreated rejection or toxicity can lose graft function." },
    objectives: [
      { t: "Same-day assessment", stages: [3] },
      { t: "Find the cause", stages: [4, 5] },
      { t: "Protect the graft long term", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "stop-is", t: "Stopping immunosuppression." },
      { id: "nsaid", t: "Giving NSAIDs." }
    ],
    intro: "<p>A 38-year-old, <b>8 months after a living-donor kidney transplant</b>, has <b>fever</b>; creatinine <b>2.1 mg/dL, up from 1.2</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "New medicines", a: "<b>Clarithromycin for sinusitis last week; ibuprofen for headache.</b>", k: "key", min: 1, why: "Macrolides raise tacrolimus; NSAIDs harm the graft.", sec: "drugs" },
        { t: "Adherence", a: "Takes tacrolimus, mycophenolate, prednisolone exactly.", k: "ok", min: 1, why: "Missed doses cause rejection.", sec: "manage" },
        { t: "Urine, cough, diarrhoea", a: "Mild dysuria.", k: "ok", min: 1, why: "Immunosuppression hides infection signs.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Graft, BP, weight", a: "<b>Graft mildly tender; BP 158/96; weight up 2 kg.</b>", k: "key", min: 1, why: "Tender graft, hypertension and weight gain suggest rejection.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Tacrolimus trough, urine microscopy and culture", tier: 2, tat: 120, a: "<b>Tacrolimus trough high; urine: pus cells, culture pending.</b>", k: "key", why: "Check trough and urine.", sec: "ddx" },
        { t: "Graft ultrasound", tier: 3, tat: 120, a: "No obstruction or leak.", k: "ok", why: "Ultrasound excludes obstruction.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Urgency", q: "How urgent?", sec: "glance",
        teach: "A transplant patient with a fever or rising creatinine needs the same day's attention. Immunosuppression hides signs of infection; rejection is often silent until creatinine moves.",
        options: [
          { t: "Same day: look for infection, check trough and urine, phone the transplant centre", ok: true, why: "Fever plus rising creatinine is urgent.", ref: "Transplant chapter [1]" },
          { t: "Review next month", ok: false, harm: 30, why: "This needs same-day attention, not next month." },
          { t: "Antipyretic and home", ok: false, harm: 30, why: "Fever in a transplant patient is serious." },
          { t: "Stop all immunosuppression until fever settles", ok: false, harm: 35, pit: "stop-is", why: "Never stop it for minor illness." }
        ] },
      { type: "choose", tag: "Causes", multi: true, q: "Which causes fit? Select all.", sec: "ddx",
        teach: "Rising creatinine after transplant: acute rejection (fever, tender graft, hypertension), CNI toxicity (high trough, new interacting drug), BK nephropathy, obstruction, dehydration/infection/NSAIDs.",
        options: [
          { t: "Tacrolimus toxicity from clarithromycin", ok: true, why: "Macrolides raise CNI levels; trough is high.", ref: "Transplant chapter [1] (EXPERT OPINION)" },
          { t: "Ibuprofen injury", ok: true, why: "NSAIDs harm the transplanted kidney." },
          { t: "Urinary infection", ok: true, why: "Dysuria and pus cells suggest UTI." },
          { t: "Acute rejection to exclude", ok: true, why: "Tender graft, BP and weight gain — the centre may need to treat." }
        ] },
      { type: "choose", tag: "Act", q: "Immediate actions?", sec: "manage",
        teach: "Continue immunosuppression exactly as prescribed; adjust tacrolimus with the centre; stop interacting drugs and NSAIDs; treat infection. Rejection: pulse steroids or antilymphocyte globulin at the centre.",
        options: [
          { t: "Stop clarithromycin and ibuprofen; adjust tacrolimus with the centre; treat UTI; arrange rejection review at the centre", ok: true, why: "Addresses every cause while protecting the graft.", ref: "Transplant chapter [1]" },
          { t: "Stop tacrolimus completely", ok: false, harm: 35, pit: "stop-is", why: "Stopping risks rejection." },
          { t: "Continue ibuprofen for fever", ok: false, harm: 25, pit: "nsaid", why: "Avoid NSAIDs in transplant patients." },
          { t: "Give pulse methylprednisolone yourself without discussion", ok: false, harm: 20, why: "Rejection treatment is directed by the centre." }
        ] },
      { type: "choose", tag: "Vaccines", q: "A measles-rubella campaign comes to her village.", sec: "manage",
        teach: "Inactivated vaccines (influenza yearly); avoid live vaccines.",
        options: [
          { t: "No live vaccines (MR); yearly influenza vaccine instead", ok: true, why: "Live vaccines are avoided in transplant patients.", ref: "Transplant chapter (EXPERT OPINION)" },
          { t: "Give MR with everyone else", ok: false, harm: 30, why: "Live vaccines can disseminate." },
          { t: "Avoid all vaccines", ok: false, harm: 15, why: "Inactivated vaccines are recommended." },
          { t: "Stop tacrolimus to allow MR vaccine", ok: false, harm: 30, pit: "stop-is", why: "Never stop immunosuppression for this." }
        ] },
      { type: "choose", tag: "Pregnancy", q: "She wants a baby next year.", sec: "populations",
        teach: "Pregnancy: plan with the transplant centre; mycophenolate is teratogenic. Cancer 2–4× commoner: skin checks, sun protection.",
        options: [
          { t: "Plan with the transplant centre; mycophenolate must be changed before conception", ok: true, why: "Mycophenolate is teratogenic.", ref: "Transplant chapter (EXPERT OPINION)" },
          { t: "Continue mycophenolate in pregnancy", ok: false, harm: 30, why: "Mycophenolate is teratogenic." },
          { t: "Stop all drugs when pregnant", ok: false, harm: 30, pit: "stop-is", why: "Rejection risk; plan with the centre." },
          { t: "Pregnancy is forbidden", ok: false, harm: 15, why: "Plan pregnancy with the transplant centre." }
        ] }
    ],
    debrief: `<ul><li><b>Fever or rising creatinine</b> after transplant = same day.</li>
      <li><b>Causes:</b> rejection, CNI toxicity (macrolides, azoles), BK, obstruction, NSAIDs, infection.</li>
      <li><b>Never stop</b> immunosuppression for minor illness; rejection treated at the centre.</li>
      <li><b>No live vaccines;</b> mycophenolate teratogenic.</li></ul>`
  });

  /* ===================== 2. Asplenia ===================== */
  add({
    id: "asplenia-bike-crash-fever-card", chapter: "splenectomy-asplenia", chapterTitle: "Splenectomy and Asplenia — Vaccines and Prophylaxis",
    title: "No spleen, now a fever", teaser: "A 24-year-old man lost his spleen after a motorbike crash in Thimphu 2 years ago. Tonight: fever, rigors and vomiting. He never got his meningococcal vaccines. Treat as an emergency — and then fix the gaps.", specialty: "Infectious disease", hue: 5, level: 3, diff: 5, band: 6,
    badge: "Fever Is an Emergency", diagnosis: "Suspected overwhelming post-splenectomy infection",
    patient: "Man, 24, splenectomy", setting: "Emergency room, JDWNRH",
    vitals: { T: "39.6 °C", HR: "128", BP: "92/58", RR: "26" }, start: 50, target: 20,
    decay: { grace: 20, every: 4, drop: 4, why: "Post-splenectomy sepsis progresses to shock within hours." },
    objectives: [
      { t: "Treat as an emergency", stages: [3] },
      { t: "Antibiotics without delay", stages: [4] },
      { t: "Vaccines, prophylaxis and education", stages: [5, 6, 7] }
    ],
    pitfalls: [
      { id: "delay-abx", t: "Delaying antibiotics." },
      { id: "no-vax", t: "Missing the vaccine plan." }
    ],
    intro: "<p>A 24-year-old who had a <b>splenectomy 2 years ago</b> after a crash has <b>fever, rigors and vomiting</b> since this evening.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Spleen history, vaccines", a: "<b>Splenectomy 2 years ago; had PCV13 only; no meningococcal or Hib.</b>", k: "key", min: 1, why: "Asplenia: encapsulated bacteria cause overwhelming sepsis.", sec: "glance" },
        { t: "Standby antibiotics", a: "Lost his amoxicillin supply.", k: "ok", min: 1, why: "Standby course at first fever.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Perfusion, skin", a: "<b>Cool peripheries; early purpura on legs; old laparotomy scar.</b>", k: "key", min: 1, why: "Shock and purpura — overwhelming infection.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests (do not delay antibiotics).", items: [
        { t: "Blood cultures, FBC, lactate", tier: 1, tat: 15, a: "<b>Lactate 4.2; film: Howell–Jolly bodies.</b>", k: "key", why: "Cultures then antibiotics without delay.", sec: "invest" }
      ] },
      { type: "choose", tag: "Recognise", q: "Assessment?", sec: "presentation",
        teach: "Overwhelming infection: fever, rigors, vomiting, then shock within hours; purpura; pneumococcus is the main organism.",
        options: [
          { t: "Overwhelming post-splenectomy infection — emergency", ok: true, why: "Fever, shock, purpura in an asplenic patient.", ref: "Asplenia chapter [1]" },
          { t: "Viral gastroenteritis", ok: false, harm: 30, pit: "delay-abx", why: "Fever in asplenia is an emergency." },
          { t: "Malaria first, antibiotics later", ok: false, harm: 25, pit: "delay-abx", why: "Give antibiotics at once after cultures." },
          { t: "Observe overnight", ok: false, harm: 35, pit: "delay-abx", why: "Shock develops within hours." }
        ] },
      { type: "choose", tag: "Treat", q: "Next minutes?", sec: "manage",
        teach: "Fever = emergency: blood culture, then antibiotics at once; empiric antibiotics per local sepsis guidance.",
        options: [
          { t: "Blood cultures, then empiric IV antibiotics at once per sepsis guidance; fluids", ok: true, why: "Antibiotics immediately after cultures.", ref: "Asplenia chapter [1]; sepsis page" },
          { t: "Wait for culture results", ok: false, harm: 35, pit: "delay-abx", why: "Give antibiotics at once after cultures." },
          { t: "Oral amoxicillin and home", ok: false, harm: 30, why: "He is in shock and needs IV treatment." },
          { t: "CT abdomen before antibiotics", ok: false, harm: 25, pit: "delay-abx", why: "Antibiotics come first, before imaging." }
        ] },
      { type: "choose", tag: "Vaccines", multi: true, q: "Once recovered — adult vaccines (CDC 2025). Select all.", sec: "manage",
        teach: "Pneumococcal (PCV20/21 once, or PCV15 then PPSV23 ≥ 8 weeks); Hib 1 dose if unvaccinated; MenACWY 2 doses ≥ 8 weeks apart, booster every 5 years; MenB series; influenza yearly. NEML lists only PCV13 — request others via VPDP.",
        options: [
          { t: "MenACWY 2 doses ≥ 8 weeks apart, booster every 5 years", ok: true, why: "Meningococcal protection.", ref: "Asplenia chapter [2] (CDC 2025)" },
          { t: "MenB series", ok: true, why: "The MenB series covers meningococcus B." },
          { t: "Hib 1 dose", ok: true, why: "He was never vaccinated against Hib." },
          { t: "Yearly influenza", ok: true, why: "Influenza vaccine is given every year." }
        ] },
      { type: "choose", tag: "Prophylaxis", q: "Standby plan?", sec: "manage",
        teach: "Daily penicillin or amoxicillin often given (best duration unknown); standby course to take at the first fever on the way to care; card stating asplenia.",
        options: [
          { t: "Standby amoxicillin course for first fever on the way to care; asplenia card; consider daily prophylaxis", ok: true, why: "Early treatment saves lives.", ref: "Asplenia chapter [1] (EXPERT OPINION)" },
          { t: "No plan needed after recovery", ok: false, harm: 25, why: "The infection risk is lifelong." },
          { t: "Ciprofloxacin daily for life", ok: false, harm: 20, why: "Penicillin or amoxicillin is used." },
          { t: "Only vaccines, no fever advice", ok: false, harm: 20, pit: "no-vax", why: "Patient education about fever is key." }
        ] },
      { type: "choose", tag: "Elective", scene: "<p>A <b>young woman with ITP</b> is listed for <b>elective splenectomy</b> next month.</p>", q: "Vaccine timing?", sec: "glance",
        teach: "Elective splenectomy: vaccines at least 14 days before. Emergency: after surgery. Sickle cell: functional asplenia — treat as asplenic.",
        options: [
          { t: "Vaccinate at least 14 days before surgery", ok: true, why: "Better response before the spleen is removed.", ref: "Asplenia chapter [2]" },
          { t: "After surgery is always better", ok: false, harm: 15, pit: "no-vax", why: "Elective: ≥ 14 days before." },
          { t: "No vaccines for ITP patients", ok: false, harm: 25, pit: "no-vax", why: "All asplenic patients need vaccines." },
          { t: "Vaccinate the morning of surgery", ok: false, harm: 15, why: "Vaccinate at least 14 days before surgery." }
        ] }
    ],
    debrief: `<ul><li><b>Fever without a spleen = emergency:</b> cultures, then antibiotics at once.</li>
      <li><b>Vaccines:</b> pneumococcal, MenACWY, MenB, Hib, yearly flu (request via VPDP).</li>
      <li><b>Standby amoxicillin</b> and an asplenia card.</li>
      <li><b>Elective splenectomy:</b> vaccinate ≥ 14 days before.</li></ul>`
  });

  /* ===================== 3. TB-IRIS ===================== */
  add({
    id: "iris-week3-art-new-nodes", chapter: "iris-hiv-tb", chapterTitle: "IRIS in HIV (TB-IRIS)",
    title: "Worse after starting ART", teaser: "A 30-year-old man, 60 kg, with HIV (CD4 60) and TB started TLD two weeks after TB treatment. Three weeks into ART he has fever and new, painful neck nodes. Is TB failing — or is his immunity returning?", specialty: "Infectious disease", hue: 120, level: 3, diff: 5, band: 6,
    badge: "Keep ART Going", diagnosis: "Paradoxical TB-IRIS",
    patient: "Man, 30, 60 kg", setting: "HIV/TB clinic, JDWNRH",
    vitals: { T: "38.6 °C", HR: "104", BP: "118/72", RR: "20" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Inflammation worsens and nodes may suppurate without treatment." },
    objectives: [
      { t: "Recognise IRIS", stages: [3] },
      { t: "Exclude other causes", stages: [4] },
      { t: "Treat and prevent", stages: [5, 6, 7] }
    ],
    pitfalls: [
      { id: "stop-art", t: "Stopping ART." },
      { id: "pred-dose", t: "Prednisolone dose error." }
    ],
    intro: "<p>A 30-year-old with <b>HIV (CD4 60)</b> on TB treatment started <b>TLD 3 weeks ago</b>; now <b>fever and new painful neck nodes</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Timeline", a: "<b>TB treatment 5 weeks; ART week 3; felt better, then worse.</b>", k: "key", min: 1, why: "Paradoxical IRIS: known TB worsens after ART, usually within 3 months.", sec: "glance" },
        { t: "Adherence", a: "Taking all doses.", k: "ok", min: 1, why: "Poor adherence is a differential.", sec: "ddx" },
        { t: "Dolutegravir dosing", a: "TLD once daily.", k: "ok", min: 1, why: "Dolutegravir needs twice daily with rifampicin.", sec: "drugs" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Nodes, chest", a: "<b>Enlarging tender cervical nodes; no rash.</b>", k: "key", min: 1, why: "Enlarging nodes are a feature.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Sputum Xpert, node aspirate, CXR", tier: 2, tat: 120, a: "<b>Xpert: rifampicin-sensitive; aspirate AFB; CXR improved.</b>", k: "key", why: "Exclude drug-resistant TB.", sec: "invest" }
      ] },
      { type: "choose", tag: "Recognise", q: "Most likely?", sec: "scenarios",
        teach: "Week 3 of ART, fever, new nodes, on TB treatment: paradoxical IRIS — prednisolone. Risk: low CD4 and early ART.",
        options: [
          { t: "Paradoxical TB-IRIS", ok: true, why: "Known TB worsening at ART week 3 with low baseline CD4.", ref: "IRIS chapter (INSHI; MSF)" },
          { t: "TB treatment failure — change to MDR regimen", ok: false, harm: 25, why: "Xpert shows rifampicin-sensitive TB." },
          { t: "Lymphoma", ok: false, harm: 15, why: "The timing and AFB findings fit IRIS." },
          { t: "ART failure — stop ART", ok: false, harm: 35, pit: "stop-art", why: "Continue ART; stopping it causes harm." }
        ] },
      { type: "choose", tag: "Exclude", multi: true, q: "What must be excluded? Select all.", sec: "ddx",
        teach: "Exclude drug-resistant TB (Xpert/DST), other OI (work-up), poor adherence (ask), drug reaction (review).",
        options: [
          { t: "Drug-resistant TB", ok: true, why: "Exclude it with Xpert and DST.", ref: "IRIS chapter" },
          { t: "Another opportunistic infection", ok: true, why: "Another OI needs a work-up." },
          { t: "Poor adherence", ok: true, why: "Ask directly about missed doses." },
          { t: "Drug reaction", ok: true, why: "Review all medicines for a reaction." }
        ] },
      { type: "choose", tag: "Treat", q: "60 kg. Treatment?", sec: "manage",
        teach: "Prednisolone 1.5 mg/kg × 2 weeks then 0.75 mg/kg × 2 weeks (MSF); continue TLD/ART. 60 kg: 90 mg then 45 mg.",
        options: [
          { t: "Prednisolone 90 mg daily × 2 weeks, then 45 mg × 2 weeks; continue ART and TB treatment", ok: true, why: "1.5 × 60 = 90 mg; 0.75 × 60 = 45 mg.", ref: "IRIS chapter (MSF)" },
          { t: "Prednisolone 900 mg", ok: false, harm: 35, pit: "pred-dose", why: "Tenfold error: the dose is 90 mg." },
          { t: "Stop ART until better", ok: false, harm: 35, pit: "stop-art", why: "Continue ART; stopping it causes harm." },
          { t: "Prednisolone 9 mg", ok: false, harm: 25, pit: "pred-dose", why: "Tenfold under-dose: 90 mg." }
        ] },
      { type: "choose", tag: "DTG", q: "He takes TLD once daily with rifampicin.", sec: "drugs",
        teach: "Dolutegravir twice daily with rifampicin.",
        options: [
          { t: "Add an extra dolutegravir 50 mg dose so DTG is twice daily during rifampicin", ok: true, why: "Rifampicin lowers dolutegravir.", ref: "IRIS chapter (EXPERT OPINION)" },
          { t: "No change", ok: false, harm: 25, why: "DTG must be twice daily with rifampicin." },
          { t: "Stop rifampicin", ok: false, harm: 25, why: "Adjust dolutegravir instead of rifampicin." },
          { t: "Stop dolutegravir", ok: false, harm: 30, pit: "stop-art", why: "Continue ART; stopping it causes harm." }
        ] },
      { type: "choose", tag: "Prevent", scene: "<p>Another man with TB, <b>CD4 45</b>, is about to start ART <b>within 30 days</b> of TB treatment.</p>", q: "Prevent IRIS?", sec: "manage",
        teach: "Prophylactic prednisone for CD4 < 100 starting ART within 30 days: prednisone 40 → 20 mg over 4 weeks (PredART).",
        options: [
          { t: "Prophylactic prednisone 40 mg, tapering to 20 mg over 4 weeks", ok: true, why: "PredART regimen for CD4 < 100.", ref: "IRIS chapter (PredART)" },
          { t: "Delay ART by 6 months", ok: false, harm: 30, why: "Start ART early with IRIS counselling." },
          { t: "No ART until TB finished", ok: false, harm: 30, why: "Early ART is recommended." },
          { t: "Prednisone 400 mg", ok: false, harm: 35, pit: "pred-dose", why: "Tenfold error: the dose is 40 mg." }
        ] }
    ],
    debrief: `<ul><li><b>TB worse after ART</b> (weeks 1–12) with low CD4 → paradoxical IRIS.</li>
      <li><b>Exclude</b> resistant TB, other OI, adherence, drug reaction.</li>
      <li><b>Prednisolone 1.5 → 0.75 mg/kg</b> (60 kg: 90 → 45 mg); keep ART.</li>
      <li><b>DTG twice daily</b> with rifampicin; PredART prophylaxis for CD4 &lt; 100.</li></ul>`
  });

  /* ===================== 4. SCID ===================== */
  add({
    id: "scid-bcg-ulcer-thrush-4m", chapter: "primary-immunodeficiency", chapterTitle: "Primary immunodeficiency and recurrent infections",
    title: "The BCG scar that won't heal", teaser: "A 4-month-old has an ulcerating BCG site, a big axillary node, thrush that won't clear, chronic diarrhoea and poor growth. Her older brother died in infancy. Infections before 6 months point to T cells.", specialty: "Paediatrics", hue: 50, level: 3, diff: 5, band: 6,
    badge: "Before Six Months", diagnosis: "Suspected SCID with disseminated BCG",
    patient: "Girl, 4 months, 4.5 kg", setting: "Paediatric ward, JDWNRH",
    vitals: { T: "38.2 °C", HR: "160", RR: "48", SpO2: "93%" }, start: 50, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Every week without transplant planning raises infection risk." },
    objectives: [
      { t: "Suspect SCID", stages: [3] },
      { t: "Protect from harm", stages: [4, 5] },
      { t: "Definitive care and the antibody-deficient adult", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "live-vax", t: "Giving live vaccines." },
      { id: "unsafe-blood", t: "Non-irradiated blood." }
    ],
    intro: "<p>A 4-month-old has an <b>ulcerating BCG site</b>, an <b>axillary node</b>, <b>persistent thrush</b>, <b>chronic diarrhoea</b> and poor growth.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Family", a: "<b>Parents are cousins; a brother died at 5 months of 'pneumonia'.</b>", k: "key", min: 1, why: "Consanguinity and infant deaths suggest PID.", sec: "presentation" },
        { t: "Onset of infections", a: "Thrush and diarrhoea since 6 weeks.", k: "ok", min: 1, why: "Infections before 6 months point to T-cell defects.", sec: "patho" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Growth, nodes, liver", a: "<b>Weight below 3rd centile; BCG ulcer with axillary node; hepatosplenomegaly; no tonsils.</b>", k: "key", min: 1, why: "BCG-osis and absent lymphoid tissue.", sec: "presentation" }
      ] },
      { type: "tests", q: "First tests.", items: [
        { t: "FBC with manual differential, HIV test", tier: 2, tat: 60, a: "<b>Absolute lymphocyte count very low; HIV negative.</b>", k: "key", why: "Lymphopenia suggests SCID; test HIV in all.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Suspect", q: "Most likely?", sec: "overview",
        teach: "Cellular/combined: SCID — Pneumocystis, candida, CMV, disseminated BCG; chronic diarrhoea, failure to thrive. BCG at birth in Bhutan → SCID infants may present with BCG-osis.",
        options: [
          { t: "Suspected SCID with disseminated BCG", ok: true, why: "Onset < 6 months, BCG-osis, thrush, lymphopenia.", ref: "PID chapter [1]; Bhutan note" },
          { t: "Normal infant infections", ok: false, harm: 30, why: "BCG-osis and FTT are not normal." },
          { t: "XLA (antibody defect)", ok: false, harm: 15, why: "Antibody defects present after 6 months." },
          { t: "Malnutrition only", ok: false, harm: 20, why: "Lymphopenia and BCG-osis point to SCID." }
        ] },
      { type: "choose", tag: "Vaccines", q: "Her rotavirus, OPV and MR doses are due.", sec: "manage",
        teach: "No live vaccines (BCG, OPV, rotavirus, MR/MMR, varicella, yellow fever) in T-cell defects; inactivated vaccines are safe.",
        options: [
          { t: "No live vaccines (rotavirus, OPV, MR); inactivated vaccines only", ok: true, why: "Live vaccines disseminate in SCID.", ref: "PID chapter (Merck)" },
          { t: "Give all due vaccines", ok: false, harm: 35, pit: "live-vax", why: "Live vaccines can kill in SCID." },
          { t: "Repeat BCG", ok: false, harm: 35, pit: "live-vax", why: "BCG is already disseminating." },
          { t: "No vaccines of any kind ever", ok: false, harm: 15, why: "Inactivated vaccines are safe." }
        ] },
      { type: "choose", tag: "Support", multi: true, q: "Supportive care — select all.", sec: "manage",
        teach: "Cotrimoxazole Pneumocystis prophylaxis; antifungal prophylaxis as advised; irradiated, CMV-negative, leucocyte-depleted blood products for suspected SCID.",
        options: [
          { t: "Cotrimoxazole Pneumocystis prophylaxis", ok: true, why: "PCP is a major SCID killer.", ref: "PID chapter (Merck)" },
          { t: "Only irradiated, CMV-negative, leucocyte-depleted blood", ok: true, why: "Prevents graft-versus-host disease and CMV." },
          { t: "Antifungal prophylaxis as advised", ok: true, why: "Candida in combined defects." },
          { t: "Ordinary unirradiated blood if anaemic", ok: false, harm: 30, pit: "unsafe-blood", why: "Irradiated products only." }
        ] },
      { type: "choose", tag: "Definitive", q: "Definitive treatment?", sec: "manage",
        teach: "SCID: urgent referral for haematopoietic stem-cell transplantation (survival ≥ 80%; best before 3.5 months).",
        options: [
          { t: "Urgent referral abroad for stem-cell transplantation", ok: true, why: "HSCT is curative; earlier is better.", ref: "PID chapter (Merck)" },
          { t: "IVIG alone for life", ok: false, harm: 25, why: "SCID needs stem-cell transplantation." },
          { t: "Wait until 2 years old", ok: false, harm: 30, why: "Transplant is best before 3.5 months." },
          { t: "Antibiotics only", ok: false, harm: 30, why: "SCID needs a transplant, not just antibiotics." }
        ] },
      { type: "choose", tag: "CVID", scene: "<p>A <b>30-year-old, 60 kg</b>, has had <b>recurrent pneumonias</b> and low IgG: <b>CVID</b>.</p>", q: "Immunoglobulin dose?", sec: "drugs",
        teach: "Antibody deficiency: IVIG 400–600 mg/kg every 3–4 weeks, adjusted to IgG trough > 6 g/L. 60 kg → 24–36 g.",
        options: [
          { t: "IVIG 400–600 mg/kg (60 kg = 24–36 g) every 3–4 weeks; trough IgG > 6 g/L", ok: true, why: "400–600 mg/kg × 60 kg = 24–36 g.", ref: "PID chapter (Merck; EXPERT OPINION)" },
          { t: "IVIG 240–360 g", ok: false, harm: 35, why: "Tenfold error: the dose is 24–36 g." },
          { t: "Antibiotics only", ok: false, harm: 20, why: "Antibody deficiency needs replacement." },
          { t: "One IVIG dose only", ok: false, harm: 20, why: "Immunoglobulin replacement is lifelong." }
        ] }
    ],
    debrief: `<ul><li><b>Infections before 6 months</b> + BCG-osis + thrush + lymphopenia → SCID.</li>
      <li><b>No live vaccines;</b> irradiated CMV-negative blood; cotrimoxazole.</li>
      <li><b>Urgent HSCT</b> — best before 3.5 months.</li>
      <li><b>CVID:</b> IVIG 400–600 mg/kg every 3–4 weeks (trough &gt; 6 g/L).</li></ul>`
  });

  /* ===================== 5. Mucormycosis ===================== */
  add({
    id: "mucor-dka-black-palate", chapter: "invasive-mould-infections", chapterTitle: "Invasive Mould Infections — Aspergillosis and Mucormycosis",
    title: "A black crust on the palate", teaser: "A 52-year-old with poorly controlled diabetes, recently on steroids, came in with DKA. Now his face is swollen, his eye bulges and there's a black crust on his palate. Voriconazole won't save him.", specialty: "Infectious disease", hue: 270, level: 3, diff: 5, band: 6,
    badge: "Amphotericin and the Knife", diagnosis: "Rhino-orbital-cerebral mucormycosis",
    patient: "Man, 52, diabetic", setting: "Medical ICU, JDWNRH",
    vitals: { T: "38.4 °C", HR: "112", BP: "126/80", Glucose: "26 mmol/L" }, start: 50, target: 125,
    decay: { grace: 125, every: 4, drop: 4, why: "Mucormycosis invades the orbit and brain within hours to days." },
    objectives: [
      { t: "Recognise mucormycosis", stages: [3] },
      { t: "Treat all at once", stages: [4, 5] },
      { t: "Aspergillus contrasts", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "vori", t: "Voriconazole or fluconazole for mucor." },
      { id: "delay-surg", t: "Delaying surgery." }
    ],
    intro: "<p>A 52-year-old with <b>poorly controlled diabetes</b>, given <b>steroids</b> last month, is admitted in <b>DKA</b>; his <b>face is swollen</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Risk factors", a: "<b>Uncontrolled diabetes; dexamethasone 3 weeks for 'chest infection'.</b>", k: "key", min: 1, why: "Diabetes/DKA and steroids are mucor risks.", sec: "glance" },
        { t: "Facial pain, vision", a: "Facial pain, nasal blockage; vision blurring today.", k: "ok", min: 1, why: "Orbital spread threatens vision.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Face, palate, eye", a: "<b>Black necrotic palatal crust; proptosis; ophthalmoplegia.</b>", k: "key", min: 1, why: "Red flags for rhino-orbital mucormycosis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "CT sinuses/orbit; tissue biopsy", tier: 3, tat: 120, a: "<b>Sinus and orbital invasion; biopsy: broad ribbon-like non-septate hyphae, right-angle branching.</b>", k: "key", why: "Tissue biopsy distinguishes Mucor.", sec: "overview" },
        { t: "Serum galactomannan", tier: 3, tat: 1440, a: "Negative.", k: "ok", why: "Galactomannan is negative in mucormycosis.", sec: "overview" }
      ] },
      { type: "choose", tag: "Recognise", q: "Diagnosis?", sec: "overview",
        teach: "Mucormycosis: diabetes/DKA, steroids; nose–orbit–brain; black necrosis; broad non-septate hyphae at right angles; galactomannan negative. Aspergillus: narrow septate hyphae, acute-angle branching.",
        options: [
          { t: "Rhino-orbital-cerebral mucormycosis", ok: true, why: "DKA, steroids, black palate, proptosis, ribbon-like hyphae.", ref: "Mould chapter (Merck; CDC)" },
          { t: "Invasive aspergillosis", ok: false, harm: 20, pit: "vori", why: "Aspergillus has narrow septate hyphae; galactomannan positive." },
          { t: "Bacterial orbital cellulitis", ok: false, harm: 20, why: "Biopsy shows fungal hyphae." },
          { t: "Oral cancer", ok: false, harm: 15, why: "Acute necrosis with hyphae." }
        ] },
      { type: "choose", tag: "Drug", q: "Antifungal?", sec: "manage",
        teach: "Mucormycosis: liposomal amphotericin B first (NEML 50 mg vial, specialist level); voriconazole has no activity against Mucorales; fluconazole is not for moulds.",
        options: [
          { t: "Liposomal amphotericin B (monitor renal function, potassium, magnesium)", ok: true, why: "First-line for mucormycosis.", ref: "Mould chapter (Merck; CDC); NEML" },
          { t: "Voriconazole", ok: false, harm: 35, pit: "vori", why: "Voriconazole does not treat mucormycosis." },
          { t: "Fluconazole", ok: false, harm: 35, pit: "vori", why: "Fluconazole is not for moulds." },
          { t: "Wait for culture", ok: false, harm: 30, why: "Treat immediately; mucor spreads fast." }
        ] },
      { type: "choose", tag: "All at once", multi: true, q: "Alongside amphotericin — select all.", sec: "manage",
        teach: "Complete surgical debridement; correct hyperglycaemia and acidosis; stop deferoxamine; reduce steroids and immunosuppression.",
        options: [
          { t: "Urgent complete surgical debridement", ok: true, why: "Dead tissue must be removed.", ref: "Mould chapter (Merck; CDC)" },
          { t: "Correct DKA — glucose and acidosis", ok: true, why: "Acidosis drives mucor growth." },
          { t: "Stop or reduce steroids", ok: true, why: "Steroids impair defence against moulds." },
          { t: "Delay surgery until amphotericin course ends", ok: false, harm: 30, pit: "delay-surg", why: "Surgical debridement is urgent." }
        ] },
      { type: "choose", tag: "Neutropenia", scene: "<p>A <b>leukaemia patient neutropenic 10 days</b> has fever despite antibiotics, haemoptysis and <b>lung nodules</b>; galactomannan positive.</p>", q: "Drug?", sec: "manage",
        teach: "Invasive aspergillosis (neutropenia > 7 days): voriconazole, posaconazole or isavuconazole; lipid amphotericin alternative. Voriconazole not on NEML.",
        options: [
          { t: "Voriconazole (or liposomal amphotericin if unavailable)", ok: true, why: "Aspergillosis first-line; amphotericin alternative.", ref: "Mould chapter (Merck)" },
          { t: "Fluconazole", ok: false, harm: 30, pit: "vori", why: "Fluconazole does not treat moulds." },
          { t: "More antibacterials only", ok: false, harm: 25, why: "This is invasive aspergillosis." },
          { t: "Steroids", ok: false, harm: 25, why: "Steroids worsen invasive moulds." }
        ] },
      { type: "choose", tag: "Aspergilloma", scene: "<p>A man with an <b>old TB cavity</b> has a <b>fungus ball</b> and <b>significant haemoptysis</b>.</p>", q: "Treatment?", sec: "manage",
        teach: "Aspergilloma: systemic antifungals do not help; surgery or embolisation for significant haemoptysis.",
        options: [
          { t: "Embolisation or surgery for significant haemoptysis", ok: true, why: "Antifungals don't help aspergilloma.", ref: "Mould chapter (Merck)" },
          { t: "Voriconazole alone", ok: false, harm: 20, why: "Systemic antifungals do not help." },
          { t: "Restart TB treatment", ok: false, harm: 20, why: "It is a fungus ball, not active TB." },
          { t: "Reassure and discharge", ok: false, harm: 30, why: "Significant haemoptysis needs intervention." }
        ] }
    ],
    debrief: `<ul><li><b>Diabetes/DKA + steroids + black palate + proptosis</b> → mucormycosis.</li>
      <li><b>Liposomal amphotericin + urgent debridement + correct DKA + cut steroids.</b></li>
      <li><b>Voriconazole and fluconazole do not treat Mucor.</b></li>
      <li><b>Aspergillosis:</b> voriconazole; aspergilloma → embolisation/surgery.</li></ul>`
  });
})();
