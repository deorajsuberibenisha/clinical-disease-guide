/* Lichen planus pigmentosus — NEW (batch N-338, 22 Dec 2026). Related: lichen-planus, erythema-dyschromicum-perstans, melasma, frontal-fibrosing-alopecia, hyperpigmentation-approach, hepatitis-c-serology, thyroid-adult, contact-dermatitis, drug-eruptions, naevus-of-ota. Sources (search summaries): Indian clinicoetiological study of 100 patients (PMC6536068 / IDOJ 2019 — mustard oil 62%, hair dye 48%; face 54%, neck 48%); review PMC5029231 (HCV, mustard oil, amla oil, PPD implicated; associations FFA, thyroiditis, vitiligo; no temporal correlation proven); JDD 2026 cosmetic procedures review (small samples, no RCTs); isotretinoin + tacrolimus case series. Sites, triggers avoidance, differentials, tests recalled, marked. Calculator: lppcalc. */
registerPage({
id: "lichen-planus-pigmentosus",
title: "Lichen planus pigmentosus",
subtitle: "A lichenoid pigmentary disorder causing slate-grey to brown macules on the face and neck (54% and 48% in an Indian series) (via search summary). Via search summary: Associated with mustard/amla oil, hair dye (PPD) and hepatitis C, and with frontal fibrosing alopecia, thyroiditis and vitiligo; Treatment evidence is limited: topical tacrolimus, isotretinoin in case series, cosmetic procedures; Recalled: Sun-exposed sites and flexures (inversus type); mild itch; Avoid suspected triggers; photoprotection; Differentials: erythema dyschromicum perstans (trunk), melasma, Riehl melanosis (contact), drug pigmentation; Check HCV and thyroid;",
age: "Adults (30s–40s), skin types III–V; common in India", specs: ["derm"],
keywords: ["lichen planus pigmentosus","facial grey pigmentation","mustard oil pigmentation","amla oil","hair dye PPD pigmentation","lichen planus inversus","frontal fibrosing alopecia association","hepatitis C lichen","Riehl melanosis differential","melasma differential","tacrolimus pigmentation","photoprotection"],
related: ["lichen-planus","erythema-dyschromicum-perstans","melasma","frontal-fibrosing-alopecia","hyperpigmentation-approach","hepatitis-c-serology","thyroid-adult","contact-dermatitis","drug-eruptions","naevus-of-ota"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Slate-grey to brown flat patches on the face, neck or skin folds of a person with brown skin — often using mustard or amla oil or hair dye — suggest lichen planus pigmentosus: stop suspected oils and dyes, use strict sun protection, check hepatitis C and thyroid, look for frontal hairline loss, and try topical tacrolimus; improvement is slow.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Look</h4><p>Slate-grey patches.</p></div>
<div><h4>Site</h4><p>Face, neck, folds.</p></div>
<div><h4>Triggers</h4><p>Oils, hair dye.</p></div>
<div><h4>Check</h4><p>HCV, thyroid.</p></div>
<div><h4>Treat</h4><p>Tacrolimus.</p></div>
<div><h4>Protect</h4><p>Sunscreen.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, mustard oil massage and hair dyes are common — ask about them in facial pigmentation; hydroquinone is ineffective for this dermal pigment ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common in India and the Middle East (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Interface dermatitis with dermal melanophages.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Relationship to EDP.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Diffuse, reticulate or blotchy grey-brown macules, mild itch.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>EDP, melasma, Riehl melanosis, drug pigmentation, Addison.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>HCV, TSH; biopsy if uncertain; patch test if contact suspected.</li></ul>
` },

{ id: "staging", title: "LPP tool", html: `
<p>Enter details: the tool suggests steps.</p>
<div class="calc" data-calc="lppcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Avoid triggers; photoprotection; topical treatment.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Topical tacrolimus 0.1%; short topical steroids for itch.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Women with FFA: dermatology for hair loss.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Frontal hairline receding", "FFA association"],["Uses hair dye", "Stop; patch test"],["HCV positive", "Treat HCV"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Persistent pigmentation, psychological impact.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3–6 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Grey facial pigmentation", [F.s("Ask oils, dyes, drugs"), F.a, F.d("LPP pattern?"), F.b([["Yes", F.e("Stop triggers; tacrolimus; sunscreen")], ["No", F.e("Melasma/other")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Hydroquinone", "No effect", "Dermal pigment"],["Missing triggers", "Persistence", "Ask"],["Missing FFA", "Scarring alopecia", "Look at hairline"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Colour?", "Slate-grey.")}
${qa("Intern/MO", "Trigger?", "Mustard oil, hair dye.")}
${qa("Specialist", "Hair association?", "Frontal fibrosing alopecia.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">LPP Indian study (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6536068/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">LPP review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5029231/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Cosmetic procedures for LPP (via search summary). <a href="https://jddonline.com/articles/dermatology/S1545961626P9209X" target="_blank" rel="noopener">JDD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Triggers, sites", "<span class='warn'>Search summary</span>", "Studies"],["Treatment", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "lppcalc"]], "qc")}
` }
]
});
