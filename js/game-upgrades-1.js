/* Clinical Quest upgrades, part 1 (17 Dec 2026): teaching points, source labels, learning objectives, pitfalls and fuller
   explanations for the cases in game-cases-1 to 4. Every line restates facts already in the case or its chapter. */
(function () {
  if (!window.CDG_GAME || !window.CDG_GAME.upgrade) return;
  const U = window.CDG_GAME.upgrade;

  /* ---------- set 1 ---------- */
  U("dengue-shock", {
    objectives: [
      { t: "Recognise the critical phase of dengue: shock as the fever falls", stages: [4, 5] },
      { t: "Define compensated shock and give the right first fluid", stages: [6, 7] },
      { t: "Step fluids down, and recognise bleeding and recovery-phase overload", stages: [8, 9, 10] },
      { t: "Discharge safely and teach prevention", stages: [11, 12] }
    ],
    pitfalls: [
      { id: "afebrile-home", t: "Sending a patient home because the fever has gone: defervescence is the danger time." },
      { id: "nsaid", t: "NSAIDs for dengue aches: bleeding and gastritis." },
      { id: "platelets", t: "Platelet transfusion for a low count without bleeding: no benefit, more adverse events." },
      { id: "fluid-excess", t: "Too much fluid for too long: pulmonary oedema when the leak stops." }
    ],
    stages: {
      3: { teach: "Fever in southern Bhutan has several treatable causes: dengue, scrub typhus, malaria, leptospirosis and enteric fever. Look for the clue that separates them." },
      4: { teach: "Group C (compensated shock): warning signs plus a narrow pulse pressure (20 mmHg or less) or slow capillary refill, with a normal systolic BP.",
        opts: { "Dengue, critical phase": { ref: "Bhutan dengue guideline; WHO 2009" }, "Recovering dengue": { pit: "afebrile-home" } } },
      5: { teach: "Around defervescence, endothelial dysfunction makes capillaries leak plasma for 24–48 hours. The rising haematocrit measures the leak; the low platelets rarely cause the shock.",
        opts: { "Endothelial dysfunction": { ref: "Simmons 2012 (NEJM)" } } },
      6: { teach: "Compensated shock: normal systolic BP with a fast pulse and a pulse pressure of 20 mmHg or less, or cold extremities and slow capillary refill. Hypotensive shock is later.",
        opts: { "Normal systolic BP": { why: "This is the Bhutan guideline definition: the body still holds the systolic pressure by tightening the vessels, so the narrow pulse pressure and cold skin are the early warning.", ref: "Bhutan dengue guideline" },
          "Platelets under 20,000": { why: "The platelet count reflects marrow suppression and consumption; it does not define shock." } } },
      7: { opts: { "Ringer's lactate": { ref: "Bhutan dengue guideline; WHO 2009" }, "Haematocrit before and after": { why: "A haematocrit before and after the fluid shows whether the leak is still active and guides every change in rate." },
          "Vital signs every 15–30": { why: "Pulse, BP, capillary refill and urine output every 15–30 minutes tell you whether the shock is responding." },
          "Platelet transfusion": { pit: "platelets", ref: "Lye 2017 (Lancet)" }, "Ibuprofen": { pit: "nsaid" }, "IV dexamethasone": { ref: "Cochrane 2014" } } },
      8: { teach: "When shock improves, step the fluid down gradually (5–7, then 3–5, then 2–3 mL/kg/h), guided by the haematocrit and vital signs; give the least fluid that keeps good perfusion.",
        opts: { "Keep 10 mL/kg/h": { pit: "fluid-excess" }, "Increase to 20 mL/kg/h": { pit: "fluid-excess" } } },
      9: { teach: "Shock with a FALLING haematocrit means bleeding: transfuse packed cells 5 mL/kg or whole blood 10 mL/kg rather than giving more crystalloid." },
      10: { teach: "The recovery phase: leaked fluid returns over 48–72 hours, with diuresis, a slower pulse and the 'islands of white' rash. Stop IV fluids; furosemide if overloaded and the BP allows.",
        opts: { "Pneumonia: start IV ceftriaxone": { why: "The crackles appear with the diuresis and recovery rash: they are reabsorbed fluid, not infection." }, "Platelet transfusion": { why: "Platelets play no part in fluid overload; the problem is too much fluid in the lungs." } } },
      11: { teach: "Discharge criteria (Bhutan): no fever for 48 hours without antipyretics, clinical improvement, a rising platelet count, and a stable haematocrit without IV fluids.",
        opts: { "No fever for 48 hours": { why: "48 hours without fever, without antipyretics, shows the critical phase is over." }, "A rising platelet count": { why: "A rising count shows the marrow is recovering; it does not need to be normal." },
          "Platelets above 150,000": { why: "Waiting for a normal count keeps patients in hospital needlessly; a rising trend is enough." }, "A negative NS1 test": { why: "NS1 reflects the early febrile phase and is not used to decide discharge." } } },
      12: { teach: "Dengue is carried by the day-biting Aedes mosquito, which breeds in clean water in containers around homes. Remove standing water weekly and protect against daytime bites; notify immediately." }
    }
  });

  U("scrub-eschar", {
    objectives: [
      { t: "Recognise scrub typhus from the eschar and the history", stages: [3, 4] },
      { t: "Explain why beta-lactams fail and choose the right antibiotic", stages: [5, 7] },
      { t: "Counsel on doxycycline and treat severe disease and pregnancy correctly", stages: [8, 9, 10] }
    ],
    pitfalls: [
      { id: "betalactam", t: "Using penicillins or cephalosporins: they never work against Orientia." },
      { id: "stop-early", t: "Stopping doxycycline when the fever goes: continue for at least 3 days after." },
      { id: "doxy-preg", t: "Doxycycline in pregnancy: use azithromycin and involve obstetrics." }
    ],
    stages: {
      3: { teach: "Acute fever after field work has a short list: scrub typhus, dengue, leptospirosis, enteric fever and other rickettsioses. An eschar points to scrub typhus." },
      4: { teach: "Mild to moderate scrub typhus: an eschar or a positive test, with no organ dysfunction (no pneumonitis, AKI, liver failure, meningoencephalitis, low BP or DIC).",
        opts: { "Scrub typhus, mild to moderate": { ref: "Bhutan scrub typhus guideline 2025" }, "Partly treated bacterial sepsis": { pit: "betalactam" },
          "Severe scrub typhus": { why: "Severe disease means organ dysfunction: pneumonitis, AKI, liver failure, meningoencephalitis, hypotension or DIC. She has none." } } },
      5: { teach: "Orientia lives inside cells and lacks the usual cell wall, so penicillins, cephalosporins and aminoglycosides do not work. Doxycycline and azithromycin reach it." },
      6: { teach: "Larval trombiculid mites (chiggers) in shady, moist vegetation bite people working in fields; the eschar marks the bite. There is no person-to-person spread." },
      7: { teach: "Doxycycline 100 mg twice daily for 7–10 days is first line; azithromycin is the alternative and the pregnancy choice. Continue for at least 3 days after the fever settles.",
        opts: { "Doxycycline 100 mg": { ref: "Bhutan 2025 guideline; STG 2024 §8.1.3" }, "Ceftriaxone 2 g IV": { pit: "betalactam" }, "Continue amoxicillin": { pit: "betalactam" }, "Gentamicin": { why: "Aminoglycosides do not reach the bacteria inside cells; scrub typhus does not respond." } } },
      8: { teach: "Doxycycline counselling: take it with water, sitting upright and not at bedtime (oesophageal ulcers); the fever should settle within about 48 hours; complete the course.",
        opts: { "Stop as soon as the fever goes": { pit: "stop-early", why: "Stopping when the fever goes risks relapse: continue for at least 3 days after it settles." },
          "Her family must be isolated": { why: "Scrub typhus comes from mite bites; there is no person-to-person spread, so isolation is not needed." } } },
      9: { teach: "Severe scrub typhus: admit, IV doxycycline plus IV azithromycin (INTREST trial), oxygen and organ support, with conservative fluids because the lungs leak.",
        opts: { "Admit: IV doxycycline plus IV azithromycin": { ref: "INTREST (Varghese 2023); Bhutan 2025 guideline" } } },
      10: { teach: "In pregnancy, scrub typhus is linked to miscarriage and preterm birth: give azithromycin 500 mg once daily for 7 days and involve obstetrics.",
        opts: { "Azithromycin 500 mg": { ref: "Bhutan 2025 guideline" }, "Doxycycline 100 mg twice daily": { pit: "doxy-preg", why: "Doxycycline is avoided in pregnancy; azithromycin is the choice." } } }
    }
  });

  U("cap-smoker", {
    objectives: [
      { t: "Keep the important differentials in mind, including TB and cancer", stages: [3, 4] },
      { t: "Score severity with CURB-65 and decide where to treat", stages: [5, 9] },
      { t: "Choose the antibiotic and the length of the course", stages: [7, 8] },
      { t: "Recognise effusion and arrange follow-up", stages: [10, 11] }
    ],
    pitfalls: [
      { id: "overtreat", t: "Admitting a CURB-65 0 patient for IV antibiotics: over-treatment." },
      { id: "no-abx", t: "Calling lobar pneumonia viral and withholding antibiotics." },
      { id: "no-xray", t: "No 6-week X-ray in a smoker over 50: an underlying cancer is missed." }
    ],
    stages: {
      3: { teach: "In a smoker with fever and consolidation, keep TB (always in South Asia), pulmonary embolism, an obstructing lung cancer and heart failure in mind." },
      4: { teach: "Community-acquired pneumonia starts outside hospital; hospital-acquired needs onset 48 hours or more after admission. Abrupt lobar consolidation is most often pneumococcal." },
      5: { teach: "CURB-65: Confusion, Urea over 7 mmol/L, Respiratory rate 30 or more, BP under 90 systolic or 60 diastolic or less, age 65 or over. 0–1: home; 2: consider admission; 3 or more: severe.",
        opts: { "0": { ref: "BTS 2009 (Lim)" } } },
      6: { teach: "Pus-filled alveoli are still perfused but not ventilated: a right-to-left shunt. That is why SpO₂ falls and why oxygen corrects it.",
        opts: { "The bacteria consume oxygen": { why: "Bacteria do not use up the blood's oxygen; the hypoxaemia comes from blood passing unventilated alveoli." } } },
      7: { teach: "CURB-65 0–1: treat at home with amoxicillin (ATS/IDSA 1 g three times daily; Bhutan STG 500 mg three times daily for 7 days), paracetamol and safety-net advice.",
        opts: { "Treat at home": { ref: "BTS 2009" }, "Amoxicillin 1 g": { ref: "ATS/IDSA 2019 (Metlay); Bhutan STG 2024 §3.1" }, "Admit for IV ceftriaxone": { pit: "overtreat" }, "No antibiotic": { pit: "no-abx" } } },
      8: { teach: "At least 5 days, stopping when afebrile for 48–72 hours and stable (ATS/IDSA); the Bhutan STG gives 7 days. The X-ray clears weeks after the patient does.",
        opts: { "At least 5 days": { ref: "ATS/IDSA 2019" }, "2 days": { why: "Two days does not clear the infection; relapse and complications follow." } } },
      9: { teach: "CURB-65 of 3 or more is severe pneumonia: admit, consider ICU, and give IV ceftriaxone plus a macrolide without waiting for cultures." },
      10: { teach: "Persistent fever with a new effusion needs a diagnostic tap for pH; an empyema must be drained, as antibiotics alone do not clear it.",
        opts: { "Add steroids": { why: "Steroids have no role in a parapneumonic effusion; the fluid must be sampled." } } },
      11: { teach: "In a smoker over 50, repeat the chest X-ray at 6 weeks to confirm clearing and exclude an underlying cancer, and help him stop smoking.",
        opts: { "A repeat chest X-ray at 6 weeks": { ref: "BTS 2009" }, "None if he feels well": { pit: "no-xray" }, "Long-term antibiotics": { why: "Antibiotics after recovery add resistance and side effects without benefit." } } }
    }
  });

  /* ---------- set 2 ---------- */
  U("dka-young", {
    objectives: [
      { t: "Diagnose DKA, calculate the anion gap and grade the severity", stages: [3, 4, 5] },
      { t: "Start fluids, fixed-rate insulin and potassium safely", stages: [6, 7, 8] },
      { t: "Adjust insulin with dextrose and recognise cerebral oedema", stages: [9, 10] },
      { t: "Know when DKA has resolved, switch to subcutaneous insulin and teach sick-day rules", stages: [11, 12, 13] }
    ],
    pitfalls: [
      { id: "k-first", t: "Starting insulin with potassium under 3.5: insulin drives it lower and can stop the heart." },
      { id: "stop-insulin", t: "Stopping insulin when the glucose falls: ketoacidosis returns. Add dextrose instead." },
      { id: "gap", t: "Stopping the drip before giving basal insulin: a gap without insulin restarts ketosis." },
      { id: "sick-day", t: "Stopping insulin when vomiting: the commonest trigger of DKA." }
    ],
    stages: {
      3: { teach: "A high-anion-gap acidosis has a short differential: ketoacidosis (diabetic or alcoholic), lactic acidosis, toxic alcohols or salicylates, and uraemia." },
      4: { teach: "Anion gap = Na − (Cl + HCO₃). Normal is about 12; a high gap means unmeasured acids such as ketones.",
        opts: { "25": { ref: "ADA/EASD/JBDS 2024 consensus (Umpierrez)" }, "41": { why: "131 − 98 = 33, and the bicarbonate (8) must be subtracted too: 25." } } },
      5: { teach: "Grade DKA by the worse marker: bicarbonate under 10 or pH under 7.0 is severe. HHS has glucose usually over 600 mg/dL without significant ketoacidosis.",
        opts: { "Severe DKA": { ref: "2024 hyperglycaemic crises consensus" } } },
      6: { teach: "Acidosis and lack of insulin shift potassium out of cells, so the serum level looks normal or high while the body is depleted. Insulin pushes it back in: know the potassium before you start." },
      7: { teach: "First hour: 0.9% saline or Ringer's 500–1,000 mL/h, fixed-rate IV insulin 0.1 unit/kg/h, potassium by level (none if 5.0 or more), and treat the trigger. Bicarbonate only if pH is under 7.0.",
        opts: { "0.9% saline": { ref: "JBDS 2023; Bhutan STG 2024 §5.4" }, "Fixed-rate IV soluble insulin": { ref: "2024 consensus" }, "10 units of insulin IV stat": { pit: "stop-insulin" } } },
      8: { teach: "Potassium under 3.5: replace it first (10 mmol/h through a large vein with a monitor; never as a push; faster, up to 20 mmol/h, only with a central line) and hold the insulin until it rises.",
        opts: { "Start insulin anyway": { pit: "k-first" } } },
      9: { teach: "When glucose falls below about 250 mg/dL but ketones persist, add 5–10% dextrose and reduce the insulin to 0.05 unit/kg/h. Never stop the insulin until the DKA has resolved.",
        opts: { "Stop the insulin": { pit: "stop-insulin" } } },
      10: { teach: "Headache and falling consciousness during treatment suggest cerebral oedema, especially in the young: mannitol, slower fluids, and avoid rapid falls in osmolality." },
      11: { teach: "DKA has resolved when blood ketones are under 0.6 mmol/L and pH is 7.3 or more (or bicarbonate 18 or more). Glucose and urine ketones are poor guides.",
        opts: { "Ketones under 0.6": { ref: "2024 consensus" } } },
      12: { teach: "Give the basal subcutaneous insulin 1–2 hours before stopping the drip so there is never a gap without insulin.",
        opts: { "Stop the drip, then restart": { pit: "gap" }, "Keep the drip for a week": { why: "Once the DKA has resolved and she is eating, the drip adds risk without benefit; she needs her usual subcutaneous insulin." } } },
      13: { teach: "Sick-day rules: never stop insulin, even when not eating; check glucose and ketones often and seek help early.",
        opts: { "Sick-day rules": { ref: "JBDS 2023" }, "Stop insulin whenever she vomits": { pit: "sick-day" },
          "Eat no carbohydrate at all": { why: "Cutting out carbohydrate does not prevent DKA; insulin omission causes it." }, "Check sugar only once a month": { why: "Monthly checks miss rising glucose and ketones; on sick days she needs checks every few hours." } } }
    }
  });

  U("op-poisoning", {
    objectives: [
      { t: "Recognise the cholinergic toxidrome and its mechanism", stages: [3, 4] },
      { t: "Resuscitate and atropinise to the correct end-points", stages: [5, 6, 7, 8] },
      { t: "Use pralidoxime correctly and recognise the intermediate syndrome", stages: [9, 10] },
      { t: "Assess suicide risk before discharge", stages: [11] }
    ],
    pitfalls: [
      { id: "small-atropine", t: "Repeating small atropine doses: double the dose every 5 minutes." },
      { id: "pupils", t: "Chasing fully dilated pupils or stopping for tachycardia: a clear chest is the main end-point." },
      { id: "sux", t: "Suxamethonium for intubation in organophosphate poisoning." },
      { id: "intent", t: "Discharging without a suicide risk assessment." }
    ],
    stages: {
      3: { teach: "Cholinergic toxidrome: salivation, sweating, vomiting, urination, pinpoint pupils, bradycardia, wheeze and bronchorrhoea, plus fasciculation. The opposite of anticholinergic." },
      4: { teach: "Organophosphates block acetylcholinesterase, so acetylcholine floods muscarinic receptors (secretions, bradycardia, miosis) and nicotinic receptors (fasciculation, weakness).",
        opts: { "They irreversibly block": { ref: "Eddleston 2008 (Lancet)" } } },
      5: { teach: "Airway, suction and oxygen first; atropine 2 mg IV, doubling every 5 minutes; decontaminate with gloves on; no induced vomiting; charcoal only with a safe airway; avoid suxamethonium.",
        opts: { "Atropine 2 mg IV": { ref: "Eddleston 2008; Bhutan STG 2024 §1.4" }, "Intubate with suxamethonium": { pit: "sux" } } },
      6: { teach: "If the end-points are not met 5 minutes after a dose, double it: 2, 4, 8 mg and on.",
        opts: { "4 mg IV": { ref: "Eddleston 2008" }, "2 mg again": { pit: "small-atropine" }, "0.6 mg": { pit: "small-atropine", why: "One ampoule is far below the doubling regimen; the bronchorrhoea will drown him while you wait." } } },
      7: { teach: "Atropinisation end-points: clear chest, heart rate over 80, systolic BP over 80, dry axillae, pupils no longer pinpoint. Fully dilated pupils are not a target.",
        opts: { "Clear chest on auscultation": { ref: "Eddleston 2008" }, "Heart rate over 80": { why: "A heart rate over 80 shows the muscarinic slowing has been reversed." },
          "Systolic BP over 80": { why: "A systolic BP over 80 shows the circulation has recovered from the vagal effect." }, "Dry axillae": { why: "Dry axillae show the sweating has stopped: a sign of adequate atropine." },
          "Pupils no longer pinpoint": { why: "Pupils that are no longer pinpoint are enough; you are not aiming for dilated pupils." }, "Pupils fully dilated": { pit: "pupils" }, "Stop atropine if the heart rate": { pit: "pupils" } } },
      8: { teach: "After loading, infuse 10–20% of the total loading dose per hour and titrate to keep the end-points: the poison outlasts a bolus." },
      9: { teach: "Pralidoxime (where available): 30 mg/kg over 30 minutes, then 8 mg/kg/h, maximum 12 g a day, alongside atropine, never instead of it.",
        opts: { "30 mg/kg": { ref: "WHO pesticide guidance; chapter drug table" } } },
      10: { teach: "Intermediate syndrome (24–96 hours): weak neck flexion, cranial nerve palsies and respiratory failure. Atropine does not reverse it: prepare to ventilate." },
      11: { teach: "Every intentional poisoning needs a suicide risk assessment, family involvement, removal of pesticides and medicines from the home, and follow-up.",
        opts: { "Suicide risk assessment": { ref: "Bhutan STG 2024 §1.4" }, "Discharge as soon as": { pit: "intent" } } }
    }
  });

  U("eclampsia", {
    objectives: [
      { t: "Define pre-eclampsia and know its cause", stages: [3, 4, 5] },
      { t: "Lower severe BP safely to the right target", stages: [6] },
      { t: "Give and monitor magnesium sulphate, and treat a fit", stages: [7, 8, 9] },
      { t: "Plan delivery and care after the birth", stages: [10, 11, 12] }
    ],
    pitfalls: [
      { id: "sl-nifedipine", t: "Sublingual nifedipine: an uncontrolled BP fall." },
      { id: "too-low", t: "Dropping the BP too far: placental blood flow falls." },
      { id: "mg-tox", t: "Giving magnesium without reflexes, breathing and urine checks." },
      { id: "diazepam-first", t: "Diazepam as the first-line anticonvulsant: magnesium is the drug of choice." }
    ],
    stages: {
      3: { teach: "New hypertension with heavy proteinuria and symptoms in late pregnancy is pre-eclampsia until proven otherwise; keep stroke, venous thrombosis, acute fatty liver and TTP/HUS in mind.",
        opts: { "Chronic hypertension with superimposed": { why: "Known high BP before 20 weeks with new proteinuria later would be superimposed pre-eclampsia; her normal booking BP rules it out." } } },
      4: { teach: "ISSHP: new hypertension after 20 weeks with proteinuria, or with maternal organ dysfunction or uteroplacental dysfunction. Oedema is not a criterion.",
        opts: { "New hypertension after 20 weeks": { ref: "ISSHP 2021 (Magee)" } } },
      5: { teach: "Pre-eclampsia is a placental disease: poor spiral-artery remodelling leaves a stressed placenta that releases anti-angiogenic factors. Delivery of the placenta is the only cure.",
        opts: { "Salt and water overload": { why: "Salt and water do not cause pre-eclampsia; the problem starts in the placental arteries." },
          "Stress and anxiety": { why: "Emotional stress does not cause pre-eclampsia; it is a placental vascular disease." } } },
      6: { teach: "Severe hypertension (160/110 or more) must come down within 30–60 minutes to 140–150/90–100: IV labetalol in steps (or hydralazine, or oral immediate-release nifedipine swallowed). No ACE inhibitors in pregnancy.",
        opts: { "Within 30–60 minutes": { ref: "Bhutan STG 2024 §11.5; NICE NG133" }, "Nifedipine capsule bitten": { pit: "sl-nifedipine" }, "Bring it down to 110/70": { pit: "too-low" } } },
      7: { teach: "Pritchard regimen (STG): 4 g IV over 5 minutes plus 5 g IM in each buttock, then 5 g IM every 4 hours, for 24 hours after delivery or the last fit.",
        opts: { "Pritchard": { ref: "Bhutan STG 2024 §11.5; WHO 2011" }, "Diazepam 10 mg IV": { pit: "diazepam-first" } } },
      8: { teach: "Before each magnesium dose: knee reflexes present, respiratory rate 12 or more, urine 100 mL or more in 4 hours, and calcium gluconate 10% 10 mL ready as the antidote.",
        opts: { "Knee reflexes present": { ref: "WHO 2011" }, "Give the dose even if reflexes": { pit: "mg-tox" } } },
      9: { teach: "A fit after loading: call for help, left lateral, protect from injury, oxygen, and magnesium 2 g IV over 5 minutes. Stabilise first; deliver afterwards.",
        opts: { "Diazepam 10 mg IV": { pit: "diazepam-first" } } },
      10: { teach: "Antenatal corticosteroids are for 24–34 weeks (WHO up to 34+6); after eclampsia, delivery is not delayed for them once she is stable.",
        opts: { "Give hydrocortisone instead": { why: "Hydrocortisone does not replace dexamethasone for fetal lungs, and at 35 weeks no steroid is indicated." } } },
      11: { teach: "Eclampsia is an indication to deliver once stable, at any gestation, at a hospital with neonatal care; vaginal birth is possible, caesarean for the usual obstetric reasons." },
      12: { teach: "After delivery: magnesium for 24 hours, BP checks every 4 hours (eclampsia, stroke and pulmonary oedema can occur for days), antihypertensives tapered as BP falls, and aspirin 150 mg from 12–16 weeks next time.",
        opts: { "Aspirin 150 mg": { ref: "ASPRE (Rolnik 2017)" } } }
    }
  });

  U("viper-bite", {
    objectives: [
      { t: "Give safe first aid and remove harmful practices", stages: [0] },
      { t: "Recognise haemotoxic envenoming with the 20-minute whole blood clotting test", stages: [4, 5] },
      { t: "Give antivenom, manage reactions and repeat by the 20WBCT", stages: [6, 7, 8] },
      { t: "Give safe supportive care and treat AKI; recognise krait bites", stages: [9, 10, 11] }
    ],
    pitfalls: [
      { id: "tourniquet", t: "Tight tourniquets, cutting, sucking or herbs: ischaemia and delay." },
      { id: "wait-asv", t: "Waiting for a second test or more signs before antivenom." },
      { id: "im-nsaid", t: "IM injections or NSAIDs while the blood does not clot." },
      { id: "clotted-krait", t: "Excluding a krait bite because the blood clots: krait paralyses without coagulopathy." }
    ],
    stages: {
      0: { teach: "First aid: reassure, immobilise the limb, IV line in the other arm, and remove tight tourniquets carefully with antivenom at hand. No cutting, sucking or herbs.",
        opts: { "Reassure him": { ref: "Bhutan snakebite guideline 2024" }, "Tighten the cord": { pit: "tourniquet" }, "Suck out the venom": { pit: "tourniquet" }, "Apply a traditional herbal paste": { pit: "tourniquet", why: "Herbal pastes delay real treatment and can infect the wound." } } },
      4: { teach: "Haemotoxic envenoming: local swelling with systemic bleeding and an unclotted 20-minute whole blood clotting test; Russell's viper lives in the southern foothills.",
        opts: { "Haemotoxic envenoming": { ref: "Bhutan snakebite guideline 2024; WHO SEARO" } } },
      5: { teach: "Viper venom activates clotting and consumes the factors (consumption coagulopathy), so the blood will not clot. Antivenom neutralises the circulating venom.",
        opts: { "The venom destroys the liver": { why: "The liver is not the problem; the venom uses up the clotting factors in the blood." } } },
      6: { teach: "Antivenom: 10 vials IV over 60 minutes (same for children), with adrenaline 0.25 mL 1:1000 SC beforehand per the guideline, and IM adrenaline ready. One unclotted test with bleeding is enough.",
        opts: { "ASV 10 vials": { ref: "Bhutan snakebite guideline 2024" }, "Wait for a second unclotted test": { pit: "wait-asv" } } },
      7: { teach: "Anaphylaxis to antivenom: stop the infusion, give IM adrenaline 0.5 mL 1:1000, and restart slowly once settled. He still needs the antivenom." },
      8: { teach: "Haemotoxic bites: if the 20WBCT is still unclotted at 6 hours, give 5 more vials and repeat the test 6-hourly until the blood clots. FFP only for persistent bleeding." },
      9: { teach: "Supportive care: paracetamol (no NSAIDs or aspirin), elevate and clean the limb, antibiotics only if infected, tetanus toxoid once clotting is normal; fasciotomy only after correcting clotting and with proven compartment syndrome.",
        opts: { "Paracetamol for pain": { why: "Paracetamol relieves pain without affecting clotting; NSAIDs and aspirin worsen the bleeding." }, "Diclofenac IM": { pit: "im-nsaid" } } },
      10: { teach: "AKI is common after Russell's viper bites: a fluid challenge, then a single furosemide dose; refer for dialysis if oliguria persists." },
      11: { teach: "Krait bites happen at night on the floor, with little local pain, and cause ptosis and paralysis without coagulopathy: airway and breathing first, 10 vials, repeat if paralysis worsens.",
        opts: { "20WBCT only": { pit: "clotted-krait" } } }
    }
  });

  /* ---------- set 3 ---------- */
  U("malaria-severe", {
    objectives: [
      { t: "Recognise the criteria for severe malaria", stages: [3, 4] },
      { t: "Correct hypoglycaemia and give IV artesunate at the right dose", stages: [5, 6, 7, 8] },
      { t: "Give safe supportive care and treat fits", stages: [9, 10, 11] },
      { t: "Complete treatment, meet programme duties and recognise delayed haemolysis", stages: [12, 13, 14] }
    ],
    pitfalls: [
      { id: "oral-severe", t: "Oral treatment for severe malaria: IV artesunate is required." },
      { id: "steroid-heparin", t: "Steroids, mannitol or heparin in cerebral malaria: no benefit, more harm." },
      { id: "fluid-flood", t: "Fast fluid boluses: pulmonary oedema develops easily." },
      { id: "stop-early", t: "Stopping after IV doses without a full oral course: recrudescence." }
    ],
    stages: {
      3: { teach: "Fever with confusion after travel: cerebral malaria, meningitis or encephalitis, scrub typhus and leptospirosis can all look alike. In cerebral malaria the CSF is normal." },
      4: { teach: "Severe falciparum malaria includes impaired consciousness (GCS under 11), hypoglycaemia (under 40 mg/dL), creatinine over 3 mg/dL, Hb under 7 g/dL and other organ failure. Thrombocytopenia alone does not count.",
        opts: { "GCS 10": { ref: "WHO 2014 severe malaria; Bhutan malaria guideline" } } },
      5: { teach: "Hypoglycaemia can cause coma and fits by itself: correct it with IV dextrose now, then a glucose-containing infusion, and recheck often.",
        opts: { "Correct the hypoglycaemia": { ref: "WHO malaria guidelines" }, "Mannitol for brain swelling": { pit: "steroid-heparin" } } },
      6: { teach: "IV artesunate 2.4 mg/kg at 0, 12 and 24 hours, then daily, for at least 24 hours, followed by a full oral ACT course. It lowers mortality by about a third versus quinine.",
        opts: { "Artesunate 2.4 mg/kg": { ref: "SEAQUAMAT (Dondorp 2005); WHO 2023" }, "Oral artemether–lumefantrine": { pit: "oral-severe" } } },
      7: { teach: "Artesunate dose = 2.4 mg/kg × weight: 60 kg = 144 mg per dose (children under 20 kg get 3 mg/kg)." },
      8: { teach: "IV artesunate: reconstitute with 1 mL of 5% bicarbonate, dilute with 5 mL saline or dextrose, give as a slow bolus, prepared fresh each time (2 mL for IM use)." },
      9: { teach: "Falciparum-infected red cells stick to small-vessel walls (sequestration) in brain, kidney and gut, so the peripheral parasite count underestimates the burden.",
        opts: { "He is allergic to the parasite": { why: "Allergy is not the mechanism; infected cells blocking small vessels cause the organ damage." } } },
      10: { teach: "Supportive care: recovery position and airway, cautious IV fluids reassessed often, catheter and fluid balance, glucose and vitals every 2–4 hours. No steroids, no heparin.",
        opts: { "Recovery position": { ref: "WHO 2014" }, "Dexamethasone for cerebral malaria": { pit: "steroid-heparin" }, "Heparin for the low platelets": { pit: "steroid-heparin" }, "Fast fluid boluses": { pit: "fluid-flood" } } },
      11: { teach: "Fits in severe malaria: a benzodiazepine (diazepam, lorazepam or midazolam) and a glucose check every time; continue the artesunate." },
      12: { teach: "After at least 24 hours of parenteral artesunate and once he can eat, complete a full 3-day oral artemether–lumefantrine course with fatty food or milk.",
        opts: { "Complete a full 3-day course": { ref: "WHO 2023; Bhutan malaria guideline" }, "Stop: he is better": { pit: "stop-early" } } },
      13: { teach: "In elimination: notify the VDCP immediately, follow-up smears (Pf day 0, 1, 2, 28), a dried blood spot to RCDC, and a case and focus investigation.",
        opts: { "Notify the VDCP": { ref: "Bhutan malaria guideline" } } },
      14: { teach: "Delayed haemolysis can follow artesunate 1–3 weeks later: check the Hb in anyone who returns tired or pale.",
        opts: { "Nothing: tiredness is normal": { why: "Tiredness with pallor after artesunate may be delayed haemolysis; check the Hb." } } }
    }
  });

  U("typhoid-perf", {
    objectives: [
      { t: "Make a working diagnosis of enteric fever without relying on the Widal test", stages: [3, 4] },
      { t: "Choose an antibiotic that reaches intracellular S. Typhi, in a region of resistance", stages: [5, 6, 8] },
      { t: "Give safe supportive care and recognise perforation", stages: [7, 9, 10] },
      { t: "Know who becomes a chronic carrier", stages: [11] }
    ],
    pitfalls: [
      { id: "widal", t: "Diagnosing or excluding typhoid on the Widal test alone." },
      { id: "cipro", t: "Empirical ciprofloxacin where fluoroquinolone resistance is very common." },
      { id: "switch-early", t: "Switching antibiotics on day 2: fever takes 3–5 days to settle on the right drug." },
      { id: "nsaid", t: "NSAIDs for typhoid fever: they add to the bleeding risk." }
    ],
    stages: {
      3: { teach: "Fever for more than 3 days without a focus in southern Bhutan: think enteric fever, scrub typhus, dengue, malaria and leptospirosis, and test for each.",
        opts: { "Common cold": { why: "Six days of rising fever without runny nose or cough is not a cold; look for a systemic infection." } } },
      4: { teach: "Probable enteric fever: rising fever, a food or water source, constipation, relative bradycardia and a low-normal white count. Take a blood culture and treat; Widal alone neither diagnoses nor excludes.",
        opts: { "Probable enteric fever": { ref: "Bhutan STG 2024 §8.1.1; Crump 2015" }, "Confirmed typhoid, because the Widal": { pit: "widal" } } },
      5: { teach: "S. Typhi lives inside macrophages; drugs that do not enter cells (gentamicin, first-generation cephalosporins) fail even if the laboratory reports them active.",
        opts: { "The bacteria are viruses": { why: "Salmonella Typhi is a bacterium; the failure is about drugs not reaching it inside cells." },
          "They cause bleeding": { why: "Bleeding is not the reason; these drugs simply do not reach the bacteria inside cells." } } },
      6: { teach: "Uncomplicated enteric fever: azithromycin 1 g on day 1, then 500 mg daily to complete 7 days (WHO AWaRe); cefixime if unavailable. Fluoroquinolones only for proven sensitive isolates.",
        opts: { "Azithromycin 1 g": { ref: "WHO AWaRe antibiotic book" }, "Ciprofloxacin 500 mg": { pit: "cipro" } } },
      7: { teach: "Supportive care: paracetamol (maximum 4 g a day), oral fluids and a light diet, and advice to return at once with severe abdominal pain or black stools. Avoid NSAIDs.",
        opts: { "Ibuprofen for fever": { pit: "nsaid" } } },
      8: { teach: "On the right antibiotic, fever takes 3–5 days to settle. Reassess if she worsens, develops abdominal signs or is not improving by day 5; do not switch on day 2.",
        opts: { "Continue azithromycin": { ref: "WHO AWaRe" }, "Stop antibiotics": { pit: "switch-early" }, "Switch to ciprofloxacin": { pit: "switch-early" } } },
      9: { teach: "Perforation (1–3%) happens in weeks 2–3 when Peyer's patches necrose: sudden pain, rigidity, absent bowel sounds and free air under the diaphragm." },
      10: { teach: "Perforation: nil by mouth, IV fluids, ceftriaxone 2 g daily plus metronidazole 500 mg 8-hourly, and early surgery; delay raises mortality sharply.",
        opts: { "Early surgery": { ref: "Crump 2015; chapter management" } } },
      11: { teach: "Chronic carriage (stool positive for over 12 months) affects 1–5%, most typically older women with gallstones; food handlers need prolonged therapy and cholecystectomy if they have stones." }
    }
  });

  U("meningitis-monk", {
    objectives: [
      { t: "Give antibiotics and dexamethasone without delay, in the right order", stages: [2, 3, 8] },
      { t: "Support perfusion and read the CSF", stages: [4, 6, 7] },
      { t: "Recognise raised intracranial pressure and act", stages: [9] },
      { t: "Tailor treatment, protect contacts and follow up hearing", stages: [10, 11, 13] },
      { t: "Recognise HSV encephalitis", stages: [12] }
    ],
    pitfalls: [
      { id: "scan-first", t: "Waiting for CT or LP before antibiotics: every hour of delay raises the risk of death." },
      { id: "late-dex", t: "Dexamethasone after the antibiotic: it works only with or before the first dose." },
      { id: "restrict", t: "Routine fluid restriction: it worsens perfusion." },
      { id: "lp-herniation", t: "LP with raised intracranial pressure: herniation." }
    ],
    stages: {
      2: { teach: "Suspected bacterial meningitis: blood cultures, then dexamethasone 10 mg IV with or just before ceftriaxone 2 g IV, within the first hour. Scan and LP later.",
        opts: { "Blood cultures, then dexamethasone": { ref: "ESCMID 2016; UK joint guideline 2016" }, "CT head first": { pit: "scan-first" }, "LP now": { pit: "scan-first" }, "Ceftriaxone now; dexamethasone once": { pit: "late-dex" } } },
      3: { teach: "Add ampicillin (Listeria) only for those over 50, pregnant, diabetic, alcohol-dependent or immunosuppressed. Ceftriaxone 2 g 12-hourly is enough for a healthy 22-year-old." },
      4: { teach: "Give fluids to keep a normal BP and perfusion, then normal maintenance. Restrict only for low sodium with SIADH.",
        opts: { "Restrict fluids to two-thirds": { pit: "restrict" }, "Albumin only": { why: "Crystalloid is the fluid used; albumin adds cost without benefit here." } } },
      6: { teach: "Bacterial CSF: turbid, many neutrophils, protein over 1 g/L, CSF:blood glucose under 0.4. Viral: lymphocytes, normal glucose. TB: lymphocytes, very high protein, subacute.",
        opts: { "Bacterial meningitis": { ref: "UK joint guideline 2016" } } },
      7: { teach: "Gram-negative diplococci with a purpuric rash in a young adult in crowded living is Neisseria meningitidis, which can kill within hours." },
      8: { teach: "Dying bacteria release cell-wall products that trigger an inflammatory surge; dexamethasone damps it, which is why it must come with or before the first antibiotic dose.",
        opts: { "Dying bacteria release": { ref: "de Gans 2002 (NEJM); Cochrane 2015" }, "It kills bacteria": { why: "Dexamethasone has no antibacterial effect; it limits the inflammatory damage." },
          "It treats the rash": { why: "The rash comes from septicaemia; dexamethasone is given to limit brain inflammation." }, "It prevents fluid overload": { why: "Dexamethasone does not affect fluid balance in this way; it damps meningeal inflammation." } } },
      9: { teach: "Rising BP, slow pulse and falling GCS is the Cushing response to impending herniation: head up 30°, mannitol, ICU care for GCS 8 or less. Never repeat the LP.",
        opts: { "Repeat the LP": { pit: "lp-herniation" } } },
      10: { teach: "Meningococcal meningitis: ceftriaxone for 5–7 days; stop dexamethasone once a non-pneumococcal cause is confirmed (its full course is 4 days)." },
      11: { teach: "Notify the DPHO/CMO and give single-dose prophylaxis (ciprofloxacin 500 mg) to household and close contacts, including staff exposed to secretions without a mask.",
        opts: { "Notify the DPHO/CMO": { ref: "WHO 2025 meningitis guidelines" } } },
      12: { teach: "Fever with behaviour change, hallucinations or word-finding difficulty suggests HSV encephalitis: add aciclovir 10 mg/kg IV 8-hourly; untreated it kills about 70%.",
        opts: { "Aciclovir 10 mg/kg": { ref: "IDSA encephalitis guideline (Tunkel 2008)" } } },
      13: { teach: "Arrange a hearing test before discharge or within 4 weeks: hearing loss is common after bacterial meningitis, and early cochlear referral matters.",
        opts: { "Lifelong antibiotics": { why: "After a completed course there is no indication for antibiotics; the follow-up need is hearing." } } }
    }
  });

  U("stroke-af", {
    objectives: [
      { t: "Exclude stroke mimics and localise the stroke", stages: [3, 4] },
      { t: "Select for thrombolysis and control the BP before it", stages: [5, 6, 9] },
      { t: "Give the correct tenecteplase dose and the right care afterwards", stages: [7, 8] },
      { t: "Start secondary prevention, and tell ischaemic from haemorrhagic stroke", stages: [10, 11, 12] }
    ],
    pitfalls: [
      { id: "mi-table", t: "Using the MI tenecteplase table for stroke: double the dose and the bleeding." },
      { id: "bp-lysis", t: "Thrombolysing with BP over 185/110." },
      { id: "early-antithrombotic", t: "Antiplatelets or anticoagulants within 24 hours of lysis." },
      { id: "lyse-ich", t: "Thrombolysing or giving aspirin without excluding haemorrhage." }
    ],
    stages: {
      3: { teach: "Rule out mimics before lysis: hypoglycaemia, post-seizure paresis, subdural haematoma or tumour, and Bell's palsy (which spares the limbs and involves the forehead).",
        opts: { "Ischaemic stroke": { why: "Ischaemic stroke is the diagnosis you are confirming, not a mimic to exclude." } } },
      4: { teach: "Aphasia with right face and arm weakness localises to the left (dominant) MCA; a hyperdense artery with AF suggests a cardioembolic stroke." },
      5: { teach: "Thrombolysis: a disabling deficit within 4.5 hours of last seen well, with no haemorrhage or extensive early infarction. Every 15 minutes faster improves recovery.",
        opts: { "Yes: disabling deficit": { ref: "Bhutan Stroke Protocol 2023; ESO 2021" } } },
      6: { teach: "Before lysis, lower BP below 185/110 (labetalol 10–20 mg IV, repeated once); keep it under 180/105 for 24 hours after. Do not drop it too far.",
        opts: { "Labetalol 10–20 mg": { ref: "Bhutan Stroke Protocol 2023; AHA/ASA" }, "Give the tenecteplase first": { pit: "bp-lysis" } } },
      7: { teach: "Tenecteplase for stroke is 0.25 mg/kg as a single bolus, maximum 25 mg: 60 kg = 15 mg. Never the MI weight-band table; 0.9 mg/kg is alteplase.",
        opts: { "15 mg": { ref: "ESO 2023 tenecteplase recommendation" }, "The MI weight-band dose": { pit: "mi-table" } } },
      8: { teach: "After lysis: BP under 180/105, close neuro and BP observations, no antiplatelets or anticoagulants for 24 hours (repeat CT first), swallow screen before anything by mouth; oxygen only if SpO₂ is 94% or less.",
        opts: { "Aspirin 300 mg now": { pit: "early-antithrombotic" }, "Heparin infusion": { pit: "early-antithrombotic" } } },
      9: { teach: "Around the dead core lies the penumbra: stunned but salvageable tissue that reperfusion can save. The benefit fades with every minute.",
        opts: { "The clot grows into a tumour": { why: "Clots do not become tumours; the issue is the penumbra dying while the artery stays blocked." },
          "The CT becomes unreadable": { why: "CT is not the limit; the brain tissue around the infarct dies with time." }, "Thrombolytic drugs expire": { why: "The drug is fine; the brain is what runs out of time." } } },
      10: { teach: "Apixaban 5 mg twice daily for AF; the 2.5 mg dose needs 2 of: age 80 or over, weight 60 kg or less, creatinine 1.5 mg/dL or more.",
        opts: { "Apixaban 5 mg": { ref: "AHA/ASA 2021 secondary prevention" } } },
      11: { teach: "Secondary prevention: BP under 130/80, a high-intensity statin, rehabilitation from the first days and depression screening. No dual antiplatelets on top of an anticoagulant.",
        opts: { "Routine urinary catheter": { why: "Routine catheters cause infection; use them only for retention or strict fluid balance." } } },
      12: { teach: "Intracerebral haemorrhage: no thrombolysis and no antiplatelets; lower SBP smoothly to about 140 (INTERACT3 bundle; AHA/ASA 2022).",
        opts: { "Intracerebral haemorrhage": { ref: "AHA/ASA 2022 ICH guideline" }, "Tenecteplase 0.25 mg/kg": { pit: "lyse-ich" }, "Aspirin 300 mg": { pit: "lyse-ich" } } }
    }
  });

  /* ---------- set 4 ---------- */
  U("asthma-child-attack", {
    objectives: [
      { t: "Grade the attack and recognise a life-threatening silent chest", stages: [2, 6] },
      { t: "Give oxygen, salbutamol and a weight-based steroid", stages: [3, 4, 5] },
      { t: "Diagnose asthma and explain the airway mechanism", stages: [8, 9] },
      { t: "Start a preventer, teach spacer technique and plan follow-up", stages: [10, 11, 12] }
    ],
    pitfalls: [
      { id: "silent", t: "Calling a quiet chest 'improvement': less wheeze with drowsiness means little air is moving." },
      { id: "xray-first", t: "A chest X-ray before treatment: it delays salbutamol and oxygen." },
      { id: "no-preventer", t: "Salbutamol alone for a child with interval symptoms: he needs an inhaled steroid." },
      { id: "no-spacer", t: "Inhaler without a spacer: most of the dose is wasted." }
    ],
    stages: {
      2: { teach: "Red flags of a severe attack: speaking in words only, RR over 30, SpO₂ under 90% and accessory muscle use. A silent chest, drowsiness or cyanosis means life-threatening.",
        opts: { "Moderate-to-severe": { ref: "Bhutan STG 2024 §12.2.2; GINA" } } },
      3: { teach: "Sit up, oxygen to SpO₂ 94% or more, salbutamol (2.5 mg nebulised or 2–10 puffs by spacer every 15–20 minutes, up to 3 doses), and the first steroid dose now.",
        opts: { "Salbutamol 2.5 mg": { ref: "Bhutan STG 2024 §12.2.2" }, "Chest X-ray before treatment": { pit: "xray-first" } } },
      4: { teach: "Prednisolone 1–2 mg/kg once daily (maximum 40 mg) for 3–5 days: 20 kg = 20–40 mg.",
        opts: { "20–40 mg": { ref: "GINA; BTS/SIGN" }, "5 mg": { why: "5 mg is only 0.25 mg/kg, far below the 1–2 mg/kg needed to calm the airway inflammation." } } },
      5: { teach: "If he vomits the oral steroid: dexamethasone 0.6 mg/kg IM (20 kg = 12 mg), the STG alternative.",
        opts: { "Dexamethasone 0.6 mg/kg IM": { ref: "Bhutan STG 2024" }, "Inhaled steroid instead": { why: "An inhaled preventer works over weeks; this attack needs a systemic steroid now." } } },
      6: { teach: "A quieter chest with drowsiness and falling SpO₂ is exhaustion and too little air moving: a pre-arrest sign. Oxygen, repeated salbutamol, and urgent senior help or transfer.",
        opts: { "He is improving": { pit: "silent" }, "Let him sleep": { pit: "silent" }, "Cough syrup": { why: "Cough syrup does nothing for bronchospasm; a life-threatening attack needs oxygen and bronchodilators now." } } },
      8: { teach: "Asthma rather than viral wheeze: symptoms between colds (night cough), eczema and a family history of asthma." },
      9: { teach: "A child's airways are small, so a little oedema causes a large rise in resistance; bronchospasm and mucus narrow them further.",
        opts: { "Children have weaker hearts": { why: "The heart is not the problem; airway resistance rises steeply when small airways narrow." },
          "Children have no cough reflex": { why: "Children do cough; the breathlessness comes from narrowed small airways." } } },
      10: { teach: "Recurrent attacks with interval symptoms need a preventer: a low-dose inhaled corticosteroid through a spacer (GINA steps 1–2 for 6–11 years).",
        opts: { "Low-dose inhaled corticosteroid": { ref: "GINA 2024" }, "Salbutamol only": { pit: "no-preventer" } } },
      11: { teach: "Mouthpiece spacer from about 4 years: shake, one puff at a time, 5 breaths in and out through the spacer. A mask is for younger children.",
        opts: { "Puff straight into the mouth": { pit: "no-spacer" } } },
      12: { teach: "At follow-up: check technique and adherence before stepping up, check growth on inhaled steroids, advise a smoke-free home, and confirm with spirometry when old enough." }
    }
  });

  U("pph-atony", {
    objectives: [
      { t: "Recognise PPH and hidden shock with the shock index", stages: [2, 3] },
      { t: "Find the cause with the 4 Ts and start the first-response bundle", stages: [4, 5, 7] },
      { t: "Choose the next uterotonic safely and use mechanical control", stages: [8, 9] },
      { t: "Manage blood and clotting, aftercare and late complications", stages: [10, 11, 12, 13] }
    ],
    pitfalls: [
      { id: "wait-loss", t: "Waiting to measure more blood: a woman can bleed to death within two hours of birth." },
      { id: "wait-hb", t: "Waiting for the haemoglobin: early Hb underestimates the loss." },
      { id: "ergometrine-pe", t: "Methylergometrine in hypertension or pre-eclampsia." },
      { id: "txa-late", t: "Tranexamic acid given late or instead of oxytocin: give it within 3 hours, with uterotonics." }
    ],
    stages: {
      2: { teach: "Primary PPH: 500 mL or more after vaginal birth within 24 hours, or any bleeding causing shock. Shock makes it major.",
        opts: { "Primary postpartum haemorrhage": { ref: "WHO 2023 PPH recommendations; Bhutan STG 2024 §11.11" }, "Wait and measure for another hour": { pit: "wait-loss" } } },
      3: { teach: "Shock index = heart rate ÷ systolic BP; 1 or more suggests significant blood loss. Young women keep their BP up until late." },
      4: { teach: "The 4 Ts of PPH: Tone (atony, the commonest), Trauma, Tissue (retained placenta) and Thrombin (clotting). A soft, boggy uterus after a long labour with a big fourth baby is Tone." },
      5: { teach: "First response: call for help, lie flat and warm, two large cannulae with cross-match, catheter, uterine massage, oxytocin, tranexamic acid 1 g IV within 3 hours, warmed fluids and early blood.",
        opts: { "Oxytocin 10 IU": { ref: "WHO 2023; Bhutan STG 2024" }, "Tranexamic acid 1 g IV": { ref: "WOMAN trial 2017" }, "Wait for the haemoglobin": { pit: "wait-hb" } } },
      7: { teach: "Tranexamic acid 1 g IV over 10 minutes within 3 hours of birth, with a second 1 g after 30 minutes if bleeding continues; always alongside uterotonics.",
        opts: { "1 g IV over 10 minutes": { ref: "WHO 2023; WOMAN trial" }, "1 g as a fast IV push": { why: "A fast push causes hypotension; it is given over 10 minutes." },
          "Only if she is still bleeding at 6 hours": { pit: "txa-late" }, "Instead of oxytocin": { pit: "txa-late" } } },
      8: { teach: "Second-line uterotonics: misoprostol 800 microgram, or carboprost (not in asthma). Methylergometrine is avoided in hypertension and pre-eclampsia.",
        opts: { "Methylergometrine": { ref: "WHO 2023; Bhutan STG 2024" } } },
      9: { teach: "If bleeding continues: bimanual compression while preparing balloon tamponade, and arrange surgery and blood. Never wait.",
        opts: { "Methylergometrine after all": { pit: "ergometrine-pe" } } },
      10: { teach: "Transfuse on clinical grounds; in massive PPH give plasma and platelets with red cells (about 1:1:1), keep fibrinogen over 2 g/L, keep her warm and correct calcium.",
        opts: { "Crystalloid only": { pit: "wait-hb" } } },
      11: { teach: "After the bleeding: HDU monitoring for 24 hours, VTE prophylaxis once bleeding stops, IV iron for low Hb if not transfused, and a debrief with her family." },
      12: { teach: "Failure to lactate and exhaustion after massive PPH suggest Sheehan syndrome (pituitary damage): arrange an endocrine assessment." },
      13: { teach: "Previous PPH is a risk factor: plan the next birth in a hospital with blood, treat anaemia in pregnancy, and give oxytocin at every birth.",
        opts: { "Nothing special": { why: "She now has a known risk factor; planning the place of birth is her main protection." } } }
    }
  });

  U("ugib-varices", {
    objectives: [
      { t: "Identify a variceal source and stratify risk", stages: [3, 4] },
      { t: "Give vasoactive drugs, antibiotics and restrictive transfusion", stages: [5, 6, 7, 8] },
      { t: "Protect the airway, refer, and treat at endoscopy", stages: [9, 10, 11] },
      { t: "Recognise encephalopathy and treat a peptic ulcer bleed correctly", stages: [12, 13] }
    ],
    pitfalls: [
      { id: "over-transfuse", t: "Transfusing to a high Hb in varices: portal pressure and rebleeding rise." },
      { id: "txa-gi", t: "Tranexamic acid for GI bleeding: no benefit and more clots (HALT-IT)." },
      { id: "no-abx", t: "No antibiotic in a cirrhotic GI bleed: infection and rebleeding." },
      { id: "airway", t: "Sedating a vomiting patient without protecting the airway." }
    ],
    stages: {
      3: { teach: "Heavy alcohol use with jaundice, ascites, a big spleen and low platelets makes varices the likely source of upper GI bleeding.",
        opts: { "Oesophageal or gastric varices": { ref: "Bhutan STG 2024 §4.1.5" } } },
      4: { teach: "Glasgow-Blatchford score 0–1 allows outpatient endoscopy; anything higher means admission. It does not replace endoscopy.",
        opts: { "Admit: high risk": { ref: "Blatchford 2000; ACG 2021" } } },
      5: { teach: "Before endoscopy for suspected varices: octreotide (or terlipressin), ceftriaxone for every cirrhotic GI bleed, a PPI until the source is known, and lactulose. No tranexamic acid, no beta-blocker while shocked.",
        opts: { "Octreotide 50 µg": { ref: "Baveno VII; Bhutan NEMF" }, "Ceftriaxone 1 g": { ref: "Baveno VII" }, "Tranexamic acid": { pit: "txa-gi", ref: "HALT-IT 2020" } } },
      6: { teach: "Restrictive transfusion in varices: transfuse when Hb is under 7 g/dL (target 7–9), but at once in massive bleeding.",
        opts: { "Not yet": { ref: "Villanueva 2013 (NEJM)" }, "Transfuse 3 units": { pit: "over-transfuse" }, "Fluid boluses until his BP is normal": { pit: "over-transfuse" } } },
      7: { teach: "Extra volume raises portal pressure and makes varices rebleed; transfusing at Hb under 7 instead of under 9 reduced rebleeding and death.",
        opts: { "Blood contains alcohol": { why: "Donor blood does not contain alcohol; the harm comes from the extra volume raising portal pressure." },
          "Transfused blood clots the liver": { why: "Blood does not clot the liver; over-filling raises portal pressure." }, "It causes ulcers": { why: "Transfusion does not cause ulcers; it raises portal pressure." } } },
      8: { teach: "In cirrhosis the INR overestimates bleeding risk: platelets only if under 50,000 with active bleeding, FFP only for specific indications, and no heparin while bleeding." },
      9: { teach: "Massive rebleeding with drowsiness: protect the airway (intubate before endoscopy), transfuse at once, and refer early from a hospital without endoscopy.",
        opts: { "Sedate him so he stops vomiting": { pit: "airway" } } },
      10: { teach: "Endoscopy within 12 hours: band ligation for oesophageal varices (cyanoacrylate for gastric varices).",
        opts: { "Band ligation": { ref: "Baveno VII" }, "Biopsy only": { why: "A bleeding varix needs banding now; biopsy does not stop it." } } },
      11: { teach: "After banding: vasoactive drug for 2–5 days, ceftriaxone up to 7 days, then a non-selective beta-blocker and repeat banding." },
      12: { teach: "Confusion with a flapping tremor after a bleed is hepatic encephalopathy: lactulose, and look for infection." },
      13: { teach: "Peptic ulcer with a visible vessel: dual endoscopic therapy (adrenaline plus clips or thermal), then high-dose PPI; adrenaline alone is not enough.",
        opts: { "Dual endoscopic therapy": { ref: "ESGE 2021 (Gralnek); ACG 2021" } } }
    }
  });

  U("anaphylaxis-ceftriaxone", {
    objectives: [
      { t: "Give IM adrenaline first and position the patient safely", stages: [1, 2] },
      { t: "Support with oxygen and fluid, and repeat adrenaline on time", stages: [3, 5] },
      { t: "Treat refractory anaphylaxis in a beta-blocked patient and calculate the infusion", stages: [6, 7, 8] },
      { t: "Tell anaphylaxis from a faint and complete aftercare", stages: [9, 10, 11, 12] }
    ],
    pitfalls: [
      { id: "antihistamine-first", t: "Antihistamines or steroids before adrenaline: they never replace it." },
      { id: "iv-1mg", t: "1 mg/mL adrenaline given IV: arrhythmia and death." },
      { id: "upright", t: "Sitting or standing a hypotensive patient: sudden death." },
      { id: "early-discharge", t: "Discharging as soon as the BP is normal: biphasic reactions occur." }
    ],
    stages: {
      1: { teach: "Stop the trigger, call for help and give adrenaline 0.5 mg IM (0.5 mL of 1 mg/mL) into the outer thigh; repeat after 5 minutes if not improving.",
        opts: { "Stop the infusion": { ref: "RCUK 2021; WAO 2020" }, "IV promethazine first": { pit: "antihistamine-first" }, "IV hydrocortisone first": { pit: "antihistamine-first" }, "Adrenaline 1 mg/mL, 0.5 mL IV": { pit: "iv-1mg" } } },
      2: { teach: "Lie the patient flat with legs raised; sit up only if breathing is the main problem. Never stand or walk during the reaction.",
        opts: { "Sit him in a chair": { pit: "upright" }, "Walk him to the treatment room": { pit: "upright" }, "Prone": { why: "Prone positioning hides the airway and does not help the circulation; lie him on his back with legs raised." } } },
      3: { teach: "High-flow oxygen, IV crystalloid 500–1,000 mL rapidly (repeat as needed, since up to a third of plasma can leak out), and full monitoring." },
      5: { teach: "If not improving 5 minutes after IM adrenaline, give another IM dose; keep repeating every 5 minutes.",
        opts: { "Give 1 mg/mL adrenaline IV instead": { pit: "iv-1mg" } } },
      6: { teach: "Refractory anaphylaxis (no response to two IM doses and fluid): a low-dose adrenaline infusion with monitoring; in beta-blocked patients add glucagon.",
        opts: { "Low-dose adrenaline infusion": { ref: "RCUK 2021 refractory anaphylaxis" }, "Atropine": { why: "Atropine does not overcome beta-blockade in anaphylaxis; glucagon does." } } },
      7: { teach: "1 mg adrenaline in 100 mL at 0.5–1 mL/kg/hour: 70 kg = 35–70 mL/hour." },
      8: { teach: "Adrenaline reverses every mechanism: α1 restores vessel tone, β1 supports the heart, β2 opens the airways and stops mediator release.",
        opts: { "It is a steroid": { why: "Adrenaline is a catecholamine, not a steroid; it acts on α and β receptors." }, "It kills the allergen": { why: "Adrenaline does not destroy the allergen; it reverses the body's reaction to it." } } },
      9: { teach: "A faint has a slow pulse, no rash or wheeze, and recovers quickly lying flat. Tachycardia, hives, wheeze and persisting low BP are anaphylaxis.",
        opts: { "Faints happen only in women": { why: "Faints occur in anyone; the features here (rash, wheeze, fast pulse) are what point to anaphylaxis." } } },
      10: { teach: "After stabilisation: a non-sedating antihistamine for skin symptoms, mast cell tryptase if available, and observation for 6–12 hours. Steroids do not prevent biphasic reactions.",
        opts: { "Discharge as soon as the BP": { pit: "early-discharge" } } },
      11: { teach: "Before discharge: record the trigger in the notes and on his card, refer to an allergy service, and give a written plan." },
      12: { teach: "Stridor despite IM adrenaline is a threatened airway: nebulised adrenaline (5 mL of 1 mg/mL) as a bridge while calling the most experienced airway help." }
    }
  });

})();
