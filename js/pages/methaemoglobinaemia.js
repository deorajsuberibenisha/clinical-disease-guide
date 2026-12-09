/* Methaemoglobinaemia (acquired, drug/toxin-induced). NEW disease (batch N-90, 9 Dec 2026). Related: g6pd-deficiency, poisoning-adult, poisoning-child.
   Sources read: Bhutan STG 2024 (no section found for methaemoglobin/methylene blue). NEML 2025: methylene blue not found; vitamin C 250 mg tablet listed.
   Merck Manual Professional, Specific poisons table (read directly 9 Dec 2026: aniline dyes, chlorates/nitrates, nitrites (amyl, butyl,
   nitroglycerin, sodium nitrite), resorcinol cause methaemoglobinaemia with cyanosis, dyspnoea, headache, hypotension, coma;
   treatment — 1% methylene blue 1–2 mg/kg IV slowly; ascorbic acid; transfusion for severe cyanosis).
   Alsaleh et al. 2026, Clin Case Rep, PMC13784812 (dapsone-induced methaemoglobinaemia, read via Europe PMC: iron oxidised Fe2+ → Fe3+;
   cyanosis with poor response to oxygen, SpO2 84%; dapsone causes methaemoglobinaemia in up to 20% at therapeutic doses; risk factors
   G6PD deficiency, haemoglobinopathy, liver impairment, anaemia, older age; symptoms track level — cyanosis, dyspnoea, headache, lethargy,
   death; first step stop the offending agent; treat if symptomatic despite support, level > 20–30%, or some with cardiopulmonary disease;
   methylene blue 1–2 mg/kg over 5–30 min, max 100 mg, once; G6PD screen before methylene blue; ascorbic acid alternative when methylene
   blue contraindicated and in G6PD deficiency; transfusion, exchange, haemodialysis, hyperbaric oxygen for refractory cases). */
