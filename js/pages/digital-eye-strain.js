/* Digital eye strain (computer vision syndrome) — NEW (batch N-347, 22 Dec 2026). Related: dry-eye, refractive-error, headache-adult, neckpain-adult, squint-amblyopia, occupational-health, gaming-disorder, low-vision, insomnia-adult, redeye-adult. Sources (search summaries): Sheppard AL, Wolffsohn JS. Digital eye strain: prevalence, measurement and amelioration (BMJ Open Ophthalmol 2018; PMC6020759/PubMed 29963645 — prevalence variable; US survey 65%); 2022 review (s40123-022-00540-9 — 5–65% pre-pandemic; blue-light/multifocal limited efficacy); dry eye meta-analysis (11,365 computer users, 49.5%); PMC9434525, PMC11901492, PMC11416787 (two symptom clusters; breaks/20-20-20 advised, no trials). Refraction, ergonomics, blinking, binocular vision, myopia advice recalled, marked. Calculator: descalc. */
registerPage({
id: "digital-eye-strain",
title: "Digital eye strain (computer vision syndrome)",
subtitle: "Eye and visual symptoms (tired, dry or burning eyes, blur, headache, neck ache) from prolonged screen use (via search summary). Via search summary: Self-reported in up to 65% of adults; Dry eye in about 50% of computer users; Two mechanisms: reduced blinking (ocular surface) and focusing/vergence demand; Blue-light glasses: limited efficacy; Breaks and the 20-20-20 rule are commonly advised but untested; Recalled: Correct refractive error and presbyopia (task-specific glasses); Screen an arm's length away, slightly below eye level, reduce glare; Conscious blinking and lubricants; Check binocular vision (convergence insufficiency); Children: outdoor time and myopia risk;",
age: "Adults and children with prolonged screen use", specs: ["eye","medicine"],
keywords: ["digital eye strain","computer vision syndrome","screen time eyes","20-20-20 rule","blue light glasses","dry eye computer","asthenopia","presbyopia computer glasses","ergonomics screen","blink rate","convergence insufficiency","headache screen use"],
related: ["dry-eye","refractive-error","headache-adult","neckpain-adult","squint-amblyopia","occupational-health","gaming-disorder","low-vision","insomnia-adult","redeye-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Tired, dry, burning eyes, blur and headache after hours at a screen are digital eye strain: correct any refractive error or presbyopia (including task-specific glasses), set the screen at arm's length slightly below eye level without glare, take regular breaks (20-20-20), blink fully and use lubricant drops — blue-light glasses add little; refer if vision stays reduced or there is double vision.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Symptoms</h4><p>Dry, tired eyes.</p></div>
<div><h4>Check</h4><p>Glasses.</p></div>
<div><h4>Setup</h4><p>Arm's length.</p></div>
<div><h4>Breaks</h4><p>20-20-20.</p></div>
<div><h4>Drops</h4><p>Lubricants.</p></div>
<div><h4>Blue light</h4><p>Little benefit.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, civil servants, students and online workers spend long hours on screens; reading glasses after 40 and lubricant drops are cheap first steps ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Very common; rising with screen use (via search summary) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reduced/incomplete blinking → tear evaporation; sustained accommodation and vergence.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Blue-light filters; break schedules.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Dryness, burning, blur, diplopia, headache, neck/shoulder pain.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Dry eye disease, uncorrected refractive error, convergence insufficiency, migraine, glaucoma (rare).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Visual acuity, near vision, refraction, tear film, binocular assessment.</li></ul>
` },

{ id: "staging", title: "Digital eye strain tool", html: `
<p>Enter details: the tool suggests changes.</p>
<div class="calc" data-calc="descalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Refraction, ergonomics, breaks, lubricants.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Preservative-free artificial tears.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: limit recreational screens, 2 hours outdoors daily (myopia).</li><li>Contact lens wearers: more dryness.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Persistent double vision", "Orthoptic/ophthalmology"],["Red painful eye", "Not strain — urgent assessment"],["Vision not correctable", "Ophthalmology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Reduced productivity; headache.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Eye test every 1–2 years.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Eye symptoms with screen use", [F.s("Acuity, refraction"), F.a, F.d("Red flags?"), F.b([["No", F.e("Glasses, ergonomics, breaks, drops")], ["Yes", F.e("Ophthalmology")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Selling blue-light glasses", "Little benefit", "Evidence"],["Missing presbyopia", "Persisting strain", "Near vision test"],["Ignoring red flags", "Missed disease", "Examine"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main mechanism?", "Reduced blinking.")}
${qa("Intern/MO", "Rule?", "20-20-20.")}
${qa("Specialist", "Blue-light glasses?", "Limited efficacy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Digital eye strain review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6020759/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">CVS review 2022 (via search summary). <a href="https://link.springer.com/article/10.1007/s40123-022-00540-9" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-3">DES review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9434525/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Prevalence, blue light", "<span class='warn'>Search summary</span>", "Reviews"],["Ergonomics, refraction", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "descalc"]], "qc")}
` }
]
});
