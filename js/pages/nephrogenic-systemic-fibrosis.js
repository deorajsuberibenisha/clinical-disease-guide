/* Nephrogenic systemic fibrosis and gadolinium safety — NEW (batch N-400, 22 Dec 2026). Related: ckd-adult, dialysis-adult, aki-adult, systemic-sclerosis, morphoea, scleroderma-ctd, kidney-transplant-adult, ckd-child, eosinophilic-fasciitis, ckd-mineral-bone-disorder. Sources (search summaries): Woolen et al., JAMA Intern Med 2020 meta-analysis (PMC7873723 — group II pooled incidence 0%, upper bound 0.07%); Weinreb et al., ACR–NKF consensus, Radiology 2021 (PubMed 33170103 — at-risk definition, group I contraindicated in CKD 4–5, eGFR 30–59 no precautions, AKI caution); 2011 systematic review of 370 cases; Cleveland Clinic; VA ESP report; StatPearls NBK559370. Agent lists, clinical features, biopsy, treatment and dialysis timing recalled, marked. Calculator: nsfcalc. */
registerPage({
id: "nephrogenic-systemic-fibrosis",
title: "Nephrogenic systemic fibrosis and gadolinium safety",
subtitle: "Reviews and ACR–NKF consensus (via search summary): meta-analysis of 16 studies (4,931 CKD stage 4–5 patients) — pooled NSF incidence with group II agents 0% (upper bound 0.07%); withholding indicated contrast may cause more harm than NSF risk; 2011 systematic review of 370 biopsy-confirmed cases — 99% of verified exposures group I agents; all with known kidney function were on dialysis, eGFR under 30 or AKI; ACR at-risk: eGFR under 30 not on dialysis, any dialysis, AKI; group I agents contraindicated in CKD 4–5 — use group II if needed; eGFR 30–59 stable — no special precautions; rare stage 3 reports; in AKI do not rely on eGFR. Recalled: group I — gadodiamide, gadopentetate, gadoversetamide (linear); group II — gadobutrol, gadoterate, gadoteridol, gadobenate; NSF features — skin thickening and hardening of limbs (peau d'orange, woody induration), joint contractures, yellow scleral plaques, internal organ fibrosis; onset days–months after exposure; diagnosis — deep skin biopsy (CD34+ fibrocytes) plus clinical criteria; no proven treatment — improve kidney function (transplant), physiotherapy; dialysis soon after gadolinium for dialysis patients sometimes advised; use lowest dose, avoid repeat doses.",
age: "Adults with advanced kidney disease or AKI", specs: ["neph","derm","medicine"],
keywords: ["nephrogenic systemic fibrosis","nsf","gadolinium kidney disease","gadolinium contrast ckd","nephrogenic fibrosing dermopathy","mri contrast dialysis","group ii gadolinium","skin hardening dialysis","gadolinium safety"],
related: ["ckd-adult","dialysis-adult","aki-adult","systemic-sclerosis","morphoea","scleroderma-ctd","kidney-transplant-adult","ckd-child","eosinophilic-fasciitis","ckd-mineral-bone-disorder"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Nephrogenic systemic fibrosis is a rare, disabling hardening of the skin and tissues seen almost only after older (group I) gadolinium MRI contrast in people with eGFR under 30, on dialysis or with acute kidney injury; with modern group II agents the risk is close to zero, so needed contrast MRI should not be withheld — use a group II agent at the lowest dose, avoid repeat doses, and in dialysis patients consider dialysis soon after; NSF presents as woody, thickened skin of the limbs with joint contractures.${r(1,2)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Group I gadolinium.</p></div>
<div><h4>At risk</h4><p>eGFR &lt; 30, AKI.</p></div>
<div><h4>Group II</h4><p>Risk ~0.</p></div>
<div><h4>Skin</h4><p>Woody, tight.</p></div>
<div><h4>Biopsy</h4><p>Deep skin.</p></div>
<div><h4>Treat</h4><p>Kidney, physio.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, MRI with contrast is done at JDWNRH; check creatinine/eGFR before gadolinium in patients with CKD, dialysis or AKI, use group II agents, and coordinate dialysis timing with the nephrology unit ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>First described in 2000; cases almost disappeared after restriction of group I agents (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Free gadolinium released from less stable chelates in patients with poor clearance deposits in tissues and triggers circulating fibrocytes to cause fibrosis of skin, fascia and organs.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Need for eGFR screening before group II agents and post-contrast dialysis are debated.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Symmetric skin thickening, induration and pain of legs and arms (sparing face).</li><li>Peau d'orange, plaques, joint contractures, reduced mobility.</li><li>Yellow scleral plaques; fibrosis of muscles, heart, lungs.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Systemic sclerosis", "Face/hands, Raynaud, autoantibodies"],["Eosinophilic fasciitis", "Eosinophilia, groove sign"],["Scleromyxoedema", "Paraprotein, face involvement"],["Lipodermatosclerosis", "Lower legs, venous disease"],["Calciphylaxis", "Painful ulcers, necrosis"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>History of gadolinium exposure and kidney function at the time.</li><li>Deep skin biopsy (fibrosis, CD34+ fibrocytes).</li><li>Exclude scleroderma (autoantibodies), eosinophilia, paraprotein.</li></ul>
` },

{ id: "staging", title: "Gadolinium safety tool", html: `
<p>Enter eGFR and context: the tool advises on contrast use.</p>
<div class="calc" data-calc="nsfcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Prevention: avoid group I agents in at-risk patients; use group II at lowest dose; consider non-contrast alternatives only when equally informative.${r(1,2)}</li><li>Dialysis patients: schedule dialysis soon after contrast if practical.</li><li>Established NSF: improve kidney function (transplant can help), physiotherapy, pain control.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No proven drug therapy; various agents tried in case series.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>AKI: eGFR unreliable — treat as at-risk.</li><li>Children/neonates with immature kidneys: use group II agents cautiously.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["eGFR 20 needs contrast MRI for cancer staging", "Group II agent, lowest dose"],["Dialysis patient after gadolinium", "Dialysis soon after if feasible"],["Skin hardening years after many MRIs in CKD", "Biopsy, dermatology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Contractures, disability, death from organ fibrosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Physiotherapy, dermatology, nephrology.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Gadolinium MRI requested", [F.s("Check risk: eGFR < 30, dialysis, AKI"), F.a, F.d("At risk?"), F.b([["Yes", F.e("Group II, lowest dose, dialysis timing")], ["No", F.e("Proceed normally")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Withholding essential contrast MRI", "Missed diagnosis", "Group II risk near zero"],["Using group I agent in CKD 4–5", "NSF risk", "Group II only"],["Relying on eGFR in AKI", "Underestimated risk", "Treat as at-risk"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What triggers NSF?", "Gadolinium contrast in severe kidney impairment.")}
${qa("Intern/MO", "Who is at risk?", "eGFR < 30, dialysis, AKI.")}
${qa("Specialist", "Risk with group II agents?", "Near zero (pooled 0%, upper bound 0.07%).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Weinreb JC et al. Use of intravenous gadolinium-based contrast media in kidney disease: ACR–NKF consensus (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/33170103/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Woolen SA et al. Risk of NSF with group II GBCAs in CKD 4–5: meta-analysis (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7873723" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Risk groups, group I vs II, incidence", "<span class='warn'>Search summary</span>", "ACR–NKF/meta-analysis"],["Clinical features, biopsy, treatment", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "nsfcalc"]], "qc")}
` }
]
});
