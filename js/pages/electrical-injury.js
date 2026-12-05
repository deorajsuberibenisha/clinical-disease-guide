/* Electrical and lightning injury — adults and children. NEW disease (batch N-35, 5 Dec 2026).
   Sources read directly: Merck Manual Professional — Electrical injuries (2026: Kouwenhoven factors, AC vs DC, high voltage > 500 V,
   household brief exposure discharge rule, ECG/CK/urinalysis, fluids to urine 0.5–1 mL/kg/h not burn formulas, cardiac monitoring
   indications, tetanus, lip burns in children, labial artery bleed at 5–10 days); Merck — Lightning injuries (keraunoparalysis, reverse
   triage, fluid restriction); Bailey 2007 (cardiac monitoring after electrical injury, cited by Merck). Bhutan STG 2024: no section;
   NEML 2025: silver sulfadiazine, Td vaccine, tetanus immunoglobulin, morphine. */
registerPage({
id: "electrical-injury",
title: "Electrical & Lightning Injury",
subtitle: "Switch off the power before you touch the patient. A brief household shock with no symptoms and a normal examination can go home; high voltage, lightning, chest pain, an abnormal ECG, pregnancy or heart disease need an ECG, monitoring and a search for hidden muscle damage — the skin burn underestimates the injury",
age: "Adults and children", specs: ["emerg", "surg", "paeds", "ph"],
keywords: ["electrical injury", "electric shock", "electrocution", "electrical burn", "high voltage injury", "lightning strike", "keraunoparalysis", "Lichtenberg figure", "oral commissure burn", "rhabdomyolysis electrical", "power line"],
related: ["burns-adult", "burns-child", "arrest-adult", "trauma-adult", "aki-adult", "arrhythmia-adult", "spinal-injury-adult", "drowning"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Electric current damages tissue by heat along its path and can stop the heart or breathing. The surface burn is often small while muscle, nerves and vessels underneath are badly injured (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Safety</h4><p><b>Turn the power off first.</b> Do not touch someone in contact with a live wire or power line (Merck).</p></div>
<div><h4>Low voltage</h4><p>Household 110–240 V: tetany may stop the person letting go; VF can occur, especially when wet.</p></div>
<div><h4>High voltage</h4><p>Over 500 V: deep burns, muscle necrosis, rhabdomyolysis, compartment syndrome, falls.</p></div>
<div><h4>Lightning</h4><p>Asystole or VF at the strike; feathered skin marks; temporary limb paralysis; ruptured eardrums.</p></div>
<div><h4>Can go home</h4><p>Brief household shock, no symptoms, normal examination, not pregnant, no heart disease (Merck).</p></div>
<div><h4>Fluids</h4><p>Not by burn area formulas: give enough to keep urine 0.5–1 mL/kg/h (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no section on electrical or lightning injury. Linemen working on hydropower distribution lines, construction workers and children with damaged cords are at risk; lightning strikes people in fields and on hillsides in the monsoon. NEML 2025 has silver sulfadiazine cream, Td vaccine, tetanus immunoglobulin, morphine and IV fluids; the burn unit and surgical debridement are at JDWNRH and regional referral hospitals. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "What decides severity", html: `
${tbl(["Factor (Kouwenhoven)", "Effect"], [
["Type of current", "Low-frequency AC (50–60 Hz household) causes tetany and prolonged contact; DC usually one strong contraction that throws the person away"],
["Voltage and amperage", "Higher = worse. High voltage (> 500 V) gives deep burns; 110–220 V gives tetany"],
["Duration", "Longer contact, more injury"],
["Resistance", "Wet skin lowers resistance — bathroom and rain injuries are worse"],
["Pathway", "Hand-to-hand or hand-to-foot crosses the heart"]])}
<p>Electrical field strength may predict injury better than these traditional factors (Merck).${r(1)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Current through the body", [F.s("Heat along the path (nerves, vessels, muscle conduct well)"), F.a, F.e("Deep muscle necrosis under a small skin wound"), F.a, F.e("Myoglobin release → kidney injury; swelling → compartment syndrome"), F.a, F.s("Current across the heart → VF (low voltage) or asystole (lightning)"), F.a, F.e("Falls and violent contractions → fractures, posterior shoulder dislocation")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck 2026", "Common practice", "This guide"], [
["ECG after household shock", "Not needed if brief exposure, no symptoms, normal exam, not pregnant, no heart disease", "Many units do an ECG in everyone", "ECG is cheap — do one if any doubt"],
["Cardiac monitoring", "For arrhythmia, chest pain, any sign of cardiac damage, structural heart disease; lethal arrhythmia rare if first ECG normal (Bailey 2007)", "Fixed 24 h monitoring", "6–12 h when indicated"],
["Fluids", "Titrate to urine 0.5–1 mL/kg/h, not burn formulas; alkalinising may help", "Parkland formula", "Titrate to urine output"],
["Lightning fluids", "Usually restricted (brain oedema)", "—", "Cautious fluids unless shock"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["System", "Features"], [
["Skin", "Entry and exit burns, sharply marked; can look minor"],
["Child's mouth", "Burn at the corner of the lips from biting a cord; labial artery may bleed when the scab separates at 5–10 days (up to 10%)"],
["Heart", "VF (commonest arrest rhythm), asystole (lightning), other arrhythmias"],
["Muscle", "Pain, swelling, tense compartments, dark urine (myoglobin)"],
["Nervous system", "Loss of consciousness, seizures, weakness, neuropathy; late (1–5 years) neuropsychological problems"],
["Musculoskeletal", "Fractures, spine injury, posterior shoulder dislocation"],
["Lightning", "Feathered/branching skin marks, keraunoparalysis (cold, mottled, pulseless, paralysed legs that usually recover within hours), eardrum rupture, cataracts days later"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Unwitnessed lightning strike", "Found outdoors after a storm, torn or burnt clothes, ruptured eardrums"],
["Seizure or syncope with a fall", "No electrical source"],
["Thermal burn from clothing fire", "Flame burns, no entry/exit points"],
["Spinal cord injury", "Weakness that does not recover like keraunoparalysis"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Who"], [
["ECG", "All except trivial household shock with normal examination (Merck)"],
["Full blood count, CK, creatinine, electrolytes", "High voltage, burns, muscle pain"],
["Troponin", "Chest pain, abnormal ECG"],
["Urinalysis (blood without RBC = myoglobin)", "High voltage, dark urine"],
["X-rays, CT spine/head", "Falls, thrown, altered consciousness"],
["Fetal monitoring", "Pregnant women after viability"],
["Otoscopy, eye examination", "Lightning"]])}
` },

{ id: "staging", title: "Assessment and plan tool", html: `
<p>Choose the type of injury and the findings to get the plan.</p>
<div class="calc" data-calc="elecplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ol>
<li><b>Break contact</b> by switching off the current at the switch, plug or breaker. Do not approach a power line until it is switched off.${r(1)}</li>
<li><b>Resuscitate</b>: CPR and defibrillation for VF. In a lightning mass-casualty, treat the apparently dead first — they often recover with CPR or an AED (reverse triage).${r(2)}</li>
<li><b>Survey for injuries</b>; spine care if thrown or fell.</li>
<li><b>Fluids</b>: titrate to urine 0.5–1 mL/kg/h (higher if myoglobinuria); do not rely on burn-area formulas.${r(1)}</li>
<li><b>Compartments</b>: watch limbs; surgical decompression and debridement of dead muscle by surgeons.</li>
<li><b>Analgesia</b>: IV opioid titrated for severe burns; NSAID or paracetamol for minor ones.</li>
<li><b>Tetanus</b> prophylaxis for all electrical burns.</li>
<li>Refer significant electrical burns to a <b>burn unit</b>; lip burns in children to a paediatric oral surgeon.</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine (NEML)", "Dose", "Notes"], [
[dr("morphine"), "IV titrated in small doses", "Severe pain"],
[dr("paracetamol"), "1 g 6-hourly (child 15 mg/kg)", "Minor burns"],
[dr("ibuprofen"), "400 mg 8-hourly with food", "Minor burns"],
[dr("silver_sulfadiazine", "Silver sulfadiazine 1%"), "Daily dressing", "Burn wounds"],
[dr("td_vaccine", "Td vaccine"), "0.5 mL IM", "If not up to date"],
[dr("tetanus_ig", "Tetanus immunoglobulin"), "As per card", "Dirty wound, unknown vaccination"],
[dr("sodium_bicarbonate"), "Specialist use", "Urine alkalinisation may help in myoglobinuria (Merck)"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Cord-biting lip burns; warn parents about bleeding at 5–10 days — pinch the lip and come to hospital"],
["Pregnancy", "Fetal injury can occur even after a minor shock — fetal assessment and monitoring (Merck)"],
["Known heart disease", "ECG and monitoring"],
["Workers", "Report occupational injuries; safety training and insulated equipment"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Lineman on a pole after an 11 kV contact, small hand burn", "High voltage: ECG, CK, urine myoglobin, fluids to urine output, compartment checks, burn unit"],
["Four farmers struck by lightning, two not breathing", "Start CPR/AED on the non-breathing first"],
["Toddler bit a phone charger cord, small burn at mouth corner", "Wound care; warn about late labial artery bleed; refer"],
["Pregnant woman shocked by a kettle at 28 weeks, feels fine", "Fetal monitoring and obstetric review"]])}
` },

{ id: "complications", title: "Complications", html: `
<ul><li>Arrhythmia, cardiac arrest</li><li>Rhabdomyolysis, AKI, compartment syndrome, amputation</li><li>Neuropathy, spinal cord damage, cognitive and mood problems (months to years)</li><li>Cataracts (lightning and high voltage), hearing loss</li><li>Fractures, dislocations</li></ul>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Eye review (cataract), hearing, nerve function, mental health; physiotherapy for burns. Ask about memory, sleep and mood at follow-up — late symptoms are common (Merck).${r(1)}</p>
` },

{ id: "images", title: "Images", html: `
<div class="pair">
${fig({ title: "Electrical burn of the hand", src: "images/electrical-burn-hand.jpg", mod: "Clinical photograph", ctx: "Contact injury", loc: "Hand", find: "Full-thickness burn at the contact point", interp: "Small skin wound may hide deep muscle damage", by: "NIOSH", page: "https://commons.wikimedia.org/wiki/File:Electrical_burn_on_hand.jpg", lic: "Public domain" })}
${fig({ title: "Lightning injury", src: "images/lightning-injury.jpg", mod: "Clinical photograph", ctx: "Lightning strike", loc: "Skin", find: "Burn pattern from lightning", interp: "Look for cardiac, ear and eye injury", by: "James Heilman, MD", page: "https://commons.wikimedia.org/wiki/File:Lightning_injury.jpg", lic: "CC BY-SA 3.0" })}
</div>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Electric shock", [F.s("Switch off current; then approach"), F.a, F.d("Arrest?"), F.a, F.b([["Yes", F.e("CPR, defibrillate VF")], ["No", F.d("High voltage, lightning, symptoms, abnormal exam, pregnancy or heart disease?")]]), F.a, F.b([["Yes", F.e("ECG, bloods, CK, urine; monitor 6–12 h; fluids to urine output; burn care")], ["No", F.ok("Brief household shock: discharge with advice")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Touching the victim while current flows", "Second victim", "Switch off first"],
["Judging by the skin burn", "Deep muscle injury missed", "CK, urine, compartments"],
["Parkland formula alone", "Under-resuscitation", "Urine 0.5–1 mL/kg/h"],
["Last priority for 'dead' lightning victims", "Many are saveable", "Reverse triage"],
["No warning about lip bleed", "Sudden arterial haemorrhage at home", "Teach pressure and return"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why is household AC dangerous?", "It causes tetany so the person cannot let go, prolonging contact.")}
${qa("Intern/MO", "Who can be discharged after a shock?", "Brief household exposure, no symptoms, normal examination, not pregnant, no heart disease (Merck).")}
${qa("Intern/MO", "How are fluids guided in high-voltage injury?", "By urine output 0.5–1 mL/kg/h, not burn-area formulas.")}
${qa("Specialist", "What is keraunoparalysis?", "Temporary paralysis with cold, mottled, pulseless limbs after lightning, usually resolving within hours.")}
${qa("Specialist", "Which shoulder dislocation is classic after electric shock?", "Posterior dislocation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Electrical injuries. Merck Manual Professional Version. 2026. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/electrical-and-lightning-injuries/electrical-injuries" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Lightning injuries. Merck Manual Professional Version. 2026. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/electrical-and-lightning-injuries/lightning-injuries" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Bailey B, Gaudreault P, Thivierge RL. Cardiac monitoring of high-risk patients after an electrical injury: a prospective multicentre study. Emerg Med J 2007;24(5):348–352. <a href="https://doi.org/10.1136/emj.2006.044677" target="_blank" rel="noopener">doi:10.1136/emj.2006.044677</a></li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck electrical + lightning", "<span class='pass'>Read directly</span>", "Pathophysiology, discharge rule, fluids, monitoring, reverse triage"],
["Bailey 2007", "<span class='unv'>Not read</span>", "Cited via Merck; DOI verified"],
["Bhutan STG", "<span class='unv'>Not read</span>", "No section exists"],
["Second guideline", "<span class='unv'>Not read</span>", "Single main source (Merck); no open guideline found"],
["Drug doses", "<span class='pass'>Checked</span>", "From drug cards"],
["DOI", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "elecplan"]], "qc")}` }
]
});
