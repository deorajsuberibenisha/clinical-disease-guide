/* Raised creatine kinase (hyperCKemia): approach — NEW (batch N-231, 22 Dec 2026). Related: rhabdomyolysis, myositis-adult, statin-intolerance, thyroid-adult, potassium-adult, duchenne-muscular-dystrophy, muscle-weakness-approach, neuroleptic-malignant-syndrome, malignant-hyperthermia, neuromuscular-child. Sources (search summaries): Approach to asymptomatic creatine kinase elevation (Cleveland Clinic J Med 2016;83:37; PubMed 26760521; PMC4871266; MDedge): repeat CK after 7 days without exercise; further work-up if &gt; 1.5× ULN for sex and race; normal repeat = idiopathic hyperCKemia; persistent → neuromuscular causes; CK strongly affected by race, sex, activity; exercise elevations greater in untrained; EFNS guideline (PubMed 20402744): hyperCKemia &gt; 1.5× ULN; biopsy if CK ≥ 3× ULN, myopathic EMG or age &lt; 25 (Italian cohort PMC9298868); Continuum review Approach to the patient with hyperCKemia (PubMed 27922494): ~25% diagnostic yield; higher CK and younger age predict yield; many do not develop significant disease. Cause lists, statin specifics, rhabdomyolysis thresholds, anaesthesia advice recalled, marked. Calculator: ckcalc. */
registerPage({
id: "raised-ck-approach",
title: "Raised creatine kinase (hyperCKemia): approach",
subtitle: "Creatine kinase (CK) is released from damaged skeletal muscle (also cardiac and brain). Reference ranges vary strongly with sex, ethnicity (higher in people of African ancestry) and muscle mass. HyperCKemia is CK above 1.5× the upper limit of normal (EFNS). Common benign causes: Exercise (especially unaccustomed or eccentric; peaks 24–96 hours), IM injections, falls or trauma, seizures, surgery; Drugs: statins (myalgia with normal CK is commonest; myopathy CK over 10× ULN), fibrates, antipsychotics, zidovudine, colchicine; Alcohol; Hypothyroidism (common and treatable), hypokalaemia, hypophosphataemia; Serious causes: Rhabdomyolysis (CK over 5× ULN, often over 10,000, with myoglobinuria and AKI risk); Inflammatory myopathy (polymyositis, dermatomyositis, necrotising autoimmune myopathy including anti-HMGCR after statins); Muscular dystrophies (Duchenne, Becker, carriers), metabolic myopathies (McArdle, CPT2), neuroleptic malignant syndrome, malignant hyperthermia, myocarditis; Approach to asymptomatic raised CK (Cleveland Clinic J Med 2016): history (exercise, drugs, family history, alcohol, weakness, cramps, dark urine) and examination (proximal weakness, rash, muscle hypertrophy). Repeat CK after 7 days without strenuous exercise. Check TSH, potassium, phosphate, renal function, urinalysis (myoglobin). If persistently above 1.5× ULN: EMG, myositis antibodies, MRI muscle, genetic testing. Biopsy if CK ≥ 3× ULN, myopathic EMG or age under 25 (EFNS). A comprehensive work-up finds a diagnosis in about 25%. Many idiopathic cases remain stable; advise caution with statins and anaesthesia (consider MH risk).",
age: "Adults (children noted)", specs: ["medicine","neuro","rheum"],
keywords: ["raised creatine kinase","hyperCKemia","high CK approach","asymptomatic CK elevation","statin myopathy CK","rhabdomyolysis CK","exercise CK","hypothyroid myopathy","inflammatory myopathy","EFNS hyperCKemia","anti-HMGCR","muscular dystrophy carrier"],
related: ["rhabdomyolysis","myositis-adult","statin-intolerance","thyroid-adult","potassium-adult","duchenne-muscular-dystrophy","muscle-weakness-approach","neuroleptic-malignant-syndrome","malignant-hyperthermia","neuromuscular-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Interpret CK against sex/ethnicity-specific ranges; most mild rises follow exercise, injections or statins; repeat after 7 days' rest; check TSH and potassium; persistent &gt; 1.5× ULN needs neuromuscular work-up; &gt; 5–10× with symptoms means rhabdomyolysis or myopathy.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Define</h4><p>&gt; 1.5× ULN.</p></div>
<div><h4>Repeat</h4><p>After 7 days' rest.</p></div>
<div><h4>Check</h4><p>TSH, K, PO₄.</p></div>
<div><h4>Statin</h4><p>&gt; 10× ULN stop.</p></div>
<div><h4>Rhabdo</h4><p>&gt; 5× ULN + urine.</p></div>
<div><h4>Biopsy</h4><p>≥ 3× ULN.</p></div>
</div>
${box("bt", "Bhutan note", `<p>CK testing is available at JDWNRH and regional hospitals; EMG, myositis antibodies and muscle biopsy need referral — exclude exercise, injections, hypothyroidism and statins first ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Distinguish benign from neuromuscular causes ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Sarcolemmal damage releases CK; half-life ~1.5 days.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Thresholds for investigation (1.5× vs 3× ULN).${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Weakness, myalgia, cramps, dark urine, rash.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Macro-CK, cardiac sources (CK-MB/troponin).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Repeat CK, TSH, K, PO₄, creatinine, urinalysis.</li><li>EMG, myositis antibodies, MRI, genetics, biopsy.</li></ul>
` },

{ id: "staging", title: "CK tool", html: `
<p>Enter CK and ULN, tick features: the tool grades and advises.</p>
<div class="calc" data-calc="ckcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Remove triggers, repeat.${r(1)}</li><li>Neuromuscular work-up if persistent.${r(3)}</li><li>Rhabdomyolysis protocol if severe.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Review ${dr("atorvastatin")} and other statins; treat hypothyroidism.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: very high CK — Duchenne.</li><li>Women: dystrophinopathy carriers.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["CK 800 after gym, well", "Repeat after 7 days' rest"],["CK 12,000, dark urine", "Rhabdomyolysis — IV fluids"],["On statin, CK 15× ULN, weakness", "Stop statin; anti-HMGCR if persists"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>AKI, compartment syndrome, progressive myopathy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Idiopathic: periodic review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Raised CK, no symptoms", [F.s("History, exam, TSH, K"), F.a, F.s("Repeat after 7 days' rest"), F.a, F.d("&gt; 1.5× ULN?"), F.b([["Yes", F.e("EMG, antibodies, refer")], ["No", F.e("Idiopathic/benign")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking about exercise", "Unneeded tests", "History"],["Missing hypothyroidism", "Treatable cause", "TSH"],["Ignoring ethnicity ranges", "Over-investigation", "Adjusted ULN"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Hypothyroidism raises CK?", "Yes.")}
${qa("Intern/MO", "Repeat CK after?", "7 days without exercise.")}
${qa("Specialist", "Biopsy criteria (EFNS)?", "CK ≥ 3× ULN, myopathic EMG, or age &lt; 25.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Approach to asymptomatic creatine kinase elevation (CCJM 2016) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4871266" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">EFNS guideline on hyperCKemia (via search summary). <a href="https://www.pubmed.gov/20402744/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Approach to the patient with hyperCKemia (Continuum) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/27922494/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Repeat at 7 days, 1.5× and 3× thresholds, yield", "<span class='warn'>Search summary</span>", "CCJM/EFNS"],["Cause lists, statin, rhabdomyolysis", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ckcalc"]], "qc")}
` }
]
});
