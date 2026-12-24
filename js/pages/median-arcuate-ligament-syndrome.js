/* Median arcuate ligament syndrome (coeliac artery compression) — NEW (batch N-298, 22 Dec 2026). Related: chronic-mesenteric-ischaemia, sma-syndrome, nutcracker-syndrome, functional-dyspepsia, mesenteric-ischaemia, eating-disorders, gallstones-adult, functional-biliary-disorders, abdominal-wall-pain, ibs-adult. Sources (search summaries): PMC5439141 2017 review (duplex, CTA, MRA; lateral aortogram traditional gold standard); PubMed 35356549 prospective 52-patient laparoscopic cohort (CTA ≥ 50% stenosis + duplex PSV ≥ 2.0 m/s); PMC10154560 2023 diagnostic cohort; single-centre series (laparoscopic release improves epigastric pain; hybrid with endovascular support; laparoscopic better than open). Demographics, diagnostic controversy, coeliac block, outcome predictors and stent-alone failure recalled, marked. Calculator: malscalc. */
registerPage({
id: "median-arcuate-ligament-syndrome",
title: "Median arcuate ligament syndrome (coeliac artery compression)",
subtitle: "Compression of the coeliac artery (and coeliac plexus) by the median arcuate ligament of the diaphragm, worse in expiration, causing postprandial epigastric pain, nausea, weight loss and food fear. More common in young thin women (recalled). Radiological compression is common in asymptomatic people, and the diagnosis is controversial, so it requires exclusion of other causes (recalled). Diagnosis (via search summary): Duplex ultrasound: raised coeliac peak systolic velocity (PSV) in expiration, typically over 200 cm/s (one cohort used 2.0 m/s or more), falling on inspiration; CTA or MRA: hook-shaped focal narrowing of the proximal coeliac artery (50% or more), with post-stenotic dilatation; Lateral aortography has traditionally been the gold standard; Exclude peptic disease, biliary disease, pancreatitis and gastroparesis (endoscopy, US, gastric emptying study). A coeliac plexus block may predict response (recalled); Treatment (via search summary): Laparoscopic (or robotic) median arcuate ligament release with coeliac ganglion neurolysis. Better than open surgery, owing to visualisation and complete fibre division; Endovascular stenting or bypass for residual stenosis (hybrid approach); stenting alone fails because the extrinsic compression persists (recalled); Outcomes: symptom relief in most patients in small series; best when pain is postprandial, weight loss is present and the patient is aged 40–60 (recalled);",
age: "Adults (often young women 20–40)", specs: ["surg","gi"],
keywords: ["median arcuate ligament syndrome MALS","coeliac artery compression syndrome Dunbar","postprandial epigastric pain weight loss","duplex ultrasound expiratory peak systolic velocity","CT angiography hook sign coeliac","laparoscopic median arcuate ligament release","coeliac plexus neurolysis","food fear young woman","coeliac stent residual stenosis","chronic mesenteric ischaemia mimic","epigastric bruit expiration","diagnosis of exclusion abdominal pain"],
related: ["chronic-mesenteric-ischaemia","sma-syndrome","nutcracker-syndrome","functional-dyspepsia","mesenteric-ischaemia","eating-disorders","gallstones-adult","functional-biliary-disorders","abdominal-wall-pain","ibs-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A thin young adult with postprandial epigastric pain, weight loss and food avoidance, an expiratory epigastric bruit and a normal routine work-up may have median arcuate ligament syndrome — confirm coeliac compression with expiratory duplex (PSV over 200 cm/s) and CTA (hook-shaped stenosis), exclude commoner causes, and consider laparoscopic ligament release with neurolysis (stent only for residual stenosis after release).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Pain</h4><p>Postprandial.</p></div>
<div><h4>Who</h4><p>Young thin women.</p></div>
<div><h4>Duplex</h4><p>Expiratory PSV ↑.</p></div>
<div><h4>CTA</h4><p>Hook sign.</p></div>
<div><h4>Treat</h4><p>Lap release.</p></div>
<div><h4>Caution</h4><p>Exclusion diagnosis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, duplex ultrasound and CTA are available at JDWNRH; exclude H. pylori, gallstones and pancreatitis first — surgical release requires experienced laparoscopic vascular surgery, which may need referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Controversial, uncommon diagnosis ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Ischaemia (steal from SMA) and/or coeliac plexus neurogenic pain.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Diagnostic thresholds; patient selection.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Postprandial pain, nausea, weight loss, bruit, diarrhoea.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Peptic ulcer, biliary disease, gastroparesis, SMA syndrome, eating disorders, chronic mesenteric ischaemia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Endoscopy, US, duplex with respiration, CTA, gastric emptying.</li></ul>
` },

{ id: "staging", title: "MALS assessment tool", html: `
<p>Enter values: the tool checks diagnostic support.</p>
<div class="calc" data-calc="malscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Laparoscopic release, hybrid revascularisation.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Analgesia; ${dr("paracetamol")}; nutritional support.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children/adolescents: increasingly reported.</li><li>Eating disorder overlap: careful assessment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Incidental coeliac narrowing, no symptoms", "No treatment"],["Persistent pain after release, residual stenosis", "Stent/bypass"],["Weight loss + food fear, young woman", "Exclude eating disorder too"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Malnutrition; surgical complications; persistent pain.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Duplex after release.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Postprandial epigastric pain + weight loss", [F.s("Exclude common causes"), F.a, F.d("Expiratory PSV ↑ + CTA hook?"), F.b([["Yes", F.e("MALS — surgical opinion")], ["No", F.e("Other diagnosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stenting alone", "Fails (extrinsic)", "Release first"],["Diagnosing on imaging alone", "Unneeded surgery", "Clinical correlation"],["Skipping endoscopy", "Missed ulcer", "Full work-up"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which artery?", "Coeliac.")}
${qa("Intern/MO", "Breathing phase worse?", "Expiration.")}
${qa("Specialist", "Why not stent alone?", "Extrinsic compression persists.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MALS review (2017) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5439141/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Laparoscopic surgery for MALS: prospective cohort (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/35356549/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">MALS diagnostic cohort (2023) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10154560/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, surgery", "<span class='warn'>Search summary</span>", "Reviews, cohorts"],["Demographics, selection", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "malscalc"]], "qc")}
` }
]
});
