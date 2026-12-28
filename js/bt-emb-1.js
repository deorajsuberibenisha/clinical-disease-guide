/* Bhutan guidelines: Emergency Medicine Clinical Guidelines and Reference Booklet, Emergency Medical Services Division, 2018. Part 1: chapters 1 to 7.
   Our own summary. Each chapter is its own PDF: c = chapter file, pg = page inside that file. */
window.CDG_EMB = [
{ id: "think", c: "1", pg: "2–7", pdf: 2, t: "Thinking clearly in an emergency",
  one: ["**Rule out what kills first.** You may have to treat before you know the diagnosis."],
  b: [
    ["do", "Steps with every patient", ["Sort: too high wastes a bed, too low costs a life", "Sit down, let the patient talk, examine without being interrupted", "Write two lists: what could **kill** now, and what is **most likely**", "Order only tests that change what you do", "Take 2 to 3 quiet minutes to think", "Decide: watch, admit, send home or refer"]],
    ["tb", "Thinking traps", ["Trap", "What happens", "How to get out"], [
      ["Anchoring", "You hold on to the first impression", "Ask again when a new result comes"],
      ["Availability", "You see the disease you saw yesterday", "Name two other causes"],
      ["Confirmation", "You look only for what fits", "Look for one thing that speaks **against** it"],
      ["Momentum", "A label from another doctor sticks", "Take the history yourself"],
      ["Premature closure", "You stop thinking at the first answer", "Ask: does **everything** fit?"],
      ["Search satisfied", "One fracture found, the second missed", "Finish the examination"],
      ["Attribution", "“He is only drunk”", "Glucose, head injury and infection first"]]],
    ["red", "Often missed", ["Heart attack, lung oedema, bleeding in the head", "Meningitis, appendicitis, ectopic pregnancy, twisted testis or ovary", "Cut tendon or nerve, foreign body left in the wound", "A patient who **comes back**: think again from the start", "Handover, a full room, your own tiredness"]]] },

{ id: "assess", c: "2", pg: "2–8", pdf: 2, t: "First assessment: ABCDE in five minutes",
  one: ["Look, treat, go on. **Repair each letter before you go to the next**, and start again whenever the patient changes."],
  b: [
    ["tb", "ABCDE", ["Letter", "Look for", "Do now"], [
      ["**A** airway", "Can the patient talk? Snoring, stridor, vomit, swelling", "Head tilt and chin lift; **jaw thrust** if injured. Suction. Remove only what you see. Swelling with hives: adrenaline IM"],
      ["**B** breathing", "Rate, effort, both sides, SpO₂", "Bag and mask if too slow or shallow; oxygen; salbutamol for wheeze; **needle** for tension pneumothorax"],
      ["**C** circulation", "Cold hands, refill over 3 seconds, fast weak pulse, bleeding", "Press on the bleeding, IV fluid, bind the pelvis, splint the thigh"],
      ["**D** disability", "AVPU or GCS, pupils, all four limbs, **glucose**", "Glucose if under 3.5 mmol/L or not measurable; benzodiazepine for fits; **magnesium** if pregnant; naloxone for small pupils and slow breathing"],
      ["**E** exposure", "Whole body: rash, bite, injury, back", "Log roll. Wet clothes off, cover, keep warm. Snakebite: keep the limb still, rings off"]]],
    ["s", "Questions", ["**SAMPLE:** symptoms, allergies, medicines, past illness, last meal, events", "Pain, **OPQRST:** onset, what provokes, quality, radiation, severity, time", "Accident: speed, belt, height, how they landed, unconscious?"]],
    ["s", "Then head to toe", ["Order: head, neck, chest, belly, pelvis (press **once**, gently), limbs, back", "At each place: deformity, bruise, graze, stab, burn, tenderness, cut, swelling", "Repeat ABCDE, pulse, pressure and breathing in every unstable patient"]]],
  cmp: [["Spurting limb", "Airway first in every patient", "**xABCDE**: stop life-threatening outside bleeding first", "Tourniquet or firm pressure before the airway", "diff", ["atls11"]],
    ["Low glucose", "Treat under 3.5 mmol/L", "Low starts under 3.9 mmol/L; under 3.0 is serious", "Treat any low value with symptoms", "diff", ["msdhypo"]]] },

{ id: "bls", c: "3A", pg: "2–6", pdf: 2, t: "Adult: cardiac arrest, first steps, and choking",
  one: ["No response and no normal breathing: call **112**, press **100 to 120** a minute, **5 cm** deep, 30 to 2."],
  b: [
    ["do", "Basic life support", ["Is the place safe? Tap and shout", "Breathing and pulse together, **under 10 seconds**. Gasping is not breathing", "Call for help and an AED", "30 compressions on the lower half of the breastbone, let the chest come up fully", "2 breaths, 1 second each, chest just rises", "Change the person pressing every 2 minutes. Pauses under 10 seconds", "AED on as soon as it is there, press again **at once** after the shock"]],
    ["s", "Good to know", ["Newborn, drowning and other lack of oxygen: breaths matter most", "You cannot or will not give breaths: press only", "Breathes again but unconscious: on the side, other side after 30 minutes"]],
    ["do", "Choking, adult", ["Coughs well: encourage, watch", "Cannot cough or speak: up to 5 thrusts into the upper belly; **chest thrusts** if pregnant or very large", "Look into the mouth, remove only what you see", "Unconscious: start CPR"]]],
  cmp: [["Choking", "Belly thrusts only", "Up to **5 back blows, then 5 belly thrusts**, and repeat", "Start with back blows", "adds", ["erc25b", "aha25b"]],
    ["Rate, depth, ratio", "100 to 120, 5 cm, 30 to 2", "The same", "No change", "same", ["aha25b"]]] },

{ id: "acls", c: "3A", pg: "6–12", pdf: 6, t: "Adult: advanced life support",
  one: ["Two roads only: **shock** VF and pulseless VT, or **adrenaline at once** in asystole and PEA."],
  b: [
    ["tb", "The two roads", ["", "VF, pulseless VT", "Asystole, PEA"], [
      ["First", "Shock 200 J biphasic (360 J monophasic), then press 2 minutes without looking", "Press; adrenaline 1 mg as soon as there is a vein"],
      ["Adrenaline 1 mg IV", "After the 3rd shock, then every 3 to 5 minutes", "At once, then every 3 to 5 minutes"],
      ["Amiodarone", "300 mg after the 3rd shock, later 150 mg; then 900 mg over 24 hours", "No"],
      ["Lignocaine", "1 mg/kg only if there is no amiodarone", "No"],
      ["Atropine", "No", "**No longer advised**"]]],
    ["s", "Causes you can repair: 4 H and 4 T", ["Hypoxia, hypovolaemia, high or low potassium, hypothermia", "Tension pneumothorax, tamponade, toxins, thrombosis (heart or lung)"]],
    ["s", "Tube", ["Under 10 seconds without pressing, otherwise bag and mask", "Men 7.5 to 8 mm, women 7 to 7.5 mm; depth about 3 times the size in cm", "Chest rises on both sides, no sound over the stomach, CO₂ curve", "With the tube in: **about 10 breaths a minute**, press without a pause"]],
    ["dose", "To put in the tube", [["Ketamine", [["Low pressure", "1–2 mg/kg IV"]], ""], ["Thiopentone", [["Pressure normal", "3–5 mg/kg IV"]], "Lowers the pressure"], ["Succinylcholine", [["Only if you can ventilate", "1–2 mg/kg IV"]], "**Not** in high potassium, burns or paralysed patients"]]],
    ["s", "Pulse is back", ["Oxygen as needed, no overbreathing, 12-lead ECG", "Treat the cause, stop fits, avoid fever, glucose under 10 mmol/L (180 mg/dL) without going low", "To an ICU"]]],
  cmp: [["First adrenaline in VF", "After the 3rd shock", "Europe: after the 3rd. America: when the first shocks fail", "Both are accepted. Never delay a shock for a drug", "same", ["erc25", "aha25"]],
    ["After the pulse returns", "No oxygen or pressure target", "SpO₂ 94 to 98%, mean pressure at least 65 mmHg, prevent fever", "Write these three on the chart", "adds", ["erc25", "aha25"]]],
  flag: ["Table 3A.2 gives one breath every 6 to 8 seconds (8 to 10 a minute), the text gives 10 a minute. Use **10 a minute**."] },

{ id: "rhythm", c: "3A", pg: "13–15", pdf: 13, t: "Adult: pulse too slow or too fast",
  one: ["Ask one question: **is the patient unstable?** Low pressure, confusion, shock, chest pain or lung oedema."],
  b: [
    ["tb", "Too slow, under 50, and unstable", ["Step", "Dose"], [["Atropine", "0.6 mg IV every 3 to 5 minutes, most **3 mg**"], ["Pacing through the skin", "If atropine fails; with pain relief"], ["Dopamine, or", "2–10 micrograms/kg per **minute**"], ["Adrenaline", "2–10 micrograms per **minute** (not per kg)"]]],
    ["tb", "Too fast and unstable: synchronised shock", ["Rhythm", "Energy"], [["Narrow, regular", "50–100 J"], ["Narrow, irregular", "120–200 J biphasic, 200 J monophasic"], ["Wide, regular", "100 J"], ["Wide, **irregular**", "Defibrillate, **not** synchronised"]]],
    ["tb", "Too fast but stable", ["ECG", "Give"], [["Narrow, regular", "Strain or neck massage, then adenosine 6 mg fast, 12 mg if needed"], ["Narrow, irregular", "Slow it with a beta blocker or calcium blocker; ask an expert"], ["Wide", "Amiodarone 150 mg in 10 minutes, then 1 mg/minute for 6 hours"]]]],
  cmp: [["Atropine, first dose", "0.6 mg", "Europe 0.5 mg, up to 3 mg", "Never under 0.5 mg in an adult", "same", ["erc25"]]],
  flag: ["Procainamide and sotalol are named, but are not on Bhutan’s essential list of 2025."] },

{ id: "birth", c: "3B", pg: "3–7", pdf: 3, t: "Newborn: the first hour",
  one: ["**Dry, skin to skin, cord later, breast.** Do not suck out a baby who breathes."],
  b: [
    ["do", "In this order", ["Say the time. Dry within 5 seconds, for about 30 seconds, and look at the breathing", "Wet cloth away, baby on the mother’s skin, warm cloth and cap", "Look for a second baby, then oxytocin for the mother", "Clamp when the cord stops beating, **1 to 3 minutes**: 2 cm and 5 cm from the belly", "Leave together. The baby finds the breast, usually within 90 minutes", "Then eye care, vitamin K, weighing"]],
    ["red", "Do not", ["Suck routinely, also not for stained water in a lively baby", "Bath in the first 24 hours, wipe off the white layer", "Give sugar water or formula, throw away the first milk", "Separate mother and baby without a reason", "Cut the mother routinely"]],
    ["ref", "Small baby", ["Under 1,500 g or more than 2 months early: refer, skin to skin on the way", "Over 1,200 g and well: skin to skin, extra blankets"]]],
  cmp: [["Cord", "1 to 3 minutes", "The same, also for most early babies", "Wait unless the baby needs the bag", "same", ["whoinp18", "aapnrp25"]]] },

{ id: "nrp", c: "3B", pg: "7–18", pdf: 8, t: "Newborn: does not breathe",
  one: ["Still not breathing after 30 seconds of drying: **bag and mask within the first minute**. Air helps, not medicines."],
  b: [
    ["do", "Steps", ["Clamp and cut at once, warm firm surface, call for help", "Head neutral. Suck only if blocked: mouth 5 cm, nose 3 cm, under 20 seconds", "Bag and mask, **40 breaths a minute**, chest must rise. Under 32 weeks start with 30% oxygen", "Chest does not rise: head, seal, blocked mouth, press more, check the bag", "Pulse under 100: go on with the bag, better each time", "Pulse **under 60** after 30 seconds of good breaths: 3 compressions to 1 breath, two thumbs on the lower third, 100% oxygen", "Still under 60: adrenaline"]],
    ["dose", "Medicines, rarely needed", [["Adrenaline 0.1 mg/mL (1 ampoule of 1 mg + 9 mL saline)", [["Vein, navel or bone", "0.1–0.3 mL/kg (0.01–0.03 mg/kg)"], ["Tube, only until there is a vein", "0.5–1 mL/kg (0.05–0.1 mg/kg)"]], ""], ["Normal saline", [["Baby has lost blood", "10 mL/kg in 5–10 minutes"]], ""]]],
    ["tb", "Tube", ["Weight", "Size, mm", "Depth at the lip, cm"], [["Under 1 kg", "2–2.5", "6.5–7"], ["1–2 kg", "2.5–3", "7–8"], ["2–3 kg", "3–3.5", "8–9"], ["Over 3 kg", "3.5", "Over 9 (weight + 6)"]]],
    ["s", "Navel vein, only in an emergency", ["5 French over 1.5 kg, 3.5 French under", "Filled with saline, 2 to 4 cm deep, stop where blood flows freely", "No air"]],
    ["s", "Bag does not help? Think of", ["Pneumothorax, plug of mucus, narrow nose passage", "Flat belly and sounds on one side: **diaphragm hernia**. Tube, not mask", "Medicines given to the mother"]],
    ["s", "Stop", ["No heartbeat after more than 15 minutes of good care: talk about stopping"]]],
  cmp: [["When to talk about stopping", "15 minutes without a heartbeat", "About **20 minutes** after birth, decided together with the family", "Go on to 20 minutes", "diff", ["aapnrp25"]],
    ["Bicarbonate", "In the drug table, 1–2 mEq/kg", "Not part of newborn resuscitation", "Do not give it", "diff", ["aapnrp25"]]],
  flag: ["Adrenaline through the tube: the text on page 11 prints “0.3/1.0 mL/kg”, the table on page 14 prints **0.5–1.0 mL/kg**. Use the table."] },

{ id: "cbls", c: "3C", pg: "2–8", pdf: 2, t: "Child: basic life support, airway, choking",
  one: ["Children stop because they **lack oxygen**. Breaths matter as much as pressing."],
  b: [
    ["tb", "By age", ["", "Under 1 year", "Over 1 year"], [
      ["Pulse", "Inside of the upper arm", "Neck or groin"],
      ["Hands", "Two thumbs around the chest, or 2 fingers", "Heel of one or two hands"],
      ["Depth", "One third of the chest", "One third of the chest"],
      ["Ratio", "30:2 alone, **15:2** with two helpers", "The same"],
      ["Rate", "100–120 a minute", "100–120 a minute"],
      ["Head", "Neutral, towel under the shoulders", "Sniffing position"]]],
    ["do", "Alone with the child", ["Collapsed suddenly before your eyes: call first, then CPR", "Otherwise: **2 minutes of CPR, then call**", "Pulse but no breathing: 1 breath every 3 to 5 seconds", "Pulse under 60 with poor skin colour although you ventilate: press"]],
    ["tb", "Tube and weight", ["What", "How"], [["Tube without cuff", "Age ÷ 4 + 4"], ["Tube with cuff", "Age ÷ 4 + 3; the book writes + 3"], ["Weight, over 1 year", "8 + 2 × age, in kg"], ["Weight, under 1 year", "Birth 3.5 kg, 5 months 7 kg, 1 year 10 kg"]]],
    ["do", "Choking", ["Coughs well: leave, watch, scope", "**Under 1 year:** 5 back blows, 5 chest thrusts, head low", "Over 1 year: belly thrusts", "Take out only what you see, **never sweep blindly**", "Unconscious: CPR; look into the mouth before each breath"]]],
  cmp: [["Choking over 1 year", "5 belly thrusts", "5 **back blows**, then 5 belly thrusts", "Start with back blows", "adds", ["erc25b", "aha25b"]],
    ["Depth", "One third to **one half** of the chest", "At least one third", "One third is enough; half can injure", "diff", ["erc25b", "aha25b"]]] },

{ id: "pals", c: "3C", pg: "8–16", pdf: 8, t: "Child: advanced life support",
  one: ["Adrenaline is **0.01 mg/kg every time**: 0.1 mL/kg of 1 in 10,000. Do not raise the dose."],
  b: [
    ["dose", "Doses", [["Adrenaline 0.1 mg/mL (1:10,000)", [["Vein or bone", "**0.1 mL/kg** (0.01 mg/kg), every 3–5 minutes"]], "Mix: 1 ampoule of 1 mg + 9 mL saline"], ["Amiodarone", [["VF or VT without pulse, after shocks", "5 mg/kg, twice more if needed"]], ""], ["Adenosine", [["Fast narrow rhythm", "0.1 mg/kg fast (most 6 mg), then 0.2 mg/kg (most 12 mg)"]], ""], ["Atropine", [["Slow pulse from vagus or AV block", "0.02 mg/kg, most 0.5 mg"]], "In every other slow pulse: oxygen and breaths first, then adrenaline"], ["Saline or Ringer’s lactate", [["Shock", "20 mL/kg, up to 3 times"]], "Look at liver and lungs after each. See below"]]],
    ["tb", "Electricity", ["For", "First", "Next"], [["VF, VT **without** pulse: not synchronised", "2 J/kg", "4 J/kg, later more, most 10 J/kg"], ["SVT, VT **with** pulse, unstable: synchronised", "0.5–1 J/kg", "2 J/kg"]]],
    ["s", "Sinus rhythm or SVT?", ["Sinus: a cause (fever, dry, pain), P waves, rate moves; under 220 in a baby, under 180 in a child", "SVT: sudden, no normal P waves, **fixed** rate over 220 or over 180"]],
    ["s", "Bone needle", ["No vein after 2 tries or 90 seconds", "Shin: 2 cm below and 1 to 2 cm inside the bump of the knee", "Everything goes through it: fluid, blood, medicines", "Not into a broken, burnt or infected limb"]],
    ["s", "After the pulse returns", ["No overbreathing, treat fever and fits, glucose", "Stomach tube, urine 1 to 2 mL/kg an hour", "Examine every 5 minutes, then transfer"]]],
  cmp: [["Second and later adrenaline", "**0.1 mg/kg, ten times more**, of 1 in 1,000", "0.01 mg/kg every time. High doses do not help and can harm", "**Never use the tenfold dose IV**", "diff", ["erc25", "aha25"]],
    ["Fluid in shock", "20 mL/kg fast, up to 60 mL/kg", "10 to 20 mL/kg, look again after each, and stop with signs of overload. Slower with fever, anaemia or malnutrition where there is no ICU", "Small steps, look at the child each time", "diff", ["ssckid26", "whoetat16"]]],
  flag: ["**Dangerous: Table 3C.6** (page 13) raises later IV doses of adrenaline to 0.1 mg/kg of 1:1,000. This is old advice.",
    "Atropine is 0.02 mg/kg on page 11 and 0.01 mg/kg on page 12. Use 0.02 mg/kg."] },

{ id: "breath", c: "4", pg: "2–8", pdf: 2, t: "Breathless patient",
  one: ["Oxygen first. Then decide: **upper airway, lung, heart, or blood and poison?**"],
  b: [
    ["red", "Will soon stop breathing", ["Drowsy or confused", "Only 2 to 3 words at a time", "Blue, sweating, slow or tired breaths", "Was intubated before for the same illness"]],
    ["tb", "What do you hear or see?", ["Sign", "Think of"], [["Stridor", "Foreign body, swelling, epiglottitis, tumour"], ["Wheeze", "Asthma, COPD, allergy, aspiration, **heart failure**"], ["Crackles", "Pneumonia, heart failure, HAPE"], ["One silent side", "Pneumothorax, fluid, blood"], ["Rash, swelling", "Allergic shock"], ["Fast breathing, **normal SpO₂**, clear lungs", "Acidosis: ketones, sepsis, kidney, aspirin; anaemia; lung embolism"], ["Blood", "TB, tumour, lung embolism"]]],
    ["tb", "First treatment", ["Illness", "Give"], [["Allergic shock", "**Adrenaline 0.5 mg IM**, fluid; then hydrocortisone 200 mg, salbutamol"], ["Asthma, COPD", "Salbutamol, hydrocortisone 200 mg IV; severe: magnesium 2 g IV"], ["Croup", "Dexamethasone 0.6 mg/kg (most 10 mg), adrenaline by nebuliser"], ["Pneumonia", "Oxygen, antibiotics, fluid if pulse is fast or pressure low"], ["Lung embolism", "Think of it when oxygen is low and the X-ray is clear"]]],
    ["s", "Oxygen", ["Goal over 92%; COPD **88 to 92%**", "Sit up. Mask with pressure (NIV) for hard work of breathing", "Tube when tired, drowsy or oxygen stays low"]],
    ["tb", "Chest tube, French", ["For", "Size"], [["Pneumothorax", "16–24"], ["After injury", "28–36"], ["Blood", "32–40"]]],
    ["s", "Ultrasound", ["Lung slides, A lines: dry lung (asthma, COPD, embolism)", "Many B lines: water or infection", "**No sliding: pneumothorax**", "Black space above the diaphragm: fluid or blood"]]],
  cmp: [["Steroid in allergic shock", "Hydrocortisone 200 mg for all", "Not routine; only if it does not settle or in asthma", "Adrenaline first; never wait for the steroid", "diff", ["rcuk21"]],
    ["Steroid for wheeze", "Hydrocortisone IV", "Tablets work as well if the patient can swallow", "Prednisolone by mouth is enough for most", "adds", ["gina"]],
    ["Oxygen in COPD", "“Do not overcorrect”, usual 86 to 92%", "88 to 92%", "Use 88 to 92%", "same", ["gold26"]]],
  flag: ["The heading “Croup/epiglottitis” puts two illnesses together. **Epiglottitis** (drools, sits forward, very ill): no steroid trial, do not look into the throat, call anaesthesia and ENT, antibiotic."] },

{ id: "chestpain", c: "5", pg: "2–6", pdf: 2, t: "Chest pain and other heart emergencies",
  one: ["**ECG within 10 minutes**, read at once, and again if the pain stays."],
  b: [
    ["red", "Five more that kill", ["Torn aorta: tearing pain to the back, pulses differ", "Lung embolism", "Tension pneumothorax", "Tamponade: breathless, full neck veins, low pressure; risk in kidney failure", "Torn gullet after vomiting"]],
    ["s", "Pain that does not look like the heart but can be", ["Right arm, upper belly, “stomach acid”, sore chest wall"]],
    ["dose", "Heart attack", [["Aspirin", [["At once", "300 mg to chew, then 75–162 mg a day"]], ""], ["Clopidogrel", [["Start", "300 mg, then 75 mg a day"]], "Over 75 years with a clot dissolver: **no** loading dose"], ["Streptokinase", [["ST elevation, no cath lab in time", "1.5 million units in 1 hour"]], "First ask about bleeding and stroke"], ["Enoxaparin", [["No ST elevation", "30 mg IV, then 1 mg/kg under the skin every 12 hours"]], "Kidney failure: heparin instead"], ["Heparin", [["Instead", "60 units/kg, then 12 units/kg an hour"]], "APTT 1.5–2.5 times normal"], ["Nitroglycerin", [["Pain or high pressure", "0.4 mg under the tongue, up to 3 times 5 minutes apart"]], "Not with low pressure, right-sided attack or sildenafil"]]],
    ["s", "Acute heart failure", ["Sit up, oxygen, mask with pressure (NIV)", "Nitroglycerin drip 0.2–0.4 micrograms/kg per minute if the pressure is high", "Furosemide 40 mg IV", "Low pressure: dobutamine or dopamine, refer"]],
    ["s", "Vessels", ["Torn aorta: beta blocker first, pain relief, refer. **No clot dissolver**", "Cold, painful, white leg without pulse: heparin, surgeon now", "Warm, thick, one-sided leg: clot in the vein"]]],
  cmp: [["Oxygen", "Under 93%", "Only under 90%", "Not for everyone: too much does not help", "diff", ["esc23", "acc25"]],
    ["ST elevation", "Streptokinase, then transfer", "Balloon treatment within 120 minutes of diagnosis; otherwise clot dissolver within 10 minutes", "Phone the heart centre while the ECG is still on", "adds", ["esc23"]]] },

{ id: "shock", c: "6", pg: "2–6", pdf: 2, t: "Shock: which kind?",
  one: ["Shock is **organs without oxygen**. The pressure can still be normal."],
  b: [
    ["s", "Suspect it with", ["Ill look, confused, cold and sweating", "Pulse over 100, breathing over 22, urine under 0.5 mL/kg an hour", "Pulse ÷ upper pressure over 0.7 (normal 0.5–0.7)", "Lactate over 4, pressure under 90"]],
    ["tb", "Look with ultrasound: pump, tank, pipes", ["Kind", "Heart", "Vena cava", "Also"], [["Too little blood", "Small, beats hard", "Flat", "Fluid in belly or chest"], ["Heart", "Large, weak", "Full", "Wet lung"], ["Blocked", "Fluid around it, or large right side", "Full", "No lung sliding, clot in the leg"], ["Wide vessels: sepsis, allergy", "Beats hard, later weak", "Normal or small", "Pus somewhere"]]],
    ["tb", "Treat the cause", ["Kind", "First"], [["Bleeding", "Stop it, blood early, little salt water"], ["Heart", "ECG, noradrenaline or dobutamine, open the vessel; **no large bolus**"], ["Sepsis", "Antibiotic, 20–30 mL/kg, noradrenaline"], ["Allergy", "Adrenaline **0.5 mg IM**, fluid"], ["Tension, tamponade", "Needle now"]]],
    ["dose", "By pump", [["Noradrenaline", [["First choice", "2–12 micrograms per minute"]], ""], ["Adrenaline", [["", "2–10 micrograms per minute"]], ""], ["Dobutamine", [["Weak heart", "2–20 micrograms/kg per minute"]], ""], ["Dopamine", [["Only if nothing else", "0.5–25 micrograms/kg per minute"]], ""]]],
    ["s", "Goals", ["Mean pressure 65, upper 90 mmHg", "Urine over 0.5 mL/kg an hour, SpO₂ over 93%", "Awake, warm hands, lactate falls"]]],
  cmp: [["Starch infusion", "5 mL/kg in bleeding", "**Do not give starch** in sepsis: more kidney failure and death", "Ringer’s lactate or saline", "diff", ["ssc21"]],
    ["Dopamine or noradrenaline", "Either, in sepsis", "**Noradrenaline first**", "Dopamine causes more dangerous rhythms", "diff", ["ssc21"]],
    ["Blood at which haemoglobin?", "Under 10 g/dL", "Under **7** g/dL when stable; 8 with heart disease", "In heavy bleeding do not wait for the number", "diff", ["aabbrbc"]],
    ["Bleeding: fluid", "10–20 mL/kg Ringer’s lactate", "As little clear fluid as possible, blood early, upper pressure 80–90 until it is stopped (not in head injury)", "Small steps until blood is there", "diff", ["nice39", "eutr23"]]],
  flag: ["**Dangerous: the row for allergic shock** starts with adrenaline into the **vein** (50–100 micrograms) and an infusion of 5 mg without saying in how much saline. Give 0.5 mg into the **thigh muscle**. Adrenaline IV only by trained staff with a monitor.",
    "Central venous oxygen is printed “over 70 mmHg”; it must be **%**.",
    "THAM for severe acidosis is not available in Bhutan’s list of 2025."] },

{ id: "ortho", c: "7", pg: "2–8", pdf: 2, t: "Bones: the emergencies",
  one: ["Life before limb. Then: **pulse, feeling, movement** below the injury, before and after everything you do."],
  b: [
    ["red", "These lose a limb or a life", ["Open fracture", "Pelvis or several long bones", "Knee or hip out of joint", "Limb without pulse", "**Compartment syndrome**", "Pus in a joint or bone", "Cauda equina: no urine, numb saddle"]],
    ["do", "Open fracture", ["Antibiotic IV at once, tetanus", "Wash out dirt, sterile wet dressing, splint", "Do not push the bone back unless the limb has no blood", "Do not stitch. Nothing by mouth, refer"]],
    ["s", "Pelvis", ["Shock or pain: **binder at the hip bones**, not at the waist", "Look at urine opening, vagina, back passage", "Do not rock it"]],
    ["s", "Compartment syndrome", ["Pain far worse than the injury, not helped by medicine, **worse when you stretch the toes or fingers**", "Pale, cold, no pulse and paralysis come **late**", "Split everything down to the skin, limb at the level of the heart, look again after 20 minutes, then surgeon. Muscle dies in 4 to 6 hours"]],
    ["s", "Joint or bone infection", ["Hot, swollen, will not move it. Take fluid and blood culture **before** the antibiotic if that is quick", "The X-ray is normal for 1 to 2 weeks", "Operation the same day, antibiotic IV"]],
    ["s", "Cauda equina", ["Back pain with both legs, numb saddle, cannot pass urine or holds no stool", "Test feeling and tone, urine left after passing water", "MRI and operation: hours count, at the latest 48"]],
    ["s", "X-ray: the rule of 2", ["2 views, 2 joints, 2 sides in a child if in doubt, 2 times (before and after)"]]],
  cmp: [["Washing an open fracture on the ward", "9 to 12 litres of saline", "Only take off coarse dirt, photo, wet dressing. Washing out belongs in the operating room", "Do not lose time with litres of water", "diff", ["ng37"]]],
  flag: ["In compartment syndrome the booklet says **raise the limb**. The other chapters of this guide keep it **at the level of the heart**, because raising lowers the blood flow."] },

{ id: "fract", c: "7", pg: "9–17", pdf: 9, t: "Fractures and dislocations: splint, reduce or refer",
  one: ["Many can stay in the district. Refer: open, no pulse, into a joint, both forearm bones, thigh and hip."],
  b: [
    ["tb", "Arm and hand", ["Injury", "Do here", "Refer"], [
      ["Collarbone", "Sling, pain relief", "Open or skin in danger"],
      ["Shoulder out, 9 of 10 to the front", "X-ray, sedation, steady pull; sling 3 weeks. Test feeling over the outer shoulder", "With fracture, cannot reduce"],
      ["Upper arm", "U splint and sling. **Wrist drop** = radial nerve", "Open, nerve or vessel, several pieces"],
      ["Child, above the elbow", "Not displaced: long splint 3 weeks", "Displaced: today. Check the pulse"],
      ["Elbow out", "Reduce at once, splint at 90°, move before 2 weeks", "Pulse gone, fracture"],
      ["Pulled elbow, 1–4 years", "Turn palm up, bend the elbow: click", "Not moving after that"],
      ["Both forearm bones; Galeazzi; Monteggia", "Long splint", "Yes, plate"],
      ["Colles", "Block, pull, reduce, cast 6 weeks", "Slips again, into the joint"],
      ["Hand bones", "4th, 5th: ulnar splint. 2nd, 3rd: radial splint", "Turned finger; 2nd, 3rd often plate"],
      ["Finger out", "Ring block, pull, push over", "Cannot reduce: tissue trapped"]]],
    ["tb", "Hip and leg", ["Injury", "Do here", "Refer"], [
      ["Hip fracture: short, turned **out**", "Pain relief, drip", "Operation as soon as possible"],
      ["Hip out to the back: short, turned **in**", "Reduce under sedation, as early as you can", "With fracture"],
      ["Thigh", "**Traction splint**, 2 drips: up to 1.5 L of blood", "Yes"],
      ["**Knee out**", "Straighten at once, check the pulse again and again", "Yes, vessel: also if the pulse is back"],
      ["Shin", "Long splint; little displaced: cast 6–8 weeks", "Displaced, open"],
      ["Ankle out", "Reduce at once, before the X-ray if the skin is white; U splint", "Yes"],
      ["Ankle sprain", "Rest, ice, bandage, raise", "Unstable"],
      ["Heel, middle foot (Lisfranc)", "Short splint", "Displaced"]]],
    ["s", "Hand infection", ["Nail fold or finger pulp: open, wash, antibiotic", "Sausage finger, bent, tender along the tendon, **pain on straightening**: tendon sheath, operate today"]],
    ["s", "Look for the second injury", ["Inside ankle sore but no fracture there: X-ray the **whole lower leg** (Maisonneuve)", "Fell on the heels: spine", "Shoulder blade broken: chest"]]] },

{ id: "splint", c: "7", pg: "8–9, 21–23", pdf: 21, t: "Splints: which, how long, which position",
  one: ["Joint above and joint below. Too tight or more pain after it: **open it at once.**"],
  b: [
    ["tb", "Choose", ["Splint", "For", "Position", "Plaster"], [
      ["Short, palm side", "Wrist sprain, hand bone", "Wrist 20°", "4–5 inch"],
      ["Sugar tong", "Forearm, wrist not displaced", "Wrist straight, elbow 90°", "4 inch"],
      ["Long arm", "Elbow, forearm", "Elbow 90°, thumb up", "4 inch"],
      ["Thumb spica", "Thumb, **scaphoid**", "As if holding a glass", "4 inch"],
      ["Ulnar gutter", "4th, 5th hand bone or finger", "Base joints 70–90°, others 10–15°", "3–4 inch"],
      ["Radial gutter", "2nd, 3rd hand bone or finger", "Wrist 20°, base joints 70–90°", "6 inch"],
      ["Short leg, back", "Ankle, foot", "Ankle 90°", "6 inch"],
      ["Long leg, back", "Shin near the knee, knee", "Knee 15°, ankle 90°", "6 inch"]]],
    ["do", "How", ["Rings off, wounds covered, pulse and feeling written down", "Padding, more over bones", "8 to 12 layers for the arm, 12 to 16 for the leg", "Wet, press out, smooth, bandage without pulling", "Hold still until hard", "Pulse and feeling again. Tell the patient: come back with more pain, numb or blue fingers"]]] },

{ id: "spine", c: "7", pg: "17–20", pdf: 17, t: "Spine injury and back pain",
  one: ["Unconscious after an accident: treat as a broken neck until shown otherwise."],
  b: [
    ["do", "Suspected spine injury", ["Hold the head in line, ABC", "Collar, then move with log roll", "Pain on the bones, weak or numb limbs, no feeling around the anus?", "Neck X-ray from the side, front, open mouth: **all 7 bones** must be seen", "Weak limbs or unstable fracture: refer"]],
    ["s", "No neck X-ray needed if all six are true", ["No pain on the middle of the neck", "Moves it freely without pain", "No weakness or numbness", "Fully awake", "Not drunk", "No other very painful injury"]],
    ["s", "Unstable", ["Burst, seat belt (Chance) and fracture with shift", "Front edge lost more than half its height", "Seat belt fracture: look for a **torn bowel**"]],
    ["s", "Ordinary back pain", ["9 of 10 are better within weeks: keep moving", "X-ray only after injury, in old people or after 4 to 6 weeks", "**Look for** cancer, weight loss, fever, weak legs, bladder or bowel"]]],
  cmp: [["Spine board", "Tie to a spine board", "Only to move the patient, then off: it causes sores and pain", "Take it off soon in hospital", "adds", ["ng41"]],
    ["Best picture of the neck in adults", "X-ray in 3 views", "**CT** when it is available", "A normal X-ray does not exclude a fracture", "diff", ["ng41"]]] },

{ id: "local", c: "7", pg: "23–24", pdf: 23, t: "Local anaesthetic and sedation for small procedures",
  one: ["Work out the **highest dose by weight** before you draw it up."],
  b: [
    ["tb", "Local", ["", "Lignocaine", "Bupivacaine"], [["Starts", "5–15 minutes", "20–30 minutes"], ["Lasts", "1–3 hours; with adrenaline up to 6", "6–8 hours; up to 12"], ["Most, plain", "**4.5 mg/kg**, 300 mg", "175 mg"], ["Most, with adrenaline", "**7 mg/kg**", "225 mg"], ["1% means", "10 mg in 1 mL", "0.5% = 5 mg in 1 mL"]]],
    ["s", "Less for", ["Children, old people, weak heart, kidney or liver"]],
    ["red", "Too much", ["Numb lips, ringing ears, metal taste, restless, then **fits**, slow pulse, arrest", "Stop, oxygen, benzodiazepine, CPR, **lipid emulsion**"]],
    ["dose", "Sedation, with monitor, oxygen and bag ready", [["Midazolam", [["IV, slowly", "0.5–2 mg, wait 2 minutes, repeat"]], ""], ["Diazepam", [["IV", "2–5 mg every 2–5 minutes, most 10 mg"]], "Works for hours"]]]],
  flag: ["Bupivacaine has one number for everybody here (175 mg). Chapter 19 of the same booklet counts by weight: lignocaine 4 mg/kg, with adrenaline 7 mg/kg, bupivacaine 3 mg/kg. **Count by weight and take the lower number.**"] }
];
