/* Confluent and reticulated papillomatosis (Gougerot-Carteaud) — NEW (batch N-339, 22 Dec 2026). Related: acanthosis-nigricans, fungal-skin, obesity-adult, obesity-child, hyperpigmentation-approach, prurigo-pigmentosa, progressive-macular-hypomelanosis, acne-rosacea, erythema-ab-igne, lichen-planus-pigmentosus. Sources (search summaries): Lim JH et al. CRP: diagnostic and treatment challenges (Clin Cosmet Investig Dermatol 2016; PMC4835623 — clinical diagnosis; dermoscopy); StatPearls NBK459130 (Davis 5 criteria incl. scaly brown reticulated papillomatous macules, upper trunk/neck); Davis et al. 39-patient minocycline-responsive dermatosis; Indian 2021 series (PMC7982034 — minocycline 13/18 cleared in 3 weeks; 22.2% recurrence in 6 months; mean onset 27.3 y); JMIR Derm 2023. Obesity link, differentials, alternatives recalled, marked. Calculator: carpcalc. */
registerPage({
id: "confluent-reticulated-papillomatosis",
title: "Confluent and reticulated papillomatosis (Gougerot-Carteaud)",
subtitle: "Brown scaly papules merging centrally into a net-like pattern on the upper trunk and neck in teenagers and young adults (via search summary). Via search summary: Diagnosis is clinical (Davis criteria): KOH-negative and no response to antifungals; Responds to minocycline: complete clearance in 13 of 18 patients within 3 weeks; Recurrence in 22% within 6 months; Recalled: Associated with obesity and insulin resistance; Differentials: tinea versicolor, acanthosis nigricans, Dowling-Degos disease, terra firma-forme dermatosis (wipes off with alcohol); Doxycycline or azithromycin as alternatives; topical retinoids;",
age: "Adolescents and young adults", specs: ["derm"],
keywords: ["confluent and reticulated papillomatosis","CARP","Gougerot-Carteaud","reticulated brown patches chest","minocycline responsive dermatosis","tinea versicolor mimic","KOH negative scaly patches","acanthosis nigricans differential","terra firma-forme dermatosis","obesity skin","doxycycline skin","Davis criteria"],
related: ["acanthosis-nigricans","fungal-skin","obesity-adult","obesity-child","hyperpigmentation-approach","prurigo-pigmentosa","progressive-macular-hypomelanosis","acne-rosacea","erythema-ab-igne","lichen-planus-pigmentosus"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Brown, slightly scaly patches merging into a net-like pattern over the chest, back or neck of a young adult — with a negative fungal scraping and no response to antifungals — suggest confluent and reticulated papillomatosis: rub with alcohol to exclude terra firma-forme dermatosis, check for acanthosis/insulin resistance, and treat with minocycline or doxycycline (usually clears in weeks; relapse possible).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Look</h4><p>Net-like brown patches.</p></div>
<div><h4>Site</h4><p>Chest, back, neck.</p></div>
<div><h4>KOH</h4><p>Negative.</p></div>
<div><h4>Treat</h4><p>Minocycline.</p></div>
<div><h4>Check</h4><p>Insulin resistance.</p></div>
<div><h4>Course</h4><p>Relapse 20%.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, CRP is commonly mistaken for tinea versicolor — consider it when antifungals fail; doxycycline is widely available ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon but under-recognised (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Keratinisation disorder; possible bacterial (Dietzia) role; insulin resistance.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Cause.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Papules coalescing centrally, reticulated peripherally; mild itch.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Tinea versicolor, acanthosis nigricans, Dowling-Degos, terra firma-forme, prurigo pigmentosa.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>KOH; alcohol swab test; glucose/HbA1c; biopsy if unsure.</li></ul>
` },

{ id: "staging", title: "CARP tool", html: `
<p>Enter details: the tool applies Davis-style criteria.</p>
<div class="calc" data-calc="carpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Tetracycline; weight management.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Minocycline 100 mg daily 6 weeks (or ${dr("doxycycline")}); ${dr("azithromycin")} alternative; topical retinoid.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Under 12 / pregnancy: avoid tetracyclines — azithromycin.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Wipes off with alcohol", "Terra firma-forme — hygiene"],["KOH positive", "Tinea versicolor"],["Relapse", "Repeat course"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Relapse; cosmetic concern.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 6 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Reticulated brown trunk patches", [F.s("KOH, alcohol swab"), F.a, F.d("Negative?"), F.b([["Yes", F.e("CARP — minocycline/doxycycline")], ["No", F.e("Treat tinea/hygiene")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Endless antifungals", "No effect", "Think CARP"],["Not testing alcohol swab", "Missed terra firma", "Swab"],["Ignoring obesity", "Recurrence", "Lifestyle"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Distribution?", "Upper trunk, neck.")}
${qa("Intern/MO", "First-line?", "Minocycline.")}
${qa("Specialist", "Criteria named after?", "Davis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CRP challenges review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4835623/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">StatPearls CRP (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK459130" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">Indian CRP series (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7982034/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, minocycline", "<span class='warn'>Search summary</span>", "Reviews"],["Differentials", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "carpcalc"]], "qc")}
` }
]
});
