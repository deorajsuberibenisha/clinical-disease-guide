/* Giant cell arteritis — NEW (batch N-185, 22 Dec 2026). Related: pmr-gca-adult, polymyalgia-rheumatica, ischaemic-optic-neuropathy, sudden-vision-loss, headache-adult, vasculitis-adult, long-term-steroid-therapy, osteoporosis-adult, stroke-adult, aortic-aneurysm-dissection. Sources (search summaries): Mackie SL, et al. BSR guideline on diagnosis and management of GCA (Rheumatology 2020;59:e1–e23; NICE-accredited; Imperial/UEA repositories): includes diagnostic imaging; excludes Takayasu. UK update (PMC8966809): fast-track pathways reduce visual loss, overtreatment, cost-effective; immediate high-dose GC standard. EULAR 2018 systematic review: fast-track significantly lowers permanent visual loss (2b). Temporal artery US pooled sensitivity 68–78%, specificity 79–81%, first-line imaging (PMC7079499, PMC7228540), operator dependent. Norwegian Society of Rheumatology recommendations 2023 (PMC9853546): fast-track/rheumatologist within 24 h, do not delay treatment, US temporal + axillary (± facial). MSD Manual: tocilizumab, low-dose aspirin selected. Prednisolone 40–60 mg (60 mg or IV methylprednisolone 500–1000 mg × 3 for visual loss), biopsy within 2 weeks, taper over 12–18 months, PPI, bone protection, aortic aneurysm surveillance, PMR overlap recalled, marked. Calculator: gcacheck. */
registerPage({
id: "giant-cell-arteritis",
title: "Giant cell arteritis",
subtitle: "Giant cell arteritis is the commonest large-vessel vasculitis in people over 50. It presents with new headache, scalp tenderness, jaw claudication, visual disturbance and systemic symptoms with raised ESR/CRP, and is often accompanied by polymyalgia rheumatica. It is an emergency because it can cause sudden permanent blindness from anterior ischaemic optic neuropathy, sometimes bilateral. Start high-dose glucocorticoids immediately and refer to a fast-track clinic within 24 hours for temporal and axillary artery ultrasound (halo sign) or biopsy. Tocilizumab is steroid-sparing.",
age: "Over 50 (peak 70s), women 2–3:1", specs: ["rheum","eye","medicine","emerg"],
keywords: ["giant cell arteritis","GCA","temporal arteritis","jaw claudication","scalp tenderness","halo sign ultrasound","temporal artery biopsy","fast-track pathway","arteritic AION","large vessel vasculitis","tocilizumab","visual loss elderly"],
related: ["pmr-gca-adult","polymyalgia-rheumatica","ischaemic-optic-neuropathy","sudden-vision-loss","headache-adult","vasculitis-adult","long-term-steroid-therapy","osteoporosis-adult","stroke-adult","aortic-aneurysm-dissection"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Treat immediately — don't wait for tests;${r(3)} fast-track clinic within 24 h reduces blindness;${r(1)} temporal/axillary ultrasound first-line (halo sign).${r(2)}</p>
<div class="glance">
<div><h4>Age</h4><p>&gt; 50.</p></div>
<div><h4>Symptoms</h4><p>Headache, jaw claudication.</p></div>
<div><h4>Bloods</h4><p>ESR, CRP.</p></div>
<div><h4>Treat</h4><p>Steroids now.</p></div>
<div><h4>Confirm</h4><p>US / biopsy.</p></div>
<div><h4>Risk</h4><p>Blindness.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In any patient over 50 with new headache and jaw pain or visual symptoms, give prednisolone the same day and refer urgently to JDWNRH ophthalmology/medicine — steroids do not invalidate biopsy for ~2 weeks ${LB.loc()}. Ultrasound expertise may be limited; temporal artery biopsy is the alternative ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Incidence ~10–20/100,000 over 50; visual loss in up to 15–20% if untreated ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Granulomatous inflammation of the aorta and its branches (temporal, ophthalmic, posterior ciliary, axillary arteries) → occlusion, aneurysm.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Starting dose, IV pulse use, and taper speed; routine tocilizumab vs relapsing only.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>New temporal headache, scalp tenderness, jaw/tongue claudication, transient/permanent visual loss or diplopia, fever, weight loss, PMR symptoms, arm claudication (large-vessel), absent/tender temporal pulse.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Migraine/tension headache, trigeminal neuralgia, dental pain, NAION, malignancy, infection, other vasculitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ESR, CRP, FBC (thrombocytosis), LFTs.</li><li>Temporal + axillary artery ultrasound (halo, compression sign) or temporal artery biopsy (≥ 1 cm, within 2 weeks of steroids).${r(1,2)}</li><li>Large-vessel imaging (PET-CT, CTA/MRA) if extracranial suspected; urgent ophthalmology if visual symptoms.</li></ul>
` },

{ id: "staging", title: "GCA tool", html: `
<p>Tick features: the tool gives probability and actions.</p>
<div class="calc" data-calc="gcacheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>No visual loss: prednisolone 40–60 mg daily immediately ${LB.exp()}.</li><li>Visual loss/amaurosis: IV methylprednisolone 500–1000 mg for 3 days then oral; urgent ophthalmology.</li><li>Taper to ~15–20 mg by 2–3 months, then slowly over 12–18 months.</li><li>Tocilizumab for relapsing/refractory or high steroid-risk patients.${r(3)}</li><li>Bone protection (bisphosphonate, calcium/vitamin D), PPI if GI risk; consider low-dose aspirin.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("methylprednisolone")}; ${dr("alendronate")}; ${dr("calcium_carbonate")}; ${dr("omeprazole")}; ${dr("aspirin")}; tocilizumab (specialist, plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Diabetes: monitor glucose closely on steroids.</li><li>Large-vessel GCA: aortic aneurysm surveillance.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["75-year-old, new headache, jaw claudication, ESR 80", "Prednisolone 60 mg today, fast-track referral"],["Transient visual loss yesterday", "IV methylprednisolone, ophthalmology"],["Relapse on taper", "Increase dose; consider tocilizumab"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Blindness, stroke, aortic aneurysm/dissection, steroid toxicity (fractures, diabetes, infection).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monitor symptoms/CRP on taper; bone density; aortic imaging periodically.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Over 50 with new headache ± jaw claudication", [F.s("ESR/CRP; start steroids now"), F.a, F.d("Visual symptoms?"), F.b([["Yes", F.e("IV methylprednisolone + ophthalmology")], ["No", F.e("Prednisolone 40–60 mg + fast-track US/biopsy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for biopsy before steroids", "Blindness", "Treat first"],["Normal ESR excludes GCA", "Missed cases", "Check CRP; clinical judgement"],["No bone protection", "Fractures", "Bisphosphonate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most feared complication?", "Permanent visual loss.")}
${qa("Intern/MO", "Ultrasound sign?", "Halo sign.")}
${qa("Specialist", "Steroid-sparing agent?", "Tocilizumab.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Mackie SL, et al. BSR guideline on GCA (Rheumatology 2020) (via search summary). <a href="https://academic.oup.com/rheumatology/article-pdf/59/3/e1/32529051/kez672.pdf" target="_blank" rel="noopener">Rheumatology</a></li>
<li id="ref-2">Norwegian Society of Rheumatology recommendations on GCA (PMC9853546) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9853546/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">MSD/Merck Manual. Giant cell arteritis (via search summary). <a href="https://www.merckmanuals.com/en-ca/professional/musculoskeletal-and-connective-tissue-disorders/vasculitis/giant-cell-arteritis" target="_blank" rel="noopener">Merck</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Fast-track, ultrasound, immediate GC, tocilizumab", "<span class='warn'>Search summary</span>", "BSR/Norwegian"],["Doses, IV pulse, taper, biopsy timing", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "gcacheck"]], "qc")}
` }
]
});
