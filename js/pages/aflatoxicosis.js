/* Aflatoxicosis (acute aflatoxin poisoning) and long-term harm, all ages. Batch 468, 1 Jan 2027. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "aflatoxicosis",
title: "Aflatoxicosis (Mouldy Grain Poisoning)",
subtitle: "Cluster of jaundice and vomiting after mouldy maize or nuts: check clotting, stop the food, report today",
age: "All ages", specs: ["medicine", "emerg", "gi", "paeds", "ph"],
keywords: ["aflatoxicosis", "aflatoxin", "aflatoxin B1", "mouldy maize", "moldy corn", "mouldy groundnut", "Aspergillus flavus", "mycotoxin", "toxic hepatitis outbreak", "jaundice cluster", "kharang", "tengma", "chilli powder aflatoxin", "acute liver failure food", "dog deaths jaundice", "liver cancer aflatoxin", "stunting aflatoxin", "food storage mould"],
related: ["acute-liver-failure-adult","hepatitis-adult","hepatitis-child","hepatitis-e","hcc-adult","mushroom-poisoning","dili-adult","paracetamol-poisoning","stunting-child","outbreak-notifiable","food-poisoning-approach","hepatitis-b-pregnancy"],
updated: "1 Jan 2027", review: "Jan 2028", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Some moulds on maize, groundnut, chilli and other dry foods make aflatoxin, a liver poison. A very large amount over days to weeks causes acute liver injury, often in many people at once. Between 16% and 76% of patients died in reported outbreaks.${r(1)} There is no antidote. Lives are saved by stopping the food, good liver care and early reporting.</p>
<div class="glance">
<div><h4>Think of it</h4><ul><li>Two or more people with jaundice who share stored grain</li><li>Vomiting, belly pain or swelling, then yellow eyes</li><li>Dogs or poultry ill or dead first</li><li>Hungry season, wet harvest, grain kept damp indoors</li></ul></div>
<div><h4>First tests</h4><p>INR, glucose, bilirubin, ALT, creatinine. Mental state every few hours.</p></div>
<div><h4>Liver failure</h4><p>INR 1.5 or more with any confusion is ${P("acute-liver-failure-adult", "acute liver failure")}. Call and transfer early.</p></div>
<div><h4>Always test for others</h4><p>Hepatitis A, B and E, leptospirosis, malaria, paracetamol, herbs, wild mushrooms.</p></div>
<div><h4>Treat</h4><p>Stop the food, treat low sugar, fluids, infection care. ${dr("acetylcysteine", "Acetylcysteine")} is an option in adults with liver failure; it is unproven in this poisoning.</p></div>
<div><h4>Public health</h4><p>Call the same day. Keep the grain. Do not throw it away and do not feed it to animals.</p></div>
</div>
${box("red", "Do not miss", `<ul><li>A sleepy or odd patient with jaundice: check glucose now.</li><li>One case may be the first of many. Ask who else ate from the same sack.</li><li>A clean hepatitis test does not end the search; a positive one does not either. Hepatitis B carriers were far more likely to fall ill in the Kenya outbreak.${r(2)}</li></ul>`)}
${box("bt", "Bhutan note", `<p>A 2022 survey of 315 shop and market samples from all 20 districts found aflatoxin in 49%. The average was 11.5 and the highest 75.8 micrograms in a kg.${r(7)} Kenya outbreak homes had maize of about 355 micrograms in a kg on average.${r(2)} So our foods carry a long-term risk, and we found no reported acute outbreak in Bhutan.</p>`)}
` },

{ id: "overview", title: "What it is, who gets it", html: `
<p>Aflatoxins are made mainly by <i>Aspergillus flavus</i> and related moulds. Type B1 is the strongest. Two problems come from them: <b>acute aflatoxicosis</b> (a lot, over a short time: liver injury) and <b>long-term exposure</b> (a little, for years: liver cancer).</p>
<h3>Outbreaks that teach</h3>
${tbl(["Outbreak", "People", "Lessons"], [
[`Western India, 1974`, `About 100 dead; reports differ (at least 97, or 106) ${r(5, 6)}`, `Maize was the staple. People may have eaten 2–6 mg of aflatoxin a day for a month. Dogs fell ill too. Jaundice, then fast ascites ${r(4)}`],
[`Eastern Kenya, 2004`, `317 cases, 125 deaths (39%) ${r(2)}`, `Maize kept damp, or inside the house. Dog deaths and hepatitis B were linked with illness`],
[`Central Tanzania, 2019`, `62 cases, 10 deaths (16%) ${r(3)}`, `Most at risk: under 15 years, male, those with long-term illness, and homes with poor food storage. Cleaning grain before milling was linked with much lower risk`],
[`Nine studies together`, `Deaths 16–76% ${r(1)}`, `Certainty is low or very low. Some outbreaks had a second poison`]])}
<h3>Who is at risk</h3>
<ul>
<li>Families living mostly on one home-stored grain, above all maize.</li>
<li>Grain stored damp (3.5 times the odds) or inside the house rather than in a raised granary (12 times).${r(2)}</li>
<li>Children, men, and people with other illness.${r(3)}</li>
<li>Carriers of hepatitis B: about 10 times the odds of illness in Kenya, though the estimate is wide (1.5 to 63).${r(2)}</li></ul>
<h3>What was found in Bhutan</h3>
${tbl(["Food " + `${r(7)}`, "Average, micrograms in a kg", "Highest"], [
["Chilli powder", "19.7", "75.8"],
["Nuts", "14.1", "59.0"],
["Maize foods (tengma, kharang)", "4.5", "5.7"],
["All samples", "11.5", "75.8"]])}
<p>The Bhutan limit is 20 micrograms in a kg for all aflatoxins together; 4.6% of samples were above it.${r(7)}</p>
` },

{ id: "patho", title: "How it harms", html: `
${F.chart("From damp grain to liver failure", [
F.s("Drought or insects damage the crop; harvest is wet; drying is slow"), F.a,
F.s("Mould grows and makes aflatoxin. Toxin stays even when mould is brushed off or food is cooked"), F.a,
F.s("The liver turns aflatoxin B1 into a reactive form that binds to DNA and proteins"), F.a,
F.b([["Large amount, days to weeks", F.e("Liver cells die: jaundice, bleeding, coma")], ["Small amount, years", F.e("DNA damage: liver cancer, far more with hepatitis B")]])])}
<ul>
<li><b>Dose.</b> In reported outbreaks food held 10 to 51,100 micrograms in a kg.${r(1)} No exact safe or deadly dose for a person is known.</li>
<li><b>Tissue.</b> An Indian patient's liver showed new bile ducts and giant cells.${r(4)}</li>
<li><b>Marker.</b> Aflatoxin bound to blood albumin lasts for weeks (half-life about 20–60 days), so a late blood sample can still help.${r(2)}</li>
<li><b>Course.</b> Illness lasted a median of about 5 days in the pooled reports.${r(1)}</li></ul>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Question", "What they say", "This page"], [
[`Does acetylcysteine help?`, `Adults with liver failure not due to paracetamol: survival without transplant 40% against 27%, but total survival no different.${r(8)} Deep coma: no gain (9% against 22%).${r(8)} Cochrane: unclear, and it does not support routine use.${r(10)} A 2024 review: no clear benefit overall.${r(11)}`, `An option in adults with early confusion, which our liver failure page also advises. Do not expect help in deep coma. No human study in aflatoxin poisoning was found`],
[`And in children?`, `The child trial: fewer survived one year without a transplant on the drug (35% against 53%).${r(9)} A 2026 review does not support it.${r(12)}`, `Not routine in children. Use it if paracetamol may be involved`],
[`Does aflatoxin stunt children?`, `Pooled cohorts: 21% higher odds.${r(16)} A Tanzanian trial of cleaner food: no clear gain in length.${r(17)}`, `A link, not proof. Keep food clean, but do not expect it to fix short stature alone`],
[`Which limit is safe in food?`, `Bhutan 20, Codex 15 for some foods, EU 4 micrograms in a kg ${r(7)}`, `Legal limits are not treatment limits. Lower is better`],
[`How much liver cancer does it cause?`, `About 17% in one study;${r(14)} 5–28% in another ${r(15)}`, `Large, uncertain, and much of it can be prevented by hepatitis B vaccine`]])}
` },

{ id: "presentation", title: "Symptoms and signs", html: `
<h3>Usual order</h3>
<ol>
<li><b>Early.</b> Poor appetite, tiredness, low fever.${r(2)}</li>
<li><b>Next.</b> Vomiting, belly pain.</li>
<li><b>Then.</b> Dark urine, yellow eyes, swollen belly or legs.</li>
<li><b>Severe.</b> Bleeding, low sugar, confusion, fits, coma.</li></ol>
${tbl(["Feature", "Range across outbreaks " + `${r(1)}`], [
["Jaundice", "88–100%"],
["Vomiting", "77–100%"],
["Belly pain or swelling", "8–87%"],
["Fever", "46–65%"],
["Diarrhoea", "31–50%"],
["Ascites", "50% in the one report that gave it"],
["Fits", "85% in the Malaysian outbreak of 1988, where noodles also held boric acid. Do not expect this elsewhere"]])}
<p>In Tanzania patients came to hospital a median of 5 days after symptoms began, and some after a month.${r(3)}</p>
<h3>Ask</h3>
<ul>
<li>What grain or nuts do you eat daily? Since when from this sack? How did it look, smell and taste?</li>
<li>Was it harvested wet, or kept on the floor or in plastic?</li>
<li>Anyone else ill? In Kenya 38% of patients had a relative with jaundice, against 4% of healthy neighbours.${r(2)}</li>
<li>Dogs, pigs or hens ill or dead?</li>
<li>Paracetamol, TB drugs, herbal or traditional medicine, alcohol, wild mushrooms, new well water?</li></ul>
<h3>Examine</h3>
<p>Mental state (sleep pattern, writing, flapping hands), bleeding, belly fluid, liver size, blood pressure, temperature. Look for old liver disease: spider marks, big spleen.</p>
<h3>Children</h3>
<p>Under 15 years had about 4 to 8 times the odds of illness in Tanzania (the paper gives 4.5 in its summary and 8.5 in its table, and the range is wide).${r(3)} A child may only be irritable or sleepy. Check glucose in every jaundiced child who is unwell.</p>
` },

{ id: "ddx", title: "What else could it be?", html: `
${tbl(["Condition", "Clue", "Test"], [
[P("hepatitis-e", "Hepatitis E") + " or A", "Shared water, many cases, pregnancy hit hard by E", "IgM tests. The main rival in any cluster"],
[P("hepatitis-adult", "Hepatitis B flare"), "Known carrier, stopped treatment", "HBsAg, anti-HBc IgM"],
[P("mushroom-poisoning", "Wild mushrooms"), "Severe vomiting and diarrhoea 6 hours or more after a meal, then liver failure", "Meal history, samples"],
[P("paracetamol-poisoning", "Paracetamol"), "Overdose or repeated high doses, very high ALT", "Level; treat on suspicion"],
[P("dili-adult", "Medicines or herbs"), "TB drugs, new tablets, powders", "Drug list"],
[P("leptospirosis", "Leptospirosis"), "Flood, farm work, calf pain, red eyes, kidney failure", "Serology, platelets"],
["Malaria, scrub typhus, dengue", "High fever, low platelets", "Rapid tests"],
[P("epidemic-dropsy", "Epidemic dropsy") , "Swollen legs, breathless, mustard oil adulterated", "Oil test"],
["Plant toxins in grain (pyrrolizidine weeds)", "Fast ascites, big tender liver, in groups", "Look at the grain for weed seeds (no source read; general knowledge)"],
[P("wilson-haemochromatosis", "Wilson disease"), "Young, blood breaks down, low alkaline phosphatase", "Copper tests, eye rings"],
[P("autoimmune-hepatitis-adult", "Autoimmune hepatitis"), "Single patient, other autoimmune disease", "IgG, antibodies"]])}
<p>Aflatoxicosis is a diagnosis for a group and a grain sack, not for a single blood test.</p>
` },

{ id: "invest", title: "Tests", html: `
${tbl(["Test", "Why", "How often"], [
["Glucose", "Low sugar looks like liver coma", "Every 1–2 hours if confused, otherwise 4–6 hourly"],
["INR or prothrombin time", "Best simple guide to severity", "Twice a day at first"],
["ALT, AST, bilirubin, albumin", "Show liver injury", "Daily"],
["Creatinine, sodium, potassium", "Kidneys often fail with the liver", "Daily"],
["Full count, blood group", "Infection, bleeding", "Daily if severe"],
["Blood gas and lactate", "Severity", "If severe"],
["Hepatitis A IgM, HBsAg and anti-HBc IgM, hepatitis C, hepatitis E IgM", "Main rivals; HBsAg also marks higher risk", "Once"],
["HIV, malaria, leptospira, scrub typhus", "By story", "Once"],
["Paracetamol level", "Treatable", "Once"],
["Pregnancy test", "Changes the plan", "Once"],
["Blood cultures, urine, chest X-ray", "Infection is common and hidden", "At admission and with any change"],
["Ultrasound", "Old liver disease, blocked ducts, ascites, vein clot", "Once"]])}
<p>How often to test is practical advice, except that frequent glucose and INR checks are standard in ${P("acute-liver-failure-adult", "acute liver failure")}.</p>
<h3>Proof of aflatoxin</h3>
<ol>
<li><b>Food.</b> The most useful. Take grain from several depths of the sack, since mould sits in pockets. Use a clean, dry paper or cloth bag, label with house, date and food. Keep it dry and cool.</li>
<li><b>Blood.</b> Aflatoxin–albumin adduct. Research laboratories only. Store frozen serum if public health asks. In Kenya levels were higher in patients than in healthy people.${r(2)}</li>
<li><b>Urine.</b> Aflatoxin M1 shows recent intake. Research use.</li></ol>
<p>No hospital test for aflatoxin in people was found for Bhutan. Ask the Royal Centre for Disease Control and the national food laboratory what they accept. Never wait for it before treating.</p>
` },

{ id: "staging", title: "How serious is it?", html: `
<p>There is no score made for this poisoning. These groups follow standard liver care.</p>
${tbl(["Group", "Findings", "Place of care"], [
["Exposed, well", "Ate the food, no symptoms, normal tests", "Home. Stop the food. Check again in 2–3 days and at 1–2 weeks"],
["Mild", "Nausea, mild jaundice, INR below 1.5, clear mind, drinking", "Hospital bed at first"],
["Severe liver injury", "INR 1.5 or more, clear mind", "Hospital with daily INR. Call JDWNRH"],
["Acute liver failure", "INR 1.5 or more with any confusion", "Intensive care. Plan for transplant contact"]])}
<h3>Signs that death is near</h3>
<p>Deep coma, rising INR, kidney failure, acid blood, low sugar that keeps coming back. In Kenya a higher aflatoxin marker in blood went with a shorter time from jaundice to death.${r(2)}</p>
<h3>Calculator: severity and acetylcysteine bags</h3>
<div class="calc" data-calc="aflacheck"></div>
` },

{ id: "manage", title: "Treatment, step by step", html: `
${tbl(["Time", "Do", "Detail"], [
["0–10 minutes", "Airway, breathing, circulation, glucose", "Treat low sugar at once. Nurse head up 30° if confused"],
["First hour", "Blood tests, IV line, short history of the food", "Cultures and antibiotics if infection is likely; see " + P("sepsis-adult", "sepsis")],
["First hour", "Stop the food for the whole house", "Keep the sack closed, labelled and away from people and animals"],
["Same day", "Call public health", "Any cluster, any death, or one strong suspicion"],
["Same day", "Grade the liver injury", "INR 1.5 or more: call JDWNRH"],
["Same day", "Acetylcysteine?", "Adult with liver failure, best with mild confusion: reasonable. Any age if paracetamol is possible: yes"],
["Daily", "Glucose, INR, mind, urine, infection", "Worse: intensive care"],
["On recovery", "Safe food before going home", "Otherwise the patient goes back to the same sack"]])}
<h3>Liver care</h3>
<ul>
<li><b>Sugar.</b> Run 10% ${dr("dextrose", "dextrose")} if sugar is low or the patient is confused or not eating.</li>
<li><b>Fluids.</b> Correct dryness. Avoid overload, which worsens brain swelling.</li>
<li><b>Bleeding.</b> ${dr("vitamin_k", "Vitamin K")} once. Plasma only for bleeding or a procedure, not to improve the number.</li>
<li><b>Mind.</b> Avoid sedatives. In acute liver failure do not give ${dr("lactulose")}; it is for coma in old liver disease. The Bhutan guideline lists lactulose 30 mL every 8 hours under hepatic encephalopathy in general.${r(22)} Our ${P("acute-liver-failure-adult", "liver failure page")} explains why acute failure is different.</li>
<li><b>Brain swelling</b> (fits, big or unequal pupils, high pressure with slow pulse): protect the airway, ${dr("mannitol")}, intensive care.</li>
<li><b>Infection.</b> Look daily. Fever may be absent.</li>
<li><b>Kidneys.</b> Stop gentamicin, painkillers such as ibuprofen, and other kidney poisons.</li>
<li><b>Food.</b> Feed early by mouth or tube. Do not restrict protein without advice.</li></ul>
<h3>Charcoal?</h3>
<p>Most patients come days after weeks of eating, so activated charcoal has little to offer. No human evidence was found. Do not make a drowsy patient drink it.</p>
<h3>When to call public health</h3>
${box("amber", "Call the same day if", `<ul><li>Two or more people with jaundice or liver injury share a home, school, camp or shop.</li><li>Anyone dies of liver failure without a clear cause.</li><li>Jaundice follows mouldy grain, or animals died from the same feed.</li><li>A food sample is above the legal limit and people are still eating it.</li></ul>`)}
<p>Tell them: names, ages, villages, dates, foods, where bought, animals, samples kept. They trace the food, warn others, find more cases and arrange replacement grain. See ${P("outbreak-notifiable", "outbreaks")}. These triggers are our advice; no Bhutan rule for aflatoxin was found.</p>
<h3>Bhutan: who does what</h3>
${tbl(["Level", "Can do", "Refer"], [
["PHC / 10-bedded", "Glucose, first fluids, list of who ate what, keep grain, phone call", "Every jaundiced patient who vomits, is pregnant, is a child, or is sleepy"],
["District hospital", "INR, liver and kidney tests, hepatitis tests, dextrose, acetylcysteine", "INR 1.5 or more, any confusion, rising creatinine, bleeding"],
["JDWNRH", "Intensive care, ventilation, dialysis, specialist review", "Transplant means a centre outside the country: ask early, before deep coma"]])}
<p>Acetylcysteine is listed down to district hospital level.${r(23)} Local practice may differ.</p>
` },

{ id: "drugs", title: "Medicines with doses", html: `
<p>No medicine removes aflatoxin. These support the patient.</p>
${tbl(["Drug", "Adult", "Child", "Speed, limits, notes"], [
[`10% ${dr("dextrose", "dextrose")} IV`, `Low sugar: 10–25 g of glucose, which is 100–250 mL of 10%, or 20–50 mL of 50% into a large vein.${r(26)} Then a steady drip by sugar checks`, `5 mL/kg of 10% once. This is the Bhutan dose for a sleepy or fitting child with severe malnutrition ${r(24)}`, `50% burns veins: give slowly, never outside the vein. The Bhutan adult guideline uses 25% dextrose for severe low sugar.${r(22)} Repeat the sugar test in 15 minutes. If awake and able to drink, give sugar by mouth ${r(22)}`],
[`${dr("acetylcysteine", "Acetylcysteine")} IV, 200 mg in 1 mL`, `150 mg/kg over 1 hour, then 50 mg/kg over 4 hours, then 100 mg/kg over 16 hours ${r(22, 25)}`, `Same mg/kg, only if paracetamol may be involved. Smaller volumes: see the next table`, `Always dilute. Count weight above 100 kg as 100 kg. Most in one bag 15 g, and 30 g for the whole 21-hour course.${r(25)} Watch for flushing, wheeze, low pressure in the first hour`],
[`${dr("vitamin_k", "Vitamin K")} (phytomenadione) IV, 10 mg in 1 mL`, `10 mg once`, `No child dose for liver failure was found in the sources read. Ask the child specialist`, `Dilute in normal saline or 5% dextrose and use at once. No faster than 1 mg a minute, so at least 10 minutes. Can cause collapse: have adrenaline ready. The label prefers injection under the skin when that is possible, and allows 2.5–25 mg for low clotting in adults ${r(27)}`],
[`${dr("mannitol")} 20% IV, for brain swelling`, `0.25 g/kg; may repeat every 6–8 hours ${r(28)}. Liver guidance uses 0.5–1 g/kg`, `Specialist only`, `Over at least 30 minutes, with a filter. 0.25 g/kg is 1.25 mL/kg of 20%: at 60 kg, 15 g = 75 mL. Most in one dose 1 g/kg (at 60 kg, 60 g = 300 mL). Stop if the kidneys, heart or lungs get worse. Not if no urine, very dry or lung oedema ${r(28)}`],
[`${dr("paracetamol")}`, `Best avoided. If needed, no more than 2 g a day`, `Avoid until the liver recovers`, `As on our ${P("hepatitis-adult", "hepatitis page")}`]])}
<h3>Acetylcysteine bags</h3>
${tbl(["Weight", "Bag 1, over 1 hour", "Bag 2, over 4 hours", "Bag 3, over 16 hours"], [
[`Adult, Bhutan guideline ${r(22)}`, "150 mg/kg in 200 mL of 5% dextrose", "50 mg/kg in 500 mL", "100 mg/kg in 500 mL"],
[`41 kg or more, US label ${r(25)}`, "in 200 mL", "in 500 mL", "in 1000 mL"],
[`21–40 kg ${r(25)}`, "in 100 mL", "in 250 mL", "in 500 mL"],
[`5–20 kg ${r(25)}`, "in 3 mL/kg", "in 7 mL/kg", "in 14 mL/kg"]])}
${box("blue", "Worked sum: adult, 60 kg", `<p>Bag 1: 150 × 60 = 9000 mg = 45 mL of the 200 mg/mL liquid, added to 200 mL, over 1 hour (about 245 mL an hour).<br>Bag 2: 50 × 60 = 3000 mg = 15 mL in 500 mL over 4 hours (about 129 mL an hour).<br>Bag 3: 100 × 60 = 6000 mg = 30 mL in 500 mL over 16 hours (about 33 mL an hour).<br>The national list now holds 2 mL vials of 400 mg,${r(23)} so this patient needs 45 vials. Check the stock before you start.</p>`)}
${box("red", "If a reaction occurs", `<p>Flushing alone: watch. Wheeze, swelling or low pressure: stop the drip, treat as ${P("anaphylaxis-adult", "a severe allergic reaction")}, and restart slowly only when it has settled.${r(25)} Take extra care in asthma. Too much fluid can cause low sodium and fits in small children.${r(25)}</p>`)}
<h3>How good is the evidence for acetylcysteine?</h3>
${tbl(["Study", "Who", "Result"], [
[`US trial, 2009 ${r(8)}`, "173 adults, liver failure not from paracetamol, 72-hour drip", "Alive at 3 weeks: 70% against 66%, no real difference. Alive without transplant: 40% against 27%. Gain only with mild confusion (52% against 30%); in deep coma 9% against 22%"],
[`Child trial, 2013 ${r(9)}`, "184 children", "One-year survival 73% against 82%. Survival without transplant 35% against 53%"],
[`Cochrane, 2020 ${r(10)}`, "Both trials", "Low certainty; effect unclear. The authors say the evidence does not support using it"],
[`Trial review, 2024 ${r(11)}`, "4 trials", "No clear gain overall in deaths or transplant-free survival. Adults alone may have had fewer deaths (borderline)"],
[`Umbrella review, 2026 ${r(13)}`, "5 reviews", "Transplant-free survival better in 4 of 5; deaths mixed"]])}
<p>The US trial ran for 72 hours at other rates. The 21-hour plan above is the paracetamol plan used in Bhutan, which our liver failure page also uses. No study compared them in aflatoxin poisoning.</p>
` },

{ id: "populations", title: "Special groups and long-term harm", html: `
<h3>Hepatitis B and liver cancer</h3>
${tbl(["Exposure", "Odds of liver cancer, against neither " + `${r(14)}`], [
["Aflatoxin alone", "About 6 times"],
["Hepatitis B alone", "About 11 times"],
["Both", "About 73 times (range 36 to 148)"]])}
<ul>
<li>Around 17% of liver cancer was put down to aflatoxin in that work.${r(14)}</li>
<li>So the best protection is ${dr("hepb_vaccine", "hepatitis B vaccine")} at birth and for those not immune, testing of families, and treatment of carriers who need it. See ${P("hepatitis-adult", "hepatitis")} and ${P("hepatitis-b-pregnancy", "hepatitis B in pregnancy")}.</li>
<li>People with cirrhosis or high-risk hepatitis B need ultrasound every 6 months: ${P("hcc-adult", "liver cancer")}.</li>
<li>A healthy person who once ate mouldy food does not need cancer scans.</li></ul>
<h3>Child growth</h3>
<ul>
<li>A pooled analysis linked exposure with lower height for age (−0.17) and 21% higher odds of stunting.${r(16)}</li>
<li>A Tanzanian trial in 52 clusters gave families cleaner flour. Length scores were −1.83 against −1.90, which may be chance, and measured exposure hardly differed. It could not settle the question.${r(17)}</li>
<li>In Uganda a mother's level was linked with lower birth weight, but the baby's level was not linked with growth from 3 to 6 months.${r(19)}</li>
<li>Poor families have more mould and also less food and more infection, so the link may be partly confusion.${r(18)} Treat ${P("stunting-child", "stunting")} with food, feeding advice and infection care first.</li></ul>
${tbl(["Group", "Points"], [
["Pregnant", "Exclude hepatitis E and pregnancy liver disease. Early obstetric and liver review"],
["Breastfeeding", "A little toxin passes into milk. Keep breastfeeding and make the mother's food safe"],
["Hepatitis B carrier", "Higher risk of illness " + r(2) + ". Check if antiviral treatment is needed"],
["Alcohol or old liver disease", "Less reserve; INR may be high already. Compare with old results"],
["Older people", "Fluid overload, infection, late coma signs"],
["Animals", "Toxin in feed passes into milk. Do not use rejected grain as feed"]])}
<p>Points without a reference are practical advice.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
<h3>Worked case: three people from one farmhouse</h3>
<p>In a wet June a man of 34 arrives with 6 days of vomiting, belly pain and dark urine. His eyes are deep yellow. He sleeps by day and answers slowly. His daughter of 9 has vomited for 3 days. His mother has lost her appetite. The family dog died last week. INR is 2.3, ALT 1,400, glucose 48 mg/dL (2.7 mmol/L).</p>
<ol>
<li><b>First action?</b> Glucose IV. At 60 kg: 150 mL of 10% dextrose gives 15 g. Then a drip and hourly checks.</li>
<li><b>What does he have?</b> Acute liver failure: INR 1.5 or more with confusion.</li>
<li><b>Likely causes?</b> Viral hepatitis is the commonest cause of a cluster. But the dog died, and dogs do not catch it from us. Ask about shared food.</li>
<li><b>The clue.</b> They have eaten maize stored damp in plastic under the bed since April.</li>
<li><b>What next?</b> Hepatitis A, B and E tests, acetylcysteine with the 60 kg bags above, vitamin K once, no sedatives, phone JDWNRH.</li>
<li><b>The daughter?</b> INR and glucose now, admit. Acetylcysteine only if she may have had too much paracetamol.</li>
<li><b>The grandmother?</b> Examine, INR, admit or review next day.</li>
<li><b>Public health?</b> Today. Sack sealed and kept. Neighbours who shared the harvest are visited.</li></ol>
${tbl(["Situation", "Approach"], [
["Hepatitis E IgM is positive in one of five", "Both can be present. Still test the grain"],
["Family wants to wash and eat the grain", "No. Washing and cooking leave most of the toxin"],
["Patient awake, INR 3, wants to go home", "No. Coma can come within hours to days"],
["Patient given plasma; INR falls to 1.6", "The number no longer shows liver function. Judge by mind, sugar and lactate"],
["A shopkeeper asks about dusty chilli powder", "Do not sell or eat it. Inform the food authority"]])}
` },

{ id: "complications", title: "Complications and outlook", html: `
${tbl(["Problem", "Clue", "Action"], [
["Low sugar", "Sweating, fits, sleepiness", "Dextrose"],
["Brain swelling", "Agitation, fits, pupils", "Intensive care, mannitol"],
["Bleeding", "Gums, black stool", "Vitamin K, blood products if bleeding"],
["Kidney failure", "Little urine, creatinine up", "Fluids if dry, stop harmful drugs, dialysis"],
["Infection", "Any sudden worsening", "Cultures, antibiotics"],
["Ascites", `Belly swelling within days ${r(4)}`, "Exclude infection of the fluid and vein clot"],
["Later scarring or cancer", "Long exposure, hepatitis B", "Follow-up"]])}
<p><b>Deaths:</b> 16% in Tanzania, 39% in Kenya.${r(2, 3)} We found no good long-term study of survivors.</p>
` },

{ id: "followup", title: "Follow-up and safe storage", html: `
${tbl(["When", "Check"], [
["1 week after discharge", "Mind, appetite, INR, bilirubin, food at home"],
["4 weeks and 3 months", "Liver tests until normal"],
["Once", "HBsAg, anti-HBc and anti-HBs; vaccinate if not immune"],
["If tests stay abnormal at 6 months", "Look for chronic liver disease"]])}
<p>These times are practical; no study sets them.</p>
<h3>Advice for homes in Bhutan</h3>
<ol>
<li><b>Dry fast.</b> Dry maize, chilli and nuts on a clean mat, tarpaulin or raised rack, never on bare soil. Cover at night and in rain.</li>
<li><b>Dry enough.</b> FAO advises 13% water for maize and 7% for groundnut for long storage in hot places.${r(21)} Without a meter: a dry maize grain cracks when bitten and does not dent (farm practice, no source read).</li>
<li><b>Sort.</b> Throw out grains that are mouldy, discoloured, shrivelled or eaten by insects.${r(20)} In Tanzania cleaning before milling went with much lower risk.${r(3)}</li>
<li><b>Store high, dry and airy.</b> Off the floor and away from walls. In Kenya a raised granary was safer than inside the house.${r(2)} Airtight bags work only if the grain is dry first.</li>
<li><b>Use the oldest first.</b> Do not keep grain long, and buy small, fresh amounts.${r(20)}</li>
<li><b>Eat a mix.</b> Rice, wheat, buckwheat, potato, maize and pulses in turn keep the dose from one bad sack low.${r(20)}</li>
<li><b>If a part is mouldy,</b> do not just remove the part you can see in flour, nuts or chilli powder. Discard it all. Do not feed it to animals or brew with it.</li></ol>
<p>Brushing off mould, frying or boiling does not make food safe: the toxin survives most cooking.${r(20)}</p>
<h3>Tell the patient</h3>
<p>Come back at once for sleepiness, confusion, bleeding, dark urine, or vomiting. No alcohol, no herbal liver tonics, and ask before taking any tablet.</p>
` },

{ id: "images", title: "Images", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Jaundice after eating stored grain", [
F.s("Jaundice or vomiting; others ill or animals dead; mouldy maize, nuts or chilli"), F.a,
F.s("Glucose now. INR, liver, kidney and hepatitis tests. Stop the food, keep the sack"), F.a,
F.d("INR 1.5 or more?"), F.a,
F.b([["No", F.s("Admit, daily tests"), F.ok("Improving: home with safe food")], ["Yes", F.d("Any confusion?")]]), F.a,
F.b([["No", F.s("Severe injury: call JDWNRH, INR twice a day")], ["Yes", F.e("Acute liver failure: dextrose, adult acetylcysteine, intensive care, early transplant call")]]), F.a,
F.e("Same day for all: call public health, find others who ate it")])}
` },

{ id: "pearls", title: "Pearls and common mistakes", html: `
${tbl(["Mistake", "Why it harms", "Do this"], [
["Calling every cluster viral", "People keep eating the poison", "Ask about grain and animals"],
["Waiting for a toxin result", "May take weeks or never come", "Act on the story"],
["Throwing the grain away", "Proof and warning lost", "Seal, label, keep"],
["Missing low sugar", "Brain injury", "Test every sleepy patient"],
["Correcting INR with plasma", "Overload; number no longer useful", "Only for bleeding"],
["Routine acetylcysteine in a child", "Trial showed fewer children alive without transplant", "Only if paracetamol is possible"],
["Undiluted or fast acetylcysteine", "Severe reaction", "Bag 1 over a full hour"],
["Blaming short height on mould alone", "Real causes missed", "Full growth check"]])}
<ul><li>Dogs often eat what people eat. Ask about them.</li><li>The hungry months before harvest are when old, damp grain is eaten.</li></ul>
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which moulds and which foods matter most?", "Aspergillus flavus and related moulds, on maize, groundnut and other nuts, chilli and other dry foods.")}
${qa("Student", "Does cooking destroy aflatoxin?", "No. Most of it survives normal cooking.")}
${qa("Student", "Which virus multiplies the cancer risk of aflatoxin?", "Hepatitis B. Both together gave about 73 times the odds in one pooled study.")}
${qa("Intern / MO", "Three people in one house have jaundice. What do you ask about first?", "Shared water and food, especially stored maize or nuts, animal deaths, medicines, herbs and mushrooms. Then check glucose and INR in all three.")}
${qa("Intern / MO", "Define acute liver failure.", "New liver injury with INR 1.5 or more and any confusion, without known liver disease.")}
${qa("Intern / MO", "Acetylcysteine for a 60 kg adult?", "9000 mg over 1 hour, 3000 mg over 4 hours, 6000 mg over 16 hours, each diluted. That is 45 mL, 15 mL and 30 mL of 200 mg/mL.")}
${qa("Intern / MO", "When do you call public health?", "The same day for two or more linked cases, an unexplained liver death, or illness after mouldy grain or animal deaths.")}
${qa("Specialist", "What did the adult trial of acetylcysteine show?", "No clear gain in overall survival (70% against 66%), but more survived without transplant (40% against 27%), mainly with mild confusion. None of this was in aflatoxin poisoning.")}
${qa("Specialist", "Why not use it freely in children?", "In 184 children survival at one year without transplant was 35% on the drug against 53% on dummy.")}
${qa("Specialist", "How strong is the link with stunting?", "Cohorts show a modest link. The cluster trial did not show a clear gain, and exposure hardly differed between groups. Cause is not proved.")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Goessens T, et al. Incidence and mortality of acute aflatoxicosis: a systematic review. Environ Int 2025. <a href="https://doi.org/10.1016/j.envint.2025.109461" target="_blank" rel="noopener">doi</a></li>
<li id="ref-2">Azziz-Baumgartner E, et al. Case–control study of an acute aflatoxicosis outbreak, Kenya, 2004. Environ Health Perspect 2005;113:1779–83. <a href="https://doi.org/10.1289/ehp.8384" target="_blank" rel="noopener">doi</a></li>
<li id="ref-3">Kinyenje E, et al. Aflatoxicosis outbreak and its associated factors in Kiteto, Chemba and Kondoa Districts, Tanzania. PLOS Glob Public Health 2023. <a href="https://doi.org/10.1371/journal.pgph.0002191" target="_blank" rel="noopener">doi</a></li>
<li id="ref-4">Krishnamachari KA, et al. Hepatitis due to aflatoxicosis: an outbreak in Western India. Lancet 1975;1:1061–3. <a href="https://doi.org/10.1016/s0140-6736(75)91829-2" target="_blank" rel="noopener">doi</a></li>
<li id="ref-5">International Agency for Research on Cancer. Mycotoxin control in low- and middle-income countries. IARC Working Group Report 9. Lyon, 2015. <a href="https://publications.iarc.who.int/Book-And-Report-Series/Iarc-Working-Group-Reports/Mycotoxin-Control-In-Low--And-Middle-income-Countries-2015" target="_blank" rel="noopener">link</a></li>
<li id="ref-6">Kumar P, et al. Aflatoxins: a global concern for food safety, human health and their management. Front Microbiol 2017;7:2170. <a href="https://doi.org/10.3389/fmicb.2016.02170" target="_blank" rel="noopener">doi</a></li>
<li id="ref-7">Monger A, et al. The occurrence and human health risk assessment of total and aflatoxin B1 in selected food commodities in Bhutan. Sci Rep 2024. <a href="https://doi.org/10.1038/s41598-024-63677-6" target="_blank" rel="noopener">doi</a></li>
<li id="ref-8">Lee WM, et al. Intravenous N-acetylcysteine improves transplant-free survival in early stage non-acetaminophen acute liver failure. Gastroenterology 2009;137:856–64. <a href="https://doi.org/10.1053/j.gastro.2009.06.006" target="_blank" rel="noopener">doi</a></li>
<li id="ref-9">Squires RH, et al. Intravenous N-acetylcysteine in pediatric patients with nonacetaminophen acute liver failure: a placebo-controlled clinical trial. Hepatology 2013;57:1542–9. <a href="https://doi.org/10.1002/hep.26001" target="_blank" rel="noopener">doi</a></li>
<li id="ref-10">Siu JT, et al. N-acetylcysteine for non-paracetamol (acetaminophen)-related acute liver failure. Cochrane Database Syst Rev 2020;12:CD012123. <a href="https://doi.org/10.1002/14651858.cd012123.pub2" target="_blank" rel="noopener">doi</a></li>
<li id="ref-11">Orban C, et al. No significant beneficial effects of intravenous N-acetylcysteine on patient outcome in non-paracetamol acute liver failure: a meta-analysis of randomized controlled trials. Biomedicines 2024;12:1462. <a href="https://doi.org/10.3390/biomedicines12071462" target="_blank" rel="noopener">doi</a></li>
<li id="ref-12">de Groot ADE, et al. N-acetylcysteine for non-paracetamol-induced acute liver failure in children: a systematic review and meta-analysis. Br J Clin Pharmacol 2026. <a href="https://doi.org/10.1002/bcp.70680" target="_blank" rel="noopener">doi</a></li>
<li id="ref-13">Sultany A, et al. N-acetylcysteine in non-acetaminophen-induced acute liver failure: an umbrella review. J Gastrointestin Liver Dis 2026;35:641–7. <a href="https://doi.org/10.15403/jgld-6965" target="_blank" rel="noopener">doi</a></li>
<li id="ref-14">Liu Y, et al. Population attributable risk of aflatoxin-related liver cancer: systematic review and meta-analysis. Eur J Cancer 2012;48:2125–36. <a href="https://doi.org/10.1016/j.ejca.2012.02.009" target="_blank" rel="noopener">doi</a></li>
<li id="ref-15">Liu Y, Wu F. Global burden of aflatoxin-induced hepatocellular carcinoma: a risk assessment. Environ Health Perspect 2010;118:818–24. <a href="https://doi.org/10.1289/ehp.0901388" target="_blank" rel="noopener">doi</a></li>
<li id="ref-16">Nejad BG, et al. A systematic review with meta-analysis of the relation of aflatoxin B1 to growth impairment in infants/children. BMC Pediatr 2023. <a href="https://doi.org/10.1186/s12887-023-04275-9" target="_blank" rel="noopener">doi</a></li>
<li id="ref-17">Phillips E, et al. The effect of an intervention to reduce aflatoxin consumption from 6 to 18 mo of age on length-for-age z-scores in rural Tanzania: a cluster-randomized trial. Am J Clin Nutr 2025;121:333–42. <a href="https://doi.org/10.1016/j.ajcnut.2024.11.022" target="_blank" rel="noopener">doi</a></li>
<li id="ref-18">Turner PC, Phillips E. The difficulties in demonstrating that aflatoxin reduction improves stunting in developing world regions. Toxins 2026;18:32. <a href="https://doi.org/10.3390/toxins18010032" target="_blank" rel="noopener">doi</a></li>
<li id="ref-19">Ausman LM, et al. Maternal aflatoxin exposure, birth outcomes, and infant growth in Uganda. Am J Trop Med Hyg 2026. <a href="https://doi.org/10.4269/ajtmh.25-0426" target="_blank" rel="noopener">doi</a></li>
<li id="ref-20">World Health Organization. Mycotoxins: fact sheet, 2 October 2023. <a href="https://www.who.int/news-room/fact-sheets/detail/mycotoxins" target="_blank" rel="noopener">link</a></li>
<li id="ref-21">Food and Agriculture Organization. Post-harvest operations and management of foodgrains. FAO Agricultural Services Bulletin 93. <a href="https://www.fao.org/4/T0522E/T0522E09.htm" target="_blank" rel="noopener">link</a></li>
<li id="ref-22">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024: paracetamol poisoning; §4.7 hepatic encephalopathy; §5.5 hypoglycaemia.</li>
<li id="ref-23">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
<li id="ref-24">Ministry of Health, Bhutan. Integrated management of neonatal and childhood illness 2024: §12.4.1 hypoglycaemia.</li>
<li id="ref-25">US prescribing information: acetylcysteine injection, 2022 version (read Jan 2027).</li>
<li id="ref-26">US prescribing information: 50% dextrose injection (read Jan 2027).</li>
<li id="ref-27">US prescribing information: phytonadione injection (read Jan 2027).</li>
<li id="ref-28">US prescribing information: mannitol injection (read Jan 2027).</li>
</ol>` },

{ id: "qc", title: "Quality check", html: `
${tbl(["Item", "Status", "Note"], [
["Read in full or the needed section", "<span class='pass'>Yes</span>", "1, 2, 3, 6, 7, 11, 16, 18, 20, 21, 22, 23, 24, 25, 26, 27, 28"],
["Read as an abstract only", "<span class='flag'>Abstract</span>", "4, 8, 9, 10, 12, 13, 14, 15, 17, 19"],
["Read in a search summary only", "<span class='flag'>Caution</span>", "5 (deaths in India 1974, which differ between reports)"],
["Acetylcysteine dose", "<span class='pass'>Checked</span>", "Bhutan guideline and US label agree on mg/kg and hours; the third bag volume differs and both are shown"],
["One source only", "<span class='flag'>Caution</span>", "Mannitol 0.25 g/kg (US label); child glucose 5 mL/kg (Bhutan child guideline, written for malnutrition); vitamin K speed (US label)"],
["Taken from other pages of this app", "<span class='flag'>Caution</span>", "Adult vitamin K 10 mg (inside the US label range), mannitol 0.5–1 g/kg, paracetamol 2 g limit, lactulose advice"],
["No source", "<span class='flag'>Gap</span>", "Human treatment trials in aflatoxin poisoning; a Bhutan reporting rule; child vitamin K dose; review times"],
["Calculator", "<span class='pass'>Tested</span>", "aflacheck"]], "qc")}
` }
]
});
})();
