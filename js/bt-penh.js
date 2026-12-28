/* Bhutan guidelines: Package of Essential NCD (PEN) Interventions for Hospitals, first edition 2015. Our own summary; pages are printed page numbers (PDF page = printed + 8) */
(function () {
const topics = [
{ id: "risk", pg: "1–4, 47–50", pdf: 9, t: "Heart risk: ask, measure, treat by the sum",
  one: ["Add age, sex, tobacco, **upper** blood pressure, diabetes and cholesterol: the **10-year risk** decides, not one number alone."],
  b: [
    ["s", "Whom", ["Over 18 with one of: tobacco; waist from 80 cm (women), 90 cm (men); high pressure; diabetes; family with early heart disease, diabetes or kidney disease", "Everybody at 35, then every 3–4 years"]],
    ["do", "First visit", ["Ask: heart, stroke, TIA, diabetes, kidney; chest pain, breathless, **calf pain when walking**; medicines; tobacco, alcohol, work, 30 minutes movement on 5 days", "Waist, pressure, heart, lungs, belly, foot pulses; diabetes: look at feet, feeling", "Sugar, urine for protein and sugar, cholesterol if possible", "Send on? Otherwise read the risk"]],
    ["red", "Send on", ["Over 140/90 and **under 40 years** (kidney, hormones?)", "Over 140/90 (diabetes 130/80) with 2–3 medicines", "Known heart disease, stroke, kidney disease, angina, calf pain, worse heart failure", "Protein in urine over 2+", "New diabetes, thin, under 30: insulin needed", "Sugar over 14 mmol/L (252 mg/dL) with full metformin and a sulfonylurea", "Foot ulcer, bad infection, sight worse or no eye check for 2 years"]],
    ["tb", "What to do", ["Risk", "Do", "Again"], [
      ["Under 10%", "Food, movement, no tobacco", "2 years"],
      ["10–19%", "The same", "3 months until reached, then 6–9"],
      ["20–29%", "From 140/90 (diabetes 130/80) one medicine; statin if diabetic", "3–6 months"],
      ["**30% and more**", "From 130/80 a medicine, **statin**, aspirin (see the warning)", "3–6 months; still 30%: referral hospital"]]],
    ["s", "Treat whatever the risk is", ["Pressure lasting at **160/100**", "Fasting sugar over 6 mmol/L in spite of diet: metformin", "Heart attack, stroke, TIA, leg arteries before: as over 30%", "Total cholesterol **8 mmol/L** (about 310 mg/dL): statin"]],
    ["dose", "Doses once a day", [
      ["Hydrochlorothiazide", [["", "12.5 to 25 mg"]]], ["Amlodipine", [["", "5–10 mg"]]], ["Enalapril", [["", "5–20 mg (small start 2.5)"]]], ["Losartan", [["", "25–100 mg"]]], ["Atenolol", [["", "50–100 mg"]]], ["Atorvastatin", [["", "10–40 mg"]]],
      ["Metformin", [["Week 1", "500 mg at breakfast"], ["Then", "500 mg twice"], ["Most", "2 g a day"]]]]],
    ["s", "Risk is higher than the chart says", ["Already on tablets, early menopause, next age box soon", "Fat belly, sits much, family (men before 55, women before 65)", "Triglycerides over 2, low HDL, protein in urine, fast pulse, poverty", "Stopped smoking less than 1 year ago = still a smoker"]],
    ["s", "Feet and family", ["Sugar in the pocket when on tablets or insulin", "Wash lukewarm, dry between the toes, no barefoot, do not cut corns, look every day"]]],
  flag: ["**Aspirin** for people over 30% without heart attack or stroke: no longer usual, because bleeding takes away the gain.",
    "Low risk is checked again after 2 years on page 3, after 12 months on page 4.",
    "Page 2 writes 8 mmol/L = 320 mg/dL; it is about 310. The old WHO/ISH charts of the book (pages 49, 50) were replaced by WHO in 2019; the calculator below is newer.",
    "Pressure and sugar: the Bhutan protocols of 2025 replace this chapter."],
  cmp: [
    ["Charts", "WHO/ISH, region SEAR D", "WHO 2019: new charts, South Asia", "Use the new ones", "diff", ["whoheartsr"]],
    ["Aspirin without illness", "Over 30%", "USPSTF 2022: not begun from 60 years; 40–59 only case by case", "Only after infarct, stroke, or by the specialist", "diff", ["uspstfasa"]]] },

{ id: "cancer", pg: "5–9, 37, 46", pdf: 13, t: "Cancer: signs that must not wait",
  one: ["Treatable cause possible: treat **once**, see again. Still there: send. Do not say “cancer” before it is proven, but say why the test matters."],
  b: [
    ["tb", "Sign → where", ["Sign", "Think of", "Do"], [
      ["Breast lump, skin or nipple drawn in, discharge, lump in the armpit", "Breast", "Referral hospital"],
      ["Blood after sex, between periods, after menopause; discharge", "Cervix", "Look, VIA, colposcopy"],
      ["Belly swollen, discomfort", "Ovary", "Ultrasound"],
      ["Stool changed, blood, thinner, pale", "Bowel", "Blood count, stool test, colonoscopy"],
      ["Sore, lump, white or red patch in the mouth over 2–3 weeks", "Mouth", "Dentist, ENT"],
      ["Hoarse over 3 weeks", "Larynx", "ENT"],
      ["**One** ear deaf, nose blocked or bleeding, double vision", "Nose-throat", "ENT"],
      ["Mole: uneven, edge, colours, over 6 mm (added), bleeding; sore that does not heal", "Skin", "Biopsy"],
      ["Purple spots", "Kaposi sarcoma", "HIV test (added)"],
      ["Urine weak, often", "Prostate", "Finger"],
      ["**Blood in the urine without pain**", "Bladder", "Send"],
      ["White pupil, squint in a child", "Retinoblastoma", "**At once**"],
      ["Testis swollen", "Testis", "Ultrasound (added)"],
      ["Pale, fever, night sweat, glands", "Blood, lymph", "Blood count, chest X-ray"],
      ["Bone pain at night, breaks without a fall", "Bone", "X-ray"],
      ["Upper belly, swallowing", "Stomach, gullet", "Endoscopy"],
      ["Yellow, mass, water in the belly", "Liver, bile, pancreas", "Ultrasound"],
      ["Cough over 3 weeks, blood", "Lung", "X-ray, sputum for TB"],
      ["Headache in the morning, vomiting, fit", "Brain", "CT"]]],
    ["s", "Cervix", ["Look with the speculum. **Growth or ulcer: national hospital at once.** No growth: colposcopy", "Others: miscarriage, DMPA, infection, polyp, fibroid"]],
    ["s", "Breast", ["Both breasts, armpits, neck", "**From 30**: any sign → surgeon now", "Under 30, only a lump, no family: once more after the next period. Still there or other sign: send"]],
    ["s", "Preventing", ["HPV vaccine for girls at 12, hepatitis B", "Endoscopy for long upper belly pain", "Mammography from 50, earlier with family; cervix test"]]],
  flag: ["The test for the cervix is now **HPV**, no longer the Pap smear: see <a href=\"#/bt/cascr\">Cancer screening</a>. The vaccine is now given to boys and girls: see <a href=\"#/bt/epi\">Vaccines</a>."] },

{ id: "pain", pg: "10–11, 38", pdf: 18, t: "Cancer pain",
  one: ["**By mouth, by the clock, with a laxative.** The right dose is the one that takes the pain away. 80 of 100 can be freed of pain."],
  b: [
    ["do", "Steps", ["How strong? Where? Which medicines?", "Paracetamol or ibuprofen", "Add amitriptyline for burning nerve pain", "Codeine 30 mg every 4 hours", "Not enough: **morphine 2.5–5 mg every 4 hours**", "Extra dose = **1/6 of the 24 hours’ dose**", "See again after 1–2 days: raise by 30%", "No help: specialists, radiation, operation"]],
    ["tb", "Side effects", ["", "Do"], [["Constipation: nearly all", "Senna or lactulose **from the first day**"], ["Nausea", "Medicine for some days"], ["Sleepy, confused", "**Half the dose**, doctor; kidney, calcium?"]]],
    ["red", "Care", ["COPD, kidney failure, old, thin: small dose, longer gap"]]],
  flag: ["Page 10 lists diazepam and dicyclomine beside amitriptyline as helpers. **Diazepam with morphine** can stop the breath; it is no pain medicine."],
  cmp: [["Second step", "Codeine before morphine", "WHO 2018: any strength at the start, by the pain", "Strong pain: morphine at once, as the chart on page 11 also shows", "diff", ["whocancer18"]]],
  rel: [["cancer-pain", "Cancer pain"], ["palliative-care", "Palliative care"]] },

{ id: "life", pg: "12–14, 39–46", pdf: 20, t: "Food, movement, salt, sugar, mind",
  one: ["**Salt under 5 g** (1 flat teaspoon) all together, 5 handfuls of fruit and vegetables, **30 minutes on 5 days**."],
  b: [
    ["tb", "Goals", ["What", "How much"], [
      ["Salt", "5 g a day; less suja, ezay, pickles, dried fish. Bhutan eats 9 g"],
      ["Fruit, vegetables", "400–500 g = 5 portions. One = apple, orange, small banana, ½ mango, ¼ papaya, 3 spoons of cooked vegetables"],
      ["Sugar", "Under 20 g; a fizzy drink 200 mL has 4–6 teaspoons"],
      ["Fat", "Under 2 spoons of oil; no dalda, hard margarine; do not heat until it smokes"],
      ["Fish, meat", "Fish 3 times a week; chicken without skin rather than red meat"],
      ["Movement", "30 minutes, 5 days: walk fast, carry water, chop wood, stairs"],
      ["BMI", "18.5–22.9 good; from 23 change life; 25 too heavy; 30 obese. Ideal weight = 22 × height²"],
      ["Waist", "Men 90, women 80 cm"]]],
    ["s", "Mind", ["Prayer, meditation, music, walk, family, sleep early, laugh: up to an hour a day", "Asks for death: stay, send"]],
    ["s", "Taking tablets", ["Why, how much, how often; say it back", "**For life, also without complaints.** Which tablet is for daily use, which for attacks", "Box for tablets, card, enough at home"]],
    ["s", "Children under 1 year", ["No added salt, no sugar"]]],
  flag: ["Page 43: sugar “20 g or 3 **table**spoons”. 20 g are 5 **tea**spoons; 3 tablespoons are about twice as much.",
    "Page 43 says “reduce salt when cooking by adding high amounts of salt”: a misprint. Add little.",
    "Page 40: the groups 25–29.9 and 27–29.9 overlap.",
    "Page 42 and 44 speak of short fats in coconut oil and advise it for deep frying. Its fat is mostly saturated: seldom."] },

{ id: "habits", pg: "14–15, 40", pdf: 22, t: "Tobacco and alcohol",
  one: ["Both with the **5 A**. **Who drinks heavily every day must not stop alone.**"],
  b: [
    ["s", "Tobacco", ["Date, family, throw away; again in the same month, then monthly for 4 months, after 1 year. More: <a href=\"#/bt/tobacco\">Stopping tobacco</a>"]],
    ["s", "Alcohol", ["Best none; never begin “for the heart”", "Limit: men 2, women 1 unit a day, at least 2 days without", "1 unit = 8 g = ½ pint of beer, 100 mL wine, 25 mL spirits", "None: pregnant, breastfeeding, driving, machines, liver, with metronidazole, warfarin, phenytoin, nitrates"]],
    ["dose", "Withdrawal in the ward (page 15)", [
      ["Diazepam by mouth", [["Day 1–2", "20 mg three times a day"], ["Day 3–4", "15 mg three times"], ["Day 5–6", "10 mg three times"], ["Day 7–8", "5 mg three times"], ["Day 9–10", "5 mg at night"]], "“Not a fixed regimen”: fit it to the signs."],
      ["Thiamine", [["", "75 mg twice a day, 3–6 months"]], "Added: first by injection, **before any glucose**."]]]],
  flag: ["**60 mg diazepam a day** at the start is much for old, small or sick people. The sentence about the liver (bilirubin over 4 mg/dL or signs of brain disturbance) is cut off in the book. It surely means: **take care**. In bad liver disease use a short one, lorazepam, in small doses, and look at the breath before each dose.",
    "Page 40 says 1 **pint** of beer = 1 drink = 8 g; page 12 says **half** a pint. Half is right."] },

{ id: "chest", pg: "16–17, 26–27", pdf: 24, t: "Chest pain and heart attack",
  one: ["Pressing pain at rest, over 20 minutes, sweat, nausea: **ECG within 10 minutes, aspirin 300 mg to chew**, opening treatment within 12 hours."],
  b: [
    ["tb", "Which pain?", ["", "Heart attack", "Stable angina", "Not the heart"], [["Begins", "Also at rest", "On effort", "Cough, touch, movement"], ["Lasts", "30 minutes and more (added: think of it from 20)", "Under 10 minutes, rest helps", "Seconds or days"], ["With", "Sweat, nausea, breathless", "Pressure", "Sharp, one point"]]],
    ["s", "Careful", ["**Diabetic, women, old people: little or no pain**", "Others: aorta (added), lung clot, pericarditis, pleura, gullet, shingles, ribs"]],
    ["do", "Heart attack: do", ["Semi-sitting, ECG with 12 leads", "Aspirin 150–300 mg, chewed", "Nitrate under the tongue: isosorbide dinitrate 2.5–10 mg or glyceryl trinitrate 0.5–1 mg", "Morphine 5–10 mg slowly IV, 2 mg a minute (added: begin with 2–4 mg)", "Water on the lung: furosemide 20–50 mg slowly IV", "Pressure over 160/100: lower with care", "Troponin; do not wait for it if the ECG is clear", "**Dissolve the clot within 12 hours**, best in the first 3; then transfer"]],
    ["s", "Two of three = heart attack", ["Typical pain, ECG, troponin"]],
    ["tb", "Afterwards, every day", ["Medicine", "Dose"], [["Aspirin", "75–150 mg for life"], ["Atenolol", "50–100 mg, 1 year at least"], ["Enalapril", "10–20 mg, with weak heart or large infarct"], ["Atorvastatin", "10–40 mg"], ["Nitrate under the tongue", "When needed"]]],
    ["s", "Stable angina", ["Aspirin, atorvastatin 20–40, atenolol; not enough or not tolerated: amlodipine 5–10", "First month after infarct: every 1–2 weeks", "Send: pain again, failure, rhythm"]],
    ["s", "Not with", ["Atenolol: asthma, block, pulse under 50, fresh failure", "Aspirin: bleeding ulcer or brain", "Enalapril: pregnant, high potassium, both kidney arteries narrow", "Nitrate (added): upper pressure under 90, right heart infarct, **sildenafil**"]]],
  flag: ["Page 26: **promethazine into the muscle**. Before or after dissolving a clot no injection into muscle: large bleeding. Give the medicine against vomiting into the vein.",
    "Oxygen for all: today only if saturation is under 90%.",
    "**Clopidogrel is missing**; today it is given together with aspirin. Atenolol was replaced by bisoprolol or metoprolol; statin 40–80 mg.",
    "“Refer when stable for possible thrombolysis”: do not wait. If you can dissolve, do it on the spot."],
  cmp: [
    ["Oxygen", "2–4 L for all", "ESC 2023, ACC/AHA 2025: only under 90%", "Measure first", "diff", ["esc23", "acc25"]],
    ["Two against the clot", "Aspirin alone", "Aspirin and a second one, usually 12 months", "Aspirin + clopidogrel", "diff", ["acc25"]],
    ["Statin", "10–40 mg", "High dose for all", "Atorvastatin 40–80 mg", "diff", ["acc25"]]],
  rel: [["angina-adult", "Angina"]] },

{ id: "breath", pg: "18, 28", pdf: 26, t: "Breathless and cough: which illness?",
  one: ["Breath over 30, confused, peak flow under 50%, **saturation under 90%: severe.** Cough over 2 weeks: sputum for TB."],
  b: [
    ["tb", "Finding → likely", ["Finding", "Likely"], [["Whistling, tight", "Asthma, COPD. Peak flow over 80% light, 50–80% middle, under 50% severe; **silent chest: in danger**"], ["Over 38 °C, pus, pain on breathing", "Pneumonia"], ["Both legs swollen, crackles", "Heart failure"], ["Cough over 2 weeks, blood, thinner, HIV, TB before", "TB, lung cancer"], ["Sudden, one leg swollen (added)", "Lung clot"]]],
    ["do", "Heart failure", ["Pressure, pulse, legs, crackles, liver, third sound", "X-ray, ECG, urine, blood count, sugar, salts, kidney, liver", "Send for echo, thyroid, fats", "Water: furosemide 40 mg, then 20–40 mg a day; light: hydrochlorothiazide 12.5–25 mg", "Weak pump: enalapril, kidney and potassium first", "Beta-blocker when dry, small dose, slowly up", "Spironolactone 25–50 mg: potassium!", "Salt less, weigh daily (added)"]]],
  flag: ["Page 28 has “**Not heart failure**” in both boxes. The one over the treatment must read “**Heart failure**”.",
    "Page 18 sends heart failure to chapter 14; it is chapter **15**."],
  cmp: [["Weak pump", "Diuretic, ACE inhibitor, beta-blocker, sometimes spironolactone", "ESC 2021: all four together: ACE inhibitor or ARNI, beta-blocker, spironolactone, **SGLT2 inhibitor**", "Ask for dapagliflozin or empagliflozin", "diff", ["eschf21"]]],
  rel: [["acute-heart-failure", "Acute heart failure"]] },

{ id: "asthma", pg: "29–33", pdf: 37, t: "Asthma and COPD",
  one: ["Asthma: **inhaled steroid is the treatment**, salbutamol only relief. COPD: stop smoking first."],
  b: [
    ["tb", "Which one?", ["", "Asthma", "COPD"], [["Start", "Childhood, youth", "After 40"], ["Course", "Comes and goes, night, early morning", "Always, slowly worse"], ["With", "Hay fever, eczema", "Over 15 years 20 cigarettes; smoke of the hearth, dust"], ["Salbutamol 2 puffs, 15 minutes", "**Peak flow 20% better**", "Less"]]],
    ["tb", "Asthma under control?", ["", "Good", "Not"], [["By day, or salbutamol", "Up to 2 a week", "3 and more"], ["At night", "Up to 2 a month", "3 and more"], ["Peak flow", "Over 80%", "Less"], ["Severe attack in the last month", "No", "**Not controlled**"]]],
    ["do", "Not controlled", ["Watch how the person inhales, spacer; does he take it?", "None yet: beclometasone 200 micrograms twice a day", "Already: double", "Highest dose and still bad: prednisolone 0.5 mg/kg, send"]],
    ["s", "Good for 3 months: go on, review", ["Dust: wet mop, no carpet, beds into the sun; cockroaches, tobacco, hearth"]],
    ["tb", "COPD, stable", ["", "Give"], [["Middle", "Salbutamol 2 puffs up to 4 times"], ["Severe", "+ ipratropium 2 puffs up to 4 times, theophylline 300 mg twice, beclometasone 200–400 twice"], ["Legs swollen", "+ furosemide 40 mg"]]],
    ["tb", "Attack", ["", "Do"], [
      ["Light", "Salbutamol up to 4 puffs every 20 minutes for 1 hour"],
      ["Middle", "Up to 8 puffs every 20 minutes, look after 2 hours"],
      ["**Severe**", "Salbutamol by nebuliser every 15 minutes, oxygen, ipratropium, prednisolone 1 mg/kg at least 5 days, or hydrocortisone 100 mg IV every 6 hours. Look after 1 hour"]]],
    ["s", "Antibiotic if over 38 °C or pus", ["Amoxicillin 500 mg every 8 hours, 5 days, or erythromycin 500 mg every 6 hours"]],
    ["s", "Home if", ["Peak flow better, breath under 20. Salbutamol 2 puffs every 4 hours if needed, prednisolone 5 days, **back in 1 week**"]],
    ["red", "Send", ["Confused, sleepy, tired, no better after 2 hours; oxygen and nebuliser on the way"]]],
  flag: ["Page 29: both columns are headed “Consider **COPD** if”. The left one is **asthma**.",
    "Page 32 says “antibiotic should be given to **all** exacerbations”, and below it only with fever or pus. The second is right.",
    "Salbutamol by nebuliser **1 mg** is little for adults; usual are 2.5–5 mg.",
    "Oxygen “over 4 L/minute” for all: in **COPD** too much oxygen can make sleepy and stop the breath. Goal 88–92%; asthma 93–95%.",
    "Erythromycin raises **theophylline**: fits, bad rhythm. Not together."],
  cmp: [
    ["Asthma relief", "Salbutamol alone allowed in light asthma", "GINA: never salbutamol alone; best steroid + formoterol as relief", "Steroid for everyone with asthma", "diff", ["gina"]],
    ["COPD basis", "Salbutamol, theophylline, steroid", "GOLD: long acting (LAMA + LABA); steroid only with many eosinophils and attacks, never alone; theophylline no longer", "Ask for tiotropium", "diff", ["gold26"]],
    ["COPD attack", "Prednisolone 1 mg/kg", "GOLD: 40 mg for 5 days", "40 mg is enough", "diff", ["gold26"]]],
  rel: [["asthma-adult", "Asthma"], ["copd-adult", "COPD"]] },

{ id: "swell", pg: "19–21", pdf: 27, t: "Swollen legs, one leg, loss of weight",
  one: ["Both: heart, liver, kidney, **pregnancy**. One: **clot** until proven otherwise. Always test urine for protein."],
  b: [
    ["tb", "Both legs", ["Also", "Likely", "Begin"], [["Crackles, neck veins, fast pulse", "Heart", "Less salt, furosemide 40–80 mg"], ["Yellow, water in the belly", "Liver", "Less salt, spironolactone"], ["Swollen face, pale", "Kidney", "Less salt, furosemide 40–80 mg"], ["**Pregnant**, high pressure", "Pre-eclampsia", "Methyldopa, to the obstetrician; severe: **magnesium sulfate** (added)"]]],
    ["tb", "One leg", ["Look", "Likely", "Do"], [["Swollen, calf hurts; operation, bed, pill, pregnancy", "**Clot**", "Send today"], ["Red, hot, fever", "Cellulitis", "Antibiotic"], ["Brown skin, ulcer, veins", "Weak veins", "Send"], ["Purple lumps", "Kaposi sarcoma", "Send"]]],
    ["tb", "Thinner: over 10% in 6 months or 5% in 1 month", ["Also", "Test"], [["Cough, night sweat", "Sputum, X-ray (**diabetics get TB more often**)"], ["Glands, no cause", "Blood count, search for cancer"], ["Fever", "HIV"], ["Thirst, much urine", "Sugar"], ["Eats well, sweats, trembles, fast pulse", "Thyroid"], ["No appetite, sad", "Depression"]]]],
  rel: [["oedema-adult", "Oedema"], ["weightloss-adult", "Loss of weight"]] },

{ id: "coma", pg: "22–24", pdf: 30, t: "Unconscious",
  one: ["Side position, airway, vein, **sugar in the first minute**. Then: fit, injury, pregnancy, poison, fever?"],
  b: [
    ["do", "First", ["Left side (not if the neck may be hurt)", "Circulation, airway, breath; stop bleeding; IV line", "**Sugar**, salts, urine ketones", "GCS, pupils, one side weak? stiff neck, rash, swollen lips, bite", "Ask: fall, fits, sugar tablets, alcohol, pesticide, allergy, sting, snake, fever, mind"]],
    ["tb", "Cause → do", ["Cause", "Do"], [
      ["Sugar 50 mg/dL (2.8) and less", "Awake: 20–30 g glucose or juice, again after 15 minutes. **Unconscious: glucose 25% 100 mL IV**"],
      ["Ketones +++ or sugar over 18 mmol/L", "Salt water 1 L in half an hour, insulin 10 units IV or IM, send"],
      ["Fit", "Diazepam 10 mg IV slowly (5 mg a minute) or into the rectum"],
      ["**Fit in pregnancy**", "**Magnesium sulfate 4 g IV in 5–15 minutes**; again: 2 g"],
      ["Allergic shock", "**Adrenaline 0.5 mg (0.5 mL of 1 in 1,000) into the muscle**, every 5 minutes; lie flat, salt water; then dexamethasone 8 mg, promethazine 25 mg"],
      ["Injury, upper pressure under 90", "Salt water, stop bleeding, send"],
      ["Fever, stiff neck", "Meningitis, malaria: treat now"],
      ["Pesticide", "Antidote, send"],
      ["Snake", "Antivenom: <a href=\"#/bt/snake\">Snakebite</a>"],
      ["Paralysis", "Airway, send"]]]],
  flag: ["Low sugar begins today at **70 mg/dL (3.9)**; a person with signs is treated at any low value, not only under 50.",
    "Allergic shock is written “with upper pressure under 90”. **Do not wait for that**: skin and breath, or skin and vomiting, are enough for adrenaline.",
    "Insulin 10 units at once: **potassium first**. Under 3.5 mmol/L insulin can stop the heart. Before that only salt water.",
    "Two times for no answer to sugar: 15 and 10 minutes. Test again after 15."],
  rel: [["coma-adult", "Coma"], ["anaphylaxis-adult", "Anaphylaxis"], ["hypoglycaemia-adult", "Low sugar"]] },

{ id: "stroke", pg: "25", pdf: 33, t: "Stroke and TIA",
  one: ["**Sudden** = brain attack. Note the hour, sugar, send. Signs still there = stroke, not TIA."],
  b: [
    ["s", "Sudden", ["Weak or numb on one side, face hangs", "Cannot speak or understand", "Sight gone, unsteady, worst headache"]],
    ["do", "Do", ["**When was the person last well?**", "Sugar, pressure, pulse, heart, neck, swallowing: nothing by mouth", "Signs remain: **referral hospital at once**", "Signs gone (TIA): aspirin 300 mg, then 75–150; statin 20–40 mg; pressure tablets from 140/95; send for CT, neck arteries, ECG"]]],
  flag: ["The book leaves out dissolving the clot (within 4.5 hours). See <a href=\"#/bt/stroke\">Stroke, Bhutan</a>. Signs still present: **no aspirin before the CT**.",
    "TIA danger is highest in the first 2 days: send the same day, not “as necessary”."],
  cmp: [["After TIA", "Aspirin", "AHA/ASA: high danger: aspirin + clopidogrel for 21–90 days, then one", "After bleeding is excluded", "diff", ["ahastr26"]]],
  rel: [["stroke-adult", "Stroke"]] },

{ id: "rheum", pg: "34–35", pdf: 42, t: "Rheumatic fever: penicillin every 3–4 weeks",
  one: ["After sore throat: joints, heart, dancing movements. **Benzathine penicillin for years** saves the valves."],
  b: [
    ["tb", "Jones", ["Major", "Minor"], [["Heart inflamed; several joints; chorea; ring rash; lumps under the skin", "Fever; joint pain; ESR, CRP or white cells up; PR long in the ECG"]]],
    ["s", "Diagnosis", ["**Streptococcus in the last 45 days** (ASO, swab, scarlet fever) **and** 2 major, or 1 major + 2 minor", "Again, with known valve disease: 2 minor + streptococcus are enough", "Chorea or silent heart inflammation: alone enough", "Valve disease first seen late: nothing more needed. Exclude infected valve and birth defect"]],
    ["dose", "So that it does not return", [
      ["Benzathine penicillin into the muscle, every 3–4 weeks", [["Over 30 kg", "1.2 million units"], ["Under 30 kg", "600,000 units"]]],
      ["Penicillin V by mouth", [["", "250 mg twice a day"]]],
      ["Erythromycin (allergy)", [["", "250 mg twice a day"]]]]],
    ["tb", "How long", ["Heart", "Until"], [["Healthy", "5 years or age 18, the longer"], ["Light leak, healed", "10 years or 25"], ["**Severe, or operated**", "Life"]]]],
  cmp: [["Interval", "3–4 weeks", "WHO 2024 keeps long-lasting penicillin", "Same; every 3 weeks if it returns", "same", ["whorf24"]]] }
];

const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/penh.pdf", 8);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "penh", title: "Heart, lung, cancer, diabetes in hospital: Bhutan PEN 2015", pdf: PDF, topics,
subtitle: "Risk, chest pain, breathless, asthma, COPD, stroke, coma, swollen legs, cancer signs and pain, rheumatic fever",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["angina-adult", "acute-heart-failure", "asthma-adult", "copd-adult", "stroke-adult", "cancer-pain"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">PEN = Package of Essential Noncommunicable disease interventions, for a hospital with simple means. This page keeps the whole content of the guideline. It is from 2015: where the treatment has changed, a warning stands beside it. Lines with “Added” are not in the book. Newer Bhutan pages: <a href="#/bt/dm">Diabetes</a>, <a href="#/bt/htn">Blood pressure</a>, <a href="#/bt/stroke">Stroke</a>, <a href="#/bt/cascr">Cancer screening</a>.</p>
<div class="glance">
<div><h4>Chest pain</h4><p>ECG in 10 minutes, aspirin 300 mg chewed.</p></div>
<div><h4>Brain attack</h4><p>Hour, sugar, send.</p></div>
<div><h4>Allergic shock</h4><p>Adrenaline 0.5 mg into the thigh.</p></div>
<div><h4>Unconscious</h4><p>Side, airway, sugar.</p></div>
<div><h4>Severe breath</h4><p>Over 30, saturation under 90%.</p></div>
<div><h4>One thick leg</h4><p>Clot?</p></div>
<div><h4>Risk 20%</h4><p>Tablets.</p></div>
<div><h4>Cancer pain</h4><p>Morphine with laxative.</p></div>
</div>
${chart("Emergency by the main sign", [d("What is in front?"), b([["Chest pain", s("ECG, aspirin"), a, e("Infarct: dissolve the clot, send")], ["Breathless", d("Severe?"), b([["Yes", e("Oxygen; whistling: salbutamol, steroid; crackles: furosemide; fever: antibiotic")], ["No", s("Peak flow, X-ray, sputum if over 2 weeks")]])], ["Unconscious", s("Side, airway, sugar"), a, e("Glucose, or by the cause")], ["Sudden weakness", s("Hour, sugar"), a, e("Referral hospital")], ["Rash, swollen lips, breathless", e("Adrenaline now")]])])}` },
top("risk", chart("Risk and tablets", [d("Infarct, stroke, 160/100, or cholesterol 8?"), b([["Yes", e("Treat now")], ["No", s("Read the 10-year risk"), b([["Under 20%", ok("Life, control")], ["20–29%", s("140/90: tablet. Diabetes: statin")], ["30% and more", e("130/80: tablet, statin")]])]])]), calc("cvrcalc", "Calculator: heart risk, 10 years") + drugs(["hydrochlorothiazide", "hydrochlorothiazide"], ["amlodipine", "amlodipine"], ["enalapril", "enalapril"], ["losartan", "losartan"], ["atorvastatin", "atorvastatin"], ["metformin", "metformin"])),
top("cancer", chart("A sign that could be cancer", [d("High suspicion?"), b([["Yes", e("Send now")], ["No", s("Treat the likely cause, date for control"), a, d("Gone?"), b([["Yes", ok("Done; come again if it returns")], ["No", e("Send")]])]])])),
top("pain", "", calc("opioidcalc", "Calculator: opioid dose") + drugs(["paracetamol", "paracetamol"], ["ibuprofen", "ibuprofen"], ["amitriptyline", "amitriptyline"], ["morphine", "morphine"], ["senna", "senna"], ["lactulose", "lactulose"])),
top("life"),
top("habits", "", drugs(["diazepam", "diazepam"], ["lorazepam", "lorazepam"], ["thiamine", "thiamine"])),
top("chest", chart("Pressing chest pain", [s("Pressure, pulse, ECG within 10 minutes, aspirin"), a, d("ST raised?"), b([["Yes", d("Within 12 hours?"), b([["Yes", e("Dissolve on the spot or catheter; transfer")], ["No", s("Treat, transfer")]])], ["No", d("Troponin up or pain at rest?"), b([["Yes", e("Infarct or unstable: treat, send")], ["No", s("Effort only: stable angina. Else look for other causes")]])]])]), drugs(["aspirin", "aspirin"], ["clopidogrel", "clopidogrel"], ["tenecteplase", "tenecteplase"], ["morphine", "morphine"], ["furosemide", "furosemide"], ["bisoprolol", "bisoprolol"], ["metoprolol", "metoprolol"], ["atorvastatin", "atorvastatin"])),
top("breath", "", drugs(["furosemide", "furosemide"], ["enalapril", "enalapril"], ["bisoprolol", "bisoprolol"])),
top("asthma", chart("Attack", [d("Cannot speak, over 30, peak flow under 50%, saturation under 90%?"), b([["Yes", e("Oxygen, salbutamol and ipratropium by nebuliser, steroid"), a, d("Better after 1 hour?"), b([["No", e("Send with oxygen")], ["Yes", s("Watch, go on")]])], ["No", s("Salbutamol 4–8 puffs every 20 minutes, spacer"), a, d("Better?"), b([["Yes", ok("Home, steroid 5 days, 1 week")], ["No", e("As severe")]])]])]), calc("asthmaadult", "Calculator: asthma attack") + calc("goldabe", "Calculator: COPD group") + drugs(["salbutamol", "salbutamol"], ["ipratropium", "ipratropium"], ["prednisolone", "prednisolone"], ["hydrocortisone_iv", "hydrocortisone IV"], ["amoxicillin", "amoxicillin"], ["erythromycin", "erythromycin"])),
top("swell", "", drugs(["furosemide", "furosemide"], ["methyldopa", "methyldopa"], ["magnesium_sulfate", "magnesium sulfate"])),
top("coma", "", calc("anaphdose", "Calculator: adrenaline") + drugs(["adrenaline_im", "adrenaline into the muscle"], ["dextrose", "glucose"], ["diazepam", "diazepam"], ["magnesium_sulfate", "magnesium sulfate"], ["insulin_soluble", "insulin"], ["dexamethasone", "dexamethasone"], ["promethazine", "promethazine"])),
top("stroke", "", drugs(["aspirin", "aspirin"], ["clopidogrel", "clopidogrel"], ["atorvastatin", "atorvastatin"])),
top("rheum", "", drugs(["benzylpenicillin", "benzylpenicillin (short acting, not for prevention)"], ["erythromycin", "erythromycin"])),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>The way of asking and sorting is still good. The treatment of infarct, asthma, COPD and heart failure has changed most since 2015.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Why treat by risk and not by one number?", "Several slightly high values together are more dangerous than one high value.")}
${qa("Student", "What is a TIA?", "Stroke signs that pass completely, mostly within an hour. Signs still there: treat as stroke.")}
${qa("Student", "Asthma or COPD, the best clue?", "Changing and since youth: asthma. After 40, smoke, always there: COPD.")}
${qa("Student", "What is the silent chest?", "So little air moves that no whistle is heard. Danger of death.")}
${qa("Student", "Jones: what is needed besides major and minor signs?", "Proof of a streptococcus within 45 days.")}
${qa("Student", "Why adrenaline into the muscle of the thigh?", "It arrives quickly and safely; under the skin it is too slow, into the vein too dangerous.")}
${qa("Intern", "Morphine 10 mg every 4 hours. Extra dose?", "60 mg a day, one sixth = 10 mg.")}
${qa("Intern", "Sugar 45, unconscious, no vein.", "Glucagon 1 mg into the muscle if there is any (added), vein again, sugar paste inside the cheek in side position while trying. Nothing to swallow.")}
${qa("Intern", "Chest pain, first ECG normal.", "Not excluded. ECG again after 15–30 minutes, troponin again after 3–6 hours.")}
${qa("Intern", "Fit in the 36th week.", "Magnesium sulfate 4 g slowly, side position, pressure, obstetrician.")}
${qa("Intern", "Patient of 26 kg after rheumatic fever.", "Benzathine penicillin 600,000 units every 3–4 weeks.")}
${qa("Doctor", "COPD, saturation 84%.", "Oxygen little by little to 88–92%, venturi mask if possible, look at sleepiness, blood gas.")}
${qa("Doctor", "Infarct and asthma.", "No beta-blocker in the attack; mild asthma: bisoprolol under observation, never atenolol or propranolol at home without control.")}
${qa("Doctor", "Old woman, liver cirrhosis, trembles 24 hours after the last ara.", "Thiamine by injection first, lorazepam 0.5–1 mg by the signs, sugar, potassium, magnesium; not the fixed diazepam scheme.")}
${qa("Doctor", "Risk 32%, no illness before, 64 years. Aspirin?", "No. Pressure, statin, tobacco.")}
${qa("Case", "Man, 58, pressing pain for 2 hours, sweat, ST raised in II, III, aVF, pressure 85/60.", O(["Right heart infarct? Leads on the right side", "Aspirin 300, clopidogrel 300 mg (75 mg if over 75 years)", "**No** nitrate, no morphine now: pressure".replace(/\*\*(.+?)\*\*/, "<b>$1</b>"), "Salt water 250 mL, look, again", "Reasons against dissolving? None: tenecteplase by weight", "Transfer with defibrillator"]))}
${qa("Case", "Woman, 34, asthma, speaks single words, breath 34, saturation 88%.", O(["Severe", "Oxygen to 93–95%", "Salbutamol 5 mg + ipratropium 0.5 mg by nebuliser, again every 20 minutes", "Prednisolone 40–50 mg or hydrocortisone 100 mg IV", "No calming medicine", "No better: magnesium 2 g IV in 20 minutes, send", "Later: inhaled steroid for good"]))}
${qa("Case", "Bee sting, 10 minutes later rash, vomits, pressure 100/60.", O(["Anaphylaxis, although the pressure is over 90", "Adrenaline 0.5 mg into the thigh", "Flat, legs up, oxygen, salt water 500–1,000 mL", "Again after 5 minutes", "Watch at least 6 hours: it may return", "Card, avoid, adrenaline to carry if possible"]))}
${qa("Case", "Farmer, 52, lost 9 of 70 kg in 5 months, drinks much, coughs for 4 weeks.", O(["13%: unusual", "Sugar and sputum both: diabetes and TB often go together", "X-ray, HIV, blood count", "TB with diabetes: insulin may be needed, rifampicin weakens sulfonylureas"]))}` },
refs("penh", ["whoheartsr", "uspstfasa", "whocancer18", "esc23", "acc25", "eschf21", "gina", "gold26", "ahastr26", "whorf24"])
]});
})();
