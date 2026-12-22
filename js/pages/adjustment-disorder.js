/* Adjustment disorder — NEW (batch N-143, 22 Dec 2026). Related: depression-adult, anxiety-adult, ptsd-adult, suicide-self-harm, grief-bereavement-adult, alcohol-adult, insomnia-adult. Sources (search summaries): ICD-11 adjustment disorder reviews (PMC6678970, PMC5774403, PMC6877162): maladaptive reaction to identifiable stressor, preoccupation and failure to adapt; onset within 1 month (DSM-5 3 months); resolves within 6 months unless stressor persists; significant functional impairment; exclusions (other disorder, normal bereavement); low-intensity self-help/CBT promising; medication not first-line. Marked: management details (expert), Bhutan services (local). Calculator: adjcheck. */
registerPage({
id: "adjustment-disorder",
title: "Adjustment disorder",
subtitle: "A distressing, impairing reaction to an identifiable stressor (job loss, illness, divorce, migration) starting within a month and usually settling within six months. Support, problem-solving and brief psychological help are the main treatments; screen for suicide risk and for depression.",
age: "Adolescents and adults", specs: ["psych","medicine"],
keywords: ["adjustment disorder","stress reaction","reaction to stressor","situational depression","adjustment reaction"],
related:["depression-adult","anxiety-adult","ptsd-adult","suicide-self-harm","grief-bereavement-adult","alcohol-adult","insomnia-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">ICD-11: preoccupation with a stressor and failure to adapt, starting within <b>1 month</b> and usually resolving within <b>6 months</b> unless the stressor persists.${r(1)}</p>
<div class="glance">
<div><h4>Stressor</h4><p>Identifiable.</p></div>
<div><h4>1 month</h4><p>Onset (ICD-11).</p></div>
<div><h4>6 months</h4><p>Resolves.</p></div>
<div><h4>Impairment</h4><p>Required.</p></div>
<div><h4>Suicide</h4><p>Ask.</p></div>
<div><h4>Talk</h4><p>First-line.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Counselling is available through hospital psychiatry units, school guidance counsellors and NGOs (e.g. RENEW for women and children) ${LB.loc()}. Monastic and family support are important coping resources ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Stressors", html: `
<p>Relationship breakdown, bereavement (abnormal reaction), job/school failure, illness diagnosis, migration, financial loss, disaster.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Coping resources are overwhelmed; vulnerability rises with prior mental illness, poor support and substance use.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>DSM-5 allows onset up to 3 months; ICD-11 requires 1 month and adds core symptoms (preoccupation, failure to adapt).${r(1)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Worry, rumination about the stressor, low mood, anxiety, poor sleep and concentration.</li><li>Withdrawal, irritability, reduced work/school performance.</li><li>Can include self-harm thoughts.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Feature", "Think of"], [["Full depressive syndrome &gt; 2 weeks", "Depression"],["Life-threatening event, flashbacks, avoidance", "PTSD"],["Death of loved one, expected grief", "Normal bereavement"],["Heavy drinking", "Alcohol use disorder"],["Pre-existing condition worsening", "Relapse of that disorder"]])}
` },

{ id: "invest", title: "Assessment", html: `
<ul><li>Identify stressor, timing, functioning.</li><li>Screen: PHQ-9, suicide risk, alcohol use.</li><li>Physical cause of symptoms (thyroid, anaemia) if indicated.</li></ul>
` },

{ id: "staging", title: "Screening tool", html: `
<p>Enter features: the tool checks fit with ICD-11 and flags risk (reviews; thresholds expert).</p>
<div class="calc" data-calc="adjcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Validation, psychoeducation, practical help with the stressor (problem-solving).</li><li>Brief psychological therapy; self-help CBT (books/online).${r(2)}</li><li>Sleep hygiene; reduce alcohol.</li><li>Medication not first-line; short-term hypnotic for severe insomnia only ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Antidepressants (e.g. ${dr("fluoxetine")}) only if depression develops ${LB.exp()}; avoid long-term benzodiazepines.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: school failure, bullying, family conflict — involve family/school.</li><li>Medical patients: new diagnosis (cancer, HIV) — liaison support.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Student failed exams, tearful, sleeping poorly, no suicidal ideas", "Supportive counselling, follow-up 2–4 weeks"],["Man lost job, drinking more, thoughts of death", "Suicide risk assessment, alcohol intervention"],["Symptoms persisting 9 months after stressor ended", "Reassess for depression/anxiety"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Self-harm/suicide, substance misuse, progression to depression.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review 2–4 weeks; re-diagnose if not improving.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Distress after a stressor", [F.s("Assess: timing, impairment, suicide, alcohol"), F.a, F.d("Meets another disorder?"), F.b([["Yes", F.e("Treat depression/PTSD/etc")], ["No", F.e("Adjustment disorder: support, problem-solving, brief therapy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Skipping suicide questions", "Missed risk", "Always ask"],["Starting benzodiazepines", "Dependence", "Psychological help"],["Medicalising normal grief", "Harm", "Distinguish bereavement"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Onset rule (ICD-11)?", "Within 1 month of the stressor.")}
${qa("Intern/MO", "Usual duration?", "Resolves within 6 months unless stressor persists.")}
${qa("Specialist", "First-line treatment?", "Psychological support/self-help CBT, problem-solving.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ICD-11 adjustment disorder reviews (PMC6678970; PMC5774403) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6678970/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Low-intensity self-help interventions for ICD-11 adjustment disorder (World J Biol Psychiatry 2018) (via search summary). <a href="https://informahealthcare.com/doi/abs/10.1080/15622975.2018.1449967" target="_blank" rel="noopener">link</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ICD-11 reviews", "<span class='warn'>Search summary</span>", "Definition"],["Management details", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "adjcheck"]], "qc")}
` }
]
});
