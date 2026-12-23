/* Health anxiety (illness anxiety disorder and hypochondriasis) — NEW (batch N-267, 22 Dec 2026). Related: anxiety-adult, somatic-symptom-adult, ocd-adult, depression-adult, functional-neurological-disorder, me-cfs, palpitations-approach, chest-pain-adult-approach, fibromyalgia-adult, ibs-adult. Sources: no search run for this topic this batch — content recalled from DSM-5-TR (2022) illness anxiety disorder and somatic symptom disorder, ICD-11 hypochondriasis (6B23), Cochrane review of treatments for hypochondriasis (Thomson 2007), CHAMP trial (Tyrer, Lancet 2014: CBT-HA in medical clinics), internet CBT trials (Hedman/Axelsson), NICE CG123 common mental health problems, marked. Calculator: healthanxietycalc. */
registerPage({
id: "health-anxiety",
title: "Health anxiety (illness anxiety disorder and hypochondriasis)",
subtitle: "Persistent preoccupation with having or getting a serious illness, out of proportion to any actual symptoms. Repeated checking (body checking, online searching, seeking reassurance) or avoidance (of doctors, of health information) follows. DSM-5 splits it into illness anxiety disorder (minimal symptoms, high health anxiety) and somatic symptom disorder (distressing somatic symptoms plus excessive thoughts, feelings or behaviours). ICD-11 uses \"hypochondriasis\" within the obsessive-compulsive related disorders. It is common in primary care (about 5–10% of attenders) and costly from repeated investigations. \"Cyberchondria\" is online-search–driven anxiety. Maintaining cycle: misinterpreting normal bodily sensations, checking and reassurance-seeking, short-term relief, then a rebound of doubt. Repeated tests often maintain the anxiety. Assess: rule out genuine disease with a proportionate, single assessment; look for comorbid depression, panic, GAD, OCD; ask about triggers (illness or death in the family, a medical scare); screen with the Short Health Anxiety Inventory (SHAI) or the Whiteley Index. Management: One named clinician; regular scheduled appointments, not symptom-driven ones; Acknowledge the distress as real; explain the anxiety cycle; avoid both dismissing and over-investigating; agree a plan for new symptoms (what would warrant tests); Limit reassurance and repeated tests (explain why reassurance doesn't last); CBT for health anxiety is first line (including internet-delivered CBT): behavioural experiments, reducing checking and reassurance-seeking, exposure; SSRIs (e.g. fluoxetine, sertraline or paroxetine) for moderate to severe cases or with comorbidity; Mindfulness-based approaches; Treat comorbid depression or panic; Stay alert: patients with health anxiety still develop real disease. Assess new or changed symptoms objectively.",
age: "Adults (and adolescents)", specs: ["psych","medicine"],
keywords: ["health anxiety","illness anxiety disorder","hypochondriasis","cyberchondria","reassurance seeking body checking","somatic symptom disorder vs illness anxiety","CBT for health anxiety","internet CBT health anxiety","SSRI health anxiety","short health anxiety inventory","Whiteley index","repeated investigations reassurance"],
related: ["anxiety-adult","somatic-symptom-adult","ocd-adult","depression-adult","me-cfs","palpitations-approach","chest-pain-adult-approach","fibromyalgia-adult","ibs-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Health anxiety: persistent fear of serious illness with checking, reassurance seeking or avoidance; do one proportionate assessment, then stop repeated tests; give scheduled appointments with one clinician; explain the anxiety cycle; CBT (including internet CBT) is first line, SSRIs for moderate–severe; still assess new symptoms objectively.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Core</h4><p>Fear of illness.</p></div>
<div><h4>Cycle</h4><p>Check → relief → doubt.</p></div>
<div><h4>Tests</h4><p>Limit.</p></div>
<div><h4>Visits</h4><p>Scheduled.</p></div>
<div><h4>First line</h4><p>CBT.</p></div>
<div><h4>Moderate+</h4><p>SSRI.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, health anxiety may present as repeated visits to multiple facilities and traditional healers, or requests for scans; one consistent clinician at the BHU or hospital, clear explanation, and referral to psychiatry services (JDWNRH, regional) for CBT-informed care can help ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, treatable, often missed ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Catastrophic misinterpretation of bodily sensations; attentional bias; safety behaviours.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>DSM-5 split vs ICD-11 hypochondriasis.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Persistent worry &gt; 6 months, checking, reassurance seeking, avoidance.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Undiagnosed physical illness, OCD, GAD, panic, depression, delusional disorder (somatic type).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Proportionate baseline only; SHAI/Whiteley.</li></ul>
` },

{ id: "staging", title: "Health anxiety screen", html: `
<p>Tick features: the tool suggests severity and plan.</p>
<div class="calc" data-calc="healthanxietycalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Scheduled care, CBT, SSRI if needed.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("fluoxetine")} (or sertraline, paroxetine) — higher doses may be needed, as in OCD.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Healthcare workers and students ("medical student syndrome").</li><li>After a family cancer death.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Third MRI request for headaches", "Agree no further imaging unless red flags; CBT"],["Hours searching symptoms online", "Limit searching; behavioural experiment"],["New weight loss in known health-anxious patient", "Assess objectively"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Iatrogenic harm, cost, disability, depression.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular scheduled reviews.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Persistent illness worry", [F.s("Proportionate assessment"), F.a, F.d("Disease found?"), F.b([["Yes", F.e("Treat disease")], ["No", F.e("Explain cycle, scheduled visits, CBT ± SSRI")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated tests for reassurance", "Maintains anxiety", "Agree limits"],["Dismissing as 'nothing wrong'", "Disengagement", "Validate distress"],["Missing real disease", "Harm", "Assess new symptoms"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Maintaining behaviour?", "Reassurance seeking/checking.")}
${qa("Intern/MO", "First-line treatment?", "CBT for health anxiety.")}
${qa("Specialist", "ICD-11 classification?", "Hypochondriasis in OC-related disorders.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">American Psychiatric Association. DSM-5-TR (2022) (recalled, not searched). <a href="https://www.psychiatry.org/psychiatrists/practice/dsm" target="_blank" rel="noopener">APA</a></li>
<li id="ref-2">WHO. ICD-11: 6B23 Hypochondriasis (recalled). <a href="https://icd.who.int/browse/2024-01/mms/en" target="_blank" rel="noopener">ICD-11</a></li>
<li id="ref-3">Tyrer P, et al. CBT for health anxiety in medical patients (CHAMP, Lancet 2014) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/24139977/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definitions, CBT, SSRI", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "healthanxietycalc"]], "qc")}
` }
]
});
