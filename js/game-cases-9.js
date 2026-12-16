/* Clinical Quest cases, set 9 (16 Dec 2026): pre-renal AKI with severe hyperkalaemia, neonatal sepsis with meningitis, AF with rheumatic mitral stenosis, adrenal crisis after stopping steroids.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {
    hyperk: { src: "images/hyperkalaemia-ecg.jpg", cap: "Her ECG", by: "Dr Michael-Joseph F. Agbayani and Dr Eddieson Gonzales, Manila", lic: "CC BY 4.0", page: "https://commons.wikimedia.org/wiki/File:Hyperkalemia_ECG.jpg" },
    hydro: { src: "images/hydronephrosis-moderate.jpg", cap: "His kidney ultrasound", by: "Cerevisae (own work)", lic: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Ultrasound_of_right_kidney_moderate_hydronephrosis.jpg" },
    omph: { src: "images/omphalitis.svg", cap: "Omphalitis (for comparison)", by: "Hariadhi", lic: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Omphalitis_by_hariadhi.svg" },
    afecg: { src: "images/stroke-af-ecg.jpg", cap: "Her ECG", by: "Ewingdo", lic: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:ECG_Atrial_Fibrillation_90_bpm.jpg" }
  };

  /* ===================== 33. Pre-renal AKI with hyperkalaemia ===================== */
  add({
    id: "aki-potassium", chapter: "aki-adult", chapterTitle: "Acute Kidney Injury — Adults",
    title: "Three tablets and three days of diarrhoea", teaser: "An older woman on BP pills and painkillers is weak, dry, and her ECG looks wrong.", specialty: "Medicine", hue: 45, level: 3, diff: 3, band: 4,
    badge: "Potassium Tamer", diagnosis: "Stage 3 pre-renal AKI (diarrhoea, enalapril, furosemide, diclofenac) with severe hyperkalaemia",
    patient: "Woman, 74 years, hypertension", setting: "District hospital, Punakha",
    vitals: { Pulse: "56", BP: "96/60", Weight: "50 kg" }, start: 45, target: 50,
    decay: { grace: 45, every: 5, drop: 6, why: "Her potassium stayed high, and the heart rhythm worsened." },
    intro: "<p>A 74-year-old woman has had <b>diarrhoea for 3 days</b>. Today she is so weak she cannot stand. Her daughter brings a bag of tablets.</p>",
    stages: [
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pulse, BP, postural drop", a: "<b>Pulse 56, BP 96/60</b>, falls further on sitting.", k: "key", min: 1, why: "Volume depletion; a slow pulse may be from potassium.", sec: "presentation" },
        { t: "Mucosa, capillary refill, JVP", a: "<b>Dry mouth</b>, capillary refill 3 seconds, JVP not seen.", k: "key", min: 1, why: "Pre-renal: fluids will help.", sec: "presentation" },
        { t: "Lung bases", a: "Clear.", k: "key", min: 1, why: "No overload: safe to give fluid.", sec: "manage" },
        { t: "Bladder", a: "Not palpable.", k: "ok", min: 1, why: "Retention is a post-renal cause.", sec: "presentation" },
        { t: "Skin for rash or eschar", a: "None.", k: "ok", min: 1, why: "Drug reactions, scrub typhus.", sec: "manage" },
        { t: "Hair", a: "Grey.", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Choose your first tests.", items: [
        { t: "ECG", tier: 1, tat: 5, a: "<b>Peaked T waves, flat P waves, widening QRS.</b>", img: IMG.hyperk, k: "key", why: "Hyperkalaemia effects; treat now.", sec: "invest" },
        { t: "Potassium, sodium, bicarbonate", tier: 2, tat: 30, a: "<b>K⁺ 7.1</b>, Na 132, bicarbonate 16.", k: "key", why: "K⁺ 6.5 or more is severe.", sec: "invest" },
        { t: "Creatinine and urea vs her baseline", tier: 2, tat: 30, a: "<b>Creatinine 3.4 mg/dL</b> (1.0 three months ago); urea high.", k: "key", why: "Define and stage AKI.", sec: "invest" },
        { t: "Glucose", tier: 1, tat: 2, a: "6.2 mmol/L.", k: "key", why: "Before insulin; under 7 needs a follow-on glucose infusion.", sec: "manage" },
        { t: "Urine dipstick (before any catheter)", tier: 1, tat: 5, a: "Bland: no blood, no protein.", k: "key", why: "Blood and protein would suggest GN.", sec: "invest" },
        { t: "Venous blood gas", tier: 2, tat: 15, a: "pH 7.28.", k: "ok", why: "pH under 7.20 is a red flag.", sec: "invest" },
        { t: "Kidney ultrasound within 24 hours", tier: 2, tat: 1440, a: "Normal-sized kidneys, no hydronephrosis.", k: "ok", why: "Excludes obstruction and suggests no long-standing CKD.", sec: "invest" },
        { t: "Kidney biopsy", tier: 3, tat: 4320, a: "Not indicated.", k: "low", why: "Not for an obvious pre-renal cause." }
      ] },
      { type: "choose", tag: "Protect the heart", q: "K⁺ 7.1 with ECG changes. What is the first drug?", sec: "manage", heal: 20, options: [
        { t: "Calcium gluconate 10%, 30 mL IV over 10 minutes; repeat the ECG", ok: true, why: "Protects the heart; it does not lower potassium." },
        { t: "Furosemide 80 mg IV", ok: false, harm: 20, why: "She is dry; furosemide is for overload." },
        { t: "Polystyrene 15 g orally, then wait", ok: false, harm: 25, why: "Slow and unreliable; protect the heart first." },
        { t: "Repeat the potassium in 4 hours", ok: false, harm: 30, why: "Severe with ECG changes: treat now." }
      ] },
      { type: "choose", tag: "Shift potassium", multi: true, q: "Now lower the potassium. Select all that apply.", sec: "manage", heal: 15, options: [
        { t: "Soluble insulin 10 units (0.25 mL of the 40 units/mL insulin) with 25 g glucose IV over 15 minutes", ok: true, why: "Shifts potassium into cells." },
        { t: "Follow with 10% glucose 50 mL/h for 5 hours and check glucose for 6 hours", ok: true, why: "Pre-treatment glucose was under 7 mmol/L." },
        { t: "Salbutamol 10–20 mg nebulised as an add-on", ok: true, why: "Never alone." },
        { t: "Recheck K⁺ at 1, 2, 4, 6 and 24 hours", ok: true, why: "Shift therapy wears off within hours." },
        { t: "Draw 10 units with a U-100 syringe from the 40 units/mL vial", ok: false, harm: 25, why: "Bhutan insulin is 40 units/mL: 10 units = 0.25 mL." }
      ] },
      { type: "history", q: "Look at her tablets and ask her daughter.", hint: "Each question takes about 1 minute.", items: [
        { t: "What tablets does she take?", a: "<b>Enalapril, furosemide</b>, and <b>diclofenac</b> from a shop for her knees.", k: "key", min: 1, why: "NSAID + ACE inhibitor + diuretic: a classic pre-renal combination.", sec: "patho" },
        { t: "How much is she drinking and passing urine?", a: "Little to drink; very little urine since yesterday.", k: "key", min: 1, why: "Oliguria.", sec: "presentation" },
        { t: "Any rash, fever or joint pains?", a: "No.", k: "ok", min: 1, why: "Would suggest interstitial nephritis or vasculitis.", sec: "presentation" },
        { t: "Prostate or pelvic problems, stones?", a: "None.", k: "ok", min: 1, why: "Obstruction.", sec: "ddx" },
        { t: "Her favourite food", a: "Ema datshi.", k: "low", why: "Not relevant." }
      ] },
      { type: "choose", tag: "Staging", q: "Creatinine 3.4 mg/dL from a baseline of 1.0. Which KDIGO stage?", sec: "staging", options: [
        { t: "Stage 3: 3.0 times baseline or more", ok: true, why: "Stage 3 is 3 × baseline, creatinine 4.0 mg/dL or more, or starting RRT." },
        { t: "Stage 1", ok: false, why: "Stage 1 is 1.5–1.9 × baseline." },
        { t: "Stage 2", ok: false, why: "Stage 2 is 2.0–2.9 × baseline." },
        { t: "Not AKI: creatinine is under 4", ok: false, harm: 10, why: "It is compared with her baseline." }
      ] },
      { type: "choose", tag: "Fix the cause", multi: true, q: "Find and fix the cause. Select all that apply.", sec: "manage", heal: 15, options: [
        { t: "Ringer's lactate 500 mL over 15 minutes, reassessing after each bolus", ok: true, why: "Hypovolaemic: stop when perfusion improves or overload appears." },
        { t: "Stop enalapril, furosemide and diclofenac", ok: true, why: "SADMANS sick-day drugs; write down when to restart." },
        { t: "Strict fluid balance and daily creatinine and electrolytes (12-hourly while K⁺ is high)", ok: true, why: "Monitoring." },
        { t: "Continue diclofenac for her knee pain", ok: false, harm: 15, why: "NSAIDs are stopped in AKI." },
        { t: "Furosemide to make urine", ok: false, harm: 15, why: "Only for overload." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why did these three drugs plus diarrhoea injure her kidneys?", sec: "patho", options: [
        { t: "Volume loss plus drugs that reduce kidney perfusion (NSAID, ACE inhibitor, diuretic): a pre-renal AKI in a structurally normal kidney", ok: true, why: "Usually recovers within 24–72 hours of restoring perfusion." },
        { t: "The diclofenac caused glomerulonephritis", ok: false, why: "The urine is bland." },
        { t: "A stone blocked both kidneys", ok: false, why: "Ultrasound is normal." },
        { t: "Diarrhoea bacteria infected the kidney", ok: false, why: "No." }
      ] },
      { type: "choose", tag: "Pain", q: "Her knees hurt. Which pain relief while she has AKI?", sec: "drugs", options: [
        { t: "Paracetamol; if an opioid is needed, small doses of oxycodone or fentanyl rather than morphine or tramadol", ok: true, why: "Active metabolites of morphine, codeine and tramadol accumulate." },
        { t: "Diclofenac", ok: false, harm: 20, why: "NSAIDs are stopped." },
        { t: "Ibuprofen instead of diclofenac", ok: false, harm: 20, why: "Still an NSAID." },
        { t: "Regular codeine", ok: false, harm: 10, why: "Accumulates in AKI." }
      ] },
      { type: "choose", tag: "Dialysis?", multi: true, q: "Which of these would be indications to call for dialysis? Select all that apply.", sec: "presentation", options: [
        { t: "Hyperkalaemia not responding to treatment", ok: true, why: "Refractory potassium." },
        { t: "Pulmonary oedema not responding to treatment", ok: true, why: "Overload." },
        { t: "pH under 7.20 despite treatment", ok: true, why: "Severe acidosis." },
        { t: "Uraemic pericarditis or encephalopathy", ok: true, why: "Urgent indications." },
        { t: "Creatinine above 3 alone, in a patient who is improving", ok: false, why: "A number alone in an improving patient is not an indication." }
      ] },
      { type: "choose", tag: "Recovery", scene: "<p><b>Day 4.</b> Creatinine 1.1, eating and drinking. She is going home.</p>", q: "What about her enalapril?", sec: "drugs", options: [
        { t: "Plan when to restart it once she is well and eating, with a creatinine and potassium check", ok: true, why: "Failing to restart RAS blockers after recovery is a common, harmful omission." },
        { t: "Never restart it", ok: false, harm: 10, why: "Restart when recovered." },
        { t: "Restart all three tablets, including diclofenac", ok: false, harm: 15, why: "Avoid NSAIDs with an ACE inhibitor and diuretic." },
        { t: "Double the enalapril", ok: false, harm: 10, why: "No." }
      ] },
      { type: "choose", tag: "A different patient", img: IMG.hydro, scene: "<p><b>A different patient</b>: a 70-year-old man has passed no urine for a day. His bladder is palpable to the umbilicus.</p>", q: "What now?", sec: "manage", options: [
        { t: "Urinary catheter, then expect post-obstructive diuresis: replace about half to two-thirds of output and check sodium and potassium 6–12-hourly", ok: true, why: "Post-renal AKI from bladder outlet obstruction." },
        { t: "IV fluids 2 L and furosemide", ok: false, harm: 20, why: "Relieve the obstruction." },
        { t: "Dialysis first", ok: false, harm: 15, why: "Catheterise first." },
        { t: "Wait for the ultrasound tomorrow", ok: false, harm: 20, why: "Anuria with a palpable bladder: catheter now." }
      ] }
    ],
    debrief: `<ul><li><b>AKI:</b> creatinine up 0.3 mg/dL in 48 h, or 1.5 × baseline in 7 days, or urine under 0.5 mL/kg/h for 6 h. Stage by the highest criterion.</li>
      <li><b>K⁺ 6.5 or more / ECG changes:</b> calcium gluconate 10% 30 mL; insulin 10 units (0.25 mL of U-40) + 25 g glucose; salbutamol add-on; recheck K⁺.</li>
      <li><b>Pre-renal:</b> Ringer's lactate 500 mL boluses with reassessment; stop SADMANS drugs; plan restarting them.</li>
      <li><b>Post-renal:</b> catheter; replace half to two-thirds of the post-obstructive diuresis.</li>
      <li><b>Avoid</b> NSAIDs, morphine and codeine; dialysis for refractory K⁺, overload, acidosis, uraemic complications.</li></ul>`
  });

  /* ===================== 34. Neonatal sepsis with meningitis ===================== */
  add({
    id: "neosepsis-tsirang", chapter: "neosepsis-child", chapterTitle: "Neonatal Sepsis & Serious Infection in Young Infants",
    title: "He stopped feeding this morning", teaser: "A 6-day-old baby is sleepy and breathing fast. His mother had a fever in labour.", specialty: "Neonatology", hue: 320, level: 2, diff: 3, band: 4,
    badge: "Newborn Guardian", diagnosis: "Early-onset neonatal sepsis with meningitis",
    patient: "Boy, 6 days, 2.9 kg", setting: "District hospital, Tsirang",
    vitals: { Temp: "38.2 °C", RR: "68", Weight: "2.9 kg" }, start: 55, target: 130,
    decay: { grace: 125, every: 10, drop: 6, why: "Antibiotics were delayed beyond the first hour." },
    intro: "<p>A 6-day-old boy has <b>stopped breastfeeding since this morning</b> and is sleepy.</p>",
    stages: [
      { type: "exam", q: "Examine him.", items: [
        { t: "Temperature, breathing rate, chest", a: "<b>38.2 °C; RR 68</b> with mild chest indrawing.", k: "key", why: "Temperature 37.5 or more and breathing 60 or more are danger signs.", sec: "glance" },
        { t: "Tone and activity", a: "<b>Moves only when stimulated.</b>", k: "key", why: "A danger sign.", sec: "glance" },
        { t: "Capillary refill and skin", a: "Capillary refill 3 seconds; not mottled.", k: "key", why: "Over 3 seconds with mottling means shock.", sec: "presentation" },
        { t: "Fontanelle", a: "<b>Slightly full.</b>", k: "key", why: "A bulging fontanelle suggests meningitis.", sec: "presentation" },
        { t: "Umbilicus and skin", a: "Clean cord; no pustules.", img: IMG.omph, k: "ok", why: "Skin or umbilical source needs cloxacillin.", sec: "manage" },
        { t: "Femoral pulses and SpO₂", a: "Femorals normal; SpO₂ 94%.", k: "ok", why: "Weak femorals suggest duct-dependent heart disease.", sec: "ddx" },
        { t: "Bedside glucose", a: "<b>2.2 mmol/L.</b>", k: "key", why: "Treat if under 2.6.", sec: "invest" },
        { t: "Hip examination", a: "Normal.", k: "low", why: "Not relevant now." }
      ] },
      { type: "choose", tag: "First hour", multi: true, q: "Danger signs. What do you do in the first hour? Select all that apply.", sec: "manage", heal: 20, options: [
        { t: "10% dextrose 2 mL/kg IV (about 6 mL), then maintenance", ok: true, why: "Glucose under 2.6 mmol/L." },
        { t: "Ampicillin and gentamicin IV within 1 hour", ok: true, why: "Antibiotics first." },
        { t: "Warmth: skin-to-skin or radiant warmer, target 36.5–37.5 °C", ok: true, why: "Supportive care." },
        { t: "Expressed breast milk by NG tube as soon as possible", ok: true, why: "Feeding." },
        { t: "Ceftriaxone with IV calcium", ok: false, harm: 25, why: "Never ceftriaxone with IV calcium; avoid it in jaundiced neonates." },
        { t: "Oral amoxicillin and review tomorrow", ok: false, harm: 30, why: "Danger signs need injectable antibiotics and referral." }
      ] },
      { type: "choose", tag: "Doses", q: "He weighs 2.9 kg and is in week 1. Which doses?", sec: "drugs", options: [
        { t: "Ampicillin 50 mg/kg (145 mg) every 12 hours + gentamicin 5 mg/kg (14.5 mg) once daily", ok: true, why: "Week 1 intervals and doses." },
        { t: "Ampicillin 145 mg every 6 hours + gentamicin 7.5 mg/kg", ok: false, harm: 15, why: "Gentamicin 7.5 mg/kg is from day 8; ampicillin is 12-hourly in week 1." },
        { t: "Gentamicin 145 mg once daily", ok: false, harm: 30, why: "Ten times the dose." },
        { t: "Gentamicin 3 mg/kg", ok: false, why: "3 mg/kg is for babies under 2 kg in week 1." }
      ] },
      { type: "history", q: "Ask his mother.", items: [
        { t: "Fever in labour? When did the waters break?", a: "<b>She had a fever in labour</b>; waters broke 20 hours before birth.", k: "key", why: "Maternal fever and membranes over 18 hours are early-onset risks.", sec: "overview" },
        { t: "How was he feeding before?", a: "Feeding well until today.", k: "key", why: "Poor feeding after feeding well is the most common early sign.", sec: "presentation" },
        { t: "Any fits or jerking?", a: "None seen.", k: "ok", why: "Convulsions suggest meningitis.", sec: "presentation" },
        { t: "Born at term? Birth weight?", a: "Term, 3.0 kg.", k: "ok", why: "Preterm babies are at higher risk.", sec: "overview" },
        { t: "Yellow skin?", a: "A little.", k: "ok", why: "Avoid ceftriaxone in jaundiced neonates.", sec: "manage" },
        { t: "Mother's age", a: "24.", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Choose your tests.", items: [
        { t: "Blood culture before antibiotics", tier: 2, tat: 2880, a: "Group B streptococcus.", k: "key", why: "Before antibiotics, but never delay them.", sec: "invest" },
        { t: "FBC and CRP", tier: 2, tat: 60, a: "CRP 48.", k: "ok", why: "Normal early results do not exclude sepsis.", sec: "invest" },
        { t: "Lumbar puncture once stable", tier: 2, tat: 90, a: "<b>CSF white cells 45/mm³.</b>", k: "key", why: "20 or more under 7 days suggests meningitis.", sec: "invest" },
        { t: "Chest X-ray", tier: 1, tat: 30, a: "Clear.", k: "ok", why: "If respiratory signs.", sec: "invest" },
        { t: "Wait for the CRP before treating", tier: 2, tat: 60, a: "—", k: "low", why: "Treat early on clinical signs." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why do newborns get sepsis without a clear focus?", sec: "patho", options: [
        { t: "Immature immunity: low neutrophil reserve, weak complement and little maternal IgG if preterm, so bacteria spread in the blood", ok: true, why: "Meningitis occurs in up to a quarter of culture-positive sepsis." },
        { t: "They have too many antibodies", ok: false, why: "No." },
        { t: "Breast milk carries bacteria", ok: false, why: "Breastfeeding protects." },
        { t: "Sepsis is always from the umbilicus", ok: false, why: "Often there is no focus." }
      ] },
      { type: "choose", tag: "Meningitis", q: "CSF white cells 45/mm³ at 6 days old. What changes?", sec: "manage", heal: 10, options: [
        { t: "Meningitis: ampicillin 100 mg/kg plus cefotaxime, for at least 14 days", ok: true, why: "21 days for gram-negative." },
        { t: "Nothing: same doses for 5 days", ok: false, harm: 20, why: "Meningitis needs higher ampicillin, cefotaxime and longer treatment." },
        { t: "Ceftriaxone alone", ok: false, harm: 15, why: "Avoid in jaundiced neonates; the regimen is ampicillin + cefotaxime." },
        { t: "Stop antibiotics if the baby looks better tomorrow", ok: false, harm: 25, why: "At least 14 days." }
      ] },
      { type: "choose", tag: "Shock", scene: "<p><b>Two hours later</b>: cold, mottled, capillary refill 5 seconds.</p>", vitals: { RR: "72" }, q: "What now?", sec: "manage", heal: 10, options: [
        { t: "0.9% saline 10 mL/kg (29 mL) over 10–20 minutes, reassess, repeat once", ok: true, why: "Neonatal shock." },
        { t: "60 mL/kg fast", ok: false, harm: 25, why: "Small, reassessed boluses." },
        { t: "No fluid: it may overload him", ok: false, harm: 20, why: "He is in shock." },
        { t: "5% dextrose bolus", ok: false, harm: 15, why: "Saline." }
      ] },
      { type: "choose", tag: "Mimic", q: "Which feature would make you think of duct-dependent heart disease instead?", sec: "ddx", options: [
        { t: "Collapse at days 3–14 with weak femoral pulses or cyanosis", ok: true, why: "Check pulses and pre/post-ductal SpO₂; echo." },
        { t: "A full fontanelle", ok: false, why: "Points to meningitis." },
        { t: "Maternal fever", ok: false, why: "Points to sepsis." },
        { t: "Jaundice", ok: false, why: "Not specific." }
      ] },
      { type: "choose", tag: "A different baby", scene: "<p><b>A different baby</b> was started on antibiotics for possible sepsis. At 48 hours the blood culture is negative and she is feeding well.</p>", q: "What now?", sec: "manage", options: [
        { t: "Stop antibiotics", ok: true, why: "Negative cultures and a well baby at 36–48 hours." },
        { t: "Continue for 14 days anyway", ok: false, why: "Unnecessary antibiotics." },
        { t: "Switch to meropenem", ok: false, harm: 10, why: "No indication." },
        { t: "Repeat the culture daily for a week", ok: false, why: "Not needed." }
      ] },
      { type: "choose", tag: "Follow-up", q: "He recovers after 14 days. What follow-up does he need?", sec: "complications", options: [
        { t: "Hearing and developmental follow-up", ok: true, why: "After meningitis." },
        { t: "None", ok: false, why: "Hearing loss and delay can follow meningitis." },
        { t: "Monthly antibiotics", ok: false, why: "No." },
        { t: "A repeat lumbar puncture every month", ok: false, why: "No." }
      ] }
    ],
    debrief: `<ul><li><b>Danger signs:</b> not feeding well, convulsions, moves only when stimulated, RR 60 or more, severe indrawing, temperature 37.5 or more or under 35.5.</li>
      <li><b>First hour:</b> ampicillin 50 mg/kg + gentamicin 5 mg/kg (week 1), glucose (2 mL/kg 10% if under 2.6), warmth, feeds, oxygen if SpO₂ under 90%.</li>
      <li><b>Shock:</b> 10 mL/kg saline, reassess, repeat once.</li>
      <li><b>Meningitis</b> (CSF WBC 20 or more under 7 days): ampicillin 100 mg/kg + cefotaxime, at least 14 days. No ceftriaxone with calcium or jaundice.</li>
      <li><b>Stop</b> at 36–48 h if cultures negative and well.</li></ul>`
  });

  /* ===================== 35. AF with rheumatic mitral stenosis ===================== */
  add({
    id: "af-mitral", chapter: "af-adult", chapterTitle: "Atrial fibrillation — adults",
    title: "A racing, irregular heart", teaser: "A woman with an old heart murmur has palpitations and breathlessness for 4 days.", specialty: "Cardiology", hue: 0, level: 2, diff: 3, band: 4,
    badge: "Rhythm Keeper", diagnosis: "Persistent AF with rheumatic mitral stenosis",
    patient: "Woman, 48 years", setting: "Regional hospital",
    vitals: { Pulse: "138 irregular", BP: "118/76", SpO2: "96%" }, start: 70, target: 90,
    intro: "<p>A 48-year-old woman has had <b>palpitations and breathlessness on walking for 4 days</b>. As a child she was told she had a heart murmur.</p>",
    stages: [
      { type: "exam", q: "Examine her.", items: [
        { t: "Pulse", a: "<b>Irregularly irregular, 138</b>; pulse deficit.", k: "key", why: "AF.", sec: "presentation" },
        { t: "BP, SpO₂, chest", a: "BP 118/76, SpO₂ 96%, a few basal crackles.", k: "key", why: "Not unstable: SBP over 90, HR under 150.", sec: "glance" },
        { t: "Heart sounds", a: "<b>Loud first sound and a low rumbling mid-diastolic murmur</b> at the apex.", k: "key", why: "A murmur after rheumatic fever: think of rheumatic mitral disease and get an echo.", sec: "glance" },
        { t: "Neck and eyes for thyroid signs", a: "No goitre, no tremor.", k: "ok", why: "Hyperthyroidism is a cause.", sec: "overview" },
        { t: "Neurological check", a: "Normal.", k: "ok", why: "Stroke or TIA.", sec: "complications" },
        { t: "Ears", a: "Normal.", k: "low", why: "Not relevant." }
      ] },
      { type: "history", q: "Take her history.", items: [
        { t: "When exactly did it start?", a: "<b>Four days ago.</b>", k: "key", why: "Over 48 hours: no cardioversion without 3 weeks of anticoagulation.", sec: "manage" },
        { t: "Rheumatic fever as a child?", a: "<b>Joint pains and fever at 10</b>; took monthly injections for a while.", k: "key", why: "Rheumatic mitral disease is an important cause in Bhutan.", sec: "glance" },
        { t: "Weakness, speech or vision problems?", a: "None.", k: "key", why: "Stroke or TIA.", sec: "presentation" },
        { t: "Alcohol, thyroid symptoms, fever?", a: "None.", k: "ok", why: "Precipitants.", sec: "overview" },
        { t: "Bleeding problems?", a: "None.", k: "ok", why: "Before anticoagulation.", sec: "staging" },
        { t: "Her job", a: "Shopkeeper.", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Choose your investigations.", items: [
        { t: "12-lead ECG", tier: 1, tat: 5, a: "<b>Atrial fibrillation</b>, ventricular rate about 138; no pre-excitation.", img: IMG.afecg, k: "key", why: "Confirms AF; check for pre-excitation.", sec: "invest" },
        { t: "Echocardiogram", tier: 2, tat: 60, a: "<b>Moderate–severe mitral stenosis</b>; LVEF 55%; enlarged left atrium.", k: "key", why: "Suspected structural disease; changes the anticoagulant.", sec: "invest" },
        { t: "Creatinine, electrolytes, haemoglobin, glucose", tier: 2, tat: 45, a: "Normal.", k: "key", why: "Basic tests.", sec: "invest" },
        { t: "Thyroid function", tier: 2, tat: 1440, a: "Normal.", k: "ok", why: "Desirable.", sec: "invest" },
        { t: "PT/INR", tier: 2, tat: 60, a: "1.0.", k: "ok", why: "Baseline before warfarin.", sec: "invest" },
        { t: "Chest X-ray", tier: 1, tat: 30, a: "Enlarged left atrium; mild congestion.", k: "ok", why: "Desirable.", sec: "invest" },
        { t: "Coronary angiography", tier: 3, tat: 4320, a: "Not needed.", k: "low", why: "Optional; not indicated." }
      ] },
      { type: "choose", tag: "Stable or not?", q: "Is she haemodynamically unstable?", sec: "presentation", options: [
        { t: "No: SBP over 90 and heart rate under 150, so no emergency cardioversion", ok: true, why: "Immediate-intervention indicators are not met." },
        { t: "Yes: shock her now", ok: false, harm: 20, why: "She is stable, and AF over 48 hours needs anticoagulation first." },
        { t: "Yes, give adenosine", ok: false, harm: 10, why: "Not an AF treatment." },
        { t: "Cannot tell without an echo", ok: false, why: "It is a bedside decision." }
      ] },
      { type: "choose", tag: "Rate", q: "Rate control?", sec: "manage", heal: 15, options: [
        { t: "A beta-blocker (for example bisoprolol), aiming for a rate under 110", ok: true, why: "First line for most." },
        { t: "Amiodarone for long-term rate control", ok: false, why: "No amiodarone for long-term rate control." },
        { t: "Flecainide", ok: false, harm: 20, why: "Only for a structurally normal heart." },
        { t: "Magnesium for cardioversion", ok: false, why: "Not used for cardioversion." }
      ] },
      { type: "choose", tag: "Cardioversion?", q: "She would like the rhythm restored today. AF began 4 days ago.", sec: "manage", options: [
        { t: "Not today: over 48 hours, so rate control and 3 weeks of therapeutic anticoagulation before any cardioversion", ok: true, why: "Risk of stroke from atrial thrombus." },
        { t: "Electrical cardioversion now, no anticoagulation", ok: false, harm: 25, why: "Stroke risk." },
        { t: "Cardiovert now and start aspirin", ok: false, harm: 25, why: "No." },
        { t: "AF can never be cardioverted", ok: false, why: "It can, after anticoagulation." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why does AF cause strokes?", sec: "patho", options: [
        { t: "Chaotic atrial activity causes stasis in the left atrial appendage, where thrombus forms and embolises", ok: true, why: "Anticoagulation prevents most AF strokes." },
        { t: "The fast rate bursts brain vessels", ok: false, why: "No." },
        { t: "Low blood pressure starves the brain", ok: false, why: "Not the main mechanism." },
        { t: "AF does not cause strokes", ok: false, harm: 10, why: "It multiplies the risk." }
      ] },
      { type: "choose", tag: "Anticoagulant", q: "She has moderate–severe mitral stenosis. Which anticoagulant?", sec: "manage", heal: 15, options: [
        { t: "Warfarin, target INR 2–3 (check local INR access)", ok: true, why: "Rheumatic mitral stenosis with AF must take warfarin, not apixaban." },
        { t: "Apixaban 5 mg twice daily", ok: false, harm: 20, why: "Not with moderate–severe mitral stenosis." },
        { t: "Aspirin alone", ok: false, harm: 25, why: "Never aspirin alone for stroke prevention." },
        { t: "Nothing: she is only 48", ok: false, harm: 25, why: "Mitral stenosis with AF needs warfarin." }
      ] },
      { type: "choose", tag: "A different patient", scene: "<p><b>A different patient</b>: a 66-year-old hypertensive man in Paro, new AF, stable, LVEF 55%, <b>no mitral stenosis</b>. CHA₂DS₂-VASc 2.</p>", q: "Stroke prevention?", sec: "staging", options: [
        { t: "Apixaban 5 mg twice daily", ok: true, why: "CHA₂DS₂-VASc 2 or more: anticoagulate; apixaban is on the NEML." },
        { t: "Aspirin 75 mg", ok: false, harm: 20, why: "Never aspirin alone." },
        { t: "No anticoagulation because of his age", ok: false, harm: 20, why: "Do not withhold for age or falls." },
        { t: "Dabigatran", ok: false, why: "Not on the Bhutan NEML." }
      ] },
      { type: "choose", tag: "Bleeding risk", q: "His bleeding score is high: uncontrolled BP and regular NSAIDs. What do you do?", sec: "staging", options: [
        { t: "Fix the modifiable risks (control BP, stop NSAIDs) and still anticoagulate", ok: true, why: "A high bleeding score means fix risks, not withhold treatment." },
        { t: "Withhold anticoagulation", ok: false, harm: 15, why: "Not the rule." },
        { t: "Give half-dose apixaban for everyone", ok: false, why: "Dose reduction has its own criteria (2 of: age 80 or more, weight 60 kg or less, creatinine 133 µmol/L or more)." },
        { t: "Add aspirin", ok: false, harm: 15, why: "More bleeding." }
      ] },
      { type: "choose", tag: "Unstable", scene: "<p><b>Another patient</b> in AF: BP 82/50, heart rate 170, confused.</p>", q: "What now?", sec: "manage", options: [
        { t: "Emergency electrical cardioversion without waiting for anticoagulation", ok: true, why: "Life-threatening instability (ICMR: after heparin)." },
        { t: "Oral bisoprolol and review in an hour", ok: false, harm: 25, why: "He is unstable." },
        { t: "Wait 3 weeks on warfarin", ok: false, harm: 30, why: "He is unstable now." },
        { t: "IV diltiazem", ok: false, harm: 20, why: "Unstable: emergency electrical cardioversion." }
      ] }
    ],
    debrief: `<ul><li><b>Unstable</b> (SBP 90 or less, HR over 150): emergency electrical cardioversion.</li>
      <li><b>Stable:</b> rate control (beta-blocker, diltiazem/verapamil if no heart failure, digoxin if heart failure or sedentary); aim under 110.</li>
      <li><b>Over 48 h or unknown:</b> 3 weeks of anticoagulation before any cardioversion.</li>
      <li><b>Stroke prevention:</b> CHA₂DS₂-VASc 2 or more → apixaban; <b>mitral stenosis or mechanical valve → warfarin INR 2–3</b>.</li>
      <li><b>Never aspirin alone;</b> fix bleeding risks rather than withholding.</li></ul>`
  });

  /* ===================== 36. Adrenal crisis ===================== */
  add({
    id: "adrenal-crisis", chapter: "adrenal-insufficiency", chapterTitle: "Adrenal Insufficiency & Adrenal Crisis",
    title: "She stopped her steroids last week", teaser: "Vomiting, very low blood pressure, and a box of prednisolone at home.", specialty: "Endocrinology", hue: 280, level: 2, diff: 3, band: 4,
    badge: "Steroid Saviour", diagnosis: "Adrenal crisis from sudden withdrawal of long-term prednisolone",
    patient: "Woman, 45 years, asthma", setting: "District hospital, Samtse",
    vitals: { Pulse: "122", BP: "75/40", Weight: "55 kg" }, start: 45, target: 45,
    decay: { grace: 40, every: 5, drop: 6, why: "Hydrocortisone was delayed." },
    intro: "<p>A 45-year-old woman is brought in <b>vomiting, dizzy and confused</b>. Her BP is 75/40.</p>",
    stages: [
      { type: "history", q: "Ask her husband quickly.", hint: "Each question takes about 1 minute.", items: [
        { t: "What medicines does she take?", a: "<b>Prednisolone 20 mg daily for 6 months</b> for asthma. <b>She stopped it a week ago.</b>", k: "key", min: 1, why: "Stopping long-term steroids suddenly is the commonest cause.", sec: "overview" },
        { t: "Fever, cough, diarrhoea?", a: "A cold for 3 days.", k: "key", min: 1, why: "Crises are triggered by infection, vomiting or missed doses.", sec: "patho" },
        { t: "Abdominal pain?", a: "Yes, diffuse.", k: "ok", min: 1, why: "A crisis feature.", sec: "presentation" },
        { t: "Previous TB?", a: "No.", k: "ok", min: 1, why: "Adrenal TB is a classic cause here.", sec: "glance" },
        { t: "Her favourite colour", a: "Green.", k: "low", why: "Not relevant." }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "BP, pulse, perfusion", a: "<b>BP 75/40</b>, pulse 122, cold peripheries.", k: "key", min: 1, why: "Shock.", sec: "presentation" },
        { t: "Conscious level", a: "Confused.", k: "key", min: 1, why: "A crisis feature.", sec: "presentation" },
        { t: "Chest", a: "Mild wheeze.", k: "ok", min: 1, why: "Asthma; source of infection.", sec: "ddx" },
        { t: "Skin creases and gums", a: "Not pigmented.", k: "ok", min: 1, why: "Pigmentation suggests primary disease.", sec: "presentation" },
        { t: "Fundi", a: "Not done.", k: "low", why: "Not relevant now." }
      ] },
      { type: "tests", q: "What do you send?", items: [
        { t: "Cortisol and ACTH before hydrocortisone (only if no delay)", tier: 2, tat: 1440, a: "Sent.", k: "ok", why: "Take blood before hydrocortisone if it does not delay treatment.", sec: "invest" },
        { t: "Sodium, potassium, creatinine", tier: 2, tat: 30, a: "<b>Na 126</b>, K 4.8, creatinine 1.4 mg/dL.", k: "key", why: "Low sodium.", sec: "invest" },
        { t: "Glucose", tier: 1, tat: 2, a: "<b>3.2 mmol/L.</b>", k: "key", why: "Low glucose.", sec: "invest" },
        { t: "FBC", tier: 2, tat: 30, a: "White cells 11.", k: "ok", why: "Infection.", sec: "invest" },
        { t: "Synacthen test now", tier: 3, tat: 120, a: "—", k: "low", why: "Only when stable; never delay hydrocortisone." }
      ] },
      { type: "choose", tag: "Treat now", multi: true, q: "Adrenal crisis. Select everything you do now.", sec: "manage", heal: 25, options: [
        { t: "Hydrocortisone 100 mg IV (or IM) immediately", ok: true, why: "Give hydrocortisone first, test later." },
        { t: "0.9% saline 1,000 mL in the first hour", ok: true, why: "Then as needed." },
        { t: "Dextrose for her low glucose (0.5–1 g/kg)", ok: true, why: "Hypoglycaemia." },
        { t: "Cardiac monitoring and treat the trigger", ok: true, why: "Infection." },
        { t: "Wait for the cortisol result before giving hydrocortisone", ok: false, harm: 30, why: "Crisis kills quickly." },
        { t: "Fludrocortisone tablets", ok: false, harm: 10, why: "Not the crisis treatment, and not on the NEML." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why is she in shock?", sec: "patho", options: [
        { t: "Months of prednisolone suppressed her own adrenal output; stopping suddenly left her without cortisol, causing vasodilatory shock and low glucose", ok: true, why: "Tertiary (suppression) insufficiency." },
        { t: "Prednisolone overdose", ok: false, why: "She stopped it." },
        { t: "Asthma attack", ok: false, why: "Mild wheeze only." },
        { t: "Heart failure", ok: false, why: "Not the mechanism." }
      ] },
      { type: "choose", tag: "Next 24 hours", q: "Her BP improves. What hydrocortisone next?", sec: "manage", heal: 10, options: [
        { t: "200 mg over 24 hours (infusion or 50 mg every 6 hours); halve the next day and switch to oral as able", ok: true, why: "Crisis regimen." },
        { t: "Stop after the first dose", ok: false, harm: 25, why: "She needs continued steroid." },
        { t: "Dexamethasone 0.5 mg daily", ok: false, why: "Dexamethasone only as a last resort." },
        { t: "Hydrocortisone 1 g", ok: false, harm: 10, why: "Not the regimen." }
      ] },
      { type: "choose", tag: "Mimic", q: "If you cannot tell septic shock from adrenal crisis, what do you do?", sec: "ddx", options: [
        { t: "Give hydrocortisone if in doubt, and treat sepsis too: they may coexist", ok: true, why: "They may coexist: give hydrocortisone if in doubt." },
        { t: "Withhold steroids in sepsis", ok: false, harm: 25, why: "May be fatal if crisis is missed." },
        { t: "Wait for a Synacthen test", ok: false, harm: 25, why: "Only when stable." },
        { t: "Give thyroxine first", ok: false, harm: 15, why: "Steroid before thyroxine if both are needed." }
      ] },
      { type: "choose", tag: "Going home", q: "Bhutan's NEML has no oral hydrocortisone. What maintenance for her?", sec: "glance", options: [
        { t: "Restart prednisolone and taper slowly, with sick-day rules and a steroid card", ok: true, why: "Prednisolone 3–5 mg/day is an accepted adult replacement." },
        { t: "Dexamethasone daily", ok: false, why: "Not for maintenance." },
        { t: "No steroids", ok: false, harm: 30, why: "She will crash again." },
        { t: "Fludrocortisone alone", ok: false, harm: 20, why: "Not listed, and not a cortisol replacement." }
      ] },
      { type: "choose", tag: "Sick-day rules", multi: true, q: "Which sick-day rules do you teach? Select all that apply.", sec: "manage", options: [
        { t: "Fever over 38 °C: double the dose", ok: true, why: "For 2–3 days." },
        { t: "Fever over 39 °C: triple the dose", ok: true, why: "For 2–3 days." },
        { t: "Vomiting: 100 mg hydrocortisone IM/SC and come to hospital", ok: true, why: "Tablets will not be absorbed." },
        { t: "Carry a steroid card", ok: true, why: "Standard." },
        { t: "Stop the steroid when unwell", ok: false, harm: 25, why: "This caused today's crisis." }
      ] },
      { type: "choose", tag: "Monitoring", q: "How do you monitor her replacement dose?", sec: "manage", options: [
        { t: "Clinically: weight, postural BP, energy, electrolytes", ok: true, why: "Not with cortisol levels." },
        { t: "Cortisol levels every week", ok: false, why: "Not used to monitor replacement." },
        { t: "No monitoring needed", ok: false, why: "Over- and under-replacement both harm." },
        { t: "A Synacthen test every month", ok: false, why: "No." }
      ] },
      { type: "choose", tag: "Surgery", q: "Next year she needs a major operation. What steroid cover?", sec: "manage", options: [
        { t: "Hydrocortisone 100 mg IV, then 200 mg over 24 hours", ok: true, why: "Major surgery, labour or ICU." },
        { t: "Nothing extra", ok: false, harm: 25, why: "Risk of crisis." },
        { t: "Stop steroids before surgery", ok: false, harm: 30, why: "Dangerous." },
        { t: "25 mg once", ok: false, harm: 10, why: "That is for minor surgery." }
      ] }
    ],
    debrief: `<ul><li><b>Suspect</b> in unexplained shock with vomiting, low sodium, low glucose, especially after stopping long-term steroids (commonest cause).</li>
      <li><b>Hydrocortisone 100 mg IV/IM now</b> (child 50 mg/m²) — test later; 1 L saline in the first hour; dextrose; then 200 mg/24 h.</li>
      <li><b>In doubt with sepsis:</b> give hydrocortisone.</li>
      <li><b>Bhutan:</b> no oral hydrocortisone or fludrocortisone on NEML — prednisolone 3–5 mg/day for adults.</li>
      <li><b>Sick days:</b> double over 38 °C, triple over 39 °C; vomiting → 100 mg IM. Steroid card. Monitor clinically.</li></ul>`
  });
})();
