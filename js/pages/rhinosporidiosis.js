/* Rhinosporidiosis — NEW (batch N-308, 22 Dec 2026). Related: nasal-polyps, epistaxis-adult, epistaxis-child, nasal-obstruction, fungal-skin, mycetoma-sporotrichosis, allergic-conjunctivitis, nasopharyngeal-cancer, rhinosinusitis-adult, chromoblastomycosis. Sources (search summaries): review/case series (PMC7355714, PMC10908882, PMC11918682 — wide excision with cauterisation of base recommended; dapsone/antifungals alone variable with high recurrence; postoperative dapsone 100 mg/day ~6 months in reports; recurrence well known even after complete excision); coblation case series (SAGE 2023). Organism classification, epidemiology, clinical sites, histology, prevention recalled, marked. Calculator: rhinocalc. */
registerPage({
id: "rhinosporidiosis",
title: "Rhinosporidiosis",
subtitle: "Chronic granulomatous infection by Rhinosporidium seeberi (an aquatic protistan, not a true fungus; recalled), endemic in India and Sri Lanka and linked to bathing in stagnant ponds. Presentation (recalled): Painless, friable, strawberry-like, bleeding polypoid mass in the nose (about 70%), causing nasal obstruction and epistaxis; Conjunctival and lacrimal sac involvement; rarely skin or disseminated disease; Histology shows large sporangia with endospores; Treatment (via search summary): Wide surgical excision with cauterisation of the base, by electrocautery or coblation (less thermal damage); Postoperative dapsone (100 mg/day for about 6 months) is commonly used to reduce recurrence. Medical therapy alone is ineffective; Recurrence is common, even after complete excision, so arrange regular endoscopic follow-up. Prevention: avoid bathing in stagnant ponds (recalled).",
age: "Children and young adults (mainly males)", specs: ["ent","id"],
keywords: ["rhinosporidiosis","Rhinosporidium seeberi","strawberry nasal polyp bleeding","nasal mass epistaxis India Sri Lanka","pond bathing infection","sporangia endospores histology","wide excision cauterisation base","coblation nasal mass","dapsone recurrence prevention","conjunctival rhinosporidiosis","lacrimal sac mass","recurrent nasal polyp young man"],
related: ["nasal-polyps","epistaxis-adult","epistaxis-child","nasal-obstruction","fungal-skin","mycetoma-sporotrichosis","allergic-conjunctivitis","nasopharyngeal-cancer","rhinosinusitis-adult","chromoblastomycosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A young person from South Asia with a bleeding, strawberry-like nasal mass and a history of bathing in ponds likely has rhinosporidiosis — confirm on histology (sporangia), treat by wide excision with cautery of the base, add dapsone for several months, and follow up endoscopically because recurrence is common.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Where</h4><p>India, Sri Lanka.</p></div>
<div><h4>Exposure</h4><p>Pond bathing.</p></div>
<div><h4>Lesion</h4><p>Strawberry polyp.</p></div>
<div><h4>Histo</h4><p>Sporangia.</p></div>
<div><h4>Treat</h4><p>Excision + cautery.</p></div>
<div><h4>Then</h4><p>Dapsone, follow-up.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan's southern districts bordering India, consider rhinosporidiosis in a bleeding nasal mass; excision and histology can be done at JDWNRH ENT ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Endemic in South Asia ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Transepithelial infection → sporangia formation, chronic granulomatous inflammation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Value of dapsone.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Nasal obstruction, epistaxis, discharge, mass.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Angiofibroma (adolescent males), nasal polyps, haemangioma, malignancy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Endoscopy, histology; avoid biopsy of angiofibroma (imaging first in adolescent males).</li></ul>
` },

{ id: "staging", title: "Rhinosporidiosis tool", html: `
<p>Tick findings: the tool suggests action.</p>
<div class="calc" data-calc="rhinocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Excision + cautery; dapsone; follow-up.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Dapsone (check G6PD).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Recurrent/multifocal: consider immune status.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Adolescent boy, bleeding nasal mass", "Imaging first — exclude angiofibroma"],["Recurrence after excision", "Re-excise + dapsone"],["Conjunctival mass", "Excision"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Bleeding, recurrence, rare dissemination.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Endoscopy every 3–6 months for 1–2 years (recalled).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bleeding nasal mass", [F.s("Endoscopy ± imaging"), F.a, F.d("Strawberry polyp, pond exposure?"), F.b([["Yes", F.e("Excision + cautery + dapsone")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Simple avulsion", "Recurrence, bleeding", "Wide excision + cautery"],["Office biopsy of vascular mass", "Haemorrhage", "Image first"],["No follow-up", "Missed recurrence", "Endoscopy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Organism?", "Rhinosporidium seeberi.")}
${qa("Intern/MO", "Typical lesion?", "Strawberry-like bleeding polyp.")}
${qa("Specialist", "Adjuvant drug?", "Dapsone.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Rhinosporidiosis review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7355714/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Rhinosporidiosis case series (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10908882/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Coblation for rhinosporidiosis (via search summary). <a href="https://journals.sagepub.com/doi/10.1177/20101058231160606" target="_blank" rel="noopener">SAGE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment, recurrence", "<span class='warn'>Search summary</span>", "Case series"],["Organism, epidemiology", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "rhinocalc"]], "qc")}
` }
]
});
