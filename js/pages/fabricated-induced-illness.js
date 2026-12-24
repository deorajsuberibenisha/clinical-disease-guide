/* Fabricated or induced illness (FII) and perplexing presentations in children — NEW (batch N-307, 22 Dec 2026). Related: child-abuse, factitious-disorder, somatic-symptom-adult, poisoning-child, brue-sids, adhd, autism-spectrum-disorder, anxiety-depression-child, urine-drug-screen, epilepsy-child. Sources (search summaries): RCPCH Perplexing Presentations (PP)/Fabricated or Induced Illness (FII) in children guidance (2021; supersedes 2009 except high-risk physically injurious cases); Davis P et al. BMJ Arch Dis Child Educ Pract review (2022;107:288 — alerting signs are discrepancies; immediate serious risk vs PP pathways; consensus formulation; Health and Education Rehabilitation Plan; social care referral); local safeguarding briefings (Leeds, NE Lincs, Edinburgh). Confrontation risk, covert toxicology, siblings recalled, marked. Calculator: fiicalc. */
registerPage({
id: "fabricated-induced-illness",
title: "Fabricated or induced illness (FII) and perplexing presentations in children",
subtitle: "A form of child maltreatment in which a carer fabricates, exaggerates or induces illness in a child, often driven by the carer's needs, leading to harm through unnecessary investigations, treatments, restricted life or direct injury (e.g. poisoning, suffocation) (RCPCH 2021, via search summary). Perplexing presentations: alerting signs without immediate serious risk. Alerting signs (via search summary): not proof, but discrepancies between: Reported symptoms and independent observations; Reports across settings (home vs school vs hospital); The carer's reports and what the child says; Also implausible descriptions, unexplained findings, and requests for multiple investigations or opinions. Response (RCPCH, via search summary): Immediate serious risk to health or life: follow child protection procedures and refer to children's social care at once; the 2009 guidance still applies for high-risk cases; Perplexing presentations without immediate risk: one responsible paediatrician; collate information from all professionals (chronology); reach a consensus formulation of the child's actual health and needs; agree a Health and Education Rehabilitation Plan; refer to social care if harm continues; Keep meticulous records; Recalled: Avoid confronting carers prematurely where risk is high, because it may escalate harm; Consider covert medication testing (toxicology) where induction is suspected; Support siblings;",
age: "Children (any age; infants most at risk of induced illness)", specs: ["paeds","psych"],
keywords: ["fabricated or induced illness","perplexing presentations child","Munchausen by proxy","medical child abuse","alerting signs discrepancies","RCPCH 2021 FII guidance","health and education rehabilitation plan","child protection referral social care","induced illness poisoning suffocation","multiple doctors investigations carer","consensus formulation child health","safeguarding paediatrics"],
related: ["child-abuse","factitious-disorder","somatic-symptom-adult","poisoning-child","brue-sids","adhd","autism-spectrum-disorder","anxiety-depression-child","urine-drug-screen","epilepsy-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">When a child's reported illness doesn't match what professionals independently observe — conflicting accounts, implausible symptoms, repeated requests for tests and opinions — consider a perplexing presentation or fabricated/induced illness: if there is immediate serious risk (e.g. suspected poisoning or suffocation) follow child protection procedures now; otherwise appoint one responsible paediatrician, gather a multi-agency chronology, agree what the child's real health needs are, and implement a health and education rehabilitation plan.${r(1,2,3)}</p>
<div class="glance">
<div><h4>What</h4><p>Child maltreatment.</p></div>
<div><h4>Clue</h4><p>Discrepancies.</p></div>
<div><h4>Urgent</h4><p>Induced illness.</p></div>
<div><h4>Lead</h4><p>One paediatrician.</p></div>
<div><h4>Plan</h4><p>Rehabilitation.</p></div>
<div><h4>Records</h4><p>Meticulous.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, suspected FII should be discussed with the senior paediatrician at JDWNRH and the National Commission for Women and Children/child protection services; keep careful records of every consultation ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare but harmful; under-recognised ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Carer motivations: attention, belief in illness, anxiety, gain — the focus is harm to the child.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Terminology; thresholds for referral.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Unexplained recurrent symptoms, failure of treatment, symptoms only witnessed by carer.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Genuine rare disease, anxious carer, medically unexplained symptoms, carer mental illness.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Review all records, independent observation, toxicology if induction suspected.</li></ul>
` },

{ id: "staging", title: "FII concern tool", html: `
<p>Tick alerting signs: the tool suggests the pathway.</p>
<div class="calc" data-calc="fiicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Safeguarding pathway; rehabilitation plan.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Rationalise unnecessary medicines.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: highest risk of induced illness.</li><li>Siblings: assess risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Infant repeated apnoeas only witnessed by mother", "Admit, observe; safeguarding strategy"],["Hypoglycaemia with low C-peptide, high insulin", "Exogenous insulin — child protection"],["Child in wheelchair, normal exam, missing school", "PP pathway; rehabilitation plan"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Death, disability, unnecessary procedures, lost education.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Multi-agency review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Alerting signs present", [F.s("Immediate serious risk?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("Child protection referral now")], ["No", F.e("PP: lead paediatrician, chronology, plan")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["More tests to reassure", "Ongoing harm", "Coordinate care"],["Early confrontation in high-risk case", "Escalation", "Strategy first"],["Poor records", "Weak evidence", "Document carefully"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Old name?", "Munchausen by proxy.")}
${qa("Intern/MO", "Core alerting sign?", "Discrepancies between reports and observations.")}
${qa("Specialist", "Key plan?", "Health and Education Rehabilitation Plan.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">RCPCH. PP/FII guidance (2021) (via search summary). <a href="https://childprotection.rcpch.ac.uk/resources/perplexing-presentations-and-fii/" target="_blank" rel="noopener">RCPCH</a></li>
<li id="ref-2">Davis P et al. FII review (Arch Dis Child E&P 2022) (via search summary). <a href="https://ep.bmj.com/content/107/4/288" target="_blank" rel="noopener">BMJ</a></li>
<li id="ref-3">RCPCH news on FII guidance (via search summary). <a href="https://www.rcpch.ac.uk/news-events/news/new-guidance-perplexing-presentations-fabricated-or-induced-illness-children" target="_blank" rel="noopener">RCPCH</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definitions, alerting signs, pathways", "<span class='warn'>Search summary</span>", "RCPCH 2021"],["Practical tips", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "fiicalc"]], "qc")}
` }
]
});
