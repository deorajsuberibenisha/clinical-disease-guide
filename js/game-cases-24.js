/* Clinical Quest cases, set 24 (17 Dec 2026): Resident-band (band 4, diff 4) set 2 —
   advanced HIV with TB, tuberculous pleural effusion, anaemia in pregnancy at altitude,
   childhood nephrotic syndrome, severe leptospirosis.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Advanced HIV with TB ===================== */
  add({
    id: "hiv-advanced-driver", chapter: "hiv-adult", chapterTitle: "HIV Infection and ART — Adults and Adolescents",
    title: "Nine kilos in four months", teaser: "A truck driver with thrush and a cough tests HIV-positive. CD4 64. What must happen today — and what must wait?", specialty: "Infectious disease", hue: 0, level: 4, diff: 4, band: 4,
    badge: "Treat All, Time It Right", diagnosis: "Advanced HIV disease (CD4 64) with rifampicin-sensitive pulmonary TB",
    patient: "Man, 34 years, long-distance truck driver", setting: "Gelephu regional hospital, ART centre",
    vitals: { Temp: "37.9 °C", Pulse: "96", RR: "22", SpO2: "95%" }, start: 55, target: 140,
    objectives: [
      { t: "Recognise advanced HIV disease and run the screening package", stages: [3, 4] },
      { t: "Start the right prophylaxis", stages: [5] },
      { t: "Time ART correctly with TB and adjust dolutegravir for rifampicin", stages: [6, 7] },
      { t: "Handle cryptococcal meningitis timing, IRIS and viral load monitoring", stages: [8, 9, 10] }
    ],
    pitfalls: [
      { id: "delay-art", t: "Delaying ART for months in non-meningitic TB." },
      { id: "art-crypto", t: "Starting ART immediately in cryptococcal meningitis." },
      { id: "dtg-rif", t: "Forgetting twice-daily dolutegravir with rifampicin." },
      { id: "stop-for-iris", t: "Stopping treatment because of IRIS." },
      { id: "confidentiality", t: "Breaking confidentiality or testing without consent." }
    ],
    intro: "<p>A 34-year-old long-distance truck driver has lost <b>9 kg over 4 months</b>, with <b>oral thrush</b> and a <b>cough for 3 weeks</b>. He agrees to an HIV test after counselling; it is reactive and confirmed.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "Headache, fever, confusion, neck stiffness?", a: "<b>Mild headache only; no confusion or neck stiffness.</b>", k: "key", why: "Meningitis (cryptococcal or TB) changes ART timing.", sec: "presentation" },
        { t: "Cough, sweats, fever, TB contacts?", a: "<b>Night sweats; cough with sputum.</b>", k: "key", why: "TB is the commonest killer in advanced HIV.", sec: "presentation" },
        { t: "Breathlessness on walking?", a: "Mild.", k: "key", why: "PCP or TB; SpO₂ under 92% is a danger sign.", sec: "presentation" },
        { t: "Partner, children?", a: "Wife and 2 children; wife never tested.", k: "ok", why: "Index testing of partners and children.", sec: "ddx" },
        { t: "Who may know the result?", a: "<b>Only his wife, when he is ready.</b>", k: "ok", why: "The 5 Cs: consent and confidentiality.", sec: "ddx" },
        { t: "Kidney disease, hepatitis B?", a: "Unknown.", k: "ok", why: "TDF needs CrCl ≥50; HBV needs TDF or TAF for life.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Mouth", a: "<b>Oral thrush.</b>", k: "key", why: "WHO stage 3.", sec: "overview" },
        { t: "Chest", a: "Crackles right upper zone.", k: "key", why: "Suggests pulmonary TB.", sec: "presentation" },
        { t: "Neck stiffness, fundi, neurology", a: "No neck stiffness; normal neurology.", k: "key", why: "Looks for meningitis or focal disease.", sec: "presentation" },
        { t: "Skin", a: "Old zoster scar on the chest.", k: "ok", why: "Zoster is an HIV clue.", sec: "presentation" }
      ] },
      { type: "tests", q: "Choose baseline tests.", items: [
        { t: "CD4 count", tier: 2, tat: 120, a: "<b>64 cells/mm³.</b>", k: "key", why: "Under 200 = advanced HIV disease.", sec: "invest" },
        { t: "Sputum Xpert and urine LF-LAM", tier: 2, tat: 120, a: "<b>Xpert: MTB detected, rifampicin sensitive; LF-LAM positive.</b>", k: "key", why: "LF-LAM for symptomatic patients with CD4 100 or less.", sec: "manage" },
        { t: "Serum CrAg", tier: 2, tat: 60, a: "<b>Negative.</b>", k: "key", why: "Required when CD4 is under 100.", sec: "invest" },
        { t: "Creatinine, HBsAg, CBC, LFT, chest X-ray", tier: 2, tat: 60, a: "CrCl 88; HBsAg negative; Hb 10.9; X-ray right upper zone infiltrate.", k: "ok", why: "TDF safety, regimen choice, baseline.", sec: "invest" },
        { t: "Viral load before starting ART", tier: 3, tat: 1440, a: "—", k: "low", why: "Baseline VL is useful but must not delay ART." }
      ] },
      { type: "choose", tag: "Stage", q: "CD4 64, thrush, weight loss, pulmonary TB. What is this?", sec: "overview",
        teach: "Advanced HIV disease = CD4 under 200 or WHO stage 3–4. Under 100: cryptococcosis, toxoplasmosis, oesophageal candidiasis. Deaths come from late diagnosis with TB, cryptococcal meningitis and PCP.",
        options: [
          { t: "Advanced HIV disease (WHO stage 3, CD4 64) with pulmonary TB", ok: true, why: "CD4 under 200 and stage 3 features.", ref: "Bhutan HIV guideline 2024; WHO" },
          { t: "Early HIV: start ART only when CD4 falls below 50", ok: false, harm: 15, why: "Treat all at any CD4; he is already advanced." },
          { t: "Acute HIV infection", ok: false, why: "Months of weight loss and CD4 64 mean late disease." },
          { t: "AIDS-defining PCP", ok: false, why: "Xpert shows TB; no hypoxia." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do these infections appear at this CD4?", sec: "patho",
        teach: "HIV destroys CD4 T-cells (falling about 50–100 a year untreated). Under 200: PCP, thrush; under 100: toxoplasmosis, cryptococcosis; under 50: CMV, MAC. On ART, viral load falls under 50 within 6 months and CD4 recovers.",
        options: [
          { t: "Loss of CD4 T-cells removes the immunity that normally contains these organisms", ok: true, why: "Each CD4 band predicts typical infections.", ref: "Bhutan HIV guideline 2024" },
          { t: "HIV directly infects the lungs", ok: false, why: "Opportunistic organisms cause the lung disease." },
          { t: "The thrush spreads to the lungs", ok: false, why: "Candida does not cause his cavitating TB." },
          { t: "Poor diet alone", ok: false, why: "Immune deficiency is the cause." }
        ] },
      { type: "choose", tag: "Prophylaxis", q: "What prophylaxis today?", sec: "manage",
        teach: "Co-trimoxazole 960 mg daily if CD4 under 350, stage 3–4 or TB. TB preventive therapy only after active TB is excluded (he has active TB, so he gets treatment, not TPT). Pre-emptive fluconazole only if CrAg-positive.",
        options: [
          { t: "Co-trimoxazole 960 mg once daily", ok: true, why: "Prevents PCP, toxoplasmosis and bacterial infections; reduces death.", ref: "Bhutan HIV guideline 2024" },
          { t: "Isoniazid preventive therapy", ok: false, harm: 15, why: "He has active TB: TPT alone would breed resistance." },
          { t: "Fluconazole 800 mg", ok: false, harm: 5, why: "Only for CrAg-positive patients; his CrAg is negative." },
          { t: "No prophylaxis until ART works", ok: false, harm: 15, why: "Co-trimoxazole is started now." }
        ] },
      { type: "choose", tag: "Timing", q: "When do TB treatment and ART start?", sec: "manage", heal: 15,
        teach: "TB (not meningitis): start ATT now and ART within 2 weeks, at any CD4. Preferred first line: TLD (tenofovir 300 + lamivudine 300 + dolutegravir 50) once daily. Delay ART only for cryptococcal meningitis (4–6 weeks) and TB meningitis (at least 4 weeks).",
        options: [
          { t: "2HRZE/4HR now, and TLD within 2 weeks", ok: true, why: "Early ART in advanced HIV with TB reduces death.", ref: "WHO; Bhutan HIV guideline 2024" },
          { t: "Finish 6 months of TB treatment, then ART", ok: false, harm: 20, pit: "delay-art", why: "Delaying ART in advanced HIV increases mortality." },
          { t: "ART first, TB treatment later", ok: false, harm: 20, why: "TB treatment starts first; ART within 2 weeks." },
          { t: "No ART because CD4 is too low", ok: false, harm: 25, pit: "delay-art", why: "Low CD4 is the strongest reason to start." }
        ] },
      { type: "choose", tag: "Interaction", q: "He is on rifampicin. What changes with TLD?", sec: "drugs",
        teach: "Rifampicin lowers dolutegravir levels: give an extra dolutegravir 50 mg 12 hours later (twice daily) while on rifampicin and for 2 weeks after. Separate dolutegravir from iron, calcium and antacids.",
        options: [
          { t: "Add dolutegravir 50 mg in the evening (twice daily) during rifampicin and for 2 weeks after", ok: true, why: "Restores dolutegravir levels.", ref: "Bhutan HIV guideline 2024" },
          { t: "No change needed", ok: false, harm: 15, pit: "dtg-rif", why: "Underdosed dolutegravir risks failure and resistance." },
          { t: "Stop rifampicin", ok: false, harm: 20, why: "Rifampicin is the core of TB treatment." },
          { t: "Dolutegravir 500 mg daily", ok: false, harm: 20, pit: "dtg-rif", why: "Tenfold; the fix is 50 mg twice daily." }
        ] },
      { type: "choose", tag: "Crypto", scene: "<p><b>Another patient</b>, CD4 40, has 2 weeks of headache and fever; CSF CrAg positive (cryptococcal meningitis).</p>", q: "When does ART start?", sec: "manage",
        teach: "Cryptococcal meningitis: defer ART 4–6 weeks after starting antifungals — immediate ART increases mortality. Induction: single liposomal amphotericin B 10 mg/kg + flucytosine + fluconazole 1,200 mg/day for 14 days.",
        options: [
          { t: "Antifungal induction now; start ART 4–6 weeks later", ok: true, why: "Immediate ART in cryptococcal meningitis increases deaths from IRIS.", ref: "WHO; Bhutan HIV guideline 2024" },
          { t: "Start TLD today with the antifungals", ok: false, harm: 25, pit: "art-crypto", why: "Immediate ART raises mortality in cryptococcal meningitis." },
          { t: "Never start ART", ok: false, harm: 25, why: "ART is essential after induction." },
          { t: "Fluconazole 200 mg alone", ok: false, harm: 20, why: "Inadequate induction for meningitis." }
        ] },
      { type: "choose", tag: "IRIS", scene: "<p><b>Three weeks after TLD</b>: fever returns and neck nodes swell; he feels worse and wants to stop his tablets.</p>", q: "What do you tell him?", sec: "patho",
        teach: "IRIS — temporary worsening as immunity returns — occurs in about 25–30% starting ART with advanced disease. Do not stop ART or TB treatment; exclude new infection or drug resistance; come back if worse.",
        options: [
          { t: "Likely IRIS: continue ART and TB treatment, exclude other causes, review closely", ok: true, why: "IRIS reflects immune recovery; stopping treatment is harmful.", ref: "Bhutan HIV guideline 2024" },
          { t: "Stop TLD until the fever settles", ok: false, harm: 20, pit: "stop-for-iris", why: "Stopping ART loses immune recovery and risks resistance." },
          { t: "Stop TB treatment: the drugs are failing", ok: false, harm: 20, pit: "stop-for-iris", why: "IRIS is not treatment failure." },
          { t: "Reassure without examining him", ok: false, harm: 5, why: "Other causes must be excluded." }
        ] },
      { type: "choose", tag: "Monitor", scene: "<p><b>At 6 months</b>: viral load 1,800 copies/mL; he admits missing doses on long trips.</p>", q: "What next?", sec: "manage",
        teach: "Viral load at 3, 6, 12 months, then yearly; target under 50. Over 1,000: enhanced adherence counselling and repeat in 3 months; still over 1,000 → failure, discuss with the Technical Advisory Group.",
        options: [
          { t: "Enhanced adherence counselling (pill box, supporter, trip planning), repeat VL in 3 months", ok: true, why: "Most high VLs suppress with better adherence.", ref: "Bhutan HIV guideline 2024" },
          { t: "Switch to second line today", ok: false, harm: 10, why: "Confirm failure after adherence support first." },
          { t: "Stop ART: it is not working", ok: false, harm: 25, why: "Stopping causes rapid immune decline." },
          { t: "Ignore it until next year", ok: false, harm: 15, why: "Unsuppressed virus causes resistance and transmission." }
        ] },
      { type: "choose", tag: "Family", q: "What about his wife and children?", sec: "ddx",
        teach: "Index testing: offer testing to partners and children with the 5 Cs (consent, confidentiality, counselling, correct test, connection). U=U: undetectable = untransmittable; condoms until suppressed.",
        options: [
          { t: "With his consent, offer his wife and children testing; condoms until he is suppressed; explain U=U", ok: true, why: "Finds undiagnosed family members confidentially.", ref: "Bhutan HIV guideline 2024" },
          { t: "Tell his wife without his consent", ok: false, harm: 15, pit: "confidentiality", why: "Disclosure needs consent and support." },
          { t: "No need to test children", ok: false, harm: 10, why: "Children of people with HIV should be tested." },
          { t: "Advise him never to have sex again", ok: false, why: "Effective ART with suppression prevents sexual transmission." }
        ] }
    ],
    debrief: `<ul><li><b>Advanced HIV:</b> CD4 under 200 or stage 3–4 → Xpert, LF-LAM, CrAg (CD4 under 100), co-trimoxazole 960 mg, rapid ART.</li>
      <li><b>TLD</b> once daily for all, any CD4. TB: ART within 2 weeks; <b>dolutegravir 50 mg twice daily</b> with rifampicin.</li>
      <li><b>Delay ART</b> only for cryptococcal (4–6 weeks) and TB meningitis (≥4 weeks).</li>
      <li><b>IRIS:</b> continue treatment. VL over 1,000 → adherence support, repeat in 3 months.</li>
      <li><b>5 Cs</b>, index testing, U=U.</li></ul>`
  });

  /* ===================== 2. Tuberculous pleural effusion ===================== */
  add({
    id: "pleural-tb-monk", chapter: "pleural-effusion-adult", chapterTitle: "Pleural Effusion & Empyema — Adults",
    title: "Stony dull on the right", teaser: "A young monk with night sweats and a one-sided effusion. Read the fluid like a resident: Light's criteria, ADA, pH.", specialty: "Respiratory", hue: 200, level: 4, diff: 4, band: 4,
    badge: "Read the Fluid", diagnosis: "Tuberculous pleural effusion",
    patient: "Monk, 24 years", setting: "Trashigang hospital, medical ward",
    vitals: { Temp: "37.9 °C", RR: "24", SpO2: "95%", Pulse: "96" }, start: 55, target: 135,
    objectives: [
      { t: "Image-guide the tap and order the right fluid tests", stages: [3] },
      { t: "Apply Light's criteria and interpret ADA", stages: [4, 5] },
      { t: "Treat TB effusion and relieve breathlessness safely", stages: [6, 7] },
      { t: "Recognise empyema, transudates and malignant effusion", stages: [8, 9, 10] }
    ],
    pitfalls: [
      { id: "blind-tap", t: "Blind taps without ultrasound." },
      { id: "over-drain", t: "Draining more than about 1.5 L at once." },
      { id: "no-drain-pus", t: "Antibiotics without a drain for pus or pH ≤7.2." },
      { id: "tap-transudate", t: "Repeated taps for a transudate." }
    ],
    intro: "<p>A 24-year-old monk has <b>3 weeks of fever, night sweats and right-sided chest pain</b> and is now breathless climbing stairs. The right lower chest is stony dull.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "Cough, weight loss, TB contacts?", a: "<b>Dry cough; lost 3 kg; a monk in his dratshang had TB last year.</b>", k: "key", why: "TB is the commonest one-sided exudate in young adults in Bhutan.", sec: "overview" },
        { t: "Leg swelling, orthopnoea, liver or kidney disease?", a: "None.", k: "key", why: "Transudates come from heart, liver and kidney disease.", sec: "overview" },
        { t: "Sudden high fever with productive cough?", a: "No.", k: "ok", why: "Parapneumonic effusion and empyema follow pneumonia.", sec: "overview" },
        { t: "Smoking, weight loss over months?", a: "Non-smoker.", k: "ok", why: "In an older smoker, think of cancer.", sec: "glance" },
        { t: "HIV test", a: "Never tested.", k: "ok", why: "Test for HIV in TB.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Chest percussion and auscultation", a: "<b>Stony dull right base, absent breath sounds and vocal resonance.</b>", k: "key", why: "Classic effusion signs.", sec: "presentation" },
        { t: "Trachea", a: "Central.", k: "ok", why: "Shift away from a large effusion; towards it suggests collapse (cancer).", sec: "presentation" },
        { t: "JVP, oedema, ascites, jaundice", a: "None.", k: "ok", why: "Looks for transudative causes.", sec: "presentation" }
      ] },
      { type: "tests", q: "Imaging and tap.", items: [
        { t: "Chest X-ray, then thoracic ultrasound", tier: 2, tat: 30, a: "<b>Moderate right effusion; ultrasound marks a safe site, no septations.</b>", k: "key", why: "Every tap should be image-guided (BTS).", sec: "invest" },
        { t: "Pleural fluid: protein, LDH (with serum), glucose, pH, cells, Gram/culture, AFB/Xpert, ADA, cytology", tier: 2, tat: 120, a: "<b>Straw-coloured. Protein 52 g/L (serum 70); LDH 420 (serum 210, upper normal 250); lymphocytes 85%; glucose 4.8; pH 7.38; ADA 68 U/L; Xpert negative.</b>", k: "key", why: "Light's criteria, infection rules and TB tests.", sec: "invest" },
        { t: "Sputum Xpert, HIV test", tier: 2, tat: 120, a: "Xpert negative; HIV negative.", k: "ok", why: "Bhutan NTP requirement in suspected TB.", sec: "invest" },
        { t: "Blind tap at the bedside without ultrasound", tier: 1, tat: 5, a: "—", k: "harm", why: "BTS strongly recommends image guidance.", sec: "invest" }
      ] },
      { type: "choose", tag: "Tap", q: "What makes the tap safe and useful?", sec: "invest",
        teach: "Ultrasound-guided tap; send protein and LDH with serum values, pH (heparin-free syringe immediately), glucose, cell count, Gram and culture in blood-culture bottles, AFB/Xpert/ADA, and 25–50 mL for cytology.",
        options: [
          { t: "Ultrasound-guided tap with paired serum protein and LDH, pH, glucose, cells, culture, TB tests and cytology", ok: true, why: "One tap answers the key questions.", ref: "BTS 2023" },
          { t: "Blind tap of 10 mL for protein only", ok: false, harm: 10, pit: "blind-tap", why: "Unsafe and incomplete for diagnosis." },
          { t: "No tap: treat as TB empirically", ok: false, harm: 10, why: "A one-sided effusion needs a diagnostic tap." },
          { t: "CT before any tap", ok: false, why: "Ultrasound and tap come first; CT for undiagnosed exudates." }
        ] },
      { type: "choose", tag: "Light's", q: "Fluid protein 52 (serum 70), LDH 420 (serum 210, ULN 250). Transudate or exudate?", sec: "staging",
        teach: "Light's criteria: exudate if fluid/serum protein over 0.5, fluid/serum LDH over 0.6, or fluid LDH over 2/3 of the serum upper normal. Here 52/70 = 0.74; 420/210 = 2.0; 420 > 167.",
        options: [
          { t: "Exudate: protein ratio 0.74, LDH ratio 2.0, and fluid LDH above two-thirds of the serum upper limit", ok: true, why: "All three criteria are met.", ref: "Light 1972; BTS 2023" },
          { t: "Transudate", ok: false, harm: 10, why: "Each ratio exceeds the cut-off." },
          { t: "Cannot tell without a biopsy", ok: false, why: "Light's criteria classify it from the fluid and serum values." },
          { t: "Exudate only if protein is over 70", ok: false, why: "The criteria use ratios, not a fixed protein level." }
        ] },
      { type: "choose", tag: "Cause", q: "Lymphocytic exudate, ADA 68, pH 7.38, Xpert negative. What is it?", sec: "ddx",
        teach: "Lymphocytic exudate with ADA over 40 U/L supports TB (Bhutan NTP), also lymphoma. Xpert on fluid is often negative in TB pleurisy. Low pH and neutrophils point to infection.",
        options: [
          { t: "Tuberculous pleural effusion", ok: true, why: "Young adult, TB contact, lymphocytic exudate with ADA over 40.", ref: "Bhutan NTP guideline; BTS 2023" },
          { t: "Empyema", ok: false, why: "Not purulent; pH 7.38, lymphocytes, no organisms." },
          { t: "Heart failure", ok: false, why: "By Light's criteria it is an exudate." },
          { t: "Not TB because Xpert is negative", ok: false, harm: 10, why: "Fluid Xpert has low sensitivity in TB pleurisy; ADA supports TB." }
        ] },
      { type: "choose", tag: "Treat", q: "How do you treat him?", sec: "manage", heal: 15,
        teach: "Register and treat with 2HRZE/4HR; therapeutic aspiration for breathlessness; corticosteroids not routinely used; test HIV; screen contacts (the dratshang).",
        options: [
          { t: "Register with the NTP, 2HRZE/4HR, HIV test, screen contacts in the dratshang", ok: true, why: "Standard TB treatment and public health.", ref: "Bhutan NTP guideline" },
          { t: "Antibiotics for pneumonia", ok: false, harm: 10, why: "This is TB, not bacterial infection." },
          { t: "Steroids as main treatment", ok: false, harm: 10, why: "Steroids are not routinely used." },
          { t: "Repeated taps without TB treatment", ok: false, harm: 15, why: "Fluid returns and TB progresses." }
        ] },
      { type: "choose", tag: "Relief", q: "He is breathless. How much fluid do you remove?", sec: "manage",
        teach: "Therapeutic ultrasound-guided aspiration: stop at about 1.5 L, or earlier if chest tightness, cough or pain develops (re-expansion pulmonary oedema).",
        options: [
          { t: "Up to about 1.5 L, stopping earlier if cough, tightness or pain", ok: true, why: "Avoids re-expansion pulmonary oedema.", ref: "BTS 2023" },
          { t: "Drain everything — 3 litres — at once", ok: false, harm: 20, pit: "over-drain", why: "Risk of re-expansion pulmonary oedema." },
          { t: "Nothing: TB drugs will dry it", ok: false, harm: 5, why: "A therapeutic tap relieves breathlessness now." },
          { t: "Insert a large surgical drain", ok: false, why: "Not needed for a simple TB effusion." }
        ] },
      { type: "choose", tag: "Empyema", scene: "<p><b>Another patient</b>, 55, a week into pneumonia: fever persists; tap shows turbid fluid, pH 7.05, glucose 1.8, neutrophils, Gram-positive cocci.</p>", q: "What now?", sec: "manage",
        teach: "Pleural infection: frank pus or pH 7.2 or less → small-bore chest drain (14 F or smaller) under ultrasound, plus antibiotics covering anaerobes (ceftriaxone 2 g IV daily + metronidazole 500 mg 8-hourly); total course often 3–6 weeks.",
        options: [
          { t: "Ultrasound-guided small-bore chest drain plus ceftriaxone 2 g + metronidazole 500 mg 8-hourly", ok: true, why: "pH 7.05 means complicated infection: drain and treat.", ref: "BTS 2023" },
          { t: "Oral amoxicillin only", ok: false, harm: 20, pit: "no-drain-pus", why: "Infected fluid with pH ≤7.2 needs drainage." },
          { t: "Wait 2 weeks for antibiotics to work", ok: false, harm: 20, pit: "no-drain-pus", why: "Loculation and trapped lung develop." },
          { t: "TB treatment", ok: false, harm: 10, why: "Neutrophils, low pH and cocci mean bacterial infection." }
        ] },
      { type: "choose", tag: "Transudate", scene: "<p><b>A 70-year-old</b> with heart failure has bilateral effusions; fluid is a transudate by Light's criteria.</p>", q: "What is right?", sec: "manage",
        teach: "Transudate: treat the cause (furosemide for heart failure); do not tap repeatedly.",
        options: [
          { t: "Optimise heart-failure treatment (diuretics); no repeated taps", ok: true, why: "Fluid resolves when the cause is treated.", ref: "BTS 2023" },
          { t: "Chest drains on both sides", ok: false, harm: 15, pit: "tap-transudate", why: "Draining transudates without treating the cause fails." },
          { t: "Weekly therapeutic taps", ok: false, harm: 10, pit: "tap-transudate", why: "Repeated taps lose protein and risk infection." },
          { t: "Start TB treatment", ok: false, harm: 10, why: "A bilateral transudate is not TB." }
        ] },
      { type: "choose", tag: "Malignant", scene: "<p><b>A 68-year-old smoker</b> has a recurring blood-stained right effusion; cytology shows adenocarcinoma. It refills within a week of each tap.</p>", q: "What is best?", sec: "manage",
        teach: "Malignant effusion: find the primary, refer to oncology; for recurrent symptomatic effusion, talc pleurodesis or an indwelling pleural catheter rather than repeated taps; palliative care.",
        options: [
          { t: "Talc pleurodesis or an indwelling pleural catheter, oncology and palliative care", ok: true, why: "Avoids repeated taps and controls breathlessness.", ref: "BTS 2023" },
          { t: "Tap every week indefinitely", ok: false, harm: 10, why: "Definitive options are better." },
          { t: "TB treatment", ok: false, harm: 10, why: "Cytology shows adenocarcinoma, not TB." },
          { t: "Antibiotics", ok: false, harm: 10, why: "There is no infection to treat." }
        ] }
    ],
    debrief: `<ul><li><b>One-sided effusion → ultrasound-guided tap</b>: protein, LDH (with serum), pH, glucose, cells, culture, TB tests, cytology.</li>
      <li><b>Light's:</b> exudate if protein ratio over 0.5, LDH ratio over 0.6, or LDH over 2/3 serum ULN.</li>
      <li><b>Lymphocytic exudate + ADA over 40</b> → TB: 2HRZE/4HR, HIV test, contacts.</li>
      <li><b>Therapeutic tap ≤1.5 L.</b> Pus or pH ≤7.2 → small-bore drain + ceftriaxone/metronidazole.</li>
      <li><b>Transudate:</b> treat cause. <b>Malignant recurrent:</b> pleurodesis or indwelling catheter.</li></ul>`
  });

  /* ===================== 3. Anaemia in pregnancy at altitude ===================== */
  add({
    id: "anaemia-preg-paro", chapter: "anaemia-preg", chapterTitle: "Anaemia in Pregnancy & After Birth",
    title: "Tired at thirty weeks", teaser: "Her Hb is 9.8 in Paro — but what is it really, at 2,200 m? Ten weeks to make her safe for delivery.", specialty: "Obstetrics", hue: 345, level: 4, diff: 4, band: 4,
    badge: "Adjust for Altitude", diagnosis: "Moderate iron-deficiency anaemia in the third trimester (altitude-adjusted Hb 84 g/L)",
    patient: "Woman, 24 years, 30 weeks pregnant", setting: "Paro hospital ANC clinic",
    vitals: { BP: "108/68", Pulse: "92", Hb: "9.8 g/dL" }, start: 55, target: 135,
    objectives: [
      { t: "Define anaemia with trimester and altitude adjustment", stages: [2, 3] },
      { t: "Improve oral iron and know when to switch to IV iron", stages: [4, 5] },
      { t: "Recognise thalassaemia trait and severe anaemia", stages: [7, 8] },
      { t: "Plan delivery, postpartum care and prevention", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "no-altitude", t: "Ignoring the altitude adjustment." },
      { id: "iv-first-trimester", t: "IV iron in the first trimester." },
      { id: "transfuse-stable", t: "Transfusing a stable woman far from term." },
      { id: "iron-tea", t: "Iron with tea, milk or calcium." }
    ],
    intro: "<p>A 24-year-old at <b>30 weeks</b> in Paro feels tired. She <b>stopped her IFA tablets</b> because they upset her stomach. Hb <b>9.8 g/dL</b>.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "Why did she stop iron? How did she take it?", a: "<b>Nausea and constipation; took it with butter tea in the morning.</b>", k: "key", why: "Side effects and tea reduce adherence and absorption.", sec: "manage" },
        { t: "Breathless at rest, palpitations, swelling?", a: "Breathless on stairs only.", k: "key", why: "Breathlessness at rest or heart failure signs mean severe anaemia.", sec: "presentation" },
        { t: "Bleeding, black stools, haemorrhoids?", a: "None.", k: "key", why: "Hidden blood loss.", sec: "ddx" },
        { t: "Family history of thalassaemia, previous Hb results?", a: "No family history; Hb 11.6 at booking.", k: "ok", why: "Thalassaemia trait has low MCV with normal ferritin.", sec: "ddx" },
        { t: "Deworming done?", a: "Not yet.", k: "ok", why: "Albendazole 400 mg after the first trimester.", sec: "manage" },
        { t: "Earth or ice cravings?", a: "Craves ice.", k: "ok", why: "Pica suggests iron deficiency.", sec: "presentation" }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "CBC with MCV and film", tier: 2, tat: 60, a: "<b>MCV 72 fL; microcytic hypochromic film.</b>", k: "key", why: "Microcytosis suggests iron deficiency or thalassaemia.", sec: "invest" },
        { t: "Ferritin", tier: 2, tat: 120, a: "<b>9 µg/L.</b>", k: "key", why: "Ferritin under 30 confirms iron deficiency.", sec: "invest" },
        { t: "Urine dipstick, malaria RDT if travel", tier: 1, tat: 10, a: "Normal; no travel.", k: "ok", why: "Infection causes of anaemia.", sec: "invest" },
        { t: "Bone marrow biopsy", tier: 3, tat: 1440, a: "—", k: "low", why: "Not indicated for typical iron deficiency." }
      ] },
      { type: "choose", tag: "Define", q: "Hb 98 g/L at 30 weeks in Paro (about 2,200–2,300 m). Is she anaemic, and how much?", sec: "glance",
        teach: "WHO 2024: anaemia in pregnancy is Hb below 110 g/L (1st and 3rd trimester) or 105 g/L (2nd), after altitude adjustment. At Paro's altitude the adjustment is 14 g/L: 98 − 14 = 84 g/L, moderate anaemia. (STG: anaemia is Hb under 11 g/dL; severe under 7.)",
        options: [
          { t: "Yes: altitude-adjusted Hb 84 g/L (98 − 14) — moderate anaemia", ok: true, why: "At 2,200 m measured Hb overstates oxygen-carrying reserve.", ref: "WHO 2024 Hb cut-offs" },
          { t: "Mild only: 98 g/L is close to normal", ok: false, harm: 10, pit: "no-altitude", why: "Without the altitude adjustment you underestimate it." },
          { t: "Not anaemic: Hb falls normally in pregnancy", ok: false, harm: 15, pit: "no-altitude", why: "Haemodilution is already built into the lower cut-off." },
          { t: "Severe: transfuse now", ok: false, harm: 15, pit: "transfuse-stable", why: "Adjusted Hb 84 is moderate; she is stable." }
        ] },
      { type: "choose", tag: "Why?", q: "Why is iron deficiency so common in pregnancy?", sec: "patho",
        teach: "Pregnancy needs about 1,000 mg extra iron (baby, placenta, red cell mass, delivery loss) and most women start with low stores. Babies of deficient mothers are born with smaller stores.",
        options: [
          { t: "Pregnancy needs about 1,000 mg extra iron and most women start with low stores", ok: true, why: "Explains why IFA is given to every woman.", ref: "WHO ANC 2016" },
          { t: "The baby destroys the mother's red cells", ok: false, why: "The baby draws iron; it does not haemolyse cells." },
          { t: "Altitude causes iron loss", ok: false, why: "Altitude changes the cut-off, not iron loss." },
          { t: "Folic acid blocks iron", ok: false, why: "IFA tablets combine both on purpose." }
        ] },
      { type: "choose", tag: "Oral iron", q: "How do you get her back on oral iron?", sec: "manage",
        teach: "One IFA tablet (65 mg iron + 0.4 mg folic acid) once or twice daily; try alternate-day or night-time dosing; with water or juice, not tea, milk or calcium (separate by 2 hours); treat constipation; albendazole 400 mg; recheck Hb in 2–4 weeks (expect about 10 g/L rise in 2 weeks).",
        options: [
          { t: "IFA every other day at bedtime with juice, not with tea or calcium; albendazole 400 mg; recheck Hb in 2–3 weeks", ok: true, why: "Improves tolerance and absorption.", ref: "Bhutan STG §11.1; WHO" },
          { t: "Continue with butter tea in the morning", ok: false, harm: 5, pit: "iron-tea", why: "Tea and milk block iron absorption." },
          { t: "Three IFA tablets three times a day", ok: false, harm: 10, why: "Higher doses cause more side effects without benefit." },
          { t: "Stop iron because of nausea", ok: false, harm: 15, why: "She needs iron; change how it is taken." }
        ] },
      { type: "choose", tag: "IV iron", scene: "<p><b>Three weeks later</b>: Hb unchanged at 9.8 g/dL; she still cannot tolerate tablets. Now 33 weeks.</p>", q: "What next?", sec: "manage", heal: 15,
        teach: "No rise, intolerance, or Hb under 100 g/L after 34 weeks: IV iron sucrose (2nd or 3rd trimester only), total dose by Ganzoni, 200 mg per dose — about 1,000 mg in five doses for her.",
        options: [
          { t: "IV iron sucrose 200 mg per dose, about 1,000 mg in five doses (Ganzoni), with resuscitation equipment", ok: true, why: "Restores iron before delivery when oral iron fails.", ref: "Pavord (UK) 2020; chapter" },
          { t: "Blood transfusion now", ok: false, harm: 15, pit: "transfuse-stable", why: "Stable, moderate anaemia more than 4 weeks from delivery: IV iron instead." },
          { t: "Iron sucrose 2,000 mg in one dose", ok: false, harm: 20, why: "Iron sucrose is given 200 mg per dose." },
          { t: "Wait until after delivery", ok: false, harm: 15, why: "She needs a safe Hb before delivery and possible PPH." }
        ] },
      { type: "choose", tag: "Timing", q: "Why is IV iron sucrose not used in the first trimester?", sec: "drugs",
        teach: "IV iron sucrose is used in the 2nd or 3rd trimester only.",
        options: [
          { t: "It is restricted to the 2nd and 3rd trimesters", ok: true, why: "First-trimester safety data are lacking; oral iron first.", ref: "Chapter drug table" },
          { t: "It is fine at any time", ok: false, harm: 10, pit: "iv-first-trimester", why: "Not recommended in the first trimester." },
          { t: "Because iron is not needed early", ok: false, why: "Iron is needed throughout; route is the issue." },
          { t: "It causes thalassaemia", ok: false, why: "No; it is a timing restriction." }
        ] },
      { type: "choose", tag: "Thalassaemia", scene: "<p><b>Another woman</b>: Hb 10.2 g/dL, MCV 64, ferritin 85, no rise with iron; her sister has 'thalassaemia'.</p>", q: "What next?", sec: "ddx",
        teach: "Low MCV with normal ferritin or no response to iron: Hb electrophoresis and partner testing (thalassaemia or HbE trait).",
        options: [
          { t: "Hb electrophoresis and test her partner", ok: true, why: "Identifies trait and the baby's risk.", ref: "Chapter differential diagnosis" },
          { t: "Double the iron dose", ok: false, harm: 10, why: "Iron stores are normal; extra iron can overload." },
          { t: "IV iron", ok: false, harm: 10, why: "Ferritin is normal, so stores are full." },
          { t: "Transfuse", ok: false, harm: 10, why: "Not indicated at Hb 10.2." }
        ] },
      { type: "choose", tag: "Severe", scene: "<p><b>A woman at 37 weeks</b>: Hb 6.2 g/dL, breathless at rest, pulse 120, ankle oedema.</p>", vitals: { Hb: "6.2 g/dL", Pulse: "120" }, q: "What now?", sec: "manage",
        teach: "Severe anaemia (Hb under 70) with symptoms near term: refer to a hospital with blood bank; transfuse one unit at a time, slowly, with furosemide 20–40 mg IV if overloaded.",
        options: [
          { t: "Refer to a hospital with blood bank; transfuse slowly one unit at a time with furosemide if overloaded", ok: true, why: "Symptomatic severe anaemia near term risks heart failure and death at delivery.", ref: "Chapter management C" },
          { t: "Oral iron and review in 4 weeks", ok: false, harm: 25, why: "No time before delivery; she is in heart failure." },
          { t: "Rapid transfusion of 4 units", ok: false, harm: 20, why: "Fast large-volume transfusion worsens heart failure." },
          { t: "IV iron only", ok: false, harm: 15, why: "Too slow for symptomatic anaemia at term." }
        ] },
      { type: "choose", tag: "Delivery", q: "What delivery plan for the Paro woman?", sec: "manage",
        teach: "Deliver in a facility; active management of the third stage; group and save. Postpartum: Hb after significant bleeding; oral iron for 3 months; IV iron if Hb under 100 with symptoms.",
        options: [
          { t: "Facility delivery, active management of the third stage, group and save; iron for 3 months after birth", ok: true, why: "Anaemic women tolerate PPH poorly.", ref: "WHO; chapter management D" },
          { t: "Home delivery is fine", ok: false, harm: 15, why: "Anaemia makes ordinary blood loss dangerous." },
          { t: "Stop iron at delivery", ok: false, harm: 5, why: "Continue iron for 3 months after birth." },
          { t: "Routine transfusion after delivery", ok: false, harm: 10, pit: "transfuse-stable", why: "Transfuse only for severe symptomatic anaemia or bleeding." }
        ] },
      { type: "choose", tag: "Prevent", q: "What should every pregnant woman receive?", sec: "manage",
        teach: "IFA tablet once daily from booking until 3 months after delivery; albendazole 400 mg once after the first trimester (STG prints 100 mg — a misprint the chapter flags); Hb at booking, 28 and 36 weeks; diet with iron and vitamin C.",
        options: [
          { t: "Daily IFA from booking to 3 months after birth, albendazole 400 mg after the first trimester, Hb checks at booking, 28 and 36 weeks", ok: true, why: "Prevents most anaemia in pregnancy.", ref: "WHO ANC 2016; Bhutan STG §11.1" },
          { t: "Iron only if Hb is low", ok: false, harm: 10, why: "IFA is for every pregnant woman." },
          { t: "Albendazole in the first trimester", ok: false, harm: 10, why: "Deworm after the first trimester." },
          { t: "Albendazole 4,000 mg", ok: false, harm: 20, why: "Tenfold: the dose is 400 mg once." }
        ] }
    ],
    debrief: `<ul><li><b>Define:</b> Hb under 110 (1st/3rd) or 105 g/L (2nd) <b>after altitude adjustment</b> (Paro: −14 g/L).</li>
      <li><b>Oral iron:</b> IFA 1–2 daily, alternate-day or bedtime, with juice not tea; recheck in 2–4 weeks.</li>
      <li><b>IV iron sucrose</b> (2nd/3rd trimester) if no rise, intolerance, or Hb under 100 after 34 weeks — 200 mg per dose, Ganzoni.</li>
      <li><b>Low MCV + normal ferritin</b> → electrophoresis + partner. <b>Hb under 70 + symptoms near term</b> → slow transfusion.</li>
      <li>Facility delivery, AMTSL; iron 3 months postpartum. Albendazole 400 mg after first trimester.</li></ul>`
  });

  /* ===================== 4. Childhood nephrotic syndrome ===================== */
  add({
    id: "nephrotic-puffy-eyes", chapter: "nephrotic-child", chapterTitle: "Nephrotic Syndrome — Children",
    title: "Puffy eyes every morning", teaser: "A 4-year-old with swollen eyes and a tight belly. Steroids by body surface area — and infection is the real danger.", specialty: "Paediatrics", hue: 215, level: 4, diff: 4, band: 4,
    badge: "Dose by Surface Area", diagnosis: "Idiopathic nephrotic syndrome (steroid-sensitive type)",
    patient: "Boy, 4 years, 17 kg, 105 cm", setting: "JDWNRH paediatric ward",
    vitals: { BP: "96/60", Pulse: "104", Temp: "36.9 °C", Weight: "17 kg" }, start: 55, target: 140,
    objectives: [
      { t: "Diagnose nephrotic syndrome and exclude nephritis", stages: [3, 4] },
      { t: "Calculate prednisolone by body surface area", stages: [5] },
      { t: "Manage oedema safely and screen before steroids", stages: [6, 7] },
      { t: "Recognise peritonitis, hypovolaemia and relapse", stages: [8, 9, 10] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Prednisolone dose by weight or tenfold error." },
      { id: "over-diurese", t: "Aggressive diuretics causing hypovolaemia." },
      { id: "miss-peritonitis", t: "Missing peritonitis in a child with fever and abdominal pain." },
      { id: "protein-restrict", t: "Restricting protein." }
    ],
    intro: "<p>A 4-year-old (17 kg, 105 cm) has had <b>puffy eyes for a week</b>, worse in the morning, and now a <b>tense swollen abdomen</b>. Urine is frothy.</p>",
    stages: [
      { type: "history", q: "Ask his parents.", items: [
        { t: "Red or cola-coloured urine, recent sore throat or skin sores?", a: "<b>No.</b>", k: "key", why: "Haematuria after infection suggests glomerulonephritis.", sec: "ddx" },
        { t: "Fever, abdominal pain?", a: "<b>None.</b>", k: "key", why: "Fever with abdominal pain suggests peritonitis.", sec: "presentation" },
        { t: "Diet, growth?", a: "Eats well.", k: "ok", why: "Kwashiorkor has oedema without proteinuria.", sec: "ddx" },
        { t: "TB contact, hepatitis B vaccination?", a: "No contact; vaccinated.", k: "ok", why: "Screen before steroids.", sec: "invest" },
        { t: "Rash, joint pain", a: "None.", k: "ok", why: "HSP and SLE are secondary causes.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Oedema", a: "<b>Periorbital, leg and scrotal oedema; ascites.</b>", k: "key", why: "Typical generalised oedema.", sec: "presentation" },
        { t: "BP", a: "<b>96/60 (normal).</b>", k: "key", why: "Hypertension suggests nephritis.", sec: "presentation" },
        { t: "Circulation: hands, capillary refill", a: "Warm, CRT 2 s.", k: "key", why: "Cold hands and slow refill mean hypovolaemia.", sec: "presentation" },
        { t: "Abdomen", a: "Ascites, non-tender.", k: "ok", why: "Tenderness suggests peritonitis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "Urine dipstick and UPCR", tier: 1, tat: 30, a: "<b>Protein 4+, no blood; UPCR 900 mg/mmol.</b>", k: "key", why: "Nephrotic-range proteinuria over 200 mg/mmol.", sec: "invest" },
        { t: "Serum albumin, creatinine, electrolytes, cholesterol", tier: 2, tat: 60, a: "<b>Albumin 14 g/L; creatinine normal; cholesterol high.</b>", k: "key", why: "Albumin under 25 completes the diagnosis.", sec: "invest" },
        { t: "C3, hepatitis B, TB screen, FBC", tier: 2, tat: 120, a: "C3 normal; HBsAg negative; TB screen negative; Hct 38%.", k: "key", why: "Exclude nephritis and infections before steroids.", sec: "invest" },
        { t: "Kidney biopsy", tier: 3, tat: 1440, a: "—", k: "low", why: "Only for atypical features or steroid resistance." }
      ] },
      { type: "choose", tag: "Diagnose", q: "Oedema, protein 4+, UPCR 900, albumin 14, normal BP and C3, no haematuria. What is it?", sec: "glance",
        teach: "Nephrotic syndrome: oedema + urine protein 3+ (UPCR over 200 mg/mmol) + albumin under 25 g/L. About 90% idiopathic, mostly minimal change; responds to steroids but often relapses.",
        options: [
          { t: "Idiopathic nephrotic syndrome, likely minimal change", ok: true, why: "Classic triad, age 4, no nephritic features.", ref: "IPNA 2023; KDIGO 2021" },
          { t: "Acute glomerulonephritis", ok: false, why: "No haematuria, hypertension or low C3." },
          { t: "Kwashiorkor", ok: false, why: "Heavy proteinuria; he eats well." },
          { t: "Heart failure", ok: false, why: "Heavy proteinuria explains the oedema." }
        ] },
      { type: "choose", tag: "Refer?", q: "Which features would make you refer before treating?", sec: "glance",
        teach: "Refer: age under 1 or over 12, haematuria, high BP, low C3, AKI, steroid resistance.",
        options: [
          { t: "Age under 1 or over 12, haematuria, high BP, low C3, AKI or steroid resistance", ok: true, why: "Suggests a non-minimal-change cause.", ref: "IPNA 2023" },
          { t: "Any child with oedema", ok: false, why: "Typical children are treated with steroids." },
          { t: "High cholesterol", ok: false, why: "Expected in nephrotic syndrome." },
          { t: "Albumin under 20", ok: false, why: "Low albumin is part of the syndrome." }
        ] },
      { type: "choose", tag: "Prednisolone", q: "He is 17 kg and 105 cm (BSA about 0.70 m²). What prednisolone dose?", sec: "drugs", heal: 15,
        teach: "Prednisolone 60 mg/m²/day (max 60) for 4 weeks, then 40 mg/m² on alternate days for 4 weeks. BSA = √(105 × 17 / 3600) ≈ 0.70 m²: 60 × 0.70 = 42 → 40 mg daily; 40 × 0.70 = 28 → 30 mg alternate days.",
        options: [
          { t: "40 mg daily for 4 weeks, then 30 mg on alternate days for 4 weeks", ok: true, why: "60 and 40 mg/m² × 0.70 m², rounded to tablet sizes.", ref: "IPNA 2023; chapter calculator" },
          { t: "400 mg daily", ok: false, harm: 30, pit: "dose-error", why: "A tenfold prednisolone error." },
          { t: "60 mg/kg = 1,020 mg daily", ok: false, harm: 30, pit: "dose-error", why: "The dose is per m², not per kg." },
          { t: "10 mg daily for 1 week", ok: false, harm: 10, why: "Too low and too short; relapse likely." }
        ] },
      { type: "choose", tag: "Oedema", q: "How do you manage the oedema and diet?", sec: "manage",
        teach: "No-added-salt diet; normal protein; fluid restriction only if hyponatraemic. Diuretics with care (hypovolaemia risk); albumin 20% 0.5–1 g/kg + furosemide only for severe symptomatic oedema with normal circulation.",
        options: [
          { t: "No added salt, normal protein; diuretics only cautiously; albumin with furosemide only for severe symptomatic oedema with good circulation", ok: true, why: "Avoids precipitating hypovolaemia and clots.", ref: "IPNA 2023" },
          { t: "High-dose furosemide to clear the oedema fast", ok: false, harm: 20, pit: "over-diurese", why: "Causes hypovolaemia and thrombosis." },
          { t: "Low-protein diet", ok: false, harm: 10, pit: "protein-restrict", why: "Normal protein is advised." },
          { t: "Strict 500 mL fluid restriction", ok: false, harm: 10, why: "Fluid restriction only if hyponatraemic." }
        ] },
      { type: "choose", tag: "Why?", q: "Why is infection the main danger?", sec: "patho",
        teach: "Podocyte injury → heavy proteinuria → low albumin → oedema; the liver makes more lipids and clotting factors; immunoglobulins are lost → infection (peritonitis, cellulitis), thrombosis and hypovolaemia.",
        options: [
          { t: "Antibodies are lost in the urine, ascites is a culture medium, and steroids suppress immunity", ok: true, why: "Peritonitis and cellulitis are the commonest serious complications.", ref: "Chapter pathophysiology" },
          { t: "The kidneys fail first", ok: false, why: "Kidney function is usually normal." },
          { t: "Cholesterol causes infection", ok: false, why: "Hyperlipidaemia does not cause infection." },
          { t: "Salt causes infection", ok: false, why: "Salt intake does not cause infection." }
        ] },
      { type: "choose", tag: "Peritonitis", scene: "<p><b>Day 6</b>: fever 38.9 °C, abdominal pain and tenderness, vomiting.</p>", vitals: { Temp: "38.9 °C", Pulse: "140" }, q: "What now?", sec: "complications",
        teach: "Fever + abdominal pain in nephrotic syndrome = spontaneous peritonitis: blood cultures, ceftriaxone 50–100 mg/kg IV.",
        options: [
          { t: "Spontaneous peritonitis: blood cultures and IV ceftriaxone 50–100 mg/kg (850–1,700 mg)", ok: true, why: "Pneumococcal peritonitis can kill quickly.", ref: "Chapter drug table" },
          { t: "Paracetamol and observe", ok: false, harm: 25, pit: "miss-peritonitis", why: "Untreated peritonitis leads to sepsis." },
          { t: "Stop prednisolone abruptly", ok: false, harm: 15, why: "Abrupt stop risks adrenal crisis; treat the infection." },
          { t: "Ceftriaxone 17 g", ok: false, harm: 25, pit: "dose-error", why: "Tenfold the upper ceftriaxone dose." }
        ] },
      { type: "choose", tag: "Hypovolaemia", scene: "<p><b>Another child</b> with nephrotic syndrome has cold hands, abdominal pain, BP 78/50, haematocrit 52%.</p>", vitals: { BP: "78/50" }, q: "What is happening?", sec: "complications",
        teach: "Cold hands, abdominal pain, low BP and high haematocrit = hypovolaemia despite oedema. Stop diuretics; albumin to restore circulation.",
        options: [
          { t: "Hypovolaemia: stop diuretics and give albumin to restore circulation", ok: true, why: "The intravascular space is depleted despite oedema.", ref: "IPNA 2023" },
          { t: "Give furosemide for the oedema", ok: false, harm: 25, pit: "over-diurese", why: "Worsens shock and thrombosis risk." },
          { t: "Restrict fluids", ok: false, harm: 20, why: "Fluid restriction worsens hypovolaemia." },
          { t: "Peritonitis only", ok: false, why: "High haematocrit and cold hands point to hypovolaemia." }
        ] },
      { type: "choose", tag: "Relapse", scene: "<p><b>Five months later</b>: home dipstick 3+ for 3 days; no oedema yet.</p>", q: "What is the plan?", sec: "manage",
        teach: "Relapse (3+ protein for 3 days): prednisolone 60 mg/m² until remission, then 40 mg/m² alternate days for 4 weeks. Frequent relapses or steroid dependence/resistance: refer. Pneumococcal vaccination once in remission.",
        options: [
          { t: "Relapse: prednisolone 60 mg/m² until remission, then 40 mg/m² alternate days for 4 weeks", ok: true, why: "The standard relapse regimen.", ref: "IPNA 2023" },
          { t: "Wait for oedema before treating", ok: false, harm: 10, why: "Treat relapse when dipstick criteria are met." },
          { t: "Start cyclophosphamide at once", ok: false, harm: 10, why: "Only for frequent relapses or steroid dependence, by specialists." },
          { t: "Repeat the 8-week first-episode course", ok: false, why: "Relapse uses a shorter regimen." }
        ] }
    ],
    debrief: `<ul><li><b>Nephrotic:</b> oedema + protein 3+ (UPCR over 200) + albumin under 25. Minimal change in most children.</li>
      <li><b>Refer:</b> under 1 or over 12, haematuria, high BP, low C3, AKI, steroid resistance.</li>
      <li><b>Prednisolone 60 mg/m²/day × 4 weeks, then 40 mg/m² alternate days × 4 weeks</b> (0.70 m² → 40 mg, then 30 mg).</li>
      <li><b>No added salt, normal protein;</b> diuretics with care.</li>
      <li><b>Fever + abdominal pain</b> = peritonitis → ceftriaxone. <b>Cold hands, high Hct</b> = hypovolaemia → albumin, stop diuretics.</li></ul>`
  });

  /* ===================== 5. Severe leptospirosis ===================== */
  add({
    id: "lepto-paddy", chapter: "leptospirosis", chapterTitle: "Leptospirosis — all ages",
    title: "After the flooded paddy", teaser: "Calf pain, red eyes, and now he coughs blood. A Samtse farmer's fever is turning into Weil's disease.", specialty: "Infectious disease", hue: 85, level: 4, diff: 4, band: 4,
    badge: "Don't Wait for Serology", diagnosis: "Severe leptospirosis with lung involvement and AKI",
    patient: "Man, 32 years, paddy farmer", setting: "Samtse hospital, emergency",
    vitals: { Temp: "39.2 °C", RR: "32", SpO2: "89%", BP: "104/66", Pulse: "118" }, start: 50, target: 90,
    decay: { grace: 95, every: 10, drop: 6, why: "Lung haemorrhage and kidney injury progressed while treatment waited." },
    objectives: [
      { t: "Suspect leptospirosis from exposure and signs", stages: [3] },
      { t: "Recognise severe disease and lung involvement", stages: [4] },
      { t: "Treat at once without waiting for serology", stages: [5, 6] },
      { t: "Give supportive care, choose tests wisely and treat mild cases", stages: [7, 8, 9, 10] }
    ],
    pitfalls: [
      { id: "wait-serology", t: "Waiting for serology before antibiotics." },
      { id: "oral-severe", t: "Oral treatment at home for severe disease." },
      { id: "fluid-overload", t: "Liberal fluids in lung haemorrhage." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 32-year-old paddy farmer has had <b>fever, severe calf pain and red eyes for 4 days</b> after transplanting rice in <b>flooded fields</b>. Now he is breathing fast and has <b>coughed blood</b>.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "Exposure: floodwater, rodents, cattle, cuts on feet?", a: "<b>Barefoot in flooded paddy for a week; rats in the store; cuts on his feet.</b>", k: "key", why: "Leptospires enter through cuts from urine-contaminated water.", sec: "overview" },
        { t: "Breathlessness, blood in sputum?", a: "<b>Breathless since this morning; streaks of blood.</b>", k: "key", why: "Lung involvement on days 4–6 is the main killer.", sec: "presentation" },
        { t: "Urine output, jaundice?", a: "Little urine; eyes slightly yellow.", k: "key", why: "AKI and jaundice mean Weil's disease.", sec: "presentation" },
        { t: "Insect bite with a black scab? Malaria travel?", a: "No eschar; no travel.", k: "ok", why: "Scrub typhus and malaria are differentials.", sec: "ddx" },
        { t: "Smoking?", a: "Smokes.", k: "ok", why: "Smoking increases lung complications.", sec: "staging" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Eyes", a: "<b>Conjunctival suffusion, mild icterus.</b>", k: "key", why: "Conjunctival suffusion is typical.", sec: "presentation" },
        { t: "Calves", a: "<b>Very tender calf muscles.</b>", k: "key", why: "Calf myalgia is characteristic.", sec: "presentation" },
        { t: "Chest", a: "Bilateral crackles.", k: "key", why: "Alveolar haemorrhage.", sec: "presentation" },
        { t: "Skin for eschar", a: "None.", k: "ok", why: "An eschar points to scrub typhus.", sec: "ddx" }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "CBC, creatinine, electrolytes, bilirubin, ALT", tier: 2, tat: 60, a: "<b>Platelets 60,000; creatinine 2.4 mg/dL; K 3.3; bilirubin 3.1 mg/dL; ALT mildly raised.</b>", k: "key", why: "AKI with low potassium, jaundice with only mild transaminase rise.", sec: "invest" },
        { t: "Chest X-ray, ABG", tier: 2, tat: 30, a: "<b>Bilateral patchy 'snowflake' infiltrates.</b>", k: "key", why: "Alveolar haemorrhage.", sec: "invest" },
        { t: "Blood for PCR and serum for IgM (save samples)", tier: 2, tat: 120, a: "Sent.", k: "ok", why: "Blood PCR in the acute phase; IgM from about day 6.", sec: "invest" },
        { t: "Dengue NS1, malaria RDT, scrub IgM", tier: 2, tat: 30, a: "Negative.", k: "ok", why: "Differentials in acute undifferentiated fever.", sec: "ddx" },
        { t: "Culture and wait 6–8 weeks before treating", tier: 3, tat: 1440, a: "—", k: "harm", why: "Never wait: treat on suspicion.", sec: "invest" }
      ] },
      { type: "choose", tag: "Suspect", q: "Fever, calf pain, conjunctival suffusion after flooded paddy work. What is it?", sec: "glance",
        teach: "Leptospirosis: bacterial zoonosis via cuts, eyes or mouth from water or soil contaminated by rodent, cattle, pig or dog urine; incubation 5–14 days. Abrupt fever, rigors, calf and back myalgia, conjunctival suffusion.",
        options: [
          { t: "Leptospirosis", ok: true, why: "Classic exposure and clinical signs.", ref: "Bhutan RCDC zoonoses guideline" },
          { t: "Dengue", ok: false, why: "Dengue lacks calf pain and conjunctival suffusion; NS1 negative." },
          { t: "Scrub typhus", ok: false, why: "No eschar; scrub IgM negative." },
          { t: "Viral hepatitis", ok: false, why: "Transaminases are only mildly raised; AKI and calf pain." }
        ] },
      { type: "choose", tag: "Severity", q: "RR 32, haemoptysis, SpO₂ 89%, creatinine 2.4, bilirubin 3.1, platelets 60,000. How severe?", sec: "staging",
        teach: "Severe = organ dysfunction, shock, myocarditis, bleeding, haemoptysis, ARDS, hypoxia or bilateral infiltrates. Lung involvement days 4–6: RR over 30, cough, haemoptysis. Predictors: low platelets, creatinine over 2, bilirubin over 2.",
        options: [
          { t: "Severe leptospirosis (Weil's disease) with lung involvement and AKI", ok: true, why: "Haemoptysis, hypoxia, bilateral infiltrates, AKI, jaundice.", ref: "Bhutan RCDC guideline" },
          { t: "Mild: oral doxycycline at home", ok: false, harm: 25, pit: "oral-severe", why: "He has lung and kidney failure." },
          { t: "Moderate: observe overnight", ok: false, harm: 20, why: "Lung haemorrhage can kill within hours." },
          { t: "Cannot tell until serology", ok: false, harm: 15, pit: "wait-serology", why: "Severity is judged clinically, now." }
        ] },
      { type: "choose", tag: "Antibiotic", q: "Which antibiotic, and when?", sec: "manage", heal: 15,
        teach: "Severe (7 days): IV penicillin G 1.5 million units 6-hourly (drug of choice), or IV doxycycline 100 mg twice daily, or IV ceftriaxone 2 g daily. Do not wait for serology.",
        options: [
          { t: "Now: IV penicillin G 1.5 million units 6-hourly (or ceftriaxone 2 g IV daily) for 7 days", ok: true, why: "Early IV treatment reduces complications.", ref: "Bhutan RCDC guideline" },
          { t: "After IgM ELISA confirms it", ok: false, harm: 20, pit: "wait-serology", why: "IgM appears from day 6; delay kills." },
          { t: "Penicillin G 15 million units 6-hourly", ok: false, harm: 20, pit: "dose-error", why: "Tenfold the 1.5 million unit dose." },
          { t: "Oral azithromycin 500 mg for 3 days", ok: false, harm: 20, pit: "oral-severe", why: "That is a mild-disease regimen." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does he get worse around day 4–6?", sec: "patho",
        teach: "Two phases: acute leptospiraemic (fever, myalgia, red eyes; blood PCR positive), then immune phase (IgM from about day 6). 5–10% develop Weil's disease: jaundice, AKI, bleeding, lung haemorrhage, myocarditis.",
        options: [
          { t: "The immune phase begins: vasculitis-like injury causes lung haemorrhage, kidney injury and jaundice", ok: true, why: "Explains timing and why PCR then serology are used.", ref: "Chapter pathophysiology" },
          { t: "The bacteria multiply in the stomach", ok: false, why: "Leptospires spread in blood and organs." },
          { t: "Dehydration only", ok: false, why: "Organ injury, not just dehydration." },
          { t: "A second infection", ok: false, why: "This is the natural course of leptospirosis." }
        ] },
      { type: "choose", tag: "Support", q: "What supportive care?", sec: "manage",
        teach: "Oxygen and ventilation as needed, careful fluids, renal replacement therapy, blood products; urgent transfer to a hospital with ICU and dialysis.",
        options: [
          { t: "Oxygen, careful fluids, monitor urine and electrolytes, urgent transfer to ICU and dialysis", ok: true, why: "Lung haemorrhage and AKI need ICU-level care.", ref: "Bhutan RCDC guideline" },
          { t: "Rapid 3 L fluid bolus for the low urine output", ok: false, harm: 20, pit: "fluid-overload", why: "Fluid overload worsens lung haemorrhage." },
          { t: "Furosemide 200 mg and keep him here", ok: false, harm: 15, why: "He needs dialysis capability and ICU." },
          { t: "Platelet transfusion for 60,000 without bleeding", ok: false, harm: 5, why: "Blood products for bleeding, not numbers alone." }
        ] },
      { type: "choose", tag: "Tests", q: "Which test helps on day 4, and which later?", sec: "invest",
        teach: "Blood PCR in the acute phase (urine later); rapid IgM sensitivity only 63–72% before day 7; IgM ELISA from about day 6 (paired sera); MAT reference (≥1:400 or four-fold rise); culture takes 6–8 weeks.",
        options: [
          { t: "Blood PCR now; IgM/MAT on paired sera later — results never delay treatment", ok: true, why: "Matches test to illness phase.", ref: "Bhutan RCDC guideline" },
          { t: "A negative rapid IgM on day 4 rules it out", ok: false, harm: 15, pit: "wait-serology", why: "Sensitivity is low before day 7." },
          { t: "Culture is the best quick test", ok: false, why: "Culture takes 6–8 weeks to grow." },
          { t: "No tests are needed", ok: false, why: "Confirmation matters for surveillance and differentials." }
        ] },
      { type: "choose", tag: "Mild", scene: "<p><b>His brother</b>, 28, has fever and calf pain for 2 days; no organ dysfunction; SpO₂ 98%, creatinine normal.</p>", q: "What treatment?", sec: "manage",
        teach: "Mild adults: doxycycline 100 mg twice daily for 7 days, or azithromycin 500 mg daily for 3 days; hydration and paracetamol; warn about danger signs (breathlessness, haemoptysis, low urine).",
        options: [
          { t: "Doxycycline 100 mg twice daily for 7 days, fluids, paracetamol, return at once if breathless or passing little urine", ok: true, why: "Early treatment of mild disease.", ref: "Bhutan RCDC guideline" },
          { t: "No antibiotics: it is viral", ok: false, harm: 15, why: "Leptospirosis is bacterial and treatable." },
          { t: "Doxycycline 1,000 mg twice daily", ok: false, harm: 20, pit: "dose-error", why: "Tenfold the 100 mg doxycycline dose." },
          { t: "Admit to ICU", ok: false, why: "Mild disease is treated as an outpatient with safety-netting." }
        ] },
      { type: "choose", tag: "Pregnancy", scene: "<p><b>A pregnant woman</b> from the same village has mild leptospirosis.</p>", q: "What do you give?", sec: "manage",
        teach: "Pregnancy, mild: azithromycin 500 mg once daily for 3 days (doxycycline avoided); severe: IV penicillin or ceftriaxone.",
        options: [
          { t: "Azithromycin 500 mg once daily for 3 days", ok: true, why: "Safe in pregnancy and effective.", ref: "Bhutan RCDC guideline" },
          { t: "Doxycycline 100 mg twice daily", ok: false, harm: 10, why: "Doxycycline is avoided in pregnancy." },
          { t: "No treatment until after delivery", ok: false, harm: 15, why: "Untreated leptospirosis harms mother and fetus." },
          { t: "Ciprofloxacin", ok: false, harm: 5, why: "Not the recommended option." }
        ] }
    ],
    debrief: `<ul><li><b>Suspect:</b> fever, calf myalgia, conjunctival suffusion after floodwater, paddy, rodents, livestock.</li>
      <li><b>Severe:</b> organ dysfunction, haemoptysis, hypoxia, infiltrates, AKI, jaundice.</li>
      <li><b>Treat now</b> — never wait for serology. Severe: IV penicillin G 1.5 MU 6-hourly or ceftriaxone 2 g × 7 days.</li>
      <li><b>Mild:</b> doxycycline 100 mg BD × 7 days or azithromycin 500 mg × 3 days (pregnancy: azithromycin).</li>
      <li>Careful fluids; ICU and dialysis. PCR early, IgM from day 6, MAT reference.</li></ul>`
  });
})();
