/* Hyperpigmentation — approach (dark patches of skin) — NEW (batch N-164, 22 Dec 2026). Related: melasma, acanthosis-nigricans, adrenal-insufficiency, vitiligo, acne-rosacea, lichen-planus, anaemia-adult, wilson-haemochromatosis, photodermatoses, fungal-skin, ckd-adult. Sources (search summaries): 2024 systematic review PIH in skin of colour (PMC11514325; 46 studies, 1356 patients): chronic once established; no robust efficacy for any treatment. 2010 review (PubMed 20725554): first treat initial inflammatory condition; topical depigmenting agents plus photoprotection. Drugs in Context 2022 (PMC9165630): hydroquinone gold standard; side effects erythema, burning, ochronosis; azelaic, kojic acid, arbutin, licorice extracts; sunscreen adjunct; peels/lasers risk PIH in dark skin. Generalised causes list (Addison, drugs — amiodarone, minocycline, antimalarials, chemotherapy; haemochromatosis; B12), hydroquinone course limit recalled, marked. Calculator: hypigcheck. */
registerPage({
id: "hyperpigmentation-approach",
title: "Hyperpigmentation — approach (dark patches of skin)",
subtitle: "Darkening of the skin can be localised (post-inflammatory, melasma, acanthosis nigricans, fixed drug eruption) or generalised (Addison disease, drugs, haemochromatosis, B12 deficiency, chronic kidney or liver disease). Find the pattern and the cause. Protect from the sun and treat the cause; use depigmenting agents such as hydroquinone carefully in limited courses.",
age: "All ages", specs: ["derm","medicine"],
keywords: ["hyperpigmentation","dark patches","dark skin patches","post-inflammatory hyperpigmentation","PIH","skin darkening","generalised pigmentation","drug-induced pigmentation","hydroquinone","exogenous ochronosis","fairness cream"],
related: ["melasma","adrenal-insufficiency","vitiligo","acne-rosacea","lichen-planus","anaemia-adult","wilson-haemochromatosis","photodermatoses","fungal-skin","ckd-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Treat the underlying inflammation first, then depigmenting agents plus photoprotection;${r(2)} hydroquinone is gold standard but can cause ochronosis;${r(3)} PIH is chronic and hard to treat.${r(1)}</p>
<div class="glance">
<div><h4>Local</h4><p>PIH, melasma, AN.</p></div>
<div><h4>General</h4><p>Addison, drugs.</p></div>
<div><h4>Ask</h4><p>Creams, drugs.</p></div>
<div><h4>Protect</h4><p>Sunscreen daily.</p></div>
<div><h4>Treat</h4><p>Cause first.</p></div>
<div><h4>Avoid</h4><p>Steroid "fairness" creams.</p></div>
</div>
${box("bt", "Bhutan note", `<p>High-altitude UV exposure worsens pigmentation; broad-brimmed hats and sunscreen help ${LB.loc()}. Mixed "fairness" creams containing potent steroid, hydroquinone and sometimes mercury are sold informally — ask about them ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Hyperpigmentation is a frequent dermatology complaint in South Asian skin, where PIH is common after acne, eczema, injury and procedures.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Increased melanin (epidermal — brown; dermal — grey-blue), drug or metal deposits, haemosiderin, or ACTH excess stimulating melanocytes (Addison).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Evidence quality for PIH treatments is low;${r(1)} hydroquinone availability is restricted in some countries ${LB.exp()}.</p>
` },

{ id: "presentation", title: "Patterns", html: `
${tbl(["Pattern", "Think of"], [["Patches at sites of old rash/acne", "Post-inflammatory hyperpigmentation"],["Symmetrical cheeks, forehead, lip", "Melasma"],["Velvety neck, axillae", "Acanthosis nigricans (insulin resistance)"],["Recurring round patch same site after a drug", "Fixed drug eruption"],["Generalised + palmar creases, gums, scars", "Addison disease"],["Blue-grey on shins/face on long-term drug", "Amiodarone, minocycline, antimalarials"],["Knuckles, palms with anaemia", "B12 deficiency"]])}
` },

{ id: "ddx", title: "Differential", html: `
<p>Pityriasis versicolor, erythrasma, lichen planus pigmentosus, macular amyloidosis, ashy dermatosis, café-au-lait macules, naevi, melanoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Usually clinical; Wood's lamp (epidermal vs dermal), KOH for tinea versicolor.</li><li>Generalised: cortisol/short Synacthen, B12, ferritin/transferrin saturation, renal and liver function, glucose.</li><li>Biopsy for atypical or changing lesions.</li></ul>
` },

{ id: "staging", title: "Pigmentation checker", html: `
<p>Tick features: the tool suggests the likely cause and next steps.</p>
<div class="calc" data-calc="hypigcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause: control acne/eczema, stop offending drug, correct B12, treat Addison.</li><li>Daily broad-spectrum sunscreen and shade.${r(3)}</li><li>Hydroquinone 2–4% at night for limited courses (~3 months) under supervision; azelaic acid, topical retinoids as alternatives ${LB.exp()}.${r(3)}</li><li>Peels/lasers only by experienced specialists (risk of worsening).${r(3)}</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Hydroquinone and azelaic acid (plain text); ${dr("hydrocortisone_iv")} in adrenal crisis; ${dr("vitamin_b12")} for deficiency.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: melasma common; sunscreen; avoid hydroquinone and retinoids.</li><li>Children: generalised darkening — consider Addison or CAH.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Tired, dizzy, darkening gums and creases", "Check Na/K, cortisol — Addison"],["Face darker after months of 'fairness' cream", "Steroid/hydroquinone misuse — stop; sunscreen"],["Dark neck in obese teen", "Acanthosis — screen insulin resistance"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Exogenous ochronosis (long-term hydroquinone), steroid atrophy, psychological distress.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review every 2–3 months; stop depigmenting agents if no response.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Dark patches", [F.s("Pattern, drugs, creams, systemic symptoms"), F.a, F.d("Generalised?"), F.b([["Yes", F.e("Addison, drugs, B12, CKD/liver — tests")], ["No", F.e("PIH/melasma/AN/FDE — treat cause, sunscreen")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing Addison", "Adrenal crisis", "Check creases, gums, Na/K"],["Endless hydroquinone", "Ochronosis", "Limited courses"],["Aggressive peel in dark skin", "Worse PIH", "Specialist only"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Pigmentation in palmar creases and gums suggests?", "Addison disease.")}
${qa("Intern/MO", "First step for PIH?", "Treat the underlying inflammation; sunscreen.")}
${qa("Specialist", "Risk of prolonged hydroquinone?", "Exogenous ochronosis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Treatments for PIH in skin of colour: systematic review 2024 (PMC11514325) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11514325/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Postinflammatory hyperpigmentation: review 2010 (PubMed 20725554) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/20725554/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Hyperpigmentation therapy review. Drugs in Context 2022 (PMC9165630) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9165630" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-4">PIH treatment and prevention overview (PubMed 28917452) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/28917452/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["PIH evidence, hydroquinone, photoprotection", "<span class='warn'>Search summary</span>", "PMC reviews"],["Generalised causes, course length", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hypigcheck"]], "qc")}
` }
]
});
