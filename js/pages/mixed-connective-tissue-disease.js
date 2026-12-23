/* Mixed connective tissue disease — NEW (batch N-188, 22 Dec 2026). Related: scleroderma-ctd, systemic-sclerosis, sle-adult, myositis-adult, raynaud-phenomenon, pulmonary-hypertension, ild-adult, autoantibody-testing, sjogren-syndrome, lupus-pregnancy. Sources (search summaries): MCTD reviews (PubMed 27421219, 31194355, 16634365, 27436003 "enigma variations"; PMC10387239 Ferrara 2023 ImmunoTargets Ther; Clin Exp Med 2020 s10238-020-00606-7; UNICT; UCL Isenberg; PMC7204172 criteria table): no internationally agreed diagnostic criteria; Sharp, Kasukawa, Alarcón-Segovia sets; Alarcón-Segovia anti-RNP ≥ 1:1600 (stated 1:1000 in table) + ≥ 3 of hand oedema, synovitis, myositis, Raynaud, acrosclerosis; Kasukawa requires common symptom + anti-RNP + mixed features in ≥ 2 of 3 categories; 2019 Japanese revision adds PAH, aseptic meningitis, trigeminal neuropathy; PH prevalence ~10–50%; PH and ILD main causes of mortality. Hydroxychloroquine, NSAIDs, low-dose GC, methotrexate, mycophenolate, CCB for Raynaud, annual echo/PFT, evolution to SLE/SSc, trigeminal neuralgia, aseptic meningitis with NSAIDs recalled, marked. Calculator: mctdcalc. */
registerPage({
id: "mixed-connective-tissue-disease",
title: "Mixed connective tissue disease",
subtitle: "Mixed connective tissue disease (MCTD) is an overlap syndrome defined by high-titre anti-U1 RNP antibodies plus features of SLE, systemic sclerosis and polymyositis. Typical findings are Raynaud phenomenon, puffy or swollen hands, synovitis, myositis and sclerodactyly. There are no internationally agreed criteria; the Alarcón-Segovia, Kasukawa and Sharp criteria and the 2019 Japanese revision are used. Pulmonary hypertension and interstitial lung disease are the main causes of death, so screen with echocardiography and PFTs/HRCT. Treat each organ manifestation (hydroxychloroquine, low-dose steroids, immunosuppressants, PAH therapy).",
age: "Women 20–40 (F:M ~9:1)", specs: ["rheum","medicine","resp"],
keywords: ["mixed connective tissue disease","MCTD","anti-U1 RNP","overlap syndrome","puffy hands","Raynaud swollen hands","Sharp syndrome","Kasukawa criteria","Alarcon-Segovia criteria","pulmonary hypertension MCTD","undifferentiated connective tissue disease"],
related: ["scleroderma-ctd","systemic-sclerosis","sle-adult","myositis-adult","raynaud-phenomenon","pulmonary-hypertension","ild-adult","autoantibody-testing","sjogren-syndrome","lupus-pregnancy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">No internationally agreed criteria;${r(1)} anti-U1 RNP high titre + hand oedema, synovitis, myositis, Raynaud, acrosclerosis;${r(2)} PH and ILD are the main causes of death.${r(3)}</p>
<div class="glance">
<div><h4>Antibody</h4><p>Anti-U1 RNP.</p></div>
<div><h4>Hands</h4><p>Puffy, Raynaud.</p></div>
<div><h4>Overlap</h4><p>SLE + SSc + PM.</p></div>
<div><h4>Lungs</h4><p>PH, ILD.</p></div>
<div><h4>Screen</h4><p>Echo, PFT.</p></div>
<div><h4>Treat</h4><p>Organ-based.</p></div>
</div>
${box("bt", "Bhutan note", `<p>A young woman with Raynaud and swollen fingers plus positive speckled ANA should have ENA (anti-RNP) and be referred to JDWNRH rheumatology/medicine ${LB.loc()}. Ask about breathlessness at every visit — PAH can develop silently ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Prevalence ~2–4/100,000; may evolve into SLE or SSc over time ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Autoimmunity to U1 small nuclear ribonucleoprotein with vasculopathy and fibrosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether MCTD is a distinct entity or an overlap/early phase of other CTDs.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Raynaud (~95%), puffy hands/sausage fingers, arthralgia/arthritis, myositis, sclerodactyly, oesophageal dysmotility, serositis, dyspnoea (ILD/PAH), trigeminal neuropathy, aseptic meningitis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>SLE, systemic sclerosis, polymyositis, RA, undifferentiated CTD, Sjögren.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ANA (high-titre speckled), anti-U1 RNP; dsDNA, Sm, Scl-70, Jo-1 (overlap).</li><li>CK, FBC, ESR/CRP, renal function, urinalysis.</li><li>Echo + NT-proBNP, PFTs (DLCO), HRCT; oesophageal studies if symptomatic.${r(3)}</li></ul>
` },

{ id: "staging", title: "MCTD tool", html: `
<p>Tick features: the tool applies Alarcón-Segovia criteria and screening.</p>
<div class="calc" data-calc="mctdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Raynaud: warmth, CCB; PDE5i for severe/ulcers.</li><li>Arthritis/skin/serositis: hydroxychloroquine, NSAIDs, low-dose GC, methotrexate.</li><li>Myositis: GC + methotrexate/azathioprine/mycophenolate.</li><li>ILD: mycophenolate/cyclophosphamide; PAH: specialist therapy (ERA/PDE5i).</li><li>Annual echo and PFTs.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("hydroxychloroquine")}; ${dr("nifedipine")}; ${dr("prednisolone")}; ${dr("methotrexate")}; ${dr("azathioprine")}; ${dr("sildenafil")}; ${dr("omeprazole")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: plan in remission; anti-Ro screening; hydroxychloroquine continued.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Puffy hands, Raynaud, anti-RNP 1:5000", "MCTD — baseline echo/PFT"],["Falling DLCO, exertional dyspnoea", "Echo/RHC for PAH"],["Headache and neck stiffness on ibuprofen", "Consider NSAID aseptic meningitis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>PAH, ILD, oesophageal dysmotility, myositis weakness, evolution to SLE/SSc.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12-monthly review, annual echo/PFT, CK, urinalysis.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Raynaud + puffy hands + speckled ANA", [F.s("Anti-U1 RNP, CK, echo, PFT"), F.a, F.d("MCTD criteria met?"), F.b([["Yes", F.e("Organ-based treatment + PH/ILD screening")], ["No", F.e("Undifferentiated CTD — follow")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No PH screening", "Late PAH", "Annual echo"],["Ignoring dysphagia", "Aspiration", "PPI, studies"],["Label fixed forever", "Evolution missed", "Reassess"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Defining antibody?", "Anti-U1 RNP.")}
${qa("Intern/MO", "Main causes of death?", "Pulmonary hypertension and ILD.")}
${qa("Specialist", "Commonest presenting feature?", "Raynaud with puffy hands.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ferrara CA, et al. Early recognition of MCTD (PMC10387239) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10387239" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">MCTD criteria comparison table (PMC7204172) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7204172/table/tab1" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">MCTD review (Clin Exp Med 2020) (via search summary). <a href="https://link.springer.com/content/pdf/10.1007/s10238-020-00606-7.pdf" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria sets, PH/ILD mortality", "<span class='warn'>Search summary</span>", "Reviews"],["Treatment by organ", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "mctdcalc"]], "qc")}
` }
]
});
