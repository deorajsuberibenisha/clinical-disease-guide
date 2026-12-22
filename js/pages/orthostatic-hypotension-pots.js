/* Orthostatic (postural) hypotension — NEW (batch N-160, 22 Dec 2026). Related: pots, syncope-adult, syncope-child, older-people-health, parkinsons-adult, dm-adult, me-cfs, marfan-ehlers-danlos, polypharmacy-deprescribing, palpitations-approach. Sources (search summaries): MSD Manual orthostatic hypotension: consensus definition — fall ≥ 20 systolic and/or ≥ 10 diastolic within 3 min of standing; delayed OH beyond 3 min; POTS — HR rise ≥ 30 bpm (≥ 40 if &lt; 18 years) without significant BP fall, with symptoms; head-up tilt of bed, waist-high compression, smaller low-carbohydrate meals and less alcohol for postprandial hypotension. PMC reviews (PMC7502506). Drug therapy (fludrocortisone, midodrine, droxidopa, propranolol/ivabradine for POTS), causes and measurement method recalled, marked. Calculator: lsbp. */
registerPage({
id: "orthostatic-hypotension-pots",
title: "Orthostatic (postural) hypotension",
subtitle: "Orthostatic hypotension is a fall in blood pressure of at least 20 systolic or 10 diastolic within 3 minutes of standing; it causes dizziness, falls and syncope, especially in older people on several drugs. POTS is a rise in heart rate of at least 30 beats per minute (40 in teenagers) without a BP fall, mostly in young women. POTS has its own chapter; this one focuses on orthostatic hypotension, which is treated first with drug review, fluids, salt and compression.",
age: "Adults and adolescents", specs: ["cardio","medicine","neuro"],
keywords: ["orthostatic hypotension","postural hypotension","POTS","postural tachycardia syndrome","dizziness on standing","lying standing blood pressure","midodrine","fludrocortisone","autonomic failure"],
related: ["pots","syncope-adult","syncope-child","older-people-health","parkinsons-adult","dm-adult","me-cfs","marfan-ehlers-danlos","polypharmacy-deprescribing","palpitations-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">OH: fall ≥ 20/10 mmHg within 3 min of standing; POTS: HR rise ≥ 30 bpm (≥ 40 under 18) without BP fall.${r(1)} Non-drug measures first.${r(1)}</p>
<div class="glance">
<div><h4>Measure</h4><p>Lying 5 min, stand 1 &amp; 3 min.</p></div>
<div><h4>OH</h4><p>≥ 20/10 drop.</p></div>
<div><h4>POTS</h4><p>HR +30.</p></div>
<div><h4>Drugs</h4><p>Review first.</p></div>
<div><h4>Measures</h4><p>Fluid, salt, stockings.</p></div>
<div><h4>Drugs Rx</h4><p>Fludro, midodrine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Lying-and-standing BP needs only a cuff and a clock — do it in every older person who falls ${LB.loc()}. Midodrine and fludrocortisone may not be stocked in all districts; check the essential medicines list and refer if needed ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>OH affects up to 20% of people over 65 and many with Parkinson disease or diabetes ${LB.exp()}. POTS mostly affects women aged 15–50, often after viral illness ${LB.exp()}.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Standing pools 500–800 mL of blood in the legs; failed baroreflex vasoconstriction (neurogenic OH), hypovolaemia or vasodilating drugs cause BP fall; in POTS, excessive tachycardia compensates.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Some use a 30 mmHg systolic threshold if supine hypertension is present ${LB.exp()}; delayed OH beyond 3 min is a separate category.${r(1)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Light-headedness, blurred vision, weakness, falls, syncope on standing, after meals, heat, exercise.</li><li>Coat-hanger neck pain; POTS — palpitations, fatigue, brain fog.</li></ul>
` },

{ id: "ddx", title: "Causes", html: `
${tbl(["Group", "Examples"], [["Drugs", "Antihypertensives, diuretics, alpha-blockers (tamsulosin), nitrates, antidepressants, antipsychotics, levodopa, opioids, alcohol"],["Volume", "Dehydration, bleeding, vomiting/diarrhoea, adrenal insufficiency"],["Neurogenic", "Parkinson, multiple system atrophy, diabetic/amyloid neuropathy, spinal cord injury"],["Other", "Prolonged bed rest, deconditioning, pregnancy"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Lying (5 min) and standing BP/HR at 1 and 3 min.</li><li>ECG, glucose, U&amp;E, FBC, morning cortisol if suspected; tilt test if unclear.</li><li>Neurogenic clue: HR rises &lt; 15 bpm despite BP fall ${LB.exp()}.</li></ul>
` },

{ id: "staging", title: "Lying-standing tool", html: `
<p>Enter readings: the tool classifies OH, POTS or normal.</p>
<div class="calc" data-calc="lsbp"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop or reduce culprit drugs.</li><li>Fluids 2–3 L/day, salt (if no heart failure), rise slowly, counter-manoeuvres (leg crossing, squatting).</li><li>Head-up bed tilt, waist-high compression; small low-carbohydrate meals for postprandial OH.${r(1)}</li><li>Graded recumbent exercise for POTS/deconditioning.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Fludrocortisone and midodrine (plain text — check local availability); for POTS: ${dr("propranolol")} low dose or ivabradine. Monitor supine hypertension and potassium.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older people: falls and fracture risk — combine with falls assessment.</li><li>Pregnancy: POTS may improve or worsen; fluids and compression first.</li><li>Adolescents: HR threshold 40 bpm.${r(1)}</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Parkinson patient falling, BP 150 → 105 standing", "Review levodopa timing, fluids, midodrine/fludrocortisone"],["Supine hypertension with OH", "Avoid lying flat, short-acting antihypertensive at night"],["Teen HR 70 → 120 on standing", "POTS: fluids, salt, exercise programme"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Falls, fractures, syncope injuries, reduced quality of life; neurogenic OH linked to higher mortality.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat lying-standing BP after each change; review medicines at every visit.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Dizzy on standing", [F.s("Lying and standing BP/HR"), F.a, F.d("BP fall ≥ 20/10?"), F.b([["Yes", F.e("OH: drugs, volume, neurogenic → measures ± drugs")], ["No", F.e("HR rise ≥ 30 → POTS; otherwise other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not measuring standing BP", "Missed cause of falls", "Lying-standing in all fallers"],["Adding drugs before stopping culprits", "Polypharmacy", "Review first"],["Salt advice in heart failure", "Fluid overload", "Individualise"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "OH definition?", "Fall ≥ 20 systolic or ≥ 10 diastolic within 3 minutes of standing.")}
${qa("Intern/MO", "POTS definition?", "HR rise ≥ 30 bpm (≥ 40 under 18) without BP fall.")}
${qa("Specialist", "Clue to neurogenic OH?", "Minimal heart rate rise despite BP fall.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual Professional. Orthostatic hypotension (via search summary). <a href="https://www.msdmanuals.com/professional/cardiovascular-disorders/symptoms-of-cardiovascular-disorders/orthostatic-hypotension" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">Orthostatic hypotension review (PMC7502506) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7502506" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definitions, non-drug measures", "<span class='warn'>Search summary</span>", "MSD"],["Drug therapy, causes", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "lsbp"]], "qc")}
` }
]
});
