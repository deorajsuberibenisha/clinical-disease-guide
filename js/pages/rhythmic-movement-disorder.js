/* Head banging and body rocking (sleep-related rhythmic movement disorder) — NEW (batch N-132, 16 Dec 2026). Related: sleep-problems-child, adhd-autism-child, epilepsy-child, tic-disorders, adenoid-snoring-child. Sources (search summaries): Frontiers in Neurology 2023 mini-review PMC10225739 (ICSD-3 criteria — repetitive stereotyped rhythmic movements of large muscle groups, predominantly sleep-related, causing sleep interference, daytime impairment or injury, not better explained by epilepsy; prevalence 59–67% at 9 months, 33% at 18 months, 6% at 5 years; 2019 study 0.34–2.87%; differential — sleep-related hypermotor epilepsy, benign childhood epilepsies, stereotypies in neurodevelopmental disability usually awake; seizure clues), Southampton integrative review (developmental course, spontaneous resolution, persistence factors unclear). Marked: safety measures, neglect assessment (expert). No image used. */
registerPage({
id: "rhythmic-movement-disorder",
title: "Head banging and body rocking at bedtime",
subtitle: "Many babies and toddlers rock, roll or bang their heads rhythmically as they fall asleep. It looks alarming but usually means nothing and fades by school age. It needs attention only if the child is injured, sleep is badly disturbed, development is delayed, or the movements look like seizures.",
age: "Infants and young children", specs: ["paeds","neuro"],
keywords: ["head banging","body rocking","rhythmic movement disorder","jactatio capitis","head rolling sleep","sleep-related rhythmic movement"],
related: ["sleep-problems-child","adhd-autism-child","epilepsy-child","tic-disorders","adenoid-snoring-child"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Rhythmic movements are common in infancy (about 60% at 9 months, 6% at 5 years) and usually resolve (review).${r(1)} It is a <b>disorder</b> only with injury or sleep/daytime impairment (ICSD-3); look for seizure features and developmental problems (review).${r(1)}</p>
<div class="glance">
<div><h4>Common</h4><p>Infants.</p></div>
<div><h4>Usually</h4><p>Resolves.</p></div>
<div><h4>Disorder</h4><p>If injury.</p></div>
<div><h4>Seizure?</h4><p>Can't interrupt.</p></div>
<div><h4>Development</h4><p>Check.</p></div>
<div><h4>Safety</h4><p>Pad cot.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Parents may worry about spirits or brain damage — explain that this is common and usually outgrown ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Description"], [["Head banging", "Forehead into pillow/cot"],["Head rolling", "Side to side"],["Body rocking", "On hands and knees"]])}
` },

{ id: "patho", title: "Why", html: `
<p>Possibly self-soothing vestibular stimulation ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Prevalence", html: `
<p>Older and newer studies differ widely (review).</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>At sleep onset or after waking; minutes to hours; child can be interrupted (review).</li></ul>
` },

{ id: "ddx", title: "Differential (review)", html: `
${tbl(["Condition", "Clue"], [["Nocturnal epilepsy", "Stiffening, incontinence, tongue bite, cannot be stopped"],["Autism stereotypies", "Mainly awake"],["Sleep apnoea", "Snoring"]])}
` },

{ id: "invest", title: "Investigations", html: `
<p>None if typical; video, EEG/polysomnography if atypical ${LB.exp()}.</p>
` },

{ id: "staging", title: "Rhythmic movement tool", html: `
<p>Enter age and tick features: the tool separates benign from concerning patterns (ICSD-3; review).</p>
<div class="calc" data-calc="rmdchk"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassure; regular bedtime routine ${LB.exp()}.</li><li>Safety for injury ${LB.exp()}.</li><li>Treat sleep apnoea if present ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Rarely needed; specialist only ${LB.exp()}.</p>
` },

{ id: "populations", title: "Neurodevelopmental disability", html: `
<p>More persistent; daytime stereotypies (review).</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["14-month-old rocks to sleep, thriving", "Reassure"],
["Bruised forehead nightly", "Safety, sleep review"],
["Stiffens and jerks, cannot be woken", "EEG"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Bruises, scalp callus, family sleep loss ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review development at routine visits ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Head banging", [F.s("Seizure features?"), F.a, F.b([["Yes", F.e("EEG")], ["No", F.e("Injury/delay? → assess; else reassure")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Punishing the child", "Distress", "Routine"],
["Missing seizures", "Delay", "Video"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Prevalence at 9 months?", "About 60% (review).")}
${qa("Intern/MO", "When a disorder?", "Injury or sleep impairment (ICSD-3).")}
${qa("Specialist", "Seizure clue?", "Cannot be interrupted.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Sleep-related rhythmic movement disorder in children: a mini-review, Front Neurol 2023 (PMC10225739); Southampton integrative review (Sleep Med Rev 2017) — via search summaries.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["Reviews", "<span class='warn'>Search summaries</span>", "Core"],
["Safety advice", "<span class='warn'>Expert</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "rmdchk"]], "qc")}
` }
]
});
