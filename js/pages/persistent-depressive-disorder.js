/* Persistent depressive disorder (dysthymia, chronic depression) — NEW (batch N-324, 22 Dec 2026). Related: depression-adult, treatment-resistant-depression, anxiety-adult, personality-disorders, substance-use-adult, suicide-self-harm, anxiety-depression-child, cyclothymic-disorder, subclinical-hypothyroidism, antidepressant-discontinuation. Sources (search summaries): EPA guidance on psychotherapy in chronic depression across Europe (Eur Psychiatry; combination first-line; CBASP recommended; personalised); network meta-analysis of acute treatments for PDD (PubMed 24448972 — IPT + medication better than medication alone in chronic MDD not dysthymia; CBASP + medication partly inconclusive); Arnow 2003 review (medication superior to psychotherapy in dysthymia); Keller 2000 CBASP trial (73% vs 48%); CBASP vs escitalopram 2023 (PMC10995028); sertraline dysthymia RCT. Clinical features, comorbidity, treatment duration, screening recalled, marked. Calculator: pddcalc. */
registerPage({
id: "persistent-depressive-disorder",
title: "Persistent depressive disorder (dysthymia, chronic depression)",
subtitle: "Depressed mood on most days for at least 2 years (1 year in children), including chronic major depression and \"double depression\" (via search summary). Recalled features: Low energy, poor self-esteem, hopelessness, sleep and appetite change; Early onset; high comorbidity with anxiety, personality disorder and substance use; Often seen as \"just my personality\"; Treatment (via search summary): Combined antidepressant plus psychotherapy is first line for chronic depression (EPA guidance), especially interpersonal-focus therapy such as CBASP; For pure dysthymia, medication has been superior to psychotherapy; sertraline has RCT support; Escitalopram outperformed CBASP alone in a 2023 trial; Recalled: treat for at least 6–12 months after remission (often longer); screen for bipolarity, thyroid disease and alcohol use; assess suicide risk.",
age: "Adults and adolescents", specs: ["psych","medicine"],
keywords: ["persistent depressive disorder","dysthymia","chronic depression 2 years","double depression","low grade depression","CBASP psychotherapy","SSRI chronic depression","sertraline dysthymia","combination antidepressant psychotherapy","early onset depression","treatment resistant chronic depression","hopelessness low self-esteem"],
related: ["depression-adult","treatment-resistant-depression","anxiety-adult","personality-disorders","substance-use-adult","suicide-self-harm","anxiety-depression-child","cyclothymic-disorder","subclinical-hypothyroidism","antidepressant-discontinuation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Low mood on most days for two years or more — often since adolescence and mistaken for personality — is persistent depressive disorder: screen for bipolarity, substances, thyroid disease and suicide risk, then offer an antidepressant (SSRI such as sertraline or escitalopram) and, where available, an interpersonally focused therapy such as CBASP, continuing treatment for long periods after remission.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Duration</h4><p>≥ 2 years.</p></div>
<div><h4>Pattern</h4><p>Chronic, low-grade.</p></div>
<div><h4>Screen</h4><p>Bipolar, thyroid.</p></div>
<div><h4>Drug</h4><p>SSRI.</p></div>
<div><h4>Therapy</h4><p>CBASP/IPT.</p></div>
<div><h4>Length</h4><p>Long-term.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, fluoxetine is on the essential list; counselling is available at JDWNRH psychiatry and some district hospitals; consider the stigma that delays help-seeking ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Lifetime prevalence ~3–6% (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Early adversity, temperament, genetic vulnerability.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Value of adding psychotherapy in pure dysthymia.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Persistent low mood, fatigue, low self-esteem, poor concentration, hopelessness.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Major depression, bipolar/cyclothymia, hypothyroidism, substance use, personality disorder.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>PHQ-9, TSH, FBC, alcohol screen (AUDIT), mood disorder questionnaire.</li></ul>
` },

{ id: "staging", title: "PDD tool", html: `
<p>Enter details: the tool suggests a plan.</p>
<div class="calc" data-calc="pddcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>SSRI ± psychotherapy; long-term.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("fluoxetine")}; sertraline; escitalopram; ${dr("venlafaxine")} second line.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: psychotherapy first; fluoxetine if needed.</li><li>Pregnancy: sertraline commonly used.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["'I've always been like this'", "Explain treatable illness"],["Double depression", "Treat MDE; continue for PDD"],["Partial response at 8 weeks", "Optimise dose, add therapy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Major depressive episodes, suicide, substance use, disability.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>4–6 weekly until stable; PHQ-9.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Low mood ≥ 2 years", [F.s("Exclude bipolar, thyroid, substances"), F.a, F.d("Suicide risk?"), F.b([["Yes", F.e("Urgent psychiatry")], ["No", F.e("SSRI + CBASP/IPT")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as personality", "No treatment", "Ask duration"],["Stopping at early remission", "Relapse", "Long-term"],["Missing hypomania", "Switch", "Screen"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Duration criterion?", "≥ 2 years.")}
${qa("Intern/MO", "Double depression?", "MDE on top of PDD.")}
${qa("Specialist", "Specific psychotherapy?", "CBASP.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EPA guidance psychotherapy chronic depression (via search summary). <a href="https://cambridge.org/core/journals/european-psychiatry/article/abs/european-psychiatric-association-guidance-on-psychotherapy-in-chronic-depression-across-europe/90BA4B5FEF095219374F76977F682005" target="_blank" rel="noopener">Cambridge</a></li>
<li id="ref-2">Network meta-analysis PDD treatments (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/24448972/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">CBASP vs escitalopram (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10995028/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, treatment", "<span class='warn'>Search summary</span>", "EPA/NMA"],["Duration, screening", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pddcalc"]], "qc")}
` }
]
});
