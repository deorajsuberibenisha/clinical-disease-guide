/* GLUT1 deficiency syndrome — NEW (batch N-431, 22 Dec 2026). Related: epilepsy-child, dystonia, microcephaly-macrocephaly, devdelay-child, first-seizure-adult, infspasm-child, developmental-epileptic-encephalopathies, inborn-errors-metabolism, genetic-counselling, speech-language-delay. Sources (search summaries): GeneReviews Glucose transporter type 1 deficiency syndrome (PubMed 20301603 — low CSF glucose on lumbar puncture with clinical features and pathogenic SLC2A1 variants; rare biallelic cases); 2020 international consensus PMC7469861 (age-specific ketogenic diet therapies remain the standard of care; paroxysmal dyskinesias and diet intolerance as challenges); phenotypic spectrum study PubMed 23443458; ketogenic diet review PubMed 31605543; diet-resistance review PubMed 39127841; PubMed 39641282 (no indicated drug therapy); triheptanoin Phase 2 protocol NCT01993186 and open-label NCT02036853; PMC4609610. Mechanism and inheritance, the classic and non-classic presentations, fasting lumbar puncture technique with CSF glucose and ratio thresholds, diet types and differential response of seizures versus movement and cognition, drugs that inhibit GLUT1, and supportive measures recalled, marked. Calculator: glutcalc. */
registerPage({
id: "glut1-deficiency",
title: "GLUT1 deficiency syndrome",
subtitle: "GeneReviews, consensus and trials (via search summary): diagnosis rests on low cerebrospinal fluid glucose found on lumbar puncture plus clinical features and pathogenic SLC2A1 variants, and rarely an individual with suggestive findings and hypoglycorrhachia has biallelic SLC2A1 variants; the 2020 international consensus states that age-specific ketogenic diet therapies remain the standard of care and lists paroxysmal dyskinesias and diet intolerance among continuing challenges; a 2024 review of diet resistance could not identify common features among poor responders; an overview notes there is no indicated drug therapy for this condition; triheptanoin is metabolised to ketone bodies, supplies tricarboxylic acid cycle intermediates and can support brain gluconeogenesis, and was trialled for patients unable to comply with or tolerate the diet, with early promise but efficacy not established; interest has grown in adapting the ketogenic diet for patients with apparently non-epileptic movement disorders. Recalled: caused by heterozygous (usually de novo) SLC2A1 variants reducing glucose transport across the blood–brain barrier, so the brain is starved of fuel while blood glucose is normal; classic presentation is infantile-onset seizures from about 3–4 months, often resistant to antiseizure medicines and typically worse before meals and better after eating, with acquired microcephaly, developmental delay, ataxia, dystonia and a mixed movement disorder; non-classic presentations include paroxysmal exercise-induced dyskinesia (often misdiagnosed as a functional disorder), paroxysmal eye–head movements in infancy, intermittent ataxia, alternating hemiplegia, early-onset absence epilepsy before age 4, and adults with spastic paraparesis; the diagnostic lumbar puncture must be done fasting for 4–6 hours with a simultaneous blood glucose — a CSF glucose below about 2.2 mmol/L or a CSF-to-blood ratio below about 0.45 supports the diagnosis, with low or low-normal CSF lactate; treatment is the ketogenic diet (classic, modified Atkins or medium-chain triglyceride), which typically abolishes seizures rapidly although movement problems and cognition respond less well, and should be started as early as possible and continued at least through brain growth; supportive measures — avoid fasting, give regular meals, avoid drugs that inhibit GLUT1 such as phenobarbital, caffeine in large amounts and methylxanthines, supplement carnitine and vitamins on the diet, and treat acidosis and kidney stones; any child with unexplained early seizures plus movement disorder deserves a lumbar puncture for glucose, since the diagnosis is treatable and often missed for years.",
age: "Infants, children and adults", specs: ["neuro","paeds"],
keywords: ["glut1 deficiency","slc2a1","low csf glucose","seizures worse before meals","ketogenic diet seizures","paroxysmal exercise induced dyskinesia","acquired microcephaly with seizures","early onset absence epilepsy"],
related: ["epilepsy-child","dystonia","microcephaly-macrocephaly","devdelay-child","first-seizure-adult","infspasm-child","developmental-epileptic-encephalopathies","inborn-errors-metabolism","genetic-counselling","speech-language-delay"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An infant with seizures that start at three or four months, resist antiseizure medicines and are worse before meals — later with a small head, delay, ataxia and dystonia — or an older child with exercise-induced dyskinesia dismissed as functional, should have a fasting lumbar puncture with a paired blood glucose: a CSF glucose under about 2.2 mmol/L or a CSF-to-blood ratio under about 0.45 points to GLUT1 deficiency, a treatable condition in which the ketogenic diet is the standard of care and should start as early as possible.${r(1,2)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Worse when hungry.</p></div>
<div><h4>Blood</h4><p>Glucose normal.</p></div>
<div><h4>CSF</h4><p>Glucose low.</p></div>
<div><h4>Gene</h4><p>SLC2A1.</p></div>
<div><h4>Treat</h4><p>Ketogenic diet.</p></div>
<div><h4>Avoid</h4><p>Fasting.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, this is a diagnosis worth chasing because it is treatable: any child with unexplained early seizures or a paroxysmal movement disorder should have a fasting lumbar puncture with a simultaneous blood glucose at JDWNRH before being labelled drug-resistant. A ketogenic diet needs a dietitian and family training — plan it rather than starting it informally ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Under-recognised; usually de novo heterozygous SLC2A1 variants (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reduced GLUT1 at the blood–brain barrier starves the brain of glucose while blood levels are normal; ketones enter by a different transporter, which is why the diet works.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Why some patients respond poorly to diet; the place of triheptanoin.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Infantile seizures from 3–4 months, worse before meals, drug-resistant.</li><li>Acquired microcephaly, developmental delay, ataxia, dystonia.</li><li>Non-classic: paroxysmal exercise-induced dyskinesia, early absence epilepsy, spastic paraparesis.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Other genetic epilepsies", "Normal CSF glucose"],["Mitochondrial disease", "Raised lactate, multisystem features"],["Functional movement disorder", "No fasting relationship; check CSF glucose first"],["CNS infection", "Low CSF glucose with pleocytosis and protein rise"],["Hypoglycaemia", "Low blood glucose too"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Fasting lumbar puncture with simultaneous blood glucose; CSF lactate.</li><li>SLC2A1 sequencing (gene panel if negative).</li><li>MRI and EEG are often non-specific.</li></ul>
` },

{ id: "staging", title: "GLUT1 deficiency tool", html: `
<p>Enter CSF and blood glucose: the tool calculates the ratio and guides treatment.</p>
<div class="calc" data-calc="glutcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Ketogenic diet (classic, modified Atkins or MCT) as early as possible.${r(1,2)}</li><li>Regular meals, avoid fasting; carnitine and vitamin supplements.</li><li>Avoid phenobarbital and large amounts of caffeine or methylxanthines.</li><li>Monitor for acidosis, kidney stones, lipids and growth.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug treats the transport defect; triheptanoin is investigational for diet-intolerant patients.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adults: diet is harder to sustain; dietetic support is essential.</li><li>Illness or surgery: avoid prolonged fasting, give glucose-free ketogenic-compatible fluids with specialist advice.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Seizures continue on diet", "Check ketone levels and adherence; review diagnosis"],["Exercise-induced dyskinesia only", "Still test CSF glucose; diet may help"],["Planned anaesthesia", "Avoid long fasts and dextrose-heavy fluids without advice"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Drug-resistant epilepsy, intellectual disability, movement disorder, diet side effects.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3-monthly in the first year of diet, then 6-monthly with dietetic and neurology review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unexplained early seizures or paroxysmal movement disorder", [F.s("Fasting lumbar puncture with paired blood glucose"), F.a, F.d("CSF glucose low or ratio under about 0.45?"), F.b([["Yes", F.e("GLUT1 deficiency likely: SLC2A1 test and start ketogenic diet")], ["No", F.e("Pursue other epilepsy and movement disorder causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Lumbar puncture after a meal", "Ratio falsely normal", "Fast 4–6 hours, take blood at the same time"],["Calling dyskinesia functional", "Treatable disease missed", "Check CSF glucose"],["Using phenobarbital", "Inhibits GLUT1", "Choose other antiseizure medicines"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which transporter?", "GLUT1, encoded by SLC2A1.")}
${qa("Intern/MO", "Diagnostic test?", "Fasting CSF glucose with paired blood glucose.")}
${qa("Specialist", "Standard of care?", "Age-appropriate ketogenic diet therapy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Glucose transporter type 1 deficiency syndrome (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/20301603/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">International consensus on GLUT1 deficiency, 2020 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7469861/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis on CSF glucose and SLC2A1, diet as standard of care, triheptanoin", "<span class='warn'>Search summary</span>", "GeneReviews/consensus"],["Presentations, fasting LP technique and thresholds, drug cautions", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "glutcalc"]], "qc")}
` }
]
});
