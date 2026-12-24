/* Cutaneous small-vessel vasculitis (leukocytoclastic vasculitis, adult IgA vasculitis) — NEW (batch N-332, 22 Dec 2026). Related: vasculitis-adult, hsp-child, anca-associated-vasculitis, cryoglobulinaemic-vasculitis, iga-nephropathy, drug-eruptions, polyarteritis-nodosa, sle-adult, urticarial-vasculitis, thrombocytopenia-approach. Sources (search summaries): Practical approach to CSVV (PubMed 24756249 — neutrophilic inflammation of superficial postcapillary venules; lesional biopsy with LM and DIF in adults); MSD Manual cutaneous vasculitis (deep punch/excision; shave inadequate; DIF not on formalin; IgA → IgA vasculitis; triggers antibiotics, thiazides, phenytoin, NSAIDs; paraneoplastic); AAFP 2024 palpable purpura; Cleveland Clinic (skin-limited IgA vasculitis commoner in adults; silent renal vasculitis); Intern Emerg Med 2021. Self-limiting course, supportive care, colchicine/dapsone, screening panel recalled, marked. Calculator: csvvcalc. */
registerPage({
id: "cutaneous-small-vessel-vasculitis",
title: "Cutaneous small-vessel vasculitis (leukocytoclastic vasculitis, adult IgA vasculitis)",
subtitle: "Neutrophilic inflammation of superficial dermal post-capillary venules causing palpable purpura, usually on the legs (via search summary). Causes (via search summary): drugs (antibiotics, thiazides, phenytoin, NSAIDs), infections, systemic disease (ANCA vasculitis, connective tissue disease, cryoglobulins, IgA vasculitis) and malignancy; often idiopathic. Work-up (via search summary): Deep punch biopsy for histology plus a second biopsy in saline/Michel medium for direct immunofluorescence (cannot be done on formalin-fixed tissue); IgA deposits suggest IgA vasculitis; Urinalysis and renal function, because adult IgA vasculitis nephritis may be silent; Recalled: Most are skin-limited and self-limiting in 3–4 weeks; Stop the culprit drug; rest, elevation, compression; Colchicine or dapsone for persistent disease; steroids for severe or systemic disease; Screening: FBC, CRP, U&E, urinalysis, ANCA, ANA, complement, cryoglobulins, hepatitis B/C, HIV;",
age: "Adults (any age)", specs: ["derm","rheum","medicine"],
keywords: ["cutaneous small vessel vasculitis","leukocytoclastic vasculitis","palpable purpura legs","adult IgA vasculitis","Henoch Schonlein purpura adult","direct immunofluorescence skin biopsy","drug induced vasculitis","vasculitis urinalysis haematuria","cryoglobulin hepatitis C purpura","paraneoplastic vasculitis","colchicine dapsone vasculitis","purpura workup ANCA"],
related: ["vasculitis-adult","hsp-child","anca-associated-vasculitis","cryoglobulinaemic-vasculitis","iga-nephropathy","drug-eruptions","polyarteritis-nodosa","sle-adult","urticarial-vasculitis","thrombocytopenia-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Crops of palpable purpura on the lower legs mean small-vessel vasculitis until proven otherwise: confirm with a deep punch biopsy (plus direct immunofluorescence), look for a drug, infection, systemic vasculitis, cryoglobulins or malignancy, always dip the urine and check creatinine (adult IgA vasculitis nephritis is often silent), and treat skin-limited disease supportively, with colchicine/dapsone if persistent and steroids for severe or systemic involvement.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Sign</h4><p>Palpable purpura.</p></div>
<div><h4>Biopsy</h4><p>Punch + DIF.</p></div>
<div><h4>Causes</h4><p>Drug, infection.</p></div>
<div><h4>Always</h4><p>Urine dip.</p></div>
<div><h4>Skin only</h4><p>Supportive.</p></div>
<div><h4>Systemic</h4><p>Steroids.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, skin biopsy histology is available at JDWNRH; immunofluorescence may need referral; check hepatitis B/C and recent drugs including traditional medicines ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~15–40 per million/year; drugs ~10–20% (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Immune complex deposition → complement → neutrophil-mediated vessel wall damage (leukocytoclasia).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Extent of workup in skin-limited disease.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Palpable purpura, burning/itch, ulcers, arthralgia, abdominal pain, haematuria.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Thrombocytopenic purpura, emboli, pigmented purpura, septic emboli (meningococcus).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Biopsy + DIF, FBC, CRP, U&E, urinalysis, ANCA, ANA, C3/C4, cryoglobulins, HBV/HCV/HIV, CXR.</li></ul>
` },

{ id: "staging", title: "CSVV tool", html: `
<p>Enter details: the tool flags systemic features.</p>
<div class="calc" data-calc="csvvcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Remove trigger; treat by severity.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("colchicine")}; dapsone (check G6PD); ${dr("prednisolone")} for severe; ${dr("cetirizine")} for itch.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Febrile, unwell with purpura: treat as meningococcal sepsis first.</li><li>Adult IgA vasculitis with nephritis: nephrology.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Purpura after new antibiotic", "Stop drug; supportive"],["Haematuria + proteinuria", "Nephrology; renal biopsy"],["Recurrent purpura, low C4, HCV", "Cryoglobulinaemic vasculitis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Ulceration, renal failure, GI bleeding, recurrence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Urinalysis weekly–monthly for several months (IgA vasculitis).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Palpable purpura", [F.s("Exclude sepsis; biopsy + DIF"), F.a, F.d("Systemic features?"), F.b([["Yes", F.e("Workup; steroids/specialist")], ["No", F.e("Stop trigger; supportive")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No urine dip", "Missed nephritis", "Dip every visit"],["Formalin-only biopsy", "No DIF", "Second sample"],["Missing sepsis", "Death", "Assess first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic lesion?", "Palpable purpura.")}
${qa("Intern/MO", "Essential bedside test?", "Urinalysis.")}
${qa("Specialist", "DIF IgA means?", "IgA vasculitis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Practical approach to CSVV (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/24756249/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">MSD Manual cutaneous vasculitis (via search summary). <a href="https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/vasculitis/cutaneous-vasculitis" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-3">Cleveland Clinic cutaneous vasculitis (via search summary). <a href="https://consultqd.clevelandclinic.org/cutaneous-vasculitis-more-than-skin-deep" target="_blank" rel="noopener">CCF</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Biopsy, causes, renal", "<span class='warn'>Search summary</span>", "Reviews"],["Treatment, screening", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "csvvcalc"]], "qc")}
` }
]
});
