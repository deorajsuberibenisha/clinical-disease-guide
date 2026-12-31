/* Cutaneous sarcoidosis — NEW (batch N-373, 22 Dec 2026). Related: sarcoidosis, erythema-nodosum, granuloma-annulare, leprosy, tb-adult, uveitis, hypercalcaemia, cutaneous-lupus, lichen-planus, cutaneous-tb. Sources (search summaries): Cutaneous sarcoidosis reviews (PMC6250080; Cureus 2022 PMC9481194; Am J Clin Dermatol 2014 s40257-014-0079-3 — specific vs non-specific, Löfgren/lupus pernio, treatment ladder); StatPearls Lupus pernio; AAFP 2002 "Dermatologic masquerader". Prevalence, systemic screen, TB/leprosy exclusion, Löfgren management recalled, marked. Calculator: csarcalc. */
registerPage({
id: "cutaneous-sarcoidosis",
title: "Cutaneous sarcoidosis",
subtitle: "Skin lesions are specific (non-caseating granulomas on biopsy — papules, plaques, lupus pernio, scar/tattoo sarcoid) or non-specific (erythema nodosum, usually acute benign disease); Löfgren syndrome and lupus pernio are highly specific; lupus pernio predicts systemic and chronic disease, resists treatment and can scar; first-line topical or intralesional steroids (intralesional triamcinolone for lupus pernio); systemic steroids only for progressive/disfiguring disease (relapse common); methotrexate, hydroxychloroquine, then TNF inhibitors (adalimumab trial) for resistant disease (reviews, StatPearls, AAFP; via search summary). Recalled: one-quarter of sarcoidosis has skin involvement; screen every patient — CXR, ECG, eye exam, calcium, LFT, U&E, urine calcium; exclude TB (granulomas, biopsy culture) and leprosy, foreign body; Löfgren (EN, hilar nodes, fever, ankle arthritis) — NSAIDs, good prognosis;",
age: "Adults (20–50, women more)", specs: ["derm","medicine","resp"],
keywords: ["cutaneous sarcoidosis","skin sarcoidosis","lupus pernio","Lofgren syndrome","erythema nodosum sarcoid","scar sarcoidosis","tattoo sarcoid","granulomatous skin lesions","sarcoid plaques","annular sarcoid"],
related: ["sarcoidosis","erythema-nodosum","granuloma-annulare","leprosy","tb-adult","uveitis","hypercalcaemia","cutaneous-lupus","lichen-planus","cutaneous-tb"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sarcoidosis affects the skin in about a quarter of patients — as reddish-brown papules or plaques (often on the face, scars or tattoos), the purple nose and cheek swelling of lupus pernio, or tender red shin lumps of erythema nodosum; biopsy shows non-caseating granulomas, but TB and leprosy must be excluded first, every patient needs a screen for lung, eye, heart and calcium involvement, and treatment starts with strong topical or injected steroids, moving to methotrexate, hydroxychloroquine or biologics for widespread or disfiguring disease.${r(1,2)}</p>
<div class="glance">
<div><h4>Lesions</h4><p>Papules, plaques.</p></div>
<div><h4>Lupus pernio</h4><p>Chronic, systemic.</p></div>
<div><h4>EN</h4><p>Acute, benign.</p></div>
<div><h4>Biopsy</h4><p>Non-caseating.</p></div>
<div><h4>Exclude</h4><p>TB, leprosy.</p></div>
<div><h4>Treat</h4><p>Topical/IL steroid.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, TB and leprosy are much commoner than sarcoidosis and also cause granulomas; send biopsy for AFB stain and culture, do a chest X-ray and sensory testing of lesions before labelling sarcoidosis ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Skin disease may be the first sign of sarcoidosis (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Th1-driven non-caseating granulomas, often at sites of trauma or foreign material.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Order of steroid-sparing agents.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Papules around eyes, nose, lips; plaques on limbs/trunk; annular lesions.</li><li>Lupus pernio: violaceous nose, cheeks, ears.</li><li>Infiltration of old scars/tattoos.</li><li>Erythema nodosum ± Löfgren (fever, hilar nodes, ankle arthritis).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Cutaneous TB (lupus vulgaris), leprosy, granuloma annulare, discoid lupus, lichen planus, foreign-body granuloma, rosacea, lymphoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Skin biopsy with AFB/fungal stains and culture.</li><li>CXR (or CT), PFTs, ECG, ophthalmology, calcium, urine calcium, LFT, creatinine.</li></ul>
` },

{ id: "staging", title: "Skin sarcoid tool", html: `
<p>Enter findings: the tool suggests work-up and treatment step.</p>
<div class="calc" data-calc="csarcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Limited: potent topical steroid or intralesional triamcinolone.${r(1,2)}</li><li>Widespread/disfiguring: hydroxychloroquine or methotrexate; short prednisolone course.</li><li>Resistant lupus pernio: TNF inhibitor (adalimumab, infliximab).</li><li>Löfgren: NSAIDs, rest; usually resolves.</li><li>Treat systemic organ involvement per sarcoidosis guidance.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("hydroxychloroquine")} (eye checks); ${dr("methotrexate")} weekly with folic acid; ${dr("prednisolone")}; ${dr("doxycycline")} has limited evidence.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: avoid methotrexate; topical/IL steroid.</li><li>Darker skin: hypopigmented and ulcerative forms.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Papules in old scar, normal CXR", "Biopsy; systemic screen"],["Purple swollen nose", "Lupus pernio — systemic work-up, IL steroid ± methotrexate"],["Tender shin nodules, fever, hilar nodes", "Löfgren — NSAIDs"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Disfigurement, scarring, nasal destruction, systemic sarcoidosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Every 3–6 months: skin, symptoms, CXR/PFT yearly, eye exam yearly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Granulomatous skin lesion", [F.s("Biopsy + AFB; CXR"), F.a, F.d("Sarcoid confirmed, TB excluded?"), F.b([["Yes", F.e("Systemic screen; topical/IL steroid")], ["No", F.e("Treat TB/leprosy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling sarcoid without AFB culture", "Missed TB", "Culture biopsy"],["Treating skin only", "Missed eye/heart disease", "Systemic screen"],["Long-term oral steroids alone", "Toxicity, relapse", "Steroid-sparing agent"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Histology?", "Non-caseating granulomas.")}
${qa("Intern/MO", "Lesion predicting chronic systemic disease?", "Lupus pernio.")}
${qa("Specialist", "Biologic for resistant lupus pernio?", "TNF inhibitor (adalimumab/infliximab).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Cutaneous sarcoidosis review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6250080/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">AAFP: Cutaneous sarcoidosis, a dermatologic masquerader (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2002/0415/p1581.html" target="_blank" rel="noopener">AAFP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Lesion types, treatment ladder", "<span class='warn'>Search summary</span>", "Reviews"],["Screening, TB exclusion", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "csarcalc"]], "qc")}
` }
]
});
