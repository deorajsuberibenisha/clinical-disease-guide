/* Polymyalgia rheumatica — NEW (batch N-185, 22 Dec 2026). Related: pmr-gca-adult, giant-cell-arteritis, ra-adult, shoulder-adult, myositis-adult, long-term-steroid-therapy, osteoporosis-adult, myeloma-adult, thyroid-adult. Sources (search summaries): Dejaco C, et al. 2015 EULAR/ACR recommendations for management of PMR (Ann Rheum Dis 74:1799; ACR PDF and discussion; UB/Unito repositories): first collaborative EULAR–ACR PMR guidance; taper to 10 mg/day prednisone equivalent within 4–8 weeks; relapse — return to pre-relapse dose and taper over 4–8 weeks; J Intern Med 2022 review (PMC9796644): starting 12.5–20(25) mg/day; &gt; 50% cannot taper; 2012 EULAR/ACR provisional classification — age ≥ 50, bilateral shoulder aching, abnormal CRP/ESR, morning stiffness &gt; 45 min (2), hip pain/limited ROM (1), absence of RF/ACPA (2), no other joint pain (1); ≥ 4 without US, ≥ 5 with US. EULAR 2025 update (Cardiff ORCA). Below 10 mg taper by 1 mg every 4 weeks, methotrexate early in high relapse risk, sarilumab/tocilizumab, IM methylprednisolone alternative, mimics screen (myeloma, CK, TSH, RF/ACPA), GCA symptoms, bone protection recalled, marked. Calculator: pmrcalc. */
registerPage({
id: "polymyalgia-rheumatica",
title: "Polymyalgia rheumatica",
subtitle: "Polymyalgia rheumatica is an inflammatory condition of people over 50. It causes bilateral shoulder and hip-girdle pain and morning stiffness lasting over 45 minutes, with raised ESR/CRP, and responds dramatically to low-dose glucocorticoids. Exclude mimics first (late-onset RA, malignancy, infection, myositis, hypothyroidism) and screen for coexisting giant cell arteritis. EULAR/ACR 2015 recommends prednisolone 12.5–25 mg daily, tapered to 10 mg within 4–8 weeks and then slowly over at least a year, with bone protection.",
age: "Over 50 (peak 70s), women 2:1", specs: ["rheum","medicine"],
keywords: ["polymyalgia rheumatica","PMR","shoulder girdle pain elderly","morning stiffness","hip girdle pain","raised ESR elderly","prednisolone 15 mg","EULAR ACR PMR","PMR classification criteria","steroid taper PMR","methotrexate PMR","PMR mimics"],
related: ["pmr-gca-adult","giant-cell-arteritis","ra-adult","shoulder-adult","myositis-adult","long-term-steroid-therapy","osteoporosis-adult","myeloma-adult","thyroid-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">2012 classification: age ≥ 50, bilateral shoulder aching, raised CRP/ESR, score ≥ 4;${r(2)} prednisolone 12.5–25 mg, taper to 10 mg in 4–8 weeks;${r(1)} &gt; 50% struggle to taper.${r(2)}</p>
<div class="glance">
<div><h4>Age</h4><p>&gt; 50.</p></div>
<div><h4>Pain</h4><p>Shoulders + hips.</p></div>
<div><h4>Stiffness</h4><p>&gt; 45 min.</p></div>
<div><h4>Bloods</h4><p>ESR/CRP ↑.</p></div>
<div><h4>Treat</h4><p>Pred 12.5–25 mg.</p></div>
<div><h4>Watch</h4><p>GCA, mimics.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Before starting steroids, check FBC, ESR/CRP, calcium, creatinine, TSH, CK, RF and protein electrophoresis to exclude mimics; ask every patient about headache, jaw pain and vision (GCA) ${LB.loc()}. Lack of dramatic response within a week should prompt reconsideration of the diagnosis ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Commonest inflammatory rheumatic disease of older people; ~15–20% develop GCA ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Bursitis/synovitis of shoulders and hips (subdeltoid, trochanteric bursae) with systemic IL-6–driven inflammation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Starting dose (12.5–25 mg) and early methotrexate/IL-6 blockade differ; EULAR 2025 update.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Bilateral shoulder and hip/thigh pain and stiffness, worse in the morning, difficulty rising/dressing; fatigue, low-grade fever, weight loss; normal strength (pain limits).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Late-onset RA, myeloma/malignancy, polymyositis (weakness, high CK), hypothyroidism, rotator cuff disease, fibromyalgia, infection (endocarditis), statin myopathy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ESR/CRP, FBC, U&E, calcium, ALP, LFT, CK, TSH, protein electrophoresis, RF/ACPA, urinalysis, glucose.${r(2)}</li><li>Chest X-ray if systemic features; ultrasound shoulders/hips (bursitis) where available.</li></ul>
` },

{ id: "staging", title: "PMR classification tool", html: `
<p>Tick features: the tool scores 2012 EULAR/ACR criteria.</p>
<div class="calc" data-calc="pmrcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Prednisolone 12.5–25 mg daily (lowest effective); expect rapid response.${r(1)}</li><li>Taper to 10 mg within 4–8 weeks, then by 1 mg every 4 weeks to stop (usually ≥ 12 months).${r(1)}</li><li>Relapse: return to pre-relapse dose, taper over 4–8 weeks.${r(1)}</li><li>Methotrexate for high relapse risk or steroid side effects; IL-6 blockade (sarilumab/tocilizumab) refractory.</li><li>Bone protection; glucose/BP monitoring; steroid card.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("methotrexate")}; ${dr("alendronate")}; ${dr("calcium_carbonate")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Diabetes/osteoporosis: lower starting dose, early methotrexate.</li><li>Atypical (age &lt; 60, peripheral arthritis, very high ESR, poor response): specialist referral.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Classic PMR, no response after 1 week on 15 mg", "Rethink diagnosis — malignancy, RA, myeloma"],["PMR patient develops headache and jaw pain", "GCA — high-dose steroids, urgent referral"],["Repeated relapses below 7.5 mg", "Add methotrexate"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Relapse, steroid adverse effects (fracture, diabetes, cataract, infection), GCA.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Weeks 0, 1–3, 6, then 3-monthly in year 1: symptoms, CRP/ESR, glucose, BP, bone health.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Over 50, bilateral shoulder/hip pain + stiffness", [F.s("Bloods to exclude mimics; ask GCA symptoms"), F.a, F.d("PMR likely, no GCA?"), F.b([["Yes", F.e("Prednisolone 12.5–25 mg → slow taper + bone protection")], ["GCA features", F.e("High-dose steroids, fast-track")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Starting steroids before mimic screen", "Masks malignancy/RA", "Bloods first"],["Taper too fast", "Relapse", "1 mg/month below 10 mg"],["Ignoring GCA symptoms", "Blindness", "Ask every visit"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical sites?", "Shoulder and hip girdles.")}
${qa("Intern/MO", "Starting dose?", "Prednisolone 12.5–25 mg/day.")}
${qa("Specialist", "Steroid-sparing agent?", "Methotrexate (IL-6 blockade if refractory).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Dejaco C, et al. 2015 EULAR/ACR recommendations for PMR (Ann Rheum Dis) (via search summary). <a href="https://ard.bmj.com/content/74/10/1799.full" target="_blank" rel="noopener">ARD</a></li>
<li id="ref-2">PMR and GCA review with classification tables (J Intern Med 2022, PMC9796644) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9796644/table/joim13525-tbl-0001" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">EULAR PMR recommendations update (Ann Rheum Dis 2025; Cardiff ORCA) (via search summary). <a href="https://orca.cardiff.ac.uk/id/eprint/182608/3/PIIS0003496725043869%20%281%29.pdf" target="_blank" rel="noopener">ORCA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Taper, relapse rule, classification criteria", "<span class='warn'>Search summary</span>", "EULAR/ACR"],["Starting dose range, methotrexate, mimics", "<span class='warn'>Recalled/partial</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "pmrcalc"]], "qc")}
` }
]
});
