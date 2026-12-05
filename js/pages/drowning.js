/* Drowning (submersion injury) — adults and children. NEW disease (batch N-35, 5 Dec 2026).
   Sources read directly: 2024 AHA/AAP focused update on resuscitation following drowning (Dezfulian et al., Circulation 2024 — abstract);
   Merck Manual Professional — Drowning (Aug 2026: epidemiology, risk groups, hypoxia, 4–6 h observation, rescue breathing, prognosis,
   prevention); Komori 2025 (CPR duration and outcome in children); Denny 2021 AAP Prevention of Drowning (cited by Merck).
   Bhutan STG 2024 and IMNCI 2024 have no section on drowning. */
registerPage({
id: "drowning",
title: "Drowning",
subtitle: "Drowning kills by lack of oxygen. Get the person out safely, give rescue breaths first, then CPR; give oxygen, warm the cold patient, watch every survivor for 4–6 hours — and fence the water, because prevention saves far more lives than treatment",
age: "Adults and children", specs: ["emerg", "paeds", "picu", "ph"],
keywords: ["drowning", "near drowning", "submersion", "immersion", "river accident", "water rescue", "rescue breathing", "cold water", "hypothermia drowning", "swimming pool", "bucket drowning", "drowning prevention", "life jacket"],
related: ["arrest-adult", "postarrest-child", "hypothermia-frostbite", "ards-adult", "pards-child", "oxygen-therapy", "spinal-injury-adult", "trauma-child", "epilepsy-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Drowning is breathing difficulty from being under water. The injury is <b>hypoxia</b>: the person breath-holds, then gasps, gets laryngospasm, aspirates water, and the heart stops after breathing stops (Merck; AHA 2024).${r(1)}${r(2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Children 1–4 years (4th leading cause of death worldwide) and 5–14 years (3rd); men; alcohol (about half of adult deaths); epilepsy; long QT (Merck).</p></div>
<div><h4>Rescue</h4><p>Do not become a second victim — reach, throw, row; do not jump in untrained.</p></div>
<div><h4>CPR</h4><p><b>Rescue breaths first</b>, then compressions (AHA/AAP 2024). Do not try to drain water from the lungs.</p></div>
<div><h4>Hospital</h4><p>Oxygen, PEEP/CPAP if needed, core temperature, ECG, electrolytes; spine care only if diving or trauma.</p></div>
<div><h4>Observe</h4><p>Everyone, even if well, for <b>4–6 hours</b>; discharge only if normal breathing, chest, oxygen and mental state (Merck).</p></div>
<div><h4>Prevent</h4><p>Barriers around water, supervision, swimming skills, life jackets, no alcohol near water.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 and IMNCI 2024 have no drowning section. Bhutan's rivers are fast and cold all year, and small children can drown in a bucket, water tank or irrigation channel. Oxygen, bag-valve-mask and suction are available at BHUs; CPAP, ventilators and ABG at referral hospitals. Use the national emergency number for ambulance transfer. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Terms and burden", html: `
${tbl(["Term", "Meaning"], [
["<b>Drowning</b>", "Respiratory impairment from submersion or immersion in liquid. Outcome is stated as death, survival with injury, or survival without injury"],
["Avoid", "'Near drowning', 'wet/dry drowning', 'secondary drowning' — these terms are no longer used"],
["Submersion", "Airway under the water"],
["Immersion", "Body in the water, airway above it (risk is cold and exhaustion)"]])}
<p>The WHO estimates about 236 000 drowning deaths a year; drowning is the third leading cause of unintentional injury death worldwide (AHA 2024).${r(1)} In the United States drowning is the leading cause of injury death at 1–4 years (Merck).${r(2)}</p>
<p><b>Risk groups</b> (Merck): alcohol or drugs; epilepsy; arrhythmogenic disease (long QT); males (about 80% of victims over 1 year); children without swimming lessons left unsupervised; dangerous underwater breath-holding.${r(2)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Submersion", [F.s("Breath-holding, panic, then involuntary gasp"), F.a, F.s("Laryngospasm and aspiration of water"), F.a, F.e("Surfactant washed out; alveoli collapse; shunt; severe hypoxaemia"), F.a, F.e("Respiratory arrest → bradycardia → cardiac arrest"), F.a, F.e("Hypoxic brain injury; ARDS in survivors")])}
<ul>
<li><b>Fresh and salt water behave alike</b> in practice; the small electrolyte and volume differences are rarely important (Merck).${r(2)}</li>
<li><b>Cold water</b> slows metabolism and may protect the brain, mostly in small children; but cold also causes exhaustion, arrhythmias and inability to swim (Merck).${r(2)}</li>
<li>Look for the <b>cause</b>: seizure, arrhythmia, hypoglycaemia, alcohol, head or neck injury from diving, or abuse in a small child.</li>
</ul>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "AHA/AAP 2024", "Merck 2026", "This guide"], [
["Order of CPR", "Start with rescue breaths; in-water breathing only by trained rescuers; compressions once on land or boat", "Rescue breathing first is an exception to compressions-first CPR", "Rescue breaths first, then 30:2 compressions to breaths"],
["Observation period", "—", "4–6 h; children longer if risk features", "4–6 h for all; admit any symptom"],
["Antibiotics", "—", "Only for grossly contaminated water", "Same; not routine"],
["Glucocorticoids", "—", "Not recommended", "Do not give"],
["Stopping CPR", "Prolonged CPR rarely gives good outcome", "Vigorous resuscitation after cold-water submersion, especially children", "Continue until warm (ECMO where available) if hypothermic"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Group", "Features"], [
["Asymptomatic", "Normal breathing and mental state; may still worsen over hours"],
["Mild", "Cough, mild breathlessness, few crackles, normal mental state"],
["Moderate–severe", "Tachypnoea, frothy sputum, crackles, wheeze, hypoxaemia, confusion, vomiting"],
["Arrest", "Apnoea, no pulse, cyanosis, cold"],
["Associated", "Hypothermia, cervical spine or head injury (diving), seizure, arrhythmia, intoxication"]])}
<p>Pulmonary symptoms can start late — this is why all survivors are observed (Merck).${r(2)}</p>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Cause behind the drowning", "Clue"], [
["Seizure", "Known epilepsy, witnessed jerking, tongue bite"],
["Arrhythmia (long QT, Brugada)", "Strong swimmer, no other cause; family history of sudden death; check QTc"],
["Head or spinal injury", "Diving into shallow water, neck pain, limb weakness"],
["Hypoglycaemia", "Diabetes; check glucose"],
["Alcohol or drugs", "Smell, history; check level if altered"],
["Child abuse or neglect", "Bathtub drowning with inconsistent story"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why"], [
["SpO₂ and ABG", "Hypoxaemia and acidosis; guide oxygen and PEEP"],
["Core temperature", "Hypothermia changes resuscitation and prognosis"],
["Chest X-ray", "Aspiration, pulmonary oedema, ARDS (may be normal early)"],
["ECG", "Arrhythmia, QT prolongation (look for a cause)"],
["Glucose, electrolytes, creatinine", "Hypoglycaemia; rare electrolyte disturbance"],
["Alcohol or drug screen", "When history suggests"],
["CT head and cervical spine", "Altered consciousness, diving or trauma (Merck)"]])}
` },

{ id: "staging", title: "Assessment and plan tool", html: `
<p>Choose the patient's state to get the resuscitation and disposition plan.</p>
<div class="calc" data-calc="drownplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>At the scene</h4>
<ol>
<li><b>Safe rescue</b>: reach with a pole or rope, throw a float, use a boat. Untrained people should not swim to a victim.</li>
<li><b>Airway and breathing</b>: open the airway (jaw thrust if neck injury possible). <b>Give rescue breaths first</b>, then chest compressions once on land or a boat (AHA/AAP 2024).${r(1)}</li>
<li><b>Do not</b> use abdominal thrusts or try to drain water; turn to the side if vomiting.</li>
<li>Remove wet clothes, dry and cover; use an AED when available.</li>
</ol>
<h4>In hospital (Merck)${r(2)}</h4>
<ul>
<li><b>Oxygen</b> to keep normal saturation; CPAP/NIV or intubation with <b>PEEP</b> for persistent hypoxaemia; treat as ARDS if it develops.</li>
<li>Warm hypothermic patients (see hypothermia page); keep resuscitating until warm.</li>
<li>Cervical spine precautions only after diving or injury.</li>
<li>Treat bronchospasm with salbutamol; seizures as usual; correct glucose.</li>
<li><b>No routine antibiotics or steroids</b>; antibiotics only for grossly contaminated water or proven pneumonia.</li>
<li>Asymptomatic: observe 4–6 h; discharge if breathing, chest, oxygenation and mental state are normal.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine (NEML)", "Dose", "Notes"], [
["Oxygen", "Titrate to normal SpO₂; 100% during resuscitation", "Main treatment"],
[dr("salbutamol"), "Nebulised as for acute bronchospasm", "Only if wheeze"],
[dr("adrenaline_arrest", "Adrenaline (arrest)"), "Adult 1 mg IV/IO every 3–5 min; child 0.01 mg/kg", "Standard ALS/PALS"],
[dr("midazolam"), "As per seizure protocol", "Seizures"],
[dr("dextrose"), "Correct hypoglycaemia", "Check glucose in all"],
[dr("ceftriaxone"), "1–2 g IV daily (child 50–80 mg/kg)", "Only for grossly contaminated water or proven pneumonia"]])}
<p>No steroids (Merck).${r(2)} Doses are from the drug cards in this guide.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Observe longer if age over 5, CPR at the scene, low BP, abnormal mental state, heart rate, breathing or lung sounds (Merck)"],
["Infants and toddlers", "Buckets, tubs, tanks, drains — seconds of no supervision is enough"],
["Epilepsy", "Shower rather than bath; never swim alone"],
["Pregnancy", "Left lateral tilt in CPR; fetal monitoring after viability"],
["Older adults", "Look for stroke, MI, hypoglycaemia as cause"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Child pulled from icy river after 30 minutes, pulseless", "Start CPR, warm, transfer; do not declare death until warm; ECMO if reachable (Merck: survival after cold-water submersion over 1 hour is reported)"],
["Well-looking teenager after a river rescue wants to go home", "Observe 4–6 h with SpO₂ and repeat chest examination"],
["Diver with neck pain", "Spinal immobilisation, CT cervical spine"],
["Mass casualty at a river crossing", "Breathing but distressed patients first; apnoeic ones need breaths at once"]])}
` },

{ id: "complications", title: "Complications", html: `
<ul><li>ARDS, pneumonia (aspiration), pneumothorax with ventilation</li><li>Hypoxic-ischaemic brain injury, seizures</li><li>Arrhythmia, hypothermia</li><li>AKI, DIC (rare)</li></ul>
<p><b>Prognosis</b>: depends on the length of submersion and hypoxia and how fast resuscitation starts. In about 1000 children who needed CPR before hospital, only 3.5% had a good neurological outcome; after 33 minutes or more of CPR, 0.3% (Merck, Komori 2025).${r(3)}</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurological and developmental follow-up after any arrest; look again for a cause (ECG, epilepsy review). Counsel on prevention and CPR training for the family.</p>
` },

{ id: "images", title: "Images", html: `
${fig({ title: "Drowning chain of survival", src: "images/drowning-chain.jpg", mod: "Diagram", ctx: "Public education", loc: "—", find: "Prevent, recognise distress, provide flotation, remove from water, provide care", interp: "Prevention and safe rescue come before CPR", by: "David Szpilman", page: "https://commons.wikimedia.org/wiki/File:Drowning_chain_of_survival_2014.jpg", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Person taken from water", [F.d("Breathing?"), F.a, F.b([["No", F.e("Rescue breaths first, then CPR 30:2; AED")], ["Yes", F.s("Oxygen, warm, check SpO₂, temperature, glucose")]]), F.a, F.d("Any symptom, low SpO₂, abnormal chest or mental state?"), F.a, F.b([["Yes", F.e("Admit: oxygen/CPAP, CXR, ABG, ECG; ICU if worsening")], ["No", F.ok("Observe 4–6 h, then discharge with advice")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Compressions-only CPR", "Problem is lack of oxygen", "Breaths first"],
["Abdominal thrusts to empty water", "Delays breathing, causes vomiting", "Never"],
["Sending home at once", "Late lung injury", "4–6 h observation"],
["Stopping CPR on a cold child", "Some survive", "Warm first"],
["Routine steroids or antibiotics", "No benefit", "Only for clear indications"],
["Not asking why", "Missed seizure or long QT", "ECG and history"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is the main injury in drowning?", "Hypoxia.")}
${qa("Intern/MO", "How does CPR after drowning differ from standard adult CPR?", "Start with rescue breaths, then compressions (AHA/AAP 2024).")}
${qa("Intern/MO", "How long should a well-looking survivor be observed?", "4–6 hours (Merck).")}
${qa("Specialist", "Do fresh and salt water drowning need different treatment?", "No — physiology is similar in practice.")}
${qa("Specialist", "When should resuscitation be prolonged?", "Cold-water submersion, especially in children, until rewarmed.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Dezfulian C, McCallin TE, Bierens J, et al. 2024 American Heart Association and American Academy of Pediatrics focused update on special circumstances: resuscitation following drowning. Circulation 2024;150(23):e501–e516. <a href="https://doi.org/10.1161/CIR.0000000000001274" target="_blank" rel="noopener">doi:10.1161/CIR.0000000000001274</a></li>
<li id="ref-2">Drowning. Merck Manual Professional Version. Reviewed August 2026. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/drowning/drowning" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Komori A, Iriyama H, Abe T. Relationship between cardiopulmonary resuscitation duration and outcomes in children with drowning-induced cardiac arrest. Am J Emerg Med 2025;87:82–87. <a href="https://doi.org/10.1016/j.ajem.2024.11.004" target="_blank" rel="noopener">doi:10.1016/j.ajem.2024.11.004</a></li>
<li id="ref-4">Denny SA, Quan L, Gilchrist J, et al. Prevention of drowning. Pediatrics 2021;148(2):e2021052227. <a href="https://doi.org/10.1542/peds.2021-052227" target="_blank" rel="noopener">doi:10.1542/peds.2021-052227</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["AHA/AAP 2024", "<span class='pass'>Read directly</span>", "Abstract (Europe PMC): breaths first, in-water breathing by trained rescuers"],
["Merck 2026", "<span class='pass'>Read directly</span>", "Risk, management, observation, prognosis, prevention"],
["Bhutan STG / IMNCI", "<span class='unv'>Not read</span>", "No drowning section exists"],
["Child observation criteria", "<span class='pass'>Checked</span>", "Merck only — single source"],
["Drug doses", "<span class='pass'>Checked</span>", "From existing drug cards (ALS/PALS)"],
["Prevention guideline (Denny 2021)", "<span class='unv'>Not read</span>", "Cited via Merck; DOI verified"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "drownplan"]], "qc")}` }
]
});
