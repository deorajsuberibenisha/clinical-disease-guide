/* Clinical Quest upgrades, part 3 (17 Dec 2026): teaching points, source labels, learning objectives, pitfalls and fuller
   explanations for the cases in game-cases-9 to 11. Every line restates facts already in the case or its chapter. */
(function () {
  if (!window.CDG_GAME || !window.CDG_GAME.upgrade) return;
  const U = window.CDG_GAME.upgrade;

  /* ---------- set 9 ---------- */
  U("aki-potassium", {
    objectives: [
      { t: "Protect the heart and shift potassium safely, with the right insulin volume", stages: [2, 3] },
      { t: "Stage AKI and fix a pre-renal cause", stages: [5, 6, 7] },
      { t: "Choose safe analgesia and know the indications for dialysis", stages: [8, 9] },
      { t: "Restart medicines after recovery and recognise post-renal AKI", stages: [10, 11] }
    ],
    pitfalls: [
      { id: "u100", t: "Drawing Bhutan's 40 units/mL insulin with a U-100 syringe: a 2.5-fold overdose." },
      { id: "nsaid-aki", t: "Continuing NSAIDs in AKI." },
      { id: "furosemide-dry", t: "Furosemide to 'make urine' in a dry patient." },
      { id: "no-restart", t: "Never restarting RAS blockers after recovery." }
    ],
    stages: {
      2: { teach: "Hyperkalaemia with ECG changes: calcium gluconate 10% 30 mL IV over 10 minutes first; it protects the heart but does not lower potassium. Repeat the ECG.",
        opts: { "Calcium gluconate 10%": { ref: "UKKA hyperkalaemia guideline; Bhutan STG 2024 §6.6" } } },
      3: { teach: "Shift potassium: soluble insulin 10 units with 25 g glucose (Bhutan insulin is 40 units/mL, so 0.25 mL), then glucose infusion and checks for 6 hours; salbutamol only as an add-on; recheck K⁺ repeatedly.",
        opts: { "Draw 10 units with a U-100 syringe": { pit: "u100" } } },
      5: { teach: "KDIGO stages: 1 = 1.5–1.9 × baseline; 2 = 2.0–2.9 ×; 3 = 3 × or more, creatinine 4.0 mg/dL or more, or starting RRT.",
        opts: { "Stage 3": { ref: "KDIGO AKI 2012" } } },
      6: { teach: "Pre-renal AKI: fluid boluses with reassessment, stop nephrotoxic and 'sick-day' drugs (ACE inhibitor, diuretic, NSAID), strict fluid balance and daily bloods.",
        opts: { "Continue diclofenac": { pit: "nsaid-aki" }, "Furosemide to make urine": { pit: "furosemide-dry" } } },
      7: { teach: "Volume loss plus drugs that reduce kidney perfusion (NSAID constricts the afferent arteriole, ACE inhibitor dilates the efferent, diuretic adds volume loss) cause pre-renal AKI, which usually recovers within 24–72 hours.",
        opts: { "Diarrhoea bacteria infected the kidney": { why: "There is no kidney infection; volume loss and drugs cut the kidney's blood flow." } } },
      8: { teach: "In AKI use paracetamol; if an opioid is needed, small doses of oxycodone or fentanyl, because metabolites of morphine, codeine and tramadol accumulate.",
        opts: { "Diclofenac": { pit: "nsaid-aki" }, "Ibuprofen instead of diclofenac": { pit: "nsaid-aki" } } },
      9: { teach: "Dialysis indications: refractory hyperkalaemia, refractory pulmonary oedema, pH under 7.20 despite treatment, uraemic pericarditis or encephalopathy. A creatinine number alone is not." },
      10: { teach: "After recovery, plan when to restart the ACE inhibitor with a creatinine and potassium check; avoid NSAIDs with an ACE inhibitor and diuretic.",
        opts: { "Never restart it": { pit: "no-restart" } } },
      11: { teach: "Anuria with a palpable bladder is post-renal AKI: catheterise now and expect a post-obstructive diuresis that needs fluid replacement.",
        opts: { "Urinary catheter": { ref: "KDIGO 2012" } } }
    }
  });

  U("neosepsis-tsirang", {
    objectives: [
      { t: "Give the first-hour care for a newborn with danger signs", stages: [1] },
      { t: "Dose ampicillin and gentamicin correctly by age and weight", stages: [2] },
      { t: "Treat neonatal meningitis and shock", stages: [5, 6, 7] },
      { t: "Recognise duct-dependent heart disease, stop antibiotics when safe, and follow up", stages: [8, 9, 10] }
    ],
    pitfalls: [
      { id: "ceftriaxone-ca", t: "Ceftriaxone with IV calcium, or in a jaundiced newborn." },
      { id: "genta-week1", t: "Using day-8 gentamicin doses in week 1." },
      { id: "short-meningitis", t: "Stopping meningitis treatment before 14 days." },
      { id: "endless-abx", t: "Continuing antibiotics after negative cultures in a well baby." }
    ],
    stages: {
      1: { teach: "Newborn with danger signs: treat hypoglycaemia (10% dextrose 2 mL/kg), ampicillin and gentamicin IV within an hour, keep warm (36.5–37.5 °C), and expressed breast milk by NG.",
        opts: { "10% dextrose 2 mL/kg": { ref: "WHO Pocket Book 2013" }, "Ceftriaxone with IV calcium": { pit: "ceftriaxone-ca" } } },
      2: { teach: "Week 1: ampicillin 50 mg/kg every 12 hours and gentamicin 5 mg/kg once daily (3 mg/kg if under 2 kg). From day 8: gentamicin 7.5 mg/kg and ampicillin 8-hourly.",
        opts: { "Ampicillin 50 mg/kg": { ref: "WHO Pocket Book 2013" }, "Ampicillin 145 mg every 6 hours": { pit: "genta-week1" } } },
      5: { teach: "Newborns have immature immunity (low neutrophil reserve, weak complement, little maternal IgM), so sepsis spreads without a clear focus; meningitis occurs in up to a quarter of culture-positive cases.",
        opts: { "They have too many antibodies": { why: "Newborns have too few effective defences, not too many antibodies." },
          "Breast milk carries bacteria": { why: "Breast milk protects against infection; it is not the source." } } },
      6: { teach: "Neonatal meningitis: ampicillin 100 mg/kg plus cefotaxime, for at least 14 days (21 days for gram-negative organisms).",
        opts: { "Meningitis": { ref: "WHO Pocket Book 2013" }, "Stop antibiotics if the baby looks better": { pit: "short-meningitis" }, "Ceftriaxone alone": { pit: "ceftriaxone-ca" } } },
      7: { teach: "Neonatal shock: 0.9% saline 10 mL/kg over 10–20 minutes, reassess, repeat once; small, reassessed boluses." },
      8: { teach: "Collapse at days 3–14 with weak femoral pulses or cyanosis suggests duct-dependent heart disease: check pulses and pre/post-ductal SpO₂ and arrange an echo." },
      9: { teach: "If cultures are negative at 36–48 hours and the baby is well, stop the antibiotics.",
        opts: { "Continue for 14 days anyway": { pit: "endless-abx" }, "Repeat the culture daily": { why: "Daily cultures add needle sticks without changing care in a well baby." } } },
      10: { teach: "After neonatal meningitis, arrange hearing and developmental follow-up.",
        opts: { "Monthly antibiotics": { why: "No antibiotics are needed after recovery; the risks now are hearing loss and delay." },
          "A repeat lumbar puncture every month": { why: "Routine repeat LPs add no benefit; follow hearing and development instead." } } }
    }
  });

  U("af-mitral", {
    objectives: [
      { t: "Decide whether AF is unstable and control the rate", stages: [3, 4, 10] },
      { t: "Know when cardioversion is safe", stages: [5, 6] },
      { t: "Choose the right anticoagulant: warfarin in mitral stenosis, apixaban otherwise", stages: [7, 8] },
      { t: "Handle bleeding risk without withholding anticoagulation", stages: [9] }
    ],
    pitfalls: [
      { id: "cardiovert-48", t: "Cardioverting AF of more than 48 hours without 3 weeks of anticoagulation." },
      { id: "doac-ms", t: "A DOAC in moderate–severe rheumatic mitral stenosis: use warfarin." },
      { id: "aspirin-af", t: "Aspirin alone for stroke prevention in AF." },
      { id: "withhold", t: "Withholding anticoagulation for age or a high bleeding score." }
    ],
    stages: {
      3: { teach: "Emergency cardioversion is for life-threatening instability (shock, confusion, ischaemia, heart failure). She has SBP over 90 and a rate under 150: stable.",
        opts: { "No: SBP over 90": { ref: "ICMR STW: AF" }, "Yes, give adenosine": { why: "Adenosine does not treat AF; it only briefly slows AV conduction." } } },
      4: { teach: "Rate control first: a beta-blocker such as bisoprolol, aiming for a resting rate under 110. No amiodarone for long-term rate control; flecainide only in a structurally normal heart.",
        opts: { "A beta-blocker": { ref: "NICE NG196; ESC 2024" } } },
      5: { teach: "AF for more than 48 hours: rate control and 3 weeks of therapeutic anticoagulation before elective cardioversion, because of atrial thrombus.",
        opts: { "Electrical cardioversion now, no anticoagulation": { pit: "cardiovert-48" } } },
      6: { teach: "In AF, blood stagnates in the left atrial appendage, where clots form and embolise to the brain; anticoagulation prevents most AF strokes.",
        opts: { "The fast rate bursts brain vessels": { why: "The rate does not burst vessels; clots from the atrium block them." } } },
      7: { teach: "Rheumatic moderate–severe mitral stenosis with AF needs warfarin (INR 2–3), not a DOAC.",
        opts: { "Warfarin, target INR 2–3": { ref: "ESC 2024; NICE NG196" }, "Apixaban 5 mg twice daily": { pit: "doac-ms" }, "Aspirin alone": { pit: "aspirin-af" } } },
      8: { teach: "Non-valvular AF with CHA₂DS₂-VASc 2 or more: anticoagulate; apixaban 5 mg twice daily (two 2.5 mg tablets each dose; NEML 2025 lists only the 2.5 mg tablet). Never aspirin alone, never withhold for age.",
        opts: { "Apixaban 5 mg twice daily": { ref: "ESC 2024" }, "Aspirin 75 mg": { pit: "aspirin-af" }, "No anticoagulation because of his age": { pit: "withhold" } } },
      9: { teach: "A high bleeding score means fix the modifiable risks (BP, NSAIDs, alcohol), not withhold anticoagulation; apixaban dose reduction has its own criteria.",
        opts: { "Withhold anticoagulation": { pit: "withhold" } } },
      10: { teach: "AF with shock or confusion: emergency electrical cardioversion without waiting for anticoagulation (with heparin where possible)." }
    }
  });

  U("adrenal-crisis", {
    objectives: [
      { t: "Treat adrenal crisis immediately, before tests", stages: [3, 4] },
      { t: "Continue hydrocortisone and know what to do when sepsis is possible", stages: [5, 6] },
      { t: "Choose maintenance with the NEML and teach sick-day rules", stages: [7, 8, 9] },
      { t: "Give steroid cover for surgery", stages: [10] }
    ],
    pitfalls: [
      { id: "wait-cortisol", t: "Waiting for a cortisol result before hydrocortisone: crisis kills quickly." },
      { id: "stop-steroid", t: "Stopping steroids when unwell or before surgery." },
      { id: "withhold-sepsis", t: "Withholding hydrocortisone because the shock might be sepsis." }
    ],
    stages: {
      3: { teach: "Adrenal crisis: hydrocortisone 100 mg IV or IM immediately, 0.9% saline 1 L in the first hour, glucose for hypoglycaemia, monitoring, and treat the trigger. Test later.",
        opts: { "Hydrocortisone 100 mg IV": { ref: "Endocrine Society 2016 (Bornstein)" }, "Wait for the cortisol result": { pit: "wait-cortisol" } } },
      4: { teach: "Months of prednisolone suppress the body's own cortisol production; stopping suddenly leaves no cortisol to face stress: tertiary adrenal insufficiency.",
        opts: { "Heart failure": { why: "Her heart is not failing; she has no cortisol to maintain vascular tone." } } },
      5: { teach: "After the first dose: hydrocortisone 200 mg over 24 hours (infusion or 50 mg 6-hourly), then halve and step down as she recovers.",
        opts: { "200 mg over 24 hours": { ref: "Endocrine Society 2016" }, "Dexamethasone 0.5 mg daily": { why: "Dexamethasone is only a last resort and lacks mineralocorticoid action; hydrocortisone is the crisis drug." } } },
      6: { teach: "If you cannot tell septic shock from adrenal crisis, give hydrocortisone and treat sepsis too: they may coexist.",
        opts: { "Withhold steroids in sepsis": { pit: "withhold-sepsis" } } },
      7: { teach: "With no oral hydrocortisone on the NEML, restart prednisolone (3–5 mg/day is an accepted adult replacement), taper slowly, and teach sick-day rules with a steroid card.",
        opts: { "No steroids": { pit: "stop-steroid" } } },
      8: { teach: "Sick-day rules: double the dose for fever over 38 °C, triple over 39 °C, for 2–3 days; vomiting → 100 mg hydrocortisone IM/SC and hospital; always carry a steroid card.",
        opts: { "Stop the steroid when unwell": { pit: "stop-steroid" } } },
      9: { teach: "Monitor replacement clinically (weight, postural BP, energy, electrolytes), not with cortisol levels.",
        opts: { "Cortisol levels every week": { why: "Cortisol levels do not reflect replacement adequacy; clinical review does." },
          "A Synacthen test every month": { why: "Synacthen tests diagnose insufficiency; they do not monitor replacement." } } },
      10: { teach: "Major surgery, labour or ICU: hydrocortisone 100 mg IV, then 200 mg over 24 hours; never stop steroids before surgery.",
        opts: { "Stop steroids before surgery": { pit: "stop-steroid" } } }
    }
  });

  /* ---------- set 10 ---------- */
  U("tetanus-farmer", {
    objectives: [
      { t: "Diagnose tetanus clinically and give immunoglobulin, vaccine and metronidazole", stages: [2, 3, 5] },
      { t: "Control spasms safely and clean the wound under sedation", stages: [4, 6] },
      { t: "Protect the airway and treat autonomic instability", stages: [7, 8] },
      { t: "Wean sedation safely and give wound prophylaxis correctly", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "culture", t: "Waiting for a wound culture: tetanus is a clinical diagnosis." },
      { id: "tig-iv", t: "Giving tetanus immunoglobulin IV." },
      { id: "no-vaccine", t: "No vaccine after tetanus: the illness gives no immunity." },
      { id: "stop-diazepam", t: "Stopping diazepam suddenly: spasms return." }
    ],
    stages: {
      2: { teach: "Tetanus is diagnosed clinically: trismus, rigidity and painful spasms with a clear mind after a wound. Cultures are often negative.",
        opts: { "Clinically": { ref: "MSF guidelines; Yen & Thwaites 2019" }, "By wound culture only": { pit: "culture" }, "By a blood test for toxin": { why: "No routine blood test detects the toxin; the diagnosis is clinical." } } },
      3: { teach: "Treat at once: tetanus immunoglobulin 500 IU IM, Td 0.5 mL IM in another limb, metronidazole 500 mg IV 8-hourly for 7 days, and a dark, quiet room with airway equipment at the bedside.",
        opts: { "Tetanus immunoglobulin 500 IU": { ref: "MSF guidelines; CDC" }, "Td 0.5 mL": { why: "The illness gives no immunity, so active vaccination starts now, in a different limb from the immunoglobulin." }, "Tetanus immunoglobulin IV": { pit: "tig-iv" } } },
      4: { teach: "Spasms: diazepam 0.1–0.3 mg/kg by slow IV injection (60 kg = 6–18 mg), repeated every 1–4 hours, then an infusion if needed, keeping RR 12 or more. Sedation is part of treatment.",
        opts: { "Diazepam 0.1–0.3 mg/kg": { ref: "MSF guidelines" }, "Metoclopramide": { why: "Metoclopramide does not control tetanus spasms and can itself cause dystonia." } } },
      5: { teach: "Immunoglobulin neutralises only circulating toxin; toxin already bound to nerves (blocking GABA and glycine release) keeps acting until new nerve endings grow.",
        opts: { "It works only in children": { why: "Immunoglobulin works at any age; it cannot reach toxin already bound to nerves." } } },
      6: { teach: "Clean and debride the wound now, under sedation, to remove the source of toxin; touch triggers spasms." },
      7: { teach: "Prolonged spasms with laryngospasm: intubate and plan an early tracheostomy with ICU care." },
      8: { teach: "Autonomic instability (often week 2): a magnesium sulphate infusion with reflex and level checks; avoid drugs that cause sudden drops in BP.",
        opts: { "Autonomic instability": { ref: "Thwaites 2006 (Lancet) magnesium trial" } } },
      9: { teach: "Wean diazepam slowly: convert to 4 NG doses a day, then reduce by 10–20% daily.",
        opts: { "Stop it today": { pit: "stop-diazepam" }, "Double it before discharge": { why: "He is recovering; the dose must come down slowly, not up." } } },
      10: { teach: "Dirty wound with 3 or more previous doses: booster if the last dose was 5 to under 10 years ago; nothing if under 5 years; TIG plus a full course if unknown or fewer than 3 doses. Antibiotics do not prevent tetanus.",
        opts: { "One booster dose": { ref: "CDC wound management guidance" } } }
    }
  });

  U("dka-girl", {
    objectives: [
      { t: "Diagnose DKA in a child and avoid the gastroenteritis trap", stages: [2, 7] },
      { t: "Give paediatric fluids and insulin safely", stages: [3, 4, 5, 6, 8] },
      { t: "Recognise and treat cerebral oedema", stages: [9, 10] },
      { t: "Interpret late hyperchloraemic acidosis", stages: [11] }
    ],
    pitfalls: [
      { id: "gastro", t: "Calling DKA gastroenteritis in a vomiting child." },
      { id: "insulin-bolus", t: "An IV insulin bolus in a child: higher cerebral oedema risk." },
      { id: "bicarb", t: "Bicarbonate for DKA acidosis without a strict indication." },
      { id: "ct-first", t: "CT before treating suspected cerebral oedema." }
    ],
    stages: {
      2: { teach: "Child DKA: glucose over 200 mg/dL, pH under 7.3 and ketones; severe if pH is under 7.1. Vomiting and abdominal pain make it easy to misdiagnose as gastroenteritis.",
        opts: { "Severe DKA": { ref: "ISPAD 2022 (Glaser)" }, "Gastroenteritis with dehydration": { pit: "gastro" } } },
      3: { teach: "Without shock: 0.9% saline 10 mL/kg over 30–60 minutes (20 mL/kg only for shock). Fear of fluids must not cause under-resuscitation (PECARN FLUID).",
        opts: { "0.9% saline 10 mL/kg": { ref: "ISPAD 2022; PECARN FLUID 2018" } } },
      4: { teach: "Replace the deficit evenly over 48 hours plus maintenance, add potassium once she passes urine, and do not add urine output to the replacement." },
      5: { teach: "Insulin 0.05–0.1 unit/kg/h by pump, started at least 1 hour after fluids, with no IV bolus.",
        opts: { "Soluble insulin 0.05–0.1": { ref: "ISPAD 2022" }, "IV bolus 0.1 unit/kg": { pit: "insulin-bolus" } } },
      6: { teach: "Bicarbonate only for pH under 6.9 with poor cardiac contractility or life-threatening hyperkalaemia; it raises cerebral oedema risk.",
        opts: { "Yes, to correct the pH fast": { pit: "bicarb" }, "Yes, orally": { why: "Oral bicarbonate has no role in DKA; insulin and fluid correct the acidosis." } } },
      7: { teach: "Insulin deficiency plus counter-regulatory hormones drive ketogenesis; ketoacids cause the acidosis while osmotic diuresis dehydrates her.",
        opts: { "Kidney failure": { why: "Her kidneys are not the main cause; ketoacids from insulin deficiency are." }, "Too much sugar in her diet": { why: "Diet does not cause DKA; lack of insulin does." } } },
      8: { teach: "When glucose falls below 250 mg/dL, add 5% dextrose and keep the insulin running until the acidosis resolves." },
      9: { teach: "Headache, falling pulse, rising BP, confusion or incontinence during DKA treatment mean cerebral oedema: mannitol 0.5–1 g/kg or 3% saline 2.5–5 mL/kg at once, reduce fluids by a third, then image.",
        opts: { "Cerebral oedema": { ref: "ISPAD 2022; Muir 2004" }, "CT head first": { pit: "ct-first" } } },
      10: { teach: "Hourly glucose, neuro observations (half-hourly if under 5 or severe), fluid balance and corrected sodium: a falling corrected sodium warns of cerebral oedema." },
      11: { teach: "After saline resuscitation, a low bicarbonate with high chloride and no ketones is hyperchloraemic (normal anion gap) acidosis: expected, not treatment failure." }
    }
  });

  U("dengue-boy", {
    objectives: [
      { t: "Recognise compensated shock in a child", stages: [2, 4] },
      { t: "Give the right bolus and step fluids down", stages: [3, 5] },
      { t: "Use safe antipyretics and recognise bleeding and overload", stages: [6, 7, 8] },
      { t: "Know who to admit and when to discharge", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "bp-normal", t: "Reassuring yourself with a normal systolic BP in a child: it falls late, then suddenly." },
      { id: "nsaid-im", t: "Ibuprofen, aspirin or IM injections in dengue." },
      { id: "fluid-recovery", t: "Continuing IV fluid in the recovery phase: overload." }
    ],
    stages: {
      2: { teach: "Compensated shock in a child: narrow pulse pressure, cool hands and slow refill with a normal systolic BP, in the critical phase as the fever falls.",
        opts: { "Dengue with compensated shock": { ref: "WHO 2009; Bhutan dengue guideline" }, "Recovering": { why: "Days 3–7 as the fever falls are the danger window, not recovery." } } },
      3: { teach: "Compensated shock in a child: crystalloid 10–20 mL/kg over 1 hour, with haematocrit before and after.",
        opts: { "Crystalloid 10–20 mL/kg": { ref: "WHO 2009" } } },
      4: { teach: "Children keep the systolic BP up by constricting vessels and raising heart rate; the pulse pressure narrows first, and the BP falls late and suddenly.",
        opts: { "He is not in shock": { pit: "bp-normal" }, "The machine is wrong": { why: "The reading is real; children hold their systolic BP until late." }, "Dengue raises BP": { why: "Dengue does not raise BP; compensation keeps it normal while shock develops." } } },
      5: { teach: "When improved, step down gradually (10, 7, 5, 3 mL/kg/h) guided by haematocrit and vital signs; never stop suddenly, never run high rates for days." },
      6: { teach: "Paracetamol 10–15 mg/kg 6-hourly (maximum 60 mg/kg/day) is the only antipyretic; no ibuprofen, aspirin, IM injections or steroids.",
        opts: { "Paracetamol 10–15 mg/kg": { ref: "Bhutan dengue guideline" }, "Ibuprofen": { pit: "nsaid-im" }, "IM diclofenac": { pit: "nsaid-im" } } },
      7: { teach: "Unresolved shock with a falling haematocrit means bleeding: packed cells 5–10 mL/kg or whole blood 10–20 mL/kg." },
      8: { teach: "Recovery phase: leaked fluid returns, causing puffy eyes, fast breathing and crackles; stop IV fluids, and give furosemide 1 mg/kg if the BP is normal.",
        opts: { "More IV fluid": { pit: "fluid-recovery" }, "Antibiotics for pneumonia": { why: "The crackles come from returning fluid, not infection." } } },
      9: { teach: "Admit all infants, any warning sign (abdominal pain, persistent vomiting, liver over 2 cm, lethargy, bleeding), and children with chronic illness or malnutrition." },
      10: { teach: "Discharge criteria: no fever for 48 hours, eating and active, rising platelets, and a stable haematocrit without IV fluids.",
        opts: { "No fever for 48 hours": { why: "48 hours without fever means the critical phase is over." }, "Eating and active": { why: "Eating and playing show he has recovered clinically." },
          "Rising platelets": { why: "A rising count shows marrow recovery; it need not be normal." }, "Stable haematocrit without IV fluids": { why: "A stable haematocrit off fluids shows the leak has stopped." } } }
    }
  });

  U("uti-infant", {
    objectives: [
      { t: "Collect a valid urine sample and diagnose febrile UTI", stages: [2, 4] },
      { t: "Choose oral or IV treatment by age and illness", stages: [5, 8] },
      { t: "Know why febrile UTIs matter and when to investigate", stages: [6, 7, 10] },
      { t: "Prevent recurrence", stages: [9] }
    ],
    pitfalls: [
      { id: "bag", t: "A urine bag sample: a positive result cannot diagnose UTI." },
      { id: "teething", t: "Blaming fever on teething." },
      { id: "amox-blind", t: "Amoxicillin without culture where resistance is high." },
      { id: "young-oral", t: "Oral treatment at home for an infant under 3 months." }
    ],
    stages: {
      2: { teach: "Clean catch is the first choice at all ages; catheter if it fails. A bag sample cannot diagnose UTI. Culture before antibiotics.",
        opts: { "Clean catch": { ref: "NICE NG224; AAP 2011" }, "A urine bag": { pit: "bag" } } },
      4: { teach: "Any febrile UTI in an infant is treated as pyelonephritis (upper tract).",
        opts: { "Teething fever": { pit: "teething" } } },
      5: { teach: "Well infants over 3 months who can take oral medicine: oral cefixime 8 mg/kg once daily for 7–10 days; oral and IV give equal outcomes. Amoxicillin only if culture shows sensitivity.",
        opts: { "Oral cefixime 8 mg/kg": { ref: "Cochrane (Strohmeier 2014); ISPN" }, "Amoxicillin 15 mg/kg": { pit: "amox-blind" } } },
      6: { teach: "Infected urine reaching a growing kidney can scar it, especially with delayed treatment, leading later to hypertension and proteinuria.",
        opts: { "UTIs spread to the lungs": { why: "Kidney infection does not spread to the lungs; the risk is kidney scarring." },
          "All children with a UTI need surgery": { why: "Most children need antibiotics only; surgery is for specific anomalies." } } },
      7: { teach: "No improvement after 48 hours makes it an atypical UTI: admit, check the culture, and ultrasound for obstruction or abscess." },
      8: { teach: "Under 3 months: admit, IV ampicillin plus gentamicin (or cefotaxime), blood and urine cultures. Never ceftriaxone with calcium-containing fluids.",
        opts: { "Oral cefixime at home": { pit: "young-oral" } } },
      9: { teach: "Recurrent UTIs with holding and constipation: treat bladder and bowel dysfunction (constipation, timed voiding, good fluids) first; refer 3 or more UTIs.",
        opts: { "Lifelong antibiotics for all": { why: "Prophylaxis is a paediatrician's decision for selected children (RIVUR)." }, "Nothing: UTIs are normal": { why: "Recurrent UTIs need a cause found and treated." } } },
      10: { teach: "In a baby boy with UTI, a poor stream or palpable bladder suggests posterior urethral valves: image during the illness and refer.",
        opts: { "Fever": { why: "Fever occurs in any febrile UTI and does not point to an obstruction." }, "Being breastfed": { why: "Breastfeeding is protective and does not suggest an anomaly." } } }
    }
  });

  /* ---------- set 11 ---------- */
  U("meningitis-infant", {
    objectives: [
      { t: "Give antibiotics and dexamethasone in the first hour at the right doses", stages: [1] },
      { t: "Read the CSF and explain why infants lack neck stiffness", stages: [3, 4] },
      { t: "Treat seizures and choose the duration by organism", stages: [5, 6] },
      { t: "Cover the young infant, protect contacts and follow up hearing", stages: [7, 8, 9] }
    ],
    pitfalls: [
      { id: "lp-first", t: "Waiting for the LP before the first antibiotic dose." },
      { id: "restrict", t: "Restricting fluids routinely." },
      { id: "no-listeria", t: "Ceftriaxone alone under 3 months: Listeria and GBS need ampicillin." },
      { id: "late-hearing", t: "Leaving the hearing test until school age." }
    ],
    stages: {
      1: { teach: "First hour: blood culture and glucose, ceftriaxone 100 mg/kg IV (maximum 4 g), and dexamethasone 0.15 mg/kg with or before the first antibiotic (over 3 months). Full maintenance fluids.",
        opts: { "Ceftriaxone 100 mg/kg": { ref: "WHO Pocket Book 2013; NICE NG240" }, "Dexamethasone 0.15 mg/kg": { ref: "Cochrane (Brouwer 2015)" }, "Wait for the lumbar puncture": { pit: "lp-first" }, "Restrict fluids to two-thirds": { pit: "restrict" } } },
      3: { teach: "Bacterial CSF: neutrophils, high protein and a CSF:blood glucose ratio under 0.4; normal over 3 months is under 5 cells." },
      4: { teach: "An infant's open fontanelle and sutures let the skull expand, so neck stiffness is often missing under about 18 months; the fontanelle bulges instead.",
        opts: { "Paracetamol hides neck stiffness": { why: "Paracetamol does not abolish meningism; the open skull explains its absence." },
          "Pneumococcus never causes neck stiffness": { why: "Pneumococcus can cause neck stiffness; infants often lack it because the skull can expand." } } },
      5: { teach: "Seizure in meningitis: diazepam 0.3 mg/kg IV (or 0.5 mg/kg rectally, or buccal midazolam 0.3 mg/kg) and check glucose; no LP while fitting or within 30 minutes after." },
      6: { teach: "Duration by organism: meningococcus 5–7 days, pneumococcus 10–14 days, GBS 14 days, gram-negative or Listeria 21 days.",
        opts: { "10–14 days": { ref: "NICE NG240" }, "12 months": { why: "Twelve months is the TB meningitis course; pneumococcus needs 10–14 days." } } },
      7: { teach: "After bacterial meningitis: a formal hearing test within 4 weeks (profound loss needs urgent cochlear implant referral), plus development and seizure follow-up.",
        opts: { "Hearing test at school age": { pit: "late-hearing" }, "A repeat LP at 6 months": { why: "Repeat LPs add nothing after recovery; hearing and development need follow-up." } } },
      8: { teach: "Under 3 months: cefotaxime plus ampicillin to cover Listeria and GBS; dexamethasone is for over 3 months.",
        opts: { "Ceftriaxone alone": { pit: "no-listeria" } } },
      9: { teach: "Meningococcal contacts: single-dose ciprofloxacin by age (250 mg at 5–11 years) or rifampicin for 2 days, and notify the DPHO/CMO.",
        opts: { "Ceftriaxone for 7 days": { why: "Contact prophylaxis is a single dose, not a treatment course." }, "Dexamethasone": { why: "Dexamethasone has no role in prophylaxis." } } }
    }
  });

  U("malaria-boy", {
    objectives: [
      { t: "Classify severe malaria in a child and correct hypoglycaemia", stages: [3, 4] },
      { t: "Give artesunate at the child dose and transfuse correctly", stages: [5, 6] },
      { t: "Avoid fluid boluses and explain acidotic breathing", stages: [7, 8] },
      { t: "Add antibiotic cover and meet programme duties", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "adult-dose", t: "Using 2.4 mg/kg artesunate in a child under 20 kg: 3 mg/kg is needed." },
      { id: "bolus", t: "Fluid boluses in a febrile child without shock (FEAST)." },
      { id: "no-abx", t: "No antibiotic cover in a drowsy child with severe malaria." }
    ],
    stages: {
      3: { teach: "Severe falciparum malaria in a child: prostration, more than 2 convulsions, hypoglycaemia, Hb under 7 or acidotic breathing; any one is enough.",
        opts: { "Severe falciparum malaria": { ref: "WHO malaria guidelines; Bhutan malaria guideline" } } },
      4: { teach: "Hypoglycaemia (under 54 mg/dL under 5 years): 10% dextrose 2–5 mL/kg IV, then glucose-containing maintenance, rechecked often.",
        opts: { "10% dextrose 2–5 mL/kg": { ref: "WHO Pocket Book 2013" } } },
      5: { teach: "Artesunate 3 mg/kg under 20 kg (2.4 mg/kg from 20 kg) IV or IM at 0, 12 and 24 hours, then daily, followed by a full oral ACT course.",
        opts: { "Artesunate 3 mg/kg": { ref: "AQUAMAT (Dondorp 2010); WHO" }, "Artesunate 2.4 mg/kg": { pit: "adult-dose" } } },
      6: { teach: "Transfuse for Hb under 7 with distress, or under 5: screened packed cells 10 mL/kg or whole blood 20 mL/kg.",
        opts: { "Platelets": { why: "Platelets do not treat anaemia; red cells do." } } },
      7: { teach: "Without shock, give maintenance fluid only; boluses harmed febrile children without shock in FEAST.",
        opts: { "Maintenance only": { ref: "FEAST (Maitland 2011)" }, "20 mL/kg bolus": { pit: "bolus" } } },
      8: { teach: "Deep breathing with a clear chest is metabolic acidosis from anaemia and sequestration: treat the malaria, give glucose and transfuse.",
        opts: { "Anxiety": { why: "Deep, laboured breathing in a sick child is acidosis, not anxiety." }, "Fluid overload": { why: "He has had no excess fluid; the breathing reflects acidosis." } } },
      9: { teach: "Bacteraemia is common with severe malaria: give ceftriaxone when bacterial infection cannot be excluded, especially in coma or shock.",
        opts: { "Never with malaria": { pit: "no-abx" } } },
      10: { teach: "Programme duties: notify the VDCP, directly observed doses, follow-up smears (Pf day 0, 1, 2, 28) and a dried blood spot to RCDC.",
        opts: { "Notify VDCP": { why: "Every case is notified in Bhutan's elimination phase." }, "Directly observed doses": { why: "Observed doses make sure the full course is taken." },
          "Follow-up smears": { why: "Smears on days 1, 2 and 28 confirm clearance and detect recrudescence." }, "Dried blood spot to RCDC": { why: "The spot confirms the species and checks resistance markers." } } }
    }
  });

  U("ptx-copd", {
    objectives: [
      { t: "Classify a secondary pneumothorax by reserve, not size", stages: [2, 3, 9] },
      { t: "Recognise tension and decompress on the correct side", stages: [4] },
      { t: "Manage the drain, pain and a persistent air leak", stages: [5, 6, 7] },
      { t: "Plan prevention of recurrence", stages: [8] }
    ],
    pitfalls: [
      { id: "size", t: "Judging a secondary pneumothorax by its size: reserve matters more." },
      { id: "xray-tension", t: "An X-ray before decompressing a tension pneumothorax." },
      { id: "clamp", t: "Clamping a bubbling drain: tension can return." },
      { id: "morphine-co2", t: "Large opioid doses with hypercapnia." }
    ],
    stages: {
      2: { teach: "Secondary pneumothorax (underlying lung disease, age 50 or over with smoking, or significant hypoxia) is high risk: chest drain and admission.",
        opts: { "High-risk secondary": { ref: "BTS 2023 pleural guideline" }, "Small pneumothorax: send home": { pit: "size" } } },
      3: { teach: "With no lung reserve, even a small rim causes hypoxia: reserve matters more than size.",
        opts: { "Small ones always become tension": { why: "Most do not; the danger is that he has no reserve to lose." }, "The rim is measured wrongly": { why: "The measurement is fine; his lungs simply cannot spare any volume." } } },
      4: { teach: "Tension is a clinical diagnosis (hypotension, tracheal shift away, full neck veins, hypoxia): decompress the affected side now, without an X-ray, then insert a drain.",
        opts: { "Needle decompression on the left": { ref: "ATLS 10th ed.; BTS 2023" }, "Repeat chest X-ray first": { pit: "xray-tension" } } },
      5: { teach: "A small-bore drain to an underwater seal; never clamp a bubbling drain; routine suction has no proven benefit; remove only when the leak stops and the lung is up.",
        opts: { "Clamp it overnight": { pit: "clamp" } } },
      6: { teach: "Pleuritic pain with hypercapnia: regular paracetamol; morphine only titrated with care.",
        opts: { "Morphine 15 mg IM": { pit: "morphine-co2" }, "Diazepam": { why: "Diazepam does not relieve pleuritic pain and depresses breathing." } } },
      7: { teach: "An air leak beyond 5–7 days needs surgical advice; blood patch or endobronchial valves if surgery is not possible.",
        opts: { "Clamp and see": { pit: "clamp" } } },
      8: { teach: "About 1 in 5 recur; after a first secondary pneumothorax that decompensated badly, chemical pleurodesis can be considered.",
        opts: { "Start inhaled steroids": { why: "Inhaled steroids do not prevent pneumothorax recurrence." } } },
      9: { teach: "Primary spontaneous pneumothorax with minimal symptoms: conservative care regardless of size, if the patient can return; 94% re-expand by 8 weeks.",
        opts: { "Conservative care": { ref: "Brown 2020 (NEJM); BTS 2023" }, "Pleurodesis now": { why: "Pleurodesis is not offered after a first primary episode." } } }
    }
  });

  U("pertussis-baby", {
    objectives: [
      { t: "Suspect pertussis in an infant with apnoea and admit", stages: [1, 2] },
      { t: "Give the right antibiotic and dose, and solve the NEML supply gap", stages: [3, 4, 10] },
      { t: "Give supportive care and explain the long cough", stages: [5, 6, 7] },
      { t: "Treat the household and advise on school return", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "wait-test", t: "Waiting for a test before treating or admitting." },
      { id: "adult-tablet", t: "Giving an infant an adult azithromycin dose." },
      { id: "cough-syrup", t: "Cough syrups, salbutamol or steroids for pertussis." },
      { id: "contacts", t: "Treating only the coughing contact instead of the whole household." }
    ],
    stages: {
      1: { teach: "Apnoea or cyanotic spells with any cough in an infant is pertussis until proven otherwise, especially with a coughing contact.",
        opts: { "Pertussis until proven otherwise": { ref: "Bhutan STG 2024 §8.1.6; CDC" } } },
      2: { teach: "Admit every infant under 6 months with suspected pertussis, and anyone with apnoea or cyanosis, with pulse oximetry and apnoea monitoring.",
        opts: { "Admit only if the test is positive": { pit: "wait-test" } } },
      3: { teach: "Azithromycin 10 mg/kg once daily for 5 days is first choice in young infants (5 kg = 50 mg).",
        opts: { "Azithromycin 10 mg/kg": { ref: "CDC; Tiwari 2005 (MMWR)" }, "Azithromycin 500 mg": { pit: "adult-tablet" } } },
      4: { teach: "NEML 2025 has no oral azithromycin suspension: ask the hospital pharmacy or VPDP for it, or give IV azithromycin. Never crush an adult tablet.",
        opts: { "Crush an adult 500 mg tablet": { pit: "adult-tablet" } } },
      5: { teach: "Supportive care: oxygen for hypoxia, gentle suction, small frequent or NG feeds, a calm room. No cough medicines, salbutamol or steroids.",
        opts: { "Cough syrup and salbutamol": { pit: "cough-syrup" }, "Steroids": { pit: "cough-syrup" } } },
      6: { teach: "Pertussis toxins damage the ciliated airway lining, which takes weeks to heal: antibiotics shorten infectiousness, not an established cough.",
        opts: { "The antibiotic failed": { why: "The antibiotic has cleared the bacteria; the cough comes from damaged airway lining." }, "Asthma": { why: "This is post-pertussis airway damage, not asthma." },
          "She is reinfected daily": { why: "She is not reinfected; the lining takes weeks to heal." } } },
      7: { teach: "Start treatment at once; send blood to RCDC and a CBC (high lymphocytes support pertussis). Never wait for results.",
        opts: { "Wait for the result before treating": { pit: "wait-test" } } },
      8: { teach: "Every household contact gets the same antibiotic course by age and weight; notify through NEWARS and update vaccines.",
        opts: { "Only the brother": { pit: "contacts" } } },
      9: { teach: "Droplet precautions until 5 days of antibiotics are done; then school is safe even if the cough continues.",
        opts: { "After 5 days of antibiotics": { ref: "CDC" }, "After 6 weeks": { why: "He stops being infectious after 5 days of antibiotics." } } },
      10: { teach: "Under 1 month only azithromycin is safe: erythromycin carries a pyloric stenosis risk and co-trimoxazole is contraindicated under 2 months.",
        opts: { "Clarithromycin": { why: "Clarithromycin is not recommended under 1 month." } } }
    }
  });

})();
