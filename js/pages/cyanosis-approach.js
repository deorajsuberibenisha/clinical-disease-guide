/* Cyanosis: approach — NEW (batch N-246, 22 Dec 2026). Related: hypoxaemia-approach, methaemoglobinaemia, clubbing-signs, achd-adult, raynaud-phenomenon, g6pd-deficiency, copd-adult, shock-adult, acute-limb-ischaemia, erythrocytosis-approach. Sources: no search run for this topic this batch — content recalled from standard clinical examination texts (Macleod/Talley: central vs peripheral cyanosis, Hb threshold), toxicology references on methaemoglobinaemia (methylene blue 1–2 mg/kg, G6PD contraindication), ESC 2020 ACHD guideline (Eisenmenger), marked. Calculator: cyanocalc. */
registerPage({
id: "cyanosis-approach",
title: "Cyanosis: approach",
subtitle: "Cyanosis is a bluish discolouration from deoxygenated haemoglobin over about 50 g/L in capillaries. It is harder to see with anaemia and in darker skin; easier with polycythaemia. Central cyanosis (tongue, lips, mucosa): arterial desaturation. Lung disease (pneumonia, COPD, PE, ARDS); Hypoventilation; Right-to-left shunt: cyanotic congenital heart disease, Eisenmenger, pulmonary AVM (does not correct with 100% oxygen); High altitude; Abnormal haemoglobin: methaemoglobinaemia (chocolate-brown blood, SpO₂ about 85% not correcting with oxygen, normal PaO₂ with a \"saturation gap\": dapsone, nitrates, local anaesthetics (benzocaine, prilocaine), primaquine, G6PD), sulfhaemoglobinaemia; Peripheral cyanosis (fingers, toes, with warm central areas normal): reduced peripheral flow. Cold exposure, Raynaud phenomenon; Low cardiac output, shock; Arterial or venous obstruction; Acrocyanosis; Central cyanosis also causes peripheral cyanosis. Assess: ABCDE, SpO₂ and ABG (with co-oximetry), CXR, ECG and echo, a hyperoxia test (shunt), clubbing (chronic: congenital heart disease, ILD, bronchiectasis), polycythaemia. Management: oxygen and treat the cause. Methaemoglobinaemia over 20–30% or symptomatic: methylene blue 1–2 mg/kg IV. Contraindicated in G6PD deficiency: use ascorbic acid or exchange transfusion. Stop the oxidising drug; Peripheral cyanosis: warm the patient and restore perfusion. An acutely ischaemic limb needs emergency vascular referral;",
age: "Adults", specs: ["medicine","emerg","cardio"],
keywords: ["cyanosis","central vs peripheral cyanosis","deoxygenated haemoglobin 50 g/L","methaemoglobinaemia methylene blue","saturation gap","dapsone methaemoglobin","right-to-left shunt hyperoxia test","Eisenmenger","pulmonary AVM","Raynaud cyanosis","acrocyanosis","clubbing cyanosis"],
related: ["hypoxaemia-approach","methaemoglobinaemia","clubbing-signs","achd-adult","raynaud-phenomenon","g6pd-deficiency","copd-adult","shock-adult","acute-limb-ischaemia","erythrocytosis-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Central cyanosis (tongue) = arterial desaturation — lungs, shunt, or abnormal haemoglobin; peripheral only (cold fingers, pink tongue) = poor perfusion; cyanosis with SpO₂ ~85% that won't improve with oxygen and normal PaO₂ = methaemoglobinaemia (methylene blue unless G6PD deficient); no improvement on 100% O₂ also suggests shunt.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Tongue blue</h4><p>Central.</p></div>
<div><h4>Fingers only</h4><p>Peripheral.</p></div>
<div><h4>No O₂ response</h4><p>Shunt/MetHb.</p></div>
<div><h4>Saturation gap</h4><p>MetHb.</p></div>
<div><h4>G6PD</h4><p>No methylene blue.</p></div>
<div><h4>Clubbing</h4><p>Chronic.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Dapsone (leprosy, dermatology) and primaquine (malaria) cause methaemoglobinaemia and haemolysis — check G6PD where possible; co-oximetry is available on blood gas analysers at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Late, insensitive sign — but important ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Visible when deoxygenated Hb ≥ ~50 g/L; MetHb ≥ 15 g/L also visible.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>MetHb threshold for methylene blue (20 vs 30%).${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Distribution, breathlessness, clubbing, cold periphery, drug history.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Lung disease, shunt, MetHb, low output, Raynaud, argyria (pseudo-cyanosis).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>SpO₂, ABG with co-oximetry, CXR.</li><li>Echo, bubble study, FBC.</li></ul>
` },

{ id: "staging", title: "Cyanosis tool", html: `
<p>Tick features: the tool classifies and suggests causes.</p>
<div class="calc" data-calc="cyanocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Oxygen and cause-directed treatment.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>methylene blue (if available); ascorbic acid; ${dr("furosemide")} for oedema.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: congenital heart disease.</li><li>Anaemia: cyanosis may be absent despite hypoxia.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Blue after topical benzocaine, SpO₂ 85%", "MetHb — co-oximetry, methylene blue"],["Adult, clubbing, cyanosis, loud P2", "Eisenmenger — specialist"],["Cold blue fingers, warm pink tongue", "Peripheral — warm, check perfusion"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypoxic injury, polycythaemia, paradoxical embolism.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Per cause.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cyanosis", [F.s("Tongue/lips blue?"), F.a, F.d("Central?"), F.b([["Yes", F.e("ABG + co-oximetry; lungs/shunt/MetHb")], ["No", F.e("Peripheral: perfusion, cold, Raynaud")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Trusting SpO₂ in MetHb", "Wrong treatment", "Co-oximetry"],["Methylene blue in G6PD", "Haemolysis", "Check G6PD"],["Missing cyanosis in anaemia", "Undetected hypoxia", "Measure SpO₂"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Central cyanosis site?", "Tongue.")}
${qa("Intern/MO", "MetHb antidote?", "Methylene blue.")}
${qa("Specialist", "Hyperoxia test failure?", "Right-to-left shunt.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Clinical examination texts — cyanosis (recalled, not searched). <a href="https://www.ncbi.nlm.nih.gov/books/NBK482247/" target="_blank" rel="noopener">StatPearls</a></li>
<li id="ref-2">Methemoglobinemia review (recalled). <a href="https://www.ncbi.nlm.nih.gov/books/NBK537317/" target="_blank" rel="noopener">StatPearls</a></li>
<li id="ref-3">ESC 2020 ACHD guideline (recalled). <a href="https://www.escardio.org/Guidelines/Clinical-Practice-Guidelines/Grown-Up-Congenital-Heart-Disease-Management-of" target="_blank" rel="noopener">ESC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Classification, MetHb treatment", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "cyanocalc"]], "qc")}
` }
]
});
