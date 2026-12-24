/* Paroxysmal hemicrania and hemicrania continua — NEW (batch N-352, 22 Dec 2026). Related: cluster-headache, other-primary-headaches, headache-adult, medication-overuse-headache, trigeminal-neuralgia, pituitary-disorders, glossopharyngeal-neuralgia, occipital-neuralgia, rhinosinusitis-adult, headache-pregnancy. Sources (search summaries): Paroxysmal hemicrania: an update (PubMed 24523000 — dramatic indomethacin response; differentials cluster, SUNCT/SUNA); case series (median 11 days; 150 mg/day, some 225 mg/day); hemicrania continua diagnosis (PubMed 11843864 — TAC grouping, complete indomethacin response by definition); probable secondary cases review (pituitary adenoma, glioblastoma, moyamoya stroke, sinusitis, OSA); StatPearls chronic paroxysmal hemicrania (imaging cannot exclude all structural causes); Stubberud 2020 treatment review (UCL); J Pain Res (JPR.S128472). ICHD-3 timing details, PPI cover, alternatives, MRI pituitary recalled, marked. Calculator: hemicrcalc. */
registerPage({
id: "hemicranias",
title: "Paroxysmal hemicrania and hemicrania continua",
subtitle: "Strictly one-sided headaches with cranial autonomic features that respond completely to indomethacin (via search summary). Paroxysmal hemicrania: Frequent attacks of 2–30 minutes, more than 5 a day; Hemicrania continua: A continuous one-sided headache for more than 3 months, with exacerbations; Via search summary: Most respond to 150 mg/day indomethacin (some need 225 mg); median response 11 days; Differentials: cluster headache, SUNCT/SUNA, migraine; Secondary causes reported (pituitary tumours, vascular lesions, sinusitis), so imaging is needed; Recalled: Give a PPI with indomethacin; Alternatives if not tolerated: COX-2 inhibitors, gabapentin, verapamil, occipital nerve block; MRI with pituitary views;",
age: "Adults (paroxysmal hemicrania often women; any age)", specs: ["neuro"],
keywords: ["paroxysmal hemicrania","hemicrania continua","indomethacin responsive headache","trigeminal autonomic cephalalgia","unilateral headache autonomic","ICHD-3","cluster headache differential","SUNCT","indomethacin trial","pituitary MRI headache","side-locked headache","occipital nerve block"],
related: ["cluster-headache","other-primary-headaches","headache-adult","medication-overuse-headache","trigeminal-neuralgia","pituitary-disorders","glossopharyngeal-neuralgia","occipital-neuralgia","rhinosinusitis-adult","headache-pregnancy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A strictly one-sided headache with eye watering, redness, nasal blockage or eyelid droop that comes as many short attacks a day (paroxysmal hemicrania) or never fully goes away (hemicrania continua) should get MRI brain with pituitary views and a trial of indomethacin, building up to 150 mg/day (up to 225 mg) for about 2 weeks with stomach protection — a complete response confirms the diagnosis and distinguishes it from cluster headache and migraine.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Side</h4><p>Strictly one.</p></div>
<div><h4>Autonomic</h4><p>Tearing, ptosis.</p></div>
<div><h4>PH</h4><p>2–30 min, &gt;5/day.</p></div>
<div><h4>HC</h4><p>Continuous.</p></div>
<div><h4>Test</h4><p>Indomethacin.</p></div>
<div><h4>Image</h4><p>MRI pituitary.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, indomethacin is available; always add a PPI and check renal function and blood pressure, and arrange MRI in Thimphu for side-locked headaches ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare but under-recognised (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Trigeminal-autonomic reflex activation; hypothalamic involvement.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>HC classification (TAC vs other).${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Severe orbital/temporal pain; restlessness; autonomic signs ipsilateral.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Cluster headache, SUNCT/SUNA, migraine, trigeminal neuralgia, secondary lesions.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI brain with pituitary views; renal function before indomethacin.</li></ul>
` },

{ id: "staging", title: "Hemicrania tool", html: `
<p>Enter attack details: the tool suggests the likely type.</p>
<div class="calc" data-calc="hemicrcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Indomethacin trial; maintenance at lowest dose.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Indomethacin 25 mg three times daily rising to 50 mg then 75 mg three times daily; ${dr("omeprazole")} cover; ${dr("gabapentin")} if intolerant.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: avoid indomethacin after 20 weeks; specialist.</li><li>CKD/ulcer history: caution.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["No response at 225 mg", "Reconsider diagnosis"],["GI bleed history", "Alternatives, nerve block"],["Pituitary lesion on MRI", "Endocrine/neurosurgery"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>NSAID GI bleeding, renal impairment, medication overuse.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Taper trial every 6–12 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unilateral headache + autonomic features", [F.s("Duration, frequency; MRI"), F.a, F.d("Indomethacin complete response?"), F.b([["Yes", F.e("PH or HC — maintain lowest dose")], ["No", F.e("Cluster/SUNCT/other")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it cluster", "Wrong treatment", "Count attacks/duration"],["Low-dose trial only", "False negative", "Up to 150–225 mg"],["No PPI", "GI bleed", "Co-prescribe"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Diagnostic drug?", "Indomethacin.")}
${qa("Intern/MO", "PH attack length?", "2–30 minutes.")}
${qa("Specialist", "Imaging?", "MRI with pituitary views.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Paroxysmal hemicrania update (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/24523000/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Hemicrania continua diagnosis (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/11843864/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Treatment of SUNCT/SUNA, PH, HC (via search summary). <a href="https://discovery-pp.ucl.ac.uk/10115833/1/Stubberud2020_Article_TreatmentOfSUNCTSUNAParoxysmal.pdf" target="_blank" rel="noopener">UCL</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Indomethacin, differentials", "<span class='warn'>Search summary</span>", "Reviews"],["ICHD timing, alternatives", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hemicrcalc"]], "qc")}
` }
]
});
