/* Calciphylaxis (calcific uraemic arteriolopathy) — NEW (batch N-175, 22 Dec 2026). Related: dialysis-adult, ckd-adult, hyperparathyroidism, leg-ulcer-approach, pressure-ulcer, warfarin-inr-management, sepsis-adult, palliative-care. Sources (search summaries): Clinical Kidney Journal 2025 review (Cardiff ORCA sfaf338): painful necrotic lesions from arteriolar calcification and thrombosis of subcutaneous tissue; poor evidence, varied practice. Systematic review of 16 studies: dialysis the most frequent risk factor, female sex, hyperparathyroidism, VKA use; other sources hyperphosphataemia, obesity, diabetes, dialysis &gt; 10 years; non-uraemic cases occur. US incidence 3.49/1000 patient-years in HD. 2018 meta-analysis (PMC6365410): no significant benefit from the 5 common treatments; RCTs needed. Mortality 40–60%; ~30% at 6 months, 50% at 12 months (PMC5907931). Sodium thiosulfate 25 g IV three times weekly post-HD, intensify dialysis, cinacalcet/parathyroidectomy, avoid calcium binders, biopsy risk, proximal lesions worse prognosis, hyperbaric oxygen recalled, marked. Calculator: cuacheck. */
registerPage({
id: "calciphylaxis",
title: "Calciphylaxis (calcific uraemic arteriolopathy)",
subtitle: "Calciphylaxis is a rare, often fatal disorder seen mainly in patients on dialysis. Calcification and thrombosis of small skin arterioles cause intensely painful violaceous plaques (livedo) that progress to necrotic ulcers on the thighs, abdomen or legs. Risk factors include dialysis, female sex, obesity, diabetes, warfarin, hyperphosphataemia and hyperparathyroidism. Management is multidisciplinary: pain control, wound care, sepsis prevention, stopping warfarin and calcium-based binders, controlling phosphate and PTH, and often sodium thiosulfate. Treatment evidence is weak, and early palliative care input matters.",
age: "Adults on dialysis (also non-uraemic cases)", specs: ["neph","derm","pall"],
keywords: ["calciphylaxis","calcific uraemic arteriolopathy","CUA","painful skin necrosis dialysis","livedo racemosa dialysis","sodium thiosulfate","warfarin calciphylaxis","vascular calcification skin","non-uraemic calciphylaxis"],
related: ["dialysis-adult","ckd-adult","hyperparathyroidism","leg-ulcer-approach","pressure-ulcer","warfarin-inr-management","sepsis-adult","palliative-care"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Painful necrotic skin lesions from arteriolar calcification and thrombosis;${r(1)} dialysis, female sex, hyperparathyroidism and VKA use are key risks;${r(2)} mortality ~50% at 1 year.${r(3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Dialysis.</p></div>
<div><h4>Skin</h4><p>Painful livedo → necrosis.</p></div>
<div><h4>Risk</h4><p>Warfarin, PTH, PO4.</p></div>
<div><h4>Stop</h4><p>Warfarin, calcium.</p></div>
<div><h4>Treat</h4><p>Pain, wounds, STS.</p></div>
<div><h4>Prognosis</h4><p>Poor — palliative.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Sodium thiosulfate may not be stocked; prioritise pain control, wound care, stopping warfarin and calcium binders, and intensified dialysis at JDWNRH ${LB.loc()}. Involve palliative care early ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Incidence ~3.5 per 1000 patient-years in haemodialysis; likely under-diagnosed.${r(2)}</p>
` },

{ id: "patho", title: "Risk factors", html: `
<ul><li>Dialysis, especially longer duration; female sex; obesity; diabetes.${r(2)}</li><li>Warfarin (vitamin K antagonist), calcium-based binders, high phosphate, high or very low PTH, vitamin D excess.</li><li>Hypoalbuminaemia, rapid weight loss, protein C/S deficiency, liver disease (non-uraemic) ${LB.exp()}.</li></ul>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No treatment has proven benefit in meta-analysis; biopsy use varies.${r(1,4)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Exquisitely painful indurated plaques, livedo racemosa, purpura → stellate necrotic ulcers with eschar; central/proximal (thighs, abdomen, breasts) or distal; sepsis from infected ulcers.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Warfarin skin necrosis, vasculitis, cholesterol emboli, necrotising fasciitis, PAD ulcers, nephrogenic systemic fibrosis, pressure ulcers.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Calcium, phosphate, PTH, ALP, albumin, INR, CRP; wound swabs, blood cultures.</li><li>Skin biopsy (deep incisional) if diagnosis unclear — risk of non-healing ${LB.exp()}.</li><li>Plain films/bone scan may show vascular calcification.</li></ul>
` },

{ id: "staging", title: "Calciphylaxis tool", html: `
<p>Tick features: the tool lists actions.</p>
<div class="calc" data-calc="cuacheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Pain: opioids (fentanyl/hydromorphone preferred in dialysis); neuropathic agents.</li><li>Wound care: debridement selectively, prevent infection; antibiotics for sepsis.</li><li>Stop warfarin (switch anticoagulant if needed), calcium binders and vitamin D; use non-calcium binders (sevelamer).</li><li>Control PTH (cinacalcet/parathyroidectomy); intensify dialysis.</li><li>Sodium thiosulfate IV after dialysis (commonly used, evidence weak).${r(4)}</li><li>Nutrition; palliative care, goals of care.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("sevelamer")}; sodium thiosulfate, cinacalcet (specialist, plain text); ${dr("morphine")} (use cautiously in renal failure).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Non-uraemic: obesity, liver disease, warfarin, malignancy.</li><li>Transplant candidates: high risk; review.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["HD patient on warfarin, painful thigh plaques", "Calciphylaxis — stop warfarin, PO4/PTH control, pain"],["Infected eschar with fever", "Sepsis protocol, debridement"],["Extensive proximal necrosis, frail", "Palliative goals of care"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Sepsis (main cause of death), chronic pain, amputation, depression.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Weekly wound review, bone mineral labs, pain scores; MDT (nephrology, dermatology, wound care, palliative).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Dialysis patient with painful skin lesion", [F.s("Examine: livedo, necrosis, sepsis"), F.a, F.d("Calciphylaxis likely?"), F.b([["Yes", F.e("Stop warfarin/calcium, control PO4/PTH, pain, wounds, STS, palliative")], ["No", F.e("Other ulcer causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as cellulitis only", "Delay", "Pain out of proportion"],["Continuing warfarin", "Progression", "Switch"],["Under-treating pain", "Suffering", "Strong analgesia"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Who gets calciphylaxis?", "Mainly dialysis patients.")}
${qa("Intern/MO", "Drug to stop?", "Warfarin (and calcium-based binders).")}
${qa("Specialist", "1-year mortality?", "About 50%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Calciphylaxis review. Clin Kidney J 2025 (via search summary). <a href="https://orca.cardiff.ac.uk/id/eprint/182642/1/sfaf338.pdf" target="_blank" rel="noopener">CKJ</a></li>
<li id="ref-2">Calcific uremic arteriolopathy in HD: cases and review (PMC11957343) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11957343/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Calciphylaxis review 2017 (PMC5907931) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5907931" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-4">Treatment of calciphylaxis: systematic review and meta-analysis 2018 (PMC6365410) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6365410" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, risks, incidence, mortality, evidence gap", "<span class='warn'>Search summary</span>", "CKJ/PMC"],["STS regimen, PTH, analgesia choice", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "cuacheck"]], "qc")}
` }
]
});
