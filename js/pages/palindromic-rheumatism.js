/* Palindromic rheumatism — NEW (batch N-332, 22 Dec 2026). Related: ra-adult, acute-monoarthritis-approach, gout-adult, cppd-pseudogout, reactive-arthritis, polyarthritis-approach, psoriatic-arthritis, spondyloarthritis-adult, sle-adult, septic-arthritis-adult. Sources (search summaries): PR perspective (Front Med 2021 — most evolve to chronic disease, RA most common); Nat Rev Rheumatol 2019 (PR review); The Rheumatologist (anti-CCP risk marker; positivity variable, Taiwan 13%); Gonzalez-Lopez J Rheumatol 2000 (antimalarials decreased progression); J Rheumatol 2012 editorial (HCQ may prevent transition — hypothesis); RMD Open 2026 Sahin (flare joints and later RA). Joint distribution, differentials, NSAIDs, csDMARDs recalled, marked. Calculator: palincalc. */
registerPage({
id: "palindromic-rheumatism",
title: "Palindromic rheumatism",
subtitle: "Recurrent, sudden attacks of joint and periarticular inflammation lasting hours to days, with complete resolution between attacks (via search summary). Course and risk (via search summary): many patients progress to chronic disease, mostly RA; anti-CCP positivity is common and predicts progression. Treatment (via search summary): antimalarials (hydroxychloroquine) were associated with less progression in observational data. Recalled: Attacks affect one or a few joints (MCP, wrist, knee) with redness, swelling and pain, peaking within hours; Differentials: gout, pseudogout, reactive arthritis; NSAIDs for attacks; methotrexate or sulfasalazine if frequent or anti-CCP-positive with persistent synovitis;",
age: "Adults (30s–50s)", specs: ["rheum"],
keywords: ["palindromic rheumatism","recurrent episodic arthritis","attacks hours to days","complete resolution between attacks","anti-CCP palindromic","progression to rheumatoid arthritis","hydroxychloroquine palindromic","periarticular swelling attack","intermittent monoarthritis","pre-rheumatoid arthritis","NSAIDs flares","ultrasound synovitis"],
related: ["ra-adult","acute-monoarthritis-approach","gout-adult","cppd-pseudogout","reactive-arthritis","polyarthritis-approach","psoriatic-arthritis","spondyloarthritis-adult","sle-adult","septic-arthritis-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sudden attacks of a red, swollen, painful joint or finger that peak within hours, settle completely within a few days and recur — with normal joints between attacks — suggest palindromic rheumatism: exclude crystals and infection, check anti-CCP and RF (predict progression to RA), treat attacks with NSAIDs, and consider hydroxychloroquine (or other DMARDs) for frequent or seropositive disease.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Attack</h4><p>Hours–days.</p></div>
<div><h4>Between</h4><p>Normal.</p></div>
<div><h4>Exclude</h4><p>Gout, sepsis.</p></div>
<div><h4>Marker</h4><p>Anti-CCP.</p></div>
<div><h4>Risk</h4><p>RA later.</p></div>
<div><h4>Treat</h4><p>HCQ.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, anti-CCP and RF are available at JDWNRH; joint aspiration during an attack helps exclude gout and sepsis ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon; often under-recognised (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Transient inflammation; autoimmunity (ACPA) in many — pre-RA phase.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>HCQ effect size.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Abrupt monoarthritis or periarthritis, finger pad swelling, nodules rarely.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Gout, CPPD, reactive arthritis, intermittent hydrarthrosis, FMF.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>RF, anti-CCP, CRP during attack, uric acid, joint aspirate, ultrasound.</li></ul>
` },

{ id: "staging", title: "PR tool", html: `
<p>Enter details: the tool estimates progression risk.</p>
<div class="calc" data-calc="palincalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Attack relief; risk-based DMARD.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ibuprofen")} or ${dr("diclofenac")}; ${dr("hydroxychloroquine")}; ${dr("methotrexate")} / ${dr("sulfasalazine")} if persistent.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Anti-CCP positive: closer monitoring.</li><li>Pregnancy: HCQ compatible.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Hot knee, first attack", "Aspirate; exclude sepsis/crystals"],["Attacks monthly, anti-CCP+", "HCQ; rheumatology"],["Persistent synovitis develops", "Treat as RA"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Progression to RA (most common), other CTD.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Rheumatology every 3–6 months; symptom diary.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Recurrent self-limiting joint attacks", [F.s("Exclude crystal/sepsis"), F.a, F.d("Anti-CCP positive or frequent?"), F.b([["Yes", F.e("HCQ; monitor for RA")], ["No", F.e("NSAIDs for attacks")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelled gout without crystals", "Wrong therapy", "Aspirate"],["No anti-CCP", "Missed risk", "Test"],["Discharge from follow-up", "Missed RA", "Monitor"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Attack duration?", "Hours to days.")}
${qa("Intern/MO", "Predictor of RA?", "Anti-CCP.")}
${qa("Specialist", "Drug that may reduce progression?", "Hydroxychloroquine.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">PR perspective (via search summary). <a href="https://frontiersin.org/articles/10.3389/fmed.2021.657983/full" target="_blank" rel="noopener">Frontiers</a></li>
<li id="ref-2">PR review (via search summary). <a href="https://link.springer.com/10.1038/s41584-019-0308-5" target="_blank" rel="noopener">Nat Rev Rheumatol</a></li>
<li id="ref-3">Antimalarials and PR progression (via search summary). <a href="https://www.jrheum.org/content/jrheum/39/10/1912.full.pdf" target="_blank" rel="noopener">J Rheumatol</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Progression, anti-CCP, HCQ", "<span class='warn'>Search summary</span>", "Reviews"],["Features, DMARDs", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "palincalc"]], "qc")}
` }
]
});
