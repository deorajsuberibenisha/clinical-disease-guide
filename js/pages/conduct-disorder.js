/* Conduct disorder and oppositional defiant disorder — NEW (batch N-162, 22 Dec 2026). Related: behaviour-problems-child, adhd-autism-child, child-abuse, bullying-child, adolescent-health, anxiety-depression-child, substance-use-adult. Sources (search summaries): NICE CG158 antisocial behaviour and conduct disorders (2013, current 2026 pages; QS59 2024): group parent training for parents of children 3–11 at high risk or with ODD/CD or in contact with criminal justice; individual programme 8–10 sessions of 1–1.5 h if group not possible; multimodal interventions (e.g. multisystemic therapy) for 11–17; classroom emotional learning programmes for 3–7 in high-risk schools; evidence weaker over 11. DSM-5 criteria, callous-unemotional specifier, risperidone short-term, comorbidity rates recalled, marked. Calculator: odcd. */
registerPage({
id: "conduct-disorder",
title: "Conduct disorder and oppositional defiant disorder",
subtitle: "Oppositional defiant disorder (ODD) is a persistent pattern of angry, defiant and vindictive behaviour, usually in younger children. Conduct disorder is more serious, with aggression, destruction, deceit and rule-breaking, often in older children and adolescents. Parent training programmes are the main treatment for children aged 3–11, and multimodal family-based programmes for adolescents. Look for ADHD, learning problems, abuse and depression.",
age: "Children and adolescents", specs: ["psych","paeds","ph"],
keywords: ["conduct disorder","oppositional defiant disorder","ODD","antisocial behaviour","aggressive child","parent training","multisystemic therapy","behaviour disorder","juvenile delinquency"],
related: ["behaviour-problems-child","adhd-autism-child","child-abuse","bullying-child","adolescent-health","anxiety-depression-child","substance-use-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Group parent training for children 3–11;${r(1)} multimodal (e.g. multisystemic therapy) for 11–17;${r(1)} screen for ADHD, learning difficulty, abuse, depression.</p>
<div class="glance">
<div><h4>ODD</h4><p>Angry, defiant, ≥ 6 months.</p></div>
<div><h4>CD</h4><p>Aggression, rules broken.</p></div>
<div><h4>Look for</h4><p>ADHD, abuse, LD.</p></div>
<div><h4>3–11</h4><p>Parent training.</p></div>
<div><h4>11–17</h4><p>Multimodal.</p></div>
<div><h4>Drugs</h4><p>Not first line.</p></div>
</div>
${box("bt", "Bhutan note", `<p>School counsellors in most schools and the child and adolescent mental health service at JDWNRH can support assessment ${LB.loc()}. Youth in conflict with the law are handled with the Royal Bhutan Police Woman and Child Protection Unit and diversion programmes ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Conduct problems affect around 5% of children, more boys ${LB.exp()}; early-onset CD predicts adult antisocial behaviour, substance use and poor health.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Interaction of temperament, ADHD, low verbal IQ, harsh/inconsistent parenting, abuse, parental mental illness, poverty and peer influence.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Evidence for parent training is strong under 11 but weaker for adolescents.${r(1)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
${tbl(["Feature", "ODD", "Conduct disorder"], [["Typical age", "Pre-school to primary", "Late childhood–adolescence"],["Behaviour", "Angry/irritable, argumentative, defiant, vindictive", "Aggression to people/animals, destruction, deceit/theft, serious rule violation"],["Duration (DSM-5)", "≥ 6 months, ≥ 4 symptoms", "≥ 12 months, ≥ 3 behaviours"],["Specifier", "Severity", "Limited prosocial emotions (callous-unemotional)"]])}
<p>Criteria ${LB.exp("DSM-5")}.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>ADHD, autism, learning disability, depression (irritability), trauma/PTSD, bipolar disorder, substance use, normal adolescent behaviour, abuse at home.</p>
` },

{ id: "invest", title: "Assessment", html: `
<ul><li>History from child, parents, school; safeguarding questions.</li><li>Screen: ADHD, language and learning, mental health, substance use, self-harm.</li><li>Strengths and Difficulties Questionnaire (SDQ) ${LB.exp()}.</li></ul>
` },

{ id: "staging", title: "Behaviour checklist", html: `
<p>Tick behaviours: the tool estimates whether ODD/CD criteria may be met and suggests next steps.</p>
<div class="calc" data-calc="odcd"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>3–11 years: group parent training (10–16 sessions), individual if needed (8–10 sessions).${r(1)}</li><li>School-based social-emotional programmes.${r(1)}</li><li>11–17: multimodal (multisystemic therapy, functional family therapy), child-focused social problem-solving.</li><li>Treat comorbid ADHD (improves conduct).</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Not for routine use; stimulants/atomoxetine for comorbid ADHD; ${dr("risperidone")} short-term only for severe aggression unresponsive to psychosocial treatment (specialist) ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Looked-after/abused children: trauma-informed care, safeguarding.</li><li>Girls: more covert behaviours, higher comorbid depression.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["6-year-old tantrums, defiance, school complaints", "Parent training; screen ADHD"],["15-year-old stealing, fighting, cannabis", "Multimodal, substance programme, safeguarding"],["Parent asks for medicine to calm child", "Explain psychosocial first; treat ADHD if present"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>School exclusion, criminal justice involvement, substance misuse, injury, adult antisocial personality disorder.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review progress with school; repeat SDQ; re-refer if worsening.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Behaviour problems", [F.s("Assess: child, parents, school; safeguarding"), F.a, F.s("Screen ADHD, LD, mood, substances"), F.a, F.d("Age &lt; 11?"), F.b([["Yes", F.e("Parent training")], ["No", F.e("Multimodal family-based programme")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Antipsychotics first line", "Weight gain, metabolic", "Parent training first"],["Missing abuse at home", "Ongoing harm", "Safeguarding questions"],["Ignoring ADHD", "Untreated driver", "Screen"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main treatment for conduct problems age 3–11?", "Group parent training.")}
${qa("Intern/MO", "Common comorbidity?", "ADHD.")}
${qa("Specialist", "Adolescent intervention?", "Multisystemic therapy (multimodal).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE CG158. Antisocial behaviour and conduct disorders in children and young people (via search summary). <a href="https://www.nice.org.uk/guidance/CG158/chapter/recommendations" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">NICE QS59. Antisocial behaviour and conduct disorders quality standard (via search summary). <a href="https://nice.org.uk/guidance/qs59/resources/antisocial-behaviour-and-conduct-disorders-in-children-and-young-people-pdf-2098735573957" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Parent training, multimodal", "<span class='warn'>Search summary</span>", "NICE CG158"],["DSM-5, drugs, SDQ", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "odcd"]], "qc")}
` }
]
});
