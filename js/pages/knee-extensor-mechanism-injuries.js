/* Knee extensor mechanism injuries: quadriceps and patellar tendon rupture, patella fracture — NEW (batch N-212, 22 Dec 2026). Related: knee-ligament-injuries, knee-pain-adult, tibial-plateau-fracture, fracture-adult, gout-adult, ckd-adult, patellofemoral-pain, achilles-tendon-rupture, fracture-rehab, oa-adult. Sources (search summaries): Extensor mechanism reviews (PubMed 17976823 ultrasound diagnosis of quadriceps tendon rupture; PubMed 36332853 repair of quadriceps and patellar tendon tears; PMC4187582; PMC10994452; PubMed 23955186; Michigan J Ultrasound Med 2015; PMC9257728; WikEM; Wikipedia): lack of active knee extension or straight leg raise; ultrasound shows confluent hypoechoic defect, effective for identifying tears requiring surgery; MRI only if ultrasound inconclusive; patella alta with patellar tendon tears and baja with quadriceps tears; repair timing main prognostic factor; early surgical repair in first few weeks; avoids retraction and atrophy. Risk factors, patella fracture thresholds and fixation, partial tear management recalled, marked. Calculator: extcalc. */
registerPage({
id: "knee-extensor-mechanism-injuries",
title: "Knee extensor mechanism injuries: quadriceps and patellar tendon rupture, patella fracture",
subtitle: "The knee extensor mechanism (quadriceps, quadriceps tendon, patella and patellar tendon) can fail after a fall onto a flexed knee, eccentric contraction or a direct blow. Quadriceps tendon ruptures occur mostly in men over 40 and are associated with CKD, diabetes, gout, steroids, fluoroquinolones and obesity. Patellar tendon ruptures affect younger athletes, often with prior tendinopathy. Patella fractures follow a direct blow or eccentric force. Key sign: inability to perform an active straight leg raise or hold the extended knee against gravity, with a palpable gap and a haemarthrosis. Many are missed initially because a partial straight leg raise may be possible through intact retinacula. X-ray shows patella baja (quadriceps rupture), patella alta (patellar tendon rupture) or fracture. Ultrasound reliably identifies tears needing surgery; use MRI if ultrasound is inconclusive. Management: complete tendon ruptures need early surgical repair, within the first weeks, before retraction and quadriceps atrophy (timing is the main prognostic factor). Partial tears with an intact straight leg raise: brace in extension and rehabilitation. Patella fractures: non-displaced with intact extension go in a cylinder cast or extension brace; displaced (> 2–3 mm step or > 3 mm gap) or with extensor lag need ORIF (tension band or plate). Avoid misdiagnosing a \"knee sprain\".",
age: "Adults", specs: ["ortho","emerg"],
keywords: ["quadriceps tendon rupture","patellar tendon rupture","patella fracture","extensor mechanism injury","straight leg raise","patella alta","patella baja","knee extensor lag","tension band wiring patella","fluoroquinolone tendon rupture","ultrasound tendon tear knee","knee haemarthrosis"],
related: ["knee-ligament-injuries","knee-pain-adult","tibial-plateau-fracture","fracture-adult","gout-adult","ckd-adult","patellofemoral-pain","achilles-tendon-rupture","fracture-rehab","oa-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">No active straight leg raise = extensor mechanism disruption until proven otherwise; ultrasound identifies surgical tears; repair early (first weeks) — timing is the main prognostic factor.${r(1,2)}</p>
<div class="glance">
<div><h4>Test</h4><p>Straight leg raise.</p></div>
<div><h4>Quads</h4><p>&gt; 40, CKD, steroids.</p></div>
<div><h4>Patellar</h4><p>Young athlete.</p></div>
<div><h4>X-ray</h4><p>Alta/baja.</p></div>
<div><h4>US</h4><p>Confirms tear.</p></div>
<div><h4>Repair</h4><p>Early.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Ask every patient with a "knee sprain" after a fall to lift the straight leg; point-of-care ultrasound can confirm the tear at district hospitals before referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Delayed repair leads to worse function ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Eccentric quadriceps contraction on degenerate tendon; systemic disease weakens tendon.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Exact repair window.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pop, pain, swelling, palpable suprapatellar or infrapatellar gap, extensor lag.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>ACL injury, patellar dislocation, plateau fracture, femoral nerve palsy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray lateral (patella height, fracture).</li><li>Ultrasound; MRI if unclear.${r(1)}</li></ul>
` },

{ id: "staging", title: "Extensor tool", html: `
<p>Enter findings: the tool suggests diagnosis and plan.</p>
<div class="calc" data-calc="extcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Complete tendon rupture: early surgical repair.${r(2)}</li><li>Partial with intact SLR: extension brace, physio.</li><li>Patella fracture non-displaced: cylinder cast/brace; displaced: ORIF.</li><li>Rehabilitation 3–6 months.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; ${dr("ibuprofen")}; ${dr("enoxaparin")} (immobilised).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Bilateral ruptures: think CKD, steroids, fluoroquinolones.</li><li>Older adults: patella fractures from falls.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Can lift leg partially, gap palpable", "Ultrasound — partial vs complete"],["Bilateral quads rupture on dialysis", "Urgent repair; check PTH"],["Missed rupture at 6 weeks", "Reconstruction/augmentation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Extensor lag, weakness, re-rupture, stiffness, arthritis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Physio progression; return to sport at 6–9 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Knee injury, can't lift leg", [F.s("X-ray + ultrasound"), F.a, F.d("Complete disruption?"), F.b([["Yes", F.e("Early repair/ORIF")], ["No", F.e("Brace in extension")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelled sprain", "Delayed repair", "Test SLR"],["Missed with partial SLR", "Retinacula intact", "Palpate gap, US"],["Long delay", "Retraction", "Repair in weeks"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key test?", "Active straight leg raise.")}
${qa("Intern/MO", "Patella alta suggests?", "Patellar tendon rupture.")}
${qa("Specialist", "Main prognostic factor?", "Timing of repair.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ultrasound diagnosis of quadriceps tendon rupture (PubMed 17976823) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/17976823/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Repair of quadriceps and patellar tendon tears (PubMed 36332853) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/36332853/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["SLR sign, US role, alta/baja, early repair", "<span class='warn'>Search summary</span>", "Reviews"],["Risk factors, patella fracture thresholds", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "extcalc"]], "qc")}
` }
]
});
