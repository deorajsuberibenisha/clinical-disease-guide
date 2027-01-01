/* Lemierre syndrome — adults and children */
registerPage({
id: "lemierre-syndrome",
title: "Lemierre Syndrome",
subtitle: "A throat infection that reaches the jugular vein: culture, scan, and give a beta-lactam with metronidazole",
age: "Adults and children", specs: ["ent", "id", "medicine", "emerg", "paeds"],
keywords: ["Lemierre", "Lemierre's syndrome", "jugular vein thrombosis", "septic thrombophlebitis", "postanginal sepsis", "necrobacillosis", "Fusobacterium necrophorum", "forgotten disease", "sore throat with neck swelling", "septic emboli lung", "internal jugular vein clot", "sore throat and chest pain"],
related: ["peritonsillar-abscess","deep-neck-infection","tonsillopharyngitis","sepsis-adult","sepsis-child","lung-abscess-adult","septic-arthritis-adult","cerebral-venous-thrombosis","upper-extremity-dvt","infectious-mononucleosis"],
updated: "1 Jan 2027", review: "Jan 2028", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Lemierre syndrome is an infected clot in the internal jugular vein that follows a throat infection. Pieces of the clot travel to the lungs and joints. The usual patient is a healthy teenager or young adult who had a sore throat and then, days later, becomes very ill. It is rare, but it is treatable, and it is missed because the throat may already look better.</p>
<div class="glance">
<div><h4>Suspect</h4><p>Sore throat in the last 1–3 weeks, and now high fever or rigors with one-sided neck pain or swelling, chest pain, breathlessness or a hot joint.${r(1, 10)}</p></div>
<div><h4>Bacteria</h4><p><i>Fusobacterium necrophorum</i>, an anaerobe, is the usual cause. Streptococci, staphylococci and mixed growth also occur.${r(2)}</p></div>
<div><h4>First tests</h4><p>Two sets of blood cultures with anaerobic bottles before antibiotics, if this causes no delay. Then contrast CT of neck and chest.${r(1, 5)}</p></div>
<div><h4>Adult treatment</h4><p>${dr("ceftriaxone")} 2 g IV once daily <b>plus</b> ${dr("metronidazole")} 500 mg IV 8-hourly.${r(6, 17)}</p></div>
<div><h4>Child treatment</h4><p>Ceftriaxone 80 mg/kg IV once daily (maximum 2 g) <b>plus</b> metronidazole 7.5 mg/kg IV 8-hourly (maximum 500 mg).${r(17, 20)}</p></div>
<div><h4>How long</h4><p>Usually 3–6 weeks in total.${r(6)}</p></div>
<div><h4>Do not rely on</h4><p>Azithromycin, erythromycin or clarithromycin. The organism is naturally resistant.${r(6)}</p></div>
<div><h4>Anticoagulation</h4><p>Unproven. Decide case by case; consider it when the clot is large, growing or reaches the brain sinuses.${r(1, 9)}</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutanese report was found. The Standard Treatment Guidelines 2024 have no section on this illness. The 2025 medicines list does have the first-choice drugs: ceftriaxone, metronidazole for infusion and metronidazole tablets.${r(24)} The 1 g ceftriaxone vial is listed for referral hospitals only; the 250 mg vial reaches district hospitals and primary health centres, so an adult dose of 2 g needs 8 small vials. Metronidazole infusion is listed to district hospitals. A district hospital can therefore start the right antibiotics before transfer. CT, ENT surgery and intensive care need a referral hospital. Local practice may differ.</p>`)}
` },

{ id: "overview", title: "What it is, who gets it, and why it matters", html: `
<p>The full picture has four parts: a recent throat infection, an infected clot in the internal jugular vein, bacteria in the blood, and infected emboli somewhere else, most often the lung.${r(6, 13)} Not every patient has all four on the first day.</p>
${tbl(["Question", "What the studies show", "Source"], [
["How common?", "About 3.6 cases per million people each year", "Review 2026" + r(1)],
["Is it rising?", "In Sweden all invasive <i>F. necrophorum</i> infection rose from 2.9 to 5.0 per million per year between 2010–13 and 2014–17. This is the whole group, not only Lemierre syndrome", "Nationwide study" + r(3)],
["Who?", "Median age 21; 41% women. In the Swedish group the median age was 20", "712 patients; 104 patients" + r(2, 3)],
["Where does it start?", "Throat or mouth 73%, ear 12%, teeth 8%", "712 patients" + r(2)],
["How sick?", "Sepsis 83%, septic shock 18%, intensive care 43%", "104 Swedish patients" + r(3)],
["Death?", "2% at 30 days in Sweden; 4% in the large patient series; reviews quote 4–9%", r(1, 2, 3)],
["Lasting harm?", "About 1 in 10 survivors", r(2, 8)]])}
<h3>Why it is missed</h3>
<ul><li>The sore throat has often settled by the time the chest pain and rigors begin.</li>
<li>In one group of 109 patients, nearly half had a normal physical examination at first.${r(6)}</li>
<li>The chest X-ray shows patches, so the patient is labelled as having pneumonia.</li>
<li>The laboratory may need longer than usual to grow the organism.${r(5)}</li></ul>
<p>No figure for South Asia was found. Rare reporting does not prove that the disease is rare here, because anaerobic cultures are not done everywhere.</p>
` },

{ id: "patho", title: "Pathophysiology and natural history", html: `
${F.chart("From sore throat to lung abscess", [
F.s("Throat, ear or tooth infection damages the lining"), F.a,
F.s("Anaerobes enter the tissue beside the throat and its small veins"), F.a,
F.s("The wall of the internal jugular vein becomes inflamed and a clot forms"), F.a,
F.s("Bacteria grow inside the clot and enter the blood"), F.a,
F.b([["Downstream", F.e("Infected emboli: lungs, joints, bone, muscle, liver")], ["Backwards", F.e("Clot reaches the brain sinuses; meningitis or brain abscess")], ["Nearby", F.e("Neck abscess; irritation of the carotid artery")]])])}
<p>How the organism reaches the vein is not fully known. It may spread through the tonsillar vein, through lymph vessels, or directly from a <a href="#/d/peritonsillar-abscess">peritonsillar abscess</a>.${r(7)} <i>Fusobacterium</i> can switch on clotting and make platelets stick together, which fits with the low platelet count seen in many patients.${r(4)}</p>
<h3>Timing</h3>
<p>Serious illness usually starts 1–3 weeks after the throat infection.${r(10)} In the Swedish study, patients had been ill for a mean of 6–7 days before they came to hospital.${r(4)}</p>
<h3>Why treatment is long</h3>
<p>The bacteria sit inside a clot and in small abscesses where drugs enter slowly. Fever may last a week or more even with the right antibiotic: in the Swedish study it took 12 days to settle when the jugular vein was clotted and 7 days when it was not.${r(4)} Persistent fever alone does not prove failure, but it is a reason to look again for pus.</p>
` },

{ id: "conflicts", title: "Where guidelines disagree", html: `
<p>There is no international guideline written only for Lemierre syndrome. Advice comes from reviews, patient series and hospital protocols.</p>
${tbl(["Question", "Different views", "What this page does, and why"], [
["Is a jugular clot needed for the name?", "Some reviews require a clot on imaging. The Swedish study accepted either a clot or septic emboli; only 62% of scanned patients had a jugular clot" + r(4, 6), "Treat on the whole picture. A normal first scan of the vein does not stop treatment"],
["First antibiotic", "A Canadian review starts piperacillin–tazobactam. A 2026 review lists a carbapenem, ceftriaxone plus metronidazole, or a beta-lactam with inhibitor" + r(1, 6), "Ceftriaxone plus metronidazole: on the Bhutan list and named in two other hospital sources" + r(18, 19, 24)],
["Metronidazole alone", "It kills <i>Fusobacterium</i>, but mixed mouth bacteria are common" + r(13), "Always pair it with a beta-lactam at the start"],
["Child ceftriaxone dose", "WHO book: 80 mg/kg once daily for serious infections. One Canadian source for this illness: 100 mg/kg once daily. United States label: 50–75 mg/kg a day, maximum 2 g, outside meningitis" + r(17, 18, 20), "80 mg/kg, maximum 2 g. Use the meningitis dose if the brain or its veins are involved"],
["Length", "3–6 weeks; 4–6 weeks; 6 weeks in a Canadian child protocol" + r(5, 6, 18), "At least 3 weeks, and longer if there is undrained pus, bone, joint, heart or brain infection"],
["Anticoagulation", "One pooled study found fewer new clots and septic lesions; population data and hospital data found no clear gain" + r(4, 8, 9, 10), "Not automatic. See Management"]])}
${box("amber", "Does this differ from the quinsy page?", `<p>No. The <a href="#/d/peritonsillar-abscess">peritonsillar abscess</a> page gives 10–14 days for a drained abscess. Once the jugular vein is infected, or there are emboli, that length is too short.</p>`)}
` },

{ id: "presentation", title: "Clinical presentation", html: `
<h3>Ask</h3>
<ul><li>Any sore throat, tonsillitis, ear infection, tooth infection or glandular fever in the last month? Ask directly. Many patients do not link it.</li>
<li>Shaking chills? One-sided neck pain, or pain on turning the head?</li>
<li>Sharp chest pain, cough, breathlessness?</li>
<li>Painful joint, hip or back? Headache, double vision, drowsiness?</li>
<li>Which antibiotic was given, and was it a macrolide?</li></ul>
${tbl(["Finding", "What it suggests", "Notes"], [
["Fever, fast pulse, looks very ill", "Blood infection", "Half of reported cases had sepsis at first hospital review" + r(5)],
["Tender or firm swelling along the front edge of the neck muscle (sternocleidomastoid)", "Clotted jugular vein or neck abscess", "Its absence does not exclude the disease" + r(6)],
["Trismus (cannot open the mouth)", "Abscess near the tonsil or the chewing muscles", "See <a href=\"#/d/deep-neck-infection\">deep neck infection</a>"],
["Chest pain, low oxygen, cough", "Septic emboli or empyema", "Lung emboli were present in 71% of 712 patients" + r(2)],
["Hot joint or deep muscle pain", "Joint, bone or muscle seeding", "About 15%" + r(2)],
["Headache, eye signs, weakness, seizure", "Brain vein clot, meningitis, abscess or stroke", "Brain vein clot in 20% of the large series" + r(2)],
["Cranial nerve palsy", "Spread at the skull base", "The most frequent lasting nerve problem" + r(8)]])}
<h3>Children</h3>
<p>Children older than 2 years look much like adults: fever, sore throat and a swollen, painful neck. Below 2 years the signs are vague: irritability, poor feeding, breathing difficulty or simply sepsis, and the ear is often the source.${r(6, 7)} Look for a stiff or swollen neck in every septic infant.</p>
${box("red", "Act now", `<p>A young person with rigors after a sore throat, and any of neck swelling, chest pain or low oxygen, should not go home with an oral antibiotic. Take blood cultures, start treatment for <a href="#/d/sepsis-adult">sepsis</a> and arrange imaging the same day.</p>`)}
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Points for it", "How to separate"], [
["<a href=\"#/d/tonsillopharyngitis\">Simple tonsillitis</a>", "Sore throat, fever, tender nodes on both sides", "No rigors, no chest signs, improves in days"],
["<a href=\"#/d/infectious-mononucleosis\">Glandular fever</a>", "Teenager, large nodes, tired, big spleen", "Atypical lymphocytes. Both can occur together: 2% of the large series had a positive test, though few were tested" + r(2)],
["<a href=\"#/d/peritonsillar-abscess\">Peritonsillar abscess</a>", "Muffled voice, trismus, uvula pushed across", "Local disease; no emboli. It can come before Lemierre syndrome"],
["<a href=\"#/d/deep-neck-infection\">Deep neck abscess</a>", "Neck swelling, stiff neck, drooling", "Contrast CT shows pus and also shows the vein"],
["Pneumonia", "Cough, fever, patches on X-ray", "Several round patches near the lung edge, some with cavities, after a sore throat point to emboli"],
["<a href=\"#/d/lung-abscess-adult\">Lung abscess</a>", "Foul sputum, one cavity", "Often follows aspiration; no neck vein clot"],
["<a href=\"#/d/endocarditis-adult\">Right-sided endocarditis</a>", "Septic lung emboli", "Injecting, a central line or a murmur; echocardiogram"],
["<a href=\"#/d/upper-extremity-dvt\">Clot from a line or cancer</a>", "Swollen neck or arm", "No throat infection; often no fever"],
["<a href=\"#/d/meningitis-adult\">Meningitis</a>", "Headache, stiff neck", "Neck stiffness can come from the neck infection; scan, then lumbar puncture if safe"],
["Tuberculosis", "Cavities, neck nodes", "Weeks to months; send sputum if the story is slow"],
["<a href=\"#/d/leptospirosis\">Leptospirosis</a>, <a href=\"#/d/scrub-adult\">scrub typhus</a>", "Fever, low platelets, lung changes, raised liver tests", "Exposure history, eschar; test and treat together when unsure"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "What to look for", "Limits and tips"], [
["Blood cultures, two sets, aerobic and anaerobic", "<i>Fusobacterium</i> or other bacteria", "Tell the laboratory what you suspect, because growth may take longer" + r(1, 5) + ". 19% of the large series had no growth" + r(2)],
["Full blood count", "High neutrophils, low platelets", "Platelets were low in 75% of Swedish patients" + r(3)],
["Creatinine, liver tests, lactate, glucose", "Organ injury", "Needed for drug doses and contrast"],
["Clotting tests", "Baseline", "Needed before drainage or heparin"],
["Chest X-ray", "Patches, cavities, fluid", "A normal film does not exclude small emboli"],
["CT of neck and chest with contrast", "Filling defect or swollen wall of the vein, abscess, lung emboli, empyema", "Best single test. In one review 95% of the jugular clots were diagnosed by CT, which shows how often it was used, not how accurate it is" + r(5)],
["Ultrasound of the neck veins", "Vein that does not compress, clot inside, no flow", "Fast, no radiation. Misses fresh clot and clot behind the jaw or collar bone" + r(5)],
["MRI with vein pictures", "Brain sinuses, soft tissue", "Use for headache, eye signs, weakness or drowsiness. Weaker for the lungs" + r(7)],
["Pus from neck, chest or joint", "Gram stain, aerobic and anaerobic culture", "Send in a sealed syringe or anaerobic medium, quickly"],
["Echocardiogram", "Valve infection", "If cultures stay positive, there is a murmur, or emboli continue"]])}
${box("amber", "A negative ultrasound is not the end", `<p>If the story fits and ultrasound is normal, continue treatment and arrange contrast CT. In one large series, of the 415 patients who grew <i>Fusobacterium</i>, 63% had a jugular clot but 91% had septic emboli.${r(2)}</p>`)}
<h3>Throat swabs</h3>
<p>An ordinary throat swab does not look for <i>Fusobacterium</i>, and guidelines do not ask for routine testing in a sore throat.${r(6)} A hospital study in Sweden linked it with age 13–30, symptoms for 3 days or less, no cough or cold symptoms, tonsil swelling or pus, and CRP of 50 mg/L or more. Together these had 68% sensitivity and 71% specificity, which is not enough to decide treatment alone.${r(15)}</p>
` },

{ id: "staging", title: "Scoring, staging and when to refer", html: `
<p>There is no validated score for Lemierre syndrome. Use the four features below and the patient's general state.</p>
${tbl(["Level", "Findings", "Action"], [
["Possible", "Recent sore throat with rigors, or with one-sided neck pain, but stable", "Blood cultures, blood tests, same-day review and imaging"],
["Likely", "Recent throat infection with high fever, and neck swelling or lung or joint signs", "Admit. Antibiotics now. Refer for contrast CT and ENT"],
["Confirmed", "Infected clot on imaging, or <i>Fusobacterium</i> in blood with septic emboli after throat infection", "Full course; search for pus; joint care by ENT, medicine or paediatrics"],
["Critical", "Shock, low oxygen, drowsiness, focal weakness, airway noise", "Airway, oxygen, fluids, antibiotics and transfer with an escort to intensive care"]])}
<div class="calc" data-calc="lemierrecalc"></div>
<h3>Where to treat</h3>
${tbl(["Place", "Do"], [
["Primary health centre", "Recognise it. Give oxygen and fluid if needed. Give the first IV dose of ceftriaxone if transfer will take time (2 g is 8 vials of 250 mg; if there are fewer, give what you have). Call and send"],
["10-bedded or district hospital", "Cultures if available, blood count, chest X-ray, neck ultrasound if someone is trained. Start ceftriaxone plus metronidazole. Arrange transfer the same day"],
["Regional or national referral hospital", "Contrast CT, ENT drainage, chest drain, intensive care, and a decision about heparin"]])}
<p>Write in the referral note: date of sore throat, drugs already given, time of cultures, time of first antibiotic dose, oxygen level and platelet count.</p>
` },

{ id: "manage", title: "Management", html: `
${tbl(["Time", "Step", "Detail"], [
["First minutes", "Airway, breathing, circulation", "Sit up if the throat is swollen. Call anaesthesia and ENT early for noisy breathing or drooling. Oxygen and IV fluid as on the <a href=\"#/d/sepsis-adult\">adult</a> or <a href=\"#/d/sepsis-child\">child</a> sepsis page"],
["First hour", "Cultures, then antibiotics", "Two sets of blood cultures. Do not hold antibiotics back to wait for a scan in a sick patient"],
["Same day", "Scan neck and chest", "Look for clot, pus, emboli and fluid around the lung"],
["Day 1", "Drain pus", "Neck abscess, empyema and infected joints need drainage as well as antibiotics" + r(1, 6)],
["Day 1–2", "Decide on anticoagulation", "With ENT, medicine and, if the brain is involved, neurology or neurosurgery"],
["Day 2–3", "Review cultures", "Keep cover for anaerobes even if only one organism grows, unless a specialist advises a change"],
["Day 3–5", "Still septic or worse?", "Repeat imaging. Look for new pus, clot growth, empyema, joint or heart infection"],
["After clear improvement", "Change to tablets", "One review found 2 weeks IV and then tablets, 4–6 weeks in total, seemed enough" + r(5)]])}
<h3>Which antibiotic, and why macrolides fail</h3>
<p><i>F. necrophorum</i> is naturally resistant to macrolides, fluoroquinolones, tetracyclines and aminoglycosides.${r(6)} So azithromycin given for a sore throat does not treat this organism, and gentamicin adds nothing against it. Most strains are killed by penicillins, ceftriaxone, beta-lactam with inhibitor, carbapenems and metronidazole. Some strains make beta-lactamase, and resistance figures depend on the laboratory rule used: in 313 British strains, penicillin resistance was 3 strains with the older rule and 73 (23%) with the newer rule.${r(14)} That is why penicillin alone is not a safe first choice while the patient is very ill.</p>
<p>Clindamycin is an alternative in real beta-lactam allergy, but resistance is rising.${r(6)} It is not on the Bhutan list.${r(24)} If the past reaction to penicillin was mild, discuss ceftriaxone rather than changing to a weaker drug.</p>
<p>Add cover for <i>Staphylococcus aureus</i>, as in your sepsis protocol, if there is skin infection, a central line, injecting, or a Gram stain showing clusters.</p>
<h3>Anticoagulation: what is known</h3>
${tbl(["Study", "Result", "Reading"], [
["712 patients pooled (2021)", "New clots or septic lesions less often with anticoagulation: odds ratio 0.59 (0.36–0.94). Major bleeding 2.9% overall" + r(8), "Suggests benefit, but not a trial"],
["Individual data review, 321 patients (2026)", "Clot growth 11.5% (15 of 131) with and 32.8% (21 of 64) without, counting only patients with a known result; odds ratio 0.34 (0.16–0.70). New lung emboli, death and bleeding were not clearly different" + r(9), "Less clot growth, no proven effect on survival"],
["Sweden, 51 patients with a jugular clot", "No clear difference between full dose, low dose and none; bad outcomes were rare" + r(4), "Most recovered without full-dose treatment"],
["Japan, 156 patients aged 16 or more", "Survival the same; hospital stay 11.7 days longer with anticoagulation" + r(10), "No gain seen; sicker patients may have been chosen"],
["Older pooled analysis (2020)", "Vein reopening and death not significantly different" + r(11), "Numbers too small"]])}
<p>All of this is observational. Sicker patients were often chosen for treatment, and deaths were few. A fair plan is:</p>
<ul><li><b>Consider it</b> when the clot grows despite good antibiotics, reaches the brain sinuses, is large or central, when emboli continue, or when there is another reason for anticoagulation.${r(1, 9)} Brain bleeding and planned surgery must be checked first.</li>
<li><b>Reasonable to withhold it</b> when the clot is limited to the jugular vein and the patient is improving.${r(9)}</li>
<li><b>Be careful</b> with very low platelets, bleeding, brain abscess or stroke, and before drainage.</li>
<li>If started, one review of 13 articles suggests 6–12 weeks.${r(12)} Treatment in older reports ran from 2 weeks to 6 months.${r(5)} Stop earlier if it causes harm or the clot has gone.</li></ul>
<h3>Surgery</h3>
<p>About half of the patients in the large series needed a procedure, and abscess drainage was the most common (35%).${r(2)} Tying off or removing the jugular vein is a rare last step for uncontrolled sepsis and belongs in a centre with the right surgeons.</p>
` },

{ id: "drugs", title: "Medicines and doses", html: `
${tbl(["Medicine", "Adult", "Child", "Notes"], [
[dr("ceftriaxone"), "2 g IV once daily" + r(17, 20), "80 mg/kg IV once daily, maximum 2 g" + r(17, 20), "Infuse over 30 minutes. Do not mix with calcium fluids such as Ringer's. Not for newborns who need IV calcium" + r(20)],
["Ceftriaxone when the brain or brain veins are infected", "2 g IV 12-hourly (4 g a day is the limit)" + r(17, 20), "100 mg/kg a day, once daily or split 12-hourly, maximum 4 g a day" + r(17, 20), "Add metronidazole; seek specialist advice"],
[dr("metronidazole"), "500 mg IV or by mouth 8-hourly" + r(17), "7.5 mg/kg IV or by mouth 8-hourly, maximum 500 mg a dose" + r(17), "Infuse over 1 hour. The Bhutan tablet is 400 mg, so 400 mg 8-hourly is used by mouth, as on the quinsy page" + r(24) + ". United States label: 15 mg/kg first dose, then 7.5 mg/kg 6-hourly in adults, maximum 4 g a day" + r(21) + ". One Canadian source for this illness gives children 30 mg/kg a day in 3 doses" + r(18)],
[dr("piptazo", "Piperacillin–tazobactam"), "4.5 g IV 6-hourly (one review: 8-hourly)" + r(1, 17, 22), "100 mg/kg of piperacillin IV 8-hourly, adult dose as the maximum" + r(17, 22), "Alternative to the pair above. Reduce in kidney failure. Not found on the Bhutan 2025 list" + r(24)],
[dr("meropenem"), "1 g IV 8-hourly" + r(17, 25), "From 3 months: 20 mg/kg IV 8-hourly, maximum 1 g. Meningitis: 40 mg/kg, maximum 2 g" + r(17, 25), "For resistant bacteria or failure; specialist advice. Not found on the Bhutan 2025 list"],
[dr("coamoxiclav", "Co-amoxiclav") + " by mouth", "500/125 mg 8-hourly" + r(17), "80–90 mg/kg a day of amoxicillin in 2 doses; from 20 kg, 500 mg 8-hourly or 1 g 12-hourly" + r(17), "Step-down only after clear improvement. This is a general WHO dose; no trial has tested it here"],
[dr("paracetamol"), "500 mg–1 g 4–6-hourly, maximum 4 g a day" + r(17), "10–15 mg/kg 6-hourly" + r(17), "Pain and fever"],
[dr("enoxaparin") + " if anticoagulation is chosen", "1 mg/kg under the skin 12-hourly" + r(23), "No dose is given here: the label does not set one for children. Ask a paediatric or blood specialist" + r(23), "Creatinine clearance below 30 mL/min: 1 mg/kg once daily" + r(23) + ". Heparin and warfarin are the other options on the Bhutan list"]])}
<h3>Worked sums</h3>
<ul><li><b>Child, 20 kg:</b> ceftriaxone 80 × 20 = 1,600 mg once daily. Metronidazole 7.5 × 20 = 150 mg 8-hourly, which is 30 mL of the 5 mg/mL infusion over 1 hour.</li>
<li><b>Child, 40 kg:</b> ceftriaxone 80 × 40 = 3,200 mg, so give the maximum, 2 g. Metronidazole 7.5 × 40 = 300 mg (60 mL) 8-hourly.</li>
<li><b>Adult, 60 kg, on enoxaparin:</b> 60 mg 12-hourly.</li></ul>
${box("amber", "Metronidazole with warfarin", `<p>Metronidazole makes warfarin stronger and raises the INR.${r(21)} Check INR often, or stay on heparin while metronidazole continues.</p>`)}
<p>Total length for all ages: usually 3–6 weeks, decided by drainage, fever, CRP and scans.${r(6, 7)}</p>
` },

{ id: "populations", title: "Children, pregnancy, older adults and other groups", html: `
${tbl(["Group", "What changes"], [
["Under 2 years", "Vague signs. Look at the ears and mastoid. Complicated ear infection with this organism is concentrated in this age" + r(6) + ". Low threshold for a scan of brain veins"],
["Older children", "Up to two-thirds need intensive care in published reports, which favour severe cases" + r(7) + ". About 1 in 10 have lasting effects"],
["Teenagers and young adults", "The typical group. Ask about recent glandular fever. Explain why a long course matters, because they feel well long before it is over"],
["Over 50 years", "Less typical. Look harder for dental disease, cancer, diabetes or another source"],
["Pregnancy", "Do not delay a needed CT; ultrasound first if quick. Ceftriaxone is widely used. Discuss metronidazole and heparin with the obstetrician. No pregnancy trial was found"],
["Kidney failure", "Reduce piperacillin–tazobactam, meropenem and enoxaparin. Ceftriaxone needs no change for kidney failure alone" + r(20)],
["Severe liver disease", "Metronidazole builds up; use lower doses with care" + r(21)],
["Low platelets", "Often due to sepsis. It usually improves with treatment; it affects timing of heparin and drainage"]])}
` },

{ id: "scenarios", title: "Lemierre syndrome with other conditions, and a worked case", html: `
${tbl(["Situation", "What to do"], [
["With peritonsillar abscess", "Drain the abscess and scan the vein if fever continues after drainage"],
["With a brain sinus clot", "See <a href=\"#/d/cerebral-venous-thrombosis\">cerebral venous thrombosis</a>. Use the meningitis dose. Anticoagulation is more often considered here"],
["With empyema", "Chest drain early; antibiotics alone are not enough"],
["With a hot joint", "Aspirate the same day; see <a href=\"#/d/septic-arthritis-adult\">septic arthritis</a>"],
["With stroke or face weakness", "The carotid artery may be involved. Arterial problems were found in 7.7% of pooled cases, and 12% of those patients died" + r(26)]])}
<h3>Worked case: a student with "pneumonia"</h3>
<p>A 19-year-old college student had a sore throat ten days ago. He was given azithromycin and felt better. He now has shaking chills, sharp right-sided chest pain and a stiff neck. Temperature 39.6 °C, pulse 128, BP 98/60, oxygen 91% on air. The throat looks almost normal. He has a tender band along the left side of the neck. Platelets are 62 × 10<sup>9</sup>/L. The X-ray shows four round patches, one with a small cavity.</p>
<ol><li><b>What does not fit simple pneumonia?</b> Several round patches, neck pain on one side, and a sore throat ten days before.</li>
<li><b>What next?</b> Oxygen, fluid, two sets of blood cultures, then ceftriaxone 2 g and metronidazole 500 mg IV. He is sick, so the scan must not delay the drugs.</li>
<li><b>Scan:</b> contrast CT shows a clot in the left internal jugular vein, septic emboli and no neck abscess.</li>
<li><b>Heparin?</b> The clot is limited to the jugular vein and platelets are low. The team holds heparin and plans another scan.</li>
<li><b>Course:</b> cultures grow <i>Fusobacterium necrophorum</i>. Fever continues for 8 days. Repeat CT shows no new clot and no empyema. He changes to tablets after two weeks and finishes at five weeks.</li>
<li><b>Lesson:</b> azithromycin could not treat this organism, and eight days of fever did not mean the plan was wrong.</li></ol>
` },

{ id: "complications", title: "Complications and prognosis", html: `
${tbl(["Complication", "How often", "Look for"], [
["Septic lung emboli, cavities, empyema", "Lung in 71%" + r(2), "Chest pain, low oxygen, new fluid"],
["Joint, bone or muscle infection", "15%" + r(2), "Pain on moving, limp, back pain"],
["Brain vein clot", "20%" + r(2), "Headache, vomiting, double vision, seizure"],
["Infection inside the skull", "11%" + r(2), "Drowsiness, weakness"],
["Liver abscess", "2%" + r(2), "Right upper pain"],
["New clot or new septic lesion in hospital", "5% and 11%" + r(2), "Fever that returns, new site of pain"],
["Bleeding in hospital", "3%" + r(2), "Mostly matters when on heparin"],
["Death", "About 4%" + r(2, 8), "Shock, brain disease, late diagnosis"]])}
<p>About 10% have lasting problems. Cranial nerve palsy and bone or joint damage were the most frequent.${r(8)} Disease inside the skull raised the chance of new clots and septic lesions (odds ratio 2.35).${r(8)} A 6-year-old in Saudi Arabia died of multi-organ failure after ten days of fever before admission, which shows that late disease can still be fatal.${r(16)}</p>
` },

{ id: "followup", title: "Follow-up and counselling", html: `
${tbl(["When", "Check"], [
["Before discharge", "No fever, eating, oxygen normal on air, CRP falling, plan for the rest of the antibiotics, named clinic"],
["Each week during treatment", "Fever, neck, chest, joints, blood count and CRP. Liver tests on long courses. Ask about numb hands or feet on long metronidazole" + r(21) + ""],
["End of antibiotics", "Chest X-ray. Repeat neck scan if swelling remains or if it would change anticoagulation"],
["About 3 months", "Breathing, joint movement, nerve function, school or work. Stop anticoagulation if it was started and the reason has passed"]])}
<p>These review times are practical suggestions. No study has tested them.</p>
<h3>Words for the patient</h3>
<ul><li>"A germ from your throat infected a vein in your neck. Small pieces went to your lungs."</li>
<li>"You will feel well before the germ is gone. Please finish every tablet."</li>
<li>"Come back at once for fever, chills, chest pain, bad headache, a painful joint or new neck swelling."</li>
<li>"It is not passed to your family in the way that flu is. It rarely comes back."</li></ul>
<p>No reliable figure for recurrence was found. Routine testing for clotting disorders is not proven to help after one episode with a clear infection.</p>
<h3>Can it be prevented?</h3>
<p>Most sore throats need no antibiotic, and giving one to everyone to prevent this rare illness is not supported. What helps is clear advice: a sore throat that gets worse after day 4–5, or any rigors or one-sided neck swelling, needs a second look. This return advice is a practical suggestion, not a tested rule.</p>
` },

{ id: "images", title: "Images and what they show", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Clinical flowcharts", html: `
${F.chart("1 · Sore throat, then rigors", [
F.s("Sore throat within the last month; now fever or rigors"), F.a,
F.d("Neck swelling, chest signs, hot joint, or looks septic?"), F.a,
F.b([["No", F.s("Examine again, blood count, clear return advice within 24–48 h")], ["Yes", F.e("Two blood cultures, then ceftriaxone + metronidazole")]]), F.a,
F.s("Contrast CT neck and chest (ultrasound if CT is not available)"), F.a,
F.b([["Clot or emboli", F.s("Lemierre syndrome: 3–6 weeks; drain pus")], ["Abscess only", F.s("Treat as deep neck infection")], ["Nothing found", F.s("Continue, follow cultures, search for another source")]])])}
${F.chart("2 · Should this patient have anticoagulation?", [
F.s("Infected jugular clot confirmed; antibiotics running"), F.a,
F.d("Active bleeding, brain bleed, very low platelets or surgery soon?"), F.a,
F.b([["Yes", F.s("Hold. Review every day")], ["No", F.d("Clot growing, in brain sinuses, large or central, or emboli continuing?")]]), F.a,
F.b([["Yes", F.s("Discuss heparin or enoxaparin with the team")], ["No", F.ok("Antibiotics and repeat scan are reasonable")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
<ul><li><b>The throat can look normal</b> when the neck vein is infected.</li>
<li>Several round lung patches in a healthy young person: ask about a sore throat.</li>
<li>Low platelets with sepsis after a sore throat is a useful clue.</li>
<li>Tell the laboratory to keep the anaerobic bottle longer.</li>
<li>Slow fever is common. New pain is the better warning.</li></ul>
${tbl(["Mistake", "Why it harms", "Better"], [
["Giving azithromycin for a worsening sore throat", "The organism is resistant", "Beta-lactam if an antibiotic is needed; examine the neck"],
["Ceftriaxone alone", "Weaker cover for mixed anaerobes and beta-lactamase strains", "Add metronidazole"],
["Metronidazole alone", "Leaves streptococci untreated", "Pair with a beta-lactam"],
["Stopping at 7–10 days because fever has gone", "Bacteria remain in the clot", "3–6 weeks"],
["Trusting a normal neck ultrasound", "Areas behind the jaw and collar bone are hidden", "Contrast CT"],
["Automatic heparin for everybody", "Benefit unproven, bleeding possible", "Decide case by case"],
["Treating empyema with antibiotics only", "Pus stays", "Drain"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which vein is infected in Lemierre syndrome?", "The internal jugular vein.")}
${qa("Student", "Which organism is the usual cause, and what kind is it?", "<i>Fusobacterium necrophorum</i>, a Gram-negative anaerobic rod.")}
${qa("Student", "Where do most emboli go?", "To the lungs. In 712 patients the lung was involved in 71%.")}
${qa("Intern/MO", "Why does azithromycin fail?", "<i>F. necrophorum</i> is naturally resistant to macrolides.")}
${qa("Intern/MO", "What are the adult starting doses of ceftriaxone and metronidazole?", "Ceftriaxone 2 g IV once daily and metronidazole 500 mg IV 8-hourly.")}
${qa("Intern/MO", "A child weighs 15 kg. Work out both doses.", "Ceftriaxone 80 × 15 = 1,200 mg once daily. Metronidazole 7.5 × 15 = 112.5 mg 8-hourly, about 22.5 mL of the 5 mg/mL infusion.")}
${qa("Intern/MO", "Neck ultrasound is normal, but the story fits. What now?", "Keep treating and arrange contrast CT. Ultrasound can miss fresh clot and clot behind the jaw or collar bone.")}
${qa("Specialist", "What does the 2026 individual-patient review say about anticoagulation?", "Clot growth was less common (11.5% against 32.8%), but there was no clear effect on new lung emboli, death or bleeding. The data are observational.")}
${qa("Specialist", "When is anticoagulation most reasonable?", "Clot growth on good antibiotics, brain sinus clot, large or central clot, or continuing emboli, after checking bleeding risk.")}
${qa("Specialist", "Why did measured penicillin resistance jump from 3 to 73 of 313 strains?", "The same strains were judged by a newer, stricter laboratory cut-off.")}
${qa("Viva", "Fever continues on day 7. Has treatment failed?", "Not by itself. In the Swedish study fever took 12 days to settle when there was a jugular clot. Examine again and repeat imaging if there is a new symptom, rising CRP or continuing sepsis.")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Cheng BYC, Priel E, Mithoowani S. Lemierre syndrome. CMAJ 2026;198(15):E595. <a href="https://doi.org/10.1503/cmaj.251533" target="_blank" rel="noopener">doi</a></li>
<li id="ref-2">Frehner M, Fumagalli RM, Brugger SD, et al. Microbiological diversity among patients with Lemierre syndrome and clinical implications. Infection 2025;53:1745–54. <a href="https://doi.org/10.1007/s15010-025-02489-w" target="_blank" rel="noopener">doi</a></li>
<li id="ref-3">Nygren D, Holm K. Invasive infections with Fusobacterium necrophorum including Lemierre's syndrome: an 8-year Swedish nationwide study. Clin Microbiol Infect 2020;26:1089.e7–12. <a href="https://doi.org/10.1016/j.cmi.2019.12.002" target="_blank" rel="noopener">doi</a></li>
<li id="ref-4">Nygren D, Elf J, Torisson G, et al. Jugular vein thrombosis and anticoagulation therapy in Lemierre's syndrome: 82 patients. Open Forum Infect Dis 2021;8:ofaa585. <a href="https://doi.org/10.1093/ofid/ofaa585" target="_blank" rel="noopener">doi</a></li>
<li id="ref-5">Johannesen KM, Bodtger U. Lemierre's syndrome: current perspectives on diagnosis and management. Infect Drug Resist 2016;9:221–7. <a href="https://doi.org/10.2147/IDR.S95050" target="_blank" rel="noopener">doi</a></li>
<li id="ref-6">Paret M, Katzenellenbogen G, Zilberman T, et al. Infections caused by Fusobacterium species: a narrative review. Infect Dis Ther 2026;15:1633–47. <a href="https://doi.org/10.1007/s40121-026-01348-x" target="_blank" rel="noopener">doi</a></li>
<li id="ref-7">Lavalle S, Masiello E, Cocuzza S, et al. Pediatric Lemierre's syndrome: a comprehensive literature review. Pediatr Rep 2024;16:201–13. <a href="https://doi.org/10.3390/pediatric16010018" target="_blank" rel="noopener">doi</a></li>
<li id="ref-8">Valerio L, Zane F, Sacco C, et al. Patients with Lemierre syndrome have a high risk of new thromboembolic complications, clinical sequelae and death: 712 cases. J Intern Med 2021;289:325–39. <a href="https://doi.org/10.1111/joim.13114" target="_blank" rel="noopener">doi</a></li>
<li id="ref-9">Tsuda H, Miyazato Y, Nakao S, et al. Anticoagulation therapy for Lemierre syndrome: review and individual participant data analysis. Thromb J 2026;24:61. <a href="https://doi.org/10.1186/s12959-026-00889-y" target="_blank" rel="noopener">doi</a></li>
<li id="ref-10">Senda A, Fushimi K, Morishita K. Anticoagulation treatment in patients with septic thrombophlebitis of the internal jugular vein. West J Emerg Med 2025;26:1590–7. <a href="https://doi.org/10.5811/westjem.47130" target="_blank" rel="noopener">doi</a></li>
<li id="ref-11">Gore MR. Lemierre syndrome: a meta-analysis. Int Arch Otorhinolaryngol 2020;24:e379–85. <a href="https://doi.org/10.1055/s-0039-3402433" target="_blank" rel="noopener">doi</a></li>
<li id="ref-12">Adedeji A, Chukwura O, Obafemi T, et al. Anticoagulation strategies in the management of Lemierre syndrome: a systematic review. Ann Pharmacother 2021;55:658–65. <a href="https://doi.org/10.1177/1060028020957620" target="_blank" rel="noopener">doi</a></li>
<li id="ref-13">Eilbert W, Singla N. Lemierre's syndrome. Int J Emerg Med 2013;6:40. <a href="https://doi.org/10.1186/1865-1380-6-40" target="_blank" rel="noopener">doi</a></li>
<li id="ref-14">Perry MD, Vranckx K, Copsey-Mawer S, et al. First large-scale study of antimicrobial susceptibility in Fusobacterium necrophorum. Anaerobe 2023;80:102717. <a href="https://doi.org/10.1016/j.anaerobe.2023.102717" target="_blank" rel="noopener">doi</a></li>
<li id="ref-15">Pagels J, Torisson G, Wasserstrom L, et al. Symptoms predictive of Fusobacterium necrophorum pharyngotonsillitis. Eur J Clin Microbiol Infect Dis 2024;43:1099–107. <a href="https://doi.org/10.1007/s10096-024-04827-6" target="_blank" rel="noopener">doi</a></li>
<li id="ref-16">AlEed A. Lemierre's syndrome presenting with multisystem complications in a child: case report and literature review. Reports (MDPI) 2025;8:7. <a href="https://doi.org/10.3390/reports8010007" target="_blank" rel="noopener">doi</a></li>
<li id="ref-17">World Health Organization. The WHO AWaRe antibiotic book: web annex, infographics. Geneva: WHO; 2022. <a href="https://www.who.int/publications/i/item/9789240062382" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-18">Bugs &amp; Drugs (Canada). Jugular vein septic phlebitis (Lemierre's syndrome). Read January 2027. <a href="https://bugsanddrugs.org/CDDB1EE5-48BA-46EF-A2E0-82B2E5C21685" target="_blank" rel="noopener">page</a></li>
<li id="ref-19">Akron Children's Hospital. Deep space neck infection clinical practice guidelines. Revised May 2022. <a href="https://www.akronchildrens.org/files/1448936/file/deep-space-neck-infection-clinical-practice-guidelines-revised-may-2022.pdf" target="_blank" rel="noopener">PDF</a></li>
<li id="ref-20">Ceftriaxone for injection, United States label (Hospira), 2026. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=03283208-8616-4117-9d2b-aa8046017a4f" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-21">Metronidazole injection, United States label (Hospira), 2026. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=49360d6f-c8b3-420e-af75-154cf7b05255" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-22">Piperacillin and tazobactam for injection, United States label (WG Critical Care), 2026. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=17a400ae-cbaa-4d07-95f4-c6917dfc0585" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-23">Enoxaparin sodium injection, United States label (NorthStar), 2024. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=014c6710-f2c4-fd1e-e063-6394a90ae525" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-24">Ministry of Health, Bhutan. National Essential Medicines List 2025; Standard Treatment Guidelines 2024.</li>
<li id="ref-25">Meropenem for injection, United States label (Xellia). <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=06d84c55-94ff-46e5-8477-b8881c12eb0a" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-26">Pleming W, Barco S, Voci D, et al. Cardiac and cerebral arterial complications of Lemierre syndrome. Hamostaseologie 2022;42:261–7. <a href="https://doi.org/10.1055/a-1694-8723" target="_blank" rel="noopener">doi</a></li>
</ol>` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [
["Read in full or nearly in full", "<span class='pass'>Done</span>", "References 1, 2, 5, 6, 9, 10 and 13; the methods, summary and first results of 4; the clinical parts of 7"],
["Read as a summary only", "<span class='flag'>Limited</span>", "References 3, 8, 11, 12, 14, 15 and 26. Their figures were not checked against the full papers"],
["Adult and child doses", "<span class='pass'>Checked</span>", "WHO book against United States labels. The labels are for serious infections in general, not for this illness by name"],
["Enoxaparin dose", "<span class='flag'>One new source</span>", "United States label; it agrees with the clot page in this app"],
["Anticoagulation", "<span class='flag'>Uncertain</span>", "No trial exists"],
["Bhutan data", "<span class='flag'>Not available</span>", "No local case report or figure found. The medicines list and treatment guidelines were searched directly"],
["Older key review (Riordan 2007)", "<span class='flag'>Not available</span>", "The full text could not be opened, so it is not used"]], "qc")}
` }
]
});
