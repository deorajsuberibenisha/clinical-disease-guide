/* Prurigo nodularis — NEW (batch N-164, 22 Dec 2026). Related: generalised-pruritus, lichen-simplex-chronicus, eczema, ckd-adult, hiv-adult, depression-adult, scabies-adult, dermatitis-herpetiformis, asteatotic-eczema. Sources (search summaries): 2025 systematic review/meta-analysis (PMC12126366): FDA-approved biologics dupilumab (IL-4/13, 2022) and nemolizumab (IL-31, 2024); dupilumab preferred first-line systemic; phototherapy and thalidomide alternatives with less clearance/more safety concerns. 2025 emerging therapies review: JAK inhibitors for refractory; nemolizumab EU approval 2025; Th2 and neuroimmune pathogenesis. Guideline Central: no US formal guideline; 2021 expert consensus; associations with mental health, endocrine, cardiovascular and renal disease. Topical steroids under occlusion, intralesional steroid, gabapentinoids, workup list recalled, marked. Calculator: pncheck. */
registerPage({
id: "prurigo-nodularis",
title: "Prurigo nodularis",
subtitle: "Prurigo nodularis is chronic itch with many firm, itchy nodules, mostly on the arms, legs and trunk, caused by long-term scratching. Look for an underlying cause such as eczema, kidney or liver disease, HIV, diabetes, thyroid disease or depression. Treat the itch-scratch cycle with potent topical steroids, emollients and phototherapy, and add systemic treatment, including the newer biologics, for severe disease.",
age: "Adults, older adults", specs: ["derm","medicine"],
keywords: ["prurigo nodularis","nodular prurigo","chronic prurigo","itchy nodules","picker's nodules","itch scratch cycle","dupilumab","nemolizumab"],
related: ["generalised-pruritus","lichen-simplex-chronicus","eczema","ckd-adult","hiv-adult","depression-adult","scabies-adult","dermatitis-herpetiformis","asteatotic-eczema"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Neuroimmune Th2-driven chronic itch;${r(1,2)} dupilumab is the preferred first-line systemic drug where available;${r(1)} associated with renal, endocrine and mental health disease.${r(3)}</p>
<div class="glance">
<div><h4>Nodules</h4><p>Firm, excoriated.</p></div>
<div><h4>Spares</h4><p>Mid-back ("butterfly").</p></div>
<div><h4>Look for</h4><p>CKD, liver, HIV.</p></div>
<div><h4>Topical</h4><p>Potent steroid, occlusion.</p></div>
<div><h4>Next</h4><p>Phototherapy, gabapentin.</p></div>
<div><h4>Severe</h4><p>Biologics.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Biologics are not available in Bhutan; mainstays are potent topical or intralesional steroids, emollients, sedating antihistamines at night, gabapentin and treating the underlying cause ${LB.loc()}. Phototherapy is limited — refer to dermatology at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Chronic prurigo is itch for ≥ 6 weeks with scratch-induced nodules. It has a major effect on sleep and mood.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Neural sensitisation and Th2/IL-31 inflammation amplify itch; scratching thickens skin and increases nerve fibres.${r(2)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No formal US guideline exists; positioning of phototherapy vs systemic drugs varies by access.${r(3)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Symmetrical firm dome-shaped nodules 0.5–2 cm on extensor limbs and trunk, excoriated, hyperpigmented in dark skin.</li><li>Intense itch, often worse at night; middle of back spared.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Scabies (nodular), lichen simplex, hypertrophic lichen planus, pemphigoid nodularis, dermatitis herpetiformis, insect bite reactions, keratoacanthoma/SCC (single).</p>
` },

{ id: "invest", title: "Investigations (find the cause)", html: `
<ul><li>FBC, renal and liver function, glucose/HbA1c, TSH, ferritin, HIV, hepatitis B/C serology ${LB.exp()}.</li><li>Biopsy if atypical; scabies scraping if burrows.</li></ul>
` },

{ id: "staging", title: "Itch and cause checker", html: `
<p>Tick findings: the tool lists workup and treatment steps.</p>
<div class="calc" data-calc="pncheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Explain itch-scratch cycle; keep nails short, cover lesions; emollients.</li><li>Potent topical steroid (± occlusion) or intralesional triamcinolone; topical calcineurin inhibitors ${LB.exp()}.</li><li>Phototherapy (narrowband UVB).${r(1)}</li><li>Systemic: gabapentin/pregabalin, low-dose antidepressants, methotrexate/ciclosporin; dupilumab or nemolizumab where available.${r(1,2)}</li><li>Treat cause (dialysis adequacy, cholestasis, HIV therapy, depression).</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("gabapentin")}; ${dr("cetirizine")} or sedating antihistamine at night; ${dr("methotrexate")} (specialist); ${dr("amitriptyline")} for neuropathic itch.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>CKD/dialysis: gabapentin dose reduction; check dialysis adequacy.</li><li>Elderly: avoid excessive sedation.</li><li>HIV: often responds to ART.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Dialysis patient with nodules", "Gabapentin low dose post-dialysis, emollients, steroids"],["Depression, sleeplessness", "Treat mood; mirtazapine may help itch and sleep"],["Not improving after 3 months topical", "Dermatology: phototherapy/systemic"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Secondary infection, scarring, pigment change, insomnia, depression.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review every 4–8 weeks; itch score (0–10) to track response.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Itchy nodules", [F.s("Exclude scabies; screen for cause"), F.a, F.s("Emollient + potent topical/intralesional steroid"), F.a, F.d("Controlled at 8–12 weeks?"), F.b([["Yes", F.e("Taper, maintain")], ["No", F.e("Phototherapy, gabapentinoid, systemic/biologic")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Weak steroid creams", "No effect on thick nodules", "Potent/occlusion/intralesional"],["No systemic workup", "Missed CKD/HIV/liver disease", "Screen"],["Ignoring mental health", "Persistent scratching", "Assess mood, sleep"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic spared area?", "Mid-upper back (butterfly sign).")}
${qa("Intern/MO", "Three underlying associations?", "CKD, liver disease, HIV (also atopy, diabetes, depression).")}
${qa("Specialist", "Two approved biologics?", "Dupilumab and nemolizumab.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Biologics for prurigo nodularis: systematic review and meta-analysis 2025 (PMC12126366) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12126366" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Emerging therapies in the treatment of prurigo, 2025 (via search summary). <a href="https://iris.unibs.it/retrieve/fadf52e8-4d90-413e-994a-55b009b8c8a5/2025%20Emerging%20therapies%20in%20the%20treatment%20of%20prurigo.pdf" target="_blank" rel="noopener">UniBS</a></li>
<li id="ref-3">Guideline Central. Prurigo nodularis: what's changed (via search summary). <a href="https://www.guidelinecentral.com/insights/prurigo-nodularis-whats-changed/" target="_blank" rel="noopener">Guideline Central</a></li>
<li id="ref-4">Prurigo nodularis: new insights into pathogenesis and novel therapeutics (PubMed 38345154) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/38345154/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Biologics, pathogenesis, associations", "<span class='warn'>Search summary</span>", "PMC/reviews"],["Topical/intralesional regimens, workup", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "pncheck"]], "qc")}
` }
]
});
