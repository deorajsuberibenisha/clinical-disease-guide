/* Marchiafava–Bignami disease — NEW (batch N-398, 22 Dec 2026). Related: alcohol-adult, wernicke-encephalopathy, thiamine-adult, alcohol-withdrawal, osmotic-demyelination-syndrome, dementia-adult, epilepsy-adult, malnutrition-older, refeeding-syndrome, alcohol-intoxication. Sources (search summaries): Hillbom et al., JNNP 2014 review of CT/MRI-confirmed cases (PubMed 23978380 — MRI diagnosis, thiamine, mortality < 8%, follow-up); Chongqing cohort of 21 patients 2023 (type A/B, prognostic factors); PMC4160728, PMC7733096, PMC9706281, PMC12058231 case reports; PubMed 15918025 DWI follow-up. Risk groups, presentations, disconnection signs, thiamine dose, co-existing conditions and differentials recalled, marked. Calculator: marbcalc. */
registerPage({
id: "marchiafava-bignami-disease",
title: "Marchiafava–Bignami disease",
subtitle: "Reviews and case series (via search summary): diagnosis rests on MRI — T2/FLAIR hyperintensity of the corpus callosum, with or without extracallosal lesions (symmetric T1 low/T2 high signal); early MRI diagnosis and parenteral thiamine have reduced mortality to under 8%; follow-up with repeated neuropsychological testing and MRI; type A — impaired consciousness, swollen hyperintense corpus callosum, poor prognosis; type B — normal or mildly impaired consciousness, partial callosal lesions, better prognosis; poor outcome linked to altered consciousness, pyramidal signs, pneumonia, longer drinking history and less thiamine. Recalled: mainly chronic heavy alcohol use with malnutrition, rarely non-alcoholic malnutrition; presentations — acute (confusion, seizures, coma), subacute (dementia, dysarthria, gait problems), chronic; interhemispheric disconnection signs (alien hand, apraxia); splenium/genu/body lesions on DWI acutely; thiamine 500 mg IV three times daily for several days (Wernicke dosing) plus B-complex and folate; co-existing Wernicke encephalopathy, hepatic encephalopathy, alcohol withdrawal; differentials — reversible splenial lesion (infection, seizures, antiepileptic changes, hypoglycaemia), MS, lymphoma, glioma, ischaemia, ODS; alcohol cessation support.",
age: "Adults (usually 40–60 years with long alcohol history)", specs: ["neuro","psych","medicine"],
keywords: ["marchiafava bignami","marchiafava-bignami disease","corpus callosum degeneration alcohol","alcohol corpus callosum","callosal demyelination","alcoholic encephalopathy corpus callosum","mbd alcohol","splenium lesion alcohol"],
related: ["alcohol-adult","wernicke-encephalopathy","thiamine-adult","alcohol-withdrawal","osmotic-demyelination-syndrome","dementia-adult","epilepsy-adult","malnutrition-older","refeeding-syndrome","alcohol-intoxication"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A person with long-term heavy drinking and poor diet who becomes confused, drowsy, has seizures, slurred speech or difficulty walking, with T2/FLAIR bright swelling of the corpus callosum on MRI, has Marchiafava–Bignami disease; give high-dose IV thiamine immediately (as for Wernicke encephalopathy) with other vitamins, treat withdrawal and complications, and support stopping alcohol — patients who are conscious with smaller lesions (type B) do much better than those in coma (type A).${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Heavy drinkers.</p></div>
<div><h4>Brain</h4><p>Corpus callosum.</p></div>
<div><h4>Signs</h4><p>Confusion, seizures.</p></div>
<div><h4>Test</h4><p>MRI.</p></div>
<div><h4>Treat</h4><p>IV thiamine.</p></div>
<div><h4>Prognosis</h4><p>Type B better.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, alcohol-related neurological disease is common; any confused or drowsy patient with heavy alcohol use should get IV ${dr("thiamine")} before glucose at the first health facility, then be referred to JDWNRH for MRI and medical care; link with alcohol services after recovery ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare, but probably under-diagnosed before MRI became widely available (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Demyelination and necrosis of the corpus callosum, probably from alcohol toxicity combined with thiamine and other B-vitamin deficiency, causing cytotoxic oedema acutely and atrophy later.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Optimal thiamine dosing is not standardised; most use Wernicke encephalopathy regimens.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Acute: confusion, drowsiness to coma, seizures, rigidity.</li><li>Subacute/chronic: dementia, dysarthria, gait disturbance, behaviour change.</li><li>Disconnection signs: apraxia, alien hand, left-hand agraphia.</li><li>Often with Wernicke encephalopathy, withdrawal, liver disease.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Wernicke encephalopathy", "Ophthalmoplegia, ataxia; mamillary/thalamic MRI lesions"],["Osmotic demyelination", "Sodium correction history, pontine lesion"],["Hepatic encephalopathy", "Liver failure, asterixis, ammonia"],["Reversible splenial lesion", "Infection, seizures, hypoglycaemia — small splenial lesion"],["Multiple sclerosis / lymphoma", "Other lesions, younger, contrast enhancement"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI with DWI and FLAIR (callosal lesions; extracallosal changes).</li><li>Glucose, sodium, liver tests, ammonia, blood count, B12/folate, thiamine level if available.</li><li>EEG if seizures; infection screen (pneumonia).</li></ul>
` },

{ id: "staging", title: "MBD tool", html: `
<p>Enter weight and findings: the tool gives type, thiamine plan and checks.</p>
<div class="calc" data-calc="marbcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>${dr("thiamine")} IV high dose (e.g. 500 mg three times daily for 3–5 days, then 250 mg daily), before glucose.${r(1,2)}</li><li>Vitamin B complex, ${dr("folic_acid")}; correct electrolytes (magnesium, potassium, phosphate) and watch refeeding.</li><li>Treat seizures, alcohol withdrawal (${dr("diazepam")} or ${dr("lorazepam")}), pneumonia.</li><li>Rehabilitation, neuropsychology, alcohol cessation support.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Steroids have been used in case reports without clear evidence.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Non-alcoholic malnutrition (e.g. severe malnutrition, chronic vomiting): rare cases — same thiamine treatment.</li><li>Older patients with pneumonia: worse prognosis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Comatose drinker with callosal swelling", "Type A — IV thiamine, ICU care"],["Confused drinker, normal CT", "MRI; treat as Wernicke meanwhile"],["Recovering patient returns to drinking", "Alcohol services, family support"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Death, persistent dementia, disconnection syndromes, aspiration pneumonia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat MRI and cognitive testing; abstinence support.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Confused patient with heavy alcohol use", [F.s("IV thiamine first, glucose, Na"), F.a, F.d("MRI: corpus callosum lesion?"), F.b([["Yes", F.e("MBD: high-dose thiamine, supportive care")], ["No", F.e("Wernicke, hepatic, other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Glucose before thiamine", "Worsens encephalopathy", "Thiamine first"],["Oral low-dose thiamine only", "Under-treatment", "High-dose IV"],["Attributing confusion to intoxication", "Missed diagnosis", "MRI when not improving"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Structure affected?", "Corpus callosum.")}
${qa("Intern/MO", "Key treatment?", "High-dose IV thiamine.")}
${qa("Specialist", "Feature of type A?", "Impaired consciousness with swollen callosum and poor prognosis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Hillbom M et al. Diagnosis and management of Marchiafava–Bignami disease: review of CT/MRI confirmed cases (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/23978380/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Marchiafava–Bignami disease case series and review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9706281/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["MRI diagnosis, thiamine, mortality, types, prognosis", "<span class='warn'>Search summary</span>", "Reviews/cohort"],["Dose, presentations, differentials", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "marbcalc"]], "qc")}
` }
]
});
