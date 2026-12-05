/* Carbon monoxide poisoning — adults and children. NEW disease (batch N-35, 5 Dec 2026).
   Sources read directly: Bhutan STG 2024 §1.4.9 Carbon monoxide poisoning (cause: incomplete combustion of charcoal; headache, nausea,
   vomiting, confusion, agitation, visual disturbance, coma; ABCDE and 100% oxygen); Merck Manual Professional — Carbon monoxide poisoning
   (2026: symptoms by COHb level, venous COHb by CO-oximetry, pulse oximetry falsely normal, 100% oxygen by non-rebreather, hyperbaric
   oxygen criteria and controversy, prevention); Weaver 2000 Chest (COHb half-life 74 ± 25 min on 100% O2 at normal pressure). */
registerPage({
id: "carbon-monoxide",
title: "Carbon Monoxide Poisoning",
subtitle: "Headache, vomiting and confusion in a whole family sleeping beside a charcoal brazier or bukhari is carbon monoxide until proven otherwise. Pulse oximetry looks normal — remove from the source, give 100% oxygen by non-rebreather mask, and think of the others in the house",
age: "Adults and children", specs: ["emerg", "medicine", "paeds", "ph"],
keywords: ["carbon monoxide", "CO poisoning", "carboxyhaemoglobin", "COHb", "charcoal brazier", "bukhari", "heater poisoning", "generator fumes", "smoke inhalation", "hyperbaric oxygen", "delayed neuropsychiatric syndrome", "gas geyser"],
related: ["poisoning-adult", "poisoning-child", "burns-adult", "oxygen-therapy", "headache-adult", "syncope-adult", "arrest-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Carbon monoxide (CO) comes from incomplete burning of charcoal, wood, kerosene, gas or petrol. It binds haemoglobin far more tightly than oxygen, so the tissues starve of oxygen while the skin may look normal (Bhutan STG; Merck).${r(1)}${r(2)}</p>
<div class="glance">
<div><h4>Suspect</h4><p>Several people from one heated room with "flu", headache, vomiting, dizziness; worse at home, better outside.</p></div>
<div><h4>Trap</h4><p><b>SpO₂ is falsely normal</b>; arterial gas saturation too — measure COHb by CO-oximetry (Merck).</p></div>
<div><h4>Treat</h4><p>Remove from the source, ABCDE, <b>100% oxygen by non-rebreather mask</b> (STG; Merck).</p></div>
<div><h4>Half-life</h4><p>About 74 minutes on 100% oxygen (Weaver 2000) — a low level after oxygen in the ambulance does not exclude poisoning.</p></div>
<div><h4>Severe</h4><p>Unconscious at any time, confusion, chest pain/ECG ischaemia, COHb above 25%, pregnancy → discuss hyperbaric oxygen (Merck).</p></div>
<div><h4>Prevent</h4><p>Never burn charcoal in a closed room; vent heaters and generators outside; CO alarms.</p></div>
</div>
${box("bt", "Bhutan note", `<p><b>Bhutan STG 2024 §1.4.9</b>: cause — incomplete combustion of charcoal; features — headache, nausea and vomiting, confusion, agitation, visual disturbance, coma; treatment — ABCDE and 100% oxygen. In Bhutan, winter charcoal braziers and wood bukharis in closed rooms, and indoor generators, are typical sources. CO-oximetry is not available in most hospitals, so diagnosis is clinical; Bhutan sources do not mention hyperbaric oxygen. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Sources and who gets poisoned", html: `
${tbl(["Source", "Setting"], [
["Charcoal brazier, bukhari, kerosene or LPG heater", "Closed bedroom in winter, windows sealed"],
["Gas water heater (geyser)", "Small bathroom without a flue"],
["Generator or vehicle exhaust", "Indoors, garage, behind a boat"],
["House fire", "Often with burns, airway injury and cyanide"]])}
<p>CO poisoning is one of the commonest fatal poisonings (Merck).${r(2)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("CO exposure", [F.s("CO binds haemoglobin (carboxyhaemoglobin)"), F.a, F.e("Less oxygen carried; curve shifts left — less released to tissues"), F.a, F.e("Also binds myoglobin and cytochromes"), F.a, F.e("Brain and heart hypoxia: confusion, coma, arrhythmia, MI"), F.a, F.e("Delayed neuropsychiatric damage days to weeks later")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Bhutan STG 2024", "Merck 2026", "This guide"], [
["Oxygen", "100% oxygen", "100% by non-rebreather; supportive care", "Same, until symptoms gone"],
["Hyperbaric oxygen", "Not mentioned", "Consider for LOC, altered mentation, cardiac complications, chest pain, COHb > 25%, pregnancy; evidence increasingly controversial", "Discuss only where a chamber is reachable and transfer is safe"],
["Diagnosis", "Clinical", "Venous COHb by CO-oximetry", "Clinical where CO-oximetry is unavailable"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["COHb (Merck)", "Typical features"], [
["10–20%", "Headache, nausea"],
["> 20%", "Dizziness, weakness, poor concentration and judgement"],
["> 30%", "Breathless on effort, chest pain (in coronary disease), confusion"],
["Higher", "Syncope, seizures, drowsiness"],
["> 60% usually", "Hypotension, coma, respiratory failure, death"]])}
<p>Also visual disturbance, agitation (Bhutan STG), abdominal pain and focal signs. Symptoms match the <b>peak</b> level, not the level measured after oxygen.${r(2)}</p>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Viral illness / gastroenteritis", "Others in the house unaffected; fever"],
["Migraine or tension headache", "Not linked to a heater; no others affected"],
["Alcohol or drug intoxication", "History, smell"],
["Cyanide (house fire)", "Severe lactic acidosis, shock"],
["Hypoglycaemia, stroke", "Glucose, focal signs"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Point"], [
["COHb by CO-oximetry (venous is fine)", "Confirms exposure; may be low if oxygen already given (Merck)"],
["Pulse oximetry", "Unreliable — reads COHb as oxygenated haemoglobin"],
["ECG, troponin", "Chest pain, older patients, coronary disease"],
["Blood gas and lactate", "Metabolic acidosis is a clue"],
["Glucose", "All with altered consciousness"],
["Pregnancy test", "Women of child-bearing age"],
["CT/MRI brain", "Persisting neurological signs"]])}
` },

{ id: "staging", title: "Assessment and plan tool", html: `
<p>Enter the COHb level if measured and tick the findings.</p>
<div class="calc" data-calc="coplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ol>
<li><b>Remove from the source</b>, open windows; rescuers should not stay in the room.</li>
<li><b>ABCDE</b> (Bhutan STG).${r(1)}</li>
<li><b>100% oxygen</b> by tight non-rebreather mask with reservoir (15 L/min), or via endotracheal tube if unconscious; continue until symptoms resolve (Merck).${r(2)}</li>
<li>ECG monitoring; treat seizures, arrhythmia and acidosis supportively.</li>
<li><b>Hyperbaric oxygen</b> (2–3 atmospheres): consider with loss of consciousness, altered mentation, life-threatening cardiopulmonary problems, ongoing chest pain, COHb above 25%, or pregnancy — only after expert or poison-centre advice; evidence is now controversial and transfer may be unsafe (Merck).${r(2)}</li>
<li><b>Find the others</b>: examine everyone in the house, including pets; tell the family not to return until the source is fixed.</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Dose", "Notes"], [
["Oxygen 100%", "15 L/min non-rebreather", "The antidote"],
[dr("midazolam"), "Seizure protocol", "Seizures"],
[dr("ondansetron"), "4 mg IV (child 0.1–0.15 mg/kg)", "Vomiting"],
[dr("paracetamol"), "1 g 6-hourly", "Headache"]])}
<p>No other antidote exists.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy", "Consider hyperbaric oxygen at lower COHb levels (Merck); fetal assessment"],
["Coronary disease", "Chest pain and MI at lower levels — ECG and troponin"],
["Smokers", "Baseline COHb is higher"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Family of five vomiting after sleeping by a charcoal brazier, SpO₂ 99%", "Treat all as CO poisoning: 100% oxygen, ECG, assess each"],
["Patient woke up confused, now alert after oxygen in ambulance", "Loss of consciousness counts as severe — longer oxygen, observation, consider expert advice"],
["Pregnant woman with headache from a gas geyser", "100% oxygen, fetal assessment, expert advice"]])}
` },

{ id: "complications", title: "Complications", html: `
<ul><li>Delayed neuropsychiatric syndrome: memory loss, personality change, parkinsonism, psychosis, days to weeks later; may be permanent (Merck)</li><li>Myocardial injury, arrhythmia</li><li>Rhabdomyolysis, aspiration</li><li>Fetal death</li></ul>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review severe cases over the following weeks for memory and mood change. Check that the source has been removed or vented; teach families about closed-room heating.</p>
` },

{ id: "images", title: "Images", html: `
${fig({ title: "CO warning label (US generator standard)", src: "images/co-warning-label.svg", mod: "Diagram", ctx: "Prevention", loc: "—", find: "Never use a generator indoors", interp: "Same rule applies to charcoal braziers", by: "US CPSC (16 CFR 1407)", page: "https://commons.wikimedia.org/wiki/File:16_CFR_1407_Figure_1_-_On-product_carbon_monoxide_poisoning_label.svg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Headache/vomiting/confusion with a fuel source", [F.s("Remove from source; ABCDE"), F.a, F.s("100% oxygen by non-rebreather"), F.a, F.d("LOC, confusion, chest pain, COHb > 25%, pregnancy?"), F.a, F.b([["Yes", F.e("Admit, ECG, monitor; expert advice on hyperbaric oxygen")], ["No", F.ok("Oxygen until symptom-free; safety advice; check other occupants")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Trusting normal SpO₂", "Misses poisoning", "Clinical diagnosis or CO-oximetry"],
["Sending the family back to the same room", "Re-exposure, death", "Source check first"],
["Low COHb after oxygen = no poisoning", "Levels fall fast", "Judge by symptoms and history"],
["Ignoring brief loss of consciousness", "Higher risk of late brain damage", "Treat as severe"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why is pulse oximetry misleading in CO poisoning?", "It cannot tell carboxyhaemoglobin from oxyhaemoglobin.")}
${qa("Intern/MO", "First treatment?", "Remove from source and give 100% oxygen by non-rebreather mask.")}
${qa("Intern/MO", "COHb half-life on 100% oxygen?", "About 74 minutes (Weaver 2000).")}
${qa("Specialist", "When is hyperbaric oxygen considered?", "LOC, altered mentation, cardiopulmonary complications, ongoing chest pain, COHb > 25%, pregnancy (Merck).")}
${qa("Specialist", "Name a late complication.", "Delayed neuropsychiatric syndrome.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024. §1.4.9 Carbon monoxide poisoning.</li>
<li id="ref-2">Carbon monoxide poisoning. Merck Manual Professional Version. 2026. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/poisoning/carbon-monoxide-poisoning" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Weaver LK, Howe S, Hopkins R, Chan KJ. Carboxyhemoglobin half-life in carbon monoxide-poisoned patients treated with 100% oxygen at atmospheric pressure. Chest 2000;117(3):801–808. <a href="https://doi.org/10.1378/chest.117.3.801" target="_blank" rel="noopener">doi:10.1378/chest.117.3.801</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG §1.4.9", "<span class='pass'>Read directly</span>", "Cause, features, ABCDE + 100% oxygen"],
["Merck 2026", "<span class='pass'>Read directly</span>", "COHb levels, diagnosis, hyperbaric criteria"],
["Weaver 2000", "<span class='pass'>Read directly</span>", "Abstract: half-life 74 ± 25 min"],
["Oxygen treatment", "<span class='pass'>Two sources</span>", "STG + Merck"],
["Hyperbaric criteria", "<span class='unv'>Not read</span>", "Merck only — single source"],
["Drug doses", "<span class='pass'>Checked</span>", "Drug cards"],
["DOI", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "coplan"]], "qc")}` }
]
});
