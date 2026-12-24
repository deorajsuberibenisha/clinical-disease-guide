/* POEMS syndrome — NEW (batch N-334, 22 Dec 2026). Related: cidp, mgus, myeloma-adult, castleman-disease, neuropathy-adult, solitary-plasmacytoma, amyloidosis, thrombocytosis-approach, hypopituitarism, clubbing-signs. Sources (search summaries): POEMS reviews (JAMA Oncol 2021 PubMed 34081097; J Clin Med 2022 PubMed 36498588 — mandatory polyneuropathy + monoclonal PCD; major sclerotic lesions, Castleman; VEGF diagnostic and monitoring; delay 12–16 months; RT effective for localised bone; ASCT definitive if eligible; lenalidomide-dex for ineligible; bevacizumab disappointing; no consensus guideline, retrospective evidence); J Neurol 2018 (s00415-018-9110-6); HemaSphere 2022 (PMC9624442); Ginsberg clinical update UCL. Minor criteria list and lambda predominance recalled, marked. Calculator: poemscalc. */
registerPage({
id: "poems-syndrome",
title: "POEMS syndrome",
subtitle: "A paraneoplastic syndrome of a plasma cell disorder (via search summary). Dispenzieri criteria (via search summary): Mandatory: polyneuropathy (typically demyelinating, subacute, painful) and a monoclonal plasma cell disorder (almost always lambda); Major: sclerotic or mixed bone lesions, Castleman disease, raised VEGF; Minor: organomegaly, extravascular volume overload, endocrinopathy, skin changes, papilloedema, thrombocytosis or polycythaemia; Course and treatment (via search summary): Diagnosis is often delayed 12–16 months, frequently misdiagnosed as CIDP; VEGF tracks activity; Radiotherapy for localised bone lesions; Autologous stem cell transplant for disseminated disease in eligible patients; lenalidomide-dexamethasone otherwise; Bevacizumab disappointing;",
age: "Adults (50s)", specs: ["onc","neuro","medicine"],
keywords: ["POEMS syndrome","polyneuropathy monoclonal lambda","VEGF elevated neuropathy","sclerotic bone lesion myeloma variant","CIDP mimic treatment refractory","Castleman disease neuropathy","endocrinopathy skin changes organomegaly","papilloedema thrombocytosis","Dispenzieri criteria","lenalidomide dexamethasone","autologous transplant POEMS","radiotherapy bone lesion"],
related: ["cidp","mgus","myeloma-adult","castleman-disease","neuropathy-adult","solitary-plasmacytoma","amyloidosis","thrombocytosis-approach","hypopituitarism","clubbing-signs"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A progressive, painful demyelinating neuropathy labelled CIDP that does not respond to IVIG or steroids — especially with a lambda paraprotein, sclerotic bone lesions, oedema, skin darkening, organomegaly, endocrine problems or thrombocytosis — suggests POEMS syndrome: measure VEGF, image bones (CT/PET), and treat the plasma cell clone with radiotherapy for localised lesions or autologous transplant/lenalidomide for disseminated disease.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Must</h4><p>Neuropathy + clone.</p></div>
<div><h4>Clone</h4><p>Lambda.</p></div>
<div><h4>Marker</h4><p>VEGF.</p></div>
<div><h4>Bone</h4><p>Sclerotic.</p></div>
<div><h4>Local</h4><p>Radiotherapy.</p></div>
<div><h4>Spread</h4><p>ASCT/lenalidomide.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, serum protein electrophoresis is at JDWNRH; immunofixation, VEGF and transplant need referral — think of POEMS in 'CIDP' not responding ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; ~0.3 per 100 000 (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Plasma cell clone drives VEGF and cytokines → vascular permeability, neuropathy.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Optimal therapy sequence.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Distal weakness, sensory loss, oedema, ascites, hyperpigmentation, haemangiomas, gynaecomastia, papilloedema.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>CIDP, AL amyloidosis, myeloma, Castleman, diabetes neuropathy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>SPEP + immunofixation, FLC, VEGF, CT/PET bones, NCS, endocrine panel, FBC, marrow.</li></ul>
` },

{ id: "staging", title: "POEMS tool", html: `
<p>Enter details: the tool checks criteria.</p>
<div class="calc" data-calc="poemscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Clone-directed therapy.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Lenalidomide, melphalan (specialist); ${dr("dexamethasone")}; ${dr("enoxaparin")} thromboprophylaxis with lenalidomide.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Severe neuropathy: rehabilitation, early treatment.</li><li>Thrombosis risk: prophylaxis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["CIDP not responding to IVIG", "Immunofixation, VEGF"],["Single sclerotic lesion", "Radiotherapy"],["Multiple lesions, fit", "ASCT"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Disability, thrombosis, capillary leak, pulmonary hypertension.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>VEGF, neurology scores, PET.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Neuropathy + lambda paraprotein", [F.s("VEGF, bone imaging"), F.a, F.d("POEMS criteria met?"), F.b([["Yes", F.e("RT (local) or ASCT/lenalidomide")], ["No", F.e("Other diagnosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelled CIDP for years", "Disability", "Immunofixation"],["SPEP only", "Small clone missed", "Immunofixation"],["Ignoring sclerotic lesion", "Missed target", "CT/PET"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Mandatory criteria?", "Neuropathy + monoclonal PCD.")}
${qa("Intern/MO", "Key blood marker?", "VEGF.")}
${qa("Specialist", "Usual light chain?", "Lambda.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">POEMS review 2021 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/34081097/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">POEMS treatment advances (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/36498588/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">POEMS framework (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9624442/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, treatment", "<span class='warn'>Search summary</span>", "Reviews"],["Minor criteria", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "poemscalc"]], "qc")}
` }
]
});
