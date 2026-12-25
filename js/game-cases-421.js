/* Clinical Quest cases, set 421 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — cardiology services
   (batch 4, set 1). A heart failure clinic that never measures EF and discharges on the same doses, an AF clinic
   using aspirin and apixaban in mitral stenosis, an OPD that calls new rest pain 'stable angina', a rheumatic heart
   disease service that gives antibiotics before cultures, and a lipid programme that gives one-tablet statins after
   MI. Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Heart failure ===================== */
  add({
    id: "hod-hf-clinic-ef-four-pillars-uptitrate-jvp", chapter: "hf-adult", chapterTitle: "Heart Failure — Adults",
    title: "Same doses, back again", teaser: "Your heart failure readmissions are rising. Half the patients never had an echo, so nobody knows their ejection fraction; most are on furosemide alone; beta-blockers are started during acute decompensation; GDMT is stopped for small creatinine rises; diclofenac is prescribed for knee pain; and patients go home on the same doses they came in on.", specialty: "Cardiology / Leadership", hue: 0, level: 3, diff: 5, band: 7,
    badge: "Measure the Ejection Fraction", diagnosis: "Heart failure service failures",
    patient: "A heart failure clinic", setting: "Regional referral hospital",
    vitals: { "Echo done": "50%", "Furosemide only": "most", "GDMT stopped for creatinine": "common", Readmissions: "rising" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Each missed pillar and readmission shortens lives." },
    objectives: [
      { t: "Diagnose and classify", stages: [3] },
      { t: "Treat by EF", stages: [4, 5] },
      { t: "Acute and safety", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "ef", t: "No EF or diuretic-only treatment." },
      { id: "gdmt", t: "Stopping GDMT, wrong timing or NSAIDs." }
    ],
    intro: "<p><b>A heart failure clinic</b> without echoes, on furosemide alone, with rising readmissions.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Treatment pattern", a: "<b>Furosemide alone for most; no echo in half; same doses at discharge.</b>", k: "key", min: 1, why: "The EF chooses the life-saving drugs; every admission is a chance to up-titrate.", sec: "pearls" },
        { t: "Why were drugs stopped?", a: "<b>Enalapril stopped for creatinine rising 10%; bisoprolol started in acute pulmonary oedema.</b>", k: "key", min: 1, why: "Accept small creatinine rises; start beta-blockers once euvolaemic.", sec: "pearls" }
      ] },
      { type: "exam", q: "Clinic check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Examination", a: "<b>Ankles examined; JVP rarely recorded; no daily weights taught.</b>", k: "key", min: 1, why: "The JVP is the best single sign of congestion.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Iron and NT-proBNP", tier: 1, tat: 60, a: "<b>Iron studies never checked; NT-proBNP rarely used.</b>", k: "key", why: "Iron deficiency is treatable; normal NT-proBNP rules HF out.", sec: "glance" }
      ] },
      { type: "choose", tag: "Classify", q: "Diagnosis standard?", sec: "glance",
        teach: "Breathlessness, orthopnoea, oedema + congestion (raised JVP, crackles). Confirm with BNP/NT-proBNP and echo. HFrEF ≤40%; HFmrEF 41–49%; HFpEF ≥50%. Look for the cause; check iron.",
        options: [
          { t: "Confirm with NT-proBNP and echocardiography, classify by ejection fraction, and look for the cause and iron deficiency", ok: true, why: "The ejection fraction decides which drugs save lives.", ref: "ESC 2021; hf-adult chapter" },
          { t: "Diagnose by ankle swelling alone", ok: false, harm: 15, pit: "ef", why: "Oedema has many causes; check the JVP and echo." },
          { t: "Echo only if furosemide fails", ok: false, harm: 15, pit: "ef", why: "Without EF the life-saving drugs are never chosen." },
          { t: "Skip iron studies", ok: false, harm: 10, why: "Iron deficiency causes needless symptoms." }
        ] },
      { type: "choose", tag: "HFrEF", q: "LVEF 30%. Drug plan?", sec: "glance",
        teach: "Four pillars: ARNI/ACEi/ARB + beta-blocker + MRA + SGLT2 inhibitor — start all four, titrate each; a low dose of all four beats a full dose of one; start in hospital before discharge. ACEi/ARB contraindicated: hydralazine + isosorbide dinitrate. ARNI with ACEi: angioedema — 36-hour washout.",
        options: [
          { t: "Start all four pillars at low dose before discharge — ACE inhibitor/ARB/ARNI, beta-blocker, MRA, SGLT2 inhibitor — and up-titrate", ok: true, why: "The mortality benefit begins when all four are started.", ref: "ESC 2021; hf-adult chapter" },
          { t: "Furosemide alone", ok: false, harm: 20, pit: "ef", why: "Relieves congestion but does not prolong life." },
          { t: "Full dose of one drug before adding another", ok: false, harm: 10, pit: "gdmt", why: "Low doses of all four beat a full dose of one." },
          { t: "ARNI the day after stopping an ACE inhibitor", ok: false, harm: 20, pit: "gdmt", why: "A 36-hour washout prevents angioedema." }
        ] },
      { type: "choose", tag: "Creatinine", multi: true, q: "Keeping patients on GDMT — select all.", sec: "pearls",
        teach: "Accept small creatinine rise on ARNI/ACEi (haemodynamic). Stopping GDMT for a small creatinine or K⁺ rise: lost benefit — adjust, don't stop. Beta-blocker once euvolaemic, low and slow. No NSAIDs — paracetamol. Up-titrate at every admission. HFpEF: SGLT2i + diuretic; treat cause.",
        options: [
          { t: "Accept a small creatinine rise and adjust rather than stop", ok: true, why: "Stopping loses the mortality benefit.", ref: "hf-adult chapter" },
          { t: "Start beta-blockers once euvolaemic, low and slow", ok: true, why: "Starting in decompensation worsens failure.", ref: "hf-adult chapter" },
          { t: "Paracetamol, never NSAIDs, for pain", ok: true, why: "NSAIDs cause fluid retention and renal harm.", ref: "hf-adult chapter" },
          { t: "Stop the ACE inhibitor for a 10% creatinine rise", ok: false, harm: 15, pit: "gdmt", why: "Lost mortality benefit for a harmless change." }
        ] },
      { type: "choose", tag: "Acute", q: "Acute pulmonary oedema, BP 150/90, 70 kg.", sec: "glance",
        teach: "Sit upright, oxygen, furosemide 40 mg IV, GTN if SBP over 110; CPAP/NIV if distressed; find the trigger. GTN when BP low: dangerous hypotension.",
        options: [
          { t: "Sit up, oxygen, furosemide 40 mg IV, GTN (SBP over 110), CPAP if distressed, and find the trigger", ok: true, why: "Relieves congestion quickly and safely.", ref: "STG 2024; hf-adult chapter" },
          { t: "Furosemide 400 mg IV", ok: false, harm: 25, pit: "gdmt", why: "That is tenfold the 40 mg dose." },
          { t: "GTN with SBP 85", ok: false, harm: 20, pit: "gdmt", why: "Nitrate with low BP causes dangerous hypotension." },
          { t: "Lie him flat", ok: false, harm: 15, why: "Sitting up eases breathing." }
        ] },
      { type: "choose", tag: "Follow-up", q: "Reducing readmissions?", sec: "scenarios",
        teach: "Recurrent 'warm and wet' admissions: check adherence, salt/fluid, up-titrate GDMT; HF nurse; device therapy. Weigh daily. Don't discharge on the same doses.",
        options: [
          { t: "Up-titrate before discharge, teach daily weights and salt/fluid limits, and arrange HF nurse follow-up", ok: true, why: "Each admission is a chance to improve treatment.", ref: "hf-adult chapter" },
          { t: "Discharge on the admission doses", ok: false, harm: 15, pit: "gdmt", why: "Missed chance to up-titrate." },
          { t: "Increase furosemide only", ok: false, harm: 10, pit: "ef", why: "Doesn't address the pillars." },
          { t: "No follow-up until symptoms return", ok: false, harm: 10, why: "Early review prevents readmission." }
        ] }
    ],
    debrief: `<ul><li>NT-proBNP + <b>echo for EF</b>; check the JVP and iron.</li>
      <li>HFrEF: <b>all four pillars</b> at low dose before discharge, then up-titrate; 36 h ACEi→ARNI washout.</li>
      <li>Accept small creatinine rises; beta-blocker once euvolaemic; no NSAIDs.</li>
      <li>Acute: sit up, O₂, furosemide 40 mg IV, GTN if SBP >110, CPAP.</li></ul>`
  });

  /* ===================== 2. AF ===================== */
  add({
    id: "hod-af-clinic-chadsvasc-apixaban-warfarin-ms-no-aspirin", chapter: "af-adult", chapterTitle: "Atrial fibrillation — adults",
    title: "Aspirin for AF", teaser: "Your AF clinic audit: most patients with CHA₂DS₂-VASc 2 or more are on aspirin alone; a woman with rheumatic mitral stenosis is on apixaban; elderly patients are denied anticoagulation 'because of falls'; diltiazem was given to a man with an EF of 25%; and an AF of unknown duration was cardioverted without anticoagulation — he had a stroke.", specialty: "Cardiology / Leadership", hue: 15, level: 3, diff: 5, band: 7,
    badge: "Anticoagulate, Not Aspirin", diagnosis: "AF stroke-prevention and rate-control failures",
    patient: "An AF clinic", setting: "Regional referral hospital",
    vitals: { "Aspirin alone": "most", "Apixaban in mitral stenosis": "1", "Denied for falls": "common", "Cardioversion stroke": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Every month on aspirin alone leaves AF strokes unprevented." },
    objectives: [
      { t: "Stroke prevention", stages: [3, 4] },
      { t: "Rate and rhythm", stages: [5, 6] },
      { t: "Causes", stages: [7] }
    ],
    pitfalls: [
      { id: "stroke", t: "Aspirin, wrong anticoagulant or withholding for age." },
      { id: "rate", t: "Rate-control errors or unsafe cardioversion." }
    ],
    intro: "<p><b>An AF clinic</b> relying on aspirin and putting a mitral stenosis patient on apixaban.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The cardioversion stroke", a: "<b>AF of unknown duration; electively cardioverted without anticoagulation; stroke at day 2.</b>", k: "key", min: 1, why: "AF over 48 h needs 3 weeks of anticoagulation first unless unstable.", sec: "pearls" },
        { t: "The mitral stenosis patient", a: "<b>Rheumatic MS on apixaban; no echo review.</b>", k: "key", min: 1, why: "MS with AF needs warfarin, not apixaban.", sec: "glance" }
      ] },
      { type: "exam", q: "Clinic check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Prescriptions", a: "<b>Aspirin 75 mg for most; CHA₂DS₂-VASc rarely recorded.</b>", k: "key", min: 1, why: "Aspirin gives little stroke benefit and still bleeds.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Drugs and INR access", tier: 1, tat: 60, a: "<b>Apixaban 2.5 mg tablets only (5 mg = 2 tablets), warfarin, digoxin, bisoprolol, diltiazem injection only on NEML; INR at district labs.</b>", k: "key", why: "Shapes regimens.", sec: "glance" }
      ] },
      { type: "choose", tag: "Stroke", q: "Stroke prevention rule?", sec: "glance",
        teach: "CHA₂DS₂-VASc ≥2 → anticoagulate (men with 1: consider; woman with score 1 from sex only: none). Apixaban, or warfarin INR 2–3; warfarin only with moderate–severe MS or mechanical valve. Never aspirin alone; don't withhold for age or falls.",
        options: [
          { t: "Score CHA₂DS₂-VASc; at 2 or more anticoagulate with apixaban (warfarin INR 2–3 for mitral stenosis or mechanical valves), not aspirin", ok: true, why: "Anticoagulation prevents most AF strokes.", ref: "ESC 2024; af-adult chapter" },
          { t: "Aspirin alone", ok: false, harm: 20, pit: "stroke", why: "Little benefit and still bleeds." },
          { t: "No anticoagulation over 80 because of falls", ok: false, harm: 15, pit: "stroke", why: "Age and falls alone are not reasons to withhold." },
          { t: "Anticoagulate a young woman whose only point is sex", ok: false, harm: 10, why: "A score of 1 from sex alone needs no anticoagulation." }
        ] },
      { type: "choose", tag: "MS", q: "AF with rheumatic mitral stenosis.", sec: "scenarios",
        teach: "AF + mitral stenosis on echo: warfarin INR 2–3. Apixaban inferior in MS. Rheumatic mitral disease is an important cause in Bhutan.",
        options: [
          { t: "Warfarin to INR 2–3, switching from apixaban", ok: true, why: "Apixaban is inferior to warfarin in mitral stenosis.", ref: "INVICTUS; af-adult chapter" },
          { t: "Continue apixaban", ok: false, harm: 20, pit: "stroke", why: "Inferior to warfarin in mitral stenosis." },
          { t: "Aspirin and clopidogrel", ok: false, harm: 20, pit: "stroke", why: "Inadequate stroke protection." },
          { t: "Warfarin to INR 5", ok: false, harm: 20, pit: "stroke", why: "Target is 2–3; higher bleeds." }
        ] },
      { type: "choose", tag: "Rate", q: "AF 140/min with pulmonary oedema and LVEF 30%.", sec: "scenarios",
        teach: "No diltiazem/verapamil in heart failure; digoxin ± cautious beta-blocker; amiodarone; senior input. Target under 110/min. Unstable (SBP ≤90, confused): synchronised DC cardioversion. Fast AF in sepsis: treat sepsis first.",
        options: [
          { t: "No diltiazem or verapamil — digoxin with cautious beta-blocker or amiodarone, and senior input", ok: true, why: "Rate-limiting calcium blockers worsen heart failure.", ref: "af-adult chapter" },
          { t: "IV diltiazem", ok: false, harm: 20, pit: "rate", why: "Rate-limiting CCBs worsen heart failure." },
          { t: "Elective cardioversion without anticoagulation", ok: false, harm: 20, pit: "rate", why: "Unanticoagulated cardioversion risks stroke." },
          { t: "Verapamil", ok: false, harm: 20, pit: "rate", why: "Rate-limiting CCBs worsen heart failure." }
        ] },
      { type: "choose", tag: "Cardioversion", multi: true, q: "Cardioversion rules — select all.", sec: "pearls",
        teach: "AF 150/min, BP 80/50, confused: synchronised DC cardioversion now. Cardioverting AF over 48 h without anticoagulation: stroke — 3 weeks anticoagulation first unless unstable.",
        options: [
          { t: "Unstable (BP 80/50, confused): synchronised DC cardioversion now", ok: true, why: "Haemodynamic instability can't wait.", ref: "af-adult chapter" },
          { t: "Stable AF over 48 hours or unknown duration: 3 weeks of anticoagulation before cardioversion", ok: true, why: "Prevents stroke from atrial thrombus.", ref: "af-adult chapter" },
          { t: "Treat sepsis first in fast AF with sepsis", ok: true, why: "The rate settles as sepsis is treated.", ref: "af-adult chapter" },
          { t: "Cardiovert all new AF the same day without anticoagulation", ok: false, harm: 20, pit: "rate", why: "Stroke risk if over 48 hours." }
        ] },
      { type: "choose", tag: "Causes", q: "Work-up of new AF in Bhutan?", sec: "glance",
        teach: "Rheumatic mitral disease, hypertension, alcohol and thyroid disease are important causes. Echo for valve disease; TSH.",
        options: [
          { t: "Echo for rheumatic valve disease, TSH, BP and alcohol history", ok: true, why: "Finds treatable causes and the right anticoagulant.", ref: "af-adult chapter" },
          { t: "No echo needed", ok: false, harm: 15, pit: "stroke", why: "Mitral stenosis changes the anticoagulant." },
          { t: "Skip thyroid tests", ok: false, harm: 10, why: "Thyrotoxicosis is a reversible cause." },
          { t: "Ignore alcohol", ok: false, harm: 10, why: "Alcohol is a common trigger." }
        ] }
    ],
    debrief: `<ul><li>CHA₂DS₂-VASc ≥2 → <b>apixaban</b> (warfarin INR 2–3 for mitral stenosis/mechanical valve); <b>never aspirin alone</b>; don't withhold for age or falls.</li>
      <li>Heart failure: <b>no diltiazem/verapamil</b> — digoxin, cautious beta-blocker, amiodarone.</li>
      <li>Unstable → DC cardioversion; >48 h → 3 weeks' anticoagulation first.</li>
      <li>Echo (rheumatic MS), TSH, BP, alcohol.</li></ul>`
  });

  /* ===================== 3. Angina ===================== */
  add({
    id: "hod-angina-opd-new-rest-pain-acs-aspirin-statin-ischemia", chapter: "angina-adult", chapterTitle: "Stable Angina & Chronic Coronary Disease — Adults",
    title: "New rest pain called stable", teaser: "Your medical OPD sent home a man with new chest pain at rest as 'stable angina'; he had an MI that night. Many angina patients have no aspirin or statin, a normal ECG is used to say 'not cardiac', a patient on sildenafil was given nitrates and collapsed, and patients are told they need a stent 'to be safe'.", specialty: "Cardiology / Medicine / Leadership", hue: 350, level: 3, diff: 5, band: 7,
    badge: "New Pain Is Not Stable", diagnosis: "Angina care failures",
    patient: "A medical OPD's angina care", setting: "Regional referral hospital",
    vitals: { "Rest pain sent home": "1 MI", "Aspirin + statin": "40%", "Normal ECG = not cardiac": "common", "Nitrate with sildenafil": "1 collapse" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Missed ACS and missing secondary prevention cause heart attacks." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Revascularisation", stages: [7] }
    ],
    pitfalls: [
      { id: "acs", t: "Calling unstable pain stable or trusting a normal ECG." },
      { id: "rx", t: "Missing aspirin/statin or unsafe nitrates." }
    ],
    intro: "<p><b>New rest pain sent home</b> as stable angina; secondary prevention missing.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The MI", a: "<b>New chest pain at rest for 2 days; 'stable angina'; MI that night.</b>", k: "key", min: 1, why: "New, rest or worsening pain is an acute coronary syndrome.", sec: "glance" },
        { t: "The collapse", a: "<b>Sublingual nitrate taken hours after sildenafil.</b>", k: "key", min: 1, why: "No nitrates within 24 h of sildenafil — ask and warn.", sec: "scenarios" }
      ] },
      { type: "exam", q: "OPD check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Prescriptions", a: "<b>Nitrates only; no aspirin or statin in 60%.</b>", k: "key", min: 1, why: "Treats symptoms, not the risk of MI.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Resting ECGs", tier: 1, tat: 60, a: "<b>Mostly normal in confirmed angina.</b>", k: "key", why: "A normal resting ECG doesn't exclude angina.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Recognise", q: "Typical stable angina versus ACS?", sec: "glance",
        teach: "Typical: tight chest pain, may spread to jaw/neck/arm; brought on by effort or emotion; relieved by rest or nitrate within 5 minutes. Rest, new or rapidly worsening pain = unstable angina (ACS). Decide on history; normal resting ECG common.",
        options: [
          { t: "Effort pain relieved by rest within 5 minutes is stable; new, rest or worsening pain is ACS and needs urgent care", ok: true, why: "Unstable angina leads to MI.", ref: "NICE; angina-adult chapter" },
          { t: "Normal ECG means not cardiac", ok: false, harm: 20, pit: "acs", why: "Most angina patients have a normal resting ECG." },
          { t: "Rest pain is stable if it settles", ok: false, harm: 25, pit: "acs", why: "Rest pain means unstable angina." },
          { t: "Only crushing pain counts", ok: false, harm: 15, pit: "acs", why: "Tightness, choking or arm pain count." }
        ] },
      { type: "choose", tag: "BHU", q: "Ongoing angina at a BHU with no ECG.", sec: "scenarios",
        teach: "Aspirin 300 mg chewed if pain ongoing, sublingual nitrate if BP adequate, refer urgently to hospital with ECG.",
        options: [
          { t: "Aspirin 300 mg chewed, sublingual nitrate if BP is adequate, and urgent referral", ok: true, why: "Treats possible ACS while transferring.", ref: "angina-adult chapter" },
          { t: "Aspirin 3,000 mg", ok: false, harm: 25, pit: "rx", why: "That is tenfold the 300 mg dose." },
          { t: "Antacid and review tomorrow", ok: false, harm: 25, pit: "acs", why: "Ongoing chest pain may be an MI." },
          { t: "Nitrate with BP 80/50", ok: false, harm: 20, pit: "rx", why: "Nitrate with low BP causes dangerous hypotension." }
        ] },
      { type: "choose", tag: "Treatment", multi: true, q: "Stable angina treatment — select all.", sec: "glance",
        teach: "Attacks: sublingual nitrate, repeat at 5 min; emergency if not gone 5 min after second dose. Prevent attacks: beta-blocker (bisoprolol/metoprolol) or CCB (amlodipine). Prevent MI: aspirin 75 mg + high-dose atorvastatin (NEML 10 mg tablets); ACEi if diabetes. Check Hb and thyroid.",
        options: [
          { t: "Aspirin 75 mg and high-dose atorvastatin for every confirmed patient", ok: true, why: "Prevents heart attacks, not just symptoms.", ref: "angina-adult chapter" },
          { t: "Bisoprolol or amlodipine first line, combined if needed", ok: true, why: "These drugs prevent angina attacks.", ref: "NICE" },
          { t: "Sublingual nitrate with clear instructions to call for help if pain persists after two doses", ok: true, why: "Persistent pain may be MI.", ref: "NICE; angina-adult chapter" },
          { t: "Nitrates only", ok: false, harm: 15, pit: "rx", why: "Treats symptoms but not MI risk." }
        ] },
      { type: "choose", tag: "Nitrate safety", q: "A patient on sildenafil needs nitrates for angina.", sec: "scenarios",
        teach: "No nitrates within 24 h of sildenafil (48 h for tadalafil); warn the patient.",
        options: [
          { t: "Warn: no nitrates within 24 hours of sildenafil (48 hours of tadalafil)", ok: true, why: "The combination causes severe hypotension.", ref: "angina-adult chapter" },
          { t: "No need to ask about sildenafil", ok: false, harm: 20, pit: "rx", why: "Not asking caused the collapse." },
          { t: "Nitrates are safe with any drug", ok: false, harm: 20, pit: "rx", why: "PDE-5 inhibitors interact dangerously." },
          { t: "Stop all angina treatment", ok: false, harm: 10, why: "Other angina drugs remain safe." }
        ] },
      { type: "choose", tag: "Stents", q: "A stable patient asks for a stent 'to be safe'.", sec: "pearls",
        teach: "Routine stenting in stable patients: no fewer deaths or MIs (ISCHEMIA) — medical therapy first; revascularise for symptoms despite two drugs or high risk. Refer: symptoms despite two drugs, high-risk test, heart failure.",
        options: [
          { t: "Optimal medical therapy first; refer for angiography if symptoms persist on two drugs, high-risk testing or heart failure", ok: true, why: "Stenting stable patients doesn't reduce deaths or MIs.", ref: "ISCHEMIA; angina-adult chapter" },
          { t: "Stent everyone with angina", ok: false, harm: 10, pit: "rx", why: "No mortality benefit in stable disease." },
          { t: "Never refer for angiography", ok: false, harm: 15, pit: "acs", why: "Refractory or high-risk patients benefit." },
          { t: "Stop medicines after a stent", ok: false, harm: 20, pit: "rx", why: "Secondary prevention remains essential." }
        ] }
    ],
    debrief: `<ul><li><b>New, rest or worsening pain = ACS</b>; a normal resting ECG doesn't exclude angina.</li>
      <li>BHU: aspirin 300 mg chewed, nitrate if BP adequate, urgent referral.</li>
      <li><b>Aspirin 75 mg + high-dose atorvastatin</b> for all; bisoprolol or amlodipine; no nitrate within 24 h of sildenafil.</li>
      <li>Medical therapy first; angiography if refractory or high risk.</li></ul>`
  });

  /* ===================== 4. Endocarditis ===================== */
  add({
    id: "hod-endocarditis-rhd-3-cultures-echo-no-anticoag", chapter: "endocarditis-adult", chapterTitle: "Infective Endocarditis",
    title: "Antibiotics before cultures", teaser: "Young adults with rheumatic heart disease and fever are given oral antibiotics at BHUs for 'fever' and arrive months later with culture-negative endocarditis. A patient with an embolic stroke was anticoagulated and bled; a livestock worker's brucella endocarditis was missed; and surgical referral comes only after heart failure is irreversible.", specialty: "Cardiology / Infectious diseases / Leadership", hue: 20, level: 3, diff: 5, band: 7,
    badge: "Three Cultures First", diagnosis: "Infective endocarditis failures",
    patient: "A rheumatic heart disease service", setting: "Regional referral hospital",
    vitals: { "Culture-negative IE": "common", "Oral antibiotics for fever": "routine", "Anticoagulated after embolic stroke": "1 bleed", "Brucella missed": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Untreated endocarditis is fatal; partial treatment hides it." },
    objectives: [
      { t: "Suspect", stages: [3] },
      { t: "Cultures and echo", stages: [4, 5] },
      { t: "Complications and surgery", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "culture", t: "Antibiotics before cultures or short oral courses." },
      { id: "comp", t: "Anticoagulating after embolus or late surgical referral." }
    ],
    intro: "<p><b>Culture-negative endocarditis</b> after oral antibiotics for 'fever' in RHD patients.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Typical path", a: "<b>RHD, fever for weeks; oral amoxicillin twice; no cultures; arrived in heart failure.</b>", k: "key", min: 1, why: "Short oral courses partially treat and hide IE.", sec: "pearls" },
        { t: "The livestock worker", a: "<b>Culture-negative IE; brucella serology never sent.</b>", k: "key", min: 1, why: "Think brucella in livestock workers.", sec: "glance" }
      ] },
      { type: "exam", q: "Ward check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Cultures taken", a: "<b>One set, after antibiotics, in most cases.</b>", k: "key", min: 1, why: "At least 2–3 sets from separate sites before antibiotics.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Echo and surgery access", tier: 1, tat: 60, a: "<b>Echo at JDWNRH and RRHs; cardiac surgery abroad.</b>", k: "key", why: "Early referral decisions matter.", sec: "glance" }
      ] },
      { type: "choose", tag: "Suspect", q: "When to suspect IE?", sec: "glance",
        teach: "Fever with no clear source, especially with a murmur, known valve disease, prosthetic valve, or embolic events (stroke, cold limb, haematuria). Treating RHD fever as 'just rheumatic' misses IE.",
        options: [
          { t: "Any unexplained fever with a murmur, valve disease, prosthetic valve or embolic events", ok: true, why: "Rheumatic valves are Bhutan's main background for IE.", ref: "ESC 2023; endocarditis-adult chapter" },
          { t: "RHD fever is just rheumatic activity", ok: false, harm: 20, pit: "culture", why: "Blaming rheumatic activity misses endocarditis." },
          { t: "Only with a prosthetic valve", ok: false, harm: 15, pit: "culture", why: "Native rheumatic valves are commoner." },
          { t: "Treat with oral amoxicillin first", ok: false, harm: 20, pit: "culture", why: "Partial treatment hides IE." }
        ] },
      { type: "choose", tag: "Cultures", q: "Stable patient with suspected IE.", sec: "glance",
        teach: "At least 2, ideally 3 sets of blood cultures from separate sites before antibiotics. Already started at BHU: still take 3 sets now; consider brucella/Q fever serology.",
        options: [
          { t: "Three blood culture sets from separate sites before antibiotics", ok: true, why: "Prevents culture-negative IE and guides weeks of treatment.", ref: "endocarditis-adult chapter" },
          { t: "Antibiotics now, cultures tomorrow", ok: false, harm: 20, pit: "culture", why: "Culture-negative IE and wrong treatment." },
          { t: "One culture set is enough", ok: false, harm: 10, pit: "culture", why: "Multiple sets raise yield." },
          { t: "No cultures — echo alone", ok: false, harm: 15, pit: "culture", why: "The organism decides treatment." }
        ] },
      { type: "choose", tag: "Echo", multi: true, q: "Imaging and culture-negative cases — select all.", sec: "glance",
        teach: "Transthoracic echo first; TOE if negative but high suspicion or prosthetic valve. Culture-negative with vegetation: serology for brucella, Coxiella, Bartonella; specialist regimen. Weeks of IV antibiotics (native 4–6, prosthetic ≥6).",
        options: [
          { t: "Transthoracic echo first; transoesophageal if negative with high suspicion or a prosthetic valve", ok: true, why: "Finds vegetations and complications.", ref: "endocarditis-adult chapter" },
          { t: "Culture-negative: brucella, Coxiella and Bartonella serology", ok: true, why: "Brucella is a real cause in livestock workers.", ref: "endocarditis-adult chapter" },
          { t: "IV antibiotics for 4–6 weeks (native) or 6+ (prosthetic)", ok: true, why: "Short antibiotic courses relapse.", ref: "endocarditis-adult chapter" },
          { t: "Two weeks of oral antibiotics", ok: false, harm: 20, pit: "culture", why: "Partial treatment and relapse." }
        ] },
      { type: "choose", tag: "Stroke", q: "IE with an embolic stroke on presentation.", sec: "scenarios",
        teach: "No anticoagulation; CT; delay surgery about a month after major stroke. Anticoagulating after a cerebral embolus: brain haemorrhage.",
        options: [
          { t: "No anticoagulation; CT and specialist discussion about surgical timing", ok: true, why: "Anticoagulation causes brain haemorrhage.", ref: "endocarditis-adult chapter" },
          { t: "Start heparin for the stroke", ok: false, harm: 25, pit: "comp", why: "Heparin caused the brain bleed." },
          { t: "Thrombolysis", ok: false, harm: 25, pit: "comp", why: "Thrombolysis causes catastrophic bleeding." },
          { t: "Stop antibiotics", ok: false, harm: 20, why: "The infection must be treated." }
        ] },
      { type: "choose", tag: "Surgery", q: "When to refer for surgery?", sec: "glance",
        teach: "Refer for surgery if heart failure, uncontrolled infection or large vegetation. New heart block: aortic root abscess — urgent echo and surgical referral. Fever persists after a week: abscess, emboli, line infection, drug fever. Late referral: irreversible heart failure.",
        options: [
          { t: "Early referral for heart failure, uncontrolled infection, large vegetations or new heart block (root abscess)", ok: true, why: "Late referral causes irreversible heart failure.", ref: "endocarditis-adult chapter" },
          { t: "Only after heart failure is severe", ok: false, harm: 20, pit: "comp", why: "Waiting for severe failure is too late." },
          { t: "Ignore new heart block", ok: false, harm: 20, pit: "comp", why: "Signals aortic root abscess." },
          { t: "Never refer abroad", ok: false, harm: 15, pit: "comp", why: "Surgery saves lives when criteria are met." }
        ] }
    ],
    debrief: `<ul><li>Unexplained fever + murmur/valve disease/emboli → suspect IE (rheumatic valves in Bhutan).</li>
      <li><b>Three culture sets before antibiotics</b>; TTE then TOE.</li>
      <li>Culture-negative → brucella, Coxiella, Bartonella; IV 4–6 weeks (≥6 prosthetic).</li>
      <li>No anticoagulation after embolic stroke; early surgical referral (heart failure, uncontrolled infection, big vegetation, heart block).</li></ul>`
  });

  /* ===================== 5. Lipids ===================== */
  add({
    id: "hod-lipids-pen-risk-atorva-80-after-mi-myalgia", chapter: "lipids-adult", chapterTitle: "Dyslipidaemia & Cardiovascular Risk — Adults",
    title: "One tablet after a heart attack", teaser: "Your NCD programme gives atorvastatin 10 mg — one tablet — to patients after MI and stroke, no statin to diabetics over 40, ignores WHO risk charts at BHUs, and stops statins for any muscle ache. A patient with ALT twice normal had his statin stopped and later had a second MI.", specialty: "NCD / Cardiology / Leadership", hue: 40, level: 3, diff: 5, band: 7,
    badge: "High-Intensity After MI", diagnosis: "Statin prescribing failures",
    patient: "An NCD programme's lipid care", setting: "District hospital and BHUs",
    vitals: { "Atorvastatin after MI": "10 mg", "Diabetics 40+ on statin": "30%", "Risk charts used": "rarely", "Stopped for aches": "common" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Under-dosed statins leave heart attacks and strokes unprevented." },
    objectives: [
      { t: "Who and how much", stages: [3, 4] },
      { t: "Side effects", stages: [5, 6] },
      { t: "Lifestyle", stages: [7] }
    ],
    pitfalls: [
      { id: "dose", t: "Low-intensity statin after MI or missed groups." },
      { id: "stop", t: "Stopping for mild side effects." }
    ],
    intro: "<p><b>Statin under-dosing</b> after MI and stroke, and stopping for every ache.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The second MI", a: "<b>Atorvastatin 10 mg after first MI; stopped when ALT was twice normal.</b>", k: "key", min: 1, why: "High intensity after MI; ALT under 3× normal — continue.", sec: "scenarios" },
        { t: "Diabetes clinic", a: "<b>Most diabetics over 40 not on a statin.</b>", k: "key", min: 1, why: "Diabetes 40+: atorvastatin 20–40 mg.", sec: "glance" }
      ] },
      { type: "exam", q: "BHU check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Risk assessment", a: "<b>WHO/ISH charts available but unused.</b>", k: "key", min: 1, why: "PEN uses risk charts to decide primary prevention.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Supply", tier: 1, tat: 60, a: "<b>Atorvastatin 10 mg tablets only; no rosuvastatin or ezetimibe.</b>", k: "key", why: "80 mg = eight tablets.", sec: "glance" }
      ] },
      { type: "choose", tag: "Secondary", q: "Statin after MI, stroke or PAD?", sec: "glance",
        teach: "Atorvastatin 80 mg (40 mg if frail) for all after MI, stroke, PAD. Low-dose after MI: less protection.",
        options: [
          { t: "Atorvastatin 80 mg (eight 10 mg tablets; 40 mg if frail)", ok: true, why: "High intensity gives the most protection.", ref: "lipids-adult chapter" },
          { t: "Atorvastatin 10 mg", ok: false, harm: 15, pit: "dose", why: "Less protection than high intensity." },
          { t: "Atorvastatin 800 mg", ok: false, harm: 25, pit: "dose", why: "That is tenfold the 80 mg dose." },
          { t: "Statin only if cholesterol is high", ok: false, harm: 15, pit: "dose", why: "All patients after MI benefit." }
        ] },
      { type: "choose", tag: "Primary", multi: true, q: "Primary prevention — select all.", sec: "glance",
        teach: "Diabetes 40+: atorvastatin 20–40 mg. WHO risk over 30%: 40 mg; 20–30%: 10–20 mg (Bhutan PEN). WHO/ISH South-East Asia charts at BHU level.",
        options: [
          { t: "Diabetes aged 40+: atorvastatin 20–40 mg", ok: true, why: "High cardiovascular risk.", ref: "Bhutan PEN 2024" },
          { t: "WHO risk over 30%: atorvastatin 40 mg; 20–30%: 10–20 mg", ok: true, why: "This matches statin dose to risk.", ref: "Bhutan PEN 2024" },
          { t: "Use WHO/ISH risk charts at BHU level", ok: true, why: "Risk decides who benefits.", ref: "Bhutan PEN 2024" },
          { t: "Statins only for cholesterol over 300", ok: false, harm: 15, pit: "dose", why: "Total risk decides, not cholesterol alone." }
        ] },
      { type: "choose", tag: "Myalgia", q: "Muscle aches on a statin.", sec: "scenarios",
        teach: "Check CK; pause, rechallenge lower dose or alternate days. Stopping for mild myalgia without assessment: lost benefit.",
        options: [
          { t: "Check CK, pause, then rechallenge at a lower dose or alternate days", ok: true, why: "Most patients tolerate a rechallenge.", ref: "lipids-adult chapter" },
          { t: "Stop permanently", ok: false, harm: 15, pit: "stop", why: "Lost cardiovascular benefit." },
          { t: "Ignore and double the dose", ok: false, harm: 15, pit: "stop", why: "Assess with a CK check first." },
          { t: "Switch to rosuvastatin from NEML", ok: false, harm: 5, why: "Rosuvastatin is not on the NEML." }
        ] },
      { type: "choose", tag: "ALT", q: "ALT 1.8 times normal on a statin.", sec: "scenarios",
        teach: "ALT up under 3× normal: continue; recheck.",
        options: [
          { t: "Continue the statin and recheck", ok: true, why: "Mild ALT rises under 3× normal are not a reason to stop.", ref: "lipids-adult chapter" },
          { t: "Stop the statin", ok: false, harm: 20, pit: "stop", why: "This led to the second MI." },
          { t: "Liver biopsy", ok: false, harm: 10, why: "A liver biopsy is not indicated." },
          { t: "Halve the dose permanently", ok: false, harm: 10, pit: "stop", why: "Continue the full dose and recheck." }
        ] },
      { type: "choose", tag: "Lifestyle", q: "Lifestyle advice?", sec: "glance",
        teach: "No smoking, less salt and fat, activity, alcohol limits. High-fat, high-salt diets (butter tea, pork fat) and obesity common.",
        options: [
          { t: "Stop smoking, less salt and fat (butter tea, pork fat), more activity and alcohol limits — alongside the statin", ok: true, why: "Lifestyle and statins work together.", ref: "lipids-adult chapter" },
          { t: "Lifestyle instead of a statin after MI", ok: false, harm: 15, pit: "dose", why: "After MI both lifestyle and statin are needed." },
          { t: "Fat-free diet only", ok: false, harm: 5, why: "Unrealistic; balanced change is better." },
          { t: "No advice needed on a statin", ok: false, harm: 10, why: "Smoking and diet still matter." }
        ] }
    ],
    debrief: `<ul><li>After MI/stroke/PAD: <b>atorvastatin 80 mg</b> (eight 10 mg tablets; 40 mg if frail).</li>
      <li>Diabetes 40+: 20–40 mg; WHO risk >30%: 40 mg; 20–30%: 10–20 mg (PEN charts).</li>
      <li>Myalgia: CK, pause, rechallenge; ALT <3× normal: continue.</li>
      <li>No smoking, less salt and fat, activity, alcohol limits.</li></ul>`
  });
})();
