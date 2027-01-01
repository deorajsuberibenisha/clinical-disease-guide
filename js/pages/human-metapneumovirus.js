/* Human metapneumovirus, all ages. Batch 467, 1 Jan 2027. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "human-metapneumovirus",
title: "Human Metapneumovirus Infection (hMPV)",
subtitle: "A cold for most, bronchiolitis or pneumonia for some; care is supportive",
age: "All ages", specs: ["paeds", "resp", "id", "medicine", "emerg"],
keywords: ["human metapneumovirus", "hMPV", "HMPV", "metapneumovirus", "MPV", "HMPV virus China", "HMPV India", "viral pneumonia", "bronchiolitis", "cold virus", "winter virus", "RSV-like virus", "viral wheeze", "cough and fever in child", "respiratory virus PCR", "ribavirin"],
related: ["bronchiolitis-child","pneumonia-child","pneumonia-adult","rsv-adult","influenza","covid-19","croup-child","asthma-child","asthma-adult","copd-adult","otitis-child","pards-child","ards-adult","sepsis-child","febrile-neutropenia"],
updated: "1 Jan 2027", review: "Jan 2028", evidenceTo: "Jan 2027",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A common winter and spring virus, a close cousin of RSV. Nearly everyone meets it in childhood and again later. Most people have a cold for about a week. Babies, older people and those with weak lungs, heart or immunity can get bronchiolitis or pneumonia. There is no proven medicine against the virus and no vaccine. Oxygen, fluids and watching are the treatment.</p>
<div class="glance">
<div><h4>Looks like</h4><p>Cough, blocked nose, fever, sometimes wheeze. You cannot tell it from RSV, flu or COVID-19 at the bedside.</p></div>
<div><h4>Who gets sick</h4><ul><li>Babies, above all under 6 months or born early</li><li>Age 65 and over</li><li>Lung, heart or brain disease</li><li>Transplant, cancer treatment</li></ul></div>
<div><h4>Test</h4><p>PCR on a nose swab, only if the answer changes what you do.</p></div>
<div><h4>Oxygen</h4><p>Child: start below 90%, keep above 90%.${r(1)} Adult: aim 94–98%, or 88–92% in COPD.${r(2, 3)}</p></div>
<div><h4>Fluids</h4><p>Small, frequent feeds. Tube feeds if the child tires. Do not overfill.${r(1)}</p></div>
<div><h4>Do not give</h4><p>Routine antibiotics, steroids, ribavirin or ${dr("salbutamol")}.</p></div>
<div><h4>Admit</h4><p>Pauses in breathing, SpO₂ below 90%, hard breathing, poor feeding, or a danger sign.</p></div>
</div>
${box("red", "Danger signs: treat and send", `<ul>
<li>Child: cannot drink, vomits everything, fits, very sleepy, grunting, blue, stridor when calm, pauses in breathing.</li>
<li>Adult: confused, breathing 30 or more a minute, low blood pressure, SpO₂ below 92%.</li>
<li>Baby under 2 months with fever or fast breathing: always admit. See ${P("sepsis-child", "sepsis in children")}.</li></ul>`)}
${box("bt", "Bhutan note", `<p>The STG does not name this virus, and no Bhutan count was found. Use the national child pneumonia and bronchiolitis steps: they fit, because treatment depends on breathing and oxygen, not on which virus it is. At height, normal oxygen readings are lower; compare with a healthy person in the same place. Ask the Royal Centre for Disease Control whether its respiratory PCR panel includes hMPV.</p>`)}
` },

{ id: "overview", title: "What it is and how common", html: `
<p>Human metapneumovirus (hMPV) was first found in 2001. It belongs to the same family as RSV. It is not new, and the rise reported from China in early 2025 was judged to be within the usual winter range.${r(6)}</p>
<h3>In children</h3>
<ul>
<li>World estimate for 2018, under 5 years: 14.2 million chest infections, 643,000 hospital stays and 16,100 deaths.${r(4)}</li>
<li>More than half of the hospital stays (58%) were under 1 year. Nearly two thirds of hospital deaths were under 6 months, mostly in poorer countries.${r(4)}</li>
<li>In the United States it was found in 6% of children under 5 in hospital with a chest infection or fever. Most had been healthy before.${r(5)}</li></ul>
<h3>In India</h3>
<ul>
<li>National surveillance from January to April 2025: 59 of 4,149 hospital patients with severe chest infection had it (1.4%). These samples had first tested negative for flu, COVID-19 or RSV. About 6 in 10 were under 2 years. One in three needed oxygen, one in five intensive care. Three of 54 with a known result died.${r(6)}</li>
<li>Older Indian studies in children found it in 2.5 to 25.7%, depending on place and season. It has been known there since 2003.${r(7)}</li></ul>
<h3>In older people</h3>
<ul>
<li>About 473,000 hospital stays a year worldwide at 65 and over (2019).${r(8)}</li>
<li>In a Canadian study, 2.4% of 212 middle-aged and older adults in hospital died. Most needed oxygen: 81% of frail and 63% of non-frail people.${r(9)}</li></ul>
<h3>Season and spread</h3>
<p>Winter and spring in cool countries. It spreads by droplets, close contact and hands that touched a dirty surface. People can catch it again.${r(10)} In a United States community study the peak was January to March, the busiest age was 2 to 4 years, and one in three cases had another case at home within a week.${r(11)}</p>
` },

{ id: "patho", title: "How it makes you ill", html: `
${F.chart("From nose to lung", [
F.s("Virus on droplets or hands reaches nose or eyes"), F.a,
F.s("Grows in the lining of the nose: cold, sore throat, fever"), F.a,
F.b([["Most people", F.ok("Immune system clears it in about a week")], ["Babies, old or weak", F.s("Moves down to the small airways"), F.s("Swelling, mucus, dead cells block the tubes"), F.e("Wheeze, low oxygen, tiredness")]]), F.a,
F.e("A few: bacterial pneumonia on top, or a flare of asthma, COPD or heart failure")])}
<ul>
<li><b>Why babies suffer:</b> their tubes are so narrow that a little swelling blocks them.</li>
<li><b>Why it comes back:</b> protection after infection is partial and fades. Later attacks are usually milder.</li>
<li><b>Time from contact to illness:</b> about 4 to 6 days is quoted in a French study.${r(12)} A careful 2009 review found too little data to give a firm figure.${r(13)}</li></ul>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Question", "Positions", "What this page does"], [
["Oxygen level in a child", "Bhutan IMNCI: below 90%, or severe distress.<br>Our bronchiolitis page notes that NICE uses 92% at 6 weeks and over.", "Start below 90% or if very distressed. Keep above 90%."],
["Nebulised adrenaline or 3% saline", "Bhutan IMNCI says either may be tried in hospital. Our bronchiolitis page, from American and British guidance, says not as routine.", "Not routine. If the consultant tries one, check after the first dose and stop if it did nothing."],
["Salbutamol", "Bhutan IMNCI: try in severe disease with a family story of allergy, go on only if it helps.", "One trial in a wheezy child over 1 year or with asthma. Not for every baby."],
["Mask and isolation", "CDC row for hMPV: contact plus standard precautions. A companion table adds droplet care for a young child with a chest infection until flu and adenovirus are ruled out.", "Gloves, gown and mask until you know the germ; then contact care, with a mask when close."],
["Ribavirin", "Once used in transplant units. Stanford stopped the inhaled form after finding no proof. A lung transplant review found a weak, uncertain sign of benefit for late lung damage.", "Not recommended outside a transplant team."]])}
<p>Sources: ${r(1, 10, 14, 15, 16)} and our ${P("bronchiolitis-child", "bronchiolitis")} page.</p>
` },

{ id: "presentation", title: "Symptoms and signs", html: `
${tbl(["Group", "What you see"], [
["Healthy older child or adult", "Cough, blocked nose, sore throat, fever, tiredness"],
["Baby", "Cold for a few days, then fast breathing, chest pulling in, wheeze or crackles, poor feeding, sleepless. Under 2 months: may only stop breathing for seconds, or go quiet"],
["Toddler", "High fever, cough, wheeze, ear pain, or barking cough with noisy breathing in: " + P("croup-child", "croup")],
["Asthma or COPD", "A flare that does not fit the usual trigger"],
["Older adult", "Breathless, cough, weak, confused. Fever may be absent"],
["Weak immunity", "A simple cold that turns into pneumonia days later"]])}
<h3>How often</h3>
<ul>
<li>India, severe cases: cough 95%, fever 88%, breathless 58%.${r(6)}</li>
<li>United States, community: cough 80%, blocked nose 72%. Under 1% needed hospital or emergency care.${r(11)}</li>
<li>French adults in hospital, middle age 74: breathless 86%, cough 85%. Pneumonia in 42%, bronchitis in 20%, COPD flare in 16%.${r(12)}</li></ul>
<h3>Examine in this order</h3>
<ol>
<li>Look from a distance: colour, effort, alertness, can the baby suck?</li>
<li>Count breaths for a full minute while calm. Fast is 60 or more under 2 months, 50 or more at 2–11 months, 40 or more at 1–5 years.</li>
<li>SpO₂ on a warm hand or foot.</li>
<li>Chest pulling in, grunting, wheeze, one-sided crackles.</li>
<li>Wet nappies or urine in the last 12 hours, dry mouth, sunken eyes.</li>
<li>Ears and throat. Neck stiffness if drowsy.</li></ol>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Illness", "Clue", "What to do"], [
["RSV, flu, COVID-19, other viruses", "No sure clue. Flu: sudden high fever and aches", "Test if it changes care: " + P("influenza", "influenza") + ", " + P("covid-19", "COVID-19") + ", " + P("rsv-adult", "RSV in adults")],
["Bacterial pneumonia", "Very ill, high fever, one-sided crackles, lobe white on X-ray", P("pneumonia-child", "child") + ", " + P("pneumonia-adult", "adult")],
["Asthma", "Repeated wheeze, eczema, works at once with salbutamol", P("asthma-child", "child") + ", " + P("asthma-adult", "adult")],
["Whooping cough", "Long fits of cough, red face, vomiting; baby stops breathing", "PCR, macrolide"],
["Foreign body", "Sudden choking, one-sided wheeze, no fever", "X-ray, bronchoscopy"],
["Heart failure in a baby", "Sweats with feeds, big liver, murmur, poor growth", "X-ray, echo"],
["Heart failure in an older adult", "Swollen legs, wakes breathless. The virus can trigger it", "X-ray, ECG"],
["Tuberculosis", "Cough over 2 weeks, weight loss, contact", "Xpert"],
["Sepsis", "Cold skin, sleepy, slow capillary refill", P("sepsis-child", "sepsis") + " steps now"]])}
` },

{ id: "invest", title: "Tests", html: `
<p><b>Most people need none.</b> The decision to admit comes from the breathing, the oxygen and the feeding.</p>
${tbl(["Test", "When", "Notes"], [
["SpO₂", "Everyone with cough and fast breathing", "Repeat after a feed and during sleep"],
["PCR on a nose or throat swab", "Hospital patients, outbreaks, weak immunity, intensive care", "Best test. Antigen tests exist but PCR is preferred" + r(10)],
["Flu and COVID-19 test", "If treatment or isolation would change", "These two have medicines; hMPV does not"],
["Chest X-ray", "Severe, one-sided signs, not better in 48 hours", "Not for simple bronchiolitis: patchy shadows lead to needless antibiotics"],
["CBC, CRP, blood culture", "Sick, septic, under 2 months, or weak immunity", "Cannot reliably separate virus from bacteria"],
["Electrolytes, glucose", "Poor feeding, IV fluids, drowsy", "Look for low sodium"],
["Blood gas", "Tiring, very high oxygen need", "Rising CO₂ means exhaustion"]])}
<h3>Reading a positive result</h3>
<ul>
<li>It explains a cough and fever. It rarely sits in well people: 1% of healthy children had it, against 6–7% of sick ones.${r(5)}</li>
<li>It does not rule out a second germ. In an Italian study of 312 children in hospital, another germ was found in 47%, mostly without making the illness worse.${r(17)}</li>
<li>The swab can stay positive after recovery. Do not repeat it to let someone go home.</li></ul>
<p>The last point is practical advice.</p>
` },

{ id: "staging", title: "How sick, and where to care", html: `
${tbl(["Level", "Child", "Adult", "Place"], [
["Mild", "No fast breathing, feeds well, SpO₂ 92% or more", "Talks in full sentences, SpO₂ 94% or more", "Home, with written warning signs"],
["Moderate", "Fast breathing or chest pulling in, feeds 50–75% of normal, SpO₂ 90–91%", "Breathless on walking, SpO₂ 92–93%, heart or lung disease", "Watch for some hours or admit"],
["Severe", "Any danger sign, pauses in breathing, SpO₂ below 90%, feeds under half", "Breathing 30 or more, SpO₂ below 92%, confused, low pressure", "Admit, oxygen now"],
["Failing", "Tiring, sleepy, SpO₂ under 90% on prongs", "Cannot speak, drowsy, needs a reservoir mask", "High-flow, CPAP or ventilator; refer"]])}
<p>The cut-offs for children follow our ${P("bronchiolitis-child", "bronchiolitis")} and ${P("pneumonia-child", "pneumonia")} pages. The mild and moderate lines are a working guide, not a tested score.</p>
<h3>Lower your threshold to admit</h3>
<ul>
<li>Under 3 months, or born before 37 weeks. In a German study 25% of hospital cases were born early against 6% of those seen outside.${r(18)}</li>
<li>Heart, lung, nerve, muscle or genetic disease. In Korea, 86% of children in intensive care had another illness.${r(19)}</li>
<li>Dry, or moderate to severe hard breathing at first look: both predicted a long stay.${r(17)}</li>
<li>Transplant, cancer treatment, high-dose steroid.</li>
<li>Older adult with a fast pulse or any confusion: both predicted a bad course.${r(12)}</li>
<li>Lives far away, no transport, no phone.</li></ul>
<div class="calc" data-calc="hmpvcare"></div>
` },

{ id: "manage", title: "Treatment step by step", html: `
<h3>At home</h3>
<ol>
<li>Fluids often. Breastfeed more often, for shorter times.</li>
<li>${dr("paracetamol")} for fever with discomfort. No aspirin in children.</li>
<li>Salt-water nose drops before feeds and sleep.</li>
<li>No antibiotic, no cough syrup for small children, no steroid.</li>
<li>Look again in 2 days if under 1 year, or at once with any warning sign.</li></ol>
<h3>In hospital: a child</h3>
${tbl(["Step", "What to do"], [
["1. First 10 minutes", "Head slightly up, clear the nose gently, SpO₂, count breaths, glucose if drowsy"],
["2. Oxygen", "Below 90% or severe distress. Nasal prongs: 0.5 L a minute low, 0.5–1 moderate, 1–2 L high. Aim above 90%" + r(1)],
["3. Feeding", "Takes half or more: small feeds every 2 hours. Less than half, or tires: breast milk by stomach tube, slowly. Breathing so hard that food may be inhaled: IV fluid"],
["4. IV fluid, if needed", "Day total: 100 mL/kg for the first 10 kg, 50 mL/kg for the next 10 kg, 25 mL/kg after that" + r(1) + ". Count all feeds and drug fluids in this total. Use a salt-containing fluid with glucose, check sodium daily, do not overfill"],
["5. Shock only", "10 mL/kg boluses, look after each, as on the sepsis page"],
["6. Watch", "Breaths and SpO₂ at least every 3 hours" + r(1) + "; every hour if on oxygen and working hard"],
["7. Not better", "High-flow oxygen or CPAP if the unit can do it safely. Call early: " + P("pards-child", "severe lung failure in children")],
["8. Stop oxygen", "Stable and above 90% in air for a few minutes; check again after 30 minutes" + r(1)]])}
<p><b>Worked sum, 8 kg baby:</b> 8 × 100 = 800 mL a day, about 33 mL an hour. <b>Child of 14 kg:</b> 1000 + 4 × 50 = 1200 mL a day = 50 mL an hour.</p>
<p><b>Fluid by tube in the same baby:</b> 800 mL a day in 12 feeds is about 67 mL every 2 hours. Give less at first if the chest is very tight.</p>
<h3>In hospital: an adult</h3>
${tbl(["Step", "What to do"], [
["1. Oxygen", "Aim 94–98%. Prongs 2–6 L a minute or simple mask 5–10 L. Below 85%: reservoir mask 15 L a minute, then turn down" + r(2)],
["2. COPD or risk of high CO₂", "Aim 88–92%. Prongs 1–2 L a minute or 24% Venturi mask at 2–3 L. Blood gas" + r(2)],
["3. Fluids", "Drink if able. IV only if dry or in shock. Old hearts drown easily: listen to the lung bases each day"],
["4. Treat the flare", P("copd-adult", "COPD") + ", " + P("asthma-adult", "asthma") + " or heart failure as usual. Steroids are for asthma or COPD, not for the virus"],
["5. Bacteria too?", "See below. Ask each day: can the antibiotic stop?"],
["6. Clots and delirium", "Sit out, walk, glasses, hearing aid. Heparin prevention if in bed and no bleeding"],
["7. Getting worse", "Non-invasive support, intensive care: " + P("ards-adult", "ARDS")]])}
<h3>When to add an antibiotic</h3>
<p>Only for signs of bacteria: looks septic, one lobe white on X-ray, pus-like sputum with high fever, fever that came back after getting better, or empyema. In India 69% of severe cases were given antibiotics, in France 81%.${r(6, 12)} In the French adults bacteria were found in 29%, though over half of those were only mixed growth.${r(12)}</p>
${tbl(["Who", "First choice in Bhutan", "If no better at 48 hours"], [
["Child, severe pneumonia", dr("ampicillin") + " 50 mg/kg IV every 6 hours and " + dr("gentamicin") + " 5–7.5 mg/kg once a day. If well after 5 days, oral amoxicillin 25 mg/kg twice a day to a total of 7–10 days" + r(1), dr("ceftriaxone") + " 80 mg/kg once a day for 7–10 days" + r(1) + ". Our pneumonia page sets a max of 2 g"],
["Child, pneumonia at home", dr("amoxicillin") + " twice a day for 5 days: our pneumonia page uses the WHO dose, 40 mg/kg. Bhutan IMNCI 2025 prints 25 mg/kg. Max 1 g a dose. See " + P("pneumonia-child", "the pneumonia page"), "Admit"],
["Adult, short of breath", dr("ampicillin") + " 1 g IV every 6 hours and " + dr("gentamicin") + " 80 mg once a day" + r(20), "Wider choice by severity: " + P("pneumonia-adult", "adult pneumonia")],
["Adult, mild", dr("amoxicillin") + " 500 mg three times a day for 7 days" + r(20), "Review the diagnosis"]])}
<p>The STG gentamicin dose for adults (80 mg) is low by weight: the Bhutan formulary prints 5–7 mg/kg once a day.${r(22)} Check kidney function and ask the senior. The STG gives no number of days for the injections.</p>
<h3>No proven antiviral</h3>
<p>CDC lists none.${r(10)} ${P("influenza", "Flu medicine")} does not work on hMPV. If flu is possible and the patient is severely ill, treat for flu until the test is back. Immune globulin and ribavirin in transplant patients are specialist decisions without good proof.${r(15, 16, 21)}</p>
<h3>Bhutan levels</h3>
${tbl(["Place", "Job"], [
["PHC", "Classify by IMNCI, give oxygen, first dose if severe pneumonia, teach the mother, refer danger signs"],
["10-bedded and district hospital", "Oxygen, tube feeding, IV fluids, X-ray, antibiotics if bacteria likely. Refer if oxygen need rises, pauses in breathing, or the child tires"],
["Regional referral hospital and JDWNRH", "High-flow, CPAP, ventilator, PCR, intensive care"]])}
<p>Going by road over a high pass lowers oxygen. Take more cylinders than you think and a working pulse oximeter. Keep the baby warm and the stomach not too full. (Practical advice.)</p>
` },

{ id: "drugs", title: "Medicines and doses", html: `
${tbl(["Drug", "Child", "Adult", "Limits and warnings"], [
[dr("paracetamol"), "15 mg/kg every 6 hours by mouth" + r(1), "0.5–1 g every 4–6 hours" + r(22), "Child: max 4 doses a day = 60 mg/kg, and never over 1 g a dose. Adult: max 4 g a day; 3 g if the liver is at risk. IV over 15 minutes" + r(22)],
[dr("ampicillin"), "50 mg/kg IV or IM every 6 hours" + r(1), "1 g IV every 6 hours" + r(20), "Child: 200 mg/kg a day in all. No single dose over 2 g, the highest adult dose in the Bhutan formulary" + r(22) + ". Not in penicillin allergy. Into a vein over 10–15 minutes: faster can cause fits" + r(26)],
[dr("gentamicin"), "5–7.5 mg/kg once a day" + r(1), "80 mg once a day" + r(20) + "; formulary 5–7 mg/kg once a day" + r(22), "Once-daily dose as a drip; 80 mg may go slowly over at least 3 minutes. Most 7 days. Kidney and ear damage: less often in kidney disease. Not in myasthenia. No child ceiling is printed: in a heavy child ask the pharmacist and measure a level. Recheck the need at 48 hours" + r(22)],
[dr("ceftriaxone"), "80 mg/kg once a day" + r(1), "See " + P("pneumonia-adult", "adult pneumonia"), "Child max 2 g for pneumonia. As a drip over 30 minutes. Not in a jaundiced newborn, not with calcium drips"],
[dr("amoxicillin"), "40 mg/kg twice a day, 5 days (WHO). Bhutan IMNCI 2025: 25 mg/kg", "500 mg three times a day, 7 days" + r(20), "Child max 1 g a dose. Penicillin allergy"],
[dr("salbutamol"), "One trial if wheeze with asthma or allergy", "For asthma or COPD wheeze", "Doses on the " + P("asthma-child", "asthma") + " pages. Stop if no help after the first doses"]])}
<p><b>Worked sums, child 12 kg:</b> paracetamol 15 × 12 = 180 mg, up to 4 times a day. The Bhutan-list syrup is 250 mg in 5 mL, so this is 3.6 mL; of a 125 mg in 5 mL syrup it would be 7.2 mL. Read the bottle. Ampicillin 50 × 12 = 600 mg every 6 hours. Gentamicin 7.5 × 12 = 90 mg once a day.</p>
<p>The 1 g child limits for paracetamol and amoxicillin are adult single doses, used here as a ceiling.</p>
<h3>What not to give</h3>
<ul>
<li><b>Ribavirin:</b> not in the Bhutan 2025 medicines list, no proof, harms an unborn baby.</li>
<li><b>Steroids:</b> only for croup, asthma or COPD.</li>
<li><b>Codeine or sedating cough syrup:</b> can stop a small child's breathing.</li>
<li><b>Antibiotic "to be safe":</b> diarrhoea, rash, resistance, no gain.</li></ul>
` },

{ id: "populations", title: "Babies, older people, weak immunity, pregnancy", html: `
<h3>Babies</h3>
<ul>
<li>Highest hospital rate is under 6 months: about 3 in 1000 babies a year in the United States.${r(5)}</li>
<li>Pauses in breathing can be the first sign under 2 months. Admit and monitor.</li>
<li>In an Italian study, 68% of children in hospital needed oxygen and 11% intensive care. Babies had harder breathing; older children more often had another illness.${r(17)}</li></ul>
<h3>Older adults</h3>
<ul>
<li>They come as a fall, confusion or heart failure. Test in winter outbreaks in care homes and monasteries.</li>
<li>Frail people stay twice as long in hospital: 8 days against 4.${r(9)}</li>
<li>A pooled study of 94 reports: 12% of patients needed intensive care, 8% a ventilator, 3% died in hospital; 6% of adults died.${r(23)}</li></ul>
<h3>Weak immunity</h3>
<ul>
<li>Over half of infected adults with weak immunity needed hospital in pooled studies.${r(24)}</li>
<li>After a bone marrow transplant, death is uncommon while the virus stays in the nose and much higher once it is in the lungs.${r(21)}</li>
<li>After a lung transplant, one in five may lose lung function in the next 6 to 12 months after this kind of infection.${r(16)}</li>
<li>Any fever with low neutrophils: antibiotics within the hour, whatever the swab shows: ${P("febrile-neutropenia", "febrile neutropenia")}.</li>
<li>Ask the transplant or cancer team about delaying treatment or lowering immune drugs.</li></ul>
<h3>Pregnancy</h3>
<p>Mostly mild. A few women with asthma, obesity, diabetes or kidney disease had severe pneumonia in the second or third part of pregnancy. Slower growth of the baby is possible but not proved.${r(25)} Keep her SpO₂ up; call obstetrics early.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
<h3>Worked case: the baby who stopped finishing her milk</h3>
<p>February, district hospital. A 5-month-old girl, 7 kg, born at 34 weeks. Four days of runny nose and cough, fever 38.4 °C. Today she takes a third of her usual milk. Breaths 62 a minute, chest pulling in, fine crackles and wheeze on both sides, SpO₂ 87%. One wet nappy since morning. The brother had a cold last week.</p>
<ol>
<li><b>How sick?</b> Severe: SpO₂ below 90%, fast breathing, feeding under half, born early.</li>
<li><b>First action?</b> Prongs 0.5–1 L a minute, clear the nose, head up. SpO₂ rises to 94%.</li>
<li><b>Fluids?</b> 7 × 100 = 700 mL a day. By stomach tube: about 58 mL of breast milk every 2 hours. Start with smaller amounts if the belly or breathing worsens.</li>
<li><b>Antibiotic?</b> Both sides, wheeze, looks alert, temperature modest: this is bronchiolitis. None for now. Look again in the evening and at 48 hours.</li>
<li><b>Salbutamol?</b> Not routine at 5 months.</li>
<li><b>Result.</b> The referral laboratory reports hMPV. Nothing changes except where she sleeps: with other hMPV babies or alone.</li>
<li><b>Day 3.</b> SpO₂ 93% in air, feeds three quarters. Oxygen off, checked at 30 minutes and through a sleep. Home the next day.</li></ol>
<h3>Other traps</h3>
${tbl(["Situation", "What to do"], [
["Man of 74 with COPD, SpO₂ 84%, drowsy after high oxygen", "Turn to 88–92%, blood gas, non-invasive support"],
["Child better on day 4, then high fever again on day 6", "Think bacterial pneumonia or ear infection. Examine, X-ray, treat"],
["hMPV positive and neck stiff, fits", "Do not stop at the swab. Brain infection steps. One encephalitis was seen in the Indian series" + r(6)],
["Parents frightened by the news", "Explain it is an old, common virus. Show them the warning signs"],
["Whole nursery coughing", "Hands, space, no sharing of cups, sick children home. Report the cluster"]])}
` },

{ id: "complications", title: "Complications and outlook", html: `
${tbl(["Problem", "Who", "What to do"], [
["Ear infection", "Toddlers", P("otitis-child", "otitis media")],
["Bacterial pneumonia, empyema", "Any", "Antibiotic, ultrasound, drain pus"],
["Breathing failure", "Babies, old, weak", "High-flow, CPAP, ventilator"],
["Asthma or COPD flare", "Known lung disease", "Usual flare care"],
["Heart failure or irregular pulse", "Older adults", "ECG, careful fluids"],
["Low sodium", "On IV fluid", "Check daily, cut free water"]])}
<h3>How long</h3>
<ul>
<li>Most people are better in about a week. Cough can last 2 to 3 weeks.</li>
<li>Korean children in intensive care: 5 of 28 died, nearly all intensive care patients having another disease.${r(19)}</li>
<li>Death is rare in healthy children where oxygen is available. Most child deaths in the world are in babies in places without it.${r(4)}</li></ul>
<p>The times for recovery are general experience with this kind of virus, not from a counted hMPV study.</p>
` },

{ id: "followup", title: "Going home, family talk and infection control", html: `
<h3>Ready to go home</h3>
<ul>
<li>Child: SpO₂ 90% or more in air for 4 hours including a sleep, feeds more than half to three quarters, parents know the signs. Same rule as our ${P("bronchiolitis-child", "bronchiolitis")} page.</li>
<li>Adult: at usual oxygen level, walking, eating, flare treated.</li>
<li>Review in 1–2 days if under 3 months or sent home on the edge; otherwise if not better in a week.</li></ul>
<h3>What to tell families</h3>
${box("green", "Words you can use", `<ul>
<li>"This is a common cold virus. It is not new. Most children are better in about a week, though the cough stays longer."</li>
<li>"There is no medicine that kills it. Antibiotics do not work on viruses. Rest, milk and time do."</li>
<li>"Small feeds, more often. Count the wet nappies."</li>
<li>"No smoke in the house: no cigarettes, and keep the baby away from the wood stove smoke."</li>
<li>"Keep grandparents and new babies away from coughs. Wash hands. Cover the mouth."</li>
<li>"Back to school when the fever is gone for a day and the child can eat and play."</li></ul>`)}
${box("red", "Come back at once if", `<ul>
<li>Fast or hard breathing, ribs pulling in, grunting, pauses, blue lips.</li>
<li>Drinks less than half, no urine for 12 hours, very sleepy, a fit.</li>
<li>Fever returns after getting better, or any fever under 2 months.</li>
<li>Adult: confused, breathless at rest, chest pain.</li></ul>`)}
<h3>In the ward</h3>
<ul>
<li>CDC: contact and standard precautions for as long as the person is ill.${r(14)} Gloves and gown for touch, clean hands before and after, mask when close to a cough.</li>
<li>Single room, or beds of the same virus together, at least 1 metre apart.</li>
<li>Own stethoscope, thermometer and toys. Wipe cot rails, prongs and oximeter clips.</li>
<li>Staff with a cold stay away from newborns and cancer patients.</li></ul>
<h3>Prevention</h3>
<p>No vaccine yet.${r(10)} Breastfeeding, clean air at home, hand washing and up-to-date pneumococcal, Hib, flu and measles vaccines lower the harm from any chest infection. RSV vaccines and antibodies do not cover hMPV.</p>
<p>Bed spacing, return to school and review times are practical advice; local rules may differ.</p>
` },

{ id: "images", title: "Images", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Cough and fever in the cold season", [
F.s("Look, count breaths for one minute, SpO₂, ask about feeding"), F.a,
F.d("Danger sign, or SpO₂ below 90% (adult below 92%)?"), F.a,
F.b([["Yes", F.e("Oxygen, admit, treat shock, call for help")], ["No", F.d("Hard breathing, poor feeding, under 3 months, other illness?")]]), F.a,
F.b([["Yes", F.s("Watch or admit: feeds, oxygen if it falls")], ["No", F.ok("Home, fluids, paracetamol, warning signs")]]), F.a,
F.d("Septic, one lobe white, or fever came back?"), F.a,
F.b([["Yes", F.s("Pneumonia antibiotics, review at 48 hours")], ["No", F.s("No antibiotic")]]), F.a,
F.ok("PCR only if it changes care. hMPV found: no extra drug, contact precautions")])}
` },

{ id: "pearls", title: "Pearls and common mistakes", html: `
${tbl(["Mistake", "Why it harms", "Do this"], [
["Treating the swab, not the child", "A positive test does not tell how sick", "Breathing, oxygen, feeding"],
["Antibiotic for every viral chest", "Side effects, resistance", "Only with signs of bacteria"],
["Full drip plus full feeds", "Wet lungs, low sodium", "Count everything in the day total"],
["High oxygen in COPD", "CO₂ rises, patient sleeps and stops breathing", "88–92%"],
["Sending a 6-week-old home on day 2", "Worst days are often 3 to 5", "Admit or see every day"],
["Calling it RSV without a test", "Wrong bed-mate in the ward", "Say \"viral bronchiolitis\""],
["Telling families it is a deadly new virus", "Fear, needless travel", "Old virus, clear warning signs"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which virus is hMPV most like?", "RSV. Same family, same season, same illness: cold, bronchiolitis, pneumonia.")}
${qa("Student", "Name three groups at risk of severe illness.", "Young babies, people of 65 and over, and people with weak immunity or heart or lung disease.")}
${qa("Student", "Is there a vaccine or a medicine against it?", "No. Treatment is supportive.")}
${qa("Intern / MO", "A 9 kg child cannot feed. What is the day total of fluid?", "9 × 100 = 900 mL, about 38 mL an hour, counting feeds and drug fluids. Use a stomach tube first if safe.")}
${qa("Intern / MO", "Child, SpO₂ 88%. How do you start oxygen?", "Nasal prongs 0.5–1 L a minute, up to 2 L, aiming above 90%. Clear the nose and recheck.")}
${qa("Intern / MO", "hMPV is positive. When do you still give an antibiotic?", "Septic look, one-lobe pneumonia, pus, or fever that returns after improvement. Review at 48 hours.")}
${qa("Intern / MO", "COPD, SpO₂ 82%, hMPV positive. Target?", "88–92%, with a blood gas. Treat the COPD flare.")}
${qa("Specialist", "What is the evidence for ribavirin?", "Weak. One transplant centre stopped the inhaled form for lack of proof. A lung transplant review found an uncertain trend (odds ratio 0.61, range 0.27–1.18) against later lung damage.")}
${qa("Specialist", "Why does finding a second virus matter little in most children?", "In 312 Italian children, 47% had another germ and the illness was no worse overall.")}
${qa("Specialist", "What precautions does CDC list for hMPV?", "Contact plus standard, for the length of the illness, with a mask as standard care. Add droplet care while the cause is unknown in a young child.")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Ministry of Health, Bhutan. Hospital Based IMNCI, 3rd ed. October 2024: oxygen, severe pneumonia, bronchiolitis, fever, fluids. <a href="https://moh.gov.bt/wp-content/uploads/2025/01/Hospital-Based-IMNCI-3rd-edition-2024.pdf" target="_blank" rel="noopener">moh.gov.bt (PDF)</a></li>
<li id="ref-2">O'Driscoll BR, et al. British Thoracic Society guideline for oxygen use in adults in healthcare and emergency settings. BMJ Open Respir Res 2017;4:e000170. <a href="https://doi.org/10.1136/bmjresp-2016-000170" target="_blank" rel="noopener">doi</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines Formulary 2022: oxygen.</li>
<li id="ref-4">Wang X, et al. Global burden of acute lower respiratory infection associated with human metapneumovirus in children under 5 years in 2018. Lancet Glob Health 2021;9:e33–43. <a href="https://doi.org/10.1016/S2214-109X(20)30393-4" target="_blank" rel="noopener">doi</a></li>
<li id="ref-5">Edwards KM, et al. Burden of human metapneumovirus infection in young children. N Engl J Med 2013;368:633–43. <a href="https://doi.org/10.1056/NEJMoa1204630" target="_blank" rel="noopener">doi</a></li>
<li id="ref-6">Vijay N, et al. Trends of severe human metapneumovirus infections in India. BMC Infect Dis 2026;26:1695. <a href="https://doi.org/10.1186/s12879-026-13958-4" target="_blank" rel="noopener">doi</a></li>
<li id="ref-7">Mathew G, et al. Burden of human metapneumovirus in India. Indian J Community Med 2026;51(Suppl 2):S269–75. <a href="https://doi.org/10.4103/ijcm.ijcm_550_25" target="_blank" rel="noopener">doi</a></li>
<li id="ref-8">Kulkarni D, et al. Global hospitalisation burden of human metapneumovirus in older adults. Lancet Healthy Longev 2025;6:100679. <a href="https://doi.org/10.1016/j.lanhl.2024.100679" target="_blank" rel="noopener">doi</a></li>
<li id="ref-9">Pott H, et al. Human metapneumovirus among middle-aged and older adults hospitalized with acute respiratory infection. J Infect Dis 2025;232(Suppl 1):S69–77. <a href="https://doi.org/10.1093/infdis/jiaf083" target="_blank" rel="noopener">doi</a></li>
<li id="ref-10">US Centers for Disease Control and Prevention. About human metapneumovirus. <a href="https://www.cdc.gov/human-metapneumovirus/about/index.html" target="_blank" rel="noopener">cdc.gov</a></li>
<li id="ref-11">CDC. Human metapneumovirus in a community cohort. MMWR 2025;74(11). <a href="https://www.cdc.gov/mmwr/volumes/74/wr/mm7411a2.htm" target="_blank" rel="noopener">cdc.gov</a></li>
<li id="ref-12">Philippot Q, et al. Human metapneumovirus infection is associated with a substantial morbidity and mortality burden in adult inpatients. Heliyon 2024;10:e33231. <a href="https://doi.org/10.1016/j.heliyon.2024.e33231" target="_blank" rel="noopener">doi</a></li>
<li id="ref-13">Lessler J, et al. Incubation periods of acute respiratory viral infections. Lancet Infect Dis 2009;9:291–300. <a href="https://doi.org/10.1016/S1473-3099(09)70069-6" target="_blank" rel="noopener">doi</a></li>
<li id="ref-14">CDC. Isolation precautions, Appendix A: type and duration. <a href="https://www.cdc.gov/infection-control/hcp/isolation-precautions/appendix-a-type-duration.html" target="_blank" rel="noopener">cdc.gov</a>; <a href="https://www.cdc.gov/infection-control/hcp/isolation-precautions/appendix-a-table-2.html" target="_blank" rel="noopener">Table 2</a></li>
<li id="ref-15">Stanford Health Care. Stopping inhaled ribavirin for metapneumovirus and parainfluenza (meeting abstract). Open Forum Infect Dis 2017;4(Suppl 1):S492. <a href="https://europepmc.org/article/PMC/PMC5631114" target="_blank" rel="noopener">Europe PMC</a></li>
<li id="ref-16">de Zwart A, et al. RSV, human metapneumovirus and parainfluenza virus infections in lung transplant recipients. Clin Infect Dis 2022;74:2252–60. <a href="https://doi.org/10.1093/cid/ciab969" target="_blank" rel="noopener">doi</a></li>
<li id="ref-17">Sgubbi S, et al. Clinical features and predictors of severity in children hospitalized with human metapneumovirus. Pediatr Infect Dis J 2026;45:957–63. <a href="https://doi.org/10.1097/INF.0000000000005295" target="_blank" rel="noopener">doi</a></li>
<li id="ref-18">Borgmann J, et al. Disease spectrum of human metapneumovirus infections in infants and young children. Pediatr Infect Dis J 2026;45:578–82. <a href="https://doi.org/10.1097/INF.0000000000005166" target="_blank" rel="noopener">doi</a></li>
<li id="ref-19">Yoon Y, et al. Risk factors for pediatric intensive care unit admission in children with human metapneumovirus. Infect Chemother 2025;57:358–67. <a href="https://doi.org/10.3947/ic.2025.0034" target="_blank" rel="noopener">doi</a></li>
<li id="ref-20">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024: §3.1 Pneumonia.</li>
<li id="ref-21">Shah DP, et al. Human metapneumovirus infections in hematopoietic cell transplant recipients and hematologic malignancy patients. Cancer Lett 2016;379:100–6. <a href="https://doi.org/10.1016/j.canlet.2016.05.035" target="_blank" rel="noopener">doi</a></li>
<li id="ref-22">Ministry of Health, Bhutan. National Essential Medicines Formulary 2022: paracetamol, ampicillin, gentamicin, ceftriaxone.</li>
<li id="ref-23">Miao Y, et al. Clinical severity and population-specific outcomes of human metapneumovirus infection: systematic review. Open Forum Infect Dis 2026;13:ofag634. <a href="https://doi.org/10.1093/ofid/ofag634" target="_blank" rel="noopener">doi</a></li>
<li id="ref-24">Date K, et al. The global burden of human metapneumovirus in high-risk adults. J Epidemiol Glob Health 2026;16:83. <a href="https://doi.org/10.1007/s44197-026-00567-2" target="_blank" rel="noopener">doi</a></li>
<li id="ref-25">Tsantila A, et al. Human metapneumovirus infection in pregnancy: a systematic review. World J Virol 2026;15:118445. <a href="https://doi.org/10.5501/wjv.v15.i2.118445" target="_blank" rel="noopener">doi</a></li>
<li id="ref-26">US product label: ampicillin for injection (speed of injection). <a href="https://open.fda.gov" target="_blank" rel="noopener">openFDA</a></li>
</ol>` },

{ id: "qc", title: "Quality check", html: `
${tbl(["Check", "Result", "Note"], [
["Read in full, or the needed part", "<span class='pass'>Yes</span>", "1, 2, 3, 4, 6, 7, 9, 10, 11, 12, 14 (main table), 15, 20, 22, 26"],
["Read as an abstract or a small part only", "<span class='flag'>Abstract</span>", "5, 8, 13, 16, 17, 18, 19, 21, 23, 24, 25"],
["Child oxygen, fluids and antibiotic doses", "<span class='pass'>Checked</span>", "Bhutan IMNCI 2024, and the same as our bronchiolitis and pneumonia pages, which also use WHO"],
["Time from contact to illness", "<span class='flag'>Weak</span>", "One study quotes 4–6 days; a review found too few data"],
["Isolation", "<span class='flag'>Note</span>", "The CDC row says how it spreads in hospital is not settled"],
["Not found", "<span class='flag'>Gap</span>", "Any Bhutan count; whether the national laboratory tests for it; a treatment trial in hMPV"],
["Calculator", "<span class='pass'>Tested</span>", "hmpvcare"]], "qc")}
` }
]
});
})();
