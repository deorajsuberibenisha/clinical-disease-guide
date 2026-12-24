/* Pearly penile papules (and genital Fordyce spots) — NEW (batch N-339, 22 Dec 2026). Related: anogenital-warts, sti-adult, health-anxiety, body-dysmorphic-disorder, viral-skin, sebaceous-hyperplasia, lichen-planus, lichen-sclerosus, balanitis, halo-naevus. Sources (search summaries): StatPearls Pearly penile papules (NBK442028 — prevalence 14–48%; 30.1% of 840 men; less common circumcised; normal variant unrelated to sexual activity; warts in ~1%; differential warts, molluscum, lichen nitidus, sebaceous hyperplasia; no desquamation on dermoscopy; treatment not indicated; ~half want removal; cryotherapy/laser; OTC wart topicals cause injury); Medscape/eMedicine; AAFP 2006 asymptomatic penile rash; PMC5987947. Fordyce spots, anxiety, STI screen recalled, marked. Calculator: ppplcalc. */
registerPage({
id: "pearly-penile-papules",
title: "Pearly penile papules (and genital Fordyce spots)",
subtitle: "Small dome-shaped papules in rows around the corona of the glans; a normal variant seen in 14–48% of males, more often in uncircumcised young men, and not sexually transmitted (via search summary). Via search summary: Differentials: genital warts, molluscum, lichen nitidus, sebaceous hyperplasia; Dermoscopy shows no desquamation, unlike warts; No treatment needed and may regress with age; About half still want removal; cryotherapy or laser only; Self-treatment with wart remedies causes scarring; Recalled: Fordyce spots (ectopic sebaceous glands on the shaft, scrotum, labia or lips) are also normal; Address anxiety; offer STI screening if sexually at risk;",
age: "Adolescents and young men (Fordyce spots: both sexes)", specs: ["derm","uro"],
keywords: ["pearly penile papules","bumps around glans","normal penile variant","genital warts differential","Fordyce spots","ectopic sebaceous glands","not sexually transmitted","penile papules anxiety","CO2 laser papules","wart remedy injury","dermoscopy penile papules","uncircumcised young men"],
related: ["anogenital-warts","sti-adult","health-anxiety","body-dysmorphic-disorder","viral-skin","sebaceous-hyperplasia","lichen-planus","lichen-sclerosus","balanitis","halo-naevus"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Rows of tiny smooth skin-coloured or pearly bumps around the rim of the glans in a young man are pearly penile papules — a normal finding, not a sexually transmitted infection: reassure clearly, advise against wart treatments, offer STI testing only if there is sexual risk, and refer for laser only if distress persists; small yellow-white spots on the shaft or scrotum are normal Fordyce spots.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Look</h4><p>Rows of tiny domes.</p></div>
<div><h4>Site</h4><p>Corona.</p></div>
<div><h4>Nature</h4><p>Normal variant.</p></div>
<div><h4>Not</h4><p>STI.</p></div>
<div><h4>Avoid</h4><p>Wart remedies.</p></div>
<div><h4>Option</h4><p>Laser if distressed.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, young men often present worried about STI — clear explanation prevents unnecessary antivirals or caustic treatments ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Very common; frequent cause of anxiety (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Angiofibromas (acral fibroma-like) — not viral.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Prevalence figures.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>1–2 mm uniform papules in 1–3 rows; asymptomatic.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Genital warts (irregular, scattered), molluscum (umbilicated), lichen nitidus.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; dermoscopy; STI tests only if indicated.</li></ul>
` },

{ id: "staging", title: "Penile papules tool", html: `
<p>Enter details: the tool distinguishes from warts.</p>
<div class="calc" data-calc="ppplcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassure; counsel.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>None — no effective topical or oral treatment.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: privacy, reassurance.</li><li>Severe distress: consider body dysmorphic disorder.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Scattered irregular papules", "Warts — treat"],["Wants removal", "Dermatology for laser"],["Repeated visits, preoccupied", "Assess BDD/health anxiety"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Scarring from inappropriate treatment; anxiety.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Not needed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Penile papules", [F.s("Uniform rows on corona?"), F.a, F.d("Typical PPP?"), F.b([["Yes", F.e("Reassure — normal")], ["No", F.e("Warts/molluscum — treat")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as warts", "Scarring", "Recognise pattern"],["Vague reassurance", "Ongoing fear", "Explain clearly"],["Ignoring STI risk", "Missed infection", "Offer screen"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "STI?", "No.")}
${qa("Intern/MO", "Location?", "Corona of glans.")}
${qa("Specialist", "Removal option?", "CO2 laser/cryotherapy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls pearly penile papules (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK442028" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">AAFP asymptomatic penile rash (via search summary). <a href="https://www.aafp.org/afp/2006/0201/p519.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-3">Pearly penile papules review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5987947/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Prevalence, treatment", "<span class='warn'>Search summary</span>", "StatPearls"],["Fordyce, anxiety", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ppplcalc"]], "qc")}
` }
]
});
