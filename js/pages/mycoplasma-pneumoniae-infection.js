/* Mycoplasma pneumoniae infection (atypical pneumonia) — NEW (batch N-363, 22 Dec 2026). Related: pneumonia-child, pneumonia-adult, legionnaires-disease, erythema-multiforme, sjs-child, gbs-adult, meningitis-child, asthma-child, chronic-cough-adult, bronchiolitis-obliterans. Sources (search summaries): Antibiotics 2021 10:192 (PMC7921960 — doxycycline more defervescence in MRMP, Korea; resistance 63.6–74.1% vs 10.8% Jeju); 2024 Chinese expert consensus (high macrolide resistance; sensitive to tetracyclines/quinolones; tetracycline side effects limit use in young children); PMC11422262; 2026 narrative review (resistance up to 96% 2020–2022; doxycycline shortens illness ≥ 8 years); Frontiers Pediatr 2023 fped.2023.1115009 (severe MRMP — corticosteroids in China); Hong Kong doxycycline study; PubMed 24751894 carriage/resistance. Epidemiology, presentation, extrapulmonary features, first-line recalled, marked. Calculator: mycocalc. */
registerPage({
id: "mycoplasma-pneumoniae-infection",
title: "Mycoplasma pneumoniae infection (atypical pneumonia)",
subtitle: "Macrolide resistance is very high in East Asia (up to 96% in 2020–2022 in China; 64–74% in Korea), lower elsewhere. Doxycycline works better against resistant strains, with faster defervescence; fluoroquinolones are an alternative. Severe resistant disease may need corticosteroids (Chinese practice). Via search summary. Recalled: Epidemics every 3–7 years, with a large resurgence in 2023–24; School-age children and young adults: insidious cough, headache, few chest signs, CXR worse than the examination; Extrapulmonary: mucositis (MIRM), erythema multiforme or SJS, haemolysis (cold agglutinins), encephalitis, GBS, myocarditis; Azithromycin first line in most regions;",
age: "School-age children, adolescents, young adults", specs: ["id","resp","paeds"],
keywords: ["Mycoplasma pneumoniae","atypical pneumonia","walking pneumonia","macrolide resistance","azithromycin children","doxycycline children","MIRM","mucositis","cold agglutinins","erythema multiforme","encephalitis mycoplasma","epidemic pneumonia"],
related: ["pneumonia-child","pneumonia-adult","legionnaires-disease","erythema-multiforme","sjs-child","gbs-adult","meningitis-child","asthma-child","chronic-cough-adult","bronchiolitis-obliterans"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A school-age child or young adult with a slowly worsening cough, fever and headache, few chest signs but a patchy chest X-ray, often with others ill at school or home, probably has Mycoplasma: treat with azithromycin, switch to doxycycline (age 8 and over, or short courses younger in severe cases) or a fluoroquinolone if fever persists after 72 hours because macrolide resistance is common in Asia, and watch for mouth and eye ulceration, rash, haemolysis or neurological symptoms.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>School age, young adults.</p></div>
<div><h4>Clue</h4><p>CXR &gt; exam.</p></div>
<div><h4>First</h4><p>Azithromycin.</p></div>
<div><h4>Fever 72 h</h4><p>Doxycycline.</p></div>
<div><h4>Asia</h4><p>High resistance.</p></div>
<div><h4>Extra</h4><p>Mucositis, haemolysis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, macrolide resistance data are not available but neighbouring China reports very high rates — consider doxycycline if a child over 8 does not respond to azithromycin within 3 days ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Up to 40% of childhood community pneumonia in epidemics (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>No cell wall (beta-lactams ineffective); adheres to ciliated epithelium; immune-mediated extrapulmonary disease.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Doxycycline age limits; steroids.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Cough, fever, headache, sore throat, wheeze; bullous myringitis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Viral pneumonia, pneumococcus, Chlamydophila, TB, pertussis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>PCR on throat/NP swab; CXR; FBC, LDH; cold agglutinins if haemolysis.</li></ul>
` },

{ id: "staging", title: "Mycoplasma tool", html: `
<p>Enter details: the tool gives antibiotic choice.</p>
<div class="calc" data-calc="mycocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Macrolide; switch if resistant; treat complications.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("azithromycin")} 10 mg/kg day 1 then 5 mg/kg days 2–5; ${dr("doxycycline")} 2 mg/kg twice daily (max 100 mg); ${dr("levofloxacin")} in adults.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Sickle cell disease: acute chest syndrome risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fever 4 days on azithromycin", "Switch to doxycycline"],["Severe oral and eye ulcers", "MIRM — supportive, ophthalmology"],["Encephalitis after cough", "MRI, LP, ID/neurology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Effusion, necrotising pneumonia, MIRM, SJS, haemolysis, encephalitis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review 48–72 h.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected Mycoplasma", [F.s("Azithromycin"), F.a, F.d("Afebrile by 72 h?"), F.b([["Yes", F.e("Complete course")], ["No", F.e("Doxycycline or FQ; reassess")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Amoxicillin only", "No cell wall — ineffective", "Macrolide"],["Ignoring resistance", "Prolonged illness", "Switch at 72 h"],["Missing extrapulmonary", "Morbidity", "Examine skin, mucosa"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why beta-lactams fail?", "No cell wall.")}
${qa("Intern/MO", "Fever after 72 h azithro?", "Doxycycline.")}
${qa("Specialist", "Haemolysis mechanism?", "Cold agglutinins (IgM anti-I).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Doxycycline for MRMP in children (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7921960/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Mycoplasma review 2024 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11422262/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Frontiers Pediatrics 2023 MRMP (via search summary). <a href="https://www.frontiersin.org/journals/pediatrics/articles/10.3389/fped.2023.1115009/pdf" target="_blank" rel="noopener">Frontiers</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Resistance, doxycycline", "<span class='warn'>Search summary</span>", "Reviews"],["Extrapulmonary, dosing", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "mycocalc"]], "qc")}
` }
]
});
