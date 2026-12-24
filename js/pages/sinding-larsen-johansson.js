/* Sinding-Larsen-Johansson disease — NEW (batch N-343, 22 Dec 2026). Related: osgood-schlatter, patellar-tendinopathy, knee-pain-adult, patellofemoral-pain, calcaneal-apophysitis, limping-child, leg-pain-child, knee-extensor-mechanism-injuries, cerebral-palsy, patellar-dislocation. Sources (search summaries): Sinding-Larsen-Johansson disease scoping review (PeerJ 2024; PMC11438430/PubMed 39346060 — active adolescents 9–17; traction from patellar tendon; scarce research; rest/cryotherapy, mobilisation, isometric, NSAIDs; positive within 2–8 months; sleeve/inferior pole fractures); Patient.info (boys 12–14; girls younger; similar to Osgood-Schlatter); KidsHealth (resolves with growth; continue if pain allows); 2025 surgical excision case. Signs, X-ray, differentials, CP association recalled, marked. Calculator: sljcalc. */
registerPage({
id: "sinding-larsen-johansson",
title: "Sinding-Larsen-Johansson disease",
subtitle: "A traction apophysitis at the inferior pole of the patella in active adolescents aged 9–17 (usually boys 12–14), similar to Osgood-Schlatter disease (via search summary). Via search summary: Self-limiting; resolves with skeletal maturity; Conservative care (rest by pain, ice, isometrics, NSAIDs) helps within 2–8 months; Can continue activity if pain allows; Rarely: sleeve fracture; surgical excision in chronic cases; Evidence is mostly case reports; Recalled: Tender inferior pole; pain with jumping and kneeling; X-ray may show fragmentation; Differentials: patellar sleeve fracture (acute, unable to extend), patellar tendinopathy, Osgood-Schlatter; Associated with cerebral palsy (crouch gait);",
age: "Adolescents 9–17 (boys 12–14)", specs: ["paeds","ortho"],
keywords: ["Sinding-Larsen-Johansson","inferior pole patella pain adolescent","traction apophysitis knee","jumper's knee teenager","Osgood-Schlatter similar","patellar sleeve fracture","kneeling pain child","isometric quadriceps","self limiting growth knee","cerebral palsy knee pain","fragmentation inferior pole","activity modification teen"],
related: ["osgood-schlatter","patellar-tendinopathy","knee-pain-adult","patellofemoral-pain","calcaneal-apophysitis","limping-child","leg-pain-child","knee-extensor-mechanism-injuries","cerebral-palsy","patellar-dislocation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Pain and tenderness right at the lower tip of the kneecap in an active 10–14-year-old, worse with jumping, running and kneeling, is Sinding-Larsen-Johansson disease: reassure (it settles with growth), adjust activity to keep pain mild, use ice, quadriceps isometrics and stretching, and X-ray only if atypical — sudden pain with inability to straighten the knee suggests a sleeve fracture needing urgent review.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Pain</h4><p>Lower patella tip.</p></div>
<div><h4>Who</h4><p>Active teens.</p></div>
<div><h4>Like</h4><p>Osgood-Schlatter.</p></div>
<div><h4>Treat</h4><p>Pain-guided activity.</p></div>
<div><h4>Course</h4><p>2–8 months.</p></div>
<div><h4>Urgent</h4><p>Can't extend.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, active schoolchildren playing football and basketball develop this — keep them active within pain limits rather than stopping sport ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Less common than Osgood-Schlatter (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Repetitive patellar tendon traction on immature inferior pole.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Treatment duration.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Inferior pole tenderness, swelling; pain with jumping/kneeling.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Sleeve fracture, Osgood-Schlatter, patellar tendinopathy, PFPS, bipartite patella.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; X-ray if atypical (fragmentation).</li></ul>
` },

{ id: "staging", title: "SLJ tool", html: `
<p>Enter details: the tool checks red flags.</p>
<div class="calc" data-calc="sljcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Pain-guided activity; rehab.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ibuprofen")} or ${dr("paracetamol")} as needed.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Cerebral palsy with crouch gait: orthopaedic review.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Acute pain, extensor lag", "Sleeve fracture — urgent X-ray/ortho"],["Tibial tubercle pain", "Osgood-Schlatter"],["Persisting after growth", "Consider excision"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Sleeve fracture (rare), persistent ossicle.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–8 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Inferior patella pain in teen", [F.s("Extend knee fully?"), F.a, F.d("Extensor lag?"), F.b([["No", F.e("SLJ — pain-guided activity")], ["Yes", F.e("Urgent X-ray — sleeve fracture")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Total sport ban", "Deconditioning", "Pain-guided"],["Missing sleeve fracture", "Extensor failure", "Test extension"],["Steroid injection", "Harm", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Site?", "Inferior pole of patella.")}
${qa("Intern/MO", "Similar condition?", "Osgood-Schlatter.")}
${qa("Specialist", "Acute differential?", "Patellar sleeve fracture.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">SLJ scoping review 2024 (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11438430/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Patient.info SLJ (via search summary). <a href="https://patient.info/doctor/orthopaedics/sinding-larsen-johansson-disease" target="_blank" rel="noopener">Patient</a></li>
<li id="ref-3">KidsHealth SLJ (via search summary). <a href="https://kidshealth.org/en/teens/slj-syndrome.html" target="_blank" rel="noopener">KidsHealth</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Course, treatment", "<span class='warn'>Search summary</span>", "Scoping review"],["Signs, differentials", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sljcalc"]], "qc")}
` }
]
});
