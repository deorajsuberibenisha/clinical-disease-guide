/* Williams syndrome — NEW (batch N-169, 22 Dec 2026). Related: chd-child, achd-adult, devdelay-child, calcium-adult, htn-child, adhd-autism-child, down-child, prader-willi-syndrome, thyroid-child. Sources (search summaries): Morris CA, Braddock SR, AAP Council on Genetics. Health care supervision for children with Williams syndrome. Pediatrics 2020 (peds.2019-3761): cardiovascular disease ~80% (most commonly SVAS); hypercalcaemia more common under 2; educate on hypercalcaemia symptoms. GeneReviews (NBK1249): 1.5–1.8 Mb 7q11.23 deletion; SVAS commonest, peripheral pulmonary stenosis in infancy; endocrine — early puberty, hypercalcaemia, hypercalciuria, hypothyroidism, diabetes; nephrology for persistent hypercalcaemia (diet, steroids, pamidronate); surgery for SVAS, PA stenosis, renal artery stenosis. IDD Toolkit: hypertension → assess arterial stenosis, renal disease, hypercalcaemia. Anaesthesia/sudden death risk, avoid vitamin D supplements, developmental profile recalled, marked. Calculator: wscheck. */
registerPage({
id: "williams-syndrome",
title: "Williams syndrome",
subtitle: "Williams syndrome is caused by a 7q11.23 microdeletion that includes the elastin gene. Children have characteristic facial features, a very sociable personality with intellectual disability, and supravalvar aortic stenosis or other arterial narrowing. They can also have hypercalcaemia (especially in infancy), hypertension, endocrine problems, hearing loss and joint problems. Follow the AAP health-supervision schedule with lifelong cardiac and BP monitoring.",
age: "All ages", specs: ["paeds","medicine","cardio"],
keywords: ["Williams syndrome","Williams-Beuren syndrome","7q11.23 deletion","elastin","supravalvar aortic stenosis","supravalvular aortic stenosis","infantile hypercalcaemia","elfin face","cocktail party personality"],
related: ["chd-child","achd-adult","devdelay-child","calcium-adult","htn-child","adhd-autism-child","down-child","prader-willi-syndrome","thyroid-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">7q11.23 deletion;${r(2)} cardiovascular disease in ~80%, mostly SVAS;${r(1)} hypercalcaemia mainly under 2 years;${r(1)} hypertension needs a search for arterial stenosis.${r(3)}</p>
<div class="glance">
<div><h4>Heart</h4><p>SVAS, PPS.</p></div>
<div><h4>Calcium</h4><p>High in infancy.</p></div>
<div><h4>BP</h4><p>Check both arms.</p></div>
<div><h4>Development</h4><p>ID, sociable.</p></div>
<div><h4>Endocrine</h4><p>Thyroid, diabetes.</p></div>
<div><h4>Anaesthesia</h4><p>High risk.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Microarray/FISH testing is sent abroad; refer infants with a murmur and typical features to the JDWNRH paediatric cardiology clinic ${LB.loc()}. Avoid routine vitamin D and calcium supplements until calcium is checked ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Prevalence about 1 in 7500–10 000; deletion is usually de novo; affected adults have 50% transmission risk ${LB.exp()}.</p>
` },

{ id: "patho", title: "Clinical features", html: `
<ul><li>Face: broad forehead, periorbital fullness, stellate iris, wide mouth, full lips.</li><li>Cardiovascular: SVAS, peripheral pulmonary stenosis, coarctation, renal artery stenosis, hypertension.</li><li>Feeding difficulty, colic, failure to thrive in infancy.</li><li>Intellectual disability with relative strength in language and music; anxiety, ADHD, overfriendliness.</li><li>Hyperacusis, hearing loss, dental anomalies, joint contractures, constipation.</li></ul>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surveillance intervals in the AAP report and UK guideline differ slightly.${r(1)}</p>
` },

{ id: "presentation", title: "Diagnosis", html: `
<p>Chromosomal microarray or FISH for 7q11.23 deletion.${r(2)}</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Noonan syndrome, 22q11 deletion, fetal alcohol syndrome, isolated SVAS (elastin variant), Kabuki syndrome.</p>
` },

{ id: "invest", title: "Evaluation at diagnosis", html: `
<ul><li>Cardiology with echo; 4-limb BP; calcium, urine calcium:creatinine, thyroid function, renal ultrasound; hearing, eye, development assessment.${r(1,2)}</li></ul>
` },

{ id: "staging", title: "Williams syndrome checklist", html: `
<p>Tick features: the tool suggests testing and surveillance needs.</p>
<div class="calc" data-calc="wscheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cardiology follow-up lifelong; surgery for significant SVAS, PA or renal artery stenosis.${r(2)}</li><li>Hypercalcaemia: stop vitamin D/calcium supplements, low-calcium diet, hydration; nephrology if persistent (steroids, pamidronate).${r(2)}</li><li>Early intervention, therapies, school support; manage anxiety/ADHD.</li><li>Anaesthesia only in experienced centres (risk of cardiac arrest).</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("amlodipine")} for hypertension once stenosis assessed; ${dr("thyroxine")} if hypothyroid; ${dr("lactulose")} for constipation.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adults: hypertension, diabetes, obesity, anxiety, early ageing; transition to adult care.</li><li>Pregnancy (affected women): cardiac review.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Infant irritable, vomiting, constipated", "Check calcium"],["Teenager BP 150/95", "Look for renal artery stenosis/coarctation, calcium"],["Child needs dental GA", "Cardiac review; experienced anaesthetic team"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Sudden cardiac death (especially with anaesthesia), nephrocalcinosis, hypertension, social vulnerability.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual BP both arms, calcium (more often under 2), urinalysis, thyroid every few years, hearing, vision, developmental review.${r(1)}</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with SVAS or typical features", [F.s("Microarray/FISH 7q11.23"), F.a, F.d("Deletion confirmed?"), F.b([["Yes", F.e("Cardiology, calcium, BP, development — AAP schedule")], ["No", F.e("Consider elastin variant, other syndromes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Routine vitamin D in WS infant", "Hypercalcaemia", "Check calcium first"],["Routine GA without cardiac review", "Cardiac arrest", "Plan anaesthesia"],["Treating hypertension without imaging", "Missed renal artery stenosis", "Investigate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gene deleted causing SVAS in WS?", "Elastin (ELN).")}
${qa("Intern/MO", "Metabolic abnormality in infants?", "Hypercalcaemia.")}
${qa("Specialist", "Commonest cardiac lesion?", "Supravalvar aortic stenosis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Morris CA, Braddock SR; AAP Council on Genetics. Health care supervision for children with Williams syndrome. Pediatrics 2020 (via search summary). <a href="https://www.williams-syndrome.org/files/paragraphs/pdf/peds.2019-3761.full_.pdf" target="_blank" rel="noopener">Pediatrics</a></li>
<li id="ref-2">GeneReviews. Williams syndrome (NBK1249) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1249/" target="_blank" rel="noopener">GeneReviews</a></li>
<li id="ref-3">IDD Toolkit. Williams syndrome health watch table (via search summary). <a href="https://iddtoolkit.vkcsites.org/?p=610" target="_blank" rel="noopener">IDD Toolkit</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics, CVD, calcium, management", "<span class='warn'>Search summary</span>", "AAP/GeneReviews"],["Facial features, anaesthesia risk, prevalence", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "wscheck"]], "qc")}
` }
]
});
