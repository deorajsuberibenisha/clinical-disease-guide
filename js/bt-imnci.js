/* Hospital Based IMNCI, 3rd edition, October 2024: puts the topics of bt-imnci-1, -2 and -3 in one chapter. PDF page = printed + 9 */
(function () {
const topics = window.BT_IMNCI;
const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/imnci.pdf", 9);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "imnci", title: "Sick newborns and children in hospital: full IMNCI guide", pdf: PDF, topics,
subtitle: "Triage, emergencies, newborn care, cough, diarrhoea, fever and malnutrition. The whole Bhutan hospital IMNCI book of 2024 on one page, compared with WHO, AHA, AAP and NICE",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026", related: ["shock-child", "neosepsis-child", "pneumonia-child", "ge-child", "sam-child"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">For children from birth to <b>5 years</b> in hospital. Three parts: emergencies at the door, the young infant under 2 months, and the child of 2 months to 5 years.</p>
<div class="glance">
<div><h4>At the door</h4><p>ABCD. Treat each emergency sign before you go on.</p></div>
<div><h4>Oxygen</h4><p>SpO₂ under 90%. In shock or coma: over 94%.</p></div>
<div><h4>Shock</h4><p>Cold hands + refill over 3 s + weak fast pulse. <b>Malnourished? Slow fluid.</b></p></div>
<div><h4>Seizure</h4><p>Glucose, diazepam, again after 10 minutes. Newborn: phenobarbital.</p></div>
<div><h4>Newborn not breathing</h4><p>Bag and mask within 1 minute, room air at term.</p></div>
<div><h4>Newborn feeds badly</h4><p>Culture, ampicillin + gentamicin.</p></div>
<div><h4>Fast breathing</h4><p>60 under 2 months, 50 to 12 months, 40 to 5 years.</p></div>
<div><h4>Severe dehydration</h4><p>100 mL/kg: 30, then 70. No drip in malnutrition without shock.</p></div>
<div><h4>Malnutrition</h4><p>Warm, sugar, antibiotic, F-75. No iron at first.</p></div>
</div>
${chart("A sick child arrives", [d("Emergency sign? Breathing, circulation, coma, convulsion, dehydration"), a, b([
 ["Yes, at least one", e("Treat now, call for help, take blood"), a, s("Stable: history, examination, tests")],
 ["No emergency sign", d("Priority sign? 3 TPR MOB"), b([["Priority sign", s("Front of the queue")], ["No priority sign", ok("Waits for the turn")]])]]),
 a, d("How old?"), a, b([["Under 2 months", s("Newborn sections: warmth, glucose, sepsis, jaundice, seizures")], ["2 months to 5 years", d("Main problem?"), b([["Cough", s("Wheeze, stridor or pneumonia")], ["Loose stool", s("Plan A, B or C")], ["Fever", s("Place, rash, days, malaria")], ["Thin or swollen feet", s("Malnutrition ten steps")]])]])])}
<p>Built on the original pages, ${P(7, 13)}.</p>` },
top("triage"), top("ward"),
top("airway", chart("Child does not breathe or gasps", [e("Call for help. Open the airway"), a, s("2 good breaths with bag and mask. The chest must rise"), a, d("Pulse within 10 seconds?"), a, b([
 ["Pulse 60 or more", s("Go on with breaths. Pulse every 2 minutes")],
 ["Under 60 and poor blood flow", e("Add chest presses")],
 ["No pulse", e("CPR 15:2, alone 30:2"), a, s("AED. Adrenaline 0.1 mL/kg of 1:10,000 every 3 to 5 minutes"), a, s("Look for a cause that can be treated")]])]), drugs(["adrenaline_arrest", "adrenaline in cardiac arrest"])),
top("choking", chart("Something is stuck", [d("Can the child cough, cry or speak?"), a, b([
 ["Strong cough", ok("Let the child cough. Stay near")],
 ["Weak or silent, awake", d("Age?"), b([["Under 1 year", e("5 back blows, 5 chest thrusts, again")], ["1 year and over", e("5 back blows (AHA 2025), 5 belly thrusts, again")]])],
 ["Unconscious", e("CPR. Look in the mouth before breaths")]])])),
top("oxygen"),
top("shock", chart("Child in shock", [e("Oxygen, warmth, vein or bone needle, blood tests"), a, d("Severely malnourished?"), a, b([
 ["Not malnourished", d("Cause and pressure?"), b([
   ["Low pressure, diarrhoea or bleeding", e("10 to 20 mL/kg in 5 to 10 minutes")],
   ["Fever illness or anaemia, pressure normal", s("Slowly: 30 to 60 minutes. Listen to the lungs")]]), a, d("Better?"), b([
   ["Improved", ok("Less fluid. Diarrhoea: 70 mL/kg over 5 or 2½ hours")],
   ["Not improved", s("10 mL/kg, up to 2 more times"), a, e("Then antibiotic, adrenaline drip, ICU")]])],
 ["Malnourished and sleepy", s("10% glucose 5 mL/kg, then 15 mL/kg over 1 hour"), a, d("After 1 hour?"), b([
   ["Pulse and breathing slower", ok("15 mL/kg once more, then ORS, F-75")],
   ["No change", e("Septic shock: antibiotic, blood early")],
   ["Breathing +5, pulse +15", e("Stop the fluid")]])],
 ["Malnourished but awake", s("Glucose by mouth. No drip")]])]), drugs(["adrenaline_inf", "adrenaline drip"], ["dopamine", "dopamine"], ["hydrocortisone_iv", "hydrocortisone"], ["ceftriaxone", "ceftriaxone"])),
top("coma", chart("Child convulses", [e("Airway, side, oxygen, glucose"), a, d("Age?"), a, b([
 ["Over 4 weeks", s("Diazepam 0.25 mg/kg IV or 0.5 mg/kg rectal"), a, d("After 10 minutes?"), b([["Stopped", ok("Find the cause")], ["Goes on", s("Second and last dose"), a, e("Still: phenobarbital or phenytoin 15 to 20 mg/kg over 20 minutes")]])],
 ["First 4 weeks", s("10% glucose 2 mL/kg if under 45"), a, s("Phenobarbital 15 to 20 mg/kg"), a, s("5 to 10 mg/kg more, up to 40"), a, e("Phenytoin 20 mg/kg. Calcium if low")]])]), drugs(["diazepam", "diazepam"], ["midazolam", "midazolam"], ["phenobarbital", "phenobarbital"], ["phenytoin", "phenytoin"], ["dextrose", "glucose"], ["calcium_gluconate", "calcium gluconate"])),
top("dehydration"),
top("birth", "", drugs(["vitamin_k", "vitamin K"])),
top("nrp", chart("Baby is born", [d("Term, breathes, good tone?"), a, b([
 ["Three times yes", ok("Skin to skin with mother")],
 ["Any no", s("30 seconds: warm, dry, position, rub"), a, d("Breathing? Heart?"), b([
   ["Breathes, over 100", ok("Watch. Blue tongue: oxygen by oximeter")],
   ["Not breathing or under 100", e("Bag and mask 40 to 60 a minute"), a, s("Chest does not move: MR. SOPA"), a, d("Heart after 30 seconds of good breaths?"), b([
     ["100 and over", ok("Stop slowly")], ["60 to 99", s("Go on, check technique")],
     ["Under 60", e("Tube, 100% oxygen, 3 presses to 1 breath"), a, s("After 60 seconds still under 60"), a, e("Adrenaline 1:10,000 0.1 to 0.3 mL/kg IV. Blood lost: saline 10 mL/kg")]])]])]])]), calc("neoresus", "Calculator: resuscitation doses by weight")),
top("postnatal"),
top("neotemp", "", calc("neotemp", "Calculator: temperature")),
top("neofluid", "", calc("neofluidcalc", "Calculator: daily fluid")),
top("neosugar", chart("Newborn glucose is low", [d("Under 25, or under 45 with signs?"), a, b([
 ["Neither: 25 to 45 and well", s("Feed now. Test after 1 hour"), a, d("Now?"), b([["Over 45", ok("Feed often, go on testing")], ["Under 45", e("Drip")]])],
 ["Yes, one of them", e("10% glucose 2 mL/kg, drip 6 mg/kg a minute"), a, s("Test after 30 minutes"), a, b([["Over 45", ok("Every 3 hours. After two good tests less drip, more milk")], ["Still low", s("2 mL/kg again, 8, then 10 mg/kg a minute"), a, e("Still low: hydrocortisone 5 mg/kg, refer")]])]])]), calc("neohypocalc", "Calculator: glucose drip")),
top("neocare", "", calc("neoshock", "Calculator: newborn shock")),
top("asphyxia"),
top("neosepsis", chart("Newborn: sepsis?", [d("Signs?"), a, b([
 ["Ill baby, strong suspicion", e("Blood culture, then antibiotics now"), a, d("Meningitis?"), b([["Likely or proven", e("21 days")], ["Not likely", s("7 to 10 days, culture positive 10 to 14")]])],
 ["Few signs", s("Screen and culture. Watch closely"), a, s("Screen again after 12 hours")],
 ["Well, but risk factors", s("Screen and culture"), a, b([["3 risks, or 2 risks + positive screen", e("Antibiotics")], ["Fewer risks, screen negative twice", ok("Watch")]])]])]),
 drugs(["ampicillin", "ampicillin"], ["gentamicin", "gentamicin"], ["cloxacillin", "cloxacillin"], ["cefotaxime", "cefotaxime"], ["ciprofloxacin", "ciprofloxacin"]) + calc("neosepsis", "Calculator: newborn sepsis")),
top("neodiarrhoea"),
top("tetanus", "", drugs(["diazepam", "diazepam"], ["benzylpenicillin", "benzylpenicillin"], ["metronidazole", "metronidazole"])),
top("jaundice", chart("Yellow baby", [d("When and where?"), a, b([
 ["First 24 hours", e("Light at once. Bilirubin, blood groups, Coombs")],
 ["Palms and soles, or looks very yellow", s("Bilirubin now, use the hour chart"), a, b([["Under the light line", ok("Again in 12 to 24 hours")], ["Over the light line", s("Light, feed, measure again")], ["Within 2 mg/dL of exchange, or over", e("Strong light, drip, phone and send")]])],
 ["Over 14 days (preterm 21)", d("Stool pale or urine dark?"), b([["Pale or dark", e("Refer the same day")], ["Stool yellow, urine clear", s("Direct bilirubin, thyroid, urine")]])]])]), calc("nnjthreshold", "Calculator: light and exchange levels")),
top("neoseizure", "", calc("neoseizure", "Calculator: newborn seizure medicines")),
top("anomalies", "", drugs(["folic_acid", "folic acid"], ["metronidazole", "metronidazole"])),
top("lbw", chart("Baby under 2,500 g", [d("Weight and weeks?"), a, b([
 ["Under 1,500 g or 32 weeks", e("Warm, glucose, drip. Newborn ICU")],
 ["1,500 to 1,800 g", s("Hospital. Kangaroo care, feeding by weeks")],
 ["Over 1,800 g", d("Sucks well and is well?"), b([["Both true", ok("Home, see every week")], ["Not both", s("Hospital")]])]])])),
top("transport", "", calc("neotransport", "Checklist: transport")),
top("breast"), top("neoskills"),
top("cough", chart("Cough or hard breathing, 2 months to 5 years", [e("Emergency signs? SpO₂?"), a, d("What do you hear?"), a, b([
 ["Wheeze", s("Salbutamol up to 3 times. Asthma or bronchiolitis?")],
 ["Stridor when calm", e("Admit. Do not upset the child")],
 ["Neither", d("Severe sign?"), b([["One or more", e("Severe pneumonia: oxygen, injections")], ["None, but fast breathing or indrawing", s("Pneumonia: amoxicillin 5 days")], ["None, normal rate", ok("Cold: home")]])],
 ["14 days or more", s("TB, asthma, whooping cough, foreign body")]])])),
top("pneumonia", "", drugs(["amoxicillin", "amoxicillin"], ["ampicillin", "ampicillin"], ["gentamicin", "gentamicin"], ["ceftriaxone", "ceftriaxone"]) + calc("imncipneumonia", "Calculator: how severe?")),
top("effusion"),
top("asthma", "", drugs(["salbutamol", "salbutamol"], ["ipratropium", "ipratropium"], ["prednisolone", "prednisolone"], ["magnesium_sulfate", "magnesium sulphate"]) + calc("asthmachild", "Calculator: asthma attack")),
top("bronchiolitis", "", calc("bronchsev", "Calculator: how severe?")),
top("stridor", "", drugs(["dexamethasone", "dexamethasone"], ["adrenaline_neb", "nebulised adrenaline"]) + calc("westley", "Calculator: croup score")),
top("chroniccough"),
top("diarrhoea", chart("Watery diarrhoea", [d("Severely malnourished?"), a, b([
 ["Malnourished", s("ReSoMal by mouth. See malnutrition")],
 ["Not malnourished", d("Two signs of which row?"), b([
   ["Sleepy, sunken eyes, cannot drink, very slow pinch", e("Plan C: 30 + 70 mL/kg by drip. No vein: tube 20 mL/kg an hour")],
   ["Restless, sunken eyes, thirsty, slow pinch", s("Plan B: ORS in the hospital")],
   ["Fewer signs", ok("Plan A: home, ORS, food")]])]]), a, s("Everyone: zinc, breast milk, danger signs")]), drugs(["ors", "ORS"], ["zinc", "zinc"]) + calc("dehyd", "Calculator: dehydration")),
top("dysentery", "", drugs(["ciprofloxacin", "ciprofloxacin"], ["ceftriaxone", "ceftriaxone"])),
top("persistent"),
top("fever", chart("Child with fever", [e("Emergency sign? Treat"), a, s("Malaria area or travel: test"), a, d("What else?"), a, b([
 ["Stiff neck, seizure, very sleepy", e("Meningitis: ceftriaxone")], ["Purple spots", e("Meningococcus or dengue: hospital now")],
 ["Black scab", s("Scrub typhus: doxycycline")], ["A sore place", s("Ear, chest, joint, skin, urine")],
 ["Very ill, no place", e("Sepsis: culture and antibiotic")], ["Over 7 days", s("Typhoid, TB, abscess, heart valve, cancer")]])])),
top("malaria", "", drugs(["artesunate", "artesunate"], ["artemether_lumefantrine", "artemether-lumefantrine"], ["quinine", "quinine"], ["primaquine", "primaquine"]) + `<p>Full page: <a href="#/bt/malaria">Bhutan malaria guideline</a>.</p>`),
top("meningitis", chart("Meningitis suspected", [s("Airway, glucose, blood culture"), a, d("Pressure in the head, shock, or platelets under 50,000?"), a, b([
 ["Any of these", e("No tap now")], ["None of these", s("Spinal tap at once")]]), a, e("Dexamethasone, then ceftriaxone. Within 1 hour, tap or no tap"), a, s("Malaria test. Watch pupils. Hearing test after 1 month")]), drugs(["dexamethasone", "dexamethasone"], ["ceftriaxone", "ceftriaxone"], ["mannitol", "mannitol"])),
top("dengue", "", `<p>Full page: <a href="#/bt/dengue">Bhutan dengue guideline</a>.</p>`),
top("uti", "", drugs(["cotrimoxazole", "co-trimoxazole"], ["nitrofurantoin", "nitrofurantoin"])),
top("childsepsis"), top("typhoid", "", drugs(["cefixime", "cefixime"], ["azithromycin", "azithromycin"])),
top("scrub", "", drugs(["doxycycline", "doxycycline"], ["azithromycin", "azithromycin"])),
top("sam", chart("Thin child or swollen feet", [d("Arm under 115 mm, under −3 Z, or both feet swollen?"), a, b([
 ["None", s("Not severe. Feeding advice, follow-up")],
 ["Any one", d("Appetite good and no complication?"), b([["Both true", ok("Home programme, amoxicillin 5 days")], ["Not both", e("Ward: glucose, warmth, water by mouth, antibiotic, F-75"), a, s("Hungry again, swelling less"), a, ok("F-100, iron, play, home")]])]])]), drugs(["vitamin_a", "vitamin A"], ["f75", "F-75"])),
top("samcare", "", calc("samplan", "Calculator: malnutrition plan")),
top("samfeed", "", calc("wtgaincalc", "Calculator: weight gain")),
top("anaemia", "", calc("hbcutoff", "Calculator: anaemia limits")),
top("transfusion"), top("poison", "", drugs(["activated_charcoal", "activated charcoal"], ["atropine", "atropine"])),
top("snake", "", `<p>Full page: <a href="#/bt/snake">Bhutan snakebite guideline</a>.</p>` + drugs(["asv", "antivenom"])),
top("development"), top("fluids"), top("skills"),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `
<p>Read in the original: seven WHO guidelines (2011 to 2025). AHA, AAP, NICE, GINA and Surviving Sepsis were read as summaries.</p>
${box("amber", "The differences that matter most", L(["<b>Choking child</b>: 5 back blows before belly thrusts (AHA 2025).", "<b>Shock with fever</b>: fluid slowly, 30 to 60 minutes (WHO).", "<b>Newborn gentamicin</b>: WHO 5 mg/kg in week 1, then 7.5 mg/kg. The Bhutan table has no number.", "<b>Pneumonia</b>: WHO amoxicillin 40 mg/kg twice a day, Bhutan 25 mg/kg.", "<b>Artesunate</b> under 20 kg: 3 mg/kg.", "<b>Seizure</b>: treat after 5 minutes, not 30.", "<b>Small babies</b>: skin to skin at once and all day (WHO)."]))}
<!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Which three things make shock?", "Cold hands, refill over 3 seconds, weak and fast pulse. All three.")}
${qa("Student", "What does 3 TPR MOB stand for?", "Tiny, temperature, trauma; pallor, poison, pain; respiratory distress, restless, referral; malnutrition, oedema, burns.")}
${qa("Student", "Fast breathing: which numbers?", "60 under 2 months, 50 from 2 to 12 months, 40 from 1 to 5 years.")}
${qa("Student", "Why no blood pressure for shock?", "It falls late, small cuffs are often missing, and a normal pressure does not exclude shock.")}
${qa("Student", "First four needs of a newborn?", "Warmth, breathing, protection from infection, milk.")}
${qa("Student", "Why is iron forbidden at the start of malnutrition treatment?", "It can feed infection and harm the weak body. Start after 2 days on F-100.")}
${qa("Student", "Trembling or seizure in a newborn?", "Hold the limb. Trembling stops. A seizure goes on, often with eye or breathing changes.")}
${qa("Intern", "Press-to-breath ratio by age?", "Newborn 3:1. Over 1 month 15:2 with two rescuers, 30:2 alone.")}
${qa("Intern", "Diazepam for a 10-day-old who convulses?", "No. Glucose, phenobarbital 15 to 20 mg/kg. Diazepam only for tetanus.")}
${qa("Intern", "Phenytoin in 5% glucose?", "Never. It falls out as crystals. Use saline.")}
${qa("Intern", "Term baby, first breaths with the bag: how much oxygen?", "Room air, 21%. Under 35 weeks 21 to 30%. 100% only with chest presses.")}
${qa("Intern", "No meconium after 24 hours. Think of?", "Hirschsprung, meconium ileus or plug, closed anus. Look at the anus.")}
${qa("Intern", "Green vomit on day 5. Next step?", "Twisted bowel until shown otherwise. Nothing by mouth, tube, drip, antibiotics, surgeon now.")}
${qa("Intern", "Mother has hepatitis B, baby 1,700 g. Vaccine?", "At birth in spite of the weight, with immunoglobulin.")}
${qa("Intern", "SpO₂ 91% in air, pneumonia, no distress. Oxygen?", "Not by the 90% rule. In shock, coma or seizure: yes, aim over 94%.")}
${qa("Intern", "Metronidazole for bloody stool?", "No. Shigella first: ciprofloxacin 15 mg/kg twice a day for 3 days.")}
${qa("Intern", "Severe malnutrition, dry but awake. Drip?", "No. ReSoMal by mouth or tube, 5 mL/kg every 30 minutes for 2 hours.")}
${qa("Doctor", "10 months, fever, cold hands, refill 4 seconds, weak fast pulse, normal pressure, no diarrhoea. How fast is the fluid?", "Slowly. The book gives 60 minutes for fever illness, WHO 30 to 60. Listen to the lungs, feel the liver. Antibiotic in the first hour.")}
${qa("Doctor", "Bilirubin 26 mg/dL on day 3, well term baby. The quick table says exchange at 30. Wait?", "No. The hour chart says about 24. Strong light, drip, phone and send now.")}
${qa("Doctor", "Gentamicin for a 3-day-old with sepsis?", "The table has no dose. Other pages: 4 mg/kg once a day; WHO 2024: 5 mg/kg in week 1. Follow the hospital’s dose; ask the pharmacist.")}
${qa("Doctor", "Severe asphyxia at 39 weeks, 2 hours old. What must not wait?", "The phone call. Cooling helps only if it starts within 6 hours in a full newborn unit. Prevent fever, check glucose, treat seizures.")}
${qa("Doctor", "Two doses of diazepam have failed. A third?", "No. Phenobarbital or phenytoin, WHO also valproate. Airway ready. Look for low glucose, meningitis, malaria.")}
${qa("Doctor", "Pneumonia not better at 48 hours?", "Listen for wheeze, X-ray for fluid or air. Change to ceftriaxone, with gentamicin in the flowchart. Staphylococcus: cloxacillin. Think of TB.")}
${qa("Doctor", "Hb 3.5 in severe malnutrition. How much blood?", "10 mL/kg over 4 to 6 hours with furosemide 1 mg/kg at the start. Watch pulse and breathing.")}
${qa("Case", "Wangmo, 4 months, 5 kg: fever, vomiting, watery stool, hands cold, refill over 3 seconds, weak fast pulse, not malnourished.", O(["Emergency: shock.", "Oxygen, warmth, vein or bone needle, blood tests, glucose.", "She has lost fluid: 20 mL/kg = 100 mL Ringer’s lactate quickly. Look again, repeat if needed.", "Better: 70 mL/kg = 350 mL over 5 hours, ORS as soon as she drinks.", "Fever and fast breathing at 4 months: look for sepsis and pneumonia, culture, antibiotic."]))}
${qa("Case", "Tashi, 12 months, 5 kg, severely wasted: diarrhoea, very sleepy, cold, refill over 3 seconds, weak fast pulse.", O(["Shock with severe malnutrition, sleepy: a drip is allowed.", "10% glucose 5 mL/kg = 25 mL. Oxygen, warmth.", "15 mL/kg = 75 mL over 1 hour, half saline with 5% glucose.", "Look every 5 to 10 minutes. Breathing +5 and pulse +15: stop.", "Better: 75 mL once more, then ORS by tube, F-75. Not better: septic shock, blood.", "Antibiotics at once."]))}
${qa("Case", "Dorjee, 2 years, 12 kg, hot and convulsing now.", O(["Side, nothing in the mouth, oxygen.", "Glucose.", "Diazepam 0.25 mg/kg IV = 3 mg = 0.6 mL, or rectal 0.5 mg/kg = 6 mg = 1.2 mL (the table says 1.25 mL). The text sets a limit of 5 mg under 5 years: staying at 1 mL is the careful choice.", "Again once after 10 minutes. Then phenobarbital 180 to 240 mg over 20 minutes.", "Sponge. Paracetamol by mouth only when awake.", "Cause: febrile seizure, meningitis or malaria?"]))}
${qa("Case", "Born at home at 33 weeks, 1,600 g, 1 hour old, 35 °C.", O(["Preterm, low weight, moderate hypothermia.", "Skin to skin in a room of 25 °C or more. Glucose now.", "Does not suck: tube with mother’s milk, 60 mL/kg on day 1 (over 1,500 g) = 96 mL a day, 8 mL every 2 hours.", "Express milk at once and 8 times a day. To the breast before each feed.", "Day 3: 100 mL/kg of birth weight = 160 mL a day by cup and spoon, about 13 mL every 2 hours.", "Vitamin K, BCG at 2 kg, vitamin D from week 2, iron from week 4.", "Home when the breast works, weight rises for 3 days and warm."]))}
${qa("Case", "The same baby on day 28 weighs 1,850 g; day 10 it was 1,800 g. Good?", O(["No. 50 g in 18 days. Expected about 15 to 20 g/kg each day, near 30 g a day.", "Watch a feed. How much milk? Cold? Signs of sepsis or anaemia?", "Admit, tube or cup after the breast, kangaroo care, daily weight.", "Start iron now."]))}
${qa("Case", "7 days old, 2,250 g, 36 °C, 80 breaths, indrawing, grunting, cannot feed.", O(["Newborn sepsis with pneumonia.", "Oxygen, warmth, glucose, drip, no milk now.", "Blood culture, then ampicillin + gentamicin (cloxacillin if skin or navel pus).", "Chest X-ray, think of a spinal tap.", "Not better in 2 to 3 days or tiring: refer."]))}
${qa("Case", "35 weeks, day 6: pus from the navel, sleepy, vomits, one seizure, refill 5 seconds, swollen quiet belly.", O(["Septic shock from the navel, perhaps meningitis and necrotising enterocolitis.", "Oxygen, glucose, 10 mL/kg fluid, look again.", "Phenobarbital if it convulses again.", "Culture, cloxacillin + gentamicin now, meningitis dose until excluded. Spinal tap when stable.", "Nothing by mouth, tube, belly X-ray.", "Refer after stabilising."]))}
${qa("Case", "3 kg baby on day 5 begins milk, 5 mL every 3 hours. Drip?", O(["Day 5: 140 mL/kg = 420 mL a day.", "Milk 5 × 8 = 40 mL.", "Drip 380 mL a day, about 16 mL an hour.", "20 mL saline + 79 mL 10% glucose + 1 mL potassium chloride in each 100 mL.", "More milk, less drip. Stop the drip at two thirds by mouth."]))}` },
refs("imnci", ["whoetat16", "whosbi24", "wholbw22", "whonsz11", "whopd24", "whowast23", "whomen25", "whomal26", "whoarbo25", "ssckid26", "aha25b", "aapnrp25", "aapjau22", "aapphoto24", "nicebronch", "aapbronch", "gina"])
]});
})();
