/* Sacroiliac joint pain — NEW (batch N-371, 22 Dec 2026). Related: lbp-adult, spondyloarthritis-adult, pelvic-girdle-pain-pregnancy, piriformis-syndrome, spondylolisthesis, hip-pain-adult-approach, oa-adult, greater-trochanteric-pain-syndrome, leg-length-discrepancy, spondylodiscitis. Sources (search summaries): Systematic evaluation of SIJ interventions 2012 (PubMed 22622915 — provocation tests fair evidence, ~20% false-positive single block, controlled blocks); 2007 SIJ systematic review (PubMed 17256029); best-practice review PMC8517984 (≥ 3 of 5 tests); PMC7041665 (FABER sensitivity 91.4%); StatPearls NBK557881; AAOS 2019 (PubMed 30278010). Pain pattern, causes, treatments, inflammatory screen recalled, marked. Calculator: sijcalc. */
registerPage({
id: "sacroiliac-joint-pain",
title: "Sacroiliac joint pain",
subtitle: "SI joint is the source in about 10–25% of mechanical low back pain below L5; no single history, exam or imaging feature is diagnostic; ≥ 3 of 5 provocation tests positive (FABER, compression, distraction, thigh thrust, Gaenslen) makes it plausible (FABER most sensitive); a single uncontrolled block has ~20% false positives, so controlled fluoroscopically guided blocks (short- then long-acting anaesthetic) are the reference (systematic reviews 2007, 2012; 2021 review; via search summary). Recalled: pain over posterior superior iliac spine (Fortin finger sign), buttock, may radiate to thigh but not usually below knee; causes — pregnancy, leg length difference, trauma, previous lumbar fusion, spondyloarthritis (inflammatory sacroiliitis); treatment — exercise/physiotherapy, NSAIDs, SI belt, guided steroid injection, radiofrequency denervation, fusion rarely; check for inflammatory back pain (HLA-B27, MRI);",
age: "Adults", specs: ["ortho","rheum","rehab"],
keywords: ["sacroiliac joint pain","SI joint pain","sacroiliac dysfunction","buttock pain","Fortin finger test","FABER test","thigh thrust","Gaenslen","sacroiliitis","SI joint injection","radiofrequency denervation SI","pelvic girdle pain"],
related: ["lbp-adult","spondyloarthritis-adult","pelvic-girdle-pain-pregnancy","piriformis-syndrome","spondylolisthesis","hip-pain-adult-approach","oa-adult","greater-trochanteric-pain-syndrome","leg-length-discrepancy","spondylodiscitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Pain in one buttock just below the dimple at the back of the pelvis, worse with standing on one leg, stairs, turning in bed or rising from sitting, may come from the sacroiliac joint — especially in pregnancy, after a fall, or after lumbar fusion; if three or more of five provocation tests reproduce the pain it is likely, young people with morning stiffness need screening for inflammatory sacroiliitis, and treatment is exercise-based physiotherapy, anti-inflammatories and a pelvic belt, with guided injection or radiofrequency treatment for persistent cases.${r(1,2)}</p>
<div class="glance">
<div><h4>Where</h4><p>PSIS, buttock.</p></div>
<div><h4>Tests</h4><p>≥ 3 of 5.</p></div>
<div><h4>Reference</h4><p>Guided block.</p></div>
<div><h4>Screen</h4><p>Inflammatory back pain.</p></div>
<div><h4>First</h4><p>Exercise, NSAID.</p></div>
<div><h4>Persistent</h4><p>Injection, RF.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, pelvic girdle pain in pregnancy and after childbirth is common; physiotherapy units at regional hospitals can teach stabilising exercises and supply SI belts ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Often overlooked cause of low back and buttock pain (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Ligamentous strain, joint hypo/hypermobility, degeneration, or inflammation (spondyloarthritis).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>The "3 of 5 tests" rule is practice-based, not a validated cut-off; block technique varies.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Unilateral pain below L5 over PSIS (patient points with one finger — Fortin sign).</li><li>Worse with sitting-to-standing, single-leg stance, stairs.</li><li>Inflammatory: age &lt; 45, morning stiffness &gt; 30 min, better with exercise, night pain.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Lumbar disc/facet pain, hip disease, piriformis syndrome, greater trochanteric pain, spondyloarthritis, infection, fracture.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Provocation tests (FABER, compression, distraction, thigh thrust, Gaenslen).</li><li>Inflammatory features: CRP, HLA-B27, MRI sacroiliac joints.</li><li>X-ray pelvis if trauma or degeneration; diagnostic block for persistent pain.</li></ul>
` },

{ id: "staging", title: "SIJ tool", html: `
<p>Enter test results: the tool gives the likelihood and plan.</p>
<div class="calc" data-calc="sijcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Education, activity modification, core/hip stabilising exercises.${r(1,2)}</li><li>NSAIDs short course, paracetamol; SI belt.</li><li>Persistent (&gt; 3 months): image-guided steroid injection; lateral branch radiofrequency denervation.</li><li>Fusion only in selected refractory cases.</li><li>Inflammatory sacroiliitis: rheumatology (NSAIDs, biologics).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ibuprofen")} or ${dr("diclofenac")} (with GI protection if risk); ${dr("paracetamol")}; ${dr("methylprednisolone")} for guided injection.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: pelvic belt, physiotherapy; avoid NSAIDs.</li><li>After lumbar fusion: higher SIJ load.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Buttock pain after fall, 4/5 tests positive", "SIJ pain — physiotherapy, NSAID"],["30-year-old, morning stiffness, raised CRP", "Inflammatory sacroiliitis — MRI, rheumatology"],["Fever + SI pain in injecting drug user", "Septic sacroiliitis — urgent MRI, cultures"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic pain, disability; rare infection after injection.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 6 weeks; refer if not improving at 3 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Buttock/low back pain", [F.s("Red flags; provocation tests"), F.a, F.d("≥ 3 positive?"), F.b([["Yes", F.e("SIJ pain — exercise, NSAID")], ["No", F.e("Lumbar/hip causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling all buttock pain sciatica", "Wrong treatment", "Test the SIJ"],["Missing inflammatory sacroiliitis", "Delayed AS diagnosis", "Ask about stiffness"],["Single unguided injection as diagnosis", "False positives", "Guided controlled block"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most sensitive provocation test?", "FABER.")}
${qa("Intern/MO", "How many tests suggest SIJ pain?", "≥ 3 of 5.")}
${qa("Specialist", "Reference diagnostic test?", "Controlled image-guided blocks.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Systematic evaluation of SIJ interventions (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/22622915/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">SIJ pain best-practice review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8517984/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Tests, blocks, prevalence", "<span class='warn'>Search summary</span>", "Systematic reviews"],["Treatments, inflammatory screen", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sijcalc"]], "qc")}
` }
]
});
