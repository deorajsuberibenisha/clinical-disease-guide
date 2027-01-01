/* Mediastinitis — acute and fibrosing; adults and children */
registerPage({
id: "mediastinitis",
title: "Mediastinitis",
subtitle: "Infection in the middle of the chest: secure the airway, scan neck and chest, drain early",
age: "All ages", specs: ["surg", "emerg", "ent", "medicine", "resp", "dental", "cardio", "paeds", "picu"],
keywords: ["mediastinitis", "descending necrotising mediastinitis", "descending necrotizing mediastinitis", "DNM", "deep sternal wound infection", "sternotomy infection", "Ludwig angina chest pain", "oesophageal rupture infection", "fibrosing mediastinitis", "sclerosing mediastinitis", "mediastinal abscess", "danger space"],
related: ["deep-neck-infection","oesophageal-perforation","pneumomediastinum","sepsis-adult","sepsis-child","peritonsillar-abscess","lemierre-syndrome","button-battery-ingestion","fish-bone-throat","histoplasmosis-talaromycosis","tb-adult","superior-vena-cava-syndrome","pulmonary-hypertension"],
updated: "1 Jan 2027", review: "Jan 2028", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Pus or dead tissue spreads around the heart, windpipe and gullet. It comes down from a bad tooth or throat, leaks from a torn gullet, or follows heart surgery. Antibiotics alone rarely cure the spreading adult form. The patient needs a safe airway, a scan and drainage the same day.</p>
<div class="glance">
<div><h4>Think of it</h4><p>Toothache, throat or neck infection, then chest pain, breathlessness, crackling skin or sepsis. Early signs can be mild.${r(2)}</p></div>
<div><h4>Airway first</h4><p>Swelling can close it suddenly, even on the way to CT. Sit up. Call anaesthesia, ENT and surgery together.${r(5)}</p></div>
<div><h4>Key test</h4><p>CT of neck and chest with IV contrast. Add swallowed contrast if the gullet may be torn.${r(3)}</p></div>
<div><h4>First hour</h4><p>Oxygen, lactate, two blood cultures, broad antibiotic, fluids.${r(12)}</p></div>
<div><h4>Drain</h4><p>As soon as possible, no later than 6–12 hours after diagnosis.${r(12)} Over 24 hours meant a longer stay in one series.${r(4)}</p></div>
<div><h4>Go back</h4><p>More than a third need another operation.${r(1)}</p></div>
<div><h4>Deaths</h4><p>About 14% in recent adult reports of the descending form; more when it goes below the split of the windpipe.${r(1)}</p></div>
<div><h4>Slow form</h4><p>Scar tissue after TB or histoplasmosis squeezes veins, lung vessels and airways over months or years.${r(3, 9)}</p></div>
</div>
${box("bt", "Bhutan note", `<p>No section on mediastinitis was found in the Standard Treatment Guidelines 2024 or the National Antibiotic Guideline 2018.${r(18)} In the 2025 medicines list ceftriaxone 1 g and vancomycin go only to the national and regional referral hospitals. Ceftriaxone 250 mg vials reach district hospitals and health centres, so 2 g is 8 vials. Metronidazole injection reaches district hospitals; health centres have the 400 mg tablet. Meropenem, clindamycin and piperacillin–tazobactam were not found in it, though the 2025 sepsis guide names some of them.${r(12, 18)} Chest surgery is a national referral matter. Phone JDWNRH as soon as you suspect this, before the CT if CT is not near. Local practice may differ.</p>`)}
` },

{ id: "overview", title: "What it is, who gets it, and why it matters", html: `
${tbl(["Type", "Where it starts", "Who"], [
["Descending necrotising", "Tooth (about 40%), throat or tonsil (about 40%), other neck source" + r(1), "Adults with diabetes, bad teeth, alcohol or drug use, weak immunity, steroids; also healthy people"],
["Torn gullet", "Scope, hard vomiting, bone, battery, corrosive, cancer", "See <a href=\"#/d/oesophageal-perforation\">torn gullet</a>"],
["After heart surgery", "Breastbone wound; median about 7 days after surgery in one study" + r(3) + ", sometimes much later", "About 0.5–3% of operations; more with diabetes, obesity, kidney or lung disease, smoking and long operations" + r(6)],
["Other", "Airway tear, chest wall, lung, bone or lymph node infection, anthrax", "Rare"],
["Fibrosing (slow)", "Scar reaction to histoplasmosis, TB, other fungi, sarcoidosis, IgG4 disease, radiation, or no cause found" + r(3), "Adults; weeks to years"]])}
<ul><li>In one review, 3% of deep neck infections went down into the chest.${r(5)}</li>
<li>It is rare in children, and the death rate seems lower: under 10% in reports.${r(7)}</li>
<li>No Bhutan rate was found.</li></ul>
` },

{ id: "patho", title: "Pathophysiology and natural history", html: `
<p>Layers of tissue in the neck form open corridors into the chest. Gravity and the pull of each breath draw infection down. The fat there has a poor blood supply, so dead tissue forms fast.</p>
${F.chart("From tooth to chest", [
F.s("Tooth, tonsil or throat infection"), F.a,
F.s("Deep neck space fills"), F.a,
F.b([["In front of the windpipe", F.d("Upper and front chest")], ["Beside the big vessels", F.d("Middle chest")], ["Behind the throat (danger space)", F.e("Back of the chest, down to the diaphragm")]]), F.a,
F.e("Pus in the pleura or heart sac, sepsis, airway loss, bleeding")])}
<h3>Germs</h3>
<ul><li><b>From mouth and throat:</b> mixed streptococci, Staphylococcus aureus and germs that live without air.${r(2)}</li>
<li><b>From the gullet:</b> mouth germs, gut germs and sometimes Candida.${r(3)}</li>
<li><b>After heart surgery:</b> Staphylococcus aureus and skin staphylococci; gut germs in late cases; fungi rarely.${r(6)}</li></ul>
<h3>Course</h3>
<p>Without drainage, the descending form killed 85% in 1938.${r(2)} It can go from sore throat to shock in a few days.</p>
` },

{ id: "conflicts", title: "Where guidelines disagree", html: `
<p>No trial compares operations or antibiotic lengths for the descending form. Most advice comes from case series.</p>
${tbl(["Question", "Different views", "What this page does, and why"], [
["Neck cut alone, or chest too?", "Infection above the windpipe split: many drain through the neck" + r(2) + ". Others want chest drainage for all", "Neck for high disease. Add chest access when it goes lower, or when the patient is not better"],
["Keyhole or open chest surgery", "Japan, 141 patients: 90-day deaths 4.8% keyhole, 8.6% open; not a proven difference" + r(1), "Surgeon's choice. Full drainage matters more than the route"],
["Tracheostomy for all?", "Some do it at the first operation. Others fear spreading neck pus to the wound" + r(2), "Case by case: swelling, long ventilation, hard airway"],
["Repeat CT", "Planned at 48–72 hours, or only if worse" + r(2), "Plan it at 48–72 hours if CT is there. Scan at once if worse"],
["Antifungal at the start", "Not routine for the descending form" + r(2) + ". Low limit for it in a torn gullet" + r(3), "Same. Discuss with the referral team"],
["Surgery in children", "Four children got better without chest surgery" + r(7) + ". Older reports favour drainage", "Same urgent referral. A children's surgical team may watch a stable child with a small collection"],
["Scar form: steroids, antifungals, rituximab", "No approved treatment. Steroids help mainly IgG4 disease. Rituximab stopped growth in one small study" + r(3), "Centre decision. Treat active TB. Do not give blind long steroids"]])}
` },

{ id: "presentation", title: "Clinical presentation", html: `
${tbl(["Stage", "What you may find"], [
["Early", "Sore throat, tooth or neck pain, pain on swallowing, tiredness, fever. These are more common than chest signs" + r(2)],
["Spreading", "Chest or back pain, breathlessness, stiff neck, voice change, jaw will not open, red skin moving over the collar bones, crackles under the skin"],
["Late", "Shock, confusion, pus in the pleura, heart sac fluid, kidney failure"],
["After heart surgery", "Fever, more wound pain, red or leaking wound, a click or movement of the breastbone, slow recovery"],
["Torn gullet", "Pain after vomiting, scope or a bone; fever; crackles; left chest fluid"],
["Scar form", "Breathless on effort, cough, blood in sputum, swollen face and arms, trouble swallowing, hoarse voice, leg swelling"]])}
<p>Lack of fever does not rule it out, above all in people with weak immunity (practical advice, no source).</p>
${box("red", "Suspect it when", `<p>a mouth, throat or neck infection comes with chest pain, breathlessness, crackles, redness below the collar bone, or sepsis; or when a drained neck abscess does not get better.</p>`)}
<h3>Airway check</h3>
<p>Noisy breathing, drooling, sitting forward, muffled voice, swollen tongue floor, or cannot lie flat: the airway is in danger now. Oxygen level can stay normal until the last minutes.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Points towards it", "Quick check"], [
["Deep neck infection only", "No chest signs", "CT must include the chest. See <a href=\"#/d/deep-neck-infection\">deep neck infection</a>"],
["Pneumonia or empyema", "Cough, one-sided signs", "X-ray, ultrasound, CT if the neck is swollen"],
["Simple air in the chest", "Well, no fever, no fluid", "See <a href=\"#/d/pneumomediastinum\">pneumomediastinum</a>"],
["Aortic tear or heart attack", "Sudden tearing or pressing pain", "ECG, CT"],
["Pericarditis", "Better sitting forward", "ECG, heart ultrasound"],
["Infected clot in the neck vein", "Sore throat, rigors, lung spots", "See <a href=\"#/d/lemierre-syndrome\">Lemierre syndrome</a>"],
["Normal change after heart surgery", "Fluid and air can be normal for up to 21 days" + r(3), "Compare scans; sample if the patient is ill"],
["For the scar form: cancer, lymphoma, TB nodes, clot in lung vessels", "Mass, weight loss, night sweats", "CT with contrast, biopsy. See <a href=\"#/d/mediastinal-mass\">chest mass</a>"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When", "What to know"], [
["Airway check", "Before anything else", "No flat scan with an unsafe airway"],
["CT neck and chest with IV contrast", "At once when suspected", "Fluid, gas, lost fat lines, thick tissue, clot in neck veins, pleural or heart sac fluid" + r(2)],
["Swallowed water-soluble contrast", "Possible torn gullet", "Shows the leak"],
["Chest X-ray", "While waiting", "Wide middle, air streaks, fluid. Can be normal"],
["Blood cultures, two sets; lactate; gas", "First hour, before antibiotic if no delay" + r(12), "Lactate guides resuscitation"],
["Blood count, CRP, kidney, liver, sugar, clotting, group", "First hour", "Find diabetes; prepare for surgery"],
["Pus and tissue: Gram stain and culture, with and without air; fungus; TB test", "At drainage", "Change the antibiotic to fit"],
["Ultrasound", "Bedside", "Pleural and heart sac fluid"],
["MRI", "Contrast not possible, or child, if stable" + r(2), "Slow; airway must be safe"]])}
<h3>How the descending form is defined</h3>
<p>Four points: severe mouth, throat or neck infection; typical scan; dead infected tissue seen at operation; and a link between the two.${r(1, 2)} Do not wait for all four before acting.</p>
<h3>Scar form</h3>
<p>CT with contrast shows calcified or soft tissue around vessels and airways. Add heart ultrasound for lung pressure, TB tests, Histoplasma tests if available, and IgG4. IgG4 can be normal.${r(3)} Biopsy if cancer is possible; the tissue can bleed.</p>
` },

{ id: "staging", title: "Severity and when to refer", html: `
${tbl(["Type on CT", "Where", "Share of 225 patients in Japan" + r(1), "Usual drainage"], [
["I", "Above the split of the windpipe", "44%", "Through the neck"],
["IIA", "Below, front only", "9%", "Neck and chest"],
["IIB", "Below, front and back", "28%", "Neck and chest"],
["IIC", "Below, back only", "19%", "Neck and chest from the back"]])}
<p>Disease below the split raised the odds of death by 90 days about 4.6 times. Older age also raised the risk.${r(1)} In another group of 181, risk was higher with age 55 or over, type IIB, septic shock and a high CRP.${r(1)}</p>
<div class="calc" data-calc="mediastinitiscalc"></div>
${tbl(["Place", "Can do"], [
["Primary health centre", "Sit up, oxygen, IV line, culture if possible, first ceftriaxone dose, metronidazole if there, fluids for shock. Leave within 1–2 hours" + r(12)],
["District hospital", "Airway team on standby, lactate, CT only if near and safe, drain pleural pus, open a neck abscess that is closing the airway, send"],
["Referral hospital (JDWNRH)", "CT, ENT, dental and general surgery, intensive care, chest drainage or transfer abroad if needed"]])}
<p>Every suspected acute case is a same-day referral. Travel with a person who can manage an airway, suction, a tube size smaller than usual, and a front-of-neck kit. See <a href="#/d/safe-transfer">safe transfer</a>.</p>
` },

{ id: "manage", title: "Management", html: `
${tbl(["Time", "Step"], [
["0–10 minutes", "Sit up. Oxygen. Airway judgement. Call anaesthesia, ENT, surgery. Two IV lines"],
["10–60 minutes", "Cultures, lactate, antibiotic, fluid. Nothing by mouth. Sugar control"],
["1–3 hours", "Safe airway, then CT of neck and chest. Vasopressor if pressure stays low"],
["As early as possible, within 6–12 hours", "Drain the source" + r(12) + ". Dying tissue with worsening organs: at once"],
["Day 2–3", "Review cultures. CT again. Re-open if not better"],
["Later", "Feeding tube, physiotherapy, tooth care, diabetes care"]])}
<h3>A. Airway plan</h3>
<ol><li>Keep the patient upright and calm. Give no sedative. Do not put a spatula in the mouth of a child who drools.</li>
<li>Plan A: most senior person, in theatre, with the neck marked. Awake tube through a flexible scope if available. Plan B: tracheostomy under local anaesthetic. Plan C: emergency cut through the front of the neck.</li>
<li>Blind nose or mouth tubes can injure the swollen airway, and a blade can burst an abscess.${r(5)}</li>
<li>Early planned intubation is better than a late rescue.${r(2)}</li>
<li>After surgery, leave the tube until swelling falls and there is a leak around the cuff.</li></ol>
<h3>B. Sepsis steps in adults</h3>
<ul><li>Ringer's lactate 300–500 mL over 15–30 minutes. Repeat after a fresh look, up to 30 mL/kg in 3 hours.${r(12)}</li>
<li>Noradrenaline if mean pressure stays under 65 mmHg. Start at 0.1 micrograms/kg/min by a good arm vein or central line, and watch the vein.${r(12)} 4 mg in 50 mL is 80 micrograms/mL. A 60 kg adult at 0.1 needs 6 micrograms a minute, which is 4.5 mL an hour.</li>
<li>Full steps: <a href="#/d/sepsis-adult">adult sepsis</a> and <a href="#/d/sepsis-child">child sepsis</a>. In children with shock give 10–20 mL/kg boluses and check after each. Where there is no intensive care, give boluses only if the pressure is low, as on the child sepsis page.</li></ul>
<h3>C. Drainage</h3>
${tbl(["Source", "Operation", "Also do"], [
["Tooth or throat", "Wide neck opening on both sides if needed, finger down to the upper chest, large drains, washouts. Add chest drainage if below the split" + r(2), "Remove the bad tooth or drain the tonsil. Chest drain for pleural pus"],
["Torn gullet", "Repair, stent, or wide drainage by time and health", "Nothing by mouth, acid blocker, tube feeding, antifungal if severe"],
["After heart surgery", "Open, take samples, remove dead bone and wire, vacuum dressing, later muscle or omentum flap" + r(6), "Sugar control; heart team"],
["Battery or bone", "Remove at once by scope", "See <a href=\"#/d/button-battery-ingestion\">button battery</a>"]])}
<p>In one German series of 22 patients, 82% had a tracheostomy and 82% went back to theatre. Median intensive care stay was 21 days. Surgery after 24 hours went with a stay of 62 days against 28.${r(4)}</p>
<p>In an Ethiopian hospital without keyhole surgery, a tube placed through the lower neck with washing cleaned the chest. The man still died, from anaemia and shock with little blood to give.${r(8)} Save blood early and check haemoglobin daily.</p>
<h3>D. How long to give antibiotics</h3>
${tbl(["Type", "Length", "Basis"], [
["Descending", "At least 10–14 days after good drainage, as for <a href=\"#/d/deep-neck-infection\">deep neck infection</a>; often longer", "No trial. Stop when drained, no fever for 72 hours or more, CRP falling, scan clear. One child needed 28 days" + r(7)],
["Torn gullet", "At least 7 days, then by repeat swallow study" + r(3), "Review"],
["After heart surgery", "4–6 weeks; more than 6 weeks gave no extra gain" + r(6), "Cohort studies"]])}
<h3>E. Scar form</h3>
<ul><li>Refer to a chest centre with CT and heart ultrasound.</li>
<li>Treat proven active TB with the <a href="#/d/tb-adult">usual regimen</a>. It treats the germ, but has not been shown to melt the scar.</li>
<li>Stents can open a squeezed large vein, lung vessel or airway. They ease symptoms, may block again, and do not cure.${r(3)}</li>
<li>Treat heart failure and low oxygen. High altitude may worsen breathlessness (practical advice).</li></ul>
${box("amber", "Avoid", `<p>sending a patient with noisy breathing flat into the scanner; waiting for the fever to settle on tablets; scanning the neck without the chest; one small cut and no second look.</p>`)}
` },

{ id: "drugs", title: "Medicines and doses", html: `
<p>Give the first dose within the hour. Ask about allergy. Doses below are for normal kidneys.</p>
${tbl(["Medicine", "Adult", "Child", "Highest, strength and speed"], [
[dr("ceftriaxone"), "2 g IV once a day" + r(12), "1 month and over, under 50 kg: 50–100 mg/kg once a day" + r(14) + ". In sepsis use 80–100 mg/kg. 20 kg: 1.6–2 g", "Adult 2 g here (label limit 4 g a day" + r(17) + "); child 4 g a day; over 2 g only in severe sepsis. In 100 mL saline, or 5 mL/kg under 20 kg, over 30 minutes" + r(14) + ". Never with calcium or Ringer's in the same line; flush well. Not in newborns on calcium"],
["<b>with</b> " + dr("metronidazole"), "500 mg IV every 8 hours" + r(13, 14), "2 months and over: 7.5 mg/kg every 8 hours" + r(13) + ". 20 kg: 150 mg", "500 mg a dose, 1.5 g a day. 5 mg/mL bag over 30 minutes" + r(14) + ". MSF uses 10 mg/kg a dose with the same daily limit" + r(14)],
["<b>or</b> " + dr("piptazo") + " alone", "4.5 g IV, then 4.5 g every 8 hours" + r(12), "2–9 months: 90 mg/kg; over 9 months up to 40 kg: 112.5 mg/kg; every 8 hours" + r(15, 21) + ". 20 kg: 2.25 g", "4.5 g a dose, 13.5 g a day here. First dose over 30 minutes" + r(15) + "; later doses over 4 hours in adults" + r(12) + ". Not found in the 2025 list"],
["<b>or</b> " + dr("meropenem") + " if resistant germs are likely", "2 g, then 1 g every 8 hours" + r(12), "3 months and over: 20 mg/kg every 8 hours" + r(16, 22) + ". 20 kg: 400 mg. Over 50 kg: 1 g", "Adult 2 g first dose, then 3 g a day. Child 1 g a dose, 3 g a day. First dose over 15–30 minutes" + r(16) + "; later over 3 hours in adults" + r(12) + ". Lowers valproate levels. Not found in the 2025 list"],
["<b>Add</b> " + dr("vancomycin") + " after heart surgery, or if MRSA is likely", "25–30 mg/kg once, then 15 mg/kg every 12 hours" + r(12) + ". 60 kg: 1.5–1.8 g, then 900 mg", "15 mg/kg every 8 hours, up to 2 g a day" + r(13) + ". 20 kg: 300 mg. The child sepsis page gives it every 6 hours for suspected MRSA: a referral team decision, by levels", "No stronger than 5 mg/mL. No faster than 10 mg a minute, and at least 60 minutes" + r(19) + ". 1.5 g: 300 mL over 2.5 hours. The Bhutan guide gives the first dose over 2 hours" + r(12) + "; the slower label speed is used here. Limits here: 3 g first dose, 1.5 g later doses. Check kidney and blood level. Older adults: 500 mg every 12 hours or 1 g a day after the first dose" + r(13) + "; ask the referral team"],
["<b>Add</b> clindamycin if tissue is dying fast or toxin shock", "900 mg every 8 hours" + r(12, 14), "1 month and over: 10–13 mg/kg every 8 hours" + r(14) + ". 20 kg: 200–260 mg", "900 mg a dose, 2.7 g a day. In 100 mL (under 20 kg: 5 mL/kg) over 30 minutes, never undiluted" + r(14) + "; no faster than 30 mg a minute" + r(20) + ". Not found in the 2025 list"],
[dr("cloxacillin") + " when Staphylococcus aureus is proven sensitive", "2 g every 6 hours" + r(13, 14), "1 month and over: 25–50 mg/kg every 6 hours" + r(14) + ". 20 kg: 0.5–1 g", "2 g a dose, 8 g a day. In 100 mL over 60 minutes" + r(14)]])}
<p>For fast-dying soft tissue the Bhutan sepsis guide joins three medicines: piperacillin–tazobactam or meropenem, with vancomycin and clindamycin.${r(12)} Ask for this at the referral hospital.</p>
<h3>Serious penicillin allergy</h3>
<p>Ask what happened. For past anaphylaxis, phone the infection or intensive care team at once. One option is vancomycin with metronidazole and ${dr("gentamicin")} 5–7 mg/kg once a day IV in 100 mL over 30 minutes (child 7 mg/kg; under 20 kg dilute in 5 mL/kg).${r(12, 13, 14)} 60 kg: 300–420 mg; 20 kg: 140 mg. No fixed highest dose was found: in a very heavy person ask for a dose by lean weight. Not if kidney clearance is under 20 mL/min; check kidney tests and level before the second dose; not over 7 days.${r(13)} This mix is practical advice, not from a trial. Do not delay the first dose.</p>
<h3>Other medicines</h3>
<ul><li>${dr("paracetamol")}: adult 1 g every 6 hours, up to 4 g a day; child 15 mg/kg every 6 hours, up to 60 mg/kg a day and never above 1 g a dose.${r(13, 14)}</li>
<li>${dr("morphine")} only with a safe airway: adult 5 mg slow IV every 4 hours if needed. Child 6 months–11 years 0.1 mg/kg, up to 5 mg; 12–17 years 5 mg. Read the ampoule strength (10 mg/mL in the 2025 list), dilute to 1 mg/mL, and give over at least 5 minutes.${r(13, 18)} MSF gives 0.1 mg/kg as two halves 10 minutes apart.${r(14)} Ceiling here six doses a day.</li>
<li>Antifungal: fluconazole is listed in Bhutan as tablets and eye drops, not as an injection.${r(18)} No agreed dose for this use was read. Ask the referral team.</li>
<li>Avoid NSAIDs in sepsis. Steroids for airway swelling: some use them; no clear proof.</li>
<li>Newborns and babies under 2 months: doses differ. Call the newborn unit.</li></ul>
` },

{ id: "populations", title: "Children, pregnancy and other groups", html: `
<h3>Children</h3>
<ul><li>Causes: abscess behind the throat, tooth infection, chickenpox with streptococcus, swallowed battery or bone, heart surgery.</li>
<li>Signs: fever, neck held to one side, drooling, refusing food, chest or shoulder pain, breathlessness. A baby may seem to have bad croup.${r(7)}</li>
<li>In a series of four, three got pleural fluid. All recovered without chest surgery. Two needed mask ventilation.${r(7)} Such cases were watched in a large centre with repeat scans.</li>
<li>Airway swelling is faster in small airways. Keep the child on the parent's lap until the airway team is ready.</li></ul>
${tbl(["Group", "What changes"], [
["Pregnancy", "Reports show loss of the baby in severe cases" + r(10) + ". Do the CT. Tilt to the left. Call obstetrics. Ceftriaxone and piperacillin–tazobactam may be used. The Bhutan formulary lists the first three months as a reason not to give metronidazole" + r(13) + "; MSF does not" + r(14) + ". This infection can kill, so decide with obstetrics at once and do not leave out cover for germs that live without air"],
["Diabetes", "Higher risk and poorer outlook. Insulin; look for ketoacidosis"],
["HIV, cancer, steroids", "Fever may be missing. Think of TB and fungi"],
["Older people", "Risk of death rises with each year. Talk early about goals of care"],
["Kidney disease", "First dose full. Then lower piperacillin–tazobactam, meropenem and vancomycin"],
["After radiation or cancer of the neck", "Poor healing; look for bleeding from the carotid artery"],
["People with a history of TB", "The scar form is linked to past TB in nearly half of a Chinese group, with worse survival" + r(9)]])}
` },

{ id: "scenarios", title: "Hard situations and a worked case", html: `
${tbl(["Situation", "What to do"], [
["CT is 8 hours away", "Do not send without an airway plan. Phone. Open a tense neck abscess first if it blocks the airway"],
["Cannot lie flat", "Airway in theatre first, then CT with the tube in"],
["Neck drained, fever goes on at 48 hours", "CT chest now. Expect to go back"],
["Sudden bleeding from the neck wound", "Press firmly, call for blood and a vascular surgeon: the carotid may be worn through"],
["CT two weeks after heart surgery shows fluid", "May be normal. Judge the wound, CRP trend and cultures; needle sample if ill"],
["Face and arm swelling in a person with old TB", "Think of the scar form or cancer. See <a href=\"#/d/superior-vena-cava-syndrome\">blocked large vein</a>"]])}
<h3>Worked case: a tooth, then a tight chest</h3>
<p>A 52-year-old driver had a lower molar pulled five days ago. Now his neck is swollen and he says his chest feels tight. He weighs 60 kg and has diabetes.</p>
<ol><li><b>First look.</b> Breathing 28, pulse 124, pressure 92/54, oxygen 93%, temperature 38.9°C. He sits forward and the voice is muffled. Redness has passed the collar bones and the skin crackles.</li>
<li><b>Name the danger.</b> Airway at risk, septic shock, infection likely in the chest.</li>
<li><b>First hour.</b> Upright, oxygen, two lines. Cultures, lactate 4.1, sugar 19. Ceftriaxone 2 g over 30 minutes in saline, then metronidazole 500 mg over 30 minutes. Ringer's lactate 500 mL through the other arm, then again. Insulin.</li>
<li><b>Airway.</b> Awake tube in theatre with the surgeon ready for tracheostomy.</li>
<li><b>CT.</b> Gas and fluid from the jaw to below the split of the windpipe, front and back: type IIB. Right pleural fluid.</li>
<li><b>Surgery at 5 hours.</b> Both sides of the neck opened, chest drained, tooth socket cleaned. Back to theatre on day 2 after a CT.</li>
<li><b>Learning point.</b> Chest tightness after a tooth problem is never just anxiety when the neck is swollen.</li></ol>
` },

{ id: "complications", title: "Complications", html: `
${tbl(["Problem", "How it shows", "Action"], [
["Airway loss", "Noise, panic, then silence", "Front-of-neck airway"],
["Empyema", "Dull chest base, fever", "Chest drain"],
["Heart sac fluid or tamponade", "Low pressure, full veins", "Heart ultrasound, drain"],
["Neck vein clot, lung spots", "Rigors, cough", "See <a href=\"#/d/lemierre-syndrome\">Lemierre syndrome</a>"],
["Bleeding from a large artery", "Small warning bleed, then large", "Pressure, blood, surgeon"],
["Organ failure", "Low urine, confusion", "Intensive care"],
["Later", "Trouble swallowing, hoarse voice, stiff shoulder, weak muscles", "Swallow therapy, physiotherapy"],
["Scar form", "High lung pressure, right heart failure, coughing blood", "Chest and heart centre. See <a href=\"#/d/pulmonary-hypertension\">lung pressure</a>"]])}
<h3>Death rates</h3>
${tbl(["Form", "Reported deaths"], [
["Descending, reports from 2000–2009, 2010–2019, 2020–2025", "24.7%, 17.8%, 14.1%" + r(1)],
["Descending, Japan national data, 1,677 cases", "7.7% in hospital" + r(1)],
["Torn gullet", "Up to 40%, much depends on delay" + r(3)],
["After heart surgery", "1.5% with early care, to 40–60% when late, repeated or fungal with sepsis" + r(6)],
["Scar form, 192 and a second group in China", "About 86% alive at 3 years in both" + r(9, 11)]])}
` },

{ id: "followup", title: "Follow-up, prevention and patient advice", html: `
<ul><li>Before home: no fever for 72 hours, eating, wound clean, blood tests falling.</li>
<li>Visit at about 10 days, then at 4–6 weeks. Repeat scan if fever, pain or CRP returns.</li>
<li>Dental review, diabetes care, help with alcohol, tobacco and food.</li>
<li>After heart surgery: check the wound and breastbone; call the heart team for any leak.</li></ul>
<h3>Prevention</h3>
<ul><li>Treat tooth and throat abscesses early. Drain, do not only give tablets.</li>
<li>Before heart surgery: sugar control, stop smoking, cefazolin by weight within 60 minutes before the cut.${r(6)}</li>
<li>Keep button batteries away from children.</li></ul>
<h3>Tell the patient and family</h3>
<ul><li>A deep infection has reached the chest. It needs an operation as well as strong medicine. More than one operation is common.</li>
<li><b>Come back at once for</b> fever, chest pain, neck swelling, trouble breathing or swallowing, or a wound that leaks or bleeds.</li></ul>
` },

{ id: "images", title: "Images", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Clinical flowcharts", html: `
${F.chart("Neck or mouth infection with chest signs", [
F.s("Sit up, oxygen, call anaesthesia, ENT and surgery"), F.a,
F.d("Airway safe to lie flat?"), F.a,
F.b([["No", F.e("Secure airway in theatre first")], ["Yes", F.s("Cultures, lactate, antibiotic, fluid in the first hour")]]), F.a,
F.s("CT neck and chest with contrast"), F.a,
F.d("Infection in the chest?"), F.a,
F.b([["No", F.ok("Treat the neck; scan again if not better")], ["Above the split", F.e("Drain through the neck")], ["Below the split", F.e("Neck and chest drainage")]]), F.a,
F.s("Intensive care; CT at 48–72 hours"), F.a,
F.d("Better?"), F.a,
F.b([["Yes", F.ok("Narrow the antibiotic; finish the course")], ["No", F.e("Back to theatre")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
<ul><li><b>Scan the chest in every severe deep neck infection.</b></li>
<li>A neck wound that looks clean does not prove that the chest is clean.</li>
<li>Pain out of keeping with the skin means deep dying tissue.</li>
<li>A moving breastbone with fever after heart surgery is infected until shown otherwise.</li></ul>
${tbl(["Mistake", "Why it harms", "Better"], [
["Tablets and review in three days", "Spread in hours", "Same-day scan and surgeon"],
["Flat in the scanner with noisy breathing", "Airway closes", "Tube first"],
["Ceftriaxone alone", "Misses germs that live without air", "Add metronidazole"],
["Ceftriaxone and Ringer's in one line", "Crystals form", "Separate line, or flush with saline"],
["Vancomycin pushed fast", "Low pressure, red rash, arrest", "10 mg a minute or slower"],
["Waiting for CT to give the antibiotic", "Lost hour", "Culture, dose, then scan"],
["One operation and relax", "More than a third need more", "Plan a second look"],
["Long steroids for a chest scar mass", "May feed TB", "Find the cause first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name the three main causes of acute mediastinitis.", "Infection coming down from mouth or neck, a torn gullet, and infection after heart surgery.")}
${qa("Student", "Which space lets throat infection reach the back of the chest?", "The space behind the throat, often called the danger space.")}
${qa("Student", "Which infections are linked with the scar form?", "Histoplasmosis and tuberculosis.")}
${qa("Intern/MO", "A swollen neck, chest pain and noisy breathing. CT first?", "No. Secure the airway first, in theatre if possible. Give antibiotic early, then CT of neck and chest.")}
${qa("Intern/MO", "First antibiotics at a district hospital for a 60 kg adult?", "Ceftriaxone 2 g (8 vials of 250 mg) over 30 minutes and metronidazole 500 mg over 30 minutes, after cultures.")}
${qa("Intern/MO", "How fast can 1.5 g of vancomycin run?", "At 10 mg a minute it takes 150 minutes, in at least 300 mL.")}
${qa("Intern/MO", "Piperacillin–tazobactam dose for a 20 kg child of 6 years?", "112.5 mg/kg: 2.25 g every 8 hours, over 30 minutes.")}
${qa("Specialist", "What is type IIC and why does it matter?", "Infection below the split of the windpipe at the back only. It is hard to drain from the neck or front.")}
${qa("Specialist", "How long are antibiotics given after heart surgery infection?", "About 4–6 weeks. Going beyond 6 weeks gave no extra gain in cohort studies.")}
${qa("Specialist", "Is there a proven medicine for the scar form?", "No. Steroids help mainly IgG4 disease, rituximab has only small studies, and stents ease symptoms.")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Kamada K, Okamoto T, Osoegawa A, Sugio K. Narrative review of descending necrotizing mediastinitis. Mediastinum 2026;10:18. <a href="https://doi.org/10.21037/med-2025-1-46" target="_blank" rel="noopener">doi</a></li>
<li id="ref-2">Chaulk RC, Sahai D, Raj L, Nayak R. Descending necrotizing mediastinitis: a narrative review. Mediastinum 2025. <a href="https://doi.org/10.21037/med-24-29" target="_blank" rel="noopener">doi</a></li>
<li id="ref-3">VanDreumel CR, Johnson RG, Zafar B, et al. Acute mediastinitis, mediastinal granuloma, and fibrosing mediastinitis: a narrative review. Mediastinum 2026;10:25. <a href="https://doi.org/10.21037/med-2026-1-0003" target="_blank" rel="noopener">doi</a></li>
<li id="ref-4">Parjiea CP, Sievert M, Haj Khalaf MA, et al. Management and outcomes of descending necrotizing mediastinitis: a 15-year experience. J Clin Med 2025;14:1593. <a href="https://doi.org/10.3390/jcm14051593" target="_blank" rel="noopener">doi</a></li>
<li id="ref-5">Cobzeanu BM, Moisii L, Palade OD, et al. Management of deep neck infection associated with descending necrotizing mediastinitis: a scoping review. Medicina 2025;61:325. <a href="https://doi.org/10.3390/medicina61020325" target="_blank" rel="noopener">doi</a></li>
<li id="ref-6">Shah A, Romagnoli R, Dhingra N, et al. Mediastinitis after cardiac surgery, from microbes to management: a systematic review. Mediastinum 2026;10:23. <a href="https://doi.org/10.21037/med-2025-1-75" target="_blank" rel="noopener">doi</a></li>
<li id="ref-7">Schertenleib S, Callias C, Crisinel PA, Plebani M. Conservative management of acute nontraumatic mediastinitis in children: a case series. Case Rep Pediatr 2026:3863809. <a href="https://doi.org/10.1155/crpe/3863809" target="_blank" rel="noopener">doi</a></li>
<li id="ref-8">Dessie SW, Zewde EB, Tamiru TY, et al. Craniocervical necrotizing fasciitis and descending mediastinitis in a low-resource setting. Int J Surg Case Rep 2026;138:980–6. <a href="https://doi.org/10.1097/rc9.0000000000000231" target="_blank" rel="noopener">doi</a></li>
<li id="ref-9">Su H, Wang J, Yang S, et al. Clinical characteristics and long-term outcomes of patients with fibrosing mediastinitis. JACC Asia 2026;6:1581–4. <a href="https://doi.org/10.1016/j.jacasi.2026.04.022" target="_blank" rel="noopener">doi</a></li>
<li id="ref-10">Ionescu C, Cambrea SC, Bulbuc I, et al. Pregnancy-associated descending necrotizing mediastinitis: a scoping review with a case. Ann Med Surg 2026;88:7870–9. <a href="https://doi.org/10.1097/ms9.0000000000005857" target="_blank" rel="noopener">doi</a></li>
<li id="ref-11">Zhang H, You L, Yang B, et al. Clinical features and survival in fibrosing mediastinitis: a multicenter cohort study. Respiration 2026;105:905–16. <a href="https://doi.org/10.1159/000550733" target="_blank" rel="noopener">doi</a></li>
<li id="ref-12">Ministry of Health, Bhutan. Quick Guide to Sepsis Management, 1st ed. 2025.</li>
<li id="ref-13">Ministry of Health, Bhutan. National Essential Medicines Formulary 2022 (metronidazole, vancomycin, cloxacillin, gentamicin, paracetamol, morphine).</li>
<li id="ref-14">Médecins Sans Frontières. Essential drugs (ceftriaxone, clindamycin, cloxacillin, metronidazole, paracetamol). <a href="https://medicalguidelines.msf.org/sites/default/files/pdf/guideline-339-en.pdf" target="_blank" rel="noopener">PDF</a></li>
<li id="ref-15">Piperacillin and tazobactam for injection, United States label. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=c5cddf50-e486-4ffb-9bc6-ed67ad6bc154" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-16">Meropenem for injection, United States label. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=12714f80-d6e5-4453-b66c-62f57c16ddfc" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-17">Ceftriaxone for injection, United States label. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=36c07ebf-b091-483e-b2c4-f0fc0c2b4186" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-18">Ministry of Health, Bhutan. National Essential Medicines List 2025; Standard Treatment Guidelines 2024; National Antibiotic Guideline 2018 (searched).</li>
<li id="ref-19">Vancomycin injection, United States label. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=7125a7f5-88dd-4cc2-8e8b-25fad1fc366f" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-20">Clindamycin injection, United States label. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=7a6967b3-5563-4bed-9eee-d400f800e799" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-21">Piperacillin/tazobactam 4 g/0.5 g, United Kingdom product sheet (child 2–12 years: 112.5 mg/kg every 8 hours). <a href="https://www.medicines.org.uk/emc/product/4726/smpc" target="_blank" rel="noopener">emc</a></li>
<li id="ref-22">Meropenem 1 g, United Kingdom product sheet (child 3 months–11 years: 10 or 20 mg/kg every 8 hours). <a href="https://www.medicines.org.uk/emc/product/5067/smpc" target="_blank" rel="noopener">emc</a></li>
</ol>` },

{ id: "qc", title: "Quality check", html: `
${tbl(["Point", "Status"], [
["Read in full or in the relevant part", "<span class='pass'>1–9, 12–22</span>, most in the parts used here. References 10 and 11 were read as abstract and part of the text"],
["Strength of evidence", "<span class='flag'>Low</span>. Case series and reviews; no trial of operation, airway method or antibiotic length for the descending form"],
["Doses", "<span class='pass'>Two sources for ceftriaxone, metronidazole, cloxacillin and clindamycin</span>. Child piperacillin–tazobactam from 2 years and meropenem rest on two labels (under 2 years piperacillin–tazobactam: one), and are borrowed from belly infection. The US label gives piperacillin–tazobactam every 6 hours for hospital pneumonia"],
["Limits set by this page", "<span class='flag'>Vancomycin 3 g first dose and 1.5 g later doses; morphine six doses a day; adult ceftriaxone 2 g</span>"],
["Practical advice without a source", "<span class='flag'>Airway plan order, transfer kit, penicillin allergy mix, altitude advice, visit dates after 10 days</span>"],
["Not found", "<span class='flag'>Bhutan rate, a proven length for the descending form, an antifungal dose for this use, a national guideline for children</span>"]], "qc")}
` }
]});
