/* Paternal perinatal depression — NEW (batch N-348, 22 Dec 2026). Related: ppd-preg, perinatal-anxiety, depression-adult, postpartum-psychosis, intimate-partner-violence, alcohol-adult, suicide-self-harm, postnatal-care, anxiety-adult, loneliness-social-isolation. Sources (search summaries): Paulson & Bazemore JAMA 2010 meta-analysis (PubMed 20483973 — 10.4%; correlation with maternal depression); Cameron 2016 updated meta-analysis (PubMed 27475890 — 8.4%); 2020 meta-analysis 47 studies (PubMed 31757623 — prenatal 9.76%); 2021 risk factor meta-analysis (PubMed 34171611 — unemployment, low support, life events, marital satisfaction); 2022 expecting fathers review (PMC9605090 — EPDS used in > 75%); paternal anxiety meta-analysis (PubMed 33632067); UCL 2022. Male presentation, EPDS cut-off, child outcomes, treatment recalled, marked. Calculator: papdcalc. */
registerPage({
id: "paternal-perinatal-depression",
title: "Paternal perinatal depression",
subtitle: "Depression in fathers or partners during pregnancy and the first year after birth (about 8–10%, ~10% antenatally) (via search summary). Via search summary: Strongly linked to maternal depression; Risk factors: unemployment, low social support, negative life events, low relationship satisfaction, parenting stress; Most studies used the EPDS; Recalled: Often presents as irritability, anger, withdrawal, overwork, alcohol use or somatic symptoms; EPDS cut-off often 10 or more in men; Associated with child emotional and behavioural problems; Treat with CBT and antidepressants; couple and family support; check suicide risk;",
age: "Fathers/partners during pregnancy and up to 1 year postpartum", specs: ["psych","obg","medicine"],
keywords: ["paternal perinatal depression","father postnatal depression","partner depression after birth","EPDS fathers","maternal depression link","new father mental health","irritability withdrawal father","parenting stress","couple support perinatal","child development paternal depression","male depression","perinatal mental health family"],
related: ["ppd-preg","perinatal-anxiety","depression-adult","postpartum-psychosis","intimate-partner-violence","alcohol-adult","suicide-self-harm","postnatal-care","anxiety-adult","loneliness-social-isolation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">About 1 in 10 new or expectant fathers becomes depressed — more often when the mother is depressed, money or work is a problem, or support and the relationship are strained — and it often shows as irritability, withdrawal, overworking or drinking rather than sadness: ask partners at antenatal and postnatal contacts, use the EPDS (10 or more suggests depression in men), assess suicide risk, and offer CBT, antidepressants when appropriate, and couple or family support.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Burden</h4><p>~1 in 10.</p></div>
<div><h4>Link</h4><p>Maternal depression.</p></div>
<div><h4>Shows as</h4><p>Irritability, alcohol.</p></div>
<div><h4>Screen</h4><p>EPDS ≥10.</p></div>
<div><h4>Treat</h4><p>CBT ± SSRI.</p></div>
<div><h4>Family</h4><p>Couple support.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, fathers rarely attend postnatal visits; use immunisation and MCH clinic visits to ask about the partner's wellbeing ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Under-recognised (via search summary) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Role change, sleep loss, stress, hormonal changes, partner illness.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Prevalence range 1–25%.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Low mood, irritability, anger, withdrawal, risk-taking, substance use, somatic complaints.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Anxiety, adjustment, alcohol use disorder, thyroid disease.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>EPDS/PHQ-9; AUDIT; suicide risk.</li></ul>
` },

{ id: "staging", title: "Paternal depression tool", html: `
<p>Enter EPDS score: the tool suggests next steps.</p>
<div class="calc" data-calc="papdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Psychological therapy; antidepressants; family support.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>SSRI such as ${dr("fluoxetine")} for moderate–severe depression.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Both parents depressed: higher child risk — joint plan.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Suicidal thoughts", "Urgent assessment"],["Violence at home", "Safeguarding"],["Heavy drinking", "Alcohol intervention"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Child emotional/behavioural problems, relationship breakdown, suicide.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>2–4 weeks after starting treatment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("New/expectant father", [F.s("Ask; EPDS"), F.a, F.d("EPDS ≥ 10?"), F.b([["Yes", F.e("Assess, CBT ± SSRI")], ["No", F.e("Support; recheck")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Only asking mothers", "Missed fathers", "Ask partners"],["Missing male presentation", "Under-diagnosis", "Ask irritability, alcohol"],["Ignoring maternal depression", "Linked", "Assess both"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Prevalence?", "~8–10%.")}
${qa("Intern/MO", "Strongest link?", "Maternal depression.")}
${qa("Specialist", "Screening tool?", "EPDS.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Paternal depression JAMA meta-analysis (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/20483973/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Updated meta-analysis 2016 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/27475890/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Risk factors meta-analysis 2021 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/34171611/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Prevalence, risks", "<span class='warn'>Search summary</span>", "Meta-analyses"],["EPDS cut-off, treatment", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "papdcalc"]], "qc")}
` }
]
});
