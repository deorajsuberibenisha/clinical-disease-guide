/* Murine (flea-borne) typhus — adults and children */
registerPage({
id: "murine-typhus",
title: "Murine Typhus (Flea-Borne Typhus)",
subtitle: "A rat-flea fever of towns: no eschar, few clues, and doxycycline works when penicillins do not",
age: "Adults and children", specs: ["id", "medicine", "paeds", "emerg", "ph"],
keywords: ["murine typhus", "endemic typhus", "flea-borne typhus", "flea borne typhus", "Rickettsia typhi", "rat flea", "Xenopsylla cheopis", "cat flea", "typhus group rickettsia", "rat fever", "fever with headache", "doxycycline", "undifferentiated fever", "rickettsia"],
related: ["scrub-adult","scrub-child","spotted-fever-rickettsioses","enteric-adult","enteric-child","dengue-adult","leptospirosis","fever-approach","fever-pregnancy","plague"],
updated: "1 Jan 2027", review: "Jan 2028", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Murine typhus is a fever caused by <i>Rickettsia typhi</i>. Rat fleas carry it. It looks like many other fevers, and the blood test that proves it is often positive only in the second week. It is usually mild, but some patients develop lung, kidney or brain disease. Doxycycline works quickly. Penicillins and cephalosporins do not work.</p>
<div class="glance">
<div><h4>Suspect</h4><p>Fever with bad headache and body pain, in a person from a house, shop, market or store with rats or fleas.</p></div>
<div><h4>No eschar</h4><p>A black scab suggests <a href="#/d/scrub-adult">scrub typhus</a> or <a href="#/d/spotted-fever-rickettsioses">spotted fever</a> instead.${r(11)}</p></div>
<div><h4>Rash</h4><p>Often absent: 18% at first visit, 48% at some time. Mostly on the trunk; palms and soles are usually spared.${r(8, 9)}</p></div>
<div><h4>Adult dose</h4><p>${dr("doxycycline")} 100 mg twice daily, by mouth or IV.${r(9, 10)}</p></div>
<div><h4>Child dose</h4><p>Under 45 kg: 2.2 mg/kg twice daily, at any age. From 45 kg: 100 mg twice daily.${r(9, 10)}</p></div>
<div><h4>How long</h4><p>At least 3 days after the fever goes, usually 7–10 days in all.${r(9, 11)}</p></div>
<div><h4>Do not wait</h4><p>Treat on suspicion. An early test can be negative.${r(9)}</p></div>
<div><h4>Control</h4><p>Kill the fleas first, then the rats.${r(23)}</p></div>
</div>
${box("bt", "Bhutan note", `<p>Murine typhus is probably present but uncommon. In 1,044 patients with fever at 14 Bhutanese hospitals in 2014–15, 4 (0.4%) had strong antibodies to the typhus group, against 70 (6.7%) for scrub typhus.${r(1)} In a survey of 864 healthy people, 3.5% had typhus group antibodies.${r(2)} The tests could not separate murine typhus from louse-borne typhus. The national zoonosis guideline 2025 names murine typhus as a possible diagnosis but has no chapter on it.${r(26)}</p>`)}
` },

{ id: "overview", title: "What it is, who gets it, and why it matters", html: `
<p><i>Rickettsia typhi</i> is a very small bacterium that lives inside human cells. The main hosts are the black rat and the brown rat. The main carrier is the oriental rat flea, <i>Xenopsylla cheopis</i>. In some places the cat flea also carries it.${r(8)} It does not pass from person to person in ordinary contact.</p>
<h3>How a person catches it</h3>
<p>An infected flea passes bacteria in its droppings while it feeds. The person scratches, and the droppings enter the bite, or touch the eye or mouth.${r(8)} Many patients remember no bite.</p>
<h3>South Asia and nearby</h3>
${tbl(["Place", "Finding", "Caution"], [
["Bhutan, patients with fever", "4 of 1,044 (0.4%) typhus group" + r(1), "One blood sample each; group test only; no case proved by PCR"],
["Bhutan, healthy people", "3.5% typhus group; no clear town and village difference" + r(2), "Shows past contact, not present illness"],
["Nepal, Patan Hospital", "<i>R. typhi</i> DNA in 7% of adults with fever; most cases in winter" + r(3), "One city hospital"],
["Bangladesh, Chittagong", "5.8% (24 of 416) murine typhus and 16.8% scrub typhus among admitted fever patients" + r(5), "One referral hospital; cases rose before the rains"],
["Bangladesh, patients at six teaching hospitals", "44.9% had typhus antibody with a strict cut-off" + r(6), "IgM tests can cross-react or stay positive"],
["India", "Old and new reports from Kashmir, Jabalpur, Gorakhpur, the north-east, Chandigarh and Tamil Nadu" + r(4, 25), "Results vary widely because methods differ"],
["Laos and Vietnam", "More in towns; scrub typhus more in rural areas" + r(19, 20), "May not match mountain towns"]])}
<h3>Who should make you think of it</h3>
<ul><li>People who live or work with grain stores, food shops, markets, warehouses, old buildings or rats.</li>
<li>Families with fleas on cats or dogs.</li>
<li>Travellers returning from cities in South or South-East Asia.</li></ul>
<p>These groups follow from how it spreads. No Bhutanese study has tested which jobs carry the highest risk.</p>
` },

{ id: "patho", title: "Pathophysiology and natural history", html: `
${F.chart("From flea to fever", [
F.s("Rat carries <i>R. typhi</i>; flea feeds on the rat"), F.a,
F.s("Flea feeds on a person; droppings are rubbed into the bite"), F.a,
F.s("Bacteria enter cells lining small blood vessels"), F.a,
F.s("Vessels leak and become inflamed"), F.a,
F.b([["Skin", F.s("Faint rash on the trunk")], ["Liver and blood", F.s("Raised liver tests, low platelets, low sodium")], ["Lung, kidney, brain", F.e("Cough, kidney injury, meningitis")]])])}
<h3>Time course</h3>
<ul><li><b>Incubation:</b> about 7–14 days. Reviews give a range of 4–15 days.${r(8, 9, 11)}</li>
<li><b>Without treatment:</b> fever lasts about two weeks.${r(11, 12)}</li>
<li><b>With doxycycline:</b> fever usually goes in one to two days. In the Laos trial the median was 34 hours.${r(7)}</li></ul>
<h3>Will it kill without treatment?</h3>
<p>A review found one death among 239 untreated patients (0.4%).${r(12)} Those studies may have missed severe cases. In a hospital in Texas, 28% of 119 admitted adults needed intensive care and 2 of the whole group of 149 died.${r(16)} So the illness is usually mild in the community but can be serious in those who are admitted.</p>
<p>Because the bacteria live inside cells, penicillins, cephalosporins and gentamicin do not clear them.${r(7, 10)}</p>
` },

{ id: "conflicts", title: "Where guidelines disagree", html: `
${tbl(["Question", "Different views", "What this page does, and why"], [
["How many days of doxycycline?", "CDC and Merck: until at least 3 days after fever, usually 7–10 days. CDC 2016 report: minimum 5–7 days. Indian guideline: 7 days. Laos trial: 3 days failed in 4.2% and 7 days in 1.4%, which the authors judged to be similar" + r(7, 9, 10, 11, 25), "7 days, and at least 3 days without fever. This also treats scrub typhus, which is far more common here"],
["Azithromycin instead?", "Indian guideline lists 5 days as a choice. In the Laos trial a 3-day azithromycin course failed in 22.5%" + r(7, 25), "Not first choice outside pregnancy or true doxycycline problems"],
["Pregnancy", "Indian guideline: doxycycline is contraindicated; use azithromycin. CDC: harm to the baby is unlikely, but data are not enough. A case review could not name the best drug" + r(10, 22, 25), "Azithromycin for a mild illness, early review, and doxycycline by joint decision if severe or not improving"],
["Children under 8", "Older advice avoided doxycycline. CDC found no stained teeth in 89 treated children" + r(10), "Doxycycline at every age, as on the <a href=\"#/d/scrub-child\">child scrub typhus</a> page"],
["Weil–Felix test", "Indian guideline accepts it where nothing better exists; experts call it weak" + r(25), "Do not rule the disease in or out with it"],
["Blood test cut-off", "78 studies used many different cut-offs" + r(18), "A four-fold rise between two samples is the best proof"]])}
` },

{ id: "presentation", title: "Clinical presentation", html: `
<p>Patients with the full set of fever, headache and rash are the minority: about one-third in a review of 2,074 cases.${r(13)}</p>
${tbl(["Feature", "How often", "Notes"], [
["Fever", "Almost all", "Often sudden"],
["Headache", "81% in a review; 97% in Laos" + r(7, 8), "Often the worst complaint"],
["Chills", "63%" + r(8), "—"],
["Muscle pain", "52% in a review; 77% in Laos" + r(7, 8), "—"],
["Rash", "18% at first, 48% at some time" + r(8), "Flat or slightly raised, faint, mainly trunk. Hard to see on darker skin. None was seen in the Nepal patients" + r(3)],
["Cough", "27% in a review; 66% in Nepal" + r(3, 8), "May look like pneumonia"],
["Vomiting or nausea", "27%" + r(8), "—"],
["Diarrhoea", "19%; belly pain 18%" + r(8), "More in children" + r(13)],
["Swollen nodes", "13% in Laos" + r(7), "In Vietnam all 19 patients with swollen nodes had scrub typhus" + r(20)],
["Eschar", "Not expected" + r(11), "If you find one, think again"]])}
<h3>Ask</h3>
<ul><li>Rats, dead rats, fleas, cats or dogs at home or work? Grain or food store?</li>
<li>Town or village, field or forest work, tick or leech bites, river or flood water?</li>
<li>Travel in the last two weeks?</li>
<li>Which antibiotics so far? No response to ceftriaxone is a clue.</li></ul>
<h3>Examine</h3>
<ul><li>Undress the patient. Search armpits, groin, waist, scalp and behind the ears for an eschar.</li>
<li>Look at the trunk in good light for a faint rash; then palms and soles.</li>
<li>Check breathing rate, oxygen, neck stiffness, alertness, jaundice and urine output.</li></ul>
${box("red", "Danger signs", `<p>Drowsiness, seizure, neck stiffness, fast breathing or low oxygen, low blood pressure, little urine, jaundice or bleeding. Give doxycycline now and refer.</p>`)}
` },

{ id: "ddx", title: "Differential diagnosis", html: `
<h3>The three rickettsial fevers</h3>
${tbl(["", "Murine typhus", "Scrub typhus", "Spotted fever"], [
["Organism", "<i>Rickettsia typhi</i>", "<i>Orientia tsutsugamushi</i>", "<i>Rickettsia</i>, spotted fever group"],
["Carrier", "Rat flea, cat flea", "Chigger mite", "Mostly ticks"],
["Place", "Towns, markets, stores", "Farm, bush, forest edge", "Grass, animals, dogs"],
["Eschar", "Absent", "Common but not always found", "Seen in some types"],
["Rash", "Faint, trunk", "Less common, trunk", "More common; may reach palms and soles"],
["Swollen nodes", "Few", "Common", "Variable"],
["First drug", "Doxycycline", "Doxycycline", "Doxycycline"]])}
<p>Exposure is a guide only. In Bhutan typhus group antibodies were no more common in towns than in villages.${r(2)}</p>
<h3>Other fevers</h3>
${tbl(["Condition", "Clue", "Test"], [
["<a href=\"#/d/enteric-adult\">Enteric fever</a>", "Slow rise, belly pain. In Nepal 42% of murine typhus patients were first called enteric fever, and no sign separated them well" + r(3), "Blood culture before antibiotics"],
["<a href=\"#/d/dengue-adult\">Dengue</a>", "Rash, pain behind the eyes, falling platelets, low altitude", "NS1, IgM, repeated blood count"],
["<a href=\"#/d/malaria-adult\">Malaria</a>", "Travel to or life in a malaria area", "Rapid test and film, repeated"],
["<a href=\"#/d/leptospirosis\">Leptospirosis</a>", "Water, mud, animals; calf pain, red eyes, jaundice, kidney injury", "IgM, PCR. Doxycycline treats both mild forms"],
["Pneumonia", "Cough and chest signs", "X-ray. Add doxycycline if the story fits rickettsia"],
["<a href=\"#/d/meningitis-adult\">Meningitis</a>", "Stiff neck, drowsy", "Lumbar puncture; never use doxycycline alone if bacterial meningitis is possible"],
["Measles or other viral rash", "Cough, red eyes, rash from the face", "Vaccine history, IgM"],
["<a href=\"#/d/kawasaki-child\">Kawasaki disease</a>", "Child, 5 days of fever, red lips and eyes", "Clinical signs, echocardiogram"],
["<a href=\"#/d/plague\">Plague</a>", "Very painful node or severe pneumonia, dead rats", "Isolate and call public health"]])}
` },

{ id: "invest", title: "Investigations", html: `
<h3>Routine tests</h3>
${tbl(["Test", "Common result", "Use"], [
["Full blood count", "Platelets low in 42%. White cells often normal" + r(3, 8), "Repeat if low"],
["Liver tests", "Raised enzymes in 79%; low albumin in 60%" + r(8), "Supports a rickettsial illness, proves nothing"],
["Sodium, creatinine", "Low sodium in 35%" + r(8), "Finds kidney injury"],
["Malaria test, dengue test, blood culture", "To find other causes", "Take before treatment when this is quick"],
["Chest X-ray", "Normal or patchy", "If cough, fast breathing or low oxygen"],
["Lumbar puncture", "May show inflammation", "If meningitis is possible and it is safe"]])}
<h3>Tests for the organism</h3>
${tbl(["Test", "What is good", "What is weak"], [
["Paired IgG by immunofluorescence", "A four-fold rise is the reference test. First sample early, second 2–10 weeks later" + r(9), "Too late to guide treatment; few laboratories"],
["Single IgG or IgM", "Quick", "About half are positive in week 1, nearly all by week 2" + r(8) + ". Old infection stays positive for a long time. IgM alone should not be used" + r(9)],
["Rapid IgM strip", "Bedside", "In Laos: sensitivity 61%, specificity 87%" + r(7)],
["Blood PCR", "Best in the first week and before doxycycline" + r(9), "A negative result does not exclude it. Older studies found 20–36% sensitivity; one 2026 study did much better in selected samples" + r(17)],
["Weil–Felix", "Cheap", "Weak; do not use it alone" ]])}
${box("amber", "Three limits of a positive test", `<ul><li>Typhus group tests cannot separate murine typhus from louse-borne typhus.${r(1)}</li>
<li>In Bhutan, 10 of 1,044 patients had equal titres for spotted fever and typhus groups, so the group could not be named.${r(1)}</li>
<li>A scrub typhus rapid test does not test for murine typhus. A negative one does not exclude this disease.</li></ul>`)}
<p>Practical plan: take 5 mL of blood for serum on day one and keep it, then a second sample two weeks or more later. Ask the national laboratory which rickettsial tests it can do now. Local practice may differ.</p>
` },

{ id: "staging", title: "Severity and when to refer", html: `
<p>No severity score is validated for murine typhus. Use general danger signs.</p>
${tbl(["Level", "Findings", "Place and treatment"], [
["Mild", "Drinking, alert, normal breathing and blood pressure", "Outpatient or local hospital; oral doxycycline; review at 48 hours"],
["Moderate", "Vomiting, low platelets, raised creatinine, pneumonia without low oxygen, pregnancy, infant or older adult", "Admit; oral or IV doxycycline"],
["Severe", "Low oxygen, shock, drowsiness, seizure, kidney failure, bleeding", "IV treatment with a first loading dose; referral hospital or intensive care"]])}
<div class="calc" data-calc="murinetyphcalc"></div>
<h3>What each level can do</h3>
${tbl(["Place", "Action"], [
["Primary health centre", "Malaria test, look for eschar, start oral doxycycline if a rickettsial fever is likely. The 100 mg capsule is supplied at this level" + r(27)],
["10-bedded or district hospital", "Blood count, liver and kidney tests, blood culture, chest X-ray, IV fluid. Azithromycin injection is listed to this level" + r(27)],
["Regional or national referral hospital", "IV doxycycline, intensive care, lumbar puncture, special tests. Doxycycline injection is listed to regional referral level" + r(27)]])}
<p>The Indian guideline says that a complicated patient should receive doxycycline before transfer.${r(25)}</p>
` },

{ id: "manage", title: "Management", html: `
${tbl(["Time", "Step", "Detail"], [
["First hour", "Check danger signs", "Oxygen, fluid and sepsis care if needed"],
["First hour", "Quick tests", "Malaria, glucose, blood count; culture and serum sample if this is quick"],
["Same visit", "Start doxycycline", "Do not wait for antibody results" + r(9)],
["Same visit", "Cover other dangers", "If enteric fever, meningitis or bacterial sepsis is possible, add the right drug; doxycycline does not replace it"],
["48 hours", "Review", "Fever should be falling. If not, look for another cause or a complication"],
["Day 7 or later", "Stop", "After at least 7 days and 3 days without fever"],
["2–4 weeks", "Second blood sample", "To prove the diagnosis and inform public health"]])}
<h3>Why early treatment matters</h3>
<p>In 213 children in Texas, those who received doxycycline within 24 hours stayed in hospital 2.7 days, against 4.1 days when it came later.${r(14)} CDC notes that fever usually settles within 24–48 hours when treatment begins in the first 4–5 days.${r(10)}</p>
<h3>What the one good trial showed</h3>
${tbl(["Treatment (216 adults in Laos, mild illness)", "Failed", "Median time to lose fever"], [
["Doxycycline for 7 days", "1.4%", "34 hours"],
["Doxycycline for 3 days", "4.2%", "36 hours"],
["Azithromycin for 3 days (500 mg, then 250 mg daily)", "22.5%", "48 hours"]])}
<p>The authors judged 3 and 7 days of doxycycline to be similar. The azithromycin course was short and the dose was low, so the result of a longer course is unknown. The authors advise against relying on it.${r(7)}</p>
<h3>Severe illness</h3>
<ul><li>Give a first loading dose: adult 200 mg; child under 45 kg 4.4 mg/kg.${r(9)}</li>
<li>Use the IV route if the patient vomits or is drowsy.</li>
<li>While scrub typhus remains possible, follow the severe scrub typhus plan, which joins IV doxycycline with IV azithromycin; see <a href="#/d/scrub-adult">scrub typhus</a>. That combination was not tested in murine typhus.</li>
<li>Fluids with care: leaky vessels and lung injury go together.</li></ul>
<h3>Drugs that should not be used for this</h3>
<p>Penicillins, cephalosporins, gentamicin and co-trimoxazole do not work. Sulfa drugs are linked with worse disease.${r(7, 8)} Ciprofloxacin is slower and failures are reported.${r(8)}</p>
<h3>No response at 48 hours?</h3>
<ol><li>Was the drug taken and kept down? Was it taken with iron or an antacid?</li>
<li>Is it another disease: enteric fever, malaria, abscess, TB, viral illness?</li>
<li>Is there a complication: pneumonia, meningitis, blood-cell overactivity (haemophagocytosis)?</li></ol>
` },

{ id: "drugs", title: "Medicines and doses", html: `
${tbl(["Medicine", "Adult", "Child", "Notes"], [
[dr("doxycycline") + " first choice", "100 mg twice daily by mouth or IV" + r(9, 10), "Under 45 kg: 2.2 mg/kg twice daily. 45 kg or more: 100 mg twice daily" + r(9, 10), "At least 3 days after fever; usually 7–10 days. Take with food and a full glass of water, sitting up"],
["Doxycycline, first dose in severe illness", "200 mg once" + r(8, 9), "Under 45 kg: 4.4 mg/kg once" + r(9), "Then the usual dose 12 hours later"],
["Doxycycline IV", "100 mg twice daily. Dilute in 200 mL normal saline (0.5 mg/mL) and give over at least 1 hour; a 200 mg first dose goes in 400 mL over 2 hours" + r(9, 28), "Same mg/kg dose as by mouth" + r(10, 28) + ", diluted to 0.5 mg/mL (2 mL for each mg), over at least 1 hour" + r(28), "Keep the strength between 0.1 and 1 mg/mL, and never give it as a fast injection. Change to oral when able" + r(28) + ". The Indian guideline uses 100 mL over 30 minutes" + r(25) + "; the slower rate is the safer choice"],
[dr("azithromycin") + " second choice, mainly pregnancy", "500 mg once daily. 7 days in the Bhutan scrub typhus guide; 5 days in the Indian guideline" + r(25, 26), "10 mg/kg once daily, maximum 500 mg; 5 days (India) or 5–7 days (Bhutan, scrub typhus)" + r(25, 26), "Weaker proof in murine typhus. IV: 500 mg in 250 mL saline over 1 hour" + r(25)],
["Chloramphenicol, last choice", "50–75 mg/kg a day in 4 doses" + r(8) + ". The Bhutan scrub typhus guide uses less: 250–500 mg IV 6-hourly" + r(26), "50–100 mg/kg a day in 4 doses" + r(25, 26) + ". <b>Newborns: do not use this dose.</b> It can cause fatal grey baby syndrome; the UK label allows only 25 mg/kg a day, with blood levels" + r(32), "Blood count checks; can harm bone marrow. Slower than doxycycline" + r(8)],
[dr("paracetamol"), "500 mg–1 g 4–6-hourly, maximum 4 g a day" + r(29, 30), "10–15 mg/kg 6-hourly" + r(29, 30), "Fever and headache"]])}
<h3>Worked sums</h3>
<ul><li><b>Child, 18 kg:</b> 2.2 × 18 = 39.6 mg, about 40 mg twice daily. With a 100 mg tablet dispersed in 10 mL of water (10 mg/mL), as on the child scrub typhus page, this is 4 mL twice daily.</li>
<li><b>Same child, severe:</b> first dose 4.4 × 18 = 79 mg IV. If there is no IV drug and the child can swallow safely, this is about 8 mL of the same mixture.</li>
<li><b>Child, 48 kg:</b> use 100 mg twice daily, not 2.2 × 48.</li></ul>
<p>A capsule cannot be divided well. Ask the pharmacist for a tablet that disperses or a liquid. Stir before measuring, and give the dose at once.</p>
<h3>Side effects and allergy</h3>
<ul><li>Stomach upset, gullet pain if taken lying down, and sunburn. Use a hat and sun cream.${r(31)}</li>
<li>Iron tablets and antacids reduce absorption; separate the times. Food or milk makes little difference.${r(31)}</li>
<li>For a mild past reaction, CDC allows a watched first dose; for a serious one, ask an allergy expert about desensitisation.${r(10)}</li></ul>
` },

{ id: "populations", title: "Children, pregnancy, older adults and other groups", html: `
<h3>Children</h3>
<p>Children have more belly pain, diarrhoea and sore throat, more rash, and fewer complications than adults.${r(13, 15)} In 213 Texas children, fever settled in a mean of about 32 hours on doxycycline. About 5% needed intensive care and none died.${r(14)} Short courses did not stain teeth in the study quoted by CDC.${r(10)}</p>
<h3>Pregnancy</h3>
<p>Murine typhus can look like pre-eclampsia, because both can cause headache, low platelets and raised liver tests.${r(22)} Outcomes vary. On the Thai–Myanmar border, 4 of 12 pregnancies with known result had a poor newborn outcome, and one stillbirth followed treatment with ceftriaxone.${r(21)} The numbers are small, and some women had other illness.</p>
${tbl(["Situation", "Choice"], [
["Mild illness", "Azithromycin 500 mg once daily for 7 days, as for scrub typhus in Bhutan" + r(26) + ". If she is vomiting, admit and give it IV over 1 hour" + r(25, 26) + ". Review at 24–48 hours"],
["Severe, or fever not settling by 48 hours", "Discuss doxycycline the same day with an obstetrician and physician. CDC considers harm to the baby unlikely" + r(10) + ", and untreated severe disease is a danger to both"],
["Any time", "Do not use penicillin or ceftriaxone alone for a likely rickettsial fever"]])}
<p>The evidence for azithromycin in pregnancy is weak: in one group with murine or scrub typhus fever went in 25 hours, but only five women had azithromycin alone.${r(21)}</p>
${tbl(["Group", "What changes"], [
["Breastfeeding", "A short doxycycline course is probably safe" + r(10)],
["Older adults", "In one series adults had low platelets and low sodium more often than children" + r(15) + ", and patients who needed intensive care were older (mean 55 against 47 years)" + r(16) + ". Keep a low threshold for admission"],
["Kidney disease", "Doxycycline does not build up much at usual doses" + r(28)],
["G6PD deficiency", "Avoid sulfa drugs, which do not work here in any case"],
["Weak immunity", "Little evidence. Treat early and watch in hospital"]])}
` },

{ id: "scenarios", title: "Murine typhus with other conditions, and a worked case", html: `
${tbl(["Situation", "What to do"], [
["Cannot separate from scrub typhus", "Same doxycycline course treats both"],
["Cannot separate from enteric fever", "Take a blood culture; give ceftriaxone for enteric fever <b>plus</b> doxycycline until the picture is clear"],
["Cannot separate from leptospirosis", "Doxycycline covers mild forms; severe illness needs the leptospirosis plan too"],
["Dengue season", "Do a dengue test and follow platelets. Avoid ibuprofen until dengue is excluded"],
["Several cases in one building", "Tell public health; look for dead rats and fleas; think of plague"]])}
<h3>Worked case: a shopkeeper with fever for six days</h3>
<p>A 42-year-old man runs a rice and grocery shop in a border town. He has had fever, a bad headache and body pain for six days. He took amoxicillin for three days, then ceftriaxone for two, with no change. He has a mild cough. Temperature 39.2 °C, pulse 104, BP 112/70, oxygen 95%. There is no eschar. A faint pink rash is seen on the chest. Platelets are 98 × 10<sup>9</sup>/L, ALT is three times normal, sodium 131. Malaria and dengue tests are negative.</p>
<ol><li><b>Clues:</b> shop with stored grain, headache, faint trunk rash, mildly raised liver tests, low sodium, and no response to two beta-lactams.</li>
<li><b>Best plan:</b> keep serum, take a blood culture and start doxycycline 100 mg twice daily today.</li>
<li><b>At 36 hours:</b> the fever has gone. The scrub typhus rapid test is negative.</li>
<li><b>Does that prove murine typhus?</b> No. A quick response suggests a rickettsial fever. Two serum samples later show a four-fold rise to the typhus group.</li>
<li><b>Length:</b> seven days, with more than three days free of fever.</li>
<li><b>Public health:</b> the shop has many rats. Fleas are treated first, and then traps are set.</li></ol>
` },

{ id: "complications", title: "Complications and prognosis", html: `
<p>About one in four patients in published series has a complication.${r(12, 13, 15)} These series come mostly from hospitals, so the share in all infected people is lower.</p>
${tbl(["Complication", "What is known", "Action"], [
["Pneumonia, respiratory failure", "5 of 149 Texas adults needed a ventilator" + r(16), "Oxygen, X-ray, early transfer"],
["Kidney injury", "2 of 149 needed dialysis" + r(16), "Fluids with care, stop harmful drugs"],
["Meningitis or encephalitis", "About 2% overall. Encephalitis had a high death rate in reports (27%)" + r(8), "IV doxycycline, lumbar puncture, cover bacterial meningitis"],
["Haemophagocytosis", "Reported in the Texas group" + r(16), "Suspect if fever continues, blood counts fall and ferritin is very high"],
["Eye inflammation", "Reported" + r(8), "Eye review if vision changes"],
["Bleeding, heart inflammation, liver failure", "Rare reports", "Supportive care in a referral hospital"]])}
<h3>Outlook</h3>
<p>Deaths are below 1% overall.${r(8, 9)} Among admitted patients in one review, about 10% needed intensive care and up to 4% died.${r(8)} In Chittagong, one of 28 patients counted with murine typhus died.${r(5)} Most people recover fully, though tiredness may last for weeks. No reliable figure for long-term tiredness was found.</p>
` },

{ id: "followup", title: "Follow-up, counselling and flea and rat control", html: `
${tbl(["When", "Check"], [
["48 hours", "Fever, drinking, breathing, rash, medicine kept down"],
["Day 7", "No fever for 3 days? Then stop. Repeat platelets, liver tests and creatinine if they were abnormal"],
["2–4 weeks", "Second serum sample, if tests are available"],
["Pregnancy", "Extra antenatal visit and baby growth check"]])}
<p>These review times are practical suggestions, apart from the second serum sample and the rule of 3 days without fever.${r(9)}</p>
<h3>Words for the patient</h3>
<ul><li>"A flea from a rat gave you this germ. You cannot pass it to your family by being near them."</li>
<li>"The fever should go in two days. Finish the tablets all the same."</li>
<li>"Come back if you are sleepy, short of breath, cannot drink or still have fever after two days."</li></ul>
<h3>Flea and rat control: the order matters</h3>
<p>If rats are killed first, hungry fleas leave the dead rats and bite people and pets. Treat fleas before, or at least at the same time as, rat control.${r(23)}</p>
<ol><li><b>Protect workers:</b> long trousers tucked into socks, gloves, and insect repellent on skin or clothes.</li>
<li><b>Kill fleas first:</b> a trained team uses an approved insecticide on rat runs and burrows, and vets treat cats and dogs.</li>
<li><b>Remove food and shelter:</b> covered bins, grain in metal boxes, no pet food left at night, clear rubbish and wood piles.</li>
<li><b>Then trap or poison rats.</b> Do not touch dead rats with bare hands.</li>
<li><b>Close the holes</b> in walls, floors and around pipes.</li></ol>
<p>In the United States, dusting rat runs with insecticide in the 1940s, with rat-proofing and waste control, was followed by a large fall in cases.${r(24)} The chemical used then, DDT, is not a household product today. Ask the public health and livestock offices which product is approved here.</p>
<p>There is no vaccine.${r(8)} Preventive doxycycline for contacts is not advised in the sources read. Tell the district health office about clusters; local reporting rules for murine typhus were not found.</p>
` },

{ id: "images", title: "Images and what they show", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Clinical flowcharts", html: `
${F.chart("1 · Fever without a clear cause", [
F.s("Malaria test, full skin search, blood count, dengue test in season"), F.a,
F.d("Danger signs?"), F.a,
F.b([["Yes", F.e("Sepsis care + IV doxycycline + cover other causes; refer")], ["No", F.d("Eschar, rats, fleas, farm work, or no response to beta-lactam?")]]), F.a,
F.b([["Yes", F.s("Doxycycline today; keep serum")], ["No", F.s("Treat the likely cause; review in 24–48 h")]]), F.a,
F.d("Fever gone at 48 hours?"), F.a,
F.b([["Yes", F.ok("Finish 7 days and 3 days without fever")], ["No", F.e("Look again: other disease or complication")]])])}
${F.chart("2 · Pregnant woman with likely rickettsial fever", [
F.s("Blood pressure, urine protein, platelets, liver tests, malaria test"), F.a,
F.d("Severe illness?"), F.a,
F.b([["No", F.s("Azithromycin 500 mg daily; review at 24–48 h")], ["Yes", F.e("Admit; same-day joint decision on doxycycline")]]), F.a,
F.b([["Better", F.ok("Finish 7 days; antenatal review")], ["Not better", F.e("Change plan with obstetrician and physician")]])])}
${F.chart("3 · Rats and fleas in a building", [
F.s("Case reported; inspect house or store"), F.a,
F.s("Treat fleas on rat runs and pets"), F.a,
F.s("Remove food, water and shelter"), F.a,
F.s("Trap or poison rats; remove bodies with gloves"), F.a,
F.ok("Close holes and check again")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
<ul><li><b>Fever that ignores ceftriaxone</b> in a person who lives with rats: think of rickettsia.</li>
<li>No rash does not exclude it. No flea bite does not exclude it.</li>
<li>Raised liver tests, low platelets and low sodium together are a useful hint.</li>
<li>A fast response to doxycycline supports a rickettsial fever but does not name which one.</li>
<li>Fleas first, rats second.</li></ul>
${tbl(["Mistake", "Why it harms", "Better"], [
["Waiting for antibodies", "Half are negative in week 1", "Treat on suspicion"],
["Stopping at three days because fever has gone", "The Laos trial found 3 and 7 days similar in mild murine typhus, but scrub typhus may be undertreated", "7 days and 3 days without fever"],
["Withholding doxycycline from a young child", "Delays the best drug", "Use the weight dose"],
["Using azithromycin by habit", "22.5% failed in the trial with a short course", "Doxycycline unless pregnant or not tolerated"],
["Co-trimoxazole for fever", "Does not work; linked with worse illness", "Avoid"],
["Trusting a single positive IgM", "May be old or cross-reaction", "Paired samples"],
["Doxycycline alone in a drowsy patient", "Bacterial meningitis missed", "Add meningitis treatment until excluded"],
["Poisoning rats first", "Fleas move to people", "Treat fleas first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which organism and which insect cause murine typhus?", "<i>Rickettsia typhi</i>, carried mainly by the rat flea <i>Xenopsylla cheopis</i>.")}
${qa("Student", "How does the germ enter the body?", "Infected flea droppings are rubbed into the bite or touch the eyes or mouth.")}
${qa("Student", "Is an eschar expected?", "No. Look for scrub typhus or spotted fever if there is one.")}
${qa("Intern/MO", "What is the dose for a 20 kg child?", "2.2 × 20 = 44 mg twice daily.")}
${qa("Intern/MO", "When do you stop doxycycline?", "After at least 3 days without fever; on this page, a minimum of 7 days in all.")}
${qa("Intern/MO", "A scrub typhus rapid test is negative. Is murine typhus excluded?", "No. That test looks for a different organism.")}
${qa("Intern/MO", "Why is ceftriaxone not enough?", "The bacteria live inside cells and are not killed by beta-lactams.")}
${qa("Specialist", "What did the Laos trial show about azithromycin?", "A 3-day course failed in 22.5%, against 1.4% with 7 days of doxycycline. The dose was low and the course short.")}
${qa("Specialist", "What is the best serological proof?", "A four-fold rise in IgG between an early sample and one taken 2–10 weeks later.")}
${qa("Specialist", "How strong is the evidence for murine typhus in Bhutan?", "Limited. Four of 1,044 fever patients had strong typhus group antibodies and 3.5% of healthy people had been exposed. No case was proved by PCR.")}
${qa("Specialist", "What should you consider in pregnancy with headache, low platelets and raised liver tests?", "Pre-eclampsia and HELLP, but also rickettsial disease, malaria, dengue and other infection.")}
${qa("Viva", "Why treat fleas before rats?", "When rats die, their fleas look for new hosts, including people.")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Tshokey T, Stenos J, Durrheim DN, et al. Rickettsial infections and Q fever amongst febrile patients in Bhutan. Trop Med Infect Dis 2018;3:12. <a href="https://doi.org/10.3390/tropicalmed3010012" target="_blank" rel="noopener">doi</a></li>
<li id="ref-2">Tshokey T, Stenos J, Durrheim DN, et al. Seroprevalence of rickettsial infections and Q fever in Bhutan. PLoS Negl Trop Dis 2017;11:e0006107. <a href="https://doi.org/10.1371/journal.pntd.0006107" target="_blank" rel="noopener">doi</a></li>
<li id="ref-3">Zimmerman MD, Murdoch DR, Rozmajzl PJ, et al. Murine typhus and febrile illness, Nepal. Emerg Infect Dis 2008;14:1656–9. <a href="https://doi.org/10.3201/eid1410.080236" target="_blank" rel="noopener">doi</a></li>
<li id="ref-4">Krishnamoorthi S, Goel S, Kaur J, et al. A review of rickettsial diseases other than scrub typhus in India. Trop Med Infect Dis 2023;8:280. <a href="https://doi.org/10.3390/tropicalmed8050280" target="_blank" rel="noopener">doi</a></li>
<li id="ref-5">Kingston HW, Hossain M, Leopold S, et al. Rickettsial illnesses as important causes of febrile illness in Chittagong, Bangladesh. Emerg Infect Dis 2018;24:638–45. <a href="https://doi.org/10.3201/eid2404.170190" target="_blank" rel="noopener">doi</a></li>
<li id="ref-6">Maude RR, Maude RJ, Ghose A, et al. Serosurveillance of Orientia tsutsugamushi and Rickettsia typhi in Bangladesh. Am J Trop Med Hyg 2014;91:580–3. <a href="https://doi.org/10.4269/ajtmh.13-0570" target="_blank" rel="noopener">doi</a></li>
<li id="ref-7">Newton PN, Keolouangkhot V, Lee SJ, et al. Doxycycline versus azithromycin for uncomplicated murine typhus: randomized trial. Clin Infect Dis 2019;68:738–47. <a href="https://doi.org/10.1093/cid/ciy563" target="_blank" rel="noopener">doi</a></li>
<li id="ref-8">Blanton LS. Murine typhus: a review of a reemerging flea-borne rickettsiosis. Infect Dis Rep 2023;15:700–16. <a href="https://doi.org/10.3390/idr15060063" target="_blank" rel="noopener">doi</a></li>
<li id="ref-9">Centers for Disease Control and Prevention. Clinical overview of flea-borne (murine) typhus. Read January 2027. <a href="https://www.cdc.gov/typhus/hcp/clinical-overview/clinical-overview-of-murine-typhus.html" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-10">Biggs HM, et al. Diagnosis and management of tickborne rickettsial diseases. MMWR Recomm Rep 2016;65(RR-2):1–44. <a href="https://doi.org/10.15585/mmwr.rr6502a1" target="_blank" rel="noopener">doi</a></li>
<li id="ref-11">Merck Manual Professional Edition. Murine (endemic) typhus. Read January 2027. <a href="https://www.merckmanuals.com/professional/infectious-diseases/rickettsiae-and-related-organisms/murine-endemic-typhus" target="_blank" rel="noopener">Merck</a></li>
<li id="ref-12">Doppler JF, Newton PN. A systematic review of the untreated mortality of murine typhus. PLoS Negl Trop Dis 2020;14:e0008641. <a href="https://doi.org/10.1371/journal.pntd.0008641" target="_blank" rel="noopener">doi</a></li>
<li id="ref-13">Tsioutis C, Zafeiri M, Avramopoulos A, et al. Clinical and laboratory characteristics, epidemiology, and outcomes of murine typhus: a systematic review. Acta Trop 2017;166:16–24. <a href="https://doi.org/10.1016/j.actatropica.2016.10.018" target="_blank" rel="noopener">doi</a></li>
<li id="ref-14">Howard A, Fergie J. Murine typhus in South Texas children: an 18-year review. Pediatr Infect Dis J 2018;37:1071–6. <a href="https://doi.org/10.1097/INF.0000000000001954" target="_blank" rel="noopener">doi</a></li>
<li id="ref-15">Afzal Z, Kallumadanda S, Wang F, et al. Acute febrile illness and complications due to murine typhus, Texas, USA. Emerg Infect Dis 2017;23:1268–73. <a href="https://doi.org/10.3201/eid2308.161861" target="_blank" rel="noopener">doi</a></li>
<li id="ref-16">Pickich M, Singh P, Polychronopoulou E, et al. Outcomes of hospitalized and critically ill adults with murine typhus, Galveston, Texas, 2019–2023. Emerg Infect Dis 2026;32:872–9. <a href="https://doi.org/10.3201/eid3206.251015" target="_blank" rel="noopener">doi</a></li>
<li id="ref-17">Tobarias MV, Torres Vega AM, Pérez JA, et al. Early diagnostic performance of real-time PCR versus serology for murine typhus and Q fever. BMC Infect Dis 2026;26:1792. <a href="https://doi.org/10.1186/s12879-026-13646-3" target="_blank" rel="noopener">doi</a></li>
<li id="ref-18">Dhawan S, Robinson MT, Stenos J, et al. Selection of diagnostic cutoffs for murine typhus IgM and IgG immunofluorescence assay: a systematic review. Am J Trop Med Hyg 2020;103:55–63. <a href="https://doi.org/10.4269/ajtmh.19-0818" target="_blank" rel="noopener">doi</a></li>
<li id="ref-19">Roberts T, Parker DM, Bulterys PL, et al. A spatio-temporal analysis of scrub typhus and murine typhus in Laos. PLoS Negl Trop Dis 2021;15:e0009685. <a href="https://doi.org/10.1371/journal.pntd.0009685" target="_blank" rel="noopener">doi</a></li>
<li id="ref-20">Trung NV, Hoi LT, Dien VM, et al. Clinical manifestations and molecular diagnosis of scrub typhus and murine typhus, Vietnam, 2015–2017. Emerg Infect Dis 2019;25(4). <a href="https://doi.org/10.3201/eid2504.180691" target="_blank" rel="noopener">doi</a></li>
<li id="ref-21">McGready R, Prakash JA, Benjamin SJ, et al. Pregnancy outcome in relation to treatment of murine typhus and scrub typhus infection. PLoS Negl Trop Dis 2014;8:e3327. <a href="https://doi.org/10.1371/journal.pntd.0003327" target="_blank" rel="noopener">doi</a></li>
<li id="ref-22">Tanabe MB, Blanton LS, La Rosa M, et al. Murine typhus infection in pregnancy: case series and literature review. Pathogens 2021;10:219. <a href="https://doi.org/10.3390/pathogens10020219" target="_blank" rel="noopener">doi</a></li>
<li id="ref-23">Texas Department of State Health Services. Flea-borne typhus. Read January 2027. <a href="https://www.dshs.texas.gov/typhus/flea-borne-typhus" target="_blank" rel="noopener">Texas DSHS</a></li>
<li id="ref-24">Anstead GM. History, rats, fleas, and opossums. II. Trop Med Infect Dis 2021;6:2. <a href="https://doi.org/10.3390/tropicalmed6010002" target="_blank" rel="noopener">doi</a></li>
<li id="ref-25">Indian Council of Medical Research, Department of Health Research. Guidelines for diagnosis and management of rickettsial diseases in India. New Delhi: ICMR; 2015.</li>
<li id="ref-26">Bhutan. National guidelines for the management of priority zoonotic diseases. 2025.</li>
<li id="ref-27">Ministry of Health, Bhutan. National Essential Medicines List 2025; Standard Treatment Guidelines 2024.</li>
<li id="ref-28">Doxycycline for injection, United States label (Camber). <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=0faee97d-2707-48fe-a739-143cd1a1c4e3" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-29">World Health Organization. The WHO AWaRe antibiotic book: web annex, infographics. Geneva: WHO; 2022. <a href="https://www.who.int/publications/i/item/9789240062382" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-30">Acetaminophen injection, United States label (Baxter), 2024. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=0f67c1bd-915b-4681-88dd-22f5154a80b3" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-31">Doxycycline by mouth, United States label. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=00b2aa98-dea2-90c3-e063-6294a90a35d6" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-32">Chloramphenicol injection, United Kingdom product information. <a href="https://www.medicines.org.uk/emc/product/14433/smpc" target="_blank" rel="noopener">medicines.org.uk</a></li>
</ol>` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [
["Doxycycline adult and child dose", "<span class='pass'>Checked</span>", "CDC page, CDC 2016 report, 2023 review and Merck for the length"],
["Bhutan studies and national documents", "<span class='pass'>Read directly</span>", "References 1, 2, 26 and 27. The 2025 zoonosis guide has no murine typhus chapter, so its scrub typhus doses are quoted as such"],
["Read in full or main parts", "<span class='pass'>Done</span>", "References 3–9, 11, 12, 15–17, 20–25. Reference 10 was read for its treatment, pregnancy and testing parts"],
["Read as a summary only", "<span class='flag'>Limited</span>", "References 13, 14, 18 and 19"],
["Azithromycin for 5–7 days in murine typhus", "<span class='flag'>Not proven</span>", "Taken from scrub typhus and Indian advice; the trial used 3 days"],
["IV doxycycline speed", "<span class='flag'>Sources differ</span>", "United States label: 1 hour or more for 100 mg. Indian guideline: 30 minutes. This page uses the slower rate"],
["Child loading dose", "<span class='flag'>One source</span>", "CDC page"],
["Flea-before-rat advice", "<span class='flag'>One main source</span>", "Texas health department; no controlled study found"],
["Local tests and reporting rules", "<span class='flag'>Not available</span>", "Ask the national laboratory and district health office"]], "qc")}
` }
]
});
