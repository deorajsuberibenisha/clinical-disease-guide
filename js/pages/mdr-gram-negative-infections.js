/* Multidrug-resistant Gram-negative infections (ESBL, CRE, DTR-Pseudomonas, CRAB) — NEW (batch N-215, 22 Dec 2026). Related: amr-stewardship, sepsis-adult, hospital-acquired-pneumonia, uti-adult, isolation-precautions, therapeutic-drug-monitoring, aki-adult, neosepsis-child, surgical-site-infection, pneumonia-adult. Sources (search summaries): IDSA 2024 Guidance on the Treatment of Antimicrobial-Resistant Gram-Negative Infections (Weill Cornell record PMID 39108079; Healio August/September 2024; Contagion Live 7 August 2024; AAFP 2024 practice guideline; PubMed 37463564 (2023 version); BVS mdl-39108079) and 2026 update (Healio 26 August 2026; HCPLive): published 7 August 2024, covers ESBL-E, AmpC-E, CRE, DTR-PA, CRAB, S. maltophilia; not for empiric therapy; CRE resistant to meropenem/imipenem or carbapenemase-producing; ceftolozane-tazobactam for DTR-PA; annual updates; 2026 update revised all questions, preferred vs alternative, oral step-down, durations; NDM expanding alongside KPC. Specific drug choices per organism, MERINO, colistin use, infection control recalled, marked. Calculator: mdrgncalc. */
registerPage({
id: "mdr-gram-negative-infections",
title: "Multidrug-resistant Gram-negative infections (ESBL, CRE, DTR-Pseudomonas, CRAB)",
subtitle: "Antimicrobial-resistant Gram-negative bacteria are a major threat in South Asia, where ESBL and carbapenemase (NDM, OXA-48, KPC) prevalence is high. IDSA guidance (2024, updated 2026) covers ESBL-producing Enterobacterales (ESBL-E), AmpC-E, carbapenem-resistant Enterobacterales (CRE), difficult-to-treat Pseudomonas aeruginosa (DTR-PA), carbapenem-resistant Acinetobacter baumannii (CRAB) and Stenotrophomonas maltophilia. It applies to directed (not empirical) therapy. Principles: ESBL-E: carbapenems are preferred for serious infections (meropenem, ertapenem). Avoid piperacillin-tazobactam even if susceptible (MERINO). Uncomplicated cystitis: nitrofurantoin or co-trimoxazole, ciprofloxacin, fosfomycin, or a single aminoglycoside dose. Step down to oral fluoroquinolone or co-trimoxazole when susceptible and stable; CRE: identify the carbapenemase. KPC/OXA-48: ceftazidime-avibactam, meropenem-vaborbactam (KPC) or imipenem-relebactam. NDM (metallo-β-lactamase, increasingly common in South Asia): ceftazidime-avibactam plus aztreonam, or cefiderocol; DTR-PA: ceftolozane-tazobactam, ceftazidime-avibactam, imipenem-relebactam or cefiderocol; CRAB: high-dose ampicillin-sulbactam-based combinations, sulbactam-durlobactam where available; polymyxins and tigecycline as alternatives with toxicity limitations; Where newer agents are unavailable, colistin or polymyxin B combinations (renal toxicity, careful dosing), high-dose extended-infusion meropenem, aminoglycosides and fosfomycin are used with ID input. Source control, infection prevention (contact precautions, hand hygiene, screening), stewardship and microbiology-guided de-escalation are essential, along with the shortest effective durations.",
age: "Adults", specs: ["id","medicine"],
keywords: ["multidrug resistant gram negative","ESBL","carbapenem resistant Enterobacterales","CRE","NDM","KPC","OXA-48","DTR Pseudomonas","carbapenem resistant Acinetobacter","CRAB","colistin","IDSA AMR guidance"],
related: ["amr-stewardship","sepsis-adult","hospital-acquired-pneumonia","uti-adult","therapeutic-drug-monitoring","aki-adult","neosepsis-child","surgical-site-infection","pneumonia-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">IDSA guidance (2024, updated 2026) for directed therapy of ESBL-E, AmpC-E, CRE, DTR-PA, CRAB, S. maltophilia; carbapenemase type matters — NDM expanding alongside KPC.${r(1,2,3)}</p>
<div class="glance">
<div><h4>ESBL</h4><p>Carbapenem.</p></div>
<div><h4>Avoid</h4><p>Pip-tazo for ESBL.</p></div>
<div><h4>KPC/OXA-48</h4><p>Ceftaz-avi.</p></div>
<div><h4>NDM</h4><p>CZA + aztreonam.</p></div>
<div><h4>CRAB</h4><p>Sulbactam-based.</p></div>
<div><h4>Always</h4><p>Source control, IPC.</p></div>
</div>
${box("bt", "Bhutan note", `<p>ESBL and carbapenem-resistant isolates are increasingly reported at JDWNRH; newer β-lactam/β-lactamase inhibitors are limited — involve microbiology early, use meropenem judiciously and colistin with renal monitoring ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>CRE infections have high mortality ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>β-lactamases (ESBL, AmpC, carbapenemases), efflux, porin loss; plasmid spread.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Local availability vs guideline-preferred agents.${r(3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>HAP/VAP, complicated UTI, bacteraemia, intra-abdominal infection, neonatal sepsis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Colonisation vs infection.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Cultures before antibiotics; susceptibility; carbapenemase testing.</li><li>Rectal screening for CRE in outbreaks.</li></ul>
` },

{ id: "staging", title: "MDR-GN tool", html: `
<p>Select organism: the tool lists IDSA-style options.</p>
<div class="calc" data-calc="mdrgncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Directed therapy per organism/mechanism.${r(1)}</li><li>Source control; de-escalate; shortest duration.</li><li>Contact precautions, hand hygiene.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("meropenem")}; ${dr("piptazo")}; ${dr("gentamicin")}; ${dr("ciprofloxacin")}; ${dr("cotrimoxazole")}; ${dr("nitrofurantoin")}; colistin, ceftazidime-avibactam, aztreonam, cefiderocol (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: ESBL/CRE outbreaks in NICU.</li><li>Renal impairment: dose adjustment, TDM.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["NDM Klebsiella bacteraemia", "Ceftaz-avi + aztreonam or colistin combination"],["ESBL E. coli pyelonephritis improving", "Oral step-down if susceptible"],["CRAB in sputum, no pneumonia", "Colonisation — don't treat"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Treatment failure, nephrotoxicity, C. difficile, spread.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat cultures for bacteraemia; screening and alerts.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Resistant Gram-negative isolate", [F.s("Infection vs colonisation"), F.a, F.d("Carbapenem-resistant?"), F.b([["Yes", F.e("Identify carbapenemase → agent")], ["No (ESBL)", F.e("Carbapenem → step down")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating colonisation", "Selects resistance", "Clinical correlation"],["Pip-tazo for ESBL bacteraemia", "Higher mortality", "Carbapenem"],["Ignoring carbapenemase type", "Wrong agent", "Test mechanism"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "ESBL serious infection drug?", "Carbapenem.")}
${qa("Intern/MO", "Why avoid pip-tazo for ESBL bacteraemia?", "MERINO — higher mortality.")}
${qa("Specialist", "NDM option?", "Ceftazidime-avibactam + aztreonam or cefiderocol.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AAFP. Resistant bacterial infections: IDSA guidance (2024) (via search summary). <a href="https://www.aafp.org/afp/2024/0800/practice-guidelines-resistant-bacterial-infections" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-2">Contagion Live. IDSA 2024 guidance key updates (via search summary). <a href="https://www.contagionlive.com/view/idsa-2024-guidance-key-updates-on-managing-antimicrobial-resistant-gram-negative-infections" target="_blank" rel="noopener">Contagion</a></li>
<li id="ref-3">Healio. IDSA updates guidance on resistant gram-negative infections (2026) (via search summary). <a href="https://www.healio.com/news/infectious-disease/20260826/idsa-updates-guidance-on-resistant-gramnegative-infections" target="_blank" rel="noopener">Healio</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Scope, organisms, 2026 update, NDM trend", "<span class='warn'>Search summary</span>", "IDSA"],["Per-organism drug choices, MERINO", "<span class='warn'>Recalled</span>", "Marked — check current IDSA"],["Calculator", "<span class='pass'>Tested</span>", "mdrgncalc"]], "qc")}
` }
]
});
