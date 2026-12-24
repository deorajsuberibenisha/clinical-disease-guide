/* Kikuchi–Fujimoto disease (histiocytic necrotising lymphadenitis) — NEW (batch N-301, 22 Dec 2026). Related: lymphnode-adult, tb-lymphadenitis, sle-adult, non-hodgkin-lymphoma, hodgkin-lymphoma, fever-unknown-origin, infectious-mononucleosis, haemophagocytic-lymphohistiocytosis, cat-scratch-disease, neck-lump-adult. Sources (search summaries): Mahajan VK et al. KFD comprehensive review (World J Clin Cases 2023, PMC10294163 — histopathology-only diagnosis; early biopsy; SLE before/after/concurrent; positive serology casts doubt; steroids/HCQ/antimicrobials empirical); Bosch X, Guilabert A (Am J Clin Pathol 2004, PubMed 15272543 — lymphoma mimic; haematoxylin bodies in SLE); StatPearls NBK430830 (excisional biopsy; self-limiting months; recurrence 3–4%; supportive, steroids severe/recurrent). Demographics, lab features, HLH, TB caution recalled, marked. Calculator: kfdcalc. */
registerPage({
id: "kikuchi-fujimoto-disease",
title: "Kikuchi–Fujimoto disease (histiocytic necrotising lymphadenitis)",
subtitle: "A benign, self-limiting cause of tender cervical lymphadenopathy with fever, mainly in young adults (women more than men; more common in Asian populations, recalled). Clinical: tender posterior cervical nodes (usually unilateral, under 3 cm), fever, night sweats, fatigue and rash. Leucopenia, raised ESR or CRP and LDH are common (recalled). Diagnosis (via search summary): Histopathology only: excisional node biopsy is the investigation of choice; FNA is often inadequate; Paracortical necrosis with karyorrhexis, histiocytes (CD68 and MPO positive) and no neutrophils; Can mimic lymphoma, TB lymphadenitis and lupus lymphadenitis (haematoxylin bodies favour SLE); SLE association (via search summary): SLE can precede, follow or coexist with KFD. Positive autoimmune serology casts doubt on an isolated diagnosis, so check ANA at diagnosis and follow up, especially with skin lesions. Management (via search summary): mostly supportive; resolves over weeks to months; recurrence about 3–4%. NSAIDs and antipyretics; Corticosteroids for severe or prolonged disease (extranodal involvement, HLH); Hydroxychloroquine for recurrent disease (empirical); Exclude TB before steroids in endemic settings (recalled); Complications: HLH, aseptic meningitis (recalled);",
age: "Young adults (under 40)", specs: ["medicine","id"],
keywords: ["Kikuchi-Fujimoto disease","histiocytic necrotising lymphadenitis","tender cervical lymphadenopathy fever young woman","excisional lymph node biopsy","lymphoma mimic necrosis","SLE association lymphadenitis","leucopenia raised LDH lymph node","self-limiting lymphadenitis","haematoxylin bodies lupus","TB lymphadenitis differential","corticosteroids hydroxychloroquine recurrence","HLH complication Kikuchi"],
related: ["lymphnode-adult","tb-lymphadenitis","sle-adult","non-hodgkin-lymphoma","hodgkin-lymphoma","fever-unknown-origin","infectious-mononucleosis","haemophagocytic-lymphohistiocytosis","cat-scratch-disease","neck-lump-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A young woman with fever and tender unilateral posterior cervical lymph nodes, leucopenia and raised LDH may have Kikuchi–Fujimoto disease — confirm by excisional node biopsy (it mimics lymphoma and TB), check ANA because of the SLE link, and treat supportively with NSAIDs (steroids for severe or prolonged disease, hydroxychloroquine for relapses); it usually resolves within months.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Nodes</h4><p>Tender cervical.</p></div>
<div><h4>Who</h4><p>Young women.</p></div>
<div><h4>Diagnosis</h4><p>Excision biopsy.</p></div>
<div><h4>Mimic</h4><p>Lymphoma, TB.</p></div>
<div><h4>Link</h4><p>SLE.</p></div>
<div><h4>Course</h4><p>Self-limiting.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, TB lymphadenitis is far commoner — send biopsy tissue for histology AND GeneXpert/culture; once TB and lymphoma are excluded, KFD can be managed with NSAIDs locally ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare but important benign mimic ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Possibly viral trigger with T-cell/histiocyte-mediated apoptosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Need for steroids; HCQ role.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Tender nodes, fever, rash, arthralgia, hepatosplenomegaly occasionally.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Lymphoma, TB, SLE, EBV, toxoplasmosis, cat-scratch disease.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, ESR, LDH, ANA, dsDNA, EBV, HIV, TB tests, excision biopsy.</li></ul>
` },

{ id: "staging", title: "Kikuchi assessment tool", html: `
<p>Tick findings: the tool suggests work-up.</p>
<div class="calc" data-calc="kfdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive; steroids if severe; HCQ for relapse.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ibuprofen")}; ${dr("paracetamol")}; ${dr("prednisolone")}; ${dr("hydroxychloroquine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: similar, benign.</li><li>Pregnancy: supportive.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["FNA 'suspicious for lymphoma'", "Excision biopsy"],["ANA positive after KFD", "Follow for SLE"],["Fever persisting > 2 weeks, cytopenias", "Check for HLH; steroids"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>HLH, aseptic meningitis, recurrence, SLE evolution.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Clinical review; ANA follow-up for several years.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever + tender cervical nodes", [F.s("FBC, ANA, EBV, TB tests"), F.a, F.d("Persistent > 4 weeks/atypical?"), F.b([["Yes", F.e("Excision biopsy")], ["No", F.e("Observe, treat infection")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as lymphoma", "Unneeded chemo", "Expert pathology"],["Empirical TB treatment without tissue", "Wrong diagnosis", "Biopsy"],["No ANA follow-up", "Missed SLE", "Monitor"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical patient?", "Young woman.")}
${qa("Intern/MO", "Diagnostic test?", "Excisional node biopsy.")}
${qa("Specialist", "Associated autoimmune disease?", "SLE.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Mahajan VK et al. KFD review (WJCC 2023) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10294163/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Bosch X, Guilabert A. Enigmatic KFD (Am J Clin Pathol 2004) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/15272543/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">StatPearls. Kikuchi disease (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK430830/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, SLE, course", "<span class='warn'>Search summary</span>", "Reviews"],["Labs, HLH, TB caution", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "kfdcalc"]], "qc")}
` }
]
});
