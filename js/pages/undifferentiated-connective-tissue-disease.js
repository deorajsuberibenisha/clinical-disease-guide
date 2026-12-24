/* Undifferentiated connective tissue disease (UCTD) — NEW (batch N-312, 22 Dec 2026). Related: sle-adult, mixed-connective-tissue-disease, sjogren-syndrome, raynaud-phenomenon, systemic-sclerosis, scleroderma-ctd, lupus-pregnancy, ra-adult, cutaneous-lupus, myositis-adult. Sources (search summaries): UCTD comprehensive review (Curr Rheumatol Rep 2023, qxmd 36884206 — HCQ, NSAID, low-dose prednisone; no approved therapy); HSS UCTD in depth (20–40% evolve, 50–60% remain; highest evolution 3–5 years; 10–20% remit; up to a quarter of rheumatology patients); StatPearls NBK572061; Hungarian review (PubMed 19403430 — 30–40% within 5 years); Bulgarian/Spanish cohorts (34% at 5 y; 14% at 11 y). Predictive antibodies, monitoring, pregnancy recalled, marked. Calculator: uctdcalc. */
registerPage({
id: "undifferentiated-connective-tissue-disease",
title: "Undifferentiated connective tissue disease (UCTD)",
subtitle: "Systemic autoimmune signs and symptoms (Raynaud's, arthralgia/arthritis, sicca, rash, photosensitivity, mouth ulcers, fatigue) with positive autoantibodies (usually ANA), not meeting classification criteria for any defined CTD (via search summary). Course (via search summary): Common: up to a quarter of rheumatology patients; 20–40% evolve to a defined CTD (mostly SLE, also Sjögren's, systemic sclerosis, RA), most often within 3–5 years; 50–60% remain undifferentiated; 10–20% remit; Recalled: anti-dsDNA, anti-Sm, anti-Ro and anticardiolipin predict evolution to SLE; stable UCTD rarely has major organ involvement; Management (via search summary): like mild autoimmune disease, with hydroxychloroquine, NSAIDs and low-dose prednisolone; no UCTD-specific approved therapy. Recalled: annual review for new features, FBC, urinalysis, complement and antibodies; sun protection; pregnancy counselling (anti-Ro).",
age: "Adults (women 30–50)", specs: ["rheum"],
keywords: ["undifferentiated connective tissue disease","UCTD","positive ANA with symptoms","Raynaud arthralgia sicca","incomplete lupus","evolution to SLE","hydroxychloroquine mild autoimmune","anti-Ro pregnancy counselling","annual autoantibody review","fatigue photosensitivity mouth ulcers","stable UCTD prognosis","early connective tissue disease"],
related: ["sle-adult","mixed-connective-tissue-disease","sjogren-syndrome","raynaud-phenomenon","systemic-sclerosis","scleroderma-ctd","lupus-pregnancy","ra-adult","cutaneous-lupus","myositis-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A patient with Raynaud's, joint pains, sicca or rash and a positive ANA who does not meet criteria for lupus or another CTD has UCTD — most stay mild (only 20–40% evolve, usually within 3–5 years), so treat symptoms (hydroxychloroquine, NSAIDs, short low-dose steroid), review yearly for new features and organ involvement, and counsel on pregnancy if anti-Ro positive.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Definition</h4><p>CTD features, no criteria.</p></div>
<div><h4>Lab</h4><p>ANA+.</p></div>
<div><h4>Evolve</h4><p>20–40%.</p></div>
<div><h4>When</h4><p>First 3–5 years.</p></div>
<div><h4>Rx</h4><p>HCQ, NSAID.</p></div>
<div><h4>Review</h4><p>Yearly.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ANA is available at JDWNRH; extended antibody panels may need referral; hydroxychloroquine is available — arrange annual eye screening on long-term use ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common in rheumatology clinics ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Early or forme fruste systemic autoimmunity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Classification criteria; evolution rates.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Raynaud's, arthralgia, sicca, rash, ulcers, fatigue, low-grade fever.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>SLE, MCTD, Sjögren's, fibromyalgia with incidental ANA, viral arthritis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ANA pattern, ENA, dsDNA, complement, FBC, urinalysis, CK, RF/CCP, capillaroscopy.</li></ul>
` },

{ id: "staging", title: "UCTD tool", html: `
<p>Enter features: the tool estimates evolution risk.</p>
<div class="calc" data-calc="uctdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Symptom-based; monitor.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("hydroxychloroquine")}; ${dr("prednisolone")} low dose short-term.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: anti-Ro → fetal heart monitoring.</li><li>Older adults: consider drug-induced.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["ANA 1:80, fatigue only", "Not UCTD — likely incidental"],["New proteinuria", "Reassess for SLE"],["Anti-Ro positive planning pregnancy", "Counsel; HCQ"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Evolution to SLE/SSc, rarely organ involvement.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12 monthly review with bloods and urine.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("ANA+ with CTD features", [F.s("Apply SLE/SSc/Sjögren criteria"), F.a, F.d("Meets criteria?"), F.b([["Yes", F.e("Defined CTD")], ["No", F.e("UCTD — HCQ, annual review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling SLE too early", "Anxiety, overtreatment", "Use criteria"],["Ignoring low-titre ANA context", "Overdiagnosis", "Clinical features"],["No follow-up", "Missed evolution", "Annual review"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key antibody?", "ANA.")}
${qa("Intern/MO", "Evolution rate?", "20–40%.")}
${qa("Specialist", "Common evolution?", "SLE.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">UCTD comprehensive review (via search summary). <a href="https://qxmd.com/r/36884206" target="_blank" rel="noopener">Curr Rheumatol Rep</a></li>
<li id="ref-2">HSS. UCTD in depth (via search summary). <a href="https://www.hss.edu/health-library/conditions-and-treatments/undifferentiated-connective-tissue-disease-in-depth" target="_blank" rel="noopener">HSS</a></li>
<li id="ref-3">StatPearls UCTD (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK572061" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, evolution, treatment", "<span class='warn'>Search summary</span>", "Reviews"],["Predictors, pregnancy", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "uctdcalc"]], "qc")}
` }
]
});
