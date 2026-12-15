/* Gaming disorder and problematic screen use — NEW (batch N-117, 15 Dec 2026).
   Related: gambling-disorder, adhd-autism-child, anxiety-depression-child, depression-adult, insomnia-adult, substance-use-adult, obesity-child.
   Sources read: WHO, Gaming disorder FAQ (ICD-11: pattern of digital/video gaming with impaired control, increasing priority over other
   activities, continuation or escalation despite negative consequences; significant impairment in personal, family, social, educational,
   occupational functioning; normally evident for at least 12 months; affects only a small proportion of gamers; gamers should be alert to time
   spent and changes in health and functioning). Bhutan STG 2024: no section (checked). Marked: treatment approaches (CBT, family therapy),
   co-occurring conditions, Bhutan context (expert/local). No image used. */
registerPage({
id: "gaming-disorder",
title: "Gaming disorder (problem gaming)",
subtitle: "Gaming becomes a disorder when a young person loses control over it, gives it priority over school, sleep and family, and continues despite harm. Most gamers never reach this point. Look for depression, anxiety and ADHD behind it, and work with the family to set limits rather than simply taking the phone away.",
age: "Adolescents and young adults", specs: ["psych", "paeds"],
keywords: ["gaming disorder", "video game addiction", "internet gaming disorder", "game addiction", "mobile game addiction", "screen addiction", "excessive screen time", "PUBG", "online gaming", "ICD-11 6C51"],
related: ["gambling-disorder", "adhd-autism-child", "anxiety-depression-child", "depression-adult", "insomnia-adult", "substance-use-adult", "obesity-child"],
updated: "15 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">ICD-11 gaming disorder: <b>impaired control</b>, <b>increasing priority</b> over other activities, and <b>continuation despite harm</b>, causing significant impairment, usually for 12 months (WHO).${r(1)} Only a small proportion of gamers are affected (WHO).${r(1)}</p>
<div class="glance">
<div><h4>Control</h4><p>Lost.</p></div>
<div><h4>Priority</h4><p>Over life.</p></div>
<div><h4>Harm</h4><p>Continues.</p></div>
<div><h4>Duration</h4><p>~12 months.</p></div>
<div><h4>Screen</h4><p>Mood, ADHD.</p></div>
<div><h4>Family</h4><p>Limits.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section ${r(2)}. Smartphone gaming among students and unemployed youth is a growing concern raised by schools and parents ${LB.loc()}. Counselling is available through school guidance counsellors and psychiatry at JDWNRH and regional hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Definition (WHO ICD-11)", html: `
${tbl(["Feature", "Meaning"], [
["Impaired control", "Onset, frequency, intensity, duration"],
["Increasing priority", "Over other interests and daily activities"],
["Continuation", "Despite negative consequences"],
["Impairment", "Personal, family, social, educational, occupational"],
["Duration", "Usually ≥ 12 months"]])}
` },

{ id: "patho", title: "Why it develops", html: `<p>Reward design (levels, loot boxes), social pressure, escape from stress, boredom or depression; ADHD increases risk ${LB.exp()}.</p>` },

{ id: "conflicts", title: "Where views differ", html: `
${tbl(["Point", "View A", "View B", "This guide"], [
["Is it a disorder?", "ICD-11 yes (WHO)", "DSM-5 'condition for further study'", "Use ICD-11 " + LB.exp()]])}
` },

{ id: "presentation", title: "Presentation", html: `
<ul>
<li>School decline, absenteeism, night gaming, irritability when stopped, family conflict, social withdrawal ${LB.exp()}.</li>
<li>Physical: poor sleep, weight change, neck/wrist pain, dry eyes ${LB.exp()}.</li>
</ul>
` },

{ id: "ddx", title: "Look for", html: `
${tbl(["Condition", "Clue"], [
["Depression/anxiety", "Gaming as escape"],
["ADHD, autism", "Hyperfocus"],
["Gambling disorder", "In-game betting (see gambling-disorder)"],
["Substance use", "Co-use"]])}
<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Assessment", html: `<ul><li>History from young person and family; PHQ-9 or child mood screen; self-harm risk ${LB.exp()}.</li></ul>` },

{ id: "staging", title: "Gaming disorder tool", html: `
<p>Tick features: the tool applies the ICD-11 features and flags co-occurring problems (WHO).</p>
<div class="calc" data-calc="gamingchk"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Motivational conversation; agreed limits; device-free bedroom and meals ${LB.exp()}.</li>
<li>Replace with sport, social and family activities ${LB.exp()}.</li>
<li>CBT and family therapy; refer if severe or comorbid ${LB.exp()}.</li>
<li>Treat depression/ADHD ${LB.exp()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>No drug treats gaming disorder; treat co-occurring depression (${dr("fluoxetine")}) or ADHD per specialist ${LB.exp()}.</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Young children", "Screen time limits " + LB.exp()],
["Unemployed youth", "Vocational support " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Parents confiscated phone; teen violent", "Calm; negotiated plan; assess mood"],
["Gaming 10 h/day, dropped out", "Meets criteria; psychiatry"],
["Plays 3 h/day, good grades", "Not a disorder (WHO)"]])}
` },

{ id: "complications", title: "Complications", html: `<p>School failure, sleep loss, depression, isolation ${LB.exp()}.</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Review monthly with family ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Concern about gaming", [F.s("Core features + impairment?"), F.a, F.b([["Yes", F.e("Disorder: CBT/family, treat comorbidity")], ["No", F.e("Advice, limits, review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Labelling all heavy gamers", "Stigma", "Use criteria"],
["Missing depression", "Self-harm", "Screen"],
["Abrupt confiscation only", "Conflict", "Plan together"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Three core features?", "Impaired control, increasing priority, continuation despite harm (WHO).")}
${qa("Intern/MO", "Usual duration?", "12 months (WHO).")}
${qa("Specialist", "Commonest comorbidities?", "Depression, anxiety, ADHD (expert).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">World Health Organization. Gaming disorder — questions and answers (ICD-11). <a href="https://www.who.int/standards/classifications/frequently-asked-questions/gaming-disorder" target="_blank" rel="noopener">who.int</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no section).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["WHO gaming disorder FAQ", "<span class='pass'>Read directly</span>", "Definition"],
["Treatment, Bhutan context", "<span class='warn'>Expert / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "gamingchk"]], "qc")}` }
]
});
