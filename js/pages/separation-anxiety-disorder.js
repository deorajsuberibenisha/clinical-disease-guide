/* Separation anxiety disorder — NEW (batch N-292, 22 Dec 2026). Related: anxiety-depression-child, selective-mutism, school-health, reactive-attachment-disorder, adhd, autism-spectrum-disorder, anxiety-adult, adjustment-disorder, behaviour-problems-child, grief-bereavement-adult. Sources: no search run this batch — recalled from DSM-5-TR criteria, AACAP Clinical Practice Guideline for anxiety disorders in children and adolescents (2020; CBT and SSRIs), NICE CG159 (CBT approaches for children), Cochrane CBT for childhood anxiety, marked. Calculator: sepanxcalc. */
registerPage({
id: "separation-anxiety-disorder",
title: "Separation anxiety disorder",
subtitle: "Developmentally inappropriate, excessive fear or anxiety about separation from attachment figures (DSM-5, recalled). Duration: at least 4 weeks in children and adolescents, typically 6 months or more in adults. Features: Distress when separation occurs or is anticipated; Worry about harm to the attachment figure or about events causing separation; School refusal, reluctance to sleep alone, nightmares about separation; Physical complaints (stomach ache, headache) on school days; Normal separation anxiety peaks at 8–18 months. The disorder is the most common anxiety disorder in children under 12, at about 4% (recalled). It can persist or start in adulthood. Assess: precipitants (bereavement, moving, illness, parental conflict, bullying), parental anxiety, other anxiety or depression, autism, and safeguarding. Treatment (recalled; NICE CG159 social anxiety, AACAP practice parameter 2020): CBT with graded exposure, involving parents (parent-led CBT for younger children); Psychoeducation; consistent brief goodbyes; avoid reassurance cycles; Early return to school with a school plan (graded attendance, key adult); collaborate with the school; SSRIs (fluoxetine or sertraline) for moderate to severe disorder or if CBT fails (AACAP), with monitoring for suicidality; Treat parental anxiety;",
age: "Children (any age)", specs: ["psych","paeds"],
keywords: ["separation anxiety disorder","school refusal anxiety","fear of separation attachment figure","clinginess nightmares sleeping alone","somatic complaints school days","CBT graded exposure parent involvement","parent-led CBT","SSRI fluoxetine sertraline child anxiety","graded return to school plan","normal separation anxiety infancy","adult separation anxiety","childhood anxiety disorders"],
related: ["anxiety-depression-child","selective-mutism","school-health","reactive-attachment-disorder","adhd","autism-spectrum-disorder","anxiety-adult","adjustment-disorder","behaviour-problems-child","grief-bereavement-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child who refuses school, cannot sleep alone and has stomach aches on school mornings because of fear of separation has separation anxiety disorder — explore triggers (bereavement, bullying, family stress), give CBT with graded exposure involving parents, plan an early graded school return with the school, and add an SSRI for moderate to severe or CBT-resistant cases.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Core</h4><p>Fear of separation.</p></div>
<div><h4>Duration</h4><p>≥ 4 weeks.</p></div>
<div><h4>Sign</h4><p>School refusal.</p></div>
<div><h4>First</h4><p>CBT + parents.</p></div>
<div><h4>School</h4><p>Graded return.</p></div>
<div><h4>Drug</h4><p>SSRI if severe.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Children moving to boarding schools or with parents working away are at risk in Bhutan — school counsellors and the Ministry of Education's guidance programme can support graded attendance; refer persistent cases to the child mental health service at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Commonest childhood anxiety disorder ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Temperament (behavioural inhibition), parental anxiety, life events.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>SSRI thresholds.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Clinginess, distress, somatic complaints, nightmares.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Bullying, depression, autism, selective mutism, medical illness.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; SCARED or SCAS questionnaire; rule out medical causes of somatic symptoms.</li></ul>
` },

{ id: "staging", title: "Separation anxiety severity tool", html: `
<p>Score symptoms: the tool advises.</p>
<div class="calc" data-calc="sepanxcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>CBT, school plan, parent support, SSRI.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("fluoxetine")}; sertraline.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adults: often with panic, depression.</li><li>After bereavement: grief support.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Missed 3 weeks of school", "Urgent graded return plan + CBT"],["Parent highly anxious", "Treat parent; parent-led CBT"],["No response to 12 sessions CBT", "Add SSRI"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>School failure, panic disorder, depression in adulthood.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monthly until attending school.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("School refusal", [F.s("Assess cause"), F.a, F.d("Separation fear?"), F.b([["Yes", F.e("CBT + school plan")], ["No", F.e("Bullying/depression/other")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Allowing prolonged absence", "Entrenchment", "Early return"],["Excessive reassurance", "Maintains anxiety", "Brief goodbyes"],["Missing bullying", "Wrong treatment", "Ask"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Duration in children?", "≥ 4 weeks.")}
${qa("Intern/MO", "First-line treatment?", "CBT with exposure.")}
${qa("Specialist", "SSRI choice?", "Fluoxetine or sertraline.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AACAP. Anxiety disorders guideline (2020) (recalled, not searched). <a href="https://www.jaacap.org/" target="_blank" rel="noopener">JAACAP</a></li>
<li id="ref-2">NICE CG159 (recalled). <a href="https://www.nice.org.uk/guidance/cg159" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">APA. DSM-5-TR (recalled). <a href="https://www.psychiatry.org/" target="_blank" rel="noopener">APA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "sepanxcalc"]], "qc")}
` }
]
});
