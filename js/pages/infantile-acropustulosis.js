/* Infantile acropustulosis — NEW (batch N-419, 22 Dec 2026). Related: scabies-adult, neonatal-rashes, hfmd-child, eczema, ssti-child, palmoplantar-pustulosis, psoriasis, g6pd-deficiency, generalised-pruritus, hand-foot-dermatitis. Sources (search summaries): Mancini et al. 1998 (QxMD 9796580 — 21 patients, scabies history, topical corticosteroids); Springer chapter (978-1-4614-6654-3_36 — dapsone, G6PD); Medscape; GPnotebook (resolution by age 3, adopted children); Infantile acropustulosis revisited (scabies history, topical steroids); Medical News Today. Age of onset, morphology, cycle, demographics, histology, scabies testing, differential, family permethrin, antihistamines, secondary infection recalled, marked. Calculator: iapucalc. */
registerPage({
id: "infantile-acropustulosis",
title: "Infantile acropustulosis",
subtitle: "Reviews (via search summary): Mancini 1998 (21 patients) — prior scabies treatment in 14 but microscopic confirmation in only 2; preceding scabies common but often unconfirmed; mid- to high-potency topical corticosteroids safe and effective first line (all 18 followed improved/cleared, no side effects); dapsone second line (haemolysis — G6PD screening); possible hypersensitivity to scabies antigens; common in internationally adopted children; self-limiting — resolves by about age 3; treatment debated, steroids often temporary. Recalled: onset 2–10 months; crops of very itchy 1–4 mm vesicles/pustules on palms, soles, sides of hands/feet, recurring every 2–4 weeks for 7–14 days; boys more, darker skin more; sterile pustules (neutrophils/eosinophils); diagnosis clinical — scrape for scabies mites (ink test, dermoscopy); differential — scabies, dyshidrotic eczema, hand-foot-mouth disease, transient neonatal pustular melanosis, erythema toxicum, pustular psoriasis, impetigo, candida; treat whole family for scabies if any doubt (permethrin); antihistamines for itch/sleep (cetirizine ≥ 6 months), cool compresses, avoid occlusion; secondary infection — topical antibiotic.",
age: "Infants and toddlers", specs: ["derm","paeds"],
keywords: ["infantile acropustulosis","acropustulosis of infancy","itchy pustules hands feet baby","recurrent pustules palms soles infant","post scabies pustules","pustules soles toddler","recurrent vesicles hands infant","acral pustulosis child"],
related: ["scabies-adult","neonatal-rashes","hfmd-child","eczema","ssti-child","palmoplantar-pustulosis","psoriasis","g6pd-deficiency","generalised-pruritus","hand-foot-dermatitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An infant with recurring crops of intensely itchy small pustules on the palms, soles and sides of the hands and feet — each crop lasting 1–2 weeks and returning every few weeks — has infantile acropustulosis, often after (sometimes unconfirmed) scabies; look carefully for scabies and treat the whole family with permethrin if any doubt, then use a mid- to high-potency topical steroid in short courses for flares and an antihistamine for sleep; it settles by itself by about age 3.${r(1,2)}</p>
<div class="glance">
<div><h4>Age</h4><p>2–10 mo onset.</p></div>
<div><h4>Site</h4><p>Palms, soles.</p></div>
<div><h4>Itch</h4><p>Intense.</p></div>
<div><h4>Exclude</h4><p>Scabies.</p></div>
<div><h4>Treat</h4><p>Topical steroid.</p></div>
<div><h4>Course</h4><p>Gone by 3 y.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, scabies is common; treat infant and all household contacts with ${dr("permethrin")} (or ${dr("sulphur_oint")} in young infants) when scabies cannot be excluded; recurrent acral pustules after adequate scabies treatment suggest acropustulosis — reassure and use short topical steroid courses ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon; underdiagnosed (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Unknown; possibly persistent hypersensitivity to scabies antigens producing sterile intraepidermal neutrophilic pustules.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Benefit of topical steroids (sustained vs temporary).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Red papules → vesicles → pustules on hands/feet.</li><li>Crops every 2–4 weeks; irritability, poor sleep.</li><li>Child otherwise well.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Scabies", "Burrows, family itch, mites"],["Hand-foot-mouth disease", "Oral ulcers, fever, single episode"],["Dyshidrotic eczema", "Older child, atopy"],["Impetigo", "Honey crusts, culture"],["Pustular psoriasis", "Plaques elsewhere, family history"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Skin scraping/dermoscopy for scabies.</li><li>Pustule swab/Gram stain if infection suspected.</li></ul>
` },

{ id: "staging", title: "Acropustulosis tool", html: `
<p>Enter age and flare details: the tool suggests management.</p>
<div class="calc" data-calc="iapucalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Exclude/treat scabies in all contacts.${r(1,2)}</li><li>Mid–high potency topical steroid for 1–2 weeks per flare.</li><li>${dr("cetirizine")} (≥ 6 months) for itch.</li><li>Refractory: dapsone (specialist, G6PD test first).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Secondary infection: topical ${dr("mupirocin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adopted/migrant children: scabies history common.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Repeated scabies treatments failing", "Consider acropustulosis; stop repeated scabicides"],["Severe sleep disturbance", "Antihistamine, steroid course"],["Considering dapsone", "G6PD screening"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Secondary infection, eczematisation, family distress.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>As needed; reassure resolution by 2–3 years.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant with recurrent acral pustules", [F.s("Look for scabies in family"), F.a, F.d("Scabies possible?"), F.b([["Yes", F.e("Treat all contacts with permethrin")], ["No", F.e("Acropustulosis: topical steroid, antihistamine")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Endless scabicide courses", "Irritant dermatitis", "Recognise acropustulosis"],["Ignoring family itch", "Ongoing scabies", "Examine contacts"],["Dapsone without G6PD", "Haemolysis", "Screen first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical sites?", "Palms and soles.")}
${qa("Intern/MO", "Common preceding condition?", "Scabies.")}
${qa("Specialist", "Second-line drug and test?", "Dapsone; G6PD.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Mancini AJ et al. Infantile acropustulosis revisited (via search summary). <a href="https://www.qxmd.com/r/9796580" target="_blank" rel="noopener">QxMD</a></li>
<li id="ref-2">Infantile acropustulosis chapter (via search summary). <a href="https://link.springer.com/chapter/10.1007/978-1-4614-6654-3_36" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Scabies link, steroids, dapsone, resolution", "<span class='warn'>Search summary</span>", "Case series/reviews"],["Morphology, cycle, differential", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "iapucalc"]], "qc")}
` }
]
});
