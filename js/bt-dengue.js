/* Bhutan guidelines: National Guideline for Clinical Management of Dengue in Bhutan, version 1, 2020. Our own summary; pages are PDF pages (the original has no page numbers) */
CDG_BT.add("dengue", [
{ id: "recognise", pg: "8–11", pdf: 8, t: "Recognise dengue: phases and warning signs",
  one: ["Dengue has three phases: fever, critical, recovery. **The danger starts when the fever falls**, usually day 3 to 7. Look for warning signs every day, and notify every suspected case."],
  b: [
    ["tb", "The three phases", ["", "When", "What you see", "What goes wrong"], [
      ["Fever", "2 to 7 days", "Sudden high fever, flushed face, headache, eye pain, body and joint pain, vomiting, small bleeds", "Dehydration, low sodium, low glucose; fits in young children"],
      ["Critical", "Day 3 to 7; lasts 24 to 48 hours", "Temperature falls, white cells then platelets fall, **haematocrit rises**", "Plasma leak, shock, bleeding, organ damage, acidosis, low calcium, low glucose"],
      ["Recovery", "Next 48 to 72 hours", "Appetite returns, urine increases, itchy red rash with pale islands", "**Fluid overload** and lung oedema if the drip runs on; low potassium"]]],
    ["red", "Warning signs", ["Abdominal pain or tenderness", "Vomiting that does not stop", "Fluid in the chest or abdomen", "Bleeding from the gums, nose or other mucosa", "Drowsy or restless", "Blood pressure falls on standing", "Liver more than 2 cm enlarged", "Haematocrit up by over 20% with platelets falling fast to about 100,000"]],
    ["s", "Where in Bhutan", ["Known outbreaks: Phuentsholing and Pasakha, Samtse, Gomtu, Dagapela, Gelephu, Samdrup Jongkhar, Doksum", "The mosquito is also found in warm valleys with no outbreak so far, such as the Punatsangchhu valley", "Bites come mainly in daytime, most at dawn and dusk. It takes 4 to 10 days to become ill"]],
    ["s", "Report", ["Notify **suspected and confirmed** cases at once, to NEWARS and the Vector-borne Disease Control Programme", "Outbreak: 5 or more confirmed cases in one cluster within 7 days. In a place without dengue, **one** confirmed case is enough"]]],
  cmp: [
    ["Grouping", "With or without warning signs, and severe", "WHO 2025 calls it severe when the patient **needs admission**, from warning signs or complications", "Both lead to the same act: a warning sign means admit", "same", ["whoarbo25"]],
    ["Who gets very ill", "Warning signs herald the critical phase", "**Not every** patient with severe dengue has warning signs first", "Review daily and repeat the blood count even in a patient who looks well", "adds", ["whoarbo25"]]],
  rel: [["dengue-adult", "Dengue, adults"], ["dengue-child", "Dengue, children"]] },

{ id: "tests", pg: "11–14", pdf: 11, t: "Tests: which one, on which day",
  one: ["**NS1 up to day 5, IgM from day 5.** Do not wait for the result before you treat. The **blood count, repeated daily**, tells you more about danger than the dengue test."],
  b: [
    ["tb", "Which test on which day", ["Test", "Positive from", "Until"], [
      ["NS1 antigen", "Within 24 hours of the first symptoms", "Day 5"],
      ["IgM", "Day 5 of fever", "2 to 3 months"],
      ["IgG", "Day 7. In a second infection it is stronger and comes **before** IgM", "For life, for that type"]]],
    ["tb", "Reading the rapid test", ["NS1", "IgM", "IgG", "Meaning"], [
      ["+", "−", "−", "Acute dengue"], ["+", "+", "−", "Acute dengue"], ["−", "+", "+", "Acute dengue"], ["+", "+", "+", "Acute dengue"],
      ["−", "−", "+", "No dengue signs: past infection. **With dengue signs: treat as probable dengue** and test again after 5 to 7 days"]]],
    ["do", "What to do", [
      "Blood count at the first visit. Keep the early haematocrit as the patient’s **own baseline**.",
      "Repeat the blood count daily until the critical phase is over.",
      "Add liver and kidney tests, electrolytes, calcium, albumin and glucose.",
      "Look for other causes: malaria film, scrub typhus, typhoid, chikungunya, Zika.",
      "Chest X-ray or ultrasound for fluid if you suspect a leak.",
      "Send positive samples to RCDC (Annexure 8), with the day the fever began."]],
    ["s", "Other signs at the bedside", ["**Standing test:** lie 5 minutes, then stand 3 minutes. A fall of 20 mmHg systolic or 10 mmHg diastolic means early shock", "**Tourniquet test:** cuff midway between the two pressures for 5 minutes. Ten or more spots in one square inch is positive. It can be negative in deep shock"]],
    ["tb", "Usual haematocrit, if you have no baseline", ["Age", "Haematocrit (%)"], [["1 month", "44"], ["2 months", "35"], ["6 months to 2 years", "36"], ["2 to 6 years", "37"], ["6 to 12 years", "40"], ["12 to 18 years", "41 to 43"]]]],
  cmp: [["Second sign beside the count", "Haematocrit, pulse, blood pressure", "WHO 2025 strongly recommends **capillary refill time** and **lactate** to guide drip fluid", "Press the finger at every check. Measure lactate if your hospital can", "adds", ["whoarbo25"]]],
  rel: [["dengue-adult", "Dengue, adults"], ["dengue-child", "Dengue, children"]] },

{ id: "groups", pg: "12–17", pdf: 13, t: "Who goes home, who is admitted, who is an emergency",
  one: ["**Group A** goes home with daily review. **Group B** is admitted: any warning sign, or a special patient. **Group C** is shock, bad bleeding or organ failure: treat at once and refer."],
  b: [
    ["tb", "The three groups", ["Group", "Who", "Where"], [
      ["A", "No warning sign, drinks well, passes urine at least every 6 hours, no other illness, normal blood count", "Home, seen daily"],
      ["B1", "Special patient (list below), no warning sign", "Admit; fluids by mouth first"],
      ["B2", "Any warning sign", "Admit; drip fluids"],
      ["C", "Shock, breathing trouble from fluid, severe bleeding, organ failure", "Emergency. Hospital with blood transfusion"]]],
    ["s", "Special patients (B1)", ["Children, pregnant women, over 65 years", "Heart, lung or kidney disease, diabetes, high blood pressure, bleeding disorder", "On aspirin, clopidogrel, warfarin, heparin, or drugs that lower immunity", "Heavy alcohol use", "Dengue in the past", "Living alone, far from a hospital, or in hard conditions"]],
    ["do", "Group A: what to tell the patient", ["Rest and drink plenty: ORS and other fluids.", "**Paracetamol** for fever.", "**No aspirin, ibuprofen or diclofenac. No injections into the muscle.**", "Come back every day for review and a blood count, until the critical phase is over.", "Return at once for any warning sign.", "Use a net or repellent, so that mosquitoes do not carry it to others."]],
    ["dose", "Fever", [["Paracetamol by mouth", [["Adult", "at most 4 g in 24 hours (Bhutan)"], ["WHO limit", "at most **3 g** a day in an adult"], ["Child (WHO)", "10 mg/kg a dose, not more than 3 to 4 times in 24 hours"]]]]]],
  cmp: [
    ["Paracetamol limit, adult", "4 g in 24 hours", "WHO handbook 2012: **3 g** a day", "Use 3 g. Dengue often injures the liver", "diff", ["whoden12"]],
    ["NSAIDs", "Do not give", "WHO 2025: strong advice against, however mild", "No change", "same", ["whoarbo25"]],
    ["Drinking plan at home", "Drink enough", "WHO 2025: a **measured** plan. Give a cup, count each cup, and check the record daily", "Write the number of cups on the patient’s slip", "adds", ["whoarbo25"]],
    ["Steroids", "Not mentioned", "WHO 2025 suggests **against** steroids, mild or severe", "Do not give them for dengue", "adds", ["whoarbo25"]]],
  flag: ["The guideline gives no paracetamol dose by weight for children. The child dose here is from the WHO handbook."],
  rel: [["dengue-adult", "Dengue, adults"], ["dengue-child", "Dengue, children"]] },

{ id: "warning-fluids", pg: "16–19", pdf: 16, t: "Drip fluids with warning signs (no shock)",
  one: ["Take a haematocrit first. Give saline or Ringer’s lactate at **5 to 7 mL/kg/hour, then step down**. Give the least that keeps good perfusion and urine of about **0.5 mL/kg/hour**. Most need it for only 24 to 48 hours."],
  b: [
    ["tb", "The step-down", ["Step", "Rate", "For"], [["1", "5 to 7 mL/kg/hour", "1 to 2 hours"], ["2", "3 to 5 mL/kg/hour", "2 to 4 hours"], ["3", "2 to 3 mL/kg/hour", "2 to 4 hours, then review"]]],
    ["do", "Then check the patient and the haematocrit", ["Haematocrit the same or barely up: stay at 2 to 3 mL/kg/hour for 2 to 4 more hours.", "Vital signs worse, or haematocrit rising fast: go up to **5 to 10 mL/kg/hour** for 1 to 2 hours, then check again.", "Shock: use the shock steps."]],
    ["s", "Watch", ["Pulse, pressure, breathing, temperature: every 1 to 4 hours", "Urine: every 6 hours", "Haematocrit: before and after fluid, then every 8 hours", "Glucose, kidney, liver and clotting tests as needed", "One chart of everything in and out"]],
    ["tb", "Rate in mL an hour, by weight (corrected)", ["Weight", "3 mL/kg/h", "6 mL/kg/h", "10 mL/kg/h", "20 mL/kg/h"], [
      ["10 kg", "30", "60", "100", "200"], ["15 kg", "45", "**90**", "150", "300"], ["20 kg", "60", "**120**", "200", "400"], ["25 kg", "75", "**150**", "250", "500"], ["30 kg", "90", "**180**", "300", "600"], ["35 kg", "105", "**210**", "350", "700"], ["40 kg", "120", "**240**", "400", "800"], ["45 kg", "135", "**270**", "450", "900"], ["50 kg", "150", "**300**", "500", "1000"], ["55 kg", "165", "**330**", "550", "1100"], ["60 kg", "180", "360", "600", "1200"]]],
    ["s", "How to use the table", ["Move one column at a time, up or down. Never jump from 6 to 20: it overloads the patient", "Heavy patient: use the **ideal** weight. Man: 50 kg + 0.91 × (height in cm − 152.4). Woman: 45.5 kg + 0.91 × (height in cm − 152.4)", "Normal maintenance an hour: 4 mL/kg for the first 10 kg, 2 mL/kg for the next 10 kg, 1 mL/kg for each kg after"]]],
  cmp: [
    ["The rates", "5–7, then 3–5, then 2–3 mL/kg/hour", "The same steps in the WHO handbook 2012", "No change", "same", ["whoden12"]],
    ["Which fluid", "Saline or Ringer’s lactate", "WHO 2025: crystalloid, not colloid", "No change", "same", ["whoarbo25"]]],
  flag: ["**Error in Table 5 of the original.** In the 6 mL/kg/hour column, every weight from 15 to 55 kg is too low, mostly by one row. Example: 15 kg is printed as 60 mL an hour; 6 × 15 is 90. The numbers in bold above are our correction."],
  rel: [["dengue-adult", "Dengue, adults"], ["dengue-child", "Dengue, children"]] },

{ id: "shock", pg: "17–21", pdf: 20, t: "Dengue shock: step by step",
  one: ["Pressure still normal but cold hands and a narrow pulse pressure: this **is** shock. Pressure low: **20 mL/kg over 30 minutes**. After every bolus look at the patient and the haematocrit. **Haematocrit falling without improvement means bleeding.**"],
  b: [
    ["tb", "Which shock?", ["", "Compensated", "Low pressure"], [
      ["Mind", "Clear", "Restless or drowsy"], ["Capillary refill", "Over 2 seconds", "Very slow, mottled skin"], ["Hands and feet", "Cool", "Cold, clammy"], ["Pulse", "Fast, weak", "Very fast, faint or absent"], ["Pressure", "Systolic normal, **pulse pressure 20 mmHg or less**", "Low"], ["Urine", "Falling", "Little or none"], ["Check vital signs", "Every 1 to 2 hours", "Every 15 to 30 minutes"]]],
    ["red", "Before you start", ["Take a haematocrit", "Blood group and cross-match for **every** patient in shock", "Call for transfer to a hospital with blood"]],
    ["tb", "First bolus (saline or Ringer’s lactate)", ["Patient", "Give"], [
      ["Compensated, adult", "**5 to 10 mL/kg** over 1 hour"], ["Compensated, infant or child", "**10 to 20 mL/kg** over 1 hour"], ["Low pressure, any age", "**20 mL/kg** over 30 minutes"]]],
    ["tb", "Better? Step down (mL/kg/hour)", ["Step", "Adult", "Child"], [
      ["First (after low pressure)", "10 for 1 hour", "10 for 1 hour"],
      ["Next", "5 to 7 for 1 to 2 hours", "10 for 1 to 2 hours, then 7 for 2 hours"],
      ["Then", "3 to 5 for 2 to 4 hours", "5 for 4 hours"],
      ["Last", "2 to 3 for 2 to 4 hours", "3, until you stop"],
      ["Stop", "At 48 hours", "At 48 hours"]]],
    ["do", "Not better? Look at the haematocrit", [
      "**Still high or rising:** plasma is leaking. Second bolus, crystalloid or colloid: 10 to 20 mL/kg over 1 hour. In low-pressure shock the chart gives 10 mL/kg over 30 to 60 minutes. Better: 7 to 10 mL/kg/hour for 1 to 2 hours, then the step-down.",
      "**Falling, with bleeding you can see:** urgent blood.",
      "**Falling, no bleeding seen:** colloid 10 to 20 mL/kg over 1 hour, and think hard about hidden bleeding and blood.",
      "Check again after every step. More boluses may be needed for 24 to 48 hours."]],
    ["dose", "Blood products", [["Packed red cells", [["Dose", "5 mL/kg"]]], ["Whole blood", [["Dose", "10 mL/kg"]]], ["Fresh frozen plasma", [["Dose", "15 mL/kg, for bleeding with abnormal clotting"]]], ["Platelets", [["Dose", "1 unit for each 10 kg"]]]]],
    ["ref", "Refer", ["All of Group C, to a hospital with blood transfusion", "Speak to the specialist first, start treatment before leaving, and send the fluid chart with the patient"]]],
  cmp: [
    ["First bolus, low pressure", "20 mL/kg over 30 minutes", "WHO handbook: 20 mL/kg over **15 to 30** minutes", "No pulse or pressure you can feel: run it as fast as you can", "same", ["whoden12"]],
    ["Child stepping down", "Low-pressure chart uses the adult steps for all ages", "WHO gives children slower steps: 10, 7.5, 5, then 3 mL/kg/hour", "Use the child steps in the table above", "diff", ["whoden12"]],
    ["Colloid", "Preferred if boluses of crystalloid were already given", "WHO 2025: crystalloid **rather than** colloid", "Crystalloid first. Keep colloid for shock that does not respond", "diff", ["whoarbo25"]],
    ["When unsure about more fluid", "Clinical signs and haematocrit", "WHO 2025: raise the legs and see if the circulation improves; follow capillary refill and lactate", "Useful before a third bolus", "adds", ["whoarbo25"]],
    ["Steroids and immunoglobulin", "Not mentioned", "WHO 2025 suggests against both", "Do not give", "adds", ["whoarbo25"]]],
  flag: ["The legend of the charts marks both the up and the down arrow as “increase”. The down arrow means a **falling** haematocrit; WHO’s own chart, from which this was taken, confirms it.", "Text says to check vital signs every 30 minutes in low-pressure shock; the chart in Annexure 4 says every 15 minutes. Use 15."],
  rel: [["dengue-adult", "Dengue, adults"], ["dengue-child", "Dengue, children"]] },

{ id: "stop-discharge", pg: "21–22", pdf: 21, t: "Stopping fluids, platelets, going home, referral",
  one: ["**Stop the drip by 48 hours.** Leaked fluid comes back and floods the lungs. Platelets are for bleeding, not for a number. Home after 48 hours without fever and with platelets rising."],
  b: [
    ["s", "Reduce or stop the drip when any of these appears", ["Steady pressure, pulse and warm hands", "Haematocrit falls while the pulse is good", "No fever for 24 to 48 hours without medicine", "Abdominal pain settles", "Urine improves"]],
    ["s", "Platelets", ["Give for **bleeding**, or before emergency surgery", "Without bleeding, may be considered under 10,000"]],
    ["do", "Home only when all are true", ["No fever for 48 hours.", "Eating, passing urine, breathing easily, circulation steady.", "Platelets rising.", "Haematocrit steady without a drip."]],
    ["ref", "Refer", ["From a PHC: any warning sign, or any special patient", "From a district hospital: no blood products, or failure of more than one organ", "Speak to the specialist, and write clear fluid orders for the journey"]]],
  cmp: [
    ["Platelets without bleeding", "May be considered under 10,000", "WHO 2025 suggests **against** them under 50,000 with no active bleeding", "Do not transfuse for the number alone", "diff", ["whoarbo25"]],
    ["Going home", "48 hours without fever, platelets rising, haematocrit steady", "The same list", "No change", "same", ["whoden12"]]],
  rel: [["dengue-adult", "Dengue, adults"], ["dengue-child", "Dengue, children"]] },

{ id: "other-illness", pg: "22–23", pdf: 22, t: "Dengue with liver, heart, kidney disease or diabetes",
  one: ["These patients die from **too much fluid** as well as from shock. Admit early, take baseline tests on day 1, and give the smallest volume that keeps the circulation."],
  b: [
    ["tb", "What changes", ["Illness", "Do this"], [
      ["Liver disease", "Liver tests and prothrombin time at the start. Low albumin means more leak. Very high enzymes with gut bleeding: expect encephalopathy and start liver failure care early"],
      ["Heart disease", "Watch closely, with echo if you can, above all in the critical phase. Adjust fluid in small steps. Aspirin, clopidogrel or warfarin: stopping for a few days is advised"],
      ["Kidney disease", "Baseline kidney tests, electrolytes, acid–base and daily urine. **Overload in recovery is the main cause of death.** Call the nephrologist early; plan dialysis if urine is low"],
      ["Diabetes", "Change tablets to **insulin**. Keep glucose under 150 to 200 mg/dL. Watch for ketoacidosis"]]]],
  cmp: [],
  flag: ["Stopping aspirin or clopidogrel soon after a stent or a heart attack can block the stent. The guideline does not mention this: speak to a cardiologist before you stop them."],
  rel: [["dengue-adult", "Dengue, adults"]] },

{ id: "children", pg: "23–24, 32", pdf: 23, t: "Babies and children with dengue",
  one: ["Severe dengue is less common in infants, but **more of them die**. Admit every newborn with suspected dengue. Give fluid with great care: babies go into shock and into overload faster."],
  b: [
    ["s", "Newborn", ["The mother had fever or dengue in pregnancy: think of dengue in the baby", "It can look like septic shock", "Admit, watch closely, support"]],
    ["tb", "Infant", ["", "No warning signs", "Warning signs"], [
      ["Fluid", "ORS, breast milk, usual feeds", "Saline or Ringer’s lactate **5 to 7 mL/kg/hour** for 1 to 2 hours, then by response"],
      ["For how long", "Until well", "24 to 48 hours"], ["Fever", "Paracetamol, tepid sponging", "The same"]]],
    ["s", "Traps in infants", ["Normal haematocrit is low. **A rise from 30 to 40% is a bigger leak than 42 to 50%** in an older child", "Give blood only for severe bleeding"]],
    ["tb", "Normal signs and low pressure, by age", ["Age", "Weight", "Pulse", "Breaths", "Systolic is low under"], [
      ["1 month", "4 kg", "110–180", "40–60", "70"], ["6 months", "8 kg", "110–170", "25–40", "70"], ["1 year", "10 kg", "110–170", "22–30", "72"], ["2 years", "12 kg", "90–150", "22–30", "74"], ["3 years", "14 kg", "75–135", "22–30", "78"], ["4 years", "16 kg", "75–135", "22–24", "80"], ["5 years", "18 kg", "65–135", "20–24", "82"], ["6 years", "20 kg", "60–130", "20–24", "86"], ["8 years", "26 kg", "60–130", "18–24", "90"], ["10 years", "32 kg", "60–110", "16–22", "90"], ["12 years", "42 kg", "60–110", "16–22", "90"], ["14 years", "50 kg", "60–110", "14–22", "90"]]]],
  cmp: [["Infant fluids", "5 to 7 mL/kg/hour with warning signs", "The same in the WHO handbook", "No change", "same", ["whoden12"]]],
  rel: [["dengue-child", "Dengue, children"]] },

{ id: "pregnancy", pg: "24–25", pdf: 24, t: "Dengue in pregnancy and at birth",
  one: ["Admit **every** pregnant woman with dengue. Fluids are the same as in others. **Avoid delivery in the critical phase** if you can. If birth cannot wait, have blood and platelets ready."],
  b: [
    ["red", "Why it is easy to miss", ["Vomiting of early pregnancy looks like a warning sign", "A fast pulse and lower pressure are normal in pregnancy, and can hide or mimic shock", "Haematocrit is lower after the second trimester: get a baseline in the first 2 to 3 days of fever", "Fluid in the abdomen is hard to find behind the uterus"]],
    ["do", "Care", ["Admit to the obstetric ward. See her daily, with the physician.", "Stop aspirin given to prevent pre-eclampsia.", "Vital signs every 1 to 4 hours, urine every 4 to 6 hours, haematocrit every 6 to 12 hours; glucose, kidney, liver and clotting tests.", "No induction and no planned caesarean in the critical phase.", "In the critical phase deliver only for the mother’s life, or if labour starts by itself. The guideline advises **against** delivery for the baby’s sake alone in this phase.", "Observe the newborn closely if the mother had dengue just before or at birth."]],
    ["dose", "Medicines at birth", [
      ["Nifedipine, to delay preterm labour in the critical phase", [["First", "20 mg by mouth"], ["Again", "20 mg after 30 minutes if contractions go on **and pressure is not low**"], ["Then", "20 mg every 8 hours"]]],
      ["Oxytocin, after birth", [["First", "5 IU **slowly into a vein**, never into the muscle"], ["Then", "10 IU an hour as an infusion"]]],
      ["Misoprostol, instead of the infusion", [["Dose", "800 micrograms into the rectum"]]],
      ["Platelets", [["In labour", "if under 50,000, given during or at delivery"]]]]]],
  cmp: [
    ["Delaying labour", "Nifedipine, with doses", "WHO handbook: may be considered, but **evidence is lacking**", "Nifedipine lowers pressure. Do not give it to a woman who is leaking and close to shock", "diff", ["whoden12"]],
    ["Platelets", "Under 50,000 in labour", "WHO handbook: only for an obstetric reason; give at delivery, not long before, because they last only hours", "Time them with the birth", "same", ["whoden12"]],
    ["Fluid", "As outside pregnancy", "The same, but she tolerates **less** overload, and chasing a “normal” pulse and pressure causes it", "Judge by warmth, capillary refill and urine", "adds", ["whoden12"]]],
  rel: [["dengue-adult", "Dengue, adults"]] },

{ id: "prevent", pg: "25–26", pdf: 25, t: "Prevention: mosquitoes and homes",
  one: ["Empty, scrub, cover. The mosquito breeds in clean water in and around the house. **Once a week** is enough to break the cycle."],
  b: [
    ["tb", "What to do at home", ["Place", "Action"], [["Drums, buckets, bathroom tanks", "Empty weekly and **scrub the sides**: the eggs stick"], ["Roof tank", "Tight lid"], ["Flower pots and vases", "No standing water; change weekly"], ["Fridge tray", "Empty and scrub weekly"], ["Gutters", "Clean in the rains"], ["Tyres, scrap, bottles", "Cover or remove before the monsoon"], ["Fallen betel nut leaves", "Cut up for manure"], ["Tree holes, bamboo stumps near houses", "Fill with sand or gravel"]]],
    ["s", "Protect people", ["Treated net by **day and night**", "Long sleeves at dawn and dusk; repellent on bare skin", "Patients with dengue must use a net or repellent, to protect others"]],
    ["s", "Spraying", ["Indoor spraying in the season, fogging in an outbreak, larvicide"]]],
  cmp: [["Patient under a net", "Net or repellent for every patient", "The same advice", "No change", "same", ["msddengue"]]],
  rel: [["dengue-adult", "Dengue, adults"]] }
]);
