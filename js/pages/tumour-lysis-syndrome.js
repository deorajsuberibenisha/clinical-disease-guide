/* Tumour lysis syndrome — NEW (batch N-285, 22 Dec 2026). Related: oncology-emergencies, leukaemia-lymphoma, non-hodgkin-lymphoma, aki-adult, potassium-adult, calcium-adult, febrile-neutropenia, asymptomatic-hyperuricaemia, g6pd-deficiency, aki-child. Sources (search summaries): Cairo MS, Bishop M. Br J Haematol 2004 definitions (tables in PMC8523474, PMC7048108: uric acid ≥ 8 mg/dL or 25% rise, K ≥ 6 or 25% rise, phosphate ≥ 4.5 mg/dL adults / 6.5 mg/dL children or 25% rise, calcium ≤ 7 mg/dL or 25% fall; 2 or more within 3 days before to 7 days after therapy); NHS Scotland acute oncology TLS policy (phosphate 1.45 mmol/L, calcium 1.75 mmol/L; clinical TLS = lab TLS + creatinine ≥ 1.5 ULN, arrhythmia/sudden death or seizure; allopurinol and rasburicase main agents; lab TLS → treatment-dose rasburicase, admit, manage as high risk). Risk tiers, hydration targets, G6PD, alkalinisation and RRT indications recalled (Coiffier 2008 guidelines; BSH 2015), marked. Calculator: tlscalc. */
registerPage({
id: "tumour-lysis-syndrome",
title: "Tumour lysis syndrome",
subtitle: "An oncological emergency. Rapid tumour cell breakdown, usually within 12–72 hours of starting therapy (sometimes spontaneous), releases potassium, phosphate and nucleic acids (which become uric acid). The result is hyperkalaemia, hyperphosphataemia, secondary hypocalcaemia and hyperuricaemia, causing AKI (urate and calcium phosphate crystal nephropathy), arrhythmias, seizures and death. High-risk settings (recalled): Burkitt lymphoma and leukaemia, acute lymphoblastic leukaemia, AML with WBC over 100 × 10⁹/L, bulky high-grade lymphoma, high LDH (over 2 × ULN), pre-existing renal impairment, dehydration, high uric acid at baseline, highly effective therapy (venetoclax in CLL, CAR-T). Cairo–Bishop definitions (search summary): Laboratory TLS: 2 or more of the following within 3 days before to 7 days after starting therapy. Uric acid 476 µmol/L (8 mg/dL) or more, or a 25% rise. Potassium 6 mmol/L or more, or a 25% rise. Phosphate 1.45 mmol/L or more in adults (2.1 mmol/L in children), or a 25% rise. Calcium 1.75 mmol/L or less, or a 25% fall; Clinical TLS: laboratory TLS plus one of creatinine 1.5 × ULN or more, cardiac arrhythmia or sudden death, or seizure; Prevention (by risk, recalled): Low risk: hydration and monitoring, with or without allopurinol; Intermediate risk: IV hydration (about 3 L/m²/day, urine output 80–100 mL/m²/h or more) plus allopurinol started 1–2 days before therapy; rasburicase if uric acid is high; High risk: aggressive hydration plus rasburicase (a recombinant urate oxidase; contraindicated in G6PD deficiency because it causes haemolysis and methaemoglobinaemia; check G6PD first where possible; samples for uric acid must be kept on ice). Monitor electrolytes every 6–8 hours; involve the ICU and nephrology early; Urine alkalinisation is no longer recommended (it promotes calcium phosphate precipitation); Treatment of established TLS: cardiac monitoring; hyperkalaemia protocol (calcium gluconate for ECG changes, insulin–glucose, salbutamol, potassium binders); phosphate binders and restriction; treat hypocalcaemia only if symptomatic (tetany, arrhythmia), because calcium can worsen calcium phosphate precipitation; rasburicase; fluids with loop diuretic if overloaded; early renal replacement therapy for refractory hyperkalaemia, rising phosphate, oliguria or fluid overload.",
age: "All ages (children with ALL/Burkitt highest risk)", specs: ["onc","emerg","neph","paeds"],
keywords: ["tumour lysis syndrome","TLS Cairo-Bishop criteria","laboratory and clinical TLS","hyperuricaemia hyperkalaemia hyperphosphataemia hypocalcaemia","rasburicase G6PD deficiency","allopurinol prophylaxis chemotherapy","Burkitt lymphoma ALL TLS risk","venetoclax TLS","aggressive hydration urine output","urine alkalinisation not recommended","renal replacement therapy TLS","oncological emergency AKI"],
related: ["oncology-emergencies","leukaemia-lymphoma","non-hodgkin-lymphoma","aki-adult","potassium-adult","calcium-adult","febrile-neutropenia","asymptomatic-hyperuricaemia","g6pd-deficiency","aki-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Expect TLS within 12–72 h of treating bulky, chemosensitive cancers (Burkitt, ALL, high-WBC AML, venetoclax): prevent by risk with IV hydration plus allopurinol or, for high risk, rasburicase (check G6PD); diagnose laboratory TLS by ≥ 2 of urate, K, phosphate up or calcium down (or 25% change), clinical TLS when AKI, arrhythmia or seizure follow; treat hyperkalaemia urgently, avoid calcium unless symptomatic, no urine alkalinisation, early dialysis when refractory.${r(1,2,3)}</p>
<div class="glance">
<div><h4>When</h4><p>12–72 h.</p></div>
<div><h4>Lab</h4><p>≥ 2 of 4.</p></div>
<div><h4>Clinical</h4><p>AKI, arrhythmia, seizure.</p></div>
<div><h4>High risk</h4><p>Rasburicase.</p></div>
<div><h4>Check</h4><p>G6PD.</p></div>
<div><h4>Refractory</h4><p>Dialysis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Haematology-oncology chemotherapy in Bhutan is concentrated at JDWNRH — before induction for leukaemia or lymphoma ensure hydration, allopurinol, 6–8-hourly electrolytes and access to dialysis; rasburicase may need special procurement or referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Preventable metabolic emergency ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cell lysis → K, phosphate, purines → uric acid; calcium phosphate and urate crystals in tubules.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Threshold values and 25% change criterion; risk models.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Nausea, lethargy, oliguria, cramps, tetany, arrhythmia, seizures.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>AKI from contrast/nephrotoxins, sepsis, obstruction, hypercalcaemia of malignancy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>U&amp;E, urate, phosphate, calcium, LDH, ECG, urine output; every 6–8 h if high risk.</li></ul>
` },

{ id: "staging", title: "TLS criteria calculator", html: `
<p>Enter baseline and current values: the tool applies Cairo–Bishop.</p>
<div class="calc" data-calc="tlscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Hydration, urate lowering, electrolyte correction, RRT.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("allopurinol")}; rasburicase; ${dr("calcium_gluconate")}; ${dr("insulin_glucose")}; ${dr("sevelamer")}; ${dr("furosemide")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: higher phosphate threshold; Burkitt/ALL.</li><li>G6PD deficiency: avoid rasburicase.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Burkitt lymphoma before chemo", "High risk — hydration, rasburicase, 6-hourly labs"],["K 6.8 with peaked T waves", "Calcium gluconate, insulin–glucose, dialysis if refractory"],["Asymptomatic Ca 1.6", "Do not give calcium"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>AKI, arrhythmia, death, delayed chemotherapy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Until counts and labs stable.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Starting cytotoxic therapy", [F.s("Assess TLS risk"), F.a, F.d("High risk?"), F.b([["Yes", F.e("Hydration + rasburicase, 6–8-h labs, ICU/renal")], ["No", F.e("Hydration ± allopurinol, daily labs")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Bicarbonate alkalinisation", "Calcium phosphate precipitation", "Avoid"],["Rasburicase in G6PD deficiency", "Haemolysis", "Check G6PD"],["Urate sample at room temperature", "False low (rasburicase)", "Ice"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Four electrolyte changes?", "High K, phosphate, urate; low calcium.")}
${qa("Intern/MO", "Clinical TLS?", "Lab TLS + AKI, arrhythmia or seizure.")}
${qa("Specialist", "Rasburicase contraindication?", "G6PD deficiency.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Cairo–Bishop definitions (table, PMC8523474) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8523474/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">NHS Scotland. TLS prevention and treatment (via search summary). <a href="https://rightdecisions.scot.nhs.uk/acute-oncology-guidelines/oncological-emergencies/tumour-lysis-syndrome-prevention-and-treatment" target="_blank" rel="noopener">NHS Scotland</a></li>
<li id="ref-3">Coiffier B, et al. TLS guidelines (J Clin Oncol 2008) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/18509186/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definitions, agents", "<span class='warn'>Search summary</span>", "Cairo–Bishop, NHS Scotland"],["Risk tiers, hydration, alkalinisation", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tlscalc"]], "qc")}
` }
]
});
