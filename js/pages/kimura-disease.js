/* Kimura disease — NEW (batch N-332, 22 Dec 2026). Related: neck-lump-adult, salivary-gland-disorders, eosinophilia-approach, hypereosinophilic-syndrome, igg4-related-disease, minimal-change-disease, hodgkin-lymphoma, tb-lymphadenitis, salivary-gland-tumours, non-hodgkin-lymphoma. Sources (search summaries): Kimura disease reviews (Head Neck Pathol 2025 PMC12185846 — young Asian males, painless subcutaneous masses, eosinophilia, high IgE; PMC7164345 — lymphadenopathy 67–100%, renal involvement 12% (21/175), 62% nephrotic, MCD/FSGS/IgAN; distinction from ALHE; PMC10786330 — literature review; PMC9816637 2022 — lack of evidence, steroids commonest, relapse on taper; EyeWiki). Biopsy exclusions, surgery/RT, steroid-sparing agents, urine monitoring recalled, marked. Calculator: kimuracalc. */
registerPage({
id: "kimura-disease",
title: "Kimura disease",
subtitle: "A chronic, benign inflammatory disorder, mainly in young Asian men (via search summary). Features (via search summary): Painless subcutaneous head and neck masses (periauricular, parotid) with regional lymphadenopathy; Peripheral eosinophilia and raised IgE; Renal involvement in ~12%, mostly nephrotic syndrome (minimal change, FSGS, IgA); Distinct from ALHE (Western middle-aged women, small dermal papules); Treatment (via search summary): limited evidence; systemic steroids are most used, and relapse on taper is common. Recalled: Excision biopsy to exclude lymphoma, IgG4-RD and parasitic infection; Surgery or radiotherapy for persistent masses; Steroid-sparing agents: ciclosporin, cetirizine/montelukast reported; Urine protein monitoring;",
age: "Young adults (20s–30s); Asian men", specs: ["ent","rheum","neph"],
keywords: ["Kimura disease","eosinophilic lymphogranuloma","painless subcutaneous mass head neck","periauricular parotid swelling","peripheral eosinophilia high IgE","nephrotic syndrome eosinophilia","Asian young men neck mass","angiolymphoid hyperplasia with eosinophilia","excision biopsy lymph node","corticosteroids relapse","ciclosporin Kimura","IgG4 related disease mimic"],
related: ["neck-lump-adult","salivary-gland-disorders","eosinophilia-approach","hypereosinophilic-syndrome","igg4-related-disease","minimal-change-disease","hodgkin-lymphoma","tb-lymphadenitis","salivary-gland-tumours","non-hodgkin-lymphoma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A young Asian man with slowly enlarging, painless swellings near the ear or parotid, neck lymph nodes, high eosinophils and IgE probably has Kimura disease: confirm by excision biopsy (excluding lymphoma, IgG4-related disease and parasites), check urine for protein (nephrotic syndrome in ~1 in 8), and treat symptomatic disease with steroids, surgery or radiotherapy, expecting relapses.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Young Asian men.</p></div>
<div><h4>Mass</h4><p>Periauricular.</p></div>
<div><h4>Blood</h4><p>Eos, IgE high.</p></div>
<div><h4>Kidney</h4><p>Nephrotic 12%.</p></div>
<div><h4>Confirm</h4><p>Excision biopsy.</p></div>
<div><h4>Treat</h4><p>Steroids.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, Kimura disease is relevant as an Asian-predominant condition; excision biopsy at JDWNRH; check stool for parasites before attributing eosinophilia ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Endemic in East and South-East Asia; rare elsewhere ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Th2-skewed immune response (IL-4, IL-5, IL-13) → eosinophils, IgE.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best first-line and relapse therapy.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Painless masses, itch, lymphadenopathy, oedema (nephrotic).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Lymphoma, IgG4-RD, ALHE, TB, parasitic infection, salivary tumour.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC with eosinophils, IgE, urine protein, creatinine, stool parasites, ultrasound/MRI, excision biopsy.</li></ul>
` },

{ id: "staging", title: "Kimura tool", html: `
<p>Enter details: the tool assesses likelihood.</p>
<div class="calc" data-calc="kimuracalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Observation if mild; steroids; local therapy.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("ciclosporin")}; ${dr("cetirizine")}; ${dr("montelukast")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Nephrotic: nephrology; steroids.</li><li>Cosmetic concern: surgery.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Painless parotid mass, eos 20%", "Excision biopsy"],["Oedema + proteinuria", "Nephrotic workup"],["Relapse on taper", "Steroid-sparing agent"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Nephrotic syndrome, relapse, cosmetic deformity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Eosinophils, IgE, urine protein every 3–6 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painless head-neck mass + eosinophilia", [F.s("Excision biopsy; urine protein"), F.a, F.d("Kimura confirmed?"), F.b([["Yes", F.e("Steroids/surgery; monitor kidney")], ["No", F.e("Other diagnosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["FNA only", "Lymphoma missed", "Excision"],["Ignoring urine", "Missed nephrotic", "Dip"],["Missing parasites", "Wrong cause", "Stool test"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical patient?", "Young Asian man.")}
${qa("Intern/MO", "Blood findings?", "Eosinophilia, high IgE.")}
${qa("Specialist", "Renal lesion?", "Nephrotic syndrome.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Kimura disease review 2025 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12185846/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Kimura disease review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7164345/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Kimura treatment review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9816637/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Features, renal, steroids", "<span class='warn'>Search summary</span>", "Reviews"],["Biopsy, other therapy", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "kimuracalc"]], "qc")}
` }
]
});
