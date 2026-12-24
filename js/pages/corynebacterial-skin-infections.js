/* Erythrasma, pitted keratolysis and trichomycosis — NEW (batch N-360, 22 Dec 2026). Related: intertrigo, fungal-skin, hyperhidrosis, bromhidrosis, folliculitis, ssti-adult, hidradenitis-suppurativa, diabeticfoot-adult, obesity-adult, eczema. Sources (search summaries): Erythrasma revisited: diagnosis, differential diagnoses, and comprehensive review of treatment (PMC7599055 — coral-red Wood's lamp 320–400 nm, coproporphyrin III; empiric treatment reasonable without lamp; mupirocin 2% BID success); Merck/MSD Manual Erythrasma (false negative after bathing; topical erythromycin, clindamycin, mupirocin, fusidic acid, benzoyl peroxide; oral clarithromycin 1 g single dose or erythromycin 250 mg QID 14 days; recurrence common; hyperhidrosis and HS risk factors); NCBI StatPearls (NBK513352); PMC11441456. Pitted keratolysis, trichomycosis, tinea misdiagnosis recalled, marked. Calculator: corynecalc. */
registerPage({
id: "corynebacterial-skin-infections",
title: "Erythrasma, pitted keratolysis and trichomycosis",
subtitle: "Superficial bacterial infections of moist skin, worse with heat, sweating and obesity (via search summary). Erythrasma (Corynebacterium minutissimum): brown-red patches in the groin, axillae or toe webs; coral-red fluorescence under Wood's lamp (a false negative is possible after bathing). Treatment: Topical erythromycin, clindamycin, mupirocin, fusidic acid or benzoyl peroxide; Extensive disease: clarithromycin 1 g single dose, or erythromycin 250 mg four times daily for 14 days; Recurrence is common; Recalled: Pitted keratolysis (Kytococcus, Corynebacterium): crater-like pits on sweaty soles with marked foot odour; treat with topical antibiotics plus control of sweating (aluminium chloride); Trichomycosis axillaris: yellow concretions on axillary hairs; shave and use antibacterial washes; Erythrasma is often misdiagnosed as tinea;",
age: "Adolescents and adults", specs: ["derm","id"],
keywords: ["erythrasma","Corynebacterium minutissimum","Wood's lamp coral red","pitted keratolysis","smelly feet","Kytococcus","trichomycosis axillaris","groin rash","toe web infection","hyperhidrosis","topical erythromycin","clarithromycin single dose"],
related: ["intertrigo","fungal-skin","hyperhidrosis","bromhidrosis","folliculitis","ssti-adult","hidradenitis-suppurativa","diabeticfoot-adult","obesity-adult","eczema"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A well-defined brown-red patch in the groin, armpit or between the toes that does not respond to antifungal cream may be erythrasma — check for coral-red fluorescence under a Wood's lamp and treat with topical erythromycin, clindamycin or fusidic acid (oral clarithromycin 1 g once if extensive); smelly sweaty feet with small craters on the soles are pitted keratolysis and yellow beads on armpit hairs are trichomycosis — both respond to topical antibiotics, keeping the skin dry and treating excess sweating.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Groin patch</h4><p>Erythrasma.</p></div>
<div><h4>Wood's lamp</h4><p>Coral red.</p></div>
<div><h4>Smelly pits</h4><p>Pitted keratolysis.</p></div>
<div><h4>Hair beads</h4><p>Trichomycosis.</p></div>
<div><h4>Treat</h4><p>Topical antibiotic.</p></div>
<div><h4>Prevent</h4><p>Dry, control sweat.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, soldiers, students and farmers in closed boots or gumboots often get pitted keratolysis — advise cotton socks, rotating footwear and drying feet ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common in warm humid climates (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Corynebacteria/Kytococcus proliferate in moist occluded skin; proteases digest stratum corneum (pits).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Topical vs oral first line.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Mild itch, odour, discoloration.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Tinea cruris/pedis, candidal intertrigo, inverse psoriasis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Wood's lamp; skin scraping to exclude fungus.</li></ul>
` },

{ id: "staging", title: "Skin infection tool", html: `
<p>Enter features: the tool suggests diagnosis and treatment.</p>
<div class="calc" data-calc="corynecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Topical antibiotic, dryness, sweat control.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Topical ${dr("erythromycin")}; ${dr("clarithromycin")} 1 g single dose; ${dr("mupirocin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Diabetes: erythrasma more common.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["'Tinea' failing antifungal", "Wood's lamp — erythrasma"],["Recurrent", "Antibacterial washes, weight, sweat control"],["Severe foot odour, pits", "Topical antibiotic + aluminium chloride"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrence; rarely invasive in immunosuppressed.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>If recurrent.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fold rash not settling", [F.s("Wood's lamp"), F.a, F.d("Coral red?"), F.b([["Yes", F.e("Erythrasma — topical/oral macrolide")], ["No", F.e("Scrape for fungus/candida")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Endless antifungals", "No benefit", "Wood's lamp"],["Ignoring sweating", "Recurrence", "Treat hyperhidrosis"],["Lamp after bathing", "False negative", "Ask"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Wood's lamp colour?", "Coral red.")}
${qa("Intern/MO", "Single-dose oral?", "Clarithromycin 1 g.")}
${qa("Specialist", "Pitted soles + odour?", "Pitted keratolysis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Erythrasma revisited (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7599055/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">MSD erythrasma (via search summary). <a href="https://www.msdmanuals.com/professional/dermatologic-disorders/bacterial-skin-infections/erythrasma" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-3">StatPearls erythrasma (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK513352/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Erythrasma diagnosis, treatment", "<span class='warn'>Search summary</span>", "Review/MSD"],["Pitted keratolysis, trichomycosis", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "corynecalc"]], "qc")}
` }
]
});
