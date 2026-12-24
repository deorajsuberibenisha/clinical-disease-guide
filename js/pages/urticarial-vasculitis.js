/* Urticarial vasculitis — NEW (batch N-332, 22 Dec 2026). Related: urticaria, chronic-inducible-urticaria, cutaneous-small-vessel-vasculitis, sle-adult, hereditary-angioedema, cryoglobulinaemic-vasculitis, vasculitis-adult, uveitis, copd-adult, drug-eruptions. Sources (search summaries): Urticarial vasculitis reviews (PMC11748462 — normo vs hypocomplementaemic; no formal guidelines; steroids effective but relapse on taper; PMC4616327 — hypocomplementaemic associated with SLE; PubMed 35396080 — anti-C1q, McDuffie syndrome; Medscape — antihistamines ineffective in hypocomplementaemic; colchicine, HCQ, dapsone; PMC8243153 — rituximab, omalizumab, IL-1 inhibitors). Lesion duration, burning, bruising, systemic features recalled, marked. Calculator: uvcalc. */
registerPage({
id: "urticarial-vasculitis",
title: "Urticarial vasculitis",
subtitle: "A small-vessel vasculitis presenting as long-lasting wheals that show leukocytoclastic vasculitis on biopsy (via search summary). Types (via search summary): Normocomplementaemic: usually skin-limited; Hypocomplementaemic: anti-C1q, systemic (McDuffie syndrome) and associated with SLE; Treatment (via search summary): No formal guidelines; Steroids work but relapse on taper; antihistamines are often ineffective; Colchicine, hydroxychloroquine or dapsone; biologics (omalizumab, rituximab, IL-1 inhibitors) for refractory disease; Recalled lesion features: Last more than 24 hours, burn more than itch, leave bruising or hyperpigmentation; Arthralgia, abdominal pain, angioedema, COPD-like lung disease and eye inflammation in the hypocomplementaemic form; Check C3, C4, C1q and ANA;",
age: "Adults (40s); women", specs: ["derm","rheum"],
keywords: ["urticarial vasculitis","wheals lasting more than 24 hours","burning hives bruising","hypocomplementaemic urticarial vasculitis","anti-C1q antibodies","McDuffie syndrome","normocomplementaemic urticarial vasculitis","SLE urticarial lesions","skin biopsy leukocytoclastic","hydroxychloroquine dapsone colchicine","omalizumab refractory","chronic urticaria mimic"],
related: ["urticaria","chronic-inducible-urticaria","cutaneous-small-vessel-vasculitis","sle-adult","hereditary-angioedema","cryoglobulinaemic-vasculitis","vasculitis-adult","uveitis","copd-adult","drug-eruptions"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">"Hives" that last more than 24 hours, burn rather than itch and leave bruising suggest urticarial vasculitis: biopsy a lesion, check complement (C3, C4, C1q) and ANA, look for SLE and systemic involvement in the hypocomplementaemic form, and treat with antihistamines plus hydroxychloroquine, colchicine or dapsone, using short steroid courses or biologics for refractory disease.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Wheal</h4><p>&gt; 24 h.</p></div>
<div><h4>Feel</h4><p>Burning.</p></div>
<div><h4>Leaves</h4><p>Bruise.</p></div>
<div><h4>Test</h4><p>Biopsy, C3/C4.</p></div>
<div><h4>Low C</h4><p>Think SLE.</p></div>
<div><h4>Treat</h4><p>HCQ, dapsone.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, complement and ANA are available at JDWNRH; anti-C1q requires referral; biopsy persistent 'urticaria' ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~5–10% of chronic urticaria patients biopsied (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Immune complexes, complement activation, mast cell degranulation and vasculitis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No formal treatment algorithm.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Wheals, purpura, angioedema, arthralgia, abdominal pain, dyspnoea, eye inflammation.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Chronic spontaneous urticaria, Schnitzler syndrome, SLE, serum sickness, CAPS.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Skin biopsy, C3, C4, C1q, anti-C1q, ANA, dsDNA, urinalysis, FBC, ESR, hepatitis serology.</li></ul>
` },

{ id: "staging", title: "Urticarial vasculitis tool", html: `
<p>Enter details: the tool assesses likelihood.</p>
<div class="calc" data-calc="uvcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stepwise; treat associated disease.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("cetirizine")}; ${dr("hydroxychloroquine")}; ${dr("colchicine")}; dapsone; ${dr("prednisolone")} short courses.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: HCQ safe.</li><li>Smokers with HUVS: COPD risk — stop smoking.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Hives not responding to 4× antihistamine", "Biopsy"],["Low C1q, arthritis, haematuria", "SLE workup"],["Steroid-dependent", "HCQ/dapsone/biologic"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>SLE, COPD/emphysema, glomerulonephritis, uveitis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Urinalysis, complement every 3–6 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Wheals > 24 h with bruising", [F.s("Biopsy + complement"), F.a, F.d("Hypocomplementaemic?"), F.b([["Yes", F.e("Systemic/SLE workup; HCQ")], ["No", F.e("Antihistamine + colchicine/dapsone")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Called chronic urticaria", "Missed SLE", "Ask duration, bruising"],["Long-term steroids", "Toxicity", "Steroid-sparing"],["No complement", "Missed HUVS", "Check C3/C4"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Lesion duration?", "> 24 hours.")}
${qa("Intern/MO", "Key blood test?", "Complement.")}
${qa("Specialist", "Antibody?", "Anti-C1q.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Urticarial vasculitis review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11748462/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Urticarial vasculitis (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4616327/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Biologics in urticarial vasculitis (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8243153/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Types, treatment", "<span class='warn'>Search summary</span>", "Reviews"],["Lesion features", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "uvcalc"]], "qc")}
` }
]
});
