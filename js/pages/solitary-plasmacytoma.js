/* Solitary plasmacytoma (bone and extramedullary) — NEW (batch N-331, 22 Dec 2026). Related: myeloma-adult, mgus, amyloidosis, cord-compression-adult, bone-tumours, hypercalcaemia, waldenstrom-macroglobulinaemia, nasal-obstruction, sciatica-radiculopathy, osteoporotic-vertebral-fracture. Sources (search summaries): Rare Cancer Network SP study (PubMed 16229966 — 258 pts; no dose-response > 30 Gy; bone localisation predicts MM); prognostic factors SBP (PMC1479355 — IMWG criteria; ≥ 10 cm, persistent paraprotein at 1 y); international multicentre analysis (PubMed 32183106 — > 40 Gy and modern RT improve local control); risk factors incl. marrow involvement, FLC (PMC7873072, PMC7139814). Sites, progression rates, surgery recalled, marked. Calculator: plasmacalc. */
registerPage({
id: "solitary-plasmacytoma",
title: "Solitary plasmacytoma (bone and extramedullary)",
subtitle: "A single mass of clonal plasma cells in bone or soft tissue without systemic myeloma (via search summary). IMWG criteria (via search summary): biopsy-proven solitary lesion; normal marrow (or < 10% clonal plasma cells, \"with minimal marrow involvement\"); normal skeletal imaging (MRI or PET); no CRAB features. Treatment (via search summary): Radiotherapy; doses above 40 Gy may improve local control; Bone plasmacytoma, size ≥ 5–10 cm and paraprotein persisting at 1 year predict progression to myeloma; Recalled: Bone type most often in the spine (back pain, cord compression); Extramedullary type mostly in the head and neck (nasopharynx, sinuses); Around half of bone plasmacytomas progress to myeloma within ~10 years; extramedullary less often; Surgery for instability or compression;",
age: "Adults (50s–60s); men", specs: ["onc","medicine"],
keywords: ["solitary plasmacytoma","solitary bone plasmacytoma","extramedullary plasmacytoma","IMWG plasmacytoma criteria","radiotherapy plasmacytoma","progression to myeloma","paraprotein persistence","spinal plasmacytoma cord compression","head neck plasmacytoma","whole body MRI PET myeloma","serum free light chains","clonal plasma cells marrow"],
related: ["myeloma-adult","mgus","amyloidosis","cord-compression-adult","bone-tumours","hypercalcaemia","waldenstrom-macroglobulinaemia","nasal-obstruction","sciatica-radiculopathy","osteoporotic-vertebral-fracture"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A single lytic bone lesion (often spinal) or a soft-tissue mass of the head and neck that is a clonal plasma cell tumour — with normal marrow, no CRAB features and no other lesions on MRI/PET — is a solitary plasmacytoma: treat with radiotherapy (about 40–50 Gy), stabilise or decompress the spine if needed, and monitor paraprotein and light chains lifelong for progression to myeloma.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Lesion</h4><p>Single.</p></div>
<div><h4>Marrow</h4><p>Normal.</p></div>
<div><h4>Imaging</h4><p>MRI/PET clean.</p></div>
<div><h4>Treat</h4><p>Radiotherapy.</p></div>
<div><h4>Risk</h4><p>Myeloma later.</p></div>
<div><h4>Follow</h4><p>Paraprotein.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, serum protein electrophoresis and MRI are at JDWNRH; free light chains and radiotherapy may require referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~5% of plasma cell neoplasms (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Localised clonal plasma cell proliferation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Optimal RT dose.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Bone pain, pathological fracture, cord compression; nasal obstruction/epistaxis (extramedullary).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Myeloma, metastasis, lymphoma, bone tumours.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Biopsy, SPEP/immunofixation, FLC, marrow, whole-body MRI or PET-CT, calcium, creatinine, FBC.</li></ul>
` },

{ id: "staging", title: "Plasmacytoma tool", html: `
<p>Enter details: the tool checks criteria and risk.</p>
<div class="calc" data-calc="plasmacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Radiotherapy; surgery if unstable.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Analgesia; ${dr("dexamethasone")} for cord compression; systemic therapy if myeloma develops.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Spinal: urgent MRI if neuro signs.</li><li>Minimal marrow involvement: higher progression risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["New leg weakness", "Cord compression pathway"],["Second lesion on PET", "This is myeloma"],["Paraprotein persists at 1 year", "Closer monitoring"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Progression to myeloma, local recurrence, fracture.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>SPEP/FLC every 3–6 months; imaging if symptoms.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Single plasma cell lesion", [F.s("Marrow, MRI/PET, CRAB check"), F.a, F.d("All negative?"), F.b([["Yes", F.e("Solitary plasmacytoma: RT")], ["No", F.e("Myeloma pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Skeletal survey only", "Missed lesions", "MRI/PET"],["No follow-up", "Missed myeloma", "Lifelong SPEP"],["Low RT dose", "Local failure", "Adequate dose"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Treatment?", "Radiotherapy.")}
${qa("Intern/MO", "Must exclude?", "Myeloma.")}
${qa("Specialist", "Progression predictor?", "Persistent paraprotein.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Solitary plasmacytoma outcomes (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/16229966/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">SBP prognostic factors (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC1479355/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Maximising RT benefit in SP (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/32183106/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, RT, risk", "<span class='warn'>Search summary</span>", "Cohorts"],["Sites, progression rates", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "plasmacalc"]], "qc")}
` }
]
});
