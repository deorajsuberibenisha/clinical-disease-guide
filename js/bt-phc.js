/* Bhutan guidelines: IMNCI Chart Booklet, 4th edition 2025, for primary health centres. Our own summary; pages are printed page numbers (PDF page = printed + 9) */
(function () {
const topics = [
{ id: "how", pg: "66–70", pdf: 75, t: "How IMNCI works",
  one: ["Every sick child gets the **same short check in the same order**. Signs lead to a **colour**: pink = refer now, yellow = treat here, green = home care. You classify first; you do not need an exact diagnosis."],
  b: [
    ["tb", "Three colours", ["Colour", "Means"], [["**Pink**", "Severe: first dose, then **urgent hospital**"], ["**Yellow**", "A certain treatment at the health centre"], ["**Green**", "Home care and advice"]]],
    ["do", "Child from 2 months up to 5 years: the order", ["Danger signs", "Cough or difficult breathing", "Diarrhoea", "Fever", "Ear problem", "Malnutrition", "Anaemia", "Possible TB", "Vaccines, vitamin A, deworming", "Feeding (under 2 years, moderate malnutrition or anaemia), other problems, the mother’s own health"]],
    ["do", "Young infant from birth up to 2 months: the order", ["Serious bacterial infection", "Jaundice", "Diarrhoea", "Feeding and weight", "Vaccines", "Other problems, the mother’s health"]],
    ["s", "The six principles", ["Look at every sick child for danger signs, and at every young infant for signs of very severe disease", "Then ask about the main symptoms", "Check food, vaccines, HIV where it is common, and other problems in **every** child", "Use only a few signs that really find disease", "Use a small number of essential medicines, and let the family take part", "Teach home care: food, fluid, when to come back at once, when to come for follow-up"]],
    ["s", "The record forms (pages 67–70)", ["One form for each age group. Circle the signs you find, write the class next to them", "Always write: weight, length or height, temperature, breaths in one minute, SpO₂", "At the end: treatment, advice, day of follow-up, signs to return at once, name and signature"]]],
  cmp: [["Way of working", "Age 2 months to 5 years, and birth to 2 months; three colours", "The same in WHO IMCI. Bhutan **adds** SpO₂, blood sugar, a TB check, bilirubin through the skin, and skin diseases", "The Bhutan form asks for more. Use the oximeter in every coughing child and every young infant", "adds", ["whoimci14"]]],
  flag: ["The form on page 67 asks for “High, Low or No” malaria risk. The chart on page 4 uses **Low, Potential or No**. Use the chart."] },

{ id: "danger", pg: "1", pdf: 10, t: "Danger signs, 2 months to 5 years",
  one: ["**One** danger sign is enough: very severe disease. Give first treatment, finish the check quickly and **refer urgently**."],
  b: [
    ["tb", "The signs", ["Ask or look", "Danger sign"], [["Can the child drink or breastfeed?", "**Not able** to drink or breastfeed"], ["Vomiting?", "**Vomits everything**"], ["Fits?", "Convulsion in this illness, or **now**"], ["Look", "**Very sleepy or unconscious**"]]],
    ["do", "What to do", ["Fitting now: diazepam", "Finish the rest of the check quickly", "First dose of **ampicillin and gentamicin** into the muscle", "Treat or prevent low blood sugar", "Keep the child warm", "Phone the hospital and refer urgently"]],
    ["red", "Added: never", ["Never send a child with a danger sign home with tablets", "Never delay the referral for a test"]]],
  rel: [["shock-child", "Shock, children"], ["sepsis-child", "Sepsis, children"]] },

{ id: "cough", pg: "2", pdf: 11, t: "Cough or difficult breathing",
  one: ["Count breaths for a **full minute in a calm child**. Danger sign, stridor when calm or **SpO₂ under 90%**: hospital. Chest indrawing or fast breathing: amoxicillin for 5 days at home."],
  b: [
    ["tb", "Fast breathing", ["Age", "Breaths in one minute"], [["2 up to 12 months", "**50 or more**"], ["12 months up to 5 years", "**40 or more**"]]],
    ["tb", "Class and treatment", ["Signs", "Class", "Do"], [
      ["Danger sign, **or** stridor in a calm child, **or** SpO₂ under 90%", "**Severe pneumonia or very severe disease** (pink)", "Ampicillin + gentamicin, first dose. Oxygen on the way. Refer urgently"],
      ["Chest indrawing **or** fast breathing", "**Pneumonia** (yellow)", "Amoxicillin 5 days. Wheeze, or wheeze that went away with salbutamol: inhaled bronchodilator 5 days. Back in **3 days**"],
      ["None of these", "**Cough or cold** (green)", "Safe cough remedy from 6 months of age. No antibiotic. Back in 5 days if not better"],
      ["Only wheeze", "**Wheeze**", "Inhaled bronchodilator 5 days. Back in 5 days. Wheeze again and again: refer for asthma"]]],
    ["do", "Wheeze with fast breathing or indrawing", ["Give a quick-acting inhaled bronchodilator up to **3 times, 15 to 20 minutes apart**", "Count again and look again for indrawing", "**Only now** choose the class"]],
    ["s", "Always", ["Cough for more than 14 days: send for a TB check", "Teach the mother: back at once with fast or difficult breathing", "If referral is impossible: treat as in the hospital book, chapter pneumonia"]]],
  cmp: [
    ["Chest indrawing without a danger sign", "Pneumonia: amoxicillin by mouth, at home", "WHO 2024: the same, 5 days", "It does not need injections. This changed some years ago; older books call it severe", "same", ["whopd24"]],
    ["Fast breathing only", "5 days", "WHO 2024: **3 or 5 days**", "3 days can be enough. In Bhutan give 5", "diff", ["whopd24"]],
    ["Dose of amoxicillin", "**25 mg/kg** twice a day", "WHO: **40 mg/kg** twice a day (chart: 250 mg under 10 kg, 500 mg from 10 kg, 750 mg from 14 kg)", "Bhutan’s dose is lower. Never give less than the table, and check the child on day 3", "diff", ["whoimci14"]]],
  rel: [["pneumonia-child", "Pneumonia, children"], ["bronchiolitis-child", "Bronchiolitis"], ["croup-child", "Croup"], ["asthma-child", "Asthma, children"]] },

{ id: "diarrhoea", pg: "3", pdf: 12, t: "Diarrhoea",
  one: ["Two signs decide the plan: **severe = plan C, some = plan B, none = plan A**. Every child gets zinc and food. Blood in the stool: antibiotic. 14 days or more: persistent."],
  b: [
    ["tb", "How dry?", ["Two or more of", "Class", "Do"], [
      ["Very sleepy or unconscious; sunken eyes; cannot drink or drinks poorly; skin goes back **very slowly (over 2 seconds)**", "**Severe dehydration**", "Plan C. Another severe class too: refer urgently, sips of ORS on the way, keep breastfeeding"],
      ["Restless, irritable; sunken eyes; **drinks eagerly**, thirsty; skin goes back slowly", "**Some dehydration**", "Plan B, zinc, food. Back in 5 days if not better"],
      ["Not enough signs", "**No dehydration**", "Plan A at home, zinc, food. Back in 5 days if not better"]]],
    ["tb", "How long, and is there blood?", ["Finding", "Class", "Do"], [
      ["14 days or more **with** dehydration", "Severe persistent diarrhoea", "Treat dehydration, then refer"],
      ["14 days or more, no dehydration", "Persistent diarrhoea", "Check feeding. Vitamins, minerals and zinc for 14 days. Back in 5 days"],
      ["Blood in the stool", "Dysentery", "**Co-trimoxazole 5 days**, zinc 14 days. Back in **3 days**"]]],
    ["s", "Cholera", ["From 2 years, severe dehydration **and** cholera in the area: add an antibiotic for cholera", "Added: tell the health office about every suspected case"]]],
  cmp: [
    ["First medicine for dysentery", "**Co-trimoxazole**; ciprofloxacin only if no better", "WHO chart: **ciprofloxacin first**, 15 mg/kg twice a day for 3 days", "Many Shigella resist co-trimoxazole. If you follow the Bhutan chart, look strictly on day 3. Child looks ill, under 12 months, dehydrated or measles: refer", "diff", ["whoimci14"]],
    ["Zinc", "10 mg under 6 months, 20 mg after, 14 days", "WHO 2024 suggests **5 mg a day** for up to 14 days: works as well, less vomiting (weak advice)", "Bhutan’s dose stays correct in Bhutan. Vomits the zinc again and again: ask the doctor about a smaller dose", "diff", ["whopd24"]]],
  rel: [["ge-child", "Gastroenteritis, children"], ["shigellosis", "Shigella"], ["cholera", "Cholera"]] },

{ id: "fever", pg: "4–5", pdf: 13, t: "Fever and malaria risk",
  one: ["Fever = by history, hot to touch, or **37.5 °C or more**. Ask about malaria risk and **travel in the last 30 days**. Stiff neck or danger sign: injections and hospital. Malaria test positive: first dose and hospital."],
  b: [
    ["tb", "Malaria risk or travel to a risk area", ["Signs", "Class", "Do"], [
      ["Danger sign or stiff neck", "**Very severe febrile disease**", "First dose for malaria (national protocol), ampicillin + gentamicin, sugar, paracetamol if 38.5 °C or more. Refer urgently"],
      ["Malaria test positive", "**Malaria**", "First dose for malaria, paracetamol, antibiotic if there is also a bacterial cause. **Refer urgently**"],
      ["Test negative, or another cause seen", "**Fever, no malaria**", "Paracetamol, treat the cause. Back in 3 days if fever goes on"]]],
    ["tb", "No risk and no travel", ["Signs", "Class", "Do"], [["Danger sign or stiff neck", "**Severe febrile disease**", "Ampicillin + gentamicin, sugar, paracetamol. Refer urgently"], ["None", "**Fever**", "Paracetamol, treat the cause. Back in 3 days"]]],
    ["s", "Test for malaria when", ["There is malaria risk and no clear other cause", "The child travelled to a risk area in the last 30 days"]],
    ["s", "Look for a bacterial cause", ["Place that hurts, mouth sores, a limb the child does not use", "Hot painful swelling, red painful skin, boils", "Older child: pain low in the belly or when passing urine"]],
    ["s", "Remember", ["Fever longer than 7 days: ask if it was there **every day**, and refer", "**Fever with rash must be reported** through NEWARS"]]],
  cmp: [["Fever over 7 days", "Asks for it; referral when fever goes on at follow-up", "WHO: fever every day for more than 7 days: refer", "In Bhutan think of scrub typhus, typhoid and TB. Scrub typhus needs doxycycline, not amoxicillin", "adds", ["whoimci14"]]],
  rel: [["malaria-child", "Malaria, children"], ["meningitis-child", "Meningitis, children"], ["scrub-child", "Scrub typhus, children"], ["dengue-child", "Dengue, children"]] },

{ id: "measles", pg: "4–5, 12, 14, 26", pdf: 14, t: "Measles",
  one: ["Rash all over the body **plus** cough, runny nose or red eyes. Every child gets **vitamin A on days 1, 2 and 14**. Cloudy eye, deep mouth ulcers or a danger sign: hospital."],
  b: [
    ["tb", "Now, or in the last 3 months", ["Signs", "Class", "Do"], [
      ["Danger sign, cloudy cornea, deep or wide mouth ulcers", "**Severe complicated measles**", "Vitamin A, ampicillin + gentamicin, eye ointment if the eye is cloudy or has pus. Refer urgently"],
      ["Pus from the eye or mouth ulcers", "**Eye or mouth complications**", "Vitamin A; tetracycline or chloramphenicol eye ointment; nystatin paste for the mouth. Back in **3 days**"],
      ["Measles, nothing else", "**Measles**", "Vitamin A"]]],
    ["tb", "Vitamin A in measles: days 1, 2 and 14", ["Age", "Each dose"], [["Under 6 months", "50 000 IU"], ["6 up to 12 months", "100 000 IU"], ["12 months and over", "200 000 IU"]]],
    ["s", "Other complications have their own tables", ["Pneumonia, stridor, diarrhoea, ear infection, malnutrition"]],
    ["s", "At 3 days", ["Eye: pus still there after **correct** treatment: refer. Treated wrongly: teach again. Only red: go on. Clear: stop", "Mouth worse or very bad smell: refer. Same or better: nystatin paste, 5 days in all"]]],
  cmp: [["Third dose of vitamin A", "Day 14 for every child", "WHO: day 1 and 2; the **third** dose 2 to 6 weeks later if there are eye signs of too little vitamin A", "Follow Bhutan. Write each dose in the MCH handbook so that nobody gives it twice", "diff", ["whomeas"]]],
  flag: ["Page 26 says “half-strength nystatin paste” for mouth ulcers, but no half-strength paste is explained. Page 14 has only one recipe. In the WHO chart, half-strength means **gentian violet**, a different medicine."],
  rel: [["measles-child", "Measles"]] },

{ id: "ear", pg: "6, 14, 25", pdf: 15, t: "Ear problem",
  one: ["Swelling behind the ear that hurts: **mastoiditis, hospital**. Pain, or pus for less than 14 days: amoxicillin. Pus for 14 days or more: **dry the ear and drops, no tablets**."],
  b: [
    ["tb", "Class and treatment", ["Signs", "Class", "Do"], [
      ["Tender swelling **behind** the ear", "**Mastoiditis**", "Ampicillin + gentamicin, paracetamol. Refer urgently"],
      ["Ear pain, or pus **under 14 days**", "**Acute ear infection**", "Amoxicillin 5 days, paracetamol, dry the ear. Back in 5 days"],
      ["Pus **14 days or more**", "**Chronic ear infection**", "Dry the ear, ciprofloxacin ear drops 14 days. Back in 5 days"],
      ["No pain, no pus", "No ear infection", "Look for another ear problem"]]],
    ["do", "Dry the ear, at least 3 times a day", ["Child lies on the bad ear so that the pus runs out", "Roll a clean cloth or cotton that soaks up water into a wick", "Put it in the ear, take it out when wet, put in a new one, until the ear is dry", "Then ciprofloxacin **1 to 2 drops, 3 times a day, 2 weeks**", "When bathing: cotton with Vaseline in the ear"]],
    ["red", "Not in the ear", ["No cotton buds, metal, sticks or feathers"]],
    ["s", "At 5 days", ["Swelling behind the ear or **38.5 °C or more**: refer urgently", "Acute, still pain or pus: 5 more days of the same antibiotic, go on drying, back in 5 days", "Acute, better: finish all 5 days", "Chronic: check that drying and drops are done right; go on to 14 days"]]],
  rel: [["otitis-child", "Ear infection, children"], ["acute-mastoiditis", "Mastoiditis"], ["chronic-suppurative-otitis-media", "Chronic ear discharge"]] },

{ id: "mal", pg: "7, 27", pdf: 16, t: "Acute malnutrition",
  one: ["Look for swelling of **both feet**, measure weight for length, and the arm with the **MUAC tape from 6 months**. Under 11.5 cm or under −3 SD is severe."],
  b: [
    ["tb", "Class and treatment", ["Signs", "Class", "Do"], [
      ["Swelling of both feet, **or** under −3 SD, **or** MUAC under 11.5 cm, **and** a complication or breastfeeding problem", "**Severe, with complication**", "Ampicillin + gentamicin, sugar (low = under **54 mg/dL**), warmth. Refer urgently"],
      ["The same, **no** complication, eats well", "**Severe, without complication**", "Feeding advice. Refer to the hospital outpatient clinic"],
      ["−3 up to −2 SD, or MUAC 11.5 to 12.4 cm", "**Moderate**", "Feeding advice; feeding problem: back in 7 days. **Check for TB.** Back in 30 days"],
      ["−2 SD or more, or MUAC 12.5 cm or more", "**None**", "Under 2 years: feeding advice. Feeding problem: back in 7 days"]]],
    ["s", "Complications", ["Any danger sign", "Any severe class", "Pneumonia with chest indrawing", "Under 6 months: a breastfeeding problem"]],
    ["s", "Moderate: every 30 days", ["Measure the same way as the first time, look at both feet, ask about food", "Well again: praise the mother", "Still moderate: advice, back every month until −2 SD or MUAC 12.5 cm", "Weight or MUAC falls, or food will not improve: **refer**"]]],
  cmp: [
    ["Severe without complication", "Feeding advice and hospital outpatient clinic", "WHO: treat outside hospital with **ready-to-use therapeutic food**, weekly checks", "Food advice alone does not cure severe malnutrition. Make sure the child arrives and gets special food", "adds", ["whowast23"]],
    ["Babies under 6 months", "Weight for length and breastfeeding; no MUAC", "WHO 2023: also poor weight gain, and MUAC **under 11 cm from 6 weeks to 6 months** as a warning", "Measure young babies too, and weigh them at every visit", "adds", ["whowast23"]]],
  rel: [["sam-child", "Severe acute malnutrition"], ["moderate-acute-malnutrition", "Moderate acute malnutrition"]] },

{ id: "anaemia", pg: "8, 12, 27", pdf: 17, t: "Anaemia",
  one: ["Look at the **palms**. Very pale (Hb under 7): hospital. A little pale (7 to 10.9): iron for 2 months, worm tablet, food advice."],
  b: [
    ["tb", "Class and treatment", ["Palm", "Hb", "Do"], [["**Severe** paleness", "Under 7 g/dL", "Refer urgently"], ["**Some** paleness", "7–10.9 g/dL", "Iron; albendazole from 15 months if none in the last 6 months; feeding advice; back in 14 days"], ["Not pale", "11 g/dL or more", "Under 2 years: feeding advice"]]],
    ["tb", "Iron, once a day (4–8 mg/kg a day)", ["Age or weight", "Tablet with 60 mg iron + folate"], [["2–4 months (4 to under 6 kg)", "None: use syrup, by the label"], ["4–12 months (6 to under 10 kg)", "½"], ["1–3 years (10 to under 14 kg)", "1"], ["3–5 years (14–19 kg)", "1½"]]],
    ["s", "Follow-up", ["Give iron for 14 days, then again every 14 days, **2 months in all**", "Still pale after 2 months: refer"]],
    ["red", "Added: tell the mother", ["Keep iron **out of reach**: a handful can kill a small child", "Black stools are normal"]]],
  cmp: [["Hb limit", "Under 11 g/dL for all under 5", "WHO 2024: under **10.5** from 6 to 23 months, under 11 from 2 to 5 years", "A one-year-old with 10.7 is not anaemic for WHO. In Bhutan the chart gives iron", "diff", ["whohb24"]],
    ["Iron dose", "4–8 mg/kg a day", "Most guides: 3 mg/kg, up to 6 mg/kg a day", "The Bhutan tablet table comes to about 4 to 7 mg/kg. Do not go above the table", "diff", []]],
  rel: [["anaemia-child", "Anaemia, children"], ["thal-child", "Thalassaemia"]] },

{ id: "tb", pg: "9", pdf: 18, t: "Possible tuberculosis",
  one: ["**One** sign is enough to send the child for a TB check: cough or fever for **2 weeks**, weight, contact, painless nodes."],
  b: [
    ["s", "Any one of these", ["Cough 2 weeks or more", "Fever 2 weeks or more without a cause", "Baby does not gain weight", "Weight loss in spite of enough food", "**Lives with a person who has lung TB**", "Painless large lymph nodes", "Water in the belly without a cause", "Moderate acute malnutrition"]],
    ["s", "Then", ["Refer for a TB check", "Child on TB treatment: seen every 7 days so that the tablets are really taken"]]],
  rel: [["tb-child", "Tuberculosis, children"]] },

{ id: "vacc", pg: "10, 12, 42", pdf: 19, t: "Vaccines, vitamin A, worm tablet",
  one: ["Look at the MCH handbook at **every** visit. A mild illness is no reason to miss a vaccine."],
  b: [
    ["tb", "Vaccines", ["Age", "Vaccines"], [["Birth", "BCG, OPV-0, hepatitis B-0"], ["6 weeks", "Penta-1, OPV-1, PCV-1"], ["10 weeks", "Penta-2, OPV-2, PCV-2"], ["14 weeks", "Penta-3, OPV-3, IPV-1"], ["8 months", "IPV-2"], ["9 months", "MMR-1, PCV-3"], ["24 months", "MMR-2, DTP"]]],
    ["tb", "Vitamin A and albendazole, every 6 months", ["Medicine", "Age", "Dose"], [["Vitamin A", "6–12 months", "100 000 IU"], ["Vitamin A", "12 months to 5 years", "200 000 IU"], ["Albendazole", "15–24 months", "200 mg"], ["Albendazole", "Over 24 months", "400 mg"]]],
    ["red", "BCG", ["Not in a child with HIV, or with unknown HIV status **and** signs of HIV"]],
    ["s", "Child with a danger sign", ["First dose and referral come first. Vaccines wait"]]],
  cmp: [["Start of worm tablets", "15 months", "WHO chart: 12 months", "Small difference. Follow the handbook", "diff", ["whoimci14"]]],
  rel: [["immunisation-schedule", "Immunisation schedule"], ["worms-child", "Worms"]] },

{ id: "missed", pg: "71–72", pdf: 80, t: "Missed vaccines",
  one: ["**Never start again from the beginning.** Go on where the child stopped."],
  b: [
    ["tb", "Under and over 12 months", ["Vaccine", "Up to 12 months, course broken", "Over 12 months, never given"], [
      ["BCG", "1 dose, 0.05 ml", "1 dose, 0.1 ml. Over 2 years: TB test first"],
      ["OPV at birth", "Within 14 days of birth. Missed: give at 9 months", "Not needed"],
      ["Hepatitis B at birth", "Only within **24 hours** of birth", "–"],
      ["OPV", "Go on, do not repeat", "3 doses, 4 weeks apart"],
      ["IPV", "Go on. 14 weeks to 8 months old: first dose now, second at 8 months, at least 8 weeks between. Over 8 months: now and after 8 weeks", "2 doses, 8 weeks apart (with 3 doses of OPV)"],
      ["Penta", "Go on; 3 doses, at least 4 weeks between", "3 doses: 4 weeks, then 6 months"],
      ["PCV", "Go on; 3 doses", "1–2 years: 2 doses, 8 weeks apart. 2–5 years: 1 dose. High risk (HIV, sickle cell) 1–5 years: 2 doses, 8 weeks apart"],
      ["MMR", "Go on", "9 months to 2 years: now, and again at 2 years. Over 2 years: now and after 4 weeks"],
      ["DTP (2 years)", "–", "One dose, up to 4 years"]]],
    ["s", "Child over 4 years, never had penta", ["Hepatitis B at 0, 1 and 6 months", "Td now and again after 4 weeks", "No Hib vaccine over 5 years"]],
    ["tb", "Older children", ["Vaccine", "Rule"], [["HPV", "Pupils of class 6: one dose. Missed, age 9–14: give today. **From 15 years: a second dose**"], ["Flu, 6 months to 8 years", "First time: 2 doses. Had them before: 1 dose a year"], ["Flu, from 9 years", "1 dose"]]],
    ["s", "Doses", ["Hepatitis B vaccine: under 15 years half the adult dose", "Always read the leaflet of the maker"]]],
  rel: [["catch-up-immunisation", "Catch-up vaccines"]] },

{ id: "oral", pg: "11", pdf: 20, t: "Antibiotics by mouth",
  one: ["Weigh the child. Amoxicillin for lung and ear. Show the mother how to measure, and let her give the **first dose in front of you**."],
  b: [
    ["tb", "Amoxicillin 25 mg/kg, twice a day, 5 days", ["Weight (age)", "Syrup 125 mg in 5 ml", "Tablet 250 mg"], [["4 to under 6 kg (2–4 months)", "5 ml", "½"], ["6 to under 10 kg (4–12 months)", "10 ml", "1"], ["10 to under 14 kg (1–3 years)", "15 ml", "1½"], ["14 to under 19 kg (3–5 years)", "20 ml", "2"]]],
    ["tb", "Co-trimoxazole, twice a day, 5 days (4 mg/kg trimethoprim each dose)", ["Weight (age)", "Syrup 40 + 200 mg in 5 ml", "Tablet 80 + 400 mg"], [["4 to under 10 kg (2–12 months)", "5 ml", "½"], ["10 to under 19 kg (1–5 years)", "10 ml", "1"]]],
    ["tb", "Ciprofloxacin, 15 mg/kg **each dose**, twice a day, 3 days", ["Weight (age)", "Tablet 500 mg"], [["4 to under 6 kg (2–4 months)", "⅛"], ["6 to under 10 kg (4–12 months)", "¼"], ["10 to under 19 kg (1–5 years)", "½"]]],
    ["tb", "Cholera", ["Weight (age)", "Doxycycline 100 mg, **once only** (2–4 mg/kg)", "Erythromycin 250 mg, 4 times a day, 3 days (12.5 mg/kg)"], [["4 to under 6 kg (2–4 months)", "–", "¼"], ["6 to under 10 kg (4–12 months)", "¼", "½"], ["10–14 kg (1–3 years)", "⅓", "½"], ["14–19 kg (3–5 years)", "½", "1"]]],
    ["tb", "Which first?", ["Illness", "First", "Second"], [["Pneumonia, acute ear", "Amoxicillin", "Co-trimoxazole"], ["Dysentery", "Co-trimoxazole", "Ciprofloxacin"], ["Cholera", "Doxycycline", "Erythromycin"]]],
    ["do", "Teach the mother, every medicine", ["Say why it is given", "Show how to measure one dose; watch her do it", "Let her give the first dose here", "Explain, then label and pack. Each medicine in its own bag", "**Finish all of it**, also when the child is well", "Ask her to repeat it before she leaves"]]],
  cmp: [["Second medicine for pneumonia", "Co-trimoxazole", "WHO: amoxicillin. No better on it: refer or an injection, not a weaker tablet", "Co-trimoxazole only when amoxicillin cannot be given (allergy, none in stock)", "diff", ["whopd24"]]],
  flag: ["Page 11 prints ciprofloxacin “15 mg/kg/**day**, 2 times a day”. The tablets in the same table come to about 15 mg/kg **each dose**, which is also the WHO dose. Use the table."] },

{ id: "fevermed", pg: "12", pdf: 21, t: "Paracetamol and ibuprofen",
  one: ["Paracetamol **15 mg/kg every 6 hours** while there is high fever (38.5 °C or more) or ear pain. Be careful with the ibuprofen table: see the red box."],
  b: [
    ["tb", "Paracetamol, every 6 hours", ["Weight (age)", "Syrup 125 mg in 5 ml", "Tablet 500 mg"], [["4 to under 6 kg (2–4 months)", "3 ml", "⅛ (syrup is better)"], ["6 to under 10 kg (4–12 months)", "5 ml", "¼"], ["10 to under 14 kg (1–3 years)", "7 ml", "¼"], ["14 to under 19 kg (3–5 years)", "10 ml", "½"]]],
    ["tb", "Ibuprofen as printed: 5–10 mg/kg, 3 times a day", ["Age (weight)", "Tablet 400 mg"], [["1–2 years (under 15 kg)", "¼ (100 mg)"], ["2–5 years (15–20 kg)", "½ (200 mg)"]]],
    ["red", "Added: ibuprofen, use the weight, not the tablet part", ["200 mg is **13 mg/kg** in a child of 15 kg, over the limit of 10 mg/kg. For 15 kg give at most **150 mg**", "Never in **suspected dengue**, dehydration, kidney trouble or under 1 year on this chart", "Give paracetamol first"]]],
  flag: ["Page 12 sets a limit of 400 mg ibuprofen a day, but ½ tablet 3 times a day is **600 mg**. The table breaks its own rule."],
  rel: [["fever-approach", "Fever"]] },

{ id: "salb", pg: "13", pdf: 22, t: "Salbutamol to breathe in",
  one: ["Spacer: **2 puffs (200 micrograms)**. Nebuliser: **2.5 mg = 0.5 ml**, filled up with sterile saline to 3 to 4 ml."],
  b: [
    ["do", "Puffer and spacer", ["Take off the cap, shake", "Put the puffer in one end of the spacer (250–750 ml; a clean plastic bottle also works)", "Mouth over the other end; for a small child a mask, neck a little stretched", "Press: 2 puffs", "3 to 5 normal breaths. One slow deep breath is better if the child can", "Repeat until all puffs are given"]],
    ["do", "Nebuliser", ["Air or oxygen at 6–8 litres a minute. With an air pump give oxygen by nasal tube at the same time", "Salbutamol 0.5 ml of the 5 mg/ml liquid", "Sterile saline up to 3–4 ml", "Run until empty"]],
    ["s", "How often", ["At first every 1 to 4 hours; better: every 6 to 8 hours", "Very ill: more often, on the way to hospital"]]],
  cmp: [["Spacer or nebuliser", "Both", "Asthma guides: spacer works as well and is preferred when oxygen is not needed", "Keep a bottle spacer ready in every health centre", "same", []]],
  rel: [["preschool-wheeze", "Wheeze under 5 years"], ["asthma-child", "Asthma, children"]] },

{ id: "local", pg: "14", pdf: 23, t: "Local treatment at home",
  one: ["Explain, show, let the mother do it, and ask her to tell you the steps. Wash hands before and after."],
  b: [
    ["tb", "Cough and sore throat", ["Good", "Bad"], [["Breast milk, warm tea with sugar, warm ginger tea, saline nose drops: 1 drop each side", "Syrups with codeine, sedatives or antihistamines; honey"]]],
    ["do", "Pus in the eye", ["Wash hands", "Wipe the pus away with a clean cloth and water, 4 times a day", "Small amount of ointment inside the lower lid, **both** eyes: tetracycline 4 times or chloramphenicol 3 times a day, **5 days**", "Wash hands. Nothing else in the eye"]],
    ["do", "Thrush: 4 times a day, 7 days", ["Wash hands", "Clean the mouth with a soft cloth wet with salt water", "Nystatin paste: crush **4 tablets of 500 000 IU into 10 ml glycerine**", "No food for 20 minutes after", "Breastfed: look at the mother’s nipples, treat them too, wash the breast before and after feeds", "Bottle: change to cup and spoon. Pain: paracetamol"]]],
  cmp: [["Honey for cough", "Listed as harmful", "WHO and others: honey can ease cough **from 1 year of age**. Under 1 year never: danger of botulism", "Under 1 year both agree: no honey", "diff", []]],
  rel: [["urti-child", "Colds, children"]] },

{ id: "im", pg: "15", pdf: 24, t: "Ampicillin and gentamicin before referral",
  one: ["First dose of **both**, into the muscle, then go. Ampicillin 50 mg/kg, gentamicin 7.5 mg/kg."],
  b: [
    ["tb", "2 months to 5 years", ["Weight (age)", "Ampicillin 500 mg in 2.5 ml", "Gentamicin 80 mg in 2 ml"], [["4 to under 6 kg (2–4 months)", "1.25 ml", "0.9 ml"], ["6 to under 10 kg (4–12 months)", "2 ml", "1.5 ml"], ["10 to under 14 kg (1–3 years)", "3 ml", "2.3 ml"], ["14–19 kg (3–5 years)", "4 ml", "3 ml"]]],
    ["do", "How", ["Ampicillin: **2.1 ml** sterile water into the 500 mg vial makes 2.5 ml", "Added: from 10 kg you need **2 vials**", "Sterile needle and syringe for each medicine; added: never mix the two", "Explain to the mother"]],
    ["s", "Referral impossible or late", ["Ampicillin again **every 6 hours**", "Gentamicin again after **24 hours**, once a day"]]],
  cmp: [["Injection before referral", "Ampicillin + gentamicin", "WHO: the same two; or ceftriaxone if these are missing", "The first dose must not delay the journey", "same", ["whoimci14"]]] },

{ id: "fits", pg: "16", pdf: 25, t: "Convulsion and low blood sugar",
  one: ["Diazepam **0.5 mg/kg into the rectum** or 0.3 mg/kg into the vein. Not over in 10 minutes: once more. **Two doses at most.** Check the sugar."],
  b: [
    ["tb", "Diazepam 10 mg in 2 ml", ["Weight (age)", "Vein, 0.3 mg/kg", "Rectum, 0.5 mg/kg"], [["4 to under 6 kg (2–4 months)", "0.3 ml", "0.5 ml"], ["6 to under 10 kg (4–12 months)", "0.5 ml", "0.8 ml"], ["10 to under 14 kg (1–3 years)", "0.7 ml", "1.2 ml"], ["14–19 kg (3–5 years)", "1 ml", "1.7 ml"]]],
    ["do", "Fitting now", ["On the side, clear the airway, nothing between the teeth", "Oxygen", "Diazepam. Rectum: through a thin tube, flush with 2 ml saline, hold the buttocks together 2 minutes", "Blood sugar", "Still fitting after 10 minutes: second dose, phone the doctor", "Refer. Watch the breathing all the way"]],
    ["tb", "Low blood sugar", ["Child", "Under"], [["Well fed", "**45 mg/dL**"], ["Malnourished", "**54 mg/dL**"]]],
    ["tb", "Prevent low sugar before leaving", ["Child", "Give"], [["Can breastfeed", "Breastfeed"], ["Can swallow", "30–50 ml (10 ml/kg) breast milk, other milk or sugar water"], ["Cannot swallow", "50 ml milk or sugar water by nose tube"], ["No tube", "1 teaspoon sugar with 1–2 drops of water **under the tongue**, again every 20 minutes"]]],
    ["s", "Sugar water", ["4 level teaspoons (20 g) of sugar in a cup of 200 ml clean water"]]],
  cmp: [["Fit does not stop after 2 doses", "Phone the doctor, refer", "WHO: then a second medicine in hospital (phenobarbital, phenytoin, levetiracetam or valproate)", "More diazepam stops the breathing. Do not give a third dose", "adds", ["whoetat16"]]],
  rel: [["statusep-child", "Status epilepticus, children"], ["febsz-child", "Febrile convulsion"], ["hypo-child", "Low blood sugar, children"]] },

{ id: "plana", pg: "17", pdf: 26, t: "Plan A: diarrhoea at home",
  one: ["Four rules: **more fluid, zinc 14 days, go on feeding, know when to come back**."],
  b: [
    ["tb", "ORS after each loose stool", ["Age", "Amount"], [["Up to 2 years", "**50–100 ml**"], ["2 years or more", "**100–200 ml**"]]],
    ["tb", "Zinc 20 mg tablet, once a day, 14 days", ["Age", "Dose"], [["2 up to 6 months", "½"], ["6 months or more", "1"]]],
    ["s", "Fluid", ["Breastfeed more often and longer", "Only breastfed: add ORS or clean water", "Others: ORS, soup, rice water, yoghurt drink, clean water", "Small sips from a cup. Vomits: **wait 10 minutes**, then more slowly", "Go on until the diarrhoea stops", "Give 2 packets of ORS to take home. Most important after plan B or C, or if the family cannot come back"]],
    ["s", "Zinc", ["Baby: melt it in a little breast milk, ORS or clean water", "Older child: chew, or melt in water"]],
    ["s", "Food", ["Go on feeding. Under 6 months: breast milk only"]],
    ["red", "Come back", ["Sicker, cannot drink or breastfeed, drinks poorly, blood in stool, fever"]]] },

{ id: "planb", pg: "18", pdf: 27, t: "Plan B: some dehydration",
  one: ["**75 ml of ORS for each kg over 4 hours**, in the clinic. Then look again."],
  b: [
    ["tb", "ORS in the first 4 hours", ["Weight", "Age, if weight is not known", "ORS"], [["Under 6 kg", "Up to 4 months", "200–400 ml"], ["6 to under 10 kg", "4–12 months", "400–700 ml"], ["10 to under 12 kg", "12 months to 2 years", "700–900 ml"], ["12–19 kg", "2–5 years", "900–1400 ml"]]],
    ["s", "During the 4 hours", ["Small sips from a cup; wants more: give more", "Vomits: wait 10 minutes, then slower", "Breastfeed whenever the child wants", "Under 6 months, not breastfed: also 100–200 ml clean water, only with the **old** ORS. Not with low-osmolarity ORS"]],
    ["do", "After 4 hours", ["Check the signs again and choose plan A, B or C", "Start to feed in the clinic", "Mother must go: show how much is left to give, enough packets for this **plus 2**", "Teach the four rules of plan A"]],
    ["do", "Mix ORS", ["Look at the date and the packet", "**1 litre** of boiled and cooled water, or bottled water", "The whole packet, stir well", "Throw away after **24 hours**"]]] },

{ id: "planc", pg: "19", pdf: 28, t: "Plan C: severe dehydration",
  one: ["Drip at once: **100 ml/kg Ringer’s lactate**, or normal saline. Can drink: ORS while you prepare the drip."],
  b: [
    ["tb", "100 ml/kg in two steps", ["Age", "First 30 ml/kg in", "Then 70 ml/kg in"], [["Under 12 months", "**1 hour**", "**5 hours**"], ["12 months to 5 years", "**30 minutes**", "**2½ hours**"]]],
    ["s", "During the drip", ["Pulse at the wrist still very weak or not felt: repeat the first step **once**", "Look every 1–2 hours. No better: faster", "ORS 5 ml/kg an hour as soon as the child can drink (babies after 3–4 hours, children after 1–2 hours)", "Baby after **6 hours**, child after **3 hours**: class again, choose the plan"]],
    ["do", "No drip possible", ["Hospital within 30 minutes: go now, sips of ORS or ORS by nose tube on the way", "Not within 30 minutes, you can use a nose tube: ORS **20 ml/kg an hour for 6 hours** (120 ml/kg)", "No tube but the child can drink: the same amount by mouth", "Cannot drink either: refer urgently", "Look every 1–2 hours. Vomits or belly swells: slower. No better after **3 hours**: send for a drip"]],
    ["s", "Drops in one minute (small drip set, 60 drops = 1 ml)", ["Volume in ml × 60 ÷ minutes", "Added example: 8 kg, 10 months: 240 ml in 60 minutes = 240 drops; then 560 ml in 300 minutes = 112 drops"]],
    ["s", "Before going home", ["Not referred: watch at least **6 hours** after the child is well filled, to see that ORS by mouth is enough"]],
    ["red", "Added: severe malnutrition is different", ["No fast drip for a child with severe malnutrition unless in shock: the heart can fail. Phone the hospital. See <a href=\"#/bt/imnci\">the hospital chapter</a>"]]],
  cmp: [["Plan C", "100 ml/kg in 3 or 6 hours", "WHO: the same", "The Bhutan chart does not repeat the warning about malnutrition. Look at both feet and the arm before the drip", "adds", ["whoetat16", "whowast23"]]],
  rel: [["shock-child", "Shock, children"]] },

{ id: "malaria", pg: "20–22, 24", pdf: 29, t: "Malaria treatment",
  one: ["Copied from the national malaria guideline 2024: vivax = **chloroquine 3 days + primaquine 7 days**, falciparum = **Coartem 6 doses + 1 dose of primaquine**, severe = **artesunate injection**. Always first dose, then refer."],
  b: [
    ["tb", "Vivax (protocol A)", ["Age", "Chloroquine day 0, 1, 2", "Primaquine"], [["Under 1 year", "½, ½, ¼ tablet (7.5, 7.5, 3.75 ml)", "0.5 mg/kg a day, **only over 6 months**"], ["1–4 years", "1, 1, ½ tablet (15, 15, 7.5 ml)", "0.5 mg/kg a day"], ["5–8 years", "2, 2, 1 tablets", "2 tablets a day"]]],
    ["tb", "Falciparum (B) and mixed (C)", ["Weight", "Coartem at 0, 8, 24, 36, 48, 60 hours", "Primaquine 0.5 mg/kg"], [["Under 15 kg", "**1 tablet** each time", "Falciparum: once. Mixed: 7 days. Not under 6 months"], ["15–24 kg", "**2 tablets** each time", "Falciparum: once. Mixed: 7 days"]]],
    ["tb", "Second line: dihydroartemisinin 40 mg + piperaquine 320 mg, once a day, 3 days", ["Weight", "Bhutan table", "WHO dose"], [["5–7 kg", "½", "½"], ["8–10 kg", "¾", "¾"], ["11–16 kg", "1", "1"], ["17–24 kg", "1¼", "**1½**"], ["25–35 kg", "2", "2"]]],
    ["dose", "Severe malaria (E)", [["Artesunate, muscle or vein", [["Under 20 kg", "**3 mg/kg**"], ["Over 20 kg", "2.4 mg/kg"], ["When", "0, 12, 24 hours, then once a day until the child can swallow; then 3 days of tablets"]]], ["Artemether, muscle", [["First", "**3.2 mg/kg**"], ["Then", "1.6 mg/kg once a day, then a full course of tablets"]]], ["Quinine", [["First", "20 mg/kg over **4 hours** in glucose 5%"], ["Then", "10 mg/kg every 8 hours; tablets when possible; 7 days in all"], ["Limit", "never faster than 5 mg/kg an hour"], ["Muscle, if no drip", "60–100 mg/ml in saline, half in the front of each thigh, never the buttock"]]]]],
    ["do", "Mix artesunate", ["Weigh, count the vials", "Powder + **1 ml sodium bicarbonate 5%**", "Add saline or glucose 5%: **5 ml for the vein, 2 ml for the muscle**", "Vein: slowly, 3–4 ml a minute. Muscle: more than 2 ml in a baby: two places", "Mix fresh each time; keep nothing"]],
    ["s", "Severe malaria = parasites plus one of", ["Coma or drowsy, fits, jaundice, Hb under 7, hard breathing, acid blood, kidney failure, low sugar, bleeding, shock"]],
    ["s", "Vomits within 1 hour", ["Give the same dose again"]]],
  cmp: [["Everything on malaria", "Short copy of the 2024 guideline", "See the full comparison with WHO", "Read <a href=\"#/bt/malaria\">the malaria chapter</a>: G6PD test before 7 days of primaquine, single dose 0.25 mg/kg in WHO", "adds", ["whomal26"]]],
  flag: ["Primaquine for vivax is printed for days 0 to 7, which is **8** doses. The course is 7 days: days 0 to 6.", "Second line for 17–24 kg: 1¼ tablets is less than the dose in the text below the table. The WHO dose, 60 + 480 mg, is **1½** tablets.", "Artemether is printed as “3. 2 mg/kg” and looks like point 3, 2 mg/kg. The dose is **3.2 mg/kg**."],
  rel: [["malaria-child", "Malaria, children"]] },

{ id: "follow", pg: "23–27", pdf: 32, t: "Follow-up of the child",
  one: ["At follow-up look first for danger signs and new problems. Then: **better, same or worse?** Same or worse usually means refer."],
  b: [
    ["tb", "When", ["Day", "Who"], [["3 days", "Pneumonia, dysentery, malaria or fever that goes on, measles with eye or mouth trouble, mouth ulcers, thrush"], ["5 days", "Persistent diarrhoea, acute and chronic ear infection, cough that is no better"], ["7 days", "Feeding problem; children on TB treatment: every 7 days"], ["14 days", "Anaemia"], ["30 days", "Moderate malnutrition"]]],
    ["tb", "What you find", ["Illness", "Better", "Same or worse"], [
      ["Pneumonia", "Slower breathing, no indrawing, less fever, eats: finish 5 days", "**Refer urgently.** Also with danger sign or stridor"],
      ["Dysentery", "Fewer stools, less blood, eats: finish", "**Ciprofloxacin 3 days**, back in 3 days. Under 12 months, was dehydrated, or measles in the last 3 months, or no ciprofloxacin: **refer**"],
      ["Persistent diarrhoea", "Under 3 loose stools a day: normal food, go on with zinc", "3 or more a day: check all, treat dehydration, **refer**"],
      ["Fever, no malaria", "–", "Check all again, repeat the malaria test. Stiff neck or danger sign: treat as very severe. Refer"],
      ["Feeding problem", "Go on", "New advice, come again; moderate malnutrition: weigh at 30 days"]]],
    ["s", "After dysentery", ["The mother can mix ORS, and gives **one extra meal a day for a week**"]]],
  cmp: [["Child with positive malaria test at follow-up", "Page 25: give the first-line tablets, back in 3 days", "Page 4 of the same book: first dose and **refer urgently**", "Refer: the national malaria guideline treats every malaria patient in hospital", "diff", []]],
  flag: ["Pages 4 and 25 do not agree on where a child with malaria is treated: page 4 refers every child, page 25 treats at home."] },

{ id: "feed", pg: "28–30, 33–34", pdf: 37, t: "Food by age",
  one: ["Only breast milk to **6 months**. Then porridge and family food as well, breast milk up to **2 years or more**. In illness more fluid, small meals often."],
  b: [
    ["tb", "Breastfed child", ["Age", "Meals a day", "Each meal"], [["Birth to 6 months", "Breast 8 times or more in 24 hours, day and night. Nothing else", "–"], ["6–9 months", "2–3 meals + 1–2 snacks", "Start 2–3 spoons, grow to ½ cup, thick or mashed"], ["9–12 months", "3–4 meals + 1–2 snacks", "½ cup, chopped; food to hold"], ["12 months to 2 years", "3–4 meals + 1–2 snacks", "¾ cup, family food"], ["2 years and older", "3–4 meals + 1–2 snacks", "1 full cup"]]],
    ["s", "What (1 cup = 250 ml)", ["Thick cereal with oil, meat, fish, egg or pulses, fruit and vegetables", "Fruit and vegetables rich in vitamin A"]],
    ["s", "First week", ["Skin to skin at once, breast in the **first hour**, first yellow milk", "Small baby: every 2–3 hours, wake after 3 hours", "Mother with HIV: only breast milk, never mixed with other food"]],
    ["s", "How to feed", ["Own plate, slowly, patiently, look at the child and talk", "Refuses: let the child taste it again on other days"]],
    ["s", "Ask, when under 2 years, moderate malnutrition or anaemia", ["Breast: how often, also at night?", "What other food and drink, how often, how much, cup or bottle?", "Own portion? Who feeds the child?", "What is different in this illness?", "Not breastfed: which milk, how much, how mixed, how given, how washed?"]],
    ["s", "Persistent diarrhoea", ["More and longer breastfeeds", "Other milk: change to breast milk or yoghurt, or replace **half** of it with thick rich food"]],
    ["s", "Stopping breastfeeding", ["Slowly, over **1 month**. Plan with the family, find a safe milk, teach the cup", "When all feeds come from the cup: stop, press out a little milk for comfort only"]],
    ["s", "The mother’s own health", ["Ill, breast pain: treat or refer", "Food, tetanus vaccine, family planning, talk on STI and HIV"]]],
  cmp: [["Meals", "2–3 meals at 6–9 months, then 3–4", "WHO: the same, with **egg, fish or meat every day**, and no sugary drinks", "Suja and thin soup do not count as a meal", "adds", []]],
  rel: [["breastfeeding", "Breastfeeding"], ["complementary-feeding", "First foods"], ["ftt-child", "Poor growth"]] },

{ id: "formula", pg: "31–32, 41, 49", pdf: 40, t: "Child without breast milk",
  one: ["Under 6 months **only infant formula**, never cow’s milk. By **cup**, not bottle. Mix fresh, use within **2 hours**."],
  b: [
    ["tb", "Formula, birth to 6 months", ["Age", "Each feed", "Feeds a day"], [["0–1 month", "60 ml", "8"], ["2 months", "90 ml", "7"], ["3–4 months", "120 ml", "6"], ["5–6 months", "150 ml", "6"]]],
    ["tb", "Later", ["Age", "Milk", "Food"], [["6–12 months", "500 ml full milk or formula; no milk: 4–5 meals", "3 meals of ¾ cup + 1 snack, meat or liver if possible"], ["12 months to 2 years", "500 ml", "3 meals of 1 cup + 2 snacks; fruit or vegetables twice a day"], ["2 years and older", "–", "3–4 meals of 1 cup + 1–2 snacks"]]],
    ["do", "Mix formula safely", ["Wash hands and cup with hot soapy water", "Boil the water", "**First the water**, marked cup", "Then level scoops: **one for each 30 ml**, or as on the tin", "Stir, cool, feed by cup", "Not finished in 2 hours: throw away. Freshly made it keeps 24 hours in a fridge"]],
    ["s", "Animal milk", ["Not under 6 months, also not thinned", "6–12 months: boil, cool, by cup"]]],
  cmp: [["Heat of the water", "Boiled, then **cooled**", "WHO: water of **70 °C or more** on the powder, then cool the feed", "The powder is not sterile; hot water kills germs. Mix within 30 minutes of boiling, then cool the cup under a tap and test on your wrist. Most important under 2 months and in small babies", "diff", ["whopif07"]]],
  flag: ["Page 32 puts the powder in before the water. Page 49 says the water must go first. **Water first** is right: else the mix is too strong."] },

{ id: "return", pg: "35, 50, 65", pdf: 44, t: "When to come back at once",
  one: ["Every mother leaves with these signs. Ask her to say them back to you."],
  b: [
    ["tb", "Come back at once", ["Child", "Signs"], [["**Any** sick child", "Cannot drink or breastfeed, sicker, fever"], ["Cough or cold", "Fast or difficult breathing"], ["Diarrhoea", "Blood in stool, drinks poorly"], ["**Under 2 months**", "All above, and: feeds poorly, moves less, cross, vomits all, fits, **feels cold**, **yellow palms or soles**"]]],
    ["s", "Home care for any sick child", ["Breastfeed more often and longer; other milk: more of it", "Soup, rice water, yoghurt drink, clean water", "Vomits: wait 10 minutes, then slowly"]]] },

{ id: "yistart", pg: "36, 42", pdf: 45, t: "Young infant: the first minutes",
  one: ["Birth to 2 months. These babies get ill **fast and quietly**. Never let them wait in the queue."],
  b: [
    ["tb", "Why did the baby come?", ["Visit", "Do"], [["**Just born**", "Early essential newborn care, skin to skin, start the breast, check for infection, refer if needed. Preterm or under 2 kg: kangaroo care"], ["**Ill**", "Straight in. Weight, temperature, check for serious infection first, then all other boxes"], ["**Follow-up**", "Full check again, then follow-up care"], ["**Routine**", "The same full check, breastfeeding, home care, MCH handbook"]]],
    ["s", "Vaccines", ["Birth: BCG, OPV-0, hepatitis B-0. 6 weeks: penta-1, OPV-1, PCV-1", "Give missed doses today"]],
    ["s", "Mother", ["Food, anaemia, family planning, hygiene", "Bhutan: vitamin A **200 000 IU once within 6 weeks** of birth, if not yet given"]]],
  cmp: [["Vitamin A for the mother after birth", "200 000 IU within 6 weeks", "WHO since 2011: **not recommended**; it does not lower illness or death of mother or baby", "Never later than 6 weeks: a new pregnancy could be harmed", "diff", ["whovita11"]]],
  rel: [["newborn-examination", "Newborn examination"]] },

{ id: "psbi", pg: "37", pdf: 46, t: "Young infant: serious infection",
  one: ["**One sign is enough**: feeds badly, moves little, breathes 60 or more, 37.5 °C or more, under 35.5 °C. First injections, then hospital."],
  b: [
    ["s", "Any of these = possible serious bacterial infection", ["Moves only when touched, or not at all", "Does **not feed well**", "Convulsions", "**60 breaths or more** (count again if high)", "Severe chest indrawing, grunting", "**37.5 °C or more**, or **under 35.5 °C** in the armpit", "**More than 10** skin pustules", "Navel redness that spreads to the skin", "Blue or very pale; SpO₂ under 90%", "Blood sugar under 45 mg/dL"]],
    ["do", "Then", ["Ampicillin + gentamicin, first dose", "Treat or prevent low sugar", "Oxygen if SpO₂ is under 90%", "Skin to skin on the way", "Phone and refer urgently"]],
    ["tb", "Not severe", ["Signs", "Class", "Do"], [["Navel red or with pus; pustules **10 or fewer**; ear discharge", "**Local infection**", "Amoxicillin 5 days, home treatment, back in **2 days**"], ["Pus from one or both eyes in the first 28 days", "**Newborn conjunctivitis**", "**Ceftriaxone once + azithromycin 3 days**, clean the eyes, back in 2 days"], ["None", "No infection", "Home care"]]]],
  cmp: [["Only fast breathing", "Every baby is referred", "WHO 2024: age **7 to 59 days** with fast breathing as the only sign: amoxicillin by mouth for **7 days**, at home or in hospital. 0 to 6 days: refer", "Bhutan is safer where the hospital can be reached. If the family cannot go, WHO’s way is the next best; see the baby again the next day", "diff", ["whosbi24"]],
    ["Extra signs", "Also SpO₂, blood sugar, pale, blue, pustules", "WHO chart: 7 signs", "More babies are found; a few more are referred", "adds", ["whosbi24"]]],
  rel: [["neosepsis-child", "Newborn sepsis"], ["neolocal-child", "Local infections of the newborn"], ["neonatal-conjunctivitis", "Newborn conjunctivitis"], ["febinfant-child", "Fever in a young baby"]] },

{ id: "yitreat", pg: "43–44", pdf: 52, t: "Young infant: injections, sugar, oxygen, warmth",
  one: ["Ampicillin **50 mg/kg**, gentamicin **4 mg/kg**, both into the muscle before referral."],
  b: [
    ["tb", "Doses by weight", ["Weight", "Ampicillin 500 mg in 2.5 ml", "Gentamicin 80 mg in 2 ml, not thinned"], [["1 to under 1.5 kg", "0.3 ml", "0.1 ml"], ["1.5 to under 2 kg", "0.4 ml", "0.2 ml"], ["2 to under 2.5 kg", "0.6 ml", "0.3 ml"], ["2.5 to under 3 kg", "0.7 ml", "0.3 ml"], ["3 to under 3.5 kg", "0.8 ml", "0.4 ml"], ["3.5 to under 4 kg", "0.9 ml", "0.4 ml"], ["4 to under 4.5 kg", "1.1 ml", "0.5 ml"]]],
    ["s", "Referral impossible", ["Go on for **at least 5 days**", "Ampicillin **twice** a day in the first week of life, **3 times** from 1 week", "Gentamicin **once** a day"]],
    ["s", "Fits", ["Diazepam 0.3 mg/kg vein or 0.5 mg/kg rectum; once more after 10 minutes if needed", "Added: check the sugar at the same time, have bag and mask ready"]],
    ["tb", "Prevent low sugar", ["Baby", "Give"], [["Can breastfeed", "Breastfeed"], ["Can swallow", "20–50 ml (10 ml/kg) breast milk; none: sugar water"], ["Cannot swallow", "The same by nose tube"]]],
    ["s", "Oxygen: when", ["SpO₂ under 90% with a good wave on the screen", "Fits, breathing stops, or fewer than **30** breaths a minute", "Fast breathing, severe indrawing, nostrils move, grunting"]],
    ["s", "Oxygen: how", ["Nasal prongs, **0.5–1 litre** a minute, up to 2 in severe trouble", "1 mm prongs for small, 2 mm for term babies. Tape on the cheeks, keep the nose clear", "Only adult prongs: cut off the tips, let the oxygen flow to the nostrils"]],
    ["s", "Warm on the way", ["Skin to skin. If not possible: hat, gloves, socks, dry cloth and blanket"]]],
  cmp: [["Gentamicin", "4 mg/kg once a day for all", "WHO: **5 mg/kg** in the first week, **7.5 mg/kg** after it; low birth weight 3–4 mg/kg", "For one dose before referral this matters little. If you must treat for days, ask the paediatrician for the dose", "diff", ["whosbi24"]],
    ["Days when referral is impossible", "At least 5", "WHO 2024: critically ill babies at least **10 days**; others 7 days in all, partly by mouth", "5 days is the smallest number. Phone the hospital every day", "diff", ["whosbi24"]],
    ["First medicine for newborn fits", "Diazepam", "WHO: **phenobarbital** 20 mg/kg", "Diazepam is what a health centre has. Hospital goes on with phenobarbital", "diff", ["whonsz11"]]],
  flag: ["The ampicillin times differ: up to 7 days of life every 12 hours, after that every 8 hours, but from 2 months every 6 hours (page 15). This is right: small babies clear the medicine slowly."],
  rel: [["neoseizure-child", "Newborn seizures"], ["neonatal-hypoglycaemia", "Low sugar, newborn"], ["neonatal-transport", "Transport of a newborn"]] },

{ id: "yijaundice", pg: "38, 46, 52", pdf: 47, t: "Young infant: jaundice",
  one: ["**Yellow on day 1, or yellow palms and soles at any age, or pale stool: hospital now.** Yellow for more than 14 days: refer too."],
  b: [
    ["tb", "Class", ["Signs", "Class", "Do"], [["Under **24 hours** old; yellow **palms or soles**; TCB over the limit; **pale stool**", "**Severe jaundice**", "Prevent low sugar, warm, refer urgently"], ["After 24 hours, palms and soles not yellow, TCB under the limit", "**Jaundice**", "Home care, breastfeed often. Over 14 days old: refer. Back in **2 days**"], ["Not yellow", "None", "Home care"]]],
    ["tb", "TCB limits, born at 35 weeks or later", ["Age", "Send for a blood test from"], [["Day 2, before going home", "**12 mg/dL**"], ["Day 3–7", "**15 mg/dL**"], ["After day 7", "**18 mg/dL**"], ["Any time", "**20 mg/dL: urgent**"]]],
    ["tb", "Kramer zones: how far down is the yellow?", ["Zone", "About"], [["1 Head", "5 mg/dL"], ["2 Chest, upper belly", "10"], ["3 Lower belly, thighs", "12"], ["4 Arms, lower legs", "15"], ["5 Palms, soles", "over 15"]]],
    ["s", "TCB = bilirubin measured through the skin", ["Added: not reliable under or after the lamp, take blood"]]],
  cmp: [["Limits", "One number for each day", "AAP 2022: by **hour of age, weeks of pregnancy and risk**; blood test if TCB is within 3 mg/dL of the light level, or 15 or more", "Baby of 35–37 weeks, bruised, or blood group problem: the light level is lower. Send early", "diff", ["aapjau22"]],
    ["Looking with the eye", "Kramer zones", "AAP and NICE: the eye alone is not reliable", "Measure whenever you can. The zones only tell you who needs a test", "diff", ["aapjau22"]]],
  rel: [["neojaundice-child", "Newborn jaundice"], ["neonatal-cholestasis", "Pale stool: cholestasis"]] },

{ id: "yidiar", pg: "39, 52", pdf: 48, t: "Young infant: diarrhoea",
  one: ["Many **watery** stools, different from usual. Soft frequent stools of a breastfed baby are normal. **Blood, or over 2 weeks: hospital.**"],
  b: [
    ["tb", "Class", ["Signs", "Class", "Do"], [["Two of: moves only when touched or not at all, sunken eyes, skin goes back very slowly", "**Severe dehydration**", "Plan C. Another severe class: refer urgently, sips of ORS"], ["Two of: restless, sunken eyes, skin goes back slowly", "**Some**", "Plan B and breast milk. Back in 2 days"], ["Fewer signs", "**None**", "Plan A, breastfeed. Back in 2 days"], ["Over 2 weeks", "**Severe persistent**", "Refer, keep warm"], ["Blood in stool", "**Serious abdominal problem**", "Refer **urgently**, keep warm"]]],
    ["s", "Different from the older child", ["Thirst is not a sign here", "No zinc under 2 months on this chart", "No co-trimoxazole at home for blood"]],
    ["s", "At 2 days", ["Stopped: only breast milk, go on", "Goes on: check and treat as on the first day"]]],
  rel: [["nec-child", "Necrotising enterocolitis"], ["intuss-child", "Intussusception"]] },

{ id: "yifeed", pg: "40–41, 53", pdf: 49, t: "Young infant: feeding and weight",
  one: ["**Watch one feed for 4 minutes.** Under 2 kg in the first week, or under −3 SD later: hospital."],
  b: [
    ["tb", "Class", ["Signs", "Class", "Do"], [["Under **2 kg** (first 7 days) or under **−3 SD** (7–59 days)", "**Very low weight**", "Prevent low sugar, kangaroo position, refer. Not breastfed: also first dose ampicillin + gentamicin"], ["Bad attachment, weak sucking, **under 8 feeds** a day, other food, −3 to −2 SD, thrush, nipple problem", "**Feeding problem or low weight**", "Teach. Feeding problem or thrush: back in **2 days**. Low weight: **14 days**"], ["None", "**No problem**", "Praise the mother"]]],
    ["s", "Four signs of good attachment, all needed", ["Mouth wide open", "Lower lip turned out", "More of the dark skin seen **above** than below the mouth", "Chin touches the breast"]],
    ["s", "Good sucking", ["Slow, deep, with short stops. Clear a blocked nose first"]],
    ["s", "Baby fed in the last hour?", ["Ask the mother to wait and to call you at the next feed"]],
    ["s", "Not breastfed: look for", ["Mixed wrongly or dirty, wrong milk, too little, bottle", "Offer help to start breastfeeding again"]],
    ["s", "Mother: look at the breasts", ["Flat, turned-in or sore nipples; hard full breast; abscess"]],
    ["s", "Refer at follow-up", ["Baby **lost weight**, or feeding will not improve", "Thrush and bad attachment or sucking"]]],
  cmp: [["Kangaroo care", "Under 2 kg or preterm: skin to skin, refer", "WHO 2022: start **at once after birth**, 8 to 24 hours a day, for all preterm or low-weight babies", "Do not wait until the baby is stable", "same", ["wholbw22"]]],
  rel: [["preterm-child", "Preterm baby"], ["nipple-pain-breastfeeding", "Nipple pain"], ["breast-engorgement", "Full, hard breasts"]] },

{ id: "yilocal", pg: "45, 51–52", pdf: 54, t: "Young infant: local infection, eyes, thrush",
  one: ["Local infection: **amoxicillin 5 days** and soap and water. Pus in the eyes: **ceftriaxone once and azithromycin 3 days**. Look again after 2 days."],
  b: [
    ["tb", "Amoxicillin 25 mg/kg, twice a day, 5 days", ["Baby", "Syrup 125 mg in 5 ml", "Tablet 250 mg"], [["2 to under 3 kg", "2.5 ml", "¼"], ["3 to under 4 kg", "3.5 ml", "½"], ["4–5 kg", "5 ml", "½"], ["No scale: under 1 month", "2.5 ml", "¼"], ["No scale: 1–2 months", "5 ml", "½"]]],
    ["s", "Co-trimoxazole, second choice", ["**Only from 1 month**: 2.5 ml or ¼ tablet twice a day, 5 days", "Added: in the first month it can push bilirubin into the brain"]],
    ["tb", "Pus in the eyes", ["Weight", "Ceftriaxone, muscle, once (250 mg + 2 ml water)", "Azithromycin once a day, 3 days (20 mg/kg)"], [["2 to under 3 kg", "0.8 ml", "50 mg"], ["3 to under 4 kg", "1 ml", "70 mg"], ["4–5 kg", "1.4 ml", "90 mg"]]],
    ["do", "Skin or navel, 3 times a day", ["Wash hands", "Wash pus and crusts off with soap and water, dry", "NFT ointment (nitrofurazone)", "Wash hands"]],
    ["do", "Eyes, at least 4 times a day", ["Wash hands", "Saline or cooled boiled water until all pus is gone", "Wash hands. Added: treat **mother and her partner** too, this is often a sexually transmitted infection"]],
    ["s", "Thrush", ["Nystatin paste every 6 hours after feeds, 7 days; mother’s nipples too", "Thick white plaques: wipe gently with a cloth wet with saline"]],
    ["s", "At 2 days", ["Navel, pustules same or worse: **refer**. Better: finish 5 days"]]],
  cmp: [["Ceftriaxone in the newborn", "25–50 mg/kg once", "WHO and CDC: the same, with a limit of **125 to 150 mg** in all. **Not in a yellow baby**, nor together with calcium in a drip", "1.4 ml is about 175 mg: for a baby over 4 kg give 1 to 1.2 ml. Yellow baby: phone the paediatrician", "diff", ["whosti21"]],
    ["Azithromycin", "In tablets", "Syrup, by the ml", "Nobody can cut 70 mg from a tablet. Ask for syrup", "diff", ["whosti21"]]],
  flag: ["Baby of 3 to 4 kg: the syrup gives 88 mg of amoxicillin, the half tablet 125 mg. Both are safe; the syrup is exact."],
  rel: [["neolocal-child", "Local infections of the newborn"], ["neonatal-conjunctivitis", "Newborn conjunctivitis"]] },

{ id: "breast", pg: "47–49", pdf: 56, t: "Teach breastfeeding, expressing and the cup",
  one: ["Body straight, turned to the mother, close, **whole body held**. Wait for the wide-open mouth. Milk outside the breast: **cup**, not bottle."],
  b: [
    ["do", "Position and attachment", ["Head and body in one line, nose opposite the nipple, close, whole body supported", "Touch the breast with the chin", "Wait until the mouth opens wide", "Bring the baby **quickly** to the breast, lower lip well below the nipple", "Look for the 4 signs. Not good: start again"]],
    ["do", "Express milk by hand", ["Wash hands, sit well, relax, look at or smell the baby", "Clean wide cup under the breast; stroke from outside to the nipple", "Thumb and fingers opposite each other, **4 cm behind the nipple**, like a C", "Press back to the chest, then together, let go. Do not pull the nipple or rub", "Go all around the breast. Change sides 5–6 times, **20–30 minutes**"]],
    ["do", "Feed by cup", ["Cloth on the baby’s front, baby half upright on the lap", "Cup rests on the lower lip, milk just touches the lips", "The baby takes the milk. **Never pour**"]],
    ["tb", "Keep breast milk", ["Where", "How long"], [["Room", "6 hours"], ["Fridge", "5 days"], ["Freezer part of a fridge, hard frozen", "2 weeks"]]],
    ["s", "Storing", ["Glass or hard plastic with lid, boiled 10 minutes, **one feed in each**, date and time on it", "Oldest first. Thaw in the fridge or cold water, warm in a bowl of warm water. No stove, no microwave"]],
    ["tb", "About how much milk in 24 hours", ["Age", "Weight", "Milk"], [["Birth, 2 weeks", "3 kg", "400 ml"], ["6 weeks", "4 kg", "600 ml"], ["10 weeks", "5 kg", "750 ml"], ["14 weeks", "6.5 kg", "900 ml"], ["4–5 months", "7 kg", "1050 ml"], ["6 months", "8 kg", "1200 ml"]]],
    ["s", "Keep a small baby warm at home", ["Room **25 °C** or more, no wind", "Skin to skin day and night: hat, socks, nappy, head to one side, mother’s clothes over both", "No bath for a small baby; if needed, warm room, warm water, dry at once", "Feel hands and feet. Cold: skin to skin"]]],
  cmp: [["How long breast milk keeps", "Room 6 hours, fridge 5 days", "CDC: room **4 hours**, fridge **4 days**", "In summer, or for a small or ill baby, use the shorter times", "diff", ["cdcmilk"]]],
  rel: [["breastfeeding", "Breastfeeding"]] },

{ id: "yihome", pg: "50, 52–53", pdf: 59, t: "Young infant: home care and follow-up",
  one: ["Only breast milk, warm, clean hands, and a mother who knows the signs."],
  b: [
    ["s", "Home care", ["Breastfeed as often and as long as the baby wants", "Cover head and feet when cool. Under 2 kg: skin to skin", "Wash hands after the toilet, after nappies, before feeds", "Ask what the family needs"]],
    ["tb", "First follow-up", ["After", "For"], [["**2 days**", "Jaundice, local infection, feeding problem, thrush, diarrhoea"], ["**14 days**", "Low weight"]]],
    ["s", "At every follow-up", ["Check **again for very severe disease** first", "Yellow palms or soles, or 14 days old and still yellow: refer", "Low weight, feeds well: weigh in 14 days or at the next vaccine", "Low weight, feeds badly: teach, back in 14 days, then every few weeks until the weight is good"]]] },

{ id: "skinitch", pg: "54–55", pdf: 63, t: "Skin: itching and blisters",
  one: ["Scabies: **treat the whole family**. Chickenpox with fast breathing or jaundice: hospital. Shingles in a child: think of HIV."],
  b: [
    ["tb", "It itches", ["Looks like", "Name", "Treat"], [
      ["Small bumps and scratch marks, dark spots with pale centre", "**Papular itchy rash (prurigo)**", "Calamine 2 times a day 5 days, or cetirizine 3 days, or promethazine 5 mg twice a day 3 days (**2–5 years only**). No better: hydrocortisone 1% thin, at most 7 days. Think of HIV"],
      ["Ring with raised scaly edge, hair lost in the middle; also between the toes", "**Ringworm**", "Whitfield ointment 2–3 times a day 14 days, or miconazole 2% 2–4 times a day 14 days, 10 more if needed. Wide: refer"],
      ["Rash and scratches on the body, **lines between the fingers and at the wrists**, face free", "**Scabies**", "Permethrin 5% on the whole body, 8–14 hours, wash off, **again after 7 days**. Under 6 months: sulphur ointment morning and evening, 7 days. Thick crusts: refer"]]],
    ["tb", "Blisters", ["Looks like", "Name", "Treat"], [
      ["Itchy blisters that come over days, then scabs", "**Chickenpox**", "Antihistamine. Pneumonia or jaundice: first antibiotic dose, refer urgently"],
      ["Blisters in one band on **one side**, strong pain", "**Shingles**", "Keep clean and dry, paracetamol, back in 7 days. Eye: refer. Rare in children: test for HIV"],
      ["Red, sore, **honey-coloured crusts** or small pustules", "**Impetigo, folliculitis**", "Wash with saline, drain soft pus. Cloxacillin 25–50 mg/kg every 6 hours, or amoxicillin or co-trimoxazole, 7 days. Nitrofurazone 0.2% 3 times a day 5 days. Fever or deep: refer urgently"]]],
    ["tb", "Cetirizine for itch, 3 days", ["Age", "Dose"], [["6 months to 2 years", "2.5 mg at night"], ["2–5 years", "2.5 mg twice a day"]]]],
  cmp: [["Scabies", "Treats the child", "WHO: **everyone in the home on the same day**, and wash clothes and bedding", "If only the child is treated it comes back", "adds", ["whoscab"]],
    ["Ibuprofen in chickenpox", "Not said", "Guides advise against it: more severe skin infections", "Use paracetamol. No aspirin", "adds", []]],
  flag: ["Page 54 gives permethrin “2 months to 5 years” and also sulphur “under 6 months”. For 2 to 6 months both are printed. Permethrin is licensed from 2 months; under 2 months use sulphur."],
  rel: [["scabies-adult", "Scabies"], ["fungal-skin", "Fungal skin infection"], ["chickenpox-child", "Chickenpox"], ["ssti-child", "Skin infections, children"]] },

{ id: "skinother", pg: "56–58", pdf: 65, t: "Skin: bumps, eczema, nappy, medicines",
  one: ["Blisters on the skin **and** sores in mouth, eyes or genitals after a medicine: **Stevens–Johnson. Stop it and refer at once.**"],
  b: [
    ["tb", "Does not itch", ["Looks like", "Name", "Treat"], [["Pearly bumps with a small hole in the middle", "**Molluscum**", "Goes away alone in months to a year. Infected: amoxicillin or co-trimoxazole. Many: refer"], ["Rough hard bumps", "**Warts**", "Salicylic acid each week until flat; Vaseline on the skin around"]]],
    ["tb", "Eczema and nappy rash", ["Looks like", "Name", "Treat"], [["Greasy scales, red: scalp, face, folds", "**Seborrhoeic dermatitis**", "Oil on the scalp; hydrocortisone 1% elsewhere. Severe: refer"], ["Dry, red, wet patches on cheeks and in the bends", "**Atopic eczema**", "Soak crusts off, dry gently, **moisturiser always**, hydrocortisone for a short time, cetirizine, cotton clothes"], ["Red, shiny skin under the nappy", "**Nappy rash**", "Clean, dry, change often, time without nappy; worse: hydrocortisone 1%"], ["Bright red, sharp edge, small spots around, **in the folds**", "**Candida**", "Miconazole cream"]]],
    ["tb", "Reaction to a medicine", ["Looks like", "Name", "Do"], [["Round dark-red patches, 2–10 cm, **same place each time**", "**Fixed drug eruption**", "Stop the medicine, cetirizine. Skin peels: refer"], ["Blisters, sores of mouth, eyes, genitals; hard to breathe", "**Stevens–Johnson syndrome**", "Stop it, **refer urgently**"]]],
    ["s", "Medicines that often do it", ["Fixed eruption: co-trimoxazole, ciprofloxacin, paracetamol, epilepsy medicines", "Stevens–Johnson: co-trimoxazole, nevirapine, penicillins, epilepsy medicines, paracetamol"]],
    ["s", "Think of HIV", ["Over 100 or very large molluscum, many warts, very severe seborrhoea, long shingles, crusted scabies, nail fungus"]],
    ["s", "Not on a nappy rash", ["Strong soap, wipes with scent, talcum powder, plastic pants"]]],
  cmp: [["Nappy rash", "Air, clean, hydrocortisone", "Same, plus a **thick barrier cream** (zinc oxide or Vaseline) at every change", "Cheap and works; put it on after washing", "adds", []]],
  flag: ["Page 58 prints “cotrimazole” as a cause of fixed eruption. It means **co-trimoxazole**, not the fungus cream clotrimazole.", "Page 56: salicylic acid 2% is very weak for warts; most guides use 10 to 26%."],
  rel: [["eczema", "Eczema"], ["nappy-rash", "Nappy rash"], ["sjs-child", "Stevens–Johnson, children"], ["drug-eruptions", "Drug rashes"]] },

{ id: "growth", pg: "59–64", pdf: 68, t: "Growth charts",
  one: ["Six WHO charts: boys and girls, **weight for age** (0–6 months, 0–5 years) and **weight for length** (0–5 years)."],
  b: [
    ["do", "Read the chart", ["Boy or girl? Weight for age or weight for length?", "Find age or length at the bottom, weight at the side", "Put a dot where they meet; join it with the last dot"]],
    ["tb", "What the line means", ["Weight for length", "Weight for age, young infant", "Means"], [["Under −3", "Under −3 (from day 7)", "**Severe / very low**"], ["−3 up to −2", "−3 up to −2", "**Moderate / low**"], ["−2 or more", "−2 or more", "Normal"]]],
    ["s", "Watch the direction", ["A **flat or falling line** is a warning, also when the dot is still in the normal part", "Added: length lying down under 2 years, height standing from 2 years"]]],
  rel: [["ftt-child", "Poor growth"]] }
];

const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/phc.pdf", 9);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "phc", title: "Sick child at the health centre: Bhutan IMNCI chart booklet 2025", pdf: PDF, topics,
subtitle: "Danger signs, cough, diarrhoea, fever, ear, malnutrition, the sick young infant, skin, doses and counselling, compared with WHO",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["pneumonia-child", "ge-child", "sam-child", "neosepsis-child", "measles-child", "otitis-child", "neojaundice-child", "breastfeeding"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">For every child under 5 who comes to a <b>primary health centre</b>. Check danger signs first, classify by colour, treat or refer. What happens in hospital is in <a href="#/bt/imnci">the hospital IMNCI chapter</a>. Lines that start with “Added” are not in the booklet.</p>
<div class="glance">
<div><h4>Danger signs</h4><p>Cannot drink, vomits all, fits, very sleepy: refer.</p></div>
<div><h4>Fast breathing</h4><p>Under 2 months <b>60</b>, to 12 months <b>50</b>, to 5 years <b>40</b>.</p></div>
<div><h4>SpO₂ under 90%</h4><p>Oxygen and hospital.</p></div>
<div><h4>Pneumonia</h4><p>Amoxicillin 25 mg/kg twice a day, 5 days.</p></div>
<div><h4>Diarrhoea</h4><p>A home, B 75 ml/kg in 4 hours, C 100 ml/kg by drip. Zinc 14 days.</p></div>
<div><h4>Fever</h4><p>Malaria test if risk or travel in 30 days.</p></div>
<div><h4>Arm tape</h4><p>Under 11.5 cm severe, to 12.4 moderate.</p></div>
<div><h4>Before referral</h4><p>Ampicillin 50 mg/kg + gentamicin 7.5 mg/kg; sugar; warm.</p></div>
<div><h4>Under 2 months</h4><p>One sign of infection: injections, hospital.</p></div>
<div><h4>Yellow baby</h4><p>Day 1, or palms and soles: hospital.</p></div>
</div>
${chart("Any child under 5 at the health centre", [s("Weigh, temperature, SpO₂, look"), a, d("Age?"), a, b([["Birth up to 2 months", d("Any sign of serious infection? Feeds badly, moves little, 60 breaths, hot or cold, fits, indrawing"), b([["Yes", e("Ampicillin + gentamicin, sugar, warm, refer now")], ["No", s("Jaundice, diarrhoea, feeding, weight, vaccines")]])], ["2 months up to 5 years", d("Danger sign? Cannot drink, vomits all, fits, very sleepy"), b([["Yes", e("Diazepam if fitting. Ampicillin + gentamicin, sugar, warm, refer now")], ["No", s("Cough, diarrhoea, fever, ear, malnutrition, anaemia, TB, vaccines")]])]]), a, d("Worst colour?"), a, b([["Pink", e("First dose, refer urgently")], ["Yellow", s("Treat here, teach the mother, set the day of follow-up")], ["Green", ok("Home care, signs to come back")]])])}` },
top("how"),
top("danger", chart("Danger sign: before the ambulance leaves", [e("Danger sign found"), a, d("Fitting now?"), a, b([["Yes", s("On the side, oxygen, diazepam 0.5 mg/kg rectum"), d("Over in 10 minutes?"), b([["No", e("Second and last dose, phone")], ["Yes", s("Go on")]])], ["No", s("Go on")]]), a, s("Ampicillin 50 mg/kg + gentamicin 7.5 mg/kg into the muscle"), a, s("Blood sugar. Milk or sugar water 10 ml/kg"), a, s("Warm. Oxygen if SpO₂ under 90%"), a, ok("Phone the hospital, letter with doses and times, go")])),
top("cough", chart("Cough or difficult breathing", [s("Calm child: count one full minute. Indrawing, stridor, wheeze, SpO₂"), a, d("Danger sign, stridor when calm, or SpO₂ under 90%?"), a, b([["Yes", e("Severe: ampicillin + gentamicin, oxygen, refer")], ["No", d("Wheeze with fast breathing or indrawing?"), b([["Yes", s("Salbutamol up to 3 times, 15–20 minutes apart; count again")], ["No", s("Go on")]]), d("Indrawing or fast breathing?"), b([["Yes", s("Pneumonia: amoxicillin 5 days, back in 3 days")], ["No", ok("Cough or cold: no antibiotic. Wheeze: inhaler 5 days")]])]]), a, s("Cough over 14 days: TB check")]), calc("imncipneumonia", "Calculator: how severe?")),
top("diarrhoea", chart("Diarrhoea", [s("How long? Blood? Look, offer a drink, pinch the skin"), a, d("Two signs or more of?"), a, b([["Severe", e("Plan C: drip 100 ml/kg")], ["Some", s("Plan B: ORS 75 ml/kg in 4 hours")], ["Neither", ok("Plan A: home")]]), a, d("Blood in the stool?"), a, b([["Yes", s("Co-trimoxazole 5 days; look again on day 3"), d("Better?"), b([["No", e("Ciprofloxacin 3 days, or refer if under 12 months, dehydrated, measles")], ["Yes", ok("Finish")]])], ["No", s("No antibiotic")]]), a, d("14 days or more?"), a, b([["With dehydration", e("Treat, then refer")], ["Without", s("Feeding, vitamins, zinc; back in 5 days")]])]), calc("dehyd", "Calculator: dehydration")),
top("plana"),
top("planb"),
top("planc", chart("Plan C", [e("Severe dehydration"), a, d("Can you give a drip now?"), a, b([["Yes", s("Ringer’s 30 ml/kg: baby 1 hour, child 30 minutes"), d("Wrist pulse still weak?"), b([["Yes", s("Repeat once")], ["No", s("70 ml/kg: baby 5 hours, child 2½ hours")]])], ["No", d("Hospital within 30 minutes?"), b([["Yes", e("Go now, sips of ORS")], ["No", d("Nose tube, or can drink?"), b([["Yes", s("ORS 20 ml/kg an hour, 6 hours")], ["No", e("Refer urgently")]])]])]]), a, s("Look every 1–2 hours"), a, ok("Class again: plan A, B or C")]), drugs(["ors", "ORS"], ["zinc", "zinc"], ["cotrimoxazole", "co-trimoxazole"], ["ciprofloxacin", "ciprofloxacin"], ["doxycycline", "doxycycline"], ["erythromycin", "erythromycin"])),
top("fever", chart("Fever", [s("37.5 °C or more, hot, or by history"), a, d("Danger sign or stiff neck?"), a, b([["Yes", e("Ampicillin + gentamicin, sugar, paracetamol; malaria dose if risk or travel; refer")], ["No", d("Malaria risk, or travel in 30 days?"), b([["Yes", d("Malaria test?"), b([["Positive", e("First malaria dose, refer urgently")], ["Negative", s("Look for the cause")]])], ["No", s("Look for the cause")]])]]), a, d("Rash with cough, runny nose or red eyes?"), a, b([["Yes", e("Measles: vitamin A, report")], ["No", s("Report any other rash with fever too")]]), a, s("Treat the cause. Back in 3 days if fever goes on")])),
top("measles"),
top("malaria", "", drugs(["chloroquine", "chloroquine"], ["primaquine", "primaquine"], ["artemether_lumefantrine", "artemether + lumefantrine"], ["artesunate", "artesunate"])),
top("ear"),
top("mal", chart("Malnutrition", [s("Both feet, weight for length, MUAC from 6 months"), a, d("Swelling of both feet, under −3 SD, or MUAC under 11.5 cm?"), a, b([["Yes", d("Danger sign, severe class, indrawing, or feeds badly?"), b([["Yes", e("Ampicillin + gentamicin, sugar, warm, refer urgently")], ["No", s("Hospital outpatient clinic, special food")]])], ["No", d("−3 to −2 SD or MUAC 11.5–12.4 cm?"), b([["Yes", s("Food advice, TB check, back in 30 days")], ["No", ok("Praise. Food advice under 2 years")]])]])]), calc("samplan", "Calculator: malnutrition plan")),
top("anaemia", "", calc("hbcutoff", "Calculator: anaemia limits")),
top("tb"),
top("vacc"),
top("missed"),
top("oral", "", drugs(["amoxicillin", "amoxicillin"], ["cotrimoxazole", "co-trimoxazole"], ["ciprofloxacin", "ciprofloxacin"], ["doxycycline", "doxycycline"], ["erythromycin", "erythromycin"])),
top("fevermed", "", drugs(["paracetamol", "paracetamol"], ["ibuprofen", "ibuprofen"])),
top("salb", "", drugs(["salbutamol", "salbutamol"])),
top("local"),
top("im", "", drugs(["ampicillin", "ampicillin"], ["gentamicin", "gentamicin"])),
top("fits", "", drugs(["diazepam", "diazepam"])),
top("follow", chart("Child comes back", [s("Danger signs? New problem?"), a, d("Better?"), a, b([["Yes", ok("Finish the medicine, food, praise")], ["Same or worse", d("Medicine taken the right way?"), b([["No", s("Teach again, see soon")], ["Yes", e("Refer. Dysentery: ciprofloxacin if over 12 months and not dehydrated")]])]])])),
top("feed"),
top("formula"),
top("return"),
top("yistart"),
top("psbi", chart("Baby under 2 months", [s("Straight in. Breaths, temperature, movement, feeding, skin, navel, SpO₂, sugar"), a, d("Any one sign of serious infection?"), a, b([["Yes", e("Ampicillin 50 + gentamicin 4 mg/kg, sugar, oxygen, skin to skin, refer")], ["No", d("Local infection?"), b([["Red navel, 10 pustules or fewer, ear", s("Amoxicillin 5 days, back in 2 days")], ["Pus in the eyes", s("Ceftriaxone once + azithromycin 3 days, back in 2 days")], ["None", ok("Go on: jaundice, diarrhoea, feeding")]])]])]), calc("neosepsis", "Calculator: newborn sepsis")),
top("yitreat"),
top("yijaundice", chart("Yellow baby", [d("Under 24 hours old, yellow palms or soles, pale stool?"), a, b([["Yes", e("Prevent low sugar, warm, refer now")], ["No", d("TCB over the limit for the day (12, 15, 18)?"), b([["Yes", e("Hospital for a blood test; 20 or more: urgent")], ["No", d("Over 14 days old?"), b([["Yes", s("Refer to find the cause")], ["No", ok("Breastfeed often, back in 2 days")]])]])]])]), calc("nnjthreshold", "Calculator: light and exchange levels")),
top("yidiar"),
top("yifeed", chart("Feeding and weight under 2 months", [s("Weigh. Watch a feed for 4 minutes"), a, d("Under 2 kg in week 1, or under −3 SD?"), a, b([["Yes", e("Prevent low sugar, kangaroo position, refer")], ["No", d("Bad attachment, weak sucking, under 8 feeds, other food, thrush, low weight?"), b([["Yes", s("Teach now, watch again. Back in 2 days, low weight 14 days")], ["No", ok("Praise the mother")]])]])])),
top("yilocal", "", drugs(["amoxicillin", "amoxicillin"], ["ceftriaxone", "ceftriaxone"], ["azithromycin", "azithromycin"], ["nystatin", "nystatin"])),
top("breast"),
top("yihome"),
top("skinitch", chart("Skin problem in a child", [d("Fever and very ill, or blisters with sores in mouth or eyes?"), a, b([["Yes", e("Stop new medicines, refer urgently")], ["No", d("Main sign?"), b([["Itches", s("Lines between fingers: scabies. Ring: ringworm. Bumps: prurigo")], ["Blisters or crusts", s("All over: chickenpox. One band: shingles. Honey crust: impetigo")], ["Dry or greasy", s("Bends and cheeks: eczema. Scalp and folds: seborrhoeic. Nappy area: nappy rash, folds red: Candida")], ["Bumps, no itch", s("Hole in the middle: molluscum. Rough: wart")]])]]), a, s("Very wide, long or unusual: HIV test")]), drugs(["permethrin", "permethrin"], ["cetirizine", "cetirizine"], ["promethazine", "promethazine"], ["cloxacillin", "cloxacillin"], ["calamine", "calamine"])),
top("skinother"),
top("growth"),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>The Bhutan booklet is the WHO chart with more tests and more referrals. The big differences: a <b>lower dose of amoxicillin</b>, <b>co-trimoxazole first for dysentery</b>, a <b>lower gentamicin dose</b> in young infants, referral of <b>every</b> baby with fast breathing, cooled water for formula, and vitamin A for the mother.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Name the four danger signs.", "Cannot drink or breastfeed, vomits everything, convulsions, very sleepy or unconscious.")}
${qa("Student", "What do pink, yellow and green mean?", "Pink: urgent hospital. Yellow: a treatment at the health centre. Green: home care.")}
${qa("Student", "How fast is fast breathing?", "60 or more under 2 months, 50 or more from 2 to 12 months, 40 or more from 1 to 5 years.")}
${qa("Student", "Why must the child be calm?", "Crying makes breathing fast and causes a noise like stridor. You would refer a well child.")}
${qa("Student", "Four signs of good attachment?", "Mouth wide open, lower lip out, more dark skin above than below, chin on the breast.")}
${qa("Student", "Why zinc in diarrhoea?", "It makes the illness shorter and milder and lowers the risk in the next months.")}
${qa("Intern", "Child of 12 kg, drinks eagerly, sunken eyes. How much ORS?", "Two signs: some dehydration. 75 ml × 12 = 900 ml in 4 hours.")}
${qa("Intern", "Child of 8 kg with a danger sign. Injections?", "Ampicillin 2 ml of the 500 mg in 2.5 ml mix (400 mg) and gentamicin 1.5 ml (60 mg), into the muscle.")}
${qa("Intern", "Chest indrawing, SpO₂ 95%, drinks well. Injection?", "No. This is pneumonia: amoxicillin by mouth for 5 days, back in 3 days.")}
${qa("Intern", "Ear with pus for 3 weeks. Amoxicillin?", "No. Dry the ear and give ciprofloxacin drops for 14 days.")}
${qa("Intern", "The child vomited the ORS. Stop?", "No. Wait 10 minutes, then small sips, slower.")}
${qa("Intern", "Penta-2 was given 5 months ago. Start again?", "No. Give penta-3 now and go on.")}
${qa("Intern", "A breastfed baby of 3 weeks has 7 soft yellow stools a day. Diarrhoea?", "No. It is normal if the stools are not watery and not changed.")}
${qa("Doctor", "Why does WHO give ciprofloxacin first for blood in the stool?", "Shigella is the main cause and is often resistant to co-trimoxazole.")}
${qa("Doctor", "Baby of 20 days, 66 breaths twice, all else normal, family refuses hospital. What now?", "Bhutan: refer. If this is truly impossible, WHO allows amoxicillin by mouth for 7 days at this age. See the baby the next day, teach the signs, write it down and phone the paediatrician.")}
${qa("Doctor", "Can I give ceftriaxone for the eyes of a yellow newborn?", "Better not: it can push bilirubin off its protein. Phone the paediatrician; cefotaxime is the usual replacement.")}
${qa("Doctor", "Child of 15 kg, ibuprofen by the table?", "The table says 200 mg, which is 13 mg/kg. Give at most 150 mg, or better paracetamol 225 mg.")}
${qa("Doctor", "Child of 20 kg with malaria needs dihydroartemisinin + piperaquine. How many tablets?", "1½ tablets of 40 + 320 mg once a day for 3 days (WHO). The printed 1¼ is too little.")}
${qa("Doctor", "Severe malnutrition and severe dehydration. Plan C?", "Not the usual fast drip. Only in shock, slowly and with close watching. Otherwise fluid by mouth or nose tube, in hospital.")}
${qa("Case", "Boy of 10 months, 8 kg, cough 3 days, 56 breaths, wheeze, no indrawing, SpO₂ 96%, drinks.", O(["No danger sign", "Wheeze and fast breathing: salbutamol 2 puffs by spacer, up to 3 times", "After it 44 breaths, no wheeze: class is wheeze, not pneumonia", "Salbutamol inhaler 5 days, no antibiotic", "Teach the signs, back in 5 days; again and again: asthma check"]))}
${qa("Case", "Girl of 3 years, 13 kg, watery diarrhoea 2 days, very sleepy, skin goes back in 3 seconds. Hospital is 2 hours away.", O(["Severe dehydration, also a danger sign", "Look at feet and arm: no malnutrition", "Drip: Ringer’s 390 ml in 30 minutes, then 910 ml in 2½ hours", "Check the sugar; ampicillin 3 ml and gentamicin 2.3 ml", "No drip possible: ORS by nose tube 260 ml an hour", "Phone and refer with the drip running"]))}
${qa("Case", "Baby of 5 days, 2.9 kg, yellow to the soles, feeds less.", O(["Not feeding well: possible serious infection; yellow soles: severe jaundice", "Ampicillin 0.7 ml, gentamicin 0.3 ml", "Express milk, 29 ml by cup or tube", "Skin to skin, refer urgently"]))}
${qa("Case", "Girl of 18 months, MUAC 11.9 cm, no swelling, cough for 3 weeks, father has TB.", O(["Moderate malnutrition", "Two TB signs and contact: refer for a TB check", "Food advice, worm tablet 200 mg and vitamin A if due", "Look at palms and vaccines, back in 30 days"]))}
${qa("Case", "Boy of 4 years, day 6 of co-trimoxazole: fever, blisters, sore mouth and red eyes.", O(["Stevens–Johnson syndrome", "Stop the medicine for ever, write it in the handbook in red", "Clean cloth, fluid, paracetamol only if it is not the cause", "Refer urgently, eye doctor needed"]))}` },
refs("phc", ["whoimci14", "whopd24", "whosbi24", "whowast23", "whohb24", "whomeas", "whomal26", "whoetat16", "whonsz11", "wholbw22", "whovita11", "whopif07", "aapjau22", "whosti21", "whoscab", "cdcmilk"])
]});
})();
