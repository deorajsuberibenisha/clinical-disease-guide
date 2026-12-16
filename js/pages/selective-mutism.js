/* Selective mutism — NEW (batch N-132, 16 Dec 2026). Related: anxiety-depression-child, speech-language-delay, adhd-autism-child, stammering, bullying-child. Sources (search summaries): systematic review (Clin Child Fam Psychol Rev 2015 — prevalence 0.7–2%; DSM-5 anxiety disorder), PMC2861522 review of etiology and treatment, PMC6060963 5-year follow-up of school-based CBT (21/30 full remission), PMC10533577, fluoxetine trials (Black & Uhde 1994; Dummit 1996). Marked: DSM-5 first-month and language exclusions, stimulus fading steps, Bhutan language context (expert/local). No image used. */
registerPage({
id: "selective-mutism",
title: "Selective mutism",
subtitle: "A child who chats happily at home but is silent at school is not rude or stubborn — selective mutism is an anxiety disorder. Pressure makes it worse. Gentle, step-by-step support at school, with parents and teachers working together, helps most children speak.",
age: "Children 3–10 years", specs: ["psych","paeds"],
keywords: ["selective mutism","child not talking at school","school mutism","anxiety child speech","stimulus fading"],
related: ["anxiety-depression-child","speech-language-delay","adhd-autism-child","stammering","bullying-child"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Selective mutism is an <b>anxiety disorder</b> (DSM-5) affecting about 1% of children, usually noticed on starting school (reviews).${r(1)} School-based <b>CBT/graded exposure</b> works; fluoxetine for persistent cases (reviews).${r(1)}</p>
<div class="glance">
<div><h4>Home</h4><p>Speaks.</p></div>
<div><h4>School</h4><p>Silent.</p></div>
<div><h4>Not</h4><p>Defiance.</p></div>
<div><h4>Exclude</h4><p>Hearing, autism.</p></div>
<div><h4>Help</h4><p>Graded steps.</p></div>
<div><h4>Avoid</h4><p>Pressure.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Many Bhutanese children start school learning English and Dzongkha as new languages — silence while learning a language is not selective mutism ${LB.loc()}. School counsellors can lead graded speaking plans ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Features", html: `
<ul><li>Consistent failure to speak in specific social situations despite speaking elsewhere; interferes with school; lasts ≥ 1 month (not just the first month of school) ${LB.exp()}.</li></ul>
` },

{ id: "patho", title: "Cause", html: `
<p>Temperament, social anxiety; more in girls and bilingual children (review).</p>
` },

{ id: "conflicts", title: "Medication", html: `
<p>Fluoxetine has trial support; CBT first (reviews).</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Silent, frozen, avoids eye contact at school; normal speech at home (reviews).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Hearing loss / language delay", "Delays everywhere"],["Autism", "Social difficulty everywhere"],["New language", "Learning period"],["Trauma", "Sudden onset"]])}<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Assessment", html: `
<p>Hearing test, language assessment, developmental history ${LB.exp()}.</p>
` },

{ id: "staging", title: "Selective mutism tool", html: `
<p>Tick features: the tool separates selective mutism from other causes and gives a plan (reviews).</p>
<div class="calc" data-calc="mutismchk"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>No pressure; praise communication (reviews).</li><li>Graded exposure with a trusted adult ${LB.exp()}.</li><li>${dr("fluoxetine")} for severe/persistent cases — specialist (review).</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Note"], [[dr("fluoxetine"), "Trials in children (review)"]])}
` },

{ id: "populations", title: "Bilingual children", html: `
<p>Higher prevalence (review).</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["6-year-old silent at school, chatty at home", "Selective mutism — school plan"],
["Silent everywhere, little eye contact", "Autism assessment"]])}
` },

{ id: "complications", title: "If untreated", html: `
<p>Academic and social difficulties, persistent anxiety ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review every term ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Not speaking at school", [F.s("Hearing, language, autism?"), F.a, F.e("Speaks at home → selective mutism"), F.a, F.e("Graded school plan")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Punishing silence", "Worse anxiety", "Gentle steps"],
["Skipping hearing test", "Missed deafness", "Test"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Category?", "Anxiety disorder (DSM-5).")}
${qa("Intern/MO", "First treatment?", "School-based CBT/graded exposure.")}
${qa("Specialist", "Drug evidence?", "Fluoxetine trials.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Selective mutism systematic review (Springer 2015, s10567-015-0181-y); PMC2861522; PMC6060963; PMC10533577 — via search summaries.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["Reviews", "<span class='warn'>Search summaries</span>", "Core"],
["DSM-5 exclusions", "<span class='warn'>Expert</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "mutismchk"]], "qc")}
` }
]
});
