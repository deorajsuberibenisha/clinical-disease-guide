/* Compulsive buying-shopping disorder — NEW (batch N-350, 22 Dec 2026). Related: impulse-control-disorders, hoarding-disorder, depression-adult, anxiety-adult, bipolar-adult, gaming-disorder, problematic-smartphone-use, ocd-adult, student-mental-health, binge-eating-disorder. Sources (search summaries): Maraz A et al. The prevalence of compulsive buying: a meta-analysis (Addiction 2016; PubMed 26517309 — 49 estimates, 16 countries, 4.9%); 2022 review (Frontiers Psychiatry fpsyt.2022.1047280 — students up to 11.5%; screening tools); Vasiliu 2022 systematic review (PMC10562810 — CBT main evidence; CBT + antidepressants); Lourenço Leite 2014 psychotherapy systematic review (PubMed 25023363); Hague, Hall & Kellett 2017 (psychotherapy and pharmacotherapy effect sizes); Mitchell 2006 group CBT trial; PMC5264404. ICD-11 classification, comorbidity, practical/financial steps, bipolar differential recalled, marked. Calculator: buyingcalc. */
registerPage({
id: "compulsive-buying-disorder",
title: "Compulsive buying-shopping disorder",
subtitle: "Repetitive, irresistible urges to buy or shop, with loss of control, distress, debt and family conflict (via search summary). Via search summary: Pooled adult prevalence 4.9% (up to 11.5% in students); Screening: Compulsive Buying Scale, YBOCS-Shopping, Pathological Buying Screener; CBT has the best evidence (group CBT beat waitlist); CBT plus antidepressant is next; Recalled: Classified in ICD-11 as \"other specified impulse control disorder\"; Common comorbidity: depression, anxiety, hoarding, eating disorders, other addictive behaviours; Online shopping worsens it; Practical steps: cash budget, cancel cards and apps, financial counselling, debt advice; Bipolar disorder (manic spending) is a key differential;",
age: "Adults (onset late teens/early 20s; also students)", specs: ["psych"],
keywords: ["compulsive buying disorder","shopping addiction","compulsive buying-shopping disorder","online shopping compulsion","debt impulse control","Compulsive Buying Scale","Pathological Buying Screener","CBT shopping","hoarding comorbidity","manic spending differential","financial counselling","ICD-11 impulse control"],
related: ["impulse-control-disorders","hoarding-disorder","depression-adult","anxiety-adult","bipolar-adult","gaming-disorder","problematic-smartphone-use","ocd-adult","student-mental-health","binge-eating-disorder"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Repeated, hard-to-resist buying or online shopping that brings brief relief, then guilt, debt and family conflict — affecting about 1 in 20 adults — is compulsive buying-shopping disorder: rule out mania (bipolar spending), screen for depression, anxiety and hoarding, offer CBT (group or individual) with practical money controls (cash budgets, removing cards and shopping apps, financial and debt counselling), and treat coexisting depression.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Burden</h4><p>~5% adults.</p></div>
<div><h4>Exclude</h4><p>Mania.</p></div>
<div><h4>Screen</h4><p>Depression, hoarding.</p></div>
<div><h4>Treat</h4><p>CBT.</p></div>
<div><h4>Money</h4><p>Budget, debt advice.</p></div>
<div><h4>Online</h4><p>Remove apps.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, rising online shopping and easy credit apps can worsen compulsive buying; family involvement and financial literacy support help ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Often hidden by shame (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Negative reinforcement (mood relief), reward sensitivity, materialism, impulsivity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Addiction vs impulse-control framing.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Preoccupation, urges, unused purchases, hiding purchases, debt.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Bipolar mania, hoarding disorder, ADHD, frontotemporal dementia (new in older age), dopamine agonist effect.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Screening scale; mood screen; medication review (dopamine agonists).</li></ul>
` },

{ id: "staging", title: "Compulsive buying tool", html: `
<p>Enter details: the tool suggests next steps.</p>
<div class="calc" data-calc="buyingcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>CBT; financial measures; treat comorbidity.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No licensed drug; SSRI (e.g. ${dr("fluoxetine")}) for comorbid depression/anxiety.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>New onset in Parkinson's on dopamine agonists: reduce dose.</li><li>New onset over 60: consider frontotemporal dementia.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Reduced sleep, grandiosity", "Bipolar mania"],["Suicidal over debt", "Urgent assessment"],["Partner abuse over money", "Safeguarding"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Debt, family breakdown, depression, suicide risk.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Every 2–4 weeks during therapy.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Problem buying", [F.s("Mania? meds? mood"), F.a, F.d("Primary compulsive buying?"), F.b([["Yes", F.e("CBT + financial controls")], ["No", F.e("Treat cause (mania, drug)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing mania", "Wrong treatment", "Ask sleep, mood"],["Missing dopamine agonist", "Persisting", "Review meds"],["Ignoring debt", "Crisis", "Debt advice"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Prevalence?", "~5%.")}
${qa("Intern/MO", "Key differential?", "Bipolar mania.")}
${qa("Specialist", "Best evidence?", "CBT.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Compulsive buying prevalence meta-analysis (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/26517309/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">CBSD treatment systematic review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10562810/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Psychotherapy for compulsive buying (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/25023363/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Prevalence, CBT", "<span class='warn'>Search summary</span>", "Meta-analyses"],["ICD-11, differentials", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "buyingcalc"]], "qc")}
` }
]
});
