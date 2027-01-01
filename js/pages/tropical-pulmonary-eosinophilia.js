/* Tropical pulmonary eosinophilia — adults and children */
registerPage({
id: "tropical-pulmonary-eosinophilia",
title: "Tropical Pulmonary Eosinophilia",
subtitle: "Night cough and wheeze with very high eosinophils: an allergy to filarial worms, often mistaken for asthma",
age: "Adults and children", specs: ["resp", "id", "medicine", "paeds"],
keywords: ["tropical pulmonary eosinophilia", "TPE", "tropical eosinophilia", "filarial lung allergy", "occult filariasis", "Weingarten syndrome", "eosinophilic lung", "night cough eosinophils", "diethylcarbamazine", "DEC", "Hetrazan", "Banocide", "Notezine", "filarial IgG", "high AEC", "absolute eosinophil count", "asthma not responding"],
related: ["filariasis-lymphoedema","eosinophilic-lung-disease","strongyloidiasis","asthma-adult","asthma-child","abpa","egpa","eosinophilia-approach","loiasis","hypereosinophilic-syndrome","ild-adult","chronic-cough-adult"],
updated: "2 Jan 2027", review: "Jan 2028", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Think of this disease when a person from a filariasis area has weeks of night cough and wheeze, and the eosinophil count is above 3000 per µL. It is an allergy to the young worms of lymphatic filariasis inside the lungs. Diethylcarbamazine usually works within days. Late treatment leaves scars.</p>
<div class="glance">
<div><h4>Clue</h4><p>"Asthma" with a huge eosinophil count that does not settle on inhalers.${r(11, 12)}</p></div>
<div><h4>Cut-offs</h4><p>Eosinophils above 3000 per µL and total IgE above 1000 IU/mL, with a positive filarial antibody.${r(1, 2, 19)}</p></div>
<div><h4>Blood film</h4><p>Young worms are rarely found in the blood. A negative night film does not exclude it.${r(1, 19)}</p></div>
<div><h4>Chest X-ray</h4><p>Fine lines and small spots in the middle and lower lungs. About 1 in 5 is normal.${r(1)}</p></div>
<div><h4>Treatment</h4><p>Diethylcarbamazine citrate 6 mg/kg a day in 3 doses for 14–21 days.${r(2, 5, 6, 7)}</p></div>
<div><h4>Read the label</h4><p>6 mg/kg is the citrate dose. Tablets labelled as base need 3 mg/kg.${r(8)}</p></div>
<div><h4>Steroid danger</h4><p>Exclude or treat Strongyloides before any steroid.${r(1, 9)}</p></div>
<div><h4>Africa danger</h4><p>Loiasis or river blindness: this medicine can cause severe harm.${r(5, 7, 8)}</p></div>
</div>
${box("bt", "Bhutan note", `<p>Diethylcarbamazine and ivermectin are not in the National Essential Medicines List 2025, and the Standard Treatment Guidelines 2024 have no section on this disease.${r(18)} Diethylcarbamazine must be specially requested. The nine countries of the WHO South-East Asia region listed as having filariasis in 2020 did not include Bhutan.${r(24)} India, Bangladesh, Nepal and Myanmar were on that list, so ask about living or working there. By October 2024 WHO counted Bangladesh, Sri Lanka, Thailand, Maldives and Timor-Leste as cleared. India, Indonesia, Myanmar and Nepal were still running programmes.${r(10)} No Bhutan figures for this lung disease were found. Local practice may differ.</p>`)}
` },

{ id: "overview", title: "What it is, who gets it, and why it matters", html: `
<p>Tropical pulmonary eosinophilia is a strong allergic reaction in the lungs to microfilariae, the young forms of <i>Wuchereria bancrofti</i> and <i>Brugia malayi</i>. Mosquitoes spread these worms. Most infected people never get this reaction.</p>
${tbl(["Question", "Figure"], [
["How common is it among infected people?", "Fewer than 1% of filarial infections" + r(1)],
["Age", "Most often 15–40 years. Children can have it too" + r(1, 11, 16)],
["Sex", "About 4 men to 1 woman" + r(1)],
["Where", "India (coasts, Bengal, Bihar, Uttar Pradesh), Sri Lanka, South-East Asia, and travellers or migrants from there" + r(1, 12)],
["How often is it missed?", "All 17 South Asian patients in a Canadian series were first given another diagnosis. In 76% it was asthma" + r(12)]])}
<p>It matters for three reasons. It is curable with a short, cheap course. Untreated, it can scar the lungs. And the wrong treatment, a steroid for "bad asthma", can be dangerous if the patient also carries <a href="#/d/strongyloidiasis">Strongyloides</a>.</p>
<h3>Is filariasis present in Bhutan?</h3>
<p>The guide page on <a href="#/d/unilateral-leg-swelling">one-sided leg swelling</a> speaks of an elimination target in southern Bhutan. The WHO-based review of 2020 does not list Bhutan among the endemic countries.${r(24)} No survey result for Bhutan was found in this search. So do not rule the disease out by address. Ask about stays in India and the southern border towns.</p>
` },

{ id: "patho", title: "Pathophysiology and natural history", html: `
<p>Adult worms live in lymph vessels and release young worms. In most people these circulate in the blood at night. In this disease they are trapped and destroyed in the small lung vessels. That releases worm proteins, and the body answers with a flood of eosinophils and IgE.${r(1)}</p>
${F.chart("From mosquito bite to lung scar", [
F.s("Mosquito bite, usually many over months or years"), F.a,
F.s("Adult worms in lymph vessels release young worms"), F.a,
F.s("Young worms are caught and killed in the lungs"), F.a,
F.e("Eosinophils pack the air sacs; airways tighten, worst at night"), F.a,
F.d("Treated early?"), F.a,
F.b([["Yes", F.ok("Most recover in days to weeks")], ["No", F.e("Mixed inflammation from about 6 months, scarring after 2–5 years")]])])}
${tbl(["Time without treatment", "What is in the lung"], [
["First weeks to months", "Many eosinophils in the air sacs and around the airways" + r(1)],
["6 months to 2 years", "Mixed cells, small nodules" + r(1)],
["After 2–5 years", "Well-marked fibrosis" + r(1)]])}
<p>Treatment does not always clear it. In one study of 23 patients examined about a year after treatment, most still had mild persistent disease.${r(22)} A review found low-grade inflammation of the air sacs in almost half.${r(23)}</p>
` },

{ id: "conflicts", title: "Where guidelines disagree", html: `
${tbl(["Question", "What the sources say", "What to do here"], [
["6 mg/kg or 3 mg/kg?", "CDC, Merck and the Indian label give 6 mg/kg a day" + r(5, 6, 7) + ". The WHO-approved tablet says 3 mg/kg a day" + r(8), "Both are right. The first is citrate, the second is base. One 100 mg base tablet holds 196 mg citrate" + r(8) + ". Read the label before you calculate"],
["How long?", "CDC, Merck and both labels: 14–21 days" + r(5, 6, 7, 8) + ". Indian reviewers saw better results with 4 weeks, and some repeat monthly courses" + r(1), "21 days is the longest standard course. Longer or repeat courses are for a chest specialist"],
["Add a steroid?", "Reviewers: dose and duration are unproven" + r(1) + ". One patient improved on added steroid after the worm medicine failed, relapsed two months later, and needed it again" + r(15), "Not first line. Only after worms are treated, with specialist advice"],
["How often does it fail?", "No response 4–5% overall, 20–40% in long-standing disease" + r(1, 15) + ". One paper quotes about 30%" + r(4), "Early disease does best. If there is no clear response, doubt the diagnosis first"],
["Relapse", "About 20% over 5 years" + r(1) + ", up to 25%" + r(6), "Tell every patient. Repeat the count if cough returns"],
["Eosinophilic asthma or this disease first?", "An Indian group treated patients with both filarial and mould allergy using the worm medicine first" + r(14), "Reasonable, but it comes from one centre and only its summary was read"]])}
` },

{ id: "presentation", title: "Clinical presentation", html: `
<h3>Symptoms</h3>
<ul>
<li>Cough, breathlessness, wheeze and chest pain, mostly at night.${r(1)}</li>
<li>Weeks or months of tiredness, low fever and weight loss can go with it.</li>
<li>About 7% have signs only outside the lungs, such as large lymph nodes, liver or spleen.${r(1)} This is more worth checking in children.</li>
</ul>
<h3>Signs</h3>
<ul>
<li>Wheeze and crackles. The chest examination is normal in about 20%.${r(1)}</li>
<li>Look for swollen nodes, liver, spleen, hydrocele and leg swelling.</li>
<li>Clubbing, low oxygen at rest or raised neck veins suggest late disease or another cause.</li>
</ul>
<h3>Children</h3>
<p>In an Indian series of 12 patients whose disease looked like asthma, one had strain on the right heart, one had cysts in the lung and one looked like acute severe asthma. Two relapsed.${r(11)} Only the summary was read, and it does not give the ages. A 5-year-old girl had a count of 53,000 per µL.${r(16)} A 9-year-old girl came with right heart failure, and her count was lower than expected at times (1900–5500 per µL).${r(17)} The 2013 review says heart strain does not occur, except in fairly heavy smokers,${r(1)} but these reports show that it can.</p>
${box("amber", "Ask five questions", `<p>Is the cough worst at night? Where have you lived? Have you ever had an eosinophil count? Which medicines do you take? Have you walked barefoot or farmed (Strongyloides), or lived in Central or West Africa (loiasis)?</p>`)}
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "What points to it", "How to separate it"], [
["<a href=\"#/d/asthma-adult\">Asthma</a>", "Years of symptoms with triggers, allergy in the family", "Count usually far below 3000. X-ray normal. Opens up with salbutamol"],
["<a href=\"#/d/strongyloidiasis\">Strongyloides</a>", "Soil contact, itchy moving rash, gut symptoms", "Several stool tests or blood test. It also cross-reacts in filarial antibody tests" + r(1)],
["Löffler syndrome (ascaris, hookworm)", "Short illness, shadows that move", "Settles alone in 2–4 weeks" + r(4) + ". Eggs may appear in stool only later"],
["<a href=\"#/d/abpa\">Mould allergy (ABPA)</a>", "Known asthma, brown plugs, central bronchiectasis", "Aspergillus-specific IgE or skin test. Total IgE is high in both"],
["<a href=\"#/d/egpa\">EGPA (Churg-Strauss vasculitis)</a>", "Late asthma, sinus disease or polyps, numb hand or foot drop, purpura, heart or kidney signs", "Urine, troponin, ANCA (often negative), biopsy. Needs a steroid early, so get help the same day"],
["<a href=\"#/d/eosinophilic-lung-disease\">Acute or chronic eosinophilic pneumonia</a>", "New smoker with fast failure, or weeks of fever with shadows at the lung edge", "Lavage fluid eosinophils above 25%; filarial test negative"],
["<a href=\"#/d/dress-syndrome\">Drug reaction</a>", "New medicine, rash, fever, raised liver enzymes", "Stop the medicine"],
["<a href=\"#/d/tb-adult\">Tuberculosis</a>, miliary type", "Fever, weight loss, small spots on X-ray", "Sputum tests. One case of this disease was treated as miliary tuberculosis" + r(20)],
["<a href=\"#/d/toxocariasis\">Toxocariasis</a>", "Young child, puppies, eats soil, large liver", "Toxocara antibody"],
["<a href=\"#/d/hypereosinophilic-syndrome\">Eosinophilic blood disease</a>", "Heart failure, large spleen, count stays high", "Echo, film, marrow and gene tests"]])}
${box("red", "Two diseases can be present together", `<p>In a group of 312 Indian patients with asthma, 132 met criteria for both filarial lung allergy and mould allergy.${r(14)} One positive test does not end the search.</p>`)}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "What to expect", "Watch out"], [
["Blood count with absolute eosinophils", "Above 3000 per µL, sometimes up to 80,000" + r(1), "The count may be lowest at night, so take it in the day" + r(1) + ". Steroids lower it. Check units: 3 × 10⁹/L is 3000 per µL"],
["Total IgE", "Above 1000 IU/mL" + r(2, 19), "Also high in mould allergy and worm infection"],
["Filarial antibody (IgG, IgG4 or IgE)", "Positive, often strongly" + r(1), "Cannot tell old from present infection" + r(6) + ". Cross-reacts with other worms" + r(1)],
["Filarial antigen test", "May be negative", "The Og4C3 test misses <i>Brugia malayi</i>" + r(1)],
["Night blood film", "Usually negative" + r(1, 19), "Still useful if limb or scrotal disease is present"],
["Stool, more than one sample, with Strongyloides test if available", "Looks for other worms", "One negative stool does not exclude Strongyloides"],
["ESR", "Raised in about 90%" + r(1), "Not specific"],
["Chest X-ray", "Fine lines and spots that can look like miliary TB; normal in about 20%" + r(1), "Look for fibrosis and a large right heart"],
["Spirometry", "Restriction in about 70%, mixed in 30%" + r(1), "Obstruction can appear early. Repeat after treatment"],
["Oxygen level", "Mildly low in about 41%" + r(1), "Check on walking too"],
["CT chest", "Small nodules around the airways" + r(2, 21), "Only if the X-ray is unclear or response is poor"],
["ECG and echo", "Strain on the right heart in late disease", "Ask for it if there is swelling, low oxygen or loud second sound"]])}
<h3>Working criteria</h3>
<p>Use them together: right exposure, night symptoms, eosinophils above 3000, IgE above 1000, positive filarial antibody, no young worms in the blood, and clear improvement on diethylcarbamazine.${r(1, 2, 19)} The last item can only be judged after treatment. These cut-offs come from case series and expert reviews, not from a tested score.</p>
<h3>By level of care</h3>
<p>A primary health centre can take the story, count the breaths, check oxygen and send blood. A district hospital can do the count, X-ray, stool and night film. IgE, filarial antibody, CT and lavage usually need JDWNRH or a laboratory outside. This is practical advice; confirm what your laboratory offers.</p>
` },

{ id: "staging", title: "Severity and when to refer", html: `
${tbl(["Level", "Signs", "Action"], [
["Mild", "Night cough, normal oxygen, walks normally", "Test, arrange the medicine, treat as outpatient"],
["Moderate", "Breathless on effort, wheeze, X-ray shadows", "Treat with review in 3–5 days; discuss with a physician"],
["Severe", "Oxygen below 92%, cannot finish a sentence, tired", "Oxygen, treat wheeze as acute asthma, admit and refer"],
["Late", "Fibrosis, large right heart, low oxygen at rest", "Chest specialist, echo, long-term oxygen assessment"]])}
<p>These levels are practical advice. No tested severity score was found.</p>
<div class="calc" data-calc="tpedeccalc"></div>
${box("red", "Refer or call the same day", `<ul>
<li>Low oxygen, severe wheeze or right heart failure.</li>
<li>Numb limb, foot drop, purpura, chest pain, raised troponin or blood in urine: think of vasculitis or heart involvement.</li>
<li>Any past stay in a loiasis or river blindness area.</li>
<li>Pregnancy, breastfeeding, child of 18 months or less, epilepsy or kidney disease.</li>
<li>No better after the first week of a correct dose.</li></ul>`)}
` },

{ id: "manage", title: "Management", html: `
${tbl(["Step", "When", "What"], [
["1. Make safe", "First minutes", "Oxygen if low. Treat wheeze as in the <a href=\"#/d/asthma-adult\">adult</a> or <a href=\"#/d/asthma-child\">child</a> asthma page"],
["2. Test before treating", "Same day", "Full count, X-ray, stool, blood stored for IgE and filarial antibody"],
["3. Look for Strongyloides", "Before any steroid", "Stool or blood test, or treat straight away if there is soil contact and a steroid cannot wait. Ask about Africa before ivermectin"],
["4. Exclude the Africa worms", "Before the first tablet", "Travel history. If positive: midday blood film for Loa loa and skin and eye check for river blindness"],
["5. Read the tablet label", "Before prescribing", "Citrate or base. Write the salt on the prescription"],
["6. Start low", "Day 1", "About 1 mg/kg of citrate (0.5 mg/kg of base) in the day, then up to the full dose over 2–3 days. The label tells all adults to start low; its 1 mg/kg figure is from the lymphatic filariasis section" + r(7)],
["7. Full course", "Days 2–21", "6 mg/kg a day of citrate in 3 doses after food, 14–21 days" + r(5, 6, 7)],
["8. First review", "Day 3–5", "Cough should be easing. In one case it improved in 3 days and fever went in 5" + r(2)],
["9. Second review", "End of course", "Count, symptoms, oxygen, spirometry if available"],
["10. Late review", "1, 6 and 12 months", "Count and symptoms; X-ray and spirometry if still abnormal"]])}
<h3>If diethylcarbamazine cannot be obtained</h3>
<p>Refer and ask for a special request through the pharmacy. There is no well-tested replacement. In one reported patient, ${dr("doxycycline")} 200 mg a day for 6 weeks with ${dr("prednisolone")} 20 mg a day for 2 weeks worked.${r(4)} This is one patient only. Use it only with a specialist, after Strongyloides is treated, and not in pregnancy or in a child under 8 years.</p>
<h3>If the patient does not improve</h3>
<ol>
<li>Check that tablets were taken and that citrate and base were not mixed up.</li>
<li>Repeat the count. Look again for mould allergy, Strongyloides, vasculitis, drug reaction and blood disease.</li>
<li>Long-standing disease fails more often (20–40%).${r(1, 15)} Ask a chest specialist about a repeat course.</li>
<li>A steroid after failure helped one reported patient, who then relapsed and needed more.${r(15)} No reliable dose was found.</li></ol>
${box("red", "Steroid before worm check: do not do it", `<p>Strongyloides can live silently for decades. A steroid can let it spread through the body. Treat with ${dr("ivermectin")}, or ${dr("albendazole")} if that is all you have, before the steroid. If vasculitis or severe asthma cannot wait, give both on the same day and call a specialist. This last point is practical advice.</p>`)}
` },

{ id: "drugs", title: "Medicines and doses", html: `
${tbl(["Medicine", "Adult", "Child", "Most and warnings"], [
["Diethylcarbamazine, label in <b>citrate</b> (not in the Bhutan 2025 list)", "2 mg/kg by mouth 3 times a day (6 mg/kg a day), after food, 14–21 days" + r(5, 6, 7), "Over 18 months: same dose by weight" + r(5) + ". A second source gives children 6 mg/kg a day in 3 doses, for 14 days" + r(25) + ". Divided doses, close supervision" + r(7), "No more than about 780 mg a day or 260 mg a dose, worked out from the base limit"],
["Diethylcarbamazine, label in <b>base</b>", "1 mg/kg 3 times a day (3 mg/kg a day), 14–21 days" + r(8), "Same by weight; supervise. The label gives no age limit" + r(8) + "; CDC uses over 18 months" + r(5), "400 mg base a day" + r(8) + ", so about 133 mg a dose"],
[dr("ivermectin") + " for Strongyloides (not in the Bhutan 2025 list)", "200 micrograms/kg by mouth once a day for 1–2 days" + r(9), "15 kg or more: same by weight" + r(9), "50 kg: 10 mg. Avoid if Loa loa is possible; caution in pregnancy and breastfeeding" + r(9) + ". No fixed ceiling in the source"],
[dr("albendazole") + " for Strongyloides, second choice", "400 mg by mouth twice a day for 7 days" + r(9), "CDC gives no separate child dose, and safety under 6 years is not certain" + r(9) + ". From 6 years the adult dose can be used; under 6 ask a children's specialist", "800 mg a day. Avoid in the first 3 months of pregnancy" + r(9)],
[dr("salbutamol_reliever", "Salbutamol inhaler") + " for wheeze", "As on the asthma page", "As on the child asthma page", "Relief only; it does not treat the cause"]])}
<h3>Worked sums</h3>
<ul>
<li>Adult 50 kg, citrate tablets: 50 × 6 = 300 mg a day = 100 mg three times a day. Day 1: about 50 mg in total.</li>
<li>Same adult, base tablets: 50 × 3 = 150 mg a day = 50 mg three times a day.</li>
<li>Child 20 kg, citrate tablets: 20 × 6 = 120 mg a day = 40 mg three times a day.</li></ul>
<h3>Evidence for children</h3>
<p>CDC gives the same weight dose to adults and to children over 18 months.${r(5)} The Indian label does not list this lung disease under children.${r(7)} A paediatric dose list from the United States gives the same dose as for adults, for 14 days.${r(25)} A 14-year-old boy lost all symptoms on 100 mg three times a day for 3 weeks.${r(3)}</p>
${box("amber", "Before the first tablet", `<ul>
<li>Do not give in river blindness (onchocerciasis).${r(5, 7)}</li>
<li>Loa loa above 8000 young worms per mL of blood: risk of brain swelling, coma and death. CDC says steroids and slow dosing do not prevent it.${r(5)} Both labels say they may lessen it,${r(7, 8)} so do not rely on them.</li>
<li>Not in pregnancy or breastfeeding.${r(7)} Caution in epilepsy. Lower dose in kidney disease, but no figure is given.${r(7)}</li>
<li>Common effects: dizziness, nausea, fever, headache, muscle and joint pain.${r(5)} They start within hours and have usually gone by day 5.${r(8)} An asthma attack can occur.${r(7)}</li>
<li>It can cause drowsiness, so no driving until the effect is known.${r(7)}</li></ul>`)}
` },

{ id: "populations", title: "Special populations", html: `
${tbl(["Group", "What changes"], [
["Children", "Often called asthma. Check the count in any child with night wheeze who fails treatment. Weigh and calculate each time"],
["Pregnancy and breastfeeding", "Do not give diethylcarbamazine" + r(7) + ". Treat wheeze as usual and discuss timing with obstetrics and a chest specialist"],
["Long-term steroid users", "The count may look falsely low. Test or treat for Strongyloides"],
["Kidney disease", "Reduce the dose; the label gives no number" + r(7) + ". Get specialist advice"],
["Epilepsy", "Caution" + r(7) + ". Keep the seizure medicine going and give the first doses in hospital"],
["People on a vegetarian diet or with alkaline urine", "The medicine stays longer in the body" + r(7) + ". Watch for side effects"],
["Lived in Central or West Africa", "Loiasis and river blindness must be excluded first. See <a href=\"#/d/loiasis\">loiasis</a>"],
["HTLV-1, or weak immunity", "Higher risk of severe Strongyloides; test early"],
["Migrant and border workers", "Ask about unfinished courses and repeated exposure"]])}
` },

{ id: "scenarios", title: "Scenarios and a worked case", html: `
<h3>A construction worker who coughs at 2 a.m.</h3>
<p>A 32-year-old man, 54 kg, has three months of cough and wheeze. It wakes him every night. Inhalers and two courses of antibiotics did not help. He worked in coastal Odisha for four years. Oxygen is 95%. There are scattered wheezes. The X-ray shows fine spots in both lower zones. Sputum for tuberculosis is negative.</p>
<p><b>What one cheap test comes next?</b> A full blood count. Eosinophils are 14,200 per µL.</p>
<p><b>Now what?</b> Stool is sent three times. IgE is 3600 IU/mL and filarial IgG is strongly positive. There is no mouth, nerve, skin or urine sign of vasculitis. He has never been to Africa.</p>
<p><b>Treatment.</b> The pharmacy obtains 50 mg tablets labelled citrate. 54 × 6 = 324 mg a day. He takes 100 mg three times a day, which is 300 mg and easy to measure. Day 1 is 50 mg in total. He also receives Strongyloides treatment, because he walked barefoot and stool tests can miss it.</p>
<p><b>Review.</b> Cough is much less on day 4. The count is 900 at the end of three weeks. He is told that cough may come back, and is checked at 1, 6 and 12 months.</p>
<h3>Short scenarios</h3>
${tbl(["Situation", "Best next step"], [
["Severe asthma, eosinophils 6000, team wants to give prednisolone", "Treat the attack. Give Strongyloides treatment the same day; send filarial and mould tests before the count falls"],
["Girl of 9 with leg swelling, large liver, loud second heart sound", "Echo and count. Late disease can present as right heart failure" + r(17)],
["Tablets say 100 mg, salt not stated", "Do not guess. Ask the pharmacist for the leaflet"],
["Student from Cameroon with a count of 5000", "No diethylcarbamazine. Midday film for Loa loa and specialist advice"],
["Count falls but breathlessness stays", "Spirometry and CT: scar, not active disease"]])}
` },

{ id: "complications", title: "Complications and prognosis", html: `
${tbl(["Problem", "How often or when"], [
["Good early response", "Usual when treated early. Improvement within days" + r(1, 2)],
["Changes still present 1 month after starting treatment", "In 50 treated patients: raised eosinophils 52%, X-ray change 44%, cough 22%, chest signs 8%" + r(13)],
["Mild disease still present at 1 year", "In most of 23 treated patients" + r(22)],
["No response", "4–5% overall; 20–40% in long-standing disease" + r(1, 15)],
["Relapse", "About 20% in 5 years" + r(1) + ", up to 25%" + r(6)],
["Fibrosis", "After 2–5 years without treatment" + r(1)],
["Right heart strain", "Single cases, including a child of 9, thought to be late disease" + r(11, 17)]])}
<p>One well-documented man had a count of 37,510 that fell to 591 a week after treatment. His forced vital capacity still only rose from 71% to 75% of the expected value.${r(2)} A normal count does not prove normal lungs.</p>
` },

{ id: "followup", title: "Follow-up and counselling", html: `
<ul>
<li><b>Day 3–5:</b> ask about cough, sleep, fever and side effects.</li>
<li><b>End of course:</b> count, oxygen and weight.</li>
<li><b>1 month:</b> count, and X-ray if it was abnormal. Half may still have a raised count, so a mild rise alone is not failure.${r(13)}</li>
<li><b>6 and 12 months:</b> count and symptoms. Spirometry if breathless.</li>
<li><b>After that:</b> return if night cough comes back at any time. Relapse can occur for years.${r(1, 6)}</li></ul>
<h3>What to tell the patient</h3>
<ul>
<li>This is an allergy to a mosquito-borne worm. It does not spread from person to person by coughing.</li>
<li>Finish the full course, even when the cough goes in a few days.</li>
<li>Take the tablets after food. Dizziness, fever or body aches in the first days are common. Come back for wheeze, a rash, confusion or a seizure.</li>
<li>Use a bed net and cover arms and legs in the evening when in a filariasis area.</li>
<li>Do not take steroid tablets from a shop.</li></ul>
<p>The follow-up times are practical advice; no guideline gives a fixed plan.</p>
` },

{ id: "images", title: "Images", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Clinical flowcharts", html: `
${F.chart("Cough or wheeze with high eosinophils", [
F.s("Night cough or wheeze for weeks"), F.a,
F.s("Full count in the daytime, X-ray, stool"), F.a,
F.d("Eosinophils above 3000 per µL?"), F.a,
F.b([["No", F.s("Asthma, mould allergy, recent steroid? Repeat if still suspected")], ["Yes", F.s("Travel, medicines, nerve, skin, heart and urine check")]]), F.a,
F.d("Vasculitis, heart or drug reaction signs?"), F.a,
F.b([["Yes", F.e("Specialist the same day")], ["No", F.s("IgE and filarial antibody; Strongyloides test")]]), F.a,
F.d("Fits filarial allergy?"), F.a,
F.b([["Yes", F.ok("Go to the treatment chart")], ["No", F.s("Mould tests, CT, chest specialist")]])])}
${F.chart("Safe start of diethylcarbamazine", [
F.d("Ever lived in Central or West Africa?"), F.a,
F.b([["Yes", F.e("Stop: exclude loiasis and river blindness")], ["No", F.d("Pregnant, breastfeeding, 18 months or less, kidney disease?")]]), F.a,
F.b([["Yes", F.e("Specialist first")], ["No", F.s("Read the label: citrate 6 mg/kg or base 3 mg/kg a day")]]), F.a,
F.s("Low dose on day 1, full dose by day 3, for 14–21 days"), F.a,
F.d("Clearly better in 1 week?"), F.a,
F.b([["Yes", F.ok("Finish; review at 1, 6 and 12 months")], ["No", F.e("Recheck dose and diagnosis; refer")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Better"], [
["Calling it asthma without a blood count", "One full count in every adult or child with night wheeze that does not respond"],
["Giving a steroid first", "Worm check first; a steroid also hides the count"],
["Trusting a negative night film", "Young worms are rarely in the blood in this disease" + r(1)],
["Trusting one positive antibody", "It may show old infection or another worm" + r(1, 6)],
["Mixing citrate and base", "Write the salt on the prescription. An error doubles or halves the dose"],
["Starting tuberculosis treatment for spots on X-ray", "Look at the count first" + r(20)],
["Stopping after 5 days because the cough is gone", "14–21 days"],
["Calling it cured when the count is normal", "Test the lungs; scarring may remain" + r(2)]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which worms cause tropical pulmonary eosinophilia?", "Wuchereria bancrofti and Brugia malayi. The lungs react to the young worms (microfilariae).")}
${qa("Student", "Why is the night blood film usually negative?", "The young worms are trapped and destroyed in the lungs, so few circulate in the blood.")}
${qa("Student", "Name the three usual laboratory findings.", "Eosinophils above 3000 per µL, total IgE above 1000 IU/mL, and a positive filarial antibody.")}
${qa("Intern/MO", "A 45 kg adult has tablets labelled diethylcarbamazine citrate 50 mg. What is the full dose?", "45 × 6 = 270 mg a day, or 90 mg three times a day. Nearest measurable dose below is 75 mg (one and a half tablets) three times a day, or 100 mg, 75 mg and 75 mg. Give for 14–21 days after food.")}
${qa("Intern/MO", "The same adult has tablets labelled 100 mg base. What changes?", "Use 3 mg/kg: 135 mg base a day, or 45 mg three times a day. Giving 6 mg/kg of base would double the dose.")}
${qa("Intern/MO", "What must be done before giving prednisolone to a patient with a high eosinophil count?", "Test for or treat Strongyloides, because a steroid can cause a deadly spread of the worm. Also take the blood tests before the steroid lowers the count.")}
${qa("Intern/MO", "Which travel history stops you from giving diethylcarbamazine?", "A stay in areas of loiasis or river blindness, mainly Central and West Africa. Heavy Loa loa infection can lead to brain swelling and death.")}
${qa("Specialist", "How do you separate this disease from mould allergy when IgE is high in both?", "Look for known asthma, brown plugs and central bronchiectasis, and measure Aspergillus-specific IgE or do a skin test. Measure filarial antibody. Both can be present, so a poor response to one treatment should lead to testing for the other.")}
${qa("Specialist", "What does spirometry usually show, and what should you expect after treatment?", "Restriction in about 70% and a mixed pattern in 30%. Many recover, but restriction may remain after the count is normal, mostly when treatment was late.")}
${qa("Specialist", "What is the evidence for steroids after failed diethylcarbamazine?", "Very weak. The report cited here is one patient, who improved, relapsed two months later and needed the steroid again. Reviews say the best dose and duration are not known.")}
${qa("Viva", "Give four causes of wheeze with a count above 3000 that need different treatment.", "Filarial lung allergy, mould allergy, EGPA vasculitis and worm migration including Strongyloides. Drug reaction and eosinophilic blood disease are two more.")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Mullerpattan JB, Udwadia ZF, Udwadia FE. Tropical pulmonary eosinophilia: a review. Indian J Med Res 2013;138:295–302. <a href="https://europepmc.org/article/PMC/PMC3818591" target="_blank" rel="noopener">full text</a></li>
<li id="ref-2">Datta A, et al. A case of tropical pulmonary eosinophilia with incomplete response to diethylcarbamazine therapy. Cureus 2023;15:e34359. <a href="https://doi.org/10.7759/cureus.34359" target="_blank" rel="noopener">doi</a></li>
<li id="ref-3">Krishna G, Manuel SM, Ananthakrishnan VM. Tropical eosinophilia: case series on varying presentations. J Family Med Prim Care 2024;13:4727–9. <a href="https://doi.org/10.4103/jfmpc.jfmpc_1826_23" target="_blank" rel="noopener">doi</a></li>
<li id="ref-4">Panjwani A, Salman MR, Nabar U. An interesting case of pulmonary infiltrates with eosinophilia. Breathe 2023;19:230097. <a href="https://doi.org/10.1183/20734735.0097-2023" target="_blank" rel="noopener">doi</a></li>
<li id="ref-5">CDC. Clinical care of lymphatic filariasis, page dated Dec 2026. <a href="https://www.cdc.gov/filarial-worms/hcp/clinical-care/index.html" target="_blank" rel="noopener">page</a></li>
<li id="ref-6">Merck Manual Professional. Bancroftian and Brugian lymphatic filariasis. <a href="https://www.merckmanuals.com/professional/infectious-diseases/nematodes-roundworms/bancroftian-and-brugian-lymphatic-filariasis" target="_blank" rel="noopener">page</a></li>
<li id="ref-7">GlaxoSmithKline India. Banocide and Banocide Forte (diethylcarbamazine citrate) prescribing information, Feb 2026. <a href="https://india-pharma.gsk.com/media/6339/banocide-and-banocide-forte.pdf" target="_blank" rel="noopener">PDF</a></li>
<li id="ref-8">WHO Prequalification. Notezine 100 mg tablets (diethylcarbamazine base), summary of product characteristics, 2016. <a href="https://extranet.who.int/prequal/sites/default/files/whopar_files/NT001Part4v1.pdf" target="_blank" rel="noopener">PDF</a></li>
<li id="ref-9">CDC. Clinical care of Strongyloides. <a href="https://www.cdc.gov/strongyloides/hcp/clinical-care/index.html" target="_blank" rel="noopener">page</a></li>
<li id="ref-10">WHO. Elimination of lymphatic filariasis as a public health problem in Timor-Leste, 8 Oct 2024. <a href="https://www.who.int/news/item/08-10-2024-elimination-of-lymphatic-filariasis-as-a-public-health-problem-in-timor-leste" target="_blank" rel="noopener">page</a></li>
<li id="ref-11">Tsanglao WR, et al. Filarial tropical pulmonary eosinophilia: a condition masquerading asthma, a series of 12 cases. J Asthma 2019;56:791–8. <a href="https://doi.org/10.1080/02770903.2018.1490748" target="_blank" rel="noopener">doi</a></li>
<li id="ref-12">Boggild AK, Keystone JS, Kain KC. Tropical pulmonary eosinophilia: a case series in a setting of nonendemicity. Clin Infect Dis 2004;39:1123–8. <a href="https://doi.org/10.1086/423964" target="_blank" rel="noopener">doi</a></li>
<li id="ref-13">Vijayan VK, et al. Tropical eosinophilia: clinical and physiological response to diethylcarbamazine. Respir Med 1991;85:17–20. <a href="https://doi.org/10.1016/s0954-6111(06)80205-2" target="_blank" rel="noopener">doi</a></li>
<li id="ref-14">Ejazi MA, et al. Concurrent tropical pulmonary eosinophilia and allergic bronchopulmonary aspergillosis in asthma: a prospective observational study from a filariasis-endemic region. Monaldi Arch Chest Dis 2026. <a href="https://doi.org/10.4081/monaldi.2026.4297" target="_blank" rel="noopener">doi</a></li>
<li id="ref-15">Madan M, et al. Tropical pulmonary eosinophilia: effect of addition of corticosteroids after failure of diethylcarbamazine therapy. Adv Respir Med 2017;85:51–4. <a href="https://doi.org/10.5603/arm.2017.0010" target="_blank" rel="noopener">doi</a></li>
<li id="ref-16">Randev S, et al. Tropical pulmonary eosinophilia masquerading as asthma in a 5-year-old girl. Paediatr Int Child Health 2018;38:231–4. <a href="https://doi.org/10.1080/20469047.2017.1319541" target="_blank" rel="noopener">doi</a></li>
<li id="ref-17">Quah BS, et al. Cor pulmonale: an unusual presentation of tropical eosinophilia. Ann Trop Paediatr 1997;17:77–81. <a href="https://doi.org/10.1080/02724936.1997.11747867" target="_blank" rel="noopener">doi</a></li>
<li id="ref-18">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
<li id="ref-19">Ong RK, Doyle RL. Tropical pulmonary eosinophilia. Chest 1998;113:1673–9. <a href="https://doi.org/10.1378/chest.113.6.1673" target="_blank" rel="noopener">doi</a></li>
<li id="ref-20">Ray S, et al. Tropical pulmonary eosinophilia misdiagnosed as miliary tuberculosis: a case report and literature review. Parasitol Int 2012;61:381–4. <a href="https://doi.org/10.1016/j.parint.2011.11.006" target="_blank" rel="noopener">doi</a></li>
<li id="ref-21">Angirish B, Jankharia B, Sanghavi P. The role of HRCT in tropical pulmonary eosinophilia. Eur J Radiol 2020;131:109207. <a href="https://doi.org/10.1016/j.ejrad.2020.109207" target="_blank" rel="noopener">doi</a></li>
<li id="ref-22">Rom WN, et al. Persistent lower respiratory tract inflammation associated with interstitial lung disease in patients with tropical pulmonary eosinophilia following conventional treatment with diethylcarbamazine. Am Rev Respir Dis 1990;142:1088–92. <a href="https://doi.org/10.1164/ajrccm/142.5.1088" target="_blank" rel="noopener">doi</a></li>
<li id="ref-23">Ottesen EA, Nutman TB. Tropical pulmonary eosinophilia. Annu Rev Med 1992;43:417–24. <a href="https://doi.org/10.1146/annurev.me.43.020192.002221" target="_blank" rel="noopener">doi</a></li>
<li id="ref-24">Kapa DR, Mohamed AJ. Progress and impact of 20 years of a lymphatic filariasis elimination programme in South-East Asia. Int Health 2020;13:S17–21. <a href="https://doi.org/10.1093/inthealth/ihaa056" target="_blank" rel="noopener">doi</a></li>
<li id="ref-25">RxList. Hetrazan (diethylcarbamazine), dose list for adults and children. <a href="https://www.rxlist.com/consumer_hetrazan_diethylcarbamazine/drugs-condition.htm" target="_blank" rel="noopener">page</a></li>
</ol>` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [
["References 1, 2, 3, 7, 8", "<span class='pass'>Read in full</span>", "Indian review, two case papers, two medicine labels"],
["References 4, 5, 6, 9, 10, 24, 25", "<span class='pass'>Main parts read</span>", "Case paper, CDC, Merck, WHO, country review"],
["References 11–17 and 19–23", "<span class='flag'>Summary only</span>", "Full text not open; figures come from the published summaries"],
["Diethylcarbamazine citrate dose", "<span class='pass'>Checked</span>", "CDC, Merck and the Indian label agree. Children: CDC (over 18 months) and RxList give the same daily dose"],
["Base dose and 400 mg ceiling", "<span class='flag'>One source</span>", "The WHO-approved label. The citrate ceiling of 780 mg is our own sum from it"],
["Low dose on day 1", "<span class='flag'>One source</span>", "Indian label"],
["Strongyloides doses", "<span class='pass'>Checked</span>", "CDC, and the same as the strongyloidiasis page. Using the adult albendazole dose from 6 years is practical advice"],
["Doxycycline plus prednisolone", "<span class='flag'>One patient</span>", "Not a recommendation"],
["Severity levels and follow-up times", "<span class='flag'>Practical advice</span>", "No guideline found"],
["Bhutan figures", "<span class='flag'>Not available</span>", "No survey or case numbers found"]], "qc")}
` }
]
});
