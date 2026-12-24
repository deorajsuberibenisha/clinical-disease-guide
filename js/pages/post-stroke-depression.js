/* Depression after stroke — NEW (batch N-135, 16 Dec 2026). Related: stroke-adult, depression-adult, hemiplegic-shoulder-pain, suicide-self-harm, dementia-adult. Sources (search summaries): FOCUS trial (Lancet 2019; 3,127 patients — routine fluoxetine does not improve function; fewer new depression on drug but more falls/fractures), AFFINITY (JAMA Neurol 2021; fluoxetine did not reduce depressive symptoms), trial report (1 in 3 depressed within a year), 2023 review (prevalence varies with definition), PubMed 37395333 (stroke, depression and self-harm in later life). Marked: screening tools, SSRI choice, bleeding/hyponatraemia, emotionalism (expert). No image used. */
registerPage({
id: "post-stroke-depression",
title: "Depression after stroke",
subtitle: "About one in three stroke survivors become depressed in the first year, which slows rehabilitation and raises the risk of self-harm. Screen everyone — including those with speech problems — treat depression when present, but do not give fluoxetine routinely to 'boost recovery'.",
age: "Adults after stroke", specs: ["psych","neuro","rehab"],
keywords: ["post-stroke depression","depression after stroke","emotionalism","pathological crying stroke","FOCUS trial","fluoxetine stroke"],
related: ["stroke-adult","depression-adult","hemiplegic-shoulder-pain","suicide-self-harm","dementia-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">About <b>1 in 3</b> develop depression in the first year after stroke (trial report).${r(1)} Routine fluoxetine does <b>not</b> improve recovery and increases falls and fractures (FOCUS, AFFINITY); treat diagnosed depression (trials; expert).${r(1)}</p>
<div class="glance">
<div><h4>Common</h4><p>1 in 3.</p></div>
<div><h4>Screen</h4><p>All.</p></div>
<div><h4>Aphasia</h4><p>Observer tools.</p></div>
<div><h4>Treat</h4><p>If depressed.</p></div>
<div><h4>Not</h4><p>Routine fluoxetine.</p></div>
<div><h4>Ask</h4><p>Self-harm.</p></div>
</div>
${box("bt", "Bhutan note", `<p>${dr("fluoxetine")} and ${dr("amitriptyline")} are on the NEML; sertraline/citalopram may not be ${LB.loc()}. Family carers also need support ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Features", html: `
<ul><li>Low mood, loss of interest, poor engagement in rehab, sleep/appetite change ${LB.exp()}.</li></ul>
` },

{ id: "patho", title: "Causes", html: `
<p>Brain injury, disability, loss of role ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Prevention with SSRIs", html: `
<p>FOCUS/AFFINITY: no functional benefit; harms (trials).</p>
` },

{ id: "presentation", title: "Screening", html: `
<ul><li>PHQ-9 or observer-rated scales for aphasia ${LB.exp()}.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Apathy", "No sadness"],["Emotionalism", "Sudden crying/laughing"],["Hypoactive delirium", "Fluctuating"],["Hypothyroidism", "TSH"]])}<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Investigations", html: `
<p>TSH, sodium, B12 if indicated ${LB.exp()}.</p>
` },

{ id: "staging", title: "Post-stroke depression tool", html: `
<p>Enter PHQ-9 and tick features: the tool guides treatment (trials; expert).</p>
<div class="calc" data-calc="psdscreen"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Psychological support, activity, rehab (expert).</li><li>${dr("fluoxetine")} for moderate–severe depression ${LB.exp()}.</li><li>Check sodium; bleeding risk with antithrombotics ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Note"], [[dr("fluoxetine"), "Treat depression; not routine prevention (FOCUS)"],[dr("amitriptyline"), "Avoid in older (falls, anticholinergic) " + LB.exp()]])}
` },

{ id: "populations", title: "Aphasia", html: `
<p>Use observer and picture scales ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["Not engaging in physio, tearful", "Screen, treat"],
["Doctor wants fluoxetine for motor recovery", "Not supported (FOCUS)"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Poor recovery, self-harm (review).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Re-screen at 6 weeks, 6 months, 1 year ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("After stroke", [F.s("Screen mood"), F.a, F.b([["Depressed", F.e("Support ± SSRI")], ["Not", F.e("Re-screen later")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Routine fluoxetine", "Falls, fractures", "Treat only depression"],
["Missing depression in aphasia", "Untreated", "Observer scales"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Prevalence?", "About 1 in 3 (trial report).")}
${qa("Intern/MO", "Routine fluoxetine for recovery?", "No (FOCUS).")}
${qa("Specialist", "Harms seen in FOCUS?", "Falls and fractures.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">FOCUS trial (Lancet 2019); AFFINITY (JAMA Neurol 2021, PMC8329781 / JAMA Netw 2782749); review PMC6336936; PubMed 37395333 — via search summaries.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["Trials", "<span class='warn'>Search summaries</span>", "Prevention evidence"],
["Screening, drug choice", "<span class='warn'>Expert</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "psdscreen"]], "qc")}
` }
]
});
