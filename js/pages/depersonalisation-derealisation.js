/* Depersonalisation–derealisation disorder — NEW (batch N-274, 22 Dec 2026). Related: anxiety-adult, health-anxiety, depression-adult, ptsd-adult, functional-neurological-disorder, cannabis-use, epilepsy-adult, psychosis-adult, personality-disorders, ocd-adult. Sources: no search run for this topic this batch — content recalled from DSM-5-TR and ICD-11 (6B66) criteria, Hunter ECM, et al. CBT for depersonalisation disorder (Behav Res Ther 2005), Sierra M. Depersonalization: a new look (2009), Medford N, et al. Understanding and treating depersonalisation disorder (APT 2005), NICE generalised anxiety/panic guidance, marked. Calculator: dpdrcalc. */
registerPage({
id: "depersonalisation-derealisation",
title: "Depersonalisation–derealisation disorder",
subtitle: "Persistent or recurrent experiences of depersonalisation (feeling detached from one's own thoughts, body or actions: \"like watching myself in a film\", emotional numbing, feeling robotic) and/or derealisation (the world feels unreal, dreamlike, foggy, flat or distant). Reality testing stays intact: the person knows it is a feeling, not reality. The disorder causes significant distress or impairment. Transient episodes are very common (fatigue, sleep deprivation, panic, cannabis). The disorder affects about 1–2% of people. It usually starts in adolescence or early adulthood and is often chronic. Triggers: severe stress, childhood emotional abuse or neglect, panic attacks, cannabis, hallucinogens or ketamine. Comorbidity: anxiety and panic disorders, depression, OCD, PTSD, personality disorders. Assessment: careful description (patients often struggle to explain and fear \"going mad\"); screen for anxiety, depression, trauma, substance use, suicide risk; Cambridge Depersonalisation Scale. Exclude: Neurological causes: temporal lobe epilepsy (brief, stereotyped episodes with other aura features), migraine aura, head injury, vestibular disorders; Psychosis (reality testing lost), drugs (cannabis, ketamine, hallucinogens, withdrawal), hypoglycaemia, sleep deprivation, other dissociative disorders; EEG or MRI only if there are atypical or neurological features; Management: Psychoeducation: explain that it is a common protective response of the brain to anxiety or stress, not psychosis or brain damage; reassure that it does not lead to \"going mad\". This alone often reduces distress and the anxiety–DPDR cycle; Reduce triggers: stop cannabis and other drugs, improve sleep, manage stress; Psychological therapy: CBT for depersonalisation (reducing anxious monitoring, avoidance and catastrophic interpretations), grounding techniques, trauma-focused therapy if relevant; Treat comorbid anxiety and depression (SSRIs). Specific medication evidence for DPDR is weak: lamotrigine added to an SSRI, or naltrexone, are used by specialists with limited trial support;",
age: "Adolescents and adults", specs: ["psych"],
keywords: ["depersonalisation derealisation disorder","DPDR","feeling detached unreal","dissociation anxiety","cannabis depersonalisation","Cambridge Depersonalisation Scale","grounding techniques","CBT depersonalisation","lamotrigine SSRI depersonalisation","temporal lobe epilepsy differential","reality testing intact","dissociative disorders"],
related: ["anxiety-adult","health-anxiety","depression-adult","ptsd-adult","cannabis-use","epilepsy-adult","psychosis-adult","personality-disorders","ocd-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Persistent feelings of detachment from self (depersonalisation) or that the world is unreal (derealisation) with intact reality testing = DPDR; common with anxiety, trauma and cannabis; exclude epilepsy, psychosis and drugs, explain it is a harmless protective response (not madness), stop cannabis, improve sleep, offer CBT and grounding, and treat comorbid anxiety/depression with SSRIs.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Feeling</h4><p>Unreal, detached.</p></div>
<div><h4>Insight</h4><p>Preserved.</p></div>
<div><h4>Triggers</h4><p>Anxiety, cannabis.</p></div>
<div><h4>Exclude</h4><p>TLE, psychosis.</p></div>
<div><h4>Key</h4><p>Psychoeducation.</p></div>
<div><h4>Therapy</h4><p>CBT, grounding.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, young people may describe DPDR as feeling "not myself" or spiritually disturbed and may seek ritual healing — respect beliefs while explaining the anxiety link; ask about cannabis (wild cannabis is common) and refer to psychiatry/counselling services ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, distressing, often hidden ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Fronto-limbic emotional dampening (corticolimbic disconnection) as a response to threat.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Medication role; classification with dissociative disorders.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Detachment, numbness, unreality, fear of madness; insight intact.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Panic, depression, psychosis, TLE, migraine, drugs, PTSD dissociation.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; EEG/MRI only if atypical.</li></ul>
` },

{ id: "staging", title: "DPDR screening helper", html: `
<p>Tick features: the tool suggests diagnosis and plan.</p>
<div class="calc" data-calc="dpdrcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Psychoeducation, CBT, treat comorbidity.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("fluoxetine")} (comorbid anxiety/depression); ${dr("lamotrigine")} adjunct (specialist, weak evidence).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: often cannabis-related; school support.</li><li>Post-trauma: trauma-focused therapy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Student: 'nothing feels real' after cannabis", "Psychoeducation, stop cannabis, CBT"],["Brief stereotyped episodes with smell aura", "EEG — temporal lobe epilepsy"],["Believes world is fake simulation, no insight", "Psychosis assessment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Depression, impairment, suicidal ideation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Therapy progress; comorbidity review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Feels unreal/detached", [F.s("Insight intact?"), F.a, F.d("Neurological/drug features?"), F.b([["Yes", F.e("Investigate (EEG, tox)")], ["No", F.e("DPDR: psychoeducation, CBT, treat anxiety")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling psychosis", "Wrong treatment", "Check reality testing"],["Missing cannabis", "Persisting symptoms", "Ask"],["Not explaining", "Anxiety cycle", "Psychoeducation"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Is reality testing intact?", "Yes.")}
${qa("Intern/MO", "Common drug trigger?", "Cannabis.")}
${qa("Specialist", "Neurological mimic?", "Temporal lobe epilepsy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. ICD-11 6B66 Depersonalization-derealization disorder (recalled, not searched). <a href="https://icd.who.int/browse/2024-01/mms/en" target="_blank" rel="noopener">ICD-11</a></li>
<li id="ref-2">Hunter ECM, et al. CBT for depersonalisation disorder (2005) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/16086985/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Medford N, et al. Understanding and treating depersonalisation disorder (2005) (recalled). <a href="https://www.cambridge.org/core/journals/advances-in-psychiatric-treatment" target="_blank" rel="noopener">APT</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, differential, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "dpdrcalc"]], "qc")}
` }
]
});
