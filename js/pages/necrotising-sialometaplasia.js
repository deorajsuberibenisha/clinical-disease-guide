/* Necrotising sialometaplasia — NEW (batch N-423, 22 Dec 2026). Related: oral-cancer, salivary-gland-disorders, salivary-gland-tumours, oral-candidiasis, oral-lesions, oral-growths, recurrent-aphthous-stomatitis, dental-appliances-dentures, eating-disorders, tobacco-dependence. Sources (search summaries): PMC7359558 (benign self-limiting, hard palate, crateriform ulcer misdiagnosed as carcinoma); NYU pathology case of the week; OUHSC pathology; PMC3162854, PMC2671828 (incisional biopsy necessary, IHC); Medscape; Dental Update (oral medicine); J Med Case Rep 2011 (1752-1947-5-406); tonsillar pillar case (PMC7864363); J Can Dent Assoc 73:333 (healing ~5 weeks). Pathogenesis, triggers, demographics, site/size, evolution, other sites, management, 3–12-week range, re-biopsy rule recalled, marked. Calculator: nsmcalc. */
registerPage({
id: "necrotising-sialometaplasia",
title: "Necrotising sialometaplasia",
subtitle: "Case reports and reviews (via search summary): benign, self-limiting, rare inflammatory disease of salivary glands; most often hard palate — ulcerative mass or swelling with pain/discomfort; crateriform ulcer with indurated well-delineated borders, often misdiagnosed as carcinoma; average healing ~5 weeks (palatal minor glands); histological mimics — mucoepidermoid and squamous cell carcinoma; pseudoepitheliomatous hyperplasia; bland metaplastic squamous cells; incisional biopsy necessary — inadequate specimens risk misdiagnosis; immunohistochemistry (myoepithelial cells, cytokeratins) helps. Recalled: ischaemic infarction of minor salivary gland lobules; triggers — local anaesthetic injection, dentures, trauma, surgery, smoking, vomiting (bulimia), intubation, radiotherapy; men 40s–50s; typically unilateral at junction of hard and soft palate, 1–3 cm, may start as painful swelling then ulcerate within days; numbness; also lip, retromolar, tonsil, larynx; management — reassure after biopsy, saline/chlorhexidine rinses, analgesia, stop smoking, remove trauma; heals by secondary intention in 3–12 weeks (recalled range); no surgery; re-biopsy if not healing by ~8–12 weeks.",
age: "Adults (often 40–60 years)", specs: ["ent","surg"],
keywords: ["necrotising sialometaplasia","necrotizing sialometaplasia","palate ulcer","hard palate ulcer mimics cancer","crater ulcer roof of mouth","painful palatal swelling","benign palate ulcer","salivary gland infarction"],
related: ["oral-cancer","salivary-gland-disorders","salivary-gland-tumours","oral-candidiasis","oral-lesions","oral-growths","recurrent-aphthous-stomatitis","dental-appliances-dentures","eating-disorders","tobacco-dependence"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A deep, crater-like ulcer with raised firm edges on the back of the hard palate that appears quickly (often after a dental injection, denture trauma, intubation or repeated vomiting) can look exactly like cancer but may be necrotising sialometaplasia — a benign infarction of minor salivary glands; take an adequate incisional biopsy read by an experienced pathologist, then reassure, give rinses and analgesia, and expect healing over about 5 weeks (up to 12); re-biopsy any ulcer not healed by then.${r(1,2)}</p>
<div class="glance">
<div><h4>Site</h4><p>Hard palate.</p></div>
<div><h4>Look</h4><p>Crater ulcer.</p></div>
<div><h4>Mimic</h4><p>SCC/MEC.</p></div>
<div><h4>Need</h4><p>Biopsy.</p></div>
<div><h4>Heals</h4><p>~5 weeks.</p></div>
<div><h4>Not healed</h4><p>Re-biopsy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, any palatal ulcer lasting over 2–3 weeks, especially in doma (betel/areca) chewers or smokers, needs biopsy at JDWNRH (ENT/dental) to exclude cancer; once necrotising sialometaplasia is confirmed, reassure and give chlorhexidine rinses and ${dr("paracetamol")} ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; men more, middle age (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Vascular compromise of minor salivary gland lobules causes acinar necrosis, followed by squamous metaplasia of ducts and healing — histology can mimic carcinoma.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Healing time estimates (≈ 5 weeks vs up to 12).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Painful swelling then deep ulcer (1–3 cm), unilateral palate.</li><li>Indurated, well-demarcated edges.</li><li>Numbness, minimal systemic symptoms.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Squamous cell carcinoma", "Persistent, risk factors, atypia"],["Mucoepidermoid carcinoma", "Mass, histology"],["Traumatic ulcer", "Clear cause, shallow"],["Mucormycosis/invasive fungal", "Black eschar, diabetic, unwell"],["Syphilis/TB ulcer", "Serology, AFB"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Adequate incisional biopsy; IHC if doubtful.</li><li>Serology/cultures if infection suspected.</li></ul>
` },

{ id: "staging", title: "Sialometaplasia tool", html: `
<p>Enter weeks since onset: the tool suggests next steps.</p>
<div class="calc" data-calc="nsmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Biopsy-proven: reassurance, rinses, analgesia.${r(1,2)}</li><li>Remove trauma (denture adjustment); stop smoking.</li><li>No excision needed.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Chlorhexidine mouthwash; ${dr("paracetamol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Bulimia: address eating disorder.</li><li>Diabetics: exclude invasive fungal infection.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Pathology suggests carcinoma, history suggests NSM", "Expert pathology review before surgery"],["Not healing at 12 weeks", "Re-biopsy"],["Bilateral lesions", "Still possible; biopsy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Misdiagnosis leading to unnecessary surgery.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Every 2–4 weeks until healed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Palatal crater ulcer", [F.s("Incisional biopsy"), F.a, F.d("Necrotising sialometaplasia?"), F.b([["Yes", F.e("Reassure, rinses; review until healed")], ["No", F.e("Manage per histology")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Radical surgery on biopsy 'SCC'", "Overtreatment", "Clinicopathological correlation"],["No biopsy", "Missed cancer", "Always biopsy"],["Superficial biopsy", "Misdiagnosis", "Adequate depth"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Usual site?", "Hard palate.")}
${qa("Intern/MO", "Main mimic?", "Squamous cell or mucoepidermoid carcinoma.")}
${qa("Specialist", "Natural history?", "Heals spontaneously in weeks.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Necrotising sialometaplasia case and review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7359558" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Necrotizing sialometaplasia (J Can Dent Assoc, via search summary). <a href="https://www.cda-adc.ca/jadc/vol-73/issue-4/333.pdf" target="_blank" rel="noopener">CDA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Benign, palate, mimics, biopsy, healing ~5 weeks", "<span class='warn'>Search summary</span>", "Reviews/case"],["Triggers, demographics, 12-week rule", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "nsmcalc"]], "qc")}
` }
]
});
