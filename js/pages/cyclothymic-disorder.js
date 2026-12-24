/* Cyclothymic disorder (cyclothymia) — NEW (batch N-324, 22 Dec 2026). Related: bipolar-adult, persistent-depressive-disorder, depression-adult, personality-disorders, adhd, substance-use-adult, suicide-self-harm, insomnia-adult, anxiety-adult, premenstrual-syndrome. Sources (search summaries): MSD Manual professional Cyclothymic disorder (DSM-5-TR criteria; some need drugs; no FDA-approved drug; anecdotal lower-dose bipolar drugs); StatPearls NBK557877; NHS cyclothymia; Mayo Clinic (high risk of bipolar); Mount Sinai; PMC3609426 (paediatric subthreshold bipolar). Antidepressant caution, specific drugs, sleep, overlaps recalled, marked. Calculator: cyclothcalc. */
registerPage({
id: "cyclothymic-disorder",
title: "Cyclothymic disorder (cyclothymia)",
subtitle: "Numerous periods of hypomanic and depressive symptoms that do not meet criteria for hypomania or major depression, present more than half the time over at least 2 years (1 year in youth) (via search summary; DSM-5-TR). Progression (via search summary): risk of conversion to bipolar I or II disorder; less than half progress in some series. Treatment (via search summary): Psychoeducation and psychotherapy are central; Medication only for functional impairment; No drug is licensed; bipolar drugs at lower doses on anecdotal evidence; Recalled: antidepressant monotherapy can trigger hypomania or rapid cycling, so avoid it or combine with a mood stabiliser; lamotrigine, valproate or quetiapine; regular sleep; avoid substances; screen for ADHD and borderline personality disorder (overlap).",
age: "Adolescents and young adults", specs: ["psych"],
keywords: ["cyclothymic disorder","cyclothymia","mood swings 2 years","subthreshold hypomania","bipolar spectrum","antidepressant induced hypomania","mood stabiliser low dose","lamotrigine mood","sleep regularity mood","borderline personality overlap","psychoeducation mood chart","conversion to bipolar"],
related: ["bipolar-adult","persistent-depressive-disorder","depression-adult","personality-disorders","adhd","substance-use-adult","suicide-self-harm","insomnia-adult","anxiety-adult","premenstrual-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Two or more years of frequent, irregular ups and downs that never reach full hypomania or major depression point to cyclothymic disorder — educate, use mood charts and regular sleep, treat with psychotherapy, avoid antidepressant monotherapy (risk of switching), add a low-dose mood stabiliser such as lamotrigine when function suffers, and watch for progression to bipolar disorder.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Pattern</h4><p>Irregular swings.</p></div>
<div><h4>Duration</h4><p>≥ 2 years.</p></div>
<div><h4>Risk</h4><p>Bipolar I/II.</p></div>
<div><h4>First</h4><p>Psychoeducation.</p></div>
<div><h4>Drug</h4><p>Low-dose stabiliser.</p></div>
<div><h4>Avoid</h4><p>SSRI alone.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, valproate and carbamazepine are available; lamotrigine availability varies; involve family in mood charting ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Prevalence ~0.4–1% (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Bipolar-spectrum temperament; genetic overlap.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether cyclothymia is a separate disorder or a bipolar precursor.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Alternating irritability, energy, low mood; relationship and work instability.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Bipolar II, borderline personality, ADHD, substance use, PMDD.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Mood diary, TSH, drug screen; collateral history.</li></ul>
` },

{ id: "staging", title: "Cyclothymia tool", html: `
<p>Enter details: the tool suggests a plan.</p>
<div class="calc" data-calc="cyclothcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Education, therapy, cautious drugs.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("lamotrigine")}; ${dr("valproate")} (avoid in women who could become pregnant); quetiapine.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Women of childbearing potential: avoid valproate.</li><li>Adolescents: family-focused therapy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Started SSRI, now irritable, sleepless", "Stop/reduce SSRI; reassess for bipolar"],["Full hypomanic episode", "Rediagnose bipolar II"],["Heavy alcohol use", "Treat both"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Bipolar disorder, substance misuse, suicide.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monthly initially; mood charts.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Recurrent mood swings", [F.s("Mood chart 2+ years"), F.a, F.d("Full hypomania/MDE?"), F.b([["Yes", F.e("Bipolar/MDD pathway")], ["No", F.e("Cyclothymia: education, therapy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["SSRI alone", "Switch", "Stabiliser cover"],["Calling it personality", "Missed treatment", "Mood chart"],["Valproate in young women", "Teratogenic", "Lamotrigine"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Duration?", "≥ 2 years.")}
${qa("Intern/MO", "Drug to avoid alone?", "Antidepressants.")}
${qa("Specialist", "Main risk?", "Progression to bipolar.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual cyclothymic disorder (via search summary). <a href="https://www.msdmanuals.com/en-gb/professional/psychiatric-disorders/mood-disorders/cyclothymic-disorder" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">StatPearls cyclothymic disorder (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK557877/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">NHS cyclothymia (via search summary). <a href="https://www.nhs.uk/conditions/cyclothymia/" target="_blank" rel="noopener">NHS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, progression", "<span class='warn'>Search summary</span>", "MSD/StatPearls"],["Drug choice", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cyclothcalc"]], "qc")}
` }
]
});
