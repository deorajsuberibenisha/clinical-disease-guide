/* Intermittent explosive disorder and problematic anger — NEW (batch N-274, 22 Dec 2026). Related: conduct-disorder, personality-disorders, adhd, bipolar-adult, substance-use-adult, alcohol-adult, intimate-partner-violence, ptsd-adult, depression-adult, headinjury-adult. Sources: no search run for this topic this batch — content recalled from DSM-5-TR (intermittent explosive disorder 312.34), Coccaro EF, et al. fluoxetine RCT in IED (J Clin Psychiatry 2009), McCloskey MS, et al. CBT for IED RCT (2008), Kessler RC, et al. NCS-R prevalence of IED (2006), NICE CG115/NG10 violence and aggression, marked. Calculator: iedcalc. */
registerPage({
id: "intermittent-explosive-disorder",
title: "Intermittent explosive disorder and problematic anger",
subtitle: "Recurrent impulsive aggressive outbursts that are grossly out of proportion to the provocation and not premeditated. They cause distress, impairment, relationship, legal or financial consequences. DSM-5 criteria: verbal aggression or non-damaging physical aggression about twice a week for 3 months, or three outbursts involving damage or injury within 12 months. Age at least 6 years. Not better explained by another disorder or substance. Prevalence: about 3–7% lifetime; onset late childhood or adolescence; often chronic. Associated with childhood trauma, other psychiatric disorders (depression, anxiety, substance use, ADHD, bipolar, PTSD, personality disorders), and head injury. Assessment: Pattern of outbursts (triggers, frequency, severity, injuries, remorse afterwards); Risk assessment: violence to partner or children (domestic abuse), weapons, suicide and self-harm; Exclude or treat other causes: substance intoxication or withdrawal (alcohol, stimulants, steroids, anabolic steroids), bipolar mania, psychosis, ADHD, autism, conduct disorder, antisocial or borderline personality disorder, dementia, traumatic brain injury or frontal lobe lesions, epilepsy (ictal aggression is rare and unplanned), delirium, hypoglycaemia, hyperthyroidism, PTSD; Management: Safety planning and safeguarding (children, partners); domestic abuse services as needed; Cognitive behavioural therapy for anger: recognising early warning signs, relaxation, cognitive restructuring, problem-solving, communication skills, time-out strategies. Group anger-management programmes; Reduce alcohol and drugs (a major trigger); Medication (limited evidence; specialist use): fluoxetine (RCT evidence for reducing impulsive aggression), mood stabilisers (lithium, carbamazepine, oxcarbazepine, valproate), and propranolol after brain injury. Treat comorbid conditions (e.g. ADHD medication, depression treatment); Avoid benzodiazepines (disinhibition);",
age: "Adolescents and adults (from age 6)", specs: ["psych"],
keywords: ["intermittent explosive disorder","anger outbursts disproportionate","impulsive aggression","anger management CBT","domestic violence anger","fluoxetine impulsive aggression","aggression after traumatic brain injury propranolol","mood stabiliser aggression","risk assessment violence","disruptive impulse control disorders","substance use aggression","anabolic steroid aggression"],
related: ["conduct-disorder","personality-disorders","adhd","bipolar-adult","substance-use-adult","alcohol-adult","intimate-partner-violence","ptsd-adult","depression-adult","headinjury-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Recurrent impulsive, disproportionate outbursts (verbal ~twice weekly for 3 months, or ≥ 3 damaging/injurious outbursts in a year) = intermittent explosive disorder; assess risk to others (domestic abuse, children) and self, exclude substances, mania, psychosis, brain injury, ADHD and personality disorder, then offer CBT/anger management, cut alcohol/drugs, and consider fluoxetine or mood stabilisers (specialist).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Outbursts</h4><p>Out of proportion.</p></div>
<div><h4>Risk</h4><p>Others, self.</p></div>
<div><h4>Exclude</h4><p>Substances, mania, TBI.</p></div>
<div><h4>Therapy</h4><p>CBT anger.</p></div>
<div><h4>Drug</h4><p>Fluoxetine.</p></div>
<div><h4>Avoid</h4><p>Benzodiazepines.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Alcohol (ara and commercial) is the main trigger of violent outbursts seen in Bhutanese emergency departments and in domestic violence cases — address drinking, ensure safety of partners and children (RENEW and NCWC support services), and refer to psychiatry for anger-focused therapy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, under-treated, harmful to families ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reduced prefrontal control of amygdala responses; serotonin dysfunction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Drug choice; diagnostic thresholds.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Explosive episodes, rapid onset, remorse, tension relief.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Substance use, bipolar, psychosis, TBI, personality disorders, ADHD, dementia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; tox screen, TFT, neuroimaging if neurological signs.</li></ul>
` },

{ id: "staging", title: "IED criteria helper", html: `
<p>Enter outburst frequency: the tool checks DSM-5 criteria and risk.</p>
<div class="calc" data-calc="iedcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Safety, CBT, substance reduction, medication.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("fluoxetine")}; ${dr("carbamazepine")}/${dr("valproate")} (specialist); ${dr("propranolol")} (post-TBI).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: disruptive mood dysregulation disorder, ODD — parenting programmes.</li><li>After brain injury: neuropsychiatry, propranolol.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Man with outbursts, partner frightened", "Risk assessment, safeguarding, domestic abuse referral"],["Outbursts only when drinking", "Alcohol treatment first"],["New aggression age 65", "Exclude dementia/frontal lesion"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Injury, relationship breakdown, legal problems, job loss.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Therapy progress; risk review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Recurrent anger outbursts", [F.s("Risk + safeguarding"), F.a, F.d("Other cause (substance, mania, TBI)?"), F.b([["Yes", F.e("Treat underlying")], ["No", F.e("IED: CBT ± fluoxetine")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring children's safety", "Harm", "Safeguarding"],["Benzodiazepines", "Disinhibition", "Avoid"],["Missing alcohol", "Persisting outbursts", "AUDIT"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key feature?", "Outbursts out of proportion, impulsive.")}
${qa("Intern/MO", "Psychological therapy?", "CBT for anger.")}
${qa("Specialist", "Drug with RCT evidence?", "Fluoxetine.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Kessler RC, et al. Prevalence of intermittent explosive disorder (NCS-R, 2006) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/16754840/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Coccaro EF, et al. Fluoxetine in IED RCT (2009) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/19389333/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">McCloskey MS, et al. CBT for IED pilot RCT (2008) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/18837592/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, risk, treatment", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "iedcalc"]], "qc")}
` }
]
});
