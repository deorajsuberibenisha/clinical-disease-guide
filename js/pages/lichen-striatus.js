/* Lichen striatus — NEW (batch N-338, 22 Dec 2026). Related: lichen-planus, eczema, psoriasis, pityriasis-alba, vitiligo, birthmarks, viral-skin, progressive-macular-hypomelanosis, becker-naevus, neurocutaneous-syndromes. Sources (search summaries): Lichen striatus reviews (PMC6007340, PMC7606174, PMC2670908, PMC7809322 — ages 5–15 or median 3 years; Blaschko lines; regress 3–12 months / within 1 year; nail up to 30 months; hypopigmentation 25–59%; reassurance; topical steroids/calcineurin inhibitors minimal benefit, help itch); StatPearls NBK507830; DermNet NZ. Morphology, atopy, differentials recalled, marked. Calculator: lstriatuscalc. */
registerPage({
id: "lichen-striatus",
title: "Lichen striatus",
subtitle: "A benign, self-limiting linear inflammatory eruption along Blaschko lines, mainly in children aged 3–15 years (via search summary). Via search summary: Resolves in 3–12 months (up to a year or more); nail involvement up to 30 months; Post-inflammatory hypopigmentation occurs in 25–59% and can last months to years; Reassurance is the main treatment; topical steroid or calcineurin inhibitor for itch or to hasten resolution (minimal evidence); Recalled: Small pink or skin-coloured papules merge into a band, usually on one limb; Possible atopic association; Differentials: linear lichen planus, ILVEN, linear psoriasis, blaschkitis, linear morphoea;",
age: "Children 3–15 years (also adults, \"blaschkitis\")", specs: ["derm","paeds"],
keywords: ["lichen striatus","linear rash child","Blaschko lines","self limiting papular band","hypopigmented linear streak","nail lichen striatus","ILVEN differential","linear lichen planus","blaschkitis","topical tacrolimus child","atopic association","post inflammatory hypopigmentation child"],
related: ["lichen-planus","eczema","psoriasis","pityriasis-alba","vitiligo","birthmarks","viral-skin","progressive-macular-hypomelanosis","becker-naevus","neurocutaneous-syndromes"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A line of small pink or pale papules running down one arm or leg of a child, appearing over days, is lichen striatus: reassure that it clears by itself within about a year, use a mild topical steroid or tacrolimus only for itch, warn that a pale streak may remain for months, and reconsider the diagnosis if it is present from birth, warty, or very itchy and persistent (ILVEN, linear lichen planus).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Children.</p></div>
<div><h4>Pattern</h4><p>Blaschko line.</p></div>
<div><h4>Course</h4><p>Clears ≤ 1 year.</p></div>
<div><h4>Treat</h4><p>Reassure.</p></div>
<div><h4>Itch</h4><p>Mild steroid.</p></div>
<div><h4>After</h4><p>Pale streak.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, linear rashes in children may be mistaken for fungal infection or leprosy — the Blaschko pattern and normal sensation help ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Girls slightly more affected (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Possibly T-cell reaction against a mosaic clone triggered by infection/trauma.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Value of topical therapy.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Linear papular band; nail ridging; hypopigmentation in dark skin.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>ILVEN, linear lichen planus, linear psoriasis, linear morphoea, warts.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; biopsy if atypical.</li></ul>
` },

{ id: "staging", title: "Lichen striatus tool", html: `
<p>Enter details: the tool checks typical features.</p>
<div class="calc" data-calc="lstriatuscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassure; treat itch.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Mild topical steroid (hydrocortisone 1%); topical tacrolimus (off-label).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adults: "blaschkitis" — more itchy, relapsing.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Present since birth, warty", "ILVEN"],["Violaceous, very itchy", "Linear lichen planus"],["Pale streak after 1 year", "PIH — reassure"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Pigment change, nail dystrophy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review if not resolving by 12 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Linear papular rash in child", [F.s("Blaschko pattern? recent onset?"), F.a, F.d("Typical?"), F.b([["Yes", F.e("Lichen striatus — reassure")], ["No", F.e("Consider ILVEN/LP — biopsy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Antifungals", "No benefit", "Recognise pattern"],["Potent steroids long-term", "Atrophy", "Mild only"],["No warning about pale streak", "Worry", "Counsel"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Pattern?", "Blaschko lines.")}
${qa("Intern/MO", "Course?", "Self-limiting ≤ 1 year.")}
${qa("Specialist", "Main differential?", "ILVEN.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Lichen striatus review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6007340/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">StatPearls lichen striatus (via search summary). <a href="https://www.ncbi.nlm.nih.gov/sites/books/NBK507830/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">DermNet lichen striatus (via search summary). <a href="https://dermnetnz.org/topics/lichen-striatus" target="_blank" rel="noopener">DermNet</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Course, treatment", "<span class='warn'>Search summary</span>", "Reviews"],["Differentials", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "lstriatuscalc"]], "qc")}
` }
]
});
