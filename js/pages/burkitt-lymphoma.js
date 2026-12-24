/* Burkitt lymphoma — NEW (batch N-331, 22 Dec 2026). Related: non-hodgkin-lymphoma, acute-lymphoblastic-leukaemia, tumour-lysis-syndrome, hiv-adult, hiv-child, abdominal-mass-adult, jaw-tumours-cysts, febrile-neutropenia, infectious-mononucleosis, aki-adult. Sources (search summaries): Burkitt lymphoma reviews (PMC7429355, PMC5207020, PubMed 36522349 — endemic/sporadic/immunodeficiency; sporadic extranodal GI/marrow/CNS; EBV ~20% in sporadic; MYC-Ig translocation; ID3/TCF3 mutations); HIV-associated BL review (Weill Cornell — 20% HIV+, 57× risk; high-intensity regimens; DA-EPOCH-R for older/HIV+ needs CNS augmentation; most cured, R/R usually fatal); PMC3415038, PMC10937252. Presentation, TLS, rasburicase, intrathecal prophylaxis recalled, marked. Calculator: burkittcalc. */
registerPage({
id: "burkitt-lymphoma",
title: "Burkitt lymphoma",
subtitle: "A very fast-growing B-cell lymphoma with MYC translocation (t(8;14)) (via search summary). Variants (via search summary): Endemic: African children, EBV in most; Sporadic: abdomen/GI, marrow, CNS; EBV in ~20%; Immunodeficiency-related: HIV gives 57× risk; ~20% of cases; Treatment (via search summary): High-intensity chemotherapy cures most patients; DA-EPOCH-R suits older or HIV+ patients but needs CNS augmentation; Relapse is usually fatal; Recalled: Presentation: rapidly enlarging abdominal mass, intussusception, jaw mass (endemic); Very high tumour lysis risk: hydration, rasburicase; CNS prophylaxis (intrathecal); Treat as an oncological emergency;",
age: "Children (endemic/sporadic) and adults (HIV, older)", specs: ["onc","paeds","medicine"],
keywords: ["Burkitt lymphoma","MYC translocation t(8;14)","starry sky appearance","endemic Burkitt jaw","sporadic Burkitt abdominal mass","HIV associated Burkitt","tumour lysis syndrome rasburicase","DA-EPOCH-R","CODOX-M IVAC","CNS prophylaxis intrathecal","Ki-67 near 100%","intussusception lymphoma child"],
related: ["non-hodgkin-lymphoma","acute-lymphoblastic-leukaemia","tumour-lysis-syndrome","hiv-adult","hiv-child","abdominal-mass-adult","jaw-tumours-cysts","febrile-neutropenia","infectious-mononucleosis","aki-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A rapidly growing abdominal or jaw mass in a child, or in an adult with HIV, with a biopsy showing near-100% proliferation and MYC rearrangement is Burkitt lymphoma — an oncological emergency: start aggressive hydration and rasburicase/allopurinol for tumour lysis, stage CNS and marrow, and give high-intensity chemotherapy with rituximab and CNS prophylaxis; most patients are cured.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Gene</h4><p>MYC t(8;14).</p></div>
<div><h4>Growth</h4><p>Days.</p></div>
<div><h4>Endemic</h4><p>Jaw, EBV.</p></div>
<div><h4>Sporadic</h4><p>Abdomen.</p></div>
<div><h4>Danger</h4><p>Tumour lysis.</p></div>
<div><h4>Outcome</h4><p>Curable.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a child with a fast-growing abdominal or jaw mass needs urgent referral to JDWNRH paediatrics; start IV fluids and allopurinol, check potassium, urate and creatinine before transfer ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Commonest childhood NHL; 1–2% of adult lymphomas (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>MYC overexpression drives proliferation; EBV cofactor (endemic).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Regimen choice for adults.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Abdominal mass, pain, intussusception, ascites, jaw/orbit mass, CNS signs.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>DLBCL, B-ALL, neuroblastoma, Wilms, TB abdomen.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Biopsy (MYC FISH), U&E, urate, LDH, CT/PET, marrow, CSF, HIV.</li></ul>
` },

{ id: "staging", title: "Burkitt tool", html: `
<p>Enter details: the tool estimates tumour lysis risk.</p>
<div class="calc" data-calc="burkittcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Emergency TLS prevention; intensive chemo.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("allopurinol")}; rasburicase (if available); ${dr("cyclophosphamide")}, ${dr("methotrexate")} (specialist protocols).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>HIV: ART alongside chemo.</li><li>Resource-limited: cyclophosphamide-based protocols curable in many.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Bulky abdomen, urate high, K 6", "TLS: fluids, rasburicase, renal team"],["CNS involvement", "Intensified CNS therapy"],["Intussusception in older child", "Look for lymphoma"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>TLS, AKI, perforation, infection, relapse.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Oncology; relapses usually within 1 year.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Rapid abdominal/jaw mass", [F.s("Urgent biopsy; TLS bloods"), F.a, F.d("Burkitt confirmed?"), F.b([["Yes", F.e("TLS prophylaxis + intensive chemo")], ["No", F.e("Other diagnosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Delay for workup", "Rapid growth", "Emergency"],["No TLS prevention", "AKI, death", "Fluids, rasburicase"],["No HIV test", "Missed driver", "Test"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Translocation?", "t(8;14) MYC.")}
${qa("Intern/MO", "Key early complication?", "Tumour lysis.")}
${qa("Specialist", "Endemic site?", "Jaw.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Burkitt lymphoma review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7429355/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Burkitt lymphoma (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/36522349/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Burkitt review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5207020/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Variants, treatment", "<span class='warn'>Search summary</span>", "Reviews"],["TLS, CNS prophylaxis", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "burkittcalc"]], "qc")}
` }
]
});
