/* Primary ciliary dyskinesia — NEW (batch N-453, 22 Dec 2026). Related: bronchiectasis-adult, cystic-fibrosis, rhinosinusitis-adult, otitis-media-effusion, chronic-suppurative-otitis-media, male-infertility, genetic-counselling, heterotaxy, sinusitis-child, nonallergic-rhinitis. Sources (search summaries): Joint ERS/ATS guideline for the diagnosis of primary ciliary dyskinesia, Eur Respir J 2025;66:2500745 (PubMed 41005984 — merged guideline recommending nasal nitric oxide, high-speed video microscopy and immunofluorescence as adjunct tests alongside transmission electron microscopy or genetics; no adjunct test able to diagnose or rule out the condition alone; genetic diagnosis encouraged with referral to an experienced centre); ERS technical standard for nasal nitric oxide measurement in children, Breathe 2025;21:240230 (child-centred standard including pre-school children; testing delayed two to four weeks after an infective exacerbation; exhalation against resistance and breath-hold manoeuvres preferred; nasal brushing or biopsy after rather than before measurement); PMC5584715. The neonatal respiratory distress history and the screening questions, the minority frequency of the full Kartagener triad, ear and fertility involvement, the association with heterotaxy, and the management principles borrowed from bronchiectasis care recalled, marked. Calculator: pcdcalc. */
registerPage({
id: "primary-ciliary-dyskinesia",
title: "Primary ciliary dyskinesia",
subtitle: "Joint ERS/ATS diagnostic guideline and an ERS technical standard (via search summary): the European Respiratory Society and American Thoracic Society merged their earlier separate diagnostic guidelines into one evidence-based document published in the European Respiratory Journal in 2025, which recommends nasal nitric oxide, high-speed video microscopy and immunofluorescence as adjunct tests alongside transmission electron microscopy or genetics, the panel stating that no adjunct test works alone to diagnose or rule out the condition and encouraging genetic diagnosis and referral to an experienced centre; the European Respiratory Society also issued a child-centred technical standard for nasal nitric oxide measurement, including for pre-school children, to support earlier diagnosis, which recommends delaying testing for two to four weeks after an infective airway exacerbation because infections can lower readings, prefers the manoeuvres of exhalation against resistance and breath-hold, and advises that nasal brushing or biopsy should follow the measurement rather than precede it. Recalled: the history that should prompt testing, and that is repeatedly missed, is UNEXPLAINED NEONATAL RESPIRATORY DISTRESS IN A TERM BABY — about three-quarters of affected newborns have tachypnoea, oxygen requirement or lobar collapse in the first days of life with no other explanation, and this, together with a wet-sounding cough every day from early infancy and a year-round blocked or runny nose from the first weeks, is a far better screening question than situs inversus; the classic triad of situs inversus, bronchiectasis and sinusitis, called Kartagener syndrome, occurs in fewer than half, so a normal chest radiograph with the heart on the left does not exclude the diagnosis and that assumption costs years of delay; persistent glue ear with hearing loss from infancy, often with prolonged otorrhoea after grommet insertion, and male infertility from immotile sperm with reduced female fertility complete the picture, and heterotaxy with complex congenital heart disease is over-represented; the management principles are borrowed from cystic fibrosis and bronchiectasis care — daily airway clearance physiotherapy, prompt and prolonged antibiotics for exacerbations guided by sputum culture, annual or more frequent spirometry and sputum surveillance, influenza and pneumococcal vaccination, and avoidance of tobacco smoke — while grommets are often best avoided in favour of hearing aids because of persistent discharge, and lung transplantation is the endpoint for advanced disease.",
age: "Newborns, children and adults", specs: ["resp","ent","paeds"],
keywords: ["primary ciliary dyskinesia","kartagener syndrome","unexplained neonatal respiratory distress in a term baby","daily wet cough from infancy","nasal nitric oxide testing","situs inversus with bronchiectasis","persistent glue ear with otorrhoea after grommets","immotile sperm infertility"],
related: ["bronchiectasis-adult","cystic-fibrosis","rhinosinusitis-adult","otitis-media-effusion","chronic-suppurative-otitis-media","male-infertility","genetic-counselling","heterotaxy","sinusitis-child","nonallergic-rhinitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Unexplained respiratory distress in a term newborn, a daily wet cough from early infancy and a year-round blocked nose is primary ciliary dyskinesia until proved otherwise — situs inversus is present in fewer than half, so a normal chest radiograph does NOT exclude it; measure nasal nitric oxide, but no single test rules the condition in or out.${r(1,2)}</p>
<div class="glance">
<div><h4>Newborn</h4><p>Distress, term.</p></div>
<div><h4>Cough</h4><p>Wet, daily.</p></div>
<div><h4>Nose</h4><p>Always blocked.</p></div>
<div><h4>Situs</h4><p>Normal in most.</p></div>
<div><h4>Screen</h4><p>Nasal nitric oxide.</p></div>
<div><h4>Confirm</h4><p>Genetics.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ask two questions of every child with recurrent chest infection: was there unexplained respiratory distress at term birth, and has the cough been wet every day since infancy? Those two answers find this diagnosis far more often than looking for situs inversus. Daily airway clearance physiotherapy and prompt prolonged antibiotics for exacerbations are the mainstays, and hearing aids are often better than grommets, which discharge persistently ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Autosomal recessive motile ciliopathy with many causative genes ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Defective ciliary structure or beating impairs mucociliary clearance in airways, middle ear and sinuses, and disturbs left-right determination in the embryo.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No adjunct test diagnoses or excludes the condition alone.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Unexplained neonatal respiratory distress in a term baby in about three-quarters; daily wet cough from early infancy; year-round rhinitis from the first weeks.</li><li>Bronchiectasis, chronic rhinosinusitis, persistent glue ear with hearing loss and prolonged otorrhoea after grommets.</li><li>Situs inversus in fewer than half, heterotaxy with complex congenital heart disease over-represented; male infertility from immotile sperm, reduced female fertility.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Cystic fibrosis", "Raised sweat chloride; pancreatic insufficiency"],["Immunodeficiency", "Immunoglobulins and vaccine responses abnormal"],["Recurrent aspiration", "Swallow assessment, neurological history"],["Asthma with infection", "Reversible obstruction; cough not daily and wet"],["Post-infectious bronchiectasis", "Clear preceding severe infection"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Nasal nitric oxide, delayed two to four weeks after an infective exacerbation, by exhalation against resistance or breath-hold.</li><li>High-speed video microscopy and immunofluorescence as adjuncts; transmission electron microscopy and genetic testing for confirmation, after the nitric oxide measurement.</li><li>Sweat chloride and immunoglobulins to exclude mimics; spirometry, sputum culture, chest imaging, audiology.</li></ul>
` },

{ id: "staging", title: "Primary ciliary dyskinesia tool", html: `
<p>Enter nasal nitric oxide and age, and note features: the tool weighs the diagnosis and orders the tests correctly.</p>
<div class="calc" data-calc="pcdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Daily airway clearance physiotherapy; prompt and prolonged antibiotics for exacerbations guided by sputum culture.${r(1,2)}</li><li>Regular spirometry and sputum surveillance; influenza and pneumococcal vaccination; avoid tobacco smoke.</li><li>Hearing aids often preferable to grommets, which discharge persistently; audiology follow-up.</li><li>Refer to an experienced centre; lung transplantation for advanced disease; fertility counselling.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("azithromycin")} is used as for other bronchiectasis; no disease-specific drug exists.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Newborns: term babies with unexplained distress are the group most often missed.</li><li>Adults: bronchiectasis, sinus disease and fertility are the main issues.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Normal chest radiograph with heart on the left", "Does not exclude it — fewer than half have situs inversus"],["Recent chest infection", "Delay nasal nitric oxide by 2-4 weeks"],["Persistent otorrhoea after grommets", "Consider hearing aids instead"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Progressive bronchiectasis and respiratory failure, hearing loss, infertility, complications of associated heart disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3-6-monthly review in childhood with spirometry and sputum culture; annual audiology and imaging as indicated.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with daily wet cough and year-round rhinitis", [F.s("Ask about neonatal distress at term; nasal nitric oxide; sweat chloride and immunoglobulins"), F.a, F.d("Nasal nitric oxide low with a supportive history?"), F.b([["Yes", F.e("Confirm with genetics or electron microscopy at an experienced centre; start airway clearance")], ["No", F.e("Consider cystic fibrosis, immunodeficiency or aspiration")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Looking only for situs inversus", "Years of delay", "Ask about neonatal distress and daily wet cough"],["Testing nitric oxide during infection", "Falsely low reading", "Delay 2-4 weeks"],["Brushing before measuring", "Measurement invalidated", "Measure first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which triad carries the eponym Kartagener?", "Situs inversus, bronchiectasis and sinusitis.")}
${qa("Intern/MO", "What proportion have neonatal respiratory distress?", "About three-quarters.")}
${qa("Specialist", "Can nasal nitric oxide alone make the diagnosis?", "No — no adjunct test diagnoses or excludes it alone.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Joint ERS/ATS guideline for the diagnosis of primary ciliary dyskinesia (via search summary). <a href="https://publications.ersnet.org/content/erj/66/6/2500745" target="_blank" rel="noopener">Eur Respir J</a></li>
<li id="ref-2">ERS technical standard for nasal nitric oxide measurement in children (via search summary). <a href="https://publications.ersnet.org/content/breathe/21/2/240230" target="_blank" rel="noopener">Breathe</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnostic test recommendations and their limits, nasal nitric oxide technique and timing, order of brushing and measurement, referral advice", "<span class='warn'>Search summary</span>", "ERS/ATS 2025"],["Neonatal history and screening questions, minority frequency of the full triad, ear and fertility involvement, heterotaxy association, management principles", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pcdcalc"]], "qc")}
` }
]
});
