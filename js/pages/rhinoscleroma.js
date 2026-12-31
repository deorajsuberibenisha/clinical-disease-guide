/* Rhinoscleroma — NEW (batch N-395, 22 Dec 2026). Related: nasal-obstruction, nasal-polyps, epistaxis-adult, leprosy, tb-adult, orofacial-granulomatosis, nasal-septum-disorders, nonallergic-rhinitis, allergic-rhinitis, nasal-vestibulitis. Sources (search summaries): DermNet NZ Rhinoscleroma (organism, long-term antibiotics list, surgery for obstruction, antibiotics alone early); PMC4880720, PMC10248197, PMC1904057 reviews (Mikulicz cells pathognomonic, culture 50–60%, three stages, sclerotic stage, recurrence, prolonged course); J Laryngol Otol case. Endemic regions, stage names and features, extension sites, ciprofloxacin dose/duration and differentials recalled, marked. Calculator: rhsclcalc. */
registerPage({
id: "rhinoscleroma",
title: "Rhinoscleroma",
subtitle: "DermNet, reviews and case series (via search summary): chronic granulomatous infection by Klebsiella rhinoscleromatis (subspecies of K. pneumoniae), rarely K. ozaenae; Mikulicz cells (foamy macrophages) pathognomonic with plasma cells and Russell bodies; diagnosis by culture or classic histology — culture positive in only 50–60% in granulomatous stage; three stages — the late sclerotic stage has fibrosis with few Mikulicz cells; treatment — long-term antibiotics (streptomycin, tetracycline, rifampicin, co-trimoxazole, ciprofloxacin) plus surgery for airway obstruction; antibiotics alone may suffice early; hard to cure, prone to recur; prolonged course needed. Recalled: endemic in Central America, Africa, Middle East, India, Indonesia, Eastern Europe; poor hygiene, crowding; stages — catarrhal/atrophic (foul nasal discharge, crusting), granulomatous/proliferative (painless nodules, nasal deformity, \"Hebra nose\", epistaxis), sclerotic (fibrosis, stenosis of nose, larynx, trachea); may extend to sinuses, nasopharynx, larynx (subglottic stenosis), orbit; biopsy deep; ciprofloxacin 500–750 mg twice daily for at least 2–3 months (often until two negative cultures/biopsies); differentials — leprosy, TB, granulomatosis with polyangiitis, leishmaniasis, NK/T-cell lymphoma, rhinosporidiosis, syphilis.",
age: "Adolescents and adults (often 10–40 years) in endemic areas", specs: ["ent","id"],
keywords: ["rhinoscleroma","scleroma","klebsiella rhinoscleromatis","mikulicz cells","hebra nose","nasal granuloma klebsiella","chronic nasal crusting nodules","subglottic stenosis infection","scleroma respiratory"],
related: ["nasal-obstruction","nasal-polyps","epistaxis-adult","leprosy","tb-adult","orofacial-granulomatosis","nasal-septum-disorders","nonallergic-rhinitis","allergic-rhinitis","nasal-vestibulitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Years of foul nasal crusting that turns into painless, rubbery nodules deforming the nose — sometimes spreading to the throat and windpipe with hoarseness or noisy breathing — in someone from an endemic area suggests rhinoscleroma, a chronic Klebsiella infection; a deep biopsy shows the typical foamy Mikulicz cells, treatment is a long antibiotic course (usually ciprofloxacin for months until biopsies or cultures are negative), and narrowed airways may need surgery; relapse is common.${r(1,2)}</p>
<div class="glance">
<div><h4>Bug</h4><p>Klebsiella.</p></div>
<div><h4>Nose</h4><p>Crusts → nodules.</p></div>
<div><h4>Spread</h4><p>Larynx, trachea.</p></div>
<div><h4>Biopsy</h4><p>Mikulicz cells.</p></div>
<div><h4>Treat</h4><p>Months of antibiotics.</p></div>
<div><h4>Risk</h4><p>Relapse.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, chronic nasal masses or deformity should be biopsied by the ENT team at JDWNRH or regional referral hospitals (to exclude leprosy, TB, lymphoma and rhinosporidiosis) before treatment; ${dr("ciprofloxacin")} is available for the long course, with follow-up for relapse ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Endemic in parts of Central America, Africa, the Middle East and South and South-East Asia (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Klebsiella rhinoscleromatis survives inside macrophages, which become large foamy Mikulicz cells; chronic granulomatous inflammation progresses to fibrosis and narrowing of the airway.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Antibiotic choice and duration vary (ciprofloxacin, tetracyclines, rifampicin, co-trimoxazole, streptomycin); all agree courses must be prolonged.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Catarrhal/atrophic stage: purulent foul-smelling rhinorrhoea, crusting, nasal obstruction.</li><li>Granulomatous stage: painless bluish-red nodules, nasal deformity (Hebra nose), epistaxis, loss of smell.</li><li>Sclerotic stage: fibrosis, nasal/laryngeal/tracheal stenosis — hoarseness, stridor.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Leprosy", "Anaesthetic skin patches, thick nerves, slit-skin smear"],["Tuberculosis", "Caseating granulomas, AFB"],["Granulomatosis with polyangiitis", "ANCA, kidney/lung involvement"],["NK/T-cell lymphoma", "Destructive midline lesion, biopsy"],["Rhinosporidiosis", "Strawberry-like polyps, sporangia on histology"],["Mucocutaneous leishmaniasis", "Travel/endemic, amastigotes"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Deep biopsy: Mikulicz cells, Russell bodies; culture on MacConkey; PCR where available.</li><li>Nasal endoscopy, laryngoscopy; CT of sinuses/airway to map extent.</li></ul>
` },

{ id: "staging", title: "Rhinoscleroma tool", html: `
<p>Enter weight and findings: the tool stages the disease and suggests treatment.</p>
<div class="calc" data-calc="rhsclcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>${dr("ciprofloxacin")} 500–750 mg twice daily for at least 2–3 months, continued until two negative cultures/biopsies.${r(1,2)}</li><li>Alternatives: ${dr("doxycycline")} or ${dr("tetracycline")}, ${dr("cotrimoxazole")}, ${dr("rifampicin")}.</li><li>Surgery: debulking, dilatation or reconstruction for airway stenosis or deformity; tracheostomy for critical laryngeal stenosis.</li><li>Long-term follow-up for relapse.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Ciprofloxacin: tendon problems, QT effects, interactions; avoid in pregnancy where possible (specialist alternative).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: use alternatives to fluoroquinolones where possible (specialist advice).</li><li>Pregnancy: specialist choice of antibiotic.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Hoarseness and stridor with nasal scleroma", "Urgent airway assessment"],["Biopsy shows fibrosis only", "Repeat deeper biopsy; culture"],["Relapse after 3 months of treatment", "Re-biopsy, longer course"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Airway obstruction, nasal deformity, loss of smell, spread to orbit or sinuses, relapse.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>ENT review every 1–3 months during treatment; endoscopy for relapse for years.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic nasal crusting/nodules", [F.s("Endoscopy + deep biopsy"), F.a, F.d("Mikulicz cells?"), F.b([["Yes", F.e("Long antibiotic course ± surgery")], ["No", F.e("Look for leprosy, TB, GPA, lymphoma")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Short antibiotic courses", "Relapse", "Treat until biopsy/culture negative"],["Superficial biopsy", "Missed diagnosis", "Deep biopsy"],["Missing laryngeal spread", "Airway crisis", "Laryngoscopy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Causative organism?", "Klebsiella rhinoscleromatis.")}
${qa("Intern/MO", "Pathognomonic cell?", "Mikulicz cell.")}
${qa("Specialist", "Key principle of treatment?", "Prolonged antibiotics until negative cultures/biopsy, surgery for stenosis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">DermNet. Rhinoscleroma (via search summary). <a href="https://www.dermnetnz.org/topics/rhinoscleroma" target="_blank" rel="noopener">DermNet</a></li>
<li id="ref-2">Rhinoscleroma review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4880720" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Organism, histology, stages, long-term antibiotics", "<span class='warn'>Search summary</span>", "DermNet/reviews"],["Dose, duration, differentials", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "rhsclcalc"]], "qc")}
` }
]
});
