/* Proximal hamstring tendinopathy — NEW (batch N-343, 22 Dec 2026). Related: hamstring-strain, piriformis-syndrome, sciatica-radiculopathy, lbp-adult, hip-pain-adult-approach, bursitis, pudendal-neuralgia, athletic-groin-pain, iliotibial-band-syndrome, patellar-tendinopathy. Sources (search summaries): Goom T et al. PHT clinical aspects (JOSPT 2016; PMC5003616 — deep buttock pain; no RCTs of rehab); Comparison of conservative interventions systematic review 2023 (PMC10053564 — multimodal: tendon loading at increased length + lumbopelvic stabilisation); PubMed 33546782 and 28195608 (sickle sign; delayed diagnosis; three exam tests; activity modification, eccentric, PRP; surgical reattachment); Br J Hosp Med 2018; UTS hip tendinopathy review; sciatic irritation reports. Named tests, sitting advice, imaging recalled, marked. Calculator: phtcalc. */
registerPage({
id: "proximal-hamstring-tendinopathy",
title: "Proximal hamstring tendinopathy",
subtitle: "Deep buttock pain at the ischial tuberosity, worse with sitting, running uphill or lunging (via search summary). Affects runners and non-athletes; diagnosis is often delayed. Via search summary: MRI \"sickle sign\" indicates a partial tear; Sciatic nerve irritation can coexist; Multimodal loading (tendon loading at progressively longer lengths, lumbopelvic stability) is best; no RCTs as of 2016; Steroid and PRP injections give mixed results; Surgery for refractory cases or complete avulsion; Recalled: Tests: bent-knee stretch, Puranen-Orava, modified bent-knee; Avoid prolonged sitting on hard surfaces (use a cushion) and avoid stretching into compression early; Ultrasound or MRI;",
age: "Adults 30–60; runners, also sedentary", specs: ["ortho","rehab"],
keywords: ["proximal hamstring tendinopathy","deep buttock pain sitting","ischial tuberosity pain","high hamstring tendinopathy","runner buttock pain","bent knee stretch test","sickle sign MRI","tendon loading hamstring","sciatic nerve irritation buttock","PRP injection hamstring","hamstring avulsion","sitting pain"],
related: ["hamstring-strain","piriformis-syndrome","sciatica-radiculopathy","lbp-adult","hip-pain-adult-approach","bursitis","pudendal-neuralgia","athletic-groin-pain","iliotibial-band-syndrome","patellar-tendinopathy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Deep pain at the sitting bone that worsens with prolonged sitting, uphill running or bending forward is proximal hamstring tendinopathy: reduce tendon compression (cushion when sitting, avoid deep hamstring stretches), start progressive hamstring loading from short to longer lengths with trunk and pelvic control, image if uncertain or after a sudden injury (avulsion needs urgent surgical opinion), and consider injections only as adjuncts.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Pain</h4><p>Sitting bone.</p></div>
<div><h4>Worse</h4><p>Sitting, hills.</p></div>
<div><h4>Avoid</h4><p>Deep stretching.</p></div>
<div><h4>Treat</h4><p>Progressive loading.</p></div>
<div><h4>Sudden</h4><p>Avulsion — urgent.</p></div>
<div><h4>Adjunct</h4><p>Injection.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, long sitting on hard floors or benches (e.g. in prayer or meetings) aggravates PHT — a cushion helps ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common in middle-distance runners (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Compression and tensile overload of the common hamstring origin.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of injections.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Localised ischial tenderness; pain on stretch-loading tests.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Sciatica, piriformis/deep gluteal syndrome, ischiofemoral impingement, pudendal neuralgia, stress fracture.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical tests; ultrasound/MRI if uncertain.</li></ul>
` },

{ id: "staging", title: "PHT tool", html: `
<p>Enter details: the tool suggests a stage.</p>
<div class="calc" data-calc="phtcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Load management; staged loading.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Short ${dr("ibuprofen")}; ultrasound-guided injection adjunct.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults after a fall with bruising: avulsion.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Pop + bruising + weakness", "Avulsion — urgent MRI, surgery"],["Leg pain below knee, numbness", "Radiculopathy"],["No better at 6 months", "Specialist; injection"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic pain, sciatic irritation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>4–6 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Deep buttock pain sitting", [F.s("Ischial tenderness; tests"), F.a, F.d("Acute avulsion?"), F.b([["No", F.e("Progressive loading")], ["Yes", F.e("Urgent MRI/surgery")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Deep stretching", "Compression worsens", "Avoid early"],["Labelled sciatica", "Wrong treatment", "Palpate tuberosity"],["Missing avulsion", "Late repair", "Ask mechanism"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Pain site?", "Ischial tuberosity.")}
${qa("Intern/MO", "Aggravating?", "Sitting.")}
${qa("Specialist", "MRI sign?", "Sickle sign.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">PHT clinical assessment (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5003616/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">PHT conservative systematic review 2023 (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10053564/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Proximal hamstring injuries (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/33546782/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, rehab", "<span class='warn'>Search summary</span>", "Reviews"],["Tests, advice", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "phtcalc"]], "qc")}
` }
]
});
