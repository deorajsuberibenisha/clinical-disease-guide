/* Subdural empyema, batch N-466, 1 Jan 2027. Sources are listed in the references and the quality check section. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "subdural-empyema",
title: "Subdural empyema",
subtitle: "Pus over the brain from sinus, ear, surgery or infant meningitis: a same-day brain surgery emergency",
age: "All ages", specs: ["nsurg", "neuro", "id", "emerg", "ent", "paeds"],
keywords: ["subdural empyema", "SDE", "intracranial empyema", "pus around the brain", "extradural abscess", "epidural abscess intracranial", "sinusitis complication", "frontal sinusitis headache", "Pott's puffy tumour", "mastoiditis complication", "otogenic intracranial infection", "parafalcine empyema", "burr hole", "craniotomy", "Streptococcus anginosus", "Streptococcus milleri", "infant meningitis subdural", "fever headache seizure"],
related: ["brain-abscess","sinusitis-child","rhinosinusitis-adult","acute-mastoiditis","chronic-suppurative-otitis-media","meningitis-adult","meningitis-child","cerebral-venous-thrombosis","cavernous-sinus-thrombosis","orbital-cellulitis","raised-icp-adult","epilepsy-child","epilepsy-adult","first-seizure-adult","sepsis-adult","chronic-subdural-adult"],
updated: "1 Jan 2027", review: "Jan 2028", evidenceTo: "Jan 2027",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Pus collects between the two outer coverings of the brain. Think of it when sinusitis or ear infection is followed by worsening headache, fever, vomiting, drowsiness, a seizure or weakness. It can kill quickly and needs antibiotics now and a neurosurgeon the same day.${r(5)}</p>
<div class="glance">
<div><h4>Who</h4><p>Often a boy or young man with sinusitis. In the largest series the mean age was 15 years.${r(5)} In infants it usually follows meningitis.${r(3)}</p></div>
<div><h4>Scan</h4><p>MRI with contrast is best; contrast CT if MRI is not available.${r(3)} An early or plain CT can look normal.${r(7)}</p></div>
<div><h4>No lumbar puncture</h4><p>It helps little and can cause the brain to herniate.${r(3)}</p></div>
<div><h4>First doses, adult</h4><p>${dr("ceftriaxone")} 2 g IV 12-hourly and ${dr("metronidazole")} 500 mg IV 8-hourly.${r(4)} Add ${dr("vancomycin")} when Staphylococcus is likely.</p></div>
<div><h4>First doses, child</h4><p>Ceftriaxone 50 mg/kg IV 12-hourly (at most 2 g a dose) and metronidazole 7.5 to 10 mg/kg IV 8-hourly (at most 500 mg a dose).${r(8)}</p></div>
<div><h4>Surgery</h4><p>Drain the pus, and the sinus or ear that fed it.${r(3, 5)}</p></div>
</div>
${box("bt", "Bhutan note", `<p>The national guideline has no section on this disease. For children with meningitis it says that persistent fever with focal signs or falling consciousness suggests a subdural collection or abscess and calls for referral.${r(1)} Ceftriaxone 1 g and vancomycin are listed for regional and national referral hospitals, and the 250 mg ceftriaxone vial down to PHC.${r(2)} An adult dose of 2 g needs eight 250 mg vials where the 1 g vial is not stocked. Brain surgery is at JDWNRH. Give the first doses before the patient travels.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
<p>The dura and arachnoid are two thin sheets over the brain. Pus between them spreads freely over the surface and along the midline fold, which is why a thin layer can make a person very ill. Pus outside the dura (epidural or extradural abscess) is held back by the bone and is usually slower and less severe. Both can be present together.</p>
${tbl(["Source", "Who", "Usual germs"], [
["Frontal, ethmoid or sphenoid sinusitis" + r(3), "School age to young adult; 74% of an Oxford children's series" + r(6), "Streptococcus anginosus group, other streptococci, anaerobes"],
["Ear infection and mastoiditis", "The commonest source in a series of 98 Indian children (35%)" + r(9), "Mixed: streptococci, anaerobes, Gram-negatives, sometimes Pseudomonas"],
["Bacterial meningitis", "Under 5 years, mostly infants" + r(3), "Pneumococcus, Haemophilus type b, meningococcus; in the youngest group B streptococcus, E. coli, Listeria, Salmonella" + r(7)],
["Head injury or brain surgery, burr hole for old blood clot" + r(3, 12), "Any age", "Staphylococcus aureus, hospital Gram-negatives"],
["Blood spread", "Rare" + r(3), "Depends on the source"],
["TB", "Very rare; reported in an Indian boy of 12 with a father with TB" + r(13), "Mycobacterium tuberculosis"]
])}
<p>In a South African unit it made up 15% of all admissions for infection inside the skull (699 patients in 15 years).${r(5)} In a Nigerian series of 49, half had sinusitis.${r(12)} No figure for Bhutan was found.</p>
` },

{ id: "patho", title: "How it happens", html: `
${F.chart("From a blocked sinus to raised brain pressure", [
F.s("Infected frontal sinus, middle ear, wound or meninges"), F.a,
F.b([["By veins", F.s("Infected clot travels through small veins that have no valves")], ["Through bone", F.s("Skull bone is eroded; a soft forehead swelling may appear")]]), F.a,
F.s("Pus spreads thinly over the brain surface and along the midline"), F.a,
F.b([["Inflamed cortex", F.s("Seizures, weakness")], ["Inflamed veins", F.s("Vein and sinus clots, brain infarct")], ["Swelling", F.s("Raised pressure, midline shift")]]), F.a,
F.e("Coma and herniation if not drained")])}
<p>Much of the harm comes from swollen brain and clotted veins, not from the size of the pus. So a layer of only a few millimetres with drowsiness or weakness is still an emergency. In the Oxford children 21% had venous sinus thrombosis and 12% had an infarct.${r(6)}</p>
<p>In infants a thin, clear (sterile) fluid collection is common during meningitis and usually settles. Pus is different: the baby stays febrile, the head grows or the fontanelle bulges, and the fluid enhances or restricts on scan.</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Question", "What sources say", "Use here"], [
["Antibiotics before or after the pus is sampled?", "For brain abscess, the European guideline allows waiting for surgery if it is near, preferably within 24 hours, and the illness is not severe." + r(10) + " The Scottish page also prefers samples first in stable patients" + r(4), "Subdural empyema moves fast and transfer in Bhutan is long: give the first doses now. Wait only if the neurosurgeon asks for it and theatre is ready"],
["Ceftriaxone in children", "50 mg/kg every 12 hours, at most 2 g a dose" + r(8, 1) + "; an Oxford brain abscess guide gives 100 mg/kg once a day, at most 4 g" + r(24), "The daily total is the same. This page uses 50 mg/kg every 12 hours"],
["Metronidazole dose in children", "7.5 mg/kg every 8 hours in an Oxford guide (with a first dose of 15 mg/kg from 1 to under 2 months of age)" + r(24) + " and on this app's " + P("brain-abscess", "Brain abscess") + " page; 10 mg/kg every 8 hours in a US children's hospital pathway" + r(8), "Either is acceptable, at most 500 mg a dose. 10 mg/kg is from a pathway written for this very infection"],
["How long", "European guideline for brain abscess: 6 to 8 weeks." + r(10) + " Scottish guideline: about 4 weeks if surgically treated, 6 to 8 if aspirated or not drained." + r(4) + " US children's pathway: 4 to 8 weeks" + r(8), "Plan 6 weeks and adjust to the scan, CRP and how well it was drained"],
["Seizure prevention", "An older children's review advises it." + r(7) + " The Merck Manual and European guideline do not" + r(3, 10), "Treat seizures; do not give routine prevention. Surgeons may choose a short course"],
["Craniotomy or burr hole", "699 patients: wide opening gave better results and fewer repeat operations." + r(11) + " A Nigerian unit used burr holes with washout in 82% and found them workable" + r(12) + ", and in 98 Indian children pus came back more often after craniotomy" + r(9), "The surgeon decides. Craniotomy is usually preferred; the 699-patient group kept burr holes or small openings for septic shock, pus along the midline, and infants after meningitis" + r(11)],
["Surgery for all?", "Children with no deficit and a small layer (median 7 mm) have done well with antibiotics and sinus drainage alone" + r(6), "Only a neurosurgeon should make that choice, with repeat scans"],
["Steroids", "Only for severe swelling or threatened herniation" + r(10), "Not routine"]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "How often", "Remark"], [
["Fever", "88% of children" + r(6), "May be masked by earlier antibiotics"],
["Headache", "79% of children" + r(6) + "; 74% in the Nigerian series" + r(12), "Gets worse each day; not relieved by simple tablets"],
["Altered consciousness", "55%" + r(12), "A late and dangerous sign"],
["Seizures", "About 40%" + r(7, 12), "Often begin in one limb or half of the face"],
["Weakness, vomiting", "Less than half of children" + r(6), "Commoner with subdural than epidural pus"],
["Fever, headache and a focal sign together", "About a quarter" + r(6), "Do not wait for all three"]
])}
<p>Illness before admission lasts a median of 7 days;${r(6)} 12 days in an Indian series.${r(9)}</p>
<h3>Look for the source</h3>
<ul><li>Face pain, blocked nose, soft doughy swelling of the forehead (infected frontal bone), swollen eyelid: ${P("sinusitis-child", "Sinusitis in children")}, ${P("rhinosinusitis-adult", "Rhinosinusitis in adults")}, ${P("orbital-cellulitis", "Orbital cellulitis")}.</li>
<li>Foul ear discharge, swelling behind the ear, unsteady walk: ${P("acute-mastoiditis", "Mastoiditis")}, ${P("chronic-suppurative-otitis-media", "Chronic ear discharge")}.</li>
<li>Recent skull surgery, wound leak, head injury, dental infection.</li></ul>
<h3>Infants</h3>
<p>Meningitis that is not improving: fever that stays or returns, poor feeding, high cry, bulging fontanelle, growing head, seizures, one side moving less. Measure the head every day in any baby with meningitis.</p>
<h3>Under the tentorium</h3>
<p>Ear infection may send pus around the cerebellum. Headache at the back, stiff neck, unsteadiness and few focal signs make it look like plain meningitis. Blocked brain fluid is common (77% of 22 patients, of whom 5 died).${r(14)}</p>
${box("red", "Red flags", `<ul><li>Sinusitis or ear infection with vomiting, drowsiness, confusion or neck stiffness</li><li>First seizure in someone with fever or a recent cold</li><li>Any new weakness, speech trouble, double vision</li><li>Forehead swelling</li><li>Falling coma score, slow pulse with high blood pressure, unequal pupils: herniation</li><li>Meningitis in a baby not improving on the right antibiotic</li></ul>`)}
<h3>The typical patient</h3>
<p>A 14-year-old boy had a cold two weeks ago, then pain over the forehead. For three days he has had fever and vomiting. This morning his left arm jerked for two minutes and now it is weak.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Points to it", "How to tell it apart"], [
["Bacterial meningitis", "Fever, stiff neck, no focal sign", "Scan first if there is a focal sign, seizure, drowsiness, sinus or ear source. " + P("meningitis-adult", "Adult") + ", " + P("meningitis-child", "child")],
["Brain abscess", "Slower, focal sign, ring on the scan", P("brain-abscess", "Brain abscess") + ". Both may be present (12% of the Oxford children)" + r(6)],
["Epidural abscess", "Headache and fever, alert, few signs", "Lens shape on the scan"],
["Venous sinus clot", "Headache, seizure, swelling of discs", P("cerebral-venous-thrombosis", "Cerebral venous thrombosis") + "; may be caused by the pus"],
["Cavernous sinus clot", "Bulging red eye, eye does not move", P("cavernous-sinus-thrombosis", "Cavernous sinus thrombosis")],
["Viral encephalitis", "Behaviour change, no source", "MRI, CSF when safe"],
["TB meningitis or tuberculoma", "Weeks of illness, contact", P("tb-adult", "TB")],
["Neurocysticercosis", "Seizure without fever", P("neurocysticercosis", "Neurocysticercosis")],
["Old blood under the dura", "Older person, fall, blood thinner, no fever", P("chronic-subdural-adult", "Chronic subdural haematoma") + "; it can become infected"],
["Sterile fluid in infant meningitis", "Baby improving, fluid same as CSF", "Repeat ultrasound or MRI"],
["Migraine or plain sinusitis", "No fever or drowsiness, normal examination", "Do not use these labels when a red flag is present"]
])}
` },

{ id: "invest", title: "Investigations", html: `
<p>Order of action: blood cultures, first antibiotics, scan, neurosurgeon. Do not let the scan delay antibiotics in a sick patient.</p>
${tbl(["Test", "What to look for", "Remark"], [
["MRI with contrast and diffusion", "Crescent of fluid over the brain or along the midline, bright rim, pus bright on diffusion", "Best test." + r(3) + " One children's review gives a sensitivity of 93%" + r(7)],
["CT with contrast", "Thin dark crescent with a bright inner edge, swelling or shift greater than the layer explains; sinus and bone windows", "Use when MRI is not at hand." + r(3) + " Up to half of early CTs may look normal" + r(7)],
["Vein study (CT or MR venogram)", "Clot in a venous sinus", "Ask for it with the first scan when possible"],
["Cranial ultrasound", "Fluid over the brain in an infant with an open fontanelle", "Good first look" + r(7) + "; cannot always tell pus from clear fluid"],
["Blood cultures, two sets", "Germ", "Before antibiotics if it takes only minutes" + r(4)],
["Full count, CRP, kidney function, sodium, glucose, clotting, group and save", "Baseline and for theatre", "A normal white count does not exclude it"],
["Pus from surgery, sinus or ear", "Gram stain, culture with and without oxygen, TB tests if slow", "Cultures are often sterile after antibiotics: 96% in the Nigerian series" + r(12)],
["HIV test", "Poor immunity", "With consent"]
])}
${box("red", "Lumbar puncture", `<p>Do not do it when subdural empyema is possible. It gives little and can cause herniation; it is contraindicated until a scan has excluded a mass.${r(3)} If meningitis is also possible, take blood cultures and give meningitis doses of antibiotics without the CSF.</p>`)}
<p>If the scan is normal but the story is strong, repeat it or get MRI within a day. Do not send the patient home.</p>
` },

{ id: "staging", title: "Severity, and first-dose calculator", html: `
${tbl(["Level", "Signs", "Plan"], [
["Alert, no deficit", "Headache and fever, coma score 15", "Same-day scan and neurosurgical call"],
["Brain affected", "Drowsy, seizure or weakness", "Antibiotics now, urgent transfer with escort, theatre on arrival"],
["Critical", "Coma score 8 or less, unequal pupils, repeated seizures", "Airway, pressure treatment, immediate transfer"]
])}
<p>Signs of a poor result in Indian children were a coma score of 8 or less, a clot in a brain vein and a brain infarct.${r(9)}</p>
<div class="calc" data-calc="subduralempyemacalc"></div>
<p><b>Worked sums for a child of 24 kg.</b> Ceftriaxone 50 × 24 = 1,200 mg every 12 hours. Metronidazole at 7.5 mg/kg = 180 mg (36 mL of 5 mg/mL) or at 10 mg/kg = 240 mg (48 mL) every 8 hours. Mannitol 20% at 0.25 g/kg = 6 g = 30 mL.</p>
` },

{ id: "manage", title: "Management", html: `
<h3>A. First hour, at any facility</h3>
<ol><li>Airway, oxygen, IV access, glucose. Head up 30 degrees, head straight.</li>
<li>Record coma score, pupils and limb power with the time.</li>
<li>Blood cultures if it takes only minutes, then antibiotics at once (table below). A PHC that has only ceftriaxone should give it and say so in the letter.</li>
<li>Stop any seizure (below). Treat shock: ${P("sepsis-adult", "Sepsis")}.</li>
<li>Nil by mouth. No lumbar puncture. No blood thinners until the scan and surgeon allow.</li>
<li>Phone JDWNRH neurosurgery and ENT, and arrange transfer while treatment is running.</li></ol>
<h3>B. Antibiotics to start</h3>
${tbl(["Situation", "Adult", "Child"], [
["From sinus, ear or unknown source", dr("ceftriaxone") + " 2 g IV every 12 hours + " + dr("metronidazole") + " 500 mg IV every 8 hours" + r(4), "Ceftriaxone 50 mg/kg IV every 12 hours (at most 2 g a dose) + metronidazole 7.5 to 10 mg/kg IV every 8 hours (at most 500 mg a dose)" + r(8)],
["Add when Staphylococcus is likely: bone infection, wound, surgery, abscess on the skin, very ill", dr("vancomycin") + " 15 to 20 mg/kg IV every 8 to 12 hours, as on " + P("meningitis-adult", "Meningitis") + " (US guideline: 30 to 60 mg/kg a day in 2 or 3 doses" + r(27) + "; the Bhutan dose is the lowest step, 15 mg/kg every 12 hours" + r(28) + "), with blood levels 15 to 20 mg/L" + r(4, 27), "3 months to under 12 years: 20 mg/kg every 6 hours. 12 years and over: 15 mg/kg every 6 hours. First doses at most 1 g each; then by level" + r(8) + ". A second children's hospital starts at 60 to 80 mg/kg a day" + r(25) + ". Less in kidney disease"],
["After brain surgery", dr("meropenem") + " + vancomycin (or linezolid)" + r(10) + ". Dose from the specialist", "Meropenem 40 mg/kg IV every 8 hours, at most 2 g a dose (label dose for meningitis, 3 months and over)" + r(15) + " + vancomycin"],
["Long-standing foul ear, diabetes or many past antibiotics: Pseudomonas", "Ceftazidime 2 g IV every 8 hours in place of ceftriaxone, with metronidazole" + r(4, 26) + "; less in kidney disease" + r(26) + "; not found in the 2025 national list, so ask the specialist", "Specialist choice"],
["Infant under 3 months, from meningitis", "", dr("cefotaxime") + " 50 mg/kg IV every 6 hours" + r(1) + " + " + dr("ampicillin") + " as on " + P("meningitis-child", "Meningitis in children") + "; newborns need newborn doses"],
["Severe penicillin allergy", "Vancomycin + " + dr("ciprofloxacin") + " 400 mg IV every 8 hours + metronidazole" + r(4) + ". Ciprofloxacin can cause seizures" + r(24) + " and is best avoided in older people and with steroids" + r(4), "Specialist choice. An Oxford guide uses ciprofloxacin 10 mg/kg IV every 8 hours (at most 400 mg a dose) + metronidazole + vancomycin" + r(24)]
])}
<p>Meningitis doses matter: a once-daily 1 g of ceftriaxone is not enough. Change to the narrowest drug that works when cultures return, but keep anaerobic cover if the source is sinus or ear, as anaerobes often do not grow.</p>
<h3>C. Surgery</h3>
<ul><li>Emergency drainage by craniotomy or burr holes, with washout.${r(3)} In the Oxford unit 26 of 28 children were operated on the day of admission or scan, or the next day.${r(6)}</li>
<li>One review reports lasting disability in 10% when surgery is done within 72 hours of symptoms and 70% after that.${r(7)}</li>
<li>Drain the sinus or clean the mastoid in the same sitting or soon after. Without this the pus returns.</li>
<li>Infants with an open fontanelle: a tap through the edge of the fontanelle can give the diagnosis and lower the pressure;${r(3)} only by someone trained.</li>
<li>Repeat operation is common, above all with Streptococcus anginosus group: 64% against 13% with other germs.${r(6)} Scan again at once if the patient worsens.</li></ul>
<h3>D. Seizures</h3>
<ol><li>After 5 minutes: ${dr("diazepam")} 10 mg IV slowly in an adult; child 0.25 to 0.3 mg/kg IV slowly, or 0.5 mg/kg by rectum; at most 5 mg a dose under 5 years and 10 mg from 5 years. May be repeated once after 10 minutes. Watch the breathing. Not in the first 4 weeks of life.${r(1)}</li>
<li>Still fitting: ${dr("phenytoin")} IV in saline: child 15 to 20 mg/kg,${r(1, 23)} adult 10 to 15 mg/kg on the US label${r(23)} (20 mg/kg on ${P("epilepsy-adult", "Epilepsy")}). No faster than 1 mg/kg a minute, and never faster than 50 mg a minute, with heart and blood pressure monitoring.${r(23)} Or ${dr("levetiracetam")} IV, 30 mg/kg in an Indian children's trial;${r(16)} ${P("epilepsy-adult", "Epilepsy")} gives 60 mg/kg, at most 4.5 g. In a large trial the two types of drug worked equally well, in just under half.${r(17)}</li>
<li>Then continue a regular dose. Do not start one only for prevention.${r(3, 10)}</li></ol>
<h3>E. Raised pressure</h3>
<ul><li>${dr("mannitol")} 20%: child 0.25 to 0.5 g/kg, which is 1.25 to 2.5 mL/kg.${r(1)} Adult 0.25 to 1 g/kg as on ${P("raised-icp-adult", "Raised brain pressure")}, over at least 30 minutes; the US label uses the low end, 0.25 g/kg every 6 to 8 hours.${r(29)} Not in shock.</li>
<li>${dr("dexamethasone")} only for severe swelling or threatened herniation, on senior advice.${r(3, 10)}</li>
<li>These buy minutes to hours for transfer. They are not the treatment.</li></ul>
<h3>F. Clot in a venous sinus</h3>
<p>Expect it in 1 in 5 to 1 in 10 children.${r(6, 9)} ${dr("heparin_ufh", "Heparin")} or ${dr("enoxaparin")} is the usual treatment for venous sinus clots,${r(18)} but here it must be timed with the surgeon because of the operation. One infant with both problems recovered with enoxaparin for a month.${r(19)} See ${P("cerebral-venous-thrombosis", "Cerebral venous thrombosis")}.</p>
<h3>G. How long</h3>
${tbl(["Situation", "Length"], [
["Well drained, source cleared, improving", "About 4 weeks at least" + r(4, 8) + "; many teams give 6"],
["Aspirated, small and not drained, or slow", "6 to 8 weeks" + r(4, 10)],
["Infected skull bone", "Longer: one review reports about 8 weeks of tablets after the IV course" + r(7) + "; specialist plan"],
["Change to tablets", "At least 2 weeks IV first, and only if well, in a child with a plan from the specialist." + r(8) + " In Oxford the change came at a median of day 33, and the whole course was 47 days" + r(6)]
])}
<p>Limit metronidazole to 4 weeks when possible; longer use can damage nerves.${r(4)}</p>
<h3>H. Who does what in Bhutan</h3>
${tbl(["Level", "Do", "Refer"], [
["PHC, 10-bedded", "Suspect it. IV or IM ceftriaxone, seizure control, glucose, oxygen", "At once, by ambulance with an escort"],
["District hospital", "As above + metronidazole, cultures, mannitol if herniating and in stock", "Phone JDWNRH direct. Do not stop for a CT elsewhere if it adds hours, unless the surgeon asks for it"],
["Regional hospital", "CT with contrast if available, airway, ICU care", "JDWNRH for surgery; local practice may differ"],
["JDWNRH", "MRI or CT, craniotomy, ENT surgery, ICU", "Abroad only for special needs"]
])}
<p><b>Referral letter:</b> time of first symptom and of first weakness; coma score, pupils, power; seizures and drugs given; antibiotic, dose and time; source (sinus, ear, surgery); weight; allergy; scan on disc or phone.</p>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Supplied as", "Points"], [
[dr("ceftriaxone"), "1 g and 250 mg vials" + r(2), "Every 12 hours. Do not mix with Ringer's lactate or other calcium fluids. Not for a newborn who needs calcium fluids" + r(22)],
[dr("metronidazole"), "5 mg/mL for infusion; 400 mg tablet" + r(2), "Tablet 400 mg every 8 hours is accepted in adults who can swallow and absorb." + r(4) + " No alcohol. Numb feet or unsteadiness: stop and review"],
[dr("vancomycin"), "500 mg vial, regional and national referral hospitals" + r(2), "Each dose over at least 60 minutes, and no faster than 10 mg a minute in adults." + r(21) + " Check kidney function and levels"],
[dr("meropenem"), "Not found in the 2025 list; ask the referral hospital pharmacy"+ r(2), "Lower the dose in kidney disease." + r(15) + " Lowers valproate levels, so fits may return: avoid the pair" + r(15)],
[dr("levetiracetam"), "100 mg/mL injection, 500 mg tablet" + r(2), "Few interactions. Lower dose in kidney disease. Can cause irritability"],
[dr("phenytoin"), "50 mg/mL injection" + r(2), "In saline only, heart monitor, large vein"],
[dr("mannitol"), "20%, 350 mL, regional and national referral hospitals" + r(2), "A district hospital may not have it: ask before you need it. Warm if crystals are seen. Catheter. Watch sodium"],
[dr("dexamethasone"), "4 mg/mL injection" + r(2), "Only for severe swelling"]
])}
<h3>Regular seizure treatment after a fit</h3>
${tbl(["Age", "Levetiracetam label start", "Target"], [
["16 years and over", "500 mg twice a day", "Up to 1,500 mg twice a day" + r(20)],
["4 to under 16 years", "10 mg/kg twice a day", "30 mg/kg twice a day, at most 1,500 mg a dose" + r(20)],
["6 months to under 4 years", "10 mg/kg twice a day", "25 mg/kg twice a day" + r(20)],
["1 to under 6 months", "7 mg/kg twice a day", "21 mg/kg twice a day" + r(20)]
])}
<p>Increase every 2 weeks if needed.${r(20)} Example: 20 kg child, 10 × 20 = 200 mg twice a day.</p>
<p>No reliable figure was found for how long to continue it after this disease. Common practice is to decide with EEG and scan at follow-up.</p>
<h3>Do not rely on</h3>
<ul><li>Oral antibiotics for \"bad sinusitis\" when a red flag is present.</li><li>Cefazolin, cloxacillin or gentamicin alone: they reach the space poorly or do not cover the germs.</li></ul>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "What is different"], [
["Infants", "Usually after meningitis." + r(3) + " Ultrasound through the fontanelle first, then MRI. Sterile fluid needs no longer course of antibiotics" + r(8) + "; pus does. Check hearing and development later"],
["Teenagers", "Boys with frontal sinusitis are the classic group. \"Just a headache\" after a cold needs a full look"],
["Pregnancy", "Treat as an emergency. Ceftriaxone, metronidazole and meropenem are used when needed. CT of the head may be done; MRI without contrast is an alternative. Involve the obstetric team. Venous clot risk is higher"],
["Older people after burr hole", "Fever, wound leak or new confusion after surgery for an old clot means infection until shown otherwise"],
["Poor immunity, diabetes", "Wider cover, test for fungus and TB. Black crust in the nose with diabetes suggests mucormycosis: emergency ENT"],
["Kidney disease", "Lower vancomycin, meropenem and levetiracetam; keep ceftriaxone"],
["Heart disease with blue lips", "Higher risk of brain abscess; see " + P("brain-abscess", "Brain abscess")]
])}
` },

{ id: "scenarios", title: "Hard situations", html: `
<h3>A worked case: the schoolboy with a headache that kept coming back</h3>
<p>A 13-year-old, 40 kg, is seen at a district hospital. Ten days ago he had a blocked nose. He was given amoxicillin and paracetamol. The headache eased, then returned. Today his mother found him confused. Temperature 39.1 °C, coma score 13, soft swelling in the middle of the forehead, neck a little stiff, right leg weaker than the left. The duty doctor has the lumbar puncture tray ready.</p>
<p><b>Think:</b> fever, drowsiness and a focal sign after sinusitis, with an infected frontal bone. Leg weakness suggests pus along the midline. A lumbar puncture could kill him.</p>
<p><b>Do:</b> put the tray away. Blood cultures, then ceftriaxone 50 × 40 = 2,000 mg IV (the 2 g cap), metronidazole 10 × 40 = 400 mg IV (80 mL of 5 mg/mL), and vancomycin if stocked: 15 mg/kg = 600 mg, as the bone is involved. Head up, nil by mouth, glucose checked. Phone JDWNRH. Send with an escort who carries diazepam (0.3 × 40 = 12 mg, so give the adult dose of 10 mg), mannitol and an airway kit.</p>
<p><b>Then:</b> MRI showed a parafalcine and left frontal empyema. Craniotomy and sinus drainage were done the same night. He completed six weeks of antibiotics and walks normally.</p>
<h3>Other hard moments</h3>
${tbl(["Situation", "What to do"], [
["Plain CT is reported normal, boy still drowsy", "Do not trust it. Contrast CT or MRI today"],
["Roads closed, no transfer until morning", "Full doses on time, seizure drugs, mannitol ready, hourly coma score, speak to the surgeon; ask about air transfer"],
["LP was already done and shows many cells, no germ", "Cells next to a pus collection look like this. Scan"],
["Baby with meningitis, day 6, fever again", "Head size, ultrasound, MRI. Ask about a tap"],
["New seizure on day 4 after surgery", "Scan now for pus again, vein clot or infarct. Check sodium"],
["Epidural pus only, patient well", "Still a neurosurgical decision; sinus drainage and antibiotics may be enough in selected cases" + r(6)]
])}
` },

{ id: "complications", title: "Complications and outlook", html: `
${tbl(["Series", "Patients", "Died", "Other results"], [
["South Africa 1983 to 1997", "699, all ages", "12.2%", "82% good outcome; 25.9% had lasting problems or seizures" + r(5)],
["Nigeria, 10 years", "49, all ages", "16.3%", "6 had pus left after surgery" + r(12)],
["Oxford, 9 years", "42 children", "1 child", "4 with lasting weakness; 8 with thinking or learning trouble" + r(6)],
["Posterior fossa, South Africa", "22", "22.7%", "All deaths had subdural pus" + r(14)]
])}
${tbl(["Complication", "What to do"], [
["Seizures, early or years later", "Treat, teach first aid, follow up"],
["Venous sinus clot, infarct", "Vein imaging; anticoagulant with the surgeon"],
["Pus again", "Scan and reoperate; check the sinus"],
["Brain abscess, infected bone", "Longer treatment"],
["Blocked brain fluid", "Urgent drainage"],
["Weakness, speech or hearing loss, school problems", "Early therapy, hearing test, school letter"]
])}
` },

{ id: "followup", title: "Follow-up", html: `
${tbl(["When", "What"], [
["In hospital", "Coma score and power every few hours at first; CRP twice a week, blood count weekly" + r(8)],
["About 1 week after surgery", "Repeat scan" + r(8) + "; some units scan on day 5" + r(12) + "; any time if worse"],
["End of antibiotics", "Well, no fever, CRP normal, scan much better. A thin bright rim may remain"],
["1 week after stopping", "Scan again in children" + r(8)],
["1, 3, 6 and 12 months", "Seizures, strength, school or work, mood, hearing, sinus or ear control"]
])}
<h3>What to tell the family</h3>
<ul><li>This was pus over the brain from an infection nearby. It is not passed to others.</li>
<li>Do not stop the antibiotics early, even if well.</li>
<li>Return at once for headache, fever, vomiting, sleepiness, a fit, weakness or wound leak.</li>
<li>No driving, swimming alone or climbing after a seizure until the doctor agrees.</li>
<li>Get ear discharge and long colds with face pain treated early. Keep up childhood vaccines, which prevent much infant meningitis.</li></ul>
` },

{ id: "images", title: "Images", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Fever and headache after a sinus or ear infection", [
F.d("Drowsy, seizure, weakness, vomiting, forehead swelling or stiff neck?"), F.a,
F.b([["No", F.ok("Treat the sinus or ear. Review in 24 to 48 hours with clear return advice")], ["Yes", F.s("No lumbar puncture. Cultures, ceftriaxone and metronidazole, add vancomycin if needed")]]), F.a,
F.d("Herniating or fitting?"), F.a,
F.b([["Yes", F.e("Airway, diazepam, mannitol, immediate transfer")], ["No", F.s("Contrast MRI or CT today; phone the neurosurgeon")]]), F.a,
F.d("Pus over the brain?"), F.a,
F.b([["Yes", F.e("Emergency drainage and sinus or ear surgery. 4 to 8 weeks of antibiotics")], ["Not seen", F.s("Still suspicious: MRI or repeat scan within a day. Mass excluded: lumbar puncture may be safe")]])])}
` },

{ id: "pearls", title: "Pearls and mistakes", html: `
${tbl(["Mistake", "Why it harms", "Better"], [
["Lumbar puncture in a drowsy patient with sinusitis", "Herniation", "Scan first"],
["Calling it viral or migraine", "Days are lost", "Ask about sinus, ear and seizure"],
["Trusting one plain CT", "A thin layer is easily missed", "Contrast, look at the midline, repeat"],
["Measuring danger by thickness", "Small layers cause clots and swelling", "Judge by the patient"],
["Waiting for culture before treatment", "Death", "Treat in the first hour"],
["Ceftriaxone once a day, no metronidazole", "Too little, no anaerobic cover", "12-hourly, with metronidazole"],
["Draining the brain but not the sinus", "Pus returns", "ENT in the same plan"],
["Babies: no head measuring", "A growing collection is missed", "Tape measure every day"]
])}
${box("green", "Remember", `<p>Sinus or ear, then fever with a fit or weakness: antibiotics, scan, neurosurgeon, all today.</p>`)}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Where is the pus in subdural empyema?", "Between the dura and the arachnoid, over the brain surface or along the midline fold.")}
${qa("Student", "Name the commonest sources in teenagers and in infants.", "Sinusitis in teenagers; bacterial meningitis in infants. Ear infection is important at every age, above all in South Asia.")}
${qa("Student", "Why is lumbar puncture avoided?", "Pressure is high and uneven. Taking CSF from below may pull the brain down, and the result seldom helps.")}
${qa("Intern/MO", "First antibiotics for an adult with sinus-related empyema?", "Ceftriaxone 2 g IV every 12 hours with metronidazole 500 mg IV every 8 hours; add vancomycin if Staphylococcus is likely.")}
${qa("Intern/MO", "A child weighs 18 kg. Ceftriaxone dose?", "50 × 18 = 900 mg IV every 12 hours. The 2 g cap is not reached.")}
${qa("Intern/MO", "The plain CT is normal but the boy has fever, forehead swelling and a weak arm. What now?", "Keep treating, no lumbar puncture, get contrast MRI or CT the same day and call the neurosurgeon.")}
${qa("Intern/MO", "Is routine seizure prevention advised?", "Not by the Merck Manual or the European brain abscess guideline. Treat seizures when they happen.")}
${qa("Specialist", "What did the 699-patient series show about the type of surgery?", "Wide exposure by craniotomy gave better outcomes with fewer repeat operations than burr holes or small openings.")}
${qa("Specialist", "Which germ group predicts repeat surgery in children?", "Streptococcus anginosus group: 64% needed another operation against 13% with other findings.")}
${qa("Specialist", "When may surgery be held back?", "Alert patient, no deficit, small shallow layer, source drained, close review and early repeat scan, by neurosurgical decision only.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Integrated Management of Neonatal and Childhood Illness, hospital module 2024, section 11.4 Meningitis; Standard Treatment Guidelines 2024, seizure sections 7.7 and 12.1.1 with the emergency protocol for status epilepticus.</li>
<li id="ref-2">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
<li id="ref-3">Merck Manual Professional. Intracranial epidural abscess and subdural empyema. Reviewed July 2026. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/brain-infections/intracranial-epidural-abscess-and-subdural-empyema" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">NHS Lothian. Antimicrobial prescribing: cerebral abscess and subdural empyema. Right Decision Service, Scotland. <a href="https://www.rightdecisions.scot.nhs.uk/antimicrobial-prescribing-nhs-lothian/specialty-guidelines/neurosurgical-infections/community-infections/cerebral-abscesssubdural-empyema" target="_blank" rel="noopener">rightdecisions.scot.nhs.uk</a></li>
<li id="ref-5">Nathoo N, Nadvi SS, van Dellen JR, Gouws E. Intracranial subdural empyemas in the era of computed tomography: a review of 699 cases. Neurosurgery 1999;44(3):529-535. <a href="https://doi.org/10.1097/00006123-199903000-00055" target="_blank" rel="noopener">doi</a></li>
<li id="ref-6">Gilchrist JJ, Hoy T, Bijker EM, et al. Intracranial empyema in children: a single-center retrospective case series. Pediatr Infect Dis J 2023;42(11):e417-e420. <a href="https://doi.org/10.1097/INF.0000000000004064" target="_blank" rel="noopener">doi</a></li>
<li id="ref-7">Hendaus MA. Subdural empyema in children. Glob J Health Sci 2013;5(6):54-59. <a href="https://doi.org/10.5539/gjhs.v5n6p54" target="_blank" rel="noopener">doi</a></li>
<li id="ref-8">Children's Mercy Kansas City. Intracranial focal infections: clinical pathway, May 2023. <a href="https://www.childrensmercy.org/siteassets/media-documents-for-depts-section/documents-for-health-care-providers/block-clinical-practice-guidelines/mobileview/intracranial-focal-infections.pdf" target="_blank" rel="noopener">childrensmercy.org</a></li>
<li id="ref-9">Konar S, Gohil D, Shukla D, et al. Predictors of outcome of subdural empyema in children. Neurosurg Focus 2019;47(2):E17. <a href="https://doi.org/10.3171/2019.5.FOCUS19268" target="_blank" rel="noopener">doi</a></li>
<li id="ref-10">Bodilsen J, D'Alessandris QG, Humphreys H, et al. ESCMID guidelines on diagnosis and treatment of brain abscess in children and adults. Clin Microbiol Infect 2024;30(1):66-89. <a href="https://doi.org/10.1016/j.cmi.2023.08.016" target="_blank" rel="noopener">doi</a></li>
<li id="ref-11">Nathoo N, Nadvi SS, Gouws E, van Dellen JR. Craniotomy improves outcomes for cranial subdural empyemas: computed tomography-era experience with 699 patients. Neurosurgery 2001;49(4):872-878. <a href="https://doi.org/10.1097/00006123-200110000-00017" target="_blank" rel="noopener">doi</a></li>
<li id="ref-12">Jolayemi EO, Bankole OB, Ojo OA, et al. Contemporary management of intracranial subdural empyema: an institutional experience. J West Afr Coll Surg 2022;12(3):56-63. <a href="https://doi.org/10.4103/jwas.jwas_127_22" target="_blank" rel="noopener">doi</a></li>
<li id="ref-13">Banerjee AD, Pandey P, Ambekar S, Chandramouli BA. Pediatric intracranial subdural empyema caused by Mycobacterium tuberculosis: a case report and review of literature. Childs Nerv Syst 2010;26(8):1117-1120. <a href="https://doi.org/10.1007/s00381-010-1157-3" target="_blank" rel="noopener">doi</a></li>
<li id="ref-14">Nathoo N, Nadvi SS, van Dellen JR. Infratentorial empyema: analysis of 22 cases. Neurosurgery 1997;41(6):1263-1269. <a href="https://doi.org/10.1097/00006123-199712000-00005" target="_blank" rel="noopener">doi</a></li>
<li id="ref-15">Meropenem for injection. US prescribing information, section 2. <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=06d84c55-94ff-46e5-8477-b8881c12eb0a" target="_blank" rel="noopener">dailymed.nlm.nih.gov</a></li>
<li id="ref-16">Handral A, Veerappa BG, Gowda VK, et al. Levetiracetam versus fosphenytoin in pediatric convulsive status epilepticus: a randomized controlled trial. J Pediatr Neurosci 2020;15(3):252-256. <a href="https://doi.org/10.4103/jpn.JPN_109_19" target="_blank" rel="noopener">doi</a></li>
<li id="ref-17">Kapur J, Elm J, Chamberlain JM, et al. Randomized trial of three anticonvulsant medications for status epilepticus. N Engl J Med 2019;381(22):2103-2113. <a href="https://doi.org/10.1056/NEJMoa1905795" target="_blank" rel="noopener">doi</a></li>
<li id="ref-18">Saposnik G, Bushnell C, Coutinho JM, et al. Diagnosis and management of cerebral venous thrombosis: a scientific statement from the American Heart Association. Stroke 2024;55(3):e77-e90. <a href="https://doi.org/10.1161/STR.0000000000000456" target="_blank" rel="noopener">doi</a></li>
<li id="ref-19">Ahmed FA, Ali MN, Ali YK, et al. Rare dual complication of infantile meningitis: subdural empyema and cerebral venous sinus thrombosis in a 9-month-old infant. Int Med Case Rep J 2026;19:605399. <a href="https://doi.org/10.2147/IMCRJ.S605399" target="_blank" rel="noopener">doi</a></li>
<li id="ref-20">Levetiracetam injection. US prescribing information, section 2. <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=097e5606-dd5e-4518-ab97-f71f68786444" target="_blank" rel="noopener">dailymed.nlm.nih.gov</a></li>
<li id="ref-21">Vancomycin injection. US prescribing information, section 2. <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00946db3-d6c5-4534-a870-1ec6e63eda43" target="_blank" rel="noopener">dailymed.nlm.nih.gov</a></li>
<li id="ref-22">Ceftriaxone for injection. US prescribing information, contraindications and warnings. <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=03283208-8616-4117-9d2b-aa8046017a4f" target="_blank" rel="noopener">dailymed.nlm.nih.gov</a></li>
<li id="ref-23">Phenytoin sodium injection. US prescribing information, section 2. <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a52cf1bd-dc1f-47be-aba8-29066d9a50fb" target="_blank" rel="noopener">dailymed.nlm.nih.gov</a></li>
<li id="ref-24">Oxford University Hospitals. Paediatric antimicrobial guide: brain abscess. Reviewed December 2023. Clinical Guidelines Repository (read January 2027).</li>
<li id="ref-25">Stanford Children's Health. Vancomycin guideline for neonates and children. <a href="https://deprod.stanfordchildrens.org/content/dam/sch/content-public/pdf/antimicrobial-stewardship-program/vancomycin-guideline-for-neonates-and-children.pdf" target="_blank" rel="noopener">stanfordchildrens.org</a></li>
<li id="ref-26">Ceftazidime for injection. US prescribing information, dosage table. <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=112c5457-8d71-49f5-b531-9761d7d38c93" target="_blank" rel="noopener">dailymed.nlm.nih.gov</a></li>
<li id="ref-27">Tunkel AR, et al. 2017 IDSA clinical practice guidelines for healthcare-associated ventriculitis and meningitis. Clin Infect Dis 2017;64:e34–65. <a href="https://doi.org/10.1093/cid/ciw861" target="_blank" rel="noopener">doi</a></li>
<li id="ref-28">Ministry of Health, Bhutan. National Antibiotic Guideline 2018: meningitis after head trauma or neurosurgery (adults); meningitis by germ (children).</li>
<li id="ref-29">Mannitol injection. US prescribing information: reduction of intracranial pressure. <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8ad3145e-00e7-4412-b9a5-06f00f264f30" target="_blank" rel="noopener">dailymed.nlm.nih.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check", html: `
${tbl(["Item", "Result", "Note"], [
["Merck Manual, Lothian guideline, Children's Mercy pathway", "<span class='pass'>Read in full</span>", "Main source of treatment and doses"],
["Gilchrist 2023, Hendaus 2013, Ahmed 2026", "<span class='pass'>Read in full text</span>", "Ahmed is one patient"],
["Jolayemi 2022, Handral trial", "<span class='pass'>Main parts of the full text read</span>", ""],
["Nathoo 1997, 1999 and 2001, Konar 2019, Banerjee 2010, European guideline 2024, American Heart Association 2024, status trial 2019", "<span class='flag'>Abstract only</span>", "The European guideline is for brain abscess, used here by extension"],
["Meropenem, levetiracetam, phenytoin and ceftazidime labels; Oxford and Stanford children's guides", "<span class='pass'>Dose sections read</span>", "The meropenem label gives no adult meningitis dose for meropenem, so none is shown"],
["Adult vancomycin and mannitol doses", "<span class='pass'>Checked</span>", "Vancomycin: US guideline dose table and the Bhutan guide. Mannitol: US label gives 0.25 g/kg; up to 1 g/kg is from our Raised brain pressure page"],
["Surgery within 72 hours: 10% against 70% disability", "<span class='flag'>One review, repeating an older study</span>", "Direction is clear, exact figures are not"],
["Bhutan", "<span class='flag'>No national section or local figures found</span>", "Neurosurgery at JDWNRH is from this app's existing pages; local practice may differ"]
], "qc")}
` }
]
});
})();
