/* Stiff skin syndrome — NEW (batch N-451, 22 Dec 2026). Related: morphoea, systemic-sclerosis, scoliosis, ichthyosis, genetic-counselling, acromicric-dysplasia, myhre-syndrome, geleophysic-dysplasia, skin-cancer, intellectual-disability-adult. Sources (search summaries): Loeys et al. 2010 (PubMed 20375004, PMC2953713 — fibrillin-1 mutations in the sole Arg-Gly-Asp domain mediating integrin binding; microfibrils initiating elastic fibre assembly and regulating transforming growth factor beta activation); Gerber et al., Nature 2013 (skin fibrosis in matching mouse models, prevented by integrin-modulating therapies and reversed by antagonism of transforming growth factor beta); PMC3992987 and PMC7404389 (beta-1 integrin-activating antibody normalising integrin expression, skin stiffness, distensibility and architecture; similar abnormalities in scleroderma biopsies); NIH rare diseases resource (ultrarare and untreatable; single case reports of improvement with oral mycophenolate mofetil, secukinumab and losartan). The clinical distinction from scleroderma with its specific negatives, the segmental distribution and overlying hypertrichosis, the mechanical consequences and the interventions that preserve function, the biopsy findings, and the honest counselling message recalled, marked. Calculator: ssscalc. */
registerPage({
id: "stiff-skin-syndrome",
title: "Stiff skin syndrome",
subtitle: "Studies and reference sources (via search summary): the original 2010 work tied the condition to mutations in the fibrillin-1 gene, the mutations sitting in the sole Arg-Gly-Asp sequence-encoding domain of fibrillin-1 that mediates integrin binding, fibrillin-1 microfibrils initiating elastic fibre assembly and binding to and regulating the activation of the profibrotic cytokine transforming growth factor beta; a 2013 paper found that mice with matching fibrillin-1 mutations develop skin fibrosis which was prevented by integrin-modulating therapies and reversed by antagonism of the profibrotic cytokine, and in a separate mouse study a beta-1 integrin-activating antibody normalised integrin expression, skin stiffness and distensibility and skin architecture in models of this condition; researchers also found similar abnormalities in scleroderma biopsies, which is why shared mechanisms are suspected, and while it remains unknown what triggers similar molecular events in scleroderma these findings suggest a number of potential treatment strategies; human treatment evidence is limited to case reports, one review describing the condition as ultrarare and untreatable and saying that single case reports suggest improvement with oral mycophenolate mofetil, secukinumab and losartan; anti-transforming growth factor beta and integrin-targeting approaches look promising in mice but none is established as an effective human treatment. Recalled: this is the condition that is misdiagnosed as scleroderma in a child and treated for years with immunosuppression that cannot work, and recognising the difference is the whole point — the skin is rock-hard and thickened in a segmental distribution, usually over the buttocks, thighs and shoulders, with a stony woody feel, overlying hypertrichosis and sometimes hyperpigmentation, but there is NO Raynaud phenomenon, no nailfold capillary abnormality, no autoantibodies, no sclerodactyly and no internal organ involvement, and the onset is in infancy or early childhood rather than later; the consequence of the stiffness is mechanical, with progressive joint contractures, limited chest expansion producing restrictive lung disease, and scoliosis, so physiotherapy from the start and annual lung function are the practical interventions that preserve function; the skin biopsy shows thickened collagen bundles with increased fibrillin-1 microfibrils and absence of inflammation, which is itself diagnostic when read by someone expecting the diagnosis; the honest message to families is that no treatment has been shown to work, that the reported responses to mycophenolate, secukinumab and losartan come from single cases, and that physiotherapy and respiratory surveillance are what actually preserve function.",
age: "Infants, children and adults", specs: ["derm","rheum","paeds"],
keywords: ["stiff skin syndrome","fbn1 integrin binding domain","congenital scleroderma","rock-hard segmental skin thickening","no raynaud or autoantibodies","joint contractures with restrictive lung disease","scleroderma mimic in a child","hypertrichosis over stiff skin"],
related: ["morphoea","systemic-sclerosis","scoliosis","ichthyosis","genetic-counselling","acromicric-dysplasia","myhre-syndrome","geleophysic-dysplasia","skin-cancer","intellectual-disability-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Rock-hard, woody skin over the buttocks, thighs and shoulders in a young child, with overlying hypertrichosis but NO Raynaud phenomenon, no autoantibodies and no internal organ involvement, is stiff skin syndrome, not scleroderma — years of immunosuppression cannot work here, while physiotherapy from the start and annual lung function are what preserve function.${r(1,2)}</p>
<div class="glance">
<div><h4>Skin</h4><p>Stony hard.</p></div>
<div><h4>Where</h4><p>Buttocks, thighs.</p></div>
<div><h4>Raynaud</h4><p>Absent.</p></div>
<div><h4>Antibodies</h4><p>Negative.</p></div>
<div><h4>Risk</h4><p>Contractures, chest.</p></div>
<div><h4>Do</h4><p>Physiotherapy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a child with hard skin over the thighs and buttocks who has no Raynaud phenomenon and negative autoantibodies should not be put on long-term ${dr("prednisolone")} for presumed scleroderma. Start physiotherapy at diagnosis, check lung function annually because chest expansion falls, and watch the spine. Be honest that no drug is proven ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Ultrarare FBN1 fibrotic disorder of childhood ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mutations in the integrin-binding Arg-Gly-Asp domain of fibrillin-1 disturb cell-matrix interaction and increase transforming growth factor beta activation, driving non-inflammatory fibrosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether any drug helps; human evidence is single case reports.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Stony, woody, segmental skin thickening from infancy or early childhood, usually over buttocks, thighs and shoulders, with overlying hypertrichosis and sometimes hyperpigmentation.</li><li>No Raynaud phenomenon, no nailfold capillary abnormality, no autoantibodies, no sclerodactyly, no internal organ involvement.</li><li>Progressive joint contractures, limited chest expansion with restrictive lung disease, scoliosis.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Systemic sclerosis", "Raynaud phenomenon, autoantibodies, organ involvement"],["Morphoea", "Inflammatory border, lilac ring, responds to treatment"],["Eosinophilic fasciitis", "Eosinophilia, groove sign, often follows exertion"],["Scleredema", "Neck and upper back; often diabetes-associated"],["Acromicric dysplasia", "Short stature with short hands; skin less stony"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Autoantibodies and nailfold capillaroscopy, expected to be NORMAL.</li><li>Skin biopsy showing thickened collagen bundles with increased fibrillin-1 microfibrils and absence of inflammation.</li><li>FBN1 sequencing; lung function tests and spine assessment.</li></ul>
` },

{ id: "staging", title: "Stiff skin syndrome tool", html: `
<p>Note the features present: the tool separates it from scleroderma and sets the functional plan.</p>
<div class="calc" data-calc="ssscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Physiotherapy from diagnosis to limit contractures — the intervention that actually preserves function.${r(1,2)}</li><li>Annual lung function for restrictive disease from limited chest expansion; spine surveillance.</li><li>Avoid prolonged immunosuppression given for presumed scleroderma.</li><li>Counsel honestly that no treatment is established; reported improvements with mycophenolate mofetil, secukinumab and losartan come from single cases.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Anti-transforming growth factor beta and integrin-targeting approaches work in mice but are not established human treatments.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: early physiotherapy has the most to offer.</li><li>Adolescents: restrictive lung disease and scoliosis become the main problems.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Years of immunosuppression already given", "Review the diagnosis; it cannot work here"],["Falling exercise tolerance", "Lung function for restrictive disease"],["Family asking about new drugs", "Explain that evidence is single case reports"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fixed contractures, restrictive lung disease and respiratory failure, scoliosis, functional dependence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-12-monthly joint, spine and respiratory review with annual lung function.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with hard thickened skin over the thighs and buttocks", [F.s("Autoantibodies and capillaroscopy; skin biopsy; FBN1 sequencing"), F.a, F.d("Autoantibodies negative with non-inflammatory fibrosis on biopsy?"), F.b([["Yes", F.e("Stiff skin syndrome: physiotherapy, respiratory and spine surveillance")], ["No", F.e("Systemic sclerosis, morphoea or eosinophilic fasciitis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as scleroderma", "Years of useless immunosuppression", "Check antibodies and capillaroscopy"],["Delaying physiotherapy", "Fixed contractures", "Start at diagnosis"],["No respiratory monitoring", "Restrictive disease found late", "Annual lung function"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "FBN1.")}
${qa("Intern/MO", "Which scleroderma features are absent?", "Raynaud phenomenon, autoantibodies and organ involvement.")}
${qa("Specialist", "What preserves function?", "Physiotherapy and respiratory surveillance, not drugs.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Mutations in fibrillin-1 cause congenital scleroderma: stiff skin syndrome (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/20375004/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Integrin-modulating therapy prevents fibrosis in mouse models of stiff skin syndrome (via search summary). <a href="https://www.nature.com/articles/nature12614" target="_blank" rel="noopener">Nature</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetic basis and domain, mouse prevention and reversal data, scleroderma biopsy overlap, single-case human reports", "<span class='warn'>Search summary</span>", "2010 and 2013 studies"],["Clinical distinction from scleroderma, distribution and hypertrichosis, mechanical consequences and interventions, biopsy findings, counselling message", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ssscalc"]], "qc")}
` }
]
});
