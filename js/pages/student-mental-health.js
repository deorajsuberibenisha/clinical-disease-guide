/* Student (college and university) mental health — NEW (batch N-348, 22 Dec 2026). Related: depression-adult, anxiety-adult, suicide-self-harm, alcohol-adult, eating-disorders, adhd, insomnia-adult, problematic-smartphone-use, transition-adolescent-care, loneliness-social-isolation. Sources (search summaries): Auerbach RP et al. WHO World Mental Health Surveys International College Student Project (J Abnorm Psychol 2018; PMC6193834 — ~14,000 students, 19 colleges, 8 countries; 35% at least one disorder); Psychol Med 2016 (PMC5129654 — 21 countries students vs non-students); 24-university perceived stress analysis (PMC7406671 — 20,842 respondents; stress PAR); APA press release 2018. Disorder range, onset, stepped care, risk questions recalled, marked. Calculator: studentcalc. */
registerPage({
id: "student-mental-health",
title: "Student (college and university) mental health",
subtitle: "Common mental disorders in tertiary students (via search summary). WHO WMH-ICS surveys: about 35% of first-year students met criteria for at least one disorder (about 14,000 students, 19 colleges, 8 countries), with perceived stress strongly linked. Recalled: Also anxiety, depression, alcohol and substance use, eating disorders, ADHD, suicidal ideation; Peak onset ages 18–24; Stepped care: campus counselling, digital CBT, peer support, academic accommodations; Ask about suicidality, sleep and alcohol; liaison at transitions (leaving home, exams);",
age: "Young adults 17–25 in tertiary education", specs: ["psych","medicine","ph"],
keywords: ["student mental health","university students depression","college anxiety","exam stress","academic pressure","first-year students","WMH-ICS","campus counselling","suicidal ideation students","alcohol students","digital CBT","study accommodations"],
related: ["depression-adult","anxiety-adult","suicide-self-harm","alcohol-adult","eating-disorders","adhd","insomnia-adult","problematic-smartphone-use","transition-adolescent-care","loneliness-social-isolation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">About a third of first-year college students meet criteria for a mental disorder, with perceived stress a strong driver: in any student with poor sleep, falling grades, withdrawal or heavy drinking, screen for depression, anxiety, alcohol use and suicidal thoughts (PHQ-9, GAD-7, AUDIT-C), offer stepped care (self-help and digital CBT, counselling, psychological therapy, medication when needed), arrange academic accommodations, and act urgently on suicide risk.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Burden</h4><p>~35%.</p></div>
<div><h4>Driver</h4><p>Stress.</p></div>
<div><h4>Screen</h4><p>PHQ-9, GAD-7.</p></div>
<div><h4>Ask</h4><p>Suicide, alcohol.</p></div>
<div><h4>Care</h4><p>Stepped.</p></div>
<div><h4>School</h4><p>Accommodations.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, students at RUB colleges and those studying abroad face exam and employment pressure; college counsellors and the Ministry of Health's mental health helplines are first contacts ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most lifetime disorders begin before 25 (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Developmental transition, stress, sleep disruption, substance use, isolation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Students vs non-students rates.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Low mood, anxiety, poor concentration, sleep change, withdrawal, academic decline.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Adjustment disorder, ADHD, substance use, bipolar disorder, eating disorder.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>PHQ-9, GAD-7, AUDIT-C; risk assessment; TSH/FBC if indicated.</li></ul>
` },

{ id: "staging", title: "Student wellbeing tool", html: `
<p>Enter scores: the tool suggests a level of care.</p>
<div class="calc" data-calc="studentcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stepped care; academic support; crisis plan.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>SSRI (e.g. ${dr("fluoxetine")}) for moderate–severe depression/anxiety, with close review under 25.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>International/overseas students: isolation, cost barriers.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Suicidal plan", "Emergency assessment"],["Mania/psychosis", "Urgent psychiatry"],["Exam crisis", "Accommodations, deferral"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Drop-out, substance misuse, suicide.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>2–4 weeks; around exams.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Struggling student", [F.s("PHQ-9, GAD-7, AUDIT-C, risk"), F.a, F.d("Suicide risk?"), F.b([["Yes", F.e("Urgent care")], ["No", F.e("Stepped care + accommodations")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it normal stress", "Missed disorder", "Screen"],["Not asking suicide", "Missed risk", "Ask directly"],["Ignoring alcohol", "Worse outcomes", "AUDIT-C"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Prevalence first-years?", "~35%.")}
${qa("Intern/MO", "Screen tools?", "PHQ-9, GAD-7, AUDIT-C.")}
${qa("Specialist", "Survey?", "WHO WMH-ICS.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WMH-ICS prevalence (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6193834/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Mental disorders among college students WMH (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5129654/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Perceived stress in students (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7406671/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Prevalence", "<span class='warn'>Search summary</span>", "WMH-ICS"],["Stepped care, risk", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "studentcalc"]], "qc")}
` }
]
});
