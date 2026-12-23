/* Hairy cell leukaemia — NEW (batch N-176, 22 Dec 2026). Related: leukaemia-lymphoma, splenomegaly-approach, pancytopenia-aplastic, febrile-neutropenia, myelodysplastic-syndromes, splenectomy-asplenia, pneumocystis-pneumonia, waldenstrom-macroglobulinaemia, peripheral-blood-film. Sources (search summaries): FILO/French-speaking experts recommendations 2024 (PMC11201647); NCI PDQ Hairy Cell Leukemia Treatment (HP): BRAF V600E an HCL-defining feature (&gt; 90%); presentation splenomegaly, leukopenia (occasionally leukocytosis), pancytopenia, monocytopenia; diagnosis usually by flow cytometry, marrow biopsy for trials; options — cladribine ± rituximab (standard: cladribine 5 days ± 8 weekly rituximab), pentostatin, rituximab, BRAF inhibitors (vemurafenib/dabrafenib ± rituximab/trametinib; not FDA-approved for HCL), ibrutinib, moxetumomab historically; guidelines mostly expert opinion. Treatment indications (Hb &lt; 110, plt &lt; 100, ANC &lt; 1.0, symptomatic splenomegaly), HCL-variant (CD25−, BRAF wild-type), PCP/HSV prophylaxis after cladribine, irradiated blood products recalled, marked. Calculator: hclcheck. */
registerPage({
id: "hairy-cell-leukaemia",
title: "Hairy cell leukaemia",
subtitle: "Hairy cell leukaemia is an indolent B-cell leukaemia, mostly affecting middle-aged men. It presents with splenomegaly, pancytopenia with characteristic monocytopenia, and infections. The marrow often gives a \"dry tap\". Flow cytometry shows CD11c, CD25, CD103 and CD123, and the BRAF V600E mutation is present in more than 90% of cases. A single course of cladribine (often with rituximab) gives long remissions. BRAF inhibitors are used for relapse.",
age: "Adults 50–60 years, men 4:1", specs: ["onc","medicine"],
keywords: ["hairy cell leukaemia","hairy cell leukemia","HCL","BRAF V600E leukaemia","monocytopenia splenomegaly","dry tap marrow","cladribine","CD103 CD25 CD11c","tartrate-resistant acid phosphatase","HCL variant","splenic lymphoma pancytopenia"],
related: ["leukaemia-lymphoma","splenomegaly-approach","pancytopenia-aplastic","febrile-neutropenia","myelodysplastic-syndromes","splenectomy-asplenia","pneumocystis-pneumonia","waldenstrom-macroglobulinaemia","peripheral-blood-film"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Splenomegaly + pancytopenia + monocytopenia;${r(2)} BRAF V600E in &gt; 90%;${r(1,2)} cladribine ± rituximab gives durable remission.${r(2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Middle-aged men.</p></div>
<div><h4>Spleen</h4><p>Large.</p></div>
<div><h4>Blood</h4><p>Low monocytes.</p></div>
<div><h4>Marrow</h4><p>Dry tap.</p></div>
<div><h4>Marker</h4><p>BRAF V600E.</p></div>
<div><h4>Treat</h4><p>Cladribine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Pancytopenia with splenomegaly in Bhutan is more often hypersplenism (cirrhosis), visceral leishmaniasis, malaria or lymphoma; flow cytometry for HCL requires referral ${LB.loc()}. Treat infections promptly while awaiting diagnosis ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 2% of leukaemias; indolent, with near-normal life expectancy after modern treatment ${LB.exp()}.</p>
` },

{ id: "patho", title: "Clinical features", html: `
<p>Fatigue, left upper quadrant discomfort, splenomegaly (often massive), recurrent infections (including atypical mycobacteria), bruising; lymphadenopathy uncommon.${r(2)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>First-line rituximab addition and BRAF inhibitor timing vary; evidence is expert opinion.${r(1,2)}</p>
` },

{ id: "presentation", title: "Laboratory diagnosis", html: `
${tbl(["Test", "Typical finding"], [["FBC", "Pancytopenia, monocytopenia"],["Film", "Lymphoid cells with hairy cytoplasmic projections"],["Flow cytometry", "CD11c, CD25, CD103, CD123 positive; annexin A1 on histology"],["Marrow", "Dry tap; reticulin fibrosis, 'fried egg' cells"],["Molecular", "BRAF V600E (&gt; 90%)"]])}
<p>${r(2)}${LB.exp()}</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>HCL variant and splenic marginal zone lymphoma (CD25−, BRAF wild-type), aplastic anaemia, myelofibrosis, visceral leishmaniasis, hypersplenism.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, film, flow cytometry of blood; BRAF V600E.</li><li>Marrow trephine (baseline, response).</li><li>Ultrasound/CT spleen; hepatitis B/C, HIV before treatment.</li></ul>
` },

{ id: "staging", title: "HCL tool", html: `
<p>Enter counts and tick features: the tool suggests diagnosis and treatment need.</p>
<div class="calc" data-calc="hclcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Observe if asymptomatic with adequate counts ${LB.exp()}.</li><li>Treat if cytopenias (Hb &lt; 110 g/L, platelets &lt; 100, ANC &lt; 1.0), symptomatic spleen or recurrent infections.</li><li>Cladribine (5-day course) ± rituximab first-line.${r(2)}</li><li>Relapse: repeat purine analogue ± rituximab, BRAF inhibitor ± MEK inhibitor, ibrutinib.${r(2)}</li><li>Prophylaxis after cladribine: co-trimoxazole (PCP), aciclovir; irradiated blood products ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Cladribine, rituximab, vemurafenib (specialist, plain text); ${dr("cotrimoxazole")}; ${dr("aciclovir")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: rare; defer treatment or interferon/rituximab.</li><li>Active infection: control before purine analogue.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Man, massive spleen, pancytopenia, monocytes 0.02", "Flow cytometry + BRAF for HCL"],["Febrile after cladribine", "Febrile neutropenia protocol"],["CD25-negative, BRAF wild-type", "HCL variant — different treatment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Infections, splenic rupture/infarction, autoimmune phenomena, second cancers.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>FBC every 3 months initially; marrow at response; long-term for relapse.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Splenomegaly + pancytopenia", [F.s("Film, flow cytometry, exclude infection/cirrhosis"), F.a, F.d("CD11c/CD25/CD103 + BRAF V600E?"), F.b([["Yes", F.e("HCL — treat if cytopenias: cladribine ± rituximab")], ["No", F.e("Other lymphoma, myelofibrosis, hypersplenism")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling 'dry tap' as aplastic anaemia", "Wrong treatment", "Trephine + flow"],["Missing monocytopenia clue", "Delay", "Read differential"],["No prophylaxis after cladribine", "PCP, HSV", "Co-trimoxazole, aciclovir"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic blood clue?", "Monocytopenia.")}
${qa("Intern/MO", "Mutation?", "BRAF V600E.")}
${qa("Specialist", "First-line therapy?", "Cladribine ± rituximab.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">FILO recommendations for HCL and HCL-like disorders 2024 (PMC11201647) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11201647/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">NCI PDQ. Hairy cell leukemia treatment (HP) (via search summary). <a href="https://www.cancer.gov/types/leukemia/hp/hairy-cell-treatment-pdq" target="_blank" rel="noopener">NCI</a></li>
<li id="ref-3">BMJ Best Practice. Hairy cell leukaemia (via search summary). <a href="https://bestpractice.bmj.com/topics/en-gb/890" target="_blank" rel="noopener">BMJ BP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Presentation, BRAF, flow, cladribine, relapse options", "<span class='warn'>Search summary</span>", "NCI/FILO"],["Treatment thresholds, markers detail, prophylaxis", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hclcheck"]], "qc")}
` }
]
});