registerPage({
id: "methaemoglobinaemia",
title: "Methaemoglobinaemia",
subtitle: "A condition where some haemoglobin is changed so it cannot carry oxygen. The person looks blue-grey even though the lungs are fine, the oxygen saturation stays low on oxygen, and the blood is chocolate-brown. It is usually caused by a medicine or chemical — dapsone, numbing sprays, nitrites, aniline dyes. Stop the cause, give oxygen, and give methylene blue if it is severe.",
age: "Any age; infants and people with G6PD deficiency more vulnerable", specs: ["emerg", "medicine", "paeds", "picu"],
keywords: ["methaemoglobinaemia", "methemoglobinemia", "methaemoglobin", "chocolate brown blood", "cyanosis normal PaO2", "dapsone cyanosis", "nitrite poisoning", "methylene blue", "saturation gap", "benzocaine cyanosis", "aniline poisoning"],
related: ["g6pd-deficiency", "poisoning-adult", "poisoning-child", "dermatitis-herpetiformis"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Cyanosis that does not improve with oxygen, in someone on dapsone or exposed to nitrites, aniline dyes or local anaesthetic sprays = think methaemoglobinaemia (Alsaleh 2026; Merck).${r(1)}${r(2)} Stop the cause and give oxygen. If symptomatic or level > 20–30%: methylene blue 1–2 mg/kg IV over 5–30 min (max 100 mg) — but not in G6PD deficiency, where ascorbic acid is the alternative.</p>
<div class="glance">
<div><h4>Look</h4><p>Blue-grey, chocolate blood.</p></div>
<div><h4>SpO₂</h4><p>Low, poor response to O₂.</p></div>
<div><h4>Causes</h4><p>Dapsone, nitrites, anilines.</p></div>
<div><h4>Treat at</h4><p>Symptoms or > 20–30%.</p></div>
<div><h4>Antidote</h4><p>Methylene blue 1–2 mg/kg.</p></div>
<div><h4>G6PD</h4><p>Avoid MB; ascorbic acid.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section was found, and methylene blue was not found in the NEML 2025 text — confirm stock with the hospital pharmacy and the poison advice service before it is needed. NEML lists vitamin C 250 mg tablets. People on dapsone, and people with G6PD deficiency, are at higher risk (Alsaleh 2026) — warn them about blue lips and breathlessness.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Mechanism", "Haem iron oxidised from ferrous (Fe²⁺) to ferric (Fe³⁺) — cannot carry oxygen (Alsaleh 2026)"],
["Acquired causes", "Dapsone (up to 20% at therapeutic doses), nitrites, nitrates, chlorates, aniline dyes, resorcinol (Alsaleh 2026; Merck)"],
["Congenital", "Rare enzyme or haemoglobin variants"],
["Risk factors", "G6PD deficiency, haemoglobinopathy, liver disease, anaemia, older age (Alsaleh 2026)"],
["Symptoms track level", "Cyanosis → breathlessness, headache → lethargy → death (Alsaleh 2026)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Methaemoglobinaemia", [F.s("Oxidising drug or chemical"), F.a, F.e("Fe²⁺ → Fe³⁺ in haemoglobin"), F.a, F.e("Less oxygen delivered"), F.a, F.e("Cyanosis, low SpO₂ on oxygen"), F.a, F.b([["Methylene blue", F.ok("Reduces back to normal Hb")], ["G6PD deficient", F.e("Ascorbic acid; transfusion if refractory")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "Alsaleh 2026", "This guide"], [
["Methylene blue dose", "1% solution 1–2 mg/kg IV slowly", "1–2 mg/kg over 5–30 min, max 100 mg, once", "1–2 mg/kg IV over 5–30 min, max 100 mg"],
["When to treat", "For methaemoglobinaemia (poisoning)", "Symptomatic despite support, > 20–30%, or cardiopulmonary disease", "Symptoms or > 20–30%"],
["Alternatives", "Ascorbic acid, transfusion", "Ascorbic acid; transfusion, exchange, dialysis, hyperbaric O₂ if refractory", "Same"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["Bluish lips, tongue, nail beds", "Alsaleh 2026"],
["Low SpO₂ that responds poorly to high-flow oxygen", "Alsaleh 2026"],
["Breathlessness, tiredness, headache", "Alsaleh 2026; Merck"],
["Dizziness, chest pain, confusion", "Merck"],
["Low blood pressure, seizures, coma (severe)", "Merck"],
["Chocolate-brown blood on sampling", "Image below"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Hypoxaemia from lung disease", "Low PaO₂; improves with oxygen"],
["Cyanotic heart disease", "Murmur, from birth"],
["Sulfhaemoglobinaemia", "Rare; similar look — specialist testing"],
["Carbon monoxide poisoning", "Fire/heater exposure; CO level on co-oximetry"],
["Shock / poor perfusion", "Cold periphery, low BP"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why"], [
["Blood gas with co-oximetry", "Measures methaemoglobin % (Alsaleh 2026)"],
["Pulse oximetry on oxygen", "SpO₂ stays low despite high-flow oxygen (Alsaleh 2026)"],
["Blood colour", "Chocolate-brown (image below)"],
["G6PD screen", "Before methylene blue (Alsaleh 2026)"],
["FBC, haemolysis tests", "Anaemia, oxidative haemolysis"],
["Drug and exposure history", "Dapsone dose, nitrites, dyes"]])}
` },

{ id: "staging", title: "Severity and methylene blue helper", html: `
<p>Enter weight and level; the tool decides whether to treat and calculates the methylene blue dose (Merck; Alsaleh 2026).</p>
<div class="calc" data-calc="methbplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Stop the cause</b> — dapsone, local anaesthetic spray, nitrite (Alsaleh 2026).${r(2)}</li>
<li>High-flow oxygen, ABC, monitor.</li>
<li>Skin contamination (aniline dyes): remove clothing and wash (Merck).${r(1)}</li>
<li><b>Treat</b> if symptomatic despite supportive care, level > 20–30%, or some patients with heart/lung disease (Alsaleh 2026).</li>
<li><b>Methylene blue</b> 1–2 mg/kg IV over 5–30 min, max 100 mg (Merck; Alsaleh 2026). Check G6PD first when possible (Alsaleh 2026).</li>
<li><b>G6PD deficiency or methylene blue unavailable</b>: ascorbic acid (Alsaleh 2026; Merck).</li>
<li>Refractory: blood transfusion, exchange transfusion, haemodialysis, hyperbaric oxygen (Alsaleh 2026).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Source"], [
["Methylene blue 1%", "1–2 mg/kg IV over 5–30 min; max 100 mg", "Merck; Alsaleh 2026 — 2 sources"],
["Ascorbic acid (vitamin C)", "Alternative in G6PD deficiency; dose not stated in sources read", "Alsaleh 2026; Merck"],
["Oxygen", "High flow", "Alsaleh 2026"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["G6PD deficiency", "Higher risk; methylene blue avoided — ascorbic acid (Alsaleh 2026)"],
["Patients on dapsone (leprosy, dermatitis herpetiformis)", "Up to 20% develop it at usual doses (Alsaleh 2026)"],
["Older people, anaemia, liver disease", "Higher risk (Alsaleh 2026)"],
["Heart or lung disease", "May need treatment at lower levels (Alsaleh 2026)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Woman on dapsone took a double dose; SpO₂ 84% on oxygen", "Methaemoglobinaemia — stop dapsone, G6PD, methylene blue 1–2 mg/kg (Alsaleh 2026)"],
["Farm worker blue and breathless after handling a nitrate/chlorate herbicide", "Methaemoglobinaemia (Merck) — oxygen, level, methylene blue if severe"],
["Known G6PD deficiency, level 35%", "Avoid methylene blue — ascorbic acid; transfusion/exchange if refractory"],
["No improvement after methylene blue", "Check for G6PD deficiency and ongoing exposure; transfusion/exchange/hyperbaric oxygen (Alsaleh 2026)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Tissue hypoxia, seizures, coma, death", "Merck; Alsaleh 2026"],

["Respiratory and circulatory failure", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Repeat the level after treatment. Review the need for the causative drug; if dapsone must continue, monitor closely. Teach the patient to recognise blue lips and breathlessness.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Chocolate-brown blood", src: "images/methb-chocolate-blood.jpg", mod: "Clinical photograph", ctx: "Methaemoglobinaemia", loc: "Blood in syringe and on gauze", find: "Dark brown blood in a syringe and a brown streak on white gauze", interp: "Chocolate-brown blood is a classic clue to methaemoglobinaemia", by: "Thomas M. Nappe, Anthony M. Pacelli, Kenneth Katz (Wikimedia Commons)", page: "https://commons.wikimedia.org/wiki/File:ChocolateBrownBlood.jpg", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cyanosis not improving with oxygen", [F.s("Stop cause; oxygen; co-oximetry"), F.a, F.d("Symptoms or level > 20–30%?"), F.a, F.b([["No", F.ok("Observe, repeat level")], ["Yes", F.d("G6PD deficient?")]]), F.a, F.b([["No", F.e("Methylene blue 1–2 mg/kg")], ["Yes", F.e("Ascorbic acid; transfusion if refractory")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Turning up oxygen and waiting", "Does not fix the cause", "Co-oximetry; stop drug"],
["Giving methylene blue in G6PD deficiency", "Contraindicated — ascorbic acid instead", "Screen G6PD (Alsaleh 2026)"],
["Forgetting dapsone", "Common cause", "Ask about all medicines"],
["Overdosing methylene blue", "Max 100 mg per dose", "Use weight-based helper"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which form of iron is present in methaemoglobin?", "Ferric (Fe³⁺) (Alsaleh 2026).")}
${qa("Intern/MO", "Methylene blue dose?", "1–2 mg/kg IV over 5–30 min, max 100 mg (Merck; Alsaleh 2026).")}
${qa("Specialist", "Alternative in G6PD deficiency?", "Ascorbic acid; transfusion/exchange or hyperbaric oxygen for refractory cases (Alsaleh 2026).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Specific poisons (table). <a href="https://www.merckmanuals.com/professional/injuries-poisoning/poisoning/specific-poisons" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Alsaleh H, Khan A, Javid S, et al. Dapsone-induced methemoglobinemia after accidental dose duplication: a case report. Clin Case Rep 2026. <a href="https://europepmc.org/article/PMC/PMC13784812" target="_blank" rel="noopener">PMC13784812</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; methylene blue not found in NEML text"],
["Merck, Alsaleh 2026", "<span class='pass'>Read directly</span>", ""],
["Methylene blue dose", "<span class='pass'>2 sources</span>", "Merck; Alsaleh 2026"],
["Ascorbic acid dose", "<span class='unv'>Not read</span>", "Not given"],
["Calculator", "<span class='pass'>Tested</span>", "methbplan"]], "qc")}` }
]
});
