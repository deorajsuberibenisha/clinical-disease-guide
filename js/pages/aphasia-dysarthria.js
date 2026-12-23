/* Speech and language disorders in adults: aphasia, dysarthria and apraxia of speech — NEW (batch N-266, 22 Dec 2026). Related: stroke-adult, stroke-rehab, transient-ischaemic-attack, mnd-adult, parkinsons-adult, ms-adult, frontotemporal-dementia, brain-tumour-adult, myasthenia-adult, mental-capacity-assessment. Sources: no search run for this topic this batch — content recalled from the National Clinical Guideline for Stroke (UK/Ireland 2023: SLT for aphasia, intensity), AHA/ASA guidelines for adult stroke rehabilitation (2016), Gorno-Tempini PPA consensus criteria (2011), Darley–Aronson–Brown dysarthria classification, Cochrane review of SLT for aphasia after stroke (Brady 2016) and RELEASE collaboration (2022), marked. Calculator: aphasiacalc. */
registerPage({
id: "aphasia-dysarthria",
title: "Speech and language disorders in adults: aphasia, dysarthria and apraxia of speech",
subtitle: "Acquired communication disorders are common after stroke (about a third of patients have aphasia) and in neurodegenerative disease. Telling the type apart guides localisation, diagnosis and therapy. Aphasia (a language disorder; dominant, usually left, hemisphere): problems with word finding, comprehension, repetition, reading or writing. Broca's (expressive, non-fluent): effortful, telegraphic speech; comprehension relatively spared; often right arm weakness. Inferior frontal lesion; Wernicke's (receptive, fluent): fluent but empty speech with paraphasias and neologisms; poor comprehension; unaware of errors; often no weakness (may be mistaken for confusion or psychosis). Superior temporal lesion; Global: all modalities affected (large MCA infarct); Conduction: poor repetition with good comprehension; Transcortical: repetition preserved; Anomic: word-finding only (many causes, including early dementia); Dysarthria (a motor speech disorder; language intact): slurred speech from weakness or incoordination of the speech muscles. Flaccid (LMN: bulbar palsy, myasthenia: nasal, fatigable); Spastic (UMN: pseudobulbar palsy, strained); Ataxic (cerebellar: scanning, explosive); Hypokinetic (Parkinson's: quiet, monotonous); Hyperkinetic (chorea, dystonia); Mixed (MND: flaccid plus spastic; MS); Apraxia of speech: inconsistent articulatory errors and groping, with intact muscles (left frontal lesion); Dysphonia: a voice problem (larynx), not a language problem; Bedside assessment: spontaneous speech (fluency, content), naming objects, repetition (\"no ifs, ands or buts\"), comprehension (one-, two- and three-step commands, yes/no questions), reading and writing. For dysarthria: \"baby hippopotamus\", \"pa-ta-ka\", tongue, palate and lip movement, fatigability (counting to 50). Sudden onset of aphasia or dysarthria is a STROKE until proven otherwise (FAST/BE-FAST: call for thrombolysis or thrombectomy assessment). Gradual onset suggests a tumour, neurodegeneration (primary progressive aphasia: semantic, non-fluent, logopenic variants; MND; Parkinson's), or a subdural haematoma. Management: treat the cause; early speech and language therapy (intensive therapy improves chronic post-stroke aphasia); communication aids (picture boards, AAC devices, apps); teach families communication strategies (short sentences, yes/no questions, extra time, gestures, writing); screen for depression (common after aphasia); assess capacity with communication support, because aphasia is not the same as incapacity. Dysphagia often co-exists, so do a swallow screen.",
age: "Adults", specs: ["neuro","rehab"],
keywords: ["aphasia","dysarthria","apraxia of speech","Broca expressive aphasia","Wernicke receptive aphasia","global aphasia","conduction aphasia repetition","dysarthria types flaccid spastic ataxic","hypokinetic dysarthria Parkinson","primary progressive aphasia","sudden slurred speech stroke","speech and language therapy aphasia","communication aids AAC"],
related: ["stroke-adult","stroke-rehab","transient-ischaemic-attack","mnd-adult","parkinsons-adult","ms-adult","frontotemporal-dementia","brain-tumour-adult","myasthenia-adult","mental-capacity-assessment"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Aphasia = language (dominant hemisphere; check fluency, comprehension, repetition, naming); dysarthria = motor speech with intact language (classify flaccid, spastic, ataxic, hypokinetic, mixed); sudden onset of either = stroke (BE-FAST); gradual = tumour, neurodegeneration (PPA, MND, Parkinson's); refer early to SLT, provide communication aids, screen swallow, mood and capacity with support.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Aphasia</h4><p>Language.</p></div>
<div><h4>Dysarthria</h4><p>Motor speech.</p></div>
<div><h4>Sudden</h4><p>Stroke.</p></div>
<div><h4>Wernicke</h4><p>Not confusion.</p></div>
<div><h4>SLT</h4><p>Early, intensive.</p></div>
<div><h4>Capacity</h4><p>Support.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Speech and language therapy is very limited in Bhutan (mainly at JDWNRH); train families in communication strategies, use picture boards in Dzongkha and English, and remember that sudden slurred speech needs urgent stroke referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Recognise, localise, refer ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Perisylvian language network; motor speech pathways (cortex, basal ganglia, cerebellum, cranial nerves, muscles).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Therapy intensity and timing.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>As classified above.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Confusion/delirium, psychosis, hearing loss, dysphonia, functional speech disorder.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urgent CT/MRI if sudden; MRI ± EMG, myasthenia antibodies for dysarthria.</li></ul>
` },

{ id: "staging", title: "Speech disorder classifier", html: `
<p>Tick features: the tool suggests the type and next step.</p>
<div class="calc" data-calc="aphasiacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cause, SLT, AAC, family training.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Cause-specific; no drug treats aphasia directly.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Bilingual patients: assess both languages.</li><li>Left-handed: language may be right-sided.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Sudden nonsense speech, no weakness, 'confused'", "Wernicke's aphasia — stroke pathway"],["Slowly worsening slurred speech with tongue fasciculations", "MND — neurology"],["Aphasic patient needs consent", "Supported communication capacity assessment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Depression, isolation, unemployment, aspiration (with dysphagia).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>SLT review; community groups.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Speech problem", [F.s("Onset sudden?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("Stroke pathway — urgent imaging")], ["No", F.e("Classify aphasia vs dysarthria → MRI, specialist")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling Wernicke's as delirium", "Missed stroke", "Test comprehension/naming"],["Assuming aphasia = incapacity", "Rights lost", "Supported assessment"],["No swallow screen", "Aspiration", "Screen before oral intake"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Fluent aphasia with poor comprehension?", "Wernicke's.")}
${qa("Intern/MO", "Hypokinetic dysarthria cause?", "Parkinson's disease.")}
${qa("Specialist", "Poor repetition, good comprehension and fluency?", "Conduction aphasia.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">National Clinical Guideline for Stroke for the UK and Ireland (2023) (recalled, not searched). <a href="https://www.strokeguideline.org/" target="_blank" rel="noopener">Stroke guideline</a></li>
<li id="ref-2">Gorno-Tempini ML, et al. Classification of primary progressive aphasia (2011) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/21325651/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Brady MC, et al. Speech and language therapy for aphasia after stroke, Cochrane (2016) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/27245310/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Classification, assessment, therapy", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "aphasiacalc"]], "qc")}
` }
]
});
