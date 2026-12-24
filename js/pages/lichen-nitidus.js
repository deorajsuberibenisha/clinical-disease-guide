/* Lichen nitidus — NEW (batch N-340, 22 Dec 2026). Related: lichen-planus, keratosis-pilaris, viral-skin, lichen-striatus, eczema, pearly-penile-papules, syringoma, pityriasis-alba, psoriasis, rash-approach. Sources (search summaries): StatPearls lichen nitidus (childhood/young adults; Koebner); DermNet NZ; CMAJ 2014 clinical image (1–2 mm shiny flat-topped papules; abdomen, chest, glans, arms; resolves within 12 months in two-thirds; treatment reserved for symptomatic/generalised — topical steroid, calcineurin inhibitor, antihistamine, UV; variable success; generalised rare); paediatric review PMC4259797 (friction; mid–high potency steroids hasten some); PIH persistence. LP coexistence, differentials recalled, marked. Calculator: lnitcalc. */
registerPage({
id: "lichen-nitidus",
title: "Lichen nitidus",
subtitle: "Pinpoint (1–2 mm) shiny, flat-topped, skin-coloured papules in clusters on the abdomen, chest, arms and penis, mostly in children (via search summary). Via search summary: Koebner phenomenon (linear lesions along scratches); friction is a trigger; Asymptomatic; resolves within 12 months in two-thirds; PIH may persist; Treatment only if itchy or generalised: topical steroid or calcineurin inhibitor, antihistamine, phototherapy (variable); Recalled: Can coexist with lichen planus; Differentials: keratosis pilaris, molluscum, lichen planus, flat warts, lichen spinulosus; Hypopigmented papules are more visible in dark skin;",
age: "Children (preschool/school age) and young adults", specs: ["derm","paeds"],
keywords: ["lichen nitidus","pinpoint shiny papules","tiny skin coloured bumps child","Koebner phenomenon papules","penile papules child","friction papules","self limiting papular eruption","lichen planus variant","keratosis pilaris differential","molluscum differential","topical steroid child papules","generalised lichen nitidus"],
related: ["lichen-planus","keratosis-pilaris","viral-skin","lichen-striatus","eczema","pearly-penile-papules","syringoma","pityriasis-alba","psoriasis","rash-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Clusters of tiny (pinhead), shiny, flat-topped skin-coloured bumps on a child's tummy, arms or penis, sometimes lined up along scratches, are lichen nitidus: reassure (harmless, usually clears within a year), reduce friction, and use a short topical steroid or calcineurin inhibitor only if itchy or widespread.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Look</h4><p>Pinhead shiny papules.</p></div>
<div><h4>Who</h4><p>Children.</p></div>
<div><h4>Sign</h4><p>Koebner.</p></div>
<div><h4>Course</h4><p>Clears ≤ 1 year.</p></div>
<div><h4>Treat</h4><p>Reassure.</p></div>
<div><h4>Itch</h4><p>Topical steroid.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, lichen nitidus is often mistaken for scabies or fungal infection — no burrows, no itch, and shiny pinpoint papules help ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon; benign (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Lymphohistiocytic infiltrate in dermal papilla ("ball in claw").</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Relationship to lichen planus.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Grouped monomorphic papules; nails rarely.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Keratosis pilaris, molluscum, lichen planus, flat warts, scabies.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; biopsy if unsure.</li></ul>
` },

{ id: "staging", title: "Lichen nitidus tool", html: `
<p>Enter details: the tool helps sort tiny papules.</p>
<div class="calc" data-calc="lnitcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassure; treat symptoms.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Mild/moderate topical steroid short course; ${dr("cetirizine")} for itch.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Generalised: phototherapy (specialist).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Umbilicated papules", "Molluscum"],["Violaceous, itchy, mouth lesions", "Lichen planus"],["Itchy, burrows, family affected", "Scabies"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Pigment change.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review if persisting beyond 1 year.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pinpoint papules in child", [F.s("Shiny, flat-topped, grouped?"), F.a, F.d("Itchy/widespread?"), F.b([["No", F.e("Reassure")], ["Yes", F.e("Short topical steroid")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Scabies treatment", "Unneeded", "Check burrows"],["Long potent steroid", "Atrophy", "Short course"],["Alarm about penile papules", "Anxiety", "Explain"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Size?", "1–2 mm.")}
${qa("Intern/MO", "Phenomenon?", "Koebner.")}
${qa("Specialist", "Histology?", "Ball-in-claw.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CMAJ lichen nitidus (via search summary). <a href="https://www.cmaj.ca/content/186/18/E688" target="_blank" rel="noopener">CMAJ</a></li>
<li id="ref-2">StatPearls lichen nitidus (via search summary). <a href="https://www.statpearls.com/articlelibrary/viewarticle/24253" target="_blank" rel="noopener">StatPearls</a></li>
<li id="ref-3">Paediatric lichenoid review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4259797/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Course, treatment", "<span class='warn'>Search summary</span>", "Reviews"],["Differentials", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "lnitcalc"]], "qc")}
` }
]
});
