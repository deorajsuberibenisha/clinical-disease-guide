/* Idiopathic guttate hypomelanosis — NEW (batch N-337, 22 Dec 2026). Related: vitiligo, pityriasis-alba, fungal-skin, leprosy, actinic-keratosis, skin-cancer, photodermatoses, hyperpigmentation-approach, naevus-of-ota, erythema-dyschromicum-perstans. Sources (search summaries): Juntongjin P, Laosakul K. Idiopathic guttate hypomelanosis: a review (Am J Clin Dermatol 2016; s40257-016-0195-3 — common acquired leukoderma; porcelain-white macules on sun-exposed extensor forearms and pretibial; no standard therapy); StatPearls NBK482182 (2–5 mm; no accepted effective therapy); cryotherapy RCT (5-s tip, 82.3% lesions ≥ 75% improved at 4 months; risk of worsening); tacrolimus RCT (mixed); fractional CO2/non-ablative laser reports. Photoageing, differentials, sun protection recalled, marked. Calculator: ighcalc. */
registerPage({
id: "idiopathic-guttate-hypomelanosis",
title: "Idiopathic guttate hypomelanosis",
subtitle: "A common acquired leukoderma (via search summary). Via search summary: Multiple 2–5 mm porcelain-white round macules on sun-exposed shins and forearms, mainly in older adults; Benign; no standard therapy, so reassure; Options: short (about 5 s) cryotherapy (82% improved in one RCT), topical tacrolimus (mixed evidence), fractional laser; Recalled: Related to photoageing; Differentials: vitiligo (larger, progressive), tinea versicolor, leprosy (sensory loss), pityriasis alba, post-inflammatory hypopigmentation; Use sun protection;",
age: "Adults over 40 (increasing with age)", specs: ["derm"],
keywords: ["idiopathic guttate hypomelanosis","white spots on shins","porcelain white macules","sun exposed hypopigmentation","photoageing white spots","leukoderma elderly","cryotherapy white spots","tacrolimus hypopigmentation","vitiligo differential","leprosy hypopigmented patch","tinea versicolor differential","fractional laser repigmentation"],
related: ["vitiligo","pityriasis-alba","fungal-skin","leprosy","actinic-keratosis","skin-cancer","photodermatoses","hyperpigmentation-approach","naevus-of-ota","erythema-dyschromicum-perstans"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Many small (2–5 mm), sharply defined, porcelain-white spots on the shins and forearms of an older adult are idiopathic guttate hypomelanosis: reassure (benign, linked to sun damage), advise sun protection, check sensation to exclude leprosy, and offer cryotherapy, topical tacrolimus or laser only for cosmetic concern.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Look</h4><p>2–5 mm white spots.</p></div>
<div><h4>Site</h4><p>Shins, forearms.</p></div>
<div><h4>Who</h4><p>Older adults.</p></div>
<div><h4>Check</h4><p>Sensation.</p></div>
<div><h4>Treat</h4><p>Reassure.</p></div>
<div><h4>Option</h4><p>Cryotherapy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, white spots often raise fear of leprosy or vitiligo — check sensation and pattern; high-altitude UV exposure makes IGH common ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Affects most people over 70 to some degree (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reduced melanocytes with photoageing.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Treatment effectiveness.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Asymptomatic, stable white macules.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Vitiligo, leprosy, tinea versicolor, pityriasis alba, PIH.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; Wood's lamp; skin scraping if scaly; sensation testing.</li></ul>
` },

{ id: "staging", title: "White spots tool", html: `
<p>Enter details: the tool helps distinguish causes.</p>
<div class="calc" data-calc="ighcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassure; sun protection; cosmetic options.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Topical tacrolimus (off-label); sunscreen.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Darker skin: more visible — counsel about PIH risk with procedures.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Numb white patch", "Leprosy work-up"],["Enlarging white patches", "Vitiligo"],["Fine scale, trunk", "Tinea versicolor scraping"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cosmetic only; treatment can worsen leukoderma.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Not needed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Small white spots", [F.s("Size, site, sensation"), F.a, F.d("Typical IGH?"), F.b([["Yes", F.e("Reassure; sunscreen")], ["No", F.e("Consider vitiligo, leprosy, tinea")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelled vitiligo", "Anxiety", "Check pattern"],["Missing leprosy", "Delay", "Test sensation"],["Aggressive cryotherapy", "Worse", "Short freeze"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical site?", "Shins.")}
${qa("Intern/MO", "Must exclude?", "Leprosy.")}
${qa("Specialist", "Option with RCT?", "Short cryotherapy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">IGH review 2016 (via search summary). <a href="https://link.springer.com/article/10.1007%2Fs40257-016-0195-3" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-2">StatPearls IGH (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK482182/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">IGH (Cutis) (via search summary). <a href="https://cdn.mdedge.com/files/s3fs-public/issues/articles/CT096090156_01.pdf" target="_blank" rel="noopener">MDedge</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Features, treatment", "<span class='warn'>Search summary</span>", "Reviews"],["Differentials", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ighcalc"]], "qc")}
` }
]
});
