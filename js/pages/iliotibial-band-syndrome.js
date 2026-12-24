/* Iliotibial band syndrome — NEW (batch N-342, 22 Dec 2026). Related: knee-pain-adult, patellofemoral-pain, snapping-hip-syndrome, hip-pain-adult-approach, shin-splints, stress-fractures, relative-energy-deficiency-sport, patellar-tendinopathy, achilles-tendinopathy, meniscal-tear. Sources (search summaries): 2024 systematic review in runners (Frontiers Sports Act Living; PMC11377285/PubMed 39247485 — 13 studies, 201 participants; hip abductor strengthening ± shockwave/manual therapy; pain ↓ 27–100%, function ↑ 10–57% over 2–8 weeks); Baker RL 2015 review (PMC4590904 — 44% return at 6–8 weeks; no consensus protocol); Fredericson 2006 practical management (PubMed 16778549 — phased stretching then hip abductor strength); Sports Med 2005 (overtraining, hip abductor weakness; surgery for refractory). Clinical pattern, Noble test, injection, training advice recalled, marked. Calculator: itbscalc. */
registerPage({
id: "iliotibial-band-syndrome",
title: "Iliotibial band syndrome",
subtitle: "An overuse injury that causes lateral knee pain over the lateral femoral epicondyle in runners and cyclists, often with hip abductor weakness and training errors (via search summary). Via search summary: Conservative care built on hip abductor strengthening, ± shockwave or manual therapy: pain falls 27–100% over 2–8 weeks; Only about 44% return to running at 6–8 weeks; Surgery only if refractory; Recalled: Pain starts at a predictable distance or time and is worse downhill; Noble compression test is positive; Steroid injection gives short-term relief; Fix training errors: reduce mileage, avoid cambered roads, adjust bike fit;",
age: "Adolescents and adults; runners, cyclists, military recruits", specs: ["ortho","rehab"],
keywords: ["iliotibial band syndrome","ITBS","lateral knee pain runner","hip abductor weakness","Noble compression test","downhill running knee pain","cyclist knee pain","training error overuse","foam rolling","corticosteroid injection lateral knee","return to running","lateral femoral epicondyle pain"],
related: ["knee-pain-adult","patellofemoral-pain","snapping-hip-syndrome","hip-pain-adult-approach","shin-splints","stress-fractures","relative-energy-deficiency-sport","patellar-tendinopathy","achilles-tendinopathy","meniscal-tear"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sharp pain on the outside of the knee that comes on at a predictable point in a run or ride, worse downhill, with tenderness over the lateral femoral epicondyle is iliotibial band syndrome: reduce (not stop) training load, fix training errors, start hip abductor strengthening, consider a steroid injection for short-term relief, and return gradually — most improve within 6–12 weeks.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Pain</h4><p>Lateral knee.</p></div>
<div><h4>Trigger</h4><p>Running, downhill.</p></div>
<div><h4>Key</h4><p>Hip abductors.</p></div>
<div><h4>Load</h4><p>Reduce, not stop.</p></div>
<div><h4>Option</h4><p>Steroid injection.</p></div>
<div><h4>Surgery</h4><p>Rare.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, mountain trail runners and hikers with long descents commonly develop ITBS — teach downhill technique, poles and hip strengthening ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Commonest cause of lateral knee pain in runners (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Compression of fat/bursa beneath ITB at ~30° knee flexion; hip control deficits.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Friction vs compression theory; best protocol.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Lateral knee pain at fixed distance; tenderness 2–3 cm above joint line.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Lateral meniscus tear, LCL injury, PFPS, biceps femoris tendinopathy, stress fracture.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; MRI only if atypical.</li></ul>
` },

{ id: "staging", title: "ITBS tool", html: `
<p>Enter details: the tool suggests return-to-run steps.</p>
<div class="calc" data-calc="itbscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Load management; hip strengthening; injection if needed.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ibuprofen")} short course; local corticosteroid injection.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: check growth-related causes.</li><li>Military recruits: graded marching.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Joint line pain, locking", "Meniscus — MRI"],["Persisting > 6 months", "Sports physician; surgery rare"],["Bony tenderness, night pain", "Stress fracture"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic pain, training loss.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>2–4 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Lateral knee pain in runner", [F.s("Epicondyle tenderness, Noble test"), F.a, F.d("Locking/effusion?"), F.b([["No", F.e("ITBS — load + hip rehab")], ["Yes", F.e("Image knee")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Complete rest only", "Deconditioning", "Modify load"],["Stretching alone", "Weak evidence", "Strengthen hips"],["Ignoring training error", "Recurrence", "Review plan"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Pain site?", "Lateral femoral epicondyle.")}
${qa("Intern/MO", "Core rehab?", "Hip abductor strengthening.")}
${qa("Specialist", "Test?", "Noble compression.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ITBS systematic review 2024 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11377285/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">ITBS in runners review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4590904/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Practical management ITBS (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/16778549/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Rehab evidence", "<span class='warn'>Search summary</span>", "Reviews"],["Signs, injection", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "itbscalc"]], "qc")}
` }
]
});
