/* Clinical Quest cases, set 403 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — emergency department
   systems (batch 2, set 3). A stroke pathway that gives aspirin before CT and the MI dose of tenecteplase, an ACS
   pathway with door-to-ECG of 40 minutes and one-tablet atorvastatin, an organophosphate ward titrating atropine to
   the pupils, a snakebite service doing skin tests and tourniquets, and a blood bank after a wrong-patient
   transfusion. Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Stroke pathway ===================== */
  add({
    id: "hod-stroke-pathway-ct-first-tnk-025", chapter: "stroke-adult", chapterTitle: "Stroke & TIA — Adults",
    title: "Aspirin before the scan", teaser: "Your district hospital now stocks tenecteplase. In its first three months of stroke care, aspirin was given before CT twice (one was a haemorrhage), a 70 kg man received the MI dose of tenecteplase and bled, BP was pushed down in ischaemic strokes, and patients were fed before a swallow screen. Door-to-needle time averages 95 minutes.", specialty: "Neurology / Emergency / Leadership", hue: 210, level: 3, diff: 5, band: 7,
    badge: "Phone Ahead, Save Brain", diagnosis: "Acute stroke pathway failures",
    patient: "A district hospital's acute stroke pathway", setting: "District hospital with CT",
    vitals: { "Aspirin before CT": "2", "MI-dose TNK": "1 bleed", "Door-to-needle": "95 min", "Fed before swallow screen": "common" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "About two million brain cells die every minute of a major stroke." },
    objectives: [
      { t: "First minutes", stages: [3, 4] },
      { t: "Thrombolysis safely", stages: [5] },
      { t: "Ward care and prevention", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "noct", t: "Antithrombotic before CT." },
      { id: "tnk", t: "Wrong tenecteplase dose or aggressive BP lowering." }
    ],
    intro: "<p><b>A new stroke pathway</b>: aspirin before CT, the MI dose of tenecteplase, slow door-to-needle.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The two aspirin-before-CT cases", a: "<b>Given aspirin in triage for 'stroke'; one CT showed an intracerebral haemorrhage.</b>", k: "key", min: 1, why: "Aspirin before CT worsens an unrecognised haemorrhage.", sec: "pearls" },
        { t: "The tenecteplase bleed", a: "<b>70 kg man given 40 mg tenecteplase from the MI weight-band chart.</b>", k: "key", min: 1, why: "The MI dose doubles the bleeding risk in stroke.", sec: "pearls" }
      ] },
      { type: "exam", q: "Walk the pathway.", hint: "Each step takes about 1 minute.", items: [
        { t: "Where does time go?", a: "<b>No pre-alert from ambulances; glucose checked late; CT booked like a routine scan.</b>", k: "key", min: 1, why: "Phoning ahead saves minutes on arrival, and minutes are brain.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Timings and outcomes", tier: 1, tat: 60, a: "<b>Door-to-CT 50 min; door-to-needle 95 min; 3 aspiration pneumonias.</b>", k: "key", why: "Shows where to cut delay and harm.", sec: "glance" }
      ] },
      { type: "choose", tag: "First minutes", q: "First-minutes protocol at the door?", sec: "glance",
        teach: "BE-FAST; time last seen normal. ABC, GCS, pupils, glucose (treat if under 50 mg/dL with 25% dextrose), head up 30°, IV saline, O₂ only if SpO₂ ≤94%, nil by mouth until swallow screened. Phone ahead.",
        options: [
          { t: "Pre-alert, glucose first, note time last seen normal, head up 30°, IV saline, O₂ only if SpO₂ ≤94%, nil by mouth, straight to CT", ok: true, why: "Hypoglycaemia is the commonest treatable mimic, and minutes saved are brain saved.", ref: "Bhutan Stroke Protocol v2.0 (2023)" },
          { t: "Onset time = when the patient was found", ok: false, harm: 15, why: "Onset is the time last seen normal." },
          { t: "High-flow oxygen for all", ok: false, harm: 10, why: "Oxygen only if SpO₂ is 94% or less." },
          { t: "Give water with tablets before the scan", ok: false, harm: 15, why: "Swallow screen before the first sip." }
        ] },
      { type: "choose", tag: "CT first", q: "Rule for aspirin in suspected stroke?", sec: "glance",
        teach: "No CT, no antithrombotic. CT separates infarct from haemorrhage; nothing else can.",
        options: [
          { t: "No antithrombotic until CT has excluded haemorrhage", ok: true, why: "Only CT separates infarct from haemorrhage.", ref: "stroke-adult chapter" },
          { t: "Aspirin in triage to save time", ok: false, harm: 25, pit: "noct", why: "This worsened the haemorrhage." },
          { t: "Clinical scores can exclude haemorrhage", ok: false, harm: 20, pit: "noct", why: "Nothing but imaging can tell them apart." },
          { t: "Aspirin and clopidogrel before CT", ok: false, harm: 25, pit: "noct", why: "Double antiplatelet before CT is even more dangerous." }
        ] },
      { type: "choose", tag: "Tenecteplase", q: "Ischaemic stroke at 2 hours, 70 kg, no contraindication. Dose?", sec: "glance",
        teach: "Tenecteplase 0.25 mg/kg (max 25 mg) single bolus — 70 × 0.25 = 17.5 mg. BP under 185/110 first. The MI dose doubles bleeding risk.",
        options: [
          { t: "17.5 mg (0.25 mg/kg × 70 kg, max 25 mg) as a single bolus, BP under 185/110 first", ok: true, why: "This is the stroke dose; the MI dose doubles bleeding.", ref: "stroke-adult chapter; AcT/EXTEND-IA TNK" },
          { t: "40 mg from the MI weight-band chart", ok: false, harm: 25, pit: "tnk", why: "This is the MI dose that caused the bleed." },
          { t: "175 mg", ok: false, harm: 25, pit: "tnk", why: "Tenfold the correct stroke dose." },
          { t: "Lyse with BP 200/120 untreated", ok: false, harm: 20, pit: "tnk", why: "BP must be under 185/110 before lysis." }
        ] },
      { type: "choose", tag: "BP and swallow", multi: true, q: "Ward rules — select all.", sec: "pearls",
        teach: "Ischaemic stroke not lysed: lower BP only if over 220/120 (protocol 220/110). Haemorrhage: SBP 140–160 smoothly, avoid under 110. Swallow screen before the first sip; NG if unsafe.",
        options: [
          { t: "Non-lysed ischaemic stroke: lower BP only if over 220/110–120", ok: true, why: "Aggressive lowering kills the penumbra.", ref: "Bhutan Stroke Protocol; stroke-adult chapter" },
          { t: "Intracerebral haemorrhage: lower SBP smoothly to 140–160, avoiding under 110", ok: true, why: "Smooth lowering limits haematoma growth without ischaemia.", ref: "stroke-adult chapter" },
          { t: "Swallow screen before any food, fluid or tablet; NG if unsafe", ok: true, why: "Prevents aspiration pneumonia.", ref: "stroke-adult chapter (pearls)" },
          { t: "Bring every ischaemic stroke BP to 120/80 on day 1", ok: false, harm: 20, pit: "tnk", why: "Dropping BP to 120/80 on day 1 kills the penumbra." }
        ] },
      { type: "choose", tag: "Prevent", q: "TIA and secondary prevention standard?", sec: "glance",
        teach: "TIA/minor stroke: aspirin + clopidogrel for 21 days, then one antiplatelet; specialist review within 24 h — highest risk in the next 48 hours. Prevention: BP under 130/80, high-intensity statin, antiplatelet (or apixaban if AF), stop smoking and alcohol.",
        options: [
          { t: "TIA: aspirin + clopidogrel for 21 days then one, review within 24 h; then BP under 130/80, high-intensity statin, apixaban if AF", ok: true, why: "Stroke risk is highest in the 48 hours after a TIA.", ref: "POINT/CHANCE; stroke-adult chapter" },
          { t: "TIA has resolved, so no treatment", ok: false, harm: 20, why: "A TIA is a warning, not a relief." },
          { t: "Aspirin instead of anticoagulation for AF", ok: false, harm: 15, why: "Aspirin gives little protection in AF." },
          { t: "Dual antiplatelets for life", ok: false, harm: 15, why: "21 days, then one antiplatelet." }
        ] }
    ],
    debrief: `<ul><li>Pre-alert; <b>glucose first</b>; time last seen normal; head up 30°; O₂ only if ≤94%; nil by mouth.</li>
      <li><b>No CT, no antithrombotic.</b></li>
      <li>Tenecteplase <b>0.25 mg/kg, max 25 mg</b> (70 kg = 17.5 mg) — not the MI dose; BP <185/110 first.</li>
      <li>Non-lysed: lower BP only if >220/110–120; ICH SBP 140–160; swallow screen first. TIA: DAPT 21 days, review in 24 h.</li></ul>`
  });

  /* ===================== 2. ACS pathway ===================== */
  add({
    id: "hod-acs-pathway-door-ecg-10-v4r-atorva-8tabs", chapter: "acs-adult", chapterTitle: "Acute Coronary Syndromes — Adults",
    title: "Waiting for the troponin", teaser: "Your ED audit of chest pain: median door-to-ECG 40 minutes, a STEMI kept waiting for troponin before tenecteplase, an inferior STEMI given nitrate who collapsed with BP 60, oxygen for everyone, and discharges on atorvastatin 10 mg — one tablet. A 62-year-old with sweating and normal first troponin was sent home and returned in cardiac arrest.", specialty: "Cardiology / Emergency / Leadership", hue: 0, level: 3, diff: 5, band: 7,
    badge: "Door-to-ECG Ten Minutes", diagnosis: "Chest pain and ACS pathway failures",
    patient: "An ED's chest pain pathway", setting: "Regional referral hospital ED",
    vitals: { "Door-to-ECG": "40 min", "STEMI waited for troponin": "1", "Nitrate in RV infarct": "1 collapse", "Atorvastatin at discharge": "10 mg" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Heart muscle dies by the minute while the pathway waits." },
    objectives: [
      { t: "The first 10 minutes", stages: [3, 4] },
      { t: "Reperfusion", stages: [5, 6] },
      { t: "Discharge", stages: [7] }
    ],
    pitfalls: [
      { id: "wait", t: "Waiting for troponin or a single negative troponin." },
      { id: "nitrate", t: "Nitrates in RV infarction." }
    ],
    intro: "<p><b>A chest pain pathway</b> with slow ECGs, troponin waits and one-tablet statins.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The STEMI that waited", a: "<b>Clear inferior STEMI on ECG; lysis delayed 2 hours for troponin.</b>", k: "key", min: 1, why: "In STEMI the ECG decides; muscle dies while you wait.", sec: "pearls" },
        { t: "The collapse after nitrate", a: "<b>Inferior STEMI, clear lungs; sublingual GTN; BP fell to 60; no right-sided leads.</b>", k: "key", min: 1, why: "RV infarction makes nitrates dangerous; record V4R first.", sec: "scenarios" }
      ] },
      { type: "exam", q: "Watch triage.", hint: "Each step takes about 1 minute.", items: [
        { t: "Chest pain arrivals", a: "<b>Queue for registration before ECG; oxygen masks on everyone.</b>", k: "key", min: 1, why: "ECG within 10 minutes; oxygen only if SpO₂ is under 90%.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Door-to-ECG and door-to-needle", tier: 1, tat: 60, a: "<b>Door-to-ECG median 40 min; door-to-needle 110 min.</b>", k: "key", why: "Targets are under 10 and under 30 minutes.", sec: "pearls" }
      ] },
      { type: "choose", tag: "10 minutes", q: "What happens in the first 10 minutes?", sec: "glance",
        teach: "12-lead ECG within 10 minutes. Monitor, IV access, troponin. Oxygen only if SpO₂ under 90%. Aspirin 300 mg chewed + atorvastatin 80 mg. Nitrate if SBP over 90; morphine with metoclopramide only if pain persists. Put door-to-ECG under 10 and door-to-needle under 30 on the wall.",
        options: [
          { t: "ECG within 10 minutes of arrival before registration, then aspirin 300 mg chewed and atorvastatin 80 mg; oxygen only if SpO₂ under 90%", ok: true, why: "The ECG decides reperfusion, and routine oxygen gives no benefit.", ref: "STG 2024 §2.1; ESC 2023" },
          { t: "Registration first, ECG within the hour", ok: false, harm: 20, pit: "wait", why: "This is the 40-minute delay." },
          { t: "Oxygen for every chest pain", ok: false, harm: 10, why: "No benefit and possible harm if SpO₂ is normal." },
          { t: "Aspirin 3000 mg", ok: false, harm: 25, why: "That is tenfold the 300 mg aspirin dose." }
        ] },
      { type: "choose", tag: "STEMI", q: "STEMI on ECG, 3 hours of pain, PCI not reachable within 120 minutes.", sec: "glance",
        teach: "Primary PCI if within 120 min; otherwise tenecteplase within 10 min of diagnosis (symptoms under 12 h), then transfer. Do not wait for troponin. A lysed patient still needs angiography. Check for aortic dissection before lysis.",
        options: [
          { t: "Tenecteplase within 10 minutes of diagnosis without waiting for troponin, then transfer for angiography", ok: true, why: "The ECG decides in STEMI; lysis then angiography.", ref: "ESC 2023; acs-adult chapter" },
          { t: "Wait for troponin first", ok: false, harm: 25, pit: "wait", why: "Muscle dies while you wait." },
          { t: "Lyse without checking pulses or BP in both arms", ok: false, harm: 15, why: "Thrombolysing an aortic dissection is often fatal." },
          { t: "Lysis means no angiography is needed", ok: false, harm: 15, why: "The culprit plaque remains; angiography is still needed." }
        ] },
      { type: "choose", tag: "Inferior", multi: true, q: "Inferior STEMI and RV infarction rules — select all.", sec: "scenarios",
        teach: "Inferior STEMI → right-sided leads before nitrates (V4R). Hypotension with clear lungs: suspect RV infarction — IV fluid boluses 250–500 mL; stop nitrates, diuretics and morphine; treat bradycardia; reperfuse. Ask about PDE-5 inhibitors.",
        options: [
          { t: "Record V4R before any nitrate in inferior STEMI", ok: true, why: "It takes a minute and prevents a dangerous fall in BP.", ref: "acs-adult chapter (pearls)" },
          { t: "RV infarction with hypotension: IV fluid boluses of 250–500 mL, no nitrates, diuretics or morphine", ok: true, why: "The RV needs filling pressure.", ref: "acs-adult chapter" },
          { t: "Ask about sildenafil before nitrates", ok: true, why: "PDE-5 inhibitors plus nitrates cause profound hypotension.", ref: "acs-adult chapter" },
          { t: "Furosemide for the hypotension", ok: false, harm: 20, pit: "nitrate", why: "Diuretics worsen RV infarction shock." }
        ] },
      { type: "choose", tag: "Rule out", q: "A sweating 62-year-old with chest pain has a normal first troponin.", sec: "pearls",
        teach: "Sweating with chest pain is MI until proven otherwise. A normal troponin at presentation does not send someone home — serial testing rules MI out.",
        options: [
          { t: "Keep him for serial high-sensitivity troponin and repeat ECGs", ok: true, why: "A single normal troponin does not rule out MI.", ref: "acs-adult chapter (pearls)" },
          { t: "Discharge — the troponin is normal", ok: false, harm: 25, pit: "wait", why: "This led to the cardiac arrest." },
          { t: "Discharge with antacids", ok: false, harm: 20, pit: "wait", why: "Sweating with chest pain is MI until proven otherwise." },
          { t: "Review in OPD next week", ok: false, harm: 20, pit: "wait", why: "MI must be excluded now, not next week." }
        ] },
      { type: "choose", tag: "Discharge", q: "Discharge prescription after MI?", sec: "pearls",
        teach: "Lifelong aspirin, high-intensity statin, beta-blocker (essential if LVEF ≤40%), ACE inhibitor, no smoking, rehabilitation; second antiplatelet for 12 months. NEML atorvastatin is 10 mg only — 80 mg = eight tablets, explain clearly. Echo before discharge.",
        options: [
          { t: "Atorvastatin 80 mg as eight 10 mg tablets, aspirin plus clopidogrel for 12 months, beta-blocker, ACE inhibitor, echo and rehabilitation", ok: true, why: "One 10 mg tablet undertreats LDL and leads to recurrent events.", ref: "NEML 2025; acs-adult chapter" },
          { t: "Atorvastatin 10 mg — one tablet", ok: false, harm: 15, why: "Undertreated LDL; recurrent events." },
          { t: "Stop clopidogrel at 1 month", ok: false, harm: 20, why: "Dual antiplatelets for 12 months; early stopping risks stent thrombosis." },
          { t: "No echo before discharge", ok: false, harm: 10, why: "LVEF changes the drug list." }
        ] }
    ],
    debrief: `<ul><li><b>ECG within 10 min</b>; door-to-needle <30; aspirin 300 mg chewed + atorvastatin 80 mg; O₂ only if <90%.</li>
      <li>STEMI: the ECG decides — <b>don't wait for troponin</b>; TNK if PCI >120 min, then angiography; exclude dissection.</li>
      <li>Inferior STEMI: <b>V4R before nitrates</b>; RV infarct → fluids, no nitrate/diuretic/morphine.</li>
      <li>One normal troponin rules nothing out. Discharge: atorvastatin 80 mg = <b>eight 10 mg tablets</b>, DAPT 12 months, echo.</li></ul>`
  });

  /* ===================== 3. Organophosphate ward ===================== */
  add({
    id: "hod-op-poisoning-atropine-doubling-72h-stock", chapter: "pesticide-poisoning", chapterTitle: "Pesticide and rat-poison poisoning",
    title: "Atropine stopped at the pupils", teaser: "Your hospital lost two organophosphate patients this season. In one, atropine was stopped once the pupils dilated while the chest was still wet; the other was discharged at 24 hours and arrested at home with neck weakness. The pharmacy ran out of atropine twice, a paraquat patient was given high-flow oxygen, and no patient saw the mental health team.", specialty: "Toxicology / Emergency / Leadership", hue: 100, level: 3, diff: 5, band: 7,
    badge: "Dry Chest, Not Small Pupils", diagnosis: "Pesticide poisoning service failures",
    patient: "A hospital's pesticide-poisoning care", setting: "District hospital",
    vitals: { Deaths: "2", "Atropine stock-outs": "2", "Discharged at 24 h": "common", "Mental health review": "none" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Under-atropinisation and early discharge kill organophosphate patients." },
    objectives: [
      { t: "Atropine to target", stages: [3, 4] },
      { t: "Watch for late weakness", stages: [5] },
      { t: "Other poisons and the person", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "pupil", t: "Too little atropine, or pupils as the end-point." },
      { id: "early", t: "Early discharge or no mental health review." }
    ],
    intro: "<p><b>Two organophosphate deaths</b>: atropine stopped at the pupils, discharge at 24 hours.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The first death", a: "<b>Atropine 1 mg every 30 minutes; stopped when pupils dilated; chest still wet; died of bronchorrhoea.</b>", k: "key", min: 1, why: "Titrate to a dry chest, doubling every 5 minutes.", sec: "pearls" },
        { t: "The second death", a: "<b>Discharged at 24 hours; next day could not lift his head; respiratory arrest at home.</b>", k: "key", min: 1, why: "The intermediate syndrome comes at 1–3 days; observe at least 72 h.", sec: "pearls" }
      ] },
      { type: "exam", q: "Check the ward and pharmacy.", hint: "Each step takes about 1 minute.", items: [
        { t: "Atropine stock and charts", a: "<b>Forty 0.6 mg ampoules in stock; no atropine chart with targets.</b>", k: "key", min: 1, why: "A severe case can use hundreds of milligrams.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Poisonings by agent this year", tier: 1, tat: 60, a: "<b>Organophosphate 60%, phosphide 'grain tablets' 15%, paraquat 10%, rat poison 15%; most intentional.</b>", k: "key", why: "Shows what to stock and plan for.", sec: "glance" }
      ] },
      { type: "choose", tag: "Atropine", q: "Atropine regimen for a wet, bradycardic OP patient?", sec: "glance",
        teach: "Atropine 2–5 mg IV, repeat every 5 min doubling, until the chest is dry — titrate to secretions, HR and BP, not pupils. Add pralidoxime for OP weakness.",
        options: [
          { t: "2–5 mg IV, doubling every 5 minutes until the chest is dry, heart rate and BP adequate; pralidoxime for weakness", ok: true, why: "Bronchorrhoea kills; the chest, not the pupils, is the target.", ref: "STG 2024 §1.4.3; Merck" },
          { t: "1 mg every 30 minutes until pupils dilate", ok: false, harm: 25, pit: "pupil", why: "This regimen killed the first patient." },
          { t: "Stop atropine once pupils are normal", ok: false, harm: 20, pit: "pupil", why: "Pupils are an unreliable end-point." },
          { t: "Atropine 0.2 mg once", ok: false, harm: 20, pit: "pupil", why: "Far too little; doses double to target." }
        ] },
      { type: "choose", tag: "Stock", multi: true, q: "System fixes for atropine — select all.", sec: "glance",
        teach: "Large atropine stocks are needed — a severe case can use hundreds of milligrams. Atropine, pralidoxime, vitamin K and activated charcoal are on the NEML.",
        options: [
          { t: "Stock enough atropine for severe cases (hundreds of milligrams), with an emergency resupply route", ok: true, why: "Stock-outs during a severe case are fatal.", ref: "pesticide-poisoning chapter" },
          { t: "A bedside atropine chart with targets: dry chest, HR over 80, SBP over 80", ok: true, why: "Clear targets prevent under-treatment.", ref: "Eddleston protocol" },
          { t: "Pralidoxime, vitamin K and charcoal on the ward", ok: true, why: "All are NEML items for these poisonings.", ref: "NEML 2025" },
          { t: "Keep only ten ampoules to limit waste", ok: false, harm: 20, pit: "pupil", why: "That is how the pharmacy ran out." }
        ] },
      { type: "choose", tag: "Late", q: "When can an OP patient go home?", sec: "pearls",
        teach: "Intermediate syndrome at 1–3 days: check neck flexion; can't lift head → intubate before respiratory arrest. Observe ≥72 h.",
        options: [
          { t: "Not before 72 hours, checking neck flexion daily and intubating early if it weakens", ok: true, why: "The intermediate syndrome appears at 1–3 days.", ref: "pesticide-poisoning chapter" },
          { t: "At 24 hours if the chest is dry", ok: false, harm: 25, pit: "early", why: "This killed the second patient." },
          { t: "When atropine stops", ok: false, harm: 20, pit: "early", why: "Late weakness can still follow." },
          { t: "Wait for respiratory arrest before intubating", ok: false, harm: 25, why: "Intubate before respiratory arrest, not after." }
        ] },
      { type: "choose", tag: "Other poisons", multi: true, q: "Paraquat, phosphide and rat poison — select all.", sec: "scenarios",
        teach: "Paraquat: no oxygen unless hypoxic (worse lung injury); charcoal; supportive; honest prognosis. Phosphide ('grain tablet') with shock: fluids, pressors, bicarbonate, ICU; prepare family. Child licked rat poison, well: INR at 48 h; vitamin K if raised.",
        options: [
          { t: "Paraquat: oxygen only if hypoxic, charcoal, supportive care and an honest prognosis", ok: true, why: "High-flow oxygen worsens paraquat lung injury.", ref: "pesticide-poisoning chapter" },
          { t: "Phosphide with shock: fluids, pressors, bicarbonate, ICU, and prepare the family", ok: true, why: "There is no antidote; mortality is high.", ref: "pesticide-poisoning chapter" },
          { t: "Rat poison (anticoagulant): INR at 48 hours, vitamin K if raised", ok: true, why: "Coagulopathy appears late.", ref: "STG §1.4.16" },
          { t: "High-flow oxygen for paraquat with SpO₂ 95%", ok: false, harm: 20, why: "Oxygen worsens paraquat lung injury." }
        ] },
      { type: "choose", tag: "The person", q: "Most poisonings were intentional. What is missing?", sec: "pearls",
        teach: "No mental health review → repeat attempt — assess all. Safe storage (locked boxes) and the national suicide-prevention programme are key.",
        options: [
          { t: "Mental health assessment for every patient before discharge, plus safe-storage advice and locked boxes with the family", ok: true, why: "Without review, repeat attempts follow.", ref: "pesticide-poisoning chapter" },
          { t: "Discharge without review once medically fit", ok: false, harm: 20, pit: "early", why: "Risk of a repeat attempt." },
          { t: "Report all patients to the police", ok: false, harm: 15, why: "Care, not punishment, prevents repeat attempts." },
          { t: "Review only those who ask for help", ok: false, harm: 15, pit: "early", why: "Every patient needs a mental health assessment." }
        ] }
    ],
    debrief: `<ul><li>Atropine <b>2–5 mg IV, doubling every 5 min</b> to a <b>dry chest</b>, HR and BP — not the pupils; pralidoxime for weakness.</li>
      <li>Stock hundreds of milligrams; bedside target chart.</li>
      <li><b>Observe ≥72 h</b>; neck flexion daily — intubate before arrest (intermediate syndrome).</li>
      <li>Paraquat: O₂ only if hypoxic; phosphide: supportive/ICU; rat poison: INR at 48 h. <b>Mental health review for all</b>.</li></ul>`
  });

  /* ===================== 4. Snakebite service ===================== */
  add({
    id: "hod-snakebite-20wbct-asv-10-no-skin-test", chapter: "snakebite-adult", chapterTitle: "Snakebite — Adults & Children",
    title: "Tourniquets and test doses", teaser: "Your hospital in the southern foothills sees many snakebites. A child arrived with a tight tourniquet and a gangrenous foot; antivenom was delayed by a skin test; children got half-doses of antivenom; a man with abdominal pain and ptosis who woke at night was sent home and died of paralysis; and heparin was given for bleeding.", specialty: "Emergency / Toxicology / Leadership", hue: 120, level: 3, diff: 5, band: 7,
    badge: "Twenty Minutes in a Glass Tube", diagnosis: "Snakebite service failures",
    patient: "A snakebite service", setting: "District hospital, southern Bhutan",
    vitals: { "Tourniquet gangrene": "1", "Skin tests": "routine", "Child half-dose ASV": "yes", "Missed krait": "1 death" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Delays and harmful first aid cost limbs and lives." },
    objectives: [
      { t: "First aid and detection", stages: [3, 4] },
      { t: "Antivenom correctly", stages: [5, 6] },
      { t: "Krait and observation", stages: [7] }
    ],
    pitfalls: [
      { id: "firstaid", t: "Harmful first aid." },
      { id: "asv", t: "Antivenom errors (skin test, child half-dose, heparin)." }
    ],
    intro: "<p><b>A snakebite service</b> with tourniquets, skin tests, half-doses for children and a missed krait bite.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The krait death", a: "<b>Woke at night with abdominal pain and drooping eyelids; no bite mark; sent home; found paralysed.</b>", k: "key", min: 1, why: "Krait bites are often painless; treat as krait bite.", sec: "scenarios" },
        { t: "Antivenom practice", a: "<b>Skin test before every dose; children given 5 vials; heparin for bleeding.</b>", k: "key", min: 1, why: "Skin tests delay and predict nothing; dose is the same for children.", sec: "pearls" }
      ] },
      { type: "exam", q: "Check ED readiness.", hint: "Each step takes about 1 minute.", items: [
        { t: "Equipment", a: "<b>No clean glass tubes for clotting tests; bag-valve mask present; antivenom 20 vials.</b>", k: "key", min: 1, why: "The 20WBCT needs a clean glass tube.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Bites by syndrome this year", tier: 1, tat: 60, a: "<b>Most dry or local; several haemotoxic (viper), a few neurotoxic (krait, cobra); some green pit viper.</b>", k: "key", why: "Shows antivenom need and observation load.", sec: "glance" }
      ] },
      { type: "choose", tag: "First aid", q: "What first aid do you teach the community and staff?", sec: "glance",
        teach: "Reassure, immobilise the limb, remove rings, go to hospital. No tourniquet, cutting, sucking or herbs.",
        options: [
          { t: "Reassure, immobilise, remove rings and go to hospital — no tourniquet, cutting, sucking or herbs", ok: true, why: "Harmful first aid causes ischaemia, infection and delay.", ref: "Bhutan Snakebite Guideline 2024" },
          { t: "Tight tourniquet above the bite", ok: false, harm: 25, pit: "firstaid", why: "This caused the gangrenous foot." },
          { t: "Cut and suck the wound", ok: false, harm: 20, pit: "firstaid", why: "Causes infection and delay." },
          { t: "Herbal paste at home first", ok: false, harm: 15, pit: "firstaid", why: "Herbal treatment at home delays antivenom." }
        ] },
      { type: "choose", tag: "20WBCT", q: "How do you detect coagulopathy at the bedside?", sec: "glance",
        teach: "20WBCT: 2 mL blood in a clean glass tube, 20 minutes: unclotted = coagulopathy = antivenom. Haemotoxic: repeat 6-hourly; 5 more vials until blood clots (max 30).",
        options: [
          { t: "2 mL blood in a clean glass tube left 20 minutes — unclotted means antivenom; repeat 6-hourly", ok: true, why: "The 20WBCT is a simple, reliable bedside test.", ref: "Bhutan Snakebite Guideline 2024" },
          { t: "Plastic tube for 5 minutes", ok: false, harm: 15, why: "Needs a clean glass tube and 20 minutes." },
          { t: "Give antivenom to every bite", ok: false, harm: 15, why: "Most bites are dry; antivenom for envenoming." },
          { t: "Wait for a lab INR before deciding", ok: false, harm: 10, why: "The bedside test decides quickly." }
        ] },
      { type: "choose", tag: "Antivenom", q: "Antivenom dose and premedication?", sec: "glance",
        teach: "ASV 10 vials IV over 60 min (adults and children alike); premedicate with adrenaline SC. Skin test: delay, no predictive value — not recommended.",
        options: [
          { t: "10 vials IV over 60 minutes for adults and children alike, with SC adrenaline premedication and no skin test", ok: true, why: "Snakes inject the same venom into children; skin tests predict nothing.", ref: "Bhutan Snakebite Guideline 2024; STG §1.4.17" },
          { t: "5 vials for children", ok: false, harm: 20, pit: "asv", why: "Children need the same dose as adults." },
          { t: "Skin test dose first", ok: false, harm: 15, pit: "asv", why: "Delays antivenom and has no predictive value." },
          { t: "100 vials", ok: false, harm: 20, why: "Tenfold the initial dose." }
        ] },
      { type: "choose", tag: "Bleeding", q: "A haemotoxic patient is still bleeding. Which treatment?", sec: "pearls",
        teach: "Heparin or tranexamic acid for coagulopathy: harmful or useless — antivenom. Haemotoxic: 5 more vials until blood clots (max 30).",
        options: [
          { t: "More antivenom (5 vials) guided by the 20WBCT, to a maximum of 30", ok: true, why: "Antivenom neutralises the venom causing coagulopathy.", ref: "snakebite-adult chapter" },
          { t: "Heparin", ok: false, harm: 25, pit: "asv", why: "Harmful in venom coagulopathy." },
          { t: "Tranexamic acid instead of antivenom", ok: false, harm: 15, pit: "asv", why: "Useless for venom coagulopathy." },
          { t: "Vitamin K only", ok: false, harm: 15, pit: "asv", why: "Does not reverse venom coagulopathy." }
        ] },
      { type: "choose", tag: "Krait", multi: true, q: "Neurotoxic bites and observation — select all.", sec: "glance",
        teach: "Neurotoxic: airway first; repeat dose if paralysis worsens; neostigmine trial. Observe 24 hours — krait bites at night may show nothing for hours. No antivenom: airway support, refer — ventilation saves neurotoxic patients. Green pit viper: antivenom only for systemic signs.",
        options: [
          { t: "Treat night-time abdominal pain with ptosis as a krait bite even without a bite mark", ok: true, why: "Krait bites are often painless.", ref: "snakebite-adult chapter" },
          { t: "Observe every possible krait bite for 24 hours", ok: true, why: "Paralysis can appear hours later.", ref: "snakebite-adult chapter" },
          { t: "Airway and ventilation first in neurotoxic bites; refer if no antivenom", ok: true, why: "Ventilation saves neurotoxic patients.", ref: "snakebite-adult chapter" },
          { t: "Discharge after 4 hours if no bite mark", ok: false, harm: 25, why: "This killed the krait patient." }
        ] }
    ],
    debrief: `<ul><li>First aid: immobilise, remove rings, go — <b>no tourniquet, cutting, sucking or herbs</b>.</li>
      <li><b>20WBCT</b>: 2 mL, clean glass tube, 20 min; unclotted = antivenom; repeat 6-hourly.</li>
      <li>ASV <b>10 vials over 60 min, children the same</b>; SC adrenaline premed; <b>no skin test</b>; +5 vials to max 30; no heparin.</li>
      <li>Krait: painless, night-time ptosis/abdominal pain; <b>observe 24 h</b>; airway first.</li></ul>`
  });

  /* ===================== 5. Transfusion safety ===================== */
  add({
    id: "hod-transfusion-bedside-check-restrictive-mtp", chapter: "transfusion-adult", chapterTitle: "Blood Transfusion & Transfusion Reactions",
    title: "Wrong blood to the wrong bed", teaser: "A woman in bed 4 received blood meant for bed 14 and had an ABO-incompatible reaction. Your review finds single-person checks at night, stable patients with Hb 8 routinely transfused, no massive transfusion protocol for PPH, no pre-identified O-negative donors, and reactions handled by speeding up the drip.", specialty: "Haematology / Patient safety / Leadership", hue: 350, level: 3, diff: 5, band: 7,
    badge: "Two People at the Bedside", diagnosis: "Transfusion safety failures",
    patient: "A hospital's transfusion practice", setting: "Regional referral hospital",
    vitals: { "ABO-incompatible": "1", "Single-person checks": "nights", "Transfused at Hb 8 stable": "common", MTP: "none" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Each unchecked unit risks a fatal ABO-incompatible transfusion." },
    objectives: [
      { t: "Safe checking", stages: [3, 4] },
      { t: "Right threshold and dose", stages: [5] },
      { t: "Massive haemorrhage", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "check", t: "Skipping the bedside check or mishandling a reaction." },
      { id: "liberal", t: "Transfusing stable patients above threshold." }
    ],
    intro: "<p><b>An ABO-incompatible transfusion</b>, single-person checks and no massive transfusion protocol.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "How did the wrong unit reach bed 4?", a: "<b>One nurse at night; checked the unit against the chart, not the patient's wristband.</b>", k: "key", min: 1, why: "Skipping the bedside check causes ABO-incompatible transfusion.", sec: "pearls" },
        { t: "How was the reaction handled?", a: "<b>Fever and back pain treated by speeding up the drip and giving paracetamol.</b>", k: "key", min: 1, why: "Reaction: stop, saline, check identity, treat, report.", sec: "glance" }
      ] },
      { type: "exam", q: "Ward audit.", hint: "Each step takes about 1 minute.", items: [
        { t: "Who is being transfused?", a: "<b>Stable patients with Hb 8 given 2 units routinely.</b>", k: "key", min: 1, why: "Restrictive threshold: Hb under 7 (8 cardiac) if stable.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Blood bank supply", tier: 1, tat: 60, a: "<b>Frequent shortages; no O-negative donor list; PPH deaths with delays for blood.</b>", k: "key", why: "Shows the need for a donor list and MTP.", sec: "glance" }
      ] },
      { type: "choose", tag: "Check", q: "Bedside check standard?", sec: "pearls",
        teach: "Two-person check at the bedside — patient identity against wristband, unit and form.",
        options: [
          { t: "Two-person check at the bedside, matching patient identity, wristband, unit and form", ok: true, why: "This prevents ABO-incompatible transfusion.", ref: "transfusion-adult chapter (pearls)" },
          { t: "One person checks the unit against the chart", ok: false, harm: 25, pit: "check", why: "This is how bed 4 got bed 14's blood." },
          { t: "Check at the nursing station", ok: false, harm: 20, pit: "check", why: "The check must be at the bedside." },
          { t: "Ask the patient's bed number only", ok: false, harm: 20, pit: "check", why: "Bed numbers are not identity." }
        ] },
      { type: "choose", tag: "Reaction", q: "Fever and back pain 10 minutes into a unit. What now?", sec: "glance",
        teach: "Reaction: stop, saline, check identity, treat, report.",
        options: [
          { t: "Stop the transfusion, run saline through a new line, recheck identity, treat and report", ok: true, why: "An acute haemolytic reaction can be fatal.", ref: "transfusion-adult chapter" },
          { t: "Speed up the drip to finish quickly", ok: false, harm: 25, pit: "check", why: "This gives more incompatible blood." },
          { t: "Paracetamol and continue", ok: false, harm: 20, pit: "check", why: "Masks a dangerous reaction." },
          { t: "Slow the drip and continue", ok: false, harm: 20, pit: "check", why: "The transfusion must stop." }
        ] },
      { type: "choose", tag: "Threshold", q: "Threshold and expected rise?", sec: "glance",
        teach: "Hb under 7 g/dL (under 8 cardiac) if stable; bleeding — clinical. Adult 1 unit ≈ +1 g/dL; child 10–15 mL/kg red cells or 20 mL/kg whole blood. A 20 kg child: 200–300 mL red cells.",
        options: [
          { t: "Stable: transfuse below 7 g/dL (8 if cardiac); 1 unit raises Hb about 1 g/dL; a 20 kg child gets 200–300 mL (10–15 mL/kg)", ok: true, why: "Restrictive thresholds avoid unneeded risk.", ref: "transfusion-adult chapter" },
          { t: "Transfuse every stable patient with Hb 8", ok: false, harm: 15, pit: "liberal", why: "Transfusing above threshold adds unneeded risk." },
          { t: "20 kg child: 2,000 mL red cells", ok: false, harm: 25, why: "Tenfold error — 10–15 mL/kg is 200–300 mL." },
          { t: "Two units for every transfusion by habit", ok: false, harm: 10, pit: "liberal", why: "Give one unit and reassess when stable." }
        ] },
      { type: "choose", tag: "MTP", q: "Massive transfusion protocol for PPH?", sec: "glance",
        teach: "MTP: 6 RBC + 4 FFP + 5 platelets + TXA (Bhutan PPH).",
        options: [
          { t: "6 RBC + 4 FFP + 5 platelets with tranexamic acid, triggered by one call", ok: true, why: "Balanced products and TXA treat massive haemorrhage.", ref: "Bhutan PPH guideline" },
          { t: "Red cells only until 10 units", ok: false, harm: 20, why: "Causes dilutional coagulopathy." },
          { t: "Wait for lab results before FFP", ok: false, harm: 15, why: "The protocol pre-empts coagulopathy." },
          { t: "No TXA", ok: false, harm: 15, why: "TXA reduces death from bleeding." }
        ] },
      { type: "choose", tag: "Donors", multi: true, q: "Supply where there is no full blood bank — select all.", sec: "glance",
        teach: "National Blood Transfusion Service relies on voluntary donors; peripheral hospitals keep lists of grouped donors ('walking blood bank'); the PPH guideline asks for 3–4 O-negative donors identified in advance. Jehovah's Witness/refusal: respect informed refusal; cell salvage, TXA, iron, early senior input.",
        options: [
          { t: "A walking blood bank: lists of grouped voluntary donors", ok: true, why: "Fresh whole blood can be collected quickly.", ref: "transfusion-adult chapter" },
          { t: "3–4 O-negative donors identified in advance", ok: true, why: "The PPH guideline asks for this.", ref: "Bhutan PPH guideline" },
          { t: "Respect informed refusal of blood, with TXA, iron and early senior input", ok: true, why: "Informed refusal must be respected.", ref: "transfusion-adult chapter" },
          { t: "Pay donors at the door", ok: false, harm: 10, why: "The national service relies on voluntary donors." }
        ] }
    ],
    debrief: `<ul><li><b>Two-person bedside check</b>: identity, wristband, unit, form.</li>
      <li>Reaction: <b>stop, saline, check identity, treat, report</b>.</li>
      <li>Threshold <b>Hb <7 (8 cardiac)</b>; 1 unit ≈ +1 g/dL; child 10–15 mL/kg.</li>
      <li>MTP <b>6 RBC + 4 FFP + 5 platelets + TXA</b>; walking blood bank, 3–4 O-negative donors.</li></ul>`
  });
})();
