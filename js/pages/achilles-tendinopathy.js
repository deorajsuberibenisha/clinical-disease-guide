/* Achilles tendinopathy (mid-portion and insertional) — NEW (batch N-342, 22 Dec 2026). Related: achilles-tendon-rupture, achilles-ganglion, plantar-fasciitis, calcaneal-apophysitis, spondyloarthritis-adult, foot-pain-approach, patellar-tendinopathy, iliotibial-band-syndrome, calcific-tendinopathy, posterior-tibial-tendon-dysfunction. Sources (search summaries): Martin RL et al. Achilles pain, stiffness, and muscle power deficits: midportion Achilles tendinopathy revision 2024 CPG (J Orthop Sports Phys Ther 2024;54(12):CPG1–32; doi 10.2519/jospt.2024.0302 — midportion > 2 cm proximal; active load-progressive approach; no low-level laser; ultrasound not stand-alone; excludes pharmacology, surgery, ESWT); APTA CPG listing; Dutch multidisciplinary guideline (PMC8479731). Insertional modifications, risk factors (fluoroquinolones), ESWT, steroid caution, Thompson, VISA-A recalled, marked. Calculator: achtendcalc. */
registerPage({
id: "achilles-tendinopathy",
title: "Achilles tendinopathy (mid-portion and insertional)",
subtitle: "Load-related pain and stiffness of the Achilles tendon (via search summary). The 2024 JOSPT CPG covers mid-portion disease (pain more than 2 cm above the insertion): an active, progressive loading approach; no low-level laser; ultrasound not as stand-alone treatment. Recalled: Insertional disease: avoid dorsiflexion loading early (no heel drops off a step); Risk factors: running load increases, fluoroquinolones, statins, obesity, diabetes, inflammatory arthritis (enthesitis); Morning stiffness; Shockwave for resistant cases; Avoid steroid injection (rupture risk); Exclude rupture with the Thompson test; Score with VISA-A;",
age: "Adults (runners 30–50; sedentary middle-aged)", specs: ["ortho","rehab"],
keywords: ["Achilles tendinopathy","mid-portion Achilles","insertional Achilles","heel cord pain","morning stiffness heel","eccentric heel drops","Alfredson protocol","heavy slow resistance calf","fluoroquinolone tendon risk","avoid steroid injection Achilles","shockwave therapy","Thompson test rupture"],
related: ["achilles-tendon-rupture","achilles-ganglion","plantar-fasciitis","calcaneal-apophysitis","spondyloarthritis-adult","foot-pain-approach","patellar-tendinopathy","iliotibial-band-syndrome","calcific-tendinopathy","posterior-tibial-tendon-dysfunction"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Pain and morning stiffness in the Achilles tendon that worsens with running or hill walking is Achilles tendinopathy: check the Thompson test (rupture), stop any fluoroquinolone, modify load rather than rest completely, and start a progressive calf-loading program (isometric → heavy slow resistance → plyometric) for at least 12 weeks; for insertional pain avoid dropping the heel below step level; avoid steroid injections; consider shockwave if not improving.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Pain</h4><p>Tendon, morning.</p></div>
<div><h4>Exclude</h4><p>Rupture.</p></div>
<div><h4>Stop</h4><p>Fluoroquinolone.</p></div>
<div><h4>Treat</h4><p>Progressive loading.</p></div>
<div><h4>Insertional</h4><p>No heel drops.</p></div>
<div><h4>Avoid</h4><p>Steroid injection.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ciprofloxacin use is common — ask about recent fluoroquinolones in anyone with new Achilles pain, especially older adults on steroids ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~6% lifetime in sedentary; ~50% in elite runners (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Failed healing; collagen disorganisation; insertional with bursitis/Haglund.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Eccentric vs heavy slow resistance.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain 2–6 cm above insertion (mid) or at insertion; nodular thickening; stiffness.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Rupture, retrocalcaneal bursitis, Sever (child), plantar fasciitis, enthesitis (SpA).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; ultrasound if uncertain; HLA-B27/CRP if enthesitis features.</li></ul>
` },

{ id: "staging", title: "Achilles tendinopathy tool", html: `
<p>Enter details: the tool suggests a loading stage.</p>
<div class="calc" data-calc="achtendcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Load management; progressive exercise.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Short ${dr("ibuprofen")} for pain; stop ${dr("ciprofloxacin")}-class antibiotics if possible; no steroid injection.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults on steroids + fluoroquinolone: high rupture risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Sudden snap, positive Thompson", "Rupture pathway"],["Bilateral + back pain, young", "Spondyloarthritis"],["No better at 6 months", "Shockwave, sports physician"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronicity, rupture.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>VISA-A every 4–6 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Achilles pain", [F.s("Thompson test; fluoroquinolone?"), F.a, F.d("Insertional?"), F.b([["Yes", F.e("Loading without dorsiflexion")], ["No", F.e("Mid-portion progressive loading")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Complete rest", "Weak tendon", "Load"],["Heel drops in insertional", "Worse", "Flat-ground loading"],["Steroid injection", "Rupture", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Drug risk?", "Fluoroquinolones.")}
${qa("Intern/MO", "Rupture test?", "Thompson.")}
${qa("Specialist", "2024 CPG approach?", "Active progressive loading.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">JOSPT Achilles CPG 2024 (via search summary). <a href="https://www.orthopt.org/uploads/content_files/files/Achilles_Pain_revision_2024.pdf" target="_blank" rel="noopener">AOPT</a></li>
<li id="ref-2">APTA CPG listing (via search summary). <a href="https://www.apta.org/patient-care/evidence-based-practice-resources/cpgs/achilles-pain-stiffness-and-muscle-power-deficits-midportion-achilles-tendinopathy-revision-2024-cpg" target="_blank" rel="noopener">APTA</a></li>
<li id="ref-3">Dutch Achilles guideline (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8479731/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["CPG scope", "<span class='warn'>Search summary</span>", "JOSPT 2024"],["Insertional, risks", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "achtendcalc"]], "qc")}
` }
]
});
