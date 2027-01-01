/* Phelan-McDermid syndrome — NEW (batch N-447, 22 Dec 2026). Related: developmental-regression, catatonia, intellectual-disability-adult, devdelay-child, microdeletion-syndromes, epilepsy-child, genetic-counselling, bipolar-adult, lymphoedema, floppy-infant. Sources (search summaries): Updated consensus guidelines on the management of Phelan-McDermid syndrome, Am J Med Genet A 2023 (PubMed 37392087 — taskforce of clinical experts and parent representatives, specialty subgroups, limited condition-specific evidence with intervention following general developmental-disorder guidance, neuropsychiatric management resting on caregiver report and expert experience); GeneReviews NBK1198 (regression or loss of skills, epilepsy, ataxic gait and sleep disturbance; monitoring developmental progress, evaluating anxiety, attention deficit, autism, aggression and self-injury, watching for sleep apnoea; diagnosis by 22q13 deletion including part or all of SHANK3 or a pathogenic SHANK3 variant); PMC10964611 and Orphanet J Rare Dis 2024 (increasingly recognised bipolar-like and catatonic features with risk of regression). The clinical gestalt and subtle physical findings, the triad of reduced sweating, high pain threshold and occult illness, adolescent lymphoedema, and the urgency and treatability of regression with catatonia recalled, marked. Calculator: pmscalc. */
registerPage({
id: "phelan-mcdermid-syndrome",
title: "Phelan-McDermid syndrome",
subtitle: "Updated consensus guidelines 2023 and GeneReviews (via search summary): a taskforce of clinical experts and parent representatives produced updated consensus guidelines on the management of Phelan-McDermid syndrome, published in the American Journal of Medical Genetics Part A in 2023, with specialty subgroups covering areas including neurology, neurodevelopment and gastroenterology; the guidelines note that there is limited evidence specific to the condition so intervention mostly follows general guidelines for treating individuals with developmental disorders, and neuropsychiatric management rests mainly on caregiver report and the experience of clinical experts; some individuals experience regression or loss of skills, epilepsy, ataxic or abnormal gait and sleep disturbance, and management recommends monitoring developmental progress, evaluating for neurobehavioural issues such as anxiety, attention deficit, autism, aggression and self-injury, and watching for sleep apnoea and sleep disturbance; a 2024 paper notes that neuropsychiatric symptoms with features of bipolar disorder and catatonia are increasingly recognised, as well as the risk of regression and loss of skills; the diagnosis is based on laboratory testing to establish a deletion of 22q13 that includes part or all of SHANK3 or a pathogenic variant in SHANK3. Recalled: the clinical shape is a child with marked neonatal hypotonia, global developmental delay, absent or severely limited speech out of proportion to other skills, and autistic features, in whom the physical findings are subtle — large fleshy hands, dysplastic toenails, long eyelashes, a bulbous nose and relatively normal or even enlarged head size — so the diagnosis rests on microarray rather than on the face; the features that clinicians must act on rather than observe are three, and all are commonly mishandled: reduced sweating with poor temperature regulation and a high pain threshold, which together mean a child may have a serious infection, a fracture or appendicitis with no fever and no complaint, so any change in behaviour deserves a physical search for an occult cause; lymphoedema of the legs developing in adolescence; and the adolescent or adult regression, which is the most feared event, typically appearing in the teens or twenties with loss of speech and self-care skills, often with catatonia and a bipolar-like picture, and which is treatable — catatonia responds to benzodiazepines and, where available, electroconvulsive therapy, and delays in recognising it lead to permanent loss — so any loss of skills in a teenager with this syndrome should be assessed urgently for catatonia and for medical triggers rather than accepted as the natural course.",
age: "Newborns, children and adults", specs: ["neuro","paeds","psych"],
keywords: ["phelan-mcdermid syndrome","shank3","22q13 deletion","absent speech with hypotonia","high pain threshold and reduced sweating","adolescent regression with catatonia","bipolar-like illness in intellectual disability","lymphoedema of the legs"],
related: ["developmental-regression","catatonia","intellectual-disability-adult","devdelay-child","microdeletion-syndromes","epilepsy-child","genetic-counselling","bipolar-adult","lymphoedema","floppy-infant"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A hypotonic child with global delay, absent or minimal speech out of proportion to other skills, large fleshy hands and dysplastic toenails has Phelan-McDermid syndrome; a high pain threshold with reduced sweating means serious illness presents as a behaviour change alone, and regression in the teens or twenties, often with catatonia and a bipolar-like picture, is treatable — so loss of skills is an emergency, not the natural course.${r(1,2)}</p>
<div class="glance">
<div><h4>Speech</h4><p>Least developed.</p></div>
<div><h4>Pain</h4><p>Barely felt.</p></div>
<div><h4>Fever</h4><p>May be absent.</p></div>
<div><h4>Teens</h4><p>Regression risk.</p></div>
<div><h4>Look for</h4><p>Catatonia.</p></div>
<div><h4>Test</h4><p>Microarray.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, remember that a child with this syndrome who suddenly changes behaviour may have a fracture, appendicitis or a serious infection with no fever and no complaint — examine physically rather than treating the behaviour. A teenager who loses speech or self-care skills should be assessed urgently for catatonia, which responds to ${dr("lorazepam")}, rather than being told this is the expected course ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>One of the commoner single-gene causes of severe speech delay with autism ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of SHANK3, a scaffolding protein of the excitatory postsynaptic density, impairs synaptic signalling in cortex and striatum.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>How to treat the neuropsychiatric features; evidence is expert opinion.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Neonatal hypotonia, global delay, absent or severely limited speech; autistic features.</li><li>Large fleshy hands, dysplastic toenails, long eyelashes, bulbous nose; normal or large head.</li><li>Reduced sweating with poor temperature regulation, high pain threshold; epilepsy, sleep disturbance, lymphoedema in adolescence.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Angelman syndrome", "Ataxic gait with laughter; 15q11 methylation"],["Pitt-Hopkins syndrome", "Breathing episodes while awake; TCF4"],["Idiopathic autism with intellectual disability", "Microarray normal"],["Prader-Willi syndrome", "Hyperphagia; 15q11 methylation"],["Mitochondrial disease", "Lactate, multisystem involvement"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Chromosomal microarray for 22q13 deletion; SHANK3 sequencing if negative.</li><li>EEG and sleep assessment; renal ultrasound.</li><li>At regression: full medical search for occult illness, and assessment for catatonia.</li></ul>
` },

{ id: "staging", title: "Phelan-McDermid tool", html: `
<p>Enter age and note features: the tool flags occult illness risk and the regression pathway.</p>
<div class="calc" data-calc="pmscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Developmental, educational, speech and communication support from infancy.${r(1,2)}</li><li>Monitor for anxiety, attention problems, aggression, self-injury, sleep apnoea and epilepsy.</li><li>Investigate any behaviour change physically: fever and pain may be absent in serious illness.</li><li>Assess regression urgently for catatonia and treatable medical triggers; catatonia responds to benzodiazepines and to electroconvulsive therapy where available.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No disease-specific drug; neuropsychiatric treatment follows general practice with careful monitoring.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: hypotonia and feeding difficulty dominate.</li><li>Adolescents and adults: regression, catatonia and lymphoedema are the main risks.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Sudden behaviour change", "Search physically for infection, fracture or abdominal pathology"],["Teenager losing speech", "Urgent assessment for catatonia — delay causes permanent loss"],["Leg swelling in adolescence", "Assess for lymphoedema and manage conservatively"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Permanent skill loss after unrecognised regression, status epilepticus, missed surgical illness, heat intolerance.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-12-monthly developmental, behavioural, seizure and sleep review; vigilance for regression from adolescence.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Severe speech delay with hypotonia and autistic features", [F.s("Chromosomal microarray; SHANK3 sequencing if negative"), F.a, F.d("22q13 deletion or SHANK3 variant found?"), F.b([["Yes", F.e("Phelan-McDermid syndrome: developmental care, occult illness vigilance, regression pathway")], ["No", F.e("Other causes of severe speech delay")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating behaviour change as behavioural", "Surgical or infective illness missed", "Examine physically first"],["Accepting regression as the course", "Treatable catatonia missed", "Assess urgently"],["Relying on fever to detect infection", "Sepsis missed", "Temperature regulation is impaired"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "SHANK3 at 22q13.")}
${qa("Intern/MO", "Why may infection present without fever?", "Temperature regulation is impaired and the pain threshold is high.")}
${qa("Specialist", "What must be excluded in adolescent regression?", "Catatonia and a treatable medical trigger.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Updated consensus guidelines on the management of Phelan-McDermid syndrome (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/37392087/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">GeneReviews. Phelan-McDermid syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1198/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Guideline process and evidence limits, monitoring list, diagnosis, recognised neuropsychiatric features", "<span class='warn'>Search summary</span>", "Consensus 2023/GeneReviews"],["Clinical gestalt, occult illness triad, lymphoedema, urgency and treatability of regression", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pmscalc"]], "qc")}
` }
]
});
