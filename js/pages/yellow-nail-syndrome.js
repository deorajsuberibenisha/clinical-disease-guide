/* Yellow nail syndrome — NEW (batch N-341, 22 Dec 2026). Related: bronchiectasis-adult, pleural-effusion-adult, lymphoedema, rhinosinusitis-adult, nail-disorders, pleural-procedures, malignant-pleural-effusion, fungal-skin, pincer-nail, nail-psoriasis. Sources (search summaries): Vignes S, Baran R. Yellow nail syndrome: a review (Orphanet J Rare Dis 2017; PMC5327582 — triad; chronic sinusitis frequent; triad in 27–60%; diagnosis nail + one feature; compression bandages/garments, MLD; pleural tapping; vitamin E ± triazoles partial/complete nail clearing; no consensus; spontaneous resolution); case reports PMC11390953, PMC12671686, PMC6414019; Bologna update. Effusion character, associations, pleurodesis, bronchiectasis care recalled, marked. Calculator: ynscalc. */
registerPage({
id: "yellow-nail-syndrome",
title: "Yellow nail syndrome",
subtitle: "A rare triad of slow-growing, thickened, overcurved yellow nails, lymphoedema and respiratory disease (pleural effusion, bronchiectasis, chronic cough), often with chronic sinusitis (via search summary). Via search summary: The full triad occurs in only 27–60%; diagnosis needs nail changes plus at least one other feature; Treatment is symptomatic: compression for lymphoedema, pleural drainage, airway clearance; Oral vitamin E (± triazole antifungal) may improve nails (case-level evidence); can resolve spontaneously; Recalled: Effusions are exudative and lymphocytic, sometimes chylous; Associations: malignancy, autoimmune disease, drugs (titanium implants debated); Pleurodesis for recurrent effusions; Antibiotic prophylaxis for bronchiectasis exacerbations;",
age: "Middle-aged adults (median ~50s)", specs: ["derm","resp"],
keywords: ["yellow nail syndrome","yellow thick nails","lymphoedema nails","pleural effusion nails","bronchiectasis yellow nails","chronic sinusitis nails","slow growing nails","vitamin E nails","chylous effusion","pleurodesis","triad nails lungs lymph","rare nail syndrome"],
related: ["bronchiectasis-adult","pleural-effusion-adult","lymphoedema","rhinosinusitis-adult","nail-disorders","pleural-procedures","malignant-pleural-effusion","fungal-skin","pincer-nail","nail-psoriasis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Thick, slow-growing, yellow, overcurved nails without cuticles together with leg swelling, chronic cough or a pleural effusion is yellow nail syndrome: investigate the chest (CT, pleural fluid analysis), exclude underlying cancer and autoimmune disease, treat bronchiectasis and sinusitis, use compression for lymphoedema, and consider vitamin E for the nails.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Nails</h4><p>Yellow, thick, slow.</p></div>
<div><h4>Plus</h4><p>Lymphoedema.</p></div>
<div><h4>Plus</h4><p>Effusion/bronchiectasis.</p></div>
<div><h4>Also</h4><p>Sinusitis.</p></div>
<div><h4>Exclude</h4><p>Cancer.</p></div>
<div><h4>Nails Rx</h4><p>Vitamin E.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, yellow nails are often treated as fungus — consider YNS when there are effusions or leg swelling; TB effusion must still be excluded ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; often diagnosed late (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Lymphatic dysfunction (functional abnormality) affecting nails, pleura and limbs.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Diagnostic criteria.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Nails: yellow, hard, curved, onycholysis; leg oedema; effusions; cough.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Onychomycosis, psoriasis, smoking staining, TB effusion, heart failure.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CXR/CT, pleural tap (protein, LDH, triglycerides, cytology, TB), lymphoscintigraphy.</li></ul>
` },

{ id: "staging", title: "YNS tool", html: `
<p>Enter details: the tool checks criteria.</p>
<div class="calc" data-calc="ynscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Symptomatic, multidisciplinary.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Vitamin E; ${dr("fluconazole")} pulses (case reports); ${dr("azithromycin")} prophylaxis for bronchiectasis (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: congenital forms rare.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Recurrent effusion", "Pleurodesis"],["Chylous effusion", "Diet, specialist"],["New YNS age 65", "Screen for cancer"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Respiratory infections, cellulitis, recurrent effusions.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Respiratory clinic 3–6 monthly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Yellow thick nails", [F.s("Fungal test; ask cough, oedema"), F.a, F.d("Lymphoedema/lung disease?"), F.b([["Yes", F.e("YNS — chest work-up")], ["No", F.e("Other nail cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Endless antifungals", "No effect", "Consider YNS"],["Not tapping effusion", "Missed TB/cancer", "Analyse fluid"],["Ignoring sinusitis", "Symptoms", "Treat"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Triad?", "Yellow nails, lymphoedema, lung disease.")}
${qa("Intern/MO", "Effusion type?", "Exudate (lymphocytic).")}
${qa("Specialist", "Nail treatment?", "Vitamin E ± triazole.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Yellow nail syndrome review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5327582/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">YNS differential (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12671686/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">YNS case report (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11390953/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Triad, treatment", "<span class='warn'>Search summary</span>", "Orphanet review"],["Effusion, associations", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ynscalc"]], "qc")}
` }
]
});
