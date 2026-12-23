/* Hydrocarbon (kerosene, petrol) poisoning — NEW (batch N-281, 22 Dec 2026). Related: poisoning-child, poisoning-adult, aspiration-pneumonia, ards-adult, pneumonia-child, caustic-ingestion, adolescent-health, volatile-substance-misuse, bronchiolitis-child, hypoxaemia-approach. Sources: no search run for this topic this batch — content recalled from WHO/IPCS hydrocarbon poisoning guidance, Tormoehlen LM, et al. Hydrocarbon toxicity: a review (Clin Toxicol 2014), RCH Melbourne hydrocarbon ingestion guideline, South African paraffin poisoning literature (Balme KH, et al.), marked. Calculator: hydrocarboncalc. */
registerPage({
id: "hydrocarbon-poisoning",
title: "Hydrocarbon (kerosene, petrol) poisoning",
subtitle: "Ingestion or inhalation of hydrocarbons: kerosene (paraffin), petrol, diesel, lamp oil, turpentine, lighter fluid, solvents and some furniture polishes. A leading cause of childhood poisoning in low- and middle-income countries, where kerosene is stored in drink bottles. Also occurs with siphoning fuel and deliberate inhalation (solvent abuse, \"huffing\"). Main danger is aspiration pneumonitis: low-viscosity, low-surface-tension hydrocarbons spread easily into the lungs during swallowing or vomiting, causing chemical pneumonitis, surfactant destruction and ARDS. Very little is absorbed from the gut for most. Inhaled solvents (toluene, butane) cause CNS depression and \"sudden sniffing death\" from catecholamine-induced arrhythmia. Features: coughing, choking or gagging at ingestion (suggests aspiration); tachypnoea, wheeze, grunting, hypoxia; fever (chemical, does not mean infection); vomiting; CNS effects (drowsiness, seizures); a kerosene smell on the breath. Chest X-ray changes (basal infiltrates) may lag 6 hours behind symptoms. Management (recalled): Do NOT induce vomiting or perform gastric lavage; activated charcoal is not useful (and increases vomiting and aspiration); Remove contaminated clothing and wash skin (skin burns, dermatitis); Oxygen for hypoxia, bronchodilators for wheeze; CPAP or ventilation for severe respiratory failure; Asymptomatic child: observe 6 hours with a repeat examination and oxygen saturation; consider chest X-ray at 6 hours. Discharge if well with normal saturation and chest findings, with advice to return; Symptomatic: admit, chest X-ray, oxygen, supportive care; no routine antibiotics or steroids (antibiotics only if secondary bacterial pneumonia is suspected after 48 hours); avoid adrenaline (sensitised myocardium) where possible; Complications: pneumatocoeles, pneumothorax, ARDS; rarely hepatic or renal injury (halogenated hydrocarbons such as carbon tetrachloride); Prevention: store kerosene in labelled, child-resistant containers, never in drink bottles, and out of reach;",
age: "Mainly children aged 1–5; also adults and adolescents (solvent misuse)", specs: ["emerg","paeds","resp"],
keywords: ["hydrocarbon poisoning","kerosene poisoning children","paraffin ingestion","petrol siphoning aspiration","chemical pneumonitis hydrocarbon","do not induce vomiting kerosene","no activated charcoal hydrocarbon","observe 6 hours chest x-ray kerosene","solvent abuse sudden sniffing death","turpentine lamp oil ingestion","kerosene storage drink bottle prevention","pneumatocele hydrocarbon"],
related: ["poisoning-child","poisoning-adult","aspiration-pneumonia","ards-adult","pneumonia-child","caustic-ingestion","adolescent-health","volatile-substance-misuse","bronchiolitis-child","hypoxaemia-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Kerosene/petrol ingestion is dangerous because of aspiration pneumonitis — never induce vomiting, lavage or give charcoal; decontaminate skin, give oxygen and supportive care, observe asymptomatic children for 6 hours (saturation, repeat examination, consider CXR) before discharge, admit any child with cough, tachypnoea or hypoxia, avoid routine antibiotics and steroids, and prevent by safe storage (never in drink bottles).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Risk</h4><p>Aspiration.</p></div>
<div><h4>Never</h4><p>Emesis, charcoal.</p></div>
<div><h4>Observe</h4><p>6 h.</p></div>
<div><h4>Admit</h4><p>If symptomatic.</p></div>
<div><h4>No</h4><p>Routine antibiotics.</p></div>
<div><h4>Prevent</h4><p>Safe storage.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Kerosene is used for lamps and stoves in rural Bhutan and is often stored in soft-drink bottles — teach families safe storage; children who swallow kerosene should be observed at a health centre for 6 hours and referred if coughing, breathing fast or with low oxygen ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common preventable childhood poisoning ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Low viscosity → aspiration → surfactant loss, pneumonitis, ARDS.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Observation time; CXR timing.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Cough, choking, tachypnoea, fever, drowsiness.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Bacterial pneumonia, foreign body aspiration, other poisoning.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>SpO2, CXR (at presentation if symptomatic, or 6 h), ABG if severe.</li></ul>
` },

{ id: "staging", title: "Hydrocarbon ingestion tool", html: `
<p>Enter findings: the tool suggests observation or admission.</p>
<div class="calc" data-calc="hydrocarboncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive; no emesis/charcoal; observe.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Oxygen; ${dr("salbutamol")} for bronchospasm.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescent solvent misuse: arrhythmia risk, substance use support.</li><li>Infants: higher aspiration risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["2-year-old drank kerosene, coughed, now well", "Observe 6 h, SpO2, consider CXR"],["Tachypnoea, SpO2 89%", "Admit, oxygen, CXR"],["Teenager collapses while sniffing glue", "Resuscitate, avoid adrenaline if possible"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>ARDS, pneumatocoele, pneumothorax, secondary infection.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Prevention counselling.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hydrocarbon ingestion", [F.s("No emesis/charcoal; SpO2, exam"), F.a, F.d("Symptomatic?"), F.b([["Yes", F.e("Admit, oxygen, CXR")], ["No", F.e("Observe 6 h, discharge if well")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Inducing vomiting", "Aspiration", "Never"],["Routine antibiotics for fever", "Resistance", "Chemical fever"],["Early discharge", "Delayed pneumonitis", "6 h observation"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main toxicity?", "Aspiration pneumonitis.")}
${qa("Intern/MO", "Charcoal?", "Not indicated.")}
${qa("Specialist", "Observation period if asymptomatic?", "About 6 hours.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Tormoehlen LM, et al. Hydrocarbon toxicity: a review (Clin Toxicol 2014) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/24830473/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">RCH Melbourne. Hydrocarbon ingestion guideline (recalled). <a href="https://www.rch.org.au/clinicalguide/" target="_blank" rel="noopener">RCH</a></li>
<li id="ref-3">WHO. Guidelines for poison control (recalled). <a href="https://www.who.int/publications/i/item/9241544872" target="_blank" rel="noopener">WHO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Pathophysiology, management, observation", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "hydrocarboncalc"]], "qc")}
` }
]
});
