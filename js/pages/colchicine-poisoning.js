/* Colchicine poisoning — NEW (batch N-281, 22 Dec 2026). Related: poisoning-adult, gout-adult, pericarditis-adult, cppd-pseudogout, aki-adult, ards-adult, neutropenia-approach, rhabdomyolysis, drug-interactions, suicide-self-harm. Sources (search summaries): Finkelstein Y, et al. Colchicine poisoning: the dark side of an ancient drug (Clin Toxicol 2010; PMID 20586571): three overlapping phases, GI phase 10–24 h (may be absent), death from multiorgan failure and sepsis; fatal acute ingestion &gt; 0.5–0.8 mg/kg, no clear-cut separation of toxic/lethal doses; no established antidote, Fab not available; decontamination with charcoal, lavage for very large recent (&lt; 60 min) ingestion; haemodialysis not used to enhance elimination; case reports PMC8629332, PMC9417090 (atypical presentations, plasmapheresis). Phase timing details, interactions, G-CSF, ECMO and Gloriosa recalled, marked. Calculator: colchcalc. */
registerPage({
id: "colchicine-poisoning",
title: "Colchicine poisoning",
subtitle: "A highly lethal poisoning: colchicine has a narrow therapeutic index and blocks microtubule assembly, halting cell division in all tissues. Used for gout, familial Mediterranean fever, pericarditis and cardiovascular prevention. Also found in plants: autumn crocus and glory lily (Gloriosa superba, ingested in South Asia). Toxic dose (imprecise): over 0.5 mg/kg is serious toxicity, and about 0.8 mg/kg is usually fatal. However, there is no clear separation between non-toxic, toxic and lethal doses, and deaths are reported after lower doses. Chronic toxicity with therapeutic doses occurs with drug interactions (clarithromycin, erythromycin, ciclosporin, verapamil, diltiazem, azole antifungals, HIV protease inhibitors: CYP3A4 or P-glycoprotein inhibition) and kidney or liver impairment. Phases: <ol> Gastrointestinal phase (from about 2–24 hours): profuse vomiting, diarrhoea, abdominal pain, dehydration, leucocytosis. May be absent; Multi-organ failure (24 hours to about 7 days): cardiogenic shock and arrhythmias, ARDS, acute kidney injury, liver injury, rhabdomyolysis, DIC, metabolic (lactic) acidosis, electrolyte disturbance, bone marrow suppression (pancytopenia peaking at 4–7 days), sepsis, seizures and coma. Death usually from cardiovascular collapse or sepsis; Recovery (after about 7 days): rebound leucocytosis and alopecia (2–3 weeks), myopathy or neuropathy;</ol> Management (no established antidote; colchicine-specific Fab not commercially available): Any intentional or large ingestion: admit, with early critical care and poison centre involvement, even if well initially; Activated charcoal if within about 1 hour (consider later and repeat doses); gastric lavage only for very large, very recent ingestions with a protected airway; Supportive care: IV fluids, vasopressors or inotropes, ventilation, correction of electrolytes, G-CSF for neutropenia, broad-spectrum antibiotics for febrile neutropenia, blood products for DIC, renal replacement therapy for kidney failure. Haemodialysis does not remove colchicine (large volume of distribution, protein binding); ECMO in refractory shock in selected centres; Chronic toxicity: stop colchicine and interacting drugs; supportive care;",
age: "Adults and children", specs: ["emerg","picu","medicine"],
keywords: ["colchicine poisoning","colchicine overdose","colchicine toxic dose 0.5 mg/kg fatal 0.8 mg/kg","gloriosa superba glory lily poisoning","autumn crocus","multiorgan failure colchicine","bone marrow suppression colchicine","colchicine drug interaction clarithromycin","no antidote colchicine","G-CSF colchicine","three phases colchicine toxicity","alopecia after colchicine"],
related: ["poisoning-adult","gout-adult","pericarditis-adult","cppd-pseudogout","aki-adult","ards-adult","neutropenia-approach","rhabdomyolysis","drug-interactions","suicide-self-harm"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Colchicine overdose (&gt; 0.5 mg/kg serious, ~0.8 mg/kg often fatal; no safe threshold) progresses from vomiting and diarrhoea to multi-organ failure with shock, marrow suppression and sepsis over days — admit every significant ingestion to a critical care setting even if well, give activated charcoal early, provide aggressive supportive care (pressors, ventilation, G-CSF, antibiotics, RRT), and remember there is no antidote and dialysis does not remove it.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Serious</h4><p>&gt; 0.5 mg/kg.</p></div>
<div><h4>Fatal</h4><p>~0.8 mg/kg.</p></div>
<div><h4>Phase 1</h4><p>GI.</p></div>
<div><h4>Phase 2</h4><p>MOF, marrow.</p></div>
<div><h4>Antidote</h4><p>None.</p></div>
<div><h4>Admit</h4><p>ICU early.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, colchicine is used for gout — overdose or interaction (e.g. with clarithromycin) can be fatal; refer any significant ingestion urgently to JDWNRH ICU, give activated charcoal early, and counsel patients to keep tablets safe ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Deceptively benign early, often fatal later ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Tubulin binding → mitotic arrest, multi-organ cell death.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Dose thresholds; role of plasmapheresis/ECMO.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>GI symptoms, then shock, organ failure, pancytopenia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Gastroenteritis, sepsis, other cytotoxic poisoning, arsenic.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, U&amp;E, LFT, CK, lactate, coagulation, troponin, ABG, ECG; serial.</li></ul>
` },

{ id: "staging", title: "Colchicine toxicity calculator", html: `
<p>Enter dose and weight: the tool estimates risk.</p>
<div class="calc" data-calc="colchcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Decontaminate, critical care, organ support.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("activated_charcoal")}; G-CSF (filgrastim); antibiotics per febrile neutropenia protocol.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: small doses dangerous.</li><li>CKD/interacting drugs: chronic toxicity.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["30 tablets 0.5 mg, 60 kg, 2 h ago, well", "0.25 mg/kg — admit, charcoal, serial bloods"],["Gout patient on clarithromycin with diarrhoea, weakness", "Chronic toxicity — stop drugs, supportive"],["Day 3 shock and pancytopenia", "ICU, pressors, G-CSF, antibiotics"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cardiogenic shock, ARDS, AKI, sepsis, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neuromuscular recovery, alopecia; psychiatric care.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Colchicine ingestion", [F.s("Dose mg/kg, time"), F.a, F.d("Significant or intentional?"), F.b([["Yes", F.e("Charcoal, ICU, serial bloods, organ support")], ["No", F.e("Observe, bloods, poison centre advice")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Discharging well patient early", "Late MOF", "Admit"],["Dialysis to remove drug", "Ineffective", "Use for AKI only"],["Missing interaction toxicity", "Death", "Check drug list"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Mechanism?", "Microtubule (tubulin) inhibition.")}
${qa("Intern/MO", "Usually fatal dose?", "About 0.8 mg/kg.")}
${qa("Specialist", "Is haemodialysis effective for elimination?", "No.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Finkelstein Y, et al. Colchicine poisoning: the dark side of an ancient drug (2010) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/20586571/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Severe colchicine intoxication: case report and review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8629332/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Colchicine toxicity review (PMC9417090) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9417090/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Dose thresholds, phases, no antidote, dialysis", "<span class='warn'>Search summary</span>", "Finkelstein 2010"],["Interactions, G-CSF, timing", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "colchcalc"]], "qc")}
` }
]
});
