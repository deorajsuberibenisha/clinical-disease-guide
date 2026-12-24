/* Problematic smartphone use — NEW (batch N-348, 22 Dec 2026). Related: gaming-disorder, adolescent-health, bullying-child, depression-adult, anxiety-adult, insomnia-adult, digital-eye-strain, adhd, student-mental-health, loneliness-social-isolation. Sources (search summaries): Sohn S et al. Prevalence of problematic smartphone usage and associated mental health outcomes in children and young people (BMC Psychiatry 2019; PMC6883663/PubMed 31779637 — depression OR 3.17, anxiety OR 3.05, stress OR 1.86, poor sleep; SAS among scales); Elhai 2017 review (PubMed 27736736 — depression medium effect, anxiety small; correlational); Eur Child Adolesc Psychiatry 2022 (s00787-022-02012-8 — limited evidence, high risk of bias); 2026 school-based intervention meta-analysis (not fully read). SAS-SV, comorbidity screen, practical strategies recalled, marked. Calculator: smartphonecalc. */
registerPage({
id: "problematic-smartphone-use",
title: "Problematic smartphone use",
subtitle: "Compulsive, excessive smartphone use with loss of control and harm to sleep, school, work and relationships; not a formal diagnosis (gaming disorder is) (via search summary). Via search summary: In young people, associated with depression (OR 3.2), anxiety (OR 3.1), stress and poor sleep; Evidence is mostly cross-sectional; intervention evidence is thin; Recalled: Smartphone Addiction Scale–Short Version (SAS-SV); Screen for depression, anxiety, ADHD, cyberbullying; CBT-based strategies, family media plan, phone-free bedroom, notification limits, app timers;",
age: "Adolescents and young adults (also adults)", specs: ["psych","paeds","ph"],
keywords: ["problematic smartphone use","smartphone addiction","phone addiction teenager","screen time sleep","SAS-SV","digital wellbeing","family media plan","phone-free bedroom","cyberbullying","depression smartphone","social media use","nomophobia"],
related: ["gaming-disorder","adolescent-health","bullying-child","depression-adult","anxiety-adult","insomnia-adult","digital-eye-strain","adhd","student-mental-health","loneliness-social-isolation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A young person who cannot put their phone down, uses it late into the night, and is losing sleep, grades or friendships has problematic smartphone use — strongly linked with depression, anxiety and poor sleep: screen for those (and cyberbullying, ADHD), agree a realistic plan with the young person and family (phone out of the bedroom at night, notification limits, app timers, replacement activities), use CBT-based strategies, and treat any underlying mental health problem.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Linked</h4><p>Depression ×3.</p></div>
<div><h4>Sleep</h4><p>Poorer.</p></div>
<div><h4>Screen</h4><p>SAS-SV.</p></div>
<div><h4>Night</h4><p>Phone out.</p></div>
<div><h4>Plan</h4><p>Family media plan.</p></div>
<div><h4>Treat</h4><p>Underlying mood.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, smartphone and social media use among students has risen sharply; school counsellors and parents' meetings are useful places to agree phone rules ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Roughly 1 in 4 young people (via search summary, varies by scale) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reward-driven habit loops, fear of missing out, displacement of sleep/activity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Addiction vs habit; causality.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Loss of control, preoccupation, withdrawal irritability, sleep loss, conflict.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Depression, social anxiety, ADHD, gaming disorder, normal adolescent use.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>SAS-SV; PHQ-A/GAD-7; sleep history.</li></ul>
` },

{ id: "staging", title: "Smartphone use tool", html: `
<p>Enter details: the tool suggests a plan.</p>
<div class="calc" data-calc="smartphonecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Behavioural plan; CBT; treat comorbidity.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>None for phone use itself; treat comorbid depression/ADHD on merits.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young children: WHO screen-time limits.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Self-harm, cyberbullying", "Safeguarding, urgent mental health"],["Family conflict over phone", "Family sessions"],["School refusal", "School liaison"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Depression, sleep loss, poor school performance, neck/eye strain.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>4–8 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Excessive phone use", [F.s("SAS-SV; mood screen"), F.a, F.d("Depression/anxiety?"), F.b([["Yes", F.e("Treat + behavioural plan")], ["No", F.e("Behavioural plan")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Confiscation only", "Conflict", "Collaborative plan"],["Ignoring mood", "Missed depression", "Screen"],["No sleep rule", "Persisting harm", "Phone out of bedroom"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Formal diagnosis?", "No (gaming disorder is).")}
${qa("Intern/MO", "Main associations?", "Depression, anxiety, sleep.")}
${qa("Specialist", "Scale?", "SAS-SV.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">PSU in children and young people meta-analysis (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6883663/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">PSU and depression/anxiety review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/27736736/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Mobile device use and mental health review (via search summary). <a href="https://link.springer.com/article/10.1007/s00787-022-02012-8" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Associations", "<span class='warn'>Search summary</span>", "Meta-analysis"],["Scale, strategies", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "smartphonecalc"]], "qc")}
` }
]
});
