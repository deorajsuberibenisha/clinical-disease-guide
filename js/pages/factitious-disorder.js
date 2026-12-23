/* Factitious disorder (imposed on self and on another) — NEW (batch N-173, 22 Dec 2026). Related: somatic-symptom-adult, functional-neurological-disorder, child-abuse, personality-disorders, suicide-self-harm, depression-adult, elder-abuse, fever-approach. Sources (search summaries): MSD Manual — Factitious disorder imposed on self: deliberate falsification/induction of illness with deception in absence of obvious external reward; imposed on another separate; clinical diagnosis on DSM-5-TR criteria after excluding medical disease; nonaggressive, nonpunitive, nonconfrontational presentation, framed as cry for help. StatPearls (NBK518999): direct confrontation rarely leads to acknowledgement; no robust evidence-based treatment. Cleveland Clin J Med table (PMC1484524): supportive confrontation — state suspicion with facts, don't probe motives, limited disclosure. Current Psychiatry: psychotherapy (CBT, DBT, supportive). Bass &amp; Glaser Lancet 2014 FII; Bursch 2019 FDIA (titles only). Malingering distinction, safeguarding steps (RCPCH FII guidance), covert video, chain of evidence recalled, marked. Calculator: fdcheck2. */
registerPage({
id: "factitious-disorder",
title: "Factitious disorder (imposed on self and on another)",
subtitle: "In factitious disorder a person deliberately falsifies or induces illness, without obvious external reward. When imposed on self (formerly Munchausen syndrome), the patient deceives clinicians about their own illness. When imposed on another (fabricated or induced illness), a carer harms a dependant, usually a child, and this is a safeguarding emergency. Exclude genuine disease, coordinate one team, and raise concerns supportively without confrontation. For children, follow child protection procedures at once.",
age: "Adults (self); carers of children/dependants (another)", specs: ["psych","medicine","paeds"],
keywords: ["factitious disorder","Munchausen syndrome","factitious disorder imposed on self","factitious disorder imposed on another","Munchausen by proxy","fabricated or induced illness","FII","self-induced illness","deceptive illness behaviour","malingering"],
related: ["somatic-symptom-adult","child-abuse","personality-disorders","suicide-self-harm","depression-adult","elder-abuse","fever-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Deliberate falsification without obvious external reward;${r(1)} present findings non-punitively — confrontation rarely leads to acknowledgement;${r(1,2)} imposed on another = safeguarding.</p>
<div class="glance">
<div><h4>Key</h4><p>Deception, no reward.</p></div>
<div><h4>vs Malingering</h4><p>External gain.</p></div>
<div><h4>Exclude</h4><p>Real disease.</p></div>
<div><h4>Approach</h4><p>Supportive, team.</p></div>
<div><h4>Child</h4><p>Safeguarding now.</p></div>
<div><h4>Treat</h4><p>Psychotherapy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Concerns about fabricated illness in a child must go to the hospital child protection focal person and, as required, the National Commission for Women and Children ${LB.loc()}. Document objectively ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Often in people with healthcare knowledge; high morbidity from unnecessary procedures ${LB.exp()}.</p>
` },

{ id: "patho", title: "Clues (imposed on self)", html: `
<ul><li>Dramatic, inconsistent or atypical history; symptoms only when unobserved.</li><li>Unusual lab results (e.g. hypoglycaemia with high insulin, low C-peptide; mixed organisms in blood cultures).</li><li>Many hospitals, eagerness for procedures, disappearing records, early discharge against advice.</li></ul>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Direct vs indirect presentation of the diagnosis is debated; most favour supportive, non-punitive approaches.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clues (imposed on another / FII)", html: `
<p>Reported symptoms not observed by others, signs only in carer's presence, poor response to treatment, carer insists on investigations, siblings with unexplained illness/death ${LB.exp()}.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Genuine rare disease, somatic symptom disorder, functional disorder (not intentional), malingering (external gain), psychosis.</p>
` },

{ id: "invest", title: "Assessment", html: `
<ul><li>Gather all records; objective observation; targeted tests (insulin/C-peptide, drug screens).</li><li>Psychiatric assessment: depression, personality disorder, trauma.</li><li>Single coordinating clinician.</li></ul>
` },

{ id: "staging", title: "Factitious disorder concern tool", html: `
<p>Tick features: the tool suggests next steps.</p>
<div class="calc" data-calc="fdcheck2"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Multidisciplinary meeting; agree a consistent plan.</li><li>Present findings supportively, with facts, without accusation; offer psychiatric help.${r(1,3)}</li><li>Limit unnecessary investigations; treat comorbid depression.</li><li>Psychotherapy (CBT, DBT, supportive).${r(4)}</li><li>FII: protect child first — child protection referral, do not alert carer if risk of harm, involve paediatric safeguarding team.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>No specific drug; treat comorbidity (e.g. ${dr("fluoxetine")} for depression).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Health-care workers: professional regulation issues.</li><li>Older dependants: elder abuse procedures.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Recurrent hypoglycaemia, high insulin, low C-peptide", "Exogenous insulin — factitious vs malicious; safeguarding if dependant"],["Child's seizures only seen by mother, normal EEGs", "Paediatric safeguarding review"],["Patient denies, threatens to leave", "Stay supportive; ensure safety; document"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Iatrogenic harm, death, child death or disability (FII).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Single GP/clinician; long-term psychiatric care.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected fabricated illness", [F.s("Exclude genuine disease; gather records"), F.a, F.d("Victim is a child/dependant?"), F.b([["Yes", F.e("Safeguarding referral immediately")], ["No", F.e("MDT; supportive presentation; psychiatry")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Angry confrontation", "Patient leaves, goes elsewhere", "Supportive approach"],["Alerting carer before protecting child", "Escalated harm", "Safeguarding team first"],["Endless investigations", "Iatrogenic harm", "Coordinate care"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Difference from malingering?", "No obvious external reward.")}
${qa("Intern/MO", "Lab clue of insulin self-injection?", "High insulin, low C-peptide.")}
${qa("Specialist", "First priority in FII?", "Child protection.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual Professional. Factitious disorder imposed on self (via search summary). <a href="https://www.msdmanuals.com/professional/psychiatric-disorders/somatic-symptom-and-related-disorders/factitious-disorder-imposed-on-self" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">StatPearls. Factitious disorder (NBK518999) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK518999/" target="_blank" rel="noopener">StatPearls</a></li>
<li id="ref-3">Supportive confrontation in factitious disorder (Cleve Clin J Med, PMC1484524) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC1484524/table/T3" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-4">Current Psychiatry case review (MDedge) (via search summary). <a href="https://www.mdedge.com/content/woman-who-kept-passing-out/page/0/2" target="_blank" rel="noopener">MDedge</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, non-confrontational approach", "<span class='warn'>Search summary</span>", "MSD/StatPearls"],["FII safeguarding steps, lab clues", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "fdcheck2"]], "qc")}
` }
]
});
