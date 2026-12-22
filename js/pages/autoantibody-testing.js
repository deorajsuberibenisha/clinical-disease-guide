/* Autoantibody tests (ANA, ENA, dsDNA, RF, anti-CCP, ANCA) — NEW (batch N-159, 22 Dec 2026). Related: sle-adult, ra-adult, sjogren-syndrome, scleroderma-ctd, myositis-adult, vasculitis-adult, cutaneous-lupus, antiphospholipid-syndrome, jia-child, synovial-fluid-analysis. Sources (search summaries): JFP/MDedge ANA when to test; UNC Decoding the ANA; BJGP autoantibody tests 2014; AAFP rheumatologic tests 2018; VUMC autoantibody testing: negative ANA — stop; ENA and dsDNA only if ANA positive; no panels without positive ANA and evidence of disease; titre significance varies (≥ 1:80 vs &gt; 1:160); ~5% of population positive at 1:160, up to 30% at 1:40; homogeneous → dsDNA; speckled → ENA; Scl-70 scleroderma, RNP MCTD, Jo-1 myositis; nucleolar high-titre → scleroderma; dsDNA, C3/C4 track SLE activity. RF/anti-CCP and ANCA details recalled, marked. Calculator: anacheck. */
registerPage({
id: "autoantibody-testing",
title: "Autoantibody tests (ANA, ENA, dsDNA, RF, anti-CCP, ANCA)",
subtitle: "Order autoantibodies only when the clinical picture suggests a specific autoimmune disease. A low-titre ANA is common in healthy people; a negative ANA largely excludes lupus. ENA and dsDNA are ordered only after a positive ANA, and the result is always read with the symptoms, not alone.",
age: "Adults and children", specs: ["rheum","medicine"],
keywords: ["ANA","antinuclear antibody","ENA","anti-dsDNA","rheumatoid factor","anti-CCP","ANCA","autoantibodies","positive ANA","autoimmune blood test"],
related: ["sle-adult","ra-adult","sjogren-syndrome","scleroderma-ctd","myositis-adult","vasculitis-adult","cutaneous-lupus","antiphospholipid-syndrome","jia-child","synovial-fluid-analysis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Negative ANA → no further antibody tests;${r(1)} ENA/dsDNA only if ANA positive;${r(1,2)} up to 30% of healthy people have ANA ≥ 1:40.${r(3)}</p>
<div class="glance">
<div><h4>ANA</h4><p>Screen for CTD.</p></div>
<div><h4>dsDNA</h4><p>SLE, activity.</p></div>
<div><h4>ENA</h4><p>Ro, La, Sm, RNP, Scl-70, Jo-1.</p></div>
<div><h4>Anti-CCP</h4><p>RA, specific.</p></div>
<div><h4>ANCA</h4><p>Small-vessel vasculitis.</p></div>
<div><h4>Context</h4><p>Pre-test probability.</p></div>
</div>
${box("bt", "Bhutan note", `<p>ANA and RF are available at JDWNRH; ENA, dsDNA, anti-CCP and ANCA may need referral samples outside the country ${LB.loc()}. Discuss with the rheumatology/medicine team before sending expensive panels ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Tests and associations", html: `
${tbl(["Antibody", "Association"], [["ANA", "SLE (~95–100%), Sjögren, scleroderma, myositis, drug-induced lupus; healthy people, elderly"],["Anti-dsDNA", "SLE (specific); level tracks nephritis/activity"],["Anti-Sm", "SLE (highly specific)"],["Anti-Ro/La", "Sjögren, SLE, neonatal lupus/heart block"],["Anti-RNP", "Mixed connective tissue disease"],["Anti-Scl-70 / centromere", "Diffuse / limited scleroderma"],["Anti-Jo-1", "Myositis, anti-synthetase syndrome"],["Anti-histone", "Drug-induced lupus"],["RF", "RA (~70%), Sjögren, infections, elderly"],["Anti-CCP", "RA (specific ~95%), predicts erosions"],["c-ANCA (PR3)", "Granulomatosis with polyangiitis"],["p-ANCA (MPO)", "Microscopic polyangiitis, EGPA"]])}
<p>ENA associations per sources;${r(1,2)} percentages ${LB.exp()}.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Loss of tolerance produces antibodies against nuclear and cytoplasmic antigens; some are pathogenic (dsDNA in nephritis, Ro in fetal heart block), many are markers only.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Significant ANA titre: ≥ 1:80 or &gt; 1:160 depending on source.${r(1,3)}</p>
` },

{ id: "presentation", title: "When to order", html: `
<ul><li>ANA: suspected SLE/CTD (rash, arthritis, serositis, cytopenias, Raynaud with features, proteinuria).</li><li>RF + anti-CCP: inflammatory polyarthritis.</li><li>ANCA: pulmonary-renal syndrome, rapidly progressive GN, unexplained vasculitis.</li><li>Not for fatigue or widespread pain alone.</li></ul>
` },

{ id: "ddx", title: "Reading ANA patterns", html: `
<ul><li>Homogeneous → dsDNA, histone.</li><li>Speckled → ENA.${r(2)}</li><li>Nucleolar (high titre) → scleroderma; centromere → limited scleroderma.</li></ul>
` },

{ id: "invest", title: "Investigations alongside", html: `
<ul><li>FBC, urine dipstick and protein:creatinine ratio, creatinine, C3/C4, CRP/ESR, CK (myositis).</li></ul>
` },

{ id: "staging", title: "ANA tool", html: `
<p>Enter titre, pattern and clinical features: the tool estimates significance and next tests.</p>
<div class="calc" data-calc="anacheck"></div>
` },

{ id: "manage", title: "Management link", html: `
<ul><li>Positive ANA without features: reassure, no follow-up tests, review if symptoms develop.</li><li>Features + positive specific antibody: rheumatology referral.</li><li>ANCA positive with renal involvement: urgent nephrology (rapidly progressive GN).</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Drug-induced lupus: hydralazine, procainamide, isoniazid, minocycline, anti-TNF. ${dr("hydroxychloroquine")} for SLE.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: anti-Ro/La positive → fetal heart monitoring.</li><li>Children: ANA in JIA indicates uveitis risk — eye screening.</li><li>Elderly: low-titre ANA and RF common.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["ANA 1:80 speckled, fatigue only", "No further tests"],["ANA 1:640 homogeneous, rash, proteinuria", "dsDNA, C3/C4, urgent rheumatology/nephrology"],["RF positive, anti-CCP negative, OA hands", "Not RA"]])}
` },

{ id: "complications", title: "Pitfalls", html: `
<p>Ordering panels without ANA; labelling 'lupus' from a positive ANA alone; repeating ANA to monitor (does not track disease).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monitor SLE with dsDNA, C3/C4, urine, FBC — not ANA.${r(2)}</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected autoimmune disease", [F.s("Clinical features?"), F.a, F.s("ANA (± RF/CCP or ANCA by picture)"), F.a, F.d("ANA positive and features?"), F.b([["Yes", F.e("ENA, dsDNA, complement → rheumatology")], ["No", F.e("Stop; review if new features")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["ANA for tiredness", "False positives", "Test with features"],["Repeating ANA", "Wasted cost", "Use dsDNA/C3/C4 for activity"],["Ignoring anti-Ro in pregnancy", "Fetal heart block", "Fetal echo"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most specific RA antibody?", "Anti-CCP.")}
${qa("Intern/MO", "Next step after negative ANA?", "Stop autoantibody testing.")}
${qa("Specialist", "Antibodies tracking SLE activity?", "Anti-dsDNA with C3/C4.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Antinuclear antibodies: when to test and how to interpret. J Fam Pract (via search summary). <a href="https://mdedge.com/content/antinuclear-antibodies-when-test-and-how-interpret-findings" target="_blank" rel="noopener">MDedge</a></li>
<li id="ref-2">VUMC. Autoantibody testing and inflammatory markers (via search summary). <a href="https://vimbook.vumc.org/rheumatology/autoantibody-testing-and-inflammatory-markers" target="_blank" rel="noopener">VUMC</a></li>
<li id="ref-3">UNC Rheumatology. Decoding the ANA (via search summary). <a href="https://www.med.unc.edu/medicine/rheumatology-allergy-immunology/decoding-the-ana-a-guide-to-ana-testing/" target="_blank" rel="noopener">UNC</a></li>
<li id="ref-4">Rheumatologic tests: a primer for family physicians. Am Fam Physician 2018 (via search summary). <a href="https://www.aafp.org/afp/2018/0801/p164.html" target="_blank" rel="noopener">AAFP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ANA/ENA logic", "<span class='warn'>Search summary</span>", "JFP/VUMC/UNC"],["RF/CCP/ANCA, percentages", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "anacheck"]], "qc")}
` }
]
});
