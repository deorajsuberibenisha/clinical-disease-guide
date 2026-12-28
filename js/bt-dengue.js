/* Bhutan guidelines: National Guideline for Clinical Management of Dengue in Bhutan, version 1, 2020. Our own summary; pages are PDF pages (the original has no page numbers) */
(function () {
const topics = [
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
];
const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/dengue.pdf", 0);
const pcm = dr("paracetamol", "Paracetamol");
CDG_BT.chapter({
g: "dengue", title: "Dengue: Bhutan national guideline 2020", pdf: PDF, topics,
subtitle: "The whole guideline, checked against WHO 2025 and the WHO handbook, with every flowchart, fluid tables, calculators and questions",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["dengue-adult", "dengue-child"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">No drug kills the dengue virus. <b>The right fluid, at the right hour, saves lives.</b> With good care fewer than 1 in 100 die.</p>
<div class="glance">
<div><h4>Think of it</h4><p>Fever, pain behind the eyes, body ache, rash, after a stay in an endemic area.</p></div>
<div><h4>Test</h4><p>NS1 to day 5, IgM from day 5. Blood count every day.</p></div>
<div><h4>Danger time</h4><p><b>When the fever falls</b>, day 3 to 7.</p></div>
<div><h4>Fever</h4><p>${pcm} only. No NSAID, no aspirin, no IM injection.</p></div>
<div><h4>Warning sign</h4><p>Admit. Drip 5–7 mL/kg/hour, then step down.</p></div>
<div><h4>Shock</h4><p>Pressure low: <b>20 mL/kg in 30 minutes</b>.</p></div>
<div><h4>Haematocrit falls, no better</h4><p>Bleeding. Blood.</p></div>
<div><h4>48 hours</h4><p>Stop the drip. Then the lungs flood.</p></div>
<div><h4>Report</h4><p>Suspected and confirmed cases, at once.</p></div>
</div>
${chart("Dengue: who goes where?", [d("Stay in an endemic area within 14 days, fever, and 2 of: nausea or no appetite, rash, aches, warning sign, low white cells, tourniquet test positive?"), a, s("Suspected dengue. Report. Blood count"), a, d("Shock, severe bleeding, failing organ, or breathless from fluid?"), a, b([["Any of these", e("Group C: treat now, refer")], ["None", d("Warning sign?"), b([["Warning sign", e("Group B2: admit, drip, watch every hour")], ["No warning sign", d("Special patient?"), b([["Special", s("Group B1: admit, fluids by mouth")], ["Not special", ok("Group A: home, seen every day")]])]])]])])}
<p>From the original flowchart, ${P(15)}. The chart says to see Group A again in 24–48 hours; the text says every day. <b>Use every day.</b></p>` },
{ id: "calc", title: "Calculators", html: `<h3>Which group?</h3><div class="calc" data-calc="denguegroup"></div><h3>Fluid by weight</h3><div class="calc" data-calc="denguefluid"></div><p>A calculator never replaces looking at the patient after each step.</p>` },
{ id: "bhutan", title: "Dengue in Bhutan", html: `
<p>${P(2)}, ${P(7)}</p>${tbl(["Year", "Cases", "Deaths"], [["2004, first outbreak", "2651", "–"], ["2006, Phuentsholing", "Fewer", "2"], ["2019", "5480 in 19 of 20 districts; 77% in Phuentsholing", "6, two of them pregnant"]])}
${L(["Types 1, 2 and 3 have been found; type 1 is the commonest.", "One attack protects for life against that type only. A second attack with another type can be worse.", "Two mosquitoes carry it. <b>Aedes aegypti</b> lives in and near houses. <b>Aedes albopictus</b> lives in villages and at the edge of towns.", "The mosquito flies only about 100 metres: the source is close to the patient.", "A mother can pass it to her baby."])}
<h3>Places at risk</h3>${tbl(["Risk", "Places"], [["Had an outbreak", "Phuentsholing and Pasakha, Samtse, Gomtu, Dagapela, Gelephu, Samdrup Jongkhar, Doksum"], ["Mosquito found, no outbreak by 2020", "Lhamoizingkha; Punatsangchhu valley from Taksha to Punakha; Gyelposhing, Lingmethang and Thridangbi"], ["Possible, no data", "Jomotsangkha, Dewathang, Samdrupcholing, Samrang; lower Phuentsholing hills; rest of Sarpang; Arekha, Gedu, Chhukha; Sunkosh; Tingtibi to Pangbang; lower Trongsa; Autsho and Tangmachu; Trashigang, Rangjung, Pam"]])}` },
{ top: "recognise", pre: chart("Where is the patient in the illness?", [d("Which day of fever?"), a, b([["Day 1–3, hot", s("Fever phase. Drink, paracetamol, baseline haematocrit")], ["Day 3–7, fever falls", e("Critical phase, 24–48 hours. Check signs, haematocrit, urine")], ["After it, hungry, itchy rash", ok("Recovery. Stop the drip. Watch the lungs")]]), a, e("Some patients leak while the fever is still high")]), post: `<h3>What makes it severe?</h3><p>${P(10)}</p>${tbl(["Group", "Signs"], [["Leak", "Shock, or fluid in the chest or belly with trouble breathing"], ["Bleeding", "Severe, in the judgement of the doctor"], ["Organs", "AST or ALT 1000 or more, clouded mind, heart or another organ"]])}
<p>The liver, brain or heart can fail <b>without</b> leak or shock.</p>
<h3>Who counts as a case?</h3>${tbl(["Name", "Meaning"], [["Suspected", "Stay in an endemic area within 14 days, fever and 2 signs"], ["Confirmed", "Suspected, and NS1 or IgM positive"], ["Probable", "Signs fit, only IgG positive: treat as dengue, repeat IgM after 5–7 days"], ["Proved by IgG", "IgG newly positive, or up 4 times in samples more than 2 weeks apart"]])}
<h3>Not only dengue</h3><p>Forest or waterfall: leptospirosis, scrub typhus, malaria. Recent unsafe sex or injected drugs: early HIV.</p>` },
{ top: "tests", post: `<h3>What to look for in the blood count</h3>${O(["White cells fall first, often under 5000.", "Then platelets fall, under 150,000.", "Then haematocrit rises: <b>plasma is leaking</b>.", "In severe bleeding white cells can rise and haematocrit can fall."])}
<h3>Has haematocrit risen by 20%?</h3><p>(Now − baseline) ÷ baseline × 100. Baseline 40, now 48: 8 ÷ 40 = <b>20%</b>.</p>` },
{ top: "groups", post: `<h3>Examine every patient for</h3>${L(["Mind: clear, restless or drowsy", "Hands, pulse, capillary refill, pressure lying and standing", "Fast or deep breathing, fluid in the chest", "Tender belly, big liver, fluid", "Rash, spots, bleeding"])}
<h3>How often to check</h3><p>${P(28, 31)}</p>${tbl(["State", "Signs", "Haematocrit, platelets, white cells"], [["Fever phase", "Every 3–6 hours", "Once a day"], ["Warning signs", "Every 2 hours by the chart; every hour in the flowchart", "Every 6 hours by the chart; every 8 in the text"], ["Compensated shock", "Every 1–2 hours", "Every 2 hours"], ["Low-pressure shock", "Every 15 minutes", "Every 2 hours"]])}<p>Where the original gives two times, use the shorter one.</p>` },
{ top: "warning-fluids", pre: chart("Warning signs, no shock", [s("Weigh. Haematocrit. Drip of saline or Ringer’s lactate"), a, s("5–7 mL/kg/hour for 1–2 hours"), a, s("3–5 mL/kg/hour for 2–4 hours"), a, s("2–3 mL/kg/hour for 2–4 hours. Haematocrit again"), a, b([["Same or barely up", ok("Stay at 2–3 for 2–4 hours more")], ["Rising fast, or signs worse", e("5–10 mL/kg/hour for 1–2 hours, look again")], ["Cold hands, narrow pulse pressure", e("Shock steps")]]), a, ok("Most can stop at 24–48 hours")]), post: `<h3>Example</h3><p>Woman of 50 kg. First hours 5–7 mL/kg: <b>250–350 mL an hour</b>. Then 150–250, then 100–150. Urine wanted: 0.5 × 50 = 25 mL an hour or more.</p>
<h3>Special patient who cannot drink</h3><p>Drip at the maintenance rate. For 50 kg: 40 + 20 + 30 = <b>90 mL an hour</b>.</p>
<h3>Ideal weight for a heavy adult</h3>${tbl(["Height cm", "Man kg", "Woman kg"], [["150", "50", "45.5"], ["160", "57", "52"], ["170", "66", "61.5"], ["180", "75", "70"]])}` },
{ top: "shock", pre: chart("Compensated shock: pressure normal, hands cold", [e("Haematocrit, blood group, cross-match"), a, s("Adult 5–10, child 10–20 mL/kg over 1 hour"), a, d("Warm hands, better pulse, urine?"), a, b([["Better", s("Adult: 5–7 for 1–2 h, 3–5 for 2–4 h, 2–3 for 2–4 h"), s("Child: 10 for 1–2 h, 7 for 2 h, 5 for 4 h, then 3"), ok("Stop at 48 hours")], ["Not better", d("Haematocrit?"), b([["High or rising", s("Second bolus 10–20 mL/kg over 1 hour. Better: 7–10 for 1–2 h, then step down")], ["Falling, bleeding seen", e("Blood now")], ["Falling, no bleeding seen", e("Colloid 10–20 mL/kg over 1 hour. Hidden bleeding? Blood")]])]])]) + chart("Low-pressure shock, all ages", [e("Call for help. Haematocrit, blood group, cross-match, glucose"), a, e("20 mL/kg over 30 minutes"), a, d("Better?"), a, b([["Better", s("10 mL/kg/hour for 1 hour"), s("Step down as above"), ok("Stop at 48 hours")], ["Not better", d("Haematocrit?"), b([["High or rising", s("Second bolus 10 mL/kg over 30–60 minutes. Better: 7–10 for 1–2 h")], ["Falling, bleeding seen", e("Blood now")], ["Falling, no bleeding seen", e("Colloid 10–20 mL/kg over 1 hour. Think of blood")]])]]), a, e("After each step, look again. Refer to a hospital with blood")]), post: `<p>Rates are mL/kg/hour. From Figures 5, 6 and 7, ${P(20, 21)}.</p>
<h3>What is low pressure in an adult?</h3><p>Systolic under 90, mean under 70, or a fall of more than 40 mmHg (${P(32)}). Children: see the table under babies and children.</p>
<h3>Profound shock</h3><p>Organs fail: clotting, lungs, liver, kidneys, heart, brain, or massive bleeding. Intensive care.</p>
<h3>Not better after two boluses? Think of</h3>${L(["Hidden bleeding: gut, womb", "Low glucose, low calcium, acidosis", "A weak heart", "Another infection"])}
<h3>Example</h3><p>Boy of 20 kg, pressure 70/55, cold hands. 20 × 20 = <b>400 mL in 30 minutes</b>. Better: 200 mL an hour for 1 hour, then step down.</p>` },
{ top: "stop-discharge", pre: chart("Breathless on day 6: too much or too little fluid?", [d("Pulse, hands, haematocrit?"), a, b([["Warm hands, good pulse, haematocrit falling, urine good", e("Overload. Stop the drip. Sit up, oxygen, furosemide by a senior")], ["Cold hands, weak pulse, haematocrit high", e("Still leaking. Shock steps")], ["Cold hands, haematocrit falling", e("Bleeding. Blood")]])]) + `<p>This chart is our addition, built from the recovery and shock rules.</p>`, post: `<p>Fresh frozen plasma, cryoprecipitate or whole blood: for bleeding with bad clotting, on the doctor’s advice (${P(22)}).</p>` },
{ top: "other-illness" },
{ top: "children", post: `<h3>Why babies are different</h3>${L(["They need more water for each kilogram", "They have less reserve inside the cells", "Their small vessels leak more easily"])}<p>In children this book calls white cells of 2000 or less, and platelets under 100,000, low (${P(32)}).</p>` },
{ top: "pregnancy", pre: chart("Pregnant with dengue", [s("Admit, any month. Baseline haematocrit. Physician and obstetrician"), a, d("Critical phase?"), a, b([["Critical phase", d("Labour, or the mother’s life in danger?"), b([["Either one", e("Deliver. Blood ready. Platelets if under 50,000. Oxytocin IV, no IM")], ["Neither", s("Wait. No induction, no planned caesarean")]])], ["Not critical", s("Watch. Plan the birth after recovery")]]), a, ok("Watch the newborn closely")]), post: `<h3>What dengue can do in pregnancy</h3>${L(["Miscarriage, early birth, small baby", "Pre-eclampsia and caesarean are more common", "Severe bleeding at birth", "Dengue in the newborn"])}` },
{ top: "prevent" },
{ id: "patient", title: "What to tell the patient at home", html: `${L(["Rest. Drink ORS, juice, soup, rice water. Count the cups. Pale urine at least every 6 hours is good.", "Paracetamol only. No ibuprofen, diclofenac, aspirin or injection.", "Come every day for a blood test, also when the fever has gone.", "Sleep under a net by day too, so mosquitoes cannot take it to your family.", "Empty all standing water at home today."])}${box("red", "Come back at once, day or night", L(["Belly pain, or vomiting again and again", "Bleeding from nose or gums, black stool, heavy period", "Very sleepy, restless or confused", "Cold hands and feet, fainting on standing", "No urine for 6 hours", "Trouble breathing"]))}` },
{ id: "compare", title: "Bhutan compared with WHO", html: `<p>Compared with the WHO guideline on arboviral diseases (2025) and the WHO dengue handbook (2012), on which the Bhutan book was built.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
<h3>Basics</h3>
${qa("Student", "Name the three phases.", "Fever, critical, recovery.")}
${qa("Student", "When does the critical phase begin?", "Around day 3 to 7, usually as the fever falls. It lasts 24–48 hours.")}
${qa("Student", "Name five warning signs.", "Belly pain, vomiting that goes on, fluid, mucosal bleeding, drowsy or restless. Also postural drop, big liver, haematocrit up with platelets down fast.")}
${qa("Student", "Fever day 2. NS1 or IgM?", "NS1. IgM comes at about day 5.")}
${qa("Student", "Which changes first: white cells, platelets or haematocrit?", "White cells, then platelets, then haematocrit.")}
${qa("Student", "Why no diclofenac injection?", "NSAIDs promote bleeding and an IM needle can cause a haematoma.")}
${qa("Student", "Are platelets given for a count of 25,000 without bleeding?", "No.")}
<h3>Ward</h3>
${qa("Intern", "Baseline haematocrit 38, now 47. How much did it rise?", "9 ÷ 38 = 24%. A clear leak.")}
${qa("Intern", "BP 110/92, cold hands, pulse 124. Shock?", "Yes, compensated. Pulse pressure is 18.")}
${qa("Intern", "He weighs 60 kg. First fluid?", "5–10 mL/kg = 300–600 mL over 1 hour.")}
${qa("Intern", "Pressure 78/60 in a 50 kg woman. First fluid?", "20 mL/kg = 1000 mL over 30 minutes. Then look and repeat haematocrit.")}
${qa("Doctor", "After the bolus haematocrit goes from 50 to 36 and she is worse. Why?", "She is bleeding. Give blood; look for gut or womb bleeding.")}
${qa("Doctor", "Haematocrit goes from 50 to 40 and she is warm, pulse 88, urine good. Why?", "Leak has stopped or fluid is enough. Reduce the drip.")}
${qa("Doctor", "A child of 15 kg at 6 mL/kg/hour. What rate?", "90 mL an hour. The table in the original prints 60: that is wrong.")}
${qa("Doctor", "Obese man, 110 kg, 170 cm. Which weight?", "Ideal weight, 66 kg.")}
${qa("Doctor", "How much packed cells?", "5 mL/kg. Whole blood 10 mL/kg.")}
${qa("Intern", "When may she go home?", "No fever for 48 hours, eating, urine good, breathing well, platelets rising, haematocrit steady without a drip.")}
<h3>Special patients</h3>
${qa("Doctor", "Baby with haematocrit 40, usual 30. Worried?", "Yes. That is a rise of a third.")}
${qa("Doctor", "Pregnant, 38 weeks, critical phase, planned caesarean tomorrow. What now?", "Postpone until recovery, unless labour starts or her life is in danger.")}
${qa("Doctor", "Oxytocin after birth: IM 10 units?", "No IM in dengue. 5 units slowly IV, then an infusion.")}
${qa("Doctor", "Patient with a stent 2 months ago, on aspirin and clopidogrel. Stop both?", "Not by yourself. The guideline says stop for a few days, but a new stent can block. Call the cardiologist.")}
${qa("Doctor", "Kidney failure patient, day 8, breathless. What is most likely?", "Fluid overload, the main killer in this group. Stop fluids, call for dialysis.")}
<h3>Public health</h3>
${qa("Student", "How many cases make an outbreak?", "5 or more confirmed in a cluster within 7 days. Where there is no dengue, one.")}
${qa("Student", "Why scrub a drum and not only empty it?", "The eggs stick to the sides.")}
<h3>Cases</h3>
${qa("Case", "Shopkeeper of 28 in Phuentsholing. Fever for 4 days, better today. Now belly pain, vomited 4 times. BP 112/80, warm hands. Haematocrit 46, was 41. Platelets 88,000. What do you do?", O(["The fever is gone, so this is the danger time. Warning signs: belly pain and vomiting. Group B2.", "Admit. Report.", "Drip 5–7 mL/kg/hour for 1–2 hours, then step down.", "Signs every hour or two, haematocrit every 6 hours, urine chart.", "No platelets: he is not bleeding."]))}
${qa("Case", "Girl of 8, 26 kg, day 5: restless, cold, pulse hard to feel, BP 74/60, haematocrit 49. What do you do?", O(["Low-pressure shock: under 90 is low at her age.", "20 mL/kg = 520 mL over 30 minutes. Oxygen, glucose, cross-match.", "Better: 10 mL/kg/hour for 1 hour, then the child steps 10, 7, 5, 3.", "Not better: haematocrit decides. High: second bolus 10 mL/kg. Falling: blood.", "Call the higher hospital now, not later."]))}` },
refs("dengue", ["whoarbo25", "whoden12", "msddengue"])
]});
})();
