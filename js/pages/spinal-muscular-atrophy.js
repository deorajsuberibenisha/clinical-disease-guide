/* Spinal muscular atrophy (5q SMA) — NEW (batch N-186, 22 Dec 2026). Related: neuromuscular-child, duchenne-muscular-dystrophy, devdelay-child, palliative-child, scoliosis, newborn-examination, pneumonia-child, feeding-difficulties-child. Sources (search summaries): Glascock J, et al. Treatment algorithm for infants diagnosed with SMA through newborn screening (PubMed 29614695; 2019 Cure SMA update); newborn screening programmes and reviews (PMC9576300, PMC6004919, PMC10379202, PMC7175931, PMC10443376; Hyogo PMC10742789; Valencia PMC11755645; Quebec PMC12551087; Cambridge): US RUSP added SMA July 2018 due to effective therapies; 44 states/95% newborns by 2022; homozygous SMN1 deletion + SMN2 copy number powerful (not sole) predictor; early treatment outcomes depend on SMN2 copies and initial neurological status (nusinersen, onasemnogene, risdiplam); insurer variability for 4-copy infants; Quebec onasemnogene for 2–3 copies; labs report "4 or more" copies. Types 0–4 milestones, 2017 SMA standards of care (Mercuri/Finkel), NIV/cough assist, gastrostomy, scoliosis surgery, carrier frequency ~1:50, prenatal/carrier testing recalled, marked. Calculator: smacheck. */
registerPage({
id: "spinal-muscular-atrophy",
title: "Spinal muscular atrophy (5q SMA)",
subtitle: "5q spinal muscular atrophy is an autosomal recessive degeneration of anterior horn cells, caused by homozygous SMN1 deletion. It affects about 1 in 10,000 births. Severity depends largely on SMN2 copy number. Type 1 (onset under 6 months) causes floppy infants who never sit, with tongue fasciculations and paradoxical breathing, and death by age 2 without treatment. Types 2–4 are milder. Disease-modifying therapies (nusinersen, risdiplam, onasemnogene abeparvovec) work best before symptoms start, which drives newborn screening. Multidisciplinary standards of care cover respiratory, nutrition, orthopaedic and palliative needs.",
age: "Infancy (type 1) to adulthood (type 4)", specs: ["neuro","paeds","rehab"],
keywords: ["spinal muscular atrophy","SMA","SMN1 deletion","SMN2 copy number","floppy infant","tongue fasciculations","Werdnig-Hoffmann","nusinersen","risdiplam","onasemnogene abeparvovec","newborn screening SMA","motor neurone disease child"],
related: ["neuromuscular-child","duchenne-muscular-dystrophy","devdelay-child","palliative-child","scoliosis","pneumonia-child","feeding-difficulties-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">SMN2 copy number predicts severity;${r(2)} treatment outcome depends on SMN2 copies and status at start — earlier is better;${r(3)} newborn screening adopted because therapies work.${r(2)}</p>
<div class="glance">
<div><h4>Gene</h4><p>SMN1 deletion.</p></div>
<div><h4>Modifier</h4><p>SMN2 copies.</p></div>
<div><h4>Type 1</h4><p>Floppy, never sits.</p></div>
<div><h4>Sign</h4><p>Tongue fasciculation.</p></div>
<div><h4>Treat</h4><p>Gene/SMN therapy.</p></div>
<div><h4>Care</h4><p>Breathing, feeding.</p></div>
</div>
${box("bt", "Bhutan note", `<p>A floppy, alert infant with tongue fasciculations, absent reflexes and belly breathing needs urgent referral and genetic testing ${LB.loc()}. Disease-modifying drugs are costly and need referral/access programmes; respiratory, nutritional and palliative care can be delivered locally ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Historically the commonest genetic cause of infant death; carrier frequency ~1 in 40–60 ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of SMN protein → anterior horn cell death → symmetrical proximal weakness; SMN2 produces small amounts of functional SMN (more copies = milder).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Treating 4-copy screen-positive infants immediately vs monitoring; access to therapies varies.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Type", "Onset / best milestone"], [["0", "Prenatal; severe at birth"],["1", "&lt; 6 months; never sits"],["2", "6–18 months; sits, never walks"],["3", "&gt; 18 months; walks, may lose ability"],["4", "Adult; mild weakness"]])}
<p>Hypotonia, symmetrical proximal weakness (legs &gt; arms), areflexia, tongue fasciculations, bell-shaped chest, paradoxical breathing, alert face, feeding difficulty.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hypoxic-ischaemic encephalopathy, congenital myopathies/dystrophies, myasthenic syndromes, Pompe disease, Prader–Willi, infant botulism.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>SMN1 deletion testing and SMN2 copy number.${r(2)}</li><li>CK normal/mildly raised; EMG rarely needed.</li><li>Baseline respiratory, swallowing and nutrition assessment.</li></ul>
` },

{ id: "staging", title: "SMA tool", html: `
<p>Enter SMN2 copies and age: the tool predicts likely type and urgency.</p>
<div class="calc" data-calc="smacheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Disease-modifying: nusinersen (intrathecal), risdiplam (oral), onasemnogene abeparvovec (one-time IV gene therapy, weight/age limits) — as early as possible.${r(1,3)}</li><li>Respiratory: airway clearance, cough assist, NIV; vaccines incl. RSV prophylaxis where available.</li><li>Nutrition: swallow assessment, gastrostomy; avoid prolonged fasting.</li><li>Orthopaedic: seating, bracing, scoliosis surgery, hip care; physiotherapy.</li><li>Palliative care integrated, especially type 1 without access to therapy.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Nusinersen, risdiplam, onasemnogene (specialist, plain text); ${dr("prednisolone")} peri-gene therapy (liver protection).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Screen-positive newborns with 2–3 copies: treat urgently.</li><li>Families: carrier testing, prenatal diagnosis options.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["3-month-old floppy, alert, tongue fasciculations", "Urgent SMN1 test; respiratory review"],["Type 1 infant, no access to therapy", "Palliative and respiratory care plan with family"],["Child with SMA and pneumonia", "Early antibiotics, airway clearance, NIV"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Respiratory failure, aspiration, malnutrition, scoliosis, contractures, hip dislocation; gene therapy hepatotoxicity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neuromuscular MDT 3–6-monthly; motor scales; respiratory and nutrition monitoring.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Floppy weak infant with areflexia", [F.s("SMN1 deletion + SMN2 copies"), F.a, F.d("SMA confirmed?"), F.b([["Yes", F.e("Urgent disease-modifying therapy + MDT care")], ["No", F.e("Other neuromuscular/central causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Attributing floppiness to 'central' cause in alert infant", "Delay", "Check reflexes, tongue"],["Waiting for symptoms after screen-positive", "Lost motor neurones", "Treat early"],["No respiratory plan", "Crisis", "Anticipatory care"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gene?", "SMN1 (homozygous deletion).")}
${qa("Intern/MO", "Main severity modifier?", "SMN2 copy number.")}
${qa("Specialist", "Why newborn screening?", "Therapies are most effective before symptoms.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Glascock J, et al. Treatment algorithm for infants diagnosed with SMA through newborn screening (PubMed 29614695) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/29614695/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">SMA newborn screening review (PMC9576300) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/9576300" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Early treatment outcomes in SMA by SMN2 copy number (PMC10443376) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10443376" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["SMN2 prognosis, screening rationale, therapy outcomes", "<span class='warn'>Search summary</span>", "Reviews"],["Type table, care standards", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "smacheck"]], "qc")}
` }
]
});
