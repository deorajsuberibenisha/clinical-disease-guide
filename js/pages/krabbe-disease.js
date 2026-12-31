/* Krabbe disease (globoid cell leukodystrophy) — NEW (batch N-409, 22 Dec 2026). Related: metachromatic-leukodystrophy, x-linked-adrenoleukodystrophy, lysosomal-storage-disorders, developmental-regression, infant-colic, cerebral-palsy, newborn-blood-spot-screening, inborn-errors-metabolism, genetic-counselling, spasticity-management. Sources (search summaries): GeneReviews Krabbe disease (NBK1238 / PubMed 20301416); consensus guidelines infantile Krabbe (PubMed 29391017 — screening, testing before 14 days, treatment < 30 days); psychosine review (PubMed 32089546 — second tier, saposin A, late fall); PMC9092415, PMC8162352, PMC8020262, PMC5548593 (screening specificity, late-infantile HSCT outcomes, case series < 6 weeks); CDC stacks. Clinical stages, later-onset features, CSF, imaging, NCS, HSCT limitations recalled, marked. Calculator: krabcalc. */
registerPage({
id: "krabbe-disease",
title: "Krabbe disease (globoid cell leukodystrophy)",
subtitle: "Reviews, GeneReviews NBK1238 and consensus guidelines (via search summary): fatal inherited lysosomal disorder from β-galactocerebrosidase (GALC) deficiency with raised psychosine, toxic to myelin; diagnosis usually made after significant symptoms, past when HSCT works; newborn screening — GALC activity in dried blood spots, second-tier psychosine improves specificity; low-GALC newborn needs urgent psychosine and GALC genetic testing before 14 days; outcomes may improve if infantile disease treated before 30 days (case series transplanted before 6 weeks); GALC activity alone poor specificity; psychosine raised also in saposin A deficiency and falls in late disease; benefit of detecting later-onset forms uncertain; HSCT prolongs life and improves function in late-infantile Krabbe, especially if presymptomatic. Recalled: infantile form (~85%) onset 3–6 months — extreme irritability, feeding difficulty, stiffness, fisted hands, fevers without infection, then opisthotonus, blindness, seizures, decerebrate posture, death by 2 years; later-onset forms — gait problems, vision loss, spastic paraparesis; CSF protein high; MRI — periventricular/cerebellar white matter, thalamic hyperdensity on CT, optic nerve enlargement; NCS demyelinating neuropathy; HSCT does not fully prevent peripheral neuropathy/motor problems.",
age: "Infants (3–6 months); later-onset children/adults", specs: ["neuro","paeds","neo"],
keywords: ["krabbe disease","globoid cell leukodystrophy","galc deficiency","galactocerebrosidase","psychosine","irritable infant stiffness","leukodystrophy infant","newborn screening krabbe","infant extreme irritability regression"],
related: ["metachromatic-leukodystrophy","x-linked-adrenoleukodystrophy","lysosomal-storage-disorders","developmental-regression","infant-colic","cerebral-palsy","newborn-blood-spot-screening","inborn-errors-metabolism","genetic-counselling","spasticity-management"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A previously well infant of 3–6 months who becomes extremely irritable, stiff and difficult to feed, with unexplained fevers and loss of milestones, may have infantile Krabbe disease; check GALC enzyme and psychosine urgently — transplant (HSCT) only helps if given before symptoms, ideally in the first month after a positive newborn screen, so siblings and screen-positive babies need immediate referral; otherwise care is supportive and palliative.${r(1,2)}</p>
<div class="glance">
<div><h4>Age</h4><p>3–6 months.</p></div>
<div><h4>Signs</h4><p>Irritable, stiff.</p></div>
<div><h4>Enzyme</h4><p>GALC low.</p></div>
<div><h4>Marker</h4><p>Psychosine.</p></div>
<div><h4>Treat</h4><p>HSCT &lt; 30 days.</p></div>
<div><h4>Else</h4><p>Palliative.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, newborn screening for Krabbe is not routine; an infant with progressive irritability, stiffness and regression needs MRI and paediatric neurology at JDWNRH, enzyme testing abroad, and family genetic counselling; provide palliative support and ${dr("baclofen")}/${dr("diazepam")} for spasms ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 100,000 births (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>GALC deficiency leads to psychosine accumulation, killing oligodendrocytes and Schwann cells; globoid macrophages fill white matter.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Value of screening for later-onset forms is uncertain.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Stage 1: irritability, hypersensitivity, feeding difficulty, stiffness, fevers.</li><li>Stage 2: opisthotonus, rapid regression, seizures, optic atrophy.</li><li>Stage 3: decerebrate, blind, deaf.</li><li>Later-onset: gait disorder, vision loss, spasticity.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Infant colic", "Thriving, normal tone"],["Cerebral palsy", "Non-progressive"],["MLD", "Later onset, low ARSA"],["Canavan/Alexander disease", "Macrocephaly"],["Meningitis/encephalitis", "Acute, CSF cells"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Leukocyte GALC activity, dried-blood-spot psychosine, GALC genetics.</li><li>MRI brain, CSF protein, nerve conduction.</li></ul>
` },

{ id: "staging", title: "Krabbe tool", html: `
<p>Enter psychosine and age: the tool suggests risk and urgency.</p>
<div class="calc" data-calc="krabcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Presymptomatic infantile (screen-positive, high psychosine): HSCT ideally before 30 days.${r(1,2)}</li><li>Late-infantile/juvenile presymptomatic: HSCT.</li><li>Symptomatic infantile: palliative care, feeding support, spasm control (${dr("baclofen")}, ${dr("diazepam")}), seizure treatment.</li><li>Genetic counselling; prenatal testing.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Treat irritability and pain; avoid unnecessary investigations in end-stage disease.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Siblings: test at birth.</li><li>Future pregnancies: prenatal/preimplantation diagnosis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Screen-positive newborn day 7", "Psychosine and genetics before day 14"],["Symptomatic 6-month-old", "Palliative care planning"],["Low GALC but low psychosine", "Likely later-onset/carrier — monitor"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Rapid death in infantile form; neuropathy after HSCT.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Transplant follow-up; neurodevelopmental monitoring.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Low GALC on screen or symptomatic infant", [F.s("Psychosine + genetics"), F.a, F.d("High psychosine, presymptomatic?"), F.b([["Yes", F.e("Urgent HSCT < 30 days")], ["No", F.e("Monitor (late-onset) or palliative")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it colic", "Missed window", "Look for stiffness/regression"],["Waiting weeks for confirmation", "Transplant too late", "Urgent testing"],["GALC alone", "False positives", "Add psychosine"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Toxic metabolite?", "Psychosine.")}
${qa("Intern/MO", "Typical age of onset?", "3–6 months.")}
${qa("Specialist", "Ideal HSCT timing?", "Before 30 days in infantile form.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Krabbe disease (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1238/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Consensus guidelines for newborn screening and treatment of infantile Krabbe disease (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/29391017/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Enzyme, psychosine, screening, HSCT timing", "<span class='warn'>Search summary</span>", "GeneReviews/consensus"],["Stages, imaging, later-onset features", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "krabcalc"]], "qc")}
` }
]
});
