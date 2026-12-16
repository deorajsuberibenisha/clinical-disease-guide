/* Burn-out in health workers — NEW (batch N-130, 16 Dec 2026). Related: depression-adult, anxiety-adult, insomnia-adult, suicide-self-harm, substance-use-adult, occupational-health, fatigue-approach. Sources read: WHO, Burn-out an 'occupational phenomenon' (ICD-11, 2019 — syndrome from chronic workplace stress not successfully managed; exhaustion, mental distance/cynicism, reduced professional efficacy; refers only to occupational context; not classified as a medical condition). Marked: screening, interventions, suicide risk, Bhutan context (expert/local). No image used. */
registerPage({
id: "health-worker-burnout",
title: "Burn-out in health workers",
subtitle: "Doctors, nurses and health assistants working long shifts with too few staff can become exhausted, cynical and less effective. Burn-out is a work problem, not an illness — but it overlaps with depression and raises the risk of errors, substance use and suicide. Recognise it in yourself and colleagues, and fix the work as well as the person.",
age: "Health workers", specs: ["psych","medicine"],
keywords: ["burnout","burn-out","health worker stress","physician burnout","nurse burnout","compassion fatigue","workplace stress","occupational stress"],
related: ["depression-adult","anxiety-adult","insomnia-adult","suicide-self-harm","substance-use-adult","occupational-health","fatigue-approach"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">ICD-11 burn-out: chronic workplace stress not successfully managed, with <b>exhaustion, mental distance/cynicism and reduced efficacy</b>; it applies only to work and is not a medical condition (WHO).${r(1)} Screen for depression and suicide risk ${LB.exp()}.</p>
<div class="glance">
<div><h4>Exhaustion</h4><p>1.</p></div>
<div><h4>Cynicism</h4><p>2.</p></div>
<div><h4>Inefficacy</h4><p>3.</p></div>
<div><h4>Not</h4><p>A disease.</p></div>
<div><h4>Screen</h4><p>Depression.</p></div>
<div><h4>Fix</h4><p>Work too.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan's health workforce is small and many staff work alone in remote BHUs or cover long on-call periods ${LB.loc()}. Peer support and confidential counselling should be available without career penalty ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Dimensions (WHO)", html: `
${tbl(["Dimension", "Example"], [["Exhaustion", "Drained"],["Mental distance", "Cynical about patients"],["Reduced efficacy", "Mistakes, failure"]])}
` },

{ id: "patho", title: "Drivers", html: `
<p>Workload, lack of control, poor teamwork, moral injury, isolation ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Diagnosis", html: `
<p>Burn-out is an occupational phenomenon, not a diagnosis (WHO) — depression must be considered separately.</p>
` },

{ id: "presentation", title: "Signs", html: `
<ul><li>Irritability, absenteeism, errors, withdrawal, sleep problems, alcohol ${LB.exp()}.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Depression", "Symptoms outside work"],["Anxiety", "Worry"],["Medical illness", "Thyroid, anaemia"]])}
` },

{ id: "invest", title: "Screening", html: `
<p>PHQ-9 for depression; suicide questions ${LB.exp()}.</p>
` },

{ id: "staging", title: "Burn-out tool", html: `
<p>Tick symptoms: the tool applies WHO dimensions and flags depression and risk (WHO).</p>
<div class="calc" data-calc="burnoutchk"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Individual: rest, sleep, exercise, peer support, counselling ${LB.exp()}.</li><li>Organisational: workload, rosters, debriefing, team support ${LB.exp()}.</li><li>Depression: treat (${dr("fluoxetine")}) ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>No drug for burn-out; avoid self-prescribed sedatives ${LB.exp()}.</p>
` },

{ id: "populations", title: "Junior doctors and lone workers", html: `
<p>Higher risk ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["Colleague drinking more, cynical", "Private conversation, support"],
["You feel nothing for patients", "Rest, talk, screen yourself"]])}
` },

{ id: "complications", title: "Consequences", html: `
<p>Errors, depression, substance use, leaving the profession, suicide ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review in 2–4 weeks; workplace changes ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Health worker under strain", [F.s("Suicide risk?"), F.a, F.e("Burn-out dimensions; depression screen"), F.a, F.e("Personal + organisational action")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Calling depression 'just burn-out'", "Untreated illness", "Screen"],
["Only telling staff to be resilient", "Ignores cause", "Fix workload"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Three ICD-11 dimensions?", "Exhaustion, mental distance/cynicism, reduced efficacy (WHO).")}
${qa("Intern/MO", "Is burn-out a medical condition?", "No — occupational phenomenon (WHO).")}
${qa("Specialist", "Key overlap to screen?", "Depression and suicide risk.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Burn-out an 'occupational phenomenon': International Classification of Diseases (2019). <a href="https://www.who.int/news/item/28-05-2019-burn-out-an-occupational-phenomenon-international-classification-of-diseases" target="_blank" rel="noopener">who.int</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["WHO ICD-11", "<span class='pass'>Read directly</span>", "Definition"],
["Interventions", "<span class='warn'>Expert</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "burnoutchk"]], "qc")}
` }
]
});
