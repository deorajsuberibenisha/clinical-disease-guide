/* Drug-induced lupus erythematosus — NEW (batch N-332, 22 Dec 2026). Related: sle-adult, cutaneous-lupus, adverse-drug-reactions, drug-eruptions, tb-adult, htn-adult, crohns-adult, ra-adult, pericarditis-adult, polyarthritis-approach. Sources (search summaries): DILE reviews (PMC7299070; PubMed 21513360 — hydralazine/procainamide high, isoniazid moderate, minocycline/TNFi very low; anti-histone typical; anti-dsDNA rare except anti-TNF/IFN); anti-histone antibody clinical use (PubMed 35383534); anti-TNF-induced lupus (PMC6852950 — mild, improves on withdrawal; another anti-TNF often tolerated); StatPearls NBK441889; hydralazine series (C3 and anti-histone persist > 12 months). Clinical features, SCLE drugs, management recalled, marked. Calculator: dilcalc. */
registerPage({
id: "drug-induced-lupus",
title: "Drug-induced lupus erythematosus",
subtitle: "Lupus-like disease triggered by a drug that resolves after withdrawal (via search summary). Systemic drug risk (via search summary): hydralazine and procainamide high, isoniazid moderate, minocycline and TNF inhibitors very low; anti-TNF lupus usually mild and improves on withdrawal. Antibodies (via search summary): Anti-histone typical with classic drugs; anti-dsDNA rare except with anti-TNF and interferon; Serology may persist beyond 12 months after hydralazine withdrawal; Recalled: Features: arthralgia, myalgia, fever, serositis; renal and CNS disease uncommon (more with hydralazine); Subacute cutaneous lupus from PPIs, thiazides, terbinafine, calcium channel blockers, chemotherapy; Treatment: stop the drug; NSAIDs or short steroids; hydroxychloroquine for persistent disease;",
age: "Older adults (exposure-dependent)", specs: ["rheum","medicine"],
keywords: ["drug induced lupus","anti-histone antibodies","hydralazine lupus","procainamide lupus","isoniazid lupus","minocycline lupus","anti-TNF induced lupus","subacute cutaneous lupus drug","proton pump inhibitor lupus","serositis arthralgia drug","lupus resolves after stopping drug","ANA positive on hydralazine"],
related: ["sle-adult","cutaneous-lupus","adverse-drug-reactions","drug-eruptions","tb-adult","htn-adult","crohns-adult","ra-adult","pericarditis-adult","polyarthritis-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">New arthralgia, myalgia, fever or pleuritic/pericardial pain with a positive ANA in someone taking hydralazine, procainamide, isoniazid, minocycline or a TNF inhibitor suggests drug-induced lupus: check anti-histone and dsDNA antibodies, look for renal involvement, stop the drug (most improve within weeks), and use NSAIDs, short steroids or hydroxychloroquine if symptoms persist.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Drugs</h4><p>Hydralazine, INH.</p></div>
<div><h4>Antibody</h4><p>Anti-histone.</p></div>
<div><h4>Anti-TNF</h4><p>dsDNA+.</p></div>
<div><h4>Features</h4><p>Joints, serositis.</p></div>
<div><h4>Treat</h4><p>Stop drug.</p></div>
<div><h4>Persist</h4><p>HCQ/steroid.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, isoniazid (TB treatment and preventive therapy) and hydralazine (pregnancy hypertension) are common exposures; ANA is at JDWNRH; anti-histone may need referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~10% of lupus cases may be drug-related (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Slow acetylators; drug metabolites alter chromatin and T-cell tolerance.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Time to serological resolution.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Arthralgia, myalgia, fever, pleurisy, pericarditis, rash (SCLE).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Idiopathic SLE, viral arthritis, RA, drug hypersensitivity.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ANA, anti-histone, dsDNA, complement, FBC, urinalysis, creatinine, ANCA (hydralazine).</li></ul>
` },

{ id: "staging", title: "DIL tool", html: `
<p>Enter details: the tool assesses likelihood.</p>
<div class="calc" data-calc="dilcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Withdraw drug; symptomatic.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Stop ${dr("hydralazine")} or ${dr("isoniazid")} (TB regimen review with TB team); ${dr("ibuprofen")}; ${dr("prednisolone")}; ${dr("hydroxychloroquine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>TB treatment: do not stop isoniazid without TB specialist plan.</li><li>Hydralazine: may cause ANCA vasculitis — check urine.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Pericarditis on hydralazine", "Stop; NSAID/steroid; echo"],["Arthritis on anti-TNF", "Stop agent; alternative biologic"],["Haematuria on hydralazine", "ANCA vasculitis workup"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Pericardial tamponade (rare), nephritis (hydralazine), persistent disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review 4–8 weeks after withdrawal.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Lupus-like features on a culprit drug", [F.s("ANA, anti-histone, urine"), F.a, F.d("Organ-threatening?"), F.b([["Yes", F.e("Stop drug; steroids; specialist")], ["No", F.e("Stop drug; NSAID")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelled SLE lifelong", "Overtreatment", "Drug history"],["Continuing culprit", "Persistence", "Stop"],["Stopping TB drugs abruptly", "TB failure", "Specialist"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic antibody?", "Anti-histone.")}
${qa("Intern/MO", "High-risk drugs?", "Hydralazine, procainamide.")}
${qa("Specialist", "Anti-TNF lupus antibody?", "Anti-dsDNA.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">DILE incidence, management (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/21513360/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">DILE review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7299070/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Anti-TNF-induced lupus (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6852950/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Drugs, antibodies", "<span class='warn'>Search summary</span>", "Reviews"],["Features, treatment", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "dilcalc"]], "qc")}
` }
]
});
