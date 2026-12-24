/* Bladder stones — NEW (batch N-149, 22 Dec 2026, session fac334e4). Sources (search summaries): EAU Urolithiasis guideline, bladder stones chapter (primary/endemic in children with poor hydration, recurrent diarrhoea, diet deficient in animal protein; in adults bladder outlet obstruction causes 45–79%; children in Pakistan: hypocitraturia 89.5%, low urine volume 49%); Soliman & Rizvi, Pediatr Nephrol 2017 (primary, secondary, migrant; declined in developed nations); Mahar, Urol J 2024 (endourology has fewer complications than open cystolithotomy); StatPearls Bladder stones (secondary to obstruction, neurogenic bladder, infection, augmentation, catheters); Ashworth, Arch Dis Child 1988 (endemic stones in Nepal); PMC8065189 (open surgery for giant stones). Bhutan STG: no section. Marked: prevention advice, alkalinisation (expert). */
registerPage({
id: "bladder-stones",
title: "Bladder Stones (Vesical Calculi)",
subtitle: "In adults, bladder stones usually mean the bladder is not emptying — an enlarged prostate, a stricture or a neurogenic bladder. In children from poor rural areas, 'endemic' bladder stones still occur with dehydration, diarrhoea and a diet low in animal protein.",
age: "Children and adults", specs: ["uro","paeds","surg"],
keywords: ["bladder stone","vesical calculus","bladder calculi","endemic bladder stone","cystolithotomy","cystolitholapaxy","urinary retention stone","interrupted urine stream","haematuria stone","child pulling penis"],
related: ["stones-adult","bph-adult","urethral-stricture","uti-adult","uti-child","haematuria-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Ask <b>why the stone formed</b>: in adults, bladder outlet obstruction causes 45–79% of bladder stones, so treat the prostate or stricture too.${r(1)} Endemic childhood stones follow dehydration, diarrhoea and low-animal-protein diets.${r(1,2)} Most are removed endoscopically; open surgery is for very large stones.${r(3,4)}</p>
<div class="glance">
<div><h4>Adult</h4><p>Look for BPH, stricture, neurogenic bladder.</p></div>
<div><h4>Child</h4><p>Pulls penis, strains, stops mid-stream.</p></div>
<div><h4>Test</h4><p>Ultrasound or X-ray KUB.</p></div>
<div><h4>Remove</h4><p>Endoscopic or open.</p></div>
<div><h4>Infection</h4><p>Culture and treat.</p></div>
<div><h4>Prevent</h4><p>Fluids, diet, fix obstruction.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section. Endemic bladder stones were common in Himalayan neighbours such as Nepal${r(5)}; Bhutanese children with recurrent diarrhoea and poor diets may still present this way ${LB.loc()}. Endourology is at JDWNRH; open cystolithotomy is possible at regional hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Cause", "Who"], [["Primary (endemic)", "Dehydration, diarrhoea, low animal protein, hypocitraturia", "Young boys in poor rural areas"],["Secondary", "Outlet obstruction, neurogenic bladder, infection, catheter, foreign body, augmentation", "Older men, spinal injury"],["Migrant", "Kidney stone passed into bladder", "Any"]])}
` },

{ id: "patho", title: "Mechanism", html: `
<p>Stagnant or infected urine supersaturates with calcium oxalate, uric acid or struvite; low urine volume and low citrate favour crystal growth.${r(1)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["Treatment method", "Endourology preferred (fewer complications); open surgery still used for big stones and where no endoscopy", "Choose by stone size and facilities"],["Treat BPH at the same time", "Recommended when outlet obstruction is the cause", "Yes"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Terminal haematuria, suprapubic pain, frequency, sudden interruption of the urine stream, pain at the penile tip.</li><li>Children: pulling the penis, straining, prolapse of the rectum from straining, recurrent UTI ${LB.exp()}.</li><li>Acute retention when the stone blocks the bladder neck.</li></ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [["UTI alone", "No stone on imaging"],["Bladder cancer", "Painless visible haematuria in smokers; cystoscopy"],["Urethral stricture", "Slow stream, history of trauma/STI"],["BPH", "Older man, LUTS"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [["Ultrasound", "Echogenic mobile stone with shadow; residual urine; kidneys"],["X-ray KUB", "Most stones radio-opaque"],["Urine culture", "Infection, urease organisms"],["Creatinine", "Obstruction"],["Stone analysis", "Composition guides prevention"],["Uroflow/PVR, urethroscopy", "Look for outlet obstruction in adults"]])}
` },

{ id: "staging", title: "Bladder stone tool", html: `
<p>Enter age and stone size and tick the findings: the tool suggests a cause, removal route and prevention.</p>
<div class="calc" data-calc="bladderstone"></div>
` },

{ id: "manage", title: "Management", html: `
<ol><li>Treat infection first (culture-guided) ${LB.exp()}.</li><li>Relieve retention: urethral catheter if easy; suprapubic if not.</li><li>Remove the stone: transurethral cystolitholapaxy, percutaneous cystolithotomy or open cystolithotomy for large stones; shock wave lithotripsy in some.${r(3,4)}</li><li>Treat the cause: prostate (see bph-adult), stricture, neurogenic bladder, remove foreign bodies.${r(1)}</li><li>Prevent: plenty of fluids, treat diarrhoea, varied diet with animal protein in children ${LB.exp()}.</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Use"], [[dr("nitrofurantoin") + " / " + dr("cefalexin"), "UTI per culture"],[dr("tamsulosin"), "If outlet obstruction from BPH"],[dr("paracetamol") + " / " + dr("ibuprofen"), "Pain"]])}
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Spinal cord injury and long-term catheters: regular bladder imaging ${LB.exp()} (see sci-rehab).</li><li>Children: look for anatomical abnormality if recurrent; nutrition support.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["6-year-old boy from a remote village, pulls penis, stream stops", "Ultrasound/X-ray; treat UTI; refer for stone removal; check nutrition and diarrhoea"],["70-year-old with BPH, haematuria, 3 cm stone", "Remove stone and treat prostate together"],["Paraplegic with recurrent UTIs", "Ultrasound bladder for stones"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrent UTI, retention, haematuria, bladder wall damage; long-standing stones linked to squamous bladder cancer ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Imaging for recurrence; urine culture; ensure outlet obstruction treated ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bladder stone", [F.s("Ultrasound / KUB confirms"), F.a, F.s("Culture, treat UTI; relieve retention"), F.a, F.e("Remove stone + treat cause")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Removing the stone, ignoring BPH", "Recurrence", "Treat obstruction"],["Repeated antibiotics for 'UTI' in a straining child", "Stone missed", "Ultrasound"],["Forcing a catheter past a stone", "Urethral injury", "Suprapubic"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause in adults?", "Bladder outlet obstruction (BPH, stricture).")}
${qa("Intern/MO", "Endemic stone risk factors?", "Dehydration, diarrhoea, diet low in animal protein.")}
${qa("Specialist", "Preferred removal?", "Endoscopic; open for giant stones.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EAU Guidelines on Urolithiasis — bladder stones chapter (uroweb.org) — via search summary.</li>
<li id="ref-2">Soliman NA, Rizvi SAH. Endemic bladder calculi in children. Pediatr Nephrol 2017;32:1489–99 — abstract.</li>
<li id="ref-3">Mahar NA et al. Urol J 2024;21:325–30 — abstract.</li>
<li id="ref-4">StatPearls: Bladder stones; PMC8065189 — summaries.</li>
<li id="ref-5">Ashworth M, Hill SM. Endemic bladder stones in Nepal. Arch Dis Child 1988 (PMC1779213).</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Sources", "<span class='warn'>Search summaries</span>", "EAU, reviews"],["Bhutan STG", "<span class='warn'>No section</span>", "—"],["Prevention", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "bladderstone"]], "qc")}
` }
]
});
