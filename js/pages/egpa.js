/* Eosinophilic granulomatosis with polyangiitis (EGPA, Churg-Strauss) — NEW (batch N-326, 22 Dec 2026). Related: anca-associated-vasculitis, vasculitis-adult, eosinophilia-approach, eosinophilic-lung-disease, hypereosinophilic-syndrome, asthma-adult, nasal-polyps, myocarditis, neuropathy-adult, rhinosinusitis-adult. Sources (search summaries): Grayson PC et al. 2022 ACR/EULAR classification criteria for EGPA (Ann Rheum Dis 2022;81:309; PubMed 35110334 — DCVAS 107 cases/450 comparators; 1990 criteria unvalidated); ANCA 40–60% MPO (EGPA reviews; PubMed 35106968); 30–40% ANCA+ (Norwegian compendium); mepolizumab efficacy, 2021 ACR/VF guideline option for relapsing EGPA, MIRRA trial; benralizumab preliminary. Phases, organ treatment, cardiac screening, leukotriene/biologic unmasking recalled, marked. Calculator: egpacalc. */
registerPage({
id: "egpa",
title: "Eosinophilic granulomatosis with polyangiitis (EGPA, Churg-Strauss)",
subtitle: "A small-vessel vasculitis with asthma, eosinophilia and nasal polyps (recalled). Recalled phases: prodromal (asthma, rhinosinusitis), eosinophilic (pneumonia, gastroenteritis, myocarditis), vasculitic (neuropathy/mononeuritis, purpura, glomerulonephritis). Antibodies and criteria (via search summary): ANCA positive in 30–60%, mainly MPO; 2022 ACR/EULAR classification criteria replaced the 1990 ACR criteria. Treatment: Mepolizumab is effective for relapsing or refractory disease (via search summary); Recalled: prednisolone for non-severe disease; cyclophosphamide or rituximab plus steroids for organ- or life-threatening disease (cardiac, renal, neuropathy, GI); Recalled: echo/cardiac MRI and troponin at diagnosis because cardiac involvement is the leading cause of death; screen for leukotriene antagonist or biologic unmasking of disease;",
age: "Adults (40–60) with asthma", specs: ["rheum","resp","medicine"],
keywords: ["eosinophilic granulomatosis with polyangiitis","EGPA Churg-Strauss","asthma eosinophilia vasculitis","MPO ANCA eosinophilia","mononeuritis multiplex asthma","nasal polyps eosinophils","eosinophilic myocarditis","mepolizumab vasculitis","2022 ACR EULAR EGPA criteria","five factor score","cyclophosphamide rituximab vasculitis","late onset asthma eosinophils"],
related: ["anca-associated-vasculitis","vasculitis-adult","eosinophilia-approach","eosinophilic-lung-disease","hypereosinophilic-syndrome","asthma-adult","nasal-polyps","myocarditis","neuropathy-adult","rhinosinusitis-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Adult-onset or worsening asthma with blood eosinophilia, sinus disease or nasal polyps plus neuropathy, purpura, lung infiltrates or heart involvement suggests EGPA — check ANCA (MPO, often negative), urine, troponin and echo/cardiac MRI, biopsy where possible, and treat with steroids, adding cyclophosphamide or rituximab for severe organ disease and mepolizumab for relapsing or refractory disease.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Triad</h4><p>Asthma, eos, vasculitis.</p></div>
<div><h4>ANCA</h4><p>MPO 30–60%.</p></div>
<div><h4>Nerves</h4><p>Mononeuritis.</p></div>
<div><h4>Heart</h4><p>Leading death.</p></div>
<div><h4>Severe</h4><p>CYC/RTX.</p></div>
<div><h4>Relapse</h4><p>Mepolizumab.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ANCA and cardiac MRI may need referral; steroids and cyclophosphamide are available at JDWNRH; biologics require referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (~1–3 per 100 000, recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Th2/eosinophil-driven inflammation plus ANCA-mediated vasculitis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>ANCA prevalence; benralizumab role.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Asthma, sinusitis, polyps, neuropathy, rash, chest pain, GI pain, haematuria.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hypereosinophilic syndrome, ABPA, chronic eosinophilic pneumonia, parasites, GPA.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC eosinophils, ANCA, IgE, urine, creatinine, troponin, echo/CMR, NCS, CT chest/sinuses, biopsy, Strongyloides serology.</li></ul>
` },

{ id: "staging", title: "EGPA tool", html: `
<p>Enter details: the tool estimates severity.</p>
<div class="calc" data-calc="egpacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Severity-based immunosuppression.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("methylprednisolone")}; ${dr("cyclophosphamide")}; ${dr("azathioprine")}; mepolizumab.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Before steroids in endemic areas: treat/exclude Strongyloides.</li><li>Pregnancy: high-risk; specialist.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Asthmatic, eos 4.0, foot drop", "EGPA — urgent rheumatology"],["Raised troponin", "Severe: IV steroids + CYC/RTX"],["Steroid-dependent asthma flares", "Mepolizumab"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Myocarditis, heart failure, neuropathy, renal failure, GI perforation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monthly early; eosinophils, ANCA, organ review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Asthma + eosinophilia + organ signs", [F.s("ANCA, troponin, urine, echo"), F.a, F.d("Organ-threatening?"), F.b([["Yes", F.e("Steroids + CYC/RTX")], ["No", F.e("Steroids ± mepolizumab")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["ANCA negative = not EGPA", "Missed", "Clinical criteria"],["No cardiac screen", "Sudden death", "Troponin/echo"],["Steroids without Strongyloides check", "Hyperinfection", "Screen"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic triad?", "Asthma, eosinophilia, vasculitis.")}
${qa("Intern/MO", "ANCA type?", "MPO.")}
${qa("Specialist", "Anti-IL-5 drug?", "Mepolizumab.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">2022 ACR/EULAR EGPA criteria (via search summary). <a href="https://ard.bmj.com/content/annrheumdis/81/3/309.full.pdf" target="_blank" rel="noopener">ARD</a></li>
<li id="ref-2">EGPA review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/35106968/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">EGPA treatment review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10185576/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, ANCA, mepolizumab", "<span class='warn'>Search summary</span>", "ACR/EULAR"],["Phases, severe therapy", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "egpacalc"]], "qc")}
` }
]
});
