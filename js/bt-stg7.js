/* Bhutan Standard Treatment Guidelines, 5th edition 2024, chapter 7 (Neurological system), pages 128 to 143. Our own summary; PDF page = printed + 23 */
(function () {
const topics = [
{ id: "exam", pg: "128–129", pdf: 151, t: "Asking and examining: the nerves",
  one: ["Awake? Speech? Face? Arms? Legs? Then the 12 nerves, muscles and reflexes, **always both sides**."],
  b: [
    ["s", "Ask", ["Headache, seizure, fainting, sleep and mood", "Loss of consciousness, speech, memory, feeling; weak arm or leg; confusion"]],
    ["s", "Look", ["Appearance, behaviour, mood, orientation, speech, memory", "Awake, half awake, not awake: Glasgow score", "Squint, face the same on both sides?"]],
    ["tb", "The 12 cranial nerves", ["Nerve", "Test"], [
      ["1 Olfactory", "Smell"], ["2 Optic", "Sight, field, colours"], ["3 Oculomotor", "Eye movement; pupil size and light"], ["4 Trochlear", "Eye movement (down and in)"], ["5 Trigeminal", "Clench the teeth; feeling of the face"], ["6 Abducens", "Eye movement (outwards)"], ["7 Facial", "Close eyes, wrinkle forehead, show teeth, whistle; taste on front two thirds"], ["8 Vestibulocochlear", "Hearing, balance"], ["9 Glossopharyngeal", "Feeling at the back of tongue and throat; palate"], ["10 Vagus", "Swallow, voice"], ["11 Accessory", "Turn the head, lift the shoulders"], ["12 Hypoglossal", "Tongue out: straight? strong?"]]],
    ["s", "Muscles", ["**Size**: thin, normal, thick", "**Tone**: stiff (spastic, rigid) or floppy", "**Strength**", "**Reflexes**: sole, belly; knee, ankle, biceps, triceps"]]] },
{ id: "coma", pg: "130–131", pdf: 153, t: "Coma",
  one: ["Cannot be woken. **Airway, neck, glucose now.** Then ask why: stroke, injury, infection, sugar, liver, kidney, poison, snake, seizure."],
  b: [
    ["tb", "Causes", ["In the brain", "Outside the brain"], [["Stroke", "**Low sugar**"], ["Injury", "Failure of breathing, liver, kidney"], ["Meningitis, encephalitis, abscess", "Poison"], ["Epilepsy, tumour", "**Snakebite**"]]],
    ["tb", "Glasgow Coma Scale (3 to 15)", ["Points", "Eyes", "Speech", "Movement"], [["6", "", "", "Obeys"], ["5", "", "Knows person, place, time", "Finds the pain"], ["4", "Open", "Confused", "Pulls away"], ["3", "To voice", "Wrong words", "Bends stiffly"], ["2", "To pain", "Only sounds", "Stretches"], ["1", "None", "None", "None"]]],
    ["s", "Read it", ["15 = fully awake, 3 = deepest coma"]]],
  cmp: [
    ["First steps", "Not described here", "Airway, neck, oxygen, **glucose**, pupils, temperature; thiamine if starved or alcoholic; naloxone for tiny pupils and slow breathing", "8 or less: protect the airway", "adds", ["aha25b"]]],
  rel: [["coma-adult", "Coma"]] },
{ id: "headache", pg: "131–133", pdf: 154, t: "Headache and migraine",
  one: ["Most are harmless. **Sudden and worst ever, fever, weakness, confusion, after injury, over 50, pregnancy, cancer or HIV: not harmless.**"],
  b: [
    ["tb", "Which one?", ["", "Tension", "Migraine"], [["Where", "Both sides, like a **band**", "Often **one side**"], ["Feeling", "Pressing, heavy", "Throbbing, strong"], ["With it", "Perhaps light hurts; seldom vomiting", "**Vomiting**, light, seeing zigzags (aura)"], ["Daily life", "Goes on", "Must lie down, for hours"]]],
    ["s", "Other causes", ["Meningitis, very high pressure, sinus, tumour (vomits early in the morning)"]],
    ["s", "Tests", ["Pressure, eyesight, blood count"]],
    ["s", "Tension", ["Explain, paracetamol, relax. **Ask about sadness**"]],
    ["dose", "Migraine", [["Mild: at the first sign", [["Give", "Ibuprofen + metoclopramide"]]], ["Severe", [["Give", "Ergotamine + caffeine, or a triptan"]]], ["To prevent", [["Give", "Propranolol or amitriptyline"]]]]],
    ["s", "Migraine triggers", ["Red wine, chocolate, some cheese", "Missed meals, bad sleep, glare, flashing light", "Relaxing and massage help"]]],
  cmp: [
    ["Severe attack", "Ergotamine or triptan", "**Triptan with an NSAID.** NICE: do **not** offer ergotamine", "Ergotamine cuts blood flow: never in heart disease, high pressure, pregnancy, or within 24 hours of a triptan", "diff", ["nicehead"]],
    ["Too many tablets", "Not mentioned", "Painkillers on **10 to 15 days a month** cause headache themselves", "Count the days", "adds", ["nicehead"]],
    ["Aura and the pill", "Not mentioned", "**No pill with oestrogen**: stroke", "Ask each woman", "adds", ["nicehead"]]],
  flag: ["Sinusitis is listed under vascular headache; it is an inflammation.", "No doses are given for migraine medicines."],
  rel: [["headache-adult", "Headache"], ["medication-overuse-headache", "Too many painkillers"], ["headache-pregnancy", "Headache in pregnancy"]] },
{ id: "meningitis", pg: "133–135", pdf: 156, t: "Bacterial meningitis",
  one: ["Fever, headache, stiff neck, confused. **Blood culture, dexamethasone 10 mg, ceftriaxone 2 g within the hour. Never wait for the scan or the puncture.**"],
  b: [
    ["s", "Germs", ["**Meningococcus, pneumococcus, Haemophilus**", "Also TB, viruses, fungi, parasites"]],
    ["s", "Signs", ["Fever, headache, vomiting, light hurts, confused, seizure; hours or days", "Stiff neck, Kernig (knee cannot be stretched), Brudzinski (neck bent: hips bend)", "**Rash that becomes small bleeding points: meningococcus**"]],
    ["s", "Tests", ["Blood count, **blood culture**, glucose, kidney, liver, INR", "Dengue, **scrub typhus**, malaria", "Eye ground; lumbar puncture: cells, protein, sugar, Gram, culture, GeneXpert; CT"]],
    ["dose", "Antibiotics", [
      ["Ceftriaxone", [["Dose", "**2 g IV every 12 hours**"]]],
      ["with Gentamicin", [["Dose", "7.5 mg/kg a day IV, in 3 parts"]]],
      ["Ampicillin", [["Dose", "2 g IV every 4 hours"]]],
      ["or Benzylpenicillin", [["Dose", "24 million units a day, in 6 parts (4 million each)"]]]]],
    ["dose", "Also", [
      ["Dexamethasone", [["Dose", "10 mg IV before or with the first antibiotic"]]],
      ["Mannitol", [["When", "Brain swelling"]]],
      ["Seizure: Diazepam", [["Dose", "10 mg IV"]]],
      ["Paracetamol", [["When", "Fever"]]]]],
    ["s", "Care", ["Hospital, Glasgow score, vital signs, oxygen if needed", "Fluid, salts, urine catheter", "TB meningitis: TB treatment by the national guideline"]]],
  cmp: [
    ["Which antibiotic", "Four drugs named; order unclear", "WHO 2025: **ceftriaxone** or cefotaxime at once. Add **ampicillin** for Listeria: over 60, pregnant, weak immunity", "Ceftriaxone is the one that must not wait", "diff", ["whomen25"]],
    ["Lumbar puncture first?", "Antibiotics “after lumbar puncture”", "Puncture first **only if it causes no delay**", "Blood culture, then antibiotic; puncture later", "diff", ["whomen25"]],
    ["Dexamethasone, how long", "Sentence cut off", "10 mg every 6 hours for **4 days**; stop if it is not bacterial", "TB meningitis: steroid for weeks", "adds", ["whomen25", "msdmening"]],
    ["CT before puncture", "In the list for all", "Only with weakness on one side, new seizure, very drowsy, swollen eye nerve, weak immunity", "Antibiotic before the CT", "adds", ["whomen25", "msdmening"]],
    ["Family of a meningococcus patient", "Not mentioned", "One dose of **ciprofloxacin** or ceftriaxone for close contacts", "Within 24 hours", "adds", ["whomen25"]]],
  flag: ["“Continue for” breaks off after dexamethasone. Four days is usual.", "Diazepam “IV or IM”: into the muscle it works slowly and unsurely. Use IV, rectal, or midazolam into the muscle."],
  rel: [["meningitis-adult", "Meningitis, adults"], ["meningitis-child", "Meningitis, children"], ["tb-meningitis", "TB meningitis"]] },
{ id: "bell", pg: "135–136", pdf: 158, t: "Bell’s palsy",
  one: ["Half the face is weak **with the forehead**: Bell. **Forehead still moves: stroke.** Prednisolone within 72 hours, protect the eye."],
  b: [
    ["s", "Why", ["Unknown; virus, blood flow, injury; cold air is blamed"]],
    ["s", "Signs", ["One side, upper **and** lower face", "Eye does not close and rolls up (Bell’s sign)", "Mouth pulled to the healthy side, saliva runs out"]],
    ["s", "Treat", ["Steroid", "**Eye**: artificial tears by day, tape at night", "See again after 1 to 2 months"]]],
  cmp: [
    ["Steroid", "No drug, no dose, no time", "Prednisolone **50 mg a day for 10 days**, or 60 mg for 5 days, then less. Start **within 72 hours**", "Late start helps little", "adds", ["bell13"]],
    ["Virus drug", "Not mentioned", "Not alone; perhaps with the steroid in severe palsy", "**Blisters in the ear: Ramsay Hunt**, aciclovir too", "adds", ["bell13"]],
    ["Not better", "1 to 2 months", "No movement at 3 months: search a tumour", "Refer", "adds", ["bell13"]]],
  rel: [["bells-palsy-adult", "Bell’s palsy"]] },
{ id: "stroke", pg: "136–139", pdf: 159, t: "Stroke",
  one: ["**Face, arm, speech: time of onset!** Glucose, nothing by mouth, CT, call the air team (BEAR). Clot drug only within **3 to 4.5 hours**."],
  b: [
    ["tb", "Two kinds", ["Blocked vessel", "Bleeding"], [["Hard arteries, clot from the heart", "High pressure, aneurysm, malformation, injury"]]],
    ["s", "Look", ["**Face**: smile. One side hangs?", "**Arms**: lift both. One sinks?", "**Speech**: repeat a sentence", "Dizzy, cannot walk"]],
    ["p", "TIA", "Signs gone within 24 hours. It is a warning."],
    ["do", "Treat", ["ABC, IV line; saline only if needed.", "Oxygen if SpO₂ is **under 92%**.", "**Glucose**: treat if low.", "Nothing by mouth.", "CT, blood count, kidney, ECG (atrial fibrillation).", "**Fast transfer; BEAR team by air.**"]],
    ["red", "Do not", ["Lower the pressure too much", "Glucose drip without low sugar", "Too much fluid"]]],
  cmp: [
    ["TIA", "Under 24 hours", "No dead brain on the scan, whatever the time", "Same-day check; aspirin after the CT", "diff", ["ahastr26"]],
    ["Clot drug", "Within 4.5 hours, refer", "Tenecteplase or alteplase; pressure under **185/110** before", "Write the last time the patient was seen well", "same", ["ahastr26"]],
    ["Pulling out the clot", "Not mentioned", "Large vessel: up to **24 hours** in chosen patients", "Ask when referring", "adds", ["ahastr26"]]],
  rel: [["stroke-adult", "Stroke"], ["stroke-rehab", "After the stroke"]] },
{ id: "seizure", pg: "139–142", pdf: 162, t: "Seizures and epilepsy",
  one: ["**Over 5 minutes = status: diazepam.** After one seizure look for the cause, seldom treat. Epilepsy: one medicine, every day, for years."],
  b: [
    ["tb", "Kinds", ["Kind", "What you see"], [["Focal", "Part of the body or strange feeling; awake or not"], ["Generalised", "Stiff, then jerking, cry, bitten tongue, wet, then sleepy. Also: drop, short jerks, absence"], ["Unknown start", "Nobody saw the beginning"]]],
    ["s", "Causes", ["Unknown in 60 to 75%", "Birth, injury, infection, low sugar or calcium, tumour, stroke, poison, **eclampsia**", "**Pork tapeworm in the brain**"]],
    ["tb", "Epileptic or not?", ["", "Epileptic", "Not epileptic"], [["Injury, bitten tongue", "Yes", "No"], ["Lasts", "Short, 1 to 2 minutes", "Long"], ["After", "Confused, sleepy", "Clear"], ["From sleep", "Possible", "Seldom"]]],
    ["do", "Help during a seizure", ["Away from fire, water, road, machines.", "**Nothing into the mouth.**", "After it: on the side, airway free.", "Over 5 minutes, or not awake between two: help.", "Stay until awake, 30 to 60 minutes."]],
    ["s", "Tests", ["EEG (at the medical university), MRI by the specialist", "Blood count, kidney, liver, GGT, glucose, sodium, potassium, calcium, magnesium"]],
    ["tb", "Medicines, adult", ["Medicine", "A day", "Harm"], [["Phenobarbital", "60 to 180 mg, at night", "Sleepy, slow thinking, sad, skin rash, addiction"], ["Phenytoin", "100 to 1000 mg, at night or divided", "Thick gums and skin, unsteady, confused, **Stevens-Johnson**"]]],
    ["s", "Rules", ["Treat only a sure diagnosis with more than one seizure", "**One** medicine, begin low, go up over weeks; wait 6 weeks before a change", "**3 years** without a seizure, then stop slowly over months", "Never stop at once"]],
    ["s", "Teach", ["Not catching, also not by saliva", "All food is allowed, **no alcohol**", "Work and school yes; no driving, no machines, not alone at fire, water or heights"]]],
  cmp: [
    ["When is it epilepsy?", "More than two seizures", "**Two** more than 24 hours apart, or one with a high risk of another", "", "diff", ["ilae14"]],
    ["First medicine", "Phenobarbital or phenytoin", "WHO 2023: **lamotrigine or levetiracetam**; valproate only if pregnancy is impossible", "Ask which ones your hospital has", "diff", ["mhgap23"]],
    ["Women who can be pregnant", "Not mentioned", "**No valproate.** Folic acid", "Talk about it before pregnancy", "adds", ["mhgap23"]],
    ["When to stop", "3 years", "About 2 years without a seizure, a decision with the patient", "Three years is careful", "diff", ["mhgap23"]]],
  flag: ["Phenytoin up to 1000 mg a day is far above the usual 200 to 400 mg. A small step can make it toxic: measure the level.", "“Fake seizures” is an unkind name. The patient does not pretend and needs help."],
  rel: [["epilepsy-adult", "Epilepsy, adults"], ["epilepsy-child", "Epilepsy, children"], ["first-seizure-adult", "First seizure"], ["epilepsy-pregnancy", "Epilepsy in pregnancy"]] },
{ id: "status", pg: "140, 143", pdf: 166, t: "Status epilepticus at a health centre",
  one: ["**5 minutes: diazepam 10 mg. Again once. Then phenytoin 20 mg/kg.** Glucose at once. Call the hospital during the first dose."],
  b: [
    ["tb", "Steps in the book", ["Time", "Give"], [["5 to 30 minutes", "**Diazepam 10 mg IV or rectal**"], ["Goes on", "Diazepam 10 mg again"], ["Over 30 minutes", "**Phenytoin 20 mg/kg** in 50 mL saline over 20 minutes"], ["Goes on", "Phenobarbital 15 mg/kg in 50 mL saline over 20 minutes"]]],
    ["s", "At the same time", ["Correct low or high sugar and low potassium", "Refer to the nearest hospital"]]],
  cmp: [
    ["Second medicine", "After 30 minutes", "At **10 to 20 minutes**, after two doses of diazepam", "Do not wait 30 minutes", "diff", ["esett19", "mhgap23"]],
    ["Which one", "Phenytoin", "**Levetiracetam 60 mg/kg** (up to 4.5 g), valproate 40 mg/kg or fosphenytoin: equally good", "Levetiracetam: no harm to heart or vein", "adds", ["esett19"]],
    ["No vein", "Rectal diazepam", "**Midazolam 10 mg into the muscle** (over 40 kg)", "Fast and simple", "adds", ["aes16"]],
    ["Pregnant or newly delivered", "Not mentioned", "**Magnesium sulphate**: eclampsia", "Think of it from 20 weeks", "adds", ["mhgap23"]]],
  flag: ["**Phenytoin too fast:** 20 mg/kg in 20 minutes is over 50 mg a minute above 50 kg. That is the upper limit: at 60 kg take 24 minutes or more, with ECG and pressure. Only saline, large vein.", "**Phenobarbital “infusion dose 5 mg/kg/hour”** would stop the breathing within hours. Do not start such a drip at a health centre; ask a specialist.", "50 mL is a small amount for more than 1 g of phenytoin; thinner solutions harm the vein less. Ask your pharmacist."],
  rel: [["statusep-child", "Status in children"], ["epilepsy-adult", "Epilepsy"]] }
];
const { P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/stg.pdf", 23);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "stg7", title: "Brain and nerves: STG 2024, chapter 7", pdf: "pdf/bt/stg.pdf", topics,
subtitle: "Coma, headache, migraine, meningitis, Bell’s palsy, stroke, epilepsy and status epilepticus, compared with WHO, NICE, AHA and ILAE",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026", related: ["stroke-adult", "epilepsy-adult", "meningitis-adult", "headache-adult", "coma-adult"],
sections: [
{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Cannot be woken</h4><p>Airway, glucose, pupils, cause.</p></div>
<div><h4>Worst headache of life</h4><p>CT now.</p></div>
<div><h4>Fever + stiff neck</h4><p>Dexamethasone 10 mg, ceftriaxone 2 g now.</p></div>
<div><h4>Face, arm, speech</h4><p>Time! CT, call BEAR.</p></div>
<div><h4>Half the face, forehead too</h4><p>Bell: prednisolone within 72 hours, eye.</p></div>
<div><h4>Seizure over 5 minutes</h4><p>Diazepam 10 mg, twice at most, then phenytoin or levetiracetam.</p></div>
</div>` },
top("exam"),
top("coma", chart("Coma", [e("Airway, neck, oxygen, IV line"), a, e("Glucose: low? Give it"), a, d("Pupils, movement"), a, b([
 ["One wide pupil, or one side weak", e("CT: stroke, bleeding. Head up, refer")],
 ["Fever or stiff neck", e("Antibiotic now; malaria, scrub typhus")],
 ["Tiny pupils, slow breathing", s("Opioid: naloxone. Pesticide: atropine")],
 ["Paralysed, drooping lids", e("Snakebite: antivenom")],
 ["Nothing of these", s("Liver, kidney, salts, poison, silent seizure")]])]), calc("gcs", "Calculator: Glasgow Coma Scale")),
top("headache", chart("Headache", [d("Danger signs?"), a, b([
 ["Sudden and worst ever", e("Bleeding: CT, refer now")], ["Fever, stiff neck", e("Meningitis")], ["Weak, confused, vomits in the morning", e("CT: tumour, bleeding")], ["Over 50, temple hurts, jaw tires", e("Temporal arteritis: prednisolone today")], ["Pregnant, high pressure", e("Pre-eclampsia")],
 ["No danger sign", d("Vomiting, light hurts, must lie down?"), b([["Yes, migraine", s("Ibuprofen + metoclopramide early")], ["No, a tight band", ok("Tension: paracetamol, ask about mood")]])]])]),
 drugs(["paracetamol", "paracetamol"], ["ibuprofen", "ibuprofen"], ["metoclopramide", "metoclopramide"], ["propranolol", "propranolol"], ["amitriptyline", "amitriptyline"])),
top("meningitis", chart("Fever, headache, stiff neck or confusion", [e("ABC, glucose, blood culture"), a, e("Dexamethasone 10 mg + ceftriaxone 2 g IV"), a, d("Weak on one side, seizure, very drowsy?"), a, b([["Any of these", s("CT first, then puncture if safe")], ["None of these", s("Lumbar puncture now")]]), a, d("Fluid"), a, b([["Cloudy, many neutrophils, low sugar", s("Bacterial: go on, dexamethasone 4 days")], ["Clear, lymphocytes, very high protein, low sugar", s("TB: GeneXpert, TB drugs, steroid")], ["Clear, lymphocytes, normal sugar", s("Virus; confused: aciclovir")]])]),
 drugs(["ceftriaxone", "ceftriaxone"], ["ampicillin", "ampicillin"], ["benzylpenicillin", "benzylpenicillin"], ["dexamethasone", "dexamethasone"], ["mannitol", "mannitol"], ["aciclovir", "aciclovir"])),
top("bell", "", drugs(["prednisolone", "prednisolone"], ["aciclovir", "aciclovir"])),
top("stroke", "", drugs(["tenecteplase", "tenecteplase"], ["alteplase", "alteplase"], ["aspirin", "aspirin"]) + calc("nihss", "Calculator: NIHSS") + `<p>Bhutan has its own stroke protocol: see <a href="#/bt/stroke">the stroke chapter</a>.</p>`),
top("seizure", chart("After a first seizure", [s("Glucose, sodium, calcium, pregnancy test, ECG, medicines, alcohol"), a, d("Fever, still confused, weak on one side, injury, pregnant?"), a, b([["Any of these", e("Hospital, scan")], ["None of these", s("Cause outside the brain (low sugar, alcohol)?"), b([["Cause found", s("Treat the cause")], ["No cause", ok("Refer for EEG and scan; no medicine after one; no driving")]])]])]),
 drugs(["phenobarbital", "phenobarbital"], ["phenytoin", "phenytoin"], ["levetiracetam", "levetiracetam"], ["valproate", "valproate"], ["carbamazepine", "carbamazepine"])),
top("status", chart("Seizure over 5 minutes", [e("On the side, oxygen, glucose, time"), a, s("Pregnant or just delivered: magnesium sulphate first"), a, e("Diazepam 10 mg IV or rectal, or midazolam 10 mg IM"), a, d("Stopped after 5 minutes?"), a, b([["Stopped", s("Find the cause, watch")], ["Goes on", e("Diazepam again, once"), a, e("Levetiracetam 60 mg/kg or phenytoin 20 mg/kg, not over 50 mg a minute"), a, s("Still: phenobarbital, tube in the windpipe, ICU")]])]),
 drugs(["diazepam", "diazepam"], ["midazolam", "midazolam"], ["phenytoin", "phenytoin"], ["levetiracetam", "levetiracetam"], ["phenobarbital", "phenobarbital"], ["magnesium_sulfate", "magnesium sulphate"]) + calc("statusepi", "Calculator: status epilepticus")),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>The WHO meningitis guideline was read in the original; the others as summaries.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Lowest Glasgow score?", "3.")}
${qa("Student", "Forehead still moves: Bell or stroke?", "Stroke. The forehead gets nerves from both sides of the brain.")}
${qa("Student", "Kernig and Brudzinski?", "Kernig: hip bent, knee cannot be stretched. Brudzinski: bending the neck bends the hips.")}
${qa("Student", "Name three harms of phenytoin.", "Thick gums, unsteady walk, Stevens-Johnson rash.")}
${qa("Student", "From when is a seizure status?", "Treat as status after 5 minutes.")}
${qa("Intern", "Meningitis likely, CT in 2 hours. Wait with ceftriaxone?", "No. Blood culture, dexamethasone, ceftriaxone now.")}
${qa("Intern", "Spoon between the teeth?", "Never.")}
${qa("Intern", "Stroke, pressure 190/100, no clot drug planned. Lower it?", "No. Only over 220/120, and slowly.")}
${qa("Intern", "One seizure, tests normal. Start phenytoin?", "Usually not. Refer; no driving, no swimming alone.")}
${qa("Doctor", "Phenytoin for 70 kg?", "1400 mg, over at least 28 minutes, in saline, with ECG and pressure.")}
${qa("Doctor", "Woman of 24 with epilepsy, valproate works well. Go on?", "Talk now: high risk for a baby. Change with the specialist to levetiracetam or lamotrigine; never stop at once.")}
${qa("Doctor", "Why ampicillin in a man of 68 with meningitis?", "Listeria. Ceftriaxone does not kill it.")}
${qa("Case", "Woman of 30, two weeks after a birth, headache, seizure, 170/110.", O(["Eclampsia until proven otherwise: it can come after birth.", "Magnesium sulphate, on the side, oxygen.", "Lower the pressure with labetalol or hydralazine.", "Not better, or weak on one side: CT for a clot in the brain veins."]))}
${qa("Case", "Man of 61, 50 minutes ago right arm weak and no speech, glucose 110, pressure 200/112.", O(["Time of onset written down.", "CT and call the stroke centre and BEAR.", "For the clot drug: pressure below 185/110, with care.", "No bleeding, no reason against: tenecteplase or alteplase.", "Nothing by mouth. No aspirin for 24 hours after the clot drug."]))}
${qa("Case", "Student of 19, one day fever and headache, stiff neck, purple spots on the legs, 85/50.", O(["Meningococcus with sepsis.", "Ceftriaxone 2 g IV at once, blood culture.", "Fluid in steps, vasopressor if needed.", "Lumbar puncture later: shock and bleeding.", "Mask and distance for 24 hours; medicine for close contacts; report it."]))}` },
refs("stg7", ["aha25b", "nicehead", "whomen25", "msdmening", "bell13", "ahastr26", "ilae14", "mhgap23", "esett19", "aes16"])
]});
})();
