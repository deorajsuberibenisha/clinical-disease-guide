/* Primary angiitis of the central nervous system (PACNS) — NEW (batch N-312, 22 Dec 2026). Related: stroke-adult, vasculitis-adult, anca-associated-vasculitis, dementia-adult, polyarteritis-nodosa, sle-adult, cryoglobulinaemic-vasculitis, spinal-cord-infarction, dural-arteriovenous-fistula, cogan-syndrome. Sources (search summaries): Beuker C et al. PACNS diagnosis and treatment (Ther Adv Neurol Disord 2018, PMC6048610 — Calabrese–Mallek criteria; induction GC + CYC then AZA; refractory rituximab/anti-TNF); Overview of PACNS (PubMed 41947889); reviews PMC9996469, PMC3151598 (transmural destructive inflammation; RCVS reclassified 2011; ABRA mimic). Presentation, CSF/MRI findings, biopsy approach recalled, marked. Calculator: pacnscalc. */
registerPage({
id: "primary-angiitis-cns",
title: "Primary angiitis of the central nervous system (PACNS)",
subtitle: "A rare vasculitis confined to the brain and spinal cord vessels; median age about 50 (recalled). Presentation (recalled): subacute headache, cognitive decline/encephalopathy, multifocal strokes over time, seizures. CSF shows lymphocytic pleocytosis and raised protein in about 80–90%. MRI shows multiple infarcts of different ages, white-matter lesions and leptomeningeal enhancement. Diagnosis (via search summary): Calabrese–Mallek criteria are a newly acquired neurological deficit plus angiographic or biopsy evidence of CNS vasculitis, with no systemic vasculitis. Transmural destructive inflammation on biopsy is the hallmark. Key mimic (via search summary): RCVS was reclassified in 2011. RCVS has thunderclap headache, normal or near-normal CSF and reversible angiographic changes, and steroids may worsen it (recalled). Other mimics: amyloid-β-related angiitis, systemic vasculitis, infection (VZV, TB, syphilis), lymphoma. Recalled: biopsy (leptomeningeal plus cortical) when possible, as angiography is neither sensitive nor specific. Treatment (via search summary): induction with glucocorticoids plus cyclophosphamide, then azathioprine maintenance. Rituximab or anti-TNF for refractory disease (recalled: MMF/methotrexate maintenance alternatives).",
age: "Adults (median ~50)", specs: ["neuro","rheum"],
keywords: ["primary angiitis central nervous system","PACNS CNS vasculitis","multifocal strokes different ages","subacute headache cognitive decline","CSF lymphocytic pleocytosis raised protein","Calabrese Mallek criteria","brain leptomeningeal biopsy","RCVS thunderclap headache mimic","cerebral angiography beading","cyclophosphamide glucocorticoid induction","amyloid beta related angiitis","azathioprine maintenance vasculitis"],
related: ["stroke-adult","vasculitis-adult","anca-associated-vasculitis","dementia-adult","polyarteritis-nodosa","sle-adult","cryoglobulinaemic-vasculitis","spinal-cord-infarction","dural-arteriovenous-fistula","cogan-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A middle-aged adult with subacute headache, cognitive decline and multifocal infarcts of different ages, with inflammatory CSF, may have primary CNS vasculitis — exclude RCVS (thunderclap headache, normal CSF), infection, systemic vasculitis and lymphoma, confirm by angiography and ideally brain/leptomeningeal biopsy, and treat with glucocorticoids plus cyclophosphamide followed by azathioprine.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Clinical</h4><p>Headache + cognition.</p></div>
<div><h4>MRI</h4><p>Multifocal infarcts.</p></div>
<div><h4>CSF</h4><p>Inflammatory.</p></div>
<div><h4>Mimic</h4><p>RCVS.</p></div>
<div><h4>Gold standard</h4><p>Biopsy.</p></div>
<div><h4>Rx</h4><p>GC + CYC → AZA.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, MRI and CSF analysis are available at JDWNRH; angiography and brain biopsy need referral — exclude TB and syphilis carefully before immunosuppression ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~2–3 per million/year (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Granulomatous, lymphocytic or necrotising inflammation of small/medium CNS arteries.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of angiography-only diagnosis.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Headache, encephalopathy, focal deficits, seizures, myelopathy.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>RCVS, CAA-related inflammation, infection, lymphoma, MS, systemic vasculitis, Susac.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI with vessel wall imaging, CSF, infection screen, ANCA/ANA, angiography, biopsy.</li></ul>
` },

{ id: "staging", title: "PACNS tool", html: `
<p>Enter findings: the tool weighs PACNS vs RCVS.</p>
<div class="calc" data-calc="pacnscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Induction and maintenance immunosuppression.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("methylprednisolone")}; ${dr("prednisolone")}; ${dr("cyclophosphamide")}; ${dr("azathioprine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: childhood PACNS (different subtypes).</li><li>Elderly: consider amyloid angiitis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Thunderclap headache + beading", "RCVS — avoid steroids"],["Normal CSF + normal MRI", "PACNS very unlikely"],["Biopsy negative, high suspicion", "MDT; sampling error"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Disability, relapse, immunosuppression infections.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Clinical + MRI 3–6 monthly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Multifocal infarcts + cognitive decline", [F.s("CSF, MRI, infection screen"), F.a, F.d("Thunderclap + normal CSF?"), F.b([["Yes", F.e("RCVS pathway")], ["No", F.e("Angiography ± biopsy → PACNS Rx")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating RCVS as PACNS", "Steroid harm", "Thunderclap + normal CSF"],["Immunosuppressing infection", "Catastrophe", "Infection screen"],["Angiography alone", "Misdiagnosis", "Biopsy when possible"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main mimic?", "RCVS.")}
${qa("Intern/MO", "CSF typical?", "Lymphocytic pleocytosis, high protein.")}
${qa("Specialist", "Induction?", "Glucocorticoids + cyclophosphamide.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Beuker C et al. PACNS diagnosis and treatment (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6048610/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Overview of PACNS (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/41947889/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">PACNS review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9996469/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, treatment, RCVS", "<span class='warn'>Search summary</span>", "Reviews"],["CSF/MRI, biopsy", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pacnscalc"]], "qc")}
` }
]
});
