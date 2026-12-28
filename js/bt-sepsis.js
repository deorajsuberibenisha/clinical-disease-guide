/* Bhutan guidelines: Quick Guide to Sepsis Management, 1st edition 2025. Our own summary; pg = printed page, pdf = page in the PDF (printed + 13) */
(function () {
const topics = [
{ id: "recognise", pg: "7–9, 36–37", pdf: 20, t: "Who has sepsis? The NEWS score",
  one: ["Suspect infection? **Count the NEWS score at once.** A score of 5 or more starts the sepsis pathway. The guide is for **adults**; children have their own page here."],
  b: [
    ["s", "Look harder in these patients", ["Over 75 years (the health centre chart uses over 60)", "Diabetes, chemotherapy, long-term steroids, no spleen", "Surgery or an invasive procedure in the last 6 weeks", "Broken skin, a drip, a central line or a urinary catheter", "Pregnant, or within 6 weeks of birth or abortion"]],
    ["tb", "NEWS: fast or high side", ["", "1", "2", "3"], [
      ["Breaths a minute", "–", "21–24", "25 or more"], ["Pulse", "91–110", "111–130", "131 or more"], ["Temperature °C", "38.1–39.0", "39.1 or more", "–"], ["Systolic BP", "–", "–", "220 or more"]]],
    ["tb", "NEWS: slow or low side", ["", "1", "2", "3"], [
      ["Breaths a minute", "9–11", "–", "8 or less"], ["SpO₂ %", "94–95", "92–93", "91 or less"], ["Systolic BP", "101–110", "91–100", "90 or less"], ["Pulse", "41–50", "–", "40 or less"], ["Temperature °C", "35.1–36.0", "–", "35.0 or less"]]],
    ["s", "Then add", ["**On any oxygen: 2**", "**Not fully alert** (answers only to voice or pain, or does not answer): **3**", "Everything between these bands scores 0"]],
    ["tb", "What the total means", ["Score", "Repeat every", "Do"], [
      ["0", "12 hours", "Routine care"], ["1–4", "4–6 hours", "Tell the doctor on duty"], ["5–6", "1 hour", "Tell the doctor; start the sepsis pathway"], ["7 or more", "15–30 minutes", "Doctor at the bedside; sepsis pathway now"]]]],
  cmp: [
    ["Screening score", "NEWS in every ward and health centre", "SSC 2021 advises against qSOFA alone, and accepts NEWS, MEWS or SIRS", "Use NEWS. Do not wait for qSOFA", "same", ["ssc21"]],
    ["A normal score", "Score below 5: watch and review", "No score finds every patient", "If the patient looks ill, act on your judgement, not the number", "adds", ["ssc21"]]],
  flag: ["The guide gives **two sets of SpO₂ bands**. The table on page 9 is used here. The flowcharts at the back use 90 or less, 91–93 and 94–95.", "The text says a score **above 5**; the flowcharts start at **5 or more**. The safer one, 5 or more, is used here.", "The nurse table (page 37) gives a score of 0 in two rows. We show 0 and 1–4."],
  rel: [["sepsis-adult", "Sepsis, adults"]] },

{ id: "hour-one", pg: "10–14", pdf: 23, t: "The first hour",
  one: ["**Five things in one hour:** lactate, cultures, antibiotics, fluids, and a vasopressor if the pressure stays low. Never hold back antibiotics to wait for a test."],
  b: [
    ["do", "Do these together", ["**Lactate**, if you have it. Repeat if it is above 2 mmol/L", "**Blood cultures** from two sites, plus urine, sputum or pus, **before** antibiotics if this causes no real delay", "**Broad-spectrum antibiotic**, full first dose", "**Fluid:** 300–500 mL of crystalloid over 15–30 minutes, then look again. Aim for 30 mL/kg over 3 hours if BP is low or lactate is 4 or more", "**Noradrenaline** if mean pressure stays below 65 mmHg. You do not have to finish 30 mL/kg first"]],
    ["tb", "How fast must the antibiotic go in?", ["Patient", "Time"], [
      ["Septic shock, or sepsis is definite or probable", "**At once, within 1 hour**"], ["Sepsis is only possible, no shock", "Check quickly for another cause. If you are still worried, give it **within 3 hours**"]]],
    ["s", "Targets", ["Mean arterial pressure 65 mmHg", "Urine 0.5 mL/kg/hour or more", "Capillary refill below 3 seconds", "Lactate falling"]],
    ["red", "Tell the senior now", ["Mean pressure below 65 after the first fluids", "Lactate 4 or more", "Drowsy, or breathing worse", "Little or no urine"]]],
  cmp: [
    ["Antibiotic timing", "Within 1 hour; up to 3 hours if only possible and no shock", "SSC 2021: the same", "No difference", "same", ["ssc21"]],
    ["Before a long transfer", "Give the first dose, then refer", "SSC 2026 supports antibiotics in the ambulance if care is more than 60 minutes away", "Give the first dose **before** the patient leaves you", "same", ["ssc26u"]],
    ["Amount of fluid", "30 mL/kg over 3 hours", "WHO 2026 sets **no fixed volume**: small repeats, for example 250 mL, with frequent checks", "Use 30 mL/kg as a guide, not an order. Recheck after every bolus", "diff", ["whosep26"]],
    ["Pressure target", "Mean pressure 65", "WHO 2026: 60–65 for most adults, never below 60. Not for pregnancy, which needs its own target", "65 is safe. Do not push it higher without a reason", "diff", ["whosep26"]]],
  rel: [["sepsis-adult", "Sepsis, adults"]] },

{ id: "levels", pg: "68–71", pdf: 81, t: "What to do at your hospital, and when to refer",
  one: ["**Health centre:** NEWS 5 or more means two drips, fluid, first antibiotic, oxygen, and refer **within 1–2 hours**. Do not send the patient without treatment."],
  b: [
    ["do", "Health centre (PHC)", ["NEWS 0–4: treat, and review within 24 hours", "NEWS 5 or more: **two large cannulas** (18–20 G)", "Normal saline or Ringer lactate 300–500 mL over 15–30 minutes", "First antibiotic, table below", "Oxygen to keep SpO₂ 94% or more", "Blood count, electrolytes and cultures if you have them", "Call the referral hospital and send within 1–2 hours"]],
    ["dose", "Health centre: first dose", [
      ["Ceftriaxone", [["Adult", "**2 g IV** at once, then once a day"]], "First choice"],
      ["If none: ampicillin + gentamicin", [["Ampicillin", "2 g IV at once, then 1 g every 6 hours"], ["Gentamicin", "5 mg/kg IV once a day"]], ""],
      ["Add metronidazole if needed", [["Adult", "500 mg IV at once, then every 8 hours"]], "For a source in the belly"]]],
    ["do", "District hospital: add", ["Blood count, kidney and liver tests, glucose, X-ray", "Blood cultures from two sites", "Noradrenaline through a good vein if mean pressure stays below 65", "Look for a source you can drain", "Refer if the patient needs a second vasopressor, a ventilator, dialysis or surgery"]],
    ["dose", "District hospital: antibiotic", [
      ["Ceftriaxone", [["Adult", "2 g IV once a day"]], ""],
      ["or piperacillin-tazobactam", [["Adult", "4.5 g IV at once, then every 8 hours"]], ""],
      ["or meropenem", [["Adult", "2 g IV at once, then 1 g every 8 hours"]], ""],
      ["or ampicillin + gentamicin", [["Ampicillin", "2 g IV at once, then 1 g every 6 hours"], ["Gentamicin", "5–7 mg/kg IV once a day"]], "With or without metronidazole"]]],
    ["s", "Regional and national hospital: add", ["Lactate and blood gas", "Ultrasound or CT to find the source", "Intensive care, arterial line, dialysis, surgery"]],
    ["ref", "Say it in this order when you call (SBAR)", ["**Situation:** who you are, the patient, NEWS score, \"I think this is sepsis\"", "**Background:** illness, risk factors, drugs, allergy", "**Assessment:** vital signs, likely source, what you have given and when", "**Recommendation:** what you need, and when you want the patient seen"]]],
  cmp: [
    ["What to do before transfer", "Drip, fluid, antibiotic, oxygen", "A 2025 expert consensus for low-resource hospitals lists the same four", "All four before the ambulance leaves", "same", ["delphi25"]],
    ["Fluid in tropical fevers", "Same bolus for all", "The same consensus asks for **caution with fluid** in malaria, dengue and scrub typhus", "Smaller boluses, and listen to the lungs each time", "adds", ["delphi25"]]],
  rel: [["sepsis-adult", "Sepsis, adults"]] },

{ id: "antibiotics", pg: "18–23", pdf: 31, t: "Which antibiotic? By source",
  one: ["Ask two questions: **where is the infection, and did it start in hospital?** Not sure where? Give **ceftriaxone 2 g IV**. Review at 48–72 hours and narrow the drug."],
  b: [
    ["tb", "Infection from home", ["Source", "Give one of these"], [
      ["Unknown", "Ceftriaxone 2 g once a day; **or** piperacillin-tazobactam; **or** meropenem"],
      ["Brain", "Ceftriaxone **2 g every 12 h**; **or** benzylpenicillin 4 MU every 4 h. Risk of Listeria: add ampicillin 2 g every 4 h"],
      ["Lung", "Ampicillin 1 g every 6 h, **or** co-amoxiclav 1.2 g every 8 h, **or** ceftriaxone 2 g once a day. **Always add** azithromycin 500 mg IV once a day or doxycycline 100 mg by mouth every 12 h"],
      ["Skin, bone, joint", "Cloxacillin 2 g every 6 h, **or** cefazolin 2 g every 8 h, **or** co-amoxiclav 1.2 g every 8 h. MRSA risk: vancomycin"],
      ["Belly", "Ampicillin 1 g every 6 h + gentamicin 5–7 mg/kg once a day + metronidazole 500 mg every 8 h; **or** co-amoxiclav; **or** ceftriaxone 2 g + metronidazole; **or** cefazolin 2 g every 8 h + metronidazole"],
      ["Urine", "Ampicillin 1 g every 6 h + gentamicin 5–7 mg/kg once a day; **or** ceftriaxone 2 g once a day"],
      ["Scrub typhus and other tropical fevers", "Doxycycline 100 mg by mouth every 12 h, **or** azithromycin 500 mg IV once a day"]]],
    ["tb", "Infection that began in hospital", ["Source", "Give one of these"], [
      ["Brain", "Meropenem **2 g every 8 h**. Risk of Listeria: ampicillin 2 g every 4 h"],
      ["Lung", "Ceftriaxone 2 g, **or** piperacillin-tazobactam, **or** meropenem; with or without gentamicin 5–7 mg/kg or amikacin 15 mg/kg once a day"],
      ["Skin, bone, belly", "Piperacillin-tazobactam **or** meropenem"],
      ["Urine", "Ciprofloxacin 400 mg every 8 h, **or** piperacillin-tazobactam, **or** meropenem"]]],
    ["dose", "The usual doses", [
      ["Piperacillin-tazobactam", [["Adult", "4.5 g IV at once, then 4.5 g every 8 hours"]], ""],
      ["Meropenem", [["Adult", "2 g IV at once, then 1 g every 8 hours"], ["Brain infection", "2 g every 8 hours"]], ""],
      ["Vancomycin", [["First dose", "25–30 mg/kg over 2 hours"], ["Then", "15 mg/kg every 12 hours"]], ""],
      ["Severe penicillin allergy", [["Ciprofloxacin", "400 mg IV every 8 hours"]], "Unknown source or brain"]]],
    ["dose", "Flesh-eating infection: all three, and surgery now", [
      ["1. Piperacillin-tazobactam or meropenem", [["Adult", "Doses as above"]], ""],
      ["2. Vancomycin", [["First dose", "25–30 mg/kg over 2 hours"], ["Then", "15 mg/kg every 6–8 hours"]], ""],
      ["3. Clindamycin", [["Adult", "900 mg IV every 8 hours"]], "Stops toxin"]]],
    ["s", "At 48–72 hours", ["Read the cultures and change to the narrowest drug that works", "Change to tablets when the patient is better and eating", "Ask every day: is the antibiotic still needed?"]]],
  cmp: [
    ["Unknown source", "Ceftriaxone alone is allowed", "WHO AWaRe 2022 **adds** amikacin 15 mg/kg or gentamicin 5 mg/kg once a day, for 7 days in all", "In shock, or where ceftriaxone resistance is common, add gentamicin or amikacin", "diff", ["aware22"]],
    ["Meningitis, severe penicillin allergy", "Ciprofloxacin alone", "WHO AWaRe 2022 does not list ciprofloxacin; its second choices include chloramphenicol", "Call a senior early and ask about chloramphenicol", "diff", ["aware22"]],
    ["Two Gram-negative drugs", "Only for refractory shock", "SSC 2021: two if the risk of resistant bacteria is high, one if low", "Ask about recent hospital stay, antibiotics and treatment abroad", "adds", ["ssc21"]],
    ["Bhutan resistance", "Not given", "Eastern referral hospital, 2026: urine E. coli sensitive to gentamicin in 81%; 39% resistant to many drugs", "Send urine culture before the first dose", "adds", ["bturine26"]]],
  flag: ["The 2018 antibiotic guideline gives piperacillin-tazobactam every **6** hours; this newer guide gives every **8** hours, as a long infusion."],
  rel: [["sepsis-adult", "Sepsis, adults"], ["pneumonia-adult", "Pneumonia, adults"], ["meningitis-adult", "Meningitis, adults"]] },

{ id: "infusion-kidney", pg: "23–25", pdf: 36, t: "How to run the antibiotic, and kidney doses",
  one: ["**Give the full dose for the first 24 hours, even if the kidneys have failed.** Adjust after that. After the first dose, run piperacillin-tazobactam over 4 hours and meropenem over 3."],
  b: [
    ["tb", "Infusion time", ["Drug", "First dose", "Next doses"], [
      ["Piperacillin-tazobactam", "30 minutes", "**4 hours**"], ["Meropenem", "30 minutes", "**3 hours**"], ["Vancomycin", "2 hours", "1 g over 1 hour"], ["Ciprofloxacin", "60 minutes", "60 minutes"], ["Metronidazole 500 mg", "20–60 minutes", "20–60 minutes"]]],
    ["tb", "Kidney doses after 24 hours: penicillins and others", ["Drug", "CrCl mL/min", "Dose"], [
      ["Piperacillin-tazobactam", "Over 20<br>Under 20", "4.5 g every 8 h<br>2.25 g every 8 h"],
      ["Meropenem (double in brain infection)", "50 or more<br>25–49<br>10–24<br>Under 10", "1 g every 8 h<br>1 g every 12 h<br>500 mg every 12 h<br>500 mg once a day"],
      ["Ciprofloxacin IV", "Over 50<br>30–50<br>Under 30", "No change<br>400 mg every 8–12 h<br>400 mg once a day"],
      ["Cefazolin", "Over 50<br>10–50<br>Under 10", "2 g every 8 h<br>2 g every 12 h<br>2 g once a day"],
      ["Ampicillin", "Over 50<br>10–50<br>Under 10", "1–2 g every 6 h<br>1 g every 6–8 h<br>1 g every 12 h"],
      ["Ampicillin in meningitis", "Over 50<br>10–50<br>Under 10", "2 g every 4 h<br>2 g every 6–12 h<br>1 g every 8 h"]]],
    ["tb", "Kidney doses: gentamicin and amikacin", ["CrCl mL/min", "Gentamicin 5–7 mg/kg", "Amikacin 15 mg/kg"], [
      ["Over 60", "Every 24 h", "Every 24 h (15–20 mg/kg)"], ["40–60", "Every 36 h", "Every 36 h"], ["30–39", "Every 48 h", "Every 48 h"], ["20–29", "Every 48 h", "**Do not use**"], ["Under 20", "**Do not use**", "**Do not use**"]]],
    ["s", "Vancomycin", ["After the first dose, set the next dose from the trough level"]]],
  cmp: [
    ["Long infusions", "After the first dose", "SSC 2021 suggests the same for these drugs", "Needs its own drip line, away from the vasopressor", "same", ["ssc21"]],
    ["Piperacillin-tazobactam, poor kidneys", "2.25 g every 8 h", "Bhutan's own 2026 resistant-bacteria guideline gives 4.5 g every 12 h", "Two national documents differ. Follow your unit and write down which one", "diff", ["btcro26"]]],
  flag: ["**Printed as \"5–7 kg/kg\"** for gentamicin (page 24). It must mean mg/kg, as elsewhere in the guide.", "Amikacin every 48 hours is printed against \"over 30\". From the rows around it, this means 30–40.", "First vancomycin dose: 25–30 mg/kg in one table, 15 mg/kg in the kidney table."],
  rel: [["aki-adult", "Acute kidney injury"], ["sepsis-adult", "Sepsis, adults"]] },

{ id: "fluids", pg: "26–33", pdf: 39, t: "Fluids: how much, and when to stop",
  one: ["Give fluid in **small, timed boluses and test after each one**. Stop when the pulse pressure no longer rises, or when the lungs fill. More fluid is not kinder."],
  b: [
    ["tb", "Size of one bolus", ["Patient", "Give"], [
      ["Most adults", "300–500 mL over 15–30 minutes"], ["Clearly dry, early shock", "500–1000 mL over 30–60 minutes"], ["Heart failure or end-stage kidney disease", "200–500 mL over 15 minutes to 1 hour. **Do give fluid**, but recheck sooner"]]],
    ["s", "Which fluid", ["**Ringer lactate or another balanced fluid** first", "Normal saline if there is no other", "The guide allows albumin after large volumes; WHO now advises against it"]],
    ["do", "Passive leg raise: a bolus you can take back", ["Patient half sitting, 45°. Work out the pulse pressure: systolic minus diastolic", "Lay the trunk flat and raise the legs. This moves about 300 mL of the patient's own blood to the heart", "Measure again within a minute or so", "**Pulse pressure up by 15%** (a later page says 10–15%): more fluid will help", "No rise: do not give more fluid; think of noradrenaline"]],
    ["red", "Stop the fluid", ["SpO₂ falls or oxygen need goes up", "New crackles, or many B-lines on lung ultrasound", "No better after the last bolus", "Do not keep giving boluses just until the tests turn negative: studies show no benefit"]],
    ["tb", "In intensive care: signs that fluid will help", ["Test", "Helpful level"], [
      ["Pulse pressure variation", "Over 13% yes, under 9% no, between: unsure"], ["Stroke volume variation", "Over 12%"], ["Vena cava, on a ventilator", "Changes by over 18%"], ["Vena cava, breathing alone", "Collapses by over 40%"], ["Tidal volume 6 to 8 mL/kg for 1 minute", "Pulse pressure variation up by 3.5"], ["Mini-bolus 50–100 mL over 1 minute", "Cardiac output up by over 10%"]]],
    ["s", "These tests mislead when", ["The heartbeat is irregular", "The right heart is weak", "Tidal volume is below 8 mL/kg (for pulse pressure and stroke volume variation)", "The belly is tense, or the patient cannot be moved, or has a brain injury (for the leg raise)"]]],
  cmp: [
    ["Balanced fluid or saline", "Balanced first", "WHO 2026 and SSC 2021: the same", "Ringer lactate", "same", ["whosep26", "ssc21"]],
    ["Albumin", "Can be considered after large volumes", "WHO 2026 suggests **against** albumin with crystalloid in adults. SSC 2021 allowed it after large volumes", "Not needed for most patients", "diff", ["whosep26", "ssc21"]],
    ["Starch fluids", "Not mentioned", "WHO 2026: **do not use** hydroxyethyl starch", "Never", "adds", ["whosep26"]],
    ["What to watch", "Refill time, urine, leg raise", "WHO 2026 also supports refill time and the leg raise", "Both need no machine", "same", ["whosep26"]]],
  flag: ["The **collapsibility** formula for the vena cava (page 30) is printed the same as the distensibility formula, with the smallest width below the line. The usual formula for a patient breathing alone divides by the **largest** width: (largest − smallest) ÷ largest × 100."],
  rel: [["sepsis-adult", "Sepsis, adults"]] },

{ id: "vasopressors", pg: "14, 38–39, 64–67", pdf: 27, t: "Noradrenaline: mix, rate and safety",
  one: ["Mean pressure below 65 after the first fluids? **Start noradrenaline 0.1 microgram/kg/min**, through a good vein if there is no central line. Do not wait for the line."],
  b: [
    ["tb", "Mix", ["Strength", "Noradrenaline", "Add saline or 5% dextrose", "Each mL has"], [
      ["Single: use this in an arm vein", "4 mg (4 mL)", "46 mL", "**80 microgram**"], ["Double: central line", "8 mg (8 mL)", "42 mL", "**160 microgram**"]]],
    ["tb", "Single strength: pump rate in mL an hour", ["Weight", "0.05", "0.1", "0.2"], [
      ["40 kg", "1.5", "**3**", "6"], ["50 kg", "1.9", "**3.8**", "7.5"], ["60 kg", "2.3", "**4.5**", "9"], ["70 kg", "2.6", "**5.3**", "10.5"], ["80 kg", "3", "**6**", "12"]]],
    ["p", "How to work it out", "mL an hour = dose × weight × 60 ÷ 80. For double strength, halve the rate. The top row is the dose in microgram/kg/min. We calculated this table and it agrees with the guide's own rate chart."],
    ["do", "If the pressure is still low", ["Raise noradrenaline step by step to reach 65", "At **0.5 microgram/kg/min**, add **vasopressin 0.03 units/min**", "No vasopressin? Add adrenaline 0.1 microgram/kg/min, or dopamine 5–10 microgram/kg/min", "Weak heart and still cold: add dobutamine, or change to adrenaline"]],
    ["s", "Safe use in an arm vein", ["A **large vein in the arm, above the elbow crease**", "Single strength only", "Check the site **every 30–60 minutes**", "Do not run an antibiotic through the same line", "Ask for a central line if the dose is over 0.5 microgram/kg/min for more than 24 hours, or if two vasopressors are needed"]],
    ["red", "It has leaked: white, cold, painful skin", ["**Stop the pump. Leave the cannula in**", "Restart in another vein, a central line or a bone needle: the pressure will fall", "Suck back what you can through the cannula, then take it out", "Phentolamine under the skin around the edge: **0.1–0.2 mg/kg**, 5 mg mixed in 10 mL saline. Bhutan allows 10 mg in all, WHO **5 mg**. Watch the BP", "Ask a surgeon to look. Watch the skin for 48–72 hours"]]],
  cmp: [
    ["First drug", "Noradrenaline", "WHO 2026 and SSC 2021: the same. WHO strongly prefers it to dopamine", "Dopamine only if you have nothing else", "same", ["whosep26", "ssc21"]],
    ["When to add vasopressin", "At 0.5 microgram/kg/min", "SSC 2021 authors usually add it at **0.25–0.5**", "Think of it from 0.25", "diff", ["ssc21"]],
    ["Vein or central line", "A good arm vein is allowed", "SSC 2021 and the 2025 consensus agree", "Delay harms more than the vein", "same", ["ssc21", "delphi25"]],
    ["Starting dose", "0.1 microgram/kg/min", "WHO 2026: start at **0.05**, go up by 0.1, most 0.5–0.75", "Either is fine. Recheck every few minutes, and perfusion every 30 minutes", "diff", ["whosep26"]],
    ["Phentolamine for a leak", "0.1–0.2 mg/kg, most 10 mg", "WHO 2026: the same dose, **most 5 mg**", "Stop at 5 mg unless a senior agrees", "diff", ["whosep26"]],
    ["Pressure target", "65", "WHO 2026: 60–65", "Do not raise the dose just to go above 65", "diff", ["whosep26"]]],
  flag: ["**The vasopressin mixing box (page 39) is broken in print.** It gives 20 units in 1 mL, then \"normal saline (39\" and jumps to another sentence. The final volume, strength and rate are missing. Use your unit's chart, not this box."],
  rel: [["sepsis-adult", "Sepsis, adults"]] },

{ id: "source", pg: "51–56", pdf: 64, t: "Find the source and drain it",
  one: ["Antibiotics cannot cure pus. **Drain, cut or remove the source as soon as you can, within 6–12 hours.** Some patients cannot wait even that long."],
  b: [
    ["tb", "How urgent?", ["When", "Examples"], [
      ["**Now**, while you resuscitate", "Flesh-eating infection; belly infection with organs failing fast; abdominal compartment syndrome"],
      ["**As soon as the patient is fit**, hours", "Peritonitis from a perforation, pus in the chest, infected gall bladder"],
      ["**Wait until it walls off**", "Infected dead pancreas in a stable patient"]]],
    ["s", "Ways to do it", ["Drain an abscess or pus in the chest", "Cut away dead tissue", "Remove an infected line or catheter", "Relieve a blocked kidney or bile duct"]],
    ["s", "After surgery in the belly", ["Send fluid taken **during** the operation, not from the drain later", "Never culture a drain that has been in over 24 hours, or its tip", "Take drains out early", "**4 days** of antibiotic is enough once the source is fully controlled"]],
    ["red", "The source is not controlled if", ["Fever or shock comes back", "Noradrenaline need goes up", "Lactate does not fall"]]],
  cmp: [
    ["Time limit", "6–12 hours", "SSC 2021: as soon as it is medically possible; no exact hour is proven", "Call the surgeon at the time you give the antibiotic", "same", ["ssc21"]],
    ["Length after full control", "4 days, not 8", "SSC 2021 prefers shorter courses once the source is controlled", "Write a stop date", "same", ["ssc21"]]],
  rel: [["ssti-necrotising", "Necrotising infection"], ["cholecystitis-adult", "Cholecystitis"]] },

{ id: "refractory", pg: "57–63", pdf: 72, t: "Shock that does not respond",
  one: ["Noradrenaline over **0.5 microgram/kg/min** and still in shock? First look for an **undrained source, bleeding or a wrong antibiotic**. Then add hydrocortisone."],
  b: [
    ["do", "Look for a cause", ["Pus that is not drained, dead bowel", "Wrong antibiotic, or a resistant germ", "Severe acidosis, low calcium", "Weak heart, clot in the lung, tension pneumothorax", "Adrenal failure"]],
    ["dose", "What the guide supports", [
      ["Hydrocortisone", [["Adult", "**50 mg IV every 6 hours**, or 200 mg over 24 hours"]], "When noradrenaline or adrenaline is 0.25 microgram/kg/min or more for at least 4 hours"],
      ["Second antibiotic", [["Amikacin", "15 mg/kg once a day, if the kidneys allow"]], "Covers resistant Gram-negative germs"],
      ["Thiamine", [["Adult", "200 mg IV at once, then twice a day"]], "Weak evidence. Think of it in heavy drinkers, poor diet or unexplained lactate"],
      ["Calcium", [["Adult", "2 ampoules slowly, or an infusion"]], "Only if ionised calcium is very low"]]],
    ["s", "Lungs and kidneys", ["Ventilator: tidal volume 6–8 mL/kg of ideal weight, plateau pressure below 30", "Dialysis: for pH 7.15 or less with kidney failure, after other treatment. Earlier dialysis does not save more lives", "Arterial line for BP"]],
    ["s", "Not enough proof", ["Immunoglobulin, methylene blue, levosimendan, angiotensin II, blood purification"]]],
  cmp: [
    ["Vitamin C", "Can be considered: 25 mg/kg, or 1.5 g every 6 hours", "WHO 2026 and SSC 2021 suggest **against** it", "**Do not give it** for sepsis", "diff", ["whosep26", "ssc21"]],
    ["Hydrocortisone", "200 mg a day", "WHO 2026: 200–300 mg a day. SSC 2021: 200 mg a day, same trigger", "Give it", "same", ["whosep26", "ssc21"]],
    ["Bicarbonate", "If pH below 7.2 or bicarbonate below 15", "SSC 2021: only if pH is 7.2 or less **and** the kidneys are failing. Not to help the BP", "Use it with kidney failure; otherwise treat the shock", "diff", ["ssc21"]],
    ["Breathing volume", "6–8 mL/kg", "SSC 2021: 6 mL/kg in ARDS", "Start at 6", "diff", ["ssc21"]]],
  flag: ["**Bicarbonate dose:** printed as \"bolus 200 mmol/L over 1–2 hours\". mmol/L is a strength, not an amount, so the volume is not clear. We do not give a dose.", "**Calcium:** \"2 ampoules\" does not say chloride or gluconate. They hold different amounts of calcium, so check the label."],
  rel: [["sepsis-adult", "Sepsis, adults"]] },

{ id: "cultures", pg: "36–50, 72–76", pdf: 85, t: "Blood cultures, tests and nursing care",
  one: ["**Two sites, 10 mL in each bottle, before the antibiotic.** Never put a blood culture bottle in the fridge."],
  b: [
    ["do", "Take a blood culture", ["Wash hands. Label both bottles with the site and time", "Clean the bottle tops with 70% alcohol and let them dry", "Clean the skin with 70% alcohol and let it dry. Do not touch the vein again", "Adult: **10 mL in each bottle**. Child: 1–5 mL", "Take a second set from another site. If there is a central line, take one from the line", "Send at once. Keep at room temperature if there is a delay"]],
    ["tb", "What to send, and how long it takes", ["Test", "Result in"], [
      ["Blood count", "10–20 minutes"], ["CRP, procalcitonin", "20–30 minutes"], ["Blood film", "30–60 minutes"], ["Urine", "1 day"], ["Gram stain of a positive culture", "24 hours"], ["Blood culture", "5–7 days"]]],
    ["s", "Read them carefully", ["The same germ in both sets: real infection. One set only: often from the skin", "A **normal white count does not rule out** sepsis", "Procalcitonin helps you **stop** antibiotics. Do not use it to decide whether to start"]],
    ["s", "Nursing care", ["Repeat NEWS on time and call the doctor when it rises", "Call if urine is below 0.5 mL/kg/hour or refill is over 3 seconds", "Remove drips and catheters as soon as they are not needed", "Before discharge, warn the family: tiredness, weakness, low mood and poor memory can last for months"]]],
  cmp: [
    ["Blood cultures", "Before antibiotics if no delay", "WHO 2026 suggests cultures for adults and children", "Take them, but never wait for them", "same", ["whosep26"]],
    ["Procalcitonin", "Not for starting", "SSC 2021: the same", "Your eyes and NEWS decide", "same", ["ssc21"]]],
  flag: ["The laboratory chapter says Gram-positive growth is mostly contamination, so doctors are not called about it. **Staphylococcus aureus is Gram-positive and is never to be ignored.** Ask the laboratory for every positive result."],
  rel: [["sepsis-adult", "Sepsis, adults"]] },

{ id: "children", pg: "not in the guide", pdf: 1, t: "Children: not in this guide", h: "Child sepsis paediatric",
  one: ["The 2025 guide covers **adults only**. NEWS, 30 mL/kg and the doses in it are **not for children**. Below is what WHO advises."],
  b: [
    ["dose", "Antibiotic, unknown source, child over 28 days (WHO)", [
      ["Ampicillin", [["Child", "**50 mg/kg** IV every 8 hours"]], "or benzylpenicillin 50,000 units/kg every 8 hours"],
      ["with gentamicin", [["Child", "**7.5 mg/kg** IV once a day"]], ""],
      ["Second choice: ceftriaxone", [["Child", "80 mg/kg IV once a day"]], "or cefotaxime 50 mg/kg every 8 hours, with or without amikacin 15 mg/kg once a day"]]],
    ["dose", "Newborn, 28 days or less (WHO)", [
      ["Ampicillin", [["First week", "50 mg/kg IV every **12** hours"], ["After the first week", "50 mg/kg IV every **8** hours"]], ""],
      ["with gentamicin", [["First week", "5 mg/kg IV once a day"], ["After the first week", "7.5 mg/kg IV once a day"]], "Meningitis: 14 days or more"]]],
    ["s", "Fluid", ["Shock, 2 months to 12 years: a balanced fluid is preferred; normal saline is allowed", "WHO's 2026 sepsis guideline gives no fixed volume. Give small amounts, and check the child again after each one", "A drip without shock: use a balanced fluid **with 5% glucose**"]],
    ["dose", "Still in shock after fluid: hydrocortisone (WHO)", [
      ["Hydrocortisone", [["First dose", "2 mg/kg IV, most 100 mg"], ["Then", "0.5 mg/kg every 6 hours, most 50 mg"]], "Not for newborns. Not if fluid has already restored the circulation"]]],
    ["red", "Call for help at once", ["Drowsy, floppy or not feeding", "Cold hands and feet, refill 3 seconds or more", "Fast or grunting breathing", "Low glucose: test every sick child", "**Low BP is a late sign** in a child"]]],
  cmp: [
    ["Child antibiotics in Bhutan", "The 2018 antibiotic guideline covers children by illness, but has no page for child sepsis of unknown source", "WHO AWaRe 2022 doses above", "Use the WHO doses, then change by source", "adds", ["aware22"]],
    ["Fluids and steroids", "Adults only", "WHO 2026 has separate child advice", "Do not use the adult pages for a child", "adds", ["whosep26"]]],
  rel: [["sepsis-child", "Sepsis, children"], ["sepsis-newborn", "Newborn sepsis"]] }
];
const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/sepsis.pdf", 13);
const WT = [40, 50, 60, 70, 80, 90, 100, 110, 120];
CDG_BT.chapter({
g: "sepsis", title: "Sepsis in adults: Bhutan quick guide 2025", pdf: PDF, topics,
subtitle: "The whole Ministry of Health guide, compared with Surviving Sepsis and WHO 2026, with flowcharts and questions",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["sepsis-adult", "sepsis-child", "sepsis-newborn", "pneumonia-adult", "meningitis-adult", "ssti-necrotising", "aki-adult", "amr-stewardship", "central-venous-catheter"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sepsis is an infection that is damaging the organs. It kills up to 4 in 10. <b>Every hour without the right antibiotic costs lives, so treat on suspicion.</b></p>
<div class="glance">
<div><h4>Find</h4><p>Infection suspected: count NEWS. <b>5 or more: start.</b></p></div>
<div><h4>Within 1 hour</h4><p>Lactate, cultures, antibiotic, fluid, noradrenaline if needed.</p></div>
<div><h4>Source unknown</h4><p>${dr("ceftriaxone", "Ceftriaxone")} <b>2 g IV</b>.</p></div>
<div><h4>Fluid</h4><p><b>300–500 mL over 15–30 minutes</b>, look again. Up to 30 mL/kg in 3 hours.</p></div>
<div><h4>Pressure low</h4><p>${dr("noradrenaline", "Noradrenaline")} <b>0.1 microgram/kg/min</b>. A good arm vein is enough.</p></div>
<div><h4>Target</h4><p>Mean pressure 65. Urine 0.5 mL/kg/hour. Refill under 3 seconds.</p></div>
<div><h4>Source</h4><p>Drain it as soon as you can, within 6–12 hours.</p></div>
<div><h4>Health centre</h4><p>Treat first, then send within 1–2 hours.</p></div>
</div>
${box("red", "Do not", L(["Do not wait for blood results, a scan or a central line.", "Do not send a patient away from a health centre without fluid and the first antibiotic.", "Do not lower the first day’s antibiotic dose because the kidneys are weak.", "Do not use the doses here for children."]))}` },
{ id: "what", title: "What sepsis is", html: `
<p>${P(1, 6)}</p>
${tbl(["Word", "Meaning"], [["Sepsis", "Life-threatening organ damage, because the body’s reaction to an infection is out of control"], ["Septic shock", "Even after enough fluid: a vasopressor is needed to keep mean pressure at 65, <b>and</b> lactate is above 2 mmol/L (18 mg/dL)"], ["Refractory shock", "Pressure stays low and organs fail on more than 0.5 microgram/kg/min of noradrenaline. Up to 60% die"]])}
<p>If lactate cannot be measured, do not wait for it. A slow capillary refill is a useful sign of poor flow.</p>
<h3>What happens in the body</h3>${chart("From infection to organ failure", [s("Germ enters"), a, s("Too much inflammation: fever, leaking and wide vessels"), a, e("Low pressure, poor flow in small vessels, organ failure"), a, s("Later the defence is exhausted"), a, e("New infections, for example candida")])}
<h3>How big is the problem</h3>${L(["World: 49 million cases and 11 million deaths a year, 1 in 5 of all deaths", "Bhutan: patients often come late, with several organs failing. This is the first national sepsis guide.", "Delay happens because sepsis is recognised less well than a heart attack or stroke."])}` },
{ top: "recognise", pre: chart("Infection suspected", [s("Fever, cough, loose stools, painful urine, wound, rash, confusion, or looks ill"), a, s("Count NEWS now"), a, b([["0–4", ok("Treat the infection. Repeat NEWS in 4 to 6 hours (12 if 0)")], ["5–6", e("Doctor now. Start the first hour. NEWS every hour")], ["7 or more", e("Doctor at the bedside. First hour now. NEWS every 15 to 30 minutes")]]), a, d("Looks very ill with a low score?"), a, e("Act as if the score were high")]), post: `<h3>Count the score</h3><p>This calculator is NEWS2. It is the same score, and also gives 3 points for new confusion.</p><div class="calc" data-calc="news2"></div>` },
{ top: "hour-one", pre: chart("The first hour", [e("NEWS 5 or more, or shock"), a, s("Two cannulas 18–20 G. Oxygen to 94% or more"), a, s("Lactate. Cultures from two sites. Bloods and glucose"), a, e("Antibiotic: full first dose"), a, s("300–500 mL balanced fluid over 15–30 minutes"), a, d("Mean pressure under 65?"), a, b([["Under 65", e("Noradrenaline 0.1 microgram/kg/min, and more fluid if it helps")], ["65 or more", ok("Watch refill, urine, NEWS")]]), a, s("Look for the source. Call senior, surgeon or referral hospital")]), post: `${chart("How fast is the antibiotic?", [d("Is the patient in shock?"), a, b([["Shock", e("Now, within 1 hour")], ["No shock", d("How sure is sepsis?"), b([["Sure or likely", e("Now, within 1 hour")], ["Only possible", s("Check for other causes fast"), s("Still worried: within 3 hours")]])]])])}<h3>Mean arterial pressure without a machine</h3><p>Lower number + one third of the gap. Example: 90/48. The gap is 42, one third is 14, so the mean is 48 + 14 = <b>62</b>. That is too low.</p>` },
{ top: "levels", pre: chart("Health centre", [d("NEWS?"), a, b([["0–4", ok("Treat. Review within 24 hours")], ["5 or more", s("Two large cannulas"), s("Saline or Ringer lactate 300–500 mL over 15–30 minutes"), e("Ceftriaxone 2 g IV"), s("Oxygen to 94%"), e("Call and refer within 1–2 hours")]])]), post: chart("District hospital and above", [e("NEWS 5 or more: tell the doctor"), a, b([["Nurse", s("Two cannulas, bloods, two sets of cultures"), s("300–500 mL fluid, oxygen"), s("NEWS: hourly for 5–6; every 15–30 minutes for 7 or more")], ["Doctor", s("Find the source. Start or widen the antibiotic"), s("Does fluid still help?"), e("Noradrenaline, then vasopressin")]]), a, d("Second vasopressor, ventilator, dialysis or surgery needed?"), a, b([["Not available here", e("Refer. Keep treatment running in the ambulance")], ["Available here", ok("Intensive care and source control")]])]) },
{ top: "antibiotics", pre: chart("Which antibiotic?", [d("Do you know the source?"), a, b([["Unknown", e("Ceftriaxone 2 g IV"), s("Shock or resistance likely: piperacillin-tazobactam or meropenem")], ["Known", d("Did it begin in hospital?"), b([["At home", s("First table")], ["In hospital", s("Second table")]])]]), a, d("Dead or crackling skin, pain out of proportion?"), a, e("If so: three drugs and surgery now"), a, s("48–72 hours: narrow, switch to tablets, or stop")]), post: `${box("amber", "Tropical fever", "In Bhutan think of scrub typhus: look for a black scab in the groin, armpit and under the breast. Ceftriaxone does not treat it. Add doxycycline or azithromycin.")}` },
{ top: "infusion-kidney" },
{ top: "fluids", pre: chart("Fluid step by step", [d("Clearly dry, or the first hours of shock?"), a, b([["Clearly dry", s("500–1000 mL over 30–60 minutes. No test needed")], ["Not clear", s("Test bolus: 300–500 mL over 15–30 minutes")]]), a, d("Better? Lungs clear?"), a, b([["Better, lungs clear", s("Still needs it? Give 200–500 mL more. Test again")], ["Better, lungs filling", e("Weigh the risk. Usually noradrenaline instead")], ["No better", e("Stop fluid. Noradrenaline")]]), a, s("Limit: about 30 mL/kg in the first 3 hours, then review")]), post: `<h3>More bedside numbers</h3>${tbl(["Test", "Fluid will probably help if"], [["Fluid bolus", "Cardiac output up by 10–15%, or mean pressure up by 10%"], ["Leg raise", "Cardiac output up by 10%, stroke volume or pulse pressure up by 10–15%, or pulse pressure variation down by 30%"], ["Holding the breath out on the ventilator", "Cardiac output up by 5%"], ["Tidal volume 6 to 8 mL/kg", "Stroke volume variation up by 2.5"], ["Vena cava width", "Under 1.0 cm: likely. Over 2.5 cm: unlikely"], ["Vena cava variability", "Over 12%"]])}<p>A single central venous pressure does not tell you if fluid will help. Pulse pressure variation = (largest − smallest) ÷ average × 100.</p><h3>Example, 60 kg</h3><p>30 mL/kg is <b>1800 mL</b> in 3 hours: four boluses of 450 mL, with a check after each.</p>` },
{ top: "vasopressors", pre: chart("Raising the pressure", [e("Mean pressure under 65 after the first fluid"), a, s("Noradrenaline 0.1 microgram/kg/min, large arm vein or central line"), a, s("Raise in small steps to a mean of 65"), a, d("Reached 0.25 for 4 hours or more?"), a, s("If so, add hydrocortisone 50 mg every 6 hours"), a, d("Reached 0.5?"), a, b([["Vasopressin in stock", e("Add 0.03 units/min")], ["None", e("Adrenaline 0.1 microgram/kg/min, or dopamine 5–10")]]), a, d("Weak heart, still cold?"), a, s("If so, add dobutamine or change to adrenaline")]), post: `<h3>The full rate chart, single strength (80 microgram in 1 mL)</h3><p>${P(65)}. Read down from the weight. The number is the dose in microgram/kg/min.</p>${tbl(["mL an hour"].concat(WT.map(w => w + " kg")), Array.from({ length: 20 }, (_, i) => ["" + (i + 1)].concat(WT.map(w => { const v = (i + 1) * 80 / 60 / w; return v >= 0.4999 ? `<b>${v.toFixed(2)}</b>` : v.toFixed(2); }))))}<p>Bold: 0.5 or more. Add the second drug and ask for a central line.</p><div class="calc" data-calc="vasoinf"></div>${chart("Leak from the arm vein", [s("Check every 30–60 minutes"), a, d("Swelling, pain, white or cold skin?"), a, e("Stop. Leave the cannula in"), a, s("Restart the drug in another vein, central line or bone needle"), a, s("Suck back, then remove the cannula"), a, s("Phentolamine under the skin"), a, s("Surgeon. Watch 48–72 hours")])}` },
{ top: "source", pre: chart("When to drain", [d("Is the source something you can drain, cut or remove?"), a, b([["No", s("Antibiotic. Look again if no better in 48 hours")], ["Yes", d("How fast is the patient failing?"), b([["Fast, or flesh-eating", e("Now, while you resuscitate")], ["Steady", s("As soon as fit, within 6–12 hours")], ["Stable, infected pancreas", s("Wait until it walls off")]])]])]), post: `<h3>Why it fails</h3>${L(["Part of the source was left behind", "Leak goes on", "Wrong antibiotic"])}<p>Look with repeated examination and scans. A needle drain can buy time, but do not delay the definite operation once the patient is stable. Do not leave drains routinely after belly surgery, except for the pancreas. Skin germs from a drain can be ignored.</p>` },
{ top: "refractory", pre: chart("Still in shock", [e("Noradrenaline over 0.5 microgram/kg/min"), a, d("Missed cause?"), a, b([["Source not drained", e("Surgeon now")], ["Wrong antibiotic", s("Widen. Add amikacin if the kidneys allow")], ["Heart, clot, chest", s("Ultrasound of heart and lungs")], ["Acid or low calcium", s("Blood gas. Correct")]]), a, s("Hydrocortisone and vasopressin, if not yet given"), a, s("Arterial line, ventilator, dialysis"), a, ok("Talk with the family about goals of care")]), post: `<h3>What else the guide says</h3>${L(["<b>Albumin</b> 5% or 20% if fluid is still needed; aim for blood albumin above 30 g/L early in severe shock. WHO 2026 advises against routine albumin.", "<b>Sedation:</b> as little as possible. It lowers the pressure. Combine an opioid with another drug to use less of each.", "<b>Breathing support:</b> mask ventilation or a ventilator.", "<b>Dialysis:</b> the continuous type is preferred in shock. Starting early or late gives the same survival.", "<b>Bicarbonate:</b> check the blood gas every 2 hours for 6 hours, then every 4 hours."])}` },
{ top: "cultures", post: `<h3>The label and the form</h3>${L(["Name, age, sex, CID and phone number; ward; date and time; which arm for each bottle", "On the form also: clinical findings, <b>travel in the last 12 months</b>, antibiotics now and recently, your name and signature"])}<h3>What a blood film shows in sepsis</h3>${tbl(["Cells", "Signs"], [["White", "Too many or too few, young forms (bands), holes and dark grains in the cells"], ["Red", "Broken pieces (schistocytes): think of DIC. Odd sizes and shapes"], ["Platelets", "Low"]])}<h3>Nurse’s first hour</h3><p>${P(36, 41)}</p>${O(["Open two large veins, 18–20 G", "Two sets of blood cultures, and other cultures", "Antibiotic within 1 hour", "Fluid 300–500 mL, then check again", "Oxygen to 94% or more", "Lactate, as the doctor advises", "Blood count, CRP, kidney, liver, electrolytes, glucose"])}<p>Give long antibiotic infusions through a separate line, not the vasopressor line.</p>` },
{ id: "after", title: "After sepsis: what to tell the family", html: `
<p>${P(41)}</p>${L(["Tiredness, weak muscles, worry, low mood and poor memory are common for months. This is called post-sepsis syndrome.", "Plan together: what matters to the patient now and later.", "Arrange physiotherapy and occupational therapy.", "Finish the antibiotic as told. Keep the wound clean.", "<b>Come back at once</b> for fever, confusion, fast breathing, little urine, or cold blotchy skin."])}` },
{ top: "children" },
{ id: "compare", title: "Bhutan compared with the world", html: `<p>Main comparisons: Surviving Sepsis Campaign 2021, its 2026 update, WHO 2026 and WHO AWaRe 2022.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
<h3>Recognise</h3>
${qa("Student", "Define sepsis in one line.", "Life-threatening organ damage caused by an uncontrolled reaction of the body to infection.")}
${qa("Student", "What is septic shock?", "After enough fluid, a vasopressor is still needed for a mean pressure of 65, and lactate is above 2.")}
${qa("Student", "Which score does Bhutan use, and what number starts treatment?", "NEWS, 5 or more.")}
${qa("Student", "Name the seven items in NEWS.", "Breathing rate, SpO₂, oxygen use, temperature, systolic pressure, pulse, alertness.")}
${qa("Intern", "Breaths 26, SpO₂ 93% in air, temperature 38.6, BP 98/60, pulse 118, alert. NEWS?", "3 + 2 + 0 + 1 + 2 + 2 + 0 = <b>10</b>. High risk. Start now.")}
${qa("Intern", "The white count is normal. Is sepsis excluded?", "No.")}
<h3>First hour</h3>
${qa("Student", "Name the five parts of the first hour.", "Lactate, cultures, antibiotic, fluid, vasopressor.")}
${qa("Intern", "Cultures will take 40 minutes. The patient is in shock. Wait?", "No. Give the antibiotic.")}
${qa("Intern", "When may you take up to 3 hours before the antibiotic?", "Sepsis is only possible and there is no shock.")}
${qa("Intern", "Creatinine is 4 mg/dL. Do you halve the first meropenem dose?", "No. Full dose for 24 hours, then adjust.")}
${qa("Intern", "Mean pressure of 84/45?", "45 + 39 ÷ 3 = 58. Too low.")}
<h3>Fluid and pressure</h3>
${qa("Doctor", "Must you finish 30 mL/kg before noradrenaline?", "No.")}
${qa("Doctor", "Heart failure with sepsis and low pressure. Fluid?", "Yes, 200–500 mL over 15 minutes to 1 hour, with an early check of the lungs.")}
${qa("Doctor", "Leg raise: pulse pressure goes from 30 to 36. What does it mean?", "Up by 20%. Fluid will probably help.")}
${qa("Doctor", "And from 30 to 31?", "Fluid will not help. Use noradrenaline.")}
${qa("Doctor", "How do you mix noradrenaline for an arm vein?", "4 mg (4 mL) with 46 mL saline or 5% dextrose: 80 microgram in 1 mL.")}
${qa("Doctor", "60 kg, 0.1 microgram/kg/min, single strength. Pump rate?", "0.1 × 60 × 60 ÷ 80 = <b>4.5 mL an hour</b>.")}
${qa("Doctor", "When does Bhutan add vasopressin, and how much?", "At noradrenaline 0.5 microgram/kg/min: 0.03 units/min.")}
${qa("Doctor", "When do you add hydrocortisone?", "Noradrenaline or adrenaline 0.25 or more for at least 4 hours. Give 50 mg IV every 6 hours.")}
${qa("Doctor", "The skin around the drip turns white. First step?", "Stop the pump and leave the cannula in. Restart in another place.")}
<h3>Antibiotic and source</h3>
${qa("Intern", "Unknown source in a health centre?", "Ceftriaxone 2 g IV. If there is none: ampicillin 2 g with gentamicin 5 mg/kg.")}
${qa("Intern", "Pneumonia from home: what must you always add?", "Azithromycin or doxycycline.")}
${qa("Doctor", "Three drugs for flesh-eating infection?", "Piperacillin-tazobactam or meropenem, with vancomycin and clindamycin. And surgery now.")}
${qa("Doctor", "Meropenem in hospital-acquired meningitis?", "2 g every 8 hours, twice the usual later dose.")}
${qa("Doctor", "Amikacin with CrCl 25?", "Do not use.")}
${qa("Doctor", "Perforated appendix, fully controlled. How long do antibiotics go on?", "4 days.")}
${qa("Doctor", "Why not culture an old drain?", "It grows germs that live on the drain, not the germs that cause the illness.")}
${qa("Doctor", "Should you give vitamin C?", "The guide allows it. WHO 2026 and SSC 2021 advise against it. Do not give it.")}
${qa("Doctor", "Can procalcitonin tell you to start antibiotics?", "No. It helps you stop.")}
<h3>Cases</h3>
${qa("Case", "Health centre: a farmer of 45, fever for 3 days, breaths 24, SpO₂ 95%, BP 96/60, pulse 112, 38.8 °C, alert. What do you do?", O(["NEWS: 2 + 1 + 0 + 2 + 2 + 1 = 8. High.", "Two cannulas. 500 mL Ringer lactate over 15–30 minutes. Oxygen if below 94%.", "Ceftriaxone 2 g IV.", "Look for a black scab. Add doxycycline 100 mg.", "Call with SBAR. Send within 1–2 hours. Check NEWS every 15–30 minutes on the way."]))}
${qa("Case", "District hospital: woman of 60, 50 kg, urine infection. After 1.5 L her mean pressure is 58 and her lungs crackle. What now?", O(["No more fluid.", "Noradrenaline in a large arm vein: 0.1 microgram/kg/min is 3.8 mL an hour, single strength.", "Ultrasound: a blocked, infected kidney must be drained urgently.", "Check the site every 30–60 minutes. Refer for intensive care."]))}
${qa("Case", "Diabetic man: painful swollen thigh, purple blisters, BP 80/40. What do you do first?", O(["Think of flesh-eating infection. Do not wait for a scan.", "Fluid, noradrenaline, three antibiotics.", "Surgeon at once: operate while you resuscitate."]))}` },
refs("sepsis", ["ssc21", "ssc26u", "whosep26", "aware22", "delphi25", "btcro26", "bturine26"])
]});
})();
