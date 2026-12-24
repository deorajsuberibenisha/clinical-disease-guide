/* Gastric antral vascular ectasia (GAVE, "watermelon stomach") — NEW (batch N-311, 22 Dec 2026). Related: small-bowel-bleeding, ugib-adult, cirrhosis-adult, systemic-sclerosis, anaemia-adult, iron-studies-interpretation, ckd-adult, transfusion-adult, iron-deficiency-without-anaemia, scleroderma-ctd. Sources (search summaries): GAVE reviews (PMC8216786, PMC4924441 — APC most common, multiple sessions; RFA emerging); EBL vs thermal therapy meta-analysis 2021 (PubMed 34053215 — lower transfusion, no difference in adverse events, limited data); RCT EBL vs APC in 88 cirrhotics; Egyptian RCT 2022; chronic blood loss and IDA. Associations, PHG distinction, beta-blocker/TIPS, antrectomy recalled, marked. Calculator: gavecalc. */
registerPage({
id: "gastric-antral-vascular-ectasia",
title: "Gastric antral vascular ectasia (GAVE, \"watermelon stomach\")",
subtitle: "Ectatic mucosal capillaries in the gastric antrum, seen as red stripes radiating from the pylorus (watermelon) or diffuse spots (honeycomb), causing chronic occult blood loss and iron deficiency (via search summary) and occasionally overt bleeding. Associations (recalled): cirrhosis, systemic sclerosis, CKD, autoimmune disease, bone marrow transplant. It is distinct from portal hypertensive gastropathy, which is fundal/body mosaic and treated with beta-blockers (beta-blockers do not help GAVE). Diagnosis is endoscopic, with biopsy in doubt (recalled). Treatment (via search summary): APC is the most common endoscopic therapy but needs multiple sessions; Endoscopic band ligation: lower transfusion needs in a meta-analysis with similar adverse events (limited data); Radiofrequency ablation is emerging; Recalled: iron replacement, transfusion as needed, antrectomy for refractory cases; liver transplant may resolve cirrhosis-related GAVE; TIPS does not help;",
age: "Older adults (women > men, recalled)", specs: ["gi"],
keywords: ["gastric antral vascular ectasia","GAVE watermelon stomach","iron deficiency anaemia cirrhosis","systemic sclerosis GI bleeding","argon plasma coagulation antrum","endoscopic band ligation GAVE","portal hypertensive gastropathy differential","honeycomb stomach","chronic occult GI blood loss","transfusion-dependent anaemia","radiofrequency ablation GAVE","antrectomy refractory"],
related: ["small-bowel-bleeding","ugib-adult","cirrhosis-adult","systemic-sclerosis","anaemia-adult","iron-studies-interpretation","ckd-adult","transfusion-adult","iron-deficiency-without-anaemia","scleroderma-ctd"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Iron deficiency anaemia in a patient with cirrhosis, systemic sclerosis or CKD — with red stripes in the antrum at endoscopy — suggests GAVE: distinguish it from portal hypertensive gastropathy (beta-blockers and TIPS do not help GAVE), treat endoscopically (APC or band ligation, repeated), replace iron, and consider antrectomy only for refractory bleeding.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Look</h4><p>Watermelon stripes.</p></div>
<div><h4>Presents</h4><p>Iron deficiency.</p></div>
<div><h4>Links</h4><p>Cirrhosis, SSc, CKD.</p></div>
<div><h4>Not</h4><p>PHG.</p></div>
<div><h4>Rx</h4><p>APC/EBL.</p></div>
<div><h4>Iron</h4><p>Replace.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, APC is available at JDWNRH endoscopy; IV iron and transfusion are mainstays where endoscopic therapy is limited ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~4% of non-variceal upper GI bleeding (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mucosal capillary ectasia with fibrin thrombi and fibromuscular hyperplasia.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>APC vs EBL as first line.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fatigue, pallor, melaena (occasionally), transfusion dependence.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Portal hypertensive gastropathy, gastritis, angioectasia elsewhere.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, ferritin, endoscopy ± biopsy, liver and autoimmune screen.</li></ul>
` },

{ id: "staging", title: "GAVE tool", html: `
<p>Enter details: the tool suggests treatment.</p>
<div class="calc" data-calc="gavecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Endoscopic therapy + iron.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("iron_sucrose")} IV iron.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Systemic sclerosis: early in diffuse disease.</li><li>Cirrhosis: transplant may cure.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Cirrhotic on propranolol still bleeding", "Is it GAVE? Endoscopic therapy"],["Transfusion every 2 weeks despite APC", "EBL/RFA; surgical opinion"],["SSc with Hb 70", "Endoscopy for GAVE"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Transfusion dependence, post-APC ulcers.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hb monthly; repeat endoscopic sessions.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("IDA + antral red stripes", [F.s("GAVE vs PHG"), F.a, F.d("GAVE?"), F.b([["Yes", F.e("APC/EBL + iron")], ["No", F.e("PHG: beta-blocker")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as PHG", "Ongoing bleeding", "Antral pattern = GAVE"],["One APC session only", "Recurrence", "Repeat"],["Forgetting iron", "Anaemia", "IV iron"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Nickname?", "Watermelon stomach.")}
${qa("Intern/MO", "Associations?", "Cirrhosis, systemic sclerosis, CKD.")}
${qa("Specialist", "Do beta-blockers help?", "No.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GAVE review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8216786/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">EBL vs thermal therapy meta-analysis (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/34053215" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">APC in GAVE review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4924441/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Endoscopic therapy", "<span class='warn'>Search summary</span>", "Reviews/MA"],["Associations, PHG", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "gavecalc"]], "qc")}
` }
]
});
