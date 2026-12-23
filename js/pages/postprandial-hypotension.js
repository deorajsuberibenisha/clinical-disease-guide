/* Postprandial hypotension — NEW (batch N-275, 22 Dec 2026). Related: orthostatic-hypotension-pots, falls-older-adults, syncope-adult, carotid-sinus-hypersensitivity, parkinsons-adult, multiple-system-atrophy, diabetic-neuropathy, polypharmacy-deprescribing, blood-pressure-measurement, frailty. Sources: no search run for this topic this batch — content recalled from Jansen RW, Lipsitz LA. Postprandial hypotension: epidemiology, pathophysiology and clinical management (Ann Intern Med 1995), Trahair LG, et al. postprandial hypotension review (J Am Med Dir Assoc 2014), Pavelić A, et al. (Acta Clin Croat 2017), Jian ZJ, Zhou BY. acarbose meta-analysis, marked. Calculator: pphcalc. */
registerPage({
id: "postprandial-hypotension",
title: "Postprandial hypotension",
subtitle: "A fall in systolic BP of 20 mmHg or more (or to below 90 mmHg from a baseline of at least 100 mmHg) within 2 hours of starting a meal. Typically worst 30–60 minutes after eating. Common in older adults: about 25–40% of nursing home residents, and more frequent than orthostatic hypotension in some groups. Also common in Parkinson's disease, multiple system atrophy, diabetes with autonomic neuropathy, hypertension, CKD and after strokes. Mechanism: blood pools in the gut (splanchnic vasodilation) after meals, without enough compensatory rise in heart rate and vascular tone. Large, warm, carbohydrate-rich meals and alcohol worsen it. Features: dizziness, light-headedness, weakness, visual blurring, falls, syncope, angina or TIA symptoms after meals; may coexist with orthostatic hypotension. Diagnosis: BP before the meal and every 15–30 minutes for 2 hours after (home or ambulatory BP monitoring helps). Management: Smaller, more frequent meals; fewer refined carbohydrates (more protein, fat or fibre); avoid alcohol with meals; Drink about 350–500 mL of water before meals (raises BP via a pressor reflex); Sit or lie down for 30–60 minutes after meals; avoid exertion or hot baths straight after eating; Time antihypertensives away from meals; review diuretics, nitrates and other hypotensive drugs; Medication for refractory cases (specialist): caffeine with meals (e.g. one cup of coffee), acarbose (reduces carbohydrate absorption; best evidence), octreotide subcutaneous before meals (effective but costly, injections), midodrine; Falls prevention;",
age: "Older adults", specs: ["medicine","cardio","neuro"],
keywords: ["postprandial hypotension","BP fall after meals older adults","dizziness after eating","splanchnic pooling","postprandial syncope falls","water drinking before meals","acarbose postprandial hypotension","octreotide postprandial hypotension","caffeine postprandial hypotension","Parkinson's autonomic failure","ambulatory blood pressure meals","small frequent low carbohydrate meals"],
related: ["orthostatic-hypotension-pots","falls-older-adults","syncope-adult","carotid-sinus-hypersensitivity","parkinsons-adult","multiple-system-atrophy","diabetic-neuropathy","polypharmacy-deprescribing","blood-pressure-measurement","frailty"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A systolic fall ≥ 20 mmHg (or to &lt; 90) within 2 hours of a meal causes dizziness, falls and syncope in older adults and those with autonomic failure; measure BP before and after meals, advise small low-carbohydrate meals, a glass of water beforehand, rest after eating, move antihypertensives away from meals; acarbose, caffeine or octreotide for refractory cases.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Fall</h4><p>≥ 20 mmHg.</p></div>
<div><h4>When</h4><p>30–60 min.</p></div>
<div><h4>Who</h4><p>Older, PD, diabetes.</p></div>
<div><h4>Meals</h4><p>Small, low-carb.</p></div>
<div><h4>Water</h4><p>Before meals.</p></div>
<div><h4>Drug</h4><p>Acarbose.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Large rice-based meals (with ara) can trigger postprandial dizziness and falls in older Bhutanese adults — advise smaller portions, water before meals, sitting after eating, and timing BP tablets away from meals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Under-recognised cause of falls ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Splanchnic vasodilation with impaired baroreflex compensation; insulin, gut peptides.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Definition thresholds; drug evidence.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Post-meal dizziness, falls, syncope.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Orthostatic hypotension, arrhythmia, hypoglycaemia (late dumping), carotid sinus syndrome.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pre/post-meal BP; ABPM; glucose; ECG.</li></ul>
` },

{ id: "staging", title: "Postprandial BP tool", html: `
<p>Enter BP before and after meals: the tool interprets.</p>
<div class="calc" data-calc="pphcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Meal modification, water, drug review.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Acarbose; caffeine; ${dr("octreotide")} (refractory); review antihypertensives.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Parkinson's/MSA: combined orthostatic and postprandial hypotension.</li><li>Diabetes: autonomic neuropathy; acarbose doubles as glucose control.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Falls after lunch in nursing home", "Pre/post-meal BP; meal changes"],["Supine hypertension + postprandial hypotension", "Specialist; careful timing"],["Dizziness 2–3 h after meal with sweating", "Check glucose — late dumping"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Falls, syncope, stroke, angina.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat BP monitoring after changes.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Dizziness after meals", [F.s("BP before + 30–60 min after meal"), F.a, F.d("SBP fall ≥ 20?"), F.b([["Yes", F.e("Meal changes, water, drug timing ± acarbose")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Only checking orthostatic BP", "Missed diagnosis", "Measure after meals"],["Antihypertensives with breakfast", "Worse falls", "Retime"],["Large carbohydrate meals", "Bigger fall", "Small low-carb meals"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition?", "SBP fall ≥ 20 mmHg within 2 h of a meal.")}
${qa("Intern/MO", "Simple preventive measure?", "Drink water before meals.")}
${qa("Specialist", "Drug with best evidence?", "Acarbose.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Jansen RW, Lipsitz LA. Postprandial hypotension (Ann Intern Med 1995) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/7639314/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Trahair LG, et al. Postprandial hypotension: a systematic review (2014) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/24486010/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Pavelić A, et al. Postprandial hypotension in older adults (2017) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/?term=postprandial+hypotension+older+adults+review" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "pphcalc"]], "qc")}
` }
]
});
