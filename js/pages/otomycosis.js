/* Otomycosis (fungal otitis externa) — NEW (batch N-336, 22 Dec 2026). Related: otitis-adult, earwax-impaction, chronic-suppurative-otitis-media, ear-pain-approach, external-auditory-canal-exostoses, hiv-adult, diabetes-older-adults, hearing-loss, eardrum-perforation-barotrauma, vulvovaginal-candidiasis. Sources (search summaries): Otomycosis studies and reviews (PMC5535352, PMC9734867, PMC9643015, PMC4052204, Indian J Otolaryngol 2022 s12070-022-03206-x — Aspergillus niger commonest, then Candida; topical azoles mainstay; single-dose 1% clotrimazole cream 91% recovered at 1 month; ≥ 3 weeks to prevent recurrence; drops 10–14 days; aural toilet + topical antifungal effective; perforation mostly excluded; gelfoam povidone comparable to clotrimazole). Risk factors, appearance, perforation practice, oral antifungals, NOE recalled, marked. Calculator: otomyccalc. */
registerPage({
id: "otomycosis",
title: "Otomycosis (fungal otitis externa)",
subtitle: "Fungal infection of the ear canal, mostly Aspergillus niger, then Candida (via search summary). Via search summary: Aural toilet (suction or cleaning, then drying) plus a topical azole such as clotrimazole is the mainstay; Use the azole for 10–14 days, or up to 3 weeks to prevent recurrence; Most trials exclude perforated drums; Recalled: Risks: hot humid climate, prolonged antibiotic or steroid drops, ear cleaning/cotton buds, diabetes, immunosuppression; Signs: itch, fullness, black-grey or white \"wet newspaper\" debris, fluffy hyphae; Clotrimazole solution is commonly used with a perforation (specialist advice); Oral antifungals only for refractory or invasive disease; Stop antibacterial drops; Diabetic with severe pain: exclude necrotising otitis externa;",
age: "Adults and children; humid climates", specs: ["ent"],
keywords: ["otomycosis","fungal ear infection","Aspergillus niger ear","Candida otitis externa","itchy ear black debris","wet newspaper ear","clotrimazole ear drops","aural toilet microsuction","antibiotic ear drop overuse","cotton bud ear","perforated eardrum fungal","necrotising otitis externa exclusion"],
related: ["otitis-adult","earwax-impaction","chronic-suppurative-otitis-media","ear-pain-approach","external-auditory-canal-exostoses","hiv-adult","diabetes-older-adults","hearing-loss","eardrum-perforation-barotrauma","vulvovaginal-candidiasis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An itchy, blocked ear with black, grey or white fluffy debris — often after antibiotic ear drops in humid weather — is otomycosis: clean the canal thoroughly (microsuction or dry mopping), stop antibacterial drops, use clotrimazole drops for 2–3 weeks, keep the ear dry, and refer if the drum is perforated, the patient is immunosuppressed, or there is severe pain suggesting necrotising otitis externa.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Organism</h4><p>Aspergillus, Candida.</p></div>
<div><h4>Look</h4><p>Black/white debris.</p></div>
<div><h4>Key</h4><p>Aural toilet.</p></div>
<div><h4>Drug</h4><p>Clotrimazole.</p></div>
<div><h4>Duration</h4><p>2–3 weeks.</p></div>
<div><h4>Refer</h4><p>Perforation, diabetic pain.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, otomycosis is common in the humid southern districts and in monsoon; clotrimazole drops are on the essential list; avoid repeated antibiotic drops ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~10–20% of otitis externa cases (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of protective wax and moisture overgrowth after antibiotics.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Treatment with perforation; duration.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Itch, fullness, discharge, mild pain, hearing loss.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Bacterial otitis externa, CSOM, wax, necrotising otitis externa, eczema.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; fungal culture if refractory; glucose in recurrent cases.</li></ul>
` },

{ id: "staging", title: "Otomycosis tool", html: `
<p>Enter details: the tool suggests treatment.</p>
<div class="calc" data-calc="otomyccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Clean, antifungal, dry.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("clotrimazole")} 1% drops/cream; ${dr("fluconazole")} oral if refractory/immunocompromised (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Diabetes/HIV: low threshold for referral.</li><li>Children: same treatment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Perforation present", "ENT — clotrimazole solution"],["Recurrent", "Check diabetes, stop cotton buds"],["Diabetic, severe pain", "Exclude necrotising OE"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Perforation, recurrence, invasive infection (rare).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review 1–2 weeks for repeat cleaning.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Itchy ear with fungal debris", [F.s("Aural toilet"), F.a, F.d("Drum intact?"), F.b([["Yes", F.e("Clotrimazole 2–3 weeks")], ["No/unsure", F.e("ENT review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["More antibiotic drops", "Worsens fungus", "Look for hyphae"],["Drops without cleaning", "Fails", "Aural toilet"],["Stopping early", "Recurrence", "Full course"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Common organism?", "Aspergillus niger.")}
${qa("Intern/MO", "Drug?", "Clotrimazole.")}
${qa("Specialist", "Must exclude in diabetic?", "Necrotising otitis externa.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Otomycosis review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5535352/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Otomycosis study (via search summary). <a href="https://link.springer.com/article/10.1007/s12070-022-03206-x" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-3">Otomycosis treatment study (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9734867/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Organisms, clotrimazole", "<span class='warn'>Search summary</span>", "Studies"],["Risks, perforation", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "otomyccalc"]], "qc")}
` }
]
});
